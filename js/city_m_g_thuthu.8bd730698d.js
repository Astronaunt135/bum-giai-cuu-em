// Nhiệm vụ "Cuộn len kêu meo" (g_thuthu): Mèo Mơ thủ thư trèo lên cao tìm bé Mun rồi không dám xuống. Bé xếp sách chữ cái thành cầu thang (bảng chữ),
// soạn tủ áo của chữ và viết chữ bằng cuộn len (chữ in, chữ viết), đá bóng với đội chữ hoa, chữ thường... mà trong cuộn len thì có ai đó cứ kêu meo.
// Thay ba trò cũ: Mèo Thủ Thư (q_bangchu), Chữ Thay Áo (q_kieuchu), Đội Bóng Chữ Hoa (q_hoa). Câu hỏi, câu giảng giữ nguyên văn để dùng giọng đã thu.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', CREAM = '#fff8e6', LEN = ['#ff7fae', '#ff9cc2'], hyp = Math.hypot;
  const rnd = n => Math.floor(Math.random() * n), some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => a[rnd(a.length)];
  const up = s => s.toLocaleUpperCase('vi'), low = s => s.toLocaleLowerCase('vi'), Cap = s => up(s[0]) + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'tv.bangchu': 'Bảng chữ cái tiếng Việt: thứ tự, âm đầu', 'tv.kieu': 'Ba kiểu chữ: in hoa, in thường, viết thường' });
  const ASC = { 'ă': 'aw', 'â': 'aa', 'đ': 'dd', 'ê': 'ee', 'ô': 'oo', 'ơ': 'ow', 'ư': 'uw' }, id = l => [].concat(l).map(x => ASC[x] || x).join('-');

  // ---------- kho kiến thức của ba trò cũ
  const ABC = [...'aăâbcdđeêghiklmnoôơpqrstuưvxy'], at = x => ABC.indexOf(x);
  const NAME = { 'ă': 'á', 'â': 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', g: 'gờ', h: 'hờ', i: 'i ngắn', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', p: 'pờ', q: 'quờ', r: 'rờ', s: 'sờ', t: 'tờ', v: 'vờ', x: 'xờ', y: 'i dài' };
  const n0 = x => NAME[x] || x, nm = x => `Chữ ${n0(x)}.`, hoa = x => `Chữ ${n0(x)} hoa.`, thuong = x => `Chữ ${n0(x)} thường.`;
  const find = k => `Đây là chữ ${n0(k)}.`, not = k => `Đây là chữ ${n0(k)}, không phải bạn mình tìm.`, fam = k => `Con tìm ba kiểu áo của chữ ${n0(k)} nhé.`, wr = k => `Con viết chữ ${n0(k)} nhé.`, read = w => `Đây là từ ${w}.`, picked = w => `Con chọn hình ${w}.`;
  const FEAT = {
    a: 'Chữ a không có mũ.', 'ă': 'Chữ á có mũ cong như trăng khuyết.', 'â': 'Chữ ớ có mũ nhọn.', e: 'Chữ e không có mũ.', 'ê': 'Chữ ê có mũ nhọn.', u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.',
    b: 'Chữ bờ có nét cao và nét thắt nhỏ.', d: 'Chữ dờ có bụng tròn và nét cao.', 'đ': 'Chữ đờ có gạch ngang.', h: 'Chữ hờ có nét cao và nét móc.', m: 'Chữ mờ có ba nét móc.',
  };
  const FAR = { 'ă': ['h', 'e'], 'â': ['b', 'u'], 'ê': ['h', 'a'], 'ư': ['e', 'd'], 'đ': ['e', 'm'] }, NEAR = { 'ă': ['â', 'a'], 'â': ['ă', 'ư'], 'ê': ['e', 'â'], 'ư': ['u', 'â'], 'đ': ['d', 'â'] };
  const KIND = { hoa: 'Đây là chữ in hoa, dáng to và cao.', thuong: 'Đây là chữ in thường, giống chữ trong sách.', viet: 'Đây là chữ viết thường, nét mềm như chữ viết tay.' };
  const TIE = {
    a: 'Chữ a hoa như mái nhà, chữ a thường có cái bụng tròn.', b: 'Chữ bờ hoa có hai cái bụng, chữ bờ thường có một cái bụng.', 'đ': 'Bụng chữ đờ hoa ở bên phải, bụng chữ đờ thường ở bên trái.', 'ê': 'Chữ ê hoa có ba nét ngang, chữ ê thường cong tròn.',
    g: 'Chữ gờ hoa như vòng tròn hở, chữ gờ thường có cái đuôi.', h: 'Chữ hờ hoa có hai cột cao, chữ hờ thường có một cột cao.', m: 'Chữ mờ hoa có hai cột thẳng, chữ mờ thường có hai cái cầu.', r: 'Chữ rờ hoa có bụng và chân, chữ rờ thường như cái móc.',
  };
  const M = { none: 'Chữ này không có mũ, không có râu.', d: 'Chữ này không có gạch ngang.', gach: 'Chữ này có gạch ngang.', rau: 'Chữ này có râu.', nhon: 'Chữ này đội mũ nhọn.', trang: 'Chữ này đội mũ trăng khuyết.' }, MK = { 'ă': 'trang', 'â': 'nhon', 'ê': 'nhon', 'ô': 'nhon', 'ơ': 'rau', 'ư': 'rau', 'đ': 'gach' };
  const mark = (x, y) => M[MK[x] || (y === 'đ' ? 'd' : 'none')];
  const MATE = [['ư', 'u', 'ơ'], ['ê', 'e', 'â'], ['đ', 'd', 'b'], ['ơ', 'ư', 'o']], TEAM = [['a', 'ă', 'â'], ['o', 'ô', 'ơ']];
  const SENT = [['Bạn Nam đá bóng.', 1], ['Bé Lan bế mèo.', 1], ['Chó Đốm gặm xương.', 1]];

  const P = {
    xep: 'Con xếp sách theo thứ tự bảng chữ nhé.', sot: 'Kệ sách thiếu một chữ. Đó là chữ nào?', sau: 'Chữ nào đứng ngay sau chữ này?', truoc: 'Chữ nào đứng ngay trước chữ này?', chose: 'Con chọn:', sing: 'Mình cùng đọc bảng chữ nhé.', need: 'Chỗ này cần:',
    doi: 'Hai quyển sách đứng nhầm chỗ. Con đổi lại nhé.', doi2: 'Con chạm quyển này, rồi chạm quyển kia.', nguoc: 'Bảng chữ đang đi ngược. Tiếp theo là chữ nào?', back: 'Đi ngược thì mình tìm chữ đứng trước.',
    three: 'Mỗi chữ có ba kiểu áo.', tu: 'Con cất mỗi chữ vào đúng tủ áo nhé.', dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', nice: 'Nét chữ mềm mại lắm!', word: 'Đây là từ viết thường. Con đọc rồi chọn hình nhé.', sound: 'Con đọc từng chữ rồi ghép lại nhé.',
    cap: 'Con tìm đội trưởng chữ hoa của bạn này nhé.', want: 'Mình cần tìm bạn cho:', shape: 'Hai chữ này có nét khác nhau. Con nhìn kĩ thân chữ nhé.', team: 'Cùng một đội rồi!', pass: 'Chuyền bóng nào!', pair: 'Con đưa mỗi bạn chữ thường về đứng cạnh đội trưởng chữ hoa nhé.', capt: 'Đội trưởng là:',
    find: 'Con tìm hết các bạn đội này, cả chữ hoa và chữ thường nhé.', seek: 'Mình đang tìm:',
    name: 'Tên trên áo viết sai rồi. Con chạm vào từng chữ để đổi hoa, thường nhé.', n1: 'Chữ đầu tiên của tên phải viết hoa.', n2: 'Chữ này không đứng đầu tên, nên phải viết thường.', nOk: 'Tên riêng chỉ viết hoa chữ đầu tiên.', mun: 'Chú mèo này tên là Mun.',
    sent: 'Câu này viết sai chỗ hoa, thường. Con chạm vào từ để sửa nhé.', s0: 'Từ này đứng đầu câu, phải viết hoa.', s1: 'Từ này là tên riêng, phải viết hoa.', s2: 'Từ này không đứng đầu câu, không phải tên riêng, nên viết thường.', sOk: 'Đầu câu viết hoa, tên riêng cũng viết hoa.',
  };
  // câu mới của câu chuyện
  const T = {
    vai: 'Con làm thủ thư, xếp sách thành cầu thang nhé!', treo: 'Mèo Mơ trèo lên tìm bé Mun, giờ không dám xuống!', xuong: 'Meo! Cám ơn con! Nhưng bé Mun đâu rồi nhỉ?', meo: 'Ơ, cuộn len vừa kêu meo! Con lại gần xem nhé.', len: 'Mình lấy cuộn len viết chữ nhé.',
    lan: 'Cuộn len chạy mất rồi! Con đi theo sợi len nhé.', da: 'Các bạn chữ đang chuyền cuộn len cho nhau kìa!', mo: 'Cuộn len lại kêu meo! Con mở ra xem nhé.', ngu: 'Bé Mun trốn trong cuộn len, lăn vui quá!',
  };
  const END = 'Kệ sách ngăn nắp rồi! Con thuộc bảng chữ giỏi quá!', tuao = h => `${h} ơi, tủ áo của các chữ bị lộn xộn hết rồi!`;

  // ---------- chữ viết thường: nét theo thứ tự viết, khung 100x110
  const OV = 'M69 60A20 22 0 1 0 70 70', MOC = 'M71 50V84Q71 94 80 94Q88 92 92 82', HAT = 'M38 40L52 27L66 40', BR = 'M38 27Q52 45 66 27', UA = 'M20 66L34 50V82Q34 94 46 94Q60 92 66 76', UB = 'M66 50V84Q66 94 76 94Q84 92 88 82', EE = 'M22 80Q46 78 60 62Q66 50 54 49Q36 50 35 74Q36 94 54 94Q68 93 78 80', DC = 'M71 18V84Q71 94 80 94Q88 92 92 82';
  const L = {
    a: { x: [30, 92], d: [OV, MOC] }, 'ă': { x: [30, 92], d: [OV, MOC, BR] }, 'â': { x: [30, 92], d: [OV, MOC, HAT] }, e: { x: [22, 78], d: [EE] }, 'ê': { x: [22, 78], d: [EE, 'M36 40L50 27L64 40'] }, u: { x: [20, 88], d: [UA, UB] }, 'ư': { x: [20, 88], d: [UA, UB, 'M66 50Q80 48 80 34'] },
    b: { x: [24, 84], d: ['M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 52 94Q70 92 70 70Q70 56 62 53Q66 64 84 60'] }, c: { x: [31, 74], d: ['M66 60Q56 46 42 52Q30 60 31 74Q34 94 52 94Q64 93 74 80'] }, d: { x: [30, 92], d: [OV, DC] }, 'đ': { x: [30, 92], d: [OV, DC, 'M58 31H86'] },
    h: { x: [20, 86], d: ['M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 68Q50 42 60 58V84Q62 94 71 93Q80 91 86 82'] }, m: { x: [10, 92], d: ['M10 62Q22 44 28 58V94', 'M28 66Q44 40 50 58V94', 'M50 66Q66 40 72 58V84Q74 94 82 93Q88 91 92 82'] },
  };
  const WORD = { 'bà': ['ba', 'M44 24L58 38'], 'mẹ': ['me', 'M50 106v3'], 'cá': ['ca', 'M46 38L60 24'], 'bé': ['be', 'M44 38L58 24'], 'dê': ['dê', ''] };
  const viet = k => `<svg viewBox="0 0 100 100">${L[k].d.map(d => `<path d="${d}" transform="translate(-6 -4)" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
  // chia một nét thành các điểm cách đều
  const sample = (d, gap) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const len = e.getTotalLength(), n = Math.max(2, Math.round(len / gap)); return Array.from({ length: n + 1 }, (_, i) => { const p = e.getPointAtLength(len * i / n); return [p.x, p.y]; }); };
  const box = l => { const x = l.map(p => p[0]), y = l.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };

  // ---------- vật trong cảnh
  const COL = ['#ff9f9f', '#ffd166', '#9be08a', '#8fd0ff', '#d3b2ff', '#ffb978'], col = x => COL[(Math.max(0, at(low(x))) + 6) % 6];
  const glyph = (p, x, kind, cx, cy, z, s = 2.1) => (kind === 'viet' ? p.sign(cx, cy - s * .47, z, viet(x), { w: s, h: s, bg: 'none', board: false }) : p.sign(cx, cy - s * .42, z, kind === 'hoa' ? up(x) : x, { w: s, h: s, bg: 'none', fg: INK, board: false }));
  const book = (x, dz = 0) => p => p.at(0, 0, dz, 0, q => { const c = col(x), w = 2, h = 2.15, d = .9; q.box(0, 0, 0, w, h, d, c); q.box(.06, .1, 0, w, h + .02 - .1, d - .3, CREAM); q.box(-w / 2 + .12, 0, d / 2, .24, h, .08, '#ffffff'); q.box(.14, .14, d / 2, w - .5, h - .28, .05, CREAM); glyph(q, x, '', .14, h / 2, d / 2 + .06); });
  const pile = h => p => { for (let j = 0, y = 0; y < h - .01; j++, y += .7) { const w = 2.15 - (j % 3) * .12; p.box((j % 2) * .1 - .05, y, 0, w, .68, 1.6, COL[(j * 5 + Math.round(h * 3)) % 6]); p.box((j % 2) * .1 - .05, y + .12, -.08, w + .03, .44, 1.45, CREAM); for (const s of [-1, 1]) p.box(s * .7, y, .81, .14, .68, .04, '#fffaf0'); } };
  const ask = p => { p.box(0, .1, 0, 1.7, 1.9, .5, '#ffffff'); p.sign(0, .15, .28, '?', { w: 1.8, h: 1.8, bg: 'none', fg: '#ff6b57', board: false }); };
  const shirt = (x, kind, c, s = 1, dz = 0) => p => p.at(0, 0, dz, 0, q => { for (const k of [-1, 1]) q.soft(k * 1.12, 1.3, 0, .72, .8, .44, c, { b: .14, rz: k * .5 }); q.soft(0, .15, 0, 2, 2.1, .5, c, { b: .16 }); q.ring(0, 2.24, .05, .36, .09, '#ffffff', { rx: PI / 2.4, seg: 12 }); q.box(0, .2, .2, 1.8, .16, .08, '#ffffff', { flat: 1 }); glyph(q, x, kind, 0, 1.22, .28, 1.95); }, s);
  const closet = kind => p => p.at(0, 0, -1.6, 0, q => {
    const c = { hoa: '#ff8a75', thuong: '#6cb8ff', viet: '#8ad46f' }[kind]; q.box(0, 0, -.6, 3.6, 3.6, .15, '#8a5a34'); for (const s of [-1, 1]) { q.box(s * 1.75, 0, 0, .18, 3.6, 1.3, '#b97a45'); q.box(s * 2.3, .1, .75, .95, 3.3, .12, c, { ry: s * .55 }); q.ball(s * 2.1, 1.8, 1, .1, '#ffd23f', { seg: 7 }); }
    q.box(0, 0, 0, 3.6, .2, 1.3, '#b97a45'); q.box(0, 3.5, 0, 3.8, .2, 1.4, '#b97a45'); q.box(0, 2.9, 0, 3.4, .1, .1, '#ffd23f'); q.soft(0, 3.65, .3, 2.5, 2.2, .3, '#fffaf0', { b: .12 }); q.box(0, 3.65, .3, 2.5, .22, .34, c); glyph(q, 'b', kind, 0, 4.85, .5, 1.9);
  });
  // bạn chữ: thân là quân chữ, có mắt, tay, giày đá bóng. cap: đội trưởng, băng tay có sao
  const linh = (x, big, c, o = {}) => p => p.at(o.x || 0, 0, o.z || 0, 0, q => {
    for (const s of [-1, 1]) { q.cyl(s * .45, .2, 0, .14, .6, INK, { seg: 7 }); q.soft(s * .45, 0, .14, .5, .32, .8, big ? '#e2403a' : '#ffffff', { b: .12 }); q.cyl(s * 1.02, 1.55, .05, .13, .8, c, { seg: 7, rz: -s * 2.3 }); q.ball(s * 1.66, .98, .05, .22, '#ffffff', { seg: 8 }); q.ball(s * .36, 2.95, .1, .33, '#ffffff', { seg: 10 }); q.ball(s * .33, 2.97, .38, .14, INK, { seg: 7 }); }
    q.soft(0, .65, 0, 2, 2.15, .85, c, { b: .2 }); q.soft(0, .82, .4, 1.7, 1.8, .1, CREAM, { b: .04 }); glyph(q, x, big ? 'hoa' : '', 0, 1.72, .48, 1.95);
    if (big) { q.cyl(1.2, 1.2, .05, .2, .3, '#e2403a', { seg: 8, rz: -2.3 }); q.cone(0, 3.1, -.05, .42, .55, '#ffd23f', { seg: 5 }); q.ball(0, 3.68, -.05, .13, '#e2403a', { seg: 7 }); }
  }, o.s || 1);
  const woolBall = r => p => { p.ball(0, 0, 0, r, LEN[0], { seg: 18 }); for (let i = 0; i < 9; i++) p.ring(0, 0, 0, r * 1.005, r * .06, LEN[i % 2] === LEN[0] ? '#f05f95' : LEN[1], { rx: i * .7, ry: i * 1.13, seg: 22 }); };
  // sợi len đi qua các điểm; phẳng trên đất [x, z] hoặc đứng [x, y]
  const yarn = (pts, r, stand) => p => pts.forEach(([a, b], i) => { p.ball(a, stand ? b : 0, stand ? 0 : b, r, LEN[0], { seg: 7 }); if (!i) return; const [u, v] = pts[i - 1], n = hyp(a - u, b - v); if (n < .01) return; const k = LEN[i % 2]; if (stand) p.cyl(u, v, 0, r, n, k, { seg: 7, rz: -Math.atan2(a - u, b - v) }); else p.at(u, 0, v, Math.atan2(a - u, b - v), q => q.cyl(0, 0, 0, r, n, k, { seg: 7, rx: PI / 2 })); });
  const catHead = p => { for (const s of [-1, 1]) { p.ring(s * .23, .61, .62, .2, .035, '#3f7fd8', { seg: 14 }); p.ball(s * .4, .98, .02, .26, s < 0 ? '#f29a4a' : '#6b5a58', { seg: 8, sy: .5, sz: .9 }); for (const k of [0, 1]) p.box(s * .55, .44 + k * .1, .5, .4, .02, .02, '#8a7a78', { rz: s * (k * .2 - .1) }); } p.box(0, .6, .66, .08, .04, .04, '#3f7fd8'); };
  const MO = { kind: 'cat', color: '#fff1df', top: '#2fa58f', bottom: '#1f7f70', shoes: '#fff1df', tie: '#ffd23f', extraHead: catHead };
  const MUN = { kind: 'cat', color: '#4b4668', top: '#4b4668', bottom: '#4b4668', shoes: '#ffffff', belly: '#ffffff', s: .72, extraHead: p => { for (const s of [-1, 1]) { p.ball(s * .23, .62, .53, .17, '#ffe45c', { seg: 9, sz: .6 }); p.ball(s * .23, .62, .63, .08, INK, { seg: 7 }); p.cone(s * .36, 1, .05, .12, .24, '#ff9fb2', { seg: 4, rz: -s * .25 }); } p.ball(0, 1.12, .05, .3, LEN[0], { seg: 10, sy: .7 }); for (let i = 0; i < 3; i++) p.ring(0, 1.12, .05, .31, .04, LEN[1], { rx: PI / 2 + i * .5, ry: i, seg: 12 }); p.cyl(.2, 1.1, .1, .05, .6, LEN[1], { seg: 6, rz: -2 }); } };
  // hình cho từ viết bằng len
  const eyes = (p, y, z, w = .2) => { for (const s of [-1, 1]) p.ball(s * w, y, z, .09, INK, { seg: 7 }); };
  const PIC = {
    'bà': p => { p.cyl(0, 0, 0, .95, 1.5, '#a06cc9', { r2: .5, seg: 14 }); p.ball(0, 2.05, 0, .72, '#ffdcb8', { seg: 14 }); p.ball(0, 2.25, -.16, .76, '#ece8f2', { seg: 14 }); p.ball(0, 3.05, -.15, .34, '#ece8f2', { seg: 10 }); eyes(p, 2.05, .72, .25); for (const s of [-1, 1]) { p.ring(s * .25, 2.05, .74, .22, .04, '#e8404f', { seg: 12 }); p.ball(s * .75, 1.05, .3, .2, '#ffdcb8', { seg: 8 }); } p.box(0, 1.7, .66, .3, .06, .06, '#a8434f'); p.cyl(1.05, 0, .4, .08, 1.7, '#8a5a34', { seg: 7 }); p.ring(.9, 1.7, .4, .17, .08, '#8a5a34', { seg: 10 }); },
    'mẹ': p => { p.cyl(0, 0, 0, .85, 1.7, '#ff7aa2', { r2: .42, seg: 14 }); p.ball(0, 2.3, 0, .68, '#ffdcb8', { seg: 14 }); p.ball(0, 2.48, -.18, .74, '#4a2f22', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .62, 1.8, -.15, .34, '#4a2f22', { seg: 8, sy: 2 }); p.ball(s * .6, 1.2, .3, .18, '#ffdcb8', { seg: 8 }); } eyes(p, 2.3, .68, .24); p.box(0, 1.98, .62, .28, .07, .06, '#d8344f'); p.ball(.62, 2.85, .3, .2, '#ffd23f', { seg: 8 }); p.ball(0, 1.15, .62, .34, '#ffe9d0', { seg: 10 }); p.ball(0, 1.05, .55, .42, '#8fd3ff', { seg: 10, sy: .7 }); },
    'bé': p => { p.ball(0, .62, 0, .62, '#ffe27a', { seg: 12 }); p.ball(0, .3, .1, .6, '#ffffff', { seg: 12, sy: .55 }); p.ball(0, 1.6, 0, .82, '#ffdcb8', { seg: 14 }); eyes(p, 1.62, .78, .3); p.ball(0, 1.32, .78, .17, '#6cb8ff', { seg: 8 }); p.ring(0, 1.32, .92, .14, .04, '#ff7aa2', { seg: 10 }); p.ring(.05, 2.45, 0, .16, .05, '#4a2f22', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .7, .75, .25, .2, '#ffdcb8', { seg: 8 }); p.ball(s * .45, .15, .6, .22, '#ffdcb8', { seg: 8 }); p.ball(s * .5, 1.38, .66, .13, '#ff9fb2', { seg: 7, sz: .4 }); } },
    'cá': p => { p.ball(0, 1.3, 0, 1.05, '#ff9a3c', { seg: 16, sy: .78, sz: .5 }); p.cone(1.85, 1.3, 0, .75, 1, '#ff7a2e', { seg: 4, rz: PI / 2 }); p.cone(0, 1.95, 0, .4, .6, '#ff7a2e', { seg: 4 }); for (const k of [-.15, .35]) p.ball(k, 1.3, .03, .62, '#fff3df', { seg: 10, sz: .82 - k * .15, sy: 1.1, ry2: .7 }).box(0, 0, 0, .01, .01, .01, '#fff'); p.ball(-.62, 1.5, .42, .2, '#ffffff', { seg: 9 }); p.ball(-.65, 1.5, .58, .1, INK, { seg: 7 }); p.box(-.86, 1.02, .32, .24, .07, .06, '#a8434f'); },
    'dê': p => { p.ball(.25, 1.15, 0, .85, '#fffaf0', { seg: 12, sy: .72, sz: .62 }); for (const x of [-.3, .8]) for (const z of [-.28, .28]) p.cyl(x, 0, z, .12, .8, '#d8cfc0', { seg: 6 }); p.ball(-.75, 1.95, .1, .52, '#fffaf0', { seg: 12, sy: 1.1 }); p.ball(-.98, 1.75, .35, .3, '#ffe0d0', { seg: 9 }); for (const s of [-1, 1]) { p.cone(-.75 + s * .22, 2.4, .05, .13, .75, '#a9825a', { seg: 7, rx: -.35, rz: -s * .15 }); p.ball(-.75 + s * .6, 2.1, .05, .26, '#e8ddcc', { seg: 7, sy: .4, sz: .6 }); p.ball(-.8 + s * .2, 2.08, .56, .08, INK, { seg: 7 }); } p.cone(-.98, 1.5, .4, .17, .55, '#d8cfc0', { seg: 6, rx: PI }); p.ball(1.05, 1.5, 0, .2, '#fffaf0', { seg: 7 }); },
  };
  const goal = p => { for (const s of [-1, 1]) { p.cyl(s * 2.6, 0, 0, .15, 3.1, '#ffffff', { seg: 8 }); p.box(s * 2.6, 0, -.8, .08, .08, 1.6, '#ffffff'); } p.cyl(-2.7, 3.05, 0, .15, 5.4, '#ffffff', { seg: 8, rz: -PI / 2 }); for (let i = 0; i <= 8; i++) p.box(-2.6 + i * .65, 0, -1.2, .05, 2.9, .05, '#dfe8f5', { flat: 1 }); for (let j = 1; j < 5; j++) p.box(0, j * .62, -1.2, 5.2, .05, .05, '#dfe8f5', { flat: 1 }); };
  const board = (w, s, c) => p => { for (const k of [-1, 1]) p.cyl(k * w * .32, 0, -.1, .12, 1, '#8a5a34', { seg: 6 }); p.soft(0, .8, 0, w, 1.9, .3, c, { b: .1 }); p.sign(0, .98, .19, s, { w: w - .4, h: 1.55, bg: CREAM, fg: INK, board: false }); };
  const tile = (x, big) => p => { p.soft(0, 0, 0, 2.5, 2.7, .4, CREAM, { b: .12 }); glyph(p, x, big ? 'hoa' : '', 0, 1.35, .24, 2.7); };

  async function steps(m, lv) {
    const B = C.blocks.library, S = C.blocks.school, bx = B.x, bz = B.z, sx = S.x, sz = S.z, W = C.W, me = C.player, pad = o => W.pads.find(s => s.o === o), of = f => W.pads.find(s => f(s.o));
    const scene = async (s, f) => { m.freeze(true); C.san = { x: s.x, z: s.z }; m.shot({ yaw: 0, y: 1.8, dist: 14, pitch: .34, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const hop = (r, h = .7, ms = 420) => r.move(r.x, r.y0 - .14, r.z, ms, h);
    // mèo là vật tạm biết đi, biết nhảy
    const pet = (look, x, y, z) => { const r = m.prop(() => { }, x, y, z), v = C.villager(look), k = t => v.pose(r.anim, t); r.g.add(v.g); r.anim = 'idle'; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); r.go = async (tx, tz, ms) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.anim = 'idle'; r.g.rotation.y = 0; }; return r; };
    const meo = async (l, r = mo) => { r.anim = 'talk'; try { await m.say(l, '🐱'); } finally { r.anim = 'idle'; } };
    const grow = async (r, ms = 380) => { await m.tween(ms, u => r.g.scale.setScalar(.05 + .95 * u)); };
    // áo hay bạn chữ đang ôm luôn quay mặt chữ về phía con
    const face = () => { if (me.held) for (const c of me.held.children) c.rotation.y = -me.yaw; }; W.ticks.add(face); m.clean(() => W.ticks.delete(face));
    // cuộn len: lăn, ngọ nguậy
    const BR0 = 1.05; let ball = m.prop(woolBall(BR0), bx + 5.4, BR0, bz - .9), wig = false; const wk = t => { if (wig) { ball.g.rotation.z = Math.sin(t * 16) * .22; ball.g.scale.set(1 + Math.sin(t * 13) * .06, 1 - Math.sin(t * 13) * .06, 1); } }; W.ticks.add(wk); m.clean(() => W.ticks.delete(wk));
    const roll = async (x, z, ms, arc = 0, y = BR0) => { const n = hyp(x - ball.x, z - ball.z), a = ball.g.rotation.x, c = ball.g.rotation.z, dx = x - ball.x, dz = z - ball.z; ball.g.scale.setScalar(ball.k || 1); await Promise.all([ball.move(x, y, z, ms, arc), m.tween(ms, u => { ball.g.rotation.x = a + dz / BR0 * u; ball.g.rotation.z = c - dx / BR0 * u; })]); void n; };

    // ================= HỒI 1: cầu thang bảng chữ cái
    const X = i => bx - 6.6 + i * 2.35, Z = bz - 1.5, H = i => 1.4 + (4 - i) * .7, top = H(0) + 2.15 + .75, stair = [], look = { x: bx, z: bz + 5, y: 3.7, dist: 23.5, pitch: .4 };
    const start = lv === 1 ? rnd(ABC.length - 4) : lv === 2 ? 3 + rnd(ABC.length - 10) : 2 + rnd(ABC.length - 8), s = ABC.slice(start, start + 5), hole = lv === 1 ? 3 : lv === 2 ? one([0, 4]) : 0;
    const heap = [m.prop(pile(top), X(0) - 2.6, 0, Z)]; for (let i = 0; i < 5; i++) heap.push(m.prop(pile(H(i)), X(i), 0, Z, { shadow: false }));
    const mo = pet(MO, X(0) - 2.6, top, Z), run = t => { if (mo.so) mo.g.rotation.z = Math.sin(t * 26) * .035; }; mo.so = true; W.ticks.add(run); m.clean(() => W.ticks.delete(run));
    const lay = (i, o) => { const a = o && pad(o), r = stair[i] = m.prop(book(s[i]), a ? a.x : X(i), a ? .2 : H(i) + 5, a ? a.z - 1.2 : Z, { shadow: false }); if (a) a.pad.g.visible = false; G.sfx('pop'); return r.move(X(i), H(i), Z, 750, a ? 3 : 0); };
    if (lv === 1) lay(4).catch(() => { });
    // đọc tới chữ nào thì quyển sách chữ đó nhảy lên, để con nối tên chữ với mặt chữ
    const readAll = async l => { for (const x of l) { const r = stair[s.indexOf(x)] || (W.pads.find(a => a.o.x === x) || {}).pad; await Promise.all([r ? hop(r) : null, m.say(nm(x))]); } };

    await m.go({ x: X(0) - .8, z: bz + 3 }, { say: T.treo, icon: '🙀', r: 3 });
    await scene({ x: X(0) - 1.2, z: Z + 1, y: 5.6, dist: 13, pitch: .12 }, async () => { G.sfx('pop'); await hop(mo, .5, 500); await m.nap(700); });
    const opt = x => ({ x, build: book(x, -1.2), y: 2 });
    if (lv < 3) {
      const l = s.filter((_, i) => i !== hole && (lv === 2 || i < 3));
      await m.order({ key: 'xep-' + id(l), label: 'Xếp thứ tự: ' + l.join(' '), shot: look, gap: l.length > 3 ? 5 : 6, items: l.map((x, pos) => ({ ...opt(x), pos })), ask: async () => { await m.say(P.xep); if (lv === 1) { await m.say(P.sing); await readAll(l); } }, lift: false, placed: o => Promise.all([lay(s.indexOf(o.x), o), m.say(nm(o.x))]), explain: async (o, k) => { await m.say([P.chose, nm(o.x), P.sing]); await readAll(l.slice(Math.max(0, k - 1), o.pos + 1)); }, brief: (o, k) => m.say([P.need, nm(l[k])]) });
    } else {
      const l = s.slice(1), i = rnd(3), j = i + 1 + rnd(3 - i), h = [...l]; [h[i], h[j]] = [h[j], h[i]]; let now, st = [], sel = null; const px = k => (k - 1.5) * 4.6, zz = -3.5;
      const lift = (q, v) => { q.pad.g.position.y = v ? 1 : .14; }, put = k => { now[k].to(q0.x + px(k), q0.z + zz); }, q0 = { x: bx, z: bz + 8 }, bad = () => now.findIndex((q, k) => q.o.x !== l[k]);
      const swap = (a, b) => { const u = now.indexOf(a), v = now.indexOf(b); now[u] = b; now[v] = a; put(u); put(v); lift(a); lift(b); a.armed = b.armed = true; sel = null; G.sfx('star'); };
      await m.make({ key: 'doi-' + id(l), label: 'Sửa kệ sách: ' + h.join(' '), shot: { y: 3.7, dist: 23.5, pitch: .4, z: -3 }, build(a) { h.forEach((x, k) => { st.push(a.pad(px(k), zz, '', q => { if (sel === q) { lift(q); sel = null; } else if (sel) swap(sel, q); else { sel = q; lift(q, 1); } }, { ...opt(x) })); }); now = [...st]; },
        check: () => bad() < 0 || { i: bad() }, reset() { now = [...st]; now.forEach((q, k) => { put(k); lift(q); }); sel = null; }, wrong() { const k = h.findIndex((x, e) => x === l[e]); swap(now[k], now[(k + 1) % 4]); }, async solve(fast) { while (bad() >= 0) { const k = bad(), a = now[k], b = now.find(q => q.o.x === l[k]); if (!fast) { lift(b, 1); await m.nap(700); } swap(a, b); if (!fast) await m.nap(600); } },
        ask: again => m.say(again ? P.doi : [P.doi, P.doi2]), explain: async () => { await m.say(P.sing); await readAll(l); }, brief: r => m.say([P.need, nm(l[r.i])]), after: () => Promise.all(l.map((x, k) => lay(k + 1, now[k].o))) });
    }
    // bậc còn thiếu
    {
      const q = m.prop(ask, X(hole), H(hole), Z, { shadow: false }), k = tt => { q.g.position.y = H(hole) + .3 + Math.sin(tt * 4) * .15; }, ok = s[hole], w = tt => m.say(tt); W.ticks.add(k); m.clean(() => W.ticks.delete(k));
      const far = some(ABC.filter(x => Math.abs(at(x) - at(ok)) > 5 && !s.includes(x)), 2), bad = lv === 1 ? far : hole === 4 ? [ABC[at(ok) + 1], ABC[at(ok) + 2]] : [ABC[at(ok) - 1] || far[1], lv === 3 ? ABC[at(s[4]) + 1] : ABC[at(ok) - 2] || far[0]], near = hole === 4 ? s[3] : s[1], two = hole === 4 ? [s[3], s[4]] : [s[0], s[1]];
      await m.choose({ key: (lv === 1 ? 'sot-' : lv === 3 ? 'nguoc-' : hole ? 'sau-' : 'truoc-') + id(lv === 2 ? near : ok), label: lv === 1 ? `Chữ còn thiếu: ${s[2]} … ${s[4]}` : lv === 3 ? `Đọc ngược: ${s[3]} ${s[2]} ${s[1]} …` : `Chữ đứng ngay ${hole ? 'sau' : 'trước'} chữ ${near}`, shot: look, gap: 6, options: [ok, ...bad].map(x => ({ ...opt(x), ok: x === ok })),
        ask: async () => { if (lv === 1) { await readAll([s[1], s[2]]); return w(P.sot); } await readAll(lv === 3 ? [s[3], s[2], s[1]] : [near]); await w(lv === 3 ? P.nguoc : hole ? P.sau : P.truoc); },
        explain: async o => { await w([P.chose, nm(o.x)]); if (lv === 3) await w(P.back); else await w(P.sing); await readAll(lv === 1 ? s.slice(2) : two); }, brief: () => w([P.need, nm(ok)]),
        after: async o => { W.ticks.delete(k); q.remove(); await Promise.all([lay(hole, o), w(nm(ok))]); } });
    }
    // Mèo Mơ nhảy từng bậc xuống, rơi trúng cuộn len
    mo.so = false; mo.g.rotation.z = 0;
    await scene({ x: bx - 1, z: Z + 2.5, y: 3.8, dist: 17, pitch: .25 }, async () => {
      C.pal.spot = { x: bx + 5, z: bz + 4.4 }; m.walk(bx + 1.5, bz + 5).catch(() => { }); for (let i = 0; i < 5; i++) { mo.g.rotation.y = 1.2; G.sfx('pop'); await mo.move(X(i), H(i) + 2.15, Z, 330, .9); hop(stair[i], -.12, 240).catch(() => { }); }
      await mo.move(ball.x, 2 * BR0, ball.z, 480, 1.6); G.sfx('star'); m.tween(420, u => { ball.g.scale.set(1 + Math.sin(u * PI) * .35, 1 - Math.sin(u * PI) * .45, 1 + Math.sin(u * PI) * .35); }).catch(() => { }); await mo.move(bx + 2.9, 0, bz + 1.4, 620, 2.6); mo.g.rotation.y = 0; await meo(T.xuong);
    });
    C.pal.spot = null; C.san = { x: ball.x, z: ball.z + 2 }; wig = true; await m.go({ x: ball.x, z: ball.z + 2.6 }, { say: T.meo, icon: '🧶', r: 2.8 }); wig = false;
    G.sfx('pop'); await roll(bx + 11.8, bz + 1.5, 700, 1.6);

    // ================= HỒI 2: ba kiểu áo của chữ
    m.freeze(true); mo.go(bx - 10.6, bz + .2, 1500).catch(() => { }); 
    // sách bay về cửa thư viện, dọn sân cho gọn mắt
    const tidy = Promise.all([...stair, ...heap].map(async (e, i) => { await m.nap(i * 80); G.sfx('pop'); await Promise.all([e.move(bx - 2.5, 1, bz - 5, 620, 3), m.tween(620, u => { e.g.scale.setScalar(1.02 - u * .95); })]); e.remove(); }));
    await Promise.all([tidy, m.say(tuao(m.h), '🐱'), m.walk(bx, bz + 11)]);
    if (lv === 2) {
      const l = some(['a', 'â', 'e', 'ê', 'đ', 'h', 'm', 'ă'], 4), items = l.map((x, i) => { const bin = ['hoa', 'thuong', 'viet', one(['hoa', 'thuong', 'viet'])][i]; return { x, bin, c: COL[i + 1], build: shirt(x, bin, COL[i + 1]) }; });
      await m.sort({ key: 'tu-ao', label: 'Xếp chữ in hoa, in thường, viết thường', skill: 'tv.kieu', gap: 7, shot: { x: bx, z: bz + 8.4, y: 3, dist: 21.5, pitch: .42 }, bins: Object.keys(KIND).map(k => ({ id: k, build: closet(k), y: 3.4 })), items, ask: P.tu, explain: it => KIND[it.bin], after: P.three,
        placed: async it => { const a = of(o => o.id === it.bin), p = new C.Paint(), n = a.n = (a.n || 0) + 1; shirt(it.x, it.bin, it.c, .78)(p); const g = p.mesh(); g.position.set((n - 1) * .75 - .4, .75, -1.5 + n * .16); a.pad.g.add(g); await m.nap(450); } });
    } else {
      const k = one(Object.keys(FAR)), [p, q] = (lv === 1 ? FAR : NEAR)[k], l = [[k, 'hoa'], [k, 'thuong'], [k, 'viet'], ...(lv === 1 ? [[p, 'viet'], [q, 'thuong']] : [[p, 'thuong'], [p, 'viet'], [q, 'hoa'], [q, 'viet']])], cs = G.shuffle([...COL, '#fff0a8']);
      const sp = G.shuffle(l.length > 5 ? [[-8, -4], [-2.8, -4.4], [2.8, -4.4], [8, -4], [-5.4, .4], [0, -.2], [5.4, .4]] : [[-7, -3.4], [0, -4.4], [7, -3.4], [-4, .6], [4, .6]]).map(([x, z]) => ({ x: bx + x, z: bz + 8 + z }));
      await m.collect({ key: 'nha-' + id(k), label: `Tìm ba kiểu của chữ ${k}`, skill: 'tv.kieu', spots: sp, items: l.map(([x, kind], i) => ({ ok: x === k, x, kind, build: shirt(x, kind, cs[i], 1.12), y: 2.6 })), ask: [fam(k), FEAT[k]], explain: o => [not(o.x), FEAT[o.x]], brief: () => [fam(k), FEAT[k]], found: o => m.say(KIND[o.kind]), after: P.three });
    }
    if (lv < 3) {
      // viết chữ khổng lồ bằng cuộn len
      const k = one(lv === 1 ? ['c', 'e', 'u'] : ['b', 'e', 'u', 'm']), raw = L[k].d.map(d => sample(d, 5)), [x0, y0, x1, y1] = box(raw.flat()), f = Math.min(10.6 / (x1 - x0), 7.8 / (y1 - y0)), cx = bx, cz = bz + 6.3, map = ([x, y]) => [(x - (x0 + x1) / 2) * f, (y - (y0 + y1) / 2) * f], ways = [];
      raw.forEach((l, st) => { const q = l.map(map), step = Math.max(2, Math.round(4 / (5 * f))), ks = [0]; while (ks[ks.length - 1] < q.length - 1) { const e = ks[ks.length - 1] + step; ks.push(e > q.length - 1 - step / 2 ? q.length - 1 : e); } ks.forEach((e, j) => ways.push({ st, p: q[e], pts: j ? q.slice(ks[j - 1], e + 1) : null, end: j === ks.length - 1 })); });
      m.prop(p => { p.box(0, 0, 0, 14.6, .12, 10.8, '#ffb978'); p.box(0, .02, 0, 14, .14, 10.2, '#fffdf4', { flat: 1 }); for (const z of [-3.4, 0, 3.4]) p.box(0, .1, z, 13.6, .08, .1, '#bcd9f5', { flat: 1 }); for (const l of raw) l.map(map).forEach(([x, z]) => p.disc(x, z, .2, '#c9c2d8', .22, { seg: 8 })); }, cx, .1, cz, { shadow: false });
      let next = 0, guess = lv === 2, ys = [], ps = []; const e0 = ways.findIndex(w => w.end);
      const pin = c => m.prop(p => { p.disc(0, 0, .75, c, .06, { seg: 18 }); p.part(0, 0, 0, q => { q.cone(0, 1.3, 0, .42, .8, c, { seg: 10, rx: PI }); q.ball(0, 1.75, 0, .42, c, { seg: 10, sy: .7 }); }, (g, t) => { g.position.y = 1 + Math.sin(t * 5) * .25; }); }, 0, .28, 0, { shadow: false }), pins = [pin('#ffc933'), pin('#ffc933'), pin('#37c46a')];
      const aim = () => { const set = (r, w) => { r.g.visible = !!w; if (w) { r.g.position.x = cx + w.p[0]; r.g.position.z = cz + w.p[1]; } }; set(pins[0], guess && ways[0]); set(pins[1], guess && ways[e0]); set(pins[2], !guess && ways[next]); };
      const len = (i, ms = 260) => { const w = ways[i]; if (w.pts) { const r = m.prop(yarn(w.pts, .3), cx, .5, cz, { shadow: false }); ys.push(r); } next = i + 1; guess = false; aim(); ball.k = .6; return roll(cx + w.p[0] + 1.3, cz + w.p[1] - 1, ms, 0, .8); };
      await m.make({ key: 'viet-' + id(k), label: `Viết thường chữ ${k}`, skill: 'tv.kieu', shot: { z: -1.4, y: 1, dist: 20.5, pitch: .86 }, okAt: [9.4, 3.4],
        build(a) { ways.forEach((w, i) => ps.push(a.pad(w.p[0], cz + w.p[1] - a.at.z, '', async q => { if (q.i === next) { len(i).catch(() => { }); if (next === ways.length) G.sfx('star'); } else if (guess && i === e0) { G.sfx('wrong'); guess = false; aim(); m.freeze(true); await m.say(P.dot); m.freeze(false); } }, { pad: false, y: .3, r: 1.15, build: () => { } }))); ps.forEach((q, i) => { q.i = i; }); aim(); },
        check: () => next === ways.length || { next }, reset() { ys.splice(0).forEach(r => r.remove()); next = 0; aim(); }, wrong() { for (let i = 0; i < ways.length >> 1; i++) len(i, 60).catch(() => { }); }, async solve(fast) { for (let i = next; i < ways.length; i++) { if (fast) len(i, 60).catch(() => { }); else { await len(i, 420); G.sfx('pop'); } } },
        ask: again => m.say(again ? [wr(k), guess ? P.two : P.dot] : [T.len, wr(k), guess ? P.two : P.dot]), explain: () => m.say([wr(k), P.dot]), after: async () => { pins.forEach(r => r.remove()); await Promise.all([m.say(P.nice), ...ys.map((r, i) => m.nap(i * 70).then(() => hop(r, 1, 600)))]); } });
    } else {
      // đọc từ mà len đã viết
      const w = one(Object.keys(WORD)), [ls, tone] = WORD[w]; let x = 0; const st = []; [...ls].forEach((k, i) => { const dx = x - L[k].x[0]; const add = d => st.push(sample(d, 5).map(([a, b]) => [a + dx, -b])); L[k].d.forEach(add); if (tone && i === ls.length - 1) add(tone); x = L[k].x[1] + dx; });
      const [x0, y0, x1, y1] = box(st.flat()), f = Math.min(9.4 / (x1 - x0), 4.5 / (y1 - y0)), h0 = 2.9, bd = m.prop(p => { for (const e of [-1, 1]) p.cyl(e * 4.6, 0, -.2, .2, 8.4, '#8a5a34', { seg: 8 }); p.soft(0, 2.3, 0, 11.4, 5.9, .4, '#ffb978', { b: .14 }); p.box(0, 2.55, .2, 10.9, 5.4, .08, '#fffdf4', { flat: 1 }); for (const l of st) p.at(0, h0 + .1, .42, 0, q => yarn(l.map(([a, b]) => [(a - (x0 + x1) / 2) * f, (b - y0) * f]), .24, true)(q)); }, bx, 0, bz + .6);
      roll(bx + 6.4, bz + 1.6, 500, 1).catch(() => { });
      await m.choose({ key: 'doc-' + w.normalize('NFD').replace(/[\u0300-\u036f]/g, c => c.charCodeAt(0).toString(16)), label: `Đọc từ viết thường: ${w}`, skill: 'tv.kieu', shot: { x: bx, z: bz + 6.5, y: 3.2, dist: 21.5, pitch: .36 }, options: [w, ...some(Object.keys(PIC).filter(o => o !== w), 2)].map(o => ({ x: o, ok: o === w, build: p => p.at(0, .15, -.9, 0, q => PIC[o](q)), y: 2 })),
        ask: P.word, reask: P.sound, explain: o => [picked(o.x), ...[...ls].map(find)], brief: () => read(w), after: read(w) }); bd.k = 1;
    }
    // cuộn len chạy mất, để lại sợi len dài trên phố
    ball.k = 1; const tx = sx + 6.5, tz = sz + 9, way = C.path(bx - 9, bz + 13, tx, tz), legs = [{ x: ball.x, z: ball.z }, { x: bx - 2, z: bz + 13.5 }, ...way], bits = []; legs.forEach((a, i) => { if (!i) return; const b = legs[i - 1], n = Math.max(1, Math.round(hyp(a.x - b.x, a.z - b.z) / 6)); for (let j = 1; j <= n; j++) bits.push({ x: b.x + (a.x - b.x) * j / n, z: b.z + (a.z - b.z) * j / n }); });
    const chase = (async () => { for (let i = 0; i < bits.length; i++) { const a = { x: ball.x, z: ball.z }, b = bits[i], d = hyp(b.x - a.x, b.z - a.z) || .1, nx = (b.z - a.z) / d, nz = -(b.x - a.x) / d; mo.go(a.x + (b.x - a.x) * -.35, a.z + (b.z - a.z) * -.35, d * 95).catch(() => { }); await roll(b.x, b.z, d * 95, .5); m.prop(yarn(Array.from({ length: 7 }, (_, j) => { const u = j / 6, v = Math.sin(u * PI * 2) * .45; return [(b.x - a.x) * u + nx * v, (b.z - a.z) * u + nz * v]; }), .17), a.x, .1, a.z, { shadow: false }); } mo.anim = 'idle'; mo.g.rotation.y = 0; })(); chase.catch(() => { });
    while (me.frozen) m.freeze(false); await m.go({ x: tx, z: tz }, { say: T.lan, icon: '🧶', r: 3.4 }); await chase;

    // ================= HỒI 3: đội bóng chữ hoa, chữ thường ở sân trường
    m.at = 'school'; const net = m.prop(goal, sx + 7.6, 0, sz - .6), team = [['a', 1, '#ff9f9f'], ['e', 0, '#8fd0ff'], ['h', 0, '#9be08a']].map(([x, b, c], i) => m.prop(linh(x, b, c), sx - 5 + i * 4, 0, sz + 2.5 + (i % 2)));
    await scene({ x: sx, z: sz + 3.5, y: 1.8, dist: 17, pitch: .3 }, async () => { mo.go(sx - 10.6, sz + 1.2, 900).catch(() => { }); const t = m.say(T.da); t.catch(() => { }); for (const i of [2, 1, 0]) { await roll(team[i].x + .2, team[i].z + 1.4, 380, 1); hop(team[i], 1.1).catch(() => { }); G.sfx('pop'); } await t; });
    team.forEach(r => r.remove());
    const shoot = async l => { ball.k = 1; for (const [x, z, y] of l) { G.sfx('pop'); await roll(x, z, 420, 2.2, y || BR0); } await roll(net.x, net.z - .2, 480, 1.5); G.sfx('star'); await hop(net, .35, 300); };
    if (lv === 1) {
      const l = some(Object.keys(TIE).filter(x => x !== 'đ'), 3); await roll(sx + 11.6, sz + 5.2, 400, 1);
      await m.sort({ key: 'doi-' + id([...l].sort()), label: 'Ghép đội: ' + l.map(x => up(x) + x).join(', '), skill: 'tv.hoa', gap: 6.8, shot: { x: sx, z: sz + 7.8, y: 2.2, dist: 20, pitch: .6 }, bins: l.map((x, i) => ({ id: x, build: linh(x, 1, COL[i], { x: -.75, z: -1.5 }), y: 2.4 })), items: l.map((x, i) => ({ x, bin: x, c: COL[i], build: linh(x, 0, '#ffe9a8', { s: .6 }) })),
        ask: P.pair, show: it => m.say(thuong(it.x)), explain: (it, b) => [P.capt, hoa(b.id), TIE[it.x]], brief: it => [TIE[it.x]], placed: async it => { const a = of(o => o.id === it.x), p = new C.Paint(); linh(it.x, 0, it.c, { s: .85 })(p); const g = p.mesh(); g.position.set(1.25, .1, -1); a.pad.g.add(g); await m.nap(400); },
        after: async () => { const p = W.pads.filter(a => l.includes(a.o.id)).sort((a, b) => a.x - b.x).map(a => [a.x + .2, a.z + .4]), t = m.say([P.team, P.pass]); t.catch(() => { }); await shoot(p); await t; } });
    } else if (lv === 2) {
      const [x, ...o] = one(MATE), px = sx - .3, pz = sz + .2, stand = m.prop(p => { p.soft(0, 0, 0, 3.4, 2.1, 2, '#6a79c9', { b: .15 }); p.box(0, 1.6, .98, 3, .2, .1, '#ffd23f'); }, px, 0, pz), pal = m.prop(linh(x, 0, '#ffd166'), px, 2.1, pz, { shadow: false }); await roll(px, pz, 500, 2.5, 2.1 + 3.25 + BR0);
      const differ = (a, b) => (mark(a, b) === mark(b, a) ? P.shape : mark(a, b));
      await m.choose({ key: 'hoa-' + id(x), label: `Tìm chữ hoa của ${x}`, skill: 'tv.hoa', gap: 6.8, shot: { x: sx, z: sz + 7, y: 3.4, dist: 21.5, pitch: .36 }, options: [x, ...o].map((y, i) => ({ y0: y, ok: y === x, build: linh(y, 1, [COL[0], COL[3], COL[2]][i], { z: -1.4 }), y: 2.6 })),
        ask: [thuong(x), P.cap], explain: a => [P.chose, hoa(a.y0), P.want, thuong(x), differ(x, a.y0)], brief: a => [thuong(x), differ(x, a.y0)],
        after: async a => { const q = pad(a), t = m.say([P.team, P.pass]); t.catch(() => { }); await shoot([[q.x, q.z + .6], [px, pz, 2.1 + 3.25 + BR0], [q.x, q.z + .6]]); await t; } });
      stand.remove(); pal.remove(); await roll(sx + 11.6, sz + 5.2, 500, 2);
      const F = one(TEAM), t = one(F.filter(y => MK[y] && y !== x)), [a, b] = F.filter(y => y !== t), l = [[t, 1], [t, 0], [t, 0], [a, 1], [a, 0], [b, 1], [b, 0]], sp = G.shuffle([[-8, -3.6], [-2.8, -4.2], [2.8, -4.2], [8, -3.6], [-5.4, .6], [0, 0], [5.4, .6]]).map(([u, v]) => ({ x: sx + u, z: sz + 8 + v }));
      await m.collect({ key: 'ca-doi-' + id(t), label: `Tìm cả đội ${up(t)} ${t}`, skill: 'tv.hoa', spots: sp, items: l.map(([y, big], i) => ({ ok: y === t, y0: y, big, y: 3, build: linh(y, big, COL[(i * 5 + 1) % 6], { s: .95 }) })), ask: [P.find, thuong(t), mark(t)], explain: q => [P.chose, (q.big ? hoa : thuong)(q.y0), mark(q.y0)], brief: () => [P.seek, thuong(t), mark(t)], found: q => m.say((q.big ? hoa : thuong)(t)) });
    }
    // chạm vào từ hoặc chữ để đổi hoa, thường (mức 3)
    const toggle = (q, words, start) => {
      let on = [...start], r = []; const n = words.length, bx0 = i => (i - (n - 1) / 2) * q.gap, bad = () => words.map((_, i) => i).filter(i => on[i] !== words[i].up), draw = (i, flip) => { if (r[i]) r[i].remove(); r[i] = q.draw(i, on[i], bx0(i)); if (flip) m.tween(260, u => { r[i].g.scale.set(1, .1 + .9 * u, 1); }).catch(() => { }); }, set = (i, v) => { on[i] = v; draw(i, 1); };
      return m.make({ key: q.key, label: q.label, skill: 'tv.hoa', shot: { z: -1.6, y: 2.4, dist: 20.5, pitch: .4 }, build(a) { words.forEach((_, i) => { draw(i); a.pad(bx0(i), -1.6, '', () => set(i, !on[i]), { pad: true, y: 2.2, build: () => { } }); }); }, check: () => !bad().length || bad(), reset: () => { on = [...start]; words.forEach((_, i) => draw(i)); }, wrong: () => { }, solve: async fast => { for (const i of bad()) { set(i, words[i].up); if (!fast) { G.sfx('pop'); await m.say(words[i].why); } } },
        ask: q.ask, explain: async l => { for (const i of l.slice(0, 2)) { hop(r[i], .9, 500).catch(() => { }); await m.say(words[i].why); } }, after: async () => { r.forEach((e, i) => { if (words[i].up) hop(e, 1, 600).catch(() => { }); }); await m.say(q.rule); if (q.after) await q.after(); } }).then(() => r);
    };
    if (lv === 3) {
      const [t, k] = one(SENT), ws = t.split(' ').map((w, i) => ({ w, up: !i || i === k, why: !i ? P.s0 : i === k ? P.s1 : P.s2 })), a = one([0, k]), b = one([2, 3]); await roll(sx + 11.6, sz + 5.2, 400, 1);
      const signs = await toggle({ key: 'cau-' + id(t.split(' ')[1].normalize('NFD').replace(/[^A-Za-z]/g, '')), label: 'Sửa câu: ' + t, gap: 4.9, ask: [P.sent, t], rule: P.sOk, draw: (i, v, x) => m.prop(board(4.6, v ? Cap(ws[i].w) : low(ws[i].w), COL[i]), sx + x, 0, sz + 4.1),
        after: async () => {   // câu đúng thì chuyện trong câu diễn ra thật
          const z = sz + .4, who = pet(t[0] === 'C' ? { kind: 'dog', top: '#6cb8ff' } : t.includes('Lan') ? { kind: 'woman', top: '#ff8fab', hair: '#5a3a22', s: .95 } : { kind: 'kid', top: '#ffd23f', bottom: '#3f6fd8' }, sx - 1, 2, z), st = m.prop(p => p.soft(0, 0, 0, 9, 2, 2, '#6a79c9', { b: .15 }), sx, 0, z);
          const it = t[0] === 'C' ? m.prop(p => { p.cyl(-.6, 0, 0, .16, 1.2, '#fffaf0', { seg: 8, rz: -PI / 2 }); for (const s of [-1, 1]) for (const e of [-1, 1]) p.ball(s * .65, e * .16, 0, .23, '#fffaf0', { seg: 8 }); }, sx - 1, 3.55, z + 1, { shadow: false }) : t.includes('Lan') ? pet({ kind: 'cat', s: .5, color: '#ffb566' }, sx - 1, 2.6, z + .75) : m.prop(p => { p.ball(0, 0, 0, .55, '#ffffff', { seg: 12 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 1.05) * .4, (i % 2 - .5) * .5, Math.cos(i * 1.05) * .4, .17, INK, { seg: 6 }); }, sx + .1, 2.6, z + .5, { shadow: false });
          G.sfx('star'); who.anim = 'cheer'; const s = m.say(t); s.catch(() => { }); if (t.includes('bóng')) { await it.move(sx + 3.4, 2.6, z + .3, 500, 1.6); await it.move(sx + .1, 2.6, z + .5, 500, 1); } else await hop(it, .5, 700); await s; await m.nap(500); [who, it, st].forEach(r => r.remove()); } }, ws, ws.map((w, i) => (i === a || i === b ? !w.up : w.up)));
      signs.forEach(r => r.remove());
    }

    // ================= bất ngờ: trong cuộn len có bé Mun
    while (me.frozen) m.freeze(false); C.san = { x: sx, z: sz + 5 }; await roll(sx, sz + 3.6, 700, 1.5); ball.k = 1; wig = true; await m.go({ x: sx, z: sz + 6.8 }, { say: T.mo, icon: '🧶', r: 2.7 }); wig = false; let mun;
    await scene({ x: sx, z: sz + 4, y: 1.7, dist: 11.5, pitch: .28 }, async () => {
      const bx1 = sx, bz1 = sz + 3.6; C.pal.spot = { x: sx + 4.4, z: sz + 5.6 }; m.walk(sx - 3.4, sz + 6).catch(() => { }); const loops = Array.from({ length: 5 }, (_, i) => m.prop(p => p.ring(0, 0, 0, 1.1 + i * .12, .13, LEN[i % 2], { rx: PI / 2, seg: 22 }), bx1, .5 + i * .35, bz1, { shadow: false }));
      G.sfx('star'); loops.forEach((r, i) => { r.move(bx1 + (i - 2) * 1.6, .05, bz1 + (i % 2 ? -1.6 : 1.2), 1000, 2.4).catch(() => { }); }); await m.tween(900, u => { ball.g.rotation.y = u * 18; ball.g.scale.setScalar(1.001 - u); }); ball.g.visible = false;
      mun = pet(MUN, bx1, 0, bz1); G.sfx('pop'); await Promise.all([grow(mun, 300), mun.move(bx1, 0, bz1, 700, 2.4)]); mun.anim = 'wave'; const t = m.say(T.ngu); t.catch(() => { }); await mo.go(bx1 + 1.5, bz1 - .2, 1100); mo.g.rotation.y = -.5; mo.anim = mun.anim = 'cheer'; await t; await m.nap(400); mo.anim = 'idle';
    });
    mo.move(sx + 11.6, 0, sz + 3, 700, 1).catch(() => { });
    if (lv === 3) {
      // bảng tên trên chiếc áo to của Mun
      mun.anim = 'idle'; await mun.move(sx - 9.2, 0, sz + 3.6, 600, 1.4); const big = m.prop(p => { for (const e of [-1, 1]) p.soft(e * 5.9, 2.5, -.05, 2.3, 2.9, .6, '#ffb84d', { b: .25, rz: e * .55 }); p.soft(0, 0, 0, 11, 5.2, .7, '#ffd166', { b: .25 }); p.ring(0, 5.1, .1, 1, .2, '#ffffff', { rx: PI / 2.4, seg: 16 }); }, sx, 0, sz + 2.2);
      const l = [...'mun'], k = 1 + rnd(2), r = await toggle({ key: 'ten-mun', label: 'Sửa tên: Mun', gap: 3.5, ask: [P.name, P.mun], rule: P.nOk, draw: (i, v, x) => m.prop(tile(l[i], v), sx + x, 1.25, sz + 2.85, { shadow: false }) }, l.map((_, i) => ({ up: !i, why: i ? P.n2 : P.n1 })), l.map((_, i) => i === k));
      r.forEach(e => e.remove()); big.remove();
    }

    // ================= kết: 29 chữ về kệ, xếp ngay ngắn
    net.remove(); m.freeze(true); C.san = { x: sx, z: sz + 5 }; C.pal.spot = { x: sx + 2.6, z: sz + 7.6 }; m.walk(sx + .4, sz + 7.4).catch(() => { }); m.shot({ x: sx, z: sz + 3, y: 3.2, yaw: 0, dist: 17, pitch: .24 });
    const row = [10, 10, 9], kz = sz + .6; m.prop(p => { for (let j = 0; j < 4; j++) p.box(0, .3 + j * 1.95, 0, 14.4, .18, 1.2, '#b97a45'); p.box(0, .3, -.6, 14.4, 6, .12, '#ffe9c4'); for (const e of [-1, 1]) p.box(e * 7.2, 0, 0, .25, 6.5, 1.25, '#8a5a34'); }, sx, 0, kz);
    mun.move(sx - 7, 0, sz + 4.2, 600, 1).catch(() => { }); mo.move(sx - 8.8, 0, sz + 3.6, 600, 1).catch(() => { });
    await Promise.all(ABC.map((x, i) => { const j = i < 10 ? 0 : i < 20 ? 1 : 2, u = i - j * 10, q = m.prop(p => p.at(0, 0, 0, 0, e => book(x)(e), .76), sx + (u - (row[j] - 1) / 2) * 1.4, 12, kz + .05, { shadow: false }); return m.nap(150 + i * 60).then(() => q.move(q.x, .5 + (2 - j) * 1.95, kz + .05, 480)).then(() => { if (i % 4 === 0) G.sfx('pop'); }); }));
    G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); mo.anim = mun.anim = 'cheer'; m.play('cheer', 1400).catch(() => { }); await m.nap(700);
  }

  const lines = h => [...new Set([...Object.values(P), ...Object.values(T), tuao(h), ...ABC.map(nm), ...Object.values(FEAT), ...Object.values(KIND), ...Object.values(TIE), ...Object.values(M), ...Object.keys(L).flatMap(k => [find(k), not(k)]), ...Object.keys(FAR).map(fam), ...['c', 'e', 'u', 'b', 'm'].map(wr), ...Object.keys(WORD).flatMap(w => [read(w), picked(w)]),
    ...[...new Set([...Object.keys(TIE), ...MATE.flat(), ...TEAM.flat()])].flatMap(x => [hoa(x), thuong(x)]), ...SENT.map(s => s[0])])];

  C.mission({ id: 'g_thuthu', kid: 'bum', area: 'tv', skill: 'tv.bangchu', title: 'Cuộn len kêu meo', icon: '🧶', giver: 'nlibrary', levels: 3, total: [5, 6, 6], thay: ['q_bangchu', 'q_kieuchu', 'q_hoa'],
    story: h => [`${h} ơi, sách chữ cái rơi hết xuống sàn rồi! Giúp mèo với!`, T.vai], end: END, steps, lines });
})();


// Nhiệm vụ "Quả núi bơm hơi": Bum là người dẫn đường leo núi, bơm quả núi phồng lên rồi cắm cờ cho Dê Con leo tới đỉnh.
// Mỗi hồi là một trò cũ: cờ leo núi (coleonui), tia số bị mây che, số ở giữa (tiaso), biển số rơi, viết ngược, viết đổi chỗ (vietso), bi trốn trong hộp (sothieu).
// Bất ngờ: "viên bi to nhất" Chuột nhỏ tìm được lại là cái nút bơm. Phụt! Quả núi xì hơi bay mất.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', GOLD = '#ffd23f', BLUE = '#3f9bff', ORANGE = '#ff9a3d', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = a => a[rnd(0, a.length - 1)], any = (a, n) => G.shuffle([...a]).slice(0, n), range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const quiet = p => { if (p && p.catch) p.catch(() => {}); return p; }, note = (...a) => { if (!G.MUTE && G.BK && G.BK.note) try { G.BK.note(...a); } catch (e) { } };
  G.learn.SKILLS['toan.nhamnhanh'] = G.learn.SKILLS['toan.nhamnhanh'] || 'Nhẩm cộng, trừ trong hai mươi';
  G.learn.SKILLS['toan.sothieu'] = G.learn.SKILLS['toan.sothieu'] || 'Số còn thiếu trong phép tính';
  G.learn.SKILLS['so.vietso'] = G.learn.SKILLS['so.vietso'] || 'Đọc, viết số đến 20, liền trước, liền sau';

  // ---------- câu nói. Phần P là nguyên văn của bốn trò cũ
  const P = {
    slip: 'Ôi, ô này trơn quá!', own: 'Ô đang đứng thì không tính là một bước.', near: 'Ô này gần quá, chưa đủ bước.', far: 'Ô này xa quá, thừa bước rồi.', up: 'Leo lên thì số lớn dần.', down: 'Trượt lùi thì số nhỏ dần.', last: 'Còn một bước nữa thôi.', half: 'Con mới leo lên thôi. Còn phải trượt lùi nữa.',
    top: 'Con muốn lên đúng đỉnh núi.', need: 'Con cần xúc xắc nào?', climb: 'Có thang rồi! Con leo thẳng lên nào.', tryIt: 'Mình đi thử nhé.', two: 'Con đổ hai xúc xắc cùng lúc.', join2: 'Hai xúc xắc gộp lại là', meet: 'Hai bạn cùng nhảy vào giữa nhé.', midIs: 'Số ở chính giữa là', midWhy: 'Con biết vì hai bên cách đều nhau.', short: 'Như thế thì chưa tới nơi.', over: 'Như thế thì đi quá mất rồi.', peak: 'Con lên tới đỉnh núi rồi!',
    write: 'Con viết biển số này nhé.', nice: 'Biển số đẹp lắm!', find: 'Con tìm hai biển số viết ngược nhé.', flip: 'Số này quay mặt nhầm bên rồi.', good: 'Biển này viết đúng rồi.', join: 'Con ghép biển số này nhé.', rev: 'Chữ số chỉ chục đứng trước nhé.', after: 'Liền sau là thêm một.', before: 'Liền trước là bớt một.', swap: 'Biển nào viết đổi chỗ hai chữ số?', equal: 'Con so số này với từng manh mối nhé.', mid: 'Chính giữa số mười và số hai mươi là số mười lăm.', both: 'Số phải đúng cả hai manh mối.',
    add: 'Con thả thêm bi vào hộp cho đủ nhé.', out: 'Con lấy bớt bi ra khỏi hộp nhé.', less: 'Vẫn còn thiếu bi.', more: 'Thừa mất bi rồi.', left: 'Hộp còn nhiều bi quá.', taken: 'Con lấy ra nhiều quá rồi.', why: 'Con biết vì hai phần gộp lại là cả nhóm.', even: 'Con thả bi cho hai bên bằng nhau nhé.', evenOk: 'Con biết vì hai bên bằng nhau.',
    end: 'Con nhẩm giỏi quá! Chiếc cúp trên đỉnh núi là của con!',
  };
  const Q = {
    role: 'Con làm người dẫn đường leo núi nhé?', pump: 'Quả núi xẹp lép rồi! Con nhảy lên bơm giúp cô nhé.', flag: 'Con cắm cờ vào ô dê con sẽ tới nhé.', turn: 'Con đứng lên ô đó để quay biển lại.', fog: 'Mây che mất biển số rồi!', fog2: 'Con đếm ô, rồi cắm cờ vào đúng ô này nhé.', there: 'Con cắm cờ vào ô đó nhé.', secret: 'Con cắm cờ vào ô số bí mật nhé.', giua: 'Con cắm cờ vào chính giữa hai bạn nhé.', nearD: 'Ô này gần dê con hơn.', nearC: 'Ô này gần chuột nhỏ hơn.', from: 'Lúc đầu dê con ở ô số mấy?', foot: 'Con đi qua từng chấm để viết số.',
    big: 'A, viên bi to nhất đây rồi!', wait: 'Khoan đã! Đó là cái nút bơm của quả núi!', gone: 'Phụt! Quả núi xì hơi bay mất rồi! Mình đuổi theo nhé.', small: 'Ôi, quả núi bé bằng cái mũ!', cream: 'Dê con ơi, đó là quả núi, không phải kem!',
  };
  const HOW = { 2: 'Số hai cong ở trên, gạch ngang ở dưới.', 3: 'Số ba có hai nét cong.', 4: 'Số bốn kéo xiên, sang ngang, rồi kẻ dọc.', 5: 'Số năm gạch ngang, kéo xuống, rồi vòng cong.', 6: 'Số sáu kéo cong xuống rồi khép vòng.', 7: 'Số bảy gạch ngang, kéo xiên, rồi gạch giữa.', 9: 'Số chín vòng tròn trước, rồi kéo xuống.' };
  const S = {
    at: n => `Dê con đang ở ô ${N[n]}.`, mouse: n => `Chuột nhỏ đang ở ô ${N[n]}.`, came: n => `Dê con vừa leo ${N[n]} bước tới đây.`, cong: n => `cộng ${N[n]}`, die: n => `Xúc xắc ra số ${N[n]}.`, slide: n => `Dê con trượt lùi ${N[n]} ô.`, then: n => `Rồi dê con trượt lùi ${N[n]} ô. Con cắm cờ nhé.`,
    plus: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`, minus: (a, b) => `Con biết vì ${N[a]} bớt ${N[b]} là ${N[a - b]}.`,
    num: n => `Số ${N[n]}.`, pick: n => `Con chọn số ${N[n]}.`, gom: n => `${cap(N[n])} là một chục và ${N[n - 10]} đơn vị.`, askS: n => `Số liền sau của ${N[n]} là số mấy?`, whyS: n => `Con biết vì ${N[n]} thêm một là ${N[n + 1]}.`, askT: n => `Số liền trước của ${N[n]} là số mấy?`, whyT: n => `Con biết vì ${N[n]} bớt một là ${N[n - 1]}.`, big: n => `Số bí mật lớn hơn ${N[n]}.`, small: n => `Số bí mật bé hơn ${N[n]}.`,
    add: (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, sub: (t, b) => `${cap(N[t])} trừ ${N[b]} bằng ${N[t - b]}.`, other: n => `Bên kia mới có ${N[n]} viên.`, all: t => `Cả nhóm có ${N[t]} viên.`, outside: n => `Ở ngoài có ${N[n]} viên.`, keep: n => `Trong hộp chỉ để lại ${N[n]} viên thôi.`, pair: (a, b) => `Bên này có ${N[a]} viên và ${N[b]} viên.`,
  };
  const story = h => [`${h} ơi, dê con muốn leo lên đỉnh núi!`, Q.role];

  // ---------- kho câu của trò cũ
  const EASY = [[1, 3], [2, 2], [3, 2], [2, 3], [4, 2], [3, 3]], MID = [[4, 3], [5, 2], [5, 3], [6, 2], [6, 3], [5, 4], [6, 4], [7, 2], [7, 3]], CAN = [[4, 3, 5, 2], [6, 2, 5, 3], [6, 3, 5, 4], [7, 3, 6, 4]], FLIP = [2, 3, 5, 6, 7, 9], WRITE = [2, 3, 4, 7];
  const HAI = { 4: [[2, 2]], 5: [[3, 2]], 6: [[4, 2], [3, 3]] }, LIEN = [[13, 1], [14, 1], [16, 1], [15, -1], [16, -1], [18, -1]], GIUA = [[14, 18], [11, 17], [13, 17], [12, 18]], GOC = [[4, 5], [3, 6], [4, 6], [3, 5], [4, 4]];   // GOC: [ô lúc đầu, số bước đã leo]
  // nét chữ số trong khung 100 x 110; nodes: [nét thứ mấy, phần đường đã đi 0..1]
  const D = { 2: ['M29 34A21 21 0 0 1 71 33Q70 52 28 94H74'], 3: ['M29 26A21 19 0 1 1 47 50A23 22 0 1 1 26 78'], 4: ['M54 12L22 68H80', 'M62 44V94'], 7: ['M28 14H74L44 94', 'M38 54H70'] };
  const NODE = { 2: range(0, 6).map(i => [0, i / 6]), 3: range(0, 6).map(i => [0, i / 6]), 4: [[0, 0], [0, .5265], [0, 1], [1, 0], [1, 1]], 7: [[0, 0], [0, .35], [0, 1], [1, 0], [1, 1]] };

  // ---------- hình 3D
  const PIP = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  // xúc xắc tâm ở gốc, cạnh 2; mặt trên và mặt nam đều là n
  const die = n => p => {
    p.soft(0, -1, 0, 2, 2, 2, '#fffdf6', { b: .3 }); const r = n === 1 ? .36 : .24, c = n === 1 ? '#ff5c6c' : INK, o = 7 - n;
    PIP[n].forEach(i => { const u = (i % 3 - 1) * .58, v = (Math.floor(i / 3) - 1) * .58; p.cyl(u, .96, v, r, .07, c, { seg: 12, flat: 1 }); p.cyl(u, -v, .96, r, .07, c, { seg: 12, rx: PI / 2, flat: 1 }); });
    PIP[o].forEach(i => { const u = (i % 3 - 1) * .58, v = (Math.floor(i / 3) - 1) * .58; for (const s of [-1, 1]) p.cyl(s * .96, u, v, .22, .07, INK, { seg: 8, rz: -s * PI / 2, flat: 1 }); });
  };
  const goat = p => {
    for (const x of [-.3, .3]) for (const z of [-.35, .3]) { p.cyl(x, 0, z, .13, .5, '#f3e6d8', { seg: 7 }); p.cyl(x, 0, z, .15, .14, '#6b4a35', { seg: 7 }); }
    p.ball(0, .85, 0, .62, '#ffffff', { seg: 14, sz: 1.2, sy: .9 }); for (const [x, y, z] of [[-.45, 1, -.2], [.45, 1, -.2], [0, 1.25, -.35]]) p.ball(x, y, z, .3, '#ffffff', { seg: 8 });
    p.soft(0, .95, -.78, .85, .85, .45, '#ff6b5e', { b: .14 }); p.box(0, 1.2, -1.02, .5, .3, .06, GOLD); p.cyl(-.55, 1.85, -.78, .2, 1.1, '#6cb8ff', { rz: -PI / 2, seg: 9 });
    p.cyl(0, 1.28, .32, .42, .2, '#3f8fff', { seg: 12 }); p.box(.28, .92, .68, .2, .46, .07, '#3f8fff', { rz: .2 });
    p.ball(0, 1.78, .42, .52, '#ffffff', { seg: 14 }); p.ball(0, 1.6, .84, .29, '#ffd9c9', { seg: 10, sy: .8 }); for (const s of [-1, 1]) {
      p.ball(s * .22, 1.9, .86, .1, INK, { seg: 8 }); p.ball(s * .19, 1.94, .95, .035, '#ffffff', { seg: 5 }); p.ball(s * .09, 1.68, 1.1, .035, '#a86a5a', { seg: 5 }); p.ball(s * .4, 1.66, .72, .1, '#ff9fb2', { seg: 6, sz: .5 });
      p.ball(s * .66, 1.86, .36, .3, '#f3e6d8', { seg: 8, sy: .45, sz: .5, rz: -s * .3 }); p.cone(s * .24, 2.16, .3, .15, .5, '#ffc95c', { seg: 7, rx: -.35, rz: -s * .2 }); p.cone(s * .33, 2.52, .1, .1, .36, '#ffc95c', { seg: 6, rx: -1, rz: -s * .3 });
    } p.cone(0, 1.42, .86, .13, .42, '#f3e6d8', { seg: 7, rx: PI }); p.box(0, 1.5, 1.08, .16, .04, .04, '#c2405a');
  };
  const mouse = p => {
    p.ball(0, .62, 0, .62, '#e9a65c', { seg: 14 }); p.ball(0, .58, .24, .44, '#fff3df', { seg: 11 }); p.ball(0, 1.32, .06, .52, '#e9a65c', { seg: 14 });
    for (const s of [-1, 1]) { p.ball(s * .36, 1.76, 0, .2, '#e9a65c', { seg: 9, sz: .6 }); p.ball(s * .36, 1.77, .08, .12, '#ffb3c4', { seg: 7, sz: .5 }); p.ball(s * .3, 1.18, .36, .27, '#fff3df', { seg: 9 }); p.ball(s * .2, 1.44, .5, .09, INK, { seg: 8 }); p.ball(s * .17, 1.47, .58, .03, '#ffffff', { seg: 5 }); p.ball(s * .5, .78, .34, .17, '#ffcf96', { seg: 7 }); p.ball(s * .26, .08, .26, .2, '#ffb3c4', { seg: 7, sy: .5, sz: 1.3 }); }
    p.ball(0, 1.3, .6, .08, '#ff6f91', { seg: 7 }); p.box(0, 1.06, .57, .14, .13, .04, '#ffffff'); p.ball(0, .4, -.62, .14, '#ffcf96', { seg: 6 });
  };
  const cup = p => { p.cyl(0, 0, 0, .55, .22, '#8a5a34', { seg: 14 }); p.cyl(0, .2, 0, .16, .5, GOLD, { seg: 9 }); p.cyl(0, .62, 0, .34, .85, GOLD, { r2: .72, seg: 16 }); p.cyl(0, 1.44, 0, .72, .05, '#e0a81e', { seg: 16 }); for (const s of [-1, 1]) p.ring(s * .72, 1.08, 0, .26, .07, GOLD, { seg: 12 }); p.ball(0, 1.05, .52, .17, '#ff6b5e', { seg: 8, sz: .5 }); };
  const flag = p => { p.cyl(0, 0, 0, .3, .12, INK, { seg: 10 }); p.cyl(0, 0, 0, .075, 2.7, '#fffaf0', { seg: 7 }); p.box(.62, 1.75, 0, 1.2, .85, .07, '#ff4f6d'); p.ball(.62, 2.18, .05, .2, GOLD, { seg: 8, sz: .3 }); p.ball(0, 2.75, 0, .14, GOLD, { seg: 7 }); };
  const marble = c => p => { p.ball(0, .46, 0, .46, c, { seg: 14 }); p.ball(-.14, .68, .3, .1, '#ffffff', { seg: 6 }); };
  const cloud = p => { for (const [x, y, r] of [[-.62, .35, .45], [0, .55, .6], [.62, .38, .48], [.1, .2, .5]]) p.ball(x, y, 0, r, '#ffffff', { seg: 9, sz: .55 }); };
  const ladder = H => p => { for (const s of [-1, 1]) p.cyl(s * .42, 0, 0, .09, H, '#ffb03d', { seg: 6 }); for (let y = .4; y < H - .1; y += .55) p.box(0, y, 0, .84, .13, .12, '#fffaf0'); };
  const pumpBase = p => { p.soft(0, 0, 0, 2, .35, 1.3, '#4b5d78', { b: .12 }); p.cyl(0, .3, 0, .5, 1, '#ff6b5e', { seg: 14 }); p.cyl(0, 1.24, 0, .56, .14, GOLD, { seg: 14 }); p.cyl(-3.2, .2, 0, .14, 2.8, '#4b5d78', { rz: -PI / 2, seg: 7 }); }, pumpTop = p => { p.cyl(0, 0, 0, .12, 1, '#dfe6ef', { seg: 8 }); p.soft(0, .95, 0, 2, .24, 1.2, GOLD, { b: .1 }); };
  const crate = p => { const w = 3.7, d = 2.3, c = '#a06bea', e = '#ffd23f'; p.box(0, 0, 0, w, .3, d, '#8453cf'); p.box(0, 0, d / 2, w, .85, .14, c); p.box(0, 0, -d / 2, w, 1.7, .14, c); for (const s of [-1, 1]) { p.box(s * w / 2, 0, 0, .14, 1.25, d, c); p.box(s * .85, 0, d / 2 + .02, .32, .9, .16, e); } p.sign(0, .08, d / 2 + .13, '?', { w: .9, h: .72, bg: '#fff6d6', frame: '#8453cf' }); };
  const lid = p => { p.soft(0, 0, 0, 4, .34, 2.7, '#bb8cf7', { b: .1 }); for (const s of [-1, 1]) p.box(s * .85, 0, 0, .34, .38, 2.74, '#ffe27a'); };

  // quả núi: hàng ô bậc thang hẹp dần, đường đi vòng qua vòng lại. mức 1 có 10 ô, mức 2 và 3 có 20 ô
  const ZS = [5.4, 3.1, .8, -1.5], HS = [1.25, 2.5, 3.75, 5], HUE = [['#74cf5f', '#a4e887'], ['#3fbfa8', '#83e3cf'], ['#7ea6f2', '#b3cbff'], ['#dbe7ff', '#ffffff']];
  const plan = lv => {
    const cnt = lv === 1 ? [4, 3, 2, 1] : [7, 6, 4, 3], sp = lv === 1 ? 3.5 : 2.62, L = [null], half = cnt.map(c => Math.max(c * sp / 2 + .5, 2.9));
    cnt.forEach((c, r) => range(0, c - 1).forEach(i => L.push({ x: (i - (c - 1) / 2) * sp * (r % 2 ? -1 : 1), z: ZS[r], h: HS[r], r }))); return { L, half, sp, w: lv === 1 ? 1.75 : 1.5, top: L.length - 1 };
  };
  const mountain = M => p => {
    const back = [1.6, -.6, -2.6, -5.4]; M.half.forEach((w, r) => { const f = ZS[r] + 1.2, d = f - back[r]; p.soft(0, 0, f - d / 2, w * 2, HS[r], d, HUE[r][0], { b: .42, top: HUE[r][1] }); });
    M.L.forEach((a, n) => { if (!a) return; p.cyl(a.x, a.h - .05, a.z, .98, .12, n % 2 ? '#fff0b8' : '#ffffff', { seg: 18, flat: 1 }); const b = M.L[n + 1]; if (b && b.r === a.r) for (const u of [.42, .58]) p.ball(a.x + (b.x - a.x) * u, a.h + .06, a.z, .13, '#ffffff', { seg: 6 }); else if (b) range(1, 2).forEach(i => p.soft(a.x + (b.x - a.x) * i / 3, a.h - .1, a.z - .5 - i * .42, 1.2, i * .42 + .1, .5, '#ffffff', { b: .1 })); });
    for (const [x, z, y, s] of [[-1, 5.1, 0, 1], [1, 5.1, 0, 1], [-1, 2.6, HS[0], .8], [1, 2.6, HS[0], .8]]) { const X = x * (y ? M.half[1] : M.half[0]) + x * .75; if (y && M.half[0] - M.half[1] < 1.2) continue; p.cone(X, y, z, .7 * s, 1.5 * s, '#2f9d57', { seg: 8 }); p.cone(X, y + .8 * s, z, .52 * s, 1.2 * s, '#49b96c', { seg: 8 }); }
    // chóp núi có khuôn mặt
    p.ball(0, 5.6, -4.1, 2.2, '#c3d4fb', { seg: 18, sy: 1.15, sz: .85, top: '#ffffff' }); p.cone(0, 6.9, -4.1, 1.55, 1.6, '#ffffff', { seg: 14 });
    for (const s of [-1, 1]) { p.ball(s * .75, 6.45, -2.4, .3, '#ffffff', { seg: 10, sz: .6 }); p.ball(s * .72, 6.45, -2.18, .17, INK, { seg: 8, sz: .6 }); p.ball(s * 1.3, 5.95, -2.55, .26, '#ffa3bb', { seg: 8, sz: .4 }); } for (let i = -2; i <= 2; i++) p.ball(i * .19, 5.82 + i * i * .05, -2.24, .09, '#c2405a', { seg: 6 });
  };

  async function steps(m, lv) {
    const B = C.blocks.park, bx = B.x, bz = B.z, W = C.W, H = C.player, M = plan(lv), L = M.L, L1 = lv === 1, at = { x: bx, z: bz + 9 }, VIEW = { x: 0, z: -4.4, y: 3.2, dist: 26, pitch: .42 }, FRONT = { x: 0, z: -.2, y: 1.7, dist: 18.5, pitch: .48 };
    const hold = () => { if (!H.frozen) C.freeze(true); }, free = () => { m.shot(null); while (H.frozen) C.freeze(false); };
    let on = false, san = false;                                                     // núi đang phồng: bé đi lên bậc nào thì cao theo bậc đó
    const high = (x, z) => { if (!on) return 0; x -= bx; z -= bz; if (san && Math.abs(x) < 3.8 && Math.abs(z - 11.1) < 3.9) return .36; if (z < -5.2) return 0; for (let r = 3; r >= 0; r--) if (Math.abs(x) < M.half[r] + .1 && z < ZS[r] + 1.2) return HS[r]; return 0; };
    let y1 = 0, y2 = 0; const lift = (t, dt) => {
      const k = 1 - Math.exp(-(dt || .03) * 11); y1 += (high(H.x, H.z) - y1) * k; y2 += (high(C.pal.x, C.pal.z) - y2) * k; if (y1 > .01 && C.hero.a) { C.hero.a.root.position.y += y1; if (H.held) H.held.position.y += y1; } if (y2 > .01 && C.pal.a) C.pal.a.root.position.y += y2;
      for (const h of W.taps || []) if (!h.nui) { h.nui = 1; const y = high(h.x, h.z); if (y > 1) { Object.defineProperty(h, 'r', { value: 0 }); h.h = y + .5; h.px = 75; } }   // ô nằm trên cao: chạm đúng chỗ mắt thấy
    }; W.ticks.add(lift); m.clean(() => W.ticks.delete(lift));

    // ---------- mở đầu: bơm quả núi
    const nui = m.prop(mountain(M), bx, 0, bz, { shadow: false }); nui.g.scale.set(.9, .03, .9);
    const px = bx + 8.6, pz = bz + 11, pb = m.prop(pumpBase, px, 0, pz, { sr: 1.4 }), pt = m.prop(pumpTop, px, 1.2, pz, { shadow: false });
    const de = m.prop(goat, bx - 6, 0, bz + 9.6, { s: .82, sr: .8 }), chuot = m.prop(mouse, bx - 9.4, 0, bz + 9.4, { s: 1.05, sr: .7 });
    await m.go({ x: px, z: pz + 1.6 }, { say: Q.pump, icon: '🎈', r: 1.7 }); hold(); H.yaw = PI; m.shot({ x: bx + 1, z: bz + 5, y: 3, yaw: 0, dist: 25, pitch: .36 });
    const cu = m.prop(cup, bx, .2, bz - 4.1, { s: 1.05, shadow: false }), nut = m.prop(p => { p.ball(0, 0, 0, .62, '#ff4a4a', { seg: 14 }); p.ball(-.18, .25, .5, .13, '#ffffff', { seg: 6 }); }, bx + 2.6, .2, bz - 3, { shadow: false }), CY = 8.35, NY = 5.6;
    let u0 = 0; for (const u1 of [.34, .68, 1]) { m.jump(); note(150 + u1 * 130, .4, 'sawtooth', .06, 260 + u1 * 160); const a = u0; await m.tween(560, u => { pt.g.position.y = 1.34 - Math.sin(u * PI) * .85; const v = a + (u1 - a) * u + Math.sin(u * PI) * .07; nui.g.scale.set(.9 + v * .1, .03 + v * .97, .9 + v * .1); cu.g.position.y = .14 + CY * v; nut.g.position.y = .14 + NY * v; }); u0 = u1; }
    quiet(m.tween(500, u => { for (const r of [pb, pt]) r.g.scale.setScalar(1.001 - u); }).then(() => { pb.g.visible = pt.g.visible = false; })); nui.g.scale.setScalar(1); cu.y0 = cu.g.position.y = CY + .14; nut.y0 = nut.g.position.y = NY + .14; G.sfx('star'); on = true;

    // biển số ở mặt bậc
    const bien = {}, plate = (n, txt = n, bg = '#fffaf0') => { if (bien[n]) bien[n].remove(); const a = L[n]; return bien[n] = m.prop(p => p.sign(0, 0, 0, String(txt), { w: M.w, h: 1, bg, frame: '#8a5a34' }), bx + a.x, a.h - 1.14, bz + a.z + 1.32, { shadow: false }); };
    range(1, M.top).forEach(n => plate(n)); const spot = n => [bx + L[n].x, L[n].h + .06, bz + L[n].z - .25];
    let cho = 1; const ngoi = n => { const [x, y, z] = spot(n); de.x = x; de.z = z; de.y0 = y + .14; de.g.position.set(x, y + .14, z); de.g.rotation.set(0, 0, 0); };
    const buoc = async (n, ms = 300) => { G.sfx('pop'); await de.move(...spot(n), ms, 1); }, di = async (n, o = {}) => { const s = Math.sign(n - cho), lui = s < 0; if (lui) de.g.rotation.z = .35; while (cho !== n) { cho += s; await buoc(cho, o.ms || (lui ? 220 : 300)); } de.g.rotation.z = 0; };
    const vao = async n => { cho = n; G.sfx('star'); await de.move(...spot(n), 700, 3); };

    // xúc xắc khổng lồ lăn vào
    let xx = null; const lan = async (...ns) => { if (xx) xx.remove(); const ds = ns.map(n => m.prop(die(n), bx - 17, 1, bz + 9.6, { sr: 1.2 })); xx = { remove: () => ds.forEach(q => q.remove()) }; G.sfx('tap'); await m.tween(1100, u => ds.forEach((q, i) => { q.g.position.set(bx - 17 + 6.6 * u, 1.14 + Math.abs(Math.sin(u * PI * 3)) * 1.7 * (1 - u), bz + 9.6 + i * 2.9); q.g.rotation.z = (1 - u) * PI * 3; q.g.rotation.x = (1 - u) * PI * 2; })); G.sfx('pop'); };
    const wrongAt = (x, a, to) => { const s = Math.sign(to - a); return x === a ? P.own : (x - a) * s < 0 ? (s > 0 ? P.up : P.down) : (x - to) * s < 0 ? P.near : P.far; };

    // CẮM CỜ: leo lên đúng ô rồi cắm cờ. q: { key, label, skill, ans, ask, explain(ô), brief, demo(): dẫn đường khi sai hai lần, after }
    const camCo = async q => {
      let pos = null; const co = m.prop(flag, bx, 0, bz, { shadow: false }); co.g.visible = false; const put = n => { pos = n; co.g.visible = !!n; if (n) co.g.position.set(bx + L[n].x - .72, L[n].h + .18, bz + L[n].z - .5); };
      await m.make({
        key: q.key, label: q.label, skill: q.skill, at, okAt: [9.4, 3], shot: VIEW,
        build: api => { range(1, M.top).forEach(n => api.pad(L[n].x, bz + L[n].z - at.z, '', () => { if (n === pos) return; put(n); m.jump(); }, { pad: false, r: L1 ? 1.3 : 1.12 })); },
        check: () => pos === q.ans || { n: pos }, reset: () => put(null), wrong: () => put(q.ans + (q.ans >= M.top ? -1 : 1)), solve: async fast => { if (!fast && q.demo) await q.demo(put); put(q.ans); G.sfx('pop'); },
        ask: q.ask, explain: r => q.explain(r.n), brief: r => (q.brief ? q.brief(r.n) : q.explain(r.n)), after: q.after,
      }); co.remove();
    };
    // leo theo xúc xắc hoặc trượt lùi từ ô a tới ô ans
    const dem = (tu, toi) => async put => { const s = Math.sign(toi - tu); for (let n = tu, k = 1; n !== toi; k++) { n += s; put(n); G.sfx('pop'); await m.say(N[k]); await m.nap(120); } };
    const thu = async (a, to) => { const s = Math.sign(to - a); if (Math.abs(to - a) < 2) return; await di(to - s, { ms: 240 }); await m.say(P.last); await m.nap(150); ngoi(a); cho = a; };
    const xuc = async (a, d, hai) => {                                  // xúc xắc: nhẩm a + d; hai: [x, y] thì đổ hai xúc xắc, phải gộp lại trước
      ngoi(a); cho = a; await camCo({ key: `len-${a}-${hai ? hai.join('-') : d}`, label: `Ô ${a} + ${hai ? hai.join(' + ') : d}`, skill: L1 ? 'so.tia' : 'toan.cong', ans: a + d, ask: async lai => { await Promise.all([m.say(S.at(a)), lai ? null : lan(...(hai || [d]))]); await m.say(hai ? [P.two, N[hai[0]], S.cong(hai[1]), Q.flag] : [S.die(d), Q.flag]); },
        explain: async n => { await m.say(wrongAt(n, a, a + d)); if (hai) await m.say([P.join2, N[d]]); await thu(a, a + d); }, brief: n => m.say(hai ? [wrongAt(n, a, a + d), S.add(...hai)] : wrongAt(n, a, a + d)), demo: dem(a, a + d), after: async () => { if (hai) await m.say(S.add(...hai)); await Promise.all([di(a + d), m.say(S.plus(a, d))]); } }); if (hai) { xx.remove(); xx = null; }
    };
    const truot = async (a, d) => {                                     // ô trơn: nhẩm a − d
      ngoi(a); cho = a; const bang = m.prop(p => { p.cyl(0, 0, 0, 1, .06, '#7fd6ff', { seg: 18, flat: 1 }); p.ball(-.3, .06, .3, .16, '#ffffff', { seg: 6, sy: .3, sz: 2 }); }, bx + L[a].x, L[a].h + .04, bz + L[a].z, { shadow: false });
      const lac = () => m.tween(700, u => { de.g.rotation.z = Math.sin(u * 28) * .3 * (1 - u); });
      await camCo({ key: `lui-${a}-${d}`, label: `Ô ${a} − ${d}`, skill: L1 ? 'so.tia' : 'toan.tru', ans: a - d, ask: async () => { await Promise.all([lac(), m.say(P.slip)]); await m.say([S.slide(d), Q.flag]); }, explain: async n => { await m.say(wrongAt(n, a, a - d)); await thu(a, a - d); }, brief: n => m.say(wrongAt(n, a, a - d)), demo: dem(a, a - d), after: async () => { await Promise.all([di(a - d), m.say(S.minus(a, d))]); } }); bang.remove();
    };
    const zig = async (a, u, d) => {                                    // leo rồi trượt: hai bước nhẩm
      ngoi(a); cho = a; const t = a + u, to = t - d; await camCo({ key: `zig-${a}-${u}-${d}`, label: `Ô ${a} + ${u} − ${d}`, skill: 'toan.nhamnhanh', ans: to, ask: async lai => { await Promise.all([m.say(S.at(a)), lai ? null : lan(u)]); await m.say([S.die(u), S.then(d)]); },
        explain: async n => { await m.say(n === t ? P.half : n === a ? P.own : n < to ? P.near : P.far); await di(t, { ms: 240 }); await m.nap(300); if (d > 1) { await di(to + 1); await m.say(P.last); } ngoi(a); cho = a; }, brief: n => m.say(n === t ? P.half : n < to ? P.near : P.far), demo: async put => { await dem(a, t)(put); await dem(t, to)(put); }, after: async () => { await Promise.all([di(t, { ms: 240 }), m.say(S.plus(a, u))]); await Promise.all([di(to), m.say(S.minus(t, d))]); } });
    };
    const bang2 = html => m.label(`<div class="CT-c item"><span>${html}</span></div>`, { x: bx - 10.6, y: 3.4, z: bz + 7.4 }, { far: 300, ref: 26, max: 1.1 }), hoi = '<b style="color:#e2403a">?</b>';
    // hỏi ngược: dê con vừa leo d bước tới đây, lúc đầu ở ô nào
    const goc = async (a, d) => {
      const t = a + d, lb = bang2(`${hoi} + ${d} = ${t}`); ngoi(t); cho = t;
      await camCo({ key: `goc-${t}-${d}`, label: `Mấy + ${d} = ${t}`, skill: 'toan.sothieu', ans: a, ask: [S.came(d), Q.from, Q.there], explain: async n => { if (n >= t) await m.say(P.up); else { ngoi(n); cho = n; await m.say(P.tryIt); await di(n + d); await m.say(n < a ? P.short : P.over); } ngoi(t); cho = t; }, brief: n => m.say([n < a ? P.short : P.over, S.plus(a, d)]), demo: dem(t, a),
        after: async () => { lb.el.innerHTML = `<div class="CT-c item">${a} + ${d} = ${t}</div>`; await di(a, { ms: 160 }); await Promise.all([di(t), m.say(S.plus(a, d))]); } }); lb.remove();
    };
    // số ở chính giữa: dê con và chuột nhỏ đứng hai đầu, cùng nhảy vào giữa
    const giua = async (a, b) => {
      const g = (a + b) / 2, lb = bang2(`${a} … ${hoi} … ${b}`), cu0 = [chuot.x, chuot.z], ngoiC = n => { const [x, y, z] = spot(n); chuot.x = x; chuot.z = z; chuot.y0 = y + .14; chuot.g.position.set(x, y + .14, z); }, ve = () => { ngoi(a); cho = a; ngoiC(b); }; if (xx) { xx.remove(); xx = null; } ve();
      const vaoGiua = async bot => { for (let k = 1; k <= g - a - bot; k++) { const cuoi = a + k === g, [x, y, z] = spot(b - k); await Promise.all([de.move(...(cuoi ? [bx + L[g].x - .5, L[g].h + .06, bz + L[g].z - .25] : spot(a + k)), 380, 1), chuot.move(x + (cuoi ? .55 : 0), y, z, 380, 1)]); G.sfx('pop'); await m.nap(180); } };
      await camCo({ key: `giua-${a}-${b}`, label: `Số chính giữa ${a} và ${b}`, skill: 'so.tia', ans: g, ask: [S.at(a), S.mouse(b), Q.giua], explain: async n => { await m.say([n < g ? Q.nearD : Q.nearC, P.meet]); await vaoGiua(1); await m.say(P.last); await m.nap(200); ve(); }, brief: n => m.say(n < g ? Q.nearD : Q.nearC), demo: async () => { await m.say(P.meet); await vaoGiua(1); await m.nap(300); ve(); },
        after: async () => { await vaoGiua(0); await m.say([P.midIs, N[g], P.midWhy]); } });
      lb.remove(); await chuot.move(cu0[0], 0, cu0[1], 700, 2); chuot.x = cu0[0]; chuot.z = cu0[1]; ngoi(g); cho = g;
    };
    // mây che biển số, chỉ còn 10 và 20
    const may = async n => {
      const ms = range(1, M.top).filter(k => k !== 10 && k !== 20).map(k => { const a = L[k], c = m.prop(cloud, bx + a.x, a.h - 1.1, bz + a.z + 1.75, { shadow: false }); c.g.scale.setScalar(.01); return c; }); hold(); m.shot({ x: bx, z: bz + 4.6, y: 3.2, yaw: 0, dist: 26, pitch: .42 }); await m.tween(700, u => ms.forEach(c => c.g.scale.setScalar(.01 + 1.05 * u)));
      await camCo({ key: 'may-' + n, label: `Tìm ô ${n} khi mây che biển số`, skill: 'so.tia', ans: n, ask: [Q.fog, Q.fog2, S.num(n)], explain: k => m.say([S.pick(k), k < n ? P.up : P.down]), demo: async put => { for (let k = n > 10 ? 10 : 1; k <= n; k++) { put(k); await m.say(N[k]); } },
        after: async () => { note(600, 1, 'sine', .08, 200); await Promise.all([m.tween(900, u => ms.forEach((c, i) => { c.g.position.x = c.x + (i % 2 ? 1 : -1) * u * 9; c.g.position.y = c.y0 + u * 6; c.g.scale.setScalar(1.06 - u); })), m.say(S.num(n))]); ms.forEach(c => c.remove()); await di(n, { ms: 170 }); } });
    };
    // một biển viết đổi chỗ hai chữ số
    const doi = async n => { plate(n, n % 10 + '1'); await camCo({ key: 'doi-' + n, label: `Tìm biển ${n} viết nhầm thành ${n % 10}1`, skill: 'so.vietso', ans: n, ask: [P.swap, Q.there], explain: k => m.say([S.num(k), P.good]), demo: async put => { for (let k = n - 2; k <= n; k++) { put(k); await m.say(N[k]); } },
      after: async () => { const b = plate(n, n, '#fff1a8'); await Promise.all([m.tween(700, u => { b.g.rotation.y = (1 - u) * PI * 2; }), m.say(S.gom(n))]); } }); };
    // số bí mật giữa hai manh mối
    const mat = async (a, b) => { const lb = bang2(`${a} &lt; ${hoi} &lt; ${b}`), n = a + 1; if (xx) { xx.remove(); xx = null; } await camCo({ key: `mat-${a}-${b}`, label: `Số lớn hơn ${a}, bé hơn ${b}`, skill: 'so.vietso', ans: n, ask: [S.big(a), S.small(b), Q.secret], explain: k => m.say([S.num(k), P.equal]), brief: () => m.say([S.big(a), S.small(b)]), after: async () => { await Promise.all([di(n), m.say(P.both)]); if (n === 15) await m.say(P.mid); } }); lb.remove(); };
    // hai biển quay ngược: đứng lên ô thì biển quay lại
    const lat = async () => {
      const nguoc = {}, list = any(FLIP, 2); const set = (n, v, ms) => { nguoc[n] = v; const g = bien[n].g; if (!ms) { g.scale.x = v ? -1 : 1; return; } const a = g.scale.x, b = v ? -1 : 1; return m.tween(ms, u => { g.scale.x = (a + (b - a) * u) || .01; }); }; list.forEach(n => set(n, true));
      await m.make({ key: 'nguoc-' + [...list].sort().join('-'), label: `Tìm biển ${list.join(' và ')} viết ngược`, skill: 'so.vietso', at, okAt: [9.4, 3], shot: { ...VIEW, z: -3.4, y: 2, dist: 23 },
        build: api => { range(2, 9).forEach(n => api.pad(L[n].x, bz + L[n].z - at.z, '', () => { m.jump(); if (n === 8) { const g = bien[8].g; quiet(m.tween(420, u => { g.scale.x = Math.cos(u * PI * 2) || .01; })); } else quiet(set(n, !nguoc[n], 420)); }, { pad: false, r: L1 ? 1.3 : 1.12 })); },
        check: () => { const k = range(2, 9).find(n => nguoc[n]); return !k || { n: k }; }, reset: () => range(2, 9).forEach(n => set(n, list.includes(n))), wrong: () => { set(list[0], false); }, solve: async fast => { for (const n of range(2, 9)) if (nguoc[n]) { await set(n, false, fast ? 0 : 700); G.sfx('pop'); } },
        ask: [P.find, Q.turn], explain: r => m.say(HOW[r.n] ? [S.num(r.n), P.flip, HOW[r.n]] : [S.num(r.n), P.flip]), brief: r => m.say([S.num(r.n), P.flip]), after: P.nice });
    };

    // VIẾT SỐ bằng bước chân: đi qua các chấm theo đúng chiều nét, sơn chảy theo sau
    const viet = async n => {
      plate(n, ' '); const K = .062, cx = bx, cz = bz + 11.1, ns = 'http://www.w3.org/2000/svg', path = D[n].map(d => { const e = document.createElementNS(ns, 'path'); e.setAttribute('d', d); return { e, l: e.getTotalLength() }; }), pt2 = (k, u) => { const q = path[k].e.getPointAtLength(path[k].l * u); return [(q.x - 50) * K, (q.y - 54) * K]; };
      const nodes = NODE[n], xy = nodes.map(([k, u]) => pt2(k, u)), bang = m.prop(p => { p.soft(0, 0, 0, 7.6, .16, 7.8, '#8a5a34', { b: .06 }); p.soft(0, .02, 0, 7.1, .18, 7.3, '#fffdf4', { b: .05 }); path.forEach((q, k) => { const c = Math.round(q.l / 4); for (let i = 0; i <= c; i++) { const [x, z] = pt2(k, i / c); p.disc(x, z, .52, '#dfe3f0', .23, { seg: 10 }); } }); }, cx, .12, cz, { sr: 3 }); san = true;
      let i = 0, son = [], ch = []; const paint = k => { if (!k || nodes[k][0] !== nodes[k - 1][0]) return son.push(m.prop(p => p.disc(...xy[k], .5, '#ff5f7a', .27, { seg: 14 }), cx, .12, cz, { shadow: false })); const [s, a] = nodes[k - 1], b = nodes[k][1], c = Math.max(4, Math.round(path[s].l * (b - a) / 3)); son.push(m.prop(p => { for (let j = 0; j <= c; j++) p.disc(...pt2(s, a + (b - a) * j / c), .5, '#ff5f7a', .27, { seg: 14 }); }, cx, .12, cz, { shadow: false })); };
      const step = k => { if (k !== i) return ch[k] && k > i ? ch[k].shake() : null; paint(k); i++; G.sfx('pop'); ch.forEach((c, j) => { if (j < i) c.pad.g.visible = false; }); };
      const nhay = t => { ch.forEach((c, j) => { c.pad.g.scale.setScalar(j === i ? 1.25 + Math.sin(t * 6) * .2 : .85); }); }; W.ticks.add(nhay); m.clean(() => W.ticks.delete(nhay)); const xoa = () => { son.splice(0).forEach(q => q.remove()); i = 0; ch.forEach(c => { c.pad.g.visible = true; }); };
      await m.make({ key: 'viet-' + n, label: `Viết số ${n}`, skill: 'so.vietso', at: { x: bx, z: bz + 10.4 }, okAt: [8.2, 1.8], shot: { x: 0, z: .4, y: .5, dist: 17.5, pitch: .98 },
        build: api => { xy.forEach(([x, z], k) => { ch.push(api.pad(cx + x - bx, cz + z - bz - 10.4, '', () => step(k), { pad: false, r: .95, build: p => { p.cyl(0, .4, 0, .42, .1, INK, { seg: 14, flat: 1 }); p.cyl(0, .42, 0, .33, .11, GOLD, { seg: 14, flat: 1 }); } })); }); },
        check: () => i >= nodes.length || { i }, reset: xoa, wrong: () => { xoa(); step(0); step(1); }, solve: async fast => { xoa(); for (let k = 0; k < nodes.length; k++) { step(k); if (!fast) await m.nap(420); } },
        ask: () => { C.pal.spot = { x: bx + 7.4, z: bz + 15 }; return m.say([P.write, S.num(n), Q.foot]); }, explain: () => m.say(HOW[n]), after: async () => { ch.forEach(c => { c.pad.g.visible = false; }); await m.say([S.num(n), P.nice]); } });
      W.ticks.delete(nhay); san = false; hold(); m.shot({ x: bx, z: bz + 5.5, y: 3, yaw: 0, dist: 25, pitch: .42 }); son.forEach(q => q.remove()); G.sfx('star'); const a = L[n]; await m.tween(800, u => { bang.g.position.set(cx + a.x * u, .14 + (a.h - .6) * u + Math.sin(u * PI) * 3, cz + (bz + a.z + 1.5 - cz) * u); bang.g.scale.setScalar(1 - .8 * u); bang.g.rotation.x = u * PI / 2; }); bang.remove(); plate(n, n, '#fff1a8'); free();
    };

    // GHÉP biển số liền sau (s = 1) hoặc liền trước (s = -1): đẩy khối chữ số vào hai ô của biển
    const ghep = async (n, s) => {
      const ok = n + s, k = ok - 10, ds = G.shuffle([1, k, ...any(range(2, 9).filter(x => x !== k && Math.abs(x - k) <= 2), 2)]), z0 = bz + 8.6; plate(ok, ' '); ngoi(n); cho = n; let v = [], ch = [];
      const khung = m.prop(p => { p.soft(0, 0, 0, 5.2, .4, 1.3, '#8a5a34', { b: .1 }); p.soft(0, .4, -.35, 5.4, 2.5, .3, '#3f7fd0', { b: .12 }); for (const s of [-1, 1]) { p.box(s * 1.2, .62, -.18, 2, 2, .08, '#dbe9ff'); p.box(s * 2.5, .1, -.3, .2, 2.7, .4, GOLD); } }, bx, 0, z0, { sr: 1.6 });
      const khoi = d => p => { p.soft(0, 0, 0, 1.75, 1.75, 1.1, ['#ff8f7d', '#ffd97a', '#8fe0a8', '#8fd3ff'][d % 4], { b: .16 }); p.sign(0, .16, .57, String(d), { w: 1.35, h: 1.4, bg: '#fffaf0', board: false }); };
      const dat = () => ch.forEach((c, j) => { const s = v.indexOf(j), g = c.pad.g; if (s < 0) g.position.set(c.x, .14, c.z); else g.position.set(bx + (s ? 1.2 : -1.2), .84, z0 + .45); }), chon = l => { v = l.map(d => ds.findIndex((x, j) => x === d)); dat(); };
      const nen = ds.map((_, j) => m.prop(p => p.cyl(0, 0, 0, 1.3, .1, '#ffffff', { seg: 18, flat: 1 }), bx + (j - 1.5) * 4, 0, bz + 11.6, { shadow: false }));
      await m.make({ key: `ghep-${s > 0 ? 'sau' : 'truoc'}-${n}`, label: `Ghép số liền ${s > 0 ? 'sau' : 'trước'} của ${n}`, skill: 'so.vietso', at, okAt: [8.4, 4], shot: { ...FRONT, z: .4 }, build: api => { ch = ds.map((d, j) => api.pad((j - 1.5) * 4, 2.6, '', () => { if (v.includes(j)) v = v.filter(x => x !== j); else if (v.length < 2) v.push(j); dat(); }, { pad: false, r: 1.45, build: khoi(d) })); },
        check: () => { const [a, b] = v.map(j => ds[j]); return a === 1 && b === k ? true : a === k && b === 1 ? 'rev' : 'gom'; }, reset: () => chon([]), wrong: () => chon([k, 1]), solve: async fast => { chon([1]); if (!fast) { G.sfx('pop'); await m.nap(600); } chon([1, k]); if (!fast) G.sfx('pop'); },
        ask: [s > 0 ? S.askS(n) : S.askT(n), P.join], explain: r => m.say(r === 'rev' ? P.rev : s > 0 ? P.after : P.before), brief: () => m.say(S.gom(ok)), after: async () => { await m.say(s > 0 ? S.whyS(n) : S.whyT(n)); } });
      khung.remove(); nen.forEach(q => q.remove()); plate(ok, ok, '#fff1a8'); G.sfx('star'); hold(); m.shot({ x: bx, z: bz + 4.6, y: 3.2, yaw: 0, dist: 26, pitch: .42 }); await m.nap(500); await di(ok); free();
    };

    // ---------- bi trốn trong hộp
    const drop = r => { if (r.g.parent) r.g.parent.remove(r.g); r.remove(); }, eqn = html => m.label(`<div class="CT-c item"><span>${html}</span></div>`, { x: bx, y: 3.7, z: bz + 7.6 }, { far: 300, ref: 22, max: 1.15 }), q0 = '<b style="color:#e2403a">?</b>';
    const pm = (api, more, less) => { api.pad(2.6, 4, '➕', more, { color: '#ffb98a', y: 1.1 }); api.pad(-2.6, 4, '➖', less, { color: '#8fd3ff', y: 1.1 }); };
    const thang = async n => {                                          // làm đúng thì Chuột nhỏ dựng thang cho Dê Con
      hold(); m.shot({ x: bx, z: bz + 4.6, y: 3.2, yaw: 0, dist: 26, pitch: .42 }); const a = L[n], h0 = a.r ? HS[a.r - 1] : 0, th = m.prop(ladder(a.h - h0 + .9), bx + a.x + .9, h0 + 5, bz + a.z + 1.75, { shadow: false }); th.g.rotation.x = -.12; await Promise.all([th.move(bx + a.x + .9, h0, bz + a.z + 1.75, 600), m.say(P.climb, '🐹')]); await vao(n); th.remove(); free();
    };
    const hop = async ([a, b], rut) => {
      const t = a + b, BX = bx + 4.6, BZ = bz + 8.7;
      const cho1 = i => [bx - 7.4 + (i % 5) * 1.12, .2, bz + 8 + Math.floor(i / 5) * 1.15], cho2 = i => [BX - 1.32 + (i % 4) * .88, .28 + (i > 7 ? .8 : 0), BZ + (Math.floor(i / 4) % 2 ? .48 : -.42)];
      const khay = m.prop(p => { p.soft(-5.15, 0, 8.55, 6.3, .2, 2.8, '#ffdf9a', { b: .08 }); if (L1) for (let i = 0; i < t; i++) { const q = cho1(i); p.disc(q[0] - bx, q[2] - bz, .4, '#c99a52', .24, { seg: 14 }); } }, bx, 0, bz, { shadow: false }), hopp = m.prop(crate, BX, 0, BZ, { sr: 1.8 }), nap = m.prop(lid, BX, 1.35, BZ, { shadow: false }), lb = eqn(rut ? `${t} − ${q0} = ${a}` : `${a} + ${q0} = ${t}`);
      chuot.g.position.set(bx + 8.4, .14, bz + 8.9); chuot.x = bx + 8.4; chuot.z = bz + 8.9; let n = 0, bi = [], mo = !rut; const ngoai = rut ? [] : range(0, a - 1).map(i => m.prop(marble(BLUE), ...cho1(i), { shadow: false })), conlai = [];
      const nx = v => { mo = v; quiet(nap.move(v ? BX : BX, v ? .1 : 1.35, v ? BZ - 1.75 : BZ, 300, v ? .5 : 0)); nap.g.rotation.x = v ? -1.25 : 0; }; nx(mo);
      const set = (k, bay) => { k = Math.max(0, Math.min(rut ? t - 1 : 8, k)); while (n < k) { const i = n++, r = m.prop(marble(ORANGE), ...(bay ? rut ? [BX, 1.6, BZ] : [H.x, 2.6, H.z] : rut ? cho1(i) : cho2(i)), { shadow: false }); bi.push(r); if (bay) quiet(r.move(...(rut ? cho1(i) : cho2(i)), 420, 1.5)); } while (n > k) { n--; bi.pop().remove(); } };
      const proof = async () => { if (rut) { nx(true); G.sfx('pop'); range(0, t - n - 1).forEach(i => conlai.push(m.prop(marble(BLUE), ...cho2(i), { shadow: false }))); await m.nap(700); } else { await Promise.all(bi.map((r, i) => r.move(...cho1(a + i), 500 + i * 70, 1.8))); G.sfx('pop'); } };
      const wipe = () => { conlai.splice(0).forEach(r => r.remove()); set(0); if (rut) nx(false); };
      await m.make({ key: `${rut ? 'rut' : 'tha'}-${a}-${t}`, label: rut ? `Lấy bớt: ${t} − ? = ${a}` : `Thả bi: ${a} + ? = ${t}`, skill: 'toan.sothieu', at, okAt: [8.4, 4], shot: FRONT, build: api => pm(api, () => set(n + 1, true), () => set(n - 1, true)),
        check: () => n === b || { n }, reset: wipe, wrong: () => set(b === 1 ? 2 : b - 1), solve: async fast => { wipe(); for (let i = 1; i <= b; i++) { set(i, !fast); if (!fast) await m.nap(500); } },
        ask: () => { C.pal.spot = { x: bx + 5.6, z: bz + 15.2 }; return m.say(rut ? [S.all(t), S.keep(a), P.out] : [S.all(t), S.outside(a), P.add]); }, explain: async r => { await proof(); await m.say(rut ? (r.n < b ? P.left : P.taken) : r.n < b ? P.less : P.more); }, brief: async r => { await proof(); await m.say([rut ? (r.n < b ? P.left : P.taken) : r.n < b ? P.less : P.more, S.add(a, b)]); },
        after: async () => { lb.el.innerHTML = `<div class="CT-c item">${rut ? `${t} − ${b} = ${a}` : `${a} + ${b} = ${t}`}</div>`; await proof(); await m.say([rut ? S.sub(t, b) : S.add(a, b), P.why]); } });
      [khay, hopp, nap, lb, ...bi, ...ngoai, ...conlai].forEach(r => r.remove());
    };
    // bập bênh: hai bên phải bằng nhau. Cọc đỏ giữ ván, vào ✔ thì rút cọc
    const can = async ([a, b, p0, q]) => {
      const Z = bz + 8.6, tru = m.prop(p => { p.cone(0, 0, 0, .95, 1.25, '#8453cf', { seg: 10 }); }, bx, 0, Z), van = m.prop(p => { p.soft(0, 0, 0, 13.6, .26, 2.7, '#ffcf6b', { b: .1 }); p.box(0, .24, 0, .3, .5, 2.7, '#8453cf'); for (const s of [-1, 1]) p.box(s * 6.7, .2, 0, .2, .32, 2.7, '#ff7a6b'); }, bx, 1.15, Z, { shadow: false }), coc = [-1, 1].map(s => m.prop(p => p.cyl(0, 0, 0, .26, 1.1, '#ff4a4a', { seg: 9 }), bx + s * 5.4, 0, Z + .8, { shadow: false })), lb = eqn(`${a} + ${b} = ${p0} + ${q0}`);
      const loc = (s, i) => [s * (1.25 + (i % 5) * 1.05), .26, i < 5 ? .55 : -.6], len = (c, s, i) => { const r = m.prop(marble(c), 0, 0, 0, { shadow: false }); van.g.add(r.g); r.g.position.set(...loc(s, i)); return r; }; const co = [...range(0, a + b - 1).map(i => len(i < a ? BLUE : ORANGE, -1, i)), ...range(0, p0 - 1).map(i => len(BLUE, 1, i))]; let n = 0, bi = [];
      const set = k => { k = Math.max(0, Math.min(10 - p0, k)); while (n < k) { bi.push(len(ORANGE, 1, p0 + n)); n++; } while (n > k) { n--; drop(bi.pop()); } }, nghieng = async () => { coc.forEach(c => { c.g.visible = false; }); const d = Math.max(-.15, Math.min(.15, (a + b - p0 - n) * .06)); G.sfx('pop'); await m.tween(900, u => { van.g.rotation.z = d * u + (d ? 0 : Math.sin(u * PI * 3) * .05 * (1 - u)); }); }, wipe = () => { set(0); van.g.rotation.z = 0; coc.forEach(c => { c.g.visible = true; }); };
      chuot.g.position.set(bx + 9, .14, bz + 8.7); chuot.x = bx + 9; chuot.z = bz + 8.7;
      await m.make({ key: `can-${a}-${b}-${p0}`, label: `${a} + ${b} = ${p0} + ?`, skill: 'toan.sothieu', at, okAt: [8.4, 4], shot: FRONT, build: api => pm(api, () => set(n + 1), () => set(n - 1)), check: () => n === q || { n }, reset: wipe, wrong: () => set(q - 1), solve: async fast => { wipe(); for (let i = 1; i <= q; i++) { set(i); if (!fast) { G.sfx('pop'); await m.nap(450); } } },
        ask: () => { C.pal.spot = { x: bx + 5.6, z: bz + 15.2 }; return m.say([S.pair(a, b), S.other(p0), P.even]); }, explain: async r => { await nghieng(); await m.say(r.n < q ? P.less : P.more); }, brief: async r => { await nghieng(); await m.say([r.n < q ? P.less : P.more, S.add(a, b)]); }, after: async () => { lb.el.innerHTML = `<div class="CT-c item">${a} + ${b} = ${p0} + ${q}</div>`; await nghieng(); await m.say([S.add(a, b), S.add(p0, q), P.evenOk]); } });
      [...co, ...bi].forEach(drop); [tru, van, lb, ...coc].forEach(r => r.remove());
    };
    // cần xúc xắc nào để tới đỉnh
    const canXuc = async a => {
      const s = M.top - a; ngoi(a); cho = a; if (xx) { xx.remove(); xx = null; } const sai = any([s - 2, s - 1, s + 1, s + 2].filter(x => x > 0 && x < 7), 2);
      await m.choose({ key: `can-${a}-${M.top}`, label: `${a} + mấy = ${M.top}`, skill: 'toan.nhamnhanh', at: { x: bx, z: bz + 12.1 }, gap: 5.6, shot: { x: bx, z: bz + 5.6, y: 3, dist: 26.5, pitch: .44 }, options: [s, ...sai].map(x => ({ ok: x === s, x, build: p => p.at(0, 1, -1.35, 0, die(x), .9) })), ask: [S.at(a), P.top, P.need],
        explain: async o => { await di(Math.min(M.top, a + o.x), { ms: 220 }); await m.say(o.x < s ? P.short : P.over); ngoi(a); cho = a; }, brief: o => m.say([o.x < s ? P.short : P.over, S.plus(a, s)]), after: async () => { await Promise.all([di(M.top), m.say(S.plus(a, s))]); } });
    };

    // ---------- các chặng
    chuot.g.position.set(bx - 11, .14, bz + 6.4); chuot.x = bx - 11; chuot.z = bz + 6.4; free();
    if (L1) { const d = one([2, 3]), b = one([1, 2]); await xuc(1, d); await viet(one(WRITE.filter(n => n !== 1 + d))); await hop(one(EASY)); await thang(8); await truot(8, b); await xuc(8 - b, 2 + b); }
    else if (lv === 2) { const p = rnd(2, 4), a = rnd(8 - p, 6), b = one([2, 3]), [t, s] = one(LIEN); await xuc(p, a, Math.random() < .5 && one(HAI[a])); await lat(); await truot(p + a, b); await hop(one(MID), Math.random() < .5); await thang(t); await ghep(t, s); await canXuc(t + s); }
    else { const p = rnd(2, 4), u = one([5, 6]), d = one([2, 3]), n = one([11, 12, 13]), s = one([14, 15]), [x, y] = one(GIUA), mid = Math.random() < .5; await (Math.random() < .5 ? zig(p, u, d) : goc(...one(GOC))); await may(n); await can(one(CAN)); await thang(14); await doi(one([12, 13, 16, 17, 18].filter(x => x !== cho))); await (mid ? giua(x, y) : mat(s, s + 2)); await canXuc(mid ? (x + y) / 2 : s + 1); }

    // ---------- lên đỉnh, rồi phụt!
    hold(); if (xx) xx.remove(); C.pal.spot = { x: bx - 4, z: bz + 9 }; m.shot({ x: bx, z: bz + 1, y: 5, yaw: 0, dist: 17, pitch: .24 }); const nh = [bx + 3.6, HS[3], bz - 1.2]; if (L1) nh[0] = bx + 2.1; quiet(de.move(bx - 1.9, HS[3] + .06, bz - 1.6, 500, .8));
    await Promise.all([m.walk(bx, bz - .9), chuot.move(bx + 5.5, 2.5, bz + 2, 900, 2).then(() => chuot.move(nh[0], nh[1], nh[2] + .1, 600, 1.6)), m.say(P.peak)]); H.yaw = 0; quiet(m.play('cheer', 1200));
    await Promise.all([m.say(Q.big, '🐹'), nut.move(nh[0], HS[3] + 2.9, nh[2], 900, .6)]); const noi = quiet(m.say(Q.wait)); await m.tween(1500, u => { const w = 1 + Math.sin(u * 40) * .025 * u; nui.g.scale.set(w, 2 - w, w); }); await noi;
    on = false; G.sfx('win'); note(420, 2.6, 'sawtooth', .1, 70); Object.values(bien).forEach(b => b.remove()); const rot = [[de, bx - 4, bz + 6], [chuot, bx + 4, bz + 6]].map(([r, x, z]) => quiet(r.move(x, 0, z, 900, 2.5))); quiet(cu.move(bx + 1.6, 0, bz + 5, 1000, 2)); nut.remove(); H.anim = 'cheer'; m.shot({ x: bx, z: bz + 4, y: 5, yaw: 0, dist: 28, pitch: .3 });
    const keu = quiet(m.say(Q.gone)); await m.tween(2600, u => { const s = 1 - u * .82, a = u * PI * 5; nui.g.scale.set(s, s * (1 + Math.sin(u * 60) * .12), s); nui.g.position.set(bx + Math.sin(a) * 8 * u * (1.3 - u), .14 + Math.sin(u * PI * .8) * 11, bz + Math.cos(a) * 3 * u + u * u * 14); nui.g.rotation.set(Math.sin(a) * .4, a, Math.cos(a) * .5); }); nui.g.visible = false; await Promise.all(rot); await keu; H.anim = 'idle'; C.pal.spot = null; free();

    const I = C.blocks.icecream, ix = I.x, iz = I.z + 7; [pb, pt].forEach(r => r.remove()); [[de, ix - 2.6, iz], [chuot, ix + 3, iz + .2]].forEach(([r, x, z]) => { r.g.position.set(x, .14, z); r.x = x; r.z = z; r.y0 = .14; }); de.g.rotation.y = 1.1; chuot.g.rotation.y = -.5;
    const oc = m.prop(p => { p.cyl(0, .1, 0, .16, 2, '#e2a457', { r2: 1, seg: 14 }); for (let i = 0; i < 3; i++) p.cyl(0, .7 + i * .5, 0, .48 + i * .22, .07, '#c98a42', { seg: 14 }); p.cyl(0, 0, 0, .7, .2, '#ff9ec4', { seg: 14 }); }, ix, 0, iz); nui.g.visible = true; nui.g.rotation.set(0, 0, 0); nui.g.scale.setScalar(.13); nui.g.position.set(ix, 2.1, iz); cu.g.visible = false;
    await m.go({ x: ix, z: iz + 4 }, { icon: '⛰️', r: 2.4 }); hold(); C.pal.spot = { x: ix + 4.4, z: iz + 3.4 }; await m.walk(ix + 1.4, iz + 3.2); H.yaw = -2.6; m.shot({ x: ix, z: iz + .6, y: 1.9, yaw: 0, dist: 9.5, pitch: .22 });
    await Promise.all([m.say(Q.small), m.tween(1500, u => { nui.g.rotation.z = Math.sin(u * 18) * .12 * (1 - u); })]); await Promise.all([m.say(Q.cream), m.tween(1800, u => { const k = Math.abs(Math.sin(u * PI * 3)); de.g.position.x = de.x + k * .55; de.g.rotation.z = -k * .2; })]); de.g.rotation.z = 0; de.g.rotation.y = 0;
    // phần thưởng: mũ núi và chiếc cúp
    nui.g.visible = false; oc.remove(); m.carry({ build: p => p.at(0, -.28, .12, 0, mountain(M), .1) }); cu.g.visible = true; cu.g.position.set(ix - .4, 5, iz + 1.4); cu.x = ix - .4; cu.z = iz + 1.4; cu.y0 = 5; H.yaw = 0; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); quiet(m.play('cheer', 2600)); await cu.move(ix - .4, 0, iz + 1.4, 800); await m.nap(700);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(P), ...Object.values(Q), ...Object.values(HOW), ...N.slice(1, 21)];
    for (const n of [1, 2, 3, 4, 6, 7, 11, 12, 13, 14, 15, 16, 17]) o.push(S.at(n)); for (const [, b] of GIUA) o.push(S.mouse(b)); for (const [a, d] of GOC) o.push(S.came(d), S.plus(a, d)); for (const l of Object.values(HAI)) for (const [a, b] of l) o.push(S.add(a, b), S.cong(b)); for (const n of range(1, 6)) o.push(S.die(n)); for (const n of [1, 2, 3]) o.push(S.slide(n)); o.push(S.then(2), S.then(3)); for (const n of range(1, 20)) o.push(S.num(n), S.pick(n)); for (const n of range(12, 18)) o.push(S.gom(n));
    for (const d of [2, 3]) o.push(S.plus(1, d)); for (const b of [1, 2]) o.push(S.minus(8, b), S.plus(8 - b, 2 + b)); for (const p of [2, 3, 4]) for (const a of [3, 4, 5, 6]) { o.push(S.plus(p, a)); for (const b of [2, 3]) o.push(S.minus(p + a, b)); }
    for (const n of [14, 15, 16, 17]) o.push(S.plus(n, 20 - n)); for (const [n, s] of LIEN) o.push(...(s > 0 ? [S.askS(n), S.whyS(n)] : [S.askT(n), S.whyT(n)])); for (const n of [14, 15]) o.push(S.big(n), S.small(n + 2));
    for (const [a, b] of [...EASY, ...MID]) o.push(S.add(a, b), S.all(a + b), S.outside(a)); for (const [a, b] of MID) o.push(S.sub(a + b, b), S.keep(a)); for (const [a, b, c] of CAN) o.push(S.pair(a, b), S.other(c)); return [...new Set(o)];
  };

  C.mission({ id: 'g_tiaso', kid: 'bum', area: 'so', skill: 'so.tia', thay: ['q_tiaso', 'q_vietso', 'q_coleonui', 'q_sothieu'], title: 'Quả núi bơm hơi', icon: '⛰️', giver: 'npark', levels: 3, total: [5, 6, 6], story, end: P.end, steps, lines });
})();

