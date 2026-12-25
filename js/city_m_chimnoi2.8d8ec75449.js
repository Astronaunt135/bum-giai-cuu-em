// Nhiệm vụ "Thợ đóng bè và đàn vịt con": đoán chìm hay nổi rồi thả vào bể thử, nhặt đồ làm bè, đóng bè, buộc phao, đón vịt con ngoài đảo... mà vịt con thì vốn biết bơi
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', WOOD = '#d99a55', IRON = '#b4bdcf', YEL = '#ffd23f', RED = '#f0584c', CREAM = '#fff8ea', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- hình 3D của các món đồ, đứng trên mặt đất, cỡ chừng 1.5
  const log = (p, r, l, c = '#a8693c') => { p.cyl(l / 2, r, 0, r, l, c, { rz: PI / 2, seg: 14, flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * l / 2 + .03, r, 0, r * .9, .06, '#f3cd94', { rz: PI / 2, seg: 14, flat: 1 }); p.cyl(s * l / 2 + (s > 0 ? .05 : .01), r, 0, r * .5, .06, '#d9a566', { rz: PI / 2, seg: 12, flat: 1 }); } for (const [x, y] of [[-.3, .5], [.2, .15], [.35, .75]]) p.box(x * l, r * (1 + y * .6), r * Math.sqrt(1 - y * y * .36) * .97, l * .26, r * .09, .04, '#7f4a28', { flat: 1 }); p.cyl(-l * .12, r * 1.7, 0, r * .26, r * .7, c, { seg: 8, rz: -.5 }); };
  const rock = (p, r, c = '#8f95a8') => { p.ball(0, r * .72, 0, r, c, { seg: 7, sy: .8, sz: .85 }); p.ball(r * .5, r * .5, r * .2, r * .62, '#a3a9ba', { seg: 6, sy: .85 }); p.ball(-r * .55, r * .42, r * .25, r * .55, '#7c8296', { seg: 6 }); p.ball(-r * .1, r * 1.12, r * .3, r * .36, '#bfc4d2', { seg: 6, sy: .5 }); };
  const spoon = (p, c, c2) => { p.ball(-.62, .5, 0, .42, c, { seg: 14, sy: 1, sz: .3 }); p.ball(-.62, .5, .1, .3, c2, { seg: 12, sz: .25, flat: 1 }); p.cyl(.95, .5, 0, .11, 1.3, c, { rz: PI / 2, seg: 8, r2: .08 }); p.ball(.95, .5, 0, .15, c, { seg: 8 }); };
  const gores = (p, n, cols, x, y, z, sx, sy, sz) => { const g = new p.T.SphereGeometry(1, 3, 10, 0, 2 * PI / n); for (let i = 0; i < n; i++) p.raw(g, x, y, z, sx, sy, sz, cols[i % cols.length], { ry: i * 2 * PI / n, flat: 1 }); g.dispose(); };
  const donut = (p, x, y, z, r, k, o = {}) => { const g = new p.T.TorusGeometry(1, k / r, 8, 4, PI / 4); for (let i = 0; i < 8; i++) p.raw(g, x, y, z, r, r, r, i % 2 ? '#ffffff' : RED, { flat: 0, rz: i * PI / 4, ...o }); g.dispose(); };
  // key: [tên, nổi?, vì sao, hình, phần nằm dưới nước khi nổi]
  const IT = {
    da: ['Hòn đá', 0, 'Đá đặc và nặng, nên đá chìm.', p => rock(p, .78)],
    ta: ['Quả tạ sắt', 0, 'Quả tạ bằng sắt, nên nó chìm.', p => { p.cyl(.5, .55, 0, .13, 1, IRON, { rz: PI / 2, seg: 8 }); for (const s of [-1, 1]) { p.cyl(s * .66 + .2, .55, 0, .55, .4, '#59627a', { rz: PI / 2, seg: 12 }); p.cyl(s * .66 + (s > 0 ? .24 : -.2), .55, 0, .24, .06, '#ffd23f', { rz: PI / 2, seg: 10, flat: 1 }); } }],
    khoa: ['Chìa khoá', 0, 'Chìa khoá bằng sắt, nên nó chìm.', p => { p.ring(-.52, .62, 0, .36, .13, IRON, { seg: 16 }); p.box(.42, .52, 0, 1.2, .22, .2, IRON); for (const x of [.55, .88]) p.box(x, .2, 0, .19, .4, .2, IRON); }],
    dinh: ['Cái đinh', 0, 'Cái đinh bằng sắt, nên nó chìm.', p => { p.cyl(.55, .5, 0, .13, 1.2, IRON, { rz: PI / 2, seg: 10 }); p.cyl(.72, .5, 0, .4, .16, '#8d97ab', { rz: PI / 2, seg: 14 }); p.cone(-.62, .5, 0, .13, .4, IRON, { rz: PI / 2, seg: 10 }); }],
    xu: ['Đồng xu', 0, 'Đồng xu nhỏ mà bằng kim loại, nên chìm.', p => { p.cyl(0, .5, -.07, .5, .14, '#ffc531', { rx: PI / 2, seg: 20 }); for (const s of [-1, 1]) { p.ring(0, .5, s * .07, .42, .05, '#d99211', { seg: 20 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.257) * .13, .5 + Math.cos(i * 1.257) * .13, s * .08, .11, '#d99211', { seg: 6, sz: .4, flat: 1 }); } }],
    soi: ['Viên sỏi', 0, 'Viên sỏi tuy nhỏ mà đặc, nên nó chìm.', p => { p.ball(0, .34, 0, .5, '#c9a98e', { seg: 12, sy: .66, sz: .8 }); p.ball(0, .36, .02, .505, '#f1dfcd', { seg: 12, sy: .16, sz: .8, rz: .25 }); }],
    bis: ['Viên bi sắt', 0, 'Viên bi sắt đặc ruột, nên nó chìm.', p => { p.ball(0, .52, 0, .52, '#69738c', { seg: 16 }); p.ball(-.17, .74, .36, .13, '#eef2fa', { seg: 8, sy: .8, sz: .5, flat: 1 }); }],
    thias: ['Thìa sắt', 0, 'Thìa này bằng sắt, nên nó chìm.', p => spoon(p, IRON, '#e4e9f3')],
    tang: ['Tảng đá to', 0, 'Tảng đá to và đặc, nên nó chìm.', p => rock(p, 1.35)],
    bong: ['Quả bóng', 1, 'Trong bóng đầy không khí, nên bóng nổi.', p => { gores(p, 6, [RED, '#ffffff', '#3f9ff0', '#ffffff', YEL, '#ffffff'], 0, .66, 0, .66, .66, .66); p.ball(0, 1.3, 0, .1, INK, { seg: 7, sy: .4 }); }, .25],
    go: ['Khúc gỗ', 1, 'Gỗ nhẹ hơn nước, nên gỗ nổi.', p => log(p, .42, 1.6), .45],
    phao: ['Cái phao', 1, 'Trong phao đầy không khí, nên phao nổi.', p => donut(p, 0, .7, 0, .5, .2), .3],
    dua: ['Quả dưa hấu', 1, 'Dưa hấu to mà vẫn nhẹ hơn nước, nên nổi.', p => { gores(p, 12, ['#2f8f43', '#8fd66b'], 0, .62, 0, .8, .62, .66); p.cyl(0, 1.2, 0, .06, .24, '#6b8f3a', { seg: 6, rz: .3 }); }, .85],
    chai: ['Chai nhựa rỗng', 1, 'Trong chai đầy không khí, nên chai nổi.', p => { p.cyl(.35, .42, 0, .4, 1, '#aee6fb', { rz: PI / 2, seg: 14 }); p.cyl(-.62, .42, 0, .4, .4, '#aee6fb', { rz: PI / 2, seg: 14, r2: .16 }); p.cyl(-.98, .42, 0, .19, .22, RED, { rz: PI / 2, seg: 10 }); p.cyl(.16, .42, 0, .415, .5, '#58c46a', { rz: PI / 2, seg: 14, flat: 1 }); p.ball(-.1, .42, .4, .15, '#ffffff', { seg: 8, sz: .3, flat: 1 }); }, .25],
    tao: ['Quả táo', 1, 'Trong táo có nhiều không khí, nên táo nổi.', p => { p.ball(0, .58, 0, .58, '#f2443f', { seg: 14, sy: .92 }); p.cyl(0, 1.02, 0, .06, .32, '#6b4a35', { seg: 6, rz: -.2 }); p.ball(.26, 1.28, 0, .22, '#5cc54a', { sy: .35, seg: 8, rz: .3 }); }, .8],
    bi: ['Quả bí ngô', 1, 'Trong bí ngô có khoảng rỗng, nên nó nổi.', p => { for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .34, .52, Math.sin(i * PI / 4) * .34, .46, i % 2 ? '#ff9838' : '#ffab52', { seg: 10, sy: 1.08 }); p.cyl(0, .92, 0, .13, .34, '#4f9a3c', { seg: 7, r2: .09, rz: -.25 }); }, .6],
    thiag: ['Thìa gỗ', 1, 'Thìa này bằng gỗ, nên nó nổi.', p => spoon(p, '#b8743c', '#e0a865'), .5],
    than: ['Thân cây to', 1, 'Thân cây to mà vẫn nhẹ hơn nước, nên nổi.', p => { log(p, .72, 3); p.ball(.9, 1.75, 0, .4, '#5cc54a', { seg: 8, sy: .5 }); p.ball(.6, 1.6, .1, .3, '#6cc95a', { seg: 8, sy: .5 }); }, .8],
    ts: ['Thuyền sắt', 1, 'Lòng thuyền rỗng, chứa không khí, nên nó nổi.', p => { const c = '#aab4c8'; p.box(0, .02, 0, 1.9, .16, .9, c); for (const s of [-1, 1]) { p.box(0, .1, s * .5, 2.1, .72, .12, c, { rx: s * .16 }); for (let i = 0; i < 5; i++) p.ball(-.8 + i * .4, .62, s * .62, .07, '#6c7690', { seg: 6 }); p.box(s * 1.05, .1, 0, .12, .74, 1.05, c, { rz: -s * .3 }); } p.box(0, .19, 0, 1.8, .04, .86, '#59627a', { flat: 1 }); }, .4],
  };
  const NOI = { 1: ['bong', 'go', 'phao'], 2: ['dua', 'go', 'chai', 'bong', 'tao'], 3: ['tao', 'bi', 'chai', 'dua'] }, CHIM = { 1: ['da', 'khoa', 'ta'], 2: ['xu', 'da', 'khoa', 'dinh'], 3: ['xu', 'soi', 'bis', 'dinh', 'khoa'] };
  const ten = k => IT[k][0] + '.', vi = k => IT[k][2];

  // ---------- câu nói
  const S = {
    can: (n, e) => `Có ${N[n]} em vịt. Mỗi em cần ${N[e]} cái phao.`, co: k => `Bè có sẵn ${N[k]} cái rồi. Con lấy thêm cho đủ nhé.`, lay: g => `Con lấy ${N[g]} cái phao.`,
    nhan: (n, e) => (e === 1 ? `${cap(N[n])} em, mỗi em một phao, là ${N[n]} phao.` : `${cap(N[n])} em, mỗi em hai phao, là ${N[2 * n]} phao.`), them: (k, t) => `Có ${N[k]} rồi, thêm ${N[t - k]} là đủ ${N[t]}.`,
  };
  const T = {
    be: 'Con ra bể thử nước với bác nhé.', doan: 'Con đoán xem thứ này nổi hay chìm.', doanB: 'Đoán xong, mình thả xuống nước thử liền!', uot: 'Tõm! Ướt hết cả mũ bác rồi!',
    nhat: 'Bè phải nổi. Con nhặt hết những thứ nổi được nhé.', nhatOk: 'Toàn đồ nổi! Đủ để đóng bè rồi.', neo: 'Neo thì phải chìm. Con nhặt hết những thứ chìm nhé.', neoOk: 'Toàn đồ chìm! Neo này chắc lắm.',
    cot: 'Bè cần cột buồm thật to.', cotB: 'Thứ nào vừa to, vừa nổi?', sat: 'Cả ba thứ này đều bằng sắt.', satB: 'Vậy mà có một thứ vẫn nổi. Thứ nào nhỉ?', tau: 'Thuyền rỗng lòng nên nổi, giống Tàu Vui của bác đó!',
    dong: 'Bè này còn khúc bị chìm.', dongB: 'Con đi vào vòng tròn để đổi từng khúc nhé.', doiK: 'Con đổi các khúc cho bè nổi nhé.', luat: 'Hai khúc ngoài giống nhau, hai khúc giữa khác khúc ngoài.', dau: 'Hai khúc ngoài cùng phải giống nhau.', giua: 'Hai khúc ở giữa thì khác khúc ngoài cùng.',
    k_da: 'Khúc này bằng đá, đá thì chìm.', k_sat: 'Khúc này bằng sắt đặc, sắt đặc thì chìm.', uc: 'Ục ục ục! Bè chìm nghỉm rồi!', lech: 'Hai đầu khác nhau nên bè bị nghiêng.', giong: 'Khúc ở giữa đang giống khúc ngoài cùng.', beOk: 'Bè nổi rồi! Khúc nào cũng nổi thì bè mới nổi.',
    xe: 'Con chở bè ra Bãi Biển nhé!', kia: 'Đàn vịt con ở trên đảo kìa!', nang: 'Ôi, bè nặng quá, sắp chìm rồi!', phaoB: 'Con lấy đủ phao cho cả đàn nhé.', thieu: 'Như vậy vẫn chưa đủ phao.', thua: 'Như vậy là thừa phao rồi.',
    doi: 'Trời ơi! Các em vịt đòi nhảy xuống nước!', hoi: 'Vịt con xuống nước thì nổi hay chìm?', nho: 'Con nhớ xem, vịt trong ao làm gì nhé.', nhoB: 'Vịt có lông không thấm nước, nên vịt nổi.',
    dau2: 'Tõm tõm tõm! Ơ, các em đâu hết rồi?', la: 'Cạp cạp! Tụi cháu là vịt mà! Vịt nổi chứ!', sao: 'Ủa, sao các cháu không tự bơi về? Con lại gần hỏi nhé.', vui: 'Suỵt! Tại đi bè vui quá trời!', quen: 'Ơ, bác cũng là vịt, mà bác quên mất!', an: 'Gần nước, con luôn đi cùng người lớn nhé!',
  };
  const story = h => [`${h} ơi, đàn vịt con ngủ quên ngoài đảo nhỏ!`, 'Con làm thợ đóng bè, đón các em về giúp bác nhé?'], end = 'Cạp cạp! Cám ơn thợ đóng bè tài giỏi nhất bến cảng!';

  // ---------- nhãn Nổi, Chìm
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const card = noi => `<svg viewBox="0 0 140 140"><rect x="6" y="52" width="128" height="82" rx="14" fill="#5cc3f2" ${st}/><path d="M8 54q15 -14 31 0t31 0t31 0t31 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="${noi ? 42 : 108}" r="22" fill="${noi ? '#ffd23f' : '#8f95a8'}" ${st}/>${noi ? '<path d="M50 60q10 -8 20 0t20 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' : `<path d="M70 8V66M54 52L70 70L86 52" fill="none" ${st} stroke-width="8"/>`}</svg><span style="font-size:40px">${noi ? 'NỔI' : 'CHÌM'}</span>`;
  const PH = `<svg viewBox="0 0 60 60" style="width:40px;height:40px;display:block"><circle cx="30" cy="30" r="19" fill="none" stroke="${INK}" stroke-width="19"/><circle cx="30" cy="30" r="19" fill="none" stroke="#fff" stroke-width="13"/><circle cx="30" cy="30" r="19" fill="none" stroke="${RED}" stroke-width="13" stroke-dasharray="14.9 14.9"/></svg>`;
  const DOI = `<svg viewBox="0 0 60 60" style="width:52px;height:52px"><path d="M12 26A19 19 0 0 1 46 20M48 34A19 19 0 0 1 14 40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M50 8V24H34ZM10 52V36H26Z" fill="${INK}"/></svg>`;

  // ---------- vật trong cảnh
  const WL = 2.95, FL = .6;                                                     // mặt nước và đáy bể
  const tank = p => {
    p.box(0, 0, 0, 10.4, .5, 3, WOOD); for (let i = 0; i < 9; i++) p.box(-4.6 + i * 1.15, .06, 1.51, .1, .38, .04, '#a8693c', { flat: 1 }); p.box(0, .48, 0, 9.9, .12, 2.6, '#f6dfa8', { flat: 1 });
    p.box(0, .5, -1.3, 10, 2.95, .1, '#cfeffc', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * 5, .5, -1.3, .24, 3, .24, YEL); p.box(s * 5, .5, 1.3, .24, 2.5, .24, YEL); }
    p.box(0, 3.4, -1.3, 10.3, .2, .26, YEL); p.box(0, WL - .06, 1.27, 10, .07, .07, '#ffffff', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 5, 2.95, 0, .2, .14, 2.6, YEL);
    for (const [x, c] of [[-4.4, '#ff8f6b'], [-3.9, '#ffc94d'], [4.3, '#c79bff'], [3.8, '#ff9fc4']]) p.ball(x, .68, -.9, .2, c, { seg: 7, sy: .7 }); for (const x of [-4.5, 4.5]) for (let i = 0; i < 3; i++) p.cyl(x + (i - 1) * .16, .6, -1.05, .06, 1 + i * .3, '#4fb866', { seg: 5, rz: (i - 1) * .12 });
    p.sign(0, .06, 1.56, 'BỂ THỬ NƯỚC', { w: 3.6, h: .42, bg: '#2f62b5', fg: '#ffffff', board: false });
  };
  const splash = p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.cos(a) * (.6 + (i % 3) * .2), .3 + (i % 4) * .3, Math.sin(a) * .5, .15 - (i % 3) * .025, i % 2 ? '#ffffff' : '#bfeaff', { seg: 6, flat: 1 }); } };
  const bubs = p => { for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 2.3) * .4, i * .22, 0, .08 + (i % 3) * .035, '#f2fcff', { seg: 6, flat: 1 }); };
  // một khúc của bè: nằm dọc theo z, giữa ở gốc
  const MAT = {
    go: p => { p.cyl(0, 0, -1.3, .92, 2.6, '#a8693c', { rx: PI / 2, seg: 16, flat: 1 }); p.cyl(0, 0, 1.28, .82, .06, '#f3cd94', { rx: PI / 2, seg: 16, flat: 1 }); p.ring(0, 0, 1.35, .5, .05, '#b9803f', { seg: 16, flat: 1 }); p.ring(0, 0, 1.35, .22, .05, '#b9803f', { seg: 12, flat: 1 }); for (const z of [-.7, 0, .7]) p.box(.1, .88, z, .5, .05, .1, '#7f4a28', { flat: 1 }); },
    phao: p => { p.cyl(0, 0, -1.3, .92, 2.6, '#3f9ff0', { rx: PI / 2, seg: 16 }); for (const z of [-.8, .7]) p.cyl(0, 0, z, .97, .18, '#2b78c4', { rx: PI / 2, seg: 16 }); p.cyl(0, 0, 1.28, .8, .06, '#7cc4ff', { rx: PI / 2, seg: 16, flat: 1 }); p.cyl(.3, .3, 1.3, .2, .12, '#ffffff', { rx: PI / 2, seg: 10, flat: 1 }); },
    da: p => { p.ball(0, 0, 0, .95, '#8f95a8', { seg: 7, sz: 1.35 }); p.ball(.1, -.1, .75, .78, '#a3a9ba', { seg: 6, sz: .7 }); p.ball(-.35, .3, .85, .4, '#c3c8d5', { seg: 6, sz: .6 }); p.ball(0, .1, -.8, .75, '#7c8296', { seg: 6 }); p.ball(.45, -.35, 1.05, .28, '#7c8296', { seg: 6 }); },
    sat: p => { p.box(0, -.8, 0, 1.75, 1.6, 2.6, '#b4bdcf'); p.box(0, -.62, 1.3, 1.4, 1.24, .06, '#d5dbe7', { flat: 1 }); for (const x of [-.6, .6]) for (const y of [-.5, .5]) p.ball(x * .85, y * .85, 1.36, .13, '#59627a', { seg: 8, flat: 1 }); for (const s of [-1, 1]) p.box(0, -.06, 1.35, .9, .12, .05, '#8d97ab', { flat: 1, rz: s * .75 }); },
  };
  const plank = w => p => { for (const z of [-.75, .75]) { p.box(0, .9, z, w, .16, .5, '#e9b878'); for (let i = 0; i < 4; i++) p.box((i - 1.5) * w / 4, 1.05, z, .16, .05, .54, CREAM, { flat: 1 }); } };
  const mast = p => { p.cyl(0, .9, -.6, .13, 4, '#a8693c', { seg: 8 }); p.box(.95, 2.5, -.6, 1.7, .12, .1, '#a8693c'); const g = new p.T.BufferGeometry(); g.setAttribute('position', new p.T.Float32BufferAttribute([.1, 2.6, -.6, 1.8, 2.6, -.6, .1, 4.8, -.6, .1, 2.6, -.62, .1, 4.8, -.62, 1.8, 2.6, -.62], 3)); g.setAttribute('normal', new p.T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1], 3)); p.raw(g, 0, 0, 0, 1, 1, 1, '#ff8a6b', { flat: 1 }); g.dispose(); p.ball(0, 5, -.6, .2, YEL, { seg: 8 }); };
  const SCARF = [RED, '#3f9ff0', '#62bf55', '#c47bf0', '#ff9440'];
  const duck = i => p => {
    const Y = i % 2 ? '#ffe98a' : '#ffd93f'; p.ball(0, .5, 0, .56, Y, { seg: 14, sy: .85, sz: 1.1 }); p.cone(0, .62, -.45, .24, .5, Y, { seg: 7, rx: -.9 }); p.ball(0, 1.2, .16, .44, Y, { seg: 16 }); p.ball(0, .36, .3, .38, '#fff6cf', { seg: 10, sz: .85 });
    for (const s of [-1, 1]) { p.ball(s * .53, .58, -.02, .3, '#ffc52b', { seg: 9, sz: 1.2, sy: .75, rz: s * .3 }); p.ball(s * .17, 1.3, .55, .085, INK, { seg: 8 }); p.ball(s * .15, 1.34, .62, .03, '#ffffff', { seg: 5 }); p.ball(s * .3, 1.14, .5, .09, '#ff9fb2', { seg: 7, sz: .4 }); p.ball(s * .2, .06, .22, .19, '#ff9440', { seg: 8, sy: .35, sz: 1.3 }); }
    p.ball(0, 1.15, .62, .2, '#ff9440', { seg: 10, sy: .42, sz: 1.1 }); p.cone(0, 1.55, .1, .07, .24, Y, { seg: 5, rz: .3 }); p.cone(0, 1.55, .08, .06, .2, Y, { seg: 5, rz: -.4 }); p.ring(0, .88, .08, .34, .1, SCARF[i % 5], { rx: PI / 2, seg: 14 }); p.box(.24, .52, .42, .16, .36, .08, SCARF[i % 5], { rz: .25 });
  };
  const PW = 8.7, PD = 2.75;
  const bay = p => { p.ball(0, .02, 0, PW + .55, '#f3dca6', { sy: .006, sz: (PD + .55) / (PW + .55), seg: 32, flat: 1 }); p.ball(0, .05, 0, PW, '#ffffff', { sy: .006, sz: PD / PW, seg: 32, flat: 1 }); p.ball(0, .07, 0, PW - .25, '#45bbea', { sy: .006, sz: (PD - .2) / (PW - .25), seg: 32, flat: 1 }); for (let i = 0; i < 9; i++) p.box(-6.4 + i * 1.6, .13, ((i * 37 % 10) / 10 - .5) * 3.6, 1, .02, .1, '#c9f0ff', { flat: 1 }); };
  const island = p => { p.ball(0, 0, 0, 1.9, '#f3d48e', { seg: 16, sy: .32, sz: .85 }); p.tree(-.9, -.6, { kind: 'palm', s: .95 }); p.ball(-.4, .55, -.6, .2, '#8a5a34', { seg: 7 }); };

  async function steps(m, lv) {
    const B = C.blocks.port, E = C.blocks.beach, bx = B.x, bz = B.z + .4, P = C.player, giver = m.npc('nport'), L1 = lv === 1, TH = window.THREE;
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, bg = p => { if (p && p.catch) p.catch(() => {}); return p; };
    const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; }, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    m.clean(() => { if (giver) { giver.to = null; giver.y = 0; giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const stand = (x, z, y = 0, yaw = 0) => { giver.to = null; giver.x = x; giver.z = z; giver.y = y; giver.yaw = yaw; };
    const spray = (x, y, z, k = 1) => { const s = m.prop(splash, x, y, z, { shadow: false }); G.sfx('pop'); bg(m.tween(650, u => { s.g.scale.set(k * (.4 + u), Math.max(.02, k * Math.sin(u * PI) * 1.7), k * (.4 + u * .6)); }).then(() => s.remove())); };

    // ---------- bể kính trong suốt để thử chìm nổi
    const box = m.prop(tank, bx, 0, bz, { shadow: false }), clear = (w, h, d, y, c, op) => { const g = new TH.Mesh(new TH.BoxGeometry(w, h, d), new TH.MeshLambertMaterial({ color: c, transparent: true, opacity: op, depthWrite: false })); g.position.set(0, y + h / 2, 0); box.g.add(g); return g; };
    clear(9.7, WL - .6, 2.4, .6, '#2fa9ee', .24); clear(9.7, .05, 2.4, WL - .02, '#d9f6ff', .35);
    const steps3 = m.prop(p => { for (const [y, w] of [[0, 2.4], [.8, 1.9]]) { p.box(0, y, 0, w, .8, 1.5, '#e0a45c'); p.box(0, y + .3, .76, w, .14, .05, '#a87343', { flat: 1 }); } }, bx, 0, bz - 2.45); stand(bx, bz - 2.45, 1.95);
    const slot = (i, n) => bx + (i - (n - 1) / 2) * (n > 4 ? 1.95 : 2.2);
    // thả một món vào bể: nổi thì nhấp nhô trên mặt nước, chìm thì xuống tận đáy
    const drop = async (k, x, s = 1.1, big = 1) => {
      const [, f, , b, sub = 0] = IT[k], r = m.prop(b, P.x, 2.6, P.z, { s, shadow: false }), z = bz + .45; await r.move(x, WL + .5, z, 650, 1.8); spray(x, WL, bz + .3, big);
      if (f) { const y = WL - sub * s; await r.move(x, y - .7, z, 260); await r.move(x, y, z, 380); r.bob = tick(t => { r.g.position.y = r.y0 + Math.sin(t * 2 + x) * .07; r.g.rotation.z = Math.sin(t * 1.5 + x) * .06; }); }
      else { const u = m.prop(bubs, x, FL + .6, bz + .6, { shadow: false }); bg(u.move(x, WL - 1.2, bz + .6, 1100).then(() => u.remove())); await r.move(x, FL, z, 950); }
      return r;
    };
    await m.go({ x: bx, z: bz + 6 }, { say: T.be, icon: '💧' });

    // 1. ĐOÁN RỒI THẢ
    {
      const nf = lv === 1 ? 2 : lv === 2 ? pick([2, 3]) : pick([1, 2]), nc = lv === 1 ? 2 : lv === 2 ? 5 - nf : 3 - nf, ks = [...some(NOI[lv], nf), ...some(CHIM[lv], nc), ...(lv === 3 ? ['thiag', 'thias'] : [])], n = ks.length, inn = []; let i = 0;
      await m.sort({ key: 'doan-' + ks.slice().sort().join('-'), label: 'Đoán nổi hay chìm: ' + ks.map(k => IT[k][0].toLowerCase()).join(', '), gap: 15.6, shot: { z: B.z + 6.8, y: 2.1, dist: 18, pitch: .42 }, bins: [{ id: 'n', html: card(1), color: '#ffd97a' }, { id: 'c', html: card(0), color: '#8fd3ff' }], items: ks.map(k => ({ k, bin: IT[k][1] ? 'n' : 'c', build: p => p.at(0, 0, 0, 0, IT[k][3], 1.05) })),
        ask: [T.doan, T.doanB], show: it => m.say(ten(it.k)),
        // đoán chưa đúng thì cứ thả thử cho bé thấy tận mắt, rồi vớt lên cho bé chọn lại
        explain: async it => { if (P.held) P.held.visible = false; const r = await drop(it.k, slot(i, n)); await m.say(vi(it.k)); if (r.bob) r.bob(); await r.move(P.x, 2.6, P.z, 500, 1.6); r.remove(); if (P.held) P.held.visible = true; }, brief: it => vi(it.k),
        placed: async it => { const last = i === n - 1; const [r] = await Promise.all([drop(it.k, slot(i++, n), 1.1, last ? 2.4 : 1), m.say(vi(it.k))]); inn.push(r); if (last) { hold(); giver.anim = 'cheer'; for (const d of [-1, 0, 1]) spray(bx + d, WL + .9, bz - 1.4, 1.4); bg(m.nap(900).then(() => { giver.anim = 'idle'; })); await m.say(T.uot); } } });
      inn.forEach(r => { if (r.bob) r.bob(); r.remove(); });
    }

    // 2. NHẶT ĐỒ: mức 1, 2 nhặt đồ nổi làm bè; mức 3 nhặt đồ chìm làm neo
    {
      const neo = lv === 3, good = neo ? some([...CHIM[3], 'thias'], 4) : some(NOI[lv], L1 ? 3 : 4), bad = neo ? some([...NOI[3], 'thiag'], 3) : some(CHIM[lv], L1 ? 2 : 3), ks = [...good, ...bad]; let j = 0;
      const sp = G.shuffle([[-8.6, 4.6], [-3, 4.2], [3, 4.2], [8.6, 4.6], [-6, 8.4], [0, 8], [6, 8.4]]).slice(0, ks.length).map(([x, z]) => ({ x: B.x + x + Math.random() * .8 - .4, z: B.z + z + Math.random() * .6 }));
      const pile = m.prop(p => { p.soft(0, 0, 0, 2.6, .7, 1.6, '#e0a45c', { b: .1 }); p.box(0, .5, 0, 2.3, .25, 1.3, '#a87343', { flat: 1 }); }, bx + 8, 0, bz); const got = [];
      await m.collect({ key: (neo ? 'neo-' : 'be-') + good.slice().sort().join('-'), label: neo ? 'Nhặt đồ chìm làm neo' : 'Nhặt đồ nổi làm bè', spots: sp, items: ks.map(k => ({ k, ok: good.includes(k), build: p => p.at(0, 0, 0, 0, IT[k][3], 1.3) })), ask: neo ? T.neo : T.nhat, explain: o => vi(o.k),
        found: async o => { const a = j++, r = m.prop(IT[o.k][3], P.x, 2.5, P.z, { s: .8, shadow: false }); got.push(r); await r.move(bx + 8 + (a % 2 ? .6 : -.6), .6 + (a > 1 ? .6 : 0), bz + (a > 1 ? -.3 : .2), 420, 1.6); }, after: neo ? T.neoOk : T.nhatOk });
      pile.remove(); got.forEach(r => r.remove());
    }

    // 3. (mức 2, 3) to mà vẫn nổi; cùng bằng sắt mà vẫn nổi
    if (!L1) {
      const sat = lv === 3, ks = sat ? ['ts', 'bis', 'thias'] : ['than', 'tang', 'xu'];
      await m.choose({ key: sat ? 'sat-ma-noi' : 'to-ma-noi', label: sat ? 'Đồ sắt nào nổi: thuyền rỗng lòng' : 'Vật to mà nổi: thân cây', options: ks.map((k, i) => ({ k, ok: !i, build: p => p.at(0, .2, -1, 0, IT[k][3], k === 'than' ? .95 : k === 'tang' ? .95 : 1.45) })), ask: sat ? [T.sat, T.satB] : [T.cot, T.cotB], explain: o => vi(o.k),
        after: async o => { if (sat) m.shot({ x: bx - 1, z: B.z - 1, y: 3.6, yaw: 0, dist: 18, pitch: .3 }); const r = await Promise.all([drop(o.k, bx, sat ? 1.5 : 1.1, 1.8), m.say(sat ? T.tau : vi(o.k))]); await m.nap(500); r[0].bob(); r[0].remove(); } });
    }

    // 4. ĐÓNG BÈ: đổi từng khúc cho tới khi khúc nào cũng nổi, rồi thả xuống bể
    const n = L1 ? 3 : 4, W = 2.2, kinds = L1 ? ['da', 'go'] : lv === 2 ? ['sat', 'go', 'da', 'phao'] : ['go', 'da', 'phao', 'sat'], F = { go: 1, phao: 1 }, px = i => (i - (n - 1) / 2) * W;
    const raft = m.prop(() => {}, bx, 4.35, bz, { shadow: false }), cur = [], pcs = [], put = (i, k) => { if (pcs[i]) { raft.g.remove(pcs[i]); pcs[i].traverse(o => o.geometry && o.geometry.dispose()); } cur[i] = k; const g = pcs[i] = mesh(MAT[k]); g.position.x = px(i); raft.g.add(g); };
    m.clean(() => raft.g.traverse(o => o.geometry && o.geometry.dispose())); raft.g.add(mesh(plank(n * W)));
    {
      const first = L1 ? G.shuffle(['da', 'da', 'go']) : lv === 2 ? G.shuffle(['da', 'sat', pick(['go', 'phao']), pick(['da', 'sat'])]) : ['go', pick(['da', 'sat']), 'go', 'phao']; first.forEach((k, i) => put(i, k)); stand(B.x + 8.7, B.z + .6, 0, -.4); steps3.g.visible = false;
      const bars = m.prop(p => { for (const s of [-1, 1]) p.box(s * n * W * .36, 3.32, 0, .3, .14, 3.4, '#a8693c'); }, bx, 0, bz, { shadow: false }), up = ms => raft.move(bx, 4.35, bz, ms), good = lv === 3 ? (pick([0, 1]) ? ['go', 'phao', 'phao', 'go'] : ['phao', 'go', 'go', 'phao']) : first.map(k => (F[k] ? k : 'go'));
      const turn = i => { put(i, kinds[(kinds.indexOf(cur[i]) + 1) % kinds.length]); bg(m.tween(300, u => { pcs[i] && pcs[i].scale.setScalar(.75 + .25 * u); })); };
      const sink = async r => {                                                 // bè hỏng thì chìm ục ục về phía khúc nặng
        bars.g.visible = false; const s = r.bad.reduce((a, i) => a + px(i), 0), lean = r.bad.length ? -Math.sign(s) * Math.min(.1, Math.abs(s) * .03) : .1, y1 = r.bad.length ? 1.55 : WL + .25; await raft.move(bx, WL + .3, bz, 350); spray(bx - 2.4, WL, bz + .5, 1.6); spray(bx + 2.4, WL, bz + .5, 1.6);
        const go = Promise.all([raft.move(bx, y1, bz, 1300), m.tween(1300, u => { raft.g.rotation.z = lean * u; })]); await Promise.all([go, m.say(r.bad.length ? T.uc : r.p === 'dau' ? T.lech : T.giong)]);
      }, back = async () => { raft.g.rotation.z = 0; await up(500); bars.g.visible = true; };
      await m.make({ key: 'dongbe-' + first.join('-'), label: lv === 3 ? 'Đóng bè nổi, hai đầu giống nhau' : 'Đóng bè: đổi khúc chìm thành khúc nổi', okAt: [7.8, -.6], shot: { z: -2, y: 2.1, dist: 18.5, pitch: .42 },
        build: a => { for (let i = 0; i < n; i++) a.pad(px(i) * 1.12, -1.7, DOI, () => turn(i), { pad: false, r: 1.15, y: .75, build: p => { p.cyl(0, -.06, 0, 1.08, .16, INK, { seg: 22 }); p.cyl(0, .02, 0, .95, .14, ['#ff9fc4', '#ffd97a', '#b7ec9c', '#cdb4ff'][i], { seg: 22, flat: 1 }); } }); },
        check: () => { const bad = range(0, n - 1).filter(i => !F[cur[i]]); if (bad.length) return { bad }; if (lv === 3) { if (cur[0] !== cur[3]) return { bad, p: 'dau' }; if (cur[1] !== cur[2] || cur[1] === cur[0]) return { bad, p: 'giua' }; } return true; },
        reset: () => { bg(back()); }, wrong: () => { good.forEach((k, i) => put(i, k)); put(1, 'da'); }, solve: async fast => { for (let i = 0; i < n; i++) if (cur[i] !== good[i]) { put(i, good[i]); if (!fast) { G.sfx('pop'); await m.nap(800); } } },
        ask: lv === 3 ? [T.doiK, T.luat] : [T.dong, T.dongB], explain: async r => { await sink(r); const chi = (r.bad.length ? [r.bad[0]] : r.p === 'dau' ? [0, 3] : [1, 2]).map(i => pcs[i]); bg(m.tween(1800, u => chi.forEach(g => g.scale.setScalar(1 + .2 * Math.abs(Math.sin(u * PI * 3)))))); await m.say(r.bad.length ? T['k_' + cur[r.bad[0]]] : r.p === 'dau' ? T.dau : T.giua); },
        after: async () => { bars.g.visible = false; await raft.move(bx, WL + .3, bz, 400); spray(bx - 2.4, WL, bz + .5, 1.6); spray(bx + 2.4, WL, bz + .5, 1.6); await raft.move(bx, WL - .3, bz, 300); await raft.move(bx, WL + .2, bz, 400); const off = tick(t => { raft.g.position.y = raft.y0 + Math.sin(t * 2) * .07; }); await m.say(T.beOk); off(); } });
      bars.remove();
    }

    // ---------- chở bè ra biển. Vịnh nhỏ, đảo cát và đàn vịt đã đợi sẵn
    const nd = L1 ? pick([3, 4, 5]) : pick([3, 4]), ex = E.x, ez = E.z - .4, RS = .62;
    m.prop(bay, ex, 0, ez, { shadow: false }); m.prop(island, ex - 6.5, 0, ez - .3, { shadow: false }); raft.g.visible = false; if (!L1) raft.g.add(mesh(mast)); else raft.g.add(mesh(p => { p.cyl(0, .9, -.6, .1, 2.6, '#a8693c', { seg: 8 }); p.box(.62, 2.7, -.6, 1.2, .75, .06, '#ff8a6b'); p.ball(0, 3.55, -.6, .17, YEL, { seg: 8 }); }));
    const HI = [[-5.4, .5], [-6.4, .75], [-7.4, .5], [-5.9, -.3], [-7, -.2]], ds = range(0, nd - 1).map(i => { const r = m.prop(duck(i), ex + HI[i][0], .42, ez + HI[i][1], { s: .85, shadow: false }); r.i = i; r.on = null; return r; });
    const seat = i => [(i - (nd - 1) / 2) * (nd > 4 ? 1.02 : 1.15), .55, .35 - (i % 2) * .4]; let low = 0, hop = 1; const RY = .42;
    // bè nhấp nhô, vịt ngồi trên bè thì đi theo bè
    tick(t => { if (!raft.sea) return; raft.g.position.y = raft.y0 - low + Math.sin(t * 1.9) * .05; raft.g.rotation.z = Math.sin(t * 1.4) * .025; for (const d of ds) if (d.on) { d.x = raft.g.position.x + d.on[0]; d.z = raft.g.position.z + d.on[2]; d.g.position.set(d.x, raft.g.position.y + d.on[1] + Math.abs(Math.sin(t * 5 + d.i)) * .16 * hop, d.z); d.y0 = raft.g.position.y + d.on[1]; } });
    let wait = true; tick(t => { if (wait) for (const d of ds) d.g.position.y = d.y0 + Math.abs(Math.sin(t * 4 + d.i * .9)) * .35; });
    const small = { build: p => { for (let i = 0; i < n; i++) p.at(px(i) * .42, .45, 0, 0, MAT[cur[i]], .42); p.at(0, .45, 0, 0, plank(n * W), .42); } };
    m.carry(small); await m.ride('buggy', { say: T.xe }); await m.go({ x: ex + 12, z: E.z + 20.6 }, { icon: '🏖️', r: 5.5 }); m.unride(); stand(ex + 8.7, E.z + 2.5, 0, -.6); await m.go({ x: ex + 2, z: E.z + 9 }, { say: T.kia, icon: '🐤' }); m.carry(null);
    const sea = { x: ex, z: ez + 1.4, y: 1.5, yaw: 0, dist: 16.5, pitch: .36 }; hold(); m.shot(sea); raft.g.scale.setScalar(RS); raft.g.position.set(P.x, 2.4, P.z); raft.x = P.x; raft.z = P.z; raft.y0 = 2.5; raft.g.visible = true;
    await raft.move(ex + 3.4, RY - .14, ez, 800, 1.6); spray(ex + 3.4, .1, ez + .8, 1.4); raft.sea = true;
    await raft.move(ex - 1.7, RY - .14, ez, 1500); wait = false;
    for (const d of ds) { const s = seat(d.i); await d.move(raft.x + s[0], raft.y0 + s[1] - .14, raft.z + s[2], 340, 1.2); d.on = s; G.sfx('pop'); low += .5 / nd; } hop = 0;
    await m.say(T.nang); free();

    // 5. BUỘC PHAO: mỗi em vịt cần đúng số phao
    {
      const e = L1 ? 1 : 2, all = nd * e, have = lv === 3 ? pick([1, 2, 3]) : 0, need = all - have, rings = [], tie = i => { const g = mesh(p => donut(p, 0, 0, 0, .52, .2)); const w = n * W, per = Math.min(all, 8); g.position.set((i - (per - 1) / 2) * w / per, -.05, 1.6); raft.g.add(g); rings.push(g); return g; };
      range(0, have - 1).forEach(tie);
      await m.count({ key: `phao-${nd}-${e}${have ? '-' + have : ''}`, skill: 'toan.cong', label: `${nd} em, mỗi em ${e} phao${have ? `, đã có ${have}` : ''}`, at: 'beach', n: need, item: { icon: PH, build: p => donut(p, 0, .8, 0, .56, .22) },
        ask: have ? [S.can(nd, e), S.co(have)] : [S.can(nd, e), T.phaoB], explain: g => [S.lay(g), g < need ? T.thieu : T.thua, S.nhan(nd, e)], brief: () => (have ? [S.nhan(nd, e), S.them(have, all)] : S.nhan(nd, e)),
        after: async () => { m.shot(sea); await m.nap(250); for (let i = 0; i < need; i++) { const r = m.prop(p => donut(p, 0, 0, 0, .52, .2), P.x, 2.4, P.z, { s: RS, shadow: false }), k = have + i, per = Math.min(all, 8); await r.move(raft.x + (k - (per - 1) / 2) * n * W / per * RS, .3, raft.z + 1, 240, 1.4); r.remove(); tie(k); low -= .5 / need; G.sfx('pop'); } hop = 1; await m.say(have ? S.them(have, all) : S.nhan(nd, e)); } });
    }

    // 6. VỊT CON CHÌM HAY NỔI?
    hold(); m.shot(sea); await raft.move(ex, RY - .14, ez, 1300); hop = 2.4; giver.anim = 'cheer'; await m.say(T.doi); giver.anim = 'idle';
    await m.choose({ key: 'vit-noi', label: 'Vịt con nổi hay chìm', at: 'beach', gap: 12, options: [{ ok: true, html: card(1), color: '#ffd97a' }, { ok: false, html: card(0), color: '#8fd3ff' }], ask: T.hoi, explain: [T.nho, T.nhoB], brief: T.nhoB });

    // ---------- bất ngờ: cả đàn lặn mất tăm rồi nhô lên bơi
    hold(); await m.walk(ex + 1.4, E.z + 6.4); P.yaw = PI; m.shot({ ...sea, dist: 13.5, pitch: .4 }); const at = i => { const a = PI * (.08 + .84 * i / (nd - 1)); return [ex - Math.cos(a) * 4.6, ez + .35 + Math.sin(a) * 1.35]; };
    const say = bg(m.say(T.dau2)); for (const d of ds) { const [x, z] = at(d.i); d.on = null; await d.move(x, .2, z, 420, 1.9); spray(x, .1, z + .2, 1.2); d.g.visible = false; } low = -.12; await say;
    const bb = ds.map(d => m.prop(bubs, d.x, .1, d.z, { shadow: false, s: 1.2 })); await m.nap(900); bb.forEach(b => b.remove()); G.sfx('star');
    for (const d of ds) { d.g.visible = true; d.y0 = -1.6; d.g.position.y = -1.6; bg(d.move(d.x, -.2, d.z, 450, 1.7)); spray(d.x, .1, d.z + .2, 1.3); } await m.nap(500); let swim = false;
    tick(t => { if (swim) for (const d of ds) { d.g.position.x = d.x + Math.sin(t * .9 + d.i * 1.3) * .5; d.g.position.y = d.y0 + Math.sin(t * 3 + d.i) * .07; d.g.rotation.y = Math.cos(t * .9 + d.i * 1.3) * .5; d.g.rotation.z = Math.sin(t * 5 + d.i) * .07; } }); swim = true;
    bg(m.play('cheer', 1200)); await m.say(T.la, 'vit'); free();
    await m.go({ x: ex - 1, z: E.z + 4.2 }, { say: T.sao, icon: '👂', r: 2.2 }); hold(); m.shot({ ...sea, dist: 14.5, pitch: .38 }); await m.say(T.vui, 'vit');

    // bác Vịt Bơ cũng nhảy tõm xuống
    const gx = giver.x, gz = giver.z, tx = ex + 5.6, tz = ez + .2; bg(m.walk(ex - 2.6, E.z + 6.6)); giver.anim = 'cheer'; await m.tween(900, u => { giver.x = gx + (tx - gx) * u; giver.z = gz + (tz - gz) * u; giver.y = Math.sin(u * PI) * 3.4 - u * .95; }); giver.yaw = 0; for (const [a, b] of [[0, .6], [-1.5, .4], [1.4, .3], [0, 1.4]]) spray(tx + a, .1, tz + b, 2.2); G.sfx('win');
    tick(t => { giver.y = -.95 + Math.sin(t * 2.2) * .09; }); await m.say([T.quen, T.an]); giver.anim = 'cheer'; hop = 1;
    const col = [RED, '#3f9ff0', YEL, '#62bf55', '#c47bf0', '#ff9440']; range(0, 9).forEach(i => { const b = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 6], { seg: 10, sy: 1.2 }); p.cyl(0, -1.3, 0, .02, .9, '#ffffff', { seg: 4 }); }, ex - 6 + i * 1.35, .6, ez - 1.4, { shadow: false }); bg(b.move(b.x, 4.2 + (i % 3) * .8, b.z, 1500 + i * 80)); });
    m.shot({ x: ex, z: ez + 1.8, y: 2, yaw: 0, dist: 16.5, pitch: .32 }); await m.play('cheer', 1100);
  }

  const lines = () => {
    const o = [...Object.values(T)]; for (const k in IT) o.push(ten(k), vi(k)); for (const n of [3, 4, 5]) for (const e of [1, 2]) o.push(S.can(n, e), S.nhan(n, e));
    for (const k of [1, 2, 3]) { o.push(S.co(k)); for (const t of [6, 8]) o.push(S.them(k, t)); } for (const g of range(1, 14)) o.push(S.lay(g)); return [...new Set(o)];
  };
  C.mission({ id: 'chimnoi2', kid: 'bum', area: 'kh', skill: 'kh.vatlieu', title: 'Thợ đóng bè và đàn vịt con', icon: '🐤', giver: 'nport', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Thợ Chữ Và Cú Hắt Xì": thầy Voi hắt xì, chữ trên bảng tên trường bay khắp phố. Bé làm thợ chữ, ghép chữ hoa với chữ thường, viết hoa tên riêng, dựng lại bảng
(function () {
  const C = G.CITY, up = s => s.toLocaleUpperCase('vi'), low = s => s.toLocaleLowerCase('vi'), cap = s => up(s[0]) + s.slice(1), some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const ascii = s => low(s).replace(/đ/g, 'dd').normalize('NFD').replace(/\u0302/g, 'z').replace(/\u031b/g, 'w').replace(/\u0306/g, 'y').replace(/[\u0300-\u036f.]/g, '').replace(/\s+/g, '-');
  // ---- chữ cái: tên đọc và nét đặc biệt
  const NM = { a: 'a', 'ă': 'á', 'â': 'ớ', b: 'bờ', d: 'dờ', 'đ': 'đờ', e: 'e', 'ê': 'ê', g: 'gờ', h: 'hờ', i: 'i', l: 'lờ', m: 'mờ', n: 'nờ', o: 'o', 'ô': 'ô', 'ơ': 'ơ', 'ờ': 'ờ', r: 'rờ', t: 'tờ', u: 'u', 'ư': 'ư', v: 'vờ' };
  const HOA = { a: 'Chữ a hoa nhọn như mái nhà.', b: 'Chữ bờ hoa có hai cái bụng.', 'đ': 'Chữ đờ hoa có cái bụng to bên phải.', e: 'Chữ e hoa có ba nét ngang.', g: 'Chữ gờ hoa như vòng tròn hở.', h: 'Chữ hờ hoa có hai cột và thanh ngang ở giữa.', m: 'Chữ mờ hoa có hai cột và nét nhọn ở giữa.', n: 'Chữ nờ hoa có hai cột và một nét chéo.', r: 'Chữ rờ hoa có cái bụng và cái chân.', t: 'Chữ tờ hoa có mái ngang trên đầu cột.' };
  const THG = { a: 'Chữ a thường có cái bụng tròn.', b: 'Chữ bờ thường chỉ có một cái bụng.', 'đ': 'Chữ đờ thường có bụng bên trái.', e: 'Chữ e thường cong tròn.', g: 'Chữ gờ thường có cái đuôi cong.', h: 'Chữ hờ thường có một cột cao.', m: 'Chữ mờ thường có hai cái cầu.', n: 'Chữ nờ thường có một cái cầu.', r: 'Chữ rờ thường như cái móc nhỏ.', t: 'Chữ tờ thường có gạch ngang ở cổ.' };
  const EASY = Object.keys(HOA), MARK = { 'ă': 'Chữ này đội mũ trăng khuyết.', 'â': 'Chữ này đội mũ nhọn.', 'ê': 'Chữ này đội mũ nhọn.', 'ô': 'Chữ này đội mũ nhọn.', 'ơ': 'Chữ này có râu.', 'ư': 'Chữ này có râu.', 'đ': 'Chữ này có gạch ngang.', d: 'Chữ này không có gạch ngang.' }, NOMARK = 'Chữ này không có mũ, không có râu.', mark = x => MARK[x] || NOMARK;
  const PICK = { 'ư': ['u', 'ơ'], 'ơ': ['o', 'ư'], 'ô': ['o', 'ơ'], 'ê': ['e', 'â'], 'â': ['a', 'ă'], 'ă': ['a', 'â'], 'đ': ['d', 'b'] }, NEAR = [['o', 'ô', 'ơ'], ['a', 'ă', 'â'], ['u', 'ư', 'ơ'], ['e', 'ê', 'ô']];
  const is = ch => `Đây là chữ ${NM[low(ch)]} ${ch === low(ch) ? 'thường' : 'hoa'}.`, home = x => `Nhà này là của chữ ${NM[x]}.`, need = x => `Bây giờ mình cần chữ ${NM[x]} hoa.`, need2 = x => `Bây giờ mình cần chữ ${NM[x]}.`, here = x => `Ô này cần chữ ${NM[x]} hoa.`, take = x => `Con nhặt chữ ${NM[x]} hoa và chữ ${NM[x]} thường nhé.`, begin = x => `Từ này bắt đầu bằng chữ ${NM[x]}.`, seek = x => `Mình đang tìm chữ ${NM[x]} cơ.`;
  // ---- nơi đi giúp: r là các vòng sao trên đường, tính từ trường
  const PLACE = {
    library: { n: 'nlibrary', w: 'Thư Viện', o: 'v', r: [[0, 24], [24, 24], [48, 24]] }, bakery: { n: 'nbakery', w: 'Tiệm Bánh', o: 'b', r: [[0, 24], [-24, 24], [-48, 24]] },
    farm: { n: 'nfarm', w: 'Nông Trại', o: 't', r: [[24, 24], [24, -24], [0, -24]] }, plaza: { n: 'thitruong', w: 'Quảng Trường', r: [[24, 24], [24, 72], [0, 72]] },
  };
  const sign = w => `Đây là bảng tên ${w}.`, starts = (w, x) => `Tên ${w} bắt đầu bằng chữ ${NM[x]}.`, goSay = w => `Có chữ bay tới ${w}. Mình đi tìm nhé.`;
  const PETS = [['cat', 'mèo', 'Mun'], ['dog', 'chó', 'Đốm'], ['bear', 'gấu', 'Nâu'], ['rabbit', 'thỏ', 'Bông']], pet = (k, w) => `Bạn ${k} này tên là ${w}.`;
  const WORDS = [['b', 'bò', '🐮'], ['b', 'bướm', '🦋'], ['d', 'dê', '🐐'], ['d', 'dừa', '🥥'], ['đ', 'đèn', '💡'], ['đ', 'đũa', '🥢']], word = w => `Từ của mình là ${w}.`;
  const THINGS = [[1, '👦', 'Bạn này tên là Nam.', 'nam'], [1, '👧', 'Bạn này tên là Lan.', 'lan'], [1, '🐶', 'Chú chó này tên là Đốm.', 'dom'], [1, '🐈', 'Chú mèo này tên là Mun.', 'mun'], [0, '⚽', 'Đây là quả bóng.', 'bong'], [0, '👕', 'Đây là cái áo.', 'ao'], [0, '🍌', 'Đây là quả chuối.', 'chuoi'], [0, '🪑', 'Đây là cái ghế.', 'ghe']];
  const TAGS = [['Nam', '👦'], ['Lan', '👧'], ['Mai', '👧'], ['Anh', '👦'], ['Hân', '👧'], ['Đan', '👦'], ['Bảo', '👦']], SPELL = [['Lan', '👧'], ['Nam', '👦'], ['Mai', '👧'], ['Hân', '👧'], ['Đan', '👦']], kid = w => `Bạn này tên là ${w}.`;
  const SENT = [['Bé Lan ăn kem.', 1, '👧🍦'], ['Bạn Nam đá bóng.', 1, '👦⚽'], ['Chị Mai đọc sách.', 1, '👧📖'], ['Mẹ ôm bé Lan.', 3, '👩👧'], ['Bố chờ anh Nam.', 3, '👨👦']];
  const TWIN = [['Đào', 'Bạn Đào cầm quả đào.', '👧🍑', 'Từ nào là quả đào?'], ['Cam', 'Bạn Cam ăn quả cam.', '👧🍊', 'Từ nào là quả cam?'], ['Mai', 'Bạn Mai ngắm hoa mai.', '👧🌼', 'Từ nào là hoa mai?'], ['Hoa', 'Bạn Hoa tặng mẹ hoa.', '👧🌸', 'Từ nào là bông hoa?']];
  const TOWN = ['Hà Nội', 'Đà Lạt', 'Hội An', 'Hà Nam'], trip = w => `Xe của trường sắp đi ${w} chơi.`, ORD = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu'], after = i => `Chữ thứ ${ORD[i]} đứng sau, nên viết thường.`;

  const P = {
    s1: 'Bụi phấn chui vào vòi thầy rồi. Hắt… hắt…', s2: 'Hắt xì!', s3: 'Ôi! Chữ hoa bay khắp phố, chỉ còn nét phấn chữ thường!', s5: 'Con làm thợ chữ, dựng lại bảng cho thầy nhé!',
    yard: 'Con nhặt hết chữ hoa rơi trên sân nhé.', only: 'Mình chỉ nhặt chữ hoa thôi.', back: 'Các chữ hoa về bảng rồi!',
    pair: 'Con đưa mỗi chữ thường về đúng nhà chữ hoa nhé.', bolt: 'Thầy có bốn đinh vít vàng để giữ bảng rồi!',
    cry: 'Bạn chữ thường này đang tìm chữ hoa của mình.', which: 'Con chọn chữ hoa cùng tên nhé.', same: 'Hai chữ này cùng tên, khác dáng.',
    mach: 'Máy quay chữ bị kẹt rồi!', spin: 'Con bước vào ô để quay chữ hoa.', fit: 'Chữ hoa phải cùng tên với chữ thường ở trên bảng.', run: 'Máy chạy rồi! Chữ của trường rơi ra kìa!',
    bring: 'Con mang chữ về trường nhé.', draft: 'Con nhìn nét phấn trên bảng, rồi đi theo thứ tự nhé.', look: 'Con nhìn chữ trên bảng từ trái sang phải nhé.',
    ty: 'Cám ơn thợ chữ! Mình gửi lại chữ của trường nhé.', got: 'Mình lấy lại được thêm chữ rồi!',
    fell: 'Chữ đầu tiên rơi mất rồi. Con chọn chữ nào?', name: 'Tên riêng phải bắt đầu bằng chữ hoa.', okName: 'Chữ đầu tiên viết hoa, đẹp lắm!',
    tog: 'Con bước vào ô để đổi chữ hoa, chữ thường.', tag: 'Con làm thẻ tên cho đúng nhé.', first: 'Chữ đầu tiên của tên phải viết hoa.', tagOk: 'Tên riêng thì viết hoa chữ đầu.',
    shop: 'Con đưa mỗi từ về nhà của chữ đầu tiên nhé.', ring: 'Con lái xe qua các vòng sao nhé.',
    kind: 'Từ nào viết hoa chữ đầu, từ nào viết thường?', kind2: 'Con nghe rồi mang tới đúng nhà nhé.', isN: 'Đây là tên riêng, nên viết hoa chữ đầu.', isT: 'Đây không phải tên riêng, nên viết thường.',
    mess: 'Gió hắt xì làm thẻ tên lộn xộn rồi.', bad: 'Con nhặt hết thẻ tên viết sai nhé.', good: 'Thẻ này viết đúng rồi. Chỉ chữ đầu là chữ hoa.', w0: 'Thẻ này quên viết hoa chữ đầu.', w1: 'Thẻ này viết hoa thừa một chữ.',
    big: 'Bảng lớn có thể viết toàn chữ hoa.', small: 'Thẻ tên thì chỉ viết hoa chữ đầu. Con ghép thẻ nhé.', p0: 'Đúng chữ rồi, nhưng đứng đầu tên phải viết hoa.', p1: 'Đúng chữ rồi, nhưng đứng sau thì viết thường.',
    sent: 'Câu này quên viết hoa rồi.', sent2: 'Con bước vào những từ cần viết hoa nhé.', c0: 'Từ đầu câu phải viết hoa.', c1: 'Trong câu này có một tên riêng. Tên riêng phải viết hoa.', c2: 'Có từ không đứng đầu câu, không phải tên riêng.', c3: 'Từ đó viết thường thôi con.', cOk: 'Đầu câu viết hoa, tên riêng cũng viết hoa.',
    q1: 'Từ nào là tên của bạn ấy?', q0: 'Từ này đứng đầu câu, nên viết hoa.', q2: 'Đây không phải từ mình tìm.', q3: 'Từ này viết thường, nên không phải tên bạn.', q4: 'Từ này viết hoa, nên là tên bạn.', q5: 'Chữ hoa giúp mình nhận ra tên riêng.',
    town: 'Con sửa bảng tên trên xe cho đúng nhé.', t0: 'Chữ đầu của tiếng thứ nhất phải viết hoa.', t1: 'Chữ đầu của tiếng thứ hai cũng viết hoa.', t2: 'Chữ này không đứng đầu tiếng, nên viết thường.', tOk: 'Tên nơi chốn viết hoa chữ đầu mỗi tiếng.',
    f1: 'Bảng tên xong rồi! Khoan đã, vòi thầy lại ngứa. Hắt… hắt…', f2: 'Ha ha! Đinh vít giữ chặt, chữ không bay nữa!', f3: 'Ôi, huy hiệu thợ chữ! Con chạy tới nhận nhé!', f4: 'Huy hiệu ghi tên con. Tên con cũng viết hoa chữ đầu đó!',
  };
  const NAMEBOARD = [...'TRƯỜNGVUI'], RED = ['#ff6b5e', '#ff9f43', '#3d93dd', '#57c46a', '#a477e8', '#ff6b5e', '#ff9f43', '#3d93dd', '#57c46a'], slotX = i => (i < 6 ? -4.5 + i : i - 3.5);
  const tile = (ch, c) => p => { p.soft(0, 0, 0, .94, 1.5, .26, c, { b: .08 }); p.sign(0, .12, .145, ch, { w: .94, h: 1.25, bg: 'none', fg: '#ffffff', board: false }); };
  // nhà nhỏ sau bệ của mỗi rổ
  const hut = c => p => { p.box(0, 0, -2.7, 2.9, 2, 1.6, '#fff4dc'); p.roof(0, 2, -2.7, 2.2, 1.1, 3.4, c, { ry: Math.PI / 2 }); p.box(0, 0, -1.88, .9, 1.4, .08, c); };
  const HUT = ['#ff6b5e', '#3d93dd', '#57c46a'], ch2 = (a, b) => `${a}<small>${b}</small>`;

  async function steps(m, lv) {
    const S = C.blocks.school, X = S.x, Z = S.z, BZ = Z - 3.85, V = C.who('nschool'), hero = C.player, up2 = NAMEBOARD;
    m.clean(() => { setTimeout(() => { if (!C.busy) C.npcTo('nschool', V.home.x, V.home.z).then(() => { V.yaw = V.home.yaw; }); }, 60); });
    const cam = () => m.shot({ x: X, z: BZ + 2, y: 4.4, yaw: 0, dist: 14.5, pitch: .16 });
    // ---- bảng tên: nét phấn chữ thường, chữ hoa gắn lên sau
    const on = {}, put = (i, x, y, z) => m.prop(tile(up2[i], RED[i]), x, y, z, { shadow: false }), at = i => [X + slotX(i), 4.35, BZ + .32];
    m.prop(p => {
      p.soft(0, 0, 0, 11, 2.3, .36, '#7a5236', { b: .12 }); p.box(0, .2, .04, 10.5, 1.9, .34, '#2f6b57'); up2.forEach((ch, i) => p.sign(slotX(i), .5, .225, low(ch), { w: .94, h: 1.25, bg: 'none', fg: '#d8f3e4', board: false }));
    }, X, 3.95, BZ, { shadow: false });
    const fly = async i => { on[i] = put(i, hero.x, 2.6, hero.z); G.sfx('pop'); await on[i].move(...at(i), 750, 2.5); G.sfx('star'); };
    const win = async (l, t) => { C.freeze(true); cam(); await m.nap(500); await Promise.all(l.map((i, k) => m.nap(k * 260).then(() => fly(i)))); await m.say(t || P.got); await m.nap(400); m.shot(null); C.freeze(false); };
    const bolts = async () => { C.freeze(true); cam(); await m.nap(700); for (const [a, b] of [[-5.25, .12], [5.25, .12], [-5.25, 1.95], [5.25, 1.95]]) { m.prop(p => { p.cyl(0, 0, 0, .2, .16, '#ffd23f', { seg: 8, rx: Math.PI / 2 }); p.box(0, -.03, .17, .26, .06, .03, '#b9783f'); }, X + a, 3.95 + b, BZ + .2, { shadow: false }); G.sfx('pop'); await m.nap(220); } await m.say(P.bolt); m.shot(null); C.freeze(false); };
    // ---- bảng chân đứng dựng ở sân khu khác
    const easel = (id, html, w = 5, h = 2.2, y = 5.3) => { const b = C.blocks[id]; return m.prop(p => { for (const s of [-1, 1]) p.cyl(s * (w / 2 - .4), 0, -.1, .14, y, '#8a5a34', { seg: 7 }); p.sign(0, y, .08, html, { w, h, bg: '#2f6b57', fg: '#fffaf0', frame: '#b9783f' }); }, b.x, 0, b.z + .9, { shadow: false }); };
    const friend = (kind, x, z) => { const v = C.villager({ kind, s: .8, top: '#ffd23f' }), g = v.g; g.position.set(x, .14, z); C.scene.add(g); const a = { anim: 'idle' }, k = t => v.pose(a.anim, t); C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); C.scene.remove(g); }); return a; };
    // ---- hàng ô đổi chữ: mỗi ô có vài kiểu, bước vào thì đổi. right: chỉ số đúng
    const wheel = (q, cells) => {
      let S2 = [], cur = cells.map(c => c.start); const draw = i => { S2[i].card.innerHTML = ch2(cells[i].v[cur[i]], '🔄'); }, all = () => cells.forEach((c, i) => draw(i));
      return m.make({ okAt: [8.8, 4], ...q, build: a => { S2 = cells.map((c, i) => a.pad(c.x, c.z == null ? -3 : c.z, ch2(c.v[cur[i]], '🔄'), () => { cur[i] = (cur[i] + 1) % c.v.length; draw(i); }, { r: 1.45, cls: '' })); }, check: () => { const i = cells.findIndex((c, k) => cur[k] !== c.right); return i < 0 ? true : { i, cur: cells[i].v[cur[i]] }; }, reset: () => { cur = cells.map(c => c.start); all(); }, wrong: () => { cur = cells.map(c => c.right); const k = Math.floor(Math.random() * cells.length); cur[k] = (cur[k] + 1) % cells[k].v.length; all(); }, solve: async fast => { for (let i = 0; i < cells.length; i++) if (cur[i] !== cells[i].right) { cur[i] = cells[i].right; draw(i); G.sfx('pop'); if (!fast) await m.nap(600); } } });
    };
    const row = (n, gap) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * gap);
    const back = async (l, t) => { m.carry({ html: l.map(i => up2[i]).join(' ') }); return async () => { m.carry(null); await win(l, t); }; };
    const leave = id => async () => { await m.say(P.ty, PLACE[id].n); };

    // ---- MỞ: cú hắt xì
    C.freeze(true); up2.forEach((ch, i) => { on[i] = put(i, ...at(i)); }); m.shot({ x: X - 1.5, z: Z - 1, y: 3.2, yaw: 0, dist: 17, pitch: .2 });
    await Promise.all([m.npcTo('nschool', X - 6.5, Z + .4, 6), m.walk(X + 2.5, Z + 3.5)]);
    await m.say(P.s1); V.anim = 'cheer'; G.sfx('win'); const boom = m.say(P.s2);
    await Promise.all(up2.map((ch, i) => { const t = on[i]; return m.nap(i * 50).then(() => { m.tween(900, u => { t.g.rotation.z = u * 7 * (i % 2 ? 1 : -1); }).catch(() => {}); return t.move(X + slotX(i) * 3.4, 9 + (i % 3) * 3, Z + 9 + (i % 4) * 2, 950, 3); }); })); await boom;
    up2.forEach((ch, i) => { on[i].remove(); delete on[i]; }); V.anim = 'idle'; cam(); await m.nap(500); await m.say(P.s3); await m.say(P.s5); m.shot(null); C.freeze(false);

    // ---- các câu
    const pairs = (ls, key, extra) => m.sort({ key: key + '-' + ls.map(ascii).join(''), label: `Ghép ${ls.map(x => up(x) + ' với ' + x).join(', ')}`, bins: ls.map((x, i) => ({ id: x, html: up(x), build: hut(HUT[i]) })), items: [...ls, ...(extra || [])].map(x => ({ html: x, bin: x, x })), ask: P.pair, show: it => is(it.x), explain: (it, b) => (extra ? [is(it.x), mark(it.x), home(b.id)] : [home(b.id), THG[it.x], HOA[it.x]]) });

    if (lv === 1) {
      const lows = some(['a', 'b', 'đ', 'e', 'h', 'm'], 3), id = one(['library', 'bakery']), F = PLACE[id], [x, ...bad] = some(EASY, 3);
      await m.collect({ key: 'nhat-hoa', label: 'Nhặt chữ hoa T, R, N, G giữa các chữ thường', items: [...['T', 'R', 'N', 'G'].map(c => ({ html: c, ok: true, c })), ...lows.map(c => ({ html: c, c }))], ask: P.yard, explain: it => [is(it.c), THG[it.c], P.only], found: it => is(it.c) });
      await win([0, 1, 4, 5], P.back);
      await pairs(some(EASY, 3), 'doi'); await bolts();
      await m.go(id, { say: goSay(F.w), icon: '🔤' }); let e = easel(id, x);
      await m.choose({ key: 'hoa-' + ascii(x), label: `Tìm chữ hoa của ${x}`, at: id, panel: true, options: [x, ...bad].map(c => ({ c, ok: c === x, html: up(c) })), ask: () => m.say([P.cry, is(x), P.which], F.n), explain: o => m.say([is(up(o.c)), THG[x], HOA[x]], F.n), after: () => m.say(P.same, F.n) }); e.remove();
      const two = some(EASY.filter(c => c !== x), 2), xs = [-3.2, 3.2];
      const cells = two.map((c, i) => { const v = G.shuffle([c, ...some(EASY.filter(k => !two.includes(k)), 2)]), right = v.indexOf(c); return { v: v.map(up), right, start: (right + 1 + i % 2) % 3, x: xs[i], c }; });
      e = easel(id, two.join('         '), 9.4, 2.2, 6.4);
      await wheel({ key: 'quay-' + two.map(ascii).join(''), label: `Quay chữ hoa cho ${two.join(', ')}`, at: id, shot: { y: 3.6, dist: 22, pitch: .4 }, ask: () => m.say([P.mach, P.spin, P.fit], F.n), explain: r => m.say([is(r.cur), here(two[r.i]), HOA[two[r.i]]], F.n), after: () => m.say(P.run, F.n) }, cells); e.remove();
      await leave(id)(); const drop = await back([2, 3], P.got); await m.go('school', { say: P.bring, icon: '🏫' }); await drop();
      await m.order({ key: 'vui', label: 'Xếp V U I theo nét phấn vui', items: [6, 7, 8].map((i, k) => ({ html: up2[i], pos: k, i })), ask: P.draft, explain: (o, k) => [is(up2[o.i]), need(low(up2[6 + k]))], brief: (o, k) => [need(low(up2[6 + k])), P.look], placed: o => fly(o.i) });
    } else if (lv === 2) {
      const t = one(Object.keys(PICK)), near = one(NEAR), id = one(['library', 'bakery', 'farm']), F = PLACE[id], c0 = low(F.w[0]), Q = one(PETS);
      await m.collect({ key: 'dau-' + ascii(t), label: `Tìm ${up(t)} và ${t}`, items: [t, ...PICK[t]].flatMap(c => [c, up(c)].map(h => ({ html: h, c: h, ok: c === t }))), ask: [take(t), mark(t)], explain: it => [is(it.c), mark(low(it.c)) === mark(t) ? seek(t) : t === 'đ' ? MARK.d : mark(low(it.c))], found: it => is(it.c) });
      await win([6]);
      await pairs(near, 'nha', [one(near)]); await win([7]);
      await m.go(id, { say: goSay(F.w), icon: '🔤' }); let e = easel(id, '▢' + F.w.slice(1), 7.5, 2.2);
      await m.choose({ key: 'bang-' + id, label: `Chữ đầu của ${F.w}`, at: id, panel: true, options: [{ html: up(c0), ok: true, c: up(c0) }, { html: c0, c: c0 }, { html: up(F.o), c: up(F.o) }], ask: () => m.say([sign(F.w), P.fell], F.n), explain: o => m.say(o.c === c0 ? [is(c0), P.name] : [is(o.c), starts(F.w, c0)], F.n), after: () => { e.remove(); e = easel(id, F.w, 7.5, 2.2); G.sfx('star'); return m.say(P.okName, F.n); } }); e.remove();
      const W = [...Q[2]], b = C.blocks[id], f = friend(Q[0], b.x - 7.6, b.z + 9.6), xs = row(W.length, 4.8), flip = Math.floor(Math.random() * (W.length - 1)) + 1;
      await wheel({ key: 'ten-' + ascii(Q[2]), label: `Viết thẻ tên ${Q[2]}`, at: id, ask: () => m.say([pet(Q[1], Q[2]), P.tog, P.tag], F.n), explain: r => m.say(r.i ? after(r.i) : P.first, F.n), after: async () => { f.anim = 'cheer'; m.prop(p => { p.sign(0, 0, 0, Q[2], { w: 3, h: 1.2, bg: '#ffd23f', frame: '#ff6b5e' }); }, b.x - 7.6, 2.75, b.z + 9.6, { shadow: false }); await m.say(P.tagOk, F.n); f.anim = 'idle'; } }, W.map((c, i) => ({ v: [low(c), up(c)], right: i ? 0 : 1, start: i === flip ? 1 : 0, x: xs[i] })));
      await leave(id)(); const drop = await back([8], P.got); await m.ride('buggy'); await m.rings([...F.r.slice(0, -1).reverse(), [0, 24]].filter((a, i, l) => !i || a.join() !== l[i - 1].join()).map(([a, c]) => ({ x: X + a, z: Z + c })), { say: P.ring }); m.unride(); await m.go('school', { say: P.bring, icon: '🏫' }); await drop();
      const ws = G.shuffle(WORDS), pickW = ['b', 'd', 'đ'].map(c => ws.find(w => w[0] === c)); pickW.push(ws.find(w => !pickW.includes(w)));
      await m.sort({ key: 'dau-tu', label: 'Chữ đầu của từ: B, D, Đ', bins: ['b', 'd', 'đ'].map((c, i) => ({ id: c, html: up(c), build: hut(HUT[i]) })), items: pickW.map(w => ({ bin: w[0], w, html: ch2(w[2], w[1]) })), ask: P.shop, show: it => word(it.w[1]), explain: (it, k) => [begin(it.bin), mark(it.bin === 'b' ? k.id : it.bin), home(k.id)].filter((s, i) => i !== 1 || it.bin !== 'b') });
      await bolts();
      await m.order({ key: 'truong', label: 'Xếp T R Ư Ờ N G theo nét phấn trường', gap: 4, shot: { dist: 25 }, items: [0, 1, 2, 3, 4, 5].map(i => ({ html: up2[i], pos: i, i })), ask: P.draft, explain: (o, k) => [is(up2[o.i]), need(low(up2[k]))], brief: (o, k) => [need(low(up2[k])), P.look], placed: o => fly(o.i) });
    } else {
      const id = one(['library', 'plaza']), F = PLACE[id], b = C.blocks[id], [N, nf] = one(SPELL), T = G.shuffle(TAGS.filter(t => t[0] !== N)).slice(0, 6), [st, ni, em] = one(SENT);
      await m.sort({ key: 'ten-vat', label: 'Tên riêng viết hoa, đồ vật viết thường', bins: [{ id: 1, html: ch2('Aa', 'Viết hoa'), build: hut(HUT[0]) }, { id: 0, html: ch2('aa', 'Viết thường'), build: hut(HUT[1]) }], items: [1, 0].flatMap(k => some(THINGS.filter(t => t[0] === k), 2)).map(t => ({ bin: t[0], html: t[1], t })), ask: [P.kind, P.kind2], show: it => it.t[2], explain: it => (it.bin ? P.isN : P.isT) });
      await bolts();
      await m.ride('buggy', { say: goSay(F.w) }); await m.rings(F.r.map(([a, c]) => ({ x: X + a, z: Z + c })), { say: P.ring }); m.unride(); await m.go(id, { icon: '🔤' });
      await m.collect({ key: 'the-sai', label: 'Tìm thẻ tên viết sai chữ hoa', at: id, spots: [[-8, 3], [-1, 2.6], [5.5, 3], [-4.8, 8.6], [2.2, 7.4], [8.8, 8.6]].map(([a, c]) => ({ x: b.x + a, z: b.z + c })), items: T.map(([w, e], i) => { const bad = i < 2 ? 'w0' : i < 3 ? 'w1' : ''; return { ok: !!bad, bad, html: ch2(e, `<b style="font-size:46px">${bad === 'w0' ? low(w) : bad ? up(w.slice(0, 2)) + w.slice(2) : w}</b>`) }; }), ask: () => m.say([P.mess, P.bad], F.n), explain: () => m.say(P.good, F.n), found: it => m.say(P[it.bad], F.n) });
      const L = [...N]; let e = easel(id, `${nf} ${up(N)}`, 6.5, 2.2);
      await m.order({ key: 'ghep-' + ascii(N), label: `Ghép ${up(N)} thành ${N}`, at: id, panel: true, gap: 4.5, items: [...L.map((c, i) => ({ html: c, c, pos: i })), { html: low(L[0]), c: low(L[0]) }, { html: up(L[1]), c: up(L[1]) }], ask: () => m.say([kid(N), P.big, P.small], F.n), explain: (o, k) => m.say(low(o.c) === low(L[k]) ? (k ? P.p1 : P.p0) : [is(o.c), need2(low(L[k]))], F.n), after: () => { e.remove(); e = easel(id, `${nf} ${N}`, 6.5, 2.2); return m.say(P.tagOk, F.n); } }); e.remove();
      const ws = st.split(' '), xs = row(4, 5.2); e = easel(id, em, 4, 2.2);
      await wheel({ key: 'cau-' + ascii(st), label: `Sửa câu: ${st}`, at: id, ask: () => m.say([st, P.sent, P.sent2], F.n), explain: r => m.say(r.i === 0 ? [P.c0] : r.i === ni ? [P.c1] : [P.c2, P.c3], F.n), after: () => m.say([st, P.cOk], F.n) }, ws.map((w, i) => ({ v: [low(w), cap(low(w))], right: i === 0 || i === ni ? 1 : 0, start: 0, x: xs[i] }))); e.remove();
      await leave(id)(); const drop = await back([0, 1, 2, 3, 4, 5], P.got); await m.go('school', { say: P.bring, icon: '🏫' }); await drop();
      const [n, line, pic, askT] = one(TWIN), who = Math.random() < .5; e = easel('school', `${pic} ${line}`, 11, 2.06, 5.2);
      await m.choose({ key: `${who ? 'ten' : 'vat'}-${ascii(n)}`, label: `${line} ${who ? P.q1 : askT}`, panel: true, options: ['Bạn', n, low(n)].map(c => ({ c, ok: c === (who ? n : low(n)), html: c })), ask: [line, who ? P.q1 : askT], explain: o => (o.c === 'Bạn' ? [P.q0, P.q2] : who ? [P.q3, P.name] : [P.q4, P.q2]), after: [P.q5] }); e.remove(); await win([6, 7]);
      const w = one(TOWN), cs = [...w].map((c, i) => ({ c, i })).filter(o => o.c !== ' '), sp = w.indexOf(' '), px = cs.map(o => (o.i > sp ? o.i - .4 : o.i) * 3.9), mid = (px[0] + px[px.length - 1]) / 2;
      await wheel({ key: 'noi-' + ascii(w), label: `Viết tên ${w}`, ask: [trip(w), P.tog, P.town], explain: r => (cs[r.i].i === 0 ? P.t0 : cs[r.i].i === sp + 1 ? P.t1 : P.t2), after: P.tOk }, cs.map((o, k) => ({ v: [low(o.c), up(o.c)], right: o.c === up(o.c) ? 1 : 0, start: 0, x: px[k] - mid })));
      await win([8]);
    }

    // ---- KẾT: lại hắt xì, nhưng bảng đã chắc
    C.freeze(true); m.shot({ x: X - .5, z: Z - .5, y: 3.4, yaw: 0, dist: 16, pitch: .2 }); await m.walk(X + 2.5, Z + 3.5); await m.say(P.f1); V.anim = 'cheer'; G.sfx('win'); const s2 = m.say(P.s2);
    const cf = Array.from({ length: 14 }, (_, i) => m.prop(p => p.ball(0, 0, 0, .2, RED[i % 9], { seg: 6 }), V.x + .6, 2.4, V.z + .6, { shadow: false }));
    await Promise.all([...cf.map((c, i) => c.move(X - 9 + i * 1.45, .2, Z + 1 + (i % 4) * 1.6, 1300, 4 + (i % 3))), m.tween(1300, u => { for (const i in on) on[i].g.rotation.z = Math.sin(u * 22 + +i) * .16 * (1 - u); })]); await s2; V.anim = 'idle'; await m.say(P.f2);
    const bd = m.prop(p => { p.cyl(0, 0, 0, 1.5, .22, '#ffb800', { seg: 24, rx: Math.PI / 2 }); p.cyl(0, 0, .1, 1.25, .2, '#fffaf0', { seg: 24, rx: Math.PI / 2, flat: 1 }); p.sign(0, -.45, .32, cap(m.h), { w: 2.2, h: .95, bg: 'none', fg: '#e8343f', board: false }); p.sign(0, .45, .32, '🔨', { w: .8, h: .7, bg: 'none', board: false }); for (const s of [-1, 1]) p.box(s * .5, -2.3, -.05, .55, 1.3, .08, '#ff6b5e', { rz: s * .15 }); }, V.x + .6, 2.4, V.z + .8, { shadow: false });
    await bd.move(X + 5.6, 3.1, Z + 2.6, 1200, 3); G.sfx('star'); m.shot(null); C.freeze(false); await m.go({ x: X + 5.6, z: Z + 5 }, { say: P.f3, icon: '🏅', r: 2 }); C.freeze(true); m.shot({ x: X + 5, z: Z + 2, y: 3, yaw: 0, dist: 13, pitch: .2 }); C.player.anim = 'cheer'; await m.say(P.f4); await m.nap(500); C.player.anim = 'idle'; m.shot(null); C.freeze(false);
  }

  C.mission({ id: 'chuhoa', kid: 'bum', area: 'tv', skill: 'tv.hoa', title: 'Thợ Chữ và cú hắt xì', icon: '🔠', giver: 'nschool', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, thầy đang lau bảng tên trường. Con phụ thầy một tay nhé?`, end: 'Cám ơn thợ chữ! Lần sau thầy che vòi khi hắt xì.', steps,
    lines: () => {
      const L = Object.keys(NM), F = Object.values(PLACE);
      return [...Object.values(P), ...Object.values(HOA), ...Object.values(THG), ...Object.values(MARK), NOMARK, ...L.flatMap(x => [is(x), is(up(x)), home(x), need(x), need2(x), here(x)]), ...Object.keys(PICK).flatMap(x => [take(x), seek(x)]), ...['b', 'd', 'đ'].map(begin),
        ...F.flatMap(f => [goSay(f.w), ...(f.o ? [sign(f.w), starts(f.w, low(f.w[0]))] : [])]), ...PETS.map(p => pet(p[1], p[2])), ...WORDS.map(w => word(w[1])), ...THINGS.map(t => t[2]), ...SPELL.map(s => kid(s[0])), ...SENT.map(s => s[0]), ...TWIN.flatMap(t => [t[1], t[3]]), ...TOWN.map(trip), ...ORD.map((x, i) => after(i))];
    } });
})();


// Chuyến tàu thú bông: Bum làm trưởng tàu, toa đỏ chở một chục bạn, toa vàng chở một bạn. Mười toa vàng tự gộp thành một toa đỏ.
// Bé lái đầu tàu kéo cả đoàn qua phố tới Nhà Hát, và quả trứng đi nhờ hoá ra là ca sĩ đang lạc.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, N = G.NUM, cap = s => s[0].toUpperCase() + s.slice(1), hyp = Math.hypot;
  const RED = '#ee4b40', YEL = '#ffcf3f', NAVY = '#34406b', CREAM = '#fff6e2', VIO = '#8a63d8', TEAL = '#2fa39f', INK = '#2b2140', GOLD = '#ffd23f';
  const KIND = { tho: { fur: '#fbf3ee', ear: 'long', icon: '🐰', name: 'thỏ' }, gau: { fur: '#b07a4c', ear: 'round', icon: '🐻', name: 'gấu' }, ech: { fur: '#7fd66c', ear: 'top', icon: '🐸', name: 'ếch' }, meo: { fur: '#ffb566', ear: 'tri', icon: '🐱', name: 'mèo' }, heo: { fur: '#ffb3c4', ear: 'tri', icon: '🐷', name: 'heo' } }, KS = Object.keys(KIND), SHIRT = ['#ff8fb0', '#7ea6ff', '#ffd23f', '#8fdcc4', '#c39bff'];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = l => l[rnd(0, l.length - 1)], some = (l, n) => G.shuffle(l).slice(0, n), range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ---------- hình 3D
  const guest = (p, x, y, z, s, k, i = 0, ry = 0) => p.at(x, y, z, ry, q => {
    const d = KIND[k]; q.cyl(0, 0, 0, .34, .56, SHIRT[i % 5], { r2: .22, seg: 7 }); q.ball(0, .82, 0, .37, d.fur, { seg: 8 }); q.ball(0, .73, .3, .14, '#fff3df', { seg: 6, sy: .75 }); q.ball(0, .77, .43, .05, INK, { seg: 5 });
    for (const e of [-1, 1]) { q.ball(e * .14, .9, .32, .055, INK, { seg: 5 }); if (d.ear === 'long') q.ball(e * .14, 1.3, 0, .1, d.fur, { seg: 5, sy: 2.6 }); else if (d.ear === 'tri') q.cone(e * .23, 1.03, 0, .15, .28, d.fur, { seg: 4 }); else q.ball(e * (d.ear === 'top' ? .17 : .28), 1.13, d.ear === 'top' ? .12 : 0, .13, d.fur, { seg: 6 }); }
  }, s);
  const rim = (p, z, w) => { for (const s of [-1, 1]) { p.cyl(s * w, .32, z, .3, .16, NAVY, { rz: PI / 2, seg: 10 }); p.cyl(s * w - (s < 0 ? .1 : -.02), .32, z, .14, .12, CREAM, { rz: PI / 2, seg: 7 }); } };
  // toa đỏ: mười chỗ, hai hàng năm; đầu toa hướng +z
  const tenCar = (p, n, ks) => {
    p.box(0, .35, 0, 1.6, .2, 4, NAVY); p.box(0, .5, 0, 1.8, .85, 3.9, RED); p.box(0, 1.3, 0, 1.9, .1, 4, GOLD); p.box(0, .42, 2.05, .2, .14, .5, NAVY); for (const z of [-1.4, 0, 1.4]) rim(p, z, .82);
    for (let i = 0; i < 10; i++) { const x = i < 5 ? -.45 : .45, z = (2 - i % 5) * .76; if (i < n) guest(p, x, x < 0 ? .95 : 1.2, z, .92, ks[i % ks.length], i, -PI / 2); else p.box(x, 1.36, z, .5, .06, .5, '#ffb0a6'); }
    for (const s of [-1, 1]) p.sign(s * .93, .56, 0, '10', { w: 1.3, h: .74, ry: s * PI / 2, bg: CREAM, fg: '#c9302a', board: false });
  };
  // toa vàng: một chỗ
  const oneCar = (p, n, k, i) => {
    p.box(0, .35, 0, 1.3, .2, 1.15, NAVY); p.box(0, .5, 0, 1.5, .75, 1.1, YEL); p.box(0, 1.2, 0, 1.6, .1, 1.18, '#ff9f43'); p.box(0, .42, .62, .2, .14, .34, NAVY); rim(p, 0, .7);
    if (n) guest(p, -.1, .95, 0, 1, k, i, -PI / 2); else p.box(0, 1.26, 0, .55, .06, .55, '#fff0b8'); for (const s of [-1, 1]) p.sign(s * .78, .54, 0, '1', { w: .62, h: .66, ry: s * PI / 2, bg: CREAM, fg: '#a86400', board: false });
  };
  const egg = (p, x, y, z, s = 1) => { p.ball(x, y + .42 * s, z, .36 * s, '#fffaf0', { sy: 1.28, seg: 10 }); for (const [a, b, c] of [[-.2, .5, '#ff8fb0'], [.18, .3, '#7ea6ff'], [.05, .68, GOLD]]) p.ball(x + a * s, y + b * s, z + .27 * s, .09 * s, c, { seg: 5 }); };
  const chick = (p, x, y, z, s = 1, ry = 0) => p.at(x, y, z, ry, q => {
    q.ball(0, .42, 0, .42, '#ffd93b', { seg: 10 }); q.ball(0, .98, .03, .32, '#ffe15c', { seg: 9 }); q.cone(0, .93, .3, .1, .22, '#ff8a2b', { rx: PI / 2, seg: 5 }); for (const e of [-1, 1]) { q.ball(e * .13, 1.05, .28, .055, INK, { seg: 5 }); q.ball(e * .4, .45, 0, .16, '#ffc62b', { seg: 6, sy: 1.4 }); q.box(e * .15, 0, .1, .14, .06, .3, '#ff8a2b'); }
    q.cone(0, 1.18, 0, .34, .26, '#fffaf0', { seg: 7 });                                                       // mảnh vỏ trứng làm mũ
  }, s);
  const bagCar = (p, n) => { p.box(0, .35, 0, 1.4, .2, 1.4, NAVY); p.box(0, .5, 0, 1.6, .3, 1.4, TEAL); rim(p, 0, .72); if (n === 'gio') { p.cyl(0, .8, 0, .5, .5, '#c98a4b', { r2: .62, seg: 10 }); p.ball(0, 1.3, 0, .6, '#ff8fb0', { sy: .5, seg: 9 }); } else for (let i = 0; i < n; i++) egg(p, 0, .78, n > 1 ? i * .7 - .35 : 0, 1); };
  // đầu tàu: vừa là xe bé lái, vừa là vật bày trong ga
  const loco = (p, wheel) => {
    p.box(0, .5, 0, 1.9, .3, 4.2, NAVY); p.cyl(0, 1.45, -.1, .78, 2, VIO, { rx: PI / 2, seg: 14 }); for (const z of [.35, 1.2]) p.cyl(0, 1.45, z, .81, .12, GOLD, { rx: PI / 2, seg: 14 }); p.cyl(0, 1.45, 1.85, .84, .25, NAVY, { rx: PI / 2, seg: 14 }); p.cyl(0, 1.45, 2.08, .7, .06, CREAM, { rx: PI / 2, seg: 14 });
    p.sign(0, .92, 2.17, '⭐', { w: 1.05, h: 1.05, bg: 'none', board: false }); p.ball(0, 2.38, 1.95, .2, '#fffbd6', { seg: 8 });
    p.cyl(0, 2.1, 1.35, .24, .5, NAVY, { r2: .28, seg: 9 }); p.cyl(0, 2.55, 1.35, .28, .35, RED, { r2: .48, seg: 10 }); p.ball(0, 2.25, .5, .28, GOLD, { seg: 8 });
    p.box(0, .8, -1.1, 1.9, .25, 1.9, VIO); for (const s of [-1, 1]) p.box(s * .92, .8, -1.1, .12, .85, 1.9, VIO); p.box(0, .8, -2.02, 1.9, .65, .12, VIO); p.box(0, .8, -.18, 1.9, .95, .14, VIO); p.box(0, 1.72, -.18, 2, .1, .24, GOLD);
    p.box(0, .28, 2.25, 1.8, .35, .3, RED); for (const s of [-1, 1]) for (const z of [1.3, .1, -1.3]) wheel(s * .98, z, .5, RED);
  };
  const locoProp = p => loco(p, (x, z, r, c) => { p.cyl(x - .13, r, z, r, .26, NAVY, { rz: -PI / 2, seg: 12 }); p.cyl(x + (x > 0 ? .1 : -.2), r, z, r * .62, .1, c, { rz: -PI / 2, seg: 9 }); });
  C.car({ id: 'dautau', name: 'Đầu tàu của con', icon: '🚂', speed: 15, seat: [0, .55, -.72], seat2: [0, .55, -1.6], build: loco });
  const capHat = p => { p.cyl(0, -.12, 0, .5, .2, NAVY, { seg: 14 }); p.cyl(0, .02, 0, .52, .08, GOLD, { seg: 14 }); p.cyl(0, .1, 0, .5, .2, RED, { r2: .64, seg: 14 }); p.cyl(0, .29, 0, .64, .06, RED, { r2: .55, seg: 14 }); p.cyl(0, -.12, .25, .42, .05, INK, { seg: 12 }); };

  // ---------- hình phẳng trên nhãn
  const dots = (n, x, y, w, c, e = '#fff') => { let s = ''; for (let i = 0; i < 10; i++) s += `<circle cx="${x + (i % 5) * w + w / 2}" cy="${y + Math.floor(i / 5) * w + w / 2}" r="${w * .36}" fill="${i < n ? c : e}" stroke="#2b2140" stroke-width="2.5"/>`; return s; };
  const svg = (w, h, s, k = 1) => `<svg viewBox="0 0 ${w} ${h}" style="width:${w * k}px;height:${h * k}px">${s}</svg>`;
  const tx = (x, y, s, z = 30, c = INK) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" text-anchor="middle" fill="${c}" font-family="Baloo 2,Nunito,Arial">${s}</text>`;
  const redS = (x, y) => `<rect x="${x}" y="${y}" width="112" height="54" rx="10" fill="${RED}" stroke="#2b2140" stroke-width="4"/>${dots(10, x + 6, y + 7, 20, '#fff')}`, yelS = (x, y) => `<rect x="${x}" y="${y}" width="26" height="30" rx="6" fill="${YEL}" stroke="#2b2140" stroke-width="3"/><circle cx="${x + 13}" cy="${y + 15}" r="7" fill="#fff" stroke="#2b2140" stroke-width="2.5"/>`;
  // toa đỏ và các toa vàng, biển số tuỳ chọn
  const trainS = (u, plate) => { let s = redS(10, 4); for (let i = 0; i < u; i++) s += yelS(130 + (i % 5) * 30, 0 + Math.floor(i / 5) * 33); const w = 136 + Math.min(u, 5) * 30, c = w / 2; return svg(w, plate != null ? 118 : 66, s + (plate != null ? `<rect x="${c - 50}" y="70" width="100" height="46" rx="12" fill="#fff" stroke="#2b2140" stroke-width="4"/>${tx(c, 106, plate, 38)}` : ''), .78); };
  const tenS = svg(124, 62, redS(6, 4)), oneS = svg(60, 62, `<rect x="6" y="8" width="48" height="48" rx="10" fill="${YEL}" stroke="#2b2140" stroke-width="4"/><circle cx="30" cy="32" r="12" fill="#fff" stroke="#2b2140" stroke-width="3"/>`);
  const crowd = (n, e) => n === 1 ? `<span style="font-size:50px">${e}</span>` : `<span style="display:grid;grid-template-columns:repeat(5,auto);font-size:27px;line-height:1.15">${`<span>${e}</span>`.repeat(n)}</span>`;
  const numDots = n => `<div>${n}</div>${svg(224, 46, dots(10, 2, 2, 21, RED) + dots(n - 10, 116, 2, 21, YEL), .9)}`;
  const fillS = k => svg(150, 92, k === 'vua' ? dots(10, 25, 22, 20, RED) + `<rect x="18" y="15" width="114" height="54" rx="10" fill="none" stroke="${INK}" stroke-width="4"/>` : k === 'con' ? dots(6, 25, 22, 20, RED) + `<rect x="18" y="15" width="114" height="54" rx="10" fill="none" stroke="${INK}" stroke-width="4"/>` : dots(10, 1, 22, 19, RED) + `<rect x="-5" y="15" width="106" height="52" rx="10" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="120" cy="31" r="9" fill="${YEL}" stroke="${INK}" stroke-width="3"/><circle cx="142" cy="31" r="9" fill="${YEL}" stroke="${INK}" stroke-width="3"/><circle cx="120" cy="54" r="9" fill="${YEL}" stroke="${INK}" stroke-width="3"/>`, 1.15);

  // ---------- lời
  const u = n => n - 10, comp = n => n === 20 ? 'Hai mươi là hai chục.' : `${cap(N[n])} là một chục và ${N[u(n)]} đơn vị.`;
  const S = {
    hire: 'Con đội mũ trưởng tàu, bác thổi còi nhé.', red: 'Toa đỏ chở một chục bạn. Toa vàng chở một bạn.', magic: 'Đủ mười toa vàng thì gộp thành một toa đỏ đó con.', long: 'Tàu dài quá rồi con.', none: 'Con chưa móc toa nào.', less: 'Còn thiếu chỗ cho khách.', more: 'Vậy là thừa chỗ rồi.',
    board: 'Khách lên tàu thôi. Tu tu!', sort: ['Con mang vé tới đúng toa nhé.', 'Mười bạn vào toa đỏ. Một bạn vào toa vàng.'], s10: ['Vé này có đủ mười bạn.', 'Mười bạn là một chục, cần toa đỏ.'], s1: ['Vé này chỉ có một bạn.', 'Một bạn là một đơn vị, cần toa vàng.'], sOk: 'Đúng toa cả rồi! Mười bạn gọi là một chục.',
    next: 'Đoàn khách nữa tới rồi con ơi!', seats: 'Tàu này chở được mấy bạn?', seatTip: 'Con đếm chỗ ngồi, đừng chỉ đếm toa nhé.', tick: ['Mỗi đoàn có một tấm vé ghi số.', 'Con mang vé tới đúng tàu nhé.'], tickOk: 'Đoàn nào cũng có tàu rồi!',
    full: 'Toa đỏ chở vừa đúng mười bạn.', fullAsk: 'Đoàn này còn chỗ, vừa đầy, hay thừa khách?', fullOk: 'Con xếp khách khéo quá!', con: 'Vậy là toa vẫn còn chỗ trống.', vua: 'Vậy là vừa đầy toa.', plate: ['Có một tàu bị dán nhầm số.', 'Con tìm tàu dán sai để bác sửa nhé.'], plateOk: 'Số này dán đúng rồi con.', plateHint: 'Con tìm tàu có số không khớp nhé.',
    train: 'Một tàu nữa vào ga rồi con ơi!', egg2: 'Ô, có hai quả trứng đi nhờ ở toa sau cùng kìa!', egg: 'Ô, có một quả trứng đi nhờ ở toa sau cùng kìa!', eggs: 'Ô, có cả giỏ trứng đi nhờ ở toa sau cùng kìa!', ride: 'Con lên lái đầu tàu nhé. Bác ngồi toa sau.', rings: 'Tu tu! Con lái tàu qua các vòng vàng nhé.', knock: 'Cốc cốc cốc! Tiếng gì ở toa cuối vậy con?', stop: 'Gần tới Nhà Hát rồi. Con lái thêm chút nữa nhé.', walk: 'Tới nơi rồi! Con dẫn khách vào sân nhé.',
    crack: 'Rắc rắc! Trứng nở rồi!', peep: 'Chíp chíp chíp!', off: 'Con mời khách xuống theo số trên vé.', small: 'Số nhỏ xuống trước, số lớn xuống sau.', big: 'Số lớn xuống trước, số nhỏ xuống sau.', offOk: 'Cùng một chục thì mình so số đơn vị.', cat: 'Meo! Ca sĩ gà con đây rồi! Mời lên sân khấu nào!', show: 'Ca sĩ nằm trong trứng, thảo nào tìm không thấy!', gift: 'Bác tặng con một toa tàu gà con. Con tới xem nhé!',
  };
  const story = h => [`${h} ơi, tối nay thú bông đi xem hát.`, 'Mà ca sĩ của Nhà Hát lạc đâu mất rồi!', 'Con làm trưởng tàu chở khách giúp bác nhé?'];
  const have = n => `Có ${N[n]} bạn đang chờ tàu.`, hook = n => `Con móc toa cho đủ ${N[n]} chỗ nhé.`, got = v => `Tàu của con có ${N[v]} chỗ.`, needs = n => `Mình cần ${N[n]} chỗ.`;
  const two = (a, b, x, y) => `Có ${N[a]} bạn ${KIND[x].name} và ${N[b]} bạn ${KIND[y].name}.`, sum = (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, minus = (a, b) => `${cap(N[a])} bớt ${N[b]} còn ${N[a - b]}.`;
  const P2 = [[9, 4], [8, 6], [7, 5], [9, 7], [8, 8], [9, 9], [6, 8], [10, 10], [9, 6], [7, 7]];                 // hai đoàn gộp lại (mức 3)
  const F2 = { con: [[6, 3], [4, 4], [5, 2], [7, 1]], vua: [[6, 4], [8, 2], [7, 3], [5, 5]], thua: [[7, 5], [8, 4], [9, 2], [6, 7]] };
  const CH = [...range(15, 19).flatMap(a => [2, 3, 4].filter(b => a - b > 10).map(b => [a, -b])), ...range(11, 14).flatMap(a => [2, 3].filter(b => a + b < 17).map(b => [a, b]))];     // bớt hoặc thêm khách (mức 3)
  const came = (a, b) => [`Tàu đang có ${N[a]} chỗ.`, b < 0 ? `${cap(N[-b])} bạn xuống ga. Con tháo bớt toa trống nhé.` : `${cap(N[b])} bạn nữa tới. Con móc thêm toa nhé.`];
  const chicks = k => `${cap(N[k])} bạn gà con chui ra!`, plusQ = (n, k) => `${cap(N[n])} bạn thêm ${N[k]} bạn là mấy bạn?`, after = (n, k) => `Con biết vì ${N[n]}, đếm thêm ${N[k]} là ${N[n + k]}.`;
  const eggQ = (n, k) => [`Lúc đi có ${N[n]} bạn. Bây giờ có ${N[n + k]} bạn.`, 'Mấy quả trứng đã nở?'];

  // ---------- đoàn tàu bày trên đường ray đồ chơi, đầu tàu ở phía đông. (ox, oz): gốc trong thành phố
  function Train(m, ox, oz) {
    const t = { T: 0, U: 0, cars: [], ks: ['tho'], riders: false, bag: null }, add = (b, len, x, from) => { const r = m.prop(b, from == null ? x : from, 0, oz, { ry: PI / 2, sr: len / 2 }); r.len = len; if (from != null) r.move(x, 0, oz, 450).catch(() => {}); return r; };
    t.head = add(locoProp, 4.4, ox + 8.7);
    const where = i => ox + 6.4 - t.cars.slice(0, i).reduce((s, c) => s + c.len + .15, 0) - t.cars[i].len / 2;
    t.wipe = () => { t.cars.splice(0).forEach(c => c.remove()); if (t.bagP) { t.bagP.remove(); t.bagP = null; } };
    t.draw = (T, U, o = {}) => {                                         // o.slide: toa cuối cùng chạy từ phía tây vào
      const same = !o.all && T === t.T && Math.abs(U - t.U) === 1; t.T = T; t.U = U; const total = T + U, build = i => [i < T ? p => tenCar(p, t.riders ? 10 : 0, t.ks) : p => oneCar(p, t.riders ? 1 : 0, t.ks[i % t.ks.length], i), i < T ? 4 : 1.25];
      if (!same) t.wipe(); while (t.cars.length > total) t.cars.pop().remove();
      while (t.cars.length < total) { const i = t.cars.length, [b, len] = build(i); t.cars.push({ len }); const x = where(i); t.cars[i] = add(b, len, x, o.slide && i === total - 1 ? x - 4 : null); }
      if (t.bagP) { t.bagP.remove(); t.bagP = null; } if (t.bag) { t.cars.push({ len: 1.4 }); const x = where(t.cars.length - 1); t.cars.pop(); t.bagP = add(p => bagCar(p, t.bag), 1.4, x); }
    };
    t.fill = (ks, bag) => { t.riders = true; if (ks) t.ks = ks; if (bag) t.bag = bag; t.draw(t.T, t.U, { all: true }); };
    t.all = () => [t.head, ...t.cars, t.bagP].filter(Boolean); t.remove = () => { t.wipe(); t.head.remove(); };
    t.leave = async () => { G.sfx('star'); await Promise.all(t.all().map(c => c.move(c.x + 24, 0, oz, 1500))); t.remove(); };
    return t;
  }
  // các ô móc toa; trả { value } là số chỗ
  function yard(m, a, t, o = {}) {
    const show = () => { if (o.lab) { o.lab.el.firstChild.textContent = t.T && t.U ? `${t.T * 10} + ${t.U}` : t.T ? `${t.T * 10}` : t.U ? `${t.U}` : '…'; } }, no = async () => { G.sfx('wrong'); await m.say(S.long); };
    const up = async d => { const v = t.T * 10 + t.U + d; if (v > 20) return no(); if (d === 10) t.draw(t.T + 1, t.U, { all: true }); else t.draw(t.T, t.U + 1, { slide: true }); show(); if (t.U === 10) { await m.nap(700); G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .35); t.draw(t.T + 1, 0, { all: true }); show(); await m.say(S.magic); } };
    const dn = () => { if (t.U) t.draw(t.T, t.U - 1); else if (t.T) t.draw(t.T - 1, 0); show(); }, k = { y: .9 };
    a.pad(-8, 0, svg(104, 74, `<rect x="4" y="22" width="96" height="46" rx="10" fill="${RED}" stroke="#2b2140" stroke-width="4"/>${tx(52, 58, '+10', 36, '#fff')}`), () => up(10), { ...k, color: '#ff9d94' });
    a.pad(-2.7, 0, svg(74, 74, `<rect x="6" y="14" width="62" height="54" rx="10" fill="${YEL}" stroke="#2b2140" stroke-width="4"/>${tx(37, 54, '+1', 36)}`), () => up(1), { ...k, color: '#ffe48a' });
    a.pad(2.7, 0, '↩️', dn, { ...k, color: '#d9d3ea' }); show(); t.show = show;
  }

  // ---------- chạy tàu trong phố: các toa nối đuôi theo đúng vết đầu tàu
  function snake(m, T, U, ks, bag, hist) {
    const W = C.W, P = C.player, cars = []; let s = 2.35; const add = (b, len) => { const r = m.prop(b, P.x, 0, P.z, { shadow: false }); cars.push({ r, len, s: s + len / 2 }); s += len + .2; };
    for (let i = 0; i < T; i++) add(p => tenCar(p, 10, ks), 4); for (let i = 0; i < U; i++) add(p => oneCar(p, 1, ks[(T + i) % ks.length], T + i), 1.25); add(p => bagCar(p, bag), 1.4);
    const puff = [0, 1, 2].map(i => ({ r: m.prop(p => p.ball(0, 0, 0, 1, '#ffffff', { seg: 7, flat: 1 }), P.x, 3, P.z, { shadow: false }), i })), at = d => { let a = { x: P.x, z: P.z }; for (const b of hist) { const L = hyp(b.x - a.x, b.z - a.z); if (L >= d && L > 0) return { x: a.x + (b.x - a.x) * d / L, z: a.z + (b.z - a.z) * d / L }; d -= L; a = b; } return a; };
    const tick = now => {
      if (P.car) { const h = hist[0], d = hyp(P.x - h.x, P.z - h.z); if (d > 9) hist = [{ x: P.x, z: P.z }, { x: P.x - Math.sin(P.yaw) * 60, z: P.z - Math.cos(P.yaw) * 60 }]; else if (d > .35) { hist.unshift({ x: P.x, z: P.z }); if (hist.length > 220) hist.length = 220; }
        for (const f of puff) { const k = (now * .8 + f.i / 3) % 1; f.r.g.position.set(P.x + Math.sin(P.yaw) * (1.3 - k * 3), 3.1 + k * 1.6, P.z + Math.cos(P.yaw) * (1.3 - k * 3)); f.r.g.scale.setScalar(.15 + .45 * k * (1.6 - k)); } }
      for (const c of cars) { const a = at(c.s - c.len / 2), b = at(c.s + c.len / 2), yaw = Math.atan2(a.x - b.x, a.z - b.z); c.r.g.position.set((a.x + b.x) / 2, .14, (a.z + b.z) / 2); c.r.g.rotation.y = yaw; }
    };
    W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); return { remove() { W.ticks.delete(tick); cars.forEach(c => c.r.remove()); puff.forEach(f => f.r.remove()); } };
  }

  let gift = null;                                                       // quà để lại cạnh Nhà Hát: toa vàng có gà con
  const leaveGift = () => { if (gift) return; const p = new C.Paint(); oneCar(p, 0, 'tho', 0); chick(p, 0, 1.2, 0, 1, -PI / 2); const g = p.mesh(), b = C.blocks.music; g.position.set(b.x + 13.6, .14, b.z + 5.2); g.rotation.y = PI / 2; g.scale.setScalar(1.25); C.scene.add(g); gift = g; };

  async function steps(m, lv) {
    const st = C.blocks.train, mu = C.blocks.music, sx = st.x, sz = st.z, zT = 1.1, at = { x: sx, z: sz + 11 }; m.at = at;
    const seen = { x: sx, z: sz + 7, y: 1.4, dist: 24, pitch: .7 }, mk = { z: -4, y: 1.4, dist: 25, pitch: .7 };
    let t = Train(m, sx, sz + zT);
    const crowd3 = (n, k, x0, i0 = 0, cols = 5) => m.prop(p => { p.slab((Math.min(n, cols) - 1) * .52, .3, Math.min(n, cols) * 1.04 + .3, n > cols ? 2.5 : 1.5, i0 ? '#ffe48a' : '#ffb9b0', .1); for (let i = 0; i < n; i++) guest(p, (i % cols) * 1.04, .05, Math.floor(i / cols) * 1.05 - (n > cols ? .2 : -.2), 1, Array.isArray(k) ? k[i % k.length] : k, i + i0); }, sx + x0, 0, sz + 4, { shadow: false });
    const couple = async (n, ks, o) => {
      const lab = o.sum ? m.label('<div class="CT-c item">…</div>', { x: sx + 8.6, y: 3.7, z: sz + zT }, { far: 300, ref: 21 }) : null, T0 = o.from ? 1 : 0, U0 = o.from ? u(o.from) : 0; t.ks = ks;
      await m.make({ key: o.key, label: o.label, shot: mk, okAt: [8.4, 0], build: a => { yard(m, a, t, { lab }); t.draw(T0, U0, { all: true }); t.show(); }, check: () => { const v = t.T * 10 + t.U; return v === n || v + 100; }, reset: () => { t.draw(T0, U0, { all: true }); t.show(); }, wrong: () => { t.draw(0, u(n) || 2, { all: true }); t.show(); }, solve: async fast => { t.draw(0, 0, { all: true }); const T = Math.floor(n / 10); for (let i = 1; i <= T; i++) { t.draw(i, 0, { all: true }); if (!fast) await m.nap(700); } for (let i = 1; i <= n % 10; i++) { t.draw(T, i, { slide: !fast }); if (!fast) await m.nap(380); } t.show(); },
        ask: o.ask, explain: c => c === 100 ? [S.none, needs(n)] : [got(c - 100), needs(n), c - 100 < n ? S.less : S.more], brief: () => [...(o.why || []), comp(n)], after: async () => { if (o.off) o.off(); t.fill(ks); await m.say([comp(n), S.board]); } });
      if (lab) lab.remove();
    };
    // đón khách lẻ cho đủ đoàn: toa đỏ đã đầy
    const pickUp = async (n, k) => {
      const d = KIND[k]; await m.count({ key: `don-${n}`, label: `10 + ? = ${n}`, n: u(n), spread: Math.min(11, u(n) + 2), item: { icon: d.icon, build: p => guest(p, 0, 0, 0, 1.25, k, rnd(0, 4)) }, ask: [`Đoàn này có ${N[n]} bạn.`, 'Mười bạn ngồi toa đỏ rồi. Con đón các bạn còn lại nhé.'], explain: g => [`Con đón ${N[g]} bạn. Mười thêm ${N[g]} là ${N[10 + g] || ''}.`, `Mình cần ${N[n]} bạn.`], brief: () => comp(n), guide: () => `Con đón ${N[u(n)]} bạn nhé.`, after: () => comp(n) });
      t.ks = [k]; t.riders = true; t.draw(1, u(n), { all: true });
    };
    const K = some(KS, 3); let last;

    if (lv === 1) {
      const n = last = rnd(12, 15); t.ks = [K[0]];
      await m.sort({ key: 'toa-chuc-le', label: 'Mười bạn hay một bạn', bins: [{ id: 'chuc', html: tenS, y: 1.6, color: '#ff9d94' }, { id: 'le', html: oneS, y: 1.6, color: '#ffe48a' }], shot: { z: at.z - 1, y: 1.6 }, items: [[10, 0], [1, 1], [10, 2], [1, 0]].map(([q, i]) => ({ html: crowd(q, KIND[K[i]].icon), bin: q === 10 ? 'chuc' : 'le' })), ask: S.sort, explain: it => it.bin === 'chuc' ? S.s10 : S.s1, after: S.sOk });
      const a = crowd3(10, K[0], -8), b = crowd3(u(n), K[0], .8, 10);
      await couple(n, [K[0]], { key: `moc-${n}`, label: `Móc toa đủ ${n} chỗ`, sum: true, ask: r => r ? hook(n) : [have(n), S.red, hook(n)], off: () => { a.remove(); b.remove(); } });
      await t.leave(); t = Train(m, sx, sz + zT); t.ks = [K[1]]; t.riders = true; t.draw(1, 0, { all: true }); let n2 = rnd(12, 15); if (n2 === n) n2 = n === 15 ? 12 : n + 1; last = n2;
      await m.say(S.next); await pickUp(n2, K[1]);
    } else if (lv === 2) {
      const b = rnd(14, 17), [n, a] = some(range(14, 19).filter(x => x !== b), 2); let l = null;
      l = m.label(`<div class="CT-c">🎫 ${n}</div>`, { x: sx + 7, y: 3.8, z: sz + zT }, { far: 300, ref: 21 });
      await couple(n, [K[0], K[1]], { key: `moc-${n}`, label: `Móc toa đủ ${n} chỗ`, ask: r => r ? hook(n) : [have(n), S.red, hook(n)] }); l.remove(); await t.leave(); t = Train(m, sx, sz + zT); t.ks = [K[2]]; t.draw(1, u(a), { all: true });
      await m.choose({ key: `cho-${a}`, label: `1 toa mười, ${u(a)} toa một: mấy chỗ?`, shot: seen, options: [a, u(a) + 1, a === 19 ? 18 : a + 1].map(x => ({ ok: x === a, html: String(x), n: x, y: .1 })), at: { x: sx, z: sz + 12 }, ask: [S.train, S.seats], explain: o => o.n < 11 ? [`Con đếm ${N[o.n]} cái toa.`, 'Nhưng toa đỏ có tới mười chỗ cơ.'] : [`${cap(N[o.n])} là một chục và ${N[u(o.n)]} đơn vị.`, 'Con đếm lại các toa vàng nhé.'], brief: () => comp(a), after: () => comp(a) });
      await t.leave(); t = Train(m, sx, sz + zT);
      const V = some(range(12, 18), 3), dup = pick(V);
      await m.sort({ key: 've-tau', label: `Vé ${V.join(', ')} về đúng tàu`, bins: V.map(v => ({ id: v, html: trainS(u(v)), y: 1.6 })), gap: 7.6, shot: { z: at.z - 1, y: 1.6, dist: 22 }, items: [...V, dup].map((v, i) => ({ html: `${KIND[KS[i]].icon} ${v}`, bin: v })), ask: S.tick, show: it => `Vé này ghi số ${N[it.bin]}.`, explain: (it, o) => [comp(it.bin), `Tàu con chọn chở ${N[o.id]} bạn.`], brief: it => [comp(it.bin), `Con tìm tàu có ${N[u(it.bin)]} toa vàng nhé.`], after: S.tickOk });
      last = b; t.ks = [K[1]]; t.riders = true; t.draw(1, 0, { all: true }); await m.say(S.next); await pickUp(last, K[1]);
    } else {
      const [p, q] = pick(P2), n = p + q, a = crowd3(p, K[0], -8.5), b = crowd3(q, K[1], .9, 10);
      await couple(n, [K[0], K[1]], { key: `gop-${p}-${q}`, label: `Móc toa cho ${p} + ${q} bạn`, ask: r => r ? [two(p, q, K[0], K[1]), 'Con móc toa vừa đủ cho tất cả nhé.'] : [two(p, q, K[0], K[1]), S.red, 'Con móc toa vừa đủ cho tất cả nhé.'], why: [sum(p, q)], off: () => { a.remove(); b.remove(); } });
      await t.leave(); t = Train(m, sx, sz + zT); const ks = ['con', 'vua', 'thua'], F = [...ks.map(k => [k, pick(F2[k])]), ...[pick(ks)].map(k => [k, pick(F2[k])])]; if (F[3][1] === F[ks.indexOf(F[3][0])][1]) F[3][1] = F2[F[3][0]].find(x => x !== F[3][1]);
      await m.sort({ key: 'du-chuc', label: 'Ít hơn, vừa đủ hay hơn một chục', bins: ks.map(k => ({ id: k, html: fillS(k), y: 1.6 })), gap: 7.2, shot: { z: at.z - 1, y: 1.6 }, items: F.map(([k, [x, y]]) => ({ html: `${x}${KIND[K[0]].icon} + ${y}${KIND[K[1]].icon}`, bin: k, x, y })), ask: S.full, show: it => [two(it.x, it.y, K[0], K[1]), S.fullAsk], explain: it => [sum(it.x, it.y), it.bin === 'con' ? S.con : it.bin === 'vua' ? S.vua : `Vậy là thừa ${N[it.x + it.y - 10]} bạn.`], after: S.fullOk });
      const bad = rnd(12, 18), plate = pick([u(bad) + 1, bad + 1, bad - 1]), V = [bad, ...some(range(12, 18).filter(v => v !== bad && v !== plate), 2)];
      await m.choose({ key: `sai-${bad}`, label: `Tàu ${bad} chỗ dán số ${plate}`, gap: 7.8, shot: { z: at.z - 1, y: 1.6, dist: 22 }, options: V.map(v => ({ ok: v === bad, n: v, html: trainS(u(v), v === bad ? plate : v), y: 1.6 })), ask: S.plate, explain: o => [comp(o.n), S.plateOk], brief: o => [comp(o.n), S.plateHint], after: [comp(bad), `Số ${N[plate]} là dán nhầm rồi.`] });
      const [s, d] = pick(CH); last = s + d; await m.say(S.train);
      await couple(last, [K[2]], { key: `doi-${s}${d < 0 ? '-' : '+'}${Math.abs(d)}`, label: `${s} ${d < 0 ? '−' : '+'} ${Math.abs(d)} chỗ`, from: s, ask: () => came(s, d), why: [d < 0 ? minus(s, -d) : sum(s, d)] });
    }

    // ---- lên đường: đầu tàu là xe của bé, cả đoàn nối đuôi
    const k = lv === 3 ? rnd(1, 3) : lv, ks = t.ks, U = u(last), bag = lv === 3 ? 'gio' : k, bac = m.npc('ntrain'); t.fill(null, bag);
    m.shot({ x: sx - 3, z: sz + 3, y: 1.2, yaw: 0, dist: 15, pitch: .45 }); await m.say(lv === 3 ? S.eggs : lv === 2 ? S.egg2 : S.egg); await m.say(S.hire); m.carry({ build: capHat }); m.shot(null);
    const x0 = sx + 9, z0 = sz + 6; t.remove(); if (C.auto !== 'walk' && C.auto) C.tp(sx + 4, sz + 9); const tail = snake(m, 1, U, ks, bag, [{ x: x0, z: z0 }, { x: x0, z: sz + 2.2 }, { x: x0 - 1.2, z: sz + zT }, { x: sx - 40, z: sz + zT }]);
    await m.ride('dautau', { at: { x: x0, z: z0 }, say: S.ride }); const eng = C.player.car; bac.hidden = true; m.clean(() => { bac.hidden = false; bac.x = bac.home.x; bac.z = bac.home.z; bac.yaw = bac.home.yaw; });
    const E = C.road(3), S4 = C.road(4); await m.rings([{ x: sx + 9, z: C.road(5) }, { x: E, z: sz + 10 }, { x: E, z: S4 + 8 }], { say: S.rings }); await m.say(S.knock); G.sfx('pop'); await m.rings([{ x: mu.x - 34, z: S4 }], { say: S.stop }); await m.go({ x: mu.x - 2, z: S4 }, { icon: '🎵' });
    m.unride(); C.W.garage = C.W.garage.filter(c => c !== eng); await m.go({ x: mu.x, z: mu.z + 11 }, { say: S.walk, icon: '🎵' }); C.scene.remove(eng.g); tail.remove();

    // ---- Nhà Hát: trứng nở
    bac.x = mu.x - 12.6; bac.z = mu.z + 10.4; bac.hidden = false; m.at = { x: mu.x, z: mu.z + 11 }; const see2 = { x: mu.x, z: mu.z + 7, y: 1.4, dist: 24, pitch: .7 };
    t = Train(m, mu.x, mu.z + zT); t.ks = ks; t.T = 1; t.U = U; t.fill(null, bag); const bx = t.bagP.x, born = []; await m.stage({}, { n: 5 }); m.shot({ x: bx + 3, z: mu.z + 2.5, y: 1.2, yaw: 0, dist: 12, pitch: .4 });
    await m.nap(700); G.sfx('pop'); await m.say(S.crack); const hatch = async () => { t.bag = 0; t.draw(1, U); for (let i = 0; i < k; i++) { const c = m.prop(p => chick(p, 0, 0, 0, 1.15), bx, 1, mu.z + zT, { sr: .5 }); born.push(c); G.sfx('star'); await c.move(bx + .4 + i * 1.5, 0, mu.z + 3.3, 650, 1.8); } };
    if (lv < 3) { await hatch(); await m.say(chicks(k)); } else await m.say(S.peep);
    const opts = lv === 3 ? some([1, 2, 3, 4].filter(x => x !== k), 2).concat(k).map(x => ({ ok: x === k, n: x, html: `<div>${x}</div>${svg(x * 28 + 8, 34, range(1, x).map(i => `<ellipse cx="${i * 28 - 10}" cy="17" rx="10" ry="14" fill="#fff" stroke="#2b2140" stroke-width="3"/>`).join(''), 1)}`, y: .9 })) : [last, last + 1, lv === 1 ? last - 1 : last + 2].map(x => ({ ok: x === last + k, n: x, html: lv === 1 ? numDots(x) : String(x), y: .9 }));
    await m.choose({ key: lv === 3 ? `no-${last}-${last + k}` : `them-${last}-${k}`, label: lv === 3 ? `${last} + ? = ${last + k}` : `${last} + ${k}`, skill: 'toan.cong', gap: 7.4, shot: see2, options: opts, ask: lv === 3 ? eggQ(last, k) : plusQ(last, k),
      explain: o => lv === 3 ? [sum(last, o.n), `Bây giờ có ${N[last + k]} bạn cơ.`] : o.n < last ? [`${cap(N[o.n])} thì ít hơn lúc đầu.`, 'Thêm bạn thì phải nhiều hơn chứ.'] : o.n === last ? [`${cap(N[o.n])} là chưa tính gà con.`, `Con đếm thêm ${N[k]} nhé.`] : [`${cap(N[o.n])} là mới đếm thêm một.`, 'Có hai bạn gà con cơ.'], brief: () => sum(last, k), after: async () => { if (lv === 3) await hatch(); await m.say(lv === 3 ? [chicks(k), after(last, k)] : after(last, k)); } });

    // ---- khách xuống tàu theo số ghế
    const L = some(range(11, 19), lv === 1 ? 3 : 4).sort((a, b) => lv === 3 ? b - a : a - b), seat = [], how = lv === 3 ? S.big : S.small, word = lv === 3 ? 'lớn' : 'nhỏ';
    await m.order({ key: `ghe-${L.join('-')}`, label: `Xếp ${L.join(', ')}`, skill: 'so.sosanh', shot: see2, gap: 6.2, items: L.map((n, i) => ({ html: lv === 3 && i % 2 ? `10+${u(n)}` : String(n), n, pos: i, y: .9 })), ask: [S.off, how], explain: o => [`Con chọn số ${N[o.n]}.`, `Còn một số ${word} hơn ${N[o.n]} nữa.`], brief: (o, pos) => `Số ${word} nhất còn lại là ${N[L[pos]]}.`,
      placed: async (o, i) => { const g = m.prop(p => guest(p, 0, 0, 0, 1.2, ks[0], i), mu.x + 4 - i * 2, 1, mu.z + zT); seat.push(g); await g.move(mu.x + 6 - i * 2, 0, mu.z + 3.2, 450, 1.5); }, after: S.offOk });

    // ---- buổi diễn: gà con chính là ca sĩ
    C.freeze(true); const px = mu.x - 4, pz = mu.z - 5.6; t.remove(); m.shot({ x: px + 2, z: pz + 3, y: 2.6, yaw: 0, dist: 17, pitch: .3 }); await m.say(S.cat, 'nmusic');
    const crowdP = m.prop(p => { for (let i = 0; i < 14; i++) guest(p, (i % 7) * 1.5 - 4.5, 0, Math.floor(i / 7) * 1.4, 1.1, ks[i % ks.length], i, PI); }, px, 0, mu.z + .4, { shadow: false }); seat.forEach(g => g.remove());
    const spot = m.prop(p => { p.cyl(0, 0, 0, 1.7, .25, '#fff2a8', { seg: 18, flat: 1 }); p.ring(0, 2.6, -.9, 2.5, .13, GOLD, { seg: 24 }); for (let i = 0; i < 9; i++) p.ball(Math.sin(i * .7) * 2.5, 2.6 + Math.cos(i * .7) * 2.5, -.8, .2, SHIRT[i % 5], { seg: 6, flat: 1 }); }, px, 1.25, pz, { shadow: false });
    born.forEach(c => c.remove()); const stars = Array.from({ length: k }, (_, i) => m.prop(p => { chick(p, 0, 0, 0, k > 1 ? 1.35 : 2); }, px + (i - (k - 1) / 2) * 1.5, 1.5, pz, { shadow: false })); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
    const dance = now => { stars.forEach((c, i) => { c.g.position.y = 1.64 + Math.abs(Math.sin(now * 5 + i)) * .5; c.g.rotation.y = Math.sin(now * 3 + i) * .5; }); crowdP.g.position.y = .14 + Math.abs(Math.sin(now * 5)) * .16; }; C.W.ticks.add(dance); m.clean(() => C.W.ticks.delete(dance));
    G.sfx('pop'); await m.say(S.show); await m.nap(900);
    leaveGift(); m.shot(null); while (C.player.frozen) C.freeze(false); await m.go({ x: mu.x + 10.6, z: mu.z + 6.6 }, { say: S.gift, icon: '🎁', r: 2.4 });   // bé tự tới xem quà
    C.freeze(true); m.shot({ x: mu.x + 11, z: mu.z + 5.5, y: 1.5, yaw: 0, dist: 12, pitch: .32 }); G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .4); await m.play('cheer', 1200); C.freeze(false);
  }

  C.mission({ id: 'chuyentau', kid: 'bum', area: 'so', skill: 'so.chuc', title: 'Chuyến tàu thú bông', icon: '🚂', giver: 'ntrain', total: [5, 6, 6], story, steps,
    end: 'Con là trưởng tàu giỏi nhất phố! Tu tu!',
    lines: () => {
      const all = range(11, 20), low = range(11, 19);
      return [...Object.values(S).flat(), ...N.flatMap(x => [`Mình cần ${x} chỗ.`, `Tàu của con có ${x} chỗ.`]), ...all.map(comp), ...low.flatMap(n => [have(n), hook(n), `Đoàn này có ${N[n]} bạn.`, `Mình cần ${N[n]} bạn.`, `Vé này ghi số ${N[n]}.`, `Tàu con chọn chở ${N[n]} bạn.`]),
        'Mười bạn ngồi toa đỏ rồi. Con đón các bạn còn lại nhé.', 'Nhưng toa đỏ có tới mười chỗ cơ.', 'Con đếm lại các toa vàng nhé.', 'Con móc toa vừa đủ cho tất cả nhé.', 'Thêm bạn thì phải nhiều hơn chứ.', 'Có hai bạn gà con cơ.',
        ...range(1, 10).flatMap(g => [`Con đón ${N[g]} bạn. Mười thêm ${N[g]} là ${N[10 + g]}.`, `Con đón ${N[g]} bạn nhé.`, `Con đếm ${N[g]} cái toa.`, `Con tìm tàu có ${N[g]} toa vàng nhé.`, `Vậy là thừa ${N[g]} bạn.`]),
        ...[...P2, ...Object.values(F2).flat()].flatMap(([a, b]) => [sum(a, b), ...KS.flatMap(x => KS.filter(y => y !== x).map(y => two(a, b, x, y)))]), ...CH.flatMap(([a, d]) => [...came(a, d), d < 0 ? minus(a, -d) : sum(a, d)]), ...range(2, 19).map(n => `Số ${N[n]} là dán nhầm rồi.`),
        ...range(1, 3).map(chicks), ...range(11, 17).flatMap(n => [1, 2, 3, 4].filter(k => n + k < 21).flatMap(k => [sum(n, k), plusQ(n, k), after(n, k), ...eggQ(n, k), `Bây giờ có ${N[n + k]} bạn cơ.`])),
        ...low.flatMap(n => [`${cap(N[n])} thì ít hơn lúc đầu.`, `${cap(N[n])} là chưa tính gà con.`, `${cap(N[n])} là mới đếm thêm một.`, `Con chọn số ${N[n]}.`, ...['lớn', 'nhỏ'].flatMap(w => [`Còn một số ${w} hơn ${N[n]} nữa.`, `Số ${w} nhất còn lại là ${N[n]}.`])]), 'Con đếm thêm một nhé.', 'Con đếm thêm hai nhé.'];
    } });
})();


// Nhiệm vụ Bum: Đội phó cứu hoả. Nghe hết lời dặn hai, ba bước rồi làm đúng: mặc đồ, lái xe tới chỗ có khói, dập lửa trại, sửa thang, cứu… chú Đốm.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', HAT = 1.95, pick = a => a[Math.floor(Math.random() * a.length)];
  const svg = s => `<svg viewBox="0 0 100 100"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
  const COL = { do: ['đỏ', '#f0382e'], vang: ['vàng', '#ffc93d'], xanh: ['xanh', '#2f8bff'] }, CK = Object.keys(COL), cn = c => COL[c][0];

  // ----- đồ nghề: v là việc phải làm
  const GEAR = {
    mu: { v: 'đội mũ', s: '<path d="M18 62a32 34 0 0 1 64 0z" fill="#f0382e"/><path d="M42 30q8-6 16 0v32H42z" fill="#ffc93d"/><path d="M8 62h84q-4 14-22 14H30Q12 76 8 62z" fill="#c9261f"/>' },
    ung: { v: 'đi ủng', s: '<path d="M14 16h24v44q12 4 12 20H14z" fill="#ffc93d"/><path d="M52 16h24v44q14 4 14 20H52z" fill="#ffc93d"/><path d="M12 80h40v8H12zM50 80h42v8H50z" fill="#4b5568"/><path d="M14 28h24M52 28h24" stroke="#f0382e" stroke-width="7"/>' },
    ao: { v: 'mặc áo', s: '<path d="M34 14h32l24 16-10 22-10-6v42H30V46l-10 6-10-22z" fill="#ffb52e"/><path d="M50 16v72"/><path d="M32 60h36" stroke="#fffbe0" stroke-width="9"/><path d="M40 14q10 12 20 0" fill="#f0382e"/>' },
    gang: { v: 'đeo găng', s: '<path d="M12 74V34q0-20 15-20t15 20v10q8-8 11 0t-11 16v14z" fill="#8b6cf0"/><path d="M92 74V34q0-20-14-20T64 34v12q-7-7-9 0t9 15v13z" fill="#8b6cf0"/><path d="M9 74h36v14H9zM61 74h34v14H61z" fill="#ffc93d"/>' },
    den: { v: 'cầm đèn pin', s: '<path d="M10 42h42v18H10z" fill="#4b5568"/><path d="M52 34l16-6v46l-16-6z" fill="#f0382e"/><path d="M76 32l14-8M78 51h15M76 70l14 8" stroke="#ffb52e" stroke-width="6"/><path d="M26 42v-6h10v6z" fill="#ffc93d"/>' } };
  const TOYS = { gau: { html: '🧸', t: 'gấu bông' }, kem: { html: '🍦', t: 'cây kem' }, bong: { html: '🎈', t: 'bóng bay' } };

  // ----- nơi có khói
  const PLACE = {
    park: { i: '🎡', n: 'Công Viên', has: 'có vòng quay to' }, zoo: { i: '🦒', n: 'Sở Thú', has: 'có hươu cao cổ' },
    icecream: { i: '🍦', n: 'Tiệm Kem', has: 'bán kem', food: 1 }, market: { i: '🍉', n: 'Chợ Trái Cây', has: 'bán trái cây', food: 1 } }, PK = Object.keys(PLACE);
  const Has = k => `Chỗ đó ${PLACE[k].has}.`, No = k => `Chỗ đó không ${PLACE[k].has.replace(' to', '')}.`;

  // ----- đồ êm để chú Đốm nhảy xuống
  const SOFT = {
    nem: { t: 'đệm xanh', s: '<rect x="8" y="36" width="84" height="34" rx="12" fill="#4aa8f5"/><path d="M28 38v30M50 38v30M72 38v30" stroke="#d8efff" stroke-width="7"/>', b: p => { p.soft(0, 0, 0, 3.4, .6, 2.2, '#4aa8f5', { b: .2 }); for (const x of [-1, 0, 1]) p.box(x, .56, 0, .22, .07, 2, '#d8efff'); } },
    goi: { t: 'gối hồng', s: '<path d="M14 30q36 10 72 0-8 22 0 44-36-10-72 0 8-22 0-44z" fill="#ff8fbd"/><path d="M36 48q14 6 28 0" fill="none" stroke="#fff"/>', b: p => { p.ball(0, .36, 0, 1.4, '#ff8fbd', { sy: .27, sz: .75, seg: 14 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.ball(a * 1.15, .36, b * .75, .22, '#ff6ba6', { seg: 7 }); } },
    rom: { t: 'rơm vàng', s: '<rect x="12" y="28" width="76" height="46" rx="8" fill="#ffd23f"/><path d="M22 40l12 6M44 36l10 10M66 40l12-4M24 62l12-6M48 64l12-8M70 62l10 4" stroke="#d99a1c"/><path d="M34 28v46M66 28v46" stroke="#c96a2e" stroke-width="5"/>', b: p => { p.soft(0, 0, 0, 2.9, .65, 1.8, '#ffd23f', { b: .14 }); for (const x of [-.8, .8]) p.box(x, -.01, 0, .14, .69, 1.86, '#c96a2e'); for (let i = 0; i < 8; i++) p.box(-1.2 + i * .34, .2 + (i % 3) * .12, .9, .3, .06, .06, '#d99a1c', { rz: i % 2 ? .5 : -.4 }); } },
    phao: { t: 'phao cam', s: '<circle cx="50" cy="50" r="38" fill="#ff8a2b"/><path d="M50 12v24M50 64v24M12 50h24M64 50h24" stroke="#fff" stroke-width="11"/><circle cx="50" cy="50" r="15" fill="#fffaf0"/>', b: p => { p.ring(0, .3, 0, 1.05, .32, '#ff8a2b', { rx: PI / 2, seg: 18 }); for (let i = 0; i < 4; i++) p.box(Math.cos(i * PI / 2) * 1.05, .02, Math.sin(i * PI / 2) * 1.05, .36, .64, .36, '#ffffff'); } } }, SK = Object.keys(SOFT);

  // ----- khoai nướng
  const potato = c => svg(`<path d="M10 56q4-28 38-30 40-2 42 22 0 28-38 30-42 2-42-22z" fill="#8a4a2e"/><ellipse cx="54" cy="50" rx="26" ry="15" fill="${c}"/><path d="M36 16q6-6 0-12M54 14q6-6 0-12" fill="none" stroke="#b9b4c4"/>`);
  const pack = c => svg(`<path d="M22 34q28-14 56 0l6 46q-34 12-68 0z" fill="${c}"/><path d="M30 34q-4-20 20-20t20 20q-20 8-40 0z" fill="#8a4a2e"/><path d="M40 8q5-4 0-8M58 8q5-4 0-8" fill="none" stroke="#b9b4c4"/>`);
  const YAM = { tim: ['Khoai tím', '#a05be0'], vang: ['Khoai vàng', '#ffd23f'] }, WHO = { meo: 'mèo Mít', dom: 'chú Đốm' };

  const T = {
    gear: 'Con nghe chú dặn hết rồi hãy lấy đồ nhé.', truck: 'Xe cứu hỏa tới rồi. Đội phó lên lái nào!', radio: 'Con nghe loa gọi hết rồi hãy lái xe nhé.', noFood: 'Chỗ đó là nơi đi chơi.', food: 'Chỗ đó là nơi mua đồ ăn.', here: 'Đúng chỗ rồi! Khói kia, con thấy không?',
    hose: 'Con đứng vào ô giọt nước để xịt nhé.', again: 'Con nghe lại lời dặn nhé.', mix: 'Con xịt xong một đống rồi mới sang đống khác.', out: 'Xèo! Lửa tắt hẳn rồi! Ơ, mùi gì thơm thế nhỉ?',
    cat: 'Meo meo! Mèo Mít đang ở trên cây kìa.', ladder: 'Ôi, thang của chú rơi hết bậc rồi!', short: 'Thanh này ngắn quá.', long: 'Chú cần thanh dài.', fixed: 'Thang chắc rồi. Chú leo lên bế mèo đây!',
    hop: 'Ơ kìa! Mèo Mít tự nhảy xuống rồi! Con chạy tới đón nhé.', help: 'Ôi, trên này cao quá! Đội phó ơi, cứu chú với!', soft: 'Con xếp đồ êm cho chú nhảy xuống nhé.', up: 'Con nhớ xếp từ dưới lên nhé.', cactus: 'Con chọn cây xương rồng.', ouch: 'Nhọn lắm! Chú ngồi lên thì đau mông mất.',
    boing: 'Bùm! Êm quá! Cám ơn đội phó đã cứu chú.', yam: 'A, mùi thơm là khoai nướng! Có người quên dập lửa.', share: 'Mình chia khoai nhé. Con nghe chú dặn đã.', rest: 'Gói nào chú không nhắc thì của con.', restWhy: 'Chú không nhắc giấy này, nên gói đó của con.', yum: 'Ngon quá! Bụng chú ấm cả lên.',
    back: 'Mình lái xe về trạm nhé. Có bất ngờ đó!', arch: 'Cầu vồng nước chào mừng đội phó về trạm!', medal: 'Chú tặng con huy hiệu cứu hỏa vàng.' };
  const L = {
    g1: k => `Con ${GEAR[k].v} trước nhé.`, g12: (a, b) => `Con ${GEAR[a].v} trước, rồi ${GEAR[b].v}.`, g2: k => `Rồi con ${GEAR[k].v}.`, g3: k => `Cuối cùng con ${GEAR[k].v}.`, gEnd: k => `Con ${GEAR[k].v} sau cùng nhé.`, gBef: (a, b) => `Con ${GEAR[a].v} trước khi ${GEAR[b].v}.`, gBad: k => `Con chọn ${GEAR[k].v}.`, gNo: k => `Chú không dặn con ${GEAR[k].v}.`, gNow: k => `Lúc này con phải ${GEAR[k].v} đã.`, toy: k => `Con chọn ${TOYS[k].t}.`, toyNo: 'Cái này để chơi, không để chữa cháy.',
    came: k => `Con tới ${PLACE[k].n} rồi.`, clue: k => `Loa nói: chỗ đó ${PLACE[k].has}.`, clueNo: k => `Loa nói: chỗ đó không ${PLACE[k].has.replace(' to', '')}.`, noFood: k => `${PLACE[k].n} là nơi đi chơi.`, isFood: k => `${PLACE[k].n} là nơi mua đồ ăn.`,
    f1: c => `Con xịt đống cờ ${cn(c)} trước.`, f2: c => `Rồi con xịt đống cờ ${cn(c)}.`, f1n: (c, n) => `Con xịt đống cờ ${cn(c)} trước, ${N[n]} lần.`, f2n: (c, n) => `Rồi xịt đống cờ ${cn(c)}, ${N[n]} lần.`, fEnd: c => `Đống cờ ${cn(c)} để sau cùng.`, fTop: c => `Đống cờ ${cn(c)} thì xịt trước tiên.`, fEach: n => `Mỗi đống xịt ${N[n]} lần nhé.`,
    fDid: c => `Con vừa xịt đống cờ ${cn(c)}.`, fNow: c => `Lúc đó phải xịt đống cờ ${cn(c)}.`, fLeft: c => `Đống cờ ${cn(c)} chưa được xịt.`, fGot: (c, n) => `Con xịt đống cờ ${cn(c)} ${N[n]} lần.`, fWant: n => `Chú dặn ${N[n]} lần.`,
    p1: c => `Con nhặt hết các thanh màu ${cn(c)} nhé.`, p2: c => `Con nhặt hết các thanh dài màu ${cn(c)} nhé.`, p3: 'Con nhặt hết các thanh dài nhé.', p3n: c => `Nhưng đừng lấy thanh màu ${cn(c)}.`, pIs: c => `Thanh này màu ${cn(c)}.`, pWant: c => `Chú cần thanh màu ${cn(c)}.`, pNo: c => `Chú dặn đừng lấy màu ${cn(c)}.`,
    s1: k => `Con đặt ${SOFT[k].t} trước.`, s12: (a, b) => `Con đặt ${SOFT[a].t} trước, rồi ${SOFT[b].t} lên trên.`, s2: k => `Rồi con đặt ${SOFT[k].t} lên trên.`, s3: k => `Trên cùng là ${SOFT[k].t}.`, sUnder: (a, b) => `Ngay dưới ${SOFT[b].t} là ${SOFT[a].t}.`, sLow: k => `Dưới cùng là ${SOFT[k].t}.`, sBad: k => `Con chọn ${SOFT[k].t}.`, sNow: k => `Bây giờ phải đặt ${SOFT[k].t}.`, sNo: k => `Chú không dặn lấy ${SOFT[k].t}.`,
    y12: (a, b) => `Khoai tím cho ${WHO[a]}, khoai vàng cho ${WHO[b]}.`, pk12: (a, u, b, v) => `Gói giấy ${cn(a)} cho ${WHO[u]}, gói ${cn(b)} cho ${WHO[v]}.`, y: (k, w) => `${YAM[k][0]} cho ${WHO[w]}.`, pk: (c, w) => `Gói giấy ${cn(c)} cho ${WHO[w]}.`, yIs: k => `Đây là ${YAM[k][0].toLowerCase()}.`, pkIs: c => `Gói này giấy ${cn(c)}.` };

  // ----- hình khối
  const fire = (p, c, s) => { for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * 1.15 * s, .16, Math.sin(i * PI / 4) * 1.15 * s, .3 * s, i % 2 ? '#a9adba' : '#8b90a3', { seg: 7, sy: .8 }); for (let i = 0; i < 3; i++) p.cyl(Math.cos(i * 2.1) * -.7 * s, .22, Math.sin(i * 2.1) * -.7 * s, .15 * s, 1.4 * s, '#8a5a34', { seg: 7, rz: -PI / 2, ry: -i * 2.1 }); p.cyl(1.5 * s, 0, -.3, .07, 2.7, '#fffaf0', { seg: 6 }); p.box(1.5 * s + .6, 1.75, -.3, 1.2, .85, .06, COL[c][1]); };
  const flames = (p, s) => { p.part(0, .2, 0, q => { q.cone(0, 0, 0, .72 * s, 1.9 * s, '#ff7a2f', { seg: 9 }); for (const k of [-1, 1]) q.cone(k * .45 * s, 0, .2 * s, .42 * s, 1.15 * s, '#ff9f43', { seg: 8 }); q.cone(0, .04, .42 * s, .4 * s, 1.1 * s, '#ffe066', { seg: 8 }); }, (g, t) => { g.scale.y = 1 + Math.sin(t * 9) * .12; g.rotation.y = Math.sin(t * 5) * .2; }); };
  const puffs = (p, s) => { for (let i = 0; i < 3; i++) p.part(0, 0, 0, q => q.ball(0, 0, 0, .5 * s, i % 2 ? '#d9dbe4' : '#c4c8d4', { seg: 8 }), (g, t) => { const u = (t * .28 + i / 3) % 1; g.position.set(Math.sin(u * 5 + i) * .35, 1.7 * s + u * 3.6, 0); g.scale.setScalar(.35 + Math.sin(u * PI) * .85); }); };
  const cat = p => { const O = '#ffa94d', W = '#fff3df'; p.ball(0, .5, 0, .55, O, { seg: 11 }); p.ball(0, .45, .26, .36, W, { seg: 9 }); p.ball(0, 1.28, .12, .55, O, { seg: 13 }); p.ball(0, 1.14, .55, .2, W, { seg: 8, sy: .75 }); p.ball(0, 1.22, .74, .07, '#ff7a8a', { seg: 6 }); for (const s of [-1, 1]) { p.cone(s * .33, 1.62, .1, .2, .42, O, { seg: 4, rz: -s * .2 }); p.ball(s * .2, 1.38, .59, .085, INK, { seg: 7 }); p.ball(s * .22, 1.42, .66, .03, '#ffffff', { seg: 5 }); p.ball(s * .24, .12, .4, .17, W, { seg: 7 }); } for (const y of [1.72, 1.8]) p.box(0, y - .02, .1, .3, .05, .2, '#e07f2a'); p.ball(.55, .55, -.35, .13, O, { seg: 7, sy: 3.4, rz: -.5 }); p.ring(0, .88, .08, .36, .06, '#f0382e', { rx: PI / 2, seg: 14 }); p.ball(0, .8, .46, .1, '#ffd23f', { seg: 7 }); };
  const tree = p => { const B = '#8a5a34'; p.cyl(0, 0, 0, .55, 5, B, { seg: 9, r2: .36 }); p.cyl(-.1, 3.3, .1, .26, 3, B, { seg: 7, r2: .17, rz: PI / 2 - .06 }); for (const [x, y, z, r, c] of [[0, 6.2, 0, 1.9, '#57b84a'], [1.5, 5.4, .2, 1.4, '#6cc95a'], [-1.4, 6, -.3, 1.25, '#4aa84e'], [.6, 7.2, .1, 1.2, '#7ed957']]) p.ball(x, y, z, r, c, { seg: 11 }); for (let i = 0; i < 5; i++) p.ball(-.9 + i * .6, 5.8 + (i % 3) * .55, 1.75 - Math.abs(i - 2) * .2, .2, '#ff5d5d', { seg: 7 }); };

  const mixPlace = lv => { const t = pick(PK), o = G.shuffle(PK.filter(k => k !== t)); if (lv === 1) return { t, opts: [t, o[0]], ask: [Has(t)] }; if (lv === 3) return { t, opts: [t, o[0], o[1]], ask: [No(o[0]), No(o[1])] }; const foods = PK.filter(k => PLACE[k].food && k !== t); return PLACE[t].food ? { t, opts: [t, foods[0], 'zoo'], ask: [T.food, No(foods[0])] } : { t, opts: [t, pick(foods), t === 'zoo' ? 'park' : 'zoo'], ask: [T.noFood, Has(t)] }; };
  const whyPlace = (lv, q, k) => lv === 1 ? [L.came(k), L.clue(q.t)] : lv === 3 ? [L.came(k), L.clueNo(k)] : PLACE[q.t].food ? (PLACE[k].food ? [L.came(k), L.clueNo(k)] : [L.noFood(k), T.food]) : PLACE[k].food ? [L.isFood(k), T.noFood] : [L.came(k), L.clue(q.t)];

  C.mission({ id: 'cuuhoa1', kid: 'bum', area: 'kn', skill: 'kn.nghe', title: 'Đội phó cứu hỏa', icon: '🚒', giver: 'nfire', levels: 3, total: [5, 6, 6],
    story: h => [`Reng reng! ${h} ơi, có khói nhỏ và mèo con kẹt trên cây!`, 'Con làm đội phó, đi cùng chú nhé?'], end: 'Ngoài đời, thấy khói thì con gọi người lớn ngay nhé.',
    steps: async (m, lv) => {
      const P = C.player, dom = m.npc('nfire'), W = C.W; m.clean(() => { dom.hidden = false; dom.y = 0; dom.x = dom.home.x; dom.z = dom.home.z; dom.yaw = dom.home.yaw; });

      // 1. Mặc đồ theo đúng lời dặn
      { const g = G.shuffle(Object.keys(GEAR)), n = lv === 1 ? 2 : 3, seq = g.slice(0, n), [a, b, c] = seq, ask = lv === 1 ? [L.g1(a), L.g2(b)] : lv === 2 ? [L.g12(a, b), L.g3(c)] : [L.gEnd(c), L.gBef(a, b)], toy = pick(Object.keys(TOYS));
        await m.order({ key: `do-${lv}-${seq.join('-')}`, label: `Mặc đồ theo lời dặn: ${seq.map(k => GEAR[k].v).join(', ')}`, items: [...seq.map((k, i) => ({ html: svg(GEAR[k].s), pos: i, k })), lv === 1 ? { html: TOYS[toy].html, toy } : { html: svg(GEAR[g[3]].s), k: g[3], no: 1 }],
          ask: again => m.say(again ? ask : [T.gear, ...ask]), explain: (o, p) => o.toy ? [L.toy(o.toy), L.toyNo] : o.no ? [L.gBad(o.k), L.gNo(o.k)] : lv === 3 ? [L.gBad(o.k), o.k === c ? L.gEnd(c) : L.gBef(a, b)] : [L.gBad(o.k), L.gNow(seq[p])] }); }

      // cả hai bé đội mũ cứu hỏa suốt nhiệm vụ
      { const hat = p => { p.cyl(0, 0, -.06, .8, .09, '#c9261f', { seg: 18 }); p.ball(0, .06, -.04, .66, '#f0382e', { seg: 14, sy: .8 }); p.ball(0, .1, -.04, .11, '#ffc93d', { seg: 10, ry2: .58, sz: 6 }); p.cyl(0, .26, .56, .2, .08, '#ffc93d', { rx: PI / 2 - .35, seg: 12 }); }, hs = [P, C.pal].map(() => m.prop(hat, P.x, 1.9, P.z, { shadow: false }));
        const put = (h, o, sx, sy, sz, yaw) => { h.g.position.set(o.x + Math.sin(yaw) * sz + Math.cos(yaw) * sx, sy + .14 + HAT, o.z + Math.cos(yaw) * sz - Math.sin(yaw) * sx); h.g.rotation.y = yaw; };
        const tick = () => { const d = P.car && P.car.def, a = d ? d.seat : [0, 0, 0], b = d ? d.seat2 : [0, 0, 0]; put(hs[0], P, ...a, P.yaw); put(hs[1], C.pal, ...b, d ? P.yaw : C.pal.yaw); }; W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); G.sfx('star'); }

      // 2. Nghe loa gọi rồi lái xe tới đúng nơi
      dom.hidden = true; await m.ride('cuuhoa', { say: T.truck });
      const q = mixPlace(lv), xs = q.opts.map(k => C.place(k)), mid = { x: (Math.min(P.x, ...xs.map(a => a.x)) + Math.max(P.x, ...xs.map(a => a.x))) / 2, z: (Math.min(P.z, ...xs.map(a => a.z)) + Math.max(P.z, ...xs.map(a => a.z))) / 2 };
      const wide = Math.max(...xs.map(a => a.z)) - Math.min(P.z, ...xs.map(a => a.z)) > 60;
      await m.choose({ key: `noi-${lv}-${q.opts.join('-')}`, label: `Nghe loa, lái tới ${PLACE[q.t].n}`, options: q.opts.map(k => ({ ok: k === q.t, at: k, k, html: `${PLACE[k].i}<small>${PLACE[k].n}</small>` })),
        ask: async again => { const g = C.scene.fog, fg = [g.near, g.far]; g.near = 160; g.far = 330; C.shot({ x: mid.x + 6, z: mid.z + 7, y: 0, yaw: 0, dist: wide ? 142 : 100, pitch: 1.2 }); try { await m.say(again ? q.ask : [T.radio, ...q.ask]); } finally { C.shot(null); [g.near, g.far] = fg; } }, explain: o => whyPlace(lv, q, o.k) });
      const B = C.blocks[q.t], X = B.x, Z = B.z, car = P.car, park = { x: X - 9, z: Z + 19.4 }; m.at = q.t; C.freeze(true); m.unride();
      if (car) { car.x = park.x; car.z = park.z; car.yaw = PI / 2; car.g.position.set(car.x, .14, car.z); car.g.rotation.y = PI / 2; }

      // cảnh: lửa trại có cờ, cây có mèo Mít, chú Đốm đứng cạnh
      const TX = X + 7.2, TZ = Z + .2, LX = TX - 1.35, LZ = TZ + 1.1, n = lv === 3 ? 3 : 2, cols = G.shuffle(CK).slice(0, n), fx = n === 3 ? [-9, -4.6, -.2] : [-8, -2.4], size = 1;
      dom.hidden = false; dom.x = X + 11.4; dom.z = Z + 3.6; m.prop(tree, TX, 0, TZ, { sr: 2 }); const mit = m.prop(cat, TX - 2.5, 3.72, TZ + .1, { shadow: false });
      const F = {}; cols.forEach((c, i) => { const x = X + fx[i], z = Z + 1; m.prop(p => fire(p, c, size), x, 0, z); F[c] = { x, z, n: 0, fl: m.prop(p => flames(p, size), x, 0, z, { shadow: false }), sm: m.prop(p => puffs(p, size), x, 0, z, { shadow: false }) }; });
      const drops = Array.from({ length: 7 }, (_, i) => { const d = m.prop(p => p.ball(0, 0, 0, .27 - i * .012, i % 2 ? '#c9efff' : '#4fb9f5', { seg: 8 }), 0, 0, 0, { shadow: false }); d.g.visible = false; return d; });
      C.shot({ x: X, z: Z + 5, y: 3, yaw: 0, dist: 21, pitch: .42 }); await m.nap(500); await m.say(T.here);

      // 3. Dập lửa: xịt đúng thứ tự, đúng số lần
      const rest = G.shuffle(cols), k1 = pick([1, 2, 3]), k2 = pick([1, 2, 3].filter(v => v !== k1)), ke = pick([1, 2]), goal = lv === 1 ? rest.map(f => ({ f, k: 0 })) : lv === 2 ? [{ f: rest[0], k: k1 }, { f: rest[1], k: k2 }] : rest.map(f => ({ f, k: ke })); let seq = [];
      const show = () => cols.forEach(c => { F[c].fl.g.scale.setScalar(1 - .11 * Math.min(5, F[c].n)); }), clear = () => { seq = []; cols.forEach(c => { F[c].n = 0; }); show(); }, add = c => { seq.push(c); F[c].n++; show(); };
      const spray = async c => { if (F[c].n >= 5) return; const f = F[c], s = { x: P.x, y: 1.5, z: P.z - .6 }; P.yaw = Math.atan2(f.x - P.x, f.z - P.z); await m.tween(650, u => drops.forEach((d, i) => { const v = Math.min(1, Math.max(0, u * 1.7 - i * .115)); d.g.visible = v > 0 && v < 1; d.g.position.set(s.x + (f.x - s.x) * v, s.y + (.9 - s.y) * v + Math.sin(v * PI) * 1.9, s.z + (f.z - s.z) * v); })); drops.forEach(d => { d.g.visible = false; }); add(c); };
      const run = () => { const r = []; for (const c of seq) { const e = r[r.length - 1]; if (e && e.f === c) e.k++; else if (lv > 1 || !r.some(v => v.f === c)) r.push({ f: c, k: 1 }); } return r; };
      const all = () => goal.flatMap(g => Array(g.k || 1).fill(g.f)), askF = lv === 1 ? [L.f1(rest[0]), L.f2(rest[1])] : lv === 2 ? [L.f1n(rest[0], k1), L.f2n(rest[1], k2)] : [L.fEnd(rest[2]), L.fTop(rest[0]), L.fEach(ke)];
      await m.make({ key: `lua-${lv}-${goal.map(g => g.f + g.k).join('-')}`, label: `Xịt lửa theo lời dặn: ${goal.map(g => `cờ ${cn(g.f)}${g.k ? ` ${g.k} lần` : ''}`).join(', ')}`,
        build: a => { cols.forEach((c, i) => { const s = a.pad(fx[i], -2.4, '💧', () => spray(c), { color: COL[c][1], y: .7 }); void s; }); a.pad(-10, 4, '↩️', () => clear(), { color: '#ffb98a' }); },
        check: () => { const r = run(); for (let i = 0; i < goal.length; i++) { const g = goal[i], e = r[i]; if (!e) return ['thieu', g.f]; if (e.f !== g.f) return r.slice(0, i).some(v => v.f === e.f) ? ['roi'] : ['truoc', e.f, g.f]; if (g.k && e.k !== g.k) return ['lan', g.f, e.k, g.k]; } return r.length > goal.length ? ['roi'] : true; },
        reset: clear, wrong: () => { clear(); all().reverse().forEach(add); }, solve: async fast => { clear(); for (const c of all()) { if (fast) add(c); else { await spray(c); await m.nap(350); } } },
        ask: again => m.say(again ? askF : [T.hose, ...askF]), explain: r => r[0] === 'thieu' ? [L.fLeft(r[1]), T.again] : r[0] === 'truoc' ? [L.fDid(r[1]), L.fNow(r[2])] : r[0] === 'lan' ? [L.fGot(r[1], r[2]), L.fWant(r[3])] : [T.mix, T.again],
        after: async () => { await m.tween(700, u => cols.forEach(c => { F[c].fl.g.scale.setScalar(Math.max(.01, (1 - u) * .7)); })); cols.forEach(c => { F[c].fl.g.visible = false; }); await m.say(T.out); await m.tween(500, u => cols.forEach(c => { F[c].sm.g.scale.setScalar(1 - u * .99); })); cols.forEach(c => { F[c].sm.g.visible = false; }); } });

      // 4. Sửa thang: nhặt đúng những thanh chú cần
      const side = async () => { await m.walk(TX + 2.4, TZ + 4.4); P.yaw = PI * 1.2; };
      const rail = m.prop(p => { for (const s of [-1, 1]) p.box(s * .8, 0, 0, .17, 4, .2, '#fffaf0', { rx: -.12 }); }, LX, 0, LZ), rungs = lv === 3 ? 4 : 3; let up = 0; void rail;
      C.freeze(true); C.shot({ x: TX - 2, z: TZ + 1, y: 3.2, yaw: 0, dist: 13, pitch: .28 }); await side(); await m.say([T.cat, T.ladder]);
      { const [A, B2, D] = G.shuffle(CK), mk = (c, big, ok) => ({ c, big, ok, build: p => { const w = big ? 2.7 : 1; p.soft(0, .12, 0, w, .42, .62, COL[c][1], { b: .1 }); for (const s of [-1, 1]) p.cyl(s * (w / 2 - .22), .5, 0, .1, .08, '#fffaf0', { seg: 8 }); } }), R = (k, ...a) => Array.from({ length: k }, () => mk(...a));
        const items = lv === 1 ? [...R(3, A, 1, true), ...R(2, B2, 1, false), ...R(1, D, 1, false)] : lv === 2 ? [...R(3, A, 1, true), ...R(2, A, 0, false), ...R(2, B2, 1, false)] : [...R(2, A, 1, true), ...R(2, B2, 1, true), ...R(2, D, 1, false), mk(A, 0, false), mk(B2, 0, false)];
        await m.collect({ key: `thang-${lv}-${lv === 3 ? 'tru-' + D : A}`, label: lv === 1 ? `Nhặt thanh màu ${cn(A)}` : lv === 2 ? `Nhặt thanh dài màu ${cn(A)}` : `Nhặt thanh dài, trừ màu ${cn(D)}`, items, ask: lv === 1 ? L.p1(A) : lv === 2 ? L.p2(A) : [L.p3, L.p3n(D)],
          explain: o => !o.big ? [T.short, T.long] : lv === 3 ? [L.pIs(o.c), L.pNo(o.c)] : [L.pIs(o.c), L.pWant(A)], found: async o => { const y = .75 + up * (rungs === 4 ? .8 : 1.05); up++; m.prop(p => p.soft(0, 0, 0, 1.75, .24, .3, COL[o.c][1], { b: .07 }), LX, y, LZ - y * .12 + .08, { shadow: false }); await m.nap(120); }, after: T.fixed }); }

      // cảnh bất ngờ: mèo tự nhảy xuống, còn chú Đốm mắc kẹt trên thang
      const at = (x, y, z, ms) => { const a = [dom.x, dom.y || 0, dom.z]; return m.tween(ms, u => { dom.x = a[0] + (x - a[0]) * u; dom.y = a[1] + (y - a[1]) * u; dom.z = a[2] + (z - a[2]) * u; }); }, SX = TX - 4.4, SZ = TZ + 1.9;
      C.freeze(true); C.shot({ x: TX - 2, z: TZ + 1, y: 3.2, yaw: 0, dist: 14, pitch: .26 }); await side(); await at(LX, 0, LZ + .9, 900); await at(LX, 2.7, LZ + .4, 1300);
      await mit.move(X + 1.2, 0, Z + 2.6, 900, 1.6); G.sfx('pop'); C.shot(null); while (P.frozen) C.freeze(false); await m.go({ x: X + 1.2, z: Z + 2.6 }, { say: T.hop, icon: '🐱', r: 2.4 });
      C.freeze(true); C.shot({ x: TX - 2, z: TZ + 1, y: 3.2, yaw: 0, dist: 14, pitch: .26 }); P.yaw = Math.atan2(X + 1.2 - P.x, Z + 2.6 - P.z); G.sfx('star'); await mit.move(X + 1.2, 0, Z + 2.6, 500, .9); P.yaw = Math.atan2(LX - P.x, LZ - P.z); await m.say(T.help); C.freeze(false);

      // 5. Xếp đồ êm cho chú nhảy xuống
      { const s = G.shuffle(SK), k = lv === 1 ? 2 : 3, S = s.slice(0, k), [a, b, c] = S, ask = lv === 1 ? [L.s1(a), L.s2(b)] : lv === 2 ? [L.s12(a, b), L.s3(c)] : [L.s3(c), L.sUnder(b, c), L.sLow(a)]; let h = 0;
        await m.order({ key: `em-${lv}-${S.join('-')}`, label: `Xếp đồ êm: ${S.map(v => SOFT[v].t).join(', ')}`, items: [...S.map((v, i) => ({ html: svg(SOFT[v].s), pos: i, k: v })), lv === 1 ? { html: '🌵', cac: 1 } : { html: svg(SOFT[s[3]].s), k: s[3], no: 1 }],
          ask: again => m.say([...(again ? [] : [T.soft]), ...ask, ...(lv === 3 ? [T.up] : [])]), explain: (o, p) => o.cac ? [T.cactus, T.ouch] : o.no ? [L.sBad(o.k), L.sNo(o.k)] : [L.sBad(o.k), p === 0 && lv === 3 ? L.sLow(a) : L.sNow(S[p])],
          placed: async o => { const r = m.prop(SOFT[o.k].b, SX, 5, SZ, { shadow: !h }); const y = h; h += .62; await r.move(SX, y, SZ, 380); G.sfx('pop'); } });
        C.freeze(true); C.shot({ x: TX - 3, z: TZ + 1, y: 2.8, yaw: 0, dist: 14, pitch: .28 }); await side(); await m.nap(300); await at(SX, h + 1.6, SZ, 380); await at(SX, h, SZ, 260); G.sfx('star'); await at(SX, h + 1.4, SZ, 260); await at(SX, h, SZ, 260); dom.anim = 'cheer'; await m.say(T.boing); dom.anim = 'idle'; await at(X + 3.6, 0, Z + 2.8, 600);
        await m.say(T.yam); C.freeze(false); }

      // 6. Chia khoai theo lời dặn (mức 2, 3)
      if (lv > 1) {
        const [w1, w2] = G.shuffle(['meo', 'dom']), [A, B2, D] = G.shuffle(CK), bins = [{ id: 'meo', html: '🐱' }, { id: 'dom', html: '🐶' }], ys = [['tim', w1], ['vang', w2]], ps = [[A, w1], [B2, w2], [D, 'con']];
        const items = lv === 2 ? [...ys, ...ys].map(([k, bin]) => ({ html: potato(YAM[k][1]), bin, k })) : [...ps, pick(ps)].map(([c, bin]) => ({ html: pack(COL[c][1]), bin, c })), ask = lv === 2 ? [L.y12(w1, w2)] : [L.pk12(A, w1, B2, w2), T.rest];
        await m.sort({ key: `khoai-${lv}-${lv === 2 ? 'tim-' + w1 : [A, w1, B2, w2].join('-')}`, label: lv === 2 ? 'Chia khoai theo màu như lời dặn' : 'Chia gói khoai, phần còn lại của mình', bins: lv === 3 ? [...bins, { id: 'con', html: '👦🏻' }] : bins, items, ask: again => m.say(again ? ask : [T.share, ...ask]),
          explain: it => lv === 2 ? [L.yIs(it.k), L.y(it.k, it.bin)] : [L.pkIs(it.c), it.bin === 'con' ? T.restWhy : L.pk(it.c, it.bin)], after: T.yum });
      }

      // Về trạm: vòm nước, cầu vồng, huy hiệu
      if (car) { C.scene.remove(car.g); W.garage = W.garage.filter(c => c !== car); }
      const f = C.blocks.fire, fz = f.z + 8; m.prop(p => { ['#ff5d5d', '#ff9f43', '#ffd23f', '#7ed957', '#4fb9f5', '#b48cff'].forEach((c, i) => p.ring(0, 0, 0, 8.6 - i * .5, .27, c, { seg: 40 })); for (const s of [-1, 1]) for (const [x, y, r] of [[7.4, .5, 1.1], [8.6, .4, .9], [6.2, .35, .8]]) p.ball(s * x, y, .3, r, '#ffffff', { seg: 9, sy: .8 }); }, f.x, 0, f.z + .2, { shadow: false });
      m.prop(p => { for (const s of [-1, 1]) p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) { const u = (i + .5) / 12; q.ball(s * (9.4 - u * 9), Math.sin(u * PI * .62) * 5.6, 0, .24, i % 2 ? '#dff6ff' : '#6cc6f7', { seg: 7 }); } }, (g, t) => { g.position.y = Math.sin(t * 6 + s) * .12; g.scale.y = 1 + Math.sin(t * 4) * .03; }); }, f.x, 0, f.z + 2.2, { shadow: false });
      dom.hidden = true; await m.ride('cuuhoa', { at: park, say: T.back }); mit.g.visible = false; await m.go('fire', { icon: '🚒' }); C.freeze(true); const c2 = P.car; m.unride(); if (c2) { c2.x = f.x + 9; c2.z = f.z + 19.4; c2.g.position.set(c2.x, .14, c2.z); c2.g.rotation.y = -PI / 2; }
      dom.hidden = false; dom.y = 0; dom.x = f.x - 3.6; dom.z = f.z + 5; m.prop(cat, f.x + 3.4, 0, f.z + 5); P.x = f.x; P.z = fz - 1.6; P.yaw = 0;
      C.shot({ x: f.x, z: f.z + 5, y: 3.6, yaw: 0, dist: 18, pitch: .26 }); await m.nap(700); await m.say(T.arch);
      m.carry({ build: p => { p.cyl(0, 1.2, 0, .8, .16, '#ffc93d', { rx: PI / 2, seg: 20 }); p.cyl(0, 1.2, .1, .6, .12, '#3f7fc4', { rx: PI / 2, seg: 20 }); p.ball(0, 1.05, .3, .24, '#ff7a2f', { seg: 9 }); p.cone(0, 1.12, .3, .22, .55, '#ff7a2f', { seg: 9 }); p.ball(0, 1.02, .46, .13, '#ffe066', { seg: 7 }); for (const s of [-1, 1]) p.box(s * .32, .15, 0, .28, .6, .08, '#f0382e', { rz: s * .25 }); } }); G.sfx('star'); await m.say(T.medal);
    },
    lines: () => { const g = Object.keys(GEAR), two = (a, f) => a.flatMap(x => a.filter(y => y !== x).map(y => f(x, y))), n = [1, 2, 3, 4, 5];
      return [...Object.values(T), L.toyNo, L.p3, ...g.flatMap(k => ['g1', 'g2', 'g3', 'gEnd', 'gBad', 'gNo', 'gNow'].map(f => L[f](k))), ...two(g, L.gBef), ...two(g, L.g12), ...two(SK, L.s12), ...two(Object.keys(WHO), L.y12), ...two(CK, (a, b) => two(Object.keys(WHO), (u, v) => L.pk12(a, u, b, v))).flat(), ...Object.keys(TOYS).map(L.toy), ...PK.flatMap(k => [Has(k), No(k), L.came(k), L.clue(k), L.clueNo(k), L.noFood(k), L.isFood(k)]),
        ...CK.flatMap(c => [...['f1', 'f2', 'fEnd', 'fTop', 'fDid', 'fNow', 'fLeft', 'p1', 'p2', 'p3n', 'pIs', 'pWant', 'pNo', 'pkIs'].map(f => L[f](c)), ...n.flatMap(k => [L.fGot(c, k), ...(k < 4 ? [L.f1n(c, k), L.f2n(c, k)] : [])]), ...Object.keys(WHO).map(w => L.pk(c, w))]), ...[1, 2].map(L.fEach), ...[1, 2, 3].map(L.fWant),
        ...SK.flatMap(k => ['s1', 's2', 's3', 'sLow', 'sBad', 'sNow', 'sNo'].map(f => L[f](k))), ...two(SK, L.sUnder), ...Object.keys(YAM).flatMap(k => [L.yIs(k), ...Object.keys(WHO).map(w => L.y(k, w))])]; } });
})();


// Nhiệm vụ "Vụ án dấu bay": ai đó hắt xì một cái, dấu thanh trong sách bay khắp phố. Thám tử gọi dấu về, mỗi tiếng có dấu đúng là một vật hiện ra
(function () {
  const C = G.CITY, P = C.player, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const Cap = s => s[0].toUpperCase() + s.slice(1), pick = (l, n) => G.shuffle([...l]).slice(0, n), one = l => pick(l, 1)[0];
  const T = [   // c: dấu ghép, m: nét dấu, hint: giọng đi thế nào
    { id: 'ngang', name: 'Không dấu', col: '#7a7390', c: '' },
    { id: 'huyen', name: 'Dấu huyền', col: '#2f7de1', c: '\u0300', m: '<path d="M24 30L76 70"/>', hint: 'Giọng đi xuống thấp dần.' },
    { id: 'sac', name: 'Dấu sắc', col: '#e2403a', c: '\u0301', m: '<path d="M24 70L76 30"/>', hint: 'Giọng đi lên cao.' },
    { id: 'hoi', name: 'Dấu hỏi', col: '#1f9d55', c: '\u0309', m: '<path d="M32 34C38 16 70 18 70 38C70 54 50 52 50 74"/>', hint: 'Giọng đi xuống rồi vòng lên.' },
    { id: 'nga', name: 'Dấu ngã', col: '#9a4fd0', c: '\u0303', m: '<path d="M18 60C28 26 44 38 52 50S76 66 82 36"/>', hint: 'Giọng gãy một cái rồi vút lên.' },
    { id: 'nang', name: 'Dấu nặng', col: '#e07a10', c: '\u0323', m: '<circle cx="50" cy="52" r="15" fill="currentColor"/>', hint: 'Giọng rơi xuống thật nhanh.' },
  ];
  const ALL = [1, 2, 3, 4, 5], low = t => T[t].name[0].toLowerCase() + T[t].name.slice(1), nm = t => T[t].name + '.', feel = t => [nm(t), T[t].hint];
  const mark = t => `<svg viewBox="0 0 100 100"><g style="color:${T[t].col}" fill="none" stroke="${T[t].col}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round">${T[t].m}</g></svg>`;
  const toneOf = w => { const d = w.normalize('NFD'); return Math.max(0, T.findIndex(t => t.c && d.includes(t.c))); };
  const bare = w => w.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC'), key = w => bare(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/ /g, '_') + '-' + w.split(' ').map(x => T[toneOf(x)].id).join('_');
  const say = w => Cap(w) + '.';

  // ---------- họ tiếng: cùng chữ, khác dấu thì ra vật khác. pics[dấu] = [cụm từ, hình]
  const crow = `<svg viewBox="0 0 100 100"><path d="M44 82v14M58 82v14" ${S}/><path d="M22 34C22 10 56 8 60 32C78 40 90 56 98 82C74 92 36 92 28 66C24 56 22 46 22 34z" fill="#3b3652" ${S}/><path d="M24 30L2 40L25 44z" fill="#ffb02e" ${S}/><path d="M48 50C66 48 80 62 84 78C66 80 50 72 48 50z" fill="#5b5480" ${S}/><circle cx="37" cy="29" r="8" fill="#fff"/><circle cx="35" cy="29" r="4" fill="${K}"/></svg>`;
  const F = {
    keo: { p: ['k', 'e', 'o'], pics: { 0: ['lọ keo', '🧴'], 2: ['cái kéo', '✂️'], 5: ['viên kẹo', '🍬'] } },
    bo: { p: ['b', 'o', ''], pics: { 1: ['con bò', '🐮'], 2: ['bó hoa', '💐'], 5: ['con bọ', '🐞'] } },
    co: { p: ['c', 'o', ''], pics: { 1: ['con cò', `<svg viewBox="0 0 100 100"><path d="M46 66V96M58 66V96M46 96h-9M58 96h-9" fill="none" ${S}/><path d="M34 60C36 44 66 38 92 56C80 72 40 78 34 60z" fill="#fff" ${S}/><path d="M66 52L96 58L74 68z" fill="${K}"/><path d="M40 58C24 48 44 34 32 22" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M41 58C24 48 44 34 32 22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M26 16L0 30L28 28z" fill="#ff9d2e" ${S}/><circle cx="32" cy="19" r="10" fill="#fff" ${S}/><circle cx="30" cy="18" r="2.6" fill="${K}"/></svg>`], 3: ['bụi cỏ', `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="44" ry="9" fill="#a9743f" ${S}/>${[[16, 6, 34], [30, 22, 14], [44, 40, 4], [56, 62, 8], [68, 82, 18], [80, 96, 38]].map(([x, a, b]) => `<path d="M${x - 7} 84Q${x - 3} 50 ${a} ${b}Q${x + 11} 52 ${x + 8} 84z" fill="#58c43a" ${S}/>`).join('')}</svg>`], 5: ['cái cọ', `<svg viewBox="0 0 100 100"><path d="M92 8L44 56" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M92 8L44 56" stroke="#e0a45c" stroke-width="8" stroke-linecap="round"/><path d="M50 40L62 52L48 66L36 54z" fill="#c9d2dc" ${S}/><path d="M36 54L48 66C42 84 24 90 6 94C12 78 18 60 36 54z" fill="#e2403a" ${S}/></svg>`] } },
    ca: { p: ['c', 'a', ''], pics: { 0: ['cái ca', `<svg viewBox="0 0 100 100"><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="${K}" stroke-width="13"/><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="#5cc8f2" stroke-width="5"/><path d="M14 20h54v58q0 10-10 10H24q-10 0-10-10z" fill="#5cc8f2" ${S}/><ellipse cx="41" cy="21" rx="27" ry="8" fill="#e9f8ff" ${S}/></svg>`], 1: ['quả cà', '🍆'], 2: ['con cá', '🐟'] } },
    ho: { p: ['h', 'ô', ''], pics: { 1: ['hồ nước', `<svg viewBox="0 0 100 100"><path d="M0 46L26 16L46 40L66 22L100 46z" fill="#7cc66a" ${S}/><ellipse cx="50" cy="66" rx="48" ry="26" fill="#4db8f0" ${S}/><path d="M22 60q8-7 16 0t16 0M46 76q8-7 16 0t16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`], 2: ['cái hố', `<svg viewBox="0 0 100 100"><path d="M2 40h96v54H2z" fill="#c98a5a" ${S}/><path d="M2 40h96v12H2z" fill="#6cc04a" ${S}/><path d="M24 40h52L68 84H32z" fill="#3a2418" ${S}/><path d="M50 4v24M40 20l10 11l10-11" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`], 3: ['con hổ', '🐯'] } },
    dua: { p: ['d', 'ư', 'a'], pics: { 0: ['quả dưa', '🍉'], 1: ['quả dừa', '🥥'], 2: ['quả dứa', '🍍'] } },
    muoi: { p: ['mu', 'ô', 'i'], pics: { 0: ['cái muôi', '🥄'], 2: ['lọ muối', '🧂'], 4: ['con muỗi', '🦟'] } },
    sua: { p: ['s', 'ư', 'a'], pics: { 2: ['con sứa', `<svg viewBox="0 0 100 100"><path d="M26 54q-8 14 0 24t-2 18M42 54q-8 16 0 26t-1 18M58 54q8 16 0 26t1 18M74 54q8 14 0 24t2 18" fill="none" stroke="#c46bdc" stroke-width="7" stroke-linecap="round"/><path d="M10 54C8 -8 92 -8 90 54Q80 62 70 54Q60 62 50 54Q40 62 30 54Q20 62 10 54z" fill="#f0a8ff" ${S}/><circle cx="38" cy="34" r="4" fill="${K}"/><circle cx="62" cy="34" r="4" fill="${K}"/><path d="M42 42q8 7 16 0" fill="none" ${S}/></svg>`], 3: ['sửa xe', '🔧'], 4: ['cốc sữa', '🥛'] } },
    qua: { p: ['qu', 'a', ''], pics: { 1: ['hộp quà', '🎁'], 3: ['quả táo', '🍎'], 5: ['con quạ', crow] } },
  };
  const put = (f, t) => F[f].p[0] + (F[f].p[1] + T[t].c).normalize('NFC') + F[f].p[2];
  // việc ở từng khu: f họ tiếng, t dấu đúng, lv các mức dùng, q lời nhờ (mức 3 là câu đố, không nói tên vật), ok lời cảm ơn
  const JOBS = {
    school: [
      { f: 'keo', t: 2, lv: [1, 2], q: 'Thầy cần cái kéo để cắt giấy.', ok: 'Cái kéo đây rồi! Thầy cắt hoa giấy nhé.' },
      { f: 'keo', t: 5, lv: [1, 2], q: 'Thầy muốn phát kẹo cho cả lớp.', ok: 'Kẹo về rồi! Cả lớp vui quá!' },
    ],
    farm: [
      { f: 'bo', t: 1, lv: [1], q: 'Con bò của bác biến mất rồi!', ok: 'Bò về rồi! Nó kêu ụm bò kìa!' },
      { f: 'bo', t: 5, lv: [1], q: 'Bác tìm con bọ chấm đỏ.', ok: 'Con bọ đây rồi! Nó đậu trên lá kìa!' },
      { f: 'co', t: 3, lv: [2], q: 'Bác đói quá, bác muốn ăn cỏ.', ok: 'Cỏ non đây rồi! Bác ăn ngon quá!' },
      { f: 'bo', t: 2, lv: [3], q: 'Bác cần nhiều bông hoa buộc lại với nhau.', ok: 'Đúng là bó hoa! Bác tặng con nhé!' },
      { f: 'co', t: 3, lv: [3], q: 'Bác ăn thứ này mỗi ngày. Nó xanh và mềm.', ok: 'Đúng là cỏ! Bác ăn ngon quá!' },
    ],
    camp: [
      { f: 'ca', t: 2, lv: [1], q: 'Mình câu mãi mà không được con cá nào.', ok: 'Con cá nhảy lên rồi! Mình vui quá!' },
      { f: 'ho', t: 1, lv: [2], q: 'Mình muốn chèo thuyền trên hồ nước.', ok: 'Hồ nước hiện ra rồi! Đẹp quá!' },
      { f: 'ho', t: 3, lv: [2], q: 'Mình muốn chơi với bạn hổ.', ok: 'Bạn hổ tới rồi! Chào bạn nhé!' },
      { f: 'ho', t: 1, lv: [3], q: 'Chỗ này rộng, đầy nước, chèo thuyền rất thích.', ok: 'Đúng là hồ nước! Mình chèo thuyền nhé!' },
      { f: 'ho', t: 3, lv: [3], q: 'Bạn này lông vằn, gầm rất to.', ok: 'Đúng là bạn hổ! Chào bạn nhé!' },
    ],
    home: [
      { f: 'dua', t: 1, lv: [1], q: 'Bà muốn uống nước dừa.', ok: 'Quả dừa đây rồi! Nước mát quá!' },
      { f: 'dua', t: 2, lv: [1], q: 'Bà muốn gọt một quả dứa.', ok: 'Quả dứa đây rồi! Thơm quá!' },
      { f: 'muoi', t: 2, lv: [2], q: 'Bà nấu canh mà hết muối rồi.', ok: 'Có muối rồi! May quá, không phải con muỗi!' },
      { f: 'sua', t: 4, lv: [2], q: 'Bà muốn rót một cốc sữa.', ok: 'Cốc sữa đây rồi! May quá, không phải con sứa!' },
      { f: 'muoi', t: 2, lv: [3], q: 'Bà cần thứ màu trắng, vị rất mặn.', ok: 'Đúng là muối! Canh của bà ngon rồi!' },
      { f: 'sua', t: 4, lv: [3], q: 'Thứ này màu trắng, con uống cho mau lớn.', ok: 'Đúng là sữa! Bà mời con một cốc!' },
    ],
    plaza: [
      { f: 'qua', t: 1, lv: [1, 2], q: 'Bác có hộp quà mà nó bay mất rồi.', ok: 'Hộp quà về rồi! Bác cảm ơn con!' },
      { f: 'qua', t: 3, lv: [2], q: 'Bác thèm ăn một quả táo.', ok: 'Quả táo đây rồi! Giòn quá!' },
      { f: 'qua', t: 5, lv: [3], q: 'Bạn chim này lông đen, mỏ to.', ok: 'Đúng là bạn quạ! Chào bạn nhé!' },
      { f: 'qua', t: 1, lv: [3], q: 'Thứ này gói giấy đẹp, tặng ngày sinh nhật.', ok: 'Đúng là quà! Bác tặng con đấy!' },
    ],
  };
  const ROUTE = { 1: [['school', 'farm'], ['camp', 'farm'], ['home', 'plaza'], ['home', 'school']], 2: [['home', 'plaza'], ['camp', 'farm'], ['plaza', 'school']], 3: [['home', 'plaza'], ['camp', 'farm']] };

  // ---------- kho tiếng để nhặt và phân loại
  const W = { 'cá': '🐟', 'táo': '🍎', 'chó': '🐶', 'bóng': '⚽', 'nến': '🕯️', 'bánh': '🍰', 'gà': '🐔', 'rùa': '🐢', 'mèo': '🐱', 'bà': '👵', 'đèn': '💡', 'giày': '👟', 'thỏ': '🐰', 'khỉ': '🐵', 'hổ': '🐯', 'cửa': '🚪', 'phở': '🍜', 'mũ': '🧢', 'sữa': '🥛', 'đĩa': '🍽️', 'mũi': '👃', 'võ': '🥋', 'vịt': '🦆', 'kẹo': '🍬', 'lợn': '🐷', 'nhện': '🕷️', 'chuột': '🐭' };
  const of = t => Object.keys(W).filter(w => toneOf(w) === t);
  const BAD = { 'cá': 1, 'gà': 2, 'hổ': 1, 'kẹo': 2, 'vịt': 2, 'sữa': 3, 'thỏ': 5, 'khỉ': 2, 'mũ': 1 }, GOOD = ['mèo', 'chó', 'rùa', 'lợn', 'bánh', 'đĩa', 'phở', 'táo'];   // biển viết sai thành dấu này; biển viết đúng
  const wrongOf = w => { const t = toneOf(w), d = w.normalize('NFD').replace(T[t].c, T[BAD[w]].c); return d.normalize('NFC'); };
  const SENT = { 2: [['mẹ có quà', '👩🎁'], ['bà có kẹo', '👵🍬'], ['bố mở quà', '👨🎁'], ['thỏ và vịt', '🐰🦆'], ['cá và hổ', '🐟🐯']], 3: [['bà sửa mũ đẹp', '👵🧢'], ['chị rửa đĩa sứ', '👧🍽️'], ['thỏ bé vẽ mèo', '🐰🐱'], ['khỉ vẽ cá mập', '🐵🦈']] };
  const WHO = { 'mọt': '🐛', 'mèo': '🐱', 'cáo': '🦊', 'thỏ': '🐰' };

  const L = {
    hear: 'Suỵt! Trên mái có tiếng gì kìa!', ach: 'Hắt xì!', who: 'Ai hắt xì thế nhỉ? Thám tử cầm kính lúp đi tìm nhé!',
    col: 'Dấu này trốn quanh đây. Con tìm hết nhé.', colW: 'Con nhặt hết các tiếng có dấu này nhé.', seek: 'Mình đang tìm:', met: 'Con vừa gặp:', all: 'Con gom đủ rồi! Mắt con tinh lắm!',
    hop: 'Ối, bạn ấy nhảy đi rồi! Mình đuổi tiếp nào.', car: 'Dấu bay xa quá. Con lên xe đuổi theo nhé.', ring: 'Con lái qua các vòng vàng nhé.', park: 'Tới nơi rồi. Mình đi bộ vào nhé.', back: 'Mình lái xe về thư viện nhé.', walkBack: 'Mình về thư viện tìm bạn hắt xì nhé.', next: 'Mình đi tới nơi tiếp theo nhé.',
    make: 'Con bước vào từng dấu, nghe thật kĩ nhé.', rid: 'Con đoán xem đó là gì, rồi gọi đúng dấu nhé.', no: 'Chưa có dấu thì đọc là:', read: 'Đọc là:', is: 'Tiếng này là:', need: 'Mình cần tiếng này:', note: 'Con để ý nhé.', think: 'Con nghe lại câu đố nhé.', none: 'Tiếng này chưa ra hình gì cả.',
    sort: 'Con nghe từng tiếng, rồi đưa về đúng dấu nhé.', chose: 'Con đưa về:', listen: 'Con nghe kĩ lại nhé.', sorted: 'Tiếng nào cũng có bạn dấu rồi!',
    sent: 'Dấu của cả câu này bay mất rồi.', sent2: 'Con gọi từng dấu về, theo thứ tự nhé.', cur: 'Tiếng đang sáng là:', pickd: 'Con chọn:',
    bad: 'Có ba tấm biển viết sai dấu. Con nghe tên hình rồi tìm nhé.', right: 'Biển này viết đúng rồi.', fix: 'Biển này sai. Phải viết là:', fixed: 'Biển nào cũng đúng dấu rồi!',
    c1: 'Tên bạn hắt xì có dấu nặng.', c2: 'Tên bạn hắt xì đọc lên, giọng rơi xuống thật nhanh.', c3: ['Tên bạn hắt xì không có dấu huyền.', 'Cũng không có dấu sắc, không có dấu hỏi.'], cq: 'Ai đã hắt xì? Con nghe từng tên nhé.', c3x: 'Bà dặn tên bạn ấy không có dấu đó.', cx: 'Mình tìm tên có dấu nặng.', caught: 'Đúng rồi, là bạn mọt sách trên mái!',
    m1: 'Mọt sách nói: Sách bụi quá, mình hắt xì đấy!', cam: 'Cam ơn? Sao lại là quả cam nhỉ?', cam2: 'À, dấu hỏi về rồi! Phải là: Cảm ơn!',
    clueA: 'Tiếng hắt xì không ở đây. Nó ở trên một mái nhà.', clueB: 'Bạn hắt xì đeo kính tròn, rất thích ăn sách.',
  };
  const runs = t => `Kìa, ${low(t)} chạy mất rồi! Mình đuổi theo nào!`, hasT = t => `Tên này có ${low(t)}.`;

  // ---------- các bạn dấu: hình đúng nét dấu, có mắt và chân, mỗi bạn cử động đúng như giọng của mình
  function creature(t, s = 1) {
    const col = T[t] && T[t].col, line = { 1: [[-.6, 1.65], [.6, .8]], 2: [[-.6, .8], [.6, 1.65]] }[t];
    let pts = line ? Array.from({ length: 8 }, (_, i) => line[0].map((a, k) => a + (line[1][k] - a) * i / 7)) : t === 3 ? [[-.46, 1.72], [-.36, 1.98], [-.12, 2.14], [.16, 2.12], [.38, 1.94], [.42, 1.66], [.28, 1.42], [.08, 1.22], [0, .98], [0, .74]] : t === 4 ? Array.from({ length: 11 }, (_, i) => [-.95 + i * .19, 1.15 - Math.sin((i / 10) * Math.PI * 2 + Math.PI) * .27 + i * .01]) : [[0, .95]];
    const eye = { 1: [-.36, 1.5], 2: [.36, 1.45], 3: [0, 2.08], 4: [-.45, 1.45], 5: [0, 1.1] }[t], z = t === 5 ? .56 : .24;
    return p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, a => {
      pts.forEach(([x, y]) => a.ball(x, y, 0, t === 5 ? .66 : .29, col, { seg: t === 5 ? 14 : 8, flat: 1 }));
      for (const e of [-1, 1]) { a.ball(eye[0] + e * .19, eye[1], z, .18, '#ffffff', { seg: 8, flat: 1 }); a.ball(eye[0] + e * .18, eye[1], z + .13, .09, K, { seg: 7 }); a.cyl(e * .2, 0, 0, .06, .8, K, { seg: 5 }); a.ball(e * .2, .1, .1, .15, '#ffd23f', { seg: 7, sy: .6, sz: 1.4 }); }
    }, s), (g, n) => {
      const u = n * 2.6; if (t === 2) g.position.y = Math.abs(Math.sin(u)) * .5; else if (t === 1) { const k = (u * .5) % 1; g.position.y = .45 * (1 - k); } else if (t === 3) g.rotation.z = Math.sin(u) * .25; else if (t === 4) g.rotation.z = Math.max(0, Math.sin(u * .7)) * .55; else { const k = Math.abs(Math.sin(u * .8)); g.position.y = k * k * .4; g.scale.y = .88 + k * .12; }
    });
  }
  const glass = p => { p.ring(0, .75, 0, .62, .1, '#e8a13a', { seg: 20 }); p.cyl(0, .75, -.03, .56, .06, '#bfeaff', { seg: 18, rx: Math.PI / 2, flat: 1 }); p.cyl(0, -.55, 0, .11, .7, '#8a5a34', { seg: 8 }); };
  const thing = art => p => p.sign(0, 0, 0, art, { w: 3, h: 3, bg: 'none', board: false });

  const CSS = `.DL{background:#fffdf4;border:7px solid ${K};border-radius:34px;box-shadow:0 10px 0 ${K};padding:6px 30px;display:flex;align-items:center;gap:26px;font-size:112px;font-weight:900;line-height:1.25;color:${K};white-space:nowrap}.DL i{font-style:normal}.DL .pic{width:118px;height:118px;font-size:92px;display:flex;align-items:center;justify-content:center}.DL .pic svg{width:112px;height:112px;overflow:visible}
.DL.s{gap:22px;font-size:84px}.DL.s span{padding:0 12px;border-radius:20px}.DL.s .on{background:#ffe98a}.DL-c{display:flex;flex-direction:column;align-items:center;line-height:1.1}.DL-c small{font-size:40px!important;white-space:nowrap}.DL-c.CT-c.item{font-size:62px}.DL-hi{background:#ffe98a!important}`;
  const css = () => { if (!document.getElementById('dl-css')) { const s = document.createElement('style'); s.id = 'dl-css'; s.textContent = CSS; document.head.appendChild(s); } };
  const pop = e => { if (e) e.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.12)' }, { transform: 'none' }], 420); };
  const card = (w, txt, cls = 'item') => G.el('div', `CT-c DL-c ${cls}`, `<span>${W[w] || WHO[w]}</span>${txt ? `<small>${txt}</small>` : ''}`);
  // đọc tên từng hình, hình nào đang đọc thì sáng lên, đi từ trái sang phải
  const names = async (m, items) => { for (const o of [...items].sort((a, b) => a.dom.getBoundingClientRect().left - b.dom.getBoundingClientRect().left)) { o.dom.classList.add('DL-hi'); try { await m.say(say(o.w)); } finally { o.dom.classList.remove('DL-hi'); } } };

  // ---------- đi trong phố
  const along = (to, car) => { const pts = [{ x: P.x, z: P.z }, ...C.path(P.x, P.z, to.x, to.z, car).slice(1)], seg = pts.slice(1).map((b, i) => Math.hypot(b.x - pts[i].x, b.z - pts[i].z)), sum = seg.reduce((a, b) => a + b, 0); return u => { let d = u * sum; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const k = d / (seg[i] || 1); return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, z: pts[i].z + (pts[i + 1].z - pts[i].z) * k }; } d -= seg[i]; } return pts[pts.length - 1]; }; };
  const chase = async (m, to, t) => {
    const goal = C.place(to), at = along(goal), stops = [at(.36), at(.7), { x: goal.x, z: goal.z - 3 }], cr = m.prop(creature(t, 1.25), P.x + 1.5, 0, P.z - 2); G.sfx('pop');
    await Promise.all([cr.move(stops[0].x, 0, stops[0].z, 1500, 4), m.say(runs(t))]);
    for (let i = 0; i < 2; i++) { await m.go(stops[i], { r: 3.6, icon: '👣' }); G.sfx('pop'); await Promise.all([cr.move(stops[i + 1].x, 0, stops[i + 1].z, 1200, 4), i ? null : m.say(L.hop)]); }
    await m.go(to, { icon: '👣' }); cr.remove();
  };
  const drive = async (m, to, say0, rings) => {
    const b = C.blocks[to], stop = { x: b.x, z: b.z + 20.5 }; await m.ride('buggy', { say: say0 });
    if (rings) { const at = along(stop, true); await m.rings([at(.34), at(.67)], { say: L.ring }); }
    await m.go(stop, { say: rings ? null : undefined }); m.unride(); await m.go(to, { say: L.park });
  };

  // ---------- gắn dấu cho một tiếng: mỗi dấu gọi ra một vật khác
  const magic = async (m, blk, lv) => {
    const j = m.used = one(JOBS[blk].filter(x => x.lv.includes(lv))), f = F[j.f], at = C.place(blk), npc = Object.values(C.npcs).find(n => n.block === blk).id, side = Math.sign(C.who(npc).x - at.x) || 1;
    let tones = [1, 2, 5]; if (lv === 2) { const x = [j.t, ...Object.keys(f.pics).map(Number).filter(t => t && t !== j.t)]; tones = [...x, ...pick(ALL.filter(t => !x.includes(t)), 4)].slice(0, 4).sort(); } if (lv === 3) tones = ALL;
    let on = 0, lab = null, mini = null, pads = {}; const wordOf = t => say(put(j.f, t));
    const draw = done => { const e = lab.el.firstChild, a = f.pics[on], hide = lv === 3 && !done; e.innerHTML = `<div class="pic">${hide ? '🤔' : a ? a[1] : '❓'}</div><div>${f.p[0]}<i style="color:${T[on].col}">${(f.p[1] + T[on].c).normalize('NFC')}</i>${f.p[2]}</div>`; pop(e); };
    const set = async (t, fly, api) => { on = t; draw(); if (mini) { mini.remove(); mini = null; } if (!t || !fly) return; const s = pads[t]; mini = m.prop(creature(t, .8), s.x, .5, s.z, { shadow: false }); mini.move(at.x + 4.6, 4.6, at.z - 8, 500, 2).catch(() => {}); };
    const told = t => [wordOf(t), ...(t && lv < 3 ? (f.pics[t] ? [L.is, say(f.pics[t][0])] : [L.none]) : [])];
    await m.make({
      at: blk, key: `gan-${key(put(j.f, j.t))}`, label: `Gắn dấu: ${put(j.f, j.t)}`, okAt: [10, 3.5], shot: { x: 0, z: -2, y: 4, dist: 22, pitch: .42 },
      build(api) {
        lab = m.label(`<div class="DL"></div>`, { x: at.x, y: 4.7, z: at.z - 8 }, { far: 200, ref: 26, max: 1, min: .5, top: () => 104 }); draw();
        tones.forEach((t, i) => { const gap = tones.length > 4 ? 4 : 5; pads[t] = api.pad((i - (tones.length - 1) / 2) * gap, -2.6, mark(t), async () => { C.freeze(true); try { await set(t, true); await m.say(told(t), npc); } finally { C.freeze(false); } }, { build: creature(t), y: 2.9 }); });
      },
      check: () => on === j.t || { on }, reset: () => { set(0); }, wrong: () => set(tones.find(t => t !== j.t), true),
      solve: async fast => { await set(j.t, true); if (!fast) await m.say([...feel(j.t), L.read, wordOf(j.t)], npc); },
      ask: () => m.say([j.q, lv === 3 ? L.rid : L.make], npc),
      explain: r => m.say([...(r.on ? [nm(r.on), L.read] : [L.no]), wordOf(r.on), ...(f.pics[r.on] ? [L.is, say(f.pics[r.on][0])] : [L.none]), ...(lv === 3 ? [L.think, j.q] : [L.need, wordOf(j.t), L.note, T[j.t].hint])], npc),
      brief: () => m.say([L.need, wordOf(j.t), ...feel(j.t)], npc),
      after: async () => {
        on = j.t; draw(true); G.sfx('star'); const it = m.prop(thing(f.pics[j.t][1]), at.x, 4.5, at.z - 8, { sr: 1.4 }); C.who(npc).anim = 'cheer';
        await Promise.all([it.move(at.x + side * 9.6, 0, at.z - 7.2, 900, 2), m.say([j.ok, ...(lv === 1 ? feel(j.t) : [nm(j.t)])], npc)]); C.who(npc).anim = 'idle'; lab.remove(); if (mini) mini.remove();
      },
    });
    return npc;
  };

  const sorting = (m, at, tones, n, lv) => {
    const words = tones.flatMap(t => pick(of(t), Math.ceil(n / tones.length))); while (words.length > n) words.splice(Math.floor(Math.random() * words.length), 1);
    return m.sort({
      at, key: 'ro-' + tones.map(t => T[t].id).join('-'), label: 'Phân loại: ' + tones.map(low).join(', '),
      bins: tones.map(t => ({ id: t, build: creature(t, 1.3), html: mark(t), cls: 'item', y: 3.6 })), items: words.map(w => ({ w, bin: toneOf(w), dom: card(w, lv === 1 ? w : bare(w)) })),
      ask: () => m.say([L.sort, ...tones.map(nm)]), show: it => m.say(say(it.w)),
      explain: (it, b) => m.say([L.chose, ...feel(b.id), L.listen, say(it.w), T[it.bin].hint]), brief: it => m.say([say(it.w), ...feel(it.bin)]), after: L.sorted,
    });
  };

  // biển nhặt đứng thành hai hàng thưa để không tấm nào che tấm nào
  const spread = at => { const c = C.place(at); return G.shuffle([[-9, -6], [-3, -6], [3, -6], [9, -6], [-7.5, 1.2], [0, 1.2], [7.5, 1.2]]).map(([x, z]) => ({ x: c.x + x, z: c.z + z })); };
  const hunt = (m, lv) => {
    if (lv === 1) {
      const t = one([1, 2]), o = one([3 - t, 5]);
      return m.collect({ key: 'tim-' + T[t].id, label: `Tìm ${low(t)}`, items: [t, t, t, o, o, o].map(x => ({ t: x, ok: x === t, build: creature(x, 1.15) })), ask: () => m.say([L.col, ...feel(t)]), explain: x => m.say([L.met, ...feel(x.t), L.seek, nm(t)]), after: L.all });
    }
    const t = one([1, 2, 3, 5]), rest = pick(ALL.filter(x => x !== t), 4);
    return m.collect({ spots: spread('library'), key: 'tieng-' + T[t].id, label: `Tìm tiếng có ${low(t)}`, items: [...pick(of(t), 3), ...rest.map(x => one(of(x)))].map(w => ({ w, ok: toneOf(w) === t, dom: card(w, w) })), ask: () => m.say([L.colW, ...feel(t)]), found: x => m.say(say(x.w)), explain: x => m.say([say(x.w), ...feel(toneOf(x.w)), L.seek, ...feel(t)]), after: L.all });
  };

  const signs = (m, at) => {
    const bad = pick(Object.keys(BAD), 3), good = pick(GOOD, 3), items = [...bad, ...good].map(w => ({ w, ok: bad.includes(w), dom: card(w, bad.includes(w) ? wrongOf(w) : w) }));
    return m.collect({ at, spots: spread(at), key: 'bien-sai', label: 'Tìm biển viết sai dấu: ' + bad.join(', '), items, ask: async () => { await m.say(L.bad); await names(m, items.filter(o => o.dom.isConnected)); }, found: x => m.say([L.fix, say(x.w), nm(toneOf(x.w))]), explain: x => m.say([L.right, say(x.w), ...feel(toneOf(x.w))]), after: L.fixed });
  };

  const sentence = async (m, at, lv) => {
    const [s, art] = one(SENT[lv]), ws = s.split(' '), c = C.place(at); let k = 0;
    const lab = m.label('<div class="DL s"></div>', { x: c.x, y: 4.9, z: c.z - 7.5 }, { far: 200, ref: 26, max: 1, min: .5, top: () => 104 }), draw = () => { lab.el.firstChild.innerHTML = ws.map((w, i) => `<span class="${i === k ? 'on' : ''}">${i < k ? w : bare(w)}</span>`).join(''); }; draw();
    await m.order({
      at, key: 'cau-' + key(s), label: `Trả dấu cho câu: ${s}`, gap: ws.length > 3 ? 5.2 : 6, shot: { x: c.x, z: c.z - 2, y: 4, dist: 22, pitch: .42 },
      items: ws.map((w, pos) => ({ pos, t: toneOf(w), build: creature(toneOf(w)), html: mark(toneOf(w)), cls: 'item', y: 2.9 })),
      ask: () => m.say([L.sent, say(s), L.sent2, L.cur, say(ws[k])]), explain: (o, p) => m.say([L.pickd, ...feel(o.t), L.cur, say(ws[p]), T[toneOf(ws[p])].hint]), brief: (o, p) => m.say([L.cur, say(ws[p]), ...feel(toneOf(ws[p]))]),
      placed: async (o, p) => { k = p + 1; draw(); pop(lab.el.firstChild); if (k < ws.length) await m.say(say(ws[k])); },
      after: async () => { lab.el.firstChild.insertAdjacentHTML('beforeend', `<b>${art}</b>`); await m.say(say(s)); },
    }); lab.remove();
  };

  const culprit = (m, lv) => {
    const list = { 1: ['mọt', 'mèo', 'cáo'], 2: ['mọt', 'thỏ', 'cáo'], 3: ['mọt', 'mèo', 'cáo', 'thỏ'] }[lv], options = list.map(w => ({ w, ok: w === 'mọt', dom: card(w, lv === 1 ? w : lv === 2 ? bare(w) : '', '') })), clue = { 1: [L.c1, T[5].hint], 2: [L.c2], 3: L.c3 }[lv];
    return m.choose({ key: 'thu-pham-' + lv, label: 'Tìm tên có dấu nặng: ' + list.join(', '), options, ask: async () => { await m.say([...clue, L.cq]); await names(m, options); }, explain: o => m.say([say(o.w), hasT(toneOf(o.w)), T[toneOf(o.w)].hint, lv === 3 ? L.c3x : L.cx]), brief: o => m.say([say(o.w), hasT(toneOf(o.w)), L.cx]), after: L.caught });
  };

  // ---------- mở màn và kết màn trên mái thư viện
  const roof = () => { const b = C.blocks.library; return { x: b.x - 2.5, y: 11, z: b.z - 5.5 }; }, look = m => { const r = roof(); m.shot({ x: r.x, z: r.z, y: 9, yaw: 0, dist: 19, pitch: .22 }); };
  const open = async m => {
    const r = roof(); C.freeze(true); look(m); await m.say(L.hear); await m.nap(500); const cr = ALL.map(t => m.prop(creature(t, 1.2), r.x, r.y - 1, r.z, { shadow: false })); G.sfx('pop');
    await Promise.all([m.say(L.ach), ...cr.map((c, i) => c.move(r.x + (i - 2) * 9, 15, r.z + 9, 1900, 4))]); cr.forEach(c => c.remove()); m.shot(null); await m.say(L.who); m.carry({ build: glass }); C.freeze(false);
  };
  const finale = async m => {
    const r = roof(), b = C.blocks.library, z = b.z + 4; C.freeze(true); m.carry(null); look(m); await Promise.all([m.walk(b.x, b.z + 9.8), m.say(L.m1)]);
    const cr = ALL.map(t => m.prop(creature(t, 1.25), r.x, r.y - 1, r.z)); m.say(L.ach).catch(() => {}); G.sfx('pop'); await Promise.all(cr.map((c, i) => c.move(b.x + [-6, -3, 3, 6, 9][i], i === 2 ? .1 : 0, z + 3, 1500, 4)));
    const board = txt => m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 6.2, 0, 0, .24, 7.2, '#b9824f', { seg: 8 }); p.ball(s * 6.2, 7.3, 0, .45, '#ffd23f', { seg: 9 }); } p.soft(0, 3.7, -.1, 12, 3.2, .3, '#fff4d8', { b: .12 }); p.sign(0, 3.9, .14, txt, { w: 11, h: 2.8, bg: 'none', fg: '#e2403a', board: false }); }, b.x, 0, z, { sr: 2 });
    m.shot({ x: b.x, z: z + 2, y: 3.8, yaw: 0, dist: 19, pitch: .3 }); let bn = board('CAM ƠN'); await m.nap(1000); await m.say(L.cam);
    await cr[2].move(b.x - 3, 6.6, z, 1100, 2); bn.remove(); bn = board('CẢM ƠN'); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); cr[2].move(b.x + 3, 0, z + 3, 900, 2).catch(() => {}); await m.say(L.cam2); C.freeze(false);
  };

  C.mission({
    id: 'daulac', kid: 'bum', area: 'tv', skill: 'tv.dau', title: 'Vụ án dấu bay', icon: '🔍', giver: 'nlibrary', total: [5, 6, 6],
    story: h => [`${h} ơi! Dấu trong sách bay đi hết rồi!`, 'Con làm thám tử, gọi dấu về giúp bà nhé?'], end: 'Sách có đủ dấu rồi. Con là thám tử giỏi nhất phố!',
    steps: async (m, lv) => {
      css(); const [A, B] = one(ROUTE[lv]), hold = () => m.carry({ build: glass }); await open(m);
      if (lv === 1) {
        await hunt(m, 1); await chase(m, A, one([1, 2])); const a = await magic(m, A, 1); await sorting(m, A, [1, 2], 4, 1); hold(); await m.say(L.clueA, a);
        await m.go(B, { say: L.next }); const b = await magic(m, B, 1); await m.say(L.clueB, b); await drive(m, 'library', L.back); await culprit(m, 1);
      } else if (lv === 2) {
        await hunt(m, 2); await drive(m, A, L.car, true); const a = await magic(m, A, 2); await sorting(m, A, one([[1, 2, 5], [1, 3, 5], [2, 3, 5]]), 5, 2); hold(); await m.say(L.clueA, a);
        await m.go(B, { say: L.next }); await sentence(m, B, 2); const b = await magic(m, B, 2); await m.say(L.clueB, b); await m.go('library', { say: L.walkBack }); await culprit(m, 2);
      } else {
        await sorting(m, 'library', [3, 4], 5, 3); hold(); await chase(m, A, 4); const a = await magic(m, A, 3); await signs(m, A); await m.say(L.clueA, a);
        await m.go(B, { say: L.next }); await sentence(m, B, 3); const b = await magic(m, B, 3); await m.say(L.clueB, b); await drive(m, 'library', L.back); await culprit(m, 3);
      }
      await finale(m);
    },
    lines: () => [...Object.values(L).flat(), ...ALL.flatMap(t => [...feel(t), runs(t), hasT(t)]), ...Object.values(JOBS).flat().flatMap(j => [j.q, j.ok]), ...Object.entries(F).flatMap(([k, f]) => [...T.map((_, t) => say(put(k, t))), ...Object.values(f.pics).map(x => say(x[0]))]), ...Object.keys(W).map(say), ...Object.keys(WHO).map(say), ...Object.values(SENT).flat().flatMap(([s]) => [say(s), ...s.split(' ').map(say)])],
  });
})();


// Nhiệm vụ "Bữa trưa của rùa chấm bi": Bum làm bếp trưởng Sở Thú. Thú ngọ nguậy nên phải nhìn nhanh theo nhóm (năm và hai là bảy) rồi phát đúng số thức ăn:
// bắn cá cho cánh cụt, tìm rùa đủ chấm, chia hộp trưa, nhặt bắp cho vịt chạy vụt qua, và… sao chấm trên lưng Rùa Cụ biết nháy mắt thế nhỉ?
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), sum = l => l.reduce((a, b) => a + b, 0);
  Object.assign(G.learn.SKILLS, { 'so.demnhanh': 'Nhìn nhanh biết mấy' });

  // ---------- câu nói. gs: các nhóm nhìn thấy, ví dụ [5, 2]
  const va = gs => gs.map(n => N[n]).join(', ').replace(/, ([^,]*)$/, ' và $1'), la = gs => `${cap(va(gs))} là ${N[sum(gs)]}.`;
  const S = {
    la, vi: gs => `Con biết vì ${va(gs)} là ${N[sum(gs)]}.`, ban: gs => (gs.length > 1 ? `Có ${va(gs)} bạn, là ${N[sum(gs)]} bạn.` : `Có ${N[gs[0]]} bạn.`),
    nap: n => (n ? `Con nạp ${N[n]} con cá.` : 'Con chưa nạp con cá nào.'), no: k => `${cap(N[k])} bạn quàng khăn đỏ đã no rồi.`, bot: (t, k) => `${cap(N[t])} bạn, bớt ${N[k]} bạn no, còn ${N[t - k]}.`,
    tim: n => `Con chạy tới mọi bạn rùa có ${N[n]} chấm nhé.`, rua: gs => (gs.length > 1 ? `Bạn này có ${va(gs)}, là ${N[sum(gs)]} chấm.` : `Bạn này có ${N[gs[0]]} chấm.`), can: n => `Mình tìm bạn có ${N[n]} chấm.`,
    hop: gs => (gs.length > 1 ? `Hộp này có ${va(gs)}, là ${N[sum(gs)]} quả.` : `Hộp này có ${N[gs[0]]} quả.`), trong: k => `Khay mười ô, trống ${N[k]} ô, là ${N[10 - k]} quả.`, nhom: (k, n) => `Nhóm ${KIND[k]} có ${N[n]} bạn.`,
    lay: n => `Con lấy ${N[n]} bắp ngô.`, chon: n => `Con chọn ${N[n]} chiếc bánh.`,
  };
  const KIND = { tho: 'thỏ', khi: 'khỉ', truc: 'gấu trúc' };
  const T = {
    ngo: 'Các bạn thú ngọ nguậy lắm, con phải nhìn thật nhanh.', loa: 'Chưa kịp nhìn thì con chạm cái loa nhé.',
    cut: 'Cánh cụt nhảy lên kìa! Con nhìn nhanh nhé.', ca: 'Mỗi bạn một con cá. Con nạp cho vừa đủ nhé.', ca3: 'Con nạp cá cho các bạn còn lại nhé.',
    nhin: 'Con nhìn từng nhóm chấm, không cần đếm từng chấm.', dau: 'Đúng rồi, bạn được ăn dâu!', nhay: 'Ơ kìa! Cái chấm vừa nháy mắt!',
    chia: 'Con mang hộp tới nhóm có số bạn bằng số quả.', chiaOk: 'Bạn nào cũng có quả ăn rồi!',
    xe: 'Đàn vịt con đang chơi ở Công Viên. Con lên xe nhé.', xe2: 'Mình chở bắp ngô ra cho vịt con.',
    vit: 'Vịt con chạy vụt qua kìa! Con nhìn nhanh nhé.', vit3: 'Có hai đợt vịt chạy qua. Con gộp lại nhé.', bap: 'Mỗi bạn một bắp ngô. Con nhặt cho vừa đủ nhé.',
    truoc: 'Ơ, rùa đi chậm mà tới trước cả xe mình!', hang: 'Bạn ít chấm ăn trước, bạn nhiều chấm ăn sau cùng.', hang3: 'Chấm to chưa chắc đã nhiều chấm đâu nhé!', it: 'Vẫn còn bạn ít chấm hơn.', hangOk: 'Xếp hàng ngay ngắn quá!',
    go: 'Ủa, cái gò kia biết thở! Con lại xem nhé.', cu: 'Khò khò… Cụ là Rùa Cụ đây. Cụ đói quá!', lung: 'Con nhìn nhanh chấm trên lưng cụ nhé.', banh: 'Mỗi chấm một chiếc bánh. Cần mấy chiếc bánh?',
    nhot: 'Khà khà! Sao lưng cụ nhột thế nhỉ?', bo: 'Chào cậu! Tụi mình là bọ rùa, ngủ nhờ thôi mà!', phat: 'Hoá ra chấm là bọ rùa! Con ra phát bánh nhé.', vua: 'Mỗi bạn một bánh, vừa đủ luôn!', dau2: 'Ơ, thế bánh của cụ đâu?',
    to: 'Anh có chiếc bánh khổng lồ đây! Con lại lấy nhé.', moi: 'Con đội bánh ra mời cụ nhé.', ngon: 'Ngoàm! Hết trong một miếng! Ngon quá!',
  };
  const story = h => `${h} ơi, hôm nay con làm bếp trưởng Sở Thú nhé!`, end = 'Cả Sở Thú no nê rồi. Cám ơn bếp trưởng tí hon!';

  // ---------- xếp nhóm như mặt xúc xắc. trả [x, v] theo đơn vị, v: -1 hàng sau, 1 hàng trước
  const SPOT = { 1: [[0, 0]], 2: [[-.8, .8], [.8, -.8]], 3: [[-1, .8], [1, .8], [0, -.8]], 4: [[-1, -.9], [1, -.9], [-1, .9], [1, .9]], 5: [[-1.2, -1], [1.2, -1], [0, 0], [-1.2, 1], [1.2, 1]], 6: [[-1.5, -.9], [0, -.9], [1.5, -.9], [-1.5, .9], [0, .9], [1.5, .9]] };
  const HALF = { 1: 0, 2: .8, 3: 1, 4: 1, 5: 1.2, 6: 1.5 };
  const layout = (gs, gap = 1.5) => { let x = -(sum(gs.map(n => HALF[n] * 2)) + gap * (gs.length - 1)) / 2; return gs.flatMap((n, g) => { const c = x + HALF[n]; x += HALF[n] * 2 + gap; return SPOT[n].map(([a, v]) => [c + a, v, g]); }); };

  // ---------- con vật, đồ ăn
  const eyes = (p, y, z, dx, r = .08) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 7 }); p.ball(s * dx + r * .35, y + r * .4, z + r * .8, r * .36, '#ffffff', { seg: 4 }); } };
  const penguin = (p, red) => {
    const D = '#34457a'; p.ball(0, .85, 0, .62, D, { seg: 10, sy: 1.35 }); p.ball(0, .76, .17, .52, '#ffffff', { seg: 9, sy: 1.28 }); p.ball(0, 1.72, 0, .5, D, { seg: 11 }); p.ball(0, 1.68, .17, .41, '#ffffff', { seg: 9, sy: .82 }); eyes(p, 1.8, .52, .18, .085); p.cone(0, 1.62, .5, .14, .34, '#ff9f43', { seg: 6, rx: PI / 2 });
    for (const s of [-1, 1]) { p.ball(s * .68, 1.15, 0, .17, D, { seg: 6, sy: 2.6, rz: s * 1.1 }); p.ball(s * .25, .1, .24, .24, '#ff9f43', { seg: 6, sy: .4, sz: 1.4 }); p.ball(s * .32, 1.6, .47, .09, '#ff9fb2', { seg: 5, sz: .5 }); }
    if (red) { p.cyl(0, 1.16, 0, .62, .3, '#ff3b3b', { r2: .54, seg: 12 }); p.box(.26, .62, .62, .26, .62, .1, '#ff3b3b', { rx: -.12 }); }
  };
  const FISH = ['#ff8a3d', '#ffc02e'];
  const fish = (p, c = FISH[0]) => { p.ball(0, .4, 0, .44, c, { seg: 9, sy: .66, sz: .5 }); p.cone(-.72, .4, 0, .3, .42, c, { seg: 4, rz: -PI / 2 }); p.ball(.05, .72, 0, .16, c, { seg: 5, sy: .7, sz: .3 }); p.ball(.24, .47, .2, .08, INK, { seg: 6 }); p.ball(0, .36, .2, .12, '#fff3d6', { seg: 5, sz: .4 }); };
  const pool = p => { p.cyl(0, 0, 0, 3.4, .3, '#ffffff', { seg: 22, r2: 3.25 }); p.cyl(0, .02, 0, 3, .32, '#8bdcfa', { seg: 22 }); p.cyl(0, .06, 0, 2.6, .31, '#4fbdf0', { seg: 22 }); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .7) * 3.3, .16, Math.sin(i * .7) * 3.3, .34 + (i % 3) * .1, i % 2 ? '#dff4ff' : '#ffffff', { seg: 6, sy: .7 }); };
  const cannon = p => {
    for (const s of [-1, 1]) { p.cyl(s * .75 + .13, .62, .1, .62, .26, '#ffd23f', { seg: 14, rz: PI / 2 }); p.cyl(s * .75 + (s > 0 ? .17 : .12), .62, .1, .26, .32, '#ff7a6b', { seg: 8, rz: PI / 2 }); }
    p.soft(0, .3, .1, 1.2, .55, 1.2, '#7a5236', { b: .1 }); p.cyl(0, .7, .55, .62, 2.4, '#2fa894', { seg: 14, r2: .78, rx: -.72 }); p.cyl(0, 2.35, -.9, .92, .3, '#ffd23f', { seg: 14, rx: -.72 }); p.cyl(0, 2.5, -1.03, .68, .17, INK, { seg: 14, rx: -.72 }); p.ball(0, .75, .5, .64, '#2fa894', { seg: 11 }); p.ball(0, .8, 1.1, .14, '#ff5d5d', { seg: 6 });
  };
  const frame = p => { p.box(0, 0, 0, 6.6, .16, 2.9, INK); p.box(0, .06, 0, 6.35, .14, 2.65, '#fff6e2', { flat: 1 }); for (let i = 0; i < 10; i++) p.box((i % 5 - 2) * 1.25, .14, i < 5 ? -.63 : .63, 1.1, .1, 1.1, '#bfe9ff', { flat: 1 }); };
  // rùa: mai là một vòm, chấm nằm trên vòm và nghiêng về phía bé
  const A = 1.8, H = 1.3, CY = .62, SHELL = ['#5cc05a', '#3fb59a', '#8fc93f', '#4fae7e'];
  const dotsOf = (gs, size = 1, tilt = .42) => {
    const big = gs[0] === 5 && gs.length === 3, L = big ? [...layout([5, 5], 2.6).map(([x, v]) => [x, v - 1.7]), ...layout([gs[2]]).map(([x, v]) => [x, v + 1.35])] : layout(gs, 2.6), X = Math.max(.01, ...L.map(a => Math.abs(a[0]))), k = big ? .2 : Math.min(.34, .77 / X); if (big) tilt = .5;
    return L.map(([x, v]) => { const u = x * k, w = v * k * 1.05, y = Math.sqrt(1 - u * u - w * w), Y = y * Math.cos(tilt) - w * Math.sin(tilt), Z = y * Math.sin(tilt) + w * Math.cos(tilt); return [A * u, CY + H * Y, A * Z, k * A * .52 * size]; });
  };
  const turtle = (p, gs, o = {}) => {
    const c = o.shell || SHELL[0], skin = o.old ? '#c9d9a0' : '#b5e27f';
    for (const s of [-1, 1]) for (const z of [-1.15, 1.15]) p.ball(s * 1.45, .3, z, .5, skin, { seg: 8, sy: .62 }); p.cone(0, .35, -1.7, .28, .8, skin, { seg: 6, rx: -1.8 });
    p.cyl(0, .4, 0, 1.98, .3, '#ffe08a', { seg: 22, r2: 1.9 }); p.raw(new p.T.SphereGeometry(1, 20, 9, 0, 2 * PI, 0, PI / 2), 0, CY, 0, A, H, A, c);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.ball(s * Math.cos(-.5 + i * .5) * 1.7, .86, Math.sin(-.5 + i * .5) * 1.7, .14, '#fff6d0', { seg: 5 });
    p.ball(0, .72, 1.95, .4, skin, { seg: 8 }); p.ball(0, .9, 2.32, .62, skin, { seg: 12, sy: .92 }); eyes(p, 1.12, 2.82, .25, .1); for (const s of [-1, 1]) p.ball(s * .42, .84, 2.76, .11, '#ff9fb2', { seg: 6, sz: .5 }); p.box(0, .7, 2.89, .3, .05, .05, '#a8434f');
    if (o.old) { for (const s of [-1, 1]) { p.ring(s * .25, 1.12, 2.93, .2, .03, '#7a4a2b', { seg: 12 }); p.ball(s * .24, 1.4, 2.72, .16, '#ffffff', { seg: 6, sy: .45 }); } p.ball(0, .5, 2.78, .3, '#ffffff', { seg: 8, sz: .5 }); p.ball(0, .28, 2.72, .2, '#ffffff', { seg: 7, sz: .5 }); }
    if (o.berry) berry(p, 0, 1.45, 2.3);
    for (const [x, y, z, r] of gs ? dotsOf(gs, o.size) : []) { const a = x / A / A, b = (y - CY) / H / H, c2 = z / A / A, q = r * .62 / Math.hypot(a, b, c2); p.ball(x - a * q, y - b * q, z - c2 * q, r * 1.25, '#fff6e2', { seg: 11 }); p.ball(x, y, z, r, '#f5372f', { seg: 11 }); }
  };
  const berry = (p, x, y, z) => { p.ball(x, y + .42, z, .4, '#ff3f5e', { seg: 9, sy: .75 }); p.cone(x, y + .38, z, .38, .5, '#ff3f5e', { seg: 9, rx: PI }); for (let i = 0; i < 5; i++) p.ball(x + Math.cos(i * 1.257) * .2, y + .72, z + Math.sin(i * 1.257) * .2, .18, '#57bf62', { seg: 5, sy: .35 }); };
  // bọ rùa nhỏ: vẽ quanh gốc, bán kính thân r
  const bug = (p, r = 1, wings) => {
    p.ball(0, 0, 0, r, '#f5372f', { seg: 11, sy: .82 }); p.ball(0, .02 * r, .82 * r, .56 * r, INK, { seg: 9 }); p.box(0, -.1 * r, -.1 * r, .07 * r, .95 * r, 1.7 * r, INK);
    for (const s of [-1, 1]) { for (const [z, x, k] of [[.25, .48, .2], [-.4, .5, .24]]) p.ball(s * x * r, .6 * r, z * r, k * r, INK, { seg: 7, sy: .6 }); p.ball(s * .24 * r, .26 * r, 1.22 * r, .22 * r, '#ffffff', { seg: 8 }); p.ball(s * .24 * r, .28 * r, 1.4 * r, .11 * r, INK, { seg: 6 }); p.cyl(s * .2 * r, .45 * r, .95 * r, .04 * r, .55 * r, INK, { seg: 4, rz: -s * .4 }); p.ball(s * .42 * r, 1.02 * r, .95 * r, .1 * r, '#ffd23f', { seg: 5 }); if (wings) p.ball(s * .95 * r, .7 * r, -.35 * r, .85 * r, '#e8f6ff', { seg: 9, sy: .12, sz: .5, rz: s * .55 }); }
  };
  // ba loại bạn nhỏ trong nhóm nhận hộp trưa, cao chừng 1,1
  const FUR = { tho: ['#ffffff', '#ffd3e0'], khi: ['#a0673c', '#f3cda2'], truc: ['#ffffff', '#ffffff'] };
  const small = (p, k) => {
    const [c, d] = FUR[k]; p.ball(0, .3, 0, .36, k === 'truc' ? INK : c, { seg: 8, sy: .95 }); p.ball(0, .28, .14, .27, d, { seg: 7 }); p.ball(0, .8, .04, .42, c, { seg: 11, sy: .92 });
    if (k === 'khi') { p.ball(0, .74, .2, .32, d, { seg: 8, sy: .85 }); } if (k === 'truc') for (const s of [-1, 1]) p.ball(s * .17, .84, .36, .13, INK, { seg: 7, sz: .5 });
    eyes(p, .86, k === 'truc' ? .44 : .45, .16, k === 'truc' ? .05 : .065); p.ball(0, .73, .5, .06, k === 'tho' ? '#ff7aa2' : INK, { seg: 5 });
    for (const s of [-1, 1]) { if (k === 'tho') { p.ball(s * .17, 1.42, 0, .11, c, { seg: 7, sy: 2.9, rz: -s * .14 }); p.ball(s * .17, 1.42, .07, .06, '#ffb3c4', { seg: 5, sy: 3.2, rz: -s * .14 }); } else p.ball(s * (k === 'khi' ? .45 : .3), k === 'khi' ? .84 : 1.14, 0, .15, k === 'truc' ? INK : d, { seg: 7, sz: .6 }); }
  };
  const duckling = p => { p.ball(0, .42, 0, .42, '#ffd92e', { seg: 9, sy: .85, sx: 1 }); p.ball(-.38, .52, 0, .2, '#ffd92e', { seg: 6 }); p.ball(.22, 1, 0, .36, '#ffe14d', { seg: 10 }); p.ball(.6, .94, 0, .15, '#ff8a2b', { seg: 7, sy: .5 }); for (const s of [-1, 1]) { p.ball(.4, 1.1, s * .25, .07, INK, { seg: 6 }); p.ball(-.06, .46, s * .38, .22, '#ffc02e', { seg: 6, sz: .4 }); p.ball(.05, .06, s * .16, .14, '#ff8a2b', { seg: 5, sy: .4 }); } };
  const corn = p => { p.ball(0, .95, 0, .4, '#ffd52e', { seg: 10, sy: 1.95 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) p.ball(Math.sin((j - 1) * .7) * .36, .75 + i * .22, Math.cos((j - 1) * .7) * .38 * (1 - Math.max(0, i - 2) * .13), .1, '#ffe98a', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .32, .5, .05, .26, '#57b84a', { seg: 7, sy: 2.2, rz: -s * .35, sz: .7 }); };
  const cake = (p, s = 1) => { p.cyl(0, 0, 0, .34 * s, .42 * s, '#7ec8ff', { r2: .46 * s, seg: 10 }); p.ball(0, .52 * s, 0, .48 * s, '#fff3e0', { seg: 10, sy: .62 }); p.ball(0, .78 * s, 0, .3 * s, '#ffb3c9', { seg: 9, sy: .7 }); p.ball(0, 1.02 * s, 0, .13 * s, '#f5372f', { seg: 7 }); };
  const bigCake = p => { p.cyl(0, 0, 0, 1.5, .2, '#ffffff', { seg: 20 }); p.cyl(0, .2, 0, 1.3, .8, '#ffcf8a', { seg: 20 }); p.cyl(0, .85, 0, 1.36, .24, '#fff3e0', { seg: 20 }); p.cyl(0, 1.08, 0, .85, .65, '#ffb3c9', { seg: 18 }); p.cyl(0, 1.62, 0, .9, .18, '#ffffff', { seg: 18 }); for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * 1.14, 1.16, Math.sin(i * PI / 4) * 1.14, .16, '#f5372f', { seg: 6 }); p.at(0, 1.72, 0, 0, q => berry(q, 0, 0, 0)); };
  const lunch = p => { p.soft(0, 0, 0, 1.9, .9, 1.3, '#ff9f43', { b: .18 }); p.box(0, .56, 0, 1.94, .1, 1.34, '#fff6e2'); p.ring(0, .92, 0, .36, .08, '#7a5236', { seg: 10 }); p.ball(0, .5, .68, .14, '#ffd23f', { seg: 6 }); };
  const bush = p => { for (const [x, y, z, r, c] of [[0, .9, 0, 1.7, '#4fae55'], [-1.6, .6, .3, 1.2, '#6cc95a'], [1.6, .6, .3, 1.2, '#6cc95a'], [.4, 1.9, -.2, 1.1, '#6cc95a']]) p.ball(x, y, z, r, c, { seg: 11, sy: .85 }); for (let i = 0; i < 7; i++) p.ball(-1.9 + i * .64, .75 + (i % 3) * .5, 1.35 - Math.abs(i - 3) * .1, .19, ['#ffffff', '#ff9ec4', '#ffd23f'][i % 3], { seg: 6 }); };
  // chăn dã ngoại phủ lên mai Rùa Cụ
  const quilt = p => { const g = new p.T.SphereGeometry(1, 20, 8, 0, 2 * PI, 0, PI / 2); p.raw(g, 0, CY - .1, 0, A * 1.24, H * 1.38, A * 1.24, '#ff9ec4'); p.cyl(0, CY - .22, 0, A * 1.28, .22, '#fff6e2', { seg: 20 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, k = .25 + (i % 4) * .2, u = Math.cos(a) * k, w = Math.sin(a) * k, y = Math.sqrt(1 - u * u - w * w); p.ball(u * A * 1.24, CY - .1 + y * H * 1.38, w * A * 1.24, .2, ['#ffffff', '#ffd23f', '#8fd9ff'][i % 3], { seg: 7, sy: .5 }); } };

  // ---------- hình trên nhãn
  const st = (w = 5) => `stroke="${INK}" stroke-width="${w}"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const apple = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff4d4d" ${st(4)}/><path d="M${x} ${y - r}q3 -8 10 -7" fill="none" stroke="#3f9a4c" stroke-width="5" stroke-linecap="round"/>`;
  const boxPic = (gs, mode) => {                                         // 'xx': như xúc xắc; 'hang': năm quả một hàng; 'khay': khay mười ô
    const n = sum(gs); if (mode === 'xx') { const L = layout(gs, 2.6), k = Math.min(30, 84 / Math.max(1, ...L.map(a => Math.abs(a[0])))); return svg(230, 130, 200, `<rect x="4" y="4" width="222" height="122" rx="22" fill="#ffe2a8" ${st()}/>` + L.map(([x, v]) => apple(115 + x * k, 68 + v * 31, 15)).join('')); }
    return svg(230, 116, 220, `<rect x="4" y="4" width="222" height="108" rx="16" fill="#ffe2a8" ${st()}/>` + range(0, 9).map(i => { const x = 31 + (i % 5) * 42, y = i < 5 ? 34 : 82; return (mode === 'khay' ? `<rect x="${x - 19}" y="${y - 21}" width="38" height="42" rx="7" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>` : '') + (i < n ? apple(x, y + 2) : ''); }).join(''));
  };
  const cakes = (n, big) => { const f = i => `<circle cx="${28 + (i % 5) * 36}" cy="${28 + Math.floor(i / 5) * 32}" r="12" fill="#ffb3c9" ${st(4)}/>`; return big ? svg(200, 122, 176, range(0, 1).map(k => `<rect x="${8}" y="${10 + k * 32}" width="184" height="34" rx="9" fill="#fff0c4" stroke="${INK}" stroke-width="3"/>`).join('') + range(0, n - 1).map(f).join('')) : `${n}<div style="margin-top:4px">${svg(26 * n, 28, 24 * n, range(0, n - 1).map(i => `<circle cx="${13 + i * 26}" cy="14" r="9" fill="#ffb3c9" ${st(3)}/>`).join(''))}</div>`; };

  // ---------- kho câu
  const POOL = {
    cut: { 1: [[2, 1], [2, 2], [3, 1], [3, 2]], 2: [[5, 1], [5, 2], [5, 3], [4, 3], [3, 3], [4, 2]], 3: [[5, 3], [5, 4], [4, 4], [4, 3]] },
    rua: { 1: { 4: [[4], [3, 1], [2, 2]], 5: [[5], [3, 2], [4, 1]] }, 2: { 6: [[5, 1], [4, 2], [3, 3]], 7: [[5, 2], [4, 3], [6, 1]] }, 3: { 8: [[5, 3], [4, 4], [6, 2]], 9: [[5, 4], [6, 3], [4, 5]] } },
    xau: { 1: { 4: [[3], [5], [2]], 5: [[4], [3], [6]] }, 2: { 6: [[5, 2], [4, 1], [4, 4]], 7: [[4, 2], [5, 3], [5]] }, 3: { 8: [[4, 3], [5, 4], [5, 2], [6, 1]], 9: [[4, 4], [5, 3], [5, 5], [6, 2]] } },
    vit: { 1: [[2, 2], [3, 1], [3, 2], [2, 3]], 2: [[5, 1], [5, 2], [3, 4], [5, 3], [3, 3]], 3: [[5, 4], [4, 4], [5, 5], [3, 5], [4, 5]] },
    cu: { 1: [[3, 1], [2, 2], [3, 2], [3, 3], [4, 2]], 2: [[5, 2], [5, 3], [4, 4], [5, 4], [4, 3]], 3: [[5, 5, 1], [5, 5, 2], [5, 5, 3], [5, 5, 4]] },
  };
  const split = t => pick(range(Math.max(1, t - 6), Math.min(6, t - 1)).filter(a => a >= t - a).map(a => [a, t - a]));

  async function steps(m, lv) {
    const L1 = lv === 1, Z = C.blocks.zoo, K = C.blocks.park, lion = C.who('nzoo'); let zx = Z.x, zz = Z.z + 8;
    m.clean(() => { if (lion) { lion.x = lion.home.x; lion.z = lion.home.z; lion.yaw = lion.home.yaw; } });
    // cho xem một thoáng: máy quay lại gần, thú hiện ra, rồi trốn. Lượt xem mới thì huỷ lượt cũ
    const peeker = (near, back, show, hide) => { let id = 0, on = true; const f = async (line, hold = 1100) => { const me = ++id, ok = () => on && me === id; hide(true); m.shot(near); await m.nap(650); if (!ok()) return; await show(); if (line) await m.say(line); await m.nap(hold); if (!ok()) return; await hide(); if (ok()) m.shot(back); }; f.off = () => { on = false; }; return f; };
    const wide = (x, z, pitch = .6) => ({ x, z, y: 2, yaw: 0, dist: 23, pitch });

    await m.go({ x: zx, z: zz + 5 }, { say: [T.ngo, T.loa], icon: '🍽️' });

    // 1. SÚNG BẮN CÁ: cánh cụt nhảy lên khỏi hồ rồi lặn, nạp đúng số cá
    {
      const gs = G.shuffle(pick(POOL.cut[lv])), t = sum(gs), no = lv === 3 ? pick([1, 2]) : 0, n = t - no, red = new Set(G.shuffle(range(0, t - 1)).slice(0, no)), props = [], cx = [-4.9, 4.9], pz = -5;
      const birds = []; let i = 0; gs.forEach((c, g) => SPOT[c].forEach(([x, v]) => { const r = red.has(i++); birds.push({ red: r, y: .3 + (1 - v) * .5, up: m.prop(p => penguin(p, r), zx + cx[g] + x * 1.2, -3, zz + pz + v * 1.15, { shadow: false, s: .95 }) }); }));
      for (const x of cx) props.push(m.prop(pool, zx + x, 0, zz + pz, { shadow: false })); props.push(m.prop(cannon, zx, 0, zz - 3.2, { sr: 1.6 }), m.prop(frame, zx, 0, zz + .3, { shadow: false }));
      const to = (b, y, ms, arc) => b.up.move(b.up.x, y, b.up.z, ms, arc), back = wide(zx, zz);
      const peek = peeker({ x: zx, z: zz - 4.4, y: 1.8, yaw: 0, dist: 14.5, pitch: .5 }, back, () => { G.sfx('pop'); return Promise.all(birds.map((b, k) => to(b, b.y, 380 + (k % 3) * 60, 1.1))); }, q => (q ? birds.forEach(b => { b.up.g.position.y = -3; b.up.y0 = -2.86; }) : Promise.all(birds.map(b => to(b, -3, 420, .6)))));
      let got = 0; const load = []; const at = k => [zx + (k % 5 - 2) * 1.25, .22, zz + .3 + (k < 5 ? -.63 : .63)];
      const set = v => { v = Math.max(0, Math.min(10, v)); while (load.length > v) load.pop().remove(); while (load.length < v) { const k = load.length, [x, y, z] = at(k), f = m.prop(p => fish(p, FISH[k < 5 ? 0 : 1]), x, y + 2.2, z, { shadow: false }); load.push(f); f.move(x, y, z, 260).catch(() => {}); } got = v; };
      await m.make({ key: `cut-${gs.join('-')}${no ? '-bot-' + no : ''}`, label: `Nhìn nhanh ${gs.join(' và ')}${no ? ', bớt ' + no : ''}`,
        build: a => { a.pad(-6.6, .8, '🐟<small>+1</small>', () => set(got + 1), { color: '#ffb98a' }); if (!L1) a.pad(6.6, .8, '🐟<small>+5</small>', () => set(got + 5), { color: '#ffd97a' }); a.pad(-10, 4.6, '↩️', () => set(got - 1), { color: '#ffc4c4' }); },
        check: () => got === n || { got }, reset: () => set(0), wrong: () => set(n + (n > 3 ? -1 : 1)), solve: async fast => { if (fast) return set(n); set(0); while (got < n) { set(got + (n - got >= 5 ? 5 : 1)); G.sfx('pop'); await m.nap(500); } },
        ask: async () => { await peek(T.cut, L1 ? 1500 : 1100); await m.say(no ? [S.no(no), T.ca3] : T.ca); },
        explain: async o => { await m.say(S.nap(o.got)); await peek(S.ban(gs), 900); if (no) await m.say(S.bot(t, no)); },
        after: async () => {
          peek.off(); m.shot({ x: zx, z: zz - 3.6, y: 2, yaw: 0, dist: 17, pitch: .5 }); const eat = birds.filter(b => !b.red);
          await Promise.all(birds.map(b => to(b, b.y, 380, .8))); await Promise.all([m.say(no ? S.bot(t, no) : S.vi(gs)), (async () => { for (const [k, f] of load.slice().entries()) { G.sfx('pop'); const b = eat[k % eat.length]; f.move(zx, 2.6, zz - 4.4, 160, 1).then(() => f.move(b.up.x, b.y + 1.7, b.up.z + .5, 420, 2.4)).then(() => { f.remove(); return to(b, b.y, 380, 1.3); }).catch(() => {}); await m.nap(230); } await m.nap(700); })()]);
        } });
      [...props, ...birds.map(b => b.up), ...load].forEach(x => x.remove());
    }

    // 2. RÙA CHẤM BI: cùng số chấm mà xếp mỗi bạn một kiểu
    {
      const n = +pick(Object.keys(POOL.rua[lv])), good = POOL.rua[lv][n], bad = G.shuffle(POOL.xau[lv][n]).slice(0, L1 ? 2 : lv === 2 ? 3 : 4), fed = []; let k = 0;
      const spots = G.shuffle([[-8.6, -5.4], [-2.9, -5.6], [2.9, -5.6], [8.6, -5.4], [-6.4, .1], [6.4, .1], [0, -1.2]].slice(0, L1 ? 6 : 7)).map(([x, z]) => ({ x: zx + x, z: zz + z }));
      await m.collect({ key: `rua-${n}`, label: `Tìm rùa có ${n} chấm`, spots, shot: { x: zx, z: zz - 1.6, y: 1.4, yaw: 0, dist: 20.5, pitch: .72 },
        items: [...good, ...bad].map((gs, i) => ({ ok: i < good.length, gs, build: p => turtle(p, gs, { shell: SHELL[i % 4] }) })), ask: again => m.say(again ? S.tim(n) : [S.tim(n), T.nhin]), explain: o => [S.rua(o.gs), S.can(n)],
        found: async o => { const { x, z } = m._last, q = m.prop(p => turtle(p, o.gs, { shell: SHELL[good.indexOf(o.gs) % 4], berry: true }), x, 0, z, { sr: 1.9 }); q.gs = o.gs; fed.push(q); k++; await Promise.all([q.move(x, 0, z, 420, 1), m.say(o.gs.length > 1 ? S.la(o.gs) : T.dau)]); } });
      // cái chấm nháy mắt
      const last = fed[fed.length - 1], q = m.prop(p => turtle(p, last.gs, { shell: SHELL[good.indexOf(last.gs) % 4] }), zx, 0, zz - 3, { sr: 1.9 }); q.gs = last.gs; C.freeze(true); fed.forEach(f => f.remove()); m.shot({ x: zx, z: zz - 2.4, y: 1.4, yaw: 0, dist: 8.6, pitch: .55 }); await m.nap(900);
      const [dx, dy, dz, r] = dotsOf(q.gs).sort((a, b) => b[1] - a[1])[0], b = m.prop(p => bug(p, r * 1.12), zx + dx, dy, zz - 3 + dz, { shadow: false }); G.sfx('pop'); const talk = m.say(T.nhay); talk.catch(() => {});
      await b.move(zx + dx, dy + .5, zz - 3 + dz, 500); await m.nap(900); await talk; await b.move(zx + dx, dy - .1, zz - 3 + dz, 400); await m.nap(250); b.remove(); q.remove(); m.shot(null); while (C.player.frozen) C.freeze(false);
    }

    // 3. HỘP TRƯA: nhóm bạn và hộp quả bằng nhau
    {
      const ts = L1 ? pick([[2, 3, 4], [3, 4, 5]]) : lv === 2 ? pick([[5, 6, 7], [6, 7, 8]]) : [7, 8, 9], kinds = G.shuffle(Object.keys(KIND)), mode = L1 ? 'xx' : lv === 2 ? 'hang' : 'khay';
      const grp = ts.map((t, i) => ({ id: 'n' + t, n: t, k: kinds[i], gs: L1 || t <= 5 ? [t] : lv === 2 ? [5, t - 5] : split(t), build: null }));
      grp.forEach(b => { b.build = p => { const L = layout(b.gs, 2.1), k = Math.min(.95, 2.6 / Math.max(1, ...L.map(a => Math.abs(a[0])))); p.soft(0, 0, -3.3, 6.5, .22, 3.6, ['#7cc6f2', '#ff9f8a', '#b79af0'][ts.indexOf(b.n)], { b: .1 }); for (const odd of [0, 1]) p.part(0, 0, 0, q => L.forEach(([x, v], i) => { if (i % 2 !== odd) return; const y = .2 + (1 - v) * .42; q.at(x * k, y, -3.2 + v * .95, 0, w => { if (y > .3) w.cyl(0, .2 - y, 0, .4, y - .2, ['#ff9ec4', '#8fd3ff', '#ffd97a'][i % 3], { seg: 9 }); small(w, b.k); }, 1.22); }), (g, s) => { g.position.x = Math.sin(s * 3 + odd * 2) * .05; g.position.y = .02 + Math.abs(Math.sin(s * 2.2 + odd * 1.5)) * .1; }); }; });
      const items = [...ts, pick(ts)].map(t => { const gs = L1 ? (t === 4 ? pick([[4], [2, 2], [3, 1]]) : t === 5 ? pick([[5], [3, 2]]) : t === 3 ? pick([[3], [2, 1]]) : [2]) : t <= 5 ? [t] : [5, t - 5]; return { bin: 'n' + t, gs, n: t, html: boxPic(gs, mode), build: lunch }; }), left = [];
      await m.sort({ key: 'hop-' + ts.join('-') + (lv === 3 ? '-khay' : ''), label: `Ghép hộp quả với nhóm ${ts.join(', ')} bạn`, gap: 7.3, bins: grp, items, shot: { x: zx, z: zz - 2.8, y: 2, yaw: 0, dist: 18, pitch: .6 }, ask: T.chia,
        // nói về hộp trước, rồi cất hộp đi để bé nhìn rõ cả nhóm bạn, xong đội hộp lại
        explain: async (it, b) => { await m.say(lv === 3 ? S.trong(10 - it.n) : S.hop(it.gs)); m.carry(null); await m.say(S.nhom(b.k, b.n)); await m.nap(500); m.carry(it); }, after: T.chiaOk,
        placed: async it => { const s = m._last, b = m.prop(lunch, C.player.x, 2.4, C.player.z, { s: .8 }); left.push(b); await b.move(s.x + (left.length % 2 ? .9 : -.9), 0, s.z - .9, 500, 1.6); await m.nap(250); void it; } });
      left.forEach(b => b.remove());
    }

    // ---------- lái xe ra Công Viên
    zx = K.x; zz = K.z + 8; while (C.player.frozen) C.freeze(false); await m.ride('truck', { say: T.xe }); m.carry({ build: p => { for (const [x, z, a] of [[-.5, 0, .3], [.5, 0, -.3], [0, .3, 0]]) p.at(x, 0, z, a, corn, .9); } });
    if (lion) { lion.x = K.x + 12.4; lion.z = K.z + 4; lion.yaw = -.8; }
    await m.go({ x: K.x + 12.5, z: K.z + 20.6 }, { say: T.xe2, icon: '🌽', r: 5.5 }); m.carry(null); m.unride();

    // 4. VỊT CHẠY VỤT QUA: nhìn từng nhóm, nhặt đúng số bắp
    {
      const gs = pick(POOL.vit[lv]), n = sum(gs), y0 = zz - 9.2, bushes = [-1, 1].map(s => m.prop(bush, zx + s * 10.2, 0, zz - 7.9, { sr: 2.4 })), off = x => zx + x;
      const flock = gs.map(c => m.prop(p => SPOT[c].forEach(([x, v]) => p.at(x * 1.12, 0, v * 1.3, 0, duckling, 1.12)), off(-11), 0, y0, { shadow: false })); const vis = v => flock.forEach(f => { f.g.visible = v; }); vis(false);
      const run = async (f, a, b, dir) => { f.g.visible = true; f.g.rotation.y = dir > 0 ? 0 : PI; const s = off(a), e = off(b); await m.tween(3300, u => { f.g.position.set(s + (e - s) * u, .14 + Math.abs(Math.sin(u * 40)) * .22, y0); }); };
      const back = { x: zx, z: zz, y: 1.6, yaw: 0, dist: 23, pitch: .66 };
      const near = { x: zx, z: zz - 8.4, y: 1.4, yaw: 0, dist: 16, pitch: .6 }; let id = 0, live = true;
      // hai nhóm chạy nối đuôi, dừng ngó bé một chút ở giữa rồi chạy tiếp. Mức 3: đợt sau chạy ngược về
      const dash = async line => { const say = m.say(line); say.catch(() => {}); G.sfx('pop');
        if (lv < 3) { const mid = [3, -3]; await Promise.all(flock.map((f, i) => run(f, -10.6 - i * 1.5, mid[i], 1))); await say; await m.nap(L1 ? 1300 : 900); await Promise.all(flock.map((f, i) => run(f, mid[i], 10.6, 1))); }
        else for (const [i, f] of flock.entries()) { const s = i ? -1 : 1; await run(f, -10.4 * s, 0, s); if (!i) await say; await m.nap(900); await run(f, 0, 10.4 * s, s); f.g.visible = false; } vis(false); };
      const see = async line => { const me = ++id; vis(false); m.shot(near); await m.nap(500); if (me !== id || !live) return; await dash(line); if (me === id && live) m.shot(back); };
      await m.count({ at: 'park', key: `vit-${gs.join('-')}`, label: `Nhìn nhanh ${gs.join(' và ')}`, n, item: { icon: '🌽', build: p => corn(p) }, ask: async () => { await see(lv === 3 ? T.vit3 : T.vit); await m.say(T.bap); },
        explain: async g => { await m.say(S.lay(g)); await see(S.ban(gs)); },
        after: async () => { live = false; m.shot({ x: zx, z: zz - 7.6, y: 1.4, yaw: 0, dist: 15, pitch: .6 }); const mid = [3, -3]; await Promise.all(flock.map((f, i) => run(f, -10.4, mid[i], 1)));
          const l = gs.flatMap((c, g) => SPOT[c].map(([x, v]) => [off(mid[g] + x * 1.12 + .75), y0 + v * 1.3 + .3])).map(([x, z], i) => { const f = m.prop(p => corn(p), C.player.x, 2.4, C.player.z, { s: .55, shadow: false }); f.move(x, 0, z, 500 + i * 70, 2.5).catch(() => {}); return f; }); await m.nap(700); await m.say(S.vi(gs)); await m.nap(300); l.forEach(f => f.remove()); } });
      [...bushes, ...flock].forEach(x => x.remove());
    }

    // 5. RÙA XẾP HÀNG (mức 2, 3): từ ít chấm tới nhiều chấm
    if (!L1) {
      const l = lv === 2 ? pick([[[3], [5], [4, 2], [5, 3]], [[4], [3, 2], [5, 2], [5, 4]], [[2], [4], [5, 1], [4, 4]], [[3], [4, 1], [5, 2], [6, 3]]]) : pick([[[5, 1], [4, 3], [5, 3], [5, 4]], [[5], [3, 3], [5, 2], [4, 4]], [[4, 3], [6, 2], [5, 4], [5, 5]], [[4, 2], [5, 2], [4, 4], [6, 3]]]);
      const size = lv === 3 ? [1.1, 1, .88, .76] : [1, 1, 1, 1];
      await m.order({ at: 'park', key: 'hang-' + l.map(sum).join('-'), label: `Xếp ít tới nhiều: ${l.map(g => g.join('+')).join(', ')}`, gap: 5.6, items: l.map((gs, i) => ({ pos: i, gs, build: p => p.at(0, 0, -2.7, 0, q => turtle(q, gs, { size: size[i], shell: SHELL[i % 4] }), 1.18) })),
        shot: { x: zx, z: zz - 3.2, y: 1.6, yaw: 0, dist: 19.5, pitch: .62 }, ask: again => m.say(again ? T.hang : [T.truoc, T.hang]), explain: o => [S.rua(o.gs), T.it], after: lv === 3 ? T.hang3 : T.hangOk });
    }

    // 6. RÙA CỤ: chấm trên lưng cụ là mấy chiếc bánh
    const gs = pick(POOL.cu[lv]), n = sum(gs), X = zx, Zc = zz - 9.6, k = 2;
    let cu = m.prop(p => turtle(p, gs, { old: true, shell: '#6fa85a' }), X, 0, Zc, { s: k, sr: 4 }); const chan = m.prop(quilt, X, 0, Zc, { s: k, shadow: false }), breathe = t => { const s = 1 + Math.sin(t * 2.4) * .025; chan.g.scale.set(k, k * s, k); }; C.W.ticks.add(breathe); m.clean(() => C.W.ticks.delete(breathe));
    while (C.player.frozen) C.freeze(false); await m.go({ x: X, z: zz + .5 }, { say: T.go, icon: '❓', r: 2.6 });
    {
      const back = { x: X, z: zz - 1.9, y: 2, yaw: 0, dist: 21.5, pitch: .56 };
      const peek = peeker({ x: X, z: Zc + 2, y: 1.8, yaw: 0, dist: 14.5, pitch: .74 }, back, () => { G.sfx('pop'); return chan.move(X, 6.5, Zc - 3.5, 600); }, q => { if (q) { chan.g.position.set(X, .14, Zc); chan.x = X; chan.y0 = .14; chan.z = Zc; } else return chan.move(X, 0, Zc, 600); });
      const ns = [n, ...G.shuffle(L1 ? [n - 1, n + 1, n + 2] : lv === 2 ? [n - 1, n + 1, n - 2] : [n - 1, n + 1, n - 2, n + 2].filter(x => x > 10 && x < 16)).slice(0, 2)];
      await m.choose({ at: { x: X, z: zz + 4.4 }, key: `cu-${gs.join('-')}`, label: `Nhìn nhanh ${gs.join(' và ')}`, gap: 6.8, shot: back, options: ns.map(v => ({ ok: v === n, v, y: 2.5, html: lv === 2 ? String(v) : cakes(v, lv === 3) })),
        ask: async again => { if (!again) await m.say(T.cu, 'cu'); await peek(T.lung, L1 ? 1700 : 1300); await m.say(T.banh); }, explain: async o => { await m.say(S.chon(o.v)); await peek(S.rua(gs).replace('Bạn này', 'Lưng cụ'), 1000); },
        after: async () => { peek.off(); await chan.move(X, 6.5, Zc - 3.5, 500); await m.say(S.vi(gs)); } });
      chan.move(X - 16, 11, Zc - 10, 1100).then(() => chan.remove()).catch(() => {});
    }

    // ---------- bất ngờ: các chấm là bọ rùa
    C.freeze(true); await m.walk(X - 7.4, zz + .4); C.player.yaw = 2.4; m.shot({ x: X, z: Zc + 2.6, y: 2, yaw: 0, dist: 14, pitch: .5 }); const D = dotsOf(gs), wig = async (ms, f) => { await m.tween(ms, u => { cu.g.rotation.z = Math.sin(u * f) * .05 * (1 - u * .4); }); cu.g.rotation.z = 0; };
    const t1 = m.say(T.nhot, 'cu'); t1.catch(() => {}); await wig(1800, 46); await t1;
    const plain = m.prop(p => turtle(p, null, { old: true, shell: '#6fa85a' }), X, 0, Zc, { s: k, sr: 4 }); cu.remove(); cu = plain;
    const bugs = D.map(([x, y, z, r]) => m.prop(p => bug(p, Math.max(.42, r * k * 1.1), true), X + x * k, y * k, Zc + z * k, { shadow: false })); G.sfx('star'); await Promise.all(bugs.map((b, i) => b.move(b.x * 1 + (b.x - X) * .25, D[i][1] * k + 1, b.z, 600, .6))); await m.say(T.bo, 'bo');
    // hàng bánh: năm chiếc một hàng
    const spot = i => [X + (i % 5 - 2) * 1.9, zz - 1.4 + Math.floor(i / 5) * 1.75 - (n > 10 ? .8 : 0)]; m.shot(null); while (C.player.frozen) C.freeze(false); await m.go({ x: X, z: zz + 5 }, { say: T.phat, icon: '🧁', r: 2.4 });
    C.freeze(true); m.shot({ x: X, z: zz - 2.6, y: 1.6, yaw: 0, dist: 17, pitch: .56 }); const cs = range(0, n - 1).map(i => m.prop(p => cake(p, 1.15), ...(([x, z]) => [x, 0, z])(spot(i)), { sr: .5 })); for (const c of cs) { c.g.visible = false; } for (const c of cs) { c.g.visible = true; G.sfx('pop'); await m.nap(90); }
    await Promise.all(bugs.map((b, i) => { const [x, z] = spot(i); return b.move(x, 1.75, z - .1, 800 + i * 60, 2.2); })); await m.say(T.vua, 'bo'); cs.forEach(c => c.remove()); G.sfx('star'); await Promise.all(bugs.map(b => b.move(b.x, .55, b.z, 450, .8))); await m.say(T.dau2, 'cu');

    // ---------- bánh khổng lồ cho Rùa Cụ
    m.shot(null); while (C.player.frozen) C.freeze(false); const lz = K.z + 6.4, lx = K.x + 9.4, big = m.prop(bigCake, lx, 0, lz, { sr: 1.6 }); await m.go({ x: lx, z: lz }, { say: T.to, icon: '🎂', r: 2.4 }); big.remove(); G.sfx('pop'); m.carry({ build: bigCake });
    await m.go({ x: X + 3, z: zz - 3 }, { say: T.moi, icon: '🐢', r: 2.4 }); C.freeze(true); C.player.yaw = -2.4; m.shot({ x: X, z: zz - 5, y: 2.4, yaw: 0, dist: 17, pitch: .42 }); m.carry(null);
    const bc = m.prop(bigCake, X + 3, 2.4, zz - 3, { shadow: false }); await bc.move(X, 1.2, Zc + 5.6, 700, 2.2); await m.tween(260, u => { bc.g.scale.setScalar(1.001 - u); }); bc.remove(); G.sfx('win');
    // bọ rùa bay vòng quanh, Rùa Cụ lắc lư, phố nở hoa
    const t0 = C.now, fly = t => { const s = Math.min(1, (t - t0) / 1.2); bugs.forEach((b, i) => { const a = i / n * 2 * PI + (t - t0) * 1.1, x = X + Math.cos(a) * 5.2, y = 5 + Math.sin(a * 2) * .7, z = Zc + 1 + Math.sin(a) * 2.6; b.g.position.set(b.x + (x - b.x) * s, b.y0 + (y - b.y0) * s, b.z + (z - b.z) * s); b.g.rotation.y = -a; }); cu.g.rotation.z = Math.sin(t * 5) * .04; }; C.W.ticks.add(fly); m.clean(() => C.W.ticks.delete(fly));
    range(0, 13).forEach(i => { const s = i % 2 ? 1 : -1, f = m.prop(p => { p.cyl(0, 0, 0, .07, 1, '#4aa84e', { seg: 5 }); for (let j = 0; j < 5; j++) p.ball(Math.cos(j * 1.257) * .32, 1.2, Math.sin(j * 1.257) * .32, .26, ['#ff9ec4', '#ffd23f', '#ffffff', '#b48cff'][i % 4], { seg: 6, sy: .6 }); p.ball(0, 1.28, 0, .2, '#ff9f43', { seg: 6 }); }, X + s * (4.8 + (i >> 1) * .85), -1.6, zz - 6 + (i % 3) * 1.3, { shadow: false }); f.move(f.x, 0, f.z, 700 + i * 60).catch(() => {}); });
    m.play('cheer', 1600).catch(() => {}); if (lion) lion.anim = 'cheer'; await m.say(T.ngon, 'cu'); await m.nap(900);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], all = new Map(), add = gs => { all.set(gs.join(), gs); all.set(gs.slice().reverse().join(), gs.slice().reverse()); };
    for (const lv of [1, 2, 3]) { for (const k of ['cut', 'vit', 'cu']) POOL[k][lv].forEach(add); for (const k of ['rua', 'xau']) Object.values(POOL[k][lv]).flat().forEach(add); }
    for (const a of range(1, 6)) { add([a]); for (const b of range(1, 6)) if (a + b <= 10) add([a, b]); }
    for (const gs of all.values()) o.push(S.ban(gs), S.rua(gs), S.rua(gs).replace('Bạn này', 'Lưng cụ'), S.hop(gs), ...(gs.length > 1 ? [S.la(gs), S.vi(gs)] : []));
    for (const n of range(0, 10)) o.push(S.nap(n)); for (const n of range(1, 15)) o.push(S.lay(n), S.chon(n)); for (const n of range(4, 9)) o.push(S.tim(n), S.can(n));
    for (const k of [1, 2]) { o.push(S.no(k)); for (const t of range(7, 9)) o.push(S.bot(t, k)); } for (const k of range(1, 5)) o.push(S.trong(k)); for (const k in KIND) for (const n of range(2, 9)) o.push(S.nhom(k, n));
    return [...new Set(o)];
  };

  C.mission({ id: 'demnhanh2', kid: 'bum', area: 'so', skill: 'so.demnhanh', title: 'Bữa trưa của rùa chấm bi', icon: '🐢', giver: 'nzoo', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ của Bum: ĐẠO DIỄN PHIM. Kịch bản viết bằng tiếng Anh, bé đọc rồi dựng cảnh đúng như câu, hô diễn, cuối cùng chiếu phim.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, INK = '#2b2140', N = G.NUM, NE = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  const one = l => l[Math.floor(Math.random() * l.length)], pick = (l, n) => G.shuffle([...l]).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1);

  // ---------- diễn viên
  const ACT = { cat: ['🐱', 'bạn mèo'], dog: ['🐶', 'bạn chó'], pig: ['🐷', 'bạn heo'], hen: ['🐔', 'bạn gà mái'], fox: ['🦊', 'bạn cáo'], duck: ['🦆', 'bạn vịt'] }, CAST = Object.keys(ACT);
  const animal = k => p => p.at(0, 0, 0, 0, q => {
    const c = { cat: '#ffb03d', dog: '#b98252', pig: '#ff9fb8', hen: '#ffffff', fox: '#f2672a', duck: '#ffd93b' }[k], lite = { cat: '#fff0d0', dog: '#f7e3c8', pig: '#ffc9d6', hen: '#fff6e8', fox: '#ffffff', duck: '#fff0a0' }[k], bird = k === 'hen' || k === 'duck';
    q.ball(0, .8, 0, .66, c, { sy: .98, seg: 12 }); q.ball(0, .75, .3, .46, lite, { sy: 1, sz: .85, seg: 10 }); q.ball(0, 1.75, .08, .64, c, { sy: .94, seg: 14 });
    for (const s of [-1, 1]) {
      q.soft(s * .3, 0, .18, .36, .26, .56, bird ? '#ff9f43' : k === 'fox' ? '#4a2f2a' : c, { b: .1 }); q.ball(s * .68, .95, .12, .2, bird ? (k === 'hen' ? '#ece4dc' : '#ffc21f') : c, { sy: 1.7, sz: bird ? 1.6 : 1, rz: s * .35, seg: 7 });
      q.ball(s * .24, 1.86, .6, .12, INK, { seg: 8 }); q.ball(s * .24 + .04, 1.91, .7, .042, '#ffffff', { seg: 5 }); q.ball(s * .42, 1.62, .52, .11, '#ff8fa8', { sz: .4, seg: 6 });
      if (k === 'cat' || k === 'fox') { q.cone(s * .38, 2.1, 0, .27, k === 'fox' ? .66 : .5, c, { rz: -s * .2, seg: 4 }); q.cone(s * .37, 2.14, .08, .15, k === 'fox' ? .42 : .3, k === 'fox' ? INK : '#ff9fb8', { rz: -s * .2, seg: 4 }); }
      if (k === 'dog') q.ball(s * .64, 1.72, .02, .22, '#6f4527', { sy: 2.1, sz: .8, rz: s * .22, seg: 8 });
      if (k === 'pig') q.cone(s * .4, 2.12, .1, .22, .34, '#ff7f9f', { rz: -s * .45, rx: .3, seg: 4 });
      if (k === 'cat') for (const j of [0, 1]) q.box(s * .5, 1.58 - j * .1, .58, .42, .03, .03, INK, { rz: s * (j ? -.15 : .1) });
    }
    if (k === 'hen') { q.cone(0, 1.62, .66, .15, .34, '#ff9f43', { rx: PI / 2, seg: 5 }); for (const [y, z, r] of [[2.32, .3, .17], [2.42, .08, .2], [2.32, -.14, .17]]) q.ball(0, y, z, r, '#f03a3a', { sz: .8, seg: 7 }); q.ball(0, 1.42, .66, .12, '#f03a3a', { sy: 1.4, seg: 6 }); q.cone(0, .85, -.45, .42, .8, '#ece4dc', { rx: -.9, seg: 6 }); }
    else if (k === 'duck') { q.ball(0, 1.62, .72, .32, '#ff8a1f', { sy: .34, sz: 1, seg: 9 }); q.cone(.05, 2.25, 0, .1, .34, '#ffc21f', { rz: -.4, seg: 5 }); q.cone(0, .85, -.5, .26, .5, '#ffc21f', { rx: -.9, seg: 5 }); }
    else if (k === 'pig') { q.cyl(0, 1.64, .6, .24, .2, '#ff7f9f', { rx: PI / 2, seg: 10 }); for (const s of [-1, 1]) q.ball(s * .09, 1.64, .81, .05, '#a8435f', { seg: 5 }); q.ring(0, .85, -.7, .15, .05, '#ff7f9f', { ry: PI / 2, seg: 8 }); }
    else { q.ball(0, 1.6, .58, k === 'fox' ? .27 : .25, lite, { sy: .72, sz: k === 'fox' ? 1.4 : 1, seg: 9 }); q.ball(0, 1.7, k === 'fox' ? .94 : .82, .09, k === 'cat' ? '#ff7f9f' : INK, { seg: 6 }); q.ball(-.5, .7, -.6, k === 'fox' ? .3 : .15, c, { sy: k === 'fox' ? 1.7 : 3, rz: .7, seg: 7 }); if (k === 'fox') q.ball(-.86, 1.1, -.6, .2, '#ffffff', { seg: 6 }); }
  }, .84);

  // ---------- phông cảnh: mỗi cái có chỗ on, in, under. SPOT: [y, z]
  const LEG = 2.2, SETS = {
    box: { vn: 'cái hộp', icon: '📦', spot: { on: [4.95, 0], in: [LEG + .26, .1], under: [.02, .1] }, draw(p) {
      const A = '#d99a55', B = '#b87638'; for (const s of [-1, 1]) for (const t of [-1, 1]) p.box(s * 1.65, 0, t * 1.15, .3, LEG, .3, '#7a5236'); p.box(0, LEG, 0, 3.8, .24, 2.7, B); p.box(0, LEG, -1.25, 3.8, 2.7, .2, '#8a5628'); for (const s of [-1, 1]) p.box(s * 1.8, LEG, 0, .24, 2.7, 2.7, A); p.box(0, 4.66, 0, 3.9, .26, 2.8, A, { top: '#efb877' });
      for (const s of [-1, 1]) p.box(s * 1.8, LEG + .1, 1.36, .3, 2.6, .08, '#f3c58c'); p.box(0, 4.68, 1.4, 3.9, .22, .08, '#f3c58c'); } },
    hut: { vn: 'cái chòi', icon: '🏠', spot: { on: [5.42, 0], in: [LEG + .26, .1], under: [.02, .1] }, draw(p) {
      for (const s of [-1, 1]) for (const t of [-1, 1]) p.cyl(s * 1.6, 0, t * 1.1, .17, LEG, '#8a5a34', { seg: 7 }); p.box(0, LEG, 0, 4.2, .24, 3, '#b58350'); p.box(0, LEG, -1.2, 3.6, 2.6, .2, '#6c8f3d'); for (const s of [-1, 1]) { p.box(s * 1.75, LEG, 0, .22, 2.6, 2.5, '#9cc659'); p.cyl(s * 1.75, LEG, 1.3, .14, 2.6, '#7a9c43', { seg: 6 }); }
      p.cyl(0, 4.72, 0, 2.7, .73, '#e8b84a', { seg: 4, r2: 1.55, ry: PI / 4, top: '#ffe08a' }); for (let i = 0; i < 7; i++) p.box(-1.65 + i * .55, 4.62, 1.9, .28, .3, .1, i % 2 ? '#d9a437' : '#f3cd6a', { rz: (i % 3 - 1) * .12 }); } },
    van: { vn: 'cái xe', icon: '🚐', spot: { on: [4.02, 0], in: [1.2, .2] }, draw(p) {
      const R = '#ef4b4b'; p.box(0, .6, 0, 5.6, .55, 2.8, R); p.box(0, 1.1, -1.25, 5.6, 2.6, .25, '#b93232'); for (const x of [-2.65, -1.2, 1.2]) p.box(x, 1.1, 0, .3, 2.6, 2.8, R); p.box(0, 3.65, 0, 5.8, .3, 3, '#ffffff'); p.soft(3.15, .6, 0, 1.5, 1.4, 2.8, R, { b: .25 }); p.box(1.95, 1.75, 1.32, 1.25, 1.35, .1, '#a9e6ff'); p.box(2.1, .8, 1.35, 1.5, .9, .12, R); p.box(-1.95, 1.1, 1.32, 1.2, 2.5, .1, R); p.ball(3.85, 1.3, .8, .24, '#fff3a0', { seg: 7 });
      for (const x of [-1.9, 2.3]) for (const z of [-1.3, 1.3]) { p.cyl(x, .62, z - .15, .62, .34, INK, { rx: PI / 2, seg: 12 }); p.cyl(x, .62, z + .02, .3, .36, '#ffffff', { rx: PI / 2, seg: 9 }); } } },
  };
  const WHERE = { on: ['ở trên', 'Nghĩa là ở phía trên.'], in: ['ở trong', 'Nghĩa là ở bên trong.'], under: ['ở dưới', 'Nghĩa là ở phía dưới.'] };
  const DOT = { on: 18, in: 58, under: 104 }, picto = pl => `<svg viewBox="0 0 120 124" style="width:66px;height:66px"><path d="M24 86v34M96 86v34" stroke="#7a5236" stroke-width="9"/><rect x="16" y="32" width="88" height="54" rx="6" fill="#ffe2b0" stroke="#7a5236" stroke-width="8"/><circle cx="60" cy="${DOT[pl]}" r="17" fill="#ff3d6e" stroke="#2b2140" stroke-width="5"/></svg>`;
  const pvan = pl => `<svg viewBox="0 0 120 124" style="width:66px;height:66px"><path d="M8 40h84l20 26v32H8z" fill="#ffb0b0" stroke="#b93232" stroke-width="8"/><circle cx="32" cy="102" r="13" fill="#2b2140"/><circle cx="88" cy="102" r="13" fill="#2b2140"/><circle cx="50" cy="${pl === 'on' ? 18 : 68}" r="17" fill="#ff3d6e" stroke="#2b2140" stroke-width="5"/></svg>`;

  // ---------- đạo cụ
  const RED = '#ef3b3b', BLUE = '#2f7df0', THING = {
    hat: ['🎩', 'cái mũ', (p, c = '#7a55d8') => { p.cyl(0, .1, 0, 1, .12, c, { seg: 16 }); p.cyl(0, .15, 0, .58, .95, c, { r2: .66, seg: 14 }); p.cyl(0, .22, 0, .63, .24, '#ffd23f', { seg: 14 }); }],
    cup: ['🥤', 'cái cốc', (p, c = '#23b5a5') => { p.cyl(0, .05, 0, .5, 1.1, c, { r2: .66, seg: 14 }); p.cyl(0, 1.1, 0, .56, .07, '#fff3df', { seg: 14, flat: 1 }); p.ring(.72, .62, 0, .3, .09, c, { seg: 12 }); }],
    bag: ['🎒', 'cái túi', (p, c = '#ff8a3d') => { p.soft(0, .05, 0, 1.4, 1.15, .7, c, { b: .2 }); p.ring(0, 1.2, 0, .36, .08, INK, { seg: 14 }); p.soft(0, .2, .36, .9, .5, .16, '#fff0d0', { b: .07 }); p.ball(0, .72, .42, .1, '#ffd23f', { seg: 6 }); }],
    bell: ['🔔', 'cái chuông', (p, c = '#ffc21f') => { p.cyl(0, .2, 0, .78, .3, c, { r2: .56, seg: 14 }); p.cyl(0, .48, 0, .56, .62, c, { r2: .36, seg: 14, top: '#fff0a0' }); p.ball(0, 1.1, 0, .37, c, { sy: .7, seg: 10 }); p.ring(0, 1.45, 0, .16, .06, '#b87638', { seg: 10 }); p.ball(0, .18, 0, .2, '#b87638', { seg: 8 }); }],
    pen: ['🖊️', 'cái bút', (p, c = '#2f7df0') => { p.cyl(-.55, .2, 0, .19, 1.35, c, { rz: -.75, seg: 9 }); p.cone(-.52, .23, 0, .19, .4, '#fff0d0', { rz: -.75 + PI, seg: 9 }); p.cyl(.36, 1.18, 0, .21, .34, INK, { rz: -.75, seg: 9 }); }],
    egg: ['🥚', 'quả trứng', (p, c = '#fff3df') => { p.ball(0, .72, 0, .54, c, { sy: 1.3, seg: 14 }); for (const [x, y, z] of [[.2, .95, .42], [-.25, .7, .45], [.12, .45, .44]]) p.ball(x, y, z, .09, '#e0a46a', { sz: .5, seg: 5 }); }],
    flag: ['🚩', 'lá cờ', (p, c = '#ff5d8f') => { p.cyl(-.5, 0, 0, .08, 1.9, '#8a5a34', { seg: 7 }); p.box(.12, 1.05, 0, 1.2, .8, .08, c); p.ball(-.5, 1.95, 0, .13, '#ffd23f', { seg: 7 }); }],
    drum: ['🥁', 'cái trống', (p, c = '#ff6b6b') => { p.cyl(0, .05, 0, .72, .85, c, { seg: 14 }); for (const y of [.05, .82]) p.cyl(0, y, 0, .77, .12, '#ffd23f', { seg: 14 }); p.cyl(0, .92, 0, .68, .05, '#fffaf0', { seg: 14, flat: 1 }); for (const s of [-1, 1]) p.cyl(s * .3, .98, 0, .05, .75, '#8a5a34', { rz: s * .9, seg: 5 }); }],
  }, THINGS = Object.keys(THING), HUED = ['hat', 'cup', 'bag', 'flag'], SIZED = ['bell', 'egg', 'drum'];
  const ADJ = { red: 'Chữ đó là màu đỏ.', blue: 'Chữ đó là màu xanh dương.', big: 'Chữ đó nghĩa là to.', small: 'Chữ đó nghĩa là nhỏ.' }, ADJV = { red: 'màu đỏ', blue: 'màu xanh dương', big: 'loại to', small: 'loại nhỏ' };
  const thing = (k, adj) => p => p.at(0, 0, 0, 0, q => THING[k][2](q, adj === 'red' ? RED : adj === 'blue' ? BLUE : undefined), adj === 'big' ? 1.75 : adj === 'small' ? .7 : 1.15);
  const fish = p => { p.ball(0, .75, 0, .55, '#ff8a3d', { sy: .72, sz: .5, seg: 9 }); p.ball(.05, .75, 0, .2, '#ffffff', { sy: 1.85, sz: 1.4, seg: 6 }); p.cone(-.95, .75, 0, .4, .55, '#ffd23f', { rz: -PI / 2, seg: 4 }); p.cone(0, 1.05, 0, .24, .36, '#ffd23f', { seg: 4 }); for (const s of [-1, 1]) { p.ball(.34, .86, s * .19, .12, '#ffffff', { seg: 6 }); p.ball(.37, .86, s * .27, .065, INK, { seg: 5 }); } };
  const net = p => { p.ring(0, 2.6, 0, 1.9, .14, '#ff6b6b', { rx: PI / 2, seg: 22 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cyl(Math.cos(a) * 1.5, .25, Math.sin(a) * 1.5, .035, 2.4, '#ffffff', { seg: 4, rz: -Math.cos(a) * .17, rx: Math.sin(a) * .17 }); } for (const [y, r] of [[.3, 1.5], [1.05, 1.63], [1.8, 1.77]]) p.ring(0, y, 0, r, .035, '#ffffff', { rx: PI / 2, seg: 18 }); p.disc(0, 0, 1.6, '#7bdcf5', .1, { seg: 18 }); };
  const trunk = open => p => { p.box(0, 0, 0, 4, 1.7, 2.2, '#a4602c'); p.box(0, 1.55, 0, 4.2, .25, 2.4, '#ffd23f'); for (const s of [-1, 1]) p.box(s * 1.4, 0, 0, .3, 1.75, 2.36, '#ffd23f'); p.box(0, .9, 1.12, .6, .6, .1, '#ffd23f'); if (open) p.box(0, 1.7, -1.15, 4.1, 1.8, .3, '#b8703a', { rx: -.25 }); else p.soft(0, 1.75, 0, 4.1, .8, 2.3, '#b8703a', { b: .3 }); };
  const camera3 = p => { for (const a of [0, 2.1, 4.2]) p.cyl(Math.cos(a) * .7, 0, Math.sin(a) * .7, .08, 1.9, '#5b6478', { seg: 5, rz: Math.cos(a) * .36, rx: -Math.sin(a) * .36 }); p.soft(0, 1.8, 0, 1, 1, 1.5, '#38415c', { b: .15 }); p.cyl(0, 2.3, .7, .3, .6, '#23b5a5', { rx: PI / 2, r2: .42, seg: 10 }); for (const s of [-.45, .5]) { p.cyl(-.15, 3.2, s, .5, .3, '#ffd23f', { rz: -PI / 2, seg: 12 }); p.cyl(-.17, 3.2, s, .18, .34, INK, { rz: -PI / 2, seg: 8 }); } };
  const chair = p => { for (const s of [-1, 1]) { p.box(s * .75, 0, 0, .14, 1.9, .14, '#8a5a34'); p.box(s * .75, 0, -.7, .14, 2.7, .14, '#8a5a34'); p.box(s * .75, 1.75, -.35, .2, .14, 1, '#8a5a34'); } p.box(0, 1.05, -.3, 1.5, .14, .9, RED); p.box(0, 1.95, -.7, 1.6, .7, .12, RED); p.sign(0, 2.02, -.62, '⭐', { w: 1.1, h: .6, bg: RED, board: false }); };
  const boards = p => { p.box(0, 0, 0, 17, 1.6, 4.4, '#c9603f', { top: '#e8855f' }); p.box(0, 1.6, 0, 17.4, .2, 4.8, '#ffe2b0'); for (let i = 0; i < 9; i++) p.ball(-8 + i * 2, 1.2, 2.3, .2, i % 2 ? '#ffd23f' : '#fff3b0', { seg: 6 }); };
  const trophy = p => { p.cyl(0, 0, 0, .5, .3, '#8a5a34', { seg: 12 }); p.cyl(0, .3, 0, .14, .5, '#ffc21f', { seg: 8 }); p.cyl(0, .75, 0, .3, .8, '#ffc21f', { r2: .7, seg: 14, top: '#fff0a0' }); for (const s of [-1, 1]) p.ring(s * .75, 1.2, 0, .28, .07, '#ffc21f', { seg: 12 }); p.sign(0, .85, .72, '⭐', { w: .6, h: .6, bg: 'none', board: false }); };

  // ---------- nơi diễn viên đi lạc
  const LOST = {
    beach: ['🏖️', 'Bãi Biển', 'in the sand.', 'Nghĩa là ở trong cát. Cát ở bãi biển.', 'Bạn ấy đang xây lâu đài cát!'],
    bakery: ['🥐', 'Tiệm Bánh', 'at the bun shop.', 'Nghĩa là ở tiệm bánh ngọt.', 'Bạn ấy ăn bánh nóng, quên cả giờ diễn!'],
    hospital: ['🧸', 'Bệnh Viện Thú Nhồi Bông', 'with the vet.', 'Nghĩa là ở chỗ bác sĩ thú y.', 'Bạn ấy đang ôm gấu bông ngủ khì!'],
    market: ['🍓', 'Chợ Trái Cây', 'at the plum shop.', 'Nghĩa là ở tiệm bán quả mận. Quả ở chợ trái cây.', 'Bạn ấy ngồi ăn mận ngon lành!'],
    port: ['⚓', 'Bến Cảng', 'on the ship.', 'Nghĩa là ở trên con tàu. Tàu ở bến cảng.', 'Bạn ấy đang tập làm thuyền trưởng!'],
  };

  const P = {
    hi1: 'Kịch bản ở phía trên, viết bằng tiếng Anh.', hi2: 'Con đọc rồi dựng cảnh cho đúng như câu nhé.', ear: 'Câu nào khó, con bấm cái loa để nghe nhé.',
    mk1: 'Con đón diễn viên, rồi đưa tới đúng chỗ như câu này.', mk2: 'Con đón diễn viên, rồi đưa tới đúng chỗ nhé.', mk3: 'Cảnh này có hai diễn viên. Con đọc cả ba câu nhé.', pickup: 'Con đón một bạn diễn viên trước nhé.', none: 'Trên phông cảnh chưa có ai cả.', it2: 'Bạn ấy đang ở đâu? Con đọc câu này.', miss: 'Cảnh còn thiếu một bạn nữa.', extra: 'Có một bạn không có tên trong kịch bản.', this: 'Kịch bản viết chữ này.', no: 'Chữ này nghĩa là không.',
    in: 'Ú òa! Bạn ấy trốn giỏi quá!', on: 'Bạn ấy nhảy múa ở trên cao kìa!', ubox: 'Ơ kìa, cái hộp biết đi!', uhut: 'Ơ kìa, cái chòi biết đi!', van: 'Bíp bíp! Ơ kìa, xe bay lên trời!',
    col1: 'Con nhặt đạo cụ có trong câu này nhé.', col2: 'Con tự đọc câu này, rồi nhặt đủ đạo cụ nhé.', col3: 'Coi chừng nhầm màu, nhầm cỡ nhé. Con đọc kỹ rồi nhặt.', colno: 'Kịch bản không có món này. Con nghe nhé.', colok: 'Đủ đạo cụ rồi! Mở rương ra nào.', colend: 'Ơ, có một bạn trốn trong rương!',
    lost: 'Ôi, thiếu một diễn viên! Bạn ấy để lại lời nhắn.', lost1: 'Bạn ấy ở đâu? Con đi tới đó tìm nhé.', lost2: 'Con đọc lời nhắn, rồi chạm vào hình nơi đó nhé.', tap: 'Con chạm vào hình nơi đó để đi tới nhé.', found: 'Con tìm ra bạn ấy rồi!', head: 'Bạn ấy leo lên đầu con. Mình về trường quay nhé!', back: 'Diễn viên về rồi! Mình quay tiếp nhé.',
    give1: 'Mỗi món là của ai? Con đọc rồi đưa cho đúng bạn.', give2: 'Con tìm câu có món trên đầu con. Rồi đưa cho đúng bạn.', gend: 'Ai cũng có đồ rồi! Cả đoàn nhảy múa nào!',
    net1: 'Con nhặt cá đồ chơi vào lưới, đúng số trong câu nhé.', net2: 'Con tự đọc số cá trong câu, rồi nhặt cho đủ nhé.', net3: 'Con đọc hai câu, rồi nhặt đúng số cá còn lại nhé.', nsee: 'Số cá trong câu là chữ này.', nend: 'Kéo lưới lên nào! Cá nhảy múa kìa!',
    ord: 'Gió thổi bay chữ rồi! Con xếp lại câu cho đúng với cảnh nhé.', ocap: 'Chữ đầu câu luôn viết hoa.', odot: 'Chữ này có dấu chấm, nên đứng cuối câu.', ohear: 'Con nghe cả câu nhé.', onow: 'Bây giờ mình cần chữ này.',
    bad: 'Có một câu viết sai với cảnh. Con tìm câu sai nhé.', bok: 'Câu này đúng với cảnh rồi. Mình cần tìm câu sai.', bfix: 'Con giỏi quá! Câu đúng phải là thế này.',
    show: 'Quay xong rồi! Mời cả đoàn xem phim của con.', film: 'Đèn tắt, phim bắt đầu!', pop: 'Ơ! Các bạn nhảy ra khỏi màn hình kìa!', cup: 'Cúp vàng này dành cho đạo diễn!',
  };
  const CSS = `<style>.DD-s{position:absolute;left:50%;top:88px;transform:translateX(-50%);z-index:1001;background:#fffaf0;border:6px solid #2b2140;border-radius:14px;box-shadow:0 8px 0 rgba(43,33,64,.5);padding:20px 26px 8px;font-weight:900;color:#2b2140;line-height:1.25;white-space:nowrap;text-align:center;pointer-events:none}.DD-s:before{content:"";position:absolute;left:0;right:0;top:0;height:13px;border-radius:7px 7px 0 0;background:repeating-linear-gradient(115deg,#2b2140 0 26px,#fff 26px 52px)}.DD-s b{margin:0 14px}.DD-s span{border-radius:12px;padding:0 7px;transition:background .15s}.DD-s span.lit{background:#ffd23f}.DD-s u{display:inline-block;min-width:80px;border-bottom:7px solid #cdbfa8;height:42px;text-decoration:none;margin:0 6px}.DD-w{position:absolute;left:16px;top:216px;z-index:32;display:flex;flex-direction:column;gap:14px}.DD-w button{width:132px;min-height:104px;border-radius:26px;border:5px solid #2b2140;box-shadow:0 7px 0 #2b2140;background:#fffaf0;color:#2b2140;font-size:50px;font-weight:900;line-height:1.05;padding:4px}.DD-w small{display:block;font-size:19px}</style>`;

  const sent = (a, pl, set) => [`The ${a} is`, `${pl} the ${set}.`];

  // ---------- phim trường: tờ kịch bản treo trên màn hình, và các kiểu cảnh
  function studio(m) {
    const c = C.blocks.aqua, at = { x: c.x, z: c.z + 8 }, lv = m.level, reel = []; let strip = null;
    const prop = (b, x, y, z, o) => m.prop(b, at.x + x, y, at.z + z, o), snap = (r, x, y, z) => { r.x = x; r.z = z; r.y0 = y + .14; r.g.position.set(x, y + .14, z); };
    const wipe = () => { if (strip) strip.remove(); strip = null; }; m.clean(wipe);
    // lines: [[cụm từ…], …]; rows: mỗi hàng có mấy câu. Đọc cụm nào thì cụm đó sáng
    let cur = [];
    const script = (lines, size, rows) => {
      wipe(); cur = lines; const b = lines.map(l => `<b>${l.map(t => (t ? `<span data-t="${t}">${t}</span>` : '<u></u>')).join(' ')}</b>`); let k = 0;
      strip = G.el('div', 'DD-s', CSS + (rows || lines.map(() => 1)).map(n => `<div>${b.slice(k, (k += n)).join('')}</div>`).join('')); strip.style.fontSize = (size || (lines.length > 1 ? 40 : 54)) + 'px'; C.el.appendChild(strip);
    };
    // t: chữ được đọc; o.line: chỉ tìm trong câu đó; o.at: cụm chứa chữ đó
    const lit = async (t, o = {}) => {
      const box = strip && o.line ? strip.querySelectorAll('b')[cur.indexOf(o.line)] : strip, l = box ? [...box.querySelectorAll('span')] : [], bare = x => x.dataset.t.replace(/[.,]/g, ''), w = t.replace(/\.$/, ''), e = l.find(x => bare(x) === (o.at || w)) || l.find(x => bare(x).split(' ').includes(w));
      if (e) e.classList.add('lit'); try { await m.say(EN(t)); } finally { if (e) e.classList.remove('lit'); }
    };
    const read = async l => { for (const t of l) await lit(t, { line: l }); };
    const action = () => m.say(EN('Action!')), hop = (r, h = 1.6, ms = 420) => r.move(r.x, r.y0 - .14, r.z, ms, h), spin = (r, n = 1, ms = 700) => { const a = r.g.rotation.y; return m.tween(ms, u => { r.g.rotation.y = a + u * PI * 2 * n; }); };
    const cut = async f => { m.freeze(true); try { await f(); } finally { m.freeze(false); } };

    // ---- DỰNG CẢNH: đón diễn viên (đội lên đầu), đưa tới chỗ trên / trong / dưới
    async function build({ set, cast, places, want, lines, ask, key }) {
      const S = SETS[set], X = 0, Z = -4, where = {}, act = {}, home = {}; let hold = null, bad = 0, base; const who = Object.keys(want), multi = who.length > 1;
      const spot = pl => [at.x + X, S.spot[pl][0], at.z + Z + S.spot[pl][1]], goHome = a => { where[a] = null; act[a].g.visible = true; return act[a].move(...home[a], 350, 1.5); };
      const drop = () => { if (!hold) return; const a = hold; hold = null; m.carry(null); act[a].g.visible = true; where[a] = null; snap(act[a], ...home[a]); };
      const put = async (a, pl, fast) => { for (const b of cast) if (b !== a && where[b] && (!multi || where[b] === pl)) { where[b] = null; if (fast) snap(act[b], ...home[b]); else goHome(b).catch(() => {}); } where[a] = pl; act[a].g.visible = true; if (fast) snap(act[a], ...spot(pl)); else await act[a].move(...spot(pl), 480, 1.8); };
      const first = who[0], r = await m.make({
        key: key || `canh-${who.map(a => `${a}-${want[a]}`).join('-')}-${set}`, label: lines.flat().join(' '),
        build(a) {
          base = a.prop(S.draw, X, 0, Z, { sr: 2.4 });
          cast.forEach((k, i) => { const x = -8.8, z = -5 + i * 4.3; a.pad(x, z, '', async () => { if (hold === k) return; drop(); hold = k; where[k] = null; act[k].g.visible = false; m.carry({ build: animal(k) }); }, { color: '#ffd97a' }); home[k] = [at.x + x, .14, at.z + z]; act[k] = a.prop(animal(k), x, .14, z); where[k] = null; });
          places.forEach((pl, i) => a.pad(8, -5 + i * 4.3, set === 'van' ? pvan(pl) : picto(pl), async () => { if (!hold) { await m.say(P.pickup); return; } const k = hold; hold = null; m.carry(null); snap(act[k], C.player.x, 2.4, C.player.z); await put(k, pl); }, { color: '#8fd3ff', y: 1.1, cls: 'item' }));
        }, okAt: [3.6, 5.4], shot: { y: multi ? 5 : 3.7, dist: 25, pitch: .56 },
        check() { drop(); for (const a of who) if (where[a] !== want[a]) return { a, got: where[a], other: cast.find(b => where[b] && !want[b]) }; const e = cast.find(b => where[b] && !want[b]); return e ? { extra: e } : true; },
        reset() { drop(); cast.forEach(a => { where[a] = null; act[a].g.visible = true; snap(act[a], ...home[a]); }); },
        wrong() { if (bad++) { put(first, places.find(x => x !== want[first] && !Object.values(want).includes(x)) || places.find(x => x !== want[first]), true); } else put(cast.find(a => !want[a]), want[first], true); },
        async solve(fast) { cast.forEach(a => { where[a] = null; act[a].g.visible = true; snap(act[a], ...home[a]); }); for (const a of who) { if (!fast) await lit(a); await put(a, want[a], fast); if (!fast) await lit(`${want[a]} the ${set}.`); } },
        ask: async again => { await m.say(ask); if (lv === 1 || again) for (const l of lines) await read(l); },
        async explain(e) {
          if (e.extra) return m.say([P.extra, `Kịch bản không có ${ACT[e.extra][1]}.`]);
          if (e.got) { await m.say(`Con đặt ${ACT[e.a][1]} ${WHERE[e.got][0]}.`); if (lv === 3) { const l = lines.find(x => x[1] === 'not'); if (l && l[0].includes(e.a) && l[2].startsWith(e.got)) { await lit('not'); await m.say(P.no); } } await m.say(P.this); await lit(`${want[e.a]} the ${set}.`); return m.say(WHERE[want[e.a]][1]); }
          await m.say(e.other ? `Con đưa ${ACT[e.other][1]} lên.` : cast.some(b => where[b]) ? P.miss : P.none); await m.say(P.this); await lit(e.a); await m.say(`Chữ này là ${ACT[e.a][1]}.`);
        },
        after: async () => {
          C.shot({ x: at.x, z: at.z + Z, y: 4.6, yaw: 0, dist: 19, pitch: .36 }); await action(); reel.push([ACT[first][0], S.icon]); const all = who.map(a => act[a]);
          if (set === 'van') { m.say(P.van).catch(() => {}); G.sfx('star'); const l = [base, ...all], y0 = l.map(q => q.y0 - .14); for (const [x, y, ms] of [[-3, 2.5, 700], [3, 3.4, 900], [-2, 2.2, 800], [0, 0, 700]]) await Promise.all(l.map((q, i) => q.move(at.x + x, y0[i] + y, q.z, ms))); await m.nap(900); return; }
          for (const a of who) {
            const r = act[a], pl = want[a];
            if (pl === 'on') { await Promise.all([m.say(P.on), hop(r, 1.6).then(() => spin(r, 2)).then(() => hop(r, 1.6))]); }
            if (pl === 'in') { const [x, y, z] = [r.x, r.y0 - .14, r.z]; await Promise.all([m.say(P.in), r.move(x, y, z + 2.6, 350, .5).then(() => spin(r)).then(() => r.move(x, y, z, 350, .5))]); }
            if (pl === 'under') { const l = [base, ...cast.filter(b => where[b]).map(b => act[b])], xs = l.map(q => q.x); await Promise.all([m.say(set === 'box' ? P.ubox : P.uhut), (async () => { for (const dx of [2.2, -2.2, 0]) await Promise.all(l.map((q, i) => q.move(xs[i] + dx, q.y0 - .14, q.z, 520, .35))); })()]); }
          }
        } });
      base.remove(); cast.forEach(a => act[a].remove()); wipe(); return r;
    }
    const scene1 = async (set, places) => { const [a, b] = pick(CAST, 2), pl = one(places), l = [sent(a, pl, set)]; script(l); await build({ set, cast: G.shuffle([a, b]), places, want: { [a]: pl }, lines: l, ask: P.mk1 }); };
    const scene2 = async set => { const cast = pick(CAST, 3), pl = one(['on', 'in', 'under']), l = [sent(cast[0], pl, set)]; script(l); await build({ set, cast: G.shuffle(cast), places: ['on', 'in', 'under'], want: { [cast[0]]: pl }, lines: l, ask: P.mk2 }); };
    const scene3 = async set => {
      const [a, b, x] = pick(CAST, 3), [p1, p2, p3] = pick(['on', 'in', 'under'], 3), l = [[`The ${a} is`, 'not', `${p3} the ${set}.`], ['It is', `${p1} the ${set}.`], sent(b, p2, set)]; script(l, 36, [2, 1]);
      await build({ set, cast: G.shuffle([a, b, x]), places: ['on', 'in', 'under'], want: { [a]: p1, [b]: p2 }, lines: l, ask: P.mk3 });
    };

    // ---- NHẶT ĐẠO CỤ có trong câu
    async function props() {
      let good, items;
      if (lv < 3) { const l = pick(THINGS, lv === 1 ? 4 : 6), n = lv === 1 ? 2 : 3; good = l.slice(0, n).map(k => ({ k, t: `the ${k}` })); items = l.map((k, i) => ({ ok: i < n, k, build: thing(k) })); }
      else { const h = pick(HUED, 2), s = one(SIZED); good = [...h.map(k => ({ k, adj: one(['red', 'blue']) })), { k: s, adj: one(['big', 'small']) }].map(o => ({ ...o, t: `the ${o.adj} ${o.k}` })); const op = { red: 'blue', blue: 'red', big: 'small', small: 'big' }; items = good.flatMap(o => [{ ...o, ok: true }, { ...o, adj: op[o.adj], need: o, ok: false }]).map(o => ({ ...o, build: thing(o.k, o.adj) })); good = G.shuffle(good); }
      // chữ trên giấy có dấu phẩy, dấu chấm; giọng đọc từng cụm
      const show = good.map((o, i) => o.t + (i === good.length - 1 ? '.' : i === good.length - 2 ? '' : ',')), line = ['Get', ...show.slice(0, -1), 'and', show[show.length - 1]]; script([line], [54, 42, 31][lv - 1]); const all = async () => { await lit('Get'); for (const o of good) await lit(o.t); };
      const box = prop(trunk(false), 0, 0, -9.6, { sr: 2.4 });
      await m.collect({ key: 'daocu-' + good.map(o => (o.adj ? o.adj + '-' : '') + o.k).sort().join('-'), label: line.join(' '), items, ask: async again => { await m.say([P.col1, P.col2, P.col3][lv - 1]); if (lv === 1 || again) await all(); },
        explain: async o => { if (o.need) { await m.say(`Món này là ${ADJV[o.adj]}.`); await m.say(P.this); await lit(o.need.adj, { at: o.need.t }); return m.say(ADJ[o.need.adj]); } await m.say(`Con nhặt ${THING[o.k][1]}.`); await m.say(P.colno); await all(); },
        found: o => m.say(EN(o.adj ? `the ${o.adj} ${o.k}` : `the ${o.k}`)),
        after: async () => {
          await m.say(P.colok); box.remove(); C.shot({ x: at.x, z: at.z - 5, y: 2.6, yaw: 0, dist: 15, pitch: .3 }); keep(prop(trunk(true), 0, 0, -9.6, { sr: 2.4 })); const a = one(CAST), r = prop(animal(a), 0, .4, -9.7), l = good.map(o => prop(thing(o.k, o.adj), 0, 1.2, -9.6)); G.sfx('star');
          await Promise.all([m.say(P.colend), r.move(at.x, 3.1, at.z - 9.7, 500, 2), ...l.map((q, i) => q.move(at.x - 4 + i * (8 / (l.length - 1)), .1, at.z - 6, 800, 4))]); await Promise.all([spin(r, 2, 900), ...l.map(q => hop(q, 1, 900))]); reel.push([ACT[a][0], '🧰']);
          await m.nap(500); [r, ...l].forEach(q => q.remove());
        } });
      tidy(); wipe();
    }
    const junk = []; const keep = r => { junk.push(r); return r; }, tidy = () => { junk.splice(0).forEach(r => r.remove()); };

    // ---- TÌM DIỄN VIÊN ĐI LẠC: đọc lời nhắn, đi tới đúng khu, đội bạn ấy về
    async function lost() {
      const a = one(CAST), ks = pick(lv === 1 ? ['beach', 'bakery', 'hospital'] : Object.keys(LOST), lv === 1 ? 2 : 3), [y, no] = ks, Y = LOST[y], lines = lv === 3 ? [[`The ${a} is`, 'not', LOST[no][2]], ['It is', Y[2]]] : [[`The ${a} is`, Y[2]]];
      await cut(async () => { await m.say(P.lost); for (const k of G.shuffle(ks)) { const q = C.place(k); C.shot({ x: q.x, z: q.z - 6, y: 5, yaw: 0, dist: 27, pitch: .42 }); await m.nap(1100); await m.say(`Đây là ${LOST[k][1]}.`); } C.shot(null); await m.nap(900); }); script(lines);
      const way = G.el('div', 'DD-w'); G.shuffle(ks).forEach(k => { const b = G.el('button', '', `${LOST[k][0]}<small>${LOST[k][1].replace(' Thú Nhồi Bông', '')}</small>`); b.setAttribute('aria-label', LOST[k][1]); b.onclick = () => { if (C.player.frozen) return; G.sfx('tap'); const q = C.place(k); C.walkTo(q.x, q.z, { near: .5 }); }; way.appendChild(b); }); C.el.appendChild(way); m.clean(() => way.remove());
      await m.choose({ key: `tim-${lv === 3 ? no + '-' : ''}${y}`, label: lines.flat().join(' '), options: ks.map(k => ({ ok: k === y, k, at: k, y: 1.6, html: `${LOST[k][0]}<small>${LOST[k][1]}</small>` })), ask: async again => { await m.say(lv === 1 ? P.lost1 : P.lost2); if (lv === 1 || again) for (const l of lines) await read(l); if (lv === 1) await m.say(P.tap); },
        explain: async o => { await m.say(`Đây là ${LOST[o.k][1]}.`); if (lv === 3 && o.k === no) { await lit('not'); await m.say(P.no); } await m.say(P.it2); await lit(Y[2]); await m.say(Y[3]); },
        after: async () => {
          wipe(); way.remove(); const q = C.place(y); C.shot({ x: q.x, z: q.z - 1.5, y: 2, yaw: 0, dist: 14, pitch: .36 }); const r = m.prop(animal(a), q.x, .1, q.z - 12); G.sfx('star'); await Promise.all([m.say(P.found), r.move(q.x, .1, q.z - 4, 900, 3)]); await Promise.all([m.say(Y[4]), spin(r, 2, 900)]);
          await r.move(C.player.x, 2.4, C.player.z, 500, 1.5); r.remove(); m.carry({ build: animal(a) });
        } });
      wipe(); await m.go('aqua', { say: P.head, icon: '🎬' }); await cut(async () => { m.carry(null); C.shot({ x: at.x, z: at.z, y: 2, yaw: 0, dist: 15, pitch: .36 }); const r = m.prop(animal(a), C.player.x, 2.4, C.player.z); await r.move(at.x, .1, at.z - 3.4, 600, 1.5); await Promise.all([m.say(P.back), hop(r, 1.2, 500).then(() => spin(r))]); r.remove(); C.shot(null); }); reel.push([ACT[a][0], Y[0]]);
    }

    // ---- PHÁT ĐỒ: câu nói món nào của ai
    async function give() {
      const cast = pick(CAST, lv === 1 ? 2 : 3), ts = pick(THINGS, lv === 1 ? 3 : 4), ow = G.shuffle([...cast, one(cast)]), its = ts.map((k, i) => ({ k, bin: ow[i], build: thing(k) })), L = its.map(o => [`The ${o.bin} has`, `the ${o.k}.`]); let again = false; if (lv > 1) script(L, 32, [2, 2]);
      await m.sort({ key: 'cua-' + its.map(o => `${o.bin}-${o.k}`).sort().join('-'), label: L.flat().join(' '), shot: { y: 4.4, dist: 21, pitch: .46 }, bins: cast.map(a => ({ id: a, html: '<span class="DD-g">❓</span>', y: 3.4, cls: 'item', build: p => p.at(0, .1, -.5, 0, animal(a)) })), items: its,
        ask: async g => { again = g; await m.say(lv === 1 ? P.give1 : P.give2); }, show: async it => { const l = L[its.indexOf(it)]; if (lv === 1) script([l]); if (lv === 1 || again) await read(l); again = false; },
        explain: async (it, b) => { await m.say(`Con đưa cho ${ACT[b.id][1]} rồi.`); const l = L[its.indexOf(it)]; await read(l); await lit(it.bin, { line: l }); await m.say(`Chữ này là ${ACT[it.bin][1]}.`); },
        placed: async (it, api) => { const e = api.bins[cast.indexOf(it.bin)].querySelector('.DD-g'); e.textContent = (e.textContent === '❓' ? '' : e.textContent) + THING[it.k][0]; await read(L[its.indexOf(it)]); } });
      wipe(); await cut(async () => {
        C.shot({ x: at.x, z: at.z - 1, y: 2.4, yaw: 0, dist: 17, pitch: .32 }); await m.walk(at.x, at.z + 5);
        const all = []; cast.forEach((a, i) => { const x = (i - (cast.length - 1) / 2) * 5; const l = [prop(animal(a), x, .1, -4)]; its.filter(o => o.bin === a).forEach((o, j) => l.push(prop(thing(o.k), x + (j ? 1.7 : 0), j ? .1 : 2.35, j ? -3.4 : -4))); all.push(l); });
        await action(); await Promise.all([m.say(P.gend), ...all.map(async (l, i) => { await m.nap(i * 160); for (let k = 0; k < 3; k++) { await Promise.all(l.map(q => hop(q, 1.3, 420))); if (k === 1) await spin(l[0], 1, 420); } })]); await m.nap(400); all.flat().forEach(q => q.remove()); C.shot(null);
      }); reel.push([ACT[cast[0]][0], THING[its.find(o => o.bin === cast[0]).k][0]]);
    }

    // ---- LƯỚI CÁ: đọc số bằng chữ
    async function fishes() {
      const [a, b] = lv === 3 ? one([[5, 2], [5, 3], [6, 2], [7, 2], [7, 3]]) : [0, 0], n = lv === 3 ? a - b : one(lv === 1 ? [2, 3, 4] : [5, 6, 7]), lines = lv === 3 ? [[`${cap(NE[a])} fish`, 'are in the net.'], [`${cap(NE[b])} fish`, 'hop out.']] : [['The net has', `${NE[n]} fish.`]]; script(lines); const w = keep(prop(net, 0, 0, -8, { sr: 2 }));
      await m.count({ key: lv === 3 ? `luoi-${a}-${b}` : `luoi-${n}`, label: lines.flat().join(' '), n, spread: n + 3, item: { icon: '🐟', build: fish }, ask: async again => { if (lv < 3 || again) { await m.say(lv === 1 ? P.net1 : lv === 2 ? P.net2 : P.net3); if (lv !== 2 || again) for (const l of lines) await read(l); } else await m.say(P.net3); },
        explain: async g => { await m.say(`Con nhặt ${N[g]} con cá.`); if (lv === 3) { await read(lines[0]); await m.say(`Lúc đầu có ${N[a]} con.`); await read(lines[1]); await m.say(`Rồi ${N[b]} con nhảy ra ngoài.`); await m.say(`Con biết vì ${N[a]} bớt ${N[b]} còn ${N[n]}.`); } else { await m.say(P.nsee); await lit(NE[n]); await m.say(`Chữ đó là số ${N[n]}.`); } },
        after: async () => { C.shot({ x: at.x, z: at.z - 5, y: 3, yaw: 0, dist: 15, pitch: .34 }); const l = Array.from({ length: n }, (_, i) => prop(fish, Math.cos(i * 2.4) * .8, .3 + (i % 3) * .6, -8 + Math.sin(i * 2.4) * .7, { ry: i * 1.3, s: .8 })); await action(); await Promise.all([m.say(P.nend), ...l.map(async (q, i) => { await m.nap(i * 90); for (let k = 0; k < 3; k++) await hop(q, 3.2, 620); }), hop(w, .8, 700)]); await m.nap(300); l.forEach(q => q.remove()); } });
      reel.push(['🐟', '🌊']); tidy(); wipe();
    }

    const BACK = { x: at.x, z: at.z - 2.6, y: 4.9, yaw: 0, dist: 22.5, pitch: .36 };
    // cảnh mẫu dựng trên sân khấu cao, phía sau các bệ
    const model = (set, want) => { keep(prop(boards, 0, 0, -8.8, { sr: .1 })); const s = SETS[set]; keep(prop(s.draw, 0, 1.8, -8.8, { shadow: false })); const r = {}; for (const a in want) r[a] = keep(prop(animal(a), 0, 1.8 + s.spot[want[a]][0], -8.8 + s.spot[want[a]][1], { shadow: false })); return r; };
    // ---- XẾP CHỮ thành câu tả cảnh
    async function words() {
      const a = one(CAST), set = lv === 2 ? one(['van', 'box', 'hut']) : one(['box', 'hut']), pl = one(lv === 2 ? (set === 'van' ? ['on', 'in'] : ['on', 'in', 'under']) : ['on', 'in', 'under']), no = one(['on', 'in', 'under'].filter(x => x !== pl)), W = lv === 2 ? [`The ${a}`, 'is', pl, `the ${set}.`] : [`The ${a}`, 'is', 'not', no, `the ${set}.`], done = W.map(() => ''); script([done]); const r = model(set, { [a]: pl });
      await m.order({ key: 'xep-' + W.join('-').replace(/[ .]/g, '-').toLowerCase(), label: W.join(' '), items: W.map((t, i) => ({ html: `<div style="font-size:${lv === 2 ? 44 : 37}px">${t}</div>`, t, pos: i, y: 1.1, cls: 'item' })), shot: BACK, gap: lv === 2 ? 5.8 : 4.9, ask: async again => { await m.say(P.ord); if (again) for (const t of W) await m.say(EN(t)); },
        explain: async (o, pos) => { if (pos === 0) await m.say(P.ocap); else if (o.pos === W.length - 1) await m.say(P.odot); await m.say(P.ohear); for (const t of W) await m.say(EN(t)); await m.say(P.onow); await m.say(EN(W[pos])); }, brief: async (o, pos) => { await m.say(P.onow); await m.say(EN(W[pos])); },
        placed: async (o, k) => { done[k] = o.t; script([done]); await lit(o.t); }, after: async () => { await read(W); await action(); await Promise.all([hop(r[a], .7), spin(r[a], 2, 900)]); } });
      reel.push([ACT[a][0], SETS[set].icon]); tidy(); wipe();
    }
    // ---- TÌM CÂU VIẾT SAI so với cảnh
    async function wrongLine() {
      const cast = pick(CAST, 3), pl = pick(['on', 'in', 'under'], 3), set = one(['box', 'hut']), want = Object.fromEntries(cast.map((a, i) => [a, pl[i]])), r = model(set, want), opts = cast.map((a, i) => ({ a, p: i ? pl[i] : pl[1 + Math.floor(Math.random() * 2)], ok: !i })).map(o => { const [x, y] = sent(o.a, o.p, set); return { ...o, y: 1.3, cls: 'item', html: `<div style="font-size:33px;text-align:center">${x}<br>${y}</div>` }; });
      await m.choose({ key: `sai-${cast.map((a, i) => a + '-' + pl[i]).join('-')}`, label: `Tìm câu sai: The ${cast[0]} is ${opts[0].p} the ${set}.`, options: opts, shot: BACK, gap: 7.2, ask: async again => { await m.say(P.bad); if (again) for (const o of opts) await m.say(sent(o.a, o.p, set).map(EN)); },
        explain: async o => { await m.say(sent(o.a, o.p, set).map(EN)); hop(r[o.a], .5).catch(() => {}); await m.say(P.bok); await m.say(`Con nhìn ${ACT[o.a][1]} ${WHERE[o.p][0]} kìa.`); },
        after: async () => { const l = sent(cast[0], pl[0], set); script([l]); await m.say(P.bfix); await read(l); await action(); await Promise.all(cast.map(a => spin(r[a], 2, 900))); } });
      reel.push([ACT[cast[0]][0], SETS[set].icon]); tidy(); wipe();
    }

    // ---- BUỔI CHIẾU PHIM
    async function premiere() {
      await cut(async () => {
        C.shot({ x: at.x, z: at.z - 1.5, y: 4, yaw: 0, dist: 22, pitch: .26 }); await m.say(P.show); await m.walk(at.x, at.z + 5.2);
        const sc = prop(p => { p.box(0, 1.4, -.15, 13, 7.2, .3, '#ffffff', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * 6.8, 0, 0, .8, 9, .7, '#c9304a'); p.ball(s * 6.8, 9.2, 0, .55, '#ffd23f', { seg: 9 }); } p.box(0, 8.4, 0, 14.4, .9, .8, '#c9304a', { top: '#f0607a' }); for (let i = 0; i < 9; i++) p.ball(-6 + i * 1.5, 8.85, .5, .22, '#fff3b0', { seg: 6 }); }, 0, 9, -8.6, { shadow: false }); G.sfx('star'); await sc.move(at.x, 0, at.z - 8.6, 900);
        const crew = pick(CAST, 6), seats = crew.slice(0, 4).map((a, i) => prop(animal(a), [-7, -4, 4, 7][i], .1, 1.4, { ry: PI + [-.5, -.3, .3, .5][i] })); await m.say(P.film);
        const cell = []; for (let i = 0; i < reel.length; i++) { const w = 3.7, x = (i % 3 - 1) * 4, y = i < 3 ? 5 : 1.8; cell.push(prop(p => { p.box(0, 0, 0, w, 2.7, .12, INK); reel[i].forEach((e, j) => p.sign((j - .5) * 1.7, .5, .12, e, { w: 1.6, h: 1.6, bg: 'none', board: false })); for (let j = 0; j < 6; j++) for (const k of [.08, 2.42]) p.box(-1.5 + j * .6, k, .05, .3, .2, .06, '#ffffff'); }, x, y, -8.3, { shadow: false })); G.sfx('pop'); seats.forEach(q => hop(q, .4, 300).catch(() => {})); await m.nap(700); }
        // bất ngờ: diễn viên nhảy ra khỏi màn hình, trao cúp
        const st = crew.slice(4).map((a, i) => prop(animal(a), i * 6 - 3, 3, -8.2)); await Promise.all([m.say(P.pop), ...st.map((q, i) => q.move(at.x + i * 6 - 3, .1, at.z - 3.4, 800 + i * 150, 3).then(() => spin(q, 2)))]);
        const g = prop(trophy, 0, 9, -3, { s: 1.4 }); await Promise.all([m.say(P.cup), g.move(C.player.x, 2.5, C.player.z, 1300)]); g.remove(); m.carry({ build: trophy }); G.burst(); await Promise.all([m.play('cheer', 1500), ...[...st, ...seats].map(async q => { for (let k = 0; k < 3; k++) await hop(q, 1, 420); })]);
      });
    }
    const hello = () => cut(async () => { C.shot({ x: at.x + 2, z: at.z - 3, y: 3, yaw: 0, dist: 21, pitch: .36 }); await m.say([P.hi1, P.hi2, ...(lv > 1 ? [P.ear] : [])]); C.shot(null); });
    return { hello, scene1, scene2, scene3, props, lost, give, fishes, words, wrongLine, premiere, prop };
  }

  C.mission({ id: 'docdon', kid: 'bum', area: 'phonics', skill: 'ph.cau', title: 'Đạo diễn phim', icon: '🎬', giver: 'naqua', total: [5, 6, 6],
    story: h => `${h} ơi, chú muốn quay một bộ phim. Con làm đạo diễn nhé?`, end: 'Phim của con hay quá! Cám ơn đạo diễn tài ba!',
    steps: async (m, lv) => {
      const s = studio(m); s.prop(camera3, 11.4, 0, -7, { ry: -1.3 }); s.prop(chair, -11.8, 0, .6, { ry: 1.3, s: .85 }); await s.hello();
      if (lv === 1) { await s.scene1('box', ['on', 'in']); await s.props(); await s.lost(); await s.give(); await s.scene1('van', ['on', 'in']); }
      else if (lv === 2) { const [a, b] = pick(['box', 'hut'], 2); await s.scene2(a); await s.words(); await s.lost(); await s.give(); await s.fishes(); await s.scene2(b); }
      else { await s.words(); await s.props(); await s.wrongLine(); await s.lost(); await s.fishes(); await s.scene3(one(['box', 'hut'])); }
      await s.premiere();
    },
    lines: () => {
      const PL = ['on', 'in', 'under'], ST = ['box', 'hut', 'van'];
      return [...new Set([...Object.values(P), ...Object.values(WHERE).map(w => w[1]), ...Object.values(ADJ), ...Object.values(LOST).flatMap(l => [l[3], l[4], `Đây là ${l[1]}.`, EN(l[2])]),
        ...CAST.flatMap(a => { const v = ACT[a][1]; return [`Kịch bản không có ${v}.`, `Con đưa ${v} lên.`, `Chữ này là ${v}.`, `Con đưa cho ${v} rồi.`, ...PL.flatMap(p => [`Con đặt ${v} ${WHERE[p][0]}.`, `Con nhìn ${v} ${WHERE[p][0]} kìa.`]), EN(a), EN(`The ${a}`), EN(`The ${a} is`), EN(`The ${a} has`)]; }),
        ...THINGS.flatMap(k => [`Con nhặt ${THING[k][1]}.`, EN(`the ${k}`), EN(`the ${k}.`)]), ...Object.values(ADJV).map(v => `Món này là ${v}.`), ...Object.keys(ADJ).map(EN), ...HUED.flatMap(k => [EN(`the red ${k}`), EN(`the blue ${k}`)]), ...SIZED.flatMap(k => [EN(`the big ${k}`), EN(`the small ${k}`)]),
        ...ST.flatMap(s => [EN(`the ${s}.`), ...PL.filter(p => SETS[s].spot[p]).map(p => EN(`${p} the ${s}.`))]), ...['Action!', 'Get', 'is', 'not', 'It is', 'on', 'in', 'under', 'The net has', 'are in the net.', 'hop out.'].map(EN),
        ...[2, 3, 4, 5, 6, 7].flatMap(n => [EN(NE[n]), EN(`${NE[n]} fish.`), EN(`${cap(NE[n])} fish`), `Chữ đó là số ${N[n]}.`]), ...N.slice(0, 11).map(x => `Con nhặt ${x} con cá.`), ...[5, 6, 7].flatMap(a => [`Lúc đầu có ${N[a]} con.`, ...[2, 3].map(b => `Con biết vì ${N[a]} bớt ${N[b]} còn ${N[a - b]}.`)]), ...[2, 3].map(b => `Rồi ${N[b]} con nhảy ra ngoài.`)])];
    } });
})();


// Nhiệm vụ của Bum: Quản gia tí hon. Bà để lại mẩu giấy, con nghe và nhìn câu ngắn rồi làm đúng việc.
// Bí mật: ai làm nhà bừa thế? Các cuộn len hồng dẫn tới cái hộp biết nhúc nhích…
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI;
  const cap = s => s[0].toUpperCase() + s.slice(1), pick = (a, n) => G.shuffle(a).slice(0, n), one = a => pick(a, 1)[0], pairs = a => a.flatMap(x => a.filter(y => y !== x).map(y => [x, y]));

  // ---------- kho câu (steps và lines dùng chung nên không lệch nhau)
  const THINGS = [['🧸', 'gấu bông'], ['🧢', 'cái mũ'], ['⚽', 'quả bóng'], ['🚙', 'chiếc xe'], ['🦆', 'con vịt']].map(([e, n]) => ({ e, n }));
  const BIN1 = [{ id: 'do', n: 'hộp đỏ', c: '#ff5d5d' }, { id: 'vang', n: 'hộp vàng', c: '#ffd23f' }];
  const BIN2 = [{ id: 'hop', n: 'hộp', put: x => `Cất ${x} vào hộp.` }, { id: 'gio', n: 'giỏ', put: x => `Cất ${x} vào giỏ.` }, { id: 'ghe', n: 'ghế', put: x => `Đặt ${x} lên ghế.` }];
  const S1 = (x, b) => `Cất ${x.n} vào ${b.n}.`;
  const dont = (x, b) => b.put(x.n).replace(/^./, c => 'Đừng ' + c.toLowerCase());
  const onlyChoose = b => `Con đang chọn ${b.n}.`;

  const K = (e, s, f) => ({ e, s, f });
  const WEAR = [K('👕', 'áo', 'cái áo'), K('🧢', 'mũ', 'cái mũ'), K('👟', 'giày', 'chiếc giày')];
  const TOYS = [K('🧸', 'gấu bông', 'gấu bông'), K('⚽', 'bóng', 'quả bóng'), K('🚙', 'xe', 'chiếc xe'), K('🪁', 'diều', 'cái diều')];
  const FRUIT = [K('🍎', 'táo', 'quả táo'), K('🍌', 'chuối', 'quả chuối'), K('🍊', 'cam', 'quả cam'), K('🍇', 'nho', 'chùm nho')];
  const CATS = [{ n: 'đồ chơi', list: TOYS }, { n: 'hoa quả', list: FRUIT }];
  const pickAll = x => `Nhặt hết ${x}.`, pickNot = x => `Đừng nhặt ${x}.`, itIs = x => `Đây là ${x.f}.`, notCat = (x, c) => `${cap(x.f)} không phải là ${c.n}.`;

  const CROP = [['🍎', 'táo'], ['🍊', 'cam'], ['🍅', 'cà chua'], ['🍓', 'dâu']].map(([e, n]) => ({ e, n }));
  const pickN = (n, c) => `Hái ${N[n]} quả ${c.n}.`, more = n => `Rồi hái thêm ${N[n]} quả nữa.`;

  const PLACE = [
    { id: 'library', npc: 'nlibrary', n: 'Thư Viện', r: 'nơi có nhiều sách' }, { id: 'post', npc: 'npost', n: 'Bưu Điện', r: 'nơi gửi thư' },
    { id: 'plaza', npc: 'thitruong', n: 'Quảng Trường', r: 'nơi có đài phun nước' }, { id: 'robot', npc: 'nrobot', n: 'Xưởng Robot', r: 'nơi làm ra robot' }];
  const bring = t => `Mang bánh tới ${t}.`, here = p => `Đây là ${p.n}, ${p.r}.`;

  const DOLL = ['gấu bông', 'thỏ bông', 'vịt bông'], SPOT = ['trên bàn', 'dưới bàn', 'cạnh bàn'];
  const put = (d, s) => `Đặt ${DOLL[d]} ở ${SPOT[s]}.`, two = (a, s, b, t) => `${cap(DOLL[a])} ở ${SPOT[s]}, còn ${DOLL[b]} ở ${SPOT[t]}.`;
  const isAt = (d, s) => `${cap(DOLL[d])} đang ở ${SPOT[s]}.`, paper = (d, s) => `Giấy ghi: ${DOLL[d]} ở ${SPOT[s]}.`, holding = d => `Con đang đặt ${DOLL[d]}.`;

  const SENT = [['Bà', 'tưới', 'hoa', 'hồng'], ['Bố', 'rửa', 'bát', 'to'], ['Mẹ', 'gấp', 'áo', 'đỏ'], ['Con', 'quét', 'sân', 'nhà'], ['Mèo', 'uống', 'sữa', 'tươi']];
  const full = w => w.join(' ') + '.', ORD = ['đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'], tiengLa = (w, i) => `Tiếng ${ORD[i]} là: ${w[i].toLowerCase()}.`, chose = t => `Con chọn tiếng: ${t.toLowerCase()}.`;

  const JOB = [['🧹', 'quét nhà'], ['🌷', 'tưới hoa'], ['🧽', 'lau bàn'], ['👕', 'gấp áo'], ['🥣', 'rửa bát']].map(([e, n]) => ({ e, n }));
  const before = (a, b) => `Trước khi ${b.n}, con ${a.n}.`, after = (a, b) => `Con ${b.n} sau khi ${a.n}.`, last = c => `Cuối cùng, con ${c.n}.`;       // cả hai kiểu câu: a làm trước b
  const isLast = c => `${cap(c.n)} là việc cuối cùng.`, first = a => `Vậy ${a.n} làm đầu tiên.`, then = (a, b) => `${cap(a.n)} xong rồi mới ${b.n}.`;

  const REL = ['trong hộp', 'trên hộp', 'cạnh hộp'], cat1 = r => `Mèo con ngồi ${REL[r]}.`, cat2 = (r, h) => `Mèo ngồi ${REL[r]} và ${h ? 'đội mũ' : 'không đội mũ'}.`;
  const seeAt = r => `Con nhìn xem, mèo ngồi ${REL[r]} mà.`, seeHat = h => (h ? 'Con nhìn đầu mèo xem, có mũ đó.' : 'Con nhìn đầu mèo xem, không có mũ.');

  const P = {
    sort: 'Đồ vứt lung tung quá! Con nghe câu rồi cất đúng chỗ nhé.', sort3: 'Có chữ đừng là mình không làm việc đó nhé.',
    col: 'Sân đầy đồ rơi kìa. Con nghe câu rồi nhặt nhé.', cnt: 'Bà cần quả chín để làm bánh. Con hái đúng số nhé.', enough: 'Đủ rồi! Bà nướng bánh ngay đây.', add: 'Con gộp hai lần hái lại nhé.',
    far: 'Bánh chín rồi! Con đi giao đúng nơi ghi trên giấy nhé.', yum: 'Ôi, bánh thơm quá! Cám ơn con nhé.', ride: 'Đường hơi xa. Con lên xe chở bánh nhé.', back: 'Giao xong rồi. Mình về nhà nhé.',
    make: 'Thú bông sắp uống trà. Con xếp chỗ đúng như giấy nhé.', tea: 'Các bạn thú bông ngồi đẹp quá!',
    word: 'Giấy bị rách mất rồi! Con ghép lại thành câu này nhé.', wordOk: 'Câu liền lại rồi, con giỏi quá!', hear: 'Con nghe lại cả câu nhé.',
    job: 'Con làm các việc theo đúng thứ tự trên giấy nhé.',
    trail: 'Con đi theo các cuộn len tới cái hộp nhé.', who: 'Ai ở trong đó vậy? Mở ra nào!', meo: 'Meo! Con chơi trốn tìm với mèo nhé!', aha: 'Thì ra mèo con lăn len làm nhà mình bừa!', cat: 'Mèo trốn xong rồi. Câu nào nói đúng về mèo?', found: 'Đúng rồi, tìm thấy mèo rồi!',
    scarf: 'Mèo chưa có nhà. Mình cho mèo ở đây nhé!', name: 'Mèo thích len, nên tên mèo là Len.' };
  const CLUE = ['Ơ, sao có cuộn len hồng ở đây nhỉ?', 'Lại một cuộn len nữa! Ai để vậy con?', 'Cái hộp kia vừa nhúc nhích kìa!', 'Con nghe không? Trong hộp có tiếng gì đó!', 'Len lăn tới tận cái hộp rồi kìa!'];

  // ---------- hình vẽ
  const wool = p => { p.ball(0, .5, 0, .5, '#ff7aa2', { seg: 10 }); for (const a of [0, .8, 1.6]) p.ring(0, .5, 0, .49, .045, '#ffb3c8', { ry: a, rx: .4, seg: 14 }); p.box(.55, .02, .3, .9, .06, .07, '#ff7aa2', { ry: .5 }); };
  const mess = i => p => { const c = ['#4fb0f0', '#ff9f43', '#8fe07a', '#b48cff', '#ffd23f']; p.soft(0, 0, 0, 1.5, .45, 1.1, c[i % 5], { ry: .4, b: .2 }); p.soft(.35, .3, .1, 1.1, .4, .8, c[(i + 2) % 5], { ry: -.5, b: .18 }); p.box(-.9, 0, .5, .55, .55, .55, c[(i + 3) % 5], { ry: .6 }); p.ball(.95, .3, .55, .3, c[(i + 1) % 5], { seg: 8 }); };
  const pot = i => p => { p.cyl(0, 0, 0, .42, .7, '#e2804f', { r2: .6, seg: 10 }); p.cyl(0, .62, 0, .66, .18, '#f29a68', { seg: 10 }); const c = ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff', '#ff9f43'][i % 5]; p.cyl(0, .7, 0, .07, .9, '#4aa84e', { seg: 5 }); for (let k = 0; k < 6; k++) p.ball(Math.cos(k * PI / 3) * .36, 1.75 + Math.sin(k * PI / 3) * .36, 0, .25, c, { seg: 7, sz: .6 }); p.ball(0, 1.75, .1, .24, '#ffb800', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .3, 1, 0, .26, '#5bbf50', { seg: 6, sy: .45 }); };
  const crate = (p, c, open, s = 2.2) => { const h = s * .75, t = .14; if (!open) p.box(0, 0, 0, s, h, s, c); else { for (const k of [-1, 1]) { p.box(k * (s - t) / 2, 0, 0, t, h, s, c); p.box(0, 0, k * (s - t) / 2, s, h, t, c); } p.box(0, .02, 0, s - t, .1, s - t, '#6b4a35'); } p.box(0, 0, s / 2, .32, h, .06, '#fffaf0'); };
  const lid = p => { p.box(0, 0, 0, 2.45, .32, 2.45, '#7a5bd6'); p.box(0, .02, 0, .32, .34, 2.5, '#fffaf0'); for (const s of [-1, 1]) p.ball(s * .35, .55, 0, .34, '#ffd23f', { seg: 8, sy: .7, sz: .5 }); };
  const kitty = o => p => {
    const c = '#fff3e0', g = '#ffb04d'; p.ball(0, .62, 0, .62, c, { seg: 10, sy: 1.05 }); p.ball(0, 1.62, .08, .62, c, { seg: 12, sy: .9 }); p.ball(.3, 1.85, .1, .4, g, { seg: 8, sy: .8 });
    for (const s of [-1, 1]) { p.cone(s * .38, 1.98, .05, .24, .48, s > 0 ? g : c, { seg: 5, rz: -s * .2 }); p.ball(s * .23, 1.68, .63, .1, '#2b2140', { seg: 7 }); p.ball(s * .2, 1.73, .71, .035, '#ffffff', { seg: 5 }); p.ball(s * .4, 1.5, .52, .11, '#ffb3c8', { seg: 6, sz: .5 }); p.ball(s * .28, .14, .5, .2, c, { seg: 7, sz: 1.3 }); for (const k of [-.06, .08]) p.box(s * .62, 1.5 + k, .5, .42, .03, .03, '#8a6a55', { rz: s * k * 2 }); }
    p.ball(0, 1.54, .69, .08, '#ff7aa2', { seg: 6 }); p.ball(-.62, .5, -.25, .2, g, { seg: 7, sy: 2.2 });
    if (o.scarf) { p.ring(0, 1.12, .05, .47, .15, '#ff7aa2', { rx: PI / 2, seg: 14 }); p.box(.28, .45, .58, .26, .66, .12, '#ff7aa2', { rz: .15 }); }
    if (o.hat) { p.cyl(0, 2.1, .06, .52, .16, '#3f9fd8', { seg: 12 }); p.cone(0, 2.2, .06, .46, .85, '#4fb0f0', { seg: 12 }); p.ball(0, 3.1, .06, .17, '#ffffff', { seg: 7 }); } };
  const table = p => { p.soft(0, 2.4, 0, 6, .3, 2.9, '#d9a866', { b: .12 }); for (const x of [-2.6, 2.6]) for (const z of [-1.1, 1.1]) p.box(x, 0, z, .3, 2.4, .3, '#b8804a'); p.cyl(-1.9, 2.7, -.6, .36, .5, '#4fb0f0', { r2: .45, seg: 10 }); p.cyl(1.9, 2.7, -.6, .3, .32, '#ff8fb0', { r2: .38, seg: 10 }); };
  const DOLLS = [
    p => { const c = '#c98a55'; p.ball(0, .55, 0, .58, c, { seg: 9 }); p.ball(0, .55, .28, .36, '#fff0d4', { seg: 7 }); p.ball(0, 1.4, .02, .52, c, { seg: 10 }); p.ball(0, 1.28, .46, .22, '#fff0d4', { seg: 7 }); p.ball(0, 1.37, .66, .08, '#2b2140', { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .4, 1.82, 0, .22, c, { seg: 7 }); p.ball(s * .2, 1.52, .47, .07, '#2b2140', { seg: 6 }); p.ball(s * .33, .16, .5, .25, c, { seg: 7 }); p.ball(s * .6, .75, .15, .2, c, { seg: 6, sy: 1.5 }); } },
    p => { const c = '#ffffff'; p.ball(0, .55, 0, .55, c, { seg: 9 }); p.ball(0, 1.36, .02, .5, c, { seg: 10 }); p.ball(0, 1.32, .5, .08, '#ff7aa2', { seg: 6 }); p.box(0, .92, .3, .5, .16, .3, '#7ad7f0'); for (const s of [-1, 1]) { p.ball(s * .22, 2.12, -.02, .17, c, { seg: 7, sy: 3.2 }); p.ball(s * .22, 2.12, .12, .09, '#ffb3c8', { seg: 6, sy: 4.4 }); p.ball(s * .2, 1.46, .45, .07, '#2b2140', { seg: 6 }); p.ball(s * .3, .14, .48, .22, c, { seg: 7, sz: 1.4 }); } },
    p => { const c = '#ffd23f'; p.ball(0, .6, 0, .64, c, { seg: 9, sy: .9 }); p.ball(0, 1.45, .1, .48, c, { seg: 10 }); p.ball(0, 1.36, .62, .24, '#ff8a3d', { seg: 7, sy: .4 }); p.cone(0, 1.85, .05, .14, .35, '#ffb800', { seg: 5 }); for (const s of [-1, 1]) { p.ball(s * .19, 1.55, .52, .07, '#2b2140', { seg: 6 }); p.ball(s * .6, .7, 0, .3, '#ffc21f', { seg: 7, sz: 1.3, sy: .8 }); p.ball(s * .28, .06, .5, .22, '#ff8a3d', { seg: 6, sy: .4 }); } }];
  const binDraw = { do: p => p.at(0, 0, -1.9, 0, q => crate(q, '#ff5d5d', true)), vang: p => p.at(0, 0, -1.9, 0, q => crate(q, '#ffd23f', true)), hop: p => p.at(0, 0, -1.9, 0, q => crate(q, '#6cb8ff', true)),
    gio: p => { p.cyl(0, 0, -1.9, .9, 1.3, '#d9a05b', { r2: 1.2, seg: 12, open: true }); p.cyl(0, .9, -1.9, 1.16, .2, '#b8743c', { r2: 1.22, seg: 12 }); p.ring(0, 1.2, -1.9, 1.05, .1, '#b8743c', { seg: 16 }); },
    ghe: p => { p.box(0, .95, -1.9, 1.9, .24, 1.7, '#ff8fb0'); p.box(0, 1.1, -2.65, 1.9, 1.5, .22, '#ff8fb0'); for (const x of [-.8, .8]) for (const z of [-2.6, -1.2]) p.box(x, 0, z, .2, 1, .2, '#c98a4b'); } };

  const css = 'background:#fff7c9;border:6px solid #2b2140;border-radius:14px;box-shadow:0 8px 0 rgba(43,33,64,.55);padding:10px 30px 12px;font-size:46px;font-weight:900;line-height:1.2;color:#2b2140;text-align:center;white-space:nowrap;position:absolute;left:0;top:0;transform:translateX(-50%) rotate(-1deg)';

  C.mission({ id: 'docnhan', kid: 'bum', area: 'tv', skill: 'tv.cau', title: 'Quản gia tí hon', icon: '📝', giver: 'nhome', total: [5, 6, 6],
    story: h => [`${h} ơi, nhà mình bừa quá!`, 'Con làm quản gia tí hon, theo đúng giấy bà ghi nhé.'],
    end: 'Nhà sạch rồi, lại có thêm bạn mèo Len. Cám ơn quản gia của bà!',
    steps: async (m, lv) => {
      const B = C.blocks.home, X = B.x, Z = B.z, n = [5, 6, 6][lv - 1] - 1, px = i => -9.6 + i * 3.4 + (i > 2 ? 2.2 : 0), HX = X + 10.2, HZ = Z + .4;
      const piles = Array.from({ length: n }, (_, i) => m.prop(mess(i), X + px(i), 0, Z + .2)), balls = []; let done = 0;
      const box = m.prop(p => p.part(0, 0, 0, q => crate(q, '#a98bf0', true), (g, t) => { const k = Math.max(0, Math.sin(t * 1.3)) ** 6; g.rotation.z = Math.sin(t * 26) * .05 * k; g.position.y = k * .12; }), HX, 0, HZ), top = m.prop(lid, HX, 1.65, HZ, { shadow: false });
      // mẩu giấy treo trên sân
      let slip = null; const note = (html, y = 7) => { if (slip) slip.remove(); slip = html ? m.label(`<div style="width:0;height:0;position:relative"><div style="${css}">${html}</div></div>`, { x: X, y, z: Z + 1 }, { far: 300, min: .9, max: .9 }) : null; };
      // xong một việc: đống bừa biến thành chậu hoa, và lộ ra một cuộn len
      const tidy = async () => { note(null); const i = done++; piles[i].remove(); const f = m.prop(pot(i), X + px(i), 0, Z + .2, { s: .01 }); G.sfx('star'); await m.tween(500, u => f.g.scale.setScalar(.01 + u * 1.1)); balls.push(m.prop(wool, X + px(i) + 1.3, 0, Z + 1.3)); await m.say(CLUE[i]); };

      const UP = { y: 5.4 };                                                // hạ sân xuống một chút để mẩu giấy không đè lên các bảng
      const doSort = async () => {
        const things = pick(THINGS, 3), B0 = lv === 1 ? BIN1 : BIN2, order = lv === 1 ? G.shuffle([0, 1, one([0, 1])]) : G.shuffle([0, 1, 2]);
        const items = things.map((x, i) => { const b = B0[order[i]], rest = G.shuffle(B0.filter(k => k !== b)), no = lv === 3 ? rest[0] : null; return { html: x.e, bin: b.id, no, e: x.e, t: lv === 1 ? [S1(x, b)] : no ? [dont(x, no), i === 1 ? dont(x, rest[1]) : b.put(x.n)] : [b.put(x.n)], show: lv === 1 ? `${x.e} Cất ${x.n} vào <span style="background:${b.c};border-radius:12px;padding:0 12px">${b.n}</span>.` : null }; });
        await m.sort({ key: `cat-${lv}`, label: ['Cất đồ vào hộp đỏ, hộp vàng', 'Cất đồ: vào hộp, vào giỏ, lên ghế', 'Cất đồ theo câu có chữ "đừng"'][lv - 1], bins: B0.map(b => ({ id: b.id, html: `<span style="font-size:46px">${b.n}</span>`, build: binDraw[b.id], n: b.n, no: b, ...(b.c ? { color: b.c } : {}) })), items, gap: 7.4, shot: UP,
          ask: lv === 3 ? [P.sort, P.sort3] : P.sort, show: async it => { note(it.show || it.t.join('<br>'), 8.4); await m.say(it.t); }, explain: (it, b) => [onlyChoose(b), ...it.t],
          placed: async (it, api) => { api.bins[B0.findIndex(b => b.id === it.bin)].insertAdjacentHTML('beforeend', `<span style="font-size:44px">${it.e}</span>`); await m.nap(500); } });
      };
      const doCollect = async () => {
        let t, items, exp;
        if (lv === 1) { const [x, a, b] = pick([...WEAR, ...TOYS.slice(0, 2)], 3); t = [pickAll(x.s)]; items = [x, x, x, a, a, b].map(k => ({ html: k.e, ok: k === x, k })); exp = it => [itIs(it.k), ...t]; note(`${x.e} ${t[0]}`); }
        else { const c = one(CATS), no = one(c.list), w = pick(WEAR, 2); t = [pickAll(c.n), pickNot(no.s)]; items = [...c.list, no, ...w].map(k => ({ html: k.e, ok: c.list.includes(k) && k !== no, k })); exp = it => (it.k === no ? [itIs(no), pickNot(no.s)] : [notCat(it.k, c), pickAll(c.n)]); note(t.join('<br>')); }
        await m.collect({ key: `nhat-${lv}`, label: lv === 1 ? 'Nhặt đúng thứ trong câu' : 'Nhặt cả nhóm, trừ một thứ', items, ask: [P.col, ...t], explain: exp });
      };
      const doCount = async () => {
        const c = one(CROP), a = lv === 1 ? one([2, 3, 4]) : one([5, 6, 7, 8]), t = pickN(a, c); note(lv === 1 ? `${c.e} Hái <span style="color:#d6336c">${N[a]}</span> (${a}) quả ${c.n}.` : t);
        await m.count({ key: `hai-${lv}`, label: `Hái ${a} quả theo câu`, n: a, item: { html: c.e, icon: c.e }, ask: [P.cnt, t], explain: g => [`Con hái ${N[g]} quả.`, t], after: P.enough });
      };
      const doCountTwo = async () => {
        const c = one(CROP), a = one([3, 4, 5]), b = one([2, 3]), t = [pickN(a, c), more(b)]; note(t.join('<br>'));
        await m.count({ key: 'hai-3', label: `Hái ${a} quả rồi thêm ${b} quả`, n: a + b, item: { html: c.e, icon: c.e }, ask: [P.cnt, ...t], explain: g => [`Con hái ${N[g]} quả.`, P.add, ...t], after: [`${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, P.enough] });
      };
      const doFar = async () => {
        const pl = lv === 1 ? pick(PLACE.slice(0, 3), 2) : pick(PLACE, 3), go = pl.slice(0, lv === 1 ? 1 : 2);
        if (lv > 1) await m.ride('buggy', { say: P.ride });
        await m.sort({ key: `giao-${lv}`, label: lv === 3 ? 'Giao bánh theo câu tả nơi đến' : 'Giao bánh tới nơi ghi trong câu', bins: G.shuffle(pl).map(p => ({ y: 6.6, id: p.id, at: p.id, html: `${C.blocks[p.id].icon}<small>${p.n}</small>`, p })),
          items: go.map(p => { const t = bring(lv === 3 ? p.r : p.n); return { bin: p.id, p, t, html: `<div style="text-align:center;font-size:34px;line-height:1.15">🧁 ${t.replace(' tới ', '<br>tới ')}</div>` }; }),
          ask: P.far, show: it => m.say(it.t), explain: (it, b) => [here(b.p), it.t],
          placed: async it => { const w = C.who(it.p.npc); if (w) w.anim = 'cheer'; await m.say(P.yum, w ? it.p.npc : undefined); if (w) w.anim = 'idle'; } });
        if (lv === 1) await m.go('home', { say: P.back, icon: '🏡' }); else { await m.go({ x: X - 9.5, z: Z + 16.5 }, { say: P.back, icon: '🏡', r: 3.5 }); m.unride(); await m.walk(X - 2, Z + 12); }     // xe đỗ ở mép sân, không chắn sân
      };
      const doMake = async () => {
        const all = [0, 1, 2], a = one(all), s = one(all), b = lv === 3 ? one(all.filter(x => x !== a)) : null, s2 = one(all.filter(x => x !== s)), t = lv === 2 ? put(a, s) : two(a, s, b, s2); note(lv === 2 ? t : t.replace(', ', ',<br>'));
        let st, g = [], api = null, desk; const show2 = lv === 3 ? G.shuffle([a, b]) : null;
        // L2: cur = [bạn, chỗ]; L3: chỗ của từng bạn
        const start = () => { st = lv === 2 ? { d: (a + 1) % 3, s: (s + 1) % 3 } : { [a]: (s + 1) % 3, [b]: (s2 + 1) % 3 }; };
        const at = (d, k, side) => [k === 2 ? 4.3 + (side > 0 ? 1.7 : 0) : side * 1.1, k === 0 ? 2.7 : 0, k === 1 ? -3 : k === 0 ? -3.6 : -3];
        const draw = () => { g.forEach(x => x.remove()); g = []; const add = (d, k, side) => { const [x, y, z] = at(d, k, side); g.push(api.prop(DOLLS[d], x, y, z, { shadow: k !== 0 })); }; if (lv === 2) add(st.d, st.s, 0); else show2.forEach((d, i) => add(d, st[d], i ? 1 : -1)); };
        const bad = () => { if (lv === 2) return st.d === a && st.s === s ? null : st.d !== a ? [holding(st.d), t] : [isAt(a, st.s), paper(a, s)]; const d = [a, b].find(x => st[x] !== (x === a ? s : s2)); return d == null ? null : [isAt(d, st[d]), paper(d, d === a ? s : s2)]; };
        const FACE = ['🧸', '🐰', '🦆'], pad = (x, html, f) => api.pad(x, 1.4, html, () => { f(); draw(); }, { y: 2.2 }); start();
        await m.make({ key: `xep-${lv}`, label: lv === 2 ? 'Xếp thú bông: trên, dưới, cạnh bàn' : 'Xếp hai thú bông theo câu dài', build: k => { api = k; desk = api.prop(table, 0, 0, -3.6);
          if (lv === 2) { pad(-7.4, '🔄<small>đổi bạn</small>', () => { st.d = (st.d + 1) % 3; }); pad(7.4, '↕️<small>đổi chỗ</small>', () => { st.s = (st.s + 1) % 3; }); } else show2.forEach((d, i) => pad(i ? 7.4 : -7.4, `${FACE[d]}<small>đổi chỗ</small>`, () => { st[d] = (st[d] + 1) % 3; })); draw(); },
          check: () => bad() || true, reset: () => { start(); draw(); }, wrong: () => { start(); if (lv === 2) st.d = a; else st[a] = s; draw(); }, solve: async fast => { if (lv === 2) { st.d = a; draw(); if (!fast) await m.nap(900); st.s = s; } else { st[a] = s; draw(); if (!fast) await m.nap(900); st[b] = s2; } draw(); if (!fast) await m.nap(700); },
          ask: [P.make, t], explain: r => r, shot: { y: 2.4, dist: 21, pitch: .55 }, okAt: [9, 5.6], after: P.tea });
        g.forEach(x => x.remove()); desk.remove();
      };
      const doWords = async () => {
        const w = one(SENT), got = [], row = () => note('✂️ ' + w.map((x, i) => (got[i] ? x : '<span style="display:inline-block;width:90px;border-bottom:7px solid #b9a96a">&nbsp;</span>')).join('&nbsp; ') + (got.length === 4 ? '.' : ''), 8.4); row();
        await m.order({ key: 'ghep-' + SENT.indexOf(w), label: full(w), items: w.map((x, i) => ({ html: x, pos: i, x })), shot: UP, gap: 5.2, ask: [P.word, full(w)], explain: (it, i) => [chose(it.x), P.hear, full(w), tiengLa(w, i)], placed: async (it, i) => { got[i] = 1; row(); }, after: [full(w), P.wordOk] });
      };
      const doJobs = async () => {
        const [a, b, c] = pick(JOB, 3), t = [one([before, after])(a, b), last(c)]; note(t.join('<br>'), 8);
        await m.order({ key: 'thutu', label: `${a.n}, ${b.n}, ${c.n}`, items: [a, b, c].map((x, i) => ({ y: 1.7, html: `${x.e}<small>${x.n}</small>`, pos: i, x })), shot: UP, ask: [P.job, ...t], explain: (it, i) => (i ? [isLast(c), then(a, b)] : it.x === c ? [isLast(c), ...t.slice(0, 1)] : [t[0], first(a)]), after: then(a, b) });
      };

      for (const f of [[doSort, doCollect, doCount, doFar], [doSort, doCount, doFar, doMake, doWords], [doSort, doCollect, doCountTwo, doFar, doJobs]][lv - 1]) { await (lv === 3 && f === doCollect && Math.random() < .5 ? doMake : f)(); await tidy(); }

      // ---- đi theo len, mở hộp bí mật
      await m.go({ x: HX - 2.6, z: HZ + 2.2 }, { say: P.trail, icon: '🧶', r: 2.6 });
      m.freeze(true); m.shot({ x: HX - 1, z: HZ + .5, y: 1.8, yaw: 0, dist: 11, pitch: .32 }); await m.say(P.who);
      const r = lv === 1 ? one([0, 2]) : one([0, 1, 2]), hat = lv === 3 ? Math.random() < .5 : false; let cat = m.prop(kitty({}), HX, .1, HZ, { shadow: false, s: 1.1 });
      G.sfx('star'); await Promise.all([top.move(HX + 2.4, 0, HZ - .6, 700, 2.4), cat.move(HX, .95, HZ, 700, 2.2)]); await m.say(P.meo, null); await m.say(P.aha); await m.nap(300);
      // mèo trốn tìm: hộp ra giữa sân
      const cx = X + (lv === 3 ? 10 : 8.3), cz = Z + 11, H = [[0, .75, 0], [0, 1.98, 0], [-2.5, 0, .2]][r]; cat.remove(); box.remove(); top.remove();
      const hide = [m.prop(p => crate(p, '#a98bf0', r === 0), cx, 0, cz)]; if (r) hide.push(m.prop(lid, cx, 1.65, cz, { shadow: false })); cat = m.prop(kitty({ hat }), cx + H[0], H[1], cz + H[2], { shadow: r === 2, s: 1.1 }); m.shot(null); m.freeze(false);
      const op = (lv === 1 ? [0, 2] : [0, 1, 2]).map(k => ({ ok: k === r, k, h: hat, t: lv === 3 ? cat2(k, hat) : cat1(k) }));
      if (lv === 3) { const wrongs = op.filter(o => !o.ok); wrongs[0] = { ok: false, k: r, h: !hat, t: cat2(r, !hat) }; op.splice(0, 3, op.find(o => o.ok), ...wrongs); }
      const list = G.shuffle(op); list.forEach(o => { o.dom = G.el('div', 'CT-c', `<span style="font-size:${lv === 3 ? 30 : 36}px;text-align:center;line-height:1.15">${o.t.replace(' ngồi ', ' ngồi<br>').replace(' và ', '<br>và ')}</span>`); });
      await m.choose({ key: `meo-${lv}`, label: 'Câu nào đúng về mèo', options: list, gap: lv === 3 ? 8.8 : 8, shot: { x: X + .6, dist: 22 },
        ask: async () => { await m.say(P.cat); for (const o of list) { o.dom.style.outline = '10px solid #ffd23f'; try { await m.say(o.t); } finally { o.dom.style.outline = ''; } } }, explain: o => [o.t, o.k !== r ? seeAt(r) : seeHat(hat)], after: P.found });

      // ---- phần thưởng: mèo Len có khăn và ổ ấm trước cổng nhà
      m.freeze(true); [cat, ...hide, ...balls].forEach(b => b.remove()); const nx = X - 5, nz = Z + 4.6;
      m.prop(p => { p.cyl(0, 0, 0, 1.9, .5, '#d9a05b', { r2: 2.1, seg: 18 }); p.cyl(0, .4, 0, 1.75, .2, '#ffd0dc', { seg: 18 }); for (const s of [-1, 1]) { p.cyl(s * 2.5, 0, -1, .13, 4.6, '#fffaf0', { seg: 7 }); p.ball(s * 2.5, 4.7, -1, .26, '#ffd23f', { seg: 7 }); } for (let i = 0; i < 7; i++) p.cone(-2.1 + i * .7, 3.72 - Math.sin((i + .5) / 7 * PI) * .3, -1, .28, .6, ['#ff7aa2', '#ffd23f', '#7ad7f0', '#8fe07a'][i % 4], { seg: 4, rx: PI }); p.sign(0, 3.75, -1, 'NHÀ CỦA LEN', { w: 3.8, h: .8, bg: '#ff8fb0', fg: '#ffffff' }); }, nx, 0, nz);
      const len = m.prop(kitty({ scarf: true }), nx + 5, 0, nz + 1.6, { s: 1.35 }); m.prop(wool, nx + 2.9, 0, nz + 1);
      if (!C.auto || C.auto === 'walk') await m.walk(nx - 3.6, nz + 2.4); m.shot({ x: nx + .6, z: nz + .6, y: 2.1, yaw: 0, dist: 12.5, pitch: .3 }); await m.say(P.scarf); await len.move(nx, .6, nz + .1, 900, 2.6); G.sfx('star'); await m.say(P.name); m.freeze(false);
    },
    lines: () => {
      const L = [...Object.values(P), ...CLUE], all = [0, 1, 2];
      THINGS.forEach(x => { BIN1.forEach(b => L.push(S1(x, b))); BIN2.forEach(b => L.push(b.put(x.n), dont(x, b))); }); [...BIN1, ...BIN2].forEach(b => L.push(onlyChoose(b)));
      const things = [...WEAR, ...TOYS, ...FRUIT]; things.forEach(x => L.push(itIs(x), pickAll(x.s), pickNot(x.s))); CATS.forEach(c => { L.push(pickAll(c.n)); WEAR.forEach(x => L.push(notCat(x, c))); });
      CROP.forEach(c => [2, 3, 4, 5, 6, 7, 8].forEach(n => L.push(pickN(n, c)))); [2, 3].forEach(b => { L.push(more(b)); [3, 4, 5].forEach(a => L.push(`${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`)); }); for (let g = 1; g <= 14; g++) L.push(`Con hái ${N[g]} quả.`);
      PLACE.forEach(p => L.push(bring(p.n), bring(p.r), here(p)));
      all.forEach(d => { L.push(holding(d)); all.forEach(s => { L.push(put(d, s), isAt(d, s), paper(d, s)); all.forEach(e => all.forEach(t => { if (e !== d && t !== s) L.push(two(d, s, e, t)); })); }); });
      SENT.forEach(w => { L.push(full(w)); w.forEach((x, i) => L.push(chose(x), tiengLa(w, i))); });
      JOB.forEach(c => L.push(last(c), isLast(c), first(c))); pairs(JOB).forEach(([a, b]) => L.push(before(a, b), after(a, b), then(a, b)));
      all.forEach(r => L.push(cat1(r), cat2(r, true), cat2(r, false), seeAt(r))); L.push(seeHat(true), seeHat(false));
      return [...new Set(L)];
    } });
})();

