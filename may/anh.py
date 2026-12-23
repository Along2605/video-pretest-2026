"""Khung hình và phép dán ảnh.

Khung hình giữ thẳng ở dạng YUV420, là dạng ffmpeg cần, nên lớp nào đổi thì chỉ đổi màu lớp đó.
"""

import ctypes
import hashlib
import os
import shutil
import subprocess
import tempfile

import cv2
import numpy as np

from .cau_hinh import CAO as H
from .cau_hinh import RONG as W


def _bien_dich():
    """biên dịch nhanh.c vào thư mục tạm của máy, trả về None nếu máy không có trình biên dịch"""
    nguon = os.path.join(os.path.dirname(os.path.abspath(__file__)), "nhanh.c")
    with open(nguon, "rb") as f:
        ma = hashlib.md5(f.read()).hexdigest()[:10]
    dich = os.path.join(tempfile.gettempdir(), f"bang_phan_{ma}.so")
    if not os.path.exists(dich):
        cc = shutil.which("gcc") or shutil.which("clang")
        if not cc or os.environ.get("KHONG_C"):
            return None
        tam = f"{dich}.{os.getpid()}"
        for them in (["-march=native"], []):
            lenh = [cc, "-O3", *them, "-shared", "-fPIC", "-o", tam, nguon]
            if subprocess.run(lenh, capture_output=True).returncode == 0:
                os.replace(tam, dich)
                break
        else:
            return None
    try:
        lib = ctypes.CDLL(dich)
    except OSError:
        return None
    p, i = ctypes.c_void_p, ctypes.c_int
    lib.yuv709.argtypes = [p, i, i, i, i, p, i, p, p, i]
    lib.dan.argtypes = [p, i, i, i, p, i, i]
    return lib


_C = None if os.environ.get("KHONG_C") else _bien_dich()

# cùng phép đổi màu với nhanh.c, dùng khi không biên dịch được
_Y = np.array([[4064, 40254, 11966, 16 * 65536]]) / 65536
_UV = np.array([[28784, -22189, -6596, 128 * 65536], [-2639, -26145, 28784, 128 * 65536]]) / 65536


class Khung:
    """một khung hình YUV420"""

    def __init__(s):
        s.b = np.zeros(W * H * 3 // 2, np.uint8)
        s.a = s.b.ctypes.data
        s.Y = s.b[: W * H].reshape(H, W)
        s.U = s.b[W * H : W * H * 5 // 4].reshape(H // 2, W // 2)
        s.V = s.b[W * H * 5 // 4 :].reshape(H // 2, W // 2)

    def dat(s, im, x, y):
        """đặt ảnh BGR hoặc BGRA vào (x, y), mọi số đều chẵn"""
        h, w = im.shape[:2]
        if _C:
            mau = (y // 2) * (W // 2) + x // 2
            _C.yuv709(
                *(im.ctypes.data, im.strides[0], im.shape[2], w, h),
                *(s.a + y * W + x, W, s.a + W * H + mau, s.a + W * H * 5 // 4 + mau, W // 2),
            )
            return
        bgr = cv2.cvtColor(im, cv2.COLOR_BGRA2BGR) if im.shape[2] == 4 else im
        s.Y[y : y + h, x : x + w] = cv2.transform(bgr, _Y)
        uv = cv2.transform(cv2.resize(bgr, (w // 2, h // 2), interpolation=cv2.INTER_AREA), _UV)
        o = np.s_[y // 2 : (y + h) // 2, x // 2 : (x + w) // 2]
        s.U[o], s.V[o] = uv[:, :, 0], uv[:, :, 1]

    def lay(s, x, y, w, h):
        """cắt một mảnh YUV để dán lại nhiều lần"""
        o = np.s_[y // 2 : (y + h) // 2, x // 2 : (x + w) // 2]
        return s.Y[y : y + h, x : x + w].copy(), s.U[o].copy(), s.V[o].copy()

    def dan3(s, manh, x, y):
        """dán mảnh YUV đã cắt"""
        h, w = manh[0].shape
        o = np.s_[y // 2 : (y + h) // 2, x // 2 : (x + w) // 2]
        s.Y[y : y + h, x : x + w], s.U[o], s.V[o] = manh

    def bgr(s):
        return cv2.cvtColor(s.b.reshape(H * 3 // 2, W), cv2.COLOR_YUV2BGR_I420)


def dan(sp, d, x, y, a=255):
    """dán ảnh BGRA nhân sẵn độ trong lên ảnh BGR d tại (x, y), tự cắt phần ra ngoài mép, a là độ rõ"""
    h, w = sp.shape[:2]
    cao, rong = d.shape[:2]
    x0, y0, x1, y1 = max(0, x), max(0, y), min(rong, x + w), min(cao, y + h)
    if x1 <= x0 or y1 <= y0 or a <= 0:
        return
    q = sp[y0 - y : y1 - y, x0 - x : x1 - x]
    e = d[y0:y1, x0:x1]
    if _C:
        _C.dan(q.ctypes.data, sp.strides[0], x1 - x0, y1 - y0, e.ctypes.data, d.strides[0], int(a))
    else:
        k = 65025 - q[:, :, 3:].astype(np.int32) * int(a)
        e[:] = np.minimum(255, (q[:, :, :3].astype(np.int32) * int(a) * 255 + e * k + 32512) // 65025)


def doc_anh(b):
    """dữ liệu png hoặc jpeg thành ảnh BGR"""
    return cv2.imdecode(np.frombuffer(b, np.uint8), cv2.IMREAD_COLOR)
