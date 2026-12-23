/* ===== DỰNG TÀI LIỆU IN =====
   Dùng chung nội dung với video: phần ghi của mỗi bài, hình lấy từ bảng ở các bước ghi trong buoc, câu hỏi kèm lời giải.
   Bài không viết ghi thì lấy lời giảng làm chữ. */

/* màu phấn trên bảng đổi sang màu mực trên giấy trắng */
const MUC_IN = { w: '#22302c', y: '#8f6200', p: '#b23a31', b: '#1d5f9c', g: '#2a7a3e', o: '#b4570f', d: '#64756d' };
const NHAT = { y: '#ffdf80', b: '#a9d3f0', g: '#a8d89a', p: '#f3b3ac', o: '#f6c39a' };
const DOI = { [NEN]: '#ffffff', '#10261f': '#f1f4ee', '#0b1a15': '#d5dcd4' };
for (const k in MUC_IN) DOI[MAU[k]] = MUC_IN[k];
const mauIn = (s) => s.replace(/#[0-9a-f]{6}/g, (m) => DOI[m] || m);
function sangGiay(svg) {
  for (const e of $$('*', svg)) {
    const f = e.getAttribute('fill'),
      ro = e.getAttribute('fill-opacity'),
      nen = ['rect', 'path', 'ellipse'].includes(e.tagName) && !e.classList.contains('dau');
    const k = Object.keys(NHAT).find((q) => MAU[q] == f);
    if (nen && k && (ro == null || +ro >= 0.5)) e.setAttribute('fill', NHAT[k]);
    else if (DOI[f]) e.setAttribute('fill', DOI[f]);
    if (DOI[e.getAttribute('stroke')]) e.setAttribute('stroke', DOI[e.getAttribute('stroke')]);
  }
}

/* chữ: `code`, **đậm**, *nhấn* */
const chu = (s) =>
  s
    .split(/(`[^`]+`)/)
    .map((x) =>
      x[0] == '`'
        ? '<code>' + esc(x.slice(1, -1)) + '</code>'
        : esc(x)
            .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
            .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>'),
    )
    .join('')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
/* đoạn văn, gạch đầu dòng bằng '- ', bảng có các ô ngăn bằng | */
function doan(s) {
  let ra = '',
    ds = false,
    bang = null;
  const dong = () => {
    if (ds) ra += '</ul>';
    ds = false;
    if (bang)
      ra += `<table>${bang.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${chu(c)}</td>` : `<th>${chu(c)}</th>`)).join('')}</tr>`).join('')}</table>`;
    bang = null;
  };
  for (const l of s.trim().split('\n')) {
    if (l.startsWith('- ')) {
      if (bang) dong();
      if (!ds) ra += '<ul>';
      ds = true;
      ra += `<li>${chu(l.slice(2))}</li>`;
    } else if (l.startsWith('|')) {
      if (ds) dong();
      (bang ||= []).push(
        l
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((x) => x.trim()),
      );
    } else {
      dong();
      if (l.trim()) ra += `<p>${chu(l)}</p>`;
    }
  }
  dong();
  return ra;
}

/* hình của một bài ở một bước: đưa bảng tới đúng bước rồi lấy những gì đang hiện */
function hinhBuoc(id, buoc) {
  const k = CANH.findIndex((c) => c.id == id),
    cac = [...new Set(CANH[k].nhip.map((n) => n.b))].sort((x, y) => x - y);
  if (!cac.length) cac.push(0);
  dungCanh(k);
  lich(
    cac.map((b, i) => [b, i * 10]),
    1e4,
  );
  ve((buoc == null ? cac.length - 1 : cac.indexOf(Math.round(buoc * 10))) * 10 + 9.9);
  const goc = $('svg', bang),
    g = goc.cloneNode(true),
    ban = $$('*', g);
  $$('*', goc).forEach((e, i) => {
    if (e.style.display == 'none') ban[i].dataset.bo = 1;
  });
  $$('[data-bo],clipPath,.di', g).forEach((e) => e.remove());
  g.firstElementChild.remove(); // tên bài đã có ở tiêu đề
  for (const e of $$('*', g)) {
    for (const a of ['data-i', 'data-o', 'data-d', 'data-m', 'clip-path']) e.removeAttribute(a);
    if (!e.getAttribute('style')) e.removeAttribute('style');
  }
  g.removeAttribute('class');
  return g;
}
/* hình của bài chỉ có trong tài liệu, không có bước nào */
function hinhTinh(b) {
  const f = document.createElement('div');
  f.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 960 540">${[b.hinh()].flat(9).join('')}</svg>`;
  $$('.di', f).forEach((e) => e.remove());
  return f.firstChild;
}
/* cắt sát phần có hình, rộng tối đa hết trang */
function dat(cho, svg) {
  const f = document.createElement('figure');
  f.append(svg);
  cho.replaceWith(f);
  const b = svg.getBBox(),
    p = 6,
    w = b.width + 2 * p,
    h = b.height + 2 * p,
    mm = Math.min(178, w * 0.169);
  if (b.width < 2) return f.remove();
  svg.setAttribute('viewBox', [b.x - p, b.y - p, w, h].map((v) => v.toFixed(1)).join(' '));
  svg.setAttribute('width', mm.toFixed(1) + 'mm');
  svg.setAttribute('height', ((mm * h) / w).toFixed(1) + 'mm');
  sangGiay(svg);
}

/* một câu hỏi kèm lời giải */
function cauIn(c) {
  const thieu = new Set(
    (c.loi?.sai || []).flatMap(([k]) => (k[0] == '~' ? [...k.slice(1)].map((x) => CHU.indexOf(x)) : [])),
  );
  const dai = Math.max(...c.chon.map((s) => s.length)),
    ngan = dai <= 40;
  const ma = c.ma
    ? `<pre>${c.ma
        .split('\n')
        .map((l) => mauIn(tomau(l, 'span', 'style="color:#"')) || ' ')
        .join('\n')}</pre>`
    : '';
  const hang = c.chon
    .map((s, j) => {
      const ly = `${esc(hienC(c.vi_sao[j]))}`,
        lop = c.dung.includes(j) ? 'd' : thieu.has(j) ? 't' : '';
      return `<tr class="${lop}"><td class="k"><i>${CHU[j]}</i></td>${
        ngan
          ? `<td class="cn">${esc(s)}</td><td class="ly">${ly}</td>`
          : `<td class="cn">${esc(s)}<span class="ly">${ly}</span></td>`
      }</tr>`;
    })
    .join('');
  const rong = Math.max(13, Math.min(42, dai * 1.12 + 3)).toFixed(0);
  return `<div class="cau" id="${c.id}">
<div class="de">${c.nhan ? `<span class="nhan">${esc(c.nhan)}</span>` : ''}<span class="so">Câu ${SO_CAU[c.id]}.</span>${esc(c.de)}</div>
<div class="vi">${esc(hienC(c.dich || ''))}</div>${ma}
<table class="lc ${ngan ? 'ngan' : 'dai'}" style="--w:${rong}%">${hang}</table>
<p class="nho"><b>Ghi nhớ:</b> <span>${esc(hienC(c.nho))}</span></p>
${c.luuy ? `<p class="luuy">Lưu ý: ${esc(hienC(c.luuy))}</p>` : ''}</div>`;
}

/* trang: { mã mục: số trang }, lần in đầu chưa biết nên để trống, lần hai mới điền */
async function dungTaiLieu(trang) {
  await sanSang;
  const so = (id) => trang[id] ?? '',
    coChu = (b) => b.loai == 'cau' || b.ghi || b.buoc?.length !== 0,
    cuaPhan = (ma) => DS.filter((x) => x.ch == ma && x.loai != 'phan' && coChu(x));
  const phan = [
    { id: 'mo', ten: CAC_PHAN.length ? 'Mở đầu' : TT.phu || TT.ten },
    ...CAC_PHAN.map((p, i) => ({ ...p, so: i + 1 })),
    { id: 'ket', ten: TT.ket[0] },
  ].filter((p) => cuaPhan(p.id).length);
  const cau = DS.filter((c) => c.loai == 'cau'),
    ten = (b) => b.ngan || b.ten.split(':')[0];

  let H = `<section class="dau"><h1>${esc(TT.ten)}</h1>
<p class="nhap">${esc(TT.phu)}${TT.phu && cau.length ? '. ' : ''}${cau.length ? `${cau.length} câu hỏi, câu nào cũng giải thích từng đáp án.` : ''}</p>
<div class="ml">${phan
    .map(
      (p) =>
        `<div><a class="p" href="#p-${p.id}"><span>${p.so ? p.so + '. ' : ''}${esc(p.ten)}</span><span>${so('p-' + p.id)}</span></a>${cuaPhan(
          p.id,
        )
          .filter((b) => b.loai == 'bai')
          .map((b) => `<a href="#${b.id}"><span>${esc(ten(b))}</span><span>${so(b.id)}</span></a>`)
          .join('')}</div>`,
    )
    .join('')}</div></section>`;

  if (cau.some((c) => c.tra))
    H += `<section class="tra" id="tra"><h2>Tra nhanh: thấy gì, chọn gì</h2>
<p class="chuthich">Cột trái là dấu hiệu trong câu hỏi, cột phải là đáp án. Số cuối dòng là số câu.</p>
<div class="hai">${phan
      .map((p) => [p, cau.filter((c) => c.ch == p.id && c.tra)])
      .filter(([, q]) => q.length)
      .map(
        ([p, q]) =>
          `<h4>${p.so ? p.so + '. ' : ''}${esc(p.ten)}</h4><table>${q
            .map(
              (c) =>
                `<tr><td>${chu(c.tra[0])}</td><td>${chu(c.tra[1])}</td><td><a href="#${c.id}">${SO_CAU[c.id]}</a></td></tr>`,
            )
            .join('')}</table>`,
      )
      .join('')}</div></section>`;

  let css = '';
  phan.forEach((p, i) => {
    const ds = cuaPhan(p.id),
      soCau = ds.filter((b) => b.loai == 'cau').length,
      tieuDe = (p.so ? p.so + '. ' : '') + p.ten;
    css += `@page p${i}{@top-right{content:"${tieuDe.replace(/["\\]/g, '')}";font:500 8pt "Be Vietnam Pro";color:#7b8a83}}`;
    H += `<section class="ph" id="p-${p.id}" style="${phan.length > 1 ? `page:p${i}` : 'break-before:auto;margin-top:9mm'}"><div class="mo${p.so ? '' : ' khongso'}">${p.so ? `<div class="n">${p.so}</div>` : ''}<div><h2>${esc(p.ten)}</h2>${soCau ? `<p>${soCau} câu hỏi</p>` : ''}</div></div>`;
    let k = 0;
    for (const b of ds) {
      if (b.loai == 'cau') {
        H += cauIn(b);
        continue;
      }
      k++;
      const loi = b.ghi || b.noi.map((s) => tach(s).map(hienC).join('')).join('\n\n');
      H += `<div class="bai" id="${b.id}"><h3>${p.so ? `<span>${p.so}.${k}</span>` : ''}${esc(b.ten)}</h3><div class="nd">${doan(loi)}</div></div>`;
      for (const n of b.chi_in ? (b.buoc ? [] : [null]) : b.buoc || [null])
        H += `<div data-hinh="${b.id}" data-buoc="${n ?? ''}"></div>`;
    }
    H += '</section>';
  });
  document.title = TT.ten;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.append(st);
  $('main').innerHTML = H;
  for (const e of $$('[data-hinh]')) {
    const b = DS.find((x) => x.id == e.dataset.hinh);
    dat(e, b.chi_in ? hinhTinh(b) : hinhBuoc(b.id, e.dataset.buoc === '' ? null : +e.dataset.buoc));
  }
  bang.remove();
  await document.fonts.ready;
  return { bai: $$('.bai').length, cau: $$('.cau').length, hinh: $$('figure').length };
}
