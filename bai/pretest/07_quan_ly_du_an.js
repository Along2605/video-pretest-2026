PHAN(
  'pm',
  'Quản lý dự án',
  'Phần bảy, quản lý dự án. |Khái niệm lấy từ giáo trình tiếng Anh, nên em nhớ định nghĩa theo từ khoá tiếng Anh nhé.',
);

BAI(
  'du-an',
  'Dự án và tam giác ràng buộc',
  [
    'Dự án là một nỗ lực tạm thời, có bắt đầu, có kết thúc, để tạo ra một sản phẩm riêng biệt. |Khác với vận hành, là việc lặp đi lặp lại mỗi ngày.',
    'Quản lý dự án là áp dụng kiến thức, |kỹ năng, |công cụ, |và kỹ thuật vào các hoạt động, |để đáp ứng yêu cầu dự án. Em nên thuộc nguyên câu này.',
    'Ba cấp độ. Project là một dự án. |Program là nhóm dự án liên quan nhau, quản lý chung để có thêm lợi ích. |Portfolio là toàn bộ danh mục dự án của công ty, phục vụ chiến lược.',
    'Tam giác ràng buộc, triple constraint, có ba cạnh: phạm vi, |thời gian, |chi phí. |Kéo một cạnh thì hai cạnh kia bị ảnh hưởng. Muốn thêm chức năng, thì phải thêm thời gian, hoặc thêm tiền.',
    'Ở giữa tam giác là chất lượng. |Còn giao tiếp, communications, rất quan trọng, nhưng không phải là một cạnh của tam giác.',
  ],
  () => [
    at(
      0,
      b(56, 110, 390, 120, 'Dự án', { c: 'y', z: 36, sub: 'tạm thời, kết quả riêng biệt', sz: 21 }) +
        ln(80, 290, 420, 290, 'y', 0, 6) +
        h('co', 66, 250, 44, 'g') +
        h('co', 392, 250, 44, 'p') +
        t(250, 336, 'có bắt đầu, có kết thúc', { a: 'middle', z: 22 }),
      { o: 1 },
    ),
    at(
      0.1,
      b(514, 110, 390, 120, 'Vận hành', { c: 'd', z: 36, sub: 'lặp lại mỗi ngày', sz: 21 }) +
        `<circle cx="709" cy="304" r="42" fill="none" stroke="${MAU.d}" stroke-width="5"/>` +
        di('M751 304A42 42 0 1 1 750.900 302', { t: 2, c: 'w' }) +
        t(709, 384, 'không có điểm dừng', { a: 'middle', z: 22, c: 'd' }),
      { o: 1 },
    ),
    at(
      1,
      t(480, 128, 'Project management', { a: 'middle', z: 42, c: 'y', f: 'tay', w: 700 }) +
        b(50, 180, 196, 70, 'kiến thức', { c: 'b', z: 24 }),
      { o: 2 },
    ),
    ...['kỹ năng', 'công cụ', 'kỹ thuật'].map((s, i) =>
      at(1 + (i + 1) / 10, b(272 + i * 222, 180, 196, 70, s, { c: ['g', 'o', 'p'][i], z: 24 }), { o: 2 }),
    ),
    at(
      1.4,
      [0, 1, 2, 3].map((i) => a(148 + i * 222, 256, 420 + i * 40, 346)).join('') +
        b(310, 352, 340, 84, 'đáp ứng yêu cầu dự án', { z: 26, c: 'y' }),
      { o: 2 },
    ),
    at(2, b(110, 222, 140, 62, 'Project A', { c: 'y', z: 20 }) + b(270, 222, 140, 62, 'Project B', { c: 'y', z: 20 })),
    at(
      2.1,
      khung(80, 166, 360, 144, 'b', 0.06) + t(260, 200, 'Program: nhóm liên quan', { a: 'middle', c: 'b', z: 21 }),
    ),
    at(
      2.2,
      khung(46, 92, 428, 414, 'p', 0.05) +
        t(260, 134, 'Portfolio: cả công ty', { a: 'middle', c: 'p', z: 24, w: 700 }) +
        b(110, 336, 140, 62, 'Project C', { c: 'y', z: 20 }) +
        b(270, 336, 140, 62, 'Project D', { c: 'y', z: 20 }) +
        b(190, 418, 140, 62, 'Project E', { c: 'y', z: 20 }),
    ),
    at(
      3,
      ln(706, 118, 508, 440, 'b', 0, 7) +
        t(586, 240, 'Phạm vi', { a: 'end', z: 23, w: 700, c: 'b' }) +
        t(568, 266, 'scope', { a: 'end', z: 19, c: 'd' }),
    ),
    at(
      3.1,
      ln(706, 118, 904, 440, 'g', 0, 7) +
        t(808, 240, 'Thời gian', { z: 23, w: 700, c: 'g' }) +
        t(826, 266, 'time', { z: 19, c: 'd' }),
    ),
    at(3.2, ln(508, 440, 904, 440, 'o', 0, 7) + t(706, 476, 'Chi phí (cost)', { a: 'middle', z: 26, w: 700, c: 'o' })),
    at(
      3.3,
      di('M706 118L904 440L508 440L706 118', { t: 4, c: 'w', r: 9 }) +
        t(706, 398, 'kéo một, lệch hai', { a: 'middle', z: 20, c: 'y' }),
      { o: 4 },
    ),
    at(4, t(706, 350, 'Chất lượng', { a: 'middle', z: 27, c: 'y', w: 700 }), { f: 'pop' }),
    at(4.1, t(706, 518, 'communications: nằm ngoài', { a: 'middle', z: 21, c: 'p' })),
  ],
  {
    buoc: [4.1],
    ghi: `
**Dự án** là nỗ lực tạm thời, có bắt đầu, có kết thúc, tạo ra một kết quả riêng biệt. Khác với **vận hành** là việc lặp lại mỗi ngày.
- **Project management** là áp dụng kiến thức, kỹ năng, công cụ và kỹ thuật vào hoạt động dự án để đáp ứng yêu cầu.
- **Program** là nhóm dự án liên quan, quản lý chung. **Portfolio** là toàn bộ danh mục dự án của công ty, phục vụ chiến lược.
- **Triple constraint** có ba cạnh: scope, time, cost. Kéo một cạnh thì hai cạnh kia bị ảnh hưởng. Communications quan trọng nhưng không phải một cạnh.
`,
  },
);

BAI(
  'pham-vi',
  'Phạm vi và WBS',
  [
    'Scope, phạm vi, là tất cả công việc cần làm để tạo ra sản phẩm, cùng với các quy trình để tạo ra chúng. |Deliverable là thứ bàn giao được: phần mềm, tài liệu, bản thiết kế.',
    'WBS, work breakdown structure, là cấu trúc phân rã công việc. Lấy cả dự án chẻ nhỏ dần, theo hướng sản phẩm bàn giao. |Nó xác định toàn bộ phạm vi: cái gì không có trong WBS là không làm.',
    'Mức nhỏ nhất gọi là work package, gói công việc, đủ nhỏ để ước lượng và giao cho người. |Còn WBS dictionary là cuốn từ điển mô tả chi tiết từng mục.',
    'Quy trình phạm vi gồm: lập kế hoạch, |thu thập yêu cầu, |xác định phạm vi, |tạo WBS, |xác nhận phạm vi, |và kiểm soát phạm vi.',
    'Scope validation, xác nhận phạm vi, là lúc khách hàng kiểm tra sản phẩm và ký nhận. |Sách cũ gọi bước này là scope verification. |Còn control scope là chống scope creep, tức phạm vi cứ phình ra.',
  ],
  () => [
    at(
      0,
      vong(300, 250, 220, 130, 'b') +
        t(300, 240, 'Scope', { a: 'middle', z: 48, c: 'b', w: 700 }) +
        t(300, 286, 'mọi việc phải làm', { a: 'middle', z: 22 }),
      { o: 1 },
    ),
    at(
      0.1,
      h('tep', 620, 150, 90, 'y') +
        h('banh', 740, 150, 90, 'g') +
        h('but', 680, 270, 80, 'o') +
        t(720, 400, 'Deliverable: thứ bàn giao được', { a: 'middle', z: 22, c: 'y' }),
      { o: 1 },
    ),
    at(
      1,
      b(330, 86, 300, 62, 'Website bán hàng', { c: 'y', z: 24 }) +
        [
          ['Giao diện', 'b', 150],
          ['Backend', 'g', 480],
          ['Kiểm thử', 'p', 810],
        ]
          .map(([s, c, x]) => a(480, 150, x, 190, { h: 0 }) + b(x - 95, 192, 190, 54, s, { c, z: 21 }))
          .join('') +
        [
          [76, 'Trang chủ', 'b', 150],
          [224, 'Giỏ hàng', 'b', 150],
          [406, 'API đơn', 'g', 480],
          [554, 'Database', 'g', 480],
          [736, 'Viết test', 'p', 810],
          [884, 'Chạy test', 'p', 810],
        ]
          .map(([x, s, c, q]) => a(q, 248, x, 284, { h: 0, c: 'd' }) + b(x - 68, 286, 136, 52, s, { c, z: 19 }))
          .join(''),
    ),
    at(1.1, t(480, 410, 'không có trong WBS = không làm', { a: 'middle', z: 28, c: 'y', f: 'tay' }), { o: 2 }),
    at(
      2,
      [76, 224, 406, 554, 736, 884]
        .map(
          (x) =>
            `<path d="M${x - 73} 281H${x + 73}V343H${x - 73}Z" fill="none" stroke="${MAU.y}" stroke-width="4" stroke-linejoin="round"/>`,
        )
        .join('') + t(480, 400, 'work package: gói nhỏ nhất, giao được cho người', { a: 'middle', c: 'y', z: 23 }),
      { o: 3 },
    ),
    at(2.1, h('sach', 250, 424, 72, 'd') + t(344, 470, 'WBS dictionary: giải thích từng mục', { z: 22, c: 'd' }), {
      o: 3,
    }),
    ...['Lập kế hoạch', 'Thu thập yêu cầu', 'Xác định phạm vi', 'Tạo WBS', 'Xác nhận', 'Kiểm soát'].map((s, i) =>
      at(
        3 + i / 10,
        b(16 + i * 156, 374, 142, 66, s, { z: 18, c: i == 4 ? 'g' : 'd' }) +
          (i < 5 ? a(159 + i * 156, 407, 171 + i * 156, 407) : ''),
      ),
    ),
    at(
      4,
      vong(711, 407, 84, 46, 'g') +
        h('nguoi', 410, 454, 60, 'g') +
        t(484, 482, 'khách kiểm tra, ký nhận', { c: 'g', z: 22 }) +
        t(484, 513, '= scope validation', { c: 'g', z: 23, w: 700 }),
    ),
    at(4.1, t(392, 500, 'sách cũ: verification', { a: 'end', z: 20, c: 'd' }), {}),
    at(
      4.2,
      vong(867, 407, 84, 46, 'p') +
        t(867, 482, 'chống phình', { a: 'middle', z: 20, c: 'p' }) +
        t(867, 509, 'phạm vi', { a: 'middle', z: 20, c: 'p' }),
    ),
  ],
  {
    buoc: [4.2],
    ghi: `
- **Scope** là toàn bộ công việc để tạo ra sản phẩm, cùng các quy trình tạo ra chúng. **Deliverable** là thứ bàn giao được.
- **WBS** (work breakdown structure) chẻ nhỏ dự án theo hướng sản phẩm bàn giao, xác định toàn bộ phạm vi: không có trong WBS là không làm.
- **Work package** là mức nhỏ nhất trong WBS. **WBS dictionary** là cuốn từ điển mô tả từng mục.
- **Scope validation** là lúc khách kiểm tra và ký nhận, sách cũ gọi là verification. **Control scope** là chống phạm vi phình ra (scope creep).
`,
  },
);

BAI(
  'thoi-gian',
  'Quản lý thời gian và đường găng',
  [
    'Quản lý thời gian đi theo thứ tự: xác định hoạt động, |sắp trình tự, |ước lượng thời gian, |lập lịch, |rồi kiểm soát lịch.',
    'Bước đầu tiên, defining activities, cho ra danh sách hoạt động, thuộc tính hoạt động, và danh sách cột mốc. |Trình tự thì ra sơ đồ mạng. |Ước lượng tài nguyên thì ra danh sách tài nguyên cần có.',
    'Giờ tới đường găng, critical path. Ta có sơ đồ mạng, mỗi ô là một việc, kèm số ngày.',
    'Đường thứ nhất đi phía trên. |3 cộng 4 cộng 2, bằng 9 ngày.',
    'Đường thứ hai đi phía dưới. |3 cộng 6 cộng 2, bằng 11 ngày. |Đây là đường dài nhất, gọi là đường găng. Dự án ngắn nhất cũng phải 11 ngày. |Trễ một việc trên đường găng là trễ cả dự án.',
    'Việc B được phép trễ 2 ngày mà không sao. |Khoảng đó gọi là slack, hay float. Việc trên đường găng có slack bằng 0.',
    'Phân biệt: CPM dùng một con số thời gian cho mỗi việc. |PERT dùng ba con số: lạc quan, thường gặp, bi quan. |Biểu đồ Gantt là thanh ngang trên lịch. |Crashing là thêm tiền, thêm người để rút ngắn. |Fast tracking là làm song song.',
  ],
  () => {
    const nd = (x, y, s, n, c = 'w') => b(x, y, 130, 80, s, { c, z: 30, sub: n + ' ngày', sz: 19 });
    return [
      ...['Xác định hoạt động', 'Sắp trình tự', 'Ước lượng', 'Lập lịch', 'Kiểm soát'].map((s, i) =>
        at(
          i / 10,
          b(30 + i * 184, 92, 164, 66, s, { z: 20, c: i ? 'd' : 'y' }) +
            (i < 4 ? a(196 + i * 184, 125, 210 + i * 184, 125) : ''),
          { o: 2 },
        ),
      ),
      at(
        1,
        b(36, 220, 280, 150, 'Defining activities', {
          c: 'y',
          z: 24,
          sub: 'activity list, attributes, milestone list',
          sz: 20,
        }),
        { o: 2 },
      ),
      at(1.1, b(340, 220, 280, 150, 'Sequencing', { c: 'b', z: 24, sub: 'sơ đồ mạng (network diagram)', sz: 20 }), {
        o: 2,
      }),
      at(
        1.2,
        b(644, 220, 280, 150, 'Estimating resources', { c: 'g', z: 24, sub: 'tài nguyên cho từng việc', sz: 20 }),
        { o: 2 },
      ),
      at(
        2,
        nd(70, 218, 'A', 3) +
          nd(370, 108, 'B', 4) +
          nd(370, 328, 'C', 6) +
          nd(670, 218, 'D', 2) +
          a(204, 240, 364, 152) +
          a(204, 276, 364, 364) +
          a(504, 152, 664, 240) +
          a(504, 364, 664, 276),
      ),
      at(3, di('M135 258L435 148L735 258', { c: 'b', t: 2.8, r: 9 })),
      at(
        3.1,
        `<path d="M140 208L366 122" stroke="${MAU.b}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M506 122L732 208" stroke="${MAU.b}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
          t(818, 140, '3 + 4 + 2 = 9', { z: 0 }) +
          t(700, 118, '3 + 4 + 2 = 9', { z: 27, c: 'b', f: 'mono' }),
      ),
      at(4, di('M135 258L435 368L735 258', { c: 'p', t: 3.2, r: 9 }), { o: 6 }),
      at(
        4.1,
        `<path d="M140 308L366 398" stroke="${MAU.p}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M506 398L732 308" stroke="${MAU.p}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
          t(700, 398, '3 + 6 + 2 = 11', { z: 27, c: 'p', f: 'mono', w: 700 }),
      ),
      at(
        4.2,
        [
          [70, 218],
          [370, 328],
          [670, 218],
        ]
          .map(
            ([x, y]) =>
              `<rect x="${x - 6}" y="${y - 6}" width="142" height="92" rx="10" fill="none" stroke="${MAU.p}" stroke-width="5"/>`,
          )
          .join('') + t(435, 470, 'đường dài nhất = đường găng', { a: 'middle', z: 30, c: 'p', f: 'tay' }),
        {},
      ),
      at(4.3, t(435, 512, 'trễ một việc ở đây = trễ cả dự án', { a: 'middle', z: 21 }), { o: 5 }),
      at(
        5,
        mv({ 5: [0, 0] }, vong(435, 148, 88, 54, 'g')) + t(435, 232, 'được trễ 2 ngày', { a: 'middle', z: 21, c: 'g' }),
        { o: 6 },
      ),
      at(5.1, t(435, 512, 'slack = 11 - 9 = 2', { a: 'middle', z: 24, c: 'g', f: 'mono' }), { o: 6 }),
      at(6, khung(16, 424, 928, 104, 'd', 0.9) + '', { f: 'mo' }),
      ...[
        ['CPM', '1 con số', 'p'],
        ['PERT', 'lạc quan, thường, bi quan', 'y'],
        ['Gantt', 'thanh trên lịch', 'b'],
        ['Crashing', 'thêm tiền, người', 'o'],
        ['Fast tracking', 'làm song song', 'g'],
      ].map(([s, d, c], i) => at(6 + i / 10, b(26 + i * 183, 432, 174, 88, s, { c, z: 22, sub: d, sz: 17 }))),
    ].map((s) =>
      s
        .replace(/<text x="818"[^]*?<\/text>/, '')
        .replace(/fill="#a3bdb3" fill-opacity="0.9"/, 'fill="#1d4238" fill-opacity="1"'),
    );
  },
  {
    buoc: [5.1],
    ghi: `
- Thứ tự: xác định hoạt động, sắp trình tự, ước lượng, lập lịch, kiểm soát. **Defining activities** cho ra activity list, activity attributes, milestone list. **Sequencing** cho ra sơ đồ mạng.
- **Đường găng** (critical path) là đường **dài nhất** trên sơ đồ mạng, cho biết dự án ngắn nhất mất bao lâu. Trễ một việc trên đường này là trễ cả dự án.
- **Slack** (float) là khoảng được phép trễ. Việc trên đường găng có slack bằng 0.
- **CPM** dùng một con số cho mỗi việc. **PERT** dùng ba: (lạc quan + 4 x thường gặp + bi quan) / 6. **Gantt** là thanh ngang trên lịch.
- **Crashing** là thêm tiền, thêm người để rút ngắn. **Fast tracking** là làm song song.
`,
  },
);

CAU('pert', {
  de: 'PERT: optimistic = 2, most likely = 5, pessimistic = 8 days. The expected time is:',
  dich: 'Lạc quan 2 ngày, thường gặp 5 ngày, bi quan 8 ngày. PERT cho kết quả bao nhiêu?',
  chon: ['4 days', '5 days', '6 days', '15 days'],
  dung: 'B',
  vi_sao: [
    'Tính sai trọng số.',
    '(2 + 4 x 5 + 8) / 6 = 30 / 6 = 5.',
    'Quên nhân 4 cho giá trị thường gặp hoặc chia sai.',
    'Đó là tổng ba số.',
  ],
  nho: '(lạc quan + 4 x thường gặp + bi quan) / 6.',
  loi: {
    hoi: 'Em tính thử. Lạc quan 2 ngày, thường gặp 5 ngày, bi quan 8 ngày. PERT cho kết quả bao nhiêu?',
    dung: 'Câu B đúng, 5 ngày. 2 cộng 4 nhân 5 cộng 8, bằng 30. Chia cho 6, bằng 5.',
    sai: [
      ['AC', 'Ra 4 hoặc 6 ngày là do nhân sai trọng số, hoặc chia sai.'],
      ['D', 'Còn 15 là tổng ba số, quên nhân và quên chia.'],
    ],
    nho: 'lạc quan, cộng bốn lần thường gặp, cộng bi quan, tất cả chia 6.',
  },
});

BAI(
  'nhan-luc',
  'Ai làm việc gì: RAM và RACI',
  [
    'Có danh sách việc trong WBS rồi, giờ phải biết ai làm. |Bảng nối công việc với người chịu trách nhiệm gọi là RAM, ma trận phân công trách nhiệm.',
    'Dạng phổ biến nhất là RACI. R là người trực tiếp làm. |A là người chịu trách nhiệm cuối cùng, mỗi việc chỉ một người. |C là người được hỏi ý kiến. |I là người được báo tin.',
    'Đừng nhầm với hai biểu đồ khác. |Resource histogram là biểu đồ cột, cho thấy cần bao nhiêu người theo từng tháng. |Organizational chart là sơ đồ tổ chức, cho thấy ai là sếp của ai.',
  ],
  () => [
    at(
      0,
      khung(36, 90, 560, 264, 'w', 0.04) +
        ['Thiết kế UI', 'Viết API', 'Kiểm thử']
          .map((s, r) => t(58, 192 + r * 60, s, { z: 23 }) + ln(46, 150 + r * 60, 586, 150 + r * 60, 'd'))
          .join('') +
        ['An', 'Bình', 'Chi', 'Dũng'].map((s, i) => t(272 + i * 92, 132, s, { a: 'middle', z: 23, c: 'y' })).join(''),
    ),
    at(
      0.1,
      t(780, 190, 'RAM', { a: 'middle', z: 54, c: 'y', w: 700 }) +
        t(780, 232, 'ma trận phân công', { a: 'middle', z: 22 }),
      { o: 1 },
    ),
    ...[
      ['R', 'trực tiếp làm', 'g'],
      ['A', 'chịu trách nhiệm cuối', 'p'],
      ['C', 'được hỏi ý kiến', 'b'],
      ['I', 'được báo tin', 'd'],
    ].map(([k, s, c], i) =>
      at(
        1 + i / 10,
        t(622, 146 + i * 58, k, { z: 36, c, w: 700 }) +
          t(664, 144 + i * 58, s, { z: 23 }) +
          ['RACI', 'ARIC', 'IARC']
            .map((r, q) =>
              [...r]
                .map((x, j) => (x == k ? t(272 + j * 92, 195 + q * 60, k, { a: 'middle', z: 32, w: 700, c }) : ''))
                .join(''),
            )
            .join(''),
      ),
    ),
    at(
      2.1,
      ln(56, 512, 372, 512, 'w') +
        [46, 74, 98, 64, 34]
          .map(
            (v, i) =>
              `<path d="M${80 + i * 56} 510V${510 - v}H${118 + i * 56}V510Z" fill="${MAU.o}" fill-opacity=".55" stroke="${MAU.o}" stroke-width="2.4"/>`,
          )
          .join('') +
        t(214, 396, 'Resource histogram', { a: 'middle', c: 'o', z: 22, w: 700 }) +
        t(400, 470, 'bao nhiêu người', { z: 20, c: 'd' }),
    ),
    at(
      2.2,
      t(760, 396, 'Organizational chart', { a: 'middle', c: 'b', z: 22, w: 700 }) +
        b(690, 408, 140, 42, 'Giám đốc', { z: 18, c: 'b' }) +
        a(760, 452, 680, 476, { h: 0 }) +
        a(760, 452, 840, 476, { h: 0 }) +
        b(606, 478, 146, 42, 'Trưởng nhóm', { z: 17, c: 'b' }) +
        b(768, 478, 146, 42, 'Kế toán', { z: 17, c: 'b' }),
    ),
  ],
  {
    buoc: [2.2],
    ghi: `
- **RAM** (responsibility assignment matrix) nối công việc trong WBS với người chịu trách nhiệm. Dạng phổ biến nhất là **RACI**. Mỗi việc chỉ có một chữ A.
- **Resource histogram** cho thấy cần bao nhiêu người theo thời gian. **Organizational chart** cho thấy ai là sếp của ai. Cả hai không cho biết ai làm việc nào.
`,
  },
);

BAI(
  'evm',
  'Đo tiến độ và chi phí: SPI, CPI',
  [
    'Earned value management giúp em biết dự án đang nhanh hay chậm, tốn hay tiết kiệm. Có ba con số gốc. |PV là giá trị kế hoạch, đáng lẽ phải làm xong. |EV là giá trị thực làm được. |AC là số tiền thật đã chi.',
    'SPI, chỉ số tiến độ, bằng EV chia PV. |Lớn hơn 1 là làm nhanh hơn kế hoạch, nhỏ hơn 1 là trễ.',
    'CPI, chỉ số chi phí, bằng EV chia AC. |Lớn hơn 1 là tiết kiệm. Nhỏ hơn 1 là vượt ngân sách, bỏ ra một đồng mà chỉ thu được chưa tới một đồng giá trị.',
    'Ví dụ: SPI 120 phần trăm, tức là [[1,2|1 phẩy 2]], nhanh hơn kế hoạch. |CPI 80 phần trăm, tức [[0,8|0 phẩy 8]], vượt ngân sách. |Kết luận: ahead of schedule, over budget.',
    'Mẹo: cả hai chỉ số, lớn hơn 1 là tốt, nhỏ hơn 1 là xấu. |S là schedule, C là cost, và EV luôn nằm trên tử số.',
  ],
  () => {
    const G = (x, k, kk, v, ten, l1, l2, kl) => {
      const g = Math.PI * (1 - (v - 0.5));
      return (
        at(
          k,
          `<path d="M${x - 116} 408A116 116 0 0 1 ${x} 292" fill="none" stroke="${MAU.p}" stroke-width="20"/><path d="M${x} 292A116 116 0 0 1 ${x + 116} 408" fill="none" stroke="${MAU.g}" stroke-width="20"/>` +
            t(x - 126, 442, '0,5', { a: 'middle', z: 18, c: 'd' }) +
            t(x, 274, '1', { a: 'middle', z: 24, w: 700 }) +
            t(x + 126, 442, '1,5', { a: 'middle', z: 18, c: 'd' }) +
            t(x - 94, 388, l1, { z: 19, c: 'p' }) +
            t(x + 94, 388, l2, { a: 'end', z: 19, c: 'g' }),
        ) +
        at(
          kk,
          `<path d="M${x} 408L${x + 94 * Math.cos(g)} ${408 - 94 * Math.sin(g)}" stroke="${MAU.y}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="408" r="10" fill="${MAU.y}"/>` +
            t(x, 462, ten, { a: 'middle', z: 28, w: 700, f: 'mono' }) +
            t(x, 502, kl, { a: 'middle', z: 24, c: v > 1 ? 'g' : 'p', w: 700 }),
        )
      );
    };
    return [
      at(0, t(480, 280, 'nhanh hay chậm?  tốn hay tiết kiệm?', { a: 'middle', z: 34, f: 'tay', c: 'y' }), { o: 1 }),
      at(0.1, b(46, 90, 276, 98, 'PV', { c: 'b', z: 34, sub: 'đáng lẽ phải xong', sz: 20 })),
      at(0.2, b(342, 90, 276, 98, 'EV', { c: 'y', z: 34, sub: 'thực tế làm được', sz: 20 })),
      at(0.3, b(638, 90, 276, 98, 'AC', { c: 'o', z: 34, sub: 'tiền thật đã chi', sz: 20 })),
      at(1, t(250, 236, 'SPI = EV / PV', { a: 'middle', z: 30, f: 'mono', c: 'b' })),
      at(2, t(710, 236, 'CPI = EV / AC', { a: 'middle', z: 30, f: 'mono', c: 'o' })),
      G(250, 1.1, 3, 1.2, '1,20', 'trễ', 'nhanh', 'nhanh hơn kế hoạch'),
      G(710, 2.1, 3.1, 0.8, '0,80', 'vượt', 'lời', 'vượt ngân sách'),
      at(
        3.2,
        t(480, 340, 'ahead', { a: 'middle', z: 25, c: 'g', w: 700 }) +
          t(480, 372, 'over budget', { a: 'middle', z: 25, c: 'p', w: 700 }),
        { o: 4 },
      ),
      at(
        4,
        t(480, 340, '> 1 tốt', { a: 'middle', z: 30, c: 'g', f: 'tay', w: 700 }) +
          t(480, 382, '< 1 xấu', { a: 'middle', z: 30, c: 'p', f: 'tay', w: 700 }),
      ),
      at(4.1, vong(480, 140, 152, 62, 'w')),
    ];
  },
  {
    buoc: [4.1],
    ghi: `
Ba con số gốc: **PV** là giá trị đáng lẽ phải làm xong, **EV** là giá trị thực làm được, **AC** là tiền thật đã chi. S là schedule, C là cost, và EV luôn nằm trên tử số.

Ví dụ: SPI 120% là nhanh hơn kế hoạch (ahead of schedule), CPI 80% là vượt ngân sách (over budget), vì bỏ ra một đồng mà thu về chưa tới một đồng giá trị.
`,
  },
);

CAU('evm', {
  de: 'EV = 80, PV = 100, AC = 70. The project is:',
  dich: 'EV = 80, PV = 100, AC = 70. Dự án đang thế nào?',
  chon: [
    'Ahead of schedule, under budget',
    'Behind schedule, under budget',
    'Behind schedule, over budget',
    'Ahead of schedule, over budget',
  ],
  dung: 'B',
  vi_sao: [
    'Làm được 80 trong khi kế hoạch 100, không thể nhanh.',
    'SPI = 80 / 100 = 0,8: trễ. CPI = 80 / 70, khoảng 1,14: tiết kiệm.',
    'CPI lớn hơn 1 nên không vượt ngân sách.',
    'Ngược cả hai vế.',
  ],
  nho: 'EV luôn ở trên tử.',
  loi: {
    hoi: 'Em tự tính thử. EV bằng 80, PV bằng 100, AC bằng 70. Dự án đang thế nào?',
    dung: 'Câu B đúng. SPI bằng 80 chia 100, là [[0,8|0 phẩy 8]], trễ. CPI bằng 80 chia 70, khoảng [[1,14|1 phẩy 14]], tiết kiệm.',
    sai: [
      ['AD', 'Câu A và câu D nói dự án nhanh, là sai, vì mới làm được 80 trong khi kế hoạch là 100.'],
      ['C', 'Câu C sai vế sau. CPI lớn hơn 1 nên không vượt ngân sách.'],
    ],
    nho: 'EV luôn nằm trên tử số.',
  },
});

/* ---- chỉ có trong tài liệu PDF và đề thi thử ---- */
const diem_pm = (x, y, c = 'w', r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${mau(c)}"/>`;
BAI(
  'khoi-dong',
  'Dự án, bên liên quan và năm nhóm quy trình',
  [],
  () =>
    [
      ['Initiating', 'khởi động', 'y'],
      ['Planning', 'lập kế hoạch', 'b'],
      ['Executing', 'thực hiện', 'g'],
      ['Closing', 'kết thúc', 'p'],
    ]
      .map(
        ([s, d, c], i) =>
          b(20 + i * 236, 20, 200, 88, s, { c, z: 25, sub: d, sz: 19 }) +
          (i < 3 ? a(224 + i * 236, 64, 250 + i * 236, 64) : ''),
      )
      .join('') +
    khung(20, 134, 908, 62, 'd', 0.08) +
    t(474, 173, 'Monitoring and controlling: theo dõi và kiểm soát suốt dự án', { a: 'middle', z: 22, c: 'w', w: 600 }),
  {
    chi_in: true,
    ghi: `
- **Dự án** là việc tạm thời, có bắt đầu, có kết thúc, tạo ra thứ mới. **Vận hành** (operations) là việc lặp đi lặp lại.
- **Project charter** là văn bản chính thức cho phép dự án bắt đầu và trao quyền cho người quản lý.
- **Stakeholder** là bất kỳ ai tham gia hoặc bị ảnh hưởng: khách hàng, người dùng, nhóm làm, nhà cung cấp, cả người phản đối.
- Năm nhóm quy trình như trong hình. **Executing** thường tốn nhiều người, thời gian và tiền nhất.
`,
  },
);

CAU('du-an', {
  de: 'Which of these is a project, not daily operations?',
  dich: 'Việc nào dưới đây là dự án, không phải vận hành hằng ngày?',
  chon: [
    'Answering support tickets every day',
    'Paying salaries at the end of each month',
    'Backing up the server every night',
    'Building a new booking website by June',
  ],
  dung: 'D',
  vi_sao: [
    'Lặp lại mỗi ngày, là vận hành.',
    'Lặp lại mỗi tháng, là vận hành.',
    'Lặp lại mỗi đêm, là vận hành.',
    'Có hạn kết thúc và tạo ra một sản phẩm mới.',
  ],
  nho: 'Dự án thì tạm thời và tạo ra thứ mới.',
  tra: ['Dự án khác vận hành', 'Tạm thời, tạo ra thứ mới'],
  chi_in: true,
});

CAU('program', {
  de: 'Related projects managed together for more benefits form a:',
  dich: 'Các dự án liên quan được quản lý chung để có thêm lợi ích thì gọi là gì?',
  chon: ['Portfolio', 'Program', 'Project phase', 'Work package'],
  dung: 'B',
  vi_sao: [
    'Toàn bộ dự án của công ty, chọn theo chiến lược, không cần liên quan nhau.',
    'Nhóm dự án liên quan, quản lý chung.',
    'Một giai đoạn bên trong một dự án.',
    'Phần việc nhỏ nhất trong WBS.',
  ],
  nho: 'Liên quan nhau và quản lý chung là program.',
  tra: ['Nhóm dự án liên quan', 'Program'],
  chi_in: true,
});

CAU('charter', {
  de: 'Which document formally starts a project?',
  dich: 'Văn bản nào chính thức cho phép dự án bắt đầu?',
  chon: ['Project charter', 'Work breakdown structure', 'Status report', 'Gantt chart'],
  dung: 'A',
  vi_sao: [
    'Điều lệ dự án, được ký ở bước khởi động.',
    'Cây phân rã công việc, làm ở bước lập kế hoạch.',
    'Báo cáo tình hình khi dự án đang chạy.',
    'Biểu đồ lịch trình.',
  ],
  nho: 'Project charter là giấy khai sinh của dự án.',
  tra: ['Cho phép dự án bắt đầu', 'Project charter'],
  chi_in: true,
});

CAU('executing', {
  de: 'Which process group usually takes the most time and money?',
  dich: 'Nhóm quy trình nào thường tốn nhiều thời gian và tiền nhất?',
  chon: ['Initiating', 'Planning', 'Executing', 'Closing'],
  dung: 'C',
  vi_sao: [
    'Chỉ xác định dự án và xin phê duyệt.',
    'Rất quan trọng, nhưng mới là trên giấy.',
    'Đây là lúc làm ra sản phẩm.',
    'Bàn giao và rút kinh nghiệm, khá ngắn.',
  ],
  nho: 'Executing là lúc làm thật, nên tốn nhất.',
  tra: ['Nhóm quy trình tốn nhất', 'Executing'],
  chi_in: true,
});

CAU('stakeholder', {
  de: 'Who is a stakeholder of a project?',
  dich: 'Ai là stakeholder, tức bên liên quan, của một dự án?',
  chon: [
    'Only the person who pays for it',
    'Only the members of the project team',
    'Only the managers of the company',
    'Anyone involved in it or affected by it',
  ],
  dung: 'D',
  vi_sao: [
    'Người trả tiền là một bên liên quan, nhưng không phải duy nhất.',
    'Nhóm dự án cũng mới là một phần.',
    'Quản lý cũng mới là một phần.',
    'Gồm cả khách hàng, người dùng, nhà cung cấp, và người phản đối dự án.',
  ],
  nho: 'Stakeholder là ai tham gia hoặc bị ảnh hưởng.',
  tra: ['Stakeholder', 'Ai tham gia hoặc bị ảnh hưởng'],
  chi_in: true,
});

BAI(
  'cong-thuc',
  'Rút ngắn lịch và công thức chi phí',
  [],
  () => {
    const x = (d) => 200 + d * 62,
      o = (d, y, n, s, c) => b(x(d), y, n * 62 - 4, 44, s, { c, z: 19 });
    return (
      t(180, 48, 'Kế hoạch gốc', { a: 'end', z: 20, w: 600 }) +
      o(0, 20, 4, 'Thiết kế', 'b') +
      o(4, 20, 6, 'Code', 'g') +
      t(180, 118, 'Crashing', { a: 'end', z: 20, w: 600 }) +
      o(0, 90, 4, 'Thiết kế', 'b') +
      o(4, 90, 4, 'Code, thêm người', 'g') +
      t(180, 188, 'Fast tracking', { a: 'end', z: 20, w: 600 }) +
      o(0, 160, 4, 'Thiết kế', 'b') +
      o(2, 208, 6, 'Code bắt đầu sớm', 'g') +
      ln(x(8), 76, x(8), 268, 'p', 1) +
      ln(x(10), 12, x(10), 268, 'd', 1) +
      a(x(10) - 4, 236, x(8) + 6, 236, { c: 'p' }) +
      t(x(9), 262, 'sớm 2 ngày', { a: 'middle', z: 18, c: 'p' })
    );
  },
  {
    chi_in: true,
    ghi: `
- **Work package** là mức thấp nhất của WBS. **Milestone** là một cột mốc, thời lượng bằng 0.
- **Scope creep** là phạm vi cứ phình ra từng chút mà không được kiểm soát.
- **Crashing**: thêm người, thêm tiền để xong sớm. **Fast tracking**: cho hai việc chạy chồng lên nhau.
|Đại lượng|Công thức|Đọc kết quả|
|CV, cost variance|EV - AC|Âm là vượt ngân sách|
|SV, schedule variance|EV - PV|Âm là trễ|
|CPI|EV / AC|Dưới 1 là vượt ngân sách|
|SPI|EV / PV|Dưới 1 là trễ|
`,
  },
);

CAU('work-package', {
  de: 'What is the lowest level of a WBS called?',
  dich: 'Mức thấp nhất của WBS gọi là gì?',
  chon: ['Milestone', 'Work package', 'Baseline', 'Scope statement'],
  dung: 'B',
  vi_sao: [
    'Cột mốc trên lịch, không phải phần việc.',
    'Đủ nhỏ để ước lượng và giao cho người làm.',
    'Bản kế hoạch đã duyệt, dùng để so sánh về sau.',
    'Văn bản mô tả phạm vi, không nằm trong cây.',
  ],
  nho: 'Đáy của WBS là work package.',
  tra: ['Mức thấp nhất của WBS', 'Work package'],
  chi_in: true,
});

CAU('milestone', {
  de: '"Beta released on 15 May" marks an important point and has no duration. On a schedule it is a:',
  dich: '"Phát hành bản beta ngày 15 tháng 5" đánh dấu một thời điểm quan trọng và không có thời lượng. Trên lịch, đây là gì?',
  chon: ['Milestone', 'Activity', 'Critical path', 'Float'],
  dung: 'A',
  vi_sao: [
    'Cột mốc, thời lượng bằng 0.',
    'Hoạt động thì phải có thời gian thực hiện.',
    'Chuỗi việc dài nhất trên sơ đồ mạng.',
    'Khoảng thời gian được phép trễ.',
  ],
  nho: 'Milestone là một thời điểm, không phải một việc.',
  tra: ['Thời điểm quan trọng, thời lượng 0', 'Milestone'],
  chi_in: true,
});

CAU('creep', {
  de: 'The customer keeps adding small features and the project keeps growing. This is:',
  dich: 'Khách cứ xin thêm từng tính năng nhỏ, dự án cứ phình ra. Hiện tượng này gọi là gì?',
  chon: ['Scope validation', 'Crashing', 'Scope creep', 'Fast tracking'],
  dung: 'C',
  vi_sao: [
    'Khách kiểm tra và ký nhận sản phẩm.',
    'Thêm người, thêm tiền để rút ngắn lịch.',
    'Phạm vi tăng dần mà không được kiểm soát.',
    'Cho các việc nối tiếp chạy chồng lên nhau.',
  ],
  nho: 'Creep là bò lan ra. Chặn bằng control scope.',
  tra: ['Phạm vi cứ phình ra', 'Scope creep'],
  chi_in: true,
});

CAU('fast', {
  de: 'Coding starts before the design is finished, so the project can end earlier. This technique is:',
  dich: 'Bắt đầu viết code khi thiết kế chưa xong, để dự án kết thúc sớm hơn. Kỹ thuật này gọi là gì?',
  chon: ['Crashing', 'Fast tracking', 'Scope creep', 'PERT'],
  dung: 'B',
  vi_sao: [
    'Crashing rút ngắn bằng cách thêm người, thêm tiền.',
    'Cho hai việc vốn nối tiếp chạy chồng lên nhau.',
    'Phạm vi phình ra, không phải cách rút ngắn lịch.',
    'Cách ước lượng thời gian bằng ba con số.',
  ],
  nho: 'Crashing tốn thêm tiền, fast tracking dễ phải làm lại.',
  tra: ['Thêm người / làm chồng việc', 'Crashing / Fast tracking'],
  chi_in: true,
});

CAU('cv', {
  de: 'EV = 50 and AC = 60. What is the cost variance (CV)?',
  dich: 'EV bằng 50, AC bằng 60. Chênh lệch chi phí CV là bao nhiêu?',
  chon: ['10, under budget', '110, over budget', '-10, behind schedule', '-10, over budget'],
  dung: 'D',
  vi_sao: [
    'Trừ ngược. Phải lấy EV trừ AC.',
    'CV là phép trừ, không phải phép cộng.',
    'Con số đúng, nhưng nhanh hay chậm phải xem SV = EV - PV.',
    '50 - 60 = -10. Số âm là tiêu nhiều hơn giá trị làm được.',
  ],
  nho: 'CV = EV - AC, SV = EV - PV. Số âm là xấu.',
  tra: ['Cost variance', 'EV - AC, âm là over budget'],
  chi_in: true,
});

BAI(
  'con-nguoi',
  'Giao tiếp, rủi ro, chất lượng và hợp đồng',
  [],
  () => {
    const v = (cx, cy, r, n, c) => {
      const P = [...Array(n)].map((_, i) => [
        cx + r * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / n),
        cy + r * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / n),
      ]);
      let s = '';
      for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) s += ln(P[i][0], P[i][1], P[j][0], P[j][1], c, 0, 2.2);
      return s + P.map(([x, y]) => diem_pm(x, y, 'w', 13)).join('');
    };
    return (
      v(250, 110, 82, 4, 'b') +
      t(250, 252, '4 người: 6 kênh', { a: 'middle', z: 24, w: 600, c: 'b' }) +
      v(660, 110, 92, 6, 'p') +
      t(660, 252, '6 người: 15 kênh', { a: 'middle', z: 24, w: 600, c: 'p' }) +
      a(385, 110, 520, 110, { l: 'thêm 2 người', lz: 19 })
    );
  },
  {
    chi_in: true,
    ghi: `
- **Kênh giao tiếp**: n người có n(n - 1) / 2 kênh. Thêm người thì số kênh tăng rất nhanh.
- **Ứng phó rủi ro**, bốn cách: **avoidance** tránh hẳn, **mitigation** giảm khả năng hoặc thiệt hại, **transference** chuyển cho bên khác như mua bảo hiểm, **acceptance** chấp nhận và để sẵn dự phòng.
- **Công cụ chất lượng**: biểu đồ xương cá (fishbone, Ishikawa) để tìm nguyên nhân. Pareto theo luật 80/20: phần lớn lỗi tới từ một số ít nguyên nhân.
- **Hợp đồng**: fixed-price là giá chốt trước, bên bán chịu phần vượt. Cost-reimbursable là trả theo chi phí thật, bên mua chịu.
- **Nhóm mới** đi qua các giai đoạn: forming làm quen, storming va chạm, norming vào nếp, performing làm tốt.
`,
  },
);

CAU('kenh', {
  de: 'A team grows from 4 to 6 people. How many channels are added?',
  dich: 'Nhóm tăng từ 4 lên 6 người. Số kênh giao tiếp tăng thêm bao nhiêu?',
  chon: ['2', '6', '9', '15'],
  dung: 'C',
  vi_sao: [
    'Đó là số người tăng thêm, không phải số kênh.',
    'Đó là số kênh lúc còn 4 người: 4 x 3 / 2 = 6.',
    '6 người có 15 kênh, trừ 6 kênh cũ, còn 9.',
    'Đó là tổng số kênh của 6 người, đề hỏi phần tăng thêm.',
  ],
  nho: 'Số kênh = n(n - 1) / 2.',
  tra: ['Số kênh giao tiếp', 'n(n - 1) / 2'],
  chi_in: true,
});

CAU('rui-ro', {
  de: 'Buying insurance for the server is which risk response?',
  dich: 'Mua bảo hiểm cho máy chủ là cách ứng phó rủi ro nào?',
  chon: ['Avoidance', 'Mitigation', 'Acceptance', 'Transference'],
  dung: 'D',
  vi_sao: [
    'Tránh là bỏ hẳn việc gây ra rủi ro.',
    'Giảm là làm cho rủi ro khó xảy ra hơn, hoặc ít thiệt hại hơn.',
    'Chấp nhận là để nó xảy ra, và chuẩn bị khoản dự phòng.',
    'Chuyển hậu quả sang cho bên khác gánh.',
  ],
  nho: 'Bốn cách: tránh, giảm, chuyển, chấp nhận.',
  tra: ['Mua bảo hiểm, thuê ngoài', 'Risk transference'],
  chi_in: true,
});

CAU('xuong-ca', {
  de: 'Which diagram shows the possible causes of a problem?',
  dich: 'Biểu đồ nào cho thấy các nguyên nhân có thể có của một vấn đề?',
  chon: ['Fishbone (Ishikawa) diagram', 'Gantt chart', 'Organizational chart', 'Network diagram'],
  dung: 'A',
  vi_sao: [
    'Đầu cá là vấn đề, mỗi xương là một nhóm nguyên nhân.',
    'Cho biết việc nào làm khi nào.',
    'Cho biết ai báo cáo cho ai.',
    'Cho biết việc nào làm trước, việc nào làm sau.',
  ],
  nho: 'Tìm nguyên nhân thì vẽ xương cá.',
  tra: ['Tìm nguyên nhân của vấn đề', 'Fishbone (Ishikawa)'],
  chi_in: true,
});

CAU('fixed', {
  de: 'In a fixed-price contract, who pays for a cost overrun?',
  dich: 'Trong hợp đồng giá cố định, nếu làm tốn hơn dự tính thì ai chịu phần vượt?',
  chon: ['The buyer', 'The seller', 'Both sides, half each', 'The end users'],
  dung: 'B',
  vi_sao: [
    'Chỉ trả đúng giá đã ký trong hợp đồng.',
    'Giá đã chốt trước, nên làm lố thì bên bán tự chịu.',
    'Hợp đồng giá cố định không chia đôi phần vượt.',
    'Người dùng không phải một bên trong hợp đồng.',
  ],
  nho: 'Fixed-price: bên bán chịu. Cost-reimbursable: bên mua chịu.',
  tra: ['Fixed-price contract', 'Bên bán chịu phần vượt'],
  chi_in: true,
});
