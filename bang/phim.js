/* ===== MÁY QUAY BẢNG =====
   dungCanh(k)     dựng cảnh thứ k lên bảng, chưa có thời gian
   lich(moc, dai)  gắn thời gian cho từng bước, trả về những khung hình có thay đổi và các chấm chạy
   ve(t)           đưa bảng về đúng trạng thái tại giây t. Chỉ phụ thuộc t, nên quay khung nào cũng được.
   Phần Python (may/ghep.py) gọi ba hàm này qua trình duyệt. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const kep = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ra = (x) => 1 - (1 - x) ** 3,
  vaoRa = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
  nay = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const NS = 'http://www.w3.org/2000/svg';
let MUC = [],
  GOI = [],
  dem = 0,
  CANH_HT = null,
  VUNG = {};
const ghiVung = (i, e) => {
  const r = e.getBoundingClientRect();
  if (r.height < 1 || r.width < 1) return;
  const v = VUNG[i] || (VUNG[i] = [1e9, -1e9]);
  v[0] = Math.min(v[0], r.top);
  v[1] = Math.max(v[1], r.bottom);
};
/* bảng thật rộng 1536 x 864 điểm ảnh, hình vẽ dùng hệ toạ độ 960 x 540 */
const bang = $('#bang');
/* ---- gom các nét, chữ trong một svg thành danh sách mục, mỗi mục có thời điểm và kiểu hiện ---- */
function gom(svg, goc = 0) {
  const nh = new Map(),
    ds = [],
    mua = new Set($$('.st', svg).map((g) => +g.dataset.o));
  const lay = (g) => {
    if (!nh.has(g)) nh.set(g, { n: 0, cuoi: 0, la: [] });
    return nh.get(g);
  };
  for (const g of $$('.st', svg)) {
    const kieu = ['pop', 'roi', 'mo', 'truot'].find((c) => g.classList.contains(c)),
      i = +g.dataset.i,
      o = +g.dataset.o,
      d = +g.dataset.d + (i > 0 && mua.has(i) ? 0.2 : 0);
    g._i = i;
    g._o = o;
    g._d = d;
    ghiVung(i, g);
    if (kieu) ds.push({ kieu, el: g, i, d, dai: kieu == 'mo' ? 0.3 : kieu == 'pop' ? 0.42 : 0.5 });
    if (o < 900) ds.push({ kieu: 'thoat', el: g, i: o, d: 0, dai: 0.28, vao: i });
  }
  for (const e of svg.querySelectorAll('path,text,circle,ellipse,rect,line')) {
    if (e.closest('defs,clipPath,.di')) continue;
    const g = e.closest('.st'),
      i = g ? g._i : goc,
      d0 = g ? g._d : 0.35;
    if (g && ['pop', 'roi', 'mo', 'truot'].some((c) => g.classList.contains(c))) continue;
    lay(g).la.push({ e, i, d0 });
  }
  for (const [g, x] of nh) {
    const N = x.la.length,
      buoc = Math.min(0.055, 1.1 / Math.max(1, N));
    let truoc = 0;
    x.la.forEach(({ e, i, d0 }, n) => {
      let d = d0 + n * buoc;
      const m = { el: e, i };
      if (e.tagName == 'text') {
        const L = $$('tspan', e).filter((s) => s.parentNode == e),
          nhieu = L.length > 1 && L.some((s) => s.hasAttribute('dy')),
          z = +e.getAttribute('font-size');
        const h = e.getBBox(),
          nd = e.textContent.length;
        m.kieu = 'chu';
        m.dai = kep(0.16 + nd * 0.012, 0.2, 0.75);
        const c = document.createElementNS(NS, 'clipPath');
        c.id = 'c' + ++dem;
        const so = nhieu ? L.length : 1,
          lh = nhieu ? z * 1.36 : 0,
          y0 = nhieu ? +e.getAttribute('y') - z * 1.02 : h.y - 3;
        m.hop = [];
        for (let q = 0; q < so; q++) {
          const r = document.createElementNS(NS, 'rect');
          r.setAttribute('x', h.x - 4);
          r.setAttribute('y', y0 + q * lh);
          r.setAttribute('height', nhieu ? z * 1.4 : h.height + 6);
          r.setAttribute('width', 0);
          c.append(r);
          m.hop.push(r);
        }
        m.rong = h.width + 8;
        svg.append(c);
        m.cp = `url(#${c.id})`;
      } else if (e.classList.contains('nen')) {
        m.kieu = 'mo';
        m.dai = 0.22;
      } else if (e.classList.contains('dau')) {
        m.kieu = 'mo';
        m.dai = 0.12;
        d = truoc - 0.04;
      } else {
        const coNet = e.getAttribute('stroke') || e.closest('g[stroke]');
        if (!coNet) {
          m.kieu = 'mo';
          m.dai = 0.25;
        } else {
          const L = e.getTotalLength();
          m.kieu = 'net';
          m.L = L;
          m.dai = e.classList.contains('cham') ? 1.6 : kep(0.16 + L / 1500, 0.18, 0.6);
          m.dut = e.classList.contains('dut');
          if (m.dut) m.mau = (e.getAttribute('stroke-dasharray') || '7 7').split(/[ ,]+/).map(Number);
          const f = e.getAttribute('fill');
          m.fo = f && f != 'none' ? (e.getAttribute('fill-opacity') ?? '1') : null;
        }
      }
      m.d = d;
      truoc = d + m.dai;
      ds.push(m);
    });
  }
  for (const g of $$('.mv', svg)) ds.push({ kieu: 'mv', el: g, m: JSON.parse(g.dataset.m) });
  for (const g of $$('.di', svg)) {
    const cha = g.closest('.st'),
      p = document.createElementNS(NS, 'path');
    p.setAttribute('d', g.dataset.d);
    g.append(p);
    const L = p.getTotalLength(),
      M = svg.getScreenCTM(),
      N = 60,
      pts = [];
    for (let q = 0; q <= N; q++) {
      const u = p.getPointAtLength((L * q) / N);
      pts.push([+(u.x * M.a + M.e).toFixed(1), +(u.y * M.d + M.f).toFixed(1)]);
    }
    p.remove();
    GOI.push({
      pts,
      t: +g.dataset.t,
      n: +g.dataset.n,
      r: +g.dataset.r * M.a,
      c: g.dataset.c,
      s: g.dataset.s,
      dung: +g.dataset.dung,
      i: cha ? cha._i : 0,
      o: cha ? cha._o : 990,
      d: (cha ? cha._d : 0) + 0.35,
    });
  }
  MUC.push(...ds);
}
/* ---- chữ HTML: tách từng từ để viết dần ---- */
function tachTu(el, i, d, toc = 70) {
  let n = 0;
  const di = (nut) => {
    for (const x of [...nut.childNodes]) {
      if (x.nodeType == 3) {
        const f = document.createDocumentFragment();
        for (const m of x.textContent.split(/(\s+)/)) {
          if (!m) continue;
          if (/^\s+$/.test(m)) {
            f.append(m);
            n++;
            continue;
          }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = m;
          f.append(s);
          MUC.push({ kieu: 'tu', el: s, i, d: d + n / toc, dai: Math.max(0.07, m.length / toc) });
          ghiVung(i, s);
          n += m.length;
        }
        x.replaceWith(f);
      } else di(x);
    }
  };
  di(el);
  return d + n / toc;
}
/* mỗi cảnh có một hạt ngẫu nhiên riêng theo mã, nên nét phấn lệch tay không đổi giữa các lần quay */
const hatTu = (s) => [...s].reduce((x, k) => (x * 31 + k.charCodeAt(0)) % 1000003, 7) + 1;
/* ---- dựng từng loại cảnh ---- */
function dungCanh(k) {
  const c = CANH[k];
  CANH_HT = c;
  MUC = [];
  GOI = [];
  VUNG = {};
  hat = hatTu(c.id);
  bang.innerHTML = '';
  if (c.loai == 'bai') {
    const z = c.ten.length > 58 ? 25 : c.ten.length > 48 ? 28 : 31;
    bang.innerHTML = `<svg class="lop" viewBox="0 0 960 540"><g class="st" data-i="0" data-o="990" data-d="0">${t(40, 53, c.ten, { z, f: 'tay', c: 'y', w: 600 })}<path id="gach" d="M40 68" stroke="${MAU.y}" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>${[c.hinh()].flat(9).join('')}</svg>`;
    const w = $('text', bang).getBBox().width;
    $('#gach').setAttribute('d', `M41 67Q${40 + w * 0.3} 64.500 ${40 + w * 0.55} 67T${40 + w} 66`);
    gom($('svg', bang), 0);
  } else if (c.loai == 'phan') {
    bang.innerHTML = `<svg class="lop" viewBox="0 0 960 540">${thePhan(c).flat(9).join('')}</svg>`;
    gom($('svg', bang), 0);
  } else if (c.loai == 'bia') {
    bang.innerHTML = `<svg class="lop" viewBox="0 0 960 540">${BIA().flat(9).join('')}</svg>`;
    gom($('svg', bang), 0);
  } else dungCau(c);
  return {
    id: c.id,
    loai: c.loai,
    ch: c.ch,
    so: c.so || 0,
    ten: c.ten || '',
    nhip: c.nhip.map((n) => ({
      b: n.b,
      t: hienC(n.t),
      kieu: n.kieu || '',
      ks: n.ks || null,
      thieu: !!n.thieu,
      cho: !!n.cho,
    })),
  };
}
/* ---- cảnh bìa: ba dòng chữ và các hình minh hoạ xung quanh ---- */
const HINH_BIA = [
  ['may', 70, 60, 84, 'b'],
  ['db', 214, 44, 62, 'g'],
  ['web', 352, 40, 64, 'p'],
  ['dt', 548, 38, 66, 'o'],
  ['may2', 668, 48, 84, 'b'],
  ['chu', 818, 58, 84, 'y'],
  ['sach', 58, 226, 80, 'o'],
  ['khoa', 826, 232, 70, 'g'],
  ['kinh', 64, 410, 74, 'p'],
  ['bieu', 212, 452, 58, 'y'],
  ['den', 398, 448, 58, 'g'],
  ['banh', 540, 450, 58, 'b'],
  ['thu', 684, 452, 62, 'p'],
  ['tep', 820, 414, 72, 'o'],
];
const BIA = () => {
  const [d1, d2 = '', d3 = ''] = TT.bia;
  const z = Math.min(78, 1180 / Math.max(d1.length, d2.length));
  return [
    at(0, t(480, 232, d1, { a: 'middle', z, f: 'tay', c: 'w', w: 700 }), { d: 0.1 }),
    at(0, t(480, 328, d2, { a: 'middle', z, f: 'tay', c: 'y', w: 700 }), { d: 0.65 }),
    at(
      0,
      `<path d="M300 352Q400 338 480 349T664 342" stroke="${MAU.y}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      { d: 1.25 },
    ),
    at(0, t(480, 408, d3, { a: 'middle', z: 24, c: 'w' }), { d: 1.5 }),
    ...(TT.bia_hinh || HINH_BIA).map(([n, x, y, z, c], q) => at(0, h(n, x, y, z, c), { d: 0.35 + q * 0.13 })),
  ];
};
/* ---- thẻ mở phần: số phần thật lớn, tên phần, danh sách bài ---- */
const thePhan = (c) => {
  const bai = DS.filter((x) => x.ch == c.ch && x.loai == 'bai' && !x.chi_in).map(
      (x) => x.ngan || x.ten.split(':')[0],
    ),
    soCau = CANH.filter((x) => x.ch == c.ch && x.loai == 'cau').length,
    max = Math.max(0, ...c.nhip.map((n) => n.b)),
    luc2 = Math.min(0.1, max / 10); // danh sách bài hiện ở dấu | đầu tiên của lời dẫn, nếu có
  const n = bai.length,
    cot = n > 5 ? 2 : 1,
    L = gap(c.ten, 440, 46);
  const y0 = L.length > 1 ? 312 : 264,
    dong = Math.ceil(n / cot),
    buoc = Math.min(48, (478 - y0) / Math.max(1, dong));
  return [
    at(
      0,
      t(236, 336, String(c.so), { a: 'middle', z: 290, f: 'tay', c: 'y', w: 700 }) +
        ln(412, 112, 412, 452, 'd', 1),
    ),
    at(
      0,
      t(456, 146, 'Phần ' + c.so, { z: 29, c: 'd' }) +
        L.map((l, i) => t(456, 202 + i * 54, l, { z: 46, f: 'tay', c: 'w', w: 700 })).join(''),
      { d: 0.35 },
    ),
    ...bai.map((s, i) => {
      const x = 462 + (i % cot) * 246,
        y = y0 + Math.floor(i / cot) * buoc;
      return at(
        luc2,
        `<circle cx="${x}" cy="${y - 7}" r="5" fill="${MAU.y}"/>` +
          t(x + 17, y, s, { z: cot > 1 ? 20.5 : 25 }),
        { d: 0.15 + i * 0.13 },
      );
    }),
    soCau
      ? at(luc2, t(456, Math.min(506, y0 + dong * buoc + 18), soCau + ' câu hỏi', { z: 22, c: 'd' }), {
          d: 0.3 + n * 0.13,
        })
      : '',
  ];
};
/* ---- bảng câu hỏi: đề, code, các đáp án kèm lời giải, khung lưu ý và ghi nhớ ---- */
function dungCau(c) {
  const b = c.b,
    e = (x) => esc(hienC(x || ''));
  const da = new Set(b.dung),
    bd = {},
    nb = (k) => c.nhip.find((n) => n.kieu == k)?.b;
  let bNho = nb('nho'),
    bLuu = nb('luuy');
  b.dung.forEach((j) => (bd[j] = 10));
  const thieu = new Set();
  for (const n of c.nhip)
    if (n.kieu == 'sai')
      for (const j of n.ks) {
        bd[j] = n.b;
        if (n.thieu) thieu.add(j);
      }
  const dong = b.chon
    .map(
      (s, j) =>
        `<div class="lc" data-j="${j}"><div class="chu">${CHU[j]}</div><div class="nd"><div class="cn">${esc(s)}</div><div class="ly" style="color:${da.has(j) ? MAU.g : thieu.has(j) ? MAU.y : MAU.p}">${e(b.vi_sao[j])}</div></div></div>`,
    )
    .join('');
  const de = `${b.nhan ? `<div class="nhan">${esc(b.nhan)}</div>` : ''}<div class="en"><span class="so">${c.so ? 'Câu ' + c.so + '.' : 'Thêm.'}</span>${esc(b.de)}</div>${b.dich ? `<div class="vi">${e(b.dich)}</div>` : ''}`;
  const ma = b.ma
    ? `<pre>${b.ma
        .split('\n')
        .map(
          (l, q) =>
            `<span class="l" data-l="${q + 1}"><i></i><span>${tomau(l, 'span', 'style="color:#"') || ' '}</span></span>`,
        )
        .join('')}</pre>`
    : '';
  const cuoi = `<div class="cuoi">${bLuu ? `<div class="ghi luuy">Lưu ý: ${e(b.luuy || b.loi?.luuy)}</div>` : ''}<div class="ghi nho">Ghi nhớ: ${e(b.nho)}</div></div>`;
  const canh = !b.ma && Math.max(...b.chon.map((s) => s.length)) <= 34;
  bang.innerHTML = `<div id="cau">${ma ? `<div class="hai"><div>${`<div class="de">${de}</div>` + ma}</div><div class="ds">${dong}</div></div>` : `<div class="de">${de}</div><div class="ds${canh ? ' canh' : ''}">${dong}</div>`}${cuoi}</div>`;
  const q = $('#cau');
  if (b.ma) {
    const dai = Math.max(...b.ma.split('\n').map((l) => l.length)),
      so = b.ma.split('\n').length;
    q.style.setProperty('--code', Math.min(28, 616 / (dai * 0.6), so > 8 ? 25 : 28).toFixed(2) + 'px');
  }
  /* co chữ dần cho tới khi vừa bảng, --s là tỉ lệ chữ */
  const cao = () => {
    const r = [...$$('.de,.ds,pre,.hai>div', q)].map((x) => x.getBoundingClientRect().bottom),
      ct = $('.cuoi', q).getBoundingClientRect();
    return Math.max(...r) + 16 - ct.top;
  };
  const cot = () => {
    if (canh) {
      const w = Math.max(
        ...$$('.cn', q).map((x) => {
          x.style.whiteSpace = 'nowrap';
          const r = document.createRange();
          r.selectNodeContents(x);
          const v = r.getBoundingClientRect().width;
          x.style.whiteSpace = '';
          return v;
        }),
      );
      q.querySelector('.ds').style.setProperty('--cot', Math.max(150, Math.ceil(w) + 8) + 'px');
    }
  };
  let s = canh ? 1.2 : 1.14;
  for (; s > 0.6; s -= 0.02) {
    q.style.setProperty('--s', s.toFixed(2));
    cot();
    const ct = $('.cuoi', q).getBoundingClientRect();
    if (cao() <= 0 && ct.bottom <= 864 - 20) break;
  }
  q.dataset.s = s.toFixed(2);
  /* canh giữa khoảng trống còn lại một chút */
  {
    const du = -cao();
    if (du > 40 && !b.ma) {
      const ds = $('.ds', q),
        n = b.chon.length,
        them = Math.min(16, (du - 24) / (n + 1));
      ds.style.rowGap = `calc(14px*var(--s) + ${them}px)`;
      ds.style.marginTop = `calc(22px*var(--s) + ${them}px)`;
    }
  }
  /* thời điểm hiện chữ */
  let d = tachTu($('.en', q), 0, 0.05, 95);
  if ($('.nhan', q)) tachTu($('.nhan', q), 0, 0, 90);
  if ($('.vi', q)) d = tachTu($('.vi', q), 0, d * 0.55 + 0.1, 110);
  if (b.ma) {
    MUC.push({ kieu: 'moh', el: $('pre', q), i: 0, d: 0.45, dai: 0.3 });
    $$('pre .l>span', q).forEach((x, n) =>
      MUC.push({ kieu: 'lau', el: x, i: 0, d: 0.6 + n * 0.07, dai: 0.3 }),
    );
  }
  $$('.lc', q).forEach((x, j) => {
    const d0 = 0.75 + j * 0.2;
    MUC.push({ kieu: 'moh', el: $('.chu', x), i: 0, d: d0, dai: 0.2 });
    tachTu($('.cn', x), 0, d0 + 0.05, 110);
    const bj = bd[j] ?? 10,
      cung = Object.entries(bd).filter(([p, v]) => v == bj && +p < j).length;
    tachTu($('.ly', x), bj, 0.35 + cung * 0.35, 72);
  });
  if ($('.luuy', q)) tachTu($('.luuy', q), bLuu, 0.3, 90);
  tachTu($('.nho', q), bNho, 0.3, 80);
  /* lớp nét phấn: khung, gạch, dấu */
  const H = (x) => x.getBoundingClientRect();
  let v = '';
  $$('.lc', q).forEach((x, j) => {
    const r = H(x),
      c1 = H($('.chu', x)),
      bj = (bd[j] ?? 10) / 10,
      cung = Object.entries(bd).filter(([p, w]) => +w == bj * 10 && +p < j).length,
      tr = cung * 0.35,
      cx = c1.left + c1.width / 2,
      cy = c1.top + c1.height / 2,
      R = c1.width / 2;
    v += at(
      0,
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${MAU.w}" stroke-opacity=".75" stroke-width="3"/>`,
      { d: 0.75 + j * 0.2 },
    );
    if (da.has(j))
      v +=
        at(1, khung(r.left, r.top, r.width, r.height, 'g', 0.13, 3.4), { d: tr }) +
        at(
          1,
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${NEN}" stroke="${MAU.g}" stroke-width="3.6"/>` +
            dung(cx, cy + 1, R * 0.52),
          { d: 0.12 + tr, f: '' },
        );
    else if (thieu.has(j))
      v += at(
        bj,
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${MAU.y}" stroke-width="4.5"/>`,
        { d: tr },
      );
    else {
      v += at(
        bj,
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${NEN}" stroke="${MAU.p}" stroke-width="3.6"/>` +
          sai(cx, cy, R * 0.42),
        { d: tr },
      );
      const rg = document.createRange();
      rg.selectNodeContents($('.cn', x));
      const dg = [];
      for (const u of rg.getClientRects()) {
        if (u.width < 2) continue;
        const o = dg.at(-1);
        if (o && Math.abs(o.y - u.top) < 14) {
          o.x2 = Math.max(o.x2, u.right);
          o.x1 = Math.min(o.x1, u.left);
        } else dg.push({ x1: u.left, x2: u.right, y: u.top, h: u.height });
      }
      dg.forEach(
        (o, n) =>
          (v += at(
            bj,
            `<path d="M${o.x1 - 5} ${o.y + o.h * 0.57}Q${(o.x1 + o.x2) / 2} ${o.y + o.h * 0.5} ${o.x2 + 6} ${o.y + o.h * 0.55}" stroke="${MAU.p}" stroke-opacity=".85" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
            { d: 0.1 + tr + n * 0.14 },
          )),
      );
    }
  });
  if ($('.luuy', q)) {
    const r = H($('.luuy', q));
    v += at(bLuu / 10, khung(r.left, r.top, r.width, r.height, 'b', 0.1, 3));
  }
  {
    const r = H($('.nho', q));
    v += at(bNho / 10, khung(r.left, r.top, r.width, r.height, 'y', 0.12, 3.4));
  }
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('class', 'lop');
  sv.setAttribute('viewBox', '0 0 1536 864');
  sv.innerHTML = v;
  bang.append(sv);
  /* tô sáng dòng code theo từng nhịp */
  if (b.ma && b.sang)
    for (const [kk, ds] of Object.entries(b.sang)) {
      const bs = kk == 'dung' ? 10 : c.nhip.find((n) => n.ma && n.ma.includes(kk))?.b;
      if (bs == null) continue;
      for (const l of ds) {
        const el = $(`pre .l[data-l="${l}"] i`, q);
        if (el) (el._hl ||= []).push(bs);
      }
    }
  $$('pre .l i', q).forEach((el) => {
    if (el._hl) MUC.push({ kieu: 'hl', el, ks: [...new Set(el._hl)] });
  });
  gom(sv, 0);
  /* chỗ đặt đồng hồ đếm giây: giữa vùng ghi nhớ */
  const r = H($('.cuoi', q));
  c.dongho = [1536 - 46 - 64, Math.min(864 - 70, Math.max(r.top + r.height / 2, 790))];
}
/* ---- gắn thời gian: MOC là [[bước, giây bắt đầu], ...] ---- */
let MOC = [];
const luc = (b) => {
  if (b <= 0) return 0;
  for (const [m, s] of MOC) if (m >= b) return s;
  return 1e9;
};
function lich(moc, dai) {
  MOC = moc.slice().sort((a, b) => a[0] - b[0]);
  const kh = [];
  for (const m of MUC) {
    m.p = -1;
    if (m.kieu == 'mv') {
      m.mo = Object.keys(m.m)
        .map(Number)
        .sort((a, b) => a - b)
        .map((k) => ({ t: luc(k), v: m.m[k] }));
      m.mo.forEach((x, n) => {
        if (x.t < 1e8 && (n > 0 || x.t > 0)) kh.push([x.t, x.t + 0.75]);
      });
      continue;
    }
    if (m.kieu == 'hl') {
      const bs = MOC.map((x) => x[0]);
      m.kh = m.ks.map((k) => {
        const s = bs.find((x) => x > k);
        return [luc(k), s == null ? 1e9 : luc(s)];
      });
      for (const [a, b] of m.kh) {
        if (a < 1e8) kh.push([a, a + 0.3]);
        if (b < 1e8) kh.push([b, b + 0.3]);
      }
      continue;
    }
    m.t0 = luc(m.i) + (m.d || 0);
    if (m.t0 < 1e8) kh.push([m.t0, m.t0 + m.dai]);
  }
  const F = 30,
    s = new Set();
  for (const [a, b] of kh)
    for (let f = Math.max(0, Math.floor(a * F)); f <= Math.ceil(b * F) + 1 && f < dai * F; f++) s.add(f);
  s.add(0);
  return {
    khung: [...s].sort((a, b) => a - b),
    goi: GOI.map((g) => ({ ...g, t0: luc(g.i) + g.d, t1: luc(g.o) })).filter((g) => g.t0 < 1e8),
    dongho: CANH_HT.dongho || null,
    vung: VUNG,
  };
}
/* ---- đưa bảng về trạng thái ở giây t ---- */
function ve(t) {
  for (const m of MUC) {
    const e = m.el;
    if (m.kieu == 'mv') {
      let x = [0, 0],
        q = 0;
      m.mo.forEach((o, n) => {
        if (o.t > 1e8) return;
        const p = n == 0 && o.t <= 0 ? 1 : vaoRa(kep((t - o.t) / 0.7));
        x = [x[0] + (o.v[0] - x[0]) * p, x[1] + (o.v[1] - x[1]) * p];
      });
      const s = `translate(${x[0].toFixed(2)},${x[1].toFixed(2)})`;
      if (m.s !== s) {
        m.s = s;
        e.setAttribute('transform', s);
      }
      continue;
    }
    if (m.kieu == 'hl') {
      let v = 0;
      for (const [a, b] of m.kh) v = Math.max(v, Math.min(kep((t - a) / 0.25), 1 - kep((t - b) / 0.25)));
      v = +(v * 0.26).toFixed(3);
      if (m.p !== v) {
        m.p = v;
        e.style.opacity = v;
      }
      continue;
    }
    const p = kep((t - m.t0) / m.dai);
    if (p === m.p) continue;
    const dau = m.p < 0;
    m.p = p;
    switch (m.kieu) {
      case 'net':
        if (p <= 0) {
          e.style.display = 'none';
          break;
        }
        if (m.p0 !== 1) {
          e.style.display = '';
          m.p0 = 1;
        }
        if (p >= 1) {
          if (m.dut) e.setAttribute('stroke-dasharray', m.mau.join(' '));
          else e.removeAttribute('stroke-dasharray');
          if (m.fo != null) e.setAttribute('fill-opacity', m.fo);
          break;
        }
        {
          const L = m.L * vaoRa(p) ** 0.9;
          if (m.dut) {
            const A = [];
            let x = 0,
              q = 0;
            while (x < L) {
              const g = Math.min(m.mau[q % m.mau.length], L - x);
              A.push(g.toFixed(1));
              x += g;
              q++;
            }
            if (A.length % 2 == 0) A.push(0);
            A.push((m.L + 20).toFixed(0));
            e.setAttribute('stroke-dasharray', A.join(' '));
          } else e.setAttribute('stroke-dasharray', `${L.toFixed(1)} ${(m.L + 20).toFixed(0)}`);
          if (m.fo != null) e.setAttribute('fill-opacity', (m.fo * kep((p - 0.35) / 0.65)).toFixed(3));
        }
        break;
      case 'chu':
        if (p <= 0) {
          e.style.display = 'none';
          break;
        }
        if (m.p0 !== 1) {
          e.style.display = '';
          m.p0 = 1;
        }
        if (p >= 1) {
          e.removeAttribute('clip-path');
          break;
        }
        e.setAttribute('clip-path', m.cp);
        {
          const N = m.hop.length;
          m.hop.forEach((r, q) => r.setAttribute('width', (m.rong * kep(p * N - q)).toFixed(1)));
        }
        break;
      case 'mo':
        e.style.display = p <= 0 ? 'none' : '';
        e.style.opacity = p >= 1 ? '' : p.toFixed(3);
        break;
      case 'moh':
        e.style.opacity = p.toFixed(3);
        break;
      case 'tu':
        e.style.clipPath = p >= 1 ? '' : `inset(-20% ${(100 - 100 * p).toFixed(1)}% -20% -5%)`;
        e.style.visibility = p <= 0 ? 'hidden' : '';
        break;
      case 'lau':
        e.style.display = 'inline-block';
        e.style.clipPath = p >= 1 ? '' : `inset(-10% ${(100 - 100 * p).toFixed(1)}% -10% 0)`;
        break;
      case 'pop':
      case 'roi':
      case 'truot':
        {
          if (p <= 0) {
            e.style.display = 'none';
            break;
          }
          e.style.display = '';
          e.style.opacity = kep(p * 2.6).toFixed(3);
          if (p >= 1) {
            e.removeAttribute('transform');
            e.style.opacity = '';
            break;
          }
          if (m.kieu == 'pop') {
            m.tam ??= (() => {
              e.removeAttribute('transform');
              const b = e.getBBox();
              return [b.x + b.width / 2, b.y + b.height / 2];
            })();
            const s = (0.6 + 0.4 * nay(p)).toFixed(4);
            e.setAttribute(
              'transform',
              `translate(${m.tam[0]},${m.tam[1]}) scale(${s}) translate(${-m.tam[0]},${-m.tam[1]})`,
            );
          } else if (m.kieu == 'roi') {
            const y = p < 0.62 ? -46 * (1 - (p / 0.62) ** 2) : -7 * Math.sin(((p - 0.62) / 0.38) * Math.PI);
            e.setAttribute('transform', `translate(0,${y.toFixed(2)})`);
          } else e.setAttribute('transform', `translate(${(-50 * (1 - ra(p))).toFixed(2)},0)`);
        }
        break;
      case 'thoat': {
        if (p <= 0) {
          if (!dau || m.an) {
            e.style.display = '';
          }
          break;
        }
      }
    }
    if (m.kieu == 'thoat') {
      if (p >= 1) {
        e.style.display = 'none';
        m.an = 1;
      } else if (p > 0) {
        e.style.display = '';
        e.style.opacity = (1 - p).toFixed(3);
      } else {
        e.style.opacity = '';
      }
    }
  }
  return 1;
}
const sanSang = document.fonts.ready
  .then(() =>
    Promise.all(
      [
        '400 20px "Be Vietnam Pro"',
        '500 20px "Be Vietnam Pro"',
        '600 20px "Be Vietnam Pro"',
        '700 20px "Be Vietnam Pro"',
        '400 20px "Playpen Sans"',
        '600 20px "Playpen Sans"',
        '700 20px "Playpen Sans"',
        '400 20px "JetBrains Mono"',
        '600 20px "JetBrains Mono"',
        '700 20px "JetBrains Mono"',
      ].map((f) => document.fonts.load(f, 'aăâđêôơư ệ Ộ')),
    ),
  )
  .then(() => document.fonts.size);

/* ---- danh sách cảnh cho phần Python ---- */
const NET = [khung, dung, sai, tomau, TK, NEN, Object.values(MAU)].map(String); // nét dùng trong bảng câu hỏi
function dsCanh() {
  return CANH.map((c, k) => {
    hat = hatTu(c.id);
    const hinh =
      c.loai == 'bai'
        ? [c.hinh()].flat(9).join('')
        : c.loai == 'phan'
          ? thePhan(c).flat(9).join('')
          : c.loai == 'bia'
            ? BIA().flat(9).join('')
            : [c.de, c.dich, c.ma, c.chon, c.dung, c.vi_sao, c.nho, c.luuy, c.nhan, c.sang, c.so, NET];
    return {
      k,
      id: c.id,
      loai: c.loai,
      ch: c.ch,
      so: c.so || 0,
      ten: c.ten || c.de || '',
      tin: c.tin,
      doc: c.nhip.map((n) => docC(n.t)),
      /* mọi thứ quyết định hình của cảnh, để biết cảnh nào phải quay lại */
      dau: JSON.stringify([
        c.loai,
        c.ten,
        c.nhip,
        hinh,
        c.tin,
        k ? CANH[k - 1].tin : null,
        k == CANH.length - 1,
      ]),
    };
  });
}
