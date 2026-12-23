"""Cử chỉ của thầy: lúc nào làm tư thế gì, và chuyển động giữa các tư thế."""

import math
import zlib

import numpy as np

from . import thay
from .cau_hinh import FPS


def kep(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def lich_tu_the(canh, nhip, moc, vung, chao=False, cuoi=False):
    """Lịch tư thế của một cảnh: [(giây, tên tư thế)].

    nhip  các nhịp của cảnh; moc  [(bắt đầu, kết thúc)] tiếng nói của từng nhịp
    vung  {bước: [trên, dưới]} chỗ hình mới hiện trên bảng, để thầy biết chỉ lên hay chỉ xuống
    chao  cảnh đầu tiên có lời thì vẫy tay; cuoi  cảnh cuối video thì giơ ngón cái rồi vẫy tay
    """
    if canh["loai"] == "bia":
        return [(0.35, "vay"), (3.1, "noi2")]
    r = np.random.default_rng(zlib.crc32(canh["id"].encode()))

    def noi():
        return "noi" if r.random() < 0.55 else "noi2"

    def huong(buoc):
        v = vung.get(str(buoc))
        giua = (v[0] + v[1]) / 2 if v else 450
        return "chicao" if giua < 330 else "chithap" if giua > 610 else "chi"

    if not moc:
        return [(0.05, noi()), (2.4, "nghi")]
    L = []
    het = moc[-1][1] + 0.25
    if canh["loai"] == "cau":
        khuc = {}  # {bước: [bắt đầu, kết thúc, nhịp đầu]}
        for (a, b), n in zip(moc, nhip):
            khuc.setdefault(n["b"], [a, b, n])
            khuc[n["b"]][1] = b
        a, b, _ = khuc.pop(0)
        L += [(0.12, "chicao"), (min(2.6, a + 0.55 * (b - a)), noi()), (b + 0.1, "hoi")]
        lan_sai = 0
        for buoc in sorted(khuc):
            a, b, n = khuc[buoc]
            kieu, d = n["kieu"], b - a
            if kieu == "dung":
                L += [(a - 0.15, "dung"), (a + 1.5, huong(buoc))]
                if d > 5.2:
                    L += [(a + 4.0, noi())]
            elif kieu == "sai" and not n["thieu"]:
                if lan_sai % 2 == 0:
                    L += [(a - 0.1, "sai"), (a + 1.35, huong(buoc))]
                else:
                    L += [(a - 0.1, huong(buoc))]
                if d > 4.4:
                    L += [(a + 3.5, noi())]
                lan_sai += 1
            elif kieu == "sai":  # đúng một phần, chưa đủ
                L += [(a - 0.1, huong(buoc)), (a + min(2.6, d * 0.6), noi())]
            elif kieu == "luuy":
                L += [(a - 0.1, "luuy"), (a + 2.4, huong(buoc))]
                if d > 6:
                    L += [(a + 4.6, noi())]
            else:  # ghi nhớ
                L += [(a - 0.1, "luuy"), (a + min(2.3, d * 0.6), "noi2")]
    else:
        khuc = []  # [[bắt đầu, kết thúc, bước]]
        for (a, b), n in zip(moc, nhip):
            if not khuc or khuc[-1][2] != n["b"]:
                khuc.append([a, b, n["b"]])
            else:
                khuc[-1][1] = b
        if chao:
            L += [(0.05, "vay")]
        for i, (a, b, buoc) in enumerate(khuc):
            d = (khuc[i + 1][0] if i + 1 < len(khuc) else b) - a
            co_hinh = str(buoc) in vung and buoc > 0
            if chao and i == 0:
                L += [(1.7, "noi2")]
            elif cuoi and i == len(khuc) - 1:
                L += [(a - 0.1, "dung"), (a + 1.7, "vay")]
            elif co_hinh and (buoc % 10 or r.random() < 0.7):
                L += [(a - 0.12, huong(buoc))]
                if d > 3.1:
                    L += [(a + min(2.7, 0.55 * d), noi())]
            elif buoc % 10 == 0 or not L or d > 2.2:
                L += [(a - 0.1, noi())]
    L = [(max(0.02, t), x) for t, x in sorted(L, key=lambda z: z[0]) if t < het - 0.5] + [(het, "nghi")]
    ra = []  # bỏ tư thế lặp lại, và tư thế chỉ kịp giữ dưới 0,7 giây
    for t, x in L:
        if ra and ra[-1][1] == x:
            continue
        if ra and t - ra[-1][0] < 0.7 and x != "nghi":
            ra[-1] = (ra[-1][0], x)
            continue
        ra.append((t, x))
    return ra


class Dien:
    """Mỗi khung gọi buoc(f) một lần, theo thứ tự. Các khớp chạy theo lò xo tắt dần về tư thế đích,
    cộng thêm nhịp thở, chớp mắt, gật đầu theo tiếng nói và khẩu hình."""

    SO = [k for k in thay.SO if k not in ("m", "w", "mat", "y")]

    def __init__(s, lich, n, mieng, rong, hat):
        s.lich, s.n, s.mieng, s.rong = lich, n, mieng, rong
        s.v = np.array([thay.MAC[k] for k in s.SO])
        s.toc = np.zeros(len(s.SO))
        s.nghi = s.v.copy()
        s.lk = s.rk = "buong"
        s.i = -1
        s.noi = 0.0  # mức nói to nhỏ, đã làm mượt
        r = np.random.default_rng(hat)
        s.chop = []  # các lúc chớp mắt
        t = r.uniform(0.8, 2.2)
        while t < n / FPS:
            s.chop.append(t)
            t += r.uniform(2.1, 4.8) if r.random() > 0.15 else 0.32
        s.pha = r.uniform(0, 6, 5)

    def buoc(s, f):
        t, het = f / FPS, s.n / FPS
        while s.i + 1 < len(s.lich) and s.lich[s.i + 1][0] <= t:
            s.i += 1
        t0, ten = s.lich[s.i] if s.i >= 0 else (0, "nghi")
        D = t - t0  # đã ở tư thế này bao lâu
        tu = thay.TU[ten]
        dich = np.array([tu[k] for k in s.SO], float)
        o = s.SO.index
        mo = float(s.mieng[f]) if f < len(s.mieng) else 0.0
        s.noi += (mo - s.noi) * 0.16
        noi, p = s.noi, s.pha
        S = lambda x: math.sin(2 * math.pi * x)
        sin = math.sin

        # chuyển động riêng của từng tư thế
        if ten in ("noi", "noi2"):
            q, m = 2 * math.pi * t / 2.3 + p[0], min(1, noi * 2.6)
            dich[o("RC")] += (8 * sin(q) + 4 * sin(q * 1.7 + 1)) * m
            dich[o("RA")] += 3 * sin(q + 0.7) * m
            dich[o("RG")] += 9 * sin(q + 0.5) * m
            if ten == "noi2":
                dich[o("LC")] -= (8 * sin(q + 0.4) + 3 * sin(q * 1.6)) * m
                dich[o("LA")] -= 3 * sin(q + 0.9) * m
                dich[o("LG")] -= 8 * sin(q + 0.8) * m
        elif ten == "sai":  # lắc ngón tay, lắc đầu
            dich[o("RG")] += 17 * S(D / 0.52) * math.exp(-max(0, D - 0.75) / 0.45)
            dich[o("q")] += 0.42 * S(D / 0.74) * math.exp(-max(0, D - 0.6) / 0.5)
        elif ten == "vay":
            dich[o("RG")] += 20 * S(D / 0.56)
            dich[o("RC")] += 5 * sin(2 * math.pi * D / 0.56 + 0.4)
        elif ten == "dung" and D < 0.84:  # gật đầu
            dich[o("dy")] += 5 * S(D / 0.42)
            dich[o("RD")] += 5 * sin(2 * math.pi * D / 0.42 + 0.5)
        elif ten == "luuy":
            dich[o("RC")] += 4.5 * S(t / 1.15) * min(1, noi * 2.4)
        elif ten in ("chi", "chicao", "chithap"):
            dich[o("LC")] += 3.2 * S(t / 1.5) * min(1, noi * 2.2)
        elif ten == "hoi":  # lúc nhìn lên nghĩ, lúc nhìn học sinh
            nghi = D % 3.4 < 1.9
            dich[o("ng")] += 0.02 * S(D / 2.6)
            dich[o("nx")] = 0.75 * (1 if nghi else -0.9)
            dich[o("ny")] = -1 if nghi else -0.5

        # lò xo tắt dần tới hạn, hai bước nhỏ mỗi khung
        w, dt = 11.5, 1 / FPS / 2
        for _ in range(2):
            s.toc += (w * w * (dich - s.v) - 2 * w * s.toc) * dt
            s.v += s.toc * dt
        if D > 0.13:
            s.lk, s.rk = tu["LK"], tu["RK"]

        # đầu và cuối cảnh về đúng tư thế nghỉ để nối hai cảnh không giật
        bao = min(kep((het - t) / 0.28), kep(t / 0.28))
        bao = bao * bao * (3 - 2 * bao)
        v = s.nghi + (s.v - s.nghi) * bao if t > het - 0.28 or t < 0.28 else s.v
        P = dict(zip(s.SO, map(float, v)))
        P["y"] = 1.5 * sin(2 * math.pi * t / 3.7 + p[1]) * bao
        P["ng"] += (
            0.011 * sin(2 * math.pi * t / 5.1 + p[2]) + 0.018 * sin(2 * math.pi * t / 1.7 + p[3]) * noi
        ) * bao
        P["dy"] += (
            -2.6 * noi * abs(sin(2 * math.pi * t / 1.3 + p[4]))
            + 1.4 * sin(2 * math.pi * t / 2.9 + p[0]) * noi
        ) * bao
        P["q"] += 0.05 * sin(2 * math.pi * t / 6.3 + p[1]) * bao
        P["may"] += 0.35 * max(0, noi - 0.28) * bao
        P["mat"] = 1.0
        for b in s.chop:
            if 0 <= t - b < 0.17:
                P["mat"] = min(P["mat"], 1 - sin(math.pi * (t - b) / 0.17) ** 0.6)
        P["m"] = mo
        P["w"] = float(s.rong[f]) if f < len(s.rong) else 0.5
        P["LK"], P["RK"] = s.lk, s.rk
        return P
