// ===== Trong nhà: phòng điều khiển tên lửa ở Trạm Vũ Trụ =====
// Sáu gian: bàn phóng và cửa kính lớn, buồng không trọng lực, tủ đồ phi hành gia (đi bước Mặt Trăng), hệ hành tinh treo, bãi xe thám hiểm, vườn cây trong khoang kính
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), R = () => C.rooms.r_space;
  const INK = '#2b3a78', DEEP = '#18204f', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffc93d', TEAL = '#3fc1c0', GREY = '#8d9bb8', LILAC = '#b9a7ee', LEAF = '#5cc46a', PINK = '#ff8fb8', SKY = '#8fe0ff';
  const rnd = n => Math.floor(Math.random() * n), lastOf = {};
  const pick = (k, n) => { let i = rnd(n); if (n > 1 && i === lastOf[k]) i = (i + 1 + rnd(n - 1)) % n; return (lastOf[k] = i); };      // không lặp lần liền trước
  const mix = a => { const b = a.slice(); for (let i = b.length; i-- > 1;) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  let S = null; const mats = {};                                                                        // S: mọi thứ giữ lại trong phòng
  const glass = (g, k = .2) => { g.traverse(o => { if (o.isMesh) { o.material = mats[k] || (mats[k] = new window.THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: k, depthWrite: false })); o.renderOrder = 3; } }); return g; };
  const make = (draw, x = 0, y = 0, z = 0, to = S.g) => { const p = new C.Paint(); draw(p); const g = p.mesh(); g.position.set(x, y, z); to.add(g); return g; };
  const drop = g => { if (!g) return; if (g.parent) g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); };
  const tor = (p, x, y, z, r, k, c, n = 16, o = {}) => p.raw(new p.T.TorusGeometry(r, k, 4, n, o.arc || 2 * PI), x, y, z, 1, 1, o.sz || 1, c, o);
  const star = (p, x, y, z, r, c) => { const s = new p.T.Shape(Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * .46 : r; return new p.T.Vector2(Math.cos(a) * k, Math.sin(a) * k); })); p.raw(new p.T.ShapeGeometry(s), x, y, z, 1, 1, 1, c, { flat: 1 }); };

  const kept = {}, geo = (k, f) => kept[k] || (kept[k] = f(window.THREE));                                // hình rẻ: hạt 8 mặt, viên 32 mặt, đĩa phẳng, vòng phẳng, ô vuông
  const bead = (p, x, y, z, r, c) => p.raw(geo('o0', T => new T.OctahedronGeometry(1, 0)), x, y, z, r, r, r, c, { flat: 1 });
  const gem = (p, x, y, z, r, c, o = {}) => p.raw(geo('o1', T => { const g = new T.OctahedronGeometry(1, 1); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dish = (p, x, z, r, c, y, n = 20) => p.raw(geo('c' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 });
  const face = (p, x, y, z, r, c, n = 16, o = {}) => p.raw(geo('f' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const hoop = (p, x, y, z, r, w, c, n = 26) => p.raw(new p.T.RingGeometry(r - w, r + w, n).rotateX(-PI / 2), x, y, z, 1, 1, 1, c, { flat: 1 });
  const tile = (p, x, y, z, w, h, c, o = {}) => p.raw(geo('sq', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  // ---------- hình vẽ dùng lại
  const ROCKET = [[CREAM, RED, GOLD], ['#7fd0ff', '#ffffff', INK], ['#ffd35c', '#4a6fd8', '#ffffff'], ['#a6e88a', '#ff9f43', '#ffffff'], ['#d3bcff', '#ff7aa2', '#ffffff']];
  const rocket = (p, i) => {
    const [a, b, c] = ROCKET[i], fat = i % 2 ? .52 : .42, h = i % 2 ? 1.25 : 1.6;
    p.cyl(0, 0, 0, .3, .22, '#6f7c9c', { r2: .2, seg: 10 }); p.cyl(0, .2, 0, fat * .8, .3, a, { r2: fat, seg: 14 }); p.cyl(0, .5, 0, fat, h - .3, a, { seg: 14 }); p.cyl(0, .55, 0, fat + .02, .16, c, { seg: 14 }); p.cyl(0, h + .1, 0, fat + .02, .14, c, { seg: 14 });
    p.cyl(0, h + .2, 0, fat, .45, b, { r2: fat * .55, seg: 14 }); p.ball(0, h + .65, 0, fat * .55, b, { seg: 9 }); p.ball(0, h + .65 + fat * .6, 0, .07, GOLD, { seg: 5 });
    p.cyl(0, h * .68, fat - .06, .2, .1, INK, { rx: PI / 2, seg: 12 }); p.cyl(0, h * .68, fat - .02, .14, .1, SKY, { rx: PI / 2, seg: 12, flat: 1 });
    for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * PI / 2 + PI / 4, q => { q.box(0, 0, fat + .1, .08, .55, .34, b); q.box(0, .3, fat, .08, .45, .2, b); });
    if (i === 2 || i === 0) for (const s of [-1, 1]) { p.cyl(s * (fat + .2), .12, 0, .16, .85, b, { seg: 9 }); p.cone(s * (fat + .2), .97, 0, .16, .3, c, { seg: 9 }); }
  };
  const SAT = [
    p => { p.box(0, -.1, 0, .22, .22, .2, GOLD); for (const s of [-1, 1]) { p.box(s * .33, -.08, 0, .36, .18, .04, '#5b8cff', { flat: 1 }); p.box(s * .33, -.08, .03, .03, .18, .02, '#ffffff'); } p.cone(0, .12, 0, .1, -.12, '#ffffff', { seg: 8 }); },
    p => { p.cyl(-.3, 0, 0, .1, .6, '#ffffff', { rz: -PI / 2, seg: 8 }); p.box(0, -.3, 0, .05, .6, .04, GREY); for (const s of [-1, 1]) for (const x of [-.14, .14]) p.box(x, s * .3 - .13, 0, .18, .26, .03, '#5b8cff', { flat: 1 }); },
    p => { p.ball(0, 0, 0, .14, '#ff9f6b', { seg: 8, flat: 1 }); for (let i = 0; i < 4; i++) p.box(-.12 - i * .04, -.02, 0, .34, .03, .03, '#ffffff', { rz: i * .28 - .4, flat: 1 }); },
  ];
  // hành tinh vẽ quanh gốc, cỡ thật tương đối (to nhỏ đúng thứ tự)
  const PL = [
    { v: 'Sao Thuỷ bé nhất, chạy quanh Mặt Trời nhanh nhất.', e: 'Mercury is the fastest planet!', r: .15, d: .72, w: 1.5 },
    { v: 'Sao Kim là hành tinh nóng nhất đó con.', e: 'Venus is the hottest planet!', r: .22, d: 1.05, w: 1.15 },
    { v: 'Đây là Trái Đất, ngôi nhà của chúng mình.', e: 'Earth is our home!', r: .24, d: 1.42, w: .95 },
    { v: 'Sao Hoả màu đỏ vì đất ở đó có gỉ sắt.', e: 'Mars is the red planet!', r: .19, d: 1.77, w: .8 },
    { v: 'Sao Mộc to nhất trong các hành tinh.', e: 'Jupiter is the biggest planet!', r: .42, d: 2.02, w: .5 },
    { v: 'Vành Sao Thổ là băng và đá bay vòng quanh.', e: 'Saturn has big, icy rings!', r: .34, d: 2.4, w: .38 },
    { v: 'Sao Thiên Vương nằm nghiêng mà quay.', e: 'Uranus spins on its side!', r: .28, d: 2.68, w: .28 },
    { v: 'Sao Hải Vương ở xa nhất, gió thổi rất mạnh.', e: 'Neptune is far and windy!', r: .28, d: 2.92, w: .22 },
  ];
  const planet = (p, i, r, n = 12) => {
    const col = ['#b9afa6', '#f2c879', '#3f8fe8', '#e0683f', '#eab98a', '#f0d490', '#9be8ea', '#4a6be0'][i], put = (a, b, s, c, k = .9) => (n < 10 ? gem : p.ball.bind(p))(...(n < 10 ? [p] : []), Math.sin(a) * Math.cos(b) * r * k, Math.sin(b) * r * k, Math.cos(a) * Math.cos(b) * r * k, r * s, c, { seg: Math.max(6, n - 4) });
    const band = (y, k, c) => { const q = Math.sqrt(Math.max(.01, 1 - y * y)); p.cyl(0, (y - k / 2) * r, 0, q * r * 1.015, k * r, c, { seg: n + 4, flat: 1 }); };
    p.ball(0, 0, 0, r, col, { seg: n });
    if (i === 0) for (const [a, b, s] of [[0, .3, .22], [1.6, -.2, .26], [3, .4, .2], [4.4, -.4, .24], [5.3, .3, .16]]) put(a, b, s, '#948a84', .84);
    if (i === 1) { band(.35, .14, '#fbe3a8'); band(-.1, .16, '#dfa757'); band(-.5, .12, '#fbe3a8'); }
    if (i === 2) { for (const [a, b, s] of [[.2, .45, .42], [.7, -.1, .3], [2.3, .3, .5], [2.8, -.35, .34], [4.3, .2, .44], [4.8, -.4, .3]]) put(a, b, s, '#62c462', .68); put(0, PI / 2, .4, '#ffffff', .7); put(0, -PI / 2, .4, '#ffffff', .7); }
    if (i === 3) { put(0, PI / 2, .36, '#fff3ea', .75); for (const [a, b, s] of [[.4, -.1, .3], [2.2, .2, .34], [4, -.3, .32]]) put(a, b, s, '#b84d2d', .78); }
    if (i === 4) { band(.55, .14, '#c98352'); band(.22, .17, '#fff0dc'); band(-.08, .14, '#c98352'); band(-.4, .15, '#fff0dc'); band(-.66, .1, '#c98352'); put(.5, -.28, .24, '#d9553c', .84); }
    if (i === 5) { band(.3, .14, '#d8ae62'); band(-.2, .12, '#fbeac0'); for (const [k, w, c] of [[1.55, .2, '#f7e6bf'], [1.95, .13, '#cda56a']]) p.raw(new p.T.TorusGeometry(k * r, w * r, 4, n * 2), 0, 0, 0, 1, 1, .12, c, { rx: PI / 2, flat: 1 }); }
    if (i === 6) { p.raw(new p.T.TorusGeometry(1.5 * r, .05 * r, 4, n * 2), 0, 0, 0, 1, 1, 1, '#e4fbff', { rx: PI / 2, flat: 1 }); put(.6, .5, .24, '#c9f6f7', .82); }
    if (i === 7) { band(.3, .08, '#7f9bff'); band(-.35, .1, '#3550b8'); put(.5, .12, .24, '#2f45a6', .84); put(.9, .34, .12, '#ffffff', .92); put(.7, .38, .1, '#ffffff', .92); }
  };
  const tilt = (g, i) => { g.rotation.set(i === 5 ? .4 : i === 6 ? .35 : 0, 0, [0, 0, -.35, -.35, 0, .16, 1.45, -.4][i]); return g; };
  const HELM = [['#ffffff', '#ff8a3d'], ['#8fd8ff', '#2f63d6'], ['#ffb3d1', '#e2457f'], ['#bdf0a0', '#2f9e5a']];
  // mũ vẽ quanh tâm đầu; mặt trước để hở cho thấy mặt bé
  const helmet = (p, i) => {
    const T = p.T, [a, b] = HELM[i], r = .92, k = 1.0;
    p.raw(new T.SphereGeometry(r, 16, 7, 0, 2 * PI, k, PI - k).rotateX(PI / 2), 0, 0, 0, 1, 1, 1, a); p.raw(new T.SphereGeometry(r - .03, 16, 7, 0, 2 * PI, k, PI - k).rotateX(PI / 2), 0, 0, 0, -1, 1, 1, '#43549f', { flat: 1 });
    p.ring(0, 0, r * Math.cos(k), r * Math.sin(k), .08, b, { seg: 16 }); for (const s of [-1, 1]) { p.cyl(s * .86, 0, -.05, .25, .16, b, { rz: -s * PI / 2, seg: 10 }); p.ball(s * 1.03, 0, -.05, .13, GOLD, { seg: 6 }); }
    p.raw(new T.SphereGeometry(r + .05, 12, 4, PI / 2 - .8, 1.6, .25, .42), 0, 0, 0, 1, 1, 1, SKY, { top: '#e2f8ff', flat: 1 }); p.cyl(.3, .82, -.2, .03, .42, GREY, { seg: 5 }); p.ball(.3, 1.28, -.2, .1, b, { seg: 7 });
    star(p, -.3, .72, .56, .13, b);
  };
  const pack = (p, i) => { const [a, b] = HELM[i]; p.soft(0, 0, 0, .72, .78, .32, a, { b: .1 }); for (const s of [-1, 1]) { p.cyl(s * .2, .06, -.2, .13, .56, b, { seg: 8 }); p.ball(s * .2, .62, -.2, .13, b, { seg: 7 }); } p.box(0, .3, -.34, .16, .16, .05, GOLD); };
  const ROCK = [['#9d99b0', '#cfcbe0'], ['#5c5872', '#8b86a3'], ['#e0b45a', '#ffe6a3'], ['#a274e0', '#dcc0ff'], ['#58a9c4', '#b4ecf5']];
  const rock = (p, i, s = 1) => { const [a, b] = ROCK[i]; p.ball(0, .2 * s, 0, .27 * s, a, { seg: 6, sy: .85, top: b }); p.ball(.15 * s, .15 * s, .1 * s, .17 * s, b, { seg: 5 }); p.ball(-.14 * s, .13 * s, .08 * s, .14 * s, a, { seg: 5 }); };
  const PLANT = [
    { v: 'Cây cà chua lớn rồi kìa!', e: 'Look! Red tomatoes!', f(p) { p.cyl(0, 0, 0, .05, 1, '#3f9a4c', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 1.1) * .24, .35 + i * .13, Math.cos(i * 1.1) * .24, .2, i % 2 ? '#4fb45a' : '#6cd06f', { seg: 6, sy: .5 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.4 + .8) * -.32, .4 + i * .14, Math.cos(i * 1.4 + 2.6) * .32, .13, '#ff4f43', { seg: 7 }); } },
    { v: 'Rau xà lách xoè lá to rồi!', e: 'Look! Big green lettuce!', f(p) { for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const a = i * 1.047 + j * .5, d = .3 - j * .1; p.ball(Math.sin(a) * d, .14 + j * .15, Math.cos(a) * d, .24 - j * .03, ['#46a850', '#74d06a', '#b7ee8e'][j], { seg: 6, sy: .75 }); } } },
    { v: 'Củ cải đỏ nhô lên rồi kìa!', e: 'Look! Pink radishes!', f(p) { p.ball(0, .2, 0, .29, '#ff4f86', { seg: 10, top: '#ff86ab' }); for (let i = 0; i < 6; i++) { const a = i * 1.047; p.ball(Math.sin(a) * .2, .72, Math.cos(a) * .2, .17, i % 2 ? '#4fb45a' : '#74d06a', { seg: 6, sy: 2.1, rx: Math.cos(a) * .4, rz: -Math.sin(a) * .4 }); } } },
    { v: 'Hoa cúc nở rồi kìa!', e: 'Look! A pretty flower!', f(p) { p.cyl(0, 0, 0, .05, .85, '#3f9a4c', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .16, .35, 0, .18, LEAF, { seg: 6, sy: .4, rz: s * .4 }); for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) { const a = i * .698 + j * .35; p.ball(-.08 - j * .05, .92 + Math.cos(a) * (.27 - j * .1), Math.sin(a) * (.27 - j * .1), .12, j ? '#ffb347' : '#ff7a3d', { seg: 5 }); } p.ball(-.16, .92, 0, .12, '#ffe27a', { seg: 7 }); } },
    { v: 'Cây ớt ra quả rồi kìa!', e: 'Look! Little peppers!', f(p) { p.cyl(0, 0, 0, .05, .85, '#3f9a4c', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 1.05) * .22, .55 + (i % 3) * .16, Math.cos(i * 1.05) * .22, .18, i % 2 ? '#46a850' : '#74d06a', { seg: 6, sy: .5 }); for (let i = 0; i < 6; i++) p.cone(Math.sin(i * 1.05 + .5) * .3, .6 + (i % 2) * .15, Math.cos(i * 1.05 + .5) * .3, .075, .34, i % 3 ? '#ff5b3a' : '#ffc93d', { rx: PI, seg: 6 }); } },
  ];
  const sprout = p => { p.cyl(0, 0, 0, .035, .22, '#6cc95a', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .09, .25, 0, .09, '#8be070', { seg: 6, sy: .5, rz: s * .4 }); };
  const FOOD = [
    p => { p.cyl(0, -.05, 0, .26, .1, '#d9964f', { seg: 12 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.3) * .15, .05, Math.cos(i * 1.3) * .15, .05, '#6b3d22', { seg: 5 }); },
    p => { p.cone(0, -.3, 0, .24, .5, '#ff5468', { rx: PI, seg: 9 }); p.ball(0, -.28, 0, .24, '#ff5468', { seg: 9, sy: .7 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.257) * .13, -.1, Math.cos(i * 1.257) * .13, .1, '#5cc46a', { seg: 5, sy: .4 }); },
    p => { for (let i = 0; i < 6; i++) { const a = -.9 + i * .36; p.ball(Math.sin(a) * .36, .3 - Math.cos(a) * .36, 0, i % 5 ? .12 : .07, i % 5 ? '#ffd93d' : '#8a6a3a', { seg: 7 }); } },
    p => { p.roof(0, -.2, 0, .5, .4, .26, '#ffd23f'); for (const [x, y] of [[-.06, -.08], [.1, -.12], [0, .04]]) p.ball(x, y, .13, .05, '#e8a92a', { seg: 5 }); },
  ];

  // ---------- dựng những thứ sẽ đổi khi chơi
  const BX = [-2.4, -1.2, 0, 1.2, 2.4], BC = ['#ff5d5d', '#ffc93d', '#6ee06a', '#4dc3ff', '#d58bff'], POTZ = [-.75, .05, .85, 1.65, 2.45, 3.25], LOCZ = [-1.15, .15, 1.45, 2.75], SX = -9.5, SZ = -5.7, OX = 9.5, OZ = -6.5, RV = { x: -5.6, z: 5.9, yaw: -PI / 2 };
  const slot = i => (i < 5 ? [-11.35, .5, 4.35 + i * .8] : [-12.3, 1.0, 4.35 + (i - 5) * .8]);
  function init(g) {
    S = { g, cur: 0, rk: [], sats: [], lit: [], pl: [], medal: [], rocks: [], pots: [], hel: [], bare: [], steps: 0, on: null };
    ROCKET.forEach((_, i) => { const r = make(p => rocket(p, i), 0, 2.32, -8.1); r.visible = !i; S.rk.push(r); });
    BX.forEach((x, i) => { const b = make(p => { p.cyl(0, 0, 0, .3, .16, BC[i], { seg: 14, flat: 1 }); gem(p, -.08, .15, -.08, .09, '#ffffff', { sy: .4, flat: 1 }); tor(p, 0, .04, 0, .42, .06, '#fff7cf', 16, { rx: PI / 2, flat: 1 }); }, x, 1.27, -5.42); b.rotation.x = .5; b.visible = false; S.lit.push(b); });
    // hệ hành tinh: mỗi hành tinh một cần quay, cần nghiêng về phía người xem
    const hub = new window.THREE.Group(); hub.position.set(OX, 5.15, OZ); hub.rotation.x = .3; g.add(hub);
    PL.forEach((d, i) => { const arm = make(p => p.box(d.d / 2, -.02, 0, d.d, .035, .035, '#d9dff2'), 0, 0, 0, hub), b = make(p => planet(p, i, d.r, i > 3 ? 10 : 8), d.d, 0, 0, arm); tilt(b, i); arm.rotation.y = i * 2.4 + .6; S.pl.push({ arm, b }); });
    S.rover = make(p => {
      for (const s of [-1, 1]) for (const z of [-.95, 0, .95]) { p.cyl(s * .62 + (s > 0 ? 0 : -.26), .3, z, .31, .26, '#4b5578', { rz: -PI / 2, seg: 10 }); p.cyl(s * .62 + (s > 0 ? .02 : -.28), .3, z, .15, .26, GOLD, { rz: -PI / 2, seg: 6 }); }
      p.soft(0, .42, -.15, 1.2, .34, 2.6, CREAM, { b: .12 }); p.box(0, .5, -.1, 1.24, .1, 2.2, RED); for (const z of [-1.2, .4]) { p.soft(0, .72, z, .8, .16, .62, INK, { b: .06 }); p.soft(0, .75, z - .34, .8, .48, .14, INK, { b: .06 }); }
      p.box(0, .6, 1.25, 1.0, .1, .7, GREY); for (const s of [-1, 1]) p.box(s * .5, .6, 1.25, .07, .34, .7, TEAL); p.box(0, .6, 1.6, 1.05, .34, .07, TEAL);      // khay đựng đá
      p.cyl(.68, .55, 1.45, .05, .6, GREY, { seg: 6 }); p.soft(.68, 1.08, 1.47, .46, .28, .26, TEAL, { b: .08 }); for (const s of [-1, 1]) { p.ball(.68 + s * .11, 1.22, 1.61, .09, '#ffffff', { seg: 6 }); p.ball(.68 + s * .11, 1.22, 1.68, .05, '#2b2140', { seg: 5 }); }
      p.cyl(-.6, .5, -1.4, .03, .75, GREY, { seg: 5 }); p.box(-.6, .97, -1.6, .04, .28, .4, GOLD);
    }, RV.x, .42, RV.z); S.rover.rotation.y = RV.yaw;
    for (let i = 0; i < 4; i++) addRock(pick('rock', 5));
    POTZ.forEach((z, i) => { const k = [1, -1, 3, -1, -1, 0][i], q = make(k < 0 ? sprout : PLANT[k].f, 11.2, 1.22, z); q.scale.setScalar(k < 0 ? 1.3 : 1.1); S.pots.push({ g: q, k }); });
    HELM.forEach((_, i) => { const h = make(p => helmet(p, i), -12.0, 3.12, LOCZ[i]); h.scale.setScalar(.5); h.rotation.y = PI / 2; S.hel.push(h); });
    // dấu chân trên thảm Mặt Trăng: một lượt vẽ, tối đa 40 dấu, hết chỗ thì in đè dấu cũ nhất
    const fp = new C.Paint(); fp.at(0, 0, 0, 0, q => { q.raw(geo('c10', T => new T.CircleGeometry(1, 10).rotateX(-PI / 2)), 0, .004, .1, .17, 1, .23, '#857da8', { flat: 1 }); dish(q, 0, -.2, .12, '#857da8', .004, 9); }); S.foot = new window.THREE.InstancedMesh(fp.mesh().children[0].geometry, C.mat(), 40); S.foot.count = 0; S.foot.frustumCulled = false; g.add(S.foot); S.fm = new window.THREE.Matrix4();
    S.v = new window.THREE.Vector3();
    S.pane = glass(make(p => p.box(0, 0, 0, .04, 2.75, 5.1, '#cfeeff'), 10.32, 1.2, 1.25)); glass(make(p => { p.box(11.5, 1.2, 3.86, 2.3, 2.75, .04, '#cfeeff'); }));                      // kính vườn cây
    glass(make(p => { for (const [x, w] of [[-3.6, .5], [-2.8, .18], [2.6, .6]]) p.raw(new p.T.PlaneGeometry(w, 5.0), x, 4.2, -7.42, 1, 1, 1, '#ffffff', { rz: -.38, flat: 1 }); }));   // vệt sáng trên cửa kính
  }
  const medal = i => { S.medal[i] = S.medal[i] || ( make(p => { face(p, 0, 0, 0, .33, '#fff3c4', 16); p.at(0, 0, .1, 0, q => planet(q, i, i === 5 ? .16 : .23, 8)); }, OX - 2.45 + i * .7, 1.73, -8.74)); if (i > 4) S.medal[i].rotation.z = i === 6 ? 1.2 : .2; return S.medal[i]; };
  function addRock(k) { const i = S.rocks.n = (S.rocks.n == null ? 0 : (S.rocks.n + 1) % 10), at = slot(i); drop(S.rocks[i]); const r = make(p => rock(p, k), ...at); r.rotation.y = i * 1.7; S.rocks[i] = r; return r; }
  const orbit = t => { if (!S) return; for (let i = 0; i < 8; i++) { const q = S.pl[i]; q.arm.rotation.y = i * 2.4 + .6 + t * PL[i].w * .5; q.b.children[0].rotation.y = t * .8; } for (let i = 0; i < S.sats.length; i++) { const s = S.sats[i]; s.position.x = ((s.userData.x + t * s.userData.v + 4.9) % 9.8 + 9.8) % 9.8 - 4.9; s.scale.setScalar(Math.max(.01, 1.5 * s.userData.k * Math.min(1, (4.9 - Math.abs(s.position.x)) * 1.6))); s.rotation.z = Math.sin(t * .6 + i) * .2; } };

  // ---------- mũ, ba lô bé đang đội: gắn vào khớp của hình bé, tháo khi ra khỏi phòng
  // bé đang đội mũ mua ở cửa hàng, mặc áo choàng hay áo khủng long có mũ trùm: đầu đã hàn liền một khối nên mượn một cái đầu không mũ, ra phố thì trả lại
  function bare(a) {
    const bum = (a === C.hero.a) === (G.KID === 'bum'), L = (a === C.hero.a ? G.state.look : bum ? G.state.sibLook : null) || {}, r = a.rig, dino = bum && L.outfit === 'dino', q = { hid: [r.accCape && r.accCape.g, r.cape].filter(Boolean), add: [], tw: null };
    if (L.hat || dino) {
      q.tw = window.KID3D.actor({ kind: bum ? 'hero' : 'sibling', look: { ...L, hat: null, cape: null, pet: null, aura: null, faceImg: null, outfit: dino ? 'bum' : L.outfit } }); const own = q.tw.rig.faceTex;
      q.tw.rig.head.traverse(o => { for (const k of [].concat(o.material || [])) if (k.map === own) k.map = r.faceTex; }); q.add = [...q.tw.rig.head.children]; q.hid.push(...r.head.children); q.add.forEach(o => r.head.add(o));      // dùng chung ảnh mặt nên vẫn chớp mắt
    }
    q.hid = q.hid.filter(o => o.visible); q.hid.forEach(o => { o.visible = false; }); S.bare.push(q);
  }
  function undress() { if (!S) return; for (const o of S.on || []) { drop(o.h); drop(o.p); } S.on = null; S.hel.forEach(h => { h.visible = true; }); for (const q of S.bare.splice(0)) { q.add.forEach(o => o.parent && o.parent.remove(o)); q.hid.forEach(o => { o.visible = true; }); if (q.tw) q.tw.dispose(); } }
  function wear(list) { S.on = list.map(({ a, i }) => { const h = make(p => helmet(p, i), 0, .06, 0, a.rig.head), pk = make(p => pack(p, i), 0, .42, -.46, a.rig.body); h.scale.setScalar(.92); pk.scale.setScalar(.85); S.hel[i].visible = false; return { h, p: pk, i }; }); }
  document.addEventListener('city:room', e => { if (e.detail.id !== 'r_space') undress(); });

  // ---------- đồ nghề chung cho các trò
  const V = {
    phong: [['Con bật hết các đèn lên nhé!', 'Turn on all the lights!'], ['Khí phụt xuống, đẩy tên lửa bay lên cao.', 'Push down, and the rocket goes up!'], ['Tên lửa khác tới bệ rồi kìa!', 'Look! A new rocket!']],
    bay: [['Bay lên nào!', 'Up we float!'], ['Trong trạm vũ trụ, nước tụ thành quả cầu tròn.', 'Floating water makes round balls!'], ['Đồ ăn cũng bay, phải bắt lấy mới ăn được.', 'Catch the floating food!'], ['Đẩy nhẹ một cái là trôi đi thật xa.', 'One little push, and we float!'], ['Mình đáp xuống nhẹ nhàng nhé.', 'Down we go, softly!']],
    tudo: [['Mình đội mũ, đeo ba lô có khí thở nhé!', 'Put on your space helmet!'], ['Mặt Trăng kéo mình nhẹ, nên con nhảy thật cao.', 'Big, slow moon jumps!'], ['Mặt Trăng không có gió, nên dấu chân còn rất lâu.', 'Look at our footprints!']],
    sao: [['Hành tinh nào sẽ xuống chơi với con đây?', 'Which planet is coming down?'], ['Con chạy vòng quanh, như Mặt Trăng quanh Trái Đất nhé!', 'Run around it like a moon!']],
    xe: [['Lên xe thám hiểm, mình đi tìm đá nào!', 'Let us find moon rocks!'], ['Nhặt được đá rồi!', 'We got a rock!'], ['Đá Mặt Trăng còn già hơn cả khủng long đó con.', 'Moon rocks are very, very old!']],
    vuon: [['Con mang nước tới cho cây nhé!', 'Bring the plants some water!'], ['Ở vũ trụ, cây vươn về phía có đèn.', 'Plants grow toward the light!']],
  };
  const say = (m, k, i) => m.say(both(...V[k][i])), lines = (k, more) => () => [...V[k], ...(more || [])].flatMap(([v, e]) => [v, EN(e)]);
  const start = m => { const P = C.player, a = C.hero.a.root, b = C.pal.a.root, tw = m.tween; let dead = false; m.freeze(true); m.tween = (ms, f) => tw(ms, u => { if (!dead) f(u); }); m.clean(() => { dead = true; }); m.clean(() => { P.anim = 'idle'; C.pal.anim = null; for (const o of [C.hero.a.root, C.pal.a.root]) { o.rotation.x = o.rotation.z = 0; o.scale.setScalar(1); } }); return { P, a, b, cx: C.in.x, cz: C.in.z }; };
  const tick = (m, f) => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
  const flip = (g, ms, m) => m.tween(ms, u => g.scale.setScalar(Math.max(.01, u * (1 + Math.sin(u * PI) * .25))));

  C.room({
    id: 'r_space', block: 'space', door: [-9.7, -5.4], icon: '🚀', name: 'Phòng điều khiển tên lửa', size: [26, 18], high: 8, wall: '#6a78cf', floor: '#b7c1e4', plank: '#93a1d2', bg: '#232c66',
    build(p) {
      const T = p.T, wallR = (z, y, fn) => p.at(12.98, y, z, -PI / 2, fn), wallL = (z, y, fn) => p.at(-12.98, y, z, PI / 2, fn);
      // ---- nền ngoài phòng: bãi Mặt Trăng ban đêm
      p.box(0, -.75, 0, 330, .14, 330, '#39468f', { flat: 1 }); for (const [x, z, r] of [[-17.5, 5, 1.8], [-21, -3, 2.6], [17.6, 7, 1.6], [21, 0, 2.4], [-9, 14.6, 1.6], [4.5, 13.4, 1.1], [11, 15.6, 1.9], [-20, 13, 2]]) { dish(p, x, z, r, '#5564b4', -.6, 14); dish(p, x + .08, z - .08, r * .78, '#2d3878', -.59, 14); }
      // ---- sàn: vạch dẫn từ cửa tới từng gian, thảm Mặt Trăng ở giữa
      for (const [x, z, w, d, c] of [[-1.5, 5.1, .22, 2.6, GOLD], [-6.4, 3.35, 9.6, .22, GOLD], [1.5, 5.1, .22, 2.6, TEAL], [5.6, 3.9, 8.4, .22, TEAL], [0, -3.4, .22, 2.2, RED]]) p.slab(x, z, w, d, c, .045);
      dish(p, 0, .8, 3.7, '#8177ab', .06, 32); dish(p, 0, .8, 3.45, '#b3abd2', .08, 32); for (const [x, z, r] of [[-1.9, -.5, .7], [1.7, 2.3, .8], [2.1, -.6, .45], [-1.4, 2.6, .5], [.2, .9, .38], [-2.6, 1.3, .3]]) { dish(p, x, z, r, '#d5cfec', .095, 14); dish(p, x + .03, z - .04, r * .76, '#9189ba', .11, 14); }

      // ---- cửa kính lớn nhìn ra bệ phóng (hộp cảnh sâu 1,7)
      p.box(0, 0, -8.15, 11.6, 1.95, 1.7, CREAM, { solid: true }); p.box(0, 1.85, -7.4, 11.8, .2, .5, GOLD); p.box(0, 6.5, -8.15, 11.6, 1.5, 1.7, INK); p.box(0, 6.4, -7.36, 11.8, .2, .3, GOLD); for (const s of [-1, 1]) { p.box(s * 5.5, 1.9, -8.15, .6, 4.7, 1.7, CREAM); p.box(s * 5.5, 1.9, -7.36, .7, 4.6, .3, INK); for (let i = 0; i < 4; i++) bead(p, s * 5.5, 2.6 + i * 1.1, -7.18, .12, GOLD); }
      p.box(0, 1.95, -8.96, 10.6, 4.6, .06, '#7a6fd0', { top: '#141a48', flat: 1 }); for (let i = 0; i < 34; i++) { const s = i % 5 ? .035 : .065; tile(p, -5 + (i * 3.71) % 10, 3.4 + (i * 1.93) % 3, -8.9, s, s, '#ffffff', { rz: .78 }); } for (const [x, y, r] of [[-3.9, 5.1, .16], [2.2, 5.5, .13], [4.4, 3.7, .12]]) star(p, x, y, -8.88, r, '#ffe58a');
      face(p, 3.4, 5.0, -8.86, .74, '#4a4794', 22); face(p, 3.4, 5.0, -8.84, .62, '#fff1c9', 22); for (const [x, y, r] of [[3.2, 5.2, .13], [3.6, 4.8, .17], [3.55, 5.3, .08]]) face(p, x, y, -8.82, r, '#e3cf9d', 10);
      for (const [x, r, c] of [[-4.6, 1.3, '#4c4a9c'], [-2.7, .9, '#57549f'], [2.9, 1.0, '#57549f'], [4.7, 1.4, '#4c4a9c']]) face(p, x, 1.9, -8.8, r, c, 20); p.box(0, 1.95, -8.2, 10.6, .1, 1.5, '#8d86c9');
      p.cyl(0, 2, -8.1, 1.05, .16, GREY, { seg: 18 }); p.cyl(0, 2.14, -8.1, .85, .14, '#eef1fa', { seg: 18 }); for (let i = 0; i < 9; i++) { const a = i * PI / 8 - PI / 2; bead(p, Math.sin(a) * .98, 2.2, -8.1 + Math.cos(a) * .98, .08, i % 2 ? RED : GOLD); }
      p.at(-1.4, 2.05, -8.25, 0, q => { for (const a of [-.18, .18]) for (const b of [-.18, .18]) q.box(a, 0, b, .07, 2.7, .07, '#ff9f43'); for (let i = 0; i < 4; i++) { q.box(0, .6 + i * .62, 0, .46, .07, .46, '#fff3df'); q.box(0, .28 + i * .62, .2, .5, .05, .04, '#fff3df', { rz: i % 2 ? .9 : -.9 }); } q.box(.5, 1.7, 0, .75, .09, .2, '#eef1fa'); bead(q, 0, 2.82, 0, .13, RED); });
      p.at(-3.6, 2.05, -8.2, 0, q => { q.cyl(0, 0, 0, .5, .4, CREAM, { seg: 12 }); gem(q, 0, .4, 0, .5, '#5b7fe0'); q.box(0, .5, .3, .1, .4, .3, INK); }); p.at(2.6, 2.05, -8.2, 0, q => { q.box(0, 0, 0, 1, .5, .6, CREAM); q.box(0, .5, 0, 1.1, .1, .7, RED); for (let i = 0; i < 3; i++) q.box(-.3 + i * .3, .15, .31, .18, .2, .02, '#ffe58a', { flat: 1 }); }); p.at(4.2, 2.05, -8, 0, q => { q.cyl(0, 0, 0, .05, .5, GREY, { seg: 5 }); q.cyl(0, .5, 0, .08, .22, '#ffffff', { r2: .38, rx: .7, seg: 12 }); });
      p.sign(0, 6.78, -7.24, 'PHÒNG ĐIỀU KHIỂN', { w: 7, h: 1.0, bg: DEEP, fg: '#ffe08a', frame: GOLD }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) gem(p, s * (4.15 + i * .5), 7.25, -7.28, .15, [RED, GOLD, '#7ed957'][i], { sz: .5, flat: 1 });

      // ---- bàn điều khiển
      p.box(0, 0, -6.0, 9.2, .3, 1.1, INK); p.soft(0, .2, -6.0, 9.4, .85, 1.2, CREAM, { b: .14 }); p.solid(0, -5.95, 9.4, 1.4); p.box(0, .98, -5.86, 8.9, .14, 1.05, INK, { rx: .5 });
      for (let i = 0; i < 7; i++) p.box(-3.9 + i * 1.3, .3, -5.4, .9, .45, .05, i % 2 ? '#dfe4f6' : TEAL); BX.forEach((x, i) => { p.cyl(x, 1.2, -5.45, .42, .09, '#5b6bbb', { rx: .5, seg: 14 }); p.cyl(x, 1.25, -5.43, .3, .08, ['#8d3f52', '#8d7440', '#467a55', '#3f6b98', '#6f5296'][i], { rx: .5, seg: 12 }); });
      for (const s of [-1, 1]) { p.at(s * 3.75, 1.12, -6.05, -s * .25, q => { q.cyl(0, 0, 0, .12, .3, GREY, { seg: 6 }); q.box(0, .2, 0, 1.5, 1.0, .18, INK); q.box(0, .16, .05, 1.36, .06, .16, GOLD); }); for (let i = 0; i < 3; i++) p.box(s * (3.3 + i * .3), 1.2 + (i % 2) * .02, -5.38, .16, .12, .16, [GOLD, SKY, PINK][i], { rx: .5 }); }
      p.sign(-3.72, 1.42, -5.93, '<svg viewBox="0 0 150 90"><rect width="150" height="90" rx="8" fill="#0f2f4a"/><path d="M0 30H150M0 60H150M50 0V90M100 0V90" stroke="#1f5674" stroke-width="2"/><path d="M4 62Q30 8 60 40T118 44T148 20" stroke="#7dffb0" stroke-width="6" fill="none"/><circle cx="118" cy="44" r="8" fill="#ffd23f"/></svg>', { w: 1.3, h: .78, ry: .25 });
      p.sign(3.72, 1.42, -5.93, '<svg viewBox="0 0 150 90"><rect width="150" height="90" rx="8" fill="#123a63"/><path d="M12 24q18-14 34-2l-6 20-12 24-10-22zM66 18q24-10 34 6l34 2-8 24-24 4-10 22-16-4-4-30z" fill="#66d17a"/><path d="M4 66Q40 10 76 46T146 30" stroke="#ffd23f" stroke-width="4" stroke-dasharray="9 6" fill="none"/></svg>', { w: 1.3, h: .78, ry: -.25 });
      p.part(0, 0, 0, q => { for (let i = 0; i < 10; i++) if (i % 5) bead(q, -4.2 + i * .93, 1.33, -5.86, .09, i % 2 ? '#7dffb0' : '#ffd23f'); }, (g, t) => { if (!S) init(g.parent); orbit(t); g.visible = Math.sin(t * 5) > -.4; });

      // ---- buồng không trọng lực (góc trái sau)
      p.at(SX, 0, SZ, 0, q => {
        dish(q, 0, 0, 3.05, INK, .06, 28); dish(q, 0, 0, 2.8, '#d3c8f5', .08, 28); hoop(q, 0, .1, 0, 2.1, .06, TEAL); for (let i = 0; i < 4; i++) q.at(0, .12, 0, i * PI / 2 + .4, w => tile(w, 0, 0, 1.4, .5, .5, '#a48fe6', { rx: -PI / 2 }));
        for (let i = 0; i < 9; i++) { const a = PI + (i - 4) * .39; q.at(Math.sin(a) * 2.95, 0, Math.cos(a) * 2.95, a + PI, w => { w.box(0, .05, 0, 1.12, 5.75, .24, i % 2 ? '#efeaff' : '#cdbdf7'); tile(w, 0, 2.95, .13, .12, 4.8, i % 2 ? TEAL : PINK); for (const y of [1.2, 2.6, 4.0, 5.2]) for (const s of [-1, 1]) tile(w, s * .32, y, .13, .4, .9, i % 2 ? '#ded5fb' : '#bba8f0'); }); q.post(Math.sin(a) * 2.95, Math.cos(a) * 2.95, .45); }
        tor(q, 0, 5.95, 0, 3.0, .2, INK, 22, { rx: PI / 2 }); q.raw(new T.RingGeometry(2.86, 3.12, 26).rotateX(PI / 2), 0, 5.75, 0, 1, 1, 1, '#c8fbff', { flat: 1 });
        q.sign(0, 5.5, 3.36, 'BAY LƠ LỬNG', { w: 3.6, h: .8, bg: '#6a4fc0', fg: '#ffffff', frame: GOLD });
      });
      p.part(SX, 5.95, SZ, q => { for (let i = 0; i < 6; i++) { const a = i * PI / 3; bead(q, Math.sin(a) * 3, .18, Math.cos(a) * 3, .24, [RED, GOLD, '#7ed957', SKY, PINK, LILAC][i]); } }, (g, t) => { g.rotation.y = t * .6; });

      // ---- góc hệ hành tinh (góc phải sau)
      p.box(OX, 1.1, -8.9, 6.4, 5.4, .1, DEEP, { top: '#3a3f94', flat: 1 }); p.box(OX, 1.0, -8.86, 6.7, .16, .2, GOLD); p.box(OX, 6.45, -8.86, 6.7, .16, .2, GOLD); for (const s of [-1, 1]) p.box(OX + s * 3.27, 1, -8.86, .16, 5.6, .2, GOLD); for (let i = 0; i < 24; i++) { const s = i % 4 ? .045 : .08; tile(p, OX - 3 + (i * i * 1.37 + i * .7) % 6, 2.55 + (i * 2.39) % 3.7, -8.8, s, s, '#ffffff', { rz: .78 }); }
      p.box(OX, 1.38, -8.82, 6, .7, .05, '#4a55b0', { flat: 1 }); for (let i = 0; i < 8; i++) face(p, OX - 2.45 + i * .7, 1.73, -8.77, .28, '#2a3273', 14);
      p.sign(OX, 6.75, -8.78, 'HỆ MẶT TRỜI', { w: 4.6, h: .95, bg: '#ff9f43', fg: '#ffffff', frame: CREAM }); p.box(OX, 6.5, -7.7, .16, .16, 2.4, GREY); p.cyl(OX, 5.15, OZ, .05, 1.4, GREY, { seg: 6 });
      dish(p, OX - .2, -4.8, 2.6, '#2f3a85', .06, 28); dish(p, OX - .2, -4.8, 2.4, '#4d5ab5', .08, 28); for (const r of [1.95, 1.2]) hoop(p, OX - .2, .1, -4.8, r, .035, '#ffe08a'); dish(p, OX - .2, -4.8, .55, GOLD, .1, 16);
      p.part(OX, 5.15, OZ, q => { q.ball(0, 0, 0, .46, '#ffc93d', { seg: 10, flat: 1 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; q.cone(Math.cos(a) * .44, Math.sin(a) * .44, 0, .11, .26, '#ff9f43', { rz: a - PI / 2, seg: 5, flat: 1 }); } }, (g, t) => { g.rotation.z = t * .4; g.scale.setScalar(1 + Math.sin(t * 2) * .05); });

      // ---- tủ đồ phi hành gia (tường trái)
      wallL(.8, 0, q => {
        q.box(0, 0, .6, 5.5, .22, 1.2, INK); q.box(0, 3.85, .6, 5.5, .22, 1.25, INK); q.box(0, .2, .06, 5.4, 3.7, .1, '#44509f'); for (let i = 0; i < 5; i++) q.box(-2.6 + i * 1.3, .2, .6, .14, 3.7, 1.15, CREAM); q.solid(0, .6, 5.6, 1.25);
        LOCZ.forEach((z, i) => { const x = .8 - z, [a, b] = HELM[i]; q.box(x, 2.45, .6, 1.16, .1, 1.05, CREAM); q.box(x, 3.62, .9, .9, .08, .1, '#fff6c9', { flat: 1 });
          q.cyl(x, 1.05, .55, .36, .95, a, { r2: .27, seg: 7 }); q.cyl(x, 1.05, .55, .38, .12, b, { seg: 7 }); q.box(x, 1.45, .84, .3, .24, .06, INK); for (const e of [-1, 1]) bead(q, x + e * .07, 1.57, .88, .05, e < 0 ? RED : GOLD); for (const s of [-1, 1]) { q.cyl(x + s * .4, 1.15, .55, .13, .75, a, { rz: s * .12, seg: 6, open: true }); bead(q, x + s * .43, 1.12, .56, .17, b); q.cyl(x + s * .17, .5, .55, .16, .6, a, { seg: 6, open: true }); q.box(x + s * .17, .24, .64, .27, .28, .44, b); } q.box(x, 2.0, .55, .5, .05, .05, GREY); q.cyl(x, 2.0, .55, .03, .42, GREY, { seg: 4 }); });
        q.sign(0, 4.35, .2, 'TỦ PHI HÀNH GIA', { w: 5, h: .95, bg: RED, fg: '#ffffff', frame: CREAM });
        for (const s of [-1, 1]) { q.cyl(s * 1.8, 6.4, 0, .75, .16, CREAM, { rx: PI / 2, seg: 13 }); face(q, s * 1.8, 6.4, .17, .58, '#1d2660'); star(q, s * 1.8 - .15, 6.5, .19, .18, '#ffe58a'); face(q, s * 1.8 + .25, 6.2, .19, .12, s < 0 ? '#ff9f6b' : '#8fe0ff', 12); }
      });

      // ---- bãi Mặt Trăng của xe thám hiểm (trái trước), kệ đá hai bậc sát tường
      p.box(-7.35, 0, 5.95, 6.9, .42, 4.4, '#f0a24a'); p.solid(-7.35, 5.95, 6.9, 4.4); p.box(-7.35, .36, 5.95, 6.5, .1, 4.0, '#b7b0d2', { flat: 1 }); for (const [x, z, w, d] of [[-7.35, 8.05, 7.1, .24], [-7.35, 3.85, 7.1, .24], [-10.75, 5.95, .24, 4.4], [-3.95, 5.95, .24, 4.4]]) p.box(x, .1, z, w, .46, d, INK);
      for (const [x, z, r] of [[-9.2, 7, .62], [-6.2, 7.2, .5], [-8, 4.8, .45], [-5, 4.7, .35]]) { dish(p, x, z, r, '#dcd6ef', .475, 16); dish(p, x + .03, z - .03, r * .75, '#8d85b3', .485, 16); } for (const [x, z, s] of [[-10.2, 4.4, 1], [-10.3, 7.5, 1.2], [-4.5, 7.5, 1], [-7.2, 7.65, .7]]) gem(p, x, .5, z, .27 * s, '#857cad');
      p.cyl(-10.25, .42, 5.2, .035, 1.15, CREAM, { seg: 5 }); p.box(-9.95, 1.15, 5.2, .6, .38, .04, RED); p.box(-9.95, 1.28, 5.23, .6, .1, .04, GOLD);
      p.box(-11.35, 0, 5.95, .75, .48, 4.3, TEAL); p.box(-12.35, 0, 5.95, 1.2, .98, 4.3, '#2f9a9a'); p.solid(-12, 5.95, 2, 4.3); for (let i = 0; i < 10; i++) { const [x, y, z] = slot(i); dish(p, x, z, .32, CREAM, y + .015, 14); }
      wallL(6, 0, q => { q.sign(0, 4.35, .12, 'ĐÁ MẶT TRĂNG', { w: 4.2, h: .9, bg: TEAL, fg: '#ffffff', frame: CREAM }); q.box(0, 1.9, .06, 3.9, 2.0, .1, '#1d2660'); face(q, 0, 2.9, .13, .85, '#e6e0f4', 24); for (const [x, y, r] of [[-.3, 3.2, .2], [.3, 2.7, .26], [-.2, 2.5, .13], [.42, 3.3, .1]]) face(q, x, y, .14, r, '#b8afd6', 12); for (const [x, y] of [[-1.5, 3.4], [1.5, 3.3], [-1.4, 2.3], [1.4, 2.2]]) star(q, x, y, .13, .16, '#ffe58a'); });

      // ---- vườn cây trong khoang kính (tường phải)
      p.box(11.6, 0, 1.25, 2.6, .5, 5.3, '#3a4a9a'); p.box(11.2, .5, 1.25, 1.5, .5, 5.0, CREAM); p.box(12.45, .5, 1.25, 1.0, 1.55, 5.0, CREAM); p.solid(11.65, 1.25, 2.7, 5.3); for (const x of [10.32, 12.85]) p.box(x, 3.95, 1.25, .16, .16, 5.36, CREAM); for (const z of [-1.35, 1.25, 3.85]) p.box(11.6, 3.95, z, 2.6, .16, .16, CREAM); for (const z of [-1.35, 1.25, 3.85]) p.box(10.32, .5, z, .14, 3.5, .14, CREAM);
      for (const x of [11.2, 12.5]) p.box(x, 3.78, 1.25, .2, .14, 5, '#ff9be0', { flat: 1 }); POTZ.forEach((z, i) => { p.cyl(11.2, .98, z, .24, .26, [RED, GOLD, TEAL, PINK, '#ff9f43', LILAC][i], { r2: .33, seg: 9 }); dish(p, 11.2, z, .29, '#6b4a35', 1.245, 9);
        p.cyl(12.45, 2.03, z, .2, .22, CREAM, { r2: .27, seg: 7 }); for (let k = 0; k < 2; k++) gem(p, 12.42 + k * .06, 2.4 + k * .3, z + (k ? .06 : -.05), .3 - k * .07, [LEAF, '#8be070', '#3fae7a'][(i + k) % 3], { sy: .85 }); bead(p, 12.25, 2.62, z - .1, .1, [PINK, GOLD, '#ffffff'][i % 3]); });
      p.cyl(9.9, 0, 5.05, .55, .8, '#4aa8ea', { seg: 12, solid: true }); p.cyl(9.9, .8, 5.05, .6, .1, CREAM, { seg: 12 }); p.ball(9.9, .92, 5.05, .36, '#4db4f7', { seg: 9, top: '#a9e4ff' }); p.box(9.9, .3, 5.6, .3, .3, .05, '#ffffff');
      wallR(1.25, 0, q => { q.sign(0, 4.75, .2, 'VƯỜN VŨ TRỤ', { w: 4.4, h: .95, bg: '#3f9e58', fg: '#ffffff', frame: CREAM }); for (const s of [-1, 1]) { q.cyl(s * 1.8, 6.7, 0, .7, .16, CREAM, { rx: PI / 2, seg: 13 }); face(q, s * 1.8, 6.7, .17, .54, '#1d2660'); face(q, s * 1.8, 6.6, .19, .24, s < 0 ? '#5fc9f3' : '#ffb36b', 14); star(q, s * 1.8 + .3, 6.95, .19, .1, '#ffe58a'); } });
      wallR(6.7, 0, q => { q.sign(0, 2.6, .1, '<svg viewBox="0 0 120 150"><rect width="120" height="150" fill="#fff3df"/><rect x="6" y="6" width="108" height="138" rx="6" fill="#28357e"/><circle cx="24" cy="30" r="3" fill="#fff"/><circle cx="96" cy="48" r="3" fill="#fff"/><circle cx="92" cy="22" r="9" fill="#ffd97a"/><path d="M60 18q22 22 18 74H42Q38 40 60 18z" fill="#fff8ec"/><path d="M60 18q11 11 15 28H45q4-17 15-28z" fill="#ff6b5e"/><circle cx="60" cy="62" r="10" fill="#8fe0ff" stroke="#2b3a78" stroke-width="4"/><path d="M42 72L26 100h16zM78 72l16 28H78z" fill="#ff6b5e"/><path d="M48 96h24l-12 34z" fill="#ffc93d"/></svg>', { w: 2, h: 2.5 }); q.box(0, 2.52, .04, 2.2, 2.68, .08, CREAM); });

      // ---- bàn họp có quả địa cầu, thùng tiếp tế (phải trước, đồ thấp)
      dish(p, 6.3, 6.4, 2.1, '#f08f7c', .06, 26); dish(p, 6.3, 6.4, 1.85, '#ffc4b0', .08, 26); p.cyl(6.3, 0, 6.4, .35, .5, INK, { seg: 10 }); p.cyl(6.3, .5, 6.4, 1, .14, CREAM, { seg: 18 }); dish(p, 6.3, 6.4, .5, TEAL, .655, 14); p.post(6.3, 6.4, 1); for (const [a, c] of [[.6, RED], [2.7, GOLD], [4.7, TEAL]]) { const x = 6.3 + Math.sin(a) * 1.5, z = 6.4 + Math.cos(a) * 1.5; p.cyl(x, 0, z, .3, .42, c, { seg: 9, r2: .36 }); p.cyl(x, .42, z, .34, .1, CREAM, { seg: 9, r2: .26 }); }
      p.part(6.3, 1.08, 6.4, q => planet(q, 2, .36, 9), (g, t) => { g.rotation.y = t * .7; });
      for (const [x, z, s, c] of [[11.9, 7.7, 1.1, '#f0a24a'], [10.6, 7.9, .9, SKY], [12, 6.4, .8, PINK]]) { p.box(x, 0, z, s, s, s, c, { solid: true }); p.box(x, s * .42, z, s + .02, s * .14, s + .02, CREAM); p.cyl(x, s * .5, z + s / 2 + .01, s * .2, .02, INK, { rx: PI / 2, seg: 10 }); }

      // ---- ống, dây đèn, đồng hồ quanh tường
      for (const [z, r, c] of [[-1, .13, GREY], [-1, .09, GOLD]]) for (const s of [-1, 1]) p.cyl(s * (12.85 - (c === GOLD ? .02 : 0)), c === GOLD ? 7.35 : 7.65, -8.9, r, 17.6, c, { rx: PI / 2, seg: 6, open: true }); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) p.box(s * 12.8, 5.83, -3.42 + i * 1.95, .05, .05, 1.97, INK, { rx: i % 2 ? .082 : -.082 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) bead(p, s * 12.75, 5.72 + (i % 2) * .16, -4.4 + i * 1.95, .17, [GOLD, RED, '#7ed957', SKY, PINK][i % 5]);
      wallL(-4.2, 0, q => { q.box(0, 5.9, .05, 1.7, 1.3, .1, INK); }); wallR(-4.6, 0, q => { q.cyl(0, 4.2, 0, 1.0, .12, CREAM, { rx: PI / 2, seg: 16 }); q.sign(0, 3.35, .16, '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fffaf0" stroke="#ffc93d" stroke-width="6"/><g stroke="#2b3a78" stroke-width="5" stroke-linecap="round"><path d="M50 12v7M88 50h-7M50 88v-7M12 50h7"/><path d="M50 50L34 32" stroke-width="7"/><path d="M50 50L72 30" stroke="#ff6b5e"/></g><circle cx="50" cy="50" r="6" fill="#2b3a78"/></svg>', { w: 1.7, h: 1.7 }); });
      p.part(-12.9, 6.55, -4.2, q => { q.raw(new T.RingGeometry(.5, .56, 18).rotateY(PI / 2), .06, 0, 0, 1, 1, 1, '#7dffb0', { flat: 1 }); q.box(.06, 0, 0, .02, .5, .05, '#7dffb0', { flat: 1 }); q.ball(.06, .2, .25, .07, '#ffd23f', { seg: 6, flat: 1 }); }, (g, t) => { g.rotation.x = t * 1.4; });
    },
    people: [
      { at: [5.6, -4.7], face: -.5, look: { kind: 'fox', top: INK, bottom: '#4b5d8c', sleeve: '#4a6fd8', tie: GOLD, extraHead(p) { p.raw(new p.T.TorusGeometry(.68, .07, 5, 14, PI), 0, .6, 0, 1, 1, 1, CREAM); for (const s of [-1, 1]) p.cyl(s * .6, .56, 0, .2, .16, RED, { rz: -s * PI / 2, seg: 10 }); p.cyl(.62, .4, .1, .025, .5, CREAM, { rx: 1.2, rz: .35, seg: 5 }); p.ball(.42, .3, .62, .08, INK, { seg: 6 }); }, extraBody(p) { star(p, .22, 1.2, .43, .1, GOLD); p.soft(-.52, .75, .42, .5, .62, .08, CREAM, { b: .03 }); for (let i = 0; i < 3; i++) p.box(-.52, .88 + i * .14, .47, .34, .04, .02, i ? GREY : RED); } } },
      { at: [11.75, 4.95], face: -.8, look: { kind: 'rabbit', top: '#6ccf8c', bottom: '#ffffff', apron: '#fffaf0', glasses: true, extraBody(p) { p.at(-.52, .78, .5, 0, q => { q.cyl(0, 0, 0, .16, .26, '#ff9f43', { r2: .22, seg: 9 }); for (let i = 0; i < 4; i++) q.ball(Math.sin(i * 1.57) * .1, .36, Math.cos(i * 1.57) * .1, .13, i % 2 ? LEAF : '#8be070', { seg: 6 }); }); for (const [x, c] of [[-.12, '#5cc46a'], [.1, RED]]) p.box(x, 1.02, .52, .06, .2, .04, c); } } },
    ],
    spots: [
      { // 1. bật đèn rồi phóng tên lửa
        id: 'phong', at: [0, -3.9], icon: '🚀', name: 'Phóng tên lửa', h: 1.75, lines: lines('phong'),
        async run(m, y) {
          const { P, cx, cz } = start(m), sh = { x: cx, z: cz - 5.4, y: 3.2, yaw: 0, dist: 12, pitch: .22 }, B = G.BK, old = S.cur; let next = pick('rk', 5); if (next === old) next = (next + 1) % 5; const ship = S.rk[old];
          const home = () => { S.rk.forEach((r, i) => { r.visible = i === S.cur; r.position.set(0, 2.32, -8.1); r.scale.setScalar(1); r.rotation.z = 0; }); S.lit.forEach(b => { b.visible = false; }); }; m.clean(home);
          m.shot(sh); C.pal.spot = { x: cx - 3.9, z: cz - 3.5 }; const talk = say(m, 'phong', 0); talk.catch(() => {}); let n = 0;
          for (const i of mix([0, 1, 2, 3, 4])) { await m.walk(cx + BX[i], cz - 4.25); P.yaw = PI; m.jump(); await m.nap(230); S.lit[i].visible = true; B.note([392, 440, 523, 587, 659][n++], .4, 'triangle', .22); await m.nap(130); } await talk;
          const step = m.walk(cx + 2.9, cz - 3.7); step.catch(() => {});
          const puff = [0, 1, 2].map(k => m.prop(p => { for (let i = 0; i < 7; i++) { const a = i * .9 + k; p.ball(Math.sin(a) * (.35 + k * .3), .1 + (i % 3) * .1, Math.cos(a) * .18, .24 + (i % 2) * .08, '#ffffff', { seg: 7, flat: 1 }); } }, cx, 2.15, cz - 8, { shadow: false, s: .01 }));
          const jet = m.prop(p => { p.cone(0, .12, 0, .3, .95, '#ffe58a', { rx: PI, seg: 10, flat: 1 }); p.cone(0, .12, .1, .18, .55, '#ffffff', { rx: PI, seg: 8, flat: 1 }); }, cx, 2.4, cz - 8.1, { shadow: false }); jet.g.visible = false;
          B.noise(2.6, 260, .3); sh.pitch = .1; sh.dist = 10.5; await m.tween(1300, u => { puff.forEach((q, k) => q.g.scale.set(.2 + u * (.8 + k * .3), .2 + u * .8, .5)); ship.position.x = Math.sin(u * 60) * .02; }); await step; P.yaw = PI - .5;
          jet.g.visible = true; const line = say(m, 'phong', 1); line.catch(() => {}); B.noise(3.4, 420, .28); B.note(130, 3, 'sawtooth', .05, 520); const side = rnd(2) ? 1 : -1, turn = [.9, .5, 1.3][rnd(3)] * side; P.anim = C.pal.anim = 'cheer';
          await m.tween(3600, u => { const s = 1 - u * u * .82; ship.position.set(turn * u * u * 2, 2.32 + u * 3.1, -8.1 - u * .55); ship.scale.setScalar(s); ship.rotation.z = -turn * u * .45; jet.g.position.set(cx + ship.position.x + Math.sin(ship.rotation.z) * -.1 * s, 2.46 + u * 3.1, cz + ship.position.z); jet.g.rotation.z = ship.rotation.z; jet.g.scale.setScalar(s * (1 + Math.sin(u * 90) * .12)); puff.forEach((q, k) => { q.g.scale.set(1 + k * .3 + u * 1.6, 1 + u * .5, .5); if (u > .55) q.g.scale.multiplyScalar(Math.max(.01, 1 - (u - .55) * 2.2)); }); });
          ship.visible = jet.g.visible = false; puff.forEach(q => { q.g.visible = false; }); G.sfx('star');
          // tên lửa thả một vệ tinh, vệ tinh ở lại trên bầu trời (tối đa 5)
          if (S.sats.length > 4) drop(S.sats.shift()); const sat = make(SAT[pick('sat', 3)], ship.position.x, 5.05, -8.55); const fly = sat.userData = { x: ship.position.x - C.now * .1 * side, v: .1 * side, k: 0 }; sat.position.y = 3.85 + (S.nsat = ((S.nsat || 0) + 1) % 5) * .36; S.sats.push(sat); m.clean(() => { fly.k = 1; }); await m.tween(700, u => { fly.k = u * (1 + Math.sin(u * PI) * .25); }); fly.k = 1; await line;
          P.anim = 'idle'; C.pal.anim = null; S.cur = next; const nu = S.rk[next]; nu.visible = true; nu.scale.setScalar(1); nu.position.set(0, -.9, -8.1); B.note(196, 1.5, 'sine', .12, 392); const end = say(m, 'phong', 2); end.catch(() => {}); await m.tween(1500, u => { nu.position.y = -.9 + u * 3.22; }); G.sfx('win'); m.jump(); await end; await m.nap(400);
        },
      },
      { // 2. bay lơ lửng
        id: 'bay', at: [SX, SZ + .3], icon: '🫧', name: 'Bay lơ lửng', h: 3.4, lines: lines('bay'),
        async run(m, y) {
          const { P, a, b, cx, cz } = start(m), k = pick('bay', 3), X = cx + SX, Z = cz + SZ + .3, B = G.BK, v = S.v, dir = rnd(2) ? 1 : -1; let up = 0, sp = 0; m.shot({ x: X + .4, z: Z, y: 3.0, yaw: .1, dist: 10.6, pitch: .14 }); C.pal.spot = { x: X + 1.5, z: Z + 1.2 }; await m.walk(X - .8, Z + .5); P.yaw = 0; const px = P.x, pz = P.z;
          const things = (k === 0 ? [.6, .34, .28, .38, .24, .32].map(r => m.prop(p => { p.ball(0, 0, 0, r, '#2fa4f5', { seg: 14, top: '#9be2ff' }); p.ball(-r * .35, r * .4, r * .72, r * .16, '#ffffff', { seg: 6, flat: 1 }); }, X, .2, Z, { shadow: false, s: .01 })) : k === 1 ? mix([0, 1, 2, 3, 0, 1]).map(i => m.prop(FOOD[i], X, .2, Z, { shadow: false, s: .01 })) : [p => { p.ball(0, -.12, 0, .3, '#b9794a', { seg: 9 }); p.ball(0, .25, 0, .25, '#c98a5a', { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .2, .44, 0, .1, '#b9794a', { seg: 6 }); p.ball(s * .09, .3, .22, .035, '#2b2140', { seg: 5 }); p.ball(s * .28, -.06, .06, .11, '#b9794a', { seg: 6 }); p.ball(s * .16, -.38, .08, .12, '#b9794a', { seg: 6 }); } }, p => { p.ball(0, 0, 0, .3, RED, { seg: 10 }); p.ring(0, 0, 0, .3, .04, '#ffffff', { rx: PI / 2, seg: 14 }); }, p => { for (let i = 0; i < 3; i++) p.box(-.26 + i * .02, -.1 + i * .08, 0, .5, .07, .36, [TEAL, '#ffffff', GOLD][i]); }, p => { p.cyl(-.3, 0, 0, .05, .6, GOLD, { rz: -PI / 2, seg: 6 }); p.cone(.3, 0, 0, .05, .14, '#ffe2bd', { rz: -PI / 2, seg: 6 }); }].map(f => m.prop(f, X, .2, Z, { shadow: false, s: .01 })));
          if (k === 0) things.forEach(q => glass(q.g, .72)); const gone = things.map(() => 0), n = things.length;
          const put = (o, bx, bz, ox, oy, oz, rx, rz, ry) => { o.rotation.set(rx * up, ry * up, rz * up); v.set(0, 1.1, 0).applyEuler(o.rotation); o.position.set(bx + (ox - bx) * up - v.x, .14 + 1.1 + (oy - 1.24) * up - v.y, bz + (oz - bz) * up - v.z); };
          const rigs = [[C.hero.a.rig, 0], [C.pal.a.rig, 1.4]], off = tick(m, t => {                    // bé xoay quanh bụng mình, không quanh bàn chân
            const w = t * .75 * dir, r1 = 1.35, turn = sp * 2 * PI, sw = Math.sin(t * 1.3) * .18, lift = Math.abs(Math.sin(w + 2.6)) * .9;
            put(a, px, pz, X + Math.cos(w + 2.6) * r1, 3.05 + Math.sin(t * 1.1) * .3 + lift, Z + .3 + Math.sin(w + 2.6) * .5, k === 1 ? turn : sw, k === 1 ? sw : -turn * dir, .1); put(b, C.pal.x, C.pal.z, X + Math.cos(w + 2.6 + PI) * r1, 3.0 + Math.sin(t * 1.1 + 2) * .3 - lift, Z + .3 + Math.sin(w + 2.6 + PI) * .5, k === 0 ? turn : sw, k === 0 ? sw : turn * dir, -.1);
            for (const [o, f] of rigs) { o.armL.rotation.z += up * (1.1 + Math.sin(t * 2 + f) * .35); o.armR.rotation.z -= up * (1.1 + Math.sin(t * 2.2 + f) * .35); o.legL.rotation.x = up * Math.sin(t * 2.1 + f) * .5; o.legR.rotation.x = -up * Math.sin(t * 1.8 + f) * .5; }
            things.forEach((q, i) => { const e = i / n * 2 * PI - t * .45 * dir, h = q.g, g1 = gone[i] ? Math.min(1, (t - gone[i]) * 1.8) : 0; let hx = X + Math.cos(e) * (k === 0 && !i ? .15 : 2.0), hy = .3 + up * (k === 0 && !i ? 4.1 : 2.6 + Math.sin(i * 2.3 + t * .8) * 1.35), hz = Z + (k === 0 && !i ? -.8 : .75) + Math.sin(e) * .45; if (g1) { const o = i % 2 ? b : a; v.set(0, 1.55, .5).applyEuler(o.rotation).add(o.position); hx += (v.x - hx) * g1; hy += (v.y - hy) * g1; hz += (v.z - hz) * g1; } h.position.set(hx, hy, hz); h.rotation.set(t * .7 + i, t * .5, i); const wob = k === 0 ? 1 + Math.sin(t * 5 + i) * .09 : 1; h.scale.set(wob, 2 - wob, wob).multiplyScalar(Math.max(.01, Math.min(1, up * 1.3) * (1 - g1 * .97))); h.visible = g1 < 1; });
          });
          B.note(196, 1.6, 'sine', .16, 588); const t0 = say(m, 'bay', 0); t0.catch(() => {}); await m.tween(1800, u => { up = u; }); await t0;
          const talk = say(m, 'bay', 1 + k); talk.catch(() => {}); const whirl = m.tween(6400, u => { sp = u * (k === 2 ? 2 : 1); }); whirl.catch(() => {}); if (k === 1) for (let i = 0; i < n; i++) { await m.nap(800); gone[i] = C.now; B.note(500 + i * 60, .12, 'square', .05); } else for (let i = 0; i < 6; i++) { await m.nap(900); B.note([523, 659, 784, 880, 784, 1047][i], .6, 'sine', .1); }
          await Promise.all([whirl, talk]); sp = 0; const dn = say(m, 'bay', 4); dn.catch(() => {}); B.note(588, 1.4, 'sine', .14, 196); await m.tween(1900, u => { up = 1 - u; }); P.x = px; P.z = pz; G.sfx('star'); await dn; off(); m.jump(); await m.nap(500);
        },
      },
      { // 3. mặc đồ, đi bước Mặt Trăng, để lại dấu chân
        id: 'tudo', at: [-9.6, .8], icon: '🧑‍🚀', name: 'Mặc đồ phi hành gia', h: 3, lines: lines('tudo'),
        async run(m, y) {
          const { P, a, b, cx, cz } = start(m), B = G.BK, sh = { x: cx - 10, z: cz + .8, y: 2, yaw: .75, dist: 9, pitch: .24 }; m.shot(sh); undress(); const i = pick('mu', 4), j = (i + 1 + rnd(3)) % 4; C.pal.spot = { x: cx - 9.3, z: cz + 2.5 }; await m.walk(cx - 10.1, cz + .7); P.yaw = 1.1;
          const talk = say(m, 'tudo', 0); talk.catch(() => {}); m.clean(() => { if (!S.on) undress(); }); bare(C.hero.a); bare(C.pal.a); const fly = [[i, a, 1.68], [j, b, 1.48]].map(([k, o, h]) => { S.hel[k].visible = false; const q = m.prop(p => helmet(p, k), cx - 12, 3, cz + LOCZ[k], { shadow: false, s: .5, ry: PI / 2 }); return { q, o, h }; }); B.note(330, .8, 'sine', .15, 660);
          await Promise.all(fly.map(({ q, o, h }) => { const z0 = q.g.position.clone(); return m.tween(1500, u => { q.g.position.set(z0.x + (o.position.x - z0.x) * u, z0.y + (h + .2 - z0.y) * u + Math.sin(u * PI) * 1.6, z0.z + (o.position.z - z0.z) * u); q.g.scale.setScalar(.5 + u * .42); q.g.rotation.y = PI / 2 + (o.rotation.y - PI / 2) * u; }); })); fly.forEach(({ q }) => q.remove()); wear([{ a: C.hero.a, i }, { a: C.pal.a, i: j }]); G.sfx('correct'); P.anim = 'cheer'; await talk; P.anim = 'idle';
          // bước dài: mỗi bước bay lên chậm, rơi xuống chậm
          await m.walk(cx - 6, cz + (rnd(2) ? -1 : 2)); const w = rnd(2) ? 1 : -1, pts = [[P.x - cx, P.z - cz]]; for (let k = 0; k < 6; k++) { const e = PI + w * k * .98; pts.push([Math.cos(e) * 2.5, .8 + Math.sin(e) * 2.0]); } sh.x = cx - .6; sh.z = cz + .6; sh.y = 2.4; sh.yaw = 0; sh.dist = 11.5; sh.pitch = .3;
          C.pal.x = P.x - 1.6; C.pal.z = P.z + .6; const HA = C.hero.a.rig, HB = C.pal.a.rig, arms = (o, d) => { const s = Math.sin(d * PI); o.armL.rotation.z = .3 + s * 1.3; o.armR.rotation.z = -.3 - s * 1.3; o.legL.rotation.x = -s * .9; o.legR.rotation.x = s * .6; }, f = (c, d) => { const hop = Math.sin(d * PI) * 1.75; c.position.y = .14 + hop; c.rotation.x = Math.sin(d * PI) * .12; }; let q = 0, u = 0; const off = tick(m, () => { const d = (u + .5) % 1; f(a, u); f(b, d); arms(HA, u); arms(HB, d); });
          const mid = say(m, 'tudo', 1); mid.catch(() => {}); const print = (x, z, yaw) => { for (const s of [-1, 1]) { S.fm.makeRotationY(yaw); S.fm.setPosition(x + Math.cos(yaw) * .2 * s, .125, z - Math.sin(yaw) * .2 * s); S.foot.setMatrixAt(S.steps++ % 40, S.fm); } S.foot.count = Math.min(40, S.steps); S.foot.instanceMatrix.needsUpdate = true; };
          for (q = 0; q < 6; q++) { const [x0, z0] = pts[q], [x1, z1] = pts[q + 1], yaw = Math.atan2(x1 - x0, z1 - z0); P.yaw = yaw; B.note(220 + q * 30, .9, 'sine', .13, 440 + q * 40); const t0 = C.now; await m.tween(1250, () => { u = Math.min(1, (C.now - t0) / 1.25); P.x = cx + x0 + (x1 - x0) * u; P.z = cz + z0 + (z1 - z0) * u; C.pal.spot.x = P.x - Math.sin(yaw) * 1.9; C.pal.spot.z = P.z - Math.cos(yaw) * 1.9; }); u = 0; print(P.x - cx, P.z - cz, yaw); B.noise(.12, 300, .12); }
          a.rotation.x = b.rotation.x = 0; off(); await mid; C.pal.spot = { x: P.x + 2.05, z: P.z + .4 }; P.yaw = 0; sh.dist = 10; sh.pitch = .55; await say(m, 'tudo', 2); await m.play('wave', 900);
        },
      },
      { // 4. một hành tinh hạ xuống, bé chạy quanh như Mặt Trăng
        id: 'sao', at: [OX, -3.1], icon: '🪐', name: 'Gọi hành tinh xuống', h: 3.1, lines: lines('sao', PL.map(d => [d.v, d.e])),
        async run(m, y) {
          const { P, cx, cz } = start(m), i = pick('sao', 8), D = PL[i], me = S.pl[i], X = cx + OX - .2, Z = cz - 4.8, B = G.BK, sh = { x: X - .1, z: Z, y: 3.0, yaw: -.32, dist: 11, pitch: .2 }, r = [.8, .95, 1, .9, 1.25, 1, 1.05, 1.05][i]; m.shot(sh); C.pal.spot = { x: X - 2.1, z: Z + 1.6 }; await m.walk(X, Z + 1.95); P.yaw = PI; await say(m, 'sao', 0);
          const from = me.b.getWorldPosition(new window.THREE.Vector3()), q = m.prop(p => planet(p, i, r, 18), 0, 0, 0, { shadow: false }), glow = m.prop(p => { for (let k = 0; k < 12; k++) { const e = k * PI / 6; p.cone(Math.cos(e) * r * 1.35, Math.sin(e) * r * 1.35, 0, .09, k % 2 ? .3 : .5, '#ffe58a', { rz: e - PI / 2, seg: 4, flat: 1 }); } }, X, 2.9, Z - .9, { shadow: false, s: .01 }); me.b.visible = false; m.clean(() => { me.b.visible = true; }); tilt(q.g, i);
          tick(m, t => { q.g.children[0].rotation.y = t * .9; glow.g.rotation.z = t * .5; }); B.note(880, 1.6, 'sine', .14, 330); await m.tween(1900, u => { q.g.position.set(from.x + (X - from.x) * u, from.y + (3.04 - from.y) * u, from.z + (Z - from.z) * u); q.g.scale.setScalar(D.r / r + (1 - D.r / r) * u); }); G.sfx('star'); const gl = i === 5 ? 1.5 : 1; await m.tween(500, u => glow.g.scale.setScalar(.01 + u * gl)); await m.say(both(D.v, D.e));
          const go = say(m, 'sao', 1); go.catch(() => {}); const w = 1.5 + D.w * .7, spot = C.pal.spot, turn = rnd(2) ? 1 : -1; P.anim = C.pal.anim = 'run'; const t0 = C.now, T = 2 * PI * 2 / w;
          const off = tick(m, () => { const s = Math.min(1, (C.now - t0) / .5), e = PI / 2 + turn * w * (C.now - t0); P.x = X + Math.cos(e) * 1.95; P.z = Z + Math.sin(e) * 1.95; P.yaw = Math.atan2(-Math.sin(e) * turn, Math.cos(e) * turn); const f = e - turn * PI * .8; spot.x += (X + Math.cos(f) * 1.95 - spot.x) * s; spot.z += (Z + Math.sin(f) * 1.95 - spot.z) * s; C.pal.x = spot.x; C.pal.z = spot.z; C.pal.yaw = Math.atan2(-Math.sin(f) * turn, Math.cos(f) * turn); });
          for (let n = 0; n < 6; n++) { await m.nap(T * 1000 / 6); B.note([523, 587, 659, 784, 880, 1047][n], .3, 'triangle', .13); } off(); P.anim = 'idle'; C.pal.anim = null; P.yaw = PI; await go; G.sfx('win'); const md = medal(i); m.clean(() => md.scale.setScalar(1)); await flip(md, 600, m);
          m.tween(500, u => glow.g.scale.setScalar(1.001 - u)).catch(() => {}); const back = me.b.getWorldPosition(from); await m.tween(1300, u => { me.b.getWorldPosition(back); q.g.position.set(X + (back.x - X) * u, 3.04 + (back.y - 3.04) * u, Z + (back.z - Z) * u); q.g.scale.setScalar(1 - (1 - D.r / r) * u); }); q.remove(); me.b.visible = true; await m.walk(X, Z + 1.95); P.yaw = 0; m.jump(); await m.nap(500);
        },
      },
      { // 5. lái xe thám hiểm nhặt đá, đá lên kệ
        id: 'xe', at: [-3.0, 5.0], icon: '🪨', name: 'Lái xe thám hiểm', h: 2.6, r: 2.6, lines: lines('xe'),
        async run(m, y) {
          const { P, a, b, cx, cz } = start(m), B = G.BK, v = S.v, rv = S.rover, home = () => { rv.position.set(RV.x, .42, RV.z); rv.rotation.y = RV.yaw; }; m.clean(home); m.shot({ x: cx - 7.6, z: cz + 5.6, y: 1.3, yaw: .13, dist: 11, pitch: .46 }); C.pal.spot = { x: cx - 2.9, z: cz + 6.9 }; await m.walk(cx - 3.05, cz + 5.4); P.yaw = -PI / 2;
          const kinds = [pick('rock', 5), pick('rock', 5), pick('rock', 5)], put = mix([[-9.5, 5.3], [-9.3, 6.9], [-7.2, 7.1], [-7.3, 4.75]]).slice(0, 3), rocks = kinds.map((k, i) => m.prop(p => rock(p, k, 1.25), cx + put[i][0], .44, cz + put[i][1], { sr: .4, ry: i }));
          let on = 0; const seat = (o, bx, bz, sz) => { const s = Math.sin(rv.rotation.y), c = Math.cos(rv.rotation.y), X = rv.position.x + s * sz, Z = rv.position.z + c * sz; o.position.set(bx + (cx + X - bx) * on, .14 + .72 * on + Math.sin(on * PI) * 1.3, bz + (cz + Z - bz) * on); if (on > .5) o.rotation.y = rv.rotation.y; };
          tick(m, t => { seat(a, P.x, P.z, .42); seat(b, C.pal.x, C.pal.z, -1.2); if (on >= 1) { a.position.y += Math.sin(t * 13) * .02; rv.position.y = .42 + Math.sin(t * 13) * .02; } }); const talk = say(m, 'xe', 0); talk.catch(() => {}); G.sfx('pop'); P.anim = C.pal.anim = 'sit'; await m.tween(900, u => { on = u; }); await talk;
          const drive = async (x, z, near) => { const x0 = rv.position.x, z0 = rv.position.z, d = Math.hypot(x - x0, z - z0) || 1, k = Math.max(0, d - near) / d, r0 = rv.rotation.y; let r1 = Math.atan2(x - x0, z - z0); r1 = r0 + Math.atan2(Math.sin(r1 - r0), Math.cos(r1 - r0)); B.note(90, .5 + d * .28, 'sawtooth', .05, 130); await m.tween(350 + Math.abs(r1 - r0) * 260, u => { rv.rotation.y = r0 + (r1 - r0) * u; }); if (k > .02) await m.tween(300 + d * k * 330, u => { rv.position.x = x0 + (x - x0) * k * u; rv.position.z = z0 + (z - z0) * k * u; }); };
          for (let i = 0; i < 3; i++) {
            await drive(put[i][0], put[i][1], 1.75); const q = rocks[i], p0 = q.g.position.clone(); B.note(520, .3, 'square', .05, 760);
            await m.tween(700, u => { v.set(-.22 + (i % 2) * .44, .68 + (i > 1 ? .3 : 0), 1.25).applyAxisAngle(rv.up, rv.rotation.y); q.g.position.set(p0.x + (cx + rv.position.x + v.x - p0.x) * u, p0.y + (rv.position.y + .1 + v.y - p0.y) * u + Math.sin(u * PI) * 1.3, p0.z + (cz + rv.position.z + v.z - p0.z) * u); }); G.sfx('pop'); q.in = i; if (i === 0) say(m, 'xe', 1).catch(() => {});
            tick(m, () => { if (q.in < 0) return; v.set(-.22 + (i % 2) * .44, .68 + (i > 1 ? .3 : 0), 1.25).applyAxisAngle(rv.up, rv.rotation.y); q.g.position.set(cx + rv.position.x + v.x, rv.position.y + .1 + v.y, cz + rv.position.z + v.z); });
          }
          await drive(-9.0, 5.9, 0); await drive(-9.6, 5.9, .55); for (let i = 0; i < 3; i++) { const q = rocks[i]; q.in = -1; const n = S.rocks.n == null ? 0 : (S.rocks.n + 1) % 10, [x, h, z] = slot(n), p0 = q.g.position.clone(); await m.tween(620, u => { q.g.position.set(p0.x + (cx + x - p0.x) * u, p0.y + (h + .14 - p0.y) * u + Math.sin(u * PI) * 1.1, p0.z + (cz + z - p0.z) * u); q.g.scale.setScalar(1 - u * .2); }); q.remove(); addRock(kinds[i]); B.note([523, 659, 784][i], .35, 'triangle', .2); }
          P.anim = C.pal.anim = 'cheer'; await say(m, 'xe', 2); P.anim = C.pal.anim = 'sit'; await drive(RV.x, RV.z, 0); const r0 = rv.rotation.y, r1 = r0 + Math.atan2(Math.sin(RV.yaw - r0), Math.cos(RV.yaw - r0)); await m.tween(500, u => { rv.rotation.y = r0 + (r1 - r0) * u; }); await m.tween(800, u => { on = 1 - u; }); P.anim = 'idle'; C.pal.anim = null; await m.nap(300);
        },
      },
      { // 6. tưới cây trong khoang kính, cây lớn lên và ở lại
        id: 'vuon', at: [8.9, 1.2], icon: '🌱', name: 'Tưới vườn vũ trụ', h: 3, lines: lines('vuon', PLANT.map(d => [d.v, d.e])),
        async run(m, y) {
          const { P, cx, cz } = start(m), B = G.BK; let i = S.pots.findIndex(q => q.k < 0); if (i < 0) i = S.next = ((S.next == null ? -1 : S.next) + 1) % 6; const pot = S.pots[i], z = cz + POTZ[i]; let k = pick('cay', 5); if (k === pot.k) k = (k + 1) % 5; lastOf.cay = k;
          const sh = { x: cx + 9.7, z: cz + 2.4, y: 1.8, yaw: -.5, dist: 10.5, pitch: .3 }; m.shot(sh); C.pal.spot = { x: cx + 8, z: cz + .3 }; const talk = say(m, 'vuon', 0); talk.catch(() => {}); await m.walk(cx + 8.8, cz + 4.3); P.yaw = 1.0; B.noise(.7, 900, .14);
          const w = m.prop(p => { p.ball(0, 0, 0, .48, '#2fa4f5', { seg: 12, top: '#9be2ff' }); p.ball(.3, .32, .1, .13, '#8fd8ff', { seg: 7 }); }, cx + 9.9, 1, cz + 5.05, { shadow: false, s: .1 }); glass(w.g, .75); await m.tween(700, u => w.g.scale.setScalar(.1 + .9 * u)); const up = S.on ? 3.4 : 3.1; await w.move(P.x, up - .15, P.z, 600, .6); let held = true; m.clean(() => { S.pane.scale.y = 1; });
          tick(m, t => { if (!held) return; w.g.position.set(P.x, up + Math.sin(t * 7) * .05, P.z); w.g.scale.set(1 + Math.sin(t * 8) * .08, 1 - Math.sin(t * 8) * .08, 1); const r = C.hero.a.rig; r.armL.rotation.x = r.armR.rotation.x = -2.7; }); await talk; sh.x = cx + 10.8; sh.y = 1.9; sh.z = z - .2; sh.dist = 6.8; sh.yaw = -1.02; sh.pitch = .24; C.pal.spot = { x: cx + 8.3, z: z - 3 }; await m.walk(cx + 9.4, z - 1.15); P.yaw = 1.1; B.note(300, .4, 'sine', .08, 200); await m.tween(450, u => { S.pane.scale.y = 1 - u * .97; }); held = false; w.x = P.x; w.z = P.z; w.y0 = up; const top = cx + 11.2; await w.move(top, 2.55, z, 700, .4);
          // nước rơi thành giọt, đèn sáng, cây vươn lên
          const drops = [0, 1, 2, 3, 4, 5].map(n => m.prop(p => p.ball(0, 0, 0, .11, '#6fcaff', { seg: 6, sy: 1.3 }), top + Math.sin(n * 1.05) * .18, 2.5, z + Math.cos(n * 1.05) * .18, { shadow: false })), beam = m.prop(p => p.cyl(0, 0, 0, .55, 2.5, '#ffe9a8', { r2: .16, seg: 14, open: true, flat: 1 }), top, 1.2, z, { shadow: false }); glass(beam.g, .45); B.noise(.9, 2400, .1); await m.tween(900, u => { w.g.scale.setScalar(Math.max(.01, 1 - u)); drops.forEach((q, n) => { const s = (u * 2.2 + n / 6) % 1; q.g.position.y = 2.6 - s * 1.25; }); }); drops.forEach(q => q.remove()); w.remove();
          drop(pot.g); pot.k = k; pot.g = make(PLANT[k].f, 11.2, 1.22, POTZ[i]); const nu = pot.g; nu.scale.setScalar(.05); m.clean(() => { nu.scale.setScalar(1.25); nu.rotation.x = 0; }); B.note(262, 1.8, 'triangle', .16, 1047); const fact = say(m, 'vuon', 1); fact.catch(() => {}); await m.tween(2400, u => { nu.scale.set(.05 + 1.2 * u, .05 + 1.6 * u * (1 - u * .25), .05 + 1.2 * u); nu.rotation.x = Math.sin(u * 14) * .08 * (1 - u); }); nu.scale.setScalar(1.25); G.sfx('star'); await fact; m.jump(); await m.nap(300); P.yaw = 0; P.anim = C.pal.anim = 'cheer'; await m.say(both(PLANT[k].v, PLANT[k].e)); P.anim = 'idle'; C.pal.anim = null; await m.tween(400, u => { beam.g.scale.set(1.001 - u, 1, 1.001 - u); S.pane.scale.y = .03 + u * .97; }); await m.walk(cx + 8.9, cz + 1.2);
        },
      },
    ],
  });
})();


// ===== Trong nhà: TRONG ĐOÀN TÀU ở Nhà Ga. Bên phải là phòng lái, còn lại là toa khách, quầy ăn, giường nằm, giá hành lý =====
// Phong cảnh trôi: tường sau của khung ở z -8; mình dựng thêm vách tàu có cửa sổ ở z -6.4, giữa hai lớp là khe 1.3 m chứa trời, núi, đồng, cây, nhà, sông.
// Mọi thứ trong khe chạy theo MỘT quãng đường S.d (tàu đi sang phải nên cảnh trôi sang trái). S.vT là tốc độ muốn tới, S.v là tốc độ đang chạy.
// Mọi vật trôi (cây, nhà, cầu, tà vẹt, mây, sông, đèn hầm) gộp thành hai lưới, trôi ngay trong shader (cuon) và bị cắt ở hai mép phòng nên không lòi ra ngoài.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN, abs = Math.abs;
  const both = (v, e) => (G.KID === 'bean' ? EN(e) : v), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = l => l[Math.floor(Math.random() * l.length)];
  const RED = '#ee4b40', NAVY = '#34406b', GOLD = '#ffcf3f', CREAM = '#fff6e2', TEAL = '#2fa39f', MINT = '#8fdcc4', CORAL = '#ff8f70', WOOD = '#b9774a', DARK = '#8a5534', STEEL = '#aebbd0', BUTTER = '#ffe6b0', INK = '#2b2140', COPPER = '#e08a4f';
  const F = -6.4, SILL = 1.95, TOP = 5.2, WIN = [[-11.15, 2.5], [-6.1, 3.6], [-1.6, 3.6], [3.4, 3.9], [9.6, 4.6]];
  // v: tốc độ; night: 0 ngày, 1 đêm; ham: đường hầm { d0, len }; lit: đèn trần; ga: góc cần ga; red: đèn tín hiệu; loaded: hành lý đã lên giá; tickets: số vé trên bảng
  const S = { v: 3.2, vT: 3.2, d: 0, night: 0, nightT: 0, ham: null, dark: 0, ga: 0, gaT: 0, sig: 'xanh', sigK: 0, cord: 0, loaded: false, tickets: 1, bow: 0, chug: 0, beat: 0 }, R = {};

  // ---- hình nhẹ dùng riêng
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const face = (p, x, y, z, r, color, n = 12, o = {}) => p.raw(own('dia' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r * (o.sy || 1), 1, color, { flat: 1, ...o });
  const card = (p, x, y, z, w, h, color, o = {}) => p.raw(own('the', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, color, { flat: 1, ...o });
  const dot = (p, x, y, z, r, color, o = {}) => p.raw(r < .31 ? own('hat5', T => new T.SphereGeometry(1, 5, 3)) : own('hat', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o);
  const bead = (p, x, y, z, r, color, o = {}) => p.raw(own('cuom', T => new T.SphereGeometry(1, 8, 5)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o);
  const hoop = (p, x, y, z, r, k, color, o = {}) => p.raw(own('vong' + (k / r).toFixed(2), T => new T.TorusGeometry(1, k / r, 3, 10)), x, y, z, r, r, r, color, o);
  // Cọ nhẹ: bỏ mọi tam giác quay lưng về TẤT CẢ các chỗ máy quay có thể đứng (EYE: lúc đi dạo, và từng góc quay trong các trò). Còn chừng một nửa mà nhìn y như cũ.
  // Thêm góc quay mới lệch hẳn các góc này thì thêm vào EYE. lech: chừa dư cho phần sẽ xoay khi chạy; 2 là giữ hết.
  const EYE = [[-6, 12.5, 19], [6, 12.5, 19], [-6.5, 10, 17], [6.5, 10, 17], [0, 14, 24], [0, 7.5, 15.5], [5.2, 3.9, 7.4], [10.6, 4, 3.5], [7.7, 3.9, 1.8], [2.2, 3.9, 14.6], [-6.5, 4.8, 13.2], [4.8, 3.2, 9.7], [-1.6, 4.3, 3.7], [3.6, 4, 2.3], [-7.6, 4.6, 13.4], [-5.5, 4.1, 3.6], [-5.3, 3, 0], [-6.8, 5, 5.2]];
  const light = (p, ox = 0, oy = 0, oz = 0, lech = .02) => {
    const T = window.THREE, P0 = C.Paint.prototype, A = new T.Vector3(), B = new T.Vector3(), D = new T.Vector3(), U = new T.Vector3(), E = new T.Vector3(); p.lech = lech;
    p.raw = function (g, x, y, z, sx, sy, sz, color, o = {}) {
      const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(sx, sy, sz)).premultiply(p.M), a = g.attributes.position, I = g.index, n = I ? I.count : a.count, keep = [];
      for (let i = 0; i < n; i += 3) {
        const v = [0, 1, 2].map(k => (I ? I.getX(i + k) : i + k)); A.fromBufferAttribute(a, v[0]).applyMatrix4(m); B.fromBufferAttribute(a, v[1]).applyMatrix4(m).sub(A); D.fromBufferAttribute(a, v[2]).applyMatrix4(m).sub(A); U.crossVectors(B, D); const s = U.length(); if (s < 1e-7) continue; U.multiplyScalar(1 / s);
        if (p.lech > 1 || EYE.some(e => U.dot(E.set(e[0] - ox - A.x, e[1] - oy - A.y, e[2] - oz - A.z).normalize()) > -p.lech)) keep.push(...v);
      }
      if (!keep.length) return p; const h = new T.BufferGeometry(); h.setAttribute('position', a); h.setAttribute('normal', g.attributes.normal); h.setIndex(keep); g.boundingBox || g.computeBoundingBox(); h.boundingBox = g.boundingBox; return P0.raw.call(p, h, x, y, z, sx, sy, sz, color, o);
    };
    p.slab = (x, z, w, d, c, y = .05, o = {}) => p.raw(own('san', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ...o });
    p.disc = (x, z, r, c, y = .06, o = {}) => p.raw(own('mat' + (o.seg || 24), T => new T.CircleGeometry(1, o.seg || 24).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...o });
    p.soft = (x, y, z, w, h, d, c, o = {}) => p.at(x, y, z, o.ry || 0, () => { const b = Math.min(o.b || .2, w / 2.5, h / 2.5, d / 2.5); if (o.solid) p.solid(0, 0, w, d); p.box(0, 0, 0, w, h - b, d, c); p.raw(own(`vat${[w / b, d / b].map(v => v.toFixed(1)).join('_')}`, T => { const g = new T.CylinderGeometry(1, 1, 1, 4, 1).rotateY(PI / 4).translate(0, .5, 0).toNonIndexed(), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i) > .5; a.setX(i, Math.sign(a.getX(i)) * (.5 - (t ? b / w : 0))); a.setZ(i, Math.sign(a.getZ(i)) * (.5 - (t ? b / d : 0))); } g.computeVertexNormals(); return g; }), 0, h - b, 0, w, b, d, c, { flat: 1 }); });
    p.part = (x, y, z, f, tick) => P0.part.call(p, x, y, z, q => f(light(q, ox + x, oy + y, oz + z, p.lech)), tick); return p;
  };
  // phần con nằm trong một phần cử động của phòng: R[k].g là nhóm 3D (cả phòng chỉ được 6 phần cử động)
  const sub = (q, k, x, y, z, f) => { q.part(x, y, z, f); R[k] = q.parts[q.parts.length - 1]; return R[k]; };
  // dải đồi núi: hàng đỉnh trên đổi độ cao theo quãng đường, nên chạy mãi không hết và không lòi ra ngoài
  const N = 38, WIDE = 27;
  const strip = (q, k, z, color, top) => sub(q, k, 0, 0, z, a => a.raw(own('dai', T => new T.PlaneGeometry(1, 1, N, 1)), 0, 0, 0, WIDE, 1, 1, color, { flat: 1, top }));
  const wave = (k, low, f) => { const a = R[k].g.children[0].geometry.attributes.position; for (let i = 0; i <= N; i++) { const y = f(i / N * WIDE - WIDE / 2); a.setY(i, Math.max(y, low)); a.setY(i + N + 1, low); } a.needsUpdate = true; };
  const tri = u => 1 - abs(((u % 1) + 1) % 1 * 2 - 1);
  const NUI = u => 2.7 + tri(u / 9.7) * 1.55 + tri(u / 6.1 + .3) * .75 + sin(u * 2.1) * .07, DOI = u => 2.5 + sin(u * .42) * .32 + sin(u * .93 + 1) * .16, DONG = u => 2.02 + sin(u * .5) * .08;

  // ---- cảnh vật ngoài cửa sổ: [vị trí trên đường, z, hình]; đường dài LOOP mét rồi lặp lại
  const nua = (q, x, y, z, r, c, o = {}) => q.raw(own('nua', T => new T.SphereGeometry(1, 5, 4, 0, PI)), x, y, z, r, r * (o.sy || 1), r * (o.sz || .3), c, o);      // nửa quả cầu trước
  const tam = (q, x, y, z, w, h, c, o = {}) => q.raw(own('tam', T => { const g = new T.BufferGeometry().setFromPoints([[-1, 0, 0], [1, 0, 0], [0, 1, 0]].map(a => new T.Vector3(...a))); g.setIndex([0, 1, 2]); g.computeVertexNormals(); return g; }), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const tree = (q, c, s = 1) => { card(q, 0, 0, 0, .24 * s, .9 * s, '#8a5a34'); nua(q, .48 * s, 1.1 * s, 0, .46 * s, c); nua(q, -.48 * s, 1.15 * s, 0, .48 * s, c); nua(q, 0, 1.5 * s, .03, .72 * s, c); };
  const pine = (q, s = 1) => { card(q, 0, 0, 0, .2, .5, '#8a5a34'); for (let i = 0; i < 3; i++) { const y = (.35 + i * .55) * s, w = (.78 - i * .17) * s; tam(q, 0, y, i * .02 + .01, w, 1.02 * s, ['#2f9a5b', '#3aa865', '#4ab872'][i]); tam(q, w * .3, y, i * .02 + .02, w * .7, 1.02 * s * .8, ['#288a50', '#339c5b', '#42ad69'][i]); } };
  const home = (q, wall, roof) => { q.box(0, 0, 0, 1.9, 1.05, .3, wall); q.roof(0, 1.05, 0, .5, .7, 2.35, roof, { ry: PI / 2 }); card(q, -.5, 0, .16, .4, .75, '#8a5534'); for (const x of [.1, .62]) { card(q, x, .36, .16, .38, .42, '#fff6e2'); card(q, x, .41, .17, .28, .32, '#7fcdf5'); } card(q, .6, 1.35, .1, .24, .6, '#c95a45'); };
  const pole = q => { card(q, 0, -.4, 0, .13, 3.35, '#9a6a44'); card(q, 0, 2.6, .01, .95, .1, '#80552f'); for (const s of [-1, 1]) face(q, s * .4, 2.75, .02, .07, '#ffffff', 6); };
  const buffalo = q => { nua(q, 0, .58, 0, .55, '#6b6480', { sy: .66, sz: .3 }); nua(q, -.58, .76, .05, .25, '#6b6480'); face(q, -.7, .66, .14, .13, '#a79fb8', 8); face(q, -.6, .84, .14, .035, INK, 5); for (const s of [-1, 1]) tam(q, -.56 + s * .16, .92, .08, .06, .34, CREAM, { rz: -s * .8 }); for (const x of [-.36, -.18, .2, .38]) card(q, x, 0, .02, .13, .4, '#56506c'); face(q, .12, 1.02, .02, .14, '#ffffff', 8); face(q, .02, 1.13, .03, .08, '#ffffff', 7); };
  const farmer = q => { q.cyl(0, .3, 0, .22, .6, '#4db8f0', { seg: 6, r2: .14, open: 1 }); card(q, -.08, 0, .02, .1, .32, NAVY); card(q, .08, 0, .02, .1, .32, NAVY); card(q, .24, .55, .05, .09, .55, '#ffdcb8', { rz: -.7 }); nua(q, 0, 1.02, 0, .19, '#ffdcb8', { sz: 1 }); face(q, -.06, 1.03, .2, .025, INK, 5); face(q, .06, 1.03, .2, .025, INK, 5); q.cone(0, 1.1, .03, .36, .26, '#f0cf7a', { seg: 8, open: 1 }); };
  const boat = q => { card(q, 0, .02, .05, 1.2, .24, WOOD); tam(q, -.6, .02, .04, .4, .4, WOOD, { rz: .5 }); tam(q, .6, .02, .04, .4, .4, WOOD, { rz: -.5 }); card(q, 0, .2, 0, .06, 1.5, DARK); tam(q, .3, .4, .03, .45, 1.2, '#fffaf0'); tam(q, -.2, .5, .03, .28, .85, '#ff8f70'); };
  const truss = q => { card(q, 0, 0, .05, 2.72, .18, RED); card(q, 0, 2.2, .05, 2.72, .15, RED); card(q, -1.36, 0, .06, .17, 2.35, '#d63c33'); for (const s of [-1, 1]) card(q, s * .66, .05, .03, .11, 2.5, CORAL, { rz: s * .53 }); };
  const LOOP = 78, TH = [
    [2, -7.2, q => tree(q, '#5cc255')], [4.6, -7.35, q => home(q, '#ffe6b0', '#e8604c')], [7.4, -7.3, q => home(q, '#ffd3dc', '#c9653f')], [9.7, -7.2, q => tree(q, '#7ed36c', .85)], [13, -7.15, farmer], [14.8, -7.2, buffalo],
    [19, -7.25, q => pine(q, 1.1)], [20.6, -7.3, q => pine(q, .85)], [23, -7.25, q => pine(q, 1.2)], [25.6, -7.2, q => tree(q, '#ff9fc0', .95)], [27.6, -7.25, q => tree(q, '#ffb3cd', .8)],
    [41, -7.15, boat], [57, -7.3, q => home(q, '#d6f0ff', '#2fa39f')], [59.6, -7.2, q => tree(q, '#5cc255', 1.1)], [70, -7.2, q => tree(q, '#ffc23d', .9)], [74, -7.35, q => home(q, '#fff6e2', '#7a8fe0')],
    ...[11, 17, 30, 53, 66].map(x => [x, -6.96, pole]), ...[0, 1, 2, 3, 4].map(i => [36 + i * 2.72, -6.9, truss])];

  const scenery = q => {
    sub(q, 'sky', 0, 0, -7.96, a => { a.box(0, 0, 0, 27, 6.45, .02, '#eafaff', { top: '#6cc8f7', flat: 1 }); a.box(0, 1.2, .61, 27, .55, 1.25, '#a5d860', { flat: 1 }); a.box(0, 1.24, .98, 27, .55, .5, '#d9c6a4', { flat: 1 }); });      // trời và dải đất sát tàu
    sub(q, 'sun', 6.6, 4.35, -7.92, a => { face(a, 0, 0, 0, .62, '#ffe98a', 14); face(a, 0, 0, .01, .46, '#ffd23f', 12); });
    sub(q, 'moon', 0, 0, -7.92, a => { for (const x of [-6.8, 8.5]) a.raw(own('khuyet', T => { const P = [], I = [], n = 10; for (let i = 0; i <= n; i++) { const u = i / n, b = .4266 + .92 + u * (2 * PI - 1.84), c = .4266 + 1.394 + u * (2 * PI - 2.788); P.push(new T.Vector3(cos(b) * .52, sin(b) * .52, 0), new T.Vector3(.22 + cos(c) * .42, .1 + sin(c) * .42, 0)); if (i) I.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i, 2 * i + 1, 2 * i - 1); } const g = new T.BufferGeometry().setFromPoints(P); g.setIndex(I); g.computeVertexNormals(); return g; }), x, 4.35, 0, 1, 1, 1, '#fff8d2', { flat: 1 }); for (let i = 0; i < 28; i++) card(a, -12.8 + i * .95, 3.2 + ((i * 47) % 20) / 10, .005, .08 + (i % 4) * .03, .08 + (i % 4) * .03, '#ffffff', { rz: PI / 4 }); });
    sub(q, 'bow', 0, 0, -7.86, a => ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, i) => a.raw(own('cung' + i, T => new T.RingGeometry(3.4 - i * .16, 3.56 - i * .16, 9, 1, 0, PI)), 0, 1.7, 0, 1.2, 1, 1, c, { flat: 1 })));
    strip(q, 'nui', -7.8, '#a9b8ea', '#8296dd'); strip(q, 'tuyet', -7.79, '#ffffff'); strip(q, 'doi', -7.68, '#8fdc84', '#6cc969'); strip(q, 'dong', -7.55, '#d3ec7c', '#b5df62');
    // hai lưới trôi. neo của mỗi đỉnh: [chỗ đứng trên đường, đường dài bao nhiêu thì lặp (0: đứng yên), biên lắc, tốc độ lắc; -1: mây, -2: đèn trong hầm]
    const trai = (a, neo, f) => { const n = a.P.length / 3; f(a); a.neo = a.neo || []; for (let i = n; i < a.P.length / 3; i++) a.neo.push(...neo); };
    sub(q, 'th', 0, 0, 0, a => {
      TH.forEach(([x, z, f]) => trai(a, [x, LOOP, f === farmer ? .12 : f === boat ? .05 : 0, f === farmer ? 5 : 1.6], b => b.at(0, z < -7 ? 1.74 : 1.8, z, 0, f)));
      for (let i = 0; i < 25; i++) trai(a, [i * 1.04, 26, 0, 0], b => b.slab(0, -6.98, .3, .5, WOOD, 1.8)); trai(a, [0, 0, 0, 0], b => { for (const z of [-7.12, -6.84]) b.box(0, 1.82, z, 27, .07, .05, STEEL); });
    });
    sub(q, 'phang', 0, 0, 0, a => {
      trai(a, [41.4, LOOP, 0, 0], b => { b.box(0, 1.5, -7.3, 15, .305, 1.1, '#5cc3f2', { flat: 1 }); card(b, 0, 1.78, -7.5, 15, .42, '#5cc3f2', { top: '#9be0ff' }); for (let i = 0; i < 9; i++) card(b, -6.4 + i * 1.6, 1.86 + (i % 3) * .09, -7.48, .6, .035, '#ffffff'); });
      for (let i = 0; i < 4; i++) trai(a, [i * 8, 32, 0, -1], b => { for (const [x, y, r] of [[-.55, 0, .26], [0, .1, .4], [.55, 0, .3], [.15, -.08, .36]]) face(b, x, y + 4.35 + (i * 37 % 5) * .13, -7.88 + x * .02, r, '#ffffff', 8); });
      for (let i = 0; i < 10; i++) trai(a, [i * 2.6, 26, 0, -2], b => { face(b, 0, 4.1, -6.76, .3, '#8d7a72', 6); face(b, 0, 4.1, -6.75, .18, '#ffe58a', 6); });
    });
    // đường hầm: tấm tối co giãn theo mép hầm, vòm đá ở hai đầu, đèn hầm lướt qua
    sub(q, 'ham', 0, 0, -6.79, a => a.raw(own('hop', T => new T.PlaneGeometry(1, 1).translate(.5, .5, 0)), 0, 1.2, 0, 1, 5.2, 1, '#3d3866', { top: '#55508a', flat: 1 }));
    for (const k of ['cua1', 'cua2']) sub(q, k, 0, 0, -6.77, a => { for (let i = 0; i < 7; i++) card(a, 0, 1.2 + i * .72, 0, 1.1 + (i % 2) * .3, .72, i % 2 ? '#b9a893' : '#cdbda6'); });
  };
  let sm = null;                                                       // vật liệu riêng của cảnh, để tối đi khi đêm về
  const U = { uD: { value: 0 }, uE: { value: 0 }, uT: { value: 0 }, uN: { value: 0 }, uA: { value: 0 }, uB: { value: 0 } };      // quãng đường, quãng mây, giây, đêm, hai mép hầm
  const cuon = m => { m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = 'attribute vec4 neo; uniform float uD, uE, uT, uN, uA, uB; varying vec3 vX;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float lac = neo.w > 0. ? neo.z * sin(uT * neo.w) : 0., cho = neo.y > 0. ? mod(neo.x - (neo.w == -1. ? uE : uD) + neo.y * .5, neo.y) - neo.y * .5 : neo.x; vec2 q = transformed.xy - vec2(0., 1.76);
      transformed.xy = vec2(q.x * cos(lac) - q.y * sin(lac) + cho, q.x * sin(lac) + q.y * cos(lac) + 1.76 - (neo.w == -1. ? uN * 50. : 0.)); vX = vec3(transformed.x, neo.w == -2. ? uA : -13., neo.w == -2. ? uB : 13.);`);
    s.fragmentShader = 'varying vec3 vX;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if (vX.x < vX.y || vX.x > vX.z) discard;');
  }; return m; };
  const LAM = [-8.5, -3.85, .85, 7.2, 12.3], FAR = [];                 // năm đèn trần; vật chạy tới trong kính trước: [đỉnh đầu, đỉnh cuối, x, cỡ]
  const mats = () => {
    const T = window.THREE, B = o => new T.MeshBasicMaterial({ vertexColors: true, ...o }); sm = { of: R.sky.g, flat: B(), troi: cuon(B()), solid: cuon(new T.MeshLambertMaterial({ vertexColors: true })), glow: B(), halo: B({ transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }), day: new T.Color('#ffffff'), dusk: new T.Color('#4a5aa8') };
    sm.halo.onBeforeCompile = s => { s.vertexShader = 'varying vec2 vQ;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vQ = (position.xy + vec2(0., .8)) / 1.7;'); s.fragmentShader = 'varying vec2 vQ;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= pow(max(0., 1. - length(vQ)), 2.);'); };      // quầng sáng mờ dần ra mép
    for (const [k, a] of Object.entries(R)) { const h = a.g && a.g.children[0]; if (!h || !h.isMesh) continue; const m = k === 'th' ? sm.solid : k === 'phang' ? sm.troi : /^(sky|sun|bow|nui|tuyet|doi|dong)/.test(k) ? sm.flat : /^(moon|ham|bulb|lua|sigx|sigd|fsky)/.test(k) ? sm.glow : k === 'halo' ? sm.halo : null; if (m) { h.material = m; h.frustumCulled = /^(lua|sig|fsky)/.test(k); } }
    for (const k of ['th', 'phang']) R[k].g.children[0].geometry.setAttribute('neo', new T.Float32BufferAttribute(R[k].q.neo, 4));
    for (const k of ['lam', 'bulb', 'halo']) { const g = R[k].g, h = g.children[0], n = new T.InstancedMesh(h.geometry, h.material, LAM.length); n.frustumCulled = false; g.remove(h); g.add(n); }      // năm đèn giống nhau: vẽ một lượt
    const w = R.duong.g.children[0].geometry; w.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 3); sm.goc = w.attributes.position.array.slice(); sm.o = new T.Object3D();
  };
  const mod = (a, n) => ((a % n) + n) % n, at = (k, x, show = true) => { const g = R[k].g; g.visible = show; g.position.x = x; };
  const move = (now, dt) => {                                          // chạy mỗi hình khi bé ở trong phòng
    if (!sm || sm.of !== R.sky.g) mats(); dt = Math.min(dt, .1); S.v += clamp(S.vT - S.v, -dt * 3.6, dt * 3.2); S.d += S.v * dt; const d = S.d, V = S.v / 9; S.ga += (S.gaT - S.ga) * Math.min(1, dt * 5); S.night += clamp(S.nightT - S.night, -dt * .6, dt * .6);
    sm.flat.color.copy(sm.day).lerp(sm.dusk, S.night); sm.solid.color.copy(sm.flat.color); sm.troi.color.copy(sm.flat.color); U.uD.value = mod(d, LOOP); U.uE.value = mod(d * .05 + now * .06, 32); U.uT.value = mod(now, 400 * PI); U.uN.value = S.night < .5 ? 0 : 1;
    const hi = u => NUI(u + d * .09); wave('nui', 1.5, hi); wave('tuyet', 1.5, hi); { const a = R.tuyet.g.children[0].geometry.attributes.position; for (let i = 0; i <= N; i++) { const y = a.getY(i), low = 4.05 + sin((i / N * WIDE + d * .09) * 5) * .09; a.setY(i + N + 1, Math.min(y, low)); } }
    wave('doi', 1.5, u => DOI(u + d * .3)); wave('dong', 1.5, u => DONG(u + d * .65));
    at('sun', 6.6, S.night < .75); R.sun.g.position.y = 4.35 - S.night * 2.6; R.moon.g.visible = S.night > .55; R.bow.g.visible = S.bow > .02; R.bow.g.scale.set(1, Math.max(.01, S.bow), 1); R.bow.g.position.set(-1.6, 1.7 * (1 - S.bow), -7.86);
    // hầm: a là mép trước, b là mép sau; tấm tối chỉ phủ phần nằm trong khe
    let k = 0; if (S.ham) { const a = 14 - (d - S.ham.d0), b = a + S.ham.len, x0 = clamp(a, -13.3, 13.3), x1 = clamp(b, -13.3, 13.3); R.ham.g.visible = x1 > x0; U.uA.value = x0; U.uB.value = x1; R.ham.g.position.x = x0; R.ham.g.scale.x = Math.max(.001, x1 - x0); k = (x1 - x0) / 26.6; at('cua1', a, abs(a) < 12.8); at('cua2', b, abs(b) < 12.8); if (b < -14) S.ham = null; } else { for (const n of ['ham', 'cua1', 'cua2']) R[n].g.visible = false; U.uA.value = U.uB.value = 99; }
    S.dark = Math.max(k * k, S.night * .9); if (S.lamp) { const L = C.lights, q = S.dark; L.hemi.intensity = S.lamp[0] * (1 - q * .5); L.sun.intensity = S.lamp[1] * (1 - q * .72); } sm.halo.opacity = S.dark; R.halo.g.visible = S.dark > .02;
    // rung nhẹ cả phòng, tiếng bánh xe chỉ khi đang chơi
    const me = C.rooms.r_train; if (me && me.g) me.g.position.y = .14 + (S.v > .3 ? sin(now * 19) * .012 * V + abs(sin(d * .7)) * .015 * V : 0);
    if (S.chug && S.v > .4 && d - S.beat > 1.5) { S.beat = d; const soft = G.isSpeaking() ? .35 : 1; if (G.BK) G.BK.noise(.12, 700 + S.v * 60, .1 * soft); }
  };
  const tutu = (n = 2) => { for (let i = 0; i < n; i++) setTimeout(() => { if (!C.in || !G.BK) return; [392, 494, 587].forEach(f => G.BK.note(f, i === n - 1 ? .75 : .32, 'triangle', .13, f * .97)); G.BK.noise(.35, 2200, .05); }, i * 420); };

  // ---- đồ trong toa
  const suitcase = (p, x, y, z, w, h, d, c, c2 = '#7a4a2c') => p.at(x, y, z, PI / 2, q => { q.soft(0, 0, 0, w, h, d, c, { b: .1 }); for (const s of [-1, 1]) q.box(s * w * .28, -.01, 0, .13, h + .03, d + .04, c2); q.box(0, h, 0, w * .32, .12, .1, c2); for (const s of [-1, 1]) q.box(s * w * .28, h * .5, d / 2 + .02, .2, .16, .05, GOLD); });
  const bag = (p, x, y, z, c) => p.at(x, y, z, PI / 2, q => { q.soft(0, 0, 0, 1.15, .72, .62, c, { b: .2 }); q.box(0, .1, .3, .6, .4, .08, CREAM); hoop(q, 0, .72, 0, .24, .05, NAVY); });
  // thú bông ngồi ghế (ba bạn ở toa ngoài phố)
  const plush = (p, x, y, z, ry, fur, shirt, ears) => p.at(x, y, z, ry, q => { q.cyl(0, 0, 0, .42, .72, shirt, { r2: .28, seg: 8, open: 1 }); bead(q, 0, 1.05, 0, .47, fur); bead(q, 0, .94, .38, .17, '#fff3df', { sy: .75 }); dot(q, 0, 1.01, .53, .06, INK); for (const s of [-1, 1]) { dot(q, s * .17, 1.14, .43, .07, INK); dot(q, s * .46, .5, .16, .14, fur, { sy: 1.6, rz: -s * .6 }); dot(q, s * .2, .06, .45, .17, fur); ears(q, s); } });
  const curtain = (p, x, w, c) => { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.cyl(x + s * (w / 2 + .1 - i * .17), SILL + .15, F + .16, .1, TOP - SILL - .1, i % 2 ? '#ffb39c' : c, { seg: 6, r2: .13, open: 1 }); p.box(x + s * (w / 2 - .06), 3, F + .2, .56, .13, .3, GOLD); } p.box(x, TOP + .02, F + .2, w + .8, .1, .12, GOLD); };
  const gauge = (p, x, y, z, r, ry, c = CREAM) => p.at(x, y, z, ry, q => { q.cyl(0, 0, -.08, r * 1.16, .12, GOLD, { rx: PI / 2, seg: 14 }); face(q, 0, 0, .05, r, c, 14); for (let i = 0; i < 6; i++) { const a = -1.9 + i * .76; card(q, sin(a) * r * .8, cos(a) * r * .8 - .03, .06, r * .1, r * .18, i > 4 ? RED : NAVY, { rz: -a }); } });
  const seat = (p, x, s) => {                                          // ghế nệm quay mặt về phía -s
    p.box(x, 0, F + 1.2, 1.2, .42, 2.1, DARK); p.soft(x - s * .05, .4, F + 1.2, 1.3, .42, 2.15, CORAL, { b: .14 }); };
  const back = (p, x, w) => { p.soft(x, .4, F + 1.2, w, 2.25, 2.2, '#f0705a', { b: .16 }); p.box(x, 2.05, F + 1.2, w + .06, .52, 1.7, CREAM); p.box(x, 0, F + 1.2, w - .1, .5, 2.1, DARK); };
  const stick = (p, x, y, z, h, c = GOLD, r = .06, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 6, open: 1, ...o });

  const TIX = ['#ffd97a', '#ff9fc4', '#8fd3ff', '#b7ec9c', '#cdb4ff', '#ffb98a'];
  // vé: ba kiểu lỗ bấm, tròn, sao, tim
  const hole = (q, k, x, y, r) => { if (k === 1) for (let i = 0; i < 2; i++) q.raw(own('sao', T => new T.CircleGeometry(1, 3)), x, y, 0, r * 1.15, r * 1.15, 1, NAVY, { flat: 1, rz: PI / 2 + i * PI }); else if (k === 2) { for (const s of [-1, 1]) face(q, x + s * r * .42, y + r * .25, 0, r * .56, NAVY, 7); q.raw(own('sao', T => new T.CircleGeometry(1, 3)), x, y - r * .18, .001, r * 1.02, r * .95, 1, NAVY, { flat: 1, rz: -PI / 2 }); } else face(q, x, y, 0, r * .8, NAVY, 8); };
  const ticket = (q, w, c, k, holes) => { const h = w * .56; if (w > 1) q.box(0, 0, 0, w, h, .06, c); else card(q, 0, 0, .03, w, h, c); card(q, 0, h * .06, .04, w * .92, h * .88, CREAM); card(q, 0, h * .68, .045, w * .92, h * .26, c); for (let i = 0; i < 3; i++) card(q, -w * .28 + i * w * .12, h * .74, .05, w * .08, h * .1, NAVY); face(q, w * .3, h * .81, .05, h * .09, RED, 10); if (holes) for (let i = 0; i < 3; i++) q.at((i - 1) * w * .27, h * .36, .05, 0, a => hole(a, k, 0, 0, h * .15)); };

  const V0 = [[-8.66, .56, 4.55], [-7.8, .56, 4.55], [-7.05, .56, 4.55], [-7.05, 1.29, 4.55]], V1 = [[-12.15, .32, 1.95], [-12.15, .32, 4.05], [-12.15, 2.12, 1.95], [-12.15, 2.12, 4.05]];   // chỗ hành lý trên xe đẩy, trên giá

  function build(p) {
    light(p);
    // ---- vách tàu có cửa sổ, che khe phong cảnh
    p.solid(0, -7.2, 27, 1.7); p.box(0, 0, F - .15, 26, SILL, .3, TEAL); p.box(0, TOP, F - .15, 26, 6.5 - TOP, .3, CREAM); p.box(0, 6.42, -7.4, 27, .16, 2.3, CORAL); p.box(0, SILL - .14, F + .06, 26, .14, .3, WOOD); p.box(0, 0, F + .04, 26, .35, .1, DARK); p.box(0, TOP + .02, F + .03, 26, .1, .08, GOLD);
    let x0 = -13; for (const [x, w] of [...WIN, [13.4, .8]]) { const a = x - w / 2; p.box((x0 + a) / 2, SILL, F - .15, a - x0, TOP - SILL, .3, CREAM); x0 = x + w / 2; }
    for (const [x, w] of WIN) { for (const s of [-1, 1]) p.box(x + s * (w / 2 - .06), SILL, F - .1, .16, TOP - SILL, .36, '#ffffff'); card(p, x, 4.55, F - .1, w, .09, '#ffffff'); if (x > -10) card(p, x, 4.55, F - .1, .09, TOP - 4.55, '#ffffff'); if (x < 2 && x > -10) curtain(p, x, w, CORAL); }
    for (let i = 0; i < 20; i++) card(p, -12.4 + i * 1.02, .5, F + .03, .78, 1.1, '#3bb5b0');
    // hai tường bên ốp gỗ
    for (const s of [-1, 1]) { p.box(s * 12.96, 0, 0, .1, 1.75, 15.9, s < 0 ? TEAL : NAVY); p.box(s * 12.92, 1.75, 0, .16, .12, 15.9, GOLD); p.box(s * 12.92, 0, 0, .16, .35, 15.9, DARK); }
    for (const s of [-1, 1]) { p.box(s * 12.99, 1.87, 0, .04, 4.6, 15.9, '#ffdca2'); p.box(s * 12.92, 6.2, 0, .16, .14, 15.9, GOLD); for (const z of s < 0 ? [-6.2, .55, 5.3, 7.6] : [-6.2, 5.3, 7.6]) p.box(s * 12.9, 1.87, z, .18, 4.4, .26, WOOD); }
    p.at(-12.95, 2.35, 6.45, PI / 2, q => { q.box(0, 0, 0, 1.7, 2.5, .06, GOLD); card(q, 0, .1, .07, 1.5, 2.3, '#ffe9c4', { top: '#8fd9ff' }); tam(q, -.2, .75, .08, .5, 1, '#6cc969'); tam(q, .3, .75, .085, .42, .75, '#4aa84e'); card(q, 0, .1, .09, 1.5, .68, '#5cc3f2'); face(q, .4, 1.95, .08, .22, GOLD, 12); q.at(0, .5, .1, 0, a => { card(a, -.2, 0, 0, .8, .32, RED); card(a, .32, 0, 0, .3, .5, NAVY); card(a, -.45, .3, 0, .12, .25, GOLD); for (const x of [-.45, -.1, .3]) face(a, x, 0, .01, .1, INK, 8); }); });
    p.at(-12.95, 4.55, -3.4, PI / 2, q => { q.box(0, 0, 0, 2.6, 1.35, .06, GOLD); card(q, 0, .1, .07, 2.4, 1.15, '#2f3f86', { top: '#5b6fc4' }); face(q, .7, .85, .08, .22, '#fff3b8', 12); tam(q, -.6, .1, .08, .6, .6, '#22306b'); tam(q, .1, .1, .085, .5, .45, '#293a7c'); for (let i = 0; i < 6; i++) face(q, -1 + i * .36, .8 + (i % 3) * .12, .08, .03, '#ffffff', 4); });
    p.part(0, 0, 0, scenery, (g, t, dt) => move(t, dt));
    // ---- sàn: thảm dài toa khách, sàn thép phòng lái, vạch vàng mép tàu
    p.slab(-3.4, -.6, 19, 3, '#d8463d', .05); for (const z of [-1.95, .75]) p.slab(-3.4, z, 19, .14, GOLD, .065); for (let i = 0; i < 9; i++) p.slab(-11.4 + i * 2, -.6, .8, .8, '#f0705a', .07, { ry: PI / 4 });
    p.slab(9.65, .3, 6.7, 13.4, '#8794b8', .05); for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) p.slab(6.95 + i * 1.08 + (j % 2) * .3, -4.8 + j * 1.35, .5, .12, '#a5b1d0', .06, { ry: j % 2 ? .7 : -.7 }); p.slab(0, 7.72, 26, .32, GOLD, .06);

    // ---- hai khoang ghế đối diện, giá hành lý trên cửa sổ
    for (const c of [-6.1, -1.6]) {
      seat(p, c - 1.4, -1); seat(p, c + 1.4, 1); p.box(c, 1.2, F + .95, 1.05, .12, 1.7, WOOD); p.box(c, 1.32, F + .95, .95, .02, 1.6, '#e8b27c'); p.cyl(c, 0, F + .95, .12, 1.2, GOLD, { seg: 7, open: 1 }); p.cyl(c, 0, F + .95, .36, .1, NAVY, { seg: 9 });
      p.box(c, 5.42, F + .4, 3.7, .07, .75, GOLD); p.box(c, 5.62, F + .76, 3.7, .05, .05, GOLD); for (const s of [-1.7, 1.7]) { p.box(c + s, 5.1, F + .1, .09, .4, .1, DARK); p.box(c + s, 5.44, F + .76, .06, .22, .06, GOLD); }
    }
    back(p, -8.25, .34); back(p, -3.85, .46); back(p, .55, .34); p.solid(-3.85, F + 1.15, 9.3, 2.3);
    p.box(-7.1, 5.5, F + .4, 1.1, .6, .55, WOOD); p.box(-7.1, 5.5, F + .4, .12, .62, .58, GOLD); p.cyl(-5.7, 5.5, F + .4, .38, .5, '#ff9fc4', { seg: 10 }); p.cyl(-5.7, 5.98, F + .4, .42, .1, '#ffffff', { seg: 10 }); p.box(-4.8, 5.5, F + .4, .8, .45, .5, MINT);
    p.box(-2.7, 5.5, F + .4, 1.2, .5, .5, '#b48cff'); p.box(-2.7, 5.5, F + .4, .14, .52, .54, CREAM); p.cyl(-1.2, 5.68, F + .4, .22, 1, '#4db8f0', { seg: 8, rz: PI / 2 }); p.ball(-.3, 5.72, F + .4, .27, '#ffffff', { seg: 8 });
    // trên bàn: hoa, ly, sách
    p.cyl(-6.35, 1.33, F + .5, .13, .3, '#ffffff', { seg: 7 }); [-.1, .08, 0].forEach((d, i) => { stick(p, -6.35 + d, 1.55, F + .5, .4, '#4aa84e', .02); dot(p, -6.35 + d * 1.6, 1.98 + (i % 2) * .1, F + .5, .12, ['#ff7aa2', GOLD, '#ffffff'][i]); }); p.box(-5.85, 1.33, F + 1.2, .5, .1, .38, '#4db8f0', { ry: .3 }); p.box(-5.85, 1.42, F + 1.2, .46, .03, .34, '#ffffff', { ry: .3 }); p.cyl(-6.3, 1.33, F + 1.25, .11, .24, '#ffffff', { seg: 7, r2: .14 }); p.cyl(-6.3, 1.5, F + 1.25, .11, .05, '#ff9f43', { seg: 7 });
    p.cyl(-1.75, 1.33, F + .4, .14, .06, GOLD, { seg: 8 }); stick(p, -1.75, 1.36, F + .4, .4, GOLD, .03); p.cone(-1.75, 1.68, F + .4, .26, .3, '#ff9fc4', { seg: 9 }); p.box(-1.3, 1.33, F + 1.35, .5, .015, .36, '#ffffff', { ry: -.2 }); card(p, -1.36, 1.36, F + 1.43, .3, .2, '#7ed957', { rx: -PI / 2 }); p.box(-1.2, 1.35, F + 1.5, .3, .05, .05, RED, { ry: .5 });
    plush(p, -7.35, .8, F + 1.15, .95, '#b07a4c', GOLD, (a, s) => dot(a, s * .35, 1.4, 0, .18, '#b07a4c')); plush(p, -4.85, .8, F + 1.15, -.95, '#f7f0ea', '#ff9fb8', (a, s) => dot(a, s * .17, 1.65, 0, .14, '#f7f0ea', { sy: 2.4, rz: -s * .2 }));

    // ---- giường tầng sát tường tây
    p.at(-11.75, 0, -3.35, 0, q => {
      for (const x of [-1.1, 1.1]) for (const z of [-2.2, 2.2]) q.box(x, 0, z, .18, 4.3, .18, WOOD); q.box(0, .3, 0, 2.2, .3, 4.4, WOOD); q.box(0, 2.62, 0, 2.2, .24, 4.4, WOOD); q.box(0, .3, 1.2, 2.24, .3, .06, GOLD);
      q.soft(0, .58, 0, 2, .3, 4.15, '#ffffff', { b: .1 }); for (const x of [-.48, .48]) q.soft(x, .84, -1.62, .82, .24, .7, x < 0 ? '#ffd97a' : '#8fd3ff', { b: .1 });
      q.soft(0, 2.84, 0, 2, .26, 4.15, '#ffffff', { b: .1 }); q.soft(0, 3.06, .65, 2.04, .16, 2.7, '#b48cff', { b: .07 }); for (let i = 0; i < 3; i++) q.box(0, 3.2, -.1 + i * .75, 2.06, .035, .2, '#d9c6ff'); q.soft(0, 3.08, -1.62, 1.2, .24, .7, CREAM, { b: .1 });
      for (const y of [3.35, 3.75]) q.box(1.1, y, -.55, .1, .12, 3.2, GOLD); for (const z of [-1.4, -.3, .9]) q.box(1.1, 2.85, z, .1, 1, .1, GOLD); for (const y of [3.35, 3.75]) q.box(0, y, 2.2, 2.2, .12, .1, GOLD);      // thanh chắn giường trên
      for (const z of [1.15, 1.95]) q.box(1.3, 0, z, .12, 4, .12, DARK); for (let i = 0; i < 5; i++) q.box(1.3, .5 + i * .58, 1.55, .1, .12, .8, GOLD);                                                      // thang
      for (let i = 0; i < 4; i++) stick(q, 1.12, .62, -2.05 + i * .13, 2, i % 2 ? '#8fd3ff' : '#6db8f0', .08); q.box(1.14, 1.5, -1.85, .24, .12, .56, GOLD);
      q.at(-.1, 3.12, -1.45, .5, a => { bead(a, 0, .5, 0, .4, '#8be07a'); for (const s of [-1, 1]) { dot(a, s * .2, .84, .08, .16, '#8be07a'); card(a, s * .16, .52, .39, .16, .035, INK); } a.box(0, .34, .37, .16, .03, .02, '#3a7a3a'); }); q.solid(.1, 0, 2.6, 4.7);
    });
    p.box(-9.3, 3.95, F + .1, .8, .8, .12, NAVY); face(p, -9.3, 4.35, F + .18, .36, CREAM, 16);                                                            // đồng hồ treo vách
    for (let i = 0; i < 4; i++) face(p, -9.3 + sin(i * PI / 2) * .27, 4.35 + cos(i * PI / 2) * .27, F + .19, .035, RED, 6); p.box(-9.45, 2.4, F + .1, .12, .8, .1, WOOD); p.box(-9.45, 3.1, F + .12, .55, .2, .14, RED); p.box(-9.05, 2.3, F + .08, .5, 1.1, .06, '#ffffff'); p.box(-9.05, 2.4, F + .1, .4, .5, .06, RED);   // búa thoát hiểm

    // ---- giá hành lý sát tường tây
    p.at(-12.15, 0, 3, 0, q => {
      for (const x of [-.72, .72]) for (const z of [-2.15, 2.15]) stick(q, x, 0, z, 4.4, GOLD, .08); for (const [y, c] of [[.18, WOOD], [2, WOOD], [3.75, WOOD]]) { q.box(0, y, 0, 1.55, .12, 4.4, c); q.box(.74, y + .34, 0, .06, .07, 4.4, GOLD); } q.solid(0, 0, 1.7, 4.5);
      q.box(-.05, 3.88, -1.3, .9, .55, 1.2, '#ff9f43'); q.box(-.05, 3.88, -1.3, .94, .57, .14, CREAM); q.cyl(0, 3.88, .15, .5, .55, '#8fd3ff', { seg: 8 }); q.cyl(0, 4.4, .15, .55, .12, '#ffffff', { seg: 8 }); q.cyl(0, 3.88, 1.45, .62, .06, '#f0cf7a', { seg: 12 }); q.ball(0, 3.96, 1.45, .36, '#f0cf7a', { seg: 9, sy: .8 }); q.cyl(0, 3.95, 1.45, .38, .1, RED, { seg: 10 });
    });
    p.at(-7.9, 0, 4.55, 0, q => { q.box(0, .38, 0, 2.5, .16, 1.75, WOOD); q.box(0, .34, 0, 2.56, .08, 1.8, NAVY); for (const x of [-.85, .85]) for (const z of [-.7, .7]) { q.cyl(x, .2, z - .08, .2, .16, NAVY, { rx: PI / 2, seg: 9 }); } for (const z of [-.75, .75]) stick(q, 1.22, .5, z, 1.2, GOLD, .05); q.box(1.22, 1.66, 0, .1, .1, 1.6, GOLD); q.solid(0, 0, 2.5, 1.9); });

    // ---- quầy ăn
    p.at(3.4, 0, 0, 0, q => {
      q.solid(0, -5.2, 4.4, 2.5); q.box(0, 0, -4.55, 4.3, 1.3, 1, CORAL); q.box(0, 0, -4.02, 4.3, .22, .06, DARK); for (let i = 0; i < 6; i++) q.box(-1.77 + i * .71, .32, -4.02, .56, .82, .05, i % 2 ? CREAM : '#ffb39c'); q.soft(0, 1.28, -4.52, 4.5, .16, 1.25, WOOD, { b: .07 });
      q.box(0, 0, -5.95, 4.2, 1.95, .75, WOOD); for (const x of [-1.4, 0, 1.4]) q.box(x, .3, -5.56, 1.25, 1.4, .05, '#d08e5c');
      for (let i = 0; i < 9; i++) q.slab(-2 + i * .5, F + .42, .5, .9, i % 2 ? CREAM : RED, 5.36, { rx: .38 }); for (let i = 0; i < 9; i++) face(q, -2 + i * .5, 5.17, F + .84, .25, i % 2 ? CREAM : RED, 8, { sy: .8 });
      // máy pha, ấm, chồng cốc, bình nước quả
      q.soft(-1.5, 1.95, -5.95, .95, .95, .6, STEEL, { b: .1 }); q.box(-1.5, 2.6, -5.62, .7, .14, .06, NAVY); for (const x of [-.2, 0, .2]) dot(q, -1.5 + x, 2.72, -5.62, .06, [RED, GOLD, '#7ed957'][Math.round(x * 5) + 1]); q.box(-1.5, 2.12, -5.6, .5, .06, .25, NAVY);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) q.cyl(-.6 + i * .32, 1.95 + j * .24, -5.9, .11, .22, ['#ffffff', '#ffd97a', '#8fd3ff'][i], { seg: 7, r2: .14 });
      ['#ff9f43', '#ff6b7d', '#ffe04d'].forEach((c, i) => { const x = .6 + i * .5; q.cyl(x, 1.95, -5.9, .2, .1, NAVY, { seg: 8 }); q.cyl(x, 2.05, -5.9, .19, .62, c, { seg: 9 }); q.cyl(x, 2.67, -5.9, .21, .1, '#ffffff', { seg: 9 }); q.box(x, 2.1, -5.66, .07, .1, .14, STEEL); });
      // giỏ bánh mì, lồng bánh ngọt, chuối
      q.at(1.7, 1.44, -4.65, 0, a => { a.cyl(0, 0, 0, .38, .28, '#d9a066', { seg: 10, r2: .47 }); for (let i = 0; i < 5; i++) dot(a, -.26 + i * .13, .34, (i % 2) * .2 - .1, .14, '#f0b45c', { sy: 2.4, rz: .5 - i * .25, rx: -.2 }); });
      q.at(.7, 1.44, -4.92, 0, a => { a.cyl(0, 0, 0, .16, .25, '#ffffff', { seg: 8 }); a.cyl(0, .22, 0, .5, .06, '#ffffff', { seg: 12 }); for (let i = 0; i < 5; i++) { const x = cos(i * 1.257) * .28, z = sin(i * 1.257) * .28; a.cyl(x, .28, z, .1, .14, '#c98a4b', { seg: 6, r2: .13 }); dot(a, x, .46, z, .13, ['#ff9fc4', '#fff6e2', '#8fdcc4', '#ffd97a', '#cdb4ff'][i], { sy: .7 }); } });
    });
    p.sign(3.4, 5.5, F + .06, 'TÀU XÌNH XỊCH', { w: 4.3, h: .82, bg: NAVY, fg: '#ffe27a', frame: GOLD }); p.sign(9.6, 5.45, F + .06, 'PHÒNG LÁI', { w: 3, h: .82, bg: RED, fg: '#ffffff', frame: GOLD });

    // ---- vách ngăn thấp giữa toa khách và phòng lái, bảng treo vé đã bấm
    p.box(6.25, 0, -4.1, .2, 1.25, 4.6, RED); p.box(6.25, 1.25, -4.1, .3, .12, 4.7, GOLD); for (const z of [-1.8, F + .15]) p.box(6.25, 0, z, .26, 5.3, .26, RED); p.box(6.25, 5.2, -4.05, .3, .26, 4.8, GOLD); p.solid(6.25, -4.1, .4, 4.9);
    p.at(5.2, 0, 2.75, 0, q => { q.box(0, 0, 0, 2.5, 1.2, .7, RED); q.box(0, 0, .3, 2.6, .14, .2, GOLD); q.soft(0, 1.18, 0, 2.75, .14, .95, WOOD, { b: .05 }); q.box(0, .2, .36, 2.3, .94, .04, '#f3cf9a'); for (const x of [-1.17, 1.17]) q.box(x, .16, .37, .07, 1, .08, GOLD); q.solid(0, 0, 2.6, .9); q.box(-.95, 1.32, -.1, .42, .3, .4, TEAL); card(q, -.95, 1.4, .105, .26, .08, INK); card(q, -.95, 1.3, .13, .2, .14, CREAM); q.cyl(-.3, 1.32, -.1, .12, .1, GOLD, { seg: 8 }); dot(q, -.3, 1.46, -.1, .1, STEEL); });
    p.sign(6, 1.36, 2.7, 'VÉ', { w: .9, h: .5, bg: GOLD, fg: NAVY, board: false }); p.box(6, 1.32, 2.64, 1, .58, .08, NAVY);

    // ---- phòng lái: nồi hơi sát tường đông
    p.at(12.95, 0, -4, -PI / 2, q => {                                 // trong hệ này: x chạy theo chiều z, z là hướng ra giữa phòng
      q.cyl(0, 2.55, 0, 1.98, 1.1, RED, { rx: PI / 2, seg: 20, open: 1 }); q.cyl(0, 2.55, 1, 2.05, .16, GOLD, { rx: PI / 2, seg: 20 }); face(q, 0, 2.55, 1.18, 1.86, NAVY, 22); q.box(0, 0, .5, 3, .9, 1.1, NAVY); q.solid(0, .5, 4, 1.4);
      for (let i = 0; i < 10; i++) face(q, sin(i * PI / 5) * 1.7, 2.55 + cos(i * PI / 5) * 1.7, 1.2, .075, GOLD, 5);
      q.box(0, 1.12, 1.18, 1.5, 1.2, .1, STEEL); q.box(0, 1.2, 1.22, 1.3, 1.02, .1, '#5a2c2c'); q.box(1.15, 1.1, 1.3, .9, 1.2, .1, '#7f8ea3', { ry: -.5 }); dot(q, 1.3, 1.7, 1.45, .09, GOLD);
      for (const [x, y, r] of [[-1, 3.35, .33], [1, 3.35, .33]]) gauge(q, x, y, 1.22, r, 0);
      stick(q, -.55, 2.5, 1.35, 1.9, COPPER, .07, { rz: -.0 }); stick(q, .55, 2.5, 1.35, 1.9, COPPER, .07); q.cyl(-1.35, 2.62, 1.32, .07, 2.7, COPPER, { rz: -PI / 2, seg: 6 }); for (const x of [-1.35, 1.35]) { hoop(q, x, 2.62, 1.42, .24, .05, RED); dot(q, x, 2.62, 1.42, .08, GOLD); }
      q.cyl(0, 4.4, .4, .24, 2, NAVY, { seg: 9 });
    });
    // bàn điều khiển dưới cửa sổ
    p.box(9.4, 0, -5.75, 3.6, 1.2, 1.1, NAVY); p.box(9.4, 0, -5.2, 3.7, .25, .1, GOLD); p.box(9.4, 1.1, -5.6, 3.7, .14, 1.3, WOOD); for (const x of [8.2, 10.6]) p.box(x, .4, -5.18, 1, .6, .05, '#4a5a92'); p.solid(9.4, -5.7, 3.8, 1.4);
    p.at(10.35, 1.24, -5.75, 0, q => { q.box(0, 0, 0, 1.55, .85, .45, '#4a5a92', { rx: -.12 }); }); for (let i = 0; i < 4; i++) { p.cyl(7.95 + i * .3, 1.24, -5.35, .1, .1, [RED, GOLD, '#7ed957', '#4db8f0'][i], { seg: 8 }); }
    p.cyl(9.25, 1.22, -5.3, .3, .12, GOLD, { seg: 12 }); gauge(p, 10.35, 1.72, -5.42, .32, 0);
    p.cyl(7.3, 0, -5.9, .22, 1, RED, { seg: 10 }); p.cyl(7.3, 1, -5.9, .1, .2, INK, { seg: 7 }); p.box(7.3, .4, -5.67, .24, .3, .02, CREAM);                 // bình chữa cháy
    // thùng than, xẻng
    p.at(11.8, 0, 6, 0, q => { q.box(0, 0, 0, 2, .9, 2, '#4a5a92', { solid: true }); q.box(0, .86, 0, 2.1, .1, 2.1, GOLD); q.box(0, .9, 0, 1.8, .08, 1.8, '#3b3658'); for (let i = 0; i < 9; i++) dot(q, -.6 + (i % 3) * .6, .98 + (i === 4 ? .22 : 0), -.55 + Math.floor(i / 3) * .55, .3, i % 2 ? '#5a5478' : '#45405f', { rx: i, ry: i * 2, sy: .8 }); }); p.box(10.45, .1, 6.3, .09, 1.05, .09, WOOD, { rz: -.35 }); p.box(10.42, .02, 6.3, .5, .5, .1, STEEL, { rz: -.35 });
    // tay phanh vòng
    p.cyl(12.1, 0, 2.5, .14, 1.15, NAVY, { seg: 7 }); p.cyl(12.1, 0, 2.5, .36, .12, GOLD, { seg: 10 }); p.post(12.1, 2.5, .5);
    // khung kính trước trên tường đông
    for (const [y, h] of [[2.05, .2], [5.05, .2]]) p.box(12.9, y, 2.5, .24, h, 4.9, GOLD); for (const z of [.12, 4.88]) p.box(12.9, 2.05, z, .24, 3.2, .2, GOLD);

    // ---- góc đồ chơi, ghế chờ, chậu cây phía nam (đồ thấp)
    p.disc(-4.4, 4.9, 2.25, '#7ed0c0', .06, { seg: 22 }); p.disc(-4.4, 4.9, 1.85, '#a56a42', .08, { seg: 22 }); p.disc(-4.4, 4.9, 1.5, '#a9e08a', .1, { seg: 22 }); p.post(-4.4, 4.9, 1.95);
    for (let i = 0; i < 16; i++) p.slab(-4.4 + cos(i * PI / 8) * 1.68, 4.9 + sin(i * PI / 8) * 1.68, .42, .1, CREAM, .11, { ry: -i * PI / 8 }); p.cone(-4.7, .08, 4.7, .75, 1, '#6cc969', { seg: 8 }); p.cone(-4.7, .74, 4.7, .26, .35, '#ffffff', { seg: 8 }); p.box(-3.85, .08, 5.3, .5, .35, .4, CREAM); p.roof(-3.85, .43, 5.3, .52, .28, .62, RED, { ry: PI / 2 }); p.cone(-4.1, .08, 4.2, .22, .55, '#3aa865', { seg: 6 });
    p.at(5, 0, 6.3, 0, q => { q.box(0, 0, 0, 2.6, .4, 1.1, DARK); q.soft(0, .38, 0, 2.6, .3, 1.15, TEAL, { b: .1 }); q.solid(0, 0, 2.7, 1.2); q.cyl(-.7, .72, .05, .3, 1, '#ffd97a', { seg: 8, rz: -PI / 2 }); q.box(.85, .68, 0, .7, .12, .5, '#4db8f0', { ry: .2 }); q.box(.85, .8, 0, .64, .08, .46, '#ff9fc4', { ry: -.2 }); });
    p.at(7.35, 0, 6.6, 0, q => { q.cyl(0, 0, 0, .32, .5, CORAL, { seg: 9, r2: .42 }); for (let i = 0; i < 5; i++) dot(q, cos(i * 1.257) * .26, .85 + (i % 2) * .12, sin(i * 1.257) * .26, .3, i % 2 ? '#6cc95a' : '#4aa84e', { sy: 1.2 }); q.post(0, 0, .5); });
    p.at(-9.8, 0, 6.9, 0, q => { q.cyl(0, 0, 0, .32, .5, GOLD, { seg: 9, r2: .42 }); for (let i = 0; i < 5; i++) dot(q, cos(i * 1.257) * .26, .85 + (i % 2) * .12, sin(i * 1.257) * .26, .3, i % 2 ? '#6cc95a' : '#4aa84e', { sy: 1.2 }); q.post(0, 0, .5); });

    // ---- đèn trần đung đưa theo tốc độ tàu
    p.part(0, 0, 0, q => { q.lech = .25; for (const x of LAM) q.box(x, 5.2, F + .45, .1, .1, 1, GOLD); q.lech = 2;
      sub(q, 'lam', 0, 0, 0, a => { stick(a, 0, -.45, 0, .48, GOLD, .03); a.cyl(0, -.74, 0, .38, .3, RED, { seg: 10, r2: .1, open: 1 }); }); sub(q, 'bulb', 0, 0, 0, a => dot(a, 0, -.8, 0, .2, '#fff1a8')); sub(q, 'halo', 0, 0, 0, a => card(a, 0, -2.5, .25, 3.4, 3.4, '#ffd070')); },
      (g, t) => { const V = Math.min(1, S.v / 9), o = sm.o; LAM.forEach((x, i) => { o.position.set(x, 5.15, F + .9); o.rotation.set(sin(t * 2.6 + i) * V * .1, 0, sin(t * 3.4 + i * .5) * (.03 + V * .26)); o.updateMatrix(); for (const k of ['lam', 'bulb', 'halo']) { const n = R[k].g.children[0]; n.setMatrixAt(i, o.matrix); n.instanceMatrix.needsUpdate = true; } }); });

    // ---- cần ga, dây còi, kim đồng hồ, lửa lò, vòng phanh
    p.part(0, 0, 0, q => {
      sub(q, 'ga', 9.25, 1.3, -5.3, a => { a.lech = .5; stick(a, 0, 0, 0, 1.35, STEEL, .075); bead(a, 0, 1.42, 0, .22, RED); a.box(0, .3, 0, .26, .3, .2, GOLD); });
      sub(q, 'coi', 8.1, 5.2, -5.5, a => { a.box(0, 0, -.3, .1, .1, .9, GOLD); stick(a, 0, -1.6, 0, 1.6, '#c9603f', .035); hoop(a, 0, -1.8, 0, .2, .055, RED); dot(a, 0, -1.55, 0, .09, GOLD); });
      sub(q, 'kim', 10.35, 1.72, -5.33, a => { a.box(0, -.05, 0, .05, .3, .02, RED); });
      sub(q, 'kimz', 11.7, 3.35, -5, a => a.box(0, -.05, 0, .02, .3, .05, RED)); sub(q, 'kimy', 11.7, 3.35, -3, a => a.box(0, -.05, 0, .02, .3, .05, RED));
      sub(q, 'lua', 11.66, 1.22, -4, a => { for (let i = 0; i < 4; i++) { a.cone(0, 0, -.42 + i * .28, .17, .7 + (i % 2) * .2, i % 2 ? '#ffd23f' : '#ff8a3d', { seg: 5 }); } a.box(.03, 0, 0, .02, .95, 1.2, '#ffb04a', { top: '#c4452f' }); });
      sub(q, 'phanh', 12.1, 1.22, 2.5, a => { a.lech = 2; hoop(a, 0, 0, 0, .5, .07, RED, { rx: PI / 2 }); for (const r of [0, PI / 2]) a.box(0, -.04, 0, .95, .07, .07, GOLD, { ry: r }); dot(a, .5, .16, 0, .1, NAVY); });
    }, (g, t) => { R.ga.g.rotation.z = .55 - S.ga * 1.1; R.coi.g.position.y = 5.2 - S.cord * .45; const a = clamp(S.v / 9, 0, 1) * 3.6 - 1.8 + sin(t * 9) * .03; R.kim.g.rotation.z = -a; R.kimz.g.rotation.x = a * .8; R.kimy.g.rotation.x = -.6 + sin(t * .7) * .3; R.lua.g.scale.y = .9 + sin(t * 9) * .1 + sin(t * 14) * .06; R.phanh.g.rotation.y = -S.v * .7; });

    // ---- kính trước nhìn thấy đường ray chạy tới, có cột tín hiệu
    p.part(12.86, 2.2, 2.5, q => {
      q.lech = .02;
      sub(q, 'fsky', 0, 0, -.03, a => { card(a, 0, 0, 0, 4.7, 2.9, '#eafaff', { top: '#6cc8f7' }); });
      card(q, 0, 0, .005, 4.7, 1.25, '#a5d860', { top: '#cdea7c' }); for (const [x, w, h, c] of [[-1.5, 1.5, .8, '#8ea2e2'], [.2, 1.1, .6, '#a5b5ea'], [1.55, 1.5, .95, '#8ea2e2']]) q.raw(own('nui3', T => { const g = new T.BufferGeometry().setFromPoints([[-1, 0, 0], [1, 0, 0], [0, 1, 0]].map(a => new T.Vector3(...a))); g.setIndex([0, 1, 2]); g.computeVertexNormals(); return g; }), x, 1.22, 0, w * .55, h, 1, c, { flat: 1 });
      q.raw(own('ray3', T => { const g = new T.BufferGeometry().setFromPoints([[-1, 0, 0], [1, 0, 0], [.03, 1, 0], [-.03, 1, 0]].map(a => new T.Vector3(...a))); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; }), 0, 0, .01, 1.6, 1.2, 1, '#e0ceac', { flat: 1 });
      for (const s of [-1, 1]) q.raw(own('thanh' + s, T => { const g = new T.BufferGeometry().setFromPoints([[s * 1, 0, 0], [s * 1.13, 0, 0], [s * .035, 1, 0], [s * .025, 1, 0]].map(a => new T.Vector3(...a))); g.setIndex(s > 0 ? [0, 1, 2, 0, 2, 3] : [1, 0, 2, 2, 0, 3]); g.computeVertexNormals(); return g; }), 0, 0, .03, 1, 1.2, 1, '#6d7a9c', { flat: 1 });
      sub(q, 'duong', 0, 0, 0, a => { FAR.length = 0; const xa = (x, w, f) => { const n = a.P.length / 3; f(); FAR.push([n, a.P.length / 3, x, w]); }; for (let i = 0; i < 6; i++) xa(0, 1, () => card(a, 0, 0, .016, 2.5, .13, WOOD)); for (let i = 0; i < 4; i++) xa(i % 2 ? 2.05 : -2.05, 1.05, () => { card(a, 0, 0, .02, .12, .45, '#8a5a34'); face(a, 0, .85, .026, .5, i % 2 ? '#5cc255' : '#4aa84e', 9); }); });      // tà vẹt và cây, chung một lưới
      sub(q, 'cot', 0, 0, .05, a => { a.box(0, 0, 0, .09, 1.5, .02, NAVY); a.box(0, 1.35, .01, .62, 1.25, .03, INK); face(a, 0, 2.28, .045, .22, '#6b3440', 14); face(a, 0, 1.68, .045, .22, '#2c5a44', 14); sub(a, 'sigd', 0, 2.28, .05, b => { face(b, 0, 0, 0, .25, '#ff3b3b', 14); face(b, -.07, .08, .004, .07, '#ffc4c4', 7); }); sub(a, 'sigx', 0, 1.68, .05, b => { face(b, 0, 0, 0, .25, '#46e06a', 14); face(b, -.07, .08, .004, .07, '#dcffe4', 7); }); });
    }, (g, t) => {
      g.rotation.y = -PI / 2; const far = (k, x, w, u) => { const s = 1 / (1 + u * 9), o = R[k].g; o.position.set(x * s, 1.2 * (1 - s), o.position.z); o.scale.setScalar(s * w); };      // u: 0 ngay trước mũi tàu, 1 ở chân trời
      { const a = R.duong.g.children[0].geometry.attributes.position, o = sm.goc; FAR.forEach(([n, e, x, w], i) => { const u = i < 6 ? mod(i / 6 - S.d * .07, 1) : mod((i - 6) / 4 - S.d * .035, 1) + .09, s = 1 / (1 + u * 9); for (let j = n; j < e; j++) a.setXY(j, x * s + o[j * 3] * s * w, 1.2 * (1 - s) + o[j * 3 + 1] * s * w); }); a.needsUpdate = true; }
      R.cot.g.visible = S.sigK > 0; if (S.sigK > 0) { far('cot', -1.75, .98, 1 - S.sigK); } R.sigd.g.visible = S.sig === 'do'; R.sigx.g.visible = S.sig === 'xanh';
    });

    // ---- đồ đổi theo việc bé làm: hành lý, vé trên bảng; tàu đồ chơi chạy vòng
    p.part(0, 0, 0, q => {
      const spot = S.loaded ? V1 : V0;
      sub(q, 'va0', ...spot[0], a => suitcase(a, 0, 0, 0, 1.65, 1.1, .85, '#ff7a6b')); sub(q, 'va1', ...spot[1], a => suitcase(a, 0, 0, 0, 1.55, 1.1, .8, '#4db8f0', CREAM)); sub(q, 'va2', ...spot[2], a => bag(a, 0, 0, 0, GOLD)); sub(q, 'va3', ...spot[3], a => bag(a, 0, 0, 0, '#b48cff'));
      sub(q, 've', 0, 0, 0, a => { a.het = [0]; for (let i = 0; i < 6; i++) { a.at(4.47 + (i % 3) * .73, .92 - Math.floor(i / 3) * .43, 3.17, 0, b => { ticket(b, .62, TIX[i], i % 3, true); face(b, 0, .17, .07, .045, RED, 6); }); a.het.push(a.I.length); } });      // vẽ tới vé thứ mấy là do setDrawRange
      sub(q, 'choi', -4.4, .12, 4.9, c => { c.lech = 2; for (let i = 0; i < 3; i++) c.at(cos(i * .36) * 1.68, 0, -sin(i * .36) * 1.68, i * .36, a => { a.box(0, .1, 0, .3, .24, .5, [RED, GOLD, '#4db8f0'][i]); a.box(0, .02, 0, .36, .1, .4, NAVY); if (!i) { a.box(0, .3, -.13, .3, .28, .22, NAVY); stick(a, 0, .3, .14, .24, NAVY, .06); } else dot(a, 0, .4, 0, .13, i > 1 ? '#ff9fc4' : '#7ed957'); }); });
    }, (g, t) => { const v = R.ve; v.g.visible = S.tickets > 0; v.g.children[0].geometry.setDrawRange(0, v.q.het[S.tickets]); R.choi.g.rotation.y = -t * .7; });
  }

  // ---------- dùng chung trong các trò
  const X = x => C.in.x + x, Z = z => C.in.z + z, kids = () => [C.hero.a, C.pal.a];
  const begin = (m, pal) => { m.freeze(true); C.pal.spot = { x: X(pal[0]), z: Z(pal[1]) }; S.chug = 1; S.beat = S.d; const L = C.lights; S.lamp = [L.hemi.intensity, L.sun.intensity]; m.clean(() => { const l = S.lamp; if (l) { L.hemi.intensity = l[0]; L.sun.intensity = l[1]; } S.lamp = null; S.chug = 0; S.ham = null; S.nightT = S.night = 0; S.bow = 0; S.cord = 0; S.sigK = 0; S.sig = 'xanh'; }); };
  // giữ hai bé ở tư thế diễn: f(giây) đặt vị trí từng hình
  const hold = (m, f) => { const k = t => f(t); C.W.ticks.add(k); let on = true; const off = () => { if (!on) return; on = false; C.W.ticks.delete(k); for (const a of kids()) if (a) { a.root.rotation.x = 0; a.root.rotation.z = 0; } }; m.clean(off); return off; };
  const put = (a, x, y, z, yaw, anim, t, tay) => { if (!a) return; a.root.position.set(X(x), .14 + y, Z(z)); a.root.rotation.y = yaw; a.pose(anim, t); if (tay) a.rig.armL.rotation.x = a.rig.armR.rotation.x = -tay; };      // tay: đưa hai tay ra trước
  const bg = p => (p.catch(() => {}), p);                              // việc chạy song song: bé bấm về nhà giữa chừng thì im lặng dừng
  const stand = (m, h, p, a = 'idle', b = a) => hold(m, t => { put(C.hero.a, h[0], 0, h[1], h[2] + sin(t * .9) * .06, a, t); put(C.pal.a, p[0], 0, p[1], p[2] + sin(t * .8 + 1) * .06, b, t + .4); });
  const until = (m, f, ms = 9000) => m.guard(new Promise(r => { const t0 = performance.now(), k = () => { if (f() || performance.now() - t0 > ms) { C.W.ticks.delete(k); r(); } }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); r(); }); }));
  const shot = (m, x, y, z, yaw, dist, pitch) => m.shot({ x: X(x), y, z: Z(z), yaw, dist, pitch });

  const L1 = [['Đèn đỏ! Mình phanh cho tàu dừng.', 'Red light! Stop!'], ['Đèn xanh rồi! Kéo cần ga nào!', 'Green light! Go!'], ['Tu tu! Tàu chạy nhanh quá!', 'Choo choo! So fast!']];
  const L2 = [['Dạ, cháu gửi cô vé ạ!', 'Here is my ticket!'], ['Tách, tách, tách! Bấm ba lỗ rồi.', 'One, two, three holes!'], ['Đợi tàu thì con đứng sau vạch vàng nhé.', 'Wait behind the yellow line!']];
  const L3 = [['Tàu đang chạy, mình ngồi yên ngắm cảnh nhé.', 'Sit down. Look outside!'], ['Vào hầm rồi! Đèn tàu bật sáng này.', 'A tunnel! Lights on!'], ['Ra khỏi hầm, trời lại sáng rồi!', 'Hello, sunshine!']];
  const L4 = [['Va li to, nặng thì để dưới thấp.', 'Heavy bags go down low.'], ['Túi nhẹ thì để lên trên.', 'Light bags go up.'], ['Tới ga rồi! Lấy túi nhẹ xuống trước.', 'Take the light bags first.'], ['Sau đó mình lấy va li nặng nhé.', 'Now the heavy bags.']];
  const L5 = [['Tàu lắc lư, cốc đầy quá nên đổ ra rồi.', 'Oops! Too full!'], ['Mình rót nửa cốc thôi là vừa.', 'Half a cup. Perfect!'], ['Mời cả nhà ăn nhé!', 'Yummy! Let\'s eat!']];
  const L6 = [['Trời tối rồi. Mình nằm giường dưới cho an toàn.', 'Night time! Sleep down low.'], ['Xình xịch, xình xịch, tàu ru mình ngủ.', 'Good night, train!'], ['Chào buổi sáng! Tàu đi suốt cả đêm đấy.', 'Good morning, sunshine!']];
  const lines = L => () => L.flatMap(([v, e]) => [v, EN(e)]), say = (m, l) => m.say(both(...l));

  C.room({
    id: 'r_train', block: 'train', door: [-8.6, -1.5], icon: '🚂', name: 'Trong đoàn tàu', size: [26, 16], wall: '#ffe9c4', floor: '#e9b981', plank: '#cf9a62', bg: '#bfe8ff', build,
    enter() { S.v = S.vT = 3.2; S.gaT = S.ga = .35; },
    people: [
      { at: [11.3, -.4], face: -1, look: { kind: 'dog', color: '#ffc890', top: '#4a6fc4', bottom: NAVY, belly: null, s: 1.12, extraHead(p) { p.cyl(0, .92, -.02, .56, .26, TEAL, { seg: 14, r2: .6 }); p.cyl(0, 1.17, -.02, .62, .1, TEAL, { seg: 14, r2: .5 }); p.box(0, .92, .5, .78, .07, .42, NAVY); face(p, 0, 1.08, .58, .1, GOLD, 10); for (const s of [-1, 1]) hoop(p, s * .24, 1, .5, .13, .035, GOLD); }, extraBody(p) { p.box(0, .62, .42, .6, .72, .12, NAVY); for (const s of [-1, 1]) p.box(s * .22, 1.2, .36, .1, .42, .12, NAVY); p.cyl(0, 1.42, 0, .42, .16, RED, { seg: 12, r2: .38 }); dot(p, .12, 1.4, .4, .12, RED); } } },
      { at: [5.5, 1.3], face: -.5, look: { kind: 'cat', color: '#f6d9b8', top: RED, bottom: NAVY, sleeve: RED, s: 1.06, extraHead(p) { p.cyl(0, .98, -.02, .42, .22, NAVY, { seg: 14 }); p.cyl(0, 1.18, -.02, .5, .08, RED, { seg: 14 }); p.box(0, .97, .4, .6, .06, .34, INK); face(p, 0, 1.1, .43, .08, GOLD, 9); for (const s of [-1, 1]) for (const y of [.4, .47]) p.box(s * .52, y, .5, .34, .02, .02, '#a8744a', { rz: s * (y - .43) * 3 }); }, extraBody(p) { p.cyl(0, .4, 0, .62, .42, NAVY, { r2: .5, seg: 12 }); p.cyl(0, .8, 0, .5, .1, GOLD, { seg: 12, r2: .48 }); for (let i = 0; i < 3; i++) dot(p, 0, .98 + i * .15, .46 - i * .035, .05, GOLD); p.box(-.38, .55, .42, .4, .36, .16, WOOD); p.box(.05, 1.02, .4, .85, .07, .08, WOOD, { rz: -.75 }); } } },
    ],
    spots: [
      { // đèn đỏ thì phanh, đèn xanh thì kéo cần ga, còi kêu, cả tàu lắc lư
        id: 'lai', at: [9.6, -2], icon: '🚦', name: 'Lái tàu', h: 3.4, lines: lines(L1),
        async run(m, y) {
          begin(m, [8.3, 1]); S.sig = 'do'; m.clean(() => { S.vT = 3.2; S.gaT = .35; }); S.vT = 5; shot(m, 12.1, 2.7, 2.3, -.95, 8.4, .17); await m.walk(X(11.05), Z(1.75)); let ph = 0; const o1 = hold(m, t => { put(C.hero.a, 11.05, 0, 1.75, .3 + sin(t * .9) * .05, 'idle', t, ph); put(C.pal.a, 8.3, 0, 1, .1 + sin(t * .8 + 1) * .06, 'idle', t + .4); });
          const talk = bg(say(m, L1[0])); await m.tween(1700, u => { S.sigK = .05 + u * .93; }); ph = 1.35; S.vT = 0; if (G.BK) G.BK.note(900, .9, 'sine', .05, 500); await talk; await until(m, () => S.v < .05, 4000); await m.nap(700);
          S.sig = 'xanh'; ph = 0; G.sfx('star'); await say(m, L1[1]); o1(); C.pal.x = X(8.3); C.pal.z = Z(1); C.pal.spot = { x: X(10.7), z: Z(-3.4) }; await Promise.all([m.walk(X(8.45), Z(-4.2)), (async () => { await m.nap(300); shot(m, 9.1, 2.3, -4.6, -.2, 6.8, .24); })()]);
          let mo = 'wave'; const off = hold(m, t => { put(C.hero.a, 8.45, 0, -4.2, .3 + sin(t * .9) * .06, mo, t); put(C.pal.a, 10.7, 0, -3.4, -.5 + sin(t * .8 + 1) * .06, 'cheer', t + .4); }); S.vT = 9; m.tween(2500, u => { S.sigK = u < 1 ? .98 : 0; }).catch(() => {}); S.gaT = 1; G.sfx('pop'); await m.nap(2100);
          const n = 2 + Math.floor(Math.random() * 2); tutu(n); mo = 'hold'; for (let i = 0; i < n; i++) { await m.tween(200, u => { S.cord = u; }); await m.tween(200, u => { S.cord = 1 - u; }); }
          mo = 'cheer'; C.player.yaw = .1; C.pal.yaw = -.4; shot(m, 0, 2.6, -3.2, 0, 19, .3); await say(m, L1[2]); off(); await Promise.all([m.play('cheer', 1500), m.nap(1700)]); S.vT = 3.2; S.gaT = .35; await m.nap(300);
        },
      },
      { // cô Mèo bấm lỗ vé; vé bấm xong treo lên bảng, bảng đầy dần
        id: 've', at: [3, 2], icon: '🎫', name: 'Soát vé', h: 3.2, lines: lines(L2),
        async run(m, y) {
          begin(m, [.95, 2.1]); if (S.tickets > 5) S.tickets = 0; const i = S.tickets, k = i % 3, hx = X(4.1), hz = Z(3.1), folk = C.in.folk[1]; m.clean(() => { folk.anim = null; });
          await m.walk(X(2.3), Z(2)); const off = stand(m, [2.3, 2, .7], [.95, 2.1, .55]); shot(m, 3.7, 1.9, 2, .1, 7.6, .2); const v = m.prop(p => ticket(p, 1.5, TIX[i], k, false), X(3), .9, Z(2.5), { shadow: false, s: .4 }); folk.anim = 'talk';
          await Promise.all([say(m, L2[0]), m.tween(900, u => v.g.scale.setScalar(.4 + u * .6)), v.move(hx, 1.25, hz, 900, .4)]);
          const kim = m.prop(p => { for (const s of [-1, 1]) { p.box(.62, s * .16 - .05, 0, 1.05, .15, .16, s > 0 ? RED : NAVY, { rz: s * .22 }); p.box(-.12, s * .11 - .06, 0, .5, .14, .2, STEEL, { rz: -s * .1 }); } p.cyl(.18, 0, -.13, .12, .26, GOLD, { rx: PI / 2, seg: 9 }); }, X(5.6), 2.1, hz + .1, { shadow: false }), bits = [], lo = [], t = bg(say(m, L2[1]));
          for (let j = 0; j < 3; j++) { const hxx = hx + (j - 1) * .405, hy = 1.25 + .3; await kim.move(hxx + .28, hy + .02, hz + .16, 380); G.sfx('tap'); kim.g.scale.y = .6; await m.nap(120); kim.g.scale.y = 1; lo[j] = m.prop(p => hole(p, k, 0, 0, .13), hxx, hy, hz + .06, { shadow: false }); for (let b = 0; b < 3; b++) { const c = m.prop(p => dot(p, 0, 0, 0, .06, TIX[i]), hxx, hy, hz + .15, { shadow: false }); bits.push(c); c.move(hxx + (b - 1) * .4, .05, hz + .5 + b * .1, 700, .3).catch(() => {}); } await kim.move(hxx + .75, hy + .15, hz + .25, 200); }
          kim.move(X(6), 1.1, Z(1.4), 500).then(() => kim.remove()).catch(() => {}); await t;
          // vé có lỗ bay lên bảng, từ nay treo ở đó
          const w = m.prop(p => ticket(p, 1.5, TIX[i], k, true), hx, 1.25, hz + .02, { shadow: false }); v.remove(); lo.forEach(o => o.remove()); const sx = X(4.47 + (i % 3) * .73), sy = .8 - Math.floor(i / 3) * .43; shot(m, 4.2, 1.6, 2, .1, 7.6, .24); await Promise.all([w.move(sx, sy, Z(3.24), 1000, .7), m.tween(1000, u => w.g.scale.setScalar(1 - u * .6))]); w.remove(); S.tickets = i + 1; G.sfx('star');
          off(); bits.forEach(o => o.remove());
          // ra đứng sau vạch vàng ở mép tàu, vạch nháy lên cho bé thấy
          C.pal.spot = { x: X(1.4), z: Z(6) }; shot(m, 2.2, 1.2, 6, 0, 9, .3); await m.walk(X(2.9), Z(5.9)); C.player.yaw = -.1; const o2 = stand(m, [2.9, 5.9, -.1], [1.4, 6, .1]), g = m.prop(p => p.slab(0, 0, 26, .32, '#fff59a', .1), X(0), 0, Z(7.72), { shadow: false }); G.sfx('pop');
          await Promise.all([say(m, L2[2]), m.tween(2400, u => { g.g.scale.z = 1 + abs(sin(u * PI * 3)) * .9; })]); o2(); C.pal.yaw = .1; m.jump(); await m.nap(500);
        },
      },
      { // ngồi ghế ngắm cảnh, tàu chui qua hầm: tối, đèn sáng, rồi cầu vồng
        id: 'ngam', at: [-1.6, -2.9], icon: '🪟', name: 'Ngắm cảnh', h: 3.6, lines: lines(L3),
        async run(m, y) {
          begin(m, [-.6, -3]); await m.walk(X(-2.2), Z(-3.2)); shot(m, -1.6, 2.75, -5.2, 0, 8.8, .2);
          const off = hold(m, t => { const b = abs(sin(S.d * .7)) * .03; put(C.hero.a, -2.95, .36 + b, F + 1.35, 1 + sin(t * .7) * .25, 'sit', t); put(C.pal.a, -.25, .36 + b, F + 1.35, -1 + sin(t * .6 + 1) * .25, 'sit', t + .4); }); S.vT = 7; S.gaT = .8; m.clean(() => { S.vT = 3.2; S.gaT = .35; });
          await say(m, L3[0]); await m.nap(300); S.ham = { d0: S.d, len: 38 }; await until(m, () => !S.ham || S.dark > .8, 7000); G.sfx('pop'); await say(m, L3[1]); if (S.ham) S.ham.len = Math.min(38, Math.max(28, S.d - S.ham.d0 + 6)); await until(m, () => !S.ham || S.dark < .25, 9000);
          G.sfx('win'); for (const a of kids()) if (a) a.setMood('cheer'); m.clean(() => kids().forEach(a => a && a.setMood('happy'))); await Promise.all([say(m, L3[2]), m.tween(1100, u => { S.bow = u; })]); await m.nap(1500); await m.tween(500, u => { S.bow = 1 - u; }); off(); C.player.yaw = .3;
        },
      },
      { // lần lẻ: xếp lên giá (nặng ở dưới, nhẹ ở trên); lần chẵn: tới ga, lấy xuống
        id: 'vali', at: [-9.7, 2.6], icon: '🧳', name: 'Xếp hành lý', h: 3.4, lines: lines(L4),
        async run(m, y) {
          const up = !S.loaded, A = up ? V0 : V1, B = up ? V1 : V0, ord = up ? [0, 1, 3, 2] : [2, 3, 1, 0]; begin(m, [-8.4, 1.6]); m.clean(() => { S.vT = 3.2; S.gaT = .35; }); shot(m, -9.6, 1.9, 2.9, .28, 11, .27); if (!up) S.vT = S.gaT = 0;      // tới ga: đợi tàu dừng hẳn rồi mới lấy đồ
          await m.walk(X(-10), Z(1)); await until(m, () => up || S.v < .05, 4000); S.loaded = up; let nhin = A[ord[0]], tay = 0;
          const off = hold(m, t => { put(C.hero.a, -10, 0, 1, Math.atan2(nhin[0] + 10, nhin[2] - 1), 'idle', t, tay); put(C.pal.a, -8.4, 0, 1.6, Math.atan2(nhin[0] + 8.4, nhin[2] - 1.6) * .6, 'idle', t + .4); });
          m.clean(() => ord.forEach(i => { const g = R['va' + i].g, s = S.loaded ? V1 : V0; g.position.set(...s[i]); g.rotation.z = 0; }));
          for (let r = 0; r < 2; r++) {
            const t = bg(say(m, L4[(up ? 0 : 2) + r]));
            for (const i of ord.slice(r * 2, r * 2 + 2)) { const g = R['va' + i].g, a = A[i], b = B[i], big = i < 2; tay = 1.4; await m.tween(big ? 1200 : 850, u => { g.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + sin(u * PI) * (big ? .7 : 1.2), a[2] + (b[2] - a[2]) * u); g.rotation.z = sin(u * PI) * .12; nhin = [g.position.x, 0, g.position.z]; }); tay = 0; G.sfx(big ? 'tap' : 'pop'); if (G.BK) G.BK.note(big ? 110 : 320, .2, 'sine', .25, big ? 70 : 240); await m.nap(150); }
            await t;
          }
          off(); C.player.yaw = .3; C.pal.yaw = .1; C.pal.anim = 'cheer'; G.sfx('star'); m.clean(() => { C.pal.anim = null; }); await m.play('cheer', 1500);
        },
      },
      { // tàu lắc nên cốc đầy sánh ra, nửa cốc thì vừa; rồi cùng ăn
        id: 'an', at: [3.2, -2.7], icon: '🥤', name: 'Quầy ăn trên tàu', h: 3.4, lines: lines(L5),
        async run(m, y) {
          begin(m, [5.1, -3.3]); await m.walk(X(1.45), Z(-3.3)); shot(m, 3.3, 1.95, -4.1, 0, 6.5, .36); const off = hold(m, t => { put(C.hero.a, 1.22, 0, -3.35, .85 + sin(t) * .1, mo, t); put(C.pal.a, 5.1, 0, -3.35, -.85, mo, t + .4); }); let mo = 'idle';
          const c = pick(['#ff9f43', '#ff5f7a', '#ffdf3d', '#7ed957']), yy = 1.45, cup = x => { const g = m.prop(p => { p.cyl(0, 0, 0, .2, .04, '#ffffff', { seg: 12 }); for (let i = 0; i < 2; i++) p.raw(own('vanh', T => new T.TorusGeometry(1, .09, 4, 14)), 0, .04 + i * .6, 0, .2 + i * .06, .2 + i * .06, .2 + i * .06, '#ffffff', { rx: PI / 2 }); for (const s of [-1, 1]) p.box(s * .215, .02, 0, .025, .6, .06, '#ffffff', { rz: -s * .1 }); }, X(x), yy, Z(-4.25), { shadow: false }), j = m.prop(p => p.cyl(0, 0, 0, .185, 1, c, { seg: 12, r2: .24 }), X(x), yy + .03, Z(-4.25), { shadow: false }); j.g.scale.y = .01; return { g, j }; };
          const pour = async (o, x, h) => { const s = m.prop(p => { p.cyl(0, 0, 0, .035, 1, c, { seg: 6 }); }, X(x), yy + .1, Z(-4.25), { shadow: false }), jar = m.prop(p => { p.cyl(0, 0, 0, .24, .7, c, { seg: 10, r2: .2 }); p.cyl(0, .7, 0, .22, .1, '#ffffff', { seg: 10 }); hoop(p, .3, .38, 0, .2, .045, '#ffffff'); p.box(-.25, .55, 0, .16, .12, .12, '#ffffff'); }, X(x + .45), yy + 1.15, Z(-4.25), { shadow: false }); jar.g.rotation.z = 1; if (G.BK) G.BK.note(300, 1, 'sine', .08, 300 + h * 700); await m.tween(700 + h * 900, u => { o.j.g.scale.y = .02 + u * h; s.g.scale.y = 1.05 - u * h * .7; s.g.position.y = yy + .14 + u * h; }); s.remove(); await jar.move(X(x + .55), yy, Z(-4.3), 300); jar.remove(); };
          const a = cup(2.7); await pour(a, 2.7, .62); S.vT = 7; m.clean(() => { S.vT = 3.2; }); const t0 = C.now, sway = t => { const r = sin((t - t0) * 5) * .11; for (const o of cups) { o.g.g.rotation.z = r * .5; o.j.g.rotation.z = r * .5; } C.view.shot && (C.view.shot.x = X(3.3) + r * .6); }, cups = [a]; C.W.ticks.add(sway); m.clean(() => C.W.ticks.delete(sway));
          const giot = []; for (let i = 0; i < 7; i++) { const g = m.prop(p => dot(p, 0, 0, 0, .06 + (i % 3) * .02, c), X(2.7), yy + .65, Z(-4.22), { shadow: false }); giot.push(g); g.move(X(2.7 + sin(i * 2.4) * .42), yy + .03, Z(-4.17 + cos(i * 2.4) * .16), 500 + i * 60, .28).catch(() => {}); }
          const pud = m.prop(p => { p.disc(0, 0, .42, c, .05, { seg: 14 }); p.disc(.35, .06, .18, c, .05, { seg: 10 }); }, X(2.7), yy, Z(-4.17), { shadow: false }); G.sfx('pop'); await Promise.all([say(m, L5[0]), m.tween(700, u => { pud.g.scale.set(.05 + u, 1, (.05 + u) * .6); a.j.g.scale.y = .64 - u * .14; })]);
          const b = cup(3.35); cups.push(b); await pour(b, 3.35, .31); G.sfx('correct'); const rag = m.prop(p => p.soft(0, 0, 0, .5, .12, .36, '#8fd3ff', { b: .05 }), X(2.1), yy + .02, Z(-4.08), { shadow: false }); await Promise.all([say(m, L5[1]), (async () => { await rag.move(X(3.05), yy + .02, Z(-4.08), 500); await rag.move(X(2.3), yy + .02, Z(-4.08), 500); pud.remove(); giot.forEach(o => o.remove()); await rag.move(X(1.6), yy + .02, Z(-4.6), 400); })()]);
          S.vT = 3.2; const kind = Math.floor(Math.random() * 3), food = [2.05, 4.05].map(x => (m.prop(p => p.cyl(0, 0, 0, .38, .05, '#ffffff', { seg: 14, r2: .46 }), X(x), yy, Z(-4.4), { shadow: false }), m.prop(p => { if (kind === 0) { bead(p, 0, .2, 0, .2, '#f0b45c', { sz: .8, sy: .7 }); for (const s of [-1, 1]) dot(p, s * .2, .19, 0, .16, '#f0b45c', { sy: .75 }); p.box(0, .24, .1, .42, .05, .1, '#6cc95a'); p.box(0, .22, .14, .3, .05, .06, RED); } else if (kind === 1) { bead(p, 0, .2, 0, .29, '#ffffff', { sy: .75 }); dot(p, 0, .42, 0, .07, '#ffe6d0'); } else { bead(p, -.08, .12, 0, .24, '#ffffff', { sy: .7 }); face(p, .16, .2, .1, .14, '#ffffff', 10, { rx: -.9 }); dot(p, .16, .19, .1, .08, GOLD); for (let i = 0; i < 3; i++) dot(p, -.1 + i * .1, .1, .24, .07, '#6cc95a'); } }, X(x), yy + .02, Z(-4.4), { shadow: false, s: 1.05 }))); mo = 'cheer'; await Promise.all([say(m, L5[2]), m.nap(1100)]); mo = 'idle';
          await Promise.all(food.map((f, i) => (async () => { for (let k = 0; k < 3; k++) { G.sfx('tap'); await m.nap(420 + i * 60); f.g.scale.setScalar(.8 - k * .27); } f.remove(); })())); m.jump(); await m.nap(300); off(); C.player.yaw = .3;
        },
      },
      { // đêm xuống ngoài cửa sổ, hai bé ngủ giường dưới, rồi trời sáng
        id: 'ngu', at: [-9.2, -2.2], icon: '🛏️', name: 'Ngủ trên tàu', h: 3.4, lines: lines(L6),
        async run(m, y) {
          begin(m, [-8.9, -1.2]); await m.walk(X(-9.7), Z(-2.9)); C.player.yaw = .4; shot(m, -10.4, 2.5, -4.2, .55, 9, .2); const o0 = stand(m, [-9.7, -2.5, .5], [-8.5, -2.7, .4]); S.nightT = 1; await say(m, L6[0]); o0(); G.sfx('pop');
          const lie = (a, x, t, k) => { if (!a) return; a.root.position.set(X(x), .14 + 1.12, Z(-3.0)); a.root.rotation.set(-PI / 2, 0, 0); a.pose('idle', t * .5 + k); }; const off = hold(m, t => { lie(C.hero.a, -12.2, t, 0); lie(C.pal.a, -11.25, t, 1); });
          for (const a of kids()) if (a) a.setMood('sleepy'); m.clean(() => kids().forEach(a => a && a.setMood('happy'))); const ch = m.prop(p => { p.soft(0, 0, 0, 2.02, .76, 2.3, '#ff9fc4', { b: .24 }); p.box(0, .06, -1.05, 2.05, .74, .26, CREAM); for (let i = 0; i < 6; i++) dot(p, -.65 + (i % 3) * .65, .76, -.4 + Math.floor(i / 3) * .8, .13, '#ffffff', { sy: .25 }); }, X(-11.75), .82, Z(-2.45), { shadow: false }); shot(m, -11.4, 1.8, -3.9, 1.02, 7, .2);
          const zz = i => { const z = m.prop(p => { for (const y2 of [0, .3]) p.box(0, y2, 0, .3, .07, .05, '#ffffff'); p.box(-.12, .03, 0, .07, .38, .05, '#ffffff', { rz: -.69 }); }, X(-10.45), 1.7, Z(-4.7), { shadow: false, ry: .8, s: .7 + (i % 2) * .25 }); z.move(X(-9.95 + (i % 2) * .3), 2.7 + (i % 3) * .1, Z(-4.3), 1500).then(() => z.remove()).catch(() => {}); };
          const lull = bg((async () => { for (let i = 0; i < 6; i++) { zz(i); if (G.BK) G.BK.note([392, 330, 349, 294, 330, 262][i], .7, 'sine', .1); await m.nap(620); } })()); await say(m, L6[1]); shot(m, -9.2, 2.9, -4.6, .3, 10.5, .2); await lull; await m.nap(500);
          S.nightT = 0; G.sfx('win'); await until(m, () => S.night < .3, 4000); for (const a of kids()) if (a) a.setMood('cheer'); ch.remove(); off(); shot(m, -9.6, 2.5, -4.2, .35, 9, .2); const o2 = stand(m, [-9.7, -2.5, .4], [-8.5, -2.7, .3], 'cheer'); await say(m, L6[2]); await m.nap(1300); o2(); C.player.yaw = .4;
        },
      },
    ],
  });
})();


// ===== Trong nhà: Nhà Bướm và Chim (sở thú). Nhà kính nhiệt đới có thác, suối, cầu gỗ cong; sâu hoá bướm, bướm đậu lên bé, vẹt hát nhại, mưa rừng, chim ruồi, xây tổ =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const INK = '#2b2140', FRAME = '#ffffff', LEAF = ['#3f9a4c', '#57b84a', '#6cc95a', '#2f8a55', '#86d468'], WOOD = '#b9774a', DARK = '#8a5a34', WATER = '#5fc9f3', FOAM = '#dff6ff', ROCK = ['#8f97a8', '#a7afbf', '#7d8798', '#b9bfca'], BUG = ['#ff7aa2', '#ffb02e', '#4db8f0', '#a97bf0', '#ff6b5e', '#38c9a4', '#ffe04a', '#ffffff'];

  // ---------- phòng đang thế nào (còn nguyên khi bé ra rồi vào lại)
  const S = { pull: 0, rain: 0, bow: 0, bloom: [.34, .34, .34], waves: 0, feed: 0, fed: false, back: 0, hum: 0, nest: 0, born: 0, shells: 0, dance: 0, sing: [0, 0], look: 0, bird: null };
  const BIRD0 = { x: -8.55, y: 2.96, z: -6.8, yaw: .2, fly: 0, peck: 0 }; S.bird = { ...BIRD0 };

  // ---------- cọ nhỏ: quả cầu ít mặt, ống cong, lá, hoa
  const balls = {}, ROW = { 4: [4, 2], 5: [5, 3], 6: [6, 3], 7: [6, 4], 8: [8, 4], 9: [8, 5], 10: [9, 6], 12: [12, 7] };
  const ball = (p, x, y, z, r, color, o = {}) => { const [a, b] = ROW[o.seg || 7], g = balls[a + '_' + b] || (balls[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o); };
  const tube = (p, pts, r, color, n = 8, s = 4) => { const T = p.T; return p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, color, { flat: 1 }); };
  const flat = (p, x, z, rx, rz, color, y, n = 12) => p.raw(new p.T.CircleGeometry(1, n).rotateX(-PI / 2), x, y, z, rx, 1, rz, color, { flat: 1 });
  const wallDot = (p, x, y, z, rx, ry, color, n = 9) => p.raw(new p.T.CircleGeometry(1, n), x, y, z, rx, ry, 1, color, { flat: 1 });
  const geo = (T, P, I) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  // lá cong hai mặt: mọc từ (x, y, z) theo hướng ry; up: góc ngóc lên; drop: độ rủ; cut: lá xẻ
  const leaf = (p, x, y, z, ry, len, w, up, color, o = {}) => {
    const n = o.n || 4, P = [], I = [];
    for (const k of o.one ? [0] : [0, 1]) { const b = P.length / 3; for (let i = 0; i <= n; i++) { const t = i / n, h = len * t * cos(up), yy = len * (t * sin(up) - (o.drop == null ? .45 : o.drop) * t * t), e = w * sin(PI * Math.min(1, t * .9 + .08)) * (o.cut && i % 2 ? .6 : 1); P.push(0, yy, h, -e, yy + e * .28, h, e, yy + e * .28, h); }
      for (let i = 0; i < n; i++) { const c = b + i * 3, d = c + 3, F = [[c, d, d + 2], [c, d + 2, c + 2], [c, d + 1, d], [c, c + 1, d + 1]]; for (const f of F) I.push(...(k ? [f[0], f[2], f[1]] : f)); } }
    return p.raw(geo(p.T, P, I), x, y, z, 1, 1, 1, color, { ry, flat: 1, top: o.top });
  };
  // bụi lá to: n lá xoè tròn (mặc định chừa phía sau)
  const plant = (p, x, z, n, len, w, up, o = {}) => { for (let i = 0; i < n; i++) { const a = (o.a0 || 0) + (o.arc || 2 * PI) * (i + .5) / n - (o.arc || 2 * PI) / 2, k = 1 - (i % 3) * .13; leaf(p, x, o.y || 0, z, a, len * k, w * k, up + (i % 2) * .22, LEAF[(i + (o.c || 0)) % 5], o); } };
  const banana = (p, x, z, h, len, n, o = {}) => { p.cyl(x, 0, z, .24, h, '#9ab85a', { seg: 6, r2: .15, open: 1, top: '#86d468' }); plant(p, x, z, n, len, len * .2, .95, { y: h - .1, drop: .85, n: 3, one: 1, ...o }); };
  const twig = (p, x, y, z, len, r, color, ry, rz) => p.cyl(x - cos(ry) * len / 2, y, z + sin(ry) * len / 2, r * .62, len, color, { ry, rz: rz - PI / 2, seg: 3, open: 1, flat: 1 });      // que nằm ngang
  const heart = (p, x, y, z, s, c) => { ball(p, x - s * .35, y, z, s * .5, c, { seg: 6 }); ball(p, x + s * .35, y, z, s * .5, c, { seg: 6 }); p.cone(x, y - .05 * s, z, s * .72, s, c, { rx: PI, seg: 6 }); };

  // ---------- vẽ chim: mỗi con là nhóm có cánh, đầu riêng để cử động
  const joint = (q, x, y, z, draw) => { q.part(x, y, z, draw); return q.parts[q.parts.length - 1]; };
  const wing = (s, cols, len) => q => { cols.forEach((c, i) => ball(q, s * .03 * i, -len * (.24 + i * .27), -.05 - i * .13, len * (.33 - i * .035), c, { seg: 5, sz: .85, sy: 1.15 })); };
  function parrot(q, x, y, z, c) {
    const a = {}; a.all = joint(q, x, y, z, r => {
      ball(r, 0, .42, 0, .38, c.body, { seg: 8, sy: 1.35 }); ball(r, 0, .4, .13, .3, c.belly, { seg: 6, sy: 1.25 });
      for (let i = 0; i < 3; i++) r.cyl((i - 1) * .1, -.95 + Math.abs(i - 1) * .16, -.34, .04, 1.05, c.tail[i], { rx: .22, r2: .075, seg: 3, open: 1 });
      for (const s of [-1, 1]) ball(r, s * .16, -.06, .1, .11, '#5b6478', { seg: 4, sz: 1.3 });
      a.head = joint(r, 0, .98, .04, h => {
        ball(h, 0, .12, 0, .36, c.body, { seg: 8 }); for (const s of [-1, 1]) { ball(h, s * .2, .12, .17, .19, '#fffaf0', { seg: 6, sz: .7 }); ball(h, s * .25, .18, .28, .07, INK, { seg: 5 }); }
        for (let i = 0; i < 3; i++) h.cone((i - 1) * .06, .38, -.05 - i * .07, .07, .28, c.crest, { seg: 3, rx: -.5 - i * .25, open: 1 });
        ball(h, 0, .12, .38, .17, c.beak, { seg: 6, sy: .95 }); h.cone(0, .1, .49, .1, .24, c.beak, { seg: 5, rx: PI - .25, open: 1 }); a.jaw = joint(h, 0, .0, .33, j => ball(j, 0, -.03, .05, .1, INK, { seg: 4, sy: .6 }));
      });
      a.wl = joint(r, .33, .72, -.02, wing(1, c.wing, .72)); a.wr = joint(r, -.33, .72, -.02, wing(-1, c.wing, .72));
    }); return a;
  }
  function toucan(q, x, y, z) {
    const a = {}; a.all = joint(q, x, y, z, r => {
      ball(r, 0, .4, 0, .38, '#2d2a44', { seg: 7, sy: 1.3 }); r.box(0, -.62, -.32, .3, .85, .06, '#2d2a44', { rx: .3 }); r.box(0, -.7, -.36, .3, .16, .07, '#ff5d5d', { rx: .3 }); for (const s of [-1, 1]) { ball(r, s * .34, .42, -.06, .3, '#3d3a5c', { seg: 5, sy: 1.5, sz: .8 }); ball(r, s * .15, -.05, .1, .1, '#4d9fe0', { seg: 4, sz: 1.4 }); }
      a.head = joint(r, 0, .92, .05, h => {
        ball(h, 0, .1, 0, .34, '#2d2a44', { seg: 7 }); ball(h, 0, -.1, .13, .3, '#fff3b0', { seg: 7 }); for (const s of [-1, 1]) { ball(h, s * .2, .17, .2, .13, '#4db8f0', { seg: 5, sz: .7 }); ball(h, s * .23, .18, .28, .065, INK, { seg: 5 }); }
        tube(h, [[0, .1, .26], [0, .16, .62], [0, .08, .98], [0, -.1, 1.2]], .17, '#ff9f1c', 4, 5); tube(h, [[0, .22, .3], [0, .3, .62], [0, .22, .92]], .06, '#ffe04a', 3, 3); ball(h, 0, -.1, 1.2, .16, INK, { seg: 5 });
      });
    }); return a;
  }
  function owl(q, x, y, z) {
    const a = {}, b = '#a8744a'; a.all = joint(q, x, y, z, r => {
      ball(r, 0, .36, 0, .42, b, { seg: 7, sy: 1.15 }); ball(r, 0, .34, .15, .32, '#f4dcb0', { seg: 6, sy: 1.1 }); for (let i = 0; i < 3; i++) ball(r, (i % 3 - 1) * .15 + (i > 2 ? .07 : 0), .2 + (i > 2 ? .22 : 0), .42, .05, DARK, { seg: 4 }); for (const s of [-1, 1]) ball(r, s * .4, .36, -.02, .24, DARK, { seg: 5, sy: 1.6, sz: .8 });
      a.head = joint(r, 0, .86, .03, h => { ball(h, 0, .1, 0, .42, b, { seg: 7, sy: .85 }); for (const s of [-1, 1]) { ball(h, s * .18, .12, .24, .22, '#fff3df', { seg: 6, sz: .6 }); ball(h, s * .18, .13, .33, .14, '#ffc21a', { seg: 6, sz: .6 }); ball(h, s * .18, .13, .4, .08, INK, { seg: 5, sz: .6 }); h.cone(s * .28, .34, 0, .12, .26, DARK, { seg: 4, rz: -s * .3 }); } h.cone(0, .06, .38, .07, .16, '#ff9f43', { seg: 4, rx: PI - .4 }); a.lid = joint(h, 0, .13, .37, l => { for (const s of [-1, 1]) ball(l, s * .18, 0, 0, .18, b, { seg: 4, sz: .55 }); }); });
    }); return a;
  }
  // chim ruồi: đầu, mỏ dài hướng +z, hai cánh vỗ rất nhanh
  function hummer(q, c) {
    const a = {}; a.all = joint(q, 0, 0, 0, r => {
      ball(r, 0, 0, 0, .19, c[0], { seg: 6, sz: 1.6, rx: -.5 }); ball(r, 0, -.03, .1, .15, '#fff7e8', { seg: 5, sz: 1.3, rx: -.5 }); ball(r, 0, .22, .25, .17, c[0], { seg: 6 }); ball(r, 0, .13, .32, .13, c[1], { seg: 5 }); r.cone(0, .22, .38, .035, .5, INK, { seg: 4, rx: PI / 2 + .06 });
      for (const s of [-1, 1]) { ball(r, s * .12, .27, .34, .05, INK, { seg: 4 }); r.cone(s * .06, -.42, -.42, .07, .42, c[2], { rx: .75, seg: 3, open: 1 }); }
      for (const s of [-1, 1]) a[s > 0 ? 'wl' : 'wr'] = joint(r, s * .12, .1, 0, w => { ball(w, s * .3, 0, 0, .3, c[2], { seg: 5, sy: .06, sz: .42 }); });
    }); return a;
  }
  function weaver(q) {                                                    // chim thợ dệt lông vàng, làm chủ cái tổ
    const a = {}; a.all = joint(q, 0, 0, 0, r => {
      ball(r, 0, .3, 0, .34, '#ffd23f', { seg: 8, sz: 1.25 }); ball(r, 0, .24, .12, .27, '#fff0a8', { seg: 6 }); r.box(0, .22, -.62, .22, .07, .5, '#d98a1f', { rx: .25 }); for (const s of [-1, 1]) r.cyl(s * .1, -.08, 0, .025, .18, '#ff9f43', { seg: 3, open: 1 });
      a.head = joint(r, 0, .6, .24, h => { ball(h, 0, .06, 0, .27, '#ffd23f', { seg: 8 }); ball(h, 0, .03, .1, .2, '#e8743b', { seg: 6 }); for (const s of [-1, 1]) { ball(h, s * .14, .12, .21, .06, INK, { seg: 5 }); } h.cone(0, .03, .27, .08, .24, INK, { seg: 5, rx: PI / 2 }); });
      for (const s of [-1, 1]) a[s > 0 ? 'wl' : 'wr'] = joint(r, s * .27, .42, 0, w => { ball(w, s * .08, -.12, -.1, .26, '#d98a1f', { seg: 5, sy: .75, sz: 1.35 }); ball(w, s * .1, -.16, -.26, .17, '#8a5a34', { seg: 4, sy: .6, sz: 1.5 }); });
    }); return a;
  }
  const MACAW = { body: '#f0453f', belly: '#ff7a5c', tail: ['#4d8fe8', '#f0453f', '#4d8fe8'], wing: ['#f0453f', '#ffd23f', '#3f7fe0'], crest: '#ff7a5c', beak: '#fff3df' }, MACAW2 = { body: '#2f9be8', belly: '#ffd23f', tail: ['#2f6fd0', '#2f9be8', '#2f6fd0'], wing: ['#2f9be8', '#38c9a4', '#2f6fd0'], crest: '#7ed957', beak: '#3d3a52' };

  // ---------- chỗ đặt hoa: [x, y, z, cỡ, đợt mưa nào làm nở]; bướm cũng đậu ở đây
  const FL = [
    [-11.6, .8, 7.3, .62, 1], [-10.1, .95, 7.7, .7, 1], [-8.6, .75, 7.2, .58, 1], [-7.1, .9, 7.7, .66, 1], [-5.5, .75, 7.3, .58, 1], [5.4, .8, 7.3, .6, 1], [7, .95, 7.7, .7, 1], [8.6, .75, 7.2, .58, 1], [10.2, .9, 7.6, .66, 1], [11.8, .75, 7.2, .58, 1],
    [-8.3, 1.05, -7.8, .8, 0], [-1.35, .9, -5.4, .8, 0], [-1.3, 1.5, -7.6, .84, 0], [2.4, 1.05, -7.9, .88, 0], [5.5, 1.2, -8, .9, 0], [8.1, .95, -8, .8, 0], [-12.3, 1.1, -.4, .84, 0], [12.3, 1.15, 1.6, .84, 0], [12.2, 1, -4.4, .8, 0], [-12.35, 1, 3.6, .55, 0],
    [-9.2, 6.05, -8.55, .62, 2], [-7.6, 5.5, -8.6, .55, 2], [1.9, 5.05, -8.6, .55, 2], [3.6, 4.75, -8.6, .6, 2], [5.4, 4.85, -8.6, .55, 2], [7.2, 5.4, -8.6, .62, 2], [12.5, 4.9, -5.4, .6, 2], [12.5, 4.7, -2.2, .62, 2], [-12.5, 4.8, -4.6, .62, 2], [-12.5, 4.7, -1.6, .58, 2],
  ], FCOL = ['#ff5d8f', '#ffd23f', '#ff8a3d', '#b07bf5', '#ffffff', '#ff7ab8', '#5fc0ff'];

  // ---------- đàn bướm: một lưới cho cánh, một lưới cho thân. goal = { x, y, z, yaw, pitch } thì bay tới đó và đậu lại
  const B = [], NB = 11, MAXB = NB + 6; let WM = null, BM = null, O = null, O2 = null, M4 = null;
  for (let i = 0; i < MAXB; i++) B.push({ on: i < NB, x: rnd(-8, 8), y: rnd(2, 4.5), z: rnd(-6, 3), yaw: 0, pitch: 0, tx: 0, ty: 3, tz: 0, sit: 0, next: 0, open: 1, s: i < NB ? rnd(.62, .85) : .85, seed: i * 2.4, col: BUG[i % 8], goal: null, v: 3.2, flap: .5, vis: 1 });
  function flock(now, dt) {
    if (!WM) return; const X = C.rooms.r_zoo.x;
    for (let i = 0; i < MAXB; i++) {
      const b = B[i]; if (!b.on) { O.scale.setScalar(0); O.position.set(0, -9, 0); O.updateMatrix(); WM.setMatrixAt(i * 2, O.matrix); WM.setMatrixAt(i * 2 + 1, O.matrix); BM.setMatrixAt(i, O.matrix); continue; }
      if (b.goal) { b.tx = b.goal.x; b.ty = b.goal.y; b.tz = b.goal.z; b.next = 0; }
      else if (now > b.next) { b.sit = b.sit ? 0 : 1; b.next = now + (b.sit ? 7 : 3.5) + (i % 4); if (b.sit) { const f = FL[(Math.random() * FL.length) | 0]; b.tx = f[0]; b.ty = f[1] + .28; b.tz = f[2] + .16; } else { b.tx = rnd(-10.5, 10.5); b.ty = rnd(2.4, 5); b.tz = rnd(-6.5, 4); } }
      const sh = C.view.shot; let tz = b.tz; if (sh && !b.goal && sh.dist < 14 && Math.abs(b.x + X - sh.x) < 5.5) tz = Math.min(tz, sh.z - C.rooms.r_zoo.z - 2.2);           // đang quay gần thì bay phía sau, không che mặt bé
      const dx = b.tx - b.x, dy = b.ty - b.y, dz = tz - b.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz), sp = Math.min(d * 2.6, b.goal ? 5.2 : b.v), k = d > .001 ? Math.min(1, sp * dt / d) : 0, fly = clamp((d - .06) * 2.5, 0, 1);
      b.x += dx * k; b.y += dy * k; b.z += dz * k; const want = fly > .4 ? Math.atan2(dx, dz) + sin(now * 3 + b.seed) * .5 : b.goal && b.goal.yaw != null ? b.goal.yaw : b.yaw, pt = fly > .4 ? -.25 : b.goal && b.goal.pitch != null ? b.goal.pitch : -.35, e = 1 - Math.exp(-dt * 7);
      const cam = C.cam.position, cd = Math.hypot(b.x + X - cam.x, b.y - cam.y, b.z - cam.z), hide = sh && !b.goal && sh.dist < 14 && b.z > sh.z - C.rooms.r_zoo.z - 1.2 && Math.abs(b.x + X - sh.x) < 4.5; b.vis += ((hide ? 0 : 1) - b.vis) * e; const near = b.goal ? 1 : b.vis * clamp((cd - 4.6) / 1.6, 0, 1);
      let da = (want - b.yaw) % (2 * PI); if (da > PI) da -= 2 * PI; if (da < -PI) da += 2 * PI; b.yaw += da * e; b.pitch += (pt - b.pitch) * e; b.flap += (fly - b.flap) * e;
      const f = b.flap, ang = f * (.25 + sin(now * 21 + b.seed) * .95) + (1 - f) * (.62 + sin(now * 1.9 + b.seed) * .5) + (1 - b.open) * .5;
      O.position.set(b.x, b.y + f * sin(now * 6.3 + b.seed) * .16, b.z); O.rotation.set(b.pitch, b.yaw, 0); O.scale.setScalar(b.s * (b.goal && b.goal.k || 1) * near); O.updateMatrix(); BM.setMatrixAt(i, O.matrix);
      O2.scale.set(b.open, 1, .3 + .7 * b.open); O2.rotation.z = ang; O2.updateMatrix(); M4.multiplyMatrices(O.matrix, O2.matrix); WM.setMatrixAt(i * 2, M4); O2.scale.x = -b.open; O2.rotation.z = -ang; O2.updateMatrix(); M4.multiplyMatrices(O.matrix, O2.matrix); WM.setMatrixAt(i * 2 + 1, M4);
    }
    let top = NB; while (top < MAXB && B[top].on) top++; WM.count = top * 2; BM.count = top; WM.instanceMatrix.needsUpdate = BM.instanceMatrix.needsUpdate = true;
  }
  const paintBug = i => { const c = new window.THREE.Color(B[i].col); WM.setColorAt(i * 2, c); WM.setColorAt(i * 2 + 1, c); WM.instanceColor.needsUpdate = true; };
  let FM = null, RM = null, BOW = null, lastBloom = -1; const RN = 150, drop = [];
  function garden() {                                                     // chỉ tính lại khi độ nở đổi
    const key = S.bloom[0] + S.bloom[1] * 7.3 + S.bloom[2] * 53; if (!FM || key === lastBloom) return; lastBloom = key;
    FL.forEach((f, i) => { const k = S.bloom[f[4]], s = f[3] * k; O.position.set(f[0], f[1], f[2]); O.rotation.set(.75 + sin(i * 3) * .2, sin(i * 5) * .35, 0); O.scale.set(s, s * (k < .5 ? 1.9 : 1.1), s); O.updateMatrix(); FM.setMatrixAt(i, O.matrix); }); FM.instanceMatrix.needsUpdate = true;
  }
  function weather(now) {
    if (!RM) return; RM.visible = S.rain > .02; BOW.visible = S.bow > .01; BOW.material.opacity = S.bow * .8; if (!RM.visible) return; const n = Math.ceil(RN * S.rain); RM.count = n;
    for (let i = 0; i < n; i++) { const d = drop[i], u = (now * d.v + d.s) % 1; O.position.set(d.x - u * .5, 7.4 - u * 7.2, d.z); O.rotation.set(0, 0, -.07); O.scale.set(1, d.l, 1); O.updateMatrix(); RM.setMatrixAt(i, O.matrix); } RM.instanceMatrix.needsUpdate = true;
  }

  // nước thác, bọt, vệt trôi theo suối (toạ độ phòng)
  const ST = [[-5.6, -5], [-7, -3.7], [-8.4, -2.95], [-10.4, -2.65], [-13, -2.6]]; let FALL = null, PUFF = null, FLOW = null;
  function water(t) {
    if (!FALL) return;
    for (let i = 0; i < 9; i++) { const u = (t * .85 + i / 9 + (i % 2) * .05) % 1, v = u * u * .75 + u * .25; O.position.set(-4.2 + (i % 5 - 2) * .33, 3.7 * (1 - v) + .37, -7.83 + 1.35 * Math.sqrt(v)); O.rotation.set(-.25 * (1 - v), 0, 0); O.scale.set(1, .5 + v * .8, 1); O.updateMatrix(); FALL.setMatrixAt(i, O.matrix); }
    for (let i = 0; i < 4; i++) { const u = (t * .9 + i * .25) % 1; O.position.set(-4.2 + (i - 1.5) * .5, .15 + sin(u * PI) * .3, -6.45 + (i % 2) * .15); O.rotation.set(0, 0, 0); O.scale.setScalar(.5 + sin(u * PI) * .6); O.updateMatrix(); PUFF.setMatrixAt(i, O.matrix); }
    for (let i = 0; i < 4; i++) { const v = ((t * .16 + i / 4) % 1) * 3.99, k = v | 0, f = v - k, A = ST[k], E = ST[k + 1]; O.position.set(A[0] + (E[0] - A[0]) * f, .11, A[1] + (E[1] - A[1]) * f + sin(t + i * 2) * .2); O.rotation.set(0, -Math.atan2(E[1] - A[1], E[0] - A[0]), 0); O.scale.setScalar(1); O.updateMatrix(); FLOW.setMatrixAt(i, O.matrix); }
    FALL.instanceMatrix.needsUpdate = PUFF.instanceMatrix.needsUpdate = FLOW.instanceMatrix.needsUpdate = true;
  }

  // ---------- cầu cong bắc qua suối: ai đứng trên cầu thì được nâng theo mặt cầu
  const BR = { x: -9.2, z: -2.75, w: 1.25, l: 1.95, h: .62 }, deck = z => BR.h * Math.max(0, 1 - ((z - BR.z) / BR.l) ** 2);
  const lift = a => { const g = a && a.root; if (!g) return; const R = C.rooms.r_zoo, x = g.position.x - R.x, z = g.position.z - R.z; if (Math.abs(x - BR.x) < BR.w + .3 && Math.abs(z - BR.z) < BR.l) g.position.y += deck(z); };

  // bé đi cùng không biết tìm đường vòng qua cầu: hai bé ở hai bờ suối lâu quá thì đưa sang cạnh nhau
  let apart = 0; const bank = (x, z) => x < -6 && z < -3.6;
  const together = dt => { const R = C.rooms.r_zoo, q = C.pal, t = q.spot || C.player; if (bank(t.x - R.x, t.z - R.z) === bank(q.x - R.x, q.z - R.z)) { apart = 0; return; } apart += dt; if (apart > (q.spot ? .5 : 1.6)) { q.x = t.x + (q.spot ? 0 : .9); q.z = t.z + (q.spot ? 0 : .5); apart = 0; } };

  // ---------- bảng vòng đời bướm (vẽ tay)
  const CYCLE = `<svg viewBox="0 0 240 150"><rect width="240" height="150" rx="10" fill="#fff8e1"/><rect x="5" y="5" width="230" height="140" rx="8" fill="none" stroke="#2fa894" stroke-width="5"/><g fill="none" stroke="#ff9f43" stroke-width="6" stroke-linecap="round"><path d="M82 34q34-18 70 0m-9-9 9 9-12 5"/><path d="M203 66q8 16-4 30m13-5-13 5-3-13"/><path d="M152 126q-34 10-66 0m11 8-11-8 12-6"/><path d="M36 96q-8-16 2-28m-11 7 11-7 4 12"/></g><ellipse cx="50" cy="40" rx="27" ry="14" fill="#6cc95a"/><g fill="#fffaf0" stroke="#c9a96a" stroke-width="2"><circle cx="42" cy="36" r="6"/><circle cx="54" cy="33" r="6"/><circle cx="60" cy="42" r="6"/></g><g stroke="#2b2140" stroke-width="2"><circle cx="170" cy="46" r="10" fill="#ffd23f"/><circle cx="183" cy="40" r="10" fill="#7ed957"/><circle cx="196" cy="46" r="10" fill="#ffd23f"/><circle cx="209" cy="41" r="11" fill="#7ed957"/></g><circle cx="213" cy="39" r="2.500" fill="#2b2140"/><path d="M166 102h48" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M190 104q17 14 0 36q-17-22 0-36" fill="#8fd16a" stroke="#4a8a3a" stroke-width="3"/><g transform="translate(52 118)" stroke="#2b2140" stroke-width="2.500"><path d="M0 0C-14-28-42-18-30 2C-34 20-12 24 0 4C12 24 34 20 30 2C42-18 14-28 0 0" fill="#ff7aa2"/><path d="M0-10v24" stroke-width="6" stroke-linecap="round"/></g></svg>`;
  const FOOT = `<svg viewBox="0 0 200 120"><rect width="200" height="120" rx="10" fill="#e8f7ff"/><rect x="4" y="4" width="192" height="112" rx="8" fill="none" stroke="#f0453f" stroke-width="5"/><g stroke="#2b2140" stroke-width="2.500"><path d="M20 84q0-44 32-46q22 0 22 24q0 22-20 30z" fill="#f0453f"/><path d="M70 50q18 2 12 20q-6-8-14-8z" fill="#fff3df"/><circle cx="62" cy="52" r="4" fill="#2b2140"/><path d="M112 92q-6-46 20-50q18 0 18 18q0 22-16 34z" fill="#2d2a44"/><path d="M146 44q42-8 42 24q-14-12-40-6z" fill="#ff9f1c"/><circle cx="139" cy="54" r="5" fill="#4db8f0"/></g><path d="M12 96h176" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/></svg>`;

  const RIGS = {}, HUM = [2.75, -.1, 4.15];
  function build(p) {
    const W = 13, D = 9, pipe = (x, y, z, h) => p.raw(new p.T.PlaneGeometry(.18, h), x, y + h / 2, z + .08, 1, 1, 1, FRAME, { flat: 1 }), side = (s, d, y, z, w, h, c, o = {}) => p.raw(new p.T.PlaneGeometry(w, h), s * (W - d), y + h / 2, z, 1, 1, 1, c, { flat: 1, ry: -s * PI / 2, ...o });
    // ---- nền: cỏ rêu, lối đá uốn quanh, vòng hoa giữa phòng
    p.slab(0, 5.6, 4.4, 6.6, '#f3dfae', .06); p.slab(0, -1.6, 2.6, 7.2, '#f3dfae', .06); p.slab(4.6, -1.4, 9.4, 2.2, '#f3dfae', .055); p.slab(-4.6, 1.4, 9.4, 2.2, '#f3dfae', .055); p.slab(-9.2, .3, 2.4, 3, '#f3dfae', .055);
    flat(p, 0, 1.3, 3.5, 3.1, '#fffaf0', .08, 24); flat(p, 0, 1.3, 3.2, 2.8, '#8fdcc4', .1, 24); for (let i = 0; i < 6; i++) { const a = i * PI / 3; flat(p, cos(a) * 1.75, 1.3 + sin(a) * 1.5, .95, .85, i % 2 ? '#ff9fc4' : '#ffd97a', .115, 9); } flat(p, 0, 1.3, .95, .85, '#fff3b0', .13, 12);
    for (let i = 0; i < 16; i++) { const x = [-3.4, 3.2, 6.2, 8.8, -6.4, -3.9, 4.3, 7.6, -11.3, 11.4, -4.2, 6.8, 9.7, -7.2, 3.6, -1.9][i], z = [5.2, 4.6, 3.8, 5.3, 4.4, 3.9, 6.1, 1.9, 6, 5.6, -1.4, -5.1, 2.6, -1.1, 1.2, -4.1][i]; flat(p, x, z, .42 + (i % 3) * .12, .32, i % 2 ? '#c9ec9f' : '#8fcf7c', .06, 5); }
    for (const [x, z, a, b] of [[-10, 7.4, 3.2, 1.2], [-6.6, 7.6, 2.4, 1], [6.8, 7.5, 2.6, 1.1], [10.4, 7.4, 2.6, 1.2], [11.7, -6.8, 2, 2.3], [5.4, -8, 3.6, 1]]) flat(p, x, z, a, b, '#7a5a3c', .045, 12);

    // ---- vách kính: trời, đồi, rừng cây ngoài kia, rồi khung trắng
    const zb = -D + .06; p.raw(new p.T.PlaneGeometry(26, 7), 0, 3.5, zb + .02, 1, 1, 1, '#c9efff', { top: '#8ed4fb', flat: 1 }); for (const [x, y, a, b, c] of [[-9, 1, 5, 2.3, '#9fdb86'], [0, .8, 6, 2.6, '#8bd078'], [9, 1, 5.5, 2.4, '#9fdb86']]) wallDot(p, x, y, zb + .05, a, b, c, 14); for (let i = 0; i < 9; i++) wallDot(p, -11.4 + i * 2.85, 1.5 + (i * 7 % 4) * .35, zb + .07, 1.25, 1.35, i % 2 ? '#58b560' : '#6fc46a', 8); for (const [x, y] of [[-8.4, 5.4], [2.6, 5.9], [9.6, 5.3]]) for (let i = 0; i < 3; i++) wallDot(p, x + (i - 1) * .75, y + (i === 1 ? .2 : 0), zb + .06, .75, i === 1 ? .55 : .38, '#ffffff', 8);
    { const T = p.T, s = new T.Shape(); s.moveTo(-13, 0); for (let i = 0; i <= 18; i++) { const a = PI - i * PI / 18; s.lineTo(cos(a) * 13, sin(a) * 3.1); } p.raw(new T.ShapeGeometry(s), 0, 7, zb, 1, 1, 1, '#8ed4fb', { flat: 1, top: '#6cc0f2' }); }
    p.box(0, 0, zb + .1, 26, 1, .3, '#d98a63'); for (let i = 0; i < 26; i++) p.raw(new p.T.PlaneGeometry(1.84, .36), -12 + (i % 13) * 2 + (i > 12 ? .9 : 0), i > 12 ? .72 : .3, zb + .27, i === 25 ? .01 : 1, 1, 1, i % 3 ? '#e6a07a' : '#cf7d56', { flat: 1 }); p.box(0, 1, zb + .14, 26, .16, .46, FRAME);
    for (let i = 0; i <= 10; i++) { const x = -13 + i * 2.6; pipe(x, 1, zb + .16, 6 + 3.1 * Math.sqrt(Math.max(0, 1 - (x / 13) ** 2))); } for (const y of [4, 6.9]) p.box(0, y, zb + .16, 26, .16, .16, FRAME);
    for (let i = 0; i < 9; i += 2) p.raw(new p.T.PlaneGeometry(.22, 1.9), -10.9 + i * 2.6, 5.4, zb + .1, 1, 1, 1, '#ffffff', { flat: 1, rz: -.6 });
    const arch = (z, r, c) => tube(p, Array.from({ length: 9 }, (_, i) => { const a = PI - i * PI / 8; return [cos(a) * 13, 7 + sin(a) * 3.1, z]; }), r, c, 12, 3); arch(zb + .2, .14, FRAME); arch(-4.6, .1, '#f4fbff'); for (const a of [.55, 1.15, PI - 1.15, PI - .55]) tube(p, [[cos(a) * 13, 7 + sin(a) * 3.1, zb], [cos(a) * 13, 7 + sin(a) * 3.1, -4.6]], .07, '#f4fbff', 1, 3);
    for (const s of [-1, 1]) { const x = s * (W - .05); side(s, .04, 0, 0, 18, 7, '#bfeaff', { top: '#7ccaf7' }); p.box(x - s * .1, 0, 0, .3, 1, 18, '#d98a63'); p.box(x - s * .12, 1, 0, .4, .16, 18, FRAME); for (let i = 0; i <= 6; i++) side(s, .14, 1, -8.8 + i * 2.95, .18, 6, FRAME); for (const y of [4, 6.86]) side(s, .15, y, 0, 18, .16, FRAME); for (let i = 0; i < 6; i++) { const z = -7.3 + i * 2.95; p.raw(new p.T.CircleGeometry(1, 8), x - s * .06, 1.6 + (i % 3) * .3, z, 1.3, 1.25, 1, i % 2 ? '#6fc46a' : '#58b560', { flat: 1, ry: -s * PI / 2 }); } for (const [z, y] of [[-4.6, 5.3], [2.2, 5.7], [6.6, 4.9]]) for (let i = 0; i < 3; i++) p.raw(new p.T.CircleGeometry(1, 7), x - s * .05, y + (i === 1 ? .2 : 0), z + (i - 1) * .75, .75, i === 1 ? .55 : .38, 1, '#ffffff', { flat: 1, ry: -s * PI / 2 }); }

    // ---- thác nước, vách đá, hồ, suối
    for (const [x, y, z, r, c, sy] of [[-6.3, .7, -8, 1.35, 0, 1], [-2.2, .6, -8, 1.3, 1, 1], [-6, 2.1, -8.3, 1.15, 1, 1], [-2.5, 2, -8.3, 1.1, 2, 1], [-5.8, 3.4, -8.4, .95, 2, .9], [-2.8, 3.3, -8.4, .95, 0, .9], [-4.2, 1.6, -8.6, 1.7, 2, 1.5], [-4.2, 4, -8.5, 1.25, 1, .62], [-5.4, 4.3, -8.4, .7, 3, .8], [-3, 4.25, -8.4, .7, 3, .8]]) ball(p, x, y, z, r, ROCK[c], { seg: r > 1.2 ? 7 : 6, sy, sz: .75, ry: x }); p.solid(-4.2, -8.1, 6.4, 1.9);
    for (const [x, y, z, r] of [[-6.2, 3, -7.7, .5], [-2.3, 2.95, -7.6, .45], [-5.2, 4.95, -8, .5], [-3.1, 4.9, -8, .45]]) ball(p, x, y, z, r, '#6cc95a', { seg: 6, sy: .45 });
    flat(p, -4.2, -5.7, 2.75, 1.85, '#cbb98f', .07, 16); flat(p, -4.2, -5.7, 2.4, 1.55, WATER, .1, 16); flat(p, -4.5, -5.9, 1.6, .9, '#8bdcfa', .12, 12); p.solid(-4.2, -5.9, 4.7, 2.5);
    const st = ST, ribbon = (w, c, y) => { const P = [], I = []; st.forEach(([x, z], i) => { const a = st[Math.max(0, i - 1)], b = st[Math.min(4, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * w, nz = (b[0] - a[0]) / L * w; P.push(x + nx, 0, z + nz, x - nx, 0, z - nz); if (i) I.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); }); p.raw(geo(p.T, P, I), 0, y, 0, 1, 1, 1, c, { flat: 1 }); }; ribbon(1.05, '#cbb98f', .075); ribbon(.78, WATER, .095);
    p.solid(-6.6, -3.95, 1.7, 1.7); p.solid(-7.45, -3.2, .6, 1.9); p.solid(-11.85, -2.65, 2.4, 1.7);
    for (let i = 0; i < 11; i++) { const a = -.5 + i * .5; if (a > 2.5 && a < 3.2) continue; ball(p, -4.2 + cos(a) * 2.65, .12, -5.7 + sin(a) * 1.75, .26 + (i % 3) * .08, ROCK[i % 4], { seg: 4, sy: .75 }); } for (const [x, z, r] of [[-6.9, -2.75, .3], [-7.5, -2.1, .24], [-11.2, -1.6, .3], [-11.4, -3.7, .28], [-7.7, -4.2, .26]]) ball(p, x, .1, z, r, ROCK[(r * 50 | 0) % 4], { seg: 5, sy: .75 });
    for (const [x, z, r] of [[-5.4, -5, .34], [-3.2, -4.9, .4], [-2.7, -5.5, .28]]) { flat(p, x, z, r, r, '#57b84a', .14, 7); } ball(p, -3.2, .24, -4.9, .16, '#ff9fc4', { seg: 5, sy: .7 });
    p.at(-5.4, .16, -4.95, .3, q => { ball(q, 0, .1, 0, .2, '#7ed957', { seg: 6, sy: .7 }); for (const s of [-1, 1]) { ball(q, s * .09, .25, .1, .07, '#7ed957', { seg: 5 }); ball(q, s * .09, .27, .15, .035, INK, { seg: 4 }); } });       // ếch con trên lá súng

    // ---- cầu gỗ cong
    for (let i = 0; i < 9; i++) { const z = BR.z + (i - 4) * .42; p.box(BR.x, deck(z) - .06 + .02, z, 2.5, .12, .38, i % 2 ? '#c98a4b' : '#d99a5b', { rx: -(z - BR.z) * -.3 }); } for (const s of [-1, 1]) { const x = BR.x + s * 1.28, pt = [-1.8, -.9, 0, .9, 1.8]; for (const z of [-1.8, 0, 1.8]) p.cyl(x, 0, BR.z + z, .08, deck(BR.z + z) + .62, DARK, { seg: 5, open: 1 }); tube(p, pt.map(z => [x, deck(BR.z + z) + .56 - (Math.abs(z) === .9 ? .08 : 0), BR.z + z]), .055, '#e8c98a', 6, 4); p.solid(x + s * .12, BR.z, .16, 3.7); }

    // ---- cây tổ chim (góc trái), thang nhỏ, đống que và giỏ lông
    tube(p, [[-11.7, 0, -7.5], [-11.5, 1.4, -7.5], [-11.8, 3, -7.6], [-11.5, 4.9, -7.7]], .42, '#9a6a40', 5, 6); p.post(-11.6, -7.5, .7); tube(p, [[-11.6, 1.7, -7.5], [-10.6, 2.25, -7.1], [-9.6, 2.32, -6.9], [-8.2, 2.85, -6.8]], .17, '#9a6a40', 5, 4); tube(p, [[-11.7, 3, -7.6], [-10.4, 3.9, -7.8], [-9, 4.1, -7.9]], .13, '#9a6a40', 3, 4);
    for (const [x, y, z, r, c] of [[-11.7, 5.4, -7.6, 1.35, 0], [-9.9, 4.9, -8, 1, 1], [-8.5, 4.4, -8.1, .7, 4], [-12.2, 3.9, -7.3, .75, 2]]) ball(p, x, y, z, r, LEAF[c], { seg: 7, sy: .75 }); leaf(p, -8.2, 2.85, -6.8, .9, .8, .22, .4, LEAF[2]); leaf(p, -8.2, 2.85, -6.8, 2, .7, .2, .5, LEAF[1]);
    p.at(-11.9, 0, -4.95, .3, q => { for (let i = 0; i < 9; i++) twig(q, (i % 3 - 1) * .14, .05 + i * .06, (i % 2 - .5) * .25, 1.2, .09, i % 2 ? '#b58350' : DARK, i * .5, .06); q.cyl(.15, 0, .95, .32, .4, '#d9a35c', { seg: 7, r2: .4, open: 1 }); flat(q, .15, .95, .36, .36, '#fffaf0', .36, 7); for (let i = 0; i < 3; i++) ball(q, .05 + i * .1, .5, .9 + (i % 2) * .12, .2, ['#ffffff', '#ffd6e6', '#d6f0ff'][i], { seg: 5, sy: 1.2, sz: .3, rz: i * .5 - .5 }); q.solid(0, .3, 1, 1.4); });

    // ---- hai cây đậu của vẹt, xích đu vòng, chậu hạt
    for (const [x, c] of [[4, '#ff9f43'], [6.9, '#38c9a4']]) { p.cyl(x, 0, -6.7, .5, .18, c, { seg: 9 }); p.cyl(x, .1, -6.7, .09, 1.5, WOOD, { seg: 5, open: 1 }); p.cyl(x - .75, 1.62, -6.7, .1, 1.5, '#c98a4b', { seg: 5, rz: -PI / 2 }); for (const s of [-1, 1]) { p.cyl(x + s * .62, 1.66, -6.6, .1, .2, '#4db8f0', { seg: 5, r2: .16, open: 1 }); } p.post(x, -6.7, .5); }
    p.sign(5.45, 5.95, -8.5, 'NHÀ BƯỚM VÀ CHIM', { w: 7.4, h: 1.25, bg: '#2fa894', fg: '#ffffff', frame: '#fff3d6' });
    p.sign(12.72, 2.2, 4.3, CYCLE, { w: 3.5, h: 2.2, ry: -PI / 2 }); p.box(12.8, 2.1, 4.3, .08, 2.4, 3.7, WOOD); p.sign(-12.72, 2.2, 6.4, FOOT, { w: 2.9, h: 1.75, ry: PI / 2 }); p.box(-12.8, 2.1, 6.4, .08, 1.95, 3.1, WOOD);

    // ---- cây già có hốc cú, cành tu-can (góc phải)
    p.cyl(11.3, 0, -7.6, 1.05, 4.6, '#8f6038', { seg: 9, r2: .7, top: '#a8744a', open: 1 }); p.post(11.3, -7.6, 1.15); for (const [x, z] of [[10.3, -6.9], [11.6, -6.6], [12.3, -7.1]]) p.cone(x, 0, z, .35, .9, '#8f6038', { seg: 5, open: 1 }); ball(p, 11.15, 2.65, -6.93, .62, '#4a3326', { seg: 9, sy: 1.15, sz: .25 }); p.raw(new p.T.RingGeometry(.52, .7, 9), 11.15, 2.65, -6.78, 1, 1.12, 1, '#c99a66', { flat: 1 });
    tube(p, [[10.9, 3.9, -7.6], [9.9, 4.2, -7.3], [8.6, 4.05, -7.2]], .15, '#8f6038', 4, 5); for (const [x, y, z, r, c] of [[11.4, 5.3, -7.7, 1.5, 3], [10.1, 5.9, -8, 1.1, 0], [12.2, 4.4, -6.8, .75, 1], [8.4, 4.75, -8, .7, 2]]) ball(p, x, y, z, r, LEAF[c], { seg: r > 1.2 ? 8 : 7, sy: .72 });

    // ---- góc nuôi sâu bướm: khay cây lá, giá treo nhộng
    p.box(10.65, 0, -2.1, 2.7, .75, 1.1, '#38b6a0'); for (let i = 0; i < 3; i++) p.raw(new p.T.CircleGeometry(.17, 6), 9.85 + i * .8, .38, -1.54, 1, 1, 1, ['#ffd23f', '#ffffff', '#ff9fc4'][i], { flat: 1 }); p.solid(10.65, -2.1, 2.9, 1.3); p.box(10.65, .7, -2.1, 2.45, .08, .86, '#6b4a35'); for (const x of [9.35, 11.95]) p.cyl(x, 0, -2.1, .09, 3.1, WOOD, { seg: 6, open: 1 }); p.cyl(9.2, 3.05, -2.1, .09, 2.9, '#c98a4b', { seg: 6, rz: -PI / 2 });
    for (let i = 0; i < 5; i++) leaf(p, 9.75 + i * .45, .75, -2.15, [-.9, .3, PI, -.3, 1][i], .85, .22, 1, LEAF[(i * 2) % 5], { drop: .5, one: 1, n: 3 }); leaf(p, 10.05, 1.12, -1.7, PI / 2, 1.5, .42, 0, '#6cc95a', { drop: .04, n: 4 }); p.cyl(10.9, .7, -1.95, .06, .5, '#57b84a', { seg: 5, rx: .4 });
    p.at(11.7, 3.05, -2.1, 0, q => { ball(q, 0, -.36, 0, .13, '#8fd16a', { seg: 6, sy: 1.9 }); }); p.at(9.6, 3.05, -2.1, 0, q => { ball(q, 0, -.34, 0, .12, '#d8b06a', { seg: 6, sy: 1.9 }); });
    p.at(9.05, 0, -2.6, 0, q => { q.cyl(0, 0, 0, .3, .5, '#d9a35c', { seg: 8, r2: .38, open: 1 }); for (let i = 0; i < 3; i++) leaf(q, 0, .4, 0, i * 2.1, .5, .16, .9, LEAF[i], { one: 1, n: 2 }); });

    // ---- cọc treo ống mật chim ruồi
    p.cyl(-11.2, 0, 1.5, .42, .16, '#ff7aa2', { seg: 9 }); p.cyl(-11.2, .1, 1.5, .07, 3.5, WOOD, { seg: 6, open: 1 }); tube(p, [[-11.2, 3.5, 1.5], [-10.9, 3.95, 1.5], [-10.4, 3.85, 1.5], [-10.3, 3.55, 1.5]], .055, WOOD, 6, 4); p.post(-11.2, 1.5, .4);

    // ---- cây lá to, giàn hoa, dây leo rủ
    banana(p, 1.95, -8, 2.5, 2.5, 7, { arc: 5.4 }); banana(p, 8.7, -8.1, 2.3, 2.2, 6, { arc: 4.8, c: 2 });
    for (const [x, z, n, l, a] of [[-8.4, -8.1, 5, 1.6, 0], [-.9, -7.9, 6, 1.8, 0], [5.45, -8.4, 6, 1.7, 0], [12.3, -4.4, 5, 1.6, -PI / 2], [-12.5, 3.6, 5, 1.4, PI / 2], [12.4, 1.4, 6, 2, -PI / 2], [-12.5, -.4, 5, 1.4, PI / 2]]) plant(p, x, z, n, l, l * .32, .75, { cut: 1, a0: a, arc: 3.8, c: n, n: 3, one: 1 });
    FL.slice(0, 10).forEach((f, i) => { plant(p, f[0], f[2] - .02, 4, .95, .26, .75, { arc: 6.1, c: i, n: 2, a0: i, one: 1 }); }); FL.slice(0, 20).forEach(f => p.cyl(f[0], 0, f[2] - .04, .035, f[1], '#4aa84e', { seg: 3, open: 1 }));
    const vine = (pts, n, r = .05) => { tube(p, pts, r, '#4a8f3f', Math.ceil(n * .6) + 1, 3); const c = new p.T.CatmullRomCurve3(pts.map(a => new p.T.Vector3(...a))); for (let i = 0; i < n; i++) { const v = c.getPoint((i + .5) / n); leaf(p, v.x, v.y, v.z + .05, (i % 2 ? -1 : 1) * 1.1, .5, .17, .1, LEAF[(i * 3) % 5], { n: 2, one: 1, drop: .8 }); } };
    vine([[-12.6, 6.3, -8.5], [-10.4, 6.4, -8.5], [-8.6, 5.7, -8.5], [-7.2, 6.4, -8.5]], 7); vine([[1.2, 6.2, -8.5], [2.4, 4.9, -8.5], [4.6, 4.6, -8.5], [6.6, 5.1, -8.5], [8, 6.3, -8.5]], 10); for (const s of [-1, 1]) vine([[s * 12.6, 6.4, -6.6], [s * 12.55, 4.9, -5], [s * 12.55, 5.3, -3.6], [s * 12.55, 4.7, -2], [s * 12.6, 6.2, 0]], 7); for (const [x, y] of [[-10.7, 5.2], [10.9, 5.4]]) vine([[x, 8.5, -4.6], [x + .1, y + 1.6, -4.6], [x - .1, y, -4.6]], 3, .035);

    // ---- xe vườn, bình tưới, ghế thấp, vợt bướm
    p.at(9.6, 0, 4.4, -.25, q => { q.box(0, .35, 0, 2, .45, 1.05, '#ff7a6b'); for (const s of [-1, 1]) q.cyl(s * .7, .3, .52, .3, .1, '#4b5d78', { seg: 7, rx: PI / 2 }); for (let i = 0; i < 3; i++) { q.cyl(-.62 + i * .62, .7, 0, .17, .3, '#d98a63', { seg: 7, r2: .23, open: 1 }); for (let k = 0; k < 3; k++) leaf(q, -.62 + i * .62, .95, 0, k * 2.1 + i, .4, .13, .9, LEAF[(k + i) % 5], { n: 2, one: 1 }); } q.cyl(1, .6, 0, .05, 1, WOOD, { seg: 4, rz: -1.1, open: 1 }); q.solid(0, 0, 2.2, 1.3); });
    p.at(6, 0, 5.9, .4, q => { q.cyl(0, 0, 0, .28, .46, '#4db8f0', { seg: 8 }); q.cyl(.24, .16, 0, .06, .55, '#4db8f0', { seg: 5, rz: -.9, open: 1 }); q.ring(-.26, .3, 0, .17, .035, '#2f8fd0', { seg: 5 }); });
    p.at(-5.9, 0, 5.2, .15, q => { q.box(0, .42, 0, 2.2, .14, .7, '#d99a5b'); for (const s of [-1, 1]) q.box(s * .8, 0, 0, .3, .42, .6, DARK); q.solid(0, 0, 2.3, .9); ball(q, -.6, .72, 0, .2, '#ffd23f', { seg: 6 }); q.box(.45, .56, 0, .55, .1, .42, '#ff7aa2', { ry: .3 }); });
    p.at(4.5, 0, 3.4, 0, q => { ball(q, 0, .22, 0, .42, ROCK[1], { seg: 7, sy: .6 }); ball(q, 0, .48, .02, .24, '#c98a4b', { seg: 7, sy: .8 }); ball(q, .3, .42, .05, .13, '#ffe0b0', { seg: 6 }); for (const s of [-1, 1]) q.cyl(.36, .5, .05 + s * .05, .015, .16, '#ffe0b0', { seg: 3, rz: -.3, open: 1 }); q.post(0, 0, .3); });     // ốc sên trên đá

    // ================= phần cử động
    p.part(0, 0, 0, q => { RIGS.red = parrot(q, 4, 1.8, -6.62, MACAW); RIGS.blue = parrot(q, 6.9, 1.8, -6.62, MACAW2); RIGS.tou = toucan(q, 8.95, 4.25, -7.1); RIGS.owl = owl(q, 11.15, 2.15, -6.85); }, (g, t) => {
      [RIGS.red, RIGS.blue].forEach((a, i) => { const s = S.sing[i], d = S.dance, u = a.all.g; u.rotation.z = sin(t * 5.2 + i * .5) * .3 * d + sin(t * 1.1 + i) * .03; u.rotation.y = sin(t * .5 + i * 2) * .25 * (1 - d) + (i ? -.25 : .25); u.position.y = 1.8 + d * Math.abs(sin(t * 5.2)) * .22 + s * .12; u.scale.setScalar(1.12); a.head.g.rotation.z = sin(t * .9 + i * 2) * .16; a.head.g.rotation.x = -s * .35 + d * sin(t * 10.4) * .16; a.jaw.g.position.y = -.1 * s; const w = .1 + s * .5 + d * (.65 + sin(t * 10.4) * .5); a.wl.g.rotation.z = w; a.wr.g.rotation.z = -w; });
      const a = RIGS.tou, o = RIGS.owl; a.all.g.rotation.y = -.35 + sin(t * .4) * .3; a.all.g.position.y = 4.25 + S.dance * Math.abs(sin(t * 5.2 + 1)) * .14; a.head.g.rotation.x = sin(t * .8) * .1 - S.dance * sin(t * 5.2) * .2; a.head.g.rotation.z = sin(t * .55) * .22;
      const k = sin(t * .35); o.head.g.rotation.y = -.3 + (k > 0 ? 1 : -1) * 1.9 * clamp((Math.abs(k) - .92) * 16, 0, 1); o.head.g.rotation.z = S.dance * sin(t * 5.2) * .3; o.lid.g.visible = (t % 4.3) < .16 || (t % 4.3 > .4 && t % 4.3 < .5);
    });
    // ống mật và ba chim ruồi
    p.part(-10.3, 2.3, 1.5, q => {
      RIGS.feed = joint(q, 0, 0, 0, r => { r.cyl(0, 1.12, 0, .02, .16, INK, { seg: 3, open: 1 }); r.cyl(0, .98, 0, .24, .15, '#f0453f', { seg: 7 }); r.cyl(0, 0, 0, .42, .16, '#f0453f', { seg: 8 }); for (const s of [-1, 1]) r.cyl(s * .21, .15, 0, .03, .85, '#eafaff', { seg: 4, open: 1 }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; ball(r, cos(a) * .42, .1, sin(a) * .42, .1, '#ffd23f', { seg: 5 }); } });
      RIGS.nectar = joint(q, 0, .16, 0, r => r.cyl(0, 0, 0, .19, .8, '#ff5d8f', { seg: 7, open: 1, top: '#ff9fc4' }));
      RIGS.hum = [['#2fb872', '#ff3f6e', '#8fe0c0'], ['#3f8fe8', '#8f5bf0', '#bfe0ff'], ['#ff8a3d', '#ffd23f', '#ffd6a8']].map(c => hummer(q, c));
    }, (g, t, dt) => {
      RIGS.nectar.g.scale.y = Math.max(.02, S.feed); RIGS.nectar.g.visible = S.feed > .02; RIGS.feed.g.rotation.z = sin(t * 1.2) * .03;
      RIGS.hum.forEach((a, i) => { const u = a.all.g, an = HUM[i], near = S.hum > i ? 1 : 0, r = .95 + (near ? S.back * (i === 0 ? 1 : 0) * 1.3 + Math.max(0, sin(t * .9 + i * 2)) * .12 : 0); let x, y, z, yaw; if (near) { x = cos(an) * r; z = sin(an) * r * .7 + .12; y = .02 + sin(t * 3 + i) * .05 + (i === 0 ? S.back * .25 : 0); yaw = Math.atan2(-x, -z); } else { const w = t * .55 + i * 2.1; x = -1 + cos(w) * 1.1; z = -2.4 + sin(w * 1.3) * 1.5 + i * .4; y = 1.2 + sin(w * 1.7) * .5 + i * .3; yaw = PI / 2 + sin(w) * .8; } const k = 1 - Math.exp(-(dt || .016) * 3.6); u.position.x += (x - u.position.x) * k; u.position.y += (y - u.position.y) * k; u.position.z += (z - u.position.z) * k; let d = (yaw - u.rotation.y) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; u.rotation.y += d * k; u.scale.setScalar(1.18); const f = sin(t * 71 + i) * .85; a.wl.g.rotation.z = .15 + f; a.wr.g.rotation.z = -.15 - f; });
    });
    // tổ chim lớn dần và chim thợ dệt
    p.part(0, 0, 0, q => {
      const nx = -9.55, ny = 2.42, nz = -6.85, ringOf = (r0, n, y, rad, cols, r = r0 * 1.22) => k => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; twig(k, cos(a) * r, y + (i % 3) * .05, sin(a) * r, rad * 2 * r, .11, cols[i % cols.length], -a + PI / 2 + (i % 2 ? .25 : -.2), (i % 2 ? .12 : -.1)); } };
      RIGS.nest = [k => { ringOf(.42, 8, 0, .6, [DARK, '#a87344', '#c79a5a'])(k); ball(k, 0, 0, 0, .5, '#8a6a45', { seg: 7, sy: .32 }); }, ringOf(.55, 9, .14, .5, ['#c79a5a', DARK, '#e0c080']), k => { ringOf(.63, 9, .28, .48, ['#a87344', '#e0c080', DARK])(k); ball(k, 0, .16, 0, .64, '#a88050', { seg: 7, sy: .36 }); }, k => { ringOf(.66, 10, .42, .46, ['#e0c080', '#c79a5a', '#8fbf5a'])(k); }, k => { for (let i = 0; i < 6; i++) ball(k, cos(i * 1.05) * .48, .52, sin(i * 1.05) * .48, .24, ['#ffffff', '#ffd6e6', '#d6f0ff'][i % 3], { seg: 5, sy: .4, sz: 1.3, ry: i }); }, k => { for (let i = 0; i < 4; i++) { const a = .2 + i * .85; ball(k, cos(a) * .86, .5, sin(a) * .86, .15, ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff'][i], { seg: 5, sy: .7 }); leaf(k, cos(a) * .84, .42, sin(a) * .84, PI / 2 - a, .4, .13, -.2, LEAF[i], { n: 2, one: 1 }); } }].map(f => joint(q, nx, ny, nz, f));
      RIGS.weaver = weaver(q);
    }, (g, t) => { const b = S.bird, a = RIGS.weaver, u = a.all.g; RIGS.nest.forEach((n, i) => { n.g.visible = i < S.nest; }); u.position.set(b.x, b.y + (b.fly ? sin(t * 9) * .08 : 0), b.z); u.rotation.y = b.yaw + (b.fly ? 0 : sin(t * .7) * .25); u.rotation.x = b.peck * (.25 + sin(t * 16) * .3); const w = b.fly ? .9 + sin(t * 26) * .9 : .05 + Math.max(0, sin(t * .8) - .93) * 6; a.wl.g.rotation.z = w; a.wr.g.rotation.z = -w; a.head.g.rotation.y = b.fly ? 0 : sin(t * 1.3) * .5; a.head.g.rotation.z = sin(t * .9) * .15; });
    // nước thác chảy, gợn sóng
    p.part(-4.2, 0, 0, q => {
      const T = q.T, P = [], I = []; for (let i = 0; i <= 6; i++) { const u = i / 6, y = 4.35 * (1 - u) + .1, z = -7.9 + 1.35 * Math.sqrt(u), w = .72 + u * .25; P.push(-w, y, z, w, y, z); if (i) I.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1); } q.raw(geo(T, P, I), 0, 0, 0, 1, 1, 1, '#5fc9f3', { flat: 1, top: '#a8e6ff' }); q.box(0, 4.32, -8.1, 1.45, .1, .6, '#a8e6ff');
      RIGS.ring = joint(q, 0, .15, -5.4, r => r.raw(new q.T.RingGeometry(.94, 1, 16, 1).rotateX(-PI / 2), 0, 0, 0, 1, 1, 1, '#dff6ff', { flat: 1 }));
    }, (g, t) => {
      water(t); const u = (t * .4) % 1; RIGS.ring.g.scale.set(.4 + u * 1.3, .3, .3 + u * .7); RIGS.ring.g.visible = u < .85;
    });
    // dây kéo mưa; cũng là chỗ chạy đàn bướm, hoa, mưa, và nâng bé khi qua cầu
    p.part(.5, 0, -5.4, q => { q.cyl(0, 1.75, 0, .035, 6.4, '#e8c98a', { seg: 4, open: 1 }); q.ring(0, 1.48, 0, .22, .055, '#f0453f', { seg: 8 }); for (const y of [2, 3.1, 4.2]) for (const s of [-1, 1]) leaf(q, 0, y, 0, s * 1.4, .4, .14, .4, LEAF[2], { n: 2, one: 1 }); ball(q, 0, 1.78, 0, .11, '#ffd23f', { seg: 5 }); }, (g, t, dt) => { g.position.y = -S.pull * .42; g.rotation.z = S.pull ? 0 : sin(t * 1.1) * .02; flock(t, dt || .016); garden(); weather(t); together(dt || .016); lift(C.hero.a); lift(C.pal.a); });
    // vỏ nhộng còn lại sau mỗi lần có bướm mới
    p.part(0, 0, 0, q => { RIGS.shell = [0, 1, 2].map(i => joint(q, 10.2 + i * .42, 3.05, -2.1, r => { ball(r, 0, -.26, 0, .13, '#efe0b8', { seg: 5, sy: 1.9 }); })); }, (g, t) => { RIGS.shell.forEach((a, i) => { a.g.visible = i < S.shells && i !== S.hideShell; a.g.rotation.z = sin(t * 1.4 + i) * .08; }); });
  }

  // ---------- các lưới nhẹ gắn thêm một lần khi vào phòng: cánh bướm, thân, hoa, mưa, cầu vồng, tia nắng
  function enter() {
    const R = C.rooms.r_zoo; if (WM || !R.g) return; const T = window.THREE, g = R.g; O = new T.Object3D(); O.rotation.order = 'YXZ'; O2 = new T.Object3D(); M4 = new T.Matrix4();
    const tri = (rows, I) => { const P = [], K = []; rows.forEach(([x, z, c, y]) => { P.push(x, y || 0, z); K.push(c, c, c); }); const w = new T.BufferGeometry(); w.setAttribute('position', new T.Float32BufferAttribute(P, 3)); w.setAttribute('color', new T.Float32BufferAttribute(K, 3)); w.setIndex(I); return w; };
    // cánh phải: cánh trước và cánh sau, viền sẫm, đốm sáng
    const wg = tri([[.03, .1, .75], [.3, .2, 1], [.42, .62, .16], [.78, .66, .12], [.84, .36, .16], [.62, .08, .3], [.05, 0, .75], [.62, .02, .22], [.6, -.34, .16], [.36, -.56, .14], [.1, -.3, .5], [.3, -.16, 1], [.6, .52, 2.2, .012], [.7, .5, 2.2, .012], [.64, .42, 2.2, .012], [.44, -.3, 2.2, .012], [.5, -.24, 2.2, .012], [.5, -.34, 2.2, .012]], [1, 0, 2, 1, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 0, 11, 6, 7, 11, 7, 8, 11, 8, 9, 11, 9, 10, 11, 10, 6, 12, 13, 14, 15, 16, 17]);
    WM = new T.InstancedMesh(wg, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }), MAXB * 2); WM.frustumCulled = false; g.add(WM);
    const q = new C.Paint(); ball(q, 0, 0, -.05, .07, '#3d3050', { seg: 6, sz: 4 }); ball(q, 0, .02, .27, .085, '#3d3050', { seg: 6 }); for (const s of [-1, 1]) q.cyl(s * .07, .05, .3, .013, .3, '#3d3050', { rx: .9, rz: -s * .35, seg: 3, open: 1 }); BM = new T.InstancedMesh(q.mesh().children[0].geometry, C.mat(), MAXB); BM.frustumCulled = false; g.add(BM); for (let i = 0; i < MAXB; i++) paintBug(i);
    // hoa năm cánh, mặt hướng lên
    const f = new C.Paint(); for (let i = 0; i < 5; i++) { const a = i * PI * .4; leaf(f, 0, 0, 0, a, 1, .42, .55, '#ffffff', { n: 2, drop: .35, top: '#ffe9f2', one: 1 }); } ball(f, 0, .16, 0, .25, '#ffd84a', { seg: 4 }); FM = new T.InstancedMesh(f.mesh().children[0].geometry, C.mat(), FL.length); FM.frustumCulled = false; const c = new T.Color(); FL.forEach((a, i) => FM.setColorAt(i, c.set(FCOL[(i * 3) % 7]))); g.add(FM);
    for (let i = 0; i < RN; i++) drop.push({ x: rnd(-12.4, 12.6), z: rnd(-8.4, 6.5), v: rnd(1.1, 1.5), s: Math.random(), l: rnd(.6, 1.2) }); RM = new T.InstancedMesh(new T.PlaneGeometry(.045, .8), new T.MeshBasicMaterial({ color: '#8fd8ff', transparent: true, opacity: .6, depthWrite: false }), RN); RM.frustumCulled = false; RM.visible = false; g.add(RM);
    const P = [], K = [], I = []; ['#ff6b6b', '#ff9f43', '#ffe14a', '#6cd45a', '#4db8f0', '#7d7bf0', '#b57bf0'].forEach((h, k) => { c.set(h); const r1 = 7.6 - k * .36, r0 = r1 - .37, n = 26, b = P.length / 3; for (let i = 0; i <= n; i++) { const a = i * PI / n; P.push(cos(a) * r1, sin(a) * r1 * .86, 0, cos(a) * r0, sin(a) * r0 * .86, 0); K.push(c.r, c.g, c.b, c.r, c.g, c.b); if (i) I.push(b + i * 2 - 2, b + i * 2 - 1, b + i * 2, b + i * 2, b + i * 2 - 1, b + i * 2 + 1); } }); const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); bg.setAttribute('color', new T.Float32BufferAttribute(K, 3)); bg.setIndex(I); BOW = new T.Mesh(bg, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })); BOW.position.set(1.2, .6, -5.9); BOW.visible = false; g.add(BOW);
    const many = (n, draw) => { const k = new C.Paint(); draw(k); const w = new T.InstancedMesh(k.mesh().children[0].geometry, C.mat(), n); w.frustumCulled = false; g.add(w); return w; };
    FALL = many(9, k => k.raw(new T.PlaneGeometry(.13, .75), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 })); for (let i = 0; i < 9; i++) FALL.setColorAt(i, c.set(i % 2 ? '#ffffff' : '#c8f0ff')); PUFF = many(4, k => ball(k, 0, 0, 0, .34, FOAM, { seg: 6 })); FLOW = many(4, k => flat(k, 0, 0, .36, .05, '#dff6ff', 0, 5));
    const Q = [], J = []; [[-7.5, 1.6], [-.5, 2], [6.5, 1.5]].forEach(([x, w], i) => { const b = i * 4; Q.push(x + 2, 9, -8.4, x + 2 + w * .7, 9, -8.4, x - 1.6 + w * 1.5, 1, -7.2, x - 1.6, 1, -7.2); J.push(b, b + 2, b + 1, b, b + 3, b + 2); }); const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(Q, 3)); sg.setIndex(J); g.add(new T.Mesh(sg, new T.MeshBasicMaterial({ color: '#fff6cf', transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide })));
  }

  // ---------- việc chung của các trò
  const P = () => C.player, wait = (m, ms) => m.tween(ms, () => { });       // đợi theo đồng hồ của phố
  const X = () => C.in.x, Z = () => C.in.z, hold = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };
  const mood = (m, v) => { for (const h of [C.hero, C.pal]) h.a.setMood(v); if (!m._mood) { m._mood = 1; m.clean(() => { for (const h of [C.hero, C.pal]) h.a.setMood('happy'); }); } };
  const stand = async (m, x, z, yaw) => { await m.walk(X() + x, Z() + z); const p = P(), x0 = p.x, z0 = p.z; await m.tween(220, u => { p.x = x0 + (X() + x - x0) * u; p.z = z0 + (Z() + z - z0) * u; }); p.yaw = yaw; };
  const palAt = (m, x, z, yaw = 0) => { C.pal.spot = { x: X() + x, z: Z() + z }; m._py = yaw; if (!m._pt) { m._pt = 1; const k = () => { if (C.pal.v < .4) C.pal.yaw += (m._py - C.pal.yaw) * .2; }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); P().anim = 'idle'; C.pal.anim = null; }); } }, at = (x, z, o) => ({ x: X() + x, z: Z() + z, yaw: .025, ...o });
  const free = (m, list) => m.clean(() => list.forEach(b => { b.goal = null; b.open = 1; b.next = 0; b.sit = 1; }));
  const spark = (m, x, y, z, n = 6, c = '#ffd23f') => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, h = m.prop(p => ball(p, 0, 0, 0, .1, c, { seg: 5 }), X() + x, y, Z() + z, { shadow: false }); h.move(X() + x + cos(a) * .9, y + sin(a) * .9, Z() + z + .3, 600).then(() => h.remove(), () => { }); } };
  const musicNote = c => p => { ball(p, 0, 0, 0, .17, c, { seg: 7, sy: .78, rz: .35 }); p.box(.14, .04, 0, .05, .6, .05, c); p.box(.24, .5, 0, .22, .13, .05, c, { rz: -.5 }); };

  // ================= 1. sâu thành bướm
  const V1 = ['Sâu ơi, ăn lá cho mau lớn nhé!', 'Sâu hoá nhộng rồi, cánh đang mọc bên trong đó.', 'Bướm mới nở phải phơi cánh cho khô đã.'], E1 = ['Eat, little caterpillar!', 'It is changing inside!', 'Hello, new butterfly!'];
  function worm(col) {                                                    // sâu bảy đốt, đầu bên trái phía bé
    return p => { for (let i = 0; i < 7; i++) p.part(-.72 + i * .23, .17, 0, q => { const c = i === 0 ? '#5b4a7a' : i % 2 ? '#8fd64f' : col; ball(q, 0, 0, 0, i ? .18 : .2, c, { seg: 8 }); if (i) for (const s of [-1, 1]) ball(q, 0, -.15, s * .09, .05, '#5b4a7a', { seg: 4 }); else { for (const s of [-1, 1]) { ball(q, -.08, .06, .1 * s + .06, .055, '#ffffff', { seg: 5 }); ball(q, -.11, .06, .1 * s + .09, .032, INK, { seg: 4 }); q.cyl(-.04, .15, s * .08, .015, .2, '#5b4a7a', { seg: 3, rz: .4 }); } } }, (g, t) => { g.position.y = .17 + Math.max(0, sin(t * 6 + i * .9)) * .07; }); };
  }
  async function morph(m) {
    const L = i => both(V1[i], E1[i]), col = pick(BUG.slice(0, 6)), slot = NB + S.born % 6, b = B[slot], hangI = S.born % 3, hx = 10.2 + hangI * .42, hy = 3.05, hz = -2.1; S.hideShell = hangI; m.clean(() => { S.hideShell = -1; });
    m.freeze(true); m.shot(at(9.35, -1.4, { y: 1.95, dist: 7, pitch: .15 })); palAt(m, 7.05, -.75, .9); await stand(m, 8.55, -.75, .75);
    const w = m.prop(worm(col), X() + 10.9, 1.16, Z() - 1.62, { s: .62, shadow: false }), feed = async () => {
      for (let i = 0; i < 2; i++) {
        const lf = m.prop(p => { for (let k = 0; k < 4; k++) p.part(0, 0, 0, q => { ball(q, .14 + k * .2, .04, 0, [.16, .22, .2, .12][k], LEAF[(i + 1) % 5], { seg: 6, sy: .16 }); q.box(.14 + k * .2, .06, 0, .22, .02, .03, '#d8f5b0'); }); }, P().x + .35, 1.35, P().z + .1, { shadow: false }), bits = lf.g.children; P().anim = 'wave'; G.sfx('pop'); const mx = 10.9 - .95 * w.g.scale.x;
        await lf.move(X() + mx - .72, 1.28, Z() - 1.55, 520, .6); P().anim = 'idle';
        for (let k = 3; k >= 0; k--) { await m.tween(170, u => { w.g.position.x = X() + 10.9 - sin(u * PI) * .1; }); if (bits[k]) bits[k].visible = false; noise(.08, 2600, .16); note(300 + k * 40, .05, 'square', .04); }
        lf.remove(); const s0 = w.g.scale.x; await m.tween(260, u => { w.g.scale.setScalar(s0 + .24 * u + sin(u * PI) * .12); }); note(420 + i * 110, .16, 'sine', .16, 620 + i * 130);
      }
    };
    await Promise.all([m.say(L(0)), feed()]);
    // bò lên cành, treo mình cong như chữ J, rồi thành nhộng
    const x0 = w.g.position.x, y0 = w.g.position.y, z0 = w.g.position.z; await m.tween(1100, u => { w.g.position.set(x0 + (X() + hx - x0) * u, y0 + (hy - .62 - y0) * u, z0 + (Z() + hz + .22 - z0) * u); w.g.rotation.z = PI / 2 * u; }); 
    await m.tween(700, u => { w.g.children.forEach((c, i) => { c.position.x = (-.72 + i * .23) * (1 - .1 * u); c.position.z = i < 3 ? (3 - i) * .11 * u : 0; }); });
    const pupa = m.prop(p => { ball(p, 0, -.36, 0, .2, '#8fd16a', { seg: 9, sy: 1.85, top: '#c3ec8e' }); for (let i = 0; i < 5; i++) ball(p, (i - 2) * .07, -.2, .185 - Math.abs(i - 2) * .025, .026, '#ffb800', { seg: 4 }); p.box(0, -.04, 0, .04, .1, .04, '#fffaf0'); }, X() + hx, hy, Z() + hz, { shadow: false }); pupa.g.scale.setScalar(.01); G.sfx('star');
    await m.tween(700, u => { pupa.g.scale.setScalar(.01 + 1.24 * u); w.g.scale.setScalar(.01 + 1.05 * (1 - u)); w.g.position.y = hy + .14 - .8 * (1 - u); }); w.remove();
    // mặt trời, mặt trăng thay nhau đi qua: nhiều ngày trôi
    const sky = async () => { for (let i = 0; i < 3; i++) { const o = m.prop(p => (i % 2 ? (ball(p, 0, 0, 0, .36, '#fff3c4', { seg: 9, sz: .4 }), ball(p, .15, .1, .12, .28, '#7f9fd8', { seg: 9, sz: .3 })) : (ball(p, 0, 0, 0, .34, '#ffd23f', { seg: 9, sz: .5 }), Array.from({ length: 8 }, (_, k) => p.cone(cos(k * PI / 4) * .42, sin(k * PI / 4) * .42, 0, .09, .2, '#ff9f43', { seg: 4, rz: k * PI / 4 - PI / 2 })))), X() + 7.4, 2, Z() - 3.4, { shadow: false }); note(i % 2 ? 392 : 523, .3, 'sine', .12); await m.tween(700, u => { o.g.position.set(X() + 7.6 + u * 5, 2.6 + sin(u * PI) * 1.4, Z() - 3.4); }); o.remove(); } };
    const wob = hold(m, t => { pupa.g.rotation.z = sin(t * 9) * .1; }); await Promise.all([m.say(L(1)), sky()]);
    // vỏ nứt, bướm chui ra, cánh còn nhăn, treo mình phơi cánh
    if (b.on) spark(m, b.x, b.y, b.z, 4, '#ffffff'); b.on = true; b.col = col; paintBug(slot); b.open = .1; b.s = 1.05; b.x = hx; b.y = hy - .42; b.z = hz + .22; b.yaw = PI; b.pitch = -1.5; b.flap = 0; b.goal = { x: hx, y: hy - .45, z: hz + .3, yaw: PI, pitch: -1.45 }; free(m, [b]);
    wob(); G.sfx('star'); spark(m, hx, hy - .4, hz + .3, 8, '#fff3b0'); pupa.remove(); S.born++; S.hideShell = -1; S.shells = Math.min(3, Math.max(S.shells, hangI + 1)); mood(m, 'wow');
    await Promise.all([m.say(L(2)), m.tween(2500, u => { b.open = .1 + .9 * u; b.goal.y = hy - .45 - u * .12; })]);
    // bay một vòng quanh hai bé rồi đậu lên đầu bé
    b.s = .9; mood(m, 'cheer'); const px = 8.55, pz = -.75, c = C.now, tick = hold(m, t => { const a = (t - c) * 2.6; b.goal.x = px + 1.3 + cos(a) * 1.7; b.goal.z = pz + .2 + sin(a) * 1; b.goal.y = 2.5 + sin(a * 1.4) * .4; b.goal.pitch = -.3; }); [659, 784, 988, 1175].forEach((f, i) => setTimeout(() => note(f, .25, 'sine', .16), i * 150)); await m.play('cheer', 900); await wait(m, 1100); tick();
    Object.assign(b.goal, { x: px, y: C.hero.a.height + .24, z: pz + .05, yaw: .4, pitch: -.5, k: .8 }); await wait(m, 1300); note(1318, .3, 'sine', .14); await wait(m, 700);
  }

  // ================= 2. đứng yên như bông hoa
  const V2 = ['Con đứng yên như bông hoa nhé!', 'Bướm nếm mật bằng chân đó con!', 'Suỵt, bướm đậu trên đầu con rồi!'], E2 = ['Stand still like a flower!', 'Butterflies taste with their feet!', 'Look! It is on my head!'];
  async function flower(m) {
    const L = i => both(V2[i], E2[i]); m.freeze(true); m.shot(at(0, 1.1, { y: 1.75, dist: 7.6, pitch: .14 })); palAt(m, 1.15, 1.35); await stand(m, -1.05, 1.35, 0); C.pal.x = X() + 1.15; C.pal.z = Z() + 1.35;
    const cols = shuffle(FCOL.slice(0, 6)), who = [C.hero, C.pal], crown = who.map((h, k) => m.prop(p => { for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9; ball(p, cos(a) * .5, 0, sin(a) * .5, .13, LEAF[i % 5], { seg: 5 }); if (i % 2 === 0 || i === 1) { ball(p, cos(a) * .56, .07, sin(a) * .56, .16, cols[(i + k) % 6], { seg: 6, sy: .7 }); ball(p, cos(a) * .64, .11, sin(a) * .64, .07, '#fff3b0', { seg: 4 }); } } }, X() + (k ? 1.15 : -1.05), 5, Z() + 1.35, { shadow: false }));
    let drop = 0; const sway = { v: 0 }; const tick = hold(m, t => who.forEach((h, k) => { const r = h.a.root, g = h.a.rig, H = h.a.height; if (sway.v) { g.armL.rotation.z = g.armR.rotation.z = 0; g.armL.rotation.x = g.armR.rotation.x = 0; g.armL.rotation.z = sway.v * (1.75 + sin(t * 1.5 + k) * .06); g.armR.rotation.z = -g.armL.rotation.z; g.root.rotation.z = sin(t * 1.2 + k) * .04 * sway.v; } crown[k].g.position.set(r.position.x, r.position.y + H - .3 + (1 - drop) * 2.6 + g.root.position.y, r.position.z); crown[k].g.rotation.y = (1 - drop) * 5; }));
    m.clean(() => who.forEach(h => { h.a.rig.root.rotation.z = 0; }));
    await m.tween(1000, u => { drop = u; }); G.sfx('star'); await Promise.all([m.say(L(0)), m.tween(700, u => { sway.v = u; })]);
    // từng con bay tới: tay, đầu của hai bé, thứ tự đổi mỗi lần
    const Hh = C.hero.a.height, Ph = C.pal.a.height, sh = a => (a > 2.1 ? 1.12 : .98), spots = [[-1.05 + .82, sh(Hh) + .12, 1.5, .5], [-1.05 - .82, sh(Hh) + .12, 1.5, -.5], [1.15 + .8, sh(Ph) + .12, 1.5, .5], [1.15 - .8, sh(Ph) + .12, 1.5, -.5]], order = shuffle(spots), top = [[-1.05, Hh + .32, 1.42, 0], [1.15, Ph + .32, 1.42, .2]];
    const list = shuffle(B.filter(b => b.on)).slice(0, 8); free(m, list); const land = (b, a) => { b.goal = { x: a[0], y: a[1], z: a[2], yaw: a[3], pitch: -.6, k: .8 }; b.goal.k /= b.s / .7; }; mood(m, 'wow');
    const come = async (i, a, f) => { land(list[i], a); await wait(m, 1050); note(f, .22, 'sine', .14); };
    await Promise.all([m.say(L(1)), (async () => { for (let i = 0; i < 4; i++) await come(i, order[i], 660 + i * 90); })()]);
    await Promise.all([come(4, top[0], 1100), come(5, top[1], 1200)]); await wait(m, 500); m.shot(at(-.1, 1.2, { y: 1.85, dist: 5.6, pitch: .1 })); mood(m, 'cheer'); await m.say(L(2)); await wait(m, 700);
    // cả đàn bay vòng lên như xoáy hoa
    const c = C.now; const swirl = hold(m, t => list.forEach((b, i) => { if (!b.goal) b.goal = { x: b.x, y: 2, z: b.z, yaw: 0, pitch: -.3 }; if (t - c < .5) { b.goal.y = 3.6; return; } const a = (t - c) * 2.4 + i * .8; b.goal.x = cos(a) * 2.5; b.goal.z = 1 + sin(a) * 1.4; b.goal.y = 2.7 + (t - c) * .8 + (i % 3) * .3; })); m.shot(at(0, 1, { y: 2.2, dist: 9, pitch: .16 })); G.sfx('win'); sway.v = 0; C.pal.anim = 'cheer'; await m.play('cheer', 1500); await wait(m, 800); C.pal.anim = null; swirl(); await m.tween(500, u => { crown.forEach(k => k.g.scale.setScalar(1.001 - u)); }); tick();
  }

  // ================= 3. vẹt nhại
  const V3 = ['Vẹt ơi, hát theo mình nào!', 'Vẹt sống theo đàn, thích bắt chước nhau lắm!', 'Hay quá, cả nhà cùng nhảy nào!'], E3 = ['Sing with me, parrot!', 'The parrot copies me!', 'Everybody dance!'];
  const TONE = [[523, '#ff5d5d'], [587, '#ff9f43'], [659, '#ffd23f'], [784, '#5cc54a'], [880, '#4db8f0'], [1047, '#b07bf5']];
  async function sing(m) {
    const L = i => both(V3[i], E3[i]); m.clean(() => { S.sing[0] = S.sing[1] = 0; S.dance = 0; }); m.freeze(true); m.shot(at(5.45, -5.4, { y: 2.2, dist: 8.2, pitch: .13 })); palAt(m, 2.6, -4.9, 1); await stand(m, 5.45, -5, 0); await m.say(L(0));
    const float = (c, x, y, z, i) => { const n = m.prop(musicNote(c), X() + x, y, Z() + z, { shadow: false }); n.g.scale.setScalar(.2); m.tween(1700, u => { n.g.position.set(X() + x + (i - 1.5) * .34 * u, y + u * (1.1 + (i % 2) * .25), Z() + z + .3); n.g.scale.setScalar(u < .25 ? .2 + u * 3.6 : u > .85 ? Math.max(.01, 1.1 * (1 - u) / .15) : 1.1); n.g.rotation.z = sin(u * 9) * .2; }).then(() => n.remove(), () => { }); };
    const tune = async (seq, who) => { for (let i = 0; i < seq.length; i++) { const [f, c] = TONE[seq[i]]; if (who < 0) { P().anim = 'wave'; note(f, .38, 'triangle', .26); float(c, 5.45, C.hero.a.height + .1, -4.9, i); await m.tween(400, u => { C.hero.a.root.position.y = .14 + sin(u * PI) * .2; }); } else { for (const k of who === 2 ? [0, 1] : [who]) { note(f * (k ? .75 : 1), .3, 'sawtooth', .07, f * (k ? .77 : 1.03)); float(c, k ? 6.9 : 4, 3.4, -6.2, i); } await m.tween(420, u => { const v = sin(u * PI); if (who !== 1) S.sing[0] = v; if (who) S.sing[1] = v; }); } } P().anim = 'idle'; };
    const seq = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6)); mood(m, 'wow'); P().yaw = -.55; await tune(seq, -1); mood(m, 'happy'); await wait(m, 250); await tune(seq, 0); spark(m, 4, 3.3, -6, 6, '#ff7a5c');
    const s2 = seq.slice(0, 2).concat(Math.floor(Math.random() * 6), 5); await m.say(L(1)); P().yaw = .55; await tune(s2, -1); await tune(s2, 2);
    G.sfx('win'); mood(m, 'cheer'); C.pal.anim = 'cheer'; m.shot(at(6, -5.2, { y: 2.6, dist: 10.5, pitch: .15 })); m.tween(500, u => { S.dance = u; }).catch(() => { }); P().yaw = 0; P().anim = 'cheer'; const beat = async () => { for (let i = 0; i < 7; i++) { const f = TONE[s2[i % 4]]; note(f[0], .2, 'triangle', .16); note(i % 2 ? 196 : 131, .16, 'sine', .22); float(f[1], rnd(3, 8), 2.6, -5.8, i % 4); await wait(m, 330); } }; await Promise.all([m.say(L(2)), beat()]); C.pal.anim = null; P().anim = 'idle'; await m.tween(400, u => { S.dance = 1 - u; });
  }

  // ================= 4. kéo dây mưa rừng
  const V4 = ['Mình kéo dây cho mưa rừng rơi nào!', 'Rễ uống nước, thế là hoa nở to!', 'Có nắng có mưa mới thấy cầu vồng!'], E4 = ['Pull! Here comes the rain!', 'The flowers are growing big!', 'Look! A rainbow!'];
  async function rain(m) {
    const L = i => both(V4[i], E4[i]), wave = S.waves % 3, again = S.waves >= 3; m.clean(() => { S.pull = S.rain = S.bow = 0; for (let i = 0; i < 3; i++) S.bloom[i] = i < S.waves ? 1 : .34; });
    m.freeze(true); m.shot(at(.6, -4.8, { y: 1.95, dist: 7.6, pitch: .17 })); palAt(m, 2.1, -4.9, -.5); await stand(m, -.2, -5.3, 0); await wait(m, 200);
    let grip = 1; const p = P(), hand = hold(m, () => { if (!grip) return; const g = C.hero.a.rig; g.armL.rotation.x = 0; g.armL.rotation.z = 2.35 - S.pull * .95; g.root.position.y = -S.pull * .1; g.root.rotation.z = -.05 - S.pull * .1; }); m.clean(() => { C.hero.a.rig.root.rotation.z = 0; }); await m.tween(500, u => { S.pull = u * .5; }); note(700, .1, 'sine', .2, 1200); await m.tween(350, u => { S.pull = .5 - u * .5; }); S.rain = .05; mood(m, 'wow'); await Promise.all([m.say(L(0)), m.tween(700, u => { S.rain = .05 + u * .05; })]);
    await m.tween(650, u => { S.pull = u; }); noise(1.2, 900, .2); G.sfx('pop'); await m.tween(300, u => { S.pull = 1 - u; }); grip = 0; hand(); C.hero.a.rig.root.rotation.z = 0;
    // lá chuối làm ô cho hai bé
    const um = [C.hero, C.pal].map((h, k) => m.prop(q => { for (let i = 0; i < 5; i++) leaf(q, 0, .2, 0, .3 + i * 1.257, 1.25, .62, .05, LEAF[(k * 2 + i % 2 + 1) % 5], { drop: .32, n: 4 }); ball(q, 0, .22, 0, .12, '#c3ec8e', { seg: 5 }); q.cyl(.5, -1.1, .3, .04, 1.25, '#9ab85a', { seg: 4, open: 1, rz: .38 }); }, X(), 3, Z(), { shadow: false })), follow = hold(m, () => um.forEach((q, k) => { const h = k ? C.pal : C.hero, r = h.a.root.position; q.g.position.set(r.x, r.y + h.a.height - .02 + h.a.rig.root.position.y, r.z); })); C.pal.anim = 'hold'; p.anim = 'hold';
    m.shot(wave === 1 ? at(0, -.4, { y: 1.8, dist: 22, pitch: .46 }) : at(.6, -3.6, { y: 3.3, dist: 14.5, pitch: .24 })); let on = true; m.clean(() => { on = false; }); const patter = hold(m, t => { if (on && t > (m._r || 0)) { m._r = t + .42; noise(.6, 1500 + sin(t * 3) * 300, .09 * S.rain); if (Math.random() < .5) note(rnd(900, 1700), .07, 'sine', .05); } });
    await m.tween(900, u => { S.rain = .1 + .9 * u; });
    const grow = async () => { if (again) { await m.tween(900, u => { S.bloom[wave] = 1 - .55 * u; }); await m.tween(2200, u => { S.bloom[wave] = .45 + .55 * u + sin(u * PI) * .25; }); } else await m.tween(3000, u => { S.bloom[wave] = .34 + .66 * u + sin(u * PI) * .3; }); [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => note(f, .3, 'sine', .15), i * 140)); };
    await Promise.all([m.say(L(1)), grow()]); S.waves++; if (S.waves > 5) S.waves -= 3;
    G.sfx('win'); on = false; mood(m, 'cheer'); p.anim = 'idle'; C.pal.anim = null; m.tween(700, u => { um.forEach(q => q.g.scale.setScalar(1.001 - u)); }).catch(() => { }); await m.tween(1600, u => { S.rain = 1 - u * .93; S.bow = u; }); patter(); C.pal.anim = 'cheer'; p.anim = 'cheer'; await Promise.all([m.say(L(2)), wait(m, 2600)]); p.anim = 'idle'; C.pal.anim = null; follow(); await m.tween(1100, u => { S.bow = 1 - u; S.rain = .07 * (1 - u); });
  }

  // ================= 5. ống mật cho chim ruồi
  const V5 = ['Con rót nước đường cho chim ruồi nhé!', 'Cánh vỗ nhanh quá, nhìn không kịp luôn!', 'Chim ruồi bay lùi được luôn đó con!'], E5 = ['Here is sweet water for you!', 'Its wings are so fast!', 'Wow! It can fly backward!'];
  async function nectar(m) {
    const L = i => both(V5[i], E5[i]); m.clean(() => { S.back = 0; S.feed = S.fed ? 1 : 0; S.hum = S.fed ? 3 : 0; }); m.freeze(true); m.shot(at(-9.2, 1.6, { y: 2.05, dist: 6.6, pitch: .1 })); palAt(m, -6.6, 1.7, -.7); const f0 = S.feed; await Promise.all([stand(m, -8.05, 1.9, -.8), m.tween(800, u => { S.feed = f0 * (1 - u); S.hum = 0; })]);
    // bình mật từ tay bé bay lên, nghiêng rót
    const jug = m.prop(p => { p.cyl(0, -.3, 0, .27, .55, '#fff3df', { seg: 9, r2: .2 }); p.cyl(0, .2, 0, .19, .06, '#ff5d8f', { seg: 9 }); p.cyl(-.16, .06, 0, .07, .26, '#fff3df', { seg: 5, rz: .7, open: 1 }); p.ring(.3, -.05, 0, .16, .04, '#ff9f43', { seg: 8 }); heart(p, 0, 0, .25, .13, '#ff5d8f'); }, P().x - .3, 1.3, P().z + .35, { shadow: false }); G.sfx('pop'); P().anim = 'hold';
    await Promise.all([m.say(L(0)), jug.move(X() - 9.72, 3.72, Z() + 1.55, 1100, .3)]); await m.tween(350, u => { jug.g.rotation.z = u * .95; }); const j = m.prop(p => p.cyl(0, -.5, 0, .05, .5, '#ff7aa8', { seg: 5 }), X() - 10.12, 3.86, Z() + 1.55, { shadow: false });
    await m.tween(1500, u => { S.feed = u; if (u - (m._g || 0) > .16) { m._g = u; note(320 + u * 520, .12, 'sine', .16, 420 + u * 560); } }); S.fed = true; j.remove(); await m.tween(300, u => { jug.g.rotation.z = .95 * (1 - u); }); await jug.move(P().x + .5, .32, P().z + .2, 600, .2); P().anim = 'idle';
    const buzz = hold(m, t => { if (S.hum && t > (m._b || 0)) { m._b = t + .3; note(92 + S.hum * 9, .34, 'sawtooth', .025 + S.hum * .008); } }); mood(m, 'wow');
    await Promise.all([m.say(L(1)), (async () => { for (let i = 1; i <= 3; i++) { S.hum = i; note(1500 + i * 220, .08, 'sine', .12, 2300); await wait(m, 750); } })()]); m.shot(at(-9.3, 1.5, { y: 2.3, dist: 5.7, pitch: .06 })); await wait(m, 300);
    const back = async () => { for (let i = 0; i < 2; i++) { note(900, .3, 'sine', .1, 500); await m.tween(900, u => { S.back = u; }); await wait(m, 250); note(500, .3, 'sine', .1, 900); await m.tween(700, u => { S.back = 1 - u; }); } }; await Promise.all([m.say(L(2)), back()]); buzz(); m.shot(at(-9.7, 1.6, { y: 2.05, dist: 7, pitch: .1 })); mood(m, 'cheer'); G.sfx('star'); for (let i = 0; i < 3; i++) { const h = m.prop(p => heart(p, 0, 0, 0, .24, '#ff5d8f'), X() - 10.3 + (i - 1) * .4, 2.8, Z() + 1.9, { shadow: false }); h.move(X() - 10.3 + (i - 1) * .8, 4.3, Z() + 1.9, 1200).then(() => h.remove(), () => { }); } await m.play('cheer', 1200); await wait(m, 300);
  }

  // ================= 6. giúp chim xây tổ
  const V6 = ['Con mang que cho chim đan tổ nhé!', 'Chim đan tổ bằng mỏ, khéo chưa kìa!', 'Tổ to thêm rồi, lần sau mình làm tiếp!', 'Tổ xong rồi, chim nằm êm quá!'], E6 = ['Let us build a nest!', 'It works with its beak!', 'The nest is bigger now!', 'The bird is so cozy!'];
  const LOAD = [p => { for (let i = 0; i < 4; i++) twig(p, 0, i * .08, (i % 2) * .12, .95, .075, i % 2 ? DARK : '#c79a5a', i * .35 - .5, .08); }, p => { for (let i = 0; i < 5; i++) twig(p, 0, i * .05, (i % 2) * .1, .85, .05, i % 2 ? '#e0c080' : '#8fbf5a', i * .4 - .7, .1); }, p => { ball(p, 0, .15, 0, .34, '#ffffff', { seg: 7, sy: .22, sz: .55 }); ball(p, .1, .24, 0, .26, '#ffd6e6', { seg: 7, sy: .22, sz: .55, ry: .6 }); p.cyl(-.55, .14, 0, .02, 1, '#e9e2d4', { seg: 3, rz: -PI / 2 }); }, p => { ball(p, 0, .12, 0, .16, '#ff7aa2', { seg: 6, sy: .7 }); ball(p, .3, .12, .05, .14, '#ffd23f', { seg: 6, sy: .7 }); for (const s of [-1, 1]) leaf(p, 0, .1, 0, s * 1.4, .55, .16, .2, LEAF[1], { n: 2 }); }];
  async function nest(m) {
    const L = i => both(V6[i], E6[i]), b = S.bird, NX = -9.55, NY = 2.62, NZ = -6.85; m.clean(() => { Object.assign(S.bird, S.nest >= 6 ? { x: NX, y: NY + .24, z: NZ, yaw: .1, fly: 0, peck: 0 } : BIRD0); }); if (S.nest >= 6) S.nest = 4;
    const fly = async (x, y, z, ms, arc = .5, yaw = .2) => { const x0 = b.x, y0 = b.y, z0 = b.z; b.fly = 1; b.yaw = Math.atan2(x - x0, z - z0); note(1800, .09, 'sine', .1, 2400); await m.tween(ms, u => { b.x = x0 + (x - x0) * u; b.y = y0 + (y - y0) * u + sin(u * PI) * arc; b.z = z0 + (z - z0) * u; }); b.fly = 0; b.yaw = yaw; };
    m.freeze(true); m.shot(at(-9.5, -5.9, { y: 2.1, dist: 7.6, pitch: .3 })); palAt(m, -11.35, -6.05, .7); if (b.x !== BIRD0.x) fly(BIRD0.x, BIRD0.y, BIRD0.z, 700).catch(() => { });
    for (let k = 0; k < 2; k++) {
      const type = S.nest < 2 ? k : S.nest < 4 ? 1 - k : 2 + k; await Promise.all([k ? wait(m, 10) : m.say(L(0)), stand(m, -9.75, -4.95, -PI / 2 + .5)]); G.sfx('pop'); note(500, .1, 'triangle', .16, 700); const up = m.prop(LOAD[type], X() - 11.6, .7, Z() - 4.7, { s: .8, shadow: false }); P().anim = 'hold'; await up.move(P().x, C.hero.a.height + .1, P().z, 480, .5); up.remove(); m.carry({ build: LOAD[type] });
      await stand(m, -8.2, -5.45, -.4); await fly(P().x - X(), C.hero.a.height + .75, P().z - Z(), 650, .4); m.carry(null); const it = m.prop(LOAD[type], P().x, 2.6, P().z, { s: .7, shadow: false }), un = hold(m, () => { it.g.position.set(X() + b.x, b.y + .1, Z() + b.z + .1); });
      const by = NY - .1 + S.nest * .07; await fly(NX + .1, by, NZ + .1, 800, .7, .3); b.peck = 1; const weave = async () => { for (let i = 0; i < 5; i++) { note(1200 + (i % 2) * 260, .05, 'square', .04); noise(.06, 3200, .08); await m.tween(230, u => { b.x = NX + cos(i * 1.6 + u) * .3; b.z = NZ + .1 + sin(i * 1.6 + u) * .2; it.g.scale.setScalar(.7 * (1 - (i + u) / 5.05)); }); } }; await Promise.all([k ? wait(m, 10) : m.say(L(1)), weave()]);
      un(); it.remove(); b.peck = 0; S.nest = Math.min(6, S.nest + 1); G.sfx('star'); spark(m, NX, NY + .3, NZ + .4, 7, '#ffe9a8'); if (!k) await fly(BIRD0.x, BIRD0.y, BIRD0.z, 600, .3);
    }
    // chim nằm thử vào tổ, rung lông, hót
    const done = S.nest >= 6; m.shot(at(-9.2, -6, { y: 2.5, dist: 6, pitch: .2 })); mood(m, 'cheer'); await fly(NX, NY - .12 + S.nest * .06, NZ, 600, .5, .1); await wait(m, 300);
    const chirp = async () => { for (let i = 0; i < 5; i++) { const f = 1500 + (i * 337) % 700; note(f, .11, 'sine', .12, f * 1.3); const n = m.prop(musicNote(pick(BUG)), X() + NX + .3, NY + .9, Z() + NZ + .5, { s: .7, shadow: false }); n.move(X() + NX + rnd(-.9, 1.2), NY + 2, Z() + NZ + .6, 1100).then(() => n.remove(), () => { }); await wait(m, 330); } }; C.pal.anim = 'cheer'; P().yaw = 0; await Promise.all([m.say(L(done ? 3 : 2)), chirp(), m.play('cheer', 1600)]); C.pal.anim = null; await wait(m, 500);
  }

  // bé thoát giữa chừng: m.tween của khung còn gọi hàm thêm một nhịp sau khi đã dọn, nên phải chặn để trạng thái phòng không kẹt
  const play = f => (m, y) => { let off = false; const t = m.tween; m.tween = (ms, g) => t(ms, u => { if (!off) g(u); }); m.clean(() => { off = true; }); return f(m, y); };
  // cổng nhà kính nhỏ ngoài phố, để bé thấy cửa thật ngay chỗ có nút vào
  const GATE = [5.1, -3.75]; let gate = null;
  C.sys({ id: 'cua_zoo', init() {
    const b = C.blocks.zoo; if (!b) return; const p = new C.Paint(), hoop = (z, r, k, c) => tube(p, Array.from({ length: 7 }, (_, i) => { const a = PI - i * PI / 6; return [cos(a) * r, 2.05 + sin(a) * r * .8, z]; }), k, c, 10, 4);
    p.box(0, 0, 0, 2.1, .4, .9, '#d98a63'); p.box(0, .4, 0, 1.9, 1.65, .8, '#bfeaff', { top: '#8ed4fb' }); p.raw(new p.T.CylinderGeometry(.95, .95, .8, 12, 1, false, -PI / 2, PI).rotateX(-PI / 2), 0, 2.05, 0, 1, .8, 1, '#8ed4fb', { flat: 1 });
    p.box(0, 0, .42, 1.15, 1.95, .1, '#2fa894'); for (const s of [-1, 1]) { p.box(s * .27, .75, .48, .42, 1, .03, '#d9f5ff', { flat: 1 }); p.box(s * .27, .12, .48, .42, .5, .03, '#38c9a4', { flat: 1 }); ball(p, s * .08, .68, .54, .06, '#ffd23f', { seg: 5 }); p.box(s * .98, 0, .42, .14, 2.05, .14, FRAME); } p.box(0, 1.97, .42, 2.1, .14, .16, FRAME); hoop(.42, .98, .08, FRAME); hoop(-.42, .98, .06, FRAME);
    p.sign(0, 2.12, .5, '🦋', { w: .8, h: .6, bg: '#fff3d6', board: false }); for (let i = 0; i < 7; i++) { const a = PI - i * PI / 6; ball(p, cos(a) * 1.02, 2.05 + sin(a) * .84, .5, .15, i % 2 ? ['#ff7aa2', '#ffd23f', '#b48cff'][i >> 1] : LEAF[i % 5], { seg: 5, sz: .7 }); } p.box(0, .01, .85, 1.3, .06, .7, '#ff9f80');
    gate = p.mesh(); gate.position.set(b.x + GATE[0], .13, b.z + GATE[1]); C.scene.add(gate); const x = b.x + GATE[0], z = b.z + GATE[1]; C.addSolid({ x0: x - 1.05, x1: x + 1.05, z0: z - .45, z1: z + .45, h: 3 }); C.unbake();
  }, tick() { if (gate) gate.visible = !C.in; } });
  const say = (V, E) => () => [...V, ...E.map(EN)];
  C.room({
    id: 'r_zoo', block: 'zoo', door: [4.9, -2], icon: '🦋', name: 'Nhà Bướm và Chim', size: [26, 18], wall: '#d6f3fc', floor: '#a5d98a', plank: '#a5d98a', bg: '#bfeaff', high: 7, build, enter,
    people: [
      { look: { kind: 'frog', top: '#ffb02e', bottom: '#4b8f5c', hat: 'straw', hatColor: '#ff7aa2', apron: '#38a88f', shoes: '#ff9f43', s: 1.02, extraBody(p) { p.box(.18, .82, .5, .06, .34, .05, '#cfd8e6', { rz: .2 }); p.box(.18, .66, .5, .09, .2, .07, '#c9603f', { rz: .2 }); } }, at: [7.3, 5.3], face: -.6 },
      { look: { kind: 'mouse', top: '#8f7bf0', bottom: '#5b4a8a', glasses: true, s: .92, extraBody(p) { p.box(0, .95, .46, .4, .26, .2, '#3d3a52'); for (const s of [-1, 1]) p.cyl(s * .1, 1, .6, .09, .14, '#4db8f0', { rx: PI / 2, seg: 8 }); } }, at: [8.9, -5.6], face: -.3 },
    ],
    spots: [
      { id: 'hoa', at: [0, 1.3], icon: '🌸', name: 'Làm bông hoa', h: 2.6, run: play(flower), lines: say(V2, E2) },
      { id: 'buom', at: [8.6, -.6], icon: '🐛', name: 'Sâu hoá bướm', h: 3, r: 2.9, run: play(morph), lines: say(V1, E1) },
      { id: 'vet', at: [5.45, -4.6], icon: '🦜', name: 'Hát cùng vẹt', h: 3.3, r: 2.6, run: play(sing), lines: say(V3, E3) },
      { id: 'mua', at: [.5, -4.3], icon: '🌧️', name: 'Kéo mưa rừng', h: 3.4, r: 2.6, run: play(rain), lines: say(V4, E4) },
      { id: 'ruoi', at: [-8.8, 2.1], icon: '🐦', name: 'Mời chim ruồi', h: 3.1, r: 2.6, run: play(nectar), lines: say(V5, E5) },
      { id: 'to', at: [-8.5, -5.4], icon: '🪺', name: 'Xây tổ chim', h: 3.6, r: 2.4, run: play(nest), lines: say(V6, E6) },
    ],
  });
})();


// ===== Hệ thống: âm thanh từng khu của thành phố. Mọi tiếng tự tổng hợp thành mẫu ngắn một lần lúc màn chờ, khi chơi chỉ phát lại =====
// Không vẽ gì, không lời đọc, không lưu gì. Rất nhỏ, nhỏ thêm khi bé làm việc, gần như im khi đang đọc lời, tắt hẳn khi G.MUTE hoặc rời phố.
// Cho phần khác dùng (gọi được cả khi đang tắt tiếng):
//   C.amthanh.phat('coi', x, z, to = 1)             phát một tiếng tại chỗ đó (tên tiếng: xem MAU)
//   C.amthanh.nguon('id', 'may', () => vật, { r, to }) tiếng kéo dài đi theo một vật có x, z (và v nếu là xe); vật null thì im. boNguon('id') để gỡ
//   C.toi = 0..1                                     hệ thống ngày đêm có thể tự báo trời tối (không báo thì đoán theo C.sky)
//   Xe khai `tieng: 'dap'` (xe đạp), 'tau' (tàu hoả) hoặc 'im' trong C.car; không khai thì đoán theo id, mặc định là tiếng máy
(function () {
  const G = window.G, C = G.CITY, P = C.player, W = C.W, PI = Math.PI, sin = Math.sin, exp = Math.exp, hyp = Math.hypot, kep = (v, a, b) => (v < a ? a : v > b ? b : v);

  // ---------- tổng hợp mẫu
  let SR = 22050, hat = 7; const rn = () => { hat = (hat * 16807) % 2147483647; return hat / 1073741824 - 1; };          // tiếng xì, luôn giống nhau
  const loc = (kieu, f, q = .8) => {                                                                          // bộ lọc hai cực
    const w = 2 * PI * f / SR, c = Math.cos(w), al = sin(w) / 2 / q, a0 = 1 + al, b = kieu === 'thap' ? [(1 - c) / 2, 1 - c, (1 - c) / 2] : kieu === 'cao' ? [(1 + c) / 2, -1 - c, (1 + c) / 2] : [al, 0, -al]; let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    return x => { const y = (b[0] * x + b[1] * x1 + b[2] * x2 + 2 * c * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
  };
  const mau = (giay, f) => { const n = Math.ceil(giay * SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f(i / SR, i); return a; };
  const dinh = a => { let m = 1e-6; for (const v of a) m = Math.max(m, Math.abs(v)); const n = a.length, e = Math.min(110, n >> 2); for (let i = 0; i < n; i++) a[i] *= .9 / m * Math.min(1, (n - i) / e); return a; };   // tiếng ngắn: đỉnh 0,9, đuôi tắt êm
  const vong = (giay, f) => {                                                                                 // tiếng kéo dài: nối đầu với đuôi cho liền, cân độ to đều nhau
    const x = Math.round(.25 * SR), n = Math.round(giay * SR), a = mau(giay + .25, f), o = a.slice(0, n); for (let i = 0; i < x; i++) { const u = i / x; o[i] = a[i] * Math.sqrt(u) + a[n + i] * Math.sqrt(1 - u); }
    let s = 0; for (const v of o) s += v * v; const k = .1 / Math.sqrt(s / n + 1e-12); for (let i = 0; i < n; i++) o[i] = kep(o[i] * k, -.9, .9); return o;
  };
  // rắc các tiếng nhỏ ngẫu nhiên vào một đoạn: f(t từ lúc nổ, k ngẫu nhiên 0..1)
  const rac = (giay, moiGiay, dai, f) => { const n = Math.ceil((giay + .25) * SR), a = new Float32Array(n), m = Math.round(giay * moiGiay); for (let j = 0; j < m; j++) { const i0 = Math.floor((j + .5 + rn() * .5) / m * n), k = (rn() + 1) / 2, to = .3 + .35 * (rn() + 1), L = Math.min(n - i0, Math.ceil(dai * SR)); for (let i = 0; i < L; i++) a[i0 + i] += f(i / SR, k) * to; } return a; };
  const quet = f => { let p = 0; return (t, hz) => { p += 2 * PI * (hz || f) / SR; return sin(p); }; };         // sóng có cao độ đổi liên tục
  const go = (t, f, d) => sin(2 * PI * f * t) * exp(-t / d);
  const hien = (t, a, d) => Math.min(1, t / a) * exp(-t / d);

  const buoc = (kieu, i) => {
    if (kieu === 'co') { const a = loc('bang', 3100 + i * 350, .6), b = loc('thap', 700); return dinh(mau(.17, t => { const x = rn(); return a(x) * (hien(t, .02, .028) + .7 * hien(Math.max(0, t - .055), .015, .03)) + b(x) * hien(t, .01, .03) * .5; })); }
    if (kieu === 'cat') { const a = loc('bang', 1050 + i * 120, .7), b = loc('bang', 4200, .8); return dinh(mau(.24, t => { const x = rn(); return a(x) * hien(t, .045, .055) + b(x) * hien(t, .06, .04) * .35 * (rn() > .2 ? 1 : .2); })); }
    if (kieu === 'go') return dinh(mau(.15, t => go(t, 205 + i * 14, .03) + go(t, 470 + i * 25, .018) * .5 + rn() * exp(-t / .003) * .25));
    const a = loc('bang', 1900 + i * 180, .9); return dinh(mau(.12, t => go(t, 165 + i * 12, .022) * .8 + a(rn()) * (exp(-t / .008) * 1.6 + hien(t, .02, .02) * .5)));
  };
  const chim = (doan, giay) => { const o = quet(3000), h = quet(6000); let k = 0; return dinh(mau(giay, t => { k = 0; let f = 0; for (const [t0, d, f0, f1, rung] of doan) if (t >= t0 && t < t0 + d) { const u = (t - t0) / d; k = sin(PI * u) ** 1.3; f = f0 + (f1 - f0) * u + (rung ? sin(2 * PI * rung * t) * 260 : 0); } return f ? (o(t, f) + .12 * h(t, f * 2)) * k : 0; })); };
  const chuong = (f, d, giay) => dinh(mau(giay, t => Math.min(1, t / .002) * (go(t, f, d) + .4 * go(t, f * 2.76, d * .45) + .18 * go(t, f * 5.4, d * .2))));
  const keo = (fs, giay, len, xi) => { const a = loc('bang', 2400, .7); return dinh(mau(giay, t => { const e = Math.min(1, t / len) * Math.min(1, (giay - t) / (len * 1.4)); let s = 0; for (const f of fs) { const w = 2 * PI * f * t + sin(2 * PI * 5 * t) * .25; s += sin(w) + .3 * sin(2 * w) + .12 * sin(3 * w); } return e * (s + a(rn()) * xi); })); };

  // tên: [vòng lặp?, cách làm, tần số lấy mẫu]: tiếng trầm thì lấy mẫu thưa cho nhẹ. Xếp theo thứ tự cần trước
  const MAU = {
    song: [1, () => { const a = loc('thap', 520), b = loc('bang', 2300, .5); return vong(11, t => { const w = (p, l) => { const u = ((t + l) % p) / p; return u < .38 ? (u / .38) ** 2 : ((1 - u) / .62) ** 1.6; }, e = w(5.5, 0), g = w(3.6667, 1.4), x = rn(); return a(x) * (.55 + 1.2 * e + .5 * g) + b(x) * (.05 + .55 * e * e + .2 * g * g); }); }, 11025],
    nuoc: [1, () => { const a = loc('bang', 1500, .5), r = rac(4, 30, .05, (t, k) => sin(2 * PI * (900 + k * 1500 + t * 9000) * t) * hien(t, .004, .012)); return vong(4, (t, i) => a(rn()) * (.8 + .2 * sin(2 * PI * t / 2)) + r[i] * .5); }],
    bep: [1, () => { const a = loc('cao', 3400), b = loc('bang', 6200, .8), r = rac(5, 46, .012, (t, k) => rn() * exp(-t / (.0015 + k * .002))); return vong(5, (t, i) => { const x = rn(); return (a(x) * .3 + b(x) * .5) * (.72 + .2 * sin(2 * PI * t * .4) + .08 * sin(2 * PI * t * 2.2)) + r[i] * .85; }); }],
    lua: [1, () => { const a = loc('thap', 380), r = rac(5, 9, .03, (t, k) => (rn() * .7 + sin(2 * PI * (700 + k * 900) * t)) * exp(-t / (.002 + k * .005))); return vong(5, (t, i) => a(rn()) * (1 + .3 * sin(2 * PI * t * .6)) + r[i] * .8); }],
    bong: [1, () => { const a = loc('thap', 260), r = rac(5, 6, .13, (t, k) => { const f = 330 + k * 420; return sin(2 * PI * (f * t + f * 4 * t * t)) * hien(t, .012, .03); }); return vong(5, (t, i) => a(rn()) * .35 + r[i]); }, 11025],
    de: [1, () => { const o = quet(4250), o2 = quet(4400), q = quet(3700), keu = (t, p, l, n) => { const u = (t + l) % p, i = Math.floor(u / .042), v = (u % .042) / .042; return i < n ? sin(PI * v) ** 2 : 0; }; return vong(6, t => o(t) * keu(t, .75, 0, 4) + q(t) * keu(t, 1.2, .33, 5) * .6 + o2(t) * keu(t, 2, 1.1, 7) * .25); }],
    may: [1, () => { const a = loc('thap', 900); return vong(1, t => { let s = 0; for (let k = 1; k < 9; k++) s += sin(2 * PI * 88 * k * t + k * k) / k ** .8; return s * (.55 + .45 * Math.abs(sin(PI * 11 * t))) + a(rn()) * .7; }); }, 11025],
    dap: [1, () => vong(1, t => { const u = (t * 11) % 1 / 11; return rn() * exp(-u / .0012) + sin(2 * PI * 2600 * u) * exp(-u / .004) * .6; })],
    tau: [1, () => { const a = loc('bang', 620, .6), b = loc('thap', 200); return vong(1, t => { const u = (t * 4) % 1, x = rn(), m = Math.floor(t * 4) % 2 ? .7 : 1; return a(x) * hien(u / 4, .015, .05) * m * 3 + b(x) * .5; }); }],
    co0: 0, co1: 0, co2: 0, cat0: 0, cat1: 0, cat2: 0, duong0: 0, duong1: 0, duong2: 0, go0: 0, go1: 0, go2: 0,
    chim0: [0, () => chim([[0, .09, 3300, 4300], [.13, .09, 3400, 4400], [.26, .16, 4300, 3000]], .45)],
    chim1: [0, () => chim([[0, .3, 2900, 3100, 26], [.36, .12, 3600, 2600]], .5)],
    chim2: [0, () => chim([[0, .12, 2500, 2550], [.2, .28, 2050, 1950]], .5)],
    chim3: [0, () => chim([[0, .05, 4600, 3700], [.09, .05, 4600, 3700], [.18, .05, 4600, 3700], [.27, .05, 4800, 3600]], .34)],
    haiau: [0, () => { const o = quet(1000), h = quet(2000); return dinh(mau(1.1, t => { const u = (t % .55) / .42; if (u >= 1) return 0; const f = 950 + 420 * sin(PI * Math.min(1, u * 1.25)); return (o(t, f) + .4 * h(t, 2 * f)) * sin(PI * u) * (t > .55 ? .6 : 1); })); }],
    ga: [0, () => { const o = quet(500), h = quet(1000), q = [[0, .07, 430, 380], [.17, .07, 440, 380], [.34, .07, 440, 390], [.52, .24, 480, 760]]; return dinh(mau(.8, t => { for (const [a, d, f0, f1] of q) if (t >= a && t < a + d) { const u = (t - a) / d, f = f0 + (f1 - f0) * sin(PI * u); return (o(t, f) + .6 * h(t, f * 2) + rn() * .12) * sin(PI * u); } return 0; })); }],
    coi: [0, () => keo([523, 659, 784], .62, .06, .5)], coitau: [0, () => keo([196, 247, 294], 1.7, .3, .25), 11025],
    phi: [0, () => { const a = loc('bang', 640, .6), b = loc('bang', 2600, .8); return dinh(mau(.32, t => { const x = rn(); return a(x) * hien(t, .02, .07) + b(x) * hien(t, .02, .045) * .4; })); }],
    dan: [0, () => dinh(mau(1.7, t => { let s = 0; for (let k = 1; k < 8; k++) s += sin(2 * PI * 261.63 * k * Math.sqrt(1 + .0004 * k * k) * t) * exp(-t * (1.7 + k * .9)) / k ** 1.25; return Math.min(1, t / .004) * s; }))],
    chuong: [0, () => chuong(880, .5, 1.6)], leng: [0, () => dinh(mau(.5, t => go(t, 1830, .09) + .6 * go(t, 3110, .06) + .3 * go(t, 5230, .03)))],
    go: [0, () => dinh(mau(.14, t => go(t, 720, .022) + .6 * go(t, 1160, .012) + rn() * exp(-t / .002) * .3))],
    van: [0, () => dinh(mau(.5, t => { const u = t % .062; return (rn() * .6 + sin(2 * PI * 2300 * u)) * exp(-u / .004) * sin(PI * t / .5); }))],
    bip: [0, () => dinh(mau(.13, t => (sin(2 * PI * 880 * t) + .25 * sin(2 * PI * 2640 * t)) * sin(PI * t / .13)))],
    mocua: [0, () => { const o = quet(300), a = loc('bang', 1400, .7); return dinh(mau(.5, t => { const u = kep((t - .07) / .3, 0, 1), f = 240 + 210 * u + 40 * sin(t * 47); let s = (go(t, 1250, .008) + a(rn()) * exp(-t / .006) * 2) * .9; if (u > 0 && u < 1) { const w = o(t, f); s += (w + .5 * w * w * w) * sin(PI * u) * .3 * (.6 + .4 * sin(2 * PI * 38 * t)); } return s; })); }],
    dongcua: [0, () => { const a = loc('thap', 900); return dinh(mau(.34, t => { const v = t - .1; return (go(t, 118, .05) + .7 * go(t, 236, .035) + a(rn()) * exp(-t / .012) * 1.2) + (v > 0 ? go(v, 1500, .006) * .35 : 0); })); }],
  };
  for (const k of ['co', 'cat', 'duong', 'go']) for (let i = 0; i < 3; i++) MAU[k + i] = [0, () => buoc(k, i)];
  // làm từng mẫu một trong lúc màn chờ (hàng đợi, mỗi lượt một mẫu) nên không lúc nào đứng hình; mẫu chưa xong thì tiếng đó tạm im
  const KHO = {}, A = { ms: 0, lau: 0, dem: {}, cuoi: null }; let dangLam = false;       // KHO: tên -> AudioBuffer, dùng lại qua mọi lần mở phố; A: số liệu cho máy thử
  function lamKho() {
    if (dangLam || G.MUTE || !window.AudioBuffer) return; dangLam = true; const ds = Object.keys(MAU).filter(n => !KHO[n]).sort((a, b) => (a === 'de') - (b === 'de'));
    const lam = () => { const n = ds.shift(); if (!n) return; const t = performance.now(); try { SR = MAU[n][2] || 22050; const a = MAU[n][1](), b = new AudioBuffer({ length: a.length, numberOfChannels: 1, sampleRate: SR }); b.copyToChannel(a, 0); KHO[n] = b; } catch (e) { console.warn('Âm thanh thành phố, mẫu ' + n, e); } const d = performance.now() - t; A.ms += d; A.lau = Math.max(A.lau, d); setTimeout(lam, C.ready ? 60 : 0); }; setTimeout(lam, 0);
  }
  const mo0 = C.open; C.open = (...a) => { lamKho(); return mo0(...a); };

  // ---------- nguồn tiếng
  const CO = ['camp', 'farm', 'home', 'park', 'zoo', 'school', 'fire', 'hospital'], CAT = ['beach'];         // nền cỏ, nền cát; còn lại là nền lát
  // tiếng kéo dài ở từng khu: khu, x, z trong khu, mẫu, bán kính nghe thấy, độ to; nha: độ to khi bé ở TRONG nhà của khu đó
  const DAI = [['beach', 0, -14, 'song', 46, .34], ['port', 0, -15, 'song', 34, .2], ['bakery', 0, -5, 'bep', 24, .17, .13], ['home', 0, -8, 'bep', 13, .08, .08], ['plaza', 0, -7, 'nuoc', 24, .15], ['camp', .4, -3.9, 'lua', 21, .15, .1], ['aqua', 0, -8, 'bong', 26, .2, .16]];
  // tiếng thỉnh thoảng ở từng khu: khu, x, z, bán kính, giây nghỉ ngắn nhất, dài nhất, cách kêu (h: chỗ phát), 1 là nhạc (im khi bé đang làm việc), 2 là con vật (ngủ khi trời tối)
  const NGU = [0, 2, 4, 7, 9, 12, 14, 16], cao = n => 2 ** (n / 12); let am = 3;
  const cau = (h, ten, goc, nhip, n, to) => { let t = 0; for (let i = 0; i < n; i++) { am = i === n - 1 ? (am > 3 ? 5 : 0) : kep(am + Math.round((Math.random() - .5) * 4.4), 0, 7); keu(h, ten, t, cao(goc + NGU[am]), to * (i % 2 ? .8 : 1)); t += nhip * (i % 4 === 3 ? 2 : Math.random() < .2 ? .5 : 1); } };   // giai điệu ngẫu hứng năm nốt, không bài nào có sẵn
  const LUC = [
    ['train', 5, -8, 44, 9, 15, h => { for (let i = 0; i < 7; i++) keu(h, 'phi', i * (.5 - i * .035), .95, i % 2 ? .3 : .42); keu(h, 'coi', 3.1, 1, .17); keu(h, 'coi', 3.85, 1, .2); }],
    ['port', 0, -10, 46, 15, 26, h => keu(h, 'coitau', 0, 1, .19)],
    ['port', 6, -12, 40, 7, 14, h => keu(h, 'haiau', 0, 1, .16), 2], ['beach', -4, -9, 42, 6, 12, h => keu(h, 'haiau', 0, .92 + Math.random() * .2, .18), 2],
    ['music', 0, -6, 40, 3.2, 6, h => { cau(h, 'dan', 0, .34, 8, .24); keu(h, 'dan', 0, cao(-12), .15); keu(h, 'dan', 1.36, cao(-5), .13); }, 1],
    ['park', 0, -7, 32, 6, 11, h => cau(h, 'chuong', 3, .27, 8, .13), 1], ['icecream', 0, -6, 28, 7, 12, h => cau(h, 'chuong', 8, .22, 6, .12), 1],
    ['farm', -12, -4, 34, 6, 13, h => keu(h, 'ga', 0, .95 + Math.random() * .15, .22), 2],
    ['bakery', 0, -5, 24, 5, 10, h => { keu(h, 'leng', 0, 1, .13); keu(h, 'leng', .16, 1.12, .1); }], ['market', 0, -5, 24, 7, 13, h => { keu(h, 'leng', 0, .8, .13); keu(h, 'go', .3, 1, .14); }],
    ['build', 0, -6, 30, 4, 9, h => { for (let i = 0; i < 4; i++) keu(h, 'go', i * .27, i % 2 ? 1 : .9, .24); }], ['garage', 0, -6, 28, 5, 10, h => { keu(h, 'van', 0, 1, .16); keu(h, 'van', .6, 1.1, .14); }],
    ['robot', 0, -6, 28, 5, 10, h => { for (let i = 0; i < 4; i++) keu(h, 'bip', i * .16, cao(NGU[(Math.random() * 8) | 0] - 5), .11); }, 1], ['space', 0, -6, 30, 6, 11, h => { for (let i = 0; i < 5; i++) keu(h, 'chuong', i * .3, cao(12 - i * 2.4), .07); }, 1],
    ['school', 0, -6, 34, 18, 30, h => { keu(h, 'chuong', 0, .75, .2); keu(h, 'chuong', .55, .595, .2); }, 1], ['home', 6, -6, 26, 7, 13, h => { for (let i = 0; i < 4; i++) keu(h, 'chuong', i * (.18 + Math.random() * .2), cao(NGU[(Math.random() * 8) | 0] + 7), .06); }, 1],
    ['post', 0, -5, 26, 9, 16, h => { keu(h, 'chuong', 0, 2.1, .1); keu(h, 'chuong', .16, 2.1, .1); }, 1], ['zoo', -4, -8, 34, 5, 10, h => { keu(h, 'chim2', 0, .62, .2); keu(h, 'chim2', .55, .7, .16); }],
  ].map(([khu, x, z, r, a, b, f, nhac]) => ({ khu, x, z, r, a, b, f, nhac, t: 0 }));

  // ---------- phát
  let ac = null, chinh, nen, nhac, hong = false, V = [], tu = [], cam = -1, mNen = -1, mNhac = -1;      // V: các tiếng kéo dài; tu: nguồn phần khác gắn thêm
  const Tieng = (id, ten, r, to, o) => ({ id, ten, r, to, nha: 0, khu: null, x: 0, z: 0, f: null, tuDo: 0, src: null, g: null, p: null, muc: 0, dat: 0, tl: 1, im: 0, ...o });
  const dat = (pa, v, tre) => pa.setTargetAtTime(v, ac.currentTime, tre);
  const nghe = (x, z, r) => { const d = hyp(x - P.x, z - P.z); return d >= r ? 0 : (1 - d / r) ** 1.6; };
  const lech = (x, z) => { const dx = x - P.x, dz = z - P.z, y = C.view.yaw; return kep((dx * Math.cos(y) - dz * sin(y)) / (10 + hyp(dx, dz)), -1, 1) * .7; };             // trái phải theo hướng máy quay
  // chỗ phát một cụm tiếng ngắn; keu: thêm một tiếng vào cụm đó sau `tre` giây
  const cho = (x, z, to, bus) => { const g = ac.createGain(), p = ac.createStereoPanner(); g.gain.value = to; p.pan.value = lech(x, z); g.connect(p).connect(bus); return g; };
  const keu = (h, ten, tre = 0, tl = 1, to = 1) => { if (!KHO[ten] || ac.state !== 'running') return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = KHO[ten]; s.playbackRate.value = tl; g.gain.value = to; s.connect(g).connect(h); s.start(ac.currentTime + tre); A.dem[ten] = (A.dem[ten] || 0) + 1; A.cuoi = ten; };
  const goi = f => { try { return f(); } catch (e) { return null; } };

  function bat() {
    if (ac || hong || G.MUTE || !C.on) return;
    try { lamKho(); ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { hong = true; ac = null; console.warn('Âm thanh thành phố', e); return; }
    chinh = ac.createGain(); chinh.gain.value = 0; chinh.connect(ac.destination); nen = ac.createGain(); nen.connect(chinh); nhac = ac.createGain(); nhac.connect(chinh); cam = mNen = mNhac = -1;
    if (ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {});
    if (!V.length) { V = DAI.filter(d => C.blocks[d[0]]).map(([khu, x, z, ten, r, to, nha]) => Tieng(khu, ten, r, to, { khu, nha: nha || 0, x: C.blocks[khu].x + x, z: C.blocks[khu].z + z })); V.push(DE, XE, XE2); }
    LUC.forEach(l => { l.t = C.now + 1 + Math.random() * l.a * .5; }); tChim = C.now + 1.5;
  }
  function tat() {                                                       // đóng hẳn AudioContext: không còn gì chạy ngầm sau khi rời phố
    if (!ac) return; const a = ac; for (const v of V) v.src = v.g = v.p = null, v.muc = v.dat = 0; for (const v of tu) v.src = v.g = v.p = null, v.muc = v.dat = 0;
    try { chinh.gain.cancelScheduledValues(0); chinh.gain.setValueAtTime(0, a.currentTime); a.close().catch(() => {}); } catch (e) { } ac = null;
  }

  // ---------- tiếng dế, xe của bé, xe gần nhất
  const DE = Tieng('de', 'de', 1, .13), XE = Tieng('xe', 'may', 1, .2), XE2 = Tieng('xe2', 'may', 26, .12); let coXanh = 0, xeCu = null, tChim = 0, tDai = 0, qd = 0, chan = 0, nhay = 0, troi = { bg: '#bfe8ff', sunI: 1.9 };
  // trời tối tới đâu (0..1): đọc màu trời mà hệ thống khác đặt
  const sky0 = C.sky; if (sky0) C.sky = o => { if (o.bg != null) troi.bg = o.bg; if (o.sunI != null) troi.sunI = o.sunI; toi = -1; return sky0(o); };
  let toi = 0; const tinhToi = () => { const c = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(troi.bg.getHexString ? troi.bg.getHexString() : troi.bg), l = c ? (parseInt(c[1], 16) * .3 + parseInt(c[2], 16) * .59 + parseInt(c[3], 16) * .11) / 255 : .87; return Math.max(kep((.58 - l) / .2, 0, 1), kep((1 - troi.sunI) / .4, 0, 1)); };
  const demToi = () => (typeof C.toi === 'number' ? kep(C.toi, 0, 1) : toi < 0 ? (toi = tinhToi()) : toi);
  const loaiXe = c => (c.def && c.def.tieng) || (/dap|bike|scoot|van_?truot/i.test((c.def && c.def.id) || c.id || '') ? 'dap' : /^(dau)?tau/i.test((c.def && c.def.id) || c.id || '') ? 'tau' : 'may');
  const giong = c => { const s = (c.def && c.def.id) || ''; let h = 0; for (let i = 0; i < s.length; i++) h = (h * 7 + s.charCodeAt(i)) % 11; return .86 + h * .025; };      // mỗi xe một giọng máy

  const XANH = { lang: 1, rung: 1, thac: .9, khunglong: .8, thaonguyen: .7, dao: .5, vinh: .3 };       // vùng ngoài có bao nhiêu chim, dế
  const matDat = () => {
    if (C.in) return 'go'; if (C.onRoad(P.x, P.z)) return 'duong'; if (C.sand && C.sand(P.x, P.z)) return 'cat';
    for (const k of CAT) { const b = C.blocks[k]; if (b && Math.abs(P.x - b.x) < 16 && Math.abs(P.z - b.z) < 16) return 'cat'; }
    for (const k of CO) { const b = C.blocks[k]; if (b && Math.abs(P.x - b.x) < 16 && Math.abs(P.z - b.z) < 16) return 'co'; }
    const v = C.vungAt(P.x, P.z); if (v) return 'co';                    // vùng ngoài: cát, tuyết đã trả lời ở C.sand, còn lại là cỏ
    return 'duong';
  };
  const TO = { co: .1, cat: .12, duong: .085, go: .1 };
  const datChan = to => { const m = matDat(); chan = (chan + 1 + (Math.random() < .3 ? 1 : 0)) % 3; const h = cho(P.x, P.z, to * TO[m], nen); keu(h, m + chan, 0, .92 + Math.random() * .16, 1); A.dat = m; };

  // cho một tiếng kéo dài to nhỏ dần tới mức v; xa hẳn thì gỡ nguồn cho nhẹ máy
  function chinhTieng(v, to, x, z) {
    if (to < .0015) to = 0;
    if (!v.src) { if (!to || !KHO[v.ten]) return; const s = (v.src = ac.createBufferSource()); s.buffer = KHO[v.ten]; s.loop = true; v.g = ac.createGain(); v.g.gain.value = 0; v.p = ac.createStereoPanner(); s.connect(v.g).connect(v.p).connect(nen); s.playbackRate.value = v.tl; s.start(0, Math.random() * KHO[v.ten].duration); v.muc = v.dat = 0; v.im = 0; v.tenDang = v.ten; }
    if (Math.abs(to - v.dat) > v.dat * .04 + .0004 || (!to && v.dat)) { v.dat = to; dat(v.g.gain, to, .18); }
    if (to) { v.im = 0; const l = v === XE || v === DE ? 0 : lech(x, z); if (Math.abs(l - v.muc) > .03) { v.muc = l; dat(v.p.pan, l, .15); } }
    if ((!to && ++v.im > 12) || v.tenDang !== v.ten) { try { v.src.stop(); v.p.disconnect(); } catch (e) { } v.src = null; v.dat = 0; }
  }
  const tocDo = (v, tl) => { if (Math.abs(tl - v.tl) > .012) { v.tl = tl; if (v.src) dat(v.src.playbackRate, tl, .12); } };

  // mười lần mỗi giây
  function capNhat(now) {
    const noi = G.isSpeaking(), trong = C.in, c = noi ? .1 : 1, n = C.busy ? .4 : 1, m = C.busy || trong ? 0 : 1;
    if (c !== cam) { cam = c; dat(chinh.gain, c, noi ? .05 : .45); } if (n !== mNen) { mNen = n; dat(nen.gain, n, .2); } if (m !== mNhac) { mNhac = m; dat(nhac.gain, m, m ? .4 : .12); }
    coXanh = 0; if (!trong) for (const k of CO) { const b = C.blocks[k]; if (b) coXanh = Math.max(coXanh, 1 - hyp(b.x - P.x, b.z - P.z) / 44); } if (!trong) { const v = C.vungAt(P.x, P.z); if (v) coXanh = Math.max(coXanh, XANH[v.id] || 0); }
    const t = demToi();
    for (const v of V) if (v.khu) chinhTieng(v, trong ? (trong.block === v.khu ? v.nha : 0) : v.to * nghe(v.x, v.z, v.r), trong ? P.x : v.x, trong ? P.z : v.z);
    chinhTieng(DE, trong ? 0 : DE.to * t * (.25 + .75 * coXanh), P.x, P.z);
    // xe của bé: máy nổ đều lúc đứng, cao và to dần theo tốc độ
    const xe = P.car; if (xe !== xeCu) { const l = loaiXe(xe || xeCu); if (xe) XE.ten = l; if (l === 'may') keu(cho(P.x, P.z, .3, nen), xe ? 'dongcua' : 'mocua', 0, 1.15); else if (l === 'tau' && xe && !noi) keu(cho(P.x, P.z, .16, nen), 'coi', .15); xeCu = xe; }     // xe đạp không có cửa; tàu thì tu tu
    const u = xe ? kep(P.v / 19, 0, 1.2) : 0; if (xe) { tocDo(XE, XE.ten === 'dap' ? .4 + u * 1.5 : XE.ten === 'tau' ? .45 + u * 1.1 : giong(xe) * (.72 + u * .95)); } chinhTieng(XE, !xe || XE.ten === 'im' ? 0 : XE.ten === 'dap' ? (P.v > .4 ? .07 : 0) : XE.to * (.4 + .6 * Math.min(1, u)), P.x, P.z);
    // xe chạy trong phố: chỉ nghe chiếc gần nhất
    let g = null, gd = 26; if (!trong) for (const o of W.traffic) { const d = hyp(o.x - P.x, o.z - P.z); if (d < gd && o !== xe) { gd = d; g = o; } } if (g) tocDo(XE2, giong(g) * (.75 + g.v * .055)); chinhTieng(XE2, g ? XE2.to * (.35 + Math.min(1, g.v / 6.5) * .65) * nghe(g.x, g.z, 26) : 0, g ? g.x : 0, g ? g.z : 0);
    for (const v of tu) { const o = v.f(); if (o && v.ten !== 'song' && typeof o.v === 'number') tocDo(v, kep(.7 + o.v * .06, .4, 2)); chinhTieng(v, o && !trong === !(o.x > 400) ? v.to * nghe(o.x, o.z, v.r) : 0, o ? o.x : 0, o ? o.z : 0); }
    if (noi) return;                                                      // đang đọc lời thì không thêm tiếng mới
    // chim hót ban ngày, quanh chỗ có cỏ
    if (now > tChim) { tChim = now + 2.2 + Math.random() * 4.5; if (!trong && coXanh > .12 && t < .5 && !(C.weather && C.weather.kind === 'rain')) { const a = Math.random() * 6.28, r = 6 + Math.random() * 10; keu(cho(P.x + Math.cos(a) * r, P.z + sin(a) * r, (.05 + .07 * Math.random()) * Math.min(1, coXanh * 2), nen), 'chim' + ((Math.random() * 4) | 0), 0, .9 + Math.random() * .25); } }
    if (!trong) for (const l of LUC) if (now > l.t) { const b = C.blocks[l.khu], to = b && !(l.nhac === 1 && C.busy) && !(l.nhac === 2 && t > .5) ? nghe(b.x + l.x, b.z + l.z, l.r) : 0; if (to < .03) { l.t = now + .8; continue; } l.t = now + l.a + Math.random() * (l.b - l.a) + (l.khu === 'music' ? 3 : 0); l.f(cho(b.x + l.x, b.z + l.z, to, l.nhac === 1 ? nhac : nen)); break; }
  }

  document.addEventListener('city:room', e => { if (!ac || !C.on || G.MUTE) return; const vao = e.detail && e.detail.id, h = cho(P.x, P.z, .3, nen); keu(h, 'mocua'); keu(h, 'dongcua', .5, 1, .8); if (vao && !G.isSpeaking()) { keu(h, 'chuong', .12, 1.5, .28); keu(h, 'chuong', .34, 1.19, .28); } });

  // ---------- cho phần khác dùng
  C.amthanh = {
    phat(ten, x, z, to = 1) { if (!ac || !MAU[ten] || G.isSpeaking()) return false; const n = nghe(x, z, 40); if (n < .02) return false; keu(cho(x, z, n * .3 * to, nen), ten); return true; },
    nguon(id, ten, f, o = {}) { if (!MAU[ten] || !MAU[ten][0]) return false; this.boNguon(id); tu.push(Tieng(id, ten, o.r || 34, .2 * (o.to || 1), { f: typeof f === 'function' ? () => goi(f) : () => f })); return true; },
    boNguon(id) { for (let i = tu.length; i--;) if (tu[i].id === id) { const v = tu[i]; if (v.src) try { v.src.stop(); v.p.disconnect(); } catch (e) { } tu.splice(i, 1); } },
    ten: () => Object.keys(MAU),
    info: () => ({ chay: !!ac, ac, ra: chinh, tt: ac && ac.state, toi: demToi(), dang: [...V, ...tu].filter(v => v.src && v.dat).map(v => [v.id, v.ten, +v.dat.toFixed(4), +v.tl.toFixed(2)]), dem: A.dem, dat: A.dat, ms: A.ms, lau: A.lau, cam, nen: mNen, nhac: mNhac, kho: KHO }),
  };

  C.sys({
    id: 'amthanh',
    open() { xeCu = P.car; qd = 0; bat(); }, close() { tat(); },
    tick(now, dt) {
      if (G.MUTE) { if (ac) tat(); return; } if (!ac) { if (!hong && now > tDai) { tDai = now + .5; bat(); } return; }
      if (now > tDai || tDai - now > 1) { tDai = now + .1; capNhat(now); }
      // bước chân: theo quãng đường đi được, chạy thì bước dài hơn
      if (P.car) return; if (P.hop > 0) nhay = 1; else if (nhay) { nhay = 0; datChan(1.5); }
      if (P.v < .7 || nhay) { qd = .5; return; } qd += Math.min(P.v, 9) * dt; if (qd > .9 + Math.min(P.v, 9) * .18) { qd = 0; datChan(P.v > 6 ? 1 : .75); }
    },
    lines: () => [],
  });
})();


// ===== Hệ thống: bản đồ lớn. Chạm bản đồ tròn thì mở tranh cả thế giới (25 khu và 8 vùng), nhìn vào phố trước; vuốt để xem, nút kính lúp để phóng to thu nhỏ =====
// Chạm một khu hay một vùng thì đọc tên và chấm vàng dẫn tới đó; nơi xa hơn 90 thì thêm nút xe buýt, gọi C.xebuyt.di(id) nếu có.
// Không thêm hình nào vào cảnh 3D; lúc bản đồ mở thì cảnh 3D nghỉ vẽ (C.flat) cho mát máy. Tranh vẽ một lần mỗi khi mở.
// Phần khác dùng: C.bandolon = { on, open(), close(), pick(id khu hoặc vùng), helped(id), flags(), view, zoom(z) }; sự kiện 'city:map' trên document, detail { id: khu vừa chọn }.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, KEY = 'city_bandolon', NEED = 3, INK = '#2b2140', hyp = Math.hypot;
  const VW = 1280, VH = 800, WW = 2400, WH = 1570, CX = WW / 2, CY = WH / 2, KX = 4.35, KY = 2.74, X = x => CX + x * KX, Y = z => CY + z * KY;   // màn hình bản đồ; tranh cả thế giới; toạ độ thành phố -> toạ độ tranh
  const LE = 134, Z0 = .5, Z2 = 1.5, XA = 90, ALL = () => [...Object.values(C.blocks), ...Object.values(C.VUNG)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const EN = { aqua: 'The aquarium!', art: 'The art studio!', bakery: 'The bakery!', beach: 'The beach!', build: 'The building site!', camp: 'The campsite!', farm: 'The farm!', fire: 'The fire station!', garage: 'The car garage!', home: 'Your home!', hospital: 'The toy hospital!', icecream: 'The ice cream shop!', library: 'The library!', market: 'The fruit market!', museum: 'The dinosaur museum!', music: 'The concert hall!', park: 'The park!', plaza: 'The town square!', port: 'The harbor!', post: 'The post office!', robot: 'The robot workshop!', school: 'The school!', space: 'The space station!', train: 'The train station!', zoo: 'The zoo!', vinh: 'The blue bay!', dao: 'Treasure island!', khunglong: 'Dinosaur valley!', tuyet: 'Snow mountain!', lang: 'The village!', rung: 'The big forest!', thac: 'The waterfall!', thaonguyen: 'The savanna!' };
  const SHORT = { hospital: 'Bệnh Viện', build: 'Công Trường' };
  const speech = (b, kid) => (kid === 'bean' && EN[b.id] ? C.EN(EN[b.id]) : b.name), title = b => speech(b, G.KID).replace(/^\[en\]/, '').replace(/!$/, '');

  // ---------- cọ vẽ tranh. Chữ hoa: có viền mực; chữ thường: không viền. Gốc ở giữa chân hình, y âm là lên cao
  function brush(g) {
    const pen = (p, col, ink, w) => { if (col) { g.fillStyle = col; g.fill(p); } if (ink) { g.strokeStyle = INK; g.lineWidth = w || 2.3; g.stroke(p); } };
    const el = (x, y, rx, ry) => { const p = new Path2D(); p.ellipse(x, y, rx, ry == null ? rx : ry, 0, 0, 7); return p; }, rc = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r || 0); return p; };
    g.lineJoin = g.lineCap = 'round';
    const q = {
      g, S: (c, d, w) => pen(new Path2D(d), c, 1, w), s: (c, d) => pen(new Path2D(d), c), O: (x, y, r, c, ry) => pen(el(x, y, r, ry), c, 1), o: (x, y, r, c, ry) => pen(el(x, y, r, ry), c),
      R: (x, y, w, h, c, r) => pen(rc(x, y, w, h, r == null ? 2 : r), c, 1), r: (x, y, w, h, c, r) => pen(rc(x, y, w, h, r), c),
      l: (d, c, w) => { g.strokeStyle = c || INK; g.lineWidth = w || 2.3; g.stroke(new Path2D(d)); },
      t: (s, x, y, z, c) => { g.fillStyle = c || INK; g.font = `900 ${z}px "Baloo 2",Nunito,Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); },
      at: (x, y, k, f) => { g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); },
    };
    q.face = (x, y, k, blush) => q.at(x, y, k, () => { for (const s of [-1, 1]) { q.o(s * 7, 0, 2.6, INK, 3.2); q.o(s * 7 + .9, -1.2, .9, '#fff'); if (blush !== 0) q.o(s * 12, 5, 3, '#ff9fb2', 2); } q.l('M-4 4 Q0 9 4 4', INK, 2); });
    q.star = (x, y, r, c, ink) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .48 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * k).toFixed(1) + ' ' + (y + Math.sin(a) * k).toFixed(1); } pen(new Path2D(d + 'Z'), c, ink, 1.8); };
    q.tree = (x, y, k, c) => q.at(x, y, k, () => { q.R(-3, -12, 6, 12, '#9a6a43', 1); q.O(0, -22, 13, c || '#4fb85a', 12); q.o(-4, -26, 5, 'rgba(255,255,255,.28)', 4); });
    q.pine = (x, y, k) => q.at(x, y, k, () => { q.R(-3, -8, 6, 8, '#9a6a43', 1); q.S('#3f9f5c', 'M-14 -7 L0 -28 L14 -7Z'); q.S('#4fb56b', 'M-11 -20 L0 -40 L11 -20Z'); });
    q.palm = (x, y, k) => q.at(x, y, k, () => { q.S('#b98048', 'M-3 0 Q-1 -18 3 -30 L8 -29 Q4 -16 4 0Z'); for (const d of ['M5 -30 Q-10 -42 -18 -26 Q-6 -32 5 -30Z', 'M5 -30 Q20 -44 28 -26 Q16 -32 5 -30Z', 'M5 -30 Q-6 -48 2 -50 Q8 -42 5 -30Z', 'M5 -30 Q12 -48 20 -46 Q16 -36 5 -30Z']) q.S('#4fb85a', d, 1.8); });
    return q;
  }
  // mái sọc
  const awn = (q, x, y, w, h, n, c) => { const k = w / n; for (let i = 0; i < n; i++) q.s(i % 2 ? '#fff' : c, `M${x + i * k} ${y} h${k} v${h} a${k / 2} ${k / 2.4} 0 0 1 ${-k} 0Z`); let d = `M${x} ${y + h} V${y} H${x + w} V${y + h}`; for (let i = 0; i < n; i++) d += ` a${k / 2} ${k / 2.4} 0 0 1 ${-k} 0`; q.l(d + 'Z', INK, 2); };

  // ---------- tranh từng khu: khoảng -66..66 ngang, 0..-100 cao, giống hình lớn của khu trong phố
  const ART = {
    beach(q) {
      q.s('#5cc7ee', 'M-68 -24 Q-58 -31 -48 -24 T-28 -24 T-8 -24 T12 -24 T32 -24 T52 -24 T68 -24 V-6 H-68Z'); q.s('rgba(255,240,150,.75)', 'M-30 -76 L-72 -90 V-60Z');
      q.S('#fff', 'M-48 0 L-41 -68 H-21 L-14 0Z'); q.s('#f0525a', 'M-46.6 -14 L-45 -29 H-17 L-15.400 -14Z M-43.500 -43 L-42 -57 H-20 L-18.500 -43Z'); q.l('M-48 0 L-41 -68 H-21 L-14 0Z'); q.R(-39, -80, 16, 12, '#ffe27a'); q.S('#f0525a', 'M-43 -80 L-31 -96 L-19 -80Z'); q.R(-36, -10, 10, 10, '#7a4a35', [5, 5, 0, 0]);
      q.l('M4 0 V-28', INK, 3); q.S('#ff7aa2', 'M-14 -24 A18 16 0 0 1 22 -24Z'); q.s('#fff', 'M-2 -24 Q-1 -36 4 -40 Q9 -36 10 -24Z');
      q.R(32, -26, 28, 26, '#f4c26b'); for (const x of [26, 54]) { q.R(x, -38, 13, 38, '#f7cd80'); q.S('#ee9f4d', `M${x - 2} -38 l8.500 -14 l8.500 14Z`); } q.R(39, -44, 14, 18, '#f7cd80'); q.S('#ee9f4d', 'M37 -44 l9 -15 l9 15Z'); q.l('M46 -59 V-70', INK, 2); q.S('#ff5d7a', 'M46 -70 l11 4 l-11 4Z', 1.8); q.r(42, -13, 9, 13, '#a8683a', [5, 5, 0, 0]);
    },
    port(q) {
      q.l('M34 0 V-84 M58 0 V-84', '#e09a16', 6); q.l('M34 -10 L58 -44 M34 -44 L58 -76', '#e09a16', 3); q.R(-22, -92, 88, 10, '#ffc53d'); q.l('M-8 -82 V-66', INK, 2); q.R(-18, -66, 20, 13, '#ff8fb0');
      q.s('#5cc7ee', 'M-68 -12 Q-58 -18 -48 -12 T-28 -12 T-8 -12 T12 -12 T32 -12 T52 -12 T68 -12 V2 H-68Z');
      for (const [x, y, c] of [[-14, -40, '#4fb85a'], [6, -40, '#ff7a59'], [-14, -53, '#ffd23f'], [6, -53, '#4aa8e8']]) q.R(x, y, 20, 13, c, 1);
      q.R(-48, -56, 28, 26, '#fff', 3); q.R(-44, -69, 20, 13, '#fff', 3); q.R(-40, -84, 11, 15, '#f0525a', 1); q.o(-32, -93, 6, '#fff'); q.o(-22, -98, 5, '#fff'); for (const x of [-42, -31]) q.O(x, -44, 3.600, '#8fdcf7');
      q.S('#3d6fd1', 'M-62 -30 H52 Q48 -4 30 -4 H-44 Q-56 -8 -62 -30Z'); q.s('#fff', 'M-61 -30 H51 L50 -25 H-60Z'); q.l('M-62 -30 H52 Q48 -4 30 -4 H-44 Q-56 -8 -62 -30Z'); q.face(28, -17, .8); q.l('M-40 -16 v7 m-5 -2 q5 5 10 0 m-7 -5 h4', '#fff', 2);
    },
    farm(q) {
      q.S('#e8c98d', 'M34 0 L39 -46 H53 L58 0Z'); q.S('#c9634a', 'M36 -46 L46 -60 L56 -46Z'); for (let i = 0; i < 4; i++) { q.g.save(); q.g.translate(46, -52); q.g.rotate(i * Math.PI / 2 + .5); q.R(-4, -32, 9, 28, i % 2 ? '#7fd0ff' : '#fff3d6', 1); q.g.restore(); } q.O(46, -52, 4, '#ffd23f');
      q.R(-62, -50, 19, 50, '#c8d2de', 2); q.S('#5fa8c9', 'M-64 -50 A11.500 13 0 0 1 -41 -50Z'); q.l('M-62 -34 h19 M-62 -18 h19', '#8d9bb0', 2);
      q.S('#e4574f', 'M-40 0 V-40 L-28 -62 L-7 -74 L14 -62 L26 -40 V0Z'); q.l('M-44 -38 L-30 -65 L-7 -78 L16 -65 L30 -38', INK, 9); q.l('M-44 -38 L-30 -65 L-7 -78 L16 -65 L30 -38', '#5b7ec2', 5); q.R(-15, -58, 16, 12, '#fff3d6'); q.R(-24, -32, 34, 32, '#fff', 1); q.R(-21, -29, 28, 29, '#a53a38', 1); q.l('M-21 -29 L7 0 M7 -29 L-21 0', '#fff', 3); q.o(20, -5, 10, '#ffd76a', 7); q.O(20, -7, 9, '#f3c04a', 7); q.l('M14 -7 h11', '#c98f22', 2);
    },
    camp(q) {
      q.pine(-60, 0, 1.050); q.pine(56, -8, 1.300); q.S('#a5abba', 'M-52 0 Q-56 -54 -38 -70 L-28 -88 L-14 -84 L-4 -62 Q10 -46 8 0Z'); q.s('#c5cad6', 'M-46 -30 Q-48 -52 -36 -64 L-34 -40Z'); q.s('#8fe0fb', 'M-32 -80 H-14 L-10 -4 H-36Z'); q.l('M-27 -72 V-30 M-21 -60 V-14 M-16 -72 V-40', '#fff', 3); q.O(-22, -2, 24, '#5cc7ee', 8); q.o(-28, -3, 8, '#fff', 3); q.o(-14, -4, 6, '#fff', 2.500);
      q.S('#ff9f43', 'M12 0 L38 -48 L66 0Z'); q.s('#fff3d6', 'M22 0 L38 -48 L31 0Z M56 0 L38 -48 L47 0Z'); q.l('M12 0 L38 -48 L66 0Z'); q.S('#7a4a8f', 'M31 0 L38 -28 L46 0Z', 2); q.l('M38 -48 l-4 -7 M38 -48 l4 -7', INK, 3);
      q.l('M-2 4 L16 0 M-2 0 L16 4', '#8a5a34', 5); q.S('#ff8a2b', 'M0 0 Q-4 -12 7 -22 Q18 -12 14 0Z', 1.800); q.s('#ffe04a', 'M4 0 Q3 -8 8 -13 Q12 -7 10 0Z');
    },
    space(q) {
      q.R(-66, -30, 32, 30, '#cfeee8', 3); q.r(-61, -20, 9, 9, '#5cc7ee', 2); q.r(-48, -16, 9, 16, '#5b6b9a', 2); q.l('M-50 -30 V-42', INK, 4); q.S('#fff', 'M-66 -62 Q-62 -36 -36 -42 Q-50 -48 -66 -62Z'); q.l('M-51 -49 L-42 -62', INK, 2.500); q.O(-42, -63, 3, '#f0525a');
      q.R(34, -26, 34, 26, '#f4e8cf', 3); q.S('#4a62c4', 'M32 -26 A19 22 0 0 1 70 -26Z'); q.S('#ffd23f', 'M50 -38 L62 -58 L70 -53 L58 -32Z'); q.r(45, -16, 11, 16, '#4a62c4', [5, 5, 0, 0]);
      q.S('#ff7a59', 'M-16 -30 L-30 -6 V4 L-14 -8Z'); q.S('#ff7a59', 'M16 -30 L30 -6 V4 L14 -8Z'); q.S('#ffd23f', 'M-9 -6 L-5 8 L0 0 L5 8 L9 -6Z', 1.800); q.S('#fffaf0', 'M-17 -8 Q-22 -48 -10 -72 H10 Q22 -48 17 -8Z'); q.S('#f0525a', 'M-12 -70 Q-6 -92 0 -99 Q6 -92 12 -70Z'); q.O(0, -48, 10, '#33478f'); q.o(0, -47, 7, '#8fdcf7'); q.face(0, -48, .55, 0); q.r(-18, -22, 36, 6, '#ffd23f'); q.l('M-17 -8 Q-22 -48 -10 -72 H10 Q22 -48 17 -8Z');
    },
    aqua(q) {
      q.R(-58, -40, 116, 40, '#2bb7b9', 4); awn(q, -62, -46, 124, 10, 8, '#7fe0dc'); q.R(-52, -28, 34, 21, '#bdf0ff', 4); q.R(18, -28, 34, 21, '#bdf0ff', 4); for (const [x, c] of [[-40, '#ff8a2b'], [-26, '#ffd23f'], [30, '#ff7aa2'], [43, '#ff8a2b']]) { q.o(x, -18, 5, c, 3.500); q.s(c, `M${x + 3} -18 l6 -4 v8Z`); } q.O(0, -15, 14, '#ff7a6b', 16); q.O(0, -14, 9, '#bdf0ff', 12);
      q.S('#4aa0e8', 'M-44 -50 Q-62 -62 -60 -84 Q-50 -92 -46 -78 Q-40 -92 -30 -86 Q-32 -72 -28 -68 Q-8 -90 24 -86 Q54 -82 54 -58 Q52 -46 38 -46 H-30 Q-40 -46 -44 -50Z'); q.s('#e4f6ff', 'M4 -48 Q28 -50 53 -60 Q51 -47 38 -47 H4Z'); q.l('M20 -56 Q34 -52 50 -58', INK, 2); q.o(34, -68, 3.500, INK); q.o(35, -69.500, 1.200, '#fff'); q.o(27, -60, 4, '#ff9fb2', 2.500); q.l('M14 -88 Q10 -100 2 -98 M14 -88 Q18 -100 26 -98', '#8fdcf7', 4);
    },
    bakery(q) {
      q.R(-52, -36, 104, 36, '#fff1dc', 3); awn(q, -58, -42, 116, 11, 9, '#ff8fb0'); q.R(-10, -22, 20, 22, '#c98a5a', [8, 8, 0, 0]); q.R(-44, -22, 26, 14, '#ffe3a8', 3); q.R(18, -22, 26, 14, '#ffe3a8', 3); q.o(-36, -12, 4, '#c9803f', 3); q.o(-26, -12, 4, '#ff7aa2', 3); q.o(26, -12, 4, '#8a5a34', 3); q.o(36, -12, 4, '#c9803f', 3);
      q.R(-34, -58, 68, 17, '#fff', 5); q.s('#ff9fc4', 'M-34 -53 q0 -5 5 -5 h58 q5 0 5 5 v3 q-5 7 -9.700 0 q-5 7 -9.700 0 q-5 7 -9.700 0 q-5 7 -9.700 0 q-5 7 -9.700 0 q-5 7 -9.700 0 q-5 7 -9.800 0Z'); q.R(-24, -74, 48, 16, '#8a5236', 5); for (const x of [-15, 0, 15]) q.o(x, -66, 3.500, '#fff'); q.R(-14, -87, 28, 13, '#8fe3cf', 5);
      q.S('#f0525a', 'M0 -86 Q-9 -94 -5 -99 Q0 -102 5 -99 Q9 -94 0 -86Z', 2); for (const x of [-9, 9]) { q.l(`M${x} -87 v-8`, '#ffd23f', 3.500); q.o(x, -98, 2.400, '#ff8a2b', 3.500); }
      q.l('M60 0 V-26', INK, 3); q.O(60, -34, 10, '#ff7aa2'); q.l('M60 -34 q5 -4 4 3 q-6 6 -10 -2 q0 -9 9 -8', '#fff', 2);
    },
    school(q) {
      q.R(-58, -44, 116, 44, '#ffe3a1', 2); q.S('#4a80cf', 'M-64 -44 L-54 -60 H54 L64 -44Z'); for (const x of [-50, -34, 24, 40]) q.R(x, -34, 11, 13, '#bdf0ff'); q.R(-18, -72, 36, 72, '#fff1d0', 2); q.S('#f0634f', 'M-24 -72 L0 -98 L24 -72Z'); q.O(0, -56, 12, '#fff'); q.l('M0 -56 V-64 M0 -56 L6 -53', INK, 2.400); q.R(-9, -20, 18, 20, '#4a80cf', [3, 3, 0, 0]); q.l('M0 -20 V0', INK, 2);
      q.S('#ffc53d', 'M50 -4 V-72 L57 -88 L64 -72 V-4Z'); q.s(INK, 'M54.500 -82 L57 -88 L59.500 -82Z'); q.r(51, -10, 12, 7, '#ff8fb0', 2); q.l('M57 -70 V-12', '#e09a16', 2); q.l('M-60 0 V-82', INK, 3); q.S('#4a80cf', 'M-60 -82 H-38 L-43 -75 L-38 -68 H-60Z', 2); q.star(-51, -75, 4.500, '#ffd23f');
    },
    library(q) {
      for (const [x, h, c] of [[-64, 52, '#4a80cf'], [-53, 62, '#e8564f'], [-42, 56, '#4fb06a']]) { q.R(x, -h, 11, h, c, 2); q.r(x + 2, -h + 8, 7, 3, '#ffe9a8'); q.r(x + 2, -10, 7, 3, '#ffe9a8'); }
      q.R(-28, -48, 70, 48, '#ffd27a', 2); q.S('#6a53c0', 'M-36 -48 L7 -86 L50 -48 H40 L7 -76 L-26 -48Z'); q.S('#ffe3a1', 'M-26 -48 L7 -76 L40 -48Z'); q.O(7, -59, 8, '#bdf0ff'); q.o(7, -57, 4.500, '#7ed957'); q.R(-24, -42, 62, 14, '#247d78', 3); q.r(-16, -37, 46, 4, '#fff3d6', 2); for (const x of [-23, 21]) { q.R(x, -23, 17, 23, '#9a6a43', 1); ['#e8564f', '#4a80cf', '#ffd23f'].forEach((c, i) => { q.r(x + 2 + i * 4.500, -20, 3.500, 8, c); q.r(x + 2 + i * 4.500, -9, 3.500, 8, ['#4fb06a', '#ff8fb0', '#6a53c0'][i]); }); } q.R(-1, -22, 16, 22, '#6a53c0', [8, 8, 0, 0]);
      q.s('rgba(255,244,170,.8)', 'M46 -42 L62 -42 L68 -4 H42Z'); q.l('M44 0 V-30 L50 -56', INK, 6); q.l('M44 0 V-30 L50 -56', '#ff8a2b', 3); q.S('#ff8a2b', 'M44 -42 Q46 -58 54 -58 Q62 -58 64 -42Z'); q.S('#fff', 'M40 0 Q46 -7 52 -2 Q58 -7 66 0 V4 Q58 -1 52 4 Q46 -1 40 4Z', 2);
    },
    museum(q) {
      q.R(-62, -34, 78, 34, '#ffe9c0', 2); q.S('#f28a4a', 'M-68 -34 L-58 -46 H12 L22 -34Z'); q.S('#fff3d6', 'M-44 -44 L-23 -62 L-2 -44Z'); q.o(-23, -51, 4, '#7ed0c4'); for (const x of [-46, -34, -18, -6]) q.R(x, -34, 7, 34, '#fff', 1); q.R(-30, -20, 13, 20, '#247d78', 1); q.R(-60, -26, 10, 12, '#bdf0ff'); q.R(4, -26, 10, 12, '#bdf0ff');
      q.o(42, 0, 27, '#8ed06f', 6); q.S('#2fa47c', 'M22 0 V-22 Q22 -40 38 -42 Q40 -60 36 -78 Q32 -90 40 -96 Q54 -102 58 -90 Q58 -80 50 -78 Q54 -56 54 -42 Q66 -34 70 -14 Q60 -20 56 -16 V0 H46 V-12 H34 V0Z'); for (const [x, y] of [[36, -30], [46, -34], [44, -54], [30, -20], [54, -26]]) q.o(x, y, 3, '#f7d65c'); q.o(48, -90, 2.700, INK); q.o(49, -91, .9, '#fff'); q.l('M48 -83 Q53 -82 56 -86', INK, 2); q.l('M-12 -4', INK);
    },
    hospital(q) {
      q.R(-62, -48, 80, 48, '#ffd9e2', 3); q.R(-66, -54, 88, 8, '#ff9fb8', 3); for (const x of [-55, -39, -9, 5]) q.R(x, -40, 9, 11, '#bdf0ff'); q.R(-31, -23, 18, 23, '#ff8fb0', [3, 3, 0, 0]); q.l('M-22 -23 V0', '#fff', 2); q.r(-56, -20, 20, 4, '#fff', 2); q.r(-8, -20, 20, 4, '#fff', 2);
      q.S('#f0525a', 'M-22 -52 Q-50 -70 -42 -86 Q-32 -98 -22 -84 Q-12 -98 -2 -86 Q6 -70 -22 -52Z'); q.r(-25, -83, 6, 20, '#fff', 1); q.r(-32, -76, 20, 6, '#fff', 1);
      q.S('#b9793f', 'M28 -18 Q22 -44 44 -44 Q66 -44 60 -18 Q58 0 44 0 Q30 0 28 -18Z'); q.o(44, -18, 10, '#f0cf9c', 13); q.O(31, -72, 6, '#b9793f'); q.O(57, -72, 6, '#b9793f'); q.O(44, -58, 18, '#c98a4d', 16); q.o(44, -52, 7, '#f0cf9c', 5.500); q.face(44, -58, .75); q.o(44, -54, 2.200, INK, 1.600); q.s('#fff', 'M28 -66 Q44 -76 60 -66 L60 -70 Q44 -82 28 -70Z'); q.O(30, -3, 9, '#c98a4d', 7); q.O(58, -3, 9, '#c98a4d', 7); q.o(30, -2, 4, '#ff9fb2', 3); q.o(58, -2, 4, '#ff9fb2', 3);
    },
    market(q) {
      const stall = (x, c, f) => { q.R(x - 17, -14, 34, 14, '#d99a5b', 1); q.l(`M${x - 15} -14 V-34 M${x + 15} -14 V-34`, '#9a6a43', 3); for (let i = -2; i <= 2; i++) q.O(x + i * 6, -16, 4, f); awn(q, x - 21, -40, 42, 8, 5, c); };
      stall(-46, '#ff9f43', '#ff9f2e'); stall(46, '#ffd23f', '#a65bd0'); q.O(-46, -51, 9, '#ff9f2e', 8); q.s('#4fb85a', 'M-46 -58 q3 -8 10 -6 q-2 7 -10 6Z'); q.S('#ff5d7a', 'M46 -42 Q34 -54 40 -60 Q46 -64 52 -60 Q58 -54 46 -42Z'); q.s('#4fb85a', 'M38 -61 l8 4 l8 -4 l-8 -4Z');
      q.S('#3f9f4f', 'M-30 -46 A30 46 0 0 1 30 -46Z'); q.s('#fff', 'M-24 -46 A24 40 0 0 1 24 -46Z'); q.s('#ff5d5d', 'M-21 -46 A21 36 0 0 1 21 -46Z'); for (const [x, y] of [[-10, -54], [0, -52], [10, -54], [-5, -64], [6, -65], [0, -74]]) q.o(x, y, 1.700, INK, 2.600);
      q.R(-25, -40, 50, 40, '#fff3d6', 2); awn(q, -30, -46, 60, 11, 7, '#4fb85a'); q.R(-19, -14, 38, 14, '#4fb85a', 2); q.o(-10, -15, 6, '#ff5d5d', 5); q.o(1, -15, 5, '#ffd23f'); q.o(11, -15, 6, '#8ad977', 5);
    },
    plaza(q) {
      q.pine(-56, -4, 1.050); q.pine(56, -4, 1.050); q.l('M-28 -30 V-66 M28 -30 V-66', '#9a6a43', 5); q.R(-40, -84, 80, 22, '#ff7a6b', 4); q.r(-32, -78, 64, 3, 'rgba(255,255,255,.7)', 2); q.star(-20, -71, 5, '#fff'); q.star(0, -71, 6, '#ffd23f'); q.star(20, -71, 5, '#fff');
      q.o(0, -2, 52, '#f3c98a', 14); q.O(0, -6, 42, '#fff3e0', 13); q.o(0, -8, 36, '#5cc7ee', 9.500); q.o(-14, -8, 9, '#9fe3fa', 2.500); q.R(-6, -30, 12, 22, '#fff3e0', 2); q.O(0, -30, 21, '#fff3e0', 6); q.o(0, -32, 16, '#5cc7ee', 3.500); q.R(-3.500, -44, 7, 12, '#fff3e0', 2); q.O(0, -47, 5, '#ffd23f'); q.l('M0 -52 Q-10 -62 -17 -36 M0 -52 Q10 -62 17 -36 M-18 -30 Q-28 -34 -30 -12 M18 -30 Q28 -34 30 -12', '#8fdcf7', 3.500);
    },
    home(q) {
      q.tree(44, -6, 2.100, '#5cc062'); for (const [x, y] of [[34, -60], [50, -66], [58, -50], [42, -46]]) q.O(x, y, 3.500, '#f0525a'); q.R(30, -36, 28, 20, '#f2b765', 1); q.S('#3f9fb0', 'M26 -36 L44 -50 L62 -36Z'); q.r(39, -31, 10, 10, '#7a4a35', 4); q.l('M58 -18 Q62 -4 70 0', '#ff7aa2', 6);
      q.R(-54, -40, 66, 40, '#ffedcf', 2); q.R(0, -84, 11, 24, '#e8a06a', 1); q.S('#f0634f', 'M-62 -40 L-42 -74 H4 L22 -40Z'); q.l('M-50 -52 H14 M-46 -62 H8', '#d14a3c', 2); q.S('#fff', 'M-22 -44 Q-32 -51 -28 -57 Q-24 -60 -22 -56 Q-19 -60 -15 -57 Q-12 -51 -22 -44Z', 1.800); q.s('#ff5d7a', 'M-22 -46 Q-29 -51 -26.500 -55 Q-24 -57 -22 -53.500 Q-20 -57 -17 -55 Q-15 -51 -22 -46Z');
      q.R(-46, -30, 16, 15, '#bdf0ff', 2); q.l('M-38 -30 V-15 M-46 -22.500 h16', '#fff', 2); q.R(-10, -26, 15, 26, '#4fb0a0', [7, 7, 0, 0]); q.o(1, -12, 1.600, '#ffd23f'); for (const x of [-46, -40, -34]) { q.l(`M${x} 0 v-7`, '#4fb85a', 2); q.o(x, -8, 3, ['#ff7aa2', '#ffd23f', '#fff'][(x + 46) / 6]); } for (let i = 0; i < 6; i++) q.R(-66 + i * 5, -10, 4, 12, '#fff', 1);
    },
    robot(q) {
      q.R(-56, -46, 112, 46, '#23958d', 3); q.R(-60, -51, 120, 8, '#fff3d6', 3); for (const x of [-48, 40]) { q.R(x, -72, 10, 21, '#fff3d6', 2); q.r(x + 1, -66, 8, 5, '#f0634f'); } q.R(-46, -38, 38, 11, '#ff8a6b', 2); q.r(-40, -34, 26, 3, '#fff', 1); q.R(-44, -21, 18, 21, '#33478f', 1); awn(q, -48, -25, 26, 5, 5, '#f0525a');
      for (const [x, y, r, c] of [[18, -24, 13, '#ffd23f'], [39, -14, 9, '#ff7a59']]) { for (let i = 0; i < 8; i++) { q.g.save(); q.g.translate(x, y); q.g.rotate(i * Math.PI / 4); q.R(-2.500, -r - 3.500, 5, 6, c, 1); q.g.restore(); } q.O(x, y, r, c); q.o(x, y, r * .42, '#fff3d6'); }
      q.l('M-33 -72 h-7 M33 -72 h7', INK, 7); q.R(-31, -90, 62, 39, '#ffc53d', 12); q.R(-22, -83, 44, 25, '#26335f', 7); for (const x of [-10, 10]) { q.o(x, -72, 6, '#7ae0ff'); q.o(x + 1, -72, 2.500, '#26335f'); } q.l('M-5 -64 Q0 -60 5 -64', '#7ae0ff', 2.200); q.l('M0 -90 V-96', INK, 3); q.O(0, -98, 4, '#f0525a');
    },
    fire(q) {
      q.R(-30, -50, 92, 50, '#e8564f', 2); q.R(-33, -55, 98, 7, '#fff3d6', 2); q.R(-20, -45, 72, 12, '#ffd23f', 2); q.r(-10, -41, 52, 4, '#c23a36', 2); for (const x of [-24, 6]) { q.R(x, -28, 26, 28, '#8f2f36', 1); q.l(`M${x} -21 h26 M${x} -14 h26 M${x} -7 h26`, '#c8565a', 2); } q.R(38, -26, 18, 14, '#bdf0ff', 2);
      q.R(-60, -64, 28, 64, '#d94a45', 2); q.r(-59, -40, 26, 5, '#fff3d6'); q.R(-52, -20, 12, 20, '#bdf0ff', [6, 6, 0, 0]); q.R(-55, -58, 18, 12, '#fff', 2); q.t('114', -46, -51.500, 9, '#c23a36'); q.S('#f0403c', 'M-66 -68 Q-64 -96 -46 -96 Q-28 -96 -26 -68Z'); q.R(-71, -71, 50, 7, '#f0403c', 3); q.S('#ffd23f', 'M-46 -72 Q-56 -76 -51 -84 Q-46 -87 -46 -91 Q-36 -82 -39 -75 Q-41 -72 -46 -72Z', 1.800);
      q.R(20, -20, 46, 15, '#f0403c', 3); q.R(52, -28, 14, 12, '#bdf0ff', 3); q.l('M16 -36 L50 -24', '#ffd23f', 5); q.l('M20 -34.500 l2 4 M28 -32 l2 4 M36 -29 l2 4', INK, 2); q.r(21, -13, 44, 3, '#fff'); for (const x of [30, 56]) { q.O(x, -4, 6, '#39324f'); q.o(x, -4, 2.500, '#fff'); }
    },
    park(q) {
      q.l('M4 -50 L-14 0 M4 -50 L22 0', '#ff8fb0', 6); q.g.strokeStyle = INK; for (const [r, c, w] of [[42, INK, 7], [42, '#ffd23f', 3.500]]) q.l(`M${4 - r} -53 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, c, w); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); q.l(`M4 -53 L${4 + c * 42} ${-53 + s * 42}`, ['#ff8fb0', '#8fd3ff'][i % 2], 2.500); } for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = 4 + Math.cos(a) * 42, y = -53 + Math.sin(a) * 42; q.S(['#f0525a', '#ffd23f', '#4fb85a', '#4a9fe8'][i % 4], `M${x - 7} ${y} h14 q0 10 -7 10 q-7 0 -7 -10Z`, 2); }
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; q.l(`M${4 + Math.cos(a) * 13} ${-53 + Math.sin(a) * 13} L${4 + Math.cos(a) * 18} ${-53 + Math.sin(a) * 18}`, '#ff9f2e', 4); } q.O(4, -53, 13, '#ffd23f'); q.face(4, -55, .75); q.R(-18, -6, 44, 7, '#ff7a6b', 3);
      q.S('#ff9f43', 'M-62 -34 L-50 -50 L-38 -34Z'); q.R(-57, -34, 14, 34, '#8fd3ff', 2); q.l('M-45 -26 Q-34 -22 -28 0', INK, 10); q.l('M-45 -26 Q-34 -22 -28 0', '#ffd23f', 6); q.tree(56, 0, 1.150, '#ff9fc4');
    },
    garage(q) {
      q.R(-58, -44, 84, 44, '#3a78c9', 2); q.R(26, -52, 36, 52, '#fff1dc', 2); q.R(-62, -52, 90, 10, '#fff', 1); for (let i = 0; i < 11; i++) q.r(-60 + i * 8, -51 + (i % 2) * 4, 8, 4, INK); q.R(-44, -39, 56, 11, '#ffc53d', 2); q.r(-34, -35, 36, 3.500, INK, 1); for (const x of [-52, -14]) q.R(x, -25, 34, 25, '#33478f', 1);
      q.S('#ff6b5b', 'M-49 -4 V-11 L-45 -12 L-41 -20 H-29 L-25 -12 L-21 -11 V-4Z', 2); q.r(-40, -18, 10, 6, '#bdf0ff', 1); q.o(-43, -3, 3.500, INK); q.o(-27, -3, 3.500, INK); q.R(-10, -14, 14, 14, '#f0525a', 1); q.O(11, -6, 6, '#39324f'); q.o(11, -6, 2, '#cfd6e2'); q.R(36, -22, 14, 22, '#f0525a', 1); awn(q, 28, -30, 32, 5, 5, '#ff8a6b');
      const tyre = (x, y, r, c) => { for (let i = 0; i < 10; i++) { q.g.save(); q.g.translate(x, y); q.g.rotate(i * Math.PI / 5); q.r(-2.500, -r - 2.500, 5, 5, INK); q.g.restore(); } q.O(x, y, r, '#39324f'); q.o(x, y, r * .55, c); q.o(x, y, r * .2, '#fff'); }; tyre(-46, -65, 10, '#f0634f'); tyre(44, -68, 13, '#4fc0a5');
      q.g.save(); q.g.translate(-6, -72); q.g.rotate(.22); q.R(-5, -22, 10, 26, '#f0634f', 2); q.O(0, -25, 9, '#dfe5ee'); q.o(0, -25, 4, '#8a93a8'); q.S('#dfe5ee', 'M-16 6 A16 16 0 1 1 16 6 L10 20 L6 8 H-6 L-10 20Z'); q.face(0, 1, .75); q.g.restore();
    },
    post(q) {
      q.l('M-54 0 V-26 M-38 0 V-26', '#9a6a43', 4); q.R(-60, -48, 28, 22, '#e6b06c', 2); q.S('#4a80cf', 'M-65 -48 L-46 -62 L-27 -48Z'); for (const x of [-54, -41]) q.o(x + 2, -37, 4, '#5a3a22', 5);
      q.R(34, -30, 32, 30, '#ffe9c0', 2); awn(q, 30, -36, 40, 9, 5, '#5cc7ee'); q.R(38, -54, 24, 17, '#ff8fb0', 2); q.l('M50 -54 V-37 M38 -46 h24', '#fff', 3); q.S('#ff5d7a', 'M50 -54 q-10 -9 -9 -1Z M50 -54 q10 -9 9 -1Z', 2); q.R(40, -19, 20, 11, '#fff', 1); q.l('M40 -19 l10 6 l10 -6', INK, 1.800);
      q.S('#e23b3f', 'M-26 0 V-56 A27 32 0 0 1 28 -56 V0Z'); q.S('#8f2030', 'M-18 -40 V-58 A19 22 0 0 1 20 -58 V-40Z', 2); for (const [x, y, a] of [[-6, -48, -.3], [9, -50, .35], [1, -57, .05]]) { q.g.save(); q.g.translate(x, y); q.g.rotate(a); q.R(-9, -6, 18, 12, '#fffaf0', 1); q.l('M-9 -6 L0 1 L9 -6', INK, 1.600); q.g.restore(); } q.R(-22, -42, 46, 8, '#ffc53d', 2); q.R(-7, -24, 16, 24, '#33478f', [3, 3, 0, 0]); q.O(-16, -20, 5, '#bdf0ff'); q.O(18, -20, 5, '#bdf0ff');
      q.R(-20, -100, 42, 13, '#fff3d6', 3); q.t('✉', 1, -93, 12, '#e23b3f'); q.l('M28 -52 h8 V-72', INK, 3); q.S('#ffc53d', 'M36 -72 h14 v10 h-14Z', 2);
    },
    music(q) {
      q.S('#e23b4f', 'M-62 -14 V-40 A41 38 0 0 1 20 -40 V-14Z'); q.S('#8f2040', 'M-52 -14 V-38 A31 29 0 0 1 10 -38 V-14Z', 2); q.s('#ffd77a', 'M-52 -14 V-38 Q-40 -40 -44 -14Z M10 -14 V-38 Q-2 -40 2 -14Z'); for (const [r, c] of [[18, '#ff7a6b'], [14, '#ffd23f'], [10, '#7ed957'], [6, '#5cc7ee']]) q.s(c, `M${-21 - r} -18 a${r} ${r} 0 0 1 ${2 * r} 0Z`); q.R(-46, -88, 50, 14, '#6a53c0', 4); q.t('♪ ♫ ♪', -21, -81, 11, '#fff'); q.l('M-40 -74 V-68 M-2 -74 V-68', INK, 3);
      q.R(-66, -15, 90, 16, '#fff', 2); for (let i = 1; i < 10; i++) q.l(`M${-66 + i * 9} -15 V1`, INK, 1.500); for (const i of [1, 2, 4, 5, 6, 8, 9]) q.r(-68.500 + i * 9, -15, 5, 9, INK, 1);
      q.R(24, -14, 42, 15, '#f0525a', 3); q.r(25, -14, 40, 4, '#fff3d6'); q.l('M30 -9 l6 9 l6 -9 l6 9 l6 -9 l6 9', '#ffd23f', 2); q.R(41, -98, 8, 40, '#7a4a35', 1); q.R(38, -102, 14, 10, '#9a6a43', 2); q.S('#f2a03f', 'M45 -62 Q30 -62 32 -50 Q34 -45 30 -38 Q22 -14 45 -14 Q68 -14 60 -38 Q56 -45 58 -50 Q60 -62 45 -62Z'); q.o(45, -36, 7, '#5a3a22'); q.l('M43 -92 V-20 M47 -92 V-20', '#fff3d6', 1.200); q.face(45, -51, .7, 0); q.l('M37 -21 h16', INK, 3);
    },
    zoo(q) {
      q.tree(-22, -8, 1.900); q.l('M-68 -12 H-24 M-68 -4 H-24 M-66 2 V-18 M-52 2 V-18 M-38 2 V-18', '#a8683a', 3.500); q.S('#9fb0c8', 'M-64 -4 V-22 Q-62 -38 -46 -38 Q-36 -38 -33 -30 Q-24 -28 -26 -8 Q-28 -4 -30 -8 Q-31 -18 -35 -20 V-4 H-43 V-12 H-55 V-4Z'); q.O(-45, -28, 7, '#b9c8dc', 9); q.o(-34, -27, 1.800, INK);
      q.S('#dff3ff', 'M34 0 L42 -34 L50 -44 L58 -28 L68 0Z'); q.s('#5cc7ee', 'M34 0 Q50 -10 68 0Z'); q.O(50, -10, 6, '#33406b', 9); q.o(50, -8, 3.500, '#fff', 6); q.s('#ff9f2e', 'M48 -14 h4 l-2 3Z');
      for (const x of [-6, 2, 20, 27]) q.R(x, -26, 6, 26, '#ffc53d', 1); q.S('#ffc53d', 'M-8 -20 Q-10 -38 6 -40 H16 L24 -84 Q20 -90 26 -94 Q36 -98 46 -88 Q50 -82 42 -80 L36 -80 L35 -26 Q34 -18 26 -18 H0 Q-6 -16 -8 -20Z'); for (const [x, y, r] of [[2, -31, 4], [13, -27, 4.500], [24, -33, 4], [27, -47, 3.500], [30, -62, 3.500], [29, -75, 3]]) q.o(x, y, r, '#c9772e'); q.l('M27 -94 V-101 M34 -94 V-101', INK, 3); q.o(27, -101, 2.500, '#c9772e'); q.o(34, -101, 2.500, '#c9772e'); q.o(36, -88, 2.300, INK); q.l('M39 -82 q3 1 5 -2', INK, 1.800); q.R(-14, -18, 44, 11, '#2b9c7c', 3); q.r(-7, -14, 30, 3, '#fff', 1);
    },
    icecream(q) {
      q.R(-64, -36, 54, 36, '#fff3e4', 2); q.R(-68, -46, 62, 11, '#8a5236', 3); q.s('#8a5236', 'M-66 -37 q4 9 8 0 q4 7 8 0 q5 10 10 0 q4 7 8 0 q5 9 10 0 q4 7 8 0 v-4 h-52Z'); q.R(-58, -60, 42, 14, '#ff8fb0', 3); q.r(-51, -55, 28, 4, '#fff', 2); q.R(-58, -24, 26, 13, '#bdf0ff', 2); q.o(-52, -13, 4, '#ff8fb0'); q.o(-45, -13, 4, '#8a5236'); q.o(-38, -13, 4, '#a6e8cf'); q.R(-27, -24, 13, 24, '#ff8fb0', [3, 3, 0, 0]);
      q.R(24, -24, 44, 18, '#ff9fc4', 4); q.S('#fff', 'M26 -24 V-34 H50 V-24Z'); awn(q, 23, -40, 30, 4, 5, '#5cc7ee'); q.R(54, -22, 11, 8, '#bdf0ff', 2); for (const x of [34, 58]) { q.O(x, -4, 5.500, '#39324f'); q.o(x, -4, 2.300, '#fff'); }
      q.S('#e8a653', 'M-11 -40 H21 L5 2Z'); q.l('M-4 -40 L9 -8 M6 -40 L12 -18 M14 -40 L1 -8 M4 -40 L-3 -18', '#c17f2e', 1.800); q.l('M-11 -40 H21 L5 2Z'); q.O(5, -46, 20, '#ff8fb0', 14); q.face(5, -46, .85); q.O(5, -65, 16, '#a6ecd4', 12); q.O(5, -80, 11, '#fff3d6', 10); q.s('#8a5236', 'M-6 -80 Q-4 -92 5 -92 Q14 -92 16 -80 q-3 5 -6 0 q-3 6 -6 0 q-4 5 -10 0Z'); q.O(5, -95, 5, '#f0403c'); q.l('M5 -99 q2 -5 7 -5', INK, 2);
    },
    train(q) {
      q.R(-18, -52, 80, 40, '#ffe3a1', 2); q.S('#23857a', 'M-24 -52 L-14 -70 H58 L68 -52Z'); q.S('#fff3d6', 'M8 -52 L22 -72 L36 -52Z', 2); q.o(22, -59, 4, '#ffc53d'); q.R(-54, -72, 28, 60, '#f0986a', 2); q.R(-58, -78, 36, 7, '#fff3d6', 2); q.S('#3f9fb0', 'M-60 -78 L-40 -99 L-20 -78Z'); q.O(-40, -58, 10, '#fff'); q.l('M-40 -58 V-65 M-40 -58 H-34', INK, 2.200);
      q.l('M-68 1 H68', '#8a5a34', 4); for (let i = 0; i < 12; i++) q.l(`M${-64 + i * 11.500} -1 v5`, '#8a5a34', 4); q.R(-66, -24, 34, 18, '#33a08f', 2); awn(q, -68, -34, 38, 5, 6, '#f0525a'); q.o(-56, -26, 4, '#ffcf9f'); q.o(-43, -26, 4, '#d99a6b'); q.l('M-32 -10 h8', INK, 3);
      q.R(-24, -42, 26, 34, '#f0525a', 2); q.R(-28, -47, 34, 6, '#33478f', 2); q.R(-18, -36, 14, 12, '#bdf0ff', 2); q.R(2, -30, 44, 22, '#f0525a', 4); q.r(12, -30, 4, 22, '#ffd23f'); q.r(24, -30, 4, 22, '#ffd23f'); q.O(48, -19, 11, '#33478f'); q.face(48, -20, .6, 0); q.O(48, -20, 0, '#fff'); q.S('#33478f', 'M34 -30 V-42 H30 L32 -48 H46 L48 -42 H44 V-30Z'); q.O(18, -32, 5, '#ffd23f', 4); q.o(46, -57, 6, '#fff'); q.o(55, -66, 7.500, '#fff'); q.o(64, -78, 6, '#fff'); q.S('#ffd23f', 'M54 -8 L66 -1 H50Z', 2); for (const [x, r] of [[-56, 4.500], [-42, 4.500], [-15, 7], [2, 7], [20, 5], [36, 5]]) { q.O(x, 1 - r, r, '#ffc53d'); q.o(x, 1 - r, r * .35, INK); }
    },
    build(q) {
      q.l('M50 0 V-88', INK, 10); q.l('M50 0 V-88', '#ffc53d', 6); q.l('M47 -10 l6 -8 l-6 -8 l6 -8 l-6 -8 l6 -8 l-6 -8 l6 -8 l-6 -8 l6 -8', '#d98a12', 1.800); q.R(2, -94, 66, 8, '#ffc53d', 2); q.R(42, -88, 16, 13, '#ff7a59', 2); q.l('M10 -86 V-70', INK, 2);
      const cube = (x, y, c, t) => { q.R(x, y - 21, 21, 21, c, 3); q.r(x + 3, y - 18.500, 15, 3, 'rgba(255,255,255,.4)', 2); if (t) q.t(t, x + 10.500, y - 9, 14, '#fff'); };
      cube(-62, 0, '#4fb85a', '1'); cube(-41, 0, '#ff8a5c'); cube(-20, 0, '#4a9fe8', '2'); cube(1, 0, '#ffc53d', '3'); cube(-51, -21, '#a65bd0', '4'); cube(-30, -21, '#ffc53d'); cube(-9, -21, '#ff7aa2', '5'); cube(-41, -42, '#4a9fe8', '6'); cube(-20, -42, '#f0525a'); cube(-30, -63, '#4fb85a', '7'); q.star(-19.500, -31, 7, '#fff'); q.star(-9.500, -52, 7, '#fff'); q.r(-36, -13, 11, 13, '#33478f', [5, 5, 0, 0]); q.l('M-19 -84 V-99', INK, 2.500); q.S('#f0403c', 'M-19 -99 l14 5 l-14 5Z', 2);
      q.R(1, -70, 18, 17, '#b58cf0', 3); q.face(10, -62, .65, 0); q.S('#33a08f', 'M28 -6 V-18 H48 L51 -6Z', 2); q.R(51, -18, 14, 12, '#ff8a5c', 3); q.r(55, -15, 8, 5, '#bdf0ff', 1); q.O(36, -4, 5, '#39324f'); q.O(58, -4, 5, '#39324f');
    },
    art(q) {
      for (const [r, c] of [[22, '#f0525a'], [18, '#ff9f2e'], [14, '#ffd23f'], [10, '#4fb85a'], [6, '#4a9fe8']]) q.s(c, `M${-48 - r} 0 a${r} ${r * 1.150} 0 0 1 ${2 * r} 0Z`); q.l('M-70 0 a22 25.300 0 0 1 44 0', INK, 2.300); q.R(-30, -36, 66, 36, '#fff1dc', 2); const c = ['#f0525a', '#ff9f2e', '#ffd23f', '#4fb85a', '#4a9fe8', '#a65bd0']; for (let i = 0; i < 6; i++) q.s(c[i], `M${-36 + i * 13} -44 h13 v9 a6.500 5 0 0 1 -13 0Z`); q.l('M-36 -35 V-44 H42 V-35', INK, 2.300); q.R(-5, -22, 15, 22, '#4a80cf', [3, 3, 0, 0]); q.R(-24, -23, 14, 13, '#fff', 1); q.o(-17, -16, 4, '#ff7aa2'); q.R(16, -23, 14, 13, '#fff', 1); q.s('#4fb85a', 'M17 -11 l6 -8 l6 8Z');
      q.S('#dca05c', 'M2 -98 Q40 -98 40 -70 Q40 -46 14 -46 Q4 -46 6 -54 Q8 -62 -2 -60 Q-34 -52 -34 -74 Q-32 -98 2 -98Z'); for (const [x, y, k] of [[-22, -78, 0], [-12, -89, 1], [4, -91, 2], [20, -88, 3], [31, -76, 4], [28, -60, 5]]) q.O(x, y, 5, c[k]); q.face(4, -74, .95); q.l('M34 -88 L58 -102', '#ffc53d', 5); q.S('#f0525a', 'M36 -90 L28 -82 Q36 -80 40 -84Z', 2);
      q.S('#5cc7ee', 'M44 -20 H68 L64 2 H48Z'); q.o(56, -20, 12, '#ff7aa2', 3.500); q.l('M44 -20 q0 6 4 6 q3 0 3 6 q3 3 4 -4 q4 -4 6 0 q4 0 4 -8', '#ff7aa2', 3); q.l('M68 -48 V-56 H56 V-30', INK, 9); q.l('M68 -48 V-56 H56 V-30', '#ffc53d', 5);
    },
  };
  // ---------- tám vùng ngoài: tranh chính của vùng, cùng khổ với tranh khu, vẽ to gấp đôi
  const ARTV = {
    vinh(q) {
      q.o(48, -84, 13, 'rgba(255,240,150,.7)'); q.O(48, -84, 9, '#ffd23f'); q.S('#fff', 'M4 -26 V-96 Q48 -66 50 -26Z'); q.s('#ff8fb0', 'M5 -44 V-60 L40 -60 Q46 -52 48 -44Z'); q.l('M4 -26 V-96 Q48 -66 50 -26Z'); q.S('#ff8a6b', 'M-4 -26 V-82 Q-36 -58 -40 -26Z'); q.l('M0 -18 V-99', INK, 4); q.S('#4a80cf', 'M0 -100 l16 5 l-16 5Z', 2);
      q.S('#c9803f', 'M-52 -24 H56 Q50 2 26 2 H-24 Q-46 0 -52 -24Z'); q.s('#fff3d6', 'M-51 -24 H55 L54 -18 H-50Z'); q.l('M-52 -24 H56 Q50 2 26 2 H-24 Q-46 0 -52 -24Z'); q.face(30, -10, .85);
      q.s('#2f9fd6', 'M-66 6 V-3 Q-58 -11 -50 -3 T-34 -3 T-18 -3 T-2 -3 T14 -3 T30 -3 T46 -3 T62 -3 V6Z'); q.l('M-66 -3 Q-58 -11 -50 -3 T-34 -3 T-18 -3 T-2 -3 T14 -3 T30 -3 T46 -3 T62 -3', '#fff', 3);
    },
    dao(q) {
      q.O(0, -2, 65, '#f7e2ab', 11); q.palm(-44, -4, 1.75); q.palm(44, -8, 1.45); q.S('#a35f2e', 'M-30 -42 Q-32 -74 0 -74 Q32 -74 30 -42Z'); q.s('#7a4322', 'M-23 -42 Q-24 -66 0 -66 Q24 -66 23 -42Z');
      q.S('#ffd23f', 'M-26 -28 Q-22 -46 -10 -44 Q-2 -56 8 -45 Q22 -48 26 -28Z'); for (const [x, y, c] of [[-14, -38, '#ff5d7a'], [2, -45, '#5cc7ee'], [15, -38, '#7ed957']]) q.S(c, `M${x} ${y - 6} l6 6 l-6 7 l-6 -7Z`, 1.8); q.R(-32, -32, 64, 32, '#c47a3d', 4); for (const x of [-26, 19]) q.R(x, -32, 7, 32, '#ffc53d', 1); q.R(-7, -36, 14, 12, '#ffc53d', 3); q.o(0, -31, 2.4, INK); q.face(0, -14, 1);
      q.l('M42 2 l12 9 M54 2 l-12 9', '#e23b3f', 5); q.O(-50, 4, 6, '#ff7a6b', 4.5); q.o(-52, 2, 1.2, INK); q.o(-48, 2, 1.2, INK);
    },
    khunglong(q) {
      q.S('#b5764f', 'M4 0 L30 -66 H48 L70 0Z'); q.s('#8f5638', 'M50 -58 L70 0 H52Z'); q.S('#ff7a3d', 'M28 -62 L30 -66 H48 L52 -54 Q47 -44 44 -54 Q41 -34 37 -52 Q33 -44 28 -62Z', 2); for (const [x, y, r] of [[39, -76, 8], [48, -86, 9], [38, -95, 7]]) q.o(x, y, r, '#fff');
      q.S('#6cc46a', 'M18 -44 Q46 -36 62 -4 Q36 -10 14 -14Z'); for (const x of [-26, -12, 6, 18]) q.R(x, -20, 12, 20, x === -12 || x === 6 ? '#54a955' : '#6cc46a', [2, 2, 5, 5]); q.S('#6cc46a', 'M-32 -26 Q-46 -50 -46 -80 H-28 Q-28 -60 -6 -46Z'); q.O(-2, -31, 31, '#6cc46a', 19); q.s('#6cc46a', 'M-30 -30 Q-42 -52 -43 -76 H-31 Q-28 -58 -4 -44 V-20Z M14 -40 Q34 -34 44 -22 L12 -18Z'); q.o(-4, -20, 22, '#d9f3a6', 7);
      q.O(-42, -84, 18, '#6cc46a', 13); q.s('#6cc46a', 'M-44 -78 h12 v10 h-12Z'); q.face(-44, -86, .95); for (const [x, y, r] of [[2, -42, 4], [14, -36, 3.5], [-10, -40, 3], [-36, -62, 3], [-33, -52, 3], [32, -25, 3]]) q.o(x, y, r, '#f7d65c');
    },
    tuyet(q) {
      q.S('#9db9e6', 'M8 0 L40 -66 L72 0Z'); q.s('#fff', 'M26 -38 L40 -66 L54 -38 l-7 7 l-7 -7 l-7 7Z'); q.S('#7fa2d8', 'M-72 0 L-22 -98 L30 0Z'); q.s('#6a8dc6', 'M-22 -98 L30 0 H4Z'); q.S('#fff', 'M-42 -59 L-22 -98 L-2 -59 l-7 9 l-7 -8 l-6 9 l-6 -9 l-7 8Z', 2); q.pine(-54, 2, .95); q.pine(-30, 2, .7); q.s('#fff', 'M-72 6 Q-40 -10 0 -2 T72 -2 V8 H-72Z');
      q.l('M20 -26 L6 -38 M52 -26 L66 -38', '#8a5a34', 4); q.O(36, -14, 20, '#fff', 17); q.O(36, -42, 14, '#fff', 13); q.face(36, -45, .85); q.S('#ff8a2b', 'M34 -41 L52 -38 L34 -36Z', 1.6); q.R(22, -33, 28, 7, '#f0525a', 3); q.R(24, -31, 7, 17, '#f0525a', 2); q.o(36, -18, 2.2, INK); q.o(36, -9, 2.2, INK); q.R(22, -58, 28, 5, '#33478f', 2); q.R(27, -72, 18, 15, '#33478f', 2); q.r(28, -62, 16, 4, '#ffd23f');
    },
    lang(q) {
      q.l('M-60 0 Q-58 -40 -56 -74', INK, 7); q.l('M-60 0 Q-58 -40 -56 -74', '#a98a5c', 4); for (const d of ['M-56 -74 Q-72 -90 -78 -70 Q-66 -78 -56 -74Z', 'M-56 -74 Q-40 -92 -32 -72 Q-44 -80 -56 -74Z', 'M-56 -74 Q-66 -98 -52 -99 Q-46 -88 -56 -74Z']) q.S('#4fb85a', d, 2); q.o(-59, -70, 3, '#ff9f2e'); q.o(-53, -69, 3, '#ff9f2e');
      q.R(-36, -36, 66, 36, '#ffe9c0', 1); q.S('#d9643f', 'M-50 -36 Q-38 -42 -32 -66 H26 Q32 -42 44 -36Z'); q.l('M-40 -44 H34 M-35 -54 H29', '#b34a2b', 2); q.S('#b34a2b', 'M-37 -66 q3 -9 -2 -10 h72 q-5 1 -2 10Z', 2); q.R(-12, -26, 18, 26, '#a8683a', 1); q.l('M-3 -26 V0', INK, 2); for (const x of [-30, 12]) { q.R(x, -26, 13, 13, '#bdf0ff', 1); q.l(`M${x + 6.5} -26 v13`, INK, 1.6); } q.O(-17, -31, 3.5, '#f0403c', 4.5); q.O(11, -31, 3.5, '#f0403c', 4.5);
      q.S('#f2c24b', 'M44 0 Q42 -34 58 -46 Q74 -34 72 0Z'); q.l('M50 -4 L54 -26 M58 -4 V-34 M66 -4 L62 -26', '#c98f22', 2);
      q.S('#737a90', 'M-60 2 V-16 Q-60 -26 -46 -26 H-34 Q-24 -26 -24 -14 V2 H-31 V-7 H-52 V2Z'); q.O(-60, -24, 11, '#858ca3', 10); q.l('M-68 -31 Q-80 -34 -76 -44 M-52 -31 Q-40 -34 -44 -44', INK, 6); q.l('M-68 -31 Q-80 -34 -76 -44 M-52 -31 Q-40 -34 -44 -44', '#e8e2d0', 3); q.face(-60, -26, .62); q.o(-60, -19, 5, '#c9b7b7', 3);
    },
    rung(q) {
      for (const [x, k] of [[-56, 1.3], [56, 1.45]]) q.tree(x, 0, k, '#3f9f4f'); q.S('#9a6a43', 'M-36 2 Q-22 -10 -21 -48 H21 Q22 -10 36 2 Q20 -2 12 2 Q0 -3 -12 2 Q-20 -2 -36 2Z'); q.l('M-14 -12 Q-16 -30 -14 -42 M15 -10 Q17 -28 14 -42', '#7a4f2f', 2);
      for (const [x, y, r] of [[-30, -56, 21], [30, -56, 21], [-17, -76, 21], [18, -76, 21], [0, -62, 25]]) q.O(x, y, r, '#4fb85a'); for (const [x, y, r] of [[-30, -56, 19.5], [30, -56, 19.5], [-17, -76, 19.5], [18, -76, 19.5], [0, -62, 25]]) q.o(x, y, r, '#4fb85a'); for (const [x, y] of [[-26, -66], [10, -86], [26, -62], [-8, -80]]) q.o(x, y, 7, 'rgba(255,255,255,.28)', 5); for (const [x, y] of [[-34, -48], [-6, -90], [33, -72], [38, -48]]) q.O(x, y, 3.5, '#f0525a');
      q.face(0, -34, 1.15); q.R(-8, -20, 16, 21, '#ffc53d', [8, 8, 0, 0]); q.o(4, -9, 1.7, INK); for (const [x, y, k] of [[-44, 4, 1], [42, 5, 1.15]]) q.at(x, y, k, () => { q.R(-4, -10, 8, 10, '#fff3d6', 2); q.S('#f0403c', 'M-12 -9 A12 12 0 0 1 12 -9Z'); q.o(-4, -14, 2.2, '#fff'); q.o(5, -13, 2, '#fff'); });
    },
    thac(q) {
      q.S('#a39a94', 'M-66 0 L-60 -60 Q-58 -82 -36 -82 H36 Q58 -82 60 -60 L66 0Z'); q.l('M-46 -20 l10 -8 M-50 -46 l12 -4 M48 -22 l-10 -8 M50 -48 l-12 -4', '#7d746f', 3); q.S('#6cc46a', 'M-64 -62 Q-62 -90 -36 -90 H36 Q62 -90 64 -62 q-6 8 -12 0 q-6 7 -12 -1 q-6 8 -12 -4 H-28 q-6 12 -12 4 q-6 8 -12 1 q-6 8 -12 0Z'); q.pine(-46, -84, .5); q.pine(48, -84, .55);
      q.S('#4db9ec', 'M-26 -90 H26 L32 -4 H-32Z'); q.l('M-16 -84 L-19 -14 M-5 -88 L-6 -30 M7 -86 L9 -10 M17 -84 L21 -34', '#dff6ff', 4); q.O(0, 0, 64, '#5cc7ee', 13); for (const [x, y, r] of [[-26, -6, 9], [-12, -9, 10], [3, -8, 11], [18, -9, 10], [30, -5, 8]]) q.o(x, y, r, '#fff', r * .7);
      for (const [r, c] of [[44, '#f0525a'], [39, '#ff9f2e'], [34, '#ffd23f'], [29, '#4fb85a'], [24, '#4a9fe8']]) q.l(`M${18 - r} -6 a${r} ${r} 0 0 1 ${2 * r} 0`, c, 5); q.face(0, -58, 1.15);
      q.S('#ffd23f', 'M-52 2 Q-50 -8 -40 -6 L-34 -8 Q-30 2 -40 5 Q-50 6 -52 2Z', 2); q.O(-49, -9, 6, '#ffd23f'); q.s('#ff8a2b', 'M-54 -9 l-7 2 l7 2Z'); q.o(-50, -10, 1.4, INK);
    },
    thaonguyen(q) {
      q.S('#8a5a34', 'M24 0 Q32 -34 20 -58 L27 -60 Q34 -48 36 -40 Q42 -52 52 -58 L56 -54 Q42 -36 42 0Z'); q.O(38, -66, 34, '#6fae3f', 11); q.O(18, -58, 20, '#7fbf4a', 7); q.O(56, -57, 18, '#7fbf4a', 7);
      for (const x of [-34, -26, -8, -1]) q.R(x, -26, 6, 26, '#ffc53d', 1); q.S('#ffc53d', 'M-36 -20 Q-38 -40 -20 -42 H-12 L-4 -80 Q-8 -88 -2 -93 Q10 -99 20 -88 Q24 -80 15 -78 L8 -78 L6 -26 Q4 -17 -4 -17 H-28 Q-34 -16 -36 -20Z'); for (const [x, y, r] of [[-26, -32, 4.5], [-14, -28, 4.5], [-4, -36, 4.5], [0, -50, 4], [3, -64, 3.5], [-18, -38, 3]]) q.o(x, y, r, '#c9772e'); q.l('M0 -92 V-100 M8 -93 V-100', INK, 3); q.o(0, -100, 2.7, '#c9772e'); q.o(8, -100, 2.7, '#c9772e'); q.o(8, -87, 2.6, INK); q.o(9, -88, .9, '#fff'); q.l('M12 -81 q4 1 6 -3', INK, 2);
      q.O(-50, -10, 15, '#f2b04a', 11); q.l('M-37 -10 Q-26 -14 -30 -24', '#f2b04a', 4); q.O(-56, -24, 17, '#c9682b', 16); q.O(-56, -23, 11.5, '#ffc66b', 11); q.face(-56, -25, .72); q.R(-62, -5, 7, 7, '#f2b04a', 3); q.R(-48, -5, 7, 7, '#f2b04a', 3);
      q.S('#93a3bd', 'M6 0 V-14 Q8 -27 24 -27 Q38 -27 40 -16 Q50 -16 49 -2 H45 Q45 -10 39 -9 V0 H31 V-6 H15 V0Z'); q.O(30, -19, 7, '#b1bfd4', 8); q.o(39, -18, 1.8, INK);
      for (const x of [-68, 62, -14]) q.l(`M${x} 3 l-3 -9 M${x + 3} 3 v-11 M${x + 6} 3 l3 -9`, '#a98a2c', 2.5);
    },
  };
  const TAM = { vinh: [0, 243, 2.35], lang: [0, -201, 2.3], khunglong: [223, 34, 2.3], thac: [-223, 34, 2.2], tuyet: [221, -170, 2.3], dao: [219, 244, 2.3], rung: [-221, -170, 2.3], thaonguyen: [-219, 244, 2.3] };   // chân tranh chính: toạ độ thành phố, cỡ
  // cảnh phụ rải khắp vùng, toạ độ thành phố, tránh đường. u(x, z, cỡ, hàm vẽ)
  const thuyen = (q, c) => { q.S('#fff', 'M2 -4 V-52 Q28 -30 30 -4Z'); q.S(c, 'M-4 -4 V-42 Q-22 -24 -24 -4Z'); q.S('#c9803f', 'M-32 0 H36 Q30 18 14 18 H-14 Q-28 16 -32 0Z'); q.l('M-40 22 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0', '#fff', 3.5); };
  const cavoi = q => { q.S('#4a9fe8', 'M-34 6 Q-34 -20 -2 -20 Q26 -20 30 0 Q38 -4 36 -16 Q44 -20 48 -12 Q52 0 36 8 Q28 18 0 18 Q-34 18 -34 6Z'); q.face(-14, -2, .9); q.l('M-6 -22 Q-8 -36 -18 -34 M-6 -22 Q-4 -36 6 -34', '#fff', 4); q.l('M-46 20 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0 t16 0', '#fff', 3.5); };
  const du = (q, c) => { q.o(0, 2, 30, 'rgba(43,33,64,.15)', 7); q.l('M0 0 V-40', INK, 4); q.S(c, 'M-28 -34 A28 24 0 0 1 28 -34Z'); q.s('#fff', 'M-9 -34 Q-8 -52 0 -58 Q8 -52 9 -34Z'); q.R(14, -6, 26, 7, '#ffd23f', 3); };
  const caheo = q => { q.S('#6f9fe0', 'M-34 4 Q-30 -34 8 -36 Q14 -48 22 -46 L20 -33 Q38 -26 48 -8 Q36 -10 32 -8 Q10 -18 -10 -4 Q-18 6 -34 4Z'); q.o(34, -18, 2.6, INK); q.o(28, -13, 3.5, '#ff9fb2', 2.4); q.l('M-44 10 q9 -8 18 0 t18 0 t18 0 t18 0 t18 0', '#fff', 4); };
  const cua = q => { q.l('M-14 0 l-8 6 M14 0 l8 6 M-12 4 l-5 7 M12 4 l5 7', INK, 3); q.O(-20, -14, 6, '#ff6b5b', 5); q.O(20, -14, 6, '#ff6b5b', 5); q.O(0, -2, 17, '#ff6b5b', 11); q.face(0, -5, .85); };
  const lau = q => { q.R(-26, -22, 52, 22, '#f4c26b'); for (const x of [-34, 20]) { q.R(x, -34, 14, 34, '#f7cd80'); q.S('#ee9f4d', `M${x - 2} -34 l9 -15 l9 15Z`); } q.R(-8, -40, 16, 20, '#f7cd80'); q.S('#ee9f4d', 'M-11 -40 l11 -17 l11 17Z'); q.r(-6, -13, 12, 13, '#a8683a', [6, 6, 0, 0]); };
  const trung = q => { q.o(0, 0, 30, '#c9a06a', 8); for (const [x, c] of [[-14, '#8fd3ff'], [14, '#ffb0c8'], [0, '#fff3d6']]) { q.O(x, -11, 9, c, 13); q.o(x - 2, -15, 2.5, 'rgba(255,255,255,.7)'); q.o(x + 3, -8, 2.2, 'rgba(43,33,64,.2)'); } };
  const bao = q => { q.S('#ff9f5b', 'M12 -20 Q36 -20 44 -2 Q24 -8 8 -6Z'); q.S('#ff9f5b', 'M-16 0 V-26 Q-18 -56 2 -58 Q22 -58 20 -38 Q18 -30 14 -28 Q22 -14 16 0 H4 V-7 H-4 V0Z'); q.o(-1, -14, 8, '#ffe3a1', 9); q.face(3, -44, .85); q.l('M-14 -24 l-8 5 M16 -24 l7 5', INK, 4); for (const y of [-50, -38, -26]) q.s('#e2602f', `M-15 ${y} l-8 -3 l7 -6Z`); };
  const duongxi = (q, c) => { for (const d of ['M0 0 Q-20 -6 -26 -26 Q-6 -22 0 0Z', 'M0 0 Q20 -6 26 -26 Q6 -22 0 0Z', 'M0 0 Q-12 -20 0 -40 Q12 -20 0 0Z']) q.S(c, d, 2); };
  const nhatuyet = q => { q.S('#fff', 'M-34 0 A34 32 0 0 1 34 0Z'); q.l('M-31 -12 H31 M-22 -23 H22 M-12 -12 V0 M12 -12 V-23 M0 -23 V-32 M-14 -23 V-12', '#a8c8ea', 2.4); q.R(-11, -18, 22, 18, '#dfeeff', [10, 10, 0, 0]); q.r(-7, -13, 14, 13, '#33478f', [7, 7, 0, 0]); };
  const canhcut = q => { q.O(0, -16, 12, '#33406b', 17); q.o(0, -13, 8, '#fff', 12); q.face(0, -21, .6); q.s('#ff9f2e', 'M-3 -18 h6 l-3 4Z'); q.O(-5, 1, 5, '#ff9f2e', 2.6); q.O(5, 1, 5, '#ff9f2e', 2.6); };
  const thongtuyet = q => { q.pine(0, 0, 1); q.s('#fff', 'M0 -40 L6 -28 Q0 -24 -6 -28Z M0 -28 L11 -13 Q4 -17 0 -12 Q-4 -17 -11 -13Z'); };
  const ruong = (q, w, h) => { q.R(-w / 2, -h / 2, w, h, '#7fcbe0', 8); for (let y = -h / 2 + 12; y < h / 2 - 4; y += 15) for (let x = -w / 2 + 12; x < w / 2 - 6; x += 15) q.l(`M${x} ${y + 5} l-4 -9 M${x} ${y + 5} v-11 M${x} ${y + 5} l4 -9`, '#3f9f4f', 2.4); };
  const nong = q => { q.S('#4a80cf', 'M-13 0 L-9 -28 H9 L13 0Z'); q.l('M-9 -22 L-20 -10 M9 -22 L20 -14', INK, 5); q.O(0, -34, 9, '#ffd9b3'); q.face(0, -33, .6); q.S('#f2d79a', 'M-19 -38 L0 -56 L19 -38Z'); };
  const nam = q => { q.R(-7, -20, 14, 20, '#fff3d6', 4); q.face(0, -9, .55); q.S('#f0403c', 'M-24 -18 A24 24 0 0 1 24 -18Z'); for (const [x, y] of [[-12, -26], [3, -34], [13, -24]]) q.o(x, y, 3.4, '#fff'); };
  const cu = q => { q.O(0, -18, 15, '#a9764a', 19); q.o(0, -12, 9, '#f0cf9c', 11); for (const s of [-1, 1]) { q.O(s * 6, -25, 6.5, '#fff'); q.o(s * 6, -25, 3, INK); q.S('#a9764a', `M${s * 14} -32 l${s * 2} -11 l${s * -11} 6Z`, 2); } q.s('#ff9f2e', 'M-3 -20 h6 l-3 5Z'); };
  const xuong = q => { q.S('#ff8a5c', 'M-42 -6 Q0 6 42 -6 Q32 14 0 14 Q-32 14 -42 -6Z'); q.l('M-8 -10 L22 14', '#8a5a34', 4); q.l('M-50 18 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0', '#fff', 3.5); };
  const sen = q => { q.O(-4, 0, 20, '#4fb06a', 7); for (const d of ['M0 -2 Q-18 -8 -14 -22 Q-4 -18 0 -2Z', 'M0 -2 Q18 -8 14 -22 Q4 -18 0 -2Z', 'M0 -2 Q-9 -16 0 -28 Q9 -16 0 -2Z']) q.S('#ff9fc4', d, 2); };
  const keo = q => { q.S('#8a5a34', 'M-5 0 Q-2 -20 -8 -30 L-3 -32 L1 -24 L7 -33 L12 -30 Q5 -16 6 0Z', 2); q.O(1, -38, 30, '#7fbf4a', 9); q.O(-12, -33, 14, '#6fae3f', 5); };
  const ngua = q => { for (const x of [-16, -9, 6, 13]) q.R(x, -15, 5, 15, '#fff', 1); q.S('#fff', 'M-20 -12 Q-22 -28 -8 -28 H8 L18 -44 Q24 -50 34 -40 Q34 -34 25 -34 L18 -14 Q16 -10 10 -10 H-14 Q-19 -10 -20 -12Z'); q.l('M-12 -27 l3 14 M-3 -27 l2 15 M6 -27 l2 14 M14 -36 l7 5', INK, 3.4); q.l('M10 -30 L20 -46', INK, 5); q.o(26, -41, 1.8, INK); };
  const PHU = {
    vinh(u, q) {
      const bo = `M${X(-128)} ${Y(264)} C${X(-116)} ${Y(226)} ${X(-60)} ${Y(228)} ${X(0)} ${Y(231)} S${X(116)} ${Y(226)} ${X(128)} ${Y(264)}`; q.l(bo, '#fdeec4', 20); q.s('#74cdf0', bo + 'Z'); q.l(bo, '#fff', 6); u(-92, 172, 1.25, () => du(q, '#ff7aa2')); u(-38, 158, 1.1, () => du(q, '#4aa8e8')); u(4, 176, 1.5, () => lau(q)); u(44, 156, 1.1, () => du(q, '#ff9f43')); u(100, 174, 1.35, () => cua(q)); u(-60, 178, 1, () => cua(q)); u(-116, 178, 1.5, () => q.palm(0, 0, 1)); u(116, 150, 1.4, () => q.palm(0, 0, 1)); u(20, 146, .8, () => q.star(0, 0, 16, '#ff9f43', 1));
      u(-88, 246, 1.35, () => caheo(q)); u(-56, 226, 1.3, () => q.palm(0, 0, 1)); u(76, 226, 1.4, () => q.palm(0, 0, 1)); u(94, 246, 1.25, () => cavoi(q));
    },
    dao(u, q) {
      u(150, 160, 1.7, () => q.palm(0, 0, 1)); u(170, 176, 1.2, () => cua(q)); u(140, 180, 1.2, () => q.palm(0, 0, 1)); u(222, 160, 1.7, () => { q.S('#8a5a34', 'M-34 0 Q-30 20 0 20 Q30 20 36 -4 L20 -2 V-34 H14 V-2 H-34Z'); q.S('#fff', 'M16 -52 Q-14 -46 -16 -16 H16Z'); q.o(4, -30, 6, INK, 5.5); q.r(1, -26, 6, 4, INK, 1); q.o(2, -31, 1.6, '#fff'); q.o(6, -31, 1.6, '#fff'); q.S('#f0403c', 'M16 -62 l14 5 l-14 5Z', 2); }); u(244, 140, 1.3, () => q.palm(0, 0, 1));
      u(150, 246, 1.7, () => q.palm(0, 0, 1)); u(172, 222, 1.15, () => lau(q)); u(140, 218, 1, () => q.l('M-14 -9 L14 9 M14 -9 L-14 9', '#e23b3f', 9)); q.g.setLineDash([12, 12]); q.l(`M${X(144)} ${Y(222)} Q${X(158)} ${Y(242)} ${X(190)} ${Y(238)}`, '#c98a4d', 5); q.g.setLineDash([]);
    },
    khunglong(u, q) {
      u(142, -28, 1.15, () => trung(q)); u(168, 8, 1.35, () => bao(q)); u(140, 44, 1.3, () => duongxi(q, '#4fb85a')); u(158, 108, 1.5, () => trung(q)); u(142, -96, 1.4, () => duongxi(q, '#4fb85a')); u(168, -100, 1.35, () => q.palm(0, 0, 1)); u(170, 52, 1.2, () => q.palm(0, 0, 1)); u(150, -48, 1.1, () => q.palm(0, 0, 1));
      u(226, -70, 1.7, () => bao(q)); u(212, -100, 1.3, () => duongxi(q, '#3f9f5c')); u(246, -98, 1.5, () => q.palm(0, 0, 1)); u(208, -50, 1, () => trung(q)); u(222, 100, 1.45, () => { q.S('#5cb6e0', 'M20 -20 Q42 -18 50 0 Q32 -8 12 -6Z'); for (const x of [-20, -10, 6, 14]) q.R(x, -12, 8, 12, '#5cb6e0', 2); q.O(-1, -20, 25, '#5cb6e0', 14); for (let i = 0; i < 5; i++) q.S('#ff9f43', `M${-20 + i * 8} ${-31 - (i === 2 ? 3 : 0)} l5 -13 l6 13Z`, 2); q.O(-28, -18, 12, '#5cb6e0', 10); q.face(-28, -20, .7); }); u(248, 66, 1.4, () => q.palm(0, 0, 1)); u(210, 62, 1.1, () => duongxi(q, '#4fb85a')); u(248, 116, 1.1, () => duongxi(q, '#3f9f5c'));
    },
    tuyet(u, q) {
      u(150, -148, 1.5, () => nhatuyet(q)); u(172, -140, 1.25, () => canhcut(q)); u(134, -168, 1.15, () => thongtuyet(q)); u(176, -168, 1.2, () => thongtuyet(q)); u(140, -210, 1.5, () => thongtuyet(q)); u(162, -222, 1.8, () => thongtuyet(q)); u(184, -208, 1.3, () => thongtuyet(q)); u(150, -236, 1.2, () => thongtuyet(q));
      u(216, -138, 1.35, () => { q.l('M-26 6 H22 Q30 4 28 -4 M-16 6 V-2 M12 6 V-2', INK, 5); q.R(-24, -9, 44, 8, '#f0525a', 3); q.R(-12, -25, 15, 16, '#7ed957', 2); q.l('M-4.5 -25 V-9', '#fff', 3); }); u(246, -140, 1.35, () => thongtuyet(q)); u(204, -148, 1, () => canhcut(q)); for (const [x, z] of [[130, -140], [165, -190], [240, -128], [204, -160], [132, -246]]) u(x, z, 1, () => q.l('M0 -9 V9 M-8 -4.500 L8 4.500 M-8 4.500 L8 -4.500', '#9cc4ee', 3));
    },
    lang(u, q) {
      u(-108, -154, 1, () => ruong(q, 118, 92)); u(-40, -154, 1, () => ruong(q, 150, 92)); u(28, -154, 1, () => ruong(q, 150, 92)); u(106, -154, 1, () => ruong(q, 118, 92)); u(-10, -138, 1.25, () => nong(q)); u(50, -140, 1.2, () => nong(q));
      u(-60, -214, 1.35, () => nong(q)); u(-100, -204, 1.45, () => { q.R(-26, -28, 52, 28, '#fff1dc', 1); q.S('#e0b25a', 'M-38 -28 L-20 -54 H20 L38 -28Z'); q.l('M-26 -34 l6 -14 M-10 -32 l3 -18 M8 -32 l-1 -18 M24 -34 l-6 -14', '#b98a30', 2); q.R(-7, -20, 14, 20, '#a8683a', 1); q.R(-21, -20, 9, 9, '#bdf0ff', 1); q.R(12, -20, 9, 9, '#bdf0ff', 1); }); u(-116, -232, 1.3, () => q.tree(0, 0, 1)); u(-76, -238, 1.5, () => q.tree(0, 0, 1)); u(-42, -240, 1.2, () => q.tree(0, 0, 1));
      u(62, -204, 1.35, () => { q.O(0, 0, 30, '#5cc7ee', 11); q.O(-10, -6, 7, '#fff', 5); q.O(-16, -12, 4.5, '#fff'); q.s('#ff9f2e', 'M-20 -12 l-6 2 l6 2Z'); q.O(12, -2, 7, '#fff', 5); q.O(6, -8, 4.5, '#fff'); q.s('#ff9f2e', 'M2 -8 l-6 2 l6 2Z'); }); u(100, -202, 1.35, () => { q.R(-24, -30, 48, 30, '#ffe3a1', 1); q.S('#d9643f', 'M-36 -30 Q-26 -36 -22 -50 H22 Q26 -36 36 -30Z'); q.R(-7, -20, 14, 20, '#a8683a', 1); q.o(-15, -17, 4, '#f0403c', 5); q.o(15, -17, 4, '#f0403c', 5); }); u(78, -236, 1.4, () => q.tree(0, 0, 1)); u(116, -238, 1.3, () => q.tree(0, 0, 1)); u(44, -238, 1.2, () => q.tree(0, 0, 1));
    },
    rung(u, q) {
      for (const [x, z, k, c] of [[-176, -214, 1.5, 0], [-150, -224, 1.8, 1], [-132, -208, 1.4, 0], [-166, -240, 1.5, 2], [-136, -240, 1.6, 0], [-134, -150, 1.5, 1], [-176, -150, 1.4, 0], [-172, -130, 1.1, 2], [-248, -136, 1.5, 0], [-206, -134, 1.4, 1], [-250, -158, 1.2, 2]]) u(x, z, k, () => q.tree(0, 0, 1, ['#3f9f4f', '#4fb85a', '#5a9a45'][c])); u(-152, -164, 1.35, () => nam(q)); u(-152, -138, 1.25, () => cu(q)); u(-226, -142, 1.3, () => nam(q)); u(-184, -204, 1, () => nam(q)); u(-132, -174, .9, () => nam(q));
    },
    thac(u, q) {
      u(-154, 0, 1, () => { q.O(0, 0, 108, '#5cc7ee', 74); q.o(-20, -20, 54, '#8fdcf7', 20); }); u(-148, 6, 1.35, () => xuong(q)); u(-168, -14, 1.2, () => sen(q)); u(-140, -12, 1, () => sen(q)); u(-168, 18, 1.05, () => sen(q)); u(-152, -98, 1.5, () => q.tree(0, 0, 1)); u(-172, -90, 1.2, () => q.pine(0, 0, 1)); u(-136, -86, 1.2, () => q.pine(0, 0, 1)); u(-150, 108, 1.35, () => { q.S('#ff9f43', 'M-34 0 L0 -46 L34 0Z'); q.S('#7a4a8f', 'M-9 0 L0 -26 L9 0Z', 2); }); u(-172, 106, 1.2, () => q.pine(0, 0, 1)); u(-134, 48, 1.2, () => q.tree(0, 0, 1));
      u(-226, -64, 1, () => { q.O(0, 0, 100, '#5cc7ee', 52); q.o(-10, -14, 48, '#8fdcf7', 14); }); u(-214, -64, 1.2, () => sen(q)); u(-242, -62, 1.15, () => q.at(0, 0, 1, () => { q.S('#ffd23f', 'M-16 2 Q-14 -10 2 -8 L14 -14 Q18 4 4 7 Q-14 8 -16 2Z'); q.O(-12, -14, 8, '#ffd23f'); q.s('#ff8a2b', 'M-19 -14 l-9 3 l9 3Z'); q.o(-14, -16, 1.8, INK); })); for (const [x, z, k] of [[-212, -100, 1.4], [-246, -104, 1.6], [-228, -98, 1.1], [-214, 64, 1.2], [-246, 74, 1.5], [-210, 104, 1.4], [-240, 112, 1.5]]) u(x, z, k, () => q.pine(0, 0, 1)); u(-226, 104, 1.15, () => cu(q));
    },
    thaonguyen(u, q) {
      u(-148, 158, 1.6, () => keo(q)); u(-170, 178, 1.4, () => ngua(q)); u(-140, 180, 1.2, () => ngua(q)); u(-152, 246, 1.4, () => ngua(q)); u(-170, 224, 1.5, () => keo(q)); u(-134, 224, 1.3, () => keo(q)); u(-228, 158, 1.8, () => keo(q)); u(-206, 172, 1.25, () => { q.O(0, -12, 25, '#8f98b0', 14); for (const x of [-18, 8]) q.R(x, -5, 9, 8, '#8f98b0', 2); q.O(24, -14, 13, '#9ea7bf', 11); q.S('#fff3d6', 'M32 -20 l8 -14 l2 17Z', 2); q.face(23, -15, .6); }); u(-248, 182, 1.2, () => keo(q));
      for (const [x, z] of [[-184, 246], [-132, 200], [-134, 140], [-178, 140], [-250, 140], [-206, 138], [-150, 206]]) u(x, z, 1.2, () => q.l('M-6 3 l-4 -12 M0 3 v-15 M6 3 l4 -12', '#b2923a', 3));
    },
  };
  const other = (q, b) => { q.R(-36, -44, 72, 44, '#fff1dc', 4); q.S('#ff8a6b', 'M-44 -44 L0 -76 L44 -44Z'); q.g.font = '34px sans-serif'; q.g.textAlign = 'center'; q.g.textBaseline = 'middle'; q.g.fillStyle = INK; q.g.fillText(b.icon, 0, -20); };   // khu mới chưa có tranh
  const pic = (q, b) => { (ART[b.id] || ARTV[b.id] || (x => other(x, b)))(q); }, tam = b => TAM[b.id] || [b.x + b.hub[0], b.z + b.hub[1], 1.9];

  // ---------- nền: biển, đảo, đường phố, sân từng khu
  function paint(g, bean) {
    const q = brush(g), H = C.H0, HH = C.HALF; q.r(0, 0, WW, WH, '#74cdf0'); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) { const t = rnd() * 4, a = rnd(), e = rnd() * 40, x = t < 2 ? a * WW : t < 3 ? e : WW - 20 - e, y = t < 1 ? 8 + e * .7 : t < 2 ? WH - 8 - e * .7 : a * WH; q.l(`M${x} ${y} q7 -7 14 0 q7 -7 14 0`, 'rgba(255,255,255,.55)', 3); }
    // tám vùng: đất từng vùng, mép vùng là những cụm tròn đan vào nhau
    const L = X(-H), R = X(H), T = Y(-H), B = Y(H), VS = Object.values(C.VUNG), box = e => [X(-HH) - e, Y(-HH) - e, (X(HH) - X(-HH)) + 2 * e, (Y(HH) - Y(-HH)) + 2 * e, 70 + e];
    q.r(...box(33), 'rgba(255,255,255,.7)'); q.r(...box(24), 'rgba(43,33,64,.18)'); q.r(...box(22), '#f9e2a6'); g.save(); const clip = new Path2D(); clip.roundRect(...box(4)); g.clip(clip);
    for (const v of VS) q.r(X(v.x - v.w / 2) - 6, Y(v.z - v.d / 2) - 6, v.w * KX + 12, v.d * KY + 12, v.ground);
    const vt = (sx, sz) => VS.find(v => v.sx === sx && v.sz === sz); for (const s of [-1, 1]) for (const t of [-1, 1]) for (let i = 0; i <= 13; i++) { const a = H + 4 + i * (HH - H) / 13, r = 15 + (i * 7) % 9, m = i % 2, A = vt(0, s), D = vt(t, s), E = vt(t, 0); if (A && D) q.o(X(t * H) + (m ? 9 : -9) * t, Y(s * a), r, (m ? A : D).ground); if (E && D) q.o(X(t * a), Y(s * H) + (m ? 7 : -7) * s, r, (m ? E : D).ground, r * .8); }
    for (let i = 0; i < 240; i++) { const x = (rnd() * 2 - 1) * HH, z = (rnd() * 2 - 1) * HH; if (Math.abs(x) < H + 6 && Math.abs(z) < H + 6) continue; q.o(X(x), Y(z), 5 + rnd() * 16, i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(43,60,40,.055)', 3 + rnd() * 6); }
    const px = (r, e, c, k) => q.r(X(r[0]) - e, Y(r[2]) - e, (r[1] - r[0]) * KX + 2 * e, (r[3] - r[2]) * KY + 2 * e, c, k); for (const r of C.roads) px(r, 4, 'rgba(43,33,64,.22)', 14); for (const r of C.roads) px(r, 0, '#99a2b8', 10);
    g.setLineDash([13, 13]); const M = (H + HH) / 2; for (const s of [-1, 1]) { q.l(`M${X(-M)} ${Y(s * M)} H${X(M)} M${X(s * M)} ${Y(-M)} V${Y(M)}`, '#fff3c9', 3); for (const t of [-72, 72]) q.l(`M${X(t)} ${Y(s * (H + 3))} V${Y(s * (M - 9))} M${X(s * (H + 3))} ${Y(t)} H${X(s * (M - 9))}`, '#fff3c9', 3); } g.setLineDash([]);
    const u = (x, z, k, f) => q.at(X(x), Y(z), k, f); for (const v of VS) if (PHU[v.id]) PHU[v.id](u, q); g.restore(); q.s('#74cdf0', `M${X(-124.500)} ${Y(HH) + 2} H${X(124.500)} l14 36 H${X(-124.500) - 14}Z`);
    for (const v of VS) { const [x, z, k] = tam(v); q.o(X(x), Y(z), 68 * k, 'rgba(43,33,64,.13)', 10 * k); u(x, z, k, () => pic(q, v)); }
    q.r(L - 1, T - 1, R - L + 2, B - T + 2, 'rgba(43,33,64,.22)', 28);
    q.r(L + 4, T + 4, R - L - 8, B - T - 8, '#99a2b8', 26); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const a = C.road(i), b = C.mid(j); q.g.setLineDash([11, 11]); q.l(`M${X(a)} ${Y(b - 14)} V${Y(b + 14)}`, '#fff3c9', 2.600); q.l(`M${X(b - 14)} ${Y(a)} H${X(b + 14)}`, '#fff3c9', 2.600); q.g.setLineDash([]); }
    for (const b of Object.values(C.blocks)) for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) q.r(X(b.x) + s * (24 * KX) - 3 + k * 9, Y(b.z + 14.500), 5, 8, 'rgba(255,255,255,.8)', 1);
    const BL = Object.values(C.blocks).sort((a, b) => a.z - b.z || a.x - b.x), hw = 18 * KX, hh = 18 * KY;
    for (const b of BL) { const x = X(b.x), y = Y(b.z); q.r(x - hw - 2, y - hh + 3, hw * 2 + 4, hh * 2 + 3, 'rgba(43,33,64,.25)', 18); q.r(x - hw, y - hh, hw * 2, hh * 2, '#fff6e3', 17); q.r(x - hw + 4, y - hh + 4, hw * 2 - 8, hh * 2 - 8, b.ground || '#9be07f', 13); q.o(x, y + 26, 50, 'rgba(255,255,255,.3)', 13); }
    for (const b of BL) {
      const x = X(b.x), y = Y(b.z); q.o(x, y + 9, 66, 'rgba(43,33,64,.13)', 7); q.at(x, y + 10, .93, () => pic(q, b));
      for (const s of [-1, 1]) { const u = x + s * 69, v = y + 41; q.o(u, v, 6, '#5fb95f', 5); q.o(u - s * 6, v + 1, 4.500, '#74c86c', 3.500); q.o(u, v - 3, 1.800, s > 0 ? '#ff7aa2' : '#ffd23f'); }
    }
    for (const b of BL) {                                                                             // tên khu vẽ sau cùng, không bị nóc nhà hàng dưới che
      const x = X(b.x), y = Y(b.z);
      if (!bean) { const t = SHORT[b.id] || b.name; let z = 17; do g.font = `800 ${z}px "Baloo 2",Nunito,Arial,sans-serif`; while (g.measureText(t).width > 122 && --z > 12); const w = g.measureText(t).width + 16; q.r(x - w / 2, y + 26, w, 21, 'rgba(255,253,246,.94)', 10); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 38); }
      const n = helped(b.id); if (n > 0 && n < NEED) for (let i = 0; i < NEED; i++) q.star(x - 17 + i * 17, y + 19 + (bean ? 12 : 0), 8, i < n ? '#ffd23f' : '#fff', 1);
    }
    for (const v of VS) {
      const [x, z] = tam(v), cy = Y(z) + 16; g.font = '900 32px "Baloo 2",Nunito,Arial,sans-serif'; const w = g.measureText(v.name).width + 34, cx = clamp(X(x), X(-HH) + w / 2 - 14, X(HH) - w / 2 + 14); if (!bean) { q.R(cx - w / 2, cy - 21, w, 44, '#fffdf6', 20); q.t(v.name, cx, cy + 3, 32); }
      const n = helped(v.id); if (n > 0 && n < NEED) for (let i = 0; i < NEED; i++) q.star(cx - 30 + i * 30, cy - (bean ? 0 : 32), 14, i < n ? '#ffd23f' : '#fff', 1);
    }
  }

  // ---------- đã giúp mỗi khu bao nhiêu việc: sổ riêng đếm từ lúc có bản đồ, cộng với sổ chung của phố có từ trước
  let store = null, owner = null, base = {};
  const load = () => {
    if (owner !== G.KID || !store) { owner = G.KID; const v = G.LS.get(KEY, null), o = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), n = o(o(v).n); store = { n: {}, seen: {}, used: o(v).used === true, far: o(v).far === true }; for (const { id } of ALL()) { const k = n[id]; if (Number.isFinite(k) && k > 0) store.n[id] = Math.min(9999, Math.floor(k)); if (o(o(v).seen)[id] === 1) store.seen[id] = 1; } }
    return store;
  };
  const save = () => G.LS.set(KEY, store), jobBlock = d => { const n = C.who(d.giver); return n && n.def.block; };
  const recount = () => { base = {}; try { const last = C.book().last || {}; for (const d of C.jobs()) if (last[d.id]) { const b = jobBlock(d); if (b) base[b] = (base[b] || 0) + 1; } } catch (e) { } };
  const helped = id => Math.max(load().n[id] || 0, base[id] || 0), flags = () => ALL().map(b => b.id).filter(id => helped(id) >= NEED);
  document.addEventListener('city:done', e => { const d = C.jobs().find(j => j.id === e.detail.id), b = d && jobBlock(d); if (!b) return; load().n[b] = (store.n[b] || 0) + 1; save(); });

  // ---------- giao diện
  const CSS = `
.CT-map.BDL-ok{border-color:#ffd23f;box-shadow:0 0 0 5px ${INK},0 11px 0 rgba(0,0,0,.2);cursor:pointer;touch-action:manipulation}.CT-map.BDL-ok:active{transform:scale(.94)}.CT-map.BDL-new{animation:BDL-n 1.4s ease-in-out infinite}@keyframes BDL-n{50%{transform:scale(1.06)}}
.BDL{position:absolute;inset:0;z-index:60;background:#74cdf0;overflow:hidden;overflow:clip;user-select:none;-webkit-user-select:none;touch-action:none;transform-origin:calc(100% - 102px) 100px;animation:BDL-in .32s cubic-bezier(.2,.9,.3,1.1)}@keyframes BDL-in{from{transform:scale(.13);border-radius:50%;opacity:.4}}
.BDL.out{transform:scale(.13);opacity:0;border-radius:50%;transition:transform .22s ease-in,opacity .22s ease-in;pointer-events:none}
.BDL-st{position:absolute;left:50%;top:50%;width:${VW}px;height:${VH}px;transform-origin:0 0}.BDL-la{position:absolute;left:0;top:0;width:${WW}px;height:${WH}px;transform-origin:0 0;will-change:transform;--m:1}canvas.BDL-cv{position:absolute;left:0;top:0;width:${WW}px;height:${WH}px}.BDL-k{width:0;height:0;transform:scale(var(--m))}.BDL-k>*{position:absolute}
.BDL button{position:absolute;padding:0;color:${INK};cursor:pointer}.BDL .BDL-z{background:none;border:0;z-index:20;outline:none;-webkit-tap-highlight-color:transparent}
.BDL-x,.BDL-g,.BDL-in,.BDL-ou,.BDL-bus{left:11px;width:112px;height:112px;border-radius:50%;border:6px solid ${INK};box-shadow:0 8px 0 rgba(43,33,64,.4);z-index:30;font-size:60px;display:flex;align-items:center;justify-content:center}.BDL-x{top:12px;background:#fffaf0}.BDL-in,.BDL-ou{left:21px;width:92px;height:92px;background:#bfeaff}.BDL-in{top:142px}.BDL-ou{top:248px}.BDL-in svg,.BDL-ou svg{width:62px;height:62px}.BDL-in.het,.BDL-ou.het{opacity:.45}.BDL-ou.moi{animation:CT-p 1.1s ease-in-out infinite}.BDL-bus{left:3px;width:128px;height:128px;bottom:158px;background:#ffd23f;font-size:74px;animation:CT-p 1.1s ease-in-out infinite}.BDL-bus[hidden]{display:none}.BDL-x svg{width:58px;height:58px}.BDL-g{bottom:22px;background:#7ed957;animation:CT-p 1.1s ease-in-out infinite}.BDL-g[hidden]{display:none}.BDL-x:active,.BDL-g:active,.BDL-in:active,.BDL-ou:active,.BDL-bus:active{transform:translateY(5px)}
.BDL-p{position:absolute;pointer-events:none}
.BDL-ring{width:${36 * KX + 8}px;height:${36 * KY + 8}px;margin:${-18 * KY - 4}px 0 0 ${-18 * KX - 4}px;border-radius:22px;box-sizing:border-box;border:7px solid #ffd23f;box-shadow:0 0 0 3px ${INK},inset 0 0 0 2.500px ${INK};z-index:4}.BDL-ring:before{content:"";position:absolute;left:0;right:0;bottom:calc(100% + 10px);height:22px;background:#99a2b8}
.BDL-ring.v{background:none}.BDL-ring.v:before{display:none}
.BDL-big{z-index:6;transform-origin:50% 91%;animation:BDL-b .55s ease-out both}@keyframes BDL-b{0%{transform:scale(1)}35%{transform:scale(1.34,1.16)}60%{transform:scale(1.12,1.32)}100%{transform:scale(1.22)}}
.BDL-nm{z-index:16;transform:translateX(-50%);white-space:nowrap;background:#ffd23f;border:5px solid ${INK};border-radius:26px;padding:1px 22px;font-size:34px;line-height:46px;font-weight:900;box-shadow:0 6px 0 rgba(43,33,64,.35);animation:BDL-m .3s backwards}@keyframes BDL-m{from{transform:translateX(-50%) scale(.3)}}
.BDL-kn{z-index:16}.BDL-km{z-index:14}.BDL-kb{z-index:12}.BDL-w{z-index:7;overflow:visible}.BDL-w .d{stroke-dasharray:.1 20;animation:BDL-d .7s linear infinite}@keyframes BDL-d{to{stroke-dashoffset:-20.1}}
.BDL-me{z-index:14;width:0;height:0}.BDL-me i{position:absolute;left:-46px;top:-17px;width:92px;height:34px;border-radius:50%;background:rgba(255,210,63,.75);border:4px solid ${INK};box-sizing:border-box;animation:BDL-r 1.2s ease-in-out infinite}@keyframes BDL-r{50%{transform:scale(1.18)}}
.BDL-me b{position:absolute;bottom:-6px;animation:BDL-h .62s ease-in-out infinite alternate;filter:drop-shadow(0 0 1.500px #fff) drop-shadow(0 0 1.500px #fff) drop-shadow(0 0 1px #fff)}.BDL-me b+b{animation-delay:-.31s}.BDL-me b svg{display:block}@keyframes BDL-h{to{transform:translateY(-7px)}}.BDL-me u{position:absolute;left:-26px;bottom:-16px;font-size:44px;line-height:1;text-decoration:none}
.BDL-n{z-index:12;width:50px;height:50px;margin:-50px 0 0 -25px;border-radius:50%;background:#a9dcff;border:4px solid ${INK};box-sizing:border-box;font-size:30px;line-height:42px;text-align:center;box-shadow:0 4px 0 rgba(43,33,64,.35);animation:CT-j .7s ease-in-out infinite alternate}.BDL-n:after{content:"!";position:absolute;right:-15px;top:-15px;width:29px;height:29px;border-radius:50%;background:#ffd23f;border:3.500px solid ${INK};font-size:23px;line-height:29px;font-weight:900}
.BDL-f{z-index:9;width:44px;height:66px;margin:-64px 0 0 -6px;transform-origin:6px 64px}.BDL-f.new{animation:BDL-f .8s .45s cubic-bezier(.3,1.6,.5,1) backwards}@keyframes BDL-f{from{transform:scale(0) rotate(-50deg)}}.BDL-f svg{overflow:visible;display:block}
.BDL-c{animation:BDL-c 26s ease-in-out infinite alternate;opacity:.92;z-index:10}@keyframes BDL-c{to{transform:translateX(70px)}}
`;
  const XX = `<svg viewBox="0 0 40 40"><path d="M8 8 32 32M32 8 8 32" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></svg>`;
  const KINH = d => `<svg viewBox="0 0 40 40" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><circle cx="17" cy="17" r="13" fill="#fffaf0"/><path d="M27 27 37 37" stroke-width="7"/><path d="${d}" stroke-width="4.500"/></svg>`;
  const FLAG = `<svg viewBox="0 0 44 66" width="44" height="66"><ellipse cx="6" cy="63" rx="8" ry="3" fill="rgba(43,33,64,.3)"/><path d="M6 62V5" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M6 62V5" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/><path d="M8 8Q20 1 28 7T44 7L38 19 44 31Q36 36 27 31T8 32Z" fill="#ff5fb0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M8 8Q20 1 28 7T44 7L38 19 44 31Q36 36 27 31T8 32Z;M8 8Q18 14 28 8T44 4L38 17 44 28Q36 27 27 32T8 32Z;M8 8Q20 1 28 7T44 7L38 19 44 31Q36 36 27 31T8 32Z"/></path><path d="m23 11 2.700 5.500 6 .9-4.300 4.200 1 6L23 24.800l-5.400 2.800 1-6-4.300-4.200 6-.9z" fill="#fff"/></svg>`;
  const CLOUD = `<svg viewBox="0 0 120 56" width="130"><path d="M22 50a17 17 0 0 1 2-34 26 26 0 0 1 48-4 20 20 0 0 1 26 16 11 11 0 0 1 0 22z" fill="#fff"/></svg>`;

  let on = false, ui = null, st = null, la = null, cv = null, go = null, bus = null, nIn = null, nOu = null, KQ = 1, picked = null, t0 = 0, mine = null, last = null, spot = null, css = false, okCls = null, newCls = null;
  const add = (cls, x, y, html = '') => { const e = G.el('div', 'BDL-p ' + cls, html); e.style.left = x + 'px'; e.style.top = y + 'px'; la.appendChild(e); return e; };
  const addK = (cls, x, y, e, more = '') => { const k = add('BDL-k ' + cls + more, x, y); k.appendChild(e); return e; };                       // thứ giữ cỡ khi thu nhỏ bản đồ
  const kidPic = (mk, w) => { let s = ''; try { s = mk(); } catch (e) { s = ''; } const e = G.el('b', '', s), v = e.querySelector('svg'); if (v) { v.setAttribute('width', w); v.setAttribute('height', w * 1.3); } else e.textContent = '🧒'; return e; };
  function layout() { KQ = Math.min(innerWidth / VW, innerHeight / VH); st.style.transform = `scale(${KQ}) translate(-50%,-50%)`; return KQ; }
  function draw() { const k = Math.min(1.25, layout() * (window.devicePixelRatio || 1)); cv.width = Math.round(WW * k); cv.height = Math.round(WH * k); const g = cv.getContext('2d'); g.setTransform(cv.width / WW, 0, 0, cv.height / WH, 0, 0); paint(g, G.KID === 'bean'); }

  // ---------- khung nhìn: kéo, trượt theo đà, chụm hai ngón, nút kính lúp. V.x V.y là góc tranh trên màn hình bản đồ, V.z là cỡ
  const V = { x: 0, y: 0, z: 1 }, ptr = new Map(); let raf = 0, dich = null, vx = 0, vy = 0, truoc = 0, vuot = false, tK = 0, chum = null, mm = 0;
  const bien = (v, z, dai, a, b) => { const lo = b - dai * z, hi = a; return lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi); }, kep = v => { v.z = clamp(v.z, Z0, Z2); v.x = bien(v.x, v.z, WW, LE - 28 * v.z, VW); v.y = bien(v.y, v.z, WH, 0, VH); return v; };
  function dat() {                                                      // chỉ đổi transform, máy không phải vẽ lại tranh
    kep(V); la.style.transform = `translate3d(${V.x.toFixed(2)}px,${V.y.toFixed(2)}px,0) scale(${V.z.toFixed(4)})`; const m = +clamp(.8 / V.z, 1, 1.6).toFixed(2); if (m !== mm) { mm = m; la.style.setProperty('--m', m); }
    nIn.classList.toggle('het', V.z > Z2 - .02); nOu.classList.toggle('het', V.z < Z0 + .02);
  }
  const nhin = (z, x, y, sx = 690, sy = 424) => kep({ z, x: sx - x * z, y: sy - y * z });              // đặt điểm (x, y) của tranh vào chỗ (sx, sy)
  function chay(n) {
    raf = 0; if (!on) return; const dt = Math.min(.05, (n - truoc) / 1000 || .016); truoc = n; let con = false;
    if (dich) { dich.t = Math.min(1, dich.t + dt / .38); const e = 1 - Math.pow(1 - dich.t, 3), a = dich.a, b = dich.b, z = a.z + (b.z - a.z) * e, k = b.z === a.z ? e : (z - a.z) / (b.z - a.z); V.z = z; const cx = (v, d, o) => (o - v[d]) / v.z; const ax = cx(a, 'x', 690), ay = cx(a, 'y', 400), bx = cx(b, 'x', 690), by = cx(b, 'y', 400), w = b.z === a.z ? e : k * b.z / z; V.x = 690 - (ax + (bx - ax) * w) * z; V.y = 400 - (ay + (by - ay) * w) * z; con = dich.t < 1; if (!con) { Object.assign(V, b); dich = null; } dat(); }
    else if (!ptr.size && (vx || vy)) { V.x += vx * dt; V.y += vy * dt; const f = Math.exp(-dt * 4.2), ox = V.x, oy = V.y; dat(); if (Math.abs(V.x - ox) > .5) vx = 0; if (Math.abs(V.y - oy) > .5) vy = 0; vx *= f; vy *= f; if (hyp(vx, vy) < 12) vx = vy = 0; con = !!(vx || vy); }
    if (con) raf = requestAnimationFrame(chay);
  }
  const chayDi = () => { if (!raf) { truoc = performance.now(); raf = requestAnimationFrame(chay); } }, toi = b => { vx = vy = 0; dich = { a: { ...V }, b, t: 0 }; chayDi(); };
  const diem = e => ({ x: (e.clientX - innerWidth / 2) / KQ + VW / 2, y: (e.clientY - innerHeight / 2) / KQ + VH / 2 });
  function zoom(z, sx = 690, sy = 400, now) { z = clamp(z, Z0, Z2); const b = nhin(z, (sx - V.x) / V.z, (sy - V.y) / V.z, sx, sy); if (now) { dich = null; vx = vy = 0; Object.assign(V, b); dat(); } else toi(b); }
  const tamNhin = () => { const b = picked && C.noi(picked); if (b) { const p = b.vung ? tam(b) : [b.x, b.z]; return [X(p[0]), Y(p[1]) - (b.vung ? 60 : 0)]; } return Math.max(Math.abs(P.x), Math.abs(P.z)) > C.H0 ? [X(P.x), Y(P.z)] : [CX, CY]; };
  function to() { if (V.z < .95) toi(nhin(1, ...tamNhin())); else zoom(Z2, ...(picked ? (() => { const [x, y] = tamNhin(); return [clamp(V.x + x * V.z, LE, VW), clamp(V.y + y * V.z, 0, VH)]; })() : [690, 400])); }
  function nho() { if (!store.far) { store.far = true; save(); nOu.classList.remove('moi'); } if (V.z > 1.1) zoom(1); else toi(nhin(Z0, CX, CY)); }
  function thayRo(x0, y0, x1, y1) { const z = V.z, d = (a, b, v, lo, hi) => { a = v + a * z; b = v + b * z; if (b - a > hi - lo) return (lo + hi) / 2 - (a + b) / 2; return a < lo ? lo - a : b > hi ? hi - b : 0; }, dx = d(x0, x1, V.x, LE + 8, VW - 8), dy = d(y0, y1, V.y, 8, VH - 8); if (dx || dy) toi(kep({ z, x: V.x + dx, y: V.y + dy })); }     // dời tranh vừa đủ để thấy trọn nơi vừa chọn
  function cham(u) {
    u.addEventListener('pointerdown', e => { if (e.target.closest('.BDL-nut') || ptr.size > 1) return; if (!ptr.size) { vuot = false; } dich = null; vx = vy = 0; const p = diem(e); ptr.set(e.pointerId, { ...p, x0: p.x, y0: p.y }); tK = performance.now(); if (ptr.size === 2) { vuot = true; const [a, b] = [...ptr.values()]; chum = { d: Math.max(30, hyp(a.x - b.x, a.y - b.y)), z: V.z, wx: ((a.x + b.x) / 2 - V.x) / V.z, wy: ((a.y + b.y) / 2 - V.y) / V.z }; for (const i of ptr.keys()) try { u.setPointerCapture(i); } catch (_) { } } });
    u.addEventListener('pointermove', e => {
      const o = ptr.get(e.pointerId); if (!o || !on) return; const p = diem(e), dx = p.x - o.x, dy = p.y - o.y;
      if (chum) { o.x = p.x; o.y = p.y; const [a, b] = [...ptr.values()]; Object.assign(V, nhin(clamp(chum.z * hyp(a.x - b.x, a.y - b.y) / chum.d, Z0, Z2), chum.wx, chum.wy, (a.x + b.x) / 2, (a.y + b.y) / 2)); dat(); return; }
      if (!vuot) { if (hyp(p.x - o.x0, p.y - o.y0) < 14) return; vuot = true; try { u.setPointerCapture(e.pointerId); } catch (_) { } }
      const n = performance.now(), dt = Math.max(.004, (n - tK) / 1000), w = Math.min(1, dt / .05); tK = n; vx += (dx / dt - vx) * w; vy += (dy / dt - vy) * w; o.x = p.x; o.y = p.y; V.x += dx; V.y += dy; dat();
    });
    const nha = e => { if (!ptr.delete(e.pointerId)) return; if (chum) { chum = null; vx = vy = 0; for (const p of ptr.values()) { p.x0 = p.x; p.y0 = p.y; } return; } if (vuot) { if (performance.now() - tK > 90) vx = vy = 0; const v = hyp(vx, vy); if (v > 2600) { vx *= 2600 / v; vy *= 2600 / v; } chayDi(); setTimeout(() => { if (!ptr.size) vuot = false; }, 60); } };
    u.addEventListener('pointerup', nha); u.addEventListener('pointercancel', nha);
    u.addEventListener('wheel', e => { e.preventDefault(); const p = diem(e); zoom(V.z * Math.exp(-e.deltaY * .0014), p.x, p.y, true); }, { passive: false });
  }
  const sound = up => { if (!G.BK) return G.sfx('pop'); G.BK.noise(.16, up ? 1500 : 900, .12); };

  function open() {
    if (on || !C.on || !C.ready || C.busy || C.in || P.frozen) return false;
    on = true; t0 = Infinity; load(); recount(); C.freeze(true); C.flat = true;
    ui = G.el('div', 'BDL'); st = G.el('div', 'BDL-st'); ui.appendChild(st); la = G.el('div', 'BDL-la'); st.appendChild(la); cv = G.el('canvas', 'BDL-cv'); la.appendChild(cv); draw(); ptr.clear(); picked = chum = dich = null; vuot = false; vx = vy = mm = 0;
    add('BDL-c', 480, 1500, CLOUD); add('BDL-c', 1700, 12, CLOUD).style.animationDirection = 'alternate-reverse';
    const fresh = [], cur = Object.values(C.blocks).find(b => Math.abs(P.x - b.x) < 18 && Math.abs(P.z - b.z) < 18), px = X(P.x), py = cur ? Math.min(Y(P.z), Y(cur.z) + 6) : Y(P.z); spot = [px, py];   // đứng trong khu thì nhích lên cho khỏi che tên khu
    for (const b of ALL()) {
      const v = b.vung, x = X(b.x), y = Y(b.z), z = G.el('button', 'BDL-z'), w = v ? b.w * KX : 48 * KX, h = v ? b.d * KY : 48 * KY; z.dataset.id = b.id; z.setAttribute('aria-label', b.name); z.style.cssText = `left:${x - w / 2}px;top:${y - (v ? h / 2 : 28 * KY)}px;width:${w}px;height:${h}px;z-index:${v ? 19 : 20}`; z.onclick = () => { if (!vuot && performance.now() - t0 > 380) pick(b.id); }; la.appendChild(z);
      if (helped(b.id) >= NEED) { const n = W.npcs.find(n => n.def.block === b.id), s = n && n.def.at[0] < 0 ? 1 : -1, a = v && tam(b), f = v ? add('BDL-f', Math.min(X(a[0]) + 62 * a[2], X(C.HALF) - 30), Y(a[1]) - 6, FLAG) : add('BDL-f', x + (s > 0 ? 42 : -72), y + 28, FLAG); if (!store.seen[b.id]) { store.seen[b.id] = 1; fresh.push(b.id); f.classList.add('new'); } }
    }
    for (const n of W.npcs) if (n.bang) { const x = X(n.x), y = Y(n.z), near = hyp(x - px, y - py) < 74; const e = addK('BDL-kb', x + (near ? (x < px ? -26 : 26) : 0), y - (near ? 22 : 0), G.el('div', 'BDL-n', n.def.face2 || '🙂')); e.dataset.id = n.id; }
    const me = addK('BDL-km', px, py, G.el('div', 'BDL-me', '<i></i>')), look = G.state.look; let a, b2; me.append(a = kidPic(() => ART2().hero(look, { mood: 'happy' }), 48), b2 = kidPic(() => ART2().sibling({ mood: 'happy' }), 48)); const big = G.KID === 'bean' ? b2 : a; a.style.left = '-46px'; b2.style.left = '-4px'; big.style.zIndex = 1; if (P.car) me.insertAdjacentHTML('beforeend', `<u>${P.car.def.icon || '🚗'}</u>`), me.querySelectorAll('b').forEach(e => { e.style.bottom = '14px'; });
    const btn = (cls, label, html, fn) => { const e = G.el('button', cls + ' BDL-nut', html); e.setAttribute('aria-label', label); e.onclick = () => { G.sfx('tap'); fn(); }; st.appendChild(e); return e; };
    btn('BDL-x', 'Đóng bản đồ', XX, () => close()); go = btn('BDL-g', 'Đi thôi', P.car ? P.car.def.icon || '🚗' : '🚶', () => close()); go.hidden = true;
    nIn = btn('BDL-in', 'Phóng to', KINH('M11 17H23M17 11V23'), to); nOu = btn('BDL-ou' + (store.far ? '' : ' moi'), 'Xem cả thế giới', KINH('M11 17H23'), nho); bus = btn('BDL-bus', 'Đi xe buýt tới đó', '🚌', diBuyt); bus.hidden = true;
    Object.assign(V, Math.max(Math.abs(P.x), Math.abs(P.z)) > C.H0 ? nhin(1, px, py) : nhin(1, CX, CY)); dat(); cham(ui);
    C.el.appendChild(ui); const u0 = ui; requestAnimationFrame(() => setTimeout(() => { if (ui === u0) t0 = performance.now(); }, 0)); sound(true);   // tính từ lúc tranh đã hiện: máy yếu vẽ lâu, bấm đúp cũng không chọn nhầm khu
    if (!store.used || fresh.length) { store.used = true; save(); }
    if (fresh.length) { const my = ui; setTimeout(() => { if (on && ui === my) G.sfx('star'); }, 620); }
    return true;
  }
  const ART2 = () => window.ART;
  function close(fast) {
    if (!on) return; on = false; const e = ui; ui = st = la = cv = go = bus = nIn = nOu = null; ptr.clear(); dich = chum = null; if (raf) cancelAnimationFrame(raf); raf = 0; C.flat = false; C.freeze(false); C.refresh();
    if (fast === true) e.remove(); else { sound(false); e.classList.add('out'); setTimeout(() => e.remove(), 240); }
  }

  // ---------- chọn một khu: hình nhún nhảy, đọc tên, vẽ đường đi, đặt chấm vàng trong phố
  function pick(id) {
    const b = C.noi(id); if (!on || !b) return false; const v = !!b.vung, T = v ? tam(b) : null, x = v ? X(T[0]) : X(b.x), y = v ? Y(T[1]) : Y(b.z), t = C.place(id), s0 = v ? T[2] : .93, wd = 170 * s0 / .93, hd = 124 * s0 / .93; picked = id; la.querySelectorAll('.BDL-t').forEach(e => e.remove());
    const ring = add('BDL-ring BDL-t' + (v ? ' v' : ''), X(b.x), Y(b.z)); if (v) { const w = b.w * KX - 10, h = b.d * KY - 10; ring.style.cssText += `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px`; } else ring.style.backgroundColor = b.ground || '#9be07f';
    const k = 2, c = G.el('canvas', 'BDL-p BDL-big BDL-t'), chan = v ? y : y + 10; c.width = 170 * k * (v ? 1.5 : 1); c.height = 124 * k * (v ? 1.5 : 1); c.style.cssText = `left:${x - wd / 2}px;top:${chan - hd * 113 / 124}px;width:${wd}px;height:${hd}px`; const g = c.getContext('2d'); g.setTransform(c.width / 170, 0, 0, c.height / 124, c.width / 2, c.height * 113 / 124); pic(brush(g), b); la.appendChild(c);
    const nm = G.el('div', 'BDL-nm', ''), ny = v ? y - 6 : y + 22; nm.textContent = title(b); addK('BDL-kn BDL-t', x, ny, nm); const m = clamp(.8 / V.z, 1, 1.6), w = nm.offsetWidth / 2 * m + 12, nx = clamp(x, w, WW - w); nm.parentNode.style.left = nx + 'px';
    const o = v ? 85 * T[2] : 100; thayRo(Math.min(x - o, nx - w), chan - (v ? 118 * T[2] : 112), Math.max(x + o, nx + w), ny + 62 * m);
    const here = v ? hyp(P.x - t.x, P.z - t.z) < 12 : Math.abs(P.x - b.x) < 18 && Math.abs(P.z - b.z) < 18;
    if (!here) {
      const pts = [{ x: P.x, z: P.z }, ...C.path(P.x, P.z, t.x, t.z, !!P.car).slice(1)], d = pts.map((p, i) => (i ? 'L' : 'M') + (i ? X(p.x) : spot[0]).toFixed(1) + ' ' + (i ? Y(p.z) : spot[1]).toFixed(1)).join('');
      const xs = pts.map(p => X(p.x)), ys = [spot[1], ...pts.map(p => Y(p.z))], x0 = Math.min(...xs) - 12, y0 = Math.min(...ys) - 12, sw = Math.max(...xs) + 12 - x0, sh = Math.max(...ys) + 12 - y0;
      la.insertAdjacentHTML('beforeend', `<svg class="BDL-p BDL-w BDL-t" style="left:${x0}px;top:${y0}px" width="${sw}" height="${sh}" viewBox="${x0} ${y0} ${sw} ${sh}"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="d" d="${d}" stroke="${INK}" stroke-width="15"/><path class="d" d="${d}" stroke="#ffd23f" stroke-width="9.500"/></g></svg>`);
      C.trailTo(t); mine = last = { x: t.x, z: t.z };
    }
    bus.hidden = here || !coBuyt() || hyp(P.x - t.x, P.z - t.z) <= XA; go.hidden = false; G.sfx('pop'); const s = speech(b, G.KID); if (C.log) C.log([s], {}); G.say(s); document.dispatchEvent(new CustomEvent('city:map', { detail: { id } })); return true;
  }
  const coBuyt = () => !!(C.xebuyt && typeof C.xebuyt.di === 'function');
  function diBuyt() { const id = picked; if (!id || !coBuyt()) return; close(true); try { if (P.car) C.leave(); Promise.resolve(C.xebuyt.di(id)).catch(e => console.error('Bản đồ: xe buýt', e)); } catch (e) { console.error('Bản đồ: xe buýt', e); } }      // đóng bản đồ và xuống xe trước, rồi xe buýt mới tới đón
  const isMine = g => !!(g && W.goal && W.goal.x === g.x && W.goal.z === g.z);
  const nearest = () => { let b = null, d = 1e9; for (const n of W.npcs) if (n.bang) { const e = hyp(n.x - P.x, n.z - P.z); if (e < d) { d = e; b = n; } } return b; };

  C.bandolon = { get on() { return on; }, get goal() { return mine; }, get view() { return { ...V, yen: !raf }; }, zoom: z => { if (on) zoom(z); }, open, close, pick, helped: id => { recount(); return helped(id); }, flags: () => { recount(); return flags(); } };
  document.addEventListener('bum:kid', () => { close(true); store = null; mine = last = null; newCls = null; });
  document.addEventListener('city:toy', () => { if (mine && !C.in) C.trailTo(mine); });                 // ghé chơi một trò rồi đi tiếp tới chỗ đã chọn
  C.sys({
    id: 'bandolon',
    init() {
      if (!css) { css = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
      const m = C.ui.map; m.setAttribute('role', 'button'); m.setAttribute('aria-label', 'Mở bản đồ lớn'); m.addEventListener('click', () => { if (C.busy || P.frozen) { if (C.nudge) C.nudge(); return; } open(); });
      addEventListener('resize', () => { if (on) { draw(); dat(); } }); addEventListener('keydown', e => { if (on && e.key === 'Escape') close(); });
    },
    open() { mine = last = null; newCls = null; }, close() { close(true); mine = last = null; },
    tick() {
      if (on && (C.busy || C.in)) close(true);
      const ok = !C.busy; if (ok !== okCls) { okCls = ok; C.ui.map.classList.toggle('BDL-ok', ok); }
      const nw = ok && !load().used; if (nw !== newCls) { newCls = nw; C.ui.map.classList.toggle('BDL-new', nw); }
      if (!mine && last && isMine(last)) mine = last;                                                  // đi tìm huy hiệu xong, đường cũ được trả lại
      if (!mine || on || C.busy || C.in || P.frozen) return;
      if (!isMine(mine)) { mine = null; return; }                                                         // phần khác đã đặt đường mới
      if (hyp(P.x - mine.x, P.z - mine.z) < (P.car ? 8 : 5)) { mine = last = null; G.sfx('star'); C.trailTo(nearest()); }   // tới nơi: chấm vàng lại chỉ bạn đang cần giúp
    },
    lines: (h, s, kid) => ALL().map(b => speech(b, kid)),
  });
})();

