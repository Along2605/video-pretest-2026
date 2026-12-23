PHAN(
  'java',
  'Java nền tảng',
  'Phần một, Java nền tảng. |Phần này rèn kỹ năng đọc code và đoán kết quả, |xoay quanh biến, toán tử, vòng lặp, mảng, ngoại lệ và stream.',
);

BAI(
  'bien',
  'Biến: khai báo, gán giá trị, rồi mới dùng',
  [
    'Một biến trong Java giống như một cái hộp có nhãn. |Muốn dùng hộp, em phải đi đúng ba bước.',
    'Bước một, khai báo: nói cho Java biết hộp tên gì, chứa kiểu gì. |Ví dụ, [[int diem|int điểm]]. Lúc này hộp mới có nhãn, bên trong chưa có gì.',
    'Bước hai, khởi tạo: bỏ giá trị vào hộp. |Bước ba, lúc này mới được lấy ra dùng. |Nếu đảo thứ tự, trình biên dịch báo lỗi ngay, chương trình không chạy được.',
    'Điểm hay bị bẫy: biến cục bộ, tức là biến nằm trong phương thức, không có giá trị mặc định. |Còn thuộc tính của lớp thì có: kiểu int mặc định bằng 0, kiểu boolean là false, kiểu đối tượng là null.',
    'Về cách đặt tên: tên biến được bắt đầu bằng chữ cái, dấu gạch dưới, hoặc dấu đô la. |Chữ số chỉ được đứng từ vị trí thứ hai. |Không có khoảng trắng, không có dấu thăng, dấu chấm, dấu trừ, |và không trùng từ khoá như class hay int.',
  ],
  () => [
    at(
      0,
      h('hop', 395, 130, 170, 'w') +
        khung(405, 232, 150, 46, 'y', 0.92) +
        t(480, 263, 'diem', { a: 'middle', z: 24, c: '#2b2415', w: 700, f: 'mono' }) +
        t(480, 365, 'biến = cái hộp có nhãn', { a: 'middle', z: 26, c: 'd' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      t(170, 112, '1. Khai báo', { a: 'middle', z: 22, c: 'y', w: 700 }) +
        a(268, 105, 372, 105, { c: 'd' }) +
        t(480, 112, '2. Khởi tạo', { a: 'middle', z: 22, c: 'g', w: 700 }) +
        a(588, 105, 692, 105, { c: 'd' }) +
        t(790, 112, '3. Dùng', { a: 'middle', z: 22, c: 'b', w: 700 }),
      { o: 4 },
    ),
    at(1, h('xo', 110, 150, 120, 'w'), { o: 4 }),
    at(
      1.1,
      khung(120, 196, 100, 36, 'y', 0.92) +
        t(170, 221, 'diem', { a: 'middle', z: 19, c: '#2b2415', w: 700, f: 'mono' }) +
        t(170, 315, 'int diem;', { a: 'middle', f: 'mono', z: 22 }),
      { o: 4 },
    ),
    at(
      2,
      h('xo', 420, 150, 120, 'w') +
        khung(430, 196, 100, 36, 'y', 0.92) +
        t(480, 221, 'diem', { a: 'middle', z: 19, c: '#2b2415', w: 700, f: 'mono' }) +
        t(480, 315, 'diem = 8;', { a: 'middle', f: 'mono', z: 22 }),
      { o: 4 },
    ),
    at(2, t(480, 172, '8', { a: 'middle', z: 32, w: 700, c: 'g' }), { o: 4, f: 'roi', d: 0.7 }),
    at(
      2.1,
      a(552, 210, 676, 210, { c: 'b' }) +
        b(684, 170, 212, 80, 'x = diem + 1;', { c: 'b', f: 'mono', z: 20 }) +
        t(790, 315, 'đọc giá trị ra', { a: 'middle', z: 20 }),
      { o: 4 },
    ),
    at(
      2.2,
      khung(140, 365, 680, 130, 'p') +
        t(170, 408, 'diem = 8;', { f: 'mono', z: 22 }) +
        t(170, 442, 'int diem;', { f: 'mono', z: 22 }) +
        a(420, 416, 480, 416, { c: 'p' }) +
        t(500, 410, 'error: cannot find symbol', { f: 'mono', z: 20, c: 'p' }) +
        t(500, 442, 'dùng trước khi khai báo', { z: 19 }),
      { o: 3 },
    ),
    at(
      3,
      khung(60, 355, 405, 150, 'p') +
        t(84, 394, 'Biến cục bộ', { w: 700, c: 'p', z: 24 }) +
        t(84, 426, 'nằm trong phương thức', { z: 18, c: 'd' }) +
        t(84, 466, 'không có giá trị mặc định', { z: 21 }),
      { o: 4 },
    ),
    at(
      3.1,
      khung(495, 355, 405, 150, 'g') +
        t(519, 394, 'Thuộc tính của lớp', { w: 700, c: 'g', z: 24 }) +
        t(519, 432, 'int = 0', { z: 20, f: 'mono' }) +
        t(519, 462, 'boolean = false', { z: 20, f: 'mono' }) +
        t(740, 432, 'đối tượng = null', { z: 18 }),
      { o: 4 },
    ),
    at(
      4,
      t(110, 150, 'Hợp lệ', { c: 'g', z: 32, f: 'tay', w: 700 }) +
        ['_id', '$price', 'studentName']
          .map((s, i) => dung(124, 212 + i * 64) + t(160, 221 + i * 64, s, { f: 'mono', z: 28 }))
          .join(''),
    ),
    at(
      4.1,
      dung(124, 404) +
        t(160, 413, 'id2', { f: 'mono', z: 28 }) +
        t(530, 150, 'Không hợp lệ', { c: 'p', z: 32, f: 'tay', w: 700 }) +
        sai(544, 212, 10) +
        t(580, 221, '2id', { f: 'mono', z: 28 }) +
        t(730, 220, 'số đứng đầu', { c: 'd' }),
    ),
    at(
      4.2,
      [
        ['#id', 'dấu thăng'],
        ['id.', 'dấu chấm'],
        ['-id', 'dấu trừ'],
      ]
        .map(
          ([s, l], i) =>
            sai(544, 276 + i * 60, 10) +
            t(580, 285 + i * 60, s, { f: 'mono', z: 28 }) +
            t(730, 284 + i * 60, l, { c: 'd' }),
        )
        .join(''),
    ),
    at(4.3, sai(544, 456, 10) + t(580, 465, 'class', { f: 'mono', z: 28 }) + t(730, 464, 'từ khoá', { c: 'd' })),
  ],
  {
    ngan: 'Khai báo biến',
    buoc: [3.1],
    ghi: `
Một biến giống cái hộp có nhãn. Muốn dùng phải đi đúng ba bước: **khai báo** (\`int diem;\`), **gán giá trị** (\`diem = 8;\`), rồi mới **đọc ra**. Dùng trước khi khai báo là lỗi biên dịch \`cannot find symbol\`.
- **Biến cục bộ** (nằm trong phương thức) không có giá trị mặc định. Đọc khi chưa gán là lỗi biên dịch.
- **Thuộc tính của lớp** thì có: số là 0, \`boolean\` là \`false\`, đối tượng là \`null\`.
- **Đặt tên**: ký tự đầu là chữ cái, \`_\` hoặc \`$\`. Chữ số chỉ được từ vị trí thứ hai. Không có khoảng trắng, \`#\`, \`.\`, \`-\`, và không trùng từ khoá như \`class\`, \`int\`.
`,
  },
);

BAI(
  'toan-tu',
  'Toán tử: gán kết hợp, điều kiện, ba ngôi',
  [
    'Nhóm toán tử này chương trình nào cũng có. |Đầu tiên là gán kết hợp. Dòng lệnh [[b *= a + 2|b nhân bằng a cộng 2]] nghĩa là lấy b nhân với toàn bộ vế phải.',
    'Em tưởng tượng Java tự thêm một cặp ngoặc quanh vế phải. |Với a bằng 3, b bằng 4, ta có 4 nhân 5, bằng 20. |Nhiều bạn lấy 4 nhân 3 rồi cộng 2, là dính bẫy.',
    'Tiếp theo, toán tử và, viết là hai dấu và. Nó chỉ đúng khi cả hai vế cùng đúng. |Em nhìn trục số: x nhỏ hơn 20 nằm bên trái, |x lớn hơn 80 nằm bên phải. |Không có số nào ở cả hai nơi, nên điều kiện luôn sai.',
    'Nếu thay bằng toán tử hoặc, thì chỉ cần một vế đúng. |Lúc đó số 5 hay số 90 đều thoả. |Nhớ thêm: với toán tử và, vế trái sai là Java bỏ qua, không tính vế phải nữa. Đó gọi là đoản mạch, short circuit.',
    'Cuối cùng là toán tử ba ngôi: điều kiện, dấu hỏi, giá trị khi đúng, dấu hai chấm, giá trị khi sai. |Khi lồng nhau, em đọc như if, else if, else. |Ví dụ này: x dương thì trả về 1. |Bằng 0 thì trả về 0. |Còn âm thì trả về trừ 1.',
  ],
  () => [
    at(
      0,
      b(90, 180, 230, 110, '*=  +=', { f: 'mono', z: 34, c: 'y', sub: 'gán kết hợp', sz: 19 }) +
        b(365, 180, 230, 110, '&&  ||', { f: 'mono', z: 34, c: 'b', sub: 'và, hoặc', sz: 19 }) +
        b(640, 180, 230, 110, '? :', { f: 'mono', z: 34, c: 'g', sub: 'ba ngôi', sz: 19 }),
      { o: 0.1 },
    ),
    at(
      0.1,
      t(480, 165, 'b *= a + 2;', { a: 'middle', f: 'mono', z: 48 }) +
        t(480, 215, 'a = 3, b = 4', { a: 'middle', c: 'd', z: 24, f: 'mono' }),
      { o: 2 },
    ),
    at(
      1,
      t(480, 310, 'b = b * (a + 2)', { a: 'middle', f: 'mono', z: 40, c: 'y' }) +
        at(1, vong(573, 297, 97, 33, 'p'), { d: 0.9 }),
      { o: 2 },
    ),
    at(1.1, t(480, 385, '4 * 5 = 20', { a: 'middle', f: 'mono', z: 42, c: 'g', w: 700 }), { o: 2 }),
    at(
      1.2,
      t(480, 460, '4 * 3 + 2 = 14', { a: 'middle', f: 'mono', z: 26, c: 'p' }) +
        at(1.2, ln(362, 452, 598, 452, 'p', 0, 4) + t(480, 498, 'quên cặp ngoặc', { a: 'middle', z: 18, c: 'p' }), {
          d: 0.8,
        }),
      { o: 2 },
    ),
    at(2, t(480, 140, 'x < 20 && x > 80', { a: 'middle', f: 'mono', z: 38 }), { o: 3 }),
    at(
      2.1,
      ln(80, 310, 880, 310, 'w') +
        [0, 20, 80, 90]
          .map(
            (n, i) =>
              ln([160, 300, 640, 760][i], 299, [160, 300, 640, 760][i], 321, 'w') +
              t([160, 300, 640, 760][i], 352, n, { a: 'middle', z: 22 }),
          )
          .join('') +
        ln(80, 268, 296, 268, 'b', 0, 9) +
        t(180, 242, 'x < 20', { a: 'middle', c: 'b', f: 'mono', z: 24 }),
      { o: 4 },
    ),
    at(2.2, ln(644, 268, 880, 268, 'p', 0, 9) + t(770, 242, 'x > 80', { a: 'middle', c: 'p', f: 'mono', z: 24 }), {
      o: 4,
    }),
    at(2.3, t(480, 435, 'Không giao nhau: luôn sai', { a: 'middle', z: 30, c: 'y', w: 700 }), { o: 3 }),
    at(3, t(480, 140, 'x < 20 || x > 80', { a: 'middle', f: 'mono', z: 38, c: 'g' }), { o: 4 }),
    at(
      3.1,
      vong(230, 310, 30, 26, 'g') +
        t(230, 392, '5', { a: 'middle', z: 26, c: 'g', w: 700 }) +
        vong(760, 310, 30, 26, 'g') +
        t(760, 392, '90', { a: 'middle', z: 26, c: 'g', w: 700 }),
      { o: 4 },
    ),
    at(
      3.2,
      khung(170, 410, 620, 95, 'o') +
        t(480, 448, 'false && (không tính nữa)', { a: 'middle', f: 'mono', z: 24, c: 'o' }) +
        t(480, 484, 'đoản mạch (short circuit)', { a: 'middle', z: 19 }),
      { o: 4 },
    ),
    at(4, t(480, 140, 'điều kiện ? khi đúng : khi sai', { a: 'middle', z: 30, f: 'mono', c: 'y' }), { o: 4.1 }),
    at(
      4.1,
      t(480, 130, '(x > 0) ? 1 : ((x == 0) ? 0 : -1)', { a: 'middle', f: 'mono', z: 28 }) +
        b(380, 172, 200, 62, 'x > 0 ?', { f: 'mono', c: 'y', z: 24 }),
    ),
    at(4.2, a(380, 215, 252, 290, { l: 'đúng', lx: -30, lz: 18 }) + b(130, 294, 160, 72, '1', { c: 'g', z: 34 })),
    at(
      4.3,
      a(580, 215, 690, 280, { l: 'sai', lx: 30, lz: 18 }) +
        b(600, 284, 200, 62, 'x == 0 ?', { f: 'mono', c: 'y', z: 22 }) +
        a(640, 350, 560, 424, { l: 'đúng', lx: -34, lz: 18 }) +
        b(460, 428, 160, 72, '0', { c: 'g', z: 34 }),
    ),
    at(4.4, a(760, 350, 840, 424, { l: 'sai', lx: 30, lz: 18 }) + b(770, 428, 150, 72, '-1', { c: 'g', z: 34 })),
  ],
  {
    ngan: 'Toán tử và ba ngôi',
    buoc: [4.4],
    ghi: `
- \`b *= a + 2\` nghĩa là \`b = b * (a + 2)\`. Java tính trọn vế phải trước. Với a = 3, b = 4 thì b = 4 * 5 = **20**. Ra 14 là do quên cặp ngoặc.
- \`&&\` chỉ đúng khi cả hai vế đúng, \`||\` chỉ cần một vế đúng. Gặp điều kiện kép thì vẽ trục số: không số nào vừa nhỏ hơn 20 vừa lớn hơn 80, nên \`x < 20 && x > 80\` luôn sai.
- **Đoản mạch** (short circuit): với \`&&\`, vế trái sai thì Java không tính vế phải nữa.
- **Ba ngôi**: \`điều kiện ? khi đúng : khi sai\`. Khi lồng nhau, đọc như if, else if, else.
`,
  },
);

BAI(
  'vong-lap',
  'Chạy tay một vòng lặp for',
  [
    'Gặp vòng lặp, đừng nhẩm trong đầu. Em kẻ bảng, mỗi lượt một dòng. |Vòng for chạy theo thứ tự: khởi tạo một lần, |kiểm tra điều kiện, |chạy thân, |tăng biến, rồi quay lại kiểm tra.',
    'Lượt một: i bằng 0, 0 nhỏ hơn 8, đúng. |Sum bằng 0 cộng 0, bằng 0.',
    'Lượt hai: i tăng 2 thành 2, vẫn nhỏ hơn 8. |Sum bằng 0 cộng 2, bằng 2.',
    'Lượt ba: i bằng 4. |Sum bằng 2 cộng 4, bằng 6. |Bạn nào dừng ở đây sẽ ra nhầm số 6.',
    'Lượt bốn: i bằng 6, vẫn nhỏ hơn 8. |Sum bằng 6 cộng 6, bằng 12.',
    'Tiếp theo i tăng thành 8. Số 8 không nhỏ hơn 8, nên vòng lặp dừng. |Kết quả là 12, qua bốn lượt.',
    'Một chi tiết nữa. Trong for, ba phần cách nhau bằng hai dấu chấm phẩy. |Thừa một dấu chấm phẩy là lỗi cú pháp ngay. |Muốn khởi tạo hai biến, em ngăn chúng bằng dấu phẩy.',
  ],
  () => [
    code(40, 86, 470, 'int sum = 0;\nfor (int i = 0; i < 8; i += 2)\n    sum += i;', {
      z: 20,
      hl: { 0.1: [2], 1: [2], 1.1: [3], 2: [2], 2.1: [3], 3: [2], 3.1: [3], 4: [2], 4.1: [3], 5: [2] },
    }),
    at(
      0,
      ln(560, 140, 912, 140, 'w') +
        t(600, 122, 'i', { a: 'middle', f: 'mono', z: 24 }) +
        t(720, 122, 'i < 8 ?', { a: 'middle', f: 'mono', z: 19 }) +
        t(852, 122, 'sum', { a: 'middle', f: 'mono', z: 24 }),
    ),
    at(0.1, b(50, 250, 140, 58, 'Khởi tạo', { c: 'b', z: 18 }), { o: 6 }),
    at(
      0.2,
      a(194, 279, 224, 279) +
        b(228, 250, 140, 58, 'Kiểm tra', { c: 'y', z: 18 }) +
        a(372, 279, 412, 279, { l: 'sai', lz: 16 }) +
        b(416, 250, 96, 58, 'Dừng', { c: 'p', z: 18 }),
      { o: 6 },
    ),
    at(
      0.3,
      a(298, 312, 298, 366, { l: 'đúng', lx: 32, ly: 14, lz: 16 }) +
        b(228, 370, 140, 58, 'Chạy thân', { c: 'g', z: 18 }),
      { o: 6 },
    ),
    at(0.4, a(224, 399, 154, 399) + b(50, 370, 100, 58, 'Tăng i', { c: 'o', z: 18 }) + a(110, 366, 224, 300), { o: 6 }),
    ...[1, 2, 3, 4].map((k) =>
      at(
        k,
        di(k == 1 ? 'M120 279L298 279L298 399' : 'M298 399L100 399L110 366L224 300L298 279L298 399', {
          t: k == 1 ? 2.4 : 3.6,
          c: 'y',
          r: 9,
        }),
        { o: k + 1 },
      ),
    ),
    at(5, di('M298 399L100 399L110 366L224 300L298 279L464 279', { t: 3, c: 'p', r: 9, tay: 1 }), { o: 6 }),
    ...[
      [0, 0],
      [2, 2],
      [4, 6],
      [6, 12],
    ].map(([i, s], n) =>
      at(
        n + 1,
        t(600, 190 + n * 54, i, { a: 'middle', z: 28, c: 'y', w: 700 }) +
          t(720, 188 + n * 54, 'đúng', { a: 'middle', c: 'g', z: 20 }),
      ),
    ),
    ...[
      [0, 0],
      [2, 2],
      [4, 6],
      [6, 12],
    ].map(([i, s], n) => at(n + 1 + 0.1, t(852, 190 + n * 54, s, { a: 'middle', z: 28, w: 700 }), { f: 'pop' })),
    at(3.2, vong(852, 288, 42, 26, 'p') + t(766, 330, 'dừng sớm: 6', { z: 16, c: 'p' }), { o: 4 }),
    at(
      5,
      t(600, 406, '8', { a: 'middle', z: 28, c: 'y', w: 700 }) + t(720, 404, 'sai', { a: 'middle', c: 'p', z: 20 }),
    ),
    at(5.1, vong(852, 342, 46, 28, 'g') + t(740, 475, 'sum = 12', { a: 'middle', z: 44, c: 'g', w: 700, f: 'tay' })),
    at(
      6,
      code(
        40,
        262,
        500,
        'for (int i = 0, sum = 0; i < 8; i += 2)\n//            ^            ^       ^\n//          khởi tạo   điều kiện  bước',
        { z: 16.5 },
      ),
    ),
    at(
      6.1,
      code(40, 372, 500, 'for (int i = 0; sum = 0; i < 8; ...)\n// ba dấu ; : lỗi cú pháp', { z: 16.5 }) +
        sai(516, 388, 11),
    ),
    at(6.2, t(290, 488, 'hai biến ngăn nhau bằng dấu phẩy', { a: 'middle', z: 21, c: 'g', w: 700 })),
  ],
  {
    ngan: 'Vòng lặp for',
    buoc: [5.1],
    ghi: `
Vòng for chạy theo thứ tự: khởi tạo (một lần), kiểm tra điều kiện, chạy thân, tăng biến, rồi quay lại kiểm tra. Gặp bài hỏi kết quả, kẻ bảng mỗi lượt một dòng thay vì nhẩm. Trong hình, i lần lượt là 0, 2, 4, 6 nên sum = **12**. Dừng sớm ở i = 4 sẽ ra nhầm 6.

Ba phần của for cách nhau bằng đúng hai dấu chấm phẩy. Muốn khởi tạo hai biến thì ngăn chúng bằng dấu phẩy.
`,
  },
);

BAI(
  'chi-so',
  'Mảng và ArrayList: chỉ số bắt đầu từ 0',
  [
    'ArrayList là một dãy ô nối nhau. |Ô đầu tiên có chỉ số 0, không phải 1.',
    'Thêm chuỗi thứ nhất thì nó vào ô số 0. |Thêm chuỗi thứ hai thì nó vào ô số 1.',
    'Lúc này size bằng 2, vì có hai phần tử. |Nhưng chỉ số cuối cùng chỉ là 1. Công thức: chỉ số cuối bằng size trừ 1.',
    'Nếu gọi get với đúng giá trị size, tức là get 2, ta đang thò tay vào ô không tồn tại. |Java ném ra [[IndexOutOfBoundsException|Index Out Of Bounds Exception]], một ngoại lệ lúc chạy.',
    'Em phân biệt giúp thầy: mảng thường thì độ dài lấy bằng length, không có ngoặc. |ArrayList thì dùng size, có ngoặc. |Còn [[NullPointerException|Null Pointer Exception]] là khi biến đang null, mà em gọi phương thức trên nó.',
  ],
  () => [
    at(0, [0, 1].map((i) => khung(110 + i * 196, 290, 184, 100, 'w', 0.06)).join('')),
    at(
      0.1,
      [0, 1].map((i) => t(202 + i * 196, 432, i, { a: 'middle', f: 'mono', z: 30, c: 'd' })).join('') +
        at(0.1, vong(202, 421, 30, 24, 'y'), { d: 0.6, o: 1 }),
    ),
    at(
      1,
      code(40, 90, 430, 'ds.add("cam");\nds.add("mít");\nds.get(ds.size());', {
        z: 20,
        hl: { 1: [1], 1.1: [2], 3: [3] },
      }),
    ),
    at(1, t(202, 352, '"cam"', { a: 'middle', f: 'mono', z: 32, c: 'g' }), { f: 'roi', d: 0.5 }),
    at(1.1, t(398, 352, '"mít"', { a: 'middle', f: 'mono', z: 32, c: 'g' }), { f: 'roi' }),
    at(
      2,
      ln(110, 462, 490, 462, 'y') +
        ln(110, 452, 110, 472, 'y') +
        ln(490, 452, 490, 472, 'y') +
        t(300, 500, 'size() = 2', { a: 'middle', c: 'y', f: 'mono', z: 26 }),
    ),
    at(
      2.1,
      vong(398, 421, 34, 26, 'y') +
        khung(530, 110, 380, 86, 'y') +
        t(720, 147, 'chỉ số cuối = size - 1', { a: 'middle', c: 'y', z: 23, w: 700 }) +
        t(720, 179, '2 - 1 = 1', { a: 'middle', z: 20, f: 'mono' }),
      { o: 4 },
    ),
    at(
      3,
      `<path d="M502 290H686V390H502Z" class="dut" fill="none" stroke="${MAU.p}" stroke-width="2.6" stroke-dasharray="9 8"/>` +
        t(594, 432, '2', { a: 'middle', f: 'mono', z: 30, c: 'p' }) +
        at(3, h('tay', 564, 300, 64, 'p'), { d: 0.7, o: 3.1 }),
    ),
    at(
      3.1,
      sai(594, 340, 28) +
        t(712, 330, 'IndexOutOf', { c: 'p', z: 23, w: 700 }) +
        t(712, 360, 'BoundsException', { c: 'p', z: 23, w: 700 }),
    ),
    at(
      4,
      khung(505, 86, 410, 54, 'b') +
        t(525, 121, 'mảng:', { z: 20, c: 'b' }) +
        t(660, 121, 'a.length', { f: 'mono', z: 21 }),
    ),
    at(
      4.1,
      khung(505, 152, 410, 54, 'g') +
        t(525, 187, 'ArrayList:', { z: 20, c: 'g' }) +
        t(660, 187, 'ds.size()', { f: 'mono', z: 21 }),
    ),
    at(
      4.2,
      khung(505, 218, 410, 54, 'p') +
        t(525, 253, 'biến null:', { z: 20, c: 'p' }) +
        t(660, 253, 'NullPointer...', { f: 'mono', z: 21, c: 'p' }),
    ),
  ],
  {
    ngan: 'Mảng, ArrayList',
    buoc: [4.2],
    ghi: `
- Phần tử đầu có chỉ số **0**, phần tử cuối có chỉ số \`size() - 1\`.
- Danh sách có 2 phần tử mà gọi \`get(2)\` là lấy ô không tồn tại: Java ném \`IndexOutOfBoundsException\` lúc chạy.
- Mảng dùng \`a.length\` (không ngoặc), ArrayList dùng \`ds.size()\` (có ngoặc).
- \`NullPointerException\` là chuyện khác: biến đang là \`null\` mà gọi phương thức trên nó.
`,
  },
);

BAI(
  'ngoai-le',
  'Ngoại lệ: try, catch, finally chạy thế nào',
  [
    'Trong Java, mọi thứ ném được đều thuộc họ Throwable, gồm hai nhánh. |Error là lỗi nặng của máy ảo. |Exception là lỗi mình xử lý được.',
    'Runtime Exception và các con của nó gọi là unchecked, trình biên dịch không bắt em xử lý. Ví dụ: null, vượt chỉ số, chia cho 0. |Các Exception còn lại là checked, bắt buộc phải try catch, hoặc khai báo throws, như lỗi đọc file, lỗi cơ sở dữ liệu.',
    'Khi có throw, Java bỏ phần còn lại của try, |rồi dò các khối catch từ trên xuống. Khối đầu tiên khớp kiểu sẽ được chạy. |Khớp nghĩa là đúng lớp đó, hoặc là lớp cha của nó.',
    'Ở ví dụ này, ngoại lệ ném ra là [[LoiHetGio|lỗi hết giờ]], là con của [[LoiMang|lỗi mạng]]. |Khối catch đầu bắt đúng lớp cha, nên khớp luôn, và in ra: mất mạng.',
    'Chỉ một khối catch được chạy, các khối sau bị bỏ qua. |Cuối cùng, finally luôn chạy, dù có lỗi hay không, nên in thêm: đã đóng.',
    'Vì dò từ trên xuống, em phải đặt lớp con trước, lớp cha sau. |Nếu để catch Exception lên đầu, các khối phía dưới không bao giờ tới lượt, và Java báo lỗi biên dịch.',
  ],
  () => [
    at(0, b(360, 95, 240, 64, 'Throwable', { z: 24 }), { o: 2 }),
    at(0.1, a(420, 163, 300, 206) + b(180, 212, 220, 64, 'Error', { c: 'p', z: 22, sub: 'lỗi nặng của máy ảo' }), {
      o: 2,
    }),
    at(0.2, a(540, 163, 660, 206) + b(560, 212, 220, 64, 'Exception', { c: 'y', z: 22, sub: 'xử lý được' }), { o: 2 }),
    at(
      1,
      a(620, 280, 510, 324) +
        b(360, 330, 250, 70, 'RuntimeException', { c: 'b', z: 21, sub: 'unchecked: không bắt buộc' }) +
        t(485, 436, 'null, vượt chỉ số,\nchia cho 0', { a: 'middle', z: 18, c: 'b' }),
      { o: 2 },
    ),
    at(
      1.1,
      a(720, 280, 780, 324) +
        b(660, 330, 250, 70, 'IOException...', { c: 'g', z: 21, sub: 'checked: bắt buộc xử lý' }) +
        t(785, 436, 'try catch,\nhoặc throws', { a: 'middle', z: 18, c: 'g' }),
      { o: 2 },
    ),
    at(
      2,
      code(
        36,
        86,
        440,
        'try {\n    throw new LoiHetGio();\n} catch (LoiMang e) {\n    print("mất mạng");\n} catch (Exception e) {\n    print("lỗi khác");\n} finally {\n    print("đã đóng");\n}',
        { z: 18, hl: { 2: [2], 2.1: [3, 5], 2.2: [3], 3: [2], 3.1: [3, 4], 4: [5, 6], 4.1: [7, 8], 5: [3, 5] } },
      ),
    ),
    at(2.1, `<g>${a(498, 170, 498, 240, { c: 'y' })}</g>`, { o: 3 }),
    at(
      2.2,
      b(590, 95, 270, 58, 'Exception', { z: 20 }) +
        a(725, 216, 725, 157, { h: 'o' }) +
        b(590, 220, 270, 58, 'LoiMang', { c: 'y', z: 20 }) +
        a(725, 341, 725, 282, { h: 'o' }) +
        b(590, 345, 270, 58, 'LoiHetGio', { c: 'p', z: 20 }),
    ),
    at(
      3,
      vong(725, 374, 160, 42, 'p') + di('M258 135L258 158L540 374L586 374', { c: 'p', s: 'ném ra', t: 3, tay: 1 }),
      { o: 3.1 },
    ),
    at(
      3.1,
      vong(725, 249, 160, 42, 'g') +
        t(725, 446, 'là con của lớp trong catch: khớp', { a: 'middle', c: 'g', z: 20, w: 700 }),
      { o: 5 },
    ),
    at(
      3.1,
      khung(36, 390, 440, 124, 'd', 0.05) +
        t(56, 418, 'màn hình', { z: 15, c: 'd' }) +
        t(56, 454, 'mất mạng', { f: 'mono', z: 26, c: 'g' }),
      { d: 0.5 },
    ),
    at(4, t(372, 250, 'bỏ qua', { c: 'p', z: 22, w: 700, f: 'tay' })),
    at(4.1, t(56, 494, 'đã đóng', { f: 'mono', z: 26, c: 'g' }), { f: 'pop' }),
    at(5, t(725, 450, 'Con trước, cha sau', { a: 'middle', z: 32, c: 'y', f: 'tay', w: 700 })),
    at(5.1, t(725, 492, 'để cha lên đầu: lỗi biên dịch', { a: 'middle', c: 'p', z: 20 })),
  ],
  {
    ngan: 'Ngoại lệ try catch',
    buoc: [1.1, 5.1],
    ghi: `
Mọi thứ ném được đều thuộc họ \`Throwable\`. \`Error\` là lỗi nặng của máy ảo. \`Exception\` là lỗi mình xử lý được, chia hai loại:
- **Unchecked** (\`RuntimeException\` và các lớp con): null, vượt chỉ số, chia cho 0. Trình biên dịch không bắt xử lý.
- **Checked** (còn lại, như \`IOException\`): bắt buộc \`try catch\` hoặc khai báo \`throws\`.

Khi có \`throw\`, phần còn lại của \`try\` bị bỏ. Java dò các \`catch\` từ trên xuống và chỉ chạy **khối đầu tiên khớp**, tức đúng lớp đó hoặc lớp cha của nó. \`finally\` luôn chạy, dù có lỗi hay không. Vì dò từ trên xuống nên phải đặt lớp con trước, lớp cha sau; đặt ngược lại là lỗi biên dịch.
`,
  },
);

CAU('catch', {
  de: 'What happens if catch (Exception e) is placed BEFORE catch (IOException e)?',
  dich: 'Nếu đặt khối bắt Exception trước khối bắt IOException thì sao?',
  chon: ['It runs normally', 'Compile-time error', 'IOException block runs first anyway', 'Runtime error'],
  dung: 'B',
  vi_sao: [
    'Java kiểm tra thứ tự này rất nghiêm, không cho qua.',
    'Khối Exception đã bắt hết mọi con của nó, khối IOException thành code chết. Java báo exception has already been caught.',
    'Thứ tự dò luôn từ trên xuống, không ưu tiên lớp con.',
    'Lỗi bị phát hiện khi biên dịch, chưa chạy tới.',
  ],
  nho: 'Lớp con đặt trước, lớp cha đặt sau.',
  loi: {
    hoi: 'Nếu đặt khối bắt Exception trước khối bắt IO Exception thì sao?',
    dung: 'Câu B đúng. Khối Exception đã bắt hết mọi con của nó, khối phía dưới thành code chết, nên Java báo lỗi biên dịch.',
    sai: [
      ['A', 'Câu A sai. Java kiểm tra thứ tự này rất nghiêm, không cho qua.'],
      ['C', 'Câu C sai. Thứ tự dò luôn từ trên xuống, không ưu tiên lớp con.'],
      ['D', 'Câu D sai. Lỗi bị phát hiện khi biên dịch, chưa tới lúc chạy.'],
    ],
    nho: 'lớp con đặt trước, lớp cha đặt sau.',
  },
});

BAI(
  'stream',
  'Stream: dây chuyền xử lý dữ liệu',
  [
    'Stream giống một băng chuyền. |Dữ liệu từ tập hợp đi lên băng, qua từng trạm xử lý, rồi ra kết quả.',
    'Các trạm giữa đường gọi là intermediate, trả về stream mới: |filter để lọc, |map để biến đổi, |sorted để sắp xếp. |Trạm cuối gọi là terminal, cho ra kết quả, như count để đếm, average để tính trung bình.',
    'Ví dụ lớp có bảy sinh viên. |Đoạn đầu lấy điểm toán của tất cả, rồi tính trung bình. |Tổng là 42, chia 7, bằng 6.',
    'Đoạn sau lọc các bạn có điểm toán lớn hơn hoặc bằng trung bình. |Còn lại 9, 10 và 8. Đếm được 3 bạn.',
    'Hàm count trả về kiểu long, 8 byte. |Ép về int 4 byte, bằng cách viết int trong ngoặc, là hợp lệ, không có lỗi. |Em nhớ: từ kiểu nhỏ lên lớn thì tự động, từ lớn xuống nhỏ thì phải ép tay.',
  ],
  () => {
    const m = [
      ['An', 9],
      ['Bình', 5],
      ['Chi', 4],
      ['Dũng', 10],
      ['Hà', 3],
      ['Khoa', 3],
      ['Lan', 8],
    ];
    return [
      at(
        0,
        ln(60, 250, 900, 250, 'w', 0, 5) +
          ln(60, 290, 900, 290, 'w', 0, 5) +
          [90, 210, 330, 450, 570, 690, 810, 880]
            .map((x) => `<circle cx="${x}" cy="270" r="15" fill="none" stroke="${MAU.d}" stroke-width="3"/>`)
            .join('') +
          t(480, 350, 'băng chuyền dữ liệu', { a: 'middle', z: 24, c: 'd' }),
        { o: 1 },
      ),
      at(
        0.1,
        di('M60 228L900 228', { n: 6, t: 5, r: 12, c: 'y' }) +
          t(90, 195, 'dữ liệu', { a: 'middle', z: 20, c: 'y' }) +
          t(868, 195, 'kết quả', { a: 'middle', z: 20, c: 'g' }),
        { o: 1 },
      ),
      at(1, b(36, 116, 140, 72, 'Set', { c: 'b', z: 22, sub: '7 sinh viên' }) + a(180, 152, 206, 152)),
      at(1.1, b(210, 116, 132, 72, 'filter', { c: 'y', z: 22, sub: 'lọc', sz: 17 }) + a(346, 152, 372, 152)),
      at(1.2, b(376, 116, 132, 72, 'map', { c: 'y', z: 22, sub: 'biến đổi', sz: 17 }) + a(512, 152, 538, 152)),
      at(1.3, b(542, 116, 132, 72, 'sorted', { c: 'y', z: 22, sub: 'sắp xếp', sz: 17 }) + a(678, 152, 704, 152)),
      at(1.4, b(708, 116, 214, 72, 'count, average', { c: 'g', z: 22, sub: 'trạm cuối: ra kết quả', sz: 17 })),
      at(
        1.1,
        ln(210, 206, 674, 206, 'y') + t(442, 232, 'intermediate: trả về stream mới', { a: 'middle', z: 18, c: 'y' }),
        { o: 2, d: 0.3 },
      ),
      at(1.4, ln(708, 206, 922, 206, 'g') + t(815, 232, 'terminal', { a: 'middle', z: 18, c: 'g' }), { o: 2, d: 0.3 }),
      ...m.map(([n, d], i) =>
        at(
          2,
          mv(
            { 3: d >= 6 ? [0, -22] : [0, 92] },
            b(40 + i * 126, 280, 112, 84, String(d).replace('.', ','), { c: 'w', sub: n, z: 28, sz: 17 }),
          ),
          { d: i * 0.12, f: 'roi', o: 4 },
        ),
      ),
      at(2.1, t(480, 420, 'tổng = 42', { a: 'middle', z: 26 }), { o: 3 }),
      at(2.2, t(480, 466, '42 : 7 = 6', { a: 'middle', z: 34, c: 'y', w: 700 }), { o: 3 }),
      at(
        3,
        ln(40, 357, 920, 357, 'y', 1) +
          t(918, 384, 'trung bình', { a: 'end', z: 20, c: 'y' }) +
          t(918, 414, '6', { a: 'end', z: 26, c: 'y', w: 700 }),
        { o: 4 },
      ),
      at(
        3.1,
        m.map(([n, d], i) => (d >= 6 ? dung(140 + i * 126, 262, 12) : '')).join('') +
          t(480, 508, 'còn 3 bạn', { a: 'middle', z: 34, c: 'g', w: 700, f: 'tay' }),
        { o: 4 },
      ),
      at(4, b(120, 270, 240, 96, 'long', { c: 'b', f: 'mono', z: 34, sub: '8 byte', sz: 21 })),
      at(
        4.1,
        a(370, 318, 586, 318, { l: '(int)', lz: 28, c: 'y' }) +
          b(596, 270, 240, 96, 'int', { c: 'g', f: 'mono', z: 34, sub: '4 byte', sz: 21 }) +
          dung(876, 318, 22),
      ),
      at(
        4.2,
        t(480, 436, 'nhỏ lên lớn: tự động', { a: 'middle', z: 27, c: 'g' }) +
          t(480, 480, 'lớn xuống nhỏ: ép tay', { a: 'middle', z: 27, c: 'o' }),
      ),
    ];
  },
  {
    ngan: 'Stream',
    buoc: [3.1],
    ghi: `
Stream giống một dây chuyền: dữ liệu đi qua từng trạm rồi ra kết quả.
- **Intermediate**, trạm giữa, trả về stream mới: \`filter\` lọc, \`map\` biến đổi, \`sorted\` sắp xếp.
- **Terminal**, trạm cuối, cho ra kết quả: \`count\` đếm, \`average\` tính trung bình.

Ví dụ có 7 sinh viên, tổng điểm toán 42, trung bình 6. Giữ lại người có điểm từ trung bình trở lên thì còn 9, 10 và 8, tức **3 người**. \`count()\` trả về \`long\`, ép về \`int\` bằng \`(int)\` là hợp lệ. Từ kiểu nhỏ lên lớn thì tự động, từ lớn xuống nhỏ thì phải ép tay.
`,
  },
);

CAU('equals', {
  de: 'String a = new String("hi"); String b = new String("hi"); a == b and a.equals(b) are:',
  dich: 'Hai chuỗi "hi" được tạo bằng new. So sánh bằng == và bằng equals cho kết quả gì?',
  chon: ['true, true', 'false, true', 'true, false', 'false, false'],
  dung: 'B',
  vi_sao: [
    '== so sánh địa chỉ. Hai lần new là hai đối tượng khác nhau.',
    '== so địa chỉ nên false. equals so nội dung nên true.',
    'Ngược rồi, equals mới là so nội dung.',
    'equals của String so từng ký tự, hai chuỗi giống nhau nên là true.',
  ],
  nho: 'So nội dung chuỗi luôn dùng equals.',
  loi: {
    hoi: 'Hai chuỗi hi được tạo bằng new. So sánh bằng hai dấu bằng, và bằng equals, cho kết quả gì?',
    dung: 'Câu B đúng. Hai dấu bằng so địa chỉ, hai lần new là hai đối tượng khác nhau, nên false. Equals so nội dung, nên true.',
    sai: [
      ['A', 'Câu A sai ở vế đầu. Hai đối tượng khác nhau thì địa chỉ khác nhau.'],
      ['C', 'Câu C ngược rồi. Equals mới là so nội dung.'],
      ['D', 'Câu D sai ở vế sau. Equals của String so từng ký tự, hai chuỗi giống nhau nên là true.'],
    ],
    nho: 'so nội dung chuỗi thì luôn dùng equals.',
  },
});
