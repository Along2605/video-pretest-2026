/* ===== TỪ NỘI DUNG RA KỊCH BẢN =====
   Mỗi cảnh gồm nhiều nhịp. Một nhịp = một câu phụ đề + một trạng thái bảng.
   Trạng thái bảng b = đoạn * 10 + chỗ dấu |, tức là bước 3.2 thành 32. */
const hienC = (s) => s.replace(/\[\[(.+?)\|(.+?)\]\]/g, '$1');
const docC = (s) => s.replace(/\[\[(.+?)\|(.+?)\]\]/g, '$2');

/* tách theo dấu | nhưng bỏ qua dấu | nằm trong [[ ]] */
const tach = (s) => {
  const o = [''];
  let trong = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.startsWith('[[', i)) trong = 1;
    if (s.startsWith(']]', i)) trong = 0;
    if (s[i] == '|' && !trong) o.push('');
    else o[o.length - 1] += s[i];
  }
  return o;
};

/* chia một đoạn thành các câu phụ đề: ưu tiên cắt ở cuối câu, câu dài quá thì cắt ở dấu phẩy gần giữa */
const DAI = 118;
function chiaDong(s) {
  const cau = [];
  let dau = 0,
    trong = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.startsWith('[[', i)) trong = 1;
    if (s.startsWith(']]', i)) trong = 0;
    if (!trong && /[.?!]/.test(s[i]) && (i == s.length - 1 || s[i + 1] == ' ')) {
      cau.push(s.slice(dau, i + 1).trim());
      dau = i + 1;
    }
  }
  if (s.slice(dau).trim()) cau.push(s.slice(dau).trim());
  const nho = [];
  for (const c of cau) {
    let con = c;
    while (hienC(con).length > DAI) {
      const n = hienC(con).length,
        muon = Math.min(DAI - 6, n / Math.ceil(n / (DAI - 14)));
      let cat = -1,
        lech = 1e9,
        tr = 0;
      for (let i = 0; i < con.length - 1; i++) {
        if (con.startsWith('[[', i)) tr = 1;
        if (con.startsWith(']]', i)) tr = 0;
        if (tr || !/[,;:]/.test(con[i]) || con[i + 1] != ' ') continue;
        const m = hienC(con.slice(0, i + 1)).length;
        if (m > DAI) break;
        if (Math.abs(m - muon) < lech) {
          lech = Math.abs(m - muon);
          cat = i;
        }
      }
      if (cat < 0) break;
      nho.push(con.slice(0, cat + 1).trim());
      con = con.slice(cat + 1).trim();
    }
    nho.push(con);
  }
  const ra = [];
  for (const c of nho) {
    const cu = ra.at(-1);
    const ngan = cu && (hienC(cu).length < 44 || hienC(c).length < 44);
    if (ngan && hienC(cu).length + 1 + hienC(c).length <= DAI) ra[ra.length - 1] = cu + ' ' + c;
    else ra.push(c);
  }
  return ra;
}

const nhipBai = (noi) =>
  noi.flatMap((s, k) =>
    tach(s).flatMap((p, j) => chiaDong(p.trim()).map((t, n) => ({ b: k * 10 + j, dau: n == 0, t }))),
  );

/* câu mời học sinh tự chọn và câu mở đầu phần ghi nhớ, dùng xoay vòng cho đỡ lặp */
const MOI_HOI = [
  'Em thử chọn trước nhé.',
  'Em nghĩ là câu nào?',
  'Em chọn đi, rồi thầy giải thích.',
  'Em tự trả lời đã nhé.',
  'Mời em suy nghĩ vài giây.',
  'Em chọn câu nào?',
  'Em thử loại trừ xem.',
  'Thầy đợi em vài giây.',
];
const MO_NHO = ['Ghi nhớ nhé, ', 'Chốt lại, ', 'Em nhớ, ', 'Tóm lại, '];

/* lời thầy cho một câu hỏi: mục nào không viết thì ghép từ chữ trên bảng */
function loiCau(c, thu) {
  const l = c.loi || {},
    cham = (s) => (/[.?!,:;]$/.test(s.trim()) ? s.trim() : s.trim() + '.'),
    ds = c.dung.map((j) => CHU[j]),
    ten = ds.length > 1 ? `${ds.slice(0, -1).join(', câu ')} và câu ${ds.at(-1)}` : ds[0],
    mo = l.mo_nho || MO_NHO[thu % MO_NHO.length];
  return {
    hoi: cham(l.hoi || c.dich || c.de) + ' ' + (l.moi || MOI_HOI[thu % MOI_HOI.length]),
    dung: l.dung || `Câu ${ten} đúng. ` + c.dung.map((j) => cham(c.vi_sao[j])).join(' '),
    sai:
      l.sai ||
      c.chon.flatMap((_, j) =>
        c.dung.includes(j) ? [] : [[CHU[j], `Câu ${CHU[j]} sai. ${cham(c.vi_sao[j])}`]],
      ),
    luuy: l.luuy || (c.luuy && cham(c.luuy)),
    nho: l.nho ? mo + l.nho : mo.replace(', ', '. ') + cham(c.nho),
  };
}

function nhipCau(c, thu) {
  const l = loiCau(c, thu),
    o = [];
  const them = (kieu, b, s, x = {}) =>
    chiaDong(s).forEach((t, n) => o.push({ b, dau: n == 0, t, kieu, ...x }));
  them('hoi', 0, l.hoi);
  o.at(-1).cho = 1; // sau nhịp này thầy im, đồng hồ đếm 5 giây
  them('dung', 10, l.dung);
  let b = 20;
  for (const [kk, s] of l.sai) {
    const ma = kk.replace('~', '');
    them('sai', b, s, { ks: [...ma].map((x) => CHU.indexOf(x)), thieu: kk[0] == '~', ma });
    b += 10;
  }
  if (l.luuy) {
    them('luuy', b, 'Lưu ý. ' + l.luuy);
    b += 10;
  }
  them('nho', b, l.nho);
  return o;
}

/* ---- danh sách cảnh của video ---- */
const CANH = [];
{
  const quay = DS.filter((c) => !c.chi_in);
  const cau = quay.filter((c) => c.loai == 'cau' && !c.khong_so);
  let so = 0,
    thu = 0;
  if (TT.bia) CANH.push({ id: 'bia', loai: 'bia', ch: 'mo', nhip: [] });
  for (const c of quay) {
    if (c.loai == 'cau') CANH.push({ ...c, b: c, so: c.khong_so ? 0 : ++so, nhip: nhipCau(c, thu++) });
    else CANH.push({ ...c, b: c, nhip: nhipBai(c.noi) });
  }
  /* tờ giấy ghim ở góc phải: phần nào, bài nào, đi được bao xa */
  let qua = 0;
  CANH.forEach((c, k) => {
    const i = CAC_PHAN.findIndex((p) => p.id == c.ch);
    if (c.loai == 'cau' && c.so) qua = c.so;
    const chung = cau.length ? `${cau.length} câu, ${CAC_PHAN.length} phần` : `${CAC_PHAN.length} phần`;
    c.tin = {
      p:
        i >= 0
          ? `Phần ${i + 1} trên ${CAC_PHAN.length}`
          : c.ch == 'ket'
            ? TT.ket[0]
            : CAC_PHAN.length
              ? 'Mở đầu'
              : TT.thay,
      t: i >= 0 ? CAC_PHAN[i].ten : c.ch == 'ket' ? TT.ket[1] || TT.ten : TT.phu || TT.ten,
      c:
        c.loai == 'cau'
          ? c.so
            ? `Câu ${c.so} / ${cau.length}`
            : 'Câu thêm'
          : c.ch == 'mo' && CAC_PHAN.length
            ? chung
            : c.loai == 'phan'
              ? 'Bắt đầu'
              : 'Bài giảng',
      v: cau.length ? qua / cau.length : (k + 1) / CANH.length,
    };
  });
}

/* ---- số thứ tự của mọi câu cho tài liệu và đề thi thử: câu có trong video giữ đúng số, câu còn lại đánh tiếp theo ---- */
const SO_CAU = {};
{
  let n = 0;
  for (const c of CANH) if (c.loai == 'cau' && c.so) SO_CAU[c.id] = n = c.so;
  for (const c of DS) if (c.loai == 'cau' && !SO_CAU[c.id]) SO_CAU[c.id] = ++n;
}

/* ---- soát lỗi hay gặp: hong là phải sửa mới quay được, nhac là nên xem lại ---- */
function soat() {
  const hong = [],
    nhac = [],
    ma = new Set();
  for (const c of DS) {
    const ten = c.id.slice(2);
    if (ma.has(c.id)) hong.push(`Trùng mã "${ten}", mỗi cảnh phải có một mã riêng.`);
    ma.add(c.id);
    if (!/^[a-z0-9-]+$/.test(c.id))
      hong.push(`Mã "${ten}" chỉ được có chữ thường không dấu, số và gạch ngang.`);
  }
  if (!CANH.length) hong.push('Chưa có cảnh nào.');
  for (const c of CANH) {
    const ten = c.id.slice(2);
    for (const n of c.nhip) {
      const doc = docC(n.t),
        o = `${ten}: "${hienC(n.t)}"`;
      if (!/[.?!,:;]$/.test(doc)) hong.push(`Thiếu dấu câu ở cuối đoạn, hoặc ngay trước dấu |. ${o}`);
      if (/[()=+*<>/\\"_|[\]{}]/.test(doc))
        nhac.push(`Có ký hiệu mà giọng đọc không đọc được, nên dùng [[hiện|đọc]]. ${o}`);
      if (hienC(n.t).length > 130) nhac.push(`Câu dài quá, phụ đề phải thu nhỏ chữ, nên tách ra. ${o}`);
    }
    if (c.loai != 'bai') continue;
    let hinh;
    try {
      hinh = [c.hinh()].flat(9).join('');
    } catch (e) {
      const o = /([^\s(]+\.js):(\d+):\d+/.exec(e.stack || '');
      hong.push(`Hình của ${ten} bị lỗi${o ? `, gần dòng ${o[2]} của ${o[1]}` : ''}: ${e.message}`);
      continue;
    }
    const co = new Set([0, ...c.nhip.map((n) => n.b)]),
      thua = [...new Set([...hinh.matchAll(/data-i="(\d+)"/g)].map((m) => +m[1]))].filter((b) => !co.has(b));
    if (hinh.includes('undefined') || hinh.includes('NaN'))
      nhac.push(`Hình của ${ten} có toạ độ hoặc chữ bị thiếu.`);
    if (thua.length)
      nhac.push(
        `Hình của ${ten} hiện ở bước ${thua.map((b) => b / 10).join(', ')} nhưng lời không có bước đó.`,
      );
  }
  return { hong, nhac };
}
