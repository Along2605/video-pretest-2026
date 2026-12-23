"""Nối các cảnh thành một video: hình nối thẳng không nén lại, thêm tiếng, mục lục (chapter) và file mục lục chữ."""

import os
import shutil
import subprocess
from pathlib import Path

import numpy as np

from .cau_hinh import AM_LUONG, ffmpeg
from .khop import SR


def gio(t):
    t = int(t)
    return f"{t // 3600}:{t // 60 % 60:02d}:{t % 60:02d}"


def muc_luc(canh, luc, ten_file):
    """trả về ([(giây, tên chapter)], chữ của file mục lục)"""
    chuong, dong = [], []
    phan = bai = 0
    for i, (c, t) in enumerate(zip(canh, luc)):
        t = float(t)
        if c["loai"] == "phan":
            phan, bai = c["so"], 0
            chuong.append((t, f"Phần {phan}. {c['ten']}"))
            dong += ["", f"{gio(t)}  PHẦN {phan}. {c['ten'].upper()}"]
        elif c["loai"] == "bai":
            bai += 1
            so = f"{phan}.{bai}" if phan and c["ch"] != "ket" else ""
            if c["ch"] == "ket" and (not i or canh[i - 1]["ch"] != "ket"):
                dong.append("")
            sau = []  # số thứ tự các câu hỏi nằm ngay sau bài
            for q in canh[i + 1 :]:
                if q["loai"] != "cau":
                    break
                if q["so"]:
                    sau.append(q["so"])
            kem = f" (câu {sau[0]}" + (f" đến {sau[-1]})" if len(sau) > 1 else ")") if sau else ""
            chuong.append((t, f"{so} {c['ten']}{kem}".strip()))
            dong.append(f"  {gio(t)}  " + (f"Bài {so}: " if so else "") + c["ten"])
        elif c["loai"] == "cau":
            dong.append(f"  {gio(t)}      " + (f"Câu {c['so']}. " if c["so"] else "Câu thêm. ") + c["ten"])
    if not chuong or chuong[0][0] > 0:
        chuong.insert(0, (0.0, "Mở đầu"))
        dong.insert(0, f"{gio(0)}  Mở đầu")
    dau = [f"MỤC LỤC {ten_file}, dài {gio(luc[-1])}", "Mốc giờ : phút : giây", ""]
    return chuong, "\n".join(dau + dong) + "\n"


def noi(ds, ra, chuong, ten, nguoi):
    """ds: các file mp4 theo thứ tự, cạnh mỗi file có file .npy chứa tiếng; ra: file kết quả"""
    tam = Path(str(ra) + ".tam")
    tam.mkdir(parents=True, exist_ok=True)
    chay = lambda *lenh: subprocess.run([ffmpeg(), "-v", "error", "-y", *map(str, lenh)], check=True)
    ds_file = "".join("file '{}'\n".format(Path(p).resolve().as_posix().replace("'", r"'\''")) for p in ds)
    (tam / "ds.txt").write_text(ds_file, encoding="utf-8")
    chay("-f", "concat", "-safe", "0", "-i", tam / "ds.txt", "-c", "copy", tam / "hinh.mp4")

    # tiếng: giọng cộng tiếng động, cắt ù trầm, chặn đỉnh
    loc = "highpass=f=70,aresample=48000,alimiter=limit=0.82:attack=4:release=60:level=disabled"
    lenh = [ffmpeg(), "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-"]
    p = subprocess.Popen(
        [*lenh, "-af", loc, "-c:a", "pcm_s16le", str(tam / "tieng.wav")], stdin=subprocess.PIPE
    )
    n = 0
    for q in ds:
        a = np.load(str(q)[:-4] + ".npy").astype(np.float32)
        p.stdin.write(((a[0] * AM_LUONG + a[1]) / 32767).astype(np.float32).tobytes())
        n += a.shape[1]
    p.stdin.close()
    if p.wait():
        raise RuntimeError("ffmpeg báo lỗi khi ghép tiếng")

    thoat = lambda x: "".join("\\" + k if k in "=;#\\\n" else k for k in x)
    tt = [";FFMETADATA1", "title=" + thoat(ten), "artist=" + thoat(nguoi), ""]
    for i, (t, x) in enumerate(chuong):
        het = chuong[i + 1][0] if i + 1 < len(chuong) else n / SR
        tt += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={round(t * 1000)}", f"END={round(het * 1000)}"]
        tt += ["title=" + thoat(x), ""]
    (tam / "chuong.txt").write_text("\n".join(tt), encoding="utf-8")
    chay(
        *("-i", tam / "hinh.mp4", "-i", tam / "tieng.wav", "-i", tam / "chuong.txt"),
        *("-map", "0:v", "-map", "1:a", "-map_metadata", "2", "-map_chapters", "2", "-c:v", "copy"),
        *("-c:a", "aac", "-b:a", "80k", "-ac", "1", "-movflags", "+faststart", ra),
    )
    shutil.rmtree(tam)
    return n / SR
