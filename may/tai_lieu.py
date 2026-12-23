"""In tài liệu PDF từ cùng nội dung với video.

In hai lượt: lượt đầu để biết mỗi mục rơi vào trang nào, lượt sau điền số trang vào mục lục.
"""

import json
import tempfile
from pathlib import Path

from .cau_hinh import GOC
from .trinh_duyet import TrinhDuyet

GIAY = Path(GOC) / "giay"
BANG = Path(GOC) / "bang"


def _in(bai, trang, ra):
    td = TrinhDuyet(cach_nhanh=False)
    try:
        pg = td.mo("tai_lieu.html", 1600, 1000, GIAY)
        td.nap([*bai.file, BANG / "kich_ban.js", BANG / "phim.js", GIAY / "tai_lieu.js"], "tai_lieu.html")
        dem = td.goi(f"dungTaiLieu({json.dumps(trang)})", "tai_lieu.html")
        for e in td.loi:
            print("Lỗi trong trang:", e)
        pg.pdf(path=str(ra), prefer_css_page_size=True, print_background=True, outline=True, tagged=True)
    finally:
        td.dong()
    return dem


def _so_trang(p):
    """{mã mục: số trang} đọc từ các liên kết nội bộ trong PDF"""
    from pypdf import PdfReader

    d = PdfReader(str(p))
    return {
        k.lstrip("/"): d.get_destination_page_number(v) + 1 for k, v in d.named_destinations.items()
    }, len(d.pages)


def in_pdf(bai):
    ra = Path(bai.ra) / f"{bai.ten}.pdf"
    with tempfile.TemporaryDirectory() as t:
        nhap = Path(t) / "nhap.pdf"
        _in(bai, {}, nhap)
        moc, _ = _so_trang(nhap)
        for _ in range(3):  # điền số trang có thể làm mục lục dài ra, nên in lại tới khi số trang đứng yên
            dem = _in(bai, moc, ra)
            moi, so = _so_trang(ra)
            if moi == moc:
                break
            moc = moi
    print(
        f"Tài liệu: {ra.relative_to(GOC)}, {so} trang, {dem['bai']} bài, {dem['cau']} câu, {dem['hinh']} hình"
    )
