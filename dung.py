#!/usr/bin/env python3
"""Dựng video bài giảng bảng phấn từ nội dung viết tay trong thư mục bai/."""

import argparse
import hashlib
import json
import multiprocessing as mp
import os
import queue
import signal
import sys
import time
import traceback
from pathlib import Path

GOC = Path(__file__).resolve().parent
VI_DU = """ví dụ:
  python3 dung.py mau                      làm trọn: tạo giọng, quay, nối thành ra/mau.mp4
  python3 dung.py mau --xem                chụp mỗi cảnh một ảnh để xem hình trước, không cần giọng
  python3 dung.py mau --xem --moi-buoc     chụp từng bước của mỗi cảnh
  python3 dung.py mau --nhap               quay thử khi chưa có giọng, thời gian ước lượng theo độ dài lời
  python3 dung.py mau --canh b-http        chỉ quay lại một cảnh, chưa nối
  python3 dung.py mau --pdf                in tài liệu PDF từ cùng nội dung
  python3 dung.py mau --de-thi             đóng trang thi thử từ các câu hỏi
"""


def tham_so():
    p = argparse.ArgumentParser(
        description=__doc__, epilog=VI_DU, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    p.add_argument("bai", help="tên thư mục trong bai/, hoặc đường dẫn tới một thư mục khác")
    g = p.add_mutually_exclusive_group()
    g.add_argument("--xem", action="store_true", help="chụp ảnh từng cảnh vào ra/<bài>/xem")
    g.add_argument("--nhap", action="store_true", help="cảnh nào chưa có giọng thì ước lượng thời gian")
    g.add_argument("--giong", action="store_true", help="chỉ tạo giọng đọc")
    g.add_argument("--soat", action="store_true", help="chỉ soát lỗi trong nội dung")
    g.add_argument("--pdf", action="store_true", help="in tài liệu PDF")
    g.add_argument(
        "--de-thi", action="store_true", help="đóng trang thi thử, một file html chạy không cần mạng"
    )
    p.add_argument("--moi-buoc", action="store_true", help="đi với --xem: chụp từng bước")
    p.add_argument("--canh", nargs="+", metavar="MÃ", help="chỉ làm các cảnh này, ví dụ b-http c-ma-404")
    p.add_argument("-j", type=int, metavar="N", help="số cảnh quay cùng lúc, mặc định theo số nhân của máy")
    return p.parse_args()


class Bai:
    """một thư mục nội dung"""

    def __init__(s, ten):
        s.dir = GOC / "bai" / ten if (GOC / "bai" / ten).is_dir() else Path(ten).resolve()
        s.file = [str(f) for f in sorted(s.dir.glob("*.js"))]
        if not s.file:
            co = sorted(d.name for d in (GOC / "bai").iterdir() if d.is_dir())
            raise SystemExit(f"Không thấy file .js nào trong '{ten}'. Các bài đang có: {', '.join(co)}")
        s.ten = s.dir.name
        s.ra = GOC / "ra"
        s.lam = s.ra / s.ten
        s.lam.mkdir(parents=True, exist_ok=True)

    def doc(s):
        """nạp nội dung, soát lỗi, lấy danh sách cảnh"""
        from may.tao_giong import KhoGiong, bang_phat_am, thay_am
        from may.trinh_duyet import LoiTrang, TrinhDuyet, mo_bai

        td = TrinhDuyet()
        try:
            mo_bai(td, s.file)
            loi = td.goi("soat()")
            s.tt = td.goi("TT")
            s.canh = [] if loi["hong"] else td.goi("dsCanh()")
        except LoiTrang as e:
            raise SystemExit(f"Lỗi trong nội dung bài: {e}")
        finally:
            td.dong()
        for x in loi["nhac"]:
            print("Nên xem lại:", x)
        for x in loi["hong"]:
            print("Phải sửa:", x)
        if loi["hong"]:
            raise SystemExit(1)
        s.kho = KhoGiong(str(s.dir / "giong"), s.tt["giong"], s.tt["toc_do"])
        phat_am = bang_phat_am(str(s.dir / "phat_am.txt"))
        for c in s.canh:
            c["doc"] = [thay_am(x, phat_am) for x in c["doc"]]
            c["loi"] = " ".join(c["doc"])
        return s

    def giong(s, c):
        """file mp3 của cảnh, None nếu cảnh không có lời hoặc chưa tạo giọng"""
        return s.kho.file(c["id"]) if c["loi"] and s.kho.co(c["id"], c["loi"]) else None

    def dau_van(s, c, may):
        """đổi khi hình, lời, giọng, màu nhân vật hoặc bộ máy quay đổi"""
        g = s.giong(c)
        am = hashlib.md5(Path(g).read_bytes()).hexdigest() if g else "chưa có giọng"
        return hashlib.md5(json.dumps([c["dau"], c["doc"], am, s.tt["mau"], may]).encode()).hexdigest()


def dau_van_may():
    """dấu vân tay của phần máy, không tính các file chỉ sinh nội dung vì nội dung đã được tính riêng"""
    khong = {"ve.js", "noi_dung.js", "kich_ban.js", "tao_giong.py", "noi.py", "tai_lieu.py", "de_thi.py"}
    m = hashlib.md5()
    for f in sorted([*(GOC / "bang").iterdir(), *(GOC / "may").iterdir()]):
        if f.is_file() and f.name not in khong and f.suffix in (".js", ".html", ".css", ".py", ".c"):
            m.update(f.read_bytes().replace(b"\r\n", b"\n"))
    return m.hexdigest()


# ---- quay nhiều cảnh cùng lúc ----
def tho(cac_file, thu_muc, viec, ket_qua):
    """một tiến trình: mở trình duyệt một lần, lấy từng cảnh trong hàng đợi"""
    signal.signal(signal.SIGINT, signal.SIG_IGN)  # bấm Ctrl+C thì tiến trình chính lo việc dừng
    from may import ghep

    xuong = None
    while True:
        v = viec.get()
        if v is None:
            break
        k, ma, doc, giong, dau = v
        t = time.time()
        try:
            xuong = xuong or ghep.Xuong(cac_file)
            xuong.canh[k]["doc"] = doc
            q = ghep.Quay(xuong, k, giong)
            n = q.ghi(thu_muc)
            with open(os.path.join(thu_muc, ma + ".json"), "w", encoding="utf-8") as f:
                json.dump({"dau": dau, "khung": n}, f)
            nhac = ["nên nghe lại, " + x for x in q.canh_bao] + [
                "lỗi trong trang, " + x for x in xuong.td.loi
            ]
            ket_qua.put((ma, n, time.time() - t, nhac, ""))
            xuong.td.loi.clear()
        except Exception:
            ket_qua.put((ma, 0, 0, [], traceback.format_exc(limit=-3)))
            try:
                xuong.dong()
            except Exception:
                pass
            xuong = None
    if xuong:
        xuong.dong()


def quay(bai, chon, so_tho):
    """quay các cảnh còn thiếu hoặc đã đổi, trả về số cảnh hỏng"""
    from may.cau_hinh import FPS

    thu_muc = bai.lam / "canh"
    thu_muc.mkdir(exist_ok=True)
    may, viec = dau_van_may(), []
    for k, c in enumerate(bai.canh):
        dau = bai.dau_van(c, may)
        try:
            cu = json.loads((thu_muc / (c["id"] + ".json")).read_text(encoding="utf-8"))["dau"]
        except (OSError, ValueError, KeyError):
            cu = None
        co = all((thu_muc / (c["id"] + d)).exists() for d in (".mp4", ".npy"))
        if (chon and c["id"] in chon) or (not chon and not (co and cu == dau)):
            viec.append((k, c["id"], c["doc"], bai.giong(c), dau))
    if not viec:
        print("Mọi cảnh đã quay rồi, không có gì đổi.")
        return 0
    so_tho = max(1, min(so_tho or min(4, os.cpu_count() or 2), len(viec)))
    print(f"Quay {len(viec)} cảnh, {so_tho} cảnh cùng lúc")
    hang, ket_qua = mp.Queue(), mp.Queue()
    hang.cancel_join_thread()  # dừng giữa chừng thì không chờ những cảnh chưa ai lấy
    for v in viec + [None] * so_tho:
        hang.put(v)
    cac_tho = [mp.Process(target=tho, args=(bai.file, str(thu_muc), hang, ket_qua)) for _ in range(so_tho)]
    for p in cac_tho:
        p.start()
    t0, tong, hong = time.time(), 0, 0
    for i in range(len(viec)):
        while True:
            try:
                ma, n, giay, nhac, loi = ket_qua.get(timeout=5)
                break
            except queue.Empty:
                if not any(p.is_alive() for p in cac_tho):
                    raise SystemExit(
                        "Các tiến trình quay bị tắt giữa chừng, có thể do máy hết bộ nhớ. Thử lại với -j 1"
                    )
            except KeyboardInterrupt:
                for p in cac_tho:
                    p.terminate()
                raise
        tong += n
        hong += bool(loi)
        if loi:
            print(f"  HỎNG {ma}\n{loi}")
        else:
            print(f"  {i + 1}/{len(viec)}  {ma}  dài {n / FPS:.1f} giây, quay mất {giay:.0f} giây")
        for x in nhac:
            print(f"    {ma}: {x}")
    for p in cac_tho:
        p.join()
    print(
        f"Xong {tong / FPS:.0f} giây hình trong {time.time() - t0:.0f} giây"
        + (f", {hong} cảnh hỏng" if hong else "")
    )
    return hong


def noi(bai, nhap):
    from may import noi as N
    from may.cau_hinh import FPS

    ds, luc = [], [0.0]
    for c in bai.canh:
        p = bai.lam / "canh" / c["id"]
        ds.append(str(p) + ".mp4")
        luc.append(luc[-1] + json.loads(Path(str(p) + ".json").read_text(encoding="utf-8"))["khung"] / FPS)
    ra = bai.ra / f"{bai.ten}{'_nhap' if nhap else ''}.mp4"
    chuong, chu = N.muc_luc(bai.canh, luc, ra.name)
    N.noi(ds, str(ra), chuong, bai.tt["ten"], bai.tt["thay"])
    ra.with_name(ra.stem + "_muc_luc.txt").write_text(chu, encoding="utf-8")
    print(f"Video: {ra.relative_to(GOC)}, dài {N.gio(luc[-1])}, {ra.stat().st_size / 1e6:.1f} MB")


def xem(bai, chon, moi_buoc):
    """ảnh xem trước, thêm một ảnh tổng ghép mọi cảnh"""
    import cv2
    import numpy as np

    from may import ghep

    thu_muc = bai.lam / "xem"
    thu_muc.mkdir(exist_ok=True)
    x = ghep.Xuong(bai.file)
    nho = []
    for k, c in enumerate(bai.canh):
        if chon and c["id"] not in chon:
            continue
        x.canh[k]["doc"] = c["doc"]
        q = ghep.Quay(x, k, bai.giong(c))
        buoc = q.cuoi_buoc()
        if not moi_buoc:
            buoc = buoc[-1:]
        for (b, f), (_, im) in zip(buoc, q.anh([f for _, f in buoc])):
            ten = f"{k:03d}_{c['id']}" + (f"_buoc{b // 10}.{b % 10}" if moi_buoc else "") + ".jpg"
            cv2.imencode(".jpg", im, [cv2.IMWRITE_JPEG_QUALITY, 90])[1].tofile(str(thu_muc / ten))
            nho.append(cv2.resize(im, (640, 360), interpolation=cv2.INTER_AREA))
        print(f"\r  {k + 1}/{len(bai.canh)}  {c['id']}            ", end="", flush=True)
    for e in dict.fromkeys(x.td.loi):
        print("\nLỗi trong trang:", e)
    x.dong()
    cot = min(4, len(nho))
    nho += [np.full_like(nho[0], 255)] * (-len(nho) % cot)
    tong = cv2.vconcat([cv2.hconcat(nho[i : i + cot]) for i in range(0, len(nho), cot)])
    cv2.imencode(".jpg", tong, [cv2.IMWRITE_JPEG_QUALITY, 85])[1].tofile(str(thu_muc / "tat_ca.jpg"))
    print(f"\nẢnh nằm trong {thu_muc.relative_to(GOC)}, tat_ca.jpg là ảnh tổng")


def main():
    for f in (sys.stdout, sys.stderr):
        try:
            f.reconfigure(encoding="utf-8", errors="replace")
        except AttributeError:
            pass
    o = tham_so()
    bai = Bai(o.bai).doc()
    ma = {c["id"] for c in bai.canh}
    la = [x for x in o.canh or [] if x not in ma]
    if la:
        raise SystemExit(f"Không có cảnh {', '.join(la)}. Các cảnh: {', '.join(c['id'] for c in bai.canh)}")
    if o.soat:
        co = sum(bool(bai.giong(c)) for c in bai.canh)
        can = sum(bool(c["loi"]) for c in bai.canh)
        print(f"{len(bai.canh)} cảnh, {can} cảnh có lời, {co} cảnh đã có giọng đúng với lời hiện tại.")
        return 0
    if o.xem:
        return xem(bai, o.canh, o.moi_buoc)
    if o.pdf:
        from may import tai_lieu

        return tai_lieu.in_pdf(bai)
    if o.de_thi:
        from may import de_thi

        return de_thi.dong(bai)
    chon = [c for c in bai.canh if c["loi"] and (not o.canh or c["id"] in o.canh)]
    if not o.nhap and bai.kho.tao([(c["id"], c["loi"]) for c in chon]):
        return 1
    if o.giong:
        print("Đã đủ giọng.")
        return 0
    if quay(bai, o.canh, o.j):
        return 1
    if not o.canh:
        noi(bai, any(c["loi"] and not bai.giong(c) for c in bai.canh))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\nĐã dừng. Chạy lại thì máy làm tiếp phần còn thiếu.")
        sys.exit(1)
