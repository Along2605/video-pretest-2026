"""Điều khiển Chromium: mở trang, nạp nội dung bài, chụp mặt bảng.

Có hai cách chụp. Cách nhanh (HeadlessExperimental.beginFrame) tự bơm từng khung cho trình duyệt,
có trên Linux. Máy nào không dùng được thì tự chuyển sang cách chụp thường, hình như nhau nhưng chậm hơn.
"""

import base64
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

from .cau_hinh import GOC

TRANG = Path(GOC) / "bang"
CO = [
    "--force-color-profile=srgb",
    "--disable-lcd-text",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
]
CO_NHANH = [
    "--enable-begin-frame-control",
    "--run-all-compositor-stages-before-draw",
    "--disable-threaded-animation",
    "--disable-threaded-scrolling",
    "--disable-checker-imaging",
    "--disable-new-content-rendering-timeout",
]


class LoiTrang(RuntimeError):
    """lỗi JavaScript trong trang, kèm tên file và số dòng"""


class TrinhDuyet:
    def __init__(s, cach_nhanh=True):
        s.pw = sync_playwright().start()
        s.trang = {}
        s.loi = []
        s.gio = 1000.0  # đồng hồ khung hình của trình duyệt, tính bằng mili giây
        s.nhanh = cach_nhanh and not os.environ.get("QUAY_THUONG")
        if s.nhanh:
            try:
                s.b = s.pw.chromium.launch(args=CO + CO_NHANH)
                s._thu()
                return
            except Exception:
                s.nhanh = False
                try:
                    s.b.close()
                except Exception:
                    pass
        s.b = s.pw.chromium.launch(args=CO)

    def _thu(s):
        pg = s.b.new_page(viewport={"width": 64, "height": 64})
        c = pg.context.new_cdp_session(pg)
        c.send("HeadlessExperimental.enable")
        c.send("HeadlessExperimental.beginFrame", {"frameTimeTicks": s.gio, "interval": 33.3})
        pg.close()

    def mo(s, ten, rong, cao, thu_muc=TRANG):
        """mở một trang html, đặt tên gọi là tên file"""
        pg = s.b.new_page(viewport={"width": rong, "height": cao})
        pg.on("pageerror", lambda e: s.loi.append(str(e)))
        pg.on("console", lambda m: s.loi.append(m.text) if m.type == "error" else None)
        pg.goto((Path(thu_muc) / ten).as_uri())
        c = pg.context.new_cdp_session(pg)
        if s.nhanh:
            c.send("HeadlessExperimental.enable")
        s.trang[ten] = (pg, c)
        return pg

    def _bom(s, c):
        """báo cho trình duyệt là đã sang khung mới"""
        s.gio += 33.3
        if s.nhanh:
            c.send("HeadlessExperimental.beginFrame", {"frameTimeTicks": s.gio, "interval": 33.3})

    def goi(s, bieu_thuc, ten="bang.html"):
        """tính một biểu thức JavaScript trong trang, chờ nếu là promise, trả về giá trị"""
        _, c = s.trang[ten]
        s._bom(c)
        r = c.send("Runtime.evaluate", {"expression": bieu_thuc, "awaitPromise": True, "returnByValue": True})
        s._soat(r)
        return r["result"].get("value")

    def nap(s, cac_file, ten="bang.html"):
        """nạp các file .js vào trang theo thứ tự, báo lỗi đúng file và dòng"""
        _, c = s.trang[ten]
        for f in cac_file:
            f = Path(f)
            try:
                goi_la = f.resolve().relative_to(GOC).as_posix()
            except ValueError:
                goi_la = f.name
            s._bom(c)
            ma = f"{f.read_text(encoding='utf-8-sig')}\n//# sourceURL={goi_la}"
            s._soat(c.send("Runtime.evaluate", {"expression": ma}), goi_la)

    @staticmethod
    def _soat(r, ten_file=""):
        x = r.get("exceptionDetails")
        if not x:
            return
        cho = (x.get("stackTrace") or {}).get("callFrames") or [x]
        cua_bai = [k for k in cho if k.get("url") and not k["url"].startswith(("file:", "bang/"))]
        noi = next(iter(cua_bai or [k for k in cho if k.get("url")]), None)
        loi = (x.get("exception") or {}).get("description") or x.get("text") or json.dumps(x)[:300]
        if not noi and ten_file:  # lỗi cú pháp thì chưa chạy dòng nào nên không có vết gọi hàm
            noi = {"url": ten_file, "lineNumber": x["lineNumber"]}
        o = f"{noi['url']}, dòng {noi['lineNumber'] + 1}: " if noi else ""
        raise LoiTrang(o + loi.split("\n")[0])

    def chup(s, bieu_thuc=None, ten="bang.html", png=False):
        """chạy biểu thức (nếu có) rồi chụp trang, trả về dữ liệu ảnh"""
        _, c = s.trang[ten]
        if bieu_thuc:
            s._soat(c.send("Runtime.evaluate", {"expression": bieu_thuc}))
        kieu = {"format": "png"} if png else {"format": "jpeg", "quality": 92}
        if not s.nhanh:
            r = c.send("Page.captureScreenshot", {**kieu, "optimizeForSpeed": True})
            return base64.b64decode(r["data"])
        for _ in range(4):
            s.gio += 33.3
            r = c.send(
                "HeadlessExperimental.beginFrame",
                {"frameTimeTicks": s.gio, "interval": 33.3, "screenshot": kieu},
            )
            if r.get("screenshotData"):
                return base64.b64decode(r["screenshotData"])
        raise RuntimeError("Trình duyệt không trả về hình. Thử lại với biến môi trường QUAY_THUONG=1")

    def dong(s):
        s.b.close()
        s.pw.stop()


def mo_bai(trinh_duyet, cac_file):
    """mở mặt bảng và nạp nội dung một bài"""
    trinh_duyet.mo("bang.html", 1536, 864)
    trinh_duyet.nap([*cac_file, TRANG / "kich_ban.js", TRANG / "phim.js"])
    trinh_duyet.goi("sanSang")
