PHAN(
  'oop',
  'Hướng đối tượng',
  'Phần hai, hướng đối tượng. |Đây là phần dài nhất. Mình đi qua bốn tính chất, quan hệ giữa các lớp, ghi đè, thứ tự khởi tạo, abstract, interface và package.',
);

BAI(
  'bon-tru-cot',
  'Bốn tính chất của lập trình hướng đối tượng',
  [
    'Lớp là bản thiết kế. |Đối tượng là sản phẩm làm ra từ bản thiết kế đó. |Và hướng đối tượng có bốn tính chất em phải thuộc.',
    'Trừu tượng, abstraction: chỉ đưa ra những gì cần thiết, giấu chi tiết phức tạp. |Như lái xe, em chỉ cần vô lăng và chân ga, không cần biết động cơ đốt xăng thế nào.',
    'Đóng gói, encapsulation: dữ liệu để private trong đối tượng, bên ngoài muốn đụng vào phải qua phương thức get, set. |Như máy ATM, em không thò tay vào két được.',
    'Kế thừa, inheritance: lớp con dùng lại những gì lớp cha có, |rồi thêm phần riêng của mình.',
    'Đa hình, polymorphism: cùng một lời gọi, mỗi đối tượng phản ứng một kiểu. |Cùng gọi hàm kêu, chó thì sủa, |mèo thì kêu meo.',
    'Phân biệt hai cái dễ lẫn. |Trừu tượng trả lời câu hỏi: cho người dùng thấy cái gì. |Đóng gói trả lời câu hỏi: bảo vệ dữ liệu bằng cách nào.',
  ],
  () =>
    [
      at(
        0,
        khung(70, 150, 240, 190, 'b') +
          h('tep', 145, 170, 90, 'b') +
          t(190, 300, 'class Xe', { a: 'middle', z: 26, c: 'b', w: 700, f: 'mono' }) +
          t(190, 328, 'bản thiết kế', { a: 'middle', z: 18 }),
        { o: 1 },
      ),
      at(
        0.1,
        a(318, 200, 430, 160) +
          a(318, 245, 430, 245) +
          a(318, 290, 430, 330) +
          [110, 205, 300].map((y) => h('xe', 444, y, 88, 'y')).join('') +
          t(488, 420, 'đối tượng', { a: 'middle', z: 22, c: 'y' }),
        { o: 1 },
      ),
      at(
        0.2,
        ['Trừu tượng', 'Đóng gói', 'Kế thừa', 'Đa hình']
          .map((s, i) => b(610, 112 + i * 84, 290, 68, s, { c: ['b', 'y', 'g', 'p'][i], z: 25 }))
          .join(''),
        { o: 1 },
      ),
      at(
        1,
        khung(36, 86, 438, 204, 'b') +
          t(58, 122, 'Trừu tượng (abstraction)', { c: 'b', z: 24, w: 700 }) +
          t(58, 152, 'hiện cái cần, giấu cái phức tạp', { z: 18 }),
      ),
      at(
        1.1,
        `<g fill="none" stroke="${MAU.w}" stroke-width="4"><circle cx="118" cy="224" r="44"/><circle cx="118" cy="224" r="10"/><path d="M108 224H75M128 224H161M118 234V268"/></g>` +
          t(196, 212, 'thấy: vô lăng, chân ga', { z: 19, c: 'g' }) +
          t(196, 246, 'giấu: động cơ, hộp số', { z: 19, c: 'p' }),
      ),
      at(
        2,
        khung(486, 86, 438, 204, 'y') +
          t(508, 122, 'Đóng gói (encapsulation)', { c: 'y', z: 24, w: 700 }) +
          t(620, 168, 'private double soDu;', { f: 'mono', z: 18 }) +
          t(620, 200, 'getSoDu()', { f: 'mono', z: 18, c: 'g' }) +
          t(620, 228, 'rutTien()', { f: 'mono', z: 18, c: 'g' }),
      ),
      at(2.1, h('atm', 508, 146, 94, 'y') + t(620, 268, 'chỉ đi qua phương thức', { z: 18, c: 'd' })),
      at(
        3,
        khung(36, 302, 438, 204, 'g') +
          t(58, 338, 'Kế thừa (inheritance)', { c: 'g', z: 24, w: 700 }) +
          b(178, 352, 154, 42, 'DongVat', { z: 19 }) +
          a(150, 452, 222, 398, { h: 'o' }) +
          a(360, 452, 288, 398, { h: 'o' }) +
          h('cho', 78, 426, 68, 'g') +
          h('meo', 364, 426, 68, 'g'),
        { o: 5 },
      ),
      at(
        3.1,
        t(255, 444, 'dùng lại của cha', { a: 'middle', z: 17 }) +
          t(255, 476, '+ phần riêng', { a: 'middle', z: 19, c: 'y', w: 700 }),
        { o: 5 },
      ),
      at(
        4,
        khung(486, 302, 438, 204, 'p') +
          t(508, 338, 'Đa hình (polymorphism)', { c: 'p', z: 24, w: 700 }) +
          t(508, 424, 'dv.keu()', { f: 'mono', z: 24 }),
        { o: 5 },
      ),
      at(4.1, a(634, 406, 694, 382) + h('cho', 700, 346, 64, 'p') + t(778, 388, '"Gâu gâu"', { z: 20, c: 'p' }), {
        o: 5,
      }),
      at(4.2, a(634, 424, 694, 452) + h('meo', 700, 424, 64, 'p') + t(778, 466, '"Meo meo"', { z: 20, c: 'p' }), {
        o: 5,
      }),
      at(5, t(480, 340, 'dễ lẫn nhất', { a: 'middle', z: 26, c: 'd' })),
      at(
        5.1,
        a(255, 298, 255, 366, { c: 'b' }) +
          b(56, 374, 398, 110, 'thấy CÁI GÌ?', { c: 'b', z: 38, sub: 'chỉ đưa ra thứ cần dùng', sz: 21 }),
      ),
      at(
        5.2,
        a(705, 298, 705, 366, { c: 'y' }) +
          b(506, 374, 398, 110, 'bảo vệ THẾ NÀO?', { c: 'y', z: 38, sub: 'private, chỉ mở qua get, set', sz: 21 }),
      ),
    ].map((s) => s),
  {
    ngan: 'Bốn tính chất',
    buoc: [4.2],
    ghi: `
**Lớp** là bản thiết kế, **đối tượng** là sản phẩm làm ra từ bản thiết kế đó. Bốn tính chất trong hình phải thuộc cả tên tiếng Anh.

Hai cái dễ lẫn: **trừu tượng** trả lời câu hỏi cho người dùng thấy *cái gì*, **đóng gói** trả lời câu hỏi bảo vệ dữ liệu *bằng cách nào* (để \`private\`, chỉ mở qua get, set).
`,
  },
);

BAI(
  'quan-he',
  'Các quan hệ giữa lớp trong UML',
  [
    'Muốn vẽ đúng quan hệ, em đặt câu hỏi. Nếu nói được, cái này là một cái kia, thì đó là kế thừa. |Sinh viên là một người. |UML gọi là generalization, tổng quát hoá. Mũi tên tam giác rỗng, nét liền, chỉ về cha.',
    'Nếu lớp cài đặt một interface, đó là realization, hiện thực hoá. |Vẫn tam giác rỗng, nhưng nét đứt.',
    'Nếu nói được, cái này có một cái kia, đó là quan hệ bộ phận. |Aggregation, kết tập, vẽ thoi rỗng: phần vẫn sống khi cái toàn thể mất. Giải tán lớp học, sinh viên vẫn còn.',
    'Composition, hợp thành, vẽ thoi đặc: phần chết theo toàn thể. |Phá ngôi nhà thì căn phòng cũng mất.',
    'Association là quan hệ thông thường, hai lớp biết nhau lâu dài, vẽ nét liền. |Dependency là phụ thuộc, chỉ dùng tạm, ví dụ nhận làm tham số, vẽ mũi tên nét đứt.',
  ],
  () => {
    const r = (k, y, l, s, r1) => at(k, b(56, y, 168, 50, l, { z: 19 }) + s + b(396, y, 168, 50, r1, { z: 19 }));
    const m = (k, y, g, c, d) => at(k, t(600, y + 22, g, { c, w: 700, z: 22 }) + t(600, y + 47, d, { z: 17, c: 'd' }));
    const thoi = (x, y, f) =>
      `<path d="M${x} ${y}l15 -9l15 9l-15 9z" fill="${f ? MAU.w : NEN}" stroke="${MAU.w}" stroke-width="2.4"/>`;
    return [
      r(0.1, 92, 'SinhVien', a(228, 117, 392, 117, { h: 'o' }), 'Nguoi'),
      m(0.2, 92, 'Generalization', 'g', 'là một (is-a): kế thừa lớp'),
      at(0, t(480, 250, '"cái này LÀ MỘT cái kia?"', { a: 'middle', z: 34, f: 'tay', c: 'y' }), { o: 0.1 }),
      r(1, 164, 'Cho', a(228, 189, 392, 189, { h: 'o', n: 1 }), 'interface Keu'),
      m(1.1, 164, 'Realization', 'b', 'cài đặt interface, nét đứt'),
      at(2, t(480, 390, '"cái này CÓ MỘT cái kia?"', { a: 'middle', z: 34, f: 'tay', c: 'y' }), { o: 2.1 }),
      r(2.1, 236, 'LopHoc', a(258, 261, 392, 261, { h: 0 }) + thoi(226, 261, 0), 'SinhVien'),
      m(2.1, 236, 'Aggregation', 'y', 'có một: phần vẫn sống riêng'),
      r(3, 308, 'NgoiNha', a(258, 333, 392, 333, { h: 0 }) + thoi(226, 333, 1), 'CanPhong'),
      m(3, 308, 'Composition', 'o', 'có một: phần chết theo'),
      at(3.1, h('nha', 872, 300, 54, 'o') + at(3.1, sai(899, 330, 26), { d: 0.8 }), { o: 4 }),
      r(4, 380, 'GiangVien', a(228, 405, 392, 405, { h: 0 }), 'MonHoc'),
      m(4, 380, 'Association', 'w', 'biết nhau lâu dài, nét liền'),
      r(4.1, 452, 'HoaDon', a(228, 477, 392, 477, { n: 1 }), 'MayIn'),
      m(4.1, 452, 'Dependency', 'p', 'dùng tạm, ví dụ làm tham số'),
    ];
  },
  {
    ngan: 'Quan hệ giữa lớp',
    buoc: [4.1],
    ghi: `
Trước khi vẽ, đặt câu hỏi. Nói được "cái này **là một** cái kia" thì là kế thừa. Nói được "cái này **có một** cái kia" thì là quan hệ bộ phận.
- Tam giác rỗng: nét liền là kế thừa lớp, nét đứt là cài đặt interface.
- Hình thoi: rỗng thì phần vẫn sống riêng (giải tán lớp học, sinh viên vẫn còn), đặc thì phần chết theo (phá nhà thì phòng cũng mất).
`,
  },
);

BAI(
  'ghi-de',
  'Overload và override',
  [
    'Hai từ này nghe giống nhau, mà nghĩa khác hẳn. |Overload, nạp chồng, là trong cùng một lớp có nhiều phương thức trùng tên, nhưng khác tham số.',
    'Java nhìn vào tham số em truyền để chọn. |Gọi [[chao|chào]] rỗng thì vào bản không tham số. |Gọi [[chao|chào]] kèm một cái tên thì vào bản nhận String. |Việc chọn xảy ra lúc biên dịch.',
    'Override, ghi đè, là lớp con viết lại phương thức của lớp cha: cùng tên, cùng tham số. |Bản nào chạy thì tới lúc chạy mới biết, dựa theo đối tượng thật.',
    'Quy tắc ghi đè: không được thu hẹp quyền truy cập, ví dụ cha public thì con không được private. |Không ghi đè được phương thức final, static, hoặc private. |Nên thêm chú thích Override, để trình biên dịch kiểm tra giúp.',
    'Mẹo nhớ. Overload, chữ load là chất thêm, chất thêm nhiều bản trong một lớp. |Override, chữ ride là cưỡi lên, con cưỡi lên bản của cha.',
  ],
  () => [
    at(
      0,
      t(480, 190, 'over load', { a: 'middle', z: 56, f: 'tay', c: 'y' }) +
        t(480, 290, 'over ride', { a: 'middle', z: 56, f: 'tay', c: 'p' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      khung(36, 86, 430, 396, 'y', 0.05) +
        t(251, 124, 'Overload (nạp chồng)', { a: 'middle', c: 'y', z: 27, w: 700 }) +
        khung(72, 146, 358, 150, 'w') +
        t(92, 178, 'class Robot', { f: 'mono', z: 20, c: 'd' }) +
        t(92, 220, 'void chao()', { f: 'mono', z: 23 }) +
        t(92, 264, 'void chao(String ten)', { f: 'mono', z: 23 }),
    ),
    at(
      1.1,
      t(92, 350, 'r.chao()', { f: 'mono', z: 23, c: 'g' }) +
        a(230, 342, 264, 342, { c: 'g' }) +
        t(276, 350, 'bản rỗng', { z: 19, c: 'g' }) +
        khung(82, 196, 180, 34, 'g', 0.2),
    ),
    at(
      1.2,
      t(92, 396, 'r.chao("An")', { f: 'mono', z: 23, c: 'b' }) +
        a(272, 388, 306, 388, { c: 'b' }) +
        t(318, 396, 'bản String', { z: 19, c: 'b' }) +
        khung(82, 240, 312, 34, 'b', 0.2),
    ),
    at(1.3, t(251, 452, 'chọn lúc BIÊN DỊCH', { a: 'middle', c: 'y', z: 22, w: 700 })),
    at(
      2,
      khung(494, 86, 430, 396, 'p', 0.05) +
        t(709, 124, 'Override (ghi đè)', { a: 'middle', c: 'p', z: 27, w: 700 }) +
        b(572, 146, 274, 76, 'DongVat', { z: 22, sub: 'void keu()', sz: 18 }) +
        a(709, 284, 709, 226, { h: 'o' }) +
        b(572, 288, 274, 76, 'Cho extends DongVat', { c: 'p', z: 20, sub: 'void keu()   viết lại', sz: 18 }),
    ),
    at(2.1, t(709, 452, 'chọn lúc CHẠY', { a: 'middle', c: 'p', z: 22, w: 700 })),
    at(3, t(709, 392, 'cha public thì con phải public', { a: 'middle', z: 18 }), { o: 3.1 }),
    at(3.1, t(709, 392, 'cấm đè: final, static, private', { a: 'middle', z: 19, c: 'o' })),
    at(3.2, t(730, 262, '@Override', { f: 'mono', z: 20, c: 'g' }) + dung(864, 255, 12)),
    at(
      4,
      h('hop', 214, 486, 40, 'y') +
        h('hop', 254, 486, 40, 'y') +
        t(310, 516, 'load = chất thêm', { c: 'y', z: 22, f: 'tay' }),
    ),
    at(4.1, t(709, 516, 'ride = cưỡi lên bản của cha', { a: 'middle', c: 'p', z: 22, f: 'tay' })),
  ],
  {
    ngan: 'Overload, override',
    buoc: [4.1],
    ghi: `
- **Overload** (nạp chồng): cùng một lớp, trùng tên phương thức, **khác tham số**. Java chọn bản nào ngay lúc biên dịch, dựa vào tham số truyền vào.
- **Override** (ghi đè): lớp con viết lại phương thức của cha, **cùng tên, cùng tham số**. Bản nào chạy thì tới lúc chạy mới biết, dựa vào đối tượng thật.
- Khi ghi đè không được thu hẹp quyền truy cập. Không ghi đè được phương thức \`final\`, \`static\`, \`private\`.
`,
  },
);

BAI(
  'dong-tinh',
  'Biến nhìn theo kiểu khai báo, phương thức nhìn theo đối tượng thật',
  [
    'Đây là chỗ hay nhầm nhất. Dòng này có hai vế. |Vế trái là kiểu khai báo, Xe. |Vế phải là đối tượng thật, [[XeMay|Xe Máy]].',
    'Đối tượng [[XeMay|Xe Máy]] trong bộ nhớ thật ra chứa cả hai biến [[banh|bánh]]. |Của cha bằng 4, |của con bằng 2. |Còn phương thức [[chay|chạy]], thì bản của con đã đè bản của cha.',
    'Truy cập biến, Java quyết định ngay lúc biên dịch, theo kiểu khai báo. |Biến x khai báo là Xe, nên [[x.banh|x chấm bánh]] bằng 4.',
    'Gọi phương thức, Java chờ tới lúc chạy, xem đối tượng thật là ai. |Đối tượng thật là [[XeMay|Xe Máy]], nên chạy bản của [[XeMay|Xe Máy]].',
    'Kết quả là 4 bánh, mà chạy kiểu [[XeMay|Xe Máy]]. |Câu thần chú: biến theo trái, phương thức theo phải. |Phương thức static cũng theo trái, giống biến.',
  ],
  () => [
    t(480, 136, 'Xe  x = new  XeMay();', { a: 'middle', f: 'mono', z: 35 }),
    at(0.1, vong(281, 124, 46, 31, 'b') + t(281, 188, 'kiểu khai báo', { a: 'middle', c: 'b', z: 22, w: 700 })),
    at(0.2, vong(616, 124, 106, 33, 'p') + t(616, 188, 'đối tượng thật', { a: 'middle', c: 'p', z: 22, w: 700 })),
    at(
      1,
      khung(245, 206, 470, 216, 'w', 0.05) +
        t(480, 234, 'đối tượng XeMay trong bộ nhớ', { a: 'middle', z: 17, c: 'd' }),
    ),
    at(1.1, b(272, 250, 196, 66, 'banh = 4', { c: 'b', f: 'mono', z: 23, sub: 'phần Xe', sz: 16 })),
    at(1.2, b(492, 250, 196, 66, 'banh = 2', { c: 'p', f: 'mono', z: 23, sub: 'phần XeMay', sz: 16 })),
    at(
      1.3,
      t(480, 346, 'chay() của Xe', { a: 'middle', f: 'mono', z: 18, c: 'd' }) +
        ln(398, 340, 562, 340, 'p', 0, 3) +
        b(320, 360, 320, 48, 'chay() của XeMay', { c: 'p', z: 19, f: 'mono' }),
    ),
    at(
      2.1,
      t(48, 290, 'x.banh', { f: 'mono', z: 27, c: 'b' }) +
        a(172, 282, 266, 282, { c: 'b' }) +
        vong(370, 283, 108, 42, 'y'),
    ),
    at(
      3.1,
      t(728, 300, 'x.chay()', { f: 'mono', z: 22, c: 'p' }) +
        a(806, 314, 646, 384, { c: 'p', k: -0.18 }) +
        vong(480, 384, 172, 34, 'y'),
    ),
    at(4, t(480, 470, '4, XeMay chạy', { a: 'middle', z: 42, f: 'mono', c: 'g', w: 700 }), { f: 'pop' }),
    at(4.1, t(480, 514, 'Biến theo trái, phương thức theo phải', { a: 'middle', z: 27, c: 'y', f: 'tay' })),
  ],
  {
    ngan: 'Kiểu khai báo và thật',
    buoc: [4.2],
    ghi: `
Chỗ hay nhầm nhất. Trong \`Xe x = new XeMay();\`, vế trái là kiểu khai báo, vế phải là đối tượng thật. Đối tượng \`XeMay\` chứa cả hai biến \`banh\`: 4 của cha, 2 của con.
- **Biến** lấy theo kiểu khai báo nên \`x.banh\` là 4. Biến không bao giờ bị ghi đè, chỉ bị che.
- **Phương thức** lấy theo đối tượng thật nên \`x.chay()\` chạy bản của \`XeMay\`. Riêng phương thức \`static\` lấy theo kiểu khai báo, giống biến.

Câu thần chú: **biến theo trái, phương thức theo phải**.
`,
  },
);

BAI(
  'khoi-tao',
  'Thứ tự khởi tạo: static, constructor và super',
  [
    'Khối static chạy đúng một lần, khi lớp được nạp và khởi tạo. |Lớp được khởi tạo khi em new đối tượng, gọi phương thức static, hoặc đụng tới biến static của nó.',
    'Dòng một, m bằng null. Chỉ khai báo một biến rỗng, không tạo gì cả. |Lớp [[Meo|Mèo]] chưa được khởi tạo, nên không in chữ mèo.',
    'Dòng hai, new [[Cho|Chó]]. |Lớp [[Cho|Chó]] có cha là [[DongVat|Động Vật]]. Java luôn khởi tạo cha trước. |Khối static của [[DongVat|Động Vật]] chạy, in ra chữ vật.',
    'Rồi tới con. Khối static của [[Cho|Chó]] chạy, in ra chữ chó. |Kết quả là: vật, chó.',
    'Constructor cũng theo luật cha trước con sau. |Dòng đầu tiên của constructor con là lời gọi super, mở đóng ngoặc. Em không viết thì Java tự chèn vào. |Còn this, mở đóng ngoặc, là gọi constructor khác trong cùng lớp.',
    'Thứ tự đầy đủ khi new một đối tượng con: |static cha, |static con, |constructor cha, |constructor con. |Hai cái đầu chỉ một lần duy nhất, hai cái sau lặp lại mỗi lần new.',
  ],
  () => [
    at(
      0,
      code(300, 140, 360, 'class A {\n    static {\n        // chạy 1 lần\n    }\n}', { z: 22 }) +
        t(480, 350, 'chạy khi lớp được khởi tạo', { a: 'middle', z: 22, c: 'd' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      b(80, 200, 240, 90, 'new A()', { f: 'mono', c: 'g', z: 27 }) +
        b(360, 200, 240, 90, 'A.ham()', { f: 'mono', c: 'y', z: 27, sub: 'gọi static', sz: 18 }) +
        b(640, 200, 240, 90, 'A.bien', { f: 'mono', c: 'b', z: 27, sub: 'đụng biến static', sz: 18 }),
      { o: 1 },
    ),
    at(1, code(36, 90, 436, 'Meo m = null;\nCho c = new Cho();', { z: 21, hl: { 1: [1], 2: [2], 3: [2] } })),
    at(
      1,
      b(520, 95, 180, 68, 'DongVat', { sub: 'static: vật', c: 'y', z: 21, sz: 17 }) +
        b(520, 232, 180, 68, 'Cho', { sub: 'static: chó', c: 'g', z: 21, sz: 17 }) +
        a(610, 228, 610, 168, { h: 'o' }) +
        b(736, 95, 180, 68, 'Meo', { sub: 'static: mèo', c: 'd', z: 21, sz: 17 }),
      { o: 4 },
    ),
    at(1, khung(36, 214, 436, 100, 'd', 0.05) + t(56, 242, 'màn hình', { z: 16, c: 'd' }), { o: 4 }),
    at(1.1, sai(826, 129, 36) + t(826, 206, 'không ai dùng,\nkhông khởi tạo', { a: 'middle', z: 18, c: 'p' }), {
      o: 4,
    }),
    at(2.1, vong(610, 129, 108, 46, 'y'), { o: 3 }),
    at(2.2, t(66, 290, 'vật', { f: 'mono', z: 34, c: 'y', w: 700 }), { o: 4, f: 'pop' }),
    at(3, vong(610, 266, 108, 46, 'g') + t(156, 290, 'chó', { f: 'mono', z: 34, c: 'g', w: 700 }), { o: 4 }),
    at(3.1, t(480, 430, 'vật chó', { a: 'middle', z: 58, f: 'tay', c: 'g', w: 700 }) + vong(480, 412, 170, 50, 'g'), {
      o: 4,
    }),
    at(
      4,
      code(36, 196, 436, 'class Con extends Cha {\n    Con() {\n        super(); // tự chèn\n        ...\n    }\n}', {
        z: 20,
        hl: { 4.1: [3] },
      }),
    ),
    at(4.1, b(540, 110, 350, 80, 'super()', { f: 'mono', c: 'y', z: 27, sub: 'constructor lớp cha', sz: 18 })),
    at(4.2, b(540, 216, 350, 80, 'this()', { f: 'mono', c: 'b', z: 27, sub: 'constructor khác, cùng lớp', sz: 18 })),
    ...['static cha', 'static con', 'constructor cha', 'constructor con'].map((s, i) =>
      at(
        5 + (i + 1) / 10,
        b(40 + i * 225, 424, 202, 64, s, { c: i < 2 ? 'y' : 'g', z: 19 }) +
          (i < 3 ? a(245 + i * 225, 456, 262 + i * 225, 456) : ''),
      ),
    ),
    at(
      5.5,
      ln(44, 502, 464, 502, 'y') +
        t(254, 528, 'một lần duy nhất', { a: 'middle', c: 'y', z: 19 }) +
        ln(494, 502, 914, 502, 'g') +
        t(704, 528, 'mỗi lần new', { a: 'middle', c: 'g', z: 19 }),
    ),
  ],
  {
    ngan: 'Thứ tự khởi tạo',
    buoc: [3.1],
    ghi: `
Khối \`static\` chạy **đúng một lần**, khi lớp được khởi tạo: lúc \`new\` đối tượng, gọi phương thức static, hoặc đụng tới biến static của nó. Dòng \`Meo m = null;\` không khởi tạo gì cả nên không in ra chữ nào.
- Java luôn khởi tạo **cha trước, con sau**. Vì vậy \`new Cho()\` in chữ vật rồi mới tới chữ chó.
- Dòng đầu của constructor con là \`super()\`, không viết thì Java tự chèn. \`this()\` là gọi constructor khác trong cùng lớp.
- Thứ tự đầy đủ khi \`new\` một đối tượng con: static cha, static con, constructor cha, constructor con. Hai bước đầu chỉ chạy một lần duy nhất.
`,
  },
);

BAI(
  'abstract-interface',
  'Lớp abstract và interface',
  [
    'Lớp abstract là bản thiết kế dở dang. |Có phương thức đã viết xong, |có phương thức chỉ có tên, chưa có thân. |Vì dở dang nên không new được.',
    'Lớp con phải viết nốt những phần còn thiếu. |Nếu chưa viết hết, thì chính lớp con cũng dở dang, và bắt buộc phải khai báo abstract.',
    'Interface là bản hợp đồng: liệt kê những việc lớp phải làm được. |Lớp ký hợp đồng bằng từ khoá implements.',
    'Về số lượng: một lớp chỉ extends được một lớp cha. |Lý do là tránh bài toán kim cương: hai cha cùng có một phương thức, thì con nghe ai? |Nhưng một lớp implements được nhiều interface, |và một interface extends được nhiều interface khác.',
    'Từ Java 8, interface có thêm hai loại phương thức có sẵn thân. |Phương thức default, có từ khoá default, lớp con dùng luôn hoặc ghi đè lại đều được.',
    'Phương thức static, có từ khoá static, thuộc về chính interface. |Em gọi bằng tên interface, và lớp con không ghi đè được.',
  ],
  () => [
    at(0, khung(36, 86, 420, 168, 'y') + t(58, 122, 'abstract class Hinh', { f: 'mono', z: 22, c: 'y' })),
    at(0.1, t(58, 160, 'void in() { ... }', { f: 'mono', z: 20 }) + dung(420, 154, 11)),
    at(0.2, t(58, 196, 'abstract double dienTich();', { f: 'mono', z: 20 })),
    at(0.3, t(58, 234, 'dở dang: không new được', { z: 19, c: 'p' })),
    at(
      1,
      b(46, 320, 190, 70, 'Tron', { sub: 'viết đủ: lớp thường', c: 'g', z: 22, sz: 16 }) +
        a(150, 316, 190, 258, { h: 'o' }),
    ),
    at(
      1.1,
      b(256, 320, 196, 70, 'HinhPhang', { sub: 'còn thiếu: abstract', c: 'y', z: 22, sz: 16 }) +
        a(350, 316, 312, 258, { h: 'o' }),
    ),
    at(
      2,
      khung(490, 86, 434, 168, 'b') +
        t(512, 122, 'interface BayDuoc', { f: 'mono', z: 22, c: 'b' }) +
        t(512, 162, 'void bay();', { f: 'mono', z: 20 }),
    ),
    at(2.1, t(512, 224, 'class Chim implements BayDuoc', { f: 'mono', z: 20, c: 'g' })),
    at(3, t(46, 430, 'lớp extends lớp', { z: 20 }) + t(330, 431, 'chỉ 1', { z: 25, c: 'p', w: 700 })),
    at(
      3.1,
      b(650, 285, 110, 46, 'Cha Mẹ?', { z: 17, c: 'd', fill: 0 }) +
        b(530, 345, 130, 46, 'cha 1: in()', { z: 17, c: 'p' }) +
        b(750, 345, 130, 46, 'cha 2: in()', { z: 17, c: 'p' }) +
        b(640, 435, 130, 50, 'con ?', { z: 21, c: 'y' }) +
        a(680, 432, 610, 395, { h: 'o' }) +
        a(730, 432, 800, 395, { h: 'o' }) +
        t(705, 518, 'bài toán kim cương', { a: 'middle', z: 18, c: 'd' }),
      { o: 4 },
    ),
    at(3.2, t(46, 468, 'lớp implements interface', { z: 20 }) + t(330, 469, 'nhiều', { z: 25, c: 'g', w: 700 })),
    at(3.3, t(46, 506, 'interface extends interface', { z: 20 }) + t(330, 507, 'nhiều', { z: 25, c: 'g', w: 700 })),
    at(
      4.1,
      khung(490, 280, 434, 106, 'g') +
        t(512, 318, 'default void ha() { ... }', { f: 'mono', z: 20 }) +
        t(512, 358, 'có thân sẵn, con ghi đè được', { c: 'g', z: 20 }),
    ),
    at(5, khung(490, 402, 434, 106, 'o') + t(512, 440, 'static void kt() { ... }', { f: 'mono', z: 20 })),
    at(5.1, t(512, 480, 'BayDuoc.kt(): con không ghi đè được', { c: 'o', z: 19 })),
  ],
  {
    ngan: 'Abstract, interface',
    buoc: [5.1],
    ghi: `
- **Lớp abstract** là bản thiết kế dở dang: có phương thức đã viết, có phương thức chỉ có tên. Vì dở dang nên không \`new\` được. Lớp con chưa viết hết phần còn thiếu thì chính nó cũng phải khai báo \`abstract\`.
- **Interface** là bản hợp đồng, lớp ký bằng từ khoá \`implements\`.
- Một lớp chỉ \`extends\` một lớp cha. Lý do: hai cha cùng có một phương thức thì con không biết nghe ai (bài toán kim cương).
- Từ Java 8, interface có phương thức có sẵn thân. \`default\`: lớp con dùng luôn hoặc ghi đè. \`static\`: thuộc về chính interface, **không ghi đè được**.
`,
  },
);

BAI(
  'an-danh',
  'Lớp ẩn danh: viết một lần, dùng một lần',
  [
    'Đôi khi em cần một đối tượng dùng đúng một chỗ, ví dụ xử lý một nút bấm. |Tạo hẳn một file lớp riêng thì phí.',
    'Lớp ẩn danh, anonymous class, cho phép vừa khai báo vừa tạo đối tượng ngay tại chỗ. |Sau new là tên interface hoặc lớp cha, rồi mở ngoặc nhọn viết thân luôn.',
    'Nó không có tên, nhưng khi biên dịch Java vẫn phải lưu thành file. |Tên file là tên lớp bao ngoài, dấu đô la, rồi số thứ tự.',
    'Nếu interface chỉ có một phương thức trừu tượng, gọi là functional interface, |em thay được bằng biểu thức lambda, ngắn hơn nhiều.',
  ],
  () => [
    at(
      0,
      b(330, 150, 300, 96, 'Đăng nhập', { c: 'y', z: 32 }) +
        h('tay', 560, 220, 84, 'w') +
        t(480, 340, 'xử lý đúng một nút này', { a: 'middle', z: 24, c: 'd' }),
      { o: 1 },
    ),
    at(
      0.1,
      h('tep', 710, 140, 110, 'p') +
        t(765, 290, 'thêm cả một file lớp?', { a: 'middle', z: 19, c: 'p' }) +
        at(0.1, sai(765, 195, 40), { d: 0.7 }),
      { o: 1 },
    ),
    at(
      1,
      code(
        36,
        88,
        560,
        'button.addActionListener(\n    new ActionListener() {\n        public void actionPerformed(\n                ActionEvent e) {\n            println("Đã bấm");\n        }\n    }\n);',
        { z: 19.5, hl: { 1: [2, 3, 4, 5, 6, 7], 1.1: [2] } },
      ),
    ),
    at(
      1,
      t(640, 130, 'khai báo + tạo', { c: 'y', z: 26, w: 700 }) + t(640, 164, 'cùng một chỗ', { c: 'y', z: 26, w: 700 }),
      {},
    ),
    at(1.1, a(632, 216, 560, 150, { c: 'g' }) + t(640, 226, 'new tên interface { thân }', { z: 19, c: 'g' })),
    at(2, h('tep', 640, 268, 62, 'w') + t(716, 308, 'App.class', { f: 'mono', z: 22 })),
    at(
      2.1,
      h('tep', 640, 350, 62, 'g') +
        t(716, 390, 'App$1.class', { f: 'mono', z: 22, c: 'g' }) +
        at(2.1, vong(769, 382, 23, 21, 'y'), { d: 0.5 }),
    ),
    at(3, t(48, 398, 'functional interface: chỉ 1 phương thức', { z: 19, c: 'd' })),
    at(
      3.1,
      code(36, 414, 560, 'button.addActionListener(\n    e -> println("Đã bấm"));', { z: 19.5 }) +
        t(640, 472, 'lambda: ngắn gọn', { c: 'g', z: 26, f: 'tay' }),
    ),
  ],
  {
    ngan: 'Lớp ẩn danh',
    buoc: [3.1],
    ghi: `
Dùng khi cần một đối tượng **đúng một chỗ**, ví dụ xử lý một nút bấm. Lớp ẩn danh vừa khai báo vừa tạo đối tượng ngay tại chỗ: sau \`new\` là tên interface hoặc lớp cha, rồi viết thân trong ngoặc nhọn.
- Không có tên, nhưng khi biên dịch vẫn thành file \`TênLớpBaoNgoài$1.class\`, \`$2.class\`...
- Interface chỉ có một phương thức trừu tượng gọi là functional interface, thay được bằng **lambda** cho ngắn.
`,
  },
);

BAI(
  'package',
  'Package và phạm vi truy cập',
  [
    'Package là thư mục chứa các lớp liên quan. |Trong UML cũng vậy, package dùng để gom các phần tử thành nhóm.',
    'Có bốn mức truy cập, từ kín tới mở. |Private: chỉ trong lớp. |Không ghi gì, gọi là default: trong cùng package. |Protected: thêm lớp con ở package khác. |Public: mọi nơi.',
    'Điểm hay nhầm đây. Package [[truong|trường]], và package [[truong.khoa|trường chấm khoa]], là hai package hoàn toàn khác nhau. |Dấu chấm chỉ là cách đặt tên, không có quan hệ cha con.',
    'Vậy nên lớp [[SinhVien|Sinh Viên]] muốn dùng lớp [[Nguoi|Người]] ở package kia, thì bắt buộc phải import. |Thiếu dòng import thì lỗi biên dịch: cannot find symbol.',
    'Thêm dòng import vào là chạy. |Nhớ thêm điều kiện: lớp [[Nguoi|Người]] phải là public. |Riêng gói [[java.lang|java chấm lang]], như String, System, thì được import sẵn.',
  ],
  () => [
    at(
      0,
      khung(56, 96, 264, 160, 'y') +
        t(188, 130, 'package truong', { a: 'middle', c: 'y', f: 'mono', z: 22 }) +
        b(102, 150, 172, 82, 'Nguoi', { c: 'w', sub: 'public class', z: 28, sz: 17 }) +
        khung(56, 330, 264, 160, 'b') +
        t(188, 364, 'package truong.khoa', { a: 'middle', c: 'b', f: 'mono', z: 20 }) +
        b(102, 384, 172, 82, 'SinhVien', { c: 'w', sub: 'extends Nguoi', z: 28, sz: 17 }),
    ),
    at(0.1, t(620, 250, 'package = gom nhóm', { a: 'middle', z: 38, f: 'tay', c: 'y' }), { o: 1 }),
    at(
      1,
      ['trong lớp', 'cùng package', 'lớp con', 'mọi nơi']
        .map((s, i) => t(600 + i * 96, 118, s, { a: 'middle', z: 15.5, c: 'd' }))
        .join('') + ln(385, 134, 930, 134, 'd'),
      { o: 3 },
    ),
    ...['private', '(default)', 'protected', 'public'].map((s, r) =>
      at(
        1 + (r + 1) / 10,
        t(390, 180 + r * 52, s, { f: 'mono', z: 23 }) +
          [0, 1, 2, 3]
            .map((i) => (i <= r ? dung(600 + i * 96, 174 + r * 52, 11) : sai(600 + i * 96, 174 + r * 52, 7)))
            .join(''),
        { o: 3 },
      ),
    ),
    at(
      2,
      ln(36, 293, 340, 293, 'p', 1, 4) +
        t(660, 420, 'truong  và  truong.khoa', { a: 'middle', f: 'mono', z: 34, c: 'p' }),
      {
        o: 3,
      },
    ),
    at(2.1, t(660, 464, 'hai package khác nhau, không phải cha con', { a: 'middle', z: 21 }), { o: 3 }),
    at(
      3,
      a(300, 338, 300, 262, { c: 'p' }) +
        at(3, sai(300, 300, 17), { d: 0.6 }) +
        t(394, 170, 'thiếu:  import truong.Nguoi;', { f: 'mono', z: 27, c: 'y' }),
      { o: 4 },
    ),
    at(
      3.1,
      khung(390, 220, 500, 110, 'p') +
        t(414, 264, 'error: cannot find symbol', { f: 'mono', c: 'p', z: 23 }) +
        t(414, 302, 'symbol: class Nguoi', { f: 'mono', c: 'p', z: 23 }),
      { o: 4 },
    ),
    at(
      4,
      code(
        386,
        96,
        520,
        'package truong.khoa;\nimport truong.Nguoi;\n\npublic class SinhVien extends Nguoi {\n    ... println("Xin chào");\n}',
        {
          z: 21,
          hl: { 4: [2] },
        },
      ) +
        a(300, 338, 300, 262, { c: 'g' }) +
        t(398, 350, 'Xin chào', { f: 'mono', z: 32, c: 'g', w: 700 }),
    ),
    at(4.1, vong(188, 214, 66, 20, 'y') + t(580, 350, 'nhớ: Nguoi phải public', { z: 23, c: 'y' })),
    at(4.2, b(398, 390, 500, 80, 'java.lang: String, System, Math', { c: 'd', z: 21, sub: 'được import sẵn', sz: 18 })),
  ],
  {
    ngan: 'Package, phạm vi',
    buoc: [2.1],
    ghi: `
Package là thư mục gom các lớp liên quan. Trong UML, package cũng dùng để gom các phần tử thành nhóm.
- \`truong\` và \`truong.khoa\` là **hai package khác nhau**. Dấu chấm chỉ là cách đặt tên, không có quan hệ cha con.
- Dùng lớp ở package khác thì phải \`import\`, và lớp đó phải \`public\`. Thiếu \`import\` là lỗi biên dịch \`cannot find symbol\`. Riêng \`java.lang\` (\`String\`, \`System\`, \`Math\`) được import sẵn.
`,
  },
);

BAI(
  'su-kien',
  'Lập trình hướng sự kiện',
  [
    'Hướng sự kiện là cách viết chương trình rất hay gặp trong ứng dụng có giao diện.',
    'Chương trình thường thì chạy từ trên xuống. |Chương trình hướng sự kiện thì ngồi chờ: người dùng bấm nút, gõ phím, thì mới phản ứng.',
    'Có ba vai. |Event source, nguồn sự kiện, là cái nút. |Event object chứa thông tin: ai bấm, lúc nào. |Event listener là người lắng nghe, chứa code xử lý.',
    'Muốn chạy được, em phải đăng ký listener với nguồn, bằng các hàm add Listener. |Quên đăng ký thì bấm nút không có gì xảy ra.',
    'Trong Swing, mọi việc vẽ giao diện chạy trên một luồng riêng. |Nếu em xử lý nặng ngay trên luồng đó, giao diện sẽ đơ. |Android cũng y hệt với main thread.',
  ],
  () => [
    at(0, h('tay', 410, 140, 140, 'y') + t(480, 350, 'nút bấm, phím gõ, tin nhắn tới...', { a: 'middle', z: 25 }), {
      o: 1,
    }),
    at(
      1,
      t(200, 122, 'Tuần tự', { a: 'middle', z: 28, c: 'd', f: 'tay' }) +
        ['lệnh 1', 'lệnh 2', 'lệnh 3']
          .map(
            (s, i) =>
              b(110, 146 + i * 92, 180, 60, s, { z: 21, c: 'd' }) +
              (i < 2 ? a(200, 208 + i * 92, 200, 234 + i * 92) : ''),
          )
          .join('') +
        di('M96 160L96 390', { t: 2.4, c: 'd' }),
      { o: 2 },
    ),
    at(
      1.1,
      t(650, 122, 'Hướng sự kiện', { a: 'middle', z: 28, c: 'y', f: 'tay' }) +
        h('dong', 590, 150, 120, 'y') +
        t(650, 315, 'chờ...', { a: 'middle', z: 24, c: 'y' }) +
        b(480, 350, 150, 60, 'bấm nút', { z: 20, c: 'p' }) +
        b(670, 350, 150, 60, 'gõ phím', { z: 20, c: 'b' }) +
        a(555, 346, 610, 276, { c: 'p' }) +
        a(745, 346, 690, 276, { c: 'b' }),
      { o: 2 },
    ),
    at(2.1, b(46, 180, 220, 120, 'Event source', { c: 'y', sub: 'nút Đăng nhập', z: 24, sz: 18 })),
    at(
      2.2,
      a(272, 240, 364, 240) +
        b(370, 180, 220, 120, 'Event object', { c: 'p', sub: 'ai bấm, lúc nào', z: 24, sz: 18 }) +
        di('M266 158L694 158', { s: 'click', c: 'p', t: 2.6 }),
    ),
    at(
      2.3,
      a(596, 240, 688, 240) +
        b(694, 180, 220, 120, 'Event listener', { c: 'g', sub: 'chứa code xử lý', z: 24, sz: 18 }),
    ),
    at(
      3,
      a(804, 306, 156, 306, { k: 0.13, c: 'b', n: 1 }) +
        t(480, 432, 'nut.addActionListener(listener)', { a: 'middle', f: 'mono', z: 23, c: 'b' }),
      { o: 4 },
    ),
    at(3.1, t(480, 478, 'quên đăng ký: bấm nút im lặng', { a: 'middle', z: 21, c: 'p' }), { o: 4 }),
    at(4, t(480, 370, 'một luồng riêng lo giao diện', { a: 'middle', z: 23 })),
    at(
      4.1,
      b(150, 396, 300, 86, 'xử lý nặng ở đây', { c: 'p', z: 22, sub: 'giao diện đơ', sz: 19 }) +
        a(456, 440, 520, 440) +
        b(526, 396, 300, 86, 'đưa sang thread khác', { c: 'g', z: 22, sub: 'giao diện vẫn mượt', sz: 19 }),
    ),
    at(4.2, h('dt', 860, 404, 70, 'd') + t(895, 500, 'Android', { a: 'middle', z: 16, c: 'd' })),
  ],
  {
    ngan: 'Hướng sự kiện',
    buoc: [3.1],
    ghi: `
Chương trình thường chạy từ trên xuống. Chương trình hướng sự kiện ngồi chờ người dùng bấm nút, gõ phím rồi mới phản ứng.
- **Event source** phát ra sự kiện (cái nút). **Event object** chứa thông tin (ai bấm, lúc nào). **Event listener** chứa code xử lý.
- Listener phải được đăng ký với nguồn bằng các hàm \`add...Listener\`. Quên đăng ký thì bấm nút không có gì xảy ra.
- Giao diện chạy trên một luồng riêng (Swing, Android đều vậy). Xử lý nặng ngay trên luồng đó thì giao diện đơ.
`,
  },
);

CAU('listener', {
  de: 'In event-driven programming, which object contains the code that reacts to an event?',
  dich: 'Trong lập trình hướng sự kiện, đối tượng nào chứa code phản ứng lại sự kiện?',
  chon: ['Event source', 'Event listener', 'Event object', 'Layout manager'],
  dung: 'B',
  vi_sao: [
    'Nguồn chỉ phát ra sự kiện, như nút bấm.',
    'Listener được đăng ký với nguồn, và chứa phương thức xử lý.',
    'Chỉ mang thông tin về sự kiện.',
    'Quản lý cách sắp xếp các thành phần giao diện, không xử lý sự kiện.',
  ],
  nho: 'Nguồn phát, object chứa tin, listener xử lý.',
  loi: {
    sai: [
      ['A', 'Câu A, nguồn sự kiện, chỉ phát ra sự kiện, như nút bấm.'],
      ['C', 'Câu C, event object, chỉ mang thông tin về sự kiện.'],
      ['D', 'Câu D, layout manager, lo sắp xếp giao diện, không xử lý sự kiện.'],
    ],
    nho: 'nguồn thì phát, object chứa tin, listener xử lý.',
  },
});
