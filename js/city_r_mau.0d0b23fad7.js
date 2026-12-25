// ===== Trong nhà (mẫu): Kho Đồ Chơi ở quảng trường. Phòng như nhà búp bê: tường trước mở, bé đi lại, tới gần thứ gì có nút thì bấm chơi =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  C.room({
    id: 'khodo', block: 'plaza', door: [-13.5, -2.2], icon: '🧸', name: 'Kho Đồ Chơi', size: [20, 14], wall: '#ffd9e6', floor: '#f0c98d',
    build(p) {
      p.disc(0, 0, 4, '#b48cff', .08); p.disc(0, 0, 3.2, '#e4d6ff', .1);                                   // thảm
      p.box(-6, 0, -6.2, 5, 4.4, 1.2, '#c98a4b', { solid: true }); for (let i = 0; i < 3; i++) { p.box(-6, .4 + i * 1.4, -5.75, 4.6, 1.1, .5, '#8a5a34'); ['#ff7a6b', '#ffd23f', '#4db8f0', '#7ed957'].forEach((c, k) => p.ball(-7.6 + k * 1.05, .75 + i * 1.4, -5.5, .36, c, { seg: 9 })); }   // kệ
      p.window(3, 2.2, -6.9, 2.6, 2.2); p.window(7, 2.2, -6.9, 2.6, 2.2); p.sign(-1, 4.7, -6.85, 'KHO ĐỒ CHƠI', { w: 5, h: 1.1, bg: '#ff7a9c', fg: '#ffffff' });
      p.soft(6.5, 0, -4.6, 2.4, 1.1, 1.8, '#ff9f43', { solid: true }); p.ball(6.5, 1.5, -4.7, .8, '#a8744a'); p.ball(6.5, 2.6, -4.7, .62, '#a8744a'); for (const s of [-1, 1]) { p.ball(6.5 + s * .42, 3.1, -4.7, .2, '#a8744a', { seg: 8 }); p.ball(6.5 + s * .2, 2.7, -4.14, .08, '#2b2140', { seg: 6 }); }   // gấu bông trên ghế
      for (const [x, z, c] of [[-8.4, 1.5, '#4db8f0'], [-7.1, 2.1, '#ffd23f'], [-7.8, 3, '#ff7a6b']]) p.soft(x, 0, z, 1.1, 1.1, 1.1, c, { b: .12, solid: true });
      p.part(0, 6, -1, q => { for (let i = 0; i < 5; i++) { q.cyl(Math.cos(i * 1.257) * 1.6, -1.5, Math.sin(i * 1.257) * 1.6, .03, 1.4, '#7a5236', { seg: 4 }); q.ball(Math.cos(i * 1.257) * 1.6, -1.7, Math.sin(i * 1.257) * 1.6, .32, ['#ff7a6b', '#ffd23f', '#7ed957', '#4db8f0', '#b48cff'][i], { seg: 8 }); } q.ring(0, -.1, 0, 1.6, .07, '#7a5236', { rx: PI / 2 }); }, (g, t) => { g.rotation.y = t * .5; });
    },
    people: [{ look: { kind: 'panda', top: '#ff7a9c', hat: 'bow', hatColor: '#b48cff' }, at: [3.6, -4.4], face: -.4 }],
    spots: [{
      id: 'gau', at: [6.5, -2.6], icon: '🧸', name: 'Ôm gấu bông', h: 4.4, lines: () => ['Gấu ơi, ôm một cái nào!', EN('A big hug!')],
      async run(m, y) { m.freeze(true); await m.walk(y.x, y.z); C.player.yaw = PI; m.shot({ x: y.x, z: y.z - 1, y: 2, yaw: 0, dist: 9, pitch: .3 }); await m.say(both('Gấu ơi, ôm một cái nào!', 'A big hug!')); for (let i = 0; i < 6; i++) { const h = m.prop(p => { p.ball(-.16, 0, 0, .24, '#ff5d7a', { seg: 8 }); p.ball(.16, 0, 0, .24, '#ff5d7a', { seg: 8 }); p.cone(0, -.02, 0, .34, .5, '#ff5d7a', { rx: PI, seg: 8 }); }, y.x + (i % 3 - 1) * .8, 2.4, y.z - .6, { shadow: false }); h.move(y.x + (i % 3 - 1) * 1.6, 5 + i * .2, y.z - .6, 1500); G.sfx('pop'); await m.nap(220); } await m.play('cheer', 1300); },
    }],
  });
})();


// ===== Trong nhà: Phòng Khủng Long. Bộ xương cổ dài biết gật đầu, hố cát tìm hoá thạch, ráp xương em ba sừng, thú nhún mào kèn, dấu chân khổng lồ, kính lúp hổ phách, đèn bóng =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const BONE = '#fff3d6', BONE2 = '#ecd9ae', INK = '#2b2140', WOOD = '#8a5a34', ROCK = '#c9b79c', TEAL = '#2fb3a0', TEAL2 = '#1f8f80', GOLD = '#ffc94d';
  const pick = l => l[Math.floor(Math.random() * l.length)], room = () => C.rooms.r_museum;
  // trạng thái của phòng, còn lại sau khi chơi: hoá thạch đã tìm được, em ba sừng đã ráp xong
  const S = { ready: false, got: [], fos: {}, built: false, bone: [], skull: 0, nod: -9, amp: 0, beat: 0, lever: null, lens: null, amber: [] };

  // ---------- hình tiết kiệm tam giác
  const unit = {}, geo = (T, P, N, I) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
  // quả cầu nhiều mặt: d = 'o' (8 tam giác), 0 (20), 1 (80), 2 (180)
  const ball = (p, x, y, z, r, color, d = 0, o = {}) => p.raw(unit['b' + d] || (unit['b' + d] = (() => {
    const T = p.T, s = d === 'o' ? new T.OctahedronGeometry(1, 0) : new T.IcosahedronGeometry(1, d), A = s.attributes.position, P = [], I = [], seen = {};
    for (let i = 0; i < A.count; i++) { const v = [A.getX(i), A.getY(i), A.getZ(i)], k = v.map(a => Math.round(a * 1e3) + 0).join(); if (seen[k] == null) { seen[k] = P.length / 3; P.push(...v); } I.push(seen[k]); }
    return geo(T, P, P, I);
  })()), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), color, o);
  // ống trơn qua các điểm [x, y, z, bán kính]
  const tube = (p, pts, color, n = 6, seg = 5) => {
    const T = p.T, cv = new T.CatmullRomCurve3(pts.map(a => new T.Vector3(a[0], a[1], a[2]))), F = cv.computeFrenetFrames(n), P = [], N = [], I = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, c = cv.getPoint(u), f = u * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(f)), e = f - k, r = pts[k][3] * (1 - e) + pts[k + 1][3] * e, t = cv.getTangent(u), d1 = F.normals[i].clone().addScaledVector(t, -F.normals[i].dot(t)).normalize(), d2 = t.clone().cross(d1);
      for (let j = 0; j < seg; j++) { const a = j / seg * 2 * PI, d = d1.clone().multiplyScalar(cos(a)).addScaledVector(d2, sin(a)); N.push(d.x, d.y, d.z); P.push(c.x + d.x * r, c.y + d.y * r, c.z + d.z * r); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; I.push(a, b, a + seg, b, b + seg, a + seg); }
    return p.raw(geo(T, P, N, I), 0, 0, 0, 1, 1, 1, color);
  };
  // hình phẳng cắt giấy: đứng (mặt về nam) hoặc nằm trên sàn. smooth: bo cong qua các điểm
  const shape = (T, pts, smooth) => new T.ShapeGeometry(new T.Shape(smooth ? new T.CatmullRomCurve3(pts.map(a => new T.Vector3(a[0], a[1], 0)), true).getPoints(smooth).map(v => new T.Vector2(v.x, v.y)) : pts.map(a => new T.Vector2(a[0], a[1]))));
  const mirror = pts => pts.map(a => [-a[0], a[1]]);
  const poly = (p, pts, x, y, z, s, color, o = {}) => p.raw(shape(p.T, o.flip ? mirror(pts) : pts, o.smooth), x, y, z, s, s, 1, color, { flat: 1, ...o });
  const onfloor = (p, pts, x, z, s, ry, color, y, smooth) => p.raw(shape(p.T, pts, smooth).rotateX(-PI / 2), x, y, z, s, 1, s, color, { flat: 1, ry });
  const oval = (n, a = 1, b = 1) => Array.from({ length: n }, (_, i) => [cos(i / n * 2 * PI) * a, sin(i / n * 2 * PI) * b]);
  const tile = (p, x, z, w, d, color, y) => p.raw(unit.tile || (unit.tile = new p.T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, color, { flat: 1 });
  const rod = (p, x, y, z, r, h, color, o = {}) => p.cyl(x, y, z, r, h, color, { seg: 5, open: true, ...o });

  // ---------- bóng, tranh khủng long cắt giấy, đều quay mặt sang trái
  const LONG = [[3.4, 1.1], [2.2, 1.95], [1, 2.35], [-.2, 2.3], [-1, 2.7], [-1.5, 3.6], [-1.9, 4.25], [-2.5, 4.35], [-2.95, 4.05], [-2.8, 3.8], [-2.25, 3.7], [-1.95, 3], [-1.75, 2.1], [-1.4, 1.3], [-.4, .95], [.7, .95], [1.6, 1.25], [2.5, 1.35]];
  const TREX = [[3, 2.1], [1.6, 2.35], [.5, 2.75], [-.2, 3.3], [-.6, 4.05], [-1.2, 4.5], [-2.1, 4.35], [-2.6, 3.95], [-2.5, 3.55], [-1.8, 3.4], [-1.25, 3.1], [-1.2, 2.5], [-1, 1.8], [-.2, 1.25], [.7, 1.35], [1.7, 1.75]];
  const STEG = [[3.3, 1.5], [2, 1.75], [1, 2.4], [-.2, 2.45], [-1.2, 1.9], [-2.1, 1.55], [-2.9, 1.3], [-3.05, .95], [-2.4, .85], [-1.4, .9], [0, .8], [1.3, .95], [2.3, 1.3]];
  const PLATE = [[-1.75, 1.6, .5], [-1.15, 1.85, .7], [-.4, 2.3, .9], [.45, 2.4, .95], [1.25, 2.15, .8], [1.95, 1.65, .6]];
  const WING = [[0, .25], [1.1, 1], [2.6, 1.25], [3.6, .7], [2.6, .55], [1.9, .1], [1.1, .05], [.5, -.3], [0, -.3]];
  const plates = (p, x, y, z, s, c) => PLATE.forEach(([a, b, k]) => poly(p, [[-.42, 0], [0, 1], [.42, 0]], x + a * s, y + (b - .15) * s, z, s * k, c));
  const legs = (p, x, y, z, s, c, l, h) => l.forEach(a => poly(p, [[-.3, 0], [.34, 0], [.26, h], [-.3, h]], x + a * s, y, z, s, c));

  // ---------- năm món hoá thạch trong hố cát (gốc ở chân, cao chừng 0,9), câu nói của hai bé
  const print3 = [[0, -.5], [.28, -.3], [.24, .02], [.62, .35], [.5, .5], [.16, .28], [.1, .8], [0, .95], [-.1, .8], [-.16, .28], [-.5, .5], [-.62, .35], [-.24, .02], [-.28, -.3]];
  const FOS = [
    ['oc', 'Ốc cúc! Ngày xưa nó sống dưới biển.', 'A shell! It is a rock now!', p => { const s = []; for (let i = 0; i <= 13; i++) { const a = i * .92, r = .06 + i * .032; s.push([cos(a) * r, .52 + sin(a) * r, 0, .045 + i * .0125]); } tube(p, s, '#d98d4a', 22, 4); ball(p, 0, .52, 0, .12, '#f3c287', 'o'); ball(p, 0, .04, 0, .4, ROCK, 0, { sy: .3 }); }],
    ['bo', 'Bọ ba thuỳ! Nó già hơn cả khủng long.', 'A trilobite! It is very old.', p => { p.at(0, .12, 0, 0, () => { ball(p, 0, .12, .32, .42, '#6f7f99', 1, { sy: .5, sz: .62 }); for (let i = 0; i < 5; i++) { ball(p, 0, .14 - i * .012, .05 - i * .13, .2, i % 2 ? '#8496b3' : '#6f7f99', 0, { sy: .85, sz: .5 }); for (const s of [-1, 1]) ball(p, s * .24, .07, .05 - i * .13, .2 - i * .014, i % 2 ? '#7789a6' : '#5f6f89', 'o', { sy: .5, sz: .42 }); } for (const s of [-1, 1]) ball(p, s * .2, .3, .38, .08, '#ffe3a8', 'o'); }); ball(p, 0, .03, 0, .62, ROCK, 0, { sy: .16 }); }],
    ['la', 'Lá dương xỉ in trong đá!', 'A leaf! It is in the rock!', p => { p.at(0, 0, 0, 0, () => { p.box(0, 0, 0, .95, 1, .2, '#b9a58a', { rx: -.12 }); const c = '#3f6b4c'; poly(p, [[-.025, 0], [.025, 0], [.01, .84], [-.01, .84]], 0, .08, .13, 1, c, { rx: -.12 }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) poly(p, [[0, 0], [.18, .16], [.36 - i * .045, .14], [.2, .02]], 0, .16 + i * .115, .125 - i * .014, 1, c, { rx: -.12, flip: s < 0 }); }); }],
    ['chan', 'Dấu chân ba ngón! Bùn khô thành đá rồi.', 'A dinosaur footprint!', p => { p.box(0, 0, 0, 1, 1, .2, '#d9b27a', { rx: -.12 }); poly(p, print3, 0, .4, .1, .56, '#8a5f3a', { rx: -.12 }); }],
    ['phan', 'Phân khủng long hoá đá! Hết thối rồi!', 'Dinosaur poop! It is a rock now!', p => { p.box(0, 0, 0, .95, .14, .8, '#ff7a9c'); for (const [y, r] of [[.26, .36], [.48, .26], [.66, .16]]) ball(p, 0, y, 0, r, '#9a6a42', r > .3 ? 1 : 0, { sy: .62 }); p.cone(.02, .7, 0, .1, .2, '#9a6a42', { seg: 6, open: true, rz: -.35 }); for (const [x, y] of [[-.18, .36], [.14, .52]]) ball(p, x, y, .24, .035, '#ffe9b8', 'o'); }],
  ];
  const SLOT = [[-12.25, .62, .12], [-11, .62, .12], [-9.75, .62, .12], [-11.65, 1.12, -.6], [-10.35, 1.12, -.6]];

  // ---------- xương em ba sừng: 5 khúc [chỗ trên bệ x, y, z, độ cao khi nằm dưới sàn, vẽ]. Đầu quay sang trái
  const TRI = [4.5, -1.1], bead = (p, l, r0, r1, c = BONE) => l.forEach(([x, y, z], i) => { const r = r0 + (r1 - r0) * i / (l.length - 1); ball(p, x, y, z || 0, r, i % 2 ? BONE2 : c, 0); });
  const BONES = [
    [.1, 1.65, 0, .55, p => { bead(p, Array.from({ length: 8 }, (_, i) => [-.85 + i * .24, sin(i / 7 * PI) * .14]), .15, .15); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) tube(p, [[-.62 + i * .27, .05, 0, .055], [-.62 + i * .27, -.02, s * .42, .06], [-.58 + i * .27, -.42, s * .42, .055], [-.55 + i * .27, -.66, s * .16, .035]], BONE, 3, 3); }],
    [-.75, 1.2, 0, .7, p => { for (const s of [-1, 1]) { tube(p, [[.05, .3, s * .4, .13], [-.08, -.2, s * .5, .09], [.02, -.72, s * .46, .11]], BONE, 4, 4); ball(p, 0, .3, s * .36, .19, BONE2, 0); ball(p, -.08, -.77, s * .46, .2, BONE, 0, { sy: .4 }); } }],
    [.95, 1.2, 0, .7, p => { for (const s of [-1, 1]) { tube(p, [[0, .3, s * .4, .15], [.16, -.18, s * .46, .1], [-.02, -.72, s * .44, .12]], BONE, 4, 4); ball(p, 0, .32, s * .32, .24, BONE2, 0); ball(p, -.1, -.77, s * .44, .22, BONE, 0, { sy: .4 }); } }],
    [1.1, 1.62, 0, .3, p => bead(p, [[.12, 0], [.36, -.08], [.6, -.2], [.82, -.34], [1.02, -.48], [1.2, -.58]], .16, .06)],
    [-1.1, 1.72, .05, .7, p => { ball(p, 0, .12, -.18, .78, BONE, 1, { sz: .2, rx: .3 }); ball(p, 0, .1, -.08, .6, BONE2, 1, { sz: .2, rx: .3 }); for (let i = 0; i < 7; i++) { const a = -.35 + i * (PI + .7) / 6; ball(p, cos(a) * .76, .12 + sin(a) * .74, -.2 - sin(a) * .2, .13, i % 2 ? '#ffb98a' : GOLD, 'o'); }
      ball(p, 0, -.05, .3, .4, BONE, 1, { sy: .85, sz: 1.15 }); ball(p, 0, -.2, .72, .24, BONE2, 0, { sy: .9 }); p.cone(0, .02, .66, .1, .32, '#ffffff', { seg: 6, open: true, rx: .5 });
      for (const s of [-1, 1]) { p.cone(s * .24, .2, .28, .11, .72, '#ffffff', { seg: 6, open: true, rx: .55, rz: -s * .22 }); ball(p, s * .31, .04, .53, .13, '#7a5236', 0, { sz: .6 }); ball(p, s * .32, .08, .6, .04, '#ffffff', 'o'); } tube(p, [[-.3, -.22, .58, .02], [0, -.32, .9, .025], [.3, -.22, .58, .02]], '#a8743f', 6, 3); }],
  ];
  const SKULL_RY = -PI / 2 + .75, LAY = [[-1.75, 1.75], [-.55, 1.95], [.55, 1.7], [1.7, 1.9], [-2.8, 1]];
  const setBone = (i, x, y, z) => { const g = S.bone[i]; g.position.set(TRI[0] + x, y, TRI[1] + z); g.rotation.set(0, i === 4 ? SKULL_RY : 0, 0); g.scale.setScalar(1); };
  const home = i => setBone(i, BONES[i][0], BONES[i][1] + .3, BONES[i][2]), lay = (i, k) => { setBone(i, LAY[k][0], BONES[i][3], LAY[k][1]); if (i !== 4) S.bone[i].rotation.y = k * .9; };

  // ---------- con trong hổ phách phóng to (nhìn trong mặt kính, rộng chừng 1,6)
  const BR = '#4a2a14', BUGS = [
    ['Con muỗi ngày xưa kìa!', 'A tiny mosquito!', p => { ball(p, 0, .1, 0, .2, BR, 1); ball(p, .3, -.12, 0, .36, BR, 1, { sy: .4, rz: -.5 }); ball(p, -.24, .16, 0, .13, BR, 0); rod(p, -.3, .12, 0, .02, .5, BR, { rz: 2.2, seg: 4 }); for (const a of [.35, .8]) ball(p, .3, .35 + a * .15, -.04, .4, '#ffe9c0', 0, { sy: .28, sz: .08, rz: a }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) tube(p, [[0, 0, 0, .02], [s * (.25 + i * .06), -.1 - i * .06, .05, .02], [s * (.4 + i * .1), -.6 + i * .05, .05, .015]], BR, 3, 3); }],
    ['Con kiến ngày xưa kìa!', 'A tiny ant!', p => { for (const [x, y, r] of [[-.48, .08, .2], [-.12, 0, .16], [.34, .02, .3]]) ball(p, x, y, 0, r, BR, 1, { sy: .8 }); for (const s of [0, 1]) tube(p, [[-.58, .2, 0, .02], [-.72 - s * .06, .42, 0, .02], [-.95 + s * .12, .5 + s * .1, 0, .02]], BR, 3, 3); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) tube(p, [[-.15 + i * .05, 0, 0, .025], [-.35 + i * .25, s * .38, .04, .025], [-.55 + i * .42, s * .68, .04, .02]], BR, 3, 3); }],
    ['Con nhện ngày xưa kìa!', 'A tiny spider!', p => { ball(p, .16, 0, 0, .33, BR, 1); ball(p, -.24, 0, 0, .2, BR, 1); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) tube(p, [[-.2, 0, 0, .025], [-.55 + i * .32, s * .5, .05, .025], [-.78 + i * .5, s * .76, .05, .02]], BR, 3, 3); }],
    ['Bông hoa bé xíu ngày xưa kìa!', 'A tiny flower!', p => { for (let i = 0; i < 6; i++) ball(p, cos(i * PI / 3) * .34, sin(i * PI / 3) * .34 + .1, 0, .28, '#fff0c9', 0, { sy: .6, sz: .3, rz: i * PI / 3 }); ball(p, 0, .1, .1, .17, '#e8743c', 1); rod(p, 0, -.75, 0, .035, .7, '#5b7a3a', { seg: 4 }); ball(p, .2, -.5, 0, .2, '#5b7a3a', 'o', { sy: .4, sz: .3, rz: .5 }); }],
    ['Lông khủng long bé xíu kìa!', 'A dinosaur feather!', p => { tube(p, [[-.55, -.65, 0, .03], [-.05, 0, 0, .03], [.5, .6, 0, .015]], BR, 5, 3); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const u = i / 8, k = .34 - Math.abs(u - .4) * .3; ball(p, -.36 + u * .8 - s * k * .55, -.4 + u * .92 + s * k * .75, 0, k, i % 2 ? '#8a5530' : '#6b3f22', 'o', { sy: .22, sz: .1, rz: s > 0 ? 1.75 : -.2 }); } }],
  ];
  const AM = [8.4, 9.9, 11.4], LENS_Y = 2.08;

  // ---------- bóng trên tường: tên, lời, cách vẽ (chân là phần cử động), cách hai bé bắt chước
  const DK = '#3a2a55', leg = (p, x, h, i, k = 1) => p.part(x, h, .01, q => poly(q, [[-.32, .3], [.32, .3], [.26, -h], [-.4, -h]], 0, 0, 0, 1, DK), (g, t) => { g.rotation.z = sin(t * 4 * k + i * PI) * .24; }), glad = (p, x, y) => poly(p, oval(8, .1, .12), x, y, .03, 1, '#fff3c4');
  const SHOW = [
    ['Cổ dài đi chậm, thịch, thịch!', 'Long neck! Stomp, stomp!', p => { [-.95, -.45, .75, 1.3].forEach((x, i) => leg(p, x, 1.3, i, .8)); poly(p, LONG, 0, 0, 0, 1, DK, { smooth: 44 }); glad(p, -2.45, 4.12); }, (a, t) => { const u = sin(t * 3.2); a.rig.armR.rotation.set(0, 0, -2.9 + sin(t * 1.6) * .2); a.rig.legL.rotation.x = -Math.max(0, u) * .9; a.rig.legR.rotation.x = -Math.max(0, -u) * .9; a.root.position.y += Math.abs(u) * .1; a.root.rotation.z = u * .08; }, .85],
    ['Tay ngắn xíu mà đi oai chưa!', 'Tiny arms! Big steps!', p => { leg(p, -.2, 1.7, 0, 1.4); leg(p, .4, 1.7, 1, 1.4); poly(p, TREX, 0, 0, 0, 1, DK, { smooth: 44 }); glad(p, -1.6, 4.1); p.part(-1.15, 2.3, .02, q => poly(q, [[0, .12], [-.5, .1], [-.55, -.12], [0, -.12]], 0, 0, 0, 1, DK), (g, t) => { g.rotation.z = .2 + sin(t * 11) * .35; }); }, (a, t) => { const u = sin(t * 5.6); for (const k of ['armL', 'armR']) a.rig[k].rotation.set(-1.5 + sin(t * 11) * .25, 0, 0); a.rig.legL.rotation.x = u * .7; a.rig.legR.rotation.x = -u * .7; a.root.position.y += Math.abs(cos(t * 5.6)) * .16; a.root.rotation.z = u * .1; }, 1.3],
    ['Thằn lằn bay! Nó không phải khủng long.', 'Flap, flap! Fly high!', p => { poly(p, [[-.35, 2.3], [-.2, 3.1], [-.55, 3.5], [-1.5, 3.35], [-.6, 3.75], [-.1, 4.2], [.1, 3.6], [.3, 3], [.35, 2.3], [0, 1.6]], 0, 0, 0, 1, DK); glad(p, -.35, 3.56); for (const s of [-1, 1]) p.part(s * .15, 2.7, .01, q => poly(q, WING, 0, 0, 0, .78, DK, { flip: s < 0 }), (g, t) => { g.rotation.z = s * sin(t * 5) * .4; }); }, (a, t) => { const u = sin(t * 5); a.rig.armL.rotation.set(0, 0, 1.55 + u * .6); a.rig.armR.rotation.set(0, 0, -1.55 - u * .6); a.root.position.y += .3 + sin(t * 2.5) * .22; a.root.rotation.z = sin(t * 1.7) * .14; }, 2.2],
    ['Lưng có tấm xương, lắc lư nào!', 'Wiggle, wiggle, wiggle!', p => { [-1.2, -.75, .7, 1.15].forEach((x, i) => leg(p, x, 1.05, i)); poly(p, STEG, 0, 0, 0, 1, DK, { smooth: 40 }); plates(p, 0, 0, .01, 1, DK); for (const a of [.2, .7]) poly(p, [[0, 0], [.1, .6], [.2, 0]], 2.4 + a, 1.45, .01, 1, DK); glad(p, -2.65, 1.22); }, (a, t) => { const u = sin(t * 4.4); a.rig.armL.rotation.set(-1.5 + u * .4, 0, 0); a.rig.armR.rotation.set(-1.5 - u * .4, 0, 0); a.rig.legL.rotation.x = -.6 - u * .4; a.rig.legR.rotation.x = -.6 + u * .4; a.root.rotation.x = .28; a.root.rotation.z = u * .17; }, 1.1],
  ];

  // ---------- thú nhún mào kèn: ba phần cùng nghiêng quanh gốc theo nhịp S.amp
  const RB = [9.7, .3], RY = -1.12, tilt = t => sin(t * 4.2) * .15 * S.amp;
  const rock = (g, t, h, f, nod = 0, turn = 0) => { const a = tilt(t), F = f * cos(a) + h * sin(a); g.rotation.order = 'YXZ'; g.rotation.set(a + nod, RY + turn, 0); g.position.set(RB[0] + sin(RY) * F, .35 + h * cos(a) - f * sin(a), RB[1] + cos(RY) * F); };

  // vật gắn thêm vào phòng, tự điều khiển khi chơi (không phải p.part)
  const ext = draw => { const q = new C.Paint(); draw(q); const g = q.mesh(); room().g.add(g); S.more = (S.more || 0) + q.all; return g; };
  const showFos = i => { const s = SLOT[S.got.indexOf(i)]; if (!S.fos[i]) S.fos[i] = ext(FOS[i][3]); S.fos[i].position.set(...s); S.fos[i].scale.setScalar(.92); S.fos[i].visible = true; };
  function setup() {
    if (S.ready || !room().g) return; S.ready = true; const T = window.THREE, g = room().g;
    S.bone = BONES.map(b => ext(b[4])); S.bone.forEach((_, i) => lay(i, i));
    S.lever = ext(p => { rod(p, 0, 0, 0, .06, .8, '#c3ccd8', { seg: 6 }); ball(p, 0, .85, 0, .17, '#ff5d6c', 1); }); S.lever.position.set(7.35, .72, 1.75); S.lever.rotation.z = .6;
    S.lens = ext(p => { p.ring(0, 0, 0, 1.12, .11, GOLD, { seg: 20 }); rod(p, 0, -1.25, 0, .09, .2, WOOD, { seg: 6 }); p.box(0, -1.3, 0, .7, .16, .3, WOOD); for (const s of [-1, 1]) ball(p, s * 1.2, 0, 0, .14, '#ff8a5c', 'o'); }); S.lens.position.set(7.75, LENS_Y, -5.25);
    // kính trong và tia đèn: mỗi thứ một hình gộp
    const clear = (l, color, opacity) => { const P = [], I = []; l.forEach(a => { const k = P.length / 3; P.push(...a.attributes.position.array); for (const i of a.index.array) I.push(k + i); }); const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(P, 3)); b.setIndex(I); const m = new T.Mesh(b, new T.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: T.DoubleSide, fog: false })); m.renderOrder = 3; g.add(m); S.more += I.length / 3; return m; };
    clear([new T.BoxGeometry(2.9, .5, 1.3).translate(11.2, 1, 6.1)], '#dff6ff', .28);
    S.glass = clear([new T.CircleGeometry(1.05, 22)], '#e8fbff', .3); g.remove(S.glass); S.lens.add(S.glass);
    const beam = (x, tx, ty, r) => { const o = new T.Vector3(x, 7.3, -3.1), d = new T.Vector3(tx, ty, -5.9).sub(o), L = d.length(); return new T.CylinderGeometry(.16, r, L, 12, 1, true).translate(0, -L / 2, 0).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, -1, 0), d.normalize())).translate(o.x, o.y, o.z); };
    S.beams = clear([beam(-4.6, -3.4, .5, 1.5), beam(0, -.6, .5, 1.7), beam(4.4, 3.2, .5, 1.4)], '#fff0b8', .1);
  }

  C.room({
    id: 'r_museum', block: 'museum', door: [-3.5, -2.5], icon: '🦕', name: 'Phòng Khủng Long', size: [26, 17], wall: '#3f8f92', floor: '#ecd9b4', plank: '#dcc496', bg: '#7fdbff', high: 8, state: S,
    enter: setup,
    build(p) {
      // ---- sàn: gạch hai màu, thảm vòng quanh bệ, vết chân nhỏ dẫn từ cửa vào
      for (let i = 0; i < 13; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) tile(p, -12 + i * 2, -7.4 + j * 2.1, 2, 2.1, '#e0c793', .035);
      tile(p, -.2, -3.6, 12.4, 1.5, '#c8553d', .05); tile(p, -.2, -3.6, 12, 1.15, '#e0704f', .06);
      for (let i = 0; i < 5; i++) onfloor(p, print3, 1.3 + sin(i * 1.3) * .5 + (i % 2 ? .45 : -.45), 6.2 - i * 1.65, .62, -.1, '#c49a5e', .06);

      // ---- tranh tường thời khủng long: trời chiều, núi lửa ngủ, đồi, hồ, dương xỉ
      const z = -8.4, W = (pts, d, c, sm) => poly(p, pts, 0, 0, z + d, 1, c, sm ? { smooth: sm } : {});
      p.raw(unit.wall || (unit.wall = new p.T.PlaneGeometry(1, 1).translate(0, .5, 0)), 0, .5, z, 26, 7.5, 1, '#ffbf8c', { flat: 1, top: '#4f9fc0' });
      poly(p, oval(18), 2.3, 5.5, z + .015, .85, '#ffe08a'); poly(p, oval(18), 2.3, 5.5, z + .012, 1.15, '#ffd29a');
      W([[-13, 2.6], [-11.5, 4.1], [-9.6, 3.2], [-7.6, 4.6], [-5.4, 3.3], [-3.2, 4], [-1, 3], [-1, .5], [-13, .5]], .02, '#7a8fc0');
      W([[4.2, .6], [6.4, 4.2], [7.2, 5.6], [8.4, 5.6], [9.3, 4.1], [12.2, .6]], .03, '#8a6a9c'); W([[7.2, 5.6], [8.4, 5.6], [8.75, 5], [8.35, 4.6], [8, 5], [7.6, 4.3], [7.25, 4.9], [6.95, 5.2]], .04, '#ff9f5a');
      for (const [x, y, r] of [[7.9, 6.05, .5], [8.5, 6.5, .62], [9.4, 6.85, .75]]) poly(p, oval(10, 1, .75), x, y, z + .045, r, '#ffe9d6');
      W([[-13, 1.9], [-10, 2.7], [-6.5, 1.9], [-2.5, 2.9], [1.5, 2.1], [5.5, 2.9], [9.5, 2.1], [13, 3], [13, .5], [-13, .5]], .06, '#3f9a7c', 0); W([[-6, 1.6], [-3, 1.9], [1, 1.7], [4.5, 1.9], [6.4, 1.5], [3, 1.1], [-3, 1.1]], .075, '#8fd6e8', 20);
      const D = (pts, x, y, s, c, l, h, o = {}) => { legs(p, x, y, z + .085, s, c, l, h); poly(p, pts, x, y, z + .09, s, c, { smooth: 32, ...o }); };
      D(LONG, 4.6, 1.7, .52, '#d9694f', [-.9, -.4, .7, 1.2], 1.4); D(LONG, 6.6, 1.5, .34, '#f0a04b', [-.9, -.4, .7, 1.2], 1.4); plates(p, -5.4, 1.45, z + .085, .5, '#ffd76a'); D(STEG, -5.4, 1.45, .5, '#c65a8a', [-1.1, -.7, .7, 1.1], 1.2);
      for (const [x, y, s, c] of [[-4.2, 6.2, .36, '#b9476a'], [-2.6, 6.9, .26, '#8a4f9e'], [4.9, 6.9, .28, '#b9476a']]) { for (const f of [0, 1]) poly(p, WING, x, y, z + .05, s, c, { flip: f }); poly(p, [[-.3, 0], [0, .35], [-.2, .75], [-1, .8], [0, 1.1], [.5, 1.05], [.3, 0], [0, -.8]], x, y, z + .055, s, c); }
      W([[-13, 1.2], [-9, 1.5], [-4, 1], [1, 1.3], [7, 1], [13, 1.6], [13, .5], [-13, .5]], .1, '#1f6f63');
      const frond = (x, y, n, L, c, d) => { for (let i = 0; i < n; i++) { const a = PI * (.12 + .76 * i / (n - 1)), dx = cos(a) * L, dy = sin(a) * L; poly(p, [[0, 0], [dx * .5 - dy * .1, dy * .55 + dx * .1], [dx, dy * .72], [dx * .5 + dy * .1, dy * .42 - dx * .1]], x, y, z + d, 1, c); } };
      for (const [x, L] of [[-6.6, 1.4], [6.2, 1.5], [12.4, 1.8], [-1.6, 1], [3, 1.1]]) frond(x, .5, 7, L, x > 0 ? '#2f9a6a' : '#3aa66f', .115);
      for (const [x, h] of [[-6.9, 5.3], [12.1, 5.6]]) { poly(p, [[-.22, 0], [.22, 0], [.1, h - .4], [-.1, h - .4]], x, .5, z + .11, 1, '#6b4a3a'); frond(x, h - .1, 8, 1.35, '#2a8a5e', .12); frond(x, h - .35, 6, 1.1, '#3aa66f', .125); }
      for (const sd of [-1, 1]) p.at(sd * 12.97, 0, 0, -sd * PI / 2, q => {   // hai tường bên vẽ tiếp trời, đồi
        const V = (pts, d, c) => poly(q, pts, 0, 0, d, 1, c); q.raw(unit.wall, 0, 0, 0, 17, 8, 1, '#ffbf8c', { flat: 1, top: '#4f9fc0' });
        V(sd < 0 ? [[-8.5, 2.6], [-6, 4.2], [-3.5, 3], [-.5, 3.9], [3, 2.8], [6, 3.8], [8.5, 2.6], [8.5, 0], [-8.5, 0]] : [[-8.5, 2.2], [-5, 3.7], [-2, 2.9], [2, 4.1], [5.5, 3], [8.5, 3.6], [8.5, 0], [-8.5, 0]], .01, '#7a8fc0'); V([[-8.5, 1.9], [-5, 2.6], [-1, 1.9], [3, 2.7], [8.5, 1.9], [8.5, 0], [-8.5, 0]], .02, '#3f9a7c'); V([[-8.5, 1.2], [-3, 1.5], [3, 1], [8.5, 1.2], [8.5, 0], [-8.5, 0]], .03, '#1f6f63'); q.box(0, 0, .03, 17, .5, .06, '#fffaf0');
      });
      p.sign(.4, 6.75, -8.2, 'PHÒNG KHỦNG LONG', { w: 6.6, h: .95, bg: '#17766b', fg: '#fff6df', frame: GOLD });

      // ---- bộ xương cổ dài trên bệ đất
      p.box(-.3, 0, -5.9, 10.4, .3, 2.9, '#6b4a3a', { solid: true }); p.box(-.3, .3, -5.9, 10, .2, 2.5, '#d9a662'); p.box(-.3, .1, -4.43, 9.8, .1, .06, GOLD);
      // biển tên treo cao dưới cổ, hai dòng chữ to, không ai đứng che được
      ['CỔ DÀI', 'ĂN LÁ CÂY'].forEach((s, i) => p.sign(-5.45, 3.98 - i * .8, -8.12, s, { w: 3, h: .8, bg: '#fff6df', fg: '#6b4a3a', board: false })); p.box(-5.45, 3.06, -8.22, 3.24, 1.84, .1, '#8a5a34');
      p.at(0, .4, -5.9, 0, q => {
        const back = (a, b, n) => { const cv = new q.T.CatmullRomCurve3([[-2.1, 4.1], [-.4, 4.4], [1.3, 4.05], [2.5, 3.4], [3.5, 2.5], [4.4, 1.95], [5.2, 1.9]].map(v => new q.T.Vector3(v[0], v[1], 0))); for (let i = 0; i < n; i++) { const u = i / (n - 1), v = cv.getPoint(u), r = .27 * (1 - u * .72); ball(q, v.x, v.y, 0, r, i % 2 ? BONE2 : BONE); if (u < .8) q.cone(v.x, v.y + r * .5, 0, r * .5, r * 1.7, BONE, { seg: 3, open: true }); } }; back(0, 1, 18);
        for (let i = 0; i < 7; i++) { const x = -1.9 + i * .43, w = .95 - Math.abs(i - 2.5) * .07, b = 4.25 + sin(i / 6 * PI) * .12; for (const s of [-1, 1]) tube(q, [[x, b, s * .1, .08], [x - .05, b - .25, s * w * .85, .085], [x + .02, b - 1.15, s * w, .075], [x + .12, b - 1.85, s * w * .4, .05]], BONE, 4, 3); }
        for (const s of [-1, 1]) {
          tube(q, [[-1.95, 3.7, s * .85, .2], [-1.75, 2.5, s * .95, .13], [-1.95, 2, s * .95, .17], [-1.85, .4, s * .95, .15]], BONE, 5, 4); tube(q, [[1.3, 3.85, s * .75, .24], [1.05, 2.4, s * .9, .15], [1.3, 1.95, s * .9, .2], [1.35, .4, s * .9, .16]], BONE, 5, 4);
          ball(q, -1.7, 3.9, s * .8, .5, BONE2, 0, { sy: 1.1, sz: .3, rz: .3 }); ball(q, 1.35, 3.95, s * .55, .6, BONE2, 0, { sy: .75, sz: .5 });
          for (const x of [-1.95, 1.25]) for (const t of [-.2, 0, .2]) ball(q, x - .16, .16, s * .92 + t, .17, BONE, 'o', { sx: 1.6 });
        }
        for (const x of [-1.2, 3]) rod(q, x, 0, 0, .05, x > 0 ? 2.8 : 4.2, '#5b6478');
      });
      p.part(-2.1, 4.5, -5.9, q => {   // cổ và đầu: gật khi có chuyện vui
        const cv = new q.T.CatmullRomCurve3([[0, 0], [-.8, .35], [-1.6, 1], [-2.2, 1.85], [-2.7, 2.45]].map(v => new q.T.Vector3(v[0], v[1], 0))); for (let i = 0; i < 12; i++) { const v = cv.getPoint(i / 11), r = .27 - i * .009; ball(q, v.x, v.y, 0, r, i % 2 ? BONE : BONE2); q.cone(v.x + .03, v.y + r * .4, 0, r * .5, r * 1.3, BONE, { seg: 4, open: true, rz: -.5 }); }
        q.at(-2.95, 2.7, .1, -PI / 2 + .5, h => { ball(h, 0, .1, 0, .46, BONE, 1, { sy: .9 }); ball(h, 0, -.02, .5, .36, BONE, 1, { sy: .72, sz: 1.2 }); ball(h, 0, -.3, .36, .32, BONE2, 1, { sy: .4, sz: 1.6 }); for (const s of [-1, 1]) { ball(h, s * .32, .16, .32, .16, '#7a5236', 0, { sz: .7 }); ball(h, s * .33, .21, .42, .05, '#ffffff', 'o'); ball(h, s * .13, .1, .88, .06, '#7a5236', 'o'); } tube(h, [[-.33, -.12, .5, .025], [-.16, -.21, .86, .03], [.16, -.21, .86, .03], [.33, -.12, .5, .025]], '#a8743f', 6, 3); });
      }, (g, t) => { setup(); const u = t - S.nod; g.rotation.z = sin(t * .7) * .02 + (u < 2.6 ? Math.abs(sin(u * 3.6)) * .2 : 0) + S.beat * (.09 + sin(t * 4.2) * .09); });
      for (let i = 0; i < 6; i++) { const x = -5.6 + i * 2.1; rod(p, x, 0, -3.95, .07, 1, GOLD, { seg: 6 }); ball(p, x, 1.02, -3.95, .15, GOLD, 'o'); if (i < 5) tube(p, [[x, .92, -3.95, .045], [x + 1.05, .66, -3.95, .045], [x + 2.1, .92, -3.95, .045]], '#c8354f', 4, 3); }
      for (const [x, s] of [[-4.9, .8], [3.6, .8]]) for (let i = 0; i < 7; i++) { const a = i * .898; ball(p, x + cos(a) * .5 * s, .5 + .35 * s, -5 + sin(a) * .4 * s, .7 * s, i % 2 ? '#4aa84e' : '#6cc95a', 'o', { sy: .15, sz: .32, ry: -a, rz: .55 }); }

      // ---- thằn lằn bay treo cao và giàn đèn rọi
      p.box(0, 7.6, -3.1, 15, .12, .16, '#39424f'); for (const x of [-6.6, -4.6, 0, 4.4, 6.6]) { p.cyl(x, 7.2, -3.1, .22, .42, '#39424f', { r2: .13, seg: 7, open: true, rx: .35 }); ball(p, x, 7.22, -3.16, .17, '#fff7c4', 'o'); }
      p.part(9, 6.3, -4.4, q => { for (const s of [-1, 1]) rod(q, s * .5, .2, 0, .015, 1.6, '#39424f', { seg: 3 }); q.at(0, 0, 0, -.5, h => { ball(h, 0, 0, 0, .36, '#e8743c', 1, { sz: 2 }); ball(h, 0, .2, .85, .32, '#e8743c', 1); h.cone(0, .16, 1.05, .15, .8, GOLD, { seg: 6, open: true, rx: PI / 2 }); h.cone(0, .35, .7, .14, .7, '#17766b', { seg: 5, open: true, rx: -1.1 }); for (const s of [-1, 1]) { ball(h, s * .23, .3, 1.02, .07, INK, 'o'); const w = s < 0 ? mirror(WING) : WING; h.raw(shape(h.T, w).rotateX(-PI / 2 + .12), s * .2, .1, 0, .72, 1, .95, '#ffb070', { flat: 1 }); h.raw(shape(h.T, w.map(a => [a[0], -a[1]])).rotateX(PI / 2 + .12), s * .2, .08, 0, .72, 1, .95, '#e08a4a', { flat: 1 }); } }); }, (g, t) => { g.rotation.y = sin(t * .5) * .25; g.rotation.z = sin(t * .9) * .07; });

      // ---- góc đèn bóng: màn vải, rèm đỏ, máy chiếu, gối ngồi
      p.box(-9.9, 1.25, -8.3, 5.7, 5.5, .16, '#7a3b2e'); p.box(-9.9, 1.45, -8.24, 5.3, 5.1, .14, '#fff0cf'); legs(p, -9.9, 2, -8.16, .72, '#f3ddac', [-.9, -.4, .7, 1.2], 1.4); poly(p, LONG, -9.9, 2, -8.155, .72, '#f3ddac', { smooth: 36 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cyl(-9.9 + s * (2.95 - i * .24), .9, -8.05, .15, 5.7, i % 2 ? '#a82f45' : '#c8354f', { seg: 5, open: true }); for (let i = 0; i < 7; i++) ball(p, -12.3 + i * .8, 6.75, -8.05, .5, i % 2 ? '#a82f45' : '#c8354f', 'o', { sy: .7, sz: .4 });
      p.cyl(-9.9, 0, -2.1, .4, .6, WOOD, { seg: 7, open: true, solid: true }); p.box(-9.9, .6, -2.1, .8, .42, .9, '#5b6478'); p.cyl(-9.9, .82, -2.55, .17, .3, GOLD, { seg: 8, rx: -PI / 2, r2: .22 }); for (const s of [-.2, .28]) p.cyl(-9.98, 1.2, -2.1 + s, .2, .08, '#c3ccd8', { seg: 9, rz: PI / 2 });
      for (const [x, c] of [[-12, '#ff8a5c'], [-7.5, '#4db8f0']]) p.cyl(x, 0, -3, .55, .28, c, { seg: 10, r2: .48 });

      // ---- bệ trưng bày hoá thạch (hai bậc) bên trái
      p.box(-11, 0, .12, 3.9, .6, .85, '#fffaf0', { solid: true }); p.box(-11, 0, -.6, 3.9, 1.1, .7, '#f4e6c8', { solid: true }); for (const [x, y, d] of SLOT) { p.box(x, y - .02, d, .98, .04, .62, '#c8354f'); } p.sign(-11, .12, .56, 'CON TÌM ĐƯỢC!', { w: 2.6, h: .4, bg: '#17766b', fg: '#fff6df', board: false });

      // ---- hố cát khai quật
      p.at(-8.4, 0, 4.7, 0, q => {
        onfloor(q, oval(14, 2.9, 1.95), 0, 0, 1, 0, '#c98f4c', .07); onfloor(q, oval(14, 2.6, 1.7), 0, 0, 1, 0, '#e8bd7c', .09); for (const [x, d, r] of [[-1.5, .7, .6], [1.4, .8, .7], [1.7, -.5, .45]]) onfloor(q, oval(9, 1, .6), x, d, r, 0, '#dcab66', .1);
        for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; if (sin(a) < -.75) continue; ball(q, cos(a) * 2.85, .1, sin(a) * 1.9, .3 + (i % 3) * .06, ['#c9b79c', '#b9a58a', '#d8c8ae'][i % 3], 0, { sy: .7, ry: i }); }
        for (const [x, d] of [[-2.7, 1.8], [2.7, 1.8]]) { rod(q, x, 0, d, .06, .95, WOOD); poly(q, [[0, 0], [.5, .18], [0, .36]], x + .05, .58, d, 1, '#ff8a5c'); }
        q.at(-3.9, 0, -.3, .5, h => { h.cyl(0, 0, 0, .3, .5, '#ff5d6c', { r2: .38, seg: 9, open: true }); onfloor(h, oval(9), 0, 0, .36, 0, '#d9a662', .46); rod(h, .1, .3, 0, .045, .75, WOOD, { rz: -.3 }); });
        for (const [x, d, r] of [[-1.9, -.6, .3], [2, .9, .5]]) { rod(q, x, .12, d, .07, .7, BONE, { rz: PI / 2 + .2, ry: r * 4 }); }
      });
      // giá đồ nghề trên tường trái
      p.at(-12.86, 1.9, 5.2, PI / 2, q => { q.box(0, 0, 0, 3.4, 1.9, .12, '#c98a4b'); for (const [x, c] of [[-1.2, '#4db8f0'], [-.5, GOLD], [.2, '#ff7a9c']]) { q.box(x, .75, .12, .12, .8, .08, WOOD); q.box(x, .35, .12, .36, .42, .12, c); } rod(q, .9, .7, .14, .05, .95, WOOD); q.box(.9, .3, .14, .4, .5, .06, '#c3ccd8'); });

      // ---- dấu chân khổng lồ in trong phiến đá
      p.at(-1.7, 0, .4, 0, q => {
        onfloor(q, [[-2.1, -2.3], [2, -2.4], [2.3, -.4], [2.1, 2], [.6, 2.4], [-1.9, 2.2], [-2.3, .3]], 0, 0, 1, 0, '#b08d62', .07); onfloor(q, [[-2, -2.2], [1.9, -2.3], [2.2, -.4], [2, 1.9], [.6, 2.3], [-1.8, 2.1], [-2.2, .3]], 0, 0, 1, 0, '#cfae80', .085);
        const F = [[0, -1.85], [.9, -1.6], [1.4, -.6], [1.4, .5], [1, 1.2], [0, 1.4], [-1, 1.2], [-1.4, .5], [-1.4, -.6], [-.9, -1.6]]; onfloor(q, F, 0, 0, 1.07, 0, '#e6cba2', .1, 28); onfloor(q, F, 0, 0, 1, 0, '#94704a', .115, 28); onfloor(q, F, 0, .06, .86, 0, '#a8835a', .13, 28);
        for (const [x, d, r] of [[-1.05, -1.35, .36], [-.38, -1.65, .4], [.38, -1.65, .4], [1.05, -1.35, .36]]) { onfloor(q, oval(10, 1, 1.15), x, d, r * 1.2, 0, '#e6cba2', .1); onfloor(q, oval(10, 1, 1.15), x, d, r, 0, '#94704a', .12); }
      });

      // ---- bệ em ba sừng, thùng đồ
      p.box(TRI[0], 0, TRI[1], 3.9, .3, 1.7, '#6b4a3a', { solid: true }); p.box(TRI[0], .28, TRI[1], 3.7, .05, 1.5, '#ff9f5a'); p.sign(TRI[0], .03, TRI[1] + .87, 'EM BA SỪNG', { w: 1.7, h: .26, bg: '#fff6df', fg: '#6b4a3a', board: false });

      // ---- bàn hổ phách, đường ray cho kính lúp
      p.box(9.9, 0, -5.6, 5, .62, .95, '#8a5a34', { solid: true }); p.box(9.9, .62, -5.6, 5.2, .1, 1.1, '#fffaf0'); for (let i = 0; i < 4; i++) p.box(8.1 + i * 1.2, .1, -5.12, 1, .44, .06, i % 2 ? '#c98a4b' : '#b5763a'); for (const d of [-5.35, -5.15]) rod(p, 12.3, .75, d, .03, 4.9, '#c3ccd8', { rz: PI / 2, seg: 4 });
      for (const [i, x] of AM.entries()) { p.cyl(x, .72, -5.72, .38, .08, '#17766b', { seg: 9, r2: .32 }); ball(p, x, 1.03, -5.72, .29, ['#ffa51f', '#ff8a1a', '#ffb93a'][i], 1, { sy: .86 }); ball(p, x + .04, 1.05, -5.45, .055, '#5a2f10', 'o'); ball(p, x - .1, 1.17, -5.5, .05, '#fff3c4', 'o'); }

      // ---- thú nhún mào kèn: bệ tròn, lò xo, hộp cần gạt
      p.cyl(RB[0], 0, RB[1], 1.75, .3, '#c8354f', { seg: 16 }); p.cyl(RB[0], .3, RB[1], 1.6, .06, GOLD, { seg: 16 }); p.post(RB[0], RB[1], 1.65); p.box(7.35, 0, 1.75, .7, .75, .6, '#5b6478', { solid: true }); p.box(7.35, .2, 2.03, .5, .35, .06, GOLD);
      p.part(RB[0], .35, RB[1], q => {
        ball(q, 0, 1.5, 0, 1, TEAL, 2, { sx: .82, sy: .8, sz: 1.2 }); ball(q, 0, 1.28, .16, .86, '#d9f6bd', 1, { sx: .8, sy: .75, sz: 1.18 });
        for (const s of [-1, 1]) { q.cyl(s * .48, .1, -.2, .24, 1.1, TEAL2, { r2: .4, seg: 7, open: true }); q.cyl(s * .48, 0, .04, .4, .24, TEAL2, { r2: .28, seg: 8 }); tube(q, [[s * .55, 1.5, .8, .15], [s * .68, 1.15, 1.1, .11], [s * .6, 1.02, 1.42, .12]], TEAL2, 3, 5); q.ring(s * .82, 1.55, -.15, .24, .07, GOLD, { ry: PI / 2, seg: 8 }); ball(q, s * .84, 1.55, -.15, .1, '#fffaf0', 'o'); for (const d of [-.7, .55]) ball(q, s * .74, 1.75, d, .07, '#c3ccd8', 'o'); }
        q.soft(0, 2.16, -.12, .8, .2, .95, '#ff5d6c', { b: .09 }); q.box(0, 2.25, -.62, .7, .4, .14, '#e8485a'); rod(q, -.45, 2.45, .42, .05, .9, GOLD, { rz: -PI / 2 });
      }, (g, t) => rock(g, t, 0, 0));
      p.part(RB[0], 2, RB[1], q => {
        tube(q, [[0, -.25, -.15, .55], [0, .4, .3, .4], [0, 1.05, .45, .34]], TEAL, 5, 9); ball(q, 0, 1.3, .55, .46, TEAL, 1); ball(q, 0, 1.16, .98, .36, TEAL, 1, { sy: .72, sz: 1.2 }); ball(q, 0, 1.05, 1.32, .27, '#ff9f5a', 1, { sy: .55 });
        tube(q, [[0, 1.55, .65, .2], [0, 1.95, .2, .2], [0, 2.15, -.4, .16], [0, 2.1, -.85, .1]], '#ff8a5c', 6, 6); q.ring(0, .35, .28, .44, .07, GOLD, { rx: PI / 2 - .4, seg: 12 });
        for (const s of [-1, 1]) { ball(q, s * .31, 1.42, .82, .15, '#ffffff', 1); ball(q, s * .345, 1.42, .92, .1, INK, 0); ball(q, s * .35, 1.48, 1, .035, '#ffffff', 'o'); ball(q, s * .31, 1.56, .77, .15, TEAL2, 0, { sy: .5 }); ball(q, s * .36, 1.18, 1.12, .1, '#ff9fb2', 'o'); } tube(q, [[-.28, 1.02, 1.28, .025], [0, .96, 1.56, .03], [.28, 1.02, 1.28, .025]], '#a8434f', 6, 3);
      }, (g, t) => rock(g, t, 1.75, .85, sin(t * .9) * .05 + sin(t * 8.4) * .1 * S.amp, sin(t * .6) * .18 * (1 - S.amp)));
      p.part(RB[0], 1.6, RB[1], q => { tube(q, [[0, 0, .3, .55], [0, .05, -.5, .38], [0, .2, -1.1, .22], [0, .55, -1.6, .07]], TEAL, 6, 7); for (const [y, d, r] of [[.42, -.35, .2], [.4, -.85, .16], [.52, -1.25, .11]]) q.cone(0, y, d, r, r * 1.8, '#ff8a5c', { seg: 4, open: true }); }, (g, t) => { rock(g, t, 1.4, -.95); g.rotation.y += sin(t * (2 + S.amp * 3)) * (.16 + S.amp * .3); });

      // ---- góc trước bên phải: dòng thời gian trên sàn, tủ kính thấp, ghế
      const era = (bg, s) => `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="${bg}"/>${s}</svg>`;
      tile(p, 6.6, 7.45, 7, 1.35, '#17766b', .06);
      [era('#7fd0ff', '<path d="M18 54q22-26 46 0q-24 26-46 0zm44 0l20-15v30z" fill="#ff8a5c"/><circle cx="32" cy="50" r="5" fill="#2b2140"/>'), era('#b7ec9c', '<path d="M12 74q10-24 26-26q4-28 22-32q14 0 14 10h-14q-4 22 4 28q14 4 24 20h-14l-2 14h-10v-12h-18v12h-10l-2-14z" fill="#1f9482"/><circle cx="62" cy="23" r="3" fill="#2b2140"/>'), era('#d6e8ff', '<path d="M16 84v-34q4-24 32-24q34 0 36 30v28h-14v-18h-24v18z" fill="#9a6a42"/><path d="M20 56q-12 10-6 26" stroke="#fff6df" stroke-width="6" fill="none"/><circle cx="34" cy="46" r="4" fill="#2b2140"/>'), era('#ffd97a', '<circle cx="50" cy="30" r="17" fill="#ffdcb8"/><path d="M33 28a17 17 0 0 1 34 0z" fill="#5a3a22"/><path d="M34 50h32l6 26h-10v14h-24v-14h-10z" fill="#ff5d7a"/><circle cx="44" cy="32" r="3"/><circle cx="56" cy="32" r="3"/>')].forEach((s, i) => { p.sign(3.9 + i * 1.8, .08, 8.02, s, { w: 1.15, h: 1.15, rx: -PI / 2 }); if (i < 3) onfloor(p, [[-.12, -.2], [.2, 0], [-.12, .2]], 4.8 + i * 1.8, 7.45, 1, 0, '#fff6df', .08); });
      p.box(11.2, 0, 6.1, 3, .7, 1.4, '#8a5a34', { solid: true }); p.box(11.2, .7, 6.1, 2.9, .06, 1.3, '#c8354f'); [[10.3, 3], [11.2, 0], [12.1, 2]].forEach(([x, i]) => p.at(x, .76, 6.15, 0, q => FOS[i][3](q), .46)); for (const s of [-1, 1]) for (const d of [-1, 1]) p.box(11.2 + s * 1.43, .72, 6.1 + d * .63, .06, .54, .06, GOLD);

      // ---- hai tường bên: bản đồ các châu, tranh, cửa sổ
      const MAP = '<svg viewBox="0 0 150 100"><rect width="150" height="100" fill="#8fd6f0"/><g fill="#f3d9a6" stroke="#c98a4b" stroke-width="2"><path d="M12 20q18-12 34 0q-4 20-16 26q8 18 0 34q-12-8-12-26q-10-14-6-34z"/><path d="M66 22q24-14 62 0q6 18-16 24q-14 4-20-2q-6 26-16 32q-12-20-8-32q-8-10-2-22z"/><path d="M112 66q14-6 20 4q-4 12-18 8z"/></g><g fill="#ff5d6c"><circle cx="28" cy="32" r="5"/><circle cx="78" cy="42" r="5"/><circle cx="104" cy="32" r="5"/><circle cx="122" cy="71" r="5"/></g></svg>';
      p.box(12.94, 2.3, -.6, .1, 3, 4.3, WOOD); p.sign(12.86, 2.45, -.6, MAP, { w: 4, h: 2.7, ry: -PI / 2 }); for (const z1 of [4.9]) p.window(12.95, 2, z1, 2.4, 2.4, -PI / 2, '#fffaf0');
      p.window(-12.95, 2.4, .2, 2.2, 2.3, PI / 2, '#fffaf0');
      for (const [x, d, s] of [[12.2, 3.2, .9], [-12.2, 7.4, .9], [12.3, -7.6, .8]]) { p.cyl(x, 0, d, .32 * s, .5 * s, '#ff8a5c', { r2: .44 * s, seg: 8, open: true }); p.post(x, d, .4); for (let i = 0; i < 8; i++) { const a = i * .785; ball(p, x + cos(a) * .42 * s, .8 * s, d + sin(a) * .42 * s, .68 * s, i % 2 ? '#4aa84e' : '#6cc95a', 'o', { sy: .15, sz: .34, ry: -a, rz: .6 }); } }
    },
    people: [
      { look: { kind: 'elephant', top: '#17766b', belly: '#fffaf0', tie: '#ff5d6c', glasses: true, hat: 'cap', hatColor: '#17766b' }, at: [-4.7, -2.7], face: .3 },
      { look: { kind: 'mouse', top: '#ff9f43', hat: 'straw', hatColor: '#ff5d6c', s: .85 }, at: [-2.8, -2.8], face: 2.6 },
    ],
    spots: [
      // 1. phủi cát từng lớp, lộ một hoá thạch, mang lên bệ
      {
        id: 'cat', at: [-8.4, 2.35], icon: '🖌️', name: 'Đào hoá thạch', h: 2.9, r: 2.6, lines: () => ['Phủi nhẹ thôi, có gì dưới cát kìa!', 'Mình để lên bệ cho mọi người xem!', EN('Brush, brush, brush!'), EN('Put it on the shelf!'), ...FOS.flatMap(f => [f[1], EN(f[2])])],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player, x = X - 8.4, z = Z + 3.75; setup(); m.freeze(true); C.pal.spot = { x: X - 5.5, z: Z + 2.5 };
          let left = FOS.map((_, i) => i).filter(i => !S.got.includes(i)); const again = !left.length; if (again) left = [pick(S.got)]; const k = pick(left);
          if (again) { S.fos[k].visible = false; m.clean(() => { S.fos[k].visible = true; }); }   // đủ bệ rồi thì đào lại món cũ
          await m.walk(y.x, y.z); P.yaw = 0; m.shot({ x: x + .3, z: z - .3, y: 1, yaw: 0, dist: 8.2, pitch: .42 });
          const sand = [[1.05, .62, '#e8bd7c'], [.86, .82, '#dcab66'], [.7, .98, '#c98f4c']].map(([r, h, c]) => m.prop(p => { ball(p, 0, 0, 0, r, c, 1, { sy: h / r }); ball(p, r * .75, 0, .2, r * .45, c, 0, { sy: .6 }); ball(p, -r * .7, 0, -.1, r * .5, c, 0, { sy: .6 }); }, x, 0, z, { shadow: false }));
          const fos = m.prop(FOS[k][3], x, -.25, z, { sr: .7 }), brush = m.prop(p => { rod(p, 0, 0, 0, .05, .7, WOOD, { seg: 6 }); p.box(0, -.12, 0, .34, .16, .16, '#ff5d6c'); p.box(0, -.34, 0, .38, .24, .12, '#fff0c9'); }, x, 1, z, { shadow: false }), dust = m.prop(p => { for (let i = 0; i < 12; i++) ball(p, cos(i * 2.4) * (.5 + i * .05), .1 + (i % 4) * .14, sin(i * 2.4) * .5, .09 + (i % 3) * .03, i % 2 ? '#f3d9a6' : '#e8bd7c', 'o'); }, x, 0, z, { shadow: false }); dust.g.visible = false;
          let sweep = 1; const off = rig(m, t => { const u = sin(t * 9) * sweep, a = C.hero.a, b = C.pal.a; a.root.rotation.x = .28; a.rig.armR.rotation.set(-1.25, 0, .25 + u * .5); a.rig.armL.rotation.set(-.8, 0, .2); brush.g.position.set(x - .3 - u * .5, 1.15, z - .45); brush.g.rotation.set(.5, 0, u * .5); if (C.pal.v < .5) { b.rig.armR.rotation.x = b.rig.armL.rotation.x = -1 + u * .3; C.pal.yaw = -.9; } });
          const talk = m.say(both('Phủi nhẹ thôi, có gì dưới cát kìa!', 'Brush, brush, brush!')); talk.catch(() => {});
          for (const [i, s] of sand.entries()) {
            for (let j = 0; j < 3; j++) { G.BK.noise(.22, 1500 + i * 500 + j * 200, .1); await m.nap(330); }
            dust.g.visible = true; G.sfx('pop'); await m.tween(520, u => { s.g.scale.set(1 + u * .7, 1.001 - u, 1 + u * .7); dust.g.scale.setScalar(.8 + u * .9); dust.g.position.y = .2 + sin(u * PI) * .7; if (u === 1) dust.g.visible = false; }); s.g.visible = false;
          }
          sweep = 0; await talk; off(); brush.g.visible = false; P.anim = 'cheer'; C.pal.anim = 'cheer'; G.sfx('star'); m.shot({ x, z: z - .4, y: 1.5, yaw: 0, dist: 6.6, pitch: .28 });
          await Promise.all([fos.move(x, .75, z, 700, .6), m.say(both(FOS[k][1], FOS[k][2])), m.tween(2200, u => { fos.g.rotation.y = u * 2 * PI; })]); P.anim = 'idle'; C.pal.anim = null;
          // mang lên bệ
          const n = again ? S.got.indexOf(k) : S.got.length, s = SLOT[n]; fos.g.visible = false; m.carry({ build: FOS[k][3] }); { const h = P.held; m.clean(() => h.traverse(o => o.geometry && o.geometry.dispose())); } C.pal.spot = { x: X - 7.6, z: Z + 1.7 }; m.shot({ x: X - 10.6, z: Z + .4, y: 1.3, yaw: .12, dist: 8.5, pitch: .4 });
          const go = m.say(both('Mình để lên bệ cho mọi người xem!', 'Put it on the shelf!')); go.catch(() => {}); await m.walk(X + s[0] + (s[0] <= -11 ? 1.4 : -1.4), Z + 1.65); P.yaw = s[0] <= -11 ? PI + .7 : PI - .7;   // đứng lệch một bên để thấy món vừa đặt
          m.carry(null);
          fos.g.visible = true; fos.g.scale.setScalar(.92); fos.x = P.x; fos.z = P.z; fos.y0 = 2.6; await fos.move(X + s[0], s[1], Z + s[2], 650, .7); if (!again) S.got.push(k); showFos(k); fos.g.visible = false; G.sfx('win'); await go; P.yaw = .3; await m.play('cheer', 1100);
        },
      },
      // 2. ráp xương em ba sừng
      {
        id: 'xuong', at: [2, 1.6], icon: '🦴', name: 'Ráp bộ xương', h: 3, r: 2.6, lines: () => ['Từng khúc xương, mình ráp lại nào!', 'Ơ, đầu mà gắn vào đuôi à?', 'Ba sừng đủ cả! Nó gật đầu kìa!', EN('Let us build a dinosaur!'), EN('Oops! Silly head!'), EN('Hello, three horns!')],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player; setup(); m.freeze(true); let held = -1; S.skull = 0;
          m.clean(() => { S.bone.forEach((_, i) => (S.built ? home(i) : lay(i, i))); S.skull = 0; });   // bỏ giữa chừng thì bộ xương về như trước khi chơi
          C.pal.spot = { x: X + .1, z: Z - 1.5 }; m.shot({ x: X + 4, z: Z - .6, y: 1.5, yaw: -.06, dist: 9.2, pitch: .32 }); await m.walk(y.x, y.z); P.yaw = 2;
          const from = S.bone.map(g => g.position.clone()), LX = i => TRI[0] + LAY[i][0], LZ = i => TRI[1] + LAY[i][1], ord = [...G.shuffle([0, 1, 2, 3]), 4], slot = []; ord.forEach((b, i) => { slot[b] = i; });
          const fly = (i, x, y1, z, ms, arc = 1.2, ry = 0) => { const g = S.bone[i], a = g.position.clone(), r = g.rotation.y; return m.tween(ms, u => { g.position.set(a.x + (x - a.x) * u, a.y + (y1 - a.y) * u + sin(u * PI) * arc, a.z + (z - a.z) * u); g.rotation.y = r + (ry - r) * u; g.rotation.z = sin(u * PI) * .5; }); };
          if (S.built || from.length) { G.BK.noise(.4, 900, .1); await Promise.all(S.bone.map((_, i) => fly(i, LX(slot[i]), BONES[i][3], LZ(slot[i]), 800, S.built ? 1.4 : .5, i === 4 ? SKULL_RY : slot[i] * .9))); G.sfx('pop'); }
          const off = rig(m, () => { if (C.pal.v < .5) C.pal.yaw = 1.1; if (held >= 0) { const r = C.hero.a.root.position, g = S.bone[held]; g.position.set(r.x - X, r.y + 2.45 + (held === 4 ? .1 : 0), r.z - Z); C.hero.a.rig.armL.rotation.set(-2.7, 0, .1); C.hero.a.rig.armR.rotation.set(-2.7, 0, -.1); } });
          const talk = m.say(both('Từng khúc xương, mình ráp lại nào!', 'Let us build a dinosaur!')); talk.catch(() => {});
          const order = [2, 1, 0, 3, 4], silly = Math.random() < .6; let k = 0;
          const put = async i => { await fly(i, TRI[0] + BONES[i][0], BONES[i][1] + .3, TRI[1] + BONES[i][2], 620, 1.1, i === 4 ? SKULL_RY : 0); home(i); G.BK.note([392, 440, 523, 587, 784][k++], .3, 'triangle', .3); G.BK.noise(.08, 2400, .2); }; let help = null;
          for (const i of order) {
            const pal = i === 1 || i === 3;                                                      // em (anh) phụ hai khúc: chỉ tay là xương bay lên
            if (!pal) { await m.walk(X + LX(slot[i]), Z + LZ(slot[i]) + .3); G.sfx('pop'); held = i; await m.nap(180); await m.walk(X + TRI[0] + (i === 4 ? -2.4 : BONES[i][0] * .8), Z + TRI[1] + 1.95); P.yaw = i === 4 ? 2.2 : PI; held = -1; } else { C.pal.anim = 'wave'; help = put(i).then(() => { C.pal.anim = null; }); help.catch(() => {}); await m.nap(250); continue; }
            if (i === 4 && silly) { await fly(4, TRI[0] + 2.2, 1.7, TRI[1], 700, 1.4, PI / 2 - .7); G.BK.note(300, .25, 'triangle', .2, 180); await talk; P.anim = C.pal.anim = 'wave'; await m.say(both('Ơ, đầu mà gắn vào đuôi à?', 'Oops! Silly head!')); P.anim = 'idle'; C.pal.anim = null; }
            await help; await put(i);
          }
          off(); await talk; S.built = true; C.pal.spot = { x: X - .2, z: Z - .3 }; await m.walk(X + 1.4, Z + .1); P.yaw = .9; C.pal.yaw = 1; G.sfx('win'); m.shot({ x: X + 3.1, z: Z - .6, y: 1.6, yaw: 0, dist: 7.8, pitch: .24 });
          S.skull = 1; const nod = m.tween(3200, u => { S.bone[4].rotation.order = 'YXZ'; S.bone[4].rotation.x = Math.abs(sin(u * PI * 3)) * .42; S.bone[3].rotation.y = sin(u * PI * 6) * .35; S.bone[0].position.y = BONES[0][1] + .3 + Math.abs(sin(u * PI * 3)) * .04; }); P.anim = C.pal.anim = 'cheer'; await Promise.all([nod, m.say(both('Ba sừng đủ cả! Nó gật đầu kìa!', 'Hello, three horns!'))]); S.bone.forEach((_, i) => home(i)); P.anim = 'idle'; C.pal.anim = null;
        },
      },
      // 3. thú nhún mào kèn: kéo cần, leo lên, thổi kèn, bộ xương to gật theo
      {
        id: 'nhun', at: [6.9, 3.2], icon: '🎺', name: 'Cưỡi khủng long máy', h: 3, r: 2.6, lines: () => ['Kéo cần, rồi leo lên lưng nó nào!', 'Tu tu! Mào nó rỗng, kêu như kèn!', 'Bộ xương to cũng gật theo kìa!', EN('Pull and ride!'), EN('Toot toot! I am a trumpet!'), EN('Look! The bones can dance!')],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player, H = C.hero.a.root; setup(); m.freeze(true); m.clean(() => { S.amp = S.beat = 0; S.lever.rotation.z = .6; });
          C.pal.spot = { x: X + 6.1, z: Z + 1.6 }; m.shot({ x: X + 8.6, z: Z + 1.2, y: 1.6, yaw: -.1, dist: 9.4, pitch: .3 }); await m.walk(y.x, y.z - .1); P.yaw = 2.7;
          let up = 0, pull = 0; rig(m, t => {
            if (!up) { C.hero.a.rig.armL.rotation.set(-1.5 + pull * .5, 0, .1); return; }
            const a = tilt(t), h = 1.72, f = -.12, F = f * cos(a) + h * sin(a), k = Math.min(1, up), sx = X + RB[0] + sin(RY) * F, sy = .49 + h * cos(a) - f * sin(a), sz = Z + RB[1] + cos(RY) * F;
            H.position.set(P.x + (sx - P.x) * k, .14 + (sy - .14) * k + sin(k * PI) * 1.2, P.z + (sz - P.z) * k); H.rotation.x = a * k; H.rotation.y = P.yaw; C.hero.a.rig.head.rotation.y = .75 * k; if (k === 1) { const u = sin(t * 4.2); C.hero.a.rig.armL.rotation.set(-1.2, 0, .1); C.hero.a.rig.armR.rotation.set(u > .3 && S.amp > .9 ? -2.6 : -1.2, 0, -.3); }
          });
          const talk = m.say(both('Kéo cần, rồi leo lên lưng nó nào!', 'Pull and ride!')); talk.catch(() => {}); for (let i = 1; i <= 3; i++) { G.BK.note(140 + i * 50, .1, 'square', .1); await m.tween(260, u => { pull = (i - 1 + u) / 3; S.lever.rotation.z = .6 - pull * 1.2; }); } G.sfx('star');
          m.shot({ x: X + 9.3, z: Z + .6, y: 2.5, yaw: .3, dist: 7.8, pitch: .16 }); P.anim = 'sit'; await m.tween(800, u => { up = Math.max(.001, u); P.yaw = 2.7 + (RY + 2 * PI - 2.7) * u; }); P.yaw = RY; await talk;
          await m.tween(700, u => { S.amp = u; });
          const TUNE = pick([[262, 330, 392, 523], [392, 330, 392, 523], [262, 262, 392, 349]]), toot = async f => { G.BK.note(f / 2, .5, 'sawtooth', .07); G.BK.note(f, .5, 'triangle', .22); const r = m.prop(p => p.ring(0, 0, 0, .5, .06, pick(['#ffd23f', '#ff8a5c', '#7ae0ff', '#ff9fc4']), { seg: 16, flat: 1 }), X + RB[0] - .2, 4, Z + RB[1] + .1, { shadow: false }); r.g.rotation.y = .3; m.tween(900, u => { r.g.scale.setScalar(.4 + u * 2); r.g.position.y = 4.1 + u * 1.5; }).then(() => r.remove(), () => {}); await m.nap(560); };
          const s2 = m.say(both('Tu tu! Mào nó rỗng, kêu như kèn!', 'Toot toot! I am a trumpet!')); s2.catch(() => {}); for (const f of TUNE) await toot(f); await s2;
          m.shot({ x: X + 3.4, z: Z - 1.6, y: 3, yaw: .1, dist: 14.5, pitch: .2 }); m.tween(700, u => { S.beat = u; }).catch(() => {}); C.pal.anim = 'cheer'; const s3 = m.say(both('Bộ xương to cũng gật theo kìa!', 'Look! The bones can dance!')); s3.catch(() => {}); await m.nap(500); for (const f of [...TUNE].reverse()) await toot(f); await s3;
          m.shot({ x: X + 8.6, z: Z + 1.2, y: 1.8, yaw: -.1, dist: 9.6, pitch: .28 }); C.pal.anim = null; await m.tween(800, u => { S.amp = S.beat = 1 - u; S.lever.rotation.z = -.6 + 1.2 * u; }); P.x = X + 6.9; P.z = Z + 3.6; await m.tween(700, u => { up = Math.max(.001, 1 - u); P.yaw = RY + .7 * u; }); P.anim = 'idle'; up = 0; pull = 1; G.sfx('pop'); await m.nap(200);
        },
      },
      // 4. đo dấu chân khổng lồ
      {
        id: 'chan', at: [-1.7, 3.5], icon: '👣', name: 'Đo dấu chân', h: 2.6, r: 2.5, lines: () => ['Sáu bước chân con mới hết một dấu!', 'Hai đứa mình nằm vừa luôn!', 'Gà là họ hàng của khủng long đó!', EN('My feet are so tiny!'), EN('We both fit in!'), EN('Chickens are like little dinosaurs!')],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player, cx = X - 1.7, cz = Z + .4, bum = G.KID !== 'bean', col = pick(['#ff7a9c', '#4db8f0', '#ffd23f', '#b48cff', '#7ed957']); m.freeze(true);
          C.pal.spot = { x: cx + 2.7, z: cz + 1.2 }; await m.walk(cx, cz + 2.35); m.shot({ x: cx, z: cz + .1, y: .6, yaw: 0, dist: 8.4, pitch: .85 }); P.yaw = PI; P.anim = 'walk';
          // đặt chân nối gót: mỗi bước in một vết nhỏ, nốt nhạc lên dần
          const FOOT = [[0, -.28], [.12, -.2], [.1, 0], [.17, .18], [.07, .3], [-.08, .27], [-.14, .1], [-.12, -.2]];
          for (let i = 0; i < 6; i++) { const a = P.z, b = cz + 1.3 - i * .56; await m.tween(430, u => { P.z = a + (b - a) * u; P.x = cx; }); const s = i % 2 ? 1 : -1; m.prop(p => { onfloor(p, FOOT, 0, 0, 1.12, 0, '#fffaf0', .02, 18); onfloor(p, FOOT, 0, 0, .95, 0, col, .035, 18); }, cx + s * .2, .12, b, { shadow: false }).g.scale.x = s; G.BK.note([262, 294, 330, 349, 392, 523][i], .25, 'triangle', .3); }
          P.anim = 'cheer'; await m.say(both('Sáu bước chân con mới hết một dấu!', 'My feet are so tiny!')); P.anim = 'idle';
          // hai bé nằm vào trong, quơ tay quơ chân
          let lie = 0; C.pal.spot = { x: cx + 1.6, z: cz + 1.6 }; m.shot({ x: cx, z: cz + .15, y: .4, yaw: 0, dist: 7.2, pitch: 1.12 });
          await m.walk(cx - .68, cz + 1.3); P.yaw = 0; C.pal.yaw = 0; await m.nap(250);
          const off = rig(m, t => { const s = sin(t * 5); [[C.hero.a, -.68], [C.pal.a, .68]].forEach(([a, dx], i) => { const r = a.root, k = lie, px = cx + dx, pz = cz + 1.25; r.position.set(r.position.x + (px - r.position.x) * k, .14 + .42 * k + sin(k * PI) * .5, r.position.z + (pz - r.position.z) * k); r.rotation.set(-PI / 2 * k, r.rotation.y * (1 - k), 0); if (k > .9) { const u = i ? -s : s; a.rig.armL.rotation.set(0, 0, 1.4 + u * .7); a.rig.armR.rotation.set(0, 0, -1.4 - u * .7); a.rig.legL.rotation.x = u * .15; a.rig.legR.rotation.x = -u * .15; } }); });
          await m.tween(700, u => { lie = u; }); G.BK.note(180, .2, 'sine', .3, 90); await Promise.all([m.say(both('Hai đứa mình nằm vừa luôn!', 'We both fit in!')), m.nap(1500)]);
          // chú gà con đi ngang, để lại dấu ba ngón như khủng long tí hon
          const hen = m.prop(p => { ball(p, 0, .42, 0, .3, '#fff6df', 1, { sz: 1.15 }); ball(p, 0, .75, .2, .2, '#fff6df', 1); p.cone(0, .7, .36, .07, .16, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const d of [.1, .22]) ball(p, 0, .96, d, .07, '#ff5d6c', 0); ball(p, 0, .6, -.34, .2, '#ffd9a0', 0, { sy: 1.3 }); for (const s of [-1, 1]) { ball(p, s * .12, .8, .34, .035, INK, 'o'); ball(p, s * .26, .45, -.03, .2, '#ffd9a0', 'o', { sx: .4 }); rod(p, s * .12, 0, 0, .03, .2, '#ff9f43', { seg: 4 }); onfloor(p, print3, s * .12, .05, .2, PI, '#ff9f43', .02); } }, X + 1.9, 0, cz + 2.7, { ry: -PI / 2, sr: .4 });
          m.shot({ x: cx + .1, z: cz + .9, y: .5, yaw: 0, dist: 8.2, pitch: .8 }); let n = 0; const gait = m.tween(3600, u => {
            const g = hen.g; g.position.x = X + 1.9 - u * 7.2; g.position.y = .14 + Math.abs(sin(u * 40)) * .1; g.rotation.x = sin(u * 40) * .1;
            if (u * 10 > n && n < 10 && C.in) { m.prop(p => onfloor(p, print3, 0, 0, .3, PI / 2, '#ff8a5c', .03), g.position.x + .1, .08, cz + 2.7 + (n % 2 ? .13 : -.13), { shadow: false }); if (n++ % 3 === 0) G.BK.note(700, .07, 'square', .06, 900); }
          });
          await Promise.all([gait, m.say(both('Gà là họ hàng của khủng long đó!', 'Chickens are like little dinosaurs!'))]);
          await m.tween(500, u => { lie = 1 - u; }); off(); P.x = cx - .68; P.z = cz + 1.3; m.jump(); C.pal.spot = { x: cx + 1.4, z: cz + 3 }; await m.walk(cx - .3, cz + 3); P.yaw = 0; await m.play('cheer', 800);
        },
      },
      // 5. đẩy kính lúp khổng lồ dọc đường ray, soi hai viên hổ phách
      {
        id: 'hophach', at: [6.7, -6.6], icon: '🔍', name: 'Soi hổ phách', h: 3.2, r: 2.6, lines: () => ['Hổ phách là nhựa cây hoá đá đó!', EN('What is inside the amber?'), ...BUGS.flatMap(b => [b[0], EN(b[1])])],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player; setup(); m.freeze(true); const back = 7.75, L = S.lens.position; m.clean(() => { L.x = back; S.lens.visible = true; });
          C.pal.spot = { x: X + 5.4, z: Z - 7.4 }; await m.walk(X + 6.5, Z - 7.1); P.yaw = .5; m.shot({ x: X + 7.7, z: Z - 5.9, y: 1.7, yaw: 0, dist: 5.6, pitch: .3 });
          const T = window.THREE, amb = m.prop(p => { for (const [x, y1, r] of [[-.5, .55, .07], [.6, -.5, .09], [.7, .35, .05], [-.7, -.3, .05]]) ball(p, x, y1, .1, r, '#fff0b0', 0); }, X, LENS_Y, Z - 5.2, { shadow: false }); { const d = new T.Mesh(new T.CircleGeometry(1.04, 28), new T.MeshBasicMaterial({ color: '#ff9a1f', transparent: true, opacity: .9, depthWrite: false })); d.position.z = -.12; amb.g.add(d); m.clean(() => d.material.dispose()); } amb.g.visible = false;
          const off = rig(m, t => { const r = C.hero.a.rig; r.armL.rotation.set(-1.4, 0, .5); r.armR.rotation.set(-1.2, 0, .1); if (C.pal.v < .5) C.pal.yaw = .6; });
          const two = G.shuffle([0, 1, 2]).slice(0, 2).sort((a, b) => a - b), bugs = G.shuffle(BUGS).slice(0, 2), first = m.say(both('Hổ phách là nhựa cây hoá đá đó!', 'What is inside the amber?')); first.catch(() => {});
          for (const [i, k] of two.entries()) {
            const a = L.x, b = AM[k], pa = P.x, pb = X + b - 1.85; P.yaw = PI / 2.6; P.anim = 'walk'; const ms = 700 + (b - a) * 330; G.BK.noise(ms / 1000, 500, .08); await m.tween(ms, u => { L.x = a + (b - a) * u; P.x = pa + (pb - pa) * u; }); P.anim = 'idle'; P.yaw = .55; await first; G.sfx('star');
            const bug = m.prop(bugs[i][2], X + b, LENS_Y, Z - 5.12, { shadow: false }); amb.g.position.x = X + b; amb.g.visible = true; m.shot({ x: X + b - .7, z: Z - 5.6, y: 1.9, yaw: 0, dist: 4.7, pitch: .24 });
            await m.tween(1100, u => { const s = .12 + u * .9; amb.g.scale.setScalar(s); bug.g.scale.setScalar(s); bug.g.rotation.z = (1 - u) * 1.5; }); G.BK.note(523 + i * 130, .4, 'sine', .25, 784 + i * 200); const sp = m.say(both(bugs[i][0], bugs[i][1])); sp.catch(() => {}); await m.tween(1800, u => { bug.g.rotation.y = sin(u * PI * 2) * .55; }); await sp;
            await m.tween(450, u => { const s = 1.02 - u; amb.g.scale.setScalar(s); bug.g.scale.setScalar(s); }); bug.remove(); amb.g.visible = false;
          }
          off(); C.pal.anim = 'cheer'; await m.play('cheer', 900); C.pal.anim = null; m.shot({ x: X + 5.6, z: Z - 5.2, y: 1.7, yaw: -.1, dist: 7.6, pitch: .42 }); const a = L.x;   // lùi sang trái trước, kẻo máy quay chui qua thú nhún
           G.BK.noise(.7, 450, .06); await m.tween(800, u => { L.x = a + (back - a) * u; }); await m.walk(X + 6.4, Z - 6.8);
        },
      },
      // 6. đèn bóng: phòng tối dịu, bóng khủng long đi trên màn, hai bé bắt chước dáng đi
      {
        id: 'bong', at: [-9.9, -4.6], icon: '🔦', name: 'Bóng khủng long', h: 3, r: 2.6, lines: () => ['Tắt đèn, xem bóng ai đi nào!', EN('Lights off! Who is it?'), ...SHOW.flatMap(s => [s[0], EN(s[1])])],
        async run(m, y) {
          safe(m);
          const X = C.in.x, Z = C.in.z, P = C.player, T = window.THREE, l = C.lights, sky = C.scene.background, h0 = l.hemi.intensity, s0 = l.sun.intensity, b0 = sky.clone(), b1 = b0.clone().multiplyScalar(.25); let dark = 0, act = null, on = 0; setup(); m.freeze(true);
          C.pal.spot = { x: X - 8.4, z: Z - 5.3 }; m.shot({ x: X - 9.9, z: Z - 7, y: 2.55, yaw: 0, dist: 10.2, pitch: .17 }); await m.walk(X - 11.3, Z - 5.3); P.yaw = 0; C.pal.yaw = 0;
          // làm tối dịu; C.sky({}) là đường công khai để khung tự đặt lại đèn, chạy cả khi thoát giữa chừng
          m.clean(() => { C.sky({}); S.beams.visible = true; }); S.beams.visible = false;
          const off = rig(m, t => { l.hemi.intensity = h0 * (1 - dark * .5); l.sun.intensity = s0 * (1 - dark * .75); sky.lerpColors(b0, b1, dark); if (C.pal.v < .5) C.pal.yaw = 0; if (act) for (const a of [C.hero.a, C.pal.a]) { a.root.rotation.y = 0; act(a, t + (a === C.pal.a ? .35 : 0), on); } });
          const talk = m.say(both('Tắt đèn, xem bóng ai đi nào!', 'Lights off! Who is it?')); talk.catch(() => {}); await m.tween(1300, u => { dark = u; }); G.BK.note(660, .08, 'square', .1);
          const lit = m.prop(() => {}, X - 9.9, 3.86, Z - 8.1, { shadow: false }); const disc = new T.Mesh(new T.CircleGeometry(2.5, 36), new T.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: .95, depthWrite: false })), ray = new T.Mesh(new T.CylinderGeometry(.15, 2.4, 5.5, 20, 1, true).translate(0, -2.75, 0).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, -1, 0), new T.Vector3(0, 3, -5.4).normalize())), new T.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: .09, depthWrite: false, side: T.DoubleSide })); ray.position.set(0, -3, 5.4); lit.g.add(disc, ray); m.clean(() => { disc.material.dispose(); ray.material.dispose(); }); await m.tween(500, u => { lit.g.children.forEach(k => { k.scale.setScalar(.01 + u * .99); }); }); await talk;
          const two = G.shuffle([0, 1, 2, 3]).slice(0, 2), shows = [];
          for (const [i, k] of two.entries()) {
            const [vi, en, draw, pose, hz] = SHOW[k], q = m.prop(p => p.at(0, 0, 0, 0, draw), X - 9.9, 1.75, Z - 8, { shadow: false, s: .8 }); shows.push(q); q.g.children.forEach(c => { c.traverse(o => { if (o.material) o.renderOrder = 4; }); });
            await m.tween(700, u => { q.g.position.x = X - 9.9 + (1 - u) * 1.4; q.g.scale.set(.8 * Math.max(.01, u), .8, .8); }); act = pose; G.sfx('pop');
            const t0 = C.now, bob = t => { q.g.position.x = X - 9.9 + sin((t - t0) * .9) * .45; q.g.position.y = 1.89 + Math.abs(sin((t - t0) * PI * hz / 1.5)) * .12; }; C.W.ticks.add(bob); m.clean(() => C.W.ticks.delete(bob));
            const sp = m.say(both(vi, en)); sp.catch(() => {}); for (let j = 0; j < 6; j++) { if (k === 2) G.BK.noise(.3, 700, .07); else G.BK.note(k === 0 ? 75 : k === 1 ? 110 : 150, .22, 'sine', .3, 50); await m.nap(620); } await sp; C.W.ticks.delete(bob); act = null; C.hero.a.root.rotation.x = C.hero.a.root.rotation.z = C.pal.a.root.rotation.x = C.pal.a.root.rotation.z = 0;
            if (i === 0) { await m.tween(400, u => { q.g.scale.set(.8 * Math.max(.01, 1 - u), .8, .8); }); q.g.visible = false; }
          }
          await m.tween(900, u => { dark = 1 - u; disc.material.opacity = .95 * (1 - u); ray.material.opacity = .09 * (1 - u); shows[1].g.scale.set(.8 * Math.max(.01, 1 - u), .8, .8); }); shows[1].g.visible = false; off(); C.sky({}); S.beams.visible = true; S.nod = C.now; G.sfx('win'); C.pal.anim = 'cheer'; await m.play('cheer', 1100); C.pal.anim = null;
        },
      },
    ],
  });

  // thoát giữa chừng thì khung còn gọi hàm của m.tween thêm một lần khi mở lại phố; chặn để trạng thái phòng không bị kẹt
  function safe(m) { let live = true; const t = m.tween; m.tween = (ms, f) => t(ms, u => { if (live) f(u); }); m.clean(() => { live = false; C.player.anim = 'idle'; C.pal.anim = null; }); }
  // chen một nhịp điều khiển hình hai bé sau khung; trả hàm gỡ, và tự gỡ khi thoát giữa chừng
  function rig(m, f) {
    let on = true; C.W.ticks.add(f); const off = () => { if (!on) return; on = false; C.W.ticks.delete(f); for (const a of [C.hero.a, C.pal.a]) if (a) a.root.rotation.x = a.root.rotation.z = a.rig.head.rotation.y = 0; };
    m.clean(() => { off(); C.player.anim = 'idle'; C.pal.anim = null; }); return off;
  }
})();


// ===== Trong nhà: Phòng Nhạc của Nhà Hát. Mọi nhạc cụ phát nốt thật, hình động chạy theo đúng thời điểm từng nốt =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, L = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const CREAM = '#fff6e6', CORAL = '#ff7a6b', SUN = '#ffcf40', TEAL = '#3fc1b4', VIO = '#8a6be0', DEEP = '#4a3580', RED = '#e8405a', WINE = '#c42c49', INK = '#2b2140', HONEY = '#ffb347', AMBER = '#d9773a', WOOD = '#b9733f', DARK = '#7a4526', BAMBOO = '#e3c063', STEEL = '#c3cbdc';
  // Đô Rê Mi Pha Son La Si Đố: cao độ và màu dùng chung cho phím sàn, đàn gỗ, khuông nhạc
  const HZ = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25], TEN = ['Đô', 'Rê', 'Mi', 'Pha', 'Son', 'La', 'Si', 'Đố'];
  const COL = ['#ff5f5f', '#ff9a3d', '#ffd23f', '#5ecb6b', '#3fb4ee', '#7a6be8', '#ff7fb8', '#ff5f5f'];
  const [DO, RE, MI, PHA, SON, LA, SI, DO2] = HZ;

  // ---------- chỗ đặt đồ (toạ độ trong phòng)
  const KEY = { w: 1.05, z: 1.5, x: i => -3.675 + 1.05 * i };                      // phím sàn
  const XY = { x: -8.3, z: 1, w: .68, top: .86, at: i => -8.3 + (i - 3.5) * .68 };       // đàn gỗ
  const KIT = { x: 8.6, z: -5.2 }, BAU = { x: 8.3, z: 3, top: .92, rod: 1.45 }, TRU = { x: 11.3, z: -.7, ry: -.3, s: 1.05 }, DISK = { x: -11.4, z: 5.7 }, POD = { x: 0, z: -2.9 };
  const TRUNG = [DO, RE, PHA, SON, LA, DO2, RE * 2, PHA * 2];                              // ống tre, dài kêu trầm, ngắn kêu cao
  const tubeY = i => 2.2 - i * .2, tubeZ = i => -.663 + i * .063, tubeL = i => 2.3 - i * .17;

  // ---------- trạng thái của phòng, về như cũ khi ra ngoài
  const S = { disco: false, stage: false, spin: 1, bend: 0 };
  document.addEventListener('city:room', () => { S.disco = S.stage = false; S.spin = 1; S.bend = 0; });

  // ---------- hình riêng, nhẹ
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const tub = (p, x, y, z, r, h, c, o = {}) => { const k = o.r2 == null ? 1 : o.r2 / r, n = o.seg || 10, op = !!o.open; return p.raw(own(`tub${k.toFixed(2)}_${n}_${op}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1, op).translate(0, .5, 0); if (!op) g.setIndex([...g.index.array].slice(0, g.index.count - n * 3)); return g; }), x, y, z, r, h, r, c, o); };
  const bead = (p, x, y, z, r, c, o = {}) => p.raw(own(o.fine ? 'beadf' : 'bead', T => new T.SphereGeometry(1, o.fine ? 9 : 6, o.fine ? 5 : 3)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const face = (p, x, y, z, r, c, n = 14, o = {}) => p.raw(own('face' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });
  const lying = (p, x, y, z, r, c, n = 14, sz = 1) => p.raw(own('lie' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r * sz, c, { flat: 1 });
  const hoop = (p, x, y, z, r, c, o = {}) => p.raw(own('hoop', T => new T.RingGeometry(.86, 1.1, 13)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const lump = (p, x, y, z, w, h, d, c, o = {}) => { const b = o.b || .1; return p.raw(own(`lump${w}_${h}_${d}_${b}`, T => new T.ExtrudeGeometry(new T.Shape([[-w / 2 + b, b], [w / 2 - b, b], [w / 2 - b, h - b], [-w / 2 + b, h - b]].map(a => new T.Vector2(...a))), { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 1, steps: 1 }).translate(0, 0, b - d / 2)), x, y, z, 1, 1, 1, c, o); };
  // hộp bỏ mặt đáy và mặt sau (máy quay luôn ở phía nam, trên cao nên không thấy), tấm phẳng quay ra trước, tấm nằm
  const slim = p => { const full = p.box.bind(p), b8 = () => own('b8', T => { const g = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), I = [...g.index.array]; g.setIndex([...I.slice(0, 18), ...I.slice(24, 30)]); return g; }); p.box = (x, y, z, w, h, d, c, o = {}) => { if (Math.abs(o.rx || 0) > .5 || Math.abs(o.rz || 0) > .75 || Math.abs(o.ry || 0) > .9) return full(x, y, z, w, h, d, c, o); if (o.solid) p.solid(x, z, w, d); return p.raw(b8(), x, y, z, w, h, d, c, o); }; return p; };
  const pane = (p, x, y, z, w, h, c, o = {}) => p.raw(own('pane', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const mat = (p, x, y, z, w, d, c, o = {}) => p.raw(own('mat', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ...o });
  // thanh nối hai điểm trong mặt phẳng đứng (cùng z)
  const rod = (p, x1, y1, x2, y2, z, k, c, o = {}) => p.box(x1, y1, z, k, Math.hypot(x2 - x1, y2 - y1), k, c, { rz: -Math.atan2(x2 - x1, y2 - y1), ...o });
  const CLEF = [[.05, -.35], [-.4, .02], [-.12, .58], [.55, .52], [.92, -.1], [.5, -.82], [-.3, -.95], [-1.02, -.4], [-1.05, .6], [-.5, 1.6], [.25, 2.5], [.58, 3.4], [.36, 4.25], [.02, 4], [-.12, 3.2], [.1, 1.5], [.35, -.5], [.5, -2], [.18, -2.65], [-.32, -2.55], [-.42, -2.15]];
  const clef = (p, x, y, z, s, c, o) => p.raw(own('clef', T => { const q = new T.CatmullRomCurve3(CLEF.map(a => new T.Vector3(a[0], a[1], 0))), n = 56, P = [], I = []; for (let i = 0; i <= n; i++) { const u = i / n, a = q.getPointAt(u), t = q.getTangentAt(u), w = .15 + .1 * Math.abs(t.y) * (u > .3 ? 1 : .6); P.push(a.x - t.y * w, a.y + t.x * w, 0, a.x + t.y * w, a.y - t.x * w, 0); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), x, y, z, s, s, 1, c, { flat: 1, ...o });
  // nốt nhạc mập
  const note = (p, x, y, z, s, c, two) => p.at(x, y, z, 0, q => { const h = a => { bead(q, a, 0, 0, .42, c, { sy: .76, sz: .6, rz: .35 }); q.box(a + .33, .06, 0, .13, 1.5, .14, c); }; h(0); if (two) { h(1.1); q.box(.88, 1.4, 0, 1.23, .3, .16, c); } else q.box(.55, 1.24, 0, .5, .28, .14, c, { rz: -.6 }); }, s);
  // thân đàn dây: k 'gui' tròn eo thon, 'vio' eo khuyết
  const FIG = { gui: [[0, 0], [.72, .06], [1.12, .5], [1.1, 1.02], [.8, 1.5], [.76, 1.78], [.92, 2.1], [.86, 2.5], [.45, 2.76], [0, 2.8]], vio: [[0, 0], [.6, .04], [.98, .36], [.98, .82], [.76, 1.02], [.58, 1.22], [.58, 1.5], [.76, 1.66], [.84, 2], [.7, 2.42], [.3, 2.6], [0, 2.6]] };
  const outl = (T, kind) => { const a = FIG[kind].map(v => new T.Vector2(...v)); for (let i = a.length - 2; i > 0; i--) a.push(new T.Vector2(-a[i].x, a[i].y)); return new T.Shape(a); };
  const fig = (p, kind, x, y, z, s, d, c, o) => p.raw(own('fig' + kind, T => new T.ExtrudeGeometry(outl(T, kind), { depth: 1, bevelEnabled: false })), x, y, z, s, s, d, c, o);
  const plate = (p, kind, x, y, z, s, c) => p.raw(own('plate' + kind, T => new T.ShapeGeometry(outl(T, kind))), x, y, z, s, s, 1, c, { flat: 1 });
  const guitar = (p, x, y, z, s, c, top, n = 6) => p.at(x, y, z, 0, q => {
    fig(q, 'gui', 0, 0, 0, 1, .34, c); plate(q, 'gui', 0, .14, .37, .9, top); face(q, 0, 1.62, .4, .4, CREAM, 10); face(q, 0, 1.62, .42, .32, '#5b2333', 10); q.box(0, .62, .36, .85, .13, .12, DARK);
    q.box(0, 2.3, .3, .34, 2.3, .16, DARK); for (let i = 0; i < 5; i++) pane(q, 0, 2.95 + i * .32, .47, .34, .04, CREAM); lump(q, 0, 4.55, .34, .56, .8, .16, c, { b: .05 });
    for (const e of [-1, 1]) for (let i = 0; i < n / 2; i++) pane(q, e * .36, 4.68 + i * .22, .4, .17, .11, SUN); for (let i = 0; i < n; i++) pane(q, (i - (n - 1) / 2) * .055, .7, .52, .02, 3.95, '#fffbe8');
  }, s);
  const violin = (p, x, y, z, s, c, ry = 0) => p.at(x, y, z, ry, q => {
    fig(q, 'vio', 0, 0, 0, 1, .3, c, { top: '#e8894a' }); for (const e of [-1, 1]) { pane(q, e * .3, .92, .32, .07, .5, INK, { rz: e * .12 }); pane(q, e * .33, 4.22, .26, .3, .08, INK); }
    q.box(0, .16, .32, .26, .72, .1, INK); q.box(0, 1.1, .3, .46, .08, .16, CREAM); q.box(0, 1.6, .3, .2, 2.45, .14, INK); bead(q, 0, 4.42, .26, .19, c); for (let i = 0; i < 4; i++) pane(q, (i - 1.5) * .05, .85, .47, .015, 3.2, '#fffbe8');
  }, s);
  // tấm tiêu âm lượn sóng
  const wave = (p, x, y, z, c, o = {}) => p.raw(own('wave', T => { const P = [], I = [], n = 10; for (let i = 0; i <= n; i++) { const u = i / n - .5, d = .11 + .1 * cos(u * 10 * PI); P.push(u, -.5, d, u, .5, d); if (i < n) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), x, y, z, 1.42, 1.42, 1.5, c, { flat: 1, ...o });
  const eyes = (p, y, z, k = .16) => { for (const s of [-1, 1]) { bead(p, s * k, y, z, .085, INK); bead(p, s * k + .02, y + .03, z + .07, .03, '#ffffff'); bead(p, s * (k + .13), y - .12, z - .02, .06, '#ff9fb2', { sz: .4 }); } };

  // ---------- âm thanh: nhiều nốt cùng lúc thì nhỏ lại, đang nói thì rất khẽ
  const ring = (f, d, k = 'triangle', v = .2, to = 0, n = 1) => G.BK.note(f, d, k, Math.min(.28, v / Math.sqrt(n)) * (G.isSpeaking() ? .25 : 1), to);
  const hush = (d, f, v) => { if (G.BK.noise) G.BK.noise(d, f, v * (G.isSpeaking() ? .25 : 1)); };
  // chạy một dãy việc theo thời gian của thành phố: evs [{ t, …}] xếp theo t; fire(e, i) đúng lúc; each(t) mỗi hình
  const seq = (m, evs, len, fire, each) => m.guard(new Promise(res => {
    const t0 = C.now; let i = 0; const k = t => { t -= t0; while (i < evs.length && evs[i].t <= t) { fire(evs[i], i); i++; } if (each) each(t); if (t >= len) { C.W.ticks.delete(k); res(); } };
    C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); res(); });
  }));
  const line = (beat, l) => { let t = 0; return l.map(([i, n = 1], k) => { const e = { t: t * beat, i, d: n * beat, k }; t += n; return e; }); }, sum = l => l.reduce((a, b) => a + (b[1] || 1), 0);
  const rest = (m, ms) => m.tween(ms, () => {});
  const last = {}, pick = (k, l) => { let i = Math.floor(Math.random() * l.length); if (l.length > 1 && i === last[k]) i = (i + 1) % l.length; last[k] = i; return l[i]; };
  const talk = (m, s) => { const p = m.say(s); p.catch(() => {}); return p; };
  // nốt nhạc bay lên từ chỗ vừa phát tiếng
  const fly = (m, x, y, z, c, two) => { const r = m.prop(p => note(p, 0, 0, 0, .42, c, two), x, y, z, { shadow: false }); r.move(x + (Math.random() - .5) * 1.2, y + 2, z - .2, 1000).then(() => r.remove(), () => {}); };
  // luồng đèn màu trong suốt
  let glass = null; const beam = (m, x, y, z, c, r = 1.3, h = 8) => { const b = m.prop(p => p.cyl(0, 0, 0, r, h, c, { r2: .16, seg: 16, open: true, flat: 1 }), x, y, z, { shadow: false }), o = b.g.children[0]; glass = glass || new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .25, depthWrite: false, side: window.THREE.DoubleSide }); o.material = glass; o.renderOrder = 3; return b; };

  // ---------- điều khiển hai bé như con rối: đặt chỗ, nhảy, tay. Ra giữa chừng thì tự trả lại
  function kids(m) {
    const mk = act => { const k = { act, on: false, x: 0, y: 0, z: 0, ry: 0, rx: 0, L: null, R: null, sit: false, J: null, hits: { L: -9, R: -9 } };
      k.put = (x, z, ry = k.ry, y = 0) => { k.x = x; k.z = z; k.y = y; k.ry = ry; k.J = null; k.on = true; return k; };
      k.hop = (x, z, s = .4, h = .9, y = 0, at = C.now) => { k.J = { x0: k.x, y0: k.y, z0: k.z, x, y, z, s, h, t: at }; k.x = x; k.z = z; k.y = y; };
      k.hit = e => { k.hits[e] = C.now; }; return k; };
    const K = { h: mk(C.hero.a), p: mk(C.pal.a), sticks: [] }, q = new window.THREE.Quaternion(), v = new window.THREE.Vector3();
    const tick = t => {
      for (const k of [K.h, K.p]) { if (!k.on) continue; const r = k.act.root, g = k.act.rig; let { x, y, z } = k;
        if (k.J) { const u = (t - k.J.t) / k.J.s; if (u < 1) { const w = Math.max(0, u); x = k.J.x0 + (x - k.J.x0) * w; z = k.J.z0 + (z - k.J.z0) * w; y = k.J.y0 + (y - k.J.y0) * w + sin(w * PI) * k.J.h; } else k.J = null; }
        r.position.set(x, .14 + y, z); r.rotation.y = k.ry; r.rotation.x = k.rx;
        for (const e of ['L', 'R']) if (k[e]) { const a = k[e](t, Math.min(1, Math.max(0, (t - k.hits[e]) / .16))); g['arm' + e].rotation.x = a[0]; g['arm' + e].rotation.z = a[1] || 0; }
        if (k.sit) g.legL.rotation.x = g.legR.rotation.x = -1.35;
      }
      for (const s of K.sticks) { const a = s.k.act.rig['arm' + s.e]; v.set(0, s.k.act === C.hero.a && G.KID === 'bum' || s.k.act === C.pal.a && G.KID === 'bean' ? -.39 : -.33, 0); a.localToWorld(v); s.r.g.position.copy(v); a.getWorldQuaternion(q); s.r.g.quaternion.copy(q); }
    };
    C.W.ticks.add(tick);
    const free = () => { C.W.ticks.delete(tick); for (const k of [K.h, K.p]) { k.on = false; k.act.root.rotation.x = 0; k.act.root.scale.setScalar(1); } }; m.clean(free);
    K.hold = (k, e, draw) => { const r = m.prop(draw, k.x, -20, k.z, { shadow: false }); K.sticks.push({ k, e, r }); return r; };   // cầm trong tay; vẽ dọc theo cánh tay: phía ngón là -y
    K.drop = () => { K.sticks.splice(0).forEach(s => s.r.remove()); };
    // trả hai bé về mặt đất, chỗ trống
    K.land = (hx, hz, px, pz, yaw = 0) => { K.drop(); free(); Object.assign(C.player, { x: hx, z: hz, yaw, v: 0 }); Object.assign(C.pal, { x: px, z: pz, yaw, v: 0 }); C.pal.spot = { x: px, z: pz }; };
    return K;
  }
  const mallet = (c, l = .55) => p => { tub(p, 0, -l, 0, .035, l, CREAM, { seg: 5 }); bead(p, 0, -l, 0, .13, c); };
  const strike = (up, down, z = .1) => (t, u) => [down + (up - down) * u, z];             // gõ: hạ xuống ngay lúc phát nốt rồi nhấc lên
  const cheer = (m, ms = 1100) => { C.pal.anim = 'cheer'; m.clean(() => { C.pal.anim = null; C.player.anim = 'idle'; }); return m.play('cheer', ms).then(() => { C.pal.anim = null; }); };

  // ---------- thú nhạc công
  const FOLK = [
    { look: { kind: 'fox', top: TEAL, bottom: DEEP, tie: SUN }, at: [-2.9, -6.2], face: .35 },
    { look: { kind: 'elephant', top: RED, bottom: DEEP, hat: 'cap', hatColor: SUN, extraHead(p) { p.at(0, -.12, .74, .75, q => { q.cyl(0, 0, -.1, .06, .85, SUN, { rx: PI / 2 - .15, seg: 7 }); q.cyl(0, .11, .7, .08, .45, SUN, { rx: PI / 2 - .15, r2: .36, seg: 12, open: true }); q.cyl(0, .13, .82, .05, .3, '#c97f14', { rx: PI / 2 - .15, r2: .31, seg: 12 }); for (let i = 0; i < 3; i++) q.cyl(0, .06 + i * .02, .16 + i * .14, .04, .2, CREAM, { seg: 5 }); q.box(0, -.2, .3, .05, .16, .45, SUN); }); } }, at: [0, -7.1], face: 0 },
    { look: { kind: 'bear', top: VIO, bottom: DEEP, tie: RED, extraBody(p) { violin(p, -.1, .16, .72, .58, '#a8522a'); p.cyl(-.1, 0, .8, .03, .2, STEEL, { seg: 5 }); p.box(.05, .92, .98, 1.5, .04, .04, CREAM, { rz: .1 }); } }, at: [2.9, -6.2], face: -.35 },
  ];
  // cáo ôm violin: vẽ hình đàn trước khi dùng lại trong look
  FOLK[0].look.extraBody = p => p.at(.36, 1.34, .34, .7, q => {
    q.raw(vioFlat(), 0, 0, 0, .34, .34, .34, '#b4532a'); q.box(0, .1, .95, .1, .06, .9, INK); q.box(0, .06, 1.45, .13, .15, .16, '#b4532a'); q.box(0, .1, .42, .2, .1, .04, CREAM); q.box(-.05, .2, .5, 1.5, .035, .035, CREAM, { ry: .3 });
  });
  const vioFlat = () => { fig(new C.Paint(), 'vio', 0, 0, 0, 1, 1, '#fff'); return own('vioflat', () => geo.figvio.clone().scale(1, 1, .3).rotateX(PI / 2).translate(0, .3, 0)); };

  // ===================== căn phòng =====================
  function build(p) {
    slim(p); const part = p.part.bind(p); p.part = (x, y, z, draw, tick) => part(x, y, z, q => draw(slim(q)), tick);
    // ===== sàn: thảm và khung phím
    lying(p, 0, .055, -6.1, 5.1, SUN, 28, .56); lying(p, 0, .08, -6.1, 4.85, '#c98a55', 28, .54); for (let i = 0; i < 4; i++) p.slab(0, -7.8 + i * .85, [6.8, 8.8, 9.3, 8.6][i], .05, '#a86c3c', .1);
    lying(p, KIT.x, .06, KIT.z - .3, 3.6, RED, 22, .72); lying(p, KIT.x, .085, KIT.z - .3, 3.25, '#ff9c8a', 22, .7);
    p.slab(9.3, 3.9, 6.6, 6.3, '#c8553d', .055); p.slab(9.3, 3.9, 6, 5.7, '#f3dca2', .08); for (let i = 0; i < 6; i++) p.slab(6.9 + i * .96, 3.9, .1, 5.7, '#e0b765', .1);     // chiếu cói góc nhạc cụ Việt Nam
    lying(p, -9.9, .06, 5.7, 2.9, DEEP, 20, .8); lying(p, -9.9, .085, 5.7, 2.6, '#a995ee', 20, .78);
    // phím đàn khổng lồ trên sàn
    p.box(0, 0, KEY.z, 8.9, .08, 3.5, DEEP); for (const s of [-1, 1]) { tub(p, s * 4.45, 0, KEY.z, 1.75, .07, DEEP, { seg: 18 }); lying(p, s * 5.25, .1, KEY.z, .42, SUN, 12); lying(p, s * 5.25, .13, KEY.z, .24, CORAL, 10); }
    for (let i = 0; i < 8; i++) { p.box(KEY.x(i), .02, KEY.z, .98, .1, 3, '#fffdf6', { flat: 1 }); p.slab(KEY.x(i), KEY.z + 1.22, .98, .54, COL[i], .145); p.sign(KEY.x(i), .15, KEY.z + .88, TEN[i], { w: .84, h: .56, bg: '#fffdf6', fg: '#4a3580', rx: -PI / 2, board: false }); if (![2, 6, 7].includes(i)) p.box(KEY.x(i) + KEY.w / 2, .04, KEY.z - .65, .56, .14, 1.7, INK, { top: '#54487a' }); }

    // ===== sân khấu nhỏ ở tường sau: vòm, tia nắng, rèm nhung, bóng đèn
    p.box(0, 0, -8.93, 9.6, 5.9, .1, '#6a4fb8'); for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9; p.raw(own('ray', q => { const s = new q.Shape([[-.12, 0], [.12, 0], [.5, 1], [-.5, 1]].map(v => new q.Vector2(...v))); return new q.ShapeGeometry(s); }), cos(a) * 1.2, 2.9 + sin(a) * 1.2, -8.85, 1.1, i === 4 ? 1.9 : 2.6, 1, i % 2 ? '#8f78d8' : '#7a62c8', { rz: a - PI / 2, flat: 1 }); }
    face(p, 0, 3.3, -8.82, 1.5, SUN, 20); face(p, 0, 3.3, -8.8, 1.34, '#fff1c4', 20); clef(p, 0, 3.02, -8.72, .34, RED);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) { const x = s * (4.55 - i * .36), top = 5.4, c = i % 2 ? WINE : RED; tub(p, x, 1.75, -8.55 + (i % 2) * .08, .16 + (4 - i) * .012, top - 1.75, c, { r2: .27, seg: 5, open: 1 }); tub(p, x + s * i * .07, .05, -8.55 + (i % 2) * .08, .3, 1.72, c, { r2: .16, seg: 5, open: 1 }); }
      p.box(s * 3.95, 1.68, -8.4, 1.75, .18, .5, SUN); p.box(s * 4.95, 0, -8.7, .34, 6, .6, HONEY, { solid: true }); bead(p, s * 4.95, 6.15, -8.6, .32, SUN);
    }
    for (let i = 0; i < 8; i++) { const x = -4.1 + i * 1.17; p.raw(own('swag', q => new q.SphereGeometry(1, 6, 3, 0, PI, PI / 2, PI / 2)), x, 5.45, -8.6, .6, .95, .35, i % 2 ? WINE : RED); face(p, x, 4.5, -8.38, .12, SUN, 6); } p.box(0, 5.4, -8.6, 9.9, .4, .56, SUN);
    for (let i = 0; i < 13; i++) face(p, -4.5 + i * .75, 5.6, -8.3, .13, '#fff0c0', 7);
    p.sign(0, 6.2, -8.55, 'PHÒNG NHẠC', { w: 6.2, h: 1.25, bg: '#e8405a', fg: '#fff6e6', frame: SUN });
    for (const s of [-1, 1]) note(p, s * 4.1 - .2, 6.45, -8.6, .72, s < 0 ? TEAL : VIO, true);
    lump(p, POD.x, 0, POD.z, 1.8, .3, 1.5, DEEP, { b: .08 }); p.box(POD.x, .28, POD.z, 1.5, .05, 1.2, CORAL);                             // bục nhạc trưởng

    // ===== tường: tấm tiêu âm lượn sóng nhiều màu
    const W = [CORAL, SUN, TEAL, VIO, HONEY]; for (let i = 0; i < 10; i++) { const x = (i < 5 ? -12.2 : 6.1) + (i % 5) * 1.52; wave(p, x, 3.1, -8.98, W[(i * 2 + (i > 4)) % 5], { rz: i % 2 ? PI / 2 : 0 }); }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) wave(p, s * 12.98, 4.3 + (i % 2) * 1.52, -6.8 + Math.floor(i / 2) * 1.52, W[(i * 2 + (s > 0)) % 5], { ry: -s * PI / 2, rz: 0 });
    for (const s of [-1, 1]) for (const [z, y, r, c] of [[-.5, 5.1, 1, CORAL], [2, 5.1, .85, SUN]]) p.at(s * 12.9, y, z, -s * PI / 2, q => { face(q, 0, 0, 0, r, INK, 14); face(q, 0, 0, .03, r * .72, '#4b4470', 10); face(q, 0, 0, .05, r * .64, INK, 10); face(q, 0, 0, .08, r * .36, c, 10); face(q, 0, 0, .1, r * .07, CREAM, 6); });
    // tường trái: hai cây guitar, ukulele, violin treo thành dãy
    p.box(-9.1, 7.42, -8.8, 7.4, .16, .3, DARK); for (const [x, y] of [[-11.9, 7.3], [-9.85, 7.3], [-7.9, 7.2], [-6.3, 7.2]]) p.box(x, y - .1, -8.75, .3, .24, .4, SUN);
    guitar(p, -11.9, 4.05, -8.88, .62, '#c2542e', '#ffc06a'); guitar(p, -9.85, 4.05, -8.88, .62, '#2f8f98', '#9fe3da'); guitar(p, -7.9, 4.75, -8.88, .47, '#d8527e', '#ffc7d8', 4); violin(p, -6.3, 4.65, -8.88, .54, '#a8482a'); p.box(-5.5, 4.75, -8.75, .05, 2.4, .05, CREAM, { rz: -.05 }); p.box(-5.42, 4.75, -8.75, .03, 2.4, .03, DARK, { rz: -.02 });
    // tường phải: khuông nhạc có nốt màu, đúng chỗ từng nốt
    p.box(9.1, 4.25, -8.94, 7.3, 3.3, .12, DARK); p.box(9.1, 4.38, -8.88, 7.04, 3.04, .1, '#fffaf0', { flat: 1 }); const y0 = 5.2, gap = .34;
    for (let i = 0; i < 5; i++) pane(p, 9.1, y0 + i * gap - .02, -8.77, 6.7, .04, '#7a6a9a'); clef(p, 6.35, y0 + gap + .05, -8.7, .33, VIO);
    for (let i = 0; i < 8; i++) { const x = 7.4 + i * .68, y = y0 + (i - 2) * gap / 2, up = i < 6; if (!i) pane(p, x, y - .02, -8.77, .6, .04, '#7a6a9a'); p.raw(own('oval', q => new q.CircleGeometry(1, 12)), x, y, -8.74, .22, .16, 1, COL[i], { rz: .35, flat: 1 }); pane(p, x + (up ? .18 : -.18), up ? y : y - 1, -8.75, .05, 1, COL[i]); }
    // giá đèn sân khấu
    p.box(0, 7.95, -6.9, 26, .12, .12, '#6b5f8c'); p.box(0, 8.3, -6.9, 26, .1, .1, '#6b5f8c'); for (let i = 0; i < 16; i++) pane(p, -12.2 + i * 1.63, 8, -6.85, .08, .42, '#6b5f8c', { rz: i % 2 ? .7 : -.7 });
    [-11, -8.3, -5.6, 5.6, 8.3, 11].forEach((x, i) => { tub(p, x, 7.45, -6.85, .3, .62, INK, { r2: .2, seg: 7, rx: -.45, open: 1 }); face(p, x, 7.43, -6.6, .27, COL[i], 9, { rx: .9 }); });

    // ===== đàn dương cầm cánh, nắp mở
    p.at(-10.7, 0, -5.5, 0, q => {
      const plan = (k, d) => own(k, t => { const s = new t.Shape(); s.moveTo(0, -1.4); s.lineTo(3.6, -1.4); s.quadraticCurveTo(4.5, -1.4, 4.4, -.6); s.quadraticCurveTo(4.3, .1, 3.2, .25); s.quadraticCurveTo(2.2, .4, 1.95, .95); s.quadraticCurveTo(1.75, 1.4, 1.2, 1.4); s.lineTo(0, 1.4); s.closePath(); return new t.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 3 }).rotateX(PI / 2).translate(0, d, 0); });
      q.solid(1.6, -.1, 4.8, 2.9); for (const [a, b] of [[.35, -1], [.35, 1], [3.6, -.7]]) { tub(q, a, 0, b, .1, 1, DEEP, { r2: .17, seg: 6 }); bead(q, a, .1, b, .13, SUN); }
      q.raw(plan('pbody', .55), 0, 1, 0, 1, 1, 1, DEEP); const top = () => own('ptop', () => { const g = plan('pbody', .55), P = g.attributes.position.array, N = g.attributes.normal.array, a = [], b = []; for (let i = 0; i < P.length; i += 9) if (N[i + 1] > .9) { a.push(...P.slice(i, i + 9)); b.push(...N.slice(i, i + 9)); } const r = new p.T.BufferGeometry(); r.setAttribute('position', new p.T.Float32BufferAttribute(a, 3)); r.setAttribute('normal', new p.T.Float32BufferAttribute(b, 3)); return r; });
      q.raw(top(), .09, 1.02, 0, .955, 1, .94, SUN, { flat: 1 }); q.raw(top(), .45, 1.05, -.02, .84, 1, .82, '#d98a3a', { flat: 1 });
      for (let i = 0; i < 8; i++) mat(q, .6 + (3.4 - Math.max(0, i - 3) * .42) / 2, 1.63, -1.05 + i * .24, 3.4 - Math.max(0, i - 3) * .42, .03, '#fff3c4');
      q.raw(own('plid', t => plan('pbody', .55).clone().translate(0, 0, 1.4).scale(1, .16, 1)), 0, 1.58, -1.4, 1, 1, 1, '#5b4496', { rx: -.95 }); q.box(1.5, 1.55, .72, .06, 1.95, .06, SUN, { rx: -.32 });
      q.box(-.42, .98, 0, .95, .26, 2.8, DEEP); for (let i = 0; i < 14; i++) mat(q, -.5, 1.27, -1.24 + i * .19, .72, .175, '#fffdf6'); for (let i = 0; i < 13; i++) if (![2, 6, 9].includes(i)) q.box(-.32, 1.28, -1.145 + i * .19, .4, .07, .1, INK);
      q.box(.28, 1.6, 0, .06, .72, 1.5, '#5b4496', { rz: -.25 }); q.box(.2, 1.66, 0, .04, .6, 1, CREAM, { rz: -.25, flat: 1 });
      tub(q, -1.5, 0, 0, .1, .7, STEEL, { seg: 6 }); tub(q, -1.5, .66, 0, .52, .24, RED, { seg: 12 }); q.post(-1.5, 0, .55);
    });
    // ===== chuông ống
    p.at(-11.8, 0, -1.9, .85, q => { q.solid(0, 0, 2.6, .8); for (const s of [-1, 1]) { q.box(s * 1.25, 0, 0, .14, 3, .14, SUN); q.box(s * 1.25, 0, 0, .2, .14, 1, SUN); bead(q, s * 1.25, 3.08, 0, .15, CORAL); } q.box(0, 2.78, 0, 2.7, .16, .2, SUN); q.box(0, .5, -.1, 2.5, .1, .1, SUN); for (let i = 0; i < 8; i++) { const l = 2.15 - i * .14; tub(q, -.98 + i * .28, 2.7 - l, .06, .095, l, STEEL, { seg: 6, top: '#ffffff', open: 1 }); tub(q, -.98 + i * .28, 2.6, .06, .125, .14, COL[i], { seg: 6, open: 1 }); } });

    // ===== đàn gỗ cầu vồng: thanh dài kêu trầm, thanh ngắn kêu cao
    p.at(XY.x, 0, XY.z, 0, q => {
      q.solid(0, 0, 5.7, 2.7); for (const s of [-1, 1]) { q.box(0, .58, s * .72, 5.7, .16, .16, WOOD, { ry: s * .055 }); for (const e of [-1, 1]) tub(q, e * 2.55, 0, s * (.72 - e * .14), .12, .6, DARK, { seg: 6 }); }
      for (let i = 0; i < 8; i++) { const l = 2.6 - i * .19, x = (i - 3.5) * XY.w; q.box(x, .74, 0, .58, .12, l, COL[i], { top: COL[i] }); for (const s of [-1, 1]) lying(q, x, .885, s * l * .34, .075, CREAM, 6); tub(q, x, .28, 0, .17, .4, SUN, { seg: 6, open: 1 }); }
    });

    // ===== bộ trống
    p.at(KIT.x, 0, KIT.z, 0, q => {
      q.solid(0, -.1, 4.7, 2); tub(q, 0, .88, -.55, .86, 1.1, RED, { rx: PI / 2, seg: 16, open: 1 }); hoop(q, 0, .88, .57, .84, SUN); face(q, 0, .88, .56, .8, CREAM, 18); note(q, -.14, .66, .62, .42, VIO);
      for (const s of [-1, 1]) { tub(q, s * .5, 1.55, -.25, .44, .48, TEAL, { seg: 12, open: 1 }); hoop(q, s * .5, 2.05, -.25, .42, SUN, { rx: -PI / 2 }); lying(q, s * .5, 2.035, -.25, .4, CREAM, 12); tub(q, s * .42, .3, .5, .05, .5, STEEL, { seg: 5, rz: -s * .8 }); }
      const drum = (x, z, y, r, h, c) => { tub(q, x, y, z, r, h, c, { seg: 12, open: 1 }); hoop(q, x, y + h + .02, z, r * .96, SUN, { rx: -PI / 2 }); lying(q, x, y + h + .005, z, r * .92, CREAM, 12); for (let i = 0; i < 3; i++) tub(q, x + cos(i * 2.1) * r * .8, 0, z + sin(i * 2.1) * r * .8, .04, y + .2, STEEL, { seg: 4, open: 1 }); };
      drum(1.6, -.35, .5, .58, .8, HONEY); drum(-1.4, -.5, .85, .5, .32, VIO);
      for (const [x, z, y, r] of [[-1.95, .15, 2.55, .68], [1.75, .35, 2.75, .74], [-2.1, -.95, 1.6, .42]]) { tub(q, x, 0, z, .045, y, STEEL, { seg: 5, open: 1 }); tub(q, x, y, z, r, .1, SUN, { r2: .08, seg: 12, rx: .14, open: 1 }); if (y < 2) tub(q, x, y - .08, z, r, .06, '#e0a92c', { seg: 12, open: 1 }); for (let i = 0; i < 2; i++) mat(q, x, .13, z, .07, .7, STEEL, { ry: .8 + i * 1.57 }); }
      tub(q, 0, 0, -1.4, .1, 1.05, STEEL, { seg: 6 }); tub(q, 0, 1, -1.4, .52, .22, INK, { seg: 12 });
    });
    // ===== loa hai bên sân khấu, micro
    for (const x of [-5.55, 5.55]) { p.solid(x, -7.9, 1.1, 1.1); lump(p, x, 0, -7.9, 1.15, 2.6, 1.1, '#4b4470', { b: .1 }); for (const [y, r, c] of [[.85, .45, CORAL], [1.95, .32, TEAL]]) { hoop(p, x, y, -7.34, r, SUN); face(p, x, y, -7.33, r * .88, '#2f2950'); bead(p, x, y, -7.33, r * .42, c, { sz: .6 }); } }
    const mic = (x, z, c, h = 1.75) => { tub(p, x, 0, z, .38, .08, INK, { seg: 9 }); tub(p, x, .05, z, .04, h, STEEL, { seg: 5 }); tub(p, x, h, z, .09, .34, INK, { seg: 7, rx: .5 }); bead(p, x, h + .4, z + .2, .17, c); p.post(x, z, .3); }; mic(-4.6, -4.3, SUN); mic(4.3, -3.3, TEAL, 1.9);
    // máy gõ nhịp to trên kệ
    p.at(12.1, 0, -4.3, -.5, q => { q.solid(0, 0, 1.4, 1.2); lump(q, 0, 0, 0, 1.4, .8, 1.1, TEAL, { b: .08 }); q.box(0, .8, 0, 1.3, .12, 1.05, DARK); tub(q, 0, .9, 0, .78, 1.75, AMBER, { r2: .28, seg: 4, ry: PI / 4 }); q.box(0, 1.05, .49, .5, 1.35, .04, CREAM, { rx: -.2, flat: 1 }); for (let i = 0; i < 4; i++) q.box(0, 1.25 + i * .27, .5 - i * .055, .3, .05, .03, COL[i]); bead(q, 0, 2.75, 0, .16, SUN); });

    // ===== góc nhạc cụ Việt Nam
    p.at(BAU.x, 0, BAU.z, 0, q => {                                                          // đàn bầu: hộp gỗ dài, một dây, cần tre và quả bầu
      q.solid(0, 0, 3.6, .7); for (const s of [-1, 1]) { q.box(s * 1.2, 0, 0, .12, .72, .5, DARK, { rz: s * .12 }); } q.box(0, .3, 0, 2.3, .08, .1, DARK);
      q.box(0, .68, 0, 3.5, .22, .5, '#8f3f22'); q.box(0, .89, 0, 3.4, .03, .42, '#e9b36a', { flat: 1 }); for (const s of [-1, 1]) q.box(s * 1.72, .67, 0, .08, .26, .54, SUN); for (let i = 0; i < 5; i++) q.box(-1 + i * .5, .72, .255, .22, .12, .01, i % 2 ? '#fff3d0' : '#ffd98a', { rz: 0 });
      tub(q, -1.45, .9, 0, .07, .12, CREAM, { seg: 6 }); rod(q, -1.45, 1, 1.42, 1.36, 0, .022, '#fffdf0', { flat: 1 });
    });
    p.at(TRU.x, 0, TRU.z, TRU.ry, q => {                                                     // đàn t'rưng: ống tre vát đầu treo trên giá chữ A
      q.solid(0, -.1, 2.6, 1.3); for (const s of [-1, 1]) { rod(q, s * .98, 0, s * .98, 2.6, 0, .11, DARK, { rx: -.305, rz: 0 }); q.box(s * .98, 0, -1.1, .11, 2.5, .11, DARK, { rx: .14 }); } q.box(0, 2.38, -.72, 2.3, .11, .11, DARK); q.box(0, .32, -.06, 2.1, .09, .09, DARK); for (const s of [-1, 1]) q.box(s * .36, .34, .01, .035, 2.18, .035, '#f3e6c0', { rx: -.305 });   // hai sợi dây treo ống
      for (let i = 0; i < 8; i++) { const l = tubeL(i), y = tubeY(i), z = tubeZ(i); q.cyl(-l / 2, y, z, .098 - i * .004, l * .86, BAMBOO, { rz: -PI / 2, seg: 6 }); q.box(l * .36 + l * .07, y - .1, z, l * .14, .07, .15, '#c79a3e'); for (const u of [-.04]) q.cyl(u * l, y, z, .112 - i * .004, .05, '#a87a2c', { rz: -PI / 2, seg: 6, open: true }); }
    }, TRU.s);
    p.at(9.7, 0, 6.1, -.05, q => {                                                           // đàn tranh: mặt cong, nhiều dây, hàng nhạn
      q.solid(0, 0, 3.6, .9); for (const s of [-1, 1]) q.box(s * 1.3, 0, 0, .14, .42, .8, DARK); q.raw(own('arc', t => new t.CylinderGeometry(1, 1, 1, 9, 1, false, PI / 2 - .75, 1.5).rotateZ(PI / 2)), 0, -.05, 0, 3.7, .72, .72, '#a24a26'); q.raw(own('arc'), 0, -.03, 0, 3.4, .72, .66, '#eab86c', { flat: 1 });
      for (let i = 0; i < 9; i++) { const a = -.55 + i * .1375, y = cos(a) * .72 - .03, z = sin(a) * .66; mat(q, 0, y + .07, z, 3.2, .018, '#fffdf0'); q.box(-.85 + i * .2, y - .01, z, .05, .1, .07, INK); } for (const s of [-1, 1]) q.box(s * 1.66, .42, 0, .07, .3, .84, SUN);
    });
    p.at(6.55, 0, 5.8, .5, q => { for (const s of [-1, 1]) q.box(s * .42, 0, 0, .12, .3, .5, DARK); q.cyl(-.75, .52, 0, .3, .75, RED, { rz: -PI / 2, r2: .4, seg: 10, open: true }); q.cyl(0, .52, 0, .4, .75, RED, { rz: -PI / 2, r2: .3, seg: 10, open: true }); for (const s of [-1, 1]) { q.cyl(s * .75, .52, 0, .33, .06, SUN, { rz: -s * PI / 2, seg: 9 }); face(q, s * .84, .52, 0, .17, INK, 8, { ry: s * PI / 2 }); } q.cyl(-.04, .52, 0, .42, .08, SUN, { rz: -PI / 2, seg: 10, open: true }); q.solid(0, 0, 1.6, .8); });   // trống cơm

    // ===== máy hát đĩa loa kèn
    p.at(DISK.x, 0, DISK.z, 0, q => {
      q.solid(0, 0, 1.9, 1.9); lump(q, 0, 0, 0, 1.9, .95, 1.9, DARK, { b: .1 }); lump(q, 0, .9, 0, 2.05, .16, 2.05, SUN, { b: .05 }); for (const s of [-.5, .5]) { q.box(s, .2, .96, .7, .5, .03, AMBER); bead(q, s * .3, .48, 1, .06, SUN); }
      tub(q, -.7, 1.02, -.7, .1, .9, SUN, { seg: 6 }); tub(q, -.72, 1.8, -.72, .12, 1.25, CORAL, { r2: .85, seg: 10, open: 1, rx: .45, rz: -.95 }); q.at(-.72, 1.8, -.72, 0, w => { w.raw(own('bell', t => new t.CircleGeometry(1, 10).rotateX(-PI / 2)), 1, .645, .31, .8, 1, .8, '#ffb3a6', { rx: .45, rz: -.95, flat: 1 }); bead(w, 1.05, .68, .33, .16, SUN); });
      q.box(-.32, 1.2, -.3, .08, .08, 1, STEEL, { ry: .75 }); q.box(.03, 1.08, .06, .12, .16, .12, INK); q.box(1.08, .55, .2, .24, .08, .08, STEEL);
    });

    // ===== đồ nhỏ phía trước, thấp
    for (const [x, z, c, d] of [[-6.6, 6.9, TEAL, '#7fdcd0'], [-4.6, 7.4, HONEY, '#ffd08a'], [4.7, 7.4, VIO, '#b7a2f2']]) { bead(p, x, .3, z, .82, c, { sy: .55, fine: 1 }); lying(p, x, .755, z, .3, d, 7); p.post(x, z, .7); }
    p.at(4.9, 0, 5.4, 0, q => { tub(q, 0, 0, 0, .5, .5, WOOD, { r2: .62, seg: 10 }); lying(q, 0, .46, 0, .55, DARK, 10); for (const [a, c] of [[-.3, CORAL], [.25, SUN]]) { q.box(a, .4, 0, .06, .5, .06, CREAM, { rz: -a * .8 }); bead(q, a * 1.5, 1, 0, .2, c, { sy: 1.25 }); } hoop(q, .1, .85, -.2, .3, TEAL); q.post(0, 0, .6); });     // giỏ lục lạc
    for (const [x, z, s] of [[-12.2, 2.9, 1], [12.2, -7.8, 1.15]]) { tub(p, x, 0, z, .36 * s, .6 * s, CORAL, { r2: .5 * s, seg: 8 }); for (let i = 0; i < 6; i++) if (i !== 4 && i !== 5) bead(p, x + cos(i * 1.05) * .4 * s, 1.05 * s + (i % 2) * .3, z + sin(i * 1.05) * .4 * s, .5 * s, i % 2 ? '#6cc95a' : '#4aa84e', { sy: 1.5, sz: .35, ry: -i * 1.05, rz: -.4 }); p.post(x, z, .5 * s); }
    p.at(-3.6, 0, -1, .3, q => { q.box(0, 0, 0, .06, 1.15, .06, INK); for (let i = 0; i < 3; i++) q.box(0, 0, 0, .06, .05, .5, INK, { ry: i * 2.1 }); q.box(0, 1.1, 0, 1, .7, .05, INK, { rx: -.4 }); q.box(0, 1.15, .06, .86, .56, .02, CREAM, { rx: -.4, flat: 1 }); q.post(0, 0, .35); });
    for (const [y, c, r] of [[0, CORAL, 0], [.16, SUN, .2], [.32, TEAL, -.12]]) p.box(-7.2, y, 5, .8, .16, .6, c, { ry: r });

    // ===== phần cử động
    p.part(0, 10.25, -2.4, q => {                                                              // quả cầu gương và vòng nốt nhạc
      tub(q, 0, .7, 0, .04, 3, SUN, { seg: 4, open: 1 }); bead(q, 0, 0, 0, .72, '#dfe9ff', { fine: 1 }); for (let i = 0; i < 18; i++) { const y = -.72 + (i % 4) * .42, r = Math.sqrt(1 - y * y), a = i * 1.7; pane(q, cos(a) * r * .75, y * .75 - .09, sin(a) * r * .75, .19, .18, COL[i % 7], { ry: PI / 2 - a }); }
      q.raw(own('halo', T => new T.TorusGeometry(1, .02, 3, 18).rotateX(PI / 2)), 0, .55, 0, 2.6, 2.6, 2.6, SUN, { flat: 1 }); for (const s of [-1, 1]) q.box(0, .53, 0, s < 0 ? 5.2 : .05, .04, s < 0 ? .05 : 5.2, SUN); for (let i = 0; i < 8; i++) { const a = i * PI / 4; tub(q, cos(a) * 2.6, -.2, sin(a) * 2.6, .02, .76, SUN, { seg: 3, open: 1 }); q.at(cos(a) * 2.6, -1, sin(a) * 2.6, 0, w => note(w, 0, 0, 0, .5, COL[i], i === 2)); }
    }, g => { g.rotation.y += .006 * (S.disco ? 3 : 1); });
    p.part(DISK.x + .12, 1.08, DISK.z + .1, q => { tub(q, 0, 0, 0, .74, .05, INK, { seg: 18 }); lying(q, 0, .07, 0, .27, CORAL, 12); q.box(.13, .03, 0, .14, .05, .09, CREAM); for (const a of [0, 2.1, 4.2]) q.box(cos(a) * .5, .03, sin(a) * .5, .3, .03, .04, '#6a5f8c', { ry: -a }); }, g => { g.rotation.y -= .035 * S.spin; });
    p.part(12.1 - .24, .98, -4.3 + .44, q => { q.box(0, 0, .12, .06, 1.75, .05, INK, { rx: -.2 }); q.box(0, 1.1, -.08, .28, .26, .12, CORAL, { rx: -.2 }); }, (g, t) => { g.rotation.y = -.5; g.rotation.z = sin(t * PI * 1.5) * .34; });
    p.part(0, 0, 0, q => { for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 2.6 + (i % 5) * 1.3; lying(q, cos(a) * r, .17, sin(a) * r, .42 + (i % 3) * .14, ['#ffe066', '#ff9ecb', '#8fe9ff', '#b9f58a', '#d3b8ff'][i % 5], 10); } }, (g, t) => { g.visible = S.disco; g.rotation.y = t * .7; });                       // đốm đèn màu trên sàn: bật rồi ở lại
    p.part(0, 0, 0, q => { for (let i = 0; i < 13; i++) { face(q, -4.5 + i * .75, 5.6, -8.27, .19, i % 2 ? '#fffbd0' : '#ffe14d', 7); } for (const s of [-1, 1]) for (let i = 0; i < 7; i++) face(q, s * 4.95, .7 + i * .78, -8.36, .15, i % 2 ? '#ffffff' : '#ff9ecb', 6); for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9; pane(q, cos(a) * 1.8, 3.3 + sin(a) * 1.8, -8.7, .3, .3, '#ffe14d', { rz: a - PI / 2 }); } }, (g, t) => { g.visible = S.stage; g.position.z = sin(t * 5) > 0 ? .02 : 0; });   // đèn sân khấu
    p.part(BAU.x + BAU.rod, BAU.top - .02, BAU.z, q => { for (let i = 0; i < 7; i++) { const u = i / 7, x = u * u * .55, x2 = (i + 1) / 7; rod(q, x, i * .2, x2 * x2 * .55, (i + 1) * .2 + .01, 0, .075 - i * .006, '#3f2a20'); } bead(q, .02, .3, 0, .17, BAMBOO); bead(q, .05, .5, 0, .11, BAMBOO); tub(q, 0, 0, 0, .1, .1, SUN, { seg: 7 }); }, g => { g.rotation.z += (S.bend * -.13 - g.rotation.z) * .3; });    // cần đàn bầu
  }

  // ===================== chỗ chơi =====================
  const spots = [];

  // ----- 1. Phím đàn khổng lồ
  const SONGS = [
    { a: [[0], [0], [4], [4], [5], [5], [4, 2]], b: [[3], [3], [2], [2], [1], [1], [0, 2]], n: .4 },                       // Twinkle Twinkle (dân gian)
    { a: [[0], [1], [2], [3], [4], [5], [6], [7, 1.5]], b: [[7], [6], [5], [4], [3], [2], [1], [0, 1.5]], n: .36 },        // gam Đô trưởng lên, xuống
    { a: [[0], [2], [4], [2], [1], [3], [5], [3, 1.5]], b: [[2], [4], [6], [4], [7], [4], [2], [0, 1.5]], n: .36 },        // rải hợp âm, tự viết
  ];
  const KV = ['Phím đàn khổng lồ! Con nhảy lên nào!', 'Mình vừa nhảy thành một bài nhạc đó!'], KE = ['Jump on the piano!', 'We made a song!'];
  spots.push({
    id: 'phim', at: [0, 1.3], r: 3.7, icon: '🎹', name: 'Nhảy trên phím đàn', h: .5, lines: () => [...KV, ...KE.map(EN)],
    async run(m, y) {
      const X = C.in.x, Z = C.in.z + KEY.z - 2.5, s = pick('phim', SONGS), kz = Z + 2.72; m.freeze(true); C.pal.spot = { x: X - 6.1, z: Z + 4.2 }; m.shot({ x: X, z: Z + 1.9, y: 1.2, yaw: 0, dist: 11.5, pitch: .56 });
      const t = talk(m, L(KV[0], KE[0])); await m.walk(X + (s.a[0][0] > 3 ? 5 : -4.6), Z + 4.9); await t; await rest(m, 200);
      const K = kids(m), lit = COL.map((c, i) => { const r = m.prop(p => { p.box(0, 0, -.6, .98, .04, 1.8, c, { flat: 1 }); p.box(0, 0, 1.23, .98, .055, .54, c, { flat: 1 }); }, X + KEY.x(i), .12, Z + 2.5, { shadow: false }); r.g.visible = false; r.off = 0; return r; });
      const glow = t => lit.forEach(r => { r.g.visible = t < r.off; }); C.W.ticks.add(glow); m.clean(() => C.W.ticks.delete(glow));
      const on = (i, d) => { lit[i].off = C.now + Math.min(.55, d * .85); }, col = i => X + KEY.x(i);
      K.h.put(C.player.x, C.player.z, 0); K.p.put(C.pal.x, C.pal.z, 0); C.player.anim = 'idle';
      // cả bài là MỘT dãy nốt để không lỡ nhịp chỗ hai bé đổi lượt; bé sau nhún lấy đà đúng một nhịp trước nốt của mình
      const na = s.a.length, ev = line(s.n, [...s.a, ...s.b]).map((e, n) => ({ ...e, t: e.t + s.n, n, k: n < na ? K.h : K.p })), all = ev.flatMap((e, n) => (n && n !== na ? [e] : [{ t: e.t - s.n, up: e }, e]));
      const hopTo = (e, d, h) => e.k.hop(col(e.i), kz, d, h, .16);
      for (const k of [K.h, K.p]) { k.L = t => [0, 1.4 + sin(t * 12) * .2]; k.R = t => [0, -1.4 - sin(t * 12) * .2]; }
      await seq(m, all, (sum(s.a) + sum(s.b) + 1) * s.n - .45, e => { if (e.up) return hopTo(e.up, s.n, 1.1); ring(HZ[e.i], Math.max(.5, e.d * 1.3), 'triangle', .24); on(e.i, e.d); fly(m, col(e.i), .6, Z + 1.5, COL[e.i]); const x = ev[e.n + 1]; if (x && x.k === e.k) hopTo(x, e.d, x.i === e.i ? .55 : .75 + Math.abs(x.i - e.i) * .1); });
      const q = s.b[s.b.length - 1][0], ha = q < 4 ? 4 : 0;                                   // cuối bài: hai bé cùng đáp xuống hợp âm Đô, Mi, Son
      K.p.hop(col(q), kz, .45, 1.1, .16); K.h.hop(col(ha), kz, .45, 1.1, .16); await rest(m, 450);
      [0, 2, 4].forEach(i => { ring(HZ[i], 1.5, 'triangle', .24, 0, 3); on(i, 1.4); fly(m, col(i), .7, Z + 1.5, COL[i], true); });
      await seq(m, [2, 3, 4, 5, 6, 7].map((i, n) => ({ t: .5 + n * .07, i })), 1, v => on(v.i, .5));                          // sóng màu lan hết bàn phím
      K.h.hop(X - .9, Z + 4.9, .45, .8); K.p.hop(X + 1.1, Z + 4.9, .45, .8); await rest(m, 470); K.land(X - .9, Z + 4.9, X + 1.1, Z + 4.9);
      await Promise.all([m.say(L(KV[1], KE[1])), cheer(m)]);
    },
  });

  // ----- 2. Bộ trống
  const DRUM = { K: [0, .88, .6, .82], S: [-1.4, 1.19, -.5, .46], T: [-.5, 2.05, -.25, .4], U: [.5, 2.05, -.25, .4], F: [1.6, 1.32, -.35, .53], H: [-2.1, 1.74, -.95, .42], C: [1.75, 2.88, .35, .74] };
  const BEATS = [
    ['KH', 'H', 'SH', 'H', 'KH', 'KH', 'SH', 'H', 'KH', 'H', 'SH', 'H', 'KH', 'KH', 'SH', 'S'], ['K', 'S', 'KS', 'S', 'K', 'S', 'S', 'S', 'K', 'S', 'KS', 'S', 'KC', '', 'S', 'S'], ['KH', 'T', 'H', 'U', 'KH', 'KH', 'F', 'H', 'KH', 'T', 'H', 'U', 'KH', 'F', 'F', 'S']];
  const FILL = ['S', 'S', 'T', 'T', 'U', 'U', 'F', 'F'], DV = ['Con ngồi vào, cầm dùi trống lên nào!', 'Tùng, tùng, cheng! Hay quá!'], DE = ["Let's play the drums!", 'Boom, boom, crash!'];
  const thud = { K: n => ring(120, .24, 'sine', .28, 48, n), S: n => { hush(.16, 1900, .16); ring(200, .1, 'triangle', .1, 130, n); }, T: n => ring(230, .28, 'sine', .25, 150, n), U: n => ring(180, .28, 'sine', .25, 115, n), F: n => ring(125, .32, 'sine', .27, 72, n), H: () => hush(.07, 7000, .07), C: () => hush(.8, 5600, .12) };
  spots.push({
    id: 'trong', at: [KIT.x - 1.7, KIT.z + 2.5], icon: '🥁', name: 'Chơi bộ trống', h: 1.5, lines: () => [...DV, ...DE.map(EN)],
    async run(m, y) {
      const X = C.in.x + KIT.x, Z = C.in.z + KIT.z, D = pick('trong', BEATS), n8 = .235; m.freeze(true); m.shot({ x: X - .4, z: Z + .3, y: 1.5, yaw: -.24, dist: 8.9, pitch: .46 }); C.pal.spot = { x: X - 3, z: Z + 1.7 };
      const t = talk(m, L(DV[0], DE[0])); await m.walk(X - 3, Z + 1); const K = kids(m); K.h.put(C.player.x, C.player.z, 1.9); K.h.hop(X, Z - 1.35, .75, 1.7, 1.1); await rest(m, 760); K.h.ry = 0; K.h.sit = true;
      K.p.put(C.pal.x, C.pal.z, .5); K.h.L = strike(-2.2, -1.1, .15); K.h.R = strike(-2.2, -1.1, -.15); for (const e of ['L', 'R']) K.hold(K.h, e, p => { tub(p, 0, -.8, 0, .055, .9, CREAM, { seg: 6 }); bead(p, 0, -.82, 0, .11, CORAL); }); G.sfx('pop'); await t;
      // mặt trống rung, chũm choẹ lắc, đèn nháy
      const skin = {}, at = {}; for (const [k, [x, yy, z, r]] of Object.entries(DRUM)) { skin[k] = m.prop(p => { if (k === 'K') { face(p, 0, 0, 0, r * .94, '#fff2b8', 18); hoop(p, 0, 0, .02, r * .55, CORAL); } else if (k === 'C' || k === 'H') tub(p, 0, 0, 0, r * 1.04, .1, '#fff08a', { r2: .08, seg: 14, rx: .14 }); else { lying(p, 0, 0, 0, r * .9, '#fff2b8', 13); hoop(p, 0, .02, 0, r * .5, CORAL, { rx: -PI / 2 }); } }, X + x, yy - .14 + .16, Z + z, { shadow: false }); skin[k].g.visible = false; at[k] = -9; }
      const rays = [[-2.6, .8, COL[0]], [2.7, .8, COL[4]], [-2.7, -1.6, COL[2]], [2.7, -1.6, COL[6]]].map(([a, b, c]) => beam(m, X + a, .1, Z + b, c)); let flash = [-9, -9, -9, -9];
      const shake = t => { for (const k in skin) { const u = (t - at[k]) / .3, g = skin[k].g; g.visible = u < 1; if (u < 1) { const w = sin(u * 30) * (1 - u); if (k === 'C' || k === 'H') g.rotation.z = w * .25; else if (k === 'K') g.position.z = Z + .62 + w * .1; else g.position.y = DRUM[k][1] + .03 + Math.abs(w) * .09; } } rays.forEach((r, i) => { r.g.visible = t - flash[i] < .3; }); }; C.W.ticks.add(shake); m.clean(() => C.W.ticks.delete(shake)); rays.forEach(r => { r.g.visible = false; });
      const bar = [...D, ...D.slice(0, 8), ...FILL], ev = bar.map((s, i) => ({ t: i * n8, s })); let hand = 0, lamp = 0;
      const bang = s => { for (const k of s) { thud[k](s.length); at[k] = C.now; if (k === 'K') { flash[lamp % 4] = flash[(lamp + 1) % 4] = C.now; lamp += 1; K.p.hop(K.p.x, K.p.z, n8 * 1.5, .4); } else { K.h.hit(k === 'F' || k === 'U' ? 'L' : k === 'H' ? 'R' : hand++ % 2 ? 'L' : 'R'); K.h.ry = { F: .45, U: .15, T: -.12, S: -.4, H: -.5, C: .35 }[k]; } } if (s && s !== 'H') fly(m, X + (Math.random() < .5 ? -1 : 1) * (1 + Math.random() * 1.2), 2.9, Z - 1.2, COL[lamp % 7]); };
      await seq(m, ev, bar.length * n8, e => bang(e.s)); bang('KC'); K.h.hit('L'); K.h.hit('R'); flash = flash.map(() => C.now + .5); K.p.L = () => [0, 2.6]; K.p.R = () => [0, -2.6]; K.p.hop(K.p.x, K.p.z, .6, 1.1); await rest(m, 800); K.p.L = K.p.R = null;
      await m.say(L(DV[1], DE[1])); K.h.L = K.h.R = null; K.h.sit = false; K.drop(); K.h.ry = 0; K.h.hop(y.x, y.z + .2, .85, 2.2); await rest(m, 870); K.land(y.x, y.z + .2, K.p.x, K.p.z); await rest(m, 150);
    },
  });

  // ----- 3. Đàn gỗ cầu vồng: quả bóng nảy theo gam
  const RUNS = [[0, 2, 1, 3, 2, 4, 3, 5, 4, 6, 5, 7], [0, 2, 4, 7, 4, 2, 0, 2, 4, 7, 4, 7], [7, 5, 6, 4, 5, 3, 4, 2, 3, 1, 2, 0]], GV = ['Con gõ đi, quả bóng sẽ nhảy theo!', 'Thanh dài kêu trầm, thanh ngắn kêu cao.'], GE = ['Hit the rainbow bars!', 'Long is low. Short is high!'];
  spots.push({
    id: 'dango', at: [XY.x, -1.2], icon: '🌈', name: 'Đàn gỗ cầu vồng', h: 1.5, lines: () => [...GV, ...GE.map(EN)],
    async run(m, y) {
      const X = C.in.x, Z = C.in.z + XY.z, hx = X + XY.x - 3.35, px = X + XY.x + 3.35, R = pick('go', RUNS), st = .29; m.freeze(true); m.shot({ x: X + XY.x, z: Z - .1, y: 1.3, yaw: .34, dist: 8.8, pitch: .46 }); C.pal.spot = { x: px, z: Z };
      const t = talk(m, L(GV[0], GE[0])); await m.walk(y.x, y.z); await t; const K = kids(m); K.h.put(C.player.x, C.player.z, -1.2); K.h.hop(hx, Z, .65, 1.1); await rest(m, 660); K.h.ry = PI / 2; K.p.put(px, Z, -PI / 2); for (const k of [K.h, K.p]) { K.hold(k, 'R', mallet(k === K.h ? RED : TEAL)); k.R = strike(-2.1, -1, 0); }
      const lit = COL.map((c, i) => { const l = 2.6 - i * .19, r = m.prop(p => { p.box(0, 0, 0, .63, .14, l + .12, '#fffbe0', { flat: 1 }); p.box(0, .03, 0, .5, .13, l * .9, c, { flat: 1 }); }, X + XY.at(i), .74, Z, { shadow: false }); r.g.visible = false; r.t = -9; return r; });
      const mk = c => { const b = m.prop(p => { p.ball(0, 0, 0, .27, c, { seg: 12 }); eyes(p, .05, .24, .1); }, X + XY.at(0), 6, Z + .1, { sr: .3 }); b.ev = []; return b; }, B = [mk('#ffffff')], hy = XY.top + .27;
      const glow = t => lit.forEach(r => { const u = (t - r.t) / .3; r.g.visible = u < 1; if (u < 1) r.g.position.y = .88 - .08 * sin(u * PI) * (1 - u); }); C.W.ticks.add(glow); m.clean(() => C.W.ticks.delete(glow));
      const strikeBar = (i, n = 1, d = .5) => { ring(HZ[i], d, 'sine', .27, 0, n); lit[i].t = C.now; fly(m, X + XY.at(i), 1.3, Z - .3, COL[i]); };
      // bóng đi từ thanh này sang thanh kia, chạm thanh đúng lúc nốt vang
      const bounce = async (b, idx, s, from) => { const xs = idx.map(i => X + XY.at(i)); await seq(m, idx.map((i, k) => ({ t: (k + 1) * s, i })), idx.length * s + .02, e => strikeBar(e.i), t => { const k = Math.min(idx.length - 1, Math.floor(t / s)), u = Math.min(1, t / s - k), a = k ? xs[k - 1] : from[0], y0 = k ? hy : from[1]; b.g.position.set(a + (xs[k] - a) * u, .14 + y0 + (hy - y0) * u + sin(u * PI) * (.55 + Math.abs(xs[k] - a) * .25), Z + .1); b.g.rotation.z = sin(t / s * PI) * .3; }); };
      K.h.hit('R'); G.sfx('pop'); await bounce(B[0], [0, 1, 2, 3, 4, 5, 6, 7], st, [hx + .5, 1.9]); K.p.hit('R'); await bounce(B[0], [7, 6, 5, 4, 3, 2, 1, 0], st, [X + XY.at(7), hy]);
      const say = talk(m, L(GV[1], GE[1])); await say; K.h.hit('R');
      const tail = [mk(SUN), mk('#ff9ecb')]; const trail = []; const follow = t => { trail.push([B[0].g.position.x, B[0].g.position.y, t]); while (trail.length > 90) trail.shift(); tail.forEach((b, i) => { const f = trail.find(a => a[2] >= t - .14 * (i + 1)); if (f) b.g.position.set(f[0], f[1] + .1, Z + .1 - .5 * (i + 1)); }); }; C.W.ticks.add(follow); m.clean(() => C.W.ticks.delete(follow));
      await bounce(B[0], R, .25, [X + XY.at(0), hy]); K.p.hit('R'); K.h.hit('R'); await rest(m, 260); [0, 2, 4, 7].forEach(i => strikeBar(i, 4, 1.3)); K.h.hop(hx, Z, .5, .7); K.p.hop(px, Z, .5, .7);
      C.W.ticks.delete(follow); const all = [B[0], ...tail]; await m.tween(900, u => all.forEach((b, i) => { b.g.position.y = .14 + hy + sin(u * PI) * 2 + u * (1 + i); b.g.scale.setScalar(1.001 - u); }));
      K.h.ry = 1.6; K.h.hop(y.x, y.z, .65, 1.1); await rest(m, 670); K.land(y.x, y.z, px, Z); await cheer(m, 900);
    },
  });

  // ----- 4. Đàn bầu lượn tiếng, đàn t'rưng đáp lại (gam năm nốt Đô Rê Pha Son La, giai điệu tự viết)
  const BAUS = [
    [[DO, .8, RE], [PHA, .55], [SON, .9, LA], [SON, .55], [PHA, .8, SON], [RE, .55], [RE, 1.1, DO]],
    [[SON, .9, LA], [DO2, .6], [LA, .85, SON], [PHA, .55], [SON, .8, PHA], [RE, .55], [DO, 1.1]],
    [[DO, .55], [RE, .8, PHA], [SON, .55], [LA, .9, DO2], [LA, .55], [SON, .9, PHA], [PHA, 1.1, SON]]];
  const TRUS = [[5, 4, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0], [0, 1, 2, 3, 4, 5, 4, 5, 6, 7, 6, 5], [0, 3, 1, 4, 2, 5, 3, 6, 4, 5, 3, 0]];
  const bendOf = f => { const h = [DO, SON, DO2].sort((a, b) => Math.abs(Math.log2(f / a)) - Math.abs(Math.log2(f / b)))[0]; return 12 * Math.log2(f / h); };   // bồi âm gần nhất, uốn cần để lên hay xuống
  const VV = ['Đàn bầu chỉ có một dây thôi.', 'Con uốn cần đàn, tiếng đàn lượn lên lượn xuống.', 'Đàn tơ rưng làm bằng ống tre đấy.'], VE = ['It has only one string!', 'Listen! The sound slides!', 'This one is made of bamboo!'];
  spots.push({
    id: 'bau', at: [BAU.x - .6, 1.35], icon: '🎋', name: 'Đàn bầu và đàn tơ rưng', h: 1.4, lines: () => [...VV, ...VE.map(EN)],
    async run(m, y) {
      const X = C.in.x, Z = C.in.z, bx = X + BAU.x, bz = Z + BAU.z, tune = pick('bau', BAUS), ans = pick('trung', TRUS); m.freeze(true); m.shot({ x: bx + 1.1, z: bz - 1.5, y: 1.6, yaw: .2, dist: 7.4, pitch: .42 }); m.clean(() => { S.bend = 0; });
      const loc = (a, b) => ({ x: X + TRU.x + (a * cos(TRU.ry) + b * sin(TRU.ry)) * TRU.s, z: Z + TRU.z + (-a * sin(TRU.ry) + b * cos(TRU.ry)) * TRU.s }), ps = loc(-1.75, .5); C.pal.spot = { x: bx - 2.3, z: bz - 1.6 };
      const t = talk(m, L(VV[0], VE[0])); await m.walk(bx + .35, bz - 1); await t; const K = kids(m); K.h.put(bx + .75, bz - .78, 0);
      K.h.R = (tt, u) => [-1.05 - (1 - u) * .35, -.45 + (1 - u) * .4]; K.h.L = () => [-1.55, .35 + Math.max(-.3, S.bend * .09)]; K.hold(K.h, 'R', p => tub(p, 0, -.42, 0, .03, .45, BAMBOO, { seg: 5 }));
      const str = m.prop(p => rod(p, -1.45, 0, 1.42, .36, 0, .04, '#ffef9a', { flat: 1 }), bx, 1, bz, { shadow: false }); str.g.visible = false; const say = talk(m, L(VV[1], VE[1])); await say;
      const ev = line(1, tune.map((a, i) => [i, a[1]])), len = sum(tune); let cur = null;
      await seq(m, ev, len + .25, e => { const [f, d, to] = tune[e.i]; ring(f, d * 1.35, 'triangle', .27, to || 0); K.h.hit('R'); cur = { f, to: to || f, t0: e.t, d: d * 1.35 }; fly(m, bx - .6, 1.4, bz, COL[HZ.reduce((b, h, i) => (Math.abs(h - (to || f)) < Math.abs(HZ[b] - (to || f)) ? i : b), 0)]); },
        t => { if (!cur) return; const u = Math.min(1, (t - cur.t0) / cur.d); S.bend = bendOf(cur.f * Math.pow(cur.to / cur.f, u)); str.g.visible = true; str.g.position.y = 1.14 + sin(t * 70) * .045 * (1 - u); });
      S.bend = 0; str.g.visible = false; K.h.L = K.h.R = null;
      // em (hoặc anh) đáp lại bằng đàn t'rưng
      const g = { x: X + TRU.x, z: Z + TRU.z }, lit = TRUNG.map((f, i) => { const r = m.prop(p => p.at(0, 0, 0, 0, q => q.cyl(-tubeL(i) / 2, tubeY(i), tubeZ(i), .125, tubeL(i) * .88, '#fff2a0', { rz: -PI / 2, seg: 8, flat: 1 }), TRU.s), g.x, 0, g.z, { ry: TRU.ry, shadow: false }); r.g.visible = false; r.t = -9; return r; });
      const glow = t => lit.forEach(r => { r.g.visible = t - r.t < .17; }); C.W.ticks.add(glow); m.clean(() => C.W.ticks.delete(glow)); m.shot({ x: g.x - .9, z: g.z, y: 1.6, yaw: .26, dist: 7.6, pitch: .4 }); K.p.put(C.pal.x, C.pal.z, 1.2); K.p.hop(ps.x, ps.z, .8, 1.2); await rest(m, 820); K.p.ry = TRU.ry + 1.9; for (const e of ['L', 'R']) { K.hold(K.p, e, mallet(CORAL, .6)); K.p[e] = strike(-1.9, -1.15, e === 'L' ? -.1 : .1); }
      const s2 = talk(m, L(VV[2], VE[2])); await s2; const kn = (i, n = 1, d = .24) => { ring(TRUNG[i], d, 'sine', .28, 0, n); lit[i].t = C.now; const q = loc(tubeL(i) * .2, tubeZ(i)); fly(m, q.x, tubeY(i) + .2, q.z, [COL[0], COL[1], COL[3], COL[4], COL[5], COL[0], COL[1], COL[3]][i]); };
      await seq(m, ans.map((i, k) => ({ t: k * .2, i })), ans.length * .2 + .2, (e, k) => { kn(e.i); K.p.hit(k % 2 ? 'L' : 'R'); }); kn(0, 2, .5); kn(5, 2, .5); K.p.hit('L'); K.p.hit('R'); K.h.hop(K.h.x, K.h.z, .45, .5); await rest(m, 600);
      K.land(bx - .6, bz - 1.65, ps.x, ps.z); await cheer(m, 1000);
    },
  });

  // ----- 5. Máy hát đĩa: cả phòng nhảy (giai điệu tự viết trên vòng Đô, La thứ, Pha, Son)
  const TUNES = [[4, 2, 4, 7, 5, 2, 5, 7, 5, 3, 5, 7, 6, 4, 1, 4], [7, 4, 2, 4, 5, 7, 5, 2, 3, 5, 7, 5, 4, 6, 4, 1], [2, 4, 7, 4, 2, 5, 7, 5, 3, 5, 3, 7, 1, 4, 6, 4]], BASS = [DO / 2, LA / 4, PHA / 4, SON / 4], HV = ['Con vặn máy đi, đĩa hát sẽ quay đấy!', 'Cả phòng cùng nhảy nào!'], HE = ['Turn the handle! Round and round!', 'Everybody dance!'];
  const DANCE = [
    p => { fig(p, 'gui', 0, .3, -.12, .42, .24, '#c2542e'); fig(p, 'gui', 0, .36, .1, .37, .05, '#ffc06a', { flat: 1 }); p.box(0, 1.35, 0, .17, .75, .1, DARK); lump(p, 0, 2.05, 0, .3, .34, .12, '#c2542e', { b: .04 }); eyes(p, .95, .2); for (const s of [-1, 1]) p.box(s * .2, 0, 0, .12, .36, .14, INK); },
    p => { tub(p, 0, .3, 0, .5, .75, RED, { seg: 12 }); for (const y of [.28, .95]) tub(p, 0, y, 0, .54, .13, SUN, { seg: 12 }); lying(p, 0, 1.09, 0, .5, CREAM, 12); eyes(p, .7, .5); for (const s of [-1, 1]) p.box(s * .2, 0, 0, .12, .32, .14, INK); },
    p => { for (const s of [-1, 1]) { p.box(s * .3, .2, 0, .1, .7, .1, CREAM, { rz: -s * .2 }); p.ball(s * .45, 1.15, 0, .36, s < 0 ? CORAL : TEAL, { seg: 9, sy: 1.2 }); p.at(s * .45, 0, 0, 0, q => eyes(q, 1.2, .33, .11)); } },
    p => { p.ball(0, .75, 0, .5, VIO, { seg: 10 }); p.box(.42, .8, 0, .15, 1.6, .16, VIO); p.box(.68, 2, 0, .6, .32, .16, VIO, { rz: -.5 }); eyes(p, .85, .46); for (const s of [-1, 1]) p.box(s * .2, 0, 0, .12, .36, .14, INK); }];
  spots.push({
    id: 'dia', at: [DISK.x + 2.3, DISK.z + .1], icon: '🎶', name: 'Máy hát đĩa', h: 3, lines: () => [...HV, ...HE.map(EN)],
    async run(m, y) {
      const X = C.in.x, Z = C.in.z, dx = X + DISK.x, dz = Z + DISK.z, tn = pick('dia', TUNES), st = .27; m.freeze(true); m.shot({ x: dx + 1.4, z: dz - .2, y: 1.4, yaw: .25, dist: 7.5, pitch: .36 }); C.pal.spot = { x: dx + 3.6, z: dz + .9 }; m.clean(() => { S.spin = S.disco ? 3 : 1; });
      const t = talk(m, L(HV[0], HE[0])); await m.walk(dx + 1.95, dz + .15); const K = kids(m); K.h.put(dx + 1.75, dz + .15, -PI / 2);
      // tay quay ở hông máy
      let a = 0; const crank = m.prop(p => { p.box(0, 0, 0, .06, .34, .06, STEEL); p.box(.12, .3, 0, .26, .1, .1, RED); }, dx + 1.2, .46, dz + .2, { shadow: false }); K.h.R = () => [-1.35 + sin(a) * .35, cos(a) * .25]; S.spin = 0;
      await m.tween(1900, u => { a = u * PI * 8; crank.g.rotation.x = a; S.spin = u * 3; K.h.rx = sin(a) * .05; }); K.h.rx = 0; K.h.R = null; await t; crank.remove();
      S.disco = true; S.spin = 3; G.sfx('pop'); m.shot({ x: X - .6, z: Z + .3, y: 1.2, yaw: 0, dist: 21, pitch: .5 }); const s2 = talk(m, L(HV[1], HE[1])), H = [X - 3.1, Z + 5.4], Q = [X + 3.1, Z + 5.4];
      K.p.put(C.pal.x, C.pal.z, 0); K.h.hop(...H, .9, 1.3); K.p.hop(...Q, .9, 1.6); await rest(m, 950); await s2;
      const who = DANCE.map((d, i) => m.prop(d, X + [-2.2, -.75, .7, 2.2][i], .02, Z + KEY.z - .2, { sr: .6 })), folk = C.in.folk; m.clean(() => folk.forEach(f => { f.anim = null; f.v.g.rotation.z = 0; })); who.forEach(w => w.g.scale.setScalar(.01));
      const lit = COL.map((c, i) => { const r = m.prop(p => p.box(0, 0, 0, .98, .05, 1.05, c, { flat: 1 }), X + KEY.x(i), .15, Z + KEY.z + .95, { shadow: false }); r.g.visible = false; r.t = -9; return r; });
      const ev = []; for (let k = 0; k < 32; k++) { const b = Math.floor(k / 4) % 4; ev.push({ t: k * st, i: tn[k % 16], k, b }); }
      const beat = st * 2; await seq(m, ev, 32 * st, e => {
        const lo = e.k % 2 === 0; ring(HZ[e.i], .3, 'triangle', .2, 0, lo ? 2 : 1); if (lo) { ring(BASS[e.b] * (e.k % 4 ? 1.5 : 1), .42, 'sine', .27, 0, 2); if (e.k % 4) hush(.06, 6500, .05); } lit[e.i].t = C.now; if (e.k % 2 === 0) fly(m, dx + .3, 2.8, dz, COL[e.i]);
        if (lo) folk.forEach((f, i) => { f.anim = (e.k / 4 + i) % 2 < 1 ? 'cheer' : 'wave'; });
      }, t => { const u = t / beat, h = Math.abs(sin(u * PI)), grow = Math.min(1, t / .5); who.forEach((w, i) => { const o = i % 2 ? 1 : -1; w.g.scale.set(grow, grow * (.86 + h * .24), grow); w.g.position.y = .28 + h * .55; w.g.rotation.z = sin(u * PI) * .22 * o; w.g.rotation.y = Math.floor(u / 4) % 2 ? u * PI / 2 * o : 0; });
        folk.forEach((f, i) => { f.v.g.rotation.z = sin(u * PI + i) * .1; }); lit.forEach(r => { r.g.visible = C.now - r.t < .24; });
        [K.h, K.p].forEach((k, i) => { const o = i ? -1 : 1; k.x = (i ? Q[0] : H[0]) + sin(u * PI / 2) * .7 * o; k.y = h * .5; k.ry = u % 8 < 4 ? sin(u * PI) * .5 : u * PI * o; k.L = () => [0, 1.4 + sin(u * PI) * 1.1]; k.R = () => [0, -1.4 + sin(u * PI) * 1.1]; }); });
      [0, 2, 4, 7].forEach(i => { ring(HZ[i], 1.3, 'triangle', .26, 0, 4); fly(m, X + KEY.x(i), 1, Z + KEY.z + .5, COL[i], true); }); K.h.y = K.p.y = 0; K.h.ry = K.p.ry = 0; K.h.L = K.p.L = () => [0, 2.7]; K.h.R = K.p.R = () => [0, -2.7];
      await m.tween(800, u => who.forEach(w => w.g.scale.setScalar(1.001 - u))); K.land(H[0], H[1], Q[0], Q[1]); await rest(m, 300);
    },
  });

  // ----- 6. Nhạc trưởng: Frère Jacques (dân gian) hát đuổi, từng bạn vào một rồi hoà cùng
  const FJ = [[0], [1], [2], [0], [0], [1], [2], [0], [2], [3], [4, 2], [2], [3], [4, 2], [4, .5], [5, .5], [4, .5], [3, .5], [2], [0], [4, .5], [5, .5], [4, .5], [3, .5], [2], [0], [0], [-3], [0, 2], [0], [-3], [0, 2]];
  const TIM = [['sawtooth', .09, 1], ['square', .075, 1], ['triangle', .27, .5]], CV = ['Nhạc trưởng ơi, con chỉ bạn nào, bạn ấy chơi!', 'Nghe kìa, ba bạn chơi cùng nhau!', 'Con cúi chào khán giả nào!'], CE = ['You are the conductor!', 'Now they play together!', 'Take a bow!'];
  spots.push({
    id: 'chihuy', at: [POD.x, POD.z + 1.5], icon: '🎼', name: 'Chỉ huy dàn nhạc', h: 1.3, lines: () => [...CV, ...CE.map(EN)],
    async run(m, y) {
      const X = C.in.x, Z = C.in.z, bt = .37, folk = C.in.folk, base = folk.map(f => f.v.g.scale.x), ord = G.shuffle([0, 1, 2]); m.freeze(true); m.shot({ x: X, z: Z - 4.9, y: 2, yaw: 0, dist: 10, pitch: .52 }); C.pal.spot = { x: X + 3.4, z: Z - 2.6 };
      m.clean(() => folk.forEach((f, i) => { f.anim = null; f.v.g.scale.setScalar(base[i]); f.v.g.rotation.z = 0; }));
      const t = talk(m, L(CV[0], CE[0])); await m.walk(X, y.z - .3); const K = kids(m); K.h.put(C.player.x, C.player.z, PI); K.h.hop(X, Z + POD.z, .4, .6, .33); await rest(m, 420); K.hold(K.h, 'R', p => { tub(p, 0, -1.05, 0, .05, 1.1, '#ffffff', { seg: 6 }); bead(p, 0, 0, 0, .11, CORAL); }); K.p.put(C.pal.x, C.pal.z, PI + .5); await t;
      const hit = [-9, -9, -9], turn = i => PI - [-1, 0, 1][i] * .72, one = line(bt, FJ), ev = [], ray = folk.map((f, i) => { const r = beam(m, f.v.g.position.x, .1, f.v.g.position.z, [COL[3], COL[2], COL[4]][i], 1.25, 7.6); r.g.visible = false; return r; });
      ord.forEach((w, n) => one.forEach(e => { const t = e.t + n * 8 * bt; if (t < 32 * bt - .01) ev.push({ ...e, t, w, n }); })); ev.sort((a, b) => a.t - b.t); let voices = 0, said = null, aim = PI;
      await seq(m, ev, 32 * bt, e => {
        if (!e.k) { voices = e.n + 1; ray[e.w].g.visible = true; aim = turn(e.w); K.h.hit('L'); if (voices === 3) { S.stage = true; said = talk(m, L(CV[1], CE[1])); } }
        const [k, v, oct] = TIM[e.w], f = (e.i < 0 ? SON / 2 : HZ[e.i]) * oct; ring(f, Math.max(.24, e.d * 1.05), k, v, 0, voices); hit[e.w] = C.now;
        const g = folk[e.w].v.g.position; if (e.d >= bt) fly(m, g.x + (Math.random() - .5), 2.9, g.z + .5, COL[e.i < 0 ? 4 : e.i]);
      }, t => {
        const b = t / bt; K.h.ry += (aim - K.h.ry) * .14; if (voices === 3 && b > 18) aim = PI + sin(b * PI / 4) * .5; K.h.R = () => [-2.35 + sin(b * PI) * .5, .1 + cos(b * PI / 2) * .45]; K.h.L = () => [-1.7 + sin(b * PI) * .25, -.1]; K.p.y = Math.abs(sin(b * PI / 2)) * .16; K.p.ry = PI + .5 + sin(b * PI / 2) * .35; K.p.L = () => [0, .9 + sin(b * PI / 2) * .8]; K.p.R = () => [0, -.9 + sin(b * PI / 2) * .8];
        folk.forEach((f, i) => { const u = Math.min(1, (C.now - hit[i]) / .3), s = sin(u * PI) * (1 - u) * .2; f.v.g.scale.set(base[i] * (1 - s * .5), base[i] * (1 + s), base[i] * (1 - s * .5)); f.v.g.rotation.z = C.now - hit[i] < .8 ? sin(b * PI / 2 + i) * .07 : 0; });
      });
      K.h.R = K.h.L = () => [-2.7, 0]; aim = PI; K.p.y = 0; K.p.L = () => [0, 2.7]; K.p.R = () => [0, -2.7]; K.p.hop(K.p.x, K.p.z, .5, .8); [[1, 0, 0], [0, 2, 1], [2, 0, 2]].forEach(([w, i]) => { const [k, v, oct] = TIM[w]; ring(HZ[i] * oct, 1.5, k, v, 0, 3); }); ring(SON, 1.5, 'triangle', .2, 0, 3); folk.forEach((f, i) => { f.anim = 'cheer'; f.v.g.scale.setScalar(base[i]); f.v.g.rotation.z = 0; }); if (said) await said; await rest(m, 700);
      // quay ra chào
      ray.forEach(r => { r.g.visible = false; }); K.drop(); K.h.L = K.h.R = null; K.p.L = K.p.R = null; await m.tween(450, u => { K.h.ry = PI * (1 - u); K.p.ry = (PI + .5) * (1 - u); }); const s3 = talk(m, L(CV[2], CE[2])); await m.tween(1300, u => { K.h.rx = K.p.rx = sin(u * PI) * .62; }); K.h.rx = K.p.rx = 0; await s3;
      K.h.hop(y.x, y.z, .45, .6); await rest(m, 470); K.land(y.x, y.z, K.p.x, K.p.z); await rest(m, 150);
    },
  });

  C.room({ id: 'r_music', block: 'music', door: [5.9, -1.4], icon: '🎹', name: 'Phòng Nhạc', size: [26, 18], high: 8.4, wall: '#ffe2bd', floor: '#eebf87', plank: '#dda769', bg: '#ffd3a6', build, people: FOLK, spots });
})();

