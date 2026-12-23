"""Đóng trang thi thử: mọi câu hỏi của bài, phông chữ và mã lệnh nằm trong một file html, mở không cần mạng."""

import base64
import json
import re
from pathlib import Path

from .cau_hinh import GOC
from .trinh_duyet import TrinhDuyet, mo_bai

LAY = """(() => {
  const phan = [
    { id: 'mo', ten: CAC_PHAN.length ? 'Mở đầu' : TT.phu || TT.ten },
    ...CAC_PHAN,
    { id: 'ket', ten: TT.ket[0] },
  ].filter((p) => DS.some((c) => c.loai == 'cau' && c.ch == p.id));
  const cau = DS.filter((c) => c.loai == 'cau').map((c) => ({
    id: c.id, so: SO_CAU[c.id], ph: phan.findIndex((p) => p.id == c.ch) + 1,
    de: c.de, dich: hienC(c.dich || ''), ma: c.ma || '', chon: c.chon, dung: c.dung,
    vi_sao: c.vi_sao.map(hienC), nho: hienC(c.nho), luuy: hienC(c.luuy || ''),
  }));
  return { phan: phan.map((p) => p.ten), cau };
})()"""


def _phong_chu():
    """chỉ nhúng những độ đậm mà trang này dùng"""
    bang = Path(GOC) / "bang"
    dung = r"(be-vietnam-pro-\w+-(400|600)|playpen-sans-\w+-700|jetbrains-mono-\w+-400)-"
    ra = []
    for m in re.findall(r"@font-face \{.*?\}", (bang / "font.css").read_text(encoding="utf-8"), re.S):
        f = re.search(r"url\('(phong/[^']+)'\)", m).group(1)
        if re.search(dung, f):
            du_lieu = base64.b64encode((bang / f).read_bytes()).decode()
            ra.append(" ".join(m.replace(f"'{f}'", f"data:font/woff2;base64,{du_lieu}").split()))
    return "\n".join(ra)


def dong(bai):
    td = TrinhDuyet(cach_nhanh=False)
    try:
        mo_bai(td, bai.file)
        d = td.goi(LAY)
    finally:
        td.dong()
    if not d["cau"]:
        raise SystemExit("Bài này chưa có câu hỏi nào.")
    thi = {**bai.tt["thi"], "ten": f"Thi thử: {bai.tt['ten']}", "ma": bai.ten}
    js = "const THI = {}, PHAN = {}, CAU = {};".format(
        *(json.dumps(x, ensure_ascii=False) for x in (thi, d["phan"], d["cau"]))
    )
    js = js.replace("</", "<\\/").replace("<!--", "<\\!--")  # để chữ trong câu hỏi không đóng thẻ script
    trang = (Path(GOC) / "giay" / "de_thi.html").read_text(encoding="utf-8")
    trang = trang.replace("/*PHONG*/", _phong_chu()).replace("/*DU LIEU*/", js)
    ra = Path(bai.ra) / f"{bai.ten}_de_thi.html"
    ra.write_text(trang, encoding="utf-8")
    print(f"Đề thi thử: {ra.relative_to(GOC)}, {len(d['cau'])} câu, {ra.stat().st_size // 1024} KB")
