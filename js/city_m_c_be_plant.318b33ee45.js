// Nhiệm vụ Bean: Cây cao hơn nhà. Bean gieo hạt vào luống, xin nước của Voi Con ở khu cắm trại, nhổ cọc cho cái quần khổng lồ thôi che nắng, và cây nhấc bổng Heo Con đang ngủ quên lên tận trời
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GR = '#5fbf4a', GL = '#86d95f', DK = '#3f9a3c', pick = a => a[Math.floor(Math.random() * a.length)];
  const face = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: r > .15 ? 8 : 5, sy: 1.2 }); p.ball(s * dx + r * .3, y + r * .45, z + r * .75, r * .38, '#ffffff', { seg: 4 }); p.ball(s * dx * 1.8, y - r * 1.7, z - r * .6, r, '#ff9fb2', { seg: 5, sz: .5 }); } if (r > .15) for (const s of [-1, 1]) p.box(s * r * .5, y - r * 1.7, z + r * .1, r * 1.3, r * .4, r * .5, '#a8434f', { rz: s * .45 }); else p.box(0, y - r * 2, z + r * .1, r * 1.5, r * .5, r * .5, '#a8434f'); };
  const bar = (p, x1, y1, x2, y2, z, w, c) => p.box((x1 + x2) / 2, (y1 + y2) / 2, z, Math.hypot(x2 - x1, y2 - y1), w, w, c, { rz: Math.atan2(y2 - y1, x2 - x1) });
  // lá to: gốc (x, y), chĩa sang bên s, dài len, ngóc lên a
  const leaf = (p, x, y, z, s, len, a, c = GR, w = .5) => { p.ball(x + s * cos(a) * len / 2, y + sin(a) * len / 2, z, len / 2, c, { seg: 7, sy: .13, sz: w, rz: s * a }); bar(p, x, y + .1, x + s * cos(a) * len * .8, y + .1 + sin(a) * len * .8, z, .13, DK); };

  // ---------- hoa, quả, củ: đứng trên đất, mặt quay về +z, cao khoảng 2
  const petals = (p, y, r, n, k) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; p.ball(cos(a) * r, y + sin(a) * r, i % 2 * .06, k, i % 2 ? '#ffc21f' : '#ffd93b', { seg: 5, sy: .56, sz: .3, rz: a }); } };
  const calyx = (p, y, k) => { for (let i = 0; i < 5; i++) { const a = i * 1.257; p.box(cos(a) * k, y - .05, sin(a) * k, k * 1.7, .12, k * .75, DK, { ry: -a, rz: -.18 }); } p.cyl(0, y, 0, .1, .42, DK, { seg: 6 }); };
  const FR = {
    sunflower: p => { petals(p, 1.15, .82, 8, .52); p.ball(0, 1.15, .04, .7, '#a8682f', { seg: 9, sz: .4 }); face(p, 1.25, .29, .24, .09); },
    tomato: p => { p.ball(0, .95, 0, 1, '#ff4433', { seg: 12, sy: .86 }); calyx(p, 1.74, .42); face(p, 1.02, .93, .3, .1); },
    strawberry: p => { p.ball(0, 1.16, 0, .9, '#ff3d58', { seg: 11, sy: .72 }); p.cyl(0, .12, 0, .24, .9, '#ff3d58', { r2: .84, seg: 13, flat: 1 }); p.ball(0, .16, 0, .25, '#ff3d58', { seg: 8, sy: .7 }); for (const [y, r, n, o] of [[.38, .4, 4, .3], [.66, .6, 6, 0]]) for (let i = 0; i < n; i++) { const a = PI / 2 + (i + .5) * 2 * PI / n + o; p.box(cos(a) * r, y - .07, sin(a) * r, .1, .17, .1, '#ffe27a', { ry: -a }); } calyx(p, 1.76, .5); face(p, 1.2, .84, .28, .09); },
    pumpkin: p => { for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; p.ball(cos(a) * .46, .86, sin(a) * .46, .7, i % 2 ? '#ff9a2e' : '#ff8519', { seg: 7, sy: 1.28 }); } p.cyl(0, 1.55, 0, .17, .55, DK, { seg: 6, rz: .25 }); face(p, 1, 1.1, .3, .1); },
    carrot: p => { p.cyl(0, .03, 0, .09, 1.4, '#ff8420', { r2: .52, seg: 10 }); p.ball(0, 1.42, 0, .52, '#ff8420', { seg: 8, sy: .45 }); for (const y of [.45, .75]) p.cyl(0, y, 0, .13 + y * .29, .05, '#e06a10', { seg: 9, open: true }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .2, 2, sin(i * 1.257) * .2, .18, i % 2 ? DK : GL, { seg: 4, sy: 2.9, rz: -cos(i * 1.257) * .35, rx: sin(i * 1.257) * .35 }); face(p, 1.22, .46, .18, .07); },
    bean: p => { p.ball(0, 1.12, 0, .52, '#57b23c', { seg: 11, sy: 2.1, sz: .7 }); for (const y of [.5, 1.12, 1.74]) p.ball(0, y, .2, .36, '#b9f07c', { seg: 7 }); p.cyl(0, 2.08, 0, .08, .4, DK, { seg: 5, rz: -.4 }); face(p, 1.18, .53, .15, .07); },
  };

  // ---------- cây lớn cao 11 (nhà kho cao 9), ngọn là cái nôi lá cho Heo Con nằm
  const H = 11;
  const nest = (p, c = GL) => { for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; p.ball(cos(a) * 1.25, H - .35, sin(a) * 1.25, 1.35, i % 2 ? c : GR, { seg: 6, sy: .16, sz: .55, rz: .32, ry: -a }); } };
  const stalk = (p, r, c, top = H - .5) => { for (let i = 0; i < 5; i++) p.cyl(0, i * top / 5, 0, r * (1 - i * .09), top / 5 + .02, i % 2 ? c : '#58ad43', { seg: 8, open: true, r2: r * (.91 - i * .09) }); };
  const star5 = (p, x, y, z) => { for (let i = 0; i < 5; i++) p.ball(x + cos(i * 1.257) * .28, y + sin(i * 1.257) * .28, z, .24, '#ffffff', { seg: 4, sz: .5 }); p.ball(x, y, z + .1, .18, '#ffd23f', { seg: 5 }); };
  // lá trên cây lớn: quay mặt về máy quay để nhìn ra lá
  const la = (p, x, y, z, s, len, a, c = GR, w = .5) => { p.ball(x + s * cos(a) * len / 2, y + sin(a) * len / 2, z, len / 2, c, { seg: 7, sy: w * .85, sz: .16, rz: s * a }); bar(p, x, y, x + s * cos(a) * len * .8, y + sin(a) * len * .8, z + len * .07, .12, DK); };
  const PL = {
    sunflower: p => { stalk(p, .5, '#66bd4c'); la(p, 0, 1.6, 0, 1, 3.4, .45); la(p, 0, 2.3, 0, -1, 3.4, .45, GL); la(p, 0, 4.2, 0, 1, 2.8, .4, GL); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * 1.75, 7.6 + sin(a) * 1.75, .75 + i % 2 * .1, .95, i % 2 ? '#ffc21f' : '#ffd93b', { seg: 5, sy: .52, sz: .25, rz: a }); } p.ball(0, 7.6, .8, 1.55, '#a8682f', { seg: 13, sz: .4 }); face(p, 7.85, 1.38, .5, .2); nest(p); },
    tomato: p => { p.cyl(.6, 0, -.3, .15, H - 1, '#d9a86a', { seg: 6 }); stalk(p, .42, '#66bd4c'); for (let i = 0; i < 6; i++) la(p, 0, 1.3 + i * 1.5, i % 2 * .3, i % 2 ? 1 : -1, 3.1 - i * .15, .5, i % 3 ? GR : GL); nest(p); },
    strawberry: p => { stalk(p, .45, '#7cc95a'); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const y = 1.4 + i * 2.2; la(p, 0, y, 0, s, 2.6, .25, i % 2 ? GR : GL, .62); if (i === 1) la(p, s * 1.1, y + .3, 0, s, 1.7, 1, GR, .6); } for (const [x, y] of [[1.4, 8], [-1.5, 5]]) star5(p, x, y, .7); nest(p); },
    pumpkin: p => { stalk(p, .55, '#58ad43'); for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = 1.6 + i * 1.5; bar(p, 0, y - .6, s * 1.5, y, .1, .2, DK); for (const [a, b] of [[0, .5], [-.6, -.3], [.6, -.3]]) p.ball(s * 1.9 + a, y + b, .1, .95, i % 3 ? GR : GL, { seg: 6, sz: .2 }); } for (const s of [-1, 1]) p.ring(s * 1, s > 0 ? 3.4 : 6.6, .7, .34, .07, DK, { seg: 8 }); nest(p); },
    // củ nằm trong đất, chỉ nhô cái vai có mặt cười; chùm lá mới là phần cao hơn nhà
    carrot: p => {
      p.cyl(0, .02, 0, 1.98, .24, '#93603c', { r2: 1.75, seg: 16 }); p.ball(0, .2, 0, 1.75, '#ff8420', { seg: 12, sy: 1.05 }); for (const [y, r] of [[.42, 1.75], [1.62, 1.12]]) p.cyl(0, y, 0, r, .1, '#e06a10', { r2: r - .04, seg: 14, open: true }); face(p, 1.12, 1.5, .48, .19);
      const frond = (x, y, a, len, c) => { const X = Math.cos(a), Y = sin(a); bar(p, x, y, x + X * len, y + Y * len, .1, .2, DK); for (const u of [.38, .7]) for (const s of [-1, 1]) { const b = a + s * .85, l = 1.25 - u * .6; p.ball(x + X * len * u + cos(b) * l, y + Y * len * u + sin(b) * l, .12, l, c, { seg: 4, sy: .4, sz: .22, rz: b }); } p.ball(x + X * len, y + Y * len, .12, .6, c, { seg: 4, sy: .5, sz: .3, rz: a }); };
      for (const [s, a, len, c] of [[1, .62, 4.2, GL], [-1, .62, 4.2, GR], [1, 1.12, 5.6, GR], [-1, 1.12, 5.6, GL]]) frond(s * .3, 1.9, s > 0 ? a : PI - a, len, c);
      for (const x of [-.28, .28]) p.cyl(x, 1.8, 0, .17, H - 2.2, DK, { seg: 6 }); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.ball(s * 1.05, 5.4 + i * 1.2, .1, 1, (i + (s > 0)) % 2 ? GR : GL, { seg: 4, sy: .4, sz: .3, rz: s * .6 }); nest(p);
    },
    bean: p => { p.cyl(0, 0, 0, .2, H - .6, '#d9a86a', { seg: 7 }); for (let i = 0; i < 9; i++) p.ring(0, .7 + i * 1.1, 0, .48, .2, i % 2 ? '#66bd4c' : GL, { seg: 8, rx: PI / 2 - .5 }); for (let i = 0; i < 7; i++) la(p, 0, 1.4 + i * 1.3, .4, i % 2 ? 1 : -1, 2.4, .55, i % 3 ? GR : GL, .7); nest(p); },
  };
  // sd: màu hạt; fp: chỗ quả treo trên cây; find, en, done: câu của cây (en, done lấy nguyên của trò cũ)
  const K = {
    sunflower: { vi: 'hoa hướng dương', en: 'A sunflower!', done: 'Hoa hướng dương nở rồi!', find: 'Find the flowers!', sd: '#4b4152', fp: [[-2, 5], [2.3, 5.7], [-2.2, 3.2]] },
    tomato: { vi: 'cây cà chua', en: 'Tomatoes!', done: 'Cà chua chín đỏ rồi!', find: 'Find the tomatoes!', sd: '#e8c27a', fp: [[-2, 7.6], [2.1, 5.9], [-1.9, 3.7]] },
    strawberry: { vi: 'cây dâu tây', en: 'Strawberries!', done: 'Dâu tây chín đỏ rồi!', find: 'Find the strawberries!', sd: '#e0a860', fp: [[-2, 6.6], [2.1, 5], [-1.9, 2.6]] },
    pumpkin: { vi: 'cây bí đỏ', en: 'A pumpkin!', done: 'Quả bí đỏ to quá!', find: 'Find the pumpkins!', sd: '#fff0cf', fp: [[-1.7, 6.9], [1.8, 5.2], [-1.6, 3.6]] },
    carrot: { vi: 'cà rốt', en: 'A carrot!', done: 'Củ cà rốt lớn trong đất!', find: 'Find the carrots!', sd: '#b98a58', fp: null },
    bean: { vi: 'cây đậu leo', en: 'Beans!', done: 'Cây đậu leo cao, có quả rồi!', find: 'Find the beans!', sd: '#8fdc5a', fp: [[-1.8, 7.4], [1.9, 5.7], [-1.8, 3.4]] },
  };

  // ---------- đồ vật
  const seed = c => p => { p.ball(0, .72, 0, .62, c, { seg: 12, sz: .7 }); p.cone(0, .98, 0, .5, .95, c, { seg: 12 }); for (const x of [-.24, 0, .24]) p.ball(x, .8, .36 - Math.abs(x) * .4, .08, '#ffffff', { seg: 5, sy: 4 }); };
  const packet = k => p => { p.soft(0, .1, -.25, 1.9, 2.5, .4, '#fff3d0', { b: .1 }); p.box(0, 2.25, -.25, 1.95, .4, .46, '#ff8fab'); p.at(0, .62, .12, 0, FR[k], .68); for (const [x, r] of [[-1, .4], [1.05, -.4]]) p.at(x, .08, .7, r, seed(K[k].sd), .6); };
  const can = p => { p.cyl(0, .1, 0, .78, 1.2, '#3f9cf0', { r2: .66, seg: 14 }); p.cyl(0, 1.27, 0, .58, .06, '#8adcf9', { seg: 12 }); p.cyl(0, .55, 0, .77, .2, '#ffd23f', { seg: 14 }); p.ring(.85, .75, 0, .42, .11, '#2f78c4', { seg: 12 }); p.ring(0, 1.35, 0, .5, .09, '#2f78c4', { seg: 12 }); bar(p, -.5, .45, -1.45, 1.4, 0, .24, '#2f78c4'); p.cyl(-1.42, 1.32, 0, .16, .36, '#ffd23f', { r2: .42, seg: 10, rz: .8 }); };
  const SILLY = {
    car: { t: EN("That's a toy car!"), b: p => { p.soft(0, .35, 0, 2.3, .65, 1.1, '#ff5a5a', { b: .2 }); p.soft(-.1, .9, 0, 1.2, .65, .95, '#bfe8ff', { b: .2 }); for (const x of [-.65, .7]) for (const s of [-1, 1]) { p.cyl(x, .36, s * .5 - .1, .34, .2, INK, { seg: 10, rx: PI / 2 }); p.cyl(x, .36, s * .5 - .12, .15, .24, '#ffffff', { seg: 8, rx: PI / 2 }); } } },
    shoe: { t: EN("That's a shoe!"), b: p => { p.soft(0, .1, 0, 2.1, .28, .95, '#ffffff', { b: .12 }); p.soft(-.5, .32, 0, 1, 1.2, .85, '#a77bff', { b: .22 }); p.soft(.35, .32, 0, 1.25, .62, .85, '#a77bff', { b: .28 }); for (const x of [0, .28]) p.box(x, .92 - x * .3, 0, .1, .1, .7, '#ffffff'); p.cyl(-.5, 1.48, 0, .3, .08, '#4a2b7a', { seg: 10 }); } },
    cake: { t: EN("That's a cake!"), b: p => { p.cyl(0, .08, 0, 1.15, .1, '#ffffff', { seg: 16 }); p.cyl(0, .18, 0, .95, .75, '#ffd9a0', { seg: 16 }); p.cyl(0, .8, 0, 1, .28, '#ff8fc0', { seg: 16 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .7, 1.2, sin(i * 1.047) * .7, .17, '#ff3350', { seg: 7 }); p.cyl(0, 1.05, 0, .09, .6, '#5fc9f3', { seg: 6 }); p.ball(0, 1.78, 0, .14, '#ffc21f', { seg: 6, sy: 1.6 }); } },
  };
  const peg = p => { p.cyl(0, 0, 0, .22, 1.5, '#d99a55', { seg: 8, r2: .34 }); p.cyl(0, 1.45, 0, .55, .42, '#ff7a3d', { seg: 12 }); p.cyl(0, 1.82, 0, .4, .12, '#ffd23f', { seg: 12 }); for (const y of [.75, .95, 1.15]) p.ring(0, y, 0, .36, .08, '#ffffff', { seg: 10, rx: PI / 2 }); p.cyl(0, -.05, 0, .75, .16, '#8f5f3e', { seg: 10, r2: .5 }); };
  const bed = p => { p.soft(0, -.06, 0, 8.4, .5, 4, '#a5703f', { b: .2 }); p.soft(0, .1, 0, 7.8, .46, 3.4, '#7c5034', { b: .2 }); for (const x of [-3.6, 3.6]) for (const z of [-1.1, 1.1]) { p.cone(x, .5, z, .16, .6, GL, { seg: 4, open: true, rz: .35 }); p.cone(x, .5, z, .16, .6, GR, { seg: 4, open: true, rz: -.35 }); } };
  const hole = p => { p.cyl(0, .5, 0, .95, .16, '#93603c', { seg: 14, r2: .8 }); p.cyl(0, .6, 0, .62, .08, '#3a2415', { seg: 12 }); };
  const sprout = p => { p.cyl(0, 0, 0, .2, 1.3, '#66bd4c', { seg: 8 }); leaf(p, 0, 1.2, 0, 1, 1.9, .22, GL, .62); leaf(p, 0, 1.2, 0, -1, 1.9, .22, GR, .62); };
  // cái quần đùi khổng lồ, chấm bi, gốc ở giữa cạp
  const shorts = p => {
    const R = '#ff4f7b'; p.soft(0, -1.9, 0, 6.4, 1.9, 1.7, R, { b: .5 }); for (const s of [-1, 1]) { p.soft(s * 1.75, -4.1, 0, 3.1, 2.7, 1.7, R, { b: .5 }); p.soft(s * 1.75, -4.35, 0, 3.3, .5, 1.85, '#ffffff', { b: .2 }); }
    p.soft(0, -.35, 0, 6.6, .75, 1.9, '#ffffff', { b: .25 }); for (const [x, y] of [[-2.3, -1.2], [-.8, -1], [.8, -1.3], [2.3, -1], [-2.4, -2.6], [2.4, -2.6], [-1.2, -2.5], [1.2, -2.5], [-1.9, -3.4], [1.9, -3.4]]) p.ball(x, y, .82, .36, '#ffffff', { seg: 5, sz: .25 });
    for (const s of [-1, 1]) p.ball(s * .5, .02, 1, .5, '#ffd23f', { seg: 8, sy: .55, sz: .4, rz: s * .4 }); p.ball(0, .02, 1.05, .2, '#ffb12f', { seg: 7 });
  };
  const sun = p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(cos(a) * 2.5, sin(a) * 2.5, 0, .55, 1.3, '#ffb12f', { seg: 4, open: true, rz: a - PI / 2 }); } p.ball(0, 0, 0, 2.4, '#ffdf3f', { seg: 11, sz: .5 }); face(p, .35, 1.12, .8, .28); };
  const drop = p => { p.ball(0, 0, 0, .2, '#4db4f2', { seg: 7 }); p.cone(0, .08, 0, .17, .4, '#8adcf9', { seg: 7 }); };
  const basket = p => { p.cyl(0, 0, 0, 1.25, 1.25, '#d99a55', { r2: 1.6, seg: 12, open: true }); for (const y of [.3, .75]) p.cyl(0, y, 0, 1.36 + y * .26, .16, '#b9773a', { seg: 12, open: true }); p.cyl(0, 1.2, 0, 1.68, .18, '#b9773a', { seg: 12, open: true }); p.cyl(0, 1.3, 0, 1.68, .06, '#6b4326', { seg: 12 }); };
  const tub = p => { p.cyl(0, 0, 0, .95, .95, '#c98a4b', { r2: 1.12, seg: 14 }); for (const y of [.15, .65]) p.cyl(0, y, 0, .985 + y * .18, .13, '#8b93a5', { seg: 14 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(cos(a) * .82, 1 + (i % 3) * .07, sin(a) * .82, .32, i % 2 ? '#ffffff' : '#dff4ff', { seg: 5 }); } };
  const hat = p => { for (let i = 0; i < 5; i++) { const a = i * 1.257; p.ball(cos(a) * .55, .12, sin(a) * .55, .66, i % 2 ? GR : GL, { seg: 4, sy: .2, sz: .5, rz: -.3, ry: -a }); } p.cyl(0, .15, 0, .09, .6, DK, { seg: 6 }); star5(p, 0, .85, 0); };
  // Heo Con nằm sấp, mũ ngủ xanh; st.up = tỉnh, chưa tỉnh thì mắt nhắm và có bong bóng mũi phập phồng
  const pig = st => p => {
    const S = '#ffb3c4', D = '#ff8fab';
    p.part(0, .72, -.25, q => { q.ball(0, 0, 0, .95, S, { seg: 10, sy: .76, sz: 1.2 }); for (const s of [-1, 1]) { q.ball(s * .72, -.48, .75, .27, D, { seg: 4, sy: .7, sz: 1.3 }); q.ball(s * .8, -.48, -.75, .27, D, { seg: 4, sy: .7, sz: 1.3 }); } q.ring(0, .3, -1.15, .2, .07, D, { seg: 8 }); }, (g, t) => { g.scale.y = 1 + sin(t * 2.4) * .06; });
    p.part(0, .95, .95, q => { q.ball(0, 0, 0, .74, S, { seg: 11 }); q.ball(0, -.08, .66, .3, D, { seg: 9, sy: .8, sz: .6 }); for (const s of [-1, 1]) { q.ball(s * .11, -.06, .84, .06, '#b4516b', { seg: 5 }); q.cone(s * .55, .38, .05, .24, .42, D, { seg: 5, rz: -s * .7 }); q.ball(s * .5, -.14, .5, .13, '#ff7f9f', { seg: 6, sz: .5 }); } q.cyl(0, .4, -.08, .62, .2, '#ffffff', { seg: 12 }); q.cone(0, .55, -.08, .56, .95, '#4f86e0', { seg: 12, rz: -.35 }); q.ball(.38, 1.44, -.08, .2, '#ffffff', { seg: 7 }); }, (g, t) => { g.rotation.z = st.up ? sin(t * 5) * .12 : .1 + sin(t * 1.2) * .06; });
    p.part(0, 1.03, 1.6, q => { for (const s of [-1, 1]) { q.box(s * .27 - .08, .02, .02, .18, .07, .06, INK, { rz: .5 }); q.box(s * .27 + .08, .02, .02, .18, .07, .06, INK, { rz: -.5 }); } }, g => { g.visible = !st.up; });
    p.part(0, 1.08, 1.56, q => { for (const s of [-1, 1]) { q.ball(s * .27, 0, 0, .14, INK, { seg: 8 }); q.ball(s * .27 + .04, .05, .11, .05, '#ffffff', { seg: 5 }); } q.ball(0, -.42, .08, .13, '#a8434f', { seg: 7 }); }, g => { g.visible = !!st.up; });
    p.part(.13, .84, 1.82, q => { q.ball(.3, .06, .2, .34, '#c9efff', { seg: 8 }); q.ball(.2, .18, .46, .09, '#ffffff', { seg: 6 }); }, (g, t) => { g.visible = !st.up; g.scale.setScalar(.45 + (.5 + .5 * sin(t * 2.4)) * .85); });
  };

  const T = {
    pig: 'Suỵt! Heo Con ngủ quên trên luống kìa!', seed: EN('Put in the seed!'), seedVi: 'Hạt giống nằm trong đất rồi.',
    go: 'Con sang Khu Cắm Trại lấy nước nhé.', voi: 'Tớ đang tắm thì gió thổi bay mất quần rồi!', water: EN('It needs water!'), splash: EN('Water! Splash, splash!'),
    back: 'Con mang nước về tưới cây nhé.', waterVi: 'Có nước, hạt nảy mầm!',
    dark: 'Ơ! Cái quần khổng lồ che mất nắng rồi!', pull: 'Con nhổ ba cái cọc cho quần bay đi nhé.', sun: EN('It needs sun!'), sunVi: 'Có nắng, cây lớn cao!',
    wake: 'Ơ! Sao tớ ở trên trời thế này?', mine: 'A! Quần của tớ đây rồi!', call: 'Con chạy tới gọi Heo Con dậy nhé.', shake: 'Con chạy tới rung cây nhé.', leaf: EN('A leaf.'), lift: 'Cây mời con lên ngắm phố đó!', high: EN('Wow! We are so high!'),
  };

  C.mission({ id: 'c_be_plant', thay: 'be_plant', kid: 'bean', area: 'kh', skill: 'kh.be_trongcay', title: 'Cây cao hơn nhà', icon: '🌱', giver: 'nfarm', levels: 1, total: 4,
    story: h => `${h} ơi, hôm nay con làm vườn với bác nhé!`, end: 'Có đất, nước và nắng, cây mới lớn được.',
    steps: async m => {
      const P = C.player, F = C.blocks.farm, Q = C.blocks.camp, W = C.W, TH = window.THREE, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o = {}, b) => { const q = at(x, z, b); return m.prop(f, q.x, o.y || 0, q.z, o); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const near = async (x, z, k, icon) => { while (P.frozen) C.freeze(false); await m.go(at(x, z), { r: 2, say: T[k], icon }); };                      // bé tự chạy tới, giữ nguyên máy quay đang nhìn cả cây
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, y, dist, pitch = .42, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const also = p => { p.catch(() => {}); return p; }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
      const snore = () => { note(95, .8, 'sawtooth', .07, 70); setTimeout(() => note(520, .5, 'sine', .06, 820), 850); };
      const acts = new Set(), each = f => { acts.add(f); return () => acts.delete(f); }, tick = t => acts.forEach(f => f(t)); W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
      let gone = false; const DAY = C.DAY, sky = k => { if (!gone) C.sky(k > 0 ? { sunI: DAY.sunI * (1 - .4 * k), hemiI: DAY.hemiI * (1 - .3 * k) } : DAY); }; m.clean(() => { sky(0); gone = true; });
      const k = pick(Object.keys(K)), D = K[k], silly = G.shuffle(Object.keys(SILLY)), odd = s => ({ ok: false, k: s, build: SILLY[s].b });
      const BX = 0, BZ = -1, base = at(BX, BZ);                                                             // chỗ gieo hạt: giữa luống

      // ---- mở: luống đất có cái lỗ, Heo Con ngáy trên luống
      const zz = { up: false }; put(bed, 0, BZ, { shadow: false }); const lo = put(hole, BX, BZ, { shadow: false }); const heo = put(pig(zz), -2.6, BZ, { y: .5, ry: .35, shadow: false });
      lock(); cam(0, 1, 1.4, 14, .4); await m.say(`Mình trồng ${D.vi} nhé!`); snore(); await m.say(T.pig);

      // ---- 1. chọn hạt, tự mang thả xuống lỗ
      await m.choose({ key: 'seed', label: 'Put in the seed', gap: 10, options: [{ ok: true, build: packet(k) }, odd(silly[0])], ask: T.seed, explain: o => SILLY[o.k].t });
      m.carry({ build: seed(D.sd) }); await m.go(at(0, 3), { r: 2.2, icon: '🌱' });
      lock(); bum(at(4.4, 3.2)); cam(0, 1, 1.4, 12, .42); await stand(0, 2.4); P.yaw = PI; m.carry(null);
      const s1 = m.prop(seed(D.sd), P.x, 2.4, P.z, { s: .8, shadow: false }); await s1.move(base.x, -.9, base.z, 900, 2.4); note(220, .2, 'sine', .3); G.sfx('pop');
      // đang ngủ mà lăn một vòng, nằm đè lên đúng cái lỗ
      const vi1 = also(m.say(T.seedVi)); await m.nap(500); heo.g.rotation.y = 0; const roll = also(m.tween(1300, u => { heo.g.rotation.z = -2 * PI * u; })); await heo.move(base.x, .55, base.z, 1300, 1); await roll; heo.g.rotation.z = 0; G.sfx('pop'); snore(); await vi1; s1.remove(); await m.nap(500);

      // ---- 2. sang khu cắm trại: Voi Con tắm bồn, bay mất quần
      const newVoi = (x, z, b) => { const r = put(() => {}, x, z, { sr: 1.6 }, b), v = C.villager({ kind: 'elephant', top: '#a9b8cc', bottom: '#a9b8cc', shoes: '#8fa0b8', belly: '#c3cfde', s: 1.5 }), mk = f => { const p = new C.Paint(); f(p); const g = p.mesh(); v.g.add(g); return g; }; r.g.add(v.g);
        r.v = v; r.anim = 'talk'; r.tub = mk(tub); r.pants = mk(p => { p.cyl(0, .4, 0, .62, .5, '#ff4f7b', { r2: .56, seg: 14 }); p.cyl(0, .86, 0, .6, .13, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .27, .18, 0, .34, .32, '#ff4f7b', { r2: .3, seg: 10 }); p.cyl(s * .27, .14, 0, .37, .1, '#ffffff', { seg: 10 }); } for (const [x, y] of [[-.35, .68], [0, .55], [.35, .68]]) p.ball(x, y, .55 - Math.abs(x) * .3, .1, '#ffffff', { seg: 4, sz: .4 }); }); r.pants.visible = false;
        r.off = each(t => { v.pose(r.anim, t); if (r.wear) { r.tub.position.y = .36 + (r.anim === 'walk' ? Math.abs(sin(t * 9)) * .1 : 0); r.tub.rotation.z = r.anim === 'walk' ? sin(t * 9) * .12 : 0; } }); return r; }; let voi = newVoi(0, 1, Q);
      free(); await m.go(at(0, 6.5, Q), { say: T.go, icon: '💧' });
      lock(); bum(at(4.6, 6.8, Q)); cam(0, 2, 2, 14, .34, Q); await stand(-1.6, 6, Q); P.yaw = PI; note(300, .5, 'sawtooth', .06, 520); await m.say(T.voi); voi.anim = 'idle';
      await m.choose({ key: 'water', label: 'It needs water', at: 'camp', gap: 11, options: [{ ok: true, build: can }, odd(silly[1])], ask: T.water, explain: o => SILLY[o.k].t });
      lock(); bum(at(6, 6, Q)); cam(-1, 3, 2.4, 14, .34, Q); await stand(-3.6, 4.2, Q); P.yaw = PI * .72; m.carry({ build: can });
      const vo = at(0, 1, Q); voi.g.rotation.y = -.75; hiss(1.8, 2400, .1); const sp = also(m.say(T.splash)); await Promise.all(Array.from({ length: 12 }, async (_, i) => { await m.nap(i * 130); const d = m.prop(drop, vo.x - .9, 3, vo.z + 1, { s: 1.5, shadow: false }); await d.move(P.x, 3.3, P.z, 620, 1.8); d.remove(); })); await sp; G.sfx('star');

      // ---- 3. về tưới: nước chảy, mầm đội Heo Con lên
      free(); await m.go(at(0, 4), { say: T.back, icon: '🌱' });
      voi.off(); voi.remove(); lock(); bum(at(-4.6, 3.4)); cam(0, 1, 1.8, 12.5, .36); await stand(3.4, 2.4); P.yaw = -PI * .7; m.carry(null);
      const jug = m.prop(can, P.x, 2.4, P.z, { shadow: false }); await jug.move(base.x + 2.9, 2.5, base.z + .3, 700, .8); await m.tween(400, u => { jug.g.rotation.z = u * .75; }); hiss(1.8, 2600, .12);
      await Promise.all(Array.from({ length: 10 }, async (_, i) => { await m.nap(i * 110); const d = m.prop(drop, base.x + 1.55, 2.5, base.z + .3 + (i % 3 - 1) * .25, { shadow: false }); await d.move(base.x + (i % 4 - 1.5) * .35, .6, base.z + .9, 420, .25); d.remove(); })); jug.remove();
      const mam = put(sprout, BX, BZ, { y: .5, s: .01, shadow: false }), vi2 = also(m.say(T.waterVi)); note(262, .7, 'sine', .22, 660); await m.tween(1100, u => { const e = u + sin(u * PI) * .22; mam.g.scale.setScalar(Math.max(.01, e)); heo.g.position.y = .69 + 1.35 * e; }); snore(); await vi2;

      // ---- 4. cái quần khổng lồ bay tới, dây mắc vào ba cái cọc, che mất ông mặt trời
      const SX = 3.4, sunP = put(sun, SX, -13, { y: 13.5, shadow: false }), pant = put(shorts, -26, -3, { y: 15, shadow: false }), wob = { x: 0, on: true };
      const glass = (geo, color, op) => { const r = put(() => {}, 0, 0, { shadow: false }), me = new TH.Mesh(geo, new TH.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, side: TH.DoubleSide })); r.g.position.set(0, 0, 0); r.g.add(me); r.me = me; return r; };
      const shade = glass(new TH.CircleGeometry(1, 28).rotateX(-PI / 2), '#1d2b4a', .36); shade.me.position.set(base.x, .74, base.z + .4); shade.me.scale.setScalar(.01);
      const up = new TH.Vector3(0, 1, 0), v1 = new TH.Vector3(), link = (me, a, b, r) => { v1.set(b.x - a.x, b.y - a.y, b.z - a.z); const l = v1.length(); me.position.set(a.x, a.y, a.z); me.quaternion.setFromUnitVectors(up, v1.normalize()); me.scale.set(r, l, r); };
      each(t => { sunP.g.rotation.z = sin(t * 1.5) * .1; if (wob.on) { pant.g.rotation.z = sin(t * 2.2) * .07 + wob.x; pant.g.rotation.y = sin(t * 1.3) * .16; } });
      lock(); bum(at(3, 8.4)); hiss(1.8, 900, .14); const p4 = at(1.6, -3); cam(0, 0, 5, 23, .16); const go1 = also(stand(0, 7.6)); also(m.tween(1900, u => { sky(u); shade.me.scale.setScalar(.01 + 6.2 * u); })); const vi4 = also(m.nap(1000).then(() => m.say(T.dark))); await pant.move(p4.x, 10.6, p4.z, 1900, 1.5); await go1; P.yaw = PI;
      const ties = [[-7, 5.2, -3], [7.2, 5.6, 3], [-3.2, 8.4, -1.7]].map(([x, z, dx], i) => { const q = at(x, z), pr = m.prop(peg, q.x, 0, q.z), l = glass(new TH.CylinderGeometry(1, 1, 1, 6).translate(0, .5, 0), '#ffffff', 1), t = { ...q, pr, l, on: true, a: { x: q.x, y: 1.2, z: q.z }, b: { x: 0, y: 0, z: 0 } }; const f = () => { l.me.visible = t.on; if (!t.on) return; const g = pant.g.position; t.b.x = g.x + dx; t.b.y = g.y - (i === 2 ? 4 : 1); t.b.z = g.z + .3; link(l.me, t.a, t.b, .07); }; f(); each(f); return t; });
      G.sfx('pop'); await vi4; cam(0, 3, 4.6, 25, .3); await m.say(T.pull); const shoe = at(3.6, 8.2); let set = false;
      await m.collect({ key: 'sun', label: 'It needs sun', shot: { ...at(0, 5), y: 3.6, yaw: 0, dist: 25, pitch: .34 }, spots: [...ties, shoe].map(a => ({ x: a.x, z: a.z })), items: [...ties.map((_, i) => ({ ok: true, tie: i, build: peg })), { ...odd(silly[2]), here: shoe }],
        ask: () => { if (!set) { set = true; W.pads.forEach(s => { const q = s.o.tie != null ? ties[s.o.tie] : s.o.here; if (q) s.to(q.x, q.z); }); ties.forEach(t => t.pr.remove()); } return T.sun; }, explain: o => SILLY[o.k].t,
        found: async o => { const t = ties[o.tie], n = ties.filter(a => a.on).length; t.on = false; note(180, .3, 'square', .08, 620); const z0 = wob.x, z1 = [0, .5, -.38][n - 1], y0 = pant.g.position.y, up1 = n > 1 ? 1 : 0; also(m.tween(700, u => { sky(1 - (4 - n - 1 + u) / 4); })); await m.tween(700, u => { wob.x = z0 + (z1 - z0) * u; pant.g.position.y = y0 + up1 * u; shade.me.scale.setScalar(6.2 - (3 - n + u) * 1.1); }); } });

      // ---- quần bay vèo, nắng chiếu, cây lớn vọt lên cao hơn nhà
      lock(); bum(at(5.6, 7.6)); cam(0, 0, 5.5, 25, .1); const go2 = also(stand(3.4, 7.2)); wob.on = false; hiss(1.4, 1300, .14); const fly = at(-24, -4); also(m.tween(1500, u => { pant.g.rotation.z = -u * 7; sky(.25 * (1 - u)); shade.me.scale.setScalar(Math.max(.01, 2.9 * (1 - u))); })); await pant.move(fly.x, 17, fly.z, 1500, 3); shade.remove(); pant.remove();  await go2; P.yaw = PI;
      const beam = glass(new TH.CylinderGeometry(.75, 1.25, 1, 20, 1, true).translate(0, .5, 0), '#fff08a', 0), sp0 = at(SX, -12); link(beam.me, { x: base.x, y: .5, z: base.z }, { x: sp0.x, y: 13, z: sp0.z }, 2); await m.tween(600, u => { beam.me.material.opacity = .42 * u; }); G.sfx('star');
      const cay = put(PL[k], BX, BZ, { y: .4, s: .01, sr: 2.4 }), vi3 = also(m.say(T.sunVi)); mam.remove(); lo.remove(); cam(0, 0, 6.6, 27, .08);
      for (let i = 0; i < 3; i++) { note(262 + i * 110, .7, 'sine', .22, 520 + i * 150); await m.tween(900, u => { const e = (i + u + sin(u * PI) * .25) / 3, h = .16 + .84 * e; cay.g.scale.set(.4 + .6 * e, h, .4 + .6 * e); heo.g.position.y = .5 + (H - .1) * h; }); await m.nap(120); }
      const fruit = D.fp ? D.fp.map(([x, y]) => m.prop(FR[k], base.x + x, y + .4, base.z + 1.1, { s: .01, shadow: false })) : []; await vi3; await Promise.all(fruit.map((r, i) => m.nap(i * 200).then(() => { G.sfx('pop'); return m.tween(500, u => r.g.scale.setScalar(.01 + .89 * u)); }))); also(m.tween(700, u => { beam.me.material.opacity = .42 * (1 - u); })); await m.say([EN(D.en), D.done]);

      // ---- Heo Con tỉnh giấc trên ngọn cây; Voi Con chạy tới, quần rơi trúng người
      await near(-3.2, 3.2, 'call', '🐷'); lock(); bum(at(5.6, 7.6)); P.yaw = PI; cam(0, -1, H + 1.2, 11, .06); await m.nap(500); G.sfx('pop'); zz.up = true; heo.g.rotation.x = 0; also(m.tween(500, u => { heo.g.position.y = .5 + H - .1 + sin(u * PI) * 1.3; })); note(500, .4, 'square', .06, 900); await m.say(T.wake);
      { voi = newVoi(-15, 4.6); voi.wear = true; voi.anim = 'walk'; voi.g.rotation.y = PI / 2; } cam(-4.5, 2, 3.6, 17, .26); bum(at(5.6, 7.6));
      const vp = at(-8.2, 3.4); await voi.move(vp.x, 0, vp.z, 1700); voi.anim = 'cheer'; voi.g.rotation.y = .25; { const g = voi.pants; g.visible = true; await m.tween(1300, u => { g.position.y = 7 * (1 - u); g.scale.setScalar(2.4 - 1.4 * u); g.rotation.y = u * 2 * PI; }); }
      voi.wear = false; { const g = voi.tub, y0 = g.position.y; also(m.tween(1100, u => { g.position.set(-9 * u, y0 * (1 - u) + .9 * Math.min(1, u * 4) + Math.abs(sin(u * PI * 3)) * .7, -.6 * u); g.rotation.z = u * 4 * PI; if (u >= 1) g.visible = false; })); } G.sfx('star'); note(300, .6, 'sawtooth', .06, 620); await m.say(T.mine);

      // ---- Heo Con trượt xoắn quanh thân cây, chạm đất cái bịch là quả rơi
      cam(0, 1, 5.4, 23, .16); note(900, 1.6, 'sine', .1, 240); const h0 = heo.g.position.y; await m.tween(2300, u => { const a = u * 4 * PI + PI / 2, r = 2.1 * Math.min(1, u * 5); heo.g.position.set(base.x + cos(a) * r, h0 + (.7 - h0) * u, base.z + sin(a) * r); heo.g.rotation.y = -a; }); heo.x = heo.g.position.x; heo.z = heo.g.position.z; heo.y0 = .7; G.sfx('pop'); { const q = at(3.4, 1.9); also(heo.move(q.x, 0, q.z, 500, 1)); heo.g.rotation.y = .2; }
      await near(0, 3.4, 'shake', '👋'); lock(); P.yaw = PI; G.sfx('pop'); also(m.tween(900, u => { cay.g.rotation.z = sin(u * PI * 6) * .06 * (1 - u); })); const land = [[-6.4, 6.4], [2, 6.4], [7.2, 4.8], [-2, 9]].map(a => at(...a)), giay = m.prop(p => p.at(0, .5, 0, 0, q => leaf(q, -1.2, 0, 0, 1, 2.6, .25, GR, .6)), base.x + 1.6, 6, base.z + 1, { shadow: false });
      if (!fruit.length) for (let i = 0; i < 3; i++) fruit.push(m.prop(FR[k], base.x - 2.6 + i * 2.6, -2.2, base.z + 1.9, { s: .9, shadow: false }));
      await Promise.all([...fruit, giay].map(async (r, i) => { await m.nap(200 + i * 220); await r.move(land[i].x, 0, land[i].z, 850, 2.6); G.sfx('pop'); await m.tween(260, u => { r.g.position.y = .14 + sin(u * PI) * .7; }); }));

      // ---- 5. nhặt quả khổng lồ vào giỏ
      const bk = put(basket, -4.6, 1.8, { sr: 1.6 }); let n = 0, done = false; sunP.g.visible = false;
      await m.collect({ key: 'pick-' + k, label: D.find.replace('!', ''), spots: land, items: [0, 1, 2].map(i => ({ ok: true, f: i, build: FR[k] })).concat({ ok: false, f: 3, build: p => p.at(0, .5, 0, 0, q => leaf(q, -1.2, 0, 0, 1, 2.6, .25, GR, .6)) }),
        ask: () => { if (!done) { done = true; W.pads.forEach(s => { if (s.o.f != null) s.to(land[s.o.f].x, land[s.o.f].z); }); [...fruit, giay].forEach(r => r.remove()); } return EN(D.find); }, explain: () => T.leaf,
        found: async () => { const r = m.prop(FR[k], P.x, 2.4, P.z, { s: .9, shadow: false }), i = n++; await r.move(bk.x + (i - 1) * .85, 1, bk.z + (i === 1 ? .35 : -.2), 650, 2.4); G.sfx('pop'); } });

      // ---- kết: chiếc lá nâng hai bé lên cao bằng ngọn cây, đội mũ lá
      sunP.g.visible = true; lock(); bum(at(-1.4, 7.4)); cam(0, 1, 5, 24, .2); { const q = at(4.4, 1.6); heo.g.rotation.y = -.2; also(heo.move(q.x, 0, q.z, 400, .8)); } const la = put(p => { p.ball(0, 0, 0, 2.5, GL, { seg: 10, sy: .06, sz: .62 }); p.box(0, .1, 0, 4.2, .08, .16, DK); for (const s of [-1, 1]) for (const x of [-1.2, 0, 1.2]) p.box(x, .06, s * .55, .1, .07, .9, DK, { ry: s * .5 }); }, 0, 5.4, { y: .08, sr: 2 });
      await stand(-.7, 5.6); P.yaw = 0; P.anim = 'cheer'; G.sfx('win'); m.carry({ build: hat }); const say1 = also(m.say(T.lift)), L0 = { x: la.x, z: la.z }, L = { u: 0 };
      each(t => { const u = L.u, x = L0.x + sin(t * .9) * .25 * u, z = L0.z - 1.6 * u, y = .08 + 10.15 * u + sin(t * 1.7) * .12 * u; la.g.position.set(x, .14 + y, z); la.g.rotation.z = sin(t * 1.3) * .04 * u; const h = C.hero.a.root, b = C.pal.a && C.pal.a.root; h.position.x = x - .7; h.position.z = z + .1; h.position.y += y + .18; if (P.held) { P.held.position.x = x - .7; P.held.position.z = z + .1; P.held.position.y += y + .18; } if (b) { b.position.x = x + .9; b.position.z = z; b.position.y += y + .18; b.rotation.y = 0; } heo.g.position.y = .14 + Math.abs(sin(t * 5)) * .8; });
      C.pal.anim = 'cheer'; await say1; note(262, 2.4, 'sine', .16, 1046); m.shot({ ...at(0, 3.6), y: 8.4, yaw: 0, dist: 17, pitch: .1 }); await m.tween(3000, u => { L.u = u; }); G.burst(innerWidth / 2, innerHeight * .4); G.sfx('star'); await m.say(T.high); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(SILLY).map(x => x.t), ...Object.values(K).flatMap(x => [`Mình trồng ${x.vi} nhé!`, EN(x.en), x.done, EN(x.find)])] });
})();


// Nhiệm vụ Bean: Đoàn hát cùng vần (thay trò "Hai Từ Cùng Vần"). Con làm trưởng đoàn: ca sĩ nào cũng chỉ hát được khi đứng cạnh bạn có tên cùng vần (cat, hat).
// Lên sân khấu tìm bạn; lái xe đi đón bạn ở khu khác, ngôi nhà, cái cây cũng nhảy lóc cóc theo xe; rồi gom hai bạn múa phụ. Heo Tròn nín thở chờ hát nên cứ to dần… rồi phụt!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GOLD = '#ffd23f', RED = '#f0384f', cap = s => s[0].toUpperCase() + s.slice(1);
  const RAIN = ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0', '#ff7fb0'];

  // ---------- kho cặp vần của trò cũ: ca sĩ: [bạn cùng vần, mức, khu đi đón, nghĩa]
  const R = {
    cat: ['hat', 1, 'art', 'mèo, mũ'], bee: ['tree', 1, 'park', 'ong, cây'], star: ['car', 1, 'garage', 'sao, ô tô'], mouse: ['house', 1, 'home', 'chuột, nhà'], dog: ['frog', 1, 'park', 'chó, ếch'], fish: ['dish', 1, 'home', 'cá, cái đĩa'],
    goat: ['boat', 2, 'park', 'dê, thuyền'], moon: ['spoon', 2, 'home', 'trăng, thìa'], bear: ['chair', 2, 'home', 'gấu, ghế'],
    fox: ['box', 3, 'post', 'cáo, hộp'], king: ['ring', 3, 'museum', 'vua, nhẫn'], snake: ['cake', 3, 'home', 'rắn, bánh kem'], train: ['rain', 3, 'park', 'tàu hỏa, mưa'],
  };
  // vật nhiễu bỏ những từ dễ lẫn: cùng âm đầu, vần gần giống, hoặc hay đi đôi với từ hỏi (nguyên bảng của trò cũ)
  const NOT = { cat: 'car cake boat', bee: 'boat box', star: 'spoon chair', mouse: 'hat', dog: 'dish house box', fish: 'frog boat ring', goat: 'spoon box hat', moon: 'boat rain', bear: 'boat box car tree', fox: 'frog boat', king: 'car cake dish spoon', snake: 'spoon rain', train: 'tree cake car spoon' };
  const says = w => EN(cap(w) + '.'), hey = k => EN(cap(k) + '!'), askR = k => EN(`What rhymes with ${k}?`), both = k => EN(`${cap(k)}, ${R[k][0]}!`), YES = EN('They rhyme!'), NO = EN("They don't rhyme.");
  const T = { big: EN('Big, pig!'), same: 'Hai từ này nghe giống nhau ở cuối. Con tìm thêm với Teddy nhé!', fly: 'Ối! Bạn heo bay vèo vèo kìa!' }, END = [EN('You found all the rhymes!'), 'Tai Bean giỏi quá!'];

  // ---------- hình: vẽ quanh gốc, cao khoảng 2,5, mặt quay về nam
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE)), slab = (k, d, make) => own(k, H => new H.ExtrudeGeometry(make(H), { depth: d, curveSegments: 10, bevelEnabled: true, bevelThickness: .1, bevelSize: .1, bevelSegments: 2, steps: 1 }).translate(0, 0, -d / 2));
  const blush = (p, x, y, z, r = .17) => p.ball(x, y, z, r, '#ff9fb2', { seg: 7, sz: .4 });
  const wheel = (p, x, y, z, r) => { p.cyl(x, y, z - .14, r, .28, '#3a3550', { rx: PI / 2, seg: 14 }); p.cyl(x, y, z + .12, r * .5, .06, '#e8ecf4', { rx: PI / 2, seg: 10 }); };
  const V = (kind, o = {}) => ({ v: { kind, ...o } });
  // f: chỗ gắn mắt, miệng [y, z, khoảng cách mắt, cỡ mắt, lệch x, miệng thấp hơn bao nhiêu]; parts: phần tự cử động
  const D = {
    cat: V('cat', { color: '#aab3c9', top: '#5fc9f3', bottom: '#3f7fd0', belly: '#fff3df', tie: RED, extraHead(p) { for (const s of [-1, 1]) { p.cone(s * .36, .98, .1, .13, .28, '#ff9fb8', { seg: 4, rz: -s * .25 }); for (let i = 0; i < 3; i++) p.box(s * .56, .5 - i * .1, .5, .5, .03, .03, '#ffffff', { rz: s * (.25 - i * .25), ry: s * .5 }); } for (let i = -1; i < 2; i++) p.box(i * .14, .92 - Math.abs(i) * .02, .47, .07, .2, .1, '#6b7590', { rx: -.55 }); p.ball(0, .5, .69, .1, '#ff7f9c', { seg: 7, sy: .8 }); } }), mouse: V('mouse', { top: '#ffd23f', bottom: '#c98a2a' }), dog: V('dog', { color: '#c98f56', top: '#7ed957', bottom: '#3f8f45', hat: 'cap', hatColor: '#3f8cff' }),
    bear: V('bear', { color: '#7c4c2c', top: '#ff9f43', bottom: '#b8602a', belly: '#d9a57a' }), fox: V('fox', { top: '#8a6be0', bottom: '#5a42a8', belly: '#fff' }),
    frog: { f: [2.3, .4, .42, .18, 0, .66, .56], draw(p) { const g = '#6fd04a', k = '#4caf3f'; p.ball(0, .95, -.1, .84, g, { seg: 10 }); p.ball(0, .86, .3, .62, '#e6fbc8', { seg: 8, sz: .85 }); p.ball(0, 1.76, .1, .92, g, { seg: 11, sy: .66 }); for (const s of [-1, 1]) { p.ball(s * .42, 2.26, .14, .32, g, { seg: 7 }); p.ball(s * .8, .5, -.05, .5, g, { seg: 7, sy: .95, sz: 1.2 }); p.ball(s * .82, .12, .6, .32, k, { seg: 6, sy: .4, sz: 1.5 }); p.cyl(s * .42, .08, .62, .12, .95, g, { seg: 6 }); p.ball(s * .42, .12, .78, .22, k, { seg: 5, sy: .5, sz: 1.3 }); blush(p, s * .6, 1.62, .72, .15); } } },
    king: V('man', { top: '#d92f4a', bottom: '#d92f4a', hat: 'crown', beard: '#b87a45', hair: '#b87a45', extraBody(p) { p.cyl(0, .12, 0, .8, .95, '#d92f4a', { r2: .45, seg: 14 }); p.cyl(0, .1, 0, .84, .16, '#ffffff', { seg: 14 }); p.cyl(0, 1.38, 0, .5, .16, '#ffffff', { r2: .4, seg: 12 }); } }),
    goat: V('cow', { color: '#fbf7ff', top: '#4db8f0', bottom: '#2f78b8', tail: false, extraHead(p) { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) p.ball(s * (.22 + i * .09), 1.02 + i * .14 - (i > 3 ? .06 : 0), -.05 - i * .1, .15 - i * .018, '#c9a06a', { seg: 5 }); p.cone(0, .24, .5, .2, .55, '#e3dced', { seg: 8, rx: PI }); } }),
    bee: { f: [1.98, .55, .22, .13], draw(p) { p.ball(0, 1.05, 0, .8, '#ffce2e', { seg: 12, sy: 1.02 }); for (const [y, r] of [[.72, .77], [1.2, .79]]) p.cyl(0, y, 0, r, .24, INK, { seg: 14 }); p.cone(0, .42, 0, .2, .4, INK, { seg: 7, rx: PI }); p.ball(0, 2, 0, .6, '#ffce2e', { seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .22, 2.5, 0, .05, .45, INK, { seg: 5, rz: -s * .35 }); p.ball(s * .39, 2.96, 0, .13, INK, { seg: 7 }); blush(p, s * .42, 1.82, .42); } },
      parts: [-1, 1].map(s => ({ at: [s * .55, 1.45, -.35], draw: q => q.ball(s * .62, .3, 0, .68, '#d8f1ff', { seg: 8, sy: .7, sz: .14, rz: s * .4 }), tick: (g, t) => { g.rotation.y = s * sin(t * 26) * .55; } })) },
    star: { f: [1.5, .42, .28, .15], draw(p) { p.raw(slab('star', .42, H => { const a = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? .68 : 1.32, w = i * PI / 5; a.push(new H.Vector2(sin(w) * r, cos(w) * r)); } return new H.Shape(a); }), 0, 1.4, 0, 1, 1, 1, GOLD, { flat: 1 }); for (const s of [-1, 1]) blush(p, s * .5, 1.27, .33); } },
    fish: { f: [1.5, .62, .2, .17, .62, .42], draw(p) { const c = '#3f8ff0', y = '#ffd23f'; p.ball(.1, 1.35, 0, 1.15, c, { seg: 13, sy: .78, sz: .6 }); p.ball(.15, 1.08, .06, .88, '#cfe6ff', { seg: 10, sy: .62, sz: .68 }); for (const s of [-1, 1]) p.ball(-1.32, 1.35 + s * .38, 0, .56, y, { seg: 7, sy: .5, sz: .28, rz: -s * .85 }); p.ball(0, 2.25, 0, .5, y, { seg: 7, sy: .55, sz: .25, rz: .3 }); p.ball(-.25, 1.2, .66, .36, y, { seg: 8, sy: .55, sz: .3, rz: .5 }); for (const [x, h] of [[-.6, 1.6], [-.25, 1.75], [-.55, 1.95]]) p.ball(x, h, .52, .1, '#8fc4ff', { seg: 6 }); for (const [x, h, r] of [[1.4, 2.3, .16], [1.15, 2.65, .11]]) p.ball(x, h, 0, r, '#bfeaff', { seg: 7 }); } },
    moon: { f: [1.62, .38, .2, .13, -.62, .5], draw(p) { p.raw(slab('moon', .4, H => { const s = new H.Shape(); s.absarc(0, 0, 1.2, .9, 2 * PI - .9, false); s.absarc(.746, 0, .94, -PI / 2, PI / 2, true); return s; }), .2, 1.45, 0, 1.05, 1.05, 1, '#ffe27a', { flat: 1 }); blush(p, -.3, 1.3, .32, .14); p.ball(1.02, 2.62, 0, .16, '#ffffff', { seg: 7 }); } },
    snake: { f: [2.25, .52, .24, .14], draw(p) { const g = '#5fc24a'; [[.26, .95], [.66, .75], [1, .52]].forEach(([y, r]) => p.ring(0, y, 0, r, .27, g, { rx: PI / 2, seg: 13 })); for (let i = 0; i < 7; i++) { const a = -1.4 + i * .47; p.ball(sin(a) * 1.18, .32, cos(a) * 1.18, .1, GOLD, { seg: 5 }); } [[1.2, .1], [1.5, .06], [1.8, 0]].forEach(([y, z]) => p.ball(0, y, z, .32, g, { seg: 7 })); p.ball(0, 2.15, .12, .56, g, { seg: 12, sy: .82 }); p.box(0, 1.84, .78, .07, .05, .4, '#ff4d6d'); for (const s of [-1, 1]) { p.box(s * .07, 1.84, 1.02, .05, .05, .2, '#ff4d6d', { ry: s * .5 }); blush(p, s * .42, 1.98, .46, .13); } p.ball(1.28, .24, .25, .2, g, { seg: 7, sz: 2 }); } },
    train: { f: [1.32, .66, .24, .16, .48], draw(p) { p.box(0, .42, 0, 2.9, .22, 1.2, '#4a4456'); p.cyl(-.25, 1.22, 0, .6, 1.62, '#35b8a6', { rz: -PI / 2, seg: 16 }); p.cyl(1.35, 1.22, 0, .64, .14, GOLD, { rz: -PI / 2, seg: 16 }); p.box(-.88, .6, 0, 1.05, 1.55, 1.3, RED); p.box(-.88, 2.12, 0, 1.4, .18, 1.6, GOLD); p.box(-.88, 1.3, .66, .62, .56, .06, '#cdefff'); p.cyl(.85, 1.7, 0, .2, .66, '#4a4456', { seg: 9, r2: .32 }); p.ball(.15, 1.85, 0, .24, GOLD, { seg: 8 }); for (const [x, r] of [[-.9, .46], [.15, .36], [1, .36]]) wheel(p, x, r, .62, r); p.cone(1.62, .1, 0, .34, .5, GOLD, { seg: 4, rz: .3 }); },
      parts: [0, 1, 2].map(i => ({ at: [.85, 2.5, 0], draw: q => q.ball(0, 0, 0, .28, '#ffffff', { seg: 6, flat: 1 }), tick: (g, t) => { const u = (t * .5 + i / 3) % 1; g.position.y = 2.45 + u * .9; g.position.x = .85 - u * .5; g.scale.setScalar(.35 + u * .8); } })) },

    hat: { f: [1.12, 1.02, .3, .17], draw(p) { p.cyl(0, .12, 0, 1.42, .16, '#ffdc6b', { seg: 20 }); p.cyl(0, .2, 0, .98, 1.05, '#ffdc6b', { seg: 18, r2: .84 }); p.ball(0, 1.24, 0, .85, '#ffdc6b', { seg: 13, sy: .6 }); p.cyl(0, .26, 0, 1.02, .36, '#ff4d6d', { seg: 18, r2: .96 }); p.ball(.8, .5, .72, .22, '#ffffff', { seg: 6 }); } },
    tree: { f: [1.95, 1.12, .32, .16], draw(p) { p.cyl(0, 0, 0, .36, 1.3, '#9a6238', { seg: 9, r2: .26 }); for (const [x, y, z, r] of [[0, 2.1, 0, 1.12], [-.72, 1.65, .1, .72], [.74, 1.7, .1, .7], [0, 2.75, -.1, .72]]) p.ball(x, y, z, r, r > 1 ? '#4fb545' : '#61c653', { seg: 9 }); for (const [x, y, z] of [[-.85, 2.45, .72], [.85, 2.4, .75], [-.75, 1.45, .8], [.78, 1.4, .78], [.1, 2.95, .62]]) p.ball(x, y, z, .2, '#ff4d4d', { seg: 6 }); } },
    car: { f: [1.72, .72, .3, .15, -.05, .62], draw(p) { p.soft(0, .42, 0, 3, .8, 1.5, '#7a5cf0', { b: .28 }); p.soft(-.1, 1.05, 0, 1.75, .95, 1.3, '#7a5cf0', { b: .3 }); for (const x of [-.52, .34]) p.box(x, 1.24, .64, .68, .52, .06, '#cdefff'); wheel(p, -.88, .42, .72, .42); wheel(p, .88, .42, .72, .42); p.ball(1.45, .85, .45, .18, '#fff3b0', { seg: 8 }); p.box(-1.48, .75, .45, .08, .2, .3, '#ffb347'); p.box(.1, .78, .77, .3, .06, .04, '#ffffff'); } },
    house: { f: [1.36, .97, .62, .16, 0, .1], draw(p) { p.box(0, 0, 0, 2.2, 1.7, 1.7, '#fff0c9'); p.roof(0, 1.65, 0, 2.75, 1.15, 2.05, '#ff5a5a'); p.box(.68, 1.9, -.2, .36, .95, .36, '#c98a4b'); p.box(0, 0, .86, .66, 1.12, .08, '#8a5a34'); p.ball(.2, .55, .94, .06, GOLD, { seg: 6 }); for (const s of [-1, 1]) { p.box(s * .72, .72, .86, .5, .55, .06, '#ffffff'); p.box(s * .72, .78, .88, .38, .43, .07, '#8fdcff'); } p.cyl(0, 2.1, 1.02, .2, .05, '#8fdcff', { rx: PI / 2, seg: 12 }); } },
    dish: { f: [1.45, .3, .3, .16], draw(p) { const z = 0; p.cyl(0, 1.35, z - .1, 1.3, .16, '#5b9bf5', { rx: PI / 2, seg: 22 }); p.cyl(0, 1.35, z + .02, 1.12, .1, '#ffffff', { rx: PI / 2, seg: 22, flat: 1 }); p.ring(0, 1.35, z + .12, .74, .045, '#a9c9ee', { seg: 18, flat: 1 }); for (let i = 0; i < 8; i++) p.ball(sin(i * PI / 4) * 1.2, 1.35 + cos(i * PI / 4) * 1.2, z + .08, .09, '#ffffff', { seg: 5 }); for (const s of [-1, 1]) p.box(s * .5, 0, -.1, .2, .4, .6, '#c98a4b'); } },
    boat: { f: [.62, .76, .3, .14, 0, .22], draw(p) { p.ball(0, .75, 0, 1.4, '#b06f3c', { seg: 13, sy: .55, sz: .52 }); p.box(0, .72, 0, 2.86, .18, 1.3, '#8a5230'); p.box(0, .9, 0, 2.3, .05, .9, '#e2b27a'); p.cyl(0, .8, 0, .08, 2.15, '#7a4a2c', { seg: 7 }); const tri = (k, s, w, h, c) => p.raw(own('sail' + k, H => new H.ExtrudeGeometry(new H.Shape([[0, 0], [s * w, 0], [0, h]].map(a => new H.Vector2(...a))), { depth: .08, bevelEnabled: false })), s * .12, 1.05, 0, 1, 1, 1, c, { flat: 1 }); tri('a', 1, 1.1, 1.75, '#ff5a5a'); tri('b', -1, .85, 1.4, '#ffd23f'); p.cone(.2, 2.85, 0, .14, .42, '#4db8f0', { seg: 5, rz: -PI / 2 }); for (let i = 0; i < 5; i++) p.ball(-1.2 + i * .6, .1, .62, .3, '#4db8f0', { seg: 5, sy: .5 }); } },
    spoon: { f: [2.1, .3, .2, .13], draw(p) { p.cyl(0, .08, 0, .17, 1.4, '#c3cbdb', { seg: 9, r2: .11 }); p.ball(0, .12, 0, .24, '#c3cbdb', { seg: 9, sz: .6 }); p.ball(0, 2.05, 0, .68, '#dfe5ef', { seg: 13, sy: 1.25, sz: .4 }); p.ball(0, 2.08, .14, .5, '#aab6cc', { seg: 10, sy: 1.28, sz: .32 }); p.ball(-.26, 2.5, .3, .1, '#ffffff', { seg: 6, sy: 1.8 }); } },
    chair: { f: [1.75, .02, .28, .15], draw(p) { const c = '#ff9f43', k = '#c9702a'; p.soft(0, .95, .1, 1.8, .24, 1.6, '#ffb765', { b: .1 }); p.soft(0, 1.1, -.62, 1.8, 1.55, .26, c, { b: .11 }); for (const x of [-.74, .74]) for (const z of [-.55, .72]) p.box(x, 0, z, .24, 1, .24, k); for (const x of [-.45, 0, .45]) p.box(x, 1.28, -.47, .22, .1, .05, '#ffcf94'); } },
    box: { f: [.95, .92, .32, .16], draw(p) { p.box(0, 0, 0, 1.9, 1.55, 1.7, '#d99d5b'); p.box(0, 1.5, 0, 1.7, .07, 1.5, '#8a5a30'); for (const s of [-1, 1]) p.box(s * 1.25, 1.5, 0, .8, .08, 1.7, '#f0c488', { rz: s * .5 }); p.box(0, 1.28, 1.08, 1.9, .08, .6, '#f0c488', { rx: .95 }); p.box(0, 1.5, -.95, 1.9, .7, .08, '#f0c488', { rx: -.3 }); p.box(0, 0, .87, .34, 1.25, .03, '#fff3df'); } },
    ring: { f: [.95, .24, .3, .15, 0, .3], draw(p) { p.ring(0, 1.02, 0, .84, .19, GOLD, { seg: 26 }); p.cyl(0, 1.86, 0, .34, .2, '#ffb52e', { seg: 8, r2: .46 }); p.cone(0, 2.02, 0, .56, .55, '#6fdcff', { seg: 8, rx: PI }).cyl(0, 2.24, 0, .56, .3, '#a8efff', { seg: 8, r2: .34 }); p.cyl(0, 1.95, 0, .16, .32, '#6fdcff', { seg: 8, r2: .56 }); for (const s of [-1, 1]) { p.box(s * .95, 2.45, 0, .36, .09, .09, '#ffffff', { rz: s * .5 }); } p.box(0, 2.78, 0, .09, .36, .09, '#ffffff'); p.soft(0, 0, 0, 1, .22, .7, '#8a6be0', { b: .08 }); } },
    cake: { f: [.62, 1.2, .3, .16], draw(p) { p.cyl(0, 0, 0, 1.45, .12, '#ffffff', { seg: 18 }); p.cyl(0, .12, 0, 1.18, .85, '#ff9fc4', { seg: 18 }); p.cyl(0, .92, 0, 1.24, .16, '#fffaf0', { seg: 18 }); for (let i = 0; i < 9; i++) p.ball(sin(i * PI / 4.5) * 1.15, .9, cos(i * PI / 4.5) * 1.15, .18, '#fffaf0', { seg: 5 }); p.cyl(0, 1.06, 0, .76, .66, '#8a4b2c', { seg: 18 }); p.cyl(0, 1.68, 0, .82, .14, '#fffaf0', { seg: 18 }); for (let i = 0; i < 5; i++) p.ball(sin(i * PI / 2.5 + .5) * .56, 1.92, cos(i * PI / 2.5 + .5) * .56, .16, RED, { seg: 6 }); p.cyl(0, 1.8, 0, .09, .5, '#4db8f0', { seg: 7 }); p.ball(0, 2.42, 0, .13, '#ffb52e', { seg: 7, sy: 1.6 }); } },
    rain: { f: [2.28, .74, .3, .15], draw(p) { for (const [x, y, r] of [[0, 2.35, .8], [-.78, 2.15, .58], [.8, 2.18, .6], [-.35, 2.75, .52], [.42, 2.8, .48]]) p.ball(x, y, 0, r, '#b9c8de', { seg: 9, sz: .85, flat: 1 }); p.cyl(0, .02, 0, 1.25, .05, '#5fb4f7', { seg: 20, flat: 1 }); },
      parts: [{ at: [0, 0, 0], draw: q => { for (let i = 0; i < 10; i++) { const x = -.98 + (i % 4) * .65, y = .5 + (i >> 2) * .4 + (i % 2) * .2; q.ball(x, y, ((i * 7) % 3 - 1) * .3, .1, '#2f8ff0', { seg: 5, sy: 1.25 }); q.cone(x, y + .06, ((i * 7) % 3 - 1) * .3, .08, .24, '#2f8ff0', { seg: 5 }); } }, tick: (g, t) => { g.position.y = -((t * 1.1) % .4); } }] },
    pig: { f: [1.45, .84, .32, .13, 0, .5], draw(p) { const c = '#ffabc0', k = '#ff86a4'; p.ball(0, 1.12, 0, 1, c, { seg: 15 }); p.ball(0, 1.22, .92, .32, k, { seg: 8, sy: .78, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .11, 1.24, 1.1, .055, '#a8435f', { seg: 5 }); p.cone(s * .52, 1.86, .1, .27, .45, k, { seg: 5, rz: -s * .45 }); blush(p, s * .66, 1.2, .72, .16); p.cyl(s * .42, 0, .25, .18, .32, k, { seg: 8 }); p.ball(s * .98, 1, .3, .2, c, { seg: 6, sy: 1.3 }); } for (let i = 0; i < 4; i++) p.ball(sin(i * 1.4) * .13, 1.2 + i * .05, -1.02 - i * .05, .07, k, { seg: 5 }); } },
  };
  const note = (p, c) => { p.ball(0, 0, 0, .42, c, { seg: 7, sy: .75, rz: .35, flat: 1 }); p.box(.34, .05, 0, .13, 1.5, .13, c, { flat: 1 }); p.box(.56, 1.25, 0, .5, .28, .13, c, { rz: -.6, flat: 1 }); };
  const DO = [523, 587, 659, 698, 784, 880, 988];

  C.mission({ id: 'c_be_rhyme', kid: 'bean', area: 'phonics', skill: 'ph.be_van', thay: 'be_rhyme', title: 'Đoàn hát cùng vần', icon: '🎩', giver: 'nmusic', levels: 3, total: [3, 3, 3],
    story: h => `${h} ơi, con làm trưởng đoàn, tìm bạn hát cùng vần nhé?`, end: END,
    steps: async (m, lv) => {
      const H = window.THREE, P = C.player, W = C.W, M = C.blocks.music, B = G.BK, fast = C.auto && C.auto !== 'walk'; let dead = false; m.clean(() => { dead = true; });
      const at = (x, z, b = M) => ({ x: b.x + x, z: b.z + z }), view = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), bum = (x, z, b) => { C.pal.spot = at(x, z, b); }, go = (x, z) => { const a = at(x, z); if (fast) { C.tp(a.x, a.z); return m.nap(20); } return m.walk(a.x, a.z); };
      const later = (ms, f) => setTimeout(() => { if (!dead && C.on) f(); }, ms), toot = (f, d = .3, v = .24) => { if (B) { B.note(f, d, 'triangle', v); B.note(f * 2, d * .7, 'sine', v * .3); } };
      // hai từ cùng vần thì câu nhạc kết thúc giống nhau
      const tune = (a, end = 784) => { toot(a, .2); later(200, () => toot(end, .5)); };

      // ---- diễn viên: ca sĩ và bạn diễn. tick lo chỗ đứng, nhún nhảy, chớp miệng
      const cast = [], line = [], trail = [];
      const bit = f => { const p = new C.Paint(); f(p); return p.mesh(); };
      const act = (k, x, z, o = {}) => {
        const d = D[k], r = { k, x, z, y: o.y || 0, yaw: 0, up: 0, s: o.s || 1, show: o.hide ? 0 : 1, k0: 0, read: 0, happy: false, sing: false, awake: !!R[k] || k === 'pig' || k === 'teddy' || k === 'frog', at: null, tilt: 0, seed: cast.length * .7 };
        const g = r.g = new H.Group(), lip = bit(p => p.ball(0, 0, 0, .17, '#8a2f45', { seg: 7, sz: .45, flat: 1 }));
        if (d.v) { r.v = C.villager(d.v); r.v.g.scale.multiplyScalar(1.12); g.add(r.v.g); lip.position.set(0, .27, .63); r.v.J.head.add(lip); } else {
          const p = new C.Paint(), f = d.f; d.draw(p); (d.parts || []).forEach(a => p.part(...a.at, a.draw, a.tick)); g.add(p.mesh()); r.parts = p.parts;
          const [y, z1, dx, er, x0 = 0, low = .38, lz = .03] = f; r.eyes = bit(q => { for (const s of [-1, 1]) { q.ball(s * dx, 0, 0, er * 1.25, '#ffffff', { seg: 7, sz: .5, sy: 1.15, flat: 1 }); q.ball(s * dx, 0, er * .45, er * .82, INK, { seg: 6, sz: .5, flat: 1 }); q.ball(s * dx + er * .3, er * .35, er * .85, er * .28, '#ffffff', { seg: 4, flat: 1 }); } }); r.eyes.position.set(x0, y, z1); g.add(r.eyes); lip.position.set(x0, y - low, z1 + lz); g.add(lip); }
        r.lip = lip; g.scale.setScalar(.001); C.scene.add(g); cast.push(r); m.clean(() => drop(r)); return r;
      };
      const drop = r => { const i = cast.indexOf(r); if (i < 0) return; cast.splice(i, 1); C.scene.remove(r.g); C.unshadow(r.g); r.g.traverse(o => o.geometry && o.geometry.dispose()); };
      // vòng sáng dưới chân bạn đang được đọc tên
      const halo = m.prop(p => { p.ring(0, .1, 0, 1.75, .13, GOLD, { rx: PI / 2, seg: 22, flat: 1 }); for (let i = 0; i < 6; i++) p.ball(sin(i * PI / 3) * 1.75, .22, cos(i * PI / 3) * 1.75, .2, '#ffffff', { seg: 5, flat: 1 }); }, M.x, 0, M.z, { shadow: false }); let lit = null; halo.g.visible = false;
      let last = C.now; const tick = now => {
        const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || Math.hypot(P.x - t0.x, P.z - t0.z) > .3) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 140) trail.pop(); }
        for (const r of cast) {
          let run = false; const i = line.indexOf(r); if (r.show && !r.bong) { r.bong = true; C.shadow(r.g, .95); } if (!r.show && r.bong && r.k0 < .02) { r.bong = false; C.unshadow(r.g); } if (r.at && !r.free) { r.x = r.at.x; r.z = r.at.z - r.back; }
          if (i >= 0 && trail.length) { let need = (P.car ? 5 : 3.2) + i * 3, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (need <= 0) { const dx = a.x - r.x, dz = a.z - r.z, d = Math.hypot(dx, dz); run = d > .3; if (d > 25) { r.x = a.x; r.z = a.z; } else if (run) { const s = Math.min(d, Math.max(5, d * 4.5) * dt); r.x += dx / d * s; r.z += dz / d * s; r.yaw = Math.atan2(dx, dz); } } if (!run) r.yaw *= 1 - Math.min(1, dt * 4); }
          const rd = r.read > now, w = now + r.seed; r.k0 += (r.show - r.k0) * Math.min(1, dt * 9); const sc = r.s * Math.max(.001, r.k0) * (rd ? 1.12 : 1);
          const bob = r.v && !run ? 0 : run ? Math.abs(sin(w * 9)) * .7 : rd ? Math.abs(sin(now * 8)) * .6 : r.happy ? Math.abs(sin(now * 5 + (r.off || 0))) * .55 : 0;
          r.g.visible = r.k0 > .01; r.g.position.set(r.x, .14 + r.y + r.up + bob, r.z); r.g.rotation.y = r.yaw + (r.happy && !run && !r.still ? sin(now * 2.5 + r.seed) * .3 : 0); r.g.rotation.z = r.tilt + (run ? sin(w * 9) * .1 : r.shake > now ? sin(now * 30) * .13 : 0); r.g.scale.set(sc, sc * (1 + sin(w * 2.6) * .02), sc);
          if (r.v) r.v.pose(run ? 'walk' : r.happy || rd ? 'cheer' : r.anim || 'idle', w); if (r.parts) for (const a of r.parts) a.tick(a.g, w);
          if (r.eyes) r.eyes.visible = r.awake; r.lip.visible = r.awake; r.lip.scale.y = r.sing || rd ? .45 + Math.abs(sin(w * 9)) * .9 : .28;
        }
        halo.g.visible = !!lit && lit.k0 > .2; if (lit) { halo.g.position.set(lit.x, .16 + lit.y, lit.z); halo.g.rotation.y = now * 1.4; halo.g.scale.setScalar(1 + sin(now * 9) * .05); }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
      const leap = (r, x, y, z, ms = 800, arc = 2.2) => { r.free = true; const i = line.indexOf(r); if (i >= 0) line.splice(i, 1); const a = r.x, b = r.y, c = r.z, w = r.yaw; return m.tween(ms, u => { r.x = a + (x - a) * u; r.y = b + (y - b) * u; r.z = c + (z - c) * u; r.up = sin(u * PI) * arc; r.yaw = w * (1 - u); }); };
      const read = async (r, s) => { lit = r; r.show = 1; G.sfx('pop'); r.read = C.now + 30; try { await m.say(s); } finally { r.read = 0; if (lit === r) lit = null; } };
      const puff = (x, y, z, n = 4) => { for (let i = 0; i < n; i++) { const o = m.prop(p => note(p, RAIN[(i * 2 + 1) % 7]), x, y, z, { shadow: false, s: .6 }), a = (i - (n - 1) / 2) * 1.5; o.move(x + a * 1.5, y + 2.4 + (i % 2) * .9, z, 1500).then(() => o.remove()).catch(() => {}); } };

      // ---- sân khấu: bục tròn, ba đèn nốt nhạc còn tối, Teddy, Heo Tròn
      const Y = 1.95; m.prop(p => { p.cyl(0, 0, 0, 2, .4, '#8a6be0', { seg: 26 }); p.cyl(0, .4, 0, 1.7, 1.42, '#ff8fb8', { seg: 26 }); p.cyl(0, 1.82, 0, 1.78, .14, '#fff3b0', { seg: 26 }); for (let i = 0; i < 9; i++) p.ball(sin(i * PI / 4.5) * 1.7, 1.1, cos(i * PI / 4.5) * 1.7, .2, GOLD, { seg: 5, flat: 1 }); }, M.x, 0, M.z - .4, { sr: 1.9 });
      const LAMP = [[-8.2, 4.2, '#ff7fb0'], [8.2, 4.2, '#4db8f0'], [0, 5.7, GOLD]], lamps = LAMP.map(([x, y], i) => m.prop(p => { if (x) p.cyl(0, -y, 0, .12, y, '#5a42a8', { seg: 7 }); note(p, '#8f8aa3'); }, M.x + x, y, M.z - 1.7, { shadow: false, s: 1 }));
      const light = async i => { const [x, y, c] = LAMP[i], o = m.prop(p => p.part(0, 0, 0, q => note(q, c), (g, t) => { g.rotation.z = sin(t * 4 + i) * .22; g.scale.setScalar(1.4 + sin(t * 8) * .06); }), M.x + x, y, M.z - 1.55, { shadow: false }); lamps[i].g.children[0].visible = true; void o; G.sfx('star'); };
      D.teddy = V('bear', { color: '#c98a52', top: '#fff3df', bottom: '#8a6be0', hat: 'top', hatColor: '#8a6be0', tie: RED });
      const teddy = act('teddy', M.x + 6.5, M.z + 1.4, { s: .82 }), pig = act('pig', M.x + 11.2, M.z - 1.6);
      const grow = async s => { const a = pig.s; toot(330, .5); await m.tween(700, u => { pig.s = a + (s - a) * u + sin(u * PI * 4) * .1 * (1 - u); }); };

      // ---- lấy ba cặp của mức này, mỗi cặp dùng một lần; vật nhiễu ưu tiên thứ chưa dùng hôm nay
      const pool = Object.keys(R).filter(k => R[k][1] <= lv), three = G.shuffle(pool.filter(k => R[k][1] === lv)).slice(0, 3), used = new Set(three.map(k => R[k][0]));
      const foil = (k, n) => { const l = G.shuffle(pool.filter(j => j !== k && !NOT[k].split(' ').includes(R[j][0]))).map(j => R[j][0]).sort((a, b) => used.has(a) - used.has(b)).slice(0, n); l.forEach(w => used.add(w)); return l; };
      const spot = r => (g => { r.at = g.parent.position; }), seat = (r, disc) => p => { if (disc) p.disc(0, 0, 1.55, disc, .1); p.part(0, 0, 0, () => {}, spot(r)); };
      // đọc tên ca sĩ rồi từng bạn khi bạn hiện ra, xong mới hỏi; hỏi lại thì đọc thêm tên các bạn còn lại
      let turn = 0;
      const asker = (k, singer, groups) => async again => {
        const my = ++turn; while (groups.some(g => g.some(r => !r.at))) await m.nap(30); const left = g => Math.min(...g.map(r => r.at.x)), l = groups.filter(g => !g.out).sort((a, b) => left(a) - left(b)), name = async g => { g.forEach(r => { r.show = 1; r.read = C.now + 30; }); try { await read(g[0], says(g[0].k)); } finally { g.forEach(r => { r.read = 0; }); } };
        if (!again) { await read(singer, hey(k)); for (const g of l) await name(g); await read(singer, askR(k)); } else { await read(singer, askR(k)); for (const g of l) { if (my !== turn) return; await name(g); } }
      };
      const wrong = (k, singer) => async o => { turn++; const g = o.g; tune(523, 784); await read(singer, hey(k)); tune(440, 370); await read(o.r, says(o.r.k)); g.forEach(r => { r.shake = C.now + .9; }); await m.say(NO); g.out = true; g.forEach(r => { r.show = 0; }); };
      // đúng cặp: vật mở mắt, hai bạn cùng nhảy, cùng hát
      const duet = async (k, singer, mates) => { for (const r of [singer, ...mates]) { r.awake = r.happy = r.sing = true; r.off = 0; } G.sfx('star'); tune(523); later(700, () => tune(659)); puff(singer.x + 1.2, singer.y + 2.6, singer.z); await m.say(both(k)); puff(singer.x + 1.2, singer.y + 2.6, singer.z); tune(587); later(600, () => tune(698)); if (lv < 2 || k === three[0]) await m.say(YES); else await m.nap(1100); await m.nap(500); for (const r of [singer, ...mates]) r.sing = false; };
      const clear = gs => { turn++; gs.flat().forEach(r => { r.show = 0; later(900, () => drop(r)); }); };

      // ===== mở màn: Heo Tròn làm mẫu
      C.freeze(true); bum(-7.6, 7.4); view(0, .8, 2, 14, .24); await Promise.all([leap(pig, M.x, Y, M.z - .4, 900, 2.6), leap(teddy, M.x + 4, 0, M.z + 1.4, 900, 1.4), go(-5.2, 6.4)]); P.yaw = 2.5;
      pig.sing = true; const grow1 = m.tween(1300, u => { pig.s = 1 + .75 * u + sin(u * PI * 5) * .1 * (1 - u); }); toot(262, .9); await Promise.all([m.say(T.big), grow1]); pig.sing = false; m.tween(600, u => { pig.s = 1.75 - .75 * u; }).catch(() => {}); toot(523, .2);
      teddy.anim = 'wave'; await m.say(T.same); teddy.anim = 'idle'; await Promise.all([leap(pig, M.x + 11.2, 0, M.z - 1.6, 900, 3), leap(teddy, M.x - 12.2, 0, M.z + 7.6, 900, 1.4)]);

      // ===== 1. trên sân nhà hát: ca sĩ lên bục, chọn bạn cùng vần
      const k1 = three[0], s1 = act(k1, M.x - 4, M.z - .4, { y: 0 }); await leap(s1, M.x, Y, M.z - .4, 700, 1.8);
      const team = (k, n, back) => [R[k][0], ...foil(k, n)].map(w => { const r = act(w, M.x, M.z, { hide: true }), g = [r]; r.back = back; return g; });
      const g1 = team(k1, lv > 1 ? 2 : 1, 2.9), opt = (g, i) => ({ ok: !i, g, r: g[0], build: seat(g[0]) });
      await m.choose({ key: k1, label: `${k1}, ${R[k1][0]} (${R[k1][3]})`, ...(lv > 1 ? { at: at(0, 9.6), shot: { ...at(0, 9.9), y: 2.2, yaw: 0, dist: 18, pitch: .5 } } : {}), options: g1.map(opt), ask: asker(k1, s1, g1), explain: wrong(k1, s1),
        after: async () => { const a = g1[0][0]; clear(g1.slice(1)); bum(-4.3, 6.8); view(0, 1.6, 2, 14.5, .27); const side = a.x < M.x ? -1 : 1; await Promise.all([go(4.1, 6.8), leap(s1, M.x - side * 1.8, 0, M.z + 2.6, 800, 1.2), leap(a, M.x + side * 1.8, 0, M.z + 2.6, 800, 2)]); P.yaw = -2.4; await duet(k1, s1, [a]); light(0); await Promise.all([leap(s1, M.x - 9.6, 0, M.z - .3, 900, 2.4), leap(a, M.x - 6.7, 0, M.z - .3, 900, 2.4), grow(1.2)]); } });

      // ===== 2. ca sĩ thứ hai: lái xe tới khu khác đón bạn; đúng bạn thì bạn nhảy lóc cóc theo xe về
      const k2 = three[1], Z = C.blocks[R[k2][2]], s2 = act(k2, M.x + 4, M.z + 1); G.sfx('pop'); line.push(s2); bum(3.2, 12); C.pal.spot = null; m.shot(null); C.freeze(false); await m.ride('buggy'); await m.go(Z.id, { icon: '🎤' });
      teddy.show = 0; line.length = 0; const g2 = team(k2, 1, 4.1); s2.s = 1.3; g2.forEach(g => { g[0].s = 1.35; }); C.freeze(true); await leap(s2, Z.x, 0, Z.z + 1, 700, 2); C.freeze(false);
      await m.choose({ key: k2, label: `${k2}, ${R[k2][0]} (${R[k2][3]})`, at: Z.id, shot: { ...at(0, 8, Z), y: 1.8, dist: 24, pitch: .46 }, options: g2.map(opt), ask: asker(k2, s2, g2), explain: wrong(k2, s2),
        after: async () => { const a = g2[0][0]; clear(g2.slice(1)); const side = a.x < Z.x ? -1 : 1; view(0, 2.4, 2, 17, .3, Z); await Promise.all([leap(s2, Z.x - side * 1.7, 0, Z.z + 1, 700, 1.2), leap(a, Z.x + side * 1.4, 0, Z.z + 1, 800, 2)]); await duet(k2, s2, [a]); s2.s = a.s = 1; line.push(s2, a); } });
      await m.go('music', { icon: '🎵' }); C.freeze(true); const jeep = P.car; m.unride(); view(1, 3, 2.2, 20, .42); bum(6.2, 9); const near = go(-2.4, 8.4); near.catch(() => {});
      if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (M.x + 13 - a) * u; jeep.z = b + (M.z + 21 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); }
      light(1); const a2 = g2[0][0]; await Promise.all([near, leap(s2, M.x + 6.2, 0, M.z - .3, 900, 2.4), leap(a2, M.x + 9, 0, M.z - .3, 900, 2.4), leap(pig, M.x + 12.2, 0, M.z - .9, 700, 1.5)]); await grow(1.4);

      // ===== 3. ca sĩ cuối muốn hai bạn múa phụ: chạy đi gom hai bạn cùng vần đang đứng lẫn trong sân
      const k3 = three[2], s3 = act(k3, M.x - 3.6, M.z + 1); await leap(s3, M.x, Y, M.z - .4, 700, 1.8);
      const f3 = foil(k3, lv > 1 ? 2 : 1), kinds = [[R[k3][0], 2], ...f3.map(w => [w, f3.length > 1 ? 1 : 2])], g3 = kinds.map(([w, n]) => Array.from({ length: n }, () => { const r = act(w, M.x, M.z, { hide: true, s: .9 }); r.back = 1.3; return r; })); let got = 0;
      const items = g3.flatMap((g, i) => g.map(r => ({ ok: !i, g, r, build: seat(r, '#fff3b0') })));
      await m.collect({ key: k3, label: `${k3}, ${R[k3][0]} (${R[k3][3]})`, at: at(0, 6.8), items, spots: [[-7.6, 5.6], [-3, 4.6], [3, 4.6], [7.4, 5.6]].map(a => at(...a)), shot: { ...at(0, 5.2), y: 2, yaw: 0, dist: 23, pitch: .5 }, ask: asker(k3, s3, g3),
        explain: async o => { await wrong(k3, s3)({ g: Object.assign([o.r], {}), r: o.r }); if (o.g.length > 1) { o.g.splice(o.g.indexOf(o.r), 1); } else o.g.out = true; await read(s3, askR(k3)); },
        found: async o => { turn++; const x = o.r.x < M.x && !o.g.left ? -1 : !o.g.right ? 1 : -1; o.g[x < 0 ? 'left' : 'right'] = true; tune(got++ ? 659 : 523); await leap(o.r, M.x + x * 3, 0, M.z + .4, 700, 2.6); o.r.awake = o.r.happy = true; },
        after: async () => { clear(g3.slice(1)); bum(8.4, 6); view(0, 1.4, 2.3, 15, .27); await go(5.2, 7); P.yaw = -2.5; await duet(k3, s3, g3[0]); light(2); } });

      // ===== kết: con ra giữa sân chỉ huy, từng cặp hát, Heo Tròn nín thở to như quả bóng rồi… phụt!
      await grow(1.6); m.shot(null); await m.go(at(0, 7), { icon: '🎵', r: 2 }); C.freeze(true); bum(3.6, 7.6); view(0, 1.6, 4, 22, .22); await go(0, 7); P.yaw = PI; P.anim = 'cheer'; m.clean(() => { P.anim = 'idle'; });
      const pairs = [[s1, g1[0][0]], [s3, ...g3[0]], [s2, a2]], all = pairs.flat(); all.forEach(r => { r.happy = r.sing = false; }); pig.still = true; teddy.show = 1; leap(teddy, M.x - 9.4, 0, M.z + 4.4, 900, 2).catch(() => {});
      const rise = leap(pig, M.x, 5.2, M.z, 2600, 0), fat = m.tween(2600, u => { pig.s = 1.6 + .9 * u; });
      for (let i = 0; i < 3; i++) { pairs[i].forEach(r => { r.happy = r.sing = true; }); tune([523, 587, 659][i]); puff(pairs[i][0].x, pairs[i][0].y + 2.6, pairs[i][0].z, 3); await m.nap(850); } await Promise.all([rise, fat]);
      teddy.happy = true; [0, 2, 4, 2, 4, 6].forEach((n, i) => later(i * 210, () => toot(DO[n], .25))); await m.nap(1300);
      // xì hơi: bay lượn khắp sân khấu, vừa bay vừa nhỏ lại, đáp xuống đầu con
      if (B) { B.noise(2.2, 900, .22); B.note(700, 2.2, 'sawtooth', .06, 180); } const x0 = pig.x, y0 = pig.y, z0 = pig.z, x1 = P.x, z1 = P.z; pig.sing = true;
      await Promise.all([m.say(T.fly), m.tween(2900, u => { const w = 1 - u; pig.x = x0 * w + x1 * u + sin(u * PI * 5) * 8 * w; pig.y = y0 * w + 2.1 * u + sin(u * PI * 6) * 1.5 * w; pig.z = z0 * w + z1 * u; pig.tilt = u * PI * 6; pig.s = 2.5 * w + .6 * u; })]);
      drop(pig); m.carry({ build: p => p.at(0, -.1, 0, 0, q => { D.pig.draw(q); const f = D.pig.f; for (const s of [-1, 1]) q.ball(s * f[2], f[0], f[1], .15, INK, { seg: 7 }); }, .62) }); G.sfx('win'); P.yaw = 0; puff(P.x, 3.4, P.z, 5); view(0, 3.4, 2.8, 17, .24); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...END, YES, NO, ...Object.keys(R).flatMap(k => [hey(k), askR(k), says(R[k][0]), both(k)])] });
})();


// Nhiệm vụ Bean: Kỹ sư dốc trượt. Ra chợ lấy bốn món đồ, đoán xem món nào lăn, món nào trượt, rồi tự bấm nút thả cho đồ chạy xuống dốc thật.
// Đoán khác kết quả không phải là sai: đồ vẫn chạy cho bé thấy, rồi đọc điều vừa thấy (cùng cách với be_roll). Cuối cùng có một quả bóng đen trắng… biết ngáy.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WOOD = '#f4c98a', WOOD2 = '#e9b56c', BROWN = '#a5683a', RED = '#ff5d5d', SUN = '#ffd23f', CREAM = '#fffaf0', LEAFS = ['#ff9f2f', '#ffc53a', '#f2643d', '#e0862b', '#ffdd6b'];
  Object.assign(G.learn.SKILLS, { 'kh.be_lantruot': 'Lăn và trượt' });

  // ---------- dốc: mặt cắt nhìn từ phía nam, x sang phải, y lên cao (tính từ mặt sân)
  const Z = .4, GY = .22, A = [-9, 4.3], B = [0, GY], LEN = Math.hypot(B[0] - A[0], A[1] - B[1]), TH = Math.atan2(A[1] - B[1], B[0] - A[0]), S0 = 1.45, GATE = 2.65, PILE = 9.1, STOP = 7.9;
  const on = (s, h = 0) => [A[0] + cos(TH) * s + sin(TH) * h, A[1] - sin(TH) * s + cos(TH) * h];           // điểm cách đỉnh s, cao hơn mặt dốc h

  // ---------- đồ thử. Món tròn vẽ quanh TÂM, bán kính R; món đáy phẳng vẽ từ mặt đáy lên, rộng w, cao h
  const lune = (p, R, cs) => cs.forEach((c, i) => p.raw(new p.T.SphereGeometry(1, 3, 12, i * 2 * PI / cs.length, 2 * PI / cs.length), 0, 0, 0, R, R, R, c));
  const arcs = (p, R, k, cs) => cs.forEach((c, i) => p.raw(new p.T.TorusGeometry(R, k, 8, 4, 2 * PI / cs.length), 0, 0, 0, 1, 1, 1, c, { rz: i * 2 * PI / cs.length }));
  const curl = (p, R, a, c, k = .13) => { const T = p.T, V = Array.from({ length: 9 }, (_, i) => { const u = i / 8, f = (u - .5) * 2.5, g = a + sin(u * PI * 2) * .55; return new T.Vector3(cos(f) * sin(g), sin(f), cos(f) * cos(g)).multiplyScalar(R); }); p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(V), 10, k, 4), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
  const D = {
    ball: { en: 'a ball', vi: 'Quả bóng', R: .9, b: p => { lune(p, .9, [RED, '#ffffff', '#3f9bff', '#ffffff', SUN, '#ffffff']); for (const s of [-1, 1]) p.ball(0, s * .84, 0, .2, '#ffffff', { seg: 8, sy: .4 }); } },
    wheel: { en: 'a wheel', vi: 'Bánh xe', R: .95, b: p => { p.cyl(0, 0, -.28, .95, .56, '#3d3850', { rx: PI / 2, seg: 24 }); p.cyl(0, 0, -.31, .66, .62, CREAM, { rx: PI / 2, seg: 20 }); for (let i = 0; i < 3; i++) p.box(-sin(i * PI / 3) * -.6, -cos(i * PI / 3) * .6, .34, .17, 1.2, .08, i ? '#ff9f2f' : RED, { rz: i * PI / 3 }); p.cyl(0, 0, .3, .22, .16, SUN, { rx: PI / 2, seg: 12 }); for (let i = 0; i < 10; i++) p.ball(cos(i * PI / 5) * .82, sin(i * PI / 5) * .82, .27, .07, '#8b86a6', { seg: 5 }); } },
    orange: { en: 'an orange', vi: 'Quả cam', R: .85, b: p => { p.ball(0, 0, 0, .85, '#ff9324', { seg: 18 }); for (let i = 0; i < 14; i++) { const y = .7 - i * .1, r = Math.sqrt(1 - y * y), a = i * 2.4; p.ball(cos(a) * r * .83, y * .83, sin(a) * r * .83, .05, '#e0750c', { seg: 5 }); } p.cyl(0, .78, 0, .07, .2, '#7a4a1a', { seg: 6 }); p.ball(.28, .84, .12, .3, '#4fb84a', { seg: 8, sy: .22, sz: .55, rz: -.35 }); } },
    melon: { en: 'a watermelon', vi: 'Quả dưa hấu', R: 1, b: p => { lune(p, 1, Array.from({ length: 12 }, (_, i) => (i % 2 ? '#1f7a34' : '#7ed35a'))); p.ball(0, .98, 0, .12, '#7a5a2a', { seg: 6 }); } },
    marble: { en: 'a marble', vi: 'Viên bi', R: .8, b: p => { p.ball(0, 0, 0, .8, '#bff0ff', { seg: 16, flat: 1 }); for (let i = 0; i < 6; i++) curl(p, .745, i * PI / 3, ['#2f7df0', '#7ddc5a', '#ff7ab0'][i % 3], .17); } },
    yarn: { en: 'a ball of yarn', vi: 'Cuộn len', R: .88, b: p => { p.ball(0, 0, 0, .82, '#a45fd6', { seg: 14 }); [[.2, .2], [-.25, .35], [1.1, 0], [1.35, .5], [1.2, -.6], [.7, 1.2], [-.7, 1.2]].forEach(([x, y], i) => p.ring(0, 0, 0, .81, .07, i % 3 ? (i % 2 ? '#8a43b8' : '#c58af0') : '#e2c0fa', { rx: x, ry: y, seg: 14 })); } },
    hoop: { en: 'a hoop', vi: 'Cái vòng', R: .98, b: p => arcs(p, .84, .14, ['#ff5fa2', '#ffe04f', '#ff5fa2', '#ffe04f', '#ff5fa2', '#ffe04f', '#ff5fa2', '#ffe04f']) },
    block: { en: 'a wooden block', vi: 'Khối gỗ', w: 1.6, h: 1.25, b: p => { p.soft(0, 0, 0, 1.6, 1.25, 1.35, '#c07a3e', { b: .1, top: '#d79453' }); for (const [y, w] of [[.28, 1.2], [.58, 1.3], [.88, 1.1]]) p.box((y * 7 % .3) - .1, y, .67, w, .06, .04, '#8d5526'); for (const r of [.42, .24]) p.ring(0, 1.25, 0, r, .035, '#8d5526', { rx: PI / 2, seg: 14 }); } },
    book: { en: 'a book', vi: 'Quyển sách', w: 1.8, h: .58, b: p => { p.box(0, 0, 0, 1.8, .11, 1.45, '#2f62d9'); p.box(.04, .1, 0, 1.66, .38, 1.33, '#fff8e6'); for (const y of [.2, .3, .4]) p.box(.04, y, .665, 1.6, .025, .02, '#c9bb98'); p.box(0, .47, 0, 1.8, .11, 1.45, '#4f86ff'); p.box(-.88, 0, 0, .12, .58, 1.45, '#2f62d9'); p.cyl(.05, .56, 0, .42, .05, SUN, { seg: 5, flat: 1 }); } },
    box: { en: 'a box', vi: 'Cái hộp', w: 1.6, h: 1.3, b: p => { p.box(0, 0, 0, 1.6, 1.25, 1.4, '#dfae72', { top: '#eec48e' }); p.box(0, 1.22, 0, 1.6, .06, 1.4, '#f0cb98'); p.box(0, 1.27, 0, .34, .03, 1.42, '#fff3cf'); p.box(0, .85, .7, .34, .43, .03, '#fff3cf'); for (const x of [-.55, -.35]) p.box(x, .18, .7, .09, .32, .03, BROWN); } },
    soap: { en: 'a bar of soap', vi: 'Bánh xà phòng', w: 1.7, h: .68, b: p => { p.soft(0, 0, 0, 1.7, .66, 1.15, '#7fdcc4', { b: .26 }); p.soft(0, .6, 0, 1.05, .1, .6, '#c9f7ea', { b: .05 }); [[-.5, .82, .1, .24], [-.12, 1.02, -.1, .3], [.36, .84, .15, .22], [.6, .72, -.2, .15]].forEach(([x, y, z, r]) => { p.ball(x, y, z, r, '#e6f8ff', { seg: 9, flat: 1 }); p.ball(x - r * .35, y + r * .35, z + r * .75, r * .24, '#ffffff', { seg: 5, flat: 1 }); }); } },
    ice: { en: 'an ice cube', vi: 'Viên đá lạnh', w: 1.4, h: 1.3, b: p => { p.soft(0, 0, 0, 1.4, 1.3, 1.3, '#74cdf7', { b: .16, top: '#c4ecff' }); p.box(-.42, .5, .65, .13, .55, .03, '#ffffff', { flat: 1 }); p.box(-.2, .82, .65, .12, .24, .03, '#ffffff', { flat: 1 }); p.box(.3, .25, .65, .1, .4, .03, '#d9f4ff', { rz: .7, flat: 1 }); p.cyl(0, .01, 0, 1, .02, '#d3f2ff', { seg: 14, flat: 1 }); } },
    shoe: { en: 'a shoe', vi: 'Chiếc giày', w: 1.85, h: 1.35, b: p => p.at(0, 0, 0, 0, q => { q.soft(0, 0, 0, 2.1, .3, .95, '#ffffff', { b: .12 }); q.soft(-.5, .24, 0, 1, 1.2, .85, '#ff6a4d', { b: .22 }); q.soft(.35, .24, 0, 1.25, .62, .85, '#ff6a4d', { b: .28 }); for (const x of [0, .28]) q.box(x, .84 - x * .3, 0, .1, .1, .7, '#ffffff'); q.box(-.5, .75, .42, .7, .12, .04, SUN); q.cyl(-.5, 1.4, 0, .3, .08, '#7a2b3a', { seg: 10 }); }, .88) },
    cheese: { en: 'a piece of cheese', vi: 'Miếng phô mai', w: 1.8, h: .95, b: p => { const T = p.T, s = new T.Shape([[-.9, -.65], [.9, 0], [-.9, .65]].map(a => new T.Vector2(...a))); p.raw(new T.ExtrudeGeometry(s, { depth: .95, bevelEnabled: false }), 0, 0, 0, 1, 1, 1, '#ffcf3f', { rx: -PI / 2 }); [[-.55, .55, .2], [-.05, .3, .15], [.3, .66, .12], [-.2, .74, .1]].forEach(([x, y, r]) => p.cyl(x, y, (.9 - x) * .361 - .03, r, .05, '#e09a18', { rx: PI / 2, ry: 0, rz: 0, seg: 10, flat: 1 })); [[-.55, .15, .16], [-.1, -.1, .12], [.35, .03, .08]].forEach(([x, z, r]) => p.cyl(x, .93, z, r, .035, '#eab02a', { seg: 10, flat: 1 })); } },
  };
  const KEYS = Object.keys(D), rolls = k => !!D[k].R, half = k => D[k].R || D[k].h / 2, mid = k => p => (rolls(k) ? D[k].b(p) : p.at(0, -D[k].h / 2, 0, 0, D[k].b));   // mid: vẽ quanh tâm khối
  const its = k => EN(`It's ${D[k].en}.`), told = k => [EN(rolls(k) ? 'It rolls!' : 'It slides!'), `${D[k].vi} ${rolls(k) ? 'lăn' : 'trượt'}.`];

  // vị trí khi đã đi được quãng d. Tròn: tâm chạy song song mặt dốc, quay đúng d / R. Phẳng: đáy luôn áp mặt dốc, qua chân dốc thì hai mép đáy cùng chạm
  const rollAt = (R, d) => { const tan = R * Math.tan(TH / 2), d1 = LEN - S0 - tan, [x, y] = d < d1 ? on(S0 + d, R) : [B[0] + tan + d - d1, GY + R]; return [x, y, -d / R]; };
  const slideAt = (w, d) => { const a = S0 - w / 2 + d, q = LEN - a; if (q >= w) return [...on(a + w / 2), -TH]; if (q <= 0) return [B[0] - q + w / 2, GY, 0]; const [x, y] = on(a), f = -q * cos(TH) + Math.sqrt(w * w - (q * sin(TH)) ** 2); return [(x + B[0] + f) / 2, (y + GY) / 2, -Math.asin(q * sin(TH) / w)]; };
  const sim = (R, w) => {                                                      // bảng quãng đường theo thời gian
    const T = [], h = 1 / 60; let d = 0, v = 0; const foot = LEN - S0 - (R ? 0 : w / 2), end = R ? STOP - R * .55 + LEN - S0 - 2 * R * Math.tan(TH / 2) : 99;
    for (let i = 0; i < 900; i++) { T.push(Math.min(d, end)); v += (d < foot ? (R ? 4 : 2.1) : R ? -.7 : -7.5) * h; if (v <= 0 || d >= end) break; d += v * h; }
    return { ms: T.length * h * 1000, at: t => { const f = Math.min(T.length - 1, t / h), i = Math.floor(f); return T[i] + ((T[i + 1] == null ? T[i] : T[i + 1]) - T[i]) * (f - i); } };
  };
  const flatU = e => (e < .5 ? Math.sqrt(e / 2) : 1 - Math.sqrt(Math.max(0, 1 - e) / 2));       // m.tween làm mềm hai đầu, ở đây cần thời gian đều

  // ---------- hình dựng
  const leaf = (p, x, y, z, s, i) => p.raw(new p.T.OctahedronGeometry(1, 0), x, y, z, .42 * s, .05, .24 * s, LEAFS[i % 5], { ry: i * 2.1, rx: sin(i * 3.7) * .7, rz: cos(i * 2.3) * .7, flat: 1 });
  const legs = p => { for (const x of [-8.1, -5.6, -3.2]) { const y = on((x - A[0]) / cos(TH))[1] - .3; for (const s of [-1, 1]) p.box(x, 0, s * .85, .26, y, .26, BROWN); p.box(x, y * .45, 0, .2, .2, 1.7, '#c98a4b'); } for (const s of [-1, 1]) for (const x of [-10.5, -9.2]) p.box(x, 0, s * .9, .28, 4.1, .28, BROWN); for (let i = 1; i < 7; i++) p.box(-10.68, i * .6, 0, .16, .16, 1.7, SUN); };
  const plank = p => {
    const n = 9, w = LEN / n; for (let i = 0; i < n; i++) { const [x, y] = on((i + .5) * w, -.24); p.box(x, y, 0, w - .02, .24, 2.3, i % 2 ? WOOD : WOOD2, { rz: -TH }); }
    for (const s of [-1, 1]) { const [x, y] = on(LEN / 2, -.34); p.box(x, y, s * 1.22, LEN, .44, .16, RED, { rz: -TH }); }
    p.box(-9.85, 4.06, 0, 1.75, .24, 2.45, '#ff8f5a'); for (const s of [-1, 1]) p.box(-9.85, 4.95, s * 1.1, 1.75, .13, .13, RED), p.box(-10.65, 4.3, s * 1.1, .14, .75, .14, RED);
  };
  const lane = p => { for (let i = 0; i < 8; i++) p.box(.52 + i * 1.03, 0, 0, 1.02, GY, 2.3, i % 2 ? WOOD : WOOD2); for (const s of [-1, 1]) p.box(4.15, 0, s * 1.22, 8.3, GY + .07, .16, RED); };
  const pile = p => { p.ball(0, -.1, 0, 1.75, '#e88a2c', { seg: 14, sy: .8, sz: 1.05 }); for (let i = 0; i < 74; i++) { const a = i * 2.4, u = i / 74, r = 1.85 * Math.sqrt(u); leaf(p, cos(a) * r, 1.42 * Math.sqrt(Math.max(0, 1 - u * u * .98)) - .02, sin(a) * r * 1.03, 1.15, i); } };
  const gate = p => { p.box(0, 0, 0, .2, 1.5, 2.1, '#4f7be8'); for (const y of [.35, .95]) p.box(0, y, 0, .22, .22, 2.12, '#ffffff'); p.ball(0, 1.72, 0, .34, SUN, { seg: 10 }); };
  const button = p => { p.cyl(0, .16, 0, 1.25, .2, RED, { r2: 1.12, seg: 20, top: '#ff8d84' }); p.cyl(0, .36, 0, .5, .03, '#ffffff', { seg: 3, flat: 1, ry: PI / 2 }); };
  const crate = p => { p.box(0, 0, 0, 2.3, .14, 1.7, '#c98a4b'); for (const s of [-1, 1]) for (const y of [.1, .42]) { p.box(0, y, s * .82, 2.3, .24, .1, '#e0a561'); p.box(s * 1.12, y, 0, .1, .24, 1.7, '#d3954f'); } };
  const SLOT = [[-.55, -.35], [.55, -.35], [-.5, .35], [.55, .4]], inCrate = (p, k, i) => p.at(SLOT[i][0], .16 + half(k) * .55, SLOT[i][1], 0, mid(k), .55);
  const mini = q => q.at(0, 0, -.75, 0, p => { for (const x of [-1.15, .95]) p.box(x, 0, 0, .16, 1.28 - (x + 1.4) * .4, .8, BROWN); p.box(0, .62, 0, 2.95, .16, 1.15, WOOD, { rz: -.38 }); for (const s of [-1, 1]) p.box(0, .6, s * .6, 2.95, .24, .09, RED, { rz: -.38 }); });
  const mat = c => p => { p.cyl(0, 0, 0, 1.75, .1, INK, { seg: 24, flat: 1 }); p.cyl(0, .02, 0, 1.62, .12, c, { seg: 24, flat: 1 }); };
  const flags = p => { for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, x = A[0] + 9 * u, y = 6.3 - 2.9 * u - sin(u * PI) * .8; p.raw(new p.T.ConeGeometry(.42, .85, 4), x, y, -1.3, 1, 1, .2, [RED, SUN, '#5fd0b5', '#5fb8f3', '#ff9ec4'][i % 5], { flat: 1, rx: PI }); } p.box(-9, 0, -1.3, .16, 6.7, .16, CREAM); p.box(0, 0, -1.3, .16, 3.8, .16, CREAM); for (const [x, y] of [[-9, 6.8], [0, 3.9]]) p.ball(x, y, -1.3, .24, SUN, { seg: 8 }); };
  // bạn gấu trúc: lúc cuộn tròn quay lưng lại, trông như quả bóng đen trắng; lúc ngồi dậy
  const PR = 1.15, curled = p => { p.ball(0, 0, 0, PR, '#ffffff', { seg: 18 }); p.ball(0, .1, .05, PR * 1.012, INK, { seg: 18, sy: .3 }); for (const s of [-1, 1]) { p.ball(s * .5, .96, .1, .27, INK, { seg: 9, sz: .7 }); p.ball(s * .55, -.72, .5, .4, INK, { seg: 9 }); } p.ball(0, -.45, 1.02, .24, '#ffffff', { seg: 9 }); };
  const panda = p => {
    p.ball(0, .85, 0, .92, '#ffffff', { seg: 16, sy: .95 }); p.ball(0, 1.32, 0, .8, INK, { seg: 14, sy: .42 });
    for (const s of [-1, 1]) { p.ball(s * .62, .3, .68, .38, INK, { seg: 10, sz: 1.2 }); p.ball(s * .66, .34, 1.1, .2, '#ffb3c4', { seg: 8, sz: .4 }); }
    p.part(-.75, 1.35, .1, q => { q.ball(-.3, .3, .05, .26, INK, { seg: 9, sy: 1.8, rz: .8 }); }, (g, t) => { g.rotation.z = sin(t * 11) * .4; }); p.part(.75, 1.35, .1, q => { q.ball(.3, .3, .05, .26, INK, { seg: 9, sy: 1.8, rz: -.8 }); }, (g, t) => { g.rotation.z = -sin(t * 11) * .4; });
    p.part(0, 1.7, .05, q => {
      q.ball(0, .55, 0, .86, '#ffffff', { seg: 18, sy: .92 }); for (const s of [-1, 1]) { q.ball(s * .64, 1.22, -.05, .3, INK, { seg: 9, sz: .7 }); q.ball(s * .34, .62, .68, .24, INK, { seg: 10, sy: 1.15, sz: .5, rz: s * .4 }); for (let i = -2; i < 3; i++) q.box(s * .34 + i * .055, .68 - Math.abs(i) * .045, .81, .075, .055, .04, '#ffffff', { flat: 1 }); q.ball(s * .58, .32, .62, .14, '#ff9fb2', { seg: 7, sz: .4 }); }
      q.ball(0, .42, .86, .1, INK, { seg: 8, sy: .7 }); q.ball(0, .2, .76, .2, '#c8405a', { seg: 9, sy: .75, sz: .5 }); q.ball(0, .13, .82, .11, '#ff93a8', { seg: 7, sz: .5 });
      leaf(q, 0, 1.42, .1, 1.3, 0); leaf(q, .35, 1.32, .25, 1, 2); leaf(q, -.4, 1.3, .2, 1, 1);
    }, (g, t) => { g.rotation.z = sin(t * 5.5) * .12; g.rotation.x = -.05 + sin(t * 11) * .05; });
  };
  const helmet = p => { p.ball(0, -.1, 0, .78, SUN, { seg: 16, sy: .85 }); p.cyl(0, -.12, .06, .95, .1, '#ffb800', { seg: 20 }); p.box(0, .1, 0, .22, .5, 1.3, '#ffb800'); p.cyl(0, .2, .68, .3, .1, '#ffffff', { rx: PI / 2, seg: 14 }); p.cyl(0, .2, .76, .2, .06, RED, { rx: PI / 2, seg: 5 }); };

  const T = {
    ask: EN('Roll or slide?'), roll: EN('Roll!'), slide: EN('Slide!'), go: EN('Let it go!'), look: EN('Look!'), hello: 'Mình thả đồ xuống dốc nhé. Con đoán xem lăn hay trượt.',
    fetch: 'Con ra chợ lấy đồ về thử dốc nhé.', more: 'Ơ kìa! Còn một quả bóng nữa!', panda: 'Khì khì! Tớ là Gấu Trúc. Lăn vui quá!',
  };

  C.mission({ id: 'c_be_roll', thay: 'be_roll', kid: 'bean', area: 'kh', skill: 'kh.be_lantruot', title: 'Kỹ sư dốc trượt', icon: '🛝', giver: 'npark', levels: 1, total: 4,
    story: h => [`${h} ơi, con làm kỹ sư dốc trượt nhé!`, T.fetch], end: 'Tròn thì lăn, phẳng thì trượt. Bean giỏi quá!',
    steps: async m => {
      const P = C.player, F = C.blocks.park, K = C.blocks.market, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z }), put = (f, x, y, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, y, q.z, o); };
      const bot = () => C.auto && C.auto !== 'walk', stand = async (x, z) => { const q = at(x, z); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, cam = (x, z, dist, pitch = .4, y = 1.9, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
      const set = (r, x, y, rz, z = Z) => { r.g.position.set(F.x + x, y + .14, F.z + z); r.g.rotation.z = rz; };
      const hop = (r, x, y, z, ms, arc, s) => { const g = r.g, a = g.position.clone(), s0 = g.scale.x, r0 = g.rotation.z, q = at(x, z), rz = r.rz || 0; return m.tween(ms, u => { g.position.set(a.x + (q.x - a.x) * u, a.y + (y + .14 - a.y) * u + sin(u * PI) * arc, a.z + (q.z - a.z) * u); g.scale.setScalar(s0 + (s - s0) * u); g.rotation.z = r0 + (rz - r0) * u; }); };
      m.unride(); m.clean(() => { P.anim = 'idle'; });

      // bụi lá tung lên
      const burst = async (x, n, pow = 1) => { hiss(.35, 1500, .2); const q = at(x, Z), L = Array.from({ length: n }, (_, i) => ({ r: m.prop(p => leaf(p, 0, 0, 0, 1, i), q.x, .8, q.z, { shadow: false }), a: i * 2.4, v: (1.6 + (i % 4) * .7) * pow, h: (2 + (i % 5) * .6) * pow })); await m.tween(1300, u => L.forEach(({ r, a, v, h }, i) => { r.g.position.set(q.x + cos(a) * v * u, .9 + sin(u * PI) * h * (1 - u * .3) - u * .7, q.z + sin(a) * v * u * .8); r.g.rotation.set(u * 7 + i, u * 5, u * 6); })); L.forEach(l => l.r.remove()); };
      // cử động chung: đồ mẫu chạy trên hai dốc nhỏ, quả bóng biết ngáy, đồ nhún nhảy
      const demo = [], dance = [], snore = { r: null, n: 0 };
      const tick = t => {
        for (const d of demo) { const w = t % 2.1, u = Math.min(1, Math.max(0, (w - .25) / 1.35)), e = u * u * (2 - u) , x = -1.05 + 2.05 * e, h = (d.roll ? d.big : d.low) * .5, k = Math.min(1, w * 6, (2.1 - w) * 6); const S = d.s.pad.g.scale.x; d.r.g.position.set(d.s.x + (x * cos(.38) + h * sin(.38)) * S, d.s.pad.g.position.y + (.88 - x * sin(.38) + h * cos(.38)) * S, d.s.z - .75 * S); d.r.g.rotation.z = d.roll ? -e * 2 * PI : -.38; d.r.g.scale.setScalar(.5 * Math.max(.01, k) * S); }
        dance.forEach((d, i) => { d.r.g.position.y = d.y + Math.abs(sin(t * 5 + i * .8)) * .45; });
        if (snore.r) { const w = sin(t * 2.4); snore.r.g.scale.setScalar(1 + w * .045); if (w > .95 && t - snore.n > 1.5) { snore.n = t; note(95, .8, 'sawtooth', .07, 70); } }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      // đợi bé đi vào một chỗ; chạm loa thì nghe lại
      const ear = C.el.querySelector('.CT-ear'), wait = async (S, want, ask) => {
        const said = async () => { if (P.frozen) return; lock(); try { await m.say(ask); free(); } catch (e) { if (e !== 'quit') console.warn('c_be_roll', e); } };
        S.forEach(s => { s.cls('glow', true); s.armed = Math.hypot(P.x - s.x, P.z - s.z) < s.r; }); ear.hidden = false; ear.onclick = said; free();
        const s = await m.step(() => S, { bot: want, nag: () => { m.say(ask).catch(() => {}); } }); ear.hidden = true; ear.onclick = null; lock(); S.forEach(x => x.cls('glow', false)); return s;
      };

      // mở: dốc gỗ lắp từng phần
      lock(); cam(-.8, 2.2, 21); await m.nap(500);
      const drop = async (f, x, h) => { const r = put(f, x, h, Z, { shadow: false }); await hop(r, x, 0, Z, 420, 0, 1); note(150, .16, 'square', .1, 90); return r; };
      await drop(legs, 0, 7); await drop(plank, 0, 7); await drop(lane, 0, 5); await drop(pile, PILE, 6); hiss(.3, 1400, .15);
      // dốc, đống lá, thùng, hai chỗ cất đồ là vật cản thật: cần điều khiển và thú cưng phải đi vòng. Xong việc thì gỡ hẳn
      const walls = [{ x0: -10.8, x1: 8.4, z0: Z - 1.35, z1: Z + 1.35 }, { x: PILE, z: Z, r: 1.7 }, { x: 11.1, z: 4, r: 1.3 }, { x: 2.3, z: -2.6, r: 1.3 }].map(s => (s.r ? { ...at(s.x, s.z), r: s.r } : { x0: F.x + s.x0, x1: F.x + s.x1, z0: F.z + s.z0, z1: F.z + s.z1 }));
      const wall = s => { C.addSolid(s); C.unbake(); }; walls.forEach(wall); m.clean(() => { for (const l of [C.W.solids, ...C.W.hash.values()]) for (const s of walls) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } C.unbake(); });
      const [gx, gy] = on(GATE), gt = put(gate, gx, gy, Z, { shadow: false }); gt.g.rotation.z = -TH; G.sfx('star'); await m.nap(900);

      // 1. ra chợ lấy đồ, đội cả thùng trên đầu
      const some = f => G.shuffle(KEYS.filter(k => rolls(k) === f)).slice(0, 2), list = G.shuffle([...some(true), ...some(false)]), got = [];
      m.carry({ build: crate }); m.shot(null); free(); await m.go('market', { icon: '🧺' }); lock(); cam(0, 7.4, 22, .6, 1.4, K);
      let S = list.map((k, i) => { const q = at([-7.6, -2.7, 2.7, 7.6][i], [4.6, 2.6, 2.6, 4.6][i], K); return m.station({ k, build: p => p.at(0, .2 + half(k), 0, 0, mid(k)) }, q.x, q.z, i); }); G.sfx('pop'); await m.nap(500);
      while (S.length) { const s = await wait(S, l => l[0], T.fetch), k = s.o.k; got.push(k); S = S.filter(x => x !== s); s.kill(); m.carry({ build: p => { crate(p); got.forEach((j, i) => inCrate(p, j, i)); } }); G.sfx('star'); P.anim = 'cheer'; await m.say(its(k)); P.anim = 'idle'; }

      // 2. mang về công viên, đặt thùng cạnh dốc
      m.shot(null); free(); await m.go(at(-3, 8.5), { say: T.hello, icon: '🛝' }); lock(); C.pal.spot = at(-11.6, 6.6); cam(-.3, 3, 21.5, .43); await stand(0, 9.6); P.yaw = PI;
      m.carry(null); const CX = -10.2, CZ = 3.3; walls.push({ x0: F.x + CX - 1.15, x1: F.x + CX + 1.15, z0: F.z + CZ - .85, z1: F.z + CZ + .85 }); wall(walls[walls.length - 1]); put(crate, CX, 0, CZ, { sr: 1.4 }); const things = got.map((k, i) => { const r = put(mid(k), CX + SLOT[i][0], .16 + half(k) * .55, CZ + SLOT[i][1], { s: .55, shadow: false }); return { k, r }; }); G.sfx('pop');
      put(mat('#4fc65a'), 11.1, 0, 4, { shadow: false }); put(mat('#ffc08a'), 2.3, 0, -2.6, { shadow: false }); const home = { 1: [10.4, 11.9], 0: [1.45, 3.25] }, used = [0, 0];
      const open = v => { return m.tween(300, u => { gt.g.scale.y = 1 - .97 * (v ? u : 1 - u); }); };
      const press = async (say, x = -6.7, z = 4.3) => { const q = at(x, z), b = m.station({ build: button, color: SUN }, q.x, q.z, 2); if (say) await m.say(say); await wait([b], l => l[0], T.go); G.sfx('pop'); b.pad.g.scale.y = .55; await m.nap(120); await stand(x, z); P.yaw = PI * .75; return b; };
      const run = async (r, R, w) => { const q = sim(R, w), roll = !!R; let last = 0, tk = 0; cam(.6, 2.2, 19.5, .36); await Promise.all([open(true), m.tween(q.ms, u => { const t = flatU(u) * q.ms / 1000, d = q.at(t), [x, y, z] = roll ? rollAt(R, d) : slideAt(w, d); set(r, x, y, z); if (roll) { const n = Math.floor(d / (R * 1.57)); if (n > last) { last = n; note(190 + (n % 2) * 60, .08, 'sine', .22); } } else if (t - tk > .18 && u < .97) { tk = t; hiss(.2, 700, .13); } })]); };

      // 3. bốn lần: đoán, bấm nút thả, xem đồ chạy, cất đồ vào nhóm của nó
      for (let n = 0; n < things.length; n++) {
        const { k } = things[n], o = D[k], isRoll = rolls(k); let { r } = things[n]; m.track({ key: k, label: `${o.en} (${isRoll ? 'lăn' : 'trượt'})` });
        if (n) { cam(-.3, 3, 21.5, .43); await Promise.all([stand(0, 9.6), open(false)]); P.yaw = PI; }
        // món đáy phẳng vẽ lại từ mặt đáy để trượt cho khớp mặt dốc
        const [tx, ty] = isRoll ? on(S0, o.R) : on(S0, o.h / 2); r.rz = isRoll ? 0 : -TH; await hop(r, tx, ty, Z, 800, 2.2, 1); if (!isRoll) { r.remove(); r = put(o.b, 0, 0, Z); set(r, ...slideAt(o.w, 0)); } note(140, .14, 'sine', .2, 90);
        const pads = [[true, -3.7, '#8be36a'], [false, 3.7, '#ffae5e']].map(([roll, x, color], i) => { const q = at(x, 6.7), s = m.station({ roll, build: mini, color }, q.x, q.z, i); demo.push({ s, roll, big: o.R || Math.hypot(o.w, o.h) / 2 * .8, low: half(k), r: m.prop(mid(k), q.x, 1, q.z, { s: .5, shadow: false }) }); return s; }), clear = () => { demo.splice(0).forEach(d => d.r.remove()); pads.forEach(s => s.off || s.kill()); };
        G.sfx('pop'); if (!n) for (const s of pads) { s.cls('glow', true); await m.say(s.o.roll ? T.roll : T.slide); s.cls('glow', false); }
        await m.say(T.ask); const hit = pads.find(s => s.o.roll === isRoll), s = await wait(pads, l => (C.auto === 'wrong' ? l.find(x => x !== hit) : hit), [its(k), T.ask]), first = s === hit, other = pads.find(x => x !== s);
        G.sfx('tap'); m.tween(300, u => { other.pad.g.scale.setScalar(1 - u * .4); }).catch(() => {}); P.anim = 'cheer'; await m.nap(450); P.anim = 'idle';
        const b = await press(n ? null : T.go); await run(r, o.R, o.w); if (isRoll) burst(PILE - .8, 12).catch(() => {}); await m.nap(250);
        // thấy gì đọc nấy: đoán khác thì vẫn là một điều mới biết
        const bad = pads.find(x => x !== hit); demo.splice(demo.findIndex(d => d.s === bad), 1)[0].r.remove(); bad.kill(); hit.pad.g.scale.setScalar(1.12); G.sfx('star');
        if (first) { await m.say(told(k)); await m.good(); } else { await m.oops(); await m.say([T.look, ...told(k)]); await m.play('cheer', 700); }
        m.score(first); clear(); b.kill(); r.rz = 0; const i = isRoll ? 1 : 0, y = .16 + (isRoll ? o.R * .72 : 0); await hop(r, home[i][used[i]++], y, isRoll ? (used[1] > 1 ? 3.6 : 4.4) : -2.6, 600, 2, .72); dance.push({ r, y: y + .14 }); G.sfx('pop'); await m.nap(200);
      }

      // 4. quả bóng đen trắng biết ngáy
      cam(-3.4, 2.2, 17); await open(false); await stand(-3.4, 6.4); P.yaw = -PI * .8; const bl = put(curled, -9.6, 9, Z, { sr: 1.2 }); bl.g.rotation.z = 0; const [bx, by] = on(S0, PR); await hop(bl, bx, by, Z, 700, 0, 1); note(120, .2, 'sine', .3, 70); snore.r = bl;
      const zz = m.label('<div style="font-size:54px;font-weight:900;color:#5b7fe6;text-shadow:0 0 6px #fff,0 0 6px #fff">Z z z</div>', () => ({ x: F.x + bx + 1.3, y: by + 1.9, z: F.z + Z }), { far: 200 });
      await press(T.more).then(b => { b.kill(); }); snore.r = null; bl.g.scale.setScalar(1); zz.remove(); await run(bl, PR); bl.remove(); burst(PILE - .5, 22, 1.4).catch(() => {}); note(90, .4, 'sine', .4, 50);
      cam(5.6, 1.8, 13, .34); await m.nap(700); const pd = put(panda, PILE - 1.2, -1.4, Z + .5, { ry: -.25, sr: 1.4 }); await hop(pd, 6.4, .02, 3, 600, 1.7, 1); [0, 130, 260, 390, 520].forEach((ms, i) => setTimeout(() => { if (C.on) note(i % 2 ? 620 : 760, .1, 'triangle', .16, 520); }, ms)); const noi = m.say(T.panda, 'gautruc'), mat3 = C.el.querySelector('.CT-say b'); if (mat3) mat3.textContent = '🐼'; await noi;

      // 5. gấu trúc cuộn tròn đợi trên đỉnh, bé tự bấm nút lần nữa: bé trượt, gấu trúc lăn
      cam(-.2, 2.4, 20.5, .38); const w = .9, hero = C.hero.a.root, bd = { y: 0, rz: 0, on: false }, ride = () => { if (!bd.on) return; hero.position.y = bd.y + .14; hero.rotation.z = 0; }; C.W.ticks.add(ride); m.clean(() => C.W.ticks.delete(ride));
      pd.remove(); const ball = put(curled, 6.4, 1.2, 3, { sr: 1.2 }); G.sfx('pop'); await hop(ball, A[0] - .7, A[1] + PR, Z, 900, 3, 1); (await press(null, -3.2, 5.6)).kill();
      const from = { x: P.x, z: P.z }, top = slideAt(w, 0), q0 = at(top[0], Z); P.yaw = PI / 2; bd.on = true; await m.tween(900, u => { P.x = from.x + (q0.x - from.x) * u; P.z = from.z + (q0.z - from.z) * u; bd.y = top[1] * u + sin(u * PI) * 2.2; }); P.anim = 'sit'; await m.nap(350);
      const qs = sim(1, 0); await m.tween(qs.ms, u => { if (!C.busy) return; const t = flatU(u) * qs.ms / 1000, d = qs.at(t), [x, y] = slideAt(w, Math.min(d, LEN + STOP - S0 - 1)); P.x = F.x + x; P.z = F.z + Z; P.yaw = PI / 2; bd.y = y; const e = qs.at(Math.max(0, t - 1)); set(ball, ...(e > 0 ? rollAt(PR, e) : [on(S0, PR)[0] - 2.2 * (1 - Math.min(1, t)), on(S0, PR)[1] + .9 * (1 - Math.min(1, t)), 0])); });
      burst(PILE - .5, 24, 1.5).catch(() => {}); P.anim = 'cheer'; bd.on = false; ball.remove(); { const e = at(2.2, 5.2); C.tp(e.x, e.z); } P.yaw = 0; C.pal.yaw = 0; const pd2 = put(panda, 5.6, 0, 4.6, { ry: -.2, sr: 1.4 }); dance.push({ r: pd2, y: .14 });
      const fl = put(flags, 0, 7, Z, { shadow: false }); C.pal.x = F.x - .7; C.pal.z = F.z + 5.4; C.pal.spot = at(-.7, 5.4); cam(1, 3, 19.5, .38); m.carry({ build: helmet }); await hop(fl, 0, 0, Z, 500, 0, 1); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(1200);
    },
    lines: () => [...Object.values(T), ...KEYS.flatMap(k => [its(k), ...told(k)])] });
})();

