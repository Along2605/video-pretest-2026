PHAN('web', 'Lập trình web', 'Phần bốn, lập trình web, |đi từ HTML, CSS, JavaScript, tới HTTP và servlet.');

BAI(
  'html',
  'Bộ xương một trang HTML',
  [
    'Trang web gồm ba lớp. HTML là bộ xương, |CSS là quần áo, |JavaScript là hành động.',
    'Trong thẻ html có hai phần. |Head chứa thông tin về trang, người dùng không thấy trực tiếp: tiêu đề, link tới CSS. |Body chứa nội dung hiển thị.',
    'File CSS bên ngoài được gọi bằng thẻ link, đặt trong head. |Lý do: trình duyệt đọc từ trên xuống, có CSS trước thì trang hiện ra đã đẹp ngay, không bị nháy.',
    'JavaScript đặt trong thẻ script. Không có thẻ javascript hay thẻ js nào cả. |Script thường đặt cuối body, hoặc thêm thuộc tính defer, để không chặn việc hiển thị.',
    'Vài thẻ hay hỏi: thẻ a là liên kết, |thẻ b là chữ đậm, |thẻ i là chữ nghiêng, |thẻ h1 là tiêu đề lớn nhất. |Thẻ strong mới mang ý nghĩa quan trọng về nội dung, còn b chỉ là in đậm.',
  ],
  () => [
    at(0, b(50, 150, 270, 140, 'HTML', { c: 'o', sub: 'bộ xương: nội dung', z: 38, sz: 20 }), { o: 1 }),
    at(0.1, b(345, 150, 270, 140, 'CSS', { c: 'b', sub: 'quần áo: trình bày', z: 38, sz: 20 }), { o: 1 }),
    at(0.2, b(640, 150, 270, 140, 'JavaScript', { c: 'y', sub: 'hành động: tương tác', z: 38, sz: 20 }), { o: 1 }),
    at(
      1,
      code(
        36,
        86,
        576,
        '<html>\n  <head>\n    <title>Trang của An</title>\n    <link rel="stylesheet" href="style.css">\n  </head>\n  <body>\n    <h1>Xin chào</h1>\n    <p>Đây là <b>chữ đậm</b></p>\n    <script src="app.js"></script>\n  </body>\n</html>',
        { z: 19.5, hl: { 1.1: [2, 3, 4, 5], 1.2: [6, 7, 8, 9, 10], 2: [4], 3: [9], 4.1: [8] } },
      ),
    ),
    at(
      1.2,
      khung(640, 86, 284, 214, 'w', 0.05) +
        ln(640, 122, 924, 122, 'd') +
        t(656, 111, 'Trang của An', { z: 16, c: 'd' }) +
        t(660, 184, 'Xin chào', { z: 38, w: 700 }) +
        t(660, 236, 'Đây là', { z: 22 }) +
        t(738, 236, 'chữ đậm', { z: 22, w: 700 }),
    ),
    at(2, t(640, 352, '<link> nằm trong head', { c: 'b', z: 23, w: 700 }), { o: 3 }),
    at(
      2.1,
      t(640, 390, 'CSS trước, nội dung sau:', { z: 20 }) + t(640, 420, 'trang không bị nháy', { z: 20, c: 'g' }),
      { o: 3 },
    ),
    at(
      3,
      t(640, 352, '<script>', { f: 'mono', c: 'g', z: 28, w: 700 }) +
        dung(800, 344, 12) +
        t(640, 394, '<javascript>  <js>', { f: 'mono', c: 'p', z: 21 }) +
        ln(636, 388, 874, 388, 'p', 0, 3),
      { o: 4 },
    ),
    at(3.1, t(640, 440, 'cuối body, hoặc defer', { z: 21, c: 'y' }), { o: 4 }),
    ...[
      ['<a>', 'liên kết'],
      ['<b>', 'chữ đậm'],
      ['<i>', 'chữ nghiêng'],
      ['<h1>', 'tiêu đề lớn nhất'],
      ['<strong>', 'quan trọng thật sự'],
    ].map(([g, d], i) =>
      at(
        4 + i / 10,
        t(640, 344 + i * 38, g, { f: 'mono', c: i == 4 ? 'g' : 'y', z: 22, w: 700 }) +
          t(770, 344 + i * 38, d, { z: 20 }),
      ),
    ),
  ],
  {
    buoc: [4.4],
    ghi: `
HTML là bộ xương (nội dung), CSS là quần áo (trình bày), JavaScript là hành động (tương tác).
- \`<head>\` chứa thông tin về trang: tiêu đề, link tới CSS. \`<body>\` chứa nội dung hiển thị.
- File CSS ngoài gọi bằng \`<link>\` đặt trong **head**. Trình duyệt đọc từ trên xuống, có CSS trước thì trang không bị nháy.
- JavaScript đặt trong **\`<script>\`**, không có thẻ \`<javascript>\` hay \`<js>\`. Thường để cuối body, hoặc thêm \`defer\`.
- \`<b>\` chỉ in đậm, \`<strong>\` mới mang nghĩa quan trọng.
`,
  },
);

BAI(
  'css',
  'Ba cách gắn CSS',
  [
    'Có ba cách gắn CSS. Cách một, inline: viết ngay trong thẻ bằng thuộc tính style, không có chữ s ở cuối.',
    'Cách hai, internal: viết trong thẻ style đặt ở head. |Áp dụng cho cả trang này.',
    'Cách ba, external: file CSS riêng, gọi bằng thẻ link. |Một file dùng cho cả trăm trang, nên đây là cách tốt nhất.',
    'Khi đụng nhau, inline thắng id, |id thắng class, |class thắng tên thẻ. |Id là duy nhất trong trang, dùng dấu thăng. Class dùng cho nhiều phần tử, dùng dấu chấm.',
  ],
  () => [
    at(
      0,
      t(46, 116, 'Inline', { c: 'p', z: 28, w: 700 }) +
        code(46, 130, 500, '<p style="color: red">Chào</p>', { z: 20 }) +
        t(576, 166, 'thuộc tính style', { c: 'p', z: 23 }),
    ),
    at(
      1,
      t(46, 220, 'Internal', { c: 'y', z: 28, w: 700 }) +
        code(46, 234, 500, '<style>\n  p { color: red; }\n</style>', { z: 20 }) +
        t(576, 282, 'thẻ style trong head', { c: 'y', z: 23 }),
    ),
    at(1.1, t(576, 314, 'một trang', { z: 20, c: 'd' })),
    at(
      2,
      t(46, 384, 'External', { c: 'g', z: 28, w: 700 }) +
        code(46, 398, 560, '<link rel="stylesheet" href="style.css">', { z: 20 }),
      { o: 3 },
    ),
    at(
      2.1,
      h('tep', 660, 366, 74, 'g') +
        [0, 1, 2].map((i) => h('may', 806, 352 + i * 46, 44, 'd') + a(740, 404, 800, 374 + i * 46)).join('') +
        t(697, 466, 'một file', { a: 'middle', z: 18, c: 'g' }) +
        t(828, 510, 'trăm trang', { a: 'middle', z: 18, c: 'd' }),
      { o: 3 },
    ),
    at(
      3,
      b(46, 384, 190, 72, 'inline', { c: 'p', z: 25 }) +
        a(242, 420, 268, 420) +
        b(274, 384, 190, 72, '#id', { c: 'y', z: 25, f: 'mono' }),
    ),
    at(3.1, a(470, 420, 496, 420) + b(502, 384, 190, 72, '.class', { c: 'b', z: 25, f: 'mono' })),
    at(3.2, a(698, 420, 724, 420) + b(730, 384, 190, 72, 'thẻ p', { c: 'd', z: 25 })),
    at(
      3.3,
      t(369, 496, 'duy nhất, dấu #', { a: 'middle', z: 20, c: 'y' }) +
        t(597, 496, 'nhiều phần tử, dấu .', { a: 'middle', z: 20, c: 'b' }),
    ),
  ],
  {
    buoc: [2.1],
    ghi: `
- **Inline**: thuộc tính \`style\` ngay trong thẻ, không có chữ s ở cuối. **Internal**: thẻ \`<style>\` trong head. **External**: file riêng gọi bằng \`<link>\`, một file dùng cho nhiều trang nên tốt nhất.
- Khi đụng nhau: inline thắng \`#id\`, \`#id\` thắng \`.class\`, \`.class\` thắng tên thẻ.
- \`id\` là duy nhất trong trang (dấu \`#\`), \`class\` dùng cho nhiều phần tử (dấu \`.\`).
`,
  },
);

BAI(
  'js',
  'Biến trong JavaScript và jQuery',
  [
    'JavaScript không khai báo kiểu như Java. |Em dùng var, let hoặc const, còn kiểu thì nó tự hiểu theo giá trị.',
    'Var là cách cũ, phạm vi trong cả hàm. |Let có phạm vi trong cặp ngoặc nhọn, và đổi được giá trị. |Const cũng vậy, nhưng không gán lại được. Đi làm thì em dùng const trước, cần đổi mới dùng let.',
    'So sánh trong JavaScript có hai loại. Hai dấu bằng thì tự đổi kiểu rồi so, nên số 5 bằng chuỗi 5. |Ba dấu bằng so cả kiểu, nên khác nhau. Nên dùng ba dấu bằng.',
    '[[jQuery|Giây quê ri]] là thư viện JavaScript miễn phí, giúp thao tác trang ngắn gọn hơn. |Trình duyệt không có sẵn nó, em phải tự nạp vào.',
    'Có hai cách nạp: tải file về đặt trong dự án, hoặc lấy từ CDN. |CDN là mạng máy chủ đặt khắp thế giới. |Người dùng lấy file từ máy chủ gần nhất, nên nhanh.',
  ],
  () => [
    at(
      0,
      t(480, 250, 'int tuoi = 21;', { a: 'middle', f: 'mono', z: 44, c: 'd' }) +
        at(0, ln(296, 238, 388, 238, 'p', 0, 6), { d: 0.7 }) +
        t(480, 300, 'JavaScript không ghi kiểu', { a: 'middle', z: 24, c: 'p' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      code(40, 90, 410, 'var ten = "An";\nlet tuoi = 21;\nconst PI = 3.14;', {
        z: 23,
        hl: { 1: [1], 1.1: [2], 1.2: [3] },
      }),
    ),
    at(1, t(484, 128, 'var: phạm vi cả hàm, cách cũ', { c: 'o', z: 22 })),
    at(1.1, t(484, 164, 'let: trong { }, đổi được', { c: 'g', z: 22 })),
    at(1.2, t(484, 200, 'const: trong { }, không gán lại', { c: 'b', z: 22 })),
    at(
      2,
      t(250, 290, '5 == "5"', { a: 'middle', f: 'mono', z: 34 }) +
        t(250, 336, 'true', { a: 'middle', f: 'mono', z: 32, c: 'p', w: 700 }) +
        t(250, 370, 'tự đổi kiểu rồi so', { a: 'middle', z: 19, c: 'd' }),
      { o: 3 },
    ),
    at(
      2.1,
      t(710, 290, '5 === "5"', { a: 'middle', f: 'mono', z: 34 }) +
        t(710, 336, 'false', { a: 'middle', f: 'mono', z: 32, c: 'g', w: 700 }) +
        t(710, 370, 'so cả kiểu: nên dùng', { a: 'middle', z: 19, c: 'g' }),
      { o: 3 },
    ),
    at(3, code(40, 262, 410, 'document.getElementById("x")\n// với jQuery:\n$("#x")', { z: 20 })),
    at(
      3.1,
      h('web', 560, 250, 110, 'b') +
        t(615, 392, 'trình duyệt: không có sẵn', { a: 'middle', z: 21, c: 'p' }) +
        at(3.1, sai(615, 305, 34), { d: 0.7 }),
      { o: 4 },
    ),
    at(
      4,
      b(500, 262, 172, 76, 'tải file về', { c: 'y', z: 24 }) +
        t(710, 307, 'hoặc', { a: 'middle', z: 20, c: 'd' }) +
        b(748, 262, 172, 76, 'CDN', { c: 'g', z: 28 }),
      { o: 4.1 },
    ),
    at(
      4.1,
      [
        [540, 'VN', 'g'],
        [712, 'Nhật', 'd'],
        [880, 'Mỹ', 'd'],
      ]
        .map(([x, s, c]) => h('chu', x - 34, 250, 68, c) + t(x, 344, s, { a: 'middle', z: 20, c }))
        .join(''),
    ),
    at(
      4.2,
      h('nguoi', 506, 410, 68, 'y') +
        di('M540 352L540 404', { s: 'jquery.js', c: 'g', t: 1.8 }) +
        t(600, 452, 'lấy từ máy chủ gần nhất', { c: 'g', z: 22 }),
    ),
  ],
  {
    buoc: [],
    ghi: `
- JavaScript không khai báo kiểu. \`var\` là cách cũ, phạm vi cả hàm. \`let\` có phạm vi trong cặp ngoặc nhọn, đổi được giá trị. \`const\` như \`let\` nhưng không gán lại được.
- \`==\` tự đổi kiểu rồi so, nên \`5 == "5"\` là true. \`===\` so cả kiểu, nên \`5 === "5"\` là false. Nên dùng \`===\`.
- **jQuery** là thư viện JavaScript miễn phí. Trình duyệt **không có sẵn**, phải tự nạp: tải file về, hoặc lấy từ **CDN**. CDN là mạng máy chủ đặt khắp thế giới, người dùng lấy từ máy gần nhất nên nhanh.
`,
  },
);

BAI(
  'http',
  'HTTP: GET, POST và mã trạng thái',
  [
    'Trình duyệt gửi request, |server trả response. |Trong request có phương thức, cho biết em muốn làm gì.',
    'GET để đọc dữ liệu. |Tham số nằm ngay trên địa chỉ URL, sau dấu hỏi. |Vì vậy lưu bookmark được, chia sẻ được, nhưng lộ thông tin và bị giới hạn độ dài.',
    'POST để gửi dữ liệu lên cho server ghi. |Dữ liệu nằm trong phần thân, body. |Không hiện trên URL, gửi được nhiều, gửi được cả file.',
    'Với kiểu REST, còn có PUT để cập nhật toàn bộ, PATCH để cập nhật một phần, |và DELETE để xoá. |Ứng với bốn thao tác: tạo, đọc, sửa, xoá.',
    'Mã trạng thái chia theo chữ số đầu. Đầu 2 là thành công, như 200. |Đầu 3 là chuyển hướng. |Đầu 4 là lỗi phía client: 404 không tìm thấy, 401 chưa đăng nhập, 403 không có quyền. |Đầu 5 là lỗi phía server, như 500.',
    'HTTP không nhớ em là ai giữa hai lần gọi, gọi là stateless. |Để nhớ, dùng cookie lưu ở trình duyệt, |hoặc session lưu ở server.',
  ],
  () => [
    h('may', 36, 118, 100) + h('chu', 820, 112, 104, 'y'),
    at(0, di('M150 148L806 148', { s: 'request', c: 'b', t: 2.8 }), { o: 1 }),
    at(0.1, di('M806 214L150 214', { s: 'response', c: 'g', t: 2.8 }), { o: 1 }),
    at(0.2, t(480, 300, 'GET  POST  PUT  DELETE', { a: 'middle', f: 'mono', z: 30, c: 'y' }), { o: 1 }),
    at(1, b(170, 92, 620, 72, 'GET  đọc', { c: 'b', z: 30, f: 'mono' }), { o: 1.1 }),
    at(
      1.1,
      b(170, 92, 620, 72, 'GET /tim?ten=an&lop=ktpm1', { f: 'mono', c: 'b', z: 24 }) +
        at(
          1.1,
          ln(431, 144, 659, 144, 'y', 0, 4) + t(480, 192, 'tham số nằm trên URL', { a: 'middle', c: 'y', z: 20 }),
          { d: 0.5 },
        ),
    ),
    at(
      1.2,
      t(480, 330, 'lưu bookmark, chia sẻ được', { a: 'middle', z: 24, c: 'g' }) +
        t(480, 366, 'lộ thông tin, giới hạn độ dài', { a: 'middle', z: 24, c: 'p' }),
      { o: 2 },
    ),
    at(2, b(170, 212, 620, 96, 'POST /dang-ky', { f: 'mono', c: 'y', z: 25, sub: ' ', sz: 21 })),
    at(2.1, t(480, 290, 'body: { ten: "an", matKhau: "..." }', { a: 'middle', f: 'mono', z: 20 })),
    at(2.2, t(480, 352, 'không hiện trên URL, gửi nhiều, gửi file', { a: 'middle', z: 23, c: 'g' }), { o: 3 }),
    at(3, b(490, 368, 205, 84, 'PUT, PATCH', { c: 'o', z: 23, sub: 'sửa', sz: 20 }), { o: 4 }),
    at(3.1, b(715, 368, 205, 84, 'DELETE', { c: 'p', z: 23, sub: 'xoá', sz: 20 }), { o: 4 }),
    at(
      3.2,
      b(40, 368, 205, 84, 'POST', { c: 'y', z: 23, sub: 'tạo', sz: 20 }) +
        b(265, 368, 205, 84, 'GET', { c: 'b', z: 23, sub: 'đọc', sz: 20 }) +
        t(480, 494, 'tạo, đọc, sửa, xoá = CRUD', { a: 'middle', z: 22, c: 'd' }),
      { o: 4 },
    ),
    ...[
      ['2xx', 'thành công: 200', 'g'],
      ['3xx', 'chuyển hướng: 301', 'b'],
      ['4xx', 'client: 401 403 404', 'o'],
      ['5xx', 'server: 500', 'p'],
    ].map(([m, d, c], i) => at(4 + i / 10, b(34 + i * 225, 362, 215, 110, m, { c, z: 36, sub: d, sz: 19 }), { o: 5 })),
    at(5, t(480, 372, 'stateless: không nhớ em là ai', { a: 'middle', z: 26, c: 'p' })),
    at(5.1, b(90, 400, 360, 100, 'Cookie', { c: 'b', sub: 'lưu ở trình duyệt', z: 30, sz: 21 })),
    at(5.2, b(510, 400, 360, 100, 'Session', { c: 'y', sub: 'lưu ở server', z: 30, sz: 21 })),
  ],
  {
    buoc: [4.3],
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

BAI(
  'servlet',
  'Servlet: Java phục vụ web',
  [
    'Servlet là một lớp Java chạy trên server, nhận request và trả response. |Nó sống trong một web container như Tomcat.',
    'Muốn viết servlet cho web, em kế thừa lớp [[HttpServlet|HTTP Servlet]], |rồi ghi đè [[doGet|do Get]] để xử lý GET, |[[doPost|do Post]] để xử lý POST.',
    'Phân biệt các tên. Servlet là interface gốc. |Generic Servlet là lớp abstract cho mọi giao thức. |[[HttpServlet|HTTP Servlet]] là lớp con, dành riêng cho HTTP. |Còn [[HttpServletRequest|HTTP Servlet Request]] là đối tượng chứa thông tin yêu cầu, không phải để kế thừa.',
    'Vòng đời: init chạy một lần khi khởi tạo. |Service chạy mỗi khi có request, rồi chuyển sang [[doGet|do Get]] hoặc [[doPost|do Post]]. |Destroy chạy một lần trước khi bị huỷ.',
  ],
  () => [
    at(
      0,
      h('may', 36, 112, 90) +
        b(404, 134, 200, 80, 'Servlet', { c: 'g', z: 26, f: 'mono' }) +
        di('M136 156L396 156', { s: 'request', c: 'b', t: 2.6 }) +
        di('M396 200L136 200', { s: 'response', c: 'g', t: 2.6 }) +
        a(610, 174, 786, 174) +
        h('db', 796, 124, 90, 'b'),
    ),
    at(0.1, khung(372, 88, 264, 150, 'y', 0.06) + t(504, 118, 'Tomcat (container)', { a: 'middle', c: 'y', z: 20 })),
    at(
      1,
      code(
        36,
        262,
        500,
        'class HelloServlet\n        extends HttpServlet {\n    void doGet(req, resp)  { ... }\n    void doPost(req, resp) { ... }\n}',
        { z: 20, hl: { 1: [2], 1.1: [3], 1.2: [4] } },
      ),
    ),
    at(2, b(580, 262, 340, 52, 'interface Servlet', { z: 21, c: 'd', f: 'mono' })),
    at(
      2.1,
      a(750, 348, 750, 318, { h: 'o', n: 1 }) +
        b(580, 350, 340, 52, 'abstract GenericServlet', { z: 20, c: 'd', f: 'mono' }),
    ),
    at(2.2, a(750, 436, 750, 406, { h: 'o' }) + b(580, 438, 340, 52, 'HttpServlet', { z: 23, c: 'g', f: 'mono' })),
    at(2.3, t(286, 476, 'HttpServletRequest: chỉ là tham số', { a: 'middle', z: 20, c: 'p' }), { o: 3 }),
    at(3, b(36, 450, 160, 70, 'init()', { f: 'mono', c: 'b', sub: '1 lần', z: 22, sz: 17 })),
    at(
      3.1,
      a(200, 485, 216, 485) +
        b(220, 450, 160, 70, 'service()', { f: 'mono', c: 'y', sub: 'mỗi request', z: 22, sz: 17 }),
    ),
    at(
      3.2,
      a(384, 485, 400, 485) + b(404, 450, 160, 70, 'destroy()', { f: 'mono', c: 'p', sub: '1 lần', z: 22, sz: 17 }),
    ),
  ],
  {
    buoc: [3.2],
    ghi: `
Servlet là lớp Java chạy trên server, trong một web container như Tomcat, nhận request và trả response. Viết servlet cho web thì **kế thừa \`HttpServlet\`**, rồi ghi đè \`doGet\` và \`doPost\`.
- \`Servlet\` là interface gốc, \`GenericServlet\` là lớp abstract cho mọi giao thức, \`HttpServlet\` là lớp con dành riêng cho HTTP.
- \`HttpServletRequest\` là tham số chứa thông tin yêu cầu, không phải để kế thừa.
- Vòng đời: \`init\` một lần, \`service\` mỗi khi có request, \`destroy\` một lần.
`,
  },
);

CAU('404', {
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

/* ---- chỉ có trong tài liệu PDF và đề thi thử ---- */
BAI('html-2', 'HTML: những thẻ phải thuộc', [], () => [], {
  chi_in: true,
  buoc: [],
  ghi: `
HTML mô tả nội dung trang web bằng các thẻ. Phần lớn thẻ đi theo cặp mở và đóng. Riêng \`<br>\`, \`<hr>\`, \`<img>\`, \`<link>\` đứng một mình.
|Thẻ|Dùng để|
|\`<h1>\` tới \`<h6>\`|Tiêu đề, h1 lớn nhất, h6 nhỏ nhất|
|\`<p>\`, \`<br>\`, \`<hr>\`|Đoạn văn, xuống dòng, đường kẻ ngang|
|\`<a href="...">\`|Liên kết. Thêm \`target="_blank"\` để mở ở tab mới|
|\`<img src="..." alt="...">\`|Ảnh. \`alt\` là chữ thay thế khi ảnh không tải được|
|\`<ul>\`, \`<ol>\`, \`<li>\`|Danh sách chấm tròn, danh sách đánh số, một mục trong danh sách|
|\`<table>\`, \`<tr>\`, \`<th>\`, \`<td>\`|Bảng, một hàng, ô tiêu đề, ô dữ liệu|
|\`<strong>\`, \`<em>\`|Nhấn mạnh có ý nghĩa. \`<b>\`, \`<i>\` chỉ đổi kiểu chữ|
|\`<header>\`, \`<nav>\`, \`<footer>\`|Đầu trang, thanh điều hướng, chân trang|
`,
});

CAU('br', {
  de: 'Which element moves the text after it to a new line?',
  dich: 'Thẻ nào đưa phần chữ phía sau xuống dòng mới?',
  chon: ['<hr>', '<br>', '<nl>', '<tab>'],
  dung: 'B',
  vi_sao: [
    'Vẽ một đường kẻ ngang để ngăn hai phần.',
    'br là viết tắt của break, ngắt dòng.',
    'HTML không có thẻ này.',
    'HTML không có thẻ này.',
  ],
  nho: 'br xuống dòng, hr kẻ ngang.',
  tra: ['Xuống dòng (line break)', '`<br>`'],
  chi_in: true,
});

CAU('html-vt', {
  de: 'What is HTML short for?',
  dich: 'HTML là viết tắt của gì?',
  chon: [
    'Hyper Transfer Machine Language',
    'Hyper Text Markup Language',
    'High Text Making Language',
    'Home Text Markup Language',
  ],
  dung: 'B',
  vi_sao: [
    'Transfer là chữ trong HTTP, giao thức truyền trang web.',
    'Hyper text là văn bản có liên kết, markup là đánh dấu bằng thẻ.',
    'Cụm từ bịa cho khớp chữ cái.',
    'Không có chữ Home. HTML dùng cho mọi trang, không riêng trang chủ.',
  ],
  nho: 'HTML đánh dấu nội dung bằng thẻ, không phải ngôn ngữ lập trình.',
  tra: ['HTML là viết tắt của', 'Hyper Text Markup Language'],
  chi_in: true,
});

CAU('ul', {
  de: 'You want a list with bullets, not numbers. Which element do you use?',
  dich: 'Muốn danh sách chấm tròn, không đánh số, thì dùng thẻ nào?',
  chon: ['<ol>', '<li>', '<dl>', '<ul>'],
  dung: 'D',
  vi_sao: [
    'Ordered list, danh sách có đánh số.',
    'Chỉ là một mục nằm trong ul hoặc ol.',
    'Danh sách thuật ngữ kèm định nghĩa.',
    'Unordered list, mỗi mục có một chấm tròn.',
  ],
  nho: 'ul chấm tròn, ol đánh số, li là một mục.',
  tra: ['Danh sách chấm tròn / đánh số', '`<ul>` / `<ol>`'],
  chi_in: true,
});

CAU('img', {
  de: 'Which line shows a picture and gives replacement text if the file cannot load?',
  dich: 'Dòng nào hiện ảnh và có chữ thay thế khi ảnh không tải được?',
  chon: [
    '<img src="logo.png" alt="Logo IUH">',
    '<img href="logo.png" title="Logo IUH">',
    '<picture>logo.png</picture>',
    '<img>logo.png</img>',
  ],
  dung: 'A',
  vi_sao: [
    'src là đường dẫn tới ảnh, alt là chữ thay thế.',
    'Ảnh dùng src, không dùng href. title chỉ hiện khi rê chuột.',
    'Tên file nằm giữa hai thẻ chỉ là chữ, không thành ảnh.',
    'img không có thẻ đóng, và đường dẫn phải nằm trong src.',
  ],
  nho: 'Ảnh đi với src và alt. Liên kết đi với href.',
  tra: ['Chèn ảnh', '`<img src alt>`'],
  chi_in: true,
});

CAU('blank', {
  de: 'Which attribute opens a link in a new tab?',
  dich: 'Thuộc tính nào làm liên kết mở ra ở tab mới?',
  chon: ['new="tab"', 'target="_blank"', 'open="_new"', 'rel="external"'],
  dung: 'B',
  vi_sao: [
    'Thẻ a không có thuộc tính này.',
    'target cho biết mở ở đâu, _blank là một tab mới.',
    'Thẻ a không có thuộc tính này.',
    'rel chỉ mô tả quan hệ giữa hai trang, không làm mở tab mới.',
  ],
  nho: 'Mở tab mới thì thêm target="_blank".',
  tra: ['Mở link ở tab mới', '`target="_blank"`'],
  chi_in: true,
});

CAU('td', {
  de: 'In an HTML table, which element holds one ordinary data cell?',
  dich: 'Trong bảng HTML, thẻ nào chứa một ô dữ liệu bình thường?',
  chon: ['<tr>', '<th>', '<td>', '<table>'],
  dung: 'C',
  vi_sao: [
    'Table row, cả một hàng.',
    'Table header, ô tiêu đề, chữ đậm và canh giữa.',
    'Table data, một ô dữ liệu.',
    'Thẻ bao ngoài cả bảng.',
  ],
  nho: 'tr là hàng, th là ô tiêu đề, td là ô dữ liệu.',
  tra: ['Hàng / ô tiêu đề / ô dữ liệu', '`<tr>` / `<th>` / `<td>`'],
  chi_in: true,
});

BAI(
  'css-2',
  'CSS: bộ chọn, thuộc tính và hộp',
  [],
  () =>
    khung(150, 20, 660, 240, 'o', 0.05) +
    t(172, 47, 'margin: khoảng trống ngoài viền', { z: 20, c: 'o' }) +
    khung(210, 60, 540, 182, 'p', 0.05, 6) +
    t(234, 89, 'border: viền', { z: 20, c: 'p' }) +
    khung(262, 101, 436, 124, 'g', 0.1) +
    t(284, 128, 'padding: khoảng đệm trong viền', { z: 20, c: 'g' }) +
    khung(320, 142, 320, 64, 'b', 0.14) +
    t(480, 182, 'content: nội dung', { a: 'middle', z: 23, c: 'b', w: 600 }),
  {
    chi_in: true,
    ghi: `
- Một luật CSS có bộ chọn, thuộc tính, giá trị: \`p { color: red; }\`. Chú thích: \`/* ... */\`.
- **Bộ chọn**: \`p\` chọn theo tên thẻ, \`.tin\` theo class, \`#menu\` theo id, \`div p\` là thẻ p nằm trong div.
- **Thuộc tính hay hỏi**: \`color\` là màu chữ, \`background-color\` màu nền, \`font-size\` cỡ chữ, \`font-weight: bold\` in đậm, \`text-align\` căn lề.
- **Hộp**: phần tử nào cũng là một cái hộp nhiều lớp. Padding nằm trong viền, margin nằm ngoài viền.
`,
  },
);

CAU('mau-chu', {
  de: 'Which CSS property sets the color of the text?',
  dich: 'Thuộc tính CSS nào đổi màu chữ?',
  chon: ['color', 'font-color', 'text-color', 'background-color'],
  dung: 'A',
  vi_sao: [
    'Đúng tên thuộc tính cho màu chữ.',
    'CSS không có thuộc tính này, dù nghe rất hợp lý.',
    'CSS không có thuộc tính này.',
    'Đổi màu nền phía sau chữ.',
  ],
  nho: 'Màu chữ là color, màu nền là background-color.',
  tra: ['Màu chữ', '`color`'],
  chi_in: true,
});

CAU('css-link', {
  de: 'Which line attaches the file style.css to a page?',
  dich: 'Dòng nào gắn được file style.css vào trang?',
  chon: [
    '<style src="style.css">',
    '<script src="style.css"></script>',
    '<link rel="stylesheet" href="style.css">',
    '<css>style.css</css>',
  ],
  dung: 'C',
  vi_sao: [
    'Thẻ style để viết CSS ngay trong trang, không có thuộc tính src.',
    'Thẻ script dành cho JavaScript.',
    'rel cho biết đây là file định dạng, href là đường dẫn tới file.',
    'HTML không có thẻ css.',
  ],
  nho: 'CSS ngoài: link, rel, href, đặt trong head.',
  tra: ['Gắn file CSS ngoài', '`<link rel="stylesheet">`'],
  chi_in: true,
});

CAU('chon-id', {
  de: 'An element has id="menu". Which CSS selector picks it?',
  dich: 'Phần tử có id là menu. Bộ chọn CSS nào chọn đúng nó?',
  chon: ['.menu', 'menu', '#menu', '@menu'],
  dung: 'C',
  vi_sao: [
    'Dấu chấm là chọn theo class.',
    'Không có dấu gì thì CSS hiểu là tên thẻ.',
    'Dấu thăng là chọn theo id.',
    'Ký hiệu @ dùng cho quy tắc như @media, không phải bộ chọn.',
  ],
  nho: 'Dấu thăng là id, dấu chấm là class.',
  tra: ['Chọn theo id / class', '`#ten` / `.ten`'],
  chi_in: true,
});

CAU('padding', {
  de: 'You need more space between the text and the border of its own box. What do you increase?',
  dich: 'Muốn thêm khoảng trống giữa chữ và viền của chính hộp đó thì tăng gì?',
  chon: ['margin', 'padding', 'border-width', 'line-height'],
  dung: 'B',
  vi_sao: [
    'Khoảng trống ngoài viền, đẩy các hộp khác ra xa.',
    'Khoảng đệm bên trong, nằm giữa nội dung và viền.',
    'Chỉ làm viền dày lên.',
    'Giãn khoảng cách giữa các dòng chữ.',
  ],
  nho: 'Padding ở trong viền, margin ở ngoài viền.',
  tra: ['Khoảng trong viền / ngoài viền', 'padding / margin'],
  chi_in: true,
});

BAI('js-2', 'JavaScript: cú pháp nền tảng', [], () => [], {
  chi_in: true,
  buoc: [],
  ghi: `
- **Hàm**: \`function tong(a, b) { return a + b; }\`, gọi bằng \`tong(2, 3)\`.
- **So sánh**: \`==\` tự đổi kiểu rồi mới so, \`===\` so cả kiểu. Nên \`5 == "5"\` là true, còn \`5 === "5"\` là false.
- **Mảng**: \`["cam", "xoài"]\`, phần tử đầu có chỉ số 0. JavaScript phân biệt chữ hoa, chữ thường.
- **Đổi nội dung trang**: tìm phần tử bằng \`document.getElementById("tb")\`, rồi gán vào \`innerHTML\`.
- **Sự kiện**: \`onclick\` khi bấm, \`onchange\` khi đổi giá trị, \`onload\` khi tải xong.
- **jQuery** viết ngắn hơn: \`$("p").hide()\` chọn mọi thẻ p rồi ẩn đi. Dấu \`$\` là tên viết tắt của jQuery.
`,
});

CAU('ham', {
  de: 'Which line declares a function in JavaScript?',
  dich: 'Dòng nào khai báo một hàm trong JavaScript?',
  chon: ['def tong() { }', 'void tong() { }', 'function = tong() { }', 'function tong() { }'],
  dung: 'D',
  vi_sao: [
    'def là cách viết của Python.',
    'void là kiểu trả về trong Java. JavaScript không ghi kiểu.',
    'Thừa dấu bằng, sai cú pháp.',
    'Từ khoá function, tên hàm, ngoặc tròn, rồi ngoặc nhọn.',
  ],
  nho: 'JavaScript khai báo hàm bằng từ khoá function.',
  tra: ['Khai báo hàm', '`function ten() { }`'],
  chi_in: true,
});

CAU('ba-bang', {
  de: 'What is the result of 5 === "5" in JavaScript?',
  dich: 'Trong JavaScript, 5 === "5" cho kết quả gì?',
  chon: ['true', 'false', '"5"', 'An error'],
  dung: 'B',
  vi_sao: [
    'Chỉ đúng khi viết hai dấu bằng, vì == tự đổi kiểu rồi mới so.',
    'Ba dấu bằng so cả kiểu. Một bên là số, một bên là chuỗi.',
    'Phép so sánh chỉ trả về true hoặc false.',
    'So sánh hai giá trị khác kiểu là hợp lệ, không báo lỗi.',
  ],
  nho: 'Hai dấu bằng so giá trị, ba dấu bằng so cả kiểu.',
  tra: ['`5 === "5"`', 'false, vì khác kiểu'],
  chi_in: true,
});

CAU('dom', {
  de: 'Which call finds the element that has id="tb"?',
  dich: 'Lời gọi nào tìm được phần tử có id là tb?',
  chon: ['document.getElementById("tb")', 'document.getElement("tb")', 'document.find("#tb")', '#tb'],
  dung: 'A',
  vi_sao: [
    'Trả về phần tử đó, rồi đổi nội dung bằng innerHTML.',
    'Không có hàm tên này. Thiếu chữ ById.',
    'document không có hàm find.',
    'Đây là bộ chọn của CSS, không phải câu lệnh JavaScript.',
  ],
  nho: 'getElementById để tìm, innerHTML để đổi nội dung.',
  tra: ['Tìm phần tử theo id', '`getElementById("ten")`'],
  chi_in: true,
});

CAU('onclick', {
  de: 'Which handler runs when the user clicks a button?',
  dich: 'Thuộc tính sự kiện nào chạy khi người dùng bấm vào nút?',
  chon: ['onload', 'onmouseover', 'onclick', 'onchange'],
  dung: 'C',
  vi_sao: [
    'Chạy khi trang hoặc ảnh tải xong.',
    'Chạy khi rê chuột lên trên, chưa bấm.',
    'Chạy khi bấm chuột vào phần tử.',
    'Chạy khi giá trị của ô nhập thay đổi.',
  ],
  nho: 'Bấm là onclick, đổi giá trị là onchange, tải xong là onload.',
  tra: ['Sự kiện bấm nút', '`onclick`'],
  chi_in: true,
});
