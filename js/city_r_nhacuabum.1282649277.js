// ===== Trong nhà: Nhà Cây Của Hai Bé. Cửa ở chân thang NHÀ CÂY (góc đông bắc khu home), không phải cửa ngôi nhà mái đỏ =====
// File này vẽ phòng và 24 món đồ (8 chỗ, mỗi chỗ 3 món). Mở khoá, lưu, dựng món đồ vào phòng: city_s_nhacuabum.js
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, P = C.player, W = C.W, cos = Math.cos, sin = Math.sin;
  const FX = { fire: 0, dark: 0 }, RB = ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'], INK = '#2b2140', bean = () => G.KID === 'bean';
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };

  // ---------- hình nhỏ dùng nhiều lần (mặt quay về nam)
  const star = (p, x, y, z, r, c, o = {}) => { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; p.cone(x + sin(a) * r * .28, y + cos(a) * r * .28, z, r * .36, r * .78, c, { rz: -a, seg: 4, flat: 1 }); } return p.ball(x, y, z, r * .42, c, { seg: 7, sz: o.sz || .7, flat: 1 }); };
  const flatStar = (p, x, z, r, c, y) => { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5, k = .5; for (const s of [-1, 1]) p.raw(tri(), x, y, z, r, 1, r, c, { ry: a, flat: 1, s, k }); } };
  let _tri = null; const tri = () => { if (_tri) return _tri; const T = window.THREE, g = new T.BufferGeometry(), a = PI / 5, q = .42; g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, sin(a) * q, 0, cos(a) * q, 0, 0, 1, 0, 0, 0, 0, 0, 1, -sin(a) * q, 0, cos(a) * q], 3)); g.setIndex([0, 2, 1, 3, 5, 4]); g.setIndex([0, 1, 2, 3, 4, 5].reverse().concat([0, 1, 2, 3, 4, 5])); g.setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: 18 }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3)); return (_tri = g); };
  const heart = (p, x, y, z, r, c) => { for (const s of [-1, 1]) p.ball(x + s * r * .45, y + r * .25, z, r * .58, c, { seg: 7, sz: .6, flat: 1 }); p.cone(x, y + r * .12, z, r * .93, r * 1.15, c, { rx: PI, seg: 7, flat: 1 }); };
  const eyes = (p, x, y, z, w, r = .08) => { for (const s of [-1, 1]) { p.ball(x + s * w, y, z, r, INK, { seg: 6 }); p.ball(x + s * w + r * .3, y + r * .4, z + r * .75, r * .35, '#ffffff', { seg: 4 }); } };
  const mush = (p, x, y, z, s, c) => { p.cyl(x, y, z, .3 * s, .7 * s, '#fff3df', { seg: 8, r2: .24 * s }); p.ball(x, y + .7 * s, z, .7 * s, c, { seg: 10, sy: .7 }); for (let i = 0; i < 5; i++) p.ball(x + cos(i * 1.257 + .9) * .47 * s, y + 1.02 * s, z + sin(i * 1.257 + .9) * .47 * s, .13 * s, '#ffffff', { seg: 5 }); };
  const frame = (p, bg, top) => { p.box(0, -1.45, 0, 4, 2.9, .16, '#c98a4b'); p.box(0, -1.25, .06, 3.6, 2.5, .12, bg, { top, flat: 1 }); };

  // ---------- 8 chỗ. x, z: giữa món đồ, stand: chỗ bé đứng, side: hai bé bước sang hai bên cho khỏi che món thấp, box: cỡ hộp quà
  const SLOTS = [
    { id: 'giuong', name: 'Giường', x: -8.7, z: -5.2, stand: [-8.7, -2.5], box: 2, h: 3.2, solid: [5.2, 2.8], items: [
      { icon: '🚀', vi: 'Giường tên lửa!', en: 'A rocket bed!', act: 'ride', seats: [[-.5, 1.6, .75, 0], [.9, 1.6, .75, 0]], move: (u, t) => ({ y: sin(u * PI) * 1.7, rz: sin(t * 23) * .012 * sin(u * PI) }), fire: 1, build(p) {
        p.soft(-.2, .3, 0, 4, 1, 2.3, '#fffaf0', { b: .35 }); p.ball(1.75, .82, 0, 1.05, '#ff5d5d', { seg: 12, sy: .54, sz: 1.08 }); p.box(-.2, .72, 0, 4.04, .16, 2.36, '#ff5d5d');
        for (const s of [-1, 1]) { p.box(-1.9, .1, s * 1.2, 1.2, .9, .16, '#ff5d5d', { rz: .35 }); p.cyl(-1.4, 0, s * .8, .16, .35, '#8a93a8', { seg: 7 }); p.cyl(1.2, 0, s * .8, .16, .35, '#8a93a8', { seg: 7 }); } p.box(-1.95, 1, 0, .9, 1.3, .16, '#ff5d5d', { rz: .3 });
        p.cyl(-2.15, .82, 0, .5, .45, '#8a93a8', { rz: PI / 2, r2: .66, seg: 10 });
        for (const x of [-1, .1, 1.1]) { p.cyl(x, 1.02, 1.14, .23, .06, '#8a93a8', { rx: PI / 2, seg: 10 }); p.cyl(x, 1.02, 1.17, .16, .06, '#8fe0ff', { rx: PI / 2, seg: 10, flat: 1 }); }
        p.soft(-.1, 1.2, 0, 3.3, .3, 1.9, '#ffffff', { b: .12 }); p.soft(.4, 1.3, 0, 2.3, .26, 2, '#3f6fd8', { b: .1 }); p.soft(-1.3, 1.45, 0, .7, .3, 1.4, '#ffe58a', { b: .13 }); for (const [x, z] of [[-.3, .3], [.5, -.4], [1.1, .35], [.3, .75]]) flatStar(p, x, z, .26, '#ffd23f', 1.58);
        p.part(-2.6, .82, 0, q => { q.cone(0, 0, 0, .52, 1.5, '#ff9f43', { rz: PI / 2, seg: 8, flat: 1 }); q.cone(.02, .02, .1, .36, 1, '#ffe15a', { rz: PI / 2, seg: 8, flat: 1 }); }, (g, t) => { g.visible = FX.fire > .02; g.scale.setScalar(FX.fire * (1 + sin(t * 30) * .15) || .01); });
      } },
      { icon: '⛵', vi: 'Giường thuyền!', en: 'A boat bed!', act: 'ride', seats: [[-.8, 1.55, .8, 0], [1, 1.55, .8, 0]], move: (u, t) => ({ y: .35 * sin(u * PI) * (1 + sin(t * 3) * .5), rz: sin(t * 3) * .12 * sin(u * PI) }), build(p) {
        p.soft(0, .25, 0, 3.6, 1.05, 2.1, '#c9713f', { b: .3 }); for (const s of [-1, 1]) p.ball(s * 1.75, .9, 0, .85, '#c9713f', { seg: 10, sy: .62, sz: 1.2 }); p.box(0, 1.02, 0, 4.1, .16, 2.2, '#ffd23f');
        p.soft(0, 1.15, 0, 3.2, .3, 1.8, '#ffffff', { b: .12 }); p.soft(.4, 1.26, 0, 2.2, .26, 1.95, '#2fb7a8', { b: .1 }); p.soft(-1.2, 1.4, 0, .7, .3, 1.3, '#ffb3c8', { b: .13 }); for (let i = 0; i < 3; i++) p.box(-.4 + i * .8, 1.27, 0, .2, .27, 1.98, '#eafff8');
        p.cyl(.2, 1, -.95, .1, 3.4, '#8a5a34', { seg: 7 }); p.roof(.95, 1.9, -.95, 1.3, 2.1, .08, '#ffffff'); p.roof(-.55, 1.9, -.95, 1.2, 1.7, .08, '#ff7a6b'); p.ball(.2, 4.45, -.95, .18, '#ffd23f', { seg: 7 });
        for (let i = 0; i < 9; i++) p.ball(-2.2 + i * .55, .18, 1.12, .4, i % 2 ? '#4db8f0' : '#8fdcff', { seg: 7, sy: .8, sz: .5 }); for (const x of [-1, 0, 1]) p.ring(x, .72, 1.05, .2, .06, '#ffffff', { seg: 10 });
      } },
      { icon: '☁️', vi: 'Giường mây!', en: 'A cloud bed!', act: 'ride', seats: [[-.8, 1.65, .7, 0], [.8, 1.65, .7, 0]], move: (u, t) => ({ y: sin(u * PI) * 1.3 + sin(t * 2) * .1 * sin(u * PI), rz: sin(t * 1.7) * .05 * sin(u * PI) }), build(p) {
        ['#ff7a8a', '#ffd23f', '#6cc95a', '#4db8f0'].forEach((c, i) => p.raw(arc(), 0, .7, -.95, 2.35 - i * .27, 2.35 - i * .27, 1.6, c, { flat: 1 }));
        for (const [x, y, z, r] of [[-1.9, .75, .2, .8], [1.9, .75, .2, .8], [-1, .6, .7, .72], [0, .55, .8, .75], [1, .6, .7, .72], [-1.7, 1, -.6, .7], [1.7, 1, -.6, .7], [0, .6, -.5, .9]]) p.ball(x, y, z, r, '#ffffff', { seg: 8, sy: .85 });
        p.soft(0, 1.1, 0, 2.9, .4, 1.7, '#bfe4ff', { b: .16 }); p.soft(-1, 1.42, -.1, .7, .3, 1.2, '#fff0a8', { b: .13 }); eyes(p, 0, .72, 1.5, .28, .09); p.ball(0, .54, 1.52, .09, '#ff8fa8', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .55, .58, 1.42, .12, '#ffc2cf', { seg: 6, sz: .5 });
      } }] },
    { id: 'tham', name: 'Tấm thảm', x: 0, z: 0, stand: [0, 1], box: 0, r: 2.1, h: .5, roll: 1, items: [
      { icon: '⭐', vi: 'Thảm ngôi sao!', en: 'A star rug!', act: 'dance', build(p) { p.disc(0, 0, 3.2, '#3f6fd8', .07, { seg: 30 }); p.disc(0, 0, 2.95, '#5b8df0', .09, { seg: 30 }); flatStar(p, 0, 0, 2.5, '#ffd23f', .11); for (let i = 0; i < 5; i++) { const a = (i + .5) * 2 * PI / 5; flatStar(p, sin(a) * 2.2, cos(a) * 2.2, .42, '#ffffff', .11); } } },
      { icon: '🌸', vi: 'Thảm bông hoa!', en: 'A flower rug!', act: 'dance', build(p) { for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.disc(cos(a) * 2, sin(a) * 2, 1.18, i % 2 ? '#ff8fb0' : '#ffb3c8', .07 + (i % 2) * .012, { seg: 14 }); } p.disc(0, 0, 1.75, '#fff3df', .1, { seg: 22 }); p.disc(0, 0, 1.35, '#ffd23f', .115, { seg: 20 }); for (const s of [-1, 1]) p.disc(s * .45, .1, .15, INK, .13, { seg: 8 }); for (let i = -3; i <= 3; i++) p.disc(i * .17, .62 - i * i * .025, .09, INK, .13, { seg: 6 }); } },
      { icon: '🌈', vi: 'Thảm cầu vồng!', en: 'A rainbow rug!', act: 'dance', build(p) { RB.forEach((c, i) => p.disc(0, 0, 3.2 - i * .48, c, .07 + i * .012, { seg: 28 })); p.disc(0, 0, .36, '#ffffff', .15, { seg: 12 }); } }] },
    { id: 'beca', name: 'Góc thú nhỏ', x: -1.2, z: -6.2, stand: [-1.2, -4], side: [-3.4, -4, 1.1, -4], box: 1.5, h: 3.3, solid: [3.6, 1.8], items: [
      { icon: '🐠', vi: 'Bể cá!', en: 'A fish tank!', act: 'pet', bit: '#dff6ff', build(p) {
        p.soft(0, 0, 0, 3.5, .95, 1.5, '#ff9f43', { b: .12 }); for (const s of [-1, 1]) { p.box(s * .85, .2, .74, 1.4, .6, .06, '#ffc27a'); p.ball(s * .25, .5, .8, .07, INK, { seg: 5 }); }
        p.box(0, .95, -.55, 3.2, 1.9, .1, '#2f9fe0', { top: '#a5e8ff', flat: 1 }); p.box(0, .95, 0, 3.2, .22, 1.2, '#f7dc94'); for (const s of [-1, 1]) { p.box(s * 1.6, .95, 0, .1, 1.95, 1.2, '#d6f4ff'); p.box(s * 1.6, .95, .58, .14, 1.95, .1, '#ffffff'); } p.box(0, 2.85, 0, 3.4, .14, 1.3, '#ff9f43');
        for (const [x, h] of [[-1.25, .9], [-1, .6], [1.25, 1.1]]) p.cone(x, 1.15, -.25, .13, h, '#4fbf5a', { seg: 5 }); p.ball(.7, 1.2, .1, .26, '#ff7aa2', { seg: 7, sy: .8 }); p.ball(-.35, 1.18, .2, .17, '#b48cff', { seg: 6 });
        p.box(.1, 1.15, -.3, .55, .55, .35, '#ffd9a8'); p.cone(.1, 1.7, -.3, .4, .4, '#ff5d7a', { seg: 4, ry: PI / 4 });
        const fish = (q, c, c2, s) => { q.ball(0, 0, 0, .3 * s, c, { seg: 9, sy: .75, sz: .5 }); q.cone(-.5 * s, 0, 0, .24 * s, .34 * s, c2, { rz: -PI / 2, seg: 4 }); q.box(0, -.18 * s, 0, .09 * s, .36 * s, .32 * s, c2); q.ball(.17 * s, .06 * s, .12 * s, .05, INK, { seg: 5 }); };
        const swim = (g, t, y, k, f) => { const a = t * k + f; g.position.set(sin(a) * 1.05, y + sin(t * 2.1 + f) * .1, .15 + cos(a) * .15); g.rotation.y = cos(a) >= 0 ? 0 : PI; };
        p.part(0, 2.2, 0, q => fish(q, '#ff7a3d', '#ffffff', 1.1), (g, t) => swim(g, t, 2.25, .8, 0)); p.part(0, 1.7, 0, q => fish(q, '#ffd23f', '#3f6fd8', .9), (g, t) => swim(g, t, 1.72, 1.1, 2));
      } },
      { icon: '🐢', vi: 'Nhà của rùa!', en: 'A turtle home!', act: 'pet', bit: '#ff8fb0', heart: 1, build(p) {
        p.soft(0, 0, 0, 3.5, .8, 1.6, '#7ac7b8', { b: .12 }); p.box(0, .8, 0, 3.4, .16, 1.6, '#8ddb6a'); p.box(0, .8, .78, 3.5, .34, .1, '#fffaf0'); for (const s of [-1, 1]) p.box(s * 1.72, .8, 0, .1, .34, 1.6, '#fffaf0');
        p.cyl(-1, .94, .1, .55, .05, '#5fc9f3', { seg: 14, flat: 1 }); for (const [x, z] of [[-1.6, .4], [-1.45, -.4], [-.6, -.5]]) p.ball(x, 1, z, .17, '#b9b4c4', { seg: 6, sy: .7 }); p.at(1.25, .9, -.4, 0, q => { q.cyl(0, 0, 0, .1, 1.3, '#b58350', { seg: 6 }); for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * .4, 1.3, sin(i * 1.257) * .4, .45, '#57b84a', { sy: .18, sz: .4, ry: -i * 1.257, seg: 7 }); }); for (const [x, c] of [[-.2, '#ff7aa2'], [.3, '#ffd23f'], [1.4, '#ffffff']]) { p.box(x, .95, -.55, .05, .3, .05, '#4aa84e'); p.ball(x, 1.3, -.55, .13, c, { seg: 6, sy: .7 }); }
        p.part(.3, .96, .3, q => { q.ball(0, .28, 0, .48, '#4a9e52', { seg: 10, sy: .68 }); for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * .28, .48, sin(i * 1.257) * .28, .11, '#b7ec9c', { seg: 5, sy: .5 }); q.ball(0, .6, 0, .12, '#b7ec9c', { seg: 5, sy: .4 }); q.ball(.6, .34, 0, .24, '#a5df86', { seg: 8 }); for (const s of [-1, 1]) { q.ball(.72, .42, s * .13, .05, INK, { seg: 5 }); for (const x of [-.3, .3]) q.ball(x, .1, s * .34, .14, '#a5df86', { seg: 6 }); } }, (g, t) => { const a = t * .5; g.position.x = .45 + sin(a) * .6; g.rotation.y = cos(a) >= 0 ? -.25 : PI + .25; g.position.y = .96 + Math.abs(sin(t * 5)) * .03; });
      } },
      { icon: '🌻', vi: 'Vườn hoa nhỏ!', en: 'A little garden!', act: 'pet', bit: '#ffd23f', build(p) {
        p.soft(0, 0, 0, 3.5, 1, 1.5, '#b48cff', { b: .12 }); p.box(0, .95, 0, 3.3, .16, 1.3, '#7a5236'); for (let i = 0; i < 6; i++) p.box(-1.5 + i * .6, .3, .74, .3, .75, .08, '#e4d6ff');
        [[-1.3, 1.5, '#ff7aa2'], [-.65, 2, '#ffd23f'], [0, 1.6, '#ff9f43'], [.65, 2.1, '#ff5d7a'], [1.3, 1.5, '#ffffff']].forEach(([x, h, c], i) => { p.cyl(x, 1, 0, .06, h - .9, '#4aa84e', { seg: 5 }); p.ball(x + .18, 1.35, .05, .2, '#6cc95a', { seg: 6, sy: .35 }); for (let k = 0; k < 6; k++) p.ball(x + cos(k * 1.047) * .22, h + .1 + sin(k * 1.047) * .22, .06, .15, c, { seg: 5, sz: .5 }); p.ball(x, h + .1, .14, .14, i === 1 ? '#8a5a34' : '#ffb800', { seg: 6 }); });
        p.part(0, 2.7, .4, q => { q.ball(0, 0, 0, .06, INK, { seg: 5, sz: 3 }); for (const s of [-1, 1]) { q.ball(s * .24, .04, -.08, .22, '#4db8f0', { seg: 7, sy: .15 }); q.ball(s * .18, .04, .16, .14, '#8fdcff', { seg: 6, sy: .15 }); } }, (g, t) => { g.position.set(sin(t * .9) * 1.3, 2.7 + sin(t * 2.3) * .25, .45); g.rotation.set(.7, sin(t * .9) * .8, sin(t * 14) * .5); });
      } }] },
    { id: 'den', name: 'Đèn ngủ', x: -4.9, z: -6.3, stand: [-4.9, -4.2], side: [-3.3, -4.2, -6.6, -3.1], box: 1, h: 3.5, solid: [1.5, 1.5], items: [
      { icon: '🌙', vi: 'Đèn mặt trăng!', en: 'A moon lamp!', act: 'glow', build(p) { p.cyl(0, 0, 0, .7, .2, '#7a6bd6', { seg: 14 }); p.cyl(0, .2, 0, .09, 1.2, '#7a6bd6', { seg: 7 }); }, glow(p) { for (let i = 0; i < 11; i++) { const u = i / 10, a = -2.25 + u * 4.5, r = .1 + sin(u * PI) * .27; p.ball(-cos(a) * .8 + .15, 2.2 + sin(a) * .85, 0, r, '#ffe27a', { seg: 8, flat: 1 }); } star(p, .5, 2.35, .05, .34, '#fff6c9'); } },
      { icon: '🍄', vi: 'Đèn cây nấm!', en: 'A mushroom lamp!', act: 'glow', build(p) { p.cyl(0, 0, 0, .7, .2, '#6cc95a', { seg: 14 }); for (const [x, z] of [[-.45, .3], [.45, .35], [.1, .55]]) p.cone(x, .2, z, .1, .35, '#8ddb6a', { seg: 5 }); }, glow(p) { p.cyl(0, .2, 0, .36, 1.5, '#fff6df', { seg: 10, r2: .28, flat: 1 }); p.ball(0, 1.75, 0, 1, '#ff7a6b', { seg: 14, sy: .72, flat: 1 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047 + .5) * .72, 2.1, sin(i * 1.047 + .5) * .72, .17, '#fffbe8', { seg: 6, flat: 1 }); p.ball(0, 2.47, 0, .18, '#fffbe8', { seg: 6, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .13, 1, .32, .06, INK, { seg: 5, flat: 1 }); } },
      { icon: '🌟', vi: 'Đèn ngôi sao!', en: 'A star lamp!', act: 'glow', build(p) { p.cyl(0, 0, 0, .7, .2, '#ff7aa2', { seg: 14 }); p.cyl(0, .2, 0, .09, 1.2, '#ff7aa2', { seg: 7 }); }, glow(p) { star(p, 0, 2.25, 0, 1.15, '#ffd84d'); for (const s of [-1, 1]) p.ball(s * .17, 2.3, .34, .07, INK, { seg: 5, flat: 1 }); p.ball(0, 2.12, .35, .07, '#ff7aa2', { seg: 5, flat: 1 }); } }] },
    { id: 'thu', name: 'Thú nhún', x: -9, z: 2.9, stand: [-6.7, 3.1], pal: [-6.4, .7], box: 1.3, h: 2.6, solid: [2.6, 1.6], items: [
      { icon: '🐴', vi: 'Ngựa gỗ!', en: 'A rocking horse!', act: 'ride', one: 1, seats: [[-.1, 1.12, 0, PI / 2]], move: (u, t) => ({ rz: sin(t * 5) * .2 * Math.min(1, sin(u * PI) * 3) }), hop: 1, build(p) {
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = -.6 + i * .3; p.box(sin(a) * 1.7, .06 + (1 - cos(a)) * 1.7, s * .45, .56, .13, .14, '#ff7a6b', { rz: a }); } for (const s of [-1, 1]) for (const x of [-.55, .5]) p.cyl(x, .15, s * .4, .1, .75, '#c98a4b', { seg: 6 });
        p.ball(0, 1, 0, .85, '#d9a066', { seg: 10, sy: .5, sz: .5 }); p.cyl(.6, 1.05, 0, .26, .75, '#d9a066', { rz: -.5, seg: 8 }); p.ball(1.1, 1.75, 0, .36, '#d9a066', { seg: 8, sz: .75 }); p.ball(1.4, 1.62, 0, .24, '#fff0d4', { seg: 7 }); for (const s of [-1, 1]) { p.cone(.95, 2, s * .15, .09, .28, '#d9a066', { seg: 5 }); p.ball(1.2, 1.85, s * .25, .06, INK, { seg: 5 }); }
        for (let i = 0; i < 4; i++) p.ball(.86 - i * .13, 1.95 - i * .22, 0, .16, '#7a4a26', { seg: 6 }); p.ball(-.9, 1.05, 0, .17, '#7a4a26', { seg: 6, sy: 1.9 }); p.soft(-.1, 1.32, 0, .7, .16, .8, '#4db8f0', { b: .06 }); p.cyl(.72, 1.6, -.4, .05, .8, '#ffd23f', { rx: PI / 2, seg: 5 });
      } },
      { icon: '🦆', vi: 'Vịt nhún!', en: 'A bouncy duck!', act: 'ride', one: 1, seats: [[-.2, 1.3, 0, PI / 2]], move: (u, t) => ({ y: Math.abs(sin(t * 5)) * .35 * Math.min(1, sin(u * PI) * 3), rz: sin(t * 5) * .07 }), hop: 1, build(p) {
        p.cyl(0, 0, 0, .8, .14, '#7a6bd6', { seg: 14 }); for (let i = 0; i < 3; i++) p.ring(0, .22 + i * .14, 0, .34, .06, '#8a93a8', { rx: PI / 2, seg: 10 }); p.ball(-.05, 1.05, 0, .95, '#ffd84d', { seg: 12, sy: .58, sz: .68 }); p.cone(-.75, 1.1, 0, .3, .6, '#ffd84d', { rz: .9, seg: 6 }); p.ball(.75, 1.75, 0, .42, '#ffd84d', { seg: 10 }); p.ball(1.15, 1.66, 0, .22, '#ff9f43', { seg: 7, sy: .4, sz: 1.1 });
        for (const s of [-1, 1]) { p.ball(.92, 1.87, s * .32, .07, INK, { seg: 5 }); p.ball(-.15, 1.05, s * .58, .42, '#ffc53d', { seg: 7, sz: .3, sy: .6 }); } p.ball(.6, 2.2, 0, .12, '#ffc53d', { seg: 5, sy: 1.6 }); p.cyl(.45, 1.65, -.45, .05, .9, '#ff5d7a', { rx: PI / 2, seg: 5 });
      } },
      { icon: '🚗', vi: 'Ô tô con!', en: 'A little car!', act: 'ride', one: 1, seats: [[-.25, .85, 0, PI / 2]], move: (u, t) => ({ x: sin(u * PI) * 2.2, y: Math.abs(sin(t * 17)) * .03 }), build(p) {
        p.soft(0, .28, 0, 2.5, .62, 1.3, '#ff5d5d', { b: .22 }); p.soft(-.9, .75, 0, .55, .5, 1.2, '#ff5d5d', { b: .15 }); p.soft(-.25, .82, 0, .7, .14, .8, '#fff3df', { b: .06 }); p.box(.48, .85, 0, .08, .42, 1.05, '#bfeaff', { rz: .3 }); p.ring(.25, 1.02, 0, .2, .04, INK, { ry: PI / 2, seg: 10 });
        for (const x of [-.75, .8]) for (const s of [-1, 1]) { p.cyl(x, .32, s * .5 + (s > 0 ? 0 : -.24), .32, .24, '#39324f', { rx: PI / 2, seg: 10 }); p.cyl(x, .32, s > 0 ? .72 : -.76, .16, .04, '#ffffff', { rx: PI / 2, seg: 8 }); } for (const s of [-1, 1]) p.ball(1.2, .62, s * .38, .14, '#fff3b0', { seg: 6 }); p.box(0, .5, .66, 1.8, .12, .04, '#ffd23f');
      } }] },
    { id: 'leu', name: 'Góc trốn', x: 8.7, z: -4.8, stand: [8.7, -1.7], box: 1.8, h: 4.4, solid: [4.2, 3], items: [
      { icon: '⛺', vi: 'Lều vải!', en: 'A play tent!', act: 'hide', seats: [[-.55, .55, 1.6, 0], [.6, .55, 1.6, 0]], build(p) {
        p.cyl(0, 0, 0, 2.1, 3.5, '#fff3df', { r2: .16, seg: 6, ry: PI / 6 }); for (const [y, r, c] of [[.5, 1.86, '#ff8fb0'], [1.45, 1.33, '#4db8f0'], [2.4, .8, '#ffd23f']]) p.cyl(0, y, 0, r, .36, c, { r2: r - .2, seg: 6, ry: PI / 6 });
        for (let i = 0; i < 4; i++) p.cyl(0, 3.3, 0, .05, .7, '#8a5a34', { rz: .4 * cos(i * 1.57), rx: .4 * sin(i * 1.57), seg: 5 }); p.at(0, 0, 1.5, 0, q => q.raw(roofG(), 0, 0, 0, 1.75, 2, .3, '#8a5fc4', { rx: -.46, flat: 1 })); p.soft(0, 0, 1.65, 2.2, .16, 1.2, '#ffd9a8', { b: .06 });
        for (let i = 0; i < 6; i++) { const a = i / 5; p.ball(-1.6 + a * 3.2, 1.05 + sin(a * PI) * 1.4, 1.55 - sin(a * PI) * .85, .12, RB[i], { seg: 5 }); } p.ball(1.5, .3, 1.7, .32, '#a8744a', { seg: 7 }); p.ball(1.5, .75, 1.7, .25, '#a8744a', { seg: 7 }); for (const s of [-1, 1]) { p.ball(1.5 + s * .18, .96, 1.7, .09, '#a8744a', { seg: 5 }); p.ball(1.5 + s * .09, .8, 1.93, .04, INK, { seg: 4 }); }
      } },
      { icon: '🏰', vi: 'Lâu đài!', en: 'A castle!', act: 'hide', wave: 1, seats: [[-.62, 1.75, .55, 0], [.62, 1.75, .55, 0]], build(p) {
        p.box(0, 0, .55, 3.2, 1.7, .5, '#ffc4d6'); p.box(0, 0, -1, 3.2, 2.2, .5, '#ffb0c8'); for (const s of [-1, 1]) { p.box(s * 1.45, 0, -.2, .4, 1.8, 1.4, '#ffb0c8'); for (const z of [.55, -1]) { p.cyl(s * 1.7, 0, z, .55, z > 0 ? 2.3 : 3, '#ffd9e6', { seg: 10 }); p.cone(s * 1.7, z > 0 ? 2.3 : 3, z, .75, 1.1, '#8f7bea', { seg: 10 }); } p.box(s * 1.7, 1.45, 1.08, .26, .45, .06, '#6b5ac9'); }
        for (const x of [-.95, 0, .95]) p.box(x, 1.7, .74, .4, .28, .14, '#ffe3ec'); p.box(0, 0, .8, 1, .85, .06, '#a0673c'); p.cyl(0, .85, .8, .5, .06, '#a0673c', { rx: PI / 2, seg: 12 }); p.box(0, .1, .84, .05, 1.1, .05, '#7a4a26'); heart(p, 0, 2.7, -.72, .35, '#ff5d7a'); p.box(0, 2.2, -1, .7, .85, .5, '#ffd9e6');
        p.part(0, 4.05, .55, q => { for (const s of [-1, 1]) q.box(s * 1.7 + .28, -.55, 0, .55, .34, .05, s > 0 ? '#ffd23f' : '#4db8f0'); for (const s of [-1, 1]) q.cyl(s * 1.7, -.7, 0, .03, .55, '#7a5236', { seg: 4 }); }, (g, t) => { g.rotation.x = sin(t * 3) * .12; });
      } },
      { icon: '🔴', vi: 'Hồ bóng!', en: 'A ball pit!', act: 'hide', balls: 1, seats: [[-.7, .75, .1, 0], [.75, .75, 0, 0]], build(p) {
        p.cyl(0, 0, 0, 1.95, .55, '#4db8f0', { seg: 18 }); p.ring(0, .3, 0, 1.95, .3, '#8fdcff', { rx: PI / 2, seg: 18 }); p.ring(0, .75, 0, 1.95, .27, '#ffffff', { rx: PI / 2, seg: 18 }); for (let i = 0; i < 20; i++) { const r = .38 * Math.sqrt(i), a = i * 2.4; p.ball(cos(a) * r, .62 + (i % 3) * .07, sin(a) * r, .27, RB[i % 6], { seg: 5 }); }
        for (const s of [-1, 1]) p.cyl(s * 1.75, .7, -.9, .1, 2.4, '#ffd23f', { seg: 6 }); for (let i = 0; i < 9; i++) p.ball(-1.75 + i * .4375, 3.1 + sin(i / 8 * PI) * .55, -.9, .26, RB[i % 6], { seg: 6 });
      } }] },
    { id: 'nhac', name: 'Góc nhạc', x: 8.9, z: 3.1, stand: [8.9, 1.3], box: 1.2, h: 1.7, solid: [3.2, 1.3], items: [
      { icon: '🎶', vi: 'Đàn gõ cầu vồng!', en: 'A rainbow xylophone!', act: 'music', build(p) { for (const s of [-1, 1]) p.box(0, .5, s * .32, 3, .14, .14, '#c98a4b', { ry: s * .1 }); for (const s of [-1, 1]) for (const z of [-.35, .35]) p.cyl(s * 1.2, 0, z, .09, .5, '#c98a4b', { seg: 6 }); ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#6b7bea', '#b48cff'].forEach((c, i) => { p.soft(-1.26 + i * .42, .64, 0, .35, .14, 1.45 - i * .1, c, { b: .05 }); }); for (const s of [-1, 1]) { p.cyl(s * .5, .86, -.1, .035, .9, '#8a5a34', { rx: -1.3, ry: 0, seg: 5 }); p.ball(s * .5, .87, -.12, .13, '#ffffff', { seg: 6 }); } } },
      { icon: '🥁', vi: 'Dàn trống!', en: 'A drum set!', act: 'music', drum: 1, build(p) { const d = (x, z, r, h, c) => { p.cyl(x, 0, z, r, h, c, { seg: 14 }); p.ring(x, h, z, r, .05, '#ffd23f', { rx: PI / 2, seg: 14 }); p.cyl(x, h, z, r * .94, .04, '#fffaf0', { seg: 14, flat: 1 }); for (let i = 0; i < 6; i++) p.box(x + cos(i * 1.047) * r, .1, z + sin(i * 1.047) * r, .06, h - .15, .06, '#ffffff'); }; d(0, 0, .72, .8, '#ff5d7a'); d(-1.15, .05, .45, .65, '#4db8f0'); d(1.1, .05, .42, .75, '#7ed957'); star(p, 0, .42, .74, .3, '#ffd23f'); p.cyl(1.55, 0, -.4, .04, 1.1, '#8a93a8', { seg: 5 }); p.cyl(1.55, 1.1, -.4, .4, .04, '#ffd23f', { seg: 12 }); } },
      { icon: '🎹', vi: 'Đàn pi-a-nô!', en: 'A little piano!', act: 'music', build(p) { p.soft(0, .35, .12, 3, .55, 1, '#ff8fb0', { b: .12 }); p.box(0, .82, -.38, 2.8, .1, .55, '#fffaf0'); for (const s of [-1, 1]) for (const z of [-.45, .5]) p.cyl(s * 1.25, 0, z, .1, .4, '#ffffff', { seg: 6 }); for (let i = 0; i < 9; i++) p.box(-1.24 + i * .31, .92, -.4, .28, .05, .5, '#ffffff', { flat: 1 }); for (const i of [0, 1, 3, 4, 5, 7]) p.box(-1.08 + i * .31, .95, -.32, .15, .07, .3, INK); p.box(0, .88, .2, 1.5, .1, .4, '#ffb3c8'); heart(p, 0, .58, .63, .2, '#ffffff'); } }] },
    { id: 'tranh', name: 'Bức tranh', x: 2.9, y: 3.3, z: -7.3, stand: [2.9, -5.3], box: 1.1, h: 4.9, items: [
      { icon: '🐳', vi: 'Tranh cá voi!', en: 'A whale picture!', act: 'art', bit: '#8fdcff', build(p) {
        frame(p, '#bfeaff', '#fff3d0'); p.box(0, -1.25, .12, 3.6, .95, .1, '#2f8fd8', { flat: 1 }); for (let i = 0; i < 9; i++) p.ball(-1.6 + i * .4, -.32, .18, .2, i % 2 ? '#4db8f0' : '#2f8fd8', { seg: 6, sz: .3, sy: .6, flat: 1 }); p.ball(1.3, .8, .16, .28, '#ffd23f', { seg: 9, sz: .3 });
        p.part(-.1, -.2, .24, q => { q.ball(0, 0, 0, .85, '#3f6fd8', { seg: 12, sy: .62, sz: .28 }); q.ball(.12, -.2, .07, .66, '#e2f2ff', { seg: 10, sy: .42, sz: .26 }); q.ball(-.95, .38, 0, .3, '#3f6fd8', { seg: 7, sz: .35, sy: .6 }); q.ball(-.72, .16, 0, .24, '#3f6fd8', { seg: 7, sz: .5 }); q.ball(.45, .08, .22, .07, INK, { seg: 5 }); for (const s of [-1, 0, 1]) q.ball(.1 + s * .2, .85 - Math.abs(s) * .1, 0, .13, '#ffffff', { seg: 6, sz: .5 }); q.box(.1, .5, 0, .08, .3, .06, '#ffffff'); }, (g, t) => { g.position.y = -.2 + sin(t * 1.6) * .1; g.rotation.z = sin(t * 1.6 + 1) * .08; });
      } },
      { icon: '🦕', vi: 'Tranh khủng long!', en: 'A dinosaur picture!', act: 'art', bit: '#ffb3c8', heart: 1, build(p) {
        frame(p, '#fff0b8', '#bfeaff'); p.box(0, -1.25, .12, 3.6, .7, .1, '#7ed957', { flat: 1 }); p.cone(-1.15, -.6, .14, .7, 1.1, '#b9a0e8', { seg: 4, flat: 1 }); p.box(1.45, -.6, .16, .1, .7, .08, '#8a5a34'); p.ball(1.45, .25, .18, .36, '#4aa84e', { seg: 7, sz: .4 });
        p.part(0, -.35, .28, q => { q.ball(-.15, 0, 0, .62, '#2fb7a8', { seg: 10, sy: .68, sz: .35 }); for (const x of [-.5, -.2, .15]) q.box(x, -.62, 0, .18, .4, .14, '#2aa091'); for (let i = 0; i < 6; i++) q.ball(.35 + i * .1, .2 + i * .19, 0, .22 - i * .012, '#2fb7a8', { seg: 6, sz: .5 }); q.ball(1.02, 1.2, .02, .28, '#2fb7a8', { seg: 8, sy: .75, sz: .6 }); q.ball(1.06, 1.28, .17, .05, INK, { seg: 5 }); for (let i = 0; i < 4; i++) q.ball(-.75 - i * .14, -.05 + i * .07, 0, .2 - i * .04, '#2fb7a8', { seg: 6, sz: .5 }); for (let i = 0; i < 4; i++) q.ball(-.45 + i * .22, .02 + (i % 2) * .16, .2, .08, '#ffd23f', { seg: 5, sz: .5 }); }, (g, t) => { g.rotation.z = sin(t * 1.8) * .06; });
      } },
      { icon: '☀️', vi: 'Tranh mặt trời!', en: 'A sunny picture!', act: 'art', bit: '#ffd23f', build(p) {
        frame(p, '#8fdcff', '#d9f5ff'); p.box(0, -1.25, .12, 3.6, .55, .1, '#7ed957', { flat: 1 }); p.ball(-1.1, -.85, .16, .8, '#6cc95a', { seg: 8, sy: .5, sz: .1 }); p.ball(1, -.9, .16, .9, '#8ddb6a', { seg: 8, sy: .5, sz: .1 }); p.box(1.05, -.55, .26, .55, .5, .08, '#fff3df'); p.roof(1.05, -.05, .26, .8, .4, .1, '#ff5d5d'); p.box(1.05, -.55, .32, .16, .28, .04, '#a0673c'); for (const [x, y] of [[-1.2, .75], [1.2, .85]]) for (const k of [-1, 0, 1]) p.ball(x + k * .22, y + (k ? 0 : .08), .16, .2, '#ffffff', { seg: 6, sz: .3, flat: 1 });
        p.part(0, .25, .24, q => { for (let i = 0; i < 10; i++) q.cone(cos(i * .628) * .52, sin(i * .628) * .52, 0, .12, .32, '#ff9f43', { rz: i * .628 - PI / 2, seg: 4, flat: 1 }); q.ball(0, 0, 0, .52, '#ffd23f', { seg: 12, sz: .3, flat: 1 }); }, (g, t) => { g.rotation.z = t * .5; }); eyes(p, 0, .32, .45, .17, .06); p.ball(0, .12, .44, .07, '#ff5d7a', { seg: 5 });
      } }] },
  ];
  let _arc = null; function arc() { return _arc || (_arc = new window.THREE.TorusGeometry(1, .075, 5, 12, PI)); }
  let _rg = null; function roofG() { if (_rg) return _rg; const T = window.THREE, s = new T.Shape([[-.5, 0], [.5, 0], [0, 1]].map(a => new T.Vector2(...a))); return (_rg = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5)); }

  // hộp quà (mở được) và hộp gỗ khoá
  const gift = (p, s, on) => {
    const k = s.box, c = on ? '#ff5d7a' : '#c9b79a', r = on ? '#ffd23f' : '#a8957a';
    if (s.roll) { p.cyl(-1.6, .42, -1.6, .42, 3.2, on ? '#8f7bea' : '#c9b79a', { rz: -PI / 2, seg: 12 }); for (const x of [-1.62, 1.62]) p.cyl(x - .02, .42, -1.6, .3, .04, on ? '#cdb4ff' : '#ddd0b8', { rz: -PI / 2, seg: 10 }); for (const x of on ? [-.9, .9] : [0]) p.cyl(x - .12, .42, -1.6, .46, .24, r, { rz: -PI / 2, seg: 12 }); return; }
    const y = s.y ? -k * .55 : 0, z = s.y ? .5 : 0, w = k * 1.25, h = k, d = s.y ? .7 : Math.min(k * 1.1, 1.6);
    p.soft(0, y, z, w, h, d, c, { b: .08 }); p.soft(0, y + h * .86, z, w + .18, h * .22, d + .18, on ? '#ff7f96' : '#d8c8ac', { b: .06 }); p.box(0, y, z, w * .2, h * 1.09, d + .2, r);
    if (on) { p.box(0, y + h * .35, z, w + .04, h * .16, d + .04, r); for (const e of [-1, 1]) p.ball(e * k * .24, y + h * 1.25, z, k * .24, r, { seg: 7, sy: .65, sz: .5, rz: e * .4 }); p.ball(0, y + h * 1.18, z, k * .11, '#ffb800', { seg: 6 }); }
    else { p.ring(0, y + h * .62, z + d / 2 + .12, k * .13, k * .035, '#8a93a8', { seg: 10 }); p.soft(0, y + h * .3, z + d / 2 + .1, k * .4, k * .32, .16, '#ffd23f', { b: .05 }); p.ball(0, y + h * .47, z + d / 2 + .19, k * .06, INK, { seg: 6 }); }
  };

  // ---------- diễn: mỗi món làm một việc vui chừng 3 giây
  const HIP = () => (bean() ? [.4, .5] : [.5, .4]);
  // hai bé ngồi lên món đồ, đi theo món đồ
  function ride(m, o, it, ms) {
    const T = window.THREE, g = o.g, v = new T.Vector3(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), b0 = g.position.clone(), who = [C.hero.a, C.pal.a], hip = HIP(), t0 = C.now, dur = (C.auto ? 60 : ms) / 1000;
    const k = t => {
      const u = Math.min(1, (t - t0) / dur), mv = it.move ? it.move(u, t) : {}; g.position.set(b0.x + (mv.x || 0), b0.y + (mv.y || 0), b0.z); g.rotation.set(0, 0, mv.rz || 0); FX.fire = it.fire ? Math.min(1, sin(u * PI) * 3) : 0; g.updateWorldMatrix(true, false);
      it.seats.forEach((s, i) => { const a = who[i]; a.pose(it.wave ? 'wave' : 'sit', t + i * .4); q.setFromAxisAngle(up, s[3]); a.root.quaternion.copy(g.quaternion).multiply(q); v.set(s[0], s[1], s[2]).applyMatrix4(g.matrixWorld); a.root.position.set(v.x, v.y - (it.wave ? .55 : hip[i]), v.z); });
    };
    W.ticks.add(k); m.clean(() => { W.ticks.delete(k); FX.fire = 0; g.position.copy(b0); g.rotation.set(0, 0, 0); who.forEach(a => a.root.rotation.set(0, a.root.rotation.y, 0)); }); return m.nap(ms);
  }
  const drift = (m, x, y, z, n, draw, o = {}) => { for (let i = 0; i < n; i++) { const a = m.prop(p => draw(p, i), x, y, z, { shadow: false }), dx = ((i + .5) / n - .5) * (o.w || 4), h = (o.h || 2) * (.7 + ((i * 37) % 10) / 16); if (o.glow) a.g.children[0].material = C.nha.glow(); a.move(x + dx, y + h, z + (o.dz || .6), (o.ms || 1500) + i * 130, o.arc || 0).then(() => a.remove()).catch(() => {}); } };
  const TUNES = [[0, 2, 4, 7, 4, 2, 4, 0], [4, 4, 5, 7, 5, 4, 2, 4], [0, 4, 7, 9, 7, 4, 2, 0], [7, 5, 4, 2, 4, 5, 7, 7]], hz = n => 523.25 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16][n] / 12);
  const ACT = {
    ride: async (m, o, it) => { if (it.one) { P.yaw = -PI / 2; C.pal.anim = 'cheer'; } if (it.fire) { hiss(2.6, 500, .16); note(130, 1.4, 'sawtooth', .05, 420); } else if (it.hop) for (let i = 0; i < 6; i++) setTimeout(() => C.on && note(i % 2 ? 392 : 523, .12, 'triangle', .12), i * 500); else if (it.one) note(110, 2.4, 'sawtooth', .05, 180); else note(392, 1.2, 'sine', .12, 784); await ride(m, o, it, 3200); },
    glow: async (m, o) => { FX.dark = 1; m.clean(() => { FX.dark = 0; }); C.pal.anim = 'wave'; P.anim = 'wave'; [784, 988, 1175].forEach((f, i) => setTimeout(() => C.on && note(f, 1, 'sine', .1), i * 260)); await m.nap(500); drift(m, o.x, 2.2, o.z + .6, 9, p => star(p, 0, 0, 0, .24, '#fff0a0'), { glow: 1, w: 8, h: 3, dz: 1, ms: 2300 }); await m.nap(2700); FX.dark = 0; P.anim = 'idle'; await m.nap(400); },
    pet: async (m, o, it) => { P.anim = 'wave'; [659, 784, 1047].forEach((f, i) => setTimeout(() => C.on && note(f, .2, 'sine', .14, f * 1.3), i * 220)); drift(m, o.x, 1.6, o.z + 1, 8, p => (it.heart ? heart(p, 0, 0, 0, .22, it.bit) : p.ball(0, 0, 0, .16, it.bit, { seg: 6 })), { w: 3, h: 2.2, dz: .2 }); await m.nap(2300); P.anim = 'idle'; },
    art: async (m, o, it) => { G.sfx('star'); P.anim = 'cheer'; drift(m, o.x, 2.6, o.z + .6, 9, p => (it.heart ? heart(p, 0, 0, 0, .24, it.bit) : it.bit === '#ffd23f' ? star(p, 0, 0, 0, .28, it.bit) : p.ball(0, 0, 0, .18, it.bit, { seg: 6 })), { w: 5, h: -.6, arc: 1.8, dz: 1.8 }); await m.tween(1100, u => { o.g.scale.setScalar(1 + sin(u * PI) * .16); }); await m.nap(900); P.anim = 'idle'; },
    hide: async (m, o, it) => { G.sfx('pop'); if (it.balls) { hiss(.6, 900, .12); drift(m, o.x, .8, o.z, 9, (p, i) => p.ball(0, 0, 0, .27, RB[i % 6], { seg: 6 }), { w: 3.4, h: .1, arc: 2.6, dz: .2, ms: 1100 }); } [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => C.on && note(f, .16, 'triangle', .12), i * 170)); await ride(m, o, it, 3000); },
    music: async (m, o, it) => { const s = TUNES[Math.floor(Math.random() * TUNES.length)]; C.pal.anim = 'cheer'; for (let i = 0; i < s.length; i++) { P.anim = i % 2 ? 'wave' : 'idle'; if (it.drum) { note(i % 2 ? 190 : 110, .18, 'sine', .34, 60); if (i % 2) hiss(.12, 2600, .16); } else note(hz(s[i]), .5, it.icon === '🎹' ? 'sine' : 'triangle', .22); const x = o.x - 1.2 + s[i] * .28; drift(m, x, 1, o.z, 1, p => { p.ball(0, 0, 0, .2, RB[i % 6], { seg: 6, sz: .5 }); p.box(.16, .02, 0, .06, .62, .06, RB[i % 6]); p.box(.28, .5, 0, .28, .13, .06, RB[i % 6]); }, { w: 0, h: 2.6, dz: -.3 }); await m.nap(i % 4 === 3 ? 480 : 300); } P.anim = 'idle'; },
    dance: async (m, o) => { C.pal.spot = { x: o.x + 1.5, z: o.z + .6 }; await m.walk(o.x - 1, o.z + .6); const s = TUNES[Math.floor(Math.random() * TUNES.length)]; P.anim = 'cheer'; C.pal.anim = 'cheer'; drift(m, o.x, .3, o.z - .4, 9, (p, i) => star(p, 0, 0, 0, .24, RB[i % 6]), { w: 6, h: 3, ms: 2000 }); const y0 = P.yaw = 0; for (let i = 0; i < 8; i++) { note(hz(s[i]), .24, 'triangle', .18); P.yaw = y0 + i * PI / 4; await m.nap(290); } P.yaw = 0; P.anim = 'idle'; },
  };
  const LOCK = ['Con giúp mọi người thì mở được hộp này.', 'Help a friend to open this!'];

  async function use(s, m) {
    const N = C.nha, i = SLOTS.indexOf(s), r = C.in; if (!r || !N.stat) return; const x = r.x + s.x, z = r.z + s.z, st = N.stat(i); m.freeze(true); m.clean(() => { C.pal.anim = null; P.anim = 'idle'; });
    if (!st.gift && !st.own) {                                            // chưa có quà: hộp lắc lư
      const g = N.group(i); G.sfx('pop'); const t = m.tween(700, u => { g.rotation.z = sin(u * PI * 5) * .07; }).then(() => { g.rotation.z = 0; }); m.clean(() => { g.rotation.z = 0; }); await m.say(bean() ? EN(LOCK[1]) : LOCK[0]); await t; return;
    }
    if (s.side) { C.pal.spot = { x: r.x + s.side[2], z: r.z + s.side[3] }; await m.walk(r.x + s.side[0], r.z + s.side[1]); } P.yaw = Math.atan2(x - P.x, z - P.z); if (!s.side) C.pal.spot = s.pal ? { x: r.x + s.pal[0], z: r.z + s.pal[1] } : { x: P.x + (s.x > 0 ? -1.9 : 1.9), z: P.z + .9 }; m.shot({ x: x + (s.x < -6 ? 1 : s.x > 6 ? -1 : 0), z: z + 1.4, y: s.y ? 2.8 : 1.7, yaw: 0, dist: s.roll ? 14 : 12.5, pitch: .4 });
    if (st.gift || st.own > 1) {
      const g0 = N.group(i); if (st.gift) { G.sfx('pop'); await m.tween(650, u => { g0.rotation.z = sin(u * PI * 6) * .08; g0.scale.setScalar(1 + u * .12); }); }
      await m.tween(200, u => { g0.scale.setScalar(Math.max(.01, 1 - u)); }); N.next(i); const g = N.group(i); g.scale.setScalar(.01); m.clean(() => g.scale.setScalar(1)); G.sfx(st.gift ? 'win' : 'star');
      drift(m, x, s.y || 1, z + .8, st.gift ? 9 : 5, (p, k) => star(p, 0, 0, 0, .26, RB[k % 6]), { w: 5, h: 2.2, ms: 1000 }); await m.tween(520, u => { g.scale.setScalar(Math.max(.01, u + sin(u * PI) * .25)); }); g.scale.setScalar(1);
    }
    const it = s.items[N.stat(i).put], talk = m.say(bean() ? EN(it.en) : it.vi); talk.catch(() => {}); await Promise.all([talk, ACT[it.act](m, { g: N.group(i), x, z }, it)]);
  }

  Object.assign(C.nha = C.nha || {}, { slots: SLOTS, FX, gift, star });
  C.room({
    id: 'nhacuabum', block: 'home', door: [8.7, -2.9], icon: '🌳', name: 'Nhà cây của hai bé', size: [24, 15], wall: '#a9e2d6', floor: '#e6b577', plank: '#d09a5c', bg: '#bfeaf5', high: 6.4,
    build(p) {
      const wood = '#b9793f', dk = '#8f5e38';
      for (let i = -5; i <= 5; i++) p.box(i * 2.2, .5, -7.47, .07, 5.9, .05, '#8fd0c3'); for (const s of [-1, 1]) { for (const z of [-5, -2.5, 0, 2.5, 5]) p.box(s * 11.97, .5, z, .05, 5.9, .07, '#8fd0c3'); p.box(s * 11.8, 0, -7.3, .5, 6.6, .5, wood); p.box(s * 11.9, 6.2, 0, .5, .35, 15, wood); p.box(s * 11.9, 0, 7.3, .5, 6.4, .4, wood); } p.box(0, 6.2, -7.35, 24, .35, .5, wood);
      // thân cây lớn xuyên qua nhà, cành lá, tổ chim
      p.cyl(5.9, 0, -6.7, .95, 6.6, dk, { r2: .7, seg: 9 }); p.post(5.9, -6.7, .95); for (let i = 0; i < 5; i++) p.ball(5.9 + cos(i * 1.257) * .85, .12, -6.6 + sin(i * 1.257) * .8, .42, dk, { seg: 6, sy: .6 }); p.cyl(6.3, 4.6, -6.5, .22, 1.7, dk, { rz: -1.1, r2: .14, seg: 6 }); p.cyl(5.9, 2.2, -5.85, .34, .12, '#5a3a22', { rx: PI / 2, seg: 10 });
      for (const [x, y, z, r] of [[5, 6.5, -6.7, 1.1], [6.4, 6.9, -6.7, 1.2], [7.9, 6.3, -6.8, .9], [3.8, 6.8, -7, .8], [-11.4, 6.6, -6.9, 1], [-10.2, 7, -7, .9], [11.5, 6.6, -6.8, 1.1], [10.4, 7, -7, .8]]) p.ball(x, y, z, r, x % 2 > .5 ? '#6cc95a' : '#57b84a', { seg: 8, sy: .75 }); for (const [x, y] of [[4.6, 6], [6.9, 6.2], [-10.6, 6.3], [11, 6.1]]) p.ball(x, y, -5.95, .17, '#ff5d5d', { seg: 6 });
      p.part(7.6, 5.05, -6.2, q => { q.ball(0, 0, 0, .5, '#c98a4b', { seg: 8, sy: .5 }); q.ball(-.05, .4, 0, .28, '#4db8f0', { seg: 8 }); q.ball(-.05, .7, .06, .2, '#4db8f0', { seg: 8 }); q.cone(-.05, .68, .22, .06, .16, '#ff9f43', { rx: PI / 2, seg: 5 }); for (const s of [-1, 1]) q.ball(-.05 + s * .1, .75, .2, .035, INK, { seg: 4 }); }, (g, t) => { g.rotation.y = sin(t * 1.1) * .6; g.position.y = 5.05 + Math.max(0, sin(t * 3)) * .08; });
      // cửa sổ tròn nhìn ra vòm lá
      for (const [x, y, r] of [[-8.7, 4.3, 1.05]]) { p.cyl(x, y, -7.48, r + .2, .14, wood, { rx: PI / 2, seg: 18 }); p.cyl(x, y, -7.4, r, .12, '#bfeaff', { rx: PI / 2, seg: 18, flat: 1 }); for (const [a, b, k] of [[-.4, -.5, .42], [.35, -.55, .5], [.05, -.62, .4]]) p.ball(x + a * r, y + b * r, -7.24, k * r, '#7ed069', { seg: 7, sz: .15 }); p.box(x, y - r, -7.22, .09, r * 2, .05, '#fffaf0'); p.box(x, y - .05, -7.22, r * 2, .09, .05, '#fffaf0'); }
      // dây đèn màu dọc tường sau
      for (let i = 0; i < 24; i++) { const x = -11 + i * .95, y = 5.85 - Math.abs(sin(i * .52)) * .4; if (Math.abs(x - 5.9) < 1) continue; p.ball(x, y, -7.15, .13, RB[i % 6], { seg: 5, flat: 1 }); p.box(x + .47, y + .1, -7.2, .96, .03, .03, '#5b6478'); }
      // kệ thấp dưới bức tranh: sách và khối xếp; thước đo chiều cao; đồng hồ quả lắc
      p.box(2.9, 0, -7, 3.6, .9, .8, '#ffd9a8', { solid: true }); p.box(2.9, .12, -6.66, 3.3, .62, .16, '#c9945a'); for (let i = 0; i < 12; i++) p.box(1.5 + i * .25, .14, -6.55, .18, .42 + (i % 3) * .07, .2, RB[(i * 5) % 6]); [['#ff6b6b', 0, 0], ['#4db8f0', .42, 0], ['#ffd23f', .2, .38]].forEach(([c, a, b]) => p.soft(4 + a, .9 + b, -6.95, .36, .36, .36, c, { b: .05 }));
      p.box(-11.85, .5, .2, .08, 4.2, .75, '#fff3c4'); for (let i = 0; i < 9; i++) p.box(-11.79, .8 + i * .42, i % 2 ? .05 : .2, .05, .06, i % 2 ? .35 : .65, RB[i % 6]); heart(p, -11.7, 4.9, .2, .3, '#ff5d7a');
      p.box(11.75, 2.7, .4, .35, 1.7, 1.3, wood); p.cyl(11.55, 3.6, .4, .5, .06, '#fffaf0', { rz: PI / 2, seg: 14, flat: 1 }); p.box(11.47, 3.6, .4, .04, .34, .06, INK); p.box(11.47, 3.57, .52, .04, .06, .3, INK); p.part(11.55, 2.75, .4, q => { q.box(0, -.95, 0, .05, .95, .07, '#ffd23f'); q.ball(0, -1, 0, .2, '#ffd23f', { seg: 8, sz: 1, flat: 1 }); }, (g, t) => { g.rotation.x = sin(t * 3) * .3; });
      // chuông gió máy bay treo giữa nhà
      p.part(-1.4, 6.5, -3.4, q => { q.ring(0, 0, 0, 1.3, .06, wood, { rx: PI / 2, seg: 14 }); for (let i = 0; i < 4; i++) { const x = cos(i * 1.571) * 1.3, z = sin(i * 1.571) * 1.3; q.cyl(x, -.8, z, .02, .8, '#7a5236', { seg: 4 }); q.at(x, -1, z, -i * 1.571, r => { r.ball(0, 0, 0, .17, RB[i], { seg: 7, sz: 2.3 }); r.box(0, 0, .05, 1, .05, .24, '#ffffff'); r.box(0, .02, -.32, .36, .05, .13, '#ffffff'); }); } }, (g, t) => { g.rotation.y = -t * .5; });
      // chỗ để đồ: tấm lát sáng màu
      for (const s of SLOTS) if (s.solid) { p.slab(s.x, s.z, s.solid[0] + .5, s.solid[1] + .5, '#f7d9a6', .05); p.solid(s.x, s.z, s.solid[0], s.solid[1]); }
      p.disc(0, 0, 3.35, '#f7d9a6', .05, { seg: 30 });
      // giỏ bóng, giày của hai bé, chậu cây
      p.cyl(11, 0, 6.3, .62, .8, '#c98a4b', { r2: .75, seg: 10, solid: true }); [[-.25, .1, 0], [.28, -.1, 1], [0, .32, 2], [.02, -.3, 3]].forEach(([a, b, c]) => p.ball(11 + a, .9, 6.3 + b, .32, RB[c * 2 % 6], { seg: 7 })); for (const [x, c] of [[-3.2, '#4db8f0'], [-2.6, '#ff7aa2']]) for (const s of [0, .24]) p.ball(x + s, .14, 6.8, .11, c, { seg: 6, sz: 1.8 });
      p.cyl(-11, 0, 6.4, .5, .6, '#ff8a5c', { r2: .6, seg: 9, solid: true }); for (let i = 0; i < 5; i++) p.ball(-11 + cos(i * 1.257) * .3, .95, 6.4 + sin(i * 1.257) * .3, .36, '#5bbf50', { seg: 6, sy: .9 });
      for (const [x, r] of [[-12.4, 1.2], [-10.6, 1], [-8.8, 1.1], [8.8, 1.1], [10.6, 1], [12.4, 1.2]]) p.ball(x, -1.3, 8.4, r, x % 1 ? '#6cc95a' : '#57b84a', { seg: 8, sy: .8 });   // vòm lá dưới sàn: nhà ở trên cây
    },
    enter: () => C.nha.enter && C.nha.enter(),
    spots: SLOTS.map((s, i) => ({ id: s.id, at: s.stand, icon: '🎁', name: s.name, h: s.h, r: s.r || 2.4, lines: () => [...(i ? [] : [LOCK[0], EN(LOCK[1])]), ...s.items.flatMap(t => [t.vi, EN(t.en)])], run: m => use(s, m) })),
  });
})();


// ===== Trong nhà: Nhà Gương và quầy trò chơi hội chợ ở Công Viên =====
// Gương thần có bóng của hai bé (cao kều, tròn xoe, tí hon, uốn éo), đổ tháp lon, câu vịt số, chuột chũi ú oà, máy gắp thú bông, kẹo bông
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN;
  const CREAM = '#fffaf0', CORAL = '#ff7a6b', SUN = '#ffd23f', MINT = '#5fd3b4', SKY = '#4db8f0', LILA = '#a98bf5', PINK = '#ff8fbc', INK = '#2b2140', GOLD = '#f5b52e', WOOD = '#c98a4b';
  const RAIN = [CORAL, SUN, MINT, SKY, LILA, PINK], bean = () => G.KID === 'bean', both = (v, e) => (bean() ? EN(e) : v), pick = a => a[Math.random() * a.length | 0];
  const note = (...a) => { if (!G.MUTE && G.BK && G.BK.note) G.BK.note(...a); };
  const smooth = u => u * u * (3 - 2 * u), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- những thứ còn nguyên sau khi chơi
  const MIR = [-11, -8.2, -5.4], MZ = -5.55;                                                    // ba tấm gương, mặt gương
  const TOYS = 4, IN = i => [4.85 + (i % 2) * 1.5, 1.62, -6.75 + (i >> 1) * .85], TABLE = i => [10.05 + (i % 2) * 1.3, 1.12, 4.9 + (i >> 1) * .95];   // thú bông trong máy, trên bàn quà
  const CAN = [[-.62, 0], [0, 0], [.62, 0], [-.31, .8], [.31, .8], [0, 1.6]], KNOCK = [5, 4, 3, 1, 2, 0];
  const HOLE = [[-1.5, -.55], [0, -.75], [1.5, -.55], [-.78, .55], [.78, .55]];
  const S = { mir: [0, 1, 2], turn: 0, side: 0, toy: Array.from({ length: TOYS }, (_, i) => ({ p: IN(i), s: 1, won: false })), can: CAN.map(() => [0, 0, 0, 0]), star: 0, floss: [0, 0, 0, 0], mole: [0, 0, 0, 0, 0], play: false, duck: -1, claw: [0, 0, 0] };

  // ---------- cọ nhẹ: bỏ mặt đáy, cầu ít mặt, để phòng đầy đồ mà vẫn nhẹ
  const mem = {}, geo = (k, f) => mem[k] || (mem[k] = f(window.THREE));
  const trim = g => { const I = g.index, N = g.attributes.normal, a = []; for (let i = 0; i < I.count; i += 3) { const k = [0, 1, 2].map(j => I.getX(i + j)); if (!k.every(v => N.getY(v) < -.9)) a.push(...k); } g.setIndex(a); return g; };
  const orb = k => geo('orb' + k, T => { const g = k === 2 ? new T.SphereGeometry(1, 8, 5) : k < 1 && k ? new T.OctahedronGeometry(1, k < 0 ? 0 : 1) : new T.IcosahedronGeometry(1, k); g.setAttribute('normal', g.attributes.position.clone()); return g; });
  const lite = p => {
    p.ball = function (x, y, z, r, c, o = {}) { const k = o.k != null ? o.k : r < .155 ? -1 : r < .25 ? 0 : r < .45 ? .5 : 2; return this.raw(orb(k), x, y, z, r * (k < 1 ? 1.07 : 1), r * (o.sy || 1) * (k < 1 ? 1.07 : 1), r * (o.sz || 1), c, o); };
    p.box = function (x, y, z, w, h, d, c, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(geo('box', T => trim(new T.BoxGeometry(1, 1, 1).translate(0, .5, 0))), x, y, z, w, h, d, c, o); };
    p.cyl = function (x, y, z, r, h, c, o = {}) { if (o.solid) this.post(x, z, r); const n = Math.min(o.seg || 12, r < .08 ? 4 : r < .2 ? 6 : 24), k = o.r2 == null ? 1 : o.r2 / r, op = o.open || !k || r < .08; return this.raw(geo(`cyl${n}_${k.toFixed(2)}_${op ? 1 : 0}`, T => trim((k ? new T.CylinderGeometry(k, 1, 1, n, 1, !!op) : new T.ConeGeometry(1, 1, n, 1, true)).translate(0, .5, 0))), x, y, z, r, h, r, c, o); };
    p.ring = function (x, y, z, r, k, c, o = {}) { const n = o.seg || 16; return this.raw(geo(`ring${n}_${(k / r).toFixed(2)}`, T => new T.TorusGeometry(1, k / r, 4, n)), x, y, z, r, r, r, c, o); };
    p.disc = function (x, z, r, c, y = .06, o = {}) { const n = o.seg || 18; return this.raw(geo('fan' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 }); };
    return p;
  };
  const pl = (p, x, y, z, w, h, c, o = {}) => p.raw(geo('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });        // tấm phẳng, mặt hướng nam
  const dot = (p, x, y, z, r, c, n = 8, o = {}) => p.raw(geo('dot' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1, ...o });                  // chấm tròn, mặt hướng nam
  const starGeo = () => geo('star', T => { const P = [0, 0, .3], I = []; for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .46 : 1; P.push(cos(a) * r, sin(a) * r, 0); I.push(0, i + 1, (i + 1) % 10 + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const q = g.toNonIndexed(); q.computeVertexNormals(); return q; });

  // ---------- nhiều vật rời trong một phần cử động: place(i, t) trả [x, y, z, cỡ, nghiêng]
  const multi = (p, x, y, z, n, draw, place, more) => {
    const ends = [];
    p.part(x, y, z, q => { lite(q); ends.length = 0; for (let i = 0; i < n; i++) { draw(q, i); ends.push(q.P.length / 3); } }, (g, t) => {
      const m = g.children[0], A = m.geometry.attributes.position, P = A.array, B = g.userData.base || (m.frustumCulled = false, g.userData.base = P.slice()); let v = 0;
      for (let i = 0; i < n; i++) { const [a, b, c, s = 1, r = 0] = place(i, t), k = cos(r) * s, h = sin(r) * s; for (const e = ends[i]; v < e; v++) { const u = B[v * 3], w = B[v * 3 + 1]; P[v * 3] = a + u * k - w * h; P[v * 3 + 1] = b + u * h + w * k; P[v * 3 + 2] = c + B[v * 3 + 2] * s; } }
      A.needsUpdate = true; if (more) more(g, t);
    });
  };

  // ---------- bóng trong gương: bản sao của bé, lật trước sau, kéo dãn theo từng tấm gương
  const KIND = [[.95, 1.55, 0], [1.5, .9, 0], [.48, .48, 0], [1, 1.2, 1]], twin = [{}, {}];
  function reflect(t) {
    const r = C.in; if (!r || !r.g) return;
    [C.hero.a, C.pal.a].forEach((a, i) => {
      const w = twin[i]; if (!a) return;
      if (w.src !== a.root) { if (w.g) w.g.removeFromParent(); w.src = a.root; w.g = a.root.clone(true); w.a = []; w.b = []; a.root.traverse(o => w.a.push(o)); w.g.traverse(o => w.b.push(o)); r.g.add(w.g); }
      const x = a.root.position.x - r.x, z = a.root.position.z - r.z, k = MIR.findIndex(m => Math.abs(m - x) < 1.25); w.g.visible = k >= 0 && z < -1.2; if (!w.g.visible) return;
      for (let j = 1; j < w.a.length; j++) { const o = w.a[j], c = w.b[j]; if (!c) break; c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); c.visible = o.visible; }
      const [sx, sy, wob] = KIND[S.mir[k]], q = wob ? sin(t * 4) : 0, e = Math.min(1.12, a.root.scale.x);
      w.g.position.set(clamp(x, MIR[k] - .3, MIR[k] + .3) - S.side * .1, .12 + a.root.position.y - .14, clamp(2 * MZ - z, -7.05, -6.35)); w.g.rotation.set(0, -a.root.rotation.y, q * .16); w.g.scale.set(sx * e * (1 + q * .22), sy * e * (1 - q * .15), -sx * e * .8);
    });
  }

  // ---------- vẽ từng thứ
  const face = (q, y, z, s = 1, nose = INK) => { for (const k of [-1, 1]) { dot(q, k * .14 * s, y + .05 * s, z + .035 * s, .06 * s, INK, 8); dot(q, k * .14 * s + .018, y + .075 * s, z + .04 * s, .02 * s, '#ffffff', 4); q.ball(k * .25 * s, y - .06 * s, z - .05 * s, .06 * s, '#ff9fb2', { seg: 5, sz: .5 }); } dot(q, 0, y - .04 * s, z + .05 * s, .045 * s, nose, 6); };
  const PLUSH = [['#c98a52', 'round'], ['#fff3f8', 'long'], ['#8bdc6a', 'top'], ['#ffb566', 'tri']];
  const plush = (q, i) => {
    const [c, ear] = PLUSH[i]; q.ball(0, .3, 0, .32, c, { seg: 9 }); q.ball(0, .28, .14, .22, CREAM, { seg: 7 }); q.ball(0, .8, .02, .32, c, { seg: 10 }); face(q, .82, .31);
    for (const k of [-1, 1]) { q.ball(k * .3, .42, .12, .11, c, { seg: 6 }); q.ball(k * .2, .1, .26, .13, c, { seg: 6 }); if (ear === 'long') q.ball(k * .13, 1.25, 0, .09, c, { seg: 6, sy: 3 }); else if (ear === 'tri') q.cone(k * .2, 1, 0, .12, .28, c, { seg: 5, rz: -k * .3 }); else q.ball(k * (ear === 'top' ? .16 : .25), 1.07, 0, .12, c, { seg: 6 }); }
    for (const k of [-1, 1]) q.cone(0, .56, .3, .09, .2, RAIN[(i * 2 + 3) % 6], { seg: 5, rz: k * PI / 2 });
  };
  const duck = (q, x, z, ry, c = '#ffd84d') => q.at(x, 0, z, ry, d => { d.ball(0, .2, 0, .4, c, { seg: 9, sy: .72, sz: 1.3 }); d.ball(0, .68, .3, .28, c, { seg: 9, k: 2 }); d.ball(0, .63, .58, .13, '#ff9440', { seg: 6, sy: .5, sz: 1.3 }); d.cone(0, .22, -.42, .16, .36, c, { seg: 5, rx: -.8 }); for (const k of [-1, 1]) { d.ball(k * .13, .77, .51, .055, INK, { seg: 5, k: 0 }); d.ball(k * .37, .26, -.04, .2, '#ffc02e', { seg: 6, sy: .6, sz: 1.3 }); } d.ball(0, .98, .3, .09, CORAL, { seg: 5 }); });
  const can = (q, i) => { q.cyl(0, 0, 0, .29, .76, RAIN[i], { seg: 10, open: true }); q.cyl(0, .24, 0, .3, .28, CREAM, { seg: 10, open: true }); q.disc(0, 0, .25, '#e4e9f2', .775, { seg: 8 }); q.raw(starGeo(), 0, .39, .3, .13, .13, .1, SUN, { flat: 1 }); };
  const HAT = [CORAL, SKY, SUN, MINT, PINK];
  const mole = (q, i) => { q.cyl(0, 0, 0, .42, .8, '#9a6b4c', { seg: 10, r2: .4 }); q.ball(0, .8, 0, .42, '#9a6b4c', { seg: 10, k: 2 }); q.ball(0, .7, .33, .2, '#f3cfae', { seg: 8, sy: .7 }); q.ball(0, .8, .5, .09, '#ff7a9c', { seg: 6 }); for (const k of [-1, 1]) { dot(q, k * .16, .98, .4, .07, INK, 8); dot(q, k * .16 + .02, 1.01, .41, .024, '#ffffff', 4); q.ball(k * .3, .76, .28, .07, '#ff9fb2', { seg: 5 }); q.ball(k * .42, .5, .2, .13, '#f3cfae', { seg: 6 }); q.box(k * .045, .53, .5, .08, .12, .04, CREAM); } q.cone(0, 1.14, 0, .25, .5, HAT[i], { seg: 8 }); q.ball(0, 1.66, 0, .09, CREAM, { seg: 5 }); };
  const FL = [['#ff9ccb', 'Kẹo bông màu hồng!', 'Pink cotton candy!'], ['#8fd3ff', 'Kẹo bông màu xanh da trời!', 'Blue cotton candy!'], ['#ffe27a', 'Kẹo bông màu vàng!', 'Yellow cotton candy!'], ['#c9adff', 'Kẹo bông màu tím!', 'Purple cotton candy!']];
  const floss = (q, c) => { q.cyl(0, -.95, 0, .045, 1.05, CREAM, { seg: 5 }); q.ball(0, .3, 0, .42, c, { seg: 9 }); for (let i = 0; i < 3; i++) q.ball(cos(i * 2.1 + .5) * .27, .2 + (i % 2) * .2, sin(i * 2.1 + .5) * .27, .28, c, { seg: 7, k: 0 }); q.ball(0, .65, 0, .24, c, { seg: 7 }); };
  const star = (q, r, c) => q.raw(starGeo(), 0, 0, 0, r, r, r, c, { flat: 1, top: '#fff6b8' });
  const bulb = (p, x, y, z, i) => p.ball(x, y, z, .13, i % 2 ? '#fff6c2' : SUN, { seg: 6, flat: 1 });
  const bunting = (p, x0, x1, y, z, n) => { for (let i = 0; i < n; i++) { const u = (i + .5) / n; p.cone(x0 + (x1 - x0) * u, y - sin(u * PI) * .55, z, .3, .6, RAIN[i % 6], { seg: 4, rx: PI, sz: .2 }); } };
  // thùng câu vịt, bập bệ chuột chũi: tâm
  const POND = [-9.1, 1.4], BOX = [9.1, .8], CLAW = [5.6, -6.4], POT = [10.1, -5.6];

  C.room({
    id: 'r_park', block: 'park', door: [0, -5.4], icon: '🎪', name: 'Nhà Gương', size: [26, 16], high: 7.2, wall: '#ffe3c8', floor: '#f7d7a6', plank: '#eebf86', bg: '#ffd6e4',
    build(p) {
      lite(p);
      // ---- tường sọc rạp xiếc, diềm vải, dây cờ, thảm
      for (let i = 0; i < 7; i++) pl(p, -12 + i * 4, .5, -7.96, 1.9, 6.4, '#ffcdb9');
      for (let i = 0; i < 17; i++) { const x = -12.24 + i * 1.53, c = i % 2 ? CREAM : CORAL; pl(p, x, 6.35, -7.7, 1.53, .85, c); dot(p, x, 6.36, -7.71, .765, c, 12); }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -4.6 + i * 3.1; pl(p, s * 12.93, 1.1, z, 1.5, 1.9, RAIN[(i + (s > 0 ? 3 : 0)) % 6], { ry: -s * PI / 2 }); pl(p, s * 12.87, 1.25, z, 1.2, 1.6, CREAM, { ry: -s * PI / 2 }); p.sign(s * 12.84, 1.4, z, s < 0 ? ['🎪', '🎡', '🎈', '🦆'][i] : ['🍭', '🧸', '🎠', '🍿'][i], { w: 1.1, h: 1.1, bg: 'none', board: false, ry: -s * PI / 2 }); }
      for (let i = 0; i < 6; i++) p.disc(0, 1, 4.4 - i * .7, [CORAL, CREAM, SUN, CREAM, MINT, CREAM][i], .06 + i * .012, { seg: 28 - i * 2 });
      p.raw(starGeo(), 0, .14, 1, .85, .85, .3, CORAL, { rx: -PI / 2, flat: 1 });

      // ---- nhà gương: ba ô gương khung vàng
      p.box(-8.2, 0, -6.85, 8.9, .12, 2.3, '#7d5fd0'); p.box(-8.2, 4.35, -6.8, 8.9, 1.45, 2.4, LILA); p.box(-8.2, 4.25, -5.62, 9.1, .2, .3, GOLD); p.box(-8.2, 5.75, -5.7, 9.2, .22, .5, GOLD); p.solid(-8.2, -6.8, 8.9, 2.4);
      for (const x of [-12.4, -9.6, -6.8, -4]) { p.box(x, 0, -6.8, .4, 4.4, 2.4, '#8d6be0'); p.cyl(x, .1, -5.6, .24, 4.15, GOLD, { seg: 9, top: '#ffe08a' }); for (const y of [.12, 3.95]) p.cyl(x, y, -5.55, .36, .26, GOLD, { seg: 7 }); p.ball(x, 6.2, -5.7, .3, RAIN[Math.round(x + 13) % 6]); }
      MIR.forEach((x, i) => {
        pl(p, x, .12, -7.55, 2.42, 4.25, '#a9dcf7', { top: '#effbff' }); p.slab(x, -6.6, 2.4, 1.9, '#d3f0fb', .17);
        for (const [dx, h, w] of [[-.65, 2.6, .16], [-.3, 3.2, .3], [.75, 1.8, .14]]) pl(p, x + dx, .7, -7.52, w, h, '#f7fdff', { rz: -.3 });
        for (const s of [-1, 1]) p.ball(x + s * .95, 4, -5.6, .42, '#e9dcff', { k: -1, sy: .6, sz: .3, rz: -s * .5 });
        p.disc(x, -3.9, 1, '#d9c6ff', .07, { seg: 18 }); p.disc(x, -3.9, .75, '#f4ecff', .09, { seg: 18 });
      });
      p.sign(-8.2, 4.62, -5.5, 'NHÀ GƯƠNG', { w: 5.2, h: 1, bg: '#5f3fc4', fg: '#fff3b8', frame: GOLD }); for (let i = 0; i < 15; i++) bulb(p, -12.2 + i * .572, 5.98, -5.55, i);

      // ---- quầy ném lon
      p.box(0, 0, -5.15, 5.6, 1.05, .7, CORAL); for (let i = 0; i < 5; i++) pl(p, -2.24 + i * 1.12, 0, -4.78, .56, 1.04, CREAM); p.box(0, 1.05, -5.1, 5.9, .16, .95, WOOD); p.solid(0, -6.4, 6, 3.4);
      pl(p, 0, .5, -7.85, 5.6, 5.3, '#3f6fd8', { top: '#6fa0ff' }); [[-2.3, 3.3], [-1.6, 2.4], [-1.3, 3.5], [1.4, 3.4], [2.3, 2.9], [1.9, 2.1], [-2.4, 1.6]].forEach(([x, y], i) => p.raw(starGeo(), x, y, -7.82, .13 + i % 3 * .05, .13 + i % 3 * .05, .1, '#ffe58a', { flat: 1, rz: i }));
      p.box(0, 0, -7, 2.6, 1.3, .9, '#e9a75c'); p.box(0, 1.3, -7, 2.9, .14, 1.1, WOOD);
      for (const s of [-1, 1]) { p.cyl(s * 2.85, 0, -5.1, .15, 5, CREAM, { seg: 8 }); p.cyl(s * 2.85, 0, -5.1, .2, .5, CORAL, { seg: 8 }); }
      for (let i = 0; i < 9; i++) { p.raw(geo('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), -2.8 + i * .7, 4.38, -4.68, .7, 3.05, 1, i % 2 ? CREAM : CORAL, { rx: -PI / 2 + .22, flat: 1 }); dot(p, -2.8 + i * .7, 4.36, -4.66, .35, i % 2 ? CREAM : CORAL, 10); }
      p.sign(0, 5.2, -4.75, 'NÉM LON', { w: 3.4, h: .95, bg: SUN, fg: '#c0392b', frame: CORAL });
      for (let i = 0; i < 3; i++) p.ball(-2 + i * .42, 1.4, -5.1, .2, RAIN[i + 2], { seg: 8 }); p.cyl(-1.58, 1.2, -5.1, .75, .1, '#a86a35', { seg: 12 });

      // ---- máy gắp thú bông
      p.at(CLAW[0], 0, CLAW[1], 0, q => {
        q.soft(0, 0, 0, 3.1, 1.45, 2.5, PINK, { b: .2 }); q.box(0, 1.42, 0, 3.2, .16, 2.6, CREAM); q.box(0, 1.56, 0, 2.8, .06, 2.2, '#ffe1ef', { flat: 1 }); q.solid(0, 0, 3.2, 2.7);
        for (const x of [-1.45, 1.45]) for (const z of [-1.1, 1.1]) q.cyl(x, 1.5, z, .1, 3, CREAM, { seg: 7 }); pl(q, 0, 1.5, -1.15, 2.9, 3, '#c7ecff', { top: '#f3fcff' });
        q.soft(0, 4.45, 0, 3.4, .95, 2.8, PINK, { b: .22 }); q.sign(0, 4.6, 1.46, 'GẮP THÚ', { w: 2.5, h: .66, bg: '#fff6e2', fg: '#e24b86', frame: SUN }); for (let i = 0; i < 7; i++) bulb(q, -1.35 + i * .45, 5.42, 1.2, i);
        q.box(-.75, .25, 1.25, 1.1, .8, .06, '#8a3560'); q.box(-.75, .22, 1.3, 1.3, .1, .12, SUN); q.soft(.7, .85, 1.35, 1.2, .2, .55, SKY, { b: .08 }); q.cyl(.4, 1, 1.4, .05, .4, INK, { seg: 6 }); q.ball(.4, 1.45, 1.4, .14, CORAL, { seg: 8 }); q.cyl(.95, 1.02, 1.4, .14, .08, MINT, { seg: 10 });
        for (let i = 0; i < 9; i++) q.ball(-1.15 + (i * 53 % 24) / 10, 1.62, -.85 + (i * 37 % 17) / 10, .2 + (i % 3) * .04, RAIN[i % 6], { k: 0 });
      });
      // ---- quầy kẹo bông
      p.at(POT[0], 0, POT[1], 0, q => {
        q.soft(0, 0, 0, 3.8, 1.25, 1.7, SKY, { b: .22 }); q.box(0, 1.22, 0, 4, .14, 1.9, CREAM); q.solid(0, 0, 4, 1.9); for (let i = 0; i < 6; i++) dot(q, -1.5 + i * .6, .65, .86, .18, i % 2 ? PINK : CREAM);
        q.cyl(-.85, 1.3, .1, .72, .5, '#dfe6f1', { r2: .95, seg: 18, open: true }); q.disc(-.85, .1, .78, '#b9c5d8', 1.42, { seg: 14 }); q.cyl(-.85, 1.4, .1, .2, .3, CORAL, { seg: 10 }); q.ring(-.85, 1.82, .1, .95, .07, PINK, { rx: PI / 2, seg: 14 });
        for (const s of [-1, 1]) q.cyl(s * 1.8, 1.3, -.6, .1, 3, CREAM, { seg: 7 }); for (let i = 0; i < 8; i++) { q.raw(geo('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), -1.75 + i * .5, 4.02, .95, .5, 2, 1, i % 2 ? CREAM : PINK, { rx: -PI / 2 + .24, flat: 1 }); dot(q, -1.75 + i * .5, 4.02, .96, .25, i % 2 ? CREAM : PINK, 8); }
        q.sign(0, 4.5, .75, 'KẸO BÔNG', { w: 3, h: .72, bg: '#fff0f8', fg: '#d94f93', frame: PINK });
        q.box(1.1, 1.36, .15, 1.6, .5, .55, '#ffb3d2'); q.box(1.1, 1.84, .15, 1.64, .06, .6, CREAM);                                                   // giá cắm kẹo
        for (let i = 0; i < 3; i++) { q.cyl(-1.45 + i * .5, 1.36, -.65, .17, .55, RAIN[i + 3], { seg: 9 }); q.cyl(-1.45 + i * .5, 1.9, -.65, .19, .1, CREAM, { seg: 9 }); }
      });
      // ---- bể câu vịt
      p.at(POND[0], 0, POND[1], 0, q => {
        q.cyl(0, 0, 0, 2.55, .72, SKY, { seg: 24, r2: 2.65, open: true }); for (let i = 0; i < 12; i++) q.at(0, 0, 0, i * PI / 6, k => dot(k, 0, .36, 2.64, .23, i % 2 ? CREAM : SUN)); q.raw(new q.T.TorusGeometry(1, .055, 4, 24), 0, .74, 0, 2.6, 2.6, 2.6, CREAM, { rx: PI / 2 }); q.disc(0, 0, 2.5, '#59c9f2', .55, { seg: 24 }); q.disc(0, 0, 1.7, '#86dcf8', .565, { seg: 20 }); q.post(0, 0, 2.7);
        q.cyl(0, .5, 0, .5, .3, '#8fdc7a', { seg: 12, r2: .4 }); q.cyl(0, .75, 0, .06, .95, WOOD, { seg: 6 }); q.sign(0, 1.35, .1, '🦆 1 2 3', { w: 1.7, h: .62, bg: SUN, fg: INK, frame: CORAL }); for (let i = 0; i < 4; i++) q.disc(cos(i * 1.6 + .5) * 1.05, sin(i * 1.6 + .5) * 1.05, .2, '#5cc06a', .59, { seg: 9 });
      });
      for (let i = 0; i < 3; i++) p.cyl(-12.4, .5, -.9 + i * .3, .05, 2.5, RAIN[i], { seg: 5, rz: .12 }); p.box(-12.4, 0, -.6, .6, .8, 1.2, WOOD, { solid: true });   // cần câu dự trữ
      // ---- bệ chuột chũi: đồi cỏ có năm lỗ
      p.at(BOX[0], 0, BOX[1], 0, q => {
        q.soft(0, 0, 0, 5, .85, 2.9, '#6cc95a', { b: .28, top: '#9be57e' }); q.box(0, 0, 0, 5.1, .22, 3, '#a86a35'); q.solid(0, 0, 5.1, 3);
        for (const [x, z] of HOLE) { q.cyl(x, .8, z, .62, .1, '#8a5a34', { seg: 14, open: true }); q.disc(x, z, .62, '#a06d42', .9, { seg: 14 }); q.disc(x, z, .47, '#4b2e1d', .915, { seg: 12 }); }
        for (let i = 0; i < 7; i++) { const x = -2.1 + i * .7; dot(q, x, .45, 1.47, .15, RAIN[i % 6], 6); dot(q, x, .45, 1.48, .065, SUN, 5); } q.cone(-2.2, .84, .95, .1, .3, '#3f9a4a', { seg: 5 }); q.cone(2.2, .84, .95, .1, .3, '#3f9a4a', { seg: 5 });
      });
      // ---- bàn quà, thùng bắp rang, hộp quà
      p.at(10.7, 0, 5.4, 0, q => { q.cyl(0, 0, 0, .8, .95, '#ffb3d2', { seg: 14, r2: .55 }); q.cyl(0, .92, 0, 1.45, .14, CREAM, { seg: 20 }); q.cyl(0, .72, 0, 1.47, .24, CORAL, { seg: 20, open: true }); q.post(0, 0, 1.4); q.sign(0, .22, 1.42, 'BÀN QUÀ', { w: 1.7, h: .48, bg: CREAM, fg: '#d94f93', frame: PINK }); });
      p.at(-11.3, 0, 6, 0, q => { for (const [x, z, h, c, r] of [[0, 0, 1.05, LILA, SUN], [1.15, .3, .75, MINT, CORAL], [.1, 1.05, .6, SUN, SKY]]) { q.box(x, 0, z, h, h * .85, h, c); q.box(x, h * .85, z, h + .1, .14, h + .1, c, { flat: 1 }); q.box(x, 0, z, .16, h * .85 + .16, h + .13, r); q.box(x, 0, z, h + .13, h * .85 + .16, .16, r); for (const s of [-1, 1]) q.cone(x, h * .85 + .24, z, .15, .32, r, { seg: 5, rz: s * PI / 2 }); } q.solid(.4, .4, 2.2, 1.9); });
      p.at(-7.2, 0, 6.6, 0, q => { q.box(0, 0, 0, .85, .85, .85, CREAM, { solid: true }); for (const s of [-1, 0, 1]) pl(q, s * .3, 0, .435, .14, .85, CORAL); for (let i = 0; i < 9; i++) q.ball(-.28 + (i % 3) * .28, .92 + (i === 4 ? .15 : 0), -.28 + (i / 3 | 0) * .28, i % 2 ? .2 : .15 + (i === 4) * .06, i % 2 ? '#fff3c4' : '#ffe08a', { seg: 6 }); });
      bunting(p, 3.4, 12.8, 6.35, -7.3, 12);

      // ================= sáu phần cử động
      // 1. bóng bay lơ lửng, kèm bóng trong gương
      multi(p, 0, 0, 0, 6, (q, i) => { q.ball(0, 0, 0, .46, RAIN[i], { sy: 1.18 }); dot(q, -.15, .2, .42, .07, '#ffffff', 5); q.cone(0, -.66, 0, .1, .16, RAIN[i], { seg: 5 }); q.cyl(0, -1.9, 0, .015, 1.3, CREAM, { seg: 4 }); }, (i, t) => { const g = i / 3 | 0, k = i % 3; return [[-12.1, 12][g] + (k - 1) * .5, 3.7 + (k === 1 ? .7 : 0) + sin(t * 1.1 + i * 1.7) * .16, [3.6, 2.2][g] + (k === 1 ? -.3 : k * .3), 1, sin(t * .9 + i) * .08]; }, (g, t) => reflect(t));
      // 2. đàn vịt bơi vòng tròn; con đang được câu thì ẩn
      const D = 5; multi(p, POND[0], .62, POND[1], D, (q, i) => duck(q, cos(i / D * 2 * PI) * 1.75, sin(i / D * 2 * PI) * 1.75, -i / D * 2 * PI, i === 1 ? '#ff9ec4' : i === 3 ? '#ffffff' : '#ffd84d'), (i, t) => [0, S.duck === i ? -9 : sin(t * 2.4 + i * 1.9) * .05, 0], (g, t) => { g.rotation.y = -t * .28; });
      // 3. chuột chũi: lúc rảnh thỉnh thoảng ló mũi
      multi(p, BOX[0], 0, BOX[1], 5, mole, (i, t) => { const u = S.play ? S.mole[i] : clamp(sin(t * .8 + i * 2.3) * 3 - 2.1, 0, 1) * .62; return [HOLE[i][0], -.95 + u * 1.55, HOLE[i][1], u < .02 ? .001 : 1, S.play ? sin(t * 5 + i) * .07 * u : 0]; });
      // 4. tháp lon
      multi(p, 0, 1.44, -6.95, 6, can, i => [CAN[i][0] + S.can[i][0], CAN[i][1] + S.can[i][1], S.can[i][2], 1, S.can[i][3]]);
      // 5. càng gắp chạy trên ray
      p.part(CLAW[0], 0, CLAW[1], q => { lite(q); q.box(0, 4.28, 0, .5, .16, .5, INK); q.cyl(0, 3.55, 0, .04, .8, '#7f8ea3', { seg: 5 }); q.cyl(0, 3.4, 0, .2, .22, SUN, { seg: 10 }); for (let i = 0; i < 3; i++) q.at(0, 0, 0, i * 2.094, k => { k.cyl(0, 3.05, .3, .05, .42, '#9aa8bd', { seg: 5, rx: -.55 }); k.cyl(0, 2.85, .3, .045, .24, '#9aa8bd', { seg: 5, rx: .5 }); }); }, (g, t) => { const c = S.claw, w = c[2] ? 0 : 1; g.position.x = CLAW[0] + c[0] + w * sin(t * .5) * .8; g.position.z = CLAW[1] + c[1]; g.position.y = c[2]; });
      // 6. quà đã thắng: bốn thú bông, bốn cây kẹo, năm ngôi sao trên quầy lon
      multi(p, 0, 0, 0, 13, (q, i) => (i < 4 ? plush(q, i) : i < 8 ? floss(q, FL[i - 4][0]) : star(q, .42, '#fff2a0')), (i, t) => {
        if (i < 4) { const o = S.toy[i]; return [...o.p, o.s]; }
        if (i < 8) { const k = i - 4; return [POT[0] + .5 + k * .4, 2.42 + (k % 2) * .24, POT[1] + .15, .001 + S.floss[k] * .62]; }
        const k = i - 8, on = S.star > k; return [-2.8 + k * 1.4, 4.38, -4.58, on ? 1 + sin(t * 4 + k) * .12 : .3, on ? sin(t * 2 + k) * .2 : 0];
      });
    },
    people: [
      { look: { kind: 'lion', top: '#e2453c', bottom: '#3f3a78', hat: 'top', hatColor: '#5f3fc4', s: 1.02, extraBody(p) { for (let i = 0; i < 3; i++) p.ball(0, .8 + i * .22, .47 - i * .05, .05, SUN, { seg: 6 }); p.cyl(.62, .35, .3, .05, 1.5, INK, { seg: 6, rx: .15 }); p.ball(.62, 1.87, .53, .11, GOLD, { seg: 7 }); for (const s of [-1, 1]) p.cone(0, 1.42, .42, .13, .26, SUN, { seg: 5, rz: s * PI / 2 }); } }, at: [-3.5, -3.9], face: .5 },
      { look: { kind: 'monkey', top: '#fff3df', apron: CORAL, hat: 'straw', hatColor: SKY, s: 1 }, at: [2.15, -6.3], face: -.35 },
      { look: { kind: 'pig', top: PINK, apron: CREAM, hat: 'chef', s: 1, extraBody(p) { p.cyl(-.55, .7, .4, .04, .9, CREAM, { seg: 5 }); p.ball(-.55, 1.75, .4, .3, '#ffc4df', { seg: 8 }); } }, at: [12.1, -3.5], face: -.6 },
    ],
    spots: [
      { // ---- gương thần: đi qua ba tấm gương, rồi chính bé hoá to hoặc nhỏ một lúc
        id: 'guong', at: [-8.2, -3.9], icon: '🪞', name: 'Gương thần', h: 6.6,
        lines: () => [...MV, 'Úm ba la! Con to như người khổng lồ!', 'Úm ba la! Con nhỏ như chú kiến!', ...ME.map(EN), EN('Magic! You are so big!'), EN('Magic! You are so small!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player, H = C.hero.a.root, A = C.pal.a.root, R = [H, A].map(o => o.scale.x); m.clean(() => { H.scale.setScalar(R[0]); A.scale.setScalar(R[1]); S.side = 0; });
          S.mir = S.mir.map(v => (v + 1 + S.turn) % 4); S.turn = Math.random() * 3 | 0; G.sfx('star'); m.freeze(true); const ord = Math.random() < .5 ? [0, 1, 2] : [2, 1, 0];
          for (const i of ord) {
            const x = r.x + MIR[i], s = i === 2 ? -1 : 1; S.side = s; C.pal.spot = { x: r.x + MIR[i === 1 ? (ord[0]) : 1], z: -3.2 }; m.shot({ x, z: -5.4, y: 2, yaw: s * .54, dist: 9.6, pitch: .26 }); await m.walk(x, -3.9); P.yaw = PI; note(520 + i * 120, .3, 'sine', .15, 900); m.jump(); await m.tween(700, () => { P.yaw = PI; }); await m.say(both(MV[S.mir[i]], ME[S.mir[i]]));
            const t0 = PI; await m.tween(900, u => { P.yaw = t0 + sin(u * PI * 2) * .7; }); P.yaw = PI;
          }
          const big = Math.random() < .5, to = big ? 1.55 : .45; await m.walk(r.x - 6.3, -2.7); C.pal.spot = { x: r.x - 4.1, z: -2.1 }; m.shot({ x: r.x - 5.6, z: -3, y: 1.8, yaw: .1, dist: 11, pitch: .3 }); P.yaw = 0; puff(m, r.x - 6.3, 1.2, -2.7); G.sfx('win');
          await m.tween(900, u => { const v = 1 + (to - 1) * smooth(u) + sin(u * PI * 3) * .07; H.scale.setScalar(R[0] * v); P.yaw = u * 2 * PI; });
          await m.say(both(big ? 'Úm ba la! Con to như người khổng lồ!' : 'Úm ba la! Con nhỏ như chú kiến!', big ? 'Magic! You are so big!' : 'Magic! You are so small!')); P.anim = 'cheer'; await m.tween(1300, () => { }); P.anim = 'idle';
          puff(m, r.x - 6.3, 1.2, -2.7); G.sfx('pop'); await m.tween(700, u => H.scale.setScalar(R[0] * (to + (1 - to) * u)));
        },
      },
      { // ---- ném bóng đổ tháp lon
        id: 'lon', at: [0, -3.6], icon: '🥫', name: 'Ném lon', h: 4,
        lines: () => ['Một lon đổ, còn năm lon!', 'Ba lon đổ, còn ba lon!', 'Cả sáu lon đổ hết rồi!', EN('One can down!'), EN('Three cans down!'), EN('All six cans down!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player; m.clean(() => S.can.forEach(c => c.fill(0))); m.freeze(true); m.shot({ x: r.x, z: -5.7, y: 2.3, yaw: .42, dist: 10, pitch: .22 }); C.pal.spot = { x: r.x + 2.3, z: -3 }; await m.walk(r.x - .9, -3.5); P.yaw = PI;
          const first = pick([1, 3]); let done = 0;
          for (const n of [first, 6]) {
            const hit = KNOCK.slice(done, n), low = CAN[hit[hit.length - 1]][1], b = m.prop(p => { p.ball(0, 0, 0, .24, SUN, { seg: 9 }); p.ring(0, 0, 0, .24, .04, CORAL, { rx: PI / 2, seg: 10 }); }, r.x - .7, 1.6, -3.8, { sr: .4 });
            note(300, .3, 'sine', .15, 700); await b.move(r.x, 1.75 + low, -6.6, 620, 1.1); G.sfx('pop'); hit.forEach((c, i) => setTimeout(() => note(700 + i * 130, .12, 'square', .07, 350), i * 70)); b.move(r.x + .9, .2, -5.9, 600, .8).catch(() => { });
            const v = hit.map(c => [(CAN[c][0] || Math.random() - .5) * 2.1 + Math.random() * .5 - .25, 1.6 + Math.random(), .25 + Math.random() * .35, (Math.random() < .5 ? -1 : 1) * (1.5 + Math.random())]);
            // rơi cong xuống sau quầy
            let t0 = C.now; await m.tween(1100, () => { const t = Math.min(1.05, C.now - t0); hit.forEach((c, i) => { const [a, y, z, w] = v[i], o = S.can[c], fl = -1.25 - CAN[c][1]; o[0] = a * t; o[1] = Math.max(fl, y * t - 4.6 * t * t); o[2] = z * t; o[3] = w * t * 1.6; }); });
            done = n; await m.say(n === 1 ? both('Một lon đổ, còn năm lon!', 'One can down!') : n === 3 ? both('Ba lon đổ, còn ba lon!', 'Three cans down!') : both('Cả sáu lon đổ hết rồi!', 'All six cans down!'));
          }
          S.star = S.star >= 5 ? 1 : S.star + 1; G.sfx('star'); m.jump(); m.play('cheer', 1200).catch(() => { }); await m.tween(1200, () => { });
          const from = S.can.map(c => [...c]); await m.tween(900, u => S.can.forEach((c, i) => { for (let k = 0; k < 4; k++) c[k] = from[i][k] * (1 - u); c[1] += sin(u * PI) * .8; })); G.sfx('pop');
        },
      },
      { // ---- câu vịt có số: lật bụng vịt xem số, rồi bấy nhiêu ngôi sao hiện ra
        id: 'cauvit', at: [-5.5, 1.9], icon: '🎣', name: 'Câu vịt', h: 3.4,
        lines: () => [...NV.map(n => `Vịt số ${n}!`), 'Cạp cạp! Vịt về bơi tiếp nhé!', ...NE.map(n => EN(`Duck number ${n}!`)), EN('Bye bye, duck!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player, n = 1 + (Math.random() * 5 | 0), k = Math.random() * 5 | 0, X = r.x + POND[0], Z = POND[1], hx = r.x - 5.7; m.clean(() => { S.duck = -1; });
          m.freeze(true); C.pal.spot = { x: r.x - 4.2, z: .4 }; m.shot({ x: r.x - 7.4, z: 1.4, y: 1.8, yaw: .12, dist: 11, pitch: .4 }); await m.walk(hx, 1.7); P.yaw = -PI / 2; P.anim = 'carry';
          const rod = m.prop(p => { p.cyl(0, 0, 0, .06, 2.7, WOOD, { seg: 6, rz: .85, r2: .03 }); p.cyl(.02, -.02, 0, .09, .5, CORAL, { seg: 7, rz: .85 }); }, hx - .35, 1.05, 1.75, { shadow: false }), tx = hx - 2.38, line = m.prop(p => { p.cyl(0, -1, 0, .02, 1, CREAM, { seg: 4, flat: 1 }); p.ball(0, -1, 0, .1, CORAL, { seg: 6 }); }, tx, 2.83, 1.75, { shadow: false });
          line.g.scale.y = .5; await m.tween(800, u => { line.g.scale.y = .5 + u * .95; }); G.sfx('pop'); note(500, .2, 'sine', .15, 250);
          S.duck = k; const body = m.prop(p => { p.at(0, 0, 0, .35, q => duck(q, 0, 0, 0, k === 1 ? '#ff9ec4' : k === 3 ? '#ffffff' : '#ffd84d')); p.sign(0, -.62, .3, String(n), { w: .8, h: .8, bg: CREAM, fg: '#d8433a', frame: CORAL }); }, tx, .5, 1.75, { shadow: false });
          await m.tween(1100, u => { const y = .5 + u * 1.35; body.g.position.y = y + .1; body.g.scale.setScalar(1 + u * .25); body.g.rotation.z = sin(u * PI * 4) * .12; line.g.scale.y = Math.max(.05, 1.45 - u * 1.3); });
          note(330, .16, 'sawtooth', .09, 220); m.shot({ x: r.x - 7.8, z: 1.6, y: 2.2, yaw: .05, dist: 8, pitch: .3 }); await m.say(both(`Vịt số ${NV[n - 1]}!`, `Duck number ${NE[n - 1]}!`));
          for (let i = 0; i < n; i++) { const s = m.prop(p => star(p, .34, SUN), X + .9 + (i - (n - 1) / 2) * .85, 1.6, 1.9, { shadow: false }); note(440 * 2 ** (i / 6), .25, 'triangle', .2); await s.move(s.x, 3.9, 1.9, 420, .3); }
          await m.tween(900, u => { body.g.rotation.z = sin(u * PI * 6) * .1; }); await m.say(both('Cạp cạp! Vịt về bơi tiếp nhé!', 'Bye bye, duck!')); await m.tween(700, u => { body.g.position.y = 1.95 - u * 1.4; body.g.scale.setScalar(1.25 - u * .25); line.g.scale.y = .15 + u * 1.3; }); G.sfx('pop'); body.remove(); P.anim = 'idle';
        },
      },
      { // ---- chuột chũi chơi ú oà: ló từng bạn, rồi cả năm bạn cùng nhảy lên
        id: 'uoa', at: [5.6, 2.1], icon: '🐹', name: 'Ú oà', h: 3.4,
        lines: () => ['Ú oà! Chuột chũi đây!', 'Cả năm bạn cùng ú oà!', EN('Peekaboo!'), EN('Five little moles! Peekaboo!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player; S.play = true; S.mole.fill(0); m.clean(() => { S.play = false; S.mole.fill(0); });
          m.freeze(true); C.pal.spot = { x: r.x + 5.2, z: 3.9 }; m.shot({ x: r.x + 8.3, z: 1.2, y: 1.4, yaw: -.12, dist: 10.5, pitch: .4 }); await m.walk(r.x + 5.6, 1.2); P.yaw = PI / 2;
          const ord = G.shuffle([0, 1, 2, 3, 4]), up = (i, a, b, ms) => m.tween(ms, u => { S.mole[i] = a + (b - a) * u; });
          for (const [j, i] of ord.slice(0, 4).entries()) { note(380 + i * 90, .18, 'triangle', .2, 760 + i * 90); P.yaw = Math.atan2(BOX[0] + HOLE[i][0] - 5.6, BOX[1] + HOLE[i][1] - 1.2); await up(i, 0, 1, 380); if (!j) await m.say(both('Ú oà! Chuột chũi đây!', 'Peekaboo!')); else { if (j === 2) m.jump(); await m.tween(420, () => { }); } note(600, .12, 'sine', .1, 300); await up(i, 1, 0, 300); }
          P.yaw = PI / 2; await m.tween(600, () => { }); G.sfx('star'); G.sfx('win'); await m.tween(420, u => S.mole.fill(u)); m.jump(); await m.say(both('Cả năm bạn cùng ú oà!', 'Five little moles! Peekaboo!'));
          P.anim = 'cheer'; C.pal.anim = 'cheer'; m.clean(() => { C.pal.anim = null; }); const t0 = C.now; await m.tween(2200, () => { const t = C.now - t0; for (let i = 0; i < 5; i++) S.mole[i] = .72 + .28 * Math.abs(sin(t * 4 + i * .8)); }); P.anim = 'idle'; await m.tween(500, u => S.mole.fill(1 - u));
        },
      },
      { // ---- máy gắp: lần nào cũng gắp được, thú bông ra ngồi bàn quà; đủ bốn bạn thì về máy
        id: 'gap', at: [5.6, -3.6], icon: '🧸', name: 'Gắp thú bông', h: 6.6,
        lines: () => [...TV.map(n => `Gắp được ${n} rồi!`), 'Bốn bạn về máy ngủ nhé!', ...TE.map(n => EN(`You got a ${n}!`)), EN('Bye bye! Back you go!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player, X = r.x + CLAW[0]; m.freeze(true); C.pal.spot = { x: r.x + 7.9, z: -3 }; m.shot({ x: X, z: -5.8, y: 2.6, yaw: .3, dist: 9.8, pitch: .2 }); await m.walk(X + 1, -3.7); P.yaw = PI; P.anim = 'carry';
          m.clean(() => { S.claw = [0, 0, 0]; S.toy.forEach((o, i) => { o.p = o.won ? TABLE(i) : IN(i); o.s = 1; }); });
          if (S.toy.every(o => o.won)) { P.anim = 'idle'; S.toy.forEach(o => { o.won = false; }); G.sfx('star'); await Promise.all([m.say(both('Bốn bạn về máy ngủ nhé!', 'Bye bye! Back you go!')), m.tween(900, u => S.toy.forEach((o, i) => { o.s = 1 - u * .99; }))]); S.toy.forEach((o, i) => { o.p = IN(i); }); await m.tween(600, u => S.toy.forEach(o => { o.s = Math.max(.01, u); })); G.sfx('pop'); P.anim = 'carry'; }
          const i = pick(S.toy.map((o, k) => (o.won ? -1 : k)).filter(k => k >= 0)), o = S.toy[i], [x0, y0, z0] = IN(i), cx = x0 - CLAW[0], cz = z0 - CLAW[1], hum = () => note(180, .5, 'sawtooth', .04, 210);
          hum(); await m.tween(700, u => { S.claw = [-cx * u, 0, -.001]; }); hum(); await m.tween(1100, u => { S.claw = [-cx + 2 * cx * u, cz * u, -.001]; }); note(420, .5, 'sine', .12, 220);
          const down = -(3.05 - y0 - .95); await m.tween(800, u => { S.claw = [cx, cz, down * u - .001]; }); G.sfx('pop'); note(260, .7, 'sine', .12, 560); await m.tween(900, u => { S.claw = [cx, cz, down * (1 - u) - .001]; o.p = [x0, y0 - down * u, z0]; });
          const px = CLAW[0] - .75, yT = y0 - down; hum(); await m.tween(900, u => { const x = x0 + (px - x0) * u, z = z0 + (CLAW[1] + .5 - z0) * u; S.claw = [x - CLAW[0], z - CLAW[1], -.001]; o.p = [x, yT, z]; o.s = 1; });
          G.sfx('pop'); await m.tween(450, u => { o.p = [px, yT - u * 1.1, CLAW[1] + .5]; o.s = 1 - u * .9; }); o.won = true; m.jump(); G.sfx('win'); P.anim = 'cheer'; const ex = 5.2, ez = -3.9; await m.tween(700, u => { o.p = [px + (ex - px) * u, .4 + sin(u * PI) * 1.4 + u * .2, -4.9 + (ez + 4.9) * u]; o.s = .1 + 1.2 * u; }); await m.say(both(`Gắp được ${TV[i]} rồi!`, `You got a ${TE[i]}!`)); P.anim = 'idle';
          const [a, b, c] = TABLE(i); m.shot({ x: r.x + 8.6, z: 2, y: 1.6, yaw: 0, dist: 15, pitch: .42 }); note(300, .8, 'sine', .15, 800); await m.tween(1500, u => { o.p = [ex + (a - ex) * u, .6 + (b - .6) * u + sin(u * PI) * 2.6, ez + (c - ez) * u]; o.s = 1.3 - .3 * u; }); G.sfx('star'); await m.tween(700, u => { o.s = 1 + sin(u * PI * 2) * .12; });
        },
      },
      { // ---- quay kẹo bông: que quay trong nồi, kẹo phồng to, cắm lên giá
        id: 'keobong', at: [9.6, -3.2], icon: '🍭', name: 'Kẹo bông', h: 5.9,
        lines: () => [...FL.map(f => f[1]), 'Ăn kẹo xong, con nhớ đánh răng nhé!', ...FL.map(f => EN(f[2])), EN('Yummy! Now brush your teeth!')],
        async run(m) {
          rest(m);
          const r = C.in, P = C.player; if (S.floss.every(v => v)) S.floss.fill(0); const k = pick(S.floss.map((v, i) => (v ? -1 : i)).filter(i => i >= 0)), c = FL[k][0], X = r.x + POT[0] - .85, Z = POT[1] + .1;
          m.freeze(true); C.pal.spot = { x: r.x + 6.9, z: -2.6 }; m.shot({ x: X + .4, z: -5, y: 2.2, yaw: -.38, dist: 8.6, pitch: .32 }); await m.walk(X - .5, -3.75); P.yaw = PI; P.anim = 'carry';
          const st = m.prop(p => p.cyl(0, 0, 0, .045, 1.3, CREAM, { seg: 5, rx: .5 }), X, 1.75, Z, { shadow: false }), puffs = m.prop(p => floss(p, c), X, 2.1, Z, { shadow: false }); puffs.g.scale.setScalar(.02);
          const bits = Array.from({ length: 6 }, () => m.prop(p => p.ball(0, 0, 0, .13, c, { seg: 6, sy: .6 }), X, 2, Z, { shadow: false })); note(140, 2.6, 'sine', .1, 300); const t0 = C.now;
          await m.tween(3000, u => { const t = C.now - t0, a = t * 5; st.g.position.set(X + cos(a) * .4, 1.8, Z + sin(a) * .4); puffs.g.position.set(X + cos(a) * .4, 2.5, Z + sin(a) * .4); puffs.g.scale.setScalar(.05 + u); puffs.g.rotation.y = a * 1.5; bits.forEach((b, i) => { const q = t * 4 + i * 1.05; b.g.position.set(X + cos(q) * .8, 1.95 + sin(t * 6 + i) * .08, Z + sin(q) * .8); b.g.scale.setScalar(1 - u * .8); }); });
          bits.forEach(b => b.remove()); st.remove(); G.sfx('star'); const hx = X - .5, hz = -3.1; m.shot({ x: X, z: -4, y: 1.9, yaw: -.1, dist: 7.6, pitch: .25 }); P.yaw = 0;
          const x0 = puffs.g.position.x, z0 = puffs.g.position.z; await m.tween(800, u => { puffs.g.position.set(x0 + (hx + .75 - x0) * u, 2.5 - .45 * u + sin(u * PI) * .8, z0 + (hz - z0) * u); puffs.g.scale.setScalar(1.05 - .15 * u); }); await m.say(both(FL[k][1], FL[k][2]));
          for (let i = 1; i < 4; i++) { note(500 + i * 60, .1, 'triangle', .15, 300); const a = 1 - (i - 1) * .1; await m.tween(420, u => puffs.g.scale.setScalar(.9 * (a - .1 * u) + sin(u * PI) * .06)); } m.jump(); await m.say(both('Ăn kẹo xong, con nhớ đánh răng nhé!', 'Yummy! Now brush your teeth!'));
          const p0 = puffs.g.position.clone(), s0 = puffs.g.scale.x, tx = r.x + POT[0] + .5 + k * .4; await m.tween(900, u => { puffs.g.position.set(p0.x + (tx - p0.x) * u, p0.y + (2.42 + (k % 2) * .24 - p0.y) * u + sin(u * PI) * .7, p0.z + (POT[1] + .15 - p0.z) * u); puffs.g.scale.setScalar(s0 + (.62 - s0) * u); }); S.floss[k] = 1; puffs.remove(); G.sfx('correct'); await m.play('cheer', 900);
        },
      },
    ],
  });
  const MV = ['Con cao kều kìa!', 'Con tròn xoe như quả bóng!', 'Con bé tí hon!', 'Con uốn éo như sợi mì!'], ME = ['Wow! So tall!', 'Wow! So round!', 'Wow! So tiny!', 'Wow! So wiggly!'];
  const NV = ['một', 'hai', 'ba', 'bốn', 'năm'], NE = ['one', 'two', 'three', 'four', 'five'], TV = ['bạn gấu', 'bạn thỏ', 'bạn ếch', 'bạn cáo'], TE = ['bear', 'rabbit', 'frog', 'fox'];
  // thoát giữa chừng thì bé đứng lại bình thường
  function rest(m) { m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; }); }
  // vòng khói lấp lánh
  function puff(m, x, y, z) { for (let i = 0; i < 8; i++) { const a = i * PI / 4, b = m.prop(p => p.ball(0, 0, 0, .28, RAIN[i % 6], { seg: 6 }), x, y, z, { shadow: false }); b.move(x + cos(a) * 2, y + sin(a) * 1.7, z + .3, 700).then(() => b.remove()).catch(() => { }); } }
})();


// ===== Trong nhà: Khoang Thuyền Trưởng của Tàu Vui. Bẻ lái, kéo còi, xem bản đồ, mở rương, ngồi võng, chào vẹt; kéo còi xong thì có bạn biển ngoi lên ở cửa tròn =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos;
  const WOOD = '#c4834a', DARK = '#8a5632', DEEP = '#6b3f26', PALE = '#e9b878', GOLD = '#ffc93c', BRASS = '#e8a834', RED = '#f0584c', NAVY = '#2f62b5', CREAM = '#fff8ea', TEAL = '#2fb8ac', ORG = '#ff9440', PUR = '#9a7be0', GRN = '#62bf55', INK = '#2b2140', PINK = '#ff8fb0', SKY = '#8fd9ff';
  const bean = () => G.KID === 'bean', note = (...a) => { if (G.BK && G.BK.note && C.on) G.BK.note(...a); }, any = a => a[Math.floor(Math.random() * a.length)];
  const lerp = (a, b, k) => a + (b - a) * k;

  // ---- trạng thái của phòng, giữ nguyên khi bé đi chỗ khác hoặc ra vào
  const S = { tilt: 0, scene: 0, amt: [1, 0, 0], wheel: 0, globe: 0, bell: 0, rope: 0, lid: 0, prize: -1, prizeS: 0, flags: [0, 0, 0], swing: 0, flap: 0, fly: 0, nod: 0 };

  // ---- hình lưới tự vẽ: f(u, v) -> [x, y, z]
  const grid = (T, f, nu, nv, two) => {
    const P = [], I = [], g = new T.BufferGeometry(); for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(...f(i / nu, j / nv));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, b, b + 1, a, b + 1, a + 1); if (two) I.push(a, b + 1, b, a, a + 1, b + 1); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  // ---- khớp: nhiều món nhỏ cử động riêng trong MỘT phần. add(gốc xoay, vẽ, (đích, giây) => đặt rx ry rz s dx dy dz)
  const joints = () => {
    const L = []; let M, v, n, nm;
    return {
      add(q, x, y, z, draw, set) { const a = q.P.length / 3; draw(q); L.push({ a, b: q.P.length / 3, x, y, z, set, o: {} }); },
      tick(g, t) {
        const T = window.THREE, me = g.children[0].geometry, P = me.attributes.position, N = me.attributes.normal, B = g.userData.b || (g.userData.b = { p: P.array.slice(), n: N.array.slice() });
        M = M || new T.Matrix4(); v = v || new T.Vector3(); n = n || new T.Euler(); nm = nm || new T.Vector3();
        for (const j of L) {
          const o = j.o; o.rx = o.ry = o.rz = o.dx = o.dy = o.dz = 0; o.s = 1; j.set(o, t); const s = Math.max(.0001, o.s); M.makeRotationFromEuler(n.set(o.rx, o.ry, o.rz));
          for (let i = j.a; i < j.b; i++) {
            v.set(B.p[i * 3] - j.x, B.p[i * 3 + 1] - j.y, B.p[i * 3 + 2] - j.z).multiplyScalar(s).applyMatrix4(M); P.array[i * 3] = v.x + j.x + o.dx; P.array[i * 3 + 1] = v.y + j.y + o.dy; P.array[i * 3 + 2] = v.z + j.z + o.dz;
            nm.set(B.n[i * 3], B.n[i * 3 + 1], B.n[i * 3 + 2]).applyMatrix4(M); N.array[i * 3] = nm.x; N.array[i * 3 + 1] = nm.y; N.array[i * 3 + 2] = nm.z;
          }
        }
        P.needsUpdate = N.needsUpdate = true;
      },
    };
  };

  // ---- cọ nhẹ: bỏ những mặt mà không máy quay nào trong phòng nhìn thấy, đồ bé dùng hình ít mặt. see: false giữ hết, số: nới góc cho đồ đung đưa, hàm: tự chọn
  // các chỗ máy quay có thể đứng trong phòng (góc thường, các góc m.shot bên dưới). Thêm m.shot mới thì thêm vào đây.
  const CAMS = [[-6, 11.6, 19.8], [6, 11.6, 19.8], [-6, 11, 16], [6, 11, 16], [0, 13.6, 21.5], [-3.4, 5.6, 4.4], [3.4, 5.6, 4.4], [0, 5.2, 4.6], [3, 6, 5.6], [-7, 5.2, 7.6], [-5.8, 6.7, 7.2], [-4.8, 5.8, 10], [6, 5, 9.6], [9, 5, 9.6], [-7.8, 4.4, 4.2], [-7.4, 4, 2.8], [-4.1, 6.4, 7.9], [9.3, 4.5, 2.5]];
  const memo = {}, geo = (k, f) => memo[k] || (memo[k] = f(window.THREE)), round = (T, g) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const l = Math.hypot(P.getX(i), P.getY(i), P.getZ(i)); P.setXYZ(i, P.getX(i) / l, P.getY(i) / l, P.getZ(i) / l); } g.setAttribute('normal', P.clone()); return g; };
  const gem = d => geo('gem' + d, T => (d ? round(T, new T.OctahedronGeometry(1, 1)) : round(T, new T.IcosahedronGeometry(1, 0)))), coin = n => geo('coin' + n, T => new T.CircleGeometry(1, n));
  const light = (p, cull = .02) => {
    const { raw, ball, cyl, soft } = p; p.see = cull;
    p.raw = function (g, ...a) {
      const n = this.I.length; raw.call(this, g, ...a); if (this.see === false) return this; const S = this.see, t = this.I.splice(n), Q = this.P;
      for (let i = 0; i < t.length; i += 3) {
        const [a, b, c] = [t[i] * 3, t[i + 1] * 3, t[i + 2] * 3], ux = Q[b] - Q[a], uy = Q[b + 1] - Q[a + 1], uz = Q[b + 2] - Q[a + 2], vx = Q[c] - Q[a], vy = Q[c + 1] - Q[a + 1], vz = Q[c + 2] - Q[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
        const l = Math.hypot(x, y, z); if (l > 1e-7 && (typeof S === 'function' ? S(x / l, y / l, z / l, (Q[a] + Q[b] + Q[c]) / 3, (Q[a + 1] + Q[b + 1] + Q[c + 1]) / 3, (Q[a + 2] + Q[b + 2] + Q[c + 2]) / 3) : CAMS.some(k => { const X = k[0] - Q[a], Y = k[1] - Q[a + 1], Z = k[2] - Q[a + 2]; return (x * X + y * Y + z * Z) / l > -S * Math.hypot(X, Y, Z); }))) this.I.push(t[i], t[i + 1], t[i + 2]);
      }
      return this;
    };
    p.ball = function (x, y, z, r, c, o = {}) {
      const big = r * Math.max(1, o.sy || 1, o.sz || 1), sy = o.ry2 || r * (o.sy || 1), sz = r * (o.sz || 1);
      if ((o.sz || 1) <= .2 && o.sz && !o.rx) return this.raw(coin(big > .5 ? 14 : big > .2 ? 9 : 6), x, y, z + sz, r, sy, 1, c, o);
      if (big < .19) return this.raw(gem(0), x, y, z, r * 1.06, sy * 1.06, sz * 1.06, c, o); if (big < .5) return this.raw(gem(1), x, y, z, r * 1.03, sy * 1.03, sz * 1.03, c, o);
      return ball.call(this, x, y, z, r, c, { ...o, seg: Math.min(o.seg || 10, big > .65 ? 12 : 8) });
    };
    p.cyl = function (x, y, z, r, h, c, o = {}) { const R = Math.max(r, o.r2 || 0); return cyl.call(this, x, y, z, r, h, c, { ...o, open: o.open || R < .13, seg: Math.min(o.seg || 12, R < .1 ? 4 : R < .2 ? 6 : R < .36 ? 8 : R < .7 ? 10 : 12) }); };
    p.soft = function (x, y, z, w, h, d, c, o = {}) {   // hộp vát cạnh, mỗi mặt một ô (44 mặt)
      if (o.solid) this.solid(x, z, w, d); const b = Math.min(o.b || .2, w / 2.2, h / 2.2, d / 2.2);
      return this.raw(geo(`hop${[w, h, d, b].map(v => v.toFixed(2)).join('_')}`, T => { const P = [], N = [], A = [w / 2, h / 2, d / 2], t = (...v) => { const [i, j, k] = v, n = [0, 1, 2].map(q => i[1][q] + j[1][q] + k[1][q]), e = [0, 1, 2].map(q => j[0][q] - i[0][q]), f = [0, 1, 2].map(q => k[0][q] - i[0][q]), c = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]; (c > 0 ? [i, j, k] : [i, k, j]).forEach(q => { P.push(q[0][0], q[0][1] + h / 2, q[0][2]); N.push(...q[1]); }); };
        const V = (a, sg) => { const n = [0, 0, 0]; n[a] = sg[a]; return [sg.map((q, i) => q * (A[i] - (i === a ? 0 : b))), n]; };   // đỉnh nằm trên mặt a, ở góc sg
        for (let a = 0; a < 3; a++) for (const k of [-1, 1]) { const g = (u, v) => { const q = [0, 0, 0]; q[a] = k; q[(a + 1) % 3] = u; q[(a + 2) % 3] = v; return q; }; t(V(a, g(-1, -1)), V(a, g(1, -1)), V(a, g(1, 1))); t(V(a, g(-1, -1)), V(a, g(1, 1)), V(a, g(-1, 1))); }
        for (let a = 0; a < 3; a++) for (const u of [-1, 1]) for (const v of [-1, 1]) { const m = (a + 1) % 3, n = (a + 2) % 3, g = w => { const q = [0, 0, 0]; q[a] = w; q[m] = u; q[n] = v; return q; }; t(V(m, g(-1)), V(m, g(1)), V(n, g(1))); t(V(m, g(-1)), V(n, g(1)), V(n, g(-1))); }
        for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) t(V(0, [i, j, k]), V(1, [i, j, k]), V(2, [i, j, k]));
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g; }), x, y, z, 1, 1, 1, c, o);
    };
    p.ring = function (x, y, z, r, k, c, o = {}) { const n = Math.min(o.seg || 14, r > 1 ? 20 : r > .8 ? 14 : r > .3 ? 12 : 8); return this.raw(geo(`ring${(k / r).toFixed(2)}_${n}`, T => new T.TorusGeometry(1, k / r, k > .12 ? 5 : k > .07 ? 4 : 3, n)), x, y, z, r, r, r, c, o); };
    return p;
  };

  // ---- cọ nhỏ
  const bar = (p, x, y, z, X, Y, r, c, seg = 5) => { const dx = X - x, dy = Y - y; p.cyl(x, y, z, r, Math.hypot(dx, dy), c, { seg, rz: Math.atan2(-dx, dy) }); };
  const disk = (p, x, y, z, r, c, k = .06, seg = 16) => p.raw(coin(seg), x, y, z + k, r, r, 1, c, { flat: 1 });          // đĩa đứng, mặt hướng nam
  const eye = (p, x, y, z, r) => { p.ball(x, y, z, r, INK); p.raw(coin(5), x + r * .3, y + r * .4, z + r * 1.05, r * .36, r * .36, 1, '#ffffff', { flat: 1 }); };
  const barrel = (p, x, z, s = 1, c = WOOD) => { p.cyl(x, 0, z, .55 * s, .6 * s, c, { r2: .68 * s, open: true }); p.cyl(x, .6 * s, z, .68 * s, .6 * s, c, { r2: .55 * s }); for (const y of [.16, .92]) p.cyl(x, y * s, z, .655 * s, .12 * s, BRASS, { open: true }); p.cyl(x, 1.2 * s, z, .47 * s, .04, PALE, { seg: 9, flat: 1 }); p.post(x, z, .7 * s); };
  const coil = (p, x, y, z, r, n = 2) => { for (let i = 0; i < n; i++) p.ring(x, y + .1 + i * .17, z, r - i * .05, .1, i % 2 ? '#e9c98f' : '#d9b273', { rx: PI / 2, seg: 12 }); };
  const crate = (p, x, z, w, c) => { p.box(x, 0, z, w, .8, w, c, { solid: true }); for (const s of [-1, 1]) { p.box(x + s * (w / 2 - .08), 0, z + w / 2, .16, .84, .08, DARK); p.box(x, .4 + s * .32, z + w / 2, w, .14, .04, DARK); } p.box(x, .8, z, w - .2, .03, w - .2, DEEP); };
  const hole = (p, x, y, z, ry, r) => p.at(x, y, z, ry, q => { disk(q, 0, 0, 0, r, '#58b8ee', .06, 16); q.ball(-r * .25, r * .3, .06, r * .34, '#ffffff', { seg: 7, sy: .45, sz: .1, flat: 1 }); q.ball(r * .1, r * .22, .06, r * .24, '#ffffff', { seg: 7, sy: .5, sz: .1, flat: 1 }); q.ring(0, 0, .08, r, .15, BRASS, { seg: 16 }); for (let i = 0; i < 6; i++) q.raw(coin(5), cos(i * PI / 3) * r, sin(i * PI / 3) * r, .235, .07, .07, 1, '#fff1b8', { flat: 1 }); });

  // ---- cửa kính lớn: khung cảnh ngoài khơi
  const X = 4.2, Y0 = 1.95, Y1 = 5.75, HZ = 3.05, SK = [['#58bdfa', '#dcf6ff'], ['#ff8f7a', '#ffe9a0'], ['#26306e', '#7d9fe6']];
  const swell = (x, k, t) => sin(x * (1.1 + k * .25) + t * (1.1 + k * .3) + k * 2) * (.07 + k * .025) - S.tilt * x * .2, TOP = [HZ, HZ - .26, HZ - .55];
  const sceneA = p => {   // Đảo Dừa, ban ngày
    p.ball(2.9, 5, -7.33, .42, '#ffd23f', { seg: 12, sz: .15, flat: 1 }); for (let i = 0; i < 10; i++) p.raw(coin(3), 2.9 + cos(i * .628) * .6, 5 + sin(i * .628) * .6, -7.33, .14, .1, 1, '#ffd23f', { rz: i * .628, flat: 1 });
    p.ball(-2.5, HZ - .1, -7.3, 1.3, '#f6d493', { seg: 12, sy: .34, sz: .08 }); p.ball(-2.9, HZ + .15, -7.28, .75, '#6cc95a', { seg: 9, sy: .5, sz: .08 });
    bar(p, -2.2, HZ + .2, -7.24, -1.95, HZ + 1.35, .06, DARK); for (let i = 0; i < 6; i++) { const a = -.5 + i * .83; p.ball(-1.95 + cos(a) * .36, HZ + 1.38 + sin(a) * .2, -7.22, .4, i % 2 ? '#43ad55' : '#5cc463', { seg: 7, sy: .26, sz: .1, rz: a * .7 }); } for (const s of [-1, 1]) p.ball(-1.95 + s * .09, HZ + 1.24, -7.18, .08, DARK, { seg: 5, sz: .5 });
    p.box(-3.05, HZ + .25, -7.24, .5, .42, .06, PALE); p.cone(-3.05, HZ + .64, -7.24, .45, .4, '#d9963f', { seg: 6, sz: .2 }); p.box(-3.05, HZ + .25, -7.2, .16, .28, .04, DEEP);
  };
  const sceneB = p => {   // hoàng hôn, hải đăng
    p.ball(-.2, HZ + .5, -7.35, 1.05, '#fff0a8', { seg: 18, sz: .03, flat: 1 }); p.ball(-.2, HZ + .5, -7.32, .85, '#ffb52e', { seg: 18, sz: .03, flat: 1 });
    for (const [x, r] of [[-3.3, .9], [-2.3, .65]]) p.ball(x, HZ - .1, -7.3, r, '#b56a94', { seg: 10, sy: 1.1, sz: .08 });
    for (const [x, r] of [[2.2, .5], [2.8, .62], [3.4, .45]]) p.ball(x, HZ - .02, -7.27, r, '#7c6a8c', { seg: 7, sy: .75, sz: .12 });
    for (let i = 0; i < 5; i++) p.cyl(2.8, HZ + .35 + i * .3, -7.24, .27 - i * .025, .3, i % 2 ? CREAM : RED, { r2: .245 - i * .025, seg: 6, open: true }); p.cyl(2.8, HZ + 1.85, -7.24, .24, .08, INK, { seg: 8 }); p.cyl(2.8, HZ + 1.92, -7.24, .13, .24, '#fff3a0', { seg: 7, flat: 1 }); p.cone(2.8, HZ + 2.16, -7.24, .22, .22, RED, { seg: 8 });
    p.raw(new p.T.CylinderGeometry(.06, .3, 1.7, 6).rotateZ(-PI / 2 + PI), 1.75, HZ + 2.04, -7.29, 1, 1, .05, '#fff6c0', { flat: 1 });
  };
  const sceneC = p => {   // đêm trăng, núi băng, chim cánh cụt
    disk(p, 2.7, 5, -7.36, .42, '#fff6c8', .04, 16); disk(p, 2.92, 5.1, -7.34, .36, '#33407f', .04, 14);
    for (let i = 0; i < 16; i++) p.raw(coin(4), -3.9 + (i * 47 % 78) / 10, 4.35 + (i * 31 % 13) / 10, -7.34, .05 + (i % 3) * .02, .07 + (i % 3) * .02, 1, '#ffffff', { flat: 1 });
    for (const [x, h, w] of [[-3.3, 1.1, .75], [-2.4, 1.75, .95], [-1.65, .9, .6]]) p.cone(x, HZ - .2, -7.28, w, h, '#a8d8f8', { seg: 5, top: '#ffffff', sz: .15, rz: 0 });
    p.ball(2.6, HZ - .05, -7.28, 1, '#e8f7ff', { seg: 10, sy: .3, sz: .08 }); for (const [x, s] of [[2.2, 1], [2.85, .72]]) { p.ball(x, HZ + .3 + .27 * s, -7.22, .24 * s, INK, { seg: 9, sy: 1.4, sz: .4 }); p.ball(x, HZ + .28 + .22 * s, -7.17, .16 * s, '#ffffff', { seg: 8, sy: 1.35, sz: .4 }); p.ball(x, HZ + .3 + .62 * s, -7.2, .17 * s, INK, { seg: 8, sz: .5 }); p.cone(x, HZ + .3 + .56 * s, -7.13, .05 * s, .12, ORG, { seg: 5, rx: PI / 2 }); for (const e of [-1, 1]) p.ball(x + e * .06 * s, HZ + .3 + .66 * s, -7.12, .025, '#ffffff', { seg: 4 }); }
  };
  let cut = [];
  const sea = q => { light(q);
    const T = q.T; cut = []; const mark = f => { const a = q.P.length / 3; f(); cut.push([a, q.P.length / 3]); };
    mark(() => q.raw(grid(T, (u, v) => [-X + u * 2 * X, HZ - .6 + v * (Y1 - HZ + .6), -7.38], 2, 5), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }));
    mark(() => sceneA(q)); mark(() => sceneB(q)); mark(() => sceneC(q));
    ['#4ab6ee', '#2f97dc', '#2178c2'].forEach((c, k) => { mark(() => q.raw(grid(T, (u, v) => [-X + u * 2 * X, v, -7.14 + k * .09], 18, 1), 0, 0, 0, 1, 1, 1, c, { flat: 1 })); mark(() => q.raw(grid(T, (u, v) => [-X + u * 2 * X, v, -7.12 + k * .09], 18, 1), 0, 0, 0, 1, 1, 1, k === 2 ? '#e9fbff' : '#a9e6ff', { flat: 1 })); });
    mark(() => { for (const [x, y, s] of [[-1.4, 5.15, 1], [1.1, 4.75, .8], [-3.1, 4.85, .7]]) for (const [a, b, r] of [[0, 0, .3], [.3, -.05, .22], [-.32, -.06, .24], [.05, .14, .22]]) q.ball(x + a * s, y + b * s, -7.31, r * s, '#ffffff', { seg: 8, sy: .75, sz: .06, flat: 1 }); });
  };
  let ca = null, cb = null, sky = null;
  const seaTick = (g, t) => {
    const T = window.THREE, me = g.children[0].geometry, P = me.attributes.position, K = me.attributes.color, B = g.userData.b || (g.userData.b = P.array.slice());
    if (!ca) { ca = new T.Color(); cb = new T.Color(); sky = SK.map(a => a.map(c => new T.Color(c))); }
    const mix = (o, k) => { o.setRGB(0, 0, 0); for (let i = 0; i < 3; i++) { o.r += sky[i][k].r * S.amt[i]; o.g += sky[i][k].g * S.amt[i]; o.b += sky[i][k].b * S.amt[i]; } }; mix(ca, 0); mix(cb, 1);
    for (let i = cut[0][0]; i < cut[0][1]; i++) { const u = Math.min(1, Math.max(0, (B[i * 3 + 1] - HZ) / (Y1 - HZ))); K.array[i * 3] = lerp(cb.r, ca.r, u); K.array[i * 3 + 1] = lerp(cb.g, ca.g, u); K.array[i * 3 + 2] = lerp(cb.b, ca.b, u); }
    for (let k = 0; k < 3; k++) for (let i = cut[1 + k][0]; i < cut[1 + k][1]; i++) { const y = B[i * 3 + 1], h = Math.min(1, Math.max(0, (Y1 - .7 - y) / 1.2)); P.array[i * 3 + 1] = HZ - .6 + (y - HZ + .6) * S.amt[k] - S.tilt * B[i * 3] * .2 * h; }
    for (let k = 0; k < 3; k++) { for (let i = cut[4 + k * 2][0]; i < cut[4 + k * 2][1]; i++) P.array[i * 3 + 1] = B[i * 3 + 1] ? TOP[k] + swell(B[i * 3], k, t) : Y0 - .05; for (let i = cut[5 + k * 2][0]; i < cut[5 + k * 2][1]; i++) P.array[i * 3 + 1] = TOP[k] + swell(B[i * 3], k, t) - (B[i * 3 + 1] ? 0 : .07); }
    for (let i = cut[10][0]; i < cut[10][1]; i++) P.array[i * 3] = B[i * 3] + sin(t * .12) * .5;
    P.needsUpdate = K.needsUpdate = true;
  };

  const TX = -8.2, TZ = 1.1, TY = 1.28, ISL = [[-1.05, -.4], [.1, .45], [1.1, -.42]];                    // bàn bản đồ, ba hòn đảo
  const CX = 8.8, CZ = .7, WX = 9.3, WY = 3.55, WR = 1.4;                                                // rương; cửa tròn
  const HX = -8.85, HY = 3.5, HW = -5.5, PX = -5.05, PZ = -5.6;                                            // võng; sào vẹt
  const lantern = (q, x, y, z) => { q.cyl(x, y - .5, z, .025, .5, INK, { seg: 4 }); q.cone(x, y - .75, z, .34, .28, BRASS, { seg: 8 }); q.cyl(x, y - 1.25, z, .24, .5, '#fff2a8', { seg: 8, flat: 1 }); for (const s of [-1, 1]) q.box(x + s * .17, y - 1.25, z + .17, .05, .5, .05, BRASS); q.cyl(x, y - 1.35, z, .31, .12, BRASS, { seg: 8 }); };
  const J = joints(), JP = joints(), KEEP = v => o => { o.s = v(); };

  function small(q) {   // mọi món nhỏ cử động
    light(q, .3);
    const lamp = [-5.15, 5.15]; lamp.forEach((x, i) => J.add(q, x, 6.3, -6.75, () => lantern(q, x, 6.3, -6.75), (o, t) => { o.rz = sin(t * 1.3 + i * .7) * .07 + S.tilt * .75; }));
    // quả địa cầu
    q.see = (a, b, c, x, y, z) => Math.hypot(x + 11, y - 1.55, z + 1.1) > .655; J.add(q, -11, 1.55, -1.1, () => { q.ball(-11, 1.55, -1.1, .72, '#4ab6ee', { seg: 16 }); for (const [a, b, r, c] of [[.3, .35, .34, GRN], [.9, -.2, .27, '#7ccb5c'], [2.2, .25, .4, GRN], [2.9, -.45, .25, PALE], [4, .1, .33, '#7ccb5c'], [5, .5, .28, GRN], [5.4, -.4, .3, PALE]]) q.ball(-11 + cos(a) * cos(b) * .5, 1.55 + sin(b) * .5, -1.1 + sin(a) * cos(b) * .5, r, c, { seg: 7 }); for (const s of [-1, 1]) q.ball(-11, 1.55 + s * .58, -1.1, .24, '#ffffff', { seg: 8, sy: .7 }); }, o => { o.ry = S.globe; });
    q.see = .3;
    // dây còi và chuông
    J.add(q, 5.75, 4.6, -6.6, () => { q.cyl(5.75, 2.9, -6.6, .035, 1.85, '#e9c98f', { seg: 5 }); q.cyl(5.75, 2.62, -6.6, .09, .36, RED, { seg: 8 }); q.ball(5.75, 2.6, -6.6, .13, GOLD, { seg: 7 }); }, (o, t) => { o.dy = -S.rope * .4; o.rz = sin(t * 1.1) * .03 + S.tilt * .3; });
    J.add(q, 6.85, 4.75, -6.75, () => { q.cyl(6.85, 4.05, -6.75, .46, .22, GOLD, { r2: .34, seg: 14 }); q.cyl(6.85, 4.27, -6.75, .34, .3, GOLD, { r2: .24, seg: 14 }); q.ball(6.85, 4.55, -6.75, .24, GOLD, { seg: 10 }); q.ball(6.85, 4, -6.75, .12, DARK, { seg: 7 }); q.cyl(6.85, 3.3, -6.75, .02, .7, '#e9c98f', { seg: 4 }); q.ball(6.85, 3.3, -6.75, .09, TEAL, { seg: 6 }); }, (o, t) => { o.rz = sin(t * 11) * S.bell * .6 + S.tilt * .4; });
    // cờ nhỏ cắm trên ba hòn đảo
    [RED, PUR, ORG].forEach((c, i) => { const x = TX + ISL[i][0] + .2, z = TZ + ISL[i][1] - .02; J.add(q, x, TY, z, () => { q.cyl(x, TY, z, .025, .72, CREAM, { seg: 5 }); q.box(x + .18, TY + .46, z, .36, .24, .03, c); q.ball(x, TY + .74, z, .045, GOLD, { seg: 5 }); }, KEEP(() => S.flags[i])); });
    // báu vật trong rương
    q.see = .4; const T0 = [CX, 1.3, CZ], up = i => (o, t) => { o.s = S.prize === i ? S.prizeS : 0; o.dy = sin(t * 2) * .07; o.ry = sin(t * .9) * .35; };
    J.add(q, ...T0, () => { const [x, y, z] = T0; q.cyl(x, y, z, .5, .34, GOLD, { seg: 14 }); q.cyl(x, y, z, .54, .1, RED, { seg: 14 }); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; q.cone(x + cos(a) * .42, y + .3, z + sin(a) * .42, .15, .42, GOLD, { seg: 5 }); q.ball(x + cos(a) * .42, y + .74, z + sin(a) * .42, .07, [RED, TEAL, PUR][i % 3], { seg: 5 }); } }, up(0));
    J.add(q, ...T0, () => { const [x, y, z] = T0; q.box(x, y, z, .95, 1.15, .22, '#ffffff'); for (const s of [-1, 1]) q.box(x, y - .04, z + s * .14, 1.05, 1.23, .07, PUR); q.box(x - .52, y - .04, z, .08, 1.23, .35, '#7a5cc4'); q.ball(x + .03, y + .68, z + .19, .26, GOLD, { seg: 9, sz: .15 }); eye(q, x - .06, y + .72, z + .23, .035); eye(q, x + .12, y + .72, z + .23, .035); q.box(x + .03, y + .56, z + .22, .14, .03, .03, INK); q.box(x + .03, y + .15, z + .18, .6, .1, .03, CREAM); }, up(1));
    J.add(q, ...T0, () => { const [x, y, z] = T0; q.ball(x, y + .38, z, .42, '#d99a5a', { seg: 10 }); q.ball(x, y + 1, z, .38, '#d99a5a', { seg: 10 }); q.ball(x, y + .36, z + .24, .28, '#ffe6c2', { seg: 8 }); for (const s of [-1, 1]) { q.ball(x + s * .28, y + 1.32, z, .15, '#d99a5a', { seg: 7 }); q.ball(x + s * .44, y + .5, z + .12, .16, '#d99a5a', { seg: 7 }); q.ball(x + s * .24, y + .08, z + .3, .17, '#d99a5a', { seg: 7 }); eye(q, x + s * .13, y + 1.06, z + .35, .05); q.cone(x + s * .02, y + .7, z + .33, .11, .24, RED, { seg: 5, rz: -s * PI / 2 }); } q.ball(x, y + .92, z + .33, .14, '#ffe6c2', { seg: 7 }); q.ball(x, y + .97, z + .46, .05, INK, { seg: 5 }); }, up(2));
    q.see = .3;
    // quả lắc đồng hồ
    J.add(q, 11.35, 4.4, 3.2, () => { q.box(11.6, 3.1, 3.2, .05, 1.3, .07, BRASS); q.ball(11.55, 3.05, 3.2, .22, GOLD, { seg: 9, sz: 1 }); }, (o, t) => { o.rx = sin(t * 2.6) * .28; });
  }

  // ---- chú vẹt nhiều màu
  function parrot(q) {
    light(q, false);
    q.ball(0, .52, 0, .42, '#ff5a4f', { seg: 12, sy: 1.25, sz: .9 }); q.ball(0, .46, .2, .3, '#ffd23f', { seg: 9, sy: 1.15, sz: .75 }); q.ball(0, 1.18, .06, .38, '#ff5a4f', { seg: 12 });
    for (const s of [-1, 1]) { q.ball(s * .19, 1.22, .3, .16, '#ffffff', { seg: 9, sz: .6 }); eye(q, s * .2, 1.23, .41, .075); q.cyl(s * .14, -.02, .05, .035, .14, ORG, { seg: 5 }); q.ball(s * .14, .0, .12, .09, ORG, { seg: 6, sy: .5, sz: 1.4 }); }
    q.ball(0, 1.12, .44, .15, '#ffc93c', { seg: 9, sy: .95, sz: 1.25 }); q.cone(0, 1.1, .6, .1, .24, '#f0a02c', { seg: 7, rx: PI - .25 }); for (let i = 0; i < 3; i++) q.cone((i - 1) * .08, 1.48, -.02 - Math.abs(i - 1) * .06, .08, .4 - Math.abs(i - 1) * .08, [GRN, GOLD, '#3fa9f5'][i], { seg: 5, rx: -.35, rz: (1 - i) * .35 });
    ['#3fa9f5', GRN, GOLD].forEach((c, i) => q.raw(gem(0), (i - 1) * .13, -.2, -.42 - (i === 1 ? .1 : 0), .13, .5, .13, c, { rx: .5 }));
    for (const s of [-1, 1]) JP.add(q, s * .36, .82, 0, () => { q.ball(s * .47, .5, -.04, .17, GRN, { seg: 8, sy: 2.3, sz: 1.7 }); q.ball(s * .52, .36, -.1, .13, '#3fa9f5', { seg: 7, sy: 2.4, sz: 1.7 }); q.ball(s * .5, .72, 0, .15, GOLD, { seg: 7, sz: 1.5 }); }, (o, t) => { o.rz = s * (.05 + S.flap * (1.15 + sin(t * 20) * .75)); });
  }

  C.room({
    id: 'r_port', block: 'port', door: [-2.6, -1.4], icon: '🚢', name: 'Khoang Thuyền Trưởng', size: [24, 15], wall: '#f2d3a0', floor: '#d99e62', plank: '#b97b45', bg: '#9fdcf5', high: 7,
    build(p) {
      light(p);
      // ---- vách gỗ thân tàu: nẹp dưới, sườn cong, thanh gờ
      p.box(0, 0, -7.42, 24, 1.7, .16, WOOD); p.box(0, 1.7, -7.38, 24, .16, .26, DARK); p.box(0, 6.78, -7.3, 24, .22, .42, DARK);
      for (let i = 0; i < 17; i++) p.raw(geo('o', T => new T.PlaneGeometry(1, 1)), -11.9 + i * 1.49, 1.1, -7.32, .07, 1.2, 1, DARK, { flat: 1 });
      for (const s of [-1, 1]) { p.box(s * 11.94, 0, 0, .12, 1.7, 15, WOOD); p.box(s * 11.9, 1.7, 0, .2, .16, 15, DARK); for (const z of [-7.2, -3.4, .9, 5.2]) { p.box(s * 11.86, 0, z, .3, 7, .42, DARK); p.ball(s * 11.72, 5.2, z, .13, BRASS); } hole(p, s * 11.95, 3.9, -1.25, -s * PI / 2, .82); }
      hole(p, -11.95, 3.9, 3.05, PI / 2, .82);
      for (const x of [-5.15, 5.15]) { p.box(x, 6.3, -7.05, .12, .12, .8, INK); p.ball(x, 6.36, -6.72, .09, BRASS, { seg: 5 }); }

      // ---- cửa kính lớn
      p.part(0, 0, 0, sea, seaTick);
      for (const s of [-1, 1]) { p.box(s * (X + .12), Y0 - .3, -7.05, .42, Y1 - Y0 + .6, .6, DARK); for (const y of [2.3, 3.9, 5.4]) p.raw(coin(6), s * (X + .12), y, -6.73, .1, .1, 1, GOLD, { flat: 1 }); } p.box(0, Y0 - .32, -7.05, 2 * X + .6, .36, .7, DARK); p.box(0, Y1, -7.05, 2 * X + .6, .34, .62, DARK); for (const x of [-1.42, 1.42]) p.box(x, Y0, -6.86, .12, Y1 - Y0, .12, PALE);
      p.sign(0, 5.98, -6.68, 'TÀU VUI', { w: 3.6, h: .82, bg: NAVY, fg: '#ffffff', frame: GOLD });

      // ---- bàn điều khiển
      p.soft(0, 0, -6.35, 8.6, 1.35, 1.1, '#3f8f9b', { b: .16 }); p.box(0, 1.3, -6.35, 8.8, .12, 1.25, PALE); p.solid(0, -6.6, 8.8, 1.9);
      for (const [x, c, a] of [[-3.5, RED, .6], [-2.6, GOLD, -.7], [2.5, TEAL, .3], [3.4, ORG, -.4]]) { disk(p, x, .72, -5.82, .39, BRASS, .09, 14); disk(p, x, .72, -5.82, .31, CREAM, .11, 12); p.box(x, .7, -5.7, .05, .26, .04, c, { rz: a }); }
      for (let i = 0; i < 6; i++) p.ball(-3.75 + i * .38, 1.46, -6, .12, [RED, GOLD, GRN, '#3fa9f5', PUR, ORG][i], { seg: 7, sy: .7 }); for (let i = 0; i < 3; i++) { bar(p, 2.2 + i * .45, 1.4, -6.1, 2.1 + i * .5, 1.95, .04, INK); p.ball(2.1 + i * .5, 2, -6.1, .12, [RED, GOLD, TEAL][i], { seg: 7 }); }
      p.at(3.9, 1.42, -6.4, 0, q => { q.cyl(0, 0, 0, .22, .4, CREAM, { seg: 10 }); q.ring(.24, .2, 0, .12, .035, CREAM, { seg: 9 }); q.cyl(0, .4, 0, .18, .02, '#8a4f2a', { seg: 9, flat: 1 }); }); p.at(-1.35, 1.42, -6.35, 0, q => { q.cyl(0, 0, 0, .3, .16, BRASS, { seg: 12 }); q.cyl(0, .15, 0, .25, .03, '#ffffff', { seg: 12, flat: 1 }); q.box(0, .18, 0, .05, .02, .4, RED, { ry: .5 }); });

      // ---- bánh lái
      p.cyl(0, 0, -5.05, .75, .16, DARK, { seg: 14 }); p.cyl(0, .16, -5.05, .3, 1.75, WOOD, { r2: .24, seg: 10 }); p.cyl(0, .5, -5.05, .38, .12, BRASS, { seg: 10 }); p.soft(0, 1.75, -5.05, .7, .85, .55, WOOD, { b: .14 }); p.post(0, -4.95, .75);
      p.part(0, 2.18, -4.55, q => { light(q, (a, b, c) => c > -.35); q.ring(0, 0, 0, 1.02, .13, WOOD, { seg: 24 }); q.raw(geo('vanh', T => new T.RingGeometry(.94, 1.06, 20)), 0, 0, .135, 1.02, 1.02, 1, GOLD, { flat: 1 }); q.ring(0, 0, 0, .42, .07, BRASS, { seg: 16 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.cyl(cos(a) * .2, sin(a) * .2, 0, .065, 1.1, i ? PALE : RED, { rz: a - PI / 2, seg: 6 }); q.ball(cos(a) * 1.38, sin(a) * 1.38, 0, .115, i ? WOOD : RED, { seg: 7, sy: 1.7, rz: a - PI / 2 }); } q.ball(0, 0, .08, .24, GOLD, { seg: 12, sz: .8 }); q.ball(0, 0, .27, .1, RED, { seg: 8 }); }, g => { g.rotation.z = S.wheel; });

      // ---- còi, chuông
      p.box(5.75, 4.75, -7.1, .7, .3, .8, BRASS); p.cyl(5.75, 5, -6.9, .13, .55, BRASS, { seg: 8 }); p.cyl(5.75, 5.5, -6.95, .16, .5, GOLD, { r2: .42, seg: 12, rx: .9 }); p.ball(5.75, 5.02, -6.75, .14, RED, { seg: 7 }); p.box(6.85, 4.8, -7.05, .16, .14, .9, DARK); p.box(6.3, 3.4, -7.36, 2, 1.7, .08, '#d9a45f'); p.ball(6.85, 4.8, -6.6, .1, BRASS, { seg: 6 });

      // ---- cửa tròn nhìn ra biển
      disk(p, WX, WY, -7.42, WR, '#bfeaff', .06, 26); p.ball(WX + .7, WY + .72, -7.34, .24, '#ffe27a', { seg: 10, sz: .1, flat: 1 }); for (const [a, b, r] of [[-.6, .62, .26], [-.35, .56, .2], [-.85, .55, .17]]) p.ball(WX + a, WY + b, -7.33, r, '#ffffff', { seg: 8, sy: .7, sz: .1, flat: 1 });
      const wave = (k, h, c, z) => { const T = p.T, s = new T.Shape(), a0 = Math.asin(h / WR), n = 18; s.moveTo(cos(a0) * WR, h); for (let i = 1; i <= n; i++) { const a = a0 - (PI + 2 * a0) * i / n; s.lineTo(cos(a) * WR, sin(a) * WR); } const w = cos(a0) * WR; for (let i = 1; i < 14; i++) s.lineTo(-w + 2 * w * i / 14, h + sin(i * 1.35 + k) * .06); p.raw(new T.ShapeGeometry(s), WX, WY, z, 1, 1, 1, c, { flat: 1 }); };
      wave(0, -.05, '#4ab6ee', -7.28); wave(2, -.32, '#2178c2', -7); p.ring(WX, WY, -6.96, WR + .06, .2, BRASS, { seg: 28 }); for (let i = 0; i < 10; i++) p.raw(coin(6), WX + cos(i * PI / 5) * (WR + .1), WY + sin(i * PI / 5) * (WR + .1), -6.74, .09, .09, 1, '#fff1b8', { flat: 1 });
      p.soft(WX, 0, -6.75, 4.2, .85, 1.2, DARK, { b: .1 }); p.soft(WX, .8, -6.75, 4, .28, 1.1, TEAL, { b: .12 }); p.solid(WX, -6.75, 4.2, 1.3); for (const [x, c, r] of [[7.75, GOLD, .2], [10.8, PINK, -.2]]) p.soft(x, 1.02, -6.85, .8, .72, .3, c, { b: .13, rx: -.25, rz: r * .4 });
      for (const x of [8.3, 10.3]) { disk(p, x, .42, -6.16, .1, BRASS, .08, 8); }

      // ---- võng giữa hai cột, tranh bản đồ biển
      for (const x of [-11.35, -6.35]) { p.cyl(x, 0, HW, .2, 3.9, DARK, { seg: 9 }); p.cyl(x, 0, HW, .34, .22, BRASS, { seg: 9 }); p.ball(x, 4, HW, .26, GOLD, { seg: 8 }); for (let i = 0; i < 3; i++) p.cyl(x, 3.3 + i * .12, HW, .235, .09, '#e9c98f', { seg: 9 }); p.post(x, HW, .35); } p.solid(HX, HW, 4.4, .9);
      p.part(HX, HY, HW, q => {
        light(q, false);
        const T = q.T, f = (a, b) => (u, v) => { const x = a + (b - a) * u, w = v * 2 - 1; return [x * 1.95, -1.95 + x * x * x * x * 1.1 + w * w * .16, w * .72 * (1 - x * x * .35)]; };
        for (let i = 0; i < 9; i++) q.raw(grid(T, f(-1 + i * 2 / 9, -1 + (i + 1) * 2 / 9), 2, 3, true), 0, 0, 0, 1, 1, 1, i % 2 ? CREAM : ['#ff7a6b', GOLD, TEAL, '#ff7a6b', GOLD][i / 2], { flat: 1 });
        for (const s of [-1, 1]) { for (const z of [-.42, -.14, .14, .42]) { const dx = s * .47, dy = .82; q.box(s * 1.95, -.8, z, .04, Math.hypot(dx, dy) + .02, .04, '#e9c98f', { rz: Math.atan2(-dx, dy), rx: -z * .9 }); } }
        q.soft(1.3, -1.72, 0, .75, .32, .95, '#8fc8ff', { b: .14, rz: .45 }); q.soft(-1.3, -1.72, 0, .75, .32, .95, PINK, { b: .14, rz: -.45 });
      }, (g, t) => { g.rotation.x = sin(t * 1.9) * (.05 + S.swing * .3) ; });
      p.at(HX, 4.25, -7.36, 0, q => { q.box(0, -.12, 0, 4.7, 2.24, .12, BRASS); q.box(0, 0, .05, 4.46, 2, .1, '#8ad4f2'); for (const [x, y, r, sy, c] of [[-1.4, 1.35, .55, .6, '#f3d58c'], [-1.1, .62, .34, 1.1, '#a5d86e'], [.35, 1.35, .62, .5, '#a5d86e'], [.2, .75, .34, 1, '#f3d58c'], [1.5, 1.3, .5, .7, '#ffb98a'], [1.6, .5, .32, .6, '#a5d86e']]) q.ball(x, y, .12, r, c, { seg: 9, sy, sz: .1, flat: 1 }); for (let i = 0; i < 9; i++) q.raw(geo('o', T => new T.PlaneGeometry(1, 1)), -1 + i * .32, .3 + sin(i * .5) * .14, .17, .17, .06, 1, RED, { rz: .2, flat: 1 }); for (const s of [-1, 1]) q.box(1.9, .3, .13, .3, .07, .03, RED, { rz: s * .785 }); });

      // ---- sào vẹt
      p.cyl(PX, 0, PZ, .5, .14, DARK, { seg: 12 }); p.cyl(PX, .1, PZ, .08, 2.15, WOOD, { seg: 7 }); p.cyl(PX - .75, 2.25, PZ, .08, 1.5, PALE, { rz: -PI / 2, seg: 7 }); for (const s of [-1, 1]) p.ball(PX + s * .75, 2.25, PZ, .12, GOLD, { seg: 6 }); p.cyl(PX + .56, 2.3, PZ, .14, .2, '#3fa9f5', { r2: .2, seg: 8 }); p.ball(PX + .56, 2.52, PZ, .13, GOLD, { seg: 6, sy: .6 }); p.post(PX, PZ, .5);
      p.part(PX, 2.36, PZ, parrot, (g, t) => { const a = S.fly * PI * 2, k = sin(Math.min(1, S.fly) * PI); g.position.set(PX + (1 - cos(a)) * 2.3, 2.36 + k * 1.9 + Math.abs(sin(t * 7)) * S.nod * .25, PZ + k * 3.2 + sin(a) * 1.1); g.rotation.set(k * .4, S.fly ? a + PI / 2 * k : sin(t * .8) * .35, sin(t * 6) * S.nod * .2); JP.tick(g, t); });

      // ---- bàn bản đồ, địa cầu
      p.box(TX, 1.02, TZ, 4, .16, 2.5, WOOD, { top: PALE }); p.solid(TX, TZ, 4, 2.5); p.box(TX, .82, TZ, 3.6, .22, 2.1, DARK); for (const a of [-1, 1]) for (const b of [-1, 1]) { p.cyl(TX + a * 1.65, 0, TZ + b * .9, .13, .95, DARK, { seg: 7, r2: .2 }); p.ball(TX + a * 1.65, .16, TZ + b * .9, .18, BRASS, { seg: 6 }); }
      p.box(TX, 1.18, TZ, 3.6, .05, 2.12, '#f6e3b4', { flat: 1 }); p.box(TX, 1.2, TZ, 3.35, .05, 1.88, '#7fd0f2', { flat: 1 }); for (const s of [-1, 1]) p.cyl(TX + s * 1.82, 1.26, TZ - 1.08, .1, 2.16, '#eccf90', { rx: PI / 2, seg: 8 });
      ISL.forEach(([x, z], i) => { const a = TX + x, b = TZ + z; p.ball(a, TY - .02, b, .4, '#f7d58f', { seg: 10, sy: .22, sz: .75 }); p.ball(a - .05, TY + .02, b, .27, '#7ccb5c', { seg: 8, sy: .35, sz: .75 });
        if (i === 0) { p.cyl(a - .1, TY, b, .035, .42, DARK, { seg: 5 }); for (let k = 0; k < 5; k++) p.ball(a - .1 + cos(k * 1.257) * .13, TY + .43, b + sin(k * 1.257) * .13, .15, GRN, { seg: 5, sy: .3, sz: .5, ry: -k * 1.257 }); }
        else if (i === 1) { p.ball(a - .1, TY + .2, b, .17, '#ffb52e', { seg: 8, sy: 1.25 }); for (let k = 0; k < 4; k++) p.cone(a - .1, TY + .36, b, .05, .24, GRN, { seg: 4, rz: (k - 1.5) * .4 }); }
        else { p.ball(a - .1, TY + .2, b, .19, '#8a8f9f', { seg: 8 }); for (const s of [-1, 1]) { p.cone(a - .1 + s * .11, TY + .33, b, .07, .15, '#8a8f9f', { seg: 4 }); p.ball(a - .1 + s * .07, TY + .22, b + .17, .03, '#ffffff', { seg: 4 }); } } });
      for (let i = 0; i < 9; i++) { const u = i / 8, x = lerp(1.35, -1, u), z = .62 + sin(u * 9) * .22 - u * .5; p.box(TX + x, 1.25, TZ + z, .1, .02, .04, CREAM, { ry: .3, flat: 1 }); }
      p.cyl(-11, 0, -1.1, .5, .14, DARK, { seg: 12 }); p.cyl(-11, .1, -1.1, .09, .7, BRASS, { seg: 7 }); p.ring(-11, 1.55, -1.1, .84, .05, BRASS, { seg: 20, ry: .25 }); p.post(-11, -1.1, .85);

      // ---- rương kho báu
      p.soft(CX, 0, CZ, 2.5, 1.02, 1.5, '#a8632f', { b: .08 }); p.solid(CX, CZ, 2.6, 1.7); for (const x of [-1.05, 0, 1.05]) p.box(CX + x, 0, CZ, .24, 1.06, 1.58, BRASS); p.box(CX, .86, CZ, 2.58, .16, 1.58, BRASS); p.box(CX, 1, CZ, 2.25, .05, 1.3, '#ffdf6b', { flat: 1 }); p.soft(CX, .55, CZ + .8, .46, .5, .14, GOLD, { b: .06 }); p.ball(CX, .84, CZ + .88, .07, INK, { seg: 6 }); p.box(CX, .62, CZ + .88, .06, .2, .04, INK);
      for (let i = 0; i < 18; i++) p.raw(coin(6), CX - .95 + (i * 37 % 20) * .1, 1.09 + (i % 3) * .05, CZ - .5 + (i * 23 % 11) * .1, .17, .17, 1, i % 2 ? GOLD : '#ffe07a', { rx: -PI / 2 + (i % 5 - 2) * .16, ry: (i % 4 - 1.5) * .16, flat: 1 }); [[-.8, .3, RED], [.75, .35, TEAL], [.85, -.2, PUR], [-.65, -.25, '#3fa9f5']].forEach(([x, z, c]) => p.raw(new p.T.OctahedronGeometry(1, 0), CX + x, 1.2, CZ + z, .16, .2, .16, c));
      p.part(CX, 1.05, CZ - .72, q => { light(q, (a, b, c, x) => Math.abs(a) < .9 || (a < 0 && x < -1.2)); const T = q.T; q.raw(new T.CylinderGeometry(1, 1, 1, 12, 1, false, 0, PI).rotateZ(PI / 2), 0, 0, .72, 2.46, .62, .75, '#b9703a'); for (const x of [-1.05, 0, 1.05]) q.raw(new T.CylinderGeometry(1, 1, 1, 12, 1, false, 0, PI).rotateZ(PI / 2), x, 0, .72, .25, .67, .8, BRASS); q.box(0, -.04, .72, 2.5, .06, 1.5, '#7d3f3a'); q.box(0, -.1, .72, 1.9, .08, 1, '#c65a52'); }, g => { g.rotation.x = -S.lid * 1.85; });

      // ---- phần gồm nhiều món nhỏ cử động
      p.part(0, 0, 0, small, (g, t) => J.tick(g, t));

      // ---- vách phải: tủ sách, tàu trong chai; đồng hồ quả lắc
      p.at(11.3, 0, -3.4, -PI / 2, q => { q.box(0, 0, 0, 2.9, 4.3, .9, WOOD); q.box(0, 4.3, .05, 3.1, .18, 1.05, DARK); q.solid(0, 0, 2.9, 1); for (let k = 0; k < 3; k++) { q.box(0, .3 + k * 1.3, .38, 2.6, 1.12, .2, DEEP); q.box(0, .24 + k * 1.3, .55, 2.7, .1, .3, PALE); }
        for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) q.box(-1.1 + i * .24, .34 + k * 1.3, .56, .2, .66 + (i * 5 % 4) * .08, .22, [RED, '#3fa9f5', GOLD, GRN, PUR, ORG, PINK][(i + k * 3) % 7]); q.ball(.85, .62, .6, .28, GOLD, { seg: 8 });
        q.cyl(-.75, 3.35, .62, .32, 1.15, '#c9f0ff', { rz: -PI / 2, seg: 10, flat: 1 }); q.cyl(.4, 3.35, .62, .14, .32, '#c9f0ff', { rz: -PI / 2, seg: 8, flat: 1 }); q.cyl(.7, 3.35, .62, .12, .16, DARK, { rz: -PI / 2, seg: 7 }); q.ball(-.2, 3.25, .93, .3, DARK, { seg: 7, sy: .3, sz: .25 }); q.box(-.2, 3.3, .97, .04, .34, .03, DARK); q.box(-.05, 3.36, .97, .24, .24, .03, RED); q.cyl(1, 1.64, .6, .18, .5, TEAL, { seg: 8, r2: .12 }); q.ball(1, 2.3, .6, .2, GRN, { seg: 6 }); });
      p.box(11.85, 2.6, 3.2, .3, 2.7, 1.3, DEEP); p.box(11.7, 2.7, 3.2, .06, 1.6, 1.05, '#4a2c1c'); p.cyl(11.75, 4.95, 3.2, .78, .3, WOOD, { rz: PI / 2, seg: 16 }); p.cyl(11.46, 4.95, 3.2, .64, .04, CREAM, { rz: PI / 2, seg: 16, flat: 1 }); p.box(11.4, 4.95, 3.2, .04, .48, .07, INK); p.box(11.4, 4.95, 3.36, .04, .07, .36, RED);
      // ---- vách trái: mỏ neo vàng, áo và mũ thuyền trưởng
      p.at(-11.72, 0, 6.35, PI / 2, q => { q.box(0, 4.6, 0, 2, .2, .16, DARK); for (const x of [-.6, .6]) q.ball(x, 4.6, .16, .1, GOLD, { seg: 6 }); q.soft(-.6, 3, .2, 1, 1.6, .26, NAVY, { b: .12 }); for (let i = 0; i < 3; i++) q.ball(-.6, 3.4 + i * .36, .36, .07, GOLD, { seg: 6 }); q.cyl(.6, 4.1, .2, .4, .22, NAVY, { seg: 10 }); q.ball(.6, 4.38, .2, .52, '#ffffff', { seg: 10, sy: .35 }); q.ball(.6, 4.25, .6, .1, GOLD, { seg: 6 }); });

      // ---- thảm hoa gió, thùng, dây thừng, trái cây
      p.raw(coin(26), 0, .07, 1.2, 3.5, 3.5, 1, NAVY, { rx: -PI / 2, flat: 1 }); p.raw(coin(26), 0, .09, 1.2, 3.2, 3.2, 1, CREAM, { rx: -PI / 2, flat: 1 }); p.raw(coin(26), 0, .11, 1.2, 2.7, 2.7, 1, '#9adcf2', { rx: -PI / 2, flat: 1 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4, l = i % 2 ? 1.5 : 2.5; for (const s of [-1, 1]) p.raw(grid(p.T, (u, v) => { const r = u < .5 ? 0 : v < .5 ? l : .55, b = u < .5 ? 0 : v < .5 ? 0 : s * PI / 8; const y = sin(b) * r; return [cos(b) * r, 0, s > 0 ? y : y]; }, 1, 1, true), 0, .125 + (i % 2 ? 0 : .012), 1.2, 1, 1, 1, i % 2 ? (s > 0 ? TEAL : '#7fded4') : (s > 0 ? RED : '#ff9a8a'), { ry: a, flat: 1 }); } p.raw(coin(12), 0, .16, 1.2, .34, .34, 1, GOLD, { rx: -PI / 2, flat: 1 });
      barrel(p, -11, 6.5, .9); barrel(p, -9.6, 6.7, .72, '#d99a55'); coil(p, -8.3, 0, 6.6, .55); p.post(-8.3, 6.6, .6);
      crate(p, 10.9, 6.4, 1.5, PALE); for (let i = 0; i < 9; i++) p.raw(gem(i > 2 ? 1 : 0), 10.45 + (i % 3) * .45, .95 + (i === 4 ? .22 : 0), 5.98 + Math.floor(i / 3) * .42, .25, .25, .25, i % 4 ? ORG : '#ffb52e'); crate(p, 8.9, 6.6, 1.2, '#d99a55'); for (let i = 0; i < 4; i++) p.ball(8.6 + i * .2, .98, 6.6, .13, '#ffe14d', { seg: 6, sz: 3, rx: .25, sy: 1 });
      p.at(-9.35, 0, 4.7, .3, q => { q.cyl(0, 0, 0, .42, .6, '#3fa9f5', { r2: .52, seg: 12 }); q.cyl(0, .56, 0, .47, .04, '#dff6ff', { seg: 12, flat: 1 }); q.ring(0, .6, 0, .5, .035, CREAM, { seg: 14 }); for (const [x, z, r] of [[.2, .1, .2], [-.15, .15, .16], [0, -.15, .19]]) q.ball(x, .64, z, r, '#ffffff', { seg: 7, flat: 1 }); q.post(0, 0, .5); }); for (const [x, z, r] of [[-8.5, 5.3, .26], [-8.1, 4.9, .16], [-10, 5.5, .2]]) p.disc(x, z, r, '#c9efff', .06, { seg: 10 });
    },
    people: [
      { look: { kind: 'cat', color: '#ffb566', top: '#ffffff', sleeve: '#ffffff', bottom: NAVY, s: 1.05, extraBody(p) { for (let i = 0; i < 3; i++) p.cyl(0, .82 + i * .22, 0, .505 - i * .045, .09, NAVY, { r2: .49 - i * .045, seg: 14 }); p.cone(0, 1.5, .4, .2, .36, RED, { seg: 4, rx: PI - .1 }); for (const s of [-1, 1]) p.cyl(s * .11, .82, .52, .1, .26, INK, { seg: 8 }); p.box(0, .92, .52, .16, .08, .08, GOLD); }, extraHead(p) { p.cyl(0, .98, 0, .42, .2, '#ffffff', { seg: 14, r2: .5 }); p.ball(0, 1.2, 0, .46, '#ffffff', { seg: 12, sy: .3 }); p.cyl(0, .98, 0, .44, .08, NAVY, { seg: 14 }); p.ball(0, 1.38, 0, .11, RED, { seg: 7 }); } }, at: [2.9, -4.5], face: .25 },
      { look: { kind: 'mouse', top: TEAL, bottom: '#3f5f8c', s: .98, extraBody(p) { p.cyl(.72, -.5, .3, .05, 2.6, WOOD, { seg: 6 }); p.ball(.72, -.45, .3, .3, '#ffffff', { seg: 8, sy: .5 }); for (let i = 0; i < 6; i++) p.ball(.72 + cos(i * 1.05) * .22, -.5, .3 + sin(i * 1.05) * .22, .13, i % 2 ? '#dff1ff' : '#ffffff', { seg: 5 }); }, extraHead(p) { p.ball(0, .8, -.04, .57, RED, { seg: 12, sy: .7 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.2) * .42, 1.06, sin(i * 1.2) * .4, .06, '#ffffff', { seg: 5 }); p.cone(-.5, .8, -.3, .13, .34, RED, { seg: 5, rz: 1.9 }); } }, at: [-10.7, 3.6], face: .9 },
      { look: { kind: 'bear', top: '#ffffff', bottom: '#4b5d8c', hat: 'chef', apron: PINK, s: 1.12, extraBody(p) { p.cyl(0, .98, .82, .48, .07, '#d5dce8', { seg: 14 }); p.cyl(-.17, 1.05, .8, .2, .14, '#ffd89a', { seg: 9 }); p.ball(-.17, 1.25, .8, .19, '#ff8fb0', { seg: 8, sy: .8 }); p.ball(-.17, 1.42, .8, .06, RED, { seg: 5 }); p.cyl(.2, 1.05, .84, .19, .14, '#ffd89a', { seg: 9 }); p.ball(.2, 1.24, .84, .18, '#9be0b8', { seg: 8, sy: .8 }); p.ball(.2, 1.4, .84, .06, GOLD, { seg: 5 }); } }, at: [11, 4.1], face: -.9 },
    ],
    spots: [
      { id: 'lai', at: [0, -2.9], icon: '🛞', name: 'Lái tàu', h: 4.4,
        lines: () => ['Con cầm lái nhé, mình ra khơi nào!', 'Đảo Dừa kia rồi!', 'Ngọn hải đăng kia rồi!', 'Chim cánh cụt trên băng kìa!', EN('Turn the wheel!'), EN('A coconut island!'), EN('A lighthouse!'), EN('Penguins on the ice!')],
        async run(m, y) {
          const P = C.player, X0 = C.in.x, Z0 = C.in.z, b = bean(), next = (S.scene + 1) % 3, w0 = S.wheel, from = S.amt.slice(), dir = Math.random() < .5 ? 1 : -1; S.scene = next;
          m.clean(() => { S.tilt = 0; S.amt = [0, 1, 2].map(i => (i === next ? 1 : 0)); }); m.freeze(true); C.pal.spot = { x: X0 - 2.3, z: Z0 - 2.4 }; await m.walk(X0 + .02, y.z - .25); P.yaw = PI; m.shot({ x: X0, z: Z0 - 5, y: 2.7, yaw: .3 * dir, dist: 10.5, pitch: .3 });
          const talk = m.say(b ? EN('Turn the wheel!') : 'Con cầm lái nhé, mình ra khơi nào!'); talk.catch(() => {}); let tk = 0;
          const roll = (a, ms, at) => { const s0 = S.wheel; let c = 0; return m.tween(ms, u => { S.wheel = s0 + a * u; S.tilt = Math.sign(-a) * sin(u * PI) * .36 * at; C.hero.a.root.rotation.z = 0; const k = Math.floor(u * 6); if (k > c) { c = k; note(190 + (tk++ % 2) * 40, .06, 'square', .05); } }); };
          await m.tween(500, () => {}); await roll(2.6 * dir, 1700, 1); await talk; note(140, 1.4, 'sine', .12, 260); let sw = null;
          await Promise.all([roll(-4.4 * dir, 2600, 1.2), m.tween(2400, u => { for (let i = 0; i < 3; i++) S.amt[i] = from[i] * (1 - u) + (i === next ? u : 0); sw = u; })]); S.wheel = w0 % (2 * PI); S.tilt = 0; G.sfx('star');
          m.shot({ x: X0, z: Z0 - 6, y: 3.1, yaw: 0, dist: 10.6, pitch: .22 }); const s = b ? ['A coconut island!', 'A lighthouse!', 'Penguins on the ice!'].map(EN) : ['Đảo Dừa kia rồi!', 'Ngọn hải đăng kia rồi!', 'Chim cánh cụt trên băng kìa!']; await m.say(s[next]); await Promise.all([m.play('cheer', 1500), m.tween(1500, u => { S.tilt = sin(u * PI * 2) * .1 * (1 - u); })]);
        } },
      { id: 'coi', at: [5.7, -4.6], icon: '📯', name: 'Còi tàu và cửa tròn', h: 3.6,
        lines: () => ['Con kéo dây nhé, còi kêu tu tu!', 'Con nhìn kìa, ai đang tới thế?', 'Cá voi ngoi lên để thở đấy con!', 'Rùa biển cũng ngoi lên để thở!', 'Cá chuồn bay là là trên mặt nước!', EN('Pull the rope! Toot toot!'), EN('Look! Who is coming?'), EN('A big whale!'), EN('A sea turtle!'), EN('A flying fish!')],
        async run(m, y) {
          const X0 = C.in.x, Z0 = C.in.z, b = bean(), n = 1 + Math.floor(Math.random() * 2), P = C.player; m.clean(() => { S.rope = S.bell = 0; }); m.freeze(true); C.pal.spot = { x: X0 + 3.9, z: Z0 - 3.2 }; await m.walk(y.x - .1, y.z - .3); P.yaw = PI - .1; m.shot({ x: X0 + 4.4, z: Z0 - 5.4, y: 3.2, yaw: -.12, dist: 11.5, pitch: .26 }); await m.say(b ? EN('Pull the rope! Toot toot!') : 'Con kéo dây nhé, còi kêu tu tu!');
          for (let i = 0; i < n; i++) {
            m.jump(); await m.tween(260, u => { S.rope = u; }); note(146, .75, 'sawtooth', .13); note(185, .75, 'sawtooth', .08);
            for (let k = 0; k < 3; k++) { const s = m.prop(p => { p.ball(0, 0, 0, .3, '#ffffff', { seg: 8, flat: 1 }); p.ball(.22, .1, 0, .2, '#f3f9ff', { seg: 7, flat: 1 }); }, X0 + 5.75, 5.7, Z0 - 6.3, { shadow: false, s: .4 }), a = (k - 1) * .5; m.tween(1100 + k * 200, u => { s.g.position.set(X0 + 5.75 + a * u, 5.85 + u * 1.3, Z0 - 6.3 + u * 1.1); s.g.scale.setScalar(.4 + u * 1.2 - Math.max(0, u - .75) * 6); }).then(() => s.remove(), () => {}); }
            await m.tween(650, () => {}); await m.tween(220, u => { S.rope = 1 - u; });
          }
          // chuông vang, hai bé chạy lại cửa tròn: ai nghe tiếng còi mà ngoi lên thế?
          const k = S.guest = ((S.guest == null ? Math.floor(Math.random() * 3) : S.guest) + 1) % 3, gx = X0 + WX, gz = Z0 - 7.14; let d = 0; C.pal.spot = { x: gx - 1.5, z: y.z + .5 }; m.shot({ x: gx, z: Z0 - 6, y: 3.2, yaw: 0, dist: 8.6, pitch: .16 });
          const ring = m.tween(2200, u => { S.bell = sin(u * PI); if (u * 4 > d) { d++; note(1320, .5, 'sine', .14); note(1980, .3, 'sine', .05); } }), ask = m.say(b ? EN('Look! Who is coming?') : 'Con nhìn kìa, ai đang tới thế?'); ring.catch(() => {}); ask.catch(() => {}); await m.walk(gx + .9, y.z + .1); P.yaw = PI + .25; await ring; await ask; S.bell = 0;
          const guest = m.prop(p => {
            if (k === 0) { p.ball(0, 0, 0, .62, '#3f7fd0', { seg: 14, sy: .62, sz: .1 }); p.ball(.08, -.16, .03, .5, '#eaf6ff', { seg: 12, sy: .45, sz: .1 }); p.ball(-.6, .22, 0, .2, '#3f7fd0', { seg: 8, sy: 1.1, sz: .2, rz: .6 }); for (const s of [-1, 1]) p.ball(-.7 + s * .13, .47, 0, .19, '#3f7fd0', { seg: 7, sy: .45, sz: .2, rz: -s * .5 }); eye(p, .3, .05, .07, .06); p.box(.44, -.12, .07, .2, .03, .02, INK, { rz: .3 }); p.ball(.18, -.06, .07, .06, PINK, { seg: 5, sz: .3 }); }
            else if (k === 1) { p.ball(0, .05, 0, .48, '#4a9a55', { seg: 12, sy: .72, sz: .1 }); for (const [a, c] of [[-.2, .16], [.05, .24], [.25, .12], [.02, .02]]) p.ball(a, c, .04, .11, '#8ed468', { seg: 6, sz: .3 }); p.ball(.56, .06, 0, .2, '#9adb7a', { seg: 9, sz: .3 }); eye(p, .61, .11, .06, .045); p.box(.66, -.02, .07, .1, .025, .02, INK, { rz: .3 }); p.ball(.22, -.27, .02, .28, '#9adb7a', { seg: 8, sy: .4, sz: .2, rz: -.7 }); p.ball(-.36, -.22, 0, .18, '#9adb7a', { seg: 7, sy: .45, sz: .2, rz: .6 }); }
            else { p.ball(0, 0, 0, .4, '#5b8fe8', { seg: 12, sy: .42, sz: .12 }); p.ball(.02, -.06, .02, .33, '#eaf6ff', { seg: 10, sy: .3, sz: .12 }); for (const s of [-1, 1]) { p.ball(-.45, s * .12, 0, .19, '#3f6fc8', { seg: 6, sy: .4, sz: .2, rz: -s * .7 }); p.ball(-.08 - s * .04, .22, s * .03, .34, s > 0 ? '#bfe6ff' : '#8fc8ff', { seg: 8, sy: .4, sz: .12, rz: 1.9 + s * .25 }); } eye(p, .24, .04, .05, .05); }
          }, gx, WY - .85, gz, { shadow: false });
          note(k === 0 ? 180 : 420, k === 0 ? 1.6 : .4, 'sine', .16, k === 0 ? 420 : 620); const at = (x, h, rz = 0) => { guest.g.position.set(gx + x, WY + h + .14, gz); guest.g.rotation.z = rz; };
          const names = b ? ['A big whale!', 'A sea turtle!', 'A flying fish!'].map(EN) : ['Cá voi ngoi lên để thở đấy con!', 'Rùa biển cũng ngoi lên để thở!', 'Cá chuồn bay là là trên mặt nước!']; let say = null; const tell = () => { say = m.say(names[k]); say.catch(() => {}); };
          if (k < 2) {
            await m.tween(1500, u => at(0, -.85 + u * .85)); tell();
            if (k === 0) { note(900, 1, 'triangle', .05, 1800); const sp = m.prop(p => { p.cyl(0, 0, 0, .05, .5, '#e9fbff', { r2: .09, seg: 6, flat: 1 }); for (let i = 0; i < 5; i++) p.ball((i - 2) * .13, .55 - Math.abs(i - 2) * .1, 0, .09, '#ffffff', { seg: 6, sz: .4, flat: 1 }); }, gx, WY + .33, gz, { shadow: false, s: .01 }); await m.tween(2200, u => { sp.g.scale.set(1, Math.max(.01, Math.min(1, u * 5, (1 - u) * 5)), 1); at(0, sin(u * PI * 4) * .04, sin(u * PI * 3) * .06); }); sp.remove(); } else await m.tween(2400, u => at(sin(u * PI * 2) * .22, .02 + sin(u * PI * 5) * .04, sin(u * PI * 4) * .1));
            m.play('wave', 1200).catch(() => {}); await say; await m.tween(1400, u => at(0, -u * .95, -u * .2));
          } else { for (let i = 0; i < 3; i++) { if (i === 1) tell(); note(700, .3, 'sine', .1, 1300); await m.tween(1250, u => at(-.42 + u * .84, -.82 + sin(u * PI) * 1.35, cos(u * PI) * .7)); note(400, .15, 'sine', .08, 200); } await say; }
          guest.remove(); await m.play('cheer', 1000);
        } },
      { id: 'bando', at: [-5.3, 1.4], icon: '🗺️', name: 'Bản đồ biển', h: 3.2,
        lines: () => ['Trái Đất tròn như quả bóng, con quay thử nhé!', 'Tàu mình tới Đảo Dừa rồi!', 'Tàu mình tới Đảo Dứa rồi!', 'Tàu mình tới Đảo Mèo rồi!', EN('The Earth is round!'), EN('Coconut Island!'), EN('Pineapple Island!'), EN('Cat Island!')],
        async run(m, y) {
          const X0 = C.in.x, Z0 = C.in.z, b = bean(), P = C.player; if (S.flags.every(f => f > .5)) S.flags = [0, 0, 0]; const i = any([0, 1, 2].filter(k => S.flags[k] < .5)), s0 = S.globe;
          m.clean(() => { S.flags = S.flags.map(f => (f > .3 ? 1 : 0)); }); m.freeze(true); C.pal.spot = { x: X0 - 5.2, z: Z0 + 3 }; await m.walk(y.x, y.z); P.yaw = -PI / 2 - .3; m.shot({ x: X0 - 8.8, z: Z0, y: 1.5, yaw: .25, dist: 8.5, pitch: .42 });
          const say = m.say(b ? EN('The Earth is round!') : 'Trái Đất tròn như quả bóng, con quay thử nhé!'); say.catch(() => {}); note(500, 1.6, 'sine', .05, 160); await m.tween(3200, u => { S.globe = s0 + u * (9 + i * 1.4); }); await say;
          P.yaw = -PI / 2; m.shot({ x: X0 + TX + 1.3, z: Z0 + TZ, y: 1.3, yaw: .12, dist: 8, pitch: .72 }); const A = [1.45, .72], E = [ISL[i][0] + .42, ISL[i][1] + .34], ship = m.prop(p => { p.ball(0, .1, 0, .2, RED, { seg: 8, sy: .55, sz: .55 }); p.box(0, .16, 0, .32, .05, .16, CREAM); p.cyl(0, .15, 0, .02, .48, DARK, { seg: 5 }); p.box(.1, .28, 0, .2, .26, .03, '#ffffff'); p.box(-.09, .28, 0, .16, .2, .03, GOLD); }, X0 + TX + A[0], TY - .02, Z0 + TZ + A[1], { shadow: false }); let d = 0;
          await m.tween(2900, u => { const x = lerp(A[0], E[0], u), z = lerp(A[1], E[1], u) + sin(u * PI * 2) * .16; ship.g.position.set(X0 + TX + x, TY + .12 + Math.abs(sin(u * 16)) * .03, Z0 + TZ + z); ship.g.rotation.z = sin(u * 20) * .12; ship.g.rotation.y = -cos(u * PI * 2) * .5; if (u * 7 > d) note([392, 440, 523, 587, 659, 784, 880, 988][d++], .16, 'triangle', .1); });
          G.sfx('star'); await m.tween(420, u => { S.flags[i] = u * (1 + sin(u * PI) * .5); }); await m.say((b ? ['Coconut Island!', 'Pineapple Island!', 'Cat Island!'].map(EN) : ['Tàu mình tới Đảo Dừa rồi!', 'Tàu mình tới Đảo Dứa rồi!', 'Tàu mình tới Đảo Mèo rồi!'])[i]); await m.tween(900, () => {}); m.shot({ x: X0 - 6.6, z: Z0 + 1, y: 1.6, yaw: .2, dist: 10, pitch: .42 }); await m.play('cheer', 1000);
        } },
      { id: 'ruong', at: [6.2, 2.3], icon: '💎', name: 'Rương kho báu', h: 3.2,
        lines: () => ['Trong rương có gì nhỉ? Mở ra nào!', 'Chiếc vương miện vàng óng!', 'Một quyển sách truyện thật hay!', 'Chú gấu bông thuỷ thủ!', EN('Open the treasure box!'), EN('A gold crown!'), EN('A story book!'), EN('A teddy bear!')],
        async run(m, y) {
          const X0 = C.in.x, Z0 = C.in.z, b = bean(), P = C.player, k = S.prize < 0 ? Math.floor(Math.random() * 3) : (S.prize + 1 + Math.floor(Math.random() * 2)) % 3; m.clean(() => { const o = S.lid > .5; S.lid = S.prizeS = o ? 1 : 0; });
          m.freeze(true); C.pal.spot = { x: X0 + 6, z: Z0 + .2 }; await m.walk(y.x, y.z); P.yaw = 2.15; m.shot({ x: X0 + 8, z: Z0 + 1.2, y: 1.6, yaw: -.1, dist: 9, pitch: .38 });
          if (S.lid > .5) { await m.tween(500, u => { S.prizeS = 1 - u; }); await m.tween(600, u => { S.lid = 1 - u * u; }); note(120, .15, 'square', .1); } S.prize = k; S.prizeS = 0;
          await m.say(b ? EN('Open the treasure box!') : 'Trong rương có gì nhỉ? Mở ra nào!'); m.jump(); for (let i = 0; i < 2; i++) { await m.tween(260, u => { S.lid = sin(u * PI) * .1; }); note(160, .08, 'square', .08); }
          note(180, .9, 'sawtooth', .05, 320); await m.tween(1100, u => { S.lid = u; }); G.sfx('win');
          for (let i = 0; i < 9; i++) { const a = i * .7, s = m.prop(p => { p.raw(new p.T.OctahedronGeometry(1, 0), 0, 0, 0, .13, .2, .13, [GOLD, '#fff3b0', PINK, '#8fd9ff'][i % 4], { flat: 1 }); }, X0 + CX, 1.3, Z0 + CZ, { shadow: false }); m.tween(1500 + i * 60, u => { s.g.position.set(X0 + CX + cos(a) * u * 1.9, 1.4 + sin(u * PI * .8) * 2.6, Z0 + CZ + sin(a) * u); s.g.rotation.y = u * 9; s.g.scale.setScalar(Math.max(.01, 1 - u * u)); }).then(() => s.remove(), () => {}); }
          await m.tween(900, u => { S.prizeS = Math.max(0, u * (1 + sin(u * PI) * .35)); }); S.prizeS = 1; await m.say((b ? ['A gold crown!', 'A story book!', 'A teddy bear!'].map(EN) : ['Chiếc vương miện vàng óng!', 'Một quyển sách truyện thật hay!', 'Chú gấu bông thuỷ thủ!'])[k]); await Promise.all([m.play('cheer', 1300), m.tween(1300, () => {})]);
        } },
      { id: 'vong', at: [-8.8, -3.5], icon: '😴', name: 'Đu đưa võng', h: 3.4,
        lines: () => ['Võng đu đưa như sóng biển êm.', 'Ngáp một cái, con tỉnh rồi!', EN('Rock, rock, on the sea.'), EN('Good morning, sailor!')],
        async run(m, y) {
          const X0 = C.in.x, Z0 = C.in.z, b = bean(), P = C.player, big = .75 + Math.random() * .4; let u0 = 0, zs = []; m.freeze(true); await m.walk(y.x, y.z); P.yaw = 0; m.shot({ x: X0 + HX, z: Z0 - 5, y: 2.2, yaw: .1, dist: 9.5, pitch: .24 });
          const sit = () => { const a = sin(C.now * 1.9) * (.05 + S.swing * .3), h = C.hero.a.root, q = C.pal.a.root, lift = u0, hy = HY + .14 - cos(a) * 2.32, hz = Z0 + HW - sin(a) * 2 + .12; [[h, .62, 0], [q, -.68, 1]].forEach(([r, dx]) => { r.position.set(lerp(X0 + HX + dx, X0 + HX + dx, 1), lerp(.14, hy, lift) + sin(lift * PI) * .7, lerp(y.z, hz, lift)); r.rotation.y = 0; r.rotation.x = a * lift; }); C.pal.x = X0 + HX - .68; C.pal.z = y.z + .1; C.pal.yaw = 0; };
          C.W.ticks.add(sit); m.clean(() => { C.W.ticks.delete(sit); S.swing = 0; P.anim = 'idle'; C.pal.anim = null; C.hero.a.root.rotation.x = 0; if (C.pal.a) C.pal.a.root.rotation.x = 0; });
          G.sfx('pop'); await m.tween(600, u => { u0 = u; if (u > .5) P.anim = C.pal.anim = 'sit'; }); const say = m.say(b ? EN('Rock, rock, on the sea.') : 'Võng đu đưa như sóng biển êm.'); say.catch(() => {});
          const tune = any([[392, 330, 392, 330, 440, 392, 330, 294, 330, 262], [330, 392, 523, 440, 392, 330, 294, 330, 294, 262], [523, 440, 392, 440, 330, 392, 294, 330, 294, 262]]); let d = 0;
          await m.tween(7600, u => { S.swing = Math.min(1, u * 5) * Math.min(1, (1 - u) * 5) * big; if (d < 10 && u * 10.5 > d) { note(tune[d++], .7, 'sine', .13); const s = m.prop(p => { p.box(0, .3, 0, .34, .08, .06, '#5b7fe0', { flat: 1 }); p.box(0, 0, 0, .34, .08, .06, '#5b7fe0', { flat: 1 }); p.box(.14, .03, 0, .08, .4, .06, '#5b7fe0', { rz: .75, flat: 1 }); }, X0 + HX + (d % 2 ? .7 : -.6), 3.6, Z0 - 4.7, { shadow: false }); m.tween(1700, v => { s.g.position.y = 3.6 + v * 1.5; s.g.position.x = X0 + HX + (d % 2 ? .7 : -.6) + v * .7; s.g.scale.setScalar(Math.max(.01, .5 + v - Math.max(0, v - .8) * 7)); }).then(() => s.remove(), () => {}); } });
          await say; S.swing = 0; await m.tween(600, u => { u0 = 1 - u; if (u > .5) P.anim = C.pal.anim = 'idle'; }); G.sfx('star'); await m.say(b ? EN('Good morning, sailor!') : 'Ngáp một cái, con tỉnh rồi!'); await m.play('cheer', 900);
        } },
      { id: 'vet', at: [-4.7, -3.5], icon: '🦜', name: 'Vẹt nhại lời', h: 4.6,
        lines: () => ['Xin chào vẹt!', 'Mình là bạn tốt!', 'Ra khơi thôi!', 'Vẹt nhại y như con nói, vui ghê!', EN('Hello, parrot!'), EN('I love you!'), EN('Let us sail!'), EN('The parrot can talk!')],
        async run(m, y) {
          const X0 = C.in.x, Z0 = C.in.z, b = bean(), P = C.player, s = any(b ? ['Hello, parrot!', 'I love you!', 'Let us sail!'].map(EN) : ['Xin chào vẹt!', 'Mình là bạn tốt!', 'Ra khơi thôi!']); m.clean(() => { S.fly = S.flap = S.nod = 0; P.anim = 'idle'; });
          m.freeze(true); C.pal.spot = { x: X0 - 3.1, z: Z0 - 3 }; await m.walk(y.x + .4, y.z); P.yaw = PI + .3; m.shot({ x: X0 - 4.7, z: Z0 - 4.6, y: 2.5, yaw: -.35, dist: 8, pitch: .2 }); P.anim = 'wave'; await m.say(s); await m.tween(600, () => {}); P.anim = 'idle';
          S.nod = 1; S.flap = .5; [880, 1175, 988].forEach((f, i) => { const k = m.tween(1 + i * 170, () => {}); k.then(() => note(f, .14, 'square', .07, f * 1.3), () => {}); }); await m.say(s); await m.tween(900, u => { S.flap = .5 + u * .5; }); m.shot({ x: X0 - 3, z: Z0 - 3, y: 3, yaw: -.1, dist: 11.5, pitch: .3 }); m.jump();
          for (let i = 0; i < 5; i++) { const a = Math.random() * 2 - 1, f = m.prop(p => p.ball(0, 0, 0, .1, [RED, GRN, GOLD, '#3fa9f5', RED][i], { seg: 6, sy: 2.4, sz: .4 }), X0 + PX + a, 4.4, Z0 - 3.8, { shadow: false }); m.tween(2600 + i * 200, u => { f.g.position.y = 4.4 - u * 4.2; f.g.position.x = X0 + PX + a * 1.6 + i * .5 + sin(u * 9) * .4; f.g.rotation.z = sin(u * 9) * .9; }).catch(() => {}); }
          S.nod = 0; await m.tween(3000, u => { S.fly = u >= 1 ? 0 : u; }); S.flap = 0; G.sfx('pop'); await m.say(b ? EN('The parrot can talk!') : 'Vẹt nhại y như con nói, vui ghê!'); await m.play('cheer', 900);
        } },
    ],
  });
})();

