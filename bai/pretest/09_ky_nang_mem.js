PHAN('soft', 'Kỹ năng mềm', 'Phần chín, kỹ năng mềm. |Phần này dễ lấy điểm nhất, |em chỉ cần đọc kỹ từng chữ.');

BAI(
  'email',
  'Viết email công việc',
  [
    'Phần này là điểm cho không, em đừng để mất. Bắt đầu từ các ô người nhận.',
    '[[To|Tu]] là người nhận chính, người phải xử lý. |Cc, carbon copy, là gửi bản sao cho người cần biết, và mọi người đều thấy địa chỉ của nhau.',
    'Bcc, blind carbon copy, blind là mù, tức là gửi bản sao kín. Không người nhận nào khác thấy địa chỉ này. |Dùng khi gửi cho nhiều người không quen nhau, để giữ riêng tư.',
    'Trả lời thì tiêu đề có chữ [[Re|ri]], là reply. |Chuyển tiếp thì có FW hoặc FWD, là forward.',
    'Khi viết: tiêu đề phải nói rõ mục đích. |Lời chào phù hợp. |Nêu rõ yêu cầu của mình, và kiểm tra lại trước khi gửi. |Email là văn bản chính thức, không viết như nhắn tin.',
  ],
  () => [
    at(
      0,
      khung(40, 88, 540, 424, 'w', 0.05) +
        t(62, 128, 'To:', { z: 22, c: 'd' }) +
        t(62, 172, 'Cc:', { z: 22, c: 'd' }) +
        t(62, 216, 'Bcc:', { z: 22, c: 'd' }) +
        t(62, 260, 'Tiêu đề:', { z: 22, c: 'd' }) +
        [142, 186, 230, 274].map((y) => ln(56, y, 564, y, 'd')).join(''),
    ),
    at(
      1,
      t(170, 128, 'thầy hướng dẫn', { z: 22, c: 'g' }) +
        h('nguoi', 612, 92, 84, 'g') +
        t(654, 206, 'To', { a: 'middle', c: 'g', z: 24, w: 700 }),
    ),
    at(
      1.1,
      t(170, 172, 'trưởng nhóm', { z: 22, c: 'b' }) +
        h('nguoi', 726, 92, 84, 'b') +
        t(768, 206, 'Cc', { a: 'middle', c: 'b', z: 24, w: 700 }) +
        a(672, 236, 752, 236, { c: 'g' }) +
        a(752, 254, 672, 254, { c: 'b' }) +
        t(712, 286, 'thấy nhau', { a: 'middle', z: 20 }),
    ),
    at(
      2,
      t(170, 216, 'phòng nhân sự', { z: 22, c: 'p' }) +
        h('nguoi', 842, 92, 84, 'p') +
        t(884, 206, 'Bcc', { a: 'middle', c: 'p', z: 24, w: 700 }) +
        `<path class="dut" d="M824 88V290" stroke="${MAU.p}" stroke-width="5" stroke-dasharray="10 9" fill="none"/>` +
        t(884, 286, 'bị ẩn', { a: 'middle', z: 20, c: 'p' }),
    ),
    at(3, b(612, 316, 146, 82, 'Re:', { c: 'y', z: 32, sub: 'trả lời', sz: 19 })),
    at(3.1, b(778, 316, 146, 82, 'FW, FWD:', { c: 'o', z: 25, sub: 'chuyển tiếp', sz: 19 })),
    at(
      4,
      t(170, 260, '[Thực tập] Xin xác nhận lịch', { z: 22, c: 'y' }) +
        dung(628, 438, 12) +
        t(654, 446, 'tiêu đề rõ mục đích', { z: 22 }),
    ),
    at(4.1, t(62, 320, 'Kính gửi thầy,', { z: 22 })),
    at(
      4.2,
      t(62, 358, 'Em xin thầy xác nhận lịch báo cáo', { z: 22 }) +
        t(62, 390, 'thứ Sáu, trước 17 giờ thứ Tư ạ.', { z: 22 }) +
        t(62, 440, 'Em cảm ơn thầy.', { z: 22 }) +
        t(62, 472, 'An, KTPM', { z: 22 }) +
        dung(628, 484, 12) +
        t(654, 492, 'nêu rõ yêu cầu', { z: 22 }),
    ),
    at(4.3, vong(138, 313, 92, 23, 'g')),
  ],
  {
    buoc: [4.3],
    ghi: `
- **To** là người phải xử lý. **Cc** (carbon copy) là gửi bản sao, mọi người đều thấy địa chỉ của nhau. **Bcc** (blind carbon copy) là gửi bản sao kín, người khác không thấy địa chỉ này.
- Email là văn bản chính thức, không viết như nhắn tin. Tiêu đề nói rõ mục đích, thân thư nêu rõ yêu cầu.
`,
  },
);

BAI(
  'giao-tiep',
  'Mô hình giao tiếp',
  [
    'Giao tiếp là một vòng tròn. Người gửi mã hoá ý nghĩ thành lời, |truyền qua một kênh, |người nhận giải mã, |rồi phản hồi lại.',
    'Nhiễu, noise, có thể chen vào bất cứ đâu: tiếng ồn, từ lóng, biệt ngữ, định kiến. |Vì vậy thông điệp hiệu quả phải dùng từ dễ hiểu, tránh tiếng lóng, tránh từ địa phương.',
    'Ba yếu tố quyết định thành công: thông điệp rõ ràng, |khéo léo xử lý tình huống, |và biết lắng nghe. |Bằng cấp hay địa vị xã hội không quyết định.',
    'Khi trình bày: giữ thái độ thân thiện, và quan sát xem người nghe có đang chú ý không, để điều chỉnh.',
    'Chọn kênh cho đúng. Cần trả lời nhanh, hỏi qua hỏi lại nhiều, thì nói trực tiếp. |Ý tưởng phức tạp, cần đọc lại nhiều lần, cần lưu bằng chứng, thì viết ra.',
    'Và tư duy giúp em tiến bộ mãi là: |luôn xem mình học được gì từ người khác, |và lần sau giao tiếp thế nào cho tốt hơn.',
  ],
  () => [
    at(
      0,
      h('nguoi', 60, 120, 110, 'b') +
        t(115, 266, 'người gửi', { a: 'middle', c: 'b', z: 23 }) +
        a(180, 174, 226, 174) +
        b(232, 142, 140, 64, 'mã hoá', { z: 22 }),
    ),
    at(0.1, a(376, 174, 406, 174) + b(412, 142, 136, 64, 'kênh', { z: 22, c: 'y' })),
    at(
      0.2,
      a(552, 174, 582, 174) +
        b(588, 142, 140, 64, 'giải mã', { z: 22 }) +
        a(734, 174, 780, 174) +
        h('nguoi', 790, 120, 110, 'g') +
        t(845, 266, 'người nhận', { a: 'middle', c: 'g', z: 23 }),
    ),
    at(
      0.3,
      a(845, 280, 115, 280, { k: 0.1, c: 'd', n: 1 }) +
        t(480, 344, 'phản hồi', { a: 'middle', z: 21, c: 'd' }) +
        di('M180 118L780 118', { s: 'thông điệp', t: 3 }) +
        di('M845 280Q480 352 115 280', { t: 3, c: 'g' }),
      { o: 4 },
    ),
    at(
      1,
      `<path d="M430 86l20 24l-15 5l22 25" fill="none" stroke="${MAU.p}" stroke-width="6"/><path d="M506 86l20 24l-15 5l22 25" fill="none" stroke="${MAU.p}" stroke-width="6"/>` +
        t(480, 238, 'nhiễu: từ lóng, biệt ngữ', { a: 'middle', c: 'p', z: 22 }),
    ),
    at(1.1, t(480, 420, 'dùng từ dễ hiểu', { a: 'middle', z: 38, f: 'tay', c: 'g' }), { o: 2 }),
    at(2, h('loa', 90, 378, 70, 'y') + t(125, 482, 'thông điệp rõ', { a: 'middle', c: 'y', z: 22 }), { o: 4 }),
    at(2.1, h('khien', 290, 378, 70, 'b') + t(325, 482, 'khéo xử lý', { a: 'middle', c: 'b', z: 22 }), { o: 4 }),
    at(2.2, h('tai', 480, 378, 70, 'g') + t(515, 482, 'biết lắng nghe', { a: 'middle', c: 'g', z: 22 }), { o: 4 }),
    at(
      2.3,
      t(690, 410, 'bằng cấp', { c: 'p', z: 24 }) +
        t(690, 452, 'địa vị xã hội', { c: 'p', z: 24 }) +
        at(2.3, ln(684, 402, 800, 402, 'p', 0, 4) + ln(684, 444, 840, 444, 'p', 0, 4), { d: 0.5 }),
      { o: 3 },
    ),
    at(
      3,
      dung(668, 404, 12) +
        t(696, 412, 'thân thiện', { z: 23 }) +
        dung(668, 450, 12) +
        t(696, 458, 'quan sát người nghe', { z: 23 }),
      { o: 4 },
    ),
    at(4, b(60, 366, 400, 128, 'Nói trực tiếp', { c: 'b', z: 32, sub: 'cần nhanh, hỏi qua hỏi lại', sz: 21 }), {
      o: 5,
    }),
    at(4.1, b(500, 366, 400, 128, 'Viết ra', { c: 'y', z: 32, sub: 'ý phức tạp, cần đọc lại, cần lưu', sz: 21 }), {
      o: 5,
    }),
    at(5.1, t(480, 410, 'Học được gì từ người khác?', { a: 'middle', z: 38, f: 'tay', c: 'y' })),
    at(5.2, t(480, 468, 'Lần sau nói thế nào cho tốt hơn?', { a: 'middle', z: 38, f: 'tay', c: 'g' })),
  ],
  {
    buoc: [3],
    ghi: `
- **Nhiễu** (từ lóng, biệt ngữ, tiếng ồn, định kiến) có thể chen vào bất cứ đâu. Vì vậy thông điệp hiệu quả phải dùng từ dễ hiểu.
- Bằng cấp hay địa vị xã hội không quyết định thành công của giao tiếp.
- Cần trả lời nhanh, hỏi qua hỏi lại nhiều thì nói trực tiếp. Ý phức tạp, cần đọc lại, cần lưu bằng chứng thì viết ra.
- Tư duy đúng: mình học được gì từ người khác, và lần sau nói thế nào cho tốt hơn.
`,
  },
);

BAI(
  'nhom',
  'Lắng nghe, xung đột và đồng thuận',
  [
    'Lắng nghe chuyên nghiệp thể hiện qua cơ thể: mắt nhìn thẳng, |người hướng về phía người nói, |tay đặt trên bàn, |và gật đầu theo câu chuyện. |Cái gật đầu là phản hồi, cho người nói biết em đang theo dõi.',
    'Khi hai đồng nghiệp mâu thuẫn, em làm theo thứ tự: lắng nghe trước, |đặt câu hỏi để thu thập thông tin, |rồi mới đưa ra giải pháp. |Chưa nghe đã đưa giải pháp là hỏng.',
    'Nếu em là trưởng nhóm, có nhiều cách gỡ xung đột: gặp trực tiếp từng người hỏi lý do, |nhờ người có uy tín giúp, |và sẵn sàng nhận lỗi nếu mình sai. |Tất cả đều đúng.',
    'Đồng thuận, consensus, không phải là trưởng nhóm tự quyết. |Mọi người đều tham gia, mỗi người nêu ý kiến, phân tích ưu nhược điểm dựa trên mục tiêu, |rồi đi tới thống nhất.',
    'Bị góp ý thì sao? Nghe hết, |tách lời góp ý khỏi cảm xúc, |hỏi lại cho rõ, |rồi chọn cái đúng để sửa. |Tức giận hay phớt lờ đều làm em mất cơ hội tiến bộ.',
  ],
  () => [
    at(
      0,
      h('nguoi', 100, 130, 170, 'g') +
        h('nguoi', 430, 150, 130, 'd') +
        dung(640, 150) +
        t(668, 158, 'mắt nhìn thẳng', { z: 21 }) +
        ln(222, 182, 452, 186, 'g', 1),
      { o: 1 },
    ),
    at(0.1, dung(640, 206) + t(668, 214, 'người hướng về phía trước', { z: 21 }), { o: 1 }),
    at(0.2, ln(60, 330, 580, 330, 'w', 0, 8) + dung(640, 262) + t(668, 270, 'tay đặt trên bàn', { z: 21 }), { o: 1 }),
    at(
      0.3,
      dung(640, 318) +
        t(668, 326, 'gật đầu theo câu chuyện', { z: 21 }) +
        a(186, 118, 186, 92, { c: 'y' }) +
        a(204, 92, 204, 118, { c: 'y' }),
      { o: 1 },
    ),
    at(0.4, t(480, 420, 'gật đầu = "tôi đang theo dõi"', { a: 'middle', z: 34, f: 'tay', c: 'y' }), { o: 1 }),
    at(1, b(46, 110, 256, 104, '1. Lắng nghe', { c: 'b', z: 26 }) + h('tai', 140, 226, 66, 'b'), { o: 3 }),
    at(
      1.1,
      a(308, 162, 346, 162) +
        b(352, 110, 256, 104, '2. Đặt câu hỏi', { c: 'y', z: 26, sub: 'thu thập thông tin', sz: 19 }) +
        h('kinh', 446, 226, 66, 'y'),
      { o: 3 },
    ),
    at(
      1.2,
      a(614, 162, 652, 162) +
        b(658, 110, 256, 104, '3. Đưa giải pháp', { c: 'g', z: 26 }) +
        h('den', 752, 226, 66, 'g'),
      { o: 3 },
    ),
    at(1.3, t(480, 370, 'chưa nghe đã phán là hỏng', { a: 'middle', z: 30, c: 'p', f: 'tay' }), { o: 2 }),
    at(2, b(46, 330, 270, 84, 'gặp trực tiếp, hỏi lý do', { z: 22 }), { o: 3 }),
    at(2.1, b(345, 330, 270, 84, 'nhờ người có uy tín', { z: 22 }), { o: 3 }),
    at(2.2, b(644, 330, 270, 84, 'nhận lỗi nếu mình sai', { z: 22 }), { o: 3 }),
    at(
      2.3,
      ln(60, 434, 900, 434, 'g') + t(480, 486, 'làm được cả ba', { a: 'middle', z: 40, c: 'g', f: 'tay', w: 700 }),
      { o: 3 },
    ),
    at(
      3,
      h('nguoi', 430, 190, 100, 'p') +
        t(480, 340, 'trưởng nhóm tự quyết?', { a: 'middle', z: 25, c: 'p' }) +
        at(3, sai(480, 240, 54), { d: 0.7 }),
      { o: 3.1 },
    ),
    at(
      3.1,
      [0, 1, 2, 3, 4]
        .map((i) => {
          const g = (i * Math.PI * 2) / 5 - Math.PI / 2,
            x = 480 + 230 * Math.cos(g),
            y = 262 + 140 * Math.sin(g);
          return (
            h('nguoi', x - 32, y - 34, 64, ['b', 'g', 'y', 'p', 'o'][i]) +
            di(
              `M${x.toFixed(0)} ${y.toFixed(0)}L${(480 + (x - 480) * 0.46).toFixed(0)} ${(262 + (y - 262) * 0.46).toFixed(0)}`,
              { t: 2.4, c: ['b', 'g', 'y', 'p', 'o'][i], r: 6 },
            )
          );
        })
        .join('') + b(385, 226, 190, 74, 'Mục tiêu chung', { c: 'y', z: 23 }),
      { o: 4 },
    ),
    at(3.2, t(480, 496, 'cùng thống nhất = consensus', { a: 'middle', z: 34, c: 'g', f: 'tay' }), { o: 4 }),
    ...[
      ['Nghe hết', 'b'],
      ['Tách cảm xúc', 'y'],
      ['Hỏi cho rõ', 'o'],
      ['Chọn lọc, sửa', 'g'],
    ].map(([s, c], i) =>
      at(
        4 + i / 10,
        b(30 + i * 232, 170, 206, 92, s, { c, z: 26 }) + (i < 3 ? a(240 + i * 232, 216, 258 + i * 232, 216) : ''),
      ),
    ),
    at(4.4, t(480, 370, 'tức giận, phớt lờ: mất cơ hội tiến bộ', { a: 'middle', c: 'p', z: 30, f: 'tay' })),
  ],
  {
    buoc: [2.3],
    ghi: `
- **Lắng nghe chuyên nghiệp**: mắt nhìn thẳng, người hướng về phía trước, tay đặt trên bàn, gật đầu theo câu chuyện. Cái gật đầu là phản hồi.
- **Hai đồng nghiệp mâu thuẫn**: nghe trước, hỏi để thu thập thông tin, rồi mới đưa giải pháp.
- **Mình là trưởng nhóm**: cả ba cách ở hàng dưới của hình đều đúng.
- **Đồng thuận** (consensus): mọi người cùng tham gia, nêu ưu nhược điểm theo mục tiêu rồi thống nhất. Không phải trưởng nhóm tự quyết.
- **Bị góp ý**: nghe hết, tách lời góp ý khỏi cảm xúc, hỏi lại cho rõ, chọn cái đúng để sửa.
`,
  },
);

BAI(
  'nghien-cuu',
  'Tự học và nghiên cứu',
  [
    'Mục cuối trong thông báo của khoa là tự học và nghiên cứu. Đặt mục tiêu theo SMART: |cụ thể, |đo được, |khả thi, |liên quan, |và có thời hạn.',
    'Khi tìm tài liệu, ưu tiên nguồn gốc: tài liệu chính thức, bài báo khoa học, sách. |Blog và diễn đàn thì kiểm chứng lại.',
    'Dùng ý của người khác thì phải ghi nguồn, dù em đã viết lại bằng lời của mình. |Không ghi nguồn là đạo văn.',
  ],
  () => [
    at(0, t(480, 300, 'S . M . A . R . T', { a: 'middle', z: 64, f: 'tay', c: 'y' }), { o: 0.1 }),
    ...[
      ['S', 'cụ thể', 'b'],
      ['M', 'đo được', 'y'],
      ['A', 'khả thi', 'g'],
      ['R', 'liên quan', 'o'],
      ['T', 'có hạn', 'p'],
    ].map(([k, s, c], i) =>
      at((i + 1) / 10, b(40 + i * 180, 100, 160, 126, k, { c, z: 58, sub: s, sz: 23 }), { f: 'pop' }),
    ),
    at(1, b(40, 266, 430, 96, 'Tin trước', { c: 'g', z: 28, sub: 'tài liệu chính thức, sách, bài báo', sz: 20 })),
    at(1.1, b(490, 266, 430, 96, 'Kiểm chứng lại', { c: 'y', z: 28, sub: 'blog, diễn đàn, câu trả lời AI', sz: 20 })),
    at(
      2,
      h('tep', 120, 392, 110, 'w') + t(256, 440, 'lời của mình + ghi nguồn', { z: 27, c: 'g' }) + dung(672, 430, 14),
    ),
    at(2.1, t(256, 488, 'không ghi nguồn = đạo văn', { z: 27, c: 'p', w: 700 }) + sai(672, 479, 11)),
  ],
  {
    buoc: [],
    ghi: `
- Đặt mục tiêu theo **SMART**: cụ thể, đo được, khả thi, liên quan, có thời hạn.
- Ưu tiên tài liệu chính thức, sách, bài báo khoa học. Blog và diễn đàn thì kiểm chứng lại.
- Dùng ý của người khác phải ghi nguồn, kể cả khi đã viết lại bằng lời của mình. Không ghi nguồn là đạo văn.
`,
  },
);

CAU('dao-van', {
  de: 'You paraphrase an idea from a paper but do not cite it. This is:',
  dich: 'Em diễn đạt lại ý của một bài báo mà không ghi nguồn. Đây là gì?',
  chon: ['Acceptable, because the words are yours', 'Plagiarism', 'Fair summary', 'Common knowledge'],
  dung: 'B',
  vi_sao: [
    'Lời là của em, nhưng ý tưởng là của người khác.',
    'Dùng ý mà không ghi nguồn vẫn là đạo văn.',
    'Tóm tắt đúng cách cũng phải ghi nguồn.',
    'Kiến thức chung là điều ai cũng biết, không phải kết quả của một bài báo.',
  ],
  nho: 'Mượn ý cũng phải ghi nguồn.',
  loi: { nho: 'mượn ý cũng phải ghi nguồn.' },
});
