"""Quay một cảnh.

Mỗi khung hình có bốn lớp: mặt bảng (chụp từ trình duyệt), thầy (vẽ bằng cairo), phụ đề và tờ giấy ghim.
Khung nào bảng không đổi thì không chụp lại, chỉ vẽ thầy, nên nhanh hơn quay màn hình nhiều lần.
Kết quả của một cảnh là một file mp4 không tiếng và một file npy chứa giọng cùng tiếng động.
"""

import json
import math
import os
import subprocess
import zlib

import cv2
import numpy as np

from . import thay, tieng
from .anh import Khung, dan, doc_anh
from .cau_hinh import BANG, CAO, DEM, FPS, IM_LANG, MANG_PHAN, NEN_HINH, PHU_DE, RONG, THAY, TIN, XOA, ffmpeg
from .dien import Dien, kep, lich_tu_the
from .thay import cairo
from .trinh_duyet import TrinhDuyet, mo_bai

BX, BY, BW, BH = BANG
TX, TY, TW, TH = THAY
PX, PY, PW, PH = PHU_DE
NX, NY, NW, NH = TIN
O_SPRITE = (320, 120, 360, 90)  # chỗ vẽ gói tin và số đếm trong nho.html


class Xuong:
    """Giữ trình duyệt đang mở bài và những mảnh hình dùng lại nhiều lần. Mỗi tiến trình quay có một Xuong."""

    def __init__(s, cac_file):
        s.td = TrinhDuyet()
        mo_bai(s.td, cac_file)
        s.td.mo("khung.html", RONG, CAO)
        s.td.mo("nho.html", 1564, 380)
        s.td.goi("document.fonts.ready.then(()=>1)", "khung.html")
        s.td.goi("sanSang", "nho.html")
        s.canh = s.td.goi("dsCanh()")
        thay.doi_mau(s.td.goi("TT.mau"))
        s.nen = doc_anh(s.td.chup(None, "khung.html", png=True))
        s.td.goi("document.getElementById('gie').style.display='none'", "khung.html")
        s.nen_khong_lau = doc_anh(s.td.chup(None, "khung.html", png=True))  # máng phấn lúc đang cầm bông lau
        s.td.goi("bang.innerHTML=''")
        s.bang_trong = doc_anh(s.td.chup("0"))
        s.lau = bong_lau()
        s._goi, s._so, s._pd, s._tin = {}, {}, {}, {}

    def dong(s):
        s.td.dong()

    def sprite(s, js, o=O_SPRITE):
        """chụp một mảnh trên nền đen rồi nền trắng để tách độ trong, trả về ảnh BGRA cắt sát"""
        x, y, w, h = o
        hai = []
        for nen in ("#000", "#fff"):
            s.td.goi(js % json.dumps(nen), "nho.html")
            anh = doc_anh(s.td.chup(None, "nho.html", png=True))
            hai.append(anh[y : y + h, x : x + w].astype(np.int32))
        a = 255 - np.clip((hai[1] - hai[0]).mean(2), 0, 255)
        sp = np.dstack([hai[0], a[:, :, None]]).clip(0, 255).astype(np.uint8)
        yy, xx = np.nonzero(sp[:, :, 3] > 2)
        cy, cx = h // 2, w // 2
        ry = min(max(abs(yy - cy).max(), 4) + 3, h // 2)
        rx = min(max(abs(xx - cx).max(), 4) + 3, w // 2)
        return sp[cy - ry : cy + ry, cx - rx : cx + rx].copy()

    def goi_tin(s, g):
        """chấm tròn hoặc nhãn chữ chạy trên đường (hàm di trong ve.js)"""
        k = (g["s"], g["c"], g["r"])
        if k not in s._goi:
            s._goi[k] = s.sprite(f"goiTin({json.dumps(g['s'])},{json.dumps(g['c'])},{g['r']},%s)")
        return s._goi[k]

    def so(s, n):
        """chữ số trong đồng hồ đếm giây"""
        if n not in s._so:
            s._so[n] = s.sprite(f"so({n},%s)", (320, 120, 90, 90))
        return s._so[n]

    def _manh(s, js, x, y, w, h):
        s.td.goi(js, "nho.html")
        im = doc_anh(s.td.chup(None, "nho.html", png=True))[y : y + h, x : x + w].copy()
        k = Khung()
        k.dat(im, 0, 0)
        return k.lay(0, 0, w, h)

    def phu_de(s, chu):
        if chu not in s._pd:
            s._pd[chu] = s._manh(f"pd({json.dumps(chu)})", 0, 0, PW, PH)
        return s._pd[chu]

    def tin(s, k):
        """tờ giấy ghim của cảnh k"""
        k = max(0, k)
        if k not in s._tin:
            s._tin[k] = s._manh(f"tin({json.dumps(s.canh[k]['tin'])})", 0, 120, NW, NH)
        return s._tin[k]


class Quay:
    """Quay cảnh thứ k. giong: đường dẫn file mp3 của cảnh, None thì ước lượng thời gian theo độ dài lời."""

    def __init__(s, xuong, k, giong=None):
        s.x, s.k = xuong, k
        s.canh = c = xuong.canh[k]
        s.la_cuoi = k == len(xuong.canh) - 1  # cảnh cuối video: giữ bảng rồi tối dần, không lau
        s.nhip = xuong.td.goi(f"dungCanh({k})")["nhip"]
        s.canh_bao = []

        # 1. thời gian của từng nhịp
        dau = {"bai": 0.62, "cau": 0.5, "phan": 0.85, "bia": 0.5}[c["loai"]]
        if not s.nhip:
            am, s.moc, het = None, [], IM_LANG.get(c["loai"], 5.0) - 0.75
        elif giong:
            am, s.moc, het, s.canh_bao = tieng.dan_tieng(giong, c["doc"], s.nhip, dau)
        else:
            am, s.moc, het, _ = tieng.gia_lap(s.nhip, dau)
        s.am = am
        s.T_xoa = het + (0.95 if c["loai"] == "cau" else 0.75) + (3.2 if s.la_cuoi else 0)
        s.N = math.ceil((s.T_xoa + (0 if s.la_cuoi else XOA + 0.06)) * FPS)
        s.f_xoa = s.N if s.la_cuoi else int(s.T_xoa * FPS)

        # 2. bước nào của bảng bắt đầu ở giây nào (hình ra sớm hơn lời một chút)
        s.buoc = {}
        for (a, _), n in zip(s.moc, s.nhip):
            s.buoc.setdefault(n["b"], max(0.0, a - (0.16 if n["b"] else 9)))
        s.buoc.setdefault(0, 0.0)
        lich = xuong.td.goi(f"lich({json.dumps([[b, t] for b, t in s.buoc.items()])},{s.T_xoa})")
        s.khung_doi = set(lich["khung"])  # những khung mà bảng có thay đổi, chỉ chụp các khung này
        s.goi, s.dong_ho = lich["goi"], lich["dongho"]

        # 3. thầy
        if am is not None:
            mieng, rong = tieng.khau_hinh(am, s.N)
        else:  # quay nháp: nhép miệng giả
            mieng, rong = np.zeros(s.N, np.float32), np.full(s.N, 0.5, np.float32)
            for a, b in s.moc:
                for f in range(int(a * FPS), min(s.N, int(b * FPS))):
                    mieng[f] = 0.28 + 0.26 * math.sin(f * 1.35) + 0.08 * math.sin(f * 0.47)
        dau_tien = next((i for i, y in enumerate(xuong.canh) if y["doc"]), -1)
        chao = k == dau_tien and c["loai"] != "cau"
        cuoi = s.la_cuoi and len({n["b"] for n in s.nhip}) > 1
        tu_the = lich_tu_the(c, s.nhip, s.moc, lich["vung"], chao, cuoi)
        s.dien = Dien(tu_the, s.N, mieng, rong, zlib.crc32(c["id"].encode()) % 9999)

        # 4. đồng hồ đếm giây sau câu hỏi, và phụ đề
        s.dem = [(b + 0.32, b + 0.32 + DEM) for (_, b), n in zip(s.moc, s.nhip) if n["cho"]]
        s.phu_de = s._lich_phu_de(het)
        s._dung_lop()

    def _lich_phu_de(s, het):
        """gộp các nhịp ngắn liền nhau trong cùng một đoạn thành một dòng phụ đề trọn ý"""
        nhom = []
        for (a, _), n in zip(s.moc, s.nhip):
            doan = n["b"] if s.canh["loai"] == "cau" else n["b"] // 10
            g = nhom[-1] if nhom else None
            if (
                g
                and g[2] == doan
                and len(g[1]) + 1 + len(n["t"]) <= 118
                and (g[1][-1] not in ".?!" or len(g[1]) < 46 or len(n["t"]) < 30)
            ):
                g[1] += " " + n["t"]
            else:
                nhom.append([max(0, a - 0.06), n["t"], doan])
        trong = s.x.phu_de("")
        ra = [(a, s.x.phu_de(chu)) for a, chu, _ in nhom]
        return ra + [(s.N / FPS + 1 if s.la_cuoi else het + 0.5, trong)]

    def _dung_lop(s):
        """dựng khung nền và các lớp đệm"""
        x = s.x
        s.K = Khung()
        s.K.dat(x.nen, 0, 0)
        s.tin_cu, s.tin_moi = x.tin(s.k - 1), x.tin(s.k)
        s.K.dan3(s.tin_moi, NX, NY)
        s.K.dan3(x.phu_de(""), PX, PY)
        s.nen_thay = cv2.cvtColor(x.nen[TY:CAO, TX : TX + TW], cv2.COLOR_BGR2BGRA)  # phần nền sau lưng thầy
        s.lop = np.empty_like(s.nen_thay)
        s.mat = cairo.ImageSurface.create_for_data(s.lop, cairo.FORMAT_ARGB32, TW, TH)
        s.cr = cairo.Context(s.mat)
        s.tinh = x.bang_trong.copy()  # mặt bảng vừa chụp, chưa có gói tin và đồng hồ
        s.bang = s.tinh.copy()  # mặt bảng đang hiện
        s.o_cu = []  # những ô đã dán gói tin ở khung trước, khung này phải trả lại
        s.i_pd = -1
        s.mo = None

    # ---- từng lớp ----
    def _dan_bang(s, x0, y0, x1, y1):
        """đưa một ô của mặt bảng vào khung hình, và vào phần nền sau lưng thầy"""
        x0, y0 = max(0, x0) & ~1, max(0, y0) & ~1
        x1, y1 = min(BW, x1 + 1) & ~1, min(BH, y1 + 1) & ~1
        if x1 <= x0 or y1 <= y0:
            return
        s.K.dat(s.bang[y0:y1, x0:x1], BX + x0, BY + y0)
        ox, oy = TX - BX, TY - BY
        if x1 > ox and y1 > oy:
            u, v = max(x0, ox), max(y0, oy)
            s.nen_thay[v - oy : y1 - oy, u - ox : x1 - ox, :3] = s.bang[v:y1, u:x1]

    def _vat_dang_chay(s, t):
        """gói tin và đồng hồ có mặt ở giây t: [(ảnh hoặc 'dong_ho', x, y, độ rõ)]"""
        ra = []
        for g in s.goi:
            if t < g["t0"] or t > g["t1"] + 0.25:
                continue
            sp = s.x.goi_tin(g)
            hh, ww = sp.shape[:2]
            tat = kep((g["t1"] + 0.25 - t) / 0.25) if t > g["t1"] else 1
            for j in range(g["n"]):
                q = (t - g["t0"]) / g["t"] - j / g["n"]
                if q < 0:
                    continue
                q %= 1
                ro = min(1, q * g["t"] / 0.14, (1 - q) * g["t"] / 0.16) * tat
                e = min(1, q / g["dung"]) * 60
                i = min(59, int(e))
                h = e - i
                p0, p1 = g["pts"][i], g["pts"][i + 1]
                x, y = p0[0] * (1 - h) + p1[0] * h, p0[1] * (1 - h) + p1[1] * h
                ra.append((sp, x - ww / 2, y - hh / 2, ro))
        if s.dem and s.dong_ho and s.dem[0][0] <= t < s.dem[0][1] + 0.3:
            ra.append(("dong_ho", t - s.dem[0][0], 0, 0))
        return ra

    def _lop_bang(s, f, t):
        doi = f in s.khung_doi
        if doi:
            s.tinh = doc_anh(s.x.td.chup(f"ve({t:.4f})"))
            s.bang = s.tinh.copy()
            s.o_cu = []
        vat = s._vat_dang_chay(t)
        if vat or s.o_cu:
            o_moi = []
            for sp, x, y, _ in vat:
                if isinstance(sp, str):
                    cx, cy = int(s.dong_ho[0]), int(s.dong_ho[1])
                    o_moi.append((cx - 62, cy - 62, cx + 62, cy + 62))
                else:
                    x, y = math.floor(x), math.floor(y)
                    o_moi.append((x - 1, y - 1, x + sp.shape[1] + 2, y + sp.shape[0] + 2))
            for x0, y0, x1, y1 in s.o_cu:
                o = np.s_[max(0, y0) : min(BH, y1), max(0, x0) : min(BW, x1)]
                s.bang[o] = s.tinh[o]
            for sp, x, y, ro in vat:
                if isinstance(sp, str):
                    s._ve_dong_ho(x)
                    continue
                h, w = sp.shape[:2]
                # dời phần lẻ bằng nội suy để chuyển động không bị giật từng điểm ảnh
                x0, y0 = math.floor(x), math.floor(y)
                manh = cv2.warpAffine(sp, np.float32([[1, 0, x - x0], [0, 1, y - y0]]), (w + 1, h + 1))
                dan(manh, s.bang, x0, y0, int(ro * 255))
            if not doi:
                for o in s.o_cu + o_moi:
                    s._dan_bang(*o)
            s.o_cu = o_moi
        if doi:
            s._dan_bang(0, 0, BW, BH)

    def _ve_dong_ho(s, t):
        """đồng hồ đếm giây, t là số giây đã trôi"""
        R = 60
        cx, cy = int(s.dong_ho[0]), int(s.dong_ho[1])
        o = s.bang[cy - R : cy + R, cx - R : cx + R]
        b = cv2.cvtColor(o, cv2.COLOR_BGR2BGRA)
        mat = cairo.ImageSurface.create_for_data(b, cairo.FORMAT_ARGB32, 2 * R, 2 * R)
        c = cairo.Context(mat)
        c.set_line_cap(cairo.LINE_CAP_ROUND)
        ro = min(1, t / 0.22, max(0, (DEM + 0.28 - t) / 0.26))
        c.push_group()
        c.arc(R, R, 46, 0, 2 * math.pi)
        c.set_source_rgba(*thay.mau("16352c"), 0.92)
        c.fill()
        c.set_line_width(7)
        c.arc(R, R, 46, 0, 2 * math.pi)
        c.set_source_rgba(1, 1, 1, 0.22)
        c.stroke()
        con = kep(1 - t / DEM)
        if con > 0.003:
            c.arc(R, R, 46, -math.pi / 2, -math.pi / 2 + 2 * math.pi * con)
            c.set_source_rgb(*thay.mau("ffd75e" if t < DEM - 2 else "ff9f9f"))
            c.stroke()
        c.pop_group_to_source()
        c.paint_with_alpha(ro)
        mat.flush()
        o[:] = b[:, :, :3]
        if t < DEM:
            sp = s.x.so(max(1, DEM - int(t)))
            h, w = sp.shape[:2]
            z = 1 + 0.22 * math.exp(-(t - int(t)) * 9)  # số mới hiện thì to rồi thu lại
            m = np.float32([[z, 0, (1 - z) * w / 2 + 6], [0, z, (1 - z) * h / 2 + 6]])
            q = cv2.warpAffine(sp, m, (w + 12, h + 12))
            dan(q, s.bang, cx - w // 2 - 6, cy - h // 2 - 6, int(255 * ro))

    def _lop_xoa(s, t):
        """bông lau quét từ trái sang phải, để lại vệt phấn mờ rồi tan"""
        x, y, w, h = MANG_PHAN
        if s.mo is None:
            s.mo = cv2.blur(s.tinh, (91, 5))
            s.X = np.arange(BW, dtype=np.float32)[None, :].repeat(BH, 0)
            s.Y = np.arange(BH, dtype=np.float32)[:, None].repeat(BW, 1)
            s.K.dat(s.x.nen_khong_lau[y : y + h, x : x + w], x, y)
        u = kep((t - s.T_xoa) / (XOA - 0.06))
        if u >= 1:
            s.bang = s.x.bang_trong.copy()
            s.K.dat(s.x.nen[y : y + h, x : x + w], x, y)
        else:
            xb = -150 + u * u * (3 - 2 * u) * (BW + 330)
            a = np.clip((s.X - (xb + 34 * np.sin(s.Y / 118 + 1.1))) / 70 + 0.5, 0, 1)  # phần chưa lau
            vet = 0.17 * (1 - u) * (1 - a)
            r = cv2.blendLinear(s.tinh, s.x.bang_trong, a, 1 - a)
            s.bang = cv2.blendLinear(r, s.mo, 1 - vet, vet)
            cao, rong = s.x.lau.shape[:2]
            yy = BH / 2 + math.sin(u * math.pi * 5) * (BH / 2 - 95)
            dan(s.x.lau, s.bang, int(xb - rong / 2 + 6), int(yy - cao / 2))
        s._dan_bang(0, 0, BW, BH)

    def _lop_thay(s, dang):
        s.lop[:] = s.nen_thay
        s.mat.mark_dirty()
        thay.ve(s.cr, dang)
        s.mat.flush()
        # phần thân dưới chỉ lấy từ cột 120 để không đè lên phụ đề
        s.K.dat(s.lop[: PY - TY], TX, TY)
        s.K.dat(s.lop[PY - TY :, 120:], TX + 120, PY)

    def khung(s, f):
        """dựng khung thứ f, phải gọi lần lượt từ 0"""
        t = f / FPS
        if f < s.f_xoa:
            s._lop_bang(f, t)
        else:
            s._lop_xoa(t)
        if f < 9 and s.k > 0:  # tờ giấy ghim chuyển dần từ cảnh trước
            h = f / 8
            s.K.dan3([cv2.addWeighted(a, 1 - h, b, h, 0) for a, b in zip(s.tin_cu, s.tin_moi)], NX, NY)
        while s.i_pd + 1 < len(s.phu_de) and s.phu_de[s.i_pd + 1][0] <= t:
            s.i_pd += 1
            s.K.dan3(s.phu_de[s.i_pd][1], PX, PY)
        s._lop_thay(s.dien.buoc(f))
        return s.K

    # ---- ra file ----
    def anh(s, cac_khung):
        """lấy vài khung để xem mà không phải quay cả cảnh, trả về [(f, ảnh BGR)]"""
        ra, truoc = [], 0
        for f in sorted(set(cac_khung)):
            for i in range(truoc, f):
                s.dien.buoc(i)
            truoc = f + 1
            s.khung_doi.add(f)
            ra.append((f, s.khung(f).bgr()))
        return ra

    def cuoi_buoc(s):
        """[(bước, khung hình lúc bước đó đã vẽ xong)]"""
        cac = sorted(s.buoc)
        het = s.moc[-1][1] if s.moc else s.T_xoa
        ra = []
        for i, b in enumerate(cac):
            t = s.buoc[cac[i + 1]] if i + 1 < len(cac) else het
            ra.append((b, max(0, min(s.f_xoa - 1, int(t * FPS) - 2))))
        return ra

    def ghi(s, thu_muc):
        """quay cả cảnh vào thu_muc, trả về số khung hình"""
        dich = os.path.join(thu_muc, s.canh["id"])
        tam = dich + ".tam.mp4"
        lenh = [ffmpeg(), "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p"]
        lenh += ["-s", f"{RONG}x{CAO}", "-r", str(FPS), "-i", "-", *NEN_HINH, "-threads", "2", "-an", tam]
        ff = subprocess.Popen(lenh, stdin=subprocess.PIPE)
        for f in range(s.N):
            b = s.khung(f).b
            if s.la_cuoi and f >= s.N - 24:
                b = toi_dan(b, (s.N - 1 - f) / 24)
            ff.stdin.write(b.data)
        ff.stdin.close()
        if ff.wait():
            raise RuntimeError(f"ffmpeg báo lỗi khi nén cảnh {s.canh['id']}")
        np.save(dich + ".npy", s._am_thanh())
        os.replace(tam, dich + ".mp4")
        return s.N

    def _am_thanh(s):
        """hai hàng: giọng đọc và tiếng động, dài đúng bằng số khung hình"""
        n = s.N * tieng.SR // FPS
        giong = np.zeros(n, np.float32)
        if s.am is not None:
            q = min(n, len(s.am))
            giong[:q] = s.am[:q]
        ds = [] if s.la_cuoi else [(s.T_xoa, "lau")]
        if s.canh["loai"] == "cau":
            ds.append((s.buoc[10] + 0.18, "dung"))
        for a, b in s.dem:
            ds += [(a + i, "tich") for i in range(DEM)] + [(b, "het")]
        hai = np.stack([giong, tieng.tieng_dong(n, ds)])
        return np.clip(np.rint(hai * 32767), -32768, 32767).astype(np.int16)


def toi_dan(b, h):
    """làm tối cả khung YUV, h từ 1 (nguyên) về 0 (đen)"""
    h = h * h * (3 - 2 * h)
    b, m = b.copy(), RONG * CAO
    i = np.arange(256, dtype=np.float32)
    b[:m] = cv2.LUT(b[:m], np.clip(16 + (i - 16) * h + 0.5, 0, 255).astype(np.uint8)).reshape(-1)
    b[m:] = cv2.LUT(b[m:], np.clip(128 + (i - 128) * h + 0.5, 0, 255).astype(np.uint8)).reshape(-1)
    return b


def bong_lau():
    """bông lau bảng nhìn từ trước, ảnh BGRA"""
    w, h = 230, 150
    q = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h)
    c = cairo.Context(q)
    c.translate(w / 2, h / 2)
    c.rotate(-0.32)

    def hop(x, y, a, b, r):
        c.new_sub_path()
        c.arc(x + a - r, y + r, r, -math.pi / 2, 0)
        c.arc(x + a - r, y + b - r, r, 0, math.pi / 2)
        c.arc(x + r, y + b - r, r, math.pi / 2, math.pi)
        c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
        c.close_path()
        c.fill()

    c.set_source_rgba(0, 0, 0, 0.22)
    hop(-84, -30, 168, 66, 9)
    for ma, o in (
        ("3f4658", (-86, -36, 168, 66, 9)),
        ("b27d4c", (-86, -36, 168, 40, 9)),
        ("cf9a64", (-78, -30, 152, 8, 4)),
    ):
        c.set_source_rgb(*thay.mau(ma))
        hop(*o)
    q.flush()
    return np.frombuffer(q.get_data(), np.uint8).reshape(h, w, 4).copy()
