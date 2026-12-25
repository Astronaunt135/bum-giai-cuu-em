// Nhiệm vụ "Heo Đất ham ăn tiền" (g_tien), thay q_tien, q_tienviet, q_chiadeu, q_nua. Bum mở sạp cùng một chú Heo Đất khổng lồ:
// heo hắt xì bay tiền (nhận tờ tiền Việt), trả tiền và thối tiền cho heo ăn, cưa đôi ổ bánh cho hai sư tử sinh đôi, cưỡi heo tới tiệc,
// chất bánh đều lên đầu các bạn quái, mua quà bằng xu, chia đôi tiền công. Bụng heo kêu leng keng vì có hai bé heo con ở trong.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, K = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1), sum = a => a.reduce((x, y) => x + y, 0), seq = n => Array.from({ length: n }, (_, i) => i);
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], quiet = p => { if (p && p.catch) p.catch(() => {}); };
  Object.assign(G.learn.SKILLS, { 'toan.tienviet': 'Nhận tiền Việt Nam', 'toan.chiadeu': 'Chia đều, gộp các nhóm bằng nhau' });

  // ---------- câu của bốn trò cũ (nguyên văn, đã có giọng)
  const X = n => `${N[n]} nghìn.`, XU = n => `${N[n]} xu.`;
  const V = {      // q_tienviet
    which: 'Con đưa tờ tiền nào?', chose: 'Con chọn tờ', look: 'Con nhìn số đứng trước dấu chấm nhé.', blue: 'Hai tờ xanh gần giống nhau. Con nhìn kỹ số nhé.', know: 'Con biết vì con đọc số trên tờ tiền.',
    wind: 'Gió thổi bay tiền rồi! Con nhặt hết các tờ', here: 'Đây là tờ', all: 'Tất cả là', pileIs: 'Chồng này có', many: 'Nhiều tờ chưa chắc đã nhiều tiền.', moreWhy: 'Con biết vì con cộng tiền, không đếm số tờ.',
    pay: 'Con đặt đúng số tiền vào khay nhé.', tray: 'Trong khay có', less: 'Như vậy còn thiếu tiền.', over: 'Như vậy là thừa tiền.', lots: 'Nhiều quá, hơn hai mươi nghìn rồi!', tip: 'Con đặt tờ lớn trước, rồi thêm tờ nhỏ.', payWhy: 'Con biết vì cộng các tờ lại vừa bằng giá.',
    order: 'Con xếp từ ít tiền đến nhiều tiền nhé.', orderNo: 'Con tìm chồng ít tiền nhất còn lại.', gave: 'Khách đưa', back: 'Con thối lại tiền thừa cho khách nhé.', on: 'Mình đếm tiếp từ giá, tới số khách đưa.', backWhy: 'Con biết vì giá cộng tiền thừa bằng tiền khách đưa.',
    end: 'Phiên chợ vui quá! Con nhận tiền và trả tiền giỏi lắm!',
  };
  const T = {      // q_tien
    pay: 'Con đưa đúng số tiền vào khay nhé.', inBag: 'Túi này có', more: 'Như vậy là thừa tiền.', lots: 'Nhiều quá, hơn hai mươi xu rồi!', each: 'Con đếm từng đồng xu, tới đúng giá thì dừng nhé.', big: 'Con bắt đầu từ xu to nhất, rồi đếm tiếp nhé.', just: 'Vừa đủ tiền rồi!',
    buy: 'Món nào giá vừa đúng bằng số tiền này?', dear: 'Món con chọn đắt hơn số tiền này.', cheap: 'Mua món con chọn thì vẫn thừa tiền.', picked: 'Món con chọn giá',
    few: 'Con trả đúng giá, mà dùng ít đồng xu nhất nhé.', fewer: 'Đúng tiền rồi. Nhưng vẫn có cách dùng ít đồng xu hơn.', swap: 'Con chọn trước đồng xu to nhất mà không quá giá nhé.', only: 'Chỉ cần',
  };
  const D = {      // q_chiadeu
    hi: h => `${h} ơi, các bạn quái muốn chia bánh công bằng!`, give: 'Con chạm vào bạn để đưa một cái bánh.', rest: 'Bánh thừa thì để lại trên khay.', left: 'Trên khay vẫn còn bánh để chia.', uneven: 'Có bạn được ít bánh hơn kìa.', turn: 'Mình đưa lần lượt, mỗi bạn một cái.', know: 'Con biết vì bạn nào cũng bằng nhau.',
    move: 'Con chuyển một cái bánh để các bạn bằng nhau.', most: 'Bạn này nhiều bánh nhất.', least: 'Bạn này ít bánh nhất.', fixed: 'Bây giờ bạn nào cũng bằng nhau.',
  };
  const H = {      // q_nua
    look: 'Con nhìn đường cắt nhé.', big: 'Phần này to, phần kia nhỏ. Như vậy chưa công bằng.', half: 'Hai phần bằng nhau. Mỗi phần là một nửa.', rows: 'Mình xếp bánh thành hai hàng bằng nhau nhé.', row: 'Con đếm xem mỗi hàng có mấy cái bánh.', twice: 'Hai nửa ghép lại thì được cả nhóm.', know: 'Con biết vì hai phần bằng nhau.',
  };
  const have = n => `Có ${N[n]} cái bánh.`, friends = k => `Mình chia đều cho ${N[k]} bạn.`, got = q => `Mỗi bạn được ${N[q]} cái.`, rem = r => `Còn thừa ${N[r]} cái.`, only = n => `${N[n]} đồng xu.`;
  const halfQ = n => `Một nửa của ${N[n]} là mấy?`, halfA = n => `Một nửa của ${N[n]} là ${N[n / 2]}.`, pairA = n => `${cap(N[n / 2])} và ${N[n / 2]} là ${N[n]}.`, chose = n => `Con chọn ${N[n]}.`;

  // ---------- câu mới của truyện
  const M = {
    job: 'Con mở sạp cùng bạn Heo Đất nhé?', heo: 'Ụt ịt! Tớ là Heo Đất. Tớ thích ăn tiền lắm!', no: 'Ợ! Bụng tớ kêu leng keng rồi!', cua: 'Của tớ! Của tớ!', cat: 'Con cắt cho mỗi bạn đúng một nửa nhé.', day: 'Con đẩy cái cưa tới đúng chỗ cần cắt.',
    ride: 'Lên lưng tớ nào! Mình chở bánh tới tiệc nhé!', gift: 'Mình mua quà cho bé quái nhé.', wage: 'Tớ trả tiền công. Hai anh em chia đôi nhé.', both: 'Cả hai phần là mấy xu?',
    rung: 'Ối! Bụng tớ nhột quá! Cái gì ở trong thế?', con: 'Thì ra là hai bé heo con! Ụt ịt!', nuoi: 'Mỗi bạn nuôi một bé, để dành tiền nhé!',
  };
  const halfIs = n => `Một nửa là ${N[n]} xu.`;

  // ---------- kho số của trò cũ
  const WIND = { 1: [[1, 3], [2, 3], [5, 3]], 2: [[5, 3], [10, 2]] };
  const ORD = [[[1, 1, 1], [2, 2], [5]], [[2, 2, 2], [5, 2], [10]], [[2, 2, 2, 2], [10], [5, 5, 2]], [[1, 1, 1, 1], [5], [2, 2, 2]], [[5, 2, 1, 1], [10, 5], [20]]];
  const BACK = [[5, 3], [5, 2], [10, 7], [10, 6], [10, 8], [10, 5], [20, 17], [20, 16], [20, 18], [20, 15]];
  const CHIA = { 1: [[4, 2], [6, 2], [6, 3]], 2: [[7, 2], [7, 3], [10, 3], [9, 4], [8, 4]] }, CHUYEN = [[3, 3], [3, 4], [4, 3], [4, 4]];
  const BUY = [[5, 2, 1], [5, 5, 1], [10, 2, 2], [5, 2, 2], [10, 5, 1]], FEW = [6, 7, 11, 12, 15, 8, 13, 16, 17], NUA = { 2: [6, 8, 10, 12], 3: [14, 16, 18] }, NGUOC = [4, 6, 7, 8];
  const least = g => { let k = 0; for (const v of [10, 5, 2, 1]) while (g >= v) { g -= v; k++; } return k; };

  // ---------- tờ tiền và đồng xu (màu và số của trò cũ)
  const COL = { 1: ['#b995dc', '#e6d6f6'], 2: ['#b98563', '#ecd3bf'], 5: ['#5f9fae', '#cbe5ea'], 10: ['#c3b840', '#f3eeb0'], 20: ['#3f86e8', '#c5defd'] }, INK = { 1: '#4d2377', 2: '#5a2d12', 5: '#0f4653', 10: '#59330b', 20: '#0c3a86' };
  const noteSvg = v => `<svg viewBox="0 0 200 110"><rect width="200" height="110" fill="${COL[v][0]}"/><rect x="10" y="10" width="180" height="90" rx="12" fill="${COL[v][1]}"/><path transform="translate(-98 1) scale(.72)" d="M168 21l3.500 7 7.500 1-5.500 5.300 1.300 7.700-6.800-3.600-6.800 3.600 1.300-7.700-5.500-5.300 7.500-1z" fill="#ffd23f" stroke="${K}" stroke-width="1.500"/><text x="100" y="${v > 9 ? 76 : 77}" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-size="${v > 9 ? 49 : 58}" font-weight="900" fill="${INK[v]}">${v}.000</text></svg>`;
  const note = (v, w = 2.7) => p => { const h = w * .55; p.box(0, .22, -.05, w + .14, h + .14, .06, K, { rx: -.3, flat: 1 }); p.sign(0, .28, .01, noteSvg(v), { w, h, rx: -.3 }); };
  const XC = { 1: ['#c9784c', '#f0b48c'], 2: ['#8fa2b8', '#dfe8f1'], 5: ['#3fa877', '#aeeccd'], 10: ['#eda31c', '#ffe38a'] }, XR = { 1: .68, 2: .75, 5: .84, 10: .94 };
  const coinSvg = v => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${XC[v][0]}"/><circle cx="50" cy="50" r="33" fill="${XC[v][1]}"/>${seq(v).map(i => { const a = (i / v - .25) * 2 * PI; return `<circle cx="${(50 + 41 * Math.cos(a)).toFixed(1)}" cy="${(50 + 41 * Math.sin(a)).toFixed(1)}" r="4.600" fill="#fff" stroke="${K}" stroke-width="1.500"/>`; }).join('')}<text x="50" y="${v > 9 ? 66 : 68}" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-size="${v > 9 ? 46 : 54}" font-weight="900" fill="${K}">${v}</text></svg>`;
  const coin = (v, k = 1) => p => { const r = XR[v] * k; p.cyl(0, r + .24, -.09, r + .06, .16, K, { rx: PI / 2, seg: 20 }); p.sign(0, .26, .085, coinSvg(v), { w: r * 2, h: r * 2 }); };

  // ---------- Heo Đất: đất nung hồng, hoa vàng, khe bỏ tiền trên lưng. Mặt hướng nam
  const heoDat = (c = '#ff6b81', c2 = '#ffb3c0') => p => {
    p.ball(0, 1.72, 0, 1.42, c, { seg: 20, sy: .92, sz: 1.14 }); p.ball(0, 1.42, .25, 1.24, c2, { seg: 14, sy: .8, sz: 1.08 });
    for (const x of [-1, 1]) for (const z of [-1, 1]) { p.cyl(x * .72, 0, z * .78, .36, .85, c, { seg: 10, r2: .42 }); p.cyl(x * .72, 0, z * .78, .385, .2, '#ffd23f', { seg: 10 }); }
    p.cyl(0, 1.8, 1.35, .56, .5, c2, { rx: PI / 2, seg: 16, r2: .5 }); p.ring(0, 1.8, 1.82, .5, .06, '#ffd23f', { seg: 16 }); for (const s of [-1, 1]) p.ball(s * .19, 1.8, 1.86, .12, '#a8344f', { seg: 8, sy: 1.4, sz: .4 });
    for (const s of [-1, 1]) {
      p.ball(s * .56, 2.32, 1.18, .24, '#ffffff', { seg: 10 }); p.ball(s * .53, 2.33, 1.36, .13, K, { seg: 9 }); p.ball(s * .49, 2.4, 1.46, .045, '#ffffff', { seg: 5 }); p.ball(s * .92, 1.82, 1.08, .24, '#ff9fb2', { seg: 8, sz: .5 });
      p.cone(s * .82, 2.72, .45, .38, .72, c, { seg: 7, rz: -s * .45, rx: .3 }); p.cone(s * .82, 2.76, .55, .22, .5, c2, { seg: 6, rz: -s * .45, rx: .3 });
      p.at(s * 1.36, 1.75, -.15, s * PI / 2, q => { for (let i = 0; i < 6; i++) q.ball(Math.cos(i * 1.047) * .3, Math.sin(i * 1.047) * .3, .02, .19, '#ffd23f', { seg: 7, sz: .4 }); q.ball(0, 0, .08, .17, '#ffffff', { seg: 7, sz: .6 }); });
    }
    p.box(0, 1.28, 1.63, .42, .07, .1, '#a8344f'); p.soft(0, 2.94, -.12, 1.3, .14, .5, '#ffd23f', { b: .06 }); p.box(0, 3.05, -.12, 1.02, .05, .2, K, { flat: 1 });
    for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.2) * .2, 2 + Math.sin(i * 1.2) * .2, -1.55 - i * .07, .1, c, { seg: 6 });
  };

  // ---------- hàng hoá: tên đọc và khoảng giá của trò cũ
  const FOOD = {
    chuoi: ['Quả chuối', 2, 3, p => { for (let i = 0; i < 9; i++) { const a = PI * (1.1 + i * .1), r = i % 8 ? .3 - Math.abs(i - 4) * .025 : .13; p.ball(Math.cos(a) * 1.05, 1.35 + Math.sin(a) * 1.05, 0, r, i % 8 ? '#ffd92e' : '#8a5a34', { seg: 9 }); } }],
    keo: ['Cái kẹo', 1, 2, p => { p.ball(0, .8, 0, .62, '#ff5d86', { seg: 14 }); for (const s of [-1, 1]) p.cone(s * 1.25, .8, 0, .42, .75, '#ffd23f', { seg: 8, rz: s * PI / 2 }); p.ring(0, .8, .2, .52, .07, '#ffffff', { seg: 16 }); }],
    trung: ['Quả trứng', 3, 4, p => { p.ball(0, .95, 0, .7, '#fff0d8', { seg: 16, sy: 1.3 }); p.cyl(0, 0, 0, .55, .3, '#ff9f43', { seg: 12, r2: .7 }); }],
    kem: ['Cây kem', 5, 10, p => { p.cone(0, 1.25, 0, .55, 1.25, '#e2a457', { rx: PI, seg: 12 }); p.ball(0, 1.45, 0, .66, '#ffb3d1', { seg: 14 }); p.ball(0, 2.1, 0, .5, '#fff6d6', { seg: 12 }); p.ball(0, 2.62, 0, .17, '#e2403a', { seg: 8 }); }],
    ngo: ['Bắp ngô', 5, 10, p => { p.ball(0, 1.25, 0, .5, '#ffd23f', { seg: 12, sy: 2.2 }); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) p.ball(Math.sin(i * .52 - 1.3) * .5 * Math.sqrt(1 - ((j - 3) / 4.6) ** 2), .5 + j * .26, Math.cos(i * .52 - 1.3) * .5 * Math.sqrt(1 - ((j - 3) / 4.6) ** 2), .11, '#ffb52e', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .48, .7, 0, .42, '#5cc54a', { seg: 9, sy: 1.8, sz: .5, rz: -s * .3 }); }],
    bong: ['Bóng bay', 6, 12, p => { p.cyl(0, 0, 0, .03, 1.4, '#ffffff', { seg: 5 }); p.ball(0, 2, 0, .75, '#ff5d6c', { seg: 16, sy: 1.18 }); p.cone(0, 1, 0, .17, .24, '#ff5d6c', { seg: 7 }); p.ball(-.28, 2.35, .52, .13, '#ffffff', { seg: 7 }); }],
    mi: ['Bánh mì', 10, 18, p => { p.ball(0, .55, 0, .5, '#d9924a', { seg: 14 }); p.ball(0, .55, 0, 1.35, '#e2a457', { seg: 14, sy: .4, sz: .42 }); for (let i = -2; i <= 2; i++) p.soft(i * .42, .98 - i * i * .035, .1, .12, .1, .55, '#fff0cf', { b: .04, ry: .5 }); }],
    dua: ['Dưa hấu', 15, 20, p => { p.ball(0, 1, 0, 1, '#3fa552', { seg: 18 }); for (let i = 0; i < 7; i++) p.at(0, 1, 0, i * .9 - 2.7, q => { for (let j = -3; j <= 3; j++) q.ball(0, Math.sin(j * .36) * .97, Math.cos(j * .36) * .97, .13, '#1f6b34', { seg: 5 }); }); p.cyl(0, 1.95, 0, .07, .35, '#4d7a35', { seg: 6 }); }],
  };
  const fit = n => one(Object.keys(FOOD).filter(k => FOOD[k][1] <= n && n <= FOOD[k][2]));
  const mat = (p, x, y, z, r = .1) => { p.ball(x, y, z, r, K, { seg: 8 }); p.ball(x + r * .3, y + r * .35, z + r * .8, r * .35, '#ffffff', { seg: 5 }); };
  const TOY = {
    vit: ['Vịt nhựa', p => { p.ball(0, .62, 0, .8, '#ffd83d', { seg: 14, sy: .75, sz: .85 }); p.ball(.5, 1.45, 0, .52, '#ffd83d', { seg: 14 }); p.ball(1.02, 1.36, .05, .24, '#ff8a3c', { seg: 8, sy: .45 }); mat(p, .66, 1.58, .46); p.cone(-.72, .8, 0, .3, .55, '#ffd83d', { seg: 7, rz: .7 }); p.ball(-.1, .72, .62, .34, '#ffb52e', { seg: 8, sy: .6, sz: .4 }); }],
    bong: ['Quả bóng', p => { p.ball(0, .95, 0, .95, '#ffffff', { seg: 18 }); for (let i = 0; i < 6; i++) p.raw(new p.T.SphereGeometry(.97, 4, 10, i * PI / 3, PI / 6 * 1.1), 0, .95, 0, 1, 1, 1, ['#f0524f', '#ffd23f', '#4aa8ee'][i % 3]); p.ball(0, 1.88, 0, .2, '#ffffff', { seg: 8, sy: .4 }); }],
    robot: ['Rô bốt', p => { p.soft(0, .5, 0, 1.2, .95, .8, '#8fb7e8', { b: .15 }); p.soft(0, 1.5, 0, 1.3, .85, .85, '#8fb7e8', { b: .2 }); p.soft(0, 1.68, .4, 1, .46, .1, '#ffffff', { b: .04 }); for (const s of [-1, 1]) { mat(p, s * .25, 1.9, .5, .12); p.soft(s * .82, .6, 0, .3, .8, .3, '#5f86bd', { b: .1 }); p.soft(s * .3, 0, 0, .4, .52, .5, '#5f86bd', { b: .1 }); } p.cyl(0, 2.3, 0, .05, .3, K, { seg: 5 }); p.ball(0, 2.68, 0, .15, '#f0524f', { seg: 8 }); ['#ffd23f', '#58c43a', '#f0524f'].forEach((c, i) => p.ball(-.3 + i * .3, .95, .42, .1, c, { seg: 7 })); }],
    gau: ['Gấu bông', p => { p.ball(0, .75, 0, .72, '#c98a5a', { seg: 14 }); p.ball(0, .7, .42, .45, '#f3d3ac', { seg: 10, sz: .7 }); p.ball(0, 1.75, 0, .62, '#c98a5a', { seg: 14 }); p.ball(0, 1.6, .5, .26, '#f3d3ac', { seg: 9, sy: .8 }); p.ball(0, 1.68, .74, .09, K, { seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .48, 2.22, 0, .24, '#c98a5a', { seg: 9 }); mat(p, s * .24, 1.9, .55, .085); p.ball(s * .75, .95, .2, .26, '#c98a5a', { seg: 8, sy: 1.3 }); p.ball(s * .45, .22, .5, .3, '#c98a5a', { seg: 8 }); } }],
    oto: ['Ô tô', p => { p.soft(0, .38, 0, 2.6, .75, 1.3, '#f0524f', { b: .2 }); p.soft(-.1, 1.05, 0, 1.4, .7, 1.1, '#bfe8ff', { b: .2 }); p.box(-.1, 1.7, 0, 1.2, .1, 1, '#f0524f'); for (const x of [-.8, .8]) { p.cyl(x, .4, .55, .4, .22, K, { rx: PI / 2, seg: 14 }); p.cyl(x, .4, .74, .18, .08, '#ffffff', { rx: PI / 2, seg: 9 }); } p.ball(1.28, .8, .4, .14, '#ffe680', { seg: 7 }); }],
    thuyen: ['Thuyền buồm', p => { p.cyl(0, 0, 0, .8, .6, '#f0524f', { r2: 1.15, seg: 14 }); p.cyl(0, .5, 0, .08, 2, '#6b4a35', { seg: 7 }); p.raw(new p.T.ShapeGeometry(new p.T.Shape([[.1, 0], [1.1, 0], [.1, 1.6]].map(a => new p.T.Vector2(...a)))), 0, .8, .05, 1, 1, 1, '#ffffff', { flat: 1 }); p.raw(new p.T.ShapeGeometry(new p.T.Shape([[-.1, 0], [-.1, 1.35], [-.9, 0]].map(a => new p.T.Vector2(...a)))), 0, .8, .05, 1, 1, 1, '#ffd23f', { flat: 1 }); for (const x of [-.4, 0, .4]) p.ball(x, .32, .92 - Math.abs(x) * .15, .1, '#ffffff', { seg: 7 }); }],
  };
  const tag = (p, y, z, t, w = 2.7) => p.sign(0, y, z, t, { w, h: .95, bg: '#ffd23f', fg: K, frame: K });
  const crate = p => { p.box(0, 0, 0, 2.6, .9, 1.7, '#d99a55'); for (const y of [.1, .5]) p.box(0, y, .86, 2.6, .28, .06, '#f3c587', { flat: 1 }); };
  const goods = (b, t) => p => { crate(p); p.at(0, .9, 0, 0, b); p.cyl(1.55, 0, -.3, .07, 3.4, '#6b4a35', { seg: 6 }); p.cyl(-1.55, 0, -.3, .07, 3.4, '#6b4a35', { seg: 6 }); tag(p, 3.55, -.2, t, 3.3); };
  const khay = (w, d) => p => { p.box(0, 0, 0, w, .3, d, '#c98a4b', { top: '#e9c48c' }); for (const s of [-1, 1]) { p.box(0, .1, s * d / 2, w + .2, .36, .16, '#a9713c'); p.box(s * w / 2, .1, 0, .16, .36, d, '#a9713c'); } };

  // ---------- năm bạn quái, bánh tròn dẹt để chồng lên đầu
  const BODY = ['#8fd694', '#9fb8ff', '#ffc46b', '#d5a6ff', '#ff9d8a'];
  const quai = (i, k = 1) => p => p.at(0, 0, 0, 0, q => {
    const c = BODY[i % 5]; q.cyl(0, 0, 0, .95, 1.15, c, { r2: .88, seg: 16 }); q.ball(0, 1.15, 0, .88, c, { seg: 16 });
    if (i % 2) { q.ball(0, 1.42, .68, .36, '#ffffff', { seg: 12 }); mat(q, 0, 1.42, 1, .16); } else for (const s of [-1, 1]) { q.ball(s * .34, 1.42, .66, .27, '#ffffff', { seg: 10 }); mat(q, s * .32, 1.42, .9, .12); }
    q.ball(0, .86, .82, .32, '#7a2440', { seg: 10, sy: .7, sz: .4 }); q.box(-.1, .92, .93, .13, .13, .05, '#ffffff'); q.ball(0, .72, .88, .16, '#ff7a9c', { seg: 7, sy: .5, sz: .5 });
    for (const s of [-1, 1]) { if (i % 5 === 0) q.cone(s * .74, 1.6, 0, .2, .6, '#fff3d6', { seg: 6, rz: -s * .7 }); else if (i % 5 === 1) { q.cyl(s * .72, 1.6, 0, .06, .5, c, { seg: 5, rz: -s * .6 }); q.ball(s * 1.03, 2.05, 0, .17, '#ffd23f', { seg: 7 }); } else if (i % 5 === 3) q.ball(s * .85, 1.72, 0, .32, c, { seg: 9, sz: .5 }); else q.cone(s * .78, 1.5, 0, .28, .45, i % 5 === 2 ? '#ff8a5c' : '#ffe14d', { seg: 5, rz: -s * 1 }); q.ball(s * .98, .72, .25, .22, c, { seg: 8 }); q.ball(s * .4, .08, .55, .3, c, { seg: 8, sy: .5 }); }
  }, k);
  const TOP = 1.98, CAO = .5, banh = p => { p.cyl(0, 0, 0, .5, .3, '#e08a3c', { r2: .58, seg: 12 }); p.ball(0, .3, 0, .6, '#ff8fbd', { seg: 12, sy: .32 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .57, .3, Math.sin(i * 1.047) * .57, .07, ['#ffffff', '#ffd23f'][i % 2], { seg: 5 }); };

  // ---------- ổ bánh dài: mức 1 bánh mì, mức 2, 3 dãy n cái bánh dính nhau. Vẽ từ khúc a tới khúc b, mép trái ở x = 0
  const CRUST = '#e2a457', CREAM = '#fff0cf';
  const oBanh = (lv, n, u, a, b) => p => {
    const L = (b - a) * u, r = lv === 1 ? .78 : Math.min(.78, u * .62);
    if (lv === 1) { p.cyl(.02, .8, 0, r, L - .04, CRUST, { rz: -PI / 2, seg: 16 }); for (const [on, x] of [[a > 0, 0], [b < n, L]]) if (on) p.cyl(x ? x - .05 : 0, .8, 0, r * .9, .08, CREAM, { rz: -PI / 2, seg: 16, flat: 1 }); else p.ball(x, .8, 0, r, CRUST, { seg: 14 }); for (let i = a; i < b; i++) p.soft((i - a + .5) * u, 1.46, .1, .18, .12, .8, CREAM, { b: .05, ry: .5 }); }
    else for (let i = 0; i < b - a; i++) { const c = ['#e2a457', '#eeb768'][(i + a) % 2]; p.ball((i + .5) * u, .62, 0, r, c, { seg: 14, sy: .95, sz: 1.1 }); p.ball((i + .5) * u, .62 + r * .72, 0, r * .55, '#ff9fc4', { seg: 9, sy: .5 }); p.ball((i + .5) * u, .62 + r * 1.02, 0, r * .17, '#e2403a', { seg: 6 }); }
  };
  const cua = p => { p.box(0, .1, 0, .1, .75, 3.6, '#dfe6f2'); for (let i = 0; i < 9; i++) p.cone(0, .12, -1.6 + i * .4, .16, .24, '#b8c3d6', { seg: 4, rx: PI }); p.soft(0, .05, 2.35, .3, .85, 1.1, '#ff5d5d', { b: .12 }); p.box(0, .3, 2.35, .34, .32, .5, '#fffaf0'); };
  const SU = c => ({ kind: 'lion', top: c, bottom: '#3f6fd8', color: '#ffc04d', hat: 'bow', hatColor: '#ff5d6c' });
  const KHACH = [{ kind: 'pig', top: '#5fb8f3', bottom: '#3f6fd8', hat: 'straw', hatColor: '#ff7aa2' }, { kind: 'rabbit', top: '#ff9f43', bottom: '#7a5fc0', glasses: true }, { kind: 'dog', top: '#7ed957', bottom: '#4b5d8c', hat: 'cap', hatColor: '#ff5d6c' }];

  async function steps(m, lv) {
    const B = C.blocks.market, Q = C.blocks.park, P = C.player, L1 = lv === 1; let fx = B.x, fz = B.z + 8, ai;      // ai: ai đang nói (cô Mèo ở chợ, Heo Đất ở tiệc)
    const noi = t => m.say(t, ai), scene = s => { if (!P.frozen) C.freeze(true); C.san = { x: fx, z: fz }; m.shot({ yaw: 0, pitch: .36, ...s }); }, tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const at = (x, z) => [fx + x, fz + z], prop = (b, x, y, z, o) => m.prop(b, fx + x, y, fz + z, o), hop = (r, h = .7, ms = 420) => m.tween(ms, u => { r.g.position.y = r.y0 + Math.sin(u * PI) * h; });
    const nguoi = (look, x, z, ry = 0) => { const r = prop(() => {}, x, 0, z, { ry }), v = C.villager(look), off = tick(t => v.pose(r.anim || 'idle', t)); r.g.add(v.g); r.di = async (tx, tz, ms = 1300) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(fx + tx - r.x, fz + tz - r.z); await r.move(fx + tx, 0, fz + tz, ms); r.anim = 'idle'; r.g.rotation.y = ry; }; r.bo = () => { off(); r.remove(); }; return r; };

    // người đi dạo tạm tránh khỏi sân chơi, xong thì hiện lại
    const tranh = new Set(); tick(() => { for (const n of C.W.npcs) if ((n.walk || n.viec) && n.id !== 'nmarket') { const gan = !!C.san && Math.hypot(n.x - C.san.x, n.z - C.san.z) < 16 && n.z > C.san.z - 5.5; if (gan && !n.hidden) { n.hidden = true; tranh.add(n); } else if (!gan && tranh.delete(n)) n.hidden = false; } }); m.clean(() => tranh.forEach(n => { n.hidden = false; }));

    // ---------- Heo Đất: ăn vào thì to dần
    let co = .8; const heo = prop(heoDat(), 0, 0, -5.4, { s: co, sr: 1.7 });
    const heoTo = (x, z, ry = 0) => { heo.x = fx + x; heo.z = fz + z; heo.y0 = .14; heo.g.position.set(heo.x, .14, heo.z); heo.g.rotation.set(0, ry, 0); };
    const nhai = async (k = 3, ms = 900) => { G.sfx('pop'); await m.tween(ms, u => { const w = Math.abs(Math.sin(u * PI * k)) * .1; heo.g.scale.set(co * (1 + w * .6), co * (1 - w), co * (1 + w * .6)); }); heo.g.scale.setScalar(co); };
    const an = async l => { await Promise.all(l.map((r, i) => m.nap(i * 110).then(() => { const x0 = r.g.position.x, y0 = r.g.position.y, z0 = r.g.position.z, s0 = r.g.scale.x; return m.tween(620, u => { r.g.position.set(x0 + (heo.x - x0) * u, y0 + (3 * co - y0) * u + Math.sin(u * PI) * 2.2, z0 + (heo.z - z0) * u); r.g.scale.setScalar(s0 * (1 - u * .6)); }); }))); l.forEach(r => { if (r.kill) r.kill(); else r.remove(); }); const c0 = co; co += .06; const c1 = co; co = c0; await nhai(); await m.tween(260, u => heo.g.scale.setScalar(c0 + (c1 - c0) * u)); co = c1; };
    const tien = (l, x, z, k = 1.6) => l.map((v, i) => prop(note(v, 2), x + (i - (l.length - 1) / 2) * k, .1, z, { shadow: false }));
    // xếp thành hai hàng để so hai nửa
    const nap = (l, k = 1.5) => Promise.all(l.map((r, i) => r.move(fx + ((i >> 1) - (l.length / 2 - 1) / 2) * k, 0, fz + (i % 2 ? 1.5 : -.4), 420, 1)));

    // ================= 1. Heo hắt xì, tiền bay khắp sân
    scene({ x: fx, z: fz - 4, y: 1.8, dist: 12.5, pitch: .26 }); quiet(m.walk(fx + 5, fz + .5)); const chao = m.say(M.heo, '🐷'); quiet(chao); await hop(heo, 1, 500); await hop(heo, .7, 420); await chao;
    const SP = G.shuffle([[-9.3, -2.2], [-4.7, -1.9], [4.7, -1.9], [9.3, -2.2], [-7, 2], [-2.9, .9], [2.9, .9], [7, 2]]), hat = async (l, dich) => {
      scene({ x: fx, z: fz - 2.6, y: 2.2, dist: 19, pitch: .42 }); quiet(m.walk(fx, fz + 5.4)); await m.tween(700, u => heo.g.rotation.x = -.28 * Math.sin(u * PI)); G.sfx('pop');
      const bay = l.map((v, i) => prop(note(v), 0, 2.6, -5.4, { shadow: false })); await Promise.all(bay.map((b, i) => { const [x, z] = dich[i]; return m.tween(850 + i * 60, u => { b.g.position.set(fx + x * u, .14 + 2.6 * (1 - u) + Math.sin(u * PI) * 4, fz - 5.4 + (z + 5.4) * u); b.g.rotation.z = (1 - u) * 6; }); })); return bay;
    };
    if (lv < 3) {
      const [v, c] = one(WIND[lv]), R = L1 ? [1, 2, 5, 10].filter(x => x !== v) : v === 5 ? [20, 20, 10, 2, 1] : [20, 20, 1, 5, 2], l = [...seq(c).map(() => v), ...R, ...(L1 ? [one(R)] : [])]; let t = 0; const nhat = [];
      (await hat(l, SP)).forEach(b => b.remove());
      await m.collect({ key: 'nhat-' + v, label: `Nhặt hết tờ ${v}.000`, skill: 'toan.tienviet', shot: { x: fx, z: fz - 1.2, y: 1.6, yaw: 0, dist: 22.5, pitch: .56 }, spots: l.map((_, i) => ({ x: fx + SP[i][0], z: fz + SP[i][1] })).sort(() => Math.random() - .5), items: l.map(x => ({ ok: x === v, v: x, build: note(x), y: 1.9 })),
        ask: () => noi([V.wind, X(v)]), explain: o => noi([V.here, X(o.v), v === 5 && o.v === 20 ? V.blue : V.look]), brief: o => noi([V.here, X(o.v)]), found: async o => { t += v; const r = m.prop(note(v), P.x, 2.4, P.z, { shadow: false }); nhat.push(r); quiet(r.move(fx + (nhat.length - 1 - (c - 1) / 2) * 3, 3.1 * co, fz - 5.4, 500, 2)); await noi(X(t)); }, after: async () => { await noi([V.all, X(t)]); await an(nhat); } });
    } else {
      const L = one(ORD), chong = a => p => p.at(0, 0, -1.9, 0, q => { const k = a.length > 2 ? 2 : 1, w = k > 1 ? 2.1 : 2.6, s = [...a].sort((x, y) => y - x), h = Math.ceil(a.length / k); q.box(0, 0, -.8, w * k + .5, h * (w * .55 + .2) + .5, .16, '#a9713c'); s.forEach((v, i) => q.at((k > 1 ? (i % 2 - .5) * (w + .16) : 0) * (k > 1 && i === s.length - 1 && !(i % 2) ? 0 : 1), .25 + (h - 1 - Math.floor(i / k)) * (w * .55 + .2), 0, 0, note(v, w))); });
      (await hat([5, 2, 1, 10, 1, 2, 5, 20], SP)).forEach(b => b.remove());
      heoTo(-9.4, 2, .9);
      await m.order({ key: 'xep-' + L.map(sum).join('-'), label: 'Xếp ít đến nhiều: ' + L.map(a => sum(a) + '.000').join(', '), skill: 'toan.tienviet', gap: 6.8, shot: { x: fx, z: fz - 1.4, y: 2.2, yaw: 0, dist: 19.5, pitch: .44 }, items: L.map((a, pos) => ({ a, pos, build: chong(a), y: 2 })), ask: () => noi(V.order), explain: o => noi([V.pileIs, X(sum(o.a)), V.orderNo]), brief: () => noi(V.orderNo), placed: o => noi(X(sum(o.a))), after: () => noi([V.many, V.moreWhy]) }); heoTo(0, -5.4);
      scene({ x: fx, z: fz - 4, y: 2, dist: 13, pitch: .3 }); await an(tien([5, 2, 10], 0, -2.6, 2.3));
    }

    // ================= đặt tiền vào khay. mode: pay (trả đúng giá n), back (thối lại, khách đưa paid), few (trả xu, ít đồng nhất)
    const dat = async (mode, n, vals, paid) => {
      const xu = mode === 'few', goal = paid ? paid - n : n, k = xu ? one(Object.keys(TOY)) : fit(n), ten = (xu ? TOY : FOOD)[k][0], Y = xu ? XU : X, ve = xu ? v => coin(v) : v => note(v), inn = []; let all = [];
      heoTo(-8.6, -5, .5); const kb = prop(khay(9.4, 2.9), -.6, 0, -4.7, { shadow: false }), hang = prop(goods(xu ? TOY[k][1] : FOOD[k][3], n + (xu ? ' xu' : '.000')), 7, 0, -5), khach = xu ? prop(quai(2, .62), 9.9, 0, -4.4) : nguoi(one(KHACH), 10.4, -5), to = paid ? prop(p => { note(paid, 2.6)(p); }, 10.4, 3.5, -5, { shadow: false }) : null;
      const cot = xu ? 5 : 4, cho = i => at(xu ? -4.2 + (i % 5) * 1.8 : -4.05 + (i % 4) * 2.3, i < cot ? -5.4 : -4), tot = () => sum(inn.map(s => s.v)), len = (s, ms = 380) => { if (inn.includes(s)) return; const [x, z] = cho(inn.length); s.off = true; inn.push(s); s.pad.g.scale.setScalar(xu ? .9 : .8); quiet(s.pad.move(x, .3, z, ms, 2)); }, xuong = s => { inn.splice(inn.indexOf(s), 1); s.pad.g.scale.setScalar(1); s.off = false; s.to(s.hx, s.hz); s.pad.y0 = .14; s.pad.g.position.set(s.hx, .14, s.hz); s.armed = true; }, reset = () => { while (inn.length) xuong(inn[inn.length - 1]); };
      const best = () => { let r = goal; return all.filter(s => s.v <= r && (r -= s.v, true)); }, it = least(goal), gia = [`${ten} giá`, Y(n)];
      const dem = async (l, dau) => { let t = 0; for (const s of l) { t += s.v; if (t > 20) return; quiet(m.tween(400, u => { s.pad.g.position.y = s.pad.y0 + Math.sin(u * PI) * .8; })); await noi(dau ? Y(t) : N[t]); } };
      await m.make({ key: `${mode}-${paid ? paid + '-' : ''}${n}`, label: { pay: `Trả đúng ${n}.000`, back: `Khách đưa ${paid}.000, mua ${n}.000, thối lại`, few: `Trả ${n} xu, ít đồng xu nhất` }[mode], skill: xu ? 'toan.tien' : 'toan.tienviet', okAt: [10.2, 3.6], shot: { z: -1.5, y: 2, dist: 23, pitch: .5 },
        build: a => { const w = Math.ceil(vals.length / 2), mix = G.shuffle(vals.map((v, i) => i)); all = vals.map((v, i) => { const j = mix[i], c = j % w, x = (c - (w - 1) / 2) * (w > 4 ? 3.3 : 4.1), z = j < w ? -1 : 1.9, s = a.pad(x, z, '', s => len(s), { build: ve(v), pad: false, r: 1.3, y: 1.9 }); s.v = v; s.hx = s.x; s.hz = s.z; return s; }); a.pad(-10.2, 3.6, '↩️', () => { if (inn.length) { xuong(inn[inn.length - 1]); } }, { color: '#ffb98a' }); },
        check: () => { const s = tot(); return s !== goal ? { s } : !xu || inn.length === it || { many: 1 }; }, reset,
        wrong: () => { reset(); if (xu) { const small = [...all].reverse(); for (let q = 1; q < 1 << small.length; q++) { const s = small.filter((e, i) => q >> i & 1); if (sum(s.map(e => e.v)) === goal && s.length > it) return s.forEach(e => len(e, 60)); } } const s = all.find(e => e.v !== goal); len(s, 60); },
        solve: async fast => { reset(); let t = 0; for (const s of best()) { len(s, fast ? 60 : 380); t += s.v; if (!fast) { G.sfx('pop'); await noi(Y(t)); } } },
        ask: () => noi(mode === 'back' ? [...gia, V.gave, X(paid), V.back] : [...gia, xu ? T.few : V.pay]),
        explain: async r => {
          if (r.many) return noi([T.fewer, T.swap]); if (r.s > 20) await noi(xu ? T.lots : V.lots); else await noi(r.s ? [V.tray, Y(r.s), r.s < goal ? V.less : V.over] : V.less);
          if (mode !== 'back') return noi(xu ? T.big : V.tip);
          await noi(V.on); const o = seq(paid).map(i => prop(p => p.soft(0, 0, 0, .56, .3, .56, i < n ? '#ff9a5c' : '#7ed957', { b: .1 }), -.6 + (i - (paid - 1) / 2) * .66, i < n ? .02 : -.6, -2.6, { shadow: false })); for (let i = n; i < paid; i++) { quiet(o[i].move(o[i].x, .02, o[i].z, 260, .8)); G.sfx('pop'); await noi(X(i + 1)); } o.forEach(q => q.remove());
        },
        brief: async r => { if (r.many) await noi(T.fewer); else if (r.s > 20) await noi(xu ? T.lots : V.lots); else { await dem([...inn], 1); await noi(r.s < goal ? V.less : V.over); } },
        after: async () => { await noi(xu ? [T.only, only(it)] : mode === 'back' ? V.backWhy : V.payWhy); all.forEach(s => { if (!inn.includes(s)) s.kill(); }); if (paid) { await Promise.all(inn.map((s, i) => { const x0 = s.pad.g.position.x, z0 = s.pad.g.position.z; return m.tween(600 + i * 80, u => s.pad.g.position.set(x0 + (khach.x - x0) * u, .5 + Math.sin(u * PI) * 3 + u, z0 + (khach.z + .8 - z0) * u)); })); inn.forEach(s => s.kill()); await an([to]); } else await an(inn.splice(0).map(s => { s.pad.kill = () => s.kill(); return s.pad; })); } });
      if (khach.di) { khach.anim = 'cheer'; await m.nap(500); khach.bo(); } else khach.remove(); [kb, hang, to].forEach(r => r && r.remove()); return k;
    };

    // ================= 2. khách mua hàng ở sạp
    if (L1) {
      const v = one([1, 2, 5]), k = fit(v); heoTo(-8.6, -5, .5); const hang = prop(goods(FOOD[k][3], v + '.000'), 8.6, 0, -5.2);
      await m.choose({ key: 'to-' + v, label: `Nhận tờ ${v}.000`, skill: 'toan.tienviet', gap: 5, shot: { x: fx, z: fz - 1.4, y: 2, yaw: 0, dist: 20, pitch: .44 }, options: [1, 2, 5].map(x => ({ ok: x === v, v: x, build: p => p.at(0, .1, -1.4, 0, note(x, 3.3)), y: 2 })), ask: () => noi([`${FOOD[k][0]} giá`, X(v), V.which]), explain: o => noi([V.chose, X(o.v), V.look]), after: () => noi(V.know) });
      await an(tien([v], 0, -3)); hang.remove();
    } else if (lv === 2) await dat('pay', one([6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17]), [10, 5, 5, 2, 2, 1, 1, 1]);
    else { const [p, n] = one(BACK); await dat('back', n, [5, 2, 2, 1, 1, 1], p); }
    scene({ x: heo.x, z: heo.z, y: 1.9, dist: 10, pitch: .2 }); quiet(m.walk(heo.x + 4, heo.z + 2.6)); quiet(m.tween(900, u => { heo.g.rotation.z = Math.sin(u * 34) * .1 * (1 - u); })); await m.say(M.no, '🐷');

    // ================= 3. hai sư tử sinh đôi kéo co ổ bánh dài; bé cưa làm hai nửa
    heoTo(-10.2, -7.4, .5); const cu = lv > 1 ? one(NUA[lv]) : 8;
    {
      const n = cu, u = L1 ? 1.4 : Math.min(1.35, 12 / n), W = n * u, x0 = -W / 2, bz = -3.7, Hf = n / 2; let cut = Hf + one(n > 8 ? [-3, -2, 2, 3] : [-2, 2]), i0 = cut, parts = [];
      const su = [-1, 1].map(s => nguoi(SU(s < 0 ? '#ff7a6b' : '#5fb8f3'), s * (W / 2 + 1.5), bz, -s * PI / 2)), whole = prop(oBanh(lv, n, u, 0, n), x0, .55, bz, { shadow: false });
      scene({ x: fx, z: fz + bz, y: 1.8, dist: 15.5, pitch: .28 }); quiet(m.walk(fx, fz + 3)); su.forEach(s => { s.anim = 'talk'; }); const la = m.say(M.cua, '🦁'); quiet(la); G.sfx('pop'); await m.tween(1900, q => { const d = Math.sin(q * PI * 6) * .8 * (1 - q); whole.g.position.x = fx + x0 + d; su.forEach((s, i) => { s.g.position.x = s.x + d; s.g.rotation.z = (i ? 1 : -1) * -.16 * Math.abs(Math.sin(q * PI * 6)); }); }); su.forEach(s => { s.g.rotation.z = 0; s.anim = 'idle'; }); await la;
      const thot = prop(p => { p.box(0, 0, 0, W + .8, .5, 2.2, '#c98a4b', { top: '#e9c48c' }); for (const s of [-1, 1]) p.box(s * (W / 2 + .3), 0, 0, .3, .6, 2.4, '#a9713c'); }, 0, 0, bz, { shadow: false });
      const luoi = prop(cua, 0, 2.35, bz, { shadow: false }), vach = prop(p => { for (let i = 0; i < 7; i++) { const a = -.35 + i * .48; p.box(0, .8 + Math.sin(a) * .86, Math.cos(a) * .86, .09, .24, .24, '#ffffff', { flat: 1 }); } }, 0, .55, bz, { shadow: false });
      const toi = (k, ms = 260) => { cut = Math.max(1, Math.min(n - 1, k)); const x = fx + x0 + cut * u; quiet(luoi.move(x, 2.35, fz + bz, ms)); quiet(vach.move(x, .55, fz + bz, ms)); }; toi(cut, 60);
      // cưa thật, hai phần rời ra, nằm thành hai hàng cho dễ so
      const catRa = async nhanh => { const x = fx + x0 + cut * u; G.sfx('pop'); await m.tween(nhanh ? 500 : 900, q => luoi.g.position.set(x, .14 + 2.35 - 1.7 * Math.min(1, q * 1.3), fz + bz + Math.sin(q * PI * 6) * .7)); whole.g.visible = vach.g.visible = false; parts = [prop(oBanh(lv, n, u, 0, cut), x0, .55, bz, { shadow: false }), prop(oBanh(lv, n, u, cut, n), x0 + cut * u, .55, bz, { shadow: false })]; quiet(luoi.move(x, 5, fz + bz, 300)); const s = Math.max(cut, n - cut) * u; await Promise.all([parts[0].move(fx - s / 2, .55, fz + bz, 520, .6), parts[1].move(fx - s / 2, 0, fz + bz + 2.3, 620, 1.2)]); };
      const lai = () => { parts.splice(0).forEach(p => p.remove()); whole.g.visible = vach.g.visible = true; toi(i0, 60); };
      const nut = s => `<span style="font-size:58px;line-height:1">${s}</span>`;
      await m.make({ key: L1 ? 'cat-doi' : 'nua-' + n, label: L1 ? 'Cắt ổ bánh làm hai phần bằng nhau' : `Một nửa của ${n}`, skill: 'toan.nua', okAt: [9.6, 2.4], shot: { z: -1.4, y: 1.8, dist: 20.5, pitch: .46 },
        build: a => { a.pad(-4.2, 3.1, nut('⬅️'), () => toi(cut - 1), { color: '#8fd3ff', y: 1.7 }); a.pad(4.2, 3.1, nut('➡️'), () => toi(cut + 1), { color: '#ffd97a', y: 1.7 }); }, check: () => cut === Hf || { c: cut }, reset: lai, wrong: () => toi(Hf - 1, 60), solve: async fast => { while (cut !== Hf) { toi(cut + Math.sign(Hf - cut), fast ? 60 : 300); if (!fast) await m.nap(600); } },
        ask: () => noi(L1 ? [M.cat, M.day] : [halfQ(n), M.day]), explain: async () => { if (L1) await noi(H.look); await catRa(); if (!L1) for (const [i, c] of [cut, n - cut].entries()) { quiet(m.tween(500, q => { parts[i].g.position.y = parts[i].y0 + Math.sin(q * PI) * .7; })); await noi(N[c]); } await noi(H.big); }, brief: async () => { await catRa(1); await noi(L1 ? H.big : pairA(n)); }, after: async () => { await catRa(1); await noi(L1 ? H.half : [halfA(n), pairA(n)]); } });
      luoi.remove(); vach.remove(); whole.remove(); thot.remove(); scene({ x: fx, z: fz + bz + .6, y: 1.9, dist: 15.5, pitch: .3 }); su.forEach(s => { s.anim = 'cheer'; }); const s2 = Hf * u; await Promise.all(parts.map((p, i) => p.move(su[i].x - s2 / 2 + (i ? -.6 : .6), 2.7, su[i].z, 700, 1))); await m.nap(700); parts.forEach(p => p.remove()); su.forEach(s => s.bo());
    }

    // ================= cả hai bé cưỡi Heo Đất nhún nhảy tới công viên
    const thung = p => { for (const s of [-1, 1]) { p.box(s * 1.75, 1.1, -.2, .75, .8, 1.5, '#d99a55'); p.box(s * 2.13, 1.25, -.2, .05, .5, 1.3, '#f3c587', { flat: 1 }); for (const z of [-.6, .1]) p.at(s * 1.75, 1.85, z, 0, banh, .62); } p.box(0, 2.78, -.75, 3.2, .1, .3, '#5b8def'); };
    heoTo(2.4, 0, 0); const gio = prop(thung, 2.4, 0, 0, { s: co, shadow: false }); let cuoi = false, lan = 0, cu0 = C.now;
    const off = tick(t => { const dt = Math.min(.1, t - cu0); cu0 = t; if (!cuoi) return; lan += P.v * dt; const y = Math.abs(Math.sin(lan * .55)) * .75, q = .14 + y, sq = 1 - .1 * Math.max(0, 1 - y * 4) * Math.min(1, P.v); for (const r of [heo, gio]) { r.g.position.set(P.x, q, P.z); r.g.rotation.y = P.yaw; r.g.scale.set(co, co * sq, co); } heo.x = P.x; heo.z = P.z; const s = Math.sin(P.yaw), c = Math.cos(P.yaw), h = q + 3 * co * sq - .62; C.hero.a.root.position.set(P.x + s * .55, h, P.z + c * .55); if (C.pal.a) { C.pal.a.root.position.set(P.x - s * .6, h, P.z - c * .6); C.pal.a.root.rotation.set(0, P.yaw, 0); } });
    scene({ x: fx + 1, z: fz, y: 2, dist: 12, pitch: .3 }); const moi = m.say(M.ride, '🐷'); quiet(moi); await hop(heo, .6); await m.walk(fx + 4.6, fz + 1.2); await moi; m.jump(); await m.nap(380); P.x = fx + 2.4; P.z = fz; P.yaw = 0; cuoi = true; P.anim = 'sit'; C.pal.anim = 'sit'; G.sfx('star'); m.shot(null); while (P.frozen) C.freeze(false);
    await m.go('park', { icon: '🎉', r: 4 }); C.freeze(true); cuoi = false; off(); P.anim = 'idle'; C.pal.anim = null; gio.remove(); fx = Q.x; fz = Q.z + 8; ai = '🐷'; m.at = 'park'; heo.g.scale.setScalar(co); heoTo(-9.6, -7.2, .5); P.x = fx + 1; P.z = fz + 5; G.sfx('pop');

    // ================= 4. chất bánh lên đầu các bạn quái, tháp ai cũng cao bằng nhau
    {
      const [a, b] = one(lv < 3 ? CHIA[lv] : CHUYEN), n = lv < 3 ? a : a * b, k = lv < 3 ? b : a, q = Math.floor(n / k), r = n - q * k, gap = k > 3 ? 4.1 : 4.8, qx = seq(k).map(i => (i - (k - 1) / 2) * gap + (lv < 3 ? 2 : 0)), qz = -3.6;
      const khayB = lv < 3 ? prop(khay(3.6, 5.2), -8, 0, -2.6, { shadow: false }) : null, tren = [], tay = []; let dau = seq(k).map(() => []), S = [];
      const oK = i => at(-9 + (i % 3) * 1.05, -4.5 + Math.floor(i / 3) * 1.25), bs = seq(n).map(() => prop(banh, 0, 0, 0, { shadow: false }));
      const veKhay = (c, ms = 0) => { const i = tren.length, [x, z] = oK(i); tren.push(c); if (ms) quiet(c.move(x, .3, z, ms, 1.5)); else { c.x = x; c.z = z; c.y0 = .44; c.g.position.set(x, .44, z); } }, len = (c, i, ms = 420) => { const y = TOP + dau[i].length * CAO; dau[i].push(c); return c.move(fx + qx[i], y, fz + qz, ms, 1.2); };
      const [hi, lo] = any(seq(k), 2), dau0 = seq(k).map(i => i === hi ? q + 1 : i === lo ? q - 1 : q); let cham = false;
      const reset = () => { tren.length = tay.length = 0; dau = seq(k).map(() => []); cham = false; if (lv < 3) bs.forEach(c => veKhay(c)); else { let j = 0; dau0.forEach((c, i) => seq(c).forEach(() => { const e = bs[j++], y = TOP + dau[i].length * CAO; dau[i].push(e); e.x = fx + qx[i]; e.z = fz + qz; e.y0 = y + .14; e.g.position.set(e.x, e.y0, e.z); })); } }; reset();
      const giu = tick(() => { if (tay[0] && !tay[0].bay) tay[0].g.position.set(P.x, 3, P.z); }), nhun = i => quiet(m.tween(300, u => { const w = Math.sin(u * PI) * .13; if (S[i]) S[i].pad.g.scale.set(1 + w * .6, 1 - w, 1 + w * .6); }));
      const lay = i => { const c = dau[i].pop(); if (!c) return; cham = true; tay.push(c); c.bay = true; nhun(i); return c.move(P.x, 2.86, P.z, 260, .5).then(() => { c.bay = false; }); }, dua = (i, ms) => { const c = lv < 3 ? tren[tren.length - 1] : tay[0]; if (!c || dau[i].length > 5) return; if (lv < 3) tren.pop(); else { tay.pop(); c.x = c.g.position.x; c.z = c.g.position.z; c.y0 = c.g.position.y; } nhun(i); return len(c, i, ms); };
      const dem = () => dau.map(d => d.length), chiaDeu = async ms => { for (let j = 0; j < q; j++) for (let i = 0; i < k; i++) { G.sfx('pop'); await dua(i, ms); } }, nhay = l => Promise.all(l.map(i => m.tween(620, u => { const y = Math.abs(Math.sin(u * PI * 2)) * .6; S[i].pad.g.position.y = S[i].pad.y0 + y; dau[i].forEach(c => { c.g.position.y = c.y0 + y; }); })));
      scene({ x: fx, z: fz - 2, y: 2.4, dist: 19, pitch: .34 }); const nen = qx.map((x, i) => prop(quai(i), x, 0, qz)); await Promise.all([m.say(D.hi(m.h), '👾'), ...nen.map((e, i) => m.nap(i * 150).then(() => hop(e, lv < 3 ? .9 : 0, 500)))]); nen.forEach(e => e.remove());
      await m.make({ key: lv < 3 ? `chia-${n}-${k}` : `chuyen-${k}-${q}`, label: lv < 3 ? `Chia ${n} cái cho ${k} bạn` + (r ? ', có thừa' : '') : `Chuyển một cái cho ${k} bạn bằng nhau`, skill: 'toan.chiadeu', okAt: [10.2, 3.6], shot: { z: -1.4, y: 2.6, dist: 22, pitch: .42 },
        build: a => { S = qx.map((x, i) => { const s = a.pad(x, qz + 2.4, '', () => (lv < 3 || tay.length ? dua(i) : lay(i)), { build: p => p.at(0, 0, -2.4, 0, quai(i)), r: 1.7, y: 2.6, color: BODY[i] }); return s; }); if (lv < 3) a.pad(-10.2, 3.6, '↩️', () => { const i = dem().indexOf(Math.max(...dem())); if (dau[i].length) veKhay(dau[i].pop(), 380); }, { color: '#ffb98a' }); },
        check: () => { const l = dem(); return tay.length || Math.max(...l) !== Math.min(...l) ? 'uneven' : tren.length >= k ? 'left' : true; }, reset, wrong: () => { reset(); if (lv < 3) quiet(dua(0, 60)); else { const o = seq(k).find(i => i !== hi && i !== lo), c = dau[hi].pop(); quiet(len(c, o, 60)); } },
        solve: async fast => { reset(); if (lv < 3) await chiaDeu(fast ? 60 : 420); else { const c = dau[hi].pop(); if (!fast) { await nhay([hi]); await m.nap(300); } await len(c, lo, fast ? 60 : 900); } },
        ask: again => noi(lv === 3 ? D.move : again ? [have(n), friends(k)] : [have(n), friends(k), r ? D.rest : D.give]),
        explain: async e => { if (lv === 3) { reset(); quiet(nhay([hi])); await noi(D.most); quiet(nhay([lo])); return noi(D.least); } const l = dem(), it = Math.min(...l); if (e === 'uneven') quiet(nhay(seq(k).filter(i => l[i] === it))); await noi([e === 'left' ? D.left : D.uneven, e === 'uneven' && tren.length < r ? D.rest : D.turn]); }, brief: e => noi(lv === 3 ? D.uneven : e === 'uneven' && tren.length < r ? D.rest : D.turn),
        after: async () => { quiet(nhay(seq(k))); await noi(lv === 3 ? [D.fixed, got(q)] : [got(q), r ? rem(r) : D.know]); } });
      giu(); const vui = qx.map((x, i) => prop(quai(i), x, 0, qz)); await Promise.all(dau.flatMap((d, i) => d.map((c, j) => m.nap((d.length - j) * 160).then(() => m.tween(380, u => { c.g.position.set(c.x, c.y0 + (1 - c.y0) * u, c.z + Math.sin(u * PI / 2) * .9); c.g.scale.setScalar(1.01 - u); })).then(() => c.g.visible = false)))); G.sfx('star'); await Promise.all(vui.map(v => hop(v, .8))); bs.forEach(c => c.remove()); vui.forEach(v => v.remove()); if (khayB) khayB.remove();
    }

    // ================= 5. mua quà cho bé quái bằng xu
    const beQ = prop(quai(4, .62), -5.8, 0, -7.4), meQ = prop(quai(3, 1.1), -3.6, 0, -8); await m.say(M.gift, ai);
    const tang = async (k, x, z) => { const q = prop(TOY[k][1], x, 1, z, { s: .9 }); scene({ x: fx - 1.5, z: fz - 4, y: 2.2, dist: 16.5, pitch: .3 }); await q.move(fx - 5.8, 1.9, fz - 7.2, 900, 2.5); G.sfx('star'); await Promise.all([m.tween(900, u => { const y = Math.abs(Math.sin(u * PI * 2)) * .7; beQ.g.position.y = .14 + y; q.g.position.y = 2.04 + y; }), hop(meQ, .5, 600)]); q.remove(); };
    if (L1) {
      const n = one([3, 4, 5, 6, 7]), k = one(Object.keys(TOY)), hang = prop(goods(TOY[k][1], n + ' xu'), 2, 0, -8.6, { s: 1.15 });
      await m.count({ key: 'xu-' + n, label: `Trả ${n} xu bằng xu 1`, n, item: { icon: `<span style="display:inline-block;width:36px">${coinSvg(1).replace('<svg', '<svg style="width:36px;height:36px"')}</span>`, build: coin(1) }, ask: () => noi([`${TOY[k][0]} giá`, XU(n), T.each]), explain: g => noi([T.inBag, XU(g), g < n ? V.less : T.more, T.each]), brief: g => noi([T.inBag, XU(g), g < n ? V.less : T.more]), after: () => noi(T.just) }); hang.remove(); await tang(k, 2, -8);
    } else if (lv === 2) {
      const a = one(BUY), n = sum(a), ks = any(Object.keys(TOY), 3), vi = a.map((v, i) => prop(coin(v, 1.15), (i - (a.length - 1) / 2) * 2.4, 0, 1, { shadow: false })), dem = async () => { let t = 0; for (let i = 0; i < a.length; i++) { t += a[i]; quiet(hop(vi[i], .9)); await noi(N[t]); } };
      await m.choose({ key: 'mua-' + n, label: `Có ${a.join(' + ')} xu, mua vừa hết`, skill: 'toan.tien', gap: 6, shot: { x: fx, z: fz - 1.2, y: 2.2, yaw: 0, dist: 20, pitch: .42 }, options: [n, n + 2, n - 1].map((x, i) => ({ ok: x === n, x, y: 2.6, build: p => p.at(0, 0, -2.2, 0, q => { TOY[ks[i]][1](q); q.cyl(1.35, 0, -.3, .07, 3, K, { seg: 5 }); q.cyl(-1.35, 0, -.3, .07, 3, K, { seg: 5 }); tag(q, 2.95, -.2, x + ' xu', 2.9); }) })),
        ask: () => noi(T.buy), explain: async o => { await noi([T.picked, XU(o.x), T.big]); await dem(); await noi(o.x > n ? T.dear : T.cheap); }, brief: dem, after: async () => { await dem(); await noi(T.just); } }); await an(vi); await tang(ks[0], 0, -5.5);
    } else await tang(await dat('few', one(FEW), [10, 5, 5, 2, 2, 2, 1, 1, 1]), 7, -5);
    beQ.remove(); meQ.remove();

    // ================= 6. Heo trả tiền công: hai anh em chia đôi
    heoTo(0, -6.4, 0);
    if (lv > 1) {
      const n = lv === 2 ? one(NUA[2].filter(x => x !== cu)) : 2 * one(NGUOC.filter(x => 2 * x !== cu)), h = n / 2, xs = [], w = Math.min(1.5, 13 / n);
      scene({ x: fx, z: fz - 3, y: 2, dist: 17, pitch: .36 }); quiet(m.walk(fx, fz + 4.6)); const cong = m.say(M.wage, '🐷'); quiet(cong); await nhai(4, 700); const so = lv === 2 ? n : h; for (let i = 0; i < so; i++) { const c = prop(coin(1), 0, 2.8, -6.2, { shadow: false }); xs.push(c); G.sfx('pop'); const mv = c.move(fx + (i - (so - 1) / 2) * (lv === 2 ? w : 1.6), 0, fz + .9, 600, 2.5); quiet(mv); if (i === so - 1) await mv; else await m.nap(110); } await cong;
      const bi = lv === 3 ? prop(p => { p.ball(0, .8, 0, .95, '#b77be8', { seg: 14, sy: .9 }); p.cyl(0, 1.5, 0, .32, .4, '#b77be8', { r2: .55, seg: 10 }); p.ring(0, 1.55, 0, .36, .08, '#ffd23f', { rx: PI / 2, seg: 12 }); p.sign(0, .35, .92, '?', { w: 1, h: 1, bg: 'none', board: false, fg: '#ffffff' }); }, (h / 2) * 1.6 + 1.2, 0, .9) : null;
      await m.choose({ key: (lv === 2 ? 'nua-' : 'nguoc-') + (lv === 2 ? n : h), label: lv === 2 ? `Một nửa của ${n}` : `Một nửa là ${h}, cả hai phần là mấy`, skill: 'toan.nua', gap: 5.6, shot: { x: fx, z: fz - 1, y: 2, yaw: 0, dist: 19.5, pitch: .44 }, options: (lv === 2 ? [h, h + 1, h - 1] : [n, h, n - 1]).map(x => ({ x, ok: x === (lv === 2 ? h : n), y: 3, html: `<span style="font-size:76px">${x}</span>` })),
        ask: () => noi(lv === 2 ? halfQ(n) : [halfIs(h), M.both]), explain: async o => { await noi(chose(o.x)); if (lv === 3) return noi(H.twice); await nap(xs); await noi(pairA(n)); await Promise.all(xs.map((c, i) => c.move(fx + (i - (n - 1) / 2) * w, 0, fz + .9, 300))); }, brief: () => noi(pairA(n)),
        after: async () => { if (lv === 3) { bi.remove(); for (let i = 0; i < h; i++) xs.push(prop(coin(1), 7, 1, .9, { shadow: false })); } G.sfx('pop'); await Promise.all([...xs].map((c, i) => c.move(fx + ((lv === 2 ? i >> 1 : i % h) - (h - 1) / 2) * 1.5, 0, fz + ((lv === 2 ? i % 2 : i >= h ? 1 : 0) ? 1.6 : -.3), 450, 1))); await noi(lv === 2 ? [halfA(n), pairA(n)] : [pairA(n), H.know]); } });
      xs.forEach(c => c.remove());
    }

    // ================= bất ngờ: bụng heo kêu leng keng vì có hai bé heo con
    scene({ x: fx, z: fz - 4.4, y: 2.4, dist: 14.5, pitch: .24 }); C.pal.spot = { x: fx + 4.4, z: fz - 2.6 }; quiet(m.walk(fx - 4.4, fz - 2.6)); const rung = m.say(M.rung, '🐷'); quiet(rung);
    await m.tween(2300, u => { const w = Math.sin(u * 60) * .07 * (.3 + u); heo.g.rotation.z = w; heo.g.position.y = .14 + Math.abs(Math.sin(u * 28)) * .35 * u; heo.g.scale.set(co * (1 + u * .1), co * (1 + Math.sin(u * 40) * .05), co * (1 + u * .1)); }); await rung; heo.g.rotation.z = 0; heo.g.position.y = .14; heo.g.scale.setScalar(co);
    const con = [['#ffd23f', '#fff0b0'], ['#6cc4f5', '#d4f0ff']].map(c => prop(heoDat(...c), 0, 2.4, -6.5, { s: .4, sr: .8 })); G.sfx('star'); await Promise.all(con.map((c, i) => m.nap(i * 350).then(() => c.move(fx + (i ? 1 : -1) * 2.5, 0, fz - 2.8, 900, 3.4)))); P.yaw = .9; C.pal.yaw = -.9; await m.say(M.con, '🐷');
    m.play('cheer', 1600).catch(() => {}); C.pal.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4); await Promise.all([m.say(M.nuoi, '🐷'), ...con.map((c, i) => hop(c, 1, 480 + i * 60).then(() => hop(c, .8, 420)).then(() => hop(c, .5, 380)))]); C.pal.anim = null; quiet(hop(heo, .8, 600));
  }

  // ---------- mọi câu có thể đọc
  const lines = h => {
    const o = [...Object.values(V), ...Object.values(T), ...Object.values(D).map(x => typeof x === 'function' ? x(h) : x), ...Object.values(H), ...Object.values(M)];
    for (let n = 1; n <= 20; n++) o.push(X(n), XU(n), N[n]); for (const k in FOOD) o.push(FOOD[k][0] + ' giá'); for (const k in TOY) o.push(TOY[k][0] + ' giá');
    for (const [n, k] of [...CHIA[1], ...CHIA[2]]) { o.push(have(n), friends(k), got(Math.floor(n / k))); if (n % k) o.push(rem(n % k)); } for (const [, q] of CHUYEN) o.push(got(q)); for (const n of FEW) o.push(only(least(n)));
    for (const n of [...NUA[2], ...NUA[3]]) { o.push(halfQ(n), halfA(n), pairA(n)); if (n < 14) for (const d of [-1, 0, 1]) o.push(chose(n / 2 + d)); } for (const n of NGUOC) o.push(halfIs(n), pairA(2 * n), chose(n), chose(2 * n - 1), chose(2 * n));
    return [...new Set(o)];
  };

  C.mission({ id: 'g_tien', kid: 'bum', area: 'toan', skill: 'toan.tien', title: 'Heo Đất ham ăn tiền', icon: '🐷', giver: 'nmarket', thay: ['q_tien', 'q_tienviet', 'q_chiadeu', 'q_nua'], levels: 3, total: [5, 6, 6],
    story: (h, s) => [`${h} ơi, ${s} ơi! Chợ quê đông vui quá. Giúp cô bán hàng với!`, M.job], end: V.end, steps, lines });
})();


// Nhiệm vụ "Lò Bự biết khóc": nhào âm đầu với vần (van), lắp bánh xe chữ iê uô ươ ia ua ưa (vandoi), cho lò con ăn đúng vần an ăn ân (vangan), bắc cầu vì, nên, nhưng (vinen)
(function () {
  const C = G.CITY, PI = Math.PI, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const PINK = '#ff8fb0', BLUE = '#6cb8ff', DOUGH = '#ffe9bd', CRUST = '#e2a457', CHOCO = '#7a4a2c', CREAM = '#fff6e6';
  const one = l => l[Math.floor(Math.random() * l.length)], any = (l, n) => G.shuffle([...l]).slice(0, n), cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1), quiet = p => { if (p && p.catch) p.catch(() => {}); };
  Object.assign(G.learn.SKILLS, { 'tv.vandoi': 'Vần có nguyên âm đôi: iê, uô, ươ, ia, ua, ưa', 'tv.vangan': 'Vần dễ nhầm: an ăn ân, am ăm âm…', 'tv.noicau': 'Nối hai ý: vì, nên, nhưng, và, rồi' });

  // ---------- hình nhỏ trong bong bóng (giữ của trò cũ)
  const blob = col => `<path d="M50 8q14 8 28 6 14 14 8 32 12 16-2 30-12 18-32 14-22 8-36-8-14-14-6-32-4-20 14-30 12-2 26-12z" fill="${col}" ${S}/><path d="M30 32q6-10 16-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`;
  const digit = (n, col) => `<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><text x="50" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="${col}" font-family="Nunito,Arial">${n}</text>`;
  const AV = {
    ban: `<path d="M20 50v42M80 50v42" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M20 50v42M80 50v42" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><rect x="4" y="38" width="92" height="16" rx="6" fill="#e0a26c" ${S}/><path d="M42 38l-4-20h24l-4 20z" fill="#7cc8ff" ${S}/><circle cx="42" cy="13" r="8" fill="#ff7a9c" ${S}/><circle cx="58" cy="13" r="8" fill="#ffd23f" ${S}/>`,
    quay: `<rect x="12" y="34" width="7" height="58" fill="#c98a5a" ${S}/><rect x="81" y="34" width="7" height="58" fill="#c98a5a" ${S}/><circle cx="50" cy="46" r="13" fill="#ffd9b8" ${S}/><path d="M37 43q13-18 26 0z" fill="${K}"/><circle cx="45" cy="47" r="2.4" fill="${K}"/><circle cx="55" cy="47" r="2.4" fill="${K}"/><path d="M45 52q5 4 10 0" stroke="${K}" stroke-width="2.6" fill="none"/><rect x="6" y="66" width="88" height="28" rx="4" fill="#e0a26c" ${S}/><g ${S}><circle cx="24" cy="63" r="8" fill="#ff5a4e"/><circle cx="40" cy="63" r="8" fill="#ff9f2e"/><circle cx="60" cy="63" r="8" fill="#7ed957"/><circle cx="76" cy="63" r="8" fill="#ff5a4e"/></g>${[0, 1, 2, 3, 4].map(i => `<path d="M${5 + i * 18} 12h18v16a9 9 0 0 1-18 0z" fill="${i % 2 ? '#fff' : '#ff5a6e'}" ${S}/>`).join('')}`,
    lan: `<path d="M50 96q-4-24 0-44" stroke="#4fa64a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 92q-34 2-38-20 28-2 38 20zM50 92q34 2 38-20-28-2-38 20z" fill="#7ed957" ${S}/><g fill="#d58bff" ${S}><ellipse cx="50" cy="17" rx="11" ry="15"/><ellipse cx="27" cy="33" rx="17" ry="12"/><ellipse cx="73" cy="33" rx="17" ry="12"/><ellipse cx="35" cy="55" rx="11" ry="14" transform="rotate(30 35 55)"/><ellipse cx="65" cy="55" rx="11" ry="14" transform="rotate(-30 65 55)"/></g><circle cx="50" cy="39" r="10" fill="#ffd23f" ${S}/>`,
    cat: `<path d="M2 90q22-10 34-40 8-14 20-4 20 14 42 44z" fill="#ffd98a" ${S}/><g fill="#d9a24a"><circle cx="40" cy="66" r="3"/><circle cx="54" cy="60" r="3"/><circle cx="30" cy="80" r="3"/><circle cx="62" cy="78" r="3"/><circle cx="46" cy="82" r="3"/></g><path d="M76 72V26" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M76 68V26" stroke="#ff7a9c" stroke-width="4" stroke-linecap="round"/><path d="M66 8h20v14a10 10 0 0 1-20 0z" fill="#ff7a9c" ${S}/>`,
    hat: `<g fill="#b5743f" ${S}><path d="M50 8q22 22 16 40-16 14-32 0-6-18 16-40z"/><path d="M26 46q20 20 15 36-15 12-29 0-5-16 14-36z"/><path d="M74 46q20 20 15 36-15 12-29 0-5-16 14-36z"/></g><g stroke="#ffe0b0" stroke-width="4" stroke-linecap="round"><path d="M44 28q-4 8-2 14M21 62q-3 7-1 12M69 62q-3 7-1 12"/></g>`,
    non: `<path d="M22 62q28 58 56 0" fill="none" stroke="#ff7a9c" stroke-width="5"/><path d="M50 12L96 64q-46 18-92 0z" fill="#ffe7a8" ${S}/><path d="M36 28q14 6 28 0M24 42q26 9 52 0M13 54q37 12 74 0" stroke="#d3a548" stroke-width="3.5" fill="none"/>`,
    tron: `<circle cx="50" cy="50" r="42" fill="#5cc8ff" ${S}/><circle cx="36" cy="44" r="5" fill="${K}"/><circle cx="64" cy="44" r="5" fill="${K}"/><path d="M34 62q16 15 32 0" ${S} fill="none"/>`,
    vong: `<circle cx="50" cy="52" r="33" fill="none" stroke="#d3a548" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(50 + 33 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(52 + 33 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="9" fill="${['#ff7a9c', '#ffd23f', '#5cc8ff'][i % 3]}" stroke="${K}" stroke-width="3.5"/>`).join('')}`,
    vongngu: `<path d="M10 96V14M90 96V14" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M10 96V14M90 96V14" stroke="#a9764a" stroke-width="6" stroke-linecap="round"/><path d="M12 30q38 84 76 0-38 34-76 0z" fill="#ff9f6b" ${S}/><path d="M30 52l8 14M44 57l3 17M58 57l-3 17M70 52l-8 14" stroke="#fff" stroke-width="4"/>`,
    bang: `<rect x="5" y="12" width="90" height="62" rx="5" fill="#c98a5a" ${S}/><rect x="13" y="20" width="74" height="46" fill="#2f8f66" stroke="${K}" stroke-width="3"/><path d="M24 54l12-24 12 24M29 46h14M58 34h20M58 46h14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 74l-8 20M76 74l8 20" ${S}/>`,
    hang: `<path d="M3 92Q6 40 30 22 50 2 72 22q24 20 25 70z" fill="#a39bb8" ${S}/><path d="M28 92q-2-46 22-46t22 46z" fill="${K}"/><circle cx="43" cy="68" r="4" fill="#ffd23f"/><circle cx="57" cy="68" r="4" fill="#ffd23f"/><path d="M22 44l8-8M74 34l6 8M14 72h8" ${S}/>`,
    thang: `<path d="M30 6v88M70 6v88M30 22h40M30 40h40M30 58h40M30 76h40" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M30 6v88M70 6v88M30 22h40M30 40h40M30 58h40M30 76h40" stroke="#ffb84d" stroke-width="7" stroke-linecap="round"/>`,
    tam: `<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><text x="50" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="#e8457a" font-family="Nunito,Arial">8</text>`,
  };
  const AG = {
    ngan: `<path d="M42 84v10M58 84v10M34 95h12M50 95h12" ${S} fill="none"/><path d="M28 26q-6 26 0 40 8 20 34 20 26-2 32-34-14 8-28 4-20-6-20-30z" fill="#fff" ${S}/><path d="M52 60q14 14 34 2-8 18-24 16-10-4-10-18z" fill="#4a4560" ${S}/><path d="M18 24L3 29q5 8 16 7z" fill="#ffb02e" ${S}/><circle cx="32" cy="24" r="17" fill="#fff" ${S}/><path d="M17 26q2-14 15-14 10 4 6 14-8 10-19 8z" fill="#f0453a" ${S}/><circle cx="29" cy="21" r="4.5" fill="#fff"/><circle cx="29" cy="21" r="2.8" fill="${K}"/>`,
    ban: `<path d="M18 50v42M82 50v42" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M18 50v42M82 50v42" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><rect x="4" y="36" width="92" height="17" rx="6" fill="#e0a26c" ${S}/><path d="M30 36V20h16v16z" fill="#7cc8ff" ${S}/><path d="M58 36q-6-10 4-14 12-6 16 4 2 8-6 10z" fill="#ff6b5e" ${S}/>`,
    lan: `<path d="M50 96q-4-24 0-44" stroke="#4fa64a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 93q-34 2-38-20 28-2 38 20zM50 93q34 2 38-20-28-2-38 20z" fill="#7ed957" ${S}/><g fill="#d58bff" ${S}><ellipse cx="50" cy="17" rx="11" ry="14"/><ellipse cx="27" cy="32" rx="17" ry="12"/><ellipse cx="73" cy="32" rx="17" ry="12"/><ellipse cx="35" cy="54" rx="11" ry="14" transform="rotate(30 35 54)"/><ellipse cx="65" cy="54" rx="11" ry="14" transform="rotate(-30 65 54)"/></g><circle cx="50" cy="38" r="10" fill="#ffd23f" ${S}/>`,
    chan: `<path d="M8 74q0-46 20-46h44q20 0 20 46v14H8z" fill="#7cc8ff" ${S}/><path d="M8 66q42 12 84 0v22H8z" fill="#fff" ${S}/><g fill="#ffd23f"><circle cx="32" cy="46" r="6"/><circle cx="52" cy="54" r="6"/><circle cx="70" cy="42" r="6"/></g><rect x="24" y="12" width="52" height="22" rx="11" fill="#ffc6dc" ${S}/>`,
    can: `<path d="M22 24h56l-8 14H30z" fill="#ffb84d" ${S}/><path d="M50 38v8" ${S}/><path d="M22 46h56l10 46H12z" fill="#ff7a6b" ${S}/><circle cx="50" cy="68" r="18" fill="#fff" ${S}/><path d="M50 68l8-11" ${S}/><path d="M50 54v3M36 68h3M61 68h3" stroke="${K}" stroke-width="3"/><circle cx="42" cy="14" r="9" fill="#ff5a4e" ${S}/><circle cx="60" cy="14" r="9" fill="#ff9f2e" ${S}/>`,
    san: `<path d="M20 22h60l18 66H2z" fill="#6cc95a" ${S}/><path d="M50 22v66M11 54h78" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="50" cy="54" rx="15" ry="10" fill="none" stroke="#fff" stroke-width="3"/><path d="M38 22V8h24v14" fill="none" ${S}/><circle cx="66" cy="72" r="7" fill="#fff" ${S}/>`,
    xam: `<path d="M50 8q14 8 28 6 14 14 8 32 12 16-2 30-12 18-32 14-22 8-36-8-14-14-6-32-4-20 14-30 12-2 26-12z" fill="#a9a6b3" ${S}/><path d="M30 32q6-10 16-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`,
    am: `<path d="M26 40q24-26 48 0" fill="none" stroke="${K}" stroke-width="5"/><path d="M76 52q18-4 16 12-2 14-18 14" fill="none" stroke="${K}" stroke-width="12"/><path d="M76 52q18-4 16 12-2 14-18 14" fill="none" stroke="#ff9f6b" stroke-width="5"/><path d="M26 58L6 42l-3 8 20 30z" fill="#ff9f6b" ${S}/><path d="M24 44h52q12 40-10 48H34q-22-8-10-48z" fill="#ff9f6b" ${S}/><path d="M28 44q22-16 44 0z" fill="#ffd23f" ${S}/><circle cx="50" cy="29" r="6" fill="#ff5a6e" ${S}/>`,
    cat: `<path d="M2 90q22-10 34-40 8-14 20-4 20 14 42 44z" fill="#ffd98a" ${S}/><g fill="#d9a24a"><circle cx="40" cy="66" r="3"/><circle cx="54" cy="60" r="3"/><circle cx="30" cy="80" r="3"/><circle cx="62" cy="78" r="3"/><circle cx="46" cy="82" r="3"/></g><path d="M76 72V26" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M76 68V26" stroke="#ff7a9c" stroke-width="4" stroke-linecap="round"/><path d="M66 8h20v14a10 10 0 0 1-20 0z" fill="#ff7a9c" ${S}/>`,
    non: `<path d="M22 62q28 58 56 0" fill="none" stroke="#ff7a9c" stroke-width="5"/><path d="M50 12L96 64q-46 18-92 0z" fill="#ffe7a8" ${S}/><path d="M36 28q14 6 28 0M24 42q26 9 52 0M13 54q37 12 74 0" stroke="#d3a548" stroke-width="3.5" fill="none"/>`,
    tron: `<circle cx="50" cy="50" r="42" fill="#5cc8ff" ${S}/><circle cx="36" cy="44" r="5" fill="${K}"/><circle cx="64" cy="44" r="5" fill="${K}"/><path d="M34 62q16 15 32 0" ${S} fill="none"/>`,
    son: `<path d="M20 36Q50-14 80 36" fill="none" stroke="${K}" stroke-width="4"/><path d="M16 36h68l-5 56H21z" fill="#dfe6f2" ${S}/><path d="M12 30h76v14q-6 0-7 10t-9 10-8-12-9-2 0 22q-6 12-11 0V56q-1-8-8-6t-7 14-9 0-6-20q-2 0-2 0z" fill="#3fa8ff" ${S}/>`,
    lut: `<path d="M20 48L50 16l30 32z" fill="#ff6b5e" ${S}/><path d="M28 48h44v40H28z" fill="#ffe7a8" ${S}/><rect x="42" y="52" width="16" height="14" fill="#7cc8ff" ${S}/><path d="M2 70q12-10 24 0t24 0 24 0 24 0v26H2z" fill="#4fa8f0" ${S}/><path d="M12 84q8-7 16 0t16 0M58 84q8-7 16 0t16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    mut: `<rect x="24" y="8" width="52" height="16" rx="5" fill="#ffd23f" ${S}/><path d="M26 24h48q14 8 12 24v32q0 14-14 14H28q-14 0-14-14V48q-2-16 12-24z" fill="#f0405f" ${S}/><rect x="22" y="44" width="56" height="34" rx="6" fill="#fffaf0" ${S}/><path d="M50 74q-16-10-12-20 12-6 24 0 4 10-12 20z" fill="#ff5a6e" stroke="${K}" stroke-width="3"/><path d="M42 53l8-5 8 5" fill="none" stroke="#4fa64a" stroke-width="5" stroke-linecap="round"/>`,
    nut: `<path d="M50 6q36 24 34 56-4 32-34 32T16 62Q14 30 50 6z" fill="#fff1d6" ${S}/><path d="M15 54l14-10 10 14 12-18 11 18 10-12 13 10" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 58l-5 14M62 58l6 12" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
  };
  const AD = {
    bien: `<rect x="4" y="10" width="92" height="80" rx="14" fill="#bfe8ff" ${S}/><circle cx="74" cy="28" r="10" fill="#ffd23f"/><path d="M6 46q11-9 22 0t22 0 22 0 22 0V72H6z" fill="#3fa4ec"/><path d="M6 60q11-8 22 0t22 0 22 0 22 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M6 74q44-12 88 2v2q0 10-12 10H18Q6 88 6 78z" fill="#ffe0a0"/><rect x="4" y="10" width="92" height="80" rx="14" fill="none" ${S}/>`,
    luoc: `<g fill="#ff9ec4" ${S}><path d="M8 26q0-10 10-10h64q10 0 10 10v18H8z"/>${[8, 20, 32, 44, 56, 68, 80].map(x => `<path d="M${x} 44h9v34q-4 8-9 0z"/>`).join('')}</g>`,
    guong: `<path d="M26 94h48M50 80v14" ${S} stroke-width="7"/><ellipse cx="50" cy="44" rx="33" ry="40" fill="#e0a03c" ${S}/><ellipse cx="50" cy="44" rx="24" ry="31" fill="#d5f2ff" ${S}/><path d="M38 52L56 24M46 60L66 30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    mia: `<g fill="none" stroke="#5fb046" stroke-width="7" stroke-linecap="round"><path d="M34 26Q26 6 8 14M34 26Q40 6 54 6M64 26Q60 8 46 14M64 26Q78 4 94 16"/></g>${[[26, -4], [56, 4]].map(([x, a]) => `<g transform="rotate(${a} 50 90)">${[24, 41, 58, 75].map(y => `<rect x="${x}" y="${y}" width="17" height="17" rx="4" fill="#9b4f86" ${S}/>`).join('')}</g>`).join('')}`,
    dia: `<ellipse cx="50" cy="56" rx="46" ry="30" fill="#fff" ${S}/><ellipse cx="50" cy="53" rx="29" ry="17" fill="#e4f1ff" stroke="#5b9be8" stroke-width="4"/>`,
  };
  const pic = (a, px = 96) => (a[0] === '<' ? `<svg viewBox="-4 -4 108 108" style="width:${px}px;height:${px}px;display:block;margin:auto">${a}</svg>` : `<div style="font-size:${Math.round(px * .86)}px;line-height:${px}px;text-align:center">${a}</div>`);

  // ---------- q_van: âm đầu + vần + dấu
  const H = 'huyền', T1 = 'sắc', R = 'hỏi', NG = 'ngã', Z = 'nặng', MARK = { [H]: '\u0300', [T1]: '\u0301', [R]: '\u0309', [NG]: '\u0303', [Z]: '\u0323' }, KS = ['on', 'rime', 'tone'];
  const mark = (rime, t) => t ? rime.replace(/[aoeôêơiu]/, v => (v + MARK[t]).normalize('NFC')) : rime;
  const W = {}; [['c', 'a', T1, '🐟'], ['g', 'a', H, '🐔'], ['l', 'a', T1, '🍃'], ['m', 'u', NG, '🧢'], ['nh', 'a', H, '🏠'], ['nh', 'o', '', '🍇'],
    ['b', 'an', H, AV.ban], ['b', 'an', Z, '👫'], ['b', 'an', T1, AV.quay], ['l', 'an', '', AV.lan], ['c', 'am', '', '🍊'], ['t', 'am', T1, AV.tam], ['x', 'am', T1, blob('#a9a6b3')], ['h', 'at', T1, '🎤'], ['c', 'at', T1, AV.cat], ['b', 'at', T1, '🥣'], ['h', 'at', Z, AV.hat],
    ['n', 'on', T1, AV.non], ['s', 'on', '', '💄'], ['tr', 'on', H, AV.tron], ['b', 'ong', T1, '🎈'], ['v', 'ong', H, AV.vong], ['v', 'ong', NG, AV.vongngu], ['v', 'ang', H, blob('#ffd21f')], ['b', 'ang', R, AV.bang], ['h', 'ang', '', AV.hang], ['th', 'ang', '', AV.thang],
  ].forEach(([on, rime, tone, art]) => { const p = { on, rime, tone, art }; p.w = on + mark(rime, tone); W[p.w] = p; });
  const ALL = Object.values(W), diff = (a, b) => KS.filter(k => a[k] !== b[k]);
  const BAKE = { 1: ['cá', 'gà', 'lá', 'mũ', 'nhà', 'nho'], 2: ['bàn', 'cam', 'bát', 'nón', 'bóng', 'vòng', 'thang', 'tám'] };
  const SWAP = [['cá', 'lá'], ['lá', 'cá'], ['gà', 'nhà'], ['nhà', 'gà'], ['bóng', 'bát'], ['bát', 'bóng'], ['thang', 'hang'], ['hang', 'thang']], NHAM = [...SWAP, ['vòng', 'võng'], ['võng', 'vòng'], ['vòng', 'võng'], ['võng', 'vòng']];
  // miếng nhiễu chọn tay: không ra chữ lạ (ce, gê), không cặp dễ lẫn theo vùng miền (an ang, on ong, s x, tr ch, l n, hỏi ngã)
  const NHIEU = { on: ['b', 'c', 'm', 'th', 'h', 'v'], r1: ['a', 'o', 'u', 'ê'], r2: ['an', 'am', 'at', 'on', 'ong'], tone: [H, T1, R, Z] }, SIM = [['an', 'ang'], ['on', 'ong'], ['o', 'ô'], [R, NG], ['l', 'n'], ['nh', 'n'], ['nh', 'th']], sim = (a, b) => SIM.some(s => s.includes(a) && s.includes(b) && a !== b);
  const SND = { b: 'bờ', c: 'cờ', g: 'gờ', l: 'lờ', h: 'hờ', m: 'mờ', v: 'vờ', nh: 'nhờ', th: 'thờ', t: 'tờ', n: 'nờ' }, snd = (k, v) => k === 'on' ? SND[v] : v === 'at' ? 'át' : v, KN = { on: 'âm', rime: 'vần', tone: 'dấu' };
  const HEAD = { has: 'Con chọn', need: 'Mình cần', both: 'Miếng này đúng rồi. Cả hai tiếng đều có' }, NONE = { has: 'Bánh con chọn không có dấu.', need: 'Bánh này không cần dấu.', both: 'Miếng này đúng rồi. Cả hai tiếng đều không có dấu.' };
  const say2 = h => (k, v) => v ? [`${HEAD[h]} ${KN[k]}`, snd(k, v)] : [NONE[h]], has = say2('has'), need = say2('need'), both = say2('both'), inn = r => ['Tiếng này có vần', snd('rime', r)], find = r => ['Con tìm hết các bánh có vần', snd('rime', r)];
  const spell = p => [snd('on', p.on), snd('rime', p.rime), ...(p.tone ? [...(p.rime === 'at' ? [] : [p.on + p.rime]), p.tone] : []), p.w];
  const V = {
    make: 'Khách muốn mua bánh này. Con bỏ các miếng bột vào lò nhé.', again: 'Con nghe lại tiếng này.', now: 'Bánh trong lò đang là', swap: 'Con đổi đúng một miếng để thành', on: 'Mình chỉ đổi âm đầu thôi.', rime: 'Mình chỉ đổi vần thôi.', tone: 'Mình chỉ đổi dấu thôi.',
    want: 'Khách gọi bánh này.', got: 'Nhưng lò lại nướng ra bánh này.', bad: 'Con chạm vào miếng bị sai nhé.', fixed: 'Mình thay miếng đúng rồi!', sort: 'Con nghe tên bánh, rồi xếp vào khay có cùng vần nhé.', end: 'Lò bánh thơm phức! Con ghép vần giỏi quá!',
  };

  // ---------- q_vandoi: hai nguyên âm là hai bánh xe
  const A1 = '\u0301', A0 = '\u0300', AR = '\u0309', AN = '\u0323', AX = '\u0303';
  const DOI = {
    'iê': [['k', 'n', A1, '🐜'], ['t', 'n', A0, '💵'], ['b', 'n', AR, AD.bien], ['d', 'u', A0, '🪁']], 'uô': [['ch', 'i', A1, '🍌'], ['ch', 'ng', '', '🔔'], ['m', 'i', AX, '🦟'], ['th', 'c', A1, '💊']],
    'ươ': [['b', 'm', A1, '🦋'], ['gi', 'ng', A0, '🛏️'], ['g', 'ng', '', AD.guong], ['l', 'c', AN, AD.luoc], ['h', 'u', '', '🦒']], ia: [['th', '', A0, '🥄'], ['m', '', A1, AD.mia], ['đ', '', AX, AD.dia]],
    ua: [['c', '', '', '🦀'], ['r', '', A0, '🐢'], ['b', '', A1, '🔨'], ['đ', '', AX, '🥢']], 'ưa': [['ng', '', AN, '🐴'], ['s', '', AX, '🥛'], ['d', '', A0, '🥥'], ['c', '', '', '🪚'], ['c', '', AR, '🚪'], ['l', '', AR, '🔥']],
  };
  const nuc = p => p.end ? p.n[0] + (p.n[1] + p.t).normalize('NFC') : (p.n[0] + p.t).normalize('NFC') + p.n[1];
  const D2 = Object.entries(DOI).flatMap(([n, l]) => l.map(([on, end, t, art], i) => { const p = { n, on, end, t, art, first: !i }; p.w = on + nuc(p) + end; return p; })), CL = ['iê', 'uô', 'ươ'], OP = ['ia', 'ua', 'ưa'], ofn = n => D2.filter(p => p.n === n);
  const ex = n => `${cap(n[0])} với ${n[1]}, như trong từ ${ofn(n)[0].w}.`, RULE = { c: 'Còn chữ phía sau thì dùng ê, ô, ơ.', o: 'Hết chữ phía sau thì dùng a.' }, rule = p => p.end ? RULE.c : RULE.o;
  const X = { turn1: 'Con xoay bánh trước để thành từ này.', turn2: 'Con xoay hai bánh xe để thành từ này.', no: 'Bánh này chưa hợp.', yay: 'Xe chạy êm quá!' };

  // ---------- q_vangan: vần gần giống nhau, nhìn mũ và râu của chữ
  const RG = [
    ['ng', 'an', '', AG.ngan], ['b', 'an', A0, AG.ban], ['l', 'an', '', AG.lan], ['kh', 'ăn', '', '🧣'], ['r', 'ăn', A1, '🐍'], ['ch', 'ăn', '', AG.chan], ['c', 'ân', '', AG.can], ['ch', 'ân', '', '🦶'], ['s', 'ân', '', AG.san],
    ['c', 'am', '', '🍊'], ['t', 'am', A1, digit(8, '#e8457a')], ['x', 'am', A1, AG.xam], ['n', 'ăm', '', digit(5, '#2f8fe0')], ['t', 'ăm', A1, '🛁'], ['n', 'ăm', A0, '🛌'], ['n', 'âm', A1, '🍄'], ['', 'âm', A1, AG.am], ['m', 'âm', A0, '🌱'],
    ['h', 'at', A1, '🎤'], ['b', 'at', A1, '🥣'], ['c', 'at', A1, AG.cat], ['m', 'ăt', A1, '👁️'], ['c', 'ăt', A1, '✂️'], ['m', 'ăt', AN, '😀'], ['m', 'ât', AN, '🍯'], ['t', 'ât', A1, '🧦'], ['nh', 'ât', A1, '🥇'],
    ['n', 'on', A1, AG.non], ['s', 'on', '', '💄'], ['tr', 'on', A0, AG.tron], ['b', 'ôn', A1, digit(4, '#2fae5a')], ['h', 'ôn', '', '😘'], ['ch', 'ôn', A0, '🦨'], ['l', 'ơn', AN, '🐷'], ['s', 'ơn', '', AG.son],
    ['b', 'ut', A1, '🖊️'], ['h', 'ut', A1, '🥤'], ['l', 'ut', AN, AG.lut], ['m', 'ưt', A1, AG.mut], ['n', 'ưt', A1, AG.nut], ['v', 'ưt', A1, '🚮'], ['đ', 'en', A0, '💡'], ['k', 'en', A0, '🎺'], ['l', 'en', '', '🧶'], ['n', 'ên', A1, '🕯️'], ['s', 'ên', '', '🐌'], ['t', 'ên', '', '🏹'],
  ];
  const tn = (r, t) => (r[0] + t).normalize('NFC') + r.slice(1), GAN = RG.map(([on, r, t, art]) => ({ on, r, t, art, w: on + tn(r, t) })), ofr = r => GAN.filter(p => p.r === r), sndr = r => /t$/.test(r) ? tn(r, A1) : r;
  const TRI = [['an', 'ăn', 'ân'], ['am', 'ăm', 'âm'], ['at', 'ăt', 'ât'], ['on', 'ôn', 'ơn']], EASY = [['an', 'ân'], ['am', 'âm'], ['at', 'ât'], ['on', 'ơn'], ['ut', 'ưt'], ['en', 'ên']];
  const FEAT = { a: 'Chữ a không có mũ.', 'ă': 'Chữ á có mũ cong như trăng khuyết.', 'â': 'Chữ ớ có mũ nhọn.', e: 'Chữ e không có mũ.', 'ê': 'Chữ ê có mũ nhọn.', u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.', o: 'Chữ o không có mũ, không có râu.', 'ô': 'Chữ ô có mũ nhọn.', 'ơ': 'Chữ ơ có râu.' };
  const you = r => ['Con chọn vần', sndr(r), FEAT[r[0]]], nd = r => ['Từ này có vần', sndr(r), FEAT[r[0]]];

  // ---------- q_vinen: vì, nên, nhưng
  const say1 = t => cap(t) + '.', join = (a, w, b) => `${cap(a)} ${w} ${b}.`;
  const VI = [{ k: 'mua', e: 'bé mặc áo mưa', c: 'trời mưa', no: ['lanh'] }, { k: 'nang', e: 'bé đội mũ', c: 'trời nắng', no: ['mua', 'lanh'] }, { k: 'lanh', e: 'bé mặc áo ấm', c: 'trời lạnh', no: ['mua'] }, { k: 'heo', e: 'bé tưới cây', c: 'cây héo', no: ['nang'] }, { k: 'khat', e: 'bé uống nước', c: 'bé khát', no: ['nang'] }, { k: 'ban', e: 'bé rửa tay', c: 'tay bẩn', no: [] }];
  const BUON = [{ k: 'khoc', e: 'bé khóc', c: 'bóng bay mất' }, { k: 'nga', e: 'bé ngã', c: 'đường trơn' }], fits = (e, c) => e === c || e.no.includes(c.k), NGUOC = VI.slice(0, 3);
  // câu nối hai tranh: off là hai từ chắc chắn không hợp ("bé thổi bóng nên bóng to lên" cũng nghe được, nên không đưa thẻ nên vào câu ấy)
  const NOI = [...BUON.flatMap(p => [{ a: p.e, w: 'vì', b: p.c, off: ['nên', 'nhưng'] }, { a: p.c, w: 'nên', b: p.e, off: ['vì', 'nhưng'] }]),
    { a: 'bé thổi bóng', w: 'rồi', b: 'bóng to lên', off: ['vì', 'nhưng'] }, { a: 'bé thích táo', w: 'và', b: 'bé thích chuối', off: ['vì', 'nên'] }, { a: 'rùa đi chậm', w: 'nhưng', b: 'rùa vẫn về đích', off: ['vì', 'nên'] }];
  const CHUOI = [{ k: 'mua', p: ['trời mưa', 'bé mặc áo mưa', 'chân vẫn ướt'], w: ['nên', 'nhưng'], x: 'vì' }, { k: 'mu', p: ['trời nắng', 'bé đội mũ', 'gió thổi bay mũ'], w: ['nên', 'nhưng'], x: 'vì' }, { k: 'tron', p: ['đường trơn', 'trời mưa', 'bé ngã'], w: ['vì', 'nên'], x: 'nhưng' }];
  const chain = q => `${cap(q.p[0])} ${q.w[0]} ${q.p[1]} ${q.w[1]} ${q.p[2]}.`, WC = { 'vì': '#8d5be0', 'nên': '#2a9d52', 'nhưng': '#d8315b', 'rồi': '#2f7fe8', 'và': '#c96a00' };
  const MEAN = { 'vì': 'Sau từ vì là lý do.', 'nên': 'Sau từ nên là kết quả.', 'nhưng': 'Sau từ nhưng là điều bất ngờ.', 'rồi': 'Từ rồi nói việc trước, việc sau.', 'và': 'Từ và gộp hai điều lại.' }, NOT = { 'vì': 'Tranh này không phải lý do.', 'nên': 'Tranh này không phải kết quả.', 'nhưng': 'Ở đây không có gì bất ngờ.' };
  const Y = { why: 'Vì sao thế? Con chọn lý do nhé.', then: 'Vậy bé làm gì?', match: 'Con đưa mỗi lý do về đúng cầu nhé.', bug: 'Có một cầu nói ngược. Con tìm nhé.', fine: 'Cầu này nói đúng rồi.', three: 'Con tìm hai từ để nối ba tranh nhé.', which: 'Từ nào nối được hai tranh này?', talk: 'Con nói lại cả câu nhé.' };

  // ---------- câu mới của truyện
  const T = {
    job: 'Con làm thợ nhào bột giúp cô nhé?', yum: 'Lò Bự ăn ngon quá, chảy cả nước miếng!', burp: 'Ợ! Lò Bự ợ to quá, bánh bay khắp sân rồi!', gulp: 'Ối! Lò Bự nuốt luôn hai bánh xe của cô!', donut: 'Mình lấy bánh vòng làm bánh xe nhé.',
    ride: 'Con đạp xe chở bánh ra chợ nhé.', kids: 'A, các bé lò con trốn mẹ ra đây chơi!', eat: 'Mỗi bé chỉ ăn bánh có vần của mình.', home: 'Con đưa các bé về với mẹ Lò nhé.',
    river: 'Mẹ Lò khóc ra cả sông sô cô la kìa!', bridge: 'Con nối đúng câu thì có cầu cho các bé qua.', sad: 'Lò Bự buồn vì nhớ các bé.', joy: 'Các bé về rồi nên Lò Bự vui quá!',
  };
  const story = h => [`${h} ơi, Lò Bự buồn thiu, chẳng chịu nướng bánh!`, T.job];

  // ---------- chữ trên miếng bột
  const INK = { on: '#1f5fc8', rime: '#d92f6b', tone: K }, TONEP = { [H]: '<path d="M26 26l44 34"/>', [T1]: '<path d="M74 26L30 60"/>', [R]: '<path d="M32 30q30-22 34 8 0 14-18 18v12"/>', [NG]: '<path d="M18 58q16-36 34-14t32-14"/>', [Z]: '<circle cx="50" cy="52" r="8"/>' };
  const toneSvg = (t, px) => `<svg viewBox="0 0 100 100"${px ? ` style="width:${px}px;height:${px}px;display:block"` : ''}><g fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">${TONEP[t]}</g></svg>`;
  const chu = (k, v) => k === 'tone' ? toneSvg(v, 74) : `<span style="font-size:74px;line-height:.95;color:${INK[k]}">${v}</span>`;
  const tile = (k, v) => p => { p.soft(0, 0, 0, 1.6, 1.45, .7, k === 'on' ? '#cfe9ff' : k === 'rime' ? '#ffd3e2' : '#fff0a6', { b: .3 }); if (v) p.sign(0, .12, .38, k === 'tone' ? toneSvg(v) : v, { w: 1.4, h: 1.2, bg: 'none', fg: INK[k], board: false }); };
  const bot = c => p => { p.ball(0, .1, 0, 1.45, c, { seg: 14, sy: .24 }); p.ball(.2, .28, .1, .95, DOUGH, { seg: 12, sy: .28 }); };
  const word = (on, mid, end = '') => `<div style="font-size:46px;line-height:1;font-weight:900;text-align:center">${on}<span style="color:#d92f6b">${mid}</span>${end}</div>`;

  // ---------- Lò Bự và các bé lò con
  const lo = p => {
    p.soft(0, .45, 0, 6.6, 4.9, 3, '#ee8a62', { b: .8 }); p.ball(0, 5.1, 0, 2.75, '#ee8a62', { seg: 18, sy: .42, sz: .5 }); for (const s of [-1, 1]) { p.ball(s * 2, .4, .5, .8, '#8a4b32', { seg: 10, sy: .6, sz: 1.3 }); for (let i = 0; i < 4; i++) p.box(s * (i % 2 ? 2.85 : 2.55), .95 + i * .5, 1.49, i % 2 ? .5 : .75, .3, .07, '#d96f4b'); p.ball(s * 3.45, 2.3, .3, .62, '#ff5d6c', { seg: 10, sy: 1.25 }); p.ball(s * 3.2, 2.75, .7, .27, '#ff5d6c', { seg: 7 }); }
    p.cyl(1.7, 5.4, -.3, .62, 1.7, '#c9603f', { seg: 12 }); p.cyl(1.7, 6.9, -.3, .8, .35, CREAM, { seg: 12 });
    p.cyl(0, 2, 1.4, 1.95, .16, CREAM, { rx: PI / 2, seg: 24 }); p.cyl(0, 2, 1.5, 1.7, .1, '#4a2420', { rx: PI / 2, seg: 24 }); for (const s of [-1, 1]) p.box(s * .36, 3.1, 1.6, .62, .5, .08, '#ffffff');
    p.part(0, .75, 1.72, q => { for (let i = -2; i <= 2; i++) { q.cone(i * .5, Math.abs(i) * .22, 0, .36, 1.25 - Math.abs(i) * .22, '#ff9f2e', { seg: 7 }); q.cone(i * .5, Math.abs(i) * .22, .16, .2, .7, '#ffe14d', { seg: 6 }); } }, (g, t) => { g.scale.y = 1 + Math.sin(t * 10) * .14; });
  };
  const matLo = vui => p => { for (const s of [-1, 1]) { if (vui) for (let i = -4; i <= 4; i++) p.ball(s * 1.1 + i * .15, 4.6 - i * i * .032, 1.52, .17, K, { seg: 7 }); else { p.ball(s * 1.05, 4.35, 1.32, .62, '#ffffff', { seg: 14, sz: .45 }); p.ball(s * .95, 4.12, 1.6, .3, K, { seg: 10, sz: .45 }); p.ball(s * 1 + .1, 4.24, 1.74, .1, '#ffffff', { seg: 6 }); } p.ball(s * 2.3, 3.55, 1.42, .36, '#ff9fb2', { seg: 9, sz: .4 }); p.box(s * 1.05, vui ? 5.12 : 4.98, 1.42, 1.1, .2, .16, '#7a3b28', { rz: s * (vui ? -.12 : -.42) }); if (!vui) p.ball(s * 1.25, 3.62, 1.62, .17, CHOCO, { seg: 8, sy: 1.5 }); } };
  const luoi = p => { p.ball(0, .72, 3.05, 2.95, '#ff8fa5', { seg: 18, sy: .1, sz: .5 }); p.box(0, .78, 1.9, 2.2, .3, 1.2, '#ff8fa5'); };
  const SAC = ['#ffd166', '#8fd3ff', '#b7ec9c'];
  // bé lò con: v là nguyên âm (mũ, râu), kieu: áo mưa, mũ, áo ấm…
  const be = (v = 'a', c = SAC[0], kieu = '') => p => {
    const buon = /khóc|ngã|ướt|bay mũ/.test(kieu); if (/áo mưa|ướt/.test(kieu)) c = '#ffd92e'; else if (/ấm/.test(kieu)) c = '#e0596f';
    p.soft(0, .25, 0, 2, 1.85, 1.3, c, { b: .45 }); for (const s of [-1, 1]) { p.ball(s * .55, .2, .2, .32, '#8a4b32', { seg: 8, sy: .65, sz: 1.3 }); p.ball(s * .42, 1.62, .62, .25, '#ffffff', { seg: 10, sz: .4 }); p.ball(s * .4, buon ? 1.55 : 1.64, .74, .13, K, { seg: 8, sz: .4 }); p.ball(s * .8, 1.25, .6, .16, '#ff9fb2', { seg: 7, sz: .4 }); p.ball(s * 1.08, 1, .15, .24, '#8a4b32', { seg: 7 }); }
    p.cyl(0, .82, .6, .5, .08, '#4a2420', { rx: PI / 2, seg: 14 }); if (buon) p.ball(0, .66, .66, .3, c, { seg: 8, sy: .6, sz: .3 }); else p.ball(0, .62, .7, .27, '#ff8fa5', { seg: 8, sy: .55, sz: .6 });
    if (v === 'ă') for (let i = -3; i <= 3; i++) p.ball(i * .3, 2.2 + i * i * .085, 0, .26, '#7b5cd6', { seg: 8 }); else if (/[âêô]/.test(v)) { p.cone(0, 2.05, 0, .85, 1.3, '#e5243b', { seg: 14 }); p.ball(0, 3.35, 0, .2, '#ffd23f', { seg: 7 }); }
    else if (/[ơư]/.test(v)) { p.ball(1, 2.05, .1, .2, K, { seg: 7 }); p.ball(1.2, 2.25, .1, .2, K, { seg: 7 }); p.ball(1.25, 2.55, .1, .18, K, { seg: 7 }); p.ball(1.1, 2.8, .1, .14, K, { seg: 7 }); }
    if (/áo mưa|ướt/.test(kieu)) { p.ball(0, 2, -.12, .95, '#ffc400', { seg: 14, sy: .75 }); p.cyl(0, 2.02, 0, 1.2, .12, '#ffc400', { seg: 16 }); for (let i = 0; i < 2; i++) p.ball(0, .3 + i * .16, .7, .07, K, { seg: 5 }); }
    if (/đội mũ/.test(kieu)) nonRom(p, 2.08); if (/ấm/.test(kieu)) { p.ball(0, 2.05, 0, .9, '#2fae9a', { seg: 13, sy: .8 }); p.cyl(0, 2, 0, .95, .3, '#ffffff', { seg: 14 }); p.ball(0, 2.85, 0, .28, '#ffffff', { seg: 8 }); p.soft(0, .3, .5, 2.2, .34, .5, '#ffd23f', { b: .12 }); p.soft(.65, -.1, .78, .36, .75, .16, '#ffd23f', { b: .06 }); }
    if (/tưới/.test(kieu)) p.at(1.75, 1, .3, 0, q => { q.cyl(0, 0, 0, .5, .75, '#3f8fff', { seg: 12 }); q.cyl(.4, .35, 0, .1, 1, '#3f8fff', { seg: 7, rz: -.9 }); q.ball(1.25, .95, 0, .22, '#3f8fff', { seg: 8 }); q.ring(-.55, .4, 0, .3, .08, '#3f8fff', { seg: 10 }); for (let i = 0; i < 4; i++) q.ball(1.4 + i * .1, .6 - i * .3, i % 2 * .2, .1, '#4db8f5', { seg: 5, sy: 1.5 }); });
    if (/khóc/.test(kieu)) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.ball(s * (.62 + i * .28), 1.45 - i * .35, .8, .16, '#4db8f5', { seg: 7, sy: 1.5 });
    if (/ướt/.test(kieu)) { p.cyl(0, .02, .3, 2, .08, '#4db8f5', { seg: 18 }); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.ball(s * (1.2 + i * .35), .7 + i * .4, .6, .15, '#4db8f5', { seg: 6, sy: 1.5 }); }
  };
  const nonRom = (p, y) => { p.cyl(0, y, 0, 1.3, .1, '#f0cf7a', { seg: 18 }); p.ball(0, y + .05, 0, .72, '#f0cf7a', { seg: 12, sy: .85 }); p.cyl(0, y + .1, 0, .75, .2, '#ff5d6c', { seg: 14 }); };
  // điều xảy ra ngoài trời và việc bé làm, đều là vật thật; cao chừng 3, đứng trên đất
  const may = (p, y, c) => { for (const [x, r] of [[-1.1, .75], [0, 1.05], [1.1, .8]]) p.ball(x, y + r * .3, 0, r, c, { seg: 11, sy: .8, sz: .8 }); };
  const CANH = {
    'trời mưa': p => { may(p, 2.9, '#6d7f9c'); p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) q.ball(-1.35 + (i % 4) * .9 + (i % 3) * .1, .3 + Math.floor(i / 4) * .8 + (i % 2) * .3, .1, .11, '#3fa4ec', { seg: 5, sy: 2.4 }); }, (g, t) => { g.position.y = .35 - (t * 1.6) % .8; }); },
    'trời nắng': p => p.part(0, 2, 0, q => { q.ball(0, 0, 0, 1, '#ffd23f', { seg: 16, sz: .5 }); for (let i = 0; i < 10; i++) q.box(Math.cos(i * .628) * 1.45, Math.sin(i * .628) * 1.45 - .12, 0, .6, .24, .2, '#ff9f2e', { rz: i * .628 }); for (const s of [-1, 1]) q.ball(s * .33, .15, .48, .11, K, { seg: 7 }); q.ball(0, -.25, .47, .2, '#e0522f', { seg: 8, sy: .5, sz: .4 }); }, (g, t) => { g.rotation.z = Math.sin(t) * .15; }),
    'trời lạnh': p => { may(p, 3.2, '#cfe6ff'); p.part(0, 0, 0, q => { for (const [x, y] of [[-1, 2.2], [.1, 1.5], [1.05, 2.1], [-.75, .8], [.9, .75]]) for (let i = 0; i < 3; i++) q.box(x, y - .05, 0, .85, .12, .12, '#5aa9f0', { rz: i * PI / 3 }); }, (g, t) => { g.rotation.y = Math.sin(t * 1.3) * .35; }); p.disc(0, 0, 1.6, '#ffffff', .1); },
    'cây héo': p => { p.cyl(0, 0, 0, .7, 1.05, '#ff8f6b', { r2: .95, seg: 12 }); p.cyl(0, 1, 0, .86, .08, '#dcb888', { seg: 12 }); for (const [x, y] of [[0, 1.3], [.05, 1.75], [.25, 2.1], [.6, 2.25], [.95, 2.1], [1.15, 1.75]]) p.ball(x, y, 0, .17, '#9a9440', { seg: 7, sy: 1.4 }); for (const [x, y, z] of [[1.2, 1.35, .3], [-.35, 1.35, -.4], [.35, 1.6, .5]]) p.ball(x, y, 0, .5, '#c9b34a', { seg: 8, sy: .3, sz: .6, rz: 1.1 * (z > 0 ? 1 : -1) }); },
    'bóng bay mất': p => { may(p, 4.3, '#ffffff'); p.part(0, 2.7, .5, q => { q.ball(0, 0, 0, .95, '#ff5c6c', { seg: 14, sy: 1.15 }); q.cone(0, -1.3, 0, .2, .28, '#ff5c6c', { seg: 7 }); for (let i = 0; i < 5; i++) q.ball(Math.sin(i * 1.4) * .12, -1.45 - i * .22, 0, .05, K, { seg: 4, sy: 2.4 }); q.ball(-.35, .4, .8, .16, '#ffffff', { seg: 6 }); }, (g, t) => { g.position.y = 2.7 + Math.sin(t * 1.6) * .3; g.position.x = Math.sin(t) * .3; }); },
    'đường trơn': p => { p.slab(0, 0, 3.8, 2.6, '#7d8799', .12); for (const x of [-1.2, 0, 1.2]) p.slab(x, 0, .6, .16, '#ffffff', .15); p.cyl(-.8, .06, .6, .85, .1, '#6fd0ff', { seg: 14 }); p.cyl(.95, .06, -.5, .7, .1, '#6fd0ff', { seg: 14 }); for (let i = -2; i <= 2; i++) p.ball(.3 + i * .22, .28 + i * i * .05, .5, .17, '#ffd92e', { seg: 7 }); p.cyl(0, 0, -.9, .08, 1.5, '#7a5236', { seg: 6 }); p.sign(0, 1.4, -.8, '<svg viewBox="0 0 100 90"><path d="M50 6L95 84H5z" fill="#ffd23f" stroke="#2b2140" stroke-width="7" stroke-linejoin="round"/><path d="M50 32v26M50 70v2" stroke="#2b2140" stroke-width="10" stroke-linecap="round"/></svg>', { w: 1.7, h: 1.5 }); },
    'gió thổi bay mũ': p => { be('a', SAC[1], 'gió bay mũ')(p); p.part(1.3, 2.9, .2, q => q.at(0, 0, 0, 0, a => nonRom(a, 0), .85), (g, t) => { g.rotation.z = -.5 + Math.sin(t * 5) * .25; g.position.y = 2.95 + Math.sin(t * 3) * .2; }); for (let i = 0; i < 3; i++) p.soft(-1.75, 1.1 + i * .65, .2, 1.3 - i * .2, .13, .13, '#8fb4d6', { b: .05 }); },
    'chân vẫn ướt': p => be('a', SAC[0], 'ướt')(p), 'bé ngã': p => { p.at(-.9, .1, 0, 0, q => { const M = q.M; q.M = M.clone().multiply(new q.T.Matrix4().makeRotationZ(-1.25)).multiply(new q.T.Matrix4().makeTranslation(-1, 0, 0)); be('a', SAC[1], 'ngã')(q); q.M = M; }); for (let i = 0; i < 3; i++) p.ball(.2 + i * .5, 2.5 + (i % 2) * .3, .3, .18, '#ffd23f', { seg: 5 }); },
  };
  const ly = (p, x, y, z, k = 1, rz = 0) => p.at(x, y, z, 0, q => { q.cyl(0, 0, 0, .38, .95, '#dff4ff', { r2: .48, seg: 12, rz }); q.cyl(0, .06, .04, .4, .62, '#3fa4ec', { r2: .47, seg: 12, rz }); }, k);
  const tim = (p, x, y) => { for (const s of [-1, 1]) p.ball(x + s * .2, y, 0, .28, '#f0344b', { seg: 9 }); p.cone(x, y - .06, 0, .44, .6, '#f0344b', { seg: 12, rz: PI }); };
  const rua = p => { p.ball(0, .75, 0, 1.05, '#4fa64a', { seg: 14, sy: .75, sz: .8 }); for (const [x, y] of [[0, 1.05], [-.5, .85], [.5, .85]]) p.ball(x, y, .68, .24, '#8fd86f', { seg: 7, sz: .35 }); p.ball(1.25, .95, 0, .42, '#a5dd7c', { seg: 10 }); for (const s of [-1, 1]) p.ball(1.4, 1.1, s * .3, .1, K, { seg: 6 }); p.ball(1.5, .85, .26, .06, '#d8315b', { seg: 5 }); for (const x of [-.6, .6]) for (const s of [-1, 1]) p.ball(x, .2, s * .45, .26, '#a5dd7c', { seg: 7 }); p.cone(-1.1, .5, 0, .16, .4, '#a5dd7c', { seg: 5, rz: PI / 2 }); };
  Object.assign(CANH, {
    'bé khát': p => { be('a', SAC[1], 'bé khát')(p); for (const s of [-1, 1]) p.ball(s * 1.15, 1.9, .5, .15, '#4db8f5', { seg: 6, sy: 1.5 }); p.ball(1.15, 2.35, 0, .16, '#ffffff', { seg: 7 }); p.ball(1.4, 2.7, 0, .22, '#ffffff', { seg: 8 }); p.ball(1.75, 3.6, -.1, .95, '#ffffff', { seg: 14, sz: .3 }); ly(p, 1.75, 3.15, .3, .95); },
    'bé uống nước': p => { be('a', SAC[1], 'bé uống nước')(p); ly(p, .62, .72, 1.05, 1.15, .75); p.ball(.95, .95, .75, .24, '#8a4b32', { seg: 7 }); },
    'tay bẩn': p => { for (const s of [-1, 1]) p.at(s * .95, .2, 0, 0, q => { const c = '#ffd3ad'; q.cyl(0, -.1, 0, .32, .6, c, { seg: 10 }); q.ball(0, .95, 0, .68, c, { seg: 12, sz: .4 }); for (let i = 0; i < 4; i++) q.ball(-.45 + i * .3, 1.75 - Math.abs(i - 1.5) * .12, 0, .17, c, { seg: 7, sy: 2.5 }); q.ball(-s * .72, 1.1, 0, .18, c, { seg: 7, sy: 1.9, rz: s * .7 }); for (const [x, y, d] of [[-.2, 1.1, .24], [.25, .8, .2], [.1, 1.4, .15], [-.42, 1.8, .13], [.18, 1.95, .12], [-.1, .55, .15]]) q.ball(x, y, .25, d, '#7a4a22', { seg: 7, sz: .4 }); }); },
    'bé rửa tay': p => { p.at(-.7, 0, 0, 0, be('a', SAC[1], 'bé rửa tay')); p.cyl(1.25, 0, .2, .3, .8, '#ffffff', { seg: 10 }); p.cyl(1.25, .75, .2, .6, .4, '#ffffff', { r2: .95, seg: 16 }); p.cyl(1.25, 1.1, .2, .8, .08, '#6fd0ff', { seg: 14 }); p.cyl(1.95, 1.1, -.1, .11, 1.1, '#8b98ad', { seg: 7 }); p.soft(1.6, 2.1, -.05, .95, .2, .22, '#8b98ad', { b: .07 }); p.cyl(1.25, 1.15, 0, .1, .95, '#3fa4ec', { seg: 7 }); p.ball(.8, 1.35, .45, .26, '#8a4b32', { seg: 7 }); for (const [x, y, d] of [[.9, 1.55, .22], [1.5, 1.4, .24], [1.25, 1.65, .16], [.65, 1.85, .13], [1.7, 1.75, .15]]) p.ball(x, y, .6, d, '#eafaff', { seg: 8 }); },
    'bé thổi bóng': p => { p.at(-.6, 0, 0, 0, be('a', SAC[1], 'bé thổi bóng')); p.cyl(-.1, .72, .85, .07, .45, '#ff5c6c', { seg: 6, rz: -PI / 2 }); p.ball(.65, .78, .85, .4, '#ff5c6c', { seg: 10, sx: 1.2 }); },
    'bóng to lên': p => { p.at(-1.1, 0, 0, 0, be('a', SAC[1], 'bóng to lên')); p.cyl(-.55, .8, .8, .07, .4, '#ff5c6c', { seg: 6, rz: -PI / 2 }); p.part(1.05, 1.75, .5, q => { q.ball(0, 0, 0, 1.4, '#ff5c6c', { seg: 18 }); q.ball(-.5, .6, 1.05, .22, '#ffffff', { seg: 7 }); }, (g, t) => { g.scale.setScalar(.95 + Math.sin(t * 2) * .06); }); },
    'bé thích táo': p => { p.at(-.8, 0, 0, 0, be('a', SAC[1], 'bé thích táo')); p.ball(1.15, .7, .3, .68, '#f0344b', { seg: 14, sy: .95 }); p.cyl(1.15, 1.25, .3, .06, .35, '#6b4a35', { seg: 5 }); p.ball(1.42, 1.5, .3, .24, '#5cc54a', { seg: 7, sy: .4 }); tim(p, 1.15, 2.4); },
    'bé thích chuối': p => { p.at(-.8, 0, 0, 0, be('a', SAC[1], 'bé thích chuối')); for (let i = -4; i <= 4; i++) p.ball(1.2 + i * .19, .35 + i * i * .055, .3, .29 - Math.abs(i) * .025, '#ffd21f', { seg: 8 }); for (const s of [-1, 1]) p.ball(1.2 + s * .84, 1.36, .3, .13, '#7a5236', { seg: 6 }); tim(p, 1.2, 2.4); },
    'rùa đi chậm': p => { p.part(0, 0, 0, q => q.at(.35, 0, 0, 0, rua, 1.05), (g, t) => { g.position.x = Math.sin(t * .7) * .22; }); p.at(-1.75, 0, .3, 0, q => { q.soft(.1, 0, 0, 1.2, .24, .45, '#f0cf9a', { b: .1 }); q.ball(0, .5, 0, .42, '#d98d43', { seg: 10, sz: .6 }); q.ball(0, .52, .22, .2, '#8a5a34', { seg: 7, sz: .3 }); q.ball(.6, .4, 0, .2, '#f0cf9a', { seg: 7 }); }, .8); },
    'rùa vẫn về đích': p => { for (const s of [-1, 1]) p.cyl(s * 1.75, 0, -.5, .13, 3.1, '#8a5a34', { seg: 7 }); for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) p.box(-1.6 + i * .4, 2.6 + j * .4, -.5, .4, .4, .14, (i + j) % 2 ? '#ffffff' : K); p.at(0, 0, .2, 0, rua, 1.05); for (let i = 0; i < 6; i++) p.ball(-1.2 + i * .48, 2 + (i % 2) * .3, .3, .12, SAC[i % 3], { seg: 5 }); },
  });
  const ke = h => p => { p.cyl(0, 0, 0, 1, .16, CREAM, { seg: 16 }); p.cyl(0, .1, 0, .28, h - .2, '#ff9fc4', { seg: 10 }); p.cyl(0, h - .2, 0, 2.05, .2, CREAM, { seg: 22 }); };
  for (const t of ['bé mặc áo mưa', 'bé đội mũ', 'bé mặc áo ấm', 'bé tưới cây', 'bé khóc']) CANH[t] = p => be('a', SAC[1], t)(p);
  const cau = (w, L = 7.4) => p => { p.soft(0, 0, 0, L, .5, 1.7, CRUST, { b: .24 }); for (let i = 0; i < 5; i++) p.soft(-L * .36 + i * L * .18, .42, -.2, .22, .14, 1.1, '#ffe0a0', { b: .06, ry: .5 }); if (w) p.sign(0, .1, .92, w, { w: L > 5 ? 2.5 : 1.7, h: L > 5 ? 1.1 : .85, bg: WC[w], fg: '#ffffff', frame: CREAM }); };
  const ho = (rx, rz) => p => { p.ball(0, .02, 0, rx, CHOCO, { seg: 22, sy: .035, sz: rz / rx }); for (let i = 0; i < 5; i++) p.ball((i - 2) * rx * .3, .1, (i % 2 ? .4 : -.3) * rz, .28, '#a66a40', { seg: 7, sy: .3 }); };

  // ---------- bánh nướng ra hình thật
  const seg = (p, x1, y1, x2, y2, r, c, z = 0) => { const L = Math.hypot(x2 - x1, y2 - y1); p.cyl(x1, y1, z, r, L, c, { seg: 8, rz: -Math.atan2(x2 - x1, y2 - y1) }); };
  const BANH = {
    'cá': p => { p.ball(0, 1, 0, 1, '#ff9f43', { seg: 14, sy: .68, sz: .45 }); p.cone(1.55, 1, 0, .62, .85, '#ff7a3d', { seg: 4, rz: PI / 2 }); p.cone(0, 1.5, 0, .35, .55, '#ff7a3d', { seg: 4 }); p.ball(-.55, 1.15, .4, .16, '#ffffff', { seg: 8 }); p.ball(-.57, 1.15, .52, .08, K, { seg: 6 }); for (let i = 0; i < 3; i++) p.ball(.05 + i * .3, 1, .44 - i * .06, .13, '#ffd08a', { seg: 6, sz: .3 }); },
    'gà': p => { p.ball(0, .85, 0, .75, '#ffffff', { seg: 12, sz: .75 }); p.ball(-.55, 1.6, 0, .42, '#ffffff', { seg: 10 }); p.cone(-.98, 1.6, 0, .15, .35, '#ff9f2e', { seg: 5, rz: PI / 2 }); for (let i = 0; i < 3; i++) p.ball(-.72 + i * .2, 2.03, 0, .16, '#f0344b', { seg: 7 }); p.ball(-.75, 1.7, .33, .07, K, { seg: 6 }); p.ball(.7, 1.3, 0, .4, '#e8a95c', { seg: 8, sy: 1.3, sz: .5, rz: -.6 }); p.ball(.1, .9, .55, .38, '#f0d9b0', { seg: 8, sy: .7, sz: .4 }); for (const s of [-1, 1]) p.cyl(s * .22, 0, 0, .07, .3, '#ff9f2e', { seg: 5 }); },
    'lá': p => { p.ball(0, 1.2, 0, .8, '#5cc54a', { seg: 14, sy: 1.35, sz: .22 }); p.cone(0, 2, 0, .42, .75, '#5cc54a', { seg: 10 }); p.box(0, .1, .16, .1, 2.2, .08, '#2f8f3f'); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.box(s * .28, .75 + i * .45, .18, .55, .07, .06, '#2f8f3f', { rz: s * .6 }); },
    'mũ': p => { p.ball(0, .7, 0, 1, '#4a95ff', { seg: 16, sy: .9 }); p.soft(-1.05, .45, .2, 1.3, .16, 1.3, '#2f6fd8', { b: .07 }); p.ball(0, 1.62, 0, .16, '#ffd23f', { seg: 7 }); p.ball(0, .95, .9, .26, '#ffd23f', { seg: 8, sz: .3 }); },
    'nhà': p => { p.box(0, 0, 0, 1.8, 1.25, 1.2, '#ffe08a'); p.roof(0, 1.25, 0, 1.6, 1, 2.2, '#e8636f', { ry: PI / 2 }); p.box(-.4, 0, .62, .5, .85, .06, '#9a6238'); p.box(.45, .45, .62, .5, .5, .06, '#8fd9ff'); },
    'nho': p => { [[0, .3], [-.32, .75], [.32, .75], [-.6, 1.2], [0, 1.2], [.6, 1.2], [-.3, 1.6], [.32, 1.6]].forEach(([x, y], i) => p.ball(x, y, i % 2 * .15, .36, i % 3 ? '#8d5be0' : '#a77bf0', { seg: 9 })); p.cyl(0, 1.85, 0, .07, .45, '#6b4a35', { seg: 5 }); p.ball(.38, 2.15, 0, .36, '#5cc54a', { seg: 7, sy: .4 }); },
    'bàn': p => { p.box(0, 1.05, 0, 2.5, .22, 1.4, '#d9925a'); for (const s of [-1, 1]) for (const z of [-.5, .5]) p.box(s * 1.05, 0, z, .2, 1.05, .2, '#a9643a'); p.cyl(-.5, 1.27, 0, .22, .45, '#7cc8ff', { seg: 8 }); p.ball(-.5, 1.9, 0, .28, '#ff7a9c', { seg: 8 }); },
    'cam': p => { p.ball(0, .95, 0, .95, '#ff9a2e', { seg: 16 }); p.cyl(0, 1.85, 0, .07, .28, '#6b4a35', { seg: 5 }); p.ball(.34, 2, 0, .36, '#5cc54a', { seg: 8, sy: .35 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 2) * .6, .6 + i * .13, .75, .04, '#d97a1a', { seg: 4 }); },
    'bát': p => { p.cyl(0, 0, 0, .45, .2, '#4a95ff', { seg: 12 }); p.cyl(0, .15, 0, .5, .85, '#7cc8ff', { r2: 1.2, seg: 18 }); p.cyl(0, .92, 0, 1.24, .12, '#ffffff', { seg: 18 }); p.cyl(0, .98, 0, 1.08, .1, '#ffd97a', { seg: 16 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.26) * .6, 1.12, Math.sin(i * 1.26) * .6, .16, ['#ff7a6b', '#7ed957'][i % 2], { seg: 6 }); },
    'nón': p => { p.cone(0, .35, 0, 1.45, 1.35, '#ffe7a8', { seg: 20 }); for (let i = 1; i < 4; i++) p.cyl(0, .35 + i * .3, 0, 1.47 - i * .32, .05, '#d3a548', { seg: 18 }); for (const s of [-1, 1]) p.ball(s * .75, .15, .35, .1, '#ff7a9c', { seg: 6, sy: 2.6 }); },
    'bóng': p => { p.ball(0, 1.55, 0, .9, '#ff5c6c', { seg: 16, sy: 1.12 }); p.cone(0, .38, 0, .2, .26, '#ff5c6c', { seg: 7 }); p.cyl(0, 0, 0, .04, .42, K, { seg: 4 }); p.ball(-.35, 1.95, .7, .17, '#ffffff', { seg: 7 }); },
    'vòng': p => { p.ring(0, 1.15, 0, .85, .2, '#ffd23f', { seg: 20 }); for (let i = 0; i < 10; i++) p.ball(Math.cos(i * .628) * .85, 1.15 + Math.sin(i * .628) * .85, .18, .15, ['#ff5d8f', '#5cc8ff', '#7ed957'][i % 3], { seg: 7 }); },
    'võng': p => { for (const s of [-1, 1]) { p.cyl(s * 1.5, 0, 0, .14, 2.1, '#8a5a34', { seg: 7 }); p.ball(s * 1.5, 2.1, 0, .2, '#8a5a34', { seg: 7 }); } for (let i = -5; i <= 5; i++) p.soft(i * .25, .55 + i * i * .045, 0, .32, .12, 1, i % 2 ? '#ff8fb0' : '#ffffff', { b: .04, rz: i * .11 }); },
    'thang': p => { for (const s of [-1, 1]) p.box(s * .5, 0, 0, .18, 2.7, .18, '#ffb84d'); for (let i = 0; i < 5; i++) p.box(0, .3 + i * .5, 0, 1, .15, .15, '#e08a2e'); },
    'hang': p => { p.ball(0, .75, 0, 1.45, '#8f8a9c', { seg: 12, sy: .95, sz: .8 }); p.ball(-1.05, .4, .3, .65, '#a49eb0', { seg: 8 }); p.ball(1.1, .35, .3, .6, '#7d788a', { seg: 8 }); p.ball(0, .55, .95, .72, '#2a2338', { seg: 12, sy: 1.1, sz: .35 }); for (const s of [-1, 1]) p.ball(s * .2, .75, 1.2, .1, '#ffe14d', { seg: 6 }); },
    'tám': p => { p.ring(0, .62, 0, .5, .2, '#e8457a', { seg: 16 }); p.ring(0, 1.65, 0, .42, .18, '#e8457a', { seg: 16 }); },
  };
  const banhMi = p => { p.ball(0, .3, 0, .75, CRUST, { seg: 10, sy: .55, sz: .7 }); for (let i = -1; i <= 1; i++) p.soft(i * .32, .6, 0, .12, .1, .5, '#ffe9bd', { b: .04, ry: .4 }); };
  const khayBanh = c => p => { p.cyl(0, 0, 0, 1.25, .14, '#ffffff', { seg: 18 }); p.cyl(0, .12, 0, 1, .4, CRUST, { r2: 1.1, seg: 16 }); p.ball(0, .52, 0, 1.08, c, { seg: 14, sy: .35 }); };

  // ---------- xe bánh vòng (quay đầu sang trái)
  const khungXe = p => {
    const c = '#ffb61e', r = .11; seg(p, -1.9, 1.45, -1.35, 3.3, r, c); seg(p, -1.35, 2.9, .75, 2.7, r, c); seg(p, .75, 2.7, 1.9, 1.45, r, c); seg(p, -1.3, 2.9, .2, 1.35, r, c); seg(p, .2, 1.35, 1.9, 1.45, r, c); seg(p, .2, 1.35, .85, 3.05, r, c); p.soft(.88, 3, 0, 1, .22, .6, '#7a3b28', { b: .1 });
    p.box(-1.4, 3.25, 0, .16, .16, 1.5, K); p.ball(.2, 1.35, 0, .25, K, { seg: 8 }); p.at(2.35, 2.75, 0, 0, q => { q.box(0, 0, 0, 1.5, .75, 1.2, '#d99a55'); for (let i = 0; i < 3; i++) q.ball(-.45 + i * .45, .9, .1, .32, i % 2 ? '#e8a95c' : '#d98d43', { seg: 7, sy: 1.4 }); q.box(0, -.25, 0, .16, .3, .8, c); });
  };
  const banhXe = (x, rear) => p => { const c = rear ? '#ff6fa5' : '#4a95ff'; p.ring(0, 0, 0, 1.02, .4, CRUST, { seg: 20 }); p.ring(0, 0, .13, 1.02, .34, c, { seg: 20 }); for (let i = 0; i < 9; i++) p.box(Math.cos(i * .698) * 1.05, Math.sin(i * .698) * 1.05 - .05, .5, .26, .1, .06, ['#ffffff', '#ffd23f', '#7ed957'][i % 3], { rz: i * 1.9 }); p.cyl(0, 0, .02, .72, .16, '#ffffff', { rx: PI / 2, seg: 18 }); p.sign(0, -.68, .22, x || '?', { w: 1.2, h: 1.3, bg: 'none', fg: x ? (rear ? '#d92f6b' : '#1f5fc8') : '#a89c88', board: false }); };

  const LOOK = [{ kind: 'elephant', top: '#ff9fc4', bottom: '#b05fc9', hat: 'bow', hatColor: '#ffd23f' }, { kind: 'frog', top: '#ffb84d', bottom: '#d9731a', hat: 'top', hatColor: '#7b5cd6' }, { kind: 'panda', top: '#5fb8f3', bottom: '#3f6fd8', hat: 'cap', hatColor: '#ff5d6c' }];

  async function steps(m, lv) {
    const B = C.blocks.bakery, bx = B.x, fz = B.z + 8, P = C.player, L1 = lv === 1, oz = fz - 7, AT = { x: bx, z: fz + 3.2 }, AX2 = { x: bx, z: fz + 3.6 }, HK = 2.6, SH2 = { x: bx, y: 2.4, z: fz + .9, yaw: 0, dist: 24, pitch: .5 }, SH = { x: bx, y: 3.3, z: fz - 1, yaw: 0, dist: 23, pitch: .37 }, fast = () => C.auto && C.auto !== 'walk';
    const scene = s => { if (!P.frozen) C.freeze(true); m.shot({ yaw: 0, pitch: .3, ...s }); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const puff = (x, y, z, c = '#ffffff', n = 7) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, q = m.prop(p => p.ball(0, 0, 0, .42, i % 2 ? c : '#fff3d6', { seg: 7 }), x, y, z, { shadow: false }); quiet((async () => { await m.tween(600, u => { q.g.position.set(x + Math.cos(a) * u * 2, y + .14 + Math.sin(a) * u * 1.3 + u, z + .3); q.g.scale.setScalar(1.05 - u); }); q.remove(); })()); } };
    const nhin = async () => { for (let i = 0; i < 24 && (Math.cos(C.view.yaw) < .99 || i < 3); i++) await m.nap(150); };      // đợi máy quay xoay tới nơi (tối đa 3,6 giây) rồi mới nói
    const hop = (r, h = .7, ms = 420) => m.tween(ms, u => { r.g.position.y = r.y0 + Math.sin(u * PI) * h; });

    // ---------- Lò Bự ở sau sân, lưỡi là cái khay để bột
    const than = m.prop(lo, bx, 0, oz, { sr: 3.4 }), buon = m.prop(matLo(false), bx, 0, oz, { shadow: false }), vui = m.prop(matLo(true), bx, 0, oz, { shadow: false }), le = m.prop(luoi, bx, 0, oz, { shadow: false }), LO = [than, buon, vui, le]; vui.g.visible = false;
    const mat = v => { vui.g.visible = v; buon.g.visible = !v; }, nhai = async (n = 4, ms = 1000) => { G.sfx('pop'); await m.tween(ms, u => { const w = Math.abs(Math.sin(u * PI * n)) * .13; LO.forEach(a => a.g.scale.set(1 + w * .7, 1 - w, 1)); }); LO.forEach(a => a.g.scale.setScalar(1)); };
    const nay = (h = 1, n = 2) => m.tween(900, u => { const y = Math.abs(Math.sin(u * PI * n)) * h; LO.forEach(a => { a.g.position.y = a.y0 + y; }); }), khoi = c => puff(bx + 1.7, 7.4, oz - .2, c, 6);

    // ---------- miếng bột trên lưỡi
    let mieng = {}; const cho = i => [bx + (i - 1) * 1.85, .95, oz + 3.1];
    const dat = (k, v, still) => { if (mieng[k]) mieng[k].remove(); mieng[k] = null; if (!v) return; const i = KS.indexOf(k), t = mieng[k] = m.prop(tile(k, v), ...(still ? cho(i) : [P.x, 1, P.z]), { shadow: false }); if (!still) quiet(t.move(...cho(i), 480, 2.4)); };
    const docVan = async p => { const s = spell(p), go = async (ks, t) => { ks.forEach(k => mieng[k] && quiet(hop(mieng[k], .55))); await m.say(t); }; await go(['on'], s[0]); await go(['rime'], s[1]); if (p.tone) { if (s.length === 5) await go(['on', 'rime'], s[2]); await go(['tone'], p.tone); } await go(KS, p.w); };
    // nuốt bột, nhai, phun bánh ra chỗ (x, z)
    const nuong = async (w, x, z, k = 1.35) => {
      await Promise.all(KS.map((q, i) => mieng[q] && m.tween(420 + i * 90, ((t, x0, z0) => u => { t.g.position.set(x0 + (bx - x0) * u, t.y0 + Math.sin(u * PI) * 1.2, z0 + (oz + 1.6 - z0) * u); t.g.scale.setScalar(1.01 - u * .8); })(mieng[q], mieng[q].x, mieng[q].z)))); KS.forEach(q => dat(q, '')); le.g.visible = false;
      await nhai(4, 1100); khoi('#ffd97a'); G.sfx('star'); const b = m.prop(BANH[w], bx, 2, oz + 1.8, { sr: 1.2 }); le.g.visible = true; await m.tween(850, u => { b.g.position.set(bx + (x - bx) * u, 2 + (.14 - 2) * u + Math.sin(u * PI) * 4.2, oz + 1.8 + (z - oz - 1.8) * u); b.g.scale.setScalar(k * (.25 + .75 * u)); b.g.rotation.y = (1 - u) * 7; }); b.x = x; b.z = z; b.y0 = .14; return b;
    };

    // ---------- khách tới mua bánh
    const khach = (look, x, z) => { const r = m.prop(() => { }, x, 0, z), v = C.villager(look), off = tick(t => v.pose(r.anim || 'idle', t)); r.g.add(v.g); r.go = async (tx, tz, ms = 1200) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = .5; r.anim = 'idle'; }; r.di = async () => { try { await r.go(bx - 17, fz - 2, 1500); } finally { off(); r.remove(); } }; return r; };
    const goi = html => m.label(`<div class="CT-c item">${html}</div>`, { x: bx - 8.6, y: 3.2, z: fz - 5 }, { far: 300, ref: 24, max: 1.1 }), ks = G.shuffle(LOOK), KX = bx - 8.8, KZ = fz - 5, BX = bx - 6, BZ = fz - 3.4;

    // ---- nhào bột: bé giẫm vào miếng nào, miếng ấy nhảy lên lưỡi Lò Bự
    const nhao = async (p, start) => {
      const st = { on: '', rime: '', tone: '', ...start }, pre = { ...st }, k0 = start && start.on ? diff(start, p)[0] : '', src = p.rime.length > 1 ? NHIEU.r2 : NHIEU.r1, extra = (k, l, have) => { const v = l.find(x => !have.includes(x) && !have.some(h => sim(h, x)) && !(k === 'on' && x === 'c' && /^[ê]/.test(p.rime))); return v ? [v] : []; };
      const opt = {}; for (const [k, l] of [['on', NHIEU.on], ['rime', src], ['tone', NHIEU.tone]]) { const have = [...new Set([p[k], st[k]])].filter(Boolean); opt[k] = have.length > 1 ? have : [...have, ...extra(k, G.shuffle([...l]), have)]; if (k === 'on' && opt.rime) opt.rime = opt.rime.filter(Boolean); }
      if (L1) { opt.tone = []; opt.rime = opt.rime.filter(r => r === p.rime || !(r === 'ê' && opt.on.some(o => 'cg'.includes(o)))); if (opt.rime.length < 2) opt.rime.push(p.rime === 'o' ? 'a' : 'u'); }
      const put = (k, v) => { st[k] = v; dat(k, v); quiet(G.say(snd(k, v))); }, same = () => KS.forEach(k => { if (st[k] && !mieng[k]) dat(k, st[k], true); }); same();
      await m.make({ key: `${k0 ? 'doi' : 'ghep'}-${p.w}`, label: k0 ? `Đổi “${start.w}” thành “${p.w}”` : `Ghép tiếng “${p.w}”`, skill: 'tv.van', okAt: [9.4, 4.6], shot: { y: 3, z: -1.4, dist: 23, pitch: .4 },
        build: a => {
          const row = (k, xs, z) => G.shuffle([...opt[k]]).forEach((v, i) => { const s = a.pad(xs[i], z, chu(k, v), async s => { put(k, v); await m.tween(260, u => s.pad.g.scale.set(1 + Math.sin(u * PI) * .35, 1 - Math.sin(u * PI) * .6, 1 + Math.sin(u * PI) * .35)); }, { build: bot(k === 'on' ? BLUE : k === 'rime' ? PINK : '#ffd23f'), pad: false, y: 1, r: 1.7 }); s.kk = k; });
          row('on', [-8.7, -4.5], -.3); row('rime', [4.5, 8.7], -.3); if (opt.tone.length) row('tone', [-8.7, -4.5], 4.6);
        },
        check: () => { const d = diff(st, p); return (k0 && d.find(k => st[k] !== pre[k])) || d[0] || true; }, reset: () => { KS.forEach(k => { const v = pre[k] || (st[k] === p[k] ? st[k] : ''); st[k] = v; dat(k, v, true); }); if (!diff(st, p).length) { st.on = ''; dat('on', ''); } },
        wrong: () => { KS.forEach(k => { st[k] = p[k]; }); const k = one(KS.filter(q => opt[q].some(v => v !== p[q] && v !== pre[q])).concat(k0 ? [k0] : [])) || 'on'; st[k] = opt[k].find(v => v !== p[k] && v !== pre[k]) || pre[k]; KS.forEach(q => dat(q, st[q], true)); },
        solve: async f => { for (const k of KS) if (st[k] !== p[k]) { st[k] = p[k]; dat(k, p[k], f); if (!f) await m.say(p[k] ? snd(k, p[k]) : need(k, '')); } },
        ask: () => m.say(k0 ? [V.now, start.w, V.swap, p.w] : [V.make, p.w]), explain: k => m.say([...(st[k] ? has(k, st[k]) : []), V.again, p.w, ...need(k, p[k])]), brief: k => m.say(need(k, p[k])),
        after: () => docVan(p) });
    };

    // ================= 1. nhào âm đầu với vần, bánh hiện hình thật
    const kh = khach(ks[0], bx - 15, fz - 4.6); scene({ x: bx - 2, z: oz + 1.5, y: 3, dist: 16 }); quiet(m.say(T.sad)); await kh.go(KX, KZ, 1500); await m.nap(700);
    const [w0, w1] = lv === 3 ? one(SWAP) : [null, one(BAKE[lv])], p1 = W[w1]; let lb = goi(pic(p1.art, 110)); kh.anim = 'talk'; await nhao(p1, w0 ? W[w0] : L1 ? { tone: p1.tone } : null); kh.anim = 'idle';
    scene({ x: bx - 3, z: oz + 2, y: 3, dist: 16.5 }); lb.remove(); const cake = await nuong(w1, BX, BZ); kh.anim = 'cheer'; if (w0) await m.say(V[diff(W[w0], p1)[0]]); await m.say(T.yum); quiet(kh.di()); quiet(cake.move(bx - 14, 0, fz - 2, 1500, 1).then(() => cake.remove()));

    // ================= 2. mức 2: Lò Bự ợ, bánh bay khắp sân. Mức 3: lò nướng nhầm một miếng
    if (lv === 2) {
      const r = one(['an', 'at', 'am', 'on', 'ong', 'ang']), good = any(ALL.filter(p => p.rime === r), 3), bad = any(ALL.filter(p => p.rime.length > 1 && p.rime !== r && !sim(p.rime, r) && !(r === 'ang' && p.rime === 'ong') && !(r === 'ong' && p.rime === 'ang')), 3), CO = [PINK, '#fff3d6', '#b7ec9c', '#ffd97a', '#cdb4ff', '#8fd3ff'];
      const spots = G.shuffle([[-9.9, -2.4], [-2.7, -2], [2.7, -2], [9.9, -2.4], [-6.2, 3.6], [6.2, 3.6]]).map(([x, z]) => ({ x: bx + x + Math.random() * .6 - .3, z: fz + z + Math.random() * .5 }));
      scene({ x: bx, z: oz + 3, y: 3.4, dist: 19, pitch: .36 }); quiet(m.walk(bx + 7.4, fz + 4.4)); const say = m.say(T.burp); quiet(say); await nhai(2, 700); khoi('#ffd97a'); const bay = spots.map((s, i) => m.prop(khayBanh(CO[i]), bx, 2.4, oz + 1.8, { shadow: false })); G.sfx('pop'); await Promise.all(bay.map((b, i) => b.move(spots[i].x, 0, spots[i].z, 800 + i * 70, 4 + i % 3))); await say; bay.forEach(b => b.remove());
      await m.collect({ key: 'ke-' + r, label: `Tìm hết bánh có vần “${r}”`, skill: 'tv.van', spots, shot: { x: bx, z: fz - .8, y: 2, yaw: 0, dist: 23, pitch: .5 }, items: [...good, ...bad].map((p, i) => ({ ok: p.rime === r, p, build: khayBanh(CO[i]), y: 1.1, html: pic(p.art, 64) + word(p.on, mark(p.rime, p.tone)) })), ask: find(r),
        explain: o => [o.p.w, ...inn(o.p.rime), ...need('rime', r)], brief: o => [...inn(o.p.rime), ...need('rime', r)], found: async o => { const b = m.prop(khayBanh(PINK), P.x, 2, P.z, { shadow: false }); quiet(b.move(bx, 1.6, oz + 1.9, 700, 2.5).then(async () => { b.remove(); await nhai(1, 300); })); await m.say(o.p.w); } });
    } else if (lv === 3) {
      const [want, got] = one(NHAM.filter(q => !q.includes(w1) && !q.includes(w0))), p = W[want], b = W[got], k1 = diff(p, b)[0], k2 = khach(ks[1], bx - 15, fz - 4.6); lb = goi(pic(p.art, 110));
      scene({ x: bx - 3, z: oz + 2, y: 3, dist: 16.5 }); quiet(k2.go(KX, KZ, 1300)); await m.say([V.want, want]); KS.forEach(k => dat(k, b[k], true)); const sai = await nuong(got, BX, BZ); k2.anim = 'talk'; await m.say([V.got, got]);
      await m.choose({ key: `nham-${want}-${got}`, label: `Tìm miếng sai: “${got}” phải là “${want}”`, skill: 'tv.van', at: { x: bx + 3.6, z: AX2.z }, shot: SH2, gap: 5.4, options: KS.filter(k => b[k] || p[k]).map(k => ({ k, ok: k === k1, build: bot(k === 'on' ? BLUE : k === 'rime' ? PINK : '#ffd23f'), pad: false, y: 1, html: b[k] ? chu(k, b[k]) : '∅' })),
        ask: again => m.say(again ? [V.want, want, V.got, got, V.bad] : V.bad), explain: o => m.say([...both(o.k, p[o.k]), want, got]), brief: () => m.say([want, got]), after: () => m.say([...need(k1, p[k1]), V.fixed]) });
      scene({ x: bx - 3, z: oz + 2, y: 3, dist: 16.5 }); quiet(sai.move(bx, 2, oz + 1.6, 600, 3).then(() => sai.remove())); KS.forEach(k => dat(k, p[k], true)); await m.nap(700); lb.remove(); const dung = await nuong(want, BX, BZ); k2.anim = 'cheer'; await m.nap(800); quiet(k2.di()); quiet(dung.move(bx - 14, 0, fz - 2, 1500, 1).then(() => dung.remove()));
    }

    // ================= 3. Lò Bự nuốt hai bánh xe; bé lắp bánh vòng chữ
    const xz = fz - 3.1, wy = 1.5, khung = m.prop(khungXe, bx, 0, xz, { sr: 2.4 }), OFF = [-1.9, 1.9]; let bxe = OFF.map(o => m.prop(p => { p.ring(0, 0, 0, 1.15, .2, K, { seg: 18 }); for (let i = 0; i < 3; i++) p.box(0, -1.1, 0, .08, 2.2, .08, '#cfd6e2', { rz: i * PI / 3 }); }, bx + o, wy, xz, { shadow: false }));
    scene({ x: bx, z: oz + 2.4, y: 3.2, dist: 17 }); quiet(m.walk(bx + 6.8, fz - .6)); await m.nap(500); const an = m.say(T.gulp); quiet(an); await Promise.all(bxe.map((w, i) => m.tween(900 + i * 300, u => { w.g.position.set(bx + OFF[i] * (1 - u), .14 + wy + Math.sin(u * PI) * 2.6 + .5 * u, xz + (oz + 1.7 - xz) * u); w.g.scale.setScalar(1.02 - u * .7); w.g.rotation.z = u * 12; }))); bxe.forEach(w => w.remove()); await nhai(5, 1200); khoi(K); await an; await m.say(T.donut);
    {
      const pool = L1 ? null : lv === 2 ? [...CL, ...OP] : [...CL, ...OP], pair = L1 ? (s => [s[0], s[one([1, 2])]])(one([CL, OP])) : null, n = L1 ? one(pair) : one(pool), p = one(ofn(n).filter(q => !q.first || lv === 3)), hai = lv === 3 || (lv === 2 && !!p.end);
      const D = [L1 ? pair.map(x => x[0]) : ['i', 'u', 'ư'], hai ? (lv === 3 ? ['ê', 'ô', 'ơ', 'a'] : ['ê', 'ô', 'ơ']) : [n[1]]].map(l => G.shuffle([...l])), at = D.map(l => l.length > 1 ? -1 : 0), get = i => at[i] < 0 ? '' : D[i][at[i]];
      const ve = (i, spin) => { bxe[i].remove(); bxe[i] = m.prop(banhXe(get(i), i), bx + OFF[i], wy, xz, { shadow: false }); if (spin) { const w = bxe[i]; quiet(m.tween(450, u => { w.g.rotation.z = (1 - u) * 5; })); } }, set = (i, x) => { at[i] = D[i].indexOf(x); ve(i, 1); }, xoa = () => D.forEach((l, i) => { if (l.length > 1) at[i] = -1; ve(i); }); xoa();
      const chuA = m.prop(tile('on', p.on), bx - 4.9, .1, xz, { s: 1.6, shadow: false }), chuB = p.end ? m.prop(tile('on', p.end), bx + 4.9, .1, xz, { s: 1.6, shadow: false }) : null; lb = m.label(`<div class="CT-c item">${pic(p.art, 104)}</div>`, { x: bx - 8.8, y: 2.6, z: xz }, { far: 300, ref: 24, max: 1.1 });
      await m.make({ key: `xoay-${p.w}`, label: `Xoay bánh xe thành “${p.w}”`, skill: 'tv.vandoi', okAt: [9.2, 4.2], shot: { y: 3, z: -1.2, dist: 21, pitch: .36 },
        build: a => D.forEach((l, i) => { if (l.length > 1) a.pad(hai ? (i ? 3.6 : -3.6) : -3.6, 2.3, '<span style="font-size:56px;line-height:1">↻</span>', () => { at[i] = (at[i] + 1) % l.length; ve(i, 1); }, { color: i ? '#ff9fc4' : '#8fc4ff', y: .7 }); }),
        check: () => { const i = [0, 1].findIndex(j => get(j) !== p.n[j]); return i < 0 || { i, x: get(i) }; }, reset: xoa, wrong: () => D.forEach((l, i) => { if (l.length > 1) set(i, l.find(x => x !== p.n[i])); }), solve: async f => { for (const i of [0, 1]) if (D[i].length > 1) { set(i, p.n[i]); if (!f) await m.nap(800); } },
        ask: () => m.say([hai ? X.turn2 : X.turn1, p.w]), explain: r => m.say([X.no, r.i === 1 && r.x && (r.x === 'a') !== (p.n[1] === 'a') ? rule(p) : ex(p.n), p.w]), brief: () => m.say([ex(p.n), p.w]),
        after: async () => { bxe.forEach(w => quiet(m.tween(900, u => { w.g.rotation.z = u * PI * 4; }))); quiet(hop(khung, .5)); lb.el.firstChild.innerHTML = pic(p.art, 84) + word(p.on, nuc(p), p.end); await m.say([lv === 3 ? rule(p) : ex(p.n), p.w]); } });
      chuA.remove(); if (chuB) chuB.remove(); lb.remove();
    }

    // ---------- đạp xe: khung, hai bánh vòng đi theo bé; các bé lò con lon ton phía sau
    let cuoi = false, lan = 0, nhip = 0; const XS = .72, duoi = [], vet = [];
    tick(t => {
      if (P.v > .5) { const l = vet[0]; if (!l || Math.hypot(P.x - l.x, P.z - l.z) > .4) { vet.unshift({ x: P.x, z: P.z }); vet.length = Math.min(vet.length, 40); } }
      duoi.forEach((d, i) => { const q = vet[Math.min(vet.length - 1, 9 + i * 6)]; if (!q || !d.theo) return; const dx = q.x - d.x, dz = q.z - d.z, L = Math.hypot(dx, dz); if (L > 25) { d.x = q.x; d.z = q.z; } else if (L > .15) { d.x += dx * .16; d.z += dz * .16; d.g.rotation.y = Math.atan2(dx, dz); } d.g.position.set(d.x, .14 + (L > .3 ? Math.abs(Math.sin(t * 10 + i)) * .35 : 0), d.z); });
      if (!cuoi) return; const a = P.yaw + PI / 2, c = Math.cos(a), s = Math.sin(a), dt = Math.min(.1, t - nhip); nhip = t; lan += P.v * dt; khung.g.scale.setScalar(XS); khung.g.position.set(P.x, .14, P.z); khung.g.rotation.y = a; bxe.forEach((w, i) => { w.g.scale.setScalar(XS); w.g.position.set(P.x + OFF[i] * c * XS, .14 + wy * XS, P.z - OFF[i] * s * XS); w.g.rotation.y = a; w.g.rotation.z = lan; });
      const h = C.hero.a.root.position, k = .85 * XS; h.set(P.x + c * k, 1.55 + Math.abs(Math.sin(lan * 1.4)) * .08, P.z - s * k);
    });
    const len = async () => { C.freeze(true); await m.walk(khung.g.position.x + 1.5, khung.g.position.z + 1.6); P.x = khung.g.position.x; P.z = khung.g.position.z; P.yaw = 0; cuoi = true; nhip = C.now; P.anim = 'sit'; G.sfx('star'); free(); }, xuong = (x, z) => { cuoi = false; P.anim = 'idle'; khung.g.position.set(x, .14, z); khung.g.rotation.y = 0; bxe.forEach((w, i) => { w.g.position.set(x + OFF[i] * XS, .14 + wy * XS, z); w.g.rotation.y = 0; }); };

    // ================= 4. ra chợ: mỗi bé lò con chỉ ăn bánh có vần của mình
    await len(); const M = C.blocks.market, mx = M.x, mz = M.z + 8; await m.go('market', { say: [X.yay, T.ride], icon: '🥐', r: 4 });
    const fam = L1 ? one(EASY) : one(TRI), nho = [];
    {
      scene({ x: mx, z: mz - 3, y: 2, dist: 16, pitch: .34 }); xuong(mx - 9.6, mz + 1.4); P.x = mx; P.z = mz + 3; fam.forEach((r, i) => nho.push(m.prop(be(r[0], SAC[i]), mx + (i - (fam.length - 1) / 2) * 5, 0, mz - 4.6, { s: 1.15 }))); await nhin(); quiet(m.say(T.kids)); await m.tween(1500, u => nho.forEach((b, i) => { b.g.position.y = .14 + Math.abs(Math.sin(u * PI * 3 + i)) * 1.1; b.g.rotation.y = Math.sin(u * PI * 2 + i) * .7; })); await m.nap(900); nho.forEach(b => { b.g.visible = false; });
      const dem = L1 ? [2, 1] : [1, 1, 1], du = L1 ? null : lv === 3 ? 2 : 1, cnt = G.shuffle(dem); if (du) for (const i of any([0, 1, 2], du)) cnt[i]++;
      const items = fam.flatMap((r, i) => any(ofr(r), cnt[i])).map(p => ({ p, bin: p.r, build: q => q.at(0, 0, 0, 0, banhMi, 1.2), html: pic(p.art, 70) + (L1 ? word(p.on, tn(p.r, p.t)) : '') }));
      await m.sort({ key: 'lo-' + fam.join('-'), label: `Cho lò con ăn vần ${fam.join(', ')}`, skill: 'tv.vangan', at: 'market', gap: L1 ? 7.6 : 6.4, shot: { x: mx, z: mz - .6, y: 2.4, yaw: 0, dist: 20.5, pitch: .56 }, items, bins: fam.map((r, i) => ({ id: r, y: 4.3, build: p => p.at(0, 0, -2.7, 0, be(r[0], SAC[i]), 1.3), html: `<span style="font-size:66px;line-height:1;color:#d92f6b">${r}</span>` })),
        ask: again => m.say(again ? V.sort : [T.eat, V.sort]), show: it => m.say(it.p.w), explain: (it, b) => m.say([...you(b.id), ...nd(it.p.r)]), brief: it => m.say(nd(it.p.r)),
        placed: async it => { const s = C.W.pads.find(x => x.o && x.o.id === it.bin), b = m.prop(banhMi, P.x, 2.4, P.z, { shadow: false }); if (s) { await b.move(s.x, 1.1, s.z - 1.5, 420, 1.4); b.remove(); G.sfx('pop'); await m.tween(520, u => s.pad.g.scale.set(1 + Math.abs(Math.sin(u * PI * 2)) * .16, 1 - Math.abs(Math.sin(u * PI * 2)) * .14, 1)); s.pad.g.scale.setScalar(1); } else b.remove(); } });
    }
    nho.forEach(b => { b.g.visible = true; b.g.scale.setScalar(.8); b.theo = true; duoi.push(b); }); vet.length = 0; await len(); await m.go('bakery', { say: T.home, icon: '🏠', r: 4 });

    // ================= 5. về tiệm: mẹ Lò khóc ra sông sô cô la, phải nối câu mới có cầu
    C.freeze(true); xuong(bx + 9.4, fz + 4.4); duoi.forEach((d, i) => { d.theo = false; d.x = bx - 11 + i * 1.7; d.z = fz + 3.6 + (i % 2) * 2.2; d.g.position.set(d.x, .14, d.z); d.g.rotation.y = .4; }); mat(false); le.g.visible = false; P.x = bx + 1; P.z = fz + 5;
    const song = m.prop(ho(4, 1.7), bx, 0, fz - 3.9, { shadow: false }); song.g.scale.setScalar(.1); scene({ x: bx, z: oz + 3, y: 3, dist: 17.5, pitch: .34 }); const giot = [-1, 1].flatMap(s => [0, 1, 2].map(i => ({ s, i, r: m.prop(p => p.ball(0, 0, 0, .3, CHOCO, { seg: 8, sy: 1.5 }), bx + s * 1.3, 3.6, oz + 1.7, { shadow: false }) }))), roi = tick(t => giot.forEach(({ s, i, r }) => { const u = (t * .9 + i / 3) % 1; r.g.position.set(bx + s * (1.3 + u * .6), 3.7 - u * u * 3.6, oz + 1.7 + u * 1.2); }));
    quiet(m.tween(1800, u => song.g.scale.setScalar(.1 + .9 * u))); await nhin(); await m.say([T.river, T.bridge]);
    const giu = [], ve3 = (t, x, z, s = 1.15, h = 0) => { if (h) giu.push(m.prop(ke(h), x, 0, z, { sr: 1.2 })); const r = m.prop(CANH[t], x, h, z, { s, sr: 1.2 }); giu.push(r); return r; }, don = () => giu.splice(0).forEach(r => r.remove()), roiCau = async (w, x, L, h = 0) => { const c = m.prop(cau(w, L), x, 7, fz - 3.6, { shadow: false }); giu.push(c); G.sfx('pop'); await c.move(x, h ? h - .45 : .1, fz - 3.6, 480); };
    let dq = null; const qua = async (x0, x1, h = 0) => { const b = duoi[0], o = { x: b.x, z: b.z }; await b.move(x0, h, fz - 3.6, fast() ? 60 : 500, 1.5); await m.tween(900, u => { b.g.position.set(x0 + (x1 - x0) * u, .75 + h + Math.abs(Math.sin(u * PI * 4)) * .7, fz - 3.6); }); b.x = x1; b.z = fz - 3.6; await b.move(o.x, 0, o.z, 600, 3); };
    const noiLai = async t => { await m.say([t, Y.talk]); await m.nap(2000); };

    const chon = async (p, n, w) => {
      const vi = w === 'vì', a = vi ? p.e : p.c, f = x => vi ? x.c : x.e, bads = any(VI.filter(x => vi ? !fits(p, x) : !fits(x, p)), n - 1), show = ve3(a, bx - 9.8, fz - 3.2, 1.25);
      await m.choose({ key: `${vi ? 'lydo' : 'ketqua'}-${p.k}`, label: join(a, w, f(p)), skill: 'tv.noicau', at: AT, shot: SH, gap: n === 2 ? 8 : 5.8, options: [p, ...bads].map(x => ({ x, ok: x === p, build: q => q.at(0, 0, -1.7, 0, CANH[f(x)], 1.05) })), ask: () => m.say([say1(a), vi ? Y.why : Y.then]),
        explain: o => m.say([say1(f(o.x)), NOT[w]]), brief: () => m.say(join(a, w, f(p))), after: async () => { quiet(hop(show, .8, 700)); await noiLai(join(a, w, f(p))); } }); don();
    };
    if (L1) {
      const dau = one(VI); await chon(dau, 2, 'vì'); let p, q; do { [p, q] = any(VI.filter(x => x !== dau), 2); } while (fits(p, q) || fits(q, p)); const pq = [p, q];
      await m.sort({ key: `doi-${p.k}-${q.k}`, label: `Hai lý do: ${p.e}, ${q.e}`, skill: 'tv.noicau', at: AT, shot: SH, gap: 10, bins: pq.map(x => ({ id: x.k, build: a => { a.at(-1.3, 0, -2.2, 0, CANH[x.e], 1.05); a.at(1.9, 0, -2, 0, cau('vì', 3.2)); } })), items: pq.map(x => ({ x, bin: x.k, build: a => a.at(0, 0, 0, 0, CANH[x.c], .72) })),
        ask: () => m.say(Y.match), show: it => m.say(say1(it.x.c)), explain: (it, o) => m.say([say1(pq.find(x => x.k === o.id).e), say1(it.x.c), NOT['vì']]), brief: it => m.say(join(it.x.e, 'vì', it.x.c)), placed: it => m.say(join(it.x.e, 'vì', it.x.c)) });
      scene({ x: bx, z: fz - 3.4, y: 2.4, dist: 15 }); await roiCau('vì', bx, 8.6); await qua(bx - 5.6, bx + 5.6);
    } else if (lv === 2) {
      await chon(one(VI), 3, 'nên'); const w = one(['vì', 'nên', 'rồi', 'và', 'nhưng']), { a, b, off } = one(NOI.filter(x => x.w === w)); ve3(a, bx - 8.4, fz - 4.6, 1.15, HK); const sb = ve3(b, bx + 8.4, fz - 4.6, 1.15, HK);
      await m.choose({ key: `noi-${w}-${a}`, label: join(a, w, b), skill: 'tv.noicau', at: AX2, shot: SH2, gap: 5, options: [w, ...off].map(x => ({ w: x, ok: x === w, y: .3, html: `<span style="font-size:44px;line-height:1.1;color:${WC[x]}">${x}</span>`, build: bot(WC[x]), pad: false })), ask: () => m.say([say1(a), say1(b), Y.which]),
        explain: async o => { await roiCau(o.w, bx, 13, HK); const c = giu.pop(); quiet(m.tween(700, u => { c.g.rotation.x = Math.sin(u * 30) * .12; })); quiet(hop(sb, .5)); await m.say([MEAN[o.w], NOT[o.w]]); quiet(c.move(bx, -2.5, fz - 3.6, 500).then(() => c.remove())); }, brief: () => m.say(join(a, w, b)), after: async () => { await roiCau(w, bx, 13, HK); dq = qua(bx - 6, bx + 6, HK); quiet(dq); await noiLai(join(a, w, b)); } });
    } else {
      const x = one(NGUOC), [y, z] = any(VI.filter(v => v !== x), 2), L = [[x.c, 'vì', x.e, 1], [y.e, 'vì', y.c], [z.c, 'nên', z.e]].map(([a, w, b, ok]) => ({ a, w, b, ok: !!ok, s: join(a, w, b) })), S3 = o => C.W.pads.find(k => k.o === o);
      await m.choose({ key: 'nguoc-' + x.k, label: 'Tìm câu nói ngược: ' + join(x.c, 'vì', x.e), skill: 'tv.noicau', at: AT, shot: { ...SH, y: 2.6 }, gap: 8, options: L.map(o => Object.assign(o, { build: q => { q.at(-1.85, 0, -2.1, 0, CANH[o.a], .72); q.at(1.85, 0, -2.1, 0, CANH[o.b], .72); q.at(0, 0, -1.5, 0, cau(o.w, 2.3)); } })),
        ask: async () => { await m.say(Y.bug); for (const k of C.W.pads.filter(k => !k.off && L.some(o => o === k.o)).sort((a, b) => a.x - b.x)) { quiet(m.tween(600, u => { k.pad.g.position.y = .14 + Math.sin(u * PI) * .6; })); await m.say(k.o.s); } }, explain: o => m.say([o.s, Y.fine]), brief: () => m.say(MEAN['vì']), after: async () => { const k = S3(L[0]); if (k) await m.tween(600, u => { k.pad.g.rotation.y = u * PI * 2; }); await m.say(join(x.e, 'vì', x.c)); } });
      const q = one(CHUOI.filter(c => c.k !== x.k)); song.g.visible = false; const s2 = [-1, 1].map(s => m.prop(ho(2.3, 1.5), bx + s * 4.3, 0, fz - 3.8, { shadow: false })), ba = q.p.map((t, i) => ve3(t, bx + (i - 1) * 8.6, fz - 4.6, 1.1, HK));
      await m.order({ key: 'chuoi-' + q.k, label: chain(q), skill: 'tv.noicau', at: AX2, shot: SH2, gap: 5.4, items: [...q.w, q.x].map((w, i) => ({ w, pos: i < 2 ? i : undefined, y: .3, html: `<span style="font-size:44px;line-height:1.1;color:${WC[w]}">${w}</span>`, build: bot(WC[w]), pad: false })),
        ask: again => m.say(again ? [...q.p.map(say1), Y.three] : [...q.p.map(say1), Y.three]), explain: async (o, i) => { quiet(hop(ba[i + 1], .6)); await m.say([MEAN[o.w], NOT[o.w]]); }, brief: () => m.say(chain(q)), placed: async (o, i) => { await roiCau(o.w, bx + (i ? 4.3 : -4.3), 5, HK); }, after: async () => { dq = qua(bx - 8, bx + 8, HK); quiet(dq); await noiLai(chain(q)); } });
      s2.forEach(s => s.remove());
    }

    // ================= các bé ôm mẹ, bánh phun như mưa
    await dq; don(); roi(); giot.forEach(g => g.r.remove()); scene({ x: bx, z: oz + 2.6, y: 3.6, dist: 19, pitch: .28 }); quiet(m.walk(bx + 6.4, fz + .6)); if (song.g.visible) quiet(m.tween(900, u => song.g.scale.setScalar(1.01 - u)).then(() => song.remove()));
    await Promise.all(duoi.map((d, i) => d.move(bx + (duoi.length === 2 ? [-2.6, 2.6] : [-4, 0, 4])[i], 0, oz + 3.4 + (i === 1 && duoi.length > 2 ? .6 : 0), 1100 + i * 150, 3))); duoi.forEach(d => { d.g.rotation.y = 0; d.g.scale.setScalar(1); }); mat(true); G.sfx('win'); quiet(nay(1.2, 3));
    const ten = Object.keys(BANH).filter(w => w !== 'thang' && w !== 'hang'), mua = any(ten, 9).map((w, i) => { const b = m.prop(BANH[w], bx + 1.7, 7, oz, { shadow: false, s: .3 }), an = i / 8 * PI, x = bx + Math.cos(an) * 9.4, z = fz - 4.4 + Math.sin(an) * 4.6; return b.move(x, 0, z, 1100 + i * 170, 4).then(() => G.sfx('pop')).catch(() => {}) && m.tween(1100 + i * 170, u => b.g.scale.setScalar(.3 + .55 * u)); }); mua.forEach(quiet);
    const tiec = tick(t => duoi.forEach((d, i) => { d.g.position.y = .14 + Math.abs(Math.sin(t * 5 + i)) * .6; })); m.play('cheer', 2500).catch(() => {}); khoi('#ff8fb0'); await m.say(T.joy); await Promise.all(mua); khoi('#ffd23f'); await m.nap(900); tiec();
  }

  const lines = (h) => {
    const vals = k => [...new Set([...ALL.map(p => p[k]), ...(k === 'on' ? NHIEU.on : k === 'rime' ? [...NHIEU.r1, ...NHIEU.r2] : NHIEU.tone)])];
    const o = [...Object.values(V), ...Object.values(X), ...Object.values(RULE), ...Object.values(FEAT), ...Object.values(Y), ...Object.values(MEAN), ...Object.values(NOT), ...Object.values(T), ...ALL.flatMap(spell), ...KS.flatMap(k => vals(k).flatMap(v => [...has(k, v), ...need(k, v), ...both(k, v)])), ...ALL.flatMap(p => [...inn(p.rime), ...find(p.rime)]), ...D2.map(p => p.w), ...[...CL, ...OP].map(ex), ...GAN.flatMap(p => [p.w, ...you(p.r), ...nd(p.r)])];
    for (const p of [...VI, ...BUON]) o.push(say1(p.e), say1(p.c), join(p.e, 'vì', p.c), join(p.c, 'nên', p.e)); NGUOC.forEach(p => o.push(join(p.c, 'vì', p.e))); NOI.forEach(q => o.push(say1(q.a), say1(q.b), join(q.a, q.w, q.b))); CHUOI.forEach(q => o.push(chain(q), ...q.p.map(say1))); return [...new Set([...o, ...story(h)])].filter(x => x && !/undefined/.test(x));
  };

  C.mission({ id: 'g_vanlo', kid: 'bum', area: 'tv', skill: 'tv.van', thay: ['q_van', 'q_vandoi', 'q_vangan', 'q_vinen'], title: 'Lò Bự khóc sô cô la', icon: '🥐', giver: 'nbakery', levels: 3, total: [5, 6, 6], story, end: V.end, steps, lines });
})();


// Nhiệm vụ "Người giữ vườn sự sống": tìm vật sống giữa đống đồ robot Ọc tưới nhầm, cứu cây đói, đưa trứng ếch trong bụng robot ra hồ,
// rồi bé hoá thành sâu, thành nhộng, thành bướm, bay về vườn. Cục đá robot tưới mãi hoá ra là bạn rùa ngủ quên.
// Thay bốn trò cũ: q_vatsong (vật sống), q_vuon (cây cần gì), q_aoech (vòng đời ếch), q_saubuom (vòng đời bướm)
(function () {
  const C = G.CITY, W = C.W, EN = C.EN, PI = Math.PI, INK = '#2b2140', sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- câu nói. V: nguyên văn của trò cũ (đã có giọng), T: câu mới
  const V = {
    find: 'Con tìm hết các vật sống nhé.', big: 'Vật sống thì lớn lên.', same: 'Vật không sống thì không lớn lên.', bug: 'Robot dán nhầm vài nhãn. Con tìm nhé.', tagok: 'Nhãn này đúng rồi.', who: 'Bạn nào có lý do đúng?', robot: 'Robot nói nhờ máy, không lớn lên.', rua: 'Con rùa có mai cứng mà vẫn sống.',
    re: 'Rễ bám vào đất và uống nước.', than: 'Thân đỡ cây và đưa nước lên lá.', la: 'Lá hứng nắng để làm thức ăn cho cây.', hoa: 'Hoa gọi ong bướm đến, rồi tạo ra hạt.',
    qre: 'Bộ phận nào uống nước trong đất?', qthan: 'Bộ phận nào đỡ cây và đưa nước lên lá?', qla: 'Bộ phận nào hứng nắng để làm thức ăn?', qhoa: 'Bộ phận nào gọi ong bướm đến?',
    fair: 'Thí nghiệm công bằng là hai chậu chỉ khác nhau một điều.', set: 'Con chỉnh chậu viền cam, cho hai chậu chỉ khác điều đó.', tnang: 'Thỏ muốn biết cây có cần nắng không.', tnuoc: 'Thỏ muốn biết cây có cần nước không.', tchau: 'Thỏ muốn biết chậu to có giúp cây lớn hơn không.',
    eq: 'Hai chậu giống hệt nhau, nên không so sánh được.', extra: 'Chỗ này cũng phải giống nhau thì mới công bằng.', want: 'Đây là điều muốn thử, nên phải khác nhau.', days: 'Nhiều ngày trôi qua.',
    knuoc: 'Thiếu nước thì cây héo. Vậy cây cần nước.', knang: 'Thiếu nắng thì cây vàng và yếu. Vậy cây cần nắng.', kchau: 'Chậu to thì rễ có chỗ mọc, nên cây lớn hơn.',
    next: 'Tiếp theo là hình nào?', two: 'Hai bước nữa là hình nào?', step: 'Mình đi từng bước nhé.', ofGa: 'Hình này là của gà.', seq: 'Trứng nở ra nòng nọc. Nòng nọc mọc chân rồi thành ếch.', grow: 'Ếch lớn dần, chân mọc thêm, đuôi ngắn lại.', legs: 'Có mấy chân? Có đuôi không?', badLegs: 'Số chân chưa đúng. Con đếm lại từng chân nhé.', badTail: 'Con nhìn phía sau lưng xem có đuôi không.',
    feed: 'Con cho sâu ăn hết lá nhé.', food: 'Món này sâu không ăn. Sâu chỉ ăn lá.', sip: 'Sâu nhai lá, không hút mật.', full: 'Sâu ăn no nên lớn nhanh.', wheel: 'Con xếp tiếp bánh xe vòng đời nhé.', before: 'Con nhìn hình ngay trước đó nhé.', loop: 'Rồi vòng đời quay lại từ đầu.', loopA: 'Ếch đẻ trứng. Rồi trứng lại nở ra nòng nọc.', needs: 'Cây cần nước, ánh nắng và không khí.', buomL: 'Bướm hút mật và bay.',
    lon: 'Cây lớn lên thế nào? Con xếp từ đầu đến cuối nhé.', early: 'Nhưng trước đó còn một bước nữa.', s0: 'Hạt nằm trong đất.', s1: 'Mầm nhỏ nhú lên.', s2: 'Cây lớn, có nhiều lá.', s3: 'Cây nở hoa.', s4: 'Hoa thành quả.',
    b0: 'Cây này bắt đầu từ một hạt nhỏ.', b1: 'Mầm nhỏ mọc trước, rồi mới thành cây lớn.', b2: 'Cây phải lớn, có nhiều lá, rồi mới nở hoa.', b3: 'Hoa nở trước, rồi hoa mới thành quả.',
    dauTien: 'Con đi từ lúc đầu tiên đến lúc sau cùng.',
  };
  const T = {
    viec: 'Con làm người giữ vườn sự sống giúp bác nhé?', oc1: 'Ọc ọc! Tớ là robot tưới vườn. Tớ tưới hết rồi đó!', oc2: 'Tớ tưới cục đá này mãi mà nó chưa chịu lớn!', nhan: 'Nhãn trái tim là sống. Nhãn gạch đỏ là không sống.',
    doi: 'Cây này vừa đói vừa khát. Con mang đồ tới đúng bộ phận nhé.', bung: 'Ọc ọc! Bụng tớ cứ nhúc nhích, nhột quá!', co: 'Ôi, trong bụng robot có trứng ếch!', xe: 'Con lên xe, chở trứng ếch ra hồ công viên nhé.',
    ech: 'Ếch lớn lên thế nào? Con đi theo đúng thứ tự nhé.', nan: 'Con nặn đất sét cho giống bạn trong xô nhé.', dau: 'Ơ, ếch nhảy tót lên đầu con kìa!',
    mu: 'Con hoá thành sâu với mình nhé! Ăn lá là dài ra đó.', ngu: 'Con hoá nhộng, ngủ một giấc nhé.', canh: 'Con mọc cánh bướm rồi! Mình bay về vườn thôi!',
    tuSau: 'Mình bắt đầu từ bạn sâu này nhé.', toi: 'Thế còn tớ, tớ có sống không?', ban: 'Tớ không sống, nhưng tớ vẫn là bạn của con!', da: 'Ọc ọc! Cục đá của tớ biết đi rồi!', ruaA: 'Oáp! Tớ là rùa mà, tớ ngủ quên thôi.', ruaB: 'Ngày nào cũng được tắm, thích ghê!',
  };
  const story = h => [`${h} ơi, vườn của bác buồn thiu, chẳng bạn nào tới chơi.`, T.viec], end = 'Khu vườn đầy bướm rồi! Con hiểu vòng đời giỏi lắm!', uoc = h => `${h} ơi, mình là sâu nhỏ. Mình muốn bay lên trời!`;

  // ---------- nhãn vẽ tay
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (s, px = 92) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block;overflow:visible">${s}</svg>`;
  const slash = '<path d="M14 14L86 86" stroke="#fff" stroke-width="18" stroke-linecap="round"/><path d="M14 14L86 86" stroke="#e2403a" stroke-width="11" stroke-linecap="round"/>', heart = c => `<path d="M50 88C4 56 8 18 32 16C44 16 48 26 50 32C52 26 56 16 68 16C92 18 96 56 50 88Z" fill="${c}" ${st}/>`;
  const TAG = [`<circle cx="50" cy="50" r="46" fill="#dcdce6" stroke="#77778a" stroke-width="6"/><g transform="translate(18 18) scale(.64)" opacity=".6">${heart('#b9b9c8')}</g>${slash}`, `<circle cx="50" cy="50" r="46" fill="#c9f7b0" stroke="#3a9a2a" stroke-width="6"/><g transform="translate(16 17) scale(.68)">${heart('#ff5c6c')}</g>`];
  const potI = big => `<g transform="translate(50 ${big ? 92 : 78}) scale(${big ? 1 : .58})"><path d="M-36 -58H36L26 0H-26Z" fill="#ff8f52" ${st}/><rect x="-42" y="-74" width="84" height="20" rx="6" fill="#ffab70" ${st}/></g>`;
  const icon = (v, on) => v === 'chau' ? potI(on) : `<text x="50" y="80" text-anchor="middle" font-size="78" opacity="${on ? 1 : .45}">${v === 'nang' ? '☀️' : '💧'}</text>${on ? '' : slash}`;
  const TAIL = '<circle cx="22" cy="30" r="17" fill="#d9dbcb" stroke="#a9ac98" stroke-width="4"/><path d="M32 42Q52 50 48 66Q46 84 70 82Q86 80 90 92" fill="none" stroke="#2b2140" stroke-width="19" stroke-linecap="round"/><path d="M32 42Q52 50 48 66Q46 84 70 82Q86 80 90 92" fill="none" stroke="#ff9f43" stroke-width="11" stroke-linecap="round"/>';

  // ---------- vật 3D
  const leafy = (p, x, y, z, r, rz, c = '#5cc54a', sz = .18) => p.ball(x, y, z, r, c, { seg: 9, sy: .5, sz, rz });
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(x + s * r * 1.6, y, z, r, INK, { seg: 7 }); p.ball(x + s * r * 1.6 + r * .35, y + r * .4, z + r * .75, r * .34, '#ffffff', { seg: 5 }); } };
  const pet = kind => p => {
    const [c, c2] = { meo: ['#8fa0bd', '#ffffff'], cho: ['#d9a066', '#fff3df'] }[kind]; p.ball(0, .72, -.15, .62, c, { seg: 11, sy: .92, sz: 1.2 }); p.ball(0, .66, .35, .4, c2, { seg: 9, sz: .7 }); for (const s of [-1, 1]) for (const z of [-.6, .4]) p.cyl(s * .32, 0, z, .17, .45, c, { seg: 7 });
    p.ball(0, 1.5, .35, .6, c, { seg: 13, sy: .92 }); p.ball(0, 1.34, .82, .25, c2, { seg: 9, sy: .75 }); p.ball(0, 1.42, 1.04, .09, INK, { seg: 6 }); eyes(p, 0, 1.6, .86, .1);
    if (kind === 'meo') { for (const s of [-1, 1]) { p.cone(s * .36, 1.85, .3, .27, .62, c, { seg: 4, rz: -s * .2 }); p.cone(s * .36, 1.86, .42, .14, .4, '#ff9fb2', { seg: 4, rz: -s * .2 }); for (const y of [1.28, 1.4]) p.box(s * .5, y, .92, .5, .035, .035, INK, { rz: s * (y - 1.34) * 3 }); for (let i = 0; i < 3; i++) p.box(s * .5, .62 + i * .26 - .1, -.2, .24, .1, .5 - i * .1, '#6c7c9b'); } for (let i = 0; i < 5; i++) p.ball(.35 + sin(i * .6) * .25, .8 + i * .26, -.85, .13, c, { seg: 6 }); } else { for (const s of [-1, 1]) p.ball(s * .6, 1.45, .3, .2, '#8a5a34', { seg: 8, sy: 2 }); p.ball(0, 1.16, .98, .1, '#ff7f9f', { seg: 6, sy: 1.5 }); p.ball(.1, 1.15, -.95, .13, c, { seg: 6, sy: 2.4, rz: -.4 }); }
  };
  const bird = big => p => { const c = big ? '#fff6e6' : '#ffd93f', k = big ? 1 : .78; p.ball(0, .8 * k, 0, .66 * k, c, { seg: 12, sz: 1.15 }); p.ball(0, 1.52 * k, .38 * k, .42 * k, c, { seg: 11 }); p.cone(0, 1.46 * k, .74 * k, .14 * k, .34 * k, '#ff9a3d', { seg: 6, rx: PI / 2 }); eyes(p, 0, 1.64 * k, .7 * k, .075 * k); for (const s of [-1, 1]) { p.ball(s * .6 * k, .86 * k, 0, .36 * k, big ? '#e8c79a' : '#ffbf2e', { seg: 8, sx: .5, sz: 1.3 }); p.cyl(s * .24 * k, 0, .05, .06, .3 * k, '#f08a24', { seg: 5 }); p.ball(s * .24 * k, .05, .14, .15 * k, '#f08a24', { seg: 6, sy: .35, sz: 1.5 }); } if (big) { for (let i = 0; i < 3; i++) p.ball(0, 1.94 - Math.abs(i - 1) * .06, .5 - i * .17, .14, '#ef4444', { seg: 6 }); p.ball(0, 1.2, .74, .11, '#ef4444', { seg: 6, sy: 1.4 }); p.ball(0, 1.15, -.75, .4, '#fff6e6', { seg: 8, sy: 1.3, sz: .6 }); } };
  const flower = (p, x, y, z, r, c = '#ffc929', m = '#8a5230') => { for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.ball(x + cos(a) * r * .72, y + sin(a) * r * .72, z, r * .38, c, { seg: 7, sy: .62, sz: .35, rz: a }); } p.ball(x, y, z + .04, r * .46, m, { seg: 10, sz: .5 }); };
  const mound = p => p.ball(0, .05, 0, .8, '#9a6238', { seg: 11, sy: .4 });
  const sapling = p => { mound(p); p.cyl(0, .2, 0, .12, 1.5, '#8a5a34', { seg: 7 }); for (const [x, y, r] of [[0, 2.1, .62], [-.42, 1.75, .45], [.42, 1.8, .45]]) p.ball(x, y, 0, r, '#5cc13f', { seg: 10 }); for (const [x, y] of [[-.3, 2], [.25, 2.3], [.45, 1.75]]) p.ball(x, y, .5, .13, '#ff5c6c', { seg: 6 }); };
  const flowerP = p => { mound(p); p.cyl(0, .2, 0, .08, 1.3, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) leafy(p, s * .4, .8, .05, .42, s * .5); flower(p, 0, 1.85, .05, .66); };
  const stone = p => { p.ball(0, .5, 0, .85, '#a3a3b0', { seg: 7, sy: .72, sz: .85 }); p.ball(.55, .28, .3, .42, '#8f8f9e', { seg: 6, sy: .75 }); p.ball(-.25, .82, .4, .2, '#c6c6d2', { seg: 6, sy: .5 }); };
  const football = p => { p.ball(0, .8, 0, .78, '#fffdf6', { seg: 16 }); for (const [a, b] of [[0, .2], [1.2, .5], [-1.2, .5], [.62, -.55], [-.62, -.55], [0, 1.15]]) p.ball(sin(a) * cos(b) * .7, .8 + sin(b) * .7, cos(a) * cos(b) * .7, .2, INK, { seg: 6 }); };
  const teddy = p => { const c = '#b9774a', d = '#f0cfa2'; p.ball(0, .62, 0, .6, c, { seg: 12 }); p.ball(0, .6, .36, .38, d, { seg: 9, sz: .7 }); p.ball(0, 1.45, 0, .52, c, { seg: 12 }); p.ball(0, 1.34, .4, .24, d, { seg: 8 }); p.ball(0, 1.42, .62, .09, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .42, 1.86, 0, .22, c, { seg: 8 }); p.ball(s * .62, .8, .2, .22, c, { seg: 8, sy: 1.4, rz: s * .7 }); p.ball(s * .42, .22, .5, .26, c, { seg: 8 }); p.ball(s * .42, .22, .72, .15, d, { seg: 7, sz: .4 }); p.cyl(s * .19, 1.56, .44, .1, .05, INK, { seg: 8, rx: PI / 2 }); } p.box(.28, .72, .56, .3, .3, .06, '#6cb8ff', { rz: .3 }); };
  const toyCar = p => p.part(0, 0, 0, q => { q.soft(0, .32, 0, 1.9, .62, 1.05, '#ff5d5d', { b: .18 }); q.soft(-.1, .86, 0, 1.05, .55, .9, '#8fd9ff', { b: .16 }); q.box(-.1, 1.36, 0, 1, .1, .86, '#ff5d5d'); for (const s of [-1, 1]) for (const z of [-1, 1]) { q.cyl(s * .55, .3, z * .5 - .07, .3, .16, INK, { seg: 11, rx: PI / 2 }); q.cyl(s * .55, .3, z * .5 + (z > 0 ? .06 : -.1), .13, .06, '#ffd23f', { seg: 8, rx: PI / 2 }); } q.ball(.96, .6, .3, .12, '#fff6c8', { seg: 6 }); }, (g, t) => { g.position.x = sin(t * 2.4) * .22; g.position.y = Math.abs(sin(t * 9)) * .04; });
  const toyBot = p => p.part(0, 0, 0, q => { q.soft(0, .3, 0, .95, .85, .7, '#3f8fff', { b: .12 }); q.soft(0, 1.2, 0, .8, .62, .62, '#a9d6ff', { b: .12 }); eyes(q, 0, 1.54, .32, .1); q.box(0, 1.32, .32, .36, .06, .04, INK); q.cyl(0, 1.8, 0, .04, .28, INK, { seg: 5 }); q.ball(0, 2.14, 0, .12, '#ff5c6c', { seg: 7 }); for (const s of [-1, 1]) { q.cyl(s * .26, 0, 0, .15, .32, INK, { seg: 8 }); q.cyl(s * .6, .5, 0, .1, .55, '#a9d6ff', { seg: 7 }); q.ball(s * .22, .8, .36, .09, s < 0 ? '#ffd23f' : '#ff5c6c', { seg: 6 }); } q.ring(.0, .8, -.5, .26, .07, '#ffd23f', { seg: 10 }); }, (g, t) => { g.rotation.z = sin(t * 6) * .09; });

  // các vật: v 1 sống, w vì sao (nguyên văn trò cũ)
  const O = {
    meo: { n: 'Con mèo.', v: 1, w: 'Biết ăn, biết uống và lớn lên.', b: pet('meo') }, cho: { n: 'Con chó.', v: 1, w: 'Biết ăn, biết uống và lớn lên.', b: pet('cho') }, ga: { n: 'Con gà.', v: 1, w: 'Biết ăn, biết uống và lớn lên.', b: bird(1) },
    cay: { n: 'Cái cây.', v: 1, w: 'Cây đứng yên, nhưng vẫn lớn lên.', b: sapling }, hoa: { n: 'Cây hoa.', v: 1, w: 'Cây đứng yên, nhưng vẫn lớn lên.', b: flowerP },
    oto: { n: 'Ô tô.', v: 0, w: 'Ô tô chạy nhờ máy, không lớn lên.', b: toyCar }, robot: { n: 'Robot.', v: 0, w: V.robot, b: toyBot }, da: { n: 'Hòn đá.', v: 0, w: 'Không ăn, không uống, không lớn lên.', b: stone }, bong: { n: 'Quả bóng.', v: 0, w: 'Không ăn, không uống, không lớn lên.', b: football }, gau: { n: 'Gấu bông.', v: 0, w: 'Không ăn, không uống, không lớn lên.', b: teddy },
  };
  const SAY = { ko: { t: 'Không sống, vì nó không lớn lên.', b: 0 }, noi: { t: 'Sống, vì nó biết nói.', b: 1, no: 'Nói được chưa chắc là vật sống.' }, cung: { t: 'Không sống, vì nó cứng.', b: 0, no: V.rua } };

  // ---------- ếch bốn lúc. Vẽ như nhìn từ trên xuống rồi dựng nghiêng về phía bé, để đếm được từng chân. (x, v): v dương là phía đầu, h: nhô ra
  const froggy = (p, o = {}) => {
    const { legs = 0, tail = 0, c = '#7d8168', frog } = o, y0 = tail === 2 ? 1.75 : 1.28, A = .75, L = (x, v, h = 0) => [x, y0 + v * sin(A) + h * cos(A), -v * cos(A) + h * sin(A)], b = (x, v, h, r, k, q) => p.ball(...L(x, v, h), r, k, q);
    const limb = (a, r, k) => { for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < 4; j++) { const u = j / 4; b(a[i][0] + (a[i + 1][0] - a[i][0]) * u, a[i][1] + (a[i + 1][1] - a[i][1]) * u, .12, r, k, { seg: 6 }); } const [x, v] = a[a.length - 1]; for (const e of [-1, 0, 1]) b(x + e * r * .95, v - .03 - (e ? 0 : .05), .16, r * .72, k, { seg: 6 }); };
    const big4 = legs === 4, d = o.d || (frog ? '#4a9a30' : '#a7ab84'), hip = big4 ? .5 : .36; if (tail) { const n = tail === 2 ? 9 : 4; for (let i = 0; i < n; i++) b(sin(i * .75) * .16 * (tail === 2 ? 1.6 : .4), -.68 - i * .165, tail === 2 ? 0 : .12, .3 - i * (tail === 2 ? .024 : .045), tail === 1 ? (o.d || '#7d8168') : c, { seg: 8 }); }
    for (const e of [-1, 1]) { if (legs >= 2) { if (big4) b(e * .6, -.46, .1, .32, d, { seg: 9 }); limb(big4 ? [[e * .7, -.55], [e * .98, -.72], [e * 1.2, -.92]] : [[e * hip, -.42], [e * .78, -.46], [e * .74, -.76], [e * .96, -.92]], big4 ? .15 : .12, d); } if (big4) limb([[e * .48, .12], [e * .9, .1], [e * 1.1, -.16]], .125, d); }
    if (frog) { b(0, -.26, 0, .66, c, { seg: 13 }); b(0, .34, .05, .56, c, { seg: 13 }); b(0, -.26, .3, .46, '#e4f5b0', { seg: 11 }); } else { b(0, .12, 0, .64, c, { seg: 13 }); b(0, -.32, 0, .46, c, { seg: 12 }); }
    const ev = frog ? .78 : .34, eh = frog ? .25 : .5; for (const e of [-1, 1]) { if (frog) b(e * .32, ev, eh - .1, .24, c, { seg: 9 }); b(e * .3, ev, eh + .04, frog ? .19 : .16, '#ffffff', { seg: 8 }); b(e * .3, ev - .02, eh + .17, .1, INK, { seg: 7 }); b(e * .42, frog ? .26 : .06, .53, .09, '#ff9fb2', { seg: 6 }); } for (let i = -2; i <= 2; i++) b(i * .1, (frog ? .2 : .02) + i * i * .025, .64, .045, INK, { seg: 5 });
  };
  const eggs = p => { for (const [x, y, z] of [[-.55, .45, .2], [.05, .4, .45], [.62, .45, .15], [-.25, .5, -.4], [.35, .5, -.4], [-.2, 1, .05], [.36, 1, .02]]) { p.ball(x, y, z, .42, '#86cdea', { seg: 11 }); p.ball(x, y + .1, z + .33, .15, INK, { seg: 7, sy: 1.25 }); p.ball(x - .17, y + .3, z + .22, .08, '#ffffff', { seg: 5 }); } };
  const pond = f => p => { p.disc(0, 0, 1.45, '#7fd6f7', .2, { seg: 20 }); f(p); };
  const E = {
    trung: { t: 'trứng ếch', s: 'Đây là trứng ếch, tròn và trong suốt.', b: eggs }, nong: { t: 'nòng nọc', s: 'Đây là nòng nọc, có đuôi và chưa có chân.', o: { tail: 2 } }, hai: { t: 'nòng nọc hai chân', s: 'Nòng nọc này đã mọc hai chân sau.', o: { legs: 2, tail: 2 } },
    con: { t: 'ếch con', s: 'Ếch con có bốn chân và còn chút đuôi.', o: { legs: 4, tail: 1, c: '#8fb85a', frog: 1 } }, ech: { t: 'ếch lớn', s: 'Ếch lớn có bốn chân và không còn đuôi.', o: { legs: 4, c: '#6cc24a', frog: 1 } },
  };
  for (const k in E) if (E[k].o) E[k].b = p => froggy(p, E[k].o);
  const SEQ = ['trung', 'nong', 'hai', 'con', 'ech'];
  const pail = f => p => { p.cyl(0, 0, 0, .95, 1.05, '#5aa9ff', { seg: 18, r2: 1.2 }); p.cyl(0, 1, 0, 1.24, .13, '#ffffff', { seg: 18 }); p.cyl(0, 1.06, 0, 1.08, .1, '#8fe0ff', { seg: 18 }); for (const s of [-1, 1]) p.ball(s * 1.22, .95, 0, .13, '#ffd23f', { seg: 6 }); if (f) p.at(0, .95, 0, 0, f, .72); };

  // ---------- bướm bốn lúc
  const wings = (p, k = 1, c1 = '#ff9a3d', c2 = '#ffc24a') => { for (const s of [-1, 1]) { p.ball(s * .72 * k, .42 * k, 0, .74 * k, c1, { seg: 12, sy: .78, sz: .1, rz: s * .55 }); p.ball(s * .56 * k, -.42 * k, .02, .52 * k, c2, { seg: 11, sy: .8, sz: .12, rz: -s * .6 }); p.ball(s * .95 * k, .58 * k, .07, .2 * k, '#ffffff', { seg: 7, sz: .3 }); p.ball(s * .66 * k, -.5 * k, .08, .15 * k, '#ffffff', { seg: 7, sz: .3 }); } };
  const butterfly = p => { p.at(0, 1.5, 0, 0, q => { wings(q, 1.12); for (let i = 0; i < 5; i++) q.ball(0, .5 - i * .24, .1, .17 - i * .012, '#6b4a3a', { seg: 8 }); q.ball(0, .74, .12, .24, '#6b4a3a', { seg: 9 }); eyes(q, 0, .78, .32, .06); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.ball(s * (.1 + i * .09), .98 + i * .12, .1, i === 3 ? .08 : .035, INK, { seg: 5 }); }); };
  const wormHead = (p, x, y, z, r) => { p.ball(x, y, z, r, '#a6e85f', { seg: 13 }); eyes(p, x, y + r * .15, z + r * .88, r * .17); p.ball(x, y - r * .3, z + r * .9, r * .13, '#e2574f', { seg: 6 }); for (const s of [-1, 1]) { p.ball(x + s * r * .62, y - r * .15, z + r * .76, r * .16, '#ff9fb2', { seg: 6 }); p.cyl(x + s * r * .42, y + r * .8, z, r * .08, r * .55, INK, { seg: 5, rz: -s * .35 }); p.ball(x + s * r * .64, y + r * 1.42, z, r * .17, '#ff7a6b', { seg: 7 }); } };
  const worm = p => { for (let i = 0; i < 5; i++) { p.ball(1.05 - i * .43, .5 + (i % 2 ? .12 : 0), 0, .42, i % 2 ? '#6cc24a' : '#8ed94f', { seg: 10 }); p.ball(1.05 - i * .43, .1, .2, .12, '#ff9f43', { seg: 5 }); } wormHead(p, -1.05, .85, .1, .55); };
  const cocoon = (p, k = 1) => { for (const [y, r] of [[-.35, .34], [-.8, .52], [-1.3, .6], [-1.8, .53], [-2.25, .38], [-2.6, .2]]) p.ball(0, y * k, 0, r * k, y < -1.5 ? '#9ccf5c' : '#b4e276', { seg: 12 }); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.ball(sin(a) * .5 * k, -.72 * k, cos(a) * .5 * k, .08 * k, '#ffd23f', { seg: 6 }); } for (const [y, r] of [[-1.55, .59], [-2.02, .48]]) p.ring(0, y * k, 0, r * k, .045 * k, '#7fae42', { rx: PI / 2, seg: 14 }); };
  const branch = (p, h, w) => { p.cyl(-w, 0, 0, .16 * h / 3, h, '#a9713f', { seg: 8 }); p.box(-w * .35, h - .12, 0, w * 1.5, .24, .26, '#a9713f'); leafy(p, -w - .1, h + .25, 0, .5 * h / 3, .7); leafy(p, w * .5, h + .1, 0, .42 * h / 3, -.3, '#6fd04e'); };
  const B = {
    trung: { t: 'trứng bướm', en: 'egg', s: 'Bướm mẹ đẻ trứng lên lá.', b: p => { leafy(p, 0, 1.15, 0, 1.45, .45, '#5cc54a', .12); for (const [x, y] of [[-.5, .95], [0, 1.3], [.1, .8], [.55, 1.45]]) { p.ball(x, y, .24, .22, '#fffbe0', { seg: 9, sy: 1.2 }); p.ball(x - .06, y + .08, .43, .06, '#ffe27a', { seg: 5 }); } } },
    sau: { t: 'sâu', s: 'Trứng nở ra sâu.', b: worm }, nhong: { t: 'nhộng', en: 'chrysalis', s: 'Sâu lớn rồi hoá nhộng.', b: p => { branch(p, 2.75, 1); p.at(.05, 2.7, .1, 0, q => cocoon(q, .85)); } }, buom: { t: 'bướm', en: 'butterfly', s: 'Bướm chui ra từ nhộng.', b: butterfly }, gcon: { t: 'gà con', b: bird(0) },
  };
  const WHEEL = ['trung', 'sau', 'nhong', 'buom'];

  // ---------- robot tưới vườn: bụng là bình nước trong, mũi là vòi tưới. bung: có trứng ếch
  const oc = bung => p => {
    for (const s of [-1, 1]) { p.cyl(s * .62 - .15, .4, .1, .42, .3, INK, { seg: 14, rz: -PI / 2 }); p.cyl(s * .62 - .17, .4, .1, .2, .34, '#ffd23f', { seg: 9, rz: -PI / 2 }); }
    p.cyl(0, .5, 0, .86, 1.35, bung ? '#8fe0ff' : '#5fc4ee', { seg: 18, r2: .78 }); p.cyl(0, .42, 0, .95, .2, '#ff9f43', { seg: 18 }); p.cyl(0, 1.8, 0, .86, .16, '#ff9f43', { seg: 18 });
    if (bung) for (const [x, y] of [[-.35, .85], [.02, .8], [.38, .88], [-.2, 1.18], [.2, 1.2], [0, 1.52]]) { p.ball(x, y, .72 - Math.abs(x) * .3, .22, '#f2fbff', { seg: 8 }); p.ball(x, y, .93 - Math.abs(x) * .3, .09, INK, { seg: 6 }); } else for (const [x, y] of [[-.3, 1.4], [.25, 1.05], [.05, 1.6]]) p.ball(x, y, .76, .09, '#ffffff', { seg: 6 });
    p.soft(0, 1.95, 0, 1.35, .95, 1.05, '#7ed0a8', { b: .24 }); eyes(p, 0, 2.55, .54, .15); p.box(0, 2.18, .52, .4, .08, .06, INK); for (const s of [-1, 1]) p.ball(s * .5, 2.3, .5, .11, '#ff9fb2', { seg: 6, sz: .5 });
    p.cyl(-.6, 2.3, .1, .13, 1, '#7ed0a8', { seg: 8, rz: 1.05 }); p.cyl(-1.42, 2.75, .1, .14, .28, '#ff9f43', { seg: 10, r2: .36, rz: 1.05 }); p.ring(.72, 2.45, 0, .36, .08, '#ff9f43', { seg: 14 }); p.cyl(0, 2.88, 0, .05, .4, INK, { seg: 5 }); leafy(p, .2, 3.35, 0, .3, .5); leafy(p, -.2, 3.32, 0, .28, -.5);
  };
  // cục đá có rêu, chính là mai rùa
  const shell = (p, y) => { p.ball(0, y + .35, 0, 1.25, '#8f9a8c', { seg: 9, sy: .72 }); for (const [x, h, z, r] of [[-.4, .98, .55, .4], [.5, .9, .6, .36], [.05, 1.16, .1, .42], [-.75, .6, .6, .3], [.85, .55, .45, .28]]) p.ball(x, y + h, z, r, '#a9b3a4', { seg: 6, sy: .5 }); p.ball(.1, y + 1.25, -.1, .34, '#6cc95a', { seg: 7, sy: .4 }); p.ball(-.5, y + 1.02, -.2, .26, '#7ed957', { seg: 6, sy: .4 }); };
  const rock = p => shell(p, .05), turtle = p => { shell(p, .45); p.cyl(0, .42, 0, 1.2, .18, '#e8d59a', { seg: 16 }); for (const s of [-1, 1]) for (const x of [-.75, .75]) { p.cyl(x, 0, s * .6, .26, .6, '#8fce5a', { seg: 9 }); } p.ball(1.5, 1.15, .25, .5, '#9fdc68', { seg: 12 }); p.cyl(1.05, .6, .1, .24, .6, '#8fce5a', { seg: 8, rz: -.5 }); eyes(p, 1.55, 1.3, .68, .1); for (let i = -2; i <= 2; i++) p.ball(1.55 + i * .08, 1.0 + i * i * .02, .72, .035, INK, { seg: 5 }); p.cone(-1.15, .5, 0, .14, .5, '#8fce5a', { seg: 6, rz: 1.3 }); };

  // ---------- cây khổng lồ mọc trong tủ kính, thấy cả rễ. s: { re, than, la, hoa } bộ phận nào đã được chăm
  const roots = (p, y, z, on, k = 1) => { const c = on ? '#fff6dc' : '#cfa980'; for (const a of [[[0, 0], [-.35, -.35], [-1.1, -.6], [-1.5, -1.05]], [[0, 0], [.35, -.4], [1.15, -.55], [1.5, -1]], [[0, 0], [0, -.5], [-.35, -1.05]], [[0, -.4], [.45, -1.1]]]) for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < 5; j++) { const u = j / 5; p.ball((a[i][0] + (a[i + 1][0] - a[i][0]) * u) * k, y + (a[i][1] + (a[i + 1][1] - a[i][1]) * u) * k, z, (.15 - i * .025) * k, c, { seg: 6 }); } if (on) for (const [x, v] of [[-.8, -.95], [.75, -1], [1.3, -.35], [-1.45, -.45]]) p.ball(x * k, y + v * k, z + .06, .13 * k, '#4db8f5', { seg: 7, sy: 1.3 }); };
  const giant = s => p => {
    const g = s.re ? '#4aa84e' : '#a3a052', lf = s.la ? '#5cc54a' : '#e3d86a', H = 3 + (s.than ? .9 : 0) + (s.re ? .4 : 0), dr = s.re ? 1 : -1;
    p.box(0, 0, 0, 4.4, 1.6, 1.7, '#9a6238'); p.box(0, 1.55, 0, 4.5, .2, 1.8, '#6cc644'); for (const x of [-2.2, 2.2]) p.box(x, 0, .8, .14, 1.75, .14, '#ffffff'); p.box(0, 0, .86, 4.4, .12, .1, '#ffffff'); roots(p, 1.5, .9, s.re);
    p.cyl(0, 1.7, 0, .2, H, g, { seg: 9, r2: .15 }); if (s.than) for (let i = 0; i < 4; i++) p.ball(0, 2.2 + i * .8, .2, .1, '#4db8f5', { seg: 6, sy: 1.6 });
    for (const [x, u, r] of [[-1, .28, 1.05], [1, .4, 1.05], [-1, .6, .85], [1, .72, .8]]) leafy(p, x * r * .85, 1.7 + H * u + (dr < 0 ? -.25 : .1), .1, r, x * .45 * dr, lf);
    const y = 1.7 + H + .5; if (s.hoa) { flower(p, 0, y, .15, 1.25, '#ffd93f', '#a8703f'); eyes(p, 0, y + .14, .46, .11); for (let i = -2; i <= 2; i++) p.ball(i * .11, y - .2 + i * i * .03, .46, .05, INK, { seg: 5 }); } else { p.ball(0, y - .15, .05, .5, '#8fca5c', { seg: 10, sy: 1.3 }); p.cone(0, y + .32, .05, .22, .4, '#ffd23f', { seg: 7 }); }
  };
  const BP = {
    re: { n: 'Rễ', en: 'root', b: p => { p.box(0, .1, 0, 2.5, 1.7, 1, '#9a6238'); p.box(0, 1.75, 0, 2.6, .18, 1.1, '#6cc644'); roots(p, 1.65, .54, 1, .78); } }, than: { n: 'Thân', en: 'stem', b: p => { p.cyl(0, .1, 0, .26, 2.3, '#4aa84e', { seg: 10 }); for (const s of [-1, 1]) leafy(p, s * .36, 1.1 + s * .3, .05, .34, s * .6, '#8fca5c'); } },
    la: { n: 'Lá', en: 'leaf', b: p => { for (const s of [-1, 1]) leafy(p, s * .68, 1.15, .1, .95, s * .5, s < 0 ? '#5cc54a' : '#6fd04e'); p.cyl(0, .1, 0, .1, .9, '#4aa84e', { seg: 7 }); } }, hoa: { n: 'Hoa', en: 'flower', b: p => { p.cyl(0, .1, 0, .1, .9, '#4aa84e', { seg: 7 }); flower(p, 0, 1.5, .1, .92, '#ffd93f', '#8a5230'); } },
  };
  const drop = p => { p.ball(0, .55, 0, .55, '#4db8f5', { seg: 13 }); p.cone(0, .85, 0, .44, .85, '#4db8f5', { seg: 13 }); p.ball(-.2, .65, .45, .13, '#ffffff', { seg: 6 }); }, sun = p => { p.ball(0, .85, 0, .6, '#ffd23f', { seg: 14 }); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.cone(cos(a) * .7, .85 + sin(a) * .7, 0, .15, .38, '#ff9f43', { seg: 5, rz: a - PI / 2 }); } eyes(p, 0, .92, .56, .08); };
  const bee = p => { for (let i = 0; i < 5; i++) p.ball(.5 - i * .24, .7, 0, .42 - Math.abs(i - 2) * .05, i % 2 ? INK : '#ffd23f', { seg: 10 }); p.ball(-.68, .78, .12, .34, '#ffd23f', { seg: 10 }); eyes(p, -.72, .86, .42, .07); for (const s of [-1, 1]) p.ball(.1 + s * .18, 1.28, -.05, .36, '#eaf8ff', { seg: 8, sz: .25, rz: s * .5 + PI / 2 }); }, up = p => { drop(p); p.at(1, 0, 0, 0, q => { q.cyl(0, .1, 0, .16, 1.1, '#ff7a6b', { seg: 8 }); q.cone(0, 1.15, 0, .42, .6, '#ff7a6b', { seg: 10 }); }); };
  const GIVE = { re: drop, than: up, la: sun, hoa: bee };

  // ---------- cây cà chua lớn lên: 0 hạt, 1 mầm, 2 cây nhiều lá, 3 nở hoa, 4 ra quả
  const doiCay = n => p => {
    p.box(0, .1, 0, 2.5, .95, 1.3, '#9a6238'); p.box(0, 1.02, 0, 2.6, .16, 1.4, '#6cc644');
    if (!n) { p.ball(0, .56, .6, .46, '#5f3a20', { seg: 11, sz: .3 }); p.ball(0, .54, .72, .3, '#ffdf9a', { seg: 11, sy: .75, sz: .6 }); return; }
    if (n === 1) { p.cyl(0, 1.1, 0, .09, .65, '#8fdc5c', { seg: 7 }); for (const e of [-1, 1]) leafy(p, e * .36, 1.85, .05, .42, e * .5, '#8fdc5c'); return; }
    p.cyl(0, 1.1, 0, .12, 2.1, '#4aa84e', { seg: 8 }); for (const [x, y, r] of [[-1, 1.75, .66], [1, 1.95, .66], [-1, 2.55, .58], [1, 2.7, .58], [0, 3.3, .5]]) leafy(p, x * r * .9, y, 0, r, x ? x * .4 : 1.5, y > 2 ? '#6fd04e' : '#5cc54a');
    for (const [x, y] of [[-.75, 2.15], [.75, 2.3], [0, 2.85]]) if (n === 3) flower(p, x, y, .42, .42, '#ffe14d', '#f08a24'); else if (n === 4) { p.ball(x, y - .1, .42, .36, '#f0483e', { seg: 11, sy: .92 }); p.ball(x, y + .22, .44, .14, '#3b8a2c', { seg: 6, sy: .5 }); }
  };

  // ---------- chậu thí nghiệm (mức 3)
  const VARS = ['nang', 'nuoc', 'chau'], fate = g => !g.nuoc ? 'heo' : !g.nang ? 'vang' : !g.chau ? 'nho' : 'tot';
  const potted = (g, s, cam) => p => {
    const w = g.chau ? 1.25 : .7, h = g.chau ? 1.4 : .85; p.cyl(0, 0, 0, w * .75, h, cam ? '#fff0d8' : '#6cb8ff', { seg: 16, r2: w }); p.cyl(0, h - .3, 0, w + .14, .36, cam ? '#ff7a1a' : '#3f8fe0', { seg: 16 }); p.cyl(0, h, 0, w * .9, .09, g.nuoc ? '#5b3a22' : '#e0c090', { seg: 14 }); if (g.nuoc) for (let i = 0; i < 3; i++) p.ball((i - 1) * w * .5, h + .14, w * .55, .14, '#4db8f5', { seg: 7 }); else for (const [x, r] of [[-.3, .5], [.25, -.4]]) p.box(x * w, h + .08, w * .3, .06, .03, w * .7, '#9a6b45', { ry: r });
    if (g.nang) p.at(-1.5, 3.7, -.4, 0, sun, .8); else { p.box(0, 0, -1.55, 3.9, 4.6, .16, '#3b3163'); p.box(0, 4.6, -.75, 3.9, .16, 1.8, '#4b4080'); for (const x of [-1.9, 1.9]) p.box(x, 0, -.9, .16, 4.6, 1.4, '#4b4080'); p.ball(1.1, 3.8, -1.35, .3, '#fff0b0', { seg: 9, sz: .3 }); }
    const c = { non: '#7ed957', tot: '#5cc54a', heo: '#b79a4c', vang: '#f0eb8a', nho: '#5cc54a' }[s], H = { non: .7, tot: 1.7, heo: 1, vang: 1.5, nho: .85 }[s], d = s === 'heo' ? -1 : 1, k = s === 'tot' ? .75 : s === 'vang' ? .34 : .45; p.cyl(0, h, 0, s === 'vang' ? .05 : .1, H, s === 'heo' ? '#a08b45' : s === 'vang' ? '#dfe08a' : '#4aa84e', { seg: 7 });
    for (const [x, u] of s === 'non' ? [[-1, .9], [1, .9]] : [[-1, .4], [1, .5], [-1, .85], [1, .95]]) leafy(p, x * k * .85, h + H * u, .05, k, x * .5 * d, c); if (s === 'tot') flower(p, 0, h + H + .45, .1, .62, '#ff8fc0', '#ffd23f'); if (s === 'nho') flower(p, 0, h + H + .2, .1, .3, '#ff8fc0', '#ffd23f');
  };

  async function steps(m, lv) {
    const F = C.blocks.farm, K = C.blocks.park, fx = F.x, fz = F.z, kx = K.x, kz = K.z, P = C.player, L1 = lv === 1, L3 = lv === 3, bot = () => C.auto && C.auto !== 'walk';
    const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.san = C.pal.spot = null; while (P.frozen) C.freeze(false); }, cam = (x, z, y, dist, pitch = .36) => { C.san = { x, z }; m.shot({ x, z, y, yaw: 0, dist, pitch }); };
    const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, stand = async (x, z) => { if (bot()) C.tp(x, z); else await m.walk(x, z); }, look = y => { P.yaw = y; };
    const grow = async (b, x, y, z, ms = 700, o) => { const r = m.prop(b, x, y, z, o), s = (o && o.s) || 1; await m.tween(ms, u => r.g.scale.setScalar(s * (.1 + .9 * u))); return r; }, wiggle = (r, ms, k = .1) => m.tween(ms, u => { r.g.rotation.z = u >= 1 ? 0 : sin(u * 40) * k; });
    const fly = async (b, x, y, z, ms = 600) => { const r = m.prop(b, P.x, 2.4, P.z, { shadow: false }); await r.move(x, y, z, ms, 1.4); r.remove(); G.sfx('pop'); };

    // ---------- mở màn: robot Ọc tưới cục đá
    const RX = fx - 5.2, RZ = fz - .3; let da = m.prop(rock, fx - 8, 0, RZ, { sr: 1.4 }), robot = m.prop(oc(0), RX, 0, RZ, { ry: .25 });
    lock(); await stand(fx - 3.6, fz + 4.2); look(-2.6); C.pal.spot = { x: fx - 1.8, z: fz + 4.8 }; cam(fx - 6, fz + .6, 1.5, 11);
    const tuoi = [0, 1, 2, 3].map(i => m.prop(p => p.ball(0, 0, 0, .15, '#4db8f5', { seg: 6, sy: 1.4 }), RX - 1.5, 2.6, RZ, { shadow: false })), rot = tick(t => tuoi.forEach((d, i) => { const u = (t * 1.3 + i / 4) % 1; d.g.position.set(RX - 1.5 - u * 1.1, 2.9 - u * u * 1.6, RZ + .1); }));
    await m.say([T.oc1, T.oc2], '🤖'); rot(); tuoi.forEach(d => d.remove());

    // ---------- 1. VẬT SỐNG HAY KHÔNG SỐNG (trò Có Sống Không Nhỉ?)
    const lon = [], mocLen = async (k, s = 1.45) => { const r = m.prop(O[k].b, P.x, 0, P.z - .2); lon.push(r); G.sfx('star'); await m.tween(650, u => r.g.scale.setScalar(1 + (s - 1) * u)); };
    if (!L3) {
      const pets = any(['meo', 'cho', 'ga'], L1 ? 1 : 2), dead = L1 ? any(['da', 'bong', 'gau', 'oto'], 3) : ['oto', 'robot', ...any(['da', 'bong', 'gau'], 2)], ks = [...pets, 'cay', 'hoa']; free();
      await m.collect({ key: 'vat-song', label: 'Tìm hết vật sống trong vườn', skill: 'kh.vatsong', items: [...ks, ...dead].map(k => ({ k, ok: !!O[k].v, build: O[k].b })), ask: V.find, explain: o => [O[o.k].n, O[o.k].w], brief: o => [O[o.k].w, V.same], found: o => Promise.all([m.say(O[o.k].n), mocLen(o.k)]), after: V.big });
    } else {
      const good = any(['meo', 'cho', 'ga', 'cay', 'hoa'], 3), dead = any(['oto', 'robot', 'da', 'bong', 'gau'], 3), sai = [...any(good, 1), ...any(dead, 1)]; free();
      await m.collect({ key: 'nhan-sai', label: 'Tìm nhãn sống, không sống bị dán nhầm', skill: 'kh.vatsong', spots: [-9, -5.4, -1.8, 1.8, 5.4, 9].map((x, i) => ({ x: fx + x, z: fz + (i % 2 ? 8.6 : 3.4) })), items: [...good, ...dead].map(k => { const bad = sai.includes(k); return { k, ok: bad, build: O[k].b, y: 2.7, html: svg(TAG[bad ? 1 - O[k].v : O[k].v], 84) }; }), ask: [V.bug, T.nhan], explain: o => [V.tagok, O[o.k].w], found: o => Promise.all([m.say(O[o.k].w), mocLen(o.k, O[o.k].v ? 1.45 : 1)]) });
    }
    lon.forEach(r => r.remove());

    // ---------- 2. CÂY CẦN GÌ (trò Vườn Thí Nghiệm)
    const CX = fx, CZ = fz - 1.5, cs = { re: 0, than: 0, la: 0, hoa: 0 }; let cay = null;
    if (!L3) {
      cay = m.prop(giant(cs), CX, 0, CZ, { sr: 2 }); const ks = L1 ? ['re', 'la', 'hoa'] : ['re', 'than', 'la', 'hoa'];
      await m.sort({ key: 'bo-phan-' + ks.length, label: 'Việc của ' + ks.map(k => BP[k].n.toLowerCase()).join(', '), skill: 'kh.cay', shot: { y: 3, dist: L1 ? 19 : 21, pitch: .46 }, bins: ks.map(id => ({ id, build: p => { BP[id].b(p); p.sign(0, .04, 1.3, BP[id].n, { w: 2.3, h: .95, rx: -.45, board: false }); } })), items: ks.map(k => ({ bin: k, build: GIVE[k] })),
        ask: T.doi, show: it => m.say(V['q' + it.bin]), explain: (it, b) => V[b.id], brief: it => V[it.bin], after: V.needs,
        placed: async it => { m.carry(null); await fly(GIVE[it.bin], CX, { re: 1, than: 3, la: 3.6, hoa: 5.4 }[it.bin], CZ + .9); cs[it.bin] = 1; if (L1 && it.bin === 're') cs.than = 1; cay.remove(); cay = m.prop(giant(cs), CX, 0, CZ, { sr: 2 }); G.sfx('star'); await m.tween(600, u => cay.g.scale.set(1 + sin(u * PI) * .1, 1 + sin(u * PI) * .16, 1)); await m.say(L1 ? [BP[it.bin].n, EN(BP[it.bin].en)] : V[it.bin]); } });
    } else {
      const v = one(VARS), full = () => ({ nang: 1, nuoc: 1, chau: 1 }), but = (...l) => { const g = full(); l.forEach(x => { g[x] = 0; }); return g; }, rest = VARS.filter(x => x !== v), px = [-1.3, 5.4], g = [full(), but(...rest)]; let r = [null, null], lab = [], xong = 0;
      const draw = (s = 'non') => xong || [0, 1].forEach(i => { if (r[i]) r[i].remove(); r[i] = m.prop(potted(g[i], s === 'non' ? s : fate(g[i]), i), fx + px[i], 0, fz + .9, { sr: 1.6 }); if (lab[i]) lab[i].el.firstChild.innerHTML = `<div style="display:flex;gap:6px">${VARS.map(x => svg(icon(x, g[i][x]), 74)).join('')}</div>`; }), diff = () => VARS.filter(x => g[0][x] !== g[1][x]);
      const tho = m.prop(() => {}, fx + 9.8, 0, fz + 2), hinh = C.villager({ kind: 'rabbit', top: '#b48cff' }); hinh.g.rotation.y = -.5; tho.g.add(hinh.g); const thoOff = tick(t => hinh.pose(xong ? 'cheer' : 'idle', t));
      await m.make({ key: 'cong-bang-' + v, label: 'Dựng thí nghiệm công bằng: ' + { nang: 'nắng', nuoc: 'nước', chau: 'chậu to, nhỏ' }[v], skill: 'kh.cay', okAt: [10, 6.4], shot: { x: .3, z: -2.6, y: 3.1, dist: 22, pitch: .46 },
        build: api => { lab = [0, 1].map(i => m.label(`<div class="CT-c item"${i ? ' style="border-color:#ff7a1a;box-shadow:0 0 0 5px #ffd23f,0 7px 0 #ff7a1a"' : ''}></div>`, { x: fx + px[i], y: 5.5, z: CZ }, { far: 300, ref: 20, max: 1 })); draw(); VARS.forEach((x, i) => api.pad(1.2 + i * 3.4, .3, svg(icon(x, 1), 64), () => { g[1][x] = 1 - g[1][x]; draw(); }, { color: '#ffb98a', y: 1.5 })); },
        check: () => { const d = diff(); return (d.length === 1 && d[0] === v) || (d.length ? 'extra' : 'eq'); }, reset: () => { g[1] = but(...rest); draw(); }, wrong: () => { g[1] = but(...rest, v); draw(); }, solve: async fast => { for (const x of VARS) { g[1][x] = x === v ? 0 : 1; draw(); if (!fast) { G.sfx('pop'); await m.nap(600); } } },
        ask: again => m.say(again ? [V['t' + v], V.set] : [V.fair, V['t' + v], V.set]), explain: async k => { const to = (xs, on) => lab.forEach(l => l.el.querySelectorAll('svg').forEach((e, i) => { if (xs.includes(VARS[i])) { e.style.background = on ? '#ffd23f' : ''; e.style.borderRadius = '18px'; } })), noi = async (xs, c) => { to(xs, 1); await m.say(c); to(xs, 0); }; await noi(k === 'extra' ? diff().filter(x => x !== v) : [], V[k]); await noi([v], V.want); }, after: async () => { draw('sau'); G.sfx('star'); await m.say([V.days, V['k' + v]]); } });
      xong = 1; thoOff(); [tho, ...r, ...lab].forEach(x => x.remove());
      const L = one([[0, 1, 2, 3], [1, 2, 3, 4]]);
      await m.order({ key: 'lon-len-' + L[0], label: L[0] ? 'Thứ tự: mầm, cây, hoa, quả' : 'Thứ tự: hạt, mầm, cây, hoa', skill: 'kh.cay', gap: 5.2, shot: { y: 2.2, dist: 20, pitch: .44 }, items: L.map((n, pos) => ({ n, pos, build: doiCay(n) })), ask: V.lon, explain: (o, pos) => [V['s' + o.n], V.early, V['b' + L[pos]]], brief: (o, pos) => V['b' + L[pos]], placed: o => m.say(V['s' + o.n]), after: V.needs });
      cay = await grow(giant({ re: 1, than: 1, la: 1, hoa: 1 }), CX, 0, CZ, 700, { sr: 2 });
    }

    // ---------- bất ngờ 1: trong bụng robot có trứng ếch
    lock(); await stand(fx - 3, fz + 4.4); look(-2.5); C.pal.spot = { x: fx - 1.2, z: fz + 5 }; cam(RX + .6, RZ + 1.2, 1.7, 9.5, .3); const nhot = m.say(T.bung, '🤖'); nhot.catch(() => {}); await wiggle(robot, 1300, .13); await nhot;
    robot.remove(); robot = m.prop(oc(1), RX, 0, RZ, { ry: .25 }); G.sfx('star'); await m.say([T.co, E.trung.s]); m.carry({ build: pail(eggs) }); robot.remove(); robot = m.prop(oc(0), RX, 0, RZ, { ry: .25 }); free();

    // ---------- chở xô ra hồ công viên, trứng nở dọc đường
    await m.ride('buggy', { say: T.xe, at: { x: fx + 3, z: fz + 12 } }); await m.go({ x: C.road(2), z: C.road(2) }, { icon: '🐸', r: 6 });
    G.sfx('pop'); m.carry({ build: pail(E.nong.b) }); const no = m.say(E.nong.s); no.catch(() => {});
    await m.go({ x: kx + 6, z: kz + 20.8 }, { icon: '🐸', r: 5.5 }); await no; m.unride(); await m.go({ x: kx + 2, z: kz + 11 }, { icon: '🐸' }); m.carry(null);

    // ---------- 3. TIẾP THEO LÀ GÌ (trò Nhật Ký Nhà Ếch)
    const bx = kx, bz = kz + 1.1, xo = k => m.prop(pail(E[k].b), bx - 3.4, 0, bz, { s: 1.35, sr: 1.3 }); let x0 = xo('nong'); const den = L3 ? 'con' : 'hai', opt = L1 ? ['hai', 'trung', 'gcon'] : L3 ? ['con', 'hai', 'ech'] : ['hai', 'con', 'ech'];
    await m.choose({ key: (L3 ? 'hai-buoc-' : 'sau-') + 'nong-' + lv, label: L3 ? 'Hai bước sau nòng nọc' : 'Sau nòng nọc là gì', at: 'park', gap: 6.8, shot: { y: 2.4, dist: 18.5, pitch: .42 }, options: opt.map((k, i) => ({ k, ok: !i, build: k === 'gcon' ? bird(0) : pond(E[k].b) })), ask: again => m.say([...(again ? [E.nong.s] : []), L3 ? V.two : V.next]),
      explain: o => (L3 ? (o.k === 'hai' ? [V.step, E.hai.s, V.grow] : [E[o.k].s, V.step, E.hai.s]) : [o.k === 'gcon' ? V.ofGa : E[o.k].s, V.seq]), brief: () => V.seq, after: async () => { x0.remove(); x0 = xo(den); G.sfx('star'); await m.say(E[den].s); } });

    // ---------- 4. mức 1: đi theo thứ tự ếch lớn lên. Mức 2: nặn đất sét cho giống bạn trong xô (đếm chân, xem đuôi)
    if (L1) {
      const ks = ['trung', 'nong', 'ech'];
      await m.order({ key: 'vong-doi-ech', label: 'Thứ tự: trứng, nòng nọc, ếch', at: 'park', gap: 6.8, shot: { y: 2.2, dist: 18.5, pitch: .44 }, items: ks.map((k, pos) => ({ k, pos, build: pond(E[k].b) })), ask: T.ech, explain: o => [E[o.k].s, V.seq], brief: () => V.seq, placed: o => m.say(E[o.k].s), after: V.grow });
    } else if (!L3) {
      const to = E[den].o; let n = 0, d = 0, tuong = null, xong = 0; x0.move(bx - 4.8, 0, bz, 500).catch(() => {});
      const draw = () => { if (xong) return; if (tuong) tuong.remove(); tuong = m.prop(p => { p.cyl(0, 0, 0, 1.9, .5, '#ffd97a', { seg: 20 }); p.at(0, .4, 0, 0, q => froggy(q, { legs: n, tail: d, c: '#e8a06a', d: '#c4713c' }), 1.45); }, bx + 1.8, 0, bz, { sr: 1.7 }); }, set = (a, b) => { n = a; d = b; draw(); };
      await m.make({ key: 'nan-' + den, label: `Nặn ${E[den].t}: ${to.legs} chân, ${to.tail ? 'có đuôi' : 'không đuôi'}`, at: 'park', okAt: [9.6, 4.4], shot: { x: -.4, z: -3.4, y: 2, dist: 19.5, pitch: .48 },
        build: api => { draw(); api.pad(-5.4, -.9, '<span style="font-size:36px">🦵🦵➕</span>', () => set(Math.min(4, n + 2), d), { y: 1.5 }); api.pad(-1.2, -.9, '<span style="font-size:36px">🦵🦵➖</span>', () => set(Math.max(0, n - 2), d), { y: 1.5, color: '#ffb98a' }); api.pad(3, -.9, svg(TAIL, 72), () => set(n, 2), { y: 1.5 }); api.pad(7.2, -.9, svg(TAIL + slash, 72), () => set(n, 0), { y: 1.5, color: '#ffd97a' }); },
        check: () => (n !== to.legs ? 'badLegs' : d !== to.tail ? 'badTail' : true), reset: () => set(0, 0), wrong: () => set(to.legs === 2 ? 4 : 2, to.tail), solve: async fast => { set(0, 0); for (const f of [() => set(2, 0), () => set(to.legs, 0), () => set(to.legs, to.tail)]) { f(); if (!fast) { G.sfx('pop'); await m.nap(600); } } },
        ask: [T.nan, V.legs], explain: k => [V[k], E[den].s], after: V.grow }); xong = 1; tuong.remove();
    }

    // ---------- ếch lớn, một bạn nhảy lên đầu bé
    lock(); x0.remove(); x0 = m.prop(pail(E.ech.b), bx, 0, bz, { s: 1.25, sr: 1.3 }); await stand(bx - 2.6, bz + 3.2); look(.5); C.pal.spot = { x: bx + 2.6, z: bz + 3 }; cam(bx, bz + 1.4, 2.2, 10, .3); await m.nap(300); x0.remove(); const rong = m.prop(pail(null), bx, 0, bz, { s: 1.25, sr: 1.3 }), con = [0, 1, 2].map(() => m.prop(p => froggy(p, E.ech.o), bx, 1.6, bz, { s: .62 }));
    con[0].move(kx + 7, .2, kz - 1.2, 900, 3.4).then(() => con[0].remove()).catch(() => {}); con[1].move(kx + 4, 0, kz - 2, 1000, 3).catch(() => {}); await con[2].move(P.x, 2.05, P.z - .1, 850, 2.4); G.sfx('pop'); m.play('cheer', 1000).catch(() => {}); await m.say(L3 ? [T.dau, E.ech.s, V.loopA] : [T.dau, V.loopA]); con[2].move(kx - 4.4, 0, kz - 2, 800, 2).catch(() => {}); rong.remove();

    // ---------- 5. HOÁ THÀNH SÂU (trò Sâu Nhỏ Hoá Bướm): đội mũ sâu, chạy ăn lá, thân dài ra sau lưng
    const mac = b => { const p = new C.Paint(); b(p); const g = p.mesh(), h = C.hero.a.root, ac = C.hero.a.rig && C.hero.a.rig.accCape; h.add(g); if (ac) ac.g.visible = false; let on = true; const off = () => { if (!on) return; on = false; h.remove(g); if (ac) ac.g.visible = true; g.traverse(k => k.geometry && k.geometry.dispose()); }; m.clean(off); return { g, off }; };
    const sau = m.prop(worm, bx + 3.2, 0, bz + 1.2, { s: .8 }); cam(bx + .6, bz + 1.6, 1.8, 10, .3); G.sfx('star'); C.pal.spot = { x: bx - 2.7, z: bz + 3.6 }; await stand(bx, bz + 3.4); look(PI * .6); await m.say(uoc(m.h), '🐛');
    let than = [], tatSau = () => {}, mu = null; const vet = [];
    if (!L3) {
      const nl = L1 ? 4 : 5; sau.remove(); mu = mac(p => { p.ball(0, 2.15, -.12, .62, '#a6e85f', { seg: 13, sy: .62 }); for (const s of [-1, 1]) { p.ball(s * .32, 2.5, .22, .17, '#ffffff', { seg: 8 }); p.ball(s * .32, 2.52, .36, .09, INK, { seg: 6 }); p.cyl(s * .3, 2.55, -.15, .05, .5, INK, { seg: 5, rz: -s * .35 }); p.ball(s * .5, 3.1, -.15, .15, '#ff7a6b', { seg: 7 }); } });
      const dot = i => { const r = m.prop(p => { p.ball(0, .62, 0, .56, i % 2 ? '#6cc24a' : '#8ed94f', { seg: 11 }); for (const s of [-1, 1]) p.ball(s * .3, .12, 0, .16, '#ff9f43', { seg: 6 }); p.ball(0, 1.06, 0, .15, '#ffd23f', { seg: 6 }); }, P.x, 0, P.z - 1, { sr: .7 }); than.push(r); }; dot(0); dot(1); G.sfx('star');
      tatSau = tick(t => { const l = vet[0]; if (!l || hyp(l.x - P.x, l.z - P.z) > .18) { vet.unshift({ x: P.x, z: P.z }); if (vet.length > 90) vet.pop(); } let s = 0, k = 0; than.forEach((r, i) => { const w = 1.05 + i * .82; while (k < vet.length - 1 && s < w) { s += hyp(vet[k + 1].x - vet[k].x, vet[k + 1].z - vet[k].z); k++; } const v = vet[k] || P, lech = s < w ? w - s : 0; r.g.position.set(v.x + lech * .72, .14 + Math.abs(sin(t * 6 + i)) * .1, v.z + lech * .1); }); });
      await m.say(T.mu, '🐛'); free();
      const la = i => p => { leafy(p, 0, 1, 0, .95, .5, i % 2 ? '#5cc54a' : '#6fd04e', .14); p.cyl(-.62, .12, 0, .07, .7, '#3b8a2c', { seg: 5, rz: -.7 }); }, NO = { keo: p => { p.ball(0, .75, 0, .46, '#ff5d86', { seg: 11 }); for (const s of [-1, 1]) p.cone(s * .92, .75, 0, .34, .5, '#ff9fc4', { seg: 8, rz: s * PI / 2 }); }, ca: p => { p.ball(-.1, .8, 0, .62, '#ffb347', { seg: 11, sy: .66, sz: .5 }); p.cone(.85, .8, 0, .42, .6, '#ff9a3d', { seg: 4, rz: PI / 2 }); p.ball(-.45, .92, .26, .1, INK, { seg: 6 }); p.cone(-.05, 1.15, 0, .25, .35, '#ffd23f', { seg: 5 }); }, pho: p => { p.box(0, .1, 0, 1.3, .85, .8, '#ffd23f'); for (const [x, y, r] of [[-.35, .6, .15], [.2, .4, .19], [.4, .75, .1]]) p.ball(x, y, .4, r, '#e8a92f', { seg: 8, sz: .3 }); }, hoa: flowerP };
      const no = L1 ? ['keo', 'ca', 'pho'] : ['hoa', ...any(['keo', 'ca', 'pho'], 2), 'hoa'];
      await m.collect({ key: 'an-la-' + nl, label: `Làm sâu, ăn ${nl} chiếc lá`, at: 'park', items: [...range(nl).map(i => ({ ok: true, build: la(i) })), ...no.map(k => ({ k, ok: false, build: NO[k] }))], ask: V.feed, explain: o => (o.k === 'hoa' ? V.sip : V.food), found: async () => { dot(than.length); G.sfx('pop'); await m.nap(120); }, after: V.full });
      if (!L1) { tatSau(); G.sfx('pop'); than.splice(0).forEach(r => r.remove()); }                          // thân dài sẽ che mấy hình ở bánh xe vòng đời: sâu cuộn mình lại
    }

    // ---------- 6. BÁNH XE VÒNG ĐỜI (mức 2: từ trứng; mức 3: bắt đầu từ sâu, có hình lạc)
    if (!L1) {
      const from = L3 ? 1 : 0, ks = L3 ? [2, 3, 0].map(i => WHEEL[i]) : WHEEL; if (L3) sau.move(bx, 0, bz + .6, 500).catch(() => {});
      await m.order({ key: 'banh-xe-buom-' + from, label: L3 ? 'Vòng đời bướm: bắt đầu từ sâu' : 'Vòng đời bướm: bắt đầu từ trứng', at: 'park', gap: 5.2, shot: { y: 2, dist: 21, pitch: .44 }, items: [...ks.map((k, pos) => ({ k, pos, build: B[k].b })), ...(L3 ? [{ k: 'gcon', build: B.gcon.b }] : [])], ask: L3 ? [V.wheel, T.tuSau] : [V.wheel, V.dauTien], explain: (o, pos) => [o.k === 'gcon' ? V.ofGa : B[o.k].s, L3 || pos ? V.before : V.dauTien], brief: (o, pos) => B[ks[pos]].s, placed: o => m.say(L3 ? [B[o.k].s, EN(B[o.k].en)] : B[o.k].s), after: V.loop });
    }

    // ---------- bất ngờ 2: bé cuộn mình trong nhộng, rồi mọc cánh bướm
    const nx = kx, nz = kz + 3.4; lock(); const canhCay = m.prop(p => branch(p, 5.4, 2.1), nx, 0, nz, { sr: 1.2 }); C.pal.spot = { x: nx + 3.4, z: nz + 1.8 }; cam(nx, nz + .6, 2.7, 12, .22); const vo = m.prop(p => cocoon(p, 1.55), nx, 5.2, nz, { shadow: false });
    const keu = m.say(L1 ? [B.nhong.s, T.ngu] : T.ngu, '🐛'); keu.catch(() => {}); await stand(nx, nz + 2.4); look(PI); await keu; tatSau(); if (mu) mu.off(); than.splice(0).forEach(r => r.remove()); sau.remove(); const H = C.hero.a.root; m.clean(() => { H.visible = true; }); H.visible = false; G.sfx('pop');
    await wiggle(vo, 1500, .16); await m.nap(500); await wiggle(vo, 900, .28); vo.remove(); canhCay.remove(); H.visible = true; P.yaw = 0; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .45);
    const cv = [], canh = (a, k) => { const g = new window.THREE.Group(); for (const s of [-1, 1]) { const p = new C.Paint(); p.ball(s * .95, .5, 0, .98, s < 0 ? '#ff9a3d' : '#ff9a3d', { seg: 14, sy: .8, sz: .08, rz: s * .55 }); p.ball(s * .78, -.55, .02, .68, '#ffc24a', { seg: 12, sy: .82, sz: .1, rz: -s * .6 }); for (const z of [-1, 1]) { p.ball(s * 1.25, .72, z * .07, .25, '#ffffff', { seg: 7, sz: .3 }); p.ball(s * .92, -.66, z * .08, .18, '#ffffff', { seg: 7, sz: .3 }); } const q = p.mesh(); q.userData.s = s; g.add(q); cv.push(q); } g.position.set(0, 1.35, -.42); g.scale.setScalar(k); a.root.add(g); m.clean(() => { a.root.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); }; canh(C.hero.a, 1); if (C.pal.a) canh(C.pal.a, .72);
    { const ac = C.hero.a.rig && C.hero.a.rig.accCape; if (ac) { ac.g.visible = false; m.clean(() => { ac.g.visible = true; }); } } tick(t => cv.forEach(q => { q.rotation.y = -q.userData.s * (.35 + sin(t * 9) * .45); })); if (L1) await m.say([B.buom.s, V.buomL]); else if (L3) await m.say(V.buomL); m.play('cheer', 1200).catch(() => {});

    // ---------- bay qua cả thành phố về vườn
    const bay = { on: 0, x: P.x, y: 0, z: P.z, h: 0 }; tick(() => { if (!bay.on) return; P.x = bay.x; P.z = bay.z; P.yaw = bay.h; const a = C.pal, r = bay.h, y = bay.y + sin(C.now * 4) * .15; H.position.set(bay.x, y, bay.z); H.rotation.set(0, r, 0); if (a.a) { a.x = bay.x + cos(r) * 2.3 - sin(r) * .9; a.z = bay.z - sin(r) * 2.3 - cos(r) * .9; a.v = 0; a.a.root.position.set(a.x, y - .3 + sin(C.now * 3) * .25, a.z); a.a.root.rotation.set(0, r, 0); } });
    const A0 = { x: P.x, z: P.z }, A1 = { x: -8, z: 22 }, A2 = { x: fx + .5, z: fz + 9.4 }, at = u => ({ x: (1 - u) ** 2 * A0.x + 2 * u * (1 - u) * A1.x + u * u * A2.x, z: (1 - u) ** 2 * A0.z + 2 * u * (1 - u) * A1.z + u * u * A2.z }); C.pal.spot = null; P.anim = 'cheer'; bay.on = 1; const reo = m.say(T.canh); reo.catch(() => {});

    // vườn nở hoa đón bé: dựng sẵn trong lúc bé đang bay
    if (robot) robot.remove(); robot = m.prop(oc(0), RX, 0, RZ, { ry: .25 }); if (cay) cay.remove(); cay = m.prop(giant({ re: 1, than: 1, la: 1, hoa: 1 }), CX, 0, CZ, { sr: 2 });
    const mau = ['#ff8fc0', '#ffd93f', '#b48cff', '#ff9f43', '#ffffff']; m.prop(p => { for (let i = 0; i < 20; i++) { const s = i % 2 ? 1 : -1, x = s * (3.4 + (i * 1.7) % 8), z = -1 + (i * 37 % 10) * .2; if (x < -3.6 && z > -.9 - 1) continue; p.cyl(x, 0, z, .06, .8 + (i % 3) * .2, '#4aa84e', { seg: 5 }); flower(p, x, 1.05 + (i % 3) * .2, z, .42, mau[i % 5], i % 5 === 1 ? '#a8703f' : '#ffd23f'); } }, fx, 0, fz, { shadow: false });
    const bu = range(7).map(i => m.prop(p => wings(p, .55, mau[i % 4], '#fff0b8'), fx, 3, fz + 2, { shadow: false })); tick(t => bu.forEach((b, i) => { const a = t * .5 + i * .9; b.g.position.set(fx + cos(a) * (4 + i % 3), 3.6 + i % 3 * .8 + sin(t * 2 + i) * .4, fz + 1.6 + sin(a) * 1.8); b.g.scale.x = .35 + Math.abs(sin(t * 9 + i)) * .75; }));
    await m.tween(9500, u => { const a = at(u), b = at(Math.min(1, u + .02)); bay.x = a.x; bay.z = a.z; bay.y = .14 + 24 * (u < .5 ? (w => w * w * (3 - 2 * w))(Math.min(1, u / .42)) : Math.min(1, sin(u * PI) * 1.75)); if (u < .97) bay.h = Math.atan2(b.x - a.x, b.z - a.z); m.shot({ x: a.x, z: a.z, y: bay.y + 1.4, yaw: bay.h - PI, dist: 11.5, pitch: .24 + .2 * sin(u * PI) }); });
    C.san = { x: fx, z: fz + 2 }; await reo; bay.on = 0; P.x = A2.x; P.z = A2.z; P.anim = 'idle'; G.sfx('star');

    // ---------- mức 3, câu cuối: robot có phải vật sống không
    if (L3) {
      robot.move(fx + 9.4, 0, fz + 5, 500).catch(() => {}); cay.remove(); const say = [['ko', '🐱', 'meo'], ['noi', '🐶', 'cho'], ['cung', '🐔', 'ga']], ly = { ko: svg('<path d="M10 90H90" stroke="#2b2140" stroke-width="6"/><path d="M28 86V52M72 86V52" stroke="#4aa84e" stroke-width="9"/><path d="M40 60H60M40 74H60" stroke="#2b2140" stroke-width="7"/><circle cx="28" cy="42" r="14" fill="#6fd04e" stroke="#2b2140" stroke-width="4"/><circle cx="72" cy="42" r="14" fill="#6fd04e" stroke="#2b2140" stroke-width="4"/>', 74), noi: '<span style="font-size:60px">💬</span>', cung: '<span style="font-size:60px">🔨</span>' };
      const ops = say.map(([k, e, b]) => ({ k, e, ok: k === 'ko', y: 3.4, html: `<div style="display:flex;gap:8px;align-items:center">${svg(TAG[SAY[k].b], 74)}${ly[k]}</div>`, build: O[b].b }));
      await m.choose({ key: 'robot-song', label: 'Robot có phải vật sống không, vì sao', skill: 'kh.vatsong', shot: { x: .6, y: 2.4, dist: 20, pitch: .4 }, options: ops, ask: async () => { await m.say(T.toi, '🤖'); await m.say(V.who); for (const o of ops) { const s = W.pads.find(x => x.o === o); if (s) s.cls('glow', true); try { await m.say(SAY[o.k].t, o.e); } finally { if (s) s.cls('glow', false); } } },
        explain: o => [SAY[o.k].no, V.same], after: () => m.say(V.robot) }); await m.say(T.ban, '🤖'); robot.move(RX, 0, RZ, 700).catch(() => {}); cay = m.prop(giant({ re: 1, than: 1, la: 1, hoa: 1 }), CX, 0, CZ, { sr: 2 });
    }

    // ---------- bất ngờ cuối: cục đá đứng dậy đi, hoá ra là rùa
    lock(); C.pal.spot = { x: fx - .6, z: fz + 5 }; await stand(fx - 2.4, fz + 5); look(-2.4); cam(fx - 5, fz + 1.4, 1.9, 12, .28); const la = m.say(T.da, '🤖'); la.catch(() => {}); await wiggle(da, 900, .12); da.remove(); da = m.prop(turtle, fx - 8, 0, RZ, { sr: 1.4 }); G.sfx('star'); const bo = tick(t => { if (da.di) { da.g.rotation.z = sin(t * 7) * .07; } }); da.di = 1;
    robot.move(RX + .6, 0, RZ - .3, 500, .8).catch(() => {}); await da.move(fx - 7.2, 0, fz + 2.6, 1500); da.di = 0; await la; await m.say([T.ruaA, T.ruaB], '🐢'); await m.say(V.rua); bo();
    cam(fx - 1, fz + 1.6, 2.9, 17, .28); m.play('cheer', 1500).catch(() => {}); da.move(da.x, 0, da.z, 900, .8).catch(() => {}); G.sfx('win'); look(.15); await m.nap(900);
  }

  // ---------- mọi câu có thể đọc
  const lines = h => [...new Set([...Object.values(V), ...Object.values(T), uoc(h), ...Object.values(O).flatMap(o => [o.n, o.w]), ...Object.values(E).map(e => e.s), ...Object.values(B).map(b => b.s).filter(Boolean), ...[...Object.values(BP), ...Object.values(B)].filter(b => b.en).map(b => EN(b.en)), ...Object.values(BP).map(b => b.n), ...Object.values(SAY).flatMap(s => [s.t, s.no]).filter(Boolean)])];

  C.mission({ id: 'g_vongdoi', kid: 'bum', area: 'kh', skill: 'kh.vongdoi', title: 'Người giữ vườn sự sống', icon: '🐸', giver: 'nfarm', levels: 3, total: [5, 6, 6], thay: ['q_aoech', 'q_saubuom', 'q_vuon', 'q_vatsong'], story, end, steps, lines });
})();


// Nhiệm vụ "Kỹ sư cầu gạch": bé đọc bản vẽ nhìn từ trước, từ trên (từ cạnh, từ sau), ghép khối màu thành cây cầu cho ba bạn Cánh Cụt mang bánh kem qua ao. Cục đá giữa ao hoá ra là đầu bạn Hà Mã đang ngủ
(function () {
  const C = G.CITY, N = G.NUM, P = C.player, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], seq = n => Array.from({ length: n }, (_, i) => i), sum = a => a.reduce((x, y) => x + y, 0);
  Object.assign(G.learn.SKILLS, { 'rb.xep': 'Ghép khối theo bản vẽ' });

  const COL = { r: '#ff6257', y: '#ffcf33', g: '#5cc55a', p: '#a783f2' }, TEN = { r: 'đỏ', y: 'vàng', g: 'xanh lá', p: 'tím' }, WOOD = '#d59a5b', CREAM = '#fff3dc', HM = '#a49cc4';
  const ORD = ['đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'], HANG = ['trên', 'dưới'], GOC = { truoc: 'trước', tren: 'trên', canh: 'bên cạnh' };

  // ---------- câu nói
  const S = {
    o: (r, c) => `Con nhìn ô ${ORD[c]} của hàng ${HANG[r]}.`, dat: k => `Con đang đặt khối màu ${TEN[k]}.`, can: k => `Bản vẽ ở đó là màu ${TEN[k]}.`,
    cot: (k, n) => (n ? `Cột ${TEN[k]} của con cao ${N[n]} khối.` : `Cột ${TEN[k]} của con chưa có khối nào.`), cotCan: (k, n) => `Cột ${TEN[k]} cần cao ${N[n]} khối.`,
    thieu: g => `Con lấy ${N[g]} khối, vẫn còn thiếu.`, thua: g => `Con lấy ${N[g]} khối, nhiều quá rồi.`, cong: l => `${cap(l.map(x => N[x]).join(' cộng '))} là ${N[sum(l)]}.`, vi: l => `Con biết vì ${l.map(x => N[x]).join(' cộng ')} là ${N[sum(l)]}.`,
    hang: (a, b) => `Hàng trên có ${N[a]} khối, hàng dưới có ${N[b]} khối.`, goc: v => `Chỗ này để hình nhìn từ ${GOC[v]}.`,
    guong: c => `Ô này soi gương với ô ${ORD[c]} cùng hàng.`, phai: k => `Vậy ô này phải là màu ${TEN[k]}.`, dau: k => `Bản vẽ bắt đầu bằng khối màu ${TEN[k]}.`, dauHang: (r, k) => `Hàng ${HANG[r]} của bản vẽ bắt đầu bằng màu ${TEN[k]}.`,
  };
  const T = {
    ra: 'Con đội mũ kỹ sư rồi ra bờ ao nhé.',
    s1: 'Kỹ sư phải biết xem hình nhìn từ trước và từ trên.', s1b: 'Kỹ sư phải biết xem hình từ trước, từ trên, từ bên cạnh.', sMat: 'Con mắt trên bệ chỉ chỗ mình đứng nhìn.', s2: 'Con mang mỗi hình tới đúng chỗ nhé.',
    m1: 'Đây là bản vẽ mặt cầu, nhìn từ trên xuống.', m2: 'Con lấy khối màu, rồi xếp từng ô cho giống nhé.', m3: 'Ôi, bánh kem rơi nhoè mất nửa bản vẽ rồi!', m4: 'Nửa phải giống nửa trái khi con soi gương.', mTrong: 'Ô đó con chưa đặt khối nào.',
    xe: 'Xe Thử chạy qua cầu đây! Bíp bíp!', hm1: 'Ha ha ha! Nhột quá! Ai cù lưng tớ thế?', hm2: 'Tớ là Hà Mã, đâu phải cục đá! Để tớ đỡ cầu cho nhé!',
    di: 'Mình lái xe tới nhà ga lấy thêm khối nhé.', ga: 'Nhà ga ở đằng kia kìa con.', g1: 'Đây là bản vẽ nhìn từ trước.', g2: 'Đây là bản vẽ nhìn từ trên xuống.', g3: 'Có hai bản vẽ, từ trước và từ trên.', gHoi: 'Bộ khối nào xếp đúng như bản vẽ?', gHoi3: 'Bộ khối nào đúng với cả hai bản vẽ?', gOk: 'Đúng bộ này rồi! Mình chở về công trường nhé.',
    xCao: 'Bộ này có một cột cao khác bản vẽ.', xMau: 'Bộ này có màu nằm sai chỗ.', xHang: 'Bộ này bị đổi hàng trước với hàng sau.', xTren: 'Nhìn từ trước thì đúng, nhưng từ trên thì sai màu.', xTruoc: 'Nhìn từ trên thì đúng, nhưng từ trước thì sai độ cao.', xSo: 'Con so từng khối với bản vẽ nhé.',
    c1: 'Bây giờ mình xây cột cầu, nhìn từ trước.', c2: 'Con bước vào ô màu để thả từng khối nhé.', c3: 'Bản vẽ này lại nhìn từ phía sau cầu!', c4: 'Từ phía sau, bên trái thành bên phải đó con.', cDem: 'Con đếm số khối trên bản vẽ nhé.', cSau: 'Con đọc bản vẽ từ phải sang trái nhé.', cOk: 'Cột cầu đẹp quá! Đúng y bản vẽ rồi!',
    b1: 'Bạn Cánh Cụt đang đứng phía sau cầu.', b2: 'Bạn ấy nhìn thấy hình nào?', bTruoc: 'Đây là hình con thấy từ phía trước.', bLon: 'Hình này xếp lẫn lộn các cột rồi.', bVi: 'Đứng phía sau thì trái thành phải.', bOk: 'Đúng rồi, đứng phía sau thì trái thành phải!',
    t1: 'Bạn chim bay trên cầu, nhìn thẳng xuống.', t2: 'Bạn chim thấy hình nào?', tKhong: 'Hình này quên mất các cột cao rồi.', tDao: 'Hình này bị đảo hàng trước với hàng sau.', tHang: 'Các cột cao đứng ở hàng phía sau.', tVi: 'Khối ở trên che mất khối ở dưới.', tOk: 'Đúng rồi, khối ở trên che mất khối ở dưới!',
    tr1: 'Ối, dốc trơn quá! Cánh Cụt trượt xuống mất rồi!', k1: 'Mình xếp bậc thang cho các bạn leo lên nhé.', k2: 'Con đếm khối trên bản vẽ, rồi lấy cho đủ nhé.', k3: 'Số trong ô là số khối chồng lên nhau.', k4: 'Con cộng lại, rồi lấy cho đủ nhé.', kDem: 'Con đếm lại từng cột trên bản vẽ nhé.', kSo: 'Con cộng lại từng số trong ô nhé.',
    dan: 'Con dẫn các bạn Cánh Cụt qua cầu nhé!', f1: 'Vèo! Lần này mình trượt xuống cho vui!', f2: 'Bánh kem vẫn còn nguyên! Mời cả Hà Mã ăn cùng!',
  };
  const story = h => [`${h} ơi, các bạn Cánh Cụt phải mang bánh kem qua ao.`, 'Bơi thì ướt mất bánh! Con xây cầu giúp các bạn nhé.'], end = 'Cây cầu này là của con đó, kỹ sư tí hon!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`, th = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const eye = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-19 0Q0 -20 19 0Q0 20 -19 0Z" fill="#fff" ${st}/><circle r="7.5" fill="#3a8be0" stroke="${INK}" stroke-width="3"/><circle cx="2" cy="-2" r="2.4" fill="#fff"/></g>`;
  // khối vuông, mặt được nhìn tô vàng, con mắt đứng ở phía nhìn
  const goc = (v, px) => svg(130, 130, px, `<path d="M65 34L99 50L65 66L31 50Z" fill="${v === 'tren' ? '#ffd23f' : '#e4ecf7'}" ${st}/><path d="M31 50L65 66V106L31 90Z" fill="${v === 'truoc' ? '#ffd23f' : '#cbd8ea'}" ${st}/><path d="M99 50L65 66V106L99 90Z" fill="${v === 'canh' ? '#ffd23f' : '#b5c5dc'}" ${st}/>` + { tren: eye(65, 15, .95), truoc: eye(22, 108, .95), canh: eye(109, 108, .95), sau: eye(104, 26, .95) }[v]);
  // khối nhìn từ trước (có núm trên đầu) và nhìn từ trên (bốn núm tròn)
  const fr = (x, y, w, h, c, stud) => (stud ? `<path d="M${x + w * .2} ${y}v-6h${w * .2}v6M${x + w * .6} ${y}v-6h${w * .2}v6" fill="${c}" ${th}/>` : '') + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" ${th}/>`;
  const tp = (x, y, w, c, t = '') => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="${c}" ${th}/>` + (t ? `<text x="${x + w / 2}" y="${y + w * .76}" text-anchor="middle" font-size="${w * .72}" font-weight="900" fill="${INK}">${t}</text>` : [.29, .71].flatMap(a => [.29, .71].map(b => `<circle cx="${x + w * a}" cy="${y + w * b}" r="${w * .13}" fill="rgba(255,255,255,.45)" stroke="${INK}" stroke-width="2"/>`)).join(''));
  const paper = (w, h, s) => { let g = ''; for (let i = 15; i < w; i += 15) g += `M${i} 2V${h - 2}`; for (let i = 15; i < h; i += 15) g += `M2 ${i}H${w - 2}`; return `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="9" fill="#e9f4ff"/><path d="${g}" stroke="#c4defa" stroke-width="1.5"/>${s}`; };
  const front = (H, K, px) => { const a = 34, b = 27, m = Math.max(...H), w = H.length * a + 24, h = m * b + 28; return svg(w, h, px || w * 1.5, paper(w, h, H.map((n, i) => seq(n).map(j => fr(12 + i * a, h - 11 - (j + 1) * b, a, b, K ? COL[K[i]] : '#8fc4ff', j === n - 1)).join('')).join('') + `<path d="M6 ${h - 10}H${w - 6}" ${st}/>`)); };
  const top = (M, px, half) => { const a = 38, w = M[0].length * a + 20, h = M.length * a + 20; return svg(w, h, px || w * 1.35, paper(w, h, M.map((r, j) => r.map((c, i) => (c == null || (half && i >= r.length / 2) ? '' : typeof c === 'number' ? tp(10 + i * a, 10 + j * a, a, '#ffc48f', c) : tp(10 + i * a, 10 + j * a, a, COL[c]))).join('')).join('') + (half ? `<path d="M${w / 2 + 6} 14C${w * .7} 2 ${w - 20} 6 ${w - 9} 22C${w - 3} 40 ${w - 14} 44 ${w - 8} 62C${w - 4} 84 ${w * .8} 90 ${w * .68} 82C${w * .58} 92 ${w / 2 + 2} 82 ${w / 2 + 6} 66C${w / 2 + 14} 50 ${w / 2 - 2} 34 ${w / 2 + 6} 14Z" fill="#fffaf0" ${th}/><circle cx="${w * .75}" cy="46" r="11" fill="#ff4f6d" ${th}/>` : ''))); };
  const board = (v, ...s) => `<div class="CT-c item" style="flex-direction:row;gap:18px;padding:8px 12px">${s.map((x, i) => `<div style="display:flex;flex-direction:${s.length > 1 ? 'row' : 'column'};align-items:center;gap:4px">${goc([].concat(v)[i], 74)}${x}</div>`).join('')}</div>`, ngang = h => h.replace('flex-direction:column', 'flex-direction:row');
  const nosize = s => s.replace(/style="width:(\d+(?:\.\d+)?)px;height:(\d+(?:\.\d+)?)px;display:block"/g, 'style="width:$1px!important;height:$2px!important;display:block"');

  // ---------- đồ vật nhìn từ nhiều phía
  const box = (x, y, w, h, c, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${st}/>`, cir = (x, y, r, c, s = st) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${s}/>`, pa = (d, c = 'none', s = st) => `<path d="${d}" fill="${c}" ${s}/>`;
  const OBJ = {
    xe: { build: p => { p.soft(0, .25, 0, .95, .5, 1.7, COL.r, { b: .12 }); p.soft(0, .7, -.12, .82, .42, .9, '#bfe8ff', { b: .1 }); p.box(0, 1.08, -.12, .78, .08, .8, COL.r); for (const s of [-1, 1]) { for (const z of [-.5, .5]) p.cyl(s * .5 - .08, .26, z, .26, .16, INK, { rz: -PI / 2, seg: 12 }); p.ball(s * .3, .5, .86, .1, '#fff7b0', { seg: 7 }); } },
      truoc: box(14, 70, 18, 20, INK, 4) + box(68, 70, 18, 20, INK, 4) + pa('M26 44L34 18H66L74 44Z', '#bfe8ff') + box(12, 42, 76, 36, COL.r, 10) + cir(27, 58, 8, '#fff7b0') + cir(73, 58, 8, '#fff7b0') + pa('M42 62H58'),
      tren: box(20, 18, 10, 18, INK, 3) + box(70, 18, 10, 18, INK, 3) + box(20, 64, 10, 18, INK, 3) + box(70, 64, 10, 18, INK, 3) + box(26, 5, 48, 90, COL.r, 13) + box(34, 32, 32, 36, '#ff958c', 5) + pa('M32 78H68L64 68H36Z', '#bfe8ff') + pa('M35 24H65L63 32H37Z', '#bfe8ff'),
      canh: pa('M28 48L38 24H66L78 48Z', '#bfe8ff') + pa('M52 24V48') + box(5, 46, 90, 28, COL.r, 9) + cir(26, 76, 12, INK) + cir(74, 76, 12, INK) + cir(26, 76, 4, '#fff') + cir(74, 76, 4, '#fff') + cir(90, 57, 4, '#fff7b0'),
      ok: { truoc: 'Đúng! Hai đèn xe đang nhìn con đó.', tren: 'Đúng! Từ trên cao, con thấy nóc xe.', canh: 'Đúng! Từ bên cạnh, con thấy cửa xe.' }, hint: { truoc: 'Con thấy hai cái đèn xe ở trước mặt.', tren: 'Hình này chỉ thấy nóc xe thôi.', canh: 'Hình này thấy hai bánh ở một bên xe.' } },
    vit: { build: p => { p.ball(0, .42, 0, .48, COL.y, { seg: 12, sy: .78, sz: 1.25 }); p.ball(0, .98, .38, .33, COL.y, { seg: 11 }); p.ball(0, .92, .74, .16, '#ff8f33', { seg: 8, sy: .45 }); p.cone(0, .5, -.6, .18, .34, COL.y, { rx: -.9, seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .15, 1.07, .65, .055, INK, { seg: 6 }); p.ball(s * .44, .46, -.05, .26, '#ffb52e', { seg: 8, sz: 1.3, sx: .4, sy: .7 }); } },
      truoc: `<ellipse cx="50" cy="71" rx="35" ry="24" fill="${COL.y}" ${st}/>` + cir(50, 36, 26, COL.y) + `<ellipse cx="50" cy="45" rx="14" ry="7" fill="#ff8f33" ${st}/>` + cir(40, 30, 4, INK, '') + cir(60, 30, 4, INK, ''),
      tren: pa('M50 4L60 22H40Z', COL.y) + `<ellipse cx="50" cy="42" rx="29" ry="30" fill="${COL.y}" ${st}/><ellipse cx="29" cy="42" rx="9" ry="20" fill="#ffb52e" ${st}/><ellipse cx="71" cy="42" rx="9" ry="20" fill="#ffb52e" ${st}/><ellipse cx="50" cy="90" rx="9" ry="8" fill="#ff8f33" ${st}/>` + cir(50, 70, 17, COL.y),
      canh: pa('M8 48C16 58 30 56 42 54C40 34 50 16 66 18C82 20 86 36 78 48C88 66 74 88 46 88C22 88 8 70 8 48Z', COL.y) + pa('M81 30L97 36L80 42Z', '#ff8f33') + cir(69, 31, 4.5, INK, '') + pa('M30 64C40 58 54 60 60 68C50 78 36 76 30 64Z', '#ffb52e'),
      ok: { truoc: 'Đúng! Vịt đang nhìn thẳng vào con.', tren: 'Đúng! Từ trên cao, con thấy lưng vịt.', canh: 'Đúng! Từ bên cạnh, con thấy một cánh vịt.' }, hint: { truoc: 'Con thấy cả hai mắt vịt.', tren: 'Hình này thấy lưng vịt, không thấy mắt.', canh: 'Hình này chỉ thấy một mắt và một cánh.' } },
    nha: { build: p => { p.box(0, 0, 0, 1.1, .8, 1.3, '#ffe2b0'); p.roof(0, .8, 0, 1.4, .6, 1.5, COL.r); p.box(0, 0, .66, .34, .5, .05, '#8a5a34'); p.box(.35, 1, -.3, .2, .5, .2, '#8a5a34'); for (const s of [-1, 1]) for (const z of [-.32, .32]) p.box(s * .56, .28, z, .04, .32, .32, '#8fd9ff'); },
      truoc: box(20, 46, 60, 46, '#ffe2b0', 2) + pa('M8 48L50 8L92 48Z', COL.r) + box(40, 60, 20, 32, '#8a5a34', 3) + cir(55, 77, 2.5, '#ffd23f', ''),
      tren: box(10, 14, 80, 72, COL.r, 3) + pa('M50 14V86') + pa('M22 28H40M22 44H40M22 60H40M22 74H40M60 74H78M60 60H78M60 28H62', 'none', `stroke="#c43f36" stroke-width="4" stroke-linecap="round"`) + box(64, 28, 16, 16, '#8a5a34', 2),
      canh: box(12, 48, 76, 44, '#ffe2b0', 2) + box(66, 6, 13, 22, '#8a5a34', 2) + pa('M4 50L12 18H88L96 50Z', COL.r) + box(24, 58, 18, 20, '#8fd9ff', 2) + box(58, 58, 18, 20, '#8fd9ff', 2),
      ok: { truoc: 'Đúng! Đứng trước nhà, con thấy cửa ra vào.', tren: 'Đúng! Từ trên cao, con chỉ thấy mái nhà.', canh: 'Đúng! Từ bên cạnh, con thấy hai cửa sổ.' }, hint: { truoc: 'Hình này có cửa ra vào ngay trước mặt.', tren: 'Hình này chỉ thấy mái nhà và ống khói.', canh: 'Hình này có cửa sổ, không có cửa ra vào.' } },
    o: { build: p => { p.cyl(0, 0, 0, .05, 1.1, WOOD, { seg: 6 }); p.cone(0, .85, 0, .98, .55, COL.p, { seg: 8, top: '#cdb2ff' }); for (let i = 0; i < 8; i++) p.ball(Math.sin(i * PI / 4) * .96, .86, Math.cos(i * PI / 4) * .96, .08, '#ffffff', { seg: 6 }); p.ball(0, 1.42, 0, .07, INK, { seg: 6 }); },
      truoc: pa('M50 50V82C50 94 66 94 66 82', 'none', `stroke="${INK}" stroke-width="7" stroke-linecap="round"`) + pa('M6 52C8 -4 92 -4 94 52Q83 42 72 52Q61 42 50 52Q39 42 28 52Q17 42 6 52Z', COL.p) + pa('M50 10C38 20 30 36 28 52M50 10C62 20 70 36 72 52'),
      tren: seq(8).map(i => { const a = i * PI / 4, b = a + PI / 4, q = t => `${(50 + 43 * Math.cos(t)).toFixed(1)} ${(50 + 43 * Math.sin(t)).toFixed(1)}`; return pa(`M50 50L${q(a)}L${q(b)}Z`, i % 2 ? '#fff' : COL.p); }).join('') + cir(50, 50, 5, INK, ''),
      ok: { truoc: 'Đúng! Từ trước, con thấy cả cán ô.', tren: 'Đúng! Từ trên cao, cái ô xoè tròn.' }, hint: { truoc: 'Hình này thấy cả cán ô ở dưới.', tren: 'Hình này không thấy cán ô đâu cả.' } },
    nam: { build: p => { p.cyl(0, 0, 0, .25, .65, CREAM, { seg: 10, r2: .2 }); p.ball(0, .6, 0, .7, COL.r, { seg: 14, sy: .68 }); for (const [a, b, c] of [[0, 1.07, .1], [.42, .86, .32], [-.44, .84, .3], [.1, .8, .62], [-.3, .9, -.4]]) p.ball(a, b, c, .11, '#fff', { seg: 7 }); },
      truoc: pa('M38 54H62L66 90H34Z', '#fff3dc') + pa('M6 58C6 0 94 0 94 58Z', COL.r) + cir(32, 38, 7, '#fff', '') + cir(56, 26, 8, '#fff', '') + cir(74, 44, 6, '#fff', ''),
      tren: cir(50, 50, 43, COL.r) + [[50, 46, 9], [27, 34, 7], [70, 30, 7], [74, 60, 7], [46, 76, 7], [24, 60, 6]].map(a => cir(...a, '#fff', '')).join(''),
      ok: { truoc: 'Đúng! Từ trước, con thấy cả chân nấm.', tren: 'Đúng! Từ trên cao, con chỉ thấy mũ nấm.' }, hint: { truoc: 'Hình này thấy cả chân nấm.', tren: 'Hình này không thấy chân nấm.' } },
  };

  // ---------- vật trong cảnh
  const studs = (p, w, y, d, c, r = .2) => { for (const x of [-1, 1]) for (const z of [-1, 1]) p.cyl(x * w * .24, y, z * d * .24, r, .12, c, { seg: 10 }); };
  const blk = (w, h, d, c, r) => p => { p.soft(0, 0, 0, w - .06, h, d - .06, c, { b: .09 }); studs(p, w, h - .02, d, c, r); };
  const pond = p => {
    p.ball(0, 0, 0, 6.4, '#f3e2b4', { seg: 30, sy: .024, sz: .43, flat: 1 }); p.ball(0, .05, 0, 5.9, '#4fb9ef', { seg: 30, sy: .026, sz: .41, flat: 1 }); p.ball(.2, .06, .1, 4.6, '#7bd0f7', { seg: 26, sy: .034, sz: .36, flat: 1 });
    for (const [x, z, s] of [[-3.6, 1.35, .5], [3.5, 1.5, .55], [2.7, 1.85, .34]]) { p.cyl(x, .15, z, s, .08, '#57b84a', { seg: 12 }); p.ball(x + s * .3, .32, z, .16, '#ff9fc4', { seg: 7 }); }
    for (const [x, z] of [[-5.6, 1.6], [5.7, 1.5], [-5.9, 1.2]]) for (let i = 0; i < 3; i++) { p.cyl(x + i * .2, 0, z + (i % 2) * .15, .04, 1 + i * .15, '#4aa84e', { seg: 5 }); p.cyl(x + i * .2, .95 + i * .15, z + (i % 2) * .15, .085, .34, '#8a5a34', { seg: 6 }); }
  };
  const DT = 1.8, DH = .7, HALF = 4.5, EX = 5.9, RX = 9.1;                    // độ cao mặt cầu, độ dày, nửa chiều dài, mép bờ, chân dốc
  const bank = s => p => { for (let j = 0; j < 3; j++) for (const x of [-.35, .35]) p.soft(x + s * 5.2, j * .6, 0, .69, .59, 2.8, (j + (x > 0)) % 2 ? '#ffb27a' : '#ff9f63', { b: .06 }); p.box(s * 5.2, DT - .06, 0, 1.4, .07, 2.8, CREAM); };
  const ramp = s => p => { const L = Math.hypot(RX - EX, DT), a = Math.atan2(DT, RX - EX); p.box(s * (EX + RX) / 2, DT / 2 - .1, 0, L, .16, 2.7, '#7cc9f2', { rz: -s * a }); for (const z of [-1, 1]) p.box(s * (EX + RX) / 2, DT / 2 - .06, z * 1.38, L, .3, .14, '#ffffff', { rz: -s * a }); for (let i = 1; i < 3; i++) p.box(s * (EX + (RX - EX) * i / 3), 0, 0, .2, DT * (1 - i / 3) - .1, 2.3, '#5aa9d8'); };
  const ground = x => { const a = Math.abs(x); return a < EX ? DT : a > RX ? 0 : DT * (RX - a) / (RX - EX); };
  const rock = p => { p.ball(0, 0, 0, 1.15, HM, { seg: 14, sy: .55, sz: .85 }); for (const s of [-1, 1]) p.ball(s * .55, .55, -.1, .17, HM, { seg: 8 }); p.ball(.45, .38, .5, .14, '#8d84b0', { seg: 7, sy: .5 }); };
  const hippo = p => {
    p.ball(0, -.1, -1.3, 1.5, HM, { seg: 14, sy: .78, sz: 1 }); p.ball(0, .85, .1, .86, HM, { seg: 16, sy: .84 }); p.ball(0, .55, .72, .82, '#b9b1d6', { seg: 16, sy: .62, sz: .72 });
    for (const s of [-1, 1]) { p.ball(s * .55, 1.52, -.12, .22, HM, { seg: 9, sz: .6 }); p.ball(s * .55, 1.52, -.01, .12, '#ffb3c4', { seg: 7, sz: .5 }); p.ball(s * .36, 1.2, .62, .2, '#ffffff', { seg: 10 }); p.ball(s * .34, 1.2, .77, .11, INK, { seg: 8 }); p.ball(s * .31, 1.25, .86, .035, '#fff', { seg: 5 }); p.ball(s * .27, .9, 1.17, .09, '#6f6794', { seg: 7 }); p.ball(s * .68, .62, .95, .15, '#ff9fb2', { seg: 8, sz: .5 }); p.box(s * .22, .2, 1.24, .16, .2, .08, '#ffffff'); }
    for (let i = -3; i <= 3; i++) p.box(i * .13, .38 + i * i * .014, 1.29 - Math.abs(i) * .022, .15, .05, .05, '#5d3a63', { rz: i * .09 });
  };
  const pen = (c, cake) => p => {
    p.ball(0, .62, 0, .5, '#2f3a63', { seg: 14, sy: 1.18 }); p.ball(0, .56, .14, .42, '#ffffff', { seg: 12, sy: 1.12, sz: .98 }); p.ball(0, 1.28, 0, .4, '#2f3a63', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .15, 1.26, .16, .25, '#ffffff', { seg: 10 }); p.ball(s * .15, 1.34, .39, .07, INK, { seg: 7 }); p.ball(s * .17, 1.36, .45, .024, '#fff', { seg: 5 }); p.ball(s * .27, 1.18, .33, .07, '#ffb0c0', { seg: 6 }); p.ball(s * .52, .68, 0, .3, '#2f3a63', { seg: 8, sz: .5, sy: 1.1, rz: s * .5 }); p.ball(s * .22, .05, .22, .2, '#ff9a33', { seg: 8, sy: .4, sz: 1.3 }); }
    p.cone(0, 1.2, .38, .11, .28, '#ff9a33', { rx: PI / 2, seg: 8 }); p.cyl(0, .95, 0, .43, .17, c, { seg: 14 }); p.box(.2, .62, .42, .17, .4, .1, c);
    if (cake) { p.cyl(0, 1.66, 0, .62, .07, '#ffffff', { seg: 16 }); p.cyl(0, 1.73, 0, .5, .34, '#ffd9a0', { seg: 16 }); p.cyl(0, 2.02, 0, .53, .15, '#ff9fc4', { seg: 16 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .4, 2.23, Math.sin(i * 1.047) * .4, .1, '#ff3f5e', { seg: 7 }); p.cyl(0, 2.15, 0, .05, .34, '#6cc4f5', { seg: 6 }); p.ball(0, 2.57, 0, .08, '#ffb52e', { seg: 6, sy: 1.5 }); }
  };
  const truck = p => {                                                         // Xe Thử, đầu hướng +x, mặt cười
    p.soft(-.1, .26, 0, 2, .22, 1, '#5b6478', { b: .06 }); p.soft(-.5, .46, 0, 1.2, .62, 1.12, COL.y, { b: .12 }); for (const z of [-.3, .3]) p.ball(-.5, 1.12, z, .26, COL.g, { seg: 8 }); p.soft(.6, .4, 0, .85, 1, 1.12, COL.r, { b: .18 }); p.box(1, .86, 0, .08, .4, .86, '#dff5ff');
    for (const z of [-1, 1]) { p.ball(1.05, 1.05, z * .2, .085, INK, { seg: 7 }); p.ball(1.05, .6, z * .36, .12, '#fff7b0', { seg: 7 }); for (const x of [-.6, .62]) { p.cyl(x, .28, z * .5 - .08, .28, .16, INK, { rx: PI / 2, seg: 12 }); p.cyl(x, .28, z * .5 - .11, .13, .22, '#fff', { rx: PI / 2, seg: 8 }); } p.box(.6, .92, z * .56, .45, .32, .04, '#dff5ff'); }
    p.box(1.05, .52, 0, .05, .06, .32, INK); p.cyl(.6, 1.4, 0, .13, .2, '#ff9a33', { seg: 8 });
  };
  const bird = p => { p.ball(0, 0, 0, .38, '#6db8f5', { seg: 10, sy: .85, sz: 1.3 }); p.ball(0, .22, .45, .28, '#6db8f5', { seg: 10 }); p.cone(0, .18, .68, .09, .24, '#ff9a33', { rx: PI / 2, seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .14, .3, .66, .055, INK, { seg: 6 }); p.ball(s * .62, .1, 0, .5, '#9ad0ff', { seg: 9, sy: .16, sz: .55, rz: s * .35 }); } p.box(0, 0, -.7, .3, .06, .5, '#4a94d8'); };

  // ---------- mô hình khối: H[hàng][cột] độ cao, K[hàng][cột] màu; hàng 0 ở sau, hàng 1 ở trước
  const model = (H, K, u = 1.25) => p => { for (let r = 0; r < H.length; r++) H[r].forEach((n, c) => { for (let j = 0; j < n; j++) p.at((c - (H[r].length - 1) / 2) * u, j * .92, (r - (H.length - 1) / 2) * u, 0, q => { q.soft(0, 0, 0, u - .05, .9, u - .05, COL[K[r][c]], { b: .08 }); if (j === n - 1) studs(q, u, .88, u, COL[K[r][c]], .17); }); }); };

  async function steps(m, lv) {
    const B = C.blocks.build, X = B.x, Z = B.z, Y = C.blocks.train, L1 = lv === 1, L3 = lv === 3;
    const lab = (html, x, y, z, o = {}) => m.label(nosize(html), { x: X + x, y, z: Z + z }, { far: 300, ref: 24, max: 1.1, min: .7, ...o }), MAP = () => 196;
    const scene = async (s, f) => { C.freeze(true); m.shot({ x: X, z: Z + 1, yaw: 0, y: 1.8, dist: 15, pitch: .34, ...s }); try { await f(); } finally { m.shot(null); C.freeze(false); } };
    const put = (b, x, y, z, o) => m.prop(b, X + x, y, Z + z, o);

    // ---- ao, hai bờ, dốc, ba bạn Cánh Cụt
    put(pond, 0, 0, 0, { shadow: false }); for (const s of [-1, 1]) put(bank(s), 0, 0, 0, { shadow: false }); const rampL = put(ramp(-1), 0, 0, 0, { shadow: false }); put(ramp(1), 0, 0, 0, { shadow: false });
    const stone = put(rock, 0, 0, 1.35, { shadow: false }), pens = [['#ff6257', false], ['#ffcf33', true], ['#5cc55a', false]].map(([c, k], i) => put(pen(c, k), -11.7 + i * 1.15, 0, i === 1 ? -.3 : .5, { sr: .7 }));
    const bob = t => { pens.forEach((q, i) => { if (!q.busy) q.g.rotation.z = Math.sin(t * 3 + i * 2) * .06; }); stone.g.position.y = .14 + Math.sin(t * 1.6) * .05; }; C.W.ticks.add(bob); m.clean(() => C.W.ticks.delete(bob));
    await m.go({ x: X, z: Z + 9 }, { say: T.ra, icon: '👷' });

    // ---- 1. Hình này nhìn từ đâu?
    {
      const three = ['xe', 'vit', 'nha'], vs = L3 ? ['truoc', 'tren', 'canh'] : ['truoc', 'tren']; let items;
      if (L3) { const l = G.shuffle(three).flatMap(k => G.shuffle(vs).slice(0, 2).map(v => ({ k, v }))); items = l; for (let i = 0; i < 40; i++) { const t = G.shuffle(l).slice(0, 5); if (vs.every(v => t.some(o => o.v === v))) { items = t; break; } } if (!vs.every(v => items.some(o => o.v === v))) items = vs.flatMap((v, i) => [{ k: three[i], v }, ...(i < 2 ? [{ k: three[i + 1], v }] : [])]); }
      else { const ks = G.shuffle(L1 ? ['xe', 'nha', 'o', 'nam'] : Object.keys(OBJ)).slice(0, L1 ? 2 : 3); items = L1 ? ks.flatMap(k => vs.map(v => ({ k, v }))) : [...vs.map(v => ({ k: ks[0], v })), ...vs.map((v, i) => ({ k: ks[i + 1], v }))]; }
      await m.sort({ key: 'goc-' + items.map(o => o.k + o.v).sort().join('-'), label: `Nhìn từ ${vs.map(v => GOC[v]).join(', ')}`, bins: vs.map(v => ({ id: v, html: goc(v, L3 ? 112 : 132), ...(L3 ? { y: 3.6 } : {}) })), gap: L3 ? 6.6 : 8,
        items: items.map(o => ({ ...o, bin: o.v, build: p => p.at(0, 0, 0, .5, OBJ[o.k].build, .95), html: nosize(svg(100, 100, L3 ? 90 : 104, OBJ[o.k][o.v])) })), ask: [L3 ? T.s1b : T.s1, T.sMat, T.s2], placed: it => m.say(OBJ[it.k].ok[it.v]), explain: (it, b) => [S.goc(b.id), OBJ[it.k].hint[it.v]] });
    }

    // ---- 2. Mặt cầu theo bản vẽ nhìn từ trên. Con đi trên sân ô vuông như đang nhìn từ trên xuống
    const n = L1 ? 3 : 4, KS = L1 ? ['r', 'y'] : ['r', 'y', 'g'], CW = HALF * 2 / n; let M;
    for (;;) { M = [0, 1].map(() => seq(n).map(() => pick(KS))); if (L3) M = M.map(r => [r[0], r[1], r[1], r[0]]); const f = M.flat(); if (KS.every(k => f.filter(x => x === k).length >= 2) && M[0].join() !== M[1].join() && M.every(x => new Set(x).size > 1) && (!L3 || M.every(x => x[0] !== x[1]))) break; }
    const deck = [];
    {
      const cell = {}, fp = (r, c) => [(c - (n - 1) / 2) * 3.2, r ? 1.4 : -1.9], done = L3 ? [[0, 0], [1, 1]] : [[0, 0], [1, n - 1]], tile = [];
      let hold = KS[0], arrow = null; const id = (r, c) => r + '_' + c, take = k => { hold = k; m.carry({ build: blk(1.1, .6, 1.1, COL[k], .15) }); };
      const set = (r, c, k) => { const o = cell[id(r, c)]; if (o) { if (o.k === k) return; o.q.remove(); delete cell[id(r, c)]; } if (k) { const [x, z] = fp(r, c); cell[id(r, c)] = { k, q: put(blk(2.9, .22, 2.9, COL[k], .36), x, .08, z + 8, { shadow: false }) }; } };
      const all = f => M.forEach((row, r) => row.forEach((k, c) => f(r, c, k))), bad = () => { let o = null; all((r, c, k) => { const w = cell[id(r, c)]; if (!o && (!w || w.k !== k)) o = { r, c, got: w ? w.k : null }; }); return o; };
      const plan = lab(ngang(board('tren', top(M, L1 ? 156 : 186, L3))), 13.2, 4.6, -.5, { max: 1, top: MAP });
      await m.make({ key: 'matcau-' + M.map(r => r.join('')).join('-'), label: `Xếp ${n * 2} ô theo hình nhìn từ trên${L3 ? ', soi gương nửa bên phải' : ''}`, shot: { z: -1.9, y: 1, dist: 23.5, pitch: .8 },
        build(api) {
          all((r, c) => { const [x, z] = fp(r, c); tile.push(api.prop(p => { p.box(0, 0, 0, 3.2, .06, 3.3, INK, { flat: 1 }); p.box(0, .02, 0, 3, .07, 3, '#e9f4ff', { flat: 1 }); }, x, 0, z, { shadow: false })); if (!done.some(d => d[0] === r && d[1] === c)) api.pad(x, z, '', () => { set(r, c, hold); }, { pad: false, r: 1.25 }); });
          KS.forEach((k, i) => api.pad(-10, -3.4 + i * 3.7, '', () => take(k), { color: COL[k], build: p => p.at(0, .3, 0, 0, blk(1.7, .95, 1.7, COL[k], .24)) })); done.forEach(([r, c]) => set(r, c, M[r][c])); take(hold);
        },
        check: () => bad() || true, reset: () => { if (arrow) arrow.remove(); arrow = null; all((r, c, k) => { const w = cell[id(r, c)]; if (w && w.k !== k) set(r, c, null); }); }, wrong: () => { all((r, c, k) => set(r, c, k)); set(1, 1, KS[(KS.indexOf(M[1][1]) + 1) % KS.length]); if (L3) set(1, 1, M[1][1]), set(0, 2, KS[(KS.indexOf(M[0][2]) + 1) % KS.length]); },
        solve: async fast => { for (let r = 0; r < 2; r++) for (let c = 0; c < n; c++) if (!cell[id(r, c)] || cell[id(r, c)].k !== M[r][c]) { set(r, c, M[r][c]); if (!fast) { G.sfx('pop'); await m.nap(420); } } },
        ask: L3 ? [T.m3, T.m4, T.m2] : [T.m1, T.m2], explain: o => { const [x, z] = fp(o.r, o.c); arrow = lab('<div style="font-size:84px">👇</div>', x, .6, z + 8, { max: 1 }); return m.say(L3 && o.c > 1 ? [S.o(o.r, o.c), S.guong(n - 1 - o.c), S.phai(M[o.r][o.c])] : [S.o(o.r, o.c), o.got ? S.dat(o.got) : T.mTrong, S.can(M[o.r][o.c])]); } });
      m.carry(null); plan.remove(); if (arrow) arrow.remove();
      // khối bay lên thành cầu
      await scene({ dist: 17, y: 1.4, pitch: .42, z: Z + 2 }, async () => {
        const w = []; all((r, c, k) => { const o = cell[id(r, c)]; const q = put(blk(CW, DH, 1.4, COL[k]), ...((a) => [a[0], 0, a[1] + 8])(fp(r, c)), { shadow: false }); q.r = r; q.c = c; deck.push(q); o.q.remove(); w.push(m.nap((r * n + c) * 130).then(() => { G.sfx('pop'); return q.move(X + (c - (n - 1) / 2) * CW, DT - DH, Z + (r ? .7 : -.7), 800, 3); })); }); tile.forEach(t => t.remove()); await Promise.all(w); await m.nap(300);
      });
    }

    // ---- bất ngờ: Xe Thử chạy tới giữa cầu thì "cục đá" đứng dậy
    const car = put(truck, -10.6, 0, .7, { sr: 1 }), drive = x => { const h = ground(x), a = Math.abs(x); car.g.position.set(X + x, .14 + h, Z + .7); car.g.rotation.z = a > EX && a < RX ? -Math.sign(x) * Math.atan2(DT, RX - EX) : 0; }, hm = put(hippo, 0, -2.6, 1.5, { shadow: false }); hm.g.visible = false; let laugh = 0;
    const hip = t => { if (hm.g.visible) hm.g.rotation.z = laugh ? Math.sin(t * 17) * .09 : Math.sin(t * 1.5) * .025; }; C.W.ticks.add(hip); m.clean(() => C.W.ticks.delete(hip));
    await scene({ dist: 14.5, y: 1.7, pitch: .3 }, async () => {
      const say = m.say(T.xe); say.catch(() => { }); await m.tween(2600, u => drive(-10.6 + 10.6 * u)); await say; await m.tween(700, u => { stone.g.scale.setScalar(1 + Math.sin(u * 25) * .05); });
      hm.g.visible = true; stone.g.visible = false; laugh = 1; G.sfx('pop'); const ups = [...deck, car], y0 = ups.map(o => o.g.position.y), lift = h => ups.forEach((o, i) => { o.g.position.y = y0[i] + h + (h > .05 ? Math.sin(C.now * 21 + i) * .07 : 0); });
      await m.tween(700, u => { hm.g.position.y = .14 - 2.6 + 3.2 * u; lift(1.4 * u); }); const a = m.say(T.hm1, 'hama'); a.catch(() => { }); await m.tween(1500, () => { lift(1.4); car.g.rotation.z = Math.sin(C.now * 13) * .16; }); await a;
      await m.tween(600, u => { hm.g.position.y = .14 + .6 - .6 * u; lift(1.4 * (1 - u)); }); lift(0); laugh = 0; car.g.rotation.z = 0; hm.y0 = .14; await Promise.all([m.say(T.hm2, 'hama'), m.tween(1700, u => drive(10.8 * u))]);
    });

    // ---- 3. Lái xe tới nhà ga, tìm bộ khối đúng bản vẽ
    {
      await m.ride('buggy', { say: T.di }); const xe = P.car; await m.go('train', { say: T.ga, icon: '🚉' });
      let H, K, opts, plan; const ks = G.shuffle(Object.keys(COL)), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      const fv = (h, k) => h[0].map((_, c) => { const o = []; for (let j = 0; j < Math.max(h[0][c], (h[1] || [])[c] || 0); j++) o.push(h[1] && j < h[1][c] ? k[1][c] : k[0][c]); return o.join(''); });
      if (L1) { H = [pick([[1, 3, 2], [3, 1, 2], [2, 1, 3], [1, 2, 3], [2, 3, 1], [3, 2, 1]])]; K = [ks.slice(0, 3)]; const h2 = [H[0].slice()], i = H[0].indexOf(1); h2[0][i] = 3; const k2 = [[K[0][1], K[0][0], K[0][2]]]; opts = [{ ok: true, H, K }, { H: h2, K, why: [T.xCao, S.cotCan(K[0][i], 1)] }, { H, K: k2, why: [T.xMau, S.dau(K[0][0])] }]; plan = board('truoc', front(H[0], K[0], 170)); }
      else if (!L3) { for (;;) { K = [0, 1].map(() => seq(3).map(() => pick(ks.slice(0, 3)))); if (new Set(K.flat()).size === 3 && seq(3).every(c => K[0][c] !== K[1][c]) && K[1][0] !== K[1][2]) break; } H = [[1, 1, 1], [1, 1, 1]]; const k3 = [K[0], [K[1][2], K[1][1], K[1][0]]]; opts = [{ ok: true, H, K }, { H, K: [K[1], K[0]], why: [T.xHang, S.dauHang(0, K[0][0])] }, { H, K: k3, why: [T.xMau, S.dauHang(1, K[1][0])] }]; plan = board('tren', top(K, 180)); }
      else {                                                                   // đúng một bản vẽ thôi thì chưa đủ
        for (;;) { K = [0, 1].map(() => seq(3).map(() => pick(ks.slice(0, 3)))); if (new Set(K.flat()).size === 3 && seq(3).every(c => K[0][c] !== K[1][c]) && K[0][0] !== K[0][2]) break; } const f = pick([[1, 2, 1], [2, 1, 1], [1, 1, 2], [2, 1, 2]]); H = [f, f]; const k2 = [[K[0][2], K[0][1], K[0][0]], K[1]], f2 = f.map(x => 3 - x), h2 = [f2, f2];
        opts = [{ ok: true, H, K }, { H, K: k2, why: T.xTren }, { H: h2, K, why: T.xTruoc }]; const flat = front(f, K[1], 150); plan = board(['truoc', 'tren'], flat, top(K, 150)); if (!eq(fv(H, K), fv(H, k2)) || eq(K, k2)) throw new Error('gachcau: bộ khối sai');
      }
      const tb = m.label(nosize(ngang(plan)), { x: Y.x, y: 9.4, z: Y.z - 1 }, { far: 300, ref: 26, max: 1, min: .7, top: () => 88 }); tb.hide = true;
      await m.choose({ key: `bokhoi-${lv}-${H.map(r => r.join('')).join('_')}-${K.map(r => r.join('')).join('_')}`, label: `Tìm bộ khối theo bản vẽ nhìn từ ${L1 ? 'trước' : L3 ? 'trước và từ trên' : 'trên'}`, at: 'train', shot: { pitch: L1 ? .5 : .74, dist: 28.5, y: 2, z: Y.z + 5.4 },
        options: opts.map(o => ({ ...o, build: p => p.at(0, .1, -3.6, 0, q => { q.box(0, 0, 0, 5, .3, L1 ? 2.2 : 3.7, WOOD); for (const s of [-1, 1]) q.box(s * 1.8, 0, 0, .4, .34, L1 ? 2.3 : 3.8, '#b87d42'); q.at(0, .3, 0, 0, model(o.H, o.K, 1.5)); }) })),
        ask: () => { tb.hide = false; return m.say([L1 ? T.g1 : L3 ? T.g3 : T.g2, L3 ? T.gHoi3 : T.gHoi]); }, explain: o => o.why, brief: o => [].concat(o.why, T.xSo), after: T.gOk });
      tb.remove(); const load = m.prop(p => p.at(0, 0, 0, 0, model(H, K, .75), .8), P.x, 2.4, P.z, { shadow: false }), up = () => { load.g.position.set(P.x - Math.sin(P.yaw) * 1.6, 2.1, P.z - Math.cos(P.yaw) * 1.6); load.g.rotation.y = P.yaw; }; C.W.ticks.add(up); m.clean(() => C.W.ticks.delete(up));
      await m.go('build', { icon: '🏗️' }); m.unride(); C.W.ticks.delete(up); load.remove(); if (xe) { C.scene.remove(xe.g); C.W.garage = C.W.garage.filter(x => x !== xe); }
    }

    // ---- 4. Cột cầu theo bản vẽ nhìn từ trước (mức 3: bản vẽ nhìn từ phía sau)
    let KT = seq(n); for (let i = 0; i < 200; i++) { KT = G.shuffle(Object.keys(COL)).slice(0, n); if (KT.every((k, c) => k !== M[0][c])) break; }
    const HT = L1 ? pick([[1, 3, 2], [2, 3, 1], [3, 1, 2], [2, 1, 3]]) : pick([[1, 3, 2, 4], [2, 4, 1, 3], [3, 1, 4, 2], [4, 2, 3, 1], [1, 4, 2, 3], [3, 2, 4, 1]]), col = seq(n).map(() => []), cx = c => (c - (n - 1) / 2) * CW, BH = .92;
    {
      const hist = [], add = (c, quick) => { const j = col[c].length, q = put(blk(1.5, BH, 1.25, COL[KT[c]], .19), cx(c), DT + j * BH + (quick ? 0 : 3.5), -.7, { shadow: false }); col[c].push(q); if (!quick) q.move(X + cx(c), DT + j * BH, Z - .7, 330).catch(() => { }); }, pull = c => { const q = col[c].pop(); if (q) q.remove(); }, fill = l => { l.forEach((h, c) => { while (col[c].length > h) pull(c); while (col[c].length < h) add(c, true); }); hist.length = 0; };
      const plan = lab(L3 ? board('sau', front(HT.slice().reverse(), null, 176)) : board('truoc', front(HT, KT, L1 ? 150 : 176)), 9.8, 4.2, 1, { max: 1, top: MAP });
      await m.make({ key: `cot-${lv}-${HT.join('')}`, label: `Xây cột cao ${HT.join(', ')} theo hình nhìn từ ${L3 ? 'sau' : 'trước'}`, shot: { z: -2.6, y: 2.6, dist: 25, pitch: .46 },
        build(api) { seq(n).forEach(c => api.pad((c - (n - 1) / 2) * (L1 ? 5 : 4.3), -2, '', () => { if (col[c].length < 5) { add(c); hist.push(c); } else G.sfx('wrong'); }, { color: COL[KT[c]], build: p => p.at(0, .3, 0, 0, blk(1.1, .6, 1.1, COL[KT[c]], .16)) })); api.pad(-10, 4, '↩️', () => { if (hist.length) pull(hist.pop()); }, { color: '#ffb98a' }); },
        check: () => { const c = HT.findIndex((h, i) => col[i].length !== h); return c < 0 || { c, n: col[c].length }; }, reset: () => { HT.forEach((h, c) => { if (col[c].length !== h) while (col[c].length) pull(c); }); hist.length = 0; }, wrong: () => fill(L3 ? HT.slice().reverse() : HT.map((h, c) => (c === 1 ? h % 4 + 1 : h))),
        solve: async fast => { if (fast) return fill(HT); for (let c = 0; c < n; c++) while (col[c].length < HT[c]) { add(c); G.sfx('pop'); await m.nap(420); } },
        ask: L3 ? [T.c3, T.c4, T.c2] : [T.c1, T.c2], explain: o => [S.cot(KT[o.c], o.n), L3 ? T.cSau : T.cDem], brief: o => [S.cot(KT[o.c], o.n), S.cotCan(KT[o.c], HT[o.c])], after: T.cOk });
      plan.remove();
    }

    // ---- 5. (mức 2, 3) nhìn cầu từ chỗ của bạn khác
    const FAR = { x: X, z: Z + 9.9 }, VIEW = { z: Z + 5.9, y: 4.5, dist: 24, pitch: .5 };          // máy quay cao: thấy cả cầu, thẻ, và bé đang đứng đợi
    if (lv === 2) {
      const pal = pens[2], old = [pal.x, pal.z], hop = put(p => { p.box(0, 0, 0, 1.5, 1.7, 1.2, WOOD); for (const y of [.15, 1.2]) p.box(0, y, .62, 1.5, .3, .05, '#f3c587'); }, 6.8, 0, -2.6); pal.busy = true; pal.g.rotation.z = 0; await pal.move(X + 6.8, 1.7, Z - 2.6, 600, 2); pal.g.rotation.y = -.75;
      const card = (k, l) => ({ html: nosize(front(l.map(c => HT[c]), l.map(c => KT[c]), 132)), y: 1.6, why: k }), mix = [1, 0, 2, 3];
      const oth = lab('<div class="CT-c item" style="font-size:44px">👀❓</div>', 6.8, 3.9, -2.6);
      await m.choose({ key: 'phiasau-' + HT.join(''), label: 'Nhìn cầu từ phía sau', gap: 6.8, options: [{ ...card(null, [3, 2, 1, 0]), ok: true }, card(T.bTruoc, [0, 1, 2, 3]), card(T.bLon, mix)], at: FAR, shot: VIEW, ask: [T.b1, T.b2], explain: o => [o.why, T.bVi], after: T.bOk });
      hop.remove(); oth.remove(); pal.g.rotation.y = 0; await pal.move(old[0], 0, old[1], 500, 2); pal.busy = false;
    } else if (L3) {
      const fly = put(bird, 0, 8.4, .4, { shadow: false }), fl = t => { fly.g.position.x = X + Math.sin(t * .9) * 2.6; fly.g.position.y = 7.6 + Math.sin(t * 5) * .18; }; C.W.ticks.add(fl); m.clean(() => C.W.ticks.delete(fl)); fly.g.rotation.x = .5;
      const card = (M2, why) => ({ html: nosize(top(M2, 156)), y: 1.6, why });
      await m.choose({ key: 'nhintren-' + KT.join('') + M[1].join(''), label: 'Cầu có cột, nhìn từ trên thấy gì', gap: 6.8, options: [{ ...card([KT, M[1]]), ok: true }, card(M, T.tKhong), card([M[1], KT], T.tDao)], at: FAR, shot: VIEW, ask: [T.t1, T.t2], explain: o => [o.why, o.why === T.tDao ? T.tHang : T.tVi], after: T.tOk });
      C.W.ticks.delete(fl); fly.remove();
    }

    // ---- 6. Dốc trơn quá: xếp bậc thang cho Cánh Cụt
    const A = pens[0], up = L1 ? pick([[1, 2], [1, 1, 2], [1, 2, 2]]) : pick([[1, 2, 3], [1, 2, 2, 3], [1, 1, 2, 3], [1, 1, 2, 2]]), TV = L3 ? pick([[[1, 2], [1, 3]], [[1, 3], [1, 3]], [[1, 2], [2, 3]], [[1, 3], [2, 3]], [[2, 3], [1, 2]]]) : null, terms = L3 ? TV.map(sum) : up, need = sum(terms), lay = g => (g < need ? S.thieu(g) : S.thua(g));
    await scene({ x: X - 5.5, dist: 12, y: 1.4 }, async () => {
      A.busy = true; A.g.rotation.y = PI / 2; const go = x => A.g.position.set(X + x, .14 + ground(x), Z + .6); await m.tween(1100, u => { go(-10.4 + 3.6 * u); A.g.rotation.z = Math.sin(u * 30) * .1; }); G.sfx('pop'); const s = m.say(T.tr1); s.catch(() => { });
      await m.tween(650, u => { go(-6.8 - 4.3 * u); A.g.rotation.x = -1.35 * Math.min(1, u * 3); A.g.rotation.y = PI / 2; }); await s; A.g.rotation.x = 0; A.g.rotation.y = 0; A.g.position.set(A.x, .14, A.z); A.busy = false;
    });
    {
      const plan = lab(L3 ? board('tren', top(TV, 130)) : board('truoc', front(up, up.map(() => 'y'), up.length * 46)), 9.3, 9, .6, { max: 1, top: () => 92 });
      await m.count({ key: `thang-${lv}-${terms.join('-')}`, label: `Đếm khối bậc thang: ${terms.join(' + ')}`, n: need, item: { icon: '🟨', build: p => p.at(0, .05, 0, .3, blk(1.15, .85, 1.15, COL.y, .17)) }, ask: L3 ? [T.k3, T.k4] : [T.k1, T.k2],
        explain: g => [lay(g), L3 ? T.kSo : T.kDem], brief: g => (L3 ? [S.hang(...terms), S.cong(terms)] : [lay(g), S.cong(terms)]), after: S.vi(terms) });
      plan.remove(); const stairs = L3 ? TV : [up, up], k = stairs[0].length, mx = Math.max(...stairs.flat()), w = (RX - EX) / k;
      await scene({ x: X - 5, dist: 13, y: 1.4 }, async () => { rampL.remove(); for (let c = 0; c < k; c++) for (let r = 0; r < 2; r++) for (let j = 0; j < stairs[r][c]; j++) { const h = DT / mx, q = put(p => p.soft(0, 0, 0, w - .05, h - .02, 1.34, (c + j) % 2 ? '#ffe07a' : COL.y, { b: .07 }), -RX + (c + .5) * w, j * h + 3, r ? .7 : -.7, { shadow: false }); q.move(q.x, j * h, q.z, 260).catch(() => { }); if (r) { G.sfx('pop'); await m.nap(110); } } await m.nap(500); });
      m.stairY = x => { const c = Math.floor((x + RX) / w); return c < 0 ? 0 : c >= k ? DT : Math.max(stairs[0][c], stairs[1][c]) * DT / mx; };
    }

    // ---- qua cầu: bé dẫn đầu, cả đoàn đi sau rồi trượt xuống dốc bên kia
    await m.go({ x: X - 8.6, z: Z + 4.2 }, { say: T.dan, icon: '🐧', r: 2.2 });
    const lead = { u: null }, LEN = 21.5, hY = x => (x < -EX ? m.stairY(x) : ground(x)), me = C.hero.a.root; C.pal.spot = { x: X + 5.5, z: Z + 5.4 };
    put(p => { for (const s of [-1, 1]) p.cyl(s * 5.2, DT, -.9, .1, 5.2, '#ffffff', { seg: 8 }); p.sign(0, 6.05, -.86, 'CẦU CỦA CON', { w: 6.4, h: 1.15, bg: '#ff6257', fg: '#ffffff', frame: '#fff3dc' }); for (const s of [-1, 1]) { p.box(s * 4.35, 6.65, -.9, 1.8, .1, .1, '#ffffff'); p.ball(s * 5.2, 7.1, -.9, .24, COL.y, { seg: 8 }); } }, 0, 0, 0, { shadow: false }); G.sfx('star');
    C.freeze(true); m.shot({ x: X, z: Z + 1, y: 2.7, yaw: 0, dist: 19, pitch: .3 }); pens.forEach(q => { q.busy = true; q.g.rotation.z = 0; });
    const at = d => -10.4 + d, sit = t => { if (lead.u == null) return; const x = Math.min(10.4, at(lead.u)); P.x = X + x; P.z = Z + .7; P.yaw = PI / 2; me.position.set(P.x, .14 + hY(x), P.z); me.rotation.set(0, PI / 2, 0); }; C.W.ticks.add(sit); m.clean(() => { C.W.ticks.delete(sit); });
    P.anim = 'walk'; let whee = null;
    await m.tween(5200, u => { lead.u = u * LEN; pens.forEach((q, i) => { const x = at(u * (LEN + 4) - 1.9 * (i + 1)); if (x < -10.6) return; const e = Math.min(x, 8.6 - i * 1.25), sl = e > EX && e < RX - .4 && x < RX; q.g.position.set(X + e, .14 + hY(e) + (e < EX ? Math.abs(Math.sin(u * 60 + i)) * .12 : 0), Z + (e > 5.9 ? .6 - i * .5 : .6)); q.g.rotation.set(sl && i !== 1 ? -.9 : 0, x > RX ? 0 : PI / 2, 0); if (sl && !whee) { whee = m.say(T.f1, 'canhcut'); whee.catch(() => { }); } }); });
    pens.forEach((q, i) => { q.g.position.set(X + 9.6 - i * 1.3, .14, Z + 1.7 + (i === 1 ? .6 : 0)); q.g.rotation.set(0, 0, 0); }); lead.u = null; P.x = X + 6; P.z = Z + 4.4; P.yaw = 0; P.anim = 'cheer'; if (whee) await whee;
    // Hà Mã phun nước ăn mừng
    const drops = seq(16).map(i => ({ q: put(p => p.ball(0, 0, 0, .17, i % 3 ? '#7fd3ff' : '#ffffff', { seg: 7 }), 0, -1, 2, { shadow: false }), a: i * .8, v: .7 + (i % 4) * .28, o: i / 16 })), spray = t => drops.forEach(d => { const u = (t * .75 + d.o) % 1; d.q.g.position.set(X + Math.cos(d.a) * d.v * 1.9 * u, 1.6 + 11 * u * (1 - u) * (.75 + d.v * .2), Z + 1.5 + Math.sin(d.a) * d.v * u); }); C.W.ticks.add(spray); m.clean(() => C.W.ticks.delete(spray));
    laugh = 1; G.sfx('win'); const dance = t => pens.forEach((q, i) => { q.g.position.y = .14 + Math.abs(Math.sin(t * 6 + i)) * .4; }); C.W.ticks.add(dance); m.clean(() => C.W.ticks.delete(dance)); await Promise.all([m.say(T.f2), m.nap(2200)]); laugh = 0; P.anim = 'idle'; C.pal.spot = null;
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(OBJ).flatMap(k => [...Object.values(k.ok), ...Object.values(k.hint)]), ...Object.keys(GOC).map(S.goc)], ks = Object.keys(COL);
    for (const r of [0, 1]) for (const c of seq(4)) o.push(S.o(r, c)); o.push(S.guong(0), S.guong(1)); for (const k of ks) { o.push(S.dat(k), S.can(k), S.phai(k), S.dau(k), S.dauHang(0, k), S.dauHang(1, k)); for (const h of seq(6)) { o.push(S.cot(k, h)); if (h) o.push(S.cotCan(k, h)); } }
    for (const l of [[1, 2], [1, 1, 2], [1, 2, 2], [1, 2, 3], [1, 2, 2, 3], [1, 1, 2, 3], [1, 1, 2, 2], [3, 4], [4, 4], [3, 5], [4, 5], [5, 3]]) { o.push(S.cong(l), S.vi(l)); if (l.length === 2) o.push(S.hang(...l)); } for (const x of seq(13)) { if (x && x < 9) o.push(S.thieu(x)); if (x > 3) o.push(S.thua(x)); }
    return [...new Set(o)];
  };

  C.mission({ id: 'gachcau', kid: 'bum', area: 'rb', skill: 'rb.xep', title: 'Kỹ sư cầu gạch', icon: '🌉', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Truyện "Chú gấu ngủ nướng" (Bean), chặng 1 trên 4: Người đánh thức. Gấu Mật ngủ mãi giữa vườn nhà bà. Con lấy đồng hồ, ba cái chuông, trống to để gọi bạn dậy;
// chiếc giường có bánh xe còn chạy tuột ra quảng trường. Cuối chặng: trong gối của Gấu có gì sáng sáng… (chặng 4 mới biết: một em sao nhỏ sợ tối, đêm nào Gấu cũng thức canh).
// File này giữ luôn phần dùng chung của cả bốn chặng (C.GAU): hình Gấu Mật, giường, em sao, đồ vật buổi sáng, đoàn người đi trước.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', FUR = '#c98a52', CREAM = '#fff3df', NAVY = '#5b6fd6', GOLD = '#ffd23f', PINK = '#ff8fab', WHITE = '#ffffff';

  // ================= PHẦN DÙNG CHUNG =================
  const K = (C.GAU = {});
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const starGeo = () => mem('star', T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .56 : 1; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelThickness: .14, bevelSize: .12, bevelSegments: 2 }).translate(0, 0, -.11); g.computeBoundingBox(); return g; });
  const star = K.star = (p, x, y, z, r, c = GOLD, o = {}) => p.raw(starGeo(), x, y, z, r, r, r, c, { flat: 1, ...o });          // ngôi sao mập, mặt quay về nam, (x, y, z) là tâm
  const moon = K.moon = (p, x, y, z, r, c = '#ffe88a') => { for (let i = -5; i <= 5; i++) { const a = PI + i * .24, k = 1 - Math.abs(i) / 6; p.ball(x + cos(a) * r * .72, y + sin(a) * r * .72, z, r * (.1 + .2 * k), c, { seg: 7, flat: 1 }); } };
  // em sao nhỏ: có mặt, má hồng, tay chân tí xíu. Gốc ở dưới chân, cao chừng 2
  K.babyStar = (p, sleepy) => {
    star(p, 0, 1.05, 0, 1, GOLD); for (const s of [-1, 1]) { if (sleepy) for (let i = -2; i <= 2; i++) p.ball(s * .28 + i * .045, 1.1 - (4 - i * i) * .012, .3, .032, INK, { seg: 5 }); else { p.ball(s * .27, 1.14, .27, .12, INK, { seg: 9 }); p.ball(s * .27 + .035, 1.19, .37, .04, WHITE, { seg: 5 }); } p.ball(s * .45, .92, .24, .1, '#ff9f8a', { seg: 7, sz: .4 }); }
    for (let i = -2; i <= 2; i++) p.ball(i * .05, .88 + i * i * .012, .3, .03, INK, { seg: 5 });
  };

  // ---------- Gấu Mật: áo ngủ xanh, mũ ngủ có ngôi sao. b.sleep(true|false), b.lie(0..1), b.to(), b.hop(), b.anim = 'idle' | 'walk' | 'cheer' | 'talk' | 'wave'
  K.bear = (m, x, z, o = {}) => {
    const T = window.THREE, s = o.s || 1.55, mk = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const v = C.villager({ kind: 'bear', color: FUR, top: NAVY, belly: CREAM, s, extraBody: p => { for (let i = 0; i < 7; i++) { const a = -1.9 + i * .63; star(p, sin(a) * .47, .72 + (i % 2) * .34, cos(a) * .47, .085, GOLD, { ry: a }); } p.cyl(0, .52, 0, .555, .1, WHITE, { seg: 14 }); p.ball(0, .62, -.5, .17, FUR, { seg: 7 }); } });
    // mí mắt nhắm: che mắt mở bằng mảng lông, vẽ hai vạch cong
    const lids = mk(p => { for (const k of [-1, 1]) { p.ball(k * .225, .62, .555, .125, FUR, { seg: 9, sz: .85 }); for (let i = -3; i <= 3; i++) p.ball(k * .225 + i * .034, .6 - (9 - i * i) * .0055, .66 - Math.abs(i) * .004, .024, INK, { seg: 5 }); } });
    const cap = mk(p => { p.cyl(0, .92, -.02, .56, .17, WHITE, { seg: 14, r2: .53 }); p.cone(0, 1.05, -.02, .52, .62, NAVY, { seg: 14, rz: -.12 }); p.ball(.2, 1.56, -.02, .2, NAVY, { seg: 9 }); p.ball(.42, 1.52, -.02, .17, NAVY, { seg: 8 }); p.ball(.6, 1.36, 0, .15, WHITE, { seg: 8 }); star(p, 0, 1.27, .33, .15, GOLD, { rx: -.55 }); });
    v.J.head.add(lids, cap);
    const g = new T.Group(), tilt = new T.Group(); tilt.add(v.g); g.add(tilt); C.scene.add(g); if (o.shadow !== false) C.shadow(g, 1.3);
    const zs = [0, 1, 2].map(i => { const z0 = mk(p => { const c = ['#7f8cff', '#9f7bea', '#5bb8f5'][i]; p.box(0, .62, 0, .72, .16, .14, c, { flat: 1 }); p.box(0, 0, 0, .72, .16, .14, c, { flat: 1 }); p.box(-.24, .08, 0, .17, .78, .14, c, { rz: -.66, flat: 1 }); }); C.scene.add(z0); return z0; });
    const b = { g, v, lids, cap, x, z, y: o.y || 0, yaw: o.yaw || 0, k: o.lie || 0, anim: 'idle', asleep: o.asleep !== false, zzz: true, s, gone: false };
    const tick = now => {
      g.position.set(b.x, .14 + b.y, b.z); g.rotation.y = b.yaw; tilt.rotation.x = -PI / 2 * b.k; tilt.position.y = b.k * .5 * s; lids.visible = b.asleep; v.pose(b.k > .5 && b.anim === 'idle' ? 'lie' : b.anim, now);
      if (b.anim === 'walk' && b.asleep) { v.J.armL.rotation.x = v.J.armR.rotation.x = -1.35; v.J.head.rotation.x = .16 + sin(now * 2) * .08; }          // mộng du: hai tay giơ ra trước
      if (b.k > .5) { v.J.body.scale.set(1 + sin(now * 1.8) * .05, 1, 1 + sin(now * 1.8) * .1); v.J.head.rotation.x = 0; }
      const hy = b.k > .5 ? 1.6 : 2.5 * s, hx = b.x + (b.k > .5 ? -sin(b.yaw) * 1.9 * s : 0), hz = b.z - (b.k > .5 ? cos(b.yaw) * 1.9 * s : 0);
      zs.forEach((q, i) => { const u = (now * .38 + i / 3) % 1; q.visible = b.asleep && b.zzz && g.visible; q.position.set(hx + .7 + u * 1.5 + sin(now * 2 + i) * .15, .3 + b.y + hy + u * 2.5, hz); q.scale.setScalar(.35 + u * .85 * (u > .85 ? (1 - u) / .15 : 1)); q.rotation.z = sin(now * 1.7 + i * 2) * .2; });
    };
    C.W.ticks.add(tick);
    b.sleep = on => { b.asleep = on; }; b.lie = (k, ms = 700) => { const a = b.k; return m.tween(ms, u => { b.k = a + (k - a) * u; }); };
    b.to = (nx, ny, nz, ms = 800, arc = 0) => { const a = b.x, c = b.y, d = b.z; return m.tween(ms, u => { b.x = a + (nx - a) * u; b.y = c + (ny - c) * u + sin(u * PI) * arc; b.z = d + (nz - d) * u; }); };
    b.hop = (n = 2) => { const y0 = b.y; return m.tween(n * 420, u => { b.y = y0 + Math.abs(sin(u * PI * n)) * 1.1; }); };
    b.remove = () => { if (b.gone) return; b.gone = true; C.W.ticks.delete(tick); C.unshadow(g); C.scene.remove(g); zs.forEach(q => C.scene.remove(q)); };
    m.clean(b.remove); tick(C.now); return b;
  };

  // ---------- giường có bánh xe, đầu giường về bắc (-z). Mặt nệm cao 1.05
  K.bed = p => {
    for (const s of [-1, 1]) for (const z of [-2.2, 2.2]) { p.cyl(s * 1.72 - .12, .4, z, .42, .26, INK, { rz: -PI / 2, seg: 14 }); p.cyl(s * 1.72 + (s > 0 ? .1 : -.2), .4, z, .22, .12, GOLD, { rz: -PI / 2, seg: 10 }); }
    p.soft(0, .42, 0, 3.4, .4, 5.4, '#ff9f6b', { b: .12 }); p.soft(0, .7, .05, 3.1, .5, 5.1, WHITE, { b: .2 });
    p.soft(0, .5, -2.75, 3.6, 2.2, .34, '#ff9f6b', { b: .16 }); p.soft(0, .5, 2.72, 3.6, 1.05, .3, '#ff9f6b', { b: .14 }); for (const s of [-1, 1]) { p.ball(s * 1.72, 2.75, -2.75, .28, GOLD, { seg: 9 }); p.ball(s * 1.72, 1.6, 2.72, .24, GOLD, { seg: 9 }); }
    star(p, 0, 2.2, -2.55, .34, GOLD); moon(p, .95, 1.95, -2.55, .34); star(p, -.95, 1.95, -2.55, .2, WHITE); star(p, 0, 1.03, 2.88, .26, GOLD); for (const s of [-1, 1]) star(p, s * .9, 1, 2.88, .17, WHITE);
  };
  K.pillow = p => { p.soft(0, .05, 0, 2.2, .62, 1.35, '#ffd3e2', { b: .3 }); p.soft(0, .2, 0, 2.34, .26, 1.5, '#ff9fc4', { b: .12 }); for (const [x, z] of [[-.6, 0], [.1, .3], [.6, -.2]]) p.ball(x, .66, z, .1, WHITE, { seg: 6, sy: .3 }); };
  K.blanket = p => { p.soft(0, 0, 0, 3.3, .85, 3.3, '#7fd0c4', { b: .38 }); p.soft(0, .05, -1.45, 3.4, .92, .6, WHITE, { b: .26 }); for (const [x, z] of [[-1, -.5], [0, .2], [1, -.5], [-1, .9], [1, .9]]) star(p, x, .84, z, .24, GOLD, { rx: -PI / 2 }); };

  // ---------- đồ vật buổi sáng: hình lớn dễ nhận, đáy ở y = 0, cao chừng 1.5 tới 2.2. Mỗi chặng tự thêm đồ của mình
  K.drum = p => { p.cyl(0, .1, 0, 1.05, 1.1, '#ff5d5d', { seg: 20 }); for (const y of [.05, 1.1]) p.cyl(0, y, 0, 1.13, .18, GOLD, { seg: 20 }); p.cyl(0, 1.27, 0, 1.02, .06, CREAM, { seg: 20, flat: 1 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.box(sin(a) * 1.07, .24, cos(a) * 1.07, .09, .9, .05, WHITE, { ry: a, rz: i % 2 ? .3 : -.3 }); } };          // trống không có dùi
  K.things = {
    clock: { t: EN('A clock.'), b: p => { for (const s of [-1, 1]) { p.cyl(s * .55, 0, 0, .11, .5, INK, { seg: 7, rz: -s * -.35 }); p.ball(s * .62, 2.12, 0, .4, GOLD, { seg: 11, sy: .72, rz: -s * .55 }); } p.cyl(0, 1.15, -.3, .98, .6, '#ff5d5d', { rx: PI / 2, seg: 22 }); p.cyl(0, 1.15, .26, .8, .08, CREAM, { rx: PI / 2, seg: 22, flat: 1 }); for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * .64, 1.15 + cos(i * PI / 6) * .64, .36, i % 3 ? .04 : .075, INK, { seg: 5 }); p.box(0, 1.15, .36, .1, .5, .05, INK, { rz: 0 }); p.box(0, 1.15, .36, .1, .36, .05, INK, { rz: -PI / 2 }); p.ball(0, 1.15, .4, .1, '#ff5d5d', { seg: 7 }); p.cyl(0, 2.1, 0, .09, .4, INK, { seg: 6 }); p.ball(0, 2.52, 0, .15, INK, { seg: 7 }); } },
    bell: { t: EN('A bell.'), b: p => { p.cyl(0, .3, 0, .82, .3, '#ffb800', { seg: 16, r2: .66 }); p.cyl(0, .58, 0, .66, .75, GOLD, { seg: 16, r2: .42 }); p.ball(0, 1.3, 0, .43, GOLD, { seg: 13 }); p.ring(0, 1.85, 0, .2, .07, '#c98a1f', { seg: 12 }); p.ball(0, .25, 0, .23, '#c9603f', { seg: 9 }); p.cyl(0, .86, 0, .62, .12, '#ff5d7a', { seg: 16, r2: .6 }); } },
    drum: { t: EN('A drum.'), b: p => { K.drum(p); for (const s of [-1, 1]) { p.cyl(s * .2, 1.42, .1, .06, 1.1, '#c98a4b', { rz: PI / 2 * s * .95, ry: .4, seg: 6 }); p.ball(s * .18, 1.42, .1, .15, '#ff9f43', { seg: 8 }); } } },
    pillow: { t: EN('A pillow.'), b: p => p.at(0, .2, 0, 0, K.pillow, .95) },
    shoe: { t: EN('A shoe.'), b: p => { p.soft(0, 0, .2, 1.05, .26, 2.3, WHITE, { b: .1 }); p.ball(0, .5, .72, .52, '#3fa9f5', { seg: 12, sy: .85, sz: 1.2 }); p.soft(0, .2, -.35, .98, 1, 1.15, '#3fa9f5', { b: .26 }); p.cyl(0, 1.1, -.35, .34, .12, INK, { seg: 14, flat: 1 }); for (let i = 0; i < 3; i++) p.box(0, .92 - i * .1, .24 + i * .26, .62, .08, .11, WHITE, { rx: .4 }); star(p, .51, .6, -.35, .2, GOLD, { ry: PI / 2 }); } },
    flower: { t: EN('A flower.'), b: p => { p.cyl(0, 0, 0, .09, 1.2, '#4aa84e', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .35, .45, 0, .32, '#5cc54a', { seg: 8, sy: .4, rz: s * .5 }); for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; p.ball(sin(a) * .52, 1.6 + cos(a) * .52, 0, .34, PINK, { seg: 9, sz: .5 }); } p.ball(0, 1.6, .1, .34, GOLD, { seg: 11, sz: .7 }); } },
    banana: { t: EN('A banana.'), b: p => { for (let i = 0; i < 9; i++) { const a = -1.15 + i * .29; p.ball(sin(a) * 1.05, 1.5 - cos(a) * 1.05, 0, .33 - Math.abs(i - 4) * .035, '#ffd93b', { seg: 9 }); } p.cyl(1.02, 1.3, 0, .1, .4, '#8a6a2b', { seg: 6, rz: -.4 }); p.ball(-.98, 1.12, 0, .13, '#6b4a35', { seg: 6 }); } },
  };
  // một món làm đáp án: K.opt('clock', true)
  K.opt = (k, ok) => ({ k, ok: !!ok, build: K.things[k].b });
  // lời tiếng Anh đọc khi bé chọn nhầm
  K.name = o => K.things[o.k].t;

  // ---------- đồ nghề kể chuyện
  K.pick = a => a[Math.floor(Math.random() * a.length)];
  K.tick = (m, f) => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
  K.goTo = async (m, x, z) => { if (C.auto && C.auto !== 'walk') { C.tp(x, z); await m.nap(20); } else await m.walk(x, z); };
  K.note = (f, d = .3, type = 'triangle', v = .25, to = 0) => { if (!G.MUTE) G.BK.note(f, d, type, v, to); };
  K.tidy = () => C.W.pads.forEach(s => { s.pad.g.visible = false; s.lab.hide = true; });          // giấu bệ đáp án khi diễn cảnh sau câu đúng (khung chỉ dọn sau khi `after` xong)
  K.sao = async (m, t) => { const i = m.d.icon; m.d.icon = '🌟'; try { await m.say(t, 'sao'); } finally { m.d.icon = i; } };          // em sao nói: hiện hình ngôi sao thay cho mặt gấu
  K.free = () => { while (C.player.frozen) C.freeze(false); };
  // bụi lấp lánh toé ra
  K.puff = (m, x, y, z, cols = [GOLD, WHITE, '#9fe3ff'], n = 9) => { const L = Array.from({ length: n }, (_, i) => m.prop(p => star(p, 0, 0, 0, .3, cols[i % cols.length]), x, y, z, { shadow: false })); return m.tween(850, u => L.forEach((r, i) => { const a = i / n * 2 * PI; r.g.position.set(x + cos(a) * u * 3, y + sin(u * PI) * 1.4 + (i % 3) * .5 * u, z + sin(a) * u * 1.6); r.g.scale.setScalar(Math.max(.01, 1 - u * .95)); r.g.rotation.z = u * 5; })).then(() => L.forEach(r => r.remove())); };
  // ánh sáng nhấp nháy của em sao (chỉ hé ra, chưa cho thấy mặt trước chặng 3)
  K.glow = (m, x, y, z, s = 1) => { const r = m.prop(p => { star(p, 0, 0, 0, .55 * s, '#fff2a8'); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; p.box(cos(a) * .95 * s, sin(a) * .95 * s, 0, .1 * s, .42 * s, .08, GOLD, { rz: a - PI / 2, flat: 1 }); } }, x, y, z, { shadow: false }); const off = K.tick(m, now => { r.g.rotation.z = now * .9; r.g.scale.setScalar(1 + sin(now * 5) * .18); }); const rm = r.remove; r.remove = () => { off(); rm(); }; return r; };
  // vật o ({ x, z, yaw }) tự chạy trước dẫn đường tới dest, đợi khi bé tụt lại. Dùng cùng m.go. L.end(): về hẳn đích.
  K.lead = (m, o, dest, { v = 7, road = false, far = 11, each } = {}) => {
    const P = C.player; let last = C.now, way = C.path(o.x, o.z, dest.x, dest.z, road).slice(1); const L = { on: true };
    const off = K.tick(m, now => {
      const dt = Math.min(.1, now - last); last = now; if (!L.on) return; const a = way[0], mine = hyp(P.x - dest.x, P.z - dest.z), its = hyp(o.x - dest.x, o.z - dest.z), go = !!a && its > .3 && mine - its < far;
      if (go) { const dx = a.x - o.x, dz = a.z - o.z, d = hyp(dx, dz) || 1, sp = Math.min(d, (mine - its < 5 ? Math.max(v, P.v * 1.35) : v) * dt); o.x += dx / d * sp; o.z += dz / d * sp; const w = Math.atan2(dx, dz); let e = (w - o.yaw + PI * 5) % (2 * PI) - PI; o.yaw += e * Math.min(1, dt * 6); if (d < .5) way.shift(); }
      if (each) each(now, go);
    });
    L.end = async (yaw = 0) => { L.on = false; const x = o.x, z = o.z, w = o.yaw, e = (yaw - w + PI * 5) % (2 * PI) - PI; await m.tween(Math.min(1400, 300 + hyp(dest.x - x, dest.z - z) * 90), u => { o.x = x + (dest.x - x) * u; o.z = z + (dest.z - z) * u; o.yaw = w + e * u; if (each) each(C.now, u < 1); }); off(); }; return L;
  };
  // vật để lại trong phố sau khi xong chặng (mỗi khoá một lần)
  const kept = {}; K.leave = (key, x, z, build, ry = 0, y = 0) => { if (kept[key]) C.scene.remove(kept[key]); const p = new C.Paint(); build(p); const g = p.mesh(); g.position.set(x, .14 + y, z); g.rotation.y = ry; C.scene.add(g); return (kept[key] = g); };

  // ================= CHẶNG 1 =================
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six'], bells = n => EN(n === 1 ? 'One bell.' : NUM[n][0].toUpperCase() + NUM[n].slice(1) + ' bells.');
  const E = { clock: EN('Find the clock!'), bell: EN('Find three bells!'), pillow: EN('Find the pillows!'), drum: EN('Find the drum!'), wake: EN('Wake up, Bear!'), hi: EN('Good morning!') };
  const T = {
    see: 'Khò khò khò! Gấu Mật ngáy to quá!', ring: 'Reng reng reng! Đồng hồ kêu rồi!', hide: 'Ơ, Gấu trùm chăn kín mít!',
    bells: 'Mình rung chuông cho bạn nghe nhé.', bellOk: 'Đủ ba cái chuông rồi. Leng keng!', flop: 'Bịch! Gấu lại nằm xuống ngủ tiếp.', roll: 'Ối, giường có bánh xe! Giường chạy mất rồi!', chase: 'Mình chạy theo giường nào!',
    bump: 'Kít! Giường dừng lại rồi. Gối bay khắp nơi!', pilOk: 'Con nhặt đủ gối rồi. Gấu vẫn ngủ kìa!', loud: 'Mình cần thứ gì kêu thật to!', boom: 'Tùng! Tùng! Tùng!', up: 'Gấu Mật bật dậy rồi!', yawn: 'Oáp! Chào Bean. Tớ buồn ngủ quá!',
    why: 'Đêm qua tớ thức khuya lắm.', peek: 'Ơ, trong gối có gì sáng sáng kìa!', hush: 'Suỵt! Đó là bí mật của tớ.', cap: 'Tặng Bean mũ ngủ giống tớ nhé!',
  };
  const cap2 = p => { p.cyl(0, 0, 0, .74, .24, WHITE, { seg: 16, r2: .7 }); p.cone(0, .2, 0, .68, .8, NAVY, { seg: 16, rz: -.12 }); p.ball(.28, .9, 0, .25, NAVY, { seg: 9 }); p.ball(.58, .84, 0, .21, NAVY, { seg: 8 }); p.ball(.8, .62, 0, .2, WHITE, { seg: 8 }); star(p, 0, .52, .46, .22, GOLD, { rx: -.5 }); };

  C.mission({ id: 'gaungu1', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Gấu ngủ nướng', icon: '🐻', giver: 'nhome', levels: 1, total: 4,
    story: h => [`${h} ơi, trời sáng rồi mà Gấu Mật chưa dậy!`, 'Con làm người đánh thức giúp bà nhé?'], end: 'Con đánh thức giỏi quá! Cám ơn con nhé.',
    steps: async m => {
      const P = C.player, H = C.blocks.home, Q = C.blocks.plaza, pal = a => { C.pal.spot = a; };
      // giường, gấu, chăn, gối đi chung một khối
      const bed = { x: H.x, z: H.z + .4, yaw: 0, y: 0, jolt: 0 }, base = m.prop(K.bed, bed.x, 0, bed.z, { sr: 3 }), pil = m.prop(K.pillow, bed.x, 1.1, bed.z - 1.9, { shadow: false }), blan = m.prop(K.blanket, bed.x, 1.2, bed.z + 1, { shadow: false }), bear = K.bear(m, bed.x, bed.z, { lie: .8, shadow: false, s: 1.6 });
      const on = { bear: true, pil: true, blan: true, cover: 0 };
      const put = (g, dx, y, dz, ry = 0) => { const c = cos(bed.yaw), s = sin(bed.yaw); g.position.set(bed.x + dx * c + dz * s, .14 + bed.y + y, bed.z - dx * s + dz * c); g.rotation.y = bed.yaw + ry; };
      K.tick(m, now => {
        const j = bed.jolt * Math.abs(sin(now * 17)) * .16; put(base.g, 0, j, 0); base.g.rotation.z = bed.jolt * sin(now * 13) * .03; if (on.pil) put(pil.g, 0, 1.15 + j, -1.9);
        if (on.blan) { put(blan.g, 0, 1.2 + j + sin(now * 1.8) * .06, 1.05 - on.cover * 1.75); blan.g.scale.set(1, 1.75 + sin(now * 1.8) * .12 + on.cover * .75, 1 + on.cover * .25); }
        if (on.bear) { const c = cos(bed.yaw), s = sin(bed.yaw), dz = 2.05; bear.x = bed.x + dz * s; bear.z = bed.z + dz * c; bear.y = .55 + bed.y + j; bear.yaw = bed.yaw; }
      });
      const look = (b, o = {}) => ({ x: b.x, z: b.z + 5.2, y: 1.9, yaw: 0, dist: 21, pitch: .56, ...o }), near = b => ({ x: b.x, z: b.z + 1.8, y: 1.9, yaw: 0, dist: 13, pitch: .55 });

      // 1. đồng hồ báo thức
      C.freeze(true); m.shot(near(H)); pal({ x: H.x + 4.6, z: H.z + 4.4 }); await K.goTo(m, H.x - 3.4, H.z + 4.6); P.yaw = 2.6; await m.say(T.see); K.free();
      await m.choose({ key: 'clock', label: 'Find the clock', shot: look(H), options: [K.opt('clock', true), K.opt(K.pick(['banana', 'flower', 'shoe']))], ask: E.clock, explain: K.name, after: async () => {
        await m.say(K.things.clock.t); K.tidy(); m.shot(near(H)); const c = m.prop(K.things.clock.b, P.x, 2.4, P.z, { shadow: false, s: 1.05 }); await c.move(H.x + 2.9, 0, H.z + 1.8, 800, 3);
        const off = K.tick(m, now => { c.g.rotation.z = sin(now * 42) * .13; c.g.position.y = .14 + Math.abs(sin(now * 16)) * .5; }); for (let i = 0; i < 6; i++) setTimeout(() => K.note(i % 2 ? 1320 : 1180, .16, 'square', .12), i * 170); bed.jolt = 1; await m.say(T.ring); off(); bed.jolt = 0; c.g.rotation.z = 0; c.g.position.y = .14;
        G.sfx('pop'); await m.tween(700, u => { on.cover = u; }); await m.say(T.hide); bed.clock = c;
      } });

      // 2. ba cái chuông
      const rack = [];
      await m.count({ key: 'bells-3', label: 'Find three bells', n: 3, spread: 5, item: { icon: '🔔', build: K.things.bell.b }, ask: a => m.say(a ? E.bell : [T.bells, E.bell]), tick: n => K.note([523, 659, 784, 988, 1175][n - 1] || 1175, .5, 'sine', .3), explain: g => bells(g), after: async () => {
        await m.say(bells(3)); K.tidy(); C.freeze(true); m.shot(near(H)); pal({ x: H.x + 4.8, z: H.z + 4.4 }); await K.goTo(m, H.x - 3.6, H.z + 4.6); P.yaw = 2.6;
        const frame = m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 3, 0, 0, .14, 5, '#c98a4b', { seg: 8 }); p.cyl(-3.2, 4.9, 0, .13, 6.4, '#c98a4b', { rz: -PI / 2, seg: 8 }); for (const s of [-1, 1]) p.ball(s * 3.2, 4.9, 0, .28, GOLD, { seg: 9 }); }, H.x, 0, H.z - 1.4, { shadow: false }); rack.push(frame);
        for (let i = 0; i < 3; i++) { const b = m.prop(p => p.at(0, -1.95, 0, 0, K.things.bell.b), P.x, 3, P.z, { shadow: false, s: .8 }); rack.push(b); await b.move(H.x - 1.9 + i * 1.9, 4.75, H.z - 1.4, 380, 1.5); G.sfx('pop'); }
        const t0 = C.now, off = K.tick(m, now => rack.slice(1).forEach((b, i) => { b.g.rotation.z = sin((now - t0) * 7 + i * 1.3) * .5; })); [784, 988, 1175, 784, 988, 1175].forEach((f, i) => setTimeout(() => K.note(f, .5, 'sine', .28), i * 230)); await m.say(T.bellOk);
        await Promise.all([m.tween(500, u => { on.cover = 1 - u; }), bear.lie(.12, 700)]); G.sfx('star'); await m.say(E.wake); await m.nap(300); G.sfx('pop'); await bear.lie(.8, 380); bed.jolt = 1; await m.say(T.flop); off();
      } });

      // 3. giường chạy tuột ra quảng trường
      C.freeze(true); const dest = { x: Q.x, z: Q.z + .4 }; rack.forEach(r => r.remove()); if (bed.clock) bed.clock.remove(); m.shot({ x: H.x - 3, z: H.z + 3, y: 2, yaw: 0, dist: 19, pitch: .5 }); const L = K.lead(m, bed, dest, { v: 8, road: true }); G.sfx('star'); await m.say(T.roll); m.shot(null); pal(null); K.free();
      await m.go({ x: Q.x, z: Q.z + 8 }, { say: T.chase, icon: '🛏️' });
      C.freeze(true); m.shot(near(Q)); await L.end(0); bed.jolt = 0; G.sfx('pop'); on.pil = false;
      const fly = [pil, ...[0, 1].map(() => m.prop(K.pillow, Q.x, 1.4, Q.z - 1, { shadow: false }))]; const spots = [[-7, 5], [-2.4, 7.2], [6.6, 5.4], [2.6, 8.6]].map(([x, z]) => ({ x: Q.x + x, z: Q.z + z }));
      pil.x = pil.g.position.x; pil.z = pil.g.position.z; pil.y0 = pil.g.position.y; m.shot(look(Q)); fly.forEach((r, i) => { K.tick(m, now => { if (r.fly) r.g.rotation.z = now * 9; }); r.fly = true; }); await Promise.all([m.say(T.bump), ...fly.map((r, i) => r.move(spots[i].x, .1, spots[i].z, 1000, 4))]); fly.forEach(r => r.remove());
      const heap = []; await m.collect({ key: 'pillows', label: 'Find the pillows', at: 'plaza', spots, items: [0, 1, 2].map(() => K.opt('pillow', true)).concat(K.opt(K.pick(['banana', 'shoe', 'flower']))), ask: E.pillow, explain: K.name, found: async () => { const i = heap.length, r = m.prop(K.pillow, P.x, 2.4, P.z, { shadow: false, s: .92 }); heap.push(r); G.sfx('pop'); await Promise.all([r.move(Q.x + [0, 2.9, 2.9][i], [1.15, 0, .68][i], Q.z + [-1.5, .4, .4][i], 700, 3), m.say(K.things.pillow.t)]); }, after: T.pilOk });

      // 4. trống thật to: tùng!
      await m.choose({ key: 'drum', label: 'Find the drum', at: 'plaza', shot: look(Q), options: [K.opt('drum', true), K.opt(K.pick(['flower', 'banana', 'shoe']))], ask: a => m.say(a ? E.drum : [T.loud, E.drum]), explain: K.name, after: async () => {
        await m.say(K.things.drum.t); K.tidy(); C.freeze(true); m.shot(near(Q)); const d = m.prop(K.drum, P.x, 2.4, P.z, { s: 1.15 }), sticks = [-1, 1].map(() => m.prop(p => { p.cyl(0, -.1, 0, .09, 1.7, '#c98a4b', { seg: 7 }); p.ball(0, -.1, 0, .2, '#ff9f43', { seg: 9 }); }, 0, -9, 0, { shadow: false })); await d.move(Q.x - 3.4, 0, Q.z + 2.6, 700, 3); await K.goTo(m, Q.x - 3.5, Q.z + 5); P.yaw = PI;
        const t0 = C.now, off = K.tick(m, now => { const u = Math.abs(sin((now - t0) * 5)); d.g.scale.set(1.15 + .2 * (1 - u), 1.15 * (.78 + .22 * u), 1.15 + .2 * (1 - u)); bed.y = u * .5; sticks.forEach((q, i) => { const v = Math.abs(sin((now - t0) * 5 + i * PI / 2)); q.g.position.set(d.x + (i ? .5 : -.5), 1.75 + v * 1.1, d.z + .35); q.g.rotation.set(.5 + v * .5, 0, i ? -.45 : .45); }); if (sin((now - t0) * 5) > .95) C.jump(); }); for (let i = 0; i < 4; i++) setTimeout(() => { K.note(95, .35, 'sine', .7, 45); }, i * 480); await m.say(T.boom); off(); sticks.forEach(q => q.remove()); bed.y = 0; d.g.scale.setScalar(1.15);
      } });
      C.freeze(true); const face = { x: Q.x, z: Q.z + 4.4, y: 2.4, yaw: 0, dist: 14, pitch: .42 }; m.shot(face); on.bear = false; bear.sleep(false); G.sfx('win'); await Promise.all([bear.to(Q.x + .4, 0, Q.z + 5, 1000, 4), bear.lie(0, 700)]); bear.yaw = 0; C.shadow(bear.g, 1.3); m.clean(() => C.unshadow(bear.g)); pal({ x: Q.x + 4, z: Q.z + 5.4 }); await K.goTo(m, Q.x - 2.6, Q.z + 6); P.yaw = PI / 2; bear.yaw = -.55; await m.say(T.up); bear.anim = 'wave'; await m.say(E.hi, 'gau'); bear.anim = 'talk'; await m.say([T.yawn, T.why], 'gau'); bear.anim = 'idle';
      // ánh sáng lạ trong gối
      pal({ x: Q.x - 5.6, z: Q.z + 4.6 }); bear.yaw = 1.2; await bear.to(Q.x + 5.6, 0, Q.z + 3.6, 700, .8); bear.yaw = -PI / 2; const gl = K.glow(m, Q.x, 3.05, Q.z - 1.3, 1.5); m.shot({ x: Q.x + .8, z: Q.z + .6, y: 2.3, yaw: 0, dist: 12.5, pitch: .5 }); [1568, 1976, 2349].forEach((f, i) => setTimeout(() => K.note(f, .4, 'sine', .15), i * 160)); await m.say(T.peek); await bear.to(Q.x + .2, 0, Q.z + 3.7, 700, 1); bear.yaw = 0; gl.remove(); G.sfx('pop'); await m.say(T.hush, 'gau');
      await bear.to(Q.x + .4, 0, Q.z + 5, 600); bear.yaw = -PI / 4; pal({ x: Q.x + 4, z: Q.z + 5.4 }); m.shot(face); m.carry({ build: p => p.at(0, -.42, 0, 0, cap2, 1.05) }); G.sfx('star'); await Promise.all([K.puff(m, P.x, 3, P.z), m.say(T.cap, 'gau')]); bear.anim = 'cheer'; await m.play('cheer', 1200);
      // giường, gối và chiếc mũ ngủ của Bean ở lại bên mép quảng trường
      K.leave('giuong', Q.x + 14, Q.z + 8.4, p => { p.at(0, 0, 0, 0, K.bed, .62); p.at(0, .7, -1.1, 0, K.pillow, .62); p.at(0, .74, .62, 0, K.blanket, .62); p.at(-1.07, 1.72, -1.7, 0, cap2, .62); });
    },
    lines: () => [...Object.values(T).flat(), ...Object.values(E), ...[1, 2, 3, 4, 5].map(bells), ...['clock', 'banana', 'flower', 'shoe', 'pillow', 'drum'].map(k => K.things[k].t)] });
})();

