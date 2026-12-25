// Nhiệm vụ "Người đẩy bút chì khổng lồ" (thay trò viettu): sân nhà bà là trang vở có dòng kẻ thật, tranh trong vở ngủ quên hết.
// Bé đẩy bút chì đi trên từng nét (đúng chỗ đặt bút, đúng thứ tự, dấu sau cùng), viết xong thì người, con vật trong từ thức dậy đi ra.
// Bút chì ngủ gật lăn tới Trường Vui, vừa ngủ vừa viết sai lung tung: bé sửa từ sai dòng, sai dấu, rồi vác bút chì về viết từ cuối.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);
  const RED = '#ff5f7a', BLUE = '#2f5fd0', GREEN = '#3ddc68', SUN = '#ffd23f', RB = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#a57bf0'];

  G.learn.SKILLS['tv.viettu'] = 'Viết từ ngắn: đúng nét, đúng dòng, đúng dấu';

  // ---------- khung chữ của trò cũ: một ô li cao 20, dòng đỏ (chân chữ) y = 104, chữ thấp tới 64, chữ cao tới 4, đuôi chữ tới 164. x: [mép vào, mép ra] để nối chữ
  const OV = 'M58 71C46 56 26 64 26 84C26 110 62 110 62 84C62 78 61 74 58 71', MOC = 'M62 64V94Q62 104 70 104Q78 102 82 92', TAIL = 'M62 64V142Q62 164 47 164Q32 162 35 146Q42 126 82 92';
  const L = {
    a: { x: [26, 82], d: [OV, MOC] }, o: { x: [26, 72], d: ['M54 66C40 60 26 68 26 84C26 110 62 110 62 84C62 74 59 69 54 66'] }, c: { x: [31, 74], d: ['M66 73Q56 60 43 65Q30 71 31 86Q34 104 52 104Q64 103 74 92'] },
    d: { x: [26, 82], d: [OV, 'M62 24V94Q62 104 70 104Q78 102 82 92'] }, e: { x: [28, 78], d: ['M28 92Q48 90 60 77Q67 64 54 63Q36 64 35 86Q36 104 54 104Q68 103 78 92'] },
    m: { x: [12, 92], d: ['M12 74Q23 58 29 72V104', 'M29 80Q45 56 51 72V104', 'M51 80Q67 56 73 72V94Q75 104 82 103Q88 101 92 92'] },
    b: { x: [18, 74], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V88Q31 104 46 104Q63 102 63 82Q63 68 56 66Q60 76 74 72'] },
    h: { x: [18, 78], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V104', 'M30 82Q46 56 55 71V94Q57 104 65 103Q73 101 78 92'] },
    l: { x: [18, 62], d: ['M18 84Q48 64 48 26Q48 4 40 4Q30 6 30 38V90Q31 104 43 104Q55 103 62 92'] },
    g: { x: [26, 82], d: [OV, TAIL] }, y: { x: [18, 82], d: ['M18 78L30 64V90Q32 104 44 104Q58 102 62 86', TAIL] },
  };
  const NAME = { b: 'bờ', c: 'cờ', d: 'dờ', g: 'gờ', h: 'hờ', l: 'lờ', m: 'mờ', y: 'i dài' }, nm = k => NAME[k] || k;
  const KIND = { b: 'cao', h: 'cao', l: 'cao', d: 'cao', g: 'duoi', y: 'duoi' }, kind = k => KIND[k] || 'thap';
  const M = { mu: 'M-12 56L0 43L12 56', huyen: 'M-10 36L6 48', sac: 'M9 35L-5 48', nang: 'M0 117v.1', hoi: 'M8 25Q12 16 19 19Q26 24 20 31Q16 34 16 40' }, MID = { a: 46, o: 44, e: 52 };
  // từ: [chữ, dấu theo thứ tự viết]
  const W = { 'ba': ['ba', []], 'mẹ': ['me', ['nang']], 'cá': ['ca', ['sac']], 'bà': ['ba', ['huyen']], 'bé': ['be', ['sac']], 'bò': ['bo', ['huyen']], 'cô': ['co', ['mu']], 'lá': ['la', ['sac']], 'hổ': ['ho', ['mu', 'hoi']], 'dê': ['de', ['mu']], 'gà': ['ga', ['huyen']] };
  const ALL = Object.keys(W), slug = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16));
  // nét svg -> dãy điểm theo chiều viết, cách nhau khoảng 4
  const seen = {}, pts = d => seen[d] || (seen[d] = (() => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const n = e.getTotalLength(), k = Math.max(1, Math.round(n / 4)); return (n < 1 ? [0] : range(k + 1)).map(i => { const a = e.getPointAtLength(n * i / k); return [a.x, a.y]; }); })());
  const shift = (a, dx) => a.map(([x, y]) => [x + dx, y]);
  // các phần của từ theo thứ tự viết: [{ k, d: [nét] }], rộng w. on: chữ thứ mấy mang dấu (mặc định chữ cuối)
  function parts([ls, ms], on) {
    const P = []; let x = 16, at = 0; const n = on == null ? ls.length - 1 : on;
    [...ls].forEach((k, i) => { const dx = x - L[k].x[0]; P.push({ k, d: L[k].d.map(d => shift(pts(d), dx)) }); if (i === n) at = dx + (MID[k] || (k === 'c' ? 50 : 52)); x = dx + L[k].x[1]; });
    ms.forEach(k => P.push({ k, mark: 1, d: [shift(pts(M[k]), at)] })); return { P, w: x + 16 };
  }

  // ---------- câu nói (phần lớn lấy nguyên văn của trò cũ)
  const FEAT = Object.fromEntries(Object.keys(L).map(k => [k, `Chữ ${nm(k)} ${{ cao: 'cao, vươn lên trên', thap: 'thấp, thân tròn nhỏ', duoi: 'có đuôi xuống dưới dòng đỏ' }[kind(k)]}.`])); FEAT.m = 'Chữ mờ thấp, có ba nét móc.';
  // chỗ đặt bút: chấm đúng trước, rồi hai chấm sai
  const PEN = {
    b: { p: [[18, 84], [40, 4], [46, 104]], t: 'Chữ bờ bắt đầu ở bên trái, rồi vòng lên.' }, h: { p: [[18, 84], [40, 4], [78, 92]], t: 'Chữ hờ bắt đầu ở bên trái, rồi vòng lên.' }, l: { p: [[18, 84], [40, 4], [62, 92]], t: 'Chữ lờ bắt đầu ở bên trái, rồi vòng lên.' },
    a: { p: [[58, 68], [26, 90], [82, 96]], t: 'Chữ a bắt đầu ở phía trên, vòng sang trái.' }, c: { p: [[66, 71], [30, 86], [66, 104]], t: 'Chữ cờ bắt đầu ở phía trên, vòng sang trái.' }, m: { p: [[12, 74], [51, 74], [92, 94]], t: 'Chữ mờ bắt đầu ở bên trái.' },
  };
  const HINT = { e: 'Chữ e bắt đầu ở bên trái.', tren: 'Con viết từ phía trên, bên trái trước.', doc: 'Nét thẳng đi từ trên xuống dưới.', huyen: 'Dấu huyền đi từ trái, xuống bên phải.', mu: 'Cái mũ đi từ trái, lên đỉnh, rồi sang phải.' };
  const hint = (k, i) => (k === 'm' && i ? HINT.tren : i ? HINT.doc : PEN[k] ? PEN[k].t : HINT[k] || HINT.doc);
  const P = {
    dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', blind: 'Con tự nhớ chữ và viết từ chấm xanh nhé.', show: 'Nét mờ hiện ra giúp con rồi đây.', start: 'Nét này bắt đầu từ chấm xanh.', last: 'Mình viết chữ trước, thêm dấu sau cùng.', alive: 'Tranh thức dậy rồi!',
    hi: 'Chữ này cao, thấp, hay có đuôi?', hi2: 'Chữ này cao hay thấp?', pen: 'Viết chữ này, con đặt bút ở chấm nào?', penNo: 'Chấm này không phải chỗ bắt đầu.', order: 'Khi viết từ này, con viết gì trước?', next: 'Chữ viết từ trái sang phải.',
    stand: 'Từ nào đứng đúng trên dòng đỏ?', float: 'Từ này bay lên khỏi dòng đỏ rồi.', sink: 'Từ này chìm xuống dưới dòng đỏ rồi.', feet: 'Chân chữ chạm đúng dòng đỏ.', belly: 'Chữ bờ có bụng ở bên phải.', flip: 'Chữ này quay mặt nhầm bên rồi.', dbel: 'Đây là chữ dờ, bụng ở bên trái.',
    line: 'Con tìm hai từ viết sai dòng nhé.', fine: 'Từ này viết đúng rồi.', back: 'Đứng đúng dòng rồi!', mark: 'Con tìm hai từ đặt dấu sai chỗ nhé.', vow: 'Dấu phải đi cùng chữ a, o hoặc e.', under: 'Chỉ dấu nặng nằm ở dưới chữ.', markOk: 'Dấu về đúng chỗ rồi!',
    shade: 'Bóng này là của từ nào?', shade2: 'Con nhìn chữ đầu: cao, thấp, hay có đuôi?', putOk: 'Ba chữ đứng đúng dòng rồi!', nice: 'Con viết đẹp lắm!', end: 'Tranh trong vở thức dậy hết rồi! Bút chì cảm ơn con!', duoi: 'Con đuổi theo nhanh nhé!',
    // câu mới
    goi: 'Bút chì cũng ngủ mất rồi. Con tới gọi nhé.', day: 'Bút chì dậy rồi! Con đẩy bút chì đi viết nhé.', lan: 'Oáp! Bút chì ngủ gật, lăn mất rồi!', sai: 'Bút chì vừa ngủ vừa viết, sai lung tung rồi!', vac: 'Con vác bút chì về nhà nhé.',
    theo: 'Con đi theo bút chì nhé.', bong: 'Con mang cái bóng tới đúng từ nhé.', put: 'Con bước vào ô để đẩy chữ về đúng dòng.', cau: 'Bút chì vẽ cầu vồng tặng con kìa!',
  };
  const wr = w => `Con viết từ ${w} nhé.`, is = w => `Đây là từ ${w}.`, right = w => `Từ ${w} nào viết đúng?`, BW = ['ba', 'bà', 'bé', 'bò'], GOALS = ['Con viết từ để gọi tranh dậy nhé.', 'Mình viết chữ trước, thêm dấu sau nhé.', 'Thử thách đây! Con tự nhớ và viết từ nhé.'];
  const HI = { 'ba': 'Oáp! Ba ngủ quên mất, cảm ơn con!', 'mẹ': 'Mẹ dậy rồi đây. Con giỏi quá!', 'cá': 'Bõm! Ơ, nước của tớ đâu rồi?', 'bà': 'Bà chỉ chợp mắt một tí thôi mà!', 'bé': 'Oa oa! Bé muốn chơi cơ!', 'bò': 'Ụm bò! Tới giờ ăn cỏ chưa?', 'cô': 'Ôi, cô ngủ quên cả giờ học rồi!', 'lá': 'Vù vù! Gió đưa tớ bay nào!', 'hổ': 'Gừm! Ai gọi hổ dậy đấy?', 'dê': 'Be be! Râu tớ còn ngái ngủ!', 'gà': 'Ò ó o! Ơ, tớ dậy muộn nhất à?' };

  // ---------- hình khối
  const geo = {}, circ = () => geo.c || (geo.c = new window.THREE.CircleGeometry(1, 14).rotateX(-PI / 2)), CN = 42;
  const chev = () => geo.v || (geo.v = (() => { const t = window.THREE, s = new t.Shape([[-.55, -.4], [0, .1], [.55, -.4], [.55, 0], [0, .55], [-.55, 0]].map(a => new t.Vector2(...a))); return new t.ShapeGeometry(s).rotateX(-PI / 2).rotateY(PI); })());
  // ống tròn chạy theo dãy điểm 3D
  const tube = (p, a, r, c, sg = 6) => {
    if (a.length < 2) { p.ball(...a[0], r * 1.6, c, { seg: 8, flat: 1 }); return; }
    const t = window.THREE, g = new t.TubeGeometry(new t.CatmullRomCurve3(a.map(v => new t.Vector3(...v))), a.length, r, sg); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); for (const e of [a[0], a[a.length - 1]]) p.ball(...e, r, c, { seg: 6, flat: 1 });
  };
  const LINE = y => (y === 104 ? [RED, .13] : y === 64 ? ['#6fa9e6', .07] : ['#bcd8f2', .05]);
  // bảng kẻ ô li đứng: khung chữ rộng w, từ y = a (trên) tới b (dưới), cỡ k, chân bảng cao y0, lùi sau z. Trả hàm đổi (x, y) của khung chữ ra toạ độ 3D
  const board = (p, w, a, b, k, y0, z, o = {}) => {
    const wd = w * k, h = (b - a) * k; if (y0 > .3) for (const s of [-1, 1]) p.box(s * wd * .36, 0, z - .16, .2, y0 + .1, .2, '#a8653a');
    p.box(0, y0 - .12, z - .16, wd + .26, h + .24, .14, o.frame || '#7a5236'); p.box(0, y0, z - .1, wd, h, .14, '#fffdf4', { flat: 1 });
    for (const y of [4, 24, 44, 64, 84, 104, 124, 144, 164]) if (y > a && y < b) { const [c, t] = LINE(y); p.box(0, y0 + (b - y) * k - t / 2, z + .03, wd, t, y === 104 ? .1 : .04, c, { flat: 1 }); }
    return (x, y) => [(x - w / 2) * k, y0 + (b - y) * k, z + .14];
  };
  const drawn = (p, ds, f, r, c, halo) => ds.forEach(d => { const a = d.map(q => f(...q)); if (halo && a.length < 2) a[0][2] -= .45; tube(p, a, r, c); });     // viền của dấu nặng lùi sâu hơn, để không trùm mất dấu
  // một từ trên bảng. o: { dy (lệch dòng), on, up (đổi dấu trên dưới), flip (lật chữ đầu), ls (thay chữ), a, b, y0, z, col, pan: false = chỉ chữ, n: chỉ n phần đầu, ghost }
  const word = (w, k, o = {}) => p => {
    const { P: ps, w: wd } = parts(o.ls ? [o.ls, W[w][1]] : W[w], o.on), a = o.a == null ? -24 : o.a, b = o.b || 148, y0 = o.y0 == null ? .8 : o.y0, z = o.z == null ? -1.9 : o.z, map = (x, y) => [(x - wd / 2) * k, y0 + (b - y) * k, z + .14]; if (o.pan !== false) board(p, wd, a, b, k, y0, z, o);
    ps.forEach((q, i) => { let ds = q.d; if (o.flip && !i) { const xs = L[q.k].x, m = 32 + xs[1] - xs[0]; ds = ds.map(d => d.map(([x, y]) => [m - x, y])); } if (o.up && q.mark) ds = ds.map(d => d.map(([x, y]) => [x, y + (q.k === 'nang' ? -72 : 74)])); ds = ds.map(d => d.map(([x, y]) => [x, y + (o.dy || 0)])); if (o.halo) drawn(p, ds, (x, y) => { const e = map(x, y); e[2] -= .25; return e; }, 7 * k, '#ffffff', 1); drawn(p, ds, map, 3.5 * k, o.n != null && i >= o.n ? '#d9d3e6' : o.col || BLUE); });
  };
  const glyph = (k, s, o = {}) => p => { const f = board(p, 100, -4, o.b || 170, s, o.y0 || 0, o.z || 0); drawn(p, L[k].d.map(pts), f, 3.8 * s, o.col || BLUE); };
  const BLK = { cao: [4, 100], thap: [64, 40], duoi: [64, 100] }, BC = { cao: '#ffb03a', thap: '#5cc46a', duoi: '#a37be8' };
  const block = (p, f, s, kd, x, w = 52) => { const [X, Y, Z] = f(x + w / 2, BLK[kd][0] + BLK[kd][1]); p.box(X, Y, Z, w * s, BLK[kd][1] * s, .3, BC[kd]); };
  const dotB = c => p => { [[1.08, INK], [.92, c], [.48, '#ffffff'], [.24, c]].forEach(([r, q], i) => p.raw(circ(), 0, .2 + i * .02, 0, r, 1, r, q, { flat: 1 })); };
  const ring = p => { p.raw(circ(), 0, .13, 0, 1.4, 1, 1.4, INK, { flat: 1 }); p.raw(circ(), 0, .16, 0, 1.2, 1, 1.2, SUN, { flat: 1 }); };
  // bút chì có mặt: gốc ở đầu nhọn, thân dựng lên
  const pencil = wake => p => {
    p.cyl(0, 0, 0, .03, .4, INK, { r2: .17, seg: 8 }); p.cyl(0, .38, 0, .17, .75, '#f7dcb4', { r2: .47, seg: 8 }); p.cyl(0, 1.12, 0, .48, 2.05, '#ffc93c', { seg: 6 }); p.cyl(0, 3.15, 0, .5, .3, '#b9c4d2', { seg: 12 }); p.ball(0, 3.5, 0, .48, '#ff8fa8', { seg: 10, sy: .8 });
    for (const s of [-1, 1]) { if (wake) { p.ball(s * .2, 2.5, .42, .17, '#fff', { seg: 8 }); p.ball(s * .2, 2.52, .54, .09, INK, { seg: 7 }); } else p.box(s * .2, 2.44, .47, .22, .06, .06, INK); p.ball(s * .33, 2.18, .36, .1, '#ff9fb2', { seg: 6, sz: .5 }); p.cyl(s * .48, 1.75, 0, .07, .6, '#ffc93c', { seg: 6, rz: -s * 2 }); }
    if (wake) p.box(0, 2.08, .46, .24, .07, .06, '#a8434f'); else p.ball(0, 2.08, .45, .1, '#a8434f', { seg: 7 });
  };

  // ---------- người, con vật trong từ
  const horns = (p, c, r) => { for (const s of [-1, 1]) p.cone(s * .32, .98, -.02, .1, .42, c, { seg: 6, rz: -s * .5, rx: r }); };
  const LOOK = {
    'ba': { kind: 'man', top: '#3fa9f5', tie: '#ff5d6c', hair: '#2b2140' }, 'mẹ': { kind: 'woman', top: '#ff8fb0', hair: '#5a3a22', apron: '#fff6e6' }, 'bà': { kind: 'grandma', top: '#4fb8a8', hair: '#eeeaf4' },
    'bé': { kind: 'kid', top: '#ffd23f', bottom: '#ffffff', shoes: '#ffd23f', s: .95, extraHead: p => { p.ball(0, .3, .62, .15, '#6cb8ff', { seg: 8, sz: .5 }); p.ring(0, .3, .72, .09, .03, '#ff5d6c', { seg: 10 }); p.cone(0, 1.12, 0, .07, .3, INK, { seg: 5, rz: .4 }); } },
    'cô': { kind: 'woman', top: '#6cb8ff', hair: '#2b2140', glasses: true, extraBody: p => { p.box(.62, .75, .32, .5, .62, .12, '#ff5d6c'); p.box(.62, .79, .37, .4, .54, .1, '#fffaf0'); } },
    'bò': { kind: 'cow', color: '#ffffff', top: '#ffffff', bottom: '#ffffff', belly: '#ffc4d2', shoes: '#4a3a34', extraHead: p => { horns(p, '#e9d9b0', 0); p.ball(.36, .82, .3, .2, '#4a3a34', { seg: 8 }); p.ball(0, .4, .56, .3, '#ffc4d2', { seg: 9, sy: .65, sz: .7 }); }, extraBody: p => { for (const [x, y, z] of [[.4, .8, .15], [-.36, 1.12, .12], [-.45, .7, -.1], [.3, 1.2, -.25]]) p.ball(x, y, z, .19, '#4a3a34', { seg: 7 }); } },
    'dê': { kind: 'cow', color: '#f2ead9', top: '#f2ead9', bottom: '#f2ead9', belly: '#ffffff', shoes: '#6b5a4a', extraHead: p => { horns(p, '#a89474', -.7); p.cone(0, -.12, .5, .02, .5, '#c9b896', { seg: 7 }); p.cyl(0, -.1, .5, .03, .42, '#c9b896', { seg: 7, r2: .17 }); } },
    'gà': { kind: 'duck', color: '#fff3df', top: '#e2703a', bottom: '#e2703a', shoes: '#ffb52e', belly: '#ffd9a0', extraHead: p => { for (const [x, y] of [[0, 1.3], [-.02, 1.2]]) p.ball(x, y - .06, .1 - (1.3 - y) * 3, .2, '#f0344b', { seg: 8, sz: .8 }); p.ball(0, 1.2, .3, .16, '#f0344b', { seg: 8 }); p.ball(0, .26, .56, .12, '#f0344b', { seg: 7, sy: 1.6 }); }, extraBody: p => ['#2f9c55', '#3f6fd8', '#f0344b'].forEach((c, i) => p.ball((i - 1) * .22, 1.15 + (i % 2) * .15, -.62, .15, c, { seg: 7, sy: 3, rx: -.5 })) },
    'hổ': { kind: 'cat', color: '#ff9a3c', top: '#ff9a3c', bottom: '#ff9a3c', belly: '#fff3df', extraHead: p => { for (const x of [-.2, 0, .2]) p.box(x, .98 - Math.abs(x) * .3, .42, .07, .2, .08, INK, { rx: -.5 }); for (const s of [-1, 1]) for (const y of [.42, .6]) p.box(s * .6, y, .14, .06, .07, .26, INK); }, extraBody: p => { for (const y of [.72, .95, 1.18]) for (const s of [-1, 1]) p.ball(s * (.47 - (y - .7) * .22), y, .06, .1, INK, { seg: 6, sy: .5, sz: 2.4 }); } },
  };
  const face = (p, x, y, z) => { for (const s of [-1, 1]) { p.ball(x + s * .24, y, z, .12, INK, { seg: 8 }); p.ball(x + s * .24 + .04, y + .05, z + .09, .04, '#fff', { seg: 5 }); p.ball(x + s * .42, y - .2, z - .04, .1, '#ff9fb2', { seg: 6, sz: .4 }); } p.box(x, y - .26, z, .24, .06, .08, '#a8434f'); };
  const THING = {
    'cá': p => { p.ball(0, 1.2, 0, .85, '#ff8a3d', { seg: 14, sz: .62, sy: .86 }); for (const x of [-.42, .5]) p.ball(x, 1.2, 0, .74 - Math.abs(x) * .3, '#ffffff', { seg: 12, sz: .74, ry2: .66 - Math.abs(x) * .3 }); p.ball(0, 1.2, .06, .6, '#ff8a3d', { seg: 12, sz: .92 }); for (const s of [-1, 1]) p.ball(-1.15, 1.2 + s * .32, 0, .42, '#ffb52e', { seg: 8, sz: .3, rz: -s * .6 }); p.ball(.02, 1.98, 0, .36, '#ffb52e', { seg: 8, sz: .3, sy: .8 }); face(p, .1, 1.3, .6); },
    'lá': p => { p.ball(0, 1.25, 0, .8, '#5cc54a', { seg: 14, sy: 1.25, sz: .22 }); p.cone(0, 2.05, 0, .42, .7, '#5cc54a', { seg: 8 }); p.cyl(0, -.05, 0, .06, 2.2, '#3f8f3a', { seg: 6 }); for (const s of [-1, 1]) for (const y of [.75, 1.8]) p.box(s * .28, y, .16, .5, .05, .05, '#3f8f3a', { rz: s * .6 }); face(p, 0, 1.35, .2); },
  };
  const actor = w => { if (LOOK[w]) return C.villager(LOOK[w]); const p = new C.Paint(); THING[w](p); const g = p.mesh(); return { g, pose(a, t) { g.position.y = a === 'idle' ? 0 : .25 + Math.abs(Math.sin(t * 4)) * .5; g.rotation.z = a === 'idle' ? 0 : Math.sin(t * 5) * .22; g.rotation.x = 0; } }; };
  // phông chữ dính dấu sắc vào mũ của â (Thấp nhìn như Thãp), nên dấu sắc ở nhãn được vẽ riêng, tách khỏi mũ
  const THAP = '<div style="padding-top:.12em">Th<span style="position:relative">â<svg viewBox="0 0 40 40" style="position:absolute;left:.42em;top:.1em;width:.32em;height:.32em"><path d="M8 32L28 8" stroke="#2b2140" stroke-width="11" stroke-linecap="round"/></svg></span>p</div>';
  const arrow = `<svg viewBox="0 0 100 100"><path d="M50 6L82 40H62V60H82L50 94L18 60H38V40H18Z" fill="${SUN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg>`;

  async function steps(m, lv) {
    const Pl = C.player, H = C.blocks.home, S = C.blocks.school, hx = H.x, cz = H.z + 8, px = hx - 1.9, tele = C.auto && C.auto !== 'walk', cast = [], wrote = [];
    const loose = () => { while (Pl.frozen) C.freeze(false); }, tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const earOn = f => { const e = C.el.querySelector('.CT-ear'); if (!e) return; e.hidden = !f; e.onclick = f ? async () => { if (Pl.frozen) return; try { C.freeze(true); await f(); loose(); } catch (err) { } } : null; };
    const walk = (x, z) => (tele ? (C.tp(x, z), m.nap(20)) : m.walk(x, z));
    tick(() => {                                                                                          // đồ có chữ trên đầu luôn quay mặt về phía bé nhìn; lúc nghe giảng ở bệ thì dựng xuống cạnh bé, để không che bảng
      const g = Pl.held; if (!g || !g._mat) return; g.rotation.y = C.view.yaw; const s = Pl.frozen && C.W.pads.find(a => hyp(a.x - Pl.x, a.z - Pl.z) < 1.8); for (const o of g.children) s ? o.position.set(s.x > C.view.shot?.x + 1 ? -3.65 : 3.65, -2.7, .3) : o.position.set(0, 0, 0);
    });
    const carry = build => { m.carry({ build }); if (Pl.held) Pl.held._mat = 1; };

    // ----- trang vở trải kín sân nhà
    let lift = 0; const sheet = (x, z, w, h) => m.prop(p => { p.box(0, -.06, 0, w + .5, .1, h + .5, '#3f8fd8'); p.box(0, -.04, 0, w, .12, h, '#fffdf4', { flat: 1 }); for (let i = 0; i < w - 1; i += 1.5) p.ring(-w / 2 + 1 + i, .1, -h / 2, .3, .06, '#8d97a8', { seg: 10, ry: PI / 2 }); }, x, lift, z, { shadow: false });
    const rule = (x, w, wz, ys) => m.prop(p => { for (const y of ys) { const [c, t] = LINE(y); p.box(0, .06, wz(y) - cz, w, .05, y === 104 ? .24 : t * 2, c, { flat: 1 }); } }, x, lift, cz, { shadow: false }), YS = [4, 24, 44, 64, 84, 104, 124];

    // ----- bút chì: thức hoặc ngủ, đứng, nghiêng, lăn
    const pen = m.prop(pencil(true), hx - 6, 0, cz - 1, { sr: .6 }), nap = (() => { const p = new C.Paint(); pencil(false)(p); return p.mesh(); })(); { const on = new window.THREE.Group(); while (pen.g.children.length) on.add(pen.g.children[0]); pen.g.add(on, nap); pen.on = on; } const UP = new window.THREE.Vector3(0, 1, 0), DIR = new window.THREE.Vector3();
    pen.wake = v => { pen.on.visible = v; nap.visible = !v; }; pen.put = (x, z, lx = 0, lz = 0, y = 0) => { pen.g.visible = true; pen.g.position.set(x, .3 + y, z); pen.g.quaternion.setFromUnitVectors(UP, DIR.set(lx, 1, lz).normalize()); };
    pen.lie = (x, z) => { pen.g.visible = true; pen.g.position.set(x + 1.8, .72, z); pen.g.rotation.set(0, 0, PI / 2); };
    const zz = at => m.label('<div style="font-size:52px">💤</div>', at, { far: 300, ref: 18, max: 1 });

    // ----- hình ngủ quên: xám, nằm im. tint(u): sáng màu dần theo từng nét bé viết; wake: bật dậy
    function sleeper(w, x, z, s = 1.35) {
      const v = actor(w), gu = m.prop(p => { p.box(0, -.02, 0, 3.6, .12, 4, '#c9b8f2'); p.box(0, 0, 0, 3.2, .14, 3.6, '#f4efff', { flat: 1 }); p.soft(0, .08, -1.25, 1.9, .3, .8, '#ffffff', { b: .12 }); }, x, 0, z, { shadow: false }), hold = new window.THREE.Group(), K = []; hold.add(v.g); gu.g.add(hold); hold.scale.setScalar(s); hold.rotation.x = -PI / 2; hold.position.set(0, .7, 1.5);
      v.g.traverse(o => { const a = o.geometry && o.geometry.attributes.color; if (a) K.push([a, a.array.slice()]); });
      const r = { w, gu, hold, v, anim: 'idle', zz: zz(() => ({ x: gu.g.position.x + .9, y: 2.2, z: gu.g.position.z - 1 })), tint(u) { for (const [a, b] of K) { for (let i = 0; i < b.length; i += 3) { const e = (b[i] + b[i + 1] + b[i + 2]) / 3 * .75 + .1; for (let j = 0; j < 3; j++) a.array[i + j] = e + (b[i + j] - e) * u; } a.needsUpdate = true; } } };
      r.tint(0); r.off = tick(t => v.pose(r.anim, t + x)); r.up = async () => { r.zz.remove(); r.tint(1); G.sfx('pop'); await m.tween(700, u => { hold.rotation.x = -PI / 2 * (1 - u); hold.position.set(0, .7 * (1 - u) + Math.sin(u * PI) * 1.6, 1.5 * (1 - u)); }); r.anim = 'wave'; };
      r.go = async (nx, nz) => { const g = gu.g.children[0]; if (g) g.visible = false; r.anim = 'walk'; const x0 = gu.g.position.x, z0 = gu.g.position.z; hold.rotation.set(0, Math.atan2(nx - x0, nz - z0), 0); await m.tween(1100, u => { gu.g.position.x = x0 + (nx - x0) * u; gu.g.position.z = z0 + (nz - z0) * u; }); hold.rotation.y = 0; r.anim = 'idle'; };
      r.kill = () => { r.off(); r.zz.remove(); gu.remove(); }; return r;
    }
    const seat = i => [hx + [-7.6, 5.2, -4.6, 8.2, -1.6][i % 5], H.z - .9], free = () => range(9).find(i => !cast.some(q => q.o === i)), join = async s => { s.o = free(); const [x, z] = seat(s.o); cast.push(s); await s.go(x, z); },
      once = w => { const i = cast.findIndex(q => q.w === w); if (i >= 0) cast.splice(i, 1)[0].kill(); };                // mỗi người, con vật chỉ có một trong sân

    // ----- bé bước vào chấm đặt bút. opts: [{ x, z, ok }], why: giảng khi sai. Trả về số lần sai
    async function pick(opts, ask, why, demo, first) {
      const mk = c => opts.filter(q => c === SUN || q.ok).map((q, i) => { const t = m.station({ pad: false, build: dotB(c), ok: q.ok, y: .4 }, q.x, q.z, i); t.r = 1.65; return t; }); let D = mk(opts.length > 1 ? SUN : GREEN), tries = 0, guided = false; const all = () => D, ok = () => D.find(t => t.o.ok);
      // đứng sẵn trên chấm thì lùi ra chỗ trống trước, để bé tự chọn
      const away = async () => { if (opts.length > 1 && opts.some(q => hyp(Pl.x - q.x, Pl.z - q.z) < 1.8)) { const at = { x: opts[0].bx, z: opts[0].bz }, l = [[0, 6.4], [-6, 6.4], [6, 6.4], [0, -6.6]].map(([a, b]) => ({ x: at.x + a, z: at.z + b })), f = q => Math.min(...opts.map(o => hyp(o.x - q.x, o.z - q.z))); const to = l.find(q => f(q) > 2.4) || l.sort((a, b) => f(b) - f(a))[0]; await walk(to.x, to.z); } };
      if (first || opts.length > 1) { C.freeze(true); await Promise.all([away(), first ? ask() : null]); } loose(); earOn(ask);      // nét sau chỉ có một chấm thì không khoá, bé đang giữ cần điều khiển cứ đi tiếp
      for (;;) {
        const t = await m.step(all, { quick: s => opts.length < 2, bot: l => (C.auto === 'wrong' && tries < 2 && l.find(q => !q.o.ok && !q.armed)) || ok(), nag: () => ask().catch(() => {}) }); if (t.o.ok) break; t.armed = true; if (guided) { G.sfx('wrong'); continue; }
        tries++; earOn(null); C.freeze(true); const g = t.pad.g, x = t.x; m.tween(500, u => { g.position.x = x + Math.sin(u * 22) * .35 * (1 - u); }).catch(() => {}); await m.oops(); if (demo) demo().catch(() => {}); await m.say([].concat(why)); if (demo) pen.put(hx - 9.6, cz + 5.8); await away();
        if (tries > 1) { guided = true; D.forEach(q => q.kill()); D = mk(GREEN); C.trailTo(D[0]); await m.say(P.start); } else await m.say(m.T.reask); loose(); earOn(ask);
      }
      earOn(null); C.trailTo(null); G.sfx('star'); D.forEach(q => q.kill()); return tries;
    }
    // dải mực, máng mờ, mũi tên trên giấy
    const ribbon = (w, r, c, y) => { const g = m.prop(p => w.forEach(a => p.raw(circ(), a.x - hx, y, a.z - cz, r, 1, r, c, { flat: 1 })), hx, lift, cz, { shadow: false }); g.set = n => g.g.children[0].geometry.setDrawRange(0, n * CN); return g; };
    const inkOf = (w, c) => { const k = w.length < 2 ? 1.5 : 1, l = [ribbon(w, .48 * k, INK, .14), ribbon(w, .37 * k, c, .16)]; l.forEach(r => r.set(w.length < 2 ? 1 : 0)); return l; };
    const trough = w => { const k = w.length < 2 ? 1.5 : 1; return [ribbon(w, .6 * k, '#cfc2de', .1), ribbon(w, .48 * k, '#ece5f5', .115)]; };
    const arrows = w => m.prop(p => { for (let i = 4; i < w.length - 1; i += 6) p.raw(chev(), w[i].x - hx, .13, w[i].z - cz, .8, 1, .8, '#ff9f43', { flat: 1, ry: Math.atan2(w[i + 1].x - w[i - 1].x, w[i + 1].z - w[i - 1].z) }); }, hx, 0, cz, { shadow: false });
    // bút chì tự chạy hết một nét (làm mẫu)
    const runPen = async (w, ms, inks) => { await m.tween(ms, u => { const i = Math.min(w.length - 1, Math.floor(u * w.length)), a = w[i]; pen.put(a.x, a.z, .25, -.25); if (inks) inks.forEach(r => r.set(i + 1)); }); };

    // ----- đẩy bút chì đi theo nét: bút chì chạy trước bé một chút, mực hiện ra dưới đầu bút. blind: nét mờ chỉ hiện khi bé đi lạc
    function follow(w, inks, blind, talk) {
      const last = w.length - 1, way = []; let acc = 0; for (let i = 1; i < last; i++) { const a = Math.atan2(w[i].x - w[i - 1].x, w[i].z - w[i - 1].z), b = Math.atan2(w[i + 1].x - w[i].x, w[i + 1].z - w[i].z); acc += Math.abs(((b - a + PI * 3) % (2 * PI)) - PI); if (acc > .8) { way.push(i); acc = 0; } } way.push(last);
      const extra = blind ? [] : [arrows(w)]; let shown = !blind, i = 0, wi = 0, idle = C.now, nag = 0, off = 0; const t1 = C.now;
      const open = () => { if (shown) return; shown = true; extra.push(...trough(w), arrows(w)); G.sfx('pop'); taps(); if (!talk.told) { talk.told = true; m.say(P.show).catch(() => {}); } };
      const goal = () => w[way[wi]], go = async () => { if (hyp(Pl.x - w[i].x, Pl.z - w[i].z) > .7 && !(await C.walkTo(w[i].x, w[i].z, { near: .3 }))) return; if (i < last) C.walkTo(goal().x, goal().z, { near: .3 }); }, taps = () => { C.W.taps = [{ get x() { return w[i].x; }, get z() { return w[i].z; }, h: 1.6, px: 105, fn: () => { G.sfx('tap'); go(); } }]; }; if (!blind) taps(); else C.W.taps = null;
      return m.guard(new Promise(res => {
        const stop = () => { C.W.ticks.delete(f); res(); }, f = (now, dt) => {
          if (tele) { if (blind && C.auto === 'wrong' && !shown && now - t1 > .3) open(); const a = w[Math.min(last, i + 2)]; Pl.x = a.x; Pl.z = a.z; } else if (C.auto && !Pl.path) go();
          const was = i; while (i < last && hyp(Pl.x - w[i + 1].x, Pl.z - w[i + 1].z) < 1.05) i++; if (i !== was) { inks.forEach(r => r.set(i + 1)); idle = now; off = 0; } while (wi < way.length - 1 && i >= way[wi] - 3) wi++;
          const a = w[i], d = hyp(Pl.x - a.x, Pl.z - a.z) || 1; pen.put(a.x, a.z, (Pl.x - a.x) / d * .3, (Pl.z - a.z) / d * .3, i === was ? Math.abs(Math.sin(now * 5)) * .12 : 0);
          if (i >= last) return stop(); if (!shown && (off = d > 2.3 ? off + dt : 0) > .15) open(); if (now - idle > 8 && nag < 3 && !G.isSpeaking()) { nag++; idle = now; if (!shown) open(); else { C.trailTo(goal()); m.say(P.theo).catch(() => {}); } }
        }; C.W.ticks.add(f); m.clean(stop);
      })).then(() => { C.W.taps = null; C.trailTo(null); extra.forEach(r => r.remove()); C.halt(); });
    }

    // ===== VIẾT MỘT TỪ. mode: 'full' (nét mờ và mũi tên) | 'ends' (tự chọn đầu nét) | 'blind' (tự nhớ)
    async function viet(w, mode) {
      once(w);
      const { P: ps, w: wd } = parts(W[w]), blind = mode === 'blind', lo = w === 'gà', h = lo ? 170 : 128, K = Math.min(.11, 16.4 / wd, 14 / h), wx = x => px + (x - wd / 2) * K, wz = y => cz + (y - h / 2) * K, col = one(['#2f6fe0', '#e2505f', '#8457c9', '#2f9c55']);
      m.track({ key: `viet-${slug(w)}${blind ? '-nho' : ''}`, label: `${blind ? 'Tự viết' : 'Đẩy bút chì viết'} từ ${w}` }); await m.stage({ at: 'home', shot: { x: hx, z: cz + .9, y: 0, yaw: 0, dist: 20.5, pitch: 1.05 } }, { n: 3 }); C.pal.spot = { x: hx + 9.4, z: cz + 6 };
      const all = ps.flatMap(q => q.d.map((d, i) => ({ k: q.k, i, mark: q.mark, w: d.map(([x, y]) => ({ x: wx(x), z: wz(y) })), len: d.length * 4, d }))), keep = [rule(px, 17, wz, lo ? [...YS, 144, 164] : YS)], sl = sleeper(w, hx + 9.2, cz + 1), talk = {}; if (!blind) all.forEach(q => keep.push(...trough(q.w)));
      pen.wake(true); pen.put(wx(wd / 2), cz + 5.6 - (lo ? 1 : 0)); let wrong = 0, n = 0; const ask = async () => { await m.say(wr(w)); await m.say(blind ? P.blind : mode === 'ends' ? P.two : P.dot); }; C.freeze(true); await walk(px, cz + 6.6);
      for (const q of all) {
        const a = q.w[0], z = q.w[q.w.length - 1], pt = (o, ok) => ({ x: o.x, z: o.z, ok, bx: px, bz: cz }), two = mode === 'ends' && q.w.length > 3 && hyp(a.x - z.x, a.z - z.z) > 1.4; let opts = [pt(a, true)];
        if (two) { opts.push(pt(q.k === 'c' ? { x: a.x + (31 - 66) * K, z: a.z + (86 - 73) * K } : z)); const b = opts[1], d = hyp(b.x - opts[0].x, b.z - opts[0].z); if (d < 3) { const e = (3 - d) / 2 / d, dx = (b.x - a.x) * e, dz = (b.z - a.z) * e; opts[0].x -= dx; opts[0].z -= dz; b.x += dx; b.z += dz; } }
        wrong += await pick(opts, n ? () => m.say(two ? P.two : P.dot) : ask, [P.penNo, hint(q.k, q.i)], () => runPen(q.w, 2200), !n); const inks = inkOf(q.w, col); keep.push(...inks); inks.forEach(r => r.set(1)); if (q.w.length > 1) await follow(q.w, inks, blind, talk); else pen.put(a.x, a.z, .2, -.2);
        G.sfx('pop'); sl.tint(++n / all.length * .8);
      }
      C.freeze(true); pen.put(hx - 9.6, cz + 5.8); await m.good(); m.score(wrong === 0); const up = sl.up(); await m.say(is(w)); await up; await m.say(P.alive); if (ps.some(q => q.mark)) await m.say(P.last); sl.anim = 'cheer'; await m.say(HI[w]); keep.forEach(r => r.remove()); wrote.push(w); await join(sl); m.unstage();
    }

    // ===== CHỮ CAO, THẤP, CÓ ĐUÔI: vác từng tấm chữ tới bảng có khối cùng dáng, chữ đứng vào đúng dòng cạnh khối
    const caothap = async kinds => {
      const s = .031, map = (x, y) => [(x - 115) * s, 1.7 + (170 - y) * s, -1.76], got = {}; pen.put(hx - 9.8, cz + 5.4);
      await m.sort({ key: 'cao-thap-' + kinds.length, label: kinds.length > 2 ? 'Chữ cao, chữ thấp, chữ có đuôi' : 'Chữ cao, chữ thấp', at: 'home', gap: kinds.length > 2 ? 7.5 : 8.6, shot: { x: hx, z: cz - .5, y: 3.5, dist: 22, pitch: .46 },
        bins: kinds.map(id => ({ id, cls: 'item', y: 7.5, html: { cao: 'Cao', thap: THAP, duoi: 'Có đuôi' }[id], build: p => { const f = board(p, 230, -4, 170, s, 1.7, -1.9); block(p, f, s, id, 89); } })),
        items: (kinds.length > 2 ? ['g', 'y', ...any('bhl', 1), ...any('aomec', 2)] : [...any('bhl', 2), ...any('aomec', 2)]).map(k => ({ k, bin: kind(k), get build() { setTimeout(() => { if (Pl.held) Pl.held._mat = 1; }); return glyph(k, .018); } })),
        ask: () => m.say([kinds.length > 2 ? P.hi : P.hi2, m.T.carry]), explain: it => FEAT[it.k],
        placed: async it => { const t = m._last, i = got[it.bin] = (got[it.bin] || 0) + 1, x0 = i % 2 ? -8 : 134, r = m.prop(p => drawn(p, L[it.k].d.map(d => shift(pts(d), x0)), map, 3.8 * s, BLUE), 0, 0, 0, { shadow: false }); r.g.position.set(0, 0, 0); t.pad.g.add(r.g); m.carry(null); m.tween(500, u => { r.g.position.z = 3 * (1 - u); r.g.position.y = Math.sin(u * PI) * 1.5; }).catch(() => {}); await m.say(FEAT[it.k]); }, after: P.nice });
    };

    // ===== CHỖ ĐẶT BÚT: chữ mờ khổng lồ trên giấy, bé đứng vào chấm rồi bút chì chạy hết chữ
    async function datbut(k, khu) {
      const at = C.place(khu), K = .115, wx = x => at.x + (x - 52) * K, wz = y => at.z + (y - 60) * K; m.track({ key: 'dat-but-' + k, label: 'Chỗ đặt bút chữ ' + k }); await m.stage({ at: khu, shot: { x: at.x, z: at.z + .9, y: 0, yaw: 0, dist: 20, pitch: 1.05 } }, { n: 3 }); C.freeze(true); C.pal.spot = { x: at.x + 9.6, z: at.z + 5.6 }; lift = khu === 'home' ? 0 : .09;
      const D = L[k].d.map(d => pts(d).map(([x, y]) => ({ x: wx(x), z: wz(y) }))), keep = khu === 'home' ? [] : [sheet(at.x, at.z, 15, 14.6)], ln = rule(at.x, 14.6, y => (y - 60) * K + cz, YS); ln.g.position.z = at.z; keep.push(ln);
      D.forEach(d => keep.push(...trough(d))); pen.wake(true); pen.put(at.x - 8.6, at.z + 5); await walk(at.x, at.z + 6.4);
      const wrong = await pick(PEN[k].p.map(([x, y], i) => ({ x: wx(x), z: wz(y), ok: !i, bx: at.x, bz: at.z })), () => m.say(P.pen), [P.penNo, PEN[k].t], null, true); C.freeze(true); const go = walk(at.x + 6.6, at.z + 5.4);
      for (const d of D) { const inks = inkOf(d, '#2f6fe0'); keep.push(...inks); await runPen(d, 500 + d.length * 45, inks); } await go; await m.good(); m.score(wrong === 0); await m.say(PEN[k].t); keep.forEach(r => r.remove()); lift = 0; m.unstage();
    }

    // ===== TỪ BÚT CHÌ VIẾT TRONG LÚC NGỦ: bảng đứng thành hàng trong sân trường
    const BS = { x: S.x, z: S.z + 7.4, y: 2.8, dist: 22, pitch: .4 }, bay = async (w, x, z) => { const s = sleeper(w, x, z); s.gu.g.children[0].visible = false; await s.up(); return s; };
    const hop = async w => { once(w); const s = await bay(w, S.x + 10.2, S.z + 9.5); cast.push(s); return s; };
    const dong = w => { const dys = lv === 1 ? [0, one([-24, 24])] : [0, -24, 24]; return m.choose({ key: 'dong-' + slug(w), label: `Từ ${w} đứng đúng dòng`, at: 'school', gap: 7.4, shot: BS, options: dys.map(dy => ({ dy, ok: !dy, build: word(w, .037, { dy }) })), ask: P.stand, explain: o => [o.dy < 0 ? P.float : P.sink, P.feet], brief: P.feet, after: async () => { await Promise.all([hop(w), m.say(is(w))]); await m.say(P.feet); } }); };
    const bd = w => m.choose({ key: 'bd-' + slug(w), label: `Từ ${w} viết đúng chữ b`, at: 'school', gap: 7.2, shot: BS, options: [{ ok: true, build: word(w, .037) }, { t: P.flip, build: word(w, .037, { flip: 1 }) }, { t: P.dbel, build: word(w, .037, { ls: 'd' + W[w][0][1] }) }], ask: right(w), explain: o => [o.t, P.belly], brief: P.belly, after: async () => { hop(w).catch(() => {}); await m.say(P.belly); } });
    async function thutu(w) {
      const ps = parts(W[w]).P, big = n => m.prop(word(w, .05, { a: 0, b: 128, y0: 5.4, z: 0, n }), S.x, 0, S.z - 1.2, { shadow: false }); let bg = big(0), n = 0; const sl = sleeper(w, S.x + 10.4, S.z + 10);
      const piece = q => p => { if (!q.mark) return glyph(q.k, .034, { b: 128, y0: .6, z: -1.9 })(p); const f = board(p, 100, -4, 128, .034, .6, -1.9), mid = MID.a; for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(...f(mid + Math.cos(a) * 18, 84 + Math.sin(a) * 20), .07, '#b9b0cf', { seg: 5 }); } drawn(p, [shift(pts(M[q.k]), mid)], f, .15, '#e2403a'); };
      await m.order({ key: 'thu-tu-' + slug(w), label: `Thứ tự viết từ ${w}`, at: 'school', gap: 6.8, shot: { x: S.x, z: S.z + 6.6, y: 5.2, dist: 24, pitch: .36 }, items: ps.map((q, pos) => ({ pos, mark: q.mark, build: piece(q) })), ask: () => m.say([is(w), P.order]), explain: it => (it.mark ? P.last : P.next), brief: (it, pos) => (ps[pos].mark ? P.last : P.next),
        placed: async () => { bg.remove(); bg = big(++n); sl.tint(n / ps.length * .8); G.sfx('star'); await m.nap(350); }, after: async () => { cast.push(sl); await Promise.all([sl.up(), m.say(P.last)]); } }); bg.remove();
    }
    const row = range(4).map(i => ({ x: S.x + (i - 1.5) * 6.1, z: S.z + 4.6 + Math.abs(i - 1.5) * .35 })), ROW = { ...BS, yaw: 0 };
    // bốn bảng, hai bảng sai: bé tới bảng nào thì từ trên bảng đó được sửa ngay trước mắt
    async function sai(q, T) {
      const fix = []; await m.collect({ ...q, at: 'school', spots: row, shot: ROW, items: T.map((t, i) => ({ ...t, ok: i < 2, build: p => { ring(p); word(t.w, .034, t.o)(p); } })), found: async t => { const s = m._last, dy = t.o.dy || 0; fix.push(m.prop(word(t.w, .034, dy ? { pan: false, z: -1.88 } : {}), s.x, 0, s.z, { shadow: false })); if (dy) fix.push(m.prop(p => board(p, parts(W[t.w]).w, -24, 148, .034, .8, -1.9), s.x, 0, s.z, { shadow: false })); const g = fix[fix.length - (dy ? 2 : 1)].g, y = g.position.y; if (dy) g.position.y = y - dy * .034; await m.say(t.t); await m.tween(600, u => { if (dy) g.position.y = y - dy * .034 * (1 - u); else g.scale.setScalar(1 + Math.sin(u * PI) * .08); }); await m.say(dy ? P.back : P.markOk); }, after: P.nice }); fix.forEach(r => r.remove());
    }
    const saidong = () => sai({ key: 'sai-dong', label: 'Tìm hai từ viết sai dòng', ask: P.line, explain: t => [is(t.w), P.feet], brief: P.feet }, any(ALL.filter(w => w !== 'gà'), 4).map((w, i) => { const dy = [-24, 24, 0, 0][i]; return { w, o: { dy }, t: dy < 0 ? P.float : P.sink }; }));
    const saidau = () => { const a = one(['cá', 'mẹ']), b = one(['bà', 'lá', 'bé', 'bò']), ok = any(['cá', 'mẹ', 'bà', 'lá', 'bé', 'bò', 'hổ'].filter(x => x !== a && x !== b), 2); return sai({ key: 'sai-dau', label: 'Tìm hai từ đặt dấu sai chỗ', ask: P.mark, explain: t => [is(t.w), P.fine], brief: [P.vow, P.under] }, [[a, { on: 0 }, P.vow], [b, { up: 1 }, P.under], [ok[0], {}], [ok[1], {}]].map(([w, o, t]) => ({ w, o, t }))); };
    // cái bóng khối rơi mất từ của nó: bé đội bóng tới đúng từ
    async function bong() {
      const set = G.shuffle([one(['bà', 'bé', 'bò', 'lá', 'hổ']), one(['mẹ', 'cá', 'cô']), 'gà']), w = set[0], f = W[w][0][0]; carry(p => { const s = .016, q = board(p, 150, -4, 172, s, 0, 0); block(p, q, s, kind(f), 18); block(p, q, s, 'thap', 80); });
      await m.choose({ key: 'bong-' + slug(w), label: `Bóng của từ ${w}`, at: 'school', gap: 7.2, shot: { ...BS, z: S.z + 7.8, y: 3.6, dist: 23, pitch: .42 }, options: set.map((x, i) => ({ x, ok: !i, build: word(x, .035, { a: -4, b: 172, y0: 2.6 }) })), ask: [P.shade, P.bong], explain: o => [FEAT[W[o.x][0][0]], P.shade2], brief: P.shade2, after: async () => { m.carry(null); hop(w).catch(() => {}); await m.say([is(w), FEAT[f]]); } }); m.carry(null);
    }
    // ba chữ trượt khỏi dòng trên trang vở: bước vào ô thì chữ trượt sang nấc khác
    async function vedong() {
      const ks = G.shuffle([one('gy'), one('bhl'), one('aomc')]), K = .05, ST = [-40, 40, 0], start = ks.map(() => one([0, 1])), z0 = cz - 1.6 + 20 * K, X = [-7.2, -1.6, 4], ln = rule(hx, 21, y => cz - 1.6 + (y - 84) * K, [...YS, 144, 164]); let v = [...start], R = []; pen.put(hx - 9.9, cz + 1.6);
      const show = () => R.forEach((r, i) => { r.g.position.z = z0 + ST[v[i]] * K; }), slide = (i, n) => { v[i] = n; const g = R[i].g, a = g.position.z, b = z0 + ST[n] * K; return m.tween(380, u => { g.position.z = a + (b - a) * u; }); };
      await m.make({ key: 've-dong-' + [...ks].sort().join(''), label: `Đưa chữ ${ks.join(', ')} về đúng dòng`, at: 'home', shot: { x: 0, z: .8, y: 0, dist: 21, pitch: 1 }, okAt: [9.6, 6.4],
        build: api => { C.pal.spot = { x: hx + 9.4, z: cz + 1.2 }; R = ks.map((k, i) => m.prop(p => drawn(p, L[k].d.map(pts), (x, y) => [(x - 52) * K, .25, (y - 104) * K], .22, ['#2f6fe0', '#e2505f', '#2f9c55'][i]), hx + X[i], 0, z0, { shadow: false })); ks.forEach((k, i) => api.pad(X[i], 6.4, arrow, () => slide(i, (v[i] + 1) % 3), { y: 1.7 })); show(); },
        check: () => { const i = v.findIndex(x => x !== 2); return i < 0 ? true : { i }; }, reset: () => { v = [...start]; show(); }, wrong: () => { v = [2, 2, 2]; v[ks.findIndex(k => kind(k) === 'duoi')] = 0; show(); }, solve: async fast => { for (let i = 0; i < 3; i++) { if (fast) { v[i] = 2; show(); } else { G.sfx('pop'); await slide(i, 2); await m.nap(250); } } },
        ask: P.put, explain: r => (kind(ks[r.i]) === 'duoi' ? FEAT[ks[r.i]] : [FEAT[ks[r.i]], P.feet]), brief: r => (kind(ks[r.i]) === 'duoi' ? FEAT[ks[r.i]] : P.feet), after: P.putOk }); R.forEach(r => r.remove()); ln.remove();
    }

    // ---------- MỞ: trải vở, gọi bút chì dậy
    sheet(hx, cz, 21.6, 14.8); pen.wake(false); pen.lie(hx - 1, cz - 1); const z1 = zz({ x: hx + 1, y: 2.4, z: cz - 1 }); await m.go({ x: hx, z: cz + 1.4 }, { say: P.goi, icon: '✏️', r: 2 }); z1.remove(); C.freeze(true); C.jump(); G.sfx('star'); pen.wake(true);
    await Promise.all([m.tween(800, u => { pen.g.rotation.set(0, 0, PI / 2 * (1 - u)); pen.g.position.set(hx + .8 - u * 2.8, .72 + Math.sin(u * PI) * 1.6 - u * .4, cz - 1); }), m.say(P.day)]); loose();

    // ---------- bút chì ngáp, đổ kềnh, lăn tới Trường Vui; bé lái xe đuổi theo
    async function lan() {
      const sx = S.x - 9.6, sz = S.z + 12.6; C.freeze(true); pen.wake(false); pen.put(hx - 3, cz); C.shot({ x: hx - 3, z: cz, y: 1.6, yaw: 0, dist: 14, pitch: .42 }); const talk = m.say(P.lan); talk.catch(() => {});
      const g = pen.g, roll = (x, z, ry) => { const d = hyp(x - g.position.x, z - g.position.z); g.position.x = x; g.position.z = z; g.rotation.order = 'YZX'; g.rotation.set(0, ry, PI / 2); pen.on.rotation.y = nap.rotation.y += d * 1.6; };
      await m.tween(900, u => { g.rotation.set(0, 0, PI / 2 * u * u); g.position.y = .3 + .42 * u; }); await m.tween(1300, u => roll(hx - 3 - u * 1.2, cz + u * u * 11, 0)); await talk; C.shot(null); loose();
      const way = C.path(g.position.x, g.position.z, S.x + 4, S.z + 21, true); let q = 1; const off = tick((t, dt) => { if (q >= way.length || hyp(g.position.x - Pl.x, g.position.z - Pl.z) > 15) return; const a = way[q], dx = a.x - g.position.x, dz = a.z - g.position.z, d = hyp(dx, dz); if (d < .8) { q++; return; } const v = Math.min(d, 22 * dt); roll(g.position.x + dx / d * v, g.position.z + dz / d * v, Math.atan2(dx, dz)); });
      await m.ride('buggy', { say: P.duoi }); await m.go({ x: S.x + 4, z: S.z + 21 }, { icon: '✏️', r: 5 }); off(); await m.tween(150, () => {}); m.unride(); C.freeze(true); g.rotation.order = 'XYZ'; pen.on.rotation.y = nap.rotation.y = 0; pen.lie(sx, sz); const z2 = zz({ x: sx + .4, y: 2, z: sz }); await m.say(P.sai, 'nschool'); loose(); return () => z2.remove();
    }
    // ---------- vác bút chì về nhà
    async function ve() { pen.g.visible = false; m.carry({ build: p => { const old = p.M; p.M = old.clone().multiply(new window.THREE.Matrix4().makeRotationZ(PI / 2)).multiply(new window.THREE.Matrix4().makeTranslation(0, -1.8, 0)); pencil(false)(p); p.M = old; } }); const move = () => cast.forEach(s => { if (hyp(s.gu.g.position.x - S.x, s.gu.g.position.z - S.z) < 20) { s.gu.g.children[0].visible = false; s.o = free(); [s.gu.g.position.x, s.gu.g.position.z] = seat(s.o); s.anim = 'wave'; } }), off = tick(() => { if (hyp(Pl.x - S.x, Pl.z - S.z) > 42) { move(); off(); } }); await m.go({ x: hx, z: cz + 2 }, { say: P.vac, icon: '🏡', r: 4 }); off(); move(); m.carry(null); }

    // ---------- năm, sáu việc của từng mức
    if (lv === 1) { const [p, q] = any(['ba', 'cá', 'lá', 'bé', 'bò'], 2); await viet(p, 'full'); await caothap(['cao', 'thap']); const z = await lan(); await dong(one(['mẹ', 'cô', 'bà'])); z(); await datbut(one(['b', 'l', 'a', 'c']), 'school'); await ve(); await viet(q, 'full'); }
    if (lv === 2) { const [p, q] = any(['mẹ', 'bà', 'bò', 'cô'], 2), t = one(['bà', 'cá', 'dê', 'lá', 'bé'].filter(x => x !== p && x !== q)), b = one(BW.filter(x => x !== p && x !== q && x !== t)); await caothap(['cao', 'thap', 'duoi']); await viet(p, 'ends'); await datbut(one(['h', 'm', 'a', 'b']), 'home'); const z = await lan(); await thutu(t); await bd(b); z(); await ve(); await viet(q, 'ends'); }
    if (lv === 3) { const p = one(['ba', 'cá', 'bé', 'lá', 'cô']), q = one(['hổ', 'mẹ', 'dê', 'gà', 'bà', 'bò']); await viet(p, 'blind'); await vedong(); const z = await lan(); await saidong(); await saidau(); await bong(); z(); await ve(); await viet(q, 'blind'); }

    // ---------- KẾT: cả trang vở thức dậy, bút chì bay vòng vẽ cầu vồng, chữ bé viết đứng dưới cầu vồng
    C.freeze(true); C.pal.spot = { x: hx + 3, z: cz + 5.4 }; C.shot({ x: hx, z: cz - 2, y: 4.6, yaw: 0, dist: 23, pitch: .24 }); await walk(hx, cz + 4.6); Pl.yaw = PI; for (const w of any(ALL.filter(x => !cast.some(s => s.w === x)), Math.max(0, 5 - cast.length))) { const o = free(), s = await bay(w, ...seat(o)); s.o = o; cast.push(s); }
    cast.forEach((s, i) => { s.anim = 'cheer'; const n = cast.length; m.tween(900, u => { s.gu.g.position.x += (hx + (i - (n - 1) / 2) * 3.3 - s.gu.g.position.x) * u; s.gu.g.position.z += (cz - 3.6 - s.gu.g.position.z) * u; }).catch(() => {}); });
    const arc = RB.map((c, j) => m.prop(p => tube(p, range(41).map(i => { const a = PI - PI * i / 40, r = 11.4 - j * .52; return [Math.cos(a) * r, Math.sin(a) * r * .86, 0]; }), .29, c), hx, 0, H.z + .6, { shadow: false })), set = n => arc.forEach(r => r.g.children[0].geometry.setDrawRange(0, n)); set(0); const say = m.say(P.cau); say.catch(() => {}); pen.wake(true);
    await m.tween(2600, u => { const a = PI - PI * u; pen.put(hx + Math.cos(a) * 11.6, H.z + .9, Math.cos(a) * .8, 0, Math.sin(a) * 10); set(Math.floor(u * 41) * 36); }); set(Infinity); pen.put(hx + 9.4, cz + 1); await say;
    wrote.forEach((w, i) => { const r = m.prop(word(w, .045, { pan: false, halo: 1, z: 0, b: 128, y0: 0, col: ['#2f6fe0', '#e2505f'][i % 2] }), hx + (i - (wrote.length - 1) / 2) * 7.6, w === 'gà' || w === 'mẹ' ? 4.7 : 3.6, H.z + 1.6, { shadow: false }); r.g.scale.setScalar(.01); m.tween(700, u => r.g.scale.setScalar(Math.max(.01, u))).catch(() => {}); }); G.sfx('win'); await m.play('cheer', 1500);
  }

  const lines = () => [...Object.values(P), ...GOALS, ...ALL.flatMap(w => [wr(w), is(w)]), ...BW.map(right), ...Object.values(FEAT), ...Object.values(PEN).map(p => p.t), ...Object.values(HINT), ...Object.values(HI)];
  C.mission({ id: 'c_viettu', thay: 'q_viettu', kid: 'bum', area: 'tv', skill: 'tv.viettu', title: 'Người đẩy bút chì khổng lồ', icon: '✏️', giver: 'nhome', levels: 3, total: [5, 6, 6], story: (h, s, lv) => [`${h} ơi, tranh trong vở ngủ quên hết rồi!`, GOALS[(lv || 1) - 1]], end: P.end, steps, lines });
})();


// Nhiệm vụ "Đoàn diễu hành của con sâu" (thay q_xepcau): mỗi đốt sâu đội một từ. Bé dẫn từng đốt vào chỗ cho thành câu đúng với bức tranh sống, đội mũ hoa cho chữ đầu câu, gắn dấu chấm vào đuôi, rồi dắt cả đoàn sang Bưu Điện
// Đầu sâu = đầu câu, đuôi sâu = cuối câu. Chạm đốt nào nghe từ đó; cả câu chỉ được đọc khi bé đã làm đúng hoặc đã sai hai lần. Kho câu, từ gây nhiễu, lời giảng lấy nguyên từ quest_xepcau.js.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, sin = Math.sin, abs = Math.abs, mod = (a, b) => ((a % b) + b) % b;
  if (!G.learn.SKILLS['tv.xepcau']) G.learn.SKILLS['tv.xepcau'] = 'Xếp từ thành câu, dấu chấm';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1);

  // ---------- kho câu. w: các từ; r: vai của từng từ (để giảng); kind: nhóm; 'va' thì đổi chỗ hai người vẫn đúng
  const D = [], add = (kind, r, ...l) => l.forEach(w => { const q = { kind, r, w, say: cap(w.join(' ')) + '.' }; q.ans = kind === 'va' ? [w, [w[2], 'và', w[0], w[3]]] : [w]; q.id = w.join('-').replace(/ /g, '-').replace(/đ/g, 'dd').normalize('NFD').replace(/[\u0300-\u036f]/g, m => ({ '\u0300': 'f', '\u0301': 's', '\u0309': 'r', '\u0303': 'x', '\u0323': 'j', '\u0302': 'z', '\u0306': 'w', '\u031b': 'w' }[m] || '')); D.push(q); });
  const R3 = ['ai', 'lam', 'gi'];
  add('doc', R3, ['bố', 'đọc', 'sách'], ['bé', 'đọc', 'sách']); add('da', R3, ['bé', 'đá', 'bóng'], ['bố', 'đá', 'bóng']);
  add('be', R3, ['mẹ', 'bế', 'bé'], ['bà', 'bế', 'bé'], ['bé', 'bế', 'mèo'], ['mẹ', 'bế', 'mèo']);
  add('mu', ['ai', 'lam', 'vat', 'mau'], ['bé', 'đội', 'mũ', 'đỏ'], ['bé', 'đội', 'mũ', 'xanh'], ['mẹ', 'đội', 'mũ', 'đỏ']);
  add('cho', ['ai', 'lam', 'dau'], ['mẹ', 'đi', 'chợ']); add('an', ['conan', 'lam', 'gi'], ['mèo', 'ăn', 'cá'], ['bò', 'ăn', 'cỏ']);
  add('duoi', ['duoi', 'lam', 'chay'], ['chó', 'đuổi', 'mèo'], ['mèo', 'đuổi', 'chó'], ['mèo', 'đuổi', 'gà'], ['chó', 'đuổi', 'gà']);
  add('vitri', ['con', 'noi', 'gi'], ['mèo', 'ở trên', 'bàn'], ['mèo', 'ở dưới', 'bàn'], ['gà', 'ở trên', 'bàn'], ['chó', 'ở dưới', 'bàn']);
  add('choan', ['ai', 'chov', 'duoc', 'an'], ['bé', 'cho', 'gà', 'ăn'], ['bà', 'cho', 'gà', 'ăn'], ['bé', 'cho', 'bò', 'ăn'], ['bà', 'cho', 'chó', 'ăn']);
  add('va', ['hai', 'va', 'hai', 'viec'], ['bà', 'và', 'bé', 'đi chợ'], ['bố', 'và', 'bé', 'đá bóng'], ['mẹ', 'và', 'bé', 'đọc sách']);
  const of = (...ks) => D.filter(q => ks.includes(q.kind)), WORDS = [...new Set(D.flatMap(q => q.w))];
  const ASKS = ['Ai bế bé?', 'Mèo ở đâu?', 'Bò ăn gì?', 'Bé có mũ không?'], TELL = ['Mẹ bế bé.', 'Mèo ở trên bàn.', 'Bò ăn cỏ.', 'Bé đọc sách.'];

  // ---------- lời của trò cũ, giữ nguyên từng chữ
  const P = {
    dien: 'Con nhìn tranh rồi tìm từ còn thiếu nhé.', xep: 'Con nhìn tranh rồi xếp từ thành câu nhé.', extra: 'Có một từ thừa, con đừng dùng.', chon: 'Câu nào đúng với tranh? Con đọc rồi chọn nhé.', chose: 'Câu con chọn là',
    old: 'Câu này đúng với tranh cũ.', doi: 'Tranh đổi rồi! Con đổi một từ cho đúng tranh nhé.', thua: 'Câu này thừa một từ. Con chạm vào từ thừa nhé.', need: 'Bỏ từ này thì câu không đúng với tranh nữa.',
    hoi: 'Con chọn dấu cuối câu nhé. Câu này kể hay hỏi?', ke: 'Câu này kể cho mình nghe, nên có dấu chấm.', ask: 'Câu này hỏi, nên có dấu chấm hỏi.',
    hear: 'Mình đọc câu của con nhé.', look: 'Con nhìn lại tranh nhé.', cap: 'Chữ đầu câu phải viết hoa.', only: 'Chỉ chữ đầu câu viết hoa thôi.', dot: 'Dấu chấm đứng ở cuối câu.', hoaDau: 'Từ có chữ hoa đứng ở đầu câu.',
  };
  const ROLE = {
    ai: 'Ai đang làm việc này? Người đó đứng đầu câu.', lam: 'Tiếp theo là từ chỉ việc đang làm.', gi: 'Cuối câu là người hay vật trong tranh.', vat: 'Từ mũ đứng ngay sau từ đội.', mau: 'Mũ màu gì? Từ chỉ màu đứng sau từ mũ.', dau: 'Cuối câu là nơi đi tới.',
    duoi: 'Ai chạy phía sau để đuổi? Bạn đó đứng đầu câu.', chay: 'Ai đang bị đuổi? Bạn đó đứng cuối câu.', conan: 'Con nào đang ăn? Con đó đứng đầu câu.', con: 'Trong tranh có con gì? Con vật đứng đầu câu.', noi: 'Con vật ở trên hay ở dưới?',
    chov: 'Sau tên người là từ cho.', duoc: 'Con vật nào được cho ăn?', an: 'Từ ăn đứng cuối câu.', hai: 'Trong tranh có hai người nào?', va: 'Từ và đứng giữa hai người.', viec: 'Cuối câu là việc hai người cùng làm.',
  };
  const GOAL = ['Mình giúp sâu ghép từ thành câu nhé.', 'Mình xếp câu, rồi thêm chữ hoa và dấu chấm nhé.', 'Thử thách khó đây! Mình sửa câu cho đúng tranh nhé.'], ROI = h => `${h} ơi, mình là sâu. Các từ trên lưng mình rơi hết rồi!`;
  // ---------- lời mới
  const N = {
    dan: 'Con lại gần đốt nào, đốt ấy sẽ đi theo con.', dan2: 'Rồi con dẫn đốt tới đúng chỗ nhé.', goi: 'Con gọi từng đốt lên lưng mình, từ đầu câu nhé.', thay: 'Con dẫn từ mới tới chỗ từ cũ nhé.',
    mu: 'Con mang mũ hoa tới từ cần viết hoa nhé.', cham: 'Rồi con mang dấu chấm tới đúng chỗ nhé.',
    di: 'Câu đúng rồi, mình đi được rồi!', di2: 'Con dắt cả đoàn sang Bưu Điện nhé!', ngua: 'Ối, hoa thơm quá, mũi mình ngứa quá!', xi: 'Hắt… hắt… hắt xì!', bay: 'Các đốt bay đi hết rồi!',
    duoi: 'Ơ kìa, cái đuôi lại chạy lên trước!', duoi2: 'Đuôi ơi, bạn phải đứng ở cuối chứ!', cuoi: 'Con lên đầu mình ngồi nhé!', cuoi2: 'Đoàn diễu hành đi một vòng nào!',
  };
  const story = h => `${h} ơi, con dẫn đoàn diễu hành giúp cô nhé!`, end = 'Con sâu chở được bao nhiêu câu hay! Con xếp câu giỏi quá!';

  // ---------- từ gây nhiễu: sai rõ với tranh, không tạo câu dữ
  const MEN = ['bố', 'mẹ', 'bà', 'bé'], BEAST = ['mèo', 'chó', 'gà', 'bò'];
  function bads(q, i) {
    const w = q.w[i], no = x => x.filter(y => !q.w.includes(y)), live = MEN.concat(BEAST).includes(q.w[q.w.length - 1]);
    if (w === 'ở trên') return ['ở dưới']; if (w === 'ở dưới') return ['ở trên'];
    if (w === 'bàn') return ['mũ'];      // tránh “bàn sách”, “bóng bàn” nghe vẫn có nghĩa
    if (w === 'đỏ') return ['xanh']; if (w === 'xanh') return ['đỏ'];
    if (MEN.includes(w) && i !== q.w.length - 1) return no(MEN);
    if (BEAST.includes(w) && (i !== q.w.length - 1 || q.kind === 'duoi')) return no(BEAST);
    if (q.r[i] === 'lam') return no(live || q.kind === 'an' ? ['đọc', 'đội'] : ['đọc', 'đội', 'bế']);
    return no(['sách', 'bóng', 'mũ']);
  }
  const okSeq = (q, s) => q.ans.some(a => a.length === s.length && a.every((x, i) => x === s[i]));
  const near = (q, s) => q.ans.map(a => [a, a.filter((x, i) => x === s[i]).length]).sort((a, b) => b[1] - a[1])[0][0];
  const diff = (a, b) => a.w.length === b.w.length ? a.w.map((x, i) => i).filter(i => a.w[i] !== b.w[i]) : [], nears = q => D.filter(z => z !== q && z.kind === q.kind && diff(q, z).length === 1);

  // ---------- con sâu: đầu quay về bên trái, nhìn ra phía bé
  const GR = ['#9be04f', '#ffcb3d', '#6cc4f7', '#ff93bd', '#b291f2'], PET = ['#ff7aa2', '#ffffff', '#ffb347', '#c79bff', '#ff7a6b'];
  const flower = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) p.ball(x + Math.cos(i * 1.257) * r, y + sin(i * 1.257) * r, z, r * .72, c, { seg: 7, sz: .5, flat: 1 }); p.ball(x, y, z + r * .3, r * .6, '#ffd23f', { seg: 7, sz: .6, flat: 1 }); };
  const crown = (p, y) => { p.cyl(0, y, 0, .72, .2, '#4fae55', { seg: 12 }); for (let i = 0; i < 5; i++) flower(p, -.8 + i * .4, y + .34 - abs(i - 2) * .06, .45, .23, PET[i]); };
  const feet = (p, r = .55) => { for (const s of [-1, 1]) for (const z of [-.5, .5]) p.ball(s * r, .16, z, .24, '#ff8a5c', { seg: 7, sy: .75 }); };
  const HEAD = p => {
    feet(p, .6); p.ball(0, 1.6, 0, 1.45, '#7ed957', { seg: 18, top: '#a8ee80' });
    for (const s of [-1, 1]) { p.cyl(s * .6, 2.8, 0, .08, .95, INK, { seg: 6, rz: -s * .35 }); p.ball(s * .95, 3.75, 0, .27, '#ff7a7a', { seg: 9 }); p.ball(s * .5 - .15, 1.95, 1.2, .4, '#ffffff', { seg: 11, sz: .6 }); p.ball(s * .5 - .2, 1.93, 1.42, .2, INK, { seg: 9, sz: .5 }); p.ball(s * .5 - .13, 2.02, 1.53, .07, '#ffffff', { seg: 5 }); p.ball(s * .95 - .1, 1.35, 1.02, .22, '#ff9fb2', { seg: 8, sz: .5 }); }
    p.ball(-.15, 1.2, 1.28, .3, '#8d2f45', { seg: 10, sy: .7, sz: .4 }); p.ball(-.15, 1.1, 1.38, .17, '#ff7f93', { seg: 8, sy: .6, sz: .4 });
  };
  const qmark = (p, x, y, z, s) => { for (let i = 0; i < 9; i++) { const a = PI * (1 - i / 8 * 1.45); p.ball(x + Math.cos(a) * .42 * s, y + (1.25 + sin(a) * .42) * s, z, .15 * s, INK, { seg: 7, flat: 1 }); } p.cyl(x + .02 * s, y + .5 * s, z, .14 * s, .42 * s, INK, { seg: 8, flat: 1 }); p.ball(x, y + .16 * s, z, .18 * s, INK, { seg: 9, flat: 1 }); };
  const TAIL = k => p => { feet(p, .4); p.ball(0, .95, 0, .85, '#7ed957', { seg: 14 }); p.ball(.75, .75, 0, .45, '#7ed957', { seg: 10 }); p.cone(1.05, .6, 0, .28, .75, '#ff7a7a', { seg: 8, rz: -1.1 }); if (k) { p.cyl(0, 1.7, 0, .09, .6, '#c98a4b', { seg: 6 }); p.cyl(0, 2.95, 0, .85, .16, '#c98a4b', { rx: PI / 2, seg: 20 }); p.cyl(0, 2.95, .1, .74, .1, '#fffaf0', { rx: PI / 2, seg: 20, flat: 1 }); if (k === '.') p.ball(0, 2.95, .25, .33, INK, { seg: 12, flat: 1 }); else qmark(p, 0, 2.28, .27, .72); p.cyl(0, 2.95, -.1, .74, .1, '#fffaf0', { rx: PI / 2, seg: 20, flat: 1 }); if (k === '.') p.ball(0, 2.95, -.25, .33, INK, { seg: 12, flat: 1 }); } };
  // phông chữ dính dấu sắc, hỏi vào mũ (bố nhìn như bỗ), nên dấu trên ê, ô được vẽ riêng, tách hẳn khỏi mũ. tach: chữ → [trước, chữ có mũ, sau, dấu]
  const DAU = Object.fromEntries([['\u0301', 'M34 74L66 28'], ['\u0309', 'M34 30Q52 6 65 25Q71 42 51 52V74']].map(([k, d]) => [k, `<svg viewBox="0 0 100 100"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${k === '\u0309' ? 19 : 25}" stroke-linecap="round" stroke-linejoin="round"/></svg>`]));
  const tach = w => { const i = [...w].findIndex(c => /[ếốấểổẩ]/i.test(c)); if (i < 0) return null; const c = w[i].normalize('NFD'); return [w.slice(0, i), (c[0] + c[1]).normalize('NFC'), w.slice(i + 1), c[2]]; };
  const chu = (p, y, z, w, o) => { const t = tach(w); p.sign(0, y, z, t ? t[0] + t[1] + t[2] : w, o); if (!t) return; const c = C.atlas.c, f = .72 * o.h; c.font = '700 100px "Baloo 2","Nunito",Arial,sans-serif'; const em = (x, k) => c.measureText(x).width / 100 + .03 * k; p.sign((em(t[0], t[0].length) + em(t[1], 0) / 2 - em(t[0] + t[1] + t[2], w.length) / 2 + .17) * f, y + o.h * .4 + .41 * f, z + .01, DAU[t[3]], { w: .32 * f, h: .32 * f, bg: 'none', board: false }); };
  const viet = s => { const t = tach(s); return t ? `${t[0]}<span style="position:relative">${t[1]}${DAU[t[3]].replace('<svg', '<svg style="position:absolute;right:-.1em;top:.1em;width:.32em;height:.32em"')}</span>${viet(t[2])}` : s; };      // nhãn chữ
  const wide = w => w.length > 5 ? 3.35 : 2.6, TOP = 3.72;
  // một đốt: thân, bốn chân, tấm bảng đội trên lưng (mặt sau vẽ hoa, để không lúc nào câu bị đọc ngược)
  const seg = (w, c, o = {}) => p => {
    const W = o.w || wide(w); feet(p); p.ball(0, 1.12, 0, 1.05, c, { seg: 14 }); p.ring(0, 1.12, 0, 1.04, .09, '#ffffff', { ry: PI / 2, seg: 18 }); for (const s of [-1, 1]) p.box(s * .5, 1.8, 0, .13, .6, .13, '#c98a4b');
    p.box(0, 2.3, 0, W + .22, 1.45, .16, '#7a5236'); chu(p, 2.38, .16, o.cap ? cap(w) : w, { w: W, h: 1.3, board: false, bg: o.cap ? '#fff3a8' : '#fffaf0' }); p.at(0, 0, 0, PI, q => { for (let i = -1; i <= 1; i++) flower(q, i * .85, 3.02, .1, .26, PET[i + 1]); }); if (o.hat) crown(p, TOP);
  };
  const babe = (n, t) => p => p.at(0, 0, 0, 0, q => { q.at(-(n + 1) * .72, 0, 0, 0, HEAD, .52); for (let i = 0; i < n; i++) q.ball((i - (n - 1) / 2) * 1.05 + .1, .5, 0, .58, GR[i % 5], { seg: 11 }); q.at((n + 1) * .6 + .1, 0, 0, 0, TAIL(t), .55); });   // sâu con chở sẵn cả câu

  // ---------- khung tranh vàng trên xe, người và vật trong tranh sống
  const FY = 1.75, FRAME = p => {
    p.box(0, .5, 0, 9.4, 1.2, 2.7, '#8a6be0'); p.box(0, .5, 1.36, 9.4, .25, .06, '#ffd23f'); for (let i = 0; i < 8; i++) flower(p, -4.05 + i * 1.157, 1.2, 1.4, .2, PET[i % 5]);
    for (const x of [-3.3, 3.3]) for (const s of [-1, 1]) { p.cyl(x, .55, s * 1.4 - .12, .55, .24, INK, { rx: PI / 2, seg: 14 }); p.cyl(x, .55, s * 1.4 + (s > 0 ? .12 : -.22), .25, .1, '#ffd23f', { rx: PI / 2, seg: 10 }); }
    p.box(0, 1.65, 0, 9.4, .12, 2.7, '#8fd977'); p.box(0, FY, -1.25, 9, 4.7, .12, '#a9e2ff', { top: '#e4f7ff', flat: 1 }); p.ball(-2.6, FY, -1.18, 2.2, '#b4e592', { seg: 14, sy: .45, sz: .03, flat: 1 }); p.ball(2.4, FY, -1.17, 2.6, '#a3dc7e', { seg: 14, sy: .5, sz: .03, flat: 1 });
    for (const s of [-1, 1]) { p.box(s * 4.7, 1.55, 1.1, .5, 5.1, .4, '#ffc62e'); p.box(s * 4.6, FY, 0, .14, 4.7, 2.4, '#c9efff'); } p.box(0, 6.4, 1.1, 9.9, .5, .4, '#ffc62e'); p.box(0, 1.5, 1.1, 9.9, .34, .4, '#ffc62e'); p.box(0, 6.4, 0, 9.3, .12, 2.6, '#ffdf7a');
    for (const s of [-1, 1]) for (const y of [1.65, 6.65]) p.ball(s * 4.7, y, 1.3, .38, '#ff7a6b', { seg: 9 });
  };
  const LOOK = {
    'bé': { kind: 'kid', top: '#ffd23f', bottom: '#4b78c8', hair: '#4a3428', s: .84 }, 'mẹ': { kind: 'woman', top: '#ff8fb8', hair: '#6b3f22', s: 1.18, extraHead(p) { p.ball(0, .3, -.32, .58, '#6b3f22', { seg: 10, sy: 1.35, sz: .6 }); } }, 'bà': { kind: 'grandma', top: '#a988e8', s: 1.1 },
    'bố': { kind: 'man', top: '#5aa9f5', bottom: '#3b4a78', hair: '#2f2a3a', s: 1.24, extraHead(p) { for (const s of [-1, 1]) p.ball(s * .12, .41, .59, .13, '#2f2a3a', { seg: 7, sy: .45, sz: .5 }); } },
  };
  const HAT = { 'đỏ': '#f2384f', 'xanh': '#2f7ff0' };
  // con vật bốn chân đứng ngang, d = 1 quay sang phải, -1 quay sang trái; mặt vẫn thấy được
  const FURS = { 'mèo': ['#ffab4d', '#fff0dc'], 'chó': ['#a9693a', '#f7dfbd'], 'bò': ['#ffffff', '#ffb9c6'] };
  const thu = (k, d) => p => {
    if (k === 'gà') {
      const c = '#e06a2c'; for (const x of [-.12, .16]) { p.cyl(d * x, 0, x, .06, .5, '#ffb52e', { seg: 5 }); p.box(d * (x + .1), 0, x, .34, .07, .24, '#ffb52e'); } p.ball(0, .95, 0, .72, c, { seg: 12, sy: .82, sz: .75 }); p.ball(-d * .08, 1, .46, .42, '#f59a4a', { seg: 9, sy: .7, sz: .4 });
      for (let i = 0; i < 4; i++) p.ball(-d * (.75 + i * .06), 1.15 + i * .2, (i - 1.5) * .1, .2, ['#2f8f6b', '#2b6f8f', '#7a3fb0', '#2f8f6b'][i], { seg: 7, sy: 2.2, sz: .5, rz: d * (.95 - i * .22) });
      p.cyl(d * .42, 1.2, 0, .36, .6, c, { r2: .27, seg: 10 }); p.at(d * .5, 1.98, 0, d * .8, q => { q.ball(0, 0, 0, .36, c, { seg: 11 }); q.cone(0, -.06, .3, .13, .34, '#ffc62e', { seg: 7, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .17, .08, .29, .07, INK, { seg: 6 }); for (let i = 0; i < 3; i++) q.ball(0, .4 + (i === 1 ? .08 : 0), .16 - i * .16, .14, '#f2384f', { seg: 7 }); q.ball(0, -.28, .3, .12, '#f2384f', { seg: 7, sy: 1.3 }); }); return;
    }
    const [c, m] = FURS[k], cow = k === 'bò', L = cow ? 1.12 : .92; for (const x of [-.55, .5]) for (const z of [-.3, .3]) { p.cyl(d * x * L, .08, z, .16, .72, c, { seg: 7 }); p.ball(d * x * L, .1, z + .03, .19, cow ? '#5b4a44' : m, { seg: 7, sy: .6 }); }
    p.ball(0, 1.02, 0, L, c, { seg: 14, sy: .56, sz: .54 }); if (cow) for (const [x, y, r] of [[-.5, 1.2, .3], [.2, 1.05, .34]]) p.ball(d * x, y, .3, r, '#4a3a38', { seg: 9, sz: .72 }); if (k === 'mèo') for (let i = 0; i < 3; i++) p.box(d * (-.45 + i * .3), 1.15, .42, .1, .32, .1, '#e0762a', { rx: -.4 });
    if (k === 'mèo') for (let i = 0; i < 6; i++) p.ball(-d * (.85 + sin(i * .5) * .3), 1.1 + i * .17, 0, .13, i > 4 ? m : c, { seg: 7 }); else if (cow) { p.cyl(-d * 1.1, .55, 0, .05, .7, c, { seg: 5, rz: -d * .12 }); p.ball(-d * 1.12, .5, 0, .14, '#4a3a38', { seg: 6, sy: 1.5 }); } else p.ball(-d * .95, 1.45, 0, .13, c, { seg: 7, sy: 2.6, rz: d * .5 });
    p.at(d * .88 * L, 1.62, .08, d * .75, q => {
      q.ball(0, 0, 0, .54, c, { seg: 13 }); q.ball(0, -.17, .42, cow ? .34 : .25, m, { seg: 10, sy: .72, sz: .7 }); q.ball(0, -.06, cow ? .66 : .6, .08, cow ? '#d46a80' : INK, { seg: 7 }); q.box(0, -.3, .57, .2, .04, .05, '#a8434f');
      for (const s of [-1, 1]) { q.ball(s * .22, .1, .46, .09, INK, { seg: 8 }); q.ball(s * .22 + .03, .14, .54, .03, '#ffffff', { seg: 5 }); if (k === 'mèo') { q.cone(s * .32, .34, 0, .2, .42, c, { seg: 4, rz: -s * .2 }); for (const y of [-.12, -.22]) q.box(s * .42, y, .42, .36, .025, .025, '#8f6a4a', { rz: s * .15 }); } else if (k === 'chó') q.ball(s * .52, -.05, 0, .19, '#7a4526', { seg: 8, sy: 2, rz: s * .15 }); else { q.ball(s * .6, .12, -.02, .2, '#4a3a38', { seg: 8, sy: .6, sz: .5 }); q.cone(s * .3, .42, 0, .1, .4, '#f4e3bd', { seg: 6, rz: -s * .4 }); } }
    });
  };
  const book = p => { for (const s of [-1, 1]) { p.box(s * .34, 0, 0, .68, .86, .07, '#ff5a4d', { ry: s * .4 }); p.box(s * .33, .04, -.09, .62, .78, .06, '#ffffff', { ry: s * .4 }); } p.box(0, 0, .14, .08, .86, .07, '#c93a35'); for (const s of [-1, 1]) p.ball(s * .36, .45, .02, .14, '#ffd23f', { seg: 7, sz: .6 }); };
  const ball = p => { p.ball(0, 0, 0, .42, '#ffffff', { seg: 14 }); for (let i = 0; i < 7; i++) { const a = i * 1.047; p.ball(i < 6 ? Math.cos(a) * .33 : 0, i < 6 ? sin(a) * .33 : 0, i < 6 ? .19 : .33, .12, INK, { seg: 6, flat: 1 }); } };
  const basket = p => { p.cyl(0, 0, 0, .34, .42, '#d9a45f', { r2: .46, seg: 10 }); p.ring(0, .45, 0, .4, .05, '#a8703a', { seg: 14 }); p.ball(-.15, .5, .1, .19, '#ff4d4d', { seg: 7 }); p.ball(.17, .5, .1, .19, '#ff9a2e', { seg: 7 }); p.ball(0, .55, -.12, .19, '#6cc95a', { seg: 7 }); };
  const stall = p => { for (const s of [-1, 1]) p.cyl(s * 1.45, 0, -.3, .09, 3, '#a8703a', { seg: 6 }); p.box(0, 0, 0, 3.2, 1.05, 1, '#d98f52'); for (let i = 0; i < 9; i++) p.ball(-1.3 + (i % 5) * .65, 1.2 + (i > 4 ? .25 : 0), i > 4 ? -.2 : .2, .27, ['#ff4d4d', '#ff9a2e', '#ffd92e', '#6cc95a', '#b06fd8'][i % 5], { seg: 8 }); p.awning(0, 2.75, -.6, 3.5, 1.6); };
  const table = p => { p.soft(0, 1.72, 0, 4.4, .24, 1.9, '#d98f52', { b: .08 }); for (const x of [-1.9, 1.9]) for (const z of [-.7, .7]) p.cyl(x, 0, z, .13, 1.75, '#a8653a', { seg: 7 }); };
  const goal = p => { for (const z of [-.8, .8]) p.cyl(0, 0, z, .08, 1.9, '#ffffff', { seg: 6 }); p.cyl(0, 1.85, -.8, .08, 1.6, '#ffffff', { rx: PI / 2, seg: 6 }); for (let i = 0; i < 4; i++) p.box(.3, .2 + i * .45, 0, .04, .04, 1.6, '#e8f4ff'); };
  const grass = p => { for (let i = 0; i < 9; i++) p.cone((i % 5 - 2) * .22, 0, (i > 4 ? .2 : -.1), .13, .7 + (i * 7 % 4) * .13, i % 2 ? '#3fae4f' : '#57c560', { seg: 5, rz: (2 - i % 5) * .16 }); };
  const fish = p => { p.cyl(0, 0, 0, .95, .1, '#ffffff', { seg: 18 }); p.ball(0, .32, 0, .56, '#4aa8e8', { seg: 12, sy: .45, sz: .5 }); p.cone(-.85, .32, 0, .3, .45, '#2f86cc', { seg: 5, rz: -PI / 2 }); p.ball(.32, .42, .2, .07, INK, { seg: 6 }); };

  const ZOOM = { doc: 1.35, da: 1.12, be: 1.2, mu: 1.18, cho: 1.12, an: 1.2, duoi: 1.2, vitri: 1.08, choan: 1.12, va: 1.04 };
  // dựng một bức tranh sống vào nhóm root; trả hàm cử động theo giây. x -4..4, y từ sàn tranh
  function canh(q, root) {
    const T = window.THREE, tick = [], put = (f, x, y, z = 0, s = 1) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); g.scale.setScalar(s); root.add(g); return g; };
    const man = (k, x, ry = 0, o = {}) => { const v = C.villager({ ...LOOK[k], ...(o.s ? { s: LOOK[k].s * o.s } : {}), ...(o.hat ? { extraHead(p) { if (LOOK[k].extraHead) LOOK[k].extraHead(p); p.cyl(0, .84, 0, 1.05, .1, o.hat, { seg: 20 }); p.ball(0, .9, 0, .64, o.hat, { seg: 14, sy: .85 }); p.cyl(0, .92, 0, .67, .16, '#ffffff', { seg: 16 }); } } : {}) }), h = new T.Group(); h.add(v.g); h.position.set(x, 0, o.z || 0); h.rotation.y = ry; root.add(h); v.h = h; v.s = LOOK[k].s * (o.s || 1); v.add = (f, a, b, c, s = 1) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(a, b, c); g.scale.setScalar(s); v.g.add(g); return g; }; tick.push(t => { v.pose(o.anim || 'idle', t + x); if (o.do) o.do(v, t + x); }); return v; };
    const arms = (a, z = 0) => v => { v.J.armL.rotation.x = v.J.armR.rotation.x = a; v.J.armL.rotation.z = -z; v.J.armR.rotation.z = z; }, A = q.w[0], Z = q.w[q.w.length - 1];
    const read = (k, x) => man(k, x, 0, { do: (v, t) => { arms(-1.15, .12)(v); v.J.head.rotation.x = .16; v.J.head.rotation.y = sin(t * .9) * .16; } }).add(book, 0, 1.02, .92);
    const kick = (k, x, d) => man(k, x, d * .95, { do: (v, t) => { const u = mod(t - x, 2.4), a = d > 0 ? u : u - 1.2, f = a > -.35 && a < .35 ? Math.cos(a / .35 * PI / 2) : 0; v.J.legR.rotation.x = -f * 1.3; v.J.armL.rotation.x = -f; v.J.armR.rotation.x = f * .8; } });
    const roll = (x0, x1) => { const b = put(ball, x0, .42, .55, 1.1); tick.push(t => { const u = mod(t, 2.4) / 1.2, k = u < 1 ? u : 2 - u; b.position.x = x0 + (x1 - x0) * k; b.position.y = .46 + sin(k * PI) * .9; b.rotation.z = -k * 7; }); };
    const shop = (k, x) => man(k, x, .75, { do: (v, t) => { v.J.legL.rotation.x = sin(t * 6) * .5; v.J.legR.rotation.x = -sin(t * 6) * .5; v.J.armL.rotation.x = -.9; v.h.position.x = x + sin(t * .8) * .18; } }).add(basket, .5, .62, .72, .95);
    const beast = (k, x, y, d, s, f) => { const g = put(thu(k, d), x, y, 0, s); if (f) tick.push(t => f(g, t)); return g; }, eat = d => (g, t) => { g.rotation.z = -d * (.2 + abs(sin(t * 3.4)) * .13); };
    if (q.kind === 'doc') read(A, 0);
    else if (q.kind === 'da') { kick(A, -2.2, 1); roll(-1.2, 2.7); put(goal, 3.5, 0, 0); }
    else if (q.kind === 'be') { const v = man(A, 0, 0, { s: 1.12, do: (v, t) => { arms(-1.25, .15)(v); v.h.rotation.z = sin(t * 1.6) * .05; } }); if (Z === 'bé') { const b = C.villager({ ...LOOK['bé'], s: .5 }); b.g.position.set(.25, .5, .78); const h = new T.Group(); h.position.set(.05, 0, 0); h.add(b.g); v.g.add(h); tick.push(t => { b.pose('idle', t); b.J.armL.rotation.z = 1.9 + sin(t * 4) * .3; b.g.position.y = .5; }); } else v.add(thu('mèo', 1), -.08, .72, .82, .66); }
    else if (q.kind === 'mu') man(A, 0, 0, { s: A === 'bé' ? 1.25 : 1.05, hat: HAT[Z], do: (v, t) => { v.J.armL.rotation.z = 2.35 + sin(t * 3) * .12; v.h.rotation.y = sin(t * 1.1) * .3; } });
    else if (q.kind === 'cho') { shop('mẹ', -2); put(stall, 1.9, 0, -.2); }
    else if (q.kind === 'an') { if (Z === 'cá') { beast('mèo', -1.1, 0, 1, 1.3, eat(1)); put(fish, 1.6, 0, .2, 1.15); } else { beast('bò', -.9, 0, 1, 1.35, eat(1)); put(grass, 1.7, 0, .2, 1.4); put(grass, 2.8, 0, -.3, 1.2); } }
    else if (q.kind === 'duoi') { [0, 1, 2].forEach(i => { const g = put(p => p.bush(0, 0, .8), 0, 0, -.8); tick.push(t => { g.position.x = 4 - mod(t * 3.6 + i * 2.7, 8.1); }); }); const run = (o, k) => (g, t) => { g.position.y = abs(sin(t * 9 + o)) * .35; g.rotation.z = sin(t * 9 + o) * .13 - .05; g.position.x = k + sin(t * 1.7 + o) * .15; }; beast(A, -2, 0, 1, 1.15, run(0, -2)); beast(Z, 1.9, 0, 1, 1.05, run(1.6, 1.9)); }
    else if (q.kind === 'vitri') { put(table, 0, 0, 0); const up = q.w[1] === 'ở trên'; beast(A, -.1, up ? 1.95 : 0, 1, up ? 1.05 : .84, (g, t) => { g.rotation.z = sin(t * 2) * .04; }); }
    else if (q.kind === 'choan') { const v = man(A, -2.4, .95, { do: (v, t) => { v.J.armL.rotation.x = -1; v.J.armR.rotation.x = -.9 - abs(sin(t * 2.4)) * .7; } }), b = q.w[2]; v.add(p => { p.ball(0, .2, 0, .36, '#ffffff', { seg: 12, sy: .7 }); p.cyl(0, .3, 0, .3, .1, '#f0a020', { seg: 12 }); }, .42, .72, .66); put(p => { for (let i = 0; i < 12; i++) p.ball((i * 37 % 13) / 10 - .6, .07, (i * 53 % 10) / 10 - .3, .09, '#f0a020', { seg: 5 }); }, .1, 0, .3); beast(b, b === 'gà' ? 2 : 2.2, 0, -1, b === 'gà' ? 1.35 : 1.15, eat(-1)); }
    else if (Z === 'đi chợ') { shop('bà', -3.2); shop('bé', -1.2); put(stall, 2.4, 0, -.3); } else if (Z === 'đá bóng') { kick('bố', -2.9, 1); kick('bé', 2.8, -1); roll(-1.9, 1.9); } else { read('mẹ', -1.7); read('bé', 1.7); }
    return t => tick.forEach(f => f(t));
  }

  async function steps(m, lv) {
    const W = C.W, H = C.player, NEW = C.blocks.post; let K = C.blocks.music;                        // K: khu đang đứng
    const ZW = 3.4, ZP = 5.6, ZL = 11.3, PIT = 3.5, TL = 3.2, SH = { y: 2.4, yaw: 0, dist: 23.5, pitch: .57 }, at = () => ({ x: K.x, z: K.z + 9.5 }), shot = () => ({ x: K.x, z: K.z + 6.1, ...SH }), mshot = { x: 0, z: -3.4, ...SH };
    const free = () => { m.shot(null); while (H.frozen) C.freeze(false); }, hold = () => { if (!H.frozen) C.freeze(true); };

    // ---------- các phần của đoàn sâu: mỗi phần tự chạy tới chỗ của mình (to), đi theo bé (lead), bám theo vết đường đi (off) hay gắn vào một điểm (pin)
    const parts = new Set(); let trail = null; const S0 = { x: 0, z: 0, dx: -1, dz: 0 };
    const part = (paint, x, z) => {
      const r = m.prop(() => { }, x, 0, z), o = { g: r.g, x, z, y: 0, up: 0, yaw: 0, tilt: 0, to: null, seed: Math.random() * 6, v: 11, draw(f) { [...o.g.children].filter(k => k !== o.keep).forEach(k => { o.g.remove(k); k.traverse(n => n.geometry && n.geometry.dispose()); }); const p = new C.Paint(); f(p); o.g.add(p.mesh()); }, kill() { parts.delete(o); r.remove(); } };
      o.draw(paint); parts.add(o); return o;
    };
    const back = off => { let ax = H.x, az = H.z; for (let i = trail.length - 1; i >= 0; i--) { const b = trail[i], d = hyp(b.x - ax, b.z - az); if (d > .001) { S0.dx = ax - b.x; S0.dz = az - b.z; if (off <= d) { S0.x = ax + (b.x - ax) * off / d; S0.z = az + (b.z - az) * off / d; return S0; } off -= d; } ax = b.x; az = b.z; } S0.x = ax; S0.z = az; return S0; };
    const go = (t, dt) => {
      if (trail) { const l = trail[trail.length - 1]; if (hyp(H.x - l.x, H.z - l.z) > .3) trail.push({ x: H.x, z: H.z }); }
      for (const o of parts) {
        let run = 0, yaw = 0; if (o.pin) { const a = o.pin(), k = Math.min(1, dt * 14); o.x += (a.x - o.x) * k; o.z += (a.z - o.z) * k; o.y += (a.y - o.y) * k; o.g.position.set(o.x, o.y + .14, o.z); continue; } if (o.free) continue;
        if (trail && o.off != null) { const a = back(o.off); run = hyp(a.x - o.x, a.z - o.z) > .01; o.x = a.x; o.z = a.z; yaw = Math.atan2(a.dz, -a.dx); if (o.mat && Math.cos(yaw) < 0) yaw += PI; }
        else { const g = o.lead ? H : o.to; if (g) { const d = hyp(g.x - o.x, g.z - o.z), s = o.lead ? 2.3 : .02; if (d > s) { const q = Math.min(d - s, dt * (o.lead ? Math.max(3, d * 4) : o.v) * (C.auto ? 4 : 1)); o.x += (g.x - o.x) / d * q; o.z += (g.z - o.z) / d * q; run = d > s + .15; } } }
        let e = mod(yaw - o.yaw + PI, 2 * PI) - PI; o.yaw += e * Math.min(1, dt * 7); o.y += (o.up - o.y) * Math.min(1, dt * 9); const b = o.stiff ? 0 : run ? abs(sin(t * 10 + o.seed)) * .28 : o.vui ? abs(sin(t * 7 + o.seed)) * .5 : abs(sin(t * 2 + o.seed)) * .05;
        o.g.position.set(o.x, .14 + o.y + b, o.z); o.g.rotation.set(0, o.yaw, o.tilt + (run && !o.stiff ? sin(t * 10 + o.seed) * .06 : 0));
      }
    }; W.ticks.add(go); m.clean(() => W.ticks.delete(go));

    // ---------- khung tranh
    const khung = part(FRAME, K.x + 24, K.z - .3), pic = new window.THREE.Group(); khung.stiff = khung.mat = true; khung.v = 14; pic.position.set(0, FY + .02, 0); khung.g.add(pic); khung.keep = pic; let live = null;
    const song = t => { if (live) live(t); }; W.ticks.add(song); m.clean(() => W.ticks.delete(song));
    const wipe = () => { live = null; [...pic.children].forEach(k => { pic.remove(k); k.traverse(n => n.geometry && n.geometry.dispose()); }); };
    const show = q => { wipe(); live = canh(q, pic); live(C.now); const to = ZOOM[q.kind] || 1.1; pic.scale.setScalar(.01); G.sfx('pop'); m.tween(350, u => pic.scale.setScalar(Math.max(.01, u * to))).catch(() => { }); };

    // ---------- con sâu
    const head = part(HEAD, K.x - 20, K.z + ZW), tail = part(TAIL(''), K.x + 20, K.z + ZW); let segs = [];
    const seat = (i, n) => ({ x: K.x + (i - (n - 1) / 2) * PIT, z: K.z + ZW }), row = n => { const a = seat(0, n), b = seat(n - 1, n); head.to = { x: a.x - TL, z: a.z }; tail.to = { x: b.x + TL, z: b.z }; khung.to = { x: K.x, z: K.z - .3 }; }, aside = () => { head.to = { x: K.x - 9.4, z: K.z + .6 }; tail.to = { x: K.x - 6.9, z: K.z + .2 }; khung.to = { x: K.x, z: K.z - .3 }; };
    const don = () => { segs.forEach(s => s.kill()); segs = []; tail.draw(TAIL('')); }, dot = (w, c, x, z, o) => { const s = part(seg(w, GR[c % 5], o), x, z); s.w = w; s.c = c; s.mat = true; s.set = v => s.draw(seg(w, GR[c % 5], v)); return s; };
    const nhun = async (s, line) => { s.up = .9; s.vui = 1; try { await m.say(line); } finally { s.up = 0; s.vui = 0; } };                                  // đốt nhún lên trong lúc đọc
    // sâu đủ câu: chữ đầu viết hoa, có mũ hoa, đuôi có dấu chấm, cả đoàn nhún nhảy và đọc cả câu
    const xong = async (line, more) => { segs.forEach((s, i) => { if (!i) s.set({ cap: 1, hat: 1 }); s.vui = 1; s.up = 0; }); row(segs.length); tail.draw(TAIL('.')); head.vui = tail.vui = 1; G.sfx('star'); await m.say(line); if (more) { await nhun(segs[0], P.cap); await nhun(tail, P.dot); } [head, tail, ...segs].forEach(s => { s.vui = 0; }); };
    // bé lướt ngang qua bằng cần điều khiển thì không tính, phải đứng lại trên ô
    const dung = async s => { const t0 = C.now; while (C.now - t0 < .4 && H.v > 2) { await m.nap(25); if (hyp(H.x - s.x, H.z - s.z) > s.r) return false; } return true; };
    // ô dấu tích chỉ hiện khi đã xếp đủ
    const tick = on => { const s = W.pads.find(p => p.o.html === '✔'); if (!s || !s.off === on) return; s.off = !on; s.lab.hide = !on; s.pad.g.visible = on; if (on) G.sfx('star'); };
    const slotPad = (api, x, fn, c) => { const s = api.pad(x - K.x, ZP - 9.5, '', async s => { if (await dung(s)) fn(); }, { color: c || '#fff3a8', y: .2, r: 1.5 }); return s; }, homePad = (api, x, fn) => api.pad(x, ZL - 9.5, '', async s => { if (await dung(s)) fn(); }, { color: '#cdeaff', y: 2.2, r: 1.6 });
    const hx = (k, n) => (k - (n - 1) / 2) * (n > 4 ? 3.8 : n > 3 ? 4.3 : 5); let told = 0;

    // ---------- 1. DẪN ĐỐT VÀO CHỖ. have: từ có sẵn (null = trống), tray: các đốt rời; swap: từ mới thay chỗ từ cũ
    async function dan(q, o) {
      const n = o.have.length, big = o.big, label = (w, i) => big && !o.swap && (w === q.w[0] || (o.key === 'dien' && o.have[0] === null && i == null));             // thiếu từ đầu thì đốt nào cũng viết hoa, khỏi lộ
      if (o.moi) await o.moi(); else { don(); show(q); } row(n); if (big) tail.draw(TAIL('.'));
      const fix = o.swap ? segs : o.have.map((w, i) => w && dot(w, i, K.x + 16, K.z + ZW, { cap: big && !i })), S = o.have.map(() => null); let ws = G.shuffle([...o.tray]); for (let i = 0; i < 30 && ws.length > 2 && q.ans.some(a => ws.filter(w => a.includes(w)).join() === a.join()); i++) ws = G.shuffle([...o.tray]);
      const T = ws.map((w, k) => ({ w, home: { x: K.x + hx(k, ws.length), z: K.z + ZL }, s: dot(w, n + k, K.x + (k % 2 ? 17 : -17), K.z + ZL, { cap: label(w) }) })); let held = null, ready = false;
      const seq = () => S.map((k, i) => (k != null ? T[k].w : o.have[i])), full = () => (o.swap ? S.some(k => k != null) : seq().every(Boolean));
      const sync = () => { T.forEach((t, k) => { const i = S.indexOf(k); t.s.lead = held === k; t.s.to = i >= 0 ? seat(i, n) : t.home; if (o.swap && !!t.s.hoa !== (i === 0)) { t.s.hoa = i === 0; t.s.set({ cap: t.s.hoa }); } }); fix.forEach((s, i) => { if (s) { s.to = seat(i, n); s.g.visible = S[i] == null; } }); if (ready) tick(full()); };
      const clear = () => { S.fill(null); held = null; sync(); }, say = w => { G.say(w); }, set = l => { S.fill(null); held = null; const used = []; l.forEach((w, i) => { if (w === o.have[i]) return; const k = T.findIndex((t, j) => t.w === w && !used.includes(j)); used.push(k); S[i] = k; }); sync(); };
      const near1 = seq0 => { const best = near(q, seq0); return [best, seq0.findIndex((w, k) => w !== best[k])]; }, who = i => (S[i] != null ? T[S[i]].s : fix[i]);
      const wrongSeq = () => { if (o.swap) { const s = [...o.have]; s[o.at] = o.tray.find(w => w !== o.tray[0]); return s; } const e = o.have.map((x, i) => x === null ? i : -1).filter(i => i >= 0); if (e.length === 1) { const s = [...o.have]; s[e[0]] = T.find(t => t.w !== q.w[e[0]]).w; return s; } const s = [...q.w]; [s[0], s[1]] = [s[1], s[0]]; return s; };
      await m.make({
        key: `${o.key}-${q.id}${o.swap ? '-' + o.old.id : ''}`, label: o.label, at: at(), shot: mshot, okAt: [10.5, 4.6],
        build(api) {
          T.forEach((t, k) => homePad(api, hx(k, T.length), () => { const here = held !== k && !S.includes(k); if (here) say(t.w); held = here ? k : null; sync(); }));
          o.have.forEach((w, i) => { if (w && !o.swap) return; slotPad(api, seat(i, n).x, () => { const was = S[i]; if (held != null) { if (o.swap) S.fill(null); S[i] = held; held = null; say(T[S[i]].w); } else if (was != null) { S[i] = null; held = was; say(T[was].w); } else if (o.have[i]) say(o.have[i]); sync(); }); }); sync();
        },
        check: () => okSeq(q, seq()) || { s: seq() }, reset: clear, wrong: () => set(wrongSeq()),
        solve: async fast => { if (fast) return set(q.w); clear(); for (let i = 0; i < n; i++) if (q.w[i] !== o.have[i]) { S[i] = T.findIndex((t, k) => t.w === q.w[i] && !S.includes(k)); sync(); await m.say(q.w[i]); await m.nap(300); } },
        ask: async again => { ready = true; tick(full()); await m.say(o.ask); if (!again && !told) { told = 1; await m.say(o.swap ? [N.dan, N.thay] : [N.dan, N.dan2], 'sau'); } },
        explain: async r => { if (o.swap) { const i = r.s.findIndex((w, k) => w !== o.have[k]); await nhun(who(i), r.s[i]); return nhun(who(o.at), ROLE[q.r[o.at]]); } const [, i] = near1(r.s); await m.say(P.hear); for (let k = 0; k < n; k++) await nhun(who(k), r.s[k]); await nhun(who(i), i === 0 && big && o.key === 'xep' ? P.hoaDau : ROLE[q.r[i]]); },
        brief: () => m.say(q.say),
        after: async () => { const s = seq(), keep = s.map((w, i) => who(i)); [...T.map(t => t.s), ...fix].forEach(x => { if (x && !keep.includes(x)) x.kill(); }); keep.forEach((x, i) => { x.lead = false; x.to = seat(i, n); x.g.visible = true; }); segs = keep; await xong(cap(s.join(' ')) + '.', lv > 1 && o.key === 'xep'); },
      });
    }
    const dien = (q, i) => dan(q, { key: 'dien', label: `Tìm từ còn thiếu: ${q.say}`, big: 1, have: q.w.map((w, k) => k === i ? null : w), tray: [q.w[i], ...any(bads(q, i), 2)], ask: P.dien });
    const xep = (q, extra) => dan(q, { key: extra ? 'xepthua' : 'xep', label: `Xếp câu: ${q.say}`, big: lv === 1, have: q.w.map(() => null), tray: [...q.w, ...(extra ? [extra] : [])], ask: extra ? [P.xep, P.extra] : P.xep });
    // tranh đổi, dẫn đúng một từ mới tới thay từ cũ
    const doi = q => {
      const to = one(nears(q)), i = diff(q, to)[0], right = to.w[i], other = [...new Set([...G.shuffle(nears(q).flatMap(z => diff(q, z).map(k => z.w[k]))), ...G.shuffle(bads(to, i)), ...G.shuffle(bads(to, 0)), 'sách', 'bóng'])].filter(w => w !== right && !q.w.includes(w)).slice(0, 2);
      return dan(to, { key: 'doi', label: `Đổi một từ: ${q.say} thành ${to.say}`, swap: 1, old: q, at: i, have: q.w, tray: [right, ...other], ask: P.doi, moi: async () => { don(); show(q); hold(); m.shot(shot()); segs = q.w.map((w, k) => dot(w, k, K.x + 17 + k * 2, K.z + ZW, { cap: !k, hat: !k })); row(q.w.length); segs.forEach((s, k) => { s.to = seat(k, q.w.length); }); tail.draw(TAIL('.')); await m.say([P.old, q.say]); G.sfx('whoosh'); show(to); await m.nap(500); } });
    };

    // ---------- 2. GỌI TỪNG ĐỐT lên lưng sâu theo thứ tự
    async function goi(q, extra) {
      let luot = 0; const doc = async () => { const me = ++luot; await m.say(extra ? [P.xep, P.extra] : [P.xep, N.goi]); for (const s of W.pads.filter(x => x.o.w && !x.off).sort((a, b) => a.x - b.x)) { if (me !== luot) return; const g = s.lab.el.classList.contains('glow'); s.cls('glow', true); await m.say(s.o.w); s.cls('glow', g); } };      // bé chưa đọc thạo: đốt nào sáng lên thì nghe từ của đốt đó
      don(); show(q); const n = q.w.length, big = lv === 1; row(n); if (big) tail.draw(TAIL('.')); const ws = [...q.w.map((w, pos) => ({ w, pos })), ...(extra ? [{ w: extra }] : [])];
      await m.order({
        key: (extra ? 'goithua-' : 'goi-') + q.id, label: `Gọi từng từ thành câu: ${q.say}`, at: { x: K.x, z: K.z + 11 }, shot: { ...shot(), z: K.z + 7.4, dist: 24.5, pitch: .63 }, lift: false, gap: ws.length > 4 ? 4.5 : ws.length > 3 ? 5 : 6, items: ws.map((o, i) => ({ ...o, y: 2.4, color: '#cdeaff', build: p => p.at(0, .16, 0, 0, seg(o.w, GR[i % 5], { cap: big && !i })) })),
        ask: doc, explain: (o, p) => { luot++; return [o.w, p === 0 && big ? P.hoaDau : ROLE[q.r[p]]]; },
        placed: async (o, p) => { luot++; const s = W.pads.find(x => x.o === o || (x.o.w === o.w && x.o.build)), i = ws.findIndex(x => x.w === o.w), z = dot(o.w, i, s ? s.x : K.x, s ? s.z : K.z + 7, { cap: big && !p }); if (s) { s.cls('ok', false); s.pad.g.visible = false; } segs.push(z); z.to = seat(p, n); await m.say(o.w); },
        after: () => xong(q.say, lv === 2),
      });
    }

    // ---------- 3. MŨ HOA CHO CHỮ ĐẦU CÂU, DẤU CHẤM VÀO ĐUÔI
    async function ao(q) {
      don(); show(q); const n = q.w.length; segs = q.w.map((w, i) => dot(w, i, K.x + 16 + i * 2, K.z + ZW)); segs.forEach((s, i) => { s.to = seat(i, n); }); row(n);
      const base = K.z + ZL, mu = part(p => crown(p, 0), K.x - 4, base), cham = part(p => { p.ball(0, .45, 0, .45, INK, { seg: 14, top: '#5a4a86' }); for (const s of [-1, 1]) { p.ball(s * .15, .55, .38, .1, '#ffffff', { seg: 7 }); p.ball(s * .15, .55, .46, .05, INK, { seg: 5 }); } }, K.x + 4, base); let held = null, a = -1, d = -1, ready = false, be = [];
      const tren = y => ({ x: H.x, y, z: H.z }), over = (s, x, y, z = .35) => ({ x: s.x + x, y: s.y + y, z: s.z + z });
      mu.pin = () => (held === 'mu' ? tren(2.75) : a >= 0 ? over(segs[a], 0, TOP, -.1) : { x: K.x - 4, y: .75, z: base }); cham.pin = () => (held === 'cham' ? tren(2.75) : d === n ? over(tail, 0, 2.2) : d >= 0 ? over(segs[d], wide(q.w[d]) / 2 + .3, 2.1) : { x: K.x + 4, y: .75, z: base });
      const paint = () => { segs.forEach((s, i) => { if (!s.hoa !== !(a === i)) { s.hoa = a === i; s.set({ cap: s.hoa }); } }); if (ready) tick(a >= 0 && d >= 0); }, zero = () => { a = d = -1; held = null; paint(); };
      await m.make({
        key: 'ao-' + q.id, label: `Chữ hoa, dấu chấm: ${q.say}`, at: at(), shot: mshot, okAt: [10.5, 4.6],
        build(api) {
          const lay = k => () => { const same = held === k; held = same ? null : k; if (k === 'mu') a = -1; else d = -1; paint(); }; homePad(api, -4, lay('mu')); homePad(api, 4, lay('cham')); be = [-4, 4].map(x => api.prop(p => { p.cyl(0, 0, 0, .55, .72, '#c98a4b', { r2: .42, seg: 10 }); p.cyl(0, .66, 0, .72, .12, '#fffaf0', { seg: 14 }); }, x, .15, ZL - 9.5));
          for (let i = 0; i <= n; i++) slotPad(api, i < n ? seat(i, n).x : seat(n - 1, n).x + TL, () => {
            if (held === 'mu') { if (i < n) { a = i; held = null; G.say(q.w[i]); } else G.sfx('wrong'); } else if (held === 'cham') { d = i >= n - 1 ? n : i; held = null; G.sfx('pop'); } else if (a === i) { a = -1; held = 'mu'; } else if (d === i || (d === n && i >= n - 1)) { d = -1; held = 'cham'; } else if (i < n) G.say(q.w[i]); paint();
          }, i === n ? '#b7ec9c' : 0);
        },
        check: () => (a === 0 && d === n) || { a, d }, reset: zero, wrong: () => { a = 1; d = 0; held = null; paint(); }, solve: async fast => { zero(); a = 0; paint(); if (!fast) await nhun(segs[0], P.cap); d = n; paint(); if (!fast) await nhun(tail, P.dot); },
        ask: async () => { ready = true; tick(a >= 0 && d >= 0); await m.say([N.mu, N.cham]); }, explain: async r => { if (r.a > 0) await nhun(segs[r.a], P.only); if (r.a !== 0) await nhun(segs[0], P.cap); if (r.d !== n) await nhun(tail, P.dot); }, brief: () => m.say([P.cap, P.dot]), after: async () => { mu.kill(); cham.kill(); be.forEach(x => x.remove()); await xong(q.say); },
      });
    }

    // ---------- 4. CHỌN sâu con chở câu đúng với tranh
    async function chon(q) {
      don(); show(q); aside(); let op;
      if (lv === 1) op = [one(D.filter(z => z.kind !== q.kind && z.kind !== 'va' && z.w[0] !== q.w[0]))]; else { const b = D.find(z => z.kind === 'duoi' && q.kind === 'duoi' && z.w[0] === q.w[2] && z.w[2] === q.w[0]); op = [...(b ? [b] : []), ...G.shuffle(nears(q)).filter(z => z !== b)].slice(0, 2); if (op.length < 2) op.push(one(D.filter(z => z.kind !== q.kind && z.kind !== 'va' && !op.includes(z)))); }
      await m.choose({ key: 'chon-' + q.id, label: `Chọn câu đúng với tranh: ${q.say}`, at: { x: K.x, z: K.z + 10 }, shot: { ...shot(), z: K.z + 6.4 }, gap: op.length > 1 ? 7.4 : 8.4, options: [q, ...op].map(z => ({ z, ok: z === q, y: 2.7, html: `<span style="font-size:${op.length > 1 ? 37 : 44}px;padding:10px 0">${viet(z.say)}</span>`, cls: 'item', build: p => p.at(0, .16, 0, 0, babe(3, '')) })),
        ask: P.chon, explain: async o => { await m.say([P.chose, o.z.say]); const f = q.w.findIndex((w, i) => w !== o.z.w[i]); await m.say([P.look, ROLE[q.r[f]]]); }, brief: () => m.say(q.say), after: () => m.say(q.say) });
    }

    // ---------- 5. (mức 3) tìm đốt thừa: bước tới đốt nào thì đốt ấy nhấc lên
    async function thua(q) {
      don(); show(q); const i = 1 + (Math.random() * (q.w.length - 1) | 0), x = one(bads(q, i)), k0 = i + (Math.random() < .5 && i > 1 ? 0 : 1), ws = [...q.w]; ws.splice(k0, 0, x); const n = ws.length; let out = null, ready = false;
      segs = ws.map((w, k) => dot(w, k, K.x + 16 + k * 2, K.z + ZW, { cap: !k })); segs.forEach((s, k) => { s.to = seat(k, n); }); row(n); tail.draw(TAIL('.')); const pick = k => { out = k; segs.forEach((s, j) => { s.up = j === k ? 1.5 : 0; s.vui = j === k; }); if (ready) tick(out != null); };
      await m.make({ key: 'thua-' + q.id, label: `Tìm từ thừa: ${cap(ws.join(' '))}`, at: at(), shot: mshot, okAt: [9.4, 2], build: api => { ws.forEach((w, k) => slotPad(api, seat(k, n).x, () => { G.say(w); pick(out === k ? null : k); })); }, check: () => out === k0 || { k: out }, reset: () => pick(null), wrong: () => pick(k0 ? 0 : 1), solve: async () => pick(k0),
        ask: again => { ready = true; tick(out != null); return m.say(again ? [P.thua, P.look] : P.thua); }, explain: async r => { await nhun(segs[r.k], ws[r.k]); await m.say(P.need); }, brief: () => m.say(q.say),
        after: async () => { const s = segs.splice(k0, 1)[0]; await m.say(s.w); s.free = true; G.sfx('whoosh'); await m.tween(650, u => { s.g.position.set(s.x + u * 6, .14 + 1.5 + sin(u * PI) * 5, s.z - u * 5); s.g.rotation.z = -u * 7; s.g.scale.setScalar(1 - u * .9); }); s.kill(); segs.forEach((e, j) => { e.to = seat(j, n - 1); }); await xong(q.say); } });
    }

    // ---------- 6. (mức 3) câu kể hay câu hỏi: sâu con chưa có dấu, bé mang tới đúng cái đuôi
    async function hoi() {
      don(); wipe(); aside(); const n = one([2, 3]); let k = 0; const kids = [];
      await m.sort({ key: 'ke-hoi', label: 'Dấu chấm hay dấu chấm hỏi', at: { x: K.x, z: K.z + 9.5 }, shot: shot(), gap: 9, bins: [['ke', '.', 'kể'], ['hoi', '?', 'hỏi']].map(([id, t, l]) => ({ id, y: 5, html: `<span style="font-size:42px;padding:9px 0 0">${viet(l)}</span>`, cls: 'item', build: p => p.at(-.2, .16, 0, 0, TAIL(t), 1.25) })),
        items: [...any(TELL, 5 - n).map(s => ({ s, bin: 'ke' })), ...any(ASKS, n).map(s => ({ s, bin: 'hoi' }))].map(o => ({ ...o, html: `<span style="font-size:44px;padding:9px 0 0">${viet(o.s.slice(0, -1))} <span style="color:#8d80ab">…</span></span>`, build: p => p.at(0, -.1, 0, 0, babe(2, ''), .8) })),
        ask: P.hoi, show: it => m.say(it.s), explain: it => [it.s, it.bin === 'ke' ? P.ke : P.ask], brief: it => m.say(it.bin === 'ke' ? P.ke : P.ask),
        placed: async it => { const s = part(babe(2, it.bin === 'ke' ? '.' : '?'), H.x, H.z); s.to = { x: K.x - 7.6 + k++ * 3.8, z: K.z + 2.6 }; kids.push(s); G.sfx('pop'); await m.nap(700); } });
      kids.forEach(s => s.kill());
    }

    // ---------- cả đoàn nối đuôi nhau đi theo vết chân của bé
    const noi = () => { const l = [head, ...segs, tail, khung]; trail = l.slice().reverse().map(o => ({ x: o.x, z: o.z })); let s = 0, ax = H.x, az = H.z; for (const o of l) { s += hyp(o.x - ax, o.z - az); ax = o.x; az = o.z; o.off = s; o.to = null; } }, thoi = () => { trail = null; for (const o of parts) o.off = null; };
    async function sangPho() {
      hold(); const canh2 = { get x() { return H.x + 7; }, get z() { return H.z - 3; }, y: 2.4, yaw: 0, dist: 27, pitch: .5 }; m.shot(canh2); m.carry({ build: p => { p.cyl(0, -1.2, 0, .07, 2.6, '#c98a4b', { seg: 6 }); p.box(.75, .5, 0, 1.4, .85, .06, '#ff7a6b'); flower(p, .75, .92, .07, .2, '#ffffff'); p.ball(0, 1.45, 0, .16, '#ffd23f', { seg: 7 }); } });
      const vui = C.who('nmusic'), lay = m.say([N.di, N.di2]); lay.catch(() => { }); if (vui) vui.anim = 'cheer'; await m.walk(Math.max(K.x - 11, head.x - 3.2), K.z + 6.5); noi(); await m.walk(K.x - 9, K.z + 13); await lay; free(); m.shot(canh2);          // đi thẳng ở z + 13 thì không vướng ghế nào
      await m.go({ x: NEW.x + 2, z: NEW.z + 13 }, { icon: '🐛' }); if (vui) vui.anim = 'idle'; m.carry(null); hold(); thoi(); K = NEW;
      // chuyện vui: mũ hoa làm sâu hắt xì, các đốt bay hết, cái đuôi chạy lên trước
      const n = segs.length; row(n); segs.forEach((s, i) => { s.to = seat(i, n); }); m.shot({ x: K.x - 2, z: K.z + 5, y: 2.6, yaw: 0, dist: 19, pitch: .4 }); await m.walk(K.x - 7, K.z + 9.4); H.yaw = PI; for (let i = 0; i < 40 && hyp(khung.x - khung.to.x, khung.z - khung.to.z) > .5; i++) await m.nap(100);
      head.vui = 1; await m.say(N.ngua, 'sau'); head.vui = 0; const talk = m.say(N.xi, 'sau'); talk.catch(() => { }); await m.tween(900, u => { head.tilt = -.35 * u; }); G.sfx('whoosh'); m.tween(200, u => { head.tilt = -.35 + .75 * u; }).then(() => m.tween(400, u => { head.tilt = .4 * (1 - u); })).catch(() => { });
      const bay = segs; segs = []; bay.forEach(s => { s.free = true; }); await m.tween(1100, u => bay.forEach((s, i) => { s.g.position.set(s.x + (i - 1) * 4 * u + 3 * u, .14 + sin(u * PI * .62) * 9 + u * 5, s.z - 3 * u); s.g.rotation.z = (i % 2 ? 1 : -1) * u * 8; s.g.scale.setScalar(Math.max(.01, 1 - u * .8)); })); bay.forEach(s => s.kill()); await talk;
      tail.draw(TAIL('')); await m.say(N.bay, 'sau'); head.to = { x: K.x - 1.5, z: K.z + ZW }; tail.to = { x: K.x - 5, z: K.z + ZW + 1 }; await Promise.all([m.say(N.duoi), m.nap(900)]); head.tilt = .12; tail.to = { x: K.x + 2.4, z: K.z + ZW }; await m.say(N.duoi2, 'sau'); head.tilt = 0; free();
    }

    // ---------- lễ diễu hành: bé ngồi trên đầu sâu đi một vòng sân
    async function le() {
      hold(); const n = segs.length, a = seat(0, n), cx = K.x, cz = K.z + 8, rz = 8 - ZW; m.shot({ x: cx, z: cz - 1.5, y: 2.4, yaw: 0, dist: 25, pitch: .5 }); m.play('cheer', 700).catch(() => { }); await m.say(N.cuoi, 'sau'); await m.walk(a.x - TL - .4, K.z + ZP); C.pal.spot = { x: K.x + 1, z: K.z + 9 }; C.pal.anim = 'cheer';
      const Y = { v: 0 }, ngoi = () => { if (Y.v) C.hero.a.root.position.y = .14 + 2.55 * Y.v + (Y.v < 1 ? sin(Y.v * PI) * 1.2 : head.g.position.y - .14); }; W.ticks.add(ngoi); m.clean(() => W.ticks.delete(ngoi)); const x0 = H.x, z0 = H.z, hz = K.z + ZW; H.yaw = PI; await m.tween(600, u => { Y.v = Math.max(.01, u); H.x = x0 + (head.x - x0) * u; H.z = z0 + (hz - z0) * u; }); Y.v = 1; H.anim = 'sit'; H.yaw = -PI / 2;
      const bang = m.prop(p => { p.sign(0, 0, 0, 'ĐOÀN SÂU CHỞ CÂU', { w: 8.6, h: 1.35, bg: '#ffd23f', fg: '#7a2fd0', frame: '#ff7a6b' }); for (let i = 0; i < 12; i++) for (const y of [-.1, 1.42]) p.ball(-4.3 + i * .78, y, .1, .14, i % 2 ? '#ffffff' : '#ff7aa2', { seg: 6, flat: 1 }); }, K.x, 11, K.z + 1, { shadow: false }); bang.move(K.x, 7, K.z + 1, 800).catch(() => { });
      const col = ['#ff7aa2', '#ffd23f', '#5fb8f3', '#7ed957', '#b48cff']; for (let i = 0; i < 12; i++) { const x = K.x + (i % 2 ? 1 : -1) * (6.2 + (i % 3) * 1.7), t = m.prop(p => { p.ball(0, 0, 0, .45, col[i % 5], { seg: 10, sy: 1.2 }); p.cyl(0, -1.3, 0, .02, .9, '#ffffff', { seg: 4 }); }, x, 1, K.z - .6, { shadow: false }); t.move(x, 3 + (i % 6) * .95, K.z - .6, 1200 + i * 90).catch(() => { }); }
      const hoa = Array.from({ length: 16 }, (_, i) => { const r = m.prop(p => flower(p, 0, 0, 0, .2, PET[i % 5]), cx - 10.5 + (i * 7 % 16) * 1.4, 9, cz - 4 + (i * 5 % 11), { shadow: false }); return r; }), roi = (t, dt) => hoa.forEach((r, i) => { const y = r.g.position.y - dt * (1.5 + i % 3 * .4); r.g.position.y = y < .2 ? 10 : y; r.g.rotation.y = t * 2 + i; }); W.ticks.add(roi); m.clean(() => W.ticks.delete(roi));
      noi(); segs.forEach(s => { s.mat = false; }); head.off = 0; khung.off = null; khung.to = { x: K.x, z: K.z - .3 }; const o = C.who('npost'); if (o) o.anim = 'cheer'; G.sfx('win'); const rx = K.x - head.x + .01, talk = m.say(N.cuoi2, 'sau'); talk.catch(() => { });
      // từ hàng ngang phía bắc, sâu bò sang tây, vòng xuống nam rồi về đúng chỗ cũ
      const len = [0], pts = [];
      { const R = rz, xl = head.x, xr = K.x + rx - .6, A = (x, z) => pts.push([x, z]); for (let i = 0; i <= 14; i++) A(xl - sin(i / 14 * PI) * 2.6, cz - R * Math.cos(i / 14 * PI)); for (let i = 1; i <= 14; i++) A(xl + (xr - xl) * i / 14, cz + R); for (let i = 1; i <= 14; i++) A(xr + sin(i / 14 * PI) * 2.6, cz + R * Math.cos(i / 14 * PI)); for (let i = 1; i <= 14; i++) A(xr + (xl - xr) * i / 14, cz - R); for (let i = 1; i < pts.length; i++) len[i] = len[i - 1] + hyp(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); }
      const all = len[len.length - 1]; await m.tween(8200, u => { const s = u * all; let i = 1; while (i < pts.length - 1 && len[i] < s) i++; const k = Math.min(1, (s - len[i - 1]) / (len[i] - len[i - 1] || 1)), [ax, az] = pts[i - 1], [bx, bz] = pts[i]; H.x = ax + (bx - ax) * k; H.z = az + (bz - az) * k; H.yaw = Math.atan2(bx - ax, bz - az); });
      await talk; thoi(); segs.forEach((s, i) => { s.to = seat(i, n); s.vui = 1; }); row(n); head.vui = tail.vui = 1; H.yaw = 0; G.burst(innerWidth / 2, innerHeight * .35); await m.nap(900); const ex = H.x, ez = H.z; await m.tween(600, u => { Y.v = Math.max(.01, 1 - u); H.x = ex + u * 1.2; H.z = ez + 3.4 * u; }); Y.v = 0; H.anim = 'idle';
    }

    // ---------- mở màn: sâu bò vào, trên lưng chẳng còn từ nào
    hold(); m.shot({ x: K.x, z: K.z + 5, y: 2.4, yaw: 0, dist: 21, pitch: .45 }); aside(); head.to = { x: K.x - 1.6, z: K.z + ZW + 1 }; tail.to = { x: K.x + 1.4, z: K.z + ZW + 1 }; m.walk(K.x - 5, K.z + 9).then(() => { H.yaw = 2.6; }).catch(() => { }); head.vui = 1; await m.nap(900); await m.say(ROI(m.h), 'sau'); head.vui = 0; await m.say(GOAL[lv - 1]); free();
    const kinds = (n, ...ks) => any(ks, n).map(k => one(of(k)));
    if (lv === 1) { const [a, b, d, e, f] = kinds(5, 'doc', 'da', 'be', 'cho', 'an', 'duoi'); await dien(a, 0); await xep(b); await sangPho(); await goi(f); await chon(d); await dien(e, 1 + (Math.random() * 2 | 0)); }
    else if (lv === 2) { const [a] = kinds(1, 'choan', 'mu', 'vitri'), [d, e] = kinds(2, 'doc', 'da', 'an', 'cho'), [f, g] = G.shuffle([one(of('be')), one(of('duoi'))]); await xep(f); await ao(d); await sangPho(); await goi(a); await chon(g); await ao(e); await xep(one(of('va'))); }
    else { const [a, b, d, e] = kinds(4, 'mu', 'vitri', 'choan', 'duoi', 'be'), v = one(of('va')), AT = { mu: 3, vitri: 1, choan: 2, duoi: 2, be: 0, va: 0 }, pool = q => one(bads(q, AT[q.kind])); await doi(a); await thua(b); await sangPho(); await goi(d, pool(d)); await hoi(); await doi(e); await xep(v, pool(v)); }   // từ thừa cùng nhóm với từ ở chỗ này
    await le();
  }

  const lines = h => [...new Set([...Object.values(P), ...Object.values(N), ...Object.values(ROLE), ...GOAL, ROI(h), ...WORDS, 'sách', 'bóng', ...D.flatMap(q => q.ans.map(a => cap(a.join(' ')) + '.')), ...ASKS, ...TELL])];

  C.mission({ id: 'c_xepcau', thay: 'q_xepcau', kid: 'bum', area: 'tv', skill: 'tv.xepcau', title: 'Đoàn diễu hành của con sâu', icon: '🐛', giver: 'nmusic', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Bác sĩ cảm xúc và Quái Gầm": nhìn mặt, nghe chuyện để biết bạn vui, buồn, sợ hay giận; may mặt cho bạn Vải; chọn đồ giúp bạn;
// rồi ra bãi biển dạy bạn Quái Gầm hít thở. Bạn ấy thở mạnh tới nỗi bộ lông to bay mất, lộ ra một chú gà con tí hon.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', IDS = ['vui', 'buon', 'so', 'gian'], TEN = { vui: 'vui', buon: 'buồn', so: 'sợ', gian: 'giận' }, COLOR = { vui: '#ffd23f', buon: '#6cb8ff', so: '#c3a0ff', gian: '#ff6b5e' };
  Object.assign(G.learn.SKILLS, { 'kn.camxuc': 'Hiểu cảm xúc' });
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle([...a]).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- câu nói
  const S = {
    tim: k => `Bạn nào đang ${TEN[k]}? Con tìm hết nhé.`, can: k => `Mình tìm bạn đang ${TEN[k]}.`, o: k => `Khuôn mặt này là bạn đang ${TEN[k]}.`, vai: k => `Bây giờ Vải đang ${TEN[k]}.`,
    tho: n => `Con giúp bạn hít thở đủ ${G.NUM[n]} lần nhé.`, moi: n => (n ? `Bạn ấy mới thở ${G.NUM[n]} lần.` : 'Bạn ấy chưa thở lần nào.'),
  };
  const FACE = { vui: 'Bạn này cười tươi, bạn đang vui.', buon: 'Miệng bạn này mếu xuống, bạn đang buồn.', so: 'Bạn này mở to mắt và run, bạn đang sợ.', gian: 'Bạn này cau mày, nghiến răng, bạn đang giận.' };
  const EYE = { vui: 'Mắt này long lanh, là mắt vui.', buon: 'Mắt này rơi nước mắt, là mắt buồn.', so: 'Mắt này mở thật to, là mắt đang sợ.', gian: 'Mắt này cau mày, là mắt đang giận.', none: 'Vải chưa có mắt.' };
  const MOUTH = { vui: 'Miệng này cười tươi, là miệng vui.', buon: 'Miệng này mếu xuống, là miệng buồn.', so: 'Miệng này run run, là miệng đang sợ.', gian: 'Miệng này nghiến răng, là miệng đang giận.', none: 'Vải chưa có miệng.' };
  // chuyện kể: [hình, chuyện, vì sao]
  const STORY = [null, {
    vui: [['🐶🎈', 'Cún được tặng bóng bay.', 'Được tặng quà nên Cún vui.'], ['🐰🎂', 'Hôm nay là sinh nhật Thỏ.', 'Sinh nhật có bánh, có bạn, nên Thỏ vui.'], ['🐵🎡', 'Khỉ được đi chơi công viên.', 'Được đi chơi nên Khỉ vui.']],
    buon: [['🐈🍦', 'Kem của Mèo rơi xuống đất.', 'Kem rơi mất rồi, nên Mèo buồn.'], ['🐻🧸', 'Gấu làm mất đồ chơi yêu quý.', 'Mất đồ chơi yêu quý nên Gấu buồn.'], ['🐷🤒', 'Heo bị ốm, phải nằm ở nhà.', 'Ốm thì mệt, không được chơi, nên Heo buồn.']],
  }, {
    vui: [['🐶🎨', 'Cún vẽ xong tranh, cười tít mắt.', 'Cười tít mắt là đang vui.'], ['🐰👵', 'Bà tới thăm, Thỏ nhảy cẫng lên.', 'Nhảy cẫng lên đón bà là đang vui.']],
    buon: [['🐈👋', 'Bạn thân đi xa, Mèo rơi nước mắt.', 'Rơi nước mắt vì nhớ bạn là đang buồn.'], ['🐻🧸', 'Gấu mất đồ chơi, ngồi khóc một mình.', 'Ngồi khóc một mình là đang buồn.']],
    so: [['🐷⛈️', 'Sấm nổ đùng đùng, Heo run cầm cập.', 'Run cầm cập vì sấm là đang sợ.'], ['🐸🕷️', 'Ếch thấy con nhện, nép sau lưng mẹ.', 'Nép sau lưng mẹ là đang sợ.']],
    gian: [['🐘🚗', 'Voi bị giật đồ chơi, mặt đỏ bừng.', 'Bị giật đồ, mặt đỏ bừng là đang giận.'], ['🐒🧱', 'Khỉ bị xô đổ tháp, giậm chân thình thịch.', 'Giậm chân thình thịch là đang giận.']],
  }, {
    vui: [['🐶🧸', 'Cún tìm mãi, cuối cùng cũng thấy gấu bông.', 'Tìm lại được đồ yêu quý nên Cún vui.'], ['🐰🚲', 'Thỏ ngã mấy lần, rồi tự đạp được xe!', 'Tự làm được việc khó nên Thỏ vui.']],
    buon: [['🐈🌧️', 'Mèo mong đi biển, mà trời mưa. Mèo thở dài.', 'Không được đi biển, Mèo thở dài vì buồn.'], ['🐻🏠', 'Gấu sang rủ bạn, mà bạn chuyển nhà rồi.', 'Nhớ bạn mà không gặp được, nên Gấu buồn.']],
    so: [['🐷🌙', 'Đèn vừa tắt, Heo trùm chăn kín đầu.', 'Heo trùm chăn vì sợ bóng tối.'], ['🐸💉', 'Tới lượt tiêm, Ếch nắm chặt tay mẹ.', 'Ếch nắm chặt tay mẹ vì sợ tiêm.']],
    gian: [['🐘🚶', 'Voi bị chen hàng. Voi khoanh tay, cau mày.', 'Bị chen hàng nên Voi giận, cau mày.'], ['🐒🍌', 'Khỉ bị lấy mất chuối, hét ầm lên.', 'Bị lấy mất chuối nên Khỉ giận, hét to.']],
  }];
  const VAI = [null,
    { vui: 'Vải vừa được tặng quà. Vải vui lắm!', buon: 'Vải vừa làm mất bóng. Vải buồn lắm.' },
    { vui: 'Vải vừa được mẹ ôm thật chặt.', buon: 'Vải làm mất gấu bông, khóc thút thít.', so: 'Vải nghe sấm nổ, run cầm cập.', gian: 'Vải bị giật đồ chơi, giậm chân thình thịch.' },
    { vui: 'Vải đang khóc vì lạc mẹ, thì mẹ tới ôm Vải.', buon: 'Vải đang cười, thì bóng bay mất. Vải oà khóc.', so: 'Vải đang chơi, thì đèn tắt. Vải run lên.', gian: 'Vải đang vui, thì bị xô đổ tháp. Vải giậm chân.' }];
  const TOOL = { buon: ['Khăn mềm để lau nước mắt.', 'Khăn này dành cho bạn đang khóc.'], gian: ['Chong chóng để mình thổi ra thật chậm.', 'Thở chậm giúp bạn đang giận bình tĩnh lại.'], so: ['Đèn ngủ để bóng tối sáng lên.', 'Đèn này dành cho bạn đang sợ bóng tối.'], vui: ['Pháo giấy để ăn mừng cùng bạn.', 'Pháo giấy này dành cho bạn đang vui.'] };
  const GAM = { vui: 'Vui thì bạn ấy đã cười và nhảy múa rồi.', gian: 'Giận thì bạn ấy đã cau mày, giậm chân rồi.', buon: 'Buồn thì bạn ấy đã ngồi khóc rồi.' };
  const T = {
    het: 'Bạn nào không vui thì cần con giúp. Con tìm hết nhé.', hetB: 'Mình tìm bạn không vui.', om: 'Được con ôm, bạn nào cũng dễ chịu hơn.', chuyen: 'Con nghe chuyện, rồi mang tới đúng khuôn mặt nhé.',
    vai: 'Bạn Vải chưa có mặt. Con chọn mắt và miệng cho hợp nhé.', vaiOk: 'A, Vải có mặt rồi! Vải cám ơn bác sĩ!',
    reng: 'Reng reng! Ngoài bãi biển có tiếng gầm lớn lắm!', xe: 'Bác sĩ ơi, con lên tắc xi ra biển nhé.', bien: 'Con vào bãi biển xem sao nhé.', do: 'Mỗi bạn cần một thứ. Con mang tới đúng bạn nhé.',
    gam: 'Gầm! Gừ! Gầm!', run: 'Bạn ấy gầm to, mà tay chân run lẩy bẩy.', hoi: 'Bạn ấy đang thấy thế nào?', runB: 'Con nhìn kìa, bạn ấy run lẩy bẩy.', soRoi: 'Bạn ấy gầm to vì trong lòng đang sợ.',
    hoa: 'Hít vào như ngửi hoa, thở ra như thổi nến.', them: 'Con chạy qua bông hoa, rồi qua cây nến nhé.', thua: 'Bạn ấy thở nhiều quá, mệt rồi.', phu: 'Hít vào thật sâu nào…', phuu: 'Phù!',
    chip1: 'Chíp! Áo lông của tớ bay mất rồi!', chip2: 'Tớ bé tí, nên mặc áo to cho đỡ sợ.', lai: 'Con lại gần ôm bạn ấy nhé.', chip3: 'Có bạn ở cạnh, tớ hết sợ rồi! Chíp!', toc: 'Ha ha, ai cũng có tóc mới kìa!', ai: 'Vui, buồn, sợ, giận, ai cũng có lúc như thế.',
  };
  const story = h => [`${h} ơi, hôm nay con làm bác sĩ cảm xúc nhé!`, 'Con nhìn mặt, nghe chuyện, rồi giúp các bạn.'], end = 'Cám ơn bác sĩ cảm xúc! Lúc buồn hay sợ, con nhớ kể bác nghe.';

  // ---------- khuôn mặt nổi trên quả cầu bán kính R, tâm (0, cy, 0), ngửa lên một góc cho máy quay nhìn thấy
  function pen(p, R, cy, tilt = .3) {
    const pos = (x, y, up = 0) => { const a = x / R, e = y / R + tilt, k = R + up; return [k * Math.sin(a), cy + k * Math.cos(a) * Math.sin(e), k * Math.cos(a) * Math.cos(e), a, e]; };
    return {
      dot: (x, y, r, c, up = 0, o = {}) => { const [X, Y, Z] = pos(x * R, y * R, up * R); p.ball(X, Y, Z, r * R, c, { seg: 9, ...o }); },
      bar: (x, y, w, h, c, rz = 0, up = 0) => { const [X, Y, Z, a, e] = pos(x * R, y * R, up * R); p.box(X, Y, Z, w * R, h * R, .09 * R, c, { rx: -e, ry: a, rz, flat: 1 }); },
      line(f, r, c, n = 11) { for (let i = 0; i < n; i++) { const [x, y] = f(i / (n - 1) * 2 - 1); this.dot(x, y, r, c, .01, { seg: 6 }); } },
    };
  }
  const eyes = (p, k, R, cy, sub, tilt) => {
    const q = pen(p, R, cy, tilt);
    for (const s of [-1, 1]) {
      if (k === 'so') { q.dot(s * .36, .2, .25, '#ffffff', -.05, { seg: 12 }); q.dot(s * .34, .2, .085, INK, .17); q.bar(s * .4, .58, .32, .08, INK, -s * .38, .02); }
      else if (k === 'gian') { q.dot(s * .36, .14, .15, INK, -.02, { sy: .8 }); q.dot(s * .32, .17, .045, '#ffffff', .13); q.bar(s * .36, .38, .46, .13, INK, s * .5, .06); }
      else if (k === 'buon') { q.dot(s * .36, .16, .14, INK, -.02); q.dot(s * .32, .2, .05, '#ffffff', .11); q.bar(s * .38, .45, .34, .085, INK, -s * .5, .03); if (!sub) { q.dot(s * .42, -.1, .11, '#3fb4ff', .03, { sy: 1.5 }); q.dot(s * .47, -.42, .13, '#3fb4ff', .03, { sy: 1.4 }); } }
      else { q.dot(s * .36, .18, .16, INK, -.02, { sy: 1.2 }); q.dot(s * .32, .26, .06, '#ffffff', .13); }
    }
    if (k === 'so' && !sub) q.dot(.72, .62, .13, '#3fb4ff', .02, { sy: 1.5 });
  };
  const mouth = (p, k, R, cy, tilt) => {
    const q = pen(p, R, cy, tilt);
    if (k === 'vui') { for (const [y, w] of [[-.2, .66], [-.28, .6], [-.36, .46], [-.43, .28]]) q.bar(0, y, w, .1, '#8e2140', 0, .01); q.bar(0, -.2, .52, .07, '#ffffff', 0, .04); q.dot(0, -.4, .11, '#ff7f9a', .02, { sy: .6 }); q.line(u => [u * .36, -.17 - (1 - u * u) * .34], .04, INK, 13); }
    else if (k === 'buon') q.line(u => [u * .27, -.44 + (1 - u * u) * .2], .058, INK);
    else if (k === 'so') q.line(u => [u * .32, -.32 + Math.sin(u * 9.4) * .075], .052, INK, 19);
    else { q.bar(0, -.4, .66, .3, INK, 0, .01); q.bar(0, -.38, .56, .2, '#ffffff', 0, .04); for (const x of [-.14, 0, .14]) q.bar(x, -.38, .025, .2, INK, 0, .06); q.bar(0, -.3, .56, .025, INK, 0, .06); }
  };
  const cheeks = (p, R, cy, c = '#ff9fb2', tilt) => { const q = pen(p, R, cy, tilt); for (const s of [-1, 1]) q.dot(s * .66, -.14, .13, c, -.05, { sy: .8 }); };
  const steam = (p, R, cy) => { for (const s of [-1, 1]) for (const [x, y, r] of [[.98, .55, .16], [1.2, .75, .22], [1.45, 1, .28]]) p.ball(s * x * R, cy + y * R, 0, r * R, '#ffffff', { seg: 8 }); };
  const face = (p, k, R, cy, sub) => { eyes(p, k, R, cy, sub); mouth(p, k, R, cy); cheeks(p, R, cy, k === 'gian' && !sub ? '#ff3b3b' : '#ff9fb2'); if (k === 'gian' && !sub) steam(p, R, cy); };

  // bạn bông tròn: thú tròn như quả bóng, mặt thật to
  const KIND = { cun: ['#e0a467', '#8a5a34'], meo: ['#ffb566', '#ffb566'], tho: ['#fbeef2', '#ff9fc4'], gau: ['#b67a4c', '#f3cfa0'], ech: ['#86d95c', '#86d95c'], heo: ['#ffb3c4', '#ff8fab'], chuot: ['#b9c0d6', '#ffb3c4'], vit: ['#ffe066', '#ff9f43'] };
  const plush = (kind, k, o = {}) => p => {
    const [c, c2] = KIND[kind], R = 1, cy = 1.08; p.ball(0, cy, 0, R, c, { seg: 18 });
    for (const s of [-1, 1]) {
      p.ball(s * .42, .12, .4, .26, c, { seg: 8, sy: .6, sz: 1.3 }); p.ball(s * .98, k === 'vui' ? 1.35 : .8, .2, .22, c, { seg: 8, sy: 1.4, rz: s * (k === 'vui' ? -.7 : .4) });
      if (kind === 'cun') p.ball(s * .92, 1.62, 0, .28, c2, { seg: 9, sy: 1.9, sz: .6, rz: s * .35 });
      if (kind === 'meo') { p.cone(s * .55, 1.8, 0, .34, .62, c, { seg: 5, rz: -s * .3 }); p.cone(s * .55, 1.84, .12, .2, .4, '#ff9fb2', { seg: 5, rz: -s * .3 }); }
      if (kind === 'tho') { p.ball(s * .36, 2.55, -.05, .23, c, { seg: 9, sy: 3, rz: -s * .14 }); p.ball(s * .36, 2.55, .1, .13, c2, { seg: 8, sy: 3.6, rz: -s * .14 }); }
      if (kind === 'gau' || kind === 'chuot') { const r = kind === 'gau' ? .32 : .48; p.ball(s * .74, 1.86, 0, r, c, { seg: 10, sz: .5 }); p.ball(s * .74, 1.86, .12, r * .62, c2, { seg: 9, sz: .5 }); }
      if (kind === 'ech') p.ball(s * .48, 1.98, .05, .26, c, { seg: 9 });
      if (kind === 'heo') p.cone(s * .56, 1.84, .05, .3, .42, c2, { seg: 5, rz: -s * .45 });
    }
    if (kind === 'vit') { for (const x of [-.12, .02, .16]) p.ball(x, 2.16, 0, .1, c, { seg: 6, sy: 2.2, rz: -x * 2 }); }
    face(p, k, R, cy, o.sub);
  };
  // bạn đang sợ thì run thật, đúng như lời giảng "mở to mắt và run"
  const alive = (kind, k, o = {}, s = 1) => p => (k === 'so' ? p.part(0, 0, 0, plush(kind, k, o), (g, t) => { g.scale.setScalar(s); g.rotation.z = Math.sin(t * 32) * .035; }) : p.at(0, 0, 0, 0, plush(kind, k, o), s));
  const ball = k => p => { p.ball(0, 1.45, 0, 1.25, COLOR[k], { seg: 20 }); face(p, k, 1.25, 1.45); };
  const heartGeo = () => heartGeo.g || (heartGeo.g = (T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); s.bezierCurveTo(-1, .95, -.2, 1, 0, .48); s.bezierCurveTo(.2, 1, 1, .95, 1, .32); s.bezierCurveTo(1, -.2, .35, -.55, 0, -.95); return new T.ExtrudeGeometry(s, { depth: .3, curveSegments: 7, bevelEnabled: true, bevelThickness: .2, bevelSize: .15, bevelSegments: 2 }).translate(0, 0, -.15); })(window.THREE));
  const heart = (s, c = '#ff5d86') => p => p.raw(heartGeo(), 0, 0, 0, s, s, s, c, { flat: 1 });

  // đồ giúp bạn
  const TOOLS = {
    buon: p => { p.soft(0, 0, 0, 1.5, .7, 1, '#6cc4f5', { b: .12 }); p.box(0, .3, .51, 1.1, .14, .02, '#ffffff'); p.cyl(0, .66, 0, .4, .06, INK, { seg: 14 }); p.cone(0, 1.45, 0, .5, -.85, '#ffffff', { seg: 7 }); p.ball(.18, 1.35, 0, .26, '#ffffff', { seg: 7, sy: 1.3 }); p.ball(-.2, 1.3, .05, .24, '#eef6ff', { seg: 7, sy: 1.2 }); },
    gian: p => { p.cyl(0, 0, 0, .07, 1.5, '#fffaf0', { seg: 7 }); p.part(0, 1.55, .12, q => { for (let i = 0; i < 4; i++) { const a = i * PI / 2; q.ball(Math.cos(a) * .42, Math.sin(a) * .42, 0, .42, ['#ff6b5e', '#ffd23f', '#57bf62', '#5fb8f3'][i], { seg: 9, sy: .55, sz: .2, rz: a + .5 }); } q.ball(0, 0, .1, .13, '#ffffff', { seg: 8 }); }, (g, t) => { g.rotation.z = -t * 3; }); },
    so: p => { p.cyl(0, 0, 0, .55, .16, '#8a5a34', { seg: 14 }); p.cyl(0, .16, 0, .1, .5, '#ffd23f', { seg: 8 }); p.cyl(0, .6, 0, .78, .85, '#ffe98a', { r2: .45, seg: 16, flat: 1 }); p.cyl(0, .58, 0, .82, .1, '#ff9f43', { seg: 16 }); p.at(0, 1.02, .64, 0, q => q.raw(starGeo(), 0, 0, 0, .24, .24, .24, '#ffffff', { flat: 1 })); },
    vui: p => { p.cone(0, 1.1, 0, .5, -1.1, '#ff7aa2', { seg: 12 }); p.ring(0, 1.1, 0, .48, .07, '#ffd23f', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 12; i++) p.ball(Math.sin(i * 2.4) * (.25 + i * .05), 1.35 + (i % 4) * .24, Math.cos(i * 2.4) * (.2 + i * .03), .1, ['#ffd23f', '#57bf62', '#5fb8f3', '#ff6b5e'][i % 4], { seg: 6 }); },
  };
  const starGeo = () => starGeo.g || (starGeo.g = (T => { const s = new T.Shape(); range(10).forEach(i => { const a = i * PI / 5 + PI / 2, r = i % 2 ? .45 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }); })(window.THREE));

  // bạn Vải: búp bê bằng vải bố, tóc len, áo yếm
  const HR = 1.75, HY = 3.35, doll = p => {
    p.cyl(0, .3, 0, 1.15, 1.7, '#5fb8f3', { r2: .7, seg: 16 }); p.cyl(0, .3, 0, 1.2, .22, '#ffffff', { seg: 16 }); p.soft(0, .75, .92, .7, .55, .16, '#ffd23f', { b: .06 });
    for (const s of [-1, 1]) { p.cyl(s * .5, 0, .2, .28, .4, '#f0d3a4', { seg: 9 }); p.ball(s * .5, .14, .45, .36, '#ff7a6b', { seg: 9, sy: .7, sz: 1.3 }); p.ball(s * 1.25, 1.35, .15, .28, '#f0d3a4', { seg: 9, sy: 2.1, rz: s * .7 }); }
    p.ball(0, HY, 0, HR, '#f6ddb2', { seg: 22 }); cheeks(p, HR, HY, '#ffb0a0', .1);
    for (let i = 0; i < 13; i++) { const a = PI * i / 12; p.ball(Math.cos(a) * 1.55, HY + .35 + Math.sin(a) * 1.35, -.1, .46, i % 2 ? '#ff9f43' : '#ff8a2b', { seg: 8 }); } for (let i = 0; i < 7; i++) p.ball(-1.05 + i * .35, HY + 1.45 + Math.sin(i / 6 * PI) * .3, .55, .33, i % 2 ? '#ff9f43' : '#ff8a2b', { seg: 7 });
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) p.ball(s * (1.85 + i * .08), HY - .1 - i * .45, 0, .38 - i * .04, i % 2 ? '#ff8a2b' : '#ff9f43', { seg: 8 }); p.ball(s * 1.85, HY + .25, .15, .26, '#ff5d86', { seg: 8, sy: .7 }); }
  };

  // Quái Gầm: áo lông to đùng, trong là gà con
  const FUR = ['#8f63f0', '#a57bff', '#7a4fdc'], tuft = (p, x, y, z, dx, dy, dz, r, h, c) => p.cone(x, y, z, r, h, c, { seg: 5, rz: -Math.asin(Math.max(-1, Math.min(1, dx))), rx: Math.atan2(dz, dy) });
  const quai = p => {
    const cy = 2.15, R = 1.75; p.ball(0, cy, 0, R, '#7a4fdc', { seg: 16, sy: 1.12 });
    for (let i = 0; i < 120; i++) { const y = 1 - 2 * (i + .5) / 120, r = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > .55 && y > -.42 && y < .62 && Math.abs(x) < .72) continue; tuft(p, x * R * .92, cy + y * R * 1.03, z * R * .92, x, y, z, .42, .85, FUR[i % 3]); }
    p.ball(0, cy + .15, .62, 1.28, '#cdb4ff', { seg: 16, sy: .95 });
    for (const s of [-1, 1]) {
      p.cone(s * .8, cy + 1.6, .1, .32, .95, '#ffd23f', { seg: 8, rz: -s * .4 }); p.ball(s * .75, .2, .75, .52, '#5fd3c4', { seg: 9, sy: .6, sz: 1.3 }); for (const x of [-.24, 0, .24]) p.ball(s * .75 + x, .2, 1.36, .13, '#ffffff', { seg: 6 });
      p.ball(s * .5, cy + .62, 1.66, .42, '#ffffff', { seg: 13 }); p.ball(s * .46, cy + .62, 2.06, .13, INK, { seg: 8 }); p.box(s * .55, cy + 1.12, 1.62, .6, .16, .16, INK, { rz: -s * .45 });
      p.ball(s * 1.12, cy + .02, 1.55, .5, FUR[1], { seg: 9 }); for (let i = 0; i < 4; i++) p.ball(s * (.82 + i * .2), cy + .36 - Math.abs(i - 1.4) * .06, 1.9 - i * .06, .15, FUR[0], { seg: 6, sy: 1.6 });
    }
    p.ball(0, cy - .42, 1.72, .5, '#6a1f3c', { seg: 13, sy: .82, sz: .5 }); p.ball(0, cy - .64, 1.88, .26, '#ff7f9a', { seg: 9, sy: .55, sz: .5 }); for (const s of [-1, 1]) p.cone(s * .24, cy - .06, 1.93, .11, -.26, '#ffffff', { seg: 6 });
  };
  const chick = p => {
    p.ball(0, .62, 0, .6, '#ffe04d', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .2, .8, .48, .12, INK, { seg: 9 }); p.ball(s * .17, .85, .59, .04, '#ffffff', { seg: 5 }); p.ball(s * .36, .62, .46, .09, '#ff9f8f', { seg: 6 }); p.ball(s * .58, .6, 0, .2, '#ffc92e', { seg: 8, sy: 1.3, sz: 1.3 }); p.ball(s * .2, .05, .14, .15, '#ff9f43', { seg: 6, sy: .5, sz: 1.5 }); }
    p.cone(0, .66, .54, .13, .26, '#ff8a2b', { seg: 6, rx: PI / 2 }); for (const x of [-.1, 0, .1]) p.ball(x, 1.26, 0, .07, '#ffc92e', { seg: 5, sy: 2.2, rz: -x * 4 });
  };
  const puff = p => { p.ball(0, .2, 0, .38, FUR[2], { seg: 8 }); for (let i = 0; i < 13; i++) { const y = 1 - 1.3 * (i + .5) / 13, r = Math.sqrt(1 - y * y), a = i * 2.4; tuft(p, Math.cos(a) * r * .3, .2 + y * .3, Math.sin(a) * r * .3, Math.cos(a) * r, y, Math.sin(a) * r, .2, .55, FUR[i % 3]); } };
  const flower = p => { p.cyl(0, 0, 0, .12, 1.9, '#4aa84e', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .45, .8, 0, .48, '#5cc54a', { seg: 8, sy: .3, sz: .5, rz: s * .5 }); for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; p.ball(Math.cos(a) * .72, 2.4 + Math.sin(a) * .72, 0, .46, i % 2 ? '#ff8fc0' : '#ff6fa8', { seg: 9, sz: .4 }); } p.ball(0, 2.4, .15, .44, '#ffd23f', { seg: 11, sz: .6 }); };
  const candle = p => { p.cyl(0, 0, 0, .95, .22, '#ff9f43', { seg: 16 }); p.cyl(0, .2, 0, .42, 1.75, '#fff6e2', { seg: 12 }); p.ball(.3, 1.75, .25, .16, '#ffffff', { seg: 7, sy: 1.8 }); p.cyl(0, 1.95, 0, .05, .25, INK, { seg: 5 }); }, flame = p => { p.ball(0, .42, 0, .3, '#ff9f2e', { seg: 9, sy: 1.6 }); p.ball(0, .36, .16, .17, '#fff3a0', { seg: 7, sy: 1.5 }); };

  async function steps(m, lv) {
    const H = C.blocks.hospital, hx = H.x, hz = H.z, B = C.blocks.beach, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, sub = lv === 3, giver = m.npc('nhospital');
    m.clean(() => { if (giver && giver.home) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, bg = p => { p.catch(() => {}); return p; };
    const love = (x, y, z, n = 3) => range(n).forEach(i => { const h = m.prop(heart(.34, ['#ff5d86', '#ff8fb0', '#ffd23f'][i % 3]), x + (i - (n - 1) / 2) * .9, y, z, { shadow: false }); bg(h.move(h.x, y + 2.2 + (i % 2) * .6, z, 1100 + i * 150)).then(() => h.remove()); });
    const hop = r => bg(r.move(r.x, 0, r.z, 600, 1));

    // 1. NHÌN MẶT: chạy tới ôm những bạn cần giúp
    const kinds = G.shuffle(Object.keys(KIND)), want = L1 ? 'buon' : pick(['buon', 'so', 'gian']), rest = IDS.filter(k => k !== want && k !== 'vui'), row = [], seat = [-9, -6, 6, 9];
    const list = L1 ? ['buon', 'buon', 'buon', 'vui', 'vui', 'vui'] : lv === 2 ? [want, want, want, 'vui', 'vui', ...rest] : ['buon', 'so', 'gian', pick(['buon', 'so', 'gian']), 'vui', 'vui', 'vui'];
    let spots; const at = { x: hx, z: hz + 8 }, hid = () => spots.some(s => Math.abs(s.x - at.x - 3) < 2.3 && s.z - at.z > .6);     // bạn đi cùng đứng ở (3.2, 5.6): không để khuôn mặt nào nấp sau lưng
    for (let i = 0; i < 40 && (!i || hid()); i++) spots = m.scatter(list.length, at);
    await m.collect({ at, spots, key: sub ? 'tim-khongvui' : 'tim-' + want, label: sub ? 'Tìm các bạn không vui' : `Tìm các bạn đang ${TEN[want]}`, items: list.map((k, i) => ({ ok: sub ? k !== 'vui' : k === want, k, kind: kinds[i], build: alive(kinds[i], k, { sub }) })),
      ask: sub ? T.het : S.tim(want), explain: o => FACE[o.k], brief: o => [FACE[o.k], sub ? T.hetB : S.can(want)], after: T.om,
      found: async o => { const r = m.prop(plush(o.kind, 'vui'), P.x, 0, P.z - 1.6), i = row.push(r) - 1; r.kind = o.kind; love(P.x, 2.4, P.z - 1); await m.nap(500); bg(r.move(hx + seat[i], 0, hz + 1, 800, 2.6)); } });

    // 2. NGHE CHUYỆN: mang chuyện tới đúng khuôn mặt
    {
      const ids = L1 ? ['vui', 'buon'] : lv === 2 ? some(IDS, 3) : IDS, more = pick(ids), items = ids.flatMap(k => some(STORY[lv][k], L1 || k === more ? 2 : 1).map(s => ({ bin: k, s, html: `<span style="font-size:62px;letter-spacing:4px">${s[0]}</span>` })));
      await m.sort({ key: 'chuyen-' + ids.join('-'), label: 'Nghe chuyện, đoán cảm xúc: ' + ids.map(k => TEN[k]).join(', '), bins: ids.map(k => ({ id: k, color: COLOR[k], build: p => p.at(0, .1, -.5, 0, ball(k)) })), items, shot: { pitch: .6 }, ask: T.chuyen, show: it => m.say(it.s[1]), explain: (it, b) => [S.o(b.id), it.s[2]], brief: it => it.s[2],
        placed: async () => { love(P.x, 3.2, P.z - .5, 1); row.forEach(hop); await m.nap(500); } });
    }

    // 3. MAY MẶT cho bạn Vải: chọn mắt và miệng hợp với chuyện
    {
      const k = pick(Object.keys(VAI[lv])), ids = L1 ? ['vui', 'buon'] : IDS, x = hx, z = hz + 3.6, body = m.prop(doll, x, 0, z, { sr: 1.5 }), now = { e: null, m: null }, part = {};
      const set = (w, v) => { if (part[w]) part[w].remove(); part[w] = null; now[w] = v; if (v) part[w] = m.prop(p => (w === 'e' ? eyes(p, v, HR, HY, false, .1) : mouth(p, v, HR, HY, .1)), x, 0, z, { shadow: false }); }, next = w => { const o = ids.filter(i => i !== now[w]); set(w, now[w] ? ids[(ids.indexOf(now[w]) + 1) % ids.length] : pick(o)); };
      await m.make({ key: `vai-${k}-${lv}`, label: `May mặt ${TEN[k]} cho bạn Vải`, okAt: [6.8, 2.3], shot: { x: 0, z: -2.6, y: 2.7, dist: 17.5, pitch: .36 },
        build: a => { a.pad(-5, -1.6, '👀', () => next('e'), { color: '#8fd3ff', y: 1.6 }); a.pad(5, -1.6, '👄', () => next('m'), { color: '#ff9fc4', y: 1.6 }); },
        check: () => (now.e === k && now.m === k) || { e: now.e, m: now.m }, reset: () => { set('e', null); set('m', null); }, wrong: () => { set('e', k); set('m', ids.find(i => i !== k)); }, solve: async fast => { set('e', k); if (!fast) await m.nap(900); set('m', k); },
        ask: [VAI[lv][k], T.vai], explain: r => (r.e !== k ? [EYE[r.e || 'none'], VAI[lv][k]] : [MOUTH[r.m || 'none'], VAI[lv][k]]), brief: r => [S.vai(k), r.e !== k ? EYE[r.e || 'none'] : MOUTH[r.m || 'none']],
        after: async () => { const all = [body, part.e, part.m].filter(Boolean); love(x, 5, z + 1.4); bg(m.tween(1500, u => all.forEach(r => { r.g.position.y = .14 + Math.abs(Math.sin(u * PI * 3)) * .7; }))); await m.say(T.vaiOk, 'vai'); } });
      body.remove(); set('e', null); set('m', null);
    }

    // ---------- có tiếng gầm ngoài bãi biển: đi tắc xi
    hold(); await m.say(T.reng); free(); await m.ride('taxi', { say: T.xe }); await m.go({ x: bx + 22, z: bz + 9 }, { icon: '🏖️', r: 5.5 }); m.unride(); row.forEach(r => r.remove()); await m.go({ x: bx + 4, z: bz + 10 }, { icon: '🏖️', say: T.bien });

    // 4. (mức 2, 3) MỖI BẠN CẦN MỘT THỨ
    const pals = [], side = [[-9.6, .5], [-6.6, -.2], [6.6, -.2], [9.6, .5]];
    if (!L1) {
      const ids = lv === 2 ? ['buon', 'gian', 'so'] : IDS, ks = some(Object.keys(KIND), 4), night = p => { for (const [a, b, r] of [[-1.1, 2.7, .6], [0, 3.05, .8], [1.1, 2.7, .6]]) p.ball(a, b, -.5, r, '#3a3568', { seg: 10 }); p.raw(starGeo(), .1, 3.1, .3, .26, .26, .26, '#ffe98a', { flat: 1 }); };
      await m.sort({ key: 'giup-' + ids.length, label: 'Chọn đồ giúp bạn: ' + ids.map(k => TEN[k]).join(', '), at: 'beach', shot: { pitch: .64, y: 1.8 }, bins: ids.map((k, i) => ({ id: k, color: COLOR[k], build: p => { p.at(0, .1, -.6, 0, alive(ks[i], k, { sub: sub && k !== 'so' }, 1.12)); if (k === 'so') p.at(0, .1, -.6, 0, night, 1.12); } })), items: ids.map(k => ({ bin: k, build: p => p.at(0, 0, 0, 0, TOOLS[k], .9) })),
        ask: T.do, show: it => m.say(TOOL[it.bin][0]), explain: (it, b) => [FACE[b.id], TOOL[it.bin][1]], brief: it => TOOL[it.bin][1], placed: async () => { love(P.x, 3, P.z - .5); await m.nap(700); } });
      ids.forEach((k, i) => { const r = m.prop(plush(ks[i], 'vui'), bx + side[i][0], 0, bz + side[i][1]); hop(r); pals.push(r); });
    }

    // 5. QUÁI GẦM: gầm to mà run, vậy là đang thấy thế nào?
    const qx = bx, qz = bz + 2.6, qy = .9; m.prop(p => { p.cyl(0, -.1, 0, 3.3, .6, '#f1cf86', { r2: 2.9, seg: 24 }); p.cyl(0, .4, 0, 2.9, .5, '#f8dc9a', { r2: 2.3, seg: 24 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i - 2.5) * 2.85, .5, Math.cos(i - 2.5) * 2.85, .2, ['#ff9fc4', '#ffffff', '#ffb98a'][i % 3], { seg: 7, sy: .6 }); }, qx, 0, qz, { shadow: false }); hold(); m.shot({ x: qx, z: qz, y: 2.4, yaw: 0, dist: 14, pitch: .28 }); const q = m.prop(quai, qx - 13, 0, qz, { sr: 1.9 }); let amp = 1; const jig = t => { q.g.rotation.z = Math.sin(t * 34) * .035 * amp; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig));
    for (let i = 1; i < 4; i++) { await q.move(qx - 13 + i * 13 / 3, i === 3 ? qy : 0, qz, 520, 1.5); G.sfx('pop'); } bg(m.tween(900, u => { const s = 1 + Math.sin(u * PI) * .18; q.g.scale.set(s, s, s); })); await m.say(T.gam, 'quai');
    { const ids = L1 ? ['vui', 'so'] : lv === 2 ? ['vui', 'gian', 'so'] : IDS;
      await m.choose({ key: 'quai-so-' + ids.length, label: 'Gầm to mà run: bạn ấy đang sợ', at: { x: bx, z: bz + 10.4 }, gap: ids.length === 3 ? 7.2 : 0, shot: { y: 2.6, dist: ids.length > 2 ? 21 : 18.5, pitch: ids.length === 3 ? .52 : .42 }, options: ids.map(k => ({ ok: k === 'so', k, color: COLOR[k], build: p => p.at(0, .1, 0, 0, ball(k), .74) })), ask: [T.run, T.hoi], explain: o => GAM[o.k], brief: o => [GAM[o.k], T.runB], after: T.soRoi }); }

    // 6. HÍT THỞ: ngửi hoa rồi thổi nến, Quái Gầm phồng lên rồi xẹp xuống
    {
      const n = L1 ? 2 : 3, ax = bx, az = bz + 9.2, F = m.prop(flower, ax - 5.4, 0, az - 3.2), K = m.prop(candle, ax + 5.4, 0, az - 3.2), fl = m.prop(flame, ax + 5.4, 2.15, az - 3.2, { shadow: false }); let done = 0, full = false;
      const lb = m.label('<div class="CT-c item" style="flex-direction:row;gap:8px"></div>', { x: qx, y: 6.4, z: qz }, { far: 300, ref: 20, max: 1 }), draw = () => { lb.el.firstChild.innerHTML = range(Math.max(n, done)).map(i => `<svg viewBox="0 0 40 40" style="width:46px;height:46px"><circle cx="20" cy="20" r="16" fill="${i < done ? '#8fe3ff' : '#fffaf0'}" stroke="${INK}" stroke-width="4"/></svg>`).join(''); }; draw();
      const size = async (s, ms) => { const a = q.g.scale.x; await m.tween(ms, u => { const v = a + (s - a) * u; q.g.scale.set(v, 1 + (v - 1) * .75, v); }); };
      const hit = async ms => { if (full) return; full = true; fl.g.visible = true; bg(m.tween(ms, u => F.g.scale.setScalar(1 + Math.sin(u * PI) * .2))); await size(1.32, ms); }, tho = async ms => { if (!full) return; full = false; fl.g.visible = false; await size(1, ms); done++; amp = Math.max(.15, 1 - done / n); draw(); };
      const reset = () => { done = 0; full = false; amp = 1; fl.g.visible = true; q.g.scale.setScalar(1); draw(); };
      await m.make({ key: 'tho-' + n, label: `Hít thở ${n} lần cho đỡ sợ`, at: { x: ax, z: az }, okAt: [7.6, 2.9], shot: { x: 0, z: -3.4, y: 2.7, dist: 20, pitch: .4 },
        build: a => { a.pad(-5.4, -1, '', () => hit(650), { color: '#ff9fc4', y: 1.5 }); a.pad(5.4, -1, '', () => tho(650), { color: '#ffd97a', y: 1.5 }); },
        check: () => done === n || { n: done }, reset, wrong: () => { reset(); done = n - 1; draw(); }, solve: async fast => { reset(); for (let i = 0; i < n; i++) { await hit(fast ? 60 : 800); await tho(fast ? 60 : 800); } },
        ask: [T.hoa, S.tho(n)], explain: r => (r.n > n ? [T.thua, S.tho(n)] : [S.moi(r.n), T.them]), brief: r => [r.n > n ? T.thua : S.moi(r.n), S.tho(n)] });
      lb.remove(); F.remove(); K.remove(); fl.remove();
    }

    // ---------- bất ngờ: thở mạnh quá, áo lông bay mất
    hold(); amp = .3; m.shot({ x: qx, z: qz + .6, y: 3, yaw: 0, dist: 14, pitch: .3 }); C.pal.spot = { x: qx - 3.9, z: qz + 4.6 }; if (L1) some(Object.keys(KIND), 4).slice(0, 3).forEach((k, i) => pals.push(m.prop(plush(k, 'vui'), bx + side[i][0], 0, bz + side[i][1])));
    pals.forEach((r, i) => bg(r.move(qx + [-6.3, -4, 4, 6.3][i], 0, qz - .6 + (i % 3 ? 0 : .8), 900, 1))); bg(m.walk(qx + 3.6, qz + 4.4));
    const big = m.tween(1700, u => { const s = 1 + u * .5; q.g.scale.set(s, 1 + u * .3, s); }); await Promise.all([big, m.say(T.phu)]); C.W.ticks.delete(jig); q.remove(); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .45);
    const ck = m.prop(chick, qx, 2.6, qz + .6, { s: 1.6 }), fly = range(16).map(i => { const a = i * 2.4, r = m.prop(puff, qx + Math.cos(a) * 1.2, 1.6 + (i % 4) * .7, qz + Math.sin(a) * .8, { shadow: false }), pal = pals[i]; return bg(pal ? r.move(pal.x, 1.95, pal.z - .1, 1300, 3.4) : r.move(qx + Math.cos(a) * (4.4 + i % 5), 0, qz + 1 + Math.sin(a) * (2 + i % 3), 1000 + i * 40, 3.5)); });
    bg(ck.move(qx, qy, qz + .6, 900, .8)); await m.say(T.phuu, 'quai'); await Promise.all(fly); m.carry({ build: p => p.at(0, -.35, 0, 0, puff, 1.05) }); m.shot({ x: qx, z: qz + 1, y: 1.9, yaw: 0, dist: 10.5, pitch: .3 }); await m.say([T.chip1, T.chip2], 'chip'); free();
    await m.go({ x: qx, z: qz + 3.9 }, { say: T.lai, icon: '💛', r: 1.8 }); hold(); m.shot({ x: qx, z: qz + 1, y: 2, yaw: 0, dist: 12, pitch: .28 }); C.pal.spot = { x: qx - 1.8, z: qz + 4.1 }; bg(m.walk(qx + 1.7, qz + 3.9).then(() => { const x = P.x, z = P.z; P.v = 0; return m.tween(300, u => { P.x = x + (qx + 1.7 - x) * u; P.z = z + (qz + 3.9 - z) * u; P.yaw = Math.atan2(qx - P.x, qz - P.z); }); }));     // đứng nép bên phải, quay mặt về gà con
    love(qx, 3, qz + 1.4, 5);
    if (giver) { giver.to = null; giver.x = bx + 13; giver.z = bz + 9; bg(m.npcTo('nhospital', qx + (pals.length > 3 ? 8 : 5.9), qz + .8, 9)); }
    bg(ck.move(qx, qy, qz + .6, 900, 1.6)); await m.say(T.chip3, 'chip'); pals.forEach(hop); m.play('cheer', 1500).catch(() => {}); await m.say(T.toc);
    IDS.forEach((k, i) => { const b = m.prop(p => { p.ball(0, 1, 0, .85, COLOR[k], { seg: 16 }); face(p, k, .85, 1, true); p.cyl(0, -1.6, 0, .03, 1.8, '#ffffff', { seg: 4 }); }, qx - 4.5 + i * 3, .5, qz - 2, { shadow: false }); bg(b.move(b.x, 4.2 + (i % 2) * .5, b.z, 1500 + i * 150)); }); m.shot({ x: qx, z: qz, y: 3, yaw: 0, dist: 15.5, pitch: .24 }); await m.say(T.ai);
  }

  const lines = () => {
    const o = [...Object.values(T), ...Object.values(FACE), ...Object.values(EYE), ...Object.values(MOUTH), ...Object.values(GAM), ...Object.values(TOOL).flat()];
    for (const k of IDS) o.push(S.tim(k), S.can(k), S.o(k), S.vai(k)); for (const l of [1, 2, 3]) { for (const s of Object.values(STORY[l]).flat()) o.push(s[1], s[2]); o.push(...Object.values(VAI[l])); } for (let n = 0; n <= 12; n++) o.push(S.moi(n)); o.push(S.tho(2), S.tho(3));
    return [...new Set(o)];
  };

  C.mission({ id: 'camxuc', kid: 'bum', area: 'kn', skill: 'kn.camxuc', title: 'Bác sĩ cảm xúc và Quái Gầm', icon: '💗', giver: 'nhospital', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ của Bum: làm thuyền phó ở Bến Cảng. So sánh số thùng, chất hàng cho thuyền cân, rồi tìm ra ai làm thuyền nghiêng mãi
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)];
  const RED = '#f0584c', BLUE = '#3f86e0', CREAM = '#fff8ea', YEL = '#ffc93d', WOOD = '#e0a45c', INK = '#2b2140';

  // ---------- kho số. Mọi câu đọc đều ghép từ các bảng này
  const POOL = {
    1: { ship: [[2, 5], [3, 6], [1, 4], [2, 4], [3, 5]], order: [[1, 3, 6], [2, 4, 5], [2, 3, 5], [1, 4, 6]], bal: [[5, 3], [4, 2], [6, 4], [5, 4], [6, 3]], sea: [4, 5, 6] },
    2: { ship: [11, 12, 13, 14, 15], sort: [[6, 7, 8, 9], [11, 12, 13, 15, 17]], order: [[9, 12, 15, 18], [8, 11, 14, 20], [7, 13, 16, 19], [10, 12, 17, 20]], bal: [[9, 6], [8, 5], [10, 6], [6, 9], [7, 10], [5, 8]], kg: [[12, 15, 17], [9, 11, 14], [13, 16, 18], [10, 13, 19]], sea: [[9, 6], [8, 5], [10, 6], [11, 8], [12, 8]] },
    3: { ship: [[8, 11], [12, 15], [10, 13], [14, 17], [16, 19]], sort: [[[4, 3], [5, 4], [2, 6], [6, 3]], [[8, 4], [6, 5], [7, 6], [9, 3], [5, 8]]], order: [[20, 15, 12, 2], [19, 16, 13, 9], [18, 14, 11, 8], [17, 13, 12, 7]], bal: [[9, 5], [10, 4], [8, 4], [10, 6], [9, 3], [3, 9], [4, 8], [5, 9]], sea: [[7, 2, 5], [8, 2, 6], [6, 3, 5], [7, 3, 6], [8, 3, 7]] },
  };
  const COL = { vàng: '#ffd23f', tím: '#a884f0', cam: '#ff9440' }, KS = Object.keys(COL);
  const S = {
    cmp: (a, b) => `${cap(N[a])} ${a > b ? 'nhiều hơn' : a < b ? 'ít hơn' : 'bằng'} ${N[b]}.`, eq: (a, d) => `${cap(N[a])} bằng ${N[a]}, không ${d > 0 ? 'nhiều' : 'ít'} hơn.`,
    pickd: n => `Con chọn thuyền chở ${N[n]} thùng.`, than: (n, d) => `Thuyền của bác chở ${d > 0 ? 'nhiều' : 'ít'} hơn ${N[n]} thùng.`, but: n => `Nhưng chở ít hơn ${N[n]} thùng.`,
    box: n => `Thùng này có ${N[n]} quả dứa.`, box2: (a, b) => `Thùng này có ${N[a]} quả dứa và ${N[b]} quả xoài.`, sum: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}.`, on: (a, b) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[b]}.`,
    now: (n, d) => `Bây giờ ${N[n]} là số ${d > 0 ? 'lớn' : 'nhỏ'} nhất.`,
    side: (c, n) => `Bên ${c} có ${N[n]} thùng.`, add: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, sub: (a, b) => `${cap(N[a])} bớt ${N[b]} là ${N[a - b]}.`, both: n => `Con biết vì mỗi bên đều có ${N[n]} thùng.`,
    same: c => `Thùng ${c} nặng bằng thùng gỗ.`, more: c => `Thùng ${c} nặng hơn thùng gỗ.`, kg: (c, n) => `Thùng ${c} nặng ${N[n]} ki-lô.`, hv: (a, b) => `Thùng ${a} nặng hơn thùng ${b}.`, hv2: (a, b) => `Nhưng thùng ${a} nặng hơn thùng ${b}.`, chose: c => `Con chọn thùng ${c}.`, found: c => `Đúng rồi, thùng ${c} nặng nhất!`,
    voi: n => `Bé Voi nặng bằng ${N[n]} bao cát.`, vit: n => `Bác Vịt Bơ nặng bằng ${N[n]} bao cát.`, take: n => `Con nhặt ${N[n]} bao cho hai bên bằng nhau nhé.`, got: n => `Con nhặt ${N[n]} bao.`, have: n => `Bên xanh có sẵn ${N[n]} bao cát rồi.`, tot: n => `Bên xanh sẽ có ${N[n]} bao.`, why: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`,
  };
  const L = {
    fog: 'Cạp cạp! Sương mù dày quá, bác chẳng thấy gì cả!', horn: 'Mình kéo còi thổi sương bay đi nào. Tu tu!', which: 'Ơ, thuyền nào cũng giống nhau! Thuyền nào của bác?', more: 'Thuyền của bác chở nhiều thùng hơn.', less: 'Thuyền của bác chở ít thùng hơn.', find: 'Con đi tới đúng thuyền của bác nhé.', mine: 'Đúng thuyền Vịt Vàng của bác rồi! Cám ơn con!', clue: 'Con nhớ cả hai điều bác nói nhé.',
    s1: 'Thuyền nhỏ chở thùng có ít hơn mười quả.', s2: 'Tàu lớn chở thùng có nhiều hơn mười quả.', s3: 'Con cộng dứa và xoài, rồi so với mười nhé.', s4: 'Hàng lên đúng tàu hết rồi!',
    o1: 'Thuyền chở ít nhất ra khơi trước.', o1b: 'Con đi từ ít nhất đến nhiều nhất nhé.', o2: 'Thuyền chở nhiều nhất ra khơi trước.', o2b: 'Con đi từ nhiều nhất đến ít nhất nhé.', oless: 'Vẫn còn thuyền chở ít hơn.', omore: 'Vẫn còn thuyền chở nhiều hơn.', o3: 'Tu tu! Các thuyền ra khơi hết rồi!',
    b0: 'Bác chất hàng lên thuyền Vịt Vàng. Ối, nghiêng rồi!', b1: 'Con thêm thùng vào bên xanh cho cân nhé.', b2: 'Con thêm hoặc bớt thùng bên xanh cho cân nhé.', b3: 'Hết thùng mới rồi con ạ.', b4: 'Con chuyển thùng giữa hai bên cho cân nhé.', un: 'Hai bên chưa bằng nhau nên thuyền còn nghiêng.',
    t1: 'Cân rồi! Nhổ neo thôi!', t2: 'Ối ối! Sao thuyền lại nghiêng nữa?', t3: 'Khò khò... Khò khò...', t4: 'Suỵt! Có thùng nào đang ngáy kìa con!',
    h1: 'Con đi vào từng thùng để cân thử nhé.', h2: 'Tìm thùng nặng hơn thùng gỗ, rồi vào ô dấu tích.', h3: 'Để thùng nặng nhất trên cân, rồi vào ô dấu tích.', h4: 'Bên nào nặng hơn thì bên đó chìm xuống.', h5: 'Vẫn còn thùng nặng hơn nữa.', h6: 'Con chưa đặt thùng nào lên cân.', h7: 'Thùng nào nặng nhất hả con?',
    e1: 'Oa! Tớ là bé Voi Bông đây!', e2: 'Tớ muốn ra biển nên trốn vào thùng, rồi ngủ quên mất!', e4: 'Lần sau bé Voi nhớ hỏi người lớn trước nhé.', e5: 'Bác chèo thuyền ra trước. Con dắt bé Voi đi bộ nhé.', go: 'Mình cùng bé Voi ra Bãi Biển nào!',
    w1: 'Bé Voi ngồi vào là thuyền nghiêng ngay!', w2: 'Con nhặt thêm bao cát cho hai bên bằng nhau nhé.', w3: 'Hai bác cháu ngồi cùng bên đỏ.', w4: 'Hai bên bằng nhau rồi!',
    f1: 'Hoan hô! Thuyền cân rồi, không nghiêng nữa!', f2: 'Voi phun nước làm cầu vồng tặng thuyền phó đây!',
  };

  // ---------- hình vẽ
  const box1 = (p, x, y, z, s, c = WOOD) => { p.box(x, y, z, s, s, s, c); for (const k of [.06, .74]) p.box(x, y + s * k, z + s * .5, s * 1.02, s * .2, .05, '#f6cf94', { flat: 1 }); };
  // thuyền nhỏ ở bệ đáp án: n thùng nhìn thấy được, hoặc hàng phủ bạt (n = 0)
  const mini = (c, n) => p => p.at(0, .1, -.9, 0, q => {
    const two = c === 'hai', hue = s => (two ? (s < 0 ? RED : BLUE) : c); if (two) for (const s of [-1, 1]) q.soft(s * .88, 0, 0, 1.76, .8, 1.5, hue(s), { b: .2 }); else q.soft(0, 0, 0, 3.5, .8, 1.5, c, { b: .22 }); for (const s of [-1, 1]) q.cone(s * 1.5, .42, 0, .62, 1, hue(s), { seg: 10, rz: -s * PI / 2 }); q.box(0, .74, 0, 3.7, .13, 1.6, CREAM);
    for (const s of [-1, 1]) { q.ball(s * .3, .46, .76, .13, '#ffffff', { seg: 8, sz: .5 }); q.ball(s * .3, .46, .83, .07, INK, { seg: 6, sz: .5 }); }
    if (n) for (let i = 0; i < n; i++) box1(q, (i % 3 - 1) * .86, .87 + (i > 2 ? .8 : 0), 0, .76); else { q.soft(0, .85, 0, 2.7, 1.1, 1.2, '#8bcf7c', { b: .3 }); for (const x of [-.7, .7]) q.box(x, .85, 0, .1, 1.14, 1.26, '#4f9a52'); }
  });
  const HULL = ['#ff7a6b', '#ffc93d', '#5fb8f3', '#9a7be0'];
  const pool = (w, d) => p => { p.ball(0, .02, 0, w + .5, '#f3e2bd', { sy: .006, sz: (d + .5) / (w + .5), seg: 26, flat: 1 }); p.ball(0, .05, 0, w, '#46bdea', { sy: .006, sz: d / w, seg: 26, flat: 1 }); for (let i = 0; i < 7; i++) p.box(-w * .7 + i * w * .23, .1, (i * 37 % 10 / 10 - .5) * d, 1, .02, .1, '#c9f0ff', { flat: 1 }); };
  // thuyền Vịt Vàng: nửa đỏ (trái), nửa xanh (phải)
  const bigBoat = p => {
    for (const [s, c] of [[-1, RED], [1, BLUE]]) { p.soft(s * 2.65, 0, 0, 5.3, 1.05, 2.2, c, { b: .25 }); p.cone(s * 5, .55, 0, .85, 1.5, c, { seg: 12, rz: -s * PI / 2 }); p.box(s * 2.7, .98, 0, 5.4, .14, 2.3, CREAM); p.ball(s * .5, .62, 1.12, .24, '#ffffff', { seg: 10, sz: .5 }); p.ball(s * .5, .62, 1.24, .13, INK, { seg: 8, sz: .5 }); }
    p.ball(0, .4, 1.15, .3, '#ff9440', { seg: 10, sy: .35, sz: .9 }); p.cyl(0, 1, -.75, .1, 4.4, CREAM, { seg: 8 }); p.ball(0, 5.45, -.75, .18, YEL, { seg: 8 }); p.sign(0, 4, -.62, '🦆', { w: 1.5, h: 1.2, bg: '#ffe98a', fg: INK, frame: CREAM });
  };
  const bagOne = (p, s = 1) => { p.soft(0, 0, 0, .86 * s, .6 * s, .7 * s, '#f1cf8e', { b: .2 * s }); p.cyl(0, .54 * s, 0, .13 * s, .22 * s, '#d9ac62', { r2: .24 * s, seg: 8 }); p.ring(0, .58 * s, 0, .15 * s, .04 * s, RED, { rx: PI / 2, seg: 10 }); };
  const mystery = c => p => { p.box(0, 0, 0, 1.6, 1.4, 1.5, COL[c]); for (const y of [.08, 1.1]) p.box(0, y, .02, 1.7, .22, 1.56, CREAM); p.sign(0, .4, .8, '?', { w: .8, h: .65, bg: 'none', fg: INK, board: false }); };
  const plain = p => box1(p, 0, 0, 0, 1.15);
  const BAG = '<svg viewBox="0 0 40 40" style="width:34px;height:34px"><path d="M9 14Q2 36 9 37H31Q38 36 31 14Z" fill="#f1cf8e" stroke="#2b2140" stroke-width="3"/><path d="M12 13L9 4H31L28 13Z" fill="#d9ac62" stroke="#2b2140" stroke-width="3"/></svg>';
  const num = (n, z = 76) => `<span style="font-size:${z}px">${n}</span>`;

  async function steps(m, lv) {
    const B = C.blocks.port, E = C.blocks.beach, D = POOL[lv], P = C.player, giver = m.npc('nport'), W = C.W;
    m.clean(() => { if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const tick = f => { let l = 0; const k = t => { const dt = Math.min(.05, l ? t - l : .016); l = t; f(t, dt); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return () => W.ticks.delete(k); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 1.8, dist: 14, pitch: .32, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    // thuyền lớn: nghiêng về bên nặng hơn
    const boat = (x, z, ty = 4.1) => {
      const r = m.prop(bigBoat, x, .1, z, { shadow: false }), kids = { l: [], r: [] }, sway = { to: 0 }; r.lab = {};
      for (const [k, s, c] of [['l', -1, RED], ['r', 1, BLUE]]) { const h = G.el('div', 'CT-c item', ''); h.style.borderColor = c; h.style.visibility = 'hidden'; r.lab[k] = h; r['L' + k] = m.label(h, () => ({ x: r.x + s * 3, y: ty, z }), { cls: 'pt', far: 300, ref: 24, min: .6, max: 1 }); }
      r.off = tick((t, dt) => { r.g.rotation.z += (sway.to + Math.sin(t * 1.6) * .008 - r.g.rotation.z) * Math.min(1, dt * 5); });
      r.lean = d => { sway.to = Math.max(-.15, Math.min(.15, d * .045)); };
      r.fill = (k, n, f = q => box1(q, 0, 0, 0, .82)) => { const a = kids[k]; while (a.length > n) r.g.remove(a.pop()); while (a.length < n) { const i = a.length, g = mesh(f); g.position.set((k === 'l' ? -1 : 1) * (.95 + (i % 5) * .92), 1.12 + Math.floor(i / 5) * .86, .15); r.g.add(g); a.push(g); } };
      r.tag = (k, h) => { r.lab[k].style.visibility = h ? '' : 'hidden'; r.lab[k].innerHTML = h || ''; };
      r.set = (a, b) => { r.fill('l', a); r.fill('r', b); r.tag('l', a); r.tag('r', b); r.lean(a - b); };
      r.kill = () => { r.off(); r.Ll.remove(); r.Lr.remove(); r.remove(); }; return r;
    };
    // cân đòn: bên nào nặng thì chìm
    const scales = (x, z, s = 1) => {
      const r = m.prop(p => { p.cyl(0, 0, 0, 1.1, .3, '#5b6b86', { seg: 16 }); p.cyl(0, .2, 0, .16, 3.1, '#5b6b86', { seg: 8 }); p.ball(0, 3.4, 0, .26, YEL, { seg: 9 }); }, x, 0, z, { s, shadow: false }), beam = mesh(p => p.box(0, -.1, 0, 4.9, .2, .24, YEL)); beam.position.y = 3.25; r.g.add(beam);
      const pans = [-1, 1].map(k => { const g = mesh(p => { p.cyl(0, 0, 0, 1.1, .14, YEL, { seg: 18 }); for (const a of [-1, 1]) p.box(a * .5, .1, 0, .05, 2.15, .05, '#5b6b86', { rz: a * .46 }); }); r.g.add(g); return { g, k, it: null }; }); let to = 0;
      const pose = a => { beam.rotation.z = a; for (const q of pans) q.g.position.set(q.k * 2.4 * Math.cos(a), 3.25 + q.k * 2.4 * Math.sin(a) - 2.2, 0); }; pose(0);
      const off = tick((t, dt) => pose(beam.rotation.z + (to - beam.rotation.z) * Math.min(1, dt * 5)));
      r.put = (i, f) => { const q = pans[i]; if (q.it) q.g.remove(q.it); q.it = f ? mesh(f) : null; if (q.it) { q.it.position.y = .14; q.g.add(q.it); } }; r.lean = d => { to = d * .24; }; r.kill = () => { off(); r.remove(); }; return r;
    };
    // về chỗ trống trước, để đi tiếp không giẫm nhầm bệ khác
    const home = (x, z) => (C.auto && C.auto !== 'walk' ? (C.tp(x, z), m.nap(20)) : m.walk(x, z));
    const guest = (look, x, z) => { const r = m.prop(() => { }, x, 0, z), v = C.villager(look); r.v = v; r.anim = 'idle'; r.g.add(v.g); tick(t => v.pose(r.anim, t)); return r; };
    const voiSay = async l => { if (voi) voi.anim = 'talk'; try { await m.say(l, 'khach'); } finally { if (voi) voi.anim = 'idle'; } }; let voi = null;

    // ---- mở: sương mù trên bến
    const fog = Array.from({ length: 16 }, (_, i) => m.prop(p => { p.ball(0, 0, 0, 1.9, '#ffffff', { seg: 10, sy: .6, flat: 1 }); p.ball(1.6, -.2, .2, 1.3, '#f1f6fb', { seg: 9, sy: .6, flat: 1 }); p.ball(-1.5, -.2, .1, 1.2, '#f1f6fb', { seg: 9, sy: .6, flat: 1 }); }, B.x - 11 + (i % 6) * 4.2, 1.2 + Math.floor(i / 6) * 1.8, B.z + 2 - (i % 3) * 1.3, { shadow: false }));
    await scene({ x: B.x, z: B.z + 3, dist: 19, y: 2.6 }, async () => {
      await m.say(L.fog); await Promise.all([m.say(L.horn), ...fog.map((f, i) => m.nap(300 + i * 50).then(() => f.move(f.x + (i % 2 ? 1 : -1) * 26, 9, f.z, 1700)))]); fog.forEach(f => f.remove()); G.sfx('star'); await m.say(L.which);
    });

    // ---- 1. thuyền nào của bác Vịt
    {
      let opts, ask, label, key, ex; const d = pick([1, -1]);
      if (lv === 1) { const v = pick(D.ship), good = d > 0 ? v[1] : v[0], bad = d > 0 ? v[0] : v[1]; opts = [good, bad]; ask = [d > 0 ? L.more : L.less, L.find]; key = `thuyen-${v.join('-')}-${d > 0 ? 'nhieu' : 'it'}`; label = `${v.join(' và ')}: số nào ${d > 0 ? 'nhiều' : 'ít'} hơn`; ex = o => [S.pickd(o.v), S.cmp(bad, good)]; }
      else if (lv === 2) { const n = pick(D.ship); opts = [n + 3 * d, n, n - 2 * d]; ask = [S.than(n, d), L.find]; key = `thuyen-${d > 0 ? 'hon' : 'kem'}-${n}`; label = `Số nào ${d > 0 ? 'nhiều' : 'ít'} hơn ${n}`; ex = o => [S.pickd(o.v), o.v === n ? S.eq(n, d) : S.cmp(o.v, n)]; }
      else { const [a, b] = pick(D.ship), lo = a - pick([0, 1]), hi = b + pick([0, 1]); opts = [a + pick([1, 2]), lo, hi]; ask = [S.than(a, 1), S.but(b), L.find]; key = `thuyen-giua-${a}-${b}`; label = `Số nào nhiều hơn ${a} và ít hơn ${b}`; ex = o => [S.pickd(o.v), o.v === a ? S.eq(a, 1) : o.v === b ? S.eq(b, -1) : S.cmp(o.v, o.v < a ? a : b), L.clue]; }
      await m.choose({ key, label, gap: lv === 1 ? 8 : 6.6, options: opts.map((v, i) => ({ ok: !i, v, html: num(v), y: 3.7, build: mini('hai', lv === 1 ? v : 0) })), ask, explain: ex, after: L.mine });
    }

    // ---- 2. (mức 2, 3) xếp thùng lên tàu: ít hơn mười, nhiều hơn mười
    if (lv > 1) {
      const items = D.sort.flatMap((l, k) => G.shuffle(l).slice(0, 2).map(v => ({ v, bin: k ? 'b' : 'a', t: lv === 3 ? v[0] + v[1] : v, build: p => box1(p, 0, 0, 0, 1.5), html: num(lv === 3 ? `${v[0]}🍍 + ${v[1]}🥭` : `${v}🍍`, 42) })));
      await m.sort({ key: `so-voi-10-${lv}`, label: lv === 3 ? 'Cộng rồi so với 10' : 'So sánh với 10', gap: 9.5, bins: [{ id: 'a', html: num('&lt; 10', 60), y: 3.7, build: mini(HULL[1], 0) }, { id: 'b', html: num('&gt; 10', 60), y: 4.7, build: p => p.at(0, 0, -.6, 0, q => mini(HULL[2], 0)(q), 1.5) }], items,
        ask: lv === 3 ? [L.s1, L.s2, L.s3] : [L.s1, L.s2], show: it => m.say(lv === 3 ? S.box2(...it.v) : S.box(it.v)), explain: (it, o) => (lv === 3 ? [S.on(...it.v), o.id === 'a' ? L.s1 : L.s2] : [S.cmp(it.t, 10), o.id === 'a' ? L.s1 : L.s2]), brief: it => (lv === 3 ? [S.sum(...it.v), S.cmp(it.t, 10)] : S.cmp(it.t, 10)), after: L.s4 });
    }

    // ---- 3. thuyền ra khơi theo thứ tự
    {
      const l = pick(D.order), d = lv === 3 ? 1 : -1, hue = G.shuffle(HULL), sea = []; await m.order({ key: 'ra-khoi-' + l.join('-'), label: `Xếp ${d > 0 ? 'từ nhiều đến ít' : 'từ ít đến nhiều'}: ` + l.join(', '), gap: l.length > 3 ? 5.6 : 6.8, items: l.map((v, i) => ({ pos: i, v, html: num(v), y: 3.7, build: mini(hue[i], lv === 1 ? v : 0) })), ask: d > 0 ? [L.o2, L.o2b] : [L.o1, L.o1b],
        explain: o => [S.pickd(o.v), d > 0 ? L.omore : L.oless], brief: (o, p) => [S.pickd(o.v), S.now(l[p], d)],
        placed: async (o, k) => { const r = m.prop(mini(hue[k], 0), P.x, 1, P.z - 1, { s: .55, shadow: false }); sea.push(r); G.sfx('star'); await r.move(B.x - 1.4 + k * 2.3, .1, B.z - 5, 900, 4); if (k < l.length - 1) await home(B.x, B.z + 12.4); }, after: L.o3 });
      Promise.all(sea.map((r, i) => m.nap(i * 250).then(() => r.move(r.x - 16, .1, r.z, 5200)))).then(() => sea.forEach(r => r.remove())).catch(() => { });
    }

    // ---- 4. chất hàng cho thuyền cân
    const lake = m.prop(pool(7.4, 2.1), B.x, 0, B.z + 1.5, { shadow: false }), ship = boat(B.x, B.z + 1.5), [R, G0] = pick(D.bal), tot = R + G0; let red = R, blue = G0, each = lv === 3 ? tot / 2 : R;
    ship.set(R, G0); await scene({ x: B.x, z: B.z + 2, dist: 15 }, () => m.say(L.b0));
    const put = b => { blue = b; if (lv === 3) red = tot - b; ship.set(red, blue); }, step = d => { const b = blue + d; if (b < 0 || b > 10 || (lv === 3 && (tot - b < 0 || tot - b > 10))) { G.sfx('wrong'); return; } put(b); }, dif = Math.abs(each - G0), up = each > G0;
    await m.make({ key: `can-${R}-${G0}${lv === 3 ? '-chuyen' : ''}`, okAt: [9, 2.6], shot: { z: -2, y: 1.8, dist: 20, pitch: .5 }, label: lv === 3 ? `Chuyển cho hai bên bằng nhau: ${R} và ${G0}` : `Làm cho ${G0} bằng ${R}`,
      build: a => { if (lv === 3) { a.pad(-4, .6, '⬅️📦', () => step(-1), { color: '#ff9a90', y: 1.5 }); a.pad(4, .6, '📦➡️', () => step(1), { color: '#8fc0ff', y: 1.5 }); } else { a.pad(-4, .6, '➖', () => step(-1), { color: '#ffd97a', y: 1.5 }); a.pad(4, .6, '➕', () => step(1), { color: '#8fc0ff', y: 1.5 }); } },
      check: () => red === blue || { red, blue }, reset: () => put(G0), wrong: () => put(blue === each - 1 ? each + 1 : each - 1), solve: async fast => { if (fast) return put(each); while (blue !== each) { put(blue + (up ? 1 : -1)); G.sfx('pop'); await m.nap(800); } },
      ask: [S.side('đỏ', R), S.side('xanh', G0), ...(lv === 1 ? [L.b1] : lv === 2 ? [L.b2] : [L.b3, L.b4])], explain: r => [S.side('đỏ', r.red), S.side('xanh', r.blue), L.un],
      brief: lv === 3 ? [up ? S.sub(R, dif) : S.add(R, dif), up ? S.add(G0, dif) : S.sub(G0, dif)] : up ? S.add(G0, dif) : S.sub(G0, dif), after: S.both(each) });

    // ---- bất ngờ: bằng nhau rồi mà vẫn nghiêng
    const order = G.shuffle(KS), heavy = pick(order); let sus = [];
    await scene({ x: B.x, z: B.z + 2, dist: 14 }, async () => {
      await m.say(L.t1); ship.lean(3); G.sfx('wrong'); await m.nap(500); await m.say(L.t2); await m.say(L.t3, 'khach'); await m.say(L.t4); sus = order.map((c, i) => m.prop(mystery(c), B.x + (i - 1) * 2.6, 0, B.z + 5)); G.sfx('pop'); await m.nap(900);
    });
    ship.kill(); lake.remove(); sus.forEach(r => r.remove());

    // ---- 5. thám tử cân thùng
    if (lv < 3) {
      const sc = scales(B.x, B.z + .4, 1.35), kg = {}, ws = lv === 2 ? pick(D.kg) : null; let sel = null, i = 0; if (ws) { kg[heavy] = ws[2]; for (const c of order) if (c !== heavy) kg[c] = ws[i++]; } const pads = {}, tag = lv === 2 ? m.label('<div class="CT-c item" style="visibility:hidden"></div>', () => ({ x: B.x + 3.3, y: 3.2, z: B.z + .4 }), { cls: 'pt', far: 300, ref: 24 }) : null;
      if (lv === 1) sc.put(1, plain); sc.lean(lv === 1 ? -1 : 0);
      const weigh = c => { sel = c; sc.put(0, c && mystery(c)); if (lv === 1) sc.lean(!c ? -1 : c === heavy ? 1 : 0); else { sc.put(1, c && (p => { p.cyl(0, 0, 0, .75, .9, '#5b6b86', { r2: .55, seg: 12 }); p.ring(0, 1.1, 0, .25, .08, '#5b6b86', { seg: 10 }); })); const e = tag.el.firstChild; e.style.visibility = c ? '' : 'hidden'; if (c) e.textContent = kg[c]; } if (c) pads[c].card.innerHTML = lv === 2 ? num(kg[c], 56) : c === heavy ? '⬇️' : '='; };
      const tell = c => (lv === 2 ? S.kg(c, kg[c]) : c === heavy ? S.more(c) : S.same(c)), low = order.filter(c => c !== heavy);
      await m.make({ key: lv === 1 ? 'can-thung' : 'can-ky-' + ws.join('-'), label: lv === 1 ? 'Cân để tìm thùng nặng hơn' : `Số ký nào lớn nhất: ${ws.join(', ')}`, okAt: [9, 3], shot: { z: -2, y: 2, dist: 20, pitch: .46 },
        build: a => order.forEach((c, k) => { pads[c] = a.pad((k - 1) * 5.4, .3, '❔', () => { weigh(c); return m.say(tell(c)); }, { color: COL[c], y: 2, build: p => p.at(0, .1, -.7, 0, mystery(c)) }); }),
        check: () => sel === heavy || { sel }, reset: () => weigh(null), wrong: () => weigh(low[sel === low[0] ? 1 : 0]), solve: async fast => { if (fast) return weigh(heavy); for (const c of [...low, heavy]) { weigh(c); G.sfx('pop'); await m.say(tell(c)); } },
        ask: [L.h1, lv === 1 ? L.h2 : L.h3], explain: r => (!r.sel ? [L.h6, L.h1] : [tell(r.sel), lv === 1 ? L.h4 : L.h5]), brief: r => (!r.sel ? [L.h6, L.h4] : lv === 1 ? [tell(r.sel), L.h4] : [S.kg(heavy, kg[heavy]), S.cmp(kg[heavy], kg[r.sel])]), after: S.found(heavy) });
      if (tag) tag.remove(); sc.kill();
    } else {
      const [mid, low] = order.filter(c => c !== heavy), a = scales(B.x - 4.4, B.z - .6, 1.15), b = scales(B.x + 4.4, B.z - .6, 1.15), clues = [S.hv(mid, low), S.hv(heavy, mid)]; a.put(0, mystery(mid)); a.put(1, mystery(low)); a.lean(1); b.put(0, mystery(mid)); b.put(1, mystery(heavy)); b.lean(-1);
      await m.choose({ key: 'bac-cau', label: 'Suy luận: thùng nào nặng nhất', gap: 5.8, shot: { z: B.z + 7, y: 2.4, dist: 21 }, options: order.map(c => ({ ok: c === heavy, c, color: COL[c], build: p => p.at(0, .1, -.3, 0, mystery(c)) })), ask: [...clues, L.h7], explain: o => [S.chose(o.c), o.c === mid ? S.hv2(heavy, mid) : S.hv2(mid, low)], brief: o => [S.chose(o.c), ...clues], after: S.found(heavy) });
      a.kill(); b.kill();
    }

    // ---- thùng mở ra: bé Voi
    const LOOK = { kind: 'elephant', color: '#a9c4e8', top: '#ff9fc4', bottom: '#ffffff', hat: 'straw', hatColor: '#ff5d8f', s: .95 }, bx = B.x, bz = B.z + 3, cr = m.prop(p => p.at(0, 0, 0, 0, mystery(heavy), 1.6), bx, 0, bz);
    await scene({ x: bx, z: bz, dist: 10.5, y: 1.7 }, async () => {
      await home(bx - 3.6, bz + 1);
      await m.tween(1300, u => { cr.g.rotation.z = Math.sin(u * 30) * .07; }); G.sfx('star'); cr.remove(); voi = guest(LOOK, bx, bz);
      for (const s of [-1, 1]) { const f = m.prop(p => p.box(0, 0, 0, .2, 2, 2.2, COL[heavy]), bx + s * 1.3, 0, bz, { shadow: false }); f.move(bx + s * 3, 0, bz, 500, 1).then(() => f.remove()).catch(() => { }); }
      voi.move(bx, 0, bz, 700, 1.6).catch(() => { }); await voiSay([L.e1, L.e2]); await m.say(L.e4); await m.say(L.e5);
    });

    // ---- dắt bé Voi ra biển
    const way = [], unfollow = tick((t, dt) => {
      const l = way[way.length - 1]; if (!l || Math.hypot(l.x - P.x, l.z - P.z) > .5) way.push({ x: P.x, z: P.z }); if (Math.hypot(P.x - voi.x, P.z - voi.z) > 24) { voi.x = P.x - 2; voi.z = P.z; way.length = 0; }
      const q = way[0]; if (q && Math.hypot(P.x - voi.x, P.z - voi.z) > 2.6) { const dx = q.x - voi.x, dz = q.z - voi.z, k = Math.hypot(dx, dz), v = Math.min(k, dt * Math.max(P.v || 0, 5) * 1.05); if (k < .35) way.shift(); else { voi.x += dx / k * v; voi.z += dz / k * v; voi.g.rotation.y = Math.atan2(dx, dz); } voi.anim = 'walk'; } else voi.anim = 'idle';
      voi.g.position.x = voi.x; voi.g.position.z = voi.z;
    });
    m.prop(pool(7.6, 2), E.x + 1.5, 0, E.z - .4, { shadow: false }); const sail = boat(E.x + 1.5, E.z - .4, 4.7); if (giver && lv < 3) { giver.to = null; giver.x = E.x + 10.4; giver.z = E.z + 1.4; giver.yaw = -.5; }
    m.carry({ build: p => { p.ring(0, .15, 0, .75, .24, RED, { rx: PI / 2, seg: 16 }); for (let i = 0; i < 4; i++) p.box(Math.cos(i * PI / 2) * .75, -.1, Math.sin(i * PI / 2) * .75, .3, .5, .3, CREAM); } });
    await m.go('beach', { say: L.go, icon: '🏖️' }); m.carry(null); unfollow();

    // ---- 6. bao cát cho bé Voi ngồi thuyền
    let v, duck = 0, have = 0; if (lv === 1) v = pick(D.sea); else if (lv === 2) [v, have] = pick(D.sea); else [v, duck, have] = pick(D.sea); const all = v + duck, need = all - have;
    await scene({ x: E.x + 1.5, z: E.z + 1, dist: 15 }, async () => {
      sail.fill('r', have, p => bagOne(p, .95)); sail.lean(-have); await m.nap(300); voi.remove(); const sit = (look, x) => { const u = C.villager(look), o = { anim: 'idle' }; u.g.position.set(x, 1.12, .2); const g = new window.THREE.Group(); g.add(u.g); u.g.position.y = 0; g.position.set(x, 1.12, .2); u.g.position.x = u.g.position.z = 0; sail.g.add(g); tick(t => u.pose(o.anim, t)); return o; };
      voi = sit(LOOK, -3.7); if (duck) voi.duck = sit(giver.def.look, -1.6); sail.lean(3); G.sfx('pop'); sail.tag('l', duck ? `🐘${v} 🦆${duck}` : `🐘${v}`); sail.tag('r', have || '?'); await m.say(L.w1);
    });
    await m.count({ key: `bao-cat-${lv === 3 ? v + '-' + duck + '-' + have : lv === 2 ? v + '-' + have : v}`, label: lv === 1 ? `Lấy cho bằng ${v}` : lv === 2 ? `${have} thêm mấy bằng ${v}` : `${v} + ${duck} = ${have} + mấy`, at: 'beach', n: need, spread: need + 4, item: { icon: BAG, build: p => bagOne(p, 1.35) },
      ask: lv === 1 ? [S.voi(v), S.take(v)] : lv === 2 ? [S.voi(v), S.have(have), L.w2] : [S.voi(v), S.vit(duck), L.w3, S.have(have), L.w2],
      explain: g => [S.got(g), ...(have ? [S.tot(have + g)] : []), S.cmp(have + g, all)], brief: g => (lv === 1 ? [S.got(g), S.cmp(g, v)] : lv === 2 ? S.sum(have, need) : [S.sum(v, duck), S.sum(have, need)]), after: lv === 1 ? L.w4 : S.why(have, need) });

    // ---- kết: cầu vồng trên biển
    const fin = { x: E.x + 1.5, z: E.z + 1, dist: 18, y: 3.2, pitch: .3 };
    await scene(fin, async () => {
      m.walk(E.x + 1, E.z + 5).catch(() => { }); for (let i = 1; i <= need; i++) { sail.fill('r', have + i, p => bagOne(p, .95)); sail.tag('r', have + i); sail.lean(Math.max(0, all - have - i)); G.sfx('pop'); await m.nap(280); }
      voi.anim = 'cheer'; if (voi.duck) voi.duck.anim = 'cheer'; if (giver) giver.anim = 'cheer'; await m.say(L.f1); if (giver) giver.anim = 'idle'; sail.tag('l', ''); sail.tag('r', '');
      const bow = m.prop(p => ['#ff5f5f', '#ff9f43', '#ffd93d', '#5fc95f', '#4aa8f0', '#9a7be0'].forEach((c, i) => p.ring(0, 0, 0, 8.6 - i * .5, .27, c, { seg: 40, flat: 1 })), E.x + 1.5, -.3, E.z - 2.6, { shadow: false }); m.tween(1400, u => bow.g.scale.setScalar(.02 + u * .98)).catch(() => { });
      const drops = Array.from({ length: 14 }, (_, i) => m.prop(p => p.ball(0, 0, 0, .16, '#9fe4ff', { seg: 6, flat: 1 }), E.x - 2.2, 3, E.z + .6, { shadow: false })); tick(t => drops.forEach((d, i) => { const u = (t * .7 + i / 14) % 1; d.g.position.set(E.x - 1.9 + (1.6 + i % 5 * .7) * u, 2.6 + Math.sin(u * PI) * 2.6 - u * 1.4, E.z + .5 + u * .5); }));
      G.burst(innerWidth / 2, innerHeight * .4); await m.say(L.f2, 'khach');
    });
    m.freeze(true); m.shot({ yaw: 0, ...fin });
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.forEach(x => o.add(x)), A = POOL[1], M = POOL[2], H = POOL[3];
    for (const [a, b] of A.ship) add(S.pickd(a), S.pickd(b), S.cmp(a, b), S.cmp(b, a));
    for (const n of M.ship) for (const d of [1, -1]) { add(S.than(n, d), S.eq(n, d), S.pickd(n), S.pickd(n - 2 * d), S.cmp(n - 2 * d, n)); }
    for (const [a, b] of H.ship) { add(S.than(a, 1), S.but(b), S.eq(a, 1), S.eq(b, -1), S.cmp(a - 1, a), S.cmp(b + 1, b)); for (const n of [a - 1, a, b, b + 1]) add(S.pickd(n)); }
    M.sort.flat().forEach(n => add(S.box(n), S.cmp(n, 10))); H.sort.flat().forEach(([a, b]) => add(S.box2(a, b), S.on(a, b), S.sum(a, b), S.cmp(a + b, 10)));
    for (const k of [1, 2, 3]) for (const l of POOL[k].order) for (const n of l) add(S.pickd(n), S.now(n, k === 3 ? 1 : -1));
    for (const c of ['đỏ', 'xanh']) for (let n = 0; n <= 10; n++) add(S.side(c, n));
    for (const k of [1, 2, 3]) for (const [r, b] of POOL[k].bal) { const e = k === 3 ? (r + b) / 2 : r, d = Math.abs(e - b); add(S.both(e), e > b ? S.add(b, d) : S.sub(b, d)); if (k === 3) add(e > b ? S.sub(r, d) : S.add(r, d)); }
    for (const c of KS) { add(S.same(c), S.more(c), S.chose(c), S.found(c)); for (const t of M.kg) t.forEach(n => add(S.kg(c, n))); for (const e of KS) if (e !== c) add(S.hv(c, e), S.hv2(c, e)); } for (const t of M.kg) add(S.cmp(t[2], t[0]), S.cmp(t[2], t[1]));
    const sea = (all, have) => { const n = all - have; for (let g = 1; g <= n + 4; g++) { add(S.got(g), S.cmp(have + g, all)); if (have) add(S.tot(have + g)); } if (have) add(S.have(have), S.sum(have, n), S.why(have, n)); };
    for (const v of A.sea) { add(S.voi(v), S.take(v)); sea(v, 0); } for (const [v, h] of M.sea) { add(S.voi(v)); sea(v, h); } for (const [v, d, h] of H.sea) { add(S.voi(v), S.vit(d), S.sum(v, d)); sea(v + d, h); }
    return [...o];
  };

  C.mission({ id: 'cannang', kid: 'bum', area: 'so', skill: 'so.sosanh', title: 'Thuyền Phó Tí Hon', icon: '⚖️', giver: 'nport', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, tàu bè đông quá, bác cần một thuyền phó!`, 'Hôm nay con làm thuyền phó giúp bác nhé?'], end: 'Cạp cạp! Con là thuyền phó giỏi nhất bến cảng!', steps, lines });
})();

