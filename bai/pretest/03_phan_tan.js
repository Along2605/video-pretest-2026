PHAN('dist', 'Lập trình phân tán', 'Phần ba, lập trình phân tán, |xoay quanh địa chỉ và cổng, socket, và thread.');

BAI(
  'ip-port',
  'IP, port và domain: tìm đúng ứng dụng',
  [
    'Em hình dung một toà chung cư. |Địa chỉ IP là địa chỉ toà nhà, giúp tìm đúng máy tính trên mạng.',
    'Port, tức cổng, là số căn hộ. |Trong một máy có hàng chục ứng dụng cùng chạy, port cho biết gói tin này giao cho ứng dụng nào.',
    'Domain name là tên dễ nhớ của toà nhà. |Hệ thống DNS đổi tên đó thành địa chỉ IP.',
    'Port là số từ 0 tới 65535. Từ 0 tới 1023 dành cho dịch vụ quen thuộc. |Em nên thuộc vài số: HTTP 80, |HTTPS 443, |FTP 21, |SSH 22, |SMTP 25, |MySQL 3306.',
    'Hai chương trình không thể cùng chiếm một port trên cùng một địa chỉ. |Đó là lý do em hay gặp lỗi address already in use, khi chạy server hai lần.',
  ],
  () => [
    at(
      0,
      h('nha', 400, 120, 160, 'w') +
        [0, 1, 2]
          .map(
            (i) =>
              `<rect x="${441 + i * 30}" y="${197}" width="18" height="17" fill="none" stroke="${MAU.y}" stroke-width="2.4"/>`,
          )
          .join('') +
        t(480, 340, 'một toà chung cư', { a: 'middle', z: 26, c: 'd' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      khung(560, 86, 340, 424, 'w', 0.05) +
        t(730, 122, '192.168.1.10', { a: 'middle', f: 'mono', z: 24, c: 'y', w: 700 }) +
        h('may', 56, 236, 120) +
        t(116, 384, 'máy của em', { a: 'middle', z: 20 }),
    ),
    at(0.1, a(190, 294, 550, 294, { c: 'y', l: 'IP: tìm đúng máy', lz: 21 }), { o: 2, d: 0.5 }),
    at(1, t(262, 150, 'port = số căn hộ', { a: 'middle', z: 28, f: 'tay', c: 'y' }), { o: 2 }),
    ...[
      ['80', 'Web server', 'g'],
      ['3306', 'MySQL', 'b'],
      ['25', 'Mail server', 'o'],
      ['8080', 'App của em', 'p'],
    ].map(([p, s, c], i) =>
      at(
        1.1,
        b(668, 142 + i * 90, 216, 72, s, { c, z: 22 }) + b(576, 152 + i * 90, 84, 52, p, { c: 'y', z: 20, f: 'mono' }),
        { d: i * 0.35 },
      ),
    ),
    at(1.1, di('M190 294L556 294L572 448', { s: '8080', c: 'y', t: 3, tay: 1 }), { o: 2, d: 1.6 }),
    at(
      2,
      b(206, 100, 262, 62, 'www.iuh.edu.vn', { f: 'mono', z: 23, c: 'b' }) +
        t(337, 192, 'tên dễ nhớ', { a: 'middle', z: 18, c: 'd' }),
      { o: 3 },
    ),
    at(
      2.1,
      a(337, 206, 337, 256, { l: 'DNS', lx: 42, ly: 16, lz: 20, c: 'y' }) +
        b(206, 262, 262, 62, '192.168.1.10', { f: 'mono', z: 23, c: 'y' }) +
        a(474, 293, 552, 293, { c: 'y' }),
      { o: 3 },
    ),
    at(3, t(290, 112, '0  đến  65535', { a: 'middle', f: 'mono', z: 26, c: 'y' }) + ln(180, 136, 470, 136, 'd'), {
      o: 4,
    }),
    ...[
      ['80', 'HTTP'],
      ['443', 'HTTPS'],
      ['21', 'FTP'],
      ['22', 'SSH'],
      ['25', 'SMTP'],
      ['3306', 'MySQL'],
    ].map(([p, s], i) =>
      at(
        3 + (i + 1) / 10,
        t(300, 178 + i * 44, p, { f: 'mono', c: 'y', z: 26, a: 'end', w: 700 }) + t(326, 177 + i * 44, s, { z: 23 }),
        { o: 4 },
      ),
    ),
    at(
      4,
      b(180, 110, 290, 66, 'App 2 cũng xin 8080', { c: 'p', z: 21 }) +
        a(474, 150, 572, 440, { c: 'p' }) +
        at(4, sai(520, 300, 24), { d: 0.6 }),
    ),
    at(
      4.1,
      t(330, 430, 'Address already in use', { a: 'middle', f: 'mono', c: 'p', z: 22 }) +
        t(330, 466, 'chạy server hai lần', { a: 'middle', z: 19, c: 'd' }),
    ),
  ],
  {
    buoc: [3.6],
    ghi: `
Coi mỗi máy như một toà chung cư. **IP** là địa chỉ toà nhà, giúp tìm đúng máy. **Port** là số căn hộ, cho biết gói tin giao cho ứng dụng nào trong máy. **Domain** là tên dễ nhớ, được DNS đổi thành IP.
- Port là số từ 0 tới 65535. Nên thuộc các số trong hình.
- Hai chương trình không thể cùng chiếm một port trên cùng một địa chỉ. Chạy server hai lần sẽ gặp lỗi \`Address already in use\`.
`,
  },
);

BAI(
  'client-server',
  'Mô hình client - server và socket',
  [
    'Client là bên yêu cầu, server là bên phục vụ. |Một server phục vụ nhiều client cùng lúc.',
    'Nếu server chỉ có một luồng, khách sau phải đợi khách trước xong. |Nên server thường tạo cho mỗi kết nối một thread riêng, để xử lý song song.',
    'Socket là một đầu của đường dây liên lạc hai chiều, giữa hai chương trình trên mạng. |Như ổ cắm: một đầu bên client, một đầu bên server. |Một socket xác định bằng IP cộng với port.',
    'Phía server trong Java: tạo Server Socket ở một port, gọi accept để ngồi chờ. |Phía client: new Socket, với IP và port của server, để gọi tới.',
    'Khi accept thành công, hai bên trao đổi qua luồng. |Gửi đi là write vào Output Stream. |Nhận về là read từ Input Stream. |Cuối cùng nhớ close.',
  ],
  () => [
    ...[96, 236, 376].map((y, i) =>
      at(0, h('may', 64, y, 92) + t(110, y + 112, 'client ' + (i + 1), { a: 'middle', z: 18 }), { o: 2, d: i * 0.15 }),
    ),
    at(0, h('chu', 716, 190, 150, 'y') + t(791, 374, 'server', { a: 'middle', z: 26, c: 'y' }), { o: 2 }),
    at(
      0.1,
      [142, 282, 422].map((y) => di(`M166 ${y}L706 265`, { t: 2.4, n: 2 })).join('') +
        t(430, 120, 'yêu cầu', { a: 'middle', z: 22, c: 'b' }),
      { o: 1 },
    ),
    at(
      1,
      t(440, 150, '1 luồng: phải xếp hàng', { a: 'middle', z: 26, c: 'p' }) +
        di('M166 142L706 265', { t: 2.4, n: 1, c: 'g' }) +
        t(230, 276, 'đợi...', { z: 22, c: 'p' }) +
        t(230, 416, 'đợi...', { z: 22, c: 'p' }),
      { o: 1.1 },
    ),
    ...[142, 282, 422].map((y, i) =>
      at(
        1.1,
        ln(170, y, 430, y, 'd') +
          b(436, y - 30, 170, 60, 'thread ' + (i + 1), { c: ['g', 'b', 'p'][i], z: 22 }) +
          ln(610, y, 708, 265, 'd') +
          di(`M170 ${y}L430 ${y}`, { c: ['g', 'b', 'p'][i], t: 1.8, n: 2 }),
        { o: 2, d: i * 0.3 },
      ),
    ),
    at(
      2,
      khung(56, 150, 250, 190, 'b') +
        t(181, 190, 'chương trình client', { a: 'middle', c: 'b', z: 21 }) +
        khung(654, 150, 250, 190, 'y') +
        t(779, 190, 'chương trình server', { a: 'middle', c: 'y', z: 21 }) +
        ln(330, 234, 630, 234, 'w') +
        ln(330, 266, 630, 266, 'w'),
      { o: 3 },
    ),
    at(
      2.1,
      `<rect x="284" y="216" width="50" height="68" rx="9" fill="${MAU.b}"/><rect x="626" y="216" width="50" height="68" rx="9" fill="${MAU.y}"/>` +
        t(309, 376, 'socket', { a: 'middle', c: 'b', z: 24, w: 700 }) +
        t(651, 376, 'socket', { a: 'middle', c: 'y', z: 24, w: 700 }) +
        di('M340 234L620 234', { c: 'b', t: 2, n: 2 }) +
        di('M620 266L340 266', { c: 'y', t: 2, n: 2 }),
      { o: 3 },
    ),
    at(2.2, t(480, 448, 'socket = IP + port', { a: 'middle', z: 34, f: 'mono', c: 'g' }), { o: 3 }),
    at(
      3,
      t(50, 112, 'Server', { c: 'y', z: 26, w: 700 }) +
        code(50, 126, 420, 'ServerSocket ss =\n    new ServerSocket(5000);\nSocket s = ss.accept(); // chờ', {
          z: 18.5,
        }),
    ),
    at(
      3.1,
      t(500, 112, 'Client', { c: 'b', z: 26, w: 700 }) +
        code(500, 126, 420, 'Socket s =\n    new Socket("10.0.0.5",\n               5000);', { z: 18.5 }) +
        at(3.1, a(496, 222, 474, 222, { c: 'g' }), { d: 0.6 }),
    ),
    at(4, t(480, 268, 'đã kết nối', { a: 'middle', z: 22, c: 'g', f: 'tay' })),
    at(4.1, b(552, 292, 330, 72, 'out.write(data)', { f: 'mono', c: 'p', sub: 'OutputStream: gửi đi', z: 23, sz: 18 })),
    at(
      4.2,
      a(546, 328, 420, 328) +
        b(84, 292, 330, 72, 'in.read()', { f: 'mono', c: 'g', sub: 'InputStream: nhận về', z: 23, sz: 18 }) +
        di('M546 316L420 316', { c: 'y', t: 1.6 }) +
        at(
          4.2,
          b(84, 392, 330, 72, 'out.write(data)', { f: 'mono', c: 'p', sub: 'gửi trả lời', z: 23, sz: 18 }) +
            a(420, 428, 546, 428) +
            b(552, 392, 330, 72, 'in.read()', { f: 'mono', c: 'g', sub: 'nhận trả lời', z: 23, sz: 18 }),
          { d: 1.2 },
        ),
    ),
    at(4.3, t(480, 508, 's.close()', { a: 'middle', f: 'mono', c: 'd', z: 23 })),
  ],
  {
    buoc: [4.3],
    ghi: `
**Client** yêu cầu, **server** phục vụ. Một server phục vụ nhiều client cùng lúc, nên thường tạo cho mỗi kết nối một **thread** riêng. Chỉ có một luồng thì khách sau phải đợi khách trước xong.

**Socket** là một đầu của đường liên lạc hai chiều giữa hai chương trình trên mạng, xác định bằng IP cộng với port.
- Server tạo \`ServerSocket\` ở một port rồi gọi \`accept()\` để chờ. Client tạo \`Socket\` với IP và port của server để gọi tới.
- Gửi đi là \`write\` vào \`OutputStream\`. Nhận về là **\`read\`** từ \`InputStream\`.
`,
  },
);

BAI(
  'tcp-udp',
  'TCP và UDP',
  [
    'TCP giống gửi thư bảo đảm. |Trước khi gửi phải bắt tay ba bước để lập kết nối: SYN, |SYN ACK, |ACK.',
    'Mỗi gói được đánh số và có xác nhận. Mất gói nào thì gửi lại gói đó. |Dữ liệu tới nơi đầy đủ, đúng thứ tự.',
    'UDP giống phát tờ rơi. Cứ ném gói đi, không lập kết nối, không chờ xác nhận. |Gói có thể mất, có thể lộn thứ tự, nhưng rất nhanh.',
    'Chọn theo nhu cầu. Cần chính xác thì TCP: web, email, tải file, ngân hàng. |Cần nhanh, mất chút không sao, thì UDP: gọi video, game online, livestream, DNS.',
    'Trong Java, TCP dùng Socket và Server Socket. |UDP dùng Datagram Socket và Datagram Packet.',
  ],
  () => [
    at(
      0,
      t(250, 120, 'TCP', { a: 'middle', z: 44, c: 'g', f: 'tay', w: 700 }) +
        h('may', 46, 150, 80) +
        h('chu', 378, 146, 84),
    ),
    at(0, h('thu', 216, 160, 70, 'g') + t(251, 262, 'thư bảo đảm', { a: 'middle', z: 22, c: 'g' }), { o: 0.1 }),
    at(0.1, a(140, 166, 364, 166, { l: 'SYN', c: 'y', lz: 18 }), { o: 1 }),
    at(0.2, a(364, 196, 140, 196, { l: 'SYN-ACK', c: 'y', lz: 18 }), { o: 1 }),
    at(
      0.3,
      a(140, 226, 364, 226, { l: 'ACK', c: 'y', lz: 18 }) + t(252, 268, 'đã kết nối', { a: 'middle', z: 22, c: 'g' }),
      { o: 1 },
    ),
    at(
      1,
      ln(136, 180, 368, 180, 'd') +
        di('M136 180L368 180', { s: '1 2 3', t: 3, n: 2, c: 'g' }) +
        di('M368 220L136 220', { s: 'ok', t: 3, n: 2, c: 'w' }),
    ),
    at(1.1, t(252, 276, 'đủ, đúng thứ tự', { a: 'middle', z: 23, c: 'g', w: 700 })),
    at(
      2,
      t(710, 120, 'UDP', { a: 'middle', z: 44, c: 'b', f: 'tay', w: 700 }) +
        h('may', 506, 150, 80) +
        h('chu', 838, 146, 84) +
        di('M600 168L826 168', { s: '1', t: 1.3, c: 'b' }) +
        di('M600 222L826 222', { s: '3', t: 1.15, c: 'b' }),
    ),
    at(
      2.1,
      di('M600 195L700 195L735 262', { s: '2', t: 1.6, c: 'p' }) +
        t(712, 296, 'nhanh, có thể mất gói', { a: 'middle', z: 23, c: 'b', w: 700 }),
    ),
    at(
      3,
      khung(36, 312, 430, 136, 'g') +
        h('web', 58, 334, 60, 'g') +
        h('thu', 132, 334, 60, 'g') +
        h('tien', 206, 334, 60, 'g') +
        t(290, 358, 'web, email,', { z: 21 }) +
        t(290, 386, 'chuyển tiền', { z: 21 }) +
        t(251, 432, 'cần đủ và đúng', { a: 'middle', z: 20, c: 'g' }),
    ),
    at(
      3.1,
      khung(494, 312, 430, 136, 'b') +
        h('dt', 516, 334, 60, 'b') +
        h('loa', 580, 334, 60, 'b') +
        t(656, 358, 'gọi video, game,', { z: 21 }) +
        t(656, 386, 'livestream, DNS', { z: 21 }) +
        t(709, 432, 'cần nhanh', { a: 'middle', z: 20, c: 'b' }),
    ),
    at(4, t(251, 496, 'Socket, ServerSocket', { a: 'middle', f: 'mono', z: 22, c: 'g' })),
    at(4.1, t(709, 496, 'DatagramSocket, DatagramPacket', { a: 'middle', f: 'mono', z: 20, c: 'b' })),
  ],
  {
    buoc: [],
    ghi: `
| | TCP, như thư bảo đảm | UDP, như phát tờ rơi |
|Kết nối|Bắt tay ba bước: SYN, SYN-ACK, ACK|Không lập kết nối|
|Độ tin cậy|Đánh số từng gói, có xác nhận, mất gói nào gửi lại gói đó. Đủ và đúng thứ tự|Có thể mất gói, lộn thứ tự|
|Tốc độ|Chậm hơn|Nhanh|
|Dùng cho|Web, email, tải file, ngân hàng|Gọi video, game online, livestream, DNS|
|Trong Java|\`Socket\`, \`ServerSocket\`|\`DatagramSocket\`, \`DatagramPacket\`|
`,
  },
);

BAI(
  'thread',
  'Process, thread và task',
  [
    'Process là một chương trình đang chạy, có vùng nhớ riêng. |Thread là luồng thực thi bên trong process. Các thread trong cùng process dùng chung bộ nhớ.',
    'Task là công việc cần làm. |Thread là người thợ làm việc đó. |Trong Java, task thường là đối tượng Runnable, còn Thread nhận task và chạy nó từ đầu tới cuối.',
    'Vòng đời của thread: mới tạo là New. |Gọi start thì sang Runnable, sẵn sàng chạy. |Gọi sleep, wait hoặc join thì tạm nghỉ. |Chạy xong hàm run là Terminated.',
    'Phân biệt các hàm. Sleep là ngủ đúng số mili giây em đưa. |Join là chờ thread khác làm xong. |Yield là nhường lượt, không nhận thời gian. |Wait là chờ tới khi có người notify. |Hàm stop đã bị loại bỏ vì nguy hiểm.',
    'Vì dùng chung bộ nhớ nên có thể tranh nhau. Hai thread cùng cộng 1 vào biến đếm, |có khi chỉ tăng được 1. Gọi là race condition. |Dùng synchronized để mỗi lúc chỉ một thread vào.',
    'Và nhớ: gọi start mới tạo luồng mới. |Gọi thẳng run thì chỉ là gọi hàm bình thường, vẫn chạy trên luồng cũ.',
  ],
  () => {
    const gon = (x, c) =>
      `<path d="M${x} 214q17 15 0 30t0 30t0 30" fill="none" stroke="${mau(c)}" stroke-width="5" stroke-linecap="round"/>` +
      di(`M${x} 214q17 15 0 30t0 30t0 30`, { t: 1.5, n: 2, r: 6, c: 'w' });
    return [
      at(
        0,
        khung(46, 96, 400, 260, 'b', 0.06) +
          t(246, 134, 'Process', { a: 'middle', c: 'b', z: 30, w: 700 }) +
          b(76, 150, 340, 50, 'vùng nhớ dùng chung', { z: 20, c: 'd' }),
        { o: 2 },
      ),
      at(
        0.1,
        gon(130, 'y') +
          gon(240, 'g') +
          gon(350, 'p') +
          [130, 240, 350].map((x) => t(x + 4, 342, 'thread', { a: 'middle', z: 18 })).join(''),
        { o: 2 },
      ),
      at(
        1,
        h('tep', 530, 140, 110, 'y') +
          t(585, 284, 'Task', { a: 'middle', c: 'y', z: 30, w: 700 }) +
          t(585, 314, 'việc cần làm', { a: 'middle', z: 20, c: 'd' }),
        { o: 2 },
      ),
      at(
        1.1,
        a(656, 196, 756, 196) +
          h('nguoi', 772, 140, 110, 'g') +
          t(827, 284, 'Thread', { a: 'middle', c: 'g', z: 30, w: 700 }) +
          t(827, 314, 'người thợ', { a: 'middle', z: 20, c: 'd' }),
        { o: 2 },
      ),
      at(
        1.2,
        t(706, 404, 'Runnable task = ...', { a: 'middle', f: 'mono', z: 22, c: 'y' }) +
          t(706, 442, 'new Thread(task).start();', { a: 'middle', f: 'mono', z: 22 }),
        { o: 2 },
      ),
      at(2, b(46, 104, 150, 68, 'New', { z: 23 })),
      at(2.1, a(202, 138, 306, 138, { l: 'start()', lz: 18 }) + b(312, 104, 176, 68, 'Runnable', { c: 'g', z: 23 })),
      at(
        2.2,
        a(368, 178, 368, 244, { l: 'sleep, wait, join', lx: -104, ly: 14, lz: 18 }) +
          b(292, 250, 216, 68, 'Đang nghỉ', { c: 'y', z: 23 }) +
          a(432, 244, 432, 178, { l: 'hết giờ, notify', lx: 90, ly: 14, lz: 18 }),
      ),
      at(
        2.3,
        a(494, 138, 640, 138, { l: 'run() xong', lz: 18 }) + b(646, 104, 200, 68, 'Terminated', { c: 'p', z: 23 }),
      ),
      ...[
        ['sleep(ms)', 'ngủ đúng số ms', 'g', 0.0],
        ['join()', 'chờ thread kia xong', 'b', 0.1],
        ['yield()', 'nhường lượt', 'o', 0.2],
        ['wait()', 'chờ notify()', 'y', 0.3],
        ['stop()', 'đã bị loại bỏ', 'p', 0.4],
      ].map(([f, d, c, k], i) =>
        at(
          3 + k,
          t(56 + (i % 3) * 304, 384 + Math.floor(i / 3) * 84, f, { f: 'mono', c, z: 27, w: 700 }) +
            t(56 + (i % 3) * 304, 414 + Math.floor(i / 3) * 84, d, { z: 20 }),
          { o: 4 },
        ),
      ),
      at(
        4,
        b(370, 372, 220, 72, 'dem = 5', { c: 'y', f: 'mono', z: 28 }) +
          t(196, 400, 'thread 1: đọc 5', { a: 'middle', z: 21, c: 'g' }) +
          t(764, 400, 'thread 2: đọc 5', { a: 'middle', z: 21, c: 'b' }),
        { o: 5 },
      ),
      at(
        4.1,
        t(196, 432, 'ghi 6', { a: 'middle', z: 21, c: 'g' }) +
          t(764, 432, 'ghi 6', { a: 'middle', z: 21, c: 'b' }) +
          t(480, 484, 'mong 7, được 6: race condition', { a: 'middle', c: 'p', z: 26, w: 700 }),
        { o: 5 },
      ),
      at(4.2, t(480, 520, 'synchronized: từng thread một', { a: 'middle', f: 'mono', c: 'g', z: 21 }), { o: 5 }),
      at(
        5,
        b(120, 378, 330, 100, 't.start()', { f: 'mono', c: 'g', z: 32, sub: 'tạo luồng mới', sz: 21 }) +
          dung(150, 360, 14),
      ),
      at(
        5.1,
        b(510, 378, 330, 100, 't.run()', { f: 'mono', c: 'p', z: 32, sub: 'gọi hàm thường, luồng cũ', sz: 21 }) +
          sai(540, 358, 12),
      ),
    ];
  },
  {
    buoc: [3.4],
    ghi: `
**Process** là chương trình đang chạy, có vùng nhớ riêng. **Thread** là luồng thực thi bên trong, các thread trong cùng process dùng chung bộ nhớ. **Task** là việc cần làm (thường là \`Runnable\`), thread là người thợ làm việc đó từ đầu tới cuối.
- Dùng chung bộ nhớ nên có thể tranh nhau (**race condition**): hai thread cùng cộng 1 vào một biến, có khi chỉ tăng được 1. Dùng \`synchronized\` để mỗi lúc chỉ một thread vào.
- Gọi \`start()\` mới tạo luồng mới. Gọi thẳng \`run()\` chỉ là gọi hàm bình thường, vẫn chạy trên luồng cũ.
`,
  },
);

CAU('start', {
  de: 'Which method actually starts a new thread of execution?',
  dich: 'Phương thức nào thật sự tạo ra luồng chạy mới?',
  chon: ['run()', 'start()', 'execute main()', 'sleep()'],
  dung: 'B',
  vi_sao: [
    'Gọi run trực tiếp chỉ là gọi hàm, chạy trên luồng cũ.',
    'start nhờ máy ảo tạo luồng mới, rồi luồng đó tự gọi run.',
    'main chạy sẵn trên main thread.',
    'sleep là cho ngủ.',
  ],
  nho: 'start rồi mới tới run.',
  loi: {
    dung: 'Câu B đúng. Start nhờ máy ảo tạo luồng mới, rồi luồng đó tự gọi run.',
    sai: [
      ['A', 'Câu A sai. Gọi run trực tiếp chỉ là gọi hàm, vẫn chạy trên luồng cũ.'],
      ['C', 'Câu C sai. Main chạy sẵn trên main thread.'],
      ['D', 'Câu D sai. Sleep là cho ngủ.'],
    ],
    nho: 'start trước, rồi luồng mới tự chạy run.',
  },
});
