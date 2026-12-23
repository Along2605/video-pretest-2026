KET('Tổng kết', 'Trước khi vào thi');

BAI(
  'phong-thi',
  'Chiến thuật trong phòng thi',
  [
    'Lượt một, khoảng 15 phút: làm hết câu chắc chắn, mỗi câu dưới 20 giây. |Câu nào đọc hai lần chưa ra thì đánh dấu, đi tiếp.',
    'Lượt hai, khoảng 10 phút: quay lại câu code và câu tính toán. Kẻ bảng ra giấy nháp, đừng nhẩm.',
    '5 phút cuối: soát chữ not, soát câu chọn nhiều đáp án, và đừng để trống câu nào.',
    'Xem xong video, em mở file thi thử thầy để kèm trong thư mục, 50 câu, 30 phút. |Đạt trên 40 câu vài lần liên tiếp là em yên tâm. |Thầy chúc em thi tốt!',
  ],
  () => [
    at(
      0,
      ln(70, 210, 890, 210, 'w', 0, 4) +
        ln(70, 210, 480, 210, 'g', 0, 20) +
        t(275, 172, '15 phút', { a: 'middle', c: 'g', z: 36, w: 700 }) +
        t(275, 268, 'câu chắc chắn', { a: 'middle', z: 26 }),
    ),
    at(0.1, h('co', 90, 310, 60, 'y') + t(168, 350, 'đọc 2 lần chưa ra: đánh dấu, đi tiếp', { z: 24, c: 'y' }), {
      o: 3,
    }),
    at(
      1,
      ln(484, 210, 752, 210, 'y', 0, 20) +
        t(618, 172, '10 phút', { a: 'middle', c: 'y', z: 36, w: 700 }) +
        t(618, 268, 'code, tính toán', { a: 'middle', z: 26 }),
    ),
    at(
      2,
      ln(756, 210, 890, 210, 'p', 0, 20) +
        t(823, 172, '5 phút', { a: 'middle', c: 'p', z: 36, w: 700 }) +
        t(823, 268, 'soát lại', { a: 'middle', z: 26 }),
    ),
    at(
      3,
      h('dong', 150, 330, 90, 'b') +
        t(268, 372, 'thi_thu.html', { z: 32, f: 'mono', c: 'b' }) +
        t(268, 408, '50 câu, 30 phút', { z: 24 }),
      { o: 3.2 },
    ),
    at(3.1, t(620, 392, 'trên 40/50 vài lần', { z: 30, f: 'tay', c: 'g' }), { o: 3.2 }),
    at(3.2, t(480, 420, 'Chúc em thi tốt!', { a: 'middle', z: 72, f: 'tay', c: 'y', w: 700 })),
  ],
  { buoc: [] },
);
