// Nhiệm vụ Bean: Trưởng tàu nhí và cái giường biết lăn. Tàu số thiếu một toa: toa ấy là cái giường của Teddy lái tàu, đêm qua lăn tuột ra phố mà Teddy vẫn ngáy.
// Bean tìm số bị thiếu (be_train), gọi đúng xe kéo giường về (be_go), chạy quanh đồng hồ cho trời sáng (be_clock), xem ai chạy thi về thứ mấy (be_line), trả xu mua vé (be_shop),
// rồi tàu chạy hết một ngày, Teddy đi ngủ… và cái giường lại lăn đi mất!
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', CREAM = '#fff6e2', NAVY = '#34406b', GOLD = '#ffcf33', FUR = '#c98a52', QUILT = '#ff9f2e', BLUE = '#4f8df5', pick = a => a[Math.floor(Math.random() * a.length)];
  const COL = ['#ff6b6b', '#ffb52e', '#57c063', '#4fb3e8', '#b48cff'], W1 = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm'], cap = s => s[0].toUpperCase() + s.slice(1);
  const num = n => EN(n < 9 ? cap(W1[n]) + '!' : W1[n] + '!'), coins = n => W1[n] + (n === 1 ? ' coin' : ' coins'), row = (s, n) => EN(cap(Array.from({ length: n }, (_, i) => W1[s + i]).join(', ')) + '!');

  // ---------- Teddy: gốc ở giữa đầu, mặt quay về +z
  const ted = (p, o = {}) => {
    p.ball(0, 0, 0, .66, FUR, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .5, .47, -.02, .23, FUR, { seg: 8 }); p.ball(s * .5, .47, .12, .14, '#f0c48c', { seg: 7 }); p.ball(s * .43, -.16, .5, .12, '#ff9fb2', { seg: 6, sz: .5 }); if (o.zz) p.box(s * .25, .07, .6, .24, .06, .06, INK); else { p.ball(s * .24, .1, .58, .1, INK, { seg: 8 }); p.ball(s * .24 + .03, .15, .66, .035, '#ffffff', { seg: 5 }); } }
    p.ball(0, -.17, .5, .29, '#fff3df', { seg: 9, sy: .75, sz: .7 }); p.ball(0, -.07, .72, .09, INK, { seg: 7 }); if (o.zz || o.wow) p.ball(0, -.3, .64, .1, '#a8434f', { seg: 7, sz: .5 }); else p.box(0, -.31, .66, .22, .05, .05, '#a8434f');
    if (o.cap) { p.cyl(0, .3, 0, .6, .2, '#ffffff', { seg: 14, r2: .56 }); p.cone(-.1, .45, 0, .54, .95, BLUE, { seg: 12, rz: .5 }); p.ball(-.6, 1.22, 0, .2, '#ffffff', { seg: 8 }); }
  };
  const body = (p, up, c = BLUE) => { p.cyl(0, 0, 0, .55, .95, c, { r2: .4, seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .42, .75, .05, .15, .7, c, { seg: 7, rz: up ? -s * .55 : -s * 2.3 }); p.ball(up ? s * .85 : s * .95, up ? 1.45 : .25, .1, .19, FUR, { seg: 7 }); } };
  // giường: dài theo z, đầu giường ở -z; người nằm quay mặt về +x
  const bed = (p, c, who) => {
    p.soft(0, 0, 0, 2.1, .95, 2.8, c, { b: .14 }); p.soft(0, 0, -1.4, 2.2, 2.3, .28, c, { b: .12, top: '#ffffff' }); p.soft(0, 0, 1.4, 2.2, 1.35, .24, c, { b: .1, top: '#ffffff' });
    p.soft(0, .8, 0, 1.95, .35, 2.6, '#ffffff', { b: .12 }); p.soft(0, 1.05, -.85, 1.75, .35, .85, '#fff3df', { b: .15 }); if (who) who(p);
  };
  const quilt = p => { p.soft(0, 1, .42, 2.14, .3, 1.75, QUILT, { b: .12 }); p.ball(0, 1.2, .3, .8, QUILT, { seg: 12, sy: .75, sz: 1.2 }); for (const z of [-.15, .35, .85]) p.ball(0, 1.21, z, .1, '#ffffff', { seg: 6, sx: 1 }); for (const z of [-.2, .5, 1.1]) p.box(0, 1.02, z, 2.17, .3, .16, '#ffffff'); };

  // ---------- toa số: dài 2.9 theo z (đầu toa +z), số ghi hai bên
  const plate = (p, n, y, z = 0) => { for (const s of [-1, 1]) { p.cyl(s * 1.1, y, z, .62, .1, '#ffffff', { rz: -s * PI / 2, seg: 18 }); p.sign(s * 1.22, y - .5, z, String(n), { w: 1, h: 1, bg: 'none', board: false, ry: s * PI / 2 }); } };
  const base = p => { p.box(0, .42, 0, 1.6, .24, 2.8, NAVY); p.box(0, .48, 1.55, .22, .14, .5, NAVY); for (const s of [-1, 1]) for (const z of [-.85, .85]) { p.cyl(s * .84 - (s < 0 ? .22 : 0), .42, z, .42, .22, NAVY, { rz: -PI / 2, seg: 12 }); p.cyl(s * .98 - (s < 0 ? .1 : 0), .42, z, .22, .12, GOLD, { rz: -PI / 2, seg: 8 }); } };
  const wagon = (p, n, c) => { base(p); p.box(0, .65, 0, 2, .12, 2.8, CREAM); for (const s of [-1, 1]) { p.soft(s * .98, .66, 0, .18, 1.15, 2.9, c, { b: .06 }); p.soft(0, .66, s * 1.36, 2.1, 1.15, .18, c, { b: .06 }); p.box(s * .98, 1.78, 0, .26, .1, 2.96, '#ffffff'); p.box(0, 1.78, s * 1.36, 2.2, .1, .26, '#ffffff'); } plate(p, n, 1.22); };
  const bedWagon = (p, n, c, st) => { base(p); p.at(0, .62, 0, 0, q => bed(q, c, quilt)); plate(p, n, 1.12); p.part(0, 2.3, -.82, q => q.at(0, 0, 0, PI / 2, z => ted(z, { zz: 1, cap: 1 })), (g, t) => { g.visible = st.zz; g.rotation.z = sin(t * 1.7) * .1; g.position.y = 2.3 + sin(t * 1.7) * .07; }); };
  const loco = (p, st) => {
    const V = '#7a5cf0'; p.box(0, .45, 0, 1.7, .3, 3.9, NAVY); p.cyl(0, 1.5, -.2, .88, 2.1, V, { rx: PI / 2, seg: 16 }); for (const z of [.2, 1.2]) p.cyl(0, 1.5, z, .92, .13, GOLD, { rx: PI / 2, seg: 16 }); p.cyl(0, 1.5, 1.88, .94, .2, '#ff8fb8', { rx: PI / 2, seg: 16 });
    for (const s of [-1, 1]) { p.ball(s * .32, 1.72, 2.1, .16, INK, { seg: 8 }); p.ball(s * .55, 1.36, 2.05, .13, '#ff5d8f', { seg: 7, sz: .4 }); } p.ball(0, 1.42, 2.12, .13, '#ff5d5d', { seg: 8 });
    p.cyl(0, 2.2, 1.15, .26, .6, NAVY, { seg: 10 }); p.cyl(0, 2.75, 1.15, .3, .45, '#ff8fb8', { r2: .6, seg: 12 }); p.ball(0, 2.35, .3, .3, GOLD, { seg: 9 });
    p.box(0, .75, -1.15, 1.95, .2, 1.7, '#ff8fb8'); for (const s of [-1, 1]) { p.box(s * .92, .8, -1.15, .13, .95, 1.7, '#ff8fb8'); for (const z of [-1.9, -.4]) p.cyl(s * .9, 1.7, z, .07, 1.75, GOLD, { seg: 6 }); } p.soft(0, 3.4, -1.15, 2.3, .3, 2.1, V, { b: .12 });
    p.box(0, .25, 2.1, 1.8, .35, .3, GOLD); for (const s of [-1, 1]) for (const z of [1.2, .05, -1.25]) { p.cyl(s * .9 - (s < 0 ? .24 : 0), .5, z, .5, .24, NAVY, { rz: -PI / 2, seg: 12 }); p.cyl(s * 1.05 - (s < 0 ? .1 : 0), .5, z, .28, .12, GOLD, { rz: -PI / 2, seg: 8 }); }
    for (let i = 0; i < 3; i++) p.part(0, 3.4, 1.15, q => q.ball(0, 0, 0, .55, '#ffffff', { seg: 7, flat: 1 }), (g, t) => { const u = (t * .9 + i / 3) % 1; g.visible = st.run; g.position.set(0, 3.3 + u * 2, 1.15 - u * 2.4); g.scale.setScalar(.3 + u * 1.2 * (1.25 - u)); });
  };
  const signNo = (p, n, c) => p.at(0, 0, -1.3, 0, q => { q.cyl(0, 0, 0, .6, .2, NAVY, { seg: 14 }); q.cyl(0, .1, 0, .12, 1.2, '#ffffff', { seg: 8 }); q.cyl(0, 2, -.1, 1.15, .2, c, { rx: PI / 2, seg: 22 }); q.cyl(0, 2, .08, .95, .06, '#ffffff', { rx: PI / 2, seg: 22 }); q.sign(0, 1.22, .18, String(n), { w: 1.55, h: 1.55, bg: 'none', board: false }); });
  const gap = p => { base(p); p.box(0, .6, 0, .9, .9, .3, NAVY); p.cyl(.5, 1.4, 0, .95, .12, '#ff4d6d', { rz: -PI / 2, seg: 20 }); p.cyl(.56, 1.4, 0, .8, .12, '#ffffff', { rz: -PI / 2, seg: 20 }); p.sign(.72, .72, 0, '?', { w: 1.4, h: 1.4, bg: 'none', fg: '#ff4d6d', board: false, ry: PI / 2 }); };

  // ---------- xe: nằm ngang, đầu quay sang phải
  const real = (id, ry = PI / 2) => p => p.at(0, 0, 0, ry, q => C.cars[id].build(q, (x, z, r = .5, c) => { q.cyl(x - .18, r, z, r, .36, '#39324f', { rz: -PI / 2, seg: 14 }); q.cyl(x + (x > 0 ? .1 : -.2), r, z, r * .5, .12, c || '#e8edf5', { rz: -PI / 2, seg: 8 }); }));
  const CAR = {
    car: { en: 'car', id: 'buggy', b: real('buggy') }, train: { en: 'train', b: p => p.at(0, 0, 0, PI / 2, q => loco(q, { run: false })) },
    rocket: { en: 'rocket', b: p => { p.cyl(0, .9, 0, .75, 2.1, '#ffffff', { seg: 16 }); p.cone(0, 3, 0, .75, 1.3, '#ff4d4d', { seg: 16 }); p.cyl(0, .75, 0, .78, .3, '#ff4d4d', { seg: 16 }); p.cyl(0, 2.1, .68, .36, .14, NAVY, { rx: PI / 2, seg: 14 }); p.cyl(0, 2.1, .74, .27, .12, '#8fd9ff', { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) p.box(s * .95, .35, 0, .5, 1.3, .16, BLUE, { rz: s * .35 }); p.cone(0, .8, 0, .5, .75, '#ff9f2e', { seg: 10, rx: PI }); } },
    bike: { en: 'bike', b: p => { const F = '#ff5f9e', bar = (x1, y1, x2, y2) => { const l = hyp(x2 - x1, y2 - y1); p.cyl(x1, y1, 0, .09, l, F, { seg: 7, rz: -Math.atan2(x2 - x1, y2 - y1) }); }; for (const x of [-1.25, 1.25]) { p.ring(x, .85, 0, .75, .1, INK, { seg: 22 }); p.ball(x, .85, 0, .16, GOLD, { seg: 7 }); } bar(-1.25, .85, -.5, 1.8); bar(-.5, 1.8, .75, 1.8); bar(.75, 1.8, 0, .85); bar(0, .85, -1.25, .85); bar(0, .85, -.6, 2.15); bar(1.25, .85, .7, 2.4); p.soft(-.6, 2.12, 0, .85, .2, .4, INK, { b: .08 }); p.box(.72, 2.4, 0, .14, .12, 1.2, INK); p.box(1.05, 2, 0, .6, .5, .7, '#e0a868'); } },
    bus: { en: 'bus', id: 'bus', b: real('bus') }, truck: { en: 'truck', id: 'truck', b: real('truck') }, fire: { en: 'fire engine', id: 'cuuhoa', b: real('cuuhoa') },
    plane: { en: 'plane', b: p => { p.ball(0, 1.5, 0, 1, '#ffffff', { seg: 14, sy: .8 }); p.cyl(-2.3, 1.5, 0, .3, 2.6, '#ffffff', { rz: -PI / 2, r2: .8, seg: 14 }); p.ball(.55, 1.5, 0, .95, '#ff5d5d', { seg: 12, sy: .72 }); p.ball(.35, 1.95, 0, .5, '#8fd9ff', { seg: 10 }); p.box(-.1, 1.35, 0, 1.1, .16, 4.4, BLUE); p.box(-2.1, 1.6, 0, .6, 1.2, .16, BLUE, { rz: .25 }); p.box(-2.1, 1.7, 0, .6, .12, 1.7, BLUE); for (const x of [-1.5, -.9]) p.ball(x, 1.75, .5, .16, '#8fd9ff', { seg: 7 }); p.box(1.52, .85, 0, .1, 1.35, .2, NAVY); p.ball(1.55, 1.52, 0, .18, GOLD, { seg: 7 }); for (const z of [-.6, .6]) p.cyl(.2, .3, z, .3, .2, NAVY, { rx: PI / 2, seg: 10 }); } },
    boat: { en: 'boat', b: p => { p.slab(0, 0, 4.6, 2.4, '#58bdf2', .16); p.box(0, .15, 0, 2.6, .85, 1.5, '#ff5d5d'); p.cone(1.3, .15, 0, .75, 1.1, '#ff5d5d', { seg: 4, rz: -PI / 2 + .35 }); p.box(0, .95, 0, 2.9, .16, 1.65, '#ffffff'); p.cyl(-.1, 1, 0, .09, 2.8, '#8a5a34', { seg: 7 }); p.roof(.65, 1.35, 0, 1.3, 2.1, .1, '#ffffff'); p.roof(-.7, 1.35, 0, 1, 1.7, .1, GOLD); p.box(.15, 3.6, 0, .55, .3, .06, '#ff5d5d'); } },
    heli: { en: 'helicopter', b: p => { p.ball(.3, 1.4, 0, 1.05, '#ff9428', { seg: 14, sy: .85, sz: .8 }); p.ball(.75, 1.5, 0, .75, '#8fd9ff', { seg: 12, sy: .85 }); p.cyl(-2.5, 1.6, 0, .16, 2.2, '#ff9428', { rz: -PI / 2, r2: .4, seg: 9 }); p.box(-2.4, 1.6, 0, .4, .9, .12, '#ff5d5d'); p.cyl(.2, 2.2, 0, .09, .5, NAVY, { seg: 6 }); p.part(.2, 2.72, 0, q => { q.box(0, 0, 0, 4.4, .08, .3, NAVY); q.box(0, 0, 0, .3, .08, 4.4, NAVY); q.ball(0, .05, 0, .2, GOLD, { seg: 7 }); }, (g, t) => { g.rotation.y = t * 9; }); for (const z of [-.6, .6]) { p.box(.2, .1, z, 2.2, .12, .14, NAVY); for (const x of [-.3, .7]) p.box(x, .15, z * .9, .1, .6, .1, NAVY); } } },
  };
  const honk = k => { if (G.BK && G.BK.note) (k === 'bus' ? [[0, 233], [0, 294]] : k === 'truck' ? [[0, 156], [330, 156]] : k === 'fire' ? [[0, 880], [300, 660], [600, 880], [900, 660]] : [[0, 392], [0, 494], [230, 392], [230, 494]]).forEach(([ms, f]) => setTimeout(() => { if (C.on && !G.MUTE) G.BK.note(f, .32, 'square', .08); }, ms)); };

  // ---------- một ngày của Teddy: bốn sân khấu nhỏ, trời vẽ trên phông
  const FEEL = { morning: ['#ffb7a0', '#ffe9b0', '#9bdc78'], afternoon: ['#9fe0ff', '#4db8f7', '#8fd46c'], evening: ['#ff9a4a', '#8a5cb8', '#6f9a5c'], night: ['#2c3b8c', '#141d55', '#2f6b63'] };
  const SCENE = {
    morning(p) { p.at(.1, .22, .1, -PI / 2, q => bed(q, '#4fb3e8', quilt), .72); p.at(-.55, 1, .15, 0, q => { body(q, true); q.at(0, 1.45, 0, 0, z => ted(z, { wow: 1 })); }, .85); },
    afternoon(p) { p.at(0, .3, -.3, 0, q => { body(q, false, '#57c063'); q.at(0, 1.55, 0, 0, z => ted(z)); q.cone(0, .75, .5, .4, .55, '#ffffff', { seg: 4 }); }, .95); p.box(0, 1, .6, 3, .16, 1.1, '#c98a4b'); for (const s of [-1, 1]) p.box(s * 1.3, .2, .6, .18, .85, .8, '#a56a3a'); p.cyl(0, 1.16, .65, .35, .4, '#ff5d5d', { r2: .6, seg: 14 }); p.ball(0, 1.55, .65, .55, '#fff3df', { seg: 9, sy: .4 }); p.ball(1, 1.42, .65, .28, '#f0382e', { seg: 9 }); p.ball(-1, 1.42, .65, .28, '#ff9428', { seg: 9 }); },
    evening(p) { p.at(0, .9, -.05, 0, q => { q.at(0, .85, 0, 0, z => ted(z, { wow: 1 })); for (const s of [-1, 1]) { q.cyl(s * .55, .1, .1, .15, .75, FUR, { seg: 7, rz: -s * .6 }); q.ball(s * .98, .75, .1, .2, FUR, { seg: 7 }); } }); p.soft(0, .3, 0, 3.1, 1.05, 1.6, '#ffffff', { b: .35 }); p.soft(0, 1.22, 0, 3.3, .2, 1.8, '#ff8fb8', { b: .08 }); for (let i = 0; i < 11; i++) p.ball(-1.3 + (i % 6) * .52, 1.45 + (i % 3) * .1, i > 5 ? .5 : -.45, .26 + (i % 3) * .06, i % 3 ? '#ffffff' : '#d4f1ff', { seg: 7, flat: 1 }); for (const [x, y, r] of [[-1.35, 2.3, .17], [1.3, 2.5, .22], [1.6, 2, .13]]) p.ball(x, y, .3, r, '#e8f8ff', { seg: 7, flat: 1 }); p.ball(1.05, 1.62, .55, .22, GOLD, { seg: 8 }); p.ball(1.05, 1.9, .58, .16, GOLD, { seg: 8 }); p.ball(1.05, 1.87, .74, .08, '#ff8a1f', { seg: 6 }); },
    night(p) { p.at(.1, .22, .1, -PI / 2, q => { bed(q, '#b48cff', quilt); q.at(0, 1.68, -.8, PI / 2, z => ted(z, { zz: 1, cap: 1 }), .95); }, .85); },
  };
  const day = (p, k) => p.at(0, 0, -1.9, 0, q => {
    const [a, b, g] = FEEL[k]; q.box(0, 0, -1.25, 4.7, 4.2, .2, '#8a5a34'); q.box(0, .2, -1.18, 4.4, 3.85, .18, a, { top: b, flat: 1 }); q.box(0, 0, 0, 4.7, .24, 2.5, k === 'night' ? '#6d73b8' : '#e9b981'); for (const s of [-1, 1]) q.ball(s * 1.2, .15, -1.08, 1.15, g, { seg: 12, sz: .1, sy: .75 });
    const sun = (x, y, r) => { q.cyl(x, y, -1.08, r, .1, '#ffd92e', { rx: PI / 2, seg: 20, flat: 1 }); for (let i = 0; i < 10; i++) q.cone(x + sin(i * PI / 5) * r * 1.12, y + cos(i * PI / 5) * r * 1.12, -1.03, r * .24, r * .42, '#ff9f2f', { seg: 4, rz: -i * PI / 5, flat: 1 }); };
    if (k === 'morning') sun(1.35, 1.55, .5); if (k === 'afternoon') sun(1.35, 3.2, .45); if (k === 'evening') sun(-1.45, 1.75, .62);
    if (k === 'night') { q.ball(1.3, 3.1, -1.05, .58, '#ffe98a', { seg: 14, sz: .12, flat: 1 }); q.ball(1.55, 3.27, -1, .5, '#1b2562', { seg: 14, sz: .12, flat: 1 }); for (const [x, y, r] of [[-1.8, 3.5, .13], [-1, 2.9, .1], [-.3, 3.6, .14], [.4, 2.9, .09], [-1.75, 2.4, .1], [1.8, 2.1, .1]]) q.ball(x, y, -1.05, r, '#fff6b8', { seg: 5, sz: .3, flat: 1 }); }
    SCENE[k](q);
  });

  // ---------- đồng hồ nằm dưới sân, vé, xu, huy chương, mũ
  const CX = 0, CZ = 7.6, CR = 4.1;
  const clock = (p, st) => {
    for (const s of [-1, 1]) { p.ball(s * 2.9, .1, -3.9, 1.25, GOLD, { seg: 14, sy: .4 }); p.ball(s * 2.9, .55, -3.9, .25, '#ff5d8f', { seg: 8 }); } p.disc(0, 0, CR + .75, '#ff6f8f', .1, { seg: 36 }); p.disc(0, 0, CR, '#fffdf5', .14, { seg: 36 });
    for (let i = 1; i <= 12; i++) { const a = i * PI / 6, x = sin(a) * 3.3, z = -cos(a) * 3.3; if (i % 3) p.disc(x, z, .16, '#b8ab93', .18, { seg: 8 }); else p.sign(x, .2, z + .65, String(i), { w: 1.3, h: 1.3, bg: 'none', board: false, rx: -PI / 2 }); }
    p.part(0, .2, 0, q => { q.box(0, 0, -.95, .42, .16, 2.3, '#ff4d4d'); q.cone(0, .08, -2, .75, 1.1, '#ff4d4d', { seg: 3, rx: -PI / 2 }); q.cyl(0, 0, 0, .45, .3, GOLD, { seg: 14 }); }, g => { g.rotation.y = st.a; });
  };
  const coin = p => { p.cyl(0, .85, -.09, .72, .18, '#ffb02e', { rx: PI / 2, seg: 18 }); p.cyl(0, .85, .07, .56, .06, '#ffd978', { rx: PI / 2, seg: 18 }); p.ball(0, .74, .15, .2, '#a85a22', { seg: 7, sy: .8, sz: .3 }); for (const [x, y] of [[-.26, .95], [-.1, 1.1], [.1, 1.1], [.26, .95]]) p.ball(x, y, .15, .085, '#a85a22', { seg: 6, sz: .4 }); };
  const COIN = '<svg viewBox="0 0 100 100" style="width:36px;height:36px"><circle cx="50" cy="50" r="46" fill="#ffb02e" stroke="#c2571f" stroke-width="6"/><ellipse cx="50" cy="62" rx="16" ry="13" fill="#a85a22"/><g fill="#a85a22"><circle cx="27" cy="46" r="7"/><circle cx="41" cy="32" r="7"/><circle cx="59" cy="32" r="7"/><circle cx="73" cy="46" r="7"/></g></svg>';
  const ticket = p => { p.box(0, .2, 0, 2.5, 1.35, .14, '#ffd23f'); p.box(0, .32, .05, 2.2, 1.1, .1, '#fff3c4'); p.sign(-.35, .38, .13, '🚂', { w: 1, h: 1, bg: 'none', board: false }); p.box(.55, .32, .1, .06, 1.1, .06, '#ff9f2e'); p.ball(.85, .87, .1, .18, '#ff5d5d', { seg: 7, sz: .4 }); };
  const medal = (p, n) => { for (const s of [-1, 1]) p.box(s * .2, .35, 0, .16, .7, .06, '#ff4d5e', { rz: s * .4 }); p.cyl(0, 0, 0, .46, .12, ['', '#ffd23f', '#d5dbe6', '#e8a868'][n], { rx: PI / 2, seg: 16 }); p.sign(0, -.36, .14, String(n), { w: .72, h: .72, bg: 'none', board: false }); };
  const hat = p => { p.cyl(0, 0, 0, .66, .3, NAVY, { seg: 18 }); p.cyl(0, .06, 0, .68, .12, GOLD, { seg: 18 }); p.cyl(0, .3, 0, .66, .32, '#ee4b40', { seg: 18, r2: .85 }); p.cyl(0, .62, 0, .85, .08, '#ee4b40', { seg: 18, r2: .75 }); p.cyl(0, 0, .3, .58, .07, INK, { seg: 14 }); p.ball(0, .3, .72, .16, GOLD, { seg: 8 }); };
  const GUEST = [{ kind: 'dog', top: '#4fb3e8', s: 1.1 }, { kind: 'cat', top: '#ff8fb8', s: 1.1 }, { kind: 'rabbit', top: '#57c063', s: 1.1 }, { kind: 'duck', top: '#ff6b6b', s: 1.1 }, { kind: 'pig', top: '#7a5cf0', s: 1.1 }];

  // ---------- lời: phần lớn lấy nguyên văn của trò cũ
  const T = {
    find: 'Toa ấy lăn mất rồi! Con đi tìm nhé.', here: 'A, toa đây rồi! Teddy ngủ say quá!', tow: 'Con lên xe kéo Teddy về ga nhé.', off: 'Ơ kìa! Toa của Teddy lại lăn đi rồi!',
    miss: EN('Which number is missing?'), turn: EN('Turn the clock!'), go: EN('Ready, steady, go!'), all: EN('All aboard! Choo choo!'), give: EN('Here you are!'), next: EN('What comes next?'), gn: EN('Good night, Teddy!'),
  };
  const DAY = { morning: 'Teddy wakes up.', afternoon: 'Teddy eats lunch.', evening: 'Teddy takes a bath.', night: 'Teddy goes to sleep.' }, see = k => EN(`It's ${k}! ${DAY[k]}`), which = k => EN(`Which one is ${k}?`), thats = k => EN(`That's ${k}.`);
  const PL = ['first', 'second', 'third'], pay = n => EN(`Pay ${coins(n)}!`), paid = n => EN(`That's ${coins(n)}.`);
  // mức: toa đầu, số toa, chỗ thiếu; xe kéo; hỏi hạng mấy; mấy xu; buổi nào
  const LV = {
    1: { s: [1], n: 4, at: [1, 2], opt: 2, car: ['bus', 'car'], far: ['plane', 'boat', 'heli'], cars: 1, place: [0], day: { night: ['afternoon'], afternoon: ['night'] } },
    2: { s: [1], n: 5, at: [1, 2, 3], opt: 3, car: ['truck', 'fire'], far: ['heli', 'plane', 'boat', 'train', 'bike'], cars: 2, pay: [2, 3], day: { evening: ['afternoon', 'morning'], afternoon: ['morning', 'night'] } },
    3: { s: [4, 5], n: 5, at: [1, 2, 3], opt: 3, car: ['fire', 'bus', 'car'], far: ['heli', 'rocket', 'train', 'bike'], cars: 2, place: [1, 2], pay: [4, 5], day: { night: ['afternoon', 'morning'] }, next: 1 },
  };

  C.mission({ id: 'g_btau', kid: 'bean', area: 'so', skill: 'so.be_day', title: 'Cái giường biết lăn', icon: '🛏️', giver: 'ntrain', levels: 3, total: [4, 4, 5], thay: ['be_train', 'be_line', 'be_go', 'be_clock', 'be_shop'],
    story: h => [`${h} ơi, hôm nay con làm trưởng tàu nhé!`, 'Tàu số sắp chạy rồi! Con tìm toa bị thiếu nhé.'], end: 'Thôi, mai mình tìm tiếp! Cám ơn trưởng tàu nhí nhé!',
    steps: async (m, lv) => {
      const L = LV[lv] || LV[1], P = C.player, S = C.blocks.train, K = C.blocks.build, at = (x, z, b = S) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, (o && o.y) || 0, q.z, o); }, stand = async (x, z, b, yaw = PI) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = yaw; };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, cam = (x, z, dist, pitch = .45, y = 2, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), pal = (x, z, b) => { C.pal.spot = at(x, z, b); };
      const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; }, note = (...a) => { if (G.BK && G.BK.note && !G.MUTE) G.BK.note(...a); }, chuff = () => { if (G.BK && G.BK.noise && !G.MUTE) G.BK.noise(.16, 700, .3); };
      const h0 = C.time ? C.time() : null, hour = h => { if (C.setTime) C.setTime(h); }; let hh = 5.35; const sky = (to, ms) => { const a = hh; return m.tween(ms, u => { hh = a + (to - a) * u; hour(hh); }); }; m.clean(() => { if (h0 != null) hour(h0); });
      const folk = (look, x, z, ry = 0) => { const r = put(() => {}, x, z, { ry }), v = C.villager(look), sd = Math.random() * 3; r.anim = 'idle'; r.g.add(v.g); tick(t => v.pose(r.anim, t + sd)); return r; };

      // ---- đoàn tàu số trước sân ga, đầu tàu bên trái, chừa một chỗ trống
      const s0 = pick(L.s), n = L.n, dd = pick(Object.keys(L.day)), gi = pick(L.at), no = s0 + gi, WW = 3.25, ZT = .7, X0 = -(4 + n * WW) / 2 + .3, wx = i => X0 + 4.1 + WW * (i + .5), st = { run: false }, sb = { zz: true }, ry = -PI / 2;
      const eng = put(p => loco(p, st), X0 + 2, ZT, { ry, sr: 2 }), cars = Array.from({ length: n }, (_, i) => (i === gi ? null : put(p => wagon(p, s0 + i, COL[i]), wx(i), ZT, { ry, sr: 1.6 }))), hole = put(gap, wx(gi), ZT, { ry, shadow: false });
      tick(t => { hole.g.scale.setScalar(1 + Math.max(0, sin(t * 4)) * .08); }); hour(hh);
      const hopAll = async read => { for (const [i, c] of cars.entries()) { if (!c) { await m.nap(700); continue; } note(440 + i * 70, .2, 'sine', .15); m.tween(330, u => { c.g.position.y = .14 + sin(u * PI) * .7; }).catch(() => {}); if (read) await m.say(num(s0 + i)); else await m.nap(cars[gi] ? 230 : 380); } };      // toa thiếu thì im một nhịp

      // người đi dạo tạm tránh khỏi sân suốt màn chơi, khỏi đứng che toa và ô chọn
      const sanS = { x: S.x, z: S.z + 7 }, sanK = { x: K.x, z: K.z + 7 }; tick(() => { if (!C.san || C.san === sanS || C.san === sanK) C.san = hyp(P.x - K.x, P.z - K.z) < 22 ? sanK : sanS; });

      // 1. số nào bị thiếu?
      const near = G.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== no && Math.abs(x - no) < 4 && (x < s0 || x >= s0 + n || lv > 1))).filter(x => lv > 1 || x > n).concat([5, 6]).filter((x, i, a) => x !== no && a.indexOf(x) === i).slice(0, L.opt - 1), pc = G.shuffle(COL.slice());
      await m.choose({ key: `missing-${s0}-${n}-${no}`, label: `Số từ ${s0} đến ${s0 + n - 1}, thiếu số ${no}`, options: [no, ...near].map((x, i) => ({ ok: x === no, x, build: p => signNo(p, x, pc[i]) })), at: at(0, 11), shot: { ...at(0, 6.6), y: 1.6, dist: 22.5, pitch: .62 }, ask: async again => { if (!again) { let k = 0; const off = tick(() => { k++; }); for (let i = 0; i < 30 && k < 24; i++) await m.nap(100); off(); await m.nap(1100); await hopAll(lv === 1); } await m.say(T.miss); }, explain: o => thats(W1[o.x]), after: num(no) });

      // 2. toa giường đang mắc trong đống cát ở công trường: gọi đúng xe tới kéo
      const BX = 0, BZ = .4, bw = put(p => bedWagon(p, no, COL[gi], sb), BX, BZ, { ry: -PI / 2 + .25, sr: 1.7 }, K), sand = put(p => { p.cone(-2.1, 0, .5, 2, 1.5, '#f2c76a', { seg: 12 }); p.cone(-1, 0, 1.6, 1.3, .8, '#e9b957', { seg: 10 }); p.cone(-2.8, 0, -.8, 1.5, 1.1, '#e9b957', { seg: 10 }); }, BX, BZ, { shadow: false }, K);
      const zz = m.label('<div style="font-size:64px;line-height:1">💤</div>', () => ({ x: bw.g.position.x + 1.3, y: 4.1 + sin(C.now * 2) * .25, z: bw.g.position.z }), { far: 60, min: .5, max: 1 }); tick(() => { zz.hide = !sb.zz; });
      m.carry({ build: p => p.at(0, -.1, 1.3, 0, q => signNo(q, no, COL[gi]), .8) }); await m.go(at(0, 6.5, K), { say: T.find, icon: '🛏️' });
      lock(); m.carry(null); pal(4.5, 5.6, K); cam(0, 1.4, 12, .36, 2, K); await stand(3, 5, K, PI + .5); note(110, .7, 'sawtooth', .08, 80); await m.say(T.here);
      const ck = pick(L.car), cx = CAR[ck], others = G.shuffle(L.far).slice(0, L.cars);if (ck === 'truck') put(p => { p.soft(0, .1, 0, 5.3, 2.95, 3, '#b48cff', { b: .3 }); for (const x of [-1.6, 0, 1.6]) p.soft(x, .08, 0, .5, 3.02, 3.08, '#fff6e2', { b: .3 }); }, 12.8, -4.6, {}, K);      // xe đang đậu ở công trường cũng là xe tải: phủ bạt để chỉ còn một xe tải
      honk(ck);
      await m.choose({ key: 'where-' + ck, skill: 'en.be_xeco', label: `Where is the ${cx.en}?`, at: 'build', gap: 7, options: [ck, ...others].map(k => ({ ok: k === ck, k, build: p => p.at(0, 0, -2.2, 0, CAR[k].b, .95) })), shot: { ...at(0, 7.4, K), y: 1.8, dist: 23, pitch: .55 }, ask: EN(`Where is the ${cx.en}?`), explain: o => EN(`That's a ${CAR[o.k].en}.`) });
      // xe chạy vào, móc giường
      lock(); pal(-1, 10.5, K); cam(-1, 5, 17, .42, 2, K); honk(ck); const v = m.prop(real(cx.id, 0), K.x + 15, 0, K.z + 6, { ry: -PI / 2, sr: 2.2 }), talk = m.say(EN(`Here comes the ${cx.en}!`)); talk.catch(() => {}); await stand(-5, 10, K); await v.move(K.x - 5, 0, K.z + 6, 1300); await talk;
      sand.move(sand.x, -2, sand.z, 500).catch(() => {}); await bw.move(K.x + .6, 0, K.z + 6, 700, 1.2); bw.g.rotation.y = -PI / 2; G.sfx('pop');
      v.remove(); free(); const D = 5.4, tow = { x: bw.x, z: bw.z }, ride = m.ride(cx.id, { at: { x: K.x - 5, z: K.z + 6 }, say: T.tow }), van = C.W.garage[C.W.garage.length - 1]; van.yaw = -PI / 2; van.g.rotation.y = -PI / 2; await ride;
      const offTow = tick(t => { const dx = P.x - tow.x, dz = P.z - tow.z, d = hyp(dx, dz) || 1; if (d > D) { tow.x = P.x - dx / d * D; tow.z = P.z - dz / d * D; } bw.g.position.set(tow.x, .14 + Math.abs(sin(t * 9)) * .12 * Math.min(1, P.v / 6), tow.z); if (d > .5) bw.g.rotation.y = Math.atan2(dx, dz); });
      await m.go(at(0, 13.5), { icon: '🚉' });

      // giường nhảy vào chỗ trống, đếm lại cả đoàn; Teddy vẫn ngáy
      lock(); offTow(); m.unride(); honk(ck); { const a = van.x, b = van.z; m.tween(1300, u => { van.x = a + (S.x + 23 - a) * u; van.z = b + (S.z + 21 - b) * u; van.g.position.set(van.x, .14, van.z); van.g.rotation.y = van.yaw = PI / 2; }).catch(() => {}); }
      cam(0, 4, 23, .5); pal(5, 11.6); await stand(3, 11.6); Object.assign(bw, { x: bw.g.position.x, z: bw.g.position.z, y0: .14 }); bw.g.rotation.y = ry; hole.remove(); { const q = at(wx(gi), ZT); await bw.move(q.x, 0, q.z, 900, 2.6); } G.sfx('star'); cars[gi] = bw; const hop = hopAll(); hop.catch(() => {}); await m.say(row(s0, n)); await hop;

      // 3. trời chưa sáng nên Teddy chưa dậy: chạy một vòng quanh đồng hồ, kim quay theo bé, trời sáng dần
      const hand = { a: PI, i: 0, m: 0 }, ck3 = put(p => clock(p, hand), CX, CZ, { shadow: false }), c0 = at(CX, CZ); ck3.g.scale.setScalar(.01); cam(0, 6.6, 21, .86, .5); pal(8, 11); await stand(0, CZ + CR + .4); await m.tween(500, u => ck3.g.scale.setScalar(.01 + .99 * u)); G.sfx('pop'); hand.on = true;
      let hit = 0; const offHand = tick(() => { if (!hand.on) return; const dx = P.x - c0.x, dz = P.z - c0.z; if (hyp(dx, dz) < 1) return; let a = Math.atan2(-dx, dz); if (a < -.6 || hand.m > PI * 1.2 && a < .3) a += 2 * PI; const w = Math.min(2 * PI, a); if (w > hand.m && w < hand.m + 1.9 && w <= (hand.i + 1) * PI / 2 + .3) { hand.m = w; hand.a = PI - w; hour(hh = 5.35 + 2.4 * w / (2 * PI)); const k = Math.floor(w * 3); if (k !== hit) { hit = k; note(k % 2 ? 1250 : 940, .05, 'square', .05); } } });
      while (P.frozen) C.freeze(false); const way = [[-1, 0], [0, -1], [1, 0], [0, 1]]; for (let i = 0; i < 4; i++) { hand.i = i; await m.go(at(CX + way[i][0] * CR, CZ + way[i][1] * CR), { r: 1.9, icon: '👣', say: i ? undefined : T.turn }); }
      hand.on = false; offHand(); lock(); hand.a = -PI; const tg = hh; await sky(Math.max(tg, 7.75), 500); for (let i = 0; i < 6; i++) { note(i % 2 ? 1319 : 1568, .12, 'square', .08); await m.nap(110); }
      // Teddy bật dậy, nhảy vào ca bin lái tàu
      const bp = at(wx(gi), ZT); cam(wx(gi) * .7, 2.4, 12, .3, 2.2); ck3.move(ck3.x, -1, ck3.z, 500).then(() => ck3.remove()).catch(() => {}); sb.zz = false; const bear = m.prop(p => p.at(0, 0, 0, 0, q => { body(q, true); q.at(0, 1.45, 0, 0, z => ted(z, { wow: 1, cap: 1 })); for (const s of [-1, 1]) q.ball(s * .27, -.05, .15, .24, FUR, { seg: 7, sy: .7, sz: 1.3 }); }), bp.x, 1.7, bp.z, { shadow: false }); G.sfx('star');
      let bounce = 1; tick(t => { if (bounce) bear.g.position.y = bear.y0 + Math.abs(sin(t * 6)) * .8; }); await m.say(see('morning')); bounce = 0; cam(0, 4, 23, .48); const cab = at(X0 + 2 + 1.15, ZT); await Promise.all([bear.move(cab.x, .95, cab.z, 900, 3.5), stand(0, 12)]); await m.tween(200, u => bear.g.scale.setScalar(1 - .1 * u)); G.sfx('pop');

      // 4. khách chạy thi tới tàu: ai về thứ mấy?
      const seats = [0, 1, 2, 3, 4].filter(i => i < n && i !== gi).slice(0, 3), looks = G.shuffle(GUEST).slice(0, 3), board = async (g, i) => { const q = at(wx(seats[i]), ZT); g.anim = 'cheer'; await g.move(q.x, .72, q.z, 750, 3); g.g.rotation.y = 0; g.anim = 'idle'; g.car = cars[seats[i]]; G.sfx('pop'); };
      let guests; const GX = [-10.4, -10.8, 11.2], GZ = [4.9, 7.3, 6.8];
      if (L.place) {
        const XS = [-6.6, 0, 6.6], ZR = 5.4; guests = looks.map((k, i) => folk(k, 13.2, ZR + (i - 1) * 1.7 + (i === 1 ? .1 : 0), -PI / 2)); const flag = put(p => { for (const s of [-1, 1]) p.cyl(0, 0, s * 1.9, .12, 3.4, '#ffffff', { seg: 7 }); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) p.box(0, 2.4 + j * .5, -1.58 + i * .63, .1, .5, .63, (i + j) % 2 ? INK : '#ffffff'); }, -9.4, ZR, { ry: 1.05 });
        pal(4.6, 13); cam(1, 6, 24, .5); await stand(0, 13); await m.say(T.go); guests.forEach(g => { g.anim = 'walk'; });
        await Promise.all(guests.map(async (g, i) => { const q = at(XS[i], ZR); await g.move(q.x, 0, q.z, 1900 + i * 450); g.g.rotation.y = 0; g.anim = i ? 'idle' : 'cheer'; }));
        const w = pick(L.place); m.shot({ ...at(0, 7), y: 1.8, yaw: 0, dist: 23, pitch: .52 });
        await m.choose({ key: PL[w], skill: 'so.be_thutu', label: `${PL[w]} (thứ ${['nhất', 'nhì', 'ba'][w]})`, options: XS.map((x, i) => ({ ok: i === w, i, y: 2.8, at: at(x, ZR) })), ask: EN(`Who is ${PL[w]}?`), explain: o => EN(`This one is ${PL[o.i]}.`),
          after: async () => { const g = guests[w], md = m.prop(p => medal(p, w + 1), P.x, 3, P.z, { shadow: false }); md.g.scale.setScalar(1.5); const t = m.say(EN(PL[w] + '!')); t.catch(() => {}); g.anim = 'cheer'; await md.move(g.x, 1.1, g.z + .85, 600, 1.4); G.sfx('star'); await t; await m.nap(400); md.remove(); } });
        lock(); flag.remove(); cam(0, 4, 23, .48); pal(4.6, 12.6); await stand(0, 12); if (!L.pay) await Promise.all(guests.map(async (g, i) => { await m.nap(i * 220); await board(g, i); }));
      } else guests = looks.map((k, i) => folk(k, GX[i], GZ[i], i < 2 ? .6 : -.6));

      // 5. mua vé: nhặt đúng ngần ấy xu, xu bay vào quầy vé của cô Sẻ
      if (L.pay) {
        if (L.place) guests.forEach((g, i) => { const q = at(GX[i], GZ[i]); g.anim = 'walk'; g.move(q.x, 0, q.z, 800).then(() => { g.anim = 'idle'; g.g.rotation.y = i < 2 ? .6 : -.6; }).catch(() => {}); });
        const c = pick(L.pay), box = at(13, 3.6), tag = put(p => { p.box(0, 0, 0, .25, 1.6, .25, '#8a5a34'); p.soft(0, 1.3, 0, 3.3, c > 3 ? 2.5 : 1.5, .22, '#ffffff', { b: .1 }); for (let i = 0; i < c; i++) { const r = c > 3 && i > 2 ? 1 : 0, k = c > 3 ? (r ? c - 3 : 3) : c; p.at(((i - r * 3) - (k - 1) / 2) * 1, 1.35 + (c > 3 && !r ? 1.1 : 0), .2, 0, coin, .62); } }, 9.4, 1.9 - .2, { shadow: false }); tag.g.position.y += .9; tag.g.position.z += .6;
        await m.count({ key: 'pay-' + c, skill: 'toan.be_muaban', label: `Trả ${c} xu mua vé`, n: c, spread: c + 2, item: { icon: COIN, build: coin }, ask: pay(c), explain: g => paid(g),
          tick: k => { const f = m.prop(coin, P.x, 1.6, P.z, { shadow: false }); f.move(box.x, 1.4, box.z, 650, 3).then(() => { note(1319 + k * 90, .25, 'sine', .2); f.remove(); }).catch(() => {}); if (lv < 3 && k <= 5) m.say(num(k)).catch(() => {}); } });
        lock(); tag.remove(); cam(0, 4, 23, .48); pal(4.6, 12.6); await stand(0, 12, S, 0); const tk = m.prop(ticket, box.x, 1.5, box.z, { shadow: false }), t = m.say(T.give, 'ntrain1'); t.catch(() => {}); await tk.move(P.x, 2.6, P.z, 900, 3); tk.remove(); m.carry({ build: ticket }); G.sfx('star'); await t;
        await Promise.all(guests.map(async (g, i) => { await m.nap(i * 220); await board(g, i); }));
      }

      // 6. tàu chạy hết một ngày: Bean ngồi trên giường, tàu ra khỏi màn hình bên này, vào bên kia thì trời đã chiều
      const train = [eng, ...cars], riders = guests.map(g => ({ g, c: g.car })), move = dx => { train.forEach(c => { c.g.position.x = c.x + dx; }); riders.forEach(({ g }) => { g.g.position.x = g.x + dx; }); bear.g.position.x = bear.x + dx; };
      m.carry(null); let on = true; const offRide = tick(t => { if (!on) return; const b = bw.g.position, h = C.hero.a.root, q = C.pal.a && C.pal.a.root; h.position.set(b.x + .45, 1.95 + Math.abs(sin(t * 5)) * .12, b.z + .1); h.rotation.y = 0; if (q) { q.position.set(b.x - .6, 1.95 + Math.abs(sin(t * 5 + 1.5)) * .12, b.z + .1); q.rotation.y = 0; } });
      cam(0, 3, 22, .4, 2.2); riders.forEach(({ g }) => { g.anim = 'cheer'; }); st.run = true; for (const f of [[311, 370, 466], [311, 370, 466]]) { f.forEach(x => note(x, .45, 'sawtooth', .07)); await m.nap(330); } await m.say(T.all);
      const ch = tick(t => { const k = Math.floor(t * 5); if (k !== hit) { hit = k; chuff(); } }), sk = sky(12.5, 1900); sk.catch(() => {}); await m.tween(1900, u => move(-34 * u * u)); await sk; await sky({ afternoon: 14.5, evening: 16.8, night: 17.9 }[dd], 900); on = false; offRide(); P.x = at(-13, 0).x; P.z = at(0, 11).z; C.pal.x = P.x - 1.4; C.pal.z = P.z; pal(4.6, 12.6); await stand(0, 12);      // hai bé xuống, chạy vào sân; tàu còn đi nốt vòng

      // 7. buổi nào? đi tới đúng sân khấu
      const dk = [dd, ...L.day[dd]]; let tub = null;
      if (L.next) { cam(0, 4, 15, .34, 2.2); tub = put(p => day(p, 'evening'), 0, 5.6, { sr: 2 }); G.sfx('pop'); await m.say(see('evening')); const q = at(-8.4, 10.6); await Promise.all([tub.move(q.x, 0, q.z, 800, 1.5), m.tween(800, u => { tub.g.scale.setScalar(1 - .28 * u); tub.g.rotation.y = .4 * u; })]); }      // buổi tối đứng bên trái làm mốc: rồi tới gì?
      await m.choose({ key: (L.next ? 'next-' : '') + dd, skill: 'toan.be_buoi', label: L.next ? 'Sau buổi tối là ban đêm' : `Which one is ${dd}?`, gap: dk.length > 2 ? 6.2 : 8, options: dk.map(k => ({ ok: k === dd, k, build: p => day(p, k) })), at: at(0, 9), shot: { ...at(0, 6.6), y: 2.3, dist: dk.length > 2 ? 21 : 18.5, pitch: .36 }, ask: L.next ? T.next : which(dd), explain: o => thats(o.k), after: see(dd) });
      if (tub) tub.remove();

      // kết: trời tối, Teddy nhảy lên giường, cả tàu ngủ… và cái giường lại lăn đi
      lock(); cam(0, 3.4, 22, .42, 2.2); pal(4.6, 12.6); [311, 370, 466].forEach(x => note(x, .6, 'sawtooth', .07)); { const back = sky(19, 2200); back.catch(() => {}); await Promise.all([m.tween(2200, u => move(34 * (1 - u))), stand(0, 11.5)]); await back; } move(0); ch(); st.run = false; riders.forEach(({ g }) => { g.anim = 'idle'; });
      cam(wx(gi) * .5, 3, 17, .38, 2.2); pal(wx(gi) * .5 + 5, 8); { const q = at(wx(gi), ZT); await Promise.all([sky(20.2, 1300), bear.move(q.x, 1.7, q.z, 1000, 3.5)]); } bear.remove(); sb.zz = true; G.sfx('pop'); note(110, .7, 'sawtooth', .08, 80);
      while (P.frozen) C.freeze(false); await m.go(at(wx(gi), ZT + 4), { r: 2, icon: '🌙' }); lock(); P.yaw = PI; await m.say(T.gn);
      cam(2, 5, 23, .46); await stand(wx(gi) - 3, 9.5, S, PI * .8); const q1 = at(wx(gi) + 1, 4.8), q2 = at(24, 7), gone = m.say(T.off); gone.catch(() => {}); G.sfx('pop'); await bw.move(q1.x, 0, q1.z, 700, 1.8); bw.g.rotation.y = PI / 2; await bw.move(q2.x, 0, q2.z, 1900); await gone;
      m.carry({ build: hat }); P.yaw = 0; cam(wx(gi) - 3, 8, 12, .3); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(600);
    },
    lines: () => [...Object.values(T), ...Object.keys(DAY).flatMap(k => [see(k), which(k), thats(k)]), ...PL.flatMap(k => [EN(`Who is ${k}?`), EN(k + '!'), EN(`This one is ${k}.`)]), ...W1.slice(1, 10).flatMap((w, i) => [num(i + 1), thats(w)]), ...[1, 2, 3, 4, 5, 6, 7].map(paid), ...[2, 3, 4, 5].map(pay),
      row(1, 4), row(1, 5), row(4, 5), row(5, 5), ...Object.values(CAR).map(c => EN(`That's a ${c.en}.`)), ...['bus', 'truck', 'fire', 'car'].flatMap(k => [EN(`Where is the ${CAR[k].en}?`), EN(`Here comes the ${CAR[k].en}!`)])] });
})();


// Nhiệm vụ Bean: Củ cải khổng lồ (thay be_hen, be_turnip, be_family, be_real, be_kind). Bé giúp Gà Mái Đỏ trồng lúa mà lại mọc ra củ cải khổng lồ:
// nắm dây kéo thật, đi gọi từng người nhà gấu vào kéo cùng… mà ai đang kéo ngược ở dưới đất thế? Củ cải vọt lên trời, rơi trúng đâu thì chỗ đó lộn xộn hết: cá đạp xe, bò biết bay!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WOOD = '#c98a4b', WOOD2 = '#8a5a34', pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle(a).slice(0, n);

  // ---------- kho câu của các trò cũ, giữ nguyên văn
  const F = { mummy: ['Mummy', 'Mẹ'], daddy: ['Daddy', 'Bố'], baby: ['the baby', 'Em bé'], brother: ['my brother', 'Anh trai'], sister: ['my sister', 'Chị gái'], grandma: ['Grandma', 'Bà'], grandpa: ['Grandpa', 'Ông'] };
  const where = k => EN(`Where is ${F[k][0]}?`), its = k => EN(`It's ${F[k][0]}!`), thats = k => [EN(`That's ${F[k][0]}.`), F[k][1] + '.'];
  const NEED = { can: ["It's a watering can.", 'Mầm lúa khát nước, gà phải tưới cây.'], seed: ['These are seeds.', 'Gà muốn gieo hạt lúa xuống đất.'], basket: ["It's a basket."], oven: ["It's an oven."], plates: ['These are plates.'], ball: ["It's a ball."], bed: ["It's a bed."] };
  const S = {
    fish: { silly: 1, say: 'A fish rides a bike!', no: "Fish don't ride bikes!", yes: 'Fish swim!', vi: 'Cá bơi dưới nước.' }, cow: { silly: 1, say: 'A cow flies!', no: "Cows don't fly!", yes: 'Cows eat grass!', vi: 'Bò đứng ăn cỏ.' },
    dog: { silly: 1, say: 'A dog drives a car!', no: "Dogs don't drive cars!", yes: 'Dogs run!', vi: 'Chó chạy bằng bốn chân.' }, apple: { silly: 1, say: 'An apple sings!', no: "Apples don't sing!", yes: 'Apples grow on trees!', vi: 'Táo mọc trên cây.' },
    house: { silly: 1, say: 'A house runs!', no: "Houses don't run!", yes: 'Houses stay still!', vi: 'Nhà đứng yên một chỗ.' }, elephant: { silly: 1, say: 'An elephant sits in a cup!', no: "Elephants don't sit in cups!", yes: 'Elephants are big!', vi: 'Voi to lắm, không vừa cái cốc.' },
    cat: { yes: 'Cats sleep!', vi: 'Mèo ngủ, có thật đấy.' }, bird: { yes: 'Birds fly!', vi: 'Chim bay trên trời.' }, duck: { yes: 'Ducks swim!', vi: 'Vịt bơi trên nước.' }, rabbit: { yes: 'Rabbits hop!', vi: 'Thỏ nhảy lóc cóc.' }, frog: { yes: 'Frogs jump!', vi: 'Ếch nhảy cao lắm.' }, bee: { yes: 'Bees like flowers!', vi: 'Ong bay tới hoa lấy mật.' },
  };
  const K = { fall: ['rabbit', 'Rabbit fell down.', 'Are you okay?', 'Bạn ngã: đỡ bạn dậy'], sad: ['rabbit', 'Rabbit is sad.', "It's okay, my friend!", 'Bạn buồn: ôm bạn'], toy: ['cat', 'Cat has no toys.', 'Here you are!', 'Bạn không có đồ chơi: chia cho bạn'], tower: ['cat', 'Oh no, the tower fell!', 'Sorry!', 'Lỡ làm đổ tháp: xin lỗi, xếp lại'],
    gift: ['duck', 'A present for Teddy!', 'Thank you!', 'Được tặng quà: nói cảm ơn'], hello: ['duck', 'Duck is here!', 'Hello!', 'Bạn đến chơi: chào bạn'], slide: ['cat', 'Two friends, one slide!', 'Your turn!', 'Cùng muốn trượt: đợi đến lượt'] }, FACE = { cat: '🐱', rabbit: '🐰', duck: '🦆' };
  const NO = { cake: ['Teddy is eating cake.', 'Teddy đang ăn bánh.'], bed: ['Teddy is sleeping.', 'Teddy đang ngủ.'] };
  const T = {
    help: EN('Who will help me?'), not: EN('Not I!'), she: EN('What does she need?'), they: EN('What do they need?'), will: EN('We will help you!'), fam: EN('This is my family!'), what: EN('What can Teddy do?'), sorry: EN('Sorry, Red Hen!'),
    find: EN('Find the silly ones!'), pull: 'Ơ, củ cải khổng lồ! Con nắm dây, kéo giúp gà nhé.', stuck: 'Củ cải chưa lên. Mình gọi nhà Teddy nhé!', mouse: 'A! Chuột nhắt kéo ngược ở dưới này!', ride: 'Củ cải bay mất rồi! Con lên xe đuổi theo nhé.', silly: 'Củ cải làm lộn xộn hết rồi! Con tìm chuyện đùa nhé.',
  };
  const LV = {
    1: { to: 'camp', need: 'can', odd: ['ball', 'bed'], n: 2, fam: [['mummy', 'daddy'], ['baby']], silly: ['fish', 'cow'], real: ['cat', 'bird'], nr: 1, kind: ['fall', 'gift', 'hello'], nk: 1 },
    2: { to: 'school', need: 'seed', odd: ['bed', 'ball', 'oven', 'plates'], n: 3, fam: [['brother', 'sister'], ['grandma']], silly: ['dog', 'apple'], real: ['duck', 'rabbit'], nr: 2, kind: ['sad', 'toy'], nk: 2 },
    3: { to: 'museum', need: 'can', odd: ['oven', 'plates', 'basket'], n: 3, fam: [['grandpa', 'grandma']], silly: ['house', 'elephant'], real: ['frog', 'bee'], nr: 2, kind: ['tower', 'slide'], nk: 2, plates: 1 },
  };
  // người đứng cạnh: không lẫn với người đang hỏi (mức 3 thì cho hai người gần giống)
  const NEAR = { mummy: ['daddy'], daddy: ['mummy'], baby: ['mummy', 'daddy'], brother: ['mummy', 'sister'], sister: ['daddy', 'brother'], grandma: ['daddy', 'mummy', 'grandpa'], grandpa: ['daddy', 'grandma'] };

  // ---------- cọ vẽ nhỏ
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx, r = .12) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, r, '#ff9fb2', { seg: 6, sz: .5 }); };
  const rod = (p, a, b, r, c, seg = 7) => { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d); p.cyl(a[0], a[1], a[2], r, L, c, { seg, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const still = (p, y, f, tick) => p.part(0, y, 0, f, tick || (() => {}));

  // ---------- nhà gấu của Teddy: cao chừng 2,6, mặt quay về nam
  const BEAR = {
    daddy: ['#a4683a', '#4f86d9', 1.22], mummy: ['#d99a5c', '#9a68dc', 1.1], brother: ['#c98a52', '#39b36b', .92], sister: ['#e0a96e', '#2fb5a8', .92], baby: ['#f3cf9f', '#bfe9ff', .68], grandma: ['#cdb9a6', '#ff9fc0', 1.05], grandpa: ['#b3a08f', '#5f8f4e', 1.12], teddy: ['#c98a52', '#c98a52', .88],
  };
  const bear = (p0, k) => p0.at(0, 0, 0, 0, p => {
    const [f, c] = BEAR[k], skirt = /mummy|sister|grandma/.test(k); for (const s of [-1, 1]) { p.cyl(s * .28, 0, 0, .23, .5, k === 'daddy' ? '#3b4a78' : f, { seg: 8 }); p.ball(s * .28, .12, .14, .25, f, { seg: 7, sy: .55, sz: 1.3 }); p.ball(s * .68, 1.02, .16, .2, c, { seg: 7, sy: 1.7, rz: s * .55 }); p.ball(s * .86, .72, .26, .17, f, { seg: 7 }); }
    p.ball(0, .92, 0, .62, c, { seg: 12, sy: 1.05 }); if (skirt) p.cone(0, .3, 0, .82, 1.3, c, { seg: 14 });
    if (k === 'brother') for (const y of [.75, 1.05]) p.cyl(0, y, 0, .635, .12, '#ffffff', { seg: 14 });
    if (k === 'teddy') { p.ball(0, .86, .24, .44, '#ffe2bd', { seg: 9 }); p.cyl(0, 1.32, 0, .52, .2, '#ff4d4d', { seg: 12 }); p.box(.26, .9, .56, .2, .5, .08, '#ff4d4d'); }
    if (k === 'daddy') { p.box(0, .72, .62, .16, .6, .06, '#ffd23f'); p.cyl(0, 1.32, 0, .42, .14, '#ffffff', { seg: 10 }); }
    if (k === 'grandma') { p.cyl(0, 1, 0, .74, .42, '#c2417c', { r2: .46, seg: 12 }); p.ball(0, 1.28, .5, .1, '#ffd23f', { seg: 6 }); }
    if (k === 'grandpa') { for (const s of [-1, 1]) p.ball(s * .17, 1.28, .56, .15, '#ff5a5a', { seg: 6, sy: .7 }); p.cyl(1, 0, .4, .06, 1.25, WOOD2, { seg: 6 }); p.ring(.86, 1.25, .4, .15, .06, WOOD2, { seg: 8 }); }
    const y = 1.95; if (k === 'mummy') { p.ball(0, y + .05, -.2, .84, '#7a3b1e', { seg: 11 }); for (const s of [-1, 1]) p.ball(s * .62, y - .45, -.12, .32, '#7a3b1e', { seg: 8, sy: 1.6 }); }
    if (k === 'baby') p.ball(0, y + .06, -.14, .86, '#ffffff', { seg: 12 });
    p.ball(0, y, 0, .74, f, { seg: 14, sy: .94 }); for (const s of [-1, 1]) { p.ball(s * .56, y + .58, -.05, .27, k === 'baby' ? '#ffffff' : f, { seg: 8, sz: .6 }); p.ball(s * .56, y + .58, .08, .15, '#ffcfa0', { seg: 7, sz: .5 }); }
    p.ball(0, y - .2, .52, .34, '#ffe9cc', { seg: 9, sy: .78 }); p.ball(0, y - .06, .84, .11, INK, { seg: 7, sy: .75 }); eyes(p, y + .12, .67, .27, .1); cheeks(p, y - .12, .62, .47);
    if (k === 'daddy') { p.ball(0, y - .42, .42, .42, '#4a2c18', { seg: 9, sy: .7 }); p.ball(0, y - .22, .66, .24, '#ffe0c0', { seg: 7, sy: .6 }); for (let i = -2; i < 3; i++) p.ball(i * .2, y + .66 - Math.abs(i) * .05, .12, .2, '#4a2c18', { seg: 6 }); for (const s of [-1, 1]) p.box(s * .27, y + .28, .7, .24, .07, .06, '#4a2c18'); } else p.box(0, y - .34, .84, .2, .05, .04, '#a8434f');
    if (k === 'mummy') { for (const s of [-1, 1]) { p.ball(s * .35, y + .55, .22, .36, '#7a3b1e', { seg: 8, sy: .6 }); p.ball(s * .74, y - .2, .1, .1, '#ffd23f', { seg: 6 }); p.ball(.3 + s * .17, y + .85, .25, .17, '#ff5a8a', { seg: 6, sy: .8 }); } p.ball(.3, y + .85, .3, .09, '#ffffff', { seg: 5 }); }
    if (k === 'brother') { p.ball(0, y + .38, -.02, .68, '#ff4d4d', { seg: 12, sy: .72 }); p.box(0, y + .38, .82, .95, .1, .62, '#d92f3f', { rx: .1 }); }
    if (k === 'sister') p.ball(0, y + .32, -.12, .72, '#3b2a4a', { seg: 12, sy: .8 }); if (k === 'sister') for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.ball(s * (.84 + i * .04), y - i * .32, 0, .2, '#3b2a4a', { seg: 6 }); p.ball(s * .88, y + .24, .05, .16, '#ffd23f', { seg: 6 }); }
    if (k === 'baby') { p.ball(0, y - .3, .84, .17, '#ff7aa2', { seg: 8, sz: .6 }); p.ring(0, y - .32, .96, .11, .035, '#ffd23f', { seg: 8 }); p.ball(0, y + .6, .5, .12, '#a8713f', { seg: 6 }); }
    if (k === 'grandma') { p.ball(0, y + .3, -.12, .72, '#eef0f6', { seg: 12, sy: .8 }); p.ball(0, y + .98, -.1, .34, '#eef0f6', { seg: 9 }); for (const s of [-1, 1]) p.ring(s * .27, y + .12, .78, .21, .04, '#c2417c', { seg: 12 }); p.box(0, y + .1, .8, .14, .05, .05, '#c2417c'); }
    if (k === 'grandpa') { p.cyl(0, y + .42, -.04, .78, .22, '#7b6bb5', { seg: 14, r2: .6 }); p.ball(0, y + .72, -.04, .1, '#5a4b94', { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .2, y - .22, .84, .24, '#ffffff', { seg: 8, sy: .5, rz: -s * .3 }); p.box(s * .27, y + .27, .72, .26, .09, .07, '#ffffff'); } }
  }, BEAR[k][2]);

  // ---------- gà mái đỏ và các bạn
  const hen = p => {
    const R = '#cf4527', D = '#a83a20'; for (const s of [-1, 1]) { p.cyl(s * .26, 0, .05, .08, .5, '#ff9f43', { seg: 6 }); p.ball(s * .26, .06, .22, .18, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); p.ball(s * .8, 1.05, -.05, .42, D, { seg: 9, sy: .8, sz: 1.2 }); }
    p.ball(0, 1.05, 0, .88, R, { seg: 14, sy: .88, sz: 1.1 }); for (let i = -1; i < 2; i++) p.ball(i * .25, 1.75, -.92, .28, i ? D : R, { seg: 7, sy: 1.9, rx: -.5 }); p.ball(0, .9, .42, .62, '#ffffff', { seg: 10, sy: .9 }); p.box(0, .62, 1.02, .42, .26, .05, '#ffd23f');
    p.part(0, 1.78, .48, q => { q.ball(0, .3, 0, .54, R, { seg: 12, sy: 1.1 }); for (let i = -1; i < 2; i++) q.ball(0, .98 - Math.abs(i) * .06, .02 - i * .26, .2, '#ff2f3f', { seg: 7 }); q.cone(0, .26, .44, .18, .46, '#ffb02e', { seg: 6, rx: PI / 2 }); q.ball(0, -.02, .54, .15, '#ff2f3f', { seg: 6, sy: 1.4 }); eyes(q, .46, .45, .25, .11); }, (g, t) => { g.rotation.y = sin(t * 1.7) * .22; g.rotation.x = Math.max(0, sin(t * 2.6)) * .14; });
  };
  const AN = { dog: ['#e0a868', '#fff3df'], cat: ['#ff9f43', '#ffe0b8'], duck: ['#ffe04f', '#fff3a8'], mouse: ['#b9b4c6', '#e6e2ee'], rabbit: ['#ffffff', '#ffe3ea'] };
  const mate = (p, k, shades) => {                                       // cao chừng 2,3
    const [c, b] = AN[k]; for (const s of [-1, 1]) { p.ball(s * .3, .16, .2, .26, k === 'duck' ? '#ff9f43' : c, { seg: 7, sy: .6, sz: 1.4 }); p.ball(s * .6, .95, .2, .18, c, { seg: 7, sy: 1.8, rz: s * .5 }); } p.ball(0, .78, 0, .62, c, { seg: 12, sy: 1.1 }); p.ball(0, .74, .26, .44, b, { seg: 9 });
    const y = 1.75; p.ball(0, y, .05, .66, c, { seg: 14 });
    for (const s of [-1, 1]) { if (k === 'dog') p.ball(s * .66, y - .02, 0, .24, WOOD2, { seg: 8, sy: 1.8, sz: .6, rz: s * .2 }); if (k === 'cat') p.cone(s * .4, y + .4, 0, .24, .5, c, { seg: 4, rz: -s * .25 }); if (k === 'mouse') { p.ball(s * .62, y + .5, -.05, .42, c, { seg: 10, sz: .4 }); p.ball(s * .62, y + .5, .1, .28, '#ffc9d3', { seg: 8, sz: .4 }); } if (k === 'rabbit') { p.ball(s * .26, y + 1, -.05, .2, c, { seg: 8, sy: 3.2, rz: -s * .15 }); p.ball(s * .26, y + 1, .08, .11, '#ffb3c4', { seg: 7, sy: 3.6, rz: -s * .15 }); } }
    if (k === 'duck') { p.ball(0, y - .1, .74, .3, '#ff8c2f', { seg: 8, sy: .4, sz: 1.1 }); p.cone(0, y + .55, 0, .14, .4, c, { seg: 5, rx: -.5 }); } else { p.ball(0, y - .18, .52, .3, b, { seg: 8, sy: .8 }); p.ball(0, y - .06, .8, .09, k === 'dog' ? INK : '#ff7f9f', { seg: 6 }); }
    if (shades) { for (const s of [-1, 1]) p.ball(s * .27, y + .14, .62, .25, INK, { seg: 9, sy: .8, sz: .45 }); p.box(0, y + .14, .74, .3, .09, .06, INK); } else { eyes(p, y + .14, .62, .26, .1); cheeks(p, y - .12, .58, .45); }
    if (k === 'cat' || k === 'mouse') for (const [q, h] of [[-.7, .4], [-.95, .7], [-1, 1.05]]) p.ball(.1, h, q, .12, k === 'mouse' ? '#ff9fb2' : c, { seg: 6 });
  };
  const lazy = k => p => { p.box(0, .25, -.1, 1.9, .18, 2.1, { dog: '#4aa8f0', cat: '#ff7aa2', duck: '#7ed957' }[k]); p.box(0, .3, -1, 1.9, 1.8, .16, '#fffaf0', { rx: -.4 }); p.at(0, .3, .05, 0, q => mate(q, k, true), .95); };

  // ---------- củ cải khổng lồ: tâm ở gốc, có mặt cười
  const turnip = p => {
    p.ball(0, 0, 0, 2, '#fff8ea', { seg: 20, sy: .85 }); p.ball(0, .22, 0, 1.97, '#c06fd8', { seg: 20, sy: .82 }); p.cone(0, -1.35, 0, .75, 1.7, '#fff8ea', { seg: 10, rx: PI }); p.at(0, 0, 0, 0, () => {});
    for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.ball(cos(a) * .75, 2.55, sin(a) * .75, .42, i % 2 ? '#4fae3f' : '#6cc94f', { seg: 7, sy: 2.7, sz: .5, rz: -cos(a) * .5, rx: sin(a) * .5, ry: -a }); } p.ball(0, 2.7, 0, .4, '#7fdc5c', { seg: 7, sy: 2.9 });
    eyes(p, .3, 1.88, .55, .24); cheeks(p, -.15, 1.86, 1, .24); p.raw(new p.T.TorusGeometry(.32, .07, 5, 10, PI), 0, -.08, 1.98, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });
  };
  const wheat = (p, x, z, h) => { p.cyl(x, 0, z, .05, h, '#7fb845', { seg: 5 }); for (const s of [-1, 1]) p.ball(x + s * .16, h * .6, z, .2, '#8fd05a', { seg: 6, sy: .4, rz: s * .6 }); };
  const bed = (p, sprout) => { p.disc(0, 0, 3.1, '#8a5a34', .1); p.disc(0, 0, 2.8, '#a8713f', .16); for (let i = 0; i < 10; i++) p.ball(cos(i * .628) * 2.95, .12, sin(i * .628) * 2.95, .34, '#e6dcc8', { seg: 7, sy: .6 }); for (const [x, z] of [[-1.5, .2], [0, 1.1], [1.5, .2], [-.8, -1.1], [.9, -1.1]]) { p.ball(x, .1, z, .42, '#7a4c28', { seg: 8, sy: .4 }); if (sprout) wheat(p, x, z, .75); } };
  const can = p => { p.cyl(0, .1, 0, .75, 1.2, '#3f8cff', { seg: 14, r2: .65 }); p.cyl(0, 1.28, 0, .68, .1, '#2f6fd0', { seg: 14 }); rod(p, [.6, .45, 0], [1.6, 1.45, 0], .15, '#3f8cff'); p.cyl(1.6, 1.35, 0, .2, .26, '#ffd23f', { r2: .38, seg: 10, rz: -.8 }); p.ring(-.75, .8, 0, .42, .1, '#2f6fd0', { seg: 12 }); };
  const sack = p => { p.ball(0, .75, 0, .85, '#d9ae6e', { seg: 12, sy: .95 }); p.cyl(0, 1.25, 0, .62, .38, '#c99a5c', { seg: 12, r2: .8 }); p.cyl(0, 1.5, 0, .74, .16, '#7a4c28', { seg: 12 }); for (let i = 0; i < 9; i++) p.ball(cos(i * 2.4) * .16 * Math.sqrt(i), 1.72, sin(i * 2.4) * .16 * Math.sqrt(i), .15, '#ffcf4a', { seg: 6, sy: 1.4 }); for (let i = 0; i < 4; i++) p.ball(-.9 + i * .6, .12, 1 - (i % 2) * .15, .15, '#ffcf4a', { seg: 6, sy: .8 }); };
  const plate = (p, y) => { p.cyl(0, y, 0, .55, .14, '#ffffff', { r2: 1.05, seg: 18 }); p.cyl(0, y + .13, 0, .72, .03, '#8fc4ff', { seg: 16 }); };
  const oven = p => { p.soft(0, 0, 0, 2.4, 2.3, 1.7, '#f0654f', { b: .2 }); p.box(0, 1.75, .84, 2.2, .4, .08, '#fff4e0'); for (let i = -1; i < 2; i++) p.ball(i * .6, 1.95, .92, .13, '#5b4a6e', { seg: 7 }); p.box(0, .3, .86, 1.8, 1.25, .1, '#5b4a6e'); p.box(0, .45, .92, 1.45, .9, .06, '#ffc23f'); p.cyl(0, 1.5, 1.05, .07, .01, '#fff', { seg: 5 }); p.box(0, 1.58, 1, 1.5, .1, .12, '#dfe5ee'); };
  const cake = p => { p.cyl(0, 0, 0, .95, .8, WOOD, { seg: 14 }); p.cyl(0, .8, 0, 1.15, .12, '#ffffff', { seg: 18 }); p.cyl(0, .9, 0, .9, .75, '#ffd9a0', { seg: 18 }); p.cyl(0, 1.45, 0, .95, .3, '#ff8fb8', { seg: 18 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .65, 1.8, sin(i * 1.047) * .65, .17, '#ff3b4a', { seg: 7 }); p.cyl(0, 1.7, 0, .08, .55, '#8fd3ff', { seg: 6 }); p.ball(0, 2.35, 0, .13, '#ffb800', { seg: 6, sy: 1.5 }); };
  const cot = p => { p.box(0, .35, 0, 2.3, .4, 2.6, WOOD); p.soft(0, .7, .05, 2.1, .42, 2.4, '#ffffff', { b: .15 }); p.soft(0, .82, .5, 2.2, .42, 1.6, '#7f9cff', { b: .16 }); p.soft(0, 1.05, -.8, 1.3, .35, .7, '#ffffff', { b: .16 }); p.box(0, .2, -1.3, 2.4, 1.9, .2, WOOD2); for (const s of [-1, 1]) for (const z of [-1.2, 1.2]) p.cyl(s * 1.05, 0, z, .13, .5, WOOD2, { seg: 6 }); };
  const ball = p => { p.ball(0, .85, 0, .82, '#ff5a5a', { seg: 16 }); p.ball(0, .85, 0, .84, '#ffffff', { seg: 16, sy: .28 }); };
  const THING = {
    can, seed: sack, oven: p => p.at(0, 0, 0, 0, oven, .9), plates: p => { for (let i = 0; i < 4; i++) plate(p, .1 + i * .27); }, ball, bed: p => p.at(0, 0, 0, 0, cot, .85),
    basket: p => { p.cyl(0, .05, 0, .75, .9, WOOD, { r2: 1, seg: 14 }); p.ring(0, .95, 0, 1, .1, WOOD2, { rx: PI / 2, seg: 16 }); p.ring(0, 1, 0, .9, .09, WOOD2, { seg: 16 }); },
  };
  const loaf = p => { p.cyl(0, 0, 0, 1.9, .16, '#ffffff', { r2: 2.5, seg: 22 }); for (let i = -2; i < 3; i++) p.ball(i * .62, .95, 0, 1.02, i % 2 ? '#d98f45' : '#e6a457', { seg: 12, sy: .95 - Math.abs(i) * .06 }); for (let i = -1; i < 2; i++) p.box(i * .75, 1.86, .1, .14, .08, .9, '#ffeccb', { ry: .5 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .3, 2.35, sin(i * 1.257) * .3, .2, i % 2 ? '#4fae3f' : '#6cc94f', { seg: 6, sy: 2.6, rz: -cos(i * 1.257) * .4, rx: sin(i * 1.257) * .4 }); eyes(p, 1.15, 1, .42, .15); cheeks(p, .88, 1, .8, .16); };
  const heart = p => { for (const s of [-1, 1]) p.ball(s * .22, .3, 0, .3, '#ff4d6d', { seg: 8, sz: .6 }); p.cone(0, .25, 0, .46, .62, '#ff4d6d', { seg: 10, rx: PI }); };

  // ---------- chuyện thật, chuyện đùa: a là cảnh lúc gặp, b là cảnh thật sau khi con chạm
  const fish = p => { p.ball(-.1, 0, 0, .8, '#ff9f43', { seg: 14, sy: .72, sz: .55 }); for (const s of [-1, 1]) p.ball(.85, s * .26, 0, .38, '#ff7f50', { seg: 8, sy: .55, sz: .3, rz: s * .8 }); p.ball(-.05, .55, 0, .3, '#ff7f50', { seg: 7, sy: .8, sz: .3 }); p.cyl(.1, -.5, 0, .3, 1, '#ffe27a', { seg: 4, sz: .5, rz: .01, r2: .3 }); p.ball(-.55, .12, .34, .17, '#ffffff', { seg: 8 }); p.ball(-.59, .13, .47, .09, INK, { seg: 6 }); p.ball(-.86, -.12, .05, .13, '#ff5a5a', { seg: 6 }); };
  const pond = (p, r) => { p.disc(0, 0, r, '#e6dcc8', .1); p.disc(0, 0, r - .2, '#4db8f2', .16); p.ring(0, .14, 0, r * .55, .04, '#d9f3ff', { rx: PI / 2, seg: 18 }); };
  const cow = p => {
    const W = '#ffffff', B = '#4a3a3a'; for (const s of [-1, 1]) for (const z of [-.5, .5]) { p.cyl(s * .36, 0, z, .17, .7, W, { seg: 7 }); p.cyl(s * .36, 0, z, .18, .16, '#6b4a35', { seg: 7 }); } p.ball(0, 1.05, 0, .72, W, { seg: 12, sy: .88, sz: 1.3 }); p.ball(-.42, 1.3, -.2, .4, B, { seg: 8 }); p.ball(.45, 1.1, .2, .34, B, { seg: 8 });
    p.ball(0, 1.75, .85, .56, W, { seg: 13 }); p.ball(.28, 1.98, 1.02, .28, B, { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .64, 1.86, .8, .22, s > 0 ? B : W, { seg: 7, sy: .55, sz: .5 }); p.cone(s * .28, 2.15, .8, .1, .34, '#f3dca6', { seg: 6, rz: -s * .3 }); p.ball(s * .13, 1.52, 1.52, .05, '#b4516b', { seg: 5 }); p.ball(s * .2, 1.86, 1.3, .13, W, { seg: 7, sz: .6 }); } p.ball(0, 1.52, 1.22, .36, '#ffb3c4', { seg: 9, sy: .7 }); eyes(p, 1.86, 1.38, .21, .09);
  };
  const grass = (p, x, z, n = 9) => { for (let i = 0; i < n; i++) p.cone(x + cos(i * 2.4) * .14 * i ** .6, 0, z + sin(i * 2.4) * .14 * i ** .6, .13, 1.1 - i * .05, i % 2 ? '#3fae3f' : '#62c94c', { seg: 4, rz: -cos(i * 2.4) * .35, rx: sin(i * 2.4) * .35, top: '#c4f07a' }); };
  const apple = (p, r) => { for (const s of [-1, 1]) p.ball(s * r * .28, 0, 0, r * .85, '#f0382e', { seg: 13 }); p.cyl(0, r * .75, 0, r * .09, r * .5, '#6b4a35', { seg: 5 }); p.ball(r * .4, r * 1.1, 0, r * .36, '#5cc54a', { seg: 7, sy: .4 }); };
  const cottage = p => { p.box(0, 0, 0, 1.9, 1.4, 1.5, '#ffe2a8'); p.roof(0, 1.4, 0, 2.3, 1, 1.9, '#e8473f'); p.box(0, 0, .77, .55, .9, .06, WOOD2); for (const s of [-1, 1]) p.box(s * .62, .6, .77, .4, .4, .06, '#8fd9ff'); p.box(.6, 1.7, 0, .3, .8, .3, '#c9603f'); };
  const ele = p => { const c = '#9db4d8'; p.ball(0, 1.75, .2, .78, c, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .98, 1.8, .05, .66, c, { seg: 10, sz: .2, ry: -s * .3 }); p.ball(s * 1, 1.78, .18, .45, '#ffb9c9', { seg: 9, sz: .14, ry: -s * .3 }); } [[1.6, .95, .26], [1.35, 1.15, .24], [1.12, 1.35, .22], [1.12, 1.6, .2], [1.32, 1.76, .19]].forEach(([y, z, r]) => p.ball(0, y, z, r, c, { seg: 8 })); eyes(p, 1.95, .86, .32, .12); cheeks(p, 1.65, .82, .48); };
  const eleBody = p => { p.ball(0, .95, -.1, .85, '#9db4d8', { seg: 12, sz: 1.1 }); for (const s of [-1, 1]) for (const z of [-.5, .4]) p.cyl(s * .45, 0, z, .27, .6, '#9db4d8', { seg: 8 }); };
  const cup = (p, s, y = 0) => { p.cyl(0, y, 0, .85 * s, 1.35 * s, '#ff8fb8', { r2: 1.15 * s, seg: 18, open: 1 }); p.ring(0, y + 1.35 * s, 0, 1.15 * s, .08 * s, '#ffffff', { rx: PI / 2, seg: 18 }); p.ring(1.25 * s, y + .7 * s, 0, .38 * s, .1 * s, '#ff8fb8', { seg: 12 }); p.ball(0, y + .65 * s, .98 * s, .2 * s, '#ffffff', { seg: 7, sz: .4 }); };
  const wingTick = s => (g, t) => { g.position.y = 2.1 + sin(t * 2.4) * .3; g.rotation.z = s * (.25 + sin(t * 11) * .55); };
  const SHOW = {
    fish: { a: p => { p.disc(0, 0, 1.4, '#f3d9a4', .1); for (const s of [-1, 1]) p.part(s * .85, .62, 0, q => { q.ring(0, 0, 0, .52, .09, INK, { seg: 16 }); for (let i = 0; i < 3; i++) q.box(0, -.48, 0, .06, .96, .05, '#dfe5ee', { rz: i * 1.047 }); }, (g, t) => { g.rotation.z = t * 5; g.position.y = .62 + Math.abs(sin(t * 5)) * .1; }); still(p, 0, q => { rod(q, [-.85, .62, 0], [-.2, 1.25, 0], .08, '#8b6cf0'); rod(q, [-.2, 1.25, 0], [.85, .62, 0], .08, '#8b6cf0'); rod(q, [-.85, .62, 0], [-.7, 1.5, 0], .08, '#8b6cf0'); q.box(-.72, 1.5, 0, .12, .1, .8, INK); q.at(.05, 1.95, 0, 0, fish); }, (g, t) => { g.rotation.z = sin(t * 5) * .06; g.position.y = Math.abs(sin(t * 5)) * .1; }); },
      b: p => { pond(p, 1.75); p.part(0, .5, 0, fish, (g, t) => { g.position.x = g.position.x; g.position.y = .35 + Math.max(0, sin(t * 2.2)) * 1.1; g.rotation.z = -cos(t * 2.2) * .5; }); } },
    cow: { a: p => { p.ball(-.6, .2, 0, .5, '#ffffff', { seg: 8, sy: .5 }); p.ball(.5, .2, .2, .6, '#ffffff', { seg: 8, sy: .5 }); p.part(0, 1, 0, cow, (g, t) => { g.position.y = 1 + sin(t * 2.4) * .3; }); for (const s of [-1, 1]) p.part(s * .5, 2.1, -.1, q => { for (let i = 0; i < 3; i++) q.ball(s * (.6 + i * .3), .25 - i * .02, -i * .14, .55 - i * .1, '#fff3b8', { seg: 8, sy: .3, sz: .75 }); }, wingTick(s)); },
      b: p => { grass(p, -.7, 1.3); grass(p, .7, 1.4); p.part(0, 0, -.3, cow, (g, t) => { g.rotation.x = .08 + Math.max(0, sin(t * 3)) * .16; }); } },
    dog: { a: p => { for (const s of [-1, 1]) for (const z of [-.75, .75]) p.cyl(s * .95 + .1, .4, z, .4, .2, INK, { seg: 12, rz: PI / 2 }); still(p, .1, q => { q.soft(0, .3, 0, 1.75, .75, 2.5, '#ff5d5d', { b: .25 }); q.box(0, 1, .55, 1.4, .5, .08, '#bfe9ff', { rx: -.2 }); for (const s of [-1, 1]) q.ball(s * .55, .7, 1.25, .17, '#fff3a8', { seg: 7 }); q.ring(0, 1.25, .35, .3, .07, INK, { seg: 10 }); q.at(0, .15, -.35, 0, r => mate(r, 'dog'), .92); }, (g, t) => { g.position.y = .1 + Math.abs(sin(t * 7)) * .12; g.rotation.z = sin(t * 7) * .04; }); },
      b: p => { p.disc(0, 0, 1.3, '#a9dd86', .1); still(p, 0, q => mate(q, 'dog'), (g, t) => { g.position.y = Math.abs(sin(t * 8)) * .5; g.rotation.z = sin(t * 8) * .1; }); p.ball(1, .2, .8, .2, '#ff5a5a', { seg: 7 }); } },
    apple: { a: p => { p.cyl(0, 0, 0, 1.35, .35, '#8b6cf0', { seg: 18 }); p.cyl(.95, .35, .75, .05, 1.1, '#5b6478', { seg: 5 }); p.ball(.95, 1.5, .75, .2, INK, { seg: 8 }); still(p, 1.4, q => { apple(q, 1); eyes(q, .15, .82, .32, .13); q.ball(0, -.25, .78, .24, '#7a1f2a', { seg: 9, sz: .5 }); q.ball(0, -.35, .86, .13, '#ff8fa0', { seg: 6, sz: .5 }); }, (g, t) => { g.position.y = 1.4 + Math.abs(sin(t * 5)) * .3; g.rotation.z = sin(t * 5) * .16; }); for (const [i, c] of [[-1, '#3f8cff'], [1, '#ff5a7a']]) p.part(i * 1.3, 2.4, 0, q => { q.ball(0, 0, 0, .17, c, { seg: 7 }); q.cyl(.15, 0, 0, .04, .6, c, { seg: 5 }); }, (g, t) => { g.position.y = 2.3 + ((t * .7 + i * .25 + 1) % 1); }); },
      b: p => { p.cyl(0, 0, 0, .28, 1.6, WOOD2, { seg: 8 }); for (const [x, y, r] of [[0, 2.5, 1.15], [-.75, 2.1, .75], [.75, 2.1, .75]]) p.ball(x, y, 0, r, '#57b84a', { seg: 11 }); [[-.8, 2.1, .8], [.1, 2.6, 1.15], [.85, 2, .8], [-.2, 1.8, 1], [.5, 3.1, .8]].forEach(([x, y, z], i) => p.part(x, y, z, q => apple(q, .27), (g, t) => { g.rotation.z = sin(t * 2 + i) * .15; })); } },
    house: { a: p => { for (const s of [-1, 1]) p.part(s * .45, .95, 0, q => { q.cyl(0, -.8, 0, .14, .85, '#ffb98a', { seg: 7 }); q.ball(0, -.78, .16, .26, '#3f8cff', { seg: 7, sy: .6, sz: 1.5 }); }, (g, t) => { g.rotation.x = s * sin(t * 9) * .7; }); still(p, .9, cottage, (g, t) => { g.position.y = .9 + Math.abs(sin(t * 9)) * .25; g.rotation.z = sin(t * 9) * .08; }); },
      b: p => { still(p, 0, cottage); p.flowers(-1.4, 1, 3, .8, .5); p.flowers(1.3, 1, 3, .8, .5); } },
    elephant: { a: p => { cup(p, 1.05); still(p, .1, ele, (g, t) => { g.position.y = .1 + Math.abs(sin(t * 3)) * .22; g.rotation.z = sin(t * 3) * .1; }); },
      b: p => { still(p, 0, q => { eleBody(q); ele(q); }, (g, t) => { g.rotation.z = sin(t * 2) * .05; }); cup(p.at(0, 0, 0, 0, () => {}), .01, .1); p.at(1.55, 0, .9, 0, q => cup(q, .3)); } },
    cat: { a: p => { p.cyl(0, 0, 0, 1.4, .4, '#8b6cf0', { seg: 18, r2: 1.25 }); still(p, .4, q => { const c = '#ff9f43'; q.ball(.1, .45, 0, .95, c, { seg: 13, sy: .55, sz: .85 }); q.ball(-.65, .5, .45, .5, c, { seg: 12 }); for (const s of [-1, 1]) { q.cone(-.65 + s * .3, .8, .4, .18, .4, c, { seg: 4, rz: -s * .25 }); q.box(-.65 + s * .2, .52, .92, .2, .05, .05, INK); } q.ball(-.65, .4, .94, .07, '#ff7f9f', { seg: 5 }); for (let i = 0; i < 5; i++) q.ball(1 - i * .28, .25, .65 + i * .06, .15, '#ffe0b8', { seg: 6 }); }, (g, t) => { g.scale.y = 1 + sin(t * 2) * .08; }); p.part(-.2, 1.9, .3, q => { q.sign(0, 0, 0, 'Z z', { w: 1.2, h: .7, bg: 'none', fg: '#5b7fd6', board: false }); }, (g, t) => { g.position.y = 1.75 + sin(t * 1.6) * .2; }); } },
    bird: { a: p => { p.disc(0, 0, 1.2, '#a9dd86', .1); p.bush(-.3, 0, 1); p.part(0, 2.2, .3, q => { q.ball(0, 0, 0, .55, '#3f9cf5', { seg: 12, sz: 1.15 }); q.ball(0, -.1, .2, .42, '#ffffff', { seg: 9 }); q.cone(0, 0, .6, .13, .35, '#ffb02e', { seg: 6, rx: PI / 2 }); eyes(q, .16, .5, .22, .09); q.box(0, 0, -.85, .4, .08, .6, '#2f7fd6'); }, (g, t) => { g.position.y = 2.2 + sin(t * 2) * .35; g.rotation.y = sin(t) * .4; }); for (const s of [-1, 1]) p.part(s * .4, 2.3, .25, q => q.ball(s * .5, 0, 0, .55, '#2f7fd6', { seg: 9, sy: .2, sz: .6 }), (g, t) => { g.position.y = 2.3 + sin(t * 2) * .35; g.rotation.z = s * sin(t * 12) * .6; }); } },
    duck: { a: p => { pond(p, 1.75); still(p, .1, q => { q.ball(0, .4, -.1, .75, '#ffe04f', { seg: 12, sy: .7, sz: 1.2 }); for (const s of [-1, 1]) q.ball(s * .65, .5, -.15, .32, '#ffc93a', { seg: 8, sy: .7, sz: 1.5 }); q.ball(0, 1.2, .5, .5, '#ffe04f', { seg: 12 }); q.ball(0, 1.1, 1.02, .24, '#ff8c2f', { seg: 8, sy: .4 }); eyes(q, 1.32, .92, .2, .09); q.cone(0, .6, -1, .2, .5, '#ffe04f', { seg: 6, rx: -.9 }); }, (g, t) => { g.rotation.y = sin(t * .9) * .7; g.position.y = .1 + sin(t * 3) * .06; }); } },
    rabbit: { a: p => { p.disc(0, 0, 1.3, '#a9dd86', .1); still(p, 0, q => mate(q, 'rabbit'), (g, t) => { g.position.y = Math.max(0, sin(t * 5)) * 1.1; }); } },
    frog: { a: p => { pond(p, 1.8); p.disc(0, 0, 1.05, '#4fae4a', .24); still(p, .2, q => { const c = '#6fd04f'; q.ball(0, .5, 0, .68, c, { seg: 12, sy: .78 }); q.ball(0, .42, .28, .5, '#e3f9b8', { seg: 9, sy: .75 }); for (const s of [-1, 1]) { q.ball(s * .62, .28, 0, .32, c, { seg: 8, sz: 1.3 }); q.ball(s * .32, 1.02, .2, .26, c, { seg: 8 }); q.ball(s * .32, 1.05, .36, .19, '#ffffff', { seg: 8 }); q.ball(s * .32, 1.05, .51, .1, INK, { seg: 6 }); } q.box(0, .6, .66, .5, .06, .05, '#a8434f'); }, (g, t) => { const u = Math.max(0, sin(t * 3.4)); g.position.y = .2 + u * 1.4; g.scale.y = .9 + u * .2; }); } },
    bee: { a: p => { p.cyl(0, 0, 0, .1, 1.3, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .35, .5, 0, .35, '#5cc54a', { seg: 7, sy: .35, rz: s * .5 }); for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .55, 1.6 + sin(i * .9) * .55, 0, .33, '#ff8fc4', { seg: 8, sz: .5 }); p.ball(0, 1.6, .1, .36, '#ffd23f', { seg: 9, sz: .6 }); p.part(.6, 2.3, .8, q => { q.ball(0, 0, 0, .45, '#ffd23f', { seg: 11, sz: 1.2 }); for (const z of [-.2, .12]) q.cyl(0, 0, z, .46, .14, INK, { seg: 12, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .35, .45, -.05, .34, '#e8f8ff', { seg: 8, sy: .35, rz: s * .5 }); eyes(q, .1, .48, .17, .08); }, (g, t) => { g.position.y = 2.4 + sin(t * 3) * .4; g.rotation.y = sin(t * 2) * .6; }); } },
  };
  const block = (p, x, y, z, c, r = 0) => p.soft(x, y, z, .85, .85, .85, c, { b: .12, rz: r }), BC = ['#ff5a5a', '#3f8cff', '#ffd23f', '#7ed957'];
  const gift = p => { p.soft(0, 0, 0, 1, .85, 1, '#ff7aa2', { b: .12 }); p.box(0, 0, 0, .22, .88, 1.04, '#ffd23f'); p.box(0, 0, 0, 1.04, .88, .22, '#ffd23f'); for (const s of [-1, 1]) p.ball(s * .24, 1, 0, .24, '#ffd23f', { seg: 8, sy: .7, sz: .6, rz: s * .4 }); };
  const slide = p => { for (const z of [-.42, .42]) { rod(p, [-1.35, 0, z], [-1.05, 2.3, z], .09, '#3f8cff'); rod(p, [-.4, 0, z], [-.4, 1.6, z], .09, '#3f8cff'); rod(p, [-.45, 1.75, z * 1.2], [1.75, .4, z * 1.2], .13, '#ffd23f'); } for (let i = 0; i < 4; i++) rod(p, [-1.3 + i * .05, .35 + i * .38, -.42], [-1.3 + i * .05, .35 + i * .38, .42], .07, '#ffffff'); p.box(-.75, 1.5, 0, .8, .14, .95, '#3f8cff'); for (let i = -1; i < 2; i++) rod(p, [-.42, 1.55, i * .28], [1.8, .2, i * .28], .17, '#ff5a5a'); };
  // cảnh bạn đang cần Teddy (đứng sau bệ)
  const stump = p => { p.cyl(0, 0, 0, .85, .55, WOOD, { seg: 12 }); p.cyl(0, .53, 0, .72, .05, '#f0c890', { seg: 12 }); }, tears = p => { for (const s of [-1, 1]) p.ball(s * .42, 1.55, .72, .13, '#4db8f2', { seg: 6, sy: 1.6 }); };
  const HURT = {
    fall: { a: p => { p.ball(1.5, .3, .7, .5, '#9aa3b5', { seg: 7, sy: .7 }); p.part(-.9, .75, 0, q => { mate(q, 'rabbit'); tears(q); }, (g, t) => { g.rotation.x = .1; g.rotation.z = -1.05 + sin(t * 5) * .06; g.scale.setScalar(1.15); }); } },
    sad: { a: p => { stump(p); p.part(0, .4, 0, q => { mate(q, 'rabbit'); tears(q); }, (g, t) => { g.rotation.x = .28 + sin(t * 2) * .05; }); } },
    toy: { a: p => still(p, 0, q => { mate(q, 'cat'); tears(q); }, (g, t) => { g.rotation.x = .2; g.rotation.z = sin(t * 2) * .05; }) },
    tower: { a: p => { p.part(.85, 0, -.3, q => { mate(q, 'cat'); tears(q); }, (g, t) => { g.rotation.x = .15; g.rotation.z = sin(t * 2) * .05; }); block(p, -1.3, 0, .1, BC[0]); block(p, -.5, 0, .9, BC[1], .3); block(p, -1.6, 0, 1.1, BC[2], -.25); block(p, -.6, .1, -.6, BC[3], .5); } },
    gift: { a: p => { p.part(-.45, 0, -.2, q => mate(q, 'duck'), (g, t) => { g.position.y = Math.abs(sin(t * 4)) * .25; }); p.part(.85, 0, .5, gift, (g, t) => { g.position.y = Math.abs(sin(t * 4)) * .15; }); } },
    hello: { a: p => still(p, 0, q => mate(q, 'duck'), (g, t) => { g.position.y = Math.abs(sin(t * 5)) * .4; g.rotation.z = sin(t * 5) * .14; }) },
    slide: { a: p => { p.at(.5, 0, 0, 0, slide); p.part(-1.75, 0, .1, q => mate(q, 'cat'), (g, t) => { g.rotation.y = .5; g.position.y = Math.abs(sin(t * 3)) * .15; }); } },
  };

  C.mission({ id: 'g_btruyen', kid: 'bean', area: 'kn', skill: 'tv.be_truyen', title: 'Củ cải khổng lồ', icon: '🐔', giver: 'nlibrary', levels: 3, total: 5, thay: ['be_family', 'be_hen', 'be_kind', 'be_real', 'be_turnip'],
    story: h => `${h} ơi, chị Gà Mái Đỏ cần người giúp kìa!`, end: 'Củ cải lên rồi! Cả nhà cùng làm nên mới nhổ được đấy.',
    steps: async (m, lv) => {
      const L = LV[lv] || LV[1], P = C.player, A = C.blocks.library, V = C.blocks[L.to], at = (x, z, b = A) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, (o && o.y) || 0, q.z, o); }, stand = async (x, z, yaw = PI, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = yaw; }, bum = a => { C.pal.spot = a; };
      m.clean(() => bum(null)); const lock = () => { if (!P.frozen) C.freeze(true); }, open = () => { while (P.frozen) C.freeze(false); }, free = () => { m.shot(null); bum(null); open(); }, cam = (x, z, dist, y = 2, pitch = .42, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, cluck = () => { note(520, .1, 'square', .07, 700); setTimeout(() => note(620, .2, 'square', .07, 420), 170); }, heave = () => note(130, .5, 'sawtooth', .07, 210), boing = () => note(500, .35, 'triangle', .14, 150);

      // ---- một nhịp chung: nhún nhảy, đi theo sau, và cả đoàn nắm dây kéo sau lưng bé
      const dance = [], tail = [], chain = []; let pulling = null, last = C.now;
      const rope = m.prop(p => p.cyl(0, 0, 0, .1, 1, '#f2c36b', { seg: 7, rz: -PI / 2, flat: 1 }), A.x, 0, A.z, { shadow: false }); rope.g.visible = false;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t;
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 4 + i * .9)) * .45; r.g.rotation.y = (r.ry || 0) + sin(t * 2 + i) * .15; });
        tail.forEach((r, i) => { const g = r.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz), far = 2.9 + i * 1.8, go = d > far + .3; if (go) { const s = Math.min(d - far, Math.max(5, (d - far) * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (go ? Math.abs(sin(t * 10 + i)) * .5 : 0); });
        if (pulling) {
          const o = pulling, dx = P.x - o.x, dz = P.z - o.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, k = Math.min(1, Math.max(0, (d - 4) / 5.2)), n = chain.length, far = d + n * 2.15; P.v > .5 && (o.t0 = t);
          chain.forEach((r, i) => { const g = r.g.position, e = (i + 1) * 2.15; g.x += (P.x + ux * e - g.x) * Math.min(1, dt * 9); g.z += (P.z + uz * e - g.z) * Math.min(1, dt * 9); g.y = .14 + (P.v > .5 ? Math.abs(sin(t * 9 + i)) * .3 : 0); r.g.rotation.y = Math.atan2(-ux, -uz) * .55; r.g.rotation.z = -.16 * k; });
          o.g.rotation.z = -.16 * k + sin(t * 26) * .03 * k; o.g.position.y = o.y0 + .55 * k; rope.g.visible = true; rope.g.position.set(o.x + ux * 1.5, 1.35, o.z + uz * 1.5); rope.g.scale.set(Math.max(.1, far - 1.5), 1, 1); rope.g.rotation.y = -Math.atan2(uz, ux);
        } else rope.g.visible = false;
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const settle = r => { r.x = r.g.position.x; r.z = r.g.position.z; r.y0 = r.g.position.y; r.g.rotation.z = 0; r.g.rotation.x = 0; };
      const hop = async (r, x, z, b, ry = 0, arc = 1.6, ms = 700) => { settle(r); const q = at(x, z, b); r.g.rotation.y = Math.atan2(q.x - r.x, q.z - r.z); await r.move(q.x, 0, q.z, ms, arc); G.sfx('pop'); r.ry = ry; r.g.rotation.y = ry; };
      const puff = (x, y, z, c = '#ffffff', n = 7) => { for (let i = 0; i < n; i++) { const b = m.prop(p => p.ball(0, 0, 0, .55, c, { seg: 7 }), x, y, z, { shadow: false }), a = i * 2 * PI / n; Promise.all([b.move(x + cos(a) * 2.2, y + 1 + (i % 2), z + sin(a) * 1.4, 650), m.tween(650, u => b.g.scale.setScalar(1.05 - u))]).then(() => b.remove()).catch(() => {}); } };
      const hearts = (x, z) => { for (let i = 0; i < 4; i++) { const b = m.prop(heart, x + (i - 1.5) * .8, 2.4, z, { shadow: false }); b.move(x + (i - 1.5) * 1.3, 5.2 + (i % 2), z, 1500).then(() => b.remove()).catch(() => {}); } };
      // trạm có vật hoặc người đứng sau bệ; không cần nhãn vì hình đã rõ
      const behind = (f, q) => { const o = { ...q, y: 3 }; o.build = p => p.part(0, .1, -2.2, f, (g, t) => { const j = o.hop ? Math.abs(sin(t * 8)) * .7 : Math.abs(sin(t * 2.2 + (o.i || 0))) * .1; g.position.y = .1 + j; g.visible = !o.fly; }); return o; };
      // đồ vật trên bệ: lúc đọc tên thì bay lên đầu bé, để bé nhìn thấy thứ vừa chọn
      const thing = (k, ok, i) => { const o = { ok, k, y: 2.6 }; let h = 0; o.build = p => p.part(0, .2, 0, THING[k], (g, t) => { h += ((o.up ? 2.5 : 0) - h) * .2; g.position.y = .2 + h + Math.abs(sin(t * 2.3 + i)) * .2; g.rotation.y = sin(t * 1.3 + i) * .3; }); return o; }, named = o => { o.up = 1; return m.say(EN(NEED[o.k][0])); };
      const yard = at(2.6, 8.6), look = (dist, dx = -2.4) => ({ x: A.x + 2.6 + dx, z: A.z + 6.4, y: 2.2, dist, pitch: .46 });

      // ===== 1. Gà Mái Đỏ: ai giúp gà? Không ai cả, chỉ có con
      const GX = -7.6, GZ = 2.6, wet = L.need === 'can'; let plot = put(p => bed(p, wet), GX, GZ, { shadow: false }); const chick = put(hen, -3.3, 1.2, { ry: .25, s: 1.05 }), idle = ['dog', 'cat', 'duck'].map((k, i) => put(lazy(k), 2.6 + i * 3.1, 1.6, { ry: -.15 }));
      const shake = t => idle.forEach((r, i) => { r.g.rotation.y = -.15 + (r.no > t ? sin(t * 11 + i) * .4 : 0); }); C.W.ticks.add(shake); m.clean(() => C.W.ticks.delete(shake)); dance.push(chick);
      await m.go(at(0, 7), { icon: '🐔', r: 3 }); lock(); bum(at(-4.4, 9)); cam(.2, 3.4, 20); await stand(0, 7.6); cluck(); await m.say(T.help, '🐔'); idle.forEach(r => { r.no = C.now + 1.8; }); await m.say(T.not, '😎'); await m.nap(300);
      idle.forEach((r, i) => { settle(r); const q = at(19 + i * 2, 1.6 + i); r.move(q.x, 0, q.z, 1300 + i * 250, 1.4).then(() => { r.g.visible = false; }).catch(() => {}); });
      m.shot({ ...at(-2.2, 3.4), y: 2, yaw: 0, dist: 17, pitch: .44 }); open(); await m.go(at(-2.2, 4.8), { icon: '🌱', r: 1.9 }); lock();
      const odd = some(L.odd, L.n - 1); let first = true;
      await m.choose({ key: 'hen-' + L.need, skill: 'tv.be_gamai', label: `What does she need? (${L.need})`, at: yard, gap: L.n > 2 ? 5.4 : 6.4, shot: look(20, -2.8), options: [L.need, ...odd].map((k, i) => thing(k, k === L.need, i)),
        ask: async () => { if (first) { first = false; await m.say(NEED[L.need][1], '🐔'); } await m.say(T.she); }, explain: named, after: named });
      m.carry({ build: p => p.at(0, 0, 0, 0, THING[L.need], .8) }); m.shot({ ...at(-2.4, 4), y: 2, yaw: 0, dist: 17, pitch: .46 }); bum(at(1.6, 8)); await m.go(at(GX + 3.6, GZ + 2.2), { icon: wet ? '💧' : '🌱', r: 2 });

      // tưới (hoặc gieo): lúa đâu chẳng thấy, một củ cải phình to nhấc bổng cả chị gà
      lock(); m.carry(null); dance.length = 0; await stand(GX + 4, GZ + 2.2, -PI * .6); { const q = at(GX, GZ); const tool = m.prop(THING[L.need], P.x, 2.6, P.z, { shadow: false, ry: PI }); await tool.move(q.x + 1.4, 3, q.z + .3, 600, .6); await m.tween(300, u => { tool.g.rotation.z = (wet ? -.7 : .9) * u; });
        const bits = Array.from({ length: 12 }, (_, i) => { const b = m.prop(p => p.ball(0, 0, 0, .17, wet ? '#4db8f2' : '#ffcf4a', { seg: 6, sy: 1.4 }), q.x + (wet ? -.4 : .4), 3.2, q.z + .3, { shadow: false }); return m.nap(i * 80).then(() => { if (i % 3 === 0) note(900 + i * 40, .06, 'sine', .08); return b.move(q.x + cos(i * 2.4) * 1.7, 0, q.z + sin(i * 2.4) * 1.5, 420); }).then(() => b.remove()); }); await Promise.all(bits); tool.remove(); }
      const tn = put(turnip, GX, GZ, { sr: 1.6, y: -.2 }); tn.g.scale.setScalar(.15); plot.remove(); plot = put(p => bed(p, false), GX, GZ, { shadow: false }); settle(chick); const gq = at(GX, GZ); await chick.move(gq.x, 1.4, gq.z, 500, 1.2); chick.g.rotation.y = .3; cluck(); note(110, 1.1, 'sawtooth', .08, 330);
      await m.tween(1300, u => { const s = .15 + u + sin(u * PI * 3) * .06; tn.g.scale.setScalar(Math.min(1.15, s) - .15 * u); tn.g.position.y = -.1 + 1 * u; chick.g.position.y = 1.4 + 3 * u; }); G.sfx('star'); tn.y0 = tn.g.position.y; cluck(); chick.x = gq.x; chick.z = gq.z; chick.y0 = 4.4; await m.nap(500); await hop(chick, -1.4, 5.4, A, -1.2, 1.5);

      // ===== 2. nắm dây kéo thật: đi ra tới ngôi sao, cả đoàn kéo theo, củ cải nghiêng rồi bật lại
      const pull = async (say, win) => {
        lock(); bum(at(GX - 1, 9.6)); cam(.6, 4.4, 21.5, 2, .4); await stand(GX + 4.2, GZ + 1.7, -PI / 2); dance.length = 0; chain.forEach(settle); tn.y0 = tn.g.position.y; tn.x = gq.x; tn.z = gq.z; pulling = tn; C.san = at(0, 8); await m.nap(350); open(); heave(); await m.go(at(1.4, 5.6), { say, icon: '⭐', r: 1.9 }); lock(); heave(); await m.nap(500);
        if (win) return; pulling = null; boing(); const y1 = tn.g.position.y; tn.g.rotation.z = 0; chain.forEach(settle); await Promise.all([m.tween(600, u => { tn.g.position.y = y1 + (tn.y0 - y1) * u + Math.abs(sin(u * PI * 3)) * .35 * (1 - u); }), ...chain.map((r, i) => r.move(r.x - 1.2, 0, r.z, 420 + i * 60, 1.1))]);
      };
      chain.push(chick); await pull(T.pull); const ted = put(p => bear(p, 'teddy'), 13, 9, { s: 1 }); const hi = m.say(T.stuck, '🐔'); hi.catch(() => {}); await hop(ted, 4.4, 5, A, -.3, 1.6, 900); await hi;
      const gone = []; for (let i = 0; i < L.fam.length; i++) {
        const k = pick(L.fam[i]), rest = NEAR[k].filter(x => !gone.includes(x) && x !== k), set = [k, ...(L.n > 2 ? some(rest, 2) : some(rest, 1))]; gone.push(k); lock(); dance.length = 0; chain.forEach((r, j) => { settle(r); hop(r, ...[[-4.3, .9], [-4.5, 4.9], [-6.8, 6.6]][j % 3], A, .3).catch(() => {}); }); if (!i) hop(ted, -4.5, 4.9, A, .3).catch(() => {});
        let was = null; await m.choose({ key: 'fam-' + k, skill: 'en.be_giadinh', label: `Where is ${F[k][0]}?`, at: at(3.2, 9.6), gap: L.n > 2 ? 5.2 : 6, shot: { x: A.x + .6, z: A.z + 7, y: 2.2, dist: 20.5, pitch: .42 }, options: set.map((j, n) => behind(p => bear(p, j), { ok: j === k, k: j, i: n })), ask: () => m.say(where(k), '🧸'), explain: o => { o.hop = 1; return m.say(thats(o.k)); }, after: async o => { o.hop = 1; if (!i) await m.say(its(k), '🧸'); was = { x: P.x, z: P.z - 2.2 }; o.fly = 1; } });
        const w = m.prop(p => bear(p, k), was.x, 0, was.z); lock(); if (!i) chain.push(ted); chain.push(w); await pull(null, i === L.fam.length - 1);
      }

      // bụp! củ cải vọt lên trời, cả đoàn ngã ngửa, dưới hố là chuột nhắt
      pulling = null; chain.forEach(settle); G.sfx('win'); note(200, .8, 'triangle', .16, 1500); puff(gq.x, .6, gq.z, '#a8713f', 9); tn.x = gq.x; tn.z = gq.z; tn.y0 = tn.g.position.y; const sky = at(GX + 3, GZ - 6); m.shot({ ...at(-2, 3), y: 6, yaw: 0, dist: 25, pitch: .3 });
      const fly = Promise.all([tn.move(sky.x, 34, sky.z, 1500), m.tween(1500, u => { tn.g.rotation.z = -u * 9; })]); fly.catch(() => {}); await Promise.all(chain.map(async (r, i) => { await r.move(r.x + 1, 0, r.z, 380, 1.4); r.g.rotation.x = -1.1; r.g.position.y = .4; })); await fly; tn.g.visible = false;
      cam(GX + 2.4, GZ + 1, 13, 1.6, .4); const mou = put(p => { mate(p, 'mouse'); p.cone(0, 1.05, .75, .2, 1.1, '#fff8ea', { seg: 8, rz: PI / 2 }); }, GX, GZ, { y: -2.6, s: .9 }); await mou.move(gq.x, .1, gq.z, 600, 1.6); G.sfx('pop'); note(1400, .12, 'sine', .1, 1900); mou.y0 = .24; dance.push(mou); await m.say(T.mouse, '🐭'); chain.forEach(r => { r.g.rotation.x = 0; r.g.position.y = .14; });

      // ===== 3. lái xe đuổi theo, củ cải rơi trúng đâu, chỗ đó lộn xộn
      m.at = L.to; free(); tail.push(ted); settle(ted); tn.g.visible = true; tn.g.rotation.z = PI - .25; { const q = at(0, 1.2, V); tn.g.position.set(q.x, 2.6, q.z); settle(tn); tn.g.rotation.z = PI - .25; } await m.ride('buggy', { say: T.ride }); await m.go(L.to, { icon: '🥬' }); const car = P.car; m.unride(); lock(); if (car) { const a = car.x, b = car.z, q = at(12.6, 13.6, V); await m.tween(700, u => { car.x = a + (q.x - a) * u; car.z = b + (q.z - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.4, car.z); }); }
      tail.length = 0; hop(ted, -10.2, 9.4, V, .5).catch(() => {}); [chick, mou, ...chain].forEach(r => { if (r !== ted) r.g.visible = false; }); chain.length = 0; dance.length = 0;
      const list = [...L.silly, ...some(L.real, L.nr)], row = list.length === 3 ? [[-7, 6.4], [0, 7.2], [7, 6.4]] : [[-8.4, 6.8], [-2.9, 6], [2.9, 6], [8.4, 6.8]], real = []; let asked = false, nth = 0;
      const spotOf = {}, item = k => { const o = { ok: !!S[k].silly, k, y: 3, build: p => { SHOW[k].a(p); p.part(0, 0, 0, () => {}, g => { spotOf[k] = g.parent.position; }); } }; return o; }, keep = (k, f, o, s) => { const r = m.prop(f, spotOf[k].x, 0, spotOf[k].z, { s }); real.push(r); return r; };
      await m.collect({ key: 'silly-' + list.join('-'), skill: 'kn.be_thatdua', label: 'Real or silly?', items: list.map(item), spots: row.map(a => at(...a, V)), shot: { ...at(0, 6.6, V), y: 2, yaw: 0, dist: 21.5, pitch: .46 }, ask: async () => { if (!asked && lv === 1) { asked = true; await m.say(T.silly, '🧸'); } await m.say(T.find, '🧸'); },
        explain: async o => { const a = spotOf[o.k], sd = a.x > V.x + 2 ? -1 : 1, w = stand(a.x + sd * 2.6 - V.x, a.z + 1.2 - V.z, sd > 0 ? -PI / 2 : PI / 2, V); w.catch(() => {}); await m.say([EN(S[o.k].yes), S[o.k].vi], '🧸'); await w; keep(o.k, SHOW[o.k].a, o); },
        found: async o => { nth++; const x = spotOf[o.k].x, z = spotOf[o.k].z, sd = x > V.x + 2 ? -1 : 1, old = m.prop(SHOW[o.k].a, x, 0, z); m.shot({ x: x + sd * .8, z: z + .6, y: 1.9, yaw: 0, dist: 12.5, pitch: .36 }); bum({ x: x + sd * 5, z: z + 3 }); const w = stand(x + sd * 3 - V.x, z + 1.4 - V.z, sd > 0 ? -PI / 2 : PI / 2, V); w.catch(() => {}); await m.say(EN(S[o.k].no), '🧸'); await w; puff(x, 1.2, z); note(500, .3, 'sine', .14, 1100); old.remove(); const r = keep(o.k, SHOW[o.k].b, o, .01); await m.tween(450, u => r.g.scale.setScalar(.01 + .99 * u)); await m.say(EN(S[o.k].yes), '🧸'); bum(null); m.shot({ ...at(0, 6.6, V), y: 2, yaw: 0, dist: 21.5, pitch: .46 }); } });

      // ===== 4. có bạn cần Teddy: con dẫn Teddy tới đúng chỗ
      lock(); const kk = pick(L.kind), Q = K[kk], bad = some(['cake', 'bed'], L.nk), tq = at(11, .4, V); tn.move(tq.x, 2.46, tq.z, 900, 2.4).then(boing).catch(() => {});
      real.forEach((r, i) => { settle(r); r.move(r.x + (r.x < V.x ? -9 : 9), 0, r.z + 9, 1100, 2.5).then(() => r.remove()).catch(() => {}); }); await hop(ted, -2.8, 9.6, V, .4); cam(0, 6, 20, 2, .44, V); open(); await m.go(at(-1.2, 11.2, V), { icon: '🧸', r: 2 }); lock(); hop(ted, -2.6, 11.4, V, PI).catch(() => {});
      const trouble = o => ({ ...o, y: 3, build: p => { p.at(0, 0, -2.3, 0, o.ok ? HURT[kk].a : { cake, bed: cot }[o.k]); p.part(0, 0, 0, () => {}, g => { o.pos = g.parent.position; }); } }); let said = false; const opts = [{ ok: true, k: kk }, ...bad.map(k => ({ ok: false, k }))].map(o => { const t = trouble(o); t.src = o; return t; });
      let friend = null; const extra = []; const by = async (x, z, ry) => { settle(ted); ted.g.rotation.y = Math.atan2(x - ted.x, z - ted.z); await ted.move(x, 0, z, 750, 1.4); ted.g.rotation.y = ry; };
      await m.choose({ key: 'kind-' + kk, skill: 'kn.be_banbe', label: Q[3], gap: bad.length > 1 ? 6.8 : 8, shot: { y: 2.1, dist: 20, pitch: .42 }, options: opts, ask: async () => { if (!said) { said = true; await m.say(EN(Q[1]), FACE[Q[0]]); } await m.say(T.what); },
        explain: async o => { const q = o.src.pos; await by(q.x + (o.k === 'cake' ? 1.7 : 0), q.z - (o.k === 'cake' ? 2 : 2.2), o.k === 'cake' ? -PI / 2 : 0); if (o.k === 'bed') { ted.g.position.y = 1.3; ted.g.position.z -= .9; ted.g.rotation.x = -1.35; ted.g.position.z += 1.9; } await m.say([EN(NO[o.k][0]), NO[o.k][1]]); ted.g.rotation.x = 0; await hop(ted, -2.6, 11.4, V, PI); },
        after: async o => { const q = o.src.pos, x = q.x, z = q.z - 2.3, sd = kk === 'slide' || x > V.x ? -1 : 1; m.shot({ x: x + sd * .6, z: z + 1, y: 1.8, yaw: 0, dist: 12.5, pitch: .34 }); bum({ x: x + sd * 6, z: z + 5 }); const w = stand(x - sd * (kk === 'slide' ? 4.4 : 3) - V.x, z + 3 - V.z, sd > 0 ? 2.4 : -2.4, V); w.catch(() => {});
          await (kk === 'slide' ? by(x - 2.7, z + 1.7, 1.1) : by(x + sd * 1.9, z + .5, -sd * 1.1)); await w; await m.say(EN(Q[2]), '🧸'); } });
      // chỗ vừa giúp: bạn đứng dậy, vui trở lại
      { const o = opts.find(a => a.ok), q = o.src.pos, x = q.x, z = q.z - 2.3, sd = kk === 'slide' || x > V.x ? -1 : 1; lock(); m.shot({ x: x + sd * .6, z: z + 1, y: 1.8, yaw: 0, dist: 12.5, pitch: .34 }); friend = m.prop(p => mate(p, Q[0]), kk === 'slide' ? x - .25 : x, kk === 'slide' ? 1.65 : 0, z);
        if (kk === 'slide') { extra.push(m.prop(slide, x + .5, 0, z)); await m.nap(350); note(1100, .7, 'sine', .12, 420); await friend.move(x + 2.5, .14, z + .2, 800); } if (kk === 'gift') { const b = m.prop(gift, x + .85, 0, z + .5, { shadow: false }); extra.push(b); await b.move(ted.g.position.x - sd * .3, 0, z + 2, 600, 1.6); } if (kk === 'toy') { const b = m.prop(ball, ted.g.position.x, 2, ted.g.position.z, { s: .75, shadow: false }); extra.push(b); await b.move(x - sd * .4, 0, z + 1.4, 600, 1.4); } if (kk === 'tower') for (let i = 0; i < 4; i++) { const b = m.prop(p => block(p, 0, 0, 0, BC[i]), x + (i - 1.5) * .9 - sd, 0, z + 1.8, { s: 1.1, shadow: false }); extra.push(b); await b.move(x - sd * 2, i * .94, z + .4, 380, 1); note(392 * 1.2 ** i, .12, 'triangle', .12); }
        hearts(x, z); G.sfx('star'); friend.y0 = .14; settle(ted); dance.push(friend, ted); await m.nap(1500); dance.length = 0; settle(friend); settle(ted); }

      // ===== 5. đội củ cải về cho gà, bỏ vào lò: phù… ra ổ bánh khổng lồ
      cam(0, 5, 21, 2.4, .42, V); await stand(0, 6.6, 0, V); tn.g.rotation.z = 0; settle(tn); const top = m.prop(turnip, tn.x, 2.6, tn.z, { shadow: false }); tn.remove(); await Promise.all([top.move(P.x, 4, P.z, 800, 2.5), m.tween(800, u => top.g.scale.setScalar(1 - .45 * u))]); top.remove(); m.carry({ build: p => p.at(0, 1.3, 0, 0, turnip, .55) }); boing(); await m.nap(300);
      plot.remove(); extra.forEach(b => b.remove()); chick.g.visible = mou.g.visible = true; { const q = at(-3.2, 2.2); chick.g.position.set(q.x, .14, q.z); settle(chick); chick.ry = -.2; const u = at(-.4, 2.6); mou.g.position.set(u.x, .14, u.z); settle(mou); mou.ry = -.3; dance.push(chick, mou); } const ov = put(p => p.at(0, 0, 0, 0, oven, 1.6), GX, 1.6, { sr: 1.8 }); m.at = 'library';
      tail.push(ted, friend); free(); await m.go(at(GX + 1, 6.2), { icon: '🍞', r: 2.6 }); tail.length = 0; lock(); bum(at(-11.4, 9.4)); cam(-3.4, 4, 17, 2.4, .4); m.carry(null); const ow = at(GX, 1.6), drop = m.prop(turnip, P.x, 3.6, P.z, { s: .55, shadow: false }); await Promise.all([drop.move(ow.x, 1.6, ow.z + 1, 800, 2.5), m.tween(800, u => drop.g.scale.setScalar(.55 - .35 * u))]); drop.remove(); G.sfx('pop');
      const chug = t => { ov.g.rotation.z = sin(t * 30) * .05; ov.g.scale.set(1 + sin(t * 9) * .06, 1 - sin(t * 9) * .06, 1); }; C.W.ticks.add(chug); m.clean(() => C.W.ticks.delete(chug)); note(90, 1.2, 'sawtooth', .07, 160); await m.nap(1200); C.W.ticks.delete(chug); ov.g.rotation.z = 0; ov.g.scale.setScalar(1);
      const cake2 = m.prop(loaf, ow.x, 1.5, ow.z + 1, { sr: 1.8 }), tb = put(p => { p.cyl(0, 0, 0, .5, 1, WOOD2, { seg: 10 }); p.cyl(0, .95, 0, 3, .2, WOOD, { seg: 24 }); p.cyl(0, 1.14, 0, 2.7, .04, '#fff6e0', { seg: 24 }); }, 6.4, 2.4, { sr: 2.2 }), cq = at(6.4, 2.4); boing(); puff(ow.x, 3, ow.z + 1); cam(0, 4.4, 21.5, 2.4, .4);
      await Promise.all([cake2.move(cq.x, 1.2, cq.z, 1100, 6), m.tween(1100, u => cake2.g.scale.setScalar(.3 + .8 * u))]); G.sfx('win'); hop(ted, 9.4, 7.2, A, -.3).catch(() => {}); hop(friend, 11.4, 8, A, -.3).catch(() => {});
      const crew = async () => { const pts = [[3.2, 5], [6.4, 6.2], [9.6, 5]]; idle.forEach(r => r.remove()); const g = ['dog', 'cat', 'duck'].map((k, i) => { const r = put(p => { mate(p, k); p.at(0, 1.05, .85, 0, q => plate(q, 0), .8); }, 15, 4 + i * 1.4, { s: .9 }); return hop(r, ...pts[i], A, -.15, 1.6, 900).then(() => r); }); const all = await Promise.all(g); dance.push(...all); return all; };
      if (L.plates) { const o2 = some(['can', 'seed', 'bed'], 2); await stand(0, 9.6); await m.choose({ key: 'hen-plates', skill: 'tv.be_gamai', label: 'What do they need? (plates)', at: at(-1.4, 10), gap: 5.4, shot: { x: A.x, z: A.z + 6.2, y: 2.2, dist: 21, pitch: .46 }, options: ['plates', ...o2].map((k, i) => thing(k, k === 'plates', i)), ask: () => m.say(T.they, '🐔'), explain: named, after: named }); lock(); cam(0, 4.4, 21.5, 2.4, .4); }
      const crewIn = crew(); crewIn.catch(() => {}); await m.say(L.plates ? T.sorry : T.will, '🐶'); await crewIn;

      // kết: cả nhà gấu đứng chụp hình với con
      dance.length = 0; settle(chick); hop(chick, -9.2, 4.8, A, .4).catch(() => {}); hop(mou, 6.4, 2.4, A, 0).then(() => mou.move(mou.x, 3.4, mou.z, 500, 1)).catch(() => {}); hop(friend, -6.4, 6.2, A, .3).catch(() => {}); ov.remove(); chain.length = 0;
      const spot = { daddy: [-4.6, .9], mummy: [-1.7, .9], grandma: [1.1, .9], grandpa: [-7.4, 1.6], brother: [-5.4, 3.6], sister: [-2.9, 3.6], baby: [-.4, 3.4] }; const clan = Object.keys(spot).map((k, i) => { const q = at(...spot[k]), r = m.prop(p => bear(p, k), q.x, 12, q.z); m.nap(i * 110).then(() => r.move(q.x, 0, q.z, 600)).then(() => { G.sfx('pop'); }).catch(() => {}); return r; }); hop(ted, 1.9, 3.8, A, -.1).catch(() => {});
      bum(at(1.6, 7.2)); cam(-.4, 4, 19.5, 2.4, .36); open(); await m.go(at(-1.2, 6.8), { icon: '📷', r: 1.8 }); lock(); await stand(-1.2, 7, 0); await m.nap(500); await m.say(T.fam, '🧸'); const fl = G.el('div', '', ''); fl.style.cssText = 'position:absolute;inset:0;background:#fff;z-index:30;pointer-events:none;transition:opacity .7s'; C.el.appendChild(fl); m.clean(() => fl.remove()); requestAnimationFrame(() => { fl.style.opacity = 0; }); note(2200, .06, 'square', .08); [...clan, ted].forEach(r => { settle(r); r.y0 = .14; }); dance.push(...clan, ted); P.anim = 'cheer'; hearts(A.x - 1.5, A.z + 1); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(1200);
    },
    lines: () => [...Object.values(T), 'Củ cải lên rồi! Cả nhà cùng làm nên mới nhổ được đấy.', ...Object.keys(F).flatMap(k => [where(k), its(k), ...thats(k)]), ...Object.values(NEED).flatMap(x => [EN(x[0]), ...x.slice(1)]), ...Object.values(S).flatMap(x => [...(x.no ? [EN(x.no)] : []), EN(x.yes), ...(x.silly ? [] : [x.vi])]), ...Object.values(K).flatMap(x => [EN(x[1]), EN(x[2])]), ...Object.values(NO).flatMap(x => [EN(x[0]), x[1]])] });
})();


// Nhiệm vụ "Bác sĩ nhí và Bù Xù khổng lồ" (g_cothe), thay q_giacquan, q_giongkhac, q_vesinh, q_nghekh.
// Bác sĩ Bông Gòn may một bạn bông khổng lồ tóc bù xù. Bum là bác sĩ nhí, chăm bạn từ đầu tới chân:
// Hồi 1 (năm giác quan): đi bộ trên khuôn mặt khổng lồ nằm giữa sân, gắn mắt mũi tai lưỡi (mức 1), mang tiếng, mùi, vị tới đúng chỗ (mức 2), gỡ tay bạn kẹt trong hộp bí mật bằng hai manh mối (mức 3).
// Hồi 2 (đuổi vi khuẩn): chạy trên bàn tay khổng lồ dưới kính lúp, chà bọt, xả nước; tự rửa đủ bước; che miệng khi ho (mức 1); tìm chỗ sót và thử hạt tiêu.
// Hồi 3 (giống và khác): tìm bạn đeo kính, làm tóc cho giống bạn (rồi tóc bật tung lại), chụp ảnh từ thấp đến cao, tìm hai bạn sinh đôi.
// Hồi 4 (nghề dùng khoa học): Bù Xù ngồi nóc xe cứu thương sang Công Viên, tìm người giúp, xây trụ cầu cho bạn qua suối… và bạn nhảy ùm xuống làm đệm nhún.
(function () {
  const G = window.G, C = G.CITY, W = C.W, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', TRANG = '#ffffff', FACE = '🧶';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), bg = p => { p.catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'kh.connguoi': 'Con người giống và khác nhau', 'kh.suckhoe': 'Giữ sạch, giữ khoẻ', 'kh.nghe': 'Nghề nào dùng khoa học' });

  // ---------- câu của bốn trò cũ, giữ nguyên từng chữ
  const A = {      // giác quan
    face: 'Con gắn mắt, mũi, lưỡi và tai vào đúng chỗ nhé.', f_mat: 'Mắt ở phía trên mũi.', f_mui: 'Mũi ở giữa khuôn mặt.', f_luoi: 'Lưỡi ở trong miệng, dưới mũi.', f_tai: 'Tai ở hai bên đầu.',
    sense: 'Mình dùng giác quan nào? Con thả vào đúng rổ nhé.', cut: 'Vật nào không đúng, con chạy tới bỏ ra nhé.', keep: 'Vật này đúng cả hai manh mối, mình giữ lại.',
  };
  const SE = { mat: ['Mắt để nhìn.', 'Màu và hình thì mình nhìn bằng mắt.'], tai: ['Tai để nghe.', 'Tiếng kêu thì mình nghe bằng tai.'], mui: ['Mũi để ngửi.', 'Mùi thơm thì mình ngửi bằng mũi.'], luoi: ['Lưỡi để nếm.', 'Vị ngọt, vị chua thì mình nếm bằng lưỡi.'], tay: ['Da trên bàn tay để sờ.', 'Mềm hay lạnh thì mình sờ bằng tay.'] };
  const FEEL = { trong: ['Tiếng trống', 'tai'], chim: ['Tiếng chim hót', 'tai'], hoa: ['Mùi hoa hồng', 'mui'], quy: ['Mùi bánh nướng', 'mui'], kem: ['Vị kem ngọt', 'luoi'], chanh: ['Vị chanh chua', 'luoi'], cauvong: ['Màu của cầu vồng', 'mat'], sao: ['Hình ngôi sao', 'mat'], meo: ['Lông mèo mềm', 'tay'], dalanh: ['Đá lạnh buốt', 'tay'] };
  const OD = { da: 'Hòn đá cứng và sờ thấy nhám.', goi: 'Cái gối mềm và có màu xanh.', gau: 'Gấu bông mềm và có màu nâu.', bot: 'Miếng bọt biển mềm, bóp vào là lõm.', go: 'Khúc gỗ cứng, vỏ nâu và nhám.', thia: 'Cái thìa cứng, trơn và sáng bóng.', coc: 'Cốc nhựa cứng và trơn.', bi: 'Viên bi trơn và tròn như quả bóng.', chuong: 'Cái chuông cứng và kêu leng keng.', dua: 'Quả dứa ăn được, vỏ nhám.' };
  const CASES = [
    { a: 'gau', c: ['Nó mềm.', 'Nó màu nâu.'], no: ['goi', 'go', 'thia', 'bi'] }, { a: 'chuong', c: ['Nó cứng.', 'Nó kêu leng keng.'], no: ['da', 'goi', 'gau', 'bot'] },
    { a: 'bi', c: ['Nó trơn.', 'Nó tròn như quả bóng.'], no: ['da', 'thia', 'coc', 'go'] }, { a: 'dua', c: ['Nó nhám.', 'Mình ăn được nó.'], no: ['da', 'go', 'bi', 'coc'] },
  ];
  const V = {      // vệ sinh
    lensOk: 'Vi khuẩn nhỏ xíu, phải có kính mới thấy.', rinse: 'Khi có đủ bọt, con chạm vòi nước.', long: 'Lòng tay vẫn còn vi khuẩn.', ke: 'Kẽ ngón vẫn còn vi khuẩn.', mong: 'Đầu móng vẫn còn vi khuẩn.', nuoc: 'Bọt vẫn còn trên tay. Con xả nước nhé.', bye: 'Vi khuẩn trôi hết rồi!',
    pep: 'Mình coi hạt tiêu là vi khuẩn nhé.', pepAsk: 'Con làm sao cho hạt tiêu chạy ra xa?', pepNo: 'Ngón tay chưa có xà phòng, hạt tiêu đứng yên.', pepOk: 'Có xà phòng, hạt tiêu chạy ra xa!',
    xep: 'Con rửa tay cho bạn đủ các bước, tới lúc khô nhé.', dry: 'Tay chưa ướt thì khó có bọt.', noSoap: 'Chưa có xà phòng thì chưa sạch được.', wipe: 'Tay chưa rửa xong, con chưa lau vội.', cha: 'Chà hai tay.', lau: 'Lau khô.',
    sotAsk: 'Con tìm hết chỗ chưa có bọt nhé.', sotNo: 'Chỗ này có bọt rồi.', sotOk: 'Móng tay và kẽ ngón hay bị quên lắm.',
    ho: 'Khi ho, con che miệng thế nào cho sạch?', hoNo: 'Không che thì vi khuẩn bay sang bạn.', hoOk: 'Con ho vào khuỷu tay nhé.',
  }, WASH = EN('Wash your hands!');
  const K = {      // giống và khác
    dai: 'Bạn này tóc dài thẳng.', ngan: 'Bạn này tóc ngắn.', xoan: 'Bạn này tóc xoăn.', tapit: 'Con chạm từng nút để đổi.', eH: 'Kiểu tóc chưa giống.', eK: 'Con nhìn lại mắt bạn, có kính không?', eA: 'Màu áo chưa giống.', like: 'Giống quá! Bạn thích lắm!',
    glasses: 'Con tìm mọi bạn đeo kính nhé.', both: 'Con tìm bạn tóc xoăn và đeo kính nhé.', noGl: 'Bạn này không đeo kính mà.', noCurl: 'Tóc bạn này không xoăn.', tall: 'Con xếp các bạn từ thấp đến cao nhé.', line: 'Con so đỉnh đầu các bạn với vạch.', low: 'Vẫn còn bạn thấp hơn bạn này.', grow: 'Mỗi người cao lên một cách khác nhau.', quy: 'Mỗi người một khác, và ai cũng đáng quý!',
  };
  const J = {      // nghề: [là ai, điều nghề này biết, đồ dùng]
    bacsi: ['bác sĩ', 'Bác sĩ hiểu cơ thể người.', 'nhiệt kế'], nongdan: ['bác nông dân', 'Bác nông dân biết cây cần gì để lớn.', 'bình tưới'], phihanh: ['phi hành gia', 'Phi hành gia hiểu về bầu trời, không gian.', 'tên lửa'],
    daubep: ['đầu bếp', 'Đầu bếp biết đồ ăn đổi khi gặp nóng.', 'cái nồi'], kysu: ['kỹ sư', 'Kỹ sư biết vật nào cứng, vật nào chắc.', 'cây thước'], cuuhoa: ['lính cứu hoả', 'Lính cứu hoả biết nước làm lửa tắt.', 'vòi nước'],
  }, la = x => `Đây là ${x}.`;
  const N = {
    who: 'Ai xây cây cầu chắc chắn?', build: 'Con đặt trụ cho cầu thật chắc nhé.', how: 'Chạm vào chỗ dưới cầu để đặt trụ.', gap: 'Chỗ này dài quá, không có trụ đỡ.', waste: 'Mình dùng nhiều trụ quá. Con bớt đi nhé.', even: 'Trụ cách đều nhau thì cầu chắc.', ok: 'Cầu chắc rồi! Xe qua được!',
    steps: 'Nhà khoa học làm việc thế nào? Con xếp nhé.', s0: 'Đầu tiên, mình đặt câu hỏi.', s1: 'Rồi mình đoán.', s2: 'Tiếp theo, mình làm thử.', s3: 'Cuối cùng, mình xem kết quả.', not: 'Bước này chưa tới lượt.', every: 'Đúng rồi, nghề nào cũng dùng khoa học!', end: 'Lớn lên con muốn làm nghề gì nào?',
  };
  // ---------- câu mới
  const T = {
    viec: 'Con làm bác sĩ nhí giúp bác nhé?', thay: 'Oa! Tớ nhìn thấy cậu rồi!', liem: 'Ơ, bạn ấy liếm con kìa!', bun: 'Tớ sờ thử vũng bùn rồi. Vui ghê!', mang: 'Con mang tới đúng chỗ trên người bạn nhé.', xoa: 'Con mang xà phòng đi khắp bàn tay để tạo bọt.',
    kinh: 'Tớ có kính mới! Ai đeo kính giống tớ?', giong: 'Bù Xù muốn giống bạn này. Con giúp nhé.', cu: 'Nhưng tớ thích tóc bù xù của cậu cơ!', anh: 'Cả nhóm chụp ảnh chung nào!',
    ra: 'Phụt! Tay tớ ra được rồi!', cua: 'Đồ này là của hai bạn sinh đôi.', sot: 'Bù Xù tự rửa tay, mà chưa kỹ.', noc: 'Chỉ bạn bông mới được ngồi trên nóc xe thôi!', suoi: 'Cầu qua suối hỏng rồi! Mình tới giúp nhé.', do: 'Con mang đồ nghề tới đúng người nhé.',
    khu: 'Khụ khụ! Tớ bị ho rồi!', van: 'Hai bạn giống nhau, nhưng vân tay vẫn khác.', nhung: 'Con chưa chạm ngón tay xuống nước.',
    luot: 'Tới lượt tớ! Tớ nhẹ như bông mà!', um: 'Ùm! Suối nông thôi, tớ làm phao bông nhé!', nhun: 'Các bạn lên bụng tớ nhún đi!', end: 'Cám ơn bác sĩ nhí! Bù Xù khoẻ mạnh rồi!',
  };
  const story = (h, s, lv) => [lv === 3 ? `${h} ơi, Bù Xù kẹt tay trong hộp bí mật rồi!` : lv === 2 ? `${h} ơi, Bù Xù chưa biết dùng mắt, mũi, tai!` : `${h} ơi, bác may bạn Bù Xù mà quên may mặt!`, T.viec], end = () => [T.end, N.end];

  // ================= HÌNH =================
  const DA = ['#ffdcb8', '#eab68a', '#a86b43'], HC = ['#3a2a3c', '#8a4d25', '#e39a34'], AO = { tim: '#a98bff', do: '#ff6b7d', xanh: '#4aa8ff', vang: '#ffcf3f' }, AOS = ['do', 'xanh', 'vang'], TOC = ['dai', 'ngan', 'xoan'], CAM = '#ff7f32';
  // cái đầu bán kính R, tâm ở gốc, mặt hướng nam. f: { h kiểu tóc, hc màu tóc, k kính, s màu da }
  function dau(p, f, R, to) {
    const gong = !f.da && f.s ? TRANG : '#e0245e', da = f.da || DA[f.s || 0], c = f.hc === 'cam' ? CAM : HC[f.hc || 0], sg = to ? 20 : 14, n = to ? 12 : 8;
    p.ball(0, 0, 0, R, da, { seg: sg, sy: .95 });
    if (f.h === 'bu') { p.ball(0, .2 * R, -.2 * R, 1.05 * R, c, { seg: 14 }); for (let i = 0; i < 26; i++) { const a = -.35 + (i % 13) / 12 * (PI + .7), b = i < 13 ? .1 : -.5, d = R * (i % 2 ? .92 : 1.02); p.cone(cos(a) * d * .82, sin(a) * d * .82 + .1 * R, b * R, .3 * R, (.62 + (i * 7 % 5) * .1) * R, i % 3 ? c : '#ffa24d', { seg: 6, rz: a - PI / 2 }); } }
    else {
      p.ball(0, .16 * R, -.16 * R, 1.07 * R, c, { seg: sg, sy: .98 });
      if (f.h === 'dai') { p.ball(0, -.62 * R, -.5 * R, .98 * R, c, { seg: n + 2, sy: 1.25, sz: .5 }); for (const s of [-1, 1]) p.ball(s * .93 * R, -.55 * R, .02, .3 * R, c, { seg: n, sy: 3.4 }); }
      if (f.h === 'xoan') { for (let i = 0; i < 11; i++) { const a = -.45 + i / 10 * (PI + .9); p.ball(cos(a) * 1.12 * R, sin(a) * 1.08 * R + .06 * R, -.12 * R, .34 * R, c, { seg: n }); } for (let i = 0; i < 5; i++) p.ball((i - 2) * .33 * R, (.86 - Math.abs(i - 2) * .1) * R, .5 * R, .27 * R, c, { seg: n }); }
    }
    if (f.h !== 'dai') for (const s of [-1, 1]) p.ball(s * 1.02 * R, -.08 * R, .1 * R, .22 * R, da, { seg: n, sz: .6, sy: 1.2 });
    for (const s of [-1, 1]) {
      if (to) { p.ball(s * .36 * R, .14 * R, .8 * R, .27 * R, TRANG, { seg: 12, sz: .6 }); p.ball(s * .34 * R, .12 * R, .95 * R, .14 * R, INK, { seg: 10, sz: .5 }); p.ball(s * .34 * R + .05 * R, .18 * R, 1.01 * R, .045 * R, TRANG, { seg: 6 }); }
      else { p.ball(s * .34 * R, .08 * R, .92 * R, .12 * R, INK, { seg: 8 }); p.ball(s * .34 * R + .03, .12 * R, 1.02 * R, .04 * R, TRANG, { seg: 5 }); }
      p.ball(s * .62 * R, -.24 * R, .74 * R, .15 * R, '#ff9fb2', { seg: 8, sz: .5 });
      if (f.k) { p.ring(s * .37 * R, .12 * R, 1.08 * R, .3 * R, .065 * R, gong, { seg: to ? 22 : 14 }); p.box(s * .85 * R, .08 * R, .72 * R, .4 * R, .1 * R, .1 * R, gong, { ry: s * 1.05 }); }
    }
    if (f.k) p.box(0, .1 * R, 1.08 * R, .2 * R, .09 * R, .08 * R, gong);
    p.ball(0, -.14 * R, R, (to ? .17 : .1) * R, '#ff9a76', { seg: n });
    if (to) { p.ball(0, -.48 * R, .8 * R, .34 * R, '#8a2f45', { seg: 12, sy: .6, sz: .45 }); p.ball(0, -.6 * R, .9 * R, .19 * R, '#ff7f9a', { seg: 9, sy: .75, sz: .6 }); }
    else for (let i = -2; i <= 2; i++) p.ball(i * .1 * R, (-.42 + i * i * .025) * R, .9 * R, .045 * R, '#a8434f', { seg: 5 });
  }
  // bạn nhỏ, chân ở gốc, cao chừng 2.6. mu: vẽ mũ, đồ nghề
  const ban = (p, f, k = 1, mu) => p.at(0, 0, 0, 0, q => {
    const ao = f.mau || AO[f.a || 'do']; for (const s of [-1, 1]) { q.cyl(s * .22, 0, 0, .17, .6, f.quan || '#4b5d8c', { seg: 7 }); q.ball(s * .22, .1, .1, .22, '#6b4a35', { seg: 7, sy: .6, sz: 1.4 }); if (f.che && s > 0) continue; q.ball(s * .56, .98, .06, .17, ao, { seg: 7, sy: 2, rz: s * .45 }); q.ball(s * .7, .68, .1, .16, DA[f.s || 0], { seg: 7 }); }
    q.cyl(0, .48, 0, .54, .95, ao, { r2: .36, seg: 12 }); q.at(0, 1.95, 0, 0, r => { dau(r, f, .68); if (mu) mu(r); }); if (f.them) f.them(q);
  }, k);
  // khi ho: che bằng khuỷu tay (cánh tay gập ngang miệng), hoặc không che nên vi khuẩn bay ra
  const HO = {
    khuyu: (p, f) => ban(p, { ...f, che: true, them: q => { const doan = (a, b) => { for (let i = 0; i <= 7; i++) q.ball(a[0] + (b[0] - a[0]) * i / 7, a[1] + (b[1] - a[1]) * i / 7, a[2] + (b[2] - a[2]) * i / 7, .2, AO[f.a], { seg: 8 }); }; doan([.5, 1.15, .1], [.5, 1.52, .82]); doan([.5, 1.52, .82], [-.42, 1.6, .82]); q.ball(-.62, 1.62, .74, .18, DA[f.s], { seg: 8 }); } }, 1.25),
    ho: (p, f) => { ban(p, { ...f, them: q => q.ball(0, 1.64, .6, .2, '#8a2f45', { seg: 10, sz: .5 }) }, 1.25); [[1.15, 1.75, .9], [1.85, 2.45, .6], [2, 1.35, .8]].forEach(([x, y, z], i) => { const c = VK[i]; p.ball(x, y, z, .34, c, { seg: 10 }); for (let j = 0; j < 8; j++) p.ball(x + cos(j * .785) * .36, y + sin(j * .785) * .36, z, .08, c, { seg: 5 }); for (const k of [-1, 1]) { p.ball(x + k * .12, y + .07, z + .28, .1, TRANG, { seg: 7 }); p.ball(x + k * .11, y + .07, z + .36, .05, INK, { seg: 5 }); } }); for (const [x, y, z] of [[.5, 2.1, 1], [.8, 2.4, .9], [1.4, 2.15, .9]]) p.ball(x, y, z, .08, '#6fd0ff', { seg: 6 }); },
  };
  const nguoi = o => ({ h: one(TOC), hc: one([0, 1, 2]), k: false, a: one(AOS), s: one([0, 1, 2]), ...o });

  // ---- Bù Xù khổng lồ: thân và đầu là hai vật, cập nhật mỗi hình nên đứng, ngồi nóc xe, bay đều được
  const than = f => p => {
    const c = AO[f.a]; for (const s of [-1, 1]) { p.ball(s * .85, .55, .1, .8, c, { seg: 12 }); p.ball(s * .85, .3, .65, .62, '#ffe9c9', { seg: 10, sy: .6 }); }
    p.ball(0, 2.05, 0, 1.75, c, { seg: 18 }); p.ball(0, 1.95, .72, 1.2, '#fff1d8', { seg: 14, sz: .95 });
    for (let i = 0; i < 4; i++) p.box(0, 1.35 + i * .36, 1.85 - Math.abs(i - 1.4) * .07, .42, .08, .08, '#c98a5a', { rz: i % 2 ? .35 : -.35 });
    p.box(-1.1, 2.3, 1.25, .75, .75, .1, '#ffd23f', { ry: -.72, rz: .2 }); p.ball(1.15, 1.35, 1.12, .24, '#ff6f91', { seg: 9 });
    for (const s of [-1, 1]) p.part(s * 1.5, 2.9, .1, q => { q.ball(s * .55, -.65, .1, .5, c, { seg: 10, sy: 1.9, rz: s * .7 }); q.ball(s * 1.12, -1.3, .2, .56, '#ffe9c9', { seg: 10 }); }, (g, t) => { g.rotation.z = f.vui ? s * (1.7 + sin(t * 9 + s) * .3) : f.om ? -s * .5 : sin(t * 1.7) * .07 * s; g.rotation.x = f.om ? -.75 : 0; });
  };
  function buXu(m, x, z, f = {}) {
    const b = { x, y: 0, z, yaw: 0, s: 1, rz: 0, rx: 0, f: { h: 'bu', hc: 'cam', da: '#ffdcb8', a: 'tim', k: false, ...f } }; let body = null, head = null;
    b.ve = () => { if (body) { body.remove(); head.remove(); } body = m.prop(than(b.f), x, 0, z, { sr: 2 }); head = m.prop(p => dau(p, b.f, 1.5, true), x, 5, z, { shadow: false }); dat(C.now || 0); };
    const dat = t => { if (!body) return; const q = body.g, h = head.g, s = b.s, w = b.f.vui ? Math.abs(sin(t * 6)) * .35 : 0, y = b.y + .14 + w; q.rotation.set(b.rx, b.yaw, b.rz); q.position.set(b.x, y, b.z); q.scale.setScalar(s); const v = q.up.clone().set(0, 4.75 * s, .1 * s).applyEuler(q.rotation); h.position.set(b.x + v.x, y + v.y, b.z + v.z); h.rotation.set(b.rx + sin(t * 1.9) * .04, b.yaw, b.rz + sin(t * 1.4) * .07); h.scale.setScalar(s * (b.ds || 1)); };
    b.toi = (o, ms = 700, cung = 0) => { const a = {}; for (const k in o) a[k] = b[k]; const y0 = b.y, y1 = o.y == null ? b.y : o.y; return m.tween(ms, u => { for (const k in o) b[k] = a[k] + (o[k] - a[k]) * u; b.y = y0 + (y1 - y0) * u + sin(u * PI) * cung; }); };
    b.go = () => { W.ticks.delete(dat); if (body) { body.remove(); head.remove(); body = null; } };
    b.ve(); W.ticks.add(dat); m.clean(() => W.ticks.delete(dat)); return b;
  }

  // ---- khuôn mặt khổng lồ nằm trên sân: gốc giữa mặt, trán ở phía bắc
  const matNen = p => {
    for (let i = 0; i < 17; i++) { const a = -.12 + i / 16 * (PI + .24), r = i % 2 ? 6.1 : 5.6; p.ball(cos(a) * r * .97, .04, -sin(a) * r * .86, 1.75, i % 3 ? CAM : '#ffa24d', { seg: 9, sy: .1, sz: .42, ry: a }); }
    p.disc(0, 0, 5.4, INK, .15, { seg: 40 }); p.disc(0, 0, 5.2, '#ffdcb8', .2, { seg: 40 }); for (const s of [-1, 1]) p.disc(s * 3.5, 1.3, .85, '#ffb3b8', .23); for (let i = 0; i < 5; i++) p.ball((i - 2) * 1.15, .05, -4.3 + Math.abs(i - 2) * .3, 1.25, i % 2 ? CAM : '#ffa24d', { seg: 9, sy: .18, sz: .55, ry: PI / 2 + (i - 2) * -.2 });
  };
  const CHO = { mat: [[-1.65, -2.3], [1.65, -2.3]], mui: [[0, .3]], luoi: [[0, 3.55]], tai: [[-6, .2], [6, .2]], tay: [[-9.2, 5.2]] };
  const BOPHAN = {
    mat: p => { p.ball(0, .1, 0, 1.2, INK, { seg: 16, sy: .22 }); p.ball(0, .16, 0, 1.08, TRANG, { seg: 16, sy: .28 }); p.ball(0, .38, .1, .56, '#6a4a2f', { seg: 12, sy: .3 }); p.ball(0, .46, .1, .34, INK, { seg: 10, sy: .4 }); p.ball(.2, .56, -.12, .14, TRANG, { seg: 7 }); },
    mui: p => { p.ball(0, .15, 0, .95, '#ff9a76', { seg: 14, sy: .7, sz: 1.1 }); for (const s of [-1, 1]) { p.ball(s * .72, .12, .38, .46, '#ff9a76', { seg: 10, sy: .75 }); p.ball(s * .42, .38, .82, .2, INK, { seg: 8 }); } },
    luoi: p => { p.ball(0, .1, 0, 1.9, INK, { seg: 18, sy: .1, sz: .66 }); p.ball(0, .14, 0, 1.75, '#8a2f45', { seg: 18, sy: .13, sz: .62 }); p.ball(0, .24, .55, .98, '#ff7f9a', { seg: 12, sy: .28, sz: .95 }); p.box(0, .48, .6, .1, .05, 1.1, '#d4506e'); },
    tai: p => { p.ball(0, .1, 0, 1.15, INK, { seg: 14, sy: .22, sz: 1.45 }); p.ball(0, .16, 0, 1.02, '#ffc99a', { seg: 14, sy: .3, sz: 1.45 }); p.ball(0, .34, 0, .6, '#ff9a8a', { seg: 11, sy: .3, sz: 1.5 }); },
    tay: p => p.at(0, .22, 0, 0, q => banTay(q), .36),
  };
  const lo = { mat: p => khau(p, 0, 0, 1.1, 1.1), mui: p => khau(p, 0, 0, .95, .95), luoi: p => khau(p, 0, 0, 1.65, 1.05), tai: p => khau(p, 0, 0, 1, 1.45) };
  function khau(p, x, z, a, b) { p.ball(x, .1, z, a, '#e9b98d', { seg: 14, sy: .1, sz: b / a }); for (let i = 0; i < 12; i++) p.ball(x + cos(i * PI / 6) * a, .16, z + sin(i * PI / 6) * b, .13, i % 2 ? '#b06a3c' : TRANG, { seg: 6 }); }

  // ---- bàn tay khổng lồ, lòng bàn tay ngửa lên, gốc ở giữa
  const NGON = [[-3.1, -.6, -4.4, -3.6, 1.75], [-1.15, -1, -1.75, -5.4, 1.75], [.95, -1, 1.05, -5.9, 1.75], [3, -.6, 3.75, -4.5, 1.75], [3.1, 2.3, 6.3, .1, 1.9]], VUNG = { long: [[-1.7, 1.3], [1.6, 1.7], [-.2, 3.6]], ke: [[-2.25, -1.9], [-.1, -2.1], [2.15, -1.9]], mong: [[-4.4, -3.6], [-1.75, -5.4], [1.05, -5.9], [3.75, -4.5], [6.3, .1]] };
  function banTay(p, tay = AO.tim) {
    const nhong = (x1, z1, x2, z2, w, c, y) => { const L = hyp(x2 - x1, z2 - z1), ry = -Math.atan2(z2 - z1, x2 - x1); p.slab((x1 + x2) / 2, (z1 + z2) / 2, L, w, c, y, { ry }); p.disc(x1, z1, w / 2, c, y, { seg: 18 }); p.disc(x2, z2, w / 2, c, y, { seg: 18 }); };
    for (const [k, c, y] of [[.36, INK, .15], [0, '#ffdcb8', .21]]) { nhong(0, 4, 0, 7.4, 4.2 + k, c, y); nhong(-1.25, 1.6, 1.25, 1.6, 6.4 + k, c, y + .004); NGON.forEach(g => nhong(g[0], g[1], g[2], g[3], g[4] + k, c, y + .008)); }
    p.slab(0, 7.6, 5.2, 1.7, INK, .24); p.slab(0, 7.6, 4.9, 1.4, tay, .28); p.disc(0, 2.4, 1.5, '#ffc9a4', .235); NGON.forEach(g => p.disc(g[2], g[3], .5, '#ffc2ad', .235));
  }
  const kinhLup = p => { p.disc(0, 0, 8, '#c9ecff', .12, { seg: 44 }); p.ring(0, .16, 0, 8.1, .32, '#ffb930', { rx: PI / 2, seg: 44 }); p.box(-7.7, 0, 7.6, 5, .4, .9, '#c9603f', { ry: .75 }); };
  const VK = ['#8ddb4a', '#c58bff', '#ff9d5c', '#5fd0d8', '#ff8fc0'];
  const vk = (i, s = 1) => p => p.part(0, 0, 0, r => r.at(0, 0, 0, 0, q => { const c = VK[i % 5]; q.ball(0, .72, 0, .62, c, { seg: 12, sy: i % 2 ? .85 : 1 }); for (let j = 0; j < 9; j++) { const a = j * .698; q.ball(cos(a) * .66, .72 + sin(a) * .62, 0, .13, c, { seg: 6 }); } for (const k of [-1, 1]) { q.ball(k * .23, .86, .5, .2, TRANG, { seg: 9 }); q.ball(k * .2, .86, .66, .1, INK, { seg: 7 }); q.ball(k * .25, .1, .12, .17, c, { seg: 6 }); } for (let j = -2; j <= 2; j++) q.ball(j * .09, .5 + j * j * .025, .57, .05, INK, { seg: 5 }); }, s), (g, t) => { g.rotation.z = sin(t * 6 + i) * .16; g.position.y = Math.abs(sin(t * 4 + i * 1.3)) * .22; g.rotation.y = sin(t * 2 + i) * .3; });
  const botXP = (k = 1) => p => { [[0, .4, 0, .72], [.68, .32, .2, .5], [-.65, .34, .15, .54], [.2, .3, .7, .46], [-.25, .32, -.62, .5], [.35, .9, 0, .38], [-.35, .85, .1, .32]].forEach(([x, y, z, r], i) => p.ball(x * k, y * k, z * k, r * k, i % 3 ? TRANG : '#dff3ff', { seg: 9 })); };
  const xaPhong = p => { p.soft(0, .1, 0, 1.7, .75, 1.1, '#ff8fc0', { b: .25 }); p.soft(0, .78, 0, 1.1, .1, .6, '#ffc3de', { b: .04 }); for (const [x, y, z, r] of [[.7, .95, .2, .24], [.45, 1.15, -.1, .17], [-.75, .9, .1, .2]]) p.ball(x, y, z, r, TRANG, { seg: 8 }); };
  const voi = p => { p.cyl(0, 0, 0, .75, .25, '#7f8ea3', { seg: 14 }); p.cyl(0, .2, 0, .3, 2.2, '#c3d0de', { seg: 12 }); p.cyl(0, 2.2, 0, .28, 1.1, '#c3d0de', { seg: 12, rx: PI / 2 }); p.ball(0, 2.25, 0, .4, '#c3d0de', { seg: 12 }); p.cyl(0, 1.75, 1.05, .27, .55, '#c3d0de', { seg: 12 }); p.cyl(0, .15, 1.05, .2, 1.65, '#4db8f5', { seg: 10 }); p.box(0, 2.6, 0, 1.2, .2, .24, '#ff5d5d'); p.box(0, 2.6, 0, .24, .2, 1.2, '#ff5d5d'); };
  const banChai = p => { p.soft(0, .85, 0, 2, .45, .9, '#4aa8ff', { b: .2 }); for (let i = 0; i < 6; i++) for (const z of [-.25, .25]) p.cyl(-.75 + i * .3, .3, z, .12, .6, '#fff3d6', { seg: 6 }); p.ring(0, 1.3, 0, .5, .13, '#2f7fd0', { seg: 14 }); };
  const khan = p => { for (const s of [-1, 1]) p.cyl(s * 1, 0, 0, .1, 2.6, '#c98a4b', { seg: 7 }); p.cyl(-1.1, 2.5, 0, .09, 2.2, '#c98a4b', { seg: 7, rz: -PI / 2 }); p.box(0, .75, .1, 1.7, 1.85, .16, '#ffe27a'); p.box(0, 1, .2, 1.7, .22, .04, '#ff8fab'); p.box(0, 1.4, .2, 1.7, .12, .04, '#ff8fab'); };
  const giot = p => { p.ball(0, .3, 0, .36, '#4db8f5', { seg: 9 }); p.cone(0, .48, 0, .28, .5, '#4db8f5', { seg: 9 }); };
  const bun = p => { p.disc(0, 0, .62, '#9c6b45', .27, { seg: 18 }); for (let i = 0; i < 8; i++) { const a = i * .785 + .3, d = i % 2 ? .62 : .8; p.disc(cos(a) * d, sin(a) * d, i % 2 ? .24 : .15, '#9c6b45', .27, { seg: 10 }); } p.disc(-.12, -.1, .3, '#b98458', .29, { seg: 12 }); for (const [x, z] of [[1.08, .3], [-1, .55], [.2, -1.1]]) p.disc(x, z, .1, '#9c6b45', .27, { seg: 8 }); };

  // ---- đồ vật cầm tay, cao chừng 1.6
  const ngoi = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 1.2566; p.cone(x + cos(a) * r * .35, y + sin(a) * r * .35, z, r * .42, r * .95, c, { seg: 4, rz: a - PI / 2 }); } p.ball(x, y, z, r * .5, c, { seg: 10, sz: .75 }); };
  const VAT = {
    trong: p => { p.cyl(0, .1, 0, .8, 1, '#ff5d5d', { seg: 18 }); for (const y of [.05, 1]) p.cyl(0, y, 0, .87, .16, '#ffd23f', { seg: 18 }); p.cyl(0, 1.14, 0, .76, .06, '#fff6e2', { seg: 18 }); for (const s of [-1, 1]) { p.cyl(s * .55, 1.3, .1, .07, 1, '#c98a4b', { seg: 6, rz: s * 1.1 }); p.ball(s * .1 + s * .4, 1.32, .1, .15, '#c98a4b', { seg: 7 }); } },
    chim: p => { p.ball(0, .65, 0, .6, '#4aa8ff', { seg: 12, sz: 1.15 }); p.ball(0, .55, .3, .45, '#fff1d8', { seg: 10 }); p.ball(0, 1.35, .25, .44, '#4aa8ff', { seg: 12 }); p.cone(0, 1.32, .62, .15, .42, '#ff9f43', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .2, 1.45, .58, .08, INK, { seg: 7 }); p.ball(s * .58, .75, -.05, .3, '#2f7fd0', { seg: 8, sz: 1.6, sy: .9 }); } p.box(0, .6, -.95, .4, .1, .7, '#2f7fd0', { rx: .3 }); },
    hoa: p => { p.cyl(0, 0, 0, .08, 1.3, '#4aa84e', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .35, .6, 0, .34, '#5cc54a', { seg: 8, sy: .3, sz: .6, rz: s * .5 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .36, 1.42, sin(i * 1.047) * .36, .34, '#ff3f66', { seg: 9 }); p.ball(0, 1.62, 0, .36, '#ff7a94', { seg: 9 }); },
    quy: p => { p.cyl(0, .8, -.12, .85, .24, '#d9964f', { seg: 20, rx: PI / 2 }); for (const [x, y] of [[-.35, .35], [.35, .4], [0, -.05], [-.42, -.35], [.4, -.35], [.05, .55]]) p.ball(x, .8 + y, .14, .13, '#5b3322', { seg: 7 }); },
    kem: p => { p.cone(0, 1, 0, .42, 1, '#e0a458', { seg: 12, rx: PI }); p.ball(0, 1.2, 0, .5, '#ff9fc4', { seg: 12 }); p.ball(0, 1.7, 0, .4, '#fff3d6', { seg: 12 }); p.ball(0, 2.1, 0, .14, '#ff3f4f', { seg: 8 }); },
    chanh: p => { p.ball(0, .7, 0, .7, '#ffe03f', { seg: 14, sy: .85, sz: .85 }); for (const s of [-1, 1]) p.ball(s * .68, .7, 0, .2, '#ffd21f', { seg: 8 }); p.ball(.3, 1.35, 0, .3, '#5cc54a', { seg: 8, sy: .3, sz: .6, rz: .4 }); },
    cauvong: p => { ['#ff4d4d', '#ff9f2f', '#ffe03f', '#4fc24a', '#3f9cff', '#9a5ae8'].forEach((c, i) => { for (let j = 0; j <= 12; j++) { const a = j / 12 * PI, r = 1.15 - i * .13; p.ball(cos(a) * r, .3 + sin(a) * r, 0, .1, c, { seg: 5 }); } }); for (const s of [-1, 1]) for (const k of [-.2, .2]) p.ball(s * .85 + k, .25, .1, .28, TRANG, { seg: 8 }); },
    sao: p => ngoi(p, 0, .95, 0, 1, '#ffd23f'),
    meo: p => { p.ball(0, .5, -.1, .58, '#ffb04d', { seg: 12, sz: 1.2 }); p.ball(0, 1.2, .3, .52, '#ffb04d', { seg: 12 }); for (const s of [-1, 1]) { p.cone(s * .32, 1.55, .25, .2, .42, '#ffb04d', { seg: 5 }); p.ball(s * .2, 1.27, .76, .08, INK, { seg: 7 }); p.ball(s * .3, .12, .4, .18, '#fff1d8', { seg: 7 }); } p.ball(0, 1.12, .8, .08, '#ff6f8a', { seg: 6 }); p.ball(.55, .8, -.6, .14, '#ffb04d', { seg: 7, sy: 3, rz: -.4 }); },
    dalanh: p => { p.soft(0, .05, 0, 1.25, 1.2, 1.25, '#a9e4ff', { b: .16, top: '#e8f9ff' }); p.box(-.3, .8, .64, .16, .3, .02, TRANG); p.soft(.8, 0, .4, .7, .65, .7, '#c4eeff', { b: .1 }); },
    da: p => { p.ball(0, .55, 0, .85, '#a19bab', { seg: 7, sy: .75 }); p.ball(.45, .45, .25, .55, '#8d8798', { seg: 6 }); p.ball(-.4, .9, .1, .35, '#b5afbf', { seg: 6 }); },
    goi: p => { p.soft(0, .1, 0, 1.9, .8, 1.3, '#8fb8ff', { b: .36 }); for (const s of [-1, 1]) for (const k of [-1, 1]) p.ball(s * .9, .5, k * .58, .17, '#5f92ea', { seg: 7 }); },
    gau: p => { p.ball(0, .6, 0, .6, '#a8693c', { seg: 12 }); p.ball(0, .6, .35, .38, '#f3d6b0', { seg: 10, sz: .7 }); p.ball(0, 1.45, 0, .52, '#a8693c', { seg: 12 }); p.ball(0, 1.34, .42, .22, '#f3d6b0', { seg: 9 }); p.ball(0, 1.42, .62, .08, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .4, 1.86, 0, .2, '#a8693c', { seg: 8 }); p.ball(s * .19, 1.56, .47, .07, INK, { seg: 6 }); p.ball(s * .58, .8, .15, .2, '#a8693c', { seg: 8, sy: 1.5, rz: s * .6 }); p.ball(s * .36, .16, .4, .24, '#a8693c', { seg: 8 }); } },
    bot: p => { p.soft(0, .1, 0, 1.8, .8, 1.1, '#ffd94a', { b: .2 }); for (const [x, y, z] of [[-.55, .55, .55], [0, .35, .56], [.5, .6, .55], [.2, .7, .54], [-.3, .9, .1], [.4, .9, -.2], [-.6, .9, -.25]]) p.ball(x, y, z, .12, '#d99c14', { seg: 7 }); },
    go: p => { p.cyl(-1, .55, 0, .52, 2, '#8a5a34', { seg: 12, rz: -PI / 2 }); for (const s of [-1, 1]) { p.cyl(s * 1.01 - .02, .55, 0, .46, .05, '#e8c08a', { seg: 12, rz: -PI / 2 }); p.cyl(s * 1.04 - .02, .55, 0, .22, .05, '#c98f55', { seg: 10, rz: -PI / 2 }); } p.cyl(.3, .9, 0, .16, .5, '#8a5a34', { seg: 7 }); },
    thia: p => { p.ball(0, 1.5, 0, .5, '#c9d4e2', { seg: 12, sz: .3, sy: 1.3 }); p.ball(0, 1.52, .1, .36, '#eef4fb', { seg: 10, sz: .25, sy: 1.3 }); p.cyl(0, 0, 0, .13, 1.1, '#c9d4e2', { seg: 8 }); },
    coc: p => { p.cyl(0, .05, 0, .55, 1.4, '#38c5b5', { seg: 16, r2: .72 }); p.cyl(0, 1.38, 0, .76, .12, '#7ce8dc', { seg: 16 }); p.cyl(0, 1.46, 0, .62, .05, '#1c7f76', { seg: 16 }); p.ring(.82, .75, 0, .32, .1, '#38c5b5', { seg: 12 }); },
    bi: p => { p.ball(0, .75, 0, .75, '#3f8fff', { seg: 18 }); p.ball(.1, .8, .25, .56, '#ffd23f', { seg: 12, sy: 1.02, sz: .95, rz: .5 }); p.ball(-.25, 1.1, .5, .16, TRANG, { seg: 8 }); },
    chuong: p => { p.cyl(0, .35, 0, .85, .9, '#ffc52e', { seg: 16, r2: .45 }); p.ball(0, 1.22, 0, .46, '#ffc52e', { seg: 12 }); p.cyl(0, .25, 0, .95, .15, '#e89f12', { seg: 16 }); p.ball(0, .2, 0, .24, '#b9721a', { seg: 9 }); p.ring(0, 1.8, 0, .2, .07, '#e89f12', { seg: 10 }); },
    dua: p => { p.ball(0, .75, 0, .62, '#f0a92e', { seg: 12, sy: 1.25 }); for (let i = 0; i < 18; i++) { const a = i * 2.4, y = .2 + i * .065, r = .6 * Math.sqrt(Math.max(.1, 1 - ((y - .75) / .8) ** 2)); p.cone(cos(a) * r, y, sin(a) * r, .1, .16, '#b9721a', { seg: 4 }); } for (let i = 0; i < 6; i++) p.cone(cos(i * 1.05) * .15, 1.4, sin(i * 1.05) * .15, .14, .8, '#4aa84e', { seg: 5, rz: -cos(i * 1.05) * .4, rx: sin(i * 1.05) * .4 }); },
  };
  const hopBiMat = p => { p.soft(0, 0, 0, 3, 2.3, 2.2, '#3aa6a0', { b: .16 }); p.box(0, 0, 0, .5, 2.34, 2.26, '#ffd23f'); p.sign(0, .45, 1.17, '?', { w: 1.35, h: 1.35, bg: '#2f8a85', fg: '#ffd23f', board: false }); };

  // ---- nghề: mũ và đồ nghề
  const MU = {
    bacsi: r => { r.cyl(0, .3, 0, .68, .2, TRANG, { seg: 14 }); r.box(0, .27, .68, .3, .1, .05, '#ff3d5e'); r.box(0, .17, .68, .1, .3, .05, '#ff3d5e'); },
    nongdan: r => { r.cyl(0, .32, 0, 1.15, .1, '#f0cf7a', { seg: 16 }); r.ball(0, .4, 0, .6, '#f0cf7a', { seg: 12, sy: .7 }); r.ring(0, .45, 0, .6, .06, '#ff5d5d', { rx: PI / 2, seg: 14 }); },
    phihanh: r => { for (const a of range(14)) { const u = a / 14 * 2 * PI; r.ball(cos(u) * .86, sin(u) * .86, .2, .19, TRANG, { seg: 7 }); } r.ball(0, .05, -.25, .92, TRANG, { seg: 14 }); r.ball(.8, .75, 0, .15, '#ff5d5d', { seg: 7 }); },
    daubep: r => { r.cyl(0, .35, 0, .5, .45, TRANG, { seg: 12 }); for (let i = 0; i < 5; i++) r.ball(cos(i * 1.257) * .34, 1, sin(i * 1.257) * .34, .36, TRANG, { seg: 9 }); },
    kysu: r => { r.ball(0, .25, 0, .78, '#ffd23f', { seg: 14, sy: .75 }); r.cyl(0, .25, 0, .92, .09, '#ffd23f', { seg: 16 }); r.box(0, .3, 0, .2, .56, 1.5, '#ffb800'); },
    cuuhoa: r => { r.ball(0, .25, 0, .78, '#f0344b', { seg: 14, sy: .75 }); r.cyl(0, .23, -.12, .98, .1, '#f0344b', { seg: 16 }); r.box(0, .36, .72, .34, .4, .08, '#ffd23f'); },
  };
  const LAO = { bacsi: { mau: TRANG, quan: '#7fd8be', them: q => { for (let i = 0; i <= 8; i++) q.ball(cos(PI * i / 8) * .3, 1.3 - sin(PI * i / 8) * .4, .42, .05, '#4a6fc4', { seg: 5 }); } }, nongdan: { mau: '#7ec46a', quan: '#5a7fc4' }, phihanh: { mau: '#f1f5fb', quan: '#f1f5fb', them: q => q.box(0, .85, .46, .5, .35, .1, '#4aa8ff') }, daubep: { mau: TRANG, quan: '#3b3550', them: q => q.box(0, 1.25, .38, .5, .16, .12, '#ff5d5d') }, kysu: { mau: '#ff8a2e', quan: '#4b5d8c', them: q => { for (const s of [-1, 1]) q.box(s * .22, .6, .47, .12, .8, .05, '#ffe03f', { rx: -.18 }); } }, cuuhoa: { mau: '#c92a3f', quan: '#3b3550', them: q => q.box(0, .7, .47, .95, .13, .08, '#ffe03f') } };
  const tho = (j, i = 0) => p => ban(p, { h: 'ngan', hc: i % 3, s: i % 3, k: false, ...LAO[j] }, 1.12, MU[j]);
  const DO = {
    bacsi: p => { p.cyl(0, .3, 0, .2, 1.9, TRANG, { seg: 10 }); p.ball(0, .3, 0, .38, '#ff3d5e', { seg: 11 }); p.cyl(0, .4, .12, .11, 1.2, '#ff3d5e', { seg: 8 }); for (let i = 0; i < 4; i++) p.box(.1, 1 + i * .28, .19, .18, .05, .03, INK); p.ball(0, 2.2, 0, .2, TRANG, { seg: 9 }); },
    nongdan: p => { p.cyl(0, .1, 0, .65, 1.1, '#38b48a', { seg: 14, r2: .55 }); p.cyl(.45, .5, 0, .13, 1.2, '#38b48a', { seg: 8, rz: -.85 }); p.cyl(1.35, 1.2, 0, .14, .25, '#7ce8c0', { seg: 10, r2: .34, rz: -.85 }); p.ring(-.55, .85, 0, .42, .09, '#2b8f6c', { seg: 14 }); },
    phihanh: p => { p.cyl(0, .5, 0, .48, 1.2, TRANG, { seg: 14 }); p.cone(0, 1.7, 0, .48, .8, '#ff4d5e', { seg: 14 }); p.ball(0, 1.25, .42, .2, '#4aa8ff', { seg: 10, sz: .5 }); for (const s of [-1, 1]) p.box(s * .55, .3, 0, .4, .7, .12, '#ff4d5e', { rz: s * -.2 }); p.cone(0, .5, 0, .3, .5, '#ff9f2f', { seg: 9, rx: PI }); },
    daubep: p => { p.cyl(0, .1, 0, .85, .9, '#8794a6', { seg: 18 }); p.cyl(0, .98, 0, .92, .1, '#c3ccd8', { seg: 18 }); p.ball(0, 1.1, 0, .16, INK, { seg: 8 }); for (const s of [-1, 1]) p.box(s * 1, .65, 0, .4, .14, .3, INK); },
    kysu: p => { p.box(0, .15, 0, .55, 2.3, .16, '#ffd23f'); for (let i = 0; i < 9; i++) p.box(-.14 + (i % 2 ? -.04 : 0), .35 + i * .24, .09, i % 2 ? .16 : .26, .05, .03, INK); },
    cuuhoa: p => { for (let i = 0; i < 3; i++) p.ring(0, .2 + i * .22, 0, .7, .13, '#f0344b', { rx: PI / 2, seg: 18 }); p.cyl(.5, .7, .2, .16, 1, '#f0344b', { seg: 9, rz: -.5 }); p.cyl(1, 1.5, .2, .14, .5, '#ffd23f', { seg: 9, r2: .26, rz: -.5 }); },
  };
  // bốn bước làm khoa học
  const BUOC = [
    p => { for (let i = 0; i <= 14; i++) { const a = PI * .95 - i / 14 * PI * 1.42; p.ball(cos(a) * .52, 1.95 + sin(a) * .52, 0, .2, '#ff5d86', { seg: 8 }); } p.ball(0, 1.18, 0, .2, '#ff5d86', { seg: 8 }); p.ball(0, .98, 0, .2, '#ff5d86', { seg: 8 }); p.ball(0, .42, 0, .25, '#ff5d86', { seg: 9 }); },
    p => { for (const [x, y, r] of [[0, 1.85, .72], [.72, 1.75, .5], [-.72, 1.75, .5], [.35, 2.25, .5], [-.35, 2.2, .5]]) p.ball(x, y, 0, r, TRANG, { seg: 11 }); p.ball(-.45, .95, 0, .24, TRANG, { seg: 8 }); p.ball(-.7, .5, 0, .16, TRANG, { seg: 7 }); p.ball(0, 1.95, .68, .3, '#ffd23f', { seg: 10 }); p.cyl(0, 1.5, .68, .15, .2, '#8794a6', { seg: 8 }); },
    p => { p.cyl(0, .2, 0, .85, 1.05, '#7fe0a0', { seg: 16, r2: .3 }); p.cyl(0, 1.2, 0, .28, .75, '#dff6ff', { seg: 12 }); p.cyl(0, 1.9, 0, .37, .1, '#a9d8f5', { seg: 12 }); for (const [x, y, r] of [[-.3, .7, .12], [.2, .5, .14], [.05, .95, .1], [.15, 2.2, .18], [-.15, 2.55, .14]]) p.ball(x, y, y < 1.5 ? .6 - y * .25 : 0, r, '#fff9c4', { seg: 7 }); },
    p => { p.cyl(0, 1.75, -.06, .78, .1, '#c9ecff', { seg: 20, rx: PI / 2 }); p.ring(0, 1.75, 0, .82, .14, '#ffb930', { seg: 22 }); p.cyl(-.6, 1.1, 0, .16, 1.1, '#c9603f', { seg: 9, rx: PI, rz: -.55 }); ngoi(p, 0, 1.75, .12, .5, '#ff9f2f'); },
  ];
  const xeTai = p => { p.soft(-.5, .45, 0, 2, 1.15, 1.5, '#ff5d5d', { b: .15 }); p.soft(1.05, .45, 0, 1, 1.35, 1.45, '#ffd23f', { b: .2 }); p.box(1.38, 1.05, 0, .36, .5, 1.2, '#bfeaff'); for (const x of [-.95, .95]) for (const s of [-1, 1]) { p.cyl(x, .38, s * .75 - .1, .38, .2, INK, { rx: PI / 2, seg: 12 }); } for (const [x, z] of [[-.9, .2], [-.3, -.2], [.1, .25]]) p.ball(x, 1.65, z, .36, '#a19bab', { seg: 7 }); };

  // ================= CÂU CHUYỆN =================
  async function steps(m, lv) {
    const B = C.blocks.hospital, bx = B.x, bz = B.z, Q = C.blocks.park, qx = Q.x, qz = Q.z, P = C.player, GZ = bz - 2.9, SAN = { x: qx, z: qz + 10.8 }, who = m.d.giver;
    const free = () => { C.san = null; m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { C.san = hyp(P.x - bx, P.z - bz) < 26 ? { x: bx, z: bz + 3 } : { x: qx, z: qz + 6 }; if (!P.frozen) C.freeze(true); };
    const no = async (vat, ms = 500) => { const g = vat.g, s = g.scale.x; await m.tween(ms, u => g.scale.setScalar(s * Math.max(.02, u < .75 ? u * 1.5 : 1.125 - (u - .75) * .5))); g.scale.setScalar(s); };
    let bu = null;
    // khung cất món bị chọn nhầm lần hai: đặt lại một vật y hệt ở chỗ đó để cảnh vẫn đúng với lời giảng
    const thayCho = (l, ve) => { const c = [...l].sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0]; return m.prop(ve, c.x, 0, c.z, { shadow: false }); };

    // ---------- HỒI 1: năm giác quan
    if (lv < 3) {
      const fx = bx, fz = bz + 7, mat = m.prop(matNen, fx, .12, fz, { shadow: false }), dang = {}, gan = (k, big) => { dang[k] = CHO[k].map(([x, z]) => m.prop(BOPHAN[k], fx + x, .2, fz + z, { shadow: false })); return big ? Promise.all(dang[k].map(d => no(d))) : null; };
      hold(); C.noCar = true; C.san = { x: bx, z: bz + 8 }; C.pal.spot = { x: bx + 9.6, z: bz + 13.2 }; m.shot({ x: fx, z: fz + .6, y: .6, yaw: 0, dist: 23, pitch: .84 }); await m.walk(bx + 1.6, bz + 13.6);
      const nho = again => W.pads.forEach(s => { if (s.o.bp) s.r = { mat: 2, mui: 2.1, luoi: 1.9 }[s.o.id] || 2.5; });      // chỗ gắn sát nhau nên vòng chạm nhỏ lại
      const bins = ks => ks.flatMap(k => CHO[k].map(([x, z]) => ({ id: k, bp: true, pad: false, at: { x: fx + x, z: fz + z }, build: lv === 1 ? p => p.at(0, .12, 0, 0, lo[k]) : p => p.at(0, .1, 0, 0, BOPHAN[k]) })));
      if (lv === 1) await m.sort({ key: 'ghep-mat', label: 'Gắn mắt, mũi, lưỡi, tai lên khuôn mặt', bins: bins(['mat', 'mui', 'luoi', 'tai']), items: ['mat', 'mui', 'luoi', 'tai'].map(k => ({ bin: k, build: p => { if (k === 'mat') for (const s of [-1, 1]) p.at(s * .95, .2, 0, 0, BOPHAN.mat, .74); else p.at(0, .2, 0, 0, BOPHAN[k], .66); } })), ask: () => { nho(); return m.say(A.face); }, explain: it => A['f_' + it.bin], placed: async it => { G.sfx('pop'); await Promise.all([gan(it.bin, true), m.say(SE[it.bin][0])]); await m.walk(bx + .6, bz + 12.9); } });
      else {
        const ids = some(Object.keys(SE), 3), its = ids.flatMap((id, i) => some(Object.keys(FEEL).filter(k => FEEL[k][1] === id), i < 2 ? 2 : 1)); ['mat', 'mui', 'luoi', 'tai'].filter(k => !ids.includes(k)).forEach(k => gan(k));
        await m.sort({ key: 'xep-giac-quan', label: 'Mang tiếng, mùi, vị, màu tới đúng giác quan', bins: bins(ids), items: its.map(k => ({ k, bin: FEEL[k][1], build: p => p.at(0, .1, 0, 0, VAT[k], 1.15) })), ask: () => { nho(); return m.say(T.mang); }, show: it => m.say(FEEL[it.k][0]), explain: (it, b) => [SE[b.id][0], SE[it.bin][1]], brief: it => SE[it.bin][1],
          placed: async it => { const [x, z] = CHO[it.bin].slice(-1)[0], v = m.prop(VAT[it.k], P.x, 2.6, P.z, { shadow: false }), ss = W.pads.filter(s => s.o.id === it.bin); await v.move(fx + x, .5, fz + z, 420, 1.4); G.sfx('pop'); await m.tween(700, u => { const k = 1 + sin(u * PI * 3) * .13; ss.forEach(s => s.pad.g.scale.setScalar(k)); v.g.scale.setScalar(Math.max(.02, 1 - u)); }); v.remove(); await m.walk(bx + .6, bz + 12.9); } });
        ids.forEach(k => gan(k));
      }
      // mặt bay lên, cả thân bung ra
      hold(); C.pal.spot = { x: bx + 5.2, z: bz + 8.4 }; m.shot({ x: bx, z: bz + 1, y: 2.9, yaw: 0, dist: 17.5, pitch: .3 }); bg(m.walk(bx - .2, bz + 5.2)); const cum = [mat, ...Object.values(dang).flat()], p0 = cum.map(o => [o.g.position.x - fx, o.g.position.y, o.g.position.z - fz]);
      G.sfx('star'); await m.tween(1100, u => { const k = 1 - .72 * u, a = u * PI / 2; cum.forEach((o, i) => { const [x, y, z] = p0[i]; o.g.scale.setScalar(k); o.g.rotation.x = a; o.g.position.set(fx + x * k, u * 4.9 + (y * cos(a) - z * sin(a)) * k, fz + (GZ - fz) * u + (z * cos(a) + y * sin(a)) * k); }); }); cum.forEach(o => o.remove());
      bu = buXu(m, bx, GZ); bu.s = .3; G.sfx('win'); await bu.toi({ s: 1 }, 600, 1); bu.f.vui = true; await m.say(T.thay, FACE); bu.f.vui = false;
      if (lv === 1) { m.shot({ x: bx, z: bz - .6, y: 2.9, yaw: 1.05, dist: 12.5, pitch: .16 }); await m.walk(bx, bz + 1.6); P.yaw = PI; const luoi = m.prop(p => p.part(0, 3.75, 0, q => { q.box(0, -.1, .9, .8, .22, 2, '#ff7f9a'); q.ball(0, 0, 1.9, .42, '#ff7f9a', { seg: 10, sy: .4 }); }, (g, t) => { g.rotation.x = .62 + sin(t * 9) * .2; }), bx, 0, bz + .1, { shadow: false }); luoi.g.visible = false; await bu.toi({ rx: .34 }, 400); luoi.g.visible = true; G.sfx('pop'); await m.nap(500); const n = bg(m.say(T.liem)); await m.nap(900); P.anim = 'cheer'; await n; P.anim = 'idle'; luoi.remove(); await bu.toi({ rx: 0 }, 350); }
    } else {
      const ca = one(CASES), giu = []; hold(); bu = buXu(m, bx, GZ, { om: true }); const hop = m.prop(hopBiMat, bx, 1, GZ + 2.6, { shadow: false }), lac = t => { hop.g.rotation.z = sin(t * 5) * .05; bu.rz = sin(t * 5 + .5) * .03; }; W.ticks.add(lac); m.clean(() => W.ticks.delete(lac));
      const sp = G.shuffle([[-8.6, 5.4], [-4.4, 6.6], [0, 7.4], [4.4, 6.6], [8.6, 5.4]]).map(([x, z]) => ({ x: bx + x, z: bz + z }));
      await m.collect({ key: 'manhmoi-' + ca.a, label: 'Hai manh mối: ' + OD[ca.a], spots: sp, shot: { x: bx, z: bz + 4.6, y: 1.8, yaw: 0, dist: 21.5, pitch: .5 }, items: [...ca.no.map(k => ({ ok: true, k })), { ok: false, k: ca.a }].map(o => ({ ...o, build: p => p.at(0, 0, 0, 0, VAT[o.k], 1.15) })),
        ask: async () => { await m.say(ca.c, FACE); await m.say(A.cut); }, explain: o => [OD[o.k], A.keep], brief: o => { giu.push(thayCho(sp, p => p.at(0, 0, 0, 0, VAT[o.k], 1.15))); return m.say(A.keep); }, found: async o => { const v = m.prop(VAT[o.k], P.x, .6, P.z, { shadow: false }); bg(v.move(bx + (P.x < bx ? -15 : 15), 0, bz + 2, 800, 4).then(() => v.remove())); await m.say(OD[o.k]); } });
      hold(); giu.forEach(o => o.remove()); W.ticks.delete(lac); hop.g.rotation.z = bu.rz = 0; m.shot({ x: bx, z: bz, y: 2.8, yaw: 0, dist: 16.5, pitch: .3 }); await m.walk(bx + 4.6, bz + 5); P.yaw = PI; G.sfx('star'); bu.f.om = false;
      const v = m.prop(p => p.at(0, 0, 0, 0, VAT[ca.a], 1.3), bx, 1.4, GZ + 2.8, { shadow: false }); await Promise.all([hop.move(bx - 9, 0, bz + 1, 800, 4), v.move(bx, .1, bz + 2.6, 800, 3), bu.toi({ rx: -.5 }, 380).then(() => bu.toi({ rx: 0 }, 420)), m.say(T.ra, FACE)]);
      await m.say([OD[ca.a], T.cua]); free();
      // hai bạn sinh đôi: tóc xoăn và đeo kính
      const hc = one([0, 1, 2]), s = one([0, 1]), a = one(AOS), L = [{ h: 'xoan', k: true, hc, s, a }, { h: 'xoan', k: true, hc, s, a }, { h: 'xoan', k: false }, { h: 'xoan', k: false }, { h: 'dai', k: true }, { h: 'ngan', k: true }].map((o, i) => ({ f: nguoi(o), ok: i < 2 })); let n = 0;
      await m.collect({ key: 'tim-hai', label: 'Tìm bạn tóc xoăn và đeo kính', skill: 'kh.connguoi', spots: choBan(), shot: SHOT3(), items: L.map(o => ({ ...o, build: p => ban(p, o.f, 1.15) })), ask: K.both, explain: o => (o.f.k ? K.noCurl : K.noGl), found: o => veBen(o.f, n++) });
      hold(); m.shot({ x: bx, z: bz, y: 2.6, yaw: 0, dist: 16, pitch: .3 }); G.sfx('win'); await Promise.all([v.move(bx + 4.7, 3.2, bz - .4, 800, 1.5), m.say([T.van, K.quy])]); v.remove();
    }

    // chỗ đứng của các bạn khi tìm, và chỗ bạn chạy tới sau khi được tìm thấy
    function choBan() { return G.shuffle([[-8.6, 3.6], [-4.4, 5.2], [0, 3.8], [4.4, 5.2], [8.6, 3.6], [one([-7.6, 7.6]), 9.4]]).map(([x, z]) => ({ x: bx + x, z: bz + z })); }
    function SHOT3() { return { x: bx, z: bz + 4.4, y: 1.8, yaw: 0, dist: 22, pitch: .5 }; }
    async function veBen(f, i) { const x = bx + [3.9, 5.7, -3.9, -5.7][i], v = m.prop(p => ban(p, f, 1.15), P.x, 0, P.z); bu.f.vui = true; await v.move(x, 0, bz - .8, 600, 1.4); bu.f.vui = false; return v; }

    // ---------- HỒI 2: đuổi vi khuẩn trên bàn tay khổng lồ
    const hx = bx, hz = bz + 7.2, camTay = { x: 0, z: -.2, y: .6, dist: 24, pitch: .82 }; let nen = [];
    const moTay = async () => { nen = [m.prop(kinhLup, hx, .13, hz + .4, { shadow: false }), m.prop(p => banTay(p, AO[bu.f.a]), hx, .16, hz, { shadow: false })]; G.sfx('star'); await Promise.all(nen.map(o => no(o, 700))); };
    if (lv < 3) { hold(); m.shot({ x: bx, z: bz + 2, y: 2.6, yaw: 0, dist: 17.5, pitch: .4 }); const vung = m.prop(p => p.at(0, 0, 0, 0, bun, 1.6), bx + 3.2, 0, bz + .3, { shadow: false }); await Promise.all([m.walk(bx - 3.4, bz + 4.6), bu.toi({ rz: -.3 }, 500)]); await m.say(T.bun, FACE); await bu.toi({ rz: 0 }, 400); vung.remove(); }
    if (lv === 3) { hold(); m.shot({ x: hx, z: hz + .6, y: .6, yaw: 0, dist: 24, pitch: .82 }); await m.walk(bx + 1, bz + 13); }
    if (lv < 3) { hold(); bg(m.walk(bx + 1, bz + 13)); m.shot({ x: hx, z: hz + .6, y: .6, yaw: 0, dist: 24, pitch: .82 }); }
    await moTay(); if (lv === 1) await m.say(V.lensOk);
    const suot = async ds => { const r = range(9).map(i => m.prop(giot, hx - 8 + i * 2, .6, hz - 8 - (i % 2), { shadow: false, s: 1.5 })); G.sfx('star'); await Promise.all([...r.map((g, i) => g.move(hx - 6 + i * 1.5, .3, hz + 9, 900, .4)), ...ds.map(d => d.move(d.x + (Math.random() - .5) * 2, .1, hz + 9.5, 900, .3))]); r.forEach(g => g.remove()); };
    if (lv === 1) {
      const g = [...some(VUNG.long, 2).map(p => ['long', p]), ...some(VUNG.mong, 3).map(p => ['mong', p])].map(([z, [x, y]], i) => ({ z, x, y, i, st: 0, bot: null, pad: null }));
      const cha = async e => { if (e.st) return; e.st = 1; G.sfx('pop'); if (e.pad) e.pad.pad.g.visible = false; e.bot = m.prop(p => { botXP(1.35)(p); p.ball(0, 1.45, 0, .3, VK[e.i % 5], { seg: 9 }); for (const s of [-1, 1]) p.ball(s * .12, 1.55, .26, .08, INK, { seg: 6 }); }, hx + e.x, .1, hz + e.y, { shadow: false }); await no(e.bot, 260); };
      const xa = async () => { const l = g.filter(e => e.st === 1); l.forEach(e => { e.st = 2; }); await suot(l.map(e => e.bot)); l.forEach(e => { e.bot.remove(); e.bot = null; }); };
      const reset = () => g.forEach(e => { e.st = 0; if (e.bot) e.bot.remove(); e.bot = null; if (e.pad) e.pad.pad.g.visible = true; });
      m.carry({ build: p => p.at(0, .1, 0, 0, xaPhong, .8) });
      await m.make({ key: 'cha-long-mong', label: 'Chà bọt rồi xả nước cho sạch tay', skill: 'kh.suckhoe', shot: camTay, build: api => { g.forEach(e => { e.pad = api.pad(e.x, e.y - .8, '', () => cha(e), { pad: false, build: vk(e.i, 1.25), r: 1.55 }); }); api.pad(-9.4, -5.2, '', xa, { build: p => voi(p), color: '#8fd3ff' }); },
        check: () => { const e = g.find(x => !x.st); return e ? e.z : g.some(x => x.st === 1) ? 'nuoc' : true; }, reset, wrong: () => { g.slice(0, -1).forEach(e => { bg(cha(e)); }); bg(xa()); }, solve: async fast => { for (const e of g) { await cha(e); if (!fast) await m.nap(250); } await xa(); },
        ask: () => m.say([T.xoa, V.rinse]), explain: r => V[r], after: () => m.say([V.bye, WASH]) });
      m.carry(null);
    } else if (lv === 2) {
      let s = {}, vi = [], bot = [], uot = [], sao = []; const xoa = l => { l.forEach(o => o.remove()); l.length = 0; }, dien = () => { [vi, bot, uot, sao].forEach(xoa); s = { uot: 0, xp: 0, bot: 0, sach: 0, kho: 0, loi: '' }; vi = [...some(VUNG.long, 2), VUNG.ke[1], ...some(VUNG.mong, 3)].map(([x, z], i) => m.prop(vk(i, 1.05), hx + x, .1, hz + z, { shadow: false })); }, loi = k => { s.loi = s.loi || k; };
      const LAM = {
        nuoc: async () => { s.loi = ''; s.uot = 1; s.kho = 0; if (s.bot) { s.bot = 0; s.xp = 0; s.sach = 1; const l = [...bot, ...vi]; bot = []; vi = []; await suot(l); l.forEach(o => o.remove()); } else { s.xp = 0; xoa(bot); await suot([]); } if (!uot.length) uot = [[-2, .6], [1.6, 3], [2.6, -2.6], [-3.6, -2.2]].map(([x, z]) => m.prop(p => { p.ball(0, .12, 0, .42, '#6fd0ff', { seg: 10, sy: .4 }); p.ball(-.12, .24, .1, .1, TRANG, { seg: 6 }); }, hx + x, .1, hz + z, { shadow: false })); },
        xp: async () => { if (!s.uot) loi('dry'); else if (!s.xp && !s.bot) { s.loi = ''; s.xp = 1; const c = m.prop(xaPhong, P.x, 2, P.z, { shadow: false }); await c.move(hx, .2, hz + 1.8, 500, 1.6); c.remove(); bot = [m.prop(botXP(.9), hx, .1, hz + 1.8, { shadow: false })]; } },
        cha: async () => { if (!s.uot) loi('dry'); else if (!s.xp) loi('noSoap'); else if (!s.bot) { s.loi = ''; s.bot = 1; bot.push(...[...VUNG.long, ...VUNG.ke, ...VUNG.mong].map(([x, z]) => m.prop(botXP(1.05), hx + x, .1, hz + z, { shadow: false }))); await Promise.all(bot.map(b => no(b, 400))); } },
        lau: async () => { if (!s.sach || s.bot) loi('wipe'); else { s.kho = 1; const c = m.prop(p => { p.box(0, 0, 0, 5, .16, 2, '#ffe27a'); p.box(0, .17, .5, 5, .02, .3, '#ff8fab'); }, hx, .5, hz - 6, { shadow: false }); await c.move(hx, .4, hz + 5, 700); c.remove(); xoa(uot); xoa(sao); sao = [[-4, -5], [3, -7], [5.4, -1.6]].map(([x, z]) => m.prop(p => ngoi(p, 0, .8, 0, .8, '#ffd23f'), hx + x, .2, hz + z, { shadow: false })); G.sfx('star'); } },
      };
      dien();
      await m.make({ key: 'rua-tay-5', label: 'Tự rửa tay đủ các bước', skill: 'kh.suckhoe', shot: camTay, build: api => { api.pad(-9.4, -5.2, '', LAM.nuoc, { build: voi, color: '#8fd3ff' }); api.pad(9.4, -5.2, '', LAM.xp, { build: xaPhong, color: '#ff9fc4' }); api.pad(-9.6, .8, '', LAM.cha, { build: banChai, color: '#ffd97a' }); api.pad(9.6, -.6, '', LAM.lau, { build: khan, color: '#b7ec9c' }); },
        check: () => (s.sach && s.kho && !s.bot ? true : s.bot ? 'nuoc' : s.sach ? 'lau' : s.loi || (!s.uot ? 'dry' : !s.xp ? 'noSoap' : 'cha')), reset: dien, wrong: () => { bg(LAM.nuoc()); s.loi = 'noSoap'; }, solve: async fast => { dien(); for (const k of ['nuoc', 'xp', 'cha', 'nuoc', 'lau']) { await LAM[k](); if (!fast) await m.nap(500); } },
        ask: V.xep, explain: r => V[r], after: () => m.say([V.bye, WASH]) });
      [vi, bot, uot, sao].forEach(xoa);
    } else {
      // kẽ ngón và đầu móng: ba chỗ còn bẩn, các chỗ khác đã có bọt (lòng tay luôn đầy bọt)
      const cho = some([...VUNG.ke, ...VUNG.mong], 8); let i = 0; VUNG.long.forEach(([x, z]) => nen.push(m.prop(botXP(1.15), hx + x, .1, hz + z, { shadow: false })));
      await m.collect({ key: 'con-sot', label: 'Tìm chỗ trên tay chưa có bọt', skill: 'kh.suckhoe', spots: cho.map(([x, z]) => ({ x: hx + x, z: hz + z })), shot: { x: hx, z: hz + .6, y: .6, yaw: 0, dist: 24, pitch: .82 }, items: cho.map((_, k) => ({ ok: k < 3, build: k < 3 ? p => p.at(0, .34, 0, 0, bun, 1.15) : botXP(1.05) })), ask: a => m.say(a ? V.sotAsk : [T.sot, V.sotAsk]), explain: V.sotNo, brief: () => { nen.push(thayCho(cho.map(([x, z]) => ({ x: hx + x, z: hz + z })), botXP(1.05))); return m.say(V.sotNo); },
        found: async () => { const v = m.prop(vk(i++, 1.2), P.x, .3, P.z, { shadow: false }); const c = cho.slice().sort((a, b) => hyp(hx + a[0] - P.x, hz + a[1] - P.z) - hyp(hx + b[0] - P.x, hz + b[1] - P.z))[0]; nen.push(m.prop(botXP(1.05), hx + c[0], .1, hz + c[1], { shadow: false })); G.sfx('pop'); await v.move(P.x + (i % 2 ? 12 : -12), 0, P.z - 5, 700, 4); v.remove(); }, after: V.sotOk });
    }
    nen.forEach(o => o.remove());
    if (lv === 1) {      // Bù Xù ho: bạn nào che miệng sạch?
      hold(); m.shot({ x: bx, z: bz + 1, y: 3, yaw: 0, dist: 17, pitch: .3 }); await m.walk(bx - 3.6, bz + 5); P.yaw = PI; bg((async () => { for (let i = 0; i < 2; i++) { await bu.toi({ rx: .22 }, 140); await bu.toi({ rx: 0 }, 220); } })()); await m.say(T.khu, FACE); free();
      const f = nguoi({ h: 'ngan', a: 'xanh' }); await m.choose({ key: 'ho-2', label: 'Khi ho che miệng thế nào', skill: 'kh.suckhoe', options: ['khuyu', 'ho'].map(k => ({ ok: k === 'khuyu', build: p => p.at(0, .16, -1.9, 0, q => HO[k](q, f)) })), ask: V.ho, explain: V.hoNo, brief: V.hoOk, after: V.hoOk });
    }
    if (lv === 3) {      // thí nghiệm hạt tiêu với ngón tay khổng lồ
      const ox = bx, oz = bz + 5.4; let coXP = false, nhung = false, chay = false, mu = null, ngon = null, hat = [];
      const tron = range(26).map(i => { const a = i * 2.399, r = Math.sqrt((i + .5) / 26) * 3.1; return [cos(a) * r, sin(a) * r, cos(a) * 3.75, sin(a) * 3.75]; });
      const reset = () => { coXP = nhung = chay = false; if (mu) mu.remove(); mu = null; hat.forEach((h, i) => bg(h.move(ox + tron[i][0], .32, oz + tron[i][1], 200))); };
      const lay = async () => { if (coXP) return; coXP = true; mu = m.prop(botXP(.95), P.x, 2, P.z, { shadow: false }); await mu.move(ox, 3.1, oz, 450, 1); };
      const dip = async () => { nhung = true; await Promise.all([ngon.move(ox, .3, oz, 420), mu ? mu.move(ox, .1, oz, 420) : null]); if (coXP && !chay) { chay = true; G.sfx('star'); await Promise.all(hat.map((h, i) => h.move(ox + tron[i][2], .32, oz + tron[i][3], 500))); } else G.sfx('pop'); await Promise.all([ngon.move(ox, 3.3, oz, 420), mu ? mu.move(ox, 3.1, oz, 420) : null]); };
      let chen = null; await m.make({ key: 'hat-tieu', label: 'Thí nghiệm hạt tiêu và xà phòng', skill: 'kh.suckhoe', shot: { x: 0, z: -1.6, y: 1.8, dist: 22.5, pitch: .6 },
        build: api => { chen = m.prop(p => { p.cyl(0, 0, 0, 4.2, .3, '#ff9f5c', { seg: 36, r2: 4.6 }); p.disc(0, 0, 4.25, '#a9e4ff', .33, { seg: 36 }); p.ring(0, .32, 0, 4.45, .2, '#ffd23f', { rx: PI / 2, seg: 36 }); }, ox, 0, oz, { sr: 3 }); hat = tron.map(t => m.prop(p => p.ball(0, .08, 0, .17, '#3a2f2b', { seg: 6 }), ox + t[0], .32, oz + t[1], { shadow: false }));
          ngon = m.prop(p => { p.cyl(0, .8, 0, .85, 5, '#ffdcb8', { seg: 14 }); p.ball(0, .8, 0, .85, '#ffdcb8', { seg: 14 }); p.ball(0, 1.05, .55, .5, '#ffb9a8', { seg: 10, sy: 1.3, sz: .75 }); p.cyl(0, 4.6, 0, 1.15, 2, AO.tim, { seg: 14 }); }, ox, 3.3, oz, { shadow: false });
          api.pad(-7.6, -.6, '', lay, { build: xaPhong, color: '#ff9fc4' }); api.pad(0, 4, '👇', dip, { color: '#8fd3ff' }); },
        check: () => chay || (coXP ? 'nhung' : 'plain'), reset, wrong: () => { nhung = true; }, solve: async fast => { await lay(); if (!fast) await m.nap(500); await dip(); }, ask: [V.pep, V.pepAsk], explain: r => (r === 'nhung' ? T.nhung : V.pepNo), after: V.pepOk });
      [chen, ngon, mu, ...hat].forEach(o => o && o.remove());
    }

    // ---------- HỒI 3: bạn giống, bạn khác
    if (lv === 1) {
      hold(); m.shot({ x: bx, z: bz + 1, y: 3, yaw: 0, dist: 17, pitch: .3 }); await m.walk(bx - 3.6, bz + 5); P.yaw = PI; bu.f.k = true; bu.ve(); G.sfx('star'); await m.say(T.kinh, FACE); free(); let n = 0;
      const L = [true, true, true, false, false, false].map(k => ({ ok: k, f: nguoi({ k }) })); await m.collect({ key: 'tim-kinh', label: 'Tìm bạn đeo kính', skill: 'kh.connguoi', spots: choBan(), shot: SHOT3(), items: L.map(o => ({ ...o, build: p => ban(p, o.f, 1.15) })), ask: K.glasses, explain: K.noGl, found: o => veBen(o.f, n++), after: K.quy });
    } else if (lv === 2) {
      const F = nguoi({ k: Math.random() < .5, s: 0 }), f = bu.f, mx = bx - 5.6, mau = m.prop(p => { p.cyl(0, 0, 0, 1.5, .5, '#ffd97a', { seg: 20 }); p.at(0, .5, 0, 0, q => ban(q, F, 1.75)); }, mx, 0, bz + .4), dau0 = AOS.find(x => x !== F.a), dat = o => { Object.assign(f, o); bu.ve(); }, reset = () => dat({ h: 'bu', hc: 'cam', k: !F.k, a: dau0 }), nx = (l, v) => l[(l.indexOf(v) + 1) % l.length]; bu.x = bx + 2.2; reset();
      const lac = async () => { G.sfx('pop'); await bu.toi({ s: 1.07 }, 110); await bu.toi({ s: 1 }, 130); };
      await m.make({ key: `lam-dep-${F.h}-${F.k ? 'kinh' : 'khong'}`, label: 'Làm tóc, kính, áo giống bạn', skill: 'kh.connguoi', okAt: [8.4, 1.2], shot: { x: .6, z: -5.4, y: 2.8, dist: 22.5, pitch: .36 },
        build: api => { api.pad(-7, .6, '💇', () => { dat({ h: nx(TOC, f.h), hc: F.hc }); return lac(); }, { color: '#ff9fc4', y: 1.7 }); api.pad(-2, .6, '👓', () => { dat({ k: !f.k }); return lac(); }, { color: '#8fd3ff', y: 1.7 }); api.pad(3, .6, '👕', () => { dat({ a: nx(AOS, f.a) }); return lac(); }, { color: '#ffd97a', y: 1.7 }); },
        check: () => (f.h !== F.h ? 'eH' : f.k !== F.k ? 'eK' : f.a !== F.a ? 'eA' : true), reset, wrong: () => dat({ h: TOC.find(x => x !== F.h), hc: F.hc, k: F.k, a: F.a }), solve: async fast => { for (const o of [{ h: F.h, hc: F.hc }, { k: F.k }, { a: F.a }]) { dat(o); if (!fast) { await lac(); await m.nap(500); } } },
        ask: a => m.say(a ? T.giong : [T.giong, K.tapit]), explain: r => (r === 'eH' ? [K.eH, K[F.h]] : K[r]), brief: r => (r === 'eH' ? K[F.h] : K[r]), after: K.like });
      // tóc bật tung trở lại
      hold(); m.shot({ x: bx - 1, z: bz, y: 3.4, yaw: 0, dist: 16.5, pitch: .24 }); await m.walk(bx - 1.6, bz + 5.4); P.yaw = PI; await m.say(T.cu, '🧒'); await bu.toi({ s: .84 }, 400); dat({ h: 'bu', hc: 'cam' }); G.sfx('win'); await bu.toi({ s: 1 }, 260, 1.6); f.vui = true; await m.say(K.quy); f.vui = false; mau.remove(); bu.x = bx; free();
      const cao = [.72, .98, 1.24, 1.5], bang = m.prop(p => { p.box(0, 0, 0, 23, 4.6, .3, '#fffaf0'); for (let i = 0; i < 6; i++) p.box(0, .55 + i * .72, .16, 23, .1, .04, ['#ff9fc4', '#8fd3ff', '#ffd97a'][i % 3]); for (const s of [-1, 1]) p.box(s * 11.4, 0, .05, .4, 4.8, .5, '#c98a4b'); }, bx, 0, bz + 1.6);
      bu.y = 1.6; f.vui = true; await m.order({ key: 'cao-4', label: 'Xếp 4 bạn từ thấp đến cao', skill: 'kh.connguoi', shot: { y: 2.4, dist: 21, pitch: .38 }, items: cao.map((k, pos) => { const g = nguoi({ k: Math.random() < .3 }); return { pos, build: p => p.at(0, .16, 0, 0, q => ban(q, g, k)) }; }), ask: a => m.say(a ? K.tall : [T.anh, K.tall]), explain: () => [K.low, K.line], brief: K.low, after: async () => { G.sfx('star'); await m.say(K.grow); } });
      bang.remove(); bu.y = 0; f.vui = false;
    }

    // ---------- HỒI 4: Bù Xù ngồi nóc xe sang Công Viên
    hold(); await m.walk(bx - 1, bz + 11.5); free(); bu.f.k = lv === 1; await m.ride('cuuthuong', { at: { x: bx + 4.5, z: bz + 12 } });
    const noc = () => { if (!P.car) return; bu.x = P.x - sin(P.yaw) * 1.1; bu.z = P.z - cos(P.yaw) * 1.1; bu.y = 1.7; bu.yaw = P.yaw; }; hold(); await bu.toi({ s: .6, x: P.x, z: P.z, y: 1.7 }, 700, 3); W.ticks.add(noc); m.clean(() => W.ticks.delete(noc)); G.sfx('pop'); bu.f.vui = false; await m.say(T.noc, FACE); free();
    await m.go({ x: qx - 20.6, z: qz + 9 }, { say: T.suoi, icon: '🌉', r: 5.5 }); W.ticks.delete(noc); m.unride();
    const cz = qz + 2.6, X0 = 9, suoi = m.prop(p => { p.slab(0, 0, 17.4, 5.6, '#e9d9a8', .1); p.slab(0, 0, 16.4, 4.8, '#4fb4ee', .16); for (let i = 0; i < 9; i++) p.slab(-7 + i * 1.75, (i * 37 % 5) * .8 - 1.7, 1, .12, '#bfe8ff', .19); for (const s of [-1, 1]) p.soft(s * 9.9, 0, 0, 2.6, 1.95, 3.6, '#7fcf62', { b: .3 }); }, qx, .1, cz, { shadow: false }), n = [4, 6, 8][lv - 1], need = n / 2 - 1, W1 = X0 * 2 / n;
    const vx = range(n).map(i => qx - X0 + W1 * (i + .5)), van = vx.map((x, i) => m.prop(p => { p.box(0, 0, 0, W1 - .06, .26, 2.6, i % 2 ? '#d9934f' : '#e6a763'); for (const s of [-1, 1]) p.box(0, .26, s * 1.24, W1 - .06, .16, .14, '#a8693c'); }, x, 1.95, cz, { shadow: false }));
    bu.s = .8; bu.y = 0; bu.x = qx + 8.6; bu.z = qz + 7.6; bu.yaw = -1.2; bu.f.vui = true; const banKia = range(2).map(i => m.prop(p => ban(p, nguoi({ k: !i })), qx + 9.4 + i * 1.5, 1.95, cz + (i ? .5 : -.5), { shadow: false, s: .85 }));
    await m.go({ x: qx, z: qz + 10 }, { icon: '🌉', r: 5 });
    hold(); m.shot({ x: qx, z: qz + 7.4, y: 1.6, yaw: 0, dist: 20, pitch: .5 }); bu.f.vui = false; await bu.toi({ x: qx - 10.2, z: cz, y: 1.95, yaw: .5 }, 1000, 3); G.sfx('pop');

    if (lv === 1) await m.choose({ key: 'ai-kysu', label: N.who, skill: 'kh.nghe', at: SAN, shot: { z: qz + 8, dist: 18.5 }, options: ['kysu', ...some(Object.keys(J).filter(j => j !== 'kysu' && j !== 'bacsi'), 2)].map((j, i) => ({ j, ok: !i, build: p => p.at(0, .16, -1.9, 0, tho(j, i)) })), ask: N.who, explain: o => [la(J[o.j][0]), J[o.j][1]], brief: () => J.kysu[1], after: J.kysu[1] });
    else if (lv === 2) {
      let l; do l = some(Object.keys(J), 3); while (l.includes('nongdan') && l.includes('cuuhoa'));
      await m.sort({ key: 'do-nghe-' + l.slice().sort().join('-'), label: 'Mang đồ nghề tới đúng người', skill: 'kh.nghe', at: SAN, shot: { z: qz + 8, dist: 19 }, bins: l.map((j, i) => ({ id: j, build: p => p.at(0, .16, -1.9, 0, tho(j, i)) })), items: l.map(j => ({ bin: j, build: p => p.at(0, .1, 0, 0, DO[j], 1.1) })), ask: T.do, show: it => m.say(la(J[it.bin][2])), explain: (it, b) => [la(J[b.id][0]), J[b.id][1]], brief: it => J[it.bin][1],
        placed: async it => { const s = W.pads.find(x => x.o.id === it.bin); if (s) { const p = new C.Paint(); p.at(1.45, .2, -1.6, 0, DO[it.bin], .85); s.pad.g.add(p.mesh()); } await m.say(J[it.bin][1]); }, after: N.every });
    } else await m.order({ key: 'cac-buoc', label: 'Xếp các bước làm khoa học', skill: 'kh.nghe', at: SAN, shot: { z: qz + 8, dist: 20 }, items: BUOC.map((b, pos) => ({ pos, build: p => p.at(0, .2, -1.1, 0, b, 1.15) })), ask: N.steps, explain: (o, pos) => [N.not, N['s' + pos]], brief: (o, pos) => N['s' + pos], placed: o => m.say(N['s' + o.pos]) });

    // xây trụ cầu: hai nhịp liền không có trụ thì xe còn qua, ba nhịp liền thì võng
    {
      let on = new Set(), tru = {}, kho = [], xe = null; const x = i => qx - X0 + W1 * i, tl = p => { for (let i = 0; i < 3; i++) p.box(0, i * .64, 0, .95 - i * .06, .62, 1.9, i % 2 ? '#c3bccd' : '#a9a2b5'); };
      const kv = () => { kho.forEach((k, i) => { k.g.visible = i < need - on.size; }); for (let i = 1; i < n; i++) { if (on.has(i) && !tru[i]) { tru[i] = m.prop(tl, x(i), 0, cz, { shadow: false }); bg(no(tru[i], 300)); } if (!on.has(i) && tru[i]) { tru[i].remove(); delete tru[i]; } } };
      const hong = () => { const p = [0, ...[...on].sort((a, b) => a - b), n]; for (let i = 1; i < p.length; i++) if (p[i] - p[i - 1] > 2) return [p[i - 1], p[i]]; return null; }, thang = () => van.forEach((v, i) => { v.g.position.y = 2.09; v.g.rotation.z = 0; void i; }), reset = () => { on = new Set(); kv(); thang(); xe.move(qx - 8.4, 2.2, cz, 60).catch(() => {}); xe.g.rotation.z = 0; };
      hold(); await bu.toi({ x: qx - 11.6, z: cz - 2.2, y: 0 }, 500, 1);
      await m.make({ key: 'cau-' + n, label: `Đặt ${need} trụ đỡ cầu ${n} nhịp`, skill: 'kh.nghe', at: 'park', okAt: [8.3, 2.6], shot: { x: 0, z: -4, y: 1.8, dist: 21.5, pitch: .42 },
        build: api => { xe = m.prop(xeTai, qx - 8.4, 2.2, cz, { shadow: false }); kho = range(need).map(i => m.prop(p => p.at(0, 0, 0, 0, tl, .8), qx - 10.4 + i * 1.5, 0, qz + 8.6, { sr: .6 })); for (let i = 1; i < n; i++) api.pad(-X0 + W1 * i, -1.5, '', async () => { if (on.has(i)) on.delete(i); else if (on.size < need) on.add(i); else { G.sfx('wrong'); await m.say(N.waste); return; } kv(); }, { pad: false, r: Math.min(1.25, W1 * .5), build: p => { const c = ['#ffd97a', '#8fd3ff'][i % 2]; p.cyl(0, 0, 0, .98, .2, INK, { seg: 20 }); p.cyl(0, .06, 0, .84, .2, c, { seg: 20, flat: 1 }); p.cone(0, .3, -.05, .3, .5, '#a9a2b5', { seg: 4 }); for (let j = 0; j < 4; j++) p.box(0, .18, -1.2 - j * .45, .16, .06, .26, TRANG); } }); },
        check: () => (hong() ? 'gap' : true), reset, wrong: () => { on = new Set([1]); kv(); }, solve: async fast => { reset(); for (let i = 1; i <= need; i++) { on.add(i * 2); kv(); if (!fast) { G.sfx('pop'); await m.nap(500); } } },
        ask: a => m.say(a ? N.build : [N.build, N.how]), brief: () => [N.gap, N.even],
        explain: async () => { const [a, b] = hong(), mid = (x(a) + x(b)) / 2; await xe.move(mid, 2.2, cz, 1100); G.sfx('pop'); await m.tween(500, u => { van.forEach((v, i) => { if (i < a || i >= b) return; const k = 1 - Math.abs((i + .5 - (a + b) / 2) / ((b - a) / 2)); v.g.position.y = 2.09 - k * 1.05 * u; }); xe.g.position.y = 2.34 - .95 * u; xe.g.rotation.z = .1 * u; }); xe.y0 = xe.g.position.y; await m.say([N.gap, N.even]); },
        after: async () => { await xe.move(qx + 8.2, 2.2, cz, 1700); await m.say(N.ok); } });
      hold(); C.san = { x: qx, z: qz + 8 }; m.shot({ x: qx, z: qz + 3.4, y: 2, yaw: 0, dist: 19.5, pitch: .34 }); await xe.move(qx + 13.4, 0, cz - 2.5, 500, .6); await m.walk(qx + 2.6, qz + 8.6); P.yaw = PI;
    }
    // tới lượt Bù Xù: đi tới giữa cầu thì nhảy ùm xuống, thành đệm nhún
    await bu.toi({ x: qx - 9.4, z: cz, y: 2.2, yaw: 1.2 }, 500, .8); const luot = bg(m.say(T.luot, FACE)); for (let i = 1; i < 4; i++) { await bu.toi({ x: qx - 9.4 + i * 2.6 }, 420, .7); G.sfx('pop'); van.forEach(v => { v.g.position.y = 2.0; }); await m.nap(60); van.forEach(v => { v.g.position.y = 2.09; }); } await luot;
    bu.yaw = 0; await bu.toi({ z: cz + 2.1, y: .6, rx: -1.15, rz: PI / 2, x: qx + 1 }, 750, 3.4); G.sfx('star'); bu.y = .3; const tung = range(12).map(i => m.prop(giot, bu.x, .4, cz + 1.4, { shadow: false, s: 1.4 })); bg(Promise.all(tung.map((g, i) => g.move(bu.x + cos(i * .524) * 5, -.6, cz + 1 + sin(i * .524) * 3.4, 800, 3 + i % 3)))).then(() => tung.forEach(g => g.remove()));
    await m.say(T.um, FACE); const noi = t => { bu.y = .4 + sin(t * 2.4) * .1; }; W.ticks.add(noi); m.clean(() => W.ticks.delete(noi)); const bx2 = bu.x - 1.7, bz2 = cz + 2.1;
    const nh = [...banKia, m.prop(p => ban(p, nguoi()), qx + 6, 0, qz + 6)], cho = [-1.15, 0, 1.15]; await Promise.all([m.say(T.nhun, FACE), ...nh.map((v, i) => v.move(bx2 + cho[i] * .8, 1.9, bz2 + (i - 1) * .1, 700 + i * 160, 2.4))]);
    const nhay = t => nh.forEach((v, i) => { v.g.position.y = 2.1 + Math.abs(sin(t * 4 + i * 1.05)) * 1.7; }); W.ticks.add(nhay); m.clean(() => W.ticks.delete(nhay)); G.sfx('win'); m.shot({ x: qx - .6, z: qz + 4, y: 2.2, yaw: 0, dist: 16.5, pitch: .36 }); bg(m.play('cheer', 2200)); void who; await m.nap(2200);
  }

  const lines = () => [...new Set([...Object.values(A).filter(x => x !== A.sense), ...Object.values(SE).flat(), ...Object.values(FEEL).map(f => f[0]), ...Object.values(OD), ...CASES.flatMap(c => c.c), ...Object.values(V), WASH, ...Object.values(K), ...Object.values(J).flatMap(j => [la(j[0]), j[1], la(j[2])]), ...Object.values(N), ...Object.values(T)])];
  C.mission({ id: 'g_cothe', kid: 'bum', area: 'kh', skill: 'kh.giacquan', thay: ['q_giacquan', 'q_giongkhac', 'q_vesinh', 'q_nghekh'], title: 'Bác sĩ nhí và Bù Xù khổng lồ', icon: '🩺', giver: 'nhospital', levels: 3, total: [6, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Tàu cứu hộ biết lặn" (thay q_congthu, q_daiduong, q_doanvat): còi cứu hộ kêu, Bum làm đội trưởng, có chiếc tàu ngầm vàng mọc bánh xe.
// Hồi 1 Sở Thú: nghe manh mối tiếng Anh, tìm bạn nấp sau bụi. Hồi 2: cho ăn, soi răng, tìm mẹ, tìm nhà. Hồi 3: lái tàu ra biển rồi lặn thật, cả sân thành đáy biển.
// Bất ngờ: "hòn đảo" dưới đáy biết chớp mắt, là cá voi quên lên thở, và Bum được cưỡi vòi nước.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', YEL = '#ffd23f', RED = '#ff5d5d', W = '#ffffff', WOOD = '#c98a4b';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], low = s => s.toLowerCase();

  // ---------- kho câu của ba trò cũ, giữ nguyên văn
  const M0 = 'Câu này nghĩa là bạn ấy ', has = (en, vi) => [`It has ${en}.`, `${M0}có ${vi}.`, `Bạn này không có ${vi}.`], one2 = ([a, b, d]) => [a, `${b} ${d}`], can = (en, vi) => [`It can ${en}.`, `${M0}biết ${vi}.`, `Bạn này không biết ${vi}.`], notCol = (en, vi) => [`It is not ${en}.`, `${M0}không phải màu ${vi}. Bạn này lại màu ${vi}.`];
  const CLUE = {
    big: ['It is big.', M0 + 'to.', 'Bạn này thì nhỏ.'], green: ['It is green.', M0 + 'màu xanh lá.', 'Bạn này màu khác.'], white: ['It is white.', M0 + 'màu trắng.', 'Bạn này màu khác.'],
    notGreen: notCol('green', 'xanh lá'), notRed: notCol('red', 'đỏ'), notBlue: notCol('blue', 'xanh dương'),
    trunk: one2(has('a long trunk', 'cái vòi dài')), neck: one2(has('a long neck', 'cái cổ dài')), shell: one2(has('a hard shell', 'cái mai cứng')), ears: has('long ears', 'tai dài'), shortEars: ['It has short ears.', `${M0}có tai ngắn. Bạn này lại có tai dài.`],
    wings: has('wings', 'cánh'), noWings: ['It has no wings.', `${M0}không có cánh. Bạn này lại có cánh.`], fourLegs: has('four legs', 'bốn chân'), noLegs: ['It has no legs.', M0 + 'không có chân.', 'Bạn này có chân.'],
    fly: can('fly', 'bay'), swim: can('swim', 'bơi'), jump: can('jump', 'nhảy'), noFly: ['It cannot fly.', `${M0}không biết bay. Bạn này lại biết bay.`], noWalk: ['It cannot walk.', `${M0}không biết đi. Bạn này biết đi.`], notBird: ['It is not a bird.', `${M0}không phải là chim. Bạn này là chim.`],
  };
  const WHO = {
    elephant: ['an elephant', 'con voi', 'big trunk fourLegs noWings noFly notBird notGreen'], frog: ['a frog', 'con ếch', 'green jump swim fourLegs noWings noFly notBird'], snake: ['a snake', 'con rắn', 'green noLegs noWings noFly noWalk notBird'],
    turtle: ['a turtle', 'con rùa', 'green shell swim fourLegs noWings noFly notBird'], rabbit: ['a rabbit', 'con thỏ', 'white ears jump fourLegs noWings noFly notBird notGreen'], bird: ['a bird', 'con chim', 'wings fly notGreen'],
    fish: ['a fish', 'con cá', 'swim noLegs noWings noFly noWalk notBird notGreen'], giraffe: ['a giraffe', 'con hươu cao cổ', 'big neck fourLegs noWings noFly notBird notGreen'], bat: ['a bat', 'con dơi', 'wings fly notBird notGreen'],
    butterfly: ['a butterfly', 'con bướm', 'wings fly notBird notGreen'], penguin: ['a penguin', 'con chim cánh cụt', 'wings swim noFly notGreen'], chair: ['a chair', 'cái ghế', 'fourLegs noWings noFly noWalk notBird notGreen'],
  };
  const fits = (a, k) => WHO[a][2].split(' ').includes(k), en = k => EN(CLUE[k][0]), why = k => CLUE[k].slice(1), isIt = a => EN(`It is ${WHO[a][0]}.`), chose = a => `Con chọn ${WHO[a][1]}.`;
  const PEEK = { ears: 'rabbit', trunk: 'elephant', neck: 'giraffe', shell: 'turtle', wings: 'bird' };
  const MID = [['penguin', 'wings swim noFly', 'fish bird'], ['turtle', 'green swim shell', 'frog fish'], ['frog', 'green swim jump', 'turtle rabbit'], ['giraffe', 'big fourLegs neck', 'elephant rabbit'], ['elephant', 'big fourLegs trunk', 'giraffe rabbit'], ['rabbit', 'jump white ears', 'frog elephant']];
  const OUT = [['penguin', 'wings noFly', 'bird butterfly rabbit fish'], ['frog', 'green jump', 'snake turtle rabbit elephant'], ['bat', 'fly notBird', 'bird penguin fish turtle'], ['chair', 'fourLegs noWalk', 'elephant rabbit snake fish'], ['rabbit', 'jump notGreen', 'frog turtle elephant snake']];
  const A = { meo: ['Mèo', 'cat'], tho: ['Thỏ', 'rabbit'], voi: ['Voi', 'elephant'], bo: ['Bò', 'cow'], soc: ['Sóc', 'squirrel'], khi: ['Khỉ', 'monkey'], ga: ['Gà', 'hen'], ech: ['Ếch', 'frog'], buom: ['Bướm', 'butterfly'], sutu: ['Sư tử'], casau: ['Cá sấu'], ca: ['Cá', 'fish'], canhcut: ['Chim cánh cụt', 'penguin'], chim: ['Chim', 'bird'] }, nm = k => A[k][0];
  const HOME = { bien: ['Biển toàn là nước mặn.', 'bơi lội dưới biển.'], rung: ['Rừng toàn là cây cối.', 'sống trong rừng nhiều cây.'], bang: ['Chỗ này lạnh lắm, toàn băng tuyết.', 'có lớp mỡ dày để chịu lạnh.'] };
  const TOOTH = { p: 'có răng phẳng để nhai cỏ.', m: 'có răng nhọn để xé thịt.' }, FEED = { co: 'thích ăn cỏ.', ca: 'thích ăn cá.', hat: 'thích ăn hạt dẻ.', chuoi: 'thích ăn chuối.' };
  const LIKE = 'Con non này giống mẹ, chỉ nhỏ hơn thôi.', EATS = ['khihat', 'khico', 'socchuoi', 'thochuoi', 'bochuoi'], BABY = { ech: ['Nòng nọc', 'Nòng nọc sẽ mọc bốn chân và biết nhảy.'], buom: ['Sâu bướm', 'Sâu bướm sẽ mọc đôi cánh to đẹp.'], ga: ['Gà con', 'Gà con sẽ có mào đỏ trên đầu.'], bo: ['Bê con', LIKE], meo: ['Mèo con', LIKE] };
  const VI = { heo: 'Cá heo', voi: 'Cá voi', rua: 'Rùa biển', map: 'Cá mập', he: 'Cá hề', ca: 'Con cá', tuoc: 'Bạch tuộc' }, LUNG = ['heo', 'voi', 'rua'], GILL = ['map', 'he', 'ca', 'tuoc'], how = a => LUNG.includes(a) ? `${VI[a]} phải lên mặt nước để thở.` : `${VI[a]} thở bằng mang dưới nước.`;
  const P0 = {
    peek: 'Ba bụi cây đang rung rinh! Con tìm đúng bụi nhé.', who: 'Ai đang nấp sau bụi cây? Con nghe manh mối nhé.', hint: 'Mình nghe lại câu này nhé.', fit: 'Các manh mối đều khớp rồi!', out: 'Ai không khớp thì con chạm để mời về nhà. Con giữ lại một bạn thôi nhé.', stay: 'Bạn này khớp hết các câu. Mình giữ bạn này lại nhé.', draw: 'Có một bạn lạ lắm! Con nghe rồi vẽ bạn ấy nhé.', drawn: 'Giống quá! Đúng là bạn ấy rồi!',
    feed: 'Các bạn đói rồi! Con đưa đúng món cho từng bạn nhé.', nofeed: 'không ăn món này.', baby: 'Các bé bị lạc mẹ. Con đưa từng bé về với mẹ nhé.', notof: 'không phải con của', into: 'lớn lên thành', home: 'Xe cứu hộ đưa các bạn về nhà. Con chọn đúng nơi ở nhé.', teeth: 'Con soi răng rồi đoán xem bạn ấy ăn gì nhé.', teeth2: 'Răng phẳng để nhai cỏ. Răng nhọn để xé thịt.',
    sort: 'Bạn này sống ở biển hay trên cạn?', sea: 'Bạn này sống ở biển.', land: 'Bạn này sống trên cạn.', air: 'Ai cần lên mặt nước để thở?', air2: 'Con đưa bạn ấy lên chỗ có không khí nhé.', miss: 'Bạn này vẫn đang nín thở đấy.', phew: 'Phù! Thở được rồi!',
    need: 'Cá cần gì để sống? Con chạm hết nhé.', no: 'Cá không cần món này để sống.', needY: 'Cá cần nước, không khí và thức ăn.', ride: 'Con lái tàu bằng hai mũi tên nhé.', up: 'Chỗ này chưa đủ sâu.', down: 'Chỗ này sâu quá rồi.',
    san: 'San hô này cần nhiều nắng. Con tìm nó nhé.', sanY: 'Chỗ nước nông có nhiều nắng.', den: 'Cá này có đèn trên đầu. Nó ở đâu?', denY: 'Đáy biển sâu tối đen, nên cá cần đèn.', trash: 'Biển có rác! Con nhặt hết rác nhé.', keep: 'Đây là bạn của biển, không phải rác.', clean: 'Biển sạch thì cá mới khoẻ.',
    tank: 'Bình này chứa không khí để thở.', gillY: 'Mang ở sau mắt. Mang lấy không khí trong nước.', notY: 'Cá có mang. Bạn này không có mang.', noLand: 'Trên cạn thì không bơi được.', noSea: 'Dưới nước thì phải bơi suốt.',
    chain: 'Ai ăn ai? Con xếp từ rong biển nhé.', c0: 'Rong biển lớn lên nhờ ánh nắng.', c1: 'Cá nhỏ ăn rong biển.', c2: 'Cá to ăn cá nhỏ.', c3: 'Cá mập ăn cá to.', turn: 'Chưa tới lượt bạn này.', long: 'Cá voi lặn lâu lắm rồi. Bây giờ nó cần làm gì?',
  };
  const T = {                                                          // câu mới
    tau: 'Đây là tàu cứu hộ, vừa chạy trên phố, vừa lặn dưới biển!', keu: 'Có ai gọi ngoài biển: ùng ục, phù phù! Lạ quá!', truoc: 'Mình cứu các bạn trong vườn trước nhé.', xe: 'Con lên tàu, mình chạy ra biển thôi!', lan: 'Ùm! Mình lặn xuống đáy biển rồi!',
    dao: 'Ơ, hòn đảo kia vừa chớp mắt! Con lại gần xem nhé.', hoa: 'Thì ra tiếng ùng ục là của cá voi!', voi: 'Ha ha! Con cưỡi trên vòi nước của cá voi kìa!',
  };

  // ---------- con vật: mặt quay về nam, chân ở gốc, cao chừng 2,6
  const eyes = (p, y, z, dx, r = .14) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8, sy: 1.15 }); p.ball(s * dx + r * .35, y + r * .45, z + r * .8, r * .38, W, { seg: 5 }); } };
  const cheek = (p, y, z, dx, r = .14) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, r, '#ff8fa8', { seg: 6, sz: .45 }); };
  const quad = (p, c, belly, foot, r = .72) => { for (const s of [-1, 1]) for (const z of [-.4, .4]) { p.cyl(s * .42, .15, z, .2, .6, c, { seg: 7 }); p.cyl(s * .42, 0, z, .23, .22, foot, { seg: 7 }); } p.ball(0, 1, -.1, r, c, { seg: 12, sz: 1.2 }); p.ball(0, .92, .4, r * .62, belly, { seg: 9 }); };
  // con vật dưới biển: thân nằm ngang, mặt hướng đông, mắt hai bên
  const side = (p, y, x, z, r = .13) => { for (const s of [-1, 1]) { p.ball(x, y, s * z, r * 1.5, W, { seg: 8 }); p.ball(x + r * .5, y, s * (z + r * .95), r, INK, { seg: 7 }); } };
  const tailV = (p, x, y, c, s = 1) => { for (const k of [-1, 1]) p.ball(x - .3 * s, y + k * .34 * s, 0, .5 * s, c, { seg: 8, sy: .5, sz: .3, rz: -k * .75 }); };
  const fishy = (c, d, stripe) => p => { p.ball(0, 1.1, 0, 1, c, { seg: 14, sy: .72, sz: .55 }); tailV(p, -.95, 1.1, d, 1.1); p.ball(-.05, 1.8, 0, .5, d, { seg: 8, sy: .55, sz: .2 }); p.ball(0, .45, 0, .34, d, { seg: 7, sy: .6, sz: .25 }); for (const s of [-1, 1]) p.ball(-.05, 1, s * .55, .3, d, { seg: 7, sy: .6, sz: .3, ry: -s * .4 }); if (stripe) for (const [x, r] of [[.42, .62], [-.3, .67]]) p.cyl(x - .09, 1.1, 0, r, .2, W, { seg: 14, rz: -PI / 2, r2: r }); side(p, 1.28, .62, .34); p.box(.92, .92, 0, .08, .05, .3, '#a8434f'); };
  const M = {
    rabbit(p) { quad(p, '#ffffff', '#ffe9f0', '#ffe9f0', .66); p.ball(0, 1.85, .2, .68, W, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .3, 2.95, .12, .21, W, { seg: 9, sy: 3.5, sz: .7, rz: -s * .13 }); p.ball(s * .3, 2.95, .24, .12, '#ff9cb8', { seg: 7, sy: 4.2, sz: .7, rz: -s * .13 }); p.box(s * .07, 1.38, .92, .12, .2, .05, W); } p.ball(0, 1.76, .87, .1, '#ff7f9f', { seg: 6 }); eyes(p, 1.98, .78, .27); cheek(p, 1.68, .75, .46); },
    elephant(p) { const E = '#8fabd8'; quad(p, E, '#cfdcf2', '#6d8abb', .85); p.ball(0, 2.1, .25, .82, E, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * 1.08, 2.15, .1, .76, E, { seg: 11, sz: .2, ry: -s * .3 }); p.ball(s * 1.1, 2.12, .25, .52, '#ffb9c9', { seg: 9, sz: .14, ry: -s * .3 }); } [[1.95, 1.05, .28], [1.65, 1.25, .26], [1.35, 1.35, .24], [1.05, 1.5, .22], [.9, 1.75, .2]].forEach(([y, z, r]) => p.ball(0, y, z, r, E, { seg: 8 })); eyes(p, 2.35, .97, .34); cheek(p, 2.02, .93, .56); },
    giraffe(p) { const Y = '#ffc94d', B = '#b8702c'; quad(p, Y, '#fff3d6', '#7a4a2b', .66); p.cyl(0, 1.3, .3, .34, 2.1, Y, { seg: 10, r2: .26 }); for (const [x, y, z] of [[-.2, 1.9, .55], [.2, 2.4, .5], [-.15, 2.9, .5], [.45, 1.15, .4], [-.55, .95, .25]]) p.ball(x, y, z, .16, B, { seg: 6, sz: .5 }); p.ball(0, 3.55, .4, .5, Y, { seg: 12 }); p.ball(0, 3.38, .85, .36, '#fff3d6', { seg: 10, sy: .75 }); for (const s of [-1, 1]) { p.cyl(s * .2, 3.95, .35, .06, .42, Y, { seg: 5 }); p.ball(s * .2, 4.42, .35, .13, B, { seg: 6 }); p.ball(s * .62, 3.72, .3, .25, Y, { seg: 7, sy: .5, sz: .4 }); } eyes(p, 3.7, .82, .24, .11); },
    turtle(p) { const S = '#8edb5e'; for (const s of [-1, 1]) for (const z of [-.6, .75]) p.ball(s * .95, .28, z, .36, S, { seg: 8, sy: .75 }); p.ball(0, .62, -.1, 1.2, '#2f8a48', { seg: 14, sy: .95 }); p.cyl(0, .42, -.1, 1.28, .22, '#ffd97a', { seg: 16 }); for (const [x, y, z] of [[0, 1.72, -.1], [-.72, 1.3, .35], [.72, 1.3, .35], [0, 1.3, .8], [-.6, 1.3, -.7], [.6, 1.3, -.7]]) p.ball(x, y, z, .3, '#66c46a', { seg: 7, sy: .55 }); p.ball(0, 1, 1.45, .56, S, { seg: 12 }); eyes(p, 1.15, 1.9, .23, .12); cheek(p, .92, 1.86, .36, .11); p.box(0, .78, 1.94, .26, .05, .05, '#4b7a34'); },
    bird(p) { const B = '#f0424f'; for (const s of [-1, 1]) { p.cyl(s * .24, 0, .1, .07, .45, '#ff9f43', { seg: 5 }); p.ball(s * .24, .06, .22, .18, '#ff9f43', { seg: 6, sy: .4, sz: 1.4 }); p.ball(s * .95, 1.35, -.05, .62, '#c92a3c', { seg: 9, sy: .5, sz: .35, rz: s * .5 }); } p.ball(0, 1.02, 0, .74, B, { seg: 13 }); p.ball(0, .95, .32, .5, '#ffe3d0', { seg: 9 }); p.ball(0, 1.95, .1, .6, B, { seg: 13 }); for (let i = -1; i < 2; i++) p.ball(i * .13, 2.6, .05, .1, '#c92a3c', { seg: 6, sy: 2.2, rz: -i * .5 }); p.cone(0, 1.85, .62, .19, .48, YEL, { seg: 7, rx: PI / 2 }); eyes(p, 2.08, .62, .25); },
    cat(p) { const O = '#ffa94f'; quad(p, O, W, W, .66); p.cyl(.5, .9, -.7, .1, 1.1, O, { seg: 6, rz: -.4 }); p.ball(0, 1.95, .2, .7, O, { seg: 14, sy: .94 }); for (const s of [-1, 1]) { p.cone(s * .43, 2.35, .2, .28, .6, O, { seg: 4, rz: -s * .25 }); p.cone(s * .43, 2.4, .3, .15, .38, '#ffb3c4', { seg: 4, rz: -s * .25 }); p.ball(s * .14, 1.76, .82, .2, W, { seg: 8, sy: .8 }); for (const k of [0, 1]) p.box(s * .62, 1.76 + k * .14, .78, .46, .04, .04, INK, { rz: s * (k * .3 - .1) }); } for (let i = -1; i < 2; i++) p.box(i * .16, 2.4, .66, .07, .24, .1, '#d9731a', { rx: -.6 }); p.ball(0, 1.88, .98, .1, '#ff5f86', { seg: 6 }); eyes(p, 2.1, .82, .28); },
    monkey(p) { const F = '#9a6238', K = '#f6d2ab'; quad(p, F, K, K, .64); for (const s of [-1, 1]) { p.ball(s * .74, 1.98, .1, .3, F, { seg: 9, sz: .5 }); p.ball(s * .75, 1.98, .2, .19, K, { seg: 7, sz: .5 }); p.ball(s * .22, 2.06, .56, .3, K, { seg: 9, sz: .7 }); } p.ball(0, 1.95, .12, .68, F, { seg: 14 }); p.ball(0, 1.72, .6, .42, K, { seg: 10, sy: .72 }); eyes(p, 2.08, .8, .22, .12); p.box(0, 1.58, 1.0, .34, .06, .05, '#a8434f'); for (let i = 0; i < 6; i++) p.ball(.75 + sin(i * .6) * .35, .7 + i * .22, -.75, .1, F, { seg: 6 }); },
    squirrel(p) { const O = '#c8682e'; for (let i = 0; i < 6; i++) p.ball(0, .7 + i * .42, -.95 - sin(i * .6) * .35, .5 + sin(i * .55) * .22, i % 2 ? '#e58a48' : O, { seg: 9, sz: .75 }); quad(p, O, '#ffeeda', '#8a431b', .58); p.ball(0, 1.75, .25, .62, O, { seg: 13 }); for (const s of [-1, 1]) { p.cone(s * .36, 2.12, .2, .2, .6, O, { seg: 6, rz: -s * .15 }); p.ball(s * .2, 1.56, .7, .22, '#ffeeda', { seg: 8 }); p.box(s * .06, 1.32, .88, .11, .18, .05, W); } p.ball(0, 1.68, .92, .1, INK, { seg: 6 }); eyes(p, 1.88, .78, .26); },
    cow(p) { const B = '#4d3a3a'; quad(p, W, '#ffe3ea', '#6b4a35', .8); p.ball(-.55, 1.25, 0, .36, B, { seg: 8 }); p.ball(.55, .95, -.3, .34, B, { seg: 8 }); p.ball(0, 2.05, .25, .74, W, { seg: 14 }); p.ball(.36, 2.28, .52, .42, B, { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .92, 2.25, .15, .32, s > 0 ? B : W, { seg: 8, sy: .55, sz: .5, rz: s * .2 }); p.cone(s * .4, 2.6, .2, .15, .52, '#f3dca6', { seg: 7, rz: -s * .35 }); p.ball(s * .27, 2.22, .88, .2, W, { seg: 8, sz: .6 }); p.ball(s * .17, 1.82, 1.27, .075, '#b4516b', { seg: 5 }); } p.ball(0, 1.76, .8, .5, '#ffb3c4', { seg: 11, sy: .72 }); eyes(p, 2.24, 1, .27, .12); p.ball(0, 1.22, .95, .17, YEL, { seg: 8 }); },
    frog(p) { const V = '#5cc83c'; for (const s of [-1, 1]) { p.ball(s * .85, .5, -.1, .5, V, { seg: 9, sy: .9 }); p.ball(s * .85, .1, .45, .34, '#4aae2e', { seg: 7, sy: .35, sz: 1.3 }); p.cyl(s * .4, 0, .6, .14, .7, V, { seg: 6 }); p.ball(s * .42, .08, .78, .24, '#4aae2e', { seg: 7, sy: .4 }); } p.ball(0, .85, 0, .85, V, { seg: 13, sy: .85 }); p.ball(0, .78, .42, .58, '#dff7b8', { seg: 10 }); p.ball(0, 1.62, .2, .86, V, { seg: 14, sy: .72 }); for (const s of [-1, 1]) { p.ball(s * .46, 2.2, .3, .34, V, { seg: 9 }); p.ball(s * .46, 2.24, .48, .25, W, { seg: 9 }); p.ball(s * .46, 2.24, .67, .13, INK, { seg: 7 }); } p.box(0, 1.46, .99, .84, .07, .07, '#a8434f'); cheek(p, 1.62, .9, .58); },
    penguin(p) { const N = '#33406b'; for (const s of [-1, 1]) { p.ball(s * .32, .1, .3, .3, '#ff9f43', { seg: 7, sy: .4, sz: 1.3 }); p.ball(s * .88, 1.15, 0, .24, N, { seg: 8, sy: 2.6, rz: s * .4 }); } p.ball(0, 1.1, 0, .82, N, { seg: 13, sy: 1.25 }); p.ball(0, 1, .28, .66, W, { seg: 11, sy: 1.25 }); p.ball(0, 2.25, .05, .64, N, { seg: 13 }); for (const s of [-1, 1]) p.ball(s * .22, 2.22, .34, .36, W, { seg: 9 }); p.cone(0, 2.1, .6, .16, .42, '#ff9f43', { seg: 6, rx: PI / 2 }); eyes(p, 2.34, .65, .22, .11); },
    butterfly(p) { for (const s of [-1, 1]) { p.ball(s * .95, 2, 0, .95, '#b46bff', { seg: 12, sz: .12, sy: .95, rz: s * .3 }); p.ball(s * .8, .95, 0, .66, '#ff8fc8', { seg: 11, sz: .12 }); p.ball(s * 1.05, 2.1, .1, .38, YEL, { seg: 9, sz: .12 }); p.ball(s * .82, .92, .08, .26, W, { seg: 8, sz: .12 }); p.cyl(s * .12, 2.6, .1, .035, .62, INK, { seg: 4, rz: -s * .4 }); p.ball(s * .36, 3.2, .1, .1, INK, { seg: 6 }); } p.ball(0, 1.35, 0, .24, '#5b3f8c', { seg: 9, sy: 3.4 }); p.ball(0, 2.3, .1, .42, '#7a57b8', { seg: 11 }); eyes(p, 2.38, .46, .17, .1); p.box(0, 2.14, .5, .18, .05, .04, W); },
    hen(p) { for (const s of [-1, 1]) { p.cyl(s * .25, 0, 0, .07, .4, '#ff9f43', { seg: 5 }); p.ball(s * .25, .06, .14, .2, '#ff9f43', { seg: 6, sy: .35, sz: 1.3 }); p.ball(s * .8, 1.05, -.1, .5, '#f1dfc2', { seg: 9, sy: .75, sz: .9 }); } p.ball(0, 1, -.1, .82, W, { seg: 13 }); for (let i = -1; i < 2; i++) p.ball(i * .22, 1.6, -.95, .26, i ? W : '#f1dfc2', { seg: 7, sy: 1.8, rx: -.5 }); p.ball(0, 2.05, .25, .56, W, { seg: 13 }); for (let i = 0; i < 3; i++) p.ball(0, 2.62 - Math.abs(i - 1) * .06, .05 + i * .22, .19, '#ea2f3c', { seg: 7 }); p.cone(0, 1.95, .74, .17, .4, '#ffb020', { seg: 6, rx: PI / 2 }); p.ball(0, 1.62, .8, .15, '#ea2f3c', { seg: 7, sy: 1.4 }); eyes(p, 2.18, .72, .24, .11); },
    snake(p) { const V = '#58c448'; for (const [y, r] of [[.26, 1], [.72, .76], [1.12, .52]]) p.ring(0, y, 0, r, .28, y === .72 ? '#8ee06a' : V, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.1, .1, .25, .85, V, { seg: 9 }); p.ball(0, 2.1, .25, .56, V, { seg: 13, sy: .8 }); eyes(p, 2.28, .7, .26, .13); p.box(0, 1.9, .95, .08, .04, .5, '#ff3d5c'); for (const s of [-1, 1]) p.box(s * .08, 1.9, 1.24, .06, .04, .24, '#ff3d5c', { ry: s * .6 }); },
    bat(p) { const B = '#75589f', D = '#4c3a70'; for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.ball(s * (.85 + i * .5), 1.55 - i * .1, 0, .62 - i * .08, D, { seg: 9, sz: .14, sy: 1.1 - i * .15 }); p.cone(s * .36, 2.35, .1, .25, .75, B, { seg: 5, rz: -s * .2 }); p.cone(s * .36, 2.38, .22, .14, .5, '#ffb3c4', { seg: 5, rz: -s * .2 }); p.cone(s * .12, 1.66, .68, .06, .2, W, { seg: 5, rx: PI }); } p.ball(0, 1.2, 0, .5, B, { seg: 11, sy: 1.35 }); p.ball(0, 2, .15, .58, B, { seg: 13 }); for (const s of [-1, 1]) p.ball(s * .22, 2.08, .6, .19, W, { seg: 8, sz: .6 }); eyes(p, 2.08, .74, .21, .1); },
    chair(p) { const O = '#e89a4c'; for (const s of [-1, 1]) for (const z of [-.7, .7]) p.box(s * .7, 0, z, .24, 1.2, .24, '#a9643a'); p.soft(0, 1.15, 0, 1.9, .3, 1.8, RED, { b: .1 }); for (const s of [-1, 1]) p.box(s * .75, 1.4, -.72, .22, 1.6, .2, O); for (const y of [1.8, 2.4]) p.box(0, y, -.72, 1.7, .36, .16, O); },
    fish: p => p.at(0, 0, 0, -.45, q => fishy('#4aa8f5', '#2f78d0')(q)), he: p => p.at(0, 0, 0, -.45, q => fishy('#ff8a2b', '#ff6a1f', 1)(q)),
    big: p => p.at(0, .1, 0, -.45, q => { fishy('#ffc22e', '#ff9d1f')(q); }, 1.35), small: p => p.at(0, .3, 0, -.45, q => fishy('#7ee0ff', '#3fb4e8')(q), .6),
    map: p => p.at(0, 0, 0, -.45, q => { const S = '#7f93ad'; q.ball(0, 1.2, 0, 1.45, S, { seg: 14, sy: .6, sz: .5 }); q.ball(.1, .98, 0, 1.2, '#f2f6fb', { seg: 12, sy: .56, sz: .5 }); q.cone(-.1, 1.7, 0, .5, 1.1, S, { seg: 5, rz: .35 }); tailV(q, -1.4, 1.3, S, 1.35); for (const s of [-1, 1]) { q.ball(.1, .8, s * .8, .5, S, { seg: 8, sy: .25, sz: .7, rz: .3 }); for (let i = 0; i < 3; i++) q.box(.38 - i * .17, 1.1, s * .69, .05, .34, .05, '#4f6078'); } side(q, 1.42, .9, .42, .1); for (let i = 0; i < 5; i++) q.cone(1.22 - Math.abs(i - 2) * .06, .98, (i - 2) * .16, .08, .22, W, { seg: 4, rx: PI }); }),
    tuoc(p) { const O = '#ff6f91'; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .2; for (let j = 0; j < 4; j++) p.ball(cos(a) * (.5 + j * .34), .75 - j * .22 + (j === 3 ? .12 : 0), sin(a) * (.5 + j * .34), .27 - j * .04, j % 2 ? '#ff93ad' : O, { seg: 7 }); } p.ball(0, 1.75, 0, .98, O, { seg: 15, sy: 1.1 }); for (const s of [-1, 1]) p.ball(s * .3, 1.6, .85, .25, W, { seg: 9, sz: .6 }); eyes(p, 1.6, 1.04, .29, .13); cheek(p, 1.25, .84, .54); p.ball(0, 1.2, .9, .12, '#a8334f', { seg: 7 }); },
    heo: p => p.at(0, 0, 0, -.45, q => { const B = '#5fa8e0'; q.ball(0, 1.25, 0, 1.25, B, { seg: 14, sy: .6, sz: .52, rz: .15 }); q.ball(.12, 1.02, 0, 1.02, '#eaf6ff', { seg: 12, sy: .55, sz: .52, rz: .15 }); q.ball(.85, 1.55, 0, .62, B, { seg: 12 }); q.ball(1.45, 1.42, 0, .42, B, { seg: 9, sy: .5, sz: .6 }); q.ball(1.45, 1.28, 0, .36, '#eaf6ff', { seg: 8, sy: .4, sz: .6 }); q.cone(-.15, 1.75, 0, .36, .8, '#4a8fc8', { seg: 5, rz: .6 }); for (const s of [-1, 1]) { q.ball(-1.35, 1.05, s * .35, .42, '#4a8fc8', { seg: 8, sy: .25, sz: .9 }); q.ball(.2, .85, s * .65, .42, '#4a8fc8', { seg: 8, sy: .3, sz: .6, rz: .5 }); } side(q, 1.68, 1.08, .43, .11); }),
    voi: p => p.at(0, 0, 0, -.45, q => { const B = '#3f7fd0'; q.ball(.1, 1.3, 0, 1.4, B, { seg: 15, sy: .82, sz: .78 }); q.ball(.22, 1, 0, 1.28, '#e8f4ff', { seg: 13, sy: .7, sz: .78 }); q.cyl(-1.5, 1.5, 0, .4, .8, B, { seg: 9, rz: .9 }); for (const s of [-1, 1]) { q.ball(-1.75, 2.05, s * .42, .5, B, { seg: 9, sy: .3, sz: .9 }); q.ball(.3, .75, s * 1.05, .5, '#2f68b8', { seg: 8, sy: .3, sz: .7 }); } q.cyl(.1, 2.35, 0, .2, .12, '#2f68b8', { seg: 9 }); side(q, 1.45, 1, .72, .13); }),
    rua: p => { const S = '#6fd0b0'; for (const s of [-1, 1]) { p.ball(s * 1.3, .8, .55, .75, S, { seg: 9, sy: .22, sz: .45, ry: s * .5, rz: -s * .3 }); p.ball(s * .9, .65, -.95, .45, S, { seg: 8, sy: .25, sz: .7 }); } p.ball(0, .95, -.1, 1.12, '#b06a35', { seg: 14, sy: .72 }); p.cyl(0, .75, -.1, 1.17, .18, '#ffe3a3', { seg: 16 }); for (const [x, y, z] of [[0, 1.68, -.1], [-.65, 1.42, .3], [.65, 1.42, .3], [0, 1.4, .7]]) p.ball(x, y, z, .27, '#e39a56', { seg: 7, sy: .55 }); p.ball(0, 1.25, 1.35, .52, S, { seg: 12 }); eyes(p, 1.4, 1.76, .22, .12); cheek(p, 1.15, 1.72, .34, .1); },
    den: p => p.at(0, 0, 0, -.45, q => { const V = '#7a5fc8'; q.ball(0, 1.2, 0, 1.15, V, { seg: 14, sy: .85, sz: .7 }); tailV(q, -1.1, 1.2, '#5b46a0', 1.1); q.ball(.75, .85, 0, .62, '#2b1d45', { seg: 10, sy: .6, sz: .85 }); for (let i = 0; i < 5; i++) q.cone(1.22 - Math.abs(i - 2) * .08, .62, (i - 2) * .2, .08, .32, W, { seg: 4 }); side(q, 1.65, .68, .48, .15); for (let i = 0; i < 6; i++) q.ball(.2 + i * .2, 2.15 + sin(i * .55) * .5, 0, .06, V, { seg: 5 }); q.ball(1.35, 2.1, 0, .3, '#fff27a', { seg: 10, }); }),
  };
  // con non
  const KID = {
    ech(p) { p.cyl(0, 0, 0, .85, 1.5, '#a9e6ff', { seg: 16 }); p.ring(0, 1.5, 0, .85, .1, W, { rx: PI / 2, seg: 16 }); for (const s of [-1, 1]) { p.ball(-.1, .8, s * .72, .42, '#4c6b3c', { seg: 10, sz: .6 }); p.ball(.45, .85, s * .72, .32, '#4c6b3c', { seg: 8, sy: .4, sz: .4 }); p.ball(-.3, .9, s * .96, .1, W, { seg: 6 }); p.ball(-.31, .9, s * 1.03, .06, INK, { seg: 5 }); } },
    buom(p) { for (let i = 0; i < 5; i++) p.ball(-.85 + i * .42, .42 + (i % 2) * .16, 0, .4, i % 2 ? '#ffe14d' : '#7ed957', { seg: 10 }); p.ball(1.05, .75, .1, .48, '#7ed957', { seg: 11 }); for (const s of [-1, 1]) { p.cyl(1.05 + s * .15, 1.1, .1, .04, .4, INK, { seg: 4, rz: -s * .3 }); p.ball(1.05 + s * .28, 1.52, .1, .09, RED, { seg: 6 }); p.ball(1.05 + s * .18, .85, .53, .1, INK, { seg: 6 }); } p.box(1.05, .6, .56, .2, .05, .04, '#a8434f'); },
    ga(p) { p.ball(0, .6, 0, .6, '#ffe04a', { seg: 12 }); p.ball(0, 1.3, .1, .48, '#ffe04a', { seg: 12 }); p.cone(0, 1.24, .52, .14, .3, '#ff9f43', { seg: 6, rx: PI / 2 }); eyes(p, 1.42, .5, .2, .1); for (const s of [-1, 1]) { p.ball(s * .58, .7, 0, .26, '#ffc928', { seg: 7, sz: .8, sy: .6 }); p.ball(s * .2, .04, .15, .16, '#ff9f43', { seg: 6, sy: .4 }); } },
    bo: p => p.at(0, 0, 0, 0, q => M.cow(q), .62), meo: p => p.at(0, 0, 0, 0, q => M.cat(q), .62),
  };
  // món ăn
  const FOOD = {
    ca: p => p.at(0, .1, 0, 0, q => fishy('#7fb8e8', '#4a86c4')(q), .85), hat(p) { p.ball(0, .7, 0, .72, '#8a4b22', { seg: 12, sy: .95 }); p.ball(0, .42, 0, .7, '#d9a56a', { seg: 12, sy: .6 }); p.cone(0, 1.25, 0, .16, .3, '#5f3114', { seg: 6 }); },
    chuoi(p) { for (const [z, y] of [[-.24, .2], [.24, 0]]) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * 1.05, 1.2 + y - cos(a) * .95, z, .34 - Math.abs(i - 4) * .05, i % 8 ? '#ffd21a' : '#7a5a2f', { seg: 8 }); } },
    co(p) { for (let i = 0; i < 16; i++) p.cone((i % 6 - 2.5) * .22, .15, (i % 3 - 1) * .25, .13, 1.2 + (i * 7 % 5) * .12, i % 2 ? '#5cc54a' : '#3f9e3a', { seg: 5, rz: -(i % 6 - 2.5) * .16 }); p.cyl(0, .3, 0, .62, .22, RED, { seg: 12 }); },
    thit(p) { p.ball(0, .95, 0, .85, '#c9503f', { seg: 12, sy: .85 }); p.ball(0, 1, .35, .6, '#ff9a8a', { seg: 10, sy: .8 }); p.cyl(.75, .95, 0, .15, .95, '#fff6e6', { seg: 7, rz: -PI / 2 }); for (const s of [-1, 1]) p.ball(1.7, .95 + s * .15, 0, .21, '#fff6e6', { seg: 7 }); },
  };
  // đầu thú khổng lồ há miệng cho bé soi răng
  const MAW = { bo: ['#ffffff', '#ffb3c4', 0], tho: ['#f1e6dc', '#ffffff', 0], sutu: ['#ffc04d', '#fff0d0', 1], casau: ['#5fae4a', '#7cc963', 1] };
  const maw = (k, st) => p => {
    const [c, sn, sharp] = MAW[k], n = sharp ? 7 : 6, tooth = (q, y, d) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (2.5 / n); if (sharp) q.cone(x, y, 1.72, .19, .72, W, { seg: 5, rx: d < 0 ? PI : 0 }); else q.box(x, d < 0 ? y - .56 : y, 1.72, .36, .56, .24, W); } };
    if (k === 'sutu') for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * 2.05, 3.2 + sin(a) * 1.95, -.9, .85, i % 2 ? '#c9601f' : '#e8802c', { seg: 8 }); }
    p.ball(0, 1.3, -1.6, 1.7, c, { seg: 12 }); p.ball(0, 3.5, -.5, 1.75, c, { seg: 15 }); p.soft(0, 2.85, .65, 3, 1, 2.4, sn, { b: .35 }); p.box(0, 1.2, .1, 2.3, 1.8, 1.2, '#8c2f45', { flat: 1 }); tooth(p, 2.9, -1);
    for (const s of [-1, 1]) {
      p.ball(s * .7, 4.15, .95, .42, W, { seg: 10 }); p.ball(s * .66, 4.15, 1.3, .22, INK, { seg: 8 }); p.ball(s * .45, 3.6, 1.8, .13, k === 'casau' ? '#2f6b26' : '#b4516b', { seg: 6 });
      if (k === 'bo') { p.cone(s * .95, 4.8, -.5, .32, 1, '#f3dca6', { seg: 8, rz: -s * .5 }); p.ball(s * 2, 3.9, -.6, .65, '#4d3a3a', { seg: 9, sy: .5, sz: .5 }); } if (k === 'tho') { p.ball(s * .7, 5.9, -.6, .42, c, { seg: 10, sy: 3.2, sz: .6, rz: -s * .15 }); p.ball(s * .7, 5.9, -.38, .24, '#ff9cb8', { seg: 8, sy: 4, sz: .6, rz: -s * .15 }); }
      if (k === 'sutu') p.ball(s * 1.3, 4.9, -.4, .5, c, { seg: 9 }); if (k === 'casau') p.ball(s * .7, 4.35, .6, .55, c, { seg: 9 });
    }
    if (k === 'bo') p.ball(1, 4.3, .1, .8, '#4d3a3a', { seg: 9 }); if (k === 'casau') for (let i = 0; i < 4; i++) p.cone(0, 5.1 - i * .1, -.4 - i * .5, .3, .6, '#3f8a34', { seg: 5 });
    p.part(0, 1.15, -.2, q => { q.soft(0, -.75, .9, 2.8, .75, 2.4, sn === '#ffffff' ? c : sn, { b: .3 }); tooth({ cone: (x, y, z, ...a) => q.cone(x, y, z + .25, ...a), box: (x, y, z, ...a) => q.box(x, y, z + .25, ...a) }, -.05, 1); q.ball(0, 0, .9, .8, '#ff7a94', { seg: 10, sy: .22 }); }, (g, t) => { const u = st.an ? .5 + .5 * sin(t * 16) : .06 + .06 * sin(t * 2); g.position.y = 1.15 + u * .75; });
  };
  const lup = p => p.at(1.15, .1, 0, 0, q => { q.ring(0, 1.15, 0, .66, .14, '#ff7a3c', { seg: 18 }); q.cyl(0, -.3, 0, .13, .85, '#7a4a2b', { seg: 8 }); q.ball(-.25, 1.4, 0, .1, W, { seg: 6 }); });
  const weed = p => { for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) p.ball((k - 1.5) * .55 + sin(i * 1.1 + k) * .18, .25 + i * .42, (k % 2) * .3 - .15, .24, k % 2 ? '#3fae58' : '#62d07a', { seg: 7, sy: 1.3, sz: .5 }); }, coral = (c = '#ff6f9c') => p => { for (const [x, h, r] of [[0, 2, 0], [-.6, 1.4, .5], [.6, 1.5, -.5], [-.25, 1.7, .22], [.3, 1.8, -.22]]) { p.cyl(x * .4, 0, 0, .2, h, c, { seg: 7, rz: r }); p.ball(x * .4 - sin(r) * h, cos(r) * h, 0, .28, c, { seg: 7 }); } };
  const bubs = p => { for (const [x, y, r] of [[-.4, .6, .55], [.5, 1.05, .45], [-.1, 1.65, .32], [.35, 2.05, .2]]) { p.ball(x, y, 0, r, '#c9f3ff', { seg: 12, flat: 1 }); p.ball(x - r * .3, y + r * .35, r * .8, r * .25, W, { seg: 6 }); } };
  const JUNK = {
    chai(p) { p.at(0, .55, 0, .4, q => { q.cyl(.6, 0, 0, .45, 1.4, '#5fd0a8', { seg: 12, rz: PI / 2 }); q.cyl(-.75, 0, 0, .43, .5, '#5fd0a8', { seg: 12, rz: PI / 2, r2: .18 }); q.cyl(-1.2, 0, 0, .22, .28, RED, { seg: 9, rz: PI / 2 }); q.cyl(.25, 0, 0, .47, .6, W, { seg: 12, rz: PI / 2 }); }); },
    tui(p) { p.soft(0, 0, 0, 1.5, 1.5, .8, '#f4f0ff', { b: .3 }); for (const s of [-1, 1]) p.ring(s * .4, 1.6, 0, .32, .08, '#f4f0ff', { seg: 12 }); p.box(0, .5, .41, .8, .4, .04, '#ff7aa2'); }, lon(p) { p.cyl(0, .06, 0, .55, 1.4, RED, { seg: 14 }); p.cyl(0, 1.44, 0, .5, .08, '#d9dde8', { seg: 14 }); p.cyl(0, 0, 0, .5, .08, '#d9dde8', { seg: 14 }); p.cyl(0, .5, 0, .57, .4, W, { seg: 14 }); p.ball(0, 1.55, .15, .13, '#8b93a7', { seg: 6, sy: .4 }); },
  };
  const NEED = {
    nuoc(p) { p.ball(0, .75, 0, .75, '#2f9bf0', { seg: 13 }); p.cone(0, 1.1, 0, .66, 1.2, '#2f9bf0', { seg: 13 }); p.ball(-.28, .9, .6, .16, W, { seg: 7 }); }, rong: weed, khi: bubs,
    mu(p) { p.cyl(0, 0, 0, 1.05, .14, INK, { seg: 16 }); p.cyl(0, .1, 0, .65, 1.2, INK, { seg: 14 }); p.cyl(0, .15, 0, .68, .28, RED, { seg: 14 }); }, xe(p) { p.soft(0, .3, 0, 2, .6, 1, '#ff4d5e', { b: .15 }); p.soft(-.1, .85, 0, 1.1, .55, .9, '#cdeeff', { b: .15 }); for (const x of [-.6, .6]) for (const s of [-1, 1]) p.cyl(x, .3, s * .5 - .08, .3, .16, INK, { seg: 10, rx: PI / 2 }); },
    bong(p) { p.ball(0, .85, 0, .85, W, { seg: 14 }); for (const [x, y, z] of [[0, .9, .8], [-.7, 1.2, .3], [.7, 1.2, .3], [-.5, .4, .5], [.5, .4, .5], [0, 1.65, .1]]) p.ball(x, y, z, .24, INK, { seg: 7 }); }, giay(p) { p.soft(-.35, .15, 0, .9, 1.1, .8, '#ff9f43', { b: .2 }); p.soft(.25, .15, 0, 1.7, .6, .8, '#ff9f43', { b: .25 }); p.box(.1, 0, 0, 2, .2, .9, W); for (let i = 0; i < 3; i++) p.box(.1 + i * .28, .72 - i * .04, 0, .1, .1, .5, W); },
  };

  // ---------- bụi cây, và phần ló ra khỏi bụi
  const bush = p => { for (const [x, y, z, r, c] of [[0, .9, 0, 1.25, '#4fae5a'], [-1.25, .65, .1, .95, '#5fc268'], [1.25, .65, .1, .95, '#46a052'], [-.65, 1.5, -.1, .85, '#5fc268'], [.7, 1.5, -.1, .85, '#55b85f'], [0, .5, .7, .9, '#5fc268']]) p.ball(x, y, z, r, c, { seg: 10 }); for (const [x, y, z] of [[-.9, 1.1, .9], [.8, 1, .95], [0, 1.5, 1], [-1.6, .9, .7], [1.6, .6, .8]]) p.ball(x, y, z, .15, '#ff9fc4', { seg: 6 }); };
  const LO = {
    ears(p) { for (const s of [-1, 1]) { p.ball(s * .45, 3, 0, .32, W, { seg: 10, sy: 3.6, sz: .6, rz: -s * .16 }); p.ball(s * .45, 3, .16, .18, '#ff9cb8', { seg: 8, sy: 4.4, sz: .5, rz: -s * .16 }); } }, trunk(p) { const E = '#8fabd8'; for (let i = 0; i < 13; i++) { const u = i / 12; p.ball(sin(u * 2.6) * .55, 1.7 + u * 2.4, 0, .42 - u * .14, E, { seg: 9 }); } for (let i = 1; i < 4; i++) p.ball(.28 + i * .25, 4.1 + (i > 2 ? -.05 : .08), 0, .28, E, { seg: 8 }); p.ball(1.22, 4.05, 0, .19, '#ffb9c9', { seg: 7 }); },
    neck: p => p.at(0, .75, 0, 0, M.giraffe), shell(p) { p.ball(0, 1.75, 0, 1.5, '#1f6b3a', { seg: 14, sy: 1.05 }); for (const [x, y, z] of [[0, 3.2, 0], [-.85, 2.75, .5], [.85, 2.75, .5], [0, 2.65, 1.1]]) p.ball(x, y, z, .42, '#ffd97a', { seg: 7, sy: .6 }); }, wings(p) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.ball(s * (.75 + i * .32), 2.75 + (3 - i) * .22, -i * .04, .85 - i * .08, i % 2 ? '#c92a3c' : '#f0424f', { seg: 9, sy: .34, sz: .2, rz: s * (1.15 - i * .25) }); },
  };
  const hide = (o, k, part) => p => {
    p.part(0, 0, -2.9, q => q.at(0, 0, 0, 0, M[k], part ? 1 : 1.05), (g, t) => { if (part) g.visible = !!o.up; const y = o.up ? 1.75 + Math.abs(sin(t * 7)) * .35 : part ? 0 : ({ giraffe: .1, bird: .9, turtle: 1.35, fish: 1.3 }[k] || .85); g.position.y += (y - g.position.y) * .25; });
    if (part) p.part(0, 0, -2.9, LO[part], (g, t) => { g.visible = !o.up; g.rotation.z = sin(t * 3) * .06; });
    p.part(0, 0, -1.75, bush, (g, t) => { const u = t % 2.4; g.rotation.z = u < .9 ? sin(u * 28) * .035 : 0; });
  };
  // nơi ở: sân khấu nhỏ phía sau bệ
  const LAND = {
    bien(p) { p.cyl(0, 0, -2.6, 2.7, .22, '#f2d9a0', { seg: 22 }); p.cyl(0, .12, -2.6, 2.4, .16, '#2f9be8', { seg: 22, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(-1.8 + i * .6, .3, -4.4 + (i % 2) * .3, .42, i % 2 ? '#5fc3ff' : W, { seg: 8, sy: .7 }); for (const s of [-1, 1]) p.ball(s * 1.6, .3, -1.7, .3, W, { seg: 7, sy: .4 }); },
    can(p) { p.ball(0, 0, -2.9, 2.6, '#7ed05f', { seg: 16, sy: .22 }); for (const s of [-1, 1]) { p.cyl(s * 1.9, .1, -4, .2, 1.6, '#8a5a34', { seg: 7 }); p.ball(s * 1.9, 2.4, -4, 1, '#4aa84e', { seg: 10 }); } for (let i = 0; i < 5; i++) p.ball(-1.6 + i * .8, .5, -1.6, .14, ['#ff7aa2', YEL, W][i % 3], { seg: 6 }); },
    rung(p) { p.cyl(0, 0, -2.6, 2.7, .2, '#4f9e4a', { seg: 20 }); for (const [x, z, s] of [[-2, -3.6, 1], [2, -3.6, 1.05], [-.8, -4.4, 1.25], [.9, -4.4, 1.15]]) { p.cyl(x, 0, z, .2, 1.2, '#8a5a34', { seg: 6 }); for (let i = 0; i < 3; i++) p.cone(x, .9 * s + i * .85 * s, z, (1.05 - i * .24) * s, 1.3 * s, i % 2 ? '#57b84a' : '#2f8745', { seg: 8 }); } },
    bang(p) { p.cyl(0, 0, -2.6, 2.7, .24, '#eefaff', { seg: 9 }); for (const [x, z, r, h] of [[-1.7, -3.9, 1, 3], [0, -4.5, 1.2, 3.9], [1.8, -3.9, .95, 2.6]]) { p.cone(x, 0, z, r, h, '#a9dcf7', { seg: 6 }); p.cone(x, h * .55, z, r * .47, h * .46, W, { seg: 6 }); } },
  };
  const crate = p => { p.box(0, 0, 0, 1.9, 1.6, 1.6, '#d99a55'); for (const y of [.12, 1.2]) for (const z of [-.83, .83]) p.box(0, y, z, 2, .26, .06, '#a9643a'); p.sign(0, .42, .87, '?', { w: 1, h: .8, bg: '#fff3d6', fg: '#e2403a', board: false }); p.at(0, 0, 0, PI, q => q.sign(0, .42, .87, '?', { w: 1, h: .8, bg: '#fff3d6', fg: '#e2403a', board: false })); for (const s of [-1, 1]) for (const z of [-.84, .84]) p.box(s * .85, 0, z, .2, 1.6, .06, '#a9643a'); };
  // bạn lạ để bé tạo: màu, tai, cánh
  const HUE = { red: '#f0525c', blue: '#4a90f0', green: '#6fd04c' };
  const odd = s => p => { const f = HUE[s.col] || '#e9e2d6'; p.ball(0, 1.5, 0, 1.4, f, { seg: 16, sy: 1.05 }); p.ball(0, 1.2, .72, .85, '#fff6e6', { seg: 11 }); for (const k of [-1, 1]) { p.ball(k * .6, .15, .35, .5, f, { seg: 9, sy: .45, sz: 1.3 }); p.ball(k * .45, 2.1, 1.1, .32, W, { seg: 10 }); p.ball(k * .43, 2.1, 1.38, .16, INK, { seg: 7 }); if (s.ears === 'ears') { p.ball(k * .6, 3.7, 0, .32, f, { seg: 9, sy: 3.4, rz: -k * .18 }); p.ball(k * .6, 3.7, .2, .17, '#fff6e6', { seg: 8, sy: 4.4, rz: -k * .18 }); } if (s.ears === 'shortEars') p.ball(k * .85, 2.75, 0, .42, f, { seg: 9 }); if (s.wings === 'wings') for (let i = 0; i < 3; i++) p.ball(k * (1.6 + i * .4), 2.2 - i * .3, -.4, .85 - i * .1, '#fff1a8', { seg: 9, sy: .45, sz: .2, rz: k * (.7 - i * .35) }); } p.ball(0, 1.7, 1.38, .15, '#ff7f9f', { seg: 7 }); p.box(0, 1.38, 1.46, .5, .08, .06, '#a8434f'); };
  const pot = c => p => { p.cyl(0, .1, 0, .75, 1.2, '#e8edf5', { seg: 14, r2: .9 }); p.cyl(0, 1.28, 0, .84, .1, c, { seg: 14, flat: 1 }); for (const [a, h] of [[-.5, .7], [.1, .95], [.6, .5]]) { p.box(sin(a) * .86, 1.3 - h, cos(a) * .86, .26, h, .14, c, { ry: a, flat: 1 }); } };
  const slash = p => { p.box(0, 1.1, 1, 3, .3, .12, '#e2403a', { rz: .7, flat: 1 }); };
  const PICK = { red: pot(HUE.red), blue: pot(HUE.blue), green: pot(HUE.green), ears: p => { p.cyl(0, .1, 0, .7, .4, WOOD, { seg: 12 }); for (const k of [-1, 1]) { p.ball(k * .38, 1.7, 0, .28, W, { seg: 9, sy: 4.2, rz: -k * .15 }); p.ball(k * .38, 1.7, .2, .15, '#ff9cb8', { seg: 7, sy: 5.6, rz: -k * .15 }); } }, shortEars: p => { p.cyl(0, .1, 0, .7, .4, WOOD, { seg: 12 }); for (const k of [-1, 1]) { p.ball(k * .5, .8, 0, .42, W, { seg: 9 }); p.ball(k * .5, .8, .3, .24, '#ff9cb8', { seg: 7 }); } }, wings: p => p.at(0, -1.35, 0, 0, LO.wings, .85), noWings: p => { p.at(0, -1.35, 0, 0, LO.wings, .85); slash(p); } };

  // ---------- tàu ngầm có bánh xe
  const tau = (p, wheel) => {
    const D = '#ffb02e'; p.soft(0, .5, 0, 2.1, 1.05, 4.1, YEL, { b: .45 }); p.box(0, .62, 0, 2.14, .2, 3.3, W); p.ball(0, 1.05, 1.75, .85, YEL, { seg: 12, sy: .72 }); p.ball(0, 1.12, 2.2, .52, '#bfeaff', { seg: 11, sy: .85 }); p.box(0, 1.45, 0, 1.5, .1, 1.9, '#6b4a35', { flat: 1 });
    for (const s of [-1, 1]) { p.box(s * .92, 1.35, -.05, .2, .5, 2.2, D); for (const z of [-.95, .05, 1.05]) { p.cyl(s * 1.03, 1.02, z, .25, .08, W, { seg: 10, rz: -s * PI / 2 }); p.cyl(s * 1.07, 1.02, z, .17, .08, '#5fc3ff', { seg: 10, rz: -s * PI / 2 }); } p.ball(s * .55, .85, 2.35, .19, '#fff6b0', { seg: 7 }); wheel(s * 1.1, 1.25, .5, RED); wheel(s * 1.1, -1.25, .5, RED); p.ball(s * .75, 1.1, -2, .5, D, { seg: 7, sy: .2, sz: .9 }); }
    p.box(0, 1.35, -1.15, 1.9, .95, .25, D); p.cyl(-.6, 2.2, -1.2, .1, 1, '#8b93a7', { seg: 7 }); p.cyl(-.6, 3.1, -1.2, .14, .45, '#8b93a7', { seg: 7, rx: PI / 2 }); p.ball(.55, 2.45, -1.2, .24, '#ff3d4f', { seg: 8 }); p.ball(0, 1, -2.25, .2, '#8b93a7', { seg: 7 }); for (let i = 0; i < 3; i++) p.box(cos(i * 2.09) * .3, 1 + sin(i * 2.09) * .3 - .15, -2.32, .62, .28, .07, RED, { rz: i * 2.09 }); p.ring(0, 1.7, -1.35, .42, .13, RED, { seg: 14, ry: PI });
  };
  C.car({ id: 'g_cuuho_tau', name: 'Tàu cứu hộ', icon: '🛟', speed: 24, seat: [-.42, .95, -.1], seat2: [.42, .95, .05], build: tau });
  const tauNho = p => p.at(0, 0, 0, PI / 2, q => tau(q, (x, z, r, c) => { q.cyl(x - .14, r, z, r, .28, INK, { seg: 10, rz: -PI / 2 }); q.cyl(x + (x > 0 ? .12 : -.2), r, z, r * .5, .1, c, { seg: 8, rz: -PI / 2 }); }));

  // ---------- cá voi khổng lồ, mặt quay về nam. Khi ngủ thì trông như hòn đảo
  const whale = st => p => {
    const B = '#3f7fd0'; p.ball(0, 2.2, 0, 3.3, B, { seg: 20, sy: .82, sz: 1.25 }); p.ball(0, 1.5, .45, 3.1, '#e8f4ff', { seg: 18, sy: .7, sz: 1.24 }); p.ball(0, 2.7, -4.2, 1.2, B, { seg: 12, sz: 1.8 }); for (const s of [-1, 1]) { p.ball(s * 1.3, 3.6, -6.2, 1.4, B, { seg: 11, sy: .28, sz: .7, ry: s * .4 }); p.ball(s * 3.5, 1.2, .3, 1.3, '#2f68b8', { seg: 10, sy: .25, sz: .7, rz: -s * .4 }); p.ball(s * 2.35, 1.95, 2.85, .3, '#ff9fb2', { seg: 8, sz: .5 }); } p.cyl(0, 4.75, -.3, .45, .25, '#2f68b8', { seg: 12 });
    for (let i = -3; i < 4; i++) p.box(i * .45, 1.75 + Math.abs(i) * .1, 4.12 - Math.abs(i) * .16, .5, .1, .12, '#2b4c86', { rz: i * .16, ry: i * .2 });
    if (st.dao) { p.at(-1.5, 4.35, -.6, .4, coral('#ff7a9c'), .55); p.at(1.4, 4.4, -1, 0, coral('#ffa94f'), .5); p.at(.3, 4.8, .9, 0, weed, .4); for (const [x, y, z, c] of [[-2.2, 3.7, .9, '#ffb347'], [2.1, 3.8, .8, '#ff8fab'], [.8, 4.3, 1.9, '#ffe14d']]) p.ball(x, y, z, .3, c, { seg: 7, sy: .5 }); }
    for (const s of [-1, 1]) p.part(s * 1.75, 2.75, 3.05, q => { q.ball(0, 0, 0, .55, W, { seg: 12 }); q.ball(0, 0, .35, .33, INK, { seg: 10 }); q.ball(.12, .15, .62, .11, W, { seg: 6 }); }, (g, t) => { const u = t % 2.6; g.visible = st.dao ? u < .7 : u > .12; });
    for (const s of [-1, 1]) p.part(s * 1.75, 2.75, 3.25, q => { for (let i = -3; i < 4; i++) q.ball(i * .14, -.22 + i * i * .028, .12 - i * i * .012, .1, '#1d3a70', { seg: 6 }); }, (g, t) => { const u = t % 2.6; g.visible = st.dao ? u >= .7 : u <= .12; });
  };


  async function steps(m, lv) {
    const P = C.player, TH = window.THREE, Z = C.blocks.zoo, B = C.blocks.beach, L1 = lv === 1, W3 = C.W, hero = () => C.hero.a && C.hero.a.root, em = () => C.pal.a && C.pal.a.root;
    const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, bot = () => C.auto && C.auto !== 'walk', stand = async (x, z) => { if (bot()) C.tp(x, z); else await m.walk(x, z); P.yaw = PI; }, loop = f => { W3.ticks.add(f); m.clean(() => W3.ticks.delete(f)); return () => W3.ticks.delete(f); };
    const goc = (b, p) => p.part(0, .05, 0, q => q.box(0, 0, 0, .02, .02, .02, W), g => { b.g = g; }), vt = new TH.Vector3(), theo = (b, r, x, y, z) => { const f = () => { if (!r.g.parent) { W3.ticks.delete(f); return; } if (!b.g || !b.g.parent) return; b.g.updateWorldMatrix(true, false); b.g.localToWorld(vt.set(x, 0, z)); r.g.position.set(vt.x, y + .14, vt.z); }; W3.ticks.add(f); m.clean(() => W3.ticks.delete(f)); };
    const cl = (s) => s.split(' '), miss = (a, ks) => ks.find(k => !fits(a, k)), sg = { skill: 'en.manhmoi' };
    const hop = async (r, x, y, z, ms = 700, arc = 2) => { await r.move(x, y, z, ms, arc); G.sfx('pop'); };
    const put = () => m._last || { x: P.x, z: P.z };

    // ================= mở đầu: tàu cứu hộ chạy vào sân, còi kêu
    lock(); C.pal.spot = { x: Z.x + 5.6, z: Z.z + 11.4 }; m.shot({ x: Z.x, z: Z.z + 8, y: 1.8, yaw: 0, dist: 16, pitch: .34 }); stand(Z.x + 3.6, Z.z + 11).catch(() => {});
    const tau1 = m.prop(tauNho, Z.x - 15, 0, Z.z + 8, { sr: 2 }), chay = tau1.move(Z.x - 1.5, 0, Z.z + 8, 1900); chay.catch(() => {}); G.sfx('star'); await m.say(T.tau); await chay;
    const rung = loop(t => { tau1.g.position.y = .14 + Math.abs(sin(t * 18)) * .1; }); await m.say(T.keu); rung(); tau1.g.position.y = .14; await m.say(T.truoc); tau1.move(Z.x - 16, 0, Z.z + 8, 1300).then(() => tau1.remove()).catch(() => {}); free();

    // ================= HỒI 1: ai nấp sau bụi cây (manh mối tiếng Anh)
    if (L1) {
      const k = one(Object.keys(PEEK)), os = [k, ...some(Object.keys(PEEK).filter(x => x !== k), 2)].map((x, i) => { const o = { ok: !i, x, y: 4 }; o.build = hide(o, PEEK[x], x); return o; });
      await m.choose({ ...sg, key: 'lo-' + k, label: `${CLUE[k][0]} Tìm bụi cây có ${WHO[PEEK[k]][1]}`, gap: 7, shot: { dist: 18.5, pitch: .4, y: 2.4 }, options: os, ask: again => m.say(again ? en(k) : [P0.peek, en(k)]), explain: async o => { o.up = 1; G.sfx('pop'); await m.say([chose(PEEK[o.x]), P0.hint, en(k), ...why(k)]); o.up = 0; }, brief: () => m.say(en(k)), after: async o => { o.up = 1; G.sfx('pop'); await m.say(isIt(PEEK[k])); } });
    } else if (lv === 2) {
      const [a, ks, no] = one(MID), K = cl(ks), os = [a, ...cl(no)].map((x, i) => { const o = { ok: !i, x, y: 4 }; o.build = hide(o, x); return o; });
      await m.choose({ ...sg, key: 'doan-' + a, label: `Nghe ${K.map(k => CLUE[k][0]).join(' ')} → ${WHO[a][1]}`, gap: 7, shot: { dist: 18.5, pitch: .4, y: 2.4 }, options: os, ask: again => m.say([...(again ? [] : [P0.who]), ...K.map(en)]), explain: async o => { const k = miss(o.x, K); o.up = 1; await m.say([chose(o.x), P0.hint, en(k), ...why(k)]); o.up = 0; }, brief: () => m.say(K.map(en)), after: async o => { o.up = 1; G.sfx('pop'); await m.say(isIt(a)); } });
    } else {
      const [a, ks, no] = one(OUT), K = cl(ks), sp = [[-8, 3.6], [-3.9, 4.6], [0, 3.2], [3.9, 4.6], [8, 3.6]].map(([x, z]) => ({ x: Z.x + x, z: Z.z + z }));
      await m.collect({ ...sg, key: 'loai-' + a, label: `Loại dần: ${K.map(k => CLUE[k][0]).join(' ')} → ${WHO[a][1]}`, spots: G.shuffle(sp), shot: { x: Z.x, z: Z.z + 7.5, y: 1.8, yaw: 0, dist: 20, pitch: .48 }, items: [a, ...cl(no)].map((x, i) => ({ ok: !!i, x, build: M[x], y: 3 })), ask: again => m.say([...(again ? [] : [P0.out]), ...K.map(en)]), explain: o => [chose(o.x), ...K.map(en), P0.stay], brief: () => K.map(en),
        found: o => { const s = put(), r = m.prop(M[o.x], s.x, 0, s.z, { sr: .9 }), e = s.x > Z.x ? 1 : -1; r.g.rotation.y = e * PI / 2; let d; (async () => { for (let i = 1; i < 4; i++) { d = s.x + e * i * 5; await r.move(d, 0, s.z - i * .4, 430, 1.4); } r.remove(); })().catch(() => {}); return m.nap(150); }, after: () => m.say([isIt(a), P0.fit]) });
    }

    // ================= HỒI 2: chăm các bạn thú
    if (L1) {
      const [who, ex] = one([[['meo', one(['bo', 'tho'])], 'chuoi'], [['soc', one(['bo', 'tho'])], 'ca'], [['meo', 'khi'], 'hat'], [['khi', 'tho'], 'ca']]), F = { meo: 'ca', bo: 'co', tho: 'co', soc: 'hat', khi: 'chuoi' }, L = [...who, ex === 'chuoi' ? 'khi' : ex === 'hat' ? 'soc' : 'meo'];
      const bins = L.map(k => { const b = { id: F[k], k, y: 4 }; b.build = p => p.part(0, 0, -2.5, M[A[k][1]], (g, t) => { g.position.y = b.no ? Math.abs(sin(t * 8)) * .7 : Math.abs(sin(t * 2.4)) * .08; const u = b.no ? 1.08 : 1; g.scale.set(u * (b.no ? 1.12 : 1), u, u * (b.no ? 1.12 : 1)); }); return b; });
      await m.sort({ key: 'an-' + [...L].sort().join('-'), label: 'Đưa thức ăn cho ' + L.map(k => low(nm(k))).join(', '), gap: 7, shot: { dist: 18, pitch: .42 }, bins, items: L.map(k => ({ k, bin: F[k], build: FOOD[F[k]] })), ask: P0.feed, explain: (it, b) => [...(EATS.includes(b.k + it.bin) ? [] : [nm(b.k), P0.nofeed]), nm(b.k), FEED[b.id]], brief: it => [nm(it.k), FEED[it.bin]],
        placed: async it => { const b = bins.find(x => x.id === it.bin), s = put(), f = m.prop(FOOD[it.bin], P.x, 2.6, P.z, { shadow: false }); m.carry(null); const bay = f.move(s.x, 1.4, s.z - 1.6, 450, 1); bay.catch(() => {}); await bay; f.remove(); b.no = 1; G.sfx('pop'); await m.say([nm(it.k), FEED[it.bin]]); } });
    } else if (lv === 2) {
      // soi răng: thú khổng lồ há miệng ở giữa, bé cầm kính lúp chạy tới xe cỏ hoặc đĩa thịt
      let big = null, st = {}; const g = some(['bo', 'tho'], 2), t = some(['sutu', 'casau'], 2), L = G.shuffle([g[0], t[0], one([g[1], t[1]])]), dia = f => p => { p.box(0, .1, -2.4, 3, .5, 2, WOOD); p.box(0, .6, -2.4, 3.2, .14, 2.2, '#fff6e6'); for (const x of [-.75, .75]) p.at(x, .7, -2.4, 0, FOOD[f], .95); };
      await m.sort({ key: 'soi-rang', label: 'Nhìn răng đoán thức ăn', gap: 14.6, keep: true, shot: { dist: 20, pitch: .3, y: 2.9 }, bins: [{ id: 'p', build: dia('co'), y: 4 }, { id: 'm', build: dia('thit'), y: 4 }], items: L.map(k => ({ k, bin: MAW[k][2] ? 'm' : 'p', build: lup })), ask: [P0.teeth, P0.teeth2],
        show: async it => { if (!big || big.k !== it.k) { if (big) big.remove(); st = {}; big = m.prop(maw(it.k, st), Z.x, -5, Z.z + 1.9, { sr: 2.4 }); big.k = it.k; big.move(Z.x, 0, Z.z + 1.9, 600).catch(() => {}); G.sfx('pop'); } await m.say(nm(it.k)); }, explain: it => [nm(it.k), TOOTH[it.bin]],
        placed: async it => { const s = put(), f = m.prop(FOOD[it.bin === 'p' ? 'co' : 'thit'], s.x, 1, s.z, { shadow: false, s: 1.1 }); await f.move(Z.x, 1.2, Z.z + 3.6, 650, 2.4); f.remove(); st.an = 1; G.sfx('pop'); await m.nap(900); st.an = 0; const x = big; big = null; await x.move(Z.x, -6, Z.z + 1.9, 380); x.remove(); } });
      // con non lạc mẹ
      const kids = [...some(['ech', 'buom', 'ga'], 2), one(['bo', 'meo'])], bins = kids.map(k => { const b = { id: k, k, y: 4 }; b.build = p => { goc(b, p); p.part(0, 0, -2.6, M[A[k][1]], (g, t) => { g.position.y = b.vui ? Math.abs(sin(t * 7)) * .6 : 0; g.rotation.y = b.vui ? 0 : sin(t * 1.7) * .35; }); }; return b; }), con = {};
      await m.sort({ key: 'con-' + [...kids].sort().join('-'), label: 'Tìm con cho ' + kids.map(k => low(nm(k))).join(', '), gap: 7, shot: { dist: 18, pitch: .42 }, bins, items: kids.map(k => ({ k, bin: k, build: KID[k] })), ask: P0.baby, show: it => m.say(BABY[it.k][0]), explain: (it, b) => [BABY[it.k][0], P0.notof, nm(b.k), BABY[it.k][1]], brief: it => BABY[it.k][1],
        placed: async it => { const s = put(), r = con[it.k] = m.prop(KID[it.k], P.x, 2.6, P.z, { sr: .5 }); m.carry(null); const b = bins.find(b => b.k === it.k); b.vui = 1; await hop(r, s.x + 1.9, 0, s.z - 1.5, 600, 1); theo(b, r, 1.9, 0, -1.5); await m.say([BABY[it.k][0], P0.into, nm(it.k)]); } });
      Object.values(con).forEach(r => r.remove());
    } else {
      // thùng bí mật: nghe manh mối trong thùng, rồi mới biết nhà của bạn ấy
      const BOX = { elephant: ['trunk', 'rung', 'voi'], penguin: ['wings noFly', 'bang', 'canhcut'], fish: ['swim noLegs', 'bien', 'ca'], bird: ['wings fly', 'rung', 'chim'] }, L = ['penguin', 'fish', one(['elephant', 'bird'])], ra = [], NHA = ['bien', 'rung', 'bang'].map(id => { const b = { id, y: 4.4 }; b.build = p => { LAND[id](p); goc(b, p); }; return b; });
      await m.sort({ key: 've-nha-3', skill: 'kh.traidat', label: 'Nghe manh mối, đưa thùng về đúng nơi ở', gap: 7.2, shot: { dist: 18.5, pitch: .42 }, bins: NHA, items: L.map(a => ({ a, k: BOX[a][2], K: cl(BOX[a][0]), bin: BOX[a][1], build: crate })), ask: P0.home, show: it => m.say(it.K.map(en)), explain: (it, b) => [HOME[b.id][0], P0.hint, ...it.K.map(en)], brief: it => [nm(it.k), HOME[it.bin][1]],
        placed: async it => { const s = put(), c = m.prop(crate, P.x, 2.6, P.z, { shadow: false }); m.carry(null); await c.move(s.x, .2, s.z - 2.6, 600, 1.4); await m.tween(260, u => { c.g.scale.set(1 + u * .4, 1 - u * .9, 1 + u * .4); }); c.remove(); const r = m.prop(M[it.a], s.x, .2, s.z - 2.6, {}); ra.push(r); G.sfx('star'); r.move(s.x, .2, s.z - 2.6, 600, 1.5).then(() => theo(NHA.find(b => b.id === it.bin), r, 0, .2, -2.6)).catch(() => {}); await m.say(isIt(it.a)); } });
      ra.forEach(r => r.remove());
      // nghe rồi tạo ra bạn lạ
      const h = some(Object.keys(HUE), 3), not = x => 'not' + x[0].toUpperCase() + x.slice(1), par = one(['ears', 'wings']), val = one(par === 'ears' ? ['ears', 'shortEars'] : ['wings', 'noWings']), alt = { ears: 'shortEars', shortEars: 'ears', wings: 'noWings', noWings: 'wings' }[val], K = [not(h[1]), not(h[2]), val]; let s = {}, r = null, ap, song = 0;
      const ve = () => { if (r) r.remove(); r = m.prop(odd(s), Z.x, 0, Z.z + 3.4, { sr: 1.4 }); }, holds = k => k.startsWith('not') ? s.col !== low(k.slice(3)) : Object.values(s).includes(k), set = (q, v) => { s[q] = v; ve(); }; const nhay = loop(t => { if (song && r) { r.g.position.y = .14 + Math.abs(sin(t * 6)) * 1.1; r.g.rotation.y = sin(t * 3) * .5; } });
      await m.make({ ...sg, key: 've-' + K.join('-').toLowerCase(), label: `Nghe rồi vẽ: ${K.map(k => CLUE[k][0]).join(' ')}`, shot: { y: 2, z: -.6, dist: 20.5, pitch: .46 }, build(api) { ap = api; ve(); G.shuffle(['red', 'blue', 'green']).forEach((v, i) => api.pad(-9.4 + i * 3.7, i === 2 ? 2.6 : 1.2, '', () => set('col', v), { build: PICK[v], r: 1.6 })); G.shuffle([val, alt]).forEach((v, i) => api.pad(3.6 + i * 4.2, i ? .8 : 2.4, '', () => set(par, v), { build: PICK[v], r: 1.6 })); },
        check: () => { if (!s.col || !s[par]) return K.find(k => !k.startsWith('not') ? !s[par] : !s.col) || val; return K.find(k => !holds(k)) || true; }, reset: () => { s = {}; ve(); }, wrong: () => { s = { col: h[1], [par]: val }; ve(); }, solve: async fast => { set('col', h[0]); if (!fast) await m.nap(700); set(par, val); if (!fast) await m.nap(500); }, ask: again => m.say([...(again ? [] : [P0.draw]), ...K.map(en)]), explain: k => m.say([P0.hint, en(k), ...why(k)]), brief: () => m.say(K.map(en)), after: async () => { song = 1; G.sfx('star'); await m.say(P0.drawn); } });
      nhay(); void ap; r.remove();
    }

    // ================= lái tàu ra biển
    while (P.frozen) C.freeze(false); await m.ride('g_cuuho_tau', { say: T.xe, at: { x: Z.x + 4.5, z: Z.z + 12.5 } }); await m.go({ x: B.x + 2, z: B.z + 20.8 }, { icon: '🌊', r: 5.5 }); m.unride();

    // ================= HỒI 3: biển
    if (L1) {
      const L = [...some(['voi', 'map', 'tuoc', 'he', 'heo'], 2).map(k => [k, 'sea']), ...some(['cow', 'cat', 'hen', 'monkey'], 2).map(k => [k, 'land'])], ra = [], cnt = { sea: 0, land: 0 }, NOI = [['sea', 'bien'], ['land', 'can']].map(([id, k]) => { const b = { id, y: 4 }; b.build = p => { LAND[k](p); goc(b, p); }; return b; });
      await m.sort({ key: 'bien-can', label: 'Con vật sống ở biển hay trên cạn', at: 'beach', gap: 9, shot: { dist: 18.5, pitch: .42 }, bins: NOI, items: L.map(([k, bin]) => ({ k, bin, build: p => p.at(0, 0, 0, 0, M[k], .85) })), ask: P0.sort, explain: it => [it.bin === 'sea' ? P0.noLand : P0.noSea, P0[it.bin]], brief: it => P0[it.bin],
        placed: async it => { const s = put(), i = cnt[it.bin]++, r = m.prop(p => p.at(0, 0, 0, 0, M[it.k], .85), P.x, 2.6, P.z, { sr: .8 }); m.carry(null); ra.push(r); await hop(r, s.x - 1.2 + i * 2.4, .15, s.z - 2.7, 650, 1.4); theo(NOI.find(b => b.id === it.bin), r, -1.2 + i * 2.4, .15, -2.7); } });
      ra.forEach(r => r.remove());
    } else {
      // cửa sổ nhìn xuống biển: bốn tầng nước, đèn tàu soi tới đâu thấy tới đó
      const go = one(['san', 'den']), GO = { san: 1, den: 3 }[go], H = 2.35, y0 = i => .5 + (3 - i) * H; let d = 0, sub, y = y0(0), kq = false, wall; const ban = [];
      const off = loop(() => { if (!sub) return; y += (y0(d) - y) * .16; sub.g.position.y = y + .1 + sin(C.now * 3) * .06; ban.forEach((b, i) => { b.g.visible = kq ? i === d : lv === 2 && i === d && Math.abs(y - y0(d)) < .3; }); });
      const set = x => { d = Math.max(0, Math.min(3, x)); };
      await m.make({ key: 'lan-' + go, label: { san: 'Tàu ngầm: san hô ở chỗ nông có nắng', den: 'Tàu ngầm: cá đèn ở đáy sâu tối' }[go], at: 'beach', shot: { y: 4.1, z: -1.2, dist: 21.5, pitch: .22 }, okAt: [9.6, 2.4],
        build(api) {
          wall = api.prop(p => { ['#bfeeff', '#4fc0ee', '#1f6aa8', '#101c4a'].forEach((c, i) => p.box(0, .3 + (3 - i) * H, 0, 11, H, .3, c, { flat: 1 })); p.ball(3.9, 8.6, .15, .62, YEL, { seg: 12, sz: .3, flat: 1 }); for (let i = 0; i < 12; i++) p.ball(-5 + i * .92, .3 + 3 * H, .15, .5, W, { seg: 8, sy: .4, sz: .4, flat: 1 }); for (let i = 0; i < 3; i++) p.box(1.4 + i * 1.5, .3 + 2 * H, .17, .35, H, .03, '#8fe0ff', { flat: 1, rz: 0 }); for (const s of [-1, 1]) p.box(s * 5.7, 0, 0, .5, 10.2, .6, WOOD); p.box(0, 9.7, 0, 12, .5, .6, WOOD); p.box(0, 0, 0, 12, .35, .7, '#e3b776'); for (let i = 0; i < 6; i++) p.ball(-4.6 + i * 1.8, .4, .3, .35, '#3a4a78', { seg: 7, sy: .6 }); }, 0, 0, -4.2, { sr: 3 });
          [p => p.at(0, .3, 0, 0, M.voi, .62), p => { p.at(-.6, 0, 0, 0, coral(), .85); p.at(1.3, .3, 0, 0, M.he, .55); }, p => p.at(0, 0, 0, 0, M.tuoc, .7), p => p.at(0, .15, 0, 0, M.den, .75)].forEach((f, i) => { const b = api.prop(f, 2.6, .35 + (3 - i) * H, -3.3, { shadow: false }); b.g.visible = false; ban.push(b); });
          sub = api.prop(p => { p.at(0, 0, 0, 0, tauNho, .62); p.cyl(1.3, .7, 0, .16, 2.6, '#fff3a0', { seg: 10, r2: .75, rz: -PI / 2, flat: 1, open: 1 }); }, -2.6, y0(0), -3, { shadow: false }); const mui = s => p => { p.box(0, .24, s > 0 ? .7 : -.7 + .15, .55, .1, .95, INK, { flat: 1 }); p.cyl(0, .24, s > 0 ? -.25 : .25, .95, .1, INK, { seg: 3, flat: 1, ry: s > 0 ? PI : 0 }); };
          api.pad(-2.6, 1.2, '', () => set(d - 1), { color: '#ffd97a', build: mui(1), y: 1.2 }); api.pad(2.6, 1.2, '', () => set(d + 1), { color: '#8fd3ff', build: mui(-1), y: 1.2 });
        },
        check: () => d === GO || (d < GO ? 'up' : 'down'), reset: () => set(0), wrong: () => set(go === 'san' ? 2 : 1), solve: async fast => { while (d !== GO) { set(d + Math.sign(GO - d)); if (!fast) { G.sfx('pop'); await m.nap(700); } } }, ask: () => m.say([P0[go], P0.ride]), explain: r => [P0[r], P0[go + 'Y'], P0[go]], brief: () => P0[go + 'Y'], after: async () => { kq = true; G.sfx('star'); await m.say(P0[go + 'Y']); } });
      off(); [wall, sub, ...ban].forEach(x => x.remove()); sub = null;
    }

    // ---------- lặn: cả sân thành đáy biển
    const D = C.DAY, bien = L1 ? { bg: '#3d8f8a', fog: '#3d8f8a', near: 17, far: 48, sun: '#d8ffe9', sunI: 1.3, hemi: '#a9e8dc', hemiI: 1.7 } : { bg: '#2f95d8', fog: '#2f95d8', near: 18, far: 56, sun: '#e2fbff', sunI: 1.6, hemi: '#b5ecff', hemiI: 1.9 }, sach = { bg: '#2f95d8', fog: '#2f95d8', near: 18, far: 56, sun: '#e2fbff', sunI: 1.6, hemi: '#b5ecff', hemiI: 1.9 };
    let song = true, nay = D; const mix = (a, b, u) => { const o = {}; for (const k in bien) o[k] = typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * u : '#' + new TH.Color(a[k]).lerp(new TH.Color(b[k]), u).getHexString(); return o; }, nuoc = (to, ms) => { const a = nay; return m.tween(ms, u => { if (song) C.sky(nay = mix(a, to, u)); }); }; m.clean(() => { song = false; C.sky(D); });
    lock(); await stand(B.x, B.z + 10.5); C.pal.spot = { x: B.x + 2.4, z: B.z + 11 }; m.shot({ x: B.x, z: B.z + 7, y: 2.4, yaw: 0, dist: 17, pitch: .3 });
    const kinh = [0, 1].map(() => { const g = new TH.Group(), a = new TH.Mesh(new TH.SphereGeometry(.86, 18, 12), new TH.MeshBasicMaterial({ color: '#dff8ff', transparent: true, opacity: .16, depthWrite: false })), b = new C.Paint(); b.ring(0, -.6, 0, .62, .15, YEL, { rx: PI / 2, seg: 18 }); for (const s of [-1, 1]) { b.cyl(s * .19, -1.12, -.8, .17, .72, '#ff7a3c', { seg: 9 }); b.cyl(s * .19, -.4, -.8, .08, .12, '#8b93a7', { seg: 7 }); } const k = b.mesh(); g.add(k, a); C.scene.add(g); m.clean(() => { C.scene.remove(g); a.geometry.dispose(); a.material.dispose(); k.traverse(o => o.geometry && o.geometry.dispose()); }); return g; }); let lan = true, bay = null;
    const bot2 = Array.from({ length: 9 }, (_, i) => { const r = m.prop(p => { p.ball(0, 0, 0, .13 + (i % 3) * .06, '#e6fbff', { seg: 8, flat: 1 }); }, B.x, 0, B.z, { shadow: false }); r.i = i; return r; });
    loop(t => { [hero(), em()].forEach((r, i) => { kinh[i].visible = lan && !!r; if (r && lan) { kinh[i].position.set(r.position.x, r.position.y + (i ? 1.42 : 1.55), r.position.z); kinh[i].rotation.y = r.rotation.y; if (i) kinh[i].scale.setScalar(.9); } }); bot2.forEach(r => { r.g.visible = lan; const u = (t * .33 + r.i / 9) % 1, h = r.i % 3 ? hero() : em(); if (!h || !lan) return; if (u < r.u || r.u == null) { r.bx = h.position.x; r.bz = h.position.z; } r.u = u; r.g.position.set(r.bx + sin(u * 9 + r.i) * .3 + .4, 2.2 + u * 6, r.bz); }); });
    const canh = [m.prop(coral('#ff6f9c'), B.x - 12.4, 0, B.z + 3.5, { s: 1.5 }), m.prop(coral('#ffa94f'), B.x + 12, 0, B.z + 5, { s: 1.4 }), m.prop(weed, B.x + 12.3, 0, B.z + .6, { s: 1.6 }), m.prop(weed, B.x - 12.6, 0, B.z + 8.4, { s: 1.3 }), m.prop(tauNho, B.x + 8.6, 0, B.z - .4, { sr: 2 })];
    const dan = [0, 1, 2, 3, 4].map(i => m.prop(p => p.at(0, 0, 0, 0, fishy(...[['#ffc22e', '#ff9d1f'], ['#ff8ac2', '#ff5fa0'], ['#7ee0ff', '#3fb4e8']][i % 3]), .45), B.x, 0, B.z, { shadow: false })); loop(t => dan.forEach((r, i) => { r.g.visible = lan; const u = ((t * .045 + i * .035) % 1) * 40 - 20; r.g.position.set(B.x + u, 4.6 + sin(t * 1.3 + i) * .4 + (i % 2) * .6, B.z - 1.5 - (i % 3) * .9); }));
    G.sfx('pop'); await Promise.all([nuoc(bien, 1700), m.say(T.lan)]); await m.say(P0.tank); free();

    if (L1) {
      const sp = [[-8, 3.4], [-3, 3.2], [2.6, 3.4], [7.6, 3.6], [-9.2, 8.6], [8.8, 8.6]].map(([x, z]) => ({ x: B.x + x, z: B.z + z }));
      await m.collect({ key: 'nhat-rac', label: 'Nhặt rác cho biển sạch', skill: G.learn.SKILLS['kh.moitruong'] ? 'kh.moitruong' : 'kh.dongvat', at: 'beach', spots: G.shuffle(sp), shot: { x: B.x, z: B.z + 7.4, y: 1.4, yaw: 0, dist: 20, pitch: .52 }, items: [...['chai', 'tui', 'lon'].map(k => ({ ok: true, build: p => p.at(0, 0, 0, 0, JUNK[k], 1.15), y: 2 })), ...['he', 'rua', 'tuoc'].map(k => ({ ok: false, build: p => p.at(0, 0, 0, 0, M[k], .85), y: 2.6 }))], ask: P0.trash, explain: P0.keep, after: async () => { await Promise.all([nuoc(sach, 1500), m.say(P0.clean)]); } });
    } else if (lv === 2) {
      const sp = [[-8.4, 3.6], [-4.4, 5.4], [4.4, 5.4], [8.4, 3.6], [-9.8, 9], [9.4, 9]].map(([x, z]) => ({ x: B.x + x, z: B.z + z })), be = m.prop(p => p.at(0, 0, 0, 0, M.fish, 1), B.x, .3, B.z + 2.6, { s: .8 }); let no = 0, k = .8; const off = loop(t => { k += (.8 + no * .5 - k) * .1; be.g.scale.setScalar(k * (1 + sin(t * 3) * .02)); be.g.position.y = .45 + sin(t * 2) * .15; });
      await m.collect({ key: 'ca-can', label: 'Cá cần nước, không khí, thức ăn', at: 'beach', spots: G.shuffle(sp), shot: { x: B.x, z: B.z + 7.2, y: 1.6, yaw: 0, dist: 20.5, pitch: .5 }, items: [...['nuoc', 'rong', 'khi'].map(x => ({ ok: true, x, build: NEED[x], y: 3 })), ...some(['mu', 'xe', 'bong', 'giay'], 3).map(x => ({ ok: false, x, build: NEED[x], y: 2.6 }))], ask: P0.need, explain: P0.no, brief: P0.needY,
        found: async o => { const f = m.prop(NEED[o.x], P.x, 1.5, P.z, { shadow: false, s: .7 }); await f.move(B.x + 1, 1.2, B.z + 2.9, 480, 1.2); f.remove(); no++; G.sfx('pop'); }, after: P0.needY });
      off(); be.remove();
    } else {
      const an = [];
      await m.order({ key: 'chuoi-an', label: 'Rong biển, cá nhỏ, cá to, cá mập: ai ăn ai', at: 'beach', gap: 5.9, shot: { dist: 20, pitch: .44, y: 2 }, items: [weed, M.small, M.big, p => p.at(0, 0, 0, 0, M.map, 1.15)].map((f, pos) => { const o = { pos, y: 3.6 }; an.push(o); o.build = p => p.part(0, .2, -2.3, f, (g, t) => { g.position.y = .2 + (o.xong ? Math.abs(sin(t * 6)) * .5 : sin(t * 2 + pos) * .08); }); return o; }), ask: P0.chain, explain: (o, i) => [P0.turn, P0['c' + i]], brief: (o, i) => P0['c' + i], placed: o => { an[o.pos].xong = 1; return m.say(P0['c' + o.pos]); } });
    }

    // ---------- ai cần lên thở: bước vào bệ thì bong bóng nâng bạn ấy lên
    {
      const L = some(LUNG, lv), N = some(GILL, 2), all = G.shuffle([...L, ...N]).map(a => ({ a, up: false, y: 0 })), n = all.length, gap = n === 3 ? 6.4 : n === 4 ? 5 : 4.2; let mat, vui = false;
      const off = loop(t => all.forEach((o, i) => { if (!o.r) return; o.y += ((o.up ? 5.9 : .35) - o.y) * .1; const g = o.r.g; g.position.y = .14 + o.y + sin(t * 2 + i) * .1 + (vui && o.up ? Math.abs(sin(t * 7 + i)) * .5 : 0); o.b.g.visible = o.up && !vui; o.b.g.position.y = o.y - .7; o.v.g.visible = vui && o.up; o.v.g.position.y = g.position.y + 2.1; o.v.g.scale.y = .8 + Math.abs(sin(t * 6 + i)) * .5; }));
      await m.make({ key: 'len-tho-' + [...L].sort().join('-'), label: `Ai phải lên mặt nước để thở: ${L.map(a => low(VI[a])).join(', ')}`, at: 'beach', shot: { y: 3.5, z: -1, dist: 21.5, pitch: .24 }, okAt: [9, 5],
        build(api) {
          mat = api.prop(p => { p.box(0, 6.95, -.9, 25, .16, 3.4, '#9fe6ff', { flat: 1 }); for (let i = 0; i < 20; i++) p.ball(-11.6 + i * 1.22, 6.98, .8, .72, i % 2 ? W : '#c9f3ff', { seg: 8, sy: .34, sz: .7, flat: 1 }); }, 0, 0, -3.6, { shadow: false });
          all.forEach((o, i) => { const x = (i - (n - 1) / 2) * gap; o.r = api.prop(p => p.at(0, 0, 0, 0, M[o.a === 'ca' ? 'fish' : o.a], n > 4 ? .88 : 1), x, .35, -2.7); o.b = api.prop(p => { for (let j = 0; j < 7; j++) p.ball(sin(j * 2.4) * .7, -j * .45, cos(j * 2.4) * .3, .3 - j * .025, '#e6fbff', { seg: 8, flat: 1 }); }, x, 0, -2.7, { shadow: false }); o.v = api.prop(p => { for (let j = 0; j < 5; j++) for (const s of [-1, 1]) p.ball(s * j * .16, .2 + j * .28 - (j > 3 ? .3 : 0), 0, .17, '#d9f6ff', { seg: 7, flat: 1 }); }, x, 0, -2.7, { shadow: false }); o.b.g.visible = o.v.g.visible = false; api.pad(x, .7, '', () => { o.up = !o.up; }, { build: p => { p.box(0, .24, .55, .5, .08, .9, W, { flat: 1 }); p.cyl(0, .24, -.2, .85, .08, W, { seg: 3, flat: 1, ry: PI }); }, r: 1.6 }); });
        },
        check: () => { const b = all.find(o => o.up && !L.includes(o.a)) || all.find(o => !o.up && L.includes(o.a)); return b ? { b } : true; }, reset: () => all.forEach(o => { o.up = false; }), wrong: () => all.forEach(o => { o.up = o.a === N[0]; }), solve: async fast => { for (const o of all) { o.up = L.includes(o.a); if (o.up && !fast) { G.sfx('pop'); await m.say(how(o.a)); } } },
        ask: [P0.air, P0.air2], explain: ({ b }) => L.includes(b.a) ? [P0.miss, how(b.a)] : b.a === 'tuoc' ? how(b.a) : [how(b.a), P0.gillY], brief: ({ b }) => how(b.a), after: async () => { vui = true; G.sfx('star'); await m.nap(500); await m.say(how(L.find(a => a !== 'voi') || 'voi')); } });
      off(); mat.remove(); all.forEach(o => { o.r.remove(); o.b.remove(); o.v.remove(); });
    }

    // ================= bất ngờ: hòn đảo biết chớp mắt
    const wx = B.x - 4.6, wz = B.z + 2.6, st = { dao: 1 }, dao = m.prop(whale(st), wx, -1.3, wz, { sr: 3 }); canh[0].remove();
    await m.go({ x: wx + 1.2, z: wz + 7 }, { say: T.dao, icon: '❓', r: 2.6 }); lock(); C.pal.spot = { x: wx + 6.5, z: wz + 6.4 }; m.shot({ x: wx, z: wz + 2, y: 2.4, yaw: 0, dist: 15, pitch: .26 }); G.sfx('star'); await m.say([T.hoa, P0.long]); await m.nap(1200);   // chừa chỗ cho bé tự nói đáp án
    // cá voi cõng Bum nổi lên
    const bien2 = m.prop(p => { p.cyl(0, -.3, 0, 46, .3, '#2f9be8', { seg: 40, flat: 1 }); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 5.5 + i * .62; p.ball(cos(a) * r, .02, sin(a) * r, .9, '#8fd8ff', { seg: 7, sy: .1, sz: .35, flat: 1 }); } for (let i = 0; i < 14; i++) p.ball(cos(i * .449) * 4.2, .02, sin(i * .449) * 5, .7, W, { seg: 7, sy: .25, flat: 1 }); }, wx, 7.2, wz, { shadow: false }); bien2.g.visible = false;
    let vh = 0; const cho = loop(() => { const h = hero(); if (h && bay) { h.position.set(bay.x, bay.y, bay.z); h.rotation.set(0, bay.ry || 0, 0); if (lan) { kinh[0].position.set(bay.x, bay.y + 1.55, bay.z); kinh[0].rotation.y = 0; } } });
    const h0 = { x: P.x, z: P.z }; bay = { x: P.x, y: .14, z: P.z }; await m.tween(750, u => { bay.x = h0.x + (wx - h0.x) * u; bay.z = h0.z + (wz + .5 - h0.z) * u; bay.y = .14 + u * 3.5 + sin(u * PI) * 1.8; }); P.anim = 'cheer';
    const len = m.tween(2600, u => { dao.g.position.y = -1.16 + u * 6.6; bay.y = dao.g.position.y + 4.85; const k = Math.max(0, (u - .55) / .45); m.shot({ x: wx, z: wz + 1.5, y: 2.9 + u * 7.4 + k * 2.7, yaw: 0, dist: 15 + k * 8, pitch: .05 + k * .16 }); if (!bien2.g.visible && u > .52) { bien2.g.visible = true; G.sfx('pop'); } }); len.catch(() => {}); st.dao = 0; await Promise.all([m.say([how('voi'), P0.notY]), len, m.nap(1300).then(() => { lan = false; return nuoc(D, 900); })]); if (em()) em().visible = false; m.clean(() => { if (em()) em().visible = true; });
    // phụt! Bum cưỡi vòi nước
    const voi = m.prop(p => { for (let i = 0; i < 9; i++) p.cyl(0, i * .5, 0, .42 + i * .02, .52, i % 2 ? '#bfeeff' : '#e9fbff', { seg: 10, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * 1.05, 4.4 - (i % 2) * .3, sin(a) * 1.05, .42, i % 2 ? W : '#bfeeff', { seg: 8, flat: 1 }); } }, wx, 0, wz - .3, { shadow: false });
    const phun = loop(t => { voi.g.position.y = dao.g.position.y + 4.8; voi.g.scale.set(1, Math.max(.01, vh * (1 + sin(t * 9) * .08)), 1); if (vh > .02 && bay) { bay.x = wx; bay.z = wz - .3; bay.y = voi.g.position.y + 4.55 * voi.g.scale.y; bay.ry = t * 2.6; } });
    m.shot({ x: wx, z: wz + 1.5, y: 13, yaw: 0, dist: 24, pitch: .2 }); G.sfx('win'); await Promise.all([m.tween(500, u => { vh = u * .5; }), m.say(P0.phew, '🐳')]); await m.say(T.voi); if (G.burst) G.burst(innerWidth / 2, innerHeight * .4); await m.nap(700); await m.tween(700, u => { vh = (1 - u) * .5; }); vh = 0;
    // về bờ: Bum trượt khỏi lưng cá, cá voi bơi ra khơi vẫy đuôi
    const tx = B.x + 3.4, tz = B.z + 5; m.shot({ x: B.x + 1, z: B.z + 5, y: 2.2, yaw: 0, dist: 17, pitch: .3 }); const b0 = { x: wx, y: dao.g.position.y + 4.85, z: wz }; bay = { ...b0 }; if (em()) em().visible = true; C.pal.spot = { x: tx + 2.6, z: tz + .3 }; C.pal.x = tx + 2.6; C.pal.z = tz + .3; if (P.path) C.halt(); P.x = tx; P.z = tz; P.yaw = 0;
    bien2.move(wx, -1.2, wz, 900).then(() => bien2.remove()).catch(() => {}); dao.move(B.x - 4.5, -1.5, B.z - 13.6, 1500, 3).catch(() => {}); canh.slice(1).forEach(x => x.remove()); await m.tween(1100, u => { bay.x = b0.x + (tx - b0.x) * u; bay.z = b0.z + (tz - b0.z) * u; bay.y = b0.y + (.14 - b0.y) * u + sin(u * PI) * 2; }); bay = null; cho(); phun(); voi.remove(); G.sfx('pop');
    // phao vàng của đội trưởng
    const phao = m.prop(p => { for (let i = 0; i < 12; i++) p.ball(cos(i * .5236) * .95, 0, sin(i * .5236) * .95, .3, i % 3 ? YEL : RED, { seg: 8 }); }, tx, 7, tz, { shadow: false }); await phao.move(tx, .8, tz, 800); G.sfx('star'); loop(() => { const h = hero(); if (h) phao.g.position.set(h.position.x, h.position.y + .85, h.position.z); }); P.anim = 'cheer'; await m.nap(800);
  }

  const story = h => [`${h} ơi, còi cứu hộ kêu rồi!`, 'Con làm đội trưởng cứu hộ với anh nhé?'], end = 'Các bạn thú khoẻ và về nhà hết rồi! Cảm ơn bác sĩ thú y nhí!';
  const lines = () => [...new Set([...Object.values(P0), ...Object.values(T), ...Object.keys(CLUE).flatMap(k => [en(k), ...why(k)]), ...Object.keys(WHO).flatMap(a => [isIt(a), chose(a)]), ...Object.values(A).map(a => a[0]), ...Object.values(HOME).flat(), ...Object.values(TOOTH), ...Object.values(FEED), ...Object.values(BABY).flat(), ...Object.keys(VI).map(how)])];

  C.mission({ id: 'g_cuuho', kid: 'bum', thay: ['q_congthu', 'q_daiduong', 'q_doanvat'], area: 'kh', skill: 'kh.dongvat', title: 'Tàu cứu hộ biết lặn', icon: '🛟', giver: 'nzoo', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Cái thúng biết mua hàng": chủ sạp phép cho thùng trượt máng dấu thanh (đổi dấu là đổi món hàng), gạt gương thần làm ngược lại, đọc thư đặt hàng, rồi biết ai núp dưới cái thúng
// Thay ba trò cũ: q_dau (dấu thanh), q_traingia (trái nghĩa, con cái quả), q_thu (đọc thư)
(function () {
  const C = G.CITY, P = C.player, PI = Math.PI, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  Object.assign(G.learn.SKILLS, { 'tv.tu': 'Vốn từ: trái nghĩa, nhóm từ, con, cái, quả' });
  const cap = s => s[0].toUpperCase() + s.slice(1), some = (l, n) => G.shuffle([...l]).slice(0, n), one = l => some(l, 1)[0], quiet = x => { Promise.resolve(x).catch(() => {}); };

  // ================= DẤU THANH. h: đường máng (u từ 0 tới 1, độ cao) đi đúng như giọng đi; ngã thì gãy một khúc
  const T = [
    { id: 'ngang', name: 'Không dấu', col: '#9a93b0', c: '', hint: 'Giọng đi ngang, đều đều.', m: '<circle cx="50" cy="50" r="28" stroke-width="9" stroke-dasharray="12 11"/>', h: [[0, 2.2], [1, 2.2]] },
    { id: 'huyen', name: 'Dấu huyền', col: '#2f7de1', c: '\u0300', hint: 'Giọng đi xuống thấp dần.', m: '<path d="M22 30L78 70"/>', h: [[0, 3.7], [.35, 3.2], [.7, 2.2], [1, 1.1]] },
    { id: 'sac', name: 'Dấu sắc', col: '#e2403a', c: '\u0301', hint: 'Giọng đi lên cao.', m: '<path d="M22 70L78 30"/>', h: [[0, 1.1], [.35, 1.5], [.7, 2.5], [1, 3.8]] },
    { id: 'hoi', name: 'Dấu hỏi', col: '#1f9d55', c: '\u0309', hint: 'Giọng đi xuống rồi vòng lên.', m: '<path d="M32 32C38 12 72 16 72 38C72 56 50 54 50 78"/>', h: [[0, 3.2], [.22, 1.9], [.42, 1.15], [.6, 1.15], [.8, 1.8], [1, 3]] },
    { id: 'nga', name: 'Dấu ngã', col: '#9a4fd0', c: '\u0303', hint: 'Giọng gãy một cái rồi vút lên.', m: '<path d="M16 62C28 24 44 36 52 50S78 68 84 34"/>', h: [[0, 2.3], [.22, 2.1], [.42, 1.5], [.58, 2.5], [.8, 3.2], [1, 4.1]], gap: 2 },
    { id: 'nang', name: 'Dấu nặng', col: '#e07a10', c: '\u0323', hint: 'Giọng rơi xuống thật nhanh.', m: '<circle cx="50" cy="54" r="15" fill="currentColor"/>', h: [[0, 3.3], [.4, 3.1], [.62, 2.5], [.8, .75]] },
  ];
  const short = t => T[t].name + '.', feel = t => [short(t), T[t].hint];
  const mark = (t, px = 74) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;color:${T[t].col}"><g fill="none" stroke="${T[t].col}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round">${T[t].m}</g></svg>`;
  const FAM = { dua: ['d', 'ư', 'a'], ca: ['c', 'a', ''], bo: ['b', 'o', ''], co: ['c', 'o', ''], ho: ['h', 'ô', ''], sua: ['s', 'ư', 'a'], ve: ['v', 'e', ''] };
  const put = (f, t) => FAM[f][0] + (FAM[f][1] + T[t].c).normalize('NFC') + FAM[f][2], syl = (f, t) => cap(put(f, t)) + '.';
  const PHR = { 'dưa': 'quả dưa', 'dừa': 'quả dừa', 'dứa': 'quả dứa', ca: 'cái ca', 'cà': 'quả cà', 'cá': 'con cá', 'bò': 'con bò', 'bó': 'bó hoa', 'cò': 'con cò', 'cỏ': 'bụi cỏ', 'cọ': 'cái cọ', 'hồ': 'hồ nước', 'hổ': 'con hổ', 'hố': 'cái hố', 'sữa': 'cốc sữa', 'sửa': 'sửa xe', 'sứa': 'con sứa', 'vẽ': 'vẽ tranh', 've': 'con ve', 'vé': 'tấm vé' };
  const name = w => `${cap(w)}. ${cap(PHR[w])}.`;
  // chữ trên biển: t = null là chỗ trống chờ dấu
  const word = (f, t, px = 66) => { const [a, v, b] = FAM[f]; return `<div style="font-size:${px}px;line-height:1.3;letter-spacing:1px;padding:0 6px">${a}<span style="position:relative;${t == null ? '' : `color:${T[t].col}`}">${t == null ? v + `<i style="position:absolute;left:50%;top:-.02em;width:.3em;height:.3em;margin-left:-.2em;border:4px dashed #e2403a;border-radius:50%"></i>` : (v + T[t].c).normalize('NFC')}</span>${b}</div>`; };
  const svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const PIC = { 'sữa': svg(`<path d="M58 34L70 4" stroke="#ff5d86" stroke-width="8" stroke-linecap="round"/><path d="M16 22H84L75 96H25z" fill="#ffffff" ${S}/><path d="M18 38H82L84 22H16z" fill="#cfeefc" ${S}/><path d="M34 54q10-8 16 2t-6 12-14-2zM60 66q10-4 10 6t-12 8z" fill="#4b3a34"/>`), 'dưa': '🍉', 'dừa': '🥥', 'dứa': '🍍', 'cà': '🍆', 'cá': '🐟', 'bò': '🐮', 'bó': '💐', 'vé': '🎫', 'sửa': svg('<text x="44" y="64" font-size="72" text-anchor="middle">🚗</text><text x="74" y="97" font-size="46" text-anchor="middle">🔧</text>'),
    ca: svg(`<path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="${K}" stroke-width="13"/><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="#5cc8f2" stroke-width="5"/><path d="M14 20h54v58q0 10-10 10H24q-10 0-10-10z" fill="#5cc8f2" ${S}/><ellipse cx="41" cy="21" rx="27" ry="8" fill="#e9f8ff" ${S}/>`),
    'sứa': svg(`<path d="M26 54q-8 14 0 24t-2 18M42 54q-8 16 0 26t-1 18M58 54q8 16 0 26t1 18M74 54q8 14 0 24t2 18" fill="none" stroke="#c46bdc" stroke-width="7" stroke-linecap="round"/><path d="M10 54C8 -8 92 -8 90 54Q80 62 70 54Q60 62 50 54Q40 62 30 54Q20 62 10 54z" fill="#f0a8ff" ${S}/><circle cx="38" cy="34" r="4" fill="${K}"/><circle cx="62" cy="34" r="4" fill="${K}"/>`),
    'vẽ': svg(`<rect x="6" y="10" width="74" height="80" rx="5" fill="#fff" ${S}/><circle cx="60" cy="30" r="9" fill="#ffc52e"/><path d="M18 78V54L34 38L50 54V78z" fill="#ff9f6b" ${S}/><path d="M96 34L66 64L60 80L76 74L104 44z" fill="#ffd23f" ${S}/>`),
    've': svg(`<path d="M46 36L8 88Q36 96 50 60zM54 36L92 88Q64 96 50 60z" fill="#d5f2ff" ${S}/><ellipse cx="50" cy="54" rx="15" ry="34" fill="#7a8f3a" ${S}/><path d="M36 50h28M37 62h26M40 74h20" ${S}/><circle cx="34" cy="22" r="8" fill="#e2403a" ${S}/><circle cx="66" cy="22" r="8" fill="#e2403a" ${S}/>`) };

  // ================= TRÁI NGHĨA. w: [từ ở t = 1, từ ở t = 0]; draw vẽ phần đứng yên và phần cử động, set(g, t) chỉnh phần cử động
  const vis = (g, a, t) => { const i = t < .3 ? 0 : t > .7 ? 2 : 1; a.forEach((k, j) => { g[k].visible = j === i; }); };
  const eyes = (p, y, z, d = .2, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, K, { seg: 8 }); p.ball(s * d + r * .3, y + r * .4, z + r * .8, r * .36, '#ffffff', { seg: 5, flat: 1 }); } };
  const V = {
    cay: { n: 'cây', w: ['cao', 'thấp'], draw(p) { p.cyl(0, 0, 0, 1.3, .12, '#6cc95a', { seg: 16 }); for (let i = 0; i < 3; i++) p.box(1 + i * .45, 0, .5, .28, .9, .12, '#fff0cf'); p.box(1.45, .4, .44, 1.3, .14, .08, '#fff0cf'); p.part(0, .1, 0, q => q.cyl(0, 0, 0, .26, 1, '#a9643a', { seg: 8 })); p.part(0, 0, 0, q => { q.ball(0, .5, 0, 1, '#6fcf5a', { seg: 12 }); q.ball(.7, .2, .2, .65, '#4fb548', { seg: 10 }); q.ball(-.7, .2, .1, .7, '#4fb548', { seg: 10 }); }); }, set(g, t) { const h = .35 + 2.7 * t; g[0].scale.y = h; g[1].position.y = h + .1; g[1].scale.setScalar(.62 + .38 * t); } },
    coc: { n: 'cốc nước', w: ['đầy', 'vơi'], draw(p) { p.cyl(0, 0, 0, 1.15, .2, '#cfe9f7', { seg: 18 }); p.box(0, .15, -.98, 2.1, 3.05, .06, '#e9f8ff', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * 1.13, .1, -.4, .1, 3.1, 1.2, '#bfe6f8', { flat: 1 }); p.box(s * .8, 1.6, .8, .12, 1, .05, '#ffffff', { flat: 1 }); } p.ring(0, 3.2, 0, 1.17, .09, '#ffffff', { rx: PI / 2, seg: 22 }); p.part(0, .2, 0, q => q.cyl(0, 0, 0, 1.04, 1, '#3fa9f5', { seg: 18, top: '#8fdcff' })); }, set(g, t) { g[0].scale.y = .35 + 2.35 * t; } },
    cua: { n: 'cửa', w: ['mở', 'đóng'], draw(p) { p.box(0, 0, -.1, 2.9, 3.7, .2, '#8a5232'); p.box(0, .1, .02, 2.3, 3.3, .1, '#a9e6ff', { top: '#e3f8ff', flat: 1 }); p.ball(.45, 2.6, .1, .34, '#ffd23f', { seg: 10, sz: .3 }); p.ball(-.3, .3, .06, .8, '#7ed957', { seg: 10, sz: .2, sy: .7 }); p.part(-1.15, .1, .12, q => { q.box(1.15, 0, 0, 2.3, 3.3, .14, '#ff7a4c'); for (const y of [.35, 1.85]) q.box(1.15, y, .08, 1.6, 1.1, .06, '#ffb48f'); q.ball(2, 1.6, .16, .14, '#ffd23f', { seg: 8 }); }); }, set(g, t) { g[0].rotation.y = -1.95 * t; } },
    bong: { n: 'quả bóng', w: ['to', 'nhỏ'], draw(p) { p.cyl(0, 0, 0, .5, .3, '#8a5232', { seg: 10 }); p.cyl(0, .2, 0, .04, 1.4, '#ffffff', { seg: 4 }); p.part(0, 1.5, 0, q => { q.cone(0, -.12, 0, .16, .2, '#e2403a', { seg: 6 }); q.ball(0, 1.25, 0, 1.2, '#ff5c6c', { seg: 18 }); q.ball(-.45, 1.75, .85, .2, '#ffd3d8', { seg: 7, sy: 1.4 }); }); }, set(g, t) { g[0].scale.setScalar(.3 + .75 * t); } },
    be: { n: 'em bé', w: ['vui', 'buồn'], draw(p) { p.cyl(0, 0, 0, .95, 1, '#8fd3ff', { r2: .5, seg: 14 }); p.ball(0, 2.15, 0, 1.3, '#ffd9b0', { seg: 18 }); p.cone(.1, 3.35, 0, .16, .5, '#6b4a35', { seg: 6, rz: -.4 }); for (const s of [-1, 1]) p.ball(s * .85, 1.9, .82, .22, '#ff9fb5', { seg: 8, sz: .4 }); eyes(p, 2.3, 1.18, .45, .15);
      const m = (q, k) => { for (let i = -3; i <= 3; i++) q.ball(i * .15, 1.62 + k * (i * i * .035 - .16), 1.17 - i * i * .012, .085, '#a8303f', { seg: 6 }); for (const s of [-1, 1]) q.box(s * .45, 2.62, 1.12, .42, .08, .08, '#6b4a35', { rz: k < 0 ? s * -.45 : k ? s * -.1 : 0 }); }; p.part(0, 0, 0, q => { m(q, -1); for (const s of [-1, 1]) q.ball(s * .5, 1.95, 1.22, .14, '#4db8f5', { seg: 7, sy: 1.7 }); }); p.part(0, 0, 0, q => m(q, 0)); p.part(0, 0, 0, q => m(q, 1)); }, set: (g, t) => vis(g, [0, 1, 2], t) },
    phong: { n: 'căn phòng', w: ['sáng', 'tối'], draw(p) { [['#2c2654', '#3b3468', '#57508c'], ['#a99a86', '#c9b99a', '#e8c04a'], ['#fff0a8', '#ffe07a', '#ffd21f']].forEach(([w, f, l], i) => p.part(0, 0, 0, q => { q.box(0, 0, -1, 3.4, 3.2, .15, w, { flat: 1 }); for (const s of [-1, 1]) q.box(s * 1.7, 0, -.1, .15, 3.2, 1.9, w); q.box(0, 0, -.1, 3.4, .16, 1.9, f, { flat: 1 }); q.box(0, 3.1, -.1, 3.6, .16, 2, i ? '#e8604c' : '#6d3650'); q.cyl(0, 2.6, 0, .04, .5, K, { seg: 4 }); q.cone(0, 2.2, 0, .5, .5, i ? '#ff8a5c' : '#5c5482', { seg: 10 }); q.ball(0, 2.15, 0, .26, l, { seg: 9, flat: 1 }); q.box(-.8, .15, -.2, 1.2, .5, .9, i ? '#6cb8ff' : '#39406f'); q.box(-1.2, .6, -.2, .4, .2, .8, i ? '#ffffff' : '#6f6a96'); if (i > 1) for (const [x, y] of [[-.7, 2.1], [.7, 2.1], [-.5, 1.6], [.5, 1.6]]) q.ball(x, y, 0, .09, '#ffffff', { seg: 5, flat: 1 }); })); }, set: (g, t) => vis(g, [0, 1, 2], t) },
    nuoc: { n: 'nước', w: ['nóng', 'lạnh'], draw(p) { p.ring(1.15, 1.05, 0, .5, .14, '#ffffff', { seg: 14 }); [['#5cbeff', '#bfe9ff'], ['#c8b6e0', '#e8e0f2'], ['#ff5d4a', '#ffb08f']].forEach(([c, l], i) => p.part(0, 0, 0, q => { q.cyl(0, 0, 0, 1.05, 2, c, { seg: 18, r2: 1.15 }); q.cyl(0, 1.98, 0, 1, .06, l, { seg: 18, flat: 1 }); if (i === 0) { for (const [x, z] of [[-.4, .3], [.4, .1], [0, -.4]]) q.soft(x, 1.95, z, .6, .5, .6, '#eefaff', { b: .08, ry: x }); q.box(0, .5, 1.1, .1, 1, .08, '#ffffff'); q.box(0, .95, 1.1, .9, .1, .08, '#ffffff'); } if (i === 2) for (const x of [-.5, 0, .5]) for (let k = 0; k < 11; k++) q.ball(x + Math.sin(k * .75) * .15, 2.3 + k * .15, 0, .13 - k * .006, '#ffffff', { seg: 6 }); })); }, set: (g, t) => vis(g, [0, 1, 2], t) },
    sau: { n: 'con sâu', w: ['dài', 'ngắn'], draw(p) { p.box(0, 0, 0, 5, .16, 1.4, '#a9643a'); for (let i = 0; i < 6; i++) p.part(0, .62, 0, q => q.ball(0, 0, 0, .48, i % 2 ? '#a5e36a' : '#6fcf5a', { seg: 11 })); p.part(0, .72, 0, q => { q.ball(0, 0, 0, .62, '#ffd23f', { seg: 13 }); eyes(q, .12, .56, .22, .09); q.box(0, -.22, .56, .28, .06, .06, '#a8434f'); for (const s of [-1, 1]) { q.cyl(s * .25, .45, 0, .04, .5, K, { seg: 4, rz: -s * .3 }); q.ball(s * .4, .98, 0, .1, '#ff5d86', { seg: 6 }); } }); }, set(g, t) { const L = .9 + 3.2 * t, x0 = -2; for (let i = 0; i < 6; i++) { g[i].position.x = x0 + L * i / 6; g[i].position.y = .62 + (i % 2) * .14; } g[6].position.x = x0 + L + .1; } },
    ao: { n: 'cái áo', w: ['sạch', 'bẩn'], draw(p) { tee(p, '#8fd4ff', 1.55); p.part(0, 1.5, .34, q => { for (const [x, y, r] of [[0, .4, .42], [.45, -.5, .34], [-.5, -.3, .3], [-1.1, .7, .26], [1.05, .75, .24], [.1, -1, .22]]) q.ball(x, y, 0, r, '#7a4a2a', { seg: 9, sz: .3 }); }); p.part(0, 1.5, .4, q => { for (const [x, y] of [[-.4, .5], [.45, -.3], [-.3, -.8]]) for (const a of [0, PI / 2]) q.box(x, y - .3 + (a ? .3 : 0), 0, .12, .6, .06, '#ffffff', { rz: a, flat: 1 }); }); }, set(g, t) { g[0].scale.setScalar(Math.max(.001, 1 - t)); g[1].scale.setScalar(t > .7 ? 1 : .001); } },
  };
  const ALL = Object.keys(V), EASY = ['cay', 'coc', 'cua', 'bong', 'be', 'phong'];
  const wd = (k, t) => V[k].w[t ? 0 : 1], st = (k, t) => `${cap(V[k].n)} ${wd(k, t)}.`, pull = (k, t) => `Con làm cho ${V[k].n} ${wd(k, t)} nhé.`, pair = k => `${cap(V[k].w[0])} ngược với ${V[k].w[1]}.`;

  // ================= TỪ ĐI CÙNG
  const NOUN = { 'mèo': ['con', '🐱'], 'gà': ['con', '🐔'], 'cá': ['con', '🐟'], 'voi': ['con', '🐘'], 'táo': ['quả', '🍎'], 'cam': ['quả', '🍊'], 'lê': ['quả', '🍐'], 'ghế': ['cái', '🪑'], 'áo': ['cái', '👕'], 'túi': ['cái', '👜'], xe: ['chiếc', '🚗'], hoa: ['bông', '🌷'] }, full = n => `${NOUN[n][0]} ${n}`, ofc = c => Object.keys(NOUN).filter(n => NOUN[n][0] === c);
  const RULE = { con: 'Từ con hay đi với con vật.', 'cái': 'Từ cái hay đi với đồ vật.', 'quả': 'Từ quả hay đi với trái cây.', 'chiếc': 'Từ chiếc hay đi với xe.', 'bông': 'Từ bông hay đi với hoa.' }, SLIP = [['cái', 'mèo'], ['cái', 'gà'], ['quả', 'voi'], ['quả', 'ghế'], ['con', 'táo']];
  const MATE = [['voi', 'Voi to.', [['kien', 'Kiến nhỏ.']], 'To ngược với nhỏ.'], ['lua', 'Lửa nóng.', [['kem', 'Kem lạnh.'], ['tuyet', 'Người tuyết lạnh.']], 'Nóng ngược với lạnh.'], ['tho', 'Thỏ nhanh.', [['rua', 'Rùa chậm.'], ['oc', 'Ốc sên chậm.']], 'Nhanh ngược với chậm.']], tu = s => s.slice(0, -1).split(' ').pop();

  // ================= THƯ
  const ON = { 'cá': 'cờ', 'gà': 'gờ', 'bò': 'bờ', 'hổ': 'hờ', 'mèo': 'mờ', 'chó': 'chờ' }, onset = w => `Chữ đầu của tiếng này đọc là ${ON[w]}.`, SETS = [['cá', 'bò'], ['gà', 'mèo'], ['chó', 'mèo'], ['hổ', 'cá'], ['bò', 'gà']];
  const WHERE = ['ở trên bàn', 'ở dưới bàn', 'ở trong hộp'], no = s => 'không ' + s, DOOR = { 'đỏ': '#ef3b3b', 'vàng': '#ffd21f', 'tím': '#9a5cf0' };
  const FACT = { 'có cây': h => h.tree, 'không có cây': h => !h.tree, 'có cờ': h => h.flag, 'không có cờ': h => !h.flag, 'có cửa đỏ': h => h.door === 'đỏ', 'không có cửa đỏ': h => h.door !== 'đỏ', 'có cửa vàng': h => h.door === 'vàng', 'có cửa tím': h => h.door === 'tím' };
  const TWO = [['có cây', 'không có cờ'], ['có cờ', 'không có cây'], ['có cửa đỏ', 'không có cây'], ['có cửa vàng', 'không có cờ'], ['có cây', 'không có cửa đỏ']];
  const paper = (rows, hot) => `<div style="background:#fffdf4;border-radius:12px;box-shadow:inset 0 0 0 5px #ff9db8;padding:12px 26px;font-size:46px;line-height:1.3">${rows.map((r, i) => `<div${hot === i ? ' style="background:#fff1a8;color:#e02f6e;border-radius:10px"' : ''}>${r}</div>`).join('')}</div>`;

  // ================= CÂU NÓI. O: câu của trò cũ, lấy nguyên văn. N: câu mới
  const O = {
    need: 'Mình cần tiếng này:', fix: 'Biển này viết sai dấu rồi. Con đổi dấu khác cho đúng hình nhé.', none: 'Tiếng này chưa ra hình gì cả.',
    mir: 'Con nhìn gương kìa, ngược lại rồi!', mid: 'Chưa tới nơi. Con kéo thêm nhé.', same: 'Hình này giống hệt rồi, chưa ngược lại.', opp: 'Con làm trong gương ngược lại nhé.', fog: 'Gương mờ này luôn làm ngược lại.', want: 'Con làm sao để trong gương thành thế này?', see: 'Con xem trong gương nhé.', other: 'Con kéo về phía bên kia nhé.',
    cq: 'Bạn này là con hay quả?', both: 'Nói quả táo hay trái táo đều đúng.', mate: 'Bạn này ngược với ai?', fine: 'Bạn này nói đúng rồi.', must: 'Mình nói thế này mới đúng.',
    sort: 'Con đọc từng lá thư, rồi bỏ vào đúng hòm thư nhé.', box: 'Hòm thư này của', same2: 'Chữ hoa hay chữ thường thì đọc vẫn giống nhau.', is: 'Trên thư viết là', lit: 'Con đọc lại chỗ đang sáng nhé.', slow: 'Con đọc từng tiếng, thật chậm nhé.',
    put: 'Con đọc thư, rồi đưa bạn thú vào đúng chỗ trong thư nhé.', put2: 'Có hai câu. Con đọc cả hai, rồi đưa hai bạn vào đúng chỗ nhé.', alone: 'Mỗi chỗ chỉ có một bạn thôi.', did: 'Con đã đặt', not: 'Con chưa đặt bạn này vào phòng.',
    str1: 'Thư có hai câu. Con tìm một nhà đúng cả hai câu nhé.', house: 'Nhà con chọn', end: 'Gương thần vui lắm! Con biết nhiều cặp từ ngược nhau rồi!',
  };
  const N = {
    buy: 'Cho tớ mua hàng với!', what: 'Ơ, cái thúng vừa biết đi, vừa biết nói!', slide: 'Con chọn máng có đúng dấu cho thùng trượt nhé.', go: 'Đúng món tớ thích rồi! Tớ đội về đây!',
    try: 'Tớ muốn thử cái gương thần này!', lever: 'Con đứng lên nút mũi tên để kéo cần nhé.',
    oops: 'Ối! Tớ va phải kệ, hàng đổ hết rồi!', slip: 'Có hai thẻ hàng ghi nhầm. Con đọc rồi tìm nhé.', mate2: 'Con đưa từng bạn tới chỗ bạn ngược lại nhé.',
    letter: 'Thư của tớ đây! Xếp chỗ cho các bạn giúp tớ nhé!', wrong: 'Ối, tớ viết nhầm dấu rồi!', ride: 'Chở gương thần tới Công Viên giúp tớ với!', find: 'Con đọc thư, rồi tìm đúng nhà nhé.', home: 'Đúng nhà rồi! Mọi người đang đợi con đó!',
    who: 'Đố biết ai đang núp dưới cái thúng này?', ant: 'Là tớ, Kiến Tí! Tớ bé quá nên phải đội thúng.', big: 'Oa! Kiến to từ trong gương bước ra kìa!', see: 'Bây giờ ai cũng nhìn thấy tớ rồi!',
  };
  const story = h => [`${h} ơi, sạp phép của cô đổi dấu là đổi món hàng!`, 'Hôm nay con làm chủ sạp phép giúp cô nhé?'];

  // ================= VẬT 3D
  function tee(p, c, y, k = 1) { p.box(0, y - 1.35 * k, 0, 1.9 * k, 2.4 * k, .5 * k, c); for (const s of [-1, 1]) p.box(s * 1.2 * k, y + .15 * k, 0, 1 * k, .85 * k, .46 * k, c, { rz: s * -.55 }); p.box(0, y + .92 * k, .02, .7 * k, .16 * k, .52 * k, '#ffffff'); }
  const leaves = (p, y, n, r, c = '#4fb551', h = .8) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; p.cone(Math.cos(a) * r * .4, y, Math.sin(a) * r * .4, r * .32, h, c, { seg: 5, rz: -Math.cos(a) * .7, rx: Math.sin(a) * .7 }); } };
  // thú ngồi: một khuôn, đổi tai, mõm, màu
  const BEAST = { 'mèo': ['#ffb04d', '#fff0d0'], 'chó': ['#c98f5a', '#fff0dc'], 'bò': ['#ffffff', '#ffc4cf'], 'hổ': ['#ff9a2e', '#fff6e4'], voi: ['#9fb0c8', '#c9d5e5'], tho: ['#f7f1ec', '#ffd6e0'] };
  const beast = k => p => {
    const [c, l] = BEAST[k]; p.ball(0, .72, 0, .68, c, { seg: 13, sy: 1.05 }); p.ball(0, .68, .3, .48, l, { seg: 10, sz: .85 }); p.ball(0, 1.7, .1, .68, c, { seg: 15, sy: .93 });
    for (const s of [-1, 1]) {
      p.soft(s * .34, 0, .3, .4, .28, .6, c, { b: .12 }); p.ball(s * .6, .92, .28, .19, c, { seg: 7, sy: 1.5 }); p.ball(s * .44, 1.52, .6, .11, '#ff9fb2', { seg: 6, sz: .4 });
      if (k === 'mèo') { p.cone(s * .4, 2.08, .05, .28, .55, c, { seg: 4, rz: -s * .22 }); p.cone(s * .39, 2.12, .14, .15, .35, '#ff9fb8', { seg: 4, rz: -s * .22 }); for (const j of [0, 1]) p.box(s * .56, 1.5 - j * .1, .62, .42, .03, .03, K, { rz: s * (j ? -.15 : .1) }); }
      if (k === 'chó') p.ball(s * .68, 1.62, .04, .23, '#6f4527', { seg: 8, sy: 2.1, sz: .8, rz: s * .2 });
      if (k === 'bò') { p.cone(s * .32, 2.2, .05, .13, .42, '#ffe2a8', { seg: 7, rz: -s * .35 }); p.ball(s * .76, 1.82, 0, .25, '#6b4a35', { seg: 8, sy: .6, sz: .5 }); p.ball(s * .45, .95, .32, .24, '#4b3a34', { seg: 8, sz: .8 }); }
      if (k === 'hổ') { p.ball(s * .48, 2.22, 0, .24, c, { seg: 9, sz: .6 }); for (const j of [0, 1]) p.box(s * .58, 1.62 + j * .22, .32, .08, .09, .45, K, { flat: 1 }); p.box(s * .62, .8, .12, .12, .1, .6, K, { flat: 1 }); }
      if (k === 'voi') p.ball(s * .88, 1.76, -.05, .56, c, { seg: 11, sz: .25 }); if (k === 'tho') { p.ball(s * .24, 2.62, 0, .18, c, { seg: 8, sy: 3.1, rz: -s * .12 }); p.ball(s * .24, 2.62, .1, .1, '#ff9fb8', { seg: 7, sy: 4, rz: -s * .12 }); }
    }
    if (k === 'bò') { p.ball(-.3, 1.98, .42, .26, '#4b3a34', { seg: 8, sz: .6 }); p.ball(0, 1.42, .62, .4, '#ffb3c4', { seg: 11, sy: .68, sz: .7 }); for (const s of [-1, 1]) p.ball(s * .15, 1.46, .89, .06, '#a8435f', { seg: 5 }); p.ball(0, .3, .66, .17, '#ff9fb2', { seg: 7 }); }
    else if (k === 'voi') for (let i = 0; i < 6; i++) p.ball(0, 1.5 - i * .2, .72 + (i > 3 ? (i - 3) * .13 : 0), .22 - i * .015, c, { seg: 8 });
    else { p.ball(0, 1.52, .62, .28, l, { seg: 10, sy: .72, sz: .8 }); p.ball(0, 1.63, .85, .1, k === 'mèo' || k === 'tho' ? '#ff6f8a' : K, { seg: 7 }); }
    if (k === 'hổ') for (const x of [-.2, 0, .2]) p.box(x, 2.12, .5 - Math.abs(x) * .3, .09, .24, .07, K, { rx: -.6, flat: 1 });
    eyes(p, 1.84, .7, .25, .1);
  };
  const X = {
    'dưa': p => { for (let i = 0; i < 12; i++) p.raw(new p.T.SphereGeometry(1, 2, 10, i * PI / 6, PI / 6), 0, .95, 0, 1.05, .92, 1.05, i % 2 ? '#8fd66a' : '#2f8f45', { flat: 1 }); p.cyl(0, 1.82, 0, .07, .35, '#4d7a35', { seg: 5, rz: .3 }); p.cyl(.75, -.1, 1.15, .74, .26, '#2f8f45', { rx: PI / 2, seg: 18 }); p.cyl(.75, -.1, 1.2, .6, .28, '#ff5a62', { rx: PI / 2, seg: 18, flat: 1 }); for (const x of [.45, .75, 1.05]) p.ball(x, x === .75 ? .3 : .16, 1.5, .06, K, { seg: 5, sy: 1.5 }); },
    'dừa': p => { p.ball(0, 1, 0, 1, '#8a5a34', { seg: 14 }); for (let i = 0; i < 9; i++) p.box(Math.sin(i * 2.4) * .8, .5 + (i % 4) * .3, .55 + (i % 3) * .12, .07, .3, .07, '#6b4326', { rz: i }); for (const [x, y] of [[-.2, 1.25], [.2, 1.25], [0, .95]]) p.ball(x, y, .93, .11, K, { seg: 7 }); p.cyl(.35, 1.8, 0, .07, 1, '#ff5d86', { seg: 6, rz: -.35 }); p.cyl(1.3, 0, .5, .35, .3, '#8a5a34', { seg: 14, r2: .75 }); p.cyl(1.3, .28, .5, .68, .06, '#ffffff', { seg: 14, flat: 1 }); },
    'dứa': p => { p.ball(0, .95, 0, .78, '#f5b02e', { seg: 13, sy: 1.22 }); for (let i = 0; i < 22; i++) { const a = i * 2.4, y = .25 + i * .065, r = .8 * Math.sqrt(Math.max(.05, 1 - ((y - .95) / .97) ** 2)); p.cone(Math.sin(a) * r, y, Math.cos(a) * r, .1, .2, '#c97a1a', { seg: 4 }); } leaves(p, 1.75, 7, .9, '#3f9f4a', 1); p.cone(0, 1.8, 0, .25, 1.3, '#57b84a', { seg: 5 }); },
    ca: p => { p.cyl(0, 0, 0, .8, 1.7, '#5cc8f2', { seg: 18, r2: .86 }); p.cyl(0, 1.66, 0, .88, .12, '#ffffff', { seg: 18 }); p.cyl(0, 1.72, 0, .74, .08, '#2f8fbf', { seg: 16, flat: 1 }); p.ring(1.02, .9, 0, .45, .13, '#3aa7d6', { seg: 14 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.257) * .22, .85 + Math.cos(i * 1.257) * .22, .82, .13, '#ffffff', { seg: 6, sz: .4 }); p.ball(0, .85, .86, .12, '#ffd23f', { seg: 6, sz: .5 }); },
    'cà': p => { p.ball(.1, .72, 0, .74, '#7b3fb5', { seg: 14 }); p.ball(-.35, 1.35, 0, .5, '#8a4cc6', { seg: 12, sy: 1.3, rz: .5 }); leaves(p, 1.7, 5, .55, '#4fae4a', .5); p.cyl(-.62, 1.85, 0, .1, .5, '#4fae4a', { seg: 6, rz: .4 }); p.ball(-.2, 1, .62, .12, '#d3b2f2', { seg: 6, sy: 2 }); },
    'cá': p => { p.ball(0, 1, 0, .95, '#4db4f5', { seg: 14, sy: .72, sz: .5 }); p.ball(0, .8, .1, .72, '#d8f3ff', { seg: 10, sy: .5, sz: .52 }); for (const s of [-1, 1]) p.ball(1.15, 1 + s * .3, 0, .42, '#ff9f43', { seg: 8, sz: .25, sy: .5, rz: s * .7 }); p.ball(.05, 1.7, 0, .4, '#ff9f43', { seg: 8, sz: .22, sy: .6 }); p.ball(.2, .85, .5, .25, '#ff9f43', { seg: 7, sz: .3, sy: .6 }); p.ball(-.5, 1.18, .38, .18, '#ffffff', { seg: 8 }); p.ball(-.53, 1.18, .52, .1, K, { seg: 7 }); p.ball(-.92, .9, .1, .12, '#ff7a8f', { seg: 6 }); },
    'bò': beast('bò'), 'hổ': beast('hổ'),
    'bó': p => { p.cone(0, 1.7, 0, .75, 1.7, '#ffd9e6', { seg: 10, rx: PI }); const c = ['#ff5d86', '#ffd23f', '#ff9f43', '#b48cff', '#ff7aa2', '#ffffff', '#ff5d5d']; for (let i = 0; i < 7; i++) { const a = i * 1.047, r = i ? .55 : 0; p.ball(Math.cos(a) * r, 1.95 + (i ? 0 : .28), Math.sin(a) * r, .34, c[i], { seg: 9, sy: .75 }); p.ball(Math.cos(a) * r, 2.18 + (i ? 0 : .28), Math.sin(a) * r + .1, .13, '#ffb52e', { seg: 6 }); } for (const s of [-1, 1]) p.ball(s * .26, .75, .4, .24, '#ff3f6e', { seg: 7, sy: .6 }); leaves(p, 1.6, 6, .9, '#4fb551', .5); },
    'cò': p => { for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .06, 1.1, '#ff9d2e', { seg: 5 }); p.box(s * .2, 0, .15, .3, .06, .45, '#ff9d2e'); } p.ball(0, 1.45, -.1, .62, '#ffffff', { seg: 12, sz: 1.35, sy: .85 }); p.ball(0, 1.5, -.85, .32, K, { seg: 8, sz: 1.3 }); p.cyl(0, 1.6, .45, .16, 1.1, '#ffffff', { seg: 8, rx: .15 }); p.ball(0, 2.8, .66, .36, '#ffffff', { seg: 11 }); p.cone(0, 2.74, .9, .14, 1.05, '#ff9d2e', { seg: 7, rx: PI / 2 }); eyes(p, 2.88, .95, .19, .08); for (const s of [-1, 1]) p.ball(s * .58, 1.5, -.15, .3, '#e8eef5', { seg: 8, sz: 2, sy: 1.2 }); },
    'cỏ': p => { p.cyl(0, 0, 0, 1.15, .3, '#a9743f', { seg: 16, r2: 1 }); for (let i = 0; i < 19; i++) { const a = i * 2.4, r = .2 + (i % 4) * .22; p.cone(Math.cos(a) * r, .25, Math.sin(a) * r, .17, 1.4 + (i % 3) * .4, i % 2 ? '#58c43a' : '#7ddb55', { seg: 4, rz: -Math.cos(a) * .3 * r, rx: Math.sin(a) * .3 * r }); } p.ball(.5, .55, .85, .18, '#ff4f4a', { seg: 8 }); p.ball(.5, .55, 1, .09, K, { seg: 6 }); },
    'cọ': p => { p.at(0, 0, 0, 0, q => { q.cone(-.9, .72, 0, .42, .95, '#e2403a', { seg: 10, rz: PI - .75 }); q.cyl(-.88, .7, 0, .42, .5, '#c9d2dc', { seg: 10, rz: -.82, r2: .32 }); q.cyl(-.5, 1.04, 0, .16, 2.3, '#e0a45c', { seg: 9, rz: -.82, r2: .1 }); }); p.ball(-1.3, .1, .4, .45, '#e2403a', { seg: 9, sy: .15 }); p.ball(.6, .1, .7, .4, '#4db8f5', { seg: 9, sy: .15 }); p.ball(-.2, .1, .95, .32, '#ffd23f', { seg: 9, sy: .15 }); },
    'hồ': p => { p.cyl(0, 0, 0, 1.75, .22, '#7cc66a', { seg: 20 }); p.cyl(0, .16, 0, 1.45, .12, '#4db8f0', { seg: 20, flat: 1 }); for (const [x, z] of [[-.5, .4], [.4, -.1], [-.1, .9]]) p.box(x, .27, z, .7, .03, .09, '#ffffff', { flat: 1 }); p.cone(-1, .2, -1, .75, 1.5, '#5fae58', { seg: 6 }); p.cone(.1, .2, -1.25, .9, 1.9, '#7cc66a', { seg: 6 }); p.cone(1.05, .2, -1, .7, 1.3, '#5fae58', { seg: 6 }); p.ball(.55, .42, .55, .3, '#ffd23f', { seg: 8, sy: .75, sz: 1.2 }); p.ball(.55, .72, .72, .2, '#ffd23f', { seg: 8 }); p.cone(.55, .66, .88, .08, .2, '#ff8a1f', { seg: 5, rx: PI / 2 }); },
    'hố': p => { p.cyl(0, 0, 0, 1.75, .5, '#c98a5a', { seg: 18, r2: 1.4 }); p.cyl(0, .42, 0, 1.45, .12, '#6cc04a', { seg: 18 }); p.cyl(0, .46, 0, 1.05, .1, '#24140e', { seg: 18, flat: 1 }); p.at(1.2, .45, -.4, 0, q => { q.cyl(0, 0, 0, .09, 1.7, '#e0a45c', { seg: 6, rz: -.2 }); q.box(.36, 1.6, 0, .6, .12, .12, '#c0392b', { rz: -.2 }); }); for (const s of [-1, 1]) { p.ball(s * .22, .62, .2, .16, '#ffffff', { seg: 8 }); p.ball(s * .22, .64, .33, .08, K, { seg: 6 }); } },
    'sữa': p => { p.cyl(0, 0, 0, .72, 1.9, '#f3fbff', { seg: 18, r2: .85 }); p.cyl(0, 1.86, 0, .8, .1, '#ffffff', { seg: 18, flat: 1 }); p.ring(0, 1.94, 0, .85, .06, '#a9d8ee', { rx: PI / 2, seg: 20 }); for (const [x, y, r] of [[-.3, 1.2, .24], [.35, .8, .28], [-.1, .45, .18]]) p.ball(x, y, .72, r, '#4b3a34', { seg: 8, sz: .3 }); p.cyl(.35, 1.4, 0, .08, 1.6, '#ff5d86', { seg: 6, rz: -.25 }); },
    'sửa': p => { p.soft(0, .35, 0, 2.4, .65, 1.2, '#e2403a', { b: .15 }); p.soft(-.1, .9, 0, 1.3, .65, 1.05, '#8fd9ff', { b: .15 }); p.box(-.1, 1.5, 0, 1.1, .1, 1, '#e2403a'); for (const x of [-.75, .75]) p.cyl(x, .35, .5, .36, .28, K, { rx: PI / 2, seg: 12 }); p.cyl(1.2, 1.1, .75, .13, 1.5, '#aab6c6', { seg: 6, rz: -.4 }); p.ring(1.85, 2.7, .75, .28, .13, '#aab6c6', { seg: 10 }); },
    'sứa': p => { p.raw(new p.T.SphereGeometry(1, 16, 7, 0, PI * 2, 0, PI / 2), 0, 1.35, 0, 1.05, 1.1, 1.05, '#f0a8ff'); p.cyl(0, 1.25, 0, 1.06, .16, '#d982ee', { seg: 16 }); eyes(p, 1.8, .9, .3, .12); for (let i = 0; i < 7; i++) for (let k = 0; k < 6; k++) p.ball(Math.cos(i * .9) * .72 + Math.sin(k * 1.2 + i) * .1, 1.15 - k * .19, Math.sin(i * .9) * .72, .12, '#c46bdc', { seg: 5 }); },
    'vẽ': p => { for (const s of [-1, 1]) p.cyl(s * .75, 0, 0, .08, 2.7, '#a9643a', { seg: 5, rz: s * .12 }); p.box(0, .75, .12, 2, 1.7, .1, '#ffffff'); p.box(0, .68, .2, 2.2, .12, .3, '#a9643a'); p.ball(.6, 2.05, .2, .2, '#ffc52e', { seg: 9, sz: .3 }); p.box(-.35, .95, .2, .75, .6, .05, '#ff9f6b', { flat: 1 }); p.cone(-.35, 1.55, .2, .55, .45, '#e2403a', { seg: 4, flat: 1, ry: PI / 4 }); p.cyl(1.15, .85, .4, .1, 1.1, '#ffd23f', { seg: 6, rz: .6 }); },
    'vé': p => { p.at(0, .3, 0, 0, q => { q.box(0, 0, 0, 2.6, 1.4, .18, '#ffb52e', { rz: .12 }); q.box(-.1, .16, .1, 2, 1.05, .05, '#fff3d6', { rz: .12, flat: 1 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; q.ball(-.25 + Math.sin(a) * .22, .75 + Math.cos(a) * .22, .15, .15, '#e2403a', { seg: 6, sz: .4 }); } q.ball(-.25, .75, .17, .2, '#e2403a', { seg: 7, sz: .4 }); for (let i = 0; i < 4; i++) q.ball(.72, .3 + i * .27, .16, .06, '#c98a1a', { seg: 5 }); }); },
    've': p => { p.ball(0, 1.05, 0, .55, '#7a8f3a', { seg: 11, sy: 1.75, sz: .75 }); for (const y of [.5, .8, 1.1]) p.ring(0, y, .02, .46, .05, '#4f5f22', { rx: PI / 2, seg: 12 }); p.ball(0, 1.85, .1, .52, '#94ab48', { seg: 11, sy: .7 }); for (const s of [-1, 1]) { p.ball(s * .5, 1.98, .2, .23, '#e2403a', { seg: 9 }); p.ball(s * .52, 2, .4, .08, K, { seg: 6 }); p.ball(s * .75, .95, -.15, .95, '#d5f2ff', { seg: 9, sy: 1.15, sz: .1, rz: s * .55 }); } },
    'mèo': beast('mèo'), 'chó': beast('chó'), voi: beast('voi'), tho: beast('tho'),
    'gà': p => { for (const s of [-1, 1]) { p.cyl(s * .25, 0, .05, .06, .45, '#ff9a2e', { seg: 5 }); p.box(s * .25, 0, .18, .28, .07, .4, '#ff9a2e'); p.ball(s * .68, 1.05, -.05, .24, '#f0dcc0', { seg: 9, sy: 1.5, sz: 2.2 }); } p.ball(0, 1, 0, .72, '#ffffff', { sz: 1.15, seg: 12 }); p.ball(0, 1.85, .35, .45, '#ffffff', { seg: 12, sy: 1.15 }); p.cone(0, 1.78, .72, .15, .4, '#ff9a2e', { seg: 6, rx: PI / 2 }); p.ball(0, 1.5, .78, .13, '#f0344b', { seg: 6, sy: 1.5 }); eyes(p, 1.98, .72, .2, .085); for (let i = 0; i < 3; i++) p.ball(0, 2.38 - Math.abs(i - 1) * .06, .55 - i * .2, .15, '#f0344b', { seg: 7, sy: 1.4 }); p.cone(0, 1.2, -.7, .4, .9, '#ffffff', { seg: 6, rx: -.8 }); },
    'táo': p => { p.ball(0, .72, 0, .75, '#ff4d4d', { seg: 13, sy: .93 }); p.cyl(0, 1.3, 0, .06, .45, '#6b4a35', { seg: 5 }); p.ball(.3, 1.6, 0, .27, '#5cc54a', { seg: 7, sy: .35 }); p.ball(-.3, 1, .55, .12, '#ffb3b3', { seg: 6 }); },
    cam: p => { p.ball(0, .75, 0, .76, '#ff9a2e', { seg: 13 }); p.ball(.18, 1.5, 0, .28, '#4fb551', { seg: 7, sy: .3 }); p.cyl(0, 1.42, 0, .06, .2, '#6b4a35', { seg: 5 }); },
    'lê': p => { p.ball(0, .62, 0, .66, '#cfe05a', { seg: 13 }); p.ball(0, 1.25, 0, .42, '#d9e86e', { seg: 11, sy: 1.2 }); p.cyl(0, 1.65, 0, .06, .4, '#6b4a35', { seg: 5, rz: .2 }); p.ball(.3, 1.85, 0, .25, '#5cc54a', { seg: 7, sy: .3 }); },
    'ghế': p => { for (const x of [-.5, .5]) for (const z of [-.45, .45]) p.box(x, 0, z, .16, .8, .16, '#8a5232'); p.box(0, .8, 0, 1.3, .18, 1.2, '#ff9a4c'); p.box(0, .9, -.52, 1.3, 1.2, .16, '#ff9a4c'); p.box(0, 1.25, -.42, .9, .5, .06, '#ffd9b0'); },
    'áo': p => tee(p, '#ff7aa2', 1.05, .7),
    'túi': p => { p.soft(0, 0, 0, 1.5, 1.1, .7, '#b06ad9', { b: .18 }); p.ring(0, 1.1, 0, .42, .09, '#7c3fa8', { seg: 14 }); p.box(0, .55, .36, .3, .3, .08, '#ffd23f'); },
    xe: p => { p.soft(0, .3, 0, 2.3, .65, 1.15, '#4db4f5', { b: .15 }); p.soft(-.1, .85, 0, 1.25, .6, 1, '#d8f3ff', { b: .15 }); p.box(-.1, 1.42, 0, 1.05, .1, .95, '#4db4f5'); for (const x of [-.7, .7]) for (const z of [-.45, .5]) p.cyl(x, .32, z, .33, .24, K, { rx: PI / 2, seg: 12 }); p.ball(1.12, .65, .35, .13, '#ffd23f', { seg: 7 }); },
    hoa: p => { p.cyl(0, 0, 0, .08, 1.5, '#4fae4a', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .35, .6, 0, .36, '#5cc54a', { seg: 8, sy: .4, rz: s * .6 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(Math.sin(a) * .48, 1.8 + Math.cos(a) * .48, 0, .34, '#ff7aa2', { seg: 9, sz: .5 }); } p.ball(0, 1.8, .1, .3, '#ffd23f', { seg: 10, sz: .7 }); },
    lua: p => { for (const [a, c] of [[.5, '#8a5232'], [-.5, '#a9643a']]) p.cyl(-Math.sin(a) * 1, .1, 0, .16, 2, c, { seg: 7, rz: -a * 2.6, rx: 0 }); p.cone(0, .3, 0, .85, 2, '#ff5a2e', { seg: 9 }); p.cone(-.45, .3, .2, .5, 1.3, '#ff7a2e', { seg: 7 }); p.cone(.5, .3, .15, .5, 1.45, '#ff7a2e', { seg: 7 }); p.cone(0, .3, .45, .5, 1.25, '#ffd23f', { seg: 8 }); eyes(p, .85, .85, .2, .08); },
    kem: p => { p.cone(0, 1.3, 0, .5, 1.3, '#e8a95c', { seg: 10, rx: PI }); p.ball(0, 1.5, 0, .58, '#ff9fc4', { seg: 12 }); p.ball(0, 2.1, 0, .45, '#fff6e4', { seg: 11 }); p.ball(0, 2.58, 0, .15, '#e2403a', { seg: 7 }); },
    tuyet: p => { p.ball(0, .65, 0, .7, '#ffffff', { seg: 13 }); p.ball(0, 1.65, 0, .5, '#ffffff', { seg: 12 }); eyes(p, 1.75, .45, .17, .07); p.cone(0, 1.6, .45, .09, .45, '#ff8a2b', { seg: 6, rx: PI / 2 }); p.cyl(0, 2.02, 0, .55, .07, K, { seg: 12 }); p.cyl(0, 2.05, 0, .36, .45, K, { seg: 12 }); p.ring(0, 1.22, 0, .42, .11, '#e2403a', { rx: PI / 2, seg: 12 }); },
    rua: p => { p.ball(0, .6, 0, .8, '#3f9f4a', { seg: 13, sy: .8 }); for (const [x, z] of [[0, 0], [.4, .35], [-.4, .35], [.35, -.4], [-.35, -.4]]) p.ball(x, x ? .98 : 1.18, z, .2, '#8fd66a', { seg: 7, sy: .5 }); p.cyl(0, .3, 0, .85, .16, '#e8d79a', { seg: 14 }); p.ball(0, .85, .95, .38, '#a5d977', { seg: 10 }); eyes(p, .98, 1.26, .16, .07); for (const s of [-1, 1]) for (const z of [-.45, .5]) p.ball(s * .7, .16, z, .24, '#a5d977', { seg: 7, sy: .8 }); },
    oc: p => { p.ball(.1, .2, 0, .5, '#ffd9a0', { seg: 10, sy: .42, sz: .75 }); p.ball(-.55, .2, 0, .5, '#ffd9a0', { seg: 10, sy: .42, sz: .7 }); p.cyl(-.3, .95, -.28, .78, .56, '#ff9a4c', { rx: PI / 2, seg: 18 }); for (const [r, c] of [[.56, '#ffd0a0'], [.36, '#ff9a4c'], [.17, '#ffd0a0']]) p.cyl(-.3, .95, .26, r, .06 + (.6 - r) * .1, c, { rx: PI / 2, seg: 14, flat: 1 }); p.ball(.8, .6, .1, .36, '#ffd9a0', { seg: 10, sy: 1.2 }); for (const s of [-1, 1]) { p.cyl(.8 + s * .16, .9, .1, .04, .5, '#ffd9a0', { seg: 5 }); p.ball(.8 + s * .16, 1.45, .12, .13, K, { seg: 7 }); } },
  };
  // kiến: đứng hai chân, bốn tay, râu cong
  const ant = p => {
    const c = '#d9502e', d = '#b53c22'; p.ball(0, .95, -.62, .62, d, { seg: 13, sy: 1.1 }); p.ball(0, 1.15, 0, .42, c, { seg: 11, sy: 1.15 }); p.ball(0, 2.1, .08, .74, c, { seg: 16, sy: .92 }); p.ball(0, 1.12, .2, .28, '#ffc59a', { seg: 9 });
    for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .09, .85, d, { seg: 6 }); p.soft(s * .22, 0, .12, .34, .2, .55, '#3b2a5c', { b: .08 }); p.cyl(s * .35, 1.3, .05, .07, .85, d, { seg: 6, rz: -s * 1.9 }); p.cyl(s * .35, 1.05, .05, .07, .75, d, { seg: 6, rz: -s * 2.35 }); p.ball(s * 1.15, 1.02, .05, .14, c, { seg: 7 }); p.ball(s * .88, .5, .05, .13, c, { seg: 7 }); p.cyl(s * .25, 2.65, .1, .05, .7, d, { seg: 5, rz: -s * .5 }); p.ball(s * .6, 3.28, .1, .16, '#ffd23f', { seg: 8 }); p.ball(s * .27, 2.2, .7, .19, '#ffffff', { seg: 9 }); p.ball(s * .25, 2.2, .85, .1, K, { seg: 8 }); p.ball(s * .5, 1.9, .62, .13, '#ff9f8a', { seg: 7, sz: .4 }); }
    for (let i = -2; i <= 2; i++) p.ball(i * .1, 1.78 + i * i * .03, .77, .055, '#7a1f14', { seg: 5 });
  };
  X.kien = p => { p.cyl(0, 0, 0, .8, .3, '#8fd66a', { seg: 12 }); p.at(0, .3, 0, 0, ant, .36); };
  // cái thúng úp: đan mây, hai lỗ mắt
  const thung = p => { p.cyl(0, .1, 0, 1.3, 1.25, '#e0a458', { r2: .95, seg: 18 }); p.cyl(0, 0, 0, 1.42, .24, '#b9783a', { seg: 18 }); p.cyl(0, 1.3, 0, .98, .12, '#b9783a', { seg: 18 }); for (let i = 0; i < 14; i++) { const a = i * PI / 7; p.box(Math.sin(a) * 1.16, .3, Math.cos(a) * 1.16, .16, .95, .06, i % 2 ? '#c98a42' : '#f3c587', { ry: a, rx: 0 }); } p.ring(0, .75, 0, 1.17, .06, '#b9783a', { rx: PI / 2, seg: 18 }); for (const s of [-1, 1]) { p.ball(s * .34, .78, 1.1, .2, K, { seg: 9, sz: .45 }); p.ball(s * .34 + .04, .84, 1.2, .07, '#ffffff', { seg: 6 }); } };
  const crate = p => { p.box(0, 0, 0, 1.7, 1.35, 1.5, '#d99a55'); for (const y of [.1, .55, 1]) p.box(0, y, .77, 1.7, .26, .06, '#f3c587', { flat: 1 }); for (const s of [-1, 1]) p.box(s * .76, 0, .8, .18, 1.35, .08, '#a9683a'); p.box(0, 1.35, 0, 1.85, .16, 1.65, '#c98a4b'); };
  const boing = p => { for (let i = 0; i < 6; i++) p.ring(0, .3 + i * .28, 0, .45, .07, '#aab6c6', { rx: PI / 2 + .2, seg: 12 }); p.ball(0, 2.15, 0, .5, '#ffffff', { seg: 10 }); p.ball(.1, 2.2, .4, .16, '#ff5d5d', { seg: 7 }); eyes(p, 2.4, .42, .18, .08); };
  // máng trượt dáng giọng
  const yAt = (t, u) => { const h = T[t].h; for (let i = 1; i < h.length; i++) if (u <= h[i][0]) { const [a, b] = h[i - 1], [c, d] = h[i]; return b + (d - b) * (u - a) / (c - a); } return h[h.length - 1][1]; }, endU = t => T[t].h[T[t].h.length - 1][0];
  const rail = (t, w) => p => { const h = T[t].h; h.forEach(([u, y], i) => { const x = (u - .5) * w; if (i === 0 || i === h.length - 1 || T[t].gap === i || T[t].gap === i - 1) p.cyl(x, 0, -.2, .13, y, '#fffaf0', { seg: 6 }); if (!i || T[t].gap === i - 1) return; const [a, b] = h[i - 1], x0 = (a - .5) * w, L = Math.hypot(x - x0, y - b), rz = Math.atan2(y - b, x - x0); p.box((x + x0) / 2, (y + b) / 2 - .1, 0, L + .12, .22, 1.3, T[t].col, { rz, flat: 1 }); for (const s of [-1, 1]) p.box((x + x0) / 2, (y + b) / 2, s * .65, L + .12, .28, .12, '#ffffff', { rz }); }); };
  const mirror = p => { p.raw(new p.T.CircleGeometry(1, 30), 0, 2.55, 0, 2.15, 2.5, 1, '#c9efff', { flat: 1, top: '#f4fcff' }); p.raw(new p.T.CircleGeometry(1, 30), 0, 2.55, -.05, 2.15, 2.5, 1, '#c98a1a', { flat: 1, ry: PI }); p.raw(new p.T.TorusGeometry(1, .1, 7, 30), 0, 2.55, 0, 2.2, 2.55, 2, '#ffc93f'); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(Math.sin(a) * 2.25, 2.55 + Math.cos(a) * 2.6, .15, .2, i % 2 ? '#ff7aa2' : '#fff3b0', { seg: 7 }); } for (const s of [-1, 1]) p.cyl(s * 1.7, 0, -.1, .16, 1.2, '#c98a1a', { seg: 7, rz: s * .4 }); };
  const fogP = p => { p.raw(new p.T.CircleGeometry(1, 30), 0, 2.55, 0, 2.05, 2.4, 1, '#b9a8dc', { flat: 1, top: '#e9e0fb' }); for (const [x, y, r] of [[-.9, 1.5, .5], [.8, 1.9, .6], [-.5, 3.3, .6], [.7, 3.6, .45]]) p.ball(x, y, .02, r, '#e3d9f7', { seg: 10, sy: .6, sz: .15 }); };
  const table = p => { p.box(0, 2, 0, 4.4, .24, 2.3, '#d98f52'); for (const s of [-1, 1]) for (const z of [-.9, .9]) p.box(s * 2, 0, z, .24, 2, .24, '#a9643a'); };
  const chest = p => { p.box(0, 0, 0, 2.7, .15, 2.1, '#b87638'); p.box(0, 0, -1, 2.7, 1.1, .15, '#c98a4b'); for (const s of [-1, 1]) p.box(s * 1.3, 0, 0, .15, 1.1, 2.1, '#d99a55'); p.box(0, 0, 1, 2.7, .75, .15, '#e6b06b'); p.box(0, .2, 1.1, .6, .35, .04, '#fff1c9'); p.box(0, .75, -1.35, 2.7, 1.3, .12, '#b87638', { rx: -.35 }); };
  const house = h => p => { const z = -3.3, D = DOOR[h.door]; p.box(0, 0, z, 4, .2, 2.8, '#cfc6b8'); p.box(0, 0, z, 3.6, 2.7, 2.4, '#fff3d6'); p.roof(0, 2.7, z, 3.1, 1.6, 4.3, '#6f9fd8', { ry: PI / 2 }); p.box(.55, .1, z + 1.2, 1.5, 2.2, .12, '#ffffff'); p.box(.55, .1, z + 1.27, 1.25, 2.05, .12, D); p.ball(.95, 1.05, z + 1.4, .1, K, { seg: 6 }); p.box(-1, 1.1, z + 1.2, 1, 1, .1, '#ffffff'); p.box(-1, 1.2, z + 1.26, .8, .8, .08, '#8fd9ff');
    if (h.flag) { p.cyl(-1, 3.8, z, .08, 1.9, '#fffaf0', { seg: 6 }); p.box(-.35, 5, z, 1.25, .75, .08, '#ff4d4d', { flat: 1 }); p.ball(-.35, 5.38, z + .06, .17, '#ffd23f', { seg: 6, sz: .4 }); } if (h.tree) { p.cyl(2.55, 0, z + .9, .2, 1.5, '#a9643a', { seg: 7 }); p.ball(2.55, 2.2, z + .9, .95, '#58c43a', { seg: 11 }); p.ball(2.9, 1.75, z + 1.2, .55, '#4aa84e', { seg: 9 }); } };
  const mailHouse = (w, c) => p => { const z = -3.3; p.box(0, 0, z, 4, 2.7, 2.4, '#fff3d6'); p.roof(0, 2.7, z, 3.1, 1.6, 4.7, c, { ry: PI / 2 }); p.box(-.9, .1, z + 1.2, 1.3, 2.1, .12, c); p.box(1, 1.1, z + 1.2, 1.1, 1, .1, '#8fd9ff'); p.at(.9, .1, z + 2.3, 0, X[w], .95); p.cyl(-2.1, 0, z + 2.6, .1, 1.1, '#8a5a3b', { seg: 6 }); p.soft(-2.1, 1, z + 2.6, .9, .75, 1.1, '#ff5f6d', { b: .2 }); p.box(-2.1, 1.4, z + 3.17, .6, .1, .04, K); };
  const envelope = p => { p.box(0, .2, 0, 1.5, 1, .14, '#fffdf4'); p.cone(0, .72, .1, .75, .5, '#ffd9e6', { seg: 4, rx: PI, flat: 1 }); p.ball(0, .72, .15, .16, '#e8457a', { seg: 7, sz: .5 }); };

  async function steps(m, lv) {
    const B = C.blocks.market, bx = B.x, bz = B.z + 8, L1 = lv === 1, D = C.blocks.park, dx = D.x, dz = D.z + 8;
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = s => { if (!P.frozen) C.freeze(true); if (s) { C.san = { x: s.x, z: s.z }; m.shot({ yaw: 0, ...s }); } };
    const lab = (html, x, y, z, o) => m.label(`<div class="CT-c item">${html}</div>`, { x, y, z }, { far: 300, ref: 21, max: 1, ...o });
    const say = t => m.say(t, '🧺');
    quiet(m.npcTo('nmarket', bx + 13.4, bz - 2.4)); quiet(m.npcTo('nmarket1', bx - 14.4, bz - 4)); quiet(m.npcTo('nmarket3', bx - 13, B.z - 13)); quiet(m.npcTo('nmarket2', bx + 14.6, B.z - 13));

    // cái thúng: đi thì nhún nhảy, chở hàng trên lưng
    let cart = m.prop(thung, bx + 17, 0, bz + 1.4, { sr: 1.2 }), load = null;
    const trot = async (x, z, ms = 1300) => { const g = load; await Promise.all([m.tween(ms, u => { cart.g.rotation.z = Math.sin(u * 26) * .1; }), cart.move(x, 0, z, ms, .5), g && g.move(x, 1.45, z, ms, .5)]); cart.g.rotation.z = 0; };
    const spot = [bx + 11.7, bz - .7];

    // ---------- HỒI 1, 3: MÁNG DẤU THANH. fix: thùng đã ra nhầm món
    const slideQ = async (f, w, tones, fix) => {
      const n = tones.length, gap = n > 5 ? 3.45 : n > 3 ? 4.1 : 6, W = n > 5 ? 2.8 : n > 3 ? 3.4 : 4.8, Rz = bz - 5.6, sx = bx - 8.2, sz = bz + 3.2, rx = i => bx + (i - (n - 1) / 2) * gap, items = [];
      const keep = x => { items.push(x); return x; }; tones.forEach((t, i) => keep(m.prop(rail(t, W), rx(i), 0, Rz, { shadow: false })));
      keep(m.prop(p => { p.cyl(0, 0, 0, 1.7, .5, '#fff0cf', { seg: 20 }); p.cyl(0, .46, 0, 1.8, .1, '#ff7a9c', { seg: 20, flat: 1 }); }, sx, 0, sz, { sr: 1.6 }));
      const box = keep(m.prop(crate, sx, .55, sz, { shadow: false })), sign = keep(lab('', sx, 0, sz + 3.1)); let cur = null, thing = null;
      const start = fix ? one(tones.filter(t => t !== w && PHR[put(f, t)])) : null, wish = keep(lab(fix || L1 ? `<div style="font-size:74px;line-height:1.1">${PIC[put(f, w)]}</div>` : '<div style="font-size:58px;line-height:1.1">👂</div>', spot[0], 2, spot[1]));
      const show = (t, pop) => { cur = t; sign.el.firstChild.innerHTML = word(f, t); if (thing) { thing.remove(); thing = null; } box.g.visible = t == null; if (t != null) { thing = m.prop(X[put(f, t)] || boing, sx, .55, sz, { shadow: false }); if (pop) { const g = thing.g; quiet(m.tween(420, u => g.scale.setScalar(.2 + .8 * u + Math.sin(u * PI) * .3))); } } };
      const ride = async (t, loud) => {
        const i = tones.indexOf(t); show(null); G.sfx('pop'); await box.move(rx(i) - W / 2, yAt(t, 0) + .05, Rz, 480, 2); const e = endU(t), sp = loud ? m.say(syl(f, t)) : null; if (sp) quiet(sp);
        await m.tween(t === 5 ? 900 : 1350, u => { const v = u * e; box.g.position.set(rx(i) + (v - .5) * W, yAt(t, v) + .2, Rz); box.g.rotation.z = Math.max(-.7, Math.min(.7, Math.atan2(yAt(t, Math.min(e, v + .04)) - yAt(t, Math.max(0, v - .04)), .08 * W))) * (u > .97 ? 0 : 1); }); box.g.rotation.z = 0;
        box.x = rx(i) + (e - .5) * W; box.z = Rz; box.y0 = yAt(t, e) + .19; await box.move(sx, .55, sz, 520, 2.4); G.sfx('star'); show(t, true); if (sp) await sp;
      };
      show(start);
      await m.make({ key: `${fix ? 'sua' : 'mang'}-${f}-${T[w].id}`, label: `${fix ? 'Sửa dấu' : 'Chọn dấu'}: ${put(f, w)} (${tones.map(t => T[t].id).join(', ')})`, okAt: [9, 6.2], shot: { x: 0, z: -.2, y: 1.7, dist: 24, pitch: .5 },
        build: api => tones.forEach((t, i) => api.pad(rx(i) - bx, -1.6, mark(t, n > 5 ? 56 : 66), async () => { C.freeze(true); try { await ride(t, true); if (!PHR[put(f, t)]) await m.say(O.none); } finally { if (P.frozen) C.freeze(false); } }, { color: ['#e2ddec', '#a9ccff', '#ffb0ac', '#a6e6c0', '#dcb9f5', '#ffce94'][t], y: .15, r: 1.5 })),
        check: () => cur === w || { t: cur }, reset: () => show(start), wrong: () => show(tones.find(t => t !== w && t !== start)), solve: async fast => { if (fast) show(w); else await ride(w, true); },
        ask: again => m.say([...(fix ? [O.fix] : []), O.need, name(put(f, w)), ...(fix || again === 2 ? [] : [N.slide])]), explain: r => m.say([...(r.t == null ? [] : [syl(f, r.t)]), O.need, name(put(f, w)), T[w].hint]), brief: () => m.say([O.need, name(put(f, w)), ...feel(w)]),
        after: () => m.say(feel(w)) });
      wish.remove(); hold({ x: bx + 2, z: bz, y: 1.6, dist: 16, pitch: .4 }); load = thing; const mv = thing.move(spot[0], 1.45, spot[1], 800, 2.6);
      if (!fix) await Promise.all([mv, say(N.go)]); else await mv; await trot(bx + 19, bz + 1.4, 1200); thing.remove(); load = null; items.forEach(x => x.remove()); free();
    };

    // mở màn: thúng lạch bạch đi vào
    hold({ x: bx + 5.4, z: bz + .4, y: 1.4, dist: 14, pitch: .36 }); C.pal.spot = { x: bx - .4, z: bz + 3.2 }; await Promise.all([m.walk(bx + 2, bz + 2.4), trot(bx + 8, bz + .8, 1800), say(N.buy)]); P.yaw = 1.7;  quiet(m.tween(700, u => { cart.g.position.y = .14 + Math.abs(Math.sin(u * 9)) * .5; })); await m.say(N.what); free(); quiet(trot(...spot, 700));
    const FA = L1 ? some([['dua', [0, 1, 2]], ['ca', [0, 1, 2]], ['bo', [1, 2]]], 2) : lv === 2 ? [one([['co', [1, 3, 5]], ['ho', [1, 2, 3]]]), ['sua', [2, 4]]] : G.shuffle([['sua', [2, 3, 4]], ['ve', [0, 2, 4]]]);
    const railsOf = (f, w) => L1 ? [0, 1, 2] : f === 've' ? [0, 2, 3, 4, 5] : lv === 2 ? (w === 4 || f === 'sua' ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 5]) : [0, 1, 2, 3, 4, 5];
    const [[fa, wa], [fb, wb]] = FA.map(([f, l]) => [f, one(l)]); await slideQ(fa, wa, railsOf(fa, wa), false);

    // ---------- HỒI 2: GƯƠNG NGƯỢC. mức 1: gạt vật, gương hiện cái ngược; mức 2: gạt hình trong gương; mức 3: gương mờ
    const glass = async () => {
      const k = one(L1 ? EASY : ALL), want = one([0, 1]), inn = lv === 2, X1 = bx - 4.9, X2 = bx + 4.9, Z = bz - 4.6; let t, pa, pb;
      const fr = m.prop(mirror, X2, 0, Z - .9, { s: 1.12, sr: 2 }), real = m.prop(p => { pa = p; V[k].draw(p); }, X1, .1, Z, { sr: 1.6 }), img = m.prop(p => { pb = p; V[k].draw(p); }, X2, .75, Z - .5, { s: .82, shadow: false });
      const stick = m.prop(p => { p.soft(0, 0, 0, 1.5, .5, 1, '#7a5fc0', { b: .15 }); p.part(0, .4, 0, q => { q.cyl(0, 0, 0, .13, 1.9, '#fffaf0', { seg: 7 }); q.ball(0, 2, 0, .38, '#ff5d5d', { seg: 10 }); }); pl = p; }, bx, 0, bz - 3.2); let fog = null, tag = null;
      const draw = v => { t = v; const a = inn ? 1 - want : v, b = inn ? v : 1 - v; V[k].set(pa.parts.map(x => x.g), a); V[k].set(pb.parts.map(x => x.g), b); pl.parts[0].g.rotation.z = (.5 - v) * 1.5; };
      const glide = async (v, ms = 520) => { const a = t; await m.tween(ms, u => draw(a + (v - a) * u)); }, s0 = lv === 1 ? 1 - want : .5; draw(s0);
      if (lv === 3) { fog = m.prop(fogP, X2, .1, Z + .95, { s: 1.1, shadow: false }); tag = lab(`<div style="font-size:40px;text-align:center"><span style="font-size:64px">🪞❓</span><br>${V[k].n} ${wd(k, 1 - want)}</div>`, X2, 2.3, Z + 1); }
      const step = d => async () => { G.sfx('pop'); await glide(Math.max(0, Math.min(1, Math.round((t + d * .5) * 2) / 2))); };
      await m.make({ key: `guong-${lv}-${k}-${want}`, skill: 'tv.tu', label: lv === 1 ? `Làm cho ${V[k].n} ${wd(k, want)}` : lv === 2 ? `Ngược với ${wd(k, 1 - want)} là gì` : `Gương mờ: muốn trong gương ${wd(k, 1 - want)}`, okAt: [8.4, 3], shot: { x: 0, z: -1.4, y: 2.1, dist: 20, pitch: .38 },
        build: api => { api.pad(-2.4, .5, '⬅️', step(-1), { color: '#8fd3ff', y: .15 }); api.pad(2.4, .5, '➡️', step(1), { color: '#ff9fc4', y: .15 }); },
        check: () => { const v = t; if (v > .26 && v < .74) return 'mid'; return (v > .5 ? 1 : 0) === want || 'same'; }, reset: () => { quiet(glide(s0, 300)); if (fog) fog.g.visible = true; if (tag) tag.hide = false; }, wrong: () => draw(1 - want), solve: async fast => { if (fast) draw(want); else { await glide(want, 1100); await m.nap(300); } },
        ask: again => m.say([...(lv === 1 ? [pull(k, want)] : lv === 2 ? [st(k, 1 - want), O.opp] : [O.fog, O.want, st(k, 1 - want)]), ...(again || lv === 3 ? [] : [N.lever])]),
        explain: async r => { if (r === 'mid') return m.say(O.mid); if (lv === 3) { fog.g.visible = false; tag.hide = true; await m.say([O.see, st(k, want), O.other]); return; } await m.say(lv === 2 ? [st(k, 1 - want), O.same] : [st(k, 1 - want), O.other]); }, brief: () => m.say(pair(k)),
        after: async () => { if (fog) { fog.g.visible = false; tag.hide = true; await m.nap(500); } await m.say(lv === 1 ? [O.mir, pair(k)] : pair(k)); } });
      [fr, real, img, stick, fog, tag].forEach(x => x && x.remove());
    };
    let pl; hold({ x: bx + 6, z: bz - 1.5, y: 1.8, dist: 14, pitch: .36 }); { const g = m.prop(mirror, bx + 4.9, 0, bz - 5.5, { s: 1.12, sr: 2 }); cart.g.position.x = cart.x = bx + 17; await Promise.all([trot(bx + 8.8, bz - 3, 1200), say(N.try)]); g.remove(); } free(); quiet(trot(bx + 10.6, bz - 2, 500));
    await glass();

    // ---------- HỒI 2b: hàng đổ. mức 1: con hay quả; mức 2: ghép bạn trái nghĩa; mức 3: thẻ ghi nhầm
    // đồ thả đúng thì nằm lại trong chuồng, trong rổ, cạnh bạn (gắn vào trạm nên trạm đổi chỗ thì đồ đi theo)
    const nest = {}, bay = (id, build) => p => { build(p); p.part(0, .05, -2.75, q => q.ball(0, 0, 0, .02, K, { seg: 4 })); nest[id] = { p, n: 0 }; };
    const into = async (id, build, x, y, t) => { const a = nest[id].p.parts[0].g, v = a.getWorldPosition(new window.THREE.Vector3()), o = m.prop(build, P.x, 2.4, P.z, { shadow: false }); await Promise.all([o.move(v.x + x(nest[id].n++), y, v.z, 600, 1.6), m.say(t)]); a.attach(o.g); };
    const spill = async () => { hold({ x: bx + 4, z: bz - 1, y: 1.4, dist: 14, pitch: .4 }); const l = ['táo', 'cam', 'lê', 'cam', 'táo'].map((k, i) => m.prop(q => q.at(0, 0, 0, 0, X[k], .7), bx + 6.5, 2.6, bz - 2, { shadow: false })); G.sfx('pop'); await Promise.all([say(N.oops), trot(bx + 7.6, bz - .8, 500), ...l.map((x, i) => x.move(bx + 1 + i * 1.7, 0, bz + .4 + (i % 2) * 1.4, 700 + i * 90, 1.6))]); l.forEach(x => x.remove()); free(); quiet(trot(bx + 12, bz + 5.6, 600)); };
    if (L1) {
      await spill(); await m.sort({ key: 'con-qua', skill: 'tv.tu', label: 'Từ đi cùng: con hay quả', gap: 9, bins: [{ id: 'con', html: 'con', y: 4, build: bay('con', p => { for (const [a, b, c, d] of [[-2, -3.4, 2, -3.4], [-2, -3.4, -2, -1.9], [2, -3.4, 2, -1.9]]) { const n = 4; for (let i = 0; i <= n; i++) p.box(a + (c - a) * i / n, 0, b + (d - b) * i / n, .2, 1.15, .2, '#fffaf0'); p.box((a + c) / 2, .6, (b + d) / 2, Math.abs(c - a) + .12, .16, Math.abs(d - b) + .12, '#fffaf0'); } }) }, { id: 'quả', html: 'quả', y: 4, build: bay('quả', p => p.at(0, 0, -2.8, 0, q => { q.cyl(0, 0, 0, 1.2, 1.1, '#c98a4b', { r2: 1.6, seg: 16 }); q.cyl(0, 1, 0, 1.7, .16, '#e8b06c', { seg: 16 }); q.cyl(0, 1.1, 0, 1.45, .08, '#8a5a34', { seg: 16, flat: 1 }); })) }],
        items: [...some(ofc('con'), 2), ...some(ofc('quả'), 2)].map(n => ({ n, bin: NOUN[n][0], build: p => p.at(0, 0, 0, 0, X[n], .85), html: `<span style="font-size:46px">${n}</span>` })), ask: O.cq, explain: (it, b) => [RULE[b.id], RULE[it.bin]], brief: it => RULE[it.bin], after: O.both,
        placed: it => into(it.bin, p => p.at(0, 0, 0, 0, X[it.n], .85), i => i * 1.7 - .85, it.bin === 'con' ? .1 : 1.05, full(it.n)) });
    } else if (lv === 2) {
      const ex = one([1, 2]); await m.sort({ key: 'ghep-cap', skill: 'tv.tu', label: 'Ghép cặp trái nghĩa', gap: 7.4, bins: MATE.map(([k, s], i) => ({ id: i, s, html: `<span style="font-size:52px">${tu(s)}</span>`, y: k === 'tho' ? 4.6 : 4.2, build: bay(i, p => p.at(0, 0, -2.7, 0, X[k], k === 'voi' ? 1.45 : 1.25)) })),
        items: MATE.flatMap(([, , l], i) => some(l, ex === i ? 2 : 1).map(([k, s]) => ({ bin: i, k, s, build: p => X[k](p), html: `<span style="font-size:46px">${tu(s)}</span>` }))), ask: [N.mate2, O.mate], show: it => m.say(it.s), explain: (it, b) => [b.s, it.s, O.mate], brief: it => MATE[it.bin][3],
        placed: it => into(it.bin, X[it.k], i => 2 + i * .2, .1 + 0, MATE[it.bin][3]) });
    } else {
      await spill(); const bad = some(SLIP, 2), used = bad.map(b => b[1]), good = ['con', 'cái', 'quả', 'chiếc', 'bông'].reduce((a, c) => { const n = one(ofc(c).filter(x => !used.includes(x) && !a.includes(x))); return n ? [...a, n] : a; }, []);
      const tg = s => `<span style="font-size:40px">${s}</span>`;
      let cards = [...bad.map(([c, n]) => [n, `${c} ${n}`]), ...good.map(n => [n, full(n)])]; const loud = G.shuffle([...cards]), gone = n => { cards = cards.filter(c => c[0] !== n); };
      await m.collect({ key: 'the-nham', skill: 'tv.tu', label: 'Tìm thẻ ghi nhầm: ' + bad.map(b => b.join(' ')).join(', '), items: [...bad.map(([c, n]) => ({ ok: true, n, html: tg(`${c} ${n}`) })), ...good.map(n => ({ ok: false, n, html: tg(full(n)) }))].map(o => ({ ...o, build: p => p.at(0, 0, 0, 0, X[o.n], .85), y: 2.4 })), spots: G.shuffle([[-9, -4], [-3, -4.4], [3, -4.4], [9, -4], [-8.4, 2], [0, .4], [8.4, 2]]).map(([x, z]) => ({ x: bx + x, z: bz + z })),
        ask: again => m.say([N.slip, ...(again ? loud.filter(c => cards.includes(c)).map(c => c[1]) : [])]), explain: o => [full(o.n), O.fine, RULE[NOUN[o.n][0]]], brief: o => { gone(o.n); return m.say([full(o.n), O.fine]); }, found: o => { gone(o.n); return m.say([O.must, full(o.n)]); } });
    }

    // ---------- HỒI 3: ĐỌC THƯ, xếp chỗ cho các bạn thú (mức 2, 3)
    const place = async () => {
      const two = lv === 3, who = some(['mèo', 'chó', 'gà'], two ? 2 : 3), [a, b] = who, [good, bad, rest] = G.shuffle([...WHERE]), rows = two ? [`${cap(a)} ${good}.`, `${cap(b)} ${no(bad)}.`] : [`${cap(a)} ${good}.`];
      const Z = bz - 5.6, tb = m.prop(table, bx - .6, 0, Z, { sr: 2 }), ch = m.prop(chest, bx + 6.6, 0, Z, { sr: 1.4 }), at = { [WHERE[0]]: [bx - .6, 2.24, Z + .1], [WHERE[1]]: [bx - .6, 0, Z + .75], [WHERE[2]]: [bx + 6.6, .15, Z + .1] };
      const home = i => [bx - 10.6, 0, bz - 3.2 + i * 3.5 + (two ? 1.2 : 0)], pet = {}, where = {}; let held = null; who.forEach((w, i) => { pet[w] = m.prop(p => p.at(0, 0, 0, 0, X[w], .82), ...home(i), { sr: .8 }); where[w] = null; });
      const letter = lab(paper(rows), bx + 3.2, 4.1, Z - 1, { ref: 22 }), hot = i => { letter.el.firstChild.innerHTML = paper(rows, i); };
      const back = async w => { where[w] = null; await pet[w].move(...home(who.indexOf(w)), 420, 1.5); }, take = w => { if (held) { pet[held].g.visible = true; } held = w; where[w] = null; pet[w].g.visible = false; m.carry({ build: p => p.at(0, 0, 0, 0, X[w], .8) }); G.sfx('pop'); };
      const drop = async (w, s, ms = 520) => { const o = who.find(x => x !== w && where[x] === s); if (o) await back(o); where[w] = s; await pet[w].move(...at[s], ms, 1.6); };
      const reset = () => { m.carry(null); held = null; who.forEach(w => { pet[w].g.visible = true; quiet(back(w)); }); hot(-1); };
      const ic = (d) => `<svg viewBox="0 0 100 80" style="width:84px;height:67px">${d}</svg>`, tbl = `<path d="M12 40v36M88 40v36" ${S} stroke-width="8"/><rect x="4" y="34" width="92" height="11" rx="4" fill="#d98f52" ${S}/>`, dot = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#e2403a" ${S}/>`;
      const html = [ic(tbl + dot(50, 17)), ic(tbl + dot(50, 63)), ic(dot(50, 26) + `<path d="M14 34h72v42H14z" fill="#e6b06b" ${S}/>`)];
      if (two) hot(-1);
      await m.make({ key: two ? 'dat-hai-cau' : 'dat-mot-cau', skill: 'tv.cau', label: 'Làm theo thư: ' + rows.join(' '), okAt: [9.4, 5.6], shot: { x: 0, z: -1.2, y: 3, dist: 22.5, pitch: .42 },
        build: api => { who.forEach((w, i) => { const [x, , z] = home(i); api.pad(x - bx + 2, z - bz + .5, '', () => { if (held !== w) take(w); }, { r: 1.45, color: '#b7ec9c' }); });
          WHERE.forEach((s, i) => api.pad([-3.4, 1.6, 6.6][i], -.9, html[i], async () => { if (held) { const w = held; held = null; m.carry(null); pet[w].g.position.set(P.x, 2.4, P.z); pet[w].x = P.x; pet[w].z = P.z; pet[w].y0 = 2.4; pet[w].g.visible = true; G.sfx('pop'); await drop(w, s); } else { const w = who.find(x => where[x] === s); if (w) take(w); } }, { y: .15, color: ['#ffd97a', '#8fd3ff', '#ff9fc4'][i] })); },
        check: () => { if (where[a] !== good) return { i: 0, w: two || where[a] ? a : who.find(w => where[w]) || a }; return !two || (where[b] && where[b] !== bad) || { i: 1, w: b }; }, reset,
        wrong: () => { if (two) { quiet(drop(a, good, 60)); quiet(drop(b, bad, 60)); } else quiet(drop(b, good, 60)); }, solve: async fast => { reset(); if (!fast) await m.nap(500); hot(0); await drop(a, good, fast ? 60 : 900); if (!fast) await m.say([a, good]); if (two) { hot(1); await drop(b, rest, fast ? 60 : 900); if (!fast) await m.say([b, no(bad)]); } hot(-1); },
        ask: again => m.say(two ? [O.put2, O.alone] : [O.put, ...(again ? [O.slow] : [])]), explain: async r => { await m.say(where[r.w] ? [O.did, r.w, where[r.w]] : [r.w, O.not]); hot(r.i); await m.say(O.lit); }, brief: async r => { hot(r.i); await m.say([O.is, a, good, ...(two ? [b, no(bad)] : [])]); },
        after: () => m.say(two ? [a, good, b, where[b] || rest] : [a, good]) });
      m.carry(null); [tb, ch, letter, ...Object.values(pet)].forEach(x => x.remove());
    };
    if (!L1) { hold({ x: bx + 5, z: bz, y: 1.4, dist: 12, pitch: .36 }); cart.g.position.x = cart.x = bx + 16; cart.z = bz + 1; const lt = load = m.prop(p => p.at(0, 0, 0, 0, envelope, 1.2), bx + 16, 1.45, bz + 1, { shadow: false }); await Promise.all([trot(bx + 6, bz + 1, 1500), say(N.letter)]); load = null; await lt.move(P.x, 2.6, P.z, 500, 1.5); lt.remove(); quiet(trot(bx + 12.4, bz + .4, 700)); free(); await place(); }

    // máng dấu thanh lần hai: món ra nhầm, đổi dấu cho đúng
    cart.z = spot[1]; quiet(trot(...spot, 700)); if (!L1) await say(N.wrong); await slideQ(fb, wb, railsOf(fb, wb), !L1);

    // ---------- HỒI 4: chở gương tới Công Viên, đọc thư tìm nhà
    while (P.frozen) C.freeze(false); m.carry({ build: p => p.at(0, 0, 0, 0, mirror, .42) }); await say(N.ride); await m.ride('buggy'); await m.go({ x: dx + 12.5, z: dz + 12.6 }, { icon: '🪞', r: 5.5 }); m.unride(); m.carry(null);
    if (L1) {
      const [u, v] = one(SETS), cs = some(['#ff7a7a', '#5cb8ff', '#8bd34f'], 2);
      await m.sort({ key: 'hoa-thuong', skill: 'tv.hoa', label: `Đọc chữ hoa, chữ thường: ${u}, ${v}`, at: 'park', gap: 9, bins: [u, v].map((w, i) => ({ id: w, y: 4.4, build: mailHouse(w, cs[i]) })), items: [u, v].flatMap(w => [w, w.toLocaleUpperCase('vi')].map(t => ({ bin: w, build: envelope, html: `<div style="background:#fffdf4;border-radius:12px;box-shadow:inset 0 0 0 5px #ff9db8;padding:6px 26px;font-size:74px;line-height:1.35">${t}</div>` }))),
        ask: O.sort, explain: (it, b) => [O.box, b.id, onset(it.bin)], brief: it => [O.is, it.bin], placed: it => m.say(it.bin), after: O.same2 });
    } else {
      const facts = lv === 2 ? [one(['có cây', 'có cờ', 'có cửa đỏ', 'có cửa vàng'])] : one(TWO), all = G.shuffle([true, false].flatMap(tree => [true, false].flatMap(flag => Object.keys(DOOR).map(door => ({ tree, flag, door }))))), hit = h => facts.filter(f => FACT[f](h)).length, ok = all.find(h => hit(h) === facts.length);
      const others = facts.length > 1 ? facts.map(f => all.find(h => !FACT[f](h) && hit(h) === 1)) : some(all.filter(h => !hit(h)), 2), rows = facts.map(f => `Nhà ${f}.`), is = (h, f) => /cửa/.test(f) ? 'có cửa ' + h.door : f.startsWith('không ') ? f.slice(6) : no(f), first = h => facts.findIndex(f => !FACT[f](h));
      m.carry({ build: envelope }); const lt = lab(paper(rows), dx - 5.6, 0, dz + 7.6), relit = i => { lt.el.firstChild.innerHTML = paper(rows, i); };
      await m.choose({ key: 'tim-nha-' + (lv === 2 ? 'mot-cau' : 'hai-cau'), skill: 'tv.cau', label: 'Đọc thư tìm nhà: ' + rows.join(' '), at: 'park', gap: 7.6, options: [ok, ...others].map((h, i) => ({ ok: !i, h, build: house(h), y: 4.4 })), ask: again => m.say([lv === 2 ? N.find : O.str1, ...(again ? [O.slow] : [])]),
        explain: async o => { const i = first(o.h); await m.say([O.house, is(o.h, facts[i])]); relit(i); await m.say(O.lit); }, brief: async o => { relit(first(o.h)); await m.say([O.is, ...facts.flatMap(f => ['nhà', f])]); }, after: async () => { m.carry(null); lt.remove(); await m.say([...facts.flatMap(f => ['nhà', f]), N.home]); } });
    }

    // ---------- BẤT NGỜ: ai núp dưới thúng
    const X0 = dx - 2.6, Z0 = dz - 1.6; hold({ x: dx, z: dz - 1, y: 1.8, dist: 13, pitch: .3 }); cart.remove(); cart = m.prop(thung, dx - 14, 0, Z0, { sr: 1.2 }); const mr = m.prop(mirror, dx + 3.4, 0, dz - 3.2, { s: 1.12, sr: 2 }); G.sfx('pop'); C.pal.spot = { x: dx - 8.6, z: dz - .4 };
    await Promise.all([trot(X0, Z0, 1500), m.walk(dx - 6.8, dz + .4), say(N.who)]); P.yaw = 2;
    const kt = m.prop(p => p.at(0, 0, 0, 0, ant, .34), X0, 0, Z0, { sr: .35 }); await m.tween(700, u => { cart.g.rotation.z = Math.sin(u * 40) * .12; }); m.shot({ x: X0, z: Z0, y: .9, yaw: 0, dist: 6.5, pitch: .26 }); G.sfx('star'); await cart.move(X0 - 1.9, 0, Z0 - 1.3, 700, 2.6); await m.say('Kiến nhỏ.'); await m.say(N.ant, '🐜');
    m.shot({ x: dx + 1.6, z: dz - 2, y: 2.4, yaw: 0, dist: 12, pitch: .22 }); await kt.move(dx + 2.9, 0, dz - 1.6, 900, .5); kt.g.rotation.y = 2.7;
    const big = m.prop(p => p.at(0, 0, 0, 0, ant, 1), dx + 3.4, .75, dz - 2.7, { shadow: false }); await m.tween(700, u => big.g.scale.setScalar(.12 + .88 * u)); await m.say(O.mir);
    G.sfx('win'); m.shot({ x: dx, z: dz - .6, y: 2.4, yaw: 0, dist: 14.5, pitch: .26 }); kt.g.rotation.y = 0; await Promise.all([m.say(N.big), (async () => { await big.move(dx + .4, 0, dz - .4, 1000, 2.6); for (let i = 0; i < 2; i++) await big.move(dx + .4, 0, dz - .4, 420, 1.1); })()]);
    await kt.move(dx + .4, 2.85, dz - .4, 700, 1.8); const gift = [[put(fa, wa), -2.3], [put(fb, wb), 3.6]].map(([w, x]) => m.prop(X[w], dx + x, 5, dz + .6, { s: .8, sr: 1 })); quiet(m.play('cheer', 1600)); quiet(m.tween(2600, u => { big.g.rotation.z = Math.sin(u * 22) * .13; kt.g.position.y = 3 + Math.abs(Math.sin(u * 22)) * .5; }));
    const col = ['#ff5d86', '#ffd23f', '#6cb8ff', '#7ed957', '#b48cff']; for (let i = 0; i < 10; i++) { const x = dx - 7 + i * 1.6, z = dz - 3.8 - (i % 2) * .8, b = m.prop(p => { p.ball(0, 0, 0, .45, col[i % 5], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .025, 1, '#ffffff', { seg: 4 }); }, x, .8, z, { shadow: false }); quiet(b.move(x, 4 + (i % 3) * .7, z, 1300 + i * 80)); }
    await Promise.all([...gift.map((g, i) => g.move(dx + [-2.3, 3.6][i], 0, dz + .6, 700)), m.say(N.see, '🐜')]); void mr;
  }

  // ================= mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(O), ...Object.values(N), ...T.flatMap((t, i) => feel(i)), ...Object.keys(PHR).map(name), ...ALL.flatMap(k => [st(k, 0), st(k, 1), pair(k)]), ...EASY.flatMap(k => [pull(k, 0), pull(k, 1)]), ...Object.keys(NOUN).map(full), ...SLIP.map(x => x.join(' ')), ...Object.values(RULE), ...MATE.flatMap(x => [x[1], x[3], ...x[2].map(y => y[1])]), ...Object.keys(ON), ...Object.keys(ON).map(onset), ...WHERE, ...WHERE.map(no), 'nhà', ...Object.keys(FACT)];
    for (const [f, l] of [['dua', [0, 1, 2]], ['ca', [0, 1, 2]], ['bo', [0, 1, 2]], ['co', [0, 1, 2, 3, 5]], ['ho', [0, 1, 2, 3, 5]], ['sua', [0, 1, 2, 3, 4, 5]], ['ve', [0, 2, 3, 4, 5]]]) o.push(...l.map(t => syl(f, t)));
    return [...new Set(o)];
  };

  C.mission({ id: 'g_dauthanh', kid: 'bum', area: 'tv', skill: 'tv.dau', title: 'Cái thúng biết mua hàng', icon: '🧺', giver: 'nmarket', levels: 3, total: [5, 6, 6], thay: ['q_dau', 'q_traingia', 'q_thu'], story, end: O.end, steps, lines });
})();

