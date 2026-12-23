PHAN(
  'se',
  'Công nghệ phần mềm và kiểm thử',
  'Phần tám, công nghệ phần mềm và kiểm thử. |Từ các tầng, các mô hình phát triển, tới cách đo và cách kiểm thử.',
);

BAI(
  'tang',
  'Các tầng của công nghệ phần mềm',
  [
    'Theo sách của Pressman, công nghệ phần mềm là công nghệ phân tầng, gồm bốn tầng.',
    'Nền móng dưới cùng là quality focus, đặt trọng tâm vào chất lượng. Mọi thứ khác dựa trên nó.',
    'Tầng tiếp theo là process, quy trình: ai làm gì, khi nào. Nó là chất keo gắn các tầng lại.',
    'Tầng methods, phương pháp: cách làm cụ thể, như cách phân tích yêu cầu, cách thiết kế, cách kiểm thử.',
    'Tầng trên cùng là tools, công cụ hỗ trợ: IDE, Git, Jira. |Không có tầng nào tên manufacturing, sản xuất, vì phần mềm được phát triển, chứ không sản xuất hàng loạt như đồ vật.',
  ],
  () => [
    at(
      0,
      t(380, 132, 'công nghệ phân tầng', { a: 'middle', z: 30, c: 'd', f: 'tay' }) +
        [146, 238, 330, 422]
          .map(
            (y, i) =>
              `<path class="dut" d="M${190 - i * 48} ${y}H${570 + i * 48}V${y + 84}H${190 - i * 48}Z" fill="none" stroke="${MAU.d}" stroke-width="2" stroke-dasharray="8 8"/>`,
          )
          .join(''),
      { o: 4 },
    ),
    ...[
      ['Quality focus', 'nền móng: chất lượng', 'o', 1, 422, 668],
      ['Process', 'quy trình: ai, khi nào', 'b', 2, 330, 572],
      ['Methods', 'phương pháp: làm thế nào', 'g', 3, 238, 476],
      ['Tools', 'công cụ: IDE, Git, Jira', 'y', 4, 146, 380],
    ].map(([s, d, c, k, y, w]) => at(k, b(380 - w / 2, y, w, 84, s, { c, z: 31, sub: d, sz: 20 }), { f: 'roi' })),
    at(
      4.1,
      b(740, 170, 196, 90, 'Manufacturing', { c: 'p', z: 23 }) +
        at(4.1, sai(838, 215, 46), { d: 0.6 }) +
        t(838, 304, 'việc của nhà máy', { a: 'middle', c: 'p', z: 20 }),
    ),
  ],
  {
    ngan: 'Các tầng',
    buoc: [4.1],
    ghi: `
Theo sách của Pressman, công nghệ phần mềm có bốn tầng, từ dưới lên: **quality focus** là nền móng, **process** là chất keo gắn các tầng, **methods** là cách làm cụ thể, **tools** là công cụ hỗ trợ. Không có tầng **manufacturing**, vì phần mềm được phát triển chứ không sản xuất hàng loạt như đồ vật.
`,
  },
);

BAI(
  'mo-hinh',
  'Các mô hình phát triển phần mềm',
  [
    'Waterfall, thác nước, còn gọi là linear sequential, tuần tự tuyến tính. |Xong bước này mới qua bước kia. Hợp khi yêu cầu rõ và ít đổi. |Nhược điểm: tới cuối khách mới thấy sản phẩm.',
    'Spiral, xoắn ốc: đi nhiều vòng, mỗi vòng đều phân tích rủi ro. |Hợp với dự án lớn, rủi ro cao.',
    'Formal, hình thức: dùng toán học để chứng minh phần mềm đúng. |Dành cho hệ thống sống còn như máy bay, y tế, vì rất tốn công.',
    'Agile, incremental, linh hoạt và tăng dần: làm từng phần nhỏ. |Mỗi vòng ngắn đều giao được sản phẩm chạy được, nhận phản hồi rồi chỉnh. |Đây là xu hướng chính của thế kỷ 21.',
    'Scrum là khung Agile phổ biến nhất. Có ba vai trò. |Product Owner quyết định làm gì. |Scrum Master giữ quy trình. |Và nhóm phát triển. |Mỗi sprint từ một tới bốn tuần, mỗi ngày họp nhanh 15 phút.',
  ],
  () => [
    at(
      0,
      t(46, 118, 'Waterfall', { c: 'b', z: 29, w: 700 }) +
        ['Yêu cầu', 'Thiết kế', 'Code', 'Kiểm thử']
          .map((s, i) => at(0, b(46 + i * 88, 134 + i * 44, 126, 38, s, { z: 18, c: 'b' }), { d: 0.2 + i * 0.3 }))
          .join(''),
    ),
    at(0.1, di('M110 150L198 194L286 238L374 282', { t: 3.5, c: 'b' }), { o: 1 }),
    at(0.2, h('nguoi', 390, 124, 54, 'p') + t(417, 204, 'chờ mãi...', { a: 'middle', z: 18, c: 'p' }), { o: 1 }),
    at(
      1,
      t(560, 118, 'Spiral', { c: 'o', z: 29, w: 700 }) +
        (() => {
          let d = 'M700 214';
          for (let i = 1; i <= 66; i++) {
            const g = i * 0.3,
              r = 5 + i * 1.35;
            d += `L${(700 + r * 1.4 * Math.cos(g)).toFixed(1)} ${(214 + r * Math.sin(g)).toFixed(1)}`;
          }
          return `<path class="cham" d="${d}" fill="none" stroke="${MAU.o}" stroke-width="3.4"/>`;
        })() +
        t(844, 150, 'mỗi vòng:', { z: 19, c: 'o' }) +
        t(844, 178, 'phân tích', { z: 19, c: 'o' }) +
        t(844, 206, 'rủi ro', { z: 19, c: 'o' }),
    ),
    at(1.1, t(844, 262, 'dự án lớn', { z: 19 })),
    at(2, t(46, 380, 'Formal', { c: 'p', z: 29, w: 700 }) + t(46, 414, 'chứng minh bằng toán', { z: 20 })),
    at(2.1, t(46, 444, 'máy bay, y tế', { z: 20, c: 'd' })),
    at(
      3,
      t(330, 380, 'Agile, incremental', { c: 'g', z: 29, w: 700 }) +
        [0, 1, 2, 3]
          .map(
            (i) =>
              `<circle cx="${372 + i * 106}" cy="444" r="39" fill="none" stroke="${MAU.g}" stroke-width="4"/>` +
              t(372 + i * 106, 450, 'vòng ' + (i + 1), { a: 'middle', z: 17.5 }) +
              (i < 3 ? a(413 + i * 106, 444, 436 + i * 106, 444, { c: 'g' }) : ''),
          )
          .join(''),
    ),
    at(
      3.1,
      [0, 1, 2, 3]
        .map((i) => di(`M${372 + i * 106} 405A39 39 0 1 1 ${371.9 + i * 106} 405`, { c: 'y', t: 2.2 }))
        .join('') +
        t(746, 436, 'mỗi vòng giao', { z: 19, c: 'g' }) +
        t(746, 464, 'một bản chạy được', { z: 19, c: 'g' }),
    ),
    at(3.2, khung(318, 350, 626, 144, 'y', 0, 4), { o: 4 }),
    at(4, t(46, 520, 'Scrum:', { z: 22, c: 'y', w: 700 })),
    at(4.1, t(136, 520, 'Product Owner,', { z: 21 })),
    at(4.2, t(302, 520, 'Scrum Master,', { z: 21 })),
    at(4.3, t(456, 520, 'nhóm phát triển.', { z: 21 })),
    at(4.4, t(634, 520, 'Sprint 1 đến 4 tuần', { z: 21, c: 'g' })),
  ],
  {
    ngan: 'Mô hình phát triển',
    buoc: [4.4],
    ghi: `
- **Waterfall**, còn gọi là **linear sequential**: xong bước này mới qua bước kia. Hợp khi yêu cầu rõ và ít đổi. Nhược điểm: tới cuối khách mới thấy sản phẩm.
- **Spiral**: đi nhiều vòng, vòng nào cũng phân tích rủi ro. Hợp với dự án lớn, rủi ro cao.
- **Formal**: dùng toán để chứng minh phần mềm đúng. Rất tốn công, dành cho hệ thống sống còn như máy bay, y tế.
- **Agile, incremental**: mỗi vòng ngắn giao một bản chạy được, nhận phản hồi rồi chỉnh. Đây là xu hướng chính của thế kỷ 21.
- **Scrum**: Product Owner quyết định làm gì, Scrum Master giữ quy trình, nhóm phát triển thực hiện. Mỗi ngày họp nhanh 15 phút.
`,
  },
);

BAI(
  'yeu-cau',
  'Yêu cầu khách hàng: QFD và khảo sát',
  [
    'QFD, quality function deployment, là kỹ thuật chuyển mong muốn của khách thành yêu cầu kỹ thuật. |Nó chia yêu cầu thành đúng ba loại.',
    'Normal, thông thường: những gì khách nói ra. Có thì khách hài lòng. |Ví dụ, khách nói muốn có báo cáo doanh thu.',
    'Expected, mong đợi: hiển nhiên phải có, tới mức khách không nói. Thiếu là khách bực. |Ví dụ, phần mềm phải dễ dùng, không bị treo.',
    'Exciting, thú vị: vượt ngoài mong đợi, có thì khách trầm trồ. |Không có loại nào tên mandatory, bắt buộc.',
    'Còn khi khảo sát tính dễ dùng, usability, thì phải hỏi người trực tiếp dùng sản phẩm, product users. |Khách hàng trả tiền chưa chắc là người dùng. |Giám đốc mua phần mềm kế toán, nhưng người dùng là kế toán viên.',
  ],
  () => [
    at(
      0,
      b(90, 180, 320, 110, 'Mong muốn của khách', { c: 'y', z: 25 }) +
        a(418, 235, 542, 235, { l: 'QFD', lz: 24 }) +
        b(550, 180, 320, 110, 'Yêu cầu kỹ thuật', { c: 'b', z: 25 }),
      { o: 0.1 },
    ),
    at(0.1, t(480, 300, 'đúng 3 loại', { a: 'middle', z: 52, f: 'tay', c: 'y' }), { o: 1 }),
    at(1, b(46, 92, 276, 84, 'Normal', { c: 'b', z: 36 }) + t(184, 212, 'khách nói ra', { a: 'middle', z: 22 })),
    at(1.1, t(184, 246, '"cần báo cáo doanh thu"', { a: 'middle', z: 20, c: 'b' })),
    at(
      2,
      b(342, 92, 276, 84, 'Expected', { c: 'y', z: 36 }) + t(480, 212, 'hiển nhiên, không nói', { a: 'middle', z: 22 }),
    ),
    at(2.1, t(480, 246, 'dễ dùng, không treo', { a: 'middle', z: 20, c: 'y' })),
    at(
      3,
      b(638, 92, 276, 84, 'Exciting', { c: 'g', z: 36 }) +
        t(776, 212, 'vượt mong đợi', { a: 'middle', z: 22 }) +
        t(776, 246, 'có là trầm trồ', { a: 'middle', z: 20, c: 'g' }),
    ),
    at(3.1, b(350, 278, 260, 60, 'Mandatory', { c: 'p', z: 27 }) + at(3.1, sai(480, 308, 28), { d: 0.6 })),
    at(4, h('nguoi', 706, 372, 92, 'g') + t(752, 494, 'người dùng (user)', { a: 'middle', z: 22, c: 'g', w: 700 })),
    at(4.1, h('nguoi', 116, 372, 92, 'd') + t(162, 494, 'khách trả tiền', { a: 'middle', z: 22, c: 'd' })),
    at(
      4.2,
      h('may', 420, 376, 104, 'w') +
        a(226, 424, 408, 424, { l: 'giám đốc mua', lz: 19, c: 'd' }) +
        a(694, 424, 536, 424, { l: 'kế toán dùng', lz: 19, c: 'g' }) +
        t(472, 508, 'phần mềm kế toán', { a: 'middle', z: 19 }),
    ),
  ],
  {
    ngan: 'Yêu cầu và QFD',
    buoc: [4.2],
    ghi: `
**QFD** (quality function deployment) chuyển mong muốn của khách thành yêu cầu kỹ thuật, chia đúng **ba loại** như trong hình. Không có loại **mandatory**.

Khảo sát tính dễ dùng (usability) thì hỏi **người dùng trực tiếp**, product users. Khách trả tiền chưa chắc là người dùng.
`,
  },
);

BAI(
  'do-do',
  'Đo phần mềm: LOC và độ phức tạp',
  [
    'LOC, lines of code, là đếm số dòng code. |Ưu điểm lớn nhất: đếm rất dễ, công cụ đếm tự động được.',
    'Nhược điểm: phụ thuộc ngôn ngữ. Cùng một việc, Java bốn dòng, Python một dòng. |Và phải viết xong code mới đếm được, nên không ước lượng sớm được. |Function point, điểm chức năng, thì khắc phục được: đo theo chức năng, không phụ thuộc ngôn ngữ.',
    'Độ phức tạp cyclomatic đếm số đường đi độc lập trong chương trình. |Ta vẽ code thành đồ thị luồng: mỗi khối lệnh là một nút, mỗi hướng đi là một cạnh.',
    'Công thức một: số cạnh, trừ số nút, cộng 2. |Ở đây 8 cạnh, 7 nút, vậy 8 trừ 7 cộng 2, bằng 3.',
    'Công thức hai nhanh hơn: số điểm quyết định cộng 1. |Có một if và một while, 2 cộng 1 bằng 3. Khớp nhau.',
    'Ý nghĩa: con số này cho biết cần ít nhất bao nhiêu ca kiểm thử, để đi hết các đường độc lập. |Càng cao thì code càng khó kiểm thử, nên giữ dưới 10.',
  ],
  () => {
    const N = [
        [640, 112],
        [640, 196],
        [540, 282],
        [740, 282],
        [640, 366],
        [806, 420],
        [640, 490],
      ],
      E = [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4],
        [3, 4],
        [4, 6],
      ];
    const nut = (i, s, c = 'w') =>
      `<circle cx="${N[i][0]}" cy="${N[i][1]}" r="29" fill="${NEN}" stroke="${mau(c)}" stroke-width="3.2"/>` +
      t(N[i][0], N[i][1] + 7, s, { a: 'middle', z: 18, c });
    return [
      at(0, code(46, 96, 400, 'int tong = 0;\nfor (int x : ds) {\n    tong += x;\n}', { z: 22 })),
      at(
        0.1,
        t(246, 292, 'LOC = 4', { a: 'middle', c: 'g', z: 40, w: 700 }) +
          t(246, 326, 'đếm rất dễ', { a: 'middle', z: 22 }),
      ),
      at(
        1,
        code(520, 96, 390, 'tong = sum(ds)', { z: 22 }) +
          t(715, 190, 'Python: LOC = 1', { a: 'middle', c: 'p', z: 28, w: 700 }),
        { o: 2 },
      ),
      at(1.1, t(46, 382, 'code xong mới đếm được', { c: 'p', z: 23 }) + sai(26, 374, 7)),
      at(1.2, b(46, 410, 400, 76, 'Function point', { c: 'y', z: 26, sub: 'đo theo chức năng', sz: 20 })),
      at(2, t(715, 300, 'mấy con đường?', { a: 'middle', z: 40, f: 'tay', c: 'y' }), { o: 2.1 }),
      at(
        2.1,
        E.map(([p, q]) => {
          const [a1, b1] = N[p],
            [c1, d1] = N[q],
            g = Math.atan2(d1 - b1, c1 - a1);
          return a(a1 + 31 * Math.cos(g), b1 + 31 * Math.sin(g), c1 - 33 * Math.cos(g), d1 - 33 * Math.sin(g));
        }).join('') +
          a(668, 372, 786, 394, { k: -0.18 }) +
          a(780, 440, 662, 390, { k: -0.18 }) +
          nut(0, 'đầu') +
          nut(1, 'if', 'y') +
          nut(2, 'A') +
          nut(3, 'B') +
          nut(4, 'while', 'y') +
          nut(5, 'thân') +
          nut(6, 'cuối'),
      ),
      at(3, t(936, 120, 'cạnh - nút + 2', { a: 'end', z: 23, c: 'b' }), { o: 5 }),
      at(3.1, t(936, 158, '8 - 7 + 2 = 3', { a: 'end', z: 27, c: 'b', f: 'mono', w: 700 }), { o: 5 }),
      at(4, t(936, 220, 'quyết định + 1', { a: 'end', z: 23, c: 'p' }), { o: 5 }),
      at(
        4.1,
        vong(640, 196, 44, 42, 'p') +
          vong(640, 366, 44, 42, 'p') +
          t(936, 258, '2 + 1 = 3', { a: 'end', z: 27, c: 'p', f: 'mono', w: 700 }),
        { o: 5 },
      ),
      at(
        5,
        di('M640 112L640 196L540 282L640 366L640 490', { c: 'g', t: 3, r: 9 }) +
          di('M640 112L640 196L740 282L640 366L640 490', { c: 'b', t: 3.4, r: 9 }) +
          di('M640 112L640 196L540 282L640 366L806 420L640 366L640 490', { c: 'p', t: 4.6, r: 9 }) +
          t(936, 140, '3 đường', { a: 'end', z: 30, c: 'g', w: 700 }) +
          t(936, 174, '= 3 ca kiểm thử', { a: 'end', z: 22, c: 'g' }),
      ),
      at(5.1, t(936, 224, 'giữ dưới 10', { a: 'end', z: 23, c: 'y' })),
    ];
  },
  {
    ngan: 'Đo phần mềm',
    buoc: [4.1],
    ghi: `
- **LOC** (lines of code): ưu điểm lớn nhất là đếm rất dễ. Nhược điểm: phụ thuộc ngôn ngữ, và phải viết xong code mới đếm được. **Function point** khắc phục được vì đo theo chức năng.
- **Cyclomatic complexity** là số **đường đi độc lập** trong chương trình. Có hai cách tính như trong hình, cách đếm điểm quyết định nhanh hơn.
- Con số này cho biết cần ít nhất bao nhiêu ca kiểm thử để đi hết các đường độc lập. Nên giữ dưới 10.
`,
  },
);

CAU('vg', {
  de: 'A method has two if statements and one for loop. Its cyclomatic complexity is:',
  dich: 'Một phương thức có hai câu if và một vòng for. Độ phức tạp cyclomatic là bao nhiêu?',
  chon: ['2', '3', '4', '6'],
  dung: 'C',
  vi_sao: ['Mới đếm if.', 'Đúng số điểm quyết định, nhưng quên + 1.', '3 điểm quyết định + 1 = 4.', 'Nhân nhầm.'],
  nho: 'Đếm if, for, while, case, rồi cộng 1.',
  loi: {
    hoi: 'Em tính thử. Một phương thức có hai câu if và một vòng for. Độ phức tạp cyclomatic là bao nhiêu?',
    dung: 'Câu C đúng. Ba điểm quyết định cộng 1, bằng 4.',
    sai: [
      ['A', 'Chọn 2 là mới đếm if, quên vòng for.'],
      ['B', 'Chọn 3 là đúng số điểm quyết định, nhưng quên cộng 1.'],
      ['D', 'Còn 6 là nhân nhầm.'],
    ],
    nho: 'đếm if, for, while, case, rồi cộng 1.',
  },
});

BAI(
  'uml',
  'Các sơ đồ UML cần nhớ',
  [
    'UML là ngôn ngữ mô hình hoá thống nhất. |Có 14 loại sơ đồ, chia hai nhóm.',
    'Nhóm cấu trúc, cho thấy hệ thống gồm những gì: |class, object, package, |component, deployment, |composite structure và profile.',
    'Nhóm hành vi, cho thấy hệ thống hoạt động ra sao: |use case, activity, state chart, |và nhóm tương tác, gồm sequence, communication, timing, interaction overview.',
    'Không có sơ đồ nào tên relationship diagram. |Nghe quen là vì em nhớ tới ERD, dùng để thiết kế cơ sở dữ liệu. ERD không thuộc UML.',
    'Khi nào dùng cái nào? Hỏi chức năng cho ai, thì use case. |Hỏi thứ tự gọi hàm theo thời gian, thì sequence. |Hỏi luồng công việc, thì activity. |Hỏi cài lên máy nào, thì deployment. |Hỏi một đối tượng đổi trạng thái, thì state chart.',
  ],
  () => [
    at(0, b(370, 88, 220, 64, 'UML', { c: 'y', z: 34 })),
    at(0.1, t(480, 300, '14 loại, 2 nhóm', { a: 'middle', z: 50, f: 'tay', c: 'y' }), { o: 1 }),
    at(
      1,
      a(420, 156, 260, 186) +
        khung(36, 190, 430, 200, 'b', 0.06) +
        t(251, 228, 'Cấu trúc: gồm những gì', { a: 'middle', c: 'b', z: 24, w: 700 }),
    ),
    at(1.1, t(58, 270, 'Class\nObject\nPackage', { z: 22 })),
    at(1.2, t(178, 270, 'Component\nDeployment', { z: 22 })),
    at(1.3, t(332, 270, 'Composite\nProfile', { z: 22 })),
    at(
      2,
      a(540, 156, 700, 186) +
        khung(494, 190, 430, 200, 'g', 0.06) +
        t(709, 228, 'Hành vi: chạy ra sao', { a: 'middle', c: 'g', z: 24, w: 700 }),
    ),
    at(2.1, t(510, 270, 'Use case\nActivity\nState chart', { z: 20.5 })),
    at(
      2.2,
      t(634, 270, 'Sequence\nCommunication\nTiming', { z: 20.5 }) + t(800, 270, 'Interaction\noverview', { z: 20.5 }),
    ),
    at(3, b(46, 420, 330, 76, 'Relationship diagram', { c: 'p', z: 27 }) + at(3, sai(211, 458, 34), { d: 0.6 }), {
      o: 4,
    }),
    at(3.1, t(410, 450, 'dễ nhầm với ERD:', { z: 23 }) + t(410, 482, 'sơ đồ của cơ sở dữ liệu', { z: 23, c: 'p' }), {
      o: 4,
    }),
    ...[
      ['Use case', 'chức năng cho ai', 'y'],
      ['Sequence', 'gọi hàm theo thời gian', 'b'],
      ['Activity', 'luồng công việc', 'g'],
      ['Deployment', 'cài lên máy nào', 'o'],
      ['State chart', 'đổi trạng thái', 'p'],
    ].map(([s, q, c], i) => at(4 + i / 10, b(20 + i * 186, 410, 176, 104, s, { c, z: 24, sub: q, sz: 18 }))),
  ],
  {
    ngan: 'Sơ đồ UML',
    buoc: [4.4],
    ghi: `
UML có 14 loại sơ đồ, chia hai nhóm: **cấu trúc** cho thấy hệ thống gồm những gì, **hành vi** cho thấy hệ thống chạy ra sao. Không có sơ đồ nào tên **relationship diagram**. Nghe quen là vì nhớ tới ERD, dùng để thiết kế cơ sở dữ liệu, và ERD không thuộc UML.
`,
  },
);

BAI(
  'kiem-thu',
  'Đảm bảo chất lượng và kiểm thử',
  [
    'Kiểm thử đủ rộng để thành một môn riêng. Ở đây thầy chỉ lấy phần cốt lõi.',
    'Verification là kiểm tra mình làm có đúng cách không, so với tài liệu. |Validation là kiểm tra mình có làm đúng thứ khách cần không. Một cái hướng vào trong, một cái hướng ra khách.',
    'QA, đảm bảo chất lượng, lo quy trình, để phòng lỗi từ đầu. |QC, kiểm soát chất lượng, soi sản phẩm để tìm lỗi. Testing là một phần của QC.',
    'Có bốn mức kiểm thử theo thứ tự. Unit test, từng hàm, do lập trình viên viết. |Integration test, ghép các module lại. |System test, cả hệ thống. |Acceptance test, khách hàng nghiệm thu, gồm alpha làm tại công ty, beta cho người dùng thật.',
    'Hộp đen: không nhìn code, chỉ đưa đầu vào, xem đầu ra. |Hộp trắng: nhìn vào code, đo độ phủ câu lệnh, độ phủ nhánh, đường đi.',
    'Kỹ thuật hộp đen quen nhất là giá trị biên. Ví dụ ô tuổi nhận từ 18 tới 60. |Các giá trị cần thử là 17, 18, 60 và 61, vì lỗi hay nằm ở mép. |Còn regression test, kiểm thử hồi quy, là chạy lại test cũ sau khi sửa code, xem có làm hỏng chỗ khác không.',
  ],
  () => [
    at(
      0,
      h('kinh', 400, 130, 150, 'g') +
        dung(462, 192, 28) +
        t(480, 360, 'tìm lỗi trước khi khách tìm thấy', { a: 'middle', z: 25 }),
      { o: 1 },
    ),
    at(1, b(46, 94, 420, 124, 'Verification', { c: 'b', z: 34, sub: 'làm đúng cách không? so với tài liệu', sz: 20 }), {
      o: 3,
    }),
    at(1.1, b(494, 94, 420, 124, 'Validation', { c: 'g', z: 34, sub: 'đúng thứ khách cần không?', sz: 20 }), { o: 3 }),
    at(2, b(46, 250, 420, 124, 'QA', { c: 'y', z: 34, sub: 'lo quy trình, phòng lỗi từ đầu', sz: 20 }), { o: 3 }),
    at(2.1, b(494, 250, 420, 124, 'QC', { c: 'o', z: 34, sub: 'soi sản phẩm, tìm lỗi (có testing)', sz: 20 }), {
      o: 3,
    }),
    ...[
      ['Unit', 'từng hàm', 'b'],
      ['Integration', 'ghép module', 'y'],
      ['System', 'cả hệ thống', 'o'],
      ['Acceptance', 'khách nghiệm thu', 'g'],
    ].map(([s, d, c], i) =>
      at(
        3 + i / 10,
        b(30 + i * 230, 92, 206, 88, s, { c, z: 27, sub: d, sz: 19 }) +
          (i < 3 ? a(239 + i * 230, 136, 257 + i * 230, 136) : ''),
      ),
    ),
    at(
      4,
      `<rect x="170" y="212" width="170" height="92" rx="9" fill="#0b1a15" stroke="${MAU.w}" stroke-width="2.6"/>` +
        t(255, 272, '?', { a: 'middle', z: 46 }) +
        a(80, 258, 164, 258, { l: 'vào', lz: 19 }) +
        a(346, 258, 430, 258, { l: 'ra', lz: 19 }) +
        t(255, 338, 'Hộp đen: không xem code', { a: 'middle', z: 22, c: 'y' }),
    ),
    at(
      4.1,
      `<rect x="600" y="212" width="220" height="92" rx="9" fill="none" stroke="${MAU.w}" stroke-width="2.6"/>` +
        t(620, 244, 'if (x > 0)\n  a(); else b();', { f: 'mono', z: 19 }) +
        t(710, 338, 'Hộp trắng: đo độ phủ', { a: 'middle', z: 22, c: 'b' }),
    ),
    at(
      5,
      ln(90, 430, 870, 430, 'w') +
        ln(300, 430, 660, 430, 'g', 0, 11) +
        t(480, 466, 'tuổi hợp lệ: 18 đến 60', { a: 'middle', c: 'g', z: 21 }),
    ),
    at(
      5.1,
      [
        [256, '17', 'p'],
        [300, '18', 'g'],
        [660, '60', 'g'],
        [704, '61', 'p'],
      ]
        .map(
          ([x, s, c], i) =>
            `<circle cx="${x}" cy="430" r="11" fill="${mau(c)}"/>` + t(x, 406, s, { a: 'middle', c, z: 25, w: 700 }),
        )
        .join(''),
    ),
    at(5.2, t(480, 514, 'Regression: sửa xong, chạy lại test cũ', { a: 'middle', c: 'y', z: 24, w: 700 })),
  ],
  {
    ngan: 'Kiểm thử',
    buoc: [2.1, 5.2],
    ghi: `
- Testing là một phần của **QC**. **QA** rộng hơn, lo cả quy trình.
- **Acceptance test** gồm alpha làm tại công ty và beta cho người dùng thật.
- **Hộp đen** chỉ xem đầu vào, đầu ra. **Hộp trắng** nhìn vào code, đo độ phủ câu lệnh, độ phủ nhánh, đường đi.
- **Giá trị biên**: ô nhận 18 tới 60 thì thử 17, 18, 60 và 61, vì lỗi hay nằm ở mép.
- **Regression test**: chạy lại test cũ sau khi sửa code, xem có làm hỏng chỗ khác không.
`,
  },
);

CAU('muc-test', {
  de: 'What is the correct order of testing levels?',
  dich: 'Thứ tự đúng của các mức kiểm thử là gì?',
  chon: [
    'System, Unit, Integration, Acceptance',
    'Unit, Integration, System, Acceptance',
    'Acceptance, System, Integration, Unit',
    'Unit, System, Integration, Acceptance',
  ],
  dung: 'B',
  vi_sao: [
    'Chưa thử từng phần thì chưa thử cả hệ thống.',
    'Từ nhỏ tới lớn: từng hàm, ghép module, cả hệ thống, khách nghiệm thu.',
    'Ngược hoàn toàn.',
    'Phải ghép module trước rồi mới có hệ thống.',
  ],
  nho: 'Đi từ nhỏ tới lớn.',
  loi: {
    dung: 'Câu B đúng, đi từ nhỏ tới lớn: từng hàm, ghép module, cả hệ thống, rồi khách nghiệm thu.',
    sai: [
      ['A', 'Câu A sai. Chưa thử từng phần thì chưa thử cả hệ thống.'],
      ['C', 'Câu C ngược hoàn toàn.'],
      ['D', 'Câu D đảo chỗ giữa. Phải ghép module trước rồi mới có hệ thống.'],
    ],
    nho: 'unit, integration, system, acceptance.',
  },
});

CAU('bien', {
  de: 'A field accepts values from 1 to 100. Which set is best for boundary value analysis?',
  dich: 'Một ô nhận giá trị từ 1 tới 100. Bộ giá trị nào hợp nhất cho phân tích giá trị biên?',
  chon: ['10, 50, 90', '0, 1, 100, 101', '25, 50, 75', '-50, 50, 500'],
  dung: 'B',
  vi_sao: ['Toàn giá trị nằm giữa, không chạm biên.', 'Đủ hai bên của mỗi biên.', 'Vẫn nằm giữa.', 'Quá xa biên.'],
  nho: 'Lấy ngay tại biên và sát hai bên.',
  loi: {
    dung: 'Câu B đúng. Có đủ hai bên của mỗi biên: 0 và 1, 100 và 101.',
    sai: [
      ['AC', 'Câu A và câu C toàn giá trị nằm giữa, không chạm biên.'],
      ['D', 'Câu D thì quá xa biên.'],
    ],
    nho: 'lấy ngay tại biên, và sát hai bên.',
  },
});

CAU('vv', {
  de: '"Are we building the right product?" describes:',
  dich: 'Câu hỏi: ta có đang làm đúng sản phẩm khách cần không, mô tả khái niệm nào?',
  chon: ['Verification', 'Validation', 'Debugging', 'Regression testing'],
  dung: 'B',
  vi_sao: [
    'Verification hỏi: ta có làm sản phẩm đúng cách không.',
    'Right product là đúng thứ khách cần, tức validation.',
    'Debugging là tìm nguyên nhân và sửa lỗi.',
    'Hồi quy là chạy lại test cũ sau khi sửa.',
  ],
  nho: 'Right product là validation. Product right là verification.',
  loi: {
    dung: 'Câu B đúng. Right product là đúng thứ khách cần, tức là validation.',
    sai: [
      ['A', 'Câu A, verification, hỏi khác: ta có làm sản phẩm đúng cách không.'],
      ['C', 'Câu C, debugging, là tìm nguyên nhân và sửa lỗi.'],
      ['D', 'Câu D, hồi quy, là chạy lại test cũ sau khi sửa.'],
    ],
    nho: 'right product là validation. Product right là verification.',
  },
});

CAU('hoi-quy', {
  de: 'After fixing a bug, the team re-runs the old test cases to be sure nothing else broke. This is:',
  dich: 'Sửa lỗi xong, nhóm chạy lại các ca kiểm thử cũ để chắc không hỏng chỗ khác. Đây là gì?',
  chon: ['Unit testing', 'Regression testing', 'Beta testing', 'Load testing'],
  dung: 'B',
  vi_sao: [
    'Kiểm thử từng hàm riêng lẻ.',
    'Đúng định nghĩa của kiểm thử hồi quy.',
    'Cho người dùng thật dùng thử trước khi phát hành.',
    'Kiểm thử khả năng chịu tải.',
  ],
  nho: 'Chạy lại cái cũ là regression.',
  loi: {
    hoi: 'Sửa lỗi xong, nhóm chạy lại các ca kiểm thử cũ, để chắc không hỏng chỗ khác. Đây là gì?',
    dung: 'Câu B đúng, regression testing, kiểm thử hồi quy.',
    sai: [
      ['A', 'Câu A, unit test, là kiểm thử từng hàm riêng lẻ.'],
      ['C', 'Câu C, beta test, là cho người dùng thật dùng thử trước khi phát hành.'],
      ['D', 'Câu D, load test, là kiểm thử khả năng chịu tải.'],
    ],
    nho: 'chạy lại cái cũ là regression.',
  },
});

/* ---- chỉ có trong tài liệu PDF và đề thi thử ---- */
const diem_se = (x, y, c = 'w', r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${mau(c)}"/>`;
BAI(
  'khung',
  'Năm hoạt động khung và cách chọn mô hình',
  [],
  () =>
    [
      ['Communication', 'hiểu khách', 'y'],
      ['Planning', 'lập kế hoạch', 'b'],
      ['Modeling', 'thiết kế', 'o'],
      ['Construction', 'code và test', 'g'],
      ['Deployment', 'bàn giao', 'p'],
    ]
      .map(
        ([s, d, c], i) =>
          b(12 + i * 189, 20, 164, 88, s, { c, z: 18.5, sub: d, sz: 17 }) +
          (i < 4 ? a(179 + i * 189, 64, 198 + i * 189, 64) : ''),
      )
      .join('') +
    khung(12, 134, 920, 62, 'd', 0.08) +
    t(472, 172, 'Umbrella: rủi ro, chất lượng, cấu hình, đo lường, theo dõi tiến độ', { a: 'middle', z: 21, w: 600 }),
  {
    chi_in: true,
    ghi: `
Dự án phần mềm nào cũng có năm hoạt động khung, cùng các hoạt động bao trùm (umbrella) chạy từ đầu tới cuối, như trong hình.
|Tình huống|Mô hình nên chọn|
|Yêu cầu rõ, ít đổi|Waterfall (linear sequential)|
|Khách chưa tả được mình cần gì|Prototyping, làm bản mẫu cho khách xem|
|Cần phần lõi chạy sớm, rồi thêm dần|Incremental|
|Dự án lớn, nhiều rủi ro|Spiral|
|Yêu cầu đổi liên tục|Agile|
**Tuyên ngôn Agile** coi trọng: con người hơn quy trình và công cụ, phần mềm chạy được hơn tài liệu đầy đủ, hợp tác với khách hơn đàm phán hợp đồng, phản ứng với thay đổi hơn bám kế hoạch.
`,
  },
);

CAU('khung-hd', {
  de: 'Which list gives the five generic framework activities in order?',
  dich: 'Danh sách nào nêu đúng năm hoạt động khung theo thứ tự?',
  chon: [
    'Planning, coding, testing, selling, closing',
    'Modeling, deployment, planning, communication, construction',
    'Communication, planning, modeling, construction, deployment',
    'Risk management, reviews, measurement, reuse, documentation',
  ],
  dung: 'C',
  vi_sao: [
    'Thiếu bước trao đổi với khách, và bán hàng không phải hoạt động kỹ thuật.',
    'Đúng tên nhưng sai thứ tự. Phải hiểu khách trước đã.',
    'Hiểu khách, lên kế hoạch, thiết kế, làm, rồi bàn giao.',
    'Đây là các hoạt động bao trùm, chạy suốt dự án.',
  ],
  nho: 'Trao đổi, kế hoạch, mô hình, xây dựng, triển khai.',
  tra: ['Năm framework activities', 'Communication, planning, modeling, construction, deployment'],
  chi_in: true,
});

CAU('ban-mau', {
  de: 'The customer has a rough idea but cannot describe what the screens should do. Which model helps most?',
  dich: 'Khách có ý tưởng nhưng chưa tả được màn hình cần làm gì. Mô hình nào giúp được nhiều nhất?',
  chon: ['Waterfall', 'Formal methods', 'Prototyping', 'Component-based'],
  dung: 'C',
  vi_sao: [
    'Cần yêu cầu rõ ngay từ đầu, đúng cái khách đang thiếu.',
    'Chứng minh bằng toán, cũng cần yêu cầu rất rõ.',
    'Làm nhanh bản mẫu cho khách xem, khách góp ý rồi chỉnh.',
    'Ghép từ các thành phần có sẵn, không giúp làm rõ yêu cầu.',
  ],
  nho: 'Khách chưa rõ mình cần gì thì làm bản mẫu.',
  tra: ['Khách chưa rõ yêu cầu', 'Prototyping'],
  chi_in: true,
});

CAU('tang-dan', {
  de: 'Version 1 has login and search, version 2 adds payment, version 3 adds reports. Which model is this?',
  dich: 'Bản 1 có đăng nhập và tìm kiếm, bản 2 thêm thanh toán, bản 3 thêm báo cáo. Đây là mô hình nào?',
  chon: ['Incremental', 'Waterfall', 'Throwaway prototyping', 'Formal methods'],
  dung: 'A',
  vi_sao: [
    'Mỗi lần giao thêm một phần chạy được, phần lõi làm trước.',
    'Waterfall giao một lần duy nhất ở cuối.',
    'Bản mẫu loại này xem xong thì bỏ, không phát triển tiếp.',
    'Dùng toán để chứng minh, không nói về cách chia bản giao.',
  ],
  nho: 'Giao từng phần, thêm dần là incremental.',
  tra: ['Giao từng phần, lõi trước', 'Incremental'],
  chi_in: true,
});

CAU('tuyen-ngon', {
  de: 'In the Agile Manifesto, what is valued more than following a plan?',
  dich: 'Tuyên ngôn Agile coi trọng điều gì hơn việc bám theo kế hoạch?',
  chon: ['Complete documents', 'Contract negotiation', 'Processes and tools', 'Responding to change'],
  dung: 'D',
  vi_sao: [
    'Agile coi phần mềm chạy được quan trọng hơn tài liệu đầy đủ.',
    'Agile coi hợp tác với khách quan trọng hơn đàm phán hợp đồng.',
    'Agile coi con người và trao đổi quan trọng hơn quy trình và công cụ.',
    'Đúng cặp: phản ứng với thay đổi hơn là bám kế hoạch.',
  ],
  nho: 'Agile là sẵn sàng thay đổi.',
  tra: ['Agile, hơn bám kế hoạch', 'Responding to change'],
  chi_in: true,
});

BAI(
  'thiet-ke',
  'Thiết kế module: cohesion và coupling',
  [],
  () => {
    const m = (x, y, c, noi) => {
      const P = [
        [x + 38, y + 40],
        [x + 112, y + 40],
        [x + 38, y + 104],
        [x + 112, y + 104],
      ];
      return (
        khung(x, y, 150, 146, c, 0.07) +
        (noi
          ? [
              [0, 1],
              [0, 2],
              [1, 3],
              [2, 3],
              [0, 3],
              [1, 2],
            ]
              .map(([i, j]) => ln(...P[i], ...P[j], c, 0, 2.6))
              .join('')
          : '') +
        P.map((p) => diem_se(...p, c, 10)).join('')
      );
    };
    return (
      m(24, 54, 'g', 1) +
      m(268, 54, 'g', 1) +
      ln(174, 127, 268, 127, 'w', 0, 3) +
      t(221, 34, 'Nên: cohesion cao, coupling thấp', { a: 'middle', z: 22, c: 'g', w: 600 }) +
      m(522, 54, 'p', 0) +
      m(766, 54, 'p', 0) +
      [
        [40, 40],
        [40, 104],
        [104, 40],
        [104, 104],
      ]
        .map(([p, q]) => ln(634, 54 + p, 804, 54 + q, 'w', 0, 2.6))
        .join('') +
      ln(560, 94, 804, 158, 'w', 0, 2.6) +
      ln(560, 158, 878, 94, 'w', 0, 2.6) +
      t(719, 34, 'Tránh: cohesion thấp, coupling cao', { a: 'middle', z: 22, c: 'p', w: 600 })
    );
  },
  {
    chi_in: true,
    ghi: `
- **Cohesion** (tính kết dính): các phần bên trong có cùng lo một việc không. Càng **cao** càng tốt.
- **Coupling** (mức phụ thuộc): module dính với bao nhiêu module khác. Càng **thấp** càng tốt.
- **Information hiding**: giấu dữ liệu và cách làm bên trong, bên ngoài chỉ dùng qua giao diện. Nhờ vậy sửa bên trong không làm hỏng chỗ khác.
- **Refactoring**: sắp xếp lại code cho dễ đọc, dễ sửa, kết quả chạy giữ nguyên.
`,
  },
);

CAU('coupling', {
  de: 'Coupling describes how much a module:',
  dich: 'Coupling, tức mức phụ thuộc, cho biết điều gì về một module?',
  chon: ['focuses on a single task', 'can be made shorter', 'is tied to other modules', 'is finished on time'],
  dung: 'C',
  vi_sao: [
    'Đó là cohesion.',
    'Đó là chuyện viết code gọn.',
    'Càng dính nhiều module khác, sửa một chỗ càng dễ hỏng chỗ khác.',
    'Đó là chuyện tiến độ.',
  ],
  nho: 'Thiết kế tốt: cohesion cao, coupling thấp.',
  tra: ['Coupling', 'Connected to other modules'],
  chi_in: true,
});

CAU('giau-tt', {
  de: 'Why should a module hide its data and internal steps?',
  dich: 'Vì sao một module nên giấu dữ liệu và các bước xử lý bên trong?',
  chon: [
    'So later changes stay inside it',
    'So the program needs no testing',
    'So the program uses less memory',
    'So other teams cannot use it',
  ],
  dung: 'A',
  vi_sao: [
    'Bên ngoài chỉ dùng qua giao diện, nên không bị ảnh hưởng.',
    'Vẫn phải kiểm thử như thường.',
    'Không liên quan tới bộ nhớ.',
    'Nhóm khác vẫn dùng được, qua giao diện công khai.',
  ],
  nho: 'Giấu bên trong để sau này dễ sửa.',
  tra: ['Information hiding để', 'Dễ sửa, không ảnh hưởng chỗ khác'],
  chi_in: true,
});

CAU('refactor', {
  de: 'What does refactoring change?',
  dich: 'Refactoring, tức sắp xếp lại code, thay đổi cái gì?',
  chon: [
    'The features users see',
    'Code structure, not behavior',
    "The customer's requirements",
    'The programming language',
  ],
  dung: 'B',
  vi_sao: [
    'Tính năng giữ nguyên. Thêm tính năng là việc khác.',
    'Code dễ đọc, dễ sửa hơn, còn kết quả chạy vẫn như cũ.',
    'Yêu cầu không đổi.',
    'Đổi ngôn ngữ là viết lại từ đầu.',
  ],
  nho: 'Refactor đổi cách viết, không đổi kết quả.',
  tra: ['Refactoring', 'Đổi cấu trúc, giữ nguyên hành vi'],
  chi_in: true,
});

BAI('bao-tri', 'Kiểm thử và bảo trì', [], () => [], {
  chi_in: true,
  buoc: [],
  ghi: `
- Kiểm thử để **tìm lỗi**. Chạy qua hết các ca cũng không chứng minh được chương trình hết lỗi.
- **Hộp đen**: phân lớp tương đương (equivalence partitioning) là mỗi nhóm thử một giá trị đại diện, giá trị biên là thử ngay mép. **Hộp trắng**: đo độ phủ câu lệnh, nhánh, đường đi.
- **Kiểm thử cả hệ thống**: stress là ép quá tải tới khi hỏng, recovery xem có tự phục hồi không, security tìm lỗ hổng. **Smoke test** là chạy nhanh các chức năng chính mỗi khi có bản mới.
|Loại bảo trì|Khi nào|
|Corrective|Sửa lỗi người dùng gặp|
|Adaptive|Môi trường đổi: hệ điều hành mới, phần cứng mới, luật mới|
|Perfective|Thêm hoặc cải thiện tính năng|
|Preventive|Sửa trước để tránh lỗi về sau|
`,
});

CAU('muc-tieu', {
  de: 'What is the main goal of testing?',
  dich: 'Mục tiêu chính của kiểm thử là gì?',
  chon: [
    'To prove the program has no errors',
    'To make the code shorter',
    'To replace design reviews',
    'To find errors before the users do',
  ],
  dung: 'D',
  vi_sao: [
    'Không làm được. Chỉ cho thấy có lỗi, không cho thấy hết lỗi.',
    'Không liên quan tới độ dài code.',
    'Xem xét thiết kế vẫn cần, vì bắt lỗi sớm thì sửa rẻ hơn.',
    'Ca kiểm thử tốt là ca có khả năng lộ ra lỗi chưa ai biết.',
  ],
  nho: 'Kiểm thử để tìm lỗi, không phải để chứng minh hết lỗi.',
  tra: ['Mục tiêu của kiểm thử', 'Find errors'],
  chi_in: true,
});

CAU('hop-den', {
  de: 'A tester types values and checks the results without reading the code. This is:',
  dich: 'Người kiểm thử nhập giá trị và xem kết quả, không đọc code. Đây là kiểu kiểm thử gì?',
  chon: ['White-box testing', 'Branch coverage', 'Black-box testing', 'Code review'],
  dung: 'C',
  vi_sao: [
    'Hộp trắng phải nhìn vào code.',
    'Độ phủ nhánh là số đo của hộp trắng.',
    'Chỉ quan tâm đầu vào và đầu ra.',
    'Đọc code để soát lỗi, không chạy chương trình.',
  ],
  nho: 'Không xem code là hộp đen.',
  tra: ['Không xem code / có xem code', 'Black-box / White-box'],
  chi_in: true,
});

CAU('phan-lop', {
  de: 'Valid input is 1 to 100. You test one value below 1, one inside, and one above 100. This technique is:',
  dich: 'Giá trị hợp lệ từ 1 tới 100. Em thử một giá trị dưới 1, một giá trị bên trong, và một giá trị trên 100. Đây là kỹ thuật gì?',
  chon: ['Equivalence partitioning', 'Boundary value analysis', 'Regression testing', 'Stress testing'],
  dung: 'A',
  vi_sao: [
    'Chia đầu vào thành các nhóm giống nhau, mỗi nhóm thử một giá trị đại diện.',
    'Giá trị biên thì thử ngay mép: 0, 1, 100, 101.',
    'Chạy lại test cũ sau khi sửa code.',
    'Ép hệ thống quá tải.',
  ],
  nho: 'Mỗi nhóm một đại diện là phân lớp. Sát mép là giá trị biên.',
  tra: ['Mỗi nhóm thử một giá trị', 'Equivalence partitioning'],
  chi_in: true,
});

CAU('stress', {
  de: 'Traffic is raised far above normal until the site fails. This is:',
  dich: 'Tăng lượng truy cập vượt xa bình thường cho tới khi trang web hỏng. Đây là kiểm thử gì?',
  chon: ['Smoke testing', 'Recovery testing', 'Security testing', 'Stress testing'],
  dung: 'D',
  vi_sao: [
    'Chạy nhanh các chức năng chính mỗi khi có bản mới.',
    'Làm hỏng có chủ ý, rồi xem hệ thống có tự phục hồi không.',
    'Thử xâm nhập, tìm lỗ hổng bảo mật.',
    'Tìm giới hạn chịu đựng của hệ thống.',
  ],
  nho: 'Ép tới hỏng là stress.',
  tra: ['Ép quá tải tới khi hỏng', 'Stress testing'],
  chi_in: true,
});

CAU('adaptive', {
  de: 'After release, the app is changed so that it works on a new Android version. This maintenance is:',
  dich: 'Sau khi phát hành, ứng dụng được sửa để chạy trên bản Android mới. Đây là loại bảo trì nào?',
  chon: ['Corrective', 'Adaptive', 'Perfective', 'Preventive'],
  dung: 'B',
  vi_sao: [
    'Sửa lỗi người dùng gặp phải.',
    'Thích nghi với môi trường mới.',
    'Thêm hoặc cải thiện tính năng theo ý người dùng.',
    'Sửa trước để tránh lỗi về sau.',
  ],
  nho: 'Môi trường đổi thì adaptive.',
  tra: ['Sửa vì môi trường đổi', 'Adaptive maintenance'],
  chi_in: true,
});
