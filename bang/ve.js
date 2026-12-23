/* ===== BỘ VẼ PHẤN =====
   Mỗi hàm trả về một chuỗi SVG. Toạ độ tính trên bảng rộng 960, cao 540, gốc ở góc trên bên trái.
   Nét vẽ (path, circle, ...) được máy quay "vẽ dần", chữ được "viết dần" (xem phim.js).

   Màu: w trắng, y vàng, p hồng đỏ, b xanh dương, g xanh lá, o cam, d xám nhạt. Có thể dùng mã màu như '#2b2415'. */
const MAU = {
    w: '#f4f2e8',
    y: '#ffd75e',
    p: '#ff9f9f',
    b: '#8fd3ff',
    g: '#a9e88b',
    o: '#ffb873',
    d: '#a3bdb3',
  },
  NEN = '#1d4238';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mau = (c) => MAU[c] || c;
let hat = 7;
const rnd = () => (hat = (hat * 16807) % 2147483647) / 2147483647 - 0.5;

/* t(x, y, chữ, { z, c, a, w, f })  viết chữ, xuống dòng bằng \n
   z cỡ chữ (20), c màu ('w'), a canh lề: start | middle | end, w độ đậm (400),
   f phông: '' chữ thường | 'mono' chữ code | 'tay' chữ viết tay */
function t(x, y, s, o = {}) {
  const z = o.z || 20,
    L = String(s).split('\n');
  return (
    `<text x="${x}" y="${y}" font-size="${z}" fill="${mau(o.c || 'w')}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 400}" class="${o.f || ''}"${o.s ? ' text-decoration="line-through"' : ''}>` +
    L.map((l, i) => `<tspan x="${x}"${i ? ` dy="${z * 1.36}"` : ''}>${esc(l) || ' '}</tspan>`).join('') +
    '</text>'
  );
}

/* ngắt dòng cho vừa bề rộng w ở cỡ chữ z */
function gap(s, w, z) {
  const out = [];
  for (const p of String(s).split('\n')) {
    let l = '';
    for (const k of p.split(' ')) {
      const n = l ? l + ' ' + k : k;
      if (n.length * z * 0.545 > w && l) {
        out.push(l);
        l = k;
      } else l = n;
    }
    out.push(l);
  }
  return out;
}

/* khung(x, y, rộng, cao, màu, độ đậm nền, độ dày nét)  khung chữ nhật nét phấn hơi lệch tay */
function khung(x, y, w, h, c = 'w', fill = 0.1, sw = 2.2) {
  const j = () => rnd() * 3.2,
    m = mau(c);
  const d = `M${x + 6 + j()} ${y + j()}Q${x + w / 2} ${y + j()} ${x + w - 6 + j()} ${y + j()}Q${x + w + j() / 2} ${y} ${x + w} ${y + 7}Q${x + w + j()} ${y + h / 2} ${x + w + j()} ${y + h - 6}Q${x + w} ${y + h} ${x + w - 7} ${y + h + j() / 2}Q${x + w / 2} ${y + h + j()} ${x + 6 + j()} ${y + h + j()}Q${x} ${y + h} ${x} ${y + h - 7}Q${x + j()} ${y + h / 2} ${x + j() / 2} ${y + 7}Q${x} ${y} ${x + 6} ${y}Z`;
  return `<path d="${d}" fill="${m}" fill-opacity="${fill}" stroke="${m}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

/* b(x, y, rộng, cao, chữ, { z, c, sub, sz, sc, fill, w, f })  hộp có chữ ở giữa, tự xuống dòng và tự co chữ cho vừa
   sub dòng nhỏ phía dưới, sz cỡ dòng nhỏ (15), sc màu dòng nhỏ */
function b(x, y, w, h, s, o = {}) {
  let z = o.z || 18,
    sz = o.sz || 15,
    L,
    S,
    tot;
  for (let n = 0; n < 9; n++) {
    L = gap(s, w - 18, z);
    S = o.sub ? gap(o.sub, w - 16, sz) : [];
    tot = (L.length - 1) * z * 1.3 + z + (S.length ? z * 0.24 + S.length * sz * 1.36 : 0);
    if (tot <= h - 8) break;
    if (z > sz * 1.35) z *= 0.9;
    else {
      z *= 0.95;
      sz = Math.max(13, sz * 0.95);
    }
  }
  const y0 = y + h / 2 - tot / 2 + z * 0.86;
  return (
    khung(x, y, w, h, o.c || 'w', o.fill ?? 0.12) +
    t(x + w / 2, y0, L.join('\n'), { z, a: 'middle', w: o.w || 600, c: o.tc || o.c || 'w', f: o.f }) +
    (S.length
      ? t(x + w / 2, y0 + (L.length - 1) * z * 1.3 + z * 0.24 + sz * 1.26, S.join('\n'), {
          z: sz,
          a: 'middle',
          c: o.sc || 'w',
        })
      : '')
  );
}

/* a(x1, y1, x2, y2, { c, l, lz, lx, ly, k, n, h })  mũi tên
   l nhãn (lz cỡ chữ, lx ly xê dịch nhãn), k độ cong, n: 1 nét đứt, h: 'o' đầu tam giác rỗng | 0 không có đầu */
function a(x1, y1, x2, y2, o = {}) {
  const c = mau(o.c || 'w'),
    k = o.k || 0,
    mx = (x1 + x2) / 2 + (y2 - y1) * k,
    my = (y1 + y2) / 2 - (x2 - x1) * k;
  const g = Math.atan2(y2 - my, x2 - mx),
    h = 11,
    p = (q) => `${x2 - h * Math.cos(g + q)} ${y2 - h * Math.sin(g + q)}`;
  const head =
    o.h === 'o'
      ? `<path class="dau" d="M${x2} ${y2}L${x2 - 17 * Math.cos(g + 0.5)} ${y2 - 17 * Math.sin(g + 0.5)}L${x2 - 17 * Math.cos(g - 0.5)} ${y2 - 17 * Math.sin(g - 0.5)}Z" fill="${NEN}" stroke="${c}" stroke-width="2.4"/>`
      : o.h === 0
        ? ''
        : `<path class="dau" d="M${p(0.5)}L${x2} ${y2}L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
  return (
    `<path${o.n ? ' stroke-dasharray="7 7" class="dut"' : ''} d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>${head}` +
    (o.l
      ? t((x1 + x2) / 2 + (o.lx || 0), (y1 + y2) / 2 - 9 + (o.ly || 0) - ((x2 - x1) * k) / 2, o.l, {
          z: o.lz || 15,
          a: 'middle',
          c: o.c || 'w',
        })
      : '')
  );
}

/* ln(x1, y1, x2, y2, màu, nét đứt, độ dày)  đoạn thẳng */
const ln = (x1, y1, x2, y2, c = 'd', n, sw = 2.4) =>
  `<path${n ? ' stroke-dasharray="6 7" class="dut"' : ''} d="M${x1} ${y1}L${x2} ${y2}" stroke="${mau(c)}" stroke-width="${sw}" stroke-linecap="round" fill="none"/>`;

/* di(đường, { t, n, r, c, s, tay })  chấm tròn hoặc nhãn chạy lặp lại theo một đường SVG
   đường ví dụ 'M100 200L400 200', t giây cho một lượt (2.4), n số chấm chạy nối nhau, r bán kính, s chữ trong nhãn,
   tay: 1 chạy nhanh rồi dừng lại một lúc ở cuối đường. Ở đây chỉ khai báo, may/ghep.py mới vẽ. */
const di = (d, o = {}) =>
  `<g class="di" data-d="${d}" data-t="${o.t || 2.4}" data-n="${o.n || 1}" data-r="${o.r || 7}" data-c="${mau(o.c || 'y')}" data-s="${esc(o.s || '')}" data-dung="${o.tay ? 0.7 : 1}"></g>`;

/* tô màu cú pháp cho một dòng code */
const TK =
  /(\/\/.*$)|("[^"]*"|'[^']*')|\b(int|double|char|void|class|public|private|protected|static|extends|implements|interface|abstract|new|for|if|else|return|try|catch|finally|throw|throws|import|package|this|super|null|default|final|while|String|var|let|const|function)\b|\b(\d+(?:\.\d+)?)\b/gm;
function tomau(l, the = 'tspan', thuoc = 'fill="#"') {
  let o = '',
    i = 0;
  l.replace(TK, (m, k1, k2, k3, k4, p) => {
    o +=
      esc(l.slice(i, p)) +
      `<${the} ${thuoc.replace('#', k1 ? MAU.d : k2 ? MAU.g : k3 ? MAU.p : MAU.y)}>${esc(m)}</${the}>`;
    i = p + m.length;
    return m;
  });
  return o + esc(l.slice(i));
}

/* code(x, y, rộng, 'dòng 1\ndòng 2', { z, hl })  khối code
   hl: { bước: [số dòng, ...] } dòng được tô sáng từ bước đó tới bước kế tiếp có trong hl */
function code(x, y, w, s, o = {}) {
  const z = o.z || 16,
    lh = z * 1.52,
    L = s.split('\n'),
    h = L.length * lh + 22;
  let r = `<rect class="nen" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#10261f"/>`;
  const ks = Object.keys(o.hl || {})
    .map(Number)
    .sort((p, q) => p - q);
  ks.forEach((k, i) => {
    const n = ks[i + 1];
    r += at(
      k,
      o.hl[k]
        .map(
          (m) =>
            `<rect class="nen" x="${x + 4}" y="${y + 11 + (m - 1) * lh}" width="${w - 8}" height="${lh}" rx="4" fill="${MAU.y}" fill-opacity=".24"/>`,
        )
        .join(''),
      { o: Math.min(n ?? 99, Math.floor(k) + 1), f: 'mo' },
    );
  });
  return (
    r +
    L.map(
      (l, i) =>
        `<text xml:space="preserve" class="mono" font-size="${z}" fill="${MAU.w}" x="${x + 14}" y="${y + 11 + (i + 0.72) * lh}">${tomau(l) || ' '}</text>`,
    ).join('')
  );
}

/* at(bước, hình, { o, d, f })  hình chỉ hiện khi thầy nói tới bước đó. Đây là hàm quan trọng nhất.
   bước 3.2 là đoạn lời thứ 4 (đếm từ 0), chỗ dấu | thứ 2 của đoạn đó. Bước 0 là hiện ngay từ đầu cảnh.
   o biến mất ở bước nào, d trễ mấy giây,
   f kiểu hiện: '' vẽ dần, viết dần | 'pop' phóng ra | 'roi' rơi xuống | 'truot' trượt từ trái | 'mo' mờ dần rồi rõ */
const at = (k, s, o = {}) =>
  `<g class="st ${o.f || ''}" data-i="${Math.round(k * 10)}" data-o="${Math.round((o.o ?? 99) * 10)}" data-d="${o.d || 0}">${s}</g>`;

/* mv({ bước: [dx, dy] }, hình)  tới bước đó thì hình trượt đi một đoạn */
const mv = (m, s) =>
  `<g class="mv" data-m='${JSON.stringify(Object.fromEntries(Object.entries(m).map(([k, v]) => [Math.round(k * 10), v])))}'>${s}</g>`;

/* dấu đúng, dấu sai, vòng khoanh tay */
const dung = (x, y, r = 13) =>
  `<path d="M${x - r} ${y}L${x - r * 0.25} ${y + r * 0.75}L${x + r} ${y - r * 0.8}" stroke="${MAU.g}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const sai = (x, y, r = 11) =>
  `<path d="M${x - r} ${y - r}L${x + r} ${y + r}" stroke="${MAU.p}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${MAU.p}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const vong = (x, y, rx, ry, c = 'y') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${mau(c)}" stroke-width="3.4" transform="rotate(${(-2 * Math.min(1, 110 / rx)).toFixed(2)} ${x} ${y})"/>`;

/* hình minh hoạ, vẽ trong khung 60 x 60. Thêm hình mới: thêm một dòng ở đây. */
const HINH = {
  nguoi: '<circle cx="30" cy="18" r="11"/><path d="M8 56Q8 34 30 34Q52 34 52 56"/>',
  may: '<rect x="7" y="10" width="46" height="31" rx="3"/><path d="M2 50H58"/><path d="M22 41L20 50M38 41L40 50"/>',
  chu: '<rect x="12" y="4" width="36" height="52" rx="3"/><path d="M12 21H48M12 38H48"/><path d="M19 12H31M19 29H31M19 47H31"/><circle cx="41" cy="12.5" r="1.8"/><circle cx="41" cy="29.5" r="1.8"/><circle cx="41" cy="47" r="1.8"/>',
  dt: '<rect x="16" y="3" width="28" height="54" rx="5"/><path d="M26 50H34M16 12H44M16 44H44"/>',
  db: '<ellipse cx="30" cy="12" rx="20" ry="7"/><path d="M10 12V48Q10 55 30 55Q50 55 50 48V12"/><path d="M10 24Q10 31 30 31Q50 31 50 24M10 36Q10 43 30 43Q50 43 50 36"/>',
  may2: '<path d="M16 46Q3 46 4 34Q5 24 16 24Q19 10 32 11Q44 12 46 24Q57 25 56 36Q55 46 45 46Z"/>',
  thu: '<rect x="5" y="13" width="50" height="35" rx="3"/><path d="M5 16L30 35L55 16"/>',
  xo: '<path d="M8 14L14 54H46L52 14"/><ellipse cx="30" cy="14" rx="22" ry="6"/>',
  tep: '<path d="M13 4H37L48 15V56H13ZM37 4V15H48"/><path d="M20 26H41M20 35H41M20 44H34"/>',
  khoa: '<rect x="12" y="27" width="36" height="28" rx="4"/><path d="M19 27V18Q19 6 30 6Q41 6 41 18V27"/><path d="M30 38V46"/>',
  dong: '<circle cx="30" cy="30" r="25"/><path d="M30 14V30L41 37"/>',
  khien: '<path d="M30 4L52 12V30Q50 48 30 56Q10 48 8 30V12Z"/>',
  dia: '<rect x="6" y="18" width="48" height="26" rx="4"/><circle cx="45" cy="31" r="3"/><path d="M13 31H31"/>',
  loa: '<path d="M8 22H20L38 8V52L20 38H8Z"/><path d="M45 20Q52 30 45 40"/>',
  tai: '<path d="M18 26Q16 6 34 6Q50 8 47 26Q45 34 37 40Q36 55 26 54Q18 52 19 44"/><path d="M26 26Q27 15 35 16Q41 18 38 27Q32 31 34 37"/>',
  cho: '<path d="M14 32Q12 12 30 12Q48 12 46 32V38Q44 53 30 53Q16 53 14 38Z"/><path d="M17 17Q8 8 4 22Q4 34 13 35M43 17Q52 8 56 22Q56 34 47 35"/><circle cx="23" cy="29" r="2"/><circle cx="37" cy="29" r="2"/><path d="M26 38H34L30 42ZM30 42V47"/>',
  meo: '<path d="M13 26L11 7L23 15Q30 13 37 15L49 7L47 26Q50 50 30 51Q10 50 13 26Z"/><circle cx="22" cy="29" r="2"/><circle cx="38" cy="29" r="2"/><path d="M28 37L30 39.500L32 37"/><path d="M18 37L4 34M18 41L5 45M42 37L56 34M42 41L55 45"/>',
  nha: '<path d="M5 31L30 8L55 31"/><path d="M12 26V54H48V26"/><path d="M25 54V38H36V54"/>',
  xe: '<path d="M10 42H4V31L14 28L21 16H41L49 28L56 32V42H50M22 42H38"/><circle cx="16" cy="43" r="6"/><circle cx="44" cy="43" r="6"/><path d="M18 28H47M31 17V28"/>',
  sach: '<path d="M30 14Q20 7 5 9V49Q20 46 30 53Q40 46 55 49V9Q40 7 30 14Z"/><path d="M30 14V53"/>',
  den: '<path d="M22 42Q12 34 13 23Q15 7 30 7Q45 7 47 23Q48 34 38 42V47H22Z"/><path d="M24 52H36"/>',
  kinh: '<circle cx="25" cy="25" r="18"/><path d="M38 38L55 55"/>',
  banh: '<circle cx="30" cy="30" r="8"/><circle cx="30" cy="30" r="18"/><path d="M30 4V12M30 48V56M4 30H12M48 30H56M12 12L17.500 17.500M42.500 42.500L48 48M48 12L42.500 17.500M17.500 42.500L12 48"/>',
  lich: '<rect x="7" y="11" width="46" height="43" rx="3"/><path d="M7 23H53M20 6V16M40 6V16"/><path d="M18 33H23M28 33H33M38 33H43M18 43H23M28 43H33"/>',
  tien: '<circle cx="30" cy="30" r="24"/><path d="M38 21Q30 15 24 20Q20 27 30 30Q41 33 37 40Q30 46 22 39M30 12V48"/>',
  co: '<path d="M14 56V7H47L39 17L47 27H14"/>',
  web: '<circle cx="30" cy="30" r="24"/><path d="M6 30H54M30 6Q14 30 30 54Q46 30 30 6"/><path d="M10 18Q30 27 50 18M10 42Q30 33 50 42"/>',
  hop: '<path d="M30 5L53 17V43L30 55L7 43V17Z"/><path d="M7 17L30 28L53 17M30 28V55"/>',
  but: '<path d="M7 53L12 38L42 8L52 18L22 48Z"/><path d="M36 14L46 24"/>',
  bieu: '<path d="M7 5V53H56"/><path d="M17 44V32M28 44V22M39 44V28M50 44V12"/>',
  atm: '<rect x="9" y="5" width="42" height="50" rx="3"/><rect x="16" y="12" width="28" height="15"/><path d="M16 36H44M20 36V46H40V36"/>',
  tay: '<path d="M20 55V30Q20 25 24 25V12Q24 7 28 7Q32 7 32 12V24L44 28Q49 30 47 38L43 55Z"/>',
  banlam: '<path d="M4 26H56M10 26V52M50 26V52"/><path d="M22 26V14H40V26"/>',
  bep: '<path d="M14 26Q4 20 12 12Q20 4 30 12Q40 4 48 12Q56 20 46 26V40H14Z"/><path d="M14 52H46V40H14Z"/>',
  pizza:
    '<path d="M6 14Q30 2 54 14L30 56Z"/><circle cx="24" cy="22" r="3.500"/><circle cx="37" cy="21" r="3.500"/><circle cx="30" cy="35" r="3.500"/>',
};

/* h(tên, x, y, cỡ, màu)  đặt một hình minh hoạ */
const h = (n, x, y, z = 60, c = 'w') =>
  `<g transform="translate(${x},${y}) scale(${z / 60})" fill="none" stroke="${mau(c)}" stroke-width="${((2.4 * 60) / z).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${HINH[n]}</g>`;
