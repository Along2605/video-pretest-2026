/* Cảnh bìa và bài mở đầu. Các bài viết trước PHAN đầu tiên thuộc phần mở đầu. */
VIDEO({
  ten: 'Hiểu bản chất, qua pretest',
  phu: 'Ôn pretest thực tập',
  bia: ['Hiểu bản chất,', 'qua pretest', '50 câu, 30 phút, đạt từ 30 câu'],
});
BAI(
  'mo-dau',
  'Ôn pretest cùng thầy Nam Minh',
  [
    'Chào em, thầy là Nam Minh. |Hôm nay thầy trò mình ôn pretest thực tập, chuyên ngành Kỹ thuật phần mềm. |Mục tiêu không phải học vẹt đáp án, |mà là hiểu bản chất, để gặp câu lạ em vẫn làm được.',
    'Đề có 50 câu, |làm trong 30 phút, trên máy ở phòng máy của trường. |Đúng 30 câu là đạt. |Tính ra mỗi câu em có 36 giây, nên câu nào bí thì đánh dấu, đi tiếp, rồi quay lại sau.',
    'Kiến thức thì rộng, nhưng gom lại chỉ có chín phần. |Sáu phần đầu là lập trình: Java, hướng đối tượng, phân tán, web, di động và đám mây. |Ba phần sau là quản lý dự án, kiểm thử và kỹ năng mềm.',
    'Với mỗi câu trắc nghiệm, em làm ba bước. |Một, gạch chân từ khoá, nhất là chữ not, vì đề hỏi ngược khá nhiều. |Hai, tự nhớ lại định nghĩa trước khi nhìn đáp án. |Ba, loại từng đáp án sai bằng một lý do cụ thể.',
    'Sau mỗi phần giảng sẽ có câu hỏi. |Thầy đợi vài giây để em tự chọn. Cần thêm thời gian thì em bấm tạm dừng. |Sau đó thầy giải thích vì sao đúng, và vì sao từng câu còn lại sai. Mình bắt đầu nhé.',
  ],
  () => [
    at(
      0,
      t(480, 250, 'Thầy Nam Minh', { a: 'middle', z: 58, f: 'tay', c: 'y' }) +
        t(480, 308, 'chào em!', { a: 'middle', z: 30, f: 'tay' }),
      { o: 0.1 },
    ),
    at(
      0.1,
      h('tep', 90, 140, 140) +
        t(160, 325, 'Pretest thực tập', { a: 'middle', z: 22, w: 700, c: 'y' }) +
        t(160, 356, 'Kỹ thuật phần mềm', { a: 'middle', z: 18, c: 'd' }),
      { o: 1 },
    ),
    at(
      0.2,
      h('sach', 372, 120, 84, 'p') +
        t(414, 240, 'Học vẹt đáp án', { a: 'middle', z: 22, c: 'p' }) +
        t(414, 272, 'gặp câu lạ là bí', { a: 'middle', z: 17, c: 'd' }) +
        at(0.2, sai(414, 162, 46), { d: 1.1 }),
      { o: 1 },
    ),
    at(
      0.3,
      h('den', 698, 110, 96, 'g') +
        t(746, 240, 'Hiểu bản chất', { a: 'middle', z: 22, c: 'g', w: 700 }) +
        t(746, 272, 'câu lạ vẫn làm được', { a: 'middle', z: 17 }) +
        at(0.3, vong(746, 190, 140, 118, 'g'), { d: 1 }),
      { o: 1 },
    ),
    at(1, t(210, 215, '50 câu', { a: 'middle', z: 66, w: 700, f: 'tay' }), { o: 2 }),
    at(1.1, h('dong', 395, 125, 130, 'b') + t(460, 300, '30 phút', { a: 'middle', z: 34, w: 700, f: 'tay', c: 'b' }), {
      o: 2,
    }),
    at(1.2, vong(740, 195, 138, 66, 'g') + t(740, 210, 'Đạt: 30/50', { a: 'middle', z: 40, c: 'g', w: 700 }), { o: 2 }),
    at(
      1.3,
      b(130, 380, 200, 70, '36 giây / câu', { c: 'y', z: 23 }) +
        a(336, 415, 392, 415) +
        b(398, 380, 210, 70, 'bí thì đánh dấu', { c: 'p', z: 21 }) +
        a(614, 415, 670, 415) +
        b(676, 380, 180, 70, 'đi tiếp', { c: 'g', z: 23 }) +
        h('co', 640, 322, 44, 'p'),
      { o: 2 },
    ),
    ...[
      'Java',
      'Hướng đối tượng',
      'Phân tán',
      'Web',
      'Di động',
      'Đám mây',
      'Quản lý dự án',
      'CNPM, kiểm thử',
      'Kỹ năng mềm',
    ].map((s, i) =>
      at(
        i < 6 ? 2.1 : 2.2,
        b(150 + (i % 3) * 225, 118 + Math.floor(i / 3) * 112, 210, 92, s, {
          z: 22,
          c: ['y', 'b', 'g'][Math.floor(i / 3)],
        }),
        { o: 3, d: (i % 6) * 0.14, f: 'pop' },
      ),
    ),
    at(2, t(480, 92, '9 phần', { a: 'middle', z: 44, f: 'tay', c: 'y', w: 700 }), { o: 3 }),
    at(3, t(480, 128, 'Ba bước cho mỗi câu', { a: 'middle', z: 34, f: 'tay', c: 'y' }), { o: 4 }),
    at(
      3.1,
      b(50, 180, 262, 190, '1. Gạch từ khoá', { sub: 'is NOT, except, best, always, only', c: 'p', z: 24, sz: 17 }) +
        h('but', 150, 390, 62, 'p'),
      { o: 4 },
    ),
    at(
      3.2,
      a(318, 275, 344, 275) +
        b(350, 180, 262, 190, '2. Nhớ định nghĩa', { sub: 'tự trả lời trước khi nhìn đáp án', c: 'y', z: 24, sz: 17 }) +
        h('den', 450, 390, 62, 'y'),
      { o: 4 },
    ),
    at(
      3.3,
      a(618, 275, 644, 275) +
        b(650, 180, 262, 190, '3. Loại đáp án sai', { sub: 'mỗi câu sai nói được một lý do', c: 'b', z: 24, sz: 17 }) +
        h('kinh', 750, 390, 62, 'b'),
      { o: 4 },
    ),
    at(
      4,
      t(480, 128, 'Mỗi phần trong video', { a: 'middle', z: 34, f: 'tay', c: 'y' }) +
        b(50, 190, 262, 130, 'Nghe giảng', { c: 'b', z: 27, sub: 'nắm bản chất trước', sz: 19 }) +
        h('loa', 150, 345, 64, 'b'),
    ),
    at(
      4.1,
      a(318, 255, 344, 255) +
        b(350, 190, 262, 130, 'Tự chọn', { c: 'y', z: 27, sub: 'thầy đợi vài giây', sz: 19 }) +
        h('dong', 450, 345, 64, 'y'),
    ),
    at(
      4.2,
      a(618, 255, 644, 255) +
        b(650, 190, 262, 130, 'Nghe giải thích', { c: 'g', z: 27, sub: 'đúng vì sao, sai vì sao', sz: 19 }) +
        dung(781, 378, 26),
    ),
  ],
  { buoc: [] },
);
