/* ===== CÁCH VIẾT NỘI DUNG =====
   Mỗi video là một thư mục trong bai/. Mọi file .js trong thư mục đó được nạp theo thứ tự tên file,
   và chỉ cần dùng năm hàm dưới đây cộng với bộ vẽ trong ve.js.

   LỜI GIẢNG là một mảng chuỗi. Mỗi chuỗi là một đoạn, dấu | trong chuỗi là chỗ hình trên bảng đổi.
   Đoạn thứ nhất là bước 0, 0.1, 0.2..., đoạn thứ hai là bước 1, 1.1, 1.2... (khớp với at(bước, ...) trong ve.js).
   Chữ khó đọc thì viết [[hiện trên phụ đề|đọc thành tiếng]], ví dụ [[b *= a + 2|b nhân bằng a cộng 2]]. */

/* thông tin chung của video, ghi đè bằng VIDEO({ ... }) */
const TT = {
  ten: 'Video bài giảng', // tên video, ghi vào file MP4
  phu: '', // dòng hiện trên tờ giấy ghim khi chưa vào phần nào
  ket: ['Tổng kết', ''],
  bia: null, // ['dòng lớn 1', 'dòng lớn 2', 'dòng nhỏ'], để null thì không có cảnh bìa
  bia_hinh: null, // hình quanh cảnh bìa: [['may', x, y, cỡ, màu], ...], để null thì dùng bộ có sẵn
  thay: 'Thầy Nam Minh', // tên người giảng, ghi vào file MP4
  giong: 'vi-VN-NamMinhNeural', // giọng của edge-tts, giọng nữ là vi-VN-HoaiMyNeural
  toc_do: '+0%', // '+10%' đọc nhanh hơn, '-10%' chậm hơn
  thi: { cau: 50, phut: 30, dat: 30 }, // đề thi thử: số câu, số phút, số câu đúng để đạt
  mau: {}, // màu nhân vật: { da, toc, ao, gile, cavat, quan, kinh }, mã màu dạng '2f4b78'
};
const DS = []; // mọi cảnh theo thứ tự viết
const CAC_PHAN = [];
const CHU = 'ABCDEFG';
let phan_ht = 'mo'; // trước PHAN đầu tiên là phần mở đầu

const VIDEO = (o) => Object.assign(TT, o);

/* PHAN(mã, tên, lời dẫn)  mở một phần mới, sinh ra cảnh thẻ phần có số thứ tự và danh sách bài.
   Lời dẫn là một chuỗi, có thể có dấu |. Để trống thì thẻ hiện 4 giây, không có tiếng. */
const PHAN = (ma, ten, loi = '') => {
  phan_ht = ma;
  CAC_PHAN.push({ id: ma, ten });
  DS.push({ loai: 'phan', id: 'p-' + ma, ch: ma, ten, noi: loi ? [loi] : [], so: CAC_PHAN.length });
};

/* BAI(mã, tên, [lời, lời, ...], () => [hình, hình, ...], { ngan, ghi, buoc })  một cảnh bài giảng
   ngan  tên ngắn trên thẻ phần
   ghi   phần chữ để đọc trong tài liệu PDF (gạch đầu dòng bằng '- ', in đậm bằng **, bảng bằng |)
   buoc  các bước được chụp làm hình trong PDF, không ghi thì lấy bước cuối, [] là không có hình
   chi_in  true thì bài này chỉ có trong PDF, không có trong video */
const BAI = (ma, ten, noi, hinh, o = {}) =>
  DS.push({ loai: 'bai', id: 'b-' + ma, ch: phan_ht, ten, noi, hinh, ...o });

/* CAU(mã, { ... })  một cảnh câu hỏi trắc nghiệm. Bắt buộc: de, chon, dung, vi_sao, nho.
   de      câu hỏi
   dich    dòng nhỏ dưới câu hỏi, ví dụ bản dịch
   ma      đoạn code, nếu có
   chon    ['đáp án A', 'đáp án B', ...]
   dung    'C', hoặc 'AD' khi có nhiều đáp án đúng
   vi_sao  ['vì sao A đúng hoặc sai', ...] theo đúng thứ tự đáp án
   nho     câu chốt trong khung vàng
   luuy    lưu ý trong khung xanh, nếu có
   nhan    dòng chữ nhỏ phía trên câu hỏi, nếu có
   khong_so  true thì không đánh số câu này
   chi_in    true thì câu này chỉ có trong PDF và đề thi thử, không có trong video
   sang    dòng code tô sáng theo nhịp: { dung: [2], A: [1], BD: [3] }
   tra     ['dấu hiệu nhận ra', 'đáp án'] cho bảng tra nhanh trong PDF, nếu có
   loi     lời thầy đọc: { hoi, moi, dung, sai: [['A', '...'], ['BD', '...']], luuy, mo_nho, nho }
           Bỏ trống mục nào thì máy tự ghép từ dich, vi_sao và nho. Trong sai, viết '~A' cho đáp án đúng nhưng chưa đủ.
           moi là câu mời tự chọn, mo_nho là câu mở đầu phần ghi nhớ, không viết thì xoay vòng vài câu có sẵn. */
const CAU = (ma, o) => {
  for (const k of ['de', 'chon', 'dung', 'vi_sao', 'nho'])
    if (o[k] == null) throw Error(`CAU('${ma}') chưa có mục ${k}`);
  const dung = [...o.dung].map((x) => CHU.indexOf(x));
  if (!dung.length || dung.some((j) => j < 0 || j >= o.chon.length))
    throw Error(`CAU('${ma}') có ${o.chon.length} đáp án mà dung lại ghi '${o.dung}'`);
  if (o.vi_sao.length != o.chon.length)
    throw Error(`CAU('${ma}') có ${o.chon.length} đáp án nhưng vi_sao có ${o.vi_sao.length} dòng`);
  DS.push({ loai: 'cau', id: 'c-' + ma, ch: phan_ht, ...o, dung });
};

/* KET(tên, dòng phụ)  các BAI viết sau dòng này thuộc phần tổng kết, không đánh số phần */
const KET = (ten, phu = '') => {
  phan_ht = 'ket';
  TT.ket = [ten, phu];
};
