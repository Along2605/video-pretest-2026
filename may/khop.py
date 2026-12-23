"""Tìm chỗ nghỉ của từng dấu câu trong file giọng đọc.

Dịch vụ tạo giọng không cho biết câu nào bắt đầu ở giây nào, nên phải tự dò:
- Dò các khoảng lặng trong âm thanh.
- Dò các dấu câu trong lời. Giọng Nam Minh nghỉ rất đều, khoảng 1,0 giây sau . ? ! và 0,3 giây sau , : ;
- Ghép hai dãy theo đúng thứ tự sao cho độ dài nghỉ và vị trí lệch nhau ít nhất (quy hoạch động).
Dùng giọng khác mà hình chạy lệch tiếng thì đo lại hai số trong NGHI.
"""

import re

import numpy as np

SR = 24000  # số mẫu mỗi giây của âm thanh
NGHI = {"S": 1.0, "C": 0.31}  # giây nghỉ sau dấu hết câu (S) và dấu giữa câu (C)
SO = re.compile(r"\d+")


def khoang_lang(am, nguong=-46.0, toi_thieu=0.09):
    """[(bắt đầu, kết thúc)] các khoảng lặng theo giây, kèm lúc bắt đầu và kết thúc tiếng nói"""
    w = SR // 100
    n = len(am) // w
    x = am[: n * w].astype(np.float32).reshape(n, w) / 32768.0
    co_tieng = 10 * np.log10((x * x).mean(1) + 1e-10) > nguong
    i = np.flatnonzero(co_tieng)
    if not len(i):
        return [], 0.0, n / 100
    dau, cuoi = i[0], i[-1] + 1
    ra, s = [], None
    for k in range(dau, cuoi):
        if not co_tieng[k]:
            if s is None:
                s = k
        elif s is not None:
            if k - s >= toi_thieu * 100:
                ra.append((s / 100, k / 100))
            s = None
    return ra, dau / 100, cuoi / 100


def do_dai(s):
    """độ dài phát âm ước lượng, tính bằng số ký tự; số và chữ viết tắt đọc dài hơn chữ thường"""
    n = len(s)
    for m in SO.findall(s):
        n += {1: 2, 2: 6, 3: 12, 4: 18, 5: 26}.get(len(m), 6 * len(m))
    for t in re.findall(r"\b[A-Z0-9]{2,}\b", s):
        n += 4 * len(t)
    return n


def dau_cau(t):
    """[(vị trí sau dấu, 'S' hoặc 'C')], không kể dấu cuối cùng"""
    return [(m.end(1), "S" if m.group(1) in ".?!" else "C") for m in re.finditer(r"([.?!,;:])(?=\s)", t)]


def khop(am, t):
    """[(vị trí ký tự, loại, bắt đầu nghỉ, kết thúc nghỉ, có chắc không)], lúc bắt đầu tiếng, lúc hết tiếng"""
    lang, dau, cuoi = khoang_lang(am)
    dc = dau_cau(t)
    M, K = len(dc), len(lang)
    vt = [0] + [p for p, _ in dc] + [len(t)]
    u = np.array([do_dai(t[vt[i] : vt[i + 1]]) for i in range(M + 1)], float)
    noi = max(0.5, (cuoi - dau) - sum(b - a for a, b in lang))
    v = noi / u.sum()  # giây cho mỗi ký tự, tính theo chính file này
    U = np.concatenate([[0], np.cumsum(u)])
    # thời gian nói thuần, không tính lặng, tới đầu mỗi khoảng lặng
    thuan, tong = [], 0.0
    for a, b in lang:
        thuan.append(a - dau - tong)
        tong += b - a

    # D[i, j]: chi phí nhỏ nhất khi đã xét i dấu câu và j khoảng lặng
    D = np.full((M + 1, K + 1), 1e9)
    D[0, 0] = 0
    vet = {}
    bo_lang = [min(4.0, 0.15 + 4.5 * max(0, (b - a) - 0.10)) for a, b in lang]
    for i in range(M + 1):
        for j in range(K + 1):
            x = D[i, j]
            if x >= 1e9:
                continue
            if j < K and x + bo_lang[j] < D[i, j + 1]:  # khoảng lặng không ứng với dấu nào
                D[i, j + 1] = x + bo_lang[j]
                vet[i, j + 1] = (i, j, "lang")
            if i < M:  # dấu câu mà giọng đọc không nghỉ
                p = 5.0 if dc[i][1] == "S" else 1.6
                if x + p < D[i + 1, j]:
                    D[i + 1, j] = x + p
                    vet[i + 1, j] = (i, j, "dau")
            if i < M and j < K:  # ghép dấu i với khoảng lặng j
                dai = lang[j][1] - lang[j][0]
                lech = abs(thuan[j] - U[i + 1] * v)
                gia = 2.2 * abs(np.log(max(dai, 0.05) / NGHI[dc[i][1]])) + 0.55 * lech
                if x + gia < D[i + 1, j + 1]:
                    D[i + 1, j + 1] = x + gia
                    vet[i + 1, j + 1] = (i, j, "khop")
    ghep = [None] * M
    i, j = M, K
    while (i, j) != (0, 0):
        pi, pj, kieu = vet[i, j]
        if kieu == "khop":
            ghep[pi] = pj
        i, j = pi, pj
    ra = []
    for i, (p, loai) in enumerate(dc):
        if ghep[i] is not None:
            ra.append((p, loai, *lang[ghep[i]], True))
        else:  # không thấy lặng thì ước lượng theo tỉ lệ
            muc = U[i + 1] * v
            tt = dau + muc + sum(b - a for (a, b), q in zip(lang, thuan) if q < muc)
            ra.append((p, loai, tt, tt, False))
    return ra, dau, cuoi
