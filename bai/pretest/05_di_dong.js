PHAN(
  'mob',
  'Lập trình di động',
  'Phần năm, lập trình di động. |Chủ yếu là phân biệt native, đa nền tảng, hybrid, và hai cái tên Flutter, React Native.',
);

BAI(
  'bon-cach',
  'Bốn cách làm ứng dụng di động',
  [
    'Cách một, native. Viết riêng cho từng hệ điều hành bằng ngôn ngữ chính chủ. |Android dùng Java hoặc Kotlin. |iOS dùng Objective-C hoặc Swift. |Chạy mượt nhất, dùng hết phần cứng, nhưng phải viết hai lần.',
    'Cách hai, cross-platform, đa nền tảng. |Viết một lần, chạy được trên nhiều hệ điều hành. Tiêu biểu là Flutter và React Native.',
    'Cách ba, hybrid, lai. |Là trang web viết bằng HTML, CSS, JavaScript, bọc trong một cái vỏ ứng dụng gọi là WebView. Tiêu biểu là Ionic, Cordova.',
    'Cách bốn, PWA, progressive web app. |Thực ra là trang web, nhưng cài được ra màn hình chính, và chạy được khi mất mạng.',
    'Lưu ý: nhiều sách dùng chữ hybrid theo nghĩa rộng, gộp cả React Native, Flutter, NativeScript. |Gặp chữ này, em xem sách đang dùng nghĩa nào.',
  ],
  () => {
    const o = (x, ten, c) => khung(x, 86, 216, 366, c, 0.05) + t(x + 108, 124, ten, { a: 'middle', c, z: 25, w: 700 });
    return [
      at(0, o(26, 'Native', 'g')),
      at(
        0.1,
        b(40, 146, 90, 52, 'Java Kotlin', { z: 17, c: 'g' }) +
          a(85, 202, 85, 236) +
          h('dt', 49, 240, 72, 'g') +
          t(85, 336, 'Android', { a: 'middle', z: 18 }),
      ),
      at(
        0.2,
        b(138, 146, 92, 52, 'ObjC Swift', { z: 17, c: 'b' }) +
          a(184, 202, 184, 236) +
          h('dt', 148, 240, 72, 'b') +
          t(184, 336, 'iOS', { a: 'middle', z: 18 }),
      ),
      at(
        0.3,
        t(134, 384, 'mượt nhất,', { a: 'middle', z: 20, c: 'g' }) +
          t(134, 414, 'nhưng viết hai lần', { a: 'middle', z: 20, c: 'p' }),
      ),
      at(1, o(256, 'Cross-platform', 'y')),
      at(
        1.1,
        b(292, 146, 144, 52, 'một bộ code', { z: 19, c: 'y' }) +
          a(334, 202, 318, 236) +
          a(394, 202, 410, 236) +
          h('dt', 282, 240, 72, 'g') +
          h('dt', 374, 240, 72, 'b') +
          t(364, 336, 'viết 1, chạy nhiều', { a: 'middle', z: 19 }) +
          t(364, 384, 'Flutter,', { a: 'middle', z: 21, c: 'y' }) +
          t(364, 414, 'React Native', { a: 'middle', z: 21, c: 'y' }),
      ),
      at(2, o(486, 'Hybrid', 'o')),
      at(
        2.1,
        b(520, 146, 148, 52, 'HTML CSS JS', { z: 19, c: 'o' }) +
          a(594, 202, 594, 234) +
          `<rect x="548" y="238" width="92" height="86" rx="9" fill="none" stroke="${MAU.w}" stroke-width="2.6"/>` +
          b(557, 252, 74, 58, 'WebView', { z: 15, c: 'o' }) +
          t(594, 350, 'web trong vỏ app', { a: 'middle', z: 18 }) +
          t(594, 384, 'Ionic,', { a: 'middle', z: 21, c: 'o' }) +
          t(594, 414, 'Cordova', { a: 'middle', z: 21, c: 'o' }),
      ),
      at(3, o(716, 'PWA', 'b')),
      at(
        3.1,
        h('web', 782, 150, 84, 'b') +
          a(824, 240, 824, 262) +
          h('dt', 790, 266, 68, 'b') +
          t(824, 360, 'trang web', { a: 'middle', z: 19 }) +
          t(824, 388, 'cài được, chạy cả', { a: 'middle', z: 19 }) +
          t(824, 416, 'khi mất mạng', { a: 'middle', z: 19 }),
      ),
      at(4, khung(247, 360, 466, 78, 'p', 0.05)),
      at(4.1, t(480, 500, 'Hybrid theo nghĩa rộng: xem sách định nghĩa', { a: 'middle', c: 'p', z: 27, w: 700 })),
    ];
  },
  {
    buoc: [4.1],
    ghi: `
- **Native**: viết riêng cho từng hệ điều hành bằng ngôn ngữ chính chủ. Mượt nhất, dùng hết phần cứng, nhưng phải viết hai lần.
- **Cross-platform**: viết một lần, chạy trên nhiều hệ điều hành.
- **Hybrid**: trang web bọc trong một cái vỏ ứng dụng gọi là WebView.
- **PWA**: thực ra là trang web, nhưng cài được ra màn hình chính và chạy được khi mất mạng.

Nhiều sách dùng chữ hybrid theo nghĩa rộng, gộp cả Flutter, React Native, NativeScript. Gặp chữ này thì xem sách đang dùng nghĩa nào.
`,
  },
);

BAI(
  'flutter-rn',
  'Flutter và React Native',
  [
    'Flutter là bộ công cụ giao diện, mobile UI framework, của Google. |Ngôn ngữ của nó là Dart. Em nhớ phân biệt: Flutter là framework, Dart là ngôn ngữ.',
    'Flutter tự vẽ mọi thứ lên màn hình bằng engine riêng, nên giao diện giống hệt nhau trên mọi máy. |Mọi thành phần đều là widget: nút là widget, chữ là widget, khoảng trống cũng là widget.',
    'Widget có hai loại. Stateless Widget không đổi sau khi vẽ. |Stateful Widget có trạng thái, gọi set State thì vẽ lại.',
    'React Native là framework JavaScript của Meta, tức Facebook. |Em viết bằng JavaScript hoặc TypeScript, |và nó hiển thị bằng thành phần gốc của hệ điều hành.',
    'React là thư viện làm giao diện web. |React Native là làm ứng dụng di động. Đừng lẫn hai cái này.',
  ],
  () => [
    at(0, b(46, 96, 400, 76, 'Flutter', { c: 'b', z: 36, sub: 'UI framework của Google', sz: 19 })),
    at(0.1, a(246, 178, 246, 204) + b(136, 210, 220, 60, 'ngôn ngữ: Dart', { c: 'y', z: 24 })),
    at(1, a(246, 276, 246, 300) + b(56, 306, 380, 58, 'engine riêng tự vẽ giao diện', { z: 21, c: 'd' })),
    at(
      1.1,
      a(246, 370, 246, 392) +
        b(46, 398, 126, 54, 'Text', { z: 20, c: 'b' }) +
        b(183, 398, 126, 54, 'Button', { z: 20, c: 'b' }) +
        b(320, 398, 126, 54, 'Padding', { z: 20, c: 'b' }) +
        t(246, 484, 'tất cả đều là widget', { a: 'middle', z: 21, c: 'b' }),
      { o: 2 },
    ),
    at(2, b(46, 398, 195, 72, 'Stateless', { c: 'd', z: 22, sub: 'vẽ xong là thôi', sz: 17 })),
    at(2.1, b(251, 398, 195, 72, 'Stateful', { c: 'g', z: 22, sub: 'setState(): vẽ lại', sz: 17 })),
    at(3, b(514, 96, 400, 76, 'React Native', { c: 'g', z: 36, sub: 'JavaScript framework của Meta', sz: 19 })),
    at(3.1, a(714, 178, 714, 204) + b(554, 210, 320, 60, 'JavaScript, TypeScript', { c: 'y', z: 23 })),
    at(
      3.2,
      a(714, 276, 714, 300) +
        b(554, 306, 320, 58, 'thành phần gốc của máy', { z: 20, c: 'd' }) +
        a(714, 370, 714, 392) +
        h('dt', 678, 396, 72, 'g'),
    ),
    at(4, t(480, 516, 'React: web', { a: 'end', c: 'p', z: 25, w: 700 })),
    at(4.1, t(510, 516, 'React Native: di động', { c: 'g', z: 25, w: 700 })),
  ],
  {
    buoc: [4.1],
    ghi: `
- **Flutter** là framework giao diện di động của Google, ngôn ngữ là **Dart**. Nó tự vẽ mọi thứ bằng engine riêng nên giống hệt nhau trên mọi máy. Mọi thành phần đều là widget.
- **React Native** là framework **JavaScript** của Meta, hiển thị bằng thành phần gốc của hệ điều hành.
- **React** làm giao diện web, **React Native** làm ứng dụng di động. Đừng lẫn hai cái này.
`,
  },
);

BAI(
  'mobile-first',
  'Mobile first: thiết kế từ màn hình nhỏ',
  [
    'Ngày trước, người ta thiết kế web cho máy tính trước, |rồi cố nhét vào điện thoại. Kết quả là chữ bé, nút khó bấm.',
    'Mobile first đảo ngược lại: nghĩ cho màn hình nhỏ trước. |Màn hình nhỏ thì chỉ giữ được điều quan trọng nhất, nên buộc em phải ưu tiên.',
    'Sau đó mới mở rộng dần cho máy tính bảng, |rồi máy tính. |Trong CSS, em viết kiểu cơ bản cho điện thoại, rồi dùng media query min-width để thêm cho màn hình lớn.',
    'Vậy mobile first là thay đổi cách nghĩ về trải nghiệm người dùng của website. |Không phải là làm app trước, web sau.',
  ],
  () => [
    at(0, h('may', 90, 130, 230, 'd') + t(205, 390, 'thiết kế cho máy tính', { a: 'middle', z: 22, c: 'd' }), { o: 1 }),
    at(
      0.1,
      a(350, 240, 470, 240, { c: 'p', l: 'cố nhét', lz: 20 }) +
        h('dt', 500, 150, 180, 'p') +
        [0, 1, 2, 3, 4, 5].map((i) => ln(562, 200 + i * 16, 618, 200 + i * 16, 'p', 0, 1.5)).join('') +
        t(590, 390, 'chữ bé, nút khó bấm', { a: 'middle', z: 22, c: 'p' }),
      { o: 1 },
    ),
    at(1, h('dt', 70, 180, 150, 'g') + t(145, 372, '1. điện thoại', { a: 'middle', c: 'g', z: 26, w: 700 })),
    at(
      1.1,
      ln(122, 226, 168, 226, 'g', 0, 8) +
        ln(122, 250, 168, 250, 'g', 0, 8) +
        t(480, 250, 'chỉ giữ điều quan trọng nhất', { a: 'middle', z: 26, c: 'y' }),
      { o: 2 },
    ),
    at(
      2,
      a(232, 256, 312, 256) +
        `<rect x="330" y="168" width="150" height="180" rx="11" fill="none" stroke="${MAU.y}" stroke-width="3"/>` +
        ln(352, 206, 458, 206, 'y', 0, 7) +
        ln(352, 232, 400, 232, 'y', 0, 7) +
        ln(414, 232, 458, 232, 'y', 0, 7) +
        t(405, 392, '2. máy tính bảng', { a: 'middle', c: 'y', z: 26, w: 700 }),
    ),
    at(
      2.1,
      a(494, 256, 574, 256) +
        h('may', 592, 124, 290, 'b') +
        ln(660, 196, 812, 196, 'b', 0, 7) +
        [0, 1, 2].map((i) => ln(660 + i * 54, 226, 700 + i * 54, 226, 'b', 0, 7)).join('') +
        t(737, 432, '3. máy tính', { a: 'middle', c: 'b', z: 26, w: 700 }),
    ),
    at(2.2, t(420, 486, '@media (min-width: 768px) { ... }', { a: 'middle', f: 'mono', z: 23, c: 'd' }), { o: 3 }),
    at(3, t(420, 472, 'thay đổi cách nghĩ về trải nghiệm website', { a: 'middle', z: 26, c: 'g', w: 700 })),
    at(3.1, t(420, 512, 'không phải: app trước, web sau', { a: 'middle', z: 23, c: 'p' })),
  ],
  {
    buoc: [],
    ghi: `
Nghĩ cho màn hình nhỏ trước, rồi mở rộng dần cho máy tính bảng và máy tính. Màn hình nhỏ chỉ giữ được điều quan trọng nhất nên buộc phải ưu tiên. Trong CSS: viết kiểu cơ bản cho điện thoại, rồi dùng \`@media (min-width: ...)\` để thêm cho màn hình lớn.

Bản chất là **thay đổi cách nghĩ về trải nghiệm của website**, không phải làm app trước rồi làm web sau.
`,
  },
);
