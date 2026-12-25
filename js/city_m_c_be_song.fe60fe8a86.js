// Nhiệm vụ Bean: Thạch biết hát. Năm miếng thạch cầu vồng khổng lồ, trên mỗi miếng một bạn thú ngủ khò. Bé chạy tới miếng đang sáng, vỗ một cái: tưng! thạch kêu một nốt, bạn thú bật dậy.
// Miếng thứ sáu bị bạn vịt đội đi mất: lái xe qua các vòng biết hát, mở nhạc gọi vịt, vỗ thạch cho vịt ợ một cái bay vèo lên trời. Kết: cả phố (nhà cửa cũng nhún) nhảy theo bài bé đàn.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, exp = Math.exp, INK = '#2b2140', CREAM = '#fff6e2', GOLD = '#ffcb2e', WOOD = '#8a5a34', pick = a => a[Math.floor(Math.random() * a.length)];
  Object.assign(G.learn.SKILLS, { 'kn.be_amnhac': 'Nghe nhạc, giữ nhịp' });
  const both = f => { for (const s of [-1, 1]) f(s); };

  // ---------- nốt và bài: y như trò cũ. Bài: [câu đọc, tên, bậc âm (1 = đô … 6 = la), trường độ (phách), ms mỗi phách, số nốt bé chơi]
  const HZ = [523.25, 587.33, 659.25, 698.46, 783.99, 880], COL = ['#ff4f55', '#ff8f26', '#ffd21f', '#4ec546', '#3d9df5', '#a06bf0'], WHO = ['rabbit', 'frog', 'pig', 'cat', 'lion', 'duck'];
  const SONG = {
    twinkle: ['Twinkle, twinkle!', 'Twinkle Twinkle', '11556654433221', [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2], 520, 7],
    row: ['Row, row, row your boat!', 'Row Your Boat', '1112332345', [1, 1, 2 / 3, 1 / 3, 1, 2 / 3, 1 / 3, 2 / 3, 1 / 3, 2], 740, 5],
    mary: ['Mary had a little lamb!', 'Mary Had a Little Lamb', '3212333222355', [1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2], 480, 7],
    farm: ['Old MacDonald!', 'Old MacDonald', '444122166554', [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 3], 460, 7],
    jacques: ['Frère Jacques!', 'Frère Jacques', '12311231345345', [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2], 480, 8],
    london: ['London Bridge!', 'London Bridge', '5654345234345', [1.5, .5, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2], 480, 7],
  };
  const FIRST = ['row', 'mary', 'jacques'], SECOND = ['twinkle', 'farm', 'london'];      // ba bài đầu chỉ cần năm nốt, ba bài sau cần cả nốt la của bạn vịt

  // ---------- thạch: múi tròn như bánh đổ khuôn, càng trầm càng to. Cao H(i)
  const R = i => 1.2 - i * .055, H = i => 1.62 - i * .1;
  const jelly = (p, i) => {
    const r = R(i), h = H(i), c = COL[i]; p.cyl(0, .06, 0, r * .84, h - .2, c, { r2: r * .66, seg: 9, open: 1 }); p.ball(0, h - .2, 0, r * .68, c, { seg: 9, sy: .3 });
    for (let k = 0; k < 9; k++) { const a = k * 2 * PI / 9; p.cyl(sin(a) * r * .74, .02, cos(a) * r * .74, r * .3, h - .26, c, { r2: r * .22, seg: 6, open: 1, rx: -cos(a) * .12, rz: sin(a) * .12 }); }
  };
  const shine = (p, i) => { const r = R(i), h = H(i); p.ball(-r * .42, h * .62, r * .93, .1, '#ffffff', { seg: 5, sy: 2.4, sz: .4 }); p.ball(-r * .36, h * .3, r * 1.02, .08, '#ffffff', { seg: 5, sz: .4 }); };
  const plate = p => { p.cyl(0, 0, 0, 1.12, .1, '#ffffff', { seg: 12, r2: 1.42, flat: 1 }); };

  // ---------- sáu bạn thú ngồi trên thạch, mặt quay về nam, cao khoảng 1,6
  const FUR = { rabbit: '#fbf1ec', frog: '#6fd64a', pig: '#ffa9bf', cat: '#ffab4f', lion: '#ffc447', duck: '#ffe03a' };
  const pet = (p, k) => {
    const f = FUR[k], b = { rabbit: '#ffd3de', frog: '#e5fbc4', pig: '#ffd0dc', cat: '#fff0d8', lion: '#fff0c4', duck: '#fff6bd' }[k];
    p.ball(0, .42, 0, .5, f, { seg: 8, sy: .92 }); p.ball(0, .4, .2, .36, b, { seg: 7 }); both(s => { p.ball(s * .28, .1, .38, .17, k === 'duck' ? '#ff8d2a' : f, { seg: 5, sy: .6, sz: 1.3 }); p.ball(s * .5, .52, .12, .15, f, { seg: 5, sy: 1.6, rz: s * .5 }); });
    if (k === 'lion') p.ball(0, 1.14, -.14, .8, '#d9702a', { seg: 10, sz: .6 });
    p.ball(0, 1.14, .02, .56, f, { seg: 9, sy: .92 }); both(s => p.ball(s * .38, .98, .42, .1, '#ff8fa8', { seg: 5, sz: .5 }));
    if (k === 'rabbit') both(s => { p.ball(s * .22, 1.98, -.02, .15, f, { seg: 6, sy: 2.9, rz: -s * .15 }); p.ball(s * .22, 1.98, .08, .08, '#ff9fb8', { seg: 5, sy: 3.4, rz: -s * .15 }); });
    if (k === 'frog') both(s => p.ball(s * .3, 1.62, .1, .24, f, { seg: 7 }));
    if (k === 'cat' || k === 'pig') both(s => p.cone(s * .34, 1.44, 0, .22, k === 'cat' ? .48 : .32, k === 'cat' ? f : '#ff8fab', { seg: 5, rz: -s * .3 }));
    if (k === 'lion') both(s => p.ball(s * .44, 1.6, .02, .17, f, { seg: 7, sz: .6 }));
    if (k === 'duck') { p.ball(0, 1, .62, .25, '#ff8d2a', { seg: 7, sy: .42, sz: 1.15 }); for (let i = -1; i < 2; i++) p.ball(i * .1, 1.72 - abs(i) * .05, -.02, .07, f, { seg: 5, sy: 2.4, rz: -i * .4 }); }
    else if (k === 'pig') { p.ball(0, 1.02, .54, .2, '#ff7f9f', { seg: 7, sy: .78, sz: .5 }); both(s => p.ball(s * .07, 1.02, .65, .035, '#b3405f', { seg: 5 })); }
    else if (k !== 'frog') { both(s => p.ball(s * .1, .98, .5, .13, '#ffffff', { seg: 5, sz: .7 })); p.ball(0, 1.08, .6, .07, k === 'rabbit' ? '#ff6f93' : INK, { seg: 6 }); }
  };
  const eyeY = k => (k === 'frog' ? 1.64 : 1.24), eyeX = k => (k === 'frog' ? .3 : .22), eyeZ = k => (k === 'frog' ? .32 : .51);
  const awake = (p, k) => { const y = eyeY(k), x = eyeX(k), z = eyeZ(k); both(s => { if (k === 'frog') p.ball(s * x, y, z - .08, .16, '#ffffff', { seg: 6 }); p.ball(s * x, y, z + .02, .1, INK, { seg: 6 }); p.box(s * x + .035, y + .03, z + .1, .05, .05, .02, '#ffffff', { flat: 1 }); }); if (k !== 'duck') p.ball(0, .82, .5, .11, '#a8354a', { seg: 5, sy: .8, sz: .5 }); };
  const asleep = (p, k) => { const y = eyeY(k), x = eyeX(k), z = eyeZ(k) + .05; both(s => { for (let i = -1; i < 2; i++) p.box(s * x + i * .08, y - .05 + abs(i) * .04, z - (k === 'frog' ? 0 : abs(s * x + i * .08) * .12), .09, .04, .05, INK, { rz: i * .55 }); }); };
  const zed = p => { for (const y of [0, .5]) p.box(0, y, 0, .5, .11, .1, '#ffffff', { flat: 1 }); p.box(0, .02, 0, .11, .6, .1, '#ffffff', { rz: -.72, flat: 1 }); };
  const tone = (p, c) => { p.ball(0, 0, 0, .3, c, { seg: 7, sy: .76, rz: .35 }); p.box(.24, .04, 0, .1, 1.05, .1, c); p.box(.4, .86, 0, .36, .2, .1, c, { rz: -.6 }); };

  // ---------- đồ có tiếng nhạc và đồ không có, cao khoảng 2, vẽ quanh gốc
  const TOY = {
    twinkle: [EN('A rainbow xylophone!'), p => { both(s => p.box(0, .62, s * .5, 3, .16, .16, WOOD, { rx: .5, ry: s * .1 })); both(s => p.box(s * 1.25, 0, 0, .18, .75, 1.3, WOOD)); COL.forEach((c, i) => p.soft(-1.2 + i * .48, .8, 0, .42, .2, 2.1 - i * .2, c, { rx: .5, b: .07 })); p.cyl(.2, 1.1, .9, .06, 1.3, CREAM, { seg: 6, rz: -.7 }); p.ball(1, 2.05, .9, .22, '#ff5a5a', { seg: 8 }); }],
    row: [EN('A drum!'), p => { p.cyl(0, .12, 0, 1.1, 1.2, '#f0384f', { seg: 18 }); for (const y of [0, 1.22]) p.cyl(0, y, 0, 1.2, .2, GOLD, { seg: 18 }); p.cyl(0, 1.4, 0, 1.06, .05, CREAM, { seg: 18, flat: 1 }); for (let i = 0; i < 10; i++) { const a = (i + .5) * PI / 5; p.at(sin(a) * 1.12, .2, cos(a) * 1.12, a, q => q.box(0, 0, 0, .09, 1, .05, CREAM, { rz: i % 2 ? .5 : -.5, flat: 1 })); } both(s => { p.cyl(s * .15, 1.52, .1, .06, 1.15, '#c98a4b', { seg: 6, rz: -s * 1.15, rx: .2 }); p.ball(s * 1.22, 2.01, .22, .17, '#ffffff', { seg: 7 }); }); }],
    mary: [EN('A bell!'), p => { p.ball(0, .28, 0, .27, '#b9762a', { seg: 8 }); p.cyl(0, .34, 0, 1.1, .24, '#f2ae1c', { seg: 18, r2: .92 }); p.cyl(0, .56, 0, .88, .85, GOLD, { seg: 18, r2: .58 }); p.ball(0, 1.38, 0, .59, GOLD, { seg: 13, sy: .75 }); p.ring(0, 1.98, 0, .21, .07, '#f2ae1c', { seg: 12 }); both(s => p.cone(s * .34, 1.72, .44, .27, .5, '#f0384f', { seg: 8, rz: s * PI / 2 })); p.ball(0, 1.72, .52, .17, '#ff7f93', { seg: 7 }); }],
    farm: [EN('A guitar!'), p => p.at(0, 0, 0, 0, q => { q.ball(0, .72, 0, .8, '#ff9f43', { seg: 14, sy: .88, sz: .34 }); q.ball(0, 1.5, 0, .58, '#ff9f43', { seg: 13, sy: .85, sz: .44 }); q.cyl(0, 1.12, .24, .28, .06, '#5b3a22', { seg: 14, rx: PI / 2 }); q.box(0, 1.5, .24, .24, 1.7, .14, WOOD); q.soft(0, 3.1, .2, .5, .55, .2, '#5b3a22', { b: .07 }); both(s => { for (const y of [3.22, 3.46]) q.ball(s * .33, y, .2, .09, GOLD, { seg: 6 }); q.box(s * .06, .6, .34, .03, 2.6, .03, '#ffffff', { flat: 1 }); }); q.box(0, .5, .28, .6, .13, .14, '#5b3a22'); }, .82)],
    jacques: [EN('A little piano!'), p => { p.soft(0, .35, -.3, 2.5, 1.75, .8, '#ff6f9f', { b: .12 }); p.soft(0, .75, .45, 2.5, .28, 1.1, '#ff6f9f', { b: .08 }); both(s => p.box(s * 1.05, 0, .8, .2, .8, .2, '#d94a7d')); for (let i = 0; i < 8; i++) p.box(-1.02 + i * .292, 1.03, .5, .26, .08, .85, '#ffffff', { flat: 1 }); for (const i of [0, 1, 3, 4, 5]) p.box(-.875 + i * .292, 1.1, .3, .15, .1, .45, INK); p.box(0, 1.45, .12, 1.1, .5, .05, CREAM, { rx: -.15 }); tone2(p); }],
    london: [EN('Two maracas!'), p => both(s => { p.cyl(s * .85, .1, 0, .12, 1.3, WOOD, { seg: 8, rz: s * .42 }); p.ball(s * .32, 1.75, s * .1, .62, s > 0 ? '#3d9df5' : '#ff5a5a', { seg: 13, sy: 1.12 }); p.ball(s * .32, 1.75, s * .1, .64, '#ffd23f', { seg: 13, sy: .28 }); for (let i = 0; i < 4; i++) p.ball(s * .32 + (i - 1.5) * .22, 2.08, s * .1 + .48 - abs(i - 1.5) * .1, .06, '#ffffff', { seg: 5 }); })],
  };
  function tone2(p) { p.at(-.2, 1.6, .2, 0, q => tone(q, '#8a6be0'), .3); p.at(.22, 1.6, .2, 0, q => tone(q, '#ff8f26'), .3); }
  const NOT = {
    twinkle: [EN('An apple!'), p => { both(s => p.ball(s * .3, .95, 0, .8, '#f0384f', { seg: 13, sy: 1.1 })); p.ball(-.6, 1.4, .62, .14, '#ffb3bd', { seg: 6, sy: 1.6, sz: .5 }); p.cyl(0, 1.6, 0, .08, .55, '#6b4a35', { seg: 6, rz: -.2 }); p.ball(.42, 2.02, 0, .32, '#5bbf50', { seg: 8, sy: .35, rz: .4 }); }],
    row: [EN('A bed!'), p => { p.box(0, 0, -.95, 2.3, 1.9, .2, WOOD); p.box(0, 0, 1, 2.3, .8, .18, WOOD); p.soft(0, .35, 0, 2.2, .45, 1.9, '#ffffff', { b: .12 }); p.soft(0, .5, .28, 2.3, .42, 1.4, '#5fc9f3', { b: .14 }); p.soft(0, .78, -.62, 1.4, .32, .5, '#ffe27a', { b: .14 }); }],
    mary: [EN('The soap!'), p => { p.soft(0, .05, 0, 2.6, .3, 1.7, '#8fe0d6', { b: .12 }); p.soft(0, .3, 0, 2, .8, 1.15, '#ff9fc4', { b: .3 }); p.soft(0, .98, 0, 1.3, .18, .6, '#ffc3da', { b: .08 }); for (const [x, y, z, r] of [[-.7, 1.35, .1, .34], [-.25, 1.6, .2, .24], [.6, 1.3, .2, .28], [.95, .8, .55, .24], [-1, .7, .6, .28], [.25, 1.95, 0, .16]]) p.ball(x, y, z, r, '#e8fbff', { seg: 9 }); }],
    farm: [EN('An umbrella!'), p => { const c = ['#3fc1b4', '#ffe27a']; for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.at(0, 0, 0, a, q => q.ball(0, 1.62, .62, .62, c[i % 2], { seg: 7, sy: .5, sz: 1.15, rx: .42 })); } p.ball(0, 2.12, 0, .16, '#ff5a5a', { seg: 7 }); p.cyl(0, .22, 0, .08, 1.8, WOOD, { seg: 7 }); for (let i = 0; i < 5; i++) p.ball(.24 - cos(i * PI / 4) * .24, .24 - sin(i * PI / 4) * .2, 0, .1, WOOD, { seg: 6 }); }],
    jacques: [EN('The bread!'), p => { p.soft(0, .05, 0, 2.6, 1.05, 1.2, '#d98a3d', { b: .32 }); for (let i = -1; i < 2; i++) { p.ball(i * .75, 1.05, 0, .58, '#e8a354', { seg: 10, sy: .55, sz: 1.05 }); p.box(i * .75, 1.3, .05, .12, .08, .8, '#fff0c9', { ry: .5 }); } }],
    london: [EN('A ball.'), p => { const g = new p.T.SphereGeometry(1, 2, 8, 0, PI / 3); ['#f0384f', '#ffffff', '#ffd23f', '#ffffff', '#3d9df5', '#ffffff'].forEach((c, i) => p.at(0, 1, 0, i * PI / 3 + .3, q => q.raw(g, 0, 0, 0, 1, 1, 1, c))); for (const y of [.02, 1.92]) p.cyl(0, y, 0, .22, .08, '#f0384f', { seg: 10 }); }],
  };

  const T = {
    listen: EN('Listen!'), turn: EN('Your turn!'), here: 'Con chạm vào đây nào.', gone: 'Ơ kìa! Thạch tím và bạn vịt đâu rồi?', car: 'Con lái qua các vòng, con đường sẽ hát đó!',
    duck: 'Bạn vịt ăn no thạch, ngủ say rồi!', music: EN('Which one makes music?'), pat: 'Con vỗ vào thạch đi!', burp: 'Ợ! Bạn vịt ợ một cái, bay vèo lên trời!', home: 'Con lên xe chở bạn vịt về nhé.',
    dance: EN("Let's dance!"), own: EN('Play your own song!'), gift: 'Tặng con thạch cầu vồng biết hát!',
  };

  C.mission({ id: 'c_be_song', thay: 'be_song', kid: 'bean', area: 'kn', skill: 'kn.be_amnhac', title: 'Thạch biết hát', icon: '🍮', giver: 'nmusic', levels: 1, total: 3,
    story: h => [`${h} ơi, cô có dàn thạch biết hát đó!`, 'Các bạn ngủ khò rồi. Con vỗ thạch gọi dậy nhé?'], end: 'Cả phố nhảy theo bài của con đó. Cám ơn con!',
    steps: async m => {
      const TH = window.THREE, W = C.W, P = C.player, M = C.blocks.music, I = C.blocks.icecream, at = (x, z, b = M) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const JZ = 2.2, PZ = 4.75, X = i => (i - 2.5) * 2.6;                                 // hàng thạch, hàng ô đứng
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) { C.tp(q.x, q.z); await m.nap(20); } else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const B = G.BK || {}, note = (...a) => { if (B.note) B.note(...a); }, noise = (...a) => { if (B.noise) B.noise(...a); };
      const ding = i => { const f = HZ[i]; note(f, 1.1, 'sine', .2); note(f * 2, .5, 'triangle', .04); note(f * 4, .22, 'sine', .05); noise(.025, 3200, .08); }, boom = s => { note(s ? 150 : 210, .16, 'sine', s ? .12 : .08, 60); noise(.05, 5200, .04); }, quack = () => { note(430, .12, 'sawtooth', .1, 300); };
      const glass = new TH.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .86 }), light = new TH.MeshBasicMaterial({ color: '#fff1a0', transparent: true, opacity: .42, depthWrite: false, side: TH.DoubleSide }); m.clean(() => { glass.dispose(); light.dispose(); });

      // ---------- một miếng thạch và bạn thú: hit = lúc vừa bị vỗ, jump = lúc bật lên; y, s, dx: do hoạt cảnh đặt
      const crew = [], none = { shadow: false }, tint = (r, mat) => r.g.traverse(o => { if (o.material) o.material = mat; });
      const make = (i, x, z) => {
        const k = WHO[i], f = { i, k, x, z, y: 0, s: 1, hit: -9, pow: 1, up: false, fat: 1, spin: 0 };
        f.gel = m.prop(p => jelly(p, i), x, 0, z, { sr: 1.5 }); tint(f.gel, glass); f.dot = m.prop(p => shine(p, i), x, 0, z, none); f.pet = m.prop(p => pet(p, k), x, 1, z, none);
        const add = d => { const p = new C.Paint(); d(p); const g = p.mesh(); f.pet.g.add(g); return g; }; f.open = add(p => awake(p, k)); f.shut = add(p => asleep(p, k)); f.z3 = add(zed); f.tone = m.prop(p => tone(p, COL[i]), x, -9, z, none); crew[i] = f; return f;
      };
      const groove = { t: -9, on: 0, beat: .5, pow: 0 }, blocks = Object.values(C.blocks), back = []; m.clean(() => { blocks.forEach(b => { if (b.g) { b.g.scale.set(1, 1, 1); b.g.rotation.z = 0; } }); back.forEach(f => f()); });
      let aim = null, sing = false, ride = null, pushing = false, from = null, lastT = C.now;
      const sun = (a, b) => { const q = new TH.Shape(); for (let i = 0; i < 28; i++) { const u = i * PI / 14, d = i % 2 ? a : b; q[i ? 'lineTo' : 'moveTo'](sin(u) * d, cos(u) * d); } q.closePath(); return new TH.ShapeGeometry(q); }, rays = m.prop(p => { p.raw(sun(1.75, 2.45), 0, 0, 0, 1, 1, 1, '#ffb800', { flat: 1 }); p.raw(sun(1.5, 2.1), 0, 0, .04, 1, 1, 1, '#ffe94a', { flat: 1 }); }, 0, -30, 0, none), halo = m.prop(p => { p.ring(0, 0, 0, 1.34, .16, '#ffb800', { rx: PI / 2, seg: 14, flat: 1 }); }, 0, -30, 0, none), arrow = m.prop(p => { p.cone(0, 0, 0, .7, .8, '#ff2f68', { seg: 16, rx: PI, flat: 1 }); p.cyl(0, 0, 0, .3, .75, '#ff2f68', { seg: 12, flat: 1 }); p.ball(0, .75, 0, .3, '#ff6b95', { seg: 10, sy: .4, flat: 1 }); }, 0, -30, 0, none);
      const tick = t => {
        const dt = Math.min(.1, t - lastT); lastT = t;
        for (const f of crew) {
          if (!f) continue; const e = t - f.hit, w = e < 1.6 ? exp(-e * 3.4) * cos(e * 17) * f.pow : 0, idle = sin(t * 2 + f.i) * .015, dance = groove.on && f.up && !f.fly ? sin(t * 2 * PI / groove.beat / 2 + f.i * PI) : 0, sy = 1 - w * .42 + idle, sx = 1 + w * .26, h = H(f.i) * sy * f.s;
          if (ride === f) { const a = C.hero.a.root.position; f.x = a.x; f.y = a.y + 2.05; f.z = a.z; }
          for (const r of [f.gel, f.dot]) { r.g.position.set(f.x, .14 + f.y, f.z); r.g.scale.set(sx * f.s, sy * f.s, sx * f.s); r.g.rotation.z = (e < 1.6 ? exp(-e * 3) * sin(e * 21) * .13 * f.pow : 0) + dance * .06; }
          const hop = e < .62 ? sin(e / .62 * PI) * 1.5 : dance ? abs(cos(t * 2 * PI / groove.beat / 2 + f.i * PI)) * .55 : 0, q = f.pet.g; if (!f.fly) q.position.set(f.x + dance * .1, .14 + f.y + h + hop - .08, f.z);
          q.rotation.set(0, f.spin, f.up ? dance * .22 : sin(t * 1.4 + f.i) * .09); const b = f.up ? 1 : 1 + sin(t * 2 + f.i) * .03; q.scale.set(f.s * f.fat, f.s * b * (1 + (f.fat - 1) * .4), f.s * f.fat); f.open.visible = f.up; f.shut.visible = f.z3.visible = !f.up;
          if (!f.up) { const u = (t * .45 + f.i * .3) % 1; f.z3.position.set(.55 + sin(u * 6) * .12, 1.55 + u * 1.1, .2); f.z3.scale.setScalar(.35 + u * .6); }
          const n = f.tone.g; if (e < 1) { n.visible = true; n.position.set(f.x + .9 + sin(e * 7) * .2, f.y + h + 1.4 + e * 2.6, f.z + .4); n.rotation.z = sin(e * 9) * .3; n.scale.setScalar(e < .15 ? e / .15 * 1.2 : 1.2 * Math.min(1, (1 - e) * 4)); } else n.visible = false;
        }
        // tia nắng xoay sau lưng, vòng vàng dưới ô và mũi tên chỉ miếng cần vỗ
        const f = aim; rays.g.visible = halo.g.visible = arrow.g.visible = !!f; if (f) { const by = H(f.i) + (f.k === 'rabbit' ? 3.2 : 2.7); rays.g.position.set(f.x, 2.1, f.z - 1.35); rays.g.rotation.z = t * .9; rays.g.scale.setScalar(1 + sin(t * 6) * .07); halo.g.position.set(f.x, .28, f.z + (f === crew[5] && f.pad ? f.pad : PZ - JZ)); halo.g.scale.setScalar(1 + sin(t * 6) * .06); arrow.g.position.set(f.x, .5 + by + abs(sin(t * 5)) * .6, f.z + .3); }
        // cả phố nhún: nhà cửa quanh đây dẹt xuống, vươn lên
        const g = t - groove.t, k = groove.pow * (g < 1.2 ? exp(-g * 4.5) * cos(g * 14) : 0) + (groove.on ? sin(t * 2 * PI / groove.beat) * .035 : 0); for (const b of blocks) if (b.g && b.g.visible && Math.hypot(b.x - P.x, b.z - P.z) < 75) { b.g.scale.set(1 - k * .3, 1 + k, 1 - k * .3); }
        for (const q of extras) { q.n.y = q.y + (groove.on ? 0 : g < .5 && groove.pow ? sin(g / .5 * PI) * .8 : 0); if (q.stay) q.n.g.rotation.y = q.n.x < M.x ? .55 : -.55; }
        // Nốt lặp trên cùng một ô phải do bé làm: chạm lại, hoặc thả cần rồi đẩy lại một cái. Đứng yên thì thạch im lặng. Đàn tự do: đẩy vào thạch mới kêu, bước đi thì không.
        if (P.path || P.frozen) { pushing = true; from = null; } else if (P.v < .6) { pushing = false; from = null; }
        else if (!pushing && P.v > 1.2) { pushing = true; const on = s => s && !s.off && s.armed && Math.hypot(P.x - s.x, P.z - s.z) < s.r + .3; if (want) { if (on(want)) want.armed = false; } else from = S.find(on) || null; }
        // bé không đi xuyên qua dãy thạch
        if (sing && !P.path?.force && abs(P.x - row.x) < row.w && P.z < row.z + 1.85 && P.z > row.z - 2.2) { P.z = row.z + 1.85; if (P.path) C.halt(); if (from && !want) from.armed = false; from = null; }
      };
      const extras = [], row = { x: M.x, z: M.z + JZ, w: 9 }; let want = null; W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
      const strike = (i, o = {}) => { const f = crew[i]; f.hit = C.now; f.pow = o.pow || 1; f.up = true; ding(i); if (f.i === 5 && !o.quiet) quack(); };

      // ---------- ô đứng trước mỗi miếng thạch
      const S = [], padOf = (i, x, z) => { const s = m.station({ i, pad: false, y: 1.1, build: p => { p.cyl(0, .02, 0, 1.12, .1, COL[i], { seg: 14, flat: 1 }); p.cyl(0, .05, 0, .45, .1, '#ffffff', { seg: 10, flat: 1 }); } }, x, z, i); s.r = 1.25; return s; };
      const line = i => { make(i, M.x + X(i), M.z + JZ); m.prop(plate, M.x + X(i), 0, M.z + JZ, none); S[i] = padOf(i, M.x + X(i), M.z + PZ); };
      // đợi bé bước tới một ô. t: ô đang chờ (không có thì ô nào cũng được). Bé chạm trước ô kế tiếp trong lúc còn đang chạy thì nhớ lại, chạy tiếp ngay
      const queue = []; let halt = false, wrongs = 0; const fake = { get x() { return P.x; }, get z() { return P.z; }, r: 9, off: false, armed: false, o: {} };
      const hit = async (pads, t, next) => {
        want = t || null; const p = m.step(() => (halt ? [fake] : pads), {
          quick: s => s === fake || !t || s === t, nag: t ? () => m.say(T.here).catch(() => {}) : null,
          bot: l => { let s = t || pick(l); if (t && C.auto === 'wrong' && wrongs < 2 && l.length > 1) { wrongs++; s = l.find(x => x !== t); } s.armed = false; return s; },
        });
        const run = (W.taps || []).map(a => a.fn); let now = null; const go = i => { run[i](); now = { i, path: P.path }; };
        (W.taps || []).forEach((a, i) => { a.fn = () => { if (now && P.path && P.path === now.path) { if (now.i === i ? !t || next === pads[i] : true) { if (queue.length < 2) queue.push(pads[i]); return; } } go(i); }; });
        if (W.taps) W.taps.push(...W.taps.slice(0, pads.length).map((a, i) => { const f = crew[pads[i].o.i]; return { x: f.x, z: f.z, h: H(f.i) + .9, px: 90, fn: () => a.fn() }; }));      // chạm vào bạn thú cũng là vỗ miếng đó
        const q = pads.indexOf(queue.shift()); if (q >= 0) go(q);
        const s = await p; want = null; s.armed = true; if (s !== fake) { if (!P.hop) P.hop = 1; if (!P.path) P.yaw = PI; } return s === fake ? null : s;
      };

      // ---------- chơi cả câu nhạc đúng trường độ, đo bằng đồng hồ nên không trôi nhịp; band: thêm trống mỗi phách
      const beads = seq => { const L = seq.map((i, n) => { const x = M.x + (n - (seq.length - 1) / 2) * 1.15, r = m.prop(p => p.ball(0, 0, 0, .42, COL[i], { seg: 6 }), x, .42, M.z + 7.9, { s: .55, sr: .4 }); return r; }); return { on: n => { const r = L[n]; if (r) { m.tween(260, u => r.g.scale.setScalar(.55 + u * .75 - Math.max(0, u - .6) * .6)).catch(() => {}); } }, off: () => L.forEach(r => r.g.scale.setScalar(.55)), kill: () => L.forEach(r => r.remove()) }; };
      const perform = async (seq, len, beat, band, each) => {
        const ev = []; let t = 0; seq.forEach((i, n) => { ev.push([t, i, n]); t += len[n]; }); if (band) for (let q = 0; q < Math.round(t); q++) ev.push([q, -1, q]); ev.sort((a, b) => a[0] - b[0]);
        let t0 = performance.now() + 60; const till = x => { const d = t0 + x * beat - performance.now(); if (d < -250) t0 -= d; return m.nap(Math.max(0, d)); };
        for (const [x, i, n] of ev) { await till(x); if (i < 0) boom(n % 2 === 0); else { strike(i, { quiet: 1, pow: band ? .7 : 1 }); if (each) each(i, n); } } await till(t);
      };
      const party = (on, beat) => { groove.beat = beat / 1000 * 2; groove.on = on ? 1 : 0; P.anim = on ? 'cheer' : 'idle'; C.pal.anim = on ? 'cheer' : null; }; m.clean(() => { P.anim = 'idle'; C.pal.anim = null; });
      const wide = () => cam(-.6, 4, 1.9, 17, .48);

      // một bài: nghe, chơi theo miếng sáng theo nhịp của bé, rồi cả bài với trống
      const song = async (k, finale) => {
        const [name, title, deg, len, ms, n] = SONG[k], all = [...deg].map(d => d - 1), mine = all.slice(0, n); m.track({ key: 'song-' + k, label: 'Đàn bài ' + title });
        lock(); C.noCar = true; row.x = M.x; row.z = M.z + JZ; bum(at(10, 8.6)); wide(); await stand(-8.8, 7.4); P.yaw = 2.2; const bd = beads(mine); await m.say([T.listen, EN(name)]);
        await perform(mine, len, ms * 1.12, false, (i, j) => { aim = crew[i]; bd.on(j); }); aim = null; await m.nap(350); bd.off(); await stand(X(mine[0]) * .5 - 1.3, 7);
        sing = true; free(); m.say(T.turn).catch(() => {}); S.forEach(s => { s.armed = false; });
        for (let j = 0; j < n;) { const s = await hit(S.filter(Boolean), aimAt(S[mine[j]]), S[mine[j + 1]]); strike(s.o.i); if (s === S[mine[j]]) { bd.on(j); j++; } }
        aim = null; sing = false; queue.length = 0; lock(); await m.nap(800); if (finale) await finale(); else await stand(0, 7); P.yaw = 0; bd.kill(); await m.good(); m.score(true); return { all, len, ms, mine };
      };
      const aimAt = s => { aim = crew[s.o.i]; return s; };
      const show = async ({ all, len, ms }) => { party(true, ms); await perform(all, len, ms, true); party(false, ms); };

      // ===== 1. năm miếng thạch, thiếu miếng tím
      C.noCar = true; lock(); wide(); bum(at(10, 8.6)); for (let i = 0; i < 5; i++) { line(i); const f = crew[i]; f.s = .01; m.tween(420 + i * 110, u => { f.s = Math.max(.01, u); }).catch(() => {}); } m.prop(plate, M.x + X(5), 0, M.z + JZ, none); G.sfx('star');
      const one = pick(FIRST), two = pick(SECOND), a = await song(one); await show(a);

      // ===== 2. lái xe qua các vòng biết hát tới tiệm kem
      crew.forEach(f => { f.up = true; }); cam(X(5) - 1, 3, 1.6, 12, .42); await stand(X(4) + .8, 6.6); P.yaw = 2.6; await m.say(T.gone);
      m.shot(null); bum(null); free();
      const N = a.mine.length, hoops = a.mine.map((i, j) => { const x = M.x - 20 - j * (88 / (N - 1)), r = m.prop(p => { p.ring(0, 2.4, 0, 2.7, .42, COL[i], { seg: 12 }); p.at(0, 5.7, 0, -PI / 2, q => tone(q, COL[i]), 1.9); }, x, 0, M.z + 24, { ry: PI / 2, shadow: false }); r.g.visible = j < 3; return { x, r, i }; });
      const D = make(5, I.x, I.z + .4); D.fat = 1.3; D.pad = 2.7; m.prop(plate, I.x, 0, I.z + .4, none); const seen = (f, v) => { f.gel.g.visible = f.dot.g.visible = f.pet.g.visible = v; }; seen(D, false);
      let jeep = null; const gone = () => { if (jeep) { C.scene.remove(jeep.g); C.unshadow(jeep.g); W.garage = W.garage.filter(c => c !== jeep); } jeep = null; }, drive = async say => { const old = jeep && { x: jeep.x, z: jeep.z }; gone(); C.noCar = false; await m.ride('buggy', { say, at: old }); m.shot({ y: 1.5, yaw: 0, dist: 25, pitch: 1.02 }); }, park = async (x, z, b) => { jeep = P.car; m.unride(); if (!jeep) return; const q = at(x, z, b), x0 = jeep.x, z0 = jeep.z; await m.tween(700, u => { jeep.x = x0 + (q.x - x0) * u; jeep.z = z0 + (q.z - z0) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); };
      await drive(T.car);
      for (const [j, h] of hoops.entries()) { if (hoops[j + 2]) hoops[j + 2].r.g.visible = true; await m.go({ x: h.x, z: M.z + 24 }, { r: 3.8, icon: '🎵' }); ding(h.i); h.r.move(h.x, 5, M.z + 24, 500).then(() => h.r.remove()).catch(() => {}); }
      crew.forEach(f => seen(f, f === D)); await m.go(at(0, 13.5, I), { icon: '🦆', r: 5 }); lock(); await park(9.6, 14.4, I);

      // ===== 3. "Which one makes music?" gọi bạn vịt dậy
      cam(0, 2.6, 1.8, 12, .4, I); bum(at(4.4, 6.2, I)); await stand(-2.8, 5.2, I); P.yaw = 2.6; await m.say(T.duck, 'nicecream'); free();
      const kind = pick(Object.keys(TOY)), item = ([t, b], ok) => ({ ok, t, y: 1.6, build: p => p.at(0, 0, -2.7, 0, b) });
      await m.choose({ key: 'music-' + kind, label: 'Which one makes music?', at: 'icecream', gap: 8.4, shot: { y: 2, dist: 15, pitch: .44 }, options: [item(TOY[kind], true), item(NOT[kind], false)], ask: T.music, explain: o => o.t });
      lock(); cam(0, 2.6, 2, 14, .4, I); const px = m._last.x > I.x ? 1 : -1, band = m.prop(TOY[kind][1], I.x + px * 4.2, 0, I.z + 1.8); let play = true; const jig = t => { if (play) { band.g.position.y = .14 + abs(sin(t * 7)) * .45; band.g.rotation.z = sin(t * 7) * .1; } }; W.ticks.add(jig); m.clean(() => W.ticks.delete(jig));
      bum(at(px * 5.6, 5.6, I)); await stand(-px * 2.4, 5.2, I); P.yaw = PI; const tell = m.say(TOY[kind][0]); tell.catch(() => {}); for (const i of a.mine) { ding(i); D.spin = (D.spin || 0) ? 0 : .35; await m.nap(300); } await tell; D.spin = 0; play = false; band.g.rotation.z = 0;

      // ===== 4. vỗ thạch ba cái: bụng vịt phồng to dần, rồi… ợ!
      const tap = padOf(5, I.x, I.z + 3.1); row.x = I.x; row.z = I.z + .55; row.w = 2; sing = true; free(); m.say(T.pat).catch(() => {});
      let grow = null; for (let j = 0; j < 3; j++) { aim = D; await hit([tap], tap, tap); strike(5, { pow: 1.1 + j * .3, quiet: 1 }); D.up = j > 0; note(120 + j * 60, .35, 'sine', .3, 260 + j * 90); const f0 = 1.3 + j * .2; grow = m.tween(380, u => { D.fat = Math.max(D.fat, f0 + .2 * u); }); grow.catch(() => {}); }
      aim = null; sing = false; queue.length = 0; lock(); tap.kill(); await grow; await m.nap(450); D.pad = 0; cam(0, 2, 3.6, 17, .22, I);
      note(150, .75, 'sawtooth', .3, 52); note(96, .7, 'square', .12, 40); noise(.6, 260, .3); D.fat = 1; D.hit = C.now; D.pow = 1.8; D.fly = true; const air = m.prop(p => p.ball(0, 0, 0, .6, '#d5f7a8', { seg: 14 }), I.x, 2.6, I.z + 1.2, none); tint(air, light); light.opacity = .45;
      const puff = m.tween(900, u => { air.g.scale.setScalar(.2 + u * 5); air.g.position.y = 2.6 + u * 2; }); puff.then(() => air.remove()).catch(() => {}); P.anim = C.pal.anim = 'cheer'; const cry = m.say(T.burp); cry.catch(() => {});
      const y0 = H(5), fly = f => m.tween(...f), dg = D.pet.g; await fly([1500, u => { dg.position.set(I.x + sin(u * 12) * 2.6 * u, y0 + u * 7, I.z + .4 + u * 1.4); D.spin = u * 13; }]); quack(); await fly([600, u => { D.spin = 13 + u * 6; }]); await cry; P.anim = 'idle'; C.pal.anim = null; P.yaw = 0;
      const gx = D.x, gz = D.z; m.tween(900, u => { D.s = 1 - u * .38; D.x = gx + (P.x - gx) * u; D.z = gz + (P.z - gz) * u; D.y = u * 2.2 + sin(u * PI) * 2; }).then(() => { ride = D; }).catch(() => {});
      const ax = dg.position.x, ay = dg.position.y, az = dg.position.z; await fly([1250, u => { dg.position.set(ax + (P.x - ax) * u, ay + (3.1 - ay) * u + sin(u * PI) * 1.2, az + (P.z - az) * u); D.spin = 19 * (1 - u); }]); await m.nap(60); ride = D; D.fly = false; D.spin = 0; D.hit = C.now; quack(); G.sfx('pop'); await m.nap(900);

      // ===== 5. chở vịt về, đủ sáu nốt
      band.remove(); m.shot(null); bum(null); free(); crew.forEach(f => seen(f, true)); await drive(T.home);
      // về cho gọn: lái ra đường, màn tối một nhịp như phim, rồi đã tới phố nhạc
      await m.go(at(8, 24, I), { icon: '🎵', r: 5.5 }); lock(); { const f = G.el('div', 'CT-fade'); C.el.appendChild(f); m.clean(() => f.remove()); await m.nap(300); C.tp(M.x - 20, M.z + 24); P.yaw = PI / 2; P.v = 0; await m.nap(250); f.classList.add('out'); m.nap(420).then(() => f.remove()).catch(() => {}); } free();
      await m.go(at(0, 14.5), { icon: '🎵', r: 5.5 }); lock(); await park(12.6, 15.6); gone(); cam(X(5) - 2, 4, 2.2, 15, .44); await stand(X(4), 7.4); ride = null; { const q = at(X(5), JZ), b0 = [D.x, D.y, D.z]; await m.tween(900, u => { D.x = b0[0] + (q.x - b0[0]) * u; D.z = b0[2] + (q.z - b0[2]) * u; D.y = b0[1] * (1 - u) + sin(u * PI) * 2.4; D.s = .62 + .38 * u; }); D.y = 0; D.s = 1; strike(5); S[5] = padOf(5, q.x, M.z + PZ); await m.nap(500); }
      // cả phố kéo tới xem
      const guests = [['npost', -10.8, 8], ['nart', -8, 11], ['nrobot', 10.8, 9], ['nhome', 7.8, 11.4]].map(([id, x, z]) => [C.who(id), x, z]).filter(g => g[0]);
      const come = async () => { guests.forEach(([n, x, z], i) => { const o = [n.x, n.z, n.yaw, n.y]; back.push(() => { [n.x, n.z, n.yaw, n.y] = o; }); const q = at(x, z); n.to = null; n.x = q.x + Math.sign(x) * 7; n.z = q.z; const e = { n, y: 0 }; extras.push(e); const x0 = n.x; m.tween(900 + i * 150, u => { n.x = x0 + (q.x - x0) * u; e.y = abs(sin(u * 3 * PI)) * .7; e.stay = u >= 1; }).catch(() => {}); }); bum(at(3, 9)); cam(0, 4.6, 3, 24, .4); await stand(0, 8.4); await m.nap(500); };
      const b = await song(two, come); const talk = m.say(T.dance); talk.catch(() => {}); const folk = [C.who('nmusic'), ...guests.map(g => g[0])]; folk.forEach(n => { if (n) n.anim = 'cheer'; }); cam(0, 3.4, 3.6, 25, .36); await show(b); await talk; folk.forEach(n => { if (n) n.anim = 'idle'; });

      // ===== 6. bé tự đàn: mỗi cái vỗ là cả phố nhún một cái
      cam(0, 4.6, 2.6, 21.5, .46); bum(at(4.4, 10.4)); sing = true; row.x = M.x; row.z = M.z + JZ; row.w = 9; S.forEach(s => { s.armed = false; }); free(); m.say(T.own).catch(() => {});
      { let n = 0; const sec = () => performance.now() / 1000, t0 = sec(); let end = t0 + 14; const stop = () => { if (sec() > end) halt = true; }; W.ticks.add(stop); m.clean(() => W.ticks.delete(stop)); while (!halt) { const s = await hit(S, null); if (!s) break; strike(s.o.i); boom(n % 2 === 0); groove.t = C.now; groove.pow = .13; n++; if (n === 1) end = sec() + 8; if (bot() && n >= 6) break; } W.ticks.delete(stop); }
      halt = false; queue.length = 0; sing = false; lock(); await m.nap(500);

      // kết: thạch cầu vồng đội đầu, cả phố nhảy
      cam(0, 5, 2.8, 19, .36); bum(at(3, 9)); await stand(0, 7.6); P.yaw = 0; m.carry({ build: p => { p.cyl(0, 0, 0, 1, .1, '#ffffff', { seg: 14 }); COL.forEach((c, i) => p.cyl(0, .1 + i * .17, 0, .86 - i * .1, .19, c, { r2: .8 - i * .1, seg: 12, open: i < 5 })); p.ball(0, 1.26, 0, .22, '#ffd23f', { seg: 8 }); both(s => { p.ball(s * .22, .62, .68, .09, INK, { seg: 7 }); p.ball(s * .4, .48, .66, .09, '#ff8fa8', { seg: 6, sz: .5 }); }); p.box(0, .42, .76, .22, .06, .05, '#a8354a'); } });
      G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); groove.beat = 1; groove.on = 1; C.pal.anim = 'cheer'; folk.forEach(n => { if (n) n.anim = 'cheer'; }); await m.say(T.gift); COL.forEach((_, i) => { m.nap(i * 130).then(() => strike(i, { quiet: 1 })).catch(() => {}); }); await m.nap(1100); groove.on = 0; C.pal.anim = null; folk.forEach(n => { if (n) n.anim = 'idle'; });
    },
    lines: () => [...Object.values(T), ...Object.values(SONG).map(s => EN(s[0])), ...Object.values(TOY).map(t => t[0]), ...Object.values(NOT).map(t => t[0])] });
})();


// Nhiệm vụ Bean "Theo đường về nhà": bé là người dẫn đường, các bạn thú lạc nối đuôi sau lưng. Bé đi (hoặc lái xe) theo NÉT KHỔNG LỒ trên mặt đất,
// đúng chỗ bắt đầu, đúng chiều nét; đi tới đâu đường nở hoa, kêu nốt nhạc tới đó. Kết: các nét hoa ghép thành một bông hoa biết cười.
// Mười nét như trò cũ be_trace, chia mức như cũ. Lên = bắc, nên khi đi theo nét máy quay luôn đứng phía nam.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- nét trong khung 1000 x 668 của trò cũ (y đi xuống), theo đúng chiều nét
  const bez = (a, b, c, d) => range(31).map(i => { const t = i / 30, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
  const fn = (f, n = 90) => range(n + 1).map(i => f(i / n));
  const RAW = {
    across: [[110, 340], [870, 340]], up: [[490, 575], [490, 115]], down: [[490, 95], [490, 560]],
    curve: fn(u => [(1 - u) ** 2 * 115 + 2 * u * (1 - u) * 490 + u * u * 865, (1 - u) ** 2 * 455 + 2 * u * (1 - u) * 50 + u * u * 455], 40),
    hill: [...bez([105, 545], [330, 545], [340, 125], [490, 125]), ...bez([490, 125], [640, 125], [650, 455], [865, 455]).slice(1)],
    wave: [...bez([100, 310], [180, 100], [270, 100], [355, 310]), ...bez([355, 310], [440, 520], [530, 520], [610, 310]).slice(1), ...bez([610, 310], [690, 100], [780, 100], [865, 310]).slice(1)],
    zigzag: [[105, 525], [295, 165], [480, 525], [670, 165], [860, 470]],
    loop: [[95, 465], ...fn(u => { const t = -PI + 2 * PI * u; return [470 + 60 * t - 230 * sin(t), 290 - 175 * cos(t)]; }), [865, 465]],
    circle: fn(u => { const a = -PI / 2 - .44 - (2 * PI - .88) * u; return [470 + 235 * cos(a), 345 + 235 * sin(a)]; }),
    spiral: fn(u => { const a = PI * .8 - 2.8 * PI * u, r = 1 - u; return [500 + 370 * r * cos(a), 325 + 285 * r * sin(a)]; }, 140),
  };
  // chia đều dãy điểm theo quãng đường
  const even = (l, ds) => { const out = [l[0]]; let left = ds; for (let i = 1; i < l.length; i++) { let a = l[i - 1]; const b = l[i]; let d = hyp(b[0] - a[0], b[1] - a[1]); while (d >= left) { const u = left / d; a = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; out.push(a); d -= left; left = ds; } left -= d; } const z = l[l.length - 1], q = out[out.length - 1]; if (hyp(z[0] - q[0], z[1] - q[1]) > ds * .3) out.push(z); return out; };
  // co một nét vào khung w x h quanh gốc
  const fit = (k, w, h, n) => { const r = RAW[k], xs = r.map(a => a[0]), ys = r.map(a => a[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), sx = x1 - x0 > 1 ? w / (x1 - x0) : 0, sy = y1 - y0 > 1 ? h / (y1 - y0) : 0, l = r.map(([x, y]) => [(x - (x0 + x1) / 2) * sx, (y - (y0 + y1) / 2) * sy]); let L = 0; for (let i = 1; i < l.length; i++) L += hyp(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); return even(l, L / n); };

  // lv, con vật, câu lúc đi, câu khi tới, tên nét, màu hoa. car: đi bằng xe; b: khu; o: tâm nét trong phố; K, kz: tỉ lệ
  const S = {
    across: { lv: 1, who: 'dog', cue: 'Go straight, straight, straight!', en: 'The dog is home!', vn: 'Cún về đến nhà rồi!', ten: 'nét ngang', col: '#ff5d7a' },
    up: { lv: 1, who: 'bee', cue: 'Go up, up, up!', en: 'The bee is home!', vn: 'Ong về đến tổ rồi!', ten: 'nét đi lên', col: '#8a5fe0', car: 1, o: [-24, 47], K: .066 },
    down: { lv: 1, who: 'duck', cue: 'Go down, down, down!', en: 'The duck is home!', vn: 'Vịt về đến ao rồi!', ten: 'nét đi xuống', col: '#8a5fe0', b: 'plaza' },
    curve: { lv: 1, who: 'rabbit', cue: 'Over the bridge!', en: 'Yum, a carrot!', vn: 'Thỏ có cà rốt ăn rồi!', ten: 'nét cong', col: '#ff9f43', far: ['across', 'up', 'zigzag', 'spiral'] },
    hill: { lv: 2, who: 'cat', cue: 'Up the hill and down!', en: 'Yum, milk!', vn: 'Mèo có sữa uống rồi!', ten: 'nét lên đồi', col: '#ff9f43' },
    wave: { lv: 2, who: 'fish', cue: 'Up and down, up and down!', en: 'The fish is home!', vn: 'Cá về đến nhà rồi!', ten: 'nét lượn sóng', col: '#ff5d7a', car: 1, o: [-48, 119.6], K: .05, kz: .021 },
    zigzag: { lv: 2, who: 'frog', cue: 'Zigzag, zigzag!', en: 'The frog is home!', vn: 'Ếch về đến nhà rồi!', ten: 'nét gấp khúc', col: '#8a5fe0', far: ['across', 'circle', 'spiral', 'loop'] },
    loop: { lv: 3, who: 'bird', cue: 'Round the loop!', en: 'The bird is home!', vn: 'Chim về đến tổ rồi!', ten: 'nét vòng khuyên', col: '#8a5fe0' },
    circle: { lv: 3, who: 'sheep', cue: 'Go round the pond!', en: 'The sheep is home!', vn: 'Cừu về đến chuồng rồi!', ten: 'nét tròn', col: '#ff9f43', car: 1, b: 'fire', K: .028 },
    spiral: { lv: 3, who: 'mouse', cue: 'Round and round and round!', en: 'Yum, cheese!', vn: 'Chuột có phô mai ăn rồi!', ten: 'nét xoắn ốc', col: '#ff5d7a', far: ['zigzag', 'wave', 'across', 'up'] },
  };
  const ROUND = { 1: ['across', 'up', 'down', 'curve'], 2: ['hill', 'wave', 'zigzag'], 3: ['loop', 'circle', 'spiral'] };
  const T = {
    line: 'Các bạn nối đuôi theo con. Mình đi theo đường nhé!', bloom: 'Hoa nở theo mình kìa!', cloud: 'Bạn ấy nhớ đường về nhà trông thế này.', same: EN('Find the same path!'),
    fly: 'Các con đường hoa bay về công viên kìa!', laugh: 'Hoa cười rung rinh, các bạn nảy tưng tưng!', all: EN('Everyone is home!'), done: 'Bean dắt các bạn về nhà hết rồi!',
  };

  // ---------- dải đường: ghi thẳng tam giác theo thứ tự điểm, nên hiện dần được bằng drawRange. trả số chỉ số sau từng điểm
  const flat = y => (x, z) => [x, y, z];
  function ribbon(p, l, w, color, map) {
    const c = new p.T.Color(color), h = w / 2, cum = [], o = map(0, 0), a1 = map(1, 0), b1 = map(0, 1), ux = a1.map((v, i) => v - o[i]), uz = b1.map((v, i) => v - o[i]), N = [uz[1] * ux[2] - uz[2] * ux[1], uz[2] * ux[0] - uz[0] * ux[2], uz[0] * ux[1] - uz[1] * ux[0]];
    const v = (x, z) => { p.P.push(...map(x, z)); p.N.push(...N); p.K.push(c.r, c.g, c.b); return p.P.length / 3 - 1; };
    const dot = ([x, z]) => { const m = v(x, z), r = range(15).map(i => v(x + cos(i * PI / 7) * h, z + sin(i * PI / 7) * h)); for (let i = 0; i < 14; i++) p.I.push(m, r[i + 1], r[i]); };
    const dir = (a, b) => { const d = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, side = ([x, z], [tx, tz]) => [v(x + tz * h, z - tx * h), v(x - tz * h, z + tx * h)];
    dot(l[0]); cum.push(p.I.length); let e = side(l[0], dir(l[0], l[1]));
    for (let i = 1; i < l.length; i++) {
      const d0 = dir(l[i - 1], l[i]), d1 = i < l.length - 1 ? dir(l[i], l[i + 1]) : d0, sharp = d0[0] * d1[0] + d0[1] * d1[1] < .8, m = sharp ? d0 : dir([0, 0], [d0[0] + d1[0], d0[1] + d1[1]]), f = side(l[i], m);
      p.I.push(e[0], e[1], f[0], e[1], f[1], f[0]); if (sharp || i === l.length - 1) dot(l[i]); e = sharp ? side(l[i], d1) : f; cum.push(p.I.length);
    }
    return cum;
  }
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE)), OCT = () => mem('o', t => new t.OctahedronGeometry(1, 0)), BUD = () => mem('b', t => new t.SphereGeometry(1, 7, 4));
  const CHEV = () => mem('v', t => { const s = new t.Shape([[-.5, -.35], [0, .1], [.5, -.35], [.5, .02], [0, .5], [-.5, .02]].map(a => new t.Vector2(...a))); return new t.ShapeGeometry(s).rotateX(-PI / 2).rotateY(PI); });      // mũi tên hướng +z
  const PET = ['#ff7ab0', '#ff9428', '#ffffff', '#a566e8', '#3f8cff', '#ff5a5a'];
  const bloom = (p, x, z, s, c, y = .35, g = OCT()) => { for (let i = 0; i < 5; i++) { const a = i * 1.2566 + x; p.raw(g, x + cos(a) * .3 * s, y + .1 * s, z + sin(a) * .3 * s, .25 * s, .1 * s, .25 * s, c, { flat: 1 }); } p.raw(g, x, y + .16 * s, z, .19 * s, .15 * s, .19 * s, c === '#ff9428' ? '#fff3b0' : '#ffd23f', { flat: 1 }); };
  // hoa mọc hai bên đường, cũng xếp theo thứ tự điểm
  const hedge = (p, l, off, gap, s) => { const cum = []; let acc = gap, n = 0; l.forEach((a, i) => { const b = l[Math.min(l.length - 1, i + 1)], q = l[Math.max(0, i - 1)], d = hyp(b[0] - q[0], b[1] - q[1]) || 1; if (i) acc += hyp(a[0] - q[0], a[1] - q[1]); if (acc >= gap) { acc = 0; const k = n++ % 2 ? 1 : -1; bloom(p, a[0] - (b[1] - q[1]) / d * off * k, a[1] + (b[0] - q[0]) / d * off * k, s, PET[n % 6]); } cum.push(p.I.length); }); return cum; };

  // ---------- bạn thú: mặt quay về +z, đầu to, cao khoảng 1.8
  const mat = (p, y, z, dx, r = .1) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 7, sy: 1.2 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .8, r * .36, '#ffffff', { seg: 5 }); p.ball(s * dx * 1.75, y - .2, z - .08, r * 1.1, '#ff9fb2', { seg: 6, sz: .5 }); } };
  const than = (p, c, belly = '#fff3df') => { for (const s of [-1, 1]) for (const z of [-.34, .36]) p.cyl(s * .28, 0, z, .15, .5, c, { seg: 7 }); p.ball(0, .72, 0, .5, c, { seg: 11, sz: 1.2 }); p.ball(0, .62, .3, .34, belly, { seg: 8 }); p.ball(0, 1.35, .42, .56, c, { seg: 13 }); };
  const mom = (p, c, nose) => { p.ball(0, 1.2, .88, .2, c, { seg: 8, sy: .75 }); p.ball(0, 1.27, 1.06, .08, nose, { seg: 6 }); };
  const THU = {
    dog(p) { const c = '#d99a5b'; than(p, c); mom(p, '#fff3df', INK); mat(p, 1.46, .9, .22); for (const s of [-1, 1]) p.ball(s * .55, 1.3, .35, .2, '#8a5630', { seg: 8, sy: 2, sz: .8, rz: s * .25 }); p.ball(0, 1.1, -.6, .1, '#8a5630', { seg: 6, sy: 2.6, rx: -.5 }); p.cyl(0, .92, .3, .36, .12, '#ff5d5d', { seg: 12 }); },
    cat(p) { const c = '#ff9f4a'; than(p, c); mom(p, '#fff3df', '#ff6f91'); mat(p, 1.46, .9, .22); for (const s of [-1, 1]) { p.cone(s * .34, 1.7, .4, .2, .42, c, { seg: 4, rz: -s * .2 }); for (const h of [0, .1]) p.box(s * .42, 1.14 + h, .86, .34, .03, .03, INK, { rz: s * (h * 3 - .1) }); } p.ball(0, 1.05, -.72, .11, c, { seg: 6, sy: 4, rx: -.35 }); for (const x of [-.14, 0, .14]) p.box(x, 1.78 - Math.abs(x) * .3, .66, .06, .05, .2, '#c9671d', { rx: .7 }); },
    mouse(p) { const c = '#b3adc6'; than(p, c); mom(p, '#efeaf6', '#ff6f91'); mat(p, 1.44, .9, .2); for (const s of [-1, 1]) { p.ball(s * .52, 1.82, .32, .36, c, { seg: 10, sz: .35 }); p.ball(s * .52, 1.82, .43, .24, '#ffb8cc', { seg: 8, sz: .3 }); } p.ball(0, .7, -.95, .06, '#ff9fb2', { seg: 5, sz: 7 }); },
    rabbit(p) { const c = '#fbf4f8'; than(p, c, '#ffe3ec'); mom(p, '#ffffff', '#ff7f9f'); mat(p, 1.46, .9, .22); for (const s of [-1, 1]) { p.ball(s * .24, 2.25, .3, .16, c, { seg: 8, sy: 3.3, rz: -s * .14 }); p.ball(s * .24, 2.25, .4, .09, '#ffb3c4', { seg: 7, sy: 3.8, rz: -s * .14 }); } p.ball(0, .85, -.65, .2, '#ffffff', { seg: 7 }); },
    sheep(p) { for (const s of [-1, 1]) for (const z of [-.34, .36]) p.cyl(s * .28, 0, z, .13, .5, '#6b5f7a', { seg: 6 }); for (let i = 0; i < 14; i++) { const h = -.7 + i * .11, a = i * 2.4, r = Math.sqrt(1 - h * h * .8); p.ball(cos(a) * .52 * r, .85 + h * .5, sin(a) * .62 * r, .3, i % 2 ? '#ffffff' : '#efeaf5', { seg: 7 }); } p.ball(0, .85, 0, .55, '#ffffff', { seg: 8 }); p.ball(0, 1.38, .58, .44, '#ffe3cc', { seg: 12, sy: 1.1 }); for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 5) * .4, 1.58 + sin(i * PI / 5) * .28, .45, .22, '#ffffff', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .58, 1.42, .5, .2, '#ffe3cc', { seg: 7, sy: .5 }); mat(p, 1.44, .98, .18, .08); p.ball(0, 1.22, 1, .07, '#e58aa0', { seg: 6 }); },
    bee(p) { for (let i = 0; i < 5; i++) p.ball(0, 1, -.62 + i * .24, [.3, .46, .53, .5, .4][i], i % 2 ? INK : '#ffcf2e', { seg: 11, sz: .6 }); p.cone(0, 1, -.78, .12, .35, INK, { seg: 6, rx: -PI / 2 }); p.ball(0, 1.15, .62, .5, '#ffcf2e', { seg: 13 }); mat(p, 1.2, 1.06, .2); for (const s of [-1, 1]) { p.ball(s * .55, 1.6, -.1, .42, '#dff4ff', { seg: 9, sy: .16, sz: .7, rz: s * .5 }); p.cyl(s * .16, 1.55, .65, .03, .35, INK, { seg: 4, rz: -s * .3 }); p.ball(s * .27, 1.92, .65, .08, INK, { seg: 6 }); } p.box(0, .95, 1.09, .2, .04, .04, '#a8434f'); },
    duck(p) { const c = '#ffd84d', b = '#ff8a2b'; for (const s of [-1, 1]) { p.cyl(s * .24, .04, 0, .07, .3, b, { seg: 5 }); p.ball(s * .24, .07, .14, .2, b, { seg: 7, sy: .3, sz: 1.4 }); p.ball(s * .55, .75, -.05, .28, '#ffbf2e', { seg: 8, sy: .75, sz: 1.35 }); } p.ball(0, .72, 0, .56, c, { seg: 12, sz: 1.15 }); p.ball(0, 1, -.62, .18, c, { seg: 6 }); p.ball(0, 1.42, .25, .5, c, { seg: 13 }); p.ball(0, 1.32, .78, .24, b, { seg: 8, sy: .42, sz: 1.2 }); mat(p, 1.55, .66, .22); },
    bird(p) { const c = '#46a8f5', b = '#ff9428'; for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .05, .35, b, { seg: 5 }); p.ball(s * .55, .85, -.05, .32, '#2378c9', { seg: 8, sx: .5, sz: 1.3, sy: .9 }); } p.ball(0, .95, 0, .62, c, { seg: 13 }); p.ball(0, .8, .22, .48, '#fff3df', { seg: 9 }); p.box(0, .85, -.8, .4, .08, .6, '#2378c9', { rx: .4 }); p.cone(0, 1.05, .56, .17, .42, b, { seg: 6, rx: PI / 2 }); mat(p, 1.22, .55, .24); for (const s of [-.3, 0, .3]) p.cone(s * .3, 1.5, 0, .07, .35, '#2378c9', { seg: 5, rz: -s }); },
    frog(p) { const c = '#6fd04f'; for (const s of [-1, 1]) { p.ball(s * .5, .28, -.05, .3, c, { seg: 8, sz: 1.3 }); p.ball(s * .42, .09, .42, .19, '#4fae36', { seg: 7, sy: .4, sz: 1.4 }); } p.ball(0, .6, 0, .55, c, { seg: 11 }); p.ball(0, .5, .26, .38, '#e4f9c4', { seg: 8 }); p.ball(0, 1.2, .15, .58, c, { seg: 12, sy: .78 }); for (const s of [-1, 1]) { p.ball(s * .3, 1.62, .2, .23, c, { seg: 8 }); p.ball(s * .3, 1.65, .34, .16, '#ffffff', { seg: 7 }); p.ball(s * .3, 1.65, .46, .09, INK, { seg: 6 }); p.ball(s * .42, 1.12, .55, .11, '#ff9fb2', { seg: 6, sz: .5 }); } p.box(0, 1.02, .68, .42, .05, .05, '#a8434f'); },
    fish(p) { p.cyl(0, 0, 0, .55, .75, '#4f7fe8', { seg: 14, r2: .72 }); p.cyl(0, .7, 0, .77, .1, '#ffffff', { seg: 14 }); p.cyl(0, .74, 0, .66, .08, '#8fdcff', { seg: 14 }); p.ball(0, 1.25, 0, .5, '#ff8534', { seg: 13, sy: 1.1, sz: .8 }); p.ball(0, 1.2, .16, .36, '#ffd9a0', { seg: 9 }); p.cone(0, 1.65, -.1, .26, .4, '#ff5d3a', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .55, 1.15, 0, .26, '#ff5d3a', { seg: 7, sy: .7, sz: .3, rz: s * .5 }); mat(p, 1.38, .38, .2); p.ring(0, 1.08, .5, .08, .03, '#c23d2a', { seg: 8 }); },
  };
  // ---------- nhà của từng bạn, đồ ăn của từng bạn. hop: chỗ bạn thú nhảy tới; an: ăn hết
  const water = (p, x, z, rx, rz, y = .05) => { p.raw(mem('w', t => new t.CircleGeometry(1, 26).rotateX(-PI / 2)), x, y, z, rx + .35, 1, rz + .35, '#fff1c4', { flat: 1 }); p.raw(mem('w'), x, y + .03, z, rx, 1, rz, '#5cc3f2', { flat: 1 }); for (const [a, b] of [[-.4, -.35], [.3, .25], [-.2, .55]]) p.box(x + rx * a, y + .04, z + rz * b, .8, .02, .1, '#ffffff', { flat: 1 }); };
  const NHA = {
    dog: { hop: [0, 0, 1.7], b(p) { p.box(0, 0, 0, 2.3, 1.5, 2, '#e8604c'); p.roof(0, 1.5, 0, 3, 1.2, 2.5, '#4f7fe8'); p.cyl(0, .55, 1.01, .58, .06, INK, { rx: PI / 2, seg: 14 }); p.box(0, 0, 1.03, 1.16, .6, .06, INK); p.box(0, 1.72, 1.28, .5, .16, .06, '#ffffff'); for (const s of [-1, 1]) for (const h of [1.72, 1.86]) p.ball(s * .28, h, 1.3, .11, '#ffffff', { seg: 6 }); } },
    bee: { hop: [0, 1.5, 1.4], b(p) { p.cyl(0, 0, 0, .28, 1.6, '#9a673c', { seg: 8 }); for (const [y, r] of [[1.6, .8], [2.1, 1.1], [2.65, 1.1], [3.15, .85], [3.6, .5]]) p.ball(0, y, 0, r, '#ffbe3d', { seg: 14, sy: .42 }); p.cyl(0, 2.2, 1.02, .36, .1, INK, { rx: PI / 2, seg: 12 }); } },
    duck: { hop: [0, -.15, .2], b(p) { water(p, 0, 0, 2.4, 1.7); for (const [x, z] of [[-1.5, -.7], [1.6, .6]]) { p.cyl(x, .08, z, .42, .06, '#55b84a', { seg: 9 }); p.ball(x, .22, z, .17, '#ff9ec4', { seg: 6 }); } for (const s of [-1, 1]) { p.cyl(s * 2.3, 0, -1, .05, 1.3, '#4aa84e', { seg: 4 }); p.cyl(s * 2.3, 1.1, -1, .12, .5, '#8a5630', { seg: 6 }); } } },
    rabbit: { an: 1, hop: [-1.6, 0, .9], b(p) { p.cone(0, 1.75, 0, .75, 1.8, '#ff8a26', { seg: 12, rx: PI }); p.ball(0, 1.75, 0, .75, '#ff8a26', { seg: 12, sy: .5 }); for (const y of [.8, 1.2, 1.55]) p.box(.15, y, .4 + (y - .8) * .32, .45, .06, .1, '#d9640f'); for (let i = 0; i < 5; i++) p.ball(sin(i * 1.26) * .35, 2.5, cos(i * 1.26) * .35, .18, '#55b84a', { seg: 6, sy: 3, rz: -sin(i * 1.26) * .5, rx: cos(i * 1.26) * .5 }); } },
    cat: { an: 1, hop: [-1.5, 0, .8], b(p) { p.cyl(0, 0, 0, .8, .8, '#4f9df0', { seg: 18, r2: 1.25 }); p.cyl(0, .76, 0, 1.3, .1, '#ffffff', { seg: 18 }); p.cyl(0, .8, 0, 1.12, .1, '#fffdf4', { seg: 18, flat: 1 }); p.at(1.5, 0, -.4, 0, q => { q.cyl(0, 0, 0, .48, 1.5, '#ffffff', { seg: 12 }); q.cyl(0, 1.5, 0, .48, .4, '#ffffff', { seg: 12, r2: .24 }); q.cyl(0, 1.9, 0, .27, .25, '#e8604c', { seg: 10 }); q.cyl(0, .5, 0, .5, .5, '#8fd3ff', { seg: 12 }); }); } },
    fish: { hop: [0, 0, 1.6], b(p) { water(p, 0, .3, 3, 2.3); for (const s of [-1, 1]) { p.cyl(s * 1.2, 0, -.3, .5, 1.9, '#ffb3c6', { seg: 10 }); p.cone(s * 1.2, 1.9, -.3, .66, 1.1, '#8a5fe0', { seg: 10 }); } p.box(0, 0, -.4, 1.9, 1.5, .9, '#ffd6e0'); p.cyl(0, 1.5, -.4, .55, 1.2, '#ffb3c6', { seg: 10 }); p.cone(0, 2.7, -.4, .75, 1.3, '#4f7fe8', { seg: 10 }); p.box(0, .1, .07, .7, .9, .06, '#5a4a8a'); p.ball(0, 4.05, -.4, .16, '#ffd23f', { seg: 6 }); } },
    frog: { hop: [-.3, .1, .6], b(p) { water(p, 0, 0, 2.4, 1.9); p.cyl(-.2, .1, .5, 1.3, .12, '#4fb63f', { seg: 16 }); p.cyl(-.2, .16, .5, 1.05, .08, '#7ed35f', { seg: 16 }); for (let i = 0; i < 7; i++) p.ball(1.4 + cos(i * .9) * .35, .5, -.8 + sin(i * .9) * .35, .3, '#ff9ec4', { seg: 7, sy: 1.3, sz: .6, ry: -i * .9 }); p.ball(1.4, .6, -.8, .24, '#ffd23f', { seg: 7 }); } },
    bird: { hop: [0, 1.05, .1], b(p) { p.cyl(0, 0, 0, .5, .75, '#9a673c', { seg: 9, r2: .4 }); p.cyl(0, .7, 0, .9, .55, '#b98148', { seg: 14, r2: 1.3 }); p.cyl(0, 1.2, 0, 1.12, .08, '#7d5228', { seg: 14 }); for (let i = 0; i < 14; i++) p.box(cos(i * .45) * 1.15, 1.08 + (i % 3) * .08, sin(i * .45) * 1.15, .9, .13, .13, i % 2 ? '#d9a662' : '#93602f', { ry: -i * .45 + PI / 2 + (i % 2 ? .3 : -.3), rz: i % 2 ? .15 : -.15 }); p.ball(-1.15, .75, .75, .34, '#55b84a', { seg: 7, sy: .4 }); } },
    sheep: { hop: [0, 0, 2.2], b(p) { p.box(0, 0, 0, 3, 1.9, 2, '#e23f3a'); p.roof(0, 1.9, 0, 3.6, 1.4, 2.6, '#7a4a3a'); p.box(0, 0, 1.02, 1.5, 1.5, .08, '#ffffff'); p.box(0, .1, 1.05, 1.25, 1.3, .08, '#7a3028'); for (const s of [-1, 1]) p.box(0, .02, 1.1, .12, 1.7, .05, '#ffffff', { rz: s * .7, flat: 1 }); p.box(0, 2.2, 1.28, .6, .6, .06, '#ffd23f'); } },
    mouse: { an: 1, hop: [-1.5, 0, 1], b(p) { const y = '#ffcf3a'; p.raw(new p.T.CylinderGeometry(2.4, 2.4, 1.3, 9, 1, false, -.5, 1).translate(0, .65, -1.4), 0, 0, 0, 1, 1, 1, y); p.box(-.58, 0, -.35, .1, 1.3, 2.4, '#ffe27a', { ry: -.5 }); p.box(.58, 0, -.35, .1, 1.3, 2.4, '#ffe27a', { ry: .5 }); for (const [x, h, r] of [[-.6, .8, .24], [.1, .45, .3], [.65, .9, .2]]) p.ball(x, h, 1 - Math.abs(x) * .2, r, '#e0a01e', { seg: 8, sz: .3 }); for (const [x, z] of [[0, .3], [.4, -.1], [-.2, -.6]]) p.ball(x, 1.3, z, .2, '#e0a01e', { seg: 7, sy: .2 }); } },
  };
  // ---------- cảnh dưới con đường (toạ độ tính từ giữa sân)
  const CANH = {
    curve(p) { water(p, 0, 1.2, 5, 4.4, .23); for (const [x, z] of [[-2.8, 2.6], [2.4, 3.6], [0, 4.4]]) { p.cyl(x, .25, z, .5, .06, '#55b84a', { seg: 9 }); p.ball(x, .38, z, .2, '#ff9ec4', { seg: 6 }); } },
    hill(p) { for (const [r, c, y] of [[1, '#7ccf62', .23], [.72, '#97dd78', .27]]) p.raw(mem('w', t => new t.CircleGeometry(1, 26).rotateX(-PI / 2)), 0, y, 1.6, 7 * r, 1, 5.6 * r, c, { flat: 1 }); },
    circle(p) { water(p, 0, .35, 3.55, 3.5, .245); p.at(.4, .2, .6, .7, q => { q.ball(0, .3, 0, .5, '#ffffff', { seg: 9, sy: .7, sz: 1.3 }); q.ball(0, .85, .45, .34, '#ffffff', { seg: 9 }); q.ball(0, .8, .8, .15, '#ff8a2b', { seg: 6, sy: .5 }); }); },
    wave(p) { for (let i = 0; i < 9; i++) p.ball(-17 + i * 4.2, .05, (i % 2 ? -1 : 1) * 4.6, .32, i % 3 ? '#ffd9a0' : '#ffb3c6', { seg: 6, sy: .4 }); },
  };
  const PEB = p => { p.cyl(0, 0, 0, .56, .16, '#9c7a4a', { seg: 11 }); p.cyl(0, .07, 0, .48, .16, '#f0d6a8', { seg: 11 }); };
  // vườn hoa nhỏ dựng nghiêng sau ô chọn, trên có một con đường
  const plot = k => p => { const t = .62, zb = -1.7, n = [0, sin(t), cos(t)], up = [cos(t), -sin(t)], H = 3.5, map = d => (x, z) => [x, .35 + (H / 2 - z) * up[0] + n[1] * d, zb + (H / 2 - z) * up[1] + n[2] * d]; p.box(0, .3, zb, 5.2, H, .5, '#5cb84c', { rx: -t }); p.box(0, .42, zb + .06, 4.8, H - .3, .5, '#9ee07c', { rx: -t, flat: 1 }); const l = fit(k, k === 'up' || k === 'down' ? 0 : 3.8, k === 'across' ? 0 : k === 'curve' ? 1.9 : 2.4, 46); ribbon(p, l, .8, INK, map(.42)); ribbon(p, l, .56, '#fff0c9', map(.47)); const a = l[0], q = map(.55)(a[0], a[1]); p.ball(...q, .3, '#ff5d7a', { seg: 8 }); };
  // đám mây nghĩ: con đường trong trí nhớ của bạn thú
  const cloud = k => p => { for (const [x, y, r] of [[0, 0, 2.1], [-2, .1, 1.5], [2, .1, 1.5], [-1.1, .9, 1.5], [1.1, .9, 1.5], [-1.1, -.8, 1.4], [1.1, -.8, 1.4]]) p.ball(x, y, -.6, r, '#ffffff', { seg: 14, sz: .3, flat: 1 }); p.ball(.5, -2.35, -.4, .34, '#ffffff', { seg: 9, flat: 1 }); p.ball(.2, -2.95, -.3, .2, '#ffffff', { seg: 8, flat: 1 }); const l = fit(k, k === 'up' || k === 'down' ? 0 : 3.9, k === 'curve' ? 1.7 : 2.2, 46), map = d => (x, z) => [x, -z + .05, d]; ribbon(p, l, .8, INK, map(.16)); ribbon(p, l, .54, S[k].col, map(.22)); const a = map(.3)(...l[0]); p.ball(...a, .28, '#ffd23f', { seg: 8 }); };

  async function steps(m, lv) {
    const P = C.player, W = C.W, K = C.blocks.park, kx = K.x, kz = K.z + 8, list = ROUND[lv], tele = C.auto && C.auto !== 'walk', note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, NOTE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
    const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, spot = a => { C.pal.spot = a; }, stand = (x, z) => (tele ? (C.tp(x, z), m.nap(20)) : m.walk(x, z));
    const xe = W.traffic, road = v => { W.traffic = v ? xe : []; xe.forEach(c => { if (!v) c.g.visible = false; }); }; m.clean(() => { road(true); spot(null); });
    const ear = f => { const e = C.el.querySelector('.CT-ear'); if (!e) return; e.hidden = !f; e.onclick = f; };

    // ---------- đàn bạn thú: đi theo dấu chân bé, hoặc theo nét đang đi (bé lệch thì đứng chờ)
    const N = 260, tx = new Float32Array(N), tz = new Float32Array(N); let th = 0, tn = 0, last = C.now, way = null, wayS = 0; const line = [], dance = [], shake = [];
    const drop = (x, z) => { th = (th + N - 1) % N; tx[th] = x; tz[th] = z; tn = Math.min(N, tn + 1); };
    const run = (r, x, z, dt, now, i) => { const g = r.g.position, dx = x - g.x, dz = z - g.z, d = hyp(dx, dz), go = d > .25; if (d > 30) { g.x = x; g.z = z; } else if (go) { const s = Math.min(d, Math.max(5, d * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (way && !P.car ? .27 : 0) + (r.k === 'bee' ? .5 + sin(now * 5) * .15 : 0) + (go ? Math.abs(sin(now * 10 + i)) * .4 : 0); r.g.rotation.z = go ? sin(now * 13 + i) * .13 : 0; r.x = g.x; r.z = g.z; };
    const tick = now => {
      const dt = Math.min(.1, now - last), gap0 = P.car ? 4.6 : 2.4; last = now; if (way && !P.car) C.hero.a.root.position.y += .27; if (!tn || hyp(P.x - tx[th], P.z - tz[th]) > .3) drop(P.x, P.z);
      for (let i = 0; i < line.length; i++) {
        const r = line[i]; let need = gap0 + i * 1.8;
        if (way) { const s = wayS - need, l = way.pts, a = l[0], b = l[1]; if (s >= 0) { const q = l[Math.min(l.length - 1, Math.floor(s / way.ds))]; run(r, q.x, q.z, dt, now, i); } else run(r, a.x - (b.x - a.x) / way.ds * -s, a.z - (b.z - a.z) / way.ds * -s, dt, now, i); continue; }
        let j = 0; for (; j < tn - 1 && need > 0; j++) { const a = (th + j) % N, b = (a + 1) % N; need -= hyp(tx[a] - tx[b], tz[a] - tz[b]); } if (need <= 0) { const a = (th + j) % N; run(r, tx[a], tz[a], dt, now, i); }
      }
      for (let i = 0; i < dance.length; i++) { const r = dance[i]; r.g.position.y = r.y0 + Math.abs(sin(now * (r.sp || 4) + i * .8)) * (r.hi || .35); }
      for (let i = 0; i < shake.length; i++) shake[i].g.rotation.z = sin(now * 24) * .12;
    };
    W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
    const settle = r => { for (const l of [line, dance, shake]) { const i = l.indexOf(r); if (i >= 0) l.splice(i, 1); } r.x = r.g.position.x; r.z = r.g.position.z; r.g.rotation.z = 0; r.y0 = r.g.position.y; return r; };
    const born = (k, x, z) => { const r = m.prop(THU[k], x, 0, z, { sr: .8 }); r.k = k; return r; };
    const burst = (x, z, n = 9, y = .4, far = 2.4) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, r = m.prop(p => p.raw(BUD(), 0, 0, 0, .24, .12, .24, PET[i % 6], { flat: 1 }), x, y, z, { shadow: false }); r.move(x + cos(a) * far, -.4, z + sin(a) * far, 800, 2).then(() => r.remove()).catch(() => {}); } };

    // ---------- dựng một nét khổng lồ trên mặt đất
    const lay = k => {
      const s = S[k], b = s.o ? { x: s.o[0], z: s.o[1] } : { x: C.blocks[s.b || 'park'].x, z: C.blocks[s.b || 'park'].z + 8 }, kk = s.K || .024, zz = s.kz || kk, ds = s.car ? .7 : .35, cy = s.car && s.o && k === 'wave' ? 310 : 334, l = even(RAW[k].map(([x, y]) => [(x - 490) * kk, (y - cy) * zz]), ds), w = s.car ? 3.8 : 2.5, n = l.length, A = { k, s, x: b.x, z: b.z, l, ds, w, pts: l.map(a => ({ x: b.x + a[0], z: b.z + a[1] })), all: [] };
      const add = (f, y = 0, o = {}) => { const r = m.prop(f, b.x, y, b.z, { shadow: false, ...o }); A.all.push(r); return r; }; if (CANH[k]) add(CANH[k]);
      const blue = k === 'wave'; add(p => {
        ribbon(p, l, w + .5, INK, flat(.31)); ribbon(p, l, w, blue ? '#a9e4ff' : '#fff0c9', flat(.345)); const at = (i, g, sc, c, y) => { const a = l[Math.max(0, i - 1)], q = l[Math.min(n - 1, i + 1)]; p.raw(g, l[i][0], y, l[i][1], sc, 1, sc, c, { flat: 1, ry: Math.atan2(q[0] - a[0], q[1] - a[1]) }); };
        for (let i = Math.round(2 / ds); i < n - 2 / ds; i += Math.round((s.car ? 3 : 1.7) / ds)) at(i, CHEV(), s.car ? 1.7 : 1.05, blue ? '#2f8fd6' : '#ffa53d', .38);
        if (k === 'curve') for (let i = 1; i < n; i++) { const a = l[i], q = l[i - 1], h = hyp(a[0] / 5, (a[1] - 1.2) / 4.4); if (h < 1 && i % 2) p.box(a[0], .28, a[1], .16, .1, w + .1, '#c98a4b', { ry: -Math.atan2(a[1] - q[1], a[0] - q[0]) }); }
      });
      const paint = m.prop(p => { A.c1 = ribbon(p, l, w - .35, s.col, flat(.415)); }, b.x, 0, b.z, { shadow: false }), hoa = m.prop(p => { A.c2 = hedge(p, l, w / 2 + .1, s.car ? 1.9 : 1.05, s.car ? 1.5 : 1.05); }, b.x, 0, b.z, { shadow: false }); A.all.push(paint, hoa);
      A.show = i => { paint.g.children[0].geometry.setDrawRange(0, i < 1 ? 0 : A.c1[Math.min(n - 1, i)]); hoa.g.children[0].geometry.setDrawRange(0, i < 1 ? 0 : A.c2[Math.min(n - 1, i)]); }; A.show(0);
      const cut = Math.round((s.car ? 3.4 : NHA[s.who].an || k === 'zigzag' ? 2.4 : 1.9) / ds); A.last = n - 1 - cut; const L = A.last * ds, step = L / Math.max(2, Math.round(L / (s.car ? 6 : 3)));
      A.da = range(Math.round(L / step)).map(i => { const j = Math.min(A.last, Math.round((i + 1) * step / ds)), q = A.pts[j], x = q.x, z = q.z, r = m.prop(PEB, x, .34, z, { shadow: false, s: s.car ? 1.5 : 1 }), f = m.prop(p => bloom(p, 0, 0, 1, PET[(i * 5 + 1) % 6], 0, BUD()), x, .43, z, { shadow: false }); f.g.visible = false; A.all.push(r, f); return { j, x, z, r, f, t: 0 }; });
      const e = A.pts[n - 1]; A.nha = m.prop(NHA[s.who].b, e.x, .36, e.z, { sr: 1.6, s: s.car ? 1.35 : 1 }); A.all.push(A.nha); A.e = e; A.clear = () => A.all.splice(0).forEach(r => r.remove()); return A;
    };

    // ---------- đi theo nét. Bé lệch xa thì các bạn đứng chờ, viên sỏi kế tiếp nhấp nháy; chạm viên sỏi thì bé tự đi tới
    let first = true;
    const follow = (A, goc) => {
      const s = A.s, near = s.car ? 3.8 : 2.3, ahead = Math.round((s.car ? 7 : 3.6) / A.ds), pts = A.pts, da = A.da; let i = 0, n = 0, xa = false, idle = C.now, nag = 0, bye = C.auto === 'wrong' ? C.now + .6 : 0, talk = null; const t0 = C.now, big = s.car ? 1.5 : 1;
      const halo = m.prop(p => p.ring(0, 0, 0, 1.05, .16, '#ffd23f', { rx: PI / 2, seg: 18 }), da[0].x, .6, da[0].z, { shadow: false }), nut = m.prop(p => { p.cone(0, 0, 0, .55, .9, '#ff5d7a', { seg: 4, rx: PI }); p.box(0, 0, 0, .34, .7, .34, '#ff5d7a'); }, da[0].x, 2.2, da[0].z, { shadow: false });
      const go = () => C.walkTo(da[n].x, da[n].z, { near: .3 }), tap = () => { G.sfx('tap'); if (n < da.length) go(); }; W.taps = [{ get x() { return da[Math.min(n, da.length - 1)].x; }, get z() { return da[Math.min(n, da.length - 1)].z; }, h: .6, px: 125, fn: tap }, { x: A.e.x, z: A.e.z, h: 1.2, px: 110, fn: tap }];
      way = A; wayS = 0; ear(() => { m.say(EN(s.cue)).catch(() => {}); });
      return m.guard(new Promise(res => {
        const stop = () => { W.ticks.delete(f); res(); }, f = now => {
          if (tele) { const a = now < bye ? { x: pts[0].x + 5, z: pts[0].z + 5 } : pts[Math.min(A.last, i + 1)]; P.x = a.x; P.z = a.z; } else if (C.auto && !P.path && now - t0 > .3) go();
          let best = near, b = i; for (let j = Math.max(0, i - 2); j <= Math.min(A.last, i + ahead); j++) { const d = hyp(pts[j].x - P.x, pts[j].z - P.z); if (d < best) { best = d; b = j; } }
          if (b > i) { i = b; idle = now; A.show(i); wayS = i * A.ds; }
          while (n < da.length && da[n].j <= i + 1) { const d = da[n]; d.r.g.visible = false; d.f.g.visible = true; d.t = now; note(NOTE[Math.min(8, n)], .3); n++; if (first && n === 2) { talk = m.say(T.bloom); talk.catch(() => {}); } }
          for (let j = 0; j < n; j++) { const u = Math.min(1, (now - da[j].t) / .45); da[j].f.g.scale.setScalar((s.car ? 2.1 : 1.45) * (u + sin(u * PI) * .6) + .001); da[j].f.g.rotation.y = u * 3; }
          const lech = hyp(P.x - pts[i].x, P.z - pts[i].z); if (!xa && lech > 13) { xa = true; m.shot(null); C.trailTo(pts[i]); } else if (xa && lech < 7) { xa = false; m.shot(goc); C.trailTo(null); }
          if (n < da.length) { const d = da[n], lac = lech > near + 1 || now - idle > 4 ? 2 : 1; halo.g.position.x = nut.g.position.x = d.x; halo.g.position.z = nut.g.position.z = d.z; halo.g.scale.setScalar(big * (1 + Math.abs(sin(now * 4 * lac)) * .3 * lac)); nut.g.position.y = 2 + Math.abs(sin(now * 4 * lac)) * .6 * lac; d.r.g.scale.setScalar(big * (1 + Math.abs(sin(now * 4 * lac)) * .15 * lac)); }
          if (n >= da.length) return stop(); if (now - idle > 9 && nag < 5 && !G.isSpeaking()) { nag++; idle = now; if (nag < 4) m.say(EN(s.cue)).catch(() => {}); }
        }; W.ticks.add(f); m.clean(stop);
      })).then(async () => { ear(null); W.taps = null; C.halt(); A.show(pts.length); halo.remove(); nut.remove(); if (talk) await talk; first = false; da.forEach(d => { d.f.g.scale.setScalar(s.car ? 2.1 : 1.45); }); return nag < 3; });
    };

    // ---------- trọn một nét: hiện đường, đốm sáng chạy thử, tới chỗ bắt đầu, đi theo nét, bạn thú về nhà
    const VIEW = { up: { y: 0, dist: 47, pitch: 1.02, dz: 1.8 }, wave: { y: 0, dist: 42, pitch: 1, dz: 0 }, circle: { y: 0, dist: 27, pitch: .98, dz: .4 } };
    async function stroke(k, scored) {
      const s = S[k], A = lay(k), v = VIEW[k] || { y: 0, dist: 25, pitch: .98, dz: .4 }, a = A.pts[0]; m.track({ key: k, label: 'Đi theo ' + s.ten }); lock(); if (s.car && s.o) road(false);
      const goc = { x: A.x, z: A.z + v.dz, y: v.y, yaw: 0, dist: v.dist, pitch: v.pitch }; m.shot(goc); if (!P.car) { spot({ x: A.x + (k === 'loop' || k === 'curve' || k === 'hill' ? -10.4 : 10.4), z: A.z + 7 }); }
      const g = m.prop(p => { p.ball(0, .5, 0, .42, '#ffd23f', { seg: 10, flat: 1 }); for (let i = 0; i < 6; i++) p.raw(OCT(), cos(i * 1.047) * .62, .5, sin(i * 1.047) * .62, .2, .2, .2, '#fffbe0', { flat: 1 }); }, a.x, 0, a.z, { shadow: false, s: s.car ? 1.8 : 1.2 });
      const demo = m.tween(2400, u => { const q = A.pts[Math.min(A.last, Math.floor(u * A.last))]; g.g.position.set(q.x, .5 + Math.abs(sin(u * 22)) * .3, q.z); g.g.rotation.y = u * 9; }); demo.catch(() => {});
      if (first) await m.say(T.line); await m.say(EN(s.cue)); await demo; g.remove();
      const mk = m.prop(p => { p.ring(0, .1, 0, 1.3, .2, '#ff5d7a', { rx: PI / 2, seg: 20 }); }, a.x, .46, a.z, { shadow: false, s: s.car ? 1.6 : 1 }); free(); ear(() => { m.say(EN(s.cue)).catch(() => {}); }); await m.go(a, { r: s.car ? 4.2 : 1.9, icon: '🐾' }); mk.remove(); note(440, .25);
      const ok = await follow(A, goc); lock(); if (!ok) G.learn.answer(false); const r = settle(line[0]), H = NHA[s.who], q = { x: A.e.x + H.hop[0] * (s.car ? 1.35 : 1), z: A.e.z + H.hop[2] * (s.car ? 1.35 : 1) }; way = null; tn = 0; if (!P.car) { spot({ x: A.e.x - 5, z: A.e.z + 2.8 }); stand(A.e.x - 2.7, A.e.z + 2.3).catch(() => {}); }
      // bạn thú nhảy vào nhà, hoặc ăn hết món ngon
      const vui = m.good(); vui.catch(() => {}); if (s.car) { m.shot({ x: A.e.x - (k === 'wave' ? 1.5 : 0), z: A.e.z + 1, y: 1.4, yaw: k === 'wave' ? -.55 : 0, dist: 17, pitch: .62 }); } else m.shot({ x: A.e.x * .8 + A.x * .2, z: A.e.z + .8, y: 1, yaw: 0, dist: 14, pitch: .62 }); r.g.rotation.y = 0; await r.move(q.x, H.hop[1] + .3, q.z, 700, 1.8); G.sfx('star'); burst(q.x, q.z, 8); r.g.rotation.y = H.an ? .9 : 0; dance.push(r); r.y0 = r.g.position.y; r.sp = 6; await vui; if (scored) m.score(ok);
      const nom = H.an ? (async () => { const z0 = A.nha.g.scale.x; for (let i = 0; i < 3; i++) { await m.nap(500); G.sfx('pop'); A.nha.g.scale.setScalar(z0 * [.74, .45, .001][i]); r.g.scale.set(1.1 + i * .12, 1 + i * .04, 1.1 + i * .12); } })() : m.nap(300); nom.catch(() => {}); await m.say([EN(s.en), s.vn]); await nom; await m.nap(400); r.sp = 4; A.bye = () => { settle(r).remove(); A.clear(); if (s.car && s.o) road(true); }; m.shot(null); spot(null); return A;
    }

    // ================= mở truyện: các bạn thú lạc chạy tới nối đuôi
    const xa = r => { r.g.rotation.y = -.3; r.y0 = .14; dance.push(r); };
    lock(); m.shot({ x: kx, z: kz + .5, y: 1, yaw: 0, dist: 21, pitch: .62 }); spot({ x: kx - 8.6, z: kz + 6.4 }); const zh = kz + (lv === 3 ? 6.4 : 3.2), thu = list.map((k, i) => born(S[k].who, kx + 15 + i * 2, kz + 1.5)); await stand(kx - 5, zh); P.yaw = PI / 2;
    await Promise.all(thu.map(async (r, i) => { await m.nap(i * 260); r.g.rotation.y = -PI / 2; const x = kx - 1.8 + i * 2.7, x0 = r.x; for (let j = 1; j <= 4; j++) { await r.move(x0 + (x - x0) * j / 4, 0, zh, 300, 1); } G.sfx('pop'); xa(r); }));
    await m.nap(300); thu.forEach(r => { settle(r); line.push(r); }); tn = 0;
    const ngoiXe = async (dich, icon) => { free(); await m.ride('buggy'); await m.go(dich, { icon }); }, xuong = () => { const c = P.car; m.unride(); return c; };
    // chọn con đường giống đường trong trí nhớ của bạn thú, rồi đi trên chính con đường đó
    const chon = async k => {
      const r = settle(line[0]), o = G.shuffle(S[k].far)[0]; lock(); spot({ x: kx + 9, z: kz + 5.6 }); m.shot({ x: kx, z: kz - 3, y: 3.6, yaw: 0, dist: 17, pitch: .3 }); const di = stand(kx, kz + 4.4); await r.move(kx - 5.4, 0, kz - 6.6, 800, 2); r.g.rotation.y = .2; xa(r); r.y0 = .14;
      const may = m.prop(cloud(k), kx, 6, kz - 8.2, { shadow: false }); may.g.scale.setScalar(.01); G.sfx('star'); await m.tween(600, u => may.g.scale.setScalar(.01 + u)); await di; await m.say(T.cloud);
      await m.choose({ key: 'same-' + k, label: 'Tìm đường giống: ' + S[k].ten, at: 'park', gap: 8, shot: { y: 3.5, dist: 21, z: kz - .6, pitch: .36 }, options: [{ ok: true, k, build: plot(k), y: 2.4 }, { ok: false, k: o, build: plot(o), y: 2.4 }], ask: T.same, explain: q => m.say(EN(S[q.k].cue)) });
      lock(); may.remove(); settle(r); line.unshift(r); tn = 0;
    };
    const A = []; const net = async (k, diem = true) => { A.push(await stroke(k, diem)); };
    await net(list[0]);
    if (lv === 1) { await ngoiXe({ x: -24, z: 71 }, '🐝'); await net('up', false); xuong(); free(); await m.go({ x: C.blocks.plaza.x - 6.5, z: C.blocks.plaza.z + 8 }, { icon: '🦆' }); A.forEach(a => a.bye()); await net('down'); }
    else { await ngoiXe(lv === 2 ? { x: -71, z: 119.6 } : { x: C.blocks.fire.x + 9, z: C.blocks.fire.z + 18 }, lv === 2 ? '🐟' : '🐑'); A[0].bye(); await net(list[1]); free(); await m.go({ x: K.x + (lv === 2 ? 24 : -24), z: K.z + 10 }, { icon: '🎡' }); const c = xuong(); if (lv === 2) A[1].bye(); m.nap(2500).then(() => { if (c) c.g.visible = false; }).catch(() => {}); }
    free(); await m.go({ x: kx, z: kz + 3 }, { icon: '🎡' }); const cuoi = list[list.length - 1]; await chon(cuoi); await net(cuoi);

    // ================= kết: nhìn từ trên cao, các nét hoa ghép thành bông hoa biết cười
    lock(); A.forEach(a => a.bye()); m.shot({ x: kx, z: kz + .2, y: 0, yaw: 0, dist: 27, pitch: 1.36 }); spot({ x: kx - 9.4, z: kz + 6 }); const di = stand(kx + 9.4, kz + 6); di.catch(() => {});
    const co = m.prop(p => { p.raw(mem('w', t => new t.CircleGeometry(1, 26).rotateX(-PI / 2)), 0, .3, 0, 5.3, 1, 5.3, '#f5b52e', { flat: 1 }); p.raw(mem('w'), 0, .34, 0, 5, 1, 5, '#fff0a0', { flat: 1 }); }, kx, 0, kz, { shadow: false }); G.sfx('pop'); m.tween(700, u => co.g.scale.set(u + .01, 1, u + .01)).catch(() => {});
    const manh = (l, w, c, hoa) => p => { ribbon(p, l, w + .3, INK, flat(.4)); ribbon(p, l, w, c, flat(.45)); if (hoa) { const h = even(l, 1.05); h.forEach((a, i) => bloom(p, a[0], a[1], .85, PET[(i * 5 + 2) % 6], .48)); } };
    const cung = range(25).map(i => { const u = i / 12 - 1; return [u * 2.7, 1.7 + 1.7 * (1 - u * u)]; }), cho = { up: [-1.8, -1.1, 0, 1.5], down: [1.8, -1.1, 0, 1.5], curve: [0, -4.4, 6.6, 2.2], hill: [0, .3, 2.6, 1.5], zigzag: [0, -4.6, 6.4, 2.4], loop: [0, -5, 5.6, 2.6], circle: [0, 0, 9, 9], spiral: [0, -.1, 1.9, 1.5] };
    const tu = k => { const a = A.find(q => q.k === k), x = a.x - kx || (a.k === cuoi ? 16 : -16), z = a.z - kz, d = hyp(x, z); return [kx + x / d * 24, kz + z / d * 24]; }, bay = async (r, x, z, i) => { await m.nap(i * 450); r.g.visible = true; await r.move(x, 0, z, 1000, 7); note(NOTE[i * 2], .4); burst(x, z, 6, .5, 1.6); };
    const noi = m.say(T.fly); noi.catch(() => {}); await m.nap(500); const mk = { 1: 'across', 2: 'wave' }[lv], ml = mk ? fit(mk, 5, mk === 'wave' ? .9 : 0, 24).slice(0, 25) : range(25).map(i => [(i / 12 - 1) * .3, 2.3]); while (ml.length < 25) ml.push(ml[ml.length - 1].map((v, j) => v + (j ? 0 : .01)));
    const mz = mk ? 2.3 : 0, m0 = ml.map(a => [a[0], a[1] + mz]), mieng = m.prop(manh(m0, .85, '#ff5d7a'), kx, 0, kz, { shadow: false }), dich = new C.Paint(); manh(cung, .85, '#ff5d7a')(dich); const pos = mieng.g.children[0].geometry.attributes.position, p0 = pos.array.slice(), p1 = dich.P;
    const viec = list.filter(k => cho[k]).map((k, i) => { const [x, z, w, h] = cho[k], [ax, az] = tu(k), r = m.prop(manh(fit(k, w, h, k === 'circle' ? 60 : 36), k === 'up' || k === 'down' ? 1.1 : k === 'spiral' || k === 'hill' ? .5 : .75, k === 'up' || k === 'down' ? '#5a3f9e' : k === 'spiral' ? '#ff9f43' : S[k].col, !['up', 'down', 'spiral', 'hill'].includes(k)), ax, 0, az, { shadow: false }); r.g.visible = false; return bay(r, kx + x, kz + z, i); });
    if (mk) { const [ax, az] = tu(mk); mieng.x = ax; mieng.z = az; mieng.g.position.x = ax; mieng.g.position.z = az; mieng.g.visible = false; viec.push(bay(mieng, kx, kz, list.length - 1)); } else mieng.g.visible = false;
    await Promise.all([...viec, noi, di]); P.yaw = 0;
    // bạn thú chạy tới; mức 2, 3 thì hai bạn nằm vào làm hai con mắt
    const ban = list.map(k => born(S[k].who, kx, kz + 12)), CH = lv === 1 ? [[-7.6, -2.6], [7.6, -2.6], [-7.7, 1.6], [7.7, 1.6]] : lv === 2 ? [[-1.9, -1.3], [7.6, 0], [1.9, -1.3]] : [[-1.9, -1.3], [1.9, -1.3], [7.6, 0]], mat2 = i => lv > 1 && Math.abs(CH[i][0]) < 3;
    ban.forEach((r, i) => { r.g.position.x = r.x = kx + Math.sign(CH[i][0]) * 17; r.g.position.z = r.z = kz + CH[i][1]; r.g.scale.setScalar(mat2(i) ? 1.15 : 1.35); }); await Promise.all(ban.map(async (r, i) => { await m.nap(i * 200); await r.move(kx + CH[i][0], .3, kz + CH[i][1] + (mat2(i) ? 1 : 0), 900, 3); r.g.rotation.x = -.95; r.y0 = r.g.position.y; r.hi = .15; dance.push(r); G.sfx('pop'); }));
    // miệng cong lên cười, cánh hoa bung ra, bông hoa cười rung cả sân
    mieng.g.visible = true; G.sfx('win'); const canh = m.prop(p => { for (let i = 0; i < 11; i++) { const a = i * 2 * PI / 11; p.raw(mem('w'), cos(a) * 6.2, .24, sin(a) * 6.2, 2.1, 1, 1.7, INK, { flat: 1, ry: -a }); p.raw(mem('w'), cos(a) * 6.2, .27, sin(a) * 6.2, 1.95, 1, 1.55, i % 2 ? '#ff9ec4' : '#ffb98a', { flat: 1, ry: -a }); } }, kx, 0, kz, { shadow: false }); canh.g.scale.setScalar(.01);
    await m.tween(1100, u => { for (let i = 0; i < p0.length; i++) pos.array[i] = p0[i] + (p1[i] - p0[i]) * u; pos.needsUpdate = true; canh.g.scale.set(u + .01, 1, u + .01); canh.g.rotation.y = (1 - u) * 3; }); mieng.g.children[0].geometry.computeBoundingSphere();
    let cuoiTo = true; const t0 = C.now, rung = now => { const u = now - t0, z = cuoiTo ? 1 + Math.abs(sin(u * 9)) * .09 : 1; canh.g.rotation.y = u * .35; co.g.scale.set(z, 1, z); mieng.g.scale.set(z, 1, z); }; W.ticks.add(rung); m.clean(() => W.ticks.delete(rung));
    ban.forEach(r => { r.hi = 3; r.sp = 5; }); const hi = m.say(T.laugh); hi.catch(() => {}); P.anim = C.pal.anim = 'cheer'; for (let i = 0; i < 6; i++) { note(NOTE[[4, 2, 5, 3, 6, 7][i]], .2); burst(kx + (i % 2 ? 6 : -6), kz + (i - 3) * 1.6, 6, 1, 2.4); await m.nap(300); } await hi; P.anim = 'idle'; C.pal.anim = null; cuoiTo = false; ban.forEach(r => { r.hi = .4; r.sp = 4; });
    await m.say([T.all, T.done]);
    // phần thưởng: vòng hoa đội đầu
    m.carry({ build: p => p.at(0, -.42, 0, 0, v => { v.ring(0, .1, 0, .62, .12, '#4aa84e', { rx: PI / 2, seg: 18 }); for (let i = 0; i < 8; i++) bloom(v, cos(i * PI / 4) * .64, sin(i * PI / 4) * .64, .72, PET[i % 6], .1, BUD()); }) }); m.shot({ x: kx + 6.4, z: kz + 5.4, y: 1.4, yaw: 0, dist: 13, pitch: .5 }); G.sfx('star'); await m.nap(900);
  }

  C.mission({ id: 'c_be_trace', kid: 'bean', thay: 'be_trace', area: 'kn', skill: 'kn.be_toduong', title: 'Người dẫn đường nhí', icon: '🐾', giver: 'npark', levels: 3, total: [4, 4, 4], steps,
    story: h => [`${h} ơi, các bạn thú bị lạc đường về nhà!`, 'Các bạn thú muốn về nhà. Con chỉ đường giúp các bạn nhé.'], end: 'Tặng con vòng hoa này. Cám ơn con nhiều lắm!',
    lines: () => [...Object.values(T), ...Object.values(S).flatMap(s => [EN(s.cue), EN(s.en), s.vn])] });
})();


// Nhiệm vụ Bean: Dấu Hỏi phồng to (thay be_why). Bé là phóng viên nhí của báo thư viện, đi cùng một bạn Dấu Hỏi bay lơ lửng như bóng bay.
// Mỗi chuyện: thấy Teddy bị gì, nghe "Why…?", đi tới nguyên nhân thật, nguyên nhân DIỄN LẠI từ đầu, rồi bé giúp Teddy. Tìm ra một vì sao thì Dấu Hỏi đổi màu và phồng thêm.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  Object.assign(G.learn.SKILLS, { 'en.be_visao': 'Hiểu câu hỏi vì sao (tiếng Anh)' });
  const eyes = (p, y, z, dx, r, x0 = 0) => { for (const s of [-1, 1]) { p.ball(x0 + s * dx, y, z, r, INK, { seg: 8 }); p.ball(x0 + s * dx + r * .3, y + r * .35, z + r * .75, r * .36, '#ffffff', { seg: 5 }); } };
  const smile = (p, y, z, w, c = '#a8434f', x0 = 0) => { for (let i = -2; i < 3; i++) p.ball(x0 + i * w / 4, y + i * i * w * .06, z - abs(i) * .02, w * .13, c, { seg: 5 }); };

  // vẽ bản nhẹ (cầu, trụ ít cạnh hơn) cho vật thu nhỏ
  const lite = (f, k = .5) => p => { const n = o => ({ ...o, seg: Math.max(5, Math.round((o.seg || 12) * k)) }), { ball, cyl, part } = p; p.ball = (x, y, z, r, c, o = {}) => ball.call(p, x, y, z, r, c, n(o)); p.cyl = (x, y, z, r, h, c, o = {}) => cyl.call(p, x, y, z, r, h, c, n(o)); p.part = (x, y, z, d, t) => part.call(p, x, y, z, lite(d, k), t); f(p); };

  // ---------- đồ vật 3D, vẽ quanh gốc, cao 2 tới 4
  const puff = (p, y, s, c) => { for (const [x, dy, z, r] of [[0, .3, 0, .85], [-.85, 0, 0, .65], [.85, 0, 0, .7], [-.4, .1, .4, .6], [.45, .05, .4, .6], [-.35, .55, -.2, .6]]) p.ball(x * s, y + dy * s, z * s, r * s, c, { seg: 10 }); };
  const fall = (p, y, n, w, c) => { for (let k = 0; k < 2; k++) p.part(0, 0, 0, q => { for (let i = 0; i < n; i++) { const a = i * 2.4 + k, r = w * Math.sqrt((i + .6) / n); q.ball(cos(a) * r, (i % 3) * .25, sin(a) * r * .6, .11, c, { seg: 6, sy: 2 }); } }, (g, t) => { const u = (t * 1.3 + k * .5) % 1; g.position.y = .3 + (1 - u) * (y - .7); }); };
  const flakes = (p, n, len, y) => { for (let k = 0; k < 2; k++) p.part(0, 0, 0, q => { for (let i = 0; i < n; i++) { const x = -.9 + (i * .37) % 1.8, h = y + (i * .53) % 1.6; q.ball(x, h, 0, .13, '#ffffff', { seg: 6 }); q.box(x, h - .2, 0, .06, .4, .06, '#d6f0ff'); } }, (g, t) => { const u = (t * .7 + k * .5) % 1; g.position.z = .2 + u * len; g.position.y = sin(t * 3 + k) * .2 - u * .5; g.position.x = u * .5; }); };
  const book = p => p.at(0, .1, 0, 0, q => { for (const s of [-1, 1]) { q.box(s * .8, .45, 0, 1.6, .16, 2, '#4f8fe0', { rz: s * .3, rx: .7 }); q.box(s * .78, .6, .04, 1.45, .2, 1.8, '#fff8e6', { rz: s * .3, rx: .7 }); for (let i = 0; i < 3; i++) q.box(s * .8, .83 - i * .28, -.28 + i * .4, 1, .05, .12, '#8fa3c4', { rz: s * .3, rx: .7 }); } q.box(0, 0, 0, 1.6, .5, 1, '#8a5a34'); });
  const DRAW = {
    rain: (p, st = {}) => { puff(p, 3.5, 1.15, '#8b9dbb'); fall(p, 3.5, st.calm ? 3 : 7, 1, '#3f9cf0'); p.disc(0, 0, 1.3, '#7cc9f5', .3); },
    window: (p, st = {}) => {
      for (const s of [-1, 1]) p.box(s * 1.75, 0, 0, .9, 4.1, .35, '#ffd9a0'); p.box(0, 0, 0, 2.8, 1, .35, '#ffd9a0'); p.box(0, 3.3, 0, 2.8, .8, .35, '#ffd9a0'); p.box(0, 1, -.2, 2.7, 2.4, .08, '#5f95d8', { top: '#a9d4f7' });
      for (const s of [-1, 1]) p.box(s * 1.32, .95, .1, .16, 2.45, .3, '#ffffff'); p.box(0, .88, .2, 3, .18, .6, '#ffffff'); p.box(0, 3.25, .1, 2.8, .16, .3, '#ffffff'); p.cone(0, 4.1, 0, 2.6, .8, '#e8604c', { seg: 4, ry: PI / 4 });
      for (const s of [-1, 1]) p.part(s * 1.25, 1, .28, q => { q.box(-s * .6, 0, 0, 1.2, 2.25, .1, '#ffffff'); q.box(-s * .6, .14, .03, .95, 1.95, .1, '#8fd9ff', { top: '#e6f9ff' }); q.box(-s * .6, 1.05, .08, .95, .1, .06, '#ffffff'); }, (g, t) => { const to = st.shut ? 0 : s * (1.75 + sin(t * 5) * .15); g.rotation.y += (to - g.rotation.y) * .2; });
      if (!st.calm) { const k = p.parts.length; flakes(p, 6, st.len || 2.2, 1.3); p.parts.slice(k).forEach(a => { const f = a.tick; a.tick = (g, t) => { f(g, t); g.visible = !st.shut; }; }); }
    },
    sun: p => { p.ball(0, 2.1, 0, 1.05, '#ffcf24', { seg: 18 }); p.part(0, 2.1, -.1, q => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; q.cone(cos(a) * 1.15, sin(a) * 1.15, 0, .28, .7, '#ff8f1f', { seg: 5, rz: a - PI / 2 }); } }, (g, t) => { g.rotation.z = t * .7; g.scale.setScalar(1 + sin(t * 5) * .05); }); eyes(p, 2.3, .95, .32, .14); smile(p, 1.75, .98, .6); for (const s of [-1, 1]) p.ball(s * .62, 1.9, .8, .17, '#ff9a5c', { seg: 7, sz: .5 }); },
    away: p => p.part(0, 0, 0, q => { q.ball(0, 3.5, 0, .95, '#ff3f55', { seg: 16, sy: 1.15 }); q.cone(0, 2.25, 0, .22, .3, '#ff3f55', { seg: 7 }); q.ball(-.35, 3.95, .7, .2, '#ffd0d6', { seg: 7, sy: 1.5 }); for (let i = 0; i < 9; i++) q.cyl(sin(i * .8) * .13, 2.1 - i * .2, 0, .05, .23, '#ffffff', { seg: 5, rz: -cos(i * .8) * .4 }); }, (g, t) => { g.position.y = .3 + abs(sin(t * 1.5)) * .9; g.rotation.z = sin(t * 1.8) * .1; }),
    mud: p => { for (const [x, z, r] of [[0, 0, 1.35], [-.9, .3, .8], [.95, .2, .85], [.2, -.6, .9]]) p.cyl(x, .1, z, r, .22, '#7a4a28', { seg: 16, r2: r * .85 }); p.disc(0, .1, .9, '#96603a', .36); for (let i = 0; i < 3; i++) p.part(-.6 + i * .6, .3, .3 - i * .3, q => q.ball(0, 0, 0, .3, '#8f5a34', { seg: 9 }), (g, t) => { const u = (t * .9 + i * .33) % 1; g.scale.setScalar(.2 + u); g.position.y = .2 + u * .3; }); for (const [x, y, z, r] of [[-1.2, .3, .7, .22], [1.25, .3, .6, .25], [-.2, .3, 1.15, .2], [.7, .3, -1, .24]]) p.ball(x, y, z, r, '#7a4a28', { seg: 7 }); },
    cat: (p, st = {}) => { const F = '#ff9f43', D = '#d9731f'; p.ball(0, 1.05, -.1, .8, F, { seg: 12, sy: 1.15 }); p.ball(0, .95, .3, .52, '#fff0d6', { seg: 9, sy: 1.1 }); for (const s of [-1, 1]) { p.ball(s * .5, .35, .3, .33, F, { seg: 8, sz: 1.3 }); p.ball(s * .32, .3, .75, .2, '#fff0d6', { seg: 7 }); } for (const y of [1.2, 1.55]) p.box(0, y, -.78, .8, .12, .3, D);
      p.part(.3, .5, -.7, q => { for (let i = 0; i < 6; i++) q.ball(sin(i * .5) * .5, i * .32, -i * .05, .2, i % 2 ? D : F, { seg: 7 }); }, (g, t) => { g.rotation.z = sin(t * 3) * .3 - .2; });
      p.part(0, 1.95, .1, q => { q.ball(0, .4, 0, .72, F, { seg: 14, sy: .9 }); for (const s of [-1, 1]) { q.cone(s * .42, .85, 0, .26, .5, F, { seg: 4, rz: -s * .2 }); q.cone(s * .42, .88, .08, .14, .32, '#ffb3c4', { seg: 4, rz: -s * .2 }); for (const y of [.18, .32]) q.box(s * .62, y, .5, .5, .035, .035, '#ffffff', { rz: s * (y - .25) }); } for (const x of [-.2, 0, .2]) q.box(x, .92, .32, .09, .1, .3, D, { rx: .7 }); q.ball(0, .22, .6, .24, '#fff0d6', { seg: 8, sy: .7 }); q.ball(0, .32, .8, .08, '#ff6f8f', { seg: 6 }); if (st.wide) for (const s of [-1, 1]) q.ball(s * .27, .52, .56, .24, '#ffffff', { seg: 9 }); eyes(q, .52, st.wide ? .74 : .6, .27, .12); }, (g, t) => { g.rotation.z = sin(t * 2) * .1; }); },
    feather: (p, st = {}) => p.part(0, .3, 0, q => { q.cyl(0, 0, 0, .07, 3.6, '#3f9cf0', { seg: 6 }); const n = st.calm ? 8 : 12; for (let i = 0; i < n; i++) { const u = i / (n - 1), w = sin((u * .82 + .15) * PI) * .85; for (const s of [-1, 1]) q.ball(s * w * .5, .85 + u * 2.75, 0, .5 * w + .1, i % 3 === 1 ? '#9bdcff' : '#ffffff', { seg: 7, sy: .5, sz: .25, rz: s * .75 }); } q.ball(0, 3.75, 0, .24, '#9bdcff', { seg: 7, sy: 1.5, sz: .4 }); }, (g, t) => { g.rotation.z = sin(t * 6) * .16; }),
    drum: (p, st = {}) => { p.cyl(0, .1, 0, 1.15, 1.5, '#ff4d5e', { seg: 20 }); for (const y of [.1, 1.45]) p.cyl(0, y, 0, 1.23, .2, '#ffd23f', { seg: 20 }); p.cyl(0, 1.6, 0, 1.1, .08, '#fff8ea', { seg: 20, flat: 1 }); for (let i = 0; i < 12; i++) p.cyl(cos(i * PI / 6) * 1.16, .3, sin(i * PI / 6) * 1.16, .05, 1.2, '#ffffff', { seg: 5, rz: i % 2 ? .18 : -.18 }); for (const s of [-1, 1]) p.part(s * 1.1, 2.7, .2, q => { q.cyl(-s * .75, -.55, 0, .09, 1.3, '#c98a4b', { seg: 6, rz: -s * 1.05 }); q.ball(-s * .8, -.6, 0, .24, '#fff3df', { seg: 8 }); }, (g, t) => { g.visible = !st.quiet; g.rotation.z = s * abs(sin(t * 7 + (s > 0 ? PI / 2 : 0))) * -.5; }); },
    cake: p => { p.cyl(0, 0, 0, 1.4, .12, '#ffffff', { seg: 20 }); p.cyl(0, .12, 0, 1.2, .95, '#ffb3d0', { seg: 20 }); p.cyl(0, 1, 0, 1.24, .22, '#ffffff', { seg: 20 }); p.cyl(0, 1.2, 0, .78, .75, '#fff0c9', { seg: 16 }); p.cyl(0, 1.85, 0, .82, .2, '#ff7fae', { seg: 16 }); for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * 1, 1.32, sin(i * .9) * 1, .17, '#ff3f55', { seg: 7 }); p.cyl(0, 2, 0, .1, .6, '#5fc9f3', { seg: 7 }); p.ball(0, 2.75, 0, .16, '#ffb300', { seg: 7, sy: 1.5 }); },
    book, apple: p => { p.ball(-.28, 1.15, 0, 1.05, '#f0353f', { seg: 14 }); p.ball(.28, 1.15, 0, 1.05, '#f0353f', { seg: 14 }); p.cyl(0, 2, 0, .1, .65, '#6b4a2b', { seg: 6, rz: -.2 }); p.ball(.55, 2.4, 0, .42, '#5dbb46', { seg: 8, sy: .4, sz: .6, rz: .4 }); p.ball(-.65, 1.6, .72, .2, '#ffb9bd', { seg: 7, sy: 1.5 }); },
    snow: p => { p.ball(0, .85, 0, 1, '#ffffff', { seg: 14 }); p.ball(0, 2.25, 0, .7, '#ffffff', { seg: 13 }); p.cyl(0, 1.62, 0, .66, .24, '#ff4d5e', { seg: 14 }); p.box(.35, 1.05, .8, .24, .7, .16, '#ff4d5e'); eyes(p, 2.4, .62, .24, .09); p.cone(0, 2.2, .62, .13, .6, '#ff8f1f', { seg: 7, rx: PI / 2 }); p.cyl(0, 2.78, 0, .72, .09, '#4a3c86', { seg: 14 }); p.cyl(0, 2.85, 0, .48, .6, '#4a3c86', { seg: 14 }); for (const y of [.8, 1.2]) p.ball(0, y, .98, .09, INK, { seg: 6 }); for (const s of [-1, 1]) p.cyl(s * .85, 1.2, 0, .06, 1, '#7a5236', { seg: 5, rz: -s * 1.1 }); },
    moon: p => { for (let i = 0; i < 13; i++) { const a = PI * .3 + i * PI * 1.4 / 12, r = .16 + sin(i / 12 * PI) * .42; p.ball(.35 + cos(a) * 1.15, 1.8 + sin(a) * 1.15, 0, r, '#ffe27a', { seg: 9, sz: .55 }); } eyes(p, 2.05, .32, .17, .09, -.72); smile(p, 1.65, .34, .32, '#a8434f', -.7); for (const [x, y] of [[.95, 2.35], [.75, 1.45]]) for (const rz of [0, PI / 4]) p.box(x, y - .21, 0, .42, .42, .12, '#ffffff', { rz }); },
    bed: p => { p.box(0, .35, 0, 1.9, .45, 2.5, '#c98a4b'); p.box(0, 0, -1.25, 2.1, 2.1, .2, '#c98a4b'); p.box(0, 0, 1.25, 2.1, 1, .2, '#c98a4b'); p.soft(0, .75, 0, 1.8, .4, 2.3, '#ffffff', { b: .15 }); p.soft(0, 1.05, -.8, 1.3, .35, .65, '#fff3a8', { b: .15 }); p.soft(0, .85, .4, 1.95, .42, 1.6, '#6fa8ff', { b: .15 }); },
    fish: p => { p.ball(-.15, 1.4, 0, 1.05, '#ff9d2e', { seg: 14, sy: .72, sz: .5 }); for (const s of [-1, 1]) p.ball(1.15, 1.4 + s * .34, 0, .48, '#ff6f3c', { seg: 8, sy: .55, sz: .3, rz: s * .8 }); p.ball(-.1, 2.1, 0, .4, '#ff6f3c', { seg: 7, sy: .7, sz: .3 }); p.box(.1, .85, .1, .2, 1.1, .9, '#ffffff'); p.ball(-.72, 1.55, .4, .19, '#ffffff', { seg: 8 }); p.ball(-.76, 1.56, .55, .1, INK, { seg: 6 }); },
    key: p => { p.ring(0, 2.3, 0, .68, .24, '#ffc21f', { seg: 18 }); p.cyl(0, .2, 0, .2, 1.5, '#ffc21f', { seg: 8 }); for (const y of [.25, .75]) p.box(.4, y, 0, .65, .28, .28, '#ffc21f'); },
  };
  const NO = { sun: 'the sun', cake: 'a cake', book: 'a book', apple: 'an apple', snow: 'a snowman', moon: 'the moon', bed: 'a bed', fish: 'a fish', key: 'a key' }, that = k => EN(`That's ${NO[k]}.`);

  // ---------- đồ giúp
  const roll = (c, c2) => p => { for (const s of [-1, 0, 1]) p.cyl(s * .62, .55, 0, .55, .62, s ? c : c2, { seg: 14, rz: PI / 2 }); p.cyl(1.3, .55, 0, .3, .05, '#ffffff', { seg: 12, rz: PI / 2 }); };
  const cone = (c, s = 1) => p => { p.cyl(0, 0, 0, .1, 1.7 * s, '#d99a50', { r2: .62, seg: 14 }); if (!c) return; p.ball(0, 1.95, 0, .78, c, { seg: 14 }); for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .58, 1.68, sin(i * .9) * .58, .23, c, { seg: 7 }); p.ball(0, 2.75, 0, .24, '#ff3344', { seg: 8 }); };
  const melted = p => { p.ball(.12, 1.8, 0, .85, '#ffa6cb', { seg: 14, sy: .42, rz: -.18 }); for (const [x, z, h] of [[-.55, .35, .6], [.05, .7, .85], [.7, .35, .75]]) { p.cyl(x, 1.75 - h, z, .1, h, '#ffa6cb', { seg: 7, r2: .16 }); p.ball(x, 1.75 - h, z, .15, '#ffa6cb', { seg: 7, sy: 1.3 }); } p.ball(1, .3, .55, .24, '#ff3344', { seg: 8 }); p.disc(0, .3, 1.35, '#ffa6cb', .1); p.part(.1, 0, .62, q => q.ball(0, 0, 0, .15, '#ffa6cb', { seg: 7, sy: 1.4 }), (g, t) => { g.position.y = 1.2 - ((t * .8) % 1) * 1.1; }); };
  const bird = st => p => { const B = '#3f9cf0'; p.ball(0, .85, 0, .72, B, { seg: 12, sz: 1.15 }); p.ball(0, .72, .3, .5, '#ffffff', { seg: 9 }); p.ball(0, 1.6, .35, .52, B, { seg: 12 }); p.cone(0, 1.55, .8, .15, .42, '#ff9f1f', { seg: 6, rx: PI / 2 }); eyes(p, 1.72, .76, .22, .1); p.box(0, .8, -1, .5, .12, .7, '#2f7fd0', { rx: .4 }); for (const s of [-1, 1]) { p.cyl(s * .22, 0, .1, .05, .3, '#ff9f1f', { seg: 5 }); p.part(s * .6, 1.05, 0, q => q.ball(s * .45, 0, -.1, .55, '#2f7fd0', { seg: 8, sy: .22, sz: .7 }), (g, t) => { g.rotation.z = st.fly ? sin(t * 22) * .9 : -s * 1.1; }); } };
  const shower = st => p => { p.disc(0, 0, 1.7, '#bfe6f7', .12); p.ring(0, .12, 0, 1.65, .1, '#ffffff', { rx: PI / 2 }); p.cyl(0, 0, -1.5, .13, 5.5, '#c3cbdb', { seg: 8 }); p.box(0, 5.4, -.75, .22, .22, 1.7, '#c3cbdb'); p.cyl(0, 5, 0, .9, .45, '#8fa0b8', { r2: .3, seg: 16 }); const k = p.parts.length; fall(p, 5.1, 9, .95, '#5bb8f5'); p.parts.slice(k).forEach(a => { const f = a.tick; a.tick = (g, t) => { f(g, t); g.visible = !!st.on; }; }); };
  const basket = p => { p.cyl(0, 0, 0, 1.25, .5, '#b9793a', { r2: 1.5, seg: 18 }); p.cyl(0, .42, 0, 1.3, .12, '#fff3df', { seg: 18 }); p.ring(0, .5, 0, 1.45, .15, '#d99a50', { rx: PI / 2 }); };
  const nap = p => { const F = '#ff9f43', D = '#d9731f'; p.ball(.15, .95, -.1, .95, F, { seg: 12, sy: .62, sx: 1 }); for (const x of [0, .35, .7]) p.box(x, 1.38 - x * x * .35, -.1, .12, .12, .9, D); p.ball(-.62, 1.05, .45, .58, F, { seg: 12, sy: .85 }); for (const s of [-1, 1]) { p.cone(-.62 + s * .34, 1.42, .4, .2, .4, F, { seg: 4 }); p.box(-.62 + s * .22, 1.08, .98, .22, .06, .06, INK); } p.ball(-.62, .95, 1.02, .07, '#ff6f8f', { seg: 6 }); for (let i = 0; i < 6; i++) p.ball(.95 - i * .28, .75, .75 + sin(i * .6) * .15, .17, i % 2 ? D : F, { seg: 7 }); };
  const zzz = p => p.part(0, 0, 0, q => { for (let i = 0; i < 3; i++) q.at(i * .5, i * .65, 0, 0, z => { z.box(0, .5, 0, .5, .1, .1, '#6f7bd9'); z.box(0, 0, 0, .5, .1, .1, '#6f7bd9'); z.box(0, .04, 0, .1, .6, .1, '#6f7bd9', { rz: -.7 }); }, .7 + i * .2); }, (g, t) => { g.position.y = sin(t * 2) * .2; });
  const CUBE = ['#ff5a5a', '#ffd23f', '#4fb7f5', '#6cc94f'], cube = c => p => { p.soft(0, 0, 0, 1.25, 1.25, 1.25, c, { b: .16 }); p.ball(0, .62, .56, .3, '#ffffff', { seg: 9, sz: .35 }); };

  // ---------- triệu chứng gắn lên người Teddy (Teddy cao khoảng 3,4)
  const SPOT = [[-.5, 3, .5], [.55, 2.8, .5], [-.35, 1.5, .68], [.4, 1.1, .68], [.05, 3.45, .35], [-.75, 2.4, .3], [.12, .8, .75], [.72, 1.7, .2]];
  const SYM = {
    wet: p => { p.disc(0, 0, 1.4, '#7cc9f5', .1); for (const [x, y, z] of SPOT) p.ball(x, y, z, .15, '#3f9cf0', { seg: 7, sy: 1.6 }); fall(p, 2.6, 6, 1, '#3f9cf0'); },
    cold: p => { p.ball(0, 3.38, 0, .62, '#eaf8ff', { seg: 12, sy: .5 }); for (const x of [-.4, -.13, .15, .42]) p.cone(x, 3.3, .6, .09, .42, '#bfe9ff', { seg: 5, rx: PI }); p.ball(0, 2.64, .92, .13, '#58a8ff', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .5, 2.5, .62, .16, '#9fd3ff', { seg: 7, sz: .5 }); flakes(p, 4, .8, 1.4); },
    sad: p => { for (const s of [-1, 1]) p.part(s * .33, 2.5, .8, q => q.ball(0, 0, 0, .13, '#3f9cf0', { seg: 7, sy: 1.6 }), (g, t) => { const u = (t * .7 + (s > 0 ? .5 : 0)) % 1; g.position.y = 2.6 - u * 1.4; g.position.z = .78 + u * .2; }); },
    dirty: p => { for (const [x, y, z] of SPOT) { p.ball(x, y, z, .27, '#6f4122', { seg: 8, sz: .6 }); p.ball(x + .2, y - .14, z, .14, '#6f4122', { seg: 6 }); } p.disc(0, 0, 1.1, '#7a4a28', .1); },
  };
  const wrap = c => p => { p.cyl(0, .35, -.05, 1.02, 1.65, c, { r2: .72, seg: 16 }); p.ring(0, 1.98, 0, .66, .16, '#ffffff', { rx: PI / 2 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .7) * .92, .8 + (i % 3) * .4, sin(i * .7) * .92 - .05, .15, '#ffe27a', { seg: 6 }); };

  // ---------- bạn Dấu Hỏi: thân trắng để tô màu bằng vật liệu riêng, mặt và đôi giày để riêng
  const markBody = (n, g) => p => { for (let i = 0; i < n; i++) { const a = PI * 1.03 - i * PI * 1.42 / (n - 1); p.ball(cos(a) * .82, 2.5 + sin(a) * .82, 0, .43, '#ffffff', { seg: g }); } p.ball(.2, 1.55, 0, .41, '#ffffff', { seg: g }); if (n > 7) p.ball(0, 1.22, 0, .4, '#ffffff', { seg: g }); p.ball(0, .42, 0, .46, '#ffffff', { seg: g }); };
  const markFace = k => p => { for (const s of [-1, 1]) { p.ball(s * .27, 3.42, .36, .23, '#ffffff', { seg: k ? 6 : 8 }); if (k) { p.box(s * .26, 3.3, .56, .2, .26, .08, INK); p.box(s * .27, -.16, .14, .42, .24, .6, '#ff5d5d'); continue; } p.ball(s * .26, 3.42, .54, .12, INK, { seg: 7 }); p.ball(s * .26 + .05, 3.48, .64, .04, '#ffffff', { seg: 5 }); p.ball(s * .27, -.05, .14, .24, '#ff5d5d', { seg: 6, sy: .6, sz: 1.3 }); } if (!k) for (const x of [-1, 0, 1]) p.ball(x * .09, 3.06 + abs(x) * .04, .44, .055, '#8a2f4a', { seg: 5 }); };

  // khoá: [hỏi en, vi], [vì en, vi], nguyên nhân, thứ không thể là nguyên nhân, giúp, xong (câu của trò cũ)
  const Q = {
    wet: [['Why is Teddy wet?', 'Vì sao Teddy bị ướt?'], ['Because it is raining!', 'Vì trời mưa.'], 'rain', ['sun', 'cake', 'book'], "Let's dry Teddy!", 'All dry!'],
    cold: [['Why is Teddy cold?', 'Vì sao Teddy bị lạnh?'], ['Because the window is open!', 'Vì cửa sổ đang mở.'], 'window', ['sun', 'book', 'cake'], 'A blanket for Teddy!', 'So warm!'],
    melt: [['Why is the ice cream melting?', 'Vì sao kem bị chảy?'], ['Because the sun is hot!', 'Vì trời nắng nóng.'], 'sun', ['snow', 'moon', 'book'], 'A new one for Teddy!', 'Yum, yum!'],
    sad: [['Why is Teddy sad?', 'Vì sao Teddy buồn?'], ['Because the balloon flew away!', 'Vì bóng bay bay mất rồi.'], 'away', ['cake', 'apple', 'sun'], 'The bird can help!', 'Here it is!'],
    dirty: [['Why is Teddy dirty?', 'Vì sao Teddy lấm bẩn?'], ['Because Teddy jumped in the mud!', 'Vì Teddy nhảy vào vũng bùn.'], 'mud', ['book', 'sun', 'bed'], "Let's wash Teddy!", 'All clean!'],
    tower: [['Why did the tower fall?', 'Vì sao tháp bị đổ?'], ['Because the cat jumped on it!', 'Vì mèo nhảy vào tháp.'], 'cat', ['fish', 'moon', 'cake'], "Let's build it again!", 'Up, up, up!'],
    laugh: [['Why is Teddy laughing?', 'Vì sao Teddy cười?'], ['Because the feather tickles!', 'Vì lông vũ làm Teddy nhột.'], 'feather', ['key', 'apple', 'bed'], 'Tickle Teddy again!', 'Tickle, tickle!'],
    awake: [['Why did the cat wake up?', 'Vì sao mèo thức giấc?'], ['Because the drum is loud!', 'Vì tiếng trống to quá.'], 'drum', ['book', 'apple'], "Shh! Let's be quiet!", 'Good night, cat!'],
  };
  const T = {
    car: 'Con lên xe nhé.', big: EN('Why is it so big?'), inside: EN('Because babies are inside!'), now: EN('Now we know why!'),
  };
  const HUE = ['#8f7bff', '#ffb01f', '#ff5fa2', '#23c4a4'], BABY = ['#ff5a5a', '#ffb01f', '#6cc94f', '#4fb7f5', '#ff7fc0'];

  C.mission({ id: 'c_be_why', thay: 'be_why', kid: 'bean', area: 'en', skill: 'en.be_visao', title: 'Dấu Hỏi phồng to', icon: '❓', giver: 'nlibrary', levels: 1, total: 3,
    story: ['Con làm phóng viên nhí cho báo thư viện nhé!', 'Đây là bạn Dấu Hỏi. Bạn ấy đi cùng con đó.'], end: 'Bean hay hỏi vì sao, giỏi quá!',
    steps: async m => {
      const P = C.player, B = C.blocks, THREE = window.THREE, bot = () => C.auto && C.auto !== 'walk'; let dead = false, O = { x: B.library.x, z: B.library.z + 8 }; m.clean(() => { dead = true; });
      const at = (x, z) => ({ x: O.x + x, z: O.z + z }), put = (f, x, z, o = {}) => m.prop(f, O.x + x, o.y || 0, O.z + z, o);
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, bum = a => { C.pal.spot = a; };
      const cam = (x, z, dist, y = 2.2, pitch = .42) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch }), stand = (x, z) => { const q = at(x, z); if (bot()) { C.tp(q.x, q.z); return m.nap(20); } return m.walk(q.x, q.z); };
      const later = (ms, f) => setTimeout(() => { if (!dead) f(); }, ms), note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a), quiet = p => { p.catch(() => {}); return p; };
      const giggle = () => [0, 110, 220, 330].forEach((t, i) => later(t, () => note(620 + (i % 2) * 180, .1, 'triangle', .2, 900 + i * 60)));

      // ---- Teddy: gấu bông đeo nơ đỏ, đồ gắn lên người thì đi theo
      const holder = new THREE.Group(), fur = '#c98a4b', v = C.villager({ kind: 'bear', color: fur, top: fur, bottom: fur, belly: '#ffe9c4', shoes: '#a86f38', s: 1.32, extraBody: p => { for (const s of [-1, 1]) p.cone(s * .3, 1.36, .52, .17, .32, '#ff4d5e', { seg: 7, rz: s * PI / 2 }); p.ball(0, 1.36, .54, .1, '#ffd23f', { seg: 7 }); } }), worn = new Set();
      const td = { x: 0, z: 0, yaw: 0, y: 0, mood: 'idle', follow: false }; holder.add(v.g); C.scene.add(holder); C.shadow(holder, 1.2); m.clean(() => { C.scene.remove(holder); C.unshadow(holder); holder.traverse(o => o.geometry && o.geometry.dispose()); });
      const wear = f => { const p = new C.Paint(); f(p); const g = p.mesh(), r = { g, parts: p.parts, off() { if (worn.delete(r)) { holder.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); } } }; holder.add(g); worn.add(r); return r; };
      const tedAt = (x, z) => { const q = at(x, z); td.x = q.x; td.z = q.z; }, tedTo = (x, z, ms = 700, arc = 0) => { const a = td.x, b = td.z, q = at(x, z); return m.tween(ms, u => { td.x = a + (q.x - a) * u; td.z = b + (q.z - b) * u; td.y = sin(u * PI) * arc; }); };
      const POSE = { cold: 'idle', sad: 'idle', sob: 'idle', laugh: 'cheer', oh: 'idle', ears: 'idle' };

      // ---- Dấu Hỏi: bay cạnh bé như bóng bay; mk.park là chỗ đậu lúc diễn cảnh
      const paint = f => { const p = new C.Paint(); f(p); return p.mesh(); }, GEO = [markBody(11, 8), markFace(0), markBody(6, 6), markFace(1), markBody(11, 7)].map(f => paint(f).children[0].geometry), mats = [];
      const mark = (c, k = 0) => { const g = new THREE.Group(), mat = C.mat().clone(); mat.color.set(c); mats.push(mat); g.add(new THREE.Mesh(GEO[k], mat), new THREE.Mesh(GEO[k + 1], C.mat())); C.scene.add(g); C.shadow(g, .7); m.clean(() => { C.scene.remove(g); C.unshadow(g); }); return { g, mat }; };
      m.clean(() => { GEO.forEach(g => g.dispose()); mats.forEach(k => k.dispose()); });
      const mk = { ...mark(HUE[0]), x: P.x - 2, y: 2.6, z: P.z, s: .1, to: .62, park: null, joy: 0, shake: 0 }, kids = [], string = m.prop(p => p.cyl(0, 0, 0, .035, 1, '#ffffff', { seg: 5 }), P.x, 0, P.z, { shadow: false }), up = new THREE.Vector3(0, 1, 0), d3 = new THREE.Vector3();
      const cheerMark = i => { mk.joy = C.now + 2.2; mk.mat.color.set(HUE[i]); mk.to = [.62, .82, 1.05, 1.35][i]; G.sfx('star'); giggle(); };
      let fly = null, last = C.now;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t;
        // Teddy
        let go = false; if (td.follow) { const dx = P.x - td.x, dz = P.z - td.z, d = Math.hypot(dx, dz); if (d > 2.6) { const s = Math.min(d - 2.5, Math.max(4, d * 2) * dt); td.x += dx / d * s; td.z += dz / d * s; td.yaw = Math.atan2(dx, dz); go = true; } }
        const M = td.mood, J = v.J; v.pose(go ? 'walk' : POSE[M] || M, t); let sx = 0, y = td.y, rz = 0;
        if (!go) {
          if (M === 'cold') { sx = sin(t * 42) * .06; J.armL.rotation.x = J.armR.rotation.x = -1.35; J.armL.rotation.z = -.5; J.armR.rotation.z = .5; J.head.rotation.x = .12; }
          if (M === 'sad' || M === 'sob') { J.head.rotation.x = .28; J.head.rotation.z = sin(t * 1.6) * .1; J.armL.rotation.x = J.armR.rotation.x = -.15; }
          if (M === 'laugh') { rz = sin(t * 9) * .16; J.head.rotation.x = -.25; J.head.rotation.z = sin(t * 11) * .16; }
          if (M === 'oh') { J.armL.rotation.x = J.armR.rotation.x = -2.15; J.armL.rotation.z = -.3; J.armR.rotation.z = .3; J.head.rotation.z = sin(t * 6) * .12; J.head.rotation.x = .1; }
          if (M === 'ears') { J.armL.rotation.x = J.armR.rotation.x = -2.5; J.armL.rotation.z = .1; J.armR.rotation.z = -.1; J.head.rotation.x = .22; J.head.rotation.z = sin(t * 5) * .12; }
        }
        holder.position.set(td.x + sx, .14 + y, td.z); holder.rotation.set(0, td.yaw, rz); for (const w of worn) for (const a of w.parts) a.tick && a.tick(a.g, t);
        // Dấu Hỏi
        const q = mk.park || { x: P.x - (P.car ? 0 : 2.3), y: P.car ? 4.4 : 2.3, z: P.z - (P.car ? .6 : .2) }, k = 1 - Math.exp(-dt * (mk.park ? 5 : 7)); if (Math.hypot(q.x - mk.x, q.z - mk.z) > 30) { mk.x = q.x; mk.z = q.z; }
        if (!mk.own) { mk.x += (q.x - mk.x) * k; mk.y += (q.y - mk.y) * k; mk.z += (q.z - mk.z) * k; } mk.s += (mk.to - mk.s) * (1 - Math.exp(-dt * 4));
        const j = t < mk.joy, h = j ? abs(sin(t * 9)) * .6 : mk.y > 1 ? sin(t * 2.2) * .18 : 0, w = j ? 1 + sin(t * 18) * .09 : 1; mk.g.position.set(mk.x + (mk.shake ? sin(t * 38) * mk.shake : 0), mk.y + h, mk.z); mk.g.scale.set(mk.s * (2 - w), mk.s * w, mk.s); mk.g.rotation.z = j ? sin(t * 12) * .25 : sin(t * 1.7) * .09; mk.g.rotation.y = sin(t * 1.1) * .2;
        kids.forEach((b, i) => { b.g.position.set(b.x, .3 + b.y + (b.hop ? abs(sin(t * 7 + i * .9)) * .7 : 0), b.z); b.g.rotation.z = b.hop ? sin(t * 9 + i) * .16 : b.spin || 0; b.g.rotation.y = b.yaw || 0; });
        // bay qua phố: cả hai anh em nắm dây
        if (fly) { C.hero.a.root.position.y = .14 + fly.y; C.hero.a.root.rotation.z = sin(t * 2.4) * .12; const r = C.pal.a.root; C.pal.x = P.x + 1.5; C.pal.z = P.z + .2; r.position.set(C.pal.x, fly.y - .25, C.pal.z); r.rotation.set(0, P.yaw, sin(t * 2.4 + 1) * .16); }
        // sợi dây nối tay bé với Dấu Hỏi
        const hx = P.x - .5, hy = (fly ? fly.y + 2 : P.lift || 0) + (P.car ? 2 : 1.1), g = string.g; g.visible = !mk.park && !mk.own; if (g.visible) { d3.set(mk.x - hx, mk.y + h - hy, mk.z - P.z); const L = Math.max(.1, d3.length()); g.position.set(hx, hy, P.z); g.quaternion.setFromUnitVectors(up, d3.normalize()); g.scale.set(1, L, 1); }
      };
      C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); C.hero.a.root.rotation.z = 0; C.pal.a.root.rotation.z = 0; if (fly) C.pushOut(P, .7); fly = null; bum(null); });

      // ---------- từng chuyện: see() dựng cảnh ban đầu; replay(cx, cz) diễn lại từ đầu; help(side) bé giúp. X: đồ của cảnh, dọn khi sang chuyện khác
      let X = [], sym = null; const keep = r => { X.push(r); return r; }, drop = r => { if (r) { r.remove(); X = X.filter(a => a !== r); } }, sy = k => { if (sym) sym.off(); sym = k ? wear(SYM[k]) : null; };
      const grab = async (f, x, z, s = 1) => { const r = keep(put(f, x, z, { s })), q = at(x, z); free(); await m.go(q, { r: 2, icon: '✋' }); r.remove(); G.sfx('pop'); m.carry({ build: p => p.at(0, 0, 0, 0, f, s * .85) }); }, bring = async () => { await m.go({ x: td.x, z: td.z }, { r: 2.9, icon: '🧸' }); lock(); m.carry(null); P.yaw = Math.atan2(td.x - P.x, td.z - P.z); };
      const S = {};
      S.wet = { see() { sy('wet'); td.mood = 'sob'; noise(.6, 2600, .14); },
        async replay(cx, cz) { sy(null); td.mood = 'wave'; const r = S.c = keep(put(DRAW.rain, cx, cz)); await m.nap(500); await r.move(td.x, .35, td.z, 1000, .5); for (let i = 0; i < 3; i++) { noise(.5, 2600, .16); if (!i) { sy('wet'); td.mood = 'oh'; } await m.nap(420); } td.mood = 'sob'; },
        async help(s) { const c = S.c; c.move(td.x - s * 16, 3, td.z - 2, 1600).then(() => drop(c)).catch(() => {}); await grab(roll('#4fd0b5', '#ffffff'), s * 7, 1.4); await bring(); const w = wear(wrap('#4fd0b5')); for (let i = 0; i < 4; i++) { noise(.15, 900, .2); await m.tween(260, u => { td.yaw = sin(u * PI) * (i % 2 ? -.7 : .7); }); if (i === 1) sy(null); } td.yaw = 0; w.off(); td.mood = 'cheer'; } };
      S.cold = { see() { sy('cold'); td.mood = 'cold'; noise(.9, 500, .2); },
        async replay(cx, cz) { sy(null); td.mood = 'wave'; const st = S.st = { shut: true, len: 4.6 }; const r = S.c = keep(put(p => DRAW.window(p, st), cx, cz)); await m.nap(300); await r.move(O.x + cx * .62, 0, O.z - 5.2, 700); r.g.rotation.y = cx > 0 ? -.55 : .55; await m.nap(300); st.shut = false; noise(1.2, 520, .26); await m.nap(700); sy('cold'); td.mood = 'cold'; await m.nap(900); },
        async help(s) { await grab(roll('#ff7f5c', '#ffe27a'), s * 7, 1.4); await bring(); S.st.shut = true; note(220, .12, 'triangle', .25, 140); wear(wrap('#ff7f5c')); await m.nap(350); sy(null); td.mood = 'cheer'; } };
      S.melt = { see() { tedAt(-1.6, -3.2); td.mood = 'sad'; S.k = keep(put(cone(null), 1.3, -2.9)); S.m = keep(put(melted, 1.3, -2.9, { shadow: false })); note(500, .4, 'sine', .15, 260); },
        async replay(cx, cz) { drop(S.m); drop(S.k); const ice = S.k = keep(put(cone('#ffa6cb'), 1.3, -2.9)); td.mood = 'cheer'; const r = S.c = keep(put(DRAW.sun, cx, cz)); await m.nap(400); await r.move(O.x + 2.9, 3, O.z - 4.6, 1000, 1); for (let i = 0; i < 3; i++) { later(i * 350, () => note(500 + i * 90, .3, 'sine', .14, 700 + i * 90)); } td.mood = 'oh'; await m.tween(1100, u => ice.g.scale.set(1 + u * .15, 1 - u * .3, 1 + u * .15)); drop(ice); S.k = keep(put(cone(null), 1.3, -2.9)); S.m = keep(put(melted, 1.3, -2.9, { shadow: false })); G.sfx('pop'); td.mood = 'sad'; await m.nap(400); },
        async help(s) { await grab(cone('#ffa6cb'), s * 7, 1.4, .8); await bring(); const c = S.c; keep(put(p => puff(p, 5.4, 1.5, '#ffffff'), 2.9, -3.5, { shadow: false })); c.move(c.x, 2.6, c.z, 300).catch(() => {}); drop(S.m); drop(S.k); keep(put(cone('#ffa6cb'), 1.3, -2.9)); G.sfx('pop'); td.mood = 'cheer'; } };
      S.sad = { see() { sy('sad'); td.mood = 'sad'; note(420, .7, 'sine', .15, 220); },
        async replay(cx, cz) { sy(null); td.mood = 'wave'; const r = S.c = keep(put(DRAW.away, cx, cz, { shadow: false })); await r.move(td.x + 1.1, 0, td.z + .3, 700, .5); await m.nap(500); note(350, 1.4, 'sine', .18, 1100); td.mood = 'oh'; await r.move(td.x + 3.4, 2.7, td.z - .6, 1300); sy('sad'); td.mood = 'sad'; await m.nap(300); },
        async help(s) { const st = {}, b = keep(put(bird(st), s * 6.6, 1.2, { ry: -s * .4, s: 1.1 })), c = S.c; [1200, 1500, 1300].forEach((f, i) => later(i * 200, () => note(f, .12, 'sine', .16, f * 1.25))); free(); await m.go({ x: b.x, z: b.z }, { r: 2.2, icon: '✋' }); lock(); st.fly = 1; P.yaw = PI; [1200, 1500, 1300].forEach((f, i) => later(i * 200, () => note(f, .12, 'sine', .16, f * 1.25))); await b.move(c.x - .9, 3.6, c.z + .3, 900, 1); await Promise.all([b.move(td.x + .5, .6, td.z + 1.5, 1000), c.move(td.x + 1.3, 0, td.z + .4, 1000)]); b.move(td.x + 2.9, 0, td.z + 1.6, 500, .6).then(() => { st.fly = 0; }).catch(() => {}); sy(null); td.mood = 'cheer'; } };
      S.dirty = { see() { sy('dirty'); td.mood = 'oh'; noise(.3, 420, .25); },
        async replay(cx, cz) { sy(null); td.mood = 'cheer'; keep(put(DRAW.mud, cx, cz, { s: 1.15, shadow: false })); const far = cx * .72; for (let i = 0; i < 3; i++) { await tedTo(cx + (i === 1 ? .5 : 0), cz + .2, i ? 480 : 800, 1.7); noise(.25, 420, .3); if (i === 1) sy('dirty'); for (let k = 0; k < 5; k++) { const a = k * 1.25 + i, b = m.prop(p => p.ball(0, 0, 0, .24, '#7a4a28', { seg: 6 }), td.x, .3, td.z, { shadow: false }); b.move(td.x + cos(a) * 2.4, 0, td.z + sin(a) * 1.8, 480, 1.5).then(() => b.remove()).catch(() => {}); } await m.nap(150); } td.mood = 'oh'; await tedTo(far, cz + 2.6, 600, .7); },
        async help(s) { const st = {}, w = keep(put(shower(st), -Math.sign(td.x - O.x) * 6.4, .6)); td.mood = 'wave'; free(); await m.go({ x: td.x, z: td.z }, { r: 2.6, icon: '🧸' }); td.follow = true; G.sfx('pop'); await m.go({ x: w.x, z: w.z + 1.6 }, { r: 2.2, icon: '🚿' }); lock(); td.follow = false; td.yaw = 0; P.yaw = PI; await Promise.all([tedTo(w.x - O.x, w.z - O.z, 600, .6), stand(w.x - O.x - Math.sign(w.x - O.x) * 3, 2.4)]); P.yaw = Math.atan2(td.x - P.x, td.z - P.z); st.on = 1; td.mood = 'laugh'; for (let i = 0; i < 3; i++) { noise(.6, 3000, .16); await m.nap(550); if (i === 1) sy(null); } st.on = 0; td.mood = 'cheer'; } };
      S.tower = { spot: [[1.4, -3.2], [5.6, .8], [-5.4, .4], [3.2, 2.6]], see() { tedAt(-1.6, -3.4); td.mood = 'oh'; S.b = CUBE.map((c, i) => { const r = keep(put(cube(c), ...S.tower.spot[i])); r.g.rotation.y = i * .7; return r; }); [300, 240, 180, 120].forEach((f, i) => later(i * 120, () => note(f, .1, 'square', .16, 90))); },
        up(i, ms, arc = 1) { const r = S.b[i], a = r.g.rotation.y; return Promise.all([r.move(O.x + 1.4, i * 1.25, O.z - 3.2, ms, arc), m.tween(ms, u => { r.g.rotation.y = a * (1 - u); })]); },
        async replay(cx, cz) { td.mood = 'cheer'; await Promise.all(S.b.map((_, i) => S.tower.up(i, 600 + i * 120))); const r = S.c = keep(put(DRAW.cat, cx, cz)); await m.nap(500); note(300, .3, 'triangle', .22, 700); await r.move(O.x + 1.4, 4.9, O.z - 3.2, 750, 1.8); td.mood = 'oh'; [220, 180, 150, 110].forEach((f, i) => later(i * 110, () => note(f, .1, 'square', .2, 80))); await Promise.all([...S.b.map((b, i) => b.move(O.x + S.tower.spot[i][0], 0, O.z + S.tower.spot[i][1], 700, i ? 1.2 : 0)), r.move(O.x + 3.6, 0, O.z - 4.4, 750, .5)]); S.b.forEach((b, i) => { b.g.rotation.y = i * .7; }); await m.nap(200); },
        async help() { free(); for (let i = 1; i < 4; i++) { const b = S.b[i]; await m.go({ x: b.x, z: b.z }, { r: 2, icon: '✋' }); note(330 * (1 + i * .25), .14, 'triangle', .25); quiet(S.tower.up(i, 700, 2.4)); await m.nap(500); } lock(); await m.nap(300); td.mood = 'cheer'; S.b.forEach((b, i) => { b.g.rotation.y = 0; }); } };
      S.laugh = { see() { td.mood = 'laugh'; giggle(); },
        async replay(cx, cz) { td.mood = 'idle'; const r = S.c = keep(put(DRAW.feather, cx, cz)); await m.nap(400); const s = Math.sign(cx); await r.move(td.x + s * 1.5, .3, td.z + .6, 800, .8); td.mood = 'laugh'; for (let i = 0; i < 4; i++) { giggle(); await r.move(td.x + s * (i % 2 ? 1.5 : 1), .3 + (i % 2) * .5, td.z + .7, 330); } },
        async help(s) { const c = S.c; await c.move(O.x + s * 6.6, 0, O.z + 1.4, 600, 2); drop(c); td.mood = 'idle'; await grab(DRAW.feather, s * 6.6, 1.4, .9); await bring(); const r = keep(m.prop(DRAW.feather, P.x, 1, P.z, { s: .8, shadow: false })); td.mood = 'laugh'; for (let i = 0; i < 4; i++) { giggle(); await r.move(td.x + (i % 2 ? .9 : -.9), .5, td.z + 1.1, 280); } C.pal.anim = 'cheer'; } };
      S.awake = { see() { tedAt(-2, -3.4); td.mood = 'idle'; keep(put(basket, 1.5, -3)); S.k = keep(put(nap, 1.5, -3, { y: .35, shadow: false })); S.z = keep(put(zzz, 1.9, -3, { y: 2.6, shadow: false })); },
        now() { drop(S.k); drop(S.z); S.k = keep(put(p => DRAW.cat(p, { wide: true }), 1.5, -3, { y: .35, shadow: false })); quiet(S.k.move(S.k.x, .35, S.k.z, 450, 1.6)); td.mood = 'oh'; note(700, .35, 'sawtooth', .07, 480); },
        async replay(cx, cz) { drop(S.k); S.n = keep(put(nap, 1.5, -3, { y: .35, shadow: false })); S.z = keep(put(zzz, 1.9, -3, { y: 2.6, shadow: false })); td.mood = 'idle'; const st = S.st = { quiet: true }, r = S.c = keep(put(p => DRAW.drum(p, st), cx, cz)); await m.nap(900); st.quiet = false; td.mood = 'ears'; for (let i = 0; i < 4; i++) { note(130, .16, 'square', .24, 70); noise(.06, 400, .2); if (i === 1) { drop(S.n); drop(S.z); S.k = keep(put(p => DRAW.cat(p, { wide: true }), 1.5, -3, { y: .35, shadow: false })); quiet(S.k.move(S.k.x, .35, S.k.z, 500, 2)); } r.move(r.x, 0, r.z, 240, .35).catch(() => {}); await m.nap(320); } },
        async help(s) { const c = S.c, q = { x: c.x, z: c.z + .6 }, e = Math.sign(c.x - O.x) || s; free(); await m.go(q, { r: 2.2, icon: '✋' }); S.st.quiet = true; td.mood = 'idle'; drop(c); G.sfx('pop'); m.carry({ build: p => p.at(0, 0, 0, 0, a => DRAW.drum(a, { quiet: true }), .8) }); await m.go(at(e * 8, 3.4), { r: 2, icon: '🤫' }); lock(); m.carry(null); keep(put(p => { DRAW.drum(p, { quiet: true }); p.soft(0, 1.65, 0, 2.2, .6, 2.2, '#9fb8ff', { b: .25 }); }, e * 9.6, 2.2)); P.yaw = -e * PI / 2; await m.nap(300); drop(S.k); keep(put(nap, 1.5, -3, { y: .35, shadow: false })); keep(put(zzz, 1.9, -3, { y: 2.6, shadow: false })); [520, 440, 390].forEach((f, i) => later(i * 280, () => note(f, .3, 'sine', .15))); td.mood = 'idle'; } };

      const deck = []; { const all = G.shuffle(Object.keys(S)); for (const k of all) if (deck.length < 3) deck.push(k); }
      const scene = k => { X.forEach(r => r.remove()); X = []; sy(null); [...worn].forEach(w => w.off()); td.yaw = 0; td.y = 0; td.follow = false; tedAt(0, -3.2); S[k].see(); };
      const tell = async (k, i) => {
        const [ask, why, by, no, help, done] = Q[k], bad = pick(no), item = (id, ok) => ({ ok, k: id, y: 3.4, build: p => p.at(0, .25, -.75, 0, () => lite(DRAW[id], .78)(p)) });
        lock(); mk.park = { ...at(-3.7, -3.4), y: 1.6 }; bum(at(6.6, .6)); cam(0, -2.6, 12.5, 2, .3); await Promise.all([stand(4.4, -.4).then(() => { P.yaw = Math.atan2(td.x - P.x, td.z - P.z); }), m.nap(1300), m.nap(550).then(() => S[k].now && S[k].now())]); mk.park = { ...at(-8.6, -3.6), y: 2.4 }; bum(at(5.4, 4.6));
        await m.choose({ key: k, at: { ...O }, label: ask[1].replace('?', ''), gap: 10.4, shot: { z: O.z - 1.2, y: 1.9, dist: 18.5, pitch: .42 }, options: [item(by, true), item(bad, false)], ask: [EN(ask[0]), ask[1]], explain: o => that(o.k) });
        // nguyên nhân diễn lại từ đầu
        const cx = m._last.x - O.x, cz = -4; lock(); bum(at(4.6, 5)); cam(0, -1.4, 16.5, 2.4, .36); quiet(stand(0, 4.6).then(() => { P.yaw = PI; })); cheerMark(i + 1);
        await Promise.all([quiet(S[k].replay(cx, cz)), quiet(m.nap(500).then(() => m.say([EN(why[0]), why[1]])))]);
        // bé giúp
        cam(0, -.6, 19, 2, .46); bum(null); const talk = quiet(m.say(EN(help))); await m.nap(500); await S[k].help(cx > 0 ? -1 : 1); await talk;
        lock(); mk.joy = C.now + 2.4; giggle(); G.sfx('correct'); P.anim = 'cheer'; C.pal.anim = 'cheer'; await Promise.all([m.say(EN(done)), m.nap(1200)]); P.anim = 'idle'; C.pal.anim = null; if (td.mood === 'laugh') td.mood = 'cheer'; mk.park = null; bum(null); m.shot(null); free();
      };

      // ---------- chuyện 1 ngay sân thư viện
      G.sfx('star'); giggle(); mk.joy = C.now + 1.5; scene(deck[0]); await m.go(at(0, 4.4), { icon: '🧸' }); await tell(deck[0], 0);

      // ---------- lái xe sang Nhà Của Con: chuyện 2
      const H = B.home; let set = false; const next = () => { if (set) return; set = true; O = { x: H.x, z: H.z + 8 }; scene(deck[1]); };
      await m.ride('buggy', { say: T.car }); await m.rings([{ x: 24, z: -21 }], { ry: PI / 4 }); next(); await m.rings([{ x: 24, z: 6 }]); await m.rings([{ x: 43, z: 21.2 }], { ry: PI / 2 }); const xe = P.car; m.unride();
      await m.go(at(0, 4.4), { icon: '🧸' }); await tell(deck[1], 1);

      // ---------- Dấu Hỏi to như bóng bay lớn, nhấc cả hai anh em bay qua mái nhà tới Quảng Trường
      const Z = B.plaza; mk.park = { ...at(0, 2.6), y: 3 }; mk.joy = C.now + 1.2; await m.go(at(0, 2.6), { r: 1.9, icon: '🎈' }); lock(); mk.joy = C.now + 1; note(300, 1.2, 'sine', .2, 900); await stand(0, 3); P.yaw = 0; const x0 = P.x, z0 = P.z, z1 = Z.z + 15, sh = { x: x0, z: z0, y: 4.4, yaw: 0, dist: 18, pitch: .28 }; m.shot(sh);
      mk.park = null; mk.own = true; mk.to = 1.35; fly = { y: 0 }; P.anim = 'cheer'; C.pal.anim = 'cheer'; const hang = () => { mk.x = P.x + .75; mk.y = fly.y + 3; mk.z = P.z - .3; }, a0 = { x: mk.x, y: mk.y, z: mk.z };
      await m.tween(500, u => { if (!fly) return; mk.x = a0.x + (P.x + .75 - a0.x) * u; mk.y = a0.y + (3 - a0.y) * u; mk.z = a0.z + (P.z - .3 - a0.z) * u; });
      let moved = false; for (let i = 0; i < 6; i++) later(750 * i, () => fly && note(500 + i * 70, .5, 'sine', .12, 700 + i * 70));
      await m.tween(5000, u => { if (!fly) return; const w = Math.max(0, Math.min(1, (u - .1) / .8)); fly.y = Math.min(1, u / .14, (1 - u) / .14) * 6.5; P.x = x0 + (Z.x - x0) * w; P.z = z0 + (z1 - z0) * w; hang(); sh.x = P.x; sh.z = P.z; sh.y = fly.y * .85 + 4.4; sh.dist = 18 + fly.y * .5; if (u > .55 && !moved) { moved = true; O = { x: Z.x, z: Z.z + 8 }; scene(deck[2]); } });
      fly = null; mk.own = false; mk.to = 1.05; P.anim = 'idle'; C.pal.anim = null; C.hero.a.root.rotation.z = 0; C.tp(Z.x, z1); G.sfx('pop'); if (xe) { C.scene.remove(xe.g); C.W.garage = C.W.garage.filter(c => c !== xe); }   // xe để ở Nhà Của Con không dùng nữa, cất đi cho nhẹ máy
      O = { x: Z.x, z: Z.z + 8 }; if (!moved) scene(deck[2]); m.shot(null); free(); await m.go(at(0, 1.6), { icon: '🧸' }); await tell(deck[2], 2);

      // ---------- trò đùa cuối: Dấu Hỏi phồng quá to, chạm vào thì nó cười nhảy đi, rồi "bụp": cả đàn dấu hỏi con!
      lock(); X.forEach(r => r.remove()); X = []; [...worn].forEach(w => w.off()); sym = null; td.mood = 'oh'; quiet(tedTo(-7.6, -3.4, 700, .8)); cam(0, -1, 21, 3.6, .34); bum(at(3, 6)); quiet(stand(0, 5.4).then(() => { P.yaw = PI; })); mk.park = { ...at(0, -2.4), y: .32 };
      await m.nap(400); for (const s of [1.5, 1.85, 2.2]) { mk.to = s; mk.shake = (s - 1.2) * .1; note(180 * s, .5, 'sine', .22, 330 * s); await m.nap(380); } quiet(m.say(T.big)); await m.nap(500);
      for (const [i, q] of [[6.4, -1], [-5.4, .6]].entries()) { free(); await m.go({ x: mk.park.x, z: mk.park.z + 1 }, { r: 3.1, icon: '❓' }); lock(); mk.joy = C.now + 1; giggle(); await m.nap(250); mk.to = 2.35 + i * .15; mk.own = true; const a = { x: mk.x, z: mk.z }, b = at(...q); await m.tween(750, u => { mk.x = a.x + (b.x - a.x) * u; mk.z = a.z + (b.z - a.z) * u; mk.y = .32 + sin(u * PI) * 3; }); mk.park = { ...b, y: .32 }; mk.own = false; noise(.12, 300, .3); }
      free(); await m.go({ x: mk.park.x, z: mk.park.z + 1 }, { r: 3.1, icon: '❓' }); lock(); bum(at(6, 5)); quiet(stand(0, 5.6).then(() => { P.yaw = PI; })); mk.park = { ...at(0, -2.6), y: .32 }; mk.shake = .22; note(200, .9, 'sawtooth', .1, 900); await m.nap(800);
      G.sfx('pop'); noise(.3, 900, .4); G.burst(innerWidth / 2, innerHeight * .4); mk.g.children[0].geometry = GEO[4]; mk.shake = 0; mk.to = 1.05; mk.s = 1.05; mk.joy = C.now + 3; const lay = [[-5.6, .8], [-3.2, 1.8], [2.4, .8], [4.6, 1.7], [6.8, .6]];
      BABY.forEach((c, i) => { const b = { ...mark(c, 2), x: mk.x, y: 1.5, z: mk.z }; b.g.scale.setScalar(.46); kids.push(b); const q = at(...lay[i]), x = b.x, z = b.z; m.tween(900 + i * 90, u => { b.x = x + (q.x - x) * u; b.z = z + (q.z - z) * u; b.y = 1.5 * (1 - u) + sin(u * PI) * 4.5; b.spin = u * PI * 2; }).then(() => { b.hop = true; b.y = 0; note(700 + i * 90, .1, 'triangle', .16, 1000 + i * 90); }).catch(() => {}); }); td.mood = 'laugh';
      await m.nap(500); await m.say(T.inside); BABY.forEach((_, i) => later(i * 130, () => note(800 + (i * 170) % 500, .16, 'triangle', .16, 1500)));

      // ---------- phần thưởng: tờ báo khổng lồ, trên kệ là ba chuyện con vừa tìm ra; bé được đội mũ phóng viên
      const icons = deck.map(k => Q[k][2]), paper = put(p => {
        p.box(0, .3, -.2, 10.4, 6.5, .3, '#fff8e6'); for (const s of [-1, 1]) p.cyl(s * 5.3, 0, -.2, .28, 7.3, '#c98a4b', { seg: 8 }); p.box(0, 6.6, -.2, 10.8, .3, .4, '#c98a4b'); p.sign(0, 5.2, .02, 'BÁO THƯ VIỆN', { w: 8, h: 1.2, bg: 'none', board: false }); p.box(0, 5, 0, 9.4, .08, .06, INK); p.soft(0, 1.4, .8, 10, .28, 2, '#ff8a5c', { b: .1 });
        for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) p.box((i - 1) * 3.2, .55 + j * .4, 0, 2.4 - j * .5, .14, .05, '#b9b0a0');
      }, 0, -5.4, { y: -8, shadow: false }), mini = icons.map((k, i) => put(lite(p => DRAW[k](p, { quiet: true, calm: true })), (i - 1) * 3.2, -4.6, { y: -6.3, s: .7, shadow: false }));
      mk.park = { ...at(-6.8, -4.2), y: .32 }; quiet(tedTo(7.4, -3.6, 700, 1)); kids.forEach((b, i) => { const x = b.x, z = b.z, q = at([-7.4, -4.8, 4.2, 6.4, 8.6][i], .9 + (i % 2) * .5); m.tween(700, u => { b.x = x + (q.x - x) * u; b.z = z + (q.z - z) * u; }).catch(() => {}); });
      cam(0, -2.4, 19.5, 3.3, .3); noise(.9, 700, .2); await Promise.all([paper.move(paper.x, 0, paper.z, 1100), ...mini.map(r => r.move(r.x, 1.7, r.z, 1100))]); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); const hat = p => { p.cyl(0, 0, 0, 1.05, .1, '#8a5a34', { seg: 18 }); p.cyl(0, .1, 0, .66, .62, '#a8713f', { r2: .56, seg: 16 }); p.cyl(0, .1, 0, .69, .18, '#ff4d5e', { seg: 16 }); p.box(.42, .16, .6, .42, .6, .06, '#ffffff', { ry: .5, rz: -.15 }); p.ball(.44, .52, .66, .12, '#ffb01f', { seg: 7 }); }, gift = put(hat, 0, 1.2, { s: 1.5 });
      free(); await m.go(at(0, 1.2), { r: 2, icon: '🎁' }); lock(); gift.remove(); G.sfx('star'); m.carry({ build: hat }); P.yaw = 0;
      td.mood = 'cheer'; mk.joy = C.now + 4; P.anim = 'cheer'; C.pal.anim = 'cheer'; await Promise.all([m.say(T.now), m.nap(1800)]); P.anim = 'idle'; C.pal.anim = null;
    },
    lines: () => [...Object.values(T), ...Object.values(Q).flatMap(q => [EN(q[0][0]), q[0][1], EN(q[1][0]), q[1][1], EN(q[4]), EN(q[5])]), ...Object.keys(NO).map(that)] });
})();


// Nhiệm vụ "Cây đậu thần và đám mây trốn tìm" (thay bài Vườn Đậu Thần): gieo ba hạt vào chậu thuỷ tinh to bằng ngôi nhà nhỏ, nhìn xuyên đất thấy rễ, xách nước ao về tưới,
// rủ Mây ra trường chơi trốn tìm cho nắng vào, mỗi đêm cây lớn một bước ngay trước mắt, vẽ cây vào sổ khổng lồ, rồi cưỡi mây lên ngắm hoa cao hơn mái nhà
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', G1 = '#5cc54a', G2 = '#7ad860', STEM = '#4aa84e', SOIL = '#8a5a3b', PINK = '#ff8fbd', WATER = '#4db8f5', ROOT = '#fff3da', BEAN = '#f6dca6';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- câu của bài cũ (nguyên văn, đã có giọng)
  const CU = {
    hello: h => `Chào ${h}! Đây là Vườn Đậu Thần.`, sow: 'Hôm nay mình gieo hạt đậu nhé!', drop: 'Con thả ba hạt đậu vào lỗ nhé.', grew: 'Ồ! Cây đậu lớn hơn hôm qua rồi!', drank: 'Cây uống nước rồi!', sunIn: 'Nắng vào rồi! Cây thích nắng lắm.',
    pic: 'Hình con chọn:', mission: 'Con gieo hạt đậu thật vào cốc và mỗi ngày vẽ cây nhé!', end: 'Con chăm cây giỏi quá!', pair: 'Con chọn hình có đủ hai thứ cây cần nhé.',
    need: 'Cây cần nước, nắng và đất để lớn.', toy: 'Kẹo và đồ chơi là của bạn nhỏ, cây không cần đâu.', re: 'Rễ mọc xuống dưới đất.', reHut: 'Rễ giúp cây hút nước.', hat: 'Hạt đậu nằm trong đất, uống nước rồi nảy mầm.', la: 'Lá xanh giúp cây hứng nắng.',
    heoQ: 'Nếu không tưới nước, cây sẽ thế nào?', heo: 'Không có nước, cây bị héo.', moiNgay: 'Mình phải tưới cây mỗi ngày nhé.', cuaMinh: 'Còn cây của mình:',
    that: 'Đây là hạt kỳ diệu. Cây thật phải lớn nhiều ngày cơ.', cho: 'Con mang tới đúng chỗ nhé.', truoc: 'Con nghĩ xem chuyện nào xảy ra trước nhé.',       // ba câu này đã có trong game (city_m_trongcay, khung, trò cũ)
  };
  const STAGE = ['Hạt đậu đang ngủ trong đất.', 'Hạt đậu mọc rễ nhỏ xuống đất.', 'Cây có mầm nhỏ nhô lên.', 'Cây có hai lá non.', 'Cây lớn, có nhiều lá.', 'Cây ra hoa và có quả đậu!'];
  const STAGEQ = ['Hình nào hạt đậu chưa mọc rễ?', 'Hình nào hạt đậu có rễ rồi, mà chưa có mầm?', 'Hình nào cây mới có mầm, chưa có lá?', 'Hình nào cây mới có hai lá non?', 'Hình nào cây có nhiều lá, mà chưa có hoa?', 'Hình nào cây có hoa và quả đậu?'];
  const CLUE = ['Con nhìn dưới đất nè, chỉ có hạt, chưa có rễ trắng.', 'Con nhìn dưới đất nè, rễ trắng mọc ra rồi, mà trên mặt đất chưa có gì.', 'Con nhìn trên mặt đất nè, có mầm xanh cong cong, chưa có lá.', 'Con đếm lá trên cây nè: một, hai.', 'Con nhìn khắp cây nè, nhiều lá lắm, mà chưa có hoa.', 'Con nhìn trên ngọn cây nè, có hoa màu hồng và quả đậu xanh.'];
  const STAGELB = ['Hạt đậu chưa mọc rễ', 'Hạt đậu mọc rễ', 'Cây có mầm nhỏ', 'Cây có hai lá non', 'Cây lớn, nhiều lá', 'Cây ra hoa, có quả'], NEAR = [[1, 2], [0, 2], [1, 3], [2, 4], [3, 5], [4, 3]];
  // ---------- câu mới
  const T = {
    vai: 'Hôm nay con là người chăm cây đậu thần.', gieo: 'Con đào lỗ, thả hạt, rồi lấp đất nhé.', lo: 'Phải có lỗ trước đã con.', ao: 'Con xách xô ra ao múc nước nhé.', tuoi: 'Con mang nước về tưới cây nhé.',
    ve: 'Con vẽ cây vào sổ cho giống cây thật nhé.', sua: 'Mây vẽ sai rồi. Con sửa cho giống cây thật nhé.', k_re: 'Con chưa vẽ rễ.', k_than: 'Con chưa vẽ thân cây.', k_la: 'Con chưa vẽ lá.', t_than: 'Cây chưa mọc lên khỏi đất đâu.', t_la: 'Cây chưa có lá đâu.', t_hoa: 'Cây chưa có hoa đâu.',
    can: 'Thứ cây cần thì con mang tới chậu.', ro: 'Thứ của bạn nhỏ thì con bỏ vào rổ.',
    che: 'Ơ, Mây che hết nắng của cây rồi!', choi: 'Tớ muốn chơi trốn tìm cơ!', ru: 'Con rủ Mây ra Trường Vui chơi nhé.', tim: 'Mây trốn ở đâu nhỉ? Con tìm nhé.', ra: 'Hi hi, cậu tìm ra tớ rồi! Vui quá!', ve2: 'Con về xem cây có nắng chưa nhé.',
    duoi: 'Phần ở dưới đất thì con mang tới đống đất.', tren: 'Phần mọc ở trên thì con mang tới thân cây.', ngon: 'Hoa và quả mọc ở trên cây, không ở dưới đất.',
    hai: 'Con hái hết quả đậu xanh nhé.', hoa: 'Đây là bông hoa, chưa phải quả.', moi: 'Trong quả đậu có hạt đậu mới.',
    thieu: 'Mỗi cây đang thiếu một thứ.', x_nuoc: 'Cây này héo vì khô, nó cần nước.', x_nang: 'Mây che cây này, nó cần nắng.', x_dat: 'Hạt này nằm trên đá, nó cần đất.',
    mai: 'Cây được chăm đủ. Ngày mai cây sẽ ra sao?', buoc: 'Cây lớn từng bước một thôi con.', dao: 'Mây đổi chỗ hai chậu cây rồi!', doi: 'Con xếp lại từ bé đến lớn nhé.', haiChau: 'Con đi tới hai chậu đứng sai nhé.', cho: 'Chậu này đứng chưa đúng chỗ.',
    mua: 'Để tớ tưới mưa cho cây nhé!', len: 'Mời cậu lên mây ngắm hoa nhé!',
  };

  // ---------- cọ nhỏ: đoạn thẳng nối hai điểm, chiếc lá
  const seg = (p, x1, y1, x2, y2, z, r, c) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { rz: -Math.atan2(x2 - x1, y2 - y1), seg: 7, flat: 1 });
  const line = (p, pts, z, r, c) => { for (let i = 1; i < pts.length; i++) { seg(p, ...pts[i - 1], ...pts[i], z, r, c); p.ball(pts[i][0], pts[i][1], z, r, c, { seg: 7, flat: 1 }); } };
  const leaf = (p, x, y, z, r, a, c = G1) => { p.ball(x + cos(a) * r, y + sin(a) * r, z, r, c, { seg: 10, sy: .5, sz: .26, rz: a, flat: 1 }); seg(p, x, y, x + cos(a) * r * 1.7, y + sin(a) * r * 1.7, z + r * .24, r * .05, '#3d8f22'); };
  // khúc cung tròn mập: thân hạt đậu, quả đậu
  const arc = (p, x, y, z, R, t, th, mid, c, sz = .8) => p.raw(new p.T.TorusGeometry(R, t, 8, 9, th), x, y, z, 1, 1, sz, c, { rz: mid - th / 2 });
  // hạt đậu cong như quả thận, chỗ lõm có mắt hạt
  const bean = (p, x, y, z, r, a = 0) => { const R = r * .75, up = PI / 2 + a, cx = x - cos(up) * R * .8, cy = y - sin(up) * R * .8; for (const [k, w, c] of [[.62, 0, '#6b4322'], [.54, .16, BEAN]]) { arc(p, cx, cy, z + w * r, R, r * k, 1.3, up, c); for (const s of [-1, 1]) p.ball(cx + cos(up + s * .65) * R, cy + sin(up + s * .65) * R, z + w * r, r * k, c, { seg: 10, sz: .8 }); } p.ball(cx + cos(up) * R * .62, cy + sin(up) * R * .62, z + r * .5, r * .17, '#a9632f', { seg: 7, sy: .55, sz: .6, rz: a }); };
  const flower = (p, x, y, z, r) => { for (let i = 0; i < 5; i++) p.ball(x + cos(i * 1.257 + .3) * r * .62, y + sin(i * 1.257 + .3) * r * .62, z, r * .5, PINK, { seg: 8, sz: .4 }); p.ball(x, y, z + r * .16, r * .34, '#ffd23f', { seg: 8 }); };
  const pod = (p, x, y, z, h) => { const R = h * .8, t = h * .13, cx = x + R * .95, cy = y - h * .52, e = (u, k = R) => [cx - cos(u) * k, cy + sin(u) * k]; arc(p, cx, cy, z, R, t, 1.1, PI, '#6fc23c'); for (const [u, d] of [[.55, 1], [-.55, -1]]) { const [a, b] = e(u); p.cone(a, b, z, t, h * .2, '#6fc23c', { seg: 8, rz: d > 0 ? -.62 : PI + .62 }); } for (let i = 0; i < 4; i++) { const [a, b] = e(.45 - i * .3); p.ball(a, b, z + t * .5, t * .82, '#a6e86b', { seg: 8, sz: .8 }); } const [a, b] = e(.75); p.cyl(a, b, z, t * .3, h * .12, STEM, { seg: 5, rz: -.7 }); };

  // ---------- chậu cây. Toạ độ của chậu to: rộng 7, đất cao 3, kính cao 3.5, sâu 3; mặt cắt nhìn từ phía nam
  const PW = 7, PH = 3, PD = 3, SY = 1.75, FZ = PD / 2, SX = [-2.1, 0, 2.1];
  const frame = (p, k = 1) => {                                          // đất, viền kính
    const c = '#d9f6ff', e = .13 * k; p.box(0, 0, 0, PW + .5, .16, PD + .7, '#9fdcf2'); for (const s of [-1, 1]) for (const z of [-1, 1]) p.box(s * (PW / 2 + .2), 0, z * (PD / 2 + .28), e * 1.5, 3.6, e * 1.5, c, { flat: 1 });
    for (const z of [-1, 1]) p.box(0, 3.5, z * (PD / 2 + .28), PW + .6, e * 1.5, e * 1.5, c, { flat: 1 }); for (const s of [-1, 1]) p.box(s * (PW / 2 + .2), 3.5, 0, e * 1.5, e * 1.5, PD + .6, c, { flat: 1 });
  };
  const soil = (p, c = SOIL) => { p.box(0, .14, 0, PW, PH - .14, PD, c); p.box(0, PH - .02, 0, PW, .1, PD, c === SOIL ? '#a06a45' : c, { flat: 1 }); for (const [x, y, r] of [[-3, .7, .16], [-1.1, .5, .12], [1.1, .55, .15], [3, 1.1, .13], [-3.1, 2.3, .12], [1.1, 2.5, .12], [3.1, 2.4, .16]]) p.ball(x, y, FZ, r, '#6d452c', { seg: 6, sz: .4 }); };
  const roots = (p, st, k = 1, dai = 1) => {                                      // hạt và rễ trên mặt cắt (gốc toạ độ: đáy chậu)
    const big = (st >= 3 ? 1 : st === 2 ? .85 : .7) * dai, r = .085 * k;
    SX.forEach((x, i) => {
      if (st >= 1) { const g = i === 1 ? big : .7 * dai, z = FZ + .05; line(p, [[x, SY - .1], [x - .12, SY - .75 * g], [x + .06, SY - 1.4 * g]], z, r * 1.25, ROOT); line(p, [[x - .06, SY - .4 * g], [x - .55 * g, SY - .85 * g], [x - .7 * g, SY - 1.15 * g]], z, r, ROOT); line(p, [[x - .1, SY - .7 * g], [x + .5 * g, SY - 1 * g], [x + .62 * g, SY - 1.3 * g]], z, r, ROOT); if (st >= 3 && i === 1) { line(p, [[x, SY - .35], [x + .8, SY - .6], [x + 1.05, SY - 1]], z, r, ROOT); line(p, [[x, SY - .3], [x - .85, SY - .45], [x - 1.15, SY - .85]], z, r, ROOT); } }
      bean(p, x, SY, FZ + .06, .42 * Math.sqrt(k), i ? .3 : -.3);
    });
    if (st >= 2) seg(p, 0, SY + .2, 0, PH + .05, FZ + .04, .15 * k, st === 2 ? '#b6e88f' : STEM);
  };
  // phần trên mặt đất, gốc toạ độ ở mặt đất. H: chiều cao
  const TH = [0, 0, 1.5, 2.3, 4.6, 5.4];
  const top = (p, st, H = TH[st], k = 1, pale) => {
    const z = FZ, g = pale ? '#e3e58d' : G1, gg = pale ? '#eef0a8' : G2; if (st < 2) return;
    if (st === 2) { line(p, [[0, 0], [-.05, .7], [.08, 1.15], [.4, 1.35], [.72, 1.18]], z, .17 * k, pale ? '#e6eab0' : '#8fdc66'); p.ball(.85, 1, z, .36 * Math.sqrt(k), pale ? '#f1f3c2' : '#c9f0a0', { seg: 10, sy: 1.2, sz: .8 }); return; }
    seg(p, 0, 0, 0, H, z, .15 * k + H * .008, pale ? '#b9c463' : STEM);
    if (st === 3) { for (const s of [-1, 1]) leaf(p, 0, H - .1, z + .05, .85 * Math.sqrt(k), PI / 2 - s * 1.05, s > 0 ? g : gg); return; }
    const n = Math.max(4, Math.round(H / 1.15)), r = Math.min(1.05, .82 * Math.sqrt(k)); for (let i = 0; i < n; i++) for (const s of [-1, 1]) leaf(p, 0, .55 + i * (H - .8) / n + (s > 0 ? .3 : 0), z + (i % 2) * .1, r * (1 - i * .25 / n), PI / 2 - s * 1.15, (i + (s > 0 ? 1 : 0)) % 2 ? G1 : G2);
    if (st === 5) { const f = Math.max(3, Math.round(H / 1.9)), q = .5 * k; for (let i = 0; i < f; i++) { const s = i % 2 ? 1 : -1, y = H - .2 - i * (H - 1.4) / f; flower(p, i ? s * .95 : 0, y + (i ? .25 : .35), z + .5, i ? q : q * 1.3); if (i) pod(p, -s * .85, y + .1, z + .5, 1.35 * Math.sqrt(k)); } pod(p, .8, H - .3, z + .5, 1.35 * Math.sqrt(k)); }
  };
  const droop = p => { const c = '#a9a04a', l = '#c9ab55'; line(p, [[0, 0], [-.15, 1.1], [.15, 1.9], [.8, 2.1], [1.3, 1.6]], FZ, .24, c); leaf(p, 1.3, 1.6, FZ + .1, 1, -PI / 2 + .1, l); leaf(p, -.1, 1.2, FZ + .1, .95, -PI / 2 - .5, l); leaf(p, .3, 1.95, FZ + .15, .95, -PI / 2 - .1, '#b8963f'); };
  // chậu nhỏ đứng sau bệ, cùng dáng với chậu to
  const MS = .43, at = (f, s = MS, z = -1.05) => p => p.at(0, .14, z, 0, f, s);
  const mini = (st, o = {}) => p => { frame(p, 1.5); soil(p, o.soil); if (st === 'heo') { roots(p, 3, 1.6); p.at(0, PH, 0, 0, droop); } else { roots(p, st, 1.6); const g = st === 2 ? 1.5 : 1; p.at(0, PH, -FZ * (g - 1), 0, q => top(q, st, [0, 0, 0, 2.6, 4.3, 4.6][st] || undefined, 1.7 / g, o.pale), g); } };

  // ---------- đồ vật
  const water = p => { p.ball(0, .72, 0, .62, WATER, { seg: 14, flat: 1 }); p.cone(0, 1.05, 0, .5, .95, WATER, { seg: 14, flat: 1 }); p.ball(-.2, .78, .5, .14, '#ffffff', { seg: 7, sy: 1.6, flat: 1 }); };
  const sun = (p, face = true) => { p.ball(0, 1, 0, .62, '#ffd23f', { seg: 16, flat: 1 }); for (let i = 0; i < 8; i++) p.cone(sin(i * PI / 4) * .7, 1 + cos(i * PI / 4) * .7, 0, .19, .42, '#ff9f2e', { rz: -i * PI / 4, seg: 5, flat: 1 }); if (face) { for (const s of [-1, 1]) { p.ball(s * .2, 1.1, .57, .075, INK, { seg: 7 }); p.ball(s * .36, .92, .5, .1, '#ff9f7a', { seg: 7, sz: .4 }); } p.raw(new p.T.TorusGeometry(.17, .035, 5, 10, PI), 0, .92, .6, 1, 1, 1, INK, { rz: PI, flat: 1 }); } };
  const candy = p => { p.ball(0, .85, 0, .52, '#ff4d86', { seg: 14 }); p.ring(0, .85, .2, .34, .08, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) p.cone(s * 1, .85, 0, .42, .6, '#ff9fc4', { seg: 8, rz: s * PI / 2 }); };
  const lolly = p => { p.cyl(0, 0, 0, .08, 1.1, '#ffffff', { seg: 7 }); p.cyl(0, 1.45, -.14, .62, .28, '#ff7a4d', { rx: PI / 2, seg: 18 }); for (const [r, c] of [[.42, '#ffffff'], [.2, '#ffd23f']]) p.ring(0, 1.45, .15, r, .08, c, { seg: 16 }); };
  const teddy = p => { const c = '#b9793f'; p.ball(0, .5, 0, .5, c, { seg: 12 }); p.ball(0, .5, .28, .32, '#f3d3a2', { seg: 10, sz: .7 }); p.ball(0, 1.28, 0, .46, c, { seg: 14 }); p.ball(0, 1.16, .36, .2, '#f3d3a2', { seg: 9 }); p.ball(0, 1.24, .55, .07, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .36, 1.64, 0, .18, c, { seg: 9 }); p.ball(s * .18, 1.38, .4, .065, INK, { seg: 6 }); p.ball(s * .5, .66, .12, .19, c, { seg: 8, sy: 1.4 }); p.ball(s * .3, .1, .3, .22, c, { seg: 8 }); } };
  const bong = p => { p.ball(0, .85, 0, .82, '#3f8ff0', { seg: 18 }); p.ball(0, .85, 0, .84, '#ffffff', { seg: 18, sy: .3 }); p.ball(0, .85, 0, .86, '#ff5d6c', { seg: 18, sy: .12 }); };
  const heap = p => { p.ball(0, 0, 0, 1.05, SOIL, { seg: 14, sy: .95 }); p.ball(.55, 0, .25, .62, '#9c6844', { seg: 10 }); p.ball(-.55, 0, .3, .6, '#7a4d31', { seg: 10 }); for (const [x, y] of [[-.3, .7], [.25, .5], [.5, .35], [-.6, .35]]) p.ball(x, y, .72, .09, '#5b3a24', { seg: 6 }); };
  const spade = p => { p.cyl(0, .7, 0, .1, 1.35, '#c98a4b', { seg: 8 }); p.box(0, 2, 0, .62, .16, .16, '#ff7a4d'); p.soft(0, 0, 0, .82, .9, .16, '#aebfd2', { b: .07 }); p.cone(0, .06, 0, .4, -.38, '#aebfd2', { seg: 4 }); p.box(0, .72, .02, .3, .28, .2, '#7f90a6'); };
  const three = p => { bean(p, -.5, .42, .1, .5, -.35); bean(p, .5, .42, .15, .5, .3); bean(p, 0, 1.05, .1, .5, .1); };
  const bucket = full => p => { p.cyl(0, 0, 0, .42, .85, '#ff7a4d', { r2: .6, seg: 14 }); p.cyl(0, .8, 0, .63, .1, '#ffffff', { seg: 14 }); p.cyl(0, .83, 0, .54, .1, full ? WATER : '#a8482a', { seg: 14, flat: 1 }); p.raw(new p.T.TorusGeometry(.58, .05, 5, 12, PI), 0, .85, 0, 1, 1, 1, INK, { flat: 1 }); };
  const chest = p => { p.cyl(0, 0, 0, .95, 1.05, '#e0a65a', { r2: 1.2, seg: 16 }); for (const y of [.25, .6]) p.cyl(0, y, 0, 1.08 + y * .12, .12, '#c07f38', { seg: 16 }); p.cyl(0, 1, 0, 1.28, .16, '#c07f38', { seg: 16 }); p.ball(-.45, 1.3, 0, .48, '#ff5d6c', { seg: 12 }); p.ball(-.45, 1.3, 0, .49, '#ffffff', { seg: 12, sy: .25 }); p.at(.45, 1, 0, 0, teddy, .72); };
  const rock = p => { p.ball(0, .2, 0, 1.15, '#9aa3b5', { seg: 9, sy: .75, sz: .8 }); p.ball(.75, .1, .2, .6, '#b4bccb', { seg: 8, sy: .8 }); p.ball(-.8, .1, .15, .55, '#858fa3', { seg: 8, sy: .8 }); bean(p, 0, 1.25, .25, .52, .15); };
  const rootThing = p => { bean(p, 0, 1.55, 0, .4, 0); line(p, [[0, 1.35], [-.1, .8], [.08, .15]], 0, .12, ROOT); line(p, [[-.05, 1.05], [-.55, .75], [-.75, .25]], 0, .1, ROOT); line(p, [[-.06, .95], [.5, .65], [.7, .2]], 0, .1, ROOT); };
  const leafThing = p => { seg(p, 0, 0, 0, .95, 0, .1, STEM); for (const s of [-1, 1]) leaf(p, 0, .85, 0, .62, PI / 2 - s * .95, s > 0 ? G1 : G2); };
  const stemThing = p => { line(p, [[-.2, 0], [-.25, .8], [-.05, 1.35], [.35, 1.5], [.6, 1.25]], 0, .17, '#7fd457'); p.ball(.68, 1.08, 0, .3, '#c9f0a0', { seg: 9, sy: 1.2 }); };
  const flowerThing = p => { seg(p, 0, 0, 0, 1.1, -.1, .09, STEM); leaf(p, 0, .35, -.05, .36, .5); flower(p, 0, 1.35, 0, .72); };
  const podThing = p => { p.at(0, 0, 0, 0, q => pod(q, -.1, 1.9, 0, 1.9)); };
  const stalk = p => { seg(p, 0, 0, 0, 3.3, 0, .2, STEM); for (const [y, s] of [[.8, 1], [1.4, -1], [2.1, 1], [2.7, -1]]) { line(p, [[0, y], [s * .5, y + .32]], 0, .09, STEM); p.ball(s * .5, y + .32, 0, .13, G2, { seg: 7 }); } p.ball(0, 3.3, 0, .24, G2, { seg: 8 }); };
  const board = f => p => { p.soft(0, 0, -.35, 1.9, 1.9, .3, SOIL, { b: .1 }); f(p); };                    // rễ trắng cần nền đất phía sau mới nhìn rõ

  // Mây: gốc ở giữa. mood 'nghich' nháy mắt thè lưỡi, 'vui' cười toe
  const cloud = mood => p => {
    for (const [x, y, z, r, c] of [[0, 0, 0, 1.55, '#ffffff'], [-1.5, -.3, -.1, 1.1, '#f1f8ff'], [1.5, -.3, -.1, 1.12, '#f1f8ff'], [-.8, .85, -.3, 1.1, '#ffffff'], [.75, .95, -.3, 1.15, '#ffffff'], [-2.35, -.55, -.1, .66, '#dcecfb'], [2.35, -.55, -.1, .68, '#dcecfb'], [0, -.75, -.2, 1.2, '#dcecfb']]) p.ball(x, y, z, r, c, { seg: 12, flat: 1 });
    p.ball(0, 2.05, -.3, .3, '#ffffff', { seg: 9, flat: 1 }); p.ball(.22, 2.3, -.3, .2, '#ffffff', { seg: 8, flat: 1 });     // chỏm tóc xoăn
    for (const s of [-1, 1]) {
      if (mood === 'vui' || s < 0) { p.ball(s * .55, .25, 1.42, .2, INK, { seg: 9, sy: 1.3, flat: 1 }); p.ball(s * .55 + .07, .36, 1.6, .075, '#ffffff', { seg: 6, flat: 1 }); } else p.raw(new p.T.TorusGeometry(.2, .06, 5, 10, PI), s * .55, .18, 1.48, 1, 1, 1, INK, { flat: 1 });
      p.ball(s * 1, -.12, 1.25, .23, '#ffa3c0', { seg: 8, sy: .7, sz: .4, flat: 1 });
    }
    p.raw(new p.T.TorusGeometry(.32, .065, 5, 12, PI), 0, -.12, 1.52, 1, 1, 1, INK, { rz: PI, flat: 1 }); p.ball(mood === 'vui' ? 0 : .16, -.4, 1.5, .17, '#ff6f91', { seg: 8, sy: mood === 'vui' ? .7 : 1.2, sz: .5, flat: 1 });
  };
  // Mây cho khung đặt cạnh sân lúc đang hỏi: cục mây đi ủng, nháy mắt thè lưỡi; chân ở gốc, cao 2,4, dưới 900 tam giác
  const quai = p => {
    for (const [x, y, z, r, c, g] of [[0, 1.3, 0, .72, '#ffffff', 10], [-.72, 1.1, -.05, .5, '#eef6ff', 7], [.72, 1.1, -.05, .5, '#eef6ff', 7], [-.36, 1.74, -.12, .46, '#ffffff', 7], [.36, 1.78, -.12, .46, '#ffffff', 7], [.1, 2.22, -.1, .19, '#ffffff', 6]]) p.ball(x, y, z, r, c, { seg: g, flat: 1 });
    for (const s of [-1, 1]) { p.box(s * .3, .25, 0, .15, .5, .15, '#cfe2f5'); p.ball(s * .33, .17, .1, .23, s < 0 ? '#ff7a4d' : '#4aa84e', { seg: 7, sy: .75, sz: 1.35 }); p.ball(s * .47, 1.18, .55, .12, '#ffa3c0', { seg: 5, sy: .7, sz: .4, flat: 1 }); }
    p.ball(-.25, 1.42, .67, .1, INK, { seg: 7, sy: 1.3, flat: 1 }); p.ball(-.21, 1.48, .76, .037, '#ffffff', { seg: 5, flat: 1 }); p.raw(new p.T.TorusGeometry(.11, .035, 4, 6, PI), .25, 1.38, .7, 1, 1, 1, INK, { flat: 1 });
    p.raw(new p.T.TorusGeometry(.17, .037, 4, 8, PI), 0, 1.2, .74, 1, 1, 1, INK, { rz: PI, flat: 1 }); p.ball(.08, 1.03, .73, .085, '#ff6f91', { seg: 6, sy: 1.2, sz: .5, flat: 1 });
  };
  const rain = p => { for (let k = 0; k < 2; k++) p.part(0, 0, 0, q => { for (let i = 0; i < 26; i++) q.cyl(((i * 37 + k * 13) % 26) / 26 * 5.4 - 2.7, -(((i * 17 + k * 7) % 26) / 26) * 2, ((i * 11) % 7) / 7 * 1.8 + .2, .055, .55, '#5cc3ff', { seg: 5, flat: 1 }); }, (g, t) => { g.position.y = -((t * .8 + k * .5) % 1) * 5; }); };
  // sổ vẽ khổng lồ
  const BS = .62, book = p => { p.box(0, 0, -.35, 5.4, 6.4, .3, '#ff9f43'); p.box(0, .15, -.18, 5, 6, .14, '#fffdf4', { flat: 1 }); for (let i = 0; i < 6; i++) { p.ring(-2 + i * .8, 6.35, -.12, .22, .06, '#7f90a6', { seg: 10, ry: PI / 2 }); } for (const s of [-1, 1]) p.box(s * 1.9, 0, -.8, .24, 5, .24, '#8a5a34', { rx: -.16 }); p.at(0, .35, -.06, 0, q => { q.box(0, 0, 0, 7, PH, .1, '#b98358', { flat: 1 }); for (const s of [-1, 1]) q.box(s * 3.55, 0, .02, .12, 3.5, .12, '#79c7e6', { flat: 1 }); q.box(0, -.08, .02, 7.2, .12, .12, '#79c7e6', { flat: 1 }); bean(q, 0, SY, .1, .55, .3); }, BS); };
  const flat3 = f => p => p.at(0, .35, .02 - FZ * BS * .2, 0, q => { const M = q.M.clone(); q.M = M.multiply(new q.T.Matrix4().makeScale(1, 1, .2)); f(q); }, BS);
  const DRAW = {
    re: flat3(p => { const z = FZ + .1; line(p, [[0, SY - .3], [-.12, SY - .9], [.06, SY - 1.5]], z, .13, ROOT); line(p, [[-.06, SY - .5], [-.75, SY - .85], [-1.05, SY - 1.35]], z, .11, ROOT); line(p, [[-.1, SY - .7], [.7, SY - .95], [1, SY - 1.35]], z, .11, ROOT); }),
    than2: flat3(p => { seg(p, 0, SY + .3, 0, PH, FZ, .2, '#8fdc66'); p.at(0, PH, 0, 0, q => top(q, 2, 1.5, 1.6)); }), than3: flat3(p => seg(p, 0, SY + .3, 0, PH + 2.5, FZ, .2, STEM)),
    la: flat3(p => { for (const s of [-1, 1]) leaf(p, 0, PH + 2.4, FZ + .3, 1.15, PI / 2 - s * 1.1, s > 0 ? G1 : G2); }), hoa: flat3(p => flower(p, 0, PH + 3.7, FZ + .8, 1.05)),
  };

  async function steps(m, lv) {
    const F = C.blocks.farm, fx = F.x, fz = F.z, S = C.blocks.school, P = C.player, L1 = lv === 1, X = fx, Z = fz - .4, W = C.W;
    let over = false; m.clean(() => { over = true; });
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); };
    // vật cản của chậu to, gỡ khi xong việc
    { const s = { x0: X - 3.8, x1: X + 3.8, z0: Z - 1.8, z1: Z + 1.8, h: 3.6 }; C.addSolid(s); C.unbake(); m.clean(() => { s.off = true; for (const [, l] of W.hash) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } const j = W.solids.indexOf(s); if (j >= 0) W.solids.splice(j, 1); C.unbake(); }); }

    // ---------- trời, mặt trời, mặt trăng: một ngày trôi qua nhìn thấy được
    const DAYH = 10, h0 = C.time ? C.time() : null, time = h => { if (!over && C.setTime) C.setTime(h); }; m.clean(() => { if (h0 != null) C.setTime(h0); C.sky(C.DAY); }); time(DAYH);
    const nang = m.prop(p => p.at(0, -2.6, 0, 0, q => sun(q), 2.6), X + 5.2, 9, Z - 9, { shadow: false }), trang = m.prop(p => { p.ball(0, 0, 0, 1.4, '#fff3b8', { seg: 16, flat: 1 }); for (const [x, y, r] of [[-.4, .4, .28], [.5, -.2, .36], [-.2, -.6, .2]]) p.ball(x, y, 1.12, r, '#f0dc8c', { seg: 8, sz: .3, flat: 1 }); }, X + 5.2, 9, Z - 9, { shadow: false }); trang.g.visible = false; { const mt = new window.THREE.MeshBasicMaterial({ vertexColors: true }); trang.g.children[0].material = mt; m.clean(() => mt.dispose()); }
    const gray = on => C.sky(on ? { bg: '#a4b3c6', fog: '#a4b3c6', sunI: 1, hemiI: 1.45 } : C.DAY);

    // ---------- chậu to
    m.prop(frame, X, 0, Z, { sr: 3 }); m.prop(soil, X, 0, Z, { shadow: false });
    { const g = m.prop(p => p.soft(0, .1, 0, PW + .42, 3.42, PD + .56, '#ffffff', { b: .12, flat: 1 }), X, 0, Z, { shadow: false }), mt = new window.THREE.MeshLambertMaterial({ color: '#c8f2ff', transparent: true, opacity: .16, depthWrite: false }); g.g.children[0].material = mt; m.clean(() => mt.dispose()); m.prop(p => { for (const [x, y, h] of [[-3.3, 1.5, 1.5], [-3.02, 2.1, .9]]) p.box(x, y, FZ + .34, .12, h, .02, '#ffffff', { rz: -.1, flat: 1 }); }, X, 0, Z, { shadow: false }); }
    let cur = -1, below = null, above = null, wet = null, H5 = 10.8;
    const uot = on => { if (wet) wet.remove(); wet = on ? m.prop(p => { p.box(0, .16, 0, PW + .03, PH - .1, PD + .03, '#694026', { top: '#5a3520' }); }, X, 0, Z, { shadow: false }) : null; };
    const grow = async st => {
      const old = [below, above]; cur = st; below = m.prop(p => roots(p, st), X, 0, Z, { shadow: false }); above = st > 1 ? m.prop(p => top(p, st, st === 5 ? H5 : TH[st], 1), X, PH, Z, { shadow: false }) : null; const a = above, k = [0, 0, .1, .55, .5, .42][st]; old.forEach(o => o && o.remove());
      if (st) G.sfx('star'); if (a) await m.tween(st === 5 ? 2200 : 1300, u => { const v = k + (1 - k) * u; a.g.scale.set(.6 + .4 * u, v, 1); }); else if (st) for (const d of [.3, .5, .7, .85, 1]) { below.remove(); below = m.prop(p => roots(p, st, 1, d), X, 0, Z, { shadow: false }); await m.nap(230); }
    };
    const ngam = async (o = {}) => { hold(); if (Math.hypot(P.x - X, P.z - Z) > 26) await m.go({ x: X + 5.6, z: Z + 7 }); hold(); m.shot({ x: X + 1, z: Z + .5, y: 3.5, yaw: 0, dist: 15.5, pitch: .16, ...o }); C.pal.spot = { x: X + 6.6, z: Z + 4.4 }; await m.walk(X + 5, Z + 4.9); P.yaw = -2.3; };
    // tối rồi sáng, cây lớn một bước
    const dem = async (st, o) => {
      await ngam(o || (st >= 4 ? { y: 4.6, dist: 18.5 } : st === 1 ? { y: 2.6, dist: 13 } : {})); const arc = (g, u) => { if (over) return; const a = PI * u; g.g.position.set(X + 1 + cos(a) * 10.5, 1.5 + sin(a) * 8.6, Z - 9); };
      trang.g.visible = true; await m.tween(1700, u => { time(DAYH + u * 12); arc(nang, .35 + u * .75); arc(trang, -.2 + u * .6); }); await m.nap(350);
      await m.tween(1700, u => { time((22 + u * 12) % 24); arc(trang, .4 + u * .75); arc(nang, -.25 + u * .6); }); trang.g.visible = false; uot(false); if (!over) nang.g.position.set(X + 5.2, 9.14, Z - 9);
      await Promise.all([grow(st), m.say(st === 1 ? [CU.grew, STAGE[1]] : STAGE[st])]);
    };

    // ---------- Mây: tự trôi tới chỗ cần tới
    const may = { x: X - 24, y: 12, z: Z - 4, tx: X - 24, ty: 12, tz: Z - 4, s: 1, on: false, p: null, mood: '' };
    const mat = k => { if (may.mood === k) return; may.mood = k; if (may.p) may.p.remove(); may.p = m.prop(cloud(k), may.x, may.y, may.z, { shadow: false }); may.p.g.visible = may.on; };
    const toi = (x, y, z, s = 1) => Object.assign(may, { tx: x, ty: y, tz: z, ts: s, on: true, theo: false }), dat = (x, y, z) => Object.assign(may, { x, y, z });
    const trot = (t, dt) => { if (!may.p) return; if (may.theo) { const y = C.view.yaw; may.tx = P.x - sin(y) * 8 + cos(y) * 4.2; may.ty = 5.6; may.tz = P.z - cos(y) * 8 - sin(y) * 4.2; }   // bay phía trước, lệch phải: không che bé, không che máy nhìn
      const k = 1 - Math.exp(-(dt || .03) * (C.auto ? 9 : 2.6)); for (const a of ['x', 'y', 'z']) may[a] += (may['t' + a] - may[a]) * k; may.s += ((may.ts || 1) - may.s) * k; const g = may.p.g; g.visible = may.on; g.position.set(may.x, may.y + sin(t * 1.7) * .14, may.z); g.rotation.z = sin(t * 1.1) * .04; g.rotation.y = may.theo ? C.view.yaw : 0; g.scale.setScalar(may.s); if (may.cuoi) { const r = C.hero.a.root; r.position.set(may.x, may.y + .95, may.z + .55); r.rotation.set(0, may.quay || 0, 0); } };
    W.ticks.add(trot); m.clean(() => { W.ticks.delete(trot); C.hero.a.root.visible = true; }); mat('nghich');

    // ---------- vẽ lại vật trên một bệ
    const doiBe = (s, f) => { const p = new C.Paint(); f(p); p.cyl(0, 0, 0, s.r, .24, INK, { seg: 24 }); p.cyl(0, .12, 0, s.r * .9, .16, s.col, { seg: 24, flat: 1 }); s.pad.g.children.forEach(c => { c.visible = false; }); s.pad.g.add(p.mesh()); };
    const near = { y: .7 };                                              // chạm vào chính vật trên bệ
    const SHOT = { dist: 19.5, y: 2.6, pitch: .4 }, GAN = { dist: 16, y: 2, pitch: .52 }, XA = { x: fx, z: fz + 10.3 };   // GAN: chậu nhỏ to hơn trên màn, nhìn rõ hạt, rễ, mầm. XA: sân lùi ra trước chậu to, để thân cây to không như mọc lên từ chậu nhỏ

    // 1. GIEO HẠT: đào lỗ, thả ba hạt, lấp đất ngay trong chậu to
    {
      let hole = null; const drawHole = k => { if (hole) hole.remove(); hole = k ? m.prop(p => { const w = 1.8 + k * 1.3, h = .55 * k; p.box(0, PH - h, FZ - .04, w, h + .12, .14, '#3a2012', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * w / 2, PH + .05, FZ - .1, .45, '#a06a45', { seg: 8, sy: .6 }); }, X, 0, Z, { shadow: false }) : null; };
      const spadeBig = p => p.at(0, 0, 0, 0, spade, 1.5), items = [{ pos: 0, k: 'dao', build: at(spade, 1.05, -.7) }, { pos: 1, k: 'hat', build: at(three, 1, -.7) }, { pos: 2, k: 'lap', build: at(heap, 1.05, -.8) }], bo = some([['keo', candy], ['gau', teddy], ['mut', lolly]], lv - 1).map(([k, b]) => ({ k, build: at(b, 1, -.7) })); let hats = [];
      const placed = async o => {
        if (o.k === 'dao') { const x = m.prop(spadeBig, X - 1.4, PH + 1.2, Z + FZ + .6, { shadow: false }); for (let i = 1; i <= 3; i++) { const sx = [-1.4, 1.4, 0][i - 1]; await x.move(X + sx, PH - .5, Z + FZ + .6, 260); G.sfx('pop'); drawHole(i); await x.move(X + sx, PH + 1, Z + FZ + .6, 220, .5); } x.remove(); }
        if (o.k === 'hat') { const s = m._last; for (let i = 0; i < 3; i++) { const b = m.prop(p => bean(p, 0, 0, 0, .42, i ? .3 : -.3), s.x, 1.2, s.z - 1, { shadow: false }); hats.push(b); await b.move(X + SX[i] * .85, SY - .14, Z + FZ + .1, 420, 2.6); G.sfx('pop'); } }
        if (o.k === 'lap') { const s = m._last, d = [0, 1, 2].map(i => m.prop(p => p.ball(0, 0, 0, .6, SOIL, { seg: 8 }), s.x, 1.2, s.z - 1, { shadow: false })); await Promise.all(d.map((q, i) => q.move(X + SX[i] * .9, PH - .6, Z + FZ - .4, 480 + i * 130, 2.6))); G.sfx('pop'); d.forEach(q => q.remove()); drawHole(0); await grow(0); hats.forEach(b => b.remove()); }
      };
      const why = (o, pos) => (o.pos == null ? CU.toy : pos === 0 ? T.lo : CU.drop);
      await m.order({ key: 'gieo-hat', label: 'Gieo hạt: đào lỗ, thả hạt, lấp đất', shot: L1 ? GAN : SHOT, items: [...items, ...bo].map(o => ({ ...near, ...o })), ask: [CU.sow, lv === 3 ? CU.truoc : T.gieo], explain: why, placed, after: STAGE[0] });
    }

    // xách nước từ ao vịt về tưới
    free(); m.carry({ build: bucket(false) }); await m.go({ x: fx - 11.3, z: fz + 9.6 }, { say: T.ao, icon: '🪣', r: 1.9 }); hold(); P.yaw = -PI / 2; const gau = m.prop(water, fx - 13.4, 0, fz + 9.6, { shadow: false, s: .7 }); await gau.move(P.x, 2.4, P.z, 480, 1.6); gau.remove(); G.sfx('pop'); m.carry({ build: bucket(true) }); free();
    await m.go({ x: X + 1, z: Z + 5.4 }, { say: T.tuoi, icon: '💧', r: 1.9 }); await ngam({ y: 2.6, dist: 13 }); m.carry(null);
    const tuoi = async () => { const x = m.prop(bucket(true), P.x, 2.4, P.z, { shadow: false }); await x.move(X + 1.2, PH + 2, Z + FZ, 600, 1.4); await m.tween(250, u => { x.g.rotation.z = u * 2; }); const d = [0, 1, 2, 3, 4].map(i => m.prop(p => p.at(0, 0, 0, 0, water, .45), X + .6 - i * .1, PH + 1.7, Z + FZ, { shadow: false })); await Promise.all(d.map((q, i) => q.move(X - 2.4 + i * 1.2, PH - .2, Z + FZ, 420 + i * 70, .6))); G.sfx('pop'); d.forEach(q => q.remove()); x.remove(); uot(true); };
    await tuoi(); await m.say(CU.drank); await dem(1);

    // ---------- VẼ VÀO SỔ: bấm từng phần cho giống cây thật đang có trong chậu
    let so = null; const veSo = async st => {
      const bx = X + 8.4, bz = Z + 1.3; if (!so) so = m.prop(book, bx, 0, bz, { ry: -.1, sr: 1.8 }); const dung = { re: st >= 1, than: st >= 2, la: st >= 3, hoa: false }, ks = L1 ? ['re', 'la', 'hoa'] : ['re', 'than', 'la', 'hoa'], sai = lv === 3 ? pick([{ re: false, than: true, la: true, hoa: true }, { re: true, than: true, la: false, hoa: true }, { re: false, than: true, la: false, hoa: true }]) : { re: false, than: L1, la: false, hoa: false }, co = { ...sai }, parts = {};
      for (const k in co) { parts[k] = m.prop(DRAW[k === 'than' ? (st === 2 ? 'than2' : 'than3') : k], bx, 0, bz, { ry: -.1, shadow: false }); } const xem = () => { for (const k in co) parts[k].g.visible = co[k]; }; xem(); const bat = (k, v) => { co[k] = v; xem(); };
      const xs = L1 ? [-8, -2.6, 2.8] : [-8.2, -3.8, .6, 5], B = { re: board(rootThing), than: stemThing, la: leafThing, hoa: flowerThing };
      await m.make({ key: (lv === 3 ? 'sua-so-' : 've-so-') + st, label: (lv === 3 ? 'Sửa hình vẽ sai: ' : 'Vẽ cây đúng như cây thật: ') + STAGELB[st], okAt: [9.2, 1], shot: { x: 1.6, z: -4.6, y: 2.9, dist: 20, pitch: .34 },
        build: api => ks.forEach((k, i) => api.pad(xs[i], -2.2, '', () => bat(k, !co[k]), { build: at(B[k], 1, -.8), y: .7, color: { re: '#ffd97a', than: '#cdb4ff', la: '#8fd3ff', hoa: '#ffb98a' }[k] })),
        check: () => { for (const k in co) if (dung[k] && !co[k]) return { t: T['k_' + k] }; for (const k in co) if (!dung[k] && co[k]) return { t: T['t_' + k] }; return true; },
        reset: () => { Object.assign(co, sai); xem(); }, wrong: () => { Object.assign(co, dung, pick([{ hoa: true }, { re: false }])); xem(); }, solve: async fast => { for (const k of ks) if (co[k] !== dung[k]) { bat(k, dung[k]); G.sfx('pop'); await m.nap(fast ? 20 : 900); } },
        ask: lv === 3 ? T.sua : T.ve, explain: r => [r.t, r.t === T.k_re && st > 1 ? CU.re : CLUE[st]] });
      hold(); return parts;
    };

    // ---------- NHẬN RA GIAI ĐOẠN: ba chậu thuỷ tinh nhỏ
    const POTC = ['#8fd3ff', '#ffd97a', '#ff9fc4'], nhan = async n => { const l = L1 ? { 0: [0, 3, 5], 1: [1, 3, 5], 5: [5, 0, 3] }[n] : [n, ...NEAR[n]], c = G.shuffle(POTC); await m.choose({ key: 'cay' + n, label: STAGELB[n], at: XA, shot: GAN, options: l.map((s, i) => ({ ok: s === n, s, y: .9, color: c[i], build: at(mini(s)) })), ask: STAGEQ[n], explain: o => [CU.pic, STAGE[o.s]], brief: o => [STAGE[o.s], CLUE[n]] }); };

    // ---------- MÂY CHE NẮNG: rủ Mây ra trường chơi trốn tìm
    const ruMay = async () => {
      await ngam({ y: 4.2, dist: 17 }); toi(X + .4, PH + 4.4, Z + 1.2); await m.nap(1300); gray(true); const st = cur; if (above) above.remove(); above = m.prop(p => top(p, st, TH[st], 1, true), X, PH, Z, { shadow: false }); G.sfx('pop'); await m.say(T.che); await m.say(T.choi, 'may'); free();
      may.theo = true; may.ts = .7; const sx = S.x, sz = S.z; await m.go({ x: sx - 1, z: sz + 9.5 }, { say: T.ru, icon: '☁️', r: 3 }); hold(); may.theo = false;
      // Mây trốn sau hàng cây, thò chỏm trắng ra
      const hx = sx + 6.4, hz = sz + 4.6; const hang = m.prop(p => { for (const [x, r] of [[-1.7, 1], [-.6, 1.2], [.6, 1.15], [1.7, 1]]) p.ball(x, .75, 0, r, x > 0 ? '#57b84a' : '#6cc95a', { seg: 10, sz: .7 }); for (const [x, y] of [[-1.5, 1.2], [-.3, 1], [.9, 1.3], [1.6, .7]]) p.ball(x, y, .72, .13, '#ff7aa2', { seg: 6 }); }, hx, 0, hz, { sr: 1.8 });
      m.shot({ x: sx + 3, z: sz + 6, y: 2, yaw: 0, dist: 14, pitch: .3 }); toi(hx, 1.75, hz - 1.5, .62); await m.nap(700); await m.say(T.tim); free(); await m.go({ x: hx, z: hz + 3 }, { icon: '👀', r: 1.8 }); hold(); P.yaw = PI;
      m.shot({ x: hx, z: hz, y: 2.4, yaw: 0, dist: 10, pitch: .22 }); mat('vui'); toi(hx, 4, hz - .4, .8); G.sfx('star'); m.play('cheer', 1200).catch(() => {}); await m.say(T.ra, 'may'); gray(false); free(); toi(sx - 5, 8.4, sz + 5, 1);
      await m.go({ x: X + 4.6, z: Z + 7 }, { say: T.ve2, icon: '🌱', r: 2.4 }); hang.remove(); may.on = false; await ngam();
      const tia = m.prop(p => { for (let i = 0; i < 3; i++) seg(p, 4.6 - i * .5, 5.6 + i * .3, .7 - i * 1.1, .3, 0, .16, '#ffe884'); }, X, PH, Z + .4, { shadow: false }); if (above) above.remove(); above = m.prop(p => top(p, st), X, PH, Z, { shadow: false }); G.sfx('star'); await m.say(CU.sunIn); tia.remove();
    };

    const THU = { nuoc: water, nang: p => sun(p), dat: heap, keo: candy, mut: lolly, gau: teddy, bong };
    if (L1) {
      // 2. CÂY CẦN GÌ: Mây nghịch thả đủ thứ xuống vườn
      const its = [...['nuoc', 'nang'], ...some(['keo', 'mut', 'gau', 'bong'], 2)];
      await m.sort({ key: 'cay-can', label: 'Cây cần nước, nắng; không cần kẹo, đồ chơi', gap: 9, shot: SHOT, bins: [{ id: 'cay', ...near, color: '#b7ec9c', build: at(mini(1)) }, { id: 'be', ...near, color: '#ffb98a', build: at(chest, 1, -.9) }], items: its.map(k => ({ k, bin: /^n/.test(k) ? 'cay' : 'be', build: THU[k] })), ask: [T.can, T.ro], explain: it => (it.bin === 'cay' ? CU.need : CU.toy), after: CU.need });
      await dem(2); await ruMay(); await dem(3);
      // 3, 4. vẽ cây vào sổ, rồi tìm cây trong ba chậu
      await veSo(3); await nhan(pick([0, 1, 5])); await dem(4);
    } else if (lv === 2) {
      // 2, 3. vẽ rễ hoặc mầm vào sổ; đủ hai thứ nước và nắng
      const luc = pick([1, 2]); if (luc === 1) await veSo(1);
      const cap = (a, b) => at(p => { p.at(-.95, 0, 0, 0, THU[a], .95); p.at(.95, 0, 0, 0, THU[b], .95); }, 1, -.5), c = G.shuffle(POTC);
      await m.choose({ key: 'du-hai-thu', label: 'Cây cần cả nước và nắng', gap: 7, shot: { ...SHOT, dist: 17 }, options: [{ ok: true, build: cap('nuoc', 'nang') }, { build: cap('nuoc', pick(['keo', 'mut'])) }, { build: cap(pick(['gau', 'bong']), 'nang') }].map((o, i) => ({ ...o, y: .7, color: c[i] })), ask: CU.pair, explain: CU.toy, brief: [CU.toy, CU.need], after: CU.need });
      await dem(2); if (luc === 2) await veSo(2); await ruMay(); await dem(3);
      // 4. nhận ra giai đoạn (dễ nhầm với bước liền trước, liền sau)
      await nhan(pick([0, 1, 2, 4, 5]));   // chậu to đang ở bước 3, vừa nghe xong nên không hỏi lại
      await dem(4);
      // 5. phần nào ở dưới đất, phần nào ở trên cao
      const PH2 = { re: rootThing, hat: three, la: leafThing, hoa: flowerThing, qua: podThing }, noi = { re: CU.re, hat: CU.hat, la: CU.la, hoa: T.ngon, qua: T.ngon };
      const da = { duoi: 0, tren: 0 };
      await m.sort({ key: 'tren-duoi', label: 'Rễ, hạt ở dưới đất; lá, hoa, quả ở trên', gap: 9, shot: SHOT, bins: [{ id: 'duoi', ...near, color: '#ffd97a', build: at(heap, 1.25, -.9) }, { id: 'tren', ...near, color: '#8fd3ff', build: at(stalk, 1, -.7) }], items: ['re', 'hat', ...some(['la', 'hoa', 'qua'], 2)].map(k => ({ k, bin: k === 're' || k === 'hat' ? 'duoi' : 'tren', build: PH2[k] })), ask: [T.duoi, T.tren], explain: it => noi[it.k], after: CU.reHut,
        placed: async it => { const s = m._last, p = new C.Paint(), i = da[s.o.id]++, e = i ? 1 : -1; if (s.o.id === 'tren') p.at(e * .85, 1 + i * .75, -.35, 0, PH2[it.k], .62); else p.at(e * .55, .3, .15, 0, PH2[it.k], .55); s.pad.g.add(p.mesh()); await m.nap(450); } });
    } else {
      // 2. MỖI CÂY THIẾU MỘT THỨ: nước, nắng, đất
      const kho = '#d9b484', B = { nuoc: at(mini('heo', { soil: kho })), nang: at(q => { mini(3, { pale: 1 })(q); q.at(0, 8.6, 1, 0, p => { for (const [x, y, r] of [[0, 0, 1.3], [-1.4, -.25, .95], [1.4, -.25, .95], [-.5, .8, .9], [.7, .7, .9]]) p.ball(x, y, 0, r, '#8f9db5', { seg: 10 }); }, 1.15); }), dat: at(rock, 1.05, -.8) }, khoe = { nuoc: 3, nang: 3, dat: 0 }, thieu = { nuoc: T.x_nuoc, nang: T.x_nang, dat: T.x_dat };
      await m.sort({ key: 'thieu-gi', label: 'Cây héo cần nước, cây bị che cần nắng, hạt trên đá cần đất', gap: 7, shot: { ...SHOT, y: 3, dist: 18, pitch: .48 }, at: XA, bins: ['nuoc', 'nang', 'dat'].map(id => ({ id, y: .9, build: B[id] })), items: ['nuoc', 'nang', 'dat'].map(k => ({ k, bin: k, build: THU[k] })), ask: [T.thieu, CU.cho], explain: (it, b) => thieu[b.id], brief: it => thieu[it.k], placed: async it => { doiBe(m._last, at(mini(khoe[it.k]))); await m.nap(500); }, after: CU.need });
      await dem(2); await ruMay();
      // 3. ĐOÁN NGÀY MAI: đoán xong thì đêm trôi qua và thấy đúng như vậy
      const c = G.shuffle(POTC); await m.choose({ key: 'doan-mai', label: 'Có mầm rồi thì mai có hai lá non', at: XA, shot: GAN, options: [3, pick([0, 1]), 5].map((s, i) => ({ ok: s === 3, s, y: .9, color: c[i], build: at(mini(s)) })), ask: T.mai, explain: o => (o.s < 2 ? [CU.pic, STAGE[o.s], CU.cuaMinh, STAGE[2]] : [STAGE[o.s], T.buoc]), brief: [T.buoc, STAGE[3]] });
      await dem(3); await veSo(3); await dem(4);
      // 5. TÌM CHỖ SAI TRONG THỨ TỰ LỚN: bước vào hai chậu thì hai chậu đổi chỗ cho nhau
      {
        const dau = rnd(2), dung = [0, 1, 2, 3, 4].map(i => i + dau); let [a, b] = pick([[0, 2], [1, 3], [2, 4], [1, 4], [0, 3]]); const sai = dung.slice(); [sai[a], sai[b]] = [sai[b], sai[a]]; let hang = sai.slice(), chon = -1, pads = []; const px = i => X + (i - 2) * 4.5, pz = XA.z - 3.8, pots = {}; for (const s of dung) pots[s] = m.prop(p => p.at(0, 0, 0, 0, mini(s), .46), px(hang.indexOf(s)), 0, pz);
        const sang = m.prop(p => { p.cone(0, .75, 0, .55, -.75, '#ff5d7a', { seg: 10 }); }, 0, 0, pz, { shadow: false }); sang.g.visible = false; const chi = i => { chon = i; sang.g.visible = i >= 0; if (i >= 0) sang.g.position.set(px(i), 4.5, pz); };
        const xep = ms => Promise.all(hang.map((s, i) => (Math.abs(pots[s].x - px(i)) > .1 ? pots[s].move(px(i), 0, pz, ms, 1.4) : null))), doi = async (i, j, ms = 550) => { [hang[i], hang[j]] = [hang[j], hang[i]]; chi(-1); G.sfx('star'); await xep(ms); };
        await m.make({ key: `doi-cho-${dau}-${a}${b}`, label: 'Tìm hai chậu sai chỗ trong thứ tự cây lớn', at: XA, okAt: [11, 2.6], shot: { x: 1.4, z: -2.4, y: 2, dist: 21.5, pitch: .5 }, build: api => { pads = hang.map((_, i) => api.pad((i - 2) * 4.5, -1.7, '', () => (chon < 0 ? chi(i) : chon === i ? chi(-1) : doi(chon, i)), { build: p => p.box(0, .24, 0, .01, .01, .01, INK), y: .5, r: 1.55 })); },
          check: () => { const i = hang.findIndex((s, k) => s !== dung[k]); return i < 0 || { s: hang[i], i }; }, reset: () => { chi(-1); hang = sai.slice(); xep(300).catch(() => {}); }, wrong: () => { chi(-1); }, solve: async fast => { for (let i = 0; i < 5; i++) if (hang[i] !== dung[i]) await doi(i, hang.indexOf(dung[i]), fast ? 60 : 1100); },
          ask: [T.dao, T.doi, T.haiChau], explain: r => { chi(r.i); return [STAGE[r.s], T.cho]; } }); void pads;
        hold(); Object.values(pots).forEach(p => p.remove()); sang.remove();
      }
      // 6. không có nước thì sao
      const d = G.shuffle(POTC); await m.choose({ key: 'heo', label: 'Thiếu nước, cây bị héo', at: XA, shot: GAN, options: ['heo', 4, 5].map((s, i) => ({ ok: s === 'heo', s, y: .9, color: d[i], build: at(mini(s, s === 'heo' ? { soil: '#d9b484' } : {})) })), ask: CU.heoQ, explain: CU.heo, after: CU.heo });
    }

    // ---------- MÂY LÀM BẠN: tưới mưa, cây ra hoa, cao hơn mái nhà
    await ngam({ y: 4.6, dist: 18.5 }); await m.say(CU.moiNgay); mat('vui'); dat(X + 20, 12, Z); toi(X, PH + 6.6, Z + 1.8); await m.nap(1300); await m.say(T.mua, 'may');
    const rn = m.prop(rain, X, PH + 5.6, Z + 1.4, { shadow: false }); G.sfx('pop'); await m.nap(2200); uot(true); rn.remove(); toi(X + 9, 9.5, Z - 1, .9);
    await dem(5, { x: X + 1, z: Z, y: 7.6, dist: 28, pitch: .06 });

    // hái quả (mức 1, 2): trong quả lại có hạt mới, hết một vòng đời
    if (lv < 3) {
      may.on = false; const n = L1 ? [4, 2] : [5, 4], it = (k, b) => ({ k, ok: k === 'qua', y: .9, build: b });
      await m.collect({ key: 'hai-qua', label: 'Hái quả đậu, không hái hoa', items: [...Array(n[0]).fill(0).map(() => it('qua', podThing)), ...Array(n[1]).fill(0).map(() => it('hoa', flowerThing))], ask: T.hai, explain: T.hoa, after: T.moi });
    }
    // phần thưởng: cưỡi mây lên ngọn cây
    hold(); m.shot({ x: X - 1.5, z: Z + 3, y: 3.2, yaw: 0, dist: 18, pitch: .24 }); C.pal.spot = { x: X - 2.4, z: Z + 7.6 }; dat(X - 16, 9, Z + 2); toi(X - 5.4, 1.6, Z + 6); await m.nap(1300); await m.say(T.len, 'may'); free();
    await m.go({ x: X - 5.4, z: Z + 7.6 }, { icon: '☁️', r: 1.7 }); hold(); P.yaw = 0; C.pal.spot = { x: X + 8, z: Z + 5.4 };
    P.anim = 'sit'; may.cuoi = true; may.quay = -.3; const cao = PH + H5; m.shot({ x: X + 1.6, z: Z, y: cao * .6, yaw: 0, dist: 22, pitch: .04 }); toi(X + 4.2, cao - 1.6, Z + 3.2); G.sfx('win'); await m.nap(2400); P.anim = 'cheer'; m.shot({ x: X + 2.2, z: Z, y: cao - 1.4, yaw: 0, dist: 12.5, pitch: .06 }); G.burst(); await m.nap(2200);
    P.anim = 'sit'; toi(X + 5.4, 1.6, Z + 5.4); m.shot({ x: X + 3, z: Z + 2, y: 3.4, yaw: 0, dist: 15, pitch: .2 }); await m.nap(2000); may.cuoi = false; P.anim = 'idle'; toi(X + 2.4, 9.4, Z + 1.6, .9);
    // lời nhắn: gieo hạt thật vào cốc, mỗi ngày vẽ cây
    const coc = m.prop(p => { p.cyl(0, 0, 0, .62, 1.05, '#8a5a3b', { r2: .78, seg: 18 }); p.cyl(0, 1, 0, .86, .5, '#c8f2ff', { r2: .92, seg: 18, open: true }); p.ring(0, 1.5, 0, .92, .06, '#ffffff', { seg: 20, rx: PI / 2 }); p.cyl(0, 1.02, 0, .76, .06, '#6d452c', { seg: 18 }); line(p, [[0, .45], [.06, .12]], .7, .05, ROOT); p.at(0, 1.05, -.75, 0, q => top(q, 3, 1.7, .8), .6); bean(p, 0, .55, .66, .24, .2); }, X + 3, 0, Z + 5, { s: 1.35 }); G.sfx('pop'); P.yaw = -.6;
    m.shot({ x: X + 4, z: Z + 4, y: 2.2, yaw: 0, dist: 12.5, pitch: .24 }); await m.say(CU.that); await m.say(CU.mission); void coc;
  }

  const lines = h => [CU.hello(h), ...Object.values(CU).filter(x => typeof x === 'string'), ...STAGE, ...STAGEQ, ...CLUE, ...Object.values(T)];
  C.mission({ id: 'c_beans', kid: 'bum', thay: 'ch_beans', quai, area: 'kh', skill: 'kh.cay', title: 'Cây đậu thần và đám mây trốn tìm', icon: '🫘', giver: 'nfarm', levels: 3, total: [5, 6, 6], story: h => [CU.hello(h), T.vai], end: CU.end, steps, lines });
})();

