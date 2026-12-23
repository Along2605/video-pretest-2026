"""Kích thước, vị trí các lớp hình và cách nén. Sửa file này thì lần chạy sau mọi cảnh được quay lại."""

import os
import shutil

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # thư mục gốc của bộ code

RONG, CAO, FPS = 1920, 1080, 30

# x, y, rộng, cao của từng lớp trong khung hình. Mọi số đều phải chẵn vì màu lưu theo ô 2x2.
BANG = (52, 42, 1536, 864)  # mặt bảng, nằm trong khung gỗ của bang/khung.html
THAY = (1480, 300, 440, 780)  # vùng vẽ người giảng
PHU_DE = (36, 956, 1564, 108)
TIN = (1616, 14, 296, 250)  # tờ giấy ghim ở góc phải
MANG_PHAN = (1390, 906, 120, 24)  # chỗ đặt bông lau trên máng phấn

DEM = 5  # số giây chờ người xem tự trả lời trước khi chữa câu hỏi
XOA = 0.72  # số giây lau bảng ở cuối mỗi cảnh
IM_LANG = {"bia": 4.13, "phan": 4.0, "bai": 6.0}  # cảnh không có lời thì giữ hình bấy nhiêu giây

# -crf nhỏ hơn thì nét hơn và nặng hơn. Các cảnh phải nén giống nhau thì mới nối thẳng được.
NEN_HINH = [
    *("-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-tune", "animation"),
    *("-g", "240", "-keyint_min", "30", "-pix_fmt", "yuv420p"),
    *("-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"),
    *("-video_track_timescale", "15360"),
]
AM_LUONG = 1.45  # nhân âm lượng giọng đọc, sau đó có bộ chặn đỉnh nên không vỡ tiếng


def ffmpeg():
    """ffmpeg có sẵn trong máy, không có thì dùng bản đi kèm gói imageio-ffmpeg"""
    p = shutil.which("ffmpeg")
    if p:
        return p
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        raise SystemExit("Chưa có ffmpeg. Cài ffmpeg, hoặc chạy: pip install imageio-ffmpeg")
