PHAN('cloud', 'Điện toán đám mây', 'Phần sáu, điện toán đám mây. |Em nắm được bản đồ dịch vụ của AWS là tự tin hẳn.');

BAI(
  'cloud',
  'Đám mây là gì và ai cung cấp',
  [
    'Điện toán đám mây là thuê máy tính, ổ đĩa, cơ sở dữ liệu qua internet, |dùng bao nhiêu trả bấy nhiêu. Không cần mua máy chủ về đặt ở công ty.',
    'Có ba mức dịch vụ. IaaS, thuê hạ tầng: em được cái máy ảo trống, tự cài mọi thứ. |PaaS, thuê nền tảng: em chỉ đưa code lên. |SaaS, thuê phần mềm: mở ra là dùng, như Gmail.',
    'So sánh với ăn pizza. IaaS là thuê bếp. |PaaS là mua đế và nhân làm sẵn, chỉ việc nướng. |SaaS là ra tiệm ngồi ăn.',
    'Các ông lớn: Amazon có AWS, |Microsoft có Azure, |Google có Google Cloud Platform, viết tắt GCP. |Ngoài ra có IBM và Oracle.',
    'Có thêm bốn kiểu triển khai: |public dùng chung, |private dùng riêng, |hybrid kết hợp hai kiểu, |và community cho một nhóm tổ chức.',
  ],
  () => [
    at(
      0,
      h('may2', 360, 90, 240, 'b') +
        [110, 480, 790]
          .map((x, i) => h(['may', 'dt', 'tep'][i], x - 45, 320, 90) + di(`M${x} 316L480 250`, { t: 2, c: 'y' }))
          .join(''),
      { o: 1 },
    ),
    at(
      0.1,
      h('tien', 630, 170, 66, 'y') +
        t(480, 470, 'dùng bao nhiêu, trả bấy nhiêu', { a: 'middle', z: 30, c: 'y', f: 'tay' }),
      { o: 1 },
    ),
    at(1, b(36, 90, 284, 122, 'IaaS', { c: 'o', z: 36, sub: 'thuê máy ảo trống: EC2', sz: 20 })),
    at(1.1, b(338, 90, 284, 122, 'PaaS', { c: 'y', z: 36, sub: 'chỉ việc đưa code lên', sz: 20 })),
    at(1.2, b(640, 90, 284, 122, 'SaaS', { c: 'g', z: 36, sub: 'mở lên là dùng: Gmail', sz: 20 })),
    at(2, h('bep', 98, 226, 56, 'o') + t(166, 264, 'thuê bếp', { z: 22, c: 'o' })),
    at(2.1, h('pizza', 356, 226, 56, 'y') + t(424, 264, 'mua sẵn, chỉ nướng', { z: 21, c: 'y' })),
    at(2.2, h('banlam', 686, 226, 56, 'g') + t(756, 264, 'ra tiệm ăn', { z: 22, c: 'g' })),
    ...[
      ['AWS', 'Amazon', 'o', 3],
      ['Azure', 'Microsoft', 'b', 3.1],
      ['GCP', 'Google', 'g', 3.2],
      ['IBM Cloud', 'IBM', 'w', 3.3],
      ['OCI', 'Oracle', 'p', 3.3],
    ].map(([s, n, c, k], i) => at(k, b(36 + i * 180, 306, 168, 92, s, { c, z: 27, sub: n, sz: 19 }))),
    at(4, t(110, 466, 'triển khai:', { a: 'middle', z: 21, c: 'd' })),
    ...[
      ['public', 'dùng chung'],
      ['private', 'dùng riêng'],
      ['hybrid', 'kết hợp'],
      ['community', 'một nhóm'],
    ].map(([s, d], i) => at(4 + (i + 1) / 10, b(190 + i * 184, 424, 172, 76, s, { z: 22, c: 'd', sub: d, sz: 18 }))),
  ],
  {
    buoc: [4.4],
    ghi: `
Điện toán đám mây là thuê máy tính, ổ đĩa, cơ sở dữ liệu qua internet, dùng bao nhiêu trả bấy nhiêu.
- **IaaS** thuê hạ tầng: được máy ảo trống, tự cài mọi thứ. **PaaS** thuê nền tảng: chỉ đưa code lên. **SaaS** thuê phần mềm: mở ra là dùng. Giống như thuê bếp, mua đồ làm sẵn về nướng, và ra tiệm ngồi ăn.
- Ba ông lớn cần thuộc: Amazon có **AWS**, Microsoft có **Azure**, Google có **GCP**.
`,
  },
);

BAI(
  'aws',
  'Bản đồ dịch vụ AWS',
  [
    'AWS có hơn hai trăm dịch vụ, nhưng em chỉ cần nhớ theo nhóm. |Nghe tên dịch vụ, em nhận ra nhóm là đoán được nó làm gì.',
    'Nhóm tính toán. EC2 là máy chủ ảo. |Lambda chạy từng hàm, không cần quản lý máy chủ, gọi là serverless. |ECS và EKS thì chạy container.',
    'Nhóm lưu trữ. S3 lưu đối tượng, tức là file. |EBS là ổ cứng gắn vào EC2. |EFS là thư mục dùng chung cho nhiều máy.',
    'Nhóm cơ sở dữ liệu. RDS là quan hệ, dùng SQL. |DynamoDB là NoSQL. |ElastiCache là bộ nhớ đệm.',
    'Nhóm mạng. VPC là mạng riêng ảo. |Route 53 là DNS. |CloudFront là CDN.',
    'Nhóm bảo mật và quản lý. IAM quản lý người dùng và quyền. |CloudWatch theo dõi hệ thống. |SQS là hàng đợi, SNS là thông báo.',
    'Region là khu vực địa lý, như Singapore. |Trong một region có nhiều availability zone, là các trung tâm dữ liệu tách biệt. |Cái này hỏng thì còn cái kia.',
  ],
  () => {
    const n = (k, x, y, ten, ds, c, i) =>
      [
        at(
          k,
          khung(x, y, 290, 196, c, 0.07) + h(i, x + 14, y + 12, 46, c) + t(x + 70, y + 45, ten, { c, z: 24, w: 700 }),
        ),
      ].concat(
        ds.map(([a1, b1], j) =>
          at(
            k + j / 10,
            t(x + 16, y + 92 + j * 36, a1, { z: 20, w: 700 }) + t(x + 150, y + 92 + j * 36, b1, { z: 17.5, c: 'd' }),
          ),
        ),
      );
    return [
      at(
        0,
        h('may2', 360, 120, 240, 'o') +
          t(480, 230, 'AWS', { a: 'middle', z: 44, w: 700, c: 'o' }) +
          t(480, 380, 'hơn 200 dịch vụ', { a: 'middle', z: 28 }),
        { o: 1 },
      ),
      at(0.1, t(480, 430, 'nhớ theo NHÓM', { a: 'middle', z: 34, c: 'y', f: 'tay' }), { o: 1 }),
      n(
        1,
        26,
        86,
        'Tính toán',
        [
          ['EC2', 'máy chủ ảo'],
          ['Lambda', 'serverless'],
          ['ECS, EKS', 'container'],
        ],
        'o',
        'chu',
      ),
      n(
        2,
        335,
        86,
        'Lưu trữ',
        [
          ['S3', 'đối tượng, file'],
          ['EBS', 'ổ đĩa cho EC2'],
          ['EFS', 'thư mục chung'],
        ],
        'g',
        'xo',
      ),
      n(
        3,
        644,
        86,
        'Cơ sở dữ liệu',
        [
          ['RDS', 'quan hệ, SQL'],
          ['DynamoDB', 'NoSQL'],
          ['ElastiCache', 'bộ nhớ đệm'],
        ],
        'b',
        'db',
      ),
      n(
        4,
        26,
        304,
        'Mạng',
        [
          ['VPC', 'mạng riêng ảo'],
          ['Route 53', 'DNS'],
          ['CloudFront', 'CDN'],
        ],
        'y',
        'web',
      ),
      n(
        5,
        335,
        304,
        'Bảo mật, quản lý',
        [
          ['IAM', 'người, quyền'],
          ['CloudWatch', 'theo dõi'],
          ['SQS, SNS', 'hàng đợi, báo'],
        ],
        'p',
        'khien',
      ),
      at(6, khung(644, 304, 290, 196, 'w', 0.05) + t(664, 342, 'Region Singapore', { c: 'w', z: 22, w: 700 })),
      at(6.1, [0, 1, 2].map((i) => b(658 + i * 92, 360, 82, 88, 'AZ ' + (i + 1), { z: 20, c: 'g' })).join('')),
      at(6.2, sai(791, 404, 30) + t(789, 482, 'hỏng một, còn hai', { a: 'middle', z: 19, c: 'd' })),
    ];
  },
  {
    buoc: [6.2],
    ghi: `
AWS có hơn 200 dịch vụ, nhưng chỉ cần nhớ theo nhóm. Nghe tên dịch vụ, nhận ra nhóm là đoán được nó làm gì. **Lambda** chạy từng hàm mà không cần quản lý máy chủ, gọi là serverless.

**Region** là khu vực địa lý, như Singapore. Trong một region có nhiều **availability zone** là các trung tâm dữ liệu tách biệt: cái này hỏng thì còn cái kia.
`,
  },
);

BAI(
  's3',
  'S3: kho chứa đối tượng',
  [
    'S3 viết tắt của Simple Storage Service. |Ba chữ S, nên gọi là S3. Đây là dịch vụ lưu trữ đối tượng, object storage.',
    'Em tạo một cái xô, gọi là bucket, tên phải là duy nhất. |Trong xô, em thả các object vào. |Mỗi object gồm nội dung file, tên gọi là key, và thông tin mô tả.',
    'Phân biệt với ổ cứng. Ổ cứng, như EBS, gắn vào một máy, cài hệ điều hành được, sửa từng phần của file được. |S3 thì truy cập qua mạng bằng HTTP, không cài hệ điều hành lên được, muốn sửa thì tải lên lại cả file.',
    'Điểm mạnh của S3: mở rộng gần như không giới hạn, |dữ liệu luôn sẵn sàng, |bảo mật, |và hiệu năng cao. |Hay dùng để lưu ảnh, video, sao lưu, và trang web tĩnh.',
    'Có nhiều lớp lưu trữ theo tần suất dùng. Dùng thường xuyên thì Standard. |Ít dùng thì Infrequent Access. |Lưu kho lâu năm thì Glacier, rất rẻ.',
  ],
  () => [
    at(
      0,
      `<text x="480" y="210" font-size="50" text-anchor="middle" class="tay" font-weight="600" fill="${MAU.w}">${['imple', 'torage', 'ervice'].map((s) => `<tspan fill="${MAU.y}">S</tspan>${s}`).join(' ')}</text>`,
      { o: 1 },
    ),
    at(
      0.1,
      t(480, 290, '3 chữ S = S3', { a: 'middle', z: 36, c: 'y' }) +
        t(480, 350, 'object storage: lưu trữ đối tượng', { a: 'middle', z: 26, c: 'g' }),
      { o: 1 },
    ),
    at(1, h('xo', 66, 176, 220, 'g') + t(176, 150, 'bucket', { a: 'middle', c: 'g', z: 28, w: 700 })),
    ...['anh.png', 'video.mp4', 'backup.zip'].map((s, i) =>
      at(1.1, b(106, 246 + i * 46, 140, 40, s, { z: 19, c: 'y' }), { f: 'roi', d: 0.2 + i * 0.45 }),
    ),
    at(
      1.2,
      t(176, 440, 'object =', { a: 'middle', z: 20, c: 'y' }) +
        t(176, 470, 'nội dung + key + mô tả', { a: 'middle', z: 20 }),
    ),
    at(
      2,
      khung(330, 90, 286, 226, 'o', 0.06) +
        h('dia', 432, 96, 80, 'o') +
        t(473, 200, 'Ổ cứng (EBS)', { a: 'middle', c: 'o', z: 24, w: 700 }) +
        t(473, 232, 'gắn vào một máy', { a: 'middle', z: 19 }) +
        t(473, 262, 'cài được hệ điều hành', { a: 'middle', z: 19 }) +
        t(473, 292, 'sửa từng phần của file', { a: 'middle', z: 19 }),
    ),
    at(
      2.1,
      khung(636, 90, 286, 226, 'g', 0.06) +
        h('web', 744, 104, 66, 'g') +
        t(779, 200, 'S3', { a: 'middle', c: 'g', z: 26, w: 700 }) +
        t(779, 232, 'gọi qua HTTP', { a: 'middle', z: 19 }) +
        t(779, 262, 'không cài hệ điều hành', { a: 'middle', z: 19 }) +
        t(779, 292, 'tải lại cả file', { a: 'middle', z: 19 }),
    ),
    ...['mở rộng', 'sẵn sàng', 'bảo mật', 'hiệu năng'].map((s, i) =>
      at(3 + i / 10, b(330 + i * 149, 332, 144, 56, s, { c: 'g', z: 21 })),
    ),
    at(3.4, t(626, 424, 'ảnh, video, sao lưu, web tĩnh', { a: 'middle', z: 21, c: 'd' }), { o: 4 }),
    ...[
      ['Standard', 'dùng hằng ngày', 'g'],
      ['Infrequent', 'thỉnh thoảng mới lấy', 'y'],
      ['Glacier', 'lưu kho, rẻ nhất', 'b'],
    ].map(([s, d, c], i) => at(4 + i / 10, b(330 + i * 199, 412, 192, 86, s, { c, z: 21, sub: d, sz: 18 }))),
  ],
  {
    buoc: [4.2],
    ghi: `
**S3 = Simple Storage Service**, dịch vụ lưu trữ **đối tượng** (object storage). Tạo một **bucket** (tên phải là duy nhất), rồi thả các **object** vào.
- Khác ổ cứng ở chỗ: EBS gắn vào một máy và cài được hệ điều hành. S3 truy cập qua HTTP, không cài hệ điều hành lên được, muốn sửa thì tải lên lại cả file.
- Bốn điểm mạnh: mở rộng (scalability), sẵn sàng (availability), bảo mật (security), hiệu năng (performance).
`,
  },
);

BAI(
  'ec2',
  'EC2: máy chủ ảo cho thuê',
  [
    'EC2 viết tắt của Elastic Compute Cloud. Elastic là co giãn. |Mỗi máy ảo em thuê gọi là một instance.',
    'Để tạo một instance, em chọn AMI, là khuôn có sẵn hệ điều hành và phần mềm. |Linux, Windows, macOS đều có, không bị giới hạn một loại.',
    'Chọn instance type: bao nhiêu CPU, bao nhiêu RAM. |Gắn ổ cứng EBS, một máy gắn được nhiều ổ.',
    'Tạo key pair để đăng nhập an toàn. |Đặt security group, là tường lửa ảo, mở port nào thì port đó mới vào được.',
    'Về cách truy cập, có ba cách quen thuộc. Management Console là giao diện web. |CLI là gõ lệnh. |SDK là gọi từ code. |Tài liệu hiện nay của AWS còn liệt kê thêm vài cách nữa.',
    'Về giá: On-Demand trả theo thời gian dùng. |Reserved cam kết dài hạn thì rẻ hơn. |Spot tận dụng máy rảnh, rẻ nhất, nhưng có thể bị lấy lại bất cứ lúc nào.',
  ],
  () => [
    at(
      0,
      t(480, 250, 'Elastic Compute Cloud', { a: 'middle', c: 'o', z: 46, f: 'tay' }) +
        t(480, 300, 'E + 2 chữ C = EC2', { a: 'middle', z: 28, c: 'y' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      khung(330, 96, 300, 262, 'o', 0.08) +
        h('chu', 428, 116, 104, 'o') +
        t(480, 268, 'instance', { a: 'middle', z: 34, w: 700, c: 'o' }) +
        t(480, 302, 'một máy chủ ảo', { a: 'middle', z: 21 }),
    ),
    at(1, b(36, 96, 240, 76, 'AMI', { c: 'b', sub: 'khuôn có sẵn', z: 28, sz: 19 }) + a(282, 134, 324, 150)),
    at(1.1, t(156, 200, 'Linux, Windows, macOS', { a: 'middle', z: 19, c: 'b' })),
    at(2, b(36, 216, 240, 68, 'Instance type', { c: 'y', sub: 'CPU, RAM', z: 23, sz: 18 }) + a(282, 250, 324, 238)),
    at(
      2.1,
      b(36, 298, 240, 68, 'EBS', { c: 'g', sub: 'một hoặc nhiều ổ cứng', z: 23, sz: 18 }) + a(282, 332, 324, 312),
    ),
    at(
      3,
      b(684, 96, 240, 86, 'Key pair', { c: 'p', sub: 'chìa khoá đăng nhập', z: 25, sz: 18 }) + a(678, 140, 636, 156),
    ),
    at(
      3.1,
      b(684, 206, 240, 96, 'Security group', { c: 'y', sub: 'tường lửa: port 22, 80', z: 23, sz: 18 }) +
        a(678, 250, 636, 240),
    ),
    at(
      4,
      b(80, 412, 240, 84, 'Console', { c: 'b', sub: 'giao diện web', z: 27, sz: 19 }) + a(200, 408, 398, 364, { h: 0 }),
      { o: 5 },
    ),
    at(
      4.1,
      b(360, 412, 240, 84, 'CLI', { c: 'g', sub: 'dòng lệnh', z: 27, sz: 19 }) + a(480, 408, 480, 364, { h: 0 }),
      { o: 5 },
    ),
    at(
      4.2,
      b(640, 412, 240, 84, 'SDK', { c: 'p', sub: 'gọi từ code', z: 27, sz: 19 }) + a(760, 408, 562, 364, { h: 0 }),
      { o: 5 },
    ),
    at(4.3, t(480, 528, 'ba cách truy cập', { a: 'middle', z: 24, c: 'y', w: 700 }), { o: 5 }),
    ...[
      ['On-Demand', 'dùng tới đâu trả tới đó', 'b'],
      ['Reserved', 'cam kết dài, rẻ hơn', 'g'],
      ['Spot', 'rẻ nhất, dễ bị thu hồi', 'p'],
    ].map(([s, d, c], i) => at(5 + i / 10, b(36 + i * 302, 408, 284, 90, s, { c, z: 27, sub: d, sz: 19 }))),
  ],
  {
    buoc: [4.3],
    ghi: `
**EC2 = Elastic Compute Cloud**, cho thuê máy chủ ảo. Mỗi máy gọi là một **instance**.
- AMI có đủ Linux, Windows, macOS, không bị giới hạn một loại. Một máy gắn được nhiều ổ EBS.
- Ba cách truy cập quen thuộc: Management Console, CLI, SDK. Tài liệu AWS hiện nay còn liệt kê thêm.
- Giá: On-Demand trả theo thời gian dùng, Reserved cam kết dài hạn thì rẻ hơn, Spot rẻ nhất nhưng có thể bị lấy lại bất cứ lúc nào.
`,
  },
);

BAI(
  'db-aws',
  'RDS và DynamoDB: SQL và NoSQL',
  [
    'Cơ sở dữ liệu quan hệ lưu dữ liệu thành bảng, có hàng, có cột cố định, liên kết nhau bằng khoá ngoại. |Truy vấn bằng SQL.',
    'RDS là Relational Database Service của AWS. |Em chọn MySQL, PostgreSQL, Oracle, SQL Server và vài loại khác. |AWS lo sao lưu, vá lỗi, nhân bản.',
    'NoSQL linh hoạt hơn: mỗi bản ghi có thể có thuộc tính khác nhau. |Có bốn loại chính: key value, document, column, và graph.',
    'DynamoDB là cơ sở dữ liệu NoSQL dạng key value và document, được AWS quản lý hoàn toàn. |Rất nhanh, cỡ vài mili giây, tự co giãn.',
    'Chọn thế nào? Cần quan hệ chặt chẽ, giao dịch phức tạp như ngân hàng, kế toán, thì RDS. |Cần tốc độ, quy mô lớn, cấu trúc hay đổi, như giỏ hàng, bảng điểm game, thì DynamoDB.',
  ],
  () => [
    at(
      0,
      khung(36, 88, 430, 208, 'b', 0.06) +
        t(56, 124, 'SinhVien', { c: 'b', z: 23, w: 700 }) +
        ['id  ten    lop', '1   An     KTPM1', '2   Mai    KTPM1', '3   Nam    KHMT2']
          .map(
            (s, i) =>
              `<text xml:space="preserve" x="56" y="${162 + i * 36}" class="mono" font-size="22" fill="${i ? MAU.w : MAU.y}">${s}</text>`,
          )
          .join('') +
        ln(52, 173, 450, 173, 'd'),
    ),
    at(0.1, t(250, 336, 'SELECT * FROM SinhVien', { a: 'middle', f: 'mono', z: 22, c: 'y' }), { o: 1 }),
    at(1, t(250, 338, 'RDS', { a: 'middle', c: 'b', z: 36, w: 700 })),
    at(
      1.1,
      t(250, 374, 'MySQL, PostgreSQL, Oracle,', { a: 'middle', z: 20 }) +
        t(250, 402, 'SQL Server...', { a: 'middle', z: 20 }),
    ),
    at(1.2, t(250, 432, 'AWS lo sao lưu, vá lỗi', { a: 'middle', z: 20, c: 'g' })),
    at(
      2,
      khung(494, 88, 430, 208, 'g', 0.06) +
        ['{ id: 1, ten: "An" }', '{ id: 2, ten: "Mai",', '  sdt: ["090", "091"] }', '{ id: 3, game: { diem: 99 } }']
          .map(
            (s, i) =>
              `<text xml:space="preserve" x="514" y="${132 + i * 42}" class="mono" font-size="21" fill="${MAU.w}">${esc(s)}</text>`,
          )
          .join(''),
    ),
    at(2.1, t(709, 336, 'key-value, document, column, graph', { a: 'middle', z: 21, c: 'd' }), { o: 3 }),
    at(
      3,
      t(709, 338, 'DynamoDB', { a: 'middle', c: 'g', z: 36, w: 700 }) +
        t(709, 374, 'NoSQL, AWS quản lý hết', { a: 'middle', z: 20 }),
    ),
    at(3.1, t(709, 402, 'vài mili giây, tự co giãn', { a: 'middle', z: 20 })),
    at(4, b(56, 450, 390, 70, 'Ngân hàng, kế toán', { c: 'b', z: 24, sub: 'giao dịch chặt chẽ', sz: 18 })),
    at(
      4.1,
      b(514, 450, 390, 70, 'Giỏ hàng, điểm game', { c: 'g', z: 24, sub: 'nhanh, quy mô lớn, linh hoạt', sz: 18 }),
    ),
  ],
  {
    buoc: [4.1],
    ghi: `
- **RDS = Relational Database Service**: dữ liệu theo bảng, truy vấn bằng SQL. AWS lo sao lưu, vá lỗi, nhân bản.
- **DynamoDB**: NoSQL dạng key-value và document, AWS quản lý hoàn toàn, rất nhanh và tự co giãn.
- NoSQL có bốn loại: key-value, document, column, graph.
`,
  },
);

CAU('lambda', {
  de: 'Which AWS service runs code without provisioning or managing servers?',
  dich: 'Dịch vụ AWS nào chạy code mà không cần quản lý máy chủ?',
  chon: ['EC2', 'S3', 'Lambda', 'RDS'],
  dung: 'C',
  vi_sao: [
    'EC2 là em tự quản lý máy ảo.',
    'S3 chỉ lưu trữ.',
    'Lambda là serverless, có sự kiện thì chạy hàm.',
    'RDS là cơ sở dữ liệu.',
  ],
  nho: 'Serverless là Lambda.',
  loi: {
    hoi: 'Dịch vụ AWS nào chạy code mà em không cần quản lý máy chủ?',
    dung: 'Câu C đúng. Lambda là serverless, có sự kiện thì hàm tự chạy.',
    sai: [
      ['A', 'EC2 thì em phải tự quản lý máy ảo.'],
      ['B', 'S3 chỉ lưu trữ.'],
      ['D', 'RDS là cơ sở dữ liệu.'],
    ],
    nho: 'nghe serverless thì nghĩ tới Lambda.',
  },
});

CAU('iam', {
  de: 'Which AWS service manages users and permissions?',
  dich: 'Dịch vụ nào của AWS quản lý người dùng và quyền truy cập?',
  chon: ['IAM', 'VPC', 'CloudFront', 'EBS'],
  dung: 'A',
  vi_sao: [
    'Identity and Access Management, quản lý danh tính và quyền.',
    'VPC là mạng riêng ảo.',
    'CloudFront là CDN.',
    'EBS là ổ cứng.',
  ],
  nho: 'I là danh tính, A là quyền truy cập.',
  loi: {
    dung: 'Câu A đúng. IAM là Identity and Access Management, quản lý danh tính và quyền.',
    sai: [
      ['B', 'VPC là mạng riêng ảo.'],
      ['C', 'CloudFront là CDN.'],
      ['D', 'EBS là ổ cứng.'],
    ],
    nho: 'I là identity, danh tính. A là access, truy cập.',
  },
});
