# Video bài giảng bảng phấn

Bạn viết lời giảng và hình minh hoạ bằng code, máy lo phần còn lại: tạo giọng đọc tiếng Việt, vẽ dần từng nét lên bảng đúng lúc thầy nói tới, cho nhân vật nhép miệng, chỉ tay, rồi xuất ra một file MP4 Full HD có phụ đề và mục lục.

![Xem trước](xem_truoc/xem_truoc.gif)

Nghe cả tiếng: [xem_truoc/mau.mp4](xem_truoc/mau.mp4) (2 phút 19 giây, đúng là kết quả của bài `bai/mau`).

Bộ code này tách ra từ một video ôn pretest thực tập dài 1 giờ 48 phút. Vài cảnh trong đó:

![Các bài trong bai/pretest](xem_truoc/cac_bai.jpg)

## Trong này có gì

| Thư mục | Nội dung |
| --- | --- |
| `bai/mau` | Bài mẫu ngắn, có sẵn giọng đọc, chú thích từng phần. Chép thư mục này để làm bài mới |
| `bai/so_tay` | Sổ tay: mỗi hàm vẽ dùng một lần, kèm dòng lệnh vẽ ra nó |
| `bai/pretest` | 49 bài giảng của video gốc, 9 bài chỉ có trong tài liệu, 56 câu hỏi có giải thích. Xem để học cách dựng hình cho nhiều kiểu nội dung |
| `bang/` | Mặt bảng: bộ vẽ, cách viết nội dung, máy làm chuyển động (JavaScript) |
| `may/` | Tạo giọng, vẽ thầy, ghép hình, nối video (Python và một ít C) |
| `giay/` | Trang in tài liệu PDF và trang thi thử, dùng chung nội dung với video |

Câu hỏi lấy từ các bộ đề không nằm trong này. 56 câu ở đây gồm 16 câu tự soạn và 40 câu viết lại theo ý của W3Schools, sách của Schwalbe và sách của Pressman. Ví dụ trong bài giảng cũng đã đổi so với video gốc.

## Cài đặt

Ubuntu, Debian, hoặc Windows có WSL:

```bash
git clone https://github.com/Along2605/video-pretest-2026.git
cd video-pretest-2026
bash cai_dat.sh
source .venv/bin/activate
```

Windows không dùng WSL, hoặc macOS (cần Python 3.10 trở lên):

```bash
python -m venv .venv
.venv\Scripts\activate          # macOS: source .venv/bin/activate, và brew install cairo
pip install -r requirements.txt
playwright install chromium
```

Code đã chạy thử trên Ubuntu. Phần cho Windows và macOS có viết sẵn đường dự phòng nhưng chưa thử trên máy thật, gặp lỗi thì dùng WSL cho chắc.

## Dựng thử

```bash
python dung.py mau              # ra/mau.mp4, khoảng một phút trên máy 2 nhân
python dung.py so_tay --xem     # ảnh từng trang sổ tay, nằm trong ra/so_tay/xem
```

Bài mẫu có sẵn giọng nên không cần mạng. Các bài khác thì lần chạy đầu máy tạo giọng bằng edge-tts, cần mạng, không cần tài khoản.

## Làm bài của mình

1. Chép `bai/mau` thành `bai/ten-bai`, xoá thư mục `giong` bên trong.
2. Sửa `noi_dung.js`: lời giảng trước, hình sau.
3. `python dung.py ten-bai --xem --moi-buoc` để xem ảnh từng bước. Bước này chạy nhanh và không cần giọng, nên cứ sửa rồi chạy lại tới khi ưng.
4. `python dung.py ten-bai` để ra video. Sửa cảnh nào thì lần sau máy chỉ quay lại cảnh đó.

Lệnh khác: `--nhap` quay thử khi chưa có giọng, `--canh b-http` chỉ quay một cảnh, `--soat` chỉ soát lỗi, `--pdf` in tài liệu, `--de-thi` đóng trang thi thử. `python dung.py -h` có đủ danh sách.

### Lời và hình khớp nhau thế nào

Lời giảng chia thành từng đoạn, đoạn đầu là bước 0, đoạn sau là bước 1, cứ thế. Dấu `|` là chỗ hình đổi trong khi thầy đang nói, nên đoạn đầu có hai dấu `|` thì có các bước 0, 0.1 và 0.2. Hình nào gói trong `at(bước, ...)` thì hiện đúng lúc thầy nói tới bước đó.

```js
BAI('bat-tay', 'TCP bắt tay ba bước', [
  'Trước khi gửi dữ liệu, hai máy phải chào nhau. |Máy khách gửi SYN. |Server trả lời SYN ACK.', // bước 0, 0.1, 0.2
  'Máy khách gửi ACK. |Từ lúc này mới gửi dữ liệu.', // bước 1, 1.1
], () => [
  h('may', 60, 200, 100) + h('chu', 800, 194, 104, 'y'),            // có từ đầu
  at(0.1, a(180, 220, 780, 220, { l: 'SYN', c: 'b' })),              // hiện khi thầy nói "Máy khách gửi SYN"
  at(0.2, a(780, 260, 180, 260, { l: 'SYN ACK', c: 'g' })),
  at(1, a(180, 300, 780, 300, { l: 'ACK', c: 'b' })),
  at(1.1, di('M180 360L780 360', { s: 'dữ liệu', c: 'y' }), { d: 0.3 }), // gói tin chạy, trễ 0,3 giây
]);
```

Máy không cần bạn canh giờ: nó tự dò chỗ nghỉ của từng dấu câu trong giọng đọc để biết mỗi bước bắt đầu ở giây nào.

Chữ mà giọng đọc sai thì viết `[[hiện trên phụ đề|đọc thành tiếng]]`, ví dụ `[[b *= a + 2|b nhân bằng a cộng 2]]`. Từ nào sai ở mọi nơi thì thêm một dòng vào `bai/ten-bai/phat_am.txt`, ví dụ `S3=S ba`.

Đủ các mục của `VIDEO`, `PHAN`, `BAI`, `CAU`, `KET` nằm ở đầu file [bang/noi_dung.js](bang/noi_dung.js).

### Các hàm vẽ

Bảng rộng 960, cao 540, gốc toạ độ ở góc trên bên trái, 70 hàng đầu dành cho tên bài. Tham số đầy đủ ghi ngay trên từng hàm trong [bang/ve.js](bang/ve.js).

| Hàm | Vẽ gì |
| --- | --- |
| `t(x, y, chữ, {...})` | Chữ thường, chữ code, chữ viết tay |
| `b(x, y, rộng, cao, chữ, {...})` | Hộp có chữ, tự xuống dòng và tự co cho vừa |
| `a(x1, y1, x2, y2, {...})` | Mũi tên: nhãn, độ cong, nét đứt, đầu rỗng |
| `ln`, `khung`, `vong`, `dung`, `sai` | Đoạn thẳng, khung, vòng khoanh, dấu đúng, dấu sai |
| `code(x, y, rộng, code, {...})` | Khối code tô màu, sáng từng dòng theo lời |
| `h(tên, x, y, cỡ, màu)` | 35 hình có sẵn: máy tính, server, cơ sở dữ liệu, đám mây... |
| `di(đường, {...})` | Gói tin chạy theo đường |
| `mv({bước: [dx, dy]}, hình)` | Dời một nhóm hình |
| `at(bước, hình, {...})` | Hiện đúng lúc, biến mất đúng lúc, năm kiểu xuất hiện |

![Hàm vẽ](xem_truoc/ham_ve.jpg)

![Hình có sẵn](xem_truoc/hinh_co_san.jpg)

![Cách xuất hiện và di chuyển](xem_truoc/chuyen_dong.jpg)

### Đổi giọng, đổi nhân vật

- Giọng và tốc độ: `VIDEO({ giong: 'vi-VN-HoaiMyNeural', toc_do: '+10%' })`. Giọng khác mà hình chạy lệch tiếng thì đo lại hai số `NGHI` trong [may/khop.py](may/khop.py), là số giây giọng đó nghỉ sau dấu chấm và dấu phẩy.
- Màu áo, tóc, da: `VIDEO({ mau: { gile: '7a3b2e', cavat: '2f6b4f' } })`.
- Đổi hẳn nhân vật hoặc thêm tư thế: [may/thay.py](may/thay.py). Lúc nào thầy làm tư thế gì: [may/dien.py](may/dien.py).
- Kích thước, vị trí các lớp, độ nét: [may/cau_hinh.py](may/cau_hinh.py).

## Tài liệu PDF và đề thi thử

Cùng một file nội dung cho ra thêm tài liệu in và trang luyện đề (một file html, mở không cần mạng):

```bash
python dung.py pretest --pdf
python dung.py pretest --de-thi
```

![Tài liệu PDF](xem_truoc/tai_lieu.jpg)

## Cần biết trước

- Bộ code dựng video từ lời và hình viết tay. Nó không đổi phong cách của một video đã quay sẵn. Muốn làm lại video cũ thì chép lời giảng ra, chia đoạn, rồi vẽ hình cho từng đoạn.
- Video gốc 1 giờ 48 phút quay hết khoảng 45 phút trên máy 2 nhân. Máy nhiều nhân thì thêm `-j 6` để quay nhiều cảnh cùng lúc.
- Giọng đọc là dịch vụ đọc văn bản của Microsoft Edge, gọi qua gói edge-tts.
- Phông Be Vietnam Pro, Playpen Sans, JetBrains Mono dùng giấy phép SIL Open Font License, bản giấy phép nằm trong `bang/phong`.
