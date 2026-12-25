// Nhiệm vụ của Bum "Xưởng mộc Cốc Cốc": làm thợ mộc cùng Bác Hải Ly, đóng nhà mới cho Mẹ Chích. Chọn dụng cụ đo, đặt thước, tìm số để bác cắn đứt ván,
// cân Mẹ Chích bằng khối, ghép mảnh thành tường, đi vòng bàn xoay để lắp cửa sổ, rồi chở nhà ra Công Viên, ở đó so nước, rót nước, xếp thang, chọn cột hay tìm cánh cửa. Bất ngờ: "em bé" của Mẹ Chích to hơn cả bác Hải Ly!
// Thay bốn trò cũ: do, thuocdo, xoayhinh, ghephinh. Câu trong bảng P lấy nguyên văn từ các trò đó (đã có giọng).
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', WOOD = '#d59a5b', DARK = '#9b6238', CREAM = '#fff3dc', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle([...l]).slice(0, n);

  // ---------- câu của trò cũ, giữ nguyên từng chữ
  const P = {
    sort: 'Con đưa mỗi việc về đúng dụng cụ nhé.', place: 'Con kéo thước cho số không sát đầu vật.', edge: 'Đây mới là mép thước. Số không nằm ở vạch đầu tiên.', start: 'Số không chưa nằm sát đầu vật.', placed: 'Số không ở ngay đầu vật. Đặt thước đúng rồi!',
    whyL: 'Con biết vì vật đi từ số không đến số này.', gaps: 'Mình đếm khoảng, không đếm vạch.', whyG: 'Con biết vì mình đếm các khoảng từ đầu đến cuối.',
    weigh: 'Con đặt khối lên cân cho hai bên thăng bằng nhé.', wLess: 'Bên khối còn nhẹ, nên bị nâng lên.', wMore: 'Bên khối nặng quá, nên trĩu xuống.', twoO: 'Cân đang khoá. Con đặt khối cho bằng hai quả cam nhé.',
    ord: 'Con xếp từ chiếc ngắn nhất đến chiếc dài nhất nhé.', still: 'Vẫn còn một chiếc ngắn hơn chiếc này.', stairs: 'Ngắn, dài hơn, rồi dài nhất. Giống bậc thang!',
    ho: 'Chỗ này còn hở. Con tìm mảnh vừa chỗ đó nhé.', ra: 'Mảnh này thò ra ngoài bóng rồi.', de: 'Hai mảnh đang đè lên nhau.', few: 'Con ghép kín bóng bằng ít mảnh nhất nhé.', fewW: 'Khít rồi, nhưng con dùng nhiều mảnh quá.', fewT: 'Mảnh to thì cần ít mảnh hơn.', fewY: 'Con biết vì mảnh to thay được hai mảnh nhỏ.', cut: 'Một hình vuông bằng hai tam giác nhỏ.', nha: 'Con ghép được ngôi nhà rồi!',
    pile: 'Khối nào xếp chồng lên nhau được?', thu: 'Mình thả thử nhé.', cau: 'Khối cầu không có mặt phẳng nên rơi xuống.', non: 'Đầu khối nón nhọn nên khối trên bị rơi.', lap: 'Khối lập phương có mặt phẳng nên xếp được.', hop: 'Khối hộp có mặt phẳng nên xếp được.', tru: 'Khối trụ đứng có mặt phẳng nên xếp được.',
    again: 'Con xoay cho hình khít viền mờ lần nữa.', notfit: 'Hình chưa khít viền mờ.', more: 'Con xoay thêm rồi nhìn viền nhé.', q1: 'Chỉ cần xoay một phần tư vòng.', q2: 'Phải xoay nửa vòng mới khít.',
    full: 'Con xoay núm đỏ đủ một vòng nhé.', times: 'Một vòng, hình khít viền mấy lần?', watch: 'Con nhìn mình xoay và đếm nhé.', mir: 'Hình nào là hình này đã xoay đi?', flip: 'Hình này bị lật như soi gương.', never: 'Nó xoay mãi cũng không khít.', mirK: 'Con biết vì xoay lại là khít ngay.',
    most: 'Ba cốc giống nhau. Cốc nào nhiều nước nhất?', least: 'Ba cốc giống nhau. Cốc nào ít nước nhất?', hi: 'Vẫn có cốc nước cao hơn cốc này.', lo: 'Vẫn có cốc nước thấp hơn cốc này.', okMost: 'Nước cao nhất, nên nhiều nhất.', okLeast: 'Nước thấp nhất, nên ít nhất.',
    low: 'Mặt nước còn thấp hơn vạch đó.', high: 'Mặt nước cao hơn vạch đó rồi.', wLook: 'Mặt nước phải ngang bằng với vạch.', wOk: 'Mặt nước ngang đúng vạch rồi!',
  };
  const lenIs = n => `Vật dài ${N[n]} xăng-ti-mét.`, startAt = n => `Đầu vật nằm ở số ${N[n]}.`, cnt = k => `Một vòng, ${SH[k].t} khít ${N[SH[k].n]} lần.`, pourQ = n => `Con rót nước tới vạch số ${N[n]}.`;
  const USE = { thuoc: 'Thước đo dài ngắn.', can: 'Cân đo nặng nhẹ.', ca: 'Ca có vạch đo nước nhiều hay ít.', nhiet: 'Nhiệt kế đo nóng lạnh.', dong: 'Đồng hồ đo thời gian.' };
  const NEED = { thuoc: 'Mình cần biết dài mấy.', can: 'Mình cần biết nặng mấy.', ca: 'Mình cần biết nhiều nước cỡ nào.', nhiet: 'Mình cần biết nóng cỡ nào.', dong: 'Mình cần biết thời gian.' };
  // việc trong xưởng: [vật, dụng cụ, câu hỏi]
  const JOB = [['van', 'thuoc', NEED.thuoc], ['but', 'thuoc', 'Cây bút chì dài mấy?'], ['dinh', 'can', NEED.can], ['bi', 'can', 'Quả bí ngô nặng mấy?'], ['xo', 'ca', 'Mình đong bao nhiêu nước?'], ['keo', 'nhiet', NEED.nhiet], ['goi', 'dong', 'Mấy giờ thì đi ngủ?']];
  const SAME = [['canh', 'nhiet', 'Nồi canh nóng cỡ nào?'], ['canh', 'can', 'Nồi canh nặng mấy?'], ['vali', 'can', 'Cái va li nặng mấy?'], ['vali', 'thuoc', 'Cái va li cao mấy?']];

  // ---------- câu mới
  const S = {
    van: n => `Mình cần ván dài ${N[n]} xăng-ti-mét.`, kg: n => `Chíp! Tớ nặng bằng ${N[n]} khối.`, cam1: k => `Một quả cam nặng bằng ${N[k]} khối.`, cam2: k => `Hai quả cam nặng bằng ${N[2 * k]} khối.`,
  };
  const T = {
    chich: 'Chíp chíp! Tớ là Mẹ Chích. Nhà phải đủ cho hai mẹ con nhé!', can: 'Con đứng ở số nào, bác cắn đứt ở số đó!',
    rung: 'Bịch! Bịch! Ơ, cái gì làm rung cả xưởng thế?', nhay: 'Chíp! Chắc là con tớ đang nhảy dây đó.',
    g1: 'Con ghép cho kín bóng ngôi nhà nhé.', g2: 'Con đi vào mảnh nào, mảnh đó bay lên tường.', gx: 'Con vào ô mũi tên tròn để xoay mảnh vừa ghép.',
    x1: 'Con đứng ở đâu, núm đỏ quay tới đó.', xe: 'Con lên xe chở nhà ra Công Viên nhé.',
    thang: 'Mẹ Chích cần cái thang để leo lên nhà.', cot: 'Nhà chim cần một cái cột thật vững.', gio: 'Gió thổi lẫn hết các cánh cửa rồi!',
    khat: 'Chíp! Tớ khát quá, cho tớ cốc đầy nhất nhé!', ngum: 'Chíp! Con tớ bé tí, uống một ngụm thôi.', tam: 'Mẹ Chích cần nước tắm cho con.',
    goi: 'Con ơi, về nhà mới nào!', be: 'Chíp! Con đây mẹ ơi!', oi: 'Ôi trời! Em bé gì mà to hơn cả bác!', ket: 'Ưm... ưm... Con kẹt đầu rồi!', mu: 'Hay quá! Mẹ ngồi trên mái, con đội nhà đi chơi!',
  };
  const story = h => [`${h} ơi, gió thổi bay mất nhà của Mẹ Chích rồi!`, 'Hôm nay con làm thợ mộc, đóng nhà mới cho chim nhé!'], end = 'Thợ mộc giỏi quá! Phố mình có ngôi nhà biết đi rồi!';

  // ---------- hình phẳng có bề dày: danh sách điểm (y lên trên), dùng cho mảnh ghép và cửa sổ
  const geo = {}, poly = (p, key, pts, d, x, y, z, s, c, o = {}) => { key += d; geo[key] = geo[key] || (TH => new TH.ExtrudeGeometry(new TH.Shape(pts.map(a => new TH.Vector2(...a))), { depth: d, bevelEnabled: false }))(window.THREE); return p.raw(geo[key], x, y, z, s, s, 1, c, { flat: 1, ...o }); };
  const arc = (r, a, b, n = 28, cx = 0, cy = 0, k = 1) => range(0, n).map(i => { const t = a + (b - a) * i / n; return [cx + r * Math.cos(t), cy + r * k * Math.sin(t)]; });
  // mảnh ghép, đơn vị một ô, tâm ở gốc
  const PC = { can: [[-1, -.5], [1, -.5], [0, .5]], nhat: [[-1, -.5], [1, -.5], [1, .5], [-1, .5]], vuong: [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], tam: [[-.5, -.5], [.5, -.5], [-.5, .5]], nua: [...arc(1, 0, PI, 24, 0, -.5)], tron: arc(.5, 0, 2 * PI, 27) };
  const COL = { can: '#ff7a8a', nhat: '#8fdc7a', vuong: '#6ec6ff', tam: '#ff9a5c', nua: '#c7a5ff', tron: '#ffd23f' };
  const grow = (pts, k) => pts.map(([x, y]) => { const l = Math.hypot(x, y) || 1; return [x + x / l * k, y + y / l * k]; });
  const piece = (k, u, c) => p => { poly(p, 'e' + k, grow(PC[k], .045), .16, 0, 0, 0, u, INK); poly(p, 'p' + k, PC[k].map(([x, y]) => [x * .95, y * .95]), .2, 0, 0, .04, u, c || COL[k]); };
  // hình cửa sổ. n: một vòng khít viền mấy lần
  const ring4 = f => range(0, 3).flatMap(i => f.map(([x, y]) => { const a = -i * PI / 2; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }));
  const SH = {
    vuong: { t: 'hình vuông', n: 4, c: '#6ec6ff', p: [[-42, -42], [42, -42], [42, 42], [-42, 42]] }, hoa: { t: 'bông hoa', n: 4, c: '#ff9fd0', p: ring4(arc(22, PI * 1.06, -PI * .06, 12, 0, 32)) }, thap: { t: 'chữ thập', n: 4, c: '#ff7a8a', p: [[-18, 52], [18, 52], [18, 18], [52, 18], [52, -18], [18, -18], [18, -52], [-18, -52], [-18, -18], [-52, -18], [-52, 18], [-18, 18]] },
    nhat: { t: 'hình chữ nhật', n: 2, c: '#8fdc7a', p: [[-54, -28], [54, -28], [54, 28], [-54, 28]] }, bau: { t: 'hình bầu dục', n: 2, c: '#c7a5ff', p: arc(54, 0, 2 * PI, 30, 0, 0, .54) }, zic: { t: 'hình zích zắc', n: 2, c: '#5fd0c4', p: [[-52, 34], [18, 34], [18, 0], [52, 0], [52, -34], [-18, -34], [-18, 0], [-52, 0]] },
    tim: { t: 'trái tim', n: 1, c: '#ff6b81', p: [[0, -50], [-24, -32], [-46, -8], [-52, 14], [-46, 34], [-30, 45], [-12, 40], [0, 24], [12, 40], [30, 45], [46, 34], [52, 14], [46, -8], [24, -32]] },
    el: { n: 1, c: '#6ea0ff', p: [[-36, 52], [-4, 52], [-4, -20], [38, -20], [38, -52], [-36, -52]] }, ung: { n: 1, c: '#ffc93d', p: [[-34, 50], [6, 50], [6, -8], [38, -18], [50, -32], [48, -50], [-34, -50]] }, co: { n: 1, c: '#ff7a6b', p: [[-34, 54], [-22, 54], [-22, 50], [48, 24], [-22, -2], [-22, -54], [-34, -54]] },
  };
  const WHY = { thap: 'Con biết vì bốn nhánh giống hệt nhau.', hoa: 'Con biết vì bốn cánh giống hệt nhau.', nhat: 'Con biết vì hai đầu giống hệt nhau.', bau: 'Con biết vì hai đầu giống hệt nhau.', zic: 'Con biết vì hai đầu giống hệt nhau.', tim: 'Con biết vì chỉ có một đầu nhọn.' };
  const X1 = ['vuong', 'hoa'], X2 = ['nhat', 'bau', 'zic'], X3 = ['thap', 'hoa', 'zic', 'tim'], X4 = ['el', 'ung', 'co'];
  const shape = (p, k, s, c, o = {}, d = .2, f = 1) => poly(p, 's' + k + f, SH[k].p.map(([x, y]) => [x * f, y]), d, o.x || 0, o.y || 0, o.z || 0, s / 54, c, o);

  // ---------- đồ vật trong xưởng
  const seg = { rx: PI / 2, seg: 22 };
  const TOOL = {
    thuoc: p => { for (const s of [-1, 1]) p.box(s * 1.15, 0, 0, .2, .75, .5, DARK); p.box(0, .6, 0, 3.3, 1.35, .22, INK); p.box(0, .67, .04, 3.16, 1.21, .22, '#ffd23f', { flat: 1 }); for (let i = 0; i <= 8; i++) p.box(-1.32 + i * .33, i % 2 ? 1.58 : 1.42, .17, .06, i % 2 ? .3 : .46, .03, INK, { flat: 1 }); for (let i = 0; i < 5; i++) p.sign(-1.32 + i * .66, .7, .2, String(i), { w: .62, h: .72, bg: 'none', board: false }); },
    can: p => { p.soft(0, 0, 0, 2.2, 1.75, 1.2, '#ff8fa8', { b: .3 }); p.cyl(0, 1.7, 0, .2, .3, '#c9d3e6'); p.cyl(0, 1.95, 0, .8, .22, '#c9d3e6', { r2: 1.35, seg: 20 }); p.cyl(0, .9, .52, .76, .14, INK, seg); p.cyl(0, .9, .6, .68, .1, '#ffffff', { ...seg, flat: 1 }); for (let i = 0; i < 7; i++) { const a = -2.3 + i * .77; p.box(Math.sin(a) * .54, .9 + Math.cos(a) * .54 - .07, .71, .06, .14, .03, INK, { flat: 1 }); } p.box(.13, .88, .72, .09, .52, .04, '#e2403a', { rz: -.5, flat: 1 }); p.ball(0, .9, .74, .09, INK, { seg: 7 }); },
    ca: p => { p.cyl(0, 0, 0, .95, 1.35, '#4db8f5', { seg: 18 }); p.cyl(0, 1.35, 0, .95, .95, '#eaf7ff', { seg: 18, open: true }); p.cyl(0, 1.33, 0, .93, .04, '#8fdcff', { seg: 18, flat: 1 }); p.ring(0, 2.3, 0, .95, .09, INK, { rx: PI / 2 }); p.ring(1.1, 1.2, 0, .55, .13, INK, { seg: 14 }); for (let i = 1; i < 5; i++) { p.box(-.28, i * .45, .94, .5, .07, .06, INK, { flat: 1 }); p.sign(.32, i * .45 - .22, 1, String(i), { w: .45, h: .48, bg: 'none', board: false }); } },
    nhiet: p => { p.soft(0, 0, 0, 1.25, 3, .4, '#ffffff', { b: .18 }); p.cyl(0, .55, .22, .4, .14, '#e2403a', { ...seg, flat: 1 }); p.box(0, .6, .22, .26, 1.9, .06, '#f1d8d8', { flat: 1 }); p.box(0, .6, .25, .2, 1.2, .08, '#e2403a', { flat: 1 }); for (let i = 0; i < 5; i++) p.box(.38, 1.1 + i * .34, .22, .28, .07, .05, INK, { flat: 1 }); },
    dong: p => { p.cyl(0, 1.45, -.15, 1.3, .3, '#ff9f43', { ...seg, seg: 26 }); p.cyl(0, 1.45, .1, 1.1, .1, '#ffffff', { ...seg, flat: 1, seg: 26 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.sin(a) * .92, 1.45 + Math.cos(a) * .92, .22, i % 3 ? .06 : .11, INK, { seg: 6 }); } p.box(0, 1.45, .22, .11, .72, .05, INK, { flat: 1 }); p.box(0, 1.42, .24, .5, .13, .05, '#e2403a', { flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .7, 2.65, 0, .32, '#ffd23f', { seg: 9 }); p.cyl(s * .7, 0, 0, .12, .5, INK, { seg: 6 }); } },
  };
  const ITEM = {
    van: p => { p.box(0, .1, 0, 3, .28, .8, WOOD); for (const z of [-.2, .15]) p.box(0, .39, z, 2.7, .02, .05, DARK, { flat: 1 }); }, but: p => { p.cyl(-1.1, .5, 0, .26, 1.9, '#4d9dff', { rz: -PI / 2, seg: 8 }); p.cone(.8, .5, 0, .26, .6, '#ffe0b8', { rz: -PI / 2, seg: 8 }); p.cone(1.18, .5, 0, .1, .24, INK, { rz: -PI / 2, seg: 7 }); p.cyl(-1.42, .5, 0, .27, .34, '#ff9fc4', { rz: -PI / 2, seg: 8 }); },
    dinh: p => { p.box(0, 0, 0, 1.6, .7, 1.1, '#e8604c'); p.box(0, .62, 0, 1.44, .1, .94, '#7d2f26'); for (let i = 0; i < 9; i++) { const x = (i % 5 - 2) * .28, z = i < 5 ? -.2 : .22; p.cyl(x, .6, z, .05, .62, '#c9d3e6', { seg: 5, rz: (i % 3 - 1) * .2 }); p.cyl(x - (i % 3 - 1) * .12, 1.2, z, .14, .06, '#93a1b8', { seg: 7 }); } }, bi: p => { for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .4, .62, Math.sin(i * 1.047) * .4, .6, i % 2 ? '#ff9838' : '#ffab52', { seg: 9 }); p.cyl(0, 1.1, 0, .14, .42, '#4aa84e', { seg: 6, rz: .2 }); },
    xo: p => { p.cyl(0, 0, 0, .6, 1, '#57bf62', { r2: .85, seg: 14 }); p.cyl(0, .96, 0, .76, .06, '#4db8f5', { seg: 14, flat: 1 }); p.ring(0, 1, 0, .8, .07, '#ffffff', { seg: 18 }); }, keo: p => { p.cyl(0, 0, 0, .72, .9, '#7d8597', { seg: 14 }); p.cyl(0, .88, 0, .64, .06, '#ffd97a', { seg: 14, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .85, .6, 0, .17, INK, { seg: 7 }); p.ball(s * .25, 1.25 + s * .12, 0, .2, '#ffffff', { seg: 7 }); } },
    goi: p => { p.soft(0, 0, 0, 2, .6, 1.2, '#ffffff', { b: .28 }); p.box(0, .08, 0, .25, .54, 1.22, '#6cb8ff'); for (const s of [-1, 1]) p.ball(s * .55, .6, .1, .15, '#ffd23f', { seg: 7, sy: .4 }); },
    canh: p => { p.cyl(0, 0, 0, .85, .85, '#e8604c', { seg: 16 }); p.cyl(0, .82, 0, .78, .06, '#ffd97a', { seg: 16, flat: 1 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .4, .92, Math.sin(i * 1.257) * .4, .15, i % 2 ? '#ff8a3d' : '#57bf62', { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * 1, .55, 0, .2, INK, { seg: 7 }); p.ball(s * .25, 1.4 + s * .15, 0, .22, '#ffffff', { seg: 7, sy: 1.4 }); } },
    vali: p => { p.soft(0, 0, 0, 1.5, 1.7, .7, '#8b62dd', { b: .16 }); for (const s of [-1, 1]) { p.box(s * .45, .02, 0, .16, 1.68, .74, '#ffd23f', { flat: 1 }); p.box(s * .3, 1.68, 0, .1, .4, .1, INK); } p.box(0, 2.02, 0, .7, .1, .1, INK); p.ball(0, .9, .36, .22, '#ff8fb0', { seg: 8, sz: .3 }); },
  };
  const cube = (p, x = 0, y = 0, z = 0, s = .95, c = '#ffa94d') => { p.soft(x, y, z, s, s, s, c, { b: s * .12 }); p.box(x, y + s * .22, z + s * .47, s * .5, s * .5, s * .06, '#ffc988', { flat: 1 }); };
  const orange = (p, x = 0, y = 0, z = 0, s = 1) => { p.ball(x, y + .62 * s, z, .62 * s, '#ff9430', { seg: 14 }); p.cyl(x, y + 1.18 * s, z, .06 * s, .16 * s, '#6b4a35', { seg: 5 }); p.ball(x + .24 * s, y + 1.3 * s, z, .24 * s, '#57b84a', { seg: 7, sy: .35 }); };
  const SOLID = { lap: p => cube(p, 0, 0, 0, 1.7, '#6ec6ff'), hop: p => { p.soft(0, 0, 0, 2.4, 1.25, 1.5, '#c7a5ff', { b: .1 }); }, tru: p => { p.cyl(0, 0, 0, .95, 1.6, '#8fdc7a', { seg: 22 }); p.cyl(0, 1.58, 0, .9, .04, '#e9fbe2', { seg: 22, flat: 1 }); }, cau: p => { p.ball(0, .95, 0, .95, '#ff9a3d', { seg: 18 }); p.ring(0, .95, 0, .95, .04, INK, { seg: 24 }); }, non: p => { p.cone(0, 0, 0, 1.05, 1.9, '#ffd23f', { seg: 20 }); } }, HI = { lap: 1.7, hop: 1.25, tru: 1.6, cau: 1.75, non: 1.7 };

  // cốc trong: ba cốc cùng cỡ, chỉ khác mực nước v
  const GH = 2.5, glass = v => p => { p.cyl(0, 0, 0, .9, v, '#4db8f5', { seg: 20 }); p.cyl(0, v, 0, .9, GH - v, '#eaf7ff', { seg: 20, open: true }); p.cyl(0, v - .06, 0, .92, .08, '#1f7fd0', { seg: 20, flat: 1 }); p.ring(0, GH, 0, .9, .08, INK, { rx: PI / 2, seg: 20 }); p.ring(0, .06, 0, .9, .08, INK, { rx: PI / 2, seg: 20 }); };

  // nhà chim, đáy ở gốc, rộng 2, cao 3. front: các mảnh bé đã ghép; win: hình cửa sổ
  const house = (k, front, win) => p => {
    p.box(0, 0, 0, 2.5, .16, 2, DARK);
    if (k < 2) { for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * .9, .16, b * .65, .16, 1.9, .16, WOOD); return; }
    for (const s of [-1, 1]) p.box(s * .95, .16, 0, .12, 2, 1.5, WOOD); p.box(0, .16, -.72, 2, 2, .1, '#c58a4b');
    if (k > 2) { p.cyl(0, .5, .8, .07, .9, '#ffd23f', { rx: PI / 2, seg: 7 }); p.ball(0, .5, 1.72, .12, '#ff5d5d', { seg: 7 }); }
    if (k < 4) return; const w = front || [['nhat', 0, .5, 0], ['nhat', 0, 1.5, 0], ['can', 0, 2.5, 0]];
    for (const [q, x, y, r] of w) { const a = -r * PI / 2; poly(p, 'p' + q, PC[q].map(([i, j]) => [i * .95, j * .95]), .14, x, y + .16, .76, 1, COL[q], { rz: a }); }
    for (const s of [-1, 1]) p.box(s * .62, 2.62, 0, 1.62, .14, 1.9, '#d8402f', { rz: -s * PI / 4 }); p.box(0, 3.14, 0, .3, .14, 1.94, '#ffd23f');
    if (k > 4) { p.cyl(0, 1.35, .84, .68, .14, INK, { rx: PI / 2, seg: 22 }); p.cyl(0, 1.35, .92, .6, .1, CREAM, { rx: PI / 2, seg: 22, flat: 1 }); shape(p, win || 'tim', .46, SH[win || 'tim'].c, { y: 1.35, z: 1.02 }, .08); }
  };

  async function steps(m, lv) {
    const B = C.blocks.build, bx = B.x, bz = B.z, K = C.blocks.park, kx = K.x, kz = K.z, L1 = lv === 1, L3 = lv === 3, W = C.W, Q = C.player, Y = .14;
    const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
    const hold = () => { if (!Q.frozen) C.freeze(true); }, free = () => { m.shot(null); while (Q.frozen) C.freeze(false); };
    const pop = (r, s = 1, ms = 420) => m.tween(ms, u => r.g.scale.setScalar(s * Math.max(.01, u + Math.sin(u * PI) * .25)));
    const put = (f, x, y, z, o = {}) => m.prop(f, x, y, z, { shadow: false, ...o });
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const gv = C.who('nbuild1') || {}; gv.duong = null;
    // chim: thân tròn, hai cánh vỗ, hai chân; kiểu 'be' đeo yếm và có ba sợi tóc
    const bird = (kind, x, y, z, s) => {
      const c = kind === 'me' ? '#5fb8f3' : ['#ffd84d', '#ff9ec4', '#8fd66a'][lv - 1], r = m.prop(() => {}, x, y, z, { s }), n = new window.THREE.Group(), body = mesh(p => {
        p.ball(0, .95, 0, .8, c, { seg: 18, sy: 1.02 }); p.ball(0, .78, .3, .6, '#fff6df', { seg: 14, sz: .9 }); p.cone(0, 1.04, .72, .17, .36, '#ff9430', { seg: 8, rx: PI / 2 });
        for (const q of [-1, 1]) { p.ball(q * .3, 1.28, .62, .12, INK, { seg: 9 }); p.ball(q * .27, 1.33, .72, .045, '#ffffff', { seg: 6 }); p.ball(q * .5, 1.02, .6, .12, '#ff9fb2', { seg: 7, sz: .4 }); p.cyl(q * .28, 0, .05, .06, .24, '#ff9430', { seg: 5 }); p.ball(q * .28, .05, .18, .17, '#ff9430', { seg: 7, sy: .35, sz: 1.4 }); }
        p.cone(0, .8, -.72, .28, .6, c, { seg: 6, rx: -2, flat: 1 });
        if (kind === 'me') { for (const q of [-1, 1]) p.cone(q * .02, 1.78, .1, .2, .36, '#ff5d86', { seg: 7, rz: -q * PI / 2 }); p.ball(0, 1.78, .1, .11, '#ffd23f', { seg: 7 }); } else { for (const q of [-1, 0, 1]) p.cyl(q * .06, 1.7, 0, .035, .42, INK, { seg: 5, rz: -q * .45 }); p.ball(0, .72, .74, .36, '#ffffff', { seg: 10, sz: .35 }); p.ball(0, .74, .87, .13, '#ff5d5d', { seg: 7, sz: .4 }); }
      });
      n.add(body); const wing = [-1, 1].map(q => { const w = mesh(p => p.ball(q * .16, -.32, 0, .42, kind === 'me' ? '#3f97dd' : c, { seg: 9, sz: .8, rz: q * .25 })); w.position.set(q * .72, 1.12, 0); n.add(w); return w; });
      r.g.add(n); r.n = n; r.anim = 'idle'; tick(t => { const f = r.anim === 'fly' ? 1 + Math.sin(t * 26) * .8 : r.anim === 'joy' ? .9 + Math.sin(t * 14) * .5 : .12 + Math.sin(t * 2.4) * .08; wing[0].rotation.z = -f; wing[1].rotation.z = f; n.position.y = r.anim === 'joy' ? Math.abs(Math.sin(t * 6)) * .22 : 0; n.rotation.z = r.anim === 'idle' ? Math.sin(t * 1.8) * .05 : 0; });
      r.go = async (tx, ty, tz, ms = 900, a = 1.2) => { const b = r.anim; r.anim = 'fly'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z) * .7; await r.move(tx, ty, tz, ms, a); r.g.rotation.y = 0; r.anim = b; }; return r;
    };

    // ---- ngôi nhà lớn dần ở góc sân
    let hs = null, front = null, win = null; const HX = bx + 9.6, HZ = bz + 1.5;
    m.prop(p => { p.box(0, .62, 0, 3.2, .2, 2.5, '#e0b070'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * 1.3, 0, b * .95, .24, .64, .24, DARK); }, HX, 0, HZ);
    const build = async k => { hold(); m.shot({ x: HX - 1.5, z: HZ + 1, y: 2.4, yaw: 0, dist: 14, pitch: .36 }); if (hs) hs.remove(); hs = put(house(k, front, win), HX, .82, HZ); G.sfx('star'); await pop(hs, .95, 600); await m.nap(700); };
    await Promise.all([m.go({ x: bx, z: bz + 11 }, { say: [], icon: '🪚' }), (async () => { const x = bird('me', bx - 6, 5, bz + 2, .8); m.me = x; x.go(bx - 3.4, 0, bz + 6.4, 1500, 0).catch(() => {}); await m.say(T.chich, '🐦'); })()]);
    const me = m.me; if (gv.v) { gv.x = bx + 10.8; gv.z = bz + 5.6; gv.duong = null; }

    // ======== HỒI 1: đưa mỗi việc về đúng dụng cụ (thuocdo)
    {
      me.go(bx - 9.6, .1, bz + 3.6, 900).catch(() => {});
      let jobs, ks; if (L3) { ks = ['thuoc', 'can', 'nhiet']; jobs = SAME; } else { ks = ['thuoc', 'can', pick(['ca', 'nhiet', 'dong'])]; jobs = JOB.filter(j => ks.includes(j[1])); if (L1) jobs = ks.map(k => pick(jobs.filter(j => j[1] === k))); else { const x = ks[2]; jobs = [...jobs.filter(j => j[1] === x), ...some(jobs.filter(j => j[1] !== x), 3)]; } }
      let done = 0; const bay = [];
      await m.sort({ key: 'dungcu-' + (L3 ? 'cungvat' : ks[2]), label: 'Chọn dụng cụ đo cho mỗi việc', skill: 'toan.dungcu', gap: 6.9, bins: ks.map(k => ({ id: k, build: p => p.at(0, .16, -.95, 0, TOOL[k]) })), items: jobs.map(([o, k, q]) => ({ build: ITEM[o], o, bin: k, q })),
        ask: P.sort, show: it => m.say(it.q), explain: (it, s) => [USE[s.id], NEED[it.bin]], brief: it => USE[it.bin],
        placed: async it => { const i = done++, t = put(ITEM[it.o], Q.x, 2.6, Q.z, { s: .8 }); bay.push(t); await t.move(bx - 5.4 + i * 3.6, .1, bz + 1.1, 480, 1.8); G.sfx('pop'); } });
      await build(1); bay.forEach(t => t.remove());
    }

    // ======== HỒI 2: thước và ván (thuocdo)
    {
      const X0 = bx - 6.7, U = 1.34, n = 10, zR = bz + 6, zV = bz + 4.3, X = i => X0 + i * U, R3 = { rx: -.95 };
      const ruler = m.prop(p => { p.box(U * n / 2, .1, 0, U * (n + 1), .12, 1.75, INK); p.box(U * n / 2, .14, 0, U * (n + 1) - .14, .12, 1.61, '#ffe27a', { flat: 1 }); for (let i = 0; i <= n; i++) { p.box(i * U, .25, -.5, i ? .09 : .16, .03, .6, i ? INK : '#e2403a', { flat: 1 }); p.sign(i * U, .27, .72, String(i), { w: 1.05, h: .95, bg: 'none', fg: i ? INK : '#d0362b', board: false, rx: -PI / 2 }); } }, X0, 0, zR, { shadow: false });
      const plank = (len, c = WOOD) => p => { p.box(len * U / 2, 0, 0, len * U - .03, .42, 1.15, c); for (const z of [-.3, .08, .36]) p.box(len * U / 2, .42, z, len * U * .86, .02, .05, DARK, { flat: 1 }); for (const e of [.02, len * U - .1]) p.box(e + .04, .02, 0, .1, .42, 1.17, '#f0cd96', { flat: 1 }); };
      const guide = (i, z = 0) => put(p => p.box(0, .5, 0, .1, .06, 3.4, '#e2403a', { flat: 1 }), X(i), 0, zR - .9 + z);
      const mang = async l => { free(); m.carry({ build: p => p.at(-l * U / 2, 0, 0, 0, plank(l)) }); if (Q.held) Q.held.scale.setScalar(.5); await m.go({ x: HX - 2.8, z: HZ + 3 }, { icon: '🔨', r: 2.3 }); m.carry(null); };      // bé tự vác ván về chỗ đóng nhà
      if (gv.v) { gv.x = bx - 9.2; gv.z = zV; } me.go(bx - 9.4, .1, bz + 6.4, 800).catch(() => {}); const shot = { z: -1.2, y: .8, dist: 20.5, pitch: .86 };
      if (L1) {
        const len = pick([4, 5, 6, 7]), wood = put(plank(len), X0, .1, zV); let off = pick([-1, .5, 1]); const first = off; ruler.g.position.x = X(off); let run = 0;
        const slide = (v, ms = 320) => { const a = ruler.g.position.x; off = Math.max(-1.5, Math.min(1.5, v)); const b = X(off), me2 = ++run; G.sfx('pop'); return m.tween(ms, u => { if (me2 === run) ruler.g.position.x = a + (b - a) * u; }); };
        await m.make({ key: 'datthuoc-' + len, label: `Đặt thước đo ván dài ${len} cm`, skill: 'toan.dungcu', shot, okAt: [8.6, 3.4],
          build: a => { a.pad(-3.4, 2.3, '⬅️', () => slide(off - .5), { y: .7 }); a.pad(3.4, 2.3, '➡️', () => slide(off + .5), { y: .7 }); },
          check: () => off === 0 || (off === .5 ? 'edge' : 'start'), reset: () => { slide(first, 200).catch(() => {}); }, wrong: () => { slide(first === .5 ? 1 : .5, 60).catch(() => {}); },
          solve: async fast => { while (off) { await slide(off - Math.sign(off) * .5, fast ? 60 : 600); if (!fast) await m.nap(300); } },
          ask: P.place, explain: async r => { const g = guide(0); await m.say(P[r]); g.remove(); }, after: async () => { const g = [guide(0), guide(len)]; await m.say([P.placed, lenIs(len)]); g.forEach(x => x.remove()); } });
        wood.remove(); await mang(len);
      } else {
        const s = L3 ? pick([2, 3]) : 0, len = L3 ? pick([4, 5, 6]) : pick([5, 6, 7, 8]), whole = n - s, all = put(plank(whole), X(s), .1, zV); let sel = null, live = true; const saw = guide(0, .2); saw.g.visible = false;
        const see = tick(() => { if (live && sel != null && gv.v) { gv.x += (X(sel) - gv.x) * .16; gv.z = zV - 1.5; gv.yaw = 0; } }); const choose = i => { sel = i; saw.g.visible = true; saw.g.position.x = X(i); };
        await m.make({ key: `cat-${s}-${len}`, label: `Cắt ván dài ${len} cm${s ? `, đầu ván ở số ${s}` : ''}`, skill: 'toan.dungcu', shot, okAt: [8.6, 3.4],
          build: a => { for (let i = s + 1; i < n; i++) a.pad(X(i) - bx, .35, '', () => choose(i), { r: .66, build: p => { p.cyl(0, -.1, 0, .66, .2, INK, { seg: 16 }); p.cyl(0, .02, 0, .56, .12, ['#ff9fc4', '#8fd3ff', '#b7ec9c'][i % 3], { seg: 16, flat: 1 }); p.sign(0, .16, .36, String(i), { w: .8, h: .75, bg: 'none', board: false, rx: -PI / 2 }); }, pad: false }); },
          check: () => sel === s + len || { r: sel }, reset: () => { sel = null; saw.g.visible = false; }, wrong: () => choose(s ? (len > s ? len : s + len + 1) : len + pick([-1, 1])), solve: async fast => { if (fast) return choose(s + len); for (let i = s + 1; i <= s + len; i++) { choose(i); G.sfx('pop'); await m.nap(420); } },
          ask: again => m.say([...(s ? [startAt(s)] : []), S.van(len), ...(again ? [] : [T.can])]), explain: o => (s && o.r === len ? [startAt(s), P.gaps] : [...(o.r == null ? [] : [lenIs(o.r - s)]), S.van(len)]),
          after: async () => {
            live = false; if (gv.v) { gv.x = X(s + len); gv.z = zV - 1.35; gv.yaw = 0; gv.anim = C.npcs.nbuild1.viec[1].anim; } G.sfx('pop'); const chips = range(0, 9).map(i => put(p => p.box(0, 0, 0, .3, .16, .24, '#f0cd96'), X(s + len), .6, zV)); chips.forEach((c, i) => c.move(X(s + len) + Math.cos(i) * (1 + i % 3 * .5), 0, zV + Math.sin(i) * 1.2, 700 + i * 40, 2).catch(() => {}));
            await m.nap(750); if (gv.v) gv.anim = 'idle'; all.remove(); saw.g.visible = false; const l = put(plank(len), X(s), .1, zV), r = put(plank(whole - len, '#c58a4b'), X(s + len), .1, zV); m.good2 = l; r.move(X(s + len) + 1.1, .1, zV - .5, 420, .8).catch(() => {});
            if (s) for (let i = 0; i < len; i++) { const d = put(p => { p.cyl(0, 0, 0, .36, .1, INK, { seg: 14 }); p.sign(0, .13, .33, String(i + 1), { w: .66, h: .66, bg: '#ffd23f', board: false, rx: -PI / 2 }); }, X(s + i + .5), .54, zV); chips.push(d); G.sfx('pop'); await m.nap(240); }
            await m.say([lenIs(len), s ? P.whyG : P.whyL]); chips.forEach(c => c.remove()); r.remove(); } });
        see(); saw.remove(); m.good2.remove(); await mang(len);
      }
      ruler.remove(); if (gv.v) { gv.x = bx - 9; gv.z = bz + 4.4; } await build(2);
    }

    // ======== HỒI 3: cân bằng khối (do). Đi vào khối là khối bay lên đĩa, cân nghiêng ngay
    {
      const k = L3 ? pick([2, 3, 4]) : 0, n = L3 ? 2 * k : L1 ? pick([3, 4]) : pick([5, 6, 7]), cx = bx, cz = bz + 2.6, H = 4.3, R = 3.3; let v = 0, open = !L3, a0 = 0, bag = [], run = 0;
      const tru = m.prop(p => { p.cyl(0, 0, 0, 1.5, .3, '#8a6fd1', { seg: 20 }); p.cyl(0, .2, 0, .26, H - .2, '#b39df0', { seg: 12 }); }, cx, 0, cz); const beam = put(p => { p.box(0, -.14, 0, R * 2 + .3, .28, .34, '#ffd23f'); p.cyl(0, 0, -.25, .42, .5, '#ff7a9c', { rx: PI / 2, seg: 16 }); }, cx, H, cz);
      const lock = L3 ? put(p => { p.box(0, -.35, 0, .8, .7, .3, '#ffd23f'); p.ring(0, .38, 0, .27, .08, INK, { seg: 14 }); p.ball(0, .02, .17, .12, INK, { seg: 7 }); }, cx, H + .2, cz + .45) : null;
      const pans = [-1, 1].map(() => m.prop(p => { p.cyl(0, 0, 0, .85, .24, '#9be7ff', { r2: 1.5, seg: 22 }); p.cyl(0, .2, 0, 1.36, .05, '#d9f7ff', { seg: 22, flat: 1 }); for (const q of [-1, 1]) p.cyl(q * 1.38, .2, 0, .045, 2.6, INK, { seg: 5, rz: q * .53 }); }, cx, 0, cz, { sr: 1.3 }));
      const set = a => { beam.g.rotation.z = -a; pans.forEach((q, i) => { const s = i ? 1 : -1; q.g.position.set(cx + s * R * Math.cos(a), Y + H - 2.5 - s * R * Math.sin(a), cz); }); };
      const lean = () => { const a = a0, b = open ? Math.max(-.27, Math.min(.27, (v - n) * .1)) : 0, me2 = ++run; return m.tween(420, u => { if (me2 === run) { a0 = a + (b - a) * u; set(a0); } }); }; set(0);
      const load = range(0, 9).map(i => { const g = mesh(p => cube(p, 0, 0, 0, .66)); g.position.set((i % 3 - 1) * .7, .25 + Math.floor(i / 3) * .66, 0); g.visible = false; pans[1].g.add(g); return g; }), left = mesh(p => { if (L3) for (const q of [-1, 1]) orange(p, q * .66, .24, 0, 1); }); pans[0].g.add(left);
      if (gv.v) { gv.x = bx + 7.6; gv.z = bz + 4.4; } if (L3) me.go(bx + 5.6, .1, bz + 5, 900).catch(() => {}); else { me.anim = 'idle'; me.go(cx - R, H - 2.5 + .25, cz, 900).catch(() => {}); }
      let info = null; if (L3) info = m.prop(p => { p.box(0, 0, 0, 4.4, .3, 1.6, CREAM); orange(p, -1.35, .3, 0, .95); p.sign(-.38, .5, .1, '=', { w: .9, h: .9, bg: 'none', board: false }); for (let i = 0; i < k; i++) cube(p, .55 + (i % 2) * .75, .3 + Math.floor(i / 2) * .7, 0, .68); }, bx - 8.3, 0, bz + 4.4);
      if (open) lean().catch(() => {}); const pads = [], SPOT = [[-2.4, .6], [2.4, .6], [-5.2, 1], [5.2, 1], [-7.6, 2.6], [7.6, 2.4], [-3.4, 3.8], [3.4, 3.8], [6.4, 5], [-6.2, 5]];
      const add = s => { if (s.off || bag.length > 9) return; s.off = true; s.pad.g.visible = false; bag.push(s); const i = v++, f = put(p => cube(p, 0, 0, 0, .8), s.x, .2, s.z), q = pans[1].g.position; return f.move(q.x + (i % 3 - 1) * .7, q.y, cz, 380, 2.4).then(() => { f.remove(); load.forEach((g, j) => { g.visible = j < v; }); G.sfx('pop'); return lean(); }); };
      const back = () => { const s = bag.pop(); if (!s) return; s.off = false; s.armed = true; s.pad.g.visible = true; v--; load.forEach((g, j) => { g.visible = j < v; }); return lean(); }, clear = () => { while (bag.length) { const s = bag.pop(); s.off = false; s.armed = true; s.pad.g.visible = true; } v = 0; if (L3) { open = false; lock.g.visible = true; } load.forEach(g => { g.visible = false; }); lean().catch(() => {}); };
      const give = c => { for (const s of pads.filter(x => !x.off).slice(0, c)) add(s).catch(() => {}); }, unlock = async () => { if (L3) { open = true; lock.g.visible = false; G.sfx('pop'); await lean(); await m.nap(300); } };
      await m.make({ key: L3 ? 'hai-cam-' + k : 'can-chim-' + n, label: L3 ? `1 quả cam bằng ${k} khối, 2 quả bằng mấy` : `Cân chim bằng ${n} khối`, skill: 'toan.do', shot: { z: -1.2, y: 2.2, dist: 21, pitch: .5 },
        build: a => { SPOT.slice(0, Math.min(10, n + 3)).forEach(([x, z]) => pads.push(a.pad(x, z, '', add, { pad: false, r: 1.15, build: p => cube(p) }))); a.pad(-10, 4, '↩️', back, { color: '#ffb98a', y: .7 }); },
        check: () => v === n || (v < n ? 'wLess' : 'wMore'), reset: clear, wrong: () => give(n - 1), solve: async fast => { clear(); if (fast) { give(n); await m.nap(200); return; } for (const s of pads.slice(0, n)) { await add(s); await m.nap(180); } },
        ask: L3 ? [S.cam1(k), P.twoO] : P.weigh, explain: async r => { await unlock(); await m.say(L3 ? [P[r], S.cam1(k)] : P[r]); }, after: async () => { await unlock(); if (L3) await m.say(S.cam2(k)); else { me.anim = 'joy'; await m.say(S.kg(n), '🐦'); } bag.forEach(s => { s.off = false; }); } });
      hold(); // tiếng bịch bịch bí ẩn
      const sh = m.say(T.rung); sh.catch(() => {}); m.shot({ x: cx, z: cz + 2, y: 2, yaw: 0, dist: 15, pitch: .4 }); await m.tween(1500, u => { set(a0 + Math.sin(u * 40) * .1 * (1 - u)); }); await sh; me.anim = 'idle'; await m.say(T.nhay, '🐦');
      [tru, beam, lock, info, ...pans].forEach(r => r && r.remove()); me.go(bx - 9.8, .1, bz + 3, 800).catch(() => {}); if (gv.v) { gv.x = bx + 6.6; gv.z = bz + 2.4; } await build(3);
    }

    // ======== HỒI 4: ghép mảnh thành mặt trước ngôi nhà (ghephinh). Mỗi ô chia bốn góc: n e s w, để biết hở, đè, thò
    {
      const u = 1.75, OY = .75, zW = bz + 2.2, KS = L1 ? ['can', 'nhat', 'nua', 'tron'] : L3 ? ['can', 'nhat', 'vuong', 'tam'] : ['tam', 'nhat', 'vuong', 'tron'], CELL = [[-.5, 2.5], [.5, 2.5], [-.5, .5], [.5, .5], [-.5, 1.5], [.5, 1.5]];
      const full = (x, y) => [...'nesw'].map(q => `${x},${y},${q}`), region = new Set([...CELL.slice(2).flatMap(c => full(...c)), '-0.5,2.5,s', '-0.5,2.5,e', '0.5,2.5,s', '0.5,2.5,w']), TQ = ['sw', 'nw', 'ne', 'se'];
      const spots = (k, r) => k === 'can' ? [{ x: 0, y: 2.5, q: r % 4 ? ['x'] : ['-0.5,2.5,s', '-0.5,2.5,e', '0.5,2.5,s', '0.5,2.5,w'] }] : k === 'nua' ? [{ x: 0, y: 2.5, q: ['x', '-0.5,2.5,s', '-0.5,2.5,e', '0.5,2.5,s', '0.5,2.5,w'] }] : k === 'nhat' ? (r % 2 ? [-.5, .5].map(x => ({ x, y: 1, q: [...full(x, .5), ...full(x, 1.5)] })) : [.5, 1.5].map(y => ({ x: 0, y, q: [...full(-.5, y), ...full(.5, y)] }))) : (k === 'tam' ? CELL : CELL.slice(2)).map(([x, y]) => ({ x, y, q: k === 'tam' ? [...TQ[r % 4]].map(q => `${x},${y},${q}`) : full(x, y) }));
      let list = [];
      const wall = m.prop(p => { for (const s of [-1, 1]) { p.box(s * 2.75, 0, -.3, .26, 6.6, .26, DARK); p.box(s * 2.75, 0, 0, .5, .2, 1.6, DARK); } p.box(0, 6.3, -.3, 6, .26, .26, DARK); p.box(0, .1, -.34, 5.3, 6.3, .08, '#fff1cf', { flat: 1 }); poly(p, 'bong', [[-1, 0], [1, 0], [1, 2], [0, 3], [-1, 2]], .06, 0, OY, -.28, u, '#8d83a8'); }, bx, 0, zW);
      const used = me2 => new Set(list.filter(a => a !== me2).flatMap(a => a.at.q)), seat = a => { const t = used(a), l = spots(a.k, a.r), inn = l.filter(s => s.q.every(q => region.has(q))), free1 = inn.find(s => s.q.every(q => !t.has(q))); a.at = free1 || inn[0] || l[0]; a.de = !free1 && inn.length > 0; };
      const place = (a, ms = 380) => a.g.move(bx + a.at.x * u + (a.de ? .3 : 0), OY + a.at.y * u - (a.de ? .3 : 0), zW - .1 + (a.de ? .3 : 0), ms, a.fly ? 1.4 : 0).then(() => { a.fly = 0; });
      const add = (k, r = L1 ? 0 : k === 'tam' ? 2 : 0, from) => { if (list.length > 9) return; const a = { k, r, fly: 1 }; seat(a); list.push(a); a.g = put(piece(k, u), from ? from.x : bx, 1.5, from ? from.z : zW + 4); a.g.g.rotation.z = -r * PI / 2; G.sfx('pop'); return place(a); };
      const turn = async () => { const a = list[list.length - 1]; if (!a) return; const r0 = a.r++; seat(a); await Promise.all([m.tween(320, w => { a.g.g.rotation.z = -(r0 + w) * PI / 2; }), place(a, 320)]); }, clear = () => { list.forEach(a => a.g.remove()); list = []; };
      const chi = async r => {       // "chỗ này", "mảnh này" thì phải chỉ cho bé thấy
        const t = list.flatMap(a => a.at.q), lo = [...region].find(q => !t.includes(q)), tr = list.find(a => a.k === 'tron'); let g = null, l = [];
        if (r === 'ho') { const [x, y, q] = lo ? lo.split(',') : [tr.at.x - .4, tr.at.y + .4, '']; g = put(p => p.ring(0, 0, 0, .55, .12, '#ff2d62', { seg: 22, flat: 1 }), bx + (+x + ({ e: .28, w: -.28 }[q] || 0)) * u, OY + (+y + ({ n: .28, s: -.28 }[q] || 0)) * u, zW + .5); l = [g]; } else l = (r === 'ra' ? list.filter(a => a.at.q.includes('x')) : r === 'de' ? list.filter(a => a.at.q.some(q => t.indexOf(q) !== t.lastIndexOf(q))) : list).map(a => a.g);
        const say = m.say(r === 'fewW' ? [P.fewW, P.fewT] : P[r]); say.catch(() => {}); await m.tween(1300, w => l.forEach(o => o.g.scale.setScalar(1 + Math.abs(Math.sin(w * PI * 4)) * .14))); await say; if (g) g.remove();
      };
      const right = L1 || L3 ? [['can', 0], ['nhat', 0], ['nhat', 0]] : [['nhat', 0], ['nhat', 0], ['tam', 3], ['tam', 4]];
      await m.make({ key: 'ghepnha-' + (L1 ? 'mai' : L3 ? 'itmanh' : 'xoay'), label: 'Ghép kín bóng ngôi nhà' + (L1 ? '' : L3 ? ' bằng ít mảnh nhất' : ', phải xoay mảnh'), skill: 'toan.ghephinh', shot: { z: -1.4, y: 2.6, dist: 22.5, pitch: .42 },
        build: a => { KS.forEach((k, i) => a.pad(-6.3 + i * 4.2, 1.3, '', s => add(k, undefined, s), { build: p => p.at(0, 1.3, -1.75, 0, piece(k, 1.55)) })); a.pad(-10, 4, '↩️', () => { const b = list.pop(); if (b) b.g.remove(); }, { color: '#ffb98a', y: .7 }); if (!L1) a.pad(-10, -.6, '🔄', turn, { color: '#8fd3ff', y: .7 }); },
        check: () => { const t = list.flatMap(a => a.at.q); return list.some(a => a.at.q.includes('x')) ? 'ra' : new Set(t).size < t.length ? 'de' : list.some(a => a.k === 'tron') || [...region].some(q => !t.includes(q)) ? 'ho' : L3 && list.length > 3 ? 'fewW' : true; },
        reset: clear, wrong: () => { clear(); (L1 ? pick([['nhat', 'nua'], ['can', 'can', 'nhat'], ['can', 'nhat', 'tron', 'tron']]) : L3 ? ['can', 'nhat', 'vuong', 'vuong'] : ['nhat', 'vuong']).forEach(k => { const q = add(k); q && q.catch(() => {}); }); }, solve: async fast => { clear(); for (const [k, r] of right) { if (fast) { const q = add(k, r); q && q.catch(() => {}); } else { await add(k, r); await m.nap(350); } } if (fast) await m.nap(500); },
        ask: L1 ? [T.g1, T.g2] : L3 ? [P.few, T.g2] : [T.g2, T.gx], explain: chi, after: async () => { list.forEach(a => pop(a.g, 1, 350).catch(() => {})); await m.say(L1 ? P.nha : L3 ? P.fewY : P.cut); } });
      hold(); front = list.map(a => [a.k, a.at.x, a.at.y, a.r]); clear(); wall.remove(); await build(4);
    }

    // ======== HỒI 5: bàn xoay (xoayhinh). Bé đi vòng quanh, núm đỏ quay theo, tìm chỗ cửa sổ khít viền
    {
      const k = pick(L1 ? X1 : L3 ? X3 : X2), n = SH[k].n, st = 8 / n, cx = bx, cz = bz + 5.4, s = 1.95; let cum = 0, ang = 0, sel = 0, stars = {}, num = [], run = 0, sai = 0;
      me.go(bx - 6, .1, bz + .8, 700).catch(() => {}); const table = m.prop(p => { p.cyl(0, 0, 0, 1.2, .3, DARK, { seg: 18 }); p.cyl(0, .25, 0, 3.05, .3, INK, { seg: 40 }); p.cyl(0, .3, 0, 2.95, .3, '#ffe9c4', { seg: 40, flat: 1 }); shape(p, k, s * 1.13, '#7c6a92', { y: .6, rx: -PI / 2 }, .03); }, cx, 0, cz);
      const disk = put(p => { shape(p, k, s, SH[k].c, { y: .68, rx: -PI / 2 }, .2); p.box(0, .92, 1.6, .2, .1, 2.6, '#e2403a', { flat: 1 }); p.ball(0, 1.12, 2.95, .42, '#e2403a', { seg: 14 }); p.ball(0, .95, 0, .2, '#ffffff', { seg: 8 }); }, cx, 0, cz);
      const star = i => { const a = ((i % 8) + 8) % 8; if (stars[a]) return; G.sfx('star'); stars[a] = put(p => { p.cyl(0, 0, 0, .52, .14, INK, { seg: 18 }); p.cyl(0, .05, 0, .42, .14, '#ffd23f', { seg: 18, flat: 1 }); p.sign(0, .21, .3, '★', { w: .7, h: .62, bg: 'none', fg: '#e2703a', board: false, rx: -PI / 2 }); }, cx + Math.sin(a * PI / 4) * 2.5, .6, cz + Math.cos(a * PI / 4) * 2.5); };
      const spin = async (d, ms = 170) => { const me2 = ++run, dir = Math.sign(d); for (let i = 0; i < Math.abs(d); i++) { const a = ang; ang += dir; cum += dir; await m.tween(ms, w => { if (me2 === run) disk.g.rotation.y = (a + (ang - a) * w) * PI / 4; }); if (cum % st === 0) star(ang); } };
      const zero = () => { run++; cum = ang = sel = 0; disk.g.rotation.y = 0; Object.values(stars).forEach(x => x.remove()); stars = {}; num.forEach(x => x.lab.el.classList.remove('ok')); }, choose = i => { sel = i; num.forEach((x, j) => x.lab.el.classList.toggle('ok', j === i - 1)); };
      const to = i => { let d = ((i - ang) % 8 + 8) % 8; if (d > 4) d -= 8; return spin(d); };
      const dem = async () => { zero(); await m.say(P.watch); for (let i = 1; i <= n; i++) { await spin(st, 330); await m.say(cap(N[i])); } };
      await m.make({ key: 'xoay-' + k, label: L3 ? `Một vòng ${SH[k].t} khít ${n} lần` : `Xoay ${SH[k].t} cho khít viền`, skill: 'toan.xoayhinh', okAt: [9.2, 4.9], shot: { z: -1.4, y: .8, dist: 21.5, pitch: .9 },
        build: a => { for (let i = 0; i < 8; i++) a.pad(Math.sin(i * PI / 4) * 4.7, -2.6 + Math.cos(i * PI / 4) * 4.7, '', () => to(i), { pad: false, r: 1.35, build: p => { p.cyl(0, -.06, 0, 1.05, .14, INK, { seg: 20 }); p.cyl(0, .02, 0, .92, .1, i % 2 ? '#8fd3ff' : '#b7ec9c', { seg: 20, flat: 1 }); for (const q of [-1, 1]) p.ball(q * .26, .14, q * .12, .2, '#ffffff', { seg: 8, sy: .3, sz: 1.5 }); } }); if (L3) num = [1, 2, 3, 4].map(i => a.pad(i < 3 ? -9.4 : 9.4, i % 2 ? -2.9 : 1.1, String(i), () => choose(i), { y: .7 })); },
        check: () => (L3 ? sel === n || (Object.keys(stars).length < n ? 'full' : 'dem') : cum === 0 ? 'more' : cum % st === 0 || 'notfit'), reset: zero,
        wrong: () => { if (L3) { choose(n === 1 ? 2 : n - 1); if (sai++ % 2 === 0) range(1, n).forEach(i => star(i * st)); return; } spin(1, 60).catch(() => {}); },
        solve: async fast => { zero(); if (!L3) return spin(st, fast ? 60 : 500); if (fast) { await spin(8, 60); choose(n); return; } await dem(); choose(n); },
        ask: again => m.say(L3 ? [P.full, P.times] : again ? P.again : [P.again, T.x1]), explain: r => (r === 'dem' ? dem() : m.say(r === 'full' ? [P.full, P.more] : r === 'notfit' ? [P.notfit, P.more] : P.more)), brief: r => (r === 'dem' ? cnt(k) : r === 'full' ? P.full : r === 'notfit' ? P.notfit : P.more),
        after: async () => m.say(L3 ? [cnt(k), WHY[k]] : L1 ? P.q1 : [P.q2, WHY[k]]) });
      hold(); Object.values(stars).forEach(x => x.remove()); table.remove(); disk.remove(); win = k; await build(5);
    }

    // ======== chở nhà ra Công Viên
    if (hs) hs.remove(); const load = house(5, front, win); m.carry({ build: load }); const small = () => Q.held && Q.held.scale.setScalar(.72); small(); me.go(bx - 9, 8, bz - 3, 1200, 0).catch(() => {}); free();
    await m.ride('buggy', { say: T.xe }); await m.go({ x: kx + 2, z: kz + 20.6 }, { icon: '🏡', r: 5.5 }); m.unride(); await m.go({ x: kx, z: kz + 12 }, { icon: '🏡' }); hold();
    gv.duong = null; gv.x = kx - 8.2; gv.z = kz + 10.5; me.remove(); m.carry(null); const nha = put(load, Q.x, 2.6, Q.z, { s: .95 }); await nha.move(kx + 11.2, 0, kz + 7.6, 600, 1.5); const HY = 2.1, hz = kz + 2.6;
    const pole = c => p => { p.cyl(0, 0, 0, 1.25, .3, DARK, { seg: 18 }); p.cyl(0, .2, 0, .42, HY - .2, c, { seg: 12 }); };

    // ======== HỒI 6: mức 1 so nước ba cốc (do); mức 2 xếp thang (do), chọn cột (ghephinh) hoặc rót nước tới vạch (thuocdo); mức 3 tìm cánh cửa đã xoay (xoayhinh)
    const v6 = lv === 2 ? pick(['thang', 'cot', 'nuoc']) : '';
    if (L1) {
      const big = !!rnd(2), V = [.5, 1.25, 2.05], w = big ? 2.05 : .5;
      await m.choose({ at: 'park', key: big ? 'nuoc-nhieu' : 'nuoc-it', label: big ? 'Cốc nhiều nước nhất' : 'Cốc ít nước nhất', skill: 'toan.do', options: V.map(v => ({ v, ok: v === w, build: p => p.at(0, .16, -.9, 0, glass(v)) })),
        ask: async again => { if (!again) await m.say(big ? T.khat : T.ngum, '🐦'); await m.say(big ? P.most : P.least); }, explain: () => (big ? P.hi : P.lo), brief: () => (big ? P.okMost : P.okLeast), after: big ? P.okMost : P.okLeast });
      hold();
    } else if (v6 === 'nuoc') {
      const want = pick([3, 4, 5]), top = 6, E = .74, jx = kx, jz = kz + 4; let v = 0, cur = 0, run = 0;
      const jar = m.prop(p => { p.cyl(0, 0, 0, 1.8, .2, INK, { seg: 26 }); p.cyl(0, .2, 0, 1.6, top * E + .5, '#eaf7ff', { seg: 26, open: true }); p.ring(0, top * E + .7, 0, 1.6, .11, INK, { rx: PI / 2, seg: 26 }); for (let i = 0; i <= top; i++) { p.box(-.62, .2 + i * E - .035, 1.62, .62, .07, .06, INK, { flat: 1 }); p.sign(.3, .2 + i * E - .42, 1.72, String(i), { w: 1, h: .9, bg: 'none', board: false }); } }, jx, 0, jz);
      const wat = put(p => { p.cyl(0, 0, 0, 1.63, 1, '#6cc8f8', { seg: 26 }); }, jx, .2, jz), line = put(p => { p.cyl(0, -.04, 0, 1.65, .08, '#1f7fd0', { seg: 26, flat: 1 }); }, jx, .2, jz), show = x => { wat.g.visible = line.g.visible = x > .02; wat.g.scale.y = Math.max(.02, x * E); line.g.position.y = .2 + x * E; }; show(0);
      const set = x => { v = Math.max(0, Math.min(top, x)); const a = cur, b = v, me2 = ++run; return m.tween(260, w => { if (me2 === run) { cur = a + (b - a) * w; show(cur); } }); };
      await m.make({ at: 'park', key: 'rot-' + want, label: `Rót nước tới vạch ${want}`, skill: 'toan.dungcu', okAt: [7.4, 3.2], shot: { z: -1.2, y: 2.3, dist: 19, pitch: .4 },
        build: a => { a.pad(-3.8, 1, '💧➖', () => set(v - 1), { y: .7 }); a.pad(3.8, 1, '💧➕', () => set(v + 1), { y: .7 }); }, check: () => v === want || (v < want ? 'low' : 'high'), reset: () => { set(0).catch(() => {}); }, wrong: () => { set(want + pick([-1, 1])).catch(() => {}); },
        solve: async fast => { if (fast) return set(want); await set(0); while (v < want) { await set(v + 1); G.sfx('pop'); await m.nap(250); } }, ask: again => m.say(again ? pourQ(want) : [T.tam, pourQ(want)]), explain: r => [P[r], P.wLook], after: P.wOk });
      hold(); [jar, wat, line].forEach(x => x.remove());
    } else if (v6 === 'thang') {
      const LEN = [1.5, 2.6, 3.7], bar = (l, c) => p => p.at(0, .16, -.9, 0, () => { p.box(0, .2, 0, .5, l, .4, c); p.box(0, .2 + l * .5, .2, .3, .1, .04, DARK, { flat: 1 }); }), CO = ['#ff8fa8', '#ffd23f', '#6ec6ff'], rung = [];
      await m.order({ at: 'park', key: 'thang', label: 'Xếp ba thanh gỗ từ ngắn đến dài', skill: 'toan.do', items: LEN.map((l, i) => ({ build: bar(l, CO[i]), pos: i })), lift: false, ask: again => m.say(again ? P.ord : [T.thang, P.ord]), explain: () => [P.still, P.ord],
        placed: async (o, i) => { const r = put(p => p.box(0, 0, 0, .5, LEN[i], .4, CO[i]), Q.x, 2.5, Q.z); rung.push(r); await r.move(kx - 3.5 + i * .75, .1, hz, 480, 2); } , after: P.stairs });
      hold(); void rung;
    } else if (v6 === 'cot') {
      const good = pick(['lap', 'hop', 'tru']);
      await m.choose({ at: 'park', key: 'chong-' + good, label: 'Chọn khối xếp chồng được', skill: 'toan.ghephinh', options: ['cau', 'non', good].map(k => ({ k, ok: k === good, build: p => p.at(0, .16, -1.1, 0, SOLID[k]) })), ask: again => m.say(again ? P.pile : [T.cot, P.pile]),
        explain: async o => { const s = W.pads.find(x => x.o === o), b = put(p => p.box(0, 0, 0, 2.2, .3, 1.5, WOOD), s.x, 5, s.z - 1.1); await m.say(P.thu); await b.move(s.x, HI[o.k] + .1, s.z - 1.1, 380); G.sfx('pop'); await Promise.all([m.tween(500, w => { b.g.rotation.z = -w * 1.5; }), b.move(s.x + 1.9, .8, s.z - .4, 500, .4)]); await m.say(P[o.k]); b.remove(); }, after: o => P[o.k] });
      hold();
    } else if (L3) {
      const k = pick(X4), r = pick([1, 2, 3]), q = some([0, 1, 2, 3].filter(x => x !== r), 2), plate = (f, a, c) => p => { p.box(0, .16, -1.2, .3, .5, .2, DARK); shape(p, k, 1.35, INK, { y: 2, z: -1.3, rz: -a * PI / 2 }, .1, f); shape(p, k, 1.24, c, { y: 2, z: -1.22, rz: -a * PI / 2 }, .14, f); };
      const ref = m.prop(p => { for (const s of [-1, 1]) p.box(s * 1.9, 0, 0, .22, 6.9, .22, DARK); p.box(0, 3.4, -.05, 4, 3.5, .14, CREAM); shape(p, k, 1.45, SH[k].c, { y: 5.15, z: .1 }, .16); }, kx, 0, kz + 1);
      await m.choose({ at: 'park', key: 'cua-' + k, label: 'Tìm cánh cửa đã xoay, không bị lật', skill: 'toan.xoayhinh', options: [{ ok: true, build: plate(1, r, SH[k].c) }, ...q.map(a => ({ build: plate(-1, a, SH[k].c) }))], shot: { x: kx, z: kz + 5.6, y: 2.6, dist: 20, pitch: .4 }, ask: again => m.say(again ? P.mir : [T.gio, P.mir]), explain: () => [P.flip, P.never], after: P.mirK });
      hold(); ref.remove();
    }

    // ======== kết: em bé khổng lồ
    {
      C.san = { x: kx, z: kz + 8 }; m.prop(pole('#c98a4b'), kx, 0, hz); const far = { x: kx, z: kz + 6, y: 2.4, yaw: 0, dist: 16, pitch: .3 }; Q.anim = 'idle'; m.shot(far); await nha.move(kx, HY, hz, 900, 2.5); G.sfx('star');
      const ma = bird('me', kx - 7, 6, kz + 3, .72); ma.anim = 'joy'; const fly = ma.go(kx - 2.2, 0, hz + 1.6, 1200, 0); fly.catch(() => {}); await m.walk(kx - 3.6, kz + 9.4); await fly; await m.say(T.goi, '🐦');
      const B2 = 2.3, be = bird('be', kx + 15, 0, kz + 4.5, B2); be.g.rotation.y = -.5; const shake = () => { G.sfx('pop'); return m.tween(160, w => m.shot({ ...far, y: 2.4 + Math.sin(w * PI) * .3 })); };
      for (const x of [11.4, 8, 4.8]) { await be.move(kx + x, 0, kz + 4.5, 430, 1.5); await shake(); } be.g.rotation.y = -.25; await m.say(T.be, '🐥'); if (gv.v) gv.anim = 'cheer'; await m.say(T.oi); if (gv.v) gv.anim = 'idle';
      // chui vào nhà: nhà kẹt luôn trên đầu
      const top = 1.5 * B2; await be.move(kx + 2.6, 0, hz + 1.2, 450, 1.2); const hat = nha.move(kx + 2.6, top, hz + 1.2, 520, 1.4); await hat; G.sfx('pop'); await shake();
      const doi = (o, y, k) => { be.n.add(o.g); o.g.position.set(0, y / B2, 0); o.g.rotation.set(0, 0, 0); o.g.scale.setScalar(k / B2); C.unshadow(o.g); }; doi(nha, top, .95); await m.say(T.ket, '🐥');
      free(); await m.go({ x: kx + .4, z: kz + 7.6 }, { icon: '🎩', r: 2.4 }); hold(); m.shot({ ...far, x: kx + 1.5, y: 3.6, dist: 17 });
      ma.anim = 'fly'; await ma.move(be.x, top + 3.1, be.z, 700, 1.2); doi(ma, top + 2.95, .72); ma.anim = 'joy'; be.anim = 'joy'; be.g.rotation.y = 0; await m.say(T.mu, '🐦');
      const di = (async () => { for (const [x, z] of [[-1.5, 3.2], [-4.4, 4.4], [-1.5, 3.2], [2.6, 3.8]]) await be.move(kx + x, 0, kz + z, 700, 1); })(); di.catch(() => {}); Q.anim = 'cheer'; await m.nap(600);
    }
  }

  const lines = () => [...new Set([...Object.values(P), ...Object.values(T), ...Object.values(USE), ...Object.values(NEED), ...Object.values(WHY), ...JOB.map(j => j[2]), ...SAME.map(j => j[2]), ...range(1, 9).map(lenIs), ...[2, 3].map(startAt), ...range(4, 8).map(S.van), ...range(3, 7).map(S.kg), ...[2, 3, 4].flatMap(k => [S.cam1(k), S.cam2(k)]), ...X3.map(cnt), ...range(3, 5).map(pourQ), ...range(1, 4).map(i => cap(N[i]))])];

  C.mission({ id: 'g_dothu', kid: 'bum', area: 'toan', skill: 'toan.do', title: 'Xưởng mộc Cốc Cốc', icon: '🪚', giver: 'nbuild1', levels: 3, total: [6, 6, 6], thay: ['q_do', 'q_thuocdo', 'q_xoayhinh', 'q_ghephinh'], story, end, steps, lines });
})();


// Nhiệm vụ "Cầu Âm và bé Tõm" (thay taughep, noiam, doiam): bé Tõm đeo phao vịt dọn nhà qua sông mà cầu thiếu nhịp. Mỗi nhịp cầu là một âm.
// Bum làm kỹ sư cầu: vác nhịp thả xuống sông, chen thêm nhịp, đổi nhịp giữa. Cầu đọc ra từ nào thì bong bóng dưới sông nhả đúng vật ấy. Bất ngờ: ai thổi bong bóng?
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, P = C.player, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', RED = '#f0483e', SUN = '#ffcb45', CREAM = '#fffaf0';
  const mix = l => G.shuffle([...l]), one = l => mix(l)[0], some = (l, n) => mix(l).slice(0, n), seq = n => Array.from({ length: n }, (_, i) => i), bg = p => { Promise.resolve(p).catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'ph.haiam': 'Hai phụ âm liền nhau (st, fl, cr…)', 'ph.nguyenam': 'Nguyên âm ngắn a, e, i, o, u' });

  // ---------- kiến thức của ba trò cũ
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', ss: 'ssss', t: 'tuh', u: 'uh', x: 'ks', sh: 'shhh', ch: 'chh' };
  const S = x => EN(SND[x]), vow = x => 'aeiou'.includes(x);
  const CUT = { duck: 'd,u,ck', sock: 's,o,ck', lock: 'l,o,ck', bell: 'b,e,ll', ship: 'sh,i,p', shell: 'sh,e,ll', fish: 'f,i,sh', chick: 'ch,i,ck' }, cut = w => (CUT[w] ? CUT[w].split(',') : [...w]);
  const NEAR = ['pb', 'td', 'cg', 'kg', 'mn', 'ie', 'ei', 'ao', 'au', 'uo', 'ea', 'hf', 'sf', 'xs'], near = (a, b) => SND[a] === SND[b] || NEAR.some(p => p === a + b || p === b + a);
  const strays = (snd, v, n, pool = 'a,e,i,o,u,s,t,m,n,p,h,f,b,d,g,r,l') => { const ok = mix(pool.split(',').filter(s => !snd.some(q => near(q, s)))); return [...ok.filter(vow).slice(0, v), ...ok.filter(s => !vow(s)).slice(0, n)]; };
  const EASY = ['cat', 'sun', 'pig', 'hat', 'bus', 'cup', 'bed', 'hen'], DIG = ['duck', 'sock', 'lock', 'bell'], WRONG = [['ship', 0, 's'], ['shell', 0, 's'], ['fish', 2, 's'], ['chick', 0, 't']];
  const HEAD = ['frog', 'flag', 'crab', 'drum', 'clip'], TAIL = ['tent', 'nest', 'lamp', 'gift'], PAIR = [['fog', 'frog'], ['cab', 'crab'], ['lip', 'clip'], ['top', 'stop']];
  const ON = { sn: ['snail', 'snowman'], fl: ['flag', 'flower'], cl: ['clock', 'cloud'], cr: ['crab', 'crown'] }, SETS = [['sn', 'fl'], ['cl', 'sn'], ['cr', 'fl'], ['cr', 'sn']];
  const VPAIR = { 1: [['pan', 'pin'], ['pin', 'pan'], ['map', 'mop'], ['mop', 'map']], 2: [['cap', 'cup'], ['cup', 'cap'], ['bag', 'bug'], ['bug', 'bag'], ['pin', 'pen'], ['pen', 'pan'], ['hat', 'hut'], ['hut', 'hat'], ['net', 'nut'], ['nut', 'net'], ['pig', 'peg'], ['peg', 'pig'], ['map', 'mop']] };
  const TWO = [['pan', 'pin', 'pig'], ['hat', 'hut', 'nut'], ['map', 'mop', 'top'], ['net', 'nut', 'hut'], ['peg', 'pig', 'pin'], ['cup', 'cap', 'map'], ['mop', 'map', 'cap'], ['pig', 'peg', 'pen']];
  const CHAINS = 'pan pin pig peg|cat hat hut nut|cup cap map mop|net nut hut hat|mop map cap cup'.split('|').map(s => s.split(' '));
  const MID = { a: 'cat,hat,pan,map,bag,cap', e: 'hen,bed,net,pen,peg', i: 'pig,pin,fish,chick', o: 'mop,top,sock,lock', u: 'sun,bus,cup,bug,hut,nut' }, MSET = { 1: ['ai', 'io', 'iu'], 2: ['ei', 'ae', 'au', 'ou'] };   // nghe âm giữa: mức 1 hai âm khác hẳn, mức 2 hai âm gần nhau
  const diffs = (a, b) => [0, 1, 2].filter(i => a[i] !== b[i]), addAt = (a, b) => { let i = 0; while (a[i] === b[i]) i++; return i; };
  const MEAN = { ship: 'Nghĩa là tàu thuỷ.', shell: 'Nghĩa là vỏ sò, vỏ ốc.', fish: 'Nghĩa là con cá.', chick: 'Nghĩa là gà con.', clip: 'Nghĩa là cái kẹp giấy.', gift: 'Nghĩa là món quà.', nest: 'Nghĩa là tổ chim.' };

  const T = {                                                                // câu của ba trò cũ, giữ nguyên từng chữ
    word: 'Từ của mình là', miss: 'Tõm! Cầu còn thiếu một nhịp.', bad: 'Tõm! Nhịp này chưa đúng.', swap: 'Tõm! Hai nhịp này bị ngược chỗ.', slow: 'Mình nghe thật chậm nhé.', you: 'Con chọn âm', need: 'Mình cần từ',
    p0: 'Nhịp thứ nhất là âm', p1: 'Nhịp thứ hai là âm', p2: 'Nhịp thứ ba là âm', p3: 'Nhịp thứ tư là âm', order: 'Con chạm từng nhịp theo thứ tự nhé.', walk: 'Con nghe từng nhịp cầu nhé.', ghep: 'Ghép lại là từ nào?', build: 'Con đặt thêm hai nhịp cầu nhé.',
    num: 'Đầu từ có một âm hay hai âm?', n1: 'Đầu từ này chỉ có một âm.', n2: 'Đầu từ này có hai âm liền nhau.', head: 'Từ này bắt đầu bằng hai âm nào?', isHead: 'Từ này bắt đầu bằng', bin: 'Cầu này là', both: 'Con đọc đủ cả hai âm nhé.',
    extra: 'Cầu này thừa một nhịp. Con tìm nhịp thừa nhé.', has: 'Âm này có trong từ của mình.', drop: 'Bỏ nhịp này đi là đúng rồi.', extraIs: 'Nhịp thừa là âm',
    from: 'Cầu đang là từ', to: 'Thêm một âm để thành từ', how: 'Con đặt nhịp mới vào một ô có dấu cộng.', spot: 'Âm này đúng rồi. Nhưng chưa đúng chỗ.', newIs: 'Âm mới là',
    self: 'Con tự nhìn hình rồi đổi âm nhé.', made: 'Phép này biến ra', smoke: 'Chỉ có khói thôi, chưa ra đúng vật.', mid: 'Ở giữa là âm', chg: 'Đổi âm', into: 'thành âm', then: 'Rồi đổi tiếp âm', what: 'Nó biến thành gì?', last: 'Cuối cùng thành gì?', step1: 'Đổi lần một thì thành', step2: 'Đổi lần hai thì thành', half: 'Đây mới là lần đổi thứ nhất.', pick: 'Con chọn từ',
    chain: 'Con xếp chuỗi biến hình nhé.', rule: 'Mỗi lần chỉ đổi một chữ thôi.', prev: 'Từ đứng trước là', many: 'Đổi thế này là nhiều hơn một chữ.', end: 'Quái nhỏ qua sông rồi! Con nghe đủ hai âm giỏi quá!',
  };
  const Q = {                                                                // câu mới
    carry: 'Con vác nhịp cầu, rồi thả vào chỗ trống nhé.', two: 'Nhịp xanh có hai chữ, nhưng chỉ đọc một âm.', fix: 'Cầu bị lắp nhầm một nhịp. Con mang nhịp khác tới thay nhé.', change: 'Con đổi nhịp ở giữa để thành từ',
    giua: 'Con nghe âm ở giữa rồi chọn đúng bè nhé.',
    ride: 'Nhà mới của Tõm ở xa lắm. Mình lái xe chở bạn nhé!', wide: 'Sông này rộng hơn. Cầu cần bốn nhịp đó con!', all: 'Bây giờ con qua cầu cùng Tõm nhé!',
    ca1: 'Ợ! Tớ là Cá Ú, tớ thổi bong bóng đó!', ca2: 'Cầu đọc từ nào, tớ tặng cậu vật đó!',
  };
  const xin = h => `${h} ơi, mình muốn qua sông. Cầu bị thiếu nhịp rồi!`;    // nguyên văn lời quái nhỏ của trò cũ
  const story = h => [`${h} ơi, bé Tõm đang dọn nhà qua sông!`, 'Con làm kỹ sư cầu âm, giúp bạn nhé?'];

  // ---------- vật của từng từ: cao chừng 1.8, mặt quay về phía nam (+z)
  const eye = (p, y, z, d = .2, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .75, r * .36, '#fff', { seg: 5, flat: 1 }); } };
  const pet = (p, c, muz, nose = INK) => { for (const x of [-.32, .32]) for (const z of [-.45, .3]) p.cyl(x, 0, z, .16, .5, c, { seg: 7 }); p.ball(0, .75, -.1, .56, c, { sz: 1.25, seg: 11 }); p.ball(0, 1.38, .4, .56, c); p.ball(0, 1.22, .84, .25, muz, { sz: .7, sy: .75, seg: 9 }); p.ball(0, 1.32, 1.02, .085, nose, { seg: 6 }); eye(p, 1.5, .88, .22, .1); };
  const bird = (p, c, beak, s = 1) => { for (const k of [-1, 1]) { p.cyl(k * .2 * s, 0, .05, .06, .4, '#ff9a2e', { seg: 5 }); p.ball(k * .56 * s, .85 * s, -.05, .3 * s, c, { sz: 1.4, sx: .5, seg: 8 }); } p.ball(0, .85 * s, 0, .64 * s, c, { sz: 1.15 }); p.ball(0, 1.62 * s, .3, .43 * s, c); beak(p); eye(p, 1.72 * s, .3 + .38 * s, .18 * s, .08); };
  const cyc = (p, x, y, z, r, c) => { p.cyl(x, y, z - .1, r, .2, INK, { rx: PI / 2, seg: 14 }); p.cyl(x, y, z + .06, r * .5, .06, c, { rx: PI / 2, seg: 10 }); };
  const pod = (p, x, y, z, a, len, r, c) => p.cyl(x, y, z, r, len, c, { rz: a, seg: 8 });
  const O = {
    cat: p => { pet(p, '#ffa63d', '#fff3df', '#ff6f8a'); for (const s of [-1, 1]) { p.cone(s * .34, 1.74, .36, .21, .48, '#ffa63d', { seg: 4, rz: -s * .2 }); p.cone(s * .34, 1.76, .45, .11, .3, '#ff9fb8', { seg: 4, rz: -s * .2 }); for (const k of [0, 1]) p.box(s * .46, 1.16 + k * .12, .92, .44, .035, .03, INK); } p.ball(.5, 1.1, -.8, .13, '#ffa63d', { sy: 3.6, seg: 7, rz: -.3 }); },
    pig: p => { pet(p, '#ffa3ba', '#ff7f9f', '#ff7f9f'); p.cyl(0, 1.22, .9, .25, .18, '#ff7f9f', { rx: PI / 2, seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .09, 1.23, 1.1, .05, '#9c3850', { seg: 6 }); p.cone(s * .35, 1.74, .42, .2, .34, '#ff7f9f', { seg: 4, rz: -s * .4 }); } },
    hen: p => { bird(p, '#ffffff', q => { q.cone(0, 1.5, .68, .13, .34, '#ff9a2e', { rx: PI / 2, seg: 6 }); for (let i = 0; i < 3; i++) q.ball(0, 2.02 - Math.abs(i - 1) * .06, .1 + i * .2, .14, RED, { seg: 6 }); q.ball(0, 1.34, .72, .1, RED, { seg: 6, sy: 1.5 }); q.ball(0, 1.2, -.75, .28, '#efe4d2', { sy: 1.6, seg: 7 }); }); },
    chick: p => { bird(p, '#ffd93b', q => q.cone(0, 1.32, .62, .12, .28, '#ff8f33', { rx: PI / 2, seg: 6 }), .9); for (const x of [-.1, .1]) p.cyl(x, 1.78, .25, .03, .28, '#ff9f2e', { seg: 5, rz: -x * 4 }); },
    duck: p => { bird(p, '#ffd23f', q => { q.ball(0, 1.52, .82, .24, '#ff8f33', { sy: .4, sz: 1.2, seg: 9 }); q.cone(0, .95, -.75, .22, .5, '#ffd23f', { rx: -.9, seg: 6 }); }); },
    sun: p => { p.ball(0, 1.05, 0, .66, '#ffd23f'); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(sin(a) * .74, 1.05 + cos(a) * .74, 0, .17, .42, '#ff9f2e', { seg: 5, rz: -a }); } eye(p, 1.15, .6, .22); p.ball(0, .85, .6, .14, RED, { sy: .55, sz: .4, seg: 8 }); },
    hat: p => { p.cyl(0, .3, 0, 1.15, .1, '#ffe08a', { seg: 22 }); p.ball(0, .4, 0, .7, '#ffe08a', { sy: 1, seg: 14 }); p.cyl(0, .4, 0, .74, .24, '#ff5d86', { seg: 18, r2: .7 }); p.ball(.45, .6, .58, .2, '#ffffff', { seg: 8 }); p.ball(.45, .6, .74, .1, SUN, { seg: 6 }); },
    bus: p => { p.soft(0, .3, 0, 2.4, 1.4, 1, '#ffc52e', { b: .18 }); for (let i = 0; i < 4; i++) p.box(-.82 + i * .55, .98, .49, .42, .46, .06, '#bfeaff'); p.box(0, .66, .5, 2.3, .1, .05, RED); for (const x of [-.7, .7]) cyc(p, x, .32, .5, .33, CREAM); },
    cup: p => { p.cyl(0, .1, 0, .55, 1.15, '#3fb0f0', { r2: .74, seg: 16 }); p.cyl(0, .5, 0, .64, .22, CREAM, { r2: .69, seg: 16 }); p.cyl(0, 1.2, 0, .64, .07, '#7a4a2b', { flat: 1, seg: 16 }); p.ring(.86, .72, 0, .33, .1, '#3fb0f0', { seg: 12 }); },
    bed: p => { p.at(0, .1, 0, -.35, q => { q.box(0, .3, 0, 2.3, .3, 1.3, '#a8683c'); q.soft(0, .55, 0, 2.2, .35, 1.25, '#fff', { b: .12 }); q.soft(.35, .62, 0, 1.5, .38, 1.32, '#4f9cf5', { b: .12 }); q.soft(-.78, .85, 0, .5, .25, .9, '#ffe08a', { b: .1 }); q.box(-1.15, 0, 0, .16, 1.5, 1.35, '#8a5a34'); q.box(1.15, 0, 0, .16, .95, 1.35, '#8a5a34'); }); },
    sock: p => { p.soft(-.2, .5, 0, .72, 1.3, .55, '#ff6f91', { b: .2 }); p.soft(.15, .1, 0, 1.4, .66, .58, '#ff6f91', { b: .24 }); p.soft(-.2, 1.5, 0, .82, .3, .64, '#fff', { b: .1 }); for (const y of [.85, 1.17]) p.box(-.2, y, 0, .74, .14, .57, SUN); p.ball(.72, .42, 0, .3, SUN, { sz: .95, seg: 9 }); },
    lock: p => { p.soft(0, .1, 0, 1.3, 1.1, .55, SUN, { b: .16 }); p.ring(0, 1.25, 0, .42, .12, '#9fb0ca', { seg: 16 }); p.cyl(0, .72, .22, .16, .1, INK, { rx: PI / 2, seg: 10 }); p.box(0, .35, .3, .13, .36, .05, INK); },
    bell: p => { p.cyl(0, .35, 0, .85, .2, '#f2a91e', { seg: 18 }); p.cyl(0, .5, 0, .76, .85, SUN, { r2: .44, seg: 18 }); p.ball(0, 1.35, 0, .44, SUN, { seg: 12 }); p.ring(0, 1.88, 0, .17, .06, '#f2a91e', { seg: 10 }); p.ball(0, .28, 0, .22, '#a8683c', { seg: 9 }); },
    ship: p => { p.soft(0, .1, 0, 2.3, .6, .9, RED, { b: .2 }); p.box(0, .62, 0, 2.4, .12, 1, '#fff'); p.soft(-.1, .72, 0, 1.3, .5, .7, '#fff', { b: .08 }); for (const x of [-.45, -.1, .25]) p.cyl(x, .96, .34, .11, .06, '#4db8f0', { rx: PI / 2, seg: 9 }); for (const x of [-.35, .15]) { p.cyl(x, 1.2, 0, .17, .6, '#4b5d9c', { seg: 9 }); p.cyl(x, 1.62, 0, .18, .16, SUN, { seg: 9 }); } },
    shell: p => { for (let i = 0; i < 7; i++) { const a = (i - 3) * .36; p.ball(sin(a) * .75, .35 + cos(a) * .85, 0, .62, i % 2 ? '#ffb3c8' : '#ff8fab', { sy: .28, sz: .45, rz: PI / 2 - a, seg: 9 }); } p.soft(0, .05, 0, .8, .35, .4, '#ff7a9c', { b: .12 }); p.ball(0, .52, .3, .17, '#fff', { seg: 9 }); },
    fish: p => { p.ball(0, .95, 0, .75, '#ff8a3d', { sy: .75, sz: .5, seg: 14 }); for (const s of [-1, 1]) p.ball(-.98, .95 + s * .28, 0, .4, '#ffb347', { sy: .5, sz: .3, rz: -s * .8, seg: 8 }); p.ball(0, 1.5, 0, .3, '#ffb347', { sy: .7, sz: .3, seg: 7 }); p.box(.12, .52, 0, .16, .88, .74, '#fff'); p.ball(.45, 1.08, .3, .14, '#fff', { seg: 8 }); p.ball(.48, 1.08, .42, .075, INK, { seg: 6 }); },
    frog: p => { p.ball(0, .6, 0, .75, '#5cc83f', { sy: .8, seg: 14 }); p.ball(0, .5, .32, .5, '#d9f7a8', { sy: .85, seg: 10 }); p.ball(0, 1.2, .2, .62, '#5cc83f', { sy: .7, seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .34, 1.62, .28, .24, '#5cc83f', { seg: 9 }); p.ball(s * .34, 1.66, .43, .15, '#fff', { seg: 8 }); p.ball(s * .34, 1.66, .55, .08, INK, { seg: 6 }); p.ball(s * .8, .25, .15, .32, '#48ad30', { sy: .8, sz: 1.4, seg: 8 }); } p.box(0, 1.1, .78, .6, .06, .06, '#2e7d1f'); },
    fog: p => { for (const [x, y, r] of [[-.75, .7, .48], [0, .95, .66], [.75, .7, .5], [-.35, .5, .5], [.4, .48, .5]]) p.ball(x, y, 0, r, '#dfe6ee', { sz: .8, seg: 10 }); for (const [x, y] of [[-.35, .1], [.45, -.1]]) p.soft(x, y + .1, .1, 1.5, .16, .3, '#c3cedb', { b: .07 }); for (const s of [-1, 1]) p.box(s * .24, .98, .6, .24, .06, .05, INK, { rz: s * .15 }); p.ball(0, .72, .56, .1, '#8fa0b5', { seg: 7 }); },
    crab: p => { p.ball(0, .75, 0, .8, RED, { sy: .62, sz: .75, seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .25, 1.12, .2, .06, .35, RED, { seg: 5 }); p.ball(s * .25, 1.55, .22, .16, '#fff', { seg: 8 }); p.ball(s * .25, 1.55, .35, .08, INK, { seg: 6 }); for (let i = 0; i < 3; i++) p.cyl(s * (.55 + i * .16), .5, .25 - i * .25, .07, .7, '#c9302a', { seg: 5, rz: s * 2.5 }); pod(p, s * .7, .85, .2, -s * .7, .5, .1, RED); p.ball(s * 1.15, 1.42, .2, .32, RED, { sz: .7, seg: 9 }); p.box(s * 1.15, 1.5, .2, .12, .3, .6, CREAM); } p.box(0, .68, .58, .36, .06, .05, INK); },
    cab: p => { p.soft(0, .3, 0, 2.3, .62, 1.05, '#ffd02e', { b: .16 }); p.soft(-.05, .85, 0, 1.3, .58, .92, '#ffd02e', { b: .16 }); for (const x of [-.36, .26]) p.box(x, .95, .46, .5, .34, .05, '#bfeaff'); for (let i = 0; i < 8; i++) p.box(-.98 + i * .28, .58, .53, .14, .14, .03, INK); for (const x of [-.7, .7]) cyc(p, x, .32, .52, .3, CREAM); p.sign(-.05, 1.43, .1, 'TAXI', { w: .95, h: .36, bg: '#fff', fg: INK, frame: INK }); },
    lip: p => { for (const s of [-1, 1]) p.ball(s * .42, 1.08, 0, .55, '#f0304f', { sy: .55, sz: .5, rz: -s * .22, seg: 12 }); p.ball(0, .62, 0, .8, '#f0304f', { sy: .42, sz: .42, seg: 14 }); p.box(0, .82, .22, 1.35, .13, .14, '#fff'); for (const s of [-1, 1]) p.ball(s * .35, 1.2, .26, .1, '#ffa3b3', { seg: 6 }); },
    clip: p => { const c = '#2f86e8', r = .09; for (const [x, y, h] of [[-.45, .4, 1.1], [.45, .35, 1.2], [-.2, .55, .8], [.2, .55, .95]]) p.cyl(x, y, 0, r, h, c, { seg: 8 }); for (const [x, y, w] of [[0, 1.6, .5], [0, .3, .34]]) for (let i = 0; i <= 8; i++) { const a = i / 8 * PI; p.ball(x + cos(a) * w * .9, y + (y > 1 ? -.08 : .1) + (y > 1 ? 1 : -1) * sin(a) * .34, 0, r, c, { seg: 6 }); } for (let i = 0; i <= 6; i++) { const a = i / 6 * PI; p.ball(cos(a) * .2, 1.35 + sin(a) * .2, 0, r, c, { seg: 6 }); } },
    top: p => { p.cone(0, .02, 0, .16, .4, '#9fb0ca', { rx: PI, seg: 8 }); p.cyl(0, .2, 0, .12, .5, RED, { r2: .85, seg: 18 }); p.cyl(0, .68, 0, .85, .24, SUN, { seg: 18 }); p.cyl(0, .9, 0, .85, .35, '#3fa9f5', { r2: .25, seg: 18 }); p.cyl(0, 1.2, 0, .1, .5, '#a8683c', { seg: 8 }); p.ball(0, 1.75, 0, .16, RED, { seg: 8 }); },
    stop: p => { p.cyl(0, 0, -.05, .07, 1.1, '#9fb0ca', { seg: 7 }); p.cyl(0, 1.3, -.05, .85, .1, '#fff', { rx: PI / 2, ry: 0, seg: 8 }); p.cyl(0, 1.3, .02, .76, .08, '#e5242e', { rx: PI / 2, seg: 8 }); p.sign(0, 1.05, .13, 'STOP', { w: 1.2, h: .5, bg: '#e5242e', fg: '#fff', board: false }); },
    flag: p => { p.cyl(-.75, 0, 0, .07, 2, '#a8683c', { seg: 7 }); p.ball(-.75, 2.02, 0, .12, SUN, { seg: 7 }); for (let i = 0; i < 4; i++) p.box(-.5 + i * .38, 1.02 + sin(i * 1.4) * .08, 0, .4, .85, .08, i % 2 ? '#fff' : RED); },
    drum: p => { p.cyl(0, .1, 0, .85, 1, RED, { seg: 20 }); for (const y of [.05, 1.02]) p.cyl(0, y, 0, .92, .14, SUN, { seg: 20 }); p.cyl(0, 1.14, 0, .82, .05, CREAM, { seg: 20, flat: 1 }); for (let i = 0; i < 7; i++) p.box(-.66 + i * .22, .22, cos((-.66 + i * .22) * 1.1) * .82, .05, .8, .06, '#fff', { rz: i % 2 ? .22 : -.22 }); for (const s of [-1, 1]) { p.cyl(s * .1, 1.22, .1, .05, 1, '#c98a4b', { seg: 6, rz: -s * .9 }); p.ball(s * .88, 1.85, .1, .12, '#c98a4b', { seg: 7 }); } },
    snail: p => { p.soft(0, 0, .1, 2, .38, .6, '#ffcf8a', { b: .16 }); p.ball(.8, .65, .1, .34, '#ffcf8a', { sy: 1.3, seg: 9 }); p.cyl(-.2, 1.02, -.12, .8, .5, '#c9683c', { rx: PI / 2, seg: 18 }); p.ring(-.2, 1.02, .42, .55, .1, '#ffb27a', { seg: 16 }); p.ring(-.2, 1.02, .42, .26, .09, '#ffb27a', { seg: 12 }); for (const s of [0, 1]) { p.cyl(.72 + s * .22, .95, .1, .04, .5, '#ffcf8a', { seg: 5 }); p.ball(.72 + s * .22, 1.5, .12, .1, INK, { seg: 7 }); } },
    snowman: p => { p.ball(0, .5, 0, .62, '#fff'); p.ball(0, 1.25, 0, .46, '#fff'); eye(p, 1.36, .4, .16, .07); p.cone(0, 1.2, .42, .08, .4, '#ff8f33', { rx: PI / 2, seg: 6 }); p.cyl(0, .92, 0, .42, .15, RED, { seg: 14 }); p.cyl(0, 1.62, 0, .48, .07, INK, { seg: 14 }); p.cyl(0, 1.66, 0, .3, .36, INK, { seg: 12 }); for (const y of [.45, .7]) p.ball(0, y, .6, .06, INK, { seg: 6 }); },
    flower: p => { p.cyl(0, 0, 0, .08, 1.1, '#3f9f3a', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .36, .45, 0, .36, '#5cc54a', { sy: .3, sz: .5, rz: s * .5, seg: 8 }); for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 3) * .48, 1.35 + sin(i * PI / 3) * .48, 0, .32, '#ff7fb0', { sz: .5, seg: 9 }); p.ball(0, 1.35, .15, .3, SUN, { seg: 10 }); },
    clock: p => { p.cyl(0, .95, -.15, .85, .32, RED, { rx: PI / 2, seg: 22 }); p.cyl(0, .95, .15, .7, .06, '#fff', { rx: PI / 2, seg: 20, flat: 1 }); p.box(0, .92, .23, .1, .5, .04, INK); p.box(.17, .9, .23, .4, .1, .04, INK); for (const s of [-1, 1]) { p.ball(s * .5, 1.78, 0, .26, SUN, { sy: .7, seg: 9 }); p.cyl(s * .5, 0, 0, .09, .35, INK, { seg: 6 }); } },
    cloud: p => { for (const [x, y, r] of [[-.7, .8, .5], [0, 1.1, .7], [.75, .8, .52], [0, .65, .55]]) p.ball(x, y, 0, r, '#ffffff', { sz: .8, seg: 12, top: '#ffffff' }); eye(p, 1.1, .56, .22); for (const s of [-1, 1]) p.ball(s * .42, .92, .5, .1, '#ffb0c4', { sz: .5, seg: 6 }); },
    crown: p => { p.cyl(0, .3, 0, .85, .55, SUN, { seg: 20 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.cone(sin(a) * .72, .8, cos(a) * .72, .26, .75, SUN, { seg: 6 }); p.ball(sin(a) * .74, 1.55, cos(a) * .74, .12, i % 2 ? RED : '#3fa9f5', { seg: 7 }); } p.ball(0, .58, .85, .16, RED, { seg: 8 }); },
    tent: p => { p.roof(0, 0, 0, 2.3, 1.75, 1.6, '#ff8a3d'); p.raw(new p.T.ConeGeometry(.55, 1.2, 3).rotateY(0).scale(1, 1, .05).translate(0, .6, 0), 0, 0, .82, 1, 1, 1, '#5b3a6b', { flat: 1 }); p.cyl(0, 1.6, 0, .05, .5, '#8a5a34', { seg: 5 }); p.box(.24, 1.86, 0, .45, .24, .04, SUN); },
    nest: p => { for (let i = 0; i < 3; i++) p.ring(0, .25 + i * .2, 0, .72 + i * .1, .17, ['#8a5a34', '#a8703f', '#c08a52'][i], { rx: PI / 2, seg: 16 }); p.cyl(0, .1, 0, .75, .35, '#8a5a34', { seg: 14 }); for (const [x, z] of [[-.3, .1], [.3, .1], [0, -.25]]) p.ball(x, .82, z, .28, '#9fe0f0', { sy: 1.3, seg: 9 }); },
    lamp: p => { p.cyl(0, 0, 0, .55, .14, '#4b5d9c', { seg: 16 }); p.cyl(0, .1, 0, .09, .95, '#4b5d9c', { seg: 8 }); p.cyl(0, .95, 0, .85, .75, '#ffd95e', { r2: .45, seg: 18 }); p.ball(0, .95, 0, .3, '#fffbe0', { seg: 9 }); p.cyl(0, .95, 0, .87, .1, RED, { seg: 18 }); },
    gift: p => { p.box(0, .05, 0, 1.4, 1.05, 1.2, '#7a5fd0'); p.box(0, 1, 0, 1.52, .26, 1.32, '#9a82e8'); p.box(0, .05, 0, .28, 1.23, 1.34, SUN); for (const s of [-1, 1]) p.ball(s * .32, 1.45, 0, .32, SUN, { sy: .65, sz: .5, rz: s * .4, seg: 9 }); p.ball(0, 1.38, .05, .15, '#ff9f2e', { seg: 7 }); },
    cap: p => { p.ball(0, .5, -.15, .8, '#2f8bf5', { sy: .95, seg: 14 }); p.cyl(0, .42, .55, .75, .11, '#1f63c4', { seg: 16 }); p.ball(0, 1.27, -.15, .12, '#fff', { seg: 6 }); p.ball(0, .9, .52, .22, SUN, { seg: 8, sz: .4 }); },
    pan: p => { p.at(-.25, .85, 0, 0, q => { q.cyl(0, 0, -.1, .85, .26, '#40506a', { rx: 1.1, r2: .95, seg: 22 }); q.cyl(0, .12, .14, .78, .06, '#93a5bf', { rx: 1.1, seg: 22, flat: 1 }); q.box(1.35, .02, 0, 1, .2, .24, RED); q.ball(1.87, .12, 0, .15, RED, { seg: 7 }); q.ball(-.1, .22, .28, .38, '#fff', { sy: .5, sz: .3, seg: 10 }); q.ball(-.1, .25, .4, .17, '#ffb31f', { seg: 8 }); }); },
    pin: p => { p.cyl(0, 0, 0, .025, .75, '#aab6c8', { r2: .08, seg: 7 }); p.cyl(0, .7, 0, .62, .16, '#ff4d5e', { seg: 16 }); p.cyl(0, .85, 0, .3, .6, '#ff6b78', { r2: .24, seg: 12 }); p.cyl(0, 1.42, 0, .48, .22, '#ff4d5e', { seg: 14 }); },
    pen: p => { p.at(0, 0, 0, 0, q => { q.cone(0, .5, 0, .26, .5, '#dfe6f0', { rx: PI, seg: 10 }); q.cyl(0, .5, 0, .27, 1.05, '#2fb56a', { seg: 12 }); q.cyl(0, 1.5, 0, .29, .4, '#1d7d47', { seg: 12 }); q.box(.28, 1.05, .1, .08, .8, .13, SUN); q.cyl(0, .5, 0, .29, .12, SUN, { seg: 12 }); }); },
    bag: p => { p.soft(0, .1, 0, 1.6, 1.15, .75, '#a05ad8', { b: .22 }); p.ring(0, 1.25, 0, .44, .09, '#6f35a5', { seg: 14 }); p.box(0, .82, .38, 1.5, .1, .05, '#6f35a5'); p.ball(0, .84, .42, .15, SUN, { seg: 7 }); },
    bug: p => { p.ball(0, .6, 0, .85, RED, { sy: .8, seg: 14 }); p.box(0, 1.2, .05, .06, .1, 1, INK); p.ball(0, .7, .75, .43, INK, { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .42, 1.04, .42, .16, INK, { seg: 7 }); p.ball(s * .62, .86, -.1, .16, INK, { seg: 7 }); p.ball(s * .18, .92, 1.1, .13, '#fff', { seg: 7 }); p.ball(s * .18, .92, 1.21, .06, INK, { seg: 5 }); p.cyl(s * .15, 1.1, .85, .035, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .35, 1.58, .85, .09, INK, { seg: 5 }); } },
    hut: p => { p.cyl(0, 0, 0, .8, .95, '#f2c98a', { seg: 14 }); p.cone(0, .85, 0, 1.2, 1.05, '#c98a3a', { seg: 12, top: '#e8b45e' }); p.box(0, 0, .75, .5, .72, .14, '#7a4a2b'); p.ball(.15, .36, .84, .05, SUN, { seg: 5 }); },
    net: p => { p.at(.1, 0, 0, 0, q => { q.cyl(-.7, 0, 0, .08, 1.35, '#a8683c', { seg: 7, rz: -.55 }); q.ring(.3, 1.3, 0, .6, .09, RED, { seg: 18 }); for (let i = -2; i <= 2; i++) { const h = Math.sqrt(.33 - (i * .2) ** 2) * 2; q.box(.3 + i * .2, 1.3 - h / 2, 0, .04, h, .04, '#5f9fc4'); q.box(.3, 1.28 + i * .2, 0, h, .04, .04, '#5f9fc4'); } }); },
    nut: p => { p.ball(-.02, .62, 0, .58, '#e0ab62', { seg: 12, sy: 1.05, sz: .8 }); p.ball(.02, 1.35, 0, .48, '#e0ab62', { seg: 12, sz: .8 }); p.cyl(0, .92, 0, .44, .14, '#c08a45', { seg: 12 }); for (const [x, y] of [[-.25, .5], [.2, .7], [-.05, .3], [.18, 1.4], [-.18, 1.28], [.02, 1.6]]) p.box(x, y, .42, .1, .1, .1, '#a9763a', { rz: .7 }); },
    peg: p => { for (const s of [-1, 1]) p.soft(s * .2, .05, 0, .3, 1.8, .42, '#ffc46b', { b: .08, rz: s * .07 }); p.box(0, 1, 0, .95, .16, .5, '#8c97ab'); p.ring(0, 1.08, .22, .2, .06, '#8c97ab', { seg: 10 }); },
    map: p => { for (let i = 0; i < 3; i++) p.box(-.7 + i * .7, .15, i === 1 ? .1 : 0, .74, 1.5, .06, i === 1 ? '#fffbe8' : '#ffe9b0', { ry: i === 1 ? 0 : i ? -.28 : .28 }); p.ball(-.64, 1.2, .1, .28, '#66c95a', { sz: .2, seg: 8 }); p.ball(0, .6, .15, .3, '#4db8f0', { sz: .2, seg: 8 }); for (let i = 0; i < 4; i++) p.ball(-.35 + i * .22, 1 + (i % 2) * .1, .17, .055, RED, { seg: 5 }); for (const r of [.8, -.8]) p.box(.64, 1.05, .12, .42, .1, .05, RED, { rz: r }); },
    mop: p => { p.cyl(0, .55, 0, .08, 1.5, '#c98a4b', { seg: 7 }); p.cyl(0, .5, 0, .32, .22, '#3fa9f5', { seg: 12 }); for (let i = 0; i < 11; i++) { const a = i * PI * 2 / 11; p.ball(sin(a) * .42, .28, cos(a) * .42, .17, i % 2 ? '#fff' : '#e4ecf5', { sy: 1.9, seg: 7 }); } p.ball(0, .3, .3, .3, '#fff', { sy: 1.1, seg: 8 }); },
  };
  const smoke = p => { for (const [x, y, z, r] of [[-.55, .6, 0, .5], [.5, .65, .1, .52], [0, 1.15, 0, .6], [.35, 1.6, 0, .34], [-.35, 1.65, 0, .28]]) p.ball(x, y, z, r, '#b9b4c8', { seg: 9 }); };

  // ---------- nhịp cầu: khối gỗ nổi, chữ ở mặt trước. Gỗ vàng: phụ âm, hồng: nguyên âm, xanh: hai chữ một âm
  const TOP = 1.35, HALF = 5, WD = n => (n === 4 ? 2.36 : 3.2), at0 = (i, n) => (i - (n - 1) / 2) * HALF * 2 / n;
  const span = (s, w) => p => {
    const c = !s ? '#f2b45f' : vow(s) ? '#ff8fa8' : s.length > 1 ? '#6cc0f5' : '#f2b45f', d = !s ? '#c98438' : vow(s) ? '#d95f7c' : s.length > 1 ? '#3b8fd0' : '#c98438';
    p.soft(0, 0, 0, w - .06, TOP - .06, 1.8, c, { b: .12 }); for (const z of [-.55, 0, .55]) p.box(0, TOP - .09, z, w - .2, .07, .42, d); if (!s) return; const k = s.length > 1 ? 1.75 : 1.3;
    p.box(0, .08, .9, k + .16, 1.16, .05, INK); p.sign(0, .12, .94, s, { w: k, h: 1.08, bg: CREAM, fg: vow(s) ? '#d81e55' : s.length > 1 ? '#174a8c' : INK, board: false });
  };
  // ---------- bé Tõm: quái lông tím, một mắt to một mắt nhỏ, đeo phao vịt vì ngã xuống sông hoài
  const tomP = p => {
    for (const s of [-1, 1]) { p.ball(s * .28, .12, .1, .22, '#7a4fd0', { sy: .6, sz: 1.3, seg: 8 }); p.cone(s * .32, 1.62, 0, .13, .4, SUN, { seg: 6, rz: -s * .35 }); p.ball(s * .72, .95, .1, .19, '#9b6cf0', { sy: 1.5, rz: s * .7, seg: 8 }); }
    p.ball(0, .9, 0, .72, '#9b6cf0', { sy: 1.15, seg: 16 }); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.cone(sin(a) * .5, 1.42, cos(a) * .42, .13, .3, '#b28bff', { seg: 5, rz: -sin(a) * .8, rx: cos(a) * .8 }); }
    p.ball(-.24, 1.22, .56, .25, '#fff', { seg: 11 }); p.ball(-.22, 1.22, .77, .12, INK, { seg: 8 }); p.ball(.26, 1.24, .58, .18, '#fff', { seg: 10 }); p.ball(.26, 1.24, .73, .09, INK, { seg: 7 }); p.box(0, .87, .74, .34, .07, .06, INK); p.box(.08, .78, .75, .11, .11, .05, '#fff');
    p.ring(0, .55, 0, .74, .22, SUN, { rx: PI / 2, seg: 18 }); p.ball(0, .82, .95, .2, SUN, { seg: 9 }); p.ball(0, .8, 1.15, .1, '#ff8f33', { sy: .5, sz: 1.3, seg: 7 }); for (const s of [-1, 1]) p.ball(s * .1, .9, 1.1, .035, INK, { seg: 5 });
  };
  const fishy = p => { p.ball(0, 0, 0, .3, '#ff8a3d', { sy: .6, sz: .5, seg: 9 }); p.ball(-.36, 0, 0, .17, '#ffb347', { sz: .3, seg: 6 }); p.ball(.15, .06, .13, .05, INK, { seg: 5 }); };
  // ---------- Cá Ú: tròn như quả bóng, môi dày, thích thổi bong bóng
  const cauP = p => {
    p.ball(0, 0, 0, 1.7, '#ff8f4a', { sy: .95, sz: .85, seg: 20 }); p.ball(0, -.35, .45, 1.35, '#ffe3b8', { sy: .85, sz: .85, seg: 16 }); for (let i = 0; i < 5; i++) p.ball((i - 2) * .42, 1.5 - Math.abs(i - 2) * .16, -.1, .34, '#ffb95e', { sz: .5, sy: 1.2, seg: 8 });
    for (const s of [-1, 1]) { p.ball(s * .62, .55, 1.12, .4, '#fff', { seg: 12 }); p.ball(s * .57, .55, 1.44, .2, INK, { seg: 9 }); p.ball(s * .52, .64, 1.61, .06, '#fff', { seg: 5 }); p.ball(s * 1.72, -.1, .1, .62, '#ffb95e', { sy: .7, sz: .3, rz: s * .5, seg: 9 }); p.ball(s * 1.02, .02, 1.12, .2, '#ff7a8a', { sz: .5, seg: 8 }); }
    p.ring(0, -.12, 1.5, .28, .15, '#f0506a', { seg: 14 }); p.ball(0, -.12, 1.46, .22, '#7a2038', { sz: .4, seg: 8 });
  };
  const hutP = p => {                                                        // nhà mới của Tõm
    p.cyl(0, 0, 0, 1.5, 1.9, '#ffe7c0', { seg: 18 }); p.cone(0, 1.8, 0, 2.05, 1.7, '#9b6cf0', { seg: 16, top: '#c4a5ff' }); p.box(0, 0, 1.42, .85, 1.35, .16, '#7a4fd0'); p.ball(.26, .65, 1.54, .07, SUN, { seg: 6 }); p.cyl(.95, 1.05, 1.02, .3, .12, '#fff3a0', { rx: PI / 2, ry: 0, rz: -.7, seg: 12 }); p.cyl(-.9, 2.3, -.3, .2, 1, '#c98a5a', { seg: 8 });
  };
  const splashP = p => { for (let i = 0; i < 11; i++) { const a = i * PI * 2 / 11; p.ball(sin(a) * .7, .3 + (i % 3) * .35, cos(a) * .5, .17 + (i % 2) * .08, i % 2 ? '#fff' : '#8fdcff', { sy: 1.5, seg: 6 }); } };
  const bubbleRings = p => { for (const [rx, ry] of [[0, 0], [PI / 2, 0], [0, PI / 2]]) p.ring(0, 0, 0, 1.45, .045, '#d9f6ff', { rx, ry, seg: 26 }); p.ball(-.8, .85, .85, .16, '#fff', { seg: 7 }); p.ball(-.52, 1.12, .7, .08, '#fff', { seg: 6 }); };

  async function steps(m, lv) {
    const L1 = lv === 1, L2 = lv === 2, L3 = lv === 3, W3 = C.W, tickOn = f => { W3.ticks.add(f); m.clean(() => W3.ticks.delete(f)); return () => W3.ticks.delete(f); };
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); };
    let K = null, tom, stage = false; const loot = [];

    // ================= một khúc sông: nước, hai bờ, cây cầu, bong bóng
    const river = (id, home) => {
      const B = C.blocks[id], X = B.x, Z = B.z, r = { X, Z, sp: [], home, props: [] }, put = (b, x, y, z, o) => { const q = m.prop(b, X + x, y, Z + z, o); return q; }, keep = (...a) => { const q = put(...a); r.props.push(q); return q; };
      keep(p => { p.slab(0, 2.6, 10.6, 5.5, '#3fa9e8', .06); p.slab(0, 2.6, 9.6, 5.3, '#63c1f5', .08); p.part(0, .1, 2.6, q => { for (let i = 0; i < 9; i++) q.slab(-4.2 + ((i * 37) % 85) / 10, -2.2 + (i % 5) * 1.1, .9 + (i % 3) * .35, .13, '#d3f2ff', .03); }, (g, t) => { g.position.x = sin(t * .7) * .45; }); }, 0, 0, 0, { shadow: false });
      const wR = home ? 6.2 : 3.6, bank = (x, w) => p => { p.soft(x, 0, 2.5, w, TOP, 5.4, '#b98550', { b: .3 }); p.soft(x, TOP - .32, 2.5, w + .14, .34, 5.5, '#6cc95a', { b: .15 }); for (let i = 0; i < 4; i++) { p.ball(x - w * .4 + i * w * .26, .15, 5.25, .3, i % 2 ? '#aab3c2' : '#c6cdd8', { seg: 7 }); p.ball(x - w * .38 + i * w * .25, TOP + .16, .35 + (i % 2) * .25, .15, ['#ff7aa2', '#fff', SUN, '#ff9f43'][i], { seg: 6 }); } };
      keep(bank(-HALF - 1.8, 3.6), 0, 0, 0, { shadow: false }); keep(bank(HALF + wR / 2, wR), 0, 0, 0, { shadow: false }); if (home) r.hut = keep(hutP, 9.3, TOP, 1.35, { shadow: false });
      r.put = put; r.kill = () => { r.clear(); r.props.forEach(q => q.remove()); };
      // cây cầu
      r.clear = () => { r.sp.forEach(a => a && a.q.remove()); r.sp = []; };
      r.one = (s, x, w, from) => { const a = { s, x, w, q: put(span(s, w), from ? from.x - X : x, from ? 2.6 : -.1, from ? from.z - Z : 2.9, { shadow: false }) }; if (from) { G.sfx('pop'); bg(a.q.move(X + x, -.1, Z + 2.9, 420, 1.6)); } return a; };
      r.set = snd => { r.clear(); r.n = snd.length; r.sp = snd.map((s, i) => (s == null ? null : r.one(s, at0(i, r.n), WD(r.n)))); };
      r.flip = async (k, s) => { const o = r.sp[k], a = r.one(s, o.x, o.w); a.q.g.visible = false; G.sfx('pop'); await m.tween(260, u => { o.q.g.rotation.x = u * PI / 2; }); o.q.remove(); a.q.g.visible = true; r.sp[k] = a; await m.tween(260, u => { a.q.g.rotation.x = -(1 - u) * PI / 2; }); a.q.g.rotation.x = 0; };
      // vật: cur = vật đang nổi giữa sông, want = vật trong bong bóng
      const thing = (w, x, y, z, s, bub) => { const q = put(p => { p.cyl(0, bub ? 0 : .85, -1.15, 1.5, .08, '#2f86c9', { rx: PI / 2, seg: 26, flat: 1 }); p.cyl(0, bub ? 0 : .85, -1.05, 1.4, .08, bub ? '#e4f8ff' : '#a9e4ff', { rx: PI / 2, seg: 26, flat: 1 }); p.at(0, bub ? -.8 : 0, 0, 0, w ? O[w] : smoke, .92); if (bub) bubbleRings(p); }, x, y, z, { s, shadow: false }); q.w = w; q.bob = true; q.y1 = y + .14; return q; }, all = r.all = new Set();
      r.bubble = (w, x = 0, y = 4.1, s = 1.2) => { r.unwant(); r.want = thing(w, x, y, .9, s, true); all.add(r.want); }; r.unwant = () => { if (r.want) { all.delete(r.want); r.want.remove(); r.want = null; } };
      r.show = (w, x = 0, y = 2.8, z = .9, s = 1.15) => { r.unshow(); r.at = [x, y, z, s]; r.cur = thing(w, x, y, z, s); all.add(r.cur); }; r.unshow = () => { if (r.cur) { all.delete(r.cur); r.cur.remove(); r.cur = null; } };
      r.morph = async w => { const o = r.cur, at = r.at, k = at[3]; if (o) { o.bob = false; G.sfx('pop'); await m.tween(260, u => { o.g.rotation.y = u * 5; o.g.scale.setScalar(k * (1 - .95 * u)); }); } r.show(w, ...at); const n = r.cur; await m.tween(300, u => { n.g.scale.setScalar(k * (.05 + .95 * u)); }); };
      const bobs = t => { for (const q of all) if (q.bob) { q.g.position.y = q.y1 + sin(t * 2 + q.x) * .13; q.g.rotation.y = sin(t * 1.1) * .22; } }; const off = tickOn(bobs); r.props.push({ remove: off });
      // vật bay về sân nhà Tõm
      r.take = async w => {
        const i = loot.length; if (!loot.includes(w)) loot.push(w); const src = r.want || r.cur, a = src ? [src.g.position.x - X, src.g.position.y - .14, src.g.position.z - Z] : [0, 3, 1]; const bub = !!r.want; r.unwant(); r.unshow(); if (bub) { a[1] -= .8; G.sfx('pop'); const s = put(splashP, a[0], a[1] + .8, a[2], { shadow: false }); bg(m.tween(380, u => { s.g.scale.setScalar(.6 + u * 1.2); }).then(() => s.remove())); }
        const q = put(O[w], a[0], a[1], a[2], { shadow: false }), [tx, ty, tz] = r.yard(i); r.props.push(q); await m.tween(700, u => { q.g.position.set(X + a[0] + (tx - a[0]) * u, .14 + a[1] + (ty - a[1]) * u + sin(u * PI) * 1.8, Z + a[2] + (tz - a[2]) * u); q.g.scale.setScalar(.92 - .37 * u); });
      };
      r.yard = i => [HALF + .85 + (i % 5) * 1.22, TOP, 4.45 - Math.floor(i / 5) * 1.5]; if (home) loot.forEach((w, i) => { const [x, y, z] = r.yard(i); keep(O[w], x, y, z, { s: .55, shadow: false }); });
      // bé Tõm
      r.tom = put(tomP, -HALF - 1.3, TOP, 2.9, { sr: .7 }); r.props.push(r.tom); return r;
    };
    // Tõm nhảy: x tính từ giữa sông
    const jump = (x, y = TOP, ms = 330, arc = 1.1) => tom.move(K.X + x, y, K.Z + 2.9, ms, arc), LEFT = -HALF - 1.3, RIGHT = HALF + 1.1;
    const back = async () => { if (Math.abs(tom.x - K.X - LEFT) > .2) await jump(LEFT, TOP, 850, 4.5); };
    const splash = x => { G.sfx('tap'); const s = K.put(splashP, x, 0, 2.9, { shadow: false }); return m.tween(600, u => { s.g.scale.setScalar(.5 + u * 1.3); s.g.position.y = .2 + sin(u * PI) * 1.4; }).then(() => s.remove()); };
    // Tõm đi tới x thì rơi tõm, rồi ngoi lên với con cá trên đầu
    const fall = async (xs, x) => {
      await back(); for (const a of xs) await jump(a, TOP, 260); await jump(x, TOP + .2, 300); await Promise.all([m.tween(420, u => { tom.g.position.y = .14 + TOP - 3.2 * u; tom.g.rotation.z = u * 1.6; }), m.nap(230).then(() => splash(x))]);
      tom.g.rotation.z = 0; tom.x = K.X + LEFT; tom.y0 = .14 - 2; tom.g.position.set(tom.x, tom.y0, K.Z + 2.9); await jump(LEFT, TOP, 500, 1.6); const f = K.put(fishy, LEFT, TOP + 1.95, 2.95, { shadow: false }); bg(m.tween(1500, u => { f.g.rotation.z = sin(u * 26) * .5; f.g.position.y = .14 + TOP + 1.95 + Math.abs(sin(u * 13)) * .3; }).then(() => f.remove()));
    };
    // Tõm qua cầu: mỗi nhịp kêu một âm, hết cầu thì đọc cả từ
    const cross = async (snd, w, take = true) => {
      await back(); for (let i = 0; i < snd.length; i++) { const a = K.sp[i], y = a.q.g.position.y; bg(m.nap(260).then(() => m.tween(220, u => { a.q.g.position.y = y - sin(u * PI) * .18; }))); await Promise.all([jump(a.x), m.say(S(snd[i]), '👾')]); }
      await Promise.all([jump(RIGHT, TOP, 380, 1.4), m.say(EN(w), '👾')]); if (MEAN[w] && !L2) await m.say(MEAN[w]); if (take) await K.take(w);
    };
    // bé không đi xuống sông
    tickOn(() => { if (!K || stage || P.car) return; const x = P.x - K.X, z = P.z - K.Z; if (Math.abs(x) < 11.4 && z > -.6 && z < 5.6) P.z = K.Z + 5.6; });
    const SHOT = { z: -2.3, y: 1.9, dist: 22, pitch: .5 }, far = () => ({ x: K.X, z: K.Z + 11 }), fshot = () => ({ x: K.X, z: K.Z + 7.8, y: 2, yaw: 0, dist: 24, pitch: .64 });
    const arrow = c => p => { p.disc(0, 0, 1.12, INK, .06, { seg: 20 }); p.disc(0, 0, 1, c, .09, { seg: 20 }); }, plus = p => { arrow('#fff')(p); p.box(0, .06, 0, 1.2, .1, .34, '#2f9e2f', { flat: 1 }); p.box(0, .06, 0, .34, .1, 1.2, '#2f9e2f', { flat: 1 }); }, slotP = p => { arrow('#ffe680')(p); p.cyl(0, .1, -.1, .62, .08, '#ff8a2b', { seg: 3, ry: PI, flat: 1 }); };

    // ================= VÁC NHỊP: o = { key, label, w, base: chữ đang có (null là trống), open: chỗ được đặt, stock, ask, skill, gaps: chen thêm }
    const vac = async o => {
      const snd = cut(o.w), n = o.gaps ? 4 : snd.length, st = mix(o.stock).map(s => ({ s, at: null })), g = (HALF * 2 - 3 * WD(4)) / 4, sx = o.gaps ? i => -HALF + g / 2 + i * (g + WD(4)) : i => at0(i, n), at = {}; let held = null, open = o.open || seq(n);
      await back(); K.clear(); const base = () => { K.clear(); if (o.gaps) K.sp = o.base.map((s, i) => K.one(s, -HALF + g * (i + 1) + WD(4) * (i + .5), WD(4))); else K.set(o.base); }; base();
      const see = () => st.forEach(a => { a.q.g.visible = a.at == null; }), drop = k => { const a = at[k]; if (!a) return; a.at = null; delete at[k]; a.span.q.remove(); if (o.gaps) return; K.sp[k] = o.base[k] ? K.one(o.base[k], at0(k, n), WD(n)) : null; };
      const lay = (a, k, from) => { if (at[k]) drop(k); if (!o.gaps && K.sp[k]) K.sp[k].q.remove(); a.at = k; at[k] = a; a.span = K.one(a.s, sx(k), o.gaps ? 1.9 : WD(n), from); if (o.gaps) { if (!from) a.span.q.g.position.y += .5; } else K.sp[k] = a.span; see(); };
      const home = () => { held = null; m.carry(null); Object.keys(at).forEach(k => drop(k)); st.forEach(a => { a.at = null; }); see(); }, now = i => (at[i] ? at[i].s : o.base[i]);
      const take = async a => { if (a.at != null) return; if (held) held.at = null; held = a; a.at = -1; see(); m.carry({ build: p => p.at(0, 0, 0, 0, span(a.s, 2.1), .72) }); await m.say(S(a.s)); };
      const bad = () => (o.gaps ? 0 : seq(n).find(i => now(i) !== snd[i])), right = s => st.find(a => a.s === s && a.at == null) || st.find(a => a.s === s);
      const k0 = o.gaps ? addAt(o.base.join(''), o.w) : 0;
      await m.make({
        key: o.key, label: o.label, skill: o.skill, okAt: [9.6, 5.4], shot: SHOT,
        build: api => {
          st.forEach((a, i) => { const x = (i - (st.length - 1) / 2) * 3.9; a.q = api.prop(p => p.at(0, .22, 0, 0, span(a.s, 2.1), .92), x, 0, 1.7, { shadow: false }); api.pad(x, 1.7, '', () => take(a), { color: '#ffd97a' }); });
          for (const k of open) api.pad(sx(k), -1.45, '', async () => { if (!held) { if (at[k]) { const a = at[k]; drop(k); await take(a); } return; } const a = held; held = null; if (o.gaps) Object.keys(at).forEach(j => drop(j)); m.carry(null); lay(a, k, P); see(); }, { pad: false, r: 1.2, build: o.gaps ? plus : slotP });
        },
        check: () => { if (o.gaps) { const k = Object.keys(at)[0]; if (k == null) return { t: 'miss', i: k0 }; return (at[k].s === snd[k0] && +k === k0) || { t: at[k].s === snd[k0] ? 'spot' : 'bad', i: +k, s: at[k].s }; } const i = bad(); return i == null || { i, s: at[i] && at[i].s, t: !now(i) ? 'miss' : seq(n).some(j => j !== i && now(j) === snd[i] && now(i) === snd[j]) ? 'swap' : 'bad' }; },
        reset: () => { if (held) { held.at = null; held = null; m.carry(null); } Object.keys(at).forEach(k => { if (o.gaps || at[k].s !== snd[k]) drop(k); }); see(); },
        wrong: () => { home(); const x = st.find(a => !snd.includes(a.s)) || st[0]; if (o.gaps) return lay(Math.random() < .5 ? x : right(snd[k0]), (k0 + 2) % 4); const k = open.find(i => o.base[i] !== snd[i]); lay(x, k); for (const i of open) if (i !== k && i < n - 1 && now(i) !== snd[i]) lay(right(snd[i]), i); },
        solve: async fast => { home(); for (const i of o.gaps ? [k0] : seq(n)) { if (!o.gaps && now(i) === snd[i]) continue; const a = right(snd[i]); lay(a, i, fast ? null : { x: K.X, z: K.Z + 8 }); if (!fast) await m.say(S(snd[i])); } },
        ask: o.ask,
        explain: async r => { const x = sx(r.i); await fall(K.sp.filter(a => a && a.x < x - .3).map(a => a.x), x); await m.say(T[r.t]); if (r.s) await m.say([T.you, S(r.s)]); await m.say(o.gaps ? [T.newIs, S(snd[k0])] : [T['p' + r.i], S(snd[r.i])]); },
        brief: r => m.say(o.gaps ? [T.newIs, S(snd[k0]), EN(o.w)] : [T['p' + r.i], S(snd[r.i]), EN(o.w)]),
        after: async () => { st.forEach(a => a.q.remove()); if (o.gaps) { const l = K.sp.map(a => a.s); l.splice(k0, 0, snd[k0]); const a = at[k0]; a.span.q.remove(); delete at[k0]; K.set(l); G.sfx('pop'); if (K.cur) await K.morph(o.w); K.unwant(); } await cross(snd, o.w); },
      });
      m.carry(null);
    };
    const askWord = (w, ...first) => async again => { if (!again) for (const s of first) if (s) await m.say(s); await m.say([T.word, EN(w)]); if (again) await m.say(EN(w)); };

    // ---- CHỌN VẬT: nghĩ xem đổi âm thì ra gì (một lần, hoặc hai lần)
    const doan = async ws => {
      const [a, b0, b1] = ws, b = b1 || b0, two = !!b1, pool = [...new Set([...VPAIR[2].flat(), 'cat', 'pig', 'bed'])].filter(w => !ws.includes(w) && w !== b && diffs(w, b).length > 1 && diffs(w, a).length > 1), i2 = two ? diffs(b0, b)[0] : 1;
      const out = two ? [b0, one(pool)] : [one(Object.keys(O).filter(w => w.length === 3 && w !== a && w !== b && w[0] === b[0] && w[2] === b[2])) || a, one(pool.filter(w => w[0] !== b[0] && w[1] !== b[1]))]; await back(); K.set(cut(a)); K.unwant(); K.show(a, HALF + .1, 4, 1, 1.15);
      const nip = []; const hang = (s, k, q) => { const x = K.put(p => p.at(0, 0, 0, 0, span(s, 2.1), .9), at0(k, 3), 2.7 + (q || 0), 1.9, { shadow: false }); nip.push(x); bg(m.tween(350, u => { x.g.scale.setScalar(.2 + .8 * u); })); return x; }; let h1 = null, h2 = null;
      const read = async () => { await m.say([T.from, EN(a)]); h1 = h1 || hang(b0[1], 1); await m.say([T.chg, S(a[1]), T.into, S(b0[1])]); if (two) { h2 = h2 || hang(b[i2], i2, .5); await m.say([T.then, S(b0[i2]), T.into, S(b[i2])]); } await m.say(two ? T.last : T.what); };
      await m.choose({ key: 'doan-' + ws.join('-'), label: (two ? 'Đổi hai lần: ' : 'Đổi một âm: ') + ws.join(' → '), skill: 'ph.nguyenam', at: far(), shot: fshot(), options: [b, ...out].map(w => ({ w, ok: w === b, build: p => p.at(0, .25, 0, 0, O[w], 1.15) })), ask: read,
        explain: async o => { await m.say([T.pick, EN(o.w)]); if (two && o.w === b0) await m.say(T.half); await m.say([T.need, ...cut(b).map(S)]); }, brief: () => m.say([T.slow, ...cut(b).map(S), EN(b)]),
        after: async () => { nip.forEach(q => q.remove()); await K.flip(1, b0[1]); await K.morph(b0); if (two) { await m.say([T.step1, EN(b0)]); await K.flip(i2, b[i2]); await K.morph(b); await m.say([T.step2, EN(b)]); } await cross(cut(b), b); } });
    };

    // ---- ĐỔI NHỊP GIỮA: năm hòn đá nguyên âm, đứng lên hòn nào thì nhịp giữa lật sang âm ấy
    const doi = async ([a, b]) => {
      const V = mix(L1 ? 'aio' : a[0] === 'c' ? 'aou' : 'aeiou'); let v = a[1], shown = a, busy = false; await back(); K.set(cut(a)); K.show(a); K.bubble(b, HALF + 1.75, 4.3, 1.05);
      const quick = s => { v = s; const o = K.sp[1]; o.q.remove(); K.sp[1] = K.one(s, o.x, o.w); }, w = () => a[0] + v + a[2];
      await m.make({ key: `bien-${a}-${b}`, label: `Đổi âm giữa: “${a}” thành “${b}”`, skill: 'ph.nguyenam', okAt: [9.6, 5.4], shot: SHOT,
        build: api => V.forEach((s, i) => { const x = (i - (V.length - 1) / 2) * 3.7; api.pad(x, 1, '', async () => { if (busy || v === s) return m.say(S(s)); busy = true; v = s; try { await Promise.all([K.flip(1, s), m.say(S(s))]); } finally { busy = false; } }, { color: '#ffb3c6', build: p => p.at(0, .22, 0, 0, span(s, 1.7), .95) }); }),
        check: () => v === b[1] || v, reset: () => { quick(a[1]); if (shown !== a) { shown = a; K.show(a); } }, wrong: () => quick(V.find(s => s !== a[1] && s !== b[1])), solve: async fast => { if (fast) return quick(b[1]); v = b[1]; await K.flip(1, v); await m.say(S(v)); },
        ask: again => m.say(L3 && !again ? [T.from, EN(a), T.self] : L3 ? [T.need, EN(b)] : [T.from, EN(a), Q.change, EN(b)]),
        explain: async s => { const x = O[w()] ? w() : null; shown = x || '?'; if (x !== a) await K.morph(x); await m.say(x ? [T.you, S(s), T.made, EN(x)] : [T.you, S(s), T.smoke]); await m.say([T.need, EN(b), T.mid, S(b[1])]); }, brief: () => m.say([T.need, EN(b), T.mid, S(b[1])]),
        after: async () => { await K.morph(b); K.unwant(); await cross(cut(b), b); } });
    };

    // ---- NGHE TỪNG NHỊP, ĐOÁN VẬT: máy không đọc cả từ, bé tự ghép âm
    const nghe = async w => {
      const snd = cut(w), xa = (a, b) => a[0] !== b[0] && a[1] !== b[1], x = one(EASY.filter(k => xa(k, w))), y = one(EASY.filter(k => xa(k, w) && xa(k, x))); await back(); K.set(snd); K.bubble(null);
      await m.choose({ key: 'nghe-' + w, label: `Nghe ${snd.join('-')}, đoán vật ${w}`, skill: 'ph.ghep', at: far(), shot: fshot(), options: [w, x, y].map(k => ({ w: k, ok: k === w, build: p => p.at(0, .25, 0, 0, O[k], 1.15) })),
        ask: async again => { if (!again) await m.say(T.walk); for (let i = 0; i < snd.length; i++) { const q = K.sp[i].q; bg(m.tween(420, u => { q.g.position.y = .04 + sin(u * PI) * .4; })); await m.say(S(snd[i])); } await m.say(T.ghep); },
        explain: o => m.say([T.pick, EN(o.w), ...cut(o.w).map(S), T.slow, ...snd.map(S)]), brief: () => m.say([T.slow, ...snd.map(S), EN(w)]), after: () => cross(snd, w) });
    };

    // ---- CHỞ ĐỒ LÊN BÈ: num = đầu từ có một hay hai âm, dau = hai âm đầu nào, giua = âm giữa nào
    const be = async kind => {
      const num = kind === 'num', giua = kind === 'giua', set = num ? ['n1', 'n2'] : giua ? mix(one(MSET[lv])) : one(SETS), dai = (s, x) => p => { p.at(x, .18, -.1, 0, span(s, 1.55), .95); };
      const bins = set.map(k => ({ id: k, build: p => (num ? (k === 'n1' ? [['', 0]] : [['', -.78], ['', .78]]) : giua ? [[k, 0]] : [[k[0], -.78], [k[1], .78]]).forEach(([c, x]) => dai(c, x)(p)) }));
      const items = num ? [...some(['sun', 'hat', 'bus', 'cup', 'hen', 'bed'], 2).map(w => ({ w, bin: 'n1' })), ...some(['frog', 'flag', 'crab', 'drum', 'snail', 'flower', 'clock', 'crown'], 2).map(w => ({ w, bin: 'n2' }))] : set.flatMap(k => (giua ? some(MID[k].split(','), 2) : ON[k]).map(w => ({ w, bin: k })));
      const two = k => [S(k[0]), S(k[1])], on = []; await back(); const pad = id => W3.pads.find(s => s.o && s.o.id === id), off = tickOn(() => on.forEach(a => { const s = pad(a.bin); if (s) a.q.g.position.set(s.x + (a.i ? .75 : -.75), 1.62, s.z - .1); }));
      const chi = async (k, f) => { const s = pad(k); s.cls('glow', true); await f(); s.cls('glow', false); };
      await m.sort({ key: num ? 'mot-hai' : giua ? 'giua-' + [...set].sort().join('') : 'dau-' + set.join('-'), label: num ? 'Đầu từ có một hay hai âm' : giua ? 'Chia vật theo âm giữa: ' + [...set].sort().join(', ') : 'Chia từ theo hai âm đầu: ' + set.join(', '), skill: giua ? 'ph.nguyenam' : 'ph.haiam', at: far(), shot: fshot(), gap: 9, bins, items: items.map(it => ({ ...it, build: p => p.at(0, 0, 0, 0, O[it.w], .85) })),
        ask: async () => { if (num) { const a = m.say(T.num); bg((async () => { await chi('n1', () => m.nap(1100)); await chi('n2', () => m.nap(1100)); })()); return a; } for (const k of set) await chi(k, () => m.say(giua ? S(k) : two(k))); await m.say(giua ? Q.giua : T.head); },
        show: it => m.say(EN(it.w)),
        explain: (it, b) => m.say(giua ? [T.you, S(b.id), T.slow, ...cut(it.w).map(S), T.mid, S(it.bin)] : num ? (it.bin === 'n2' ? [...two(it.w), EN(it.w), T.n2] : [S(it.w[0]), EN(it.w), T.n1]) : [T.bin, ...two(b.id), T.isHead, ...two(it.bin)]), brief: it => m.say(giua ? [T.mid, S(it.bin)] : num ? T[it.bin] : [T.isHead, ...two(it.bin)]),
        placed: async it => { const s = pad(it.bin), i = on.filter(a => a.bin === it.bin).length, q = m.prop(O[it.w], s.x, 1.5, s.z, { s: .62, shadow: false }); on.push({ q, i, bin: it.bin }); G.sfx('pop'); await m.nap(300); }, after: async () => { if (!giua) await m.say(T.both); off(); on.forEach((a, i) => bg(a.q.move(K.X + RIGHT + 1 + i * .6, TOP + 1, K.Z + 2.5, 600, 3).then(() => a.q.remove()))); await m.nap(650); } });
    };

    // ---- THỪA MỘT NHỊP: đứng trước nhịp nào thì nhịp ấy nhấc lên
    const thua = async ([a, d]) => {
      const k = addAt(a, d); let up = null; await back(); K.set([...d]); K.bubble(a); const lift = i => { K.sp.forEach((s, j) => { bg(s.q.move(K.X + s.x, j === i ? .75 : -.1, K.Z + 2.9, 220)); }); up = i; }, quick = i => { K.sp.forEach((s, j) => { s.q.g.position.y = .14 + (j === i ? .75 : -.1); s.q.y0 = s.q.g.position.y; }); up = i; };
      await m.make({ key: `thua-${d}-${a}`, label: `Tìm âm thừa: ${d} thành ${a}`, skill: 'ph.haiam', okAt: [9.6, 5.4], shot: SHOT, build: api => seq(4).forEach(i => api.pad(at0(i, 4), -1.45, '', async () => { lift(i); await m.say(S(d[i])); }, { pad: false, r: 1.2, build: slotP })),
        check: () => up === k || { i: up }, reset: () => quick(null), wrong: () => quick((k + 1) % 4), solve: async fast => { if (fast) quick(k); else { lift(k); await m.say(S(d[k])); } }, ask: again => m.say(again ? [T.extra, EN(a)] : [T.extra, T.word, EN(a)]),
        explain: async r => { if (r.i == null) return m.say([T.word, ...cut(a).map(S), EN(a)]); await fall(K.sp.filter((_, j) => j < r.i).map(s => s.x), K.sp[r.i].x); await m.say([T.you, S(d[r.i]), T.has]); await m.say([T.slow, ...cut(a).map(S)]); }, brief: () => m.say([T.extraIs, S(d[k])]),
        after: async () => { await K.sp[k].q.move(K.X + K.sp[k].x, 0, K.Z + 7.5, 500, 2.5); K.set(cut(a)); await m.say(T.drop); await cross(cut(a), a); } });
    };

    // ================= truyện
    const go = [K = river('build', false)][0]; tom = go.tom;
    const intro = L1 ? some(EASY, 2) : [L2 ? one(DIG) : one(WRONG)[0]], w1 = intro[0], hurt = L3 ? WRONG.find(x => x[0] === w1) : null, s1 = cut(w1), miss = L1 ? one([0, 2]) : 1;
    const wait = tickOn(t => { if (tom && !P.car) tom.g.rotation.y = sin(t * 1.7) * .16; }); m.clean(wait);
    K.set(L3 ? s1.map((s, i) => (i === hurt[1] ? hurt[2] : s)) : s1.map((s, i) => (i === miss || L2 ? null : s))); K.bubble(w1);
    hold(); m.shot({ x: K.X - 1.6, z: K.Z + 4, y: 2.2, yaw: 0, dist: 15.5, pitch: .36 }); bg(m.walk(K.X - 3, K.Z + 8.4)); if (!L3) await m.say(xin(m.h), '👾'); await fall(!L2 ? seq(L3 ? hurt[1] : miss).map(i => at0(i, 3)) : [], at0(L3 ? hurt[1] : L1 ? miss : 0, 3)); if (!L2) await m.say(L3 ? T.bad : T.miss, '👾'); await m.nap(500); m.at = { x: K.X, z: K.Z + 8 };

    // ---- HỒI 1 (Tàu Ghép Âm): mỗi nhịp một âm, nối thành từ
    if (L1) {
      await vac({ key: `thieu-${w1}-${miss}`, label: `${w1}: thiếu âm ${s1[miss]}`, skill: 'ph.xep', w: w1, base: s1.map((s, i) => (i === miss ? null : s)), open: [miss], stock: [s1[miss], ...strays(s1, 0, 2)], ask: askWord(w1, Q.carry) });
      const w2 = intro[1], s2 = cut(w2); await back(); K.clear(); K.sp = []; K.bubble(w2);
      if (Math.random() < .5) await nghe(w2); else await m.order({ key: 'xep-' + w2, label: `Xếp ${s2.join('-')} thành ${w2}`, skill: 'ph.xep', at: far(), shot: fshot(), lift: false, gap: 5, items: s2.map((s, pos) => ({ s, pos, build: p => p.at(0, .22, 0, 0, span(s, 2.1), .95) })), ask: askWord(w2, T.order),
        placed: async (o, k) => { const s = W3.pads.find(x => x.o === o); if (s) s.pad.g.visible = false; K.sp[k] = K.one(o.s, at0(k, 3), WD(3), P); await m.say(S(o.s)); }, explain: (o, p) => m.say([T.you, S(o.s), T['p' + p], S(s2[p])]), after: () => cross(s2, w2) });
    } else if (L2) await vac({ key: 'ghep-' + w1, label: `Tự ghép từ ${w1}`, skill: 'ph.doi', w: w1, base: [null, null, null], stock: [...s1, ...strays(s1, 1, 1)], ask: askWord(w1, Q.carry, Q.two) });
    else await vac({ key: `loi-${w1}-${hurt[2]}`, label: `${w1}: tìm nhịp sai`, skill: 'ph.doi', w: w1, base: s1.map((s, i) => (i === hurt[1] ? hurt[2] : s)), stock: [s1[hurt[1]], ...strays([...s1, hurt[2]], 0, 1)], ask: askWord(w1, Q.fix) });

    // ---- lái xe chở Tõm tới sông rộng gần nhà mới
    const A = K, H = river('home', true); H.tom.g.visible = false; free(); await m.ride('buggy', { say: Q.ride }); const xe = P.car, offT = tickOn(() => { if (P.car) { tom.g.position.set(P.x - sin(P.yaw) * 1.5, 1.75 + Math.abs(sin(C.now * 6)) * .12, P.z - cos(P.yaw) * 1.5); tom.g.rotation.y = P.yaw; } });
    await m.go({ x: H.X, z: H.Z + 11.5 }, { icon: '🏠' }); m.unride(); offT(); if (xe) { C.scene.remove(xe.g); C.unshadow(xe.g); W3.garage = W3.garage.filter(x => x !== xe); }
    A.kill(); K = H; tom = H.tom; tom.g.visible = true; m.at = { x: K.X, z: K.Z + 8 };

    // ---- HỒI 2 (Cầu Nối Hai Âm): hai phụ âm liền nhau, thêm nhịp, bớt nhịp
    hold(); m.shot({ x: K.X + 1, z: K.Z + 4, y: 2.2, yaw: 0, dist: 19, pitch: .4 }); await m.say(Q.wide);
    if (L1) {
      const w = one(HEAD), s = cut(w); K.bubble(w); await vac({ key: 'xay-' + w, label: `Đặt hai âm ${s[0]}${s[1]} trong từ ${w}`, skill: 'ph.haiam', w, base: [null, null, s[2], s[3]], open: [0, 1], stock: [s[0], s[1], ...strays(s, 0, 1)], ask: askWord(w, T.build) }); await be(one(['dau', 'giua']));
    } else if (L2) {
      const [a, d] = one(PAIR), k = addAt(a, d); K.show(a); K.bubble(d, HALF + 1.75, 4.3, 1.05);
      await vac({ key: `them-${a}-${d}`, label: `Thêm âm ${d[k]}: ${a} thành ${d}`, skill: 'ph.haiam', w: d, base: [...a], gaps: true, stock: [d[k], ...strays([...d], 0, 2)], ask: again => m.say(again ? [T.to, EN(d), T.how] : [T.from, EN(a), T.to, EN(d), T.how]) }); await be(one(['num', 'giua']));
    } else {
      await thua(one(PAIR)); const w = one(TAIL), s = cut(w); await back(); K.bubble(w);
      await vac({ key: 'xay-' + w, label: `Đặt hai âm cuối ${s[2]}${s[3]} trong từ ${w}`, skill: 'ph.haiam', w, base: [s[0], s[1], null, null], open: [2, 3], stock: [...new Set([s[2], s[3]]), ...(s[2] === s[3] ? [s[3]] : []), ...strays(s, 0, 2)], ask: askWord(w, T.build) });
    }

    // ---- HỒI 3 (Phép Thuật Đổi Âm): đổi một nhịp thì vật dưới sông đổi theo
    if (L1) await doi(one(VPAIR[1]));
    else {
      const p = mix(VPAIR[2]), q = p.find(x => x[0][0] + x[0][2] !== p[0][0][0] + p[0][0][2] && !x.some(w => p[0].includes(w)));
      await doan(L2 ? p[0] : one(TWO));
      if (L3) {
        const ws = one(CHAINS), stray = one(['bug', 'bag', 'bed', 'sun', 'cat', 'pig', 'mop', 'pen'].filter(w => !ws.includes(w) && ws.every(x => diffs(w, x).length > 1))); await back(); K.set(cut(ws[0])); K.show(ws[0]); const the = G.el('div', 'CT-c item', ws[0]), nhan = m.label(the, { x: K.X + 3.1, y: 3, z: K.Z + .9 }, { far: 300, ref: 21, min: .62, max: 1.05 }); the.style.background = '#ffe680';   // chữ của từ đang có, vì nhãn các ô che mất chữ trên cầu
        await m.order({ key: 'chuoi-' + ws.join('-'), label: 'Chuỗi đổi một chữ: ' + ws.join(' → '), skill: 'ph.nguyenam', at: far(), shot: fshot(), lift: false, gap: 5.2, items: [...ws.slice(1).map((w, pos) => ({ w, pos })), { w: stray }].map(o => ({ ...o, cls: 'item', html: o.w, y: 3.1, build: p => p.at(0, .25, 0, 0, O[o.w], .95) })), ask: () => m.say([T.chain, EN(ws[0]), T.rule]),
          placed: async (o, k) => { const i = diffs(ws[k], o.w)[0]; await K.flip(i, o.w[i]); the.textContent = o.w; await Promise.all([K.morph(o.w), m.say(EN(o.w))]); }, explain: (o, k) => m.say([T.pick, EN(o.w), T.prev, EN(ws[k]), diffs(o.w, ws[k]).length === 1 ? T.rule : T.many]), brief: (o, k) => m.say([T.need, EN(ws[k + 1])]), after: () => { nhan.remove(); return cross(cut(ws[3]), ws[3]); } });
      }
      await doi(q);
    }

    // ================= bất ngờ: Bum qua cầu, Cá Ú ợ một cái thật to
    hold(); stage = true; C.pal.spot = { x: K.X - 5.4, z: K.Z + 7.6 }; await back(); m.shot({ x: K.X + 1, z: K.Z + 3.2, y: 2.7, yaw: 0, dist: 16.5, pitch: .3 }); const say = bg(m.say(Q.all)); await m.walk(K.X - 7.2, K.Z + 6.2); await say;
    const me = C.hero.a.root, pos = { x: P.x - K.X, y: 0, z: 6.2 }; let yaw = PI / 2; tickOn(() => { P.x = K.X + pos.x; P.z = K.Z + pos.z; P.yaw = yaw; me.position.set(P.x, .14 + pos.y, P.z); me.rotation.set(0, yaw, 0); });
    const hop = (x, y, z, ms = 330, arc = .9) => { const a = { ...pos }; return m.tween(ms, u => { pos.x = a.x + (x - a.x) * u; pos.z = a.z + (z - a.z) * u; pos.y = a.y + (y - a.y) * u + sin(u * PI) * arc; }); };
    await hop(-6.6, TOP, 3.4, 420, 1.3); const xs = K.sp.map(a => a.x); bg((async () => { for (const x of xs.slice(1)) await jump(x); await jump(RIGHT + 1.7, TOP, 420, 1.6); })()); for (const x of xs) { G.sfx('pop'); await hop(x, TOP, 3.1); } await hop(RIGHT, TOP, 3.4, 400, 1.2); yaw = 0;
    const ca = K.put(cauP, .1, -2.6, .9, { shadow: false }), bong = K.put(bubbleRings, 0, .3, 3.8, { s: .3, shadow: false }); G.sfx('pop'); await m.tween(900, u => { bong.g.scale.setScalar(.3 + u * 1.1); bong.g.position.y = .4 + u * 3; }); bong.remove(); bg(splash(0)); await ca.move(K.X + .1, 2.7, K.Z + .9, 500, 1.3); let laugh = 1; tickOn(t => { ca.g.rotation.z = sin(t * (laugh ? 9 : 2)) * .07; ca.g.scale.set(1 + sin(t * 9) * .03, 1 - sin(t * 9) * .03, 1); });
    const bub = seq(12).map(i => { const q = K.put(p => { p.ring(0, 0, 0, .34, .05, '#d9f6ff', { seg: 14 }); p.ball(-.12, .14, .1, .07, '#fff', { seg: 5 }); }, 0, -2, 2.4, { shadow: false }); q.i = i; return q; }); tickOn(t => bub.forEach(q => { const u = (t * .45 + q.i / 12) % 1, a = q.i * 2.4; q.g.position.set(K.X + sin(a) * (1 + u * 5), 2.4 + u * 4.6, K.Z + 2.4 + cos(a) * 1.2); q.g.scale.setScalar(.6 + (q.i % 3) * .35); }));
    bg(m.play('cheer', 1200)); await m.say([Q.ca1, Q.ca2], '🐟'); laugh = 0; G.sfx('win');
    K.put(p => { for (const s of [-1, 1]) { p.cyl(s * 5.1, TOP, 2, .09, 3.4, '#fff', { seg: 7 }); p.ball(s * 5.1, TOP + 3.5, 2, .2, SUN, { seg: 8 }); } for (let i = 0; i < 13; i++) { const x = -4.8 + i * .8; p.cone(x, TOP + 3.05 - (1 - (x / 5.1) ** 2) * .9 + .1, 2, .28, .5, [RED, SUN, '#5cc54a', '#3fa9f5', '#ff7fb0'][i % 5], { rx: PI, seg: 4 }); } }, 0, 0, -1.2, { shadow: false });
    P.anim = 'cheer'; const nhay = t => { tom.g.position.y = .14 + TOP + Math.abs(sin(t * 6)) * .5; }; tickOn(nhay); await m.nap(900); P.anim = 'idle';
  }

  const lines = h => [xin(h), ...Object.values(T), ...Object.values(Q), ...Object.values(MEAN), ...Object.keys(SND).map(S), ...Object.keys(O).map(EN)];

  C.mission({ id: 'g_ghepam', kid: 'bum', area: 'phonics', skill: 'ph.xep', thay: ['q_taughep', 'q_noiam', 'q_doiam'], title: 'Cầu Âm và bé Tõm', icon: '🌉', giver: 'nbuild', levels: 3, total: [5, 5, 6], story, end: T.end, steps, lines });
})();


// Nhiệm vụ "Đoàn diễu hành hai chữ" (g_haichu), thay q_haichu và q_sinhdoi. Bum là đội trưởng diễu hành:
// Hồi 1 (haichu, Nhà Hát): các bạn chữ bắt tay thành một âm dài, nhận đúng nhạc cụ, rồi nắm tay gọi đồ vật ra. Cả đoàn nối đuôi Bum đi sang Bưu Điện.
// Hồi 2 (sinhdoi, Bưu Điện): hai đám mây sinh đôi nghe nhầm từ gần giống, mưa cả con cừu lên đầu cô Mèo. Bum luyện tai cho mây tới khi mây thả đúng chiếc xe hoa.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, mix = l => G.shuffle([...l]), some = (l, n) => mix(l).slice(0, n), one = l => mix(l)[0];
  const bg = p => { p.catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'ph.dai': 'Hai chữ một âm dài (ee, oo, ai, oa)', 'ph.gan': 'Phân biệt hai từ gần giống' });

  // ---------- câu của hai trò cũ, giữ nguyên từng chữ
  const H = {
    team: 'Hai chữ bắt tay, đọc thành một âm dài.', these: 'Hai chữ này đọc là', but: 'Mình cần cặp chữ đọc là', inside: 'Từ này có âm',
    word: 'Từ của mình là', join: 'Con mời hai chữ vào ô trống nhé.', need: 'Mình cần âm dài', not: 'Hai chữ này chưa hợp với từ của mình.', flip: 'Đúng hai chữ rồi, nhưng đứng ngược chỗ.', first: 'Chữ đứng trước là', second: 'Chữ đứng sau là',
    read: 'Con đọc từ này rồi chọn hình nhé.', pic: 'Hình con chọn là', look: 'Con nhìn hai chữ đang bắt tay nhé.',
    now: 'Đây là từ', add: 'Con mời thêm một chữ để thành từ', fix: 'Từ này viết sai rồi. Con sửa lại nhé.', out: 'Con chạm vào chữ để mời bạn ấy ra.',
  };
  const M = {
    who: 'Hình nào mây vừa nói?', near: 'Mấy từ này gần giống nhau. Con nghe thật kĩ nhé.', you: 'Con chọn', says: 'Mây nói', p0: 'Từ này bắt đầu bằng âm', p1: 'Ở giữa từ này là âm', p2: 'Từ này kết thúc bằng âm',
    long: 'Tiếng ở giữa đọc dài, miệng cười rộng.', short: 'Tiếng ở giữa đọc ngắn, miệng mở nhỏ.', sort: 'Mỗi giọt mưa giấu một từ. Con đưa giọt mưa về đúng đám mây nhé.', drop: 'Giọt mưa nói',
    twin: 'Mây ngủ quên, che mất hình rồi. Con chạm từng đám mây để nghe nhé.', twin2: 'Con chọn hai đám mây nói giống nhau.', notTwin: 'Hai từ này chưa giống nhau.', found: 'Đúng là hai đám mây sinh đôi!',
    spell: 'Mây nói một từ. Con tìm chữ viết đúng từ đó nhé.', need: 'Mình cần âm', twist: 'Con đổi một chữ để có từ này nhé.', from: 'Bây giờ chữ đang là', made: 'Mình nghe các chữ con ghép nhé.',
    rhyme: 'Con tìm hai đám mây vần với nhau nhé.', rule: 'Hai từ vần với nhau thì phần cuối nghe giống nhau.', noRhyme: 'Phần cuối của hai từ này nghe khác nhau.', yes: 'Hai từ này vần với nhau.',
  };
  // ---------- câu mới
  const T = {
    vai: 'Con làm đội trưởng diễu hành giúp cô nhé?', toi: 'Con lại gần xem hai chữ này nhé.', nhac: 'Con nghe nhạc cụ kêu, rồi mang tới đúng cặp chữ nhé.', vat: 'Con nghe từ, rồi mang tới đúng cặp chữ nhé.', thieu: 'Ô trống vẫn còn thiếu chữ con ạ.',
    di: 'Đủ nhạc rồi! Con dẫn cả đoàn sang Bưu Điện nhé.', may: 'Chúng tớ là mây sinh đôi. Cho chúng tớ diễu hành với!', xin: 'Cô đang cần một chiếc xe hoa. Mây thả cho cô một', oi: 'Ơ, cái mũ này biết cựa quậy!', nham: 'Mây nghe nhầm mất rồi! Con luyện tai cho mây nhé.',
    doi: 'Con mang chữ mới tới chỗ cần đổi nhé.', lai: 'Mây nghe rõ rồi! Mây thả xe hoa lại nhé.', xe: 'Đúng xe hoa rồi! Cả đoàn diễu hành thôi!',
  };
  const story = h => [`${h} ơi, đoàn diễu hành sắp đi mà các bạn chữ chưa có nhạc cụ!`, T.vai], end = 'Đoàn diễu hành vui nhất phố! Cám ơn đội trưởng tí hon!';

  // ---------- kiến thức: cặp chữ, từ âm dài, từ gần giống
  const LONG = { ee: 'eee', oo: 'ooo', ai: 'aiii', oa: 'ohh' }, TEAMS = Object.keys(LONG), SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh', b: 'buh', c: 'kuh', d: 'duh', f: 'ffff', g: 'guh', h: 'huh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh' };
  const S = x => EN(LONG[x] || SND[x]), NAMES = ['A', 'E', 'I', 'O'], NAME = l => EN('letter ' + l.toUpperCase());
  const D = {}; 'b-ee- sh-ee-p tr-ee- m-oo-n sp-oo-n b-oo-t r-ai-n tr-ai-n sn-ai-l b-oa-t g-oa-t c-oa-t s-oa-p'.split(' ').forEach(r => { const [pre, t, post] = r.split('-'); D[pre + t + post] = { pre, t, post }; });
  const ofT = t => Object.keys(D).filter(w => D[w].t === t), STRAY = { ee: ['o', 'i', 'u'], oo: ['a', 'e', 'i'], ai: ['o', 'e', 'u'], oa: ['i', 'e', 'u'] }, FROM = { goat: 'got', coat: 'cot', rain: 'ran' };
  // âm đầu, âm giữa, âm cuối ('-' là âm chưa dạy, không đem ra giảng; E là âm dài của sheep)
  const W = {}; 'cat kat|dog dog|hat hat|log log|hen hen|pen pen|fox fo-|box bo-|goat g-t|boat b-t|coat k-t|bee b--|key k--|sock sok|lock lok|bed bed|bus bus|cap kap|cup kup|bug bug|bag bag|bell bel|ball bol|bat bat|ship -ip|sheep -Ep|shop -op|map map|mat mat|hut hut'.split('|').forEach(r => { const [w, p] = r.split(' '); W[w] = p; });
  const two = s => s.split(' ').map(x => x.split('/'));
  const HEAD = two('cat/hat dog/log hen/pen fox/box goat/boat bee/key sock/lock'), NEAR = two('cap/cat bus/bug bed/bell bag/bat map/mat bag/bug cap/cup bell/ball hat/hut'), TRIO = two('cap/cat/cup bag/bat/bug bell/bed/ball bat/bag/cat hat/hut/cat bug/bus/bag'), TWIST = two('cat/cap bug/bus hat/hut bag/bat hen/pen dog/log'), RHYME = two('cat/hat hat/bat bat/mat cat/mat dog/log hen/pen cap/map sock/lock');
  const XE = [['ship', 'sheep', 'shop', 'bed'], ['boat', 'goat', 'coat', 'hen'], ['bus', 'bug', 'bag', 'cat']];      // xe hoa cô Mèo cần, thứ mây nghe nhầm, từ gần giống nữa, từ khác hẳn
  const diff = (a, b, order = [0, 1, 2]) => order.find(i => W[a][i] !== W[b][i] && W[a][i] !== '-' && W[b][i] !== '-');
  const sound = (a, b, i) => { const x = W[a][i], y = W[b][i]; return x === 'E' ? [M.long] : y === 'E' && x === 'i' ? [M.short] : [M['p' + i], S(x)]; };
  const CLOSE = ['ptk', 'bdgk', 'mn'], close = (x, y) => CLOSE.some(s => s.includes(W[x][2]) && s.includes(W[y][2])), clash = (x, y) => W[x][1] === W[y][1] && (W[x][2] === W[y][2] || close(x, y));
  const SOLO = 'cat hat bat mat dog log hen pen cap map sock lock bed bus bug bag cup hut'.split(' ');

  // ---------- đồ vật: gốc ở chân, cao chừng 1.8, mặt quay về phía nam
  const eyes = (p, y, z, d = .2, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .75, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const pet = (p, c, o = {}) => { for (const x of [-.3, .3]) for (const z of [-.45, .3]) p.cyl(x, 0, z, .15, .5, o.leg || c, { seg: 7 }); p.ball(0, .75, -.1, .55, c, { sz: 1.25 }); p.ball(0, 1.4, .4, .55, c); p.ball(0, 1.25, .82, .24, o.muz || '#fff3df', { sz: .7, sy: .75, seg: 9 }); p.ball(0, 1.34, 1, .08, o.nose || INK, { seg: 6 }); eyes(p, 1.5, .87); };
  const tri = (p, c, h = .5) => { for (const s of [-1, 1]) { p.cone(s * .33, 1.75, .35, .2, h, c, { seg: 5, rz: -s * .2 }); p.cone(s * .33, 1.77, .42, .11, h * .7, '#ff9fb8', { seg: 5, rz: -s * .2 }); } };
  const wheels = (p, xs, z, r = .32) => { for (const a of xs) { p.cyl(a, r, z, r, .2, INK, { rx: PI / 2, seg: 12 }); p.cyl(a, r, z + .1, r * .45, .13, '#fff6e2', { rx: PI / 2, seg: 8 }); } };
  const hull = (p, c, w) => { p.box(0, .35, 0, w, .75, 1.1, c); for (const s of [-1, 1]) p.cyl(s * w / 2, .35, 0, .55, .75, c, { seg: 14 }); p.box(0, 1.02, .57, w, .13, .06, '#ffffff'); for (let i = 0; i < 7; i++) p.ball(-w / 2 + i * w / 6, .18, .45, .27, '#4db8f0', { seg: 7, sy: .8 }); };
  const O = {
    cat: p => { pet(p, '#ffb04d', { nose: '#ff6f8a' }); tri(p, '#ffb04d'); for (const s of [-1, 1]) for (const k of [0, 1]) p.box(s * .42, 1.2 + k * .1, .85, .4, .025, .025, INK); p.ball(.15, 1.1, -.85, .12, '#ffb04d', { sy: 4, seg: 7 }); },
    dog: p => { pet(p, '#c98a4b'); for (const s of [-1, 1]) p.ball(s * .55, 1.35, .35, .2, '#7a4a2b', { sy: 2, seg: 8 }); p.box(0, 1, .95, .16, .2, .06, '#ff6f8a'); p.ball(0, 1.05, -.8, .1, '#7a4a2b', { sy: 3, seg: 6 }); },
    fox: p => { pet(p, '#ff7f2e', { muz: '#ffffff', leg: '#5b3322' }); tri(p, '#ff7f2e', .65); p.ball(.55, .9, -.8, .28, '#ff7f2e', { sy: 1.9, seg: 9, rz: -.4 }); p.ball(.75, 1.38, -.8, .2, '#ffffff', { seg: 8 }); },
    hen: p => { for (const s of [-1, 1]) p.cyl(s * .2, 0, 0, .06, .5, '#ff9a2e', { seg: 5 }); p.ball(0, .85, 0, .62, '#ffffff', { sz: 1.2 }); p.ball(0, 1.6, .4, .38, '#ffffff'); p.cone(0, 1.55, .72, .13, .35, '#ff9a2e', { seg: 6, rx: PI / 2 }); eyes(p, 1.68, .72, .16, .07); for (let i = 0; i < 3; i++) p.ball(0, 2 - Math.abs(i - 1) * .06, .22 + i * .18, .13, '#e8323f', { seg: 6 }); p.ball(0, 1.34, .72, .1, '#e8323f', { seg: 6, sy: 1.4 }); for (const s of [-1, 1]) p.ball(s * .55, .9, -.05, .3, '#f0e6d6', { sz: 1.4, seg: 8 }); },
    goat: p => { pet(p, '#f2eee6', { leg: '#8d8376', muz: '#d9cdbd' }); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const a = i / 8 * 2; p.ball(s * (.2 + i * .035), 1.85 + Math.sin(a) * .45, .34 - (1 - Math.cos(a)) * .42, .15 - i * .013, '#b89468', { seg: 8 }); } p.ball(s * .6, 1.42, .35, .15, '#d9cdbd', { seg: 7, sy: .6, sx: 1.6 }); } p.cone(0, 1.12, .86, .17, .6, '#c9b9a4', { seg: 7, rx: PI }); },
    sheep: p => { for (const x of [-.32, .32]) for (const z of [-.4, .3]) p.cyl(x, 0, z, .13, .5, '#4a4358', { seg: 7 }); for (const [x, y, z, r] of [[0, .95, -.1, .68], [-.5, .9, -.1, .45], [.5, .9, -.1, .45], [0, 1.3, -.35, .5], [-.35, 1.3, 0, .4], [.35, 1.3, 0, .4], [0, .75, .35, .42]]) p.ball(x, y, z, r, '#ffffff', { seg: 9 }); p.ball(0, 1.35, .6, .38, '#4a4358', { seg: 11, sy: 1.1 }); p.ball(0, 1.72, .5, .3, '#ffffff', { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .42, 1.42, .5, .17, '#4a4358', { seg: 7, sy: .55 }); p.ball(s * .15, 1.42, .92, .1, '#ffffff', { seg: 7 }); p.ball(s * .15, 1.42, 1.01, .05, INK, { seg: 5 }); } },
    bee: p => { p.ball(0, 1, 0, .62, '#ffd23f', { sz: 1, seg: 14 }); for (const x of [-.22, .16]) p.ring(x, 1, 0, .6, .07, INK, { ry: PI / 2, seg: 18 }); p.cone(.66, 1, 0, .12, .35, INK, { seg: 6, rz: -PI / 2 }); p.ball(-.62, 1.12, .05, .42, '#ffd23f', { seg: 12 }); for (const s of [-1, 1]) { p.ball(-.68 + s * .16, 1.2, .44, .09, INK, { seg: 7 }); p.cyl(-.7 + s * .14, 1.45, 0, .03, .4, INK, { seg: 5, rz: -s * .3 }); p.ball(-.7 + s * .27, 1.86, 0, .08, INK, { seg: 6 }); p.ball(.05 + s * .28, 1.75, -.1, .32, '#d9f3ff', { seg: 9, sy: 1.5, sz: .3, rz: -s * .5 }); } },
    bug: p => { p.ball(0, .55, 0, .85, '#e8323f', { sy: .8 }); p.box(0, 1.16, .05, .06, .08, 1, INK); for (const [x, y, z] of [[.4, 1, .45], [-.4, 1, .45], [.6, .8, -.1], [-.6, .8, -.1], [.32, 1.08, -.2], [-.32, 1.08, -.2]]) p.ball(x, y, z, .15, INK, { seg: 7 }); p.ball(0, .65, .8, .4, INK); for (const s of [-1, 1]) { p.ball(s * .17, .78, 1.12, .11, '#ffffff', { seg: 7 }); p.ball(s * .17, .78, 1.21, .05, INK, { seg: 5 }); p.cyl(s * .15, .95, .9, .03, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .35, 1.42, .9, .08, INK, { seg: 5 }); } },
    bat: p => { p.ball(0, 1.05, 0, .42, '#7a5cc0', { sy: 1.2 }); p.ball(0, 1.6, .15, .4, '#8a6be0'); for (const s of [-1, 1]) { p.cone(s * .24, 1.85, .1, .15, .4, '#8a6be0', { seg: 5 }); for (let i = 0; i < 3; i++) p.cone(s * (.55 + i * .38), 1.55 - i * .1, -.05, .3, .85, '#5d43a0', { seg: 4, rx: PI, rz: s * .25 }); p.box(s * .85, 1.45, -.05, 1.1, .12, .1, '#5d43a0'); p.cone(s * .1, 1.42, .5, .04, .12, '#ffffff', { seg: 4, rx: PI }); } eyes(p, 1.66, .5, .16); },
    snail: p => { p.soft(0, 0, 0, 2.2, .35, .6, '#ffc58a', { b: .15 }); p.ball(-.95, .75, 0, .33, '#ffc58a', { seg: 9, sy: 1.6 }); for (const s of [-1, 1]) { p.cyl(-.95 + s * .15, 1.1, .05, .04, .5, '#ffc58a', { seg: 5, rz: -s * .3 }); p.ball(-.95 + s * .3, 1.62, .05, .12, INK, { seg: 7 }); } p.ball(.25, 1, 0, .78, '#e8604c', { seg: 14, sz: .55 }); for (const [r, k] of [[.55, .09], [.3, .08]]) p.ring(.25, 1, .38, r, k, '#ffe08a', { seg: 16 }); p.ball(.25, 1, .42, .1, '#ffe08a', { seg: 6 }); },
    log: p => { p.cyl(-1.1, .6, 0, .58, 2.2, '#9a673c', { rz: -PI / 2, seg: 14 }); p.cyl(-1.16, .6, 0, .52, .08, '#f0cd98', { rz: -PI / 2, seg: 14 }); p.cyl(1.08, .6, 0, .52, .08, '#f0cd98', { rz: -PI / 2, seg: 14 }); for (const [x, y] of [[-.5, .75], [.3, .5], [.6, .85]]) p.box(x, y, .52, .6, .06, .1, '#6f4526'); p.cyl(.35, 1.05, .1, .15, .5, '#9a673c', { seg: 8, rz: -.4 }); p.ball(.6, 1.6, .1, .25, '#6cc95a', { seg: 7, sy: .5 }); p.ring(1.17, .6, 0, .28, .03, '#a9764a', { ry: PI / 2, seg: 12 }); },
    tree: p => { p.cyl(0, 0, 0, .25, 1, '#8a5a34', { seg: 8 }); p.ball(0, 1.6, 0, .75, '#57b84a'); p.ball(-.5, 1.25, .1, .5, '#6cc95a', { seg: 9 }); p.ball(.5, 1.25, .1, .5, '#4aa84e', { seg: 9 }); for (const [x, y, z] of [[.3, 1.7, .68], [-.35, 1.45, .62], [.5, 1.2, .58]]) p.ball(x, y, z, .13, '#ff4d4d', { seg: 7 }); },
    moon: p => { for (let i = 0; i < 34; i++) { const u = i / 33, a = PI * (.42 + 1.16 * u); p.ball(Math.cos(a) * .72 + .3, 1.05 + Math.sin(a) * .86, 0, .05 + .33 * Math.sin(u * PI), '#ffdf5e', { seg: 12, sz: .8 }); } p.ball(-.36, 1.22, .3, .08, INK, { seg: 8 }); p.box(-.3, .88, .28, .22, .06, .05, '#a8434f', { rz: -.4 }); p.ball(-.52, 1, .22, .09, '#ffb09c', { seg: 7, sz: .5 }); for (const [x, y, k] of [[.55, 1.25, .2], [.95, 1.75, .13], [.95, .7, .13]]) p.ball(x, y, 0, k * .8, '#fff3b0', { seg: 8 }); },
    spoon: p => { p.cyl(0, .02, 0, .1, 1.3, '#aeb9ca', { seg: 9, r2: .08 }); p.ball(0, 1.6, 0, .48, '#c6d0de', { seg: 14, sy: 1.25, sz: .3 }); p.ball(0, 1.62, .1, .34, '#eef3f9', { seg: 12, sy: 1.25, sz: .2 }); p.ball(0, .06, 0, .16, '#aeb9ca', { seg: 8 }); },
    boot: p => p.at(0, 0, 0, PI / 2 - .35, p => { p.soft(0, .02, .2, .95, .2, 1.7, '#ffffff', { b: .08 }); p.ball(0, .52, .5, .5, '#ff5d5d', { seg: 12, sy: .85, sz: 1.15 }); p.cyl(0, .22, -.2, .47, 1.3, '#ff5d5d', { r2: .52, seg: 14 }); p.cyl(0, 1.38, -.2, .58, .24, '#ffd23f', { seg: 14 }); p.cyl(0, 1.61, -.2, .44, .03, INK, { seg: 12 }); }, 1.05),
    rain: p => { for (const [x, y, r] of [[0, 1.6, .5], [-.5, 1.45, .4], [.5, 1.45, .4]]) p.ball(x, y, 0, r, '#dfe8f5', { seg: 10, sz: .7 }); for (const [x, y] of [[-.55, .7], [-.1, .45], [.35, .75], [.6, .3], [-.4, .1], [.12, .95]]) { p.ball(x, y, 0, .12, '#3aa6f0', { seg: 7 }); p.cone(x, y + .06, 0, .1, .26, '#3aa6f0', { seg: 7 }); } },
    train: p => { p.box(0, .35, 0, 2.3, .16, .9, INK); p.cyl(-1.05, .95, 0, .45, 1.35, '#2f8fe8', { rz: -PI / 2, seg: 14 }); p.cyl(-1.12, .95, 0, .38, .1, '#ffd23f', { rz: -PI / 2, seg: 14 }); p.box(.72, .5, 0, .85, 1.25, .95, '#ff5d5d'); p.box(.72, 1.72, 0, 1.05, .13, 1.1, '#ffd23f'); p.box(.72, 1.12, .49, .45, .42, .05, '#c9f0ff'); p.cyl(-.65, 1.35, 0, .13, .4, INK, { seg: 9 }); p.cyl(-.65, 1.7, 0, .16, .14, '#ff5d5d', { r2: .25, seg: 9 }); p.ball(-.55, 2.05, 0, .2, '#ffffff', { seg: 7 }); p.ball(-.25, 2.25, 0, .15, '#ffffff', { seg: 7 }); wheels(p, [-.75, 0, .75], .45, .3); },
    bus: p => { p.soft(0, .3, 0, 2.3, 1.35, 1, '#ffc52e', { b: .18 }); for (let i = 0; i < 4; i++) p.box(-.8 + i * .53, .95, .49, .42, .45, .06, '#bfeaff'); p.box(0, .62, .5, 2.2, .1, .05, '#e8604c'); wheels(p, [-.65, .65], .42); },
    boat: p => { hull(p, '#e8604c', 1.3); p.cyl(0, 1, 0, .06, 1.5, '#8a5a34', { seg: 6 }); p.roof(.42, 1.25, 0, .75, 1.15, .06, '#ffffff'); p.roof(-.38, 1.25, 0, .6, .85, .06, '#ffe08a'); p.box(.13, 2.42, 0, .3, .16, .04, '#5ecb6b'); },
    ship: p => { hull(p, '#2f5fae', 1.9); p.box(0, 1.1, 0, 1.6, .45, .8, '#ffffff'); p.box(.1, 1.55, 0, 1, .35, .65, '#ffffff'); for (let i = 0; i < 4; i++) p.ball(-.55 + i * .37, 1.33, .4, .1, '#4db8f0', { seg: 8, sz: .4 }); for (const x of [-.15, .35]) { p.cyl(x, 1.85, 0, .16, .5, '#ff5d5d', { seg: 10 }); p.cyl(x, 2.2, 0, .17, .16, INK, { seg: 10 }); } for (let i = 0; i < 3; i++) p.ball(-.7 + i * .7, .8, .56, .12, '#ffe08a', { seg: 8, sz: .4 }); },
    coat: p => { const c = '#ff8f3f', d = '#c9601f'; p.cyl(0, .1, 0, .72, 1.35, c, { r2: .5, seg: 16 }); p.ball(0, 1.45, 0, .5, c, { sy: .4, seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .42, 1.45, 0, .2, 1.05, c, { seg: 10, rz: -s * 2.35, r2: .25 }); p.ball(s * .42, 1.45, 0, .22, c, { seg: 9 }); p.cyl(s * 1.1, .77, 0, .27, .16, '#ffffff', { seg: 10, rz: -s * 2.35 }); p.box(s * .36, .38, .62, .3, .28, .08, d, { ry: s * .5 }); p.box(s * .17, 1.28, .46, .16, .34, .1, '#ffffff', { rz: s * .5 }); } p.box(0, .12, .68, .06, 1.15, .06, d, { rx: -.16 }); for (let i = 0; i < 3; i++) p.ball(.13, .42 + i * .32, .7 - i * .06, .08, '#ffffff', { seg: 7 }); p.cyl(0, 1.55, 0, .3, .16, '#ffffff', { seg: 12 }); p.cyl(0, 1.7, 0, .22, .03, d, { seg: 12 }); },
    soap: p => { p.soft(0, .1, 0, 1.7, .7, 1, '#ff9cc4', { b: .28 }); p.soft(0, .72, 0, 1.1, .14, .55, '#ffc6dd', { b: .06 }); for (const [x, y, r] of [[-.6, 1.15, .3], [.05, 1.4, .38], [.6, 1.1, .24], [.55, 1.7, .17], [-.4, 1.75, .15]]) { p.ball(x, y, .1, r, '#d3f1ff', { seg: 11 }); p.ball(x - r * .35, y + r * .35, .1 + r * .8, r * .2, '#ffffff', { seg: 5, flat: 1 }); } },
    hat: p => { p.cyl(0, .3, 0, 1.1, .1, '#ffe08a', { seg: 20 }); p.ball(0, .4, 0, .65, '#ffd766', { sy: .95 }); p.cyl(0, .4, 0, .68, .2, '#ff6f9f', { seg: 18 }); p.ball(.45, .55, .5, .17, '#ff6f9f', { seg: 7 }); p.ball(.45, .55, .62, .08, '#ffffff', { seg: 6 }); },
    cap: p => { p.ball(0, .5, -.1, .75, '#3f8fff', { sy: .9 }); p.cyl(0, .42, .55, .68, .1, '#2f6fd8', { seg: 16 }); p.ball(0, 1.2, -.1, .1, '#ffffff', { seg: 6 }); p.ball(0, .85, .55, .17, '#ffd23f', { seg: 7, sz: .4 }); },
    cup: p => { p.cyl(0, .1, 0, .62, 1.1, '#4db8f0', { r2: .75 }); p.cyl(0, 1.16, 0, .64, .06, '#7a4a2b', { flat: 1 }); p.ring(.85, .7, 0, .34, .1, '#4db8f0', { seg: 12 }); },
    bed: p => { p.box(0, .3, 0, 2.2, .3, 1.2, '#a8683c'); p.soft(0, .55, 0, 2.1, .35, 1.15, '#ffffff', { b: .12 }); p.soft(.35, .62, 0, 1.4, .36, 1.2, '#6cb8ff', { b: .12 }); p.soft(-.75, .85, 0, .5, .25, .8, '#ffe08a', { b: .1 }); p.box(-1.1, 0, 0, .15, 1.4, 1.25, '#8a5a34'); p.box(1.1, 0, 0, .15, .9, 1.25, '#8a5a34'); },
    box: p => { p.box(0, .05, 0, 1.4, 1.2, 1.2, '#d9a066'); p.box(0, .06, 0, .28, 1.21, 1.22, '#f5dcae'); for (const s of [-1, 1]) p.box(s * .85, 1.2, 0, .7, .08, 1.2, '#c98a4b', { rz: s * .5 }); },
    map: p => { for (let i = 0; i < 3; i++) p.box(-.72 + i * .72, .2, 0, .74, 1.4, .06, ['#ffe9b8', '#fff6dc', '#ffe9b8'][i], { ry: (i - 1) * .3 || .1 }); p.ball(-.7, 1.1, .1, .28, '#7ed957', { sz: .2 }); p.ball(.1, .6, .06, .3, '#5fc9f3', { sz: .2 }); for (let i = 0; i < 4; i++) p.ball(-.4 + i * .28, .85 + (i % 2) * .12, .1, .05, '#e8323f', { seg: 5 }); for (const r of [.8, -.8]) p.box(.72, 1.05, .1, .3, .08, .04, '#e8323f', { rz: r }); },
    pen: p => { p.cyl(-.45, .3, 0, .17, 1.5, '#3f6fd8', { seg: 10, rz: -.5 }); p.cone(-.45, .32, 0, .17, .35, '#e8edf5', { seg: 10, rz: PI - .5 }); p.cyl(.27, 1.6, 0, .18, .35, INK, { seg: 10, rz: -.5 }); p.box(.05, .95, .18, .08, .7, .07, '#ffd23f', { rz: -.5 }); },
    bag: p => { p.soft(0, .1, 0, 1.5, 1.1, .7, '#c2558f', { b: .2 }); p.ring(0, 1.2, 0, .42, .07, '#8f3767', { seg: 14 }); p.box(0, .75, .36, 1.4, .1, .05, '#8f3767'); p.ball(0, .75, .4, .12, '#ffd23f', { seg: 7 }); },
    key: p => { p.ring(0, 1.45, 0, .38, .13, '#ffc933', { seg: 16 }); p.cyl(0, .1, 0, .12, 1.05, '#ffc933', { seg: 9 }); for (const y of [.14, .46]) p.box(.25, y, 0, .4, .18, .18, '#ffc933'); },
    sock: p => { p.cyl(-.2, .55, 0, .36, 1.1, '#6cb8ff', { seg: 12 }); p.ball(-.2, .5, 0, .4, '#6cb8ff', { seg: 10 }); p.ball(.3, .36, 0, .36, '#6cb8ff', { seg: 10, sz: 1 }); p.ball(.6, .34, 0, .33, '#ff7aa2', { seg: 10 }); for (const y of [.85, 1.2]) p.cyl(-.2, y, 0, .375, .14, '#ffffff', { seg: 12 }); p.cyl(-.2, 1.5, 0, .42, .25, '#ff7aa2', { seg: 12 }); },
    lock: p => { p.ring(0, 1.1, 0, .42, .12, '#aeb9ca', { seg: 16 }); p.soft(0, .05, 0, 1.35, 1.1, .6, '#ffc933', { b: .14 }); p.ball(0, .7, .3, .16, INK, { seg: 9, sz: .4 }); p.box(0, .35, .31, .12, .32, .05, INK); },
    bell: p => { p.cyl(0, .35, 0, .8, .2, '#e0a81f', { seg: 18 }); p.cyl(0, .5, 0, .72, .85, '#ffcf3f', { seg: 18, r2: .42 }); p.ball(0, 1.32, 0, .43, '#ffcf3f', { seg: 14 }); p.ring(0, 1.82, 0, .16, .06, '#e0a81f', { seg: 10 }); p.ball(0, .28, 0, .2, '#a8683c', { seg: 9 }); },
    ball: p => { p.ball(0, .85, 0, .82, '#ffffff', { seg: 18 }); for (const [x, y] of [[0, 0], [-.6, .35], [.6, .35], [-.4, -.6], [.4, -.6], [0, .72]]) { const z = Math.sqrt(Math.max(.05, .68 - x * x - y * y)); p.ball(x, .85 + y, z * .97, .2, INK, { seg: 6 }); } },
    mat: p => { p.box(0, .25, 0, 2.2, .1, 1.5, '#ff8a5c', { rx: .55 }); p.box(0, .31, .02, 1.7, .1, 1.05, '#ffe08a', { rx: .55 }); p.box(0, .38, .04, .7, .1, .45, '#5cc8ff', { rx: .55 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) p.box(s * 1.2, .72 - i * .19, -.55 + i * .3, .24, .06, .1, '#ffffff'); },
    hut: p => { p.cyl(0, 0, 0, .78, .95, '#e6b06b', { seg: 14 }); p.cone(0, .88, 0, 1.2, 1.1, '#ffd45e', { seg: 14 }); p.cone(0, 1.45, 0, .55, .62, '#e0ab35', { seg: 14 }); p.box(0, 0, .74, .5, .72, .12, '#6f4526'); },
    shop: p => { p.box(0, 0, 0, 2, 1.35, 1, '#ffe7c2'); p.box(-.35, .4, .51, .95, .55, .05, '#8fd9ff'); p.box(.6, 0, .51, .5, .95, .06, '#8a5a3b'); for (let i = 0; i < 6; i++) p.box(-.92 + i * .37, 1.12, .75, .37, .1, .65, i % 2 ? '#ffffff' : '#ff5a8a', { rx: .35 }); p.box(0, 1.35, 0, 2.15, .35, 1.1, '#ff5a8a'); for (const x of [-.6, -.3, 0]) p.ball(x, .48, .58, .12, x ? '#ff5a4e' : '#7ed957', { seg: 7 }); },
  };

  // ---------- bạn chữ: thân tròn, mắt to trên đầu, chữ ở bụng. tay: -1 trái, 1 phải đang đưa ra bắt
  const COL = { e: '#8fe07a', o: '#ffb35c', a: '#ff9cc0', i: '#7fc8ff', u: '#c9a8ff' };
  const chu = (p, ch, tay = 0) => {
    const c = COL[ch] || '#fff0cf'; for (const s of [-1, 1]) { p.cyl(s * .3, 0, 0, .11, .35, INK, { seg: 6 }); p.ball(s * .3, .1, .14, .2, '#ff6f6f', { seg: 7, sy: .55, sz: 1.4 }); p.ball(s * .27, 2.06, .1, .27, '#ffffff', { seg: 10 }); p.ball(s * .25, 2.08, .33, .12, INK, { seg: 7 }); if (s === tay) p.cyl(s * .62, 1.15, .1, .09, .5, INK, { seg: 6, rz: -s * PI / 2 }); else { p.cyl(s * .68, 1.05, 0, .09, .5, INK, { seg: 6, rz: -s * .6 }); p.ball(s * .98, 1.52, 0, .15, c, { seg: 7 }); } }
    p.soft(0, .28, 0, 1.5, 1.7, .9, c, { b: .38 }); p.sign(0, .3, .47, ch, { w: 1.5, h: 1.6, bg: 'none', fg: INK, board: false });
  };
  const doi = (p, t) => { p.at(-.98, 0, 0, 0, q => chu(q, t[0], 1)); p.at(.98, 0, 0, 0, q => chu(q, t[1], -1)); p.ball(0, 1.15, .14, .22, '#ffd23f', { seg: 8 }); };
  // ---------- bốn nhạc cụ hai người cùng khiêng, nằm ngang quanh gốc
  const NC = [
    p => { p.cyl(-1.1, .5, 0, .12, 1.6, '#ffcf3f', { seg: 9, rz: -PI / 2 }); p.cyl(.45, .5, 0, .14, .75, '#ffcf3f', { seg: 16, r2: .62, rz: -PI / 2 }); p.cyl(1.15, .5, 0, .55, .06, '#a8701c', { seg: 16, rz: -PI / 2 }); p.ring(-.2, .32, 0, .3, .09, '#e0a81f', { seg: 14 }); for (let i = 0; i < 3; i++) { p.cyl(-.5 + i * .25, .5, 0, .09, .4, '#fff3b0', { seg: 7 }); p.ball(-.5 + i * .25, .95, 0, .11, '#ff5d5d', { seg: 7 }); } },
    p => { p.cyl(0, .05, 0, .85, .85, '#ff5d5d', { seg: 18 }); for (const y of [0, .8]) p.cyl(0, y, 0, .92, .15, '#ffcf3f', { seg: 18 }); p.cyl(0, .93, 0, .8, .06, '#fff6e2', { seg: 18, flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * .75, 1.05, .1, .05, .9, '#a8683c', { seg: 6, rz: s * 1.1 }); p.ball(s * .7, 1.08, .1, .13, '#ffffff', { seg: 7 }); } for (let i = 0; i < 8; i++) p.ball(Math.sin(i * PI / 4) * .88, .48, Math.cos(i * PI / 4) * .88, .12, '#ffffff', { seg: 6 }); },
    p => { for (const [x, r] of [[-.7, .62], [.05, .48]]) p.cyl(x, .55, -.14, r, .28, '#ff8a3f', { rx: PI / 2, seg: 18 }); p.cyl(-.35, .55, .15, .22, .04, '#5b2333', { rx: PI / 2, seg: 14 }); p.box(.95, .46, .06, 1.5, .18, .14, '#7a3f22'); p.box(1.75, .4, .06, .4, .32, .14, '#ff5d5d'); for (const y of [.5, .56, .62]) p.box(.3, y, .17, 2.4, .02, .02, '#ffffff'); p.box(-1, .35, .17, .1, .4, .06, '#7a3f22'); },
    p => { p.cyl(-.9, .5, 0, .16, .5, '#fff3d6', { seg: 9, rz: -PI / 2 }); for (let i = 0; i < 6; i++) p.ball(-.45 + i * .27, .5 + i * .035, 0, .24 + i * .1, i % 2 ? '#ffd9e6' : '#ff9cc4', { seg: 12, sx: .6 }); p.cyl(1.05, .72, .1, .42, .4, '#ffc4da', { seg: 14, r2: .66, rz: -1.2 }); p.cyl(1.3, .82, .1, .48, .1, '#c94f75', { seg: 14, rz: -1.2 }); },
  ];
  // ---------- mây sinh đôi: k = 0 mũ xanh, 1 nơ hồng, null mây thường; ngu: đang ngủ
  const may = (p, k, ngu) => {
    const c = k === 1 ? '#ffe3ef' : k === 0 ? '#dff0ff' : ngu ? '#d9d4f2' : '#ffffff'; for (const [x, y, z, r] of [[0, .95, 0, .95], [-.95, .75, 0, .72], [.95, .75, 0, .72], [-.5, 1.4, -.1, .62], [.55, 1.35, -.1, .66], [0, .5, .1, .7]]) p.ball(x, y, z, r, c, { seg: 12, sz: .75, top: '#ffffff' });
    for (const s of [-1, 1]) { if (ngu) p.box(s * .36, 1, .74, .34, .07, .06, INK, { rz: s * .15 }); else { p.ball(s * .33, 1.08, .7, .14, INK, { seg: 8 }); p.ball(s * .33 + .05, 1.14, .81, .05, '#ffffff', { seg: 5, flat: 1 }); } p.ball(s * .66, .8, .6, .15, '#ff9dbd', { seg: 7, sz: .5 }); }
    p.ball(0, .72, .76, ngu ? .1 : .19, '#a8335c', { seg: 9, sy: ngu ? 1 : .75, sz: .5 }); if (ngu) { p.sign(1.05, 1.75, .4, 'z', { w: .8, h: .8, bg: 'none', fg: '#6a5fb0', board: false }); p.sign(1.6, 2.3, .4, 'z', { w: .6, h: .6, bg: 'none', fg: '#6a5fb0', board: false }); }
    if (k === 1) { for (const s of [-1, 1]) p.cone(s * .42, 1.98, .15, .3, .45, '#ff5a8a', { seg: 8, rz: s * PI / 2 }); p.ball(0, 1.98, .18, .17, '#ffd23f', { seg: 8 }); } if (k === 0) { p.ball(0, 1.82, 0, .58, '#3f8cff', { seg: 12, sy: .7 }); p.cyl(0, 1.8, .42, .48, .08, '#2f6fd8', { seg: 14 }); }
  };
  const BOW = ['#ff5a6e', '#ffb02e', '#ffe14d', '#6fdc7a', '#5cb8ff'], bow = (d, h, w) => p => BOW.forEach((c, k) => { const n = 14, at = i => { const a = PI * i / n; return [Math.cos(a) * (d / 2 - k * w * .35), Math.sin(a) * (h - k * w)]; }; for (let i = 0; i < n; i++) { const [x, y] = at(i), [X, Y] = at(i + 1), r = Math.atan2(Y - y, X - x); p.box((x + X) / 2 + Math.sin(r) * w / 2, (y + Y) / 2 - Math.cos(r) * w / 2, 0, hyp(X - x, Y - y) + .08, w, .22, c, { rz: r, flat: 1 }); } });
  const giot = p => { p.ball(0, .75, 0, .72, '#3aa6f0', { seg: 16 }); p.cone(0, .98, 0, .66, 1.1, '#3aa6f0', { seg: 16 }); p.ball(-.28, .95, .56, .13, '#ffffff', { seg: 7, sy: 1.6 }); eyes(p, .8, .68, .2, .09); p.ball(0, .56, .68, .09, '#a8335c', { seg: 7 }); };
  const buc = p => { p.cyl(0, 0, 0, 1.7, .9, '#ff5d5d', { seg: 22 }); for (const y of [0, .82]) p.cyl(0, y, 0, 1.8, .18, '#ffcf3f', { seg: 22 }); p.cyl(0, .98, 0, 1.62, .06, '#fff6e2', { seg: 22, flat: 1 }); };
  const vong = p => { p.ring(0, .08, 0, 1.05, .1, '#ffcf3f', { rx: PI / 2, seg: 22 }); p.disc(0, 0, 1, '#fff3b0', .07); };

  async function steps(m, lv) {
    const P = C.player, A = C.blocks.music, B = C.blocks.post, L1 = lv === 1, co = C.who('nmusic'), ax = A.x, az = A.z + 8, bx = B.x, bz = B.z + 8, used = new Set();
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    const fresh = l => { const f = l.filter(x => [].concat(x).every(w => !used.has(w))), r = one(f.length ? f : l); [].concat(r).forEach(w => used.add(w)); return r; };
    const pad = o => C.W.pads.find(s => s.o === o), nhun = async o => { const s = pad(o); if (s) await m.tween(420, u => { s.pad.g.position.y = .14 + Math.sin(u * PI) * .7; }); };
    m.clean(() => { co.y = 0; co.x = co.home.x; co.z = co.home.z; co.yaw = co.home.yaw; });

    const xe = one(XE); xe.slice(0, 3).forEach(w => used.add(w));

    // ---- đoàn diễu hành: nối đuôi Bum khi đi, đứng thành hàng hai bên khi nghỉ
    const doan = [], vet = []; let kieu = 'nghi', tam = { x: ax, z: az }, fx = 0, luc = 0, no = 0;
    const CHO = [[-9.8, -6.4], [10.4, -7.2], [12.3, -2.2], [5.6, -8.8], [-5.4, -8.8]], TUNE = [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0, -1], HZ = [261.6, 293.7, 329.6, 349.2, 392, 440];
    const them = async (build, s = 1, x = P.x, z = P.z - 2) => { const g = m.prop(build, x, 0, z, { s }); doan.push(g); await m.tween(350, u => g.g.scale.setScalar(s * (.1 + .9 * u))); };
    const buoc = t => {
      const dt = Math.min(.1, t - (luc || t)); luc = t; const e = vet[vet.length - 1]; if (!e || hyp(e.x - P.x, e.z - P.z) > .3) { vet.push({ x: P.x, z: P.z }); if (vet.length > 160) vet.shift(); }
      doan.forEach((d, i) => {
        let q; if (kieu === 'theo') { let r = 4.4 + i * 3.1, j = vet.length - 1; while (j > 0 && r > 0) { r -= hyp(vet[j].x - vet[j - 1].x, vet[j].z - vet[j - 1].z); j--; } q = vet[j]; } else if (kieu === 'hoi') q = { x: tam.x + fx + (i - (doan.length - 1) / 2) * (doan.length > 4 ? 3.4 : 3.9), z: tam.z - .6 }; else q = { x: tam.x + CHO[i % 5][0], z: tam.z + CHO[i % 5][1] };
        const g = d.g, dx = q.x - g.position.x, dz = q.z - g.position.z, l = hyp(dx, dz), k = 1 - Math.exp(-dt * 6), di = l > .25; g.position.x += dx * k; g.position.z += dz * k; d.x = g.position.x; d.z = g.position.z;
        const y = di && kieu === 'theo' ? Math.atan2(dx, dz) : 0; g.rotation.y += (Math.atan2(Math.sin(y - g.rotation.y), Math.cos(y - g.rotation.y))) * k; g.position.y = .14 + (kieu !== 'nghi' ? Math.abs(Math.sin(t * 7 + i)) * .35 : Math.abs(Math.sin(t * 2.6 + i)) * .06);
      });
      if (kieu !== 'nghi' && !C.auto && t - no > .36 && (P.v > 1 || kieu === 'hoi') && G.BK && G.BK.note) { no = t; const n = TUNE[(buoc.i = (buoc.i || 0) + 1) % 16]; if (n >= 0) G.BK.note(HZ[n], .3, 'triangle', .1); }
    }; C.W.ticks.add(buoc); m.clean(() => C.W.ticks.delete(buoc));

    // ===== HỒI 1 (haichu)
    const ts = L1 ? mix(['ee', 'oo']) : lv === 2 ? [...mix(['ai', 'oa']), one(['ee', 'oo'])] : mix(TEAMS);
    // hai chữ chạy tới bắt tay khi bé lại gần
    if (lv < 3) {
      const cap = ts.slice(0, 2).map((t, i) => { const x = ax + (i ? 5 : -5), z = az - 2.6; return { t, x, z, a: m.prop(p => chu(p, t[0]), x - 2.6, 0, z), b: m.prop(p => chu(p, t[1]), x + 2.6, 0, z) }; });
      for (const [i, c] of cap.entries()) {
        await m.go({ x: c.x, z: c.z + 3.2 }, { r: 2.4, icon: '🤝', ...(i ? {} : { say: T.toi }) }); hold(); m.shot({ x: c.x, z: c.z + 1, y: 1.6, yaw: 0, dist: 10.5, pitch: .3 });
        await Promise.all([c.a.move(c.x - .98, 0, c.z, 700, 1.2), c.b.move(c.x + .98, 0, c.z, 700, 1.2)]); G.sfx('star'); c.a.remove(); c.b.remove(); const d = m.prop(p => doi(p, c.t), c.x, 0, c.z); bg(m.tween(700, u => { d.g.position.y = .14 + Math.abs(Math.sin(u * PI * 2)) * .7; })); await m.say(i ? S(c.t) : [H.team, S(c.t)]); c.d = d; free();
      }
      cap.forEach(c => c.d.remove());
    }
    // 1. mang nhạc cụ (mức 3: đồ vật) tới đúng cặp chữ
    {
      const gan = [], tick = () => gan.forEach(o => { o.g.g.position.x = o.s.x; o.g.g.position.z = o.s.z - 1.1; }); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const bins = ts.map(t => ({ id: t, build: p => p.at(0, 0, -1.1, 0, q => doi(q, t), 1.05) })), nc = mix([0, 1, 2, 3]); let list;
      if (lv < 3) list = mix([...ts, one(ts)]).map((t, i) => ({ bin: t, f: NC[nc[i % 4]] })); else list = some(TEAMS.flatMap(t => some(ofT(t).filter(w => !used.has(w)), 2)), 4).map(w => ({ bin: D[w].t, w, f: O[w] }));
      list.forEach(it => { it.build = p => p.at(0, 0, 0, 0, it.f, 1.15); if (it.w) used.add(it.w); }); const giu = {};
      await m.sort({ key: (lv < 3 ? 'nhac-' : 'nha-') + [...ts].sort().join('-'), label: (lv < 3 ? 'Nghe âm, tìm cặp chữ ' : 'Nghe từ, tìm cặp chữ ') + ts.join(', '), bins, items: list, ask: lv < 3 ? T.nhac : T.vat, show: it => m.say(it.w ? EN(it.w) : S(it.bin), it.w ? '👂' : '🎺'),
        explain: (it, b) => [H.these, S(b.id), it.w ? H.inside : H.but, S(it.bin)],
        placed: async it => { const s = m._last, n = gan.filter(o => o.s === s).length, g = m.prop(it.build, s.x, 2.5 + n * 1.35, s.z - 1.1, { shadow: false }); gan.push({ s, g }); giu[it.bin] = giu[it.bin] || it.f; G.sfx('pop'); await m.tween(500, u => { g.g.position.y = 2.64 + n * 1.35 + Math.abs(Math.sin(u * PI * 2)) * .8; }); } });
      C.W.ticks.delete(tick); gan.forEach(o => o.g.remove());
      for (const t of ts) bg(them(p => { doi(p, t); p.at(0, 2.45, 0, 0, giu[t] || NC[0], 1.1); }, .92, ax + CHO[doan.length % 5][0], az - 9.5));
    }

    // 2. mời chữ vào từ. start: chữ đứng sẵn (sửa từ sai, hoặc thêm bạn cho từ ngắn). Chữ nào cũng tự nhảy vào ô khi bé lại gần
    const ghep = async (w, extra, start, from) => {
      used.add(w); const o = D[w], pre = [...o.pre], post = [...o.post], total = pre.length * 1.9 + 5.4 + post.length * 1.9, x0 = -total / 2, zR = -2.9, slotX = [0, 1].map(i => x0 + pre.length * 1.9 + 1.35 + i * 2.7), bag = [...o.t]; start = start || [null, null]; start.forEach(s => { const i = bag.indexOf(s); if (i >= 0) bag.splice(i, 1); });
      const kind = from ? 'them' : start[0] ? 'sua' : 'ghep', tmp = []; let L = [], hug = null, vat = null; const all = [...start.map((l, i) => l && { l, at0: i }).filter(Boolean), ...mix([...bag, ...extra]).map(l => ({ l, at0: null }))];
      const at = i => L.find(c => c.slot === i), now = () => [0, 1].map(i => (at(i) ? at(i).l : '')).join('');
      const toi = async (c, x, z, ms = 420) => { const g = c.s.pad.g, a = g.position.x, b = g.position.z; c.s.to(m._gx + x, m._gz + z); await m.tween(ms, u => { g.position.set(a + (c.s.x - a) * u, .14 + Math.sin(u * PI) * 1.5, b + (c.s.z - b) * u); }); };
      const put = (c, i, ms) => { c.slot = i; return i == null ? toi(c, c.hx, c.hz, ms) : toi(c, slotX[i], zR + .9, ms); };
      const om = () => { hug.g.visible = !!LONG[now()]; }, home = ms => { const p = L.map(c => (c.slot === c.at0 ? null : put(c, c.at0, ms))); om(); return Promise.all(p); };
      await m.make({ key: `${kind}-${w}`, label: kind === 'them' ? `Thêm một chữ: ${from} thành ${w}` : kind === 'sua' ? `Sửa ${o.pre + start.join('') + o.post} thành ${w}` : `Ghép ${o.t} vào từ ${w}`, okAt: [10, 4.6],
        build: api => {
          m._gx = api.at.x; m._gz = api.at.z; tmp.push(api.prop(buc, 0, 0, -7)); vat = api.prop(p => O[w](p), 0, 1.02, -7, { s: 1.5, shadow: false }); tmp.push(vat);
          pre.forEach((l, i) => tmp.push(api.prop(p => chu(p, l), x0 + .95 + i * 1.9, 0, zR))); post.forEach((l, i) => tmp.push(api.prop(p => chu(p, l), x0 + pre.length * 1.9 + 5.4 + .95 + i * 1.9, 0, zR)));
          slotX.forEach(x => tmp.push(api.prop(vong, x, 0, zR + .2, { shadow: false }))); hug = api.prop(p => { p.ring(0, 1.2, -.35, 1.9, .16, '#ffe14d', { seg: 28 }); p.ball(0, 1.2, .55, .24, '#ffd23f', { seg: 8 }); for (const s of [-1, 1]) p.cyl(s * .1, 1.2, .5, .1, .6, INK, { seg: 6, rz: -s * PI / 2 }); }, (slotX[0] + slotX[1]) / 2, 0, zR, { shadow: false }); hug.g.visible = false; tmp.push(hug);
          all.forEach((c, i) => { c.hx = (i - (all.length - 1) / 2) * (all.length > 4 ? 3.5 : 4); c.hz = 1.5; c.slot = c.at0; const sx = c.slot == null ? c.hx : slotX[c.slot], sz = c.slot == null ? c.hz : zR + .9; c.s = api.pad(sx, sz, '', async () => { if (c.slot != null) { await put(c, null); om(); return; } const f = [0, 1].find(k => !at(k)); if (f == null) { c.s.shake(); return; } await put(c, f); om(); if (LONG[now()]) { G.sfx('star'); await m.say(S(now()), '🎵'); } }, { pad: false, r: 1.35, build: p => p.at(0, 0, -.9, 0, q => chu(q, c.l)) }); L.push(c); }); om();
        },
        check: () => now() === o.t || { now: now() }, reset: () => { bg(home(300)); },
        wrong: () => { if (kind === 'sua') return; bg((async () => { await home(60); const x = L.find(c => c.l === extra[0]), y = L.find(c => c.l === o.t[0] && c !== x); if (y.slot == null) await put(y, 0, 60); await put(x, 1, 60); om(); })()); },
        solve: async fast => { for (const c of L) if (c.slot != null) await put(c, null, fast ? 60 : 400); for (const i of [0, 1]) { await put(L.find(c => c.l === o.t[i] && c.slot == null), i, fast ? 60 : 600); if (!fast) G.sfx('pop'); } om(); if (!fast) await m.say([S(o.t), EN(w)]); },
        ask: again => m.say(from ? [H.now, EN(from), H.add, EN(w)] : again && start[0] ? [H.out, H.word, EN(w)] : [start[0] ? H.fix : H.join, H.word, EN(w)]),
        explain: r => m.say(r.now.length < 2 ? [T.thieu, H.need, S(o.t)] : r.now === o.t[1] + o.t[0] ? [H.flip, H.first, NAME(o.t[0])] : LONG[r.now] ? [H.these, S(r.now), H.need, S(o.t)] : [H.not, H.need, S(o.t)]), brief: () => m.say([H.first, NAME(o.t[0]), H.second, NAME(o.t[1])]),
        after: async () => { m.shot({ x: m._gx, z: m._gz - 4, y: 2.2, yaw: 0, dist: 14, pitch: .34 }); bg(m.tween(1300, u => { vat.g.position.y = 1.16 + Math.abs(Math.sin(u * PI * 3)) * .9; vat.g.rotation.y = u * PI * 2; })); await m.say([...(from ? [EN(from)] : []), S(o.t), EN(w)]); } });
      tmp.forEach(t => t.remove());
    };
    const lac = (t, n) => some(STRAY[t], n), chon = t => fresh(ofT(t));
    if (L1) await ghep(chon(ts[1]), lac(ts[1], 1)); else if (lv === 2) await ghep(chon(ts[0]), lac(ts[0], 2));
    else {
      const w = fresh(Object.keys(D).filter(x => !FROM[x])), t = D[w].t, nguoc = t[0] !== t[1] && Math.random() < .5, sai = one(TEAMS.filter(x => x !== t)); await ghep(w, lac(t, 1), nguoc ? [t[1], t[0]] : [...sai]);
      const k = fresh(Object.keys(FROM)), kt = D[k].t, co1 = k === 'rain' ? 'a' : 'o'; await ghep(k, lac(kt, 2), [co1, null], FROM[k]);
    }
    const moi = [...used].reverse().find(w => D[w] && !xe.includes(w));

    // 3. mức 2: đọc băng rôn, chọn vật đi diễu hành
    if (lv === 2) {
      const pool = mix(TEAMS).map(t => one(ofT(t).filter(w => !used.has(w)))).filter(Boolean).slice(0, 3), w = pool[0]; pool.forEach(x => used.add(x));
      const bang = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 3.3, 0, 0, .13, 5.8, '#ffcf3f', { seg: 8 }); p.ball(s * 3.3, 5.95, 0, .3, '#ff5d5d', { seg: 8 }); } p.sign(0, 3.4, .1, w, { w: 6.2, h: 2.3, bg: '#fff6e2', fg: INK, frame: '#ff5d5d' }); }, ax, 0, az - 7.6);
      await m.choose({ key: 'doc-' + w, label: `Đọc từ ${w}, chọn hình`, options: pool.map(x => ({ x, ok: x === w, build: p => p.at(0, 0, -.9, 0, O[x], 1.35) })), ask: H.read, explain: o => [H.pic, EN(o.x), H.look, S(D[w].t)], brief: () => [H.inside, S(D[w].t)], after: () => m.say(EN(w)) });
      bang.remove(); await them(O[w], 1.25);
    } else await them(O[moi], 1.25);

    // ===== DIỄU HÀNH sang Bưu Điện
    vet.length = 0; for (let i = 0; i < 30; i++) vet.push({ x: P.x + (30 - i) * .5, z: P.z }); kieu = 'theo'; co.lead = true;
    await m.go({ x: bx, z: bz + 2 }, { say: T.di, icon: '🎺', r: 3 }); co.lead = false; kieu = 'nghi'; tam = { x: bx, z: bz };
    // hai đám mây tới xin đi cùng, rồi nghe nhầm
    hold(); C.san = tam; if (hyp(co.x - bx, co.z - bz) > 14) { co.x = bx - 6; co.z = bz + 4; } const cx = bx - 3.4, cz = bz - 1; bg(m.walk(bx + 1.4, bz + 1.6)); bg(m.npcTo('nmusic', cx, cz)); m.shot({ x: bx - .6, z: bz - 1, y: 3, yaw: 0, dist: 14.5, pitch: .24 }); await m.nap(700);
    const sd = [0, 1].map(k => m.prop(p => may(p, k), bx + (k ? 14 : -14), 9, bz - 5, { shadow: false, s: 1.15 })), noi = t => sd.forEach((c, i) => { c.g.rotation.z = Math.sin(t * 1.7 + i * 2) * .07; }); C.W.ticks.add(noi); m.clean(() => C.W.ticks.delete(noi));
    await Promise.all([sd[0].move(bx - 3.4, 5, bz - 4.4, 1300), sd[1].move(bx + 3, 5, bz - 4.4, 1300), m.say(T.may, '☁️')]);
    await m.say([T.xin, EN(xe[0])]); if (hyp(co.x - cx, co.z - cz) > .6) { co.to = null; co.x = cx; co.z = cz; }
    bg(sd[0].move(co.x, 5.6, co.z - .8, 500)); await m.nap(500); const mu = m.prop(O[xe[1]], co.x, 7, co.z, { s: 1.1, shadow: false }); await mu.move(co.x, 3.05, co.z, 480); G.sfx('pop');
    const doi1 = t => { mu.g.position.set(co.x, 3.2 + (co.y || 0), co.z); mu.g.rotation.y = co.yaw + Math.sin(t * 5) * .25; mu.g.rotation.z = Math.sin(t * 9) * .1; }; C.W.ticks.add(doi1); m.clean(() => C.W.ticks.delete(doi1)); bg(m.tween(500, u => { co.y = -Math.sin(u * PI) * .35; }));
    await m.say(T.oi); free(); bg(m.npcTo('nmusic', bx - 10.9, bz + 2)); bg(m.nap(1500).then(() => sd.forEach((c, i) => bg(c.move(bx + (i ? 5 : -5), 14, bz - 8, 900))))); await m.go({ x: bx, z: bz + 6.5 }, { say: T.nham, icon: '☁️', r: 2 }); sd.forEach((c, i) => bg(c.move(bx + (i ? 5 : -5), 14, bz - 8, 100)));

    // ===== HỒI 2 (sinhdoi)
    const doiChieu = (x, w, lead) => { const i = diff(x, w); return [M.you, EN(x), lead, EN(w), ...sound(w, x, i)]; };
    // giọt mưa giấu từ, đưa về đúng mây
    const mua = async ([a, b]) => {
      await m.sort({ at: 'post', key: `mua-${a}-${b}`, label: `Nghe và phân loại “${a}”, “${b}”`, skill: 'ph.gan', gap: 8, bins: [a, b].map((w, k) => ({ id: w, build: p => { p.at(0, 0, -.9, 0, O[w], 1.3); p.at(0, 3, -1.3, 0, q => may(q, k)); } })), items: mix([a, b, one([a, b])]).map(w => ({ bin: w, build: p => p.at(0, 0, 0, 0, giot, .9) })),
        ask: again => m.say(again ? M.sort : [M.sort, EN(a), EN(b)]), show: it => m.say([EN(it.bin), EN(it.bin)], '💧'), explain: (it, s) => doiChieu(s.id, it.bin, M.drop), brief: it => { const x = it.bin === a ? b : a; return sound(it.bin, x, diff(it.bin, x)); }, placed: it => { G.sfx('pop'); return nhun(m._last.o); } });
    };
    // mây ngủ: lại gần thì mây dậy nói một từ; hai mây sau cùng được nối bằng cầu vồng
    const noiMay = async (list, van) => {
      const ws = mix(list), good = van ? list.slice(0, 2) : [list[0], list[0]], n = ws.length, POS = n === 3 ? [[-6, -2], [0, -4.4], [6, -2]] : [[-7.6, -1.6], [-2.8, -4.4], [2.8, -4.4], [7.6, -1.6]]; let ms = [], sel = [], arc = null, g0;
      const ve = () => { ms.forEach((c, i) => { const on = van || sel.includes(i); c.thuc.g.visible = on; if (c.ngu) c.ngu.g.visible = !on; }); if (arc) { arc.remove(); arc = null; } if (sel.length === 2) { const [a, b] = sel.map(i => POS[i]), d = hyp(a[0] - b[0], a[1] - b[1]); arc = m.prop(bow(d, 2.4, .2), g0.at.x + (a[0] + b[0]) / 2, van ? 4.2 : 3.4, g0.at.z + (a[1] + b[1]) / 2 - 1.6, { ry: -Math.atan2(b[1] - a[1], b[0] - a[0]), shadow: false }); } };
      const them1 = i => { sel = [...sel.filter(x => x !== i), i].slice(-2); ve(); }, dung = () => good.map((w, k) => ws.indexOf(w, k && good[0] === w ? ws.indexOf(w) + 1 : 0)), ok = () => sel.length === 2 && (van ? good.every(w => sel.some(i => ws[i] === w)) : ws[sel[0]] === ws[sel[1]]);
      await m.make({ at: 'post', key: `${van ? 'van' : 'doi'}-${[...list].sort().join('-')}`, label: van ? `Tìm hai từ vần nhau: “${good.join('”, “')}”` : `Tìm hai mây cùng nói “${good[0]}”`, skill: 'ph.gan', okAt: [9.6, 4.6],
        build: api => { g0 = api; ws.forEach((w, i) => { const [x, z] = POS[i], c = {}; c.thuc = api.prop(p => { may(p, null); if (van) p.at(0, 1.75, 0, 0, O[w], .95); }, x, .9, z - 1.5, { s: 1.1 }); if (!van) c.ngu = api.prop(p => may(p, null, true), x, .9, z - 1.5, { s: 1.1 }); api.pad(x, z, '', async () => { them1(i); bg(m.tween(400, u => { c.thuc.g.position.y = 1.04 + Math.sin(u * PI) * .6; })); await m.say(EN(w), '☁️'); }, { r: 1.6 }); ms.push(c); }); ve(); },
        check: () => ok() || { n: sel.length }, reset: () => { sel = []; ve(); }, wrong: () => { sel = [dung()[0], ws.findIndex(w => !good.includes(w))]; ve(); }, solve: async fast => { sel = []; for (const i of dung()) { them1(i); if (!fast) await m.say(EN(ws[i]), '☁️'); } },
        ask: again => m.say(van ? (again ? [M.rhyme] : [M.rhyme, M.rule]) : again ? [M.twin2] : [M.twin, M.twin2]),
        explain: r => { if (r.n < 2) return m.say(van ? M.rhyme : M.twin2); const [a, b] = sel.map(i => ws[i]), i = diff(a, b, van ? (close(a, b) ? [1, 2] : [2, 1]) : undefined); return m.say([EN(a), ...sound(a, b, i), EN(b), ...sound(b, a, i), van ? M.noRhyme : M.notTwin]); },
        after: async () => { bg(m.tween(900, u => dung().forEach(i => { ms[i].thuc.g.position.y = 1.04 + Math.abs(Math.sin(u * PI * 2)) * .8; }))); await m.say(van ? M.yes : M.found); } });
      if (arc) arc.remove(); ms.forEach(c => { c.thuc.remove(); if (c.ngu) c.ngu.remove(); });
    };
    // đổi một chữ: đội chữ mới trên đầu, mang tới chỗ cần thay
    const doiChu = async ([a, b]) => {
      const k = [0, 1, 2].find(i => a[i] !== b[i]), RO = [['b', 'c', 'h', 'm', 'p'], ['a', 'e', 'i', 'o', 'u'], ['g', 'n', 'p', 't', 's']], la = mix([b[k], ...some(RO[k === 1 ? 2 : 1].filter(l => !a.includes(l) && !b.includes(l)), 1), ...some(RO[k].filter(l => !a.includes(l) && !b.includes(l)), 1)]), tmp = [], X = [-3.6, 0, 3.6]; let bay = [], cam1 = null, g0, vat;
      const cho = (c, ms = 380) => { const [x, z] = c.o < 3 ? [X[c.o], -3.6] : [(c.o - 4) * 4.6, .7], g = c.g; g.g.visible = true; return g.move(g0.at.x + x, 0, g0.at.z + z, ms, 1); }, tai = o => bay.find(c => c.o === o), chu3 = () => [0, 1, 2].map(i => tai(i).l).join('');
      const tha = () => { if (!cam1) return; m.carry(null); cam1.g.g.visible = true; cam1 = null; }, doiCho = (c, i, ms) => { const d = tai(i), o = c.o; c.o = i; d.o = o; return Promise.all([cho(c, ms), cho(d, ms)]); }, ve = () => { tha(); bay.forEach(c => { if (c.o !== c.o0) { c.o = c.o0; bg(cho(c, 300)); } }); };
      await m.make({ at: 'post', key: `doi-chu-${a}-${b}`, label: `Đổi một chữ: “${a}” thành “${b}”`, skill: 'ph.gan', okAt: [10, 4.6],
        build: api => { g0 = api; tmp.push(api.prop(buc, 0, 0, -7.4)); vat = api.prop(O[b], 0, 1.02, -7.4, { s: 1.45, shadow: false }); tmp.push(vat, api.prop(O[a], -6.4, 0, -6, { s: 1.2 }));
          bay = [...a, ...la].map((l, o) => ({ l, o, o0: o, g: api.prop(p => chu(p, l), o < 3 ? X[o] : (o - 4) * 4.6, 0, o < 3 ? -3.6 : .7) }));
          for (let i = 0; i < 3; i++) api.pad(X[i], -2.3, '', async s => { if (!cam1) { s.shake(); await m.say(S(tai(i).l), '🎵'); return; } const c = cam1; tha(); c.g.g.position.set(P.x, 2.4, P.z); c.g.x = P.x; c.g.z = P.z; await doiCho(c, i); await m.say(S(c.l), '🎵'); }, { r: 1.4, color: '#ffd97a' });
          for (let j = 3; j < 6; j++) api.pad((j - 4) * 4.6, 2, '', async () => { const c = tai(j); tha(); cam1 = c; c.g.g.visible = false; m.carry({ build: p => p.at(0, 0, 0, 0, q => chu(q, c.l), .85) }); await m.say(S(c.l), '🎵'); }, { r: 1.4, color: '#8fd3ff' }); },
        check: () => chu3() === b || 'x', reset: ve, wrong: () => { ve(); bg(doiCho(bay.find(c => c.o0 > 2 && c.l !== b[k]), k, 60)); }, solve: async fast => { ve(); if (!fast) await m.nap(400); await doiCho(bay.find(c => c.o0 > 2 && c.l === b[k]), k, fast ? 60 : 900); if (!fast) await m.say(S(b[k])); },
        ask: again => m.say(again ? [M.twist, EN(b), T.doi] : [M.from, EN(a), M.twist, EN(b), T.doi]), explain: () => { const l = chu3(), i = [0, 1, 2].find(j => l[j] !== b[j]); return m.say([M.made, ...[...l].map(S), M.need, S(b[i])]); },
        after: async () => { tha(); bg(m.tween(1200, u => { vat.g.rotation.y = u * PI * 2; vat.g.position.y = 1.16 + Math.abs(Math.sin(u * PI * 3)) * .8; })); await m.say([...[...b].map(S), EN(b)]); } });
      tha(); [...tmp, ...bay.map(c => c.g)].forEach(t => t.remove());
    };
    const vanSet = () => { const [a, b] = fresh(RHYME), p = mix(SOLO.filter(x => x !== a && x !== b && !clash(x, a) && !clash(x, b))), x = p.find(q => W[a][0] === W[q][0] || W[b][0] === W[q][0]) || p[0]; return [a, b, x, p.find(q => q !== x && !clash(q, x))]; };
    if (L1) { await mua(fresh(HEAD)); const [a, b] = mix(fresh(HEAD)); await noiMay([a, a, b]); }
    else if (lv === 2) { await mua(fresh(NEAR)); const t = fresh(TRIO); await noiMay([t[0], ...t]); }
    else { await doiChu(fresh(TWIST)); await noiMay(vanSet(), true); }

    // câu cuối: lần này mây phải thả đúng xe hoa
    bg(sd[0].move(bx - 4.2, 5.2, bz - 7.5, 900)); bg(sd[1].move(bx + 4.2, 5.2, bz - 7.5, 900)); await m.go({ x: bx, z: bz + 3.4 }, { say: lv === 2 ? [T.lai, M.near] : T.lai, icon: '☁️', r: 2 });
    const w = xe[0], opts = (L1 ? [w, xe[1], xe[3]] : xe.slice(0, 3)).map(x => ({ x, ok: x === w, ...(lv === 3 ? { html: x, y: 3.5, build: p => p.at(0, 0, -1, 0, q => { q.soft(0, 0, 0, 2.1, 1.5, 1.5, '#ff9cc4', { b: .12 }); q.box(0, 0, 0, .35, 1.53, 1.54, '#ffd23f'); for (const s of [-1, 1]) q.ball(s * .32, 1.68, 0, .3, '#ffd23f', { seg: 8, sy: .7 }); }) } : { build: p => p.at(0, 0, -.9, 0, O[x], 1.4) }) }));
    await m.choose({ at: 'post', key: (lv === 3 ? 'chu-' : 'nghe-') + w, label: lv === 3 ? `Nghe “${w}”, chọn chữ viết` : `Nghe “${w}”, phân biệt với “${opts.slice(1).map(o => o.x).join('”, “')}”`, skill: 'ph.gan', options: opts,
      ask: async again => { if (lv === 3) { await m.say(M.spell); await m.say([EN(w), EN(w)], '☁️'); return; } if (!again && L1) for (const o of opts) await Promise.all([nhun(o), m.say(EN(o.x), '👂')]); await m.say([EN(w), EN(w)], '☁️'); await m.say(M.who); },
      explain: o => doiChieu(o.x, w, M.says), brief: o => [M.says, EN(w), ...sound(w, o.x, diff(w, o.x))], after: () => m.say(EN(w)) });

    // ===== KẾT: xe hoa khổng lồ rơi xuống, cả đoàn diễu hành dưới cầu vồng
    hold(); C.san = tam; kieu = 'hoi'; fx = -3; m.shot({ x: bx, z: bz - 1, y: 3.7, yaw: 0, dist: 22, pitch: .24 }); const ve = m.walk(bx - 1.5, bz + 3.4); bg(ve); co.to = null; co.x = bx - 9.6; co.z = bz + 3.2; co.yaw = 0; co.anim = 'cheer';
    const hoa = m.prop(p => { p.at(0, 2.5, 0, 0, O[w], 2.5); p.box(0, .4, 0, 7, 2.1, 3, '#ff8fb0'); p.box(0, 2.1, 0, 7.3, .35, 3.3, '#fff6e2'); for (let i = 0; i < 9; i++) p.ball(-3.3 + i * .82, 2.3, 1.65, .3, BOW[i % 5], { seg: 8 }); wheels(p, [-2.4, 2.4], 1.4, .45); }, bx - 3, 13, bz - 5, { sr: 3 }); await Promise.all([ve, hoa.move(bx - 3, 0, bz - 5, 800)]); P.yaw = 0; G.sfx('win');
    m.prop(bow(20, 10.5, .5), bx, .5, bz - 8.6, { shadow: false }); bg(sd[0].move(bx - 8, 5.6, bz - 7.6, 700)); bg(sd[1].move(bx + 8, 5.6, bz - 7.6, 700));
    for (let i = 0; i < 6; i++) m.prop(p => p.part(0, 0, 0, q => { for (let j = 0; j < 7; j++) q.box((j - 3) * .55, (j * 1.7) % 4, Math.sin(j * 2) * .8, .26, .26, .05, BOW[(i + j) % 5], { rz: j, flat: 1 }); }, (g, t) => { g.position.y = 9 - ((t * 2.4 + i * 1.6) % 9.5); g.rotation.y = Math.sin(t + i) * .6; }), bx - 10 + i * 4, .2, bz - 3 + (i % 2) * 2.6, { shadow: false });
    P.anim = 'cheer'; const n = m.say(T.xe); bg(n); await Promise.all([hoa.move(bx + 3, 0, bz - 5, 3600), m.tween(3600, u => { fx = -3 + 6 * u; }), n]); await m.nap(500);
  }

  const lines = () => [...Object.values(H), ...Object.values(M), ...Object.values(T), ...TEAMS.map(S), ...Object.keys(SND).map(S), ...NAMES.map(NAME), ...[...new Set([...Object.keys(D), ...Object.keys(W), ...Object.values(FROM)])].map(EN)];
  C.mission({ id: 'g_haichu', kid: 'bum', area: 'phonics', skill: 'ph.dai', thay: ['q_haichu', 'q_sinhdoi'], title: 'Đoàn diễu hành hai chữ', icon: '🎺', giver: 'nmusic', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ Bum: Người gõ trống gọi chuyện cổ. Cuốn sách chuyện khổng lồ bị khoá. Bé cho các chữ nắm tay để mở khoá, gõ trống theo từng tiếng đồng dao, thế là nhân vật từ trong sách bước hẳn ra sân:
// mức 1 suối và cây cầu của hai chú dê, mức 2 cả đoàn theo Cóc lên cổng trời đòi mưa, mức 3 cưỡi chim to ra đảo vàng.
// Thay cho: q_phudoi (hai chữ nắm tay), q_dongdao (gõ tiếng, nối vần, câu đố), q_ke (nghe rồi sắp chỗ), q_truyenco (nghe hiểu chuyện cổ). Lời đọc lấy nguyên văn từ bốn trò ấy.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', GOLD = '#ffcf33', CREAM = '#fff6e2', NUM = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  for (const [k, v] of [['tv.nghehieu', 'Nghe kể chuyện và trả lời'], ['tv.vandieu', 'Đồng dao, câu đố, tiếng cùng vần'], ['tv.phudoi', 'Hai chữ một âm: ch, nh, th, kh, ph, ng, gh…']]) if (!G.learn.SKILLS[k]) G.learn.SKILLS[k] = v;
  const one = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle(a).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1), note = (f, d = .3, t = 'triangle', v = .3, to = 0) => { if (G.BK && G.BK.note) G.BK.note(f, d, t, v, to); else G.sfx('pop'); };

  // ---------- lời: nguyên văn trò cũ
  const PH = { call: 'Con gọi bạn về nắm tay cho đúng tiếng này.', make: 'Con cho các chữ nắm tay để viết tiếng này.', turn: 'Đúng bạn rồi, nhưng đứng ngược chỗ.', notyet: 'Bạn này chưa đúng.', spell: 'Tiếng này viết bằng bạn nào?' };
  const RULE = { k: 'Gặp i, e, ê thì dùng bạn ca.', c: 'Không gặp i, e, ê thì dùng bạn cờ.', h: 'Gặp i, e, ê thì thêm bạn hờ.', no: 'Không gặp i, e, ê thì không thêm hờ.' };
  const DD = { drum: 'Mỗi tiếng, con gõ một tiếng trống nhé.', less: 'Còn thiếu tiếng trống.', more: 'Con gõ hơi nhiều rồi.', next: 'Con xếp câu tiếp theo cho nối vần nhé.', tail: 'Câu sau có tiếng cùng vần với tiếng này.' };
  const KE = { stage: 'Con nghe rồi đưa các bạn vào đúng chỗ nhé.', bad: 'chưa đứng đúng chỗ.', rest: 'ở chỗ còn lại.', cut: 'Bỏ chỗ không đúng đi, chỉ còn một chỗ.', good: 'Sân khấu đúng như lời kể rồi.' };
  const TC = {
    cross: 'Con chạm dê để hai bạn qua cầu.', stuck: 'Cầu hẹp, chỉ một bạn đi được thôi.', notYet: 'Còn bạn chưa qua cầu.', yield: 'Một bạn lùi lại cho bạn kia qua trước.', both: 'Nhường nhau thì ai cũng qua được.',
    den: 'Dê Đen qua cầu để tìm cỏ non.', trang: 'Dê Trắng qua cầu để thăm bà.', gap: 'Hai bạn gặp nhau giữa cây cầu hẹp.', huc: 'Hai bạn húc nhau, rơi tõm xuống suối.', aco: 'Ai đi tìm cỏ non?', aba: 'Ai đi thăm bà?', no: 'Truyện không kể như vậy.',
    han: 'Lâu lắm rồi trời không mưa.', ru: 'Cóc rủ Cua, Ong và Cọp lên gặp Trời.', cua: 'Cua nấp trong chum nước.', ong: 'Ong nấp sau cánh cửa.', cop: 'Cọp nấp sau đám mây.', qcua: 'Cua nấp ở đâu?', qong: 'Ong nấp ở đâu?', qcop: 'Cọp nấp ở đâu?', put: 'Con xếp tranh theo thứ tự nhé.', late: 'Việc này xảy ra sau.', nohide: 'Bạn ấy không nấp ở đây.', trong: 'Cóc đánh trống, gọi Trời thật to.', set: 'Thần Sét ra đuổi Cóc.', thua: 'Ong đốt, Cua kẹp, Cọp gầm, Thần Sét thua.', mua: 'Trời đành cho mưa xuống.', xanh: 'Đồng ruộng xanh trở lại.',
    qthua: 'Vì sao Thần Sét thua?', a1: 'Vì các bạn cùng giúp Cóc.', a2: 'Vì buồn ngủ quá.',
    khe: 'Anh lấy hết ruộng, em chỉ có cây khế.', chim: 'Chim to đến ăn khế của em.', hua: 'Chim hứa trả vàng, dặn em may túi nhỏ.', dao: 'Chim chở em ra đảo vàng.', fill: 'Con xếp vàng vừa đầy túi nhỏ.', heavy: 'Túi nặng quá, chim bay không nổi.', room: 'Túi vẫn còn chỗ trống.', fly: 'Túi vừa đủ, chim bay lên rồi!', chia: 'Em lấy vừa đủ, rồi chia cho người nghèo.', to: 'Anh mang túi thật to đi lấy vàng.', doan: 'Con đoán xem, chim chở anh thế nào?', d1: 'Chim bay không nổi.', d2: 'Chim bay nhanh hơn.', hint: 'Con nhớ lại cái túi của anh nhé.', roi: 'Túi nặng quá, anh rơi tõm xuống biển.', xin: 'Anh bơi vào bờ và xin lỗi em.', hoc: 'Lấy vừa đủ, đừng tham lam.',
  };
  const CANH = 'Có đôi cánh.', END = 'Con nghe chuyện giỏi quá! Tối nay con kể cho cả nhà nhé!';
  // ---------- lời mới
  const N = { go: 'Con dẫn cả đoàn lên cổng trời nhé.', tap: 'Vòi mưa ở trên cao, bạn nào có cánh thì bay lên mở được.', wings: 'Bạn này không có cánh.', stuck: 'Ối, Voi to quá, kẹt trong hộp rồi!' };
  const story = h => `${h} ơi, sách chuyện cổ bị khoá mất rồi! Con giúp các bạn trong sách ra chơi nhé?`;

  // ---------- hai chữ một âm
  const SND = { ch: 'chờ', nh: 'nhờ', th: 'thờ', kh: 'khờ', ph: 'phờ', tr: 'trờ', ng: 'ngờ', gh: 'gờ', gi: 'giờ', qu: 'quờ' }, LET = { c: 'cờ', n: 'nờ', t: 'tờ', k: 'ca', p: 'pờ', h: 'hờ', r: 'rờ', g: 'gờ', q: 'quy', i: 'i', u: 'u' }, MAU = { ch: 'chó', nh: 'nhà', th: 'thỏ', kh: 'khỉ', ph: 'phở', tr: 'trứng', ng: 'ngựa', gh: 'ghế', gi: 'giày', qu: 'quà' };
  const ex = on => `${cap(SND[on])}, ${SND[on]}, ${MAU[on]}.`, join = on => `${cap(LET[on[0]])} nắm tay ${LET[on[1]]}, thành ${SND[on]}.`;
  const TU = { ch: [['chuối', '🍌'], ['chuông', '🔔'], ['chó', '🐶']], nh: [['nhà', '🏠'], ['nho', '🍇']], th: [['thỏ', '🐰'], ['thuyền', '⛵'], ['thư', '✉️']], kh: [['khỉ', '🐵'], ['khăn', '🧣']], ph: [['phở', '🍜'], ['phim', '🎬']] };
  const GHEP = { tr: [['trống', '🥁'], ['trứng', '🥚'], ['trăng', '🌙']], ng: [['ngựa', '🐴'], ['ngô', '🌽']], gh: [['ghế', '🪑']], gi: [['giày', '👟'], ['giường', '🛏️']], qu: [['quà', '🎁'], ['quần', '👖']] };   // mức 2: tự ghép cả hai chữ
  const KHAC = { tr: 'ch', gi: 'dr', qu: 'ck', gh: 'r', ng: '' };   // chữ không cho đứng cạnh vì đọc gần giống, như trò cũ
  const LUAT = [   // mức 3: [bạn 1, bạn 2 (gặp i e ê), lời luật 1, 2, từ 1, từ 2]
    ['c', 'k', RULE.c, RULE.k, [['cá', '🐟'], ['cam', '🍊'], ['cây', '🌳']], [['kem', '🍦'], ['kẹo', '🍬'], ['kéo', '✂️'], ['kiến', '🐜']]],
    ['g', 'gh', RULE.no, RULE.h, [['gà', '🐔'], ['gấu', '🐻'], ['găng', '🧤']], [['ghế', '🪑'], ['ghi', '✍️'], ['ghẹ', '🦀']]],
    ['ng', 'ngh', RULE.no, RULE.h, [['ngựa', '🐴'], ['ngô', '🌽'], ['ngủ', '😴']], [['nghé', '🐃'], ['nghe', '👂'], ['nghĩ', '🤔']]],
  ];
  const DRUM = { 1: ['Dung dăng dung dẻ', 'Rềnh rềnh ràng ràng', 'Lộn cầu vồng', 'Nu na nu nống'], 2: ['Con mèo mà trèo cây cau', 'Con gà cục tác lá chanh', 'Hỏi thăm chú chuột đi đâu vắng nhà'] }, len = s => s.split(' ').length, cnt = n => `Câu này có ${NUM[n]} tiếng.`;
  const CHAIN = {
    que: { l: ['Cho cháu về quê.', 'Cho dê đi học.', 'Cho cóc ở nhà.', 'Cho gà bới bếp.'], tail: ['quê', 'học', 'nhà'], a: ['🐐📖', '🐸🏠', '🐓🔥'] },
    nong: { l: ['Nu na nu nống.', 'Cái cống nằm trong.', 'Cái ong nằm ngoài.', 'Củ khoai chấm mật.'], tail: ['nống', 'trong', 'ngoài'], a: ['🕳️', '🐝', '🍠🍯'] },
  };
  const SPOT = { buc: ['đứng trên bục đỏ.', 'không đứng trên bục đỏ.'], hop: ['ngồi trong hộp.', 'không ngồi trong hộp.'], cay: ['đứng dưới gốc cây.', 'không đứng dưới gốc cây.'] };
  const THU = { gau: ['Gấu', { kind: 'bear', top: '#e2574c', bottom: '#7b2f4a' }], tho: ['Thỏ', { kind: 'rabbit', top: '#ff9ec4', bottom: '#c25b8c' }], meo: ['Mèo', { kind: 'cat', top: '#7a5cf0', bottom: '#4a358f' }], khi: ['Khỉ', { kind: 'monkey', top: '#ffcf33', bottom: '#d98a1f' }], voi: ['Voi', { kind: 'elephant', top: '#4fb3e8', bottom: '#2b6ea3', s: 1.5 }] };

  // ---------- hình 3D
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, '#ffffff', { seg: 8 }); p.ball(s * x, y, z + r * .75, r * .55, INK, { seg: 7 }); } };
  const chu = (c, col) => p => {
    p.soft(0, .5, 0, 1.55, 1.75, .75, col, { b: .28 }); p.sign(0, .5, .42, c, { w: 1.5, h: 1.65, bg: 'none', fg: '#ffffff', board: false }); eyes(p, .3, 2.35, .2, .24); p.box(0, 2.2, .1, .8, .14, .3, col);
    for (const s of [-1, 1]) { p.cyl(s * .36, 0, 0, .13, .55, INK, { seg: 7 }); p.ball(s * .36, .1, .14, .22, '#ff5d5d', { seg: 7, sy: .6, sz: 1.4 }); p.cyl(s * .72, 1.25, 0, .11, .62, INK, { seg: 6, rz: -s * 1.75 }); p.ball(s * 1.36, 1.14, 0, .2, '#ffffff', { seg: 7 }); }
  };
  const nhom = (s, col) => p => { const n = s.length, k = n === 1 ? 1 : n === 2 ? .8 : .6; [...s].forEach((c, i) => p.at((i - (n - 1) / 2) * 1.95 * k, .1, -.95, 0, q => chu(c, i ? '#ff7a9c' : col)(q), k)); };
  const trong = (p, r = 1.5, h = 1.1) => { p.cyl(0, 0, 0, r * .84, h, '#d8362f', { seg: 20, r2: r }); p.cyl(0, h - .06, 0, r * 1.05, .16, GOLD, { seg: 20 }); p.cyl(0, h + .02, 0, r * .94, .12, CREAM, { seg: 20 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(cos(a) * r * .95, h * .5, sin(a) * r * .95, .11, GOLD, { seg: 6 }); } };
  const goat = c => ({ kind: 'dog', color: c === 'den' ? '#4a4460' : '#fffaf2', top: c === 'den' ? '#4a4460' : '#fffaf2', bottom: c === 'den' ? '#4a4460' : '#fffaf2', belly: c === 'den' ? '#7d7699' : '#ffe3ec', shoes: c === 'den' ? '#ff9f43' : '#e2574c', s: 1.15, extraHead(p) { for (const s of [-1, 1]) { p.cone(s * .26, 1, -.02, .16, .62, '#e9c98f', { seg: 7, rx: -.45, rz: -s * .15 }); } p.cone(0, .16, .5, .17, .5, c === 'den' ? '#d9d3ea' : '#e6d6c4', { seg: 7, rx: PI }); }, extraBody(p) { p.cyl(0, 1.32, 0, .42, .14, c === 'den' ? '#ff9f43' : '#e2574c', { seg: 12 }); p.ball(0, 1.25, .42, .13, GOLD, { seg: 7 }); } });
  const TOAD = { kind: 'frog', color: '#a88a45', top: '#a88a45', bottom: '#8a6d2f', belly: '#f3e3a8', s: 1.25, extraHead(p) { for (const [x, y, z] of [[.4, .9, .2], [-.42, .85, .15], [.1, 1.12, .1], [-.5, .5, .3], [.52, .55, .25]]) p.ball(x, y, z, .1, '#7c632a', { seg: 6 }); p.box(0, 1, .38, .95, .16, .1, '#e2403a'); }, extraBody(p) { p.box(0, .55, 0, 1.08, .16, 1.02, '#e2403a'); } };
  const TIGER = { kind: 'cat', color: '#ff9a35', top: '#ff9a35', bottom: '#ff9a35', belly: '#fff3df', s: 1.4, extraHead(p) { for (const s of [-1, 1]) for (const y of [.42, .66]) p.box(s * .56, y, .18, .1, .08, .4, INK, { rz: s * .3 }); for (const x of [-.16, 0, .16]) p.box(x, 1, .34, .08, .22, .1, INK); }, extraBody(p) { for (const y of [.75, 1.05, 1.3]) for (const s of [-1, 1]) p.box(s * .38, y, .05, .14, .08, .6, INK); } };
  const GOD = { kind: 'man', color: '#9ec4ff', top: '#4a55d8', bottom: '#2f378f', hair: '#ffffff', beard: '#ffffff', hat: 'crown', s: 1.7, extraBody(p) { p.box(0, .98, .4, .24, .32, .08, GOLD, { rz: -.3 }); p.box(.08, .72, .4, .24, .32, .08, GOLD, { rz: -.3 }); } };
  const crab = p => { p.ball(0, .75, 0, .85, '#ff5b45', { seg: 14, sy: .68, sz: .8 }); eyes(p, .3, 1.55, .15, .22); for (const s of [-1, 1]) { p.cyl(s * .3, 1.15, .1, .07, .35, '#ff5b45', { seg: 6 }); for (const z of [-.35, 0, .35]) p.cyl(s * .7, .55, z, .1, .75, '#e2402c', { seg: 6, rz: -s * 2.3 }); p.cyl(s * .7, .85, .25, .13, .7, '#ff5b45', { seg: 7, rz: -s * .9 }); p.ball(s * 1.4, 1.5, .25, .42, '#ff5b45', { seg: 10, sz: .6 }); p.cone(s * 1.3, 1.75, .25, .17, .5, '#ff5b45', { seg: 7 }); p.cone(s * 1.62, 1.7, .25, .14, .42, '#ff5b45', { seg: 7, rz: -s * .3 }); } p.box(0, .62, .66, .34, .07, .08, INK); };
  const bee = p => { p.ball(0, 1.6, 0, .75, '#ffcf33', { seg: 14, sy: .9, sz: 1.15 }); for (const z of [-.4, .05]) p.cyl(0, 1.6, z - .1, .72, .22, INK, { rx: PI / 2, seg: 16 }); eyes(p, .28, 1.8, .72, .2); p.cone(0, 1.6, -.8, .16, .45, INK, { seg: 6, rx: -PI / 2 }); p.box(0, 1.42, .84, .26, .06, .06, '#a8434f'); for (const s of [-1, 1]) { p.cyl(s * .2, 2.2, .4, .05, .4, INK, { seg: 5 }); p.ball(s * .2, 2.65, .4, .12, INK, { seg: 6 }); p.part(s * .3, 2.15, -.1, q => q.ball(s * .6, .25, 0, .62, '#dff5ff', { seg: 9, sy: .22, sz: .7, rz: s * .4 }), (g, t) => { g.rotation.z = s * sin(t * 34) * .45; }); } };
  const canh = (p, x, y, z, w, col, sp = 7) => { if (!sp) { for (const s of [-1, 1]) { p.ball(s * (x + w * .5), y + .2, z, w * .55, col, { seg: 9, sy: .16, sz: .62, rz: s * .3 }); p.ball(s * (x + w * .95), y + .55, z - .1 * w, w * .35, '#ffffff', { seg: 8, sy: .16, sz: .7, rz: s * .3 }); } return; } for (const s of [-1, 1]) p.part(s * x, y, z, q => { q.ball(s * w * .5, 0, 0, w * .55, col, { seg: 9, sy: .16, sz: .62 }); q.ball(s * w * .95, 0, -.1 * w, w * .35, '#ffffff', { seg: 8, sy: .16, sz: .7 }); }, (g, t) => { g.rotation.z = s * (sin(t * sp) * .5 + .15); }); };
  const BIRD = (p, still) => {   // chim to: đầu hướng +z
    p.ball(0, 1.8, 0, 1.45, '#ff6b57', { seg: 16, sy: .8, sz: 1.35 }); p.ball(0, 1.55, .5, 1.15, '#ffd97a', { seg: 13, sy: .75, sz: 1.1 }); p.cyl(0, 2.1, 1.35, .6, 1.5, '#ff6b57', { r2: .45, seg: 12, rx: .25 }); p.ball(0, 3.8, 1.75, .85, '#ff6b57', { seg: 14 }); p.cone(0, 3.7, 2.4, .36, 1.05, '#ffb52e', { seg: 9, rx: PI / 2 }); eyes(p, .42, 4.05, 2.3, .24);
    for (let i = -1; i <= 1; i++) { p.cone(i * .28, 4.4, 1.6, .2, .95, [GOLD, '#4fd1c5', GOLD][i + 1], { seg: 7, rz: -i * .35, rx: -.3 }); p.ball(i * .75, 2.1, -2.5, .5, [GOLD, '#4fd1c5', '#7a5cf0'][i + 1], { seg: 9, sy: .3, sz: 2.4, ry: i * .3 }); } canh(p, 1.1, 2.2, 0, 2.7, '#ff9f43', still ? 0 : 5); for (const s of [-1, 1]) { p.cyl(s * .5, .1, .1, .12, .9, '#ffb52e', { seg: 6 }); p.box(s * .5, 0, .3, .5, .12, .75, '#ffb52e'); }
  };
  const vit = p => { p.ball(0, .9, 0, .85, '#ffd84d', { seg: 13, sy: .8, sz: 1.15 }); p.ball(0, 1.95, .45, .58, '#ffd84d', { seg: 12 }); p.ball(0, 1.85, 1.05, .3, '#ff9f43', { seg: 9, sy: .4, sz: 1.2 }); eyes(p, .24, 2.12, .9, .14); canh(p, .6, 1.2, 0, 1, '#ffc02e', 8); for (const s of [-1, 1]) p.box(s * .3, 0, .2, .4, .14, .6, '#ff9f43'); };
  const ga = p => { p.ball(0, .95, 0, .85, '#ffffff', { seg: 13, sy: .85, sz: 1.1 }); p.ball(0, 2, .45, .52, '#ffffff', { seg: 12 }); p.cone(0, 1.95, .9, .17, .45, '#ffb52e', { seg: 7, rx: PI / 2 }); for (const z of [.2, .45, .7]) p.ball(0, 2.52, z, .18, '#e2403a', { seg: 7 }); p.ball(0, 1.62, .88, .15, '#e2403a', { seg: 7, sy: 1.4 }); eyes(p, .22, 2.12, .85, .13); canh(p, .6, 1.2, 0, 1, '#ffe3c2', 8); for (let i = -1; i <= 1; i++) p.ball(i * .22, 1.55, -.95, .28, ['#4fb3e8', '#e2403a', '#57c063'][i + 1], { seg: 8, sy: 2, rx: -.5 }); for (const s of [-1, 1]) p.box(s * .28, 0, .15, .32, .14, .55, '#ffb52e'); };
  const rua = p => { p.ball(0, .75, 0, 1.05, '#4f9d4a', { seg: 14, sy: .75, sz: 1.1 }); for (const [x, z] of [[0, 0], [.55, .3], [-.55, .3], [.45, -.5], [-.45, -.5]]) p.ball(x, 1.42 - hyp(x, z) * .45, z, .28, '#9ad36a', { seg: 7, sy: .5 }); p.cyl(0, .35, 0, 1.15, .18, '#f0cf7a', { seg: 18 }); p.ball(0, 1.1, 1.35, .46, '#9ad36a', { seg: 11 }); eyes(p, .2, 1.28, 1.68, .13); for (const s of [-1, 1]) for (const z of [-.65, .65]) p.ball(s * .8, .25, z, .28, '#9ad36a', { seg: 8 }); };
  const tho = p => { p.ball(0, .85, 0, .75, '#f6eef4', { seg: 12, sz: 1.1 }); p.ball(0, 1.85, .4, .6, '#f6eef4', { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .25, 2.85, .25, .17, '#f6eef4', { seg: 8, sy: 3.6, rz: -s * .15 }); p.ball(s * .25, 2.85, .33, .1, '#ff9fb2', { seg: 7, sy: 4, rz: -s * .15 }); p.ball(s * .4, .2, .5, .25, '#f6eef4', { seg: 7, sz: 1.5 }); } eyes(p, .22, 1.98, .88, .14); p.ball(0, 1.76, 1, .1, '#ff7a9c', { seg: 7 }); };
  const meo = p => { p.ball(0, .85, 0, .75, '#ffb566', { seg: 12, sz: 1.15 }); p.ball(0, 1.9, .4, .64, '#ffb566', { seg: 13 }); for (const s of [-1, 1]) { p.cone(s * .38, 2.35, .35, .25, .5, '#ffb566', { seg: 4, rz: -s * .2 }); p.ball(s * .4, .2, .5, .25, '#fff3df', { seg: 7, sz: 1.4 }); for (const y of [1.72, 1.86]) p.box(s * .62, y, .85, .5, .03, .03, INK); } eyes(p, .24, 2.02, .9, .14); p.ball(0, 1.8, 1.02, .1, '#ff7a9c', { seg: 7 }); p.cyl(0, 1, -.8, .13, 1.3, '#ffb566', { seg: 7, rx: -.4 }); };
  const cloud = (p, s = 1, c = '#ffffff') => { for (const [x, y, z, r] of [[0, 1.1, 0, 1.3], [1.25, .8, .1, .95], [-1.25, .85, .1, 1], [.5, 1.7, -.1, .85], [2, .5, 0, .6], [-2, .5, 0, .6]]) p.ball(x * s, y * s, z * s, r * s, c, { seg: 10, sy: .85 }); };
  const chum = p => { p.cyl(0, 0, -.9, .95, .9, '#b5643a', { r2: 1.55, seg: 18 }); p.cyl(0, .9, -.9, 1.55, .8, '#b5643a', { r2: 1.15, seg: 18 }); p.cyl(0, 1.68, -.9, 1.3, .24, '#8c4826', { seg: 18 }); p.cyl(0, 1.8, -.9, 1.05, .16, '#58bdf2', { seg: 18 }); p.cyl(0, .82, -.9, 1.6, .16, '#ffd97a', { seg: 18 }); };
  const cua = p => { for (const s of [-1, 1]) p.cyl(s * 1.75, 0, -1, .24, 3.7, '#e2403a', { seg: 10 }); p.box(0, 3.55, -1, 4.6, .35, .7, '#e2403a'); p.roof(0, 3.9, -1, 1.5, .8, 5, GOLD, { ry: PI / 2 }); p.box(-.75, 0, -.95, 1.6, 3.4, .18, '#ffb06b'); p.box(-.75, .4, -.82, 1.1, 1.1, .06, '#e08a45'); p.box(-.75, 1.9, -.82, 1.1, 1.1, .06, '#e08a45'); p.ball(-.2, 1.7, -.75, .15, GOLD, { seg: 7 }); };
  const may = p => { p.at(0, .1, -1.2, 0, q => cloud(q, 1.15, '#ffffff')); };
  const buc = p => { p.cyl(0, 0, -1, 1.75, 1.15, '#e2403a', { seg: 22, r2: 1.45 }); p.cyl(0, 1.1, -1, 1.5, .14, '#ff8a8a', { seg: 22 }); p.cyl(0, .5, -1, 1.67, .2, GOLD, { seg: 22 }); };
  const hop = p => { for (const [x, z, w, d] of [[0, -2, 3, .18], [-1.42, -1, .18, 2.1], [1.42, -1, .18, 2.1], [0, 0, 3, .18]]) p.box(x, 0, z, w, 1.15, d, '#4f8df5', { top: '#dbe8ff' }); p.box(0, .5, .1, 3.02, .22, .06, GOLD); p.box(0, .2, -1, 2.8, .1, 2, '#2f5fc0'); for (const s of [-1, 1]) p.box(s * 1.95, 1, -1, 1, .12, 2, '#86b3ff', { rz: -s * .5 }); };
  const cay = p => { p.cyl(-.9, 0, -1.6, .5, 2.9, '#8a5a34', { seg: 9, r2: .36 }); p.ball(-.9, 4, -1.6, 1.8, '#57b84e', { seg: 11 }); p.ball(.5, 3.7, -1.5, 1.2, '#6ccb5d', { seg: 9 }); p.ball(-2.2, 3.6, -1.6, 1.15, '#6ccb5d', { seg: 9 }); for (const [x, y] of [[-.2, 3.6], [-1.5, 4.2], [.7, 4.1], [-2, 3.4], [-.6, 4.9]]) p.ball(x, y, -.15, .22, '#ff5d5d', { seg: 7 }); };
  const vang = (p, n = 9) => { for (let i = 0; i < n; i++) { const r = i < 5 ? 1 : i < 8 ? .5 : 0, a = i * 1.26, y = i < 5 ? 0 : i < 8 ? .42 : .84; p.soft(cos(a) * r, y, sin(a) * r, .95, .45, .6, i % 2 ? '#ffc21f' : GOLD, { b: .1, ry: a }); } };
  const khe = (p, x, y, z, s = 1) => { p.ball(x, y, z, .2 * s, '#ffd23f', { seg: 5, sy: 1.8 }); p.box(x, y - .3 * s, z, .5 * s, .55 * s, .08, '#ffc21f'); };
  const caykhe = p => { p.cyl(0, 0, 0, .55, 3, '#8a5a34', { seg: 9, r2: .38 }); for (const [x, y, z, r] of [[0, 4.2, 0, 1.9], [-1.5, 3.7, .2, 1.3], [1.5, 3.7, .2, 1.3], [0, 5.3, 0, 1.2]]) p.ball(x, y, z, r, '#57b84e', { seg: 11 }); for (const [x, y] of [[-1.7, 3.3], [-.7, 3.6], [.4, 3.3], [1.5, 3.4], [-1, 4.7], [.8, 4.7], [2.2, 4]]) khe(p, x, y, 1.75 - Math.abs(x) * .2, 1.5); };

  C.mission({
    id: 'g_kechuyen', kid: 'bum', area: 'tv', skill: 'tv.nghehieu', title: 'Người gõ trống gọi chuyện cổ', icon: '🥁', giver: 'nmusic', levels: 3, total: [6, 6, 5],
    thay: ['q_ke', 'q_dongdao', 'q_truyenco', 'q_phudoi'], story, end: END,
    steps: async (m, lv) => {
      const P = C.player, W = C.W, home = C.blocks.music, A = { x: home.x, z: home.z + 8 };
      const tick = f => { const k = (t, dt) => f(t, dt); W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return () => W.ticks.delete(k); };
      const prop = (b, x, y, z, o) => m.prop(b, A.x + x, y, A.z + z, o), noise = p => { p.catch(() => {}); return p; };
      const cam = (x, y, z, dist, pitch = .3) => m.shot({ x: A.x + x, y, z: A.z + z, yaw: 0, dist, pitch });
      const san = () => { C.san = { x: A.x, z: A.z }; }, scene = async (c, f) => { C.freeze(true); san(); C.pal.spot = { x: A.x + 9, z: A.z + 4.6 }; noise(m.walk(A.x + 7, A.z + 3.8)); cam(...c); await f(); m.shot(null); C.san = null; C.pal.spot = null; while (P.frozen) C.freeze(false); };
      m.clean(() => C.sky(C.DAY));

      // ---- nhân vật: villager hoặc hình tự vẽ
      const trail = [], all = []; tick((t, dt) => {
        const l = trail[trail.length - 1]; if (!l || hyp(l.x - P.x, l.z - P.z) > .4) { trail.push({ x: P.x, z: P.z }); if (trail.length > 90) trail.shift(); }
        for (const r of all) {
          let an = r.anim; if (r.fol) { const q = trail[Math.max(0, trail.length - 1 - r.fol)], d = hyp(q.x - r.x, q.z - r.z); if (d > 22) { r.x = q.x; r.z = q.z; } else if (d > .25) { const s = Math.min(d, Math.max(5, d * 3.2) * dt); r.yaw = Math.atan2(q.x - r.x, q.z - r.z); r.x += (q.x - r.x) / d * s; r.z += (q.z - r.z) / d * s; an = 'walk'; } r.g.position.set(r.x, r.g.position.y, r.z); }
          r.g.rotation.y = r.yaw + (r.spin ? t * r.spin : 0); if (r.v) r.v.pose(an, t + r.seed); else if (r.fly) r.in.position.y = .5 + sin(t * 4 + r.seed) * .25; else r.in.position.y = an === 'cheer' ? Math.abs(sin(t * 6 + r.seed)) * .6 : an === 'walk' ? Math.abs(sin(t * 9)) * .16 : 0; if (r.tilt != null) r.in.rotation.z = r.tilt;
        }
      });
      const ban = (w, x, z, o = {}) => {
        const r = prop(w.kind ? () => {} : w, x, o.y || 0, z, { sr: o.sr || 1.1 }); if (w.kind) { r.v = C.villager(w); r.in = r.v.g; r.g.add(r.in); } else { r.in = new window.THREE.Group(); [...r.g.children].forEach(c => r.in.add(c)); r.g.add(r.in); }
        Object.assign(r, { anim: 'idle', yaw: 0, seed: all.length * 1.3 }, o); all.push(r); m.clean(() => all.splice(0)); const rm = r.remove; r.remove = () => { const i = all.indexOf(r); if (i >= 0) all.splice(i, 1); rm(); };
        r.go = async (tx, tz, ms = 900, arc = 0, ty = 0) => { r.yaw = Math.atan2(A.x + tx - r.x, A.z + tz - r.z); r.anim = 'walk'; await r.move(A.x + tx, ty, A.z + tz, ms, arc); r.anim = 'idle'; r.yaw = 0; }; return r;
      };
      const splash = (x, z, n = 9) => { G.sfx('pop'); note(220, .5, 'sine', .35, 70); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, d = prop(p => p.ball(0, 0, 0, .3 + (i % 3) * .12, i % 2 ? '#dff5ff' : '#58bdf2', { seg: 7 }), x, .3, z, { shadow: false }); noise(d.move(A.x + x + cos(a) * 2.6, .2, A.z + z + sin(a) * 1.8, 800, 2.4 + (i % 3) * .7).then(() => d.remove())); } };

      // ---- cuốn sách khổng lồ: hai cánh bìa mở ra, bên trong là đêm chuyện cổ
      const S = { u: 0, to: 0 }, B = { z: -7.3 }; let bia = [], khoa = [];
      const book = () => {
        prop(p => { p.box(0, 0, -.55, 7.6, .35, 1.5, '#8a4b2c'); p.soft(0, .3, -.7, 7.2, 6, .8, CREAM, { b: .1 }); p.box(0, .6, -.28, 6.6, 5.4, .06, '#3b3a8f'); p.ball(1.8, 4.7, -.24, .75, '#ffe9a0', { seg: 14, sz: .15 }); p.ball(1.5, 4.9, -.2, .6, '#3b3a8f', { seg: 14, sz: .15 }); for (const [x, y] of [[-2.4, 5.1], [-1.2, 4.2], [.2, 5.3], [-2.6, 3.3], [2.7, 3.3], [.4, 3.6]]) p.ball(x, y, -.22, .15, GOLD, { seg: 5, sz: .3 }); p.ball(-1.6, .9, -.22, 1.5, '#57a86a', { seg: 12, sz: .06, sy: .7 }); p.ball(1.6, .8, -.22, 1.8, '#3f8f6b', { seg: 12, sz: .06, sy: .6 }); }, 0, 0, B.z, { shadow: false });
        bia = [-1, 1].map(s => { const r = prop(p => { p.soft(-s * 1.8, .3, 0, 3.55, 6, .34, '#c9302f', { b: .12 }); p.box(-s * 1.8, .65, .16, 3, 5.3, .06, '#e2574c'); for (const [x, y] of [[.45, .75], [3.15, .75], [.45, 5.6], [3.15, 5.6]]) p.ball(-s * x, y, .2, .3, GOLD, { seg: 8, sz: .5 }); p.ball(-s * 1.8, 3.3, .2, 1.05, GOLD, { seg: 18, sz: .15 }); p.ball(-s * 1.8, 3.3, .3, .82, '#7b2f4a', { seg: 16, sz: .12 }); if (s < 0) { p.ball(1.8, 3.2, .38, .4, '#fffaf2', { seg: 9, sz: .4 }); for (const e of [-1, 1]) p.ball(1.8 + e * .17, 3.8, .38, .1, '#fffaf2', { seg: 7, sy: 2.6, sz: .5 }); } else { p.ball(-1.8, 3.3, .38, .42, '#ffe9a0', { seg: 10, sz: .4 }); } }, s * 3.6, 0, B.z + .1, { shadow: false }); r.s = s; return r; });
        tick((t, dt) => { S.u += (S.to - S.u) * Math.min(1, dt * 3); bia.forEach(r => { r.g.rotation.y = r.s * S.u * 1.95; }); });
      };
      const lock = y => prop(p => { p.ring(0, .75, .1, .42, .12, '#aeb8cc', { seg: 14 }); p.soft(0, -.4, .1, 1.35, 1.1, .5, GOLD, { b: .16 }); p.ball(0, .2, .38, .16, INK, { seg: 8 }); p.box(0, -.12, .36, .12, .3, .1, INK); }, 0, y, B.z + .45, { shadow: false });
      const unlock = async () => { const k = khoa.pop(); if (!k) return; G.sfx('star'); await k.move(A.x + 3, -1.5, A.z - 1, 650, 4); k.remove(); };
      const open = () => { S.to = 1; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); };

      // ---- HỒI TRỐNG: mỗi lần giẫm lên mặt trống là một tiếng, đèn lồng sáng theo
      const drums = async (key, line, say, friends) => {
        const n = len(line); let k = 0; const post = prop(p => { for (const s of [-1, 1]) { p.cyl(s * 9.6, 0, 0, .16, 5.6, '#8a5a34', { seg: 8 }); p.ball(s * 9.6, 5.7, 0, .3, GOLD, { seg: 8 }); } p.box(0, 5.3, 0, 19.2, .07, .07, INK);
          for (let i = 0; i < 10; i++) for (const on of [0, 1]) p.part(-8.1 + i * 1.8, 4.45, 0, q => { q.cyl(0, .5, 0, .04, .4, INK, { seg: 5 }); q.ball(0, 0, 0, on ? .72 : .5, on ? '#ffdf4a' : '#a79db5', { seg: 11, sy: .85 }); q.cyl(0, .42, 0, .25, .14, on ? '#e2403a' : '#7d748c', { seg: 9 }); q.cyl(0, -.6, 0, .25, .14, on ? '#e2403a' : '#7d748c', { seg: 9 }); if (on) for (let j = 0; j < 3; j++) q.box(0, -.06, 0, 1.3 - j * .3, .1, 1.3 - j * .3, '#ff8a2b', { ry: j }); }, (g, t) => { g.visible = on ? i < k : i >= k; if (on) g.rotation.z = sin(t * 5 + i) * .1; }); }, 0, 0, -5.2, { shadow: false });
        const beat = i => { if (k >= 10) return; k++; note([130, 165, 196][i % 3], .28, 'triangle', .5, 70); C.jump(); friends.forEach((f, j) => { if (!f.hop) { f.hop = 1; noise(f.move(f.x, 0, f.z, 260, 1).then(() => { f.hop = 0; })); } void j; }); };
        await m.make({ key: 'trong-' + n + '-' + line.split(' ')[0].toLowerCase(), label: 'Gõ trống theo từng tiếng: ' + line, skill: 'tv.vandieu', at: A, okAt: [8.6, 3], shot: { y: 2.6, dist: 22, pitch: .42, z: -1 },
          build: a => { [-5, 0, 5].forEach((x, i) => { a.pad(x, i === 1 ? -2.6 : -1.8, '🥁', () => beat(i), { y: 2.7, color: CREAM, build: p => { p.cyl(0, 0, 0, 1.95, .3, '#d8362f', { seg: 24 }); for (let j = 0; j < 14; j++) p.ball(cos(j * .449) * 1.95, .16, sin(j * .449) * 1.95, .1, GOLD, { seg: 5 }); p.cyl(0, .26, 0, 1.75, .1, CREAM, { seg: 24 }); } }); }); a.pad(-8.6, 3, '↩️', () => { k = 0; }, { color: '#ffb98a' }); },
          check: () => k === n || (k < n ? 'less' : 'more'), reset: () => { k = 0; }, wrong: () => { k = n > 6 ? n - 2 : n + 2; }, solve: async fast => { k = 0; for (let i = 0; i < n; i++) { beat(i); if (!fast) await m.nap(420); } },
          ask: again => m.say(again ? [line + '.', DD.drum] : [...(say ? [say] : []), DD.drum, line + '.']), explain: c => [DD[c], cnt(n)], brief: () => [cnt(n)] });
        post.remove();
      };

      // ---- XẾP TRANH: kể lại truyện bằng cách đi qua các tranh theo thứ tự. ds: [câu kể, nhãn, hình]
      const xep = (key, ds, o) => m.order({ key, label: `Xếp ${ds.length} tranh theo truyện`, skill: 'kn.truyen', at: A, shot: { y: 2.2, dist: 19, pitch: .4 }, ...o, items: ds.map(([s, html, build], pos) => ({ s, html, build, pos, y: 4.4 })),
        ask: TC.put, explain: it => [it.s, TC.late], brief: (it, k) => ds[k][0], placed: it => m.say(it.s) });
      // đọc từng nhãn, nhãn đang đọc phóng to lên. ds: [mã data-gk, câu]
      const docNhan = async ds => { for (const [k, s] of ds) { const e = C.el.querySelector(`.CT-lab [data-gk="${k}"]`), c = e && e.closest('.CT-c'); if (c) { c.style.transform = 'scale(1.18)'; c.style.outline = '7px solid #ffb800'; } try { await m.say(s); } finally { if (c) c.style.transform = c.style.outline = ''; } } };

      // ---- HỒI SẮP SÂN KHẤU: nghe rồi dẫn từng bạn tới chỗ. ds: [id thú, chỗ đúng, câu nói]
      const PLACE = { buc: [-8, -4, buc, 1.2, -1], hop: [0, -5, hop, .25, -1], cay: [8, -4, cay, 0, -.4] };
      const stageUp = async (key, ds, sau, hoi = KE.stage, end = KE.good) => {
        const G2 = {}; ds.forEach(([id], i) => { G2[id] = ban(THU[id][1], -3.4 + i * 3.4, .2); }); const at = b => PLACE[b]; let cur = null;
        await m.sort({ key, label: 'Nghe kể rồi đưa các bạn vào đúng chỗ', skill: 'kn.truyen', keep: true, bins: Object.keys(PLACE).map(id => ({ id, html: '', build: PLACE[id][2], at: { x: A.x + at(id)[0], z: A.z + at(id)[1] } })), items: ds.map(([id, bin, s]) => ({ id, bin, s })),
          ask: async again => { san(); cam(0, 2, -.5, 21, .42); C.pal.spot = { x: A.x + 4, z: A.z + 5.5 }; if (!again && P.z < A.z + 1) await m.walk(A.x - 1, A.z + 4.4); await m.say(again ? KE.stage : hoi); },
          show: it => { m.carry(null); cur = G2[it.id]; cur.fol = 5; return m.say([THU[it.id][0], it.s]); },
          explain: it => (it.s === KE.rest ? [THU[it.id][0], it.s] : [THU[it.id][0], KE.bad, /^không/.test(it.s) ? KE.cut : it.s]), brief: it => [THU[it.id][0], /^không/.test(it.s) ? KE.cut : it.s],
          placed: async it => { const [x, z, , y, dz] = at(it.bin), g = cur; g.fol = 0; g.x = g.g.position.x; g.z = g.g.position.z; await g.go(x, z + dz, 600, 1.8, y); if (sau) await sau(it, g); }, after: () => { for (const [x, z, b] of Object.values(PLACE)) prop(b, x, 0, z, { shadow: false }); return m.say(end); } });
        return G2;
      };

      book();
      // =================================================================== MỨC 1: hai chú dê và cây cầu
      if (lv === 1) {
        const ons = some(Object.keys(TU), 3), CO = { c: '#4fb3e8', n: '#57c063', t: '#ff9428', k: '#b46cf0', p: '#3cc4b4' }; khoa = [1.2, 2.9, 4.6].map(lock);
        const hh = ban(chu('h', '#ff7a9c'), 3.4, 2); await scene([0, 2.6, -2.4, 17, .28], async () => { noise(hh.go(0, .6, 1400, 1.5)); await m.nap(900); });
        const bay = [];
        await m.sort({ key: 'namtay-' + ons.slice().sort().join('-'), label: 'Gọi bạn chữ về nắm tay với h', skill: 'tv.phudoi', at: A, gap: 7, bins: ons.map(o => ({ id: o, html: '', build: nhom(o[0], CO[o[0]]) })), items: ons.map(o => { const [w, e] = one(TU[o]); return { on: o, bin: o, w, html: e }; }),
          ask: PH.call, show: it => { hh.fol = 4; return m.say(it.w); }, explain: it => [PH.notyet, ex(it.on)], brief: it => join(it.on),
          placed: async it => { hh.fol = 0; const x = P.x - A.x, z = P.z - A.z; await hh.go(x + 2.3, z - 1.1, 350, 1); const w = m.label(`<div class="CT-c">${it.html}</div>`, { x: P.x + 1, y: 4.6, z: P.z - 1 }, { far: 300, ref: 20 }); bay.push(w); await Promise.all([m.say(join(it.on)), unlock()]); w.remove(); } });
        hh.remove();

        await drums('d1', one(DRUM[1]), '', []); open();
        // suối chảy ra từ trong sách, bắc sẵn một cây cầu hẹp
        const suoi = prop(p => { p.slab(0, 4.4, 4.6, 9.4, '#58bdf2', .1); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) p.ball(s * 2.45, .1, .2 + i * 1.2, .42 + (i % 3) * .1, i % 2 ? '#cfc6b8' : '#b3aaa0', { seg: 7, sy: .6 }); for (let i = 0; i < 6; i++) p.part(-1.4 + (i % 3) * 1.4, .13, i * 1.5, q => q.slab(0, 0, .8, .16, '#ffffff', .02), (g, t) => { g.position.z = (i * 1.5 + t * 1.6) % 8.6 + .2; }); }, 0, 0, -6.9, { shadow: false });
        const cau = prop(p => { for (let i = 0; i < 9; i++) p.box(-3.4 + i * .85, .62 + (1 - (i - 4) ** 2 / 16) * .5, 0, .8, .2, 1.5, i % 2 ? '#c98a4b' : '#dba062', { rz: -(i - 4) * .06 }); for (const s of [-1, 1]) for (const x of [-3.4, 3.4]) p.cyl(x, .2, s * .75, .12, 1.7, '#8a5a34', { seg: 7 }); }, 0, 0, -3.6, { shadow: false }); suoi.g.scale.z = .01; cau.g.scale.setScalar(.01);
        const de = ban(goat('den'), 0, -7, { yaw: 0 }), tr = ban(goat('trang'), 0, -7), Z = -3.6, H = 1.15, XD = [-5.4, -.85, 5.4], XT = [5.4, .85, -5.4];
        const co = prop(p => { for (let i = 0; i < 14; i++) p.cone((i % 5) * .8 - 1.6, 0, Math.floor(i / 5) * .8 - .8, .22, 1.1 + (i % 3) * .3, i % 2 ? '#57c063' : '#8be06a', { seg: 5 }); for (const x of [-1.2, .6]) p.ball(x, 1.2, .5, .2, '#ffd23f', { seg: 7 }); }, 9.4, 0, -4.6, { shadow: false });
        const nha = prop(p => { p.soft(0, 0, 0, 3, 2.3, 2.4, '#ffe3b0', { b: .1 }); p.roof(0, 2.25, 0, 3.1, 1.5, 3.8, '#e2574c', { ry: PI / 2 }); p.box(0, 0, 1.2, .95, 1.6, .1, '#8a5a34'); p.ball(-1, 1.3, 1.2, .32, '#8fd9ff', { seg: 10, sz: .2 }); }, -9.4, 0, -5.2, { shadow: false }), ba = ban({ ...goat('trang'), glasses: true, s: 1 }, -8.6, -2.6); void co; void nha;
        await scene([0, 1.8, -3, 17, .26], async () => {
          await Promise.all([m.tween(700, u => { suoi.g.scale.z = Math.max(.01, u); }), m.tween(700, u => { cau.g.scale.setScalar(Math.max(.01, u)); }), de.go(-5.4, Z, 900, 3), tr.go(5.4, Z, 900, 3)]); de.yaw = PI / 2; tr.yaw = -PI / 2;
          noise(de.move(A.x - 4, .5, A.z + Z, 900)); await m.say(TC.den); noise(tr.move(A.x + 4, .5, A.z + Z, 900)); await m.say(TC.trang); de.yaw = PI / 2; tr.yaw = -PI / 2;
        });
        const hoi = Math.random() < .5; await m.choose({ key: hoi ? 'ai-co' : 'ai-ba', label: hoi ? TC.aco : TC.aba, at: A, gap: 8.4, shot: { y: 2.4, dist: 17, pitch: .36 }, options: [['den', '🐐', hoi], ['trang', '🐐', !hoi]].map(([id, , ok]) => ({ id, ok, html: `<span style="font-size:54px">${id === 'den' ? '⚫' : '⚪'}</span>`, y: 4.6, build: p => p.at(0, .1, -1, 0, q => head(q, id), 1.15) })), ask: hoi ? TC.aco : TC.aba, explain: () => [TC.no, hoi ? TC.den : TC.trang], brief: () => (hoi ? TC.den : TC.trang) });

        // gặp nhau giữa cầu, không ai nhường: rơi tõm
        await scene([0, 1.6, -3.4, 13, .24], async () => {
          await Promise.all([de.move(A.x - .85, H, A.z + Z, 700), tr.move(A.x + .85, H, A.z + Z, 700), m.say(TC.gap)]);
          const tell = noise(m.say(TC.huc)); for (let i = 0; i < 2; i++) { await Promise.all([de.move(A.x - 1.7, H, A.z + Z, 260), tr.move(A.x + 1.7, H, A.z + Z, 260)]); await Promise.all([de.move(A.x - .6, H, A.z + Z, 160), tr.move(A.x + .6, H, A.z + Z, 160)]); note(300, .15, 'square', .2, 120); }
          de.spin = 9; tr.spin = -9; await Promise.all([de.move(A.x - 1.2, -.9, A.z - 1.2, 700, 3), tr.move(A.x + 1.2, -.9, A.z - 1.2, 700, 3)]); splash(-1.2, -1.2); splash(1.2, -1.2); de.spin = tr.spin = 0; de.yaw = tr.yaw = 0; await tell;
          const la = [de, tr].map(r => prop(p => { p.ball(0, 0, 0, .6, '#57c063', { seg: 10, sy: .25 }); p.ball(0, .2, 0, .2, '#ff9ec4', { seg: 7 }); }, r.x - A.x, 2.15, r.z - A.z, { shadow: false })); await m.nap(1300); la.forEach(l => l.remove());
        });
        const st = { den: 1, trang: 1 }, put = (ms = 500) => { const y = k => (st[k] === 1 ? H : 0); de.yaw = PI / 2; tr.yaw = -PI / 2; return Promise.all([de.move(A.x + XD[st.den], y('den'), A.z + (st.den === 2 ? Z + 2.4 : Z), ms, .6), tr.move(A.x + XT[st.trang], y('trang'), A.z + (st.trang === 2 ? Z + 2.4 : Z), ms, .6)]); };
        const buoc = async k => { const o = k === 'den' ? 'trang' : 'den'; if (st[k] === 1) st[k] = st[o] === 1 ? 0 : 2; else if (st[k] === 0) st[k] = st[o] === 1 ? 1 : 2; else return; note(k === 'den' ? 180 : 330, .3, 'sawtooth', .12, 150); await put(); }; await put(300);
        await m.make({ key: 'nhuong', label: 'Giúp hai dê nhường nhau qua cầu', at: A, okAt: [8.6, 3.6], shot: { y: 2, dist: 20, pitch: .42, z: -.6 },
          build: a => { a.pad(-5.7, 1, '⚫🐐', () => buoc('den'), { y: 2.4, color: '#8d86a8' }); a.pad(5.7, 1, '⚪🐐', () => buoc('trang'), { y: 2.4, color: '#ffffff' }); },
          check: () => (st.den === 2 && st.trang === 2) || (st.den === 1 && st.trang === 1 ? 'stuck' : 'notYet'), reset: () => { st.den = st.trang = 1; noise(put(300)); }, wrong: () => { st.den = 0; noise(put(60)); }, solve: async fast => { for (const k of ['den', 'trang', 'den']) { await buoc(k); if (!fast) await m.nap(500); } },
          ask: TC.cross, explain: c => (c === 'notYet' ? [TC.notYet, TC.stuck] : TC.stuck), brief: () => TC.yield, after: TC.both });
        de.anim = tr.anim = 'cheer'; ba.anim = 'cheer'; await Promise.all([m.tween(600, u => { suoi.g.scale.z = Math.max(.01, 1 - u); }), m.tween(600, u => { cau.g.scale.setScalar(Math.max(.01, 1 - u)); })]); suoi.remove(); cau.remove(); co.remove(); nha.remove(); de.yaw = -.5; tr.yaw = ba.yaw = .5; noise(de.move(A.x + 9.4, 0, A.z + 1.6, 800, 1)); noise(tr.move(A.x - 7.6, 0, A.z + 2.4, 800, 1)); await ba.move(A.x - 10, 0, A.z + 1.4, 800, 1);

        await xep('xep-de', [[TC.gap, '', p => tranhDe(p, 'gap')], [TC.huc, '', p => tranhDe(p, 'huc')], [TC.both, '', p => tranhDe(p, 'both')]], { gap: 7 });
        const ids = some(['gau', 'tho', 'meo', 'khi'], 3), cho = G.shuffle(['buc', 'hop', 'cay']); await stageUp('sap-' + cho.join('-'), ids.map((id, i) => [id, cho[i], SPOT[cho[i]][0]]), (it, g) => { g.anim = 'wave'; });
        [...all].forEach(r => { r.anim = 'cheer'; }); await scene([0, 2, -3, 19, .34], () => m.nap(1200)); cam(0, 2, -3, 19, .34);
        return;
      }

      // =================================================================== MỨC 2: Cóc lên cổng trời
      if (lv === 2) {
        khoa = [2.9].map(lock); C.sky({ bg: '#ffd9a0', fog: '#ffd9a0', sun: '#ffcf80', sunI: 2.1, hemi: '#ffe9cc', hemiI: 2 });
        const on = one(Object.keys(GHEP)), [tu, hinh] = one(GHEP[on]), CH = {}, CHO4 = [['#4fb3e8', -7.6, -3.6], ['#57c063', -2.6, -4.4], ['#ff9428', 2.6, -4.4], ['#b46cf0', 7.6, -3.6]];
        G.shuffle([...on, ...some([...'cntkpgmbl'].filter(x => !on.includes(x) && !KHAC[on].includes(x)), 2)]).forEach((c, i) => { CH[c] = CHO4[i]; }); const F = {}, slot = [null, null], SX = [-2, .35]; for (const c in CH) F[c] = ban(chu(c, CH[c][0]), CH[c][1], CH[c][2] - 1.1);
        const o = prop(p => { for (const x of SX) { p.slab(x, 0, 2.1, 1.5, '#ffffff', .1); p.slab(x, 0, 1.8, 1.2, '#ffd97a', .13); } p.box(3, .1, -.1, 2.9, 2, .3, '#7b2f4a'); p.sign(3, .15, .1, tu.slice(2), { w: 2.7, h: 1.8, bg: 'none', fg: '#ffffff', board: false }); p.sign(5.7, .2, 0, hinh, { w: 2, h: 2, bg: '#fff6e2' }); }, 0, 0, .3, { shadow: false });
        const vao = async c => { const i = slot.indexOf(c); if (i >= 0) { slot[i] = null; await F[c].go(CH[c][1], CH[c][2] - 1.1, 350, 1.6); return; } const j = slot.indexOf(null); if (j < 0) { note(140, .2, 'square', .15, 90); await F[c].move(F[c].x, 0, F[c].z, 250, 1); return; } slot[j] = c; await F[c].go(SX[j], .3, 400, 2); }, ve = () => { slot[0] = slot[1] = null; for (const c in CH) noise(F[c].go(CH[c][1], CH[c][2] - 1.1, 300, 1)); };
        await m.make({ key: 'viet-' + on, label: `Ghép hai chữ: ${on} (${tu})`, skill: 'tv.phudoi', at: A, okAt: [8, 3.4], shot: { y: 2.2, dist: 19, pitch: .4, z: -.6 }, build: a => { for (const c in CH) a.pad(CH[c][1], CH[c][2] + .9, '', () => vao(c), { color: CH[c][0] }); },
          check: () => { const s = slot.join(''); return s === on || (s === on[1] + on[0] ? 'turn' : 'bad'); }, reset: ve, wrong: () => { slot[0] = on[1]; slot[1] = on[0]; noise(F[on[1]].go(SX[0], .3, 60)); noise(F[on[0]].go(SX[1], .3, 60)); }, solve: async () => { ve(); await m.nap(350); await vao(on[0]); await vao(on[1]); },
          ask: again => m.say(again ? [tu, PH.make] : [PH.make, tu]), explain: c => (c === 'turn' ? PH.turn : [PH.notyet, ex(on)]), brief: () => join(on), after: [join(on), tu] });
        for (const c in F) F[c].remove(); o.remove(); await unlock();
        const big = prop(p => trong(p, 1.7, 1.7), 0, 12, -2.4, { sr: 1.8 }); open(); const coc = ban(TOAD, 0, -7), cua2 = ban(crab, 0, -7), ong = ban(bee, 0, -7, { fly: 1 }), cop = ban(TIGER, 0, -7), doan = [coc, cua2, ong, cop];
        await scene([0, 1.8, -2, 15, .27], async () => {
          noise(big.move(A.x, 0, A.z - 2.4, 700).then(() => note(80, .6, 'sine', .6, 40))); await Promise.all(doan.map((r, i) => r.go([-3.6, 3.4, 6.2, -6.4][i], [-1.6, -1.6, -2.4, -2.6][i], 1000, 2.5))); await m.say(TC.han); doan.forEach(r => { r.anim = 'cheer'; }); await m.say(TC.ru); doan.forEach(r => { r.anim = 'idle'; });
        });
        big.remove(); m.carry({ build: p => trong(p, .95, .9) }); doan.forEach((r, i) => { r.fol = 6 + i * 6; });
        // ---- cổng trời dựng ở khu bên cạnh
        const nb = C.blocks.post, T0 = { x: nb.x, z: nb.z + 8 }; A.x = T0.x; A.z = T0.z;
        const dong = [prop(p => { p.slab(0, 0, 21.5, 11, '#d9a760', .05); for (let i = 0; i < 26; i++) p.slab(-10 + (i * 3.7) % 20, -4.8 + (i * 2.3) % 9.6, i % 2 ? 1.7 : .12, i % 2 ? .12 : 1.5, '#a87438', .07, { ry: i }); }, 0, 0, 2.2, { shadow: false }), prop(p => { p.slab(0, 0, 21.5, 11, '#7ed957', .07); for (let i = 0; i < 5; i++) p.slab(0, -4.4 + i * 2.2, 21, .5, '#5fbf4a', .09); for (let i = 0; i < 40; i++) { const x = -10 + (i % 10) * 2.2, z = -4.6 + Math.floor(i / 10) * 3; p.cone(x, 0, z, .28, 1, i % 2 ? '#3fae4a' : '#a4e86b', { seg: 5 }); if (i % 4 === 0) p.ball(x + .7, .5, z, .24, ['#ff7a9c', '#ffd23f', '#ffffff'][i % 3], { seg: 7 }); } }, 0, 0, 2.2, { shadow: false })]; dong[1].g.visible = false;
        prop(p => { for (const s of [-1, 1]) { p.cyl(s * 5, 0, 0, .6, 5.6, '#ffffff', { seg: 14 }); p.cyl(s * 5, 5.4, 0, .85, .4, GOLD, { seg: 14 }); p.at(s * 7.6, 0, -.6, 0, q => cloud(q, 1.1, s > 0 ? '#eaf6ff' : '#ffffff')); } p.box(0, 5.7, 0, 12, .7, 1.1, '#e2403a'); p.roof(0, 6.35, 0, 2.4, 1.4, 13.4, GOLD, { ry: PI / 2 }); p.sign(0, 5.35, .62, 'CỔNG TRỜI', { w: 5.4, h: 1.2, bg: '#7b2f4a', fg: '#ffe9a0' }); }, 0, 0, -8, { shadow: false });
        const voi = prop(p => { p.at(0, 0, 0, 0, q => cloud(q, 1.35, '#dfeaff')); p.cyl(0, -.7, 1.2, .3, 1, '#aeb8cc', { seg: 10 }); p.cyl(0, .2, 1.2, .12, .8, '#aeb8cc', { seg: 7 }); for (const r of [0, PI / 2]) p.box(0, .95, 1.2, 1.5, .2, .26, '#e2403a', { ry: r }); }, 0, 8.4, -6.4, { shadow: false });
        await m.go(A, { say: N.go, icon: '⛅', r: 4.5 }); m.carry(null); doan.forEach((r, i) => { r.fol = 0; r.x = r.g.position.x; r.z = r.g.position.z; noise(r.go([-4, -11.4, 11.4, -11][i], [1.8, 1, 1, 4.4][i], 700)); }); await m.nap(700);      // đứng dạt hai bên, không che chỗ nấp

        const NAP = { chum: [-8, -3.4, chum], cua: [0, -4.4, cua], may: [8, -3.4, may] }, AI = { cua: cua2, ong, cop };
        // Cóc bày mưu: mỗi chỗ nấp hiện ra kèm lời kể (đọc trong ask để nghe xong là làm ngay)
        const show = { chum: prop(chum, -8, 0, -3.4, { shadow: false }), cua: prop(cua, 0, 0, -4.4, { shadow: false }), may: prop(may, 8, 0, -3.4, { shadow: false }) };
        await scene([0, 2, -2, 19, .32], async () => { noise(coc.go(-3.9, .6, 500, 1)); cam(-6, 1.8, -3, 12, .28); await m.say(TC.cua); cam(0, 1.8, -4, 12, .28); await m.say(TC.ong); cam(6, 1.8, -3, 12, .28); await m.say(TC.cop); }); Object.values(show).forEach(r => r.remove()); let cur = null;
        await m.sort({ key: 'nap', label: 'Cua, Ong, Cọp nấp ở đâu?', keep: true, bins: Object.keys(NAP).map(id => ({ id, html: '', build: NAP[id][2], at: { x: A.x + NAP[id][0], z: A.z + NAP[id][1] } })), items: [['cua', 'chum', TC.qcua, TC.cua], ['ong', 'cua', TC.qong, TC.ong], ['cop', 'may', TC.qcop, TC.cop]].map(([id, bin, q, s]) => ({ id, bin, q, s })),
          ask: () => { san(); cam(0, 2, -.5, 21, .42); C.pal.spot = { x: A.x + 4.5, z: A.z + 6 }; return m.say([]); }, show: it => { m.carry(null); cur = AI[it.id]; cur.fol = 5; return m.say(it.q); }, explain: it => [TC.nohide, it.s], brief: it => it.s,
          placed: async it => { const g = cur, [x, z] = NAP[it.bin]; g.fol = 0; g.x = g.g.position.x; g.z = g.g.position.z; await g.go(x + (it.bin === 'cua' ? .9 : 0), z - (it.bin === 'chum' ? .9 : it.bin === 'cua' ? 1.7 : 2.2), 600, 2.6, it.bin === 'chum' ? .95 : it.bin === 'cua' ? 0 : .5); } });
        const cho = { chum: prop(chum, -8, 0, -3.4, { shadow: false }), cua: prop(cua, 0, 0, -4.4, { shadow: false }), may: prop(may, 8, 0, -3.4, { shadow: false }) };

        await drums('d2', one(DRUM[2]), TC.trong, [coc]);
        // Thần Sét lao ra đuổi Cóc, rồi bị cả hội đuổi lại
        const god = ban(GOD, 0, -7, { y: 6 }), chop = () => { C.sky({ bg: '#ffffff', hemiI: 3.4 }); note(60, .8, 'sawtooth', .3, 30); setTimeout(() => { if (C.busy) C.sky({ bg: '#8f9fd0', fog: '#8f9fd0', hemiI: 1.9, sunI: 1.3 }); }, C.auto ? 30 : 140); };
        await scene([0, 2, -2.2, 19, .33], async () => {
          chop(); await god.move(A.x, 0, A.z - 1.6, 600); const tell = noise(m.say(TC.set)); for (const [x, z] of [[5, -.6], [4, 2.6], [-4, 2.6], [-5, -.4], [-5.6, 1.6]]) await Promise.all([coc.go(x, z, 420, 1.3), m.nap(130).then(() => god.go(x * .7, z * .7 - .7, 420, .5))]); await tell;
          const t2 = noise(m.say(TC.thua)); cua2.anim = cop.anim = 'cheer'; await god.go(0, -.2, 350, .5); await cua2.move(A.x - 1.8, 0, A.z + .4, 450, 3); note(500, .2, 'square', .2, 250); god.spin = 14; await cop.move(A.x + 2.4, 0, A.z + .8, 450, 3); note(110, .6, 'sawtooth', .3, 70); await ong.move(A.x + .6, 1.6, A.z + .2, 350, 2); splash(0, 0, 8);
          await god.move(A.x, 0, A.z, 380, 3.4); await god.move(A.x + 1.8, 0, A.z - 5, 380, 2.4); await god.move(A.x + 1.8, 0, A.z - 5, 380, 1.6); god.spin = 0; god.yaw = 0; god.tilt = 1.45; await god.move(A.x + 1.8, .55, A.z - 5.6, 200); await t2;
          for (const [r, x, z] of [[coc, -9.8, -.4], [cua2, -8.6, -5.4], [cop, 9.4, -4.8], [ong, 9.8, -.6]]) { r.move(A.x + x, 0, A.z + z, 500, 1); r.yaw = 0; }
        });
        Object.values(cho).forEach(r => r.remove());
        await m.choose({ key: 'vi-sao-thua', label: TC.qthua, at: A, gap: 9, shot: { y: 2.4, dist: 18, pitch: .4 }, options: [{ ok: true, html: '<span data-gk="0">🐸🐝🦀🐯</span>', y: 2.6 }, { ok: false, html: '<span data-gk="1">😴💤</span>', y: 2.6 }].map((x, i) => ({ ...x, s: i ? TC.a2 : TC.a1 })), ask: async () => { await m.say(TC.qthua); await docNhan(G.shuffle([[0, TC.a1], [1, TC.a2]])); }, explain: () => [TC.no, TC.thua], brief: () => TC.a1, after: TC.a1 });
        god.tilt = 0; noise(god.move(A.x + 8.8, 0, A.z - 5, 500, 1)); [coc, cua2, cop, ong].forEach((r, i) => noise(r.move(A.x + [-9.6, -7.4, -4.6, 5.6][i], 0, A.z - 6.2, 500, 1)));

        let len2 = 0; const bay = [], CON = { vit, ga, ong: bee, tho, rua, meo }; const dung = some(['vit', 'ga', 'ong'], 3), sai = some(['tho', 'rua', 'meo'], 2), SP = some([[-7.6, -2.6], [-3.6, -1], [.2, -3], [4, -1], [7.8, -2.6]], 5);
        await m.collect({ key: 'canh-' + sai.slice().sort().join('-'), label: 'Câu đố: ' + CANH, skill: 'tv.vandieu', at: A, shot: { x: A.x, z: A.z - 2.2, y: 3, yaw: 0, dist: 21, pitch: .36 }, spots: SP.map(([x, z]) => ({ x: A.x + x, z: A.z + z })), items: [...dung.map(k => ({ k, ok: true })), ...sai.map(k => ({ k, ok: false }))].map(x => ({ ...x, html: '', build: CON[x.k] })),
          ask: again => m.say(again ? CANH : [N.tap, CANH]), explain: [N.wings, CANH], brief: N.wings,
          found: async it => { const s = m._last, r = ban(CON[it.k], s.x - A.x, s.z - A.z); bay.push(r); note(500 + len2 * 120, .3, 'triangle', .25, 900); r.yaw = 0; const x = -1.9 + len2++ * 1.9; await r.move(A.x + x, 7.3, A.z - 4.6, 900, 1.5); } });
        // mở vòi: mưa thật, ruộng xanh, Thần Sét cũng đi tắm mưa
        const mua = prop(p => { for (const s of [0, 1]) p.part(0, 0, 0, q => { for (let i = 0; i < 70; i++) q.box(-11 + (i * 5.3) % 22, (i * 3.1) % 9, -7 + (i * 4.7) % 14, .07, .75, .07, i % 2 ? '#bfe8ff' : '#58bdf2', { flat: 1 }); }, (g, t) => { g.position.y = 9 - (t * 11 + s * 9) % 18; }); }, 0, 0, 0, { shadow: false });
        await scene([0, 3.2, -2, 21, .3], async () => {
          C.sky({ bg: '#8fb4d8', fog: '#8fb4d8', hemi: '#dcecff', hemiI: 2, sunI: 1.3 }); splash(0, -4.6, 12); [coc, cua2, cop, ong, god, ...bay].forEach(r => { r.anim = 'cheer'; }); noise(god.go(3.4, -1, 800, 1).then(() => { god.anim = 'cheer'; })); noise(coc.go(0, -1.6, 800, 1).then(() => { coc.anim = 'cheer'; })); await m.say(TC.mua); dong[0].g.visible = false; dong[1].g.visible = true; await m.say(TC.xanh);
        });
        mua.remove(); C.sky(C.DAY);
        // cả đoàn đứng dạt sang hai bên để bé kể lại truyện
        await Promise.all([[coc, -11, -1], [cua2, -11.4, -4.2], [cop, 11, -3.8], [ong, 11.4, 2.6], [god, 11, -.6], [bay[0], -10.8, 2.4], [bay[1], -9.6, 4.8], [bay[2], 9.8, 5]].map(([q, x, z]) => { q.anim = 'idle'; q.yaw = 0; return q.move(A.x + x, 0, A.z + z, 700, 1); }));
        await xep('xep-coc', [[TC.ru, '<span style="font-size:46px;line-height:1.15;text-align:center">🐸🦀<br>🐝🐯</span>'], [TC.trong, '🥁'], [TC.thua, '⚡😖'], [TC.mua, '🌧️']].map(x => [...x, null]), { gap: 5.6, shot: { y: 2.2, dist: 21, pitch: .4 } });
        for (const [q, x, z] of [[coc, 0, -1.6], [god, 3.4, -1], [cua2, -7.4, -4.6], [cop, -4.4, -4.6], [ong, 6.4, -4]]) { q.anim = 'cheer'; noise(q.move(A.x + x, 0, A.z + z, 700, 1)); } bay.forEach(q => { q.anim = 'cheer'; });
        prop(p => { ['#ff6b6b', '#ffb52e', '#ffe14d', '#57c063', '#4fb3e8', '#8a6cf0'].forEach((c, i) => p.ring(0, 0, 0, 10.6 - i * .55, .29, c, { seg: 40 })); }, 0, 0, -9.4, { shadow: false }); bay.forEach((r, i) => noise(r.move(A.x - 6 + i * 2.2, 0, A.z + 1, 900, 1))); C.freeze(true); cam(0, 3.6, -2.4, 22, .27); await m.nap(700); C.freeze(false);
        return;
      }

      // =================================================================== MỨC 3: cây khế
      khoa = [1.2, 2.9, 4.6].map(lock); const [x1, x2, l1, l2, t1, t2] = one(LUAT), nhieu = Math.random() < .5; S.to = 0;
      
      const items = [...some(t1, nhieu ? 2 : 1).map(w => [...w, 0]), ...some(t2, nhieu ? 1 : 2).map(w => [...w, 1])].map(([w, e, i]) => ({ w, bin: i ? x2 : x1, i, html: `${e}<span style="font-size:46px;line-height:1.25;font-weight:900;white-space:nowrap;color:#2b2140">…<b style="color:#e0560a">${w[(i ? x2 : x1).length]}</b>${w.slice((i ? x2 : x1).length + 1)}</span>` }));      // chữ cam đứng sau mách cách viết, như trò cũ
      await m.sort({ key: 'luat-' + x1 + '-' + x2, label: `Viết ${x1} hay ${x2}`, skill: 'tv.phudoi', at: A, gap: 9, shot: { y: 2.6, dist: 18, pitch: .42 }, bins: [{ id: x1, html: '', build: nhom(x1, '#4fb3e8') }, { id: x2, html: '', build: nhom(x2, '#57c063') }], items, ask: PH.spell, show: it => m.say(it.w), explain: it => (it.i ? l2 : l1), brief: it => (it.i ? l2 : l1), placed: () => unlock() }); open();

      const cayK = prop(caykhe, 8.4, 0, -5, { sr: 2 }), em = ban({ kind: 'kid', top: '#8a6bd8', bottom: '#5b4a8f', hat: 'straw', hatColor: '#57c063', s: 1.1 }, 5.6, -3.4), anh = ban({ kind: 'man', top: '#e2403a', bottom: '#7b2f4a', hat: 'top', hatColor: '#4a2f6b', s: 1.2 }, -5.4, -3.4); let chim = ban(BIRD, 14, -5, { y: 9, sr: 2, yaw: -PI / 2 });
      await scene([1, 2.2, -3.2, 17, .28], async () => {
        anh.anim = 'cheer'; em.anim = 'wave'; await m.say(TC.khe); anh.anim = 'idle'; noise(anh.go(-13, -3, 1500)); cam(5, 2.6, -4, 14, .26); const toi = chim.move(A.x + 3, 0, A.z - 4.2, 1500).then(() => { chim.yaw = .5; }); await Promise.all([toi, m.say(TC.chim)]); chim.yaw = 0; await Promise.all([chim.move(A.x, 0, A.z - 1, 900, 1.5), m.say(TC.hua)]);
      });
      // chim chở bé và em bay một vòng; lúc bay thì sân biến thành biển
      const bien = prop(p => { p.slab(0, 0, 23, 17, '#3fb3ef', .06); for (let i = 0; i < 22; i++) p.part(-10.5 + (i * 4.3) % 21, .1, -8 + (i * 3.7) % 16, q => q.slab(0, 0, 1.4, .18, '#d8f3ff', .02), (g, t) => { g.position.x = -10.5 + (i * 4.3 + t * .5) % 21; }); p.cyl(0, -.2, 3.6, 6.2, .4, '#ffe3a0', { seg: 28 }); p.cyl(0, -.2, 3.6, 6.8, .32, '#fff1c9', { seg: 28 }); p.at(-9.2, 0, 4.6, 0, q => { q.cyl(0, -.2, 0, 1.8, .5, '#ffe3a0', { seg: 16 }); q.cyl(0, .2, 0, .26, 3.6, '#b58350', { seg: 7, rz: -.1 }); for (let i = 0; i < 6; i++) q.ball(.35 + cos(i * 1.047) * 1.1, 3.9, sin(i * 1.047) * 1.1, 1.2, '#4fb84a', { sy: .16, sz: .4, ry: -i * 1.047, rz: -.25, seg: 8 }); }); }, 0, 0, 0, { shadow: false }); bien.g.visible = false;
      const HR = () => (C.hero && C.hero.a ? C.hero.a.root : null), bay = { on: false, u: 0, y: 0 };
      tick(t => { if (!bay.on) return; const a = -PI / 2 + bay.u * 2 * PI, R = 9, h = sin(bay.u * PI) ** .7 * 10, x = A.x + cos(a + PI) * R * sin(bay.u * PI), z = A.z + 1 + sin(a) * R * sin(bay.u * PI); const dx = x - chim.x, dz = z - chim.z; if (hyp(dx, dz) > .01) chim.yaw = Math.atan2(dx, dz); chim.x = x; chim.z = z; chim.g.position.set(x, h + .14, z); for (const [r, k] of [[HR(), .35], [em.g, -.85]]) if (r) { r.position.set(x + sin(chim.yaw) * k, h + 2.75, z + cos(chim.yaw) * k); r.rotation.y = chim.yaw; } em.x = x; em.z = z; em.yaw = chim.yaw; m.shot({ x, y: h + 2.6, z, yaw: 0, dist: 15, pitch: .22 }); void t; });
      C.pal.spot = { x: A.x + 3, z: A.z + 5.6 }; await m.go({ x: A.x, z: A.z - 1 }, { icon: '🪶', r: 3 }); C.freeze(true); san(); cam(0, 3, -1, 15, .22); bay.on = true; bay.u = 0; note(300, 1.4, 'sine', .15, 900); const ke = noise(m.say(TC.dao));
      await m.tween(6200, u => { bay.u = u; if (u > .5 && !bien.g.visible) { bien.g.visible = true; cayK.g.visible = false; anh.g.visible = false; } }); await ke; bay.on = false; chim.x = A.x + 9; chim.z = A.z - 5; chim.g.position.set(chim.x, .14, chim.z); chim.yaw = -.5; em.x = A.x - 6.6; em.z = A.z + 3.4; em.anim = 'idle'; P.x = A.x; P.z = A.z + 3; em.g.position.set(em.x, .14, em.z); em.yaw = 0; m.shot(null); while (P.frozen) C.freeze(false);

      const dao = prop(p => { p.cyl(0, -.3, 0, 3.6, 1, '#ffe3a0', { seg: 22, r2: 2.9 }); p.at(0, .6, 0, 0, q => vang(q, 9), 1.5); p.at(-2, .5, .6, .4, q => vang(q, 5), .8); p.at(2, .5, .6, 1.2, q => vang(q, 5), .8); }, 0, -3, -7.2, { shadow: false }), Q = one(Object.keys(CHAIN)), CH3 = CHAIN[Q]; let xong = 0;
      await m.order({ key: 'noicau-' + Q, label: 'Xếp câu đồng dao: ' + CH3.l[0], skill: 'tv.vandieu', at: A, gap: 6.8, shot: { y: 2, dist: 19, pitch: .42 }, items: CH3.a.map((e, i) => ({ html: `<span data-gk="${i}">${e}</span>`, pos: i, y: 2.6, build: p => { p.cyl(0, -.1, 0, 2.05, .3, '#9a93ad', { seg: 9 }); } })), ask: async () => { await m.say([CH3.l[xong], DD.next]); let con = [0, 1, 2].filter(i => i >= xong); const dung = con.join(''); for (let t = 0; t < 30 && con.length > 1 && con.join('') === dung; t++) con = G.shuffle(con); await docNhan(con.map(i => [i, CH3.l[i + 1]])); }, explain: (it, k) => [CH3.l[k], DD.tail, CH3.tail[k]], brief: (it, k) => CH3.l[k + 1],
        placed: async (it, k) => { xong = k + 1; noise(dao.move(A.x, -2 + k, A.z - 7.2, 600)); splash((k - 1) * 2.4, -5.4, 6); await m.say(CH3.l[k + 1]); } });

      // túi nhỏ: xếp vàng vừa đủ
      const n = one([3, 4]); let k = 0; const tui = prop(p => {
        p.at(0, 0, 0, 0, q => { q.soft(0, 0, 0, 1.15 * n + .7, 2, 1.3, '#e08ac0', { b: .4 }); q.box(0, 1.55, .05, 1.15 * n + .5, .2, 1.36, '#ffcf33'); for (const s of [-1, 1]) q.ball(s * (.58 * n + .4), 1.75, 0, .32, '#b65a94', { seg: 8 }); });
        for (let i = 0; i < n + 2; i++) { const inn = i < n, x = inn ? (i - (n - 1) / 2) * 1.15 : (i - n - .5) * 1.4; if (inn) p.at(x, .8, .62, 0, q => { q.cyl(0, 0, 0, .5, .1, '#7b2f4a', { rx: PI / 2, seg: 18 }); }); p.part(x, inn ? .8 : 2.35, inn ? .76 : 0, q => q.cyl(0, 0, -.1, .46, .2, i % 2 ? '#ffc21f' : GOLD, { rx: PI / 2, seg: 18 }), g => { g.visible = i < k; }); }
      }, 0, .1, -3.2, { sr: 2.4 });
      chim.x = A.x + 5.6; chim.z = A.z - 4.4; chim.g.position.set(chim.x, .14, chim.z); chim.yaw = -.35; const net = () => { const over = Math.max(0, k - n); chim.in.scale.set(1 + over * .1, 1 - over * .2, 1 + over * .1); }; const them = () => { if (k < n + 2) { k++; note(700 + k * 90, .2, 'triangle', .3); net(); } };
      await m.make({ key: 'tui-' + n, label: `Xếp vàng vừa đầy túi (${n} chỗ)`, skill: 'tv.nghehieu', at: A, okAt: [4.4, 4.2], shot: { y: 2, dist: 18, pitch: .4, z: -.6 }, build: a => { a.pad(-4, -.3, '🪙', them, { y: 2.6, color: GOLD }); a.pad(4, -.3, '↩️', () => { if (k) k--; net(); }, { y: 2.6, color: '#ffb98a' }); },
        check: () => k === n || (k > n ? 'heavy' : 'room'), reset: () => { k = 0; net(); }, wrong: () => { k = n + 2; net(); }, solve: async fast => { k = 0; while (k < n) { them(); if (!fast) await m.nap(500); } }, ask: TC.fill, explain: c => TC[c], brief: c => TC[c], after: TC.fly });
      const tuito = prop(p => { p.ball(0, 2, 0, 2.3, '#b0703c', { seg: 16, sy: .9 }); p.cyl(0, 3.6, 0, .9, .8, '#b0703c', { r2: 1.4, seg: 14 }); p.cyl(0, 3.6, 0, 1, .24, '#e2403a', { seg: 14 }); p.ball(.8, 1.4, 2, .5, '#ffcf33', { seg: 8, sz: .3 }); p.box(-.5, 1.8, 1.95, .9, .9, .12, '#4fb3e8', { rz: .2 }); p.at(0, 4.2, 0, 0, q => vang(q, 9), 1); }, -13, 0, -3.4, { sr: 2.4 });
      await scene([0, 2.4, -3, 18, .3], async () => {
        noise(tui.move(A.x - 2.4, 0, A.z + 4.6, 800, 2)); em.anim = 'cheer'; await m.say(TC.chia); em.anim = 'idle'; tui.remove(); anh.g.visible = true; anh.x = A.x - 12; anh.z = A.z - 3; await Promise.all([anh.move(A.x - 2.2, 0, A.z - 1.6, 1500), tuito.move(A.x - 5.4, 0, A.z - 3.4, 1500, 1), m.say(TC.to)]); anh.yaw = 0; anh.anim = 'cheer';
      }); anh.anim = 'idle'; chim.yaw = -.5; noise(chim.move(A.x + 10.4, 0, A.z - 6.6, 300)); noise(anh.move(A.x - 2.6, 0, A.z - 5.2, 300)); noise(tuito.move(A.x + .6, 0, A.z - 6, 300));
      await m.choose({ key: 'doan', label: TC.doan, at: A, gap: 9.4, shot: { y: 2.8, dist: 18, pitch: .38 }, options: [{ ok: true, html: '', build: p => { p.at(0, .1, -1, -.3, q => { q.cyl(0, 0, 0, 2.3, .16, '#58bdf2', { seg: 20 }); q.at(0, -.35, 0, 0, z => BIRD(z, 1), .6); q.ball(0, 2.5, -.7, 1.05, '#b0703c', { seg: 12 }); q.at(0, 3.2, -.7, 0, z => vang(z, 9), .7); }); } }, { ok: false, html: '', build: p => { p.at(0, 2.1, -1, .9, q => BIRD(q, 1), .6); for (const [x, y] of [[-2.6, 2.6], [-3, 3.3], [-2.4, 4]]) p.box(x, y, -1.2, 1.5, .16, .16, '#ffffff'); p.at(0, 1.6, -1.2, 0, q => cloud(q, .5)); } }], ask: () => m.say([TC.doan, ...G.shuffle([TC.d1, TC.d2])]), explain: () => TC.hint, brief: () => TC.d1 });
      await scene([0, 3, -3.4, 19, .28], async () => {
        chim.go(0, -4.6, 400, 1); await m.nap(420); chim.yaw = PI / 2; noise(anh.move(A.x - .7, 2.5, A.z - 4.6, 400, 2)); await tuito.move(A.x + 1.4, 2.4, A.z - 4.7, 400, 1); const tell = noise(m.say(TC.roi)); for (const h of [1.6, 1, 2.4]) { note(200, .3, 'sawtooth', .12, 300); await Promise.all([chim.move(A.x, h, A.z - 4.6, 420), anh.move(A.x - .7, 2.5 + h, A.z - 4.6, 420), tuito.move(A.x + 1.4, 2.4 + h, A.z - 4.7, 420)]); }
        chim.tilt = -.9; anh.spin = 12; noise(tuito.move(A.x + 5.6, -5, A.z - 1.4, 700, 3).then(() => tuito.remove())); await anh.move(A.x - 5.8, -1.1, A.z - 1.6, 700, 3.4); splash(-5.8, -1.6, 12); splash(5.6, -1.4, 12); chim.tilt = 0; anh.spin = 0; anh.yaw = .4; await tell;
        const phao = prop(p => { for (let i = 0; i < 10; i++) p.ball(cos(i * .628) * .95, 0, sin(i * .628) * .95, .36, i % 2 ? '#ffffff' : '#ff5d5d', { seg: 8, sy: .7 }); }, -5.8, .4, -1.6, { shadow: false }), ca = prop(p => { p.ball(0, 0, 0, .42, '#ff9428', { seg: 9, sz: 1.7, sy: .8 }); p.cone(0, 0, -.6, .4, .5, '#ff9428', { seg: 4, rx: PI / 2 }); eyes(p, .25, .16, .4, .12); }, -5.8, 2, -1.6, { shadow: false, ry: 1.3 }); noise(phao.move(A.x - 3.2, .5, A.z + 1.2, 1300)); noise(ca.move(A.x - 3.2, 2.1, A.z + 1.2, 1300)); await Promise.all([anh.move(A.x - 3.2, -.2, A.z + 1.2, 1300), m.say(TC.xin)]); phao.remove(); ca.remove(); await anh.move(A.x - 4, 0, A.z + 3.4, 400, 1);
      });
      bien.remove(); dao.remove(); cayK.remove(); anh.yaw = em.yaw = .5; await Promise.all([chim.move(A.x + 4.6, 0, A.z - 9.6, 600, 3), anh.move(A.x - 11, 0, A.z + .8, 600, 1), em.move(A.x - 9.2, 0, A.z + 3.2, 600, 1)]);

      // hội chia vàng: ba bạn vào chỗ, phải suy ra chứ lời kể không nói thẳng. Voi luôn vào hộp cuối cùng
      const [a1, a2] = some(['gau', 'tho', 'meo', 'khi'], 2), cd = G.shuffle(['buc', 'cay']);
      await stageUp('suy-' + cd.join('-'), [[a1, cd[0], SPOT[cd[0]][0]], [a2, cd[1], SPOT.hop[1]], ['voi', 'hop', KE.rest]], async (it, g) => { if (it.id !== 'voi') { g.anim = 'wave'; return; } G.sfx('pop'); await g.move(g.x, .9, g.z, 260, .8); g.tilt = .25; noise(m.nap(300)); await m.say(N.stuck); g.tilt = 0; }, undefined, TC.hoc);
      all.forEach(r => { r.anim = 'cheer'; }); C.freeze(true); cam(0, 2.4, -3, 20, .34); await m.nap(1200); C.freeze(false);
    },
    lines: () => {
      const names = [G.state && G.state.heroName].filter(Boolean); void names;
      return [...new Set([...Object.values(PH), ...Object.values(RULE), ...Object.values(DD), ...Object.values(KE), ...Object.values(TC), ...Object.values(N), CANH, ...Object.keys(TU).flatMap(o => [ex(o), join(o), ...TU[o].map(w => w[0])]), ...Object.keys(GHEP).flatMap(o => [ex(o), join(o), ...GHEP[o].map(w => w[0])]), ...LUAT.flatMap(l => [...l[4], ...l[5]].map(w => w[0])), ...Object.values(DRUM).flat().flatMap(s => [s + '.', cnt(len(s))]), ...Object.values(CHAIN).flatMap(c => [...c.l, ...c.tail]), ...Object.values(SPOT).flat(), ...Object.values(THU).map(t => t[0])])];
    },
  });

  // ba tranh của truyện hai chú dê: gặp nhau trên cầu, rơi xuống suối, cùng đứng trên cỏ
  function tranhDe(p, k) {
    p.at(0, .1, -1.1, 0, q => {
      if (k === 'both') { q.cyl(0, 0, 0, 2.1, .3, '#7ed957', { seg: 20 }); for (const s of [-1, 1]) { q.ball(s * .3, 3.55, 0, .36, '#ff5d7a', { seg: 9, sz: .5 }); q.box(s * .22, 3.02, 0, .5, .5, .3, '#ff5d7a', { rz: PI / 4 }); } }
      else { q.cyl(0, 0, 0, 2.1, .3, '#58bdf2', { seg: 20 }); if (k === 'gap') { for (let i = 0; i < 7; i++) q.box(-1.8 + i * .6, .85, 0, .54, .18, 1.3, i % 2 ? '#c98a4b' : '#dba062'); for (const s of [-1, 1]) q.cyl(s * 1.8, .2, .5, .11, 1.3, '#8a5a34', { seg: 6 }); } else for (let i = 0; i < 9; i++) { const a = i * PI / 4.5; q.ball(cos(a) * 1.7, .5 + (i % 3) * .5, sin(a) * 1.3, .24, i % 2 ? '#dff5ff' : '#ffffff', { seg: 6 }); } }
    });
    const y = { gap: 1.1, huc: -.15, both: .4 }[k]; for (const [s, id] of [[-1, 'den'], [1, 'trang']]) p.at(s * .92, y, -1, k === 'gap' ? -s * 1 : k === 'huc' ? s * .5 : 0, q => head(q, id), .62);
  }

  // đầu dê to để chọn: Dê Đen, Dê Trắng
  function head(p, id) { const c = id === 'den' ? '#4a4460' : '#fffaf2', d = id === 'den' ? '#d9d3ea' : '#e6d6c4'; p.cyl(0, 0, 0, .95, .5, id === 'den' ? '#ff9f43' : '#e2574c', { r2: .8, seg: 14 }); p.ball(0, 1.5, 0, 1.15, c, { seg: 16, sz: .95 }); p.ball(0, 1.2, .85, .58, id === 'den' ? '#7d7699' : '#ffe3ec', { seg: 11, sy: .8 }); p.ball(0, 1.4, 1.35, .16, INK, { seg: 7 }); eyes(p, .42, 1.85, .92, .25); for (const s of [-1, 1]) { p.cone(s * .5, 2.35, -.1, .28, 1.15, '#e9c98f', { seg: 8, rx: -.4, rz: -s * .25 }); p.ball(s * 1.25, 1.7, 0, .3, c, { seg: 8, sy: .55, sz: .6 }); } p.cone(0, .75, .95, .28, .8, d, { seg: 7, rx: PI }); }
})();


// Nhiệm vụ "Gói Quà không biết chờ": bé làm người giữ thời gian, đưa một gói quà có chân, lúc nào cũng nôn nóng, tới sinh nhật Sóc
// cho đúng tháng (vòng quay mười hai toa), đúng ngày (phố bảy nhà, mỗi đêm ngủ một nhà), đúng giờ (đồng hồ khổng lồ nằm dưới sân ga). Thay q_thang, q_lich, q_tauga.
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', RED = '#e23d4f', BLUE = '#1f78d1', GOLD = '#ffcf33', CREAM = '#fff6e2', NAVY = '#34406b', WOOD = '#b9774a';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle([...l]).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'toan.lich': 'Các thứ trong tuần, hôm qua, ngày mai', 'toan.thang': 'Mười hai tháng trong năm' });

  // ---------- kho câu của ba trò cũ, giữ nguyên văn
  const M = ['', 'một', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'], ALL = range(1, 12), m12 = m => ((m - 1) % 12 + 12) % 12 + 1;
  const thang = m => `Tháng ${M[m]}.`, nayThang = m => `Bây giờ là tháng ${M[m]}.`, sinh = m => `Sinh nhật Sóc vào tháng ${M[m]}.`;
  const DIP = { nm: { m: 1, e: '🎆', q: 'Ngày đầu năm mới dương lịch vào tháng mấy?', s: 'Năm mới dương lịch là ngày một tháng một.' }, tn: { m: 6, e: '🎈', q: 'Ngày Quốc tế Thiếu nhi vào tháng mấy?', s: 'Quốc tế Thiếu nhi là ngày một tháng sáu.' },
    qk: { m: 9, e: '<svg viewBox="0 0 100 100"><path d="M14 6V96" stroke="#2b2140" stroke-width="7" stroke-linecap="round"/><rect x="16" y="12" width="80" height="54" fill="#e3202b" stroke="#2b2140" stroke-width="4"/><path d="M56 21l4.5 13h14l-11 8.500 4 13.500-11.500-8-11.500 8 4-13.500-11-8.500h14z" fill="#ffe100"/></svg>', q: 'Ngày Quốc khánh vào tháng mấy?', s: 'Quốc khánh là ngày hai tháng chín.' }, gs: { m: 12, e: '🎄', q: 'Lễ Giáng Sinh vào tháng mấy?', s: 'Lễ Giáng Sinh ở tháng mười hai.' } };
  const CLUE = [{ d: 'gs', s: 1, t: 'Sinh nhật Sóc ngay sau tháng có Giáng Sinh.' }, { d: 'qk', s: 1, t: 'Sinh nhật Sóc ngay sau tháng có Quốc khánh.' }, { d: 'tn', s: -1, t: 'Sinh nhật Sóc ngay trước tháng có Quốc tế Thiếu nhi.' }, { d: 'nm', s: -1, t: 'Sinh nhật Sóc ngay trước tháng có Năm mới dương lịch.' }];
  const A = { how: 'Con chạm mũi tên để quay.', look: 'Con nhìn số trên toa nhé.', up: 'Mình tiến lên một tháng.', down: 'Mình lùi lại một tháng.', whyS: 'Con biết vì nó đứng ngay sau.', whyT: 'Con biết vì nó đứng ngay trước.', wrap: 'Hết tháng mười hai lại tới tháng một.', year: 'Một năm có mười hai tháng.', line: 'Con xếp bốn tháng tiếp theo nhé.', wait: 'Tháng này chưa tới lượt.', bday: 'Con quay tới tháng sinh nhật nhé.' };

  const D = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'], NO = ['2', '3', '4', '5', '6', '7', 'CN'], DC = ['#ff8a80', '#ffb74d', '#ffe04d', '#8fdc6a', '#5cc8ff', '#9aa5ff', '#e59bff'], m7 = i => (i + 14) % 7, SLUG = ['t2', 't3', 't4', 't5', 't6', 't7', 'cn'];
  const ten = i => cap(D[i]) + '.', nay = i => `Hôm nay là ${D[i]}.`, mai = i => `Ngày mai là ${D[i]}.`, qua = i => `Hôm qua là ${D[i]}.`;
  const B = { fix: 'Biển nhà rơi rồi. Con gắn lại theo thứ tự nhé.', fixW: 'Biển này chưa đúng chỗ.', from: 'Mình đọc lần lượt từ thứ Hai nhé.', week: 'Một tuần có bảy ngày.', mai: 'Ngày mai là thứ mấy?', qua: 'Hôm qua là thứ mấy?', two: 'Hai ngày nữa là thứ mấy?',
    maiR: 'Ngày mai là nhà ngay sau hôm nay.', quaR: 'Hôm qua là nhà ngay trước hôm nay.', twoR: 'Mình đi từng nhà, mỗi ngày một nhà.', isNow: 'Nhà này mới là hôm nay.', isMai: 'Nhà này mới là ngày mai.', isBef: 'Nhà này ở trước hôm nay.', isAft: 'Nhà này ở sau hôm nay.', far: 'Nhà này không ở sát hôm nay.', three: 'Nhà này cách hôm nay ba ngày.', sang: 'Buổi sáng, Mặt Trời vừa mọc.', toi: 'Buổi tối, Mặt Trời lặn, trăng lên.', whyM: 'Con biết vì ngày mai ở ngay sau hôm nay.', whyQ: 'Con biết vì hôm qua ở ngay trước hôm nay.', wrap: 'Hết Chủ nhật lại đến thứ Hai.', mid: 'Giữa hôm qua và ngày mai là hôm nay.' };

  const H = h => ({ h, half: false }), R = h => ({ h, half: true }), hop = (h, k) => (h - 1 + k + 12) % 12 + 1, vn = t => `${N[t.h]} giờ${t.half ? ' rưỡi' : ''}`, txt = t => `${t.h} giờ${t.half ? ' rưỡi' : ''}`, tid = t => t.h + (t.half ? 'r' : ''), EW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], en = t => C.EN(t.half ? `half past ${EW[t.h]}` : `${EW[t.h]} o'clock`);
  const E = { turn: 'Con quay kim đồng hồ tới giờ tàu chạy nhé.', runs: 'Tàu chạy lúc', first: 'Kim dài chỉ đúng rồi. Con chỉ quay kim ngắn màu đỏ thôi.', both: 'Con quay kim dài màu xanh trước, rồi quay kim ngắn màu đỏ.', swap: 'Con nhầm hai kim rồi. Kim ngắn màu đỏ mới chỉ giờ.', long: 'Kim dài màu xanh chưa đúng chỗ.', longO: 'Giờ đúng thì kim dài chỉ số mười hai.', longH: 'Giờ rưỡi thì kim dài chỉ số sáu.', now: 'Đồng hồ này đang chỉ', must: 'Kim ngắn phải chỉ đúng số', mid: 'Kim ngắn phải nằm giữa số', and: 'và số',
    at: 'Kim ngắn chỉ đúng số', past: 'Kim ngắn đi qua số', notyet: 'nhưng chưa tới số', notAt: 'Kim ngắn không chỉ số', yet: 'Kim ngắn chưa tới số', tip: 'Con nhìn đầu mũi tên màu đỏ nhé.', chose: 'Con chọn', so: 'Vậy đây là', which: 'Đồng hồ ở ga đang chỉ mấy giờ? Con chọn tàu chạy đúng giờ đó nhé.', go: 'Tu tu! Tàu chạy đúng giờ rồi!',
    isNow: 'Bây giờ là', later: 'Một giờ nữa tàu chạy. Con quay kim tới giờ tàu chạy nhé.', round: 'Sau một giờ, kim dài đi hết một vòng rồi về chỗ cũ.', plus: 'Thêm một giờ thì kim ngắn đi tới đúng một số.', broken: 'Có hai đồng hồ hỏng, kim ngắn chỉ sai chỗ. Con tìm cả hai nhé.', fine: 'Đồng hồ này chạy đúng.', ruleO: 'Kim dài chỉ số mười hai thì kim ngắn chỉ đúng một số.', ruleH: 'Kim dài chỉ số sáu thì kim ngắn nằm giữa hai số.', fixed: 'Con tìm giỏi quá! Bác thợ sẽ sửa hai đồng hồ này.',
    next: 'Tàu nào sắp chạy tiếp theo?', left: 'Tàu này đã chạy mất rồi.', wait: 'Tàu này chạy muộn hơn. Có tàu khác chạy sớm hơn.', know: 'Con biết vì đó là giờ gần nhất sắp tới.' };
  const gaNho = (h, s) => `${h} ơi, ${s} ơi! Đồng hồ ở ga chạy lung tung. Giúp bác chỉnh giờ cho tàu nhé!`;
  const phai = t => (t.half ? [E.mid, N[t.h], E.and, N[hop(t.h, 1)]] : [E.must, N[t.h]]), dangO = t => (t.half ? [E.past, N[t.h], E.notyet, N[hop(t.h, 1)]] : [E.at, N[t.h]]), daiO = t => (t.half ? E.longH : E.longO);

  // ---------- câu mới của câu chuyện
  const V = {
    vai: 'Con làm người giữ thời gian, đưa quà tới đúng lúc nhé?', mo: 'Sinh nhật Sóc tới chưa? Mở tớ ra đi!', chua: 'Chưa đâu! Sóc đi chơi xa, sinh nhật mới về.', rot: 'Rầm! Gói Quà nhảy mạnh, rơi mất bốn toa rồi!', cung: 'Sinh nhật Sóc cũng vào tháng ấy đó!', ui: 'Úi úi! Tớ chóng mặt quá!', ngay: 'Đúng tháng rồi! Giờ mình tìm đúng ngày nhé.', dem: 'Mỗi đêm Gói Quà ngủ ở một nhà.',
    no: 'Ơ, tớ bỏ quên cái nơ ở nhà hôm qua rồi!', noOk: 'A, nơ đây rồi! Tớ lại đẹp trai rồi!', quen: 'Oáp! Tớ ngủ quên mất mấy hôm rồi!', kho: 'Khò khò! Ơ, sáng rồi à? Tới chưa?', ga: 'Đúng ngày rồi! Mình ra ga đón Sóc thôi!', ngua: 'Tới chưa? Tới chưa? Tớ ngứa chân quá!',
    soc: 'Mình về rồi đây! Ôi, có quà cho mình à?', bum: 'Tới rồi! Tới rồi! Bùm!', khoan: 'Khoan! Tớ là quà của năm sau!', nho: 'Tới năm sau chưa? Tới chưa?', buoc: 'Con bước lên số nào, kim chỉ vào số đó.', xa: 'Từ hôm nay tới nhà này mất hơn hai ngày.',
  };
  const MO = [h => `Gâu gâu! ${h} ơi, Gói Quà này không biết chờ!`, h => `Gâu gâu! ${h} ơi, Gói Quà lại đòi mở sớm rồi!`, h => `Gâu gâu! ${h} ơi, Gói Quà làm lịch rối tung rồi!`], end = 'Đúng tháng, đúng ngày, đúng giờ! Cám ơn người giữ thời gian!';

  // ---------- hình
  const tilt = (p, x, y, z, rx, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, 0, 0)), new T.Vector3(1, 1, 1))); fn(p); p.M = old; };
  const bow = p => { for (const s of [-1, 1]) { p.ball(s * .42, .12, 0, .36, GOLD, { seg: 10, sy: .72, sz: .5, rz: s * .35 }); p.box(s * .3, -.16, .1, .2, .3, .1, '#f0b400', { rz: s * .5 }); } p.ball(0, .1, .06, .2, '#f0b400', { seg: 8 }); };
  // Gói Quà: hộp có mắt, có chân đi ủng. st: { bow, zz }
  const goi = (st, c = '#ff6b8a') => p => {
    for (const s of [-1, 1]) { p.cyl(s * .38, .2, 0, .13, .4, INK, { seg: 7 }); p.soft(s * .4, 0, .14, .42, .28, .66, '#3f7fe0', { b: .1 }); p.cyl(s * .82, .72, .05, .1, .55, c, { seg: 7, rz: -s * .9 }); p.ball(s * 1.28, 1.05, .05, .19, CREAM, { seg: 8 }); }
    p.soft(0, .5, 0, 1.7, 1.35, 1.4, c, { b: .14 }); p.box(0, .49, 0, .3, 1.38, 1.44, CREAM); p.soft(0, 1.68, 0, 1.9, .34, 1.6, c, { b: .1, top: '#ff8fa6' }); p.box(0, 1.68, 0, .32, .37, 1.64, CREAM);
    p.ball(0, .92, .74, .2, '#a02c4c', { seg: 9, sy: .7, sz: .3 }); p.ball(0, .85, .78, .11, '#ff9fb2', { seg: 7, sy: .6, sz: .3 }); for (const s of [-1, 1]) p.ball(s * .6, 1, .7, .12, '#ffc0cc', { seg: 7, sz: .3 });
    p.part(0, 1.34, .72, q => { for (const s of [-1, 1]) { q.ball(s * .36, 0, 0, .27, '#ffffff', { seg: 12, sz: .45 }); q.ball(s * .33, 0, .1, .15, INK, { seg: 9, sz: .5 }); q.ball(s * .29, .06, .17, .05, '#ffffff', { seg: 5 }); } }, (g, t) => { g.scale.y = st.zz ? .13 : t % 3.1 < .12 ? .15 : 1; });
    p.part(0, 2.08, 0, bow, g => { g.visible = st.bow; });
  };
  // toa của vòng quay: quả cầu màu, mặt trắng có số
  const MC = ['', '#ff8a80', '#ffab6b', '#ffd34d', '#b5d84a', '#7fd97a', '#5fd6b8', '#5cc8ff', '#86aaff', '#ab98ff', '#d995ff', '#ff9fd6', '#ff8fae'];
  const toa = m => p => { p.ball(0, 0, 0, 1.02, MC[m], { seg: 16, sz: .62 }); p.cyl(0, 0, .42, .72, .24, '#ffffff', { rx: PI / 2, seg: 20, flat: 1 }); p.sign(0, -.66, .7, String(m), { w: 1.32, h: 1.32, bg: 'none', board: false }); p.cone(0, .82, 0, .55, .42, NAVY, { seg: 10 }); };
  const VR = 4.3, VY = 6.1;
  const vanh = p => { p.ring(0, 0, 0, VR, .16, '#ff7a6b', { seg: 40 }); p.ring(0, 0, -.35, VR - .5, .1, '#ffffff', { seg: 40 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.box(sin(a) * .9, -cos(a) * .9, -.2, .15, 3.3, .12, i % 2 ? '#ffd97a' : '#ffffff', { rz: a + PI }); } p.cyl(0, 0, -.45, 1.35, .7, '#5b8def', { rx: PI / 2, seg: 24 }); };
  const chan = e => p => { for (const s of [-1, 1]) p.box(s * 2.6, 0, -.95, .4, VY + .9, .4, NAVY, { rz: s * .36 }); p.box(0, 0, -.6, 7.4, .3, 1.8, '#8f7be0'); p.sign(0, VY - .95, .42, e, { w: 1.9, h: 1.9, bg: 'none', board: false }); p.cone(0, .3, .7, .5, .75, RED, { seg: 4 }); };
  // nhà của một ngày và đèn hộp ghi số
  const XAM = '#cfc8dc', nha = (i, c = DC[i]) => p => { p.box(0, 0, 0, 2.72, .18, 2.3, '#cfc6b8'); p.box(0, 0, 0, 2.5, 2.9, 2, '#fff4e0'); p.roof(0, 2.9, 0, 2.9, 1.5, 2.6, c); p.box(.75, 3.2, -.3, .4, 1.5, .4, '#b9a3a3'); p.box(0, .1, 1, .95, 1.25, .1, c); p.ball(.26, .7, 1.08, .07, INK, { seg: 5 }); for (const s of [-1, 1]) { p.box(s * .87, .5, 1, .5, .6, .08, '#8fd9ff'); } };
  const denHop = (s, c) => p => { p.box(0, 0, 0, 1.5, 1.45, .5, c); p.box(0, 1.42, 0, 1.68, .14, .66, INK); p.box(0, -.08, 0, 1.68, .14, .66, INK); for (const k of [0, PI]) p.sign(0, .06, k ? -.27 : .27, s, { w: 1.32, h: 1.32, bg: 'none', board: false, ry: k }); };
  const tham = c => p => { p.disc(0, 0, 1.32, INK, .07, { seg: 20 }); p.disc(0, 0, 1.18, c, .1, { seg: 20 }); };
  // mặt đồng hồ đứng, bán kính r; st: { s, l } góc kim (rad), act: kim đang cầm
  const mat = (p, r, so) => { p.cyl(0, 0, -.32, r * 1.13, .3, GOLD, { rx: PI / 2, seg: 40, flat: 1 }); p.cyl(0, 0, -.12, r, .12, '#fffdf4', { rx: PI / 2, seg: 40, flat: 1 }); for (let h = 1; h <= 12; h++) { const a = h * PI / 6, w = r * so; if (r > 4) p.cyl(sin(a) * r * .84, cos(a) * r * .84, 0, r * .145, .03, h % 2 ? '#ffe9a6' : '#cdeaff', { rx: PI / 2, seg: 18, flat: 1 }); p.sign(sin(a) * r * .84, cos(a) * r * .84 - w / 2, .06, String(h), { w, h: w, bg: 'none', board: false }); } };
  const kimN = (r, c) => p => { p.box(0, 0, 0, r * .115, r * .4, .08, c, { flat: 1 }); p.roof(0, r * .38, .04, r * .27, r * .2, .08, c, { flat: 1 }); }, kimD = (r, c) => p => { p.box(0, 0, 0, r * .06, r * .56, .08, c, { flat: 1 }); p.roof(0, r * .54, .04, r * .17, r * .15, .08, c, { flat: 1 }); };
  const goc = t => ({ s: (t.h * 30 + (t.half ? 15 : 0)) * PI / 180, l: t.half ? PI : 0 });
  const mui = (c, big) => `<svg viewBox="0 0 70 100" style="width:52px;height:74px;display:block"><path d="${big ? 'M24 96V48H10L35 6L60 48H46V96Z' : 'M29 96V34H18L35 4L52 34H41V96Z'}" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></svg>`;
  const tamGiac = l => `<svg viewBox="0 0 80 80" style="width:74px;height:74px;display:block"><path d="${l ? 'M58 10L14 40L58 70Z' : 'M22 10L66 40L22 70Z'}" fill="${RED}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`;
  // đồng hồ báo thức đứng trên sân; a: góc kim
  const baoThuc = (a, c) => p => { for (const s of [-1, 1]) { p.ball(s * 1.05, 3.55, -.2, .55, c, { seg: 10, sy: .8 }); p.cyl(s * .9, 0, -.1, .18, .7, INK, { seg: 7, rz: -s * .3 }); } tilt(p, 0, 2.05, 0, -.3, q => { q.cyl(0, 0, -.55, 1.95, .5, c, { rx: PI / 2, seg: 28 }); mat(q, 1.7, .32); q.at(0, 0, 0, 0, z => xoay(z, -a.l, .1, kimD(1.75, BLUE))); xoay(q, -a.s, .2, kimN(1.75, RED)); q.ball(0, 0, .3, .15, GOLD, { seg: 8 }); }); };
  const xoay = (p, rz, z, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(0, 0, z), new T.Quaternion().setFromEuler(new T.Euler(0, 0, rz)), new T.Vector3(1, 1, 1))); fn(p); p.M = old; };
  // đoàn tàu nhỏ, đầu quay sang phải
  const banh = (p, x, r) => { p.cyl(x, r, .62, r, .16, NAVY, { rx: PI / 2, seg: 14 }); p.cyl(x, r, .72, r * .5, .12, GOLD, { rx: PI / 2, seg: 10 }); };
  const dauTau = c => p => { p.box(0, .45, 0, 3.7, .28, 1.3, NAVY); p.cyl(-.3, 1.45, 0, .72, 1.95, c, { rz: -PI / 2, seg: 16 }); p.cyl(1.6, 1.45, 0, .78, .16, GOLD, { rz: -PI / 2, seg: 16 }); p.box(-1.05, .7, 0, 1.45, 1.75, 1.4, c); p.box(-1.05, 1.5, .71, .85, .75, .06, '#d6f1ff'); p.box(-1.05, 2.42, 0, 1.8, .2, 1.7, NAVY); p.cyl(.95, 2.1, 0, .2, .55, NAVY, { r2: .36, seg: 10 }); p.ball(.2, 2.15, 0, .26, GOLD, { seg: 8 }); for (const s of [-.2, .5]) p.ball(s + .7, 1.6, .7, .1, INK, { seg: 7 }); banh(p, -1.1, .48); for (const x of [.2, 1.2]) banh(p, x, .38); };
  const toaTau = c => p => { p.box(0, .45, 0, 3.2, .24, 1.3, NAVY); p.soft(0, .65, 0, 3.1, 1.05, 1.5, c, { b: .1 }); p.box(0, 1.66, 0, 3.2, .12, 1.6, CREAM); for (const x of [-1.4, 1.4]) for (const z of [-.65, .65]) p.cyl(x, 1.7, z, .07, 1.35, GOLD, { seg: 6 }); p.soft(0, 3, 0, 3.5, .28, 1.9, c, { b: .1 }); for (const x of [-1, 1]) banh(p, x, .42); };
  const banhKem = p => { p.cyl(0, 0, 0, 1.7, .22, '#ffffff', { seg: 24 }); p.ball(0, 1.25, 0, 1.15, '#d08a4a', { seg: 18, sy: 1.05 }); p.cone(0, .1, 0, .3, .01, '#d08a4a', { seg: 8 }); p.ball(0, 1.75, 0, 1.25, '#7a4a2c', { seg: 18, sy: .62 }); for (let i = 0; i < 10; i++) p.ball(cos(i * .628) * 1.2, 1.62, sin(i * .628) * 1.2, .17, '#fff3df', { seg: 6 }); p.cyl(0, 2.45, 0, .11, .7, '#7ec8ff', { seg: 8 }); p.ball(0, 3.35, 0, .17, '#ff9f43', { seg: 8, sy: 1.7 }); };
  const SOC = { kind: 'cat', color: '#d9773a', top: '#57bf62', bottom: '#3f6fd8', belly: '#fff0dc', tail: false, s: 1.12, extraBody(p) { for (const [y, z, r, c] of [[.6, -.6, .3, '#d9773a'], [1, -.95, .42, '#d9773a'], [1.55, -1.1, .5, '#e88a4a'], [2.1, -1.05, .46, '#e88a4a'], [2.5, -.8, .32, '#fff0dc']]) p.ball(0, y, z, r, c, { seg: 10 }); p.soft(0, .75, -.5, .8, .8, .4, '#ffcf33', { b: .12 }); }, extraHead(p) { for (const s of [-1, 1]) p.box(s * .06, .2, .66, .1, .14, .04, '#ffffff'); p.cone(0, 1.12, 0, .34, .75, '#ff6b8a', { seg: 12 }); p.ball(0, 1.9, 0, .13, GOLD, { seg: 7 }); } };

  async function steps(m, lv) {
    const L1 = lv === 1, P = C.player, U = C.blocks.post, X = U.x, Z = U.z, W = C.blocks.train, fast = () => C.auto && C.auto !== 'walk', nem = p => { p.catch(() => {}); return p; };
    let ai = null; const noi = l => m.say(l, ai), qua1 = l => m.say(l, '🎁');
    const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, stand = async (x, z, yaw = PI) => { if (fast()) C.tp(x, z); else await m.walk(x, z); P.yaw = yaw; };
    const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    let sanT = null; tick(() => { if (!C.san || C.san === sanT) { const b = Math.hypot(P.x - W.x, P.z - W.z) < 24 ? W : U; C.san = sanT = { x: b.x, z: b.z + 7 }; } });      // người dạo phố tránh khỏi sân
    const g0 = C.time ? C.time() : null; let gio = 10; const troi = (to, ms) => { const a = gio; return m.tween(ms, u => { gio = a + (to - a) * u; if (C.setTime) C.setTime(gio); }); }; if (C.setTime) C.setTime(gio); m.clean(() => { if (g0 != null && C.setTime) C.setTime(g0); }); m.unride(); const s3 = C.npcs.ntrain3 && C.who('ntrain3'), LK = s3 ? C.npcs.ntrain3.look : SOC; if (s3) { s3.hidden = true; m.clean(() => { s3.hidden = false; }); }      // chính bạn Sóc ở ga đang đi chơi xa

    // ---------- Gói Quà nhảy ra
    const st = { bow: true, zz: false }, gq = m.prop(goi(st), X - 8.6, 0, Z + 5.4, { sr: 1.1 }), nhay = async (x, z, ms = 650, arc = 1.5) => { G.sfx('pop'); await gq.move(x, 0, z, ms, arc); };
    let nhun = true; tick(t => { const k = nhun && !st.zz ? sin(t * 9) * .035 : sin(t * 2) * .03; gq.g.scale.set(1 - k, 1 + k, 1 - k); if (!st.quay) gq.g.rotation.z = nhun && !st.zz ? sin(t * 4.5) * .05 : 0; });

    // ===== HỒI 1: ĐÚNG THÁNG. Vòng quay mười hai toa
    const q1 = L1 ? { g: pick([5, 7, 10]) } : lv === 2 ? (k => ({ d: DIP[k], k, g: DIP[k].m }))(pick(Object.keys(DIP))) : (c => ({ c, d: DIP[c.d], g: m12(DIP[c.d].m + c.s) }))(pick(CLUE));
    const dir = lv === 3 ? -q1.c.s : L1 ? pick([1, -1]) : 1, from = m12(q1.g - dir * (lv === 3 ? pick([3, 4]) : L1 ? pick([2, 3]) : pick([2, 3, 4]))), rot = lv === 2 ? range(1, 4).map(k => m12(from + k)) : [];
    const cz = Z + 1.6; let pos = from, cx = X, cy = VY; const tru = m.prop(chan(L1 ? '🎂' : q1.d.e), X, 0, cz, { shadow: false }), vong = m.prop(vanh, X, VY, cz, { shadow: false }), cab = []; ALL.forEach(k => { cab[k] = m.prop(toa(k), X, VY, cz, { shadow: false }); if (rot.includes(k)) cab[k].g.visible = false; });
    const hien = () => m12(Math.round(pos)), ve = () => { vong.g.position.set(cx, cy, cz); vong.g.rotation.z = -pos * PI / 6; ALL.forEach(k => { const a = (k - pos) * PI / 6, b = k === hien() ? 1.22 : 1; cab[k].g.position.set(cx + sin(a) * VR, cy - cos(a) * VR, cz + .25 + (b > 1 ? .25 : 0)); cab[k].g.scale.setScalar(b); }); }; ve();
    let lan = 0; const quay = async (to, ms) => { const no = ++lan, a = pos; await m.tween(ms, u => { if (no === lan) { pos = a + (to - a) * u; ve(); } }); }, toi = k => { let d = k - hien(); if (d > 6) d -= 12; if (d < -6) d += 12; return Math.round(pos) + d; }; let dich = from; const buoc = async (d, ms = 420) => { dich += d; await quay(dich, ms); }, ve1 = (k, ms = 200) => { dich = toi(k); return quay(dich, ms); };

    lock(); m.shot({ x: X, z: Z + 4.4, y: 4.9, yaw: 0, dist: 22, pitch: .3 }); C.pal.spot = { x: X + 6.4, z: Z + 11.6 }; await Promise.all([stand(X + 3.4, Z + 10.6), nhay(X - 8.6, Z + 7.4, 900, 1.6), qua1(V.mo)]); if (L1) await noi(V.chua);
    if (lv === 2) {      // Gói Quà nhảy làm rơi bốn toa: xếp lại theo thứ tự
      await nhay(X, Z + 4.8, 700, 5.5); G.sfx('wrong'); await Promise.all([nhay(X - 10, Z + 9, 700, 1.5), noi(V.rot)]);
      await m.order({ at: 'post', key: 'xep-sau-' + from, skill: 'toan.thang', label: `Xếp bốn tháng sau tháng ${from}`, gap: 4.9, shot: { x: X, z: Z + 5, y: 3.6, dist: 25, pitch: .36 }, items: rot.map((k, i) => ({ k, pos: i, build: p => p.at(0, 1.5, -1.3, 0, toa(k), 1.12) })), ask: () => noi([nayThang(from), A.line]), explain: o => noi([thang(o.k), A.wait]), brief: () => noi(A.up), placed: o => noi(thang(o.k)),
        after: async () => { for (const k of rot) { cab[k].g.visible = true; G.sfx('pop'); await m.nap(160); } await noi(from > 8 ? A.wrap : A.year); } });
    }
    const ruleM = s => (s > 0 ? A.up : A.down);
    await m.make({ at: 'post', key: L1 ? 'quay-' + q1.g : lv === 2 ? 'dip-' + q1.k : `manh-moi-${q1.c.d}-${q1.c.s > 0 ? 'sau' : 'truoc'}`, skill: 'toan.thang', label: L1 ? `Quay tới tháng ${q1.g}` : `Quay tới tháng sinh nhật: tháng ${q1.g}`, okAt: [9, 3.4], shot: { x: 0, z: -3.2, y: 4.7, dist: 24, pitch: .3 },
      build: a => { a.pad(-4.8, .2, tamGiac(true), () => buoc(-1), { color: '#ffb0bb', y: 2.2 }); a.pad(4.8, .2, tamGiac(false), () => buoc(1), { color: '#ffb0bb', y: 2.2 }); },
      check: () => hien() === q1.g || { k: hien() }, reset: () => { nem(ve1(from, 500)); }, wrong: () => { nem(ve1(m12(q1.g + dir), 60)); }, solve: async f => { if (f) return ve1(q1.g, 60); while (hien() !== q1.g) { await buoc(dir, 700); G.sfx('pop'); } },
      ask: r => noi(L1 ? [sinh(q1.g), r ? A.bday : A.how] : lv === 2 ? [q1.d.q, V.cung, A.bday] : [q1.c.t, A.bday]), explain: ({ k }) => noi(L1 ? [thang(k), A.look] : lv === 2 ? [thang(k), q1.d.s] : [thang(k), k === q1.d.m ? ruleM(q1.c.s) : q1.d.s]), brief: () => noi(L1 ? [sinh(q1.g), A.look] : lv === 2 ? q1.d.s : [q1.d.s, ruleM(q1.c.s)]),
      after: () => noi(L1 ? thang(q1.g) : lv === 2 ? q1.d.s : [q1.d.s, q1.c.s > 0 ? A.whyS : A.whyT]) });
    // bất ngờ: Gói Quà nhảy vào toa, vòng quay quay tít rồi lăn đi mất
    lock(); m.shot({ x: X, z: Z + 4, y: 5, yaw: 0, dist: 22, pitch: .26 }); C.pal.spot = { x: X + 8.4, z: Z + 11 }; nem(stand(X + 5.6, Z + 10.4)); await nhay(X, Z + 3.4, 700, 2.4); st.quay = true; const off = tick(() => { const c = cab[q1.g].g.position; gq.g.position.set(c.x, c.y - 1, c.z + .7); gq.g.rotation.z = -(pos - q1.g) * PI / 6; });
    const keu = nem(qua1(V.ui)); await quay(Math.round(pos) + 24, 2400); off(); st.quay = false; gq.g.rotation.z = 0; gq.x = X; gq.z = cz + 1; gq.y0 = gq.g.position.y; nem(gq.move(X - 4, 0, Z + 7, 800, 2)); { const p0 = pos; tru.move(X, -11, cz, 700).then(() => tru.remove()).catch(() => {}); await m.tween(1900, u => { cx = X + 34 * u; cy = VY - .9 * Math.min(1, u * 5); pos = p0 + 34 * u / VR / (PI / 6); ve(); }); } vong.remove(); cab.forEach(c => c && c.remove()); await keu; await noi(V.ngay);

    // ===== HỒI 2: ĐÚNG NGÀY. Phố bảy nhà
    const hx = i => X + (i - 3) * 3.12, hz = Z + .7, tz = Z + 5, gz = Z + 3; const CAM = { x: X, z: Z + 5, y: 2, yaw: 0, dist: 20.5, pitch: .46 };
    const nam = lv === 2 && rnd(2) ? 0 : null, now = nam != null ? nam : L1 ? pick([1, 2, 3, 4]) : lv === 2 ? pick([1, 2, 3, 4, 5]) : pick([0, 2, 3, 5, 6]), gone = L1 ? pick([[1, 3], [2, 4], [3, 5], [2, 5]]) : lv === 2 ? pick([[1, 2, 4], [2, 3, 5], [1, 3, 4], [2, 4, 5], [3, 4, 6]]) : [], den = [];
    const treo = (i, on = true) => { if (den[i]) den[i].remove(); den[i] = m.prop(denHop(on ? NO[i] : '?', on ? DC[i] : '#cfc8dc'), hx(i), 2.7, hz + 1.42, { shadow: false }); return den[i]; }, nay2 = async i => { const d = den[i] || nhaP[i]; if (d) await m.tween(420, u => d.g.scale.setScalar(1 + sin(u * PI) * .35)); };
    m.shot({ ...CAM }); const nhaP = range(0, 6).map(i => m.prop(nha(i, gone.includes(i) ? XAM : DC[i]), hx(i), -5, hz, { sr: 1.5 })); nem(noi(V.dem)); for (let i = 0; i < 7; i++) { G.sfx('pop'); nem(nhaP[i].move(hx(i), 0, hz, 420, .6)); await m.nap(170); } await m.nap(400); range(0, 6).forEach(i => { if (!gone.includes(i)) treo(i, lv < 3 || i === now); }); const thm = range(0, 6).map(i => m.prop(tham(gone.includes(i) ? XAM : DC[i]), hx(i), 0, tz, { shadow: false })); await m.nap(L1 ? 1700 : 1400);
    const noiDay = i => ({ x: hx(i), z: tz }), ve0 = async () => { C.pal.spot = { x: X + 4, z: Z + 12.6 }; await stand(X, Z + 10.6); };
    // một đêm trôi qua: trời tối, Gói Quà ngủ khò rồi nhảy sang nhà kế bên
    const demQua = async (i, noiKho, buoi) => { st.zz = true; const z = m.label('<div style="font-size:60px;line-height:1">💤</div>', () => ({ x: gq.x + 1, y: 3, z: gq.z }), { far: 60, min: .5, max: 1 }), a = noiKho && !buoi ? nem(m.nap(500).then(() => qua1(V.kho))) : null; await troi(22, 800); if (buoi) await noi(B.toi); else await m.nap(700); gio = 5.5; await troi(10, 900); if (a) await a; if (buoi) await (noiKho ? qua1(V.kho) : noi(B.sang)); st.zz = false; z.remove(); await nhay(hx(i), gz, 600, 1.8); };

    if (gone.length) {      // gắn lại đèn số nhà
      lock(); m.shot(CAM); nem(nhay(X - 9.8, Z + 9.6, 700)); await ve0(); lock(); m.shot(CAM);
      await m.sort({ key: 'bien-' + gone.map(i => SLUG[i]).join('-'), skill: 'toan.lich', label: `Gắn lại ${gone.length} biển nhà theo thứ tự trong tuần`, bins: gone.map(i => ({ id: i, at: noiDay(i), pad: false, build: tham(XAM) })), items: gone.map(i => ({ i, bin: i, build: p => p.at(0, .1, 0, 0, denHop(NO[i], DC[i])) })), ask: () => noi(B.fix), show: it => noi(ten(it.i)),
        explain: async it => { await noi([B.fixW, B.from]); for (let k = 0; k < it.i; k++) { nem(nay2(k)); await noi(ten(k)); } }, brief: async it => { nem(nay2(it.i - 1)); await noi([ten(it.i - 1), ten(it.i)]); }, placed: async it => { nhaP[it.i].remove(); nhaP[it.i] = m.prop(nha(it.i), hx(it.i), 0, hz, { sr: 1.5 }); thm[it.i].remove(); thm[it.i] = m.prop(tham(DC[it.i]), hx(it.i), .04, tz, { shadow: false }); treo(it.i); G.sfx('star'); await nay2(it.i); },
        after: async () => { for (let i = 0; i < 7; i++) { nem(nay2(i)); G.sfx('pop'); await m.nap(130); } await noi(B.week); } });
      lock(); m.shot(CAM);
    }
    // hỏi: đi tới nhà nào? q: { ok, key, label, ask, explain, brief, after }
    const hoiNha = async q => { lock(); m.shot(CAM); await ve0(); lock(); m.shot(CAM); await m.choose({ skill: 'toan.lich', ...q, options: range(0, 6).map(i => ({ ok: i === q.ok, i, at: noiDay(i), pad: false, build: tham(DC[i]) })), after: async () => { lock(); m.shot(CAM); await q.after(); } }); lock(); m.shot(CAM); }, mo = i => { if (lv === 3) treo(i); return nem(nay2(i)); };
    const viSao = (k, s) => { const d = m7(k - now); return d === 0 ? B.isNow : s === 2 && d === 1 ? B.isMai : d === 1 ? B.isAft : d === 6 ? B.isBef : s !== 2 ? B.far : d === 3 ? B.three : V.xa; };
    if (lv === 2) { st.bow = false; } if (now !== null) nem(nhay(hx(now), gz, 800, 2)); await m.nap(500);
    if (L1) await hoiNha({ ok: now + 1, key: 'mai-' + SLUG[now], label: `Hôm nay ${D[now]}, ngày mai`, ask: () => { nem(nay2(now)); return noi([nay(now), B.mai]); }, explain: o => { mo(o.i); return noi([viSao(o.i, 1), B.maiR]); }, brief: () => noi(B.maiR), after: async () => { await demQua(now + 1, true, true); mo(now + 1); await noi([mai(now + 1), B.whyM]); } });
    else if (lv === 2) {
      const h = m7(now - 1); await qua1(V.no);
      await hoiNha({ ok: h, key: 'qua-' + SLUG[now], label: `Hôm nay ${D[now]}, hôm qua`, ask: () => { nem(nay2(now)); return noi([nay(now), B.qua]); }, explain: o => { mo(o.i); return noi([viSao(o.i, -1), now ? B.quaR : B.wrap]); }, brief: () => noi(now ? B.quaR : [B.quaR, B.wrap]),
        after: async () => { const b = m.prop(bow, hx(h), -.6, hz + .4, { s: 1.5, shadow: false }); await b.move(hx(h), 2.6, gz + 1, 500, 1.5); G.sfx('star'); nem(noi([qua(h), now ? B.whyQ : B.wrap])); await m.nap(500); await b.move(hx(now), 2.05, gz, 1100, 2); b.remove(); st.bow = true; await m.nap(1800); await qua1(V.noOk); } });
      await demQua(m7(now + 1), true);
    } else {
      const h = m7(now + 2); await hoiNha({ ok: h, key: 'hai-ngay-nua-' + SLUG[now], label: `Hôm nay ${D[now]}, hai ngày nữa`, ask: () => { nem(nay2(now)); return noi([nay(now), B.two]); }, explain: o => { mo(o.i); return noi([ten(o.i), viSao(o.i, 2), B.twoR]); }, brief: () => noi(now > 4 ? [B.twoR, B.wrap] : B.twoR), after: async () => { for (let k = 1; k < 3; k++) { const i = m7(now + k); await demQua(i, false, k === 1); mo(i); await noi(ten(i)); } if (now > 4) await noi(B.wrap); } });
      const x = m7(now + 2 + pick([1, 2, 3])), ok = m7(x + 2); lock(); m.shot(CAM); range(0, 6).forEach(i => treo(i, i === x)); await troi(22, 700); gio = 5.5; await nhay(X, Z + 7.4, 600, 1.6); await troi(10, 800); await qua1(V.quen);
      await hoiNha({ ok, key: 'nguoc-qua-' + SLUG[x], label: `Hôm qua ${D[x]}, ngày mai là gì`, ask: () => { nem(nay2(x)); return noi([qua(x), B.mai]); }, explain: o => { mo(o.i); return noi([...(m7(o.i - x) === 1 ? [B.isNow] : m7(o.i - x) === 0 ? [qua(x)] : [ten(o.i), B.far]), B.mid]); }, brief: () => noi(B.mid), after: async () => { mo(m7(x + 1)); await nhay(hx(m7(x + 1)), gz, 600); await noi(nay(m7(x + 1))); await demQua(ok, true); mo(ok); await noi([mai(ok), B.mid]); } });
    }
    await m.nap(500); await noi(V.ga);

    // ===== HỒI 3: ĐÚNG GIỜ. Gói Quà ngồi trên đầu bé, cả nhóm ra ga
    m.carry({ build: goi({ bow: true }) }); gq.g.visible = false; free(); if (lv !== 2) nem(qua1(V.ngua)); await m.go('train', { icon: '🚂' }); range(0, 6).forEach(i => { nhaP[i].remove(); den[i] && den[i].remove(); thm[i].remove(); });
    const gx = W.x, gzz = W.z; lock(); m.prop(p => { p.cyl(0, 0, 0, 2.2, .14, NAVY, { rx: PI / 2, seg: 26 }); p.cyl(0, 0, .1, 1.95, .1, CREAM, { rx: PI / 2, seg: 26 }); p.sign(0, -1.25, .24, '🔧', { w: 2.5, h: 2.5, bg: 'none', board: false }); }, gx - 7.9, 10.96, gzz - 9.5, { shadow: false }); m.carry(null); ai = 'ntrain'; Object.assign(gq, { x: P.x, z: P.z, y0: 2.4 }); gq.g.visible = true;
    // đồng hồ khổng lồ nằm dưới sân: bé bước lên số nào thì kim chỉ số đó
    const CR = 6.9, K = { s: 0, l: 0, act: '', hs: 0, hl: 0 }, near = (a, to) => a + ((to - a) % (2 * PI) + 3 * PI) % (2 * PI) - PI;
    const dh = m.prop(p => { mat(p, CR, .235); p.part(0, 0, .06, kimD(CR, BLUE), (g, t) => { K.l += (near(K.l, K.hl) - K.l) * .22; g.rotation.z = -K.l; g.scale.x = K.act === 'l' ? 1.25 + sin(t * 6) * .25 : 1; }); p.part(0, 0, .16, kimN(CR, RED), (g, t) => { K.s += (near(K.s, K.hs) - K.s) * .22; g.rotation.z = -K.s; g.scale.x = K.act === 's' ? 1.15 + sin(t * 6) * .18 : 1; }); p.cyl(0, 0, .1, .5, .14, GOLD, { rx: PI / 2, seg: 14 }); }, gx, .07, gzz + 9.1, { shadow: false }); dh.g.rotation.x = -PI / 2;
    const dat = s => { K.hl = s.k * PI / 6; K.hs = (s.h * 30 + (s.k % 12) * 2.5) * PI / 180; };
    const h = G.shuffle([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), xa = v => hop(v, pick([4, 5, 7, 8])), t = L1 ? H(h[0]) : lv === 2 ? R(h[0]) : H(h[0]), fr = L1 ? { h: xa(t.h), k: 12 } : lv === 2 ? { h: xa(t.h), k: 12 } : { h: hop(t.h, -1), k: 12 }, goal = t.half ? 6 : 12; let kim = { ...fr }; dat(kim);
    const SAN = { x: gx, z: gzz + 8.5, y: .8, yaw: 0, dist: 22.5, pitch: .86 }; m.shot(SAN); C.pal.spot = { x: gx + 10, z: gzz + 12 }; await m.tween(600, u => dh.g.scale.setScalar(.05 + .95 * u)); await nhay(gx - 9, gzz + 2.4, 900, 1.5); await noi(gaNho(m.h, m.s));
    const cam = k => { K.act = k; };
    await m.make({ at: 'train', key: (lv === 3 ? 'sau-1-gio-' + tid(H(fr.h)) : 'quay-' + tid(t)), skill: 'toan.gio', label: lv === 3 ? `Một giờ sau ${fr.h} giờ` : `Quay kim tới ${txt(t)}`, okAt: [0, 1.1], shot: { z: .5, y: .8, dist: 22.5, pitch: .86 },
      build: a => { for (let n = 1; n <= 12; n++) a.pad(sin(n * PI / 6) * CR * .84, 1.1 - cos(n * PI / 6) * CR * .84, '', () => { if (K.act === 'l') { kim.k = n; if (n === goal) cam('s'); } else kim.h = n; dat(kim); G.sfx('tap'); }, { pad: false, r: 1.25 }); C.pal.spot = { x: gx - 9.4, z: gzz + 14.4 }; if (!L1) { a.pad(10, -4.6, mui(RED, true), () => cam('s'), { color: '#ffb0bb', y: 1.6 }); a.pad(10, .6, mui(BLUE), () => cam('l'), { color: '#b3dcff', y: 1.6 }); } cam(kim.k === goal ? 's' : 'l'); },
      check: () => (kim.h === t.h && kim.k === goal) || { ...kim }, reset: () => { kim = { ...fr }; dat(kim); cam(kim.k === goal ? 's' : 'l'); }, wrong: () => { kim = { h: hop(t.h, 1), k: goal }; dat(kim); }, solve: async f => { if (kim.k !== goal) { cam('l'); kim.k = goal; dat(kim); if (!f) await m.nap(1200); } cam('s'); while (kim.h !== t.h) { kim.h = f ? t.h : hop(kim.h, 1); dat(kim); if (!f) await m.nap(450); } },
      ask: r => noi(lv === 3 ? [E.isNow, vn(H(fr.h)), E.later, ...(r ? [] : [V.buoc])] : [...(r ? [E.turn] : []), E.runs, vn(t), ...(r ? [] : [L1 ? E.first : E.both, V.buoc])]), explain: s => (s.k !== goal ? noi(s.k === t.h ? E.swap : [E.long, daiO(t)]) : noi([E.now, vn({ h: s.h, half: t.half }), ...(lv === 3 ? [E.plus] : phai(t))])), brief: s => noi(s.k !== goal ? daiO(t) : phai(t)), after: () => { cam(''); return noi([...(lv === 3 ? [E.plus] : dangO(t)), en(t)]); } });

    // đồng hồ đứng dậy, treo lên cột
    lock(); m.shot({ x: gx, z: gzz + 4, y: 4.7, yaw: 0, dist: 23.5, pitch: .3 }); C.pal.spot = { x: gx + 7.4, z: gzz + 12 }; nem(stand(gx + 4, gzz + 12.4)); nem(nhay(gx - 9.8, gzz + 12.2)); const cot = m.prop(p => { p.cyl(0, 0, 0, .8, .4, NAVY, { seg: 14 }); p.cyl(0, 0, 0, .26, 4, NAVY, { seg: 10 }); }, gx, -7, gzz + .4, { shadow: false }); nem(cot.move(gx, 0, gzz + .4, 900));
    G.sfx('star'); await m.tween(1200, u => { dh.g.position.set(gx, .21 + 6.3 * u, gzz + 9.1 - 8.3 * u); dh.g.rotation.x = -PI / 2 * (1 - u) - .12 * u; dh.g.scale.setScalar(1 - .56 * u); });
    if (lv === 3) {      // hai đồng hồ báo thức hỏng
      const hs = G.shuffle([1, 2, 3, 4, 8, 9, 10]), r = PI / 180, col = G.shuffle(['#ff7a6b', '#57bf62', '#6cb8ff', '#b48cff', '#ff9f43', '#ff8fc0']), I = [{ ok: true, half: true, a: { s: hs[0] * 30 * r, l: PI } }, { ok: true, half: false, a: { s: (hs[1] * 30 + 15) * r, l: 0 } }, ...[H(hs[2]), R(hs[3]), R(hs[4]), H(hs[5])].map(v => ({ half: v.half, a: goc(v) }))], rule = o => (o.half ? E.ruleH : E.ruleO); dh.g.visible = cot.g.visible = false;
      await m.collect({ at: 'train', key: 'hong', skill: 'toan.gio', label: 'Tìm đồng hồ có kim ngắn sai chỗ', items: I.map((o, i) => ({ ...o, build: p => p.at(0, 0, -1.3, 0, baoThuc(o.a, col[i])) })), spots: [[-6.8, 1.6], [0, 1.6], [6.8, 1.6], [-6.8, 8.8], [0, 8.8], [6.8, 8.8]].map(([x, z]) => ({ x: gx + x, z: gzz + z })), shot: { x: gx, z: gzz + 6.6, y: 1.6, yaw: 0, dist: 21.5, pitch: .7 }, ask: () => noi(E.broken), explain: o => noi([E.fine, rule(o)]), found: o => noi(rule(o)), after: () => noi(E.fixed) });
      dh.g.visible = cot.g.visible = true;
    }
    // chọn đúng chuyến tàu có Sóc
    const nw = lv === 1 ? H(h[1]) : R(lv === 2 ? h[1] : pick([2, 3, 4, 7, 8, 9])), OP = L1 ? [nw, H(xa(nw.h))] : lv === 2 ? [nw, H(nw.h), R(hop(nw.h, 1))] : [H(nw.h + 1), H(nw.h), H(nw.h + 2)], TC = G.shuffle(['#ff6b6b', '#4fb3e8', '#57bf62']), a2 = goc(nw); kim = null; K.act = ''; K.hs = a2.s; K.hl = a2.l; 
    lock(); m.shot({ x: gx, z: gzz + 4, y: 4.7, yaw: 0, dist: 23.5, pitch: .3 }); await m.nap(900);
    await m.choose({ at: 'train', key: (lv === 3 ? 'tiep-' : 'doc-') + tid(nw), skill: 'toan.gio', label: lv === 3 ? `Bây giờ ${txt(nw)}, tàu nào chạy tiếp` : `Đọc giờ: ${txt(nw)}`, gap: L1 ? 8 : 6.9, shot: { x: gx, z: gzz + 4.4, y: 4.7, dist: 23.5, pitch: .3 }, options: OP.map((v, i) => ({ ok: !i, t: v, i, y: -2.5, html: `<span class="gl-the" data-i="${i}" style="display:inline-block;font-size:38px">${txt(v)}</span>`, build: p => p.at(0, .1, -1.8, 0, dauTau(TC[i])) })),
      ask: async () => { await noi(lv === 3 ? [E.isNow, vn(nw), E.next] : E.which); if (lv === 2) for (const x of [...document.querySelectorAll('.gl-the')].sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)) { x.style.transform = 'scale(1.18)'; x.style.color = RED; try { await noi(vn(OP[x.dataset.i])); } finally { x.style.transform = x.style.color = ''; } } }, explain: o => noi(lv === 3 ? [E.chose, vn(o.t), o.i === 1 ? E.left : E.wait] : [E.chose, vn(o.t), ...(o.t.half !== nw.half ? [daiO(nw)] : [nw.half ? E.yet : E.notAt, N[o.t.h], E.tip])]), brief: o => noi(lv === 3 ? [E.isNow, vn(nw), o.i === 1 ? E.left : E.wait] : [...dangO(nw), E.so, vn(nw)]), after: () => noi(lv === 3 ? E.know : [E.so, vn(nw)]) });

    // ===== KẾT: tàu vào ga, Sóc bước xuống, Gói Quà được mở
    lock(); m.shot({ x: gx, z: gzz + 5, y: 3.9, yaw: 0, dist: 19.5, pitch: .3 }); C.pal.spot = { x: gx + 8, z: gzz + 9.6 }; nem(stand(gx + 5.6, gzz + 9.4)); nem(nhay(gx - 4.6, gzz + 7.6)); const ty = gzz + 3.4, ray = m.prop(p => { for (let x = -14; x <= 14; x += 1.4) p.box(x, 0, 0, .5, .1, 2.3, WOOD); for (const z of [-.62, .62]) p.box(0, .1, z, 29, .1, .16, '#8c96ab'); }, gx, 0, ty, { shadow: false }), loc = m.prop(dauTau(TC[0]), gx - 24, 0, ty, { sr: 1.6 }), toaS = m.prop(toaTau('#ffb52e'), gx - 28, 0, ty, { sr: 1.6 }), soc = m.prop(() => {}, gx - 28, 0, ty, { sr: .8 }), sv = C.villager(LK); let dang = 'wave'; soc.g.add(sv.g); tick(x => sv.pose(dang, x)); soc.y0 = .9; soc.g.position.y = .9; nem(cot.move(gx, 0, gzz - .4, 500));
    const tu = nem(noi(E.go)); await Promise.all([loc.move(gx + 4, 0, ty, 2400), toaS.move(gx, 0, ty, 2400), m.tween(2400, u => soc.g.position.set(gx - 28 + 28 * u, .9, ty))]); await tu; soc.x = gx; soc.z = ty; await soc.move(gx - .6, 0, gzz + 7.4, 700, 1.6); await m.say(V.soc, '🐿️');
    nhun = true; nem(qua1(V.bum)); for (let i = 0; i < 3; i++) await gq.move(gq.x, 0, gq.z, 300, .9); const px = gq.x, pz = gq.z, hat = m.prop(banhKem, px, 0, pz, { sr: 1.3 }), nap = m.prop(p => { p.soft(0, 0, 0, 1.9, .34, 1.6, '#ff6b8a', { b: .1 }); p.at(0, .4, 0, 0, bow); }, px, 1.7, pz, { shadow: false }), con = { bow: true }, be = m.prop(goi(con, '#6cc06a'), px, 0, pz, { s: .55, sr: .5 }); be.g.visible = false;
    gq.g.visible = false; dang = 'cheer'; G.sfx('win'); G.burst(innerWidth * .4, innerHeight * .4); const giay = range(0, 17).map(i => m.prop(p => p.box(0, 0, 0, .34, .3, .06, ['#ff6b8a', GOLD, '#57bf62', '#5cc8ff', '#b48cff'][i % 5], { flat: 1 }), px, 1.8, pz, { shadow: false })); giay.forEach((g, i) => { nem(g.move(px + cos(i * 2.4) * (2 + i % 4), 0, pz + sin(i * 2.4) * (1.2 + i % 3 * .7), 1000 + i * 40, 3.4 + i % 3)); });
    m.play('cheer', 1200).catch(() => {}); nem(nap.move(px - 4.4, 0, pz + .8, 900, 3)); await m.tween(700, u => hat.g.scale.setScalar(.2 + .8 * u)); await m.nap(1100);
    be.g.visible = true; dang = 'talk'; G.sfx('pop'); await be.move(px + 1.5, 0, pz + 2.6, 700, 2.6); await qua1(V.khoan); if (lv !== 2) await noi(A.year); dang = 'cheer'; const chay = nem(qua1(V.nho)); for (const [x, z] of [[3.4, 2.4], [6.4, 1.8], [3, 3.4], [.4, 3]]) await be.move(px + x, 0, pz + z, 420, .8); await chay;
    void ray; lock(); m.shot({ x: gx, z: gzz + 6, y: 3.8, yaw: 0, dist: 19, pitch: .3 }); ai = null;
  }

  const lines = (h, s) => [...new Set([...[A, B, E, V].flatMap(o => Object.values(o)), ...ALL.flatMap(k => [thang(k), nayThang(k), N[k], vn(H(k)), vn(R(k)), en(H(k)), en(R(k))]), ...[5, 7, 10].map(sinh), ...Object.values(DIP).flatMap(d => [d.q, d.s]), ...CLUE.map(c => c.t), ...range(0, 6).flatMap(i => [ten(i), nay(i), mai(i), qua(i)]), gaNho(h, s)])];

  C.mission({ id: 'g_lich', kid: 'bum', area: 'toan', skill: 'toan.lich', title: 'Gói Quà không biết chờ', icon: '⏰', giver: 'npost', levels: 3, total: [5, 6, 6], thay: ['q_lich', 'q_thang', 'q_tauga'], story: (h, s, l) => [MO[(l || 1) - 1](h), V.vai], end, steps, lines });
})();

