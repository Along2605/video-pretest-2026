/* SỔ TAY: mỗi hàm vẽ trong bang/ve.js được dùng một lần, hình bên trái, dòng lệnh vẽ ra nó bên phải.
   Xem nhanh:     python3 dung.py so_tay --xem
   Xem chuyển động: python3 dung.py so_tay --nhap   (chưa có giọng, thời gian ước lượng) */

VIDEO({ ten: 'Sổ tay hình vẽ', phu: 'Sổ tay hình vẽ' });

/* vẽ hình từ một dòng lệnh, rồi ghi chính dòng lệnh đó bên cạnh, nên chữ và hình luôn khớp nhau */
const vd = (buoc, y, lenh) =>
  at(buoc, eval(lenh), {}) + at(buoc, t(300, y, lenh.replace(/ (\{)/, '\n  $1'), { f: 'mono', z: 17 }), { f: 'mo' });

BAI(
  'chu-va-khung',
  'Chữ, hộp, mũi tên, dấu',
  [
    'Đây là những hình cơ bản. |Chữ thường và chữ viết tay. |Hộp có chữ, tự xuống dòng và tự co cho vừa.',
    'Mũi tên thẳng có nhãn. |Mũi tên cong, nét đứt, đầu rỗng. |Đoạn thẳng, nét đứt.',
    'Cuối cùng là vòng khoanh, dấu đúng và dấu sai.',
  ],
  () => [
    vd(0.1, 108, "t(40, 114, 'Chữ viết tay', { z: 30, f: 'tay', c: 'y' })"),
    vd(0.2, 166, "b(40, 142, 220, 70, 'Hộp chữ', { c: 'b', sub: 'dòng nhỏ bên dưới' })"),
    vd(1, 246, "a(40, 262, 260, 262, { l: 'có nhãn', c: 'g' })"),
    vd(1.1, 306, "a(40, 326, 260, 326, { k: -0.12, n: 1, h: 'o', c: 'o' })"),
    vd(1.2, 376, "ln(40, 372, 260, 372, 'p', 1)"),
    vd(2, 424, 'vong(94, 436, 54, 26) + dung(188, 436) + sai(244, 436)'),
    vd(2, 484, "khung(40, 474, 220, 44, 'y', 0.2)"),
  ],
);

BAI(
  'hinh-co-san',
  'Hình có sẵn: h(tên, x, y, cỡ, màu)',
  [
    'Có 35 hình nét phấn, gọi bằng tên. |Muốn thêm hình riêng cho bài, em khai báo thêm một dòng ngay trong file nội dung.',
  ],
  () => [
    ...Object.keys(HINH).map((ten, i) => {
      const x = 34 + (i % 9) * 101,
        y = 92 + Math.floor(i / 9) * 96;
      return (
        h(ten, x + 14, y, 54, ['w', 'y', 'b', 'g', 'o', 'p'][i % 6]) +
        t(x + 41, y + 76, ten, { a: 'middle', f: 'mono', z: 16, c: 'd' })
      );
    }),
    at(
      0.1,
      t(40, 508, 'HINH.sao = \'<path d="M30 6L37 24H55L41 35L46 54L30 43L14 54L19 35L5 24H23Z"/>\';', {
        f: 'mono',
        z: 15,
        c: 'g',
      }),
    ),
  ],
);

BAI(
  'chuyen-dong',
  'Cách hình xuất hiện và di chuyển',
  [
    'Mặc định, nét được vẽ dần, chữ được viết dần. |Pop là phóng ra. |Roi là rơi xuống. |Truot là trượt từ trái sang. |Mo là rõ dần.',
    'Hàm di cho một gói tin chạy theo đường.',
    'Hàm mv dời cả nhóm hình sang chỗ khác.',
  ],
  () => [
    ...[
      [0, '', 'w'],
      [0.1, 'pop', 'y'],
      [0.2, 'roi', 'b'],
      [0.3, 'truot', 'g'],
      [0.4, 'mo', 'o'],
    ].map(([k, f, c], i) =>
      at(k, b(40 + i * 178, 96, 164, 74, f ? `f: '${f}'` : 'mặc định', { f: 'mono', c, z: 21 }), { f }),
    ),
    t(40, 206, "at(0.1, b(218, 96, 164, 74, 'Hộp', { c: 'y' }), { f: 'pop' })", { f: 'mono', z: 16.5 }),
    at(1, h('may', 40, 244, 76) + h('chu', 844, 238, 80, 'y') + ln(130, 278, 830, 278, 'd', 1)),
    at(1, di('M130 278L830 278', { s: 'request', c: 'b', t: 3 }) + di('M830 300L130 300', { n: 3, c: 'g', t: 3 })),
    at(1, t(40, 356, "di('M130 278L830 278', { s: 'request', c: 'b', t: 3 })", { f: 'mono', z: 16.5 })),
    at(1, mv({ 2: [560, 0] }, b(40, 392, 200, 66, 'dời đi', { c: 'p', z: 22 }))),
    at(2, t(40, 494, "mv({ 2: [560, 0] }, b(40, 392, 200, 66, 'dời đi', { c: 'p' }))", { f: 'mono', z: 16.5 })),
  ],
);

BAI(
  'khoi-code',
  'Khối code, tô sáng theo lời',
  [
    'Khối code tự tô màu từ khoá. |Dòng nào thầy đang nói tới thì sáng lên, |nói sang dòng khác thì dòng cũ tắt đi.',
    'Cách khai báo là một bảng: bước nào sáng những dòng nào.',
  ],
  () => [
    code(40, 92, 430, 'int tong = 0;\nfor (int i = 1; i <= 3; i++) {\n    tong += i;\n}\nSystem.out.println(tong);', {
      z: 19,
      hl: { 0: [1], 0.1: [2, 3], 0.2: [5] },
    }),
    at(0.2, b(520, 116, 400, 110, '6', { c: 'g', z: 52, f: 'tay', sub: 'kết quả in ra', sz: 20 }), { f: 'pop' }),
    at(
      1,
      t(
        40,
        336,
        "code(40, 92, 430, 'int tong = 0;\\nfor (...) {\\n ...', {\n  z: 19,\n  hl: { 0: [1], 0.1: [2, 3], 0.2: [5] },\n})",
        { f: 'mono', z: 20 },
      ),
    ),
  ],
);

/* câu hỏi có code: code nằm bên trái, dòng liên quan sáng lên khi chữa */
CAU('doc-code', {
  de: 'What does this code print?',
  dich: 'Đoạn code in ra gì?',
  ma: 'int x = 7;\nint y = x / 2;\nSystem.out.println(y * 2);',
  chon: ['7', '6', '7.0', 'Compile-time error'],
  dung: 'B',
  vi_sao: [
    'Chia hai số nguyên thì phần lẻ mất luôn, không lấy lại được.',
    '7 / 2 còn 3, rồi 3 * 2 = 6.',
    'y là int nên không in ra số thực.',
    'int chia int vẫn là int, gán được cho y.',
  ],
  nho: 'int chia int thì bỏ phần lẻ.',
  sang: { dung: [2, 3], A: [2], C: [3], D: [2] },
  loi: { dung: 'Câu B đúng. 7 chia 2 còn 3, rồi 3 nhân 2 bằng 6.' },
});

/* câu nhiều đáp án đúng, có khung lưu ý */
CAU('nhieu-dap-an', {
  de: 'Which TWO of these are NoSQL databases?',
  dich: 'Hai cái nào là cơ sở dữ liệu NoSQL?',
  chon: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
  dung: 'AD',
  vi_sao: [
    'Lưu dạng tài liệu JSON.',
    'Lưu dạng bảng, dùng SQL.',
    'Lưu dạng bảng, dùng SQL.',
    'Lưu dạng khoá và giá trị.',
  ],
  nho: 'MySQL, PostgreSQL có chữ SQL trong tên thì là SQL.',
  luuy: 'Câu nhiều đáp án phải chọn đủ và đúng hết mới có điểm.',
  loi: { sai: [['BC', 'Câu B và câu C lưu dạng bảng, dùng SQL.']] },
});
