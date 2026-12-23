/* BÀI MẪU: một video ngắn có đủ bốn loại cảnh là bìa, thẻ mở phần, bài giảng và câu hỏi.
   Làm bài mới: chép thư mục bai/mau thành bai/ten-bai, xoá thư mục giong bên trong, sửa file này,
   rồi chạy  python3 dung.py ten-bai --xem  để xem hình, ưng rồi thì  python3 dung.py ten-bai  để ra video.
   Cách viết từng mục nằm ở đầu file bang/noi_dung.js, cách vẽ nằm ở bang/ve.js và bài bai/so_tay. */

VIDEO({
  ten: 'HTTP trong hai phút', // tên ghi vào file video
  phu: 'Lập trình web', // dòng trên tờ giấy ghim khi chưa vào phần nào
  bia: ['HTTP là gì?', 'GET, POST, mã lỗi', 'Một bài giảng, hai câu hỏi'], // không cần cảnh bìa thì xoá dòng này
  // giong: 'vi-VN-HoaiMyNeural',   // giọng nữ
  // mau: { gile: '7a3b2e', cavat: '2f6b4f' },   // đổi màu áo gi lê, cà vạt
});

/* Thẻ mở phần. Ở đây để trống lời dẫn nên thẻ hiện 4 giây, không có tiếng.
   Có lời thì viết: PHAN('web', 'Lập trình web', 'Phần một, lập trình web. |Mình đi từ HTML tới HTTP.'); */
PHAN('web', 'Lập trình web');

BAI(
  'http',
  'HTTP: GET, POST và mã trạng thái',

  /* LỜI GIẢNG. Mỗi dòng là một đoạn, đoạn đầu là bước 0. Dấu | là chỗ hình đổi trong khi thầy đang nói:
     đoạn 0 có ba khúc nên có các bước 0, 0.1 và 0.2. Trước mỗi dấu | phải có dấu câu. */
  [
    'Trình duyệt gửi request, |server trả response. |Trong request có phương thức, cho biết em muốn làm gì.',
    'GET để đọc dữ liệu. |Tham số nằm ngay trên địa chỉ URL, sau dấu hỏi. |Vì vậy lưu bookmark được, chia sẻ được, nhưng lộ thông tin và bị giới hạn độ dài.',
    'POST để gửi dữ liệu lên cho server ghi. |Dữ liệu nằm trong phần thân, body. |Không hiện trên URL, gửi được nhiều, gửi được cả file.',
    'Với kiểu REST, còn có PUT để cập nhật toàn bộ, PATCH để cập nhật một phần, |và DELETE để xoá. |Ứng với bốn thao tác: tạo, đọc, sửa, xoá.',
    'Mã trạng thái chia theo chữ số đầu. Đầu 2 là thành công, như 200. |Đầu 3 là chuyển hướng. |Đầu 4 là lỗi phía client: 404 không tìm thấy, 401 chưa đăng nhập, 403 không có quyền. |Đầu 5 là lỗi phía server, như 500.',
    'HTTP không nhớ em là ai giữa hai lần gọi, gọi là stateless. |Để nhớ, dùng cookie lưu ở trình duyệt, |hoặc session lưu ở server.',
  ],

  /* HÌNH TRÊN BẢNG, rộng 960, cao 540, 70 hàng trên cùng dành cho tên bài.
     at(bước, hình) để hình hiện đúng lúc thầy nói tới bước đó, { o: bước } để hình biến mất ở bước đó. */
  () => [
    /* có mặt suốt bài: máy của người dùng bên trái, server bên phải */
    h('may', 36, 118, 100) + h('chu', 820, 112, 104, 'y'),

    /* đoạn 0: gói request chạy sang phải, gói response chạy về trái */
    at(0, di('M150 148L806 148', { s: 'request', c: 'b', t: 2.8 }), { o: 1 }),
    at(0.1, di('M806 214L150 214', { s: 'response', c: 'g', t: 2.8 }), { o: 1 }),
    at(0.2, t(480, 300, 'GET  POST  PUT  DELETE', { a: 'middle', f: 'mono', z: 30, c: 'y' }), { o: 1 }),

    /* đoạn 1: hộp GET đổi thành một URL thật, phần tham số được gạch chân */
    at(1, b(170, 92, 620, 72, 'GET  đọc', { c: 'b', z: 30, f: 'mono' }), { o: 1.1 }),
    at(1.1, b(170, 92, 620, 72, 'GET /tim?ten=an&lop=ktpm1', { f: 'mono', c: 'b', z: 24 })),
    at(1.1, ln(431, 144, 659, 144, 'y', 0, 4) + t(480, 192, 'tham số nằm trên URL', { a: 'middle', c: 'y', z: 20 }), {
      d: 0.5,
    }),
    at(1.2, t(480, 330, 'lưu bookmark, chia sẻ được', { a: 'middle', z: 24, c: 'g' }), { o: 2 }),
    at(1.2, t(480, 366, 'lộ thông tin, giới hạn độ dài', { a: 'middle', z: 24, c: 'p' }), { o: 2 }),

    /* đoạn 2: POST để dữ liệu trong body */
    at(2, b(170, 212, 620, 96, 'POST /dang-ky', { f: 'mono', c: 'y', z: 25, sub: ' ', sz: 21 })),
    at(2.1, t(480, 290, 'body: { ten: "an", matKhau: "..." }', { a: 'middle', f: 'mono', z: 20 })),
    at(2.2, t(480, 352, 'không hiện trên URL, gửi nhiều, gửi file', { a: 'middle', z: 23, c: 'g' }), { o: 3 }),

    /* đoạn 3: bốn thao tác, hiện theo thứ tự thầy đọc chứ không theo thứ tự trái sang phải */
    at(3, b(490, 368, 205, 84, 'PUT, PATCH', { c: 'o', z: 23, sub: 'sửa', sz: 20 }), { o: 4 }),
    at(3.1, b(715, 368, 205, 84, 'DELETE', { c: 'p', z: 23, sub: 'xoá', sz: 20 }), { o: 4 }),
    at(3.2, b(40, 368, 205, 84, 'POST', { c: 'y', z: 23, sub: 'tạo', sz: 20 }), { o: 4 }),
    at(3.2, b(265, 368, 205, 84, 'GET', { c: 'b', z: 23, sub: 'đọc', sz: 20 }), { o: 4 }),
    at(3.2, t(480, 494, 'tạo, đọc, sửa, xoá = CRUD', { a: 'middle', z: 22, c: 'd' }), { o: 4 }),

    /* đoạn 4: bốn nhóm mã, dùng vòng lặp cho gọn, nhóm thứ i hiện ở bước 4, 4.1, 4.2, 4.3 */
    ...[
      ['2xx', 'thành công: 200', 'g'],
      ['3xx', 'chuyển hướng: 301', 'b'],
      ['4xx', 'client: 401 403 404', 'o'],
      ['5xx', 'server: 500', 'p'],
    ].map(([ma, nghia, mau], i) =>
      at(4 + i / 10, b(34 + i * 225, 362, 215, 110, ma, { c: mau, z: 36, sub: nghia, sz: 19 }), { o: 5 }),
    ),

    /* đoạn 5 */
    at(5, t(480, 372, 'stateless: không nhớ em là ai', { a: 'middle', z: 26, c: 'p' })),
    at(5.1, b(90, 400, 360, 100, 'Cookie', { c: 'b', sub: 'lưu ở trình duyệt', z: 30, sz: 21 })),
    at(5.2, b(510, 400, 360, 100, 'Session', { c: 'y', sub: 'lưu ở server', z: 30, sz: 21 })),
  ],

  /* PHẦN DÀNH CHO TÀI LIỆU PDF, làm video thôi thì bỏ cả khối này */
  {
    ngan: 'HTTP và mã trạng thái', // tên ngắn trên thẻ mở phần
    buoc: [4.3], // lấy hình ở bước 4.3 làm hình minh hoạ
    ghi: `
Trình duyệt gửi request, server trả response.
- **GET** để đọc. Tham số nằm trên URL nên lưu bookmark được, nhưng lộ thông tin và bị giới hạn độ dài.
- **POST** để ghi dữ liệu lên server. Dữ liệu nằm trong body: không hiện trên URL, gửi được nhiều, gửi được cả file.
- REST có thêm \`PUT\` (sửa toàn bộ), \`PATCH\` (sửa một phần), \`DELETE\` (xoá).
- Trong nhóm 4xx: 401 chưa đăng nhập, 403 không có quyền, 404 không tìm thấy.
- HTTP là **stateless**, không nhớ em là ai giữa hai lần gọi. Muốn nhớ thì dùng **cookie** (lưu ở trình duyệt) hoặc **session** (lưu ở server).
`,
  },
);

/* CÂU HỎI. Chỉ bắt buộc de, chon, dung, vi_sao, nho. Phần loi viết riêng cho giọng đọc vì đọc khác viết,
   bỏ trống thì máy tự ghép lời từ dich, vi_sao và nho. */
CAU('ma-404', {
  de: 'A client requests a page that does not exist. Which status code is returned?',
  dich: 'Người dùng mở một trang không tồn tại. Server trả mã nào?',
  chon: ['200', '301', '404', '500'],
  dung: 'C',
  vi_sao: [
    '200 là thành công.',
    '301 là chuyển hướng vĩnh viễn.',
    '404 Not Found, lỗi do phía client gọi sai địa chỉ.',
    '500 là server gặp sự cố khi xử lý.',
  ],
  nho: '4xx là lỗi client, 5xx là lỗi server.',
  loi: {
    hoi: 'Người dùng mở một trang không tồn tại. Server trả về mã nào?',
    dung: 'Câu C đúng. Mã 404, not found, là lỗi do phía client gọi sai địa chỉ.',
    sai: [
      ['A', 'Mã 200 là thành công.'],
      ['B', 'Mã 301 là chuyển hướng vĩnh viễn.'],
      ['D', 'Mã 500 là server gặp sự cố khi xử lý.'],
    ],
    nho: 'đầu 4 là lỗi client, đầu 5 là lỗi server.',
  },
});

/* Trong sai, viết 'CD' để chữa hai đáp án cùng một lượt. */
CAU('session', {
  de: 'Where is session data mainly stored?',
  dich: 'Dữ liệu session chủ yếu lưu ở đâu?',
  chon: ['In the browser', 'On the server', 'In the URL', 'In the CSS file'],
  dung: 'B',
  vi_sao: [
    'Cái lưu ở trình duyệt là cookie, thường chỉ giữ mã session.',
    'Session nằm ở server, client chỉ giữ mã số để đối chiếu.',
    'URL chỉ mang tham số.',
    'Không liên quan.',
  ],
  nho: 'Cookie ở trình duyệt, session ở server.',
  loi: {
    sai: [
      ['A', 'Câu A sai. Cái lưu ở trình duyệt là cookie, thường chỉ giữ mã session.'],
      ['CD', 'Câu C và câu D sai. URL chỉ mang tham số, còn file CSS thì không liên quan.'],
    ],
    nho: 'cookie ở trình duyệt, session ở server.',
  },
});
