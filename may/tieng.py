"""Xử lý giọng đọc: dàn lại quãng nghỉ, tính khẩu hình, thêm tiếng động nhỏ."""

import json
import os
import subprocess

import numpy as np

from . import khop
from .cau_hinh import DEM, FPS, XOA, ffmpeg

SR = khop.SR


def doc(duong_dan):
    """giải mã một file âm thanh thành mảng int16, một kênh"""
    lenh = [ffmpeg(), "-v", "error", "-i", duong_dan, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(lenh, capture_output=True, check=True).stdout, np.int16)


def phan_tich(mp3, doc_nhip):
    """Tìm mọi quãng nghỉ trong file giọng: (âm thanh, [(a, b, loại, có phải cuối nhịp)], đầu, cuối, cảnh báo).

    doc_nhip: lời đọc của từng nhịp. Cạnh file mp3 có file json cùng tên ghi mốc giờ từng từ.
    """
    am = doc(mp3)
    t = " ".join(doc_nhip)
    cac_nghi, dau, cuoi = khop.khop(am, t)
    bien = set(np.cumsum([len(x) + 1 for x in doc_nhip])[:-1] - 1)  # vị trí ký tự ở cuối mỗi nhịp

    tu, moc_tu, p = [], [], 0
    if os.path.exists(mp3[:-4] + ".json"):
        with open(mp3[:-4] + ".json", encoding="utf-8") as f:
            tu = json.load(f)
    for bat_dau, _, chu in tu:
        k = t.find(chu, p)
        if 0 <= k <= p + 60:
            moc_tu.append((k, bat_dau + 0.14))
            p = k + len(chu)

    ra, canh_bao = [], []
    for q, loai, a, b, chac in cac_nghi:
        if not chac:  # không thấy khoảng lặng: lấy mốc của từ kế tiếp, dò chỗ nhỏ tiếng nhất quanh đó
            sau = [g for k, g in moc_tu if k >= q]
            if sau:
                m = sau[0]
                i0 = max(0, int((m - 0.22) * SR))
                z = am[i0 : int((m + 0.08) * SR)].astype(np.float32)
                e = np.convolve(z * z, np.ones(480), "valid")
                a = b = (i0 + int(e.argmin()) + 240) / SR if len(e) else m
            if q in bien:
                canh_bao.append(f"giọng đọc dính liền ở giây {a:.1f}: ...{t[max(0, q - 24):q]}")
        ra.append((a, b, loai, q in bien))
    return am, ra, dau, cuoi, canh_bao


def dan_tieng(mp3, doc_nhip, nhip, dau=0.5):
    """Dàn giọng đọc theo thời gian của cảnh. Máy đọc nghỉ hơi lâu nên rút bớt quãng nghỉ, riêng sau câu hỏi thì
    chừa chỗ cho đồng hồ đếm giây.

    nhip: [{b, cho}] theo thứ tự; dau: số giây im lặng ở đầu cảnh.
    Trả về (âm thanh float32, [(bắt đầu, kết thúc)] từng nhịp, lúc hết tiếng, cảnh báo).
    """
    am, cac_nghi, d, c, canh_bao = phan_tich(mp3, doc_nhip)
    x = am.astype(np.float32) / 32768
    ra = [np.zeros(int(dau * SR), np.float32)]
    moc = []
    t = dau  # đang ở giây nào của cảnh
    lay_tu = d - 0.02  # đã chép file giọng tới giây nào
    t0 = dau + 0.02  # nhịp hiện tại bắt đầu lúc nào
    i = 0

    def chep(u, v):
        """chép đoạn giọng u..v, hai mép làm mờ để không nổ tiếng"""
        nonlocal t
        s = x[max(0, int(u * SR)) : int(v * SR)].copy()
        n = min(96, len(s) // 2)
        if n:
            s[:n] *= np.linspace(0, 1, n)
            s[-n:] *= np.linspace(1, 0, n)
        ra.append(s)
        t += len(s) / SR

    def im(g):
        nonlocal t
        n = int(round(g * SR))
        ra.append(np.zeros(n, np.float32))
        t += n / SR

    for u, v, loai, cuoi_nhip in cac_nghi:
        g = v - u
        if cuoi_nhip and nhip[i].get("cho"):
            moi = DEM + 0.7
        elif cuoi_nhip:
            doi_doan = nhip[i + 1]["b"] // 10 != nhip[i]["b"] // 10
            moi = (0.62 if doi_doan else 0.46) if loai == "S" else min(g, 0.30)
        else:
            moi = min(g, 0.50 if loai == "S" else 0.27)
        if g <= 0.02:  # không có khoảng lặng thật: không cắt, chỉ ghi mốc
            if cuoi_nhip:
                chep(lay_tu, u)
                moc.append((t0, t))
                if nhip[i].get("cho"):
                    im(DEM + 0.7)
                lay_tu, t0 = v, t
                i += 1
            continue
        du = min(0.12, g / 2)  # giữ đuôi âm và hơi lấy vào
        chep(lay_tu, u + du)
        them = moi - 2 * du if moi >= g else max(0, moi - 2 * du)
        im(them)
        lay_tu = v - du
        if cuoi_nhip:
            moc.append((t0, t - max(0, moi - 2 * du) - du))
            t0 = t + du
            i += 1
    chep(lay_tu, min(c + 0.10, len(x) / SR))
    moc.append((t0, t - 0.1))
    return np.concatenate(ra), moc, t, canh_bao


def gia_lap(nhip, dau=0.5):
    """chưa có giọng: ước lượng thời gian mỗi nhịp theo số ký tự"""
    t, moc = dau, []
    for n in nhip:
        s = n["t"]
        nghi = s.count(",") * 0.2 + max(0, sum(s.count(k) for k in ".?!") - 1) * 0.45
        d = max(1.1, khop.do_dai(s) / 13.8 + nghi)
        moc.append((t, t + d))
        t += d + (DEM + 0.7 if n.get("cho") else 0.6)
    return None, moc, t - 0.6, []


def khau_hinh(x, n):
    """độ mở miệng và độ rộng miệng (0..1) cho từng khung hình, tính từ âm lượng và âm sắc"""
    m = np.zeros(n, np.float32)
    w = np.full(n, 0.5, np.float32)
    if x is None:
        return m, w
    b, L = SR // FPS, 1024
    cua = np.hanning(L)
    f = np.fft.rfftfreq(L, 1 / SR)
    dai_thap, dai_giua, dai_cao = (f > 250) & (f < 900), (f > 1500) & (f < 3200), f > 4000
    dem = np.pad(x, (L // 2, L))
    to, sang, xi = np.zeros(n), np.zeros(n), np.zeros(n)
    for i in range(min(n, len(x) // b)):
        s = dem[i * b : i * b + L] * cua
        S = np.abs(np.fft.rfft(s)) ** 2
        c1, c2, c3 = S[dai_thap].sum(), S[dai_giua].sum(), S[dai_cao].sum()
        to[i] = np.sqrt((s * s).mean())
        sang[i] = c2 / (c1 + c2 + 1e-9)  # âm i, e thì miệng rộng; âm o, u thì tròn
        xi[i] = c3 / (c1 + c2 + c3 + 1e-9)
    moc = np.percentile(to[to > 1e-3], 88) if (to > 1e-3).any() else 1
    mo = np.clip(20 * np.log10(to / moc + 1e-6) / 26 + 1, 0, 1) ** 1.35  # nhỏ hơn 26 dB là khép
    mo *= 1 - 0.75 * np.clip(xi * 1.6, 0, 1)  # âm xì thì khép bớt
    cham = np.convolve(np.pad(mo, 5, mode="edge"), np.ones(11) / 11, "valid")
    mo = np.clip(0.52 * mo + 1.5 * (mo - cham), 0, 1)  # nhấn từng âm tiết
    rong = np.clip(0.18 + sang * 2.6, 0, 1)
    y, z = 0.0, 0.5
    for i in range(n):
        y += (mo[i] - y) * (0.72 if mo[i] > y else 0.5)
        z += (rong[i] - z) * 0.4
        m[i], w[i] = y, z
    # nhép sớm hơn tiếng một khung cho tự nhiên
    m = np.concatenate([m[1:], [0]])
    w = np.concatenate([w[1:], [0.5]])
    m[m < 0.045] = 0
    return np.clip(m * 0.95, 0, 1), w


def tieng_dong(n, ds):
    """n mẫu âm thanh chứa các tiếng động ds = [(giây, loại)]: dung chuông, tich đồng hồ, het hết giờ, lau bảng"""
    o = np.zeros(n, np.float32)
    r = np.random.default_rng(3)
    sin = lambda f, u: np.sin(2 * np.pi * f * u)
    for t, loai in ds:
        i = int(t * SR)
        if i < 0 or i >= n:
            continue
        if loai == "dung":
            u = np.arange(int(0.75 * SR)) / SR
            hai = np.where(u > 0.09, sin(1318.5, u - 0.09) * np.exp(-(u - 0.09) * 6), 0)
            s = (sin(880, u) * np.exp(-u * 7) + 0.7 * hai) * 0.055 * np.minimum(1, u * 300)
        elif loai == "tich":
            u = np.arange(int(0.05 * SR)) / SR
            s = sin(1500, u) * np.exp(-u * 95) * 0.030
        elif loai == "het":
            u = np.arange(int(0.5 * SR)) / SR
            s = sin(659, u) * np.exp(-u * 8) * 0.045 * np.minimum(1, u * 300)
        else:
            m = int(XOA * SR)
            z = r.normal(0, 1, m)
            z = np.convolve(z, np.ones(5) / 5, "same") - np.convolve(z, np.ones(40) / 40, "same")
            u = np.arange(m) / m
            s = z * 0.030 * np.sin(np.pi * u) ** 0.7 * (0.55 + 0.45 * np.abs(np.sin(np.pi * 3.5 * u)))
        e = min(n, i + len(s))
        o[i:e] += s[: e - i].astype(np.float32)
    return o
