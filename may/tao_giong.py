"""Tạo giọng đọc bằng edge-tts (cần mạng, không cần tài khoản).

Mỗi cảnh một file mp3, kèm file json ghi mốc giờ từng từ. Chạy lại bao nhiêu lần cũng được:
cảnh nào đã có giọng và lời không đổi thì bỏ qua (dấu vân tay của lời nằm trong da_tao.json).
"""

import asyncio
import hashlib
import json
import os
import random
import re
import time

SONG_SONG = 12  # số cảnh tạo cùng lúc
CHO = 8  # giây: mạng im quá lâu thì bỏ, gọi lại ngay
BO_CUOC = 300  # giây: lâu thế này mà không xong thêm cảnh nào thì dừng lại báo lỗi
BO_CUOC_DAU = 45  # như trên, khi chưa tạo được cảnh nào, thường là do không có mạng


def doc_json(p, mac_dinh):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return mac_dinh


def ghi_json(p, d):
    with open(p + ".tmp", "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False)
    os.replace(p + ".tmp", p)


def bang_phat_am(p):
    """phat_am.txt: mỗi dòng  từ=cách đọc, phân biệt hoa thường"""
    bang = {}
    if os.path.exists(p):
        with open(p, encoding="utf-8-sig") as f:
            for d in f:
                if d.strip() and not d.startswith("#") and "=" in d:
                    a, b = (x.strip() for x in d.split("=", 1))
                    if a and b:
                        bang[a] = b
    return bang


def thay_am(s, bang):
    if not bang:
        return s
    mau = "|".join(re.escape(k) for k in sorted(bang, key=len, reverse=True))
    return re.sub(rf"(?<!\w)(?:{mau})(?!\w)", lambda m: bang[m.group(0)], s)


class KhoGiong:
    """thư mục giong/ của một bài"""

    def __init__(s, thu_muc, giong, toc_do):
        s.dir, s.giong, s.toc_do = thu_muc, giong, toc_do
        s.so_file = os.path.join(thu_muc, "da_tao.json")
        s.so = doc_json(s.so_file, {})

    def dau_van(s, loi):
        return hashlib.md5((s.giong + s.toc_do + loi).encode("utf-8")).hexdigest()

    def file(s, ma):
        return os.path.join(s.dir, ma + ".mp3")

    def co(s, ma, loi):
        """đã có giọng đúng với lời này chưa"""
        return s.so.get(ma) == s.dau_van(loi) and os.path.exists(s.file(ma))

    async def _goi(s, edge_tts, loi):
        """gọi dịch vụ một lần, trả về (mp3, [[bắt đầu, dài, từ], ...])"""
        try:
            c = edge_tts.Communicate(loi, s.giong, rate=s.toc_do, boundary="WordBoundary")
        except TypeError:  # bản edge-tts cũ
            c = edge_tts.Communicate(loi, s.giong, rate=s.toc_do)
        am, tu, dong = [], [], c.stream()
        try:
            while True:
                try:
                    x = await asyncio.wait_for(dong.__anext__(), CHO)
                except StopAsyncIteration:
                    break
                if x["type"] == "audio":
                    am.append(x["data"])
                elif "offset" in x:
                    tu.append([round(x["offset"] / 1e7, 3), round(x["duration"] / 1e7, 3), x["text"]])
        finally:
            try:
                await asyncio.wait_for(dong.aclose(), 2)
            except Exception:
                pass
        am = b"".join(am)
        # 48 kbps là 6000 byte mỗi giây, giọng đọc không quá 30 ký tự mỗi giây
        if len(am) < 6000 * len(loi) / 30:
            raise RuntimeError(f"âm thanh bị cụt ({len(am)} byte)")
        return am, tu

    async def _tao(s, viec):
        import edge_tts

        os.makedirs(s.dir, exist_ok=True)
        hang = asyncio.Queue()
        for v in viec:
            hang.put_nowait(v)
        xong, loi_cuoi, moc = 0, "", time.time()

        async def tho(i):
            nonlocal xong, loi_cuoi, moc
            await asyncio.sleep(i * 0.4)
            while xong < len(viec) and time.time() - moc < (BO_CUOC if xong else BO_CUOC_DAU):
                try:
                    ma, loi = hang.get_nowait()
                except asyncio.QueueEmpty:  # còn cảnh đang chạy ở đường khác
                    await asyncio.sleep(0.5)
                    continue
                try:
                    am, tu = await s._goi(edge_tts, loi)
                    with open(s.file(ma) + ".tmp", "wb") as f:
                        f.write(am)
                    os.replace(s.file(ma) + ".tmp", s.file(ma))
                    ghi_json(os.path.join(s.dir, ma + ".json"), tu)
                    s.so[ma] = s.dau_van(loi)
                    ghi_json(s.so_file, s.so)
                    xong, moc = xong + 1, time.time()
                    print(f"\r  giọng {xong}/{len(viec)}   ", end="", flush=True)
                except Exception as e:  # lỗi mạng thì chờ một chút rồi gọi lại
                    loi_cuoi = f"{type(e).__name__}: {str(e)[:160]}"
                    treo = isinstance(e, (asyncio.TimeoutError, TimeoutError))
                    await asyncio.sleep(random.random() if treo else 3 + random.random() * 6)
                    hang.put_nowait((ma, loi))

        await asyncio.gather(*(tho(i) for i in range(min(SONG_SONG, len(viec)))))
        print()
        return len(viec) - xong, loi_cuoi

    def tao(s, viec):
        """viec: [(mã cảnh, lời đọc)]. Trả về số cảnh chưa tạo được."""
        viec = [(ma, loi) for ma, loi in viec if not s.co(ma, loi)]
        if not viec:
            return 0
        try:
            import edge_tts  # noqa: F401
        except ImportError:
            raise SystemExit("Chưa cài edge-tts. Chạy: pip install edge-tts")
        print(f"Tạo giọng {s.giong} cho {len(viec)} cảnh")
        thieu, loi = asyncio.run(s._tao(viec))
        if thieu:
            print(f"Còn {thieu} cảnh chưa có giọng. Lỗi gần nhất: {loi}")
            print("Kiểm tra mạng rồi chạy lại, máy làm tiếp phần còn thiếu.")
        return thieu
