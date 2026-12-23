"""Người giảng: nhân vật vẽ bằng cairo, mọi khớp điều khiển bằng số nên chuyển tư thế rất mượt.

Muốn đổi màu áo, tóc, da thì khai báo VIDEO({ mau: { gile: '7a3b2e' } }) trong nội dung bài.
Muốn đổi hẳn nhân vật thì sửa các hàm than, co, dau, tay ở đây. Thêm tư thế mới vào bảng TU.
"""

import math
import numpy as np

try:
    import cairocffi as cairo
except (ImportError, OSError):  # Windows dùng gói pycairo, có sẵn thư viện cairo bên trong
    import cairo

from .cau_hinh import THAY

W, H = THAY[2:]
TAM = 288  # trục giữa thân


def mau(h):
    """'#2f4b78' hoặc '2f4b78' thành bộ ba số 0..1"""
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255 for i in (0, 2, 4))


# mỗi thứ có màu chính và các màu bóng, viền đi kèm
DA, DA2, DA3 = mau("f3c29c"), mau("dfa67f"), mau("c98d68")
TOC, TOC2 = mau("241d1b"), mau("3b302c")
AO, AO2, AO3 = mau("fdfdfb"), mau("dde3ee"), mau("c3ccdb")
GI, GI2, GI3 = mau("2f4b78"), mau("263e65"), mau("3d5d90")
CV, CV2 = mau("b8433c"), mau("8f302c")
QU, QU2 = mau("4b4654"), mau("3d3946")
KI = mau("2b3550")


def doi_mau(bang):
    """bang: {'gile': '7a3b2e', ...}. Màu bóng và viền tự tính từ màu chính."""
    pha = lambda c, k: tuple(min(1.0, x * k) if k < 1 else x + (1 - x) * (k - 1) for x in c)
    cach = {
        "da": ("DA", (1, 0.9, 0.8)),
        "toc": ("TOC", (1, 1.1)),
        "ao": ("AO", (1, 0.89, 0.8)),
        "gile": ("GI", (1, 0.83, 1.1)),
        "cavat": ("CV", (1, 0.76)),
        "quan": ("QU", (1, 0.82)),
        "kinh": ("KI", (1,)),
    }
    for k, v in bang.items():
        if k not in cach:
            raise SystemExit(f"Không có màu '{k}'. Các màu đổi được: {', '.join(cach)}")
        ten, he_so = cach[k]
        for i, q in enumerate(he_so):
            globals()[ten + (str(i + 1) if i else "")] = mau(v) if q == 1 else pha(mau(v), q)
    _than.clear()


def noi(a, b, t):
    return a + (b - a) * t


def duong(cr, pts, kin=True):
    """đường cong mượt qua các điểm (Catmull-Rom)"""
    n = len(pts)
    cr.move_to(*pts[0])
    for i in range(n if kin else n - 1):
        p0, p1, p2, p3 = (pts[(i + k) % n] if kin else pts[min(max(i + k, 0), n - 1)] for k in (-1, 0, 1, 2))
        cr.curve_to(
            p1[0] + (p2[0] - p0[0]) / 6,
            p1[1] + (p2[1] - p0[1]) / 6,
            p2[0] - (p3[0] - p1[0]) / 6,
            p2[1] - (p3[1] - p1[1]) / 6,
            *p2,
        )
    if kin:
        cr.close_path()


def nhong(cr, x1, y1, r1, x2, y2, r2):
    """hình con nhộng thuôn: bao của hai hình tròn"""
    d = math.hypot(x2 - x1, y2 - y1)
    if d < 1e-3:
        cr.arc(x1, y1, max(r1, r2), 0, 7)
        return
    g = math.atan2(y2 - y1, x2 - x1)
    q = math.acos(max(-1, min(1, (r1 - r2) / d)))
    cr.new_sub_path()
    cr.arc(x1, y1, r1, g + q, g - q + 2 * math.pi)
    cr.arc(x2, y2, r2, g - q, g + q)
    cr.close_path()


def elip(cr, x, y, rx, ry, g=0):
    cr.save()
    cr.translate(x, y)
    cr.rotate(g)
    cr.scale(rx, ry)
    cr.new_sub_path()
    cr.arc(0, 0, 1, 0, 2 * math.pi)
    cr.restore()


# ---- bàn tay: gốc ở cổ tay, trục x hướng ra ngoài, lat = -1 lật gương ----
def ngon(cr, x1, y1, x2, y2, r):
    nhong(cr, x1, y1, r, x2, y2, r * 0.9)


def ban_tay(cr, kieu, lat=1):
    cr.save()
    cr.scale(1, lat)

    def to(vien=1.6):
        cr.set_source_rgb(*DA)
        cr.fill_preserve()
        cr.set_source_rgb(*DA3)
        cr.set_line_width(vien)
        cr.stroke()

    if kieu == "xoe":  # xoè, lòng bàn tay
        for g, d in ((-26, 25), (-9, 29), (7, 28), (23, 23)):
            q = math.radians(g)
            ngon(
                cr,
                21 + 6 * math.cos(q),
                13 * math.sin(q) * 1.5,
                24 + d * math.cos(q),
                13 * math.sin(q) * 1.5 + d * math.sin(q),
                5.6,
            )
            to()
        ngon(cr, 8, -9, 22, -28, 6)
        to()
        cr.new_path()
        elip(cr, 15, 0, 17, 15)
        cr.set_source_rgb(*DA)
        cr.fill()
        cr.move_to(9, 6)
        cr.curve_to(14, 9, 20, 8, 24, 4)
        cr.set_source_rgb(*DA3)
        cr.set_line_width(1.4)
        cr.stroke()
    elif kieu == "tro":  # ngón trỏ chỉ
        ngon(cr, 22, -7, 53, -9, 5.8)
        to()
        for k, y in enumerate((1, 8, 14)):
            ngon(cr, 20, y - 1, 28 - k * 2, y - 0.5, 5.4)
            to()
        cr.new_path()
        elip(cr, 14, 1, 16, 15.5)
        cr.set_source_rgb(*DA)
        cr.fill()
        ngon(cr, 9, -11, 25, -13 + 9, 5.4)
        to()
    elif kieu == "like":  # giơ ngón cái (ngón cái theo hướng -y)
        for k, y in enumerate((-9, -2, 5, 12)):
            ngon(cr, 18, y, 27 - k * 0.8, y, 5)
            to()
        cr.new_path()
        elip(cr, 13, 1, 15.5, 16)
        cr.set_source_rgb(*DA)
        cr.fill()
        ngon(cr, 12, -10, 15, -35, 6.4)
        to()
        cr.new_path()
        elip(cr, 12, -6, 9, 8)
        cr.set_source_rgb(*DA)
        cr.fill()
    elif kieu == "nam":  # nắm hờ
        for k, y in enumerate((-9, -2, 5, 11)):
            ngon(cr, 17, y, 25 - k, y + 1, 5.2)
            to()
        cr.new_path()
        elip(cr, 13, 1, 15, 15)
        cr.set_source_rgb(*DA)
        cr.fill()
        ngon(cr, 9, -10, 22, -8, 5)
        to()
    else:  # buông
        for g, d in ((-8, 21), (0, 24), (8, 22), (15, 17)):
            q = math.radians(g)
            ngon(
                cr,
                20,
                15 * math.sin(q) * 1.9,
                21 + d * math.cos(q),
                15 * math.sin(q) * 1.9 + d * math.sin(q) * 0.4,
                5.2,
            )
            to()
        cr.new_path()
        elip(cr, 14, 0, 16, 13.5)
        cr.set_source_rgb(*DA)
        cr.fill()
        ngon(cr, 7, -9, 22, -16, 5.4)
        to()
    cr.restore()


R = math.pi / 180


def tay(cr, sx, sy, a1, l1, a2, l2, kieu, goc, lat):
    """a1,l1: góc và độ dài bắp tay; a2,l2: cẳng tay; goc: bàn tay so với cẳng tay (độ, 90 là hướng xuống)"""
    ex, ey = sx + l1 * math.cos(a1 * R), sy + l1 * math.sin(a1 * R)
    hx, hy = ex + l2 * math.cos(a2 * R), ey + l2 * math.sin(a2 * R)
    g = a2 * R
    goc = goc * R
    # bàn tay
    cr.save()
    cr.translate(hx, hy)
    cr.rotate(g + goc)
    cr.translate(-3, 0)
    ban_tay(cr, kieu, lat)
    cr.restore()
    # tay áo
    cr.new_path()
    nhong(cr, sx, sy, 27, ex, ey, 22.5)
    cr.set_source_rgb(*AO2)
    cr.fill()
    cr.save()
    cr.new_path()
    nhong(cr, sx, sy, 27, ex, ey, 22.5)
    cr.clip()
    cr.new_path()
    nhong(cr, sx - 4, sy - 5, 25, ex - 4, ey - 5, 20)
    cr.set_source_rgb(*AO)
    cr.fill()
    cr.restore()
    cx, cy = hx - 7 * math.cos(g), hy - 7 * math.sin(g)
    cr.new_path()
    nhong(cr, ex, ey, 22.5, cx, cy, 17)
    cr.set_source_rgb(*AO2)
    cr.fill()
    cr.save()
    cr.new_path()
    nhong(cr, ex, ey, 22.5, cx, cy, 17)
    cr.clip()
    cr.new_path()
    nhong(cr, ex - 4, ey - 4, 20.5, cx - 3, cy - 4, 14.5)
    cr.set_source_rgb(*AO)
    cr.fill()
    cr.restore()
    # cổ tay áo
    cr.save()
    cr.translate(cx, cy)
    cr.rotate(g)
    cr.new_path()
    cr.move_to(-3, -17.5)
    cr.line_to(8, -17)
    cr.curve_to(11, -8, 11, 8, 8, 17)
    cr.line_to(-3, 17.5)
    cr.curve_to(0, 8, 0, -8, -3, -17.5)
    cr.close_path()
    cr.set_source_rgb(*AO)
    cr.fill_preserve()
    cr.set_source_rgb(*AO3)
    cr.set_line_width(1.8)
    cr.stroke()
    cr.restore()
    # nếp gấp ở khuỷu
    cr.new_path()
    cr.move_to(ex + 7 * math.cos(g), ey + 7 * math.sin(g))
    cr.set_source_rgb(*AO3)
    cr.set_line_width(2)
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.line_to(ex + 15 * math.cos(g + 0.9), ey + 15 * math.sin(g + 0.9))
    cr.stroke()


def than(cr, y):
    """quần, sơ mi, gi lê"""
    x = TAM
    # quần
    cr.move_to(x - 84, 560 + y * 0.3)
    cr.line_to(x - 88, H + 4)
    cr.line_to(x + 88, H + 4)
    cr.line_to(x + 84, 560 + y * 0.3)
    cr.close_path()
    cr.set_source_rgb(*QU)
    cr.fill()
    cr.move_to(x + 2, 640)
    cr.line_to(x + 1, H + 4)
    cr.set_source_rgb(*QU2)
    cr.set_line_width(5)
    cr.stroke()
    cr.move_to(x + 30, 620)
    cr.curve_to(x + 60, 640, x + 78, 700, x + 80, H + 4)
    cr.line_to(x + 90, H + 4)
    cr.line_to(x + 86, 610)
    cr.close_path()
    cr.set_source_rgb(*QU2)
    cr.fill()
    # sơ mi (vai)
    duong(
        cr,
        [
            (x - 30, 236 + y),
            (x - 66, 249 + y),
            (x - 93, 264 + y),
            (x - 104, 288 + y),
            (x - 86, 318 + y),
            (x, 372 + y),
            (x + 86, 318 + y),
            (x + 104, 288 + y),
            (x + 93, 264 + y),
            (x + 66, 249 + y),
            (x + 30, 236 + y),
            (x, 240 + y),
        ],
    )
    cr.set_source_rgb(*AO)
    cr.fill()

    # gi lê
    def gile():
        cr.move_to(x - 60, 250 + y)
        cr.curve_to(x - 84, 268 + y, x - 90, 300 + y, x - 88, 350 + y)
        cr.curve_to(x - 88, 440 + y * 0.7, x - 92, 520 + y * 0.5, x - 96, 618 + y * 0.3)
        cr.curve_to(x - 60, 632 + y * 0.3, x - 24, 634 + y * 0.3, x, 652 + y * 0.3)
        cr.curve_to(x + 24, 634 + y * 0.3, x + 60, 632 + y * 0.3, x + 96, 618 + y * 0.3)
        cr.curve_to(x + 92, 520 + y * 0.5, x + 88, 440 + y * 0.7, x + 88, 350 + y)
        cr.curve_to(x + 90, 300 + y, x + 84, 268 + y, x + 60, 250 + y)
        cr.line_to(x + 34, 240 + y)
        cr.line_to(x, 372 + y)
        cr.line_to(x - 34, 240 + y)
        cr.close_path()

    gile()
    cr.set_source_rgb(*GI)
    cr.fill()
    cr.save()
    gile()
    cr.clip()
    cr.move_to(x + 96, 250 + y)
    cr.curve_to(x + 52, 330 + y, x + 62, 500 + y, x + 40, 660)
    cr.line_to(x + 120, 660)
    cr.line_to(x + 120, 250)
    cr.close_path()
    cr.set_source_rgb(*GI2)
    cr.fill()
    cr.move_to(x, 372 + y)
    cr.line_to(x, 652 + y * 0.3)
    cr.set_source_rgb(*GI2)
    cr.set_line_width(3)
    cr.stroke()
    cr.restore()
    cr.move_to(x - 58, 250 + y)
    cr.line_to(x - 34, 240 + y)
    cr.line_to(x, 372 + y)
    cr.line_to(x + 34, 240 + y)
    cr.line_to(x + 58, 250 + y)
    cr.set_source_rgb(*GI3)
    cr.set_line_width(5)
    cr.set_line_join(cairo.LINE_JOIN_ROUND)
    cr.stroke()
    for k in range(4):
        yy = 412 + k * 56 + y * (0.8 - k * 0.15)
        elip(cr, x + 10, yy, 5, 5)
        cr.set_source_rgb(*mau("e9cf8a"))
        cr.fill()
    # túi ngực và bút
    cr.move_to(x + 36, 352 + y)
    cr.line_to(x + 72, 348 + y)
    cr.set_source_rgb(*GI3)
    cr.set_line_width(4)
    cr.stroke()
    cr.move_to(x + 58, 349 + y)
    cr.line_to(x + 58, 326 + y)
    cr.set_source_rgb(*mau("f2d78a"))
    cr.set_line_width(5)
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.stroke()


def co(cr, y):
    """cổ, cà vạt, cổ áo"""
    x = TAM
    # cổ
    cr.move_to(x - 25, 190 + y)
    cr.line_to(x - 27, 244 + y)
    cr.curve_to(x - 14, 268 + y, x + 14, 268 + y, x + 27, 244 + y)
    cr.line_to(x + 25, 190 + y)
    cr.close_path()
    cr.set_source_rgb(*DA2)
    cr.fill()
    # cà vạt
    cr.move_to(x - 11, 262 + y)
    cr.line_to(x + 11, 262 + y)
    cr.line_to(x + 7, 280 + y)
    cr.line_to(x + 15, 352 + y)
    cr.line_to(x, 372 + y)
    cr.line_to(x - 15, 352 + y)
    cr.line_to(x - 7, 280 + y)
    cr.close_path()
    cr.set_source_rgb(*CV)
    cr.fill()
    cr.move_to(x + 2, 280 + y)
    cr.line_to(x + 7, 280 + y)
    cr.line_to(x + 15, 352 + y)
    cr.line_to(x, 372 + y)
    cr.close_path()
    cr.set_source_rgb(*CV2)
    cr.fill()
    cr.move_to(x - 8, 279 + y)
    cr.line_to(x + 8, 279 + y)
    cr.set_source_rgb(*CV2)
    cr.set_line_width(2.4)
    cr.stroke()
    # cổ áo
    for s in (-1, 1):
        cr.move_to(x + s * 28, 234 + y)
        cr.line_to(x + s * 2, 262 + y)
        cr.line_to(x + s * 21, 290 + y)
        cr.line_to(x + s * 43, 246 + y)
        cr.close_path()
        cr.set_source_rgb(*AO)
        cr.fill_preserve()
        cr.set_source_rgb(*AO3)
        cr.set_line_width(2)
        cr.set_line_join(cairo.LINE_JOIN_ROUND)
        cr.stroke()


def dau(cr, p, y):
    """p: q quay (-1 trái..1 phải), ng nghiêng (rad), dy, may, nhiu, mat (0 nhắm..1 mở), nx, ny hướng nhìn, m, w, cuoi"""
    q = p["q"]
    cr.save()
    cr.translate(TAM + q * 7 + p.get("dx", 0), 226 + y)
    cr.rotate(p["ng"])
    cr.translate(0, -76 + p["dy"])
    # tai
    for s in (-1, 1):
        k = 1 + 0.5 * q * s  # tai bên quay đi thì ẩn dần
        ex = s * 60 - q * 9
        elip(cr, ex, 5, 10.5 * max(0.35, min(1, 1.0 - 0.55 * max(0, q * s))), 17)
        cr.set_source_rgb(*DA2)
        cr.fill()
        elip(cr, ex + s * 1.5, 6, 5 * max(0.3, 1 - 0.6 * max(0, q * s)), 9)
        cr.set_source_rgb(*DA3)
        cr.set_line_width(1.8)
        cr.stroke()
    # tóc sau gáy
    elip(cr, -q * 3, -26, 63, 58)
    cr.set_source_rgb(*TOC)
    cr.fill()
    # mặt
    c = q * 5
    cr.move_to(-57, -18)
    cr.curve_to(-59, 26, -46 + c * 0.5, 58, -17 + c, 73)
    cr.curve_to(-7 + c, 78, 7 + c, 78, 17 + c, 73)
    cr.curve_to(46 + c * 0.5, 58, 59, 26, 57, -18)
    cr.curve_to(55, -62, -55, -62, -57, -18)
    cr.close_path()
    cr.set_source_rgb(*DA)
    cr.fill()
    # má
    f = q * 13
    for s in (-1, 1):
        elip(cr, s * 35 + f, 34, 11.5, 7.5)
        cr.set_source_rgba(0.93, 0.47, 0.40, 0.20)
        cr.fill()
    # tóc trước: rẽ ngôi lệch
    h = q * 7
    cr.move_to(-62, 10)
    cr.curve_to(-72, -46, -46, -92, 4, -90)
    cr.curve_to(52, -92, 74, -50, 62, 10)
    cr.curve_to(59, -6, 58, -20, 50 + h * 0.4, -31)
    cr.curve_to(28 + h, -26, 0 + h, -32, -16 + h, -44)
    cr.curve_to(-26 + h, -33, -44 + h * 0.5, -27, -51, -19)
    cr.curve_to(-56, -10, -59, 0, -62, 10)
    cr.close_path()
    cr.set_source_rgb(*TOC)
    cr.fill()
    cr.move_to(-14 + h, -48)
    cr.curve_to(-4 + h, -66, 20 + h, -76, 40 + h * 0.5, -68)
    cr.set_source_rgb(*TOC2)
    cr.set_line_width(4.5)
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.stroke()
    cr.move_to(-30 + h, -52)
    cr.curve_to(-26 + h, -66, -14 + h, -76, 0 + h, -80)
    cr.set_line_width(3.5)
    cr.stroke()
    # lông mày
    cr.set_source_rgb(*TOC)
    cr.set_line_width(5.2)
    for s in (-1, 1):
        nh, ma = p["nhiu"], p["may"]
        x0, x1 = s * 13 + f, s * 38 + f
        y0, y1 = -15 - ma * 8 + nh * 5, -14 - ma * 7 - nh * 3
        cr.move_to(x0, y0)
        cr.curve_to(noi(x0, x1, 0.35), y0 - 4.5, noi(x0, x1, 0.7), y1 - 4, x1, y1 + 2)
        cr.stroke()
    # mắt
    mo = p["mat"]
    for s in (-1, 1):
        x, yy = s * 25 + f + p["nx"] * 4.2, 6 + p["ny"] * 3.4
        if mo > 0.16:
            elip(cr, x, yy, 5.1, 6.6 * mo)
            cr.set_source_rgb(0.13, 0.10, 0.10)
            cr.fill()
            if mo > 0.5:
                elip(cr, x + 1.9, yy - 2.6 * mo, 1.7, 1.8 * mo)
                cr.set_source_rgb(1, 1, 1)
                cr.fill()
        else:
            cr.move_to(s * 25 + f - 6.5, 7)
            cr.curve_to(s * 25 + f - 2, 10, s * 25 + f + 2, 10, s * 25 + f + 6.5, 7)
            cr.set_source_rgb(0.13, 0.10, 0.10)
            cr.set_line_width(3)
            cr.stroke()
    # kính
    cr.set_line_width(3.1)
    for s in (-1, 1):
        gx, w2, h2, r = s * 25 + f, 19.5 * (1 - 0.10 * max(0, q * s)), 16.5, 8.5
        cr.new_sub_path()
        cr.arc(gx + w2 - r, 5 - h2 + r, r, -math.pi / 2, 0)
        cr.arc(gx + w2 - r, 5 + h2 - r, r, 0, math.pi / 2)
        cr.arc(gx - w2 + r, 5 + h2 - r, r, math.pi / 2, math.pi)
        cr.arc(gx - w2 + r, 5 - h2 + r, r, math.pi, 1.5 * math.pi)
        cr.close_path()
        cr.set_source_rgba(1, 1, 1, 0.16)
        cr.fill_preserve()
        cr.set_source_rgb(*KI)
        cr.stroke()
    cr.move_to(-6 + f, 2)
    cr.curve_to(-2 + f, -1, 2 + f, -1, 6 + f, 2)
    cr.stroke()
    cr.set_line_width(2.6)
    cr.move_to(-44.5 + f, 1)
    cr.line_to(-58 - q * 3, -1)
    cr.stroke()
    cr.move_to(44.5 + f, 1)
    cr.line_to(58 - q * 3, -1)
    cr.stroke()
    # mũi
    g = q * 17
    cr.move_to(1 + g, 15)
    cr.curve_to(-5 + g + q * 2, 24, -5 + g, 28, 3 + g, 28)
    cr.set_source_rgb(*DA3)
    cr.set_line_width(2.6)
    cr.stroke()
    # miệng
    m, w, cu = p["m"], p["w"], p["cuoi"]
    k = q * 14
    hw = 9 + 10.5 * w + 2.5 * max(0, cu)
    yc = 48 - cu * 3.2 * (1 if m < 0.3 else 0.7)
    if m < 0.05:
        cr.move_to(-hw - 1 + k, yc)
        cr.curve_to(-hw * 0.45 + k, yc + 2 + cu * 8, hw * 0.45 + k, yc + 2 + cu * 8, hw + 1 + k, yc)
        cr.set_source_rgb(*mau("9c4a3e"))
        cr.set_line_width(3.2)
        cr.stroke()
    else:
        up, dn = 1.5 + m * 6.5, 3 + m * 23 + max(0, cu) * 3

        def mieng():
            cr.move_to(-hw + k, yc)
            cr.curve_to(-hw * 0.55 + k, yc - up, hw * 0.55 + k, yc - up, hw + k, yc)
            cr.curve_to(hw * 0.72 + k, yc + dn, -hw * 0.72 + k, yc + dn, -hw + k, yc)
            cr.close_path()

        mieng()
        cr.set_source_rgb(*mau("6d1f2a"))
        cr.fill()
        cr.save()
        mieng()
        cr.clip()
        elip(cr, k, yc + dn * 0.86, hw * 0.62, 7 + m * 3)
        cr.set_source_rgb(*mau("e07d80"))
        cr.fill()
        cr.rectangle(-hw + k, yc - up - 2, 2 * hw, up * 0.55 + 2.6 + m * 3.6)
        cr.set_source_rgb(1, 1, 1)
        cr.fill()
        cr.restore()
        mieng()
        cr.set_source_rgb(*mau("b9604f"))
        cr.set_line_width(2.4)
        cr.set_line_join(cairo.LINE_JOIN_ROUND)
        cr.stroke()
    cr.restore()


# ---- tư thế ----
# q quay đầu (-1 trái, 1 phải), ng nghiêng đầu (rad), dx dy dời đầu, may nhướng mày, nhiu cau mày,
# mat mở mắt (0..1), nx ny hướng nhìn, m độ mở miệng, w độ rộng miệng, cuoi mỉm cười, y nhịp thở.
# LA LB bắp tay trái (góc, dài), LC LD cẳng tay (góc, dài), LG góc bàn tay so với cẳng tay. R là tay phải.
# Góc tính bằng độ, 0 là sang phải, 90 là hướng xuống. Trái, phải tính theo phía người xem.
# fmt: off
MAC = dict(q=0., ng=0., dy=0., dx=0., may=0., nhiu=0., mat=1., nx=0., ny=0., m=0., w=.5, cuoi=.5, y=0.,
           LA=104., LB=122., LC=84., LD=112., LG=0., RA=76., RB=122., RC=96., RD=112., RG=0.)
SO = list(MAC)

# mỗi tư thế chỉ ghi phần khác lúc nghỉ; LK, RK là kiểu bàn tay: buong, xoe, tro, nam, like
TU = {
    'nghi':    dict(LK='buong', RK='buong'),
    # đang giảng, một tay hoặc hai tay
    'noi':     dict(LK='buong', RK='xoe', RA=72., RB=112., RC=216., RD=92., RG=26., q=-.05),
    'noi2':    dict(LK='xoe', RK='xoe', LA=109., LB=112., LC=-38., LD=88., LG=-24.,
                    RA=71., RB=112., RC=218., RD=88., RG=24.),
    # chỉ vào bảng: ngang tầm, lên cao, xuống thấp
    'chi':     dict(LK='tro', RK='buong', LA=118., LB=104., LC=245., LD=100., LG=-48.,
                    q=-.8, nx=-1., ny=-.1, ng=-.015, may=.25),
    'chicao':  dict(LK='tro', RK='buong', LA=126., LB=98., LC=254., LD=108., LG=-34.,
                    q=-.75, nx=-1., ny=-.5, ng=.02, may=.45),
    'chithap': dict(LK='tro', RK='buong', LA=108., LB=110., LC=209., LD=62., LG=-36.,
                    q=-.8, nx=-1., ny=.55, ng=-.05),
    # chống cằm chờ học sinh trả lời
    'hoi':     dict(LK='nam', RK='nam', LA=89., LB=112., LC=4., LD=112., LG=0.,
                    RA=79., RB=82., RC=241., RD=119., RG=-6., q=.12, nx=.75, ny=-1., ng=.055, may=.9, cuoi=.65),
    # đáp án đúng, lưu ý, đáp án sai
    'dung':    dict(LK='buong', RK='like', RA=72., RB=106., RC=203., RD=78., RG=-22., cuoi=1., may=.75),
    'luuy':    dict(LK='buong', RK='tro', RA=61., RB=88., RC=266., RD=121., RG=5., may=.85, q=.05, cuoi=.35),
    'sai':     dict(LK='buong', RK='tro', RA=62., RB=88., RC=266., RD=112., RG=6., nhiu=.32, cuoi=.05, may=.2, q=-.08),
    # vẫy tay chào
    'vay':     dict(LK='buong', RK='xoe', RA=62., RB=92., RC=261., RD=116., RG=6., cuoi=1., may=.7),
}
# fmt: on
for k in TU:
    TU[k] = {**MAC, **TU[k]}

_than = {}


def nen_than(y):
    """thân mình ít đổi: vẽ sẵn theo từng nấc 0,25 điểm ảnh"""
    k = round(y * 4)
    if k not in _than:
        s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
        c = cairo.Context(s)
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        than(c, k / 4)
        co(c, k / 4)
        s.flush()
        _than[k] = s
    return _than[k], k / 4


def ve(cr, p):
    """vẽ cả người vào ngữ cảnh cairo đã đặt gốc ở góc vùng"""
    x = TAM
    s, y = nen_than(p["y"])
    cr.set_source_surface(s, 0, 0)
    cr.paint()
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    tay(cr, x - 88, 286 + y, p["LA"], p["LB"], p["LC"], p["LD"], p["LK"], p["LG"], 1)
    dau(cr, p, y)
    tay(cr, x + 88, 286 + y, p["RA"], p["RB"], p["RC"], p["RD"], p["RK"], p["RG"], -1)
