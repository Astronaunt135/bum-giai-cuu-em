// Khu Trạm Cứu Hỏa: tháp chuông đội mũ lính cứu hoả khổng lồ, ba cửa cuốn đỏ, xe thang đang đón chú mèo trên cây
(function () {
  const C = G.CITY, PI = Math.PI, RED = '#e8392f', CREAM = '#fff3dc', GOLD = '#ffc93d', INK = '#2b2140', STEEL = '#c7d2e0';
  const geo = {}, make = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dome = () => make('dome', T => new T.SphereGeometry(1, 20, 7, 0, PI * 2, 0, PI / 2));
  const cap = () => make('cap', T => new T.SphereGeometry(1, 8, 5, 0, PI * 2, 0, PI / 2)), plate = () => make('plate', T => new T.CylinderGeometry(1, 1, 1, 24));
  const dots = () => make('dots', T => new T.SphereGeometry(1, 6, 3)), dot = (p, x, y, z, r, c) => p.raw(dots(), x, y, z, r, r, r, c);           // chấm tròn bé, rẻ
  const cut = (T, s) => new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 });
  // mặt phẳng rẻ cho vạch sơn, hoa văn: quad quay mặt nam (đáy ở y), round là hình tròn; paint, pool nằm trên nền
  const quad = (p, x, y, z, w, h, c, o) => p.raw(make('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const round = (p, x, y, z, r, c, o) => p.raw(make('round', T => new T.CircleGeometry(1, 28)), x, y, z, r, r, 1, c, { flat: 1, ...o });
  const paint = (p, x, z, w, d, c, y) => quad(p, x, y, z + d / 2, w, d, c, { rx: -PI / 2 }), pool = (p, x, z, r, c, y) => round(p, x, y, z, r, c, { rx: -PI / 2 });
  // ngọn lửa (cũng là giọt nước khi tô xanh), và huy hiệu hình khiên: cao 1, tâm ở giữa đáy
  const drop = () => make('drop', T => { const s = new T.Shape(); s.moveTo(0, 1); s.bezierCurveTo(.08, .72, .4, .6, .38, .33); s.bezierCurveTo(.36, .1, .18, 0, 0, 0); s.bezierCurveTo(-.18, 0, -.36, .1, -.38, .33); s.bezierCurveTo(-.4, .6, -.08, .72, 0, 1); return new T.ShapeGeometry(s, 5); });
  const shield = () => make('shield', T => { const s = new T.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.3, .12, .46, .35, .44, .9); s.lineTo(.2, .88); s.lineTo(0, 1); s.lineTo(-.2, .88); s.lineTo(-.44, .9); s.bezierCurveTo(-.46, .35, -.3, .12, 0, 0); return cut(T, s); });
  const flame = (p, x, y, z, s, o) => { p.raw(drop(), x, y, z, s, s, .1, '#ff7a2f', { flat: 1, ...o }); p.raw(drop(), x, y + s * .06, z + .06, s * .6, s * .6, .1, '#ffe066', { flat: 1, ...o }); };

  // xe thang: đầu xe hướng +z, dài 7
  const truck = p => {
    p.box(0, .5, 0, 2.5, .35, 6.7, '#4b5568');
    p.soft(0, .7, 2.15, 2.8, 2.45, 2.5, RED, { b: .3 }); p.soft(0, .7, -1.3, 2.8, 1.95, 4.5, RED, { b: .16 }); p.box(0, 1.2, 0, 2.86, .24, 6.6, '#ffffff');
    p.box(0, 1.8, 3.36, 2.3, 1.0, .1, '#a9e4ff', { top: '#e6f9ff' }); p.box(0, 1.8, 3.4, .08, 1, .06, RED);                                            // kính lái
    p.box(0, .95, 3.42, 1.2, .42, .08, '#3b4256'); for (let i = 0; i < 4; i++) p.box(-.42 + i * .28, .97, 3.46, .08, .38, .06, STEEL);
    p.box(0, .42, 3.5, 2.9, .42, .4, '#ffffff'); for (let i = 0; i < 5; i++) quad(p, -1.1 + i * .55, .5, 3.71, .26, .26, RED, { rz: .4 });
    for (const s of [-1, 1]) {
      p.ball(s * .98, 1.16, 3.4, .27, '#fff6c4', { seg: 8 }); p.cyl(s * .98, 1.16, 3.36, .35, .1, STEEL, { seg: 12, rx: PI / 2 });
      p.box(s * 1.38, 1.75, 2.3, .1, .95, 1.25, '#a9e4ff', { top: '#e6f9ff' }); p.box(s * 1.4, 1.35, 1.75, .08, .1, .3, GOLD); p.box(s * 1.62, 1.8, 3.1, .22, .5, .12, INK);
      for (const z of [2.15, -1, -2.55]) p.at(s * 1.06, .66, z, s * PI / 2, q => { q.cyl(0, 0, 0, .66, .42, '#38405a', { seg: 12, rx: PI / 2 }); q.raw(make('hub', T => new T.CircleGeometry(1, 10)), 0, 0, .43, .38, .38, 1, '#ffffff', { flat: 1 }); dot(q, 0, 0, .46, .15, GOLD); });
      p.at(s * 1.41, 0, 0, s * PI / 2, q => {                                                                                                        // hông xe: ngăn tủ, cuộn vòi, số 114
        if (s < 0) return; const m = 1;
        for (const x of [2.72]) { q.box(m * x, 1.52, 0, 1.15, .95, .08, STEEL); for (let i = 0; i < 4; i++) quad(q, m * x, 1.6 + i * .22, .06, 1.05, .07, '#8795ab'); q.box(m * x, 1.55, .06, .3, .07, .08, INK); }
        q.cyl(m * 1.55, 2, 0, .5, .1, '#8b1f24', { seg: 13, rx: PI / 2 }); for (const r of [.42, .27]) q.ring(m * 1.55, 2, .14, r, .08, GOLD, { seg: 10 }); dot(q, m * 1.55, 2, .14, .13, '#ffffff');
        q.sign(.22, 1.5, .1, '114', { w: 1.65, h: .95, bg: '#ffffff', fg: '#d92b2b', board: false });
      });
      p.box(s * 1.25, 2.65, -1.4, .08, .3, 4, STEEL);
    }
    p.box(0, 3.12, 2.3, 1.9, .14, .5, '#4b5568'); for (const [x, c] of [[-.6, '#3fa9f5'], [.6, '#ff5d5d']]) p.cyl(x, 3.24, 2.3, .26, .4, c, { seg: 10, top: '#ffffff' }); p.cone(0, 3.4, 2.15, .24, .5, GOLD, { seg: 10, rx: -PI / 2 });
    p.cyl(0, 2.6, -2, .95, .3, '#4b5568', { seg: 12 }); p.cyl(0, 2.85, -2, .7, .28, GOLD, { seg: 12 });
    p.solid(0, 0, 2.9, 7.2);
  };

  const TRANH = '<svg viewBox="0 0 250 100"><rect width="250" height="100" fill="#bfe8ff"/><circle cx="224" cy="22" r="12" fill="#ffd23f"/><path d="M0 82q60-14 125-4t125-4v26H0z" fill="#8edb78"/><path d="M118 40Q160 2 198 44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M118 40Q160 2 198 44" fill="none" stroke="#5fc9f3" stroke-width="5" stroke-linecap="round"/><path d="M196 86c-16-4-15-22-3-36 1 7 4 9 6 9 1-8 3-12 7-16 1 12 14 18 11 32-1 7-9 13-21 11z" fill="#ff7a2f"/><path d="M200 85c-8-3-7-12 0-20 1 7 9 9 7 15-1 4-4 6-7 5z" fill="#ffe066"/><path d="M52 40L112 34v7L52 48z" fill="#ffc93d"/><rect x="22" y="46" width="92" height="32" rx="6" fill="#e8392f"/><path d="M92 28h14q8 0 10 10l3 12v28H92z" fill="#e8392f"/><path d="M97 34h9q4 0 5 6l2 9H97z" fill="#e6f9ff"/><rect x="22" y="60" width="97" height="5" fill="#fff"/><g fill="#2b2140"><circle cx="42" cy="80" r="10"/><circle cx="100" cy="80" r="10"/></g><g fill="#ffc93d"><circle cx="42" cy="80" r="4"/><circle cx="100" cy="80" r="4"/></g></svg>';
  // hàng cửa cuốn: khung kem, số trên đầu
  const bay = (p, x, z, n) => {
    p.box(x, 0, z, 5, 5.1, .3, '#ffffff'); p.box(x, 0, z + .08, 4.4, 4.6, .3, '#4a3a5e', { top: '#33284a' });
    p.cyl(x, 5.12, z + .1, .62, .35, GOLD, { seg: 14, rx: PI / 2 }); p.sign(x, 4.68, z + .5, String(n), { w: .9, h: .9, bg: 'none', fg: INK, board: false });
  };
  const shutter = (p, x, y, z, w, h) => { const n = Math.round(h / .46); p.box(x, y, z, w, h, .1, RED); for (let i = 0; i < n; i++) quad(p, x, y + .05 + i * h / n, z + .06, w, h / n * .6, '#ff6a55'); p.box(x, y, z + .1, w, .2, .16, GOLD); };

  C.block({ id: 'fire', at: [0, 3], name: 'Trạm Cứu Hỏa', icon: '🚒', ground: '#a9dd8a', high: 18.5,
    build(p) {
      const F = -8.5, X = 1.7, TX = -10.6, TZ = -11;                                             // mặt tiền nhà, tâm nhà, tâm tháp
      // sân: nền gạch ấm, vạch sơn, huy hiệu ngọn lửa
      p.slab(0, 7.7, 22.8, 15.8, '#ffffff', .05); p.slab(0, 7.7, 22.2, 15.2, '#f6d5ad', .08); p.slab(X, -4.2, 18.4, 8.4, '#e9dcc9', .07);
      p.slab(0, .5, 22, .55, '#ffffff', .1); for (let i = 0; i < 10; i++) paint(p, -10.45 + i * 2.2, .5, 1.1, .55, '#ff6b57', .12);
      pool(p, 0, 8, 3.9, '#ffffff', .11); pool(p, 0, 8, 3.6, '#ffc27a', .13); p.raw(drop(), 0, .14, 10.9, 5.4, 5.4, .02, '#ff9a5c', { rx: -PI / 2, flat: 1 }); p.raw(drop(), 0, .17, 10.5, 3.2, 3.2, .02, '#ffe08a', { rx: -PI / 2, flat: 1 });
      for (const x of [-4.1, 1.7, 7.5]) for (const s of [-1, 1]) paint(p, x + s * 2.3, -4.6, .22, 7, GOLD, .1);

      // nhà để xe: tầng dưới màu kem, tầng trên gạch đỏ
      p.box(X, 0, -12, 18.2, .4, 7.5, '#cfc6b8'); p.box(X, 0, -12, 17.8, 5.6, 7, CREAM, { solid: true }); p.box(X, 5.6, -12, 17.8, 3.6, 7, '#e2604c'); p.box(X, 5.5, -12, 18.2, .35, 7.4, '#ffffff');
      p.box(X, 9.2, -12, 18.4, .55, 7.6, '#ffffff'); p.box(X, 9.3, -12, 17.4, .5, 6.6, '#d9cbb8');
      for (let i = 0; i < 14; i++) quad(p, -6.4 + ((i * 47) % 160) / 10, 6.15 + ((i * 5) % 7) * .42, F + .02, .75, .26, i % 2 ? '#f07a62' : '#cf4f3e');
      [-4.1, 1.7, 7.5].forEach((x, i) => bay(p, x, F + .05, i + 1));
      // cửa 1 lên xuống, bên trong treo áo mũ và cột trượt; cửa 2 đóng; cửa 3 mở vì xe vừa ra
      for (let i = 0; i < 3; i++) p.at(-5.4 + i * 1.15, 0, F + .42, 0, q => { q.box(0, 1.35, .05, .8, 1.35, .24, '#ffb52e'); q.box(0, 1.7, .1, .84, .16, .2, '#fffbe0'); q.box(0, 2.1, .1, .84, .1, .2, '#ff7a2f'); q.raw(cap(), 0, 3.02, .1, .34, .36, .26, RED); q.box(0, 2.98, .1, .84, .07, .3, '#c92a24'); for (const s of [-1, 1]) q.box(s * .2, .12, .08, .3, .62, .3, GOLD); });
      p.cyl(-2.3, .1, F + .55, .1, 4.4, GOLD, { seg: 8 });
      p.part(-4.1, 4.65, F + .82, q => shutter(q, 0, -4.4, 0, 4.4, 4.4), (g, t) => { g.scale.y = .5 + .46 * Math.sin(t * .5 - .9); });
      shutter(p, 1.7, .1, F + .36, 4.4, 4.5); for (const x of [.8, 1.7, 2.6]) quad(p, x, 2.9, F + .44, .7, .5, '#d3f2ff');
      shutter(p, 7.5, 3.9, F + .36, 4.4, .75);
      p.sign(X, 6.35, F + .3, 'Trạm Cứu Hỏa', { w: 8.6, h: 1.9, bg: GOLD, fg: '#a81f22', frame: '#ffffff' });
      for (const s of [-1, 1]) p.window(X + s * 6.7, 6.55, F + .04, 2.1, 1.7);
      for (const s of [-1, 1]) { p.box(X + s * 6.7, 6.1, F + .3, 2.6, .34, .5, '#ffffff'); for (let i = 0; i < 4; i++) dot(p, X + s * 6.7 - .9 + i * .6, 6.55, F + .35, .27, ['#ffd23f', '#ff7aa2', '#ffffff', '#ff9f43'][i]); }
      // mặt sau và hông nhà: biển tên, tranh xe cứu hoả phun nước, cửa sổ
      p.sign(X, 6.4, -15.62, 'Trạm Cứu Hỏa', { w: 8.6, h: 1.9, bg: GOLD, fg: '#a81f22', frame: '#ffffff', ry: PI }); for (const s of [-1, 1]) { p.window(X + s * 6.7, 6.55, -15.53, 2.1, 1.7, PI); p.window(X + s * 6.9, 1.7, -15.53, 2, 2.2, PI); }
      p.sign(X, 1.1, -15.56, TRANH, { w: 9, h: 3.6, ry: PI }); p.box(X, .75, -15.6, 9.4, .3, .3, RED); p.box(X, 4.72, -15.6, 9.4, .25, .3, RED);
      p.window(X + 8.93, 6.5, -12, 2.4, 1.7, PI / 2); p.window(X + 8.93, 1.8, -12, 2.4, 2.1, PI / 2);
      p.sign(TX, 5.95, TZ - 2.85, '114', { w: 2.9, h: 1.4, bg: '#ffffff', fg: '#d92b2b', frame: GOLD, ry: PI }); p.window(TX, 7.75, TZ - 2.74, 1.4, 1.45, PI); p.window(TX, 1.8, TZ - 2.74, 1.6, 2, PI);
      // trên mái: còi báo và bồn nước
      p.cyl(8, 9.7, -12.6, 1.5, 1.9, '#5fb8ee', { seg: 12, open: 1 }); for (const y of [10.1, 11.1]) p.cyl(8, y, -12.6, 1.56, .16, '#ffffff', { seg: 12 }); p.cone(8, 11.6, -12.6, 1.8, 1, RED, { seg: 12 }); p.raw(drop(), 8, 10.27, -11, .95, .8, 1, '#ffffff', { flat: 1 });
      p.cyl(-3.4, 9.7, -11, .2, 1.1, '#4b5568', { seg: 8 }); for (const s of [-1, 1]) p.cyl(-3.4, 10.9, -11, .18, 1.1, GOLD, { seg: 12, r2: .55, rz: s * PI / 2 });

      // tháp chuông đội mũ
      p.box(TX, 0, TZ, 6.1, .5, 6.1, '#cfc6b8'); p.box(TX, 0, TZ, 5.4, 9.7, 5.4, '#e2604c', { solid: true, top: '#f07a5c' });
      for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const w = i % 2 ? .6 : 1, d = i % 2 ? 1 : .6; p.box(TX + s * (2.8 - w / 2), .5 + i * 1.34, TZ + 2.8 - d / 2, w, .67, d, CREAM); }
      for (const i of [0, 1, 4, 5, 6, 7]) quad(p, TX - 1.3 + ((i * 7) % 5) * .65, 3.6 + i * .8, TZ + 2.72, .7, .26, i % 2 ? '#f5907a' : '#cf4f3e');
      p.box(TX, 5.2, TZ, 5.7, .3, 5.7, '#ffffff');
      p.box(TX, .1, TZ + 2.72, 2.5, 3.1, .2, '#ffffff'); p.cyl(TX, 3.2, TZ + 2.72, 1.25, .2, '#ffffff', { seg: 16, rx: PI / 2 }); p.box(TX, .1, TZ + 2.8, 2, 3.1, .2, '#3f7fc4'); round(p, TX, 3.2, TZ + 3.01, 1, '#bfeaff'); p.box(TX, .1, TZ + 2.95, .08, 3.1, .08, '#ffffff'); for (const s of [-1, 1]) dot(p, TX + s * .25, 1.6, TZ + 3.05, .13, GOLD); p.box(TX, 0, TZ + 3.3, 3, .22, 1.2, '#e6ddcf');
      p.sign(TX, 5.95, TZ + 2.85, '114', { w: 2.9, h: 1.4, bg: '#ffffff', fg: '#d92b2b', frame: GOLD });
      p.window(TX, 7.75, TZ + 2.74, 1.4, 1.45); p.window(TX - 2.74, 7, TZ, 1.4, 1.7, -PI / 2);
      p.box(TX, 9.6, TZ, 6.3, .5, 6.3, '#ffffff'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.cyl(TX + a * 2.5, 10.1, TZ + b * 2.5, .3, 3, CREAM, { seg: 8 });
      for (const s of [-1, 1]) { p.box(TX, 10.8, TZ + s * 2.5, 5, .16, .16, GOLD); p.box(TX + s * 2.5, 10.8, TZ, .16, .16, 5, GOLD); }
      p.box(TX, 13, TZ, 5.6, .3, 5.6, '#ffffff');
      const H = 13.4;                                                                             // mũ: vành, chóp, sống mũ, huy hiệu
      p.raw(plate(), TX, H, TZ - .3, 4.15, .3, 4.55, '#c92a24', { flat: 1 }); p.raw(dome(), TX, H + .12, TZ, 3.15, 3.3, 3.3, RED, { top: '#ff6a55' }); p.raw(make('band', T => new T.CylinderGeometry(1, 1.02, 1, 20, 1, true)), TX, H + .42, TZ, 3.24, .56, 3.39, GOLD);
      p.raw(cap(), TX, H + .1, TZ, .3, 3.66, 3.55, '#ffd95c'); for (const s of [-1, 1]) p.raw(cap(), TX, H + .1, TZ, .16, 3.44, 3.42, '#c92a24', { ry: s * PI / 3.2 });
      p.raw(shield(), TX, H + .15, TZ + 3.2, 3, 2.9, .3, GOLD, { rx: -.2, flat: 1 }); p.raw(shield(), TX, H + .4, TZ + 3.4, 2.4, 2.35, .2, '#ffffff', { rx: -.2, flat: 1 }); flame(p, TX, H + .72, TZ + 3.58, 1.55, { rx: -.2 });
      p.part(TX, 13, TZ, q => { q.cyl(0, -.5, 0, .12, .5, '#7a5236', { seg: 6 }); q.ball(0, -.62, 0, .72, GOLD, { seg: 10, sy: .6 }); q.cyl(0, -1.75, 0, 1.1, 1.15, '#ffb81f', { r2: .72, seg: 13, top: '#ffe07a' }); q.cyl(0, -2.05, 0, 1.45, .34, '#ffd95c', { r2: 1.12, seg: 13 }); q.ball(0, -2.2, 0, .32, '#8a5a34', { seg: 6 }); }, (g, t) => { g.rotation.z = Math.sin(t * 2.4) * .34; });

      // xe thang và chú mèo trên cây
      const a = -1.02, tx = 5, tz = -4.75, bx = tx - 2 * Math.sin(a), bz = tz - 2 * Math.cos(a); p.at(tx, .08, tz, a, truck);
      p.tree(14.1, -7.4, { s: 1.5 }); p.at(14, 6.05, -7, -.5, q => { const O = '#ffa94d'; q.ball(0, .42, 0, .46, O, { seg: 8, sy: .95 }); q.ball(0, .4, .24, .3, '#fff3df', { seg: 6 }); q.ball(0, 1.02, .16, .42, O, { seg: 9 }); dot(q, 0, .92, .5, .17, '#fff3df'); dot(q, 0, .98, .65, .06, '#ff7a8a'); for (const s of [-1, 1]) { q.cone(s * .25, 1.26, .12, .16, .34, O, { seg: 4, open: 1 }); dot(q, s * .16, 1.1, .54, .07, INK); } q.ball(.5, .5, -.2, .12, O, { seg: 6, sy: 3.4, rz: -.5 }); });
      p.part(bx, 3.25, bz, q => {                                                                 // thang: trục +z, có rổ cứu hộ ở đầu
        q.box(0, -.15, .2, 1.1, .5, 1.1, GOLD);
        for (const s of [-1, 1]) { q.box(s * .45, .2, 2.9, .13, .24, 5.8, '#ffffff'); q.box(s * .32, .42, 4.1, .1, .18, 4.6, GOLD); }
        for (let i = 0; i < 7; i++) q.box(0, .27, .7 + i * .75, .9, .1, .12, STEEL); for (let i = 0; i < 4; i++) q.box(0, .47, 4.1 + i * .6, .64, .1, .12, '#e59a1c');
      }, (g, t) => { g.rotation.order = 'YXZ'; g.rotation.y = 1.68 + Math.sin(t * .8) * .035; g.rotation.x = -.42 + Math.sin(t * .8 + 1) * .045; });

      // vòi nước cứu hoả phun mát, vịt con tắm trong vũng nước
      p.at(-13.6, 0, -2.4, 0, q => {
        pool(q, 0, 0, 2.3, '#8edcff', .06); pool(q, .1, .1, 1.7, '#b9ecff', .09); q.cyl(0, 0, 0, .85, .3, GOLD, { seg: 11 }); q.cyl(0, .3, 0, .6, 1.5, RED, { seg: 11 }); q.cyl(0, 1.7, 0, .74, .2, GOLD, { seg: 11 }); q.raw(cap(), 0, 1.9, 0, .6, .5, .6, RED); q.cyl(0, 2.35, 0, .16, .25, GOLD, { seg: 6 });
        for (const s of [-1, 1]) { q.cyl(s * .5, 1.2, 0, .3, .35, GOLD, { seg: 8, rz: -s * PI / 2 }); dot(q, s * .22, 1.35, .53, .11, INK); } q.cyl(0, .9, .5, .27, .3, GOLD, { seg: 8, rx: PI / 2 }); q.post(0, 0, .95);
        q.at(1.35, .1, 1.05, .5, d => { d.ball(0, .2, 0, .32, '#ffd84d', { seg: 7, sy: .75, sz: 1.25 }); d.ball(0, .58, .2, .23, '#ffd84d', { seg: 7 }); d.cone(0, .55, .38, .09, .2, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) dot(d, s * .1, .65, .39, .045, INK); });
      });
      p.part(-13.6, 2.6, -2.4, q => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const b = i * PI * .4 + j * .15, u = (j + .6) / 4, r = u * 1.75; dot(q, Math.cos(b) * r, 1.5 * (u * 2.6 - u * u * 3.4), Math.sin(b) * r, .2 - j * .012, j % 2 ? '#dff6ff' : '#8edcff'); } q.cyl(0, -.1, 0, .14, .8, '#c8f1ff', { seg: 7 }); }, (g, t) => { g.rotation.y = t * 1.1; g.scale.y = 1 + Math.sin(t * 5) * .14; });

      // nhà của chú chó cứu hoả, giá bình chữa cháy, cuộn vòi
      p.at(14.2, 0, -1.6, -.45, q => { q.box(0, 0, 0, 2.5, 1.7, 2.4, RED, { solid: true }); q.roof(0, 1.7, 0, 3.1, 1.25, 2.9, '#ffffff'); q.roof(0, 1.95, 0, 3.1, 1.2, 2.5, '#3f7fc4'); round(q, 0, .85, 1.22, .62, INK); quad(q, 0, .02, 1.23, 1.24, .85, INK); q.box(0, 1.98, 1.5, .8, .16, .08, '#fff'); for (const s of [-1, 1]) for (const y of [1.96, 2.16]) dot(q, s * .42, y, 1.52, .15, '#ffffff'); q.cyl(1.2, 0, 1.9, .42, .25, GOLD, { seg: 7, r2: .34 }); });
      p.at(-7.15, 0, -7.75, 0, q => { q.box(0, 0, -.3, .95, 2.4, .16, '#ffffff'); q.cyl(0, .35, 0, .31, 1.1, RED, { seg: 10 }); q.raw(cap(), 0, 1.45, 0, .31, .2, .31, RED); q.box(0, 1.6, 0, .14, .3, .14, INK); q.box(.12, 1.82, .05, .42, .1, .12, INK); q.box(0, .7, .27, .36, .4, .08, '#ffffff'); q.box(0, 0, 0, .95, .35, .8, '#7a5236'); q.solid(0, 0, 1, .9); });
      p.at(-13.9, 0, -6.6, .5, q => { for (let i = 0; i < 3; i++) q.ring(0, .18 + i * .27, 0, .95 - i * .1, .17, i % 2 ? '#ffe7a3' : GOLD, { rx: PI / 2, seg: 9 }); q.cyl(.1, .7, .3, .13, 1, RED, { seg: 8, r2: .2, rx: 1.1 }); q.post(0, 0, 1); });

      // hai mép sân
      for (const s of [-1, 1]) p.lamp(s * 15.6, 15.6); [[-15, 12.8, '#ff7aa2'], [-14.2, 13.7, '#ffd23f'], [-13.3, 12.9, '#ffffff'], [-14.3, 12.2, '#ff9f43']].forEach(([x, z, c]) => { p.box(x, 0, z, .08, .5, .08, '#4aa84e'); dot(p, x, .6, z, .24, c); dot(p, x, .74, z + .06, .12, c === '#ffd23f' ? '#ff9f43' : '#ffb800'); }); p.tree(-14.7, 10.3, { kind: 'pine', s: .8 }); p.tree(14.6, 8.6, { kind: 'pine', s: .9 });
      p.bench(14.4, 4.4, -PI / 2);  p.bush(12.4, -4.2, .8); 
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.at(s * 11.9, 0, 1.4 + i * 13, 0, q => { q.box(0, 0, 0, .7, .1, .7, '#3b4256'); q.cone(0, .1, 0, .3, .95, '#ff7a2f', { seg: 8, open: 1 }); q.cyl(0, .4, 0, .225, .2, '#ffffff', { seg: 8, r2: .16, open: 1 }); });
    } });
})();


// Gara Xe: cờ lê khổng lồ vặn chú ốc mặt cười trên mái, hai lốp xe lớn quay tít, xe đỏ lên xuống trên bàn nâng, 8 ô đậu xe của bé
(function () {
  const C = G.CITY, PI = Math.PI, BLUE = '#4a94ea', DEEP = '#2f6fc4', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff6f61', INK = '#2b3560', STEEL = '#d5deea', DARK = '#9fb0c6', TYRE = '#3b3a55', MINT = '#7fd8c4', ROAD = '#8b95ab';
  const ZS = [1.3, 5.8, 10.3, 14.8], X0 = C.mid(2), Z0 = C.mid(3);
  // chỗ đậu xe (toạ độ thành phố): 1 đến 4 bên trái, 5 đến 8 bên phải, đầu xe quay vào sân
  C.garageSpots = [-1, 1].flatMap(s => ZS.map(z => ({ x: X0 + s * 14.5, z: Z0 + z, yaw: -s * PI / 2 })));

  // lốp xe lớn mặt hướng nam, tâm ở gốc
  const tyre = (q, r, c) => {
    q.ring(0, 0, 0, r * .76, r * .25, TYRE, { seg: 22 }); for (let i = 0; i < 15; i++) { const a = i * PI / 7.5; q.box(Math.cos(a) * r * .97, Math.sin(a) * r * .97, 0, r * .17, r * .1, r * .42, '#2c2b43', { rz: a - PI / 2, flat: 1 }); }
    q.cyl(0, 0, -r * .14, r * .63, r * .32, '#ffffff', { rx: PI / 2, seg: 20, flat: 1 }); q.cyl(0, 0, r * .1, r * .46, r * .1, c, { rx: PI / 2, seg: 20, flat: 1 });
    for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; q.cyl(Math.cos(a) * r * .3, Math.sin(a) * r * .3, r * .17, r * .1, r * .06, INK, { rx: PI / 2, seg: 6, flat: 1 }); }
    q.cyl(0, 0, -r * .2, r * .46, r * .1, c, { rx: PI / 2, seg: 14, flat: 1 }); q.cyl(0, 0, r * .16, r * .15, r * .12, CREAM, { rx: PI / 2, seg: 10, flat: 1 });
  };
  // lốp nằm
  const flatTyre = (p, x, y, z, r = .85, last) => { if (last) p.ring(x, y + .24, z, r * .72, r * .28, TYRE, { rx: PI / 2, seg: 14 }); else { p.cyl(x, y, z, r * .86, .24, '#33324b', { r2: r, seg: 13, open: true, flat: 1 }); p.cyl(x, y + .24, z, r, .24, '#45445f', { r2: r * .86, seg: 13, open: true, flat: 1 }); } };
  const bloom = (p, x, z, n, w, d) => { for (let i = 0; i < n; i++) { const a = x + (((i * 37 + 5) % 10) / 10 - .45) * w, b = z + ((i + .5) / n - .5) * d; p.box(a, 0, b, .09, .5, .09, '#4aa84e'); p.ball(a, .6, b, .23, ['#ff7aa2', '#ffffff', '#ffd23f', '#b48cff'][i % 4], { seg: 5, sy: .7 }); } };
  const cone = (p, x, z, s = 1) => { p.box(x, 0, z, .85 * s, .1, .85 * s, INK); p.cone(x, .08, z, .34 * s, 1.15 * s, '#ff8a3d', { seg: 10 }); p.cyl(x, .4 * s, z, .262 * s, .24 * s, '#ffffff', { r2: .19 * s, seg: 10 }); };

  C.block({ id: 'garage', at: [2, 3], name: 'Gara Xe', icon: '🔧', ground: '#f3dfb8', high: 17,
    build(p) {
      const T = p.T;
      // ---- nền: sân gara, vô lăng khảm giữa sân chơi
      p.slab(0, -8.8, 34, 15.4, '#ddd3c4', .05); p.slab(-3, -3.2, 15, 3.4, '#b9bfcc', .07);
      p.disc(0, 7.8, 5.3, INK, .05, { seg: 32 }); p.disc(0, 7.8, 4.45, '#fbe6bd', .08, { seg: 32 }); for (const a of [0, 2.15, -2.15]) p.slab(Math.sin(a) * 2.9, 7.8 + Math.cos(a) * 2.9, 1.25, 3.5, '#6f7fae', .1, { ry: a });
      p.disc(0, 7.8, 1.9, INK, .12, { seg: 24 }); p.disc(0, 7.8, 1.5, SUN, .14, { seg: 24 }); p.sign(0, .16, 8.7, '⭐', { w: 1.8, h: 1.8, bg: 'none', board: false, rx: -PI / 2 });
      // ---- 8 ô đậu xe có số
      for (const s of [-1, 1]) {
        p.slab(s * 14.45, 8.05, 5.1, 18.2, ROAD, .07); for (let i = 0; i <= 4; i++) p.slab(s * 14.45, -.95 + i * 4.5, 5.1, .2, '#ffffff', .1);
        ZS.forEach((z, i) => { const n = i + 1 + (s > 0 ? 4 : 0), c = [CORAL, SUN, MINT, '#b48cff'][i]; p.disc(s * 11.3, z, .95, c, .09, { seg: 16 }); p.sign(s * 11.3, .12, z + .62, String(n), { w: 1.2, h: 1.2, bg: 'none', fg: i === 1 ? INK : '#ffffff', board: false, rx: -PI / 2 }); p.box(s * 16.75, .05, z, .32, .24, 2.1, c); });
        for (const z of [3.55, 12.55]) p.lamp(s * 17, z); bloom(p, s * 17.1, 8.05, 3, .3, 1.6);
      }

      // ---- nhà gara: khối sau, ba trụ, đà ngang nên hai khoang rỗng thật
      p.solid(-3, -10, 16.4, 9.2); p.solid(8, -9.6, 6.2, 8.4);
      p.box(-3, 0, -10, 16.6, .3, 9.4, '#c6c0ba');
      p.soft(-3, .1, -12.4, 16, 6.7, 4.2, BLUE, { b: .3 }); for (const x of [-10.55, -3, 4.55]) { p.box(x, .1, -7.9, .95, 4.5, 5.2, BLUE); p.box(x, .1, -5.36, 1.05, 1.1, .2, SUN); }
      p.soft(-3, 4.3, -7.9, 16, 2.5, 5.2, BLUE, { b: .3 }); p.box(-3, 4.2, -5.32, 15.9, .18, .16, CREAM);
      for (const x of [-6.8, .8]) { p.box(x, .3, -10.25, 6.7, 4, .1, '#ffe3ad'); p.slab(x, -7.8, 6.6, 5, '#e7ddcf', .36); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) p.slab(x - 2.47 + i * 1.65, -9.4 + j * 1.6, 1.65, 1.6, '#b9c7de', .38); }
      // mái và dải ca rô
      p.soft(-3, 6.75, -10, 16.6, .75, 9.5, CREAM, { b: .15 }); for (let j = 0; j < 2; j++) for (let i = 0; i < 16; i++) if ((i + j) % 2) p.box(-10.75 + i * 1.033, 6.82 + j * .3, -5.24, 1.033, .3, .06, INK, { flat: 1 });
      p.sign(-3, 4.75, -5.16, 'GARA XE', { w: 7.6, h: 1.6, bg: SUN, fg: INK, frame: CREAM }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cyl(-3 + s * (4.7 + i * .85), 5.55, -5.32, .25, .14, [CORAL, SUN, MINT][i], { rx: PI / 2, seg: 10, flat: 1 });
      for (const x of [-6.8, .8]) for (let i = 0; i < 8; i++) p.box(x - 2.9 + i * .83, .06, -4.6, .5, .05, .55, i % 2 ? INK : SUN, { flat: 1 });

      // khoang trái: bàn nâng, xe đỏ lên xuống
      for (const s of [-1, 1]) { p.box(-6.8 + s * 2.35, .3, -7.8, .42, 3.7, .5, SUN); p.box(-6.8 + s * 2.35, .3, -7.8, .9, .18, 1.3, INK); }
      p.part(-6.8, .75, -7.8, q => {
        for (const s of [-1, 1]) { q.box(s * 1.65, 0, 0, 1.3, .16, .4, INK); q.box(s * .95, .02, 0, .3, .16, 3, DARK); }
        q.soft(0, .3, 0, 2.5, .85, 4, CORAL, { b: .28 }); q.soft(0, 1.05, -.45, 2.05, .85, 2.1, CORAL, { b: .32, top: '#ff9486' }); q.box(0, 1.2, .52, 1.6, .5, .12, '#c9f0ff', { rx: -.2, flat: 1 });
        for (const s of [-1, 1]) { q.cyl(s * .78, .82, 1.96, .29, .12, '#ffffff', { rx: PI / 2, seg: 12, flat: 1 }); q.cyl(s * .74, .82, 2.06, .14, .06, INK, { rx: PI / 2, seg: 8, flat: 1 }); for (const z of [-1.25, 1.25]) { q.cyl(s * 1.12 - .17, .22, z, .46, .34, TYRE, { rz: -PI / 2, seg: 12 }); q.cyl(s * 1.31 - .03, .22, z, .24, .06, CREAM, { rz: -PI / 2, seg: 8 }); } }
        for (let i = -2; i <= 2; i++) q.box(i * .17, .5 + i * i * .022, 1.99, .19, .09, .06, INK, { flat: 1, rz: i * .22 });
      }, (g, t) => { g.position.y = 1.02 + Math.sin(t * .8) * .52; });
      // khoang phải: cửa cuốn kéo nửa chừng, tường treo đồ nghề, tủ ngăn kéo, chồng lốp
      for (let i = 0; i < 4; i++) p.box(.8, 3.05 + i * .32, -5.6, 6.5, .28, .16, i % 2 ? '#ffffff' : MINT); p.box(.8, 2.92, -5.6, 6.5, .16, .24, INK); p.box(.8, 2.98, -5.44, .8, .12, .12, SUN);
      p.box(.1, 1.55, -10.12, 3.6, 1.6, .1, '#c98a4b');
      for (let i = 0; i < 4; i++) { const x = -1.2 + i * .85; p.box(x, 1.95, -10, .12, .75, .08, STEEL); if (i % 2) p.box(x, 2.6, -10, .46, .2, .12, INK); else { p.ring(x, 2.75, -10, .14, .06, STEEL, { seg: 8 }); p.box(x, 1.75, -10, .2, .4, .1, CORAL); } }
      p.box(-.4, .4, -9.4, 2.2, 1.1, 1, CORAL); for (let i = 0; i < 3; i++) p.box(-.4, .55 + i * .31, -8.9, 1.9, .24, .06, '#ff9486'); for (let i = 0; i < 3; i++) p.box(-.4, .64 + i * .31, -8.85, .6, .06, .06, CREAM);
      for (let i = 0; i < 4; i++) flatTyre(p, 2.9, .36 + i * .46, -8.8, .85, i === 3);

      // ---- phòng tiếp khách tròn trịa bên phải
      p.box(8, 0, -9.6, 6.5, .3, 8.7, '#c6c0ba'); p.soft(8, .1, -9.6, 6, 8, 8, CREAM, { b: .6 }); p.soft(8, 7.9, -9.6, 6.6, .7, 8.6, DEEP, { b: .25 }); p.box(8, .3, -9.6, 6.06, .7, 8.06, DEEP);
      p.door(6.7, .1, -5.56, 1.7, 2.8, CORAL); p.box(9.4, 1.2, -5.58, 2.3, 1.9, .14, '#ffffff'); p.box(9.4, 1.32, -5.5, 2.05, 1.66, .1, '#8fd9ff', { top: '#e2f7ff' }); p.awning(8, 3.75, -5.6, 5.6, 1.3, CORAL, '#ffffff');
      p.cyl(8, 6, -5.68, 1.15, .2, SUN, { rx: PI / 2, seg: 20, flat: 1 }); p.sign(8, 5.2, -5.42, '🚗', { w: 1.6, h: 1.6, bg: 'none', board: false });
      for (const z of [-8, -11.4]) { p.window(11.02, 1.7, z, 1.7, 1.7, PI / 2); p.window(11.02, 5, z, 1.7, 1.5, PI / 2); }
      for (const z of [-7.4, -12.2]) p.window(-11.03, 2.4, z, 1.9, 1.9, -PI / 2, CREAM);

      // ---- cờ lê khổng lồ vặn chú ốc mặt cười trên mái
      const NX = -3, NY = 9.75, NZ = -8.4;
      p.box(NX, 7.4, NZ - 1.5, 4.4, .6, 2.6, DEEP); p.box(NX, 7.9, NZ - 1.5, 1.5, 2, 1, DARK); p.cyl(NX, NY, NZ - 2.05, 1, 1.4, DARK, { rx: PI / 2, seg: 12 });
      p.part(NX, NY, NZ, q => {
        const R = 2.05, w = 1, a0 = Math.asin(w / R), head = new T.Shape(); head.absarc(0, 0, R, -PI / 2 + a0, 1.5 * PI - a0, false); head.lineTo(-w, .58); head.lineTo(0, 1.16); head.lineTo(w, .58);
        const eye = new T.Shape(), hole = new T.Path(); eye.absarc(0, 0, 1.15, 0, 2 * PI, false); hole.absarc(0, 0, .55, 0, 2 * PI, true); eye.holes.push(hole);
        const ex = s => new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: true, bevelThickness: .1, bevelSize: .1, bevelSegments: 1, curveSegments: 12 }).translate(0, 0, -.3);
        q.raw(ex(head), 0, 0, 0, 1, 1, 1, '#e6edf6', { flat: 1 }); q.raw(ex(eye), 0, 5.35, 0, 1, 1, 1, '#e6edf6', { flat: 1 });
        q.box(0, 1.5, 0, 1.15, 3.2, .62, STEEL, { flat: 1 }); q.box(0, 3.9, 0, 1, 1, .62, STEEL, { flat: 1 }); q.soft(0, 1.75, 0, 1.45, 2.75, 1, CORAL, { b: .25, top: '#ff8d7f' }); for (let i = 0; i < 4; i++) q.box(0, 2.12 + i * .56, .48, .9, .26, .08, CREAM, { flat: 1 });
        q.cyl(0, 0, -.5, 1.11, 1.15, SUN, { rx: PI / 2, seg: 6, flat: 1 }); q.cyl(0, 0, .6, .82, .12, '#ffe28a', { rx: PI / 2, seg: 20, flat: 1 });
        for (const s of [-1, 1]) { q.ball(s * .3, .16, .74, .15, INK, { seg: 8, sz: .5 }); q.ball(s * .3 + .04, .22, .8, .05, '#ffffff', { seg: 5 }); q.ball(s * .52, -.12, .72, .12, '#ff9f8a', { seg: 7, sz: .4 }); }
        for (let i = -2; i <= 2; i++) q.box(i * .11, -.32 + i * i * .03, .73, .13, .08, .06, INK, { flat: 1, rz: i * .28 });
      }, (g, t) => { const u = (t * .32) % 1, k = u < .6 ? u / .6 : 1 - (u - .6) / .4; g.rotation.z = .42 - (k * k * (3 - 2 * k)) * .95; });

      // ---- hai lốp lớn quay trên con lăn
      const big = (x, y, z, r, c, d) => { p.box(x, y, z, r * 2, .4, 1.5, SUN); for (const s of [-1, 1]) p.cyl(x + s * r * .55, y + .55, z - .55, .3, 1.1, DARK, { rx: PI / 2, seg: 8 }); p.part(x, y + r * .84 + .84, z, q => tyre(q, r, c), (g, t) => { g.rotation.z = -d * t * 1.3; }); };
      big(-8.7, 7.4, -7.4, 1.75, CORAL, 1); big(8, 8.5, -8.4, 2.1, MINT, -1);

      // ---- mặt sau nhìn từ phố bắc
      p.box(-3, 5.75, -14.52, 15.4, .3, .1, CREAM); p.box(-3, .5, -14.52, 15.4, .5, .1, SUN);
      p.sign(-3, 3.7, -14.62, 'GARA XE', { w: 7, h: 1.6, bg: SUN, fg: INK, frame: CREAM, ry: PI }); for (const x of [-8.6, 2.6]) p.window(x, 1.5, -14.52, 2, 1.8, PI, CREAM); p.window(8, 2.2, -13.62, 2, 2, PI);

      // ---- chi tiết nhỏ quanh gara
      // cây xăng mặt cười
      p.at(13.3, 0, -5.2, 0, q => { q.box(0, 0, 0, 2.2, .25, 1.6, '#c6c0ba'); q.soft(0, .2, 0, 1.5, 2.8, 1, CORAL, { b: .25 }); q.soft(0, 1.75, .42, 1.15, .85, .2, CREAM, { b: .08 }); for (const s of [-1, 1]) { q.ball(s * .26, 2.25, .54, .1, INK, { seg: 7 }); q.ball(s * .42, 2, .53, .09, '#ff9fb2', { seg: 6, sz: .4 }); } for (let i = -1; i <= 1; i++) q.box(i * .12, 1.93 + i * i * .04, .53, .14, .06, .05, INK, { rz: i * .4, flat: 1 }); q.ball(0, 3.35, 0, .55, SUN, { seg: 8 }); q.sign(0, .65, .54, '⛽', { w: .8, h: .8, bg: 'none', board: false });
        q.box(.86, 1.3, .1, .25, .8, .4, INK); for (const [x, y] of [[1, 1.2], [1.14, .9], [1.16, .6], [1.04, .35], [.88, .3]]) q.ball(x, y, .15, .11, INK, { seg: 5 }); q.solid(0, 0, 2.2, 1.6); });
      // chồng lốp, hộp đồ nghề, thùng dầu, cọc tiêu
      for (const [x, z, n] of [[-13.4, -5.4, 4], [-14.9, -4.9, 2]]) { for (let i = 0; i < n; i++) flatTyre(p, x, i * .48, z, 1, i === 3); p.post(x, z, 1); } p.ball(-14.9, 1.2, -4.9, .6, '#5bbf50', { seg: 8 }); for (let i = 0; i < 4; i++) p.ball(-14.9 + Math.cos(i * 1.6) * .42, 1.62, -4.9 + Math.sin(i * 1.6) * .42, .17, ['#ff7aa2', '#ffffff', SUN, '#b48cff'][i], { seg: 5 });
      p.at(10.2, 0, -3.1, -.3, q => { q.soft(0, 0, 0, 2.2, 1.1, 1.15, DEEP, { b: .14 }); q.box(0, 1.02, 0, 2.25, .15, 1.2, SUN); for (const s of [-1, 1]) q.box(s * .62, 1.15, 0, .13, .45, .13, INK); q.box(0, 1.55, 0, 1.45, .15, .2, INK); q.box(0, .7, .58, .36, .36, .08, SUN); q.solid(0, 0, 2.2, 1.15); });
      for (const [x, z, c] of [[13.2, -9, MINT], [14.7, -8.4, SUN], [14.2, -10.2, CORAL]]) { p.cyl(x, 0, z, .68, 1.6, c, { seg: 12, solid: true }); p.cyl(x, .72, z, .73, .16, INK, { seg: 12 }); p.cyl(x, 1.6, z, .55, .05, CREAM, { seg: 10 }); }
      cone(p, -3, -3.6); cone(p, 5, -3.6); cone(p, 12.6, -2.7, .85);
      // đèn giao thông
      p.at(-13.8, 0, -9.4, .25, q => { q.cyl(0, 0, 0, .16, 3, INK, { seg: 8 }); q.box(0, 2.7, 0, 1.05, 2.7, .7, INK); [['#ff5d5d', 4.75], [SUN, 3.98], ['#6fe07a', 3.21]].forEach(([c, y]) => { q.cyl(0, y, .3, .3, .1, c, { rx: PI / 2, seg: 12, flat: 1 }); q.box(0, y + .3, .45, .66, .06, .3, SUN); }); q.post(0, 0, .5); });
      for (const s of [-1, 1]) { p.tree(s * 14.7, -14.4, s > 0 ? { s: 1.1 } : { kind: 'pine', s: 1.15 }); } p.tree(-14.8, -11.7, { kind: 'pine', s: .85 }); bloom(p, 14.3, -12.4, 5, 2.6, 1.2); p.bush(12.4, -12.4, .8);
    } });
})();


// Khu Nhà Của Con: nhà hai tầng có khói trái tim, nhà cây có cầu trượt, xích đu, vườn rau, dây phơi
(function () {
  const C = G.CITY, PI = Math.PI;
  // trái tim dày d, tâm (x, y, z), quay mặt về nam; a là cạnh hình vuông bên trong
  const heart = (p, x, y, z, a, color, d = .2) => {
    const k = a / 2 * Math.SQRT1_2;
    p.box(x + k, y - k, z, a, a, d, color, { rz: PI / 4, flat: 1 });
    for (const s of [-1, 1]) p.cyl(x + s * k, y + k, z - d / 2, a / 2, d, color, { rx: PI / 2, seg: 10, flat: 1 });
  };
  // mái chữ A có đầu hồi màu tường, viền trắng và ba hàng ngói; sống mái theo trục z của hệ toạ độ con
  const gable = (p, w, h, d, roof, tile, wall) => {
    p.roof(0, 0, 0, w, h, d, roof);
    p.roof(0, .04, 0, w - 1.5, h - 1.5 * h / w, d + .12, wall, { flat: 1 });
    const a = Math.atan2(h, w / 2), L = Math.hypot(h, w / 2);
    for (const s of [-1, 1]) {
      for (const u of [.2, .46, .72]) p.box(s * w / 2 * (1 - u), h * u, 0, .34, .1, d + .04, tile, { rz: -s * a });
      for (const e of [-1, 1]) p.box(s * w / 2, 0, e * (d / 2 + .02), .26, L, .24, '#fffaf0', { rz: s * (PI / 2 - a) });
    }
    p.box(0, h - .1, 0, .42, .26, d + .3, '#fffaf0');
  };
  // hạt tròn nhỏ 20 mặt cho hoa, quả, chi tiết bé
  let bead = null;
  const dot = (p, x, y, z, r, c, o = {}) => {
    if (!bead) { bead = new window.THREE.IcosahedronGeometry(1, 0); bead.setAttribute('normal', bead.attributes.position.clone()); }
    return p.raw(bead, x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  };
  const blooms = (p, x, z, n, w, d) => { const c = ['#ff7aa2', '#ffd23f', '#ff9f43', '#b48cff', '#ffffff']; for (let i = 0; i < n; i++) { const a = x + (((i * 37) % 10) / 10 - .45) * w, b = z + (((i * 53) % 10) / 10 - .45) * d; p.box(a, 0, b, .08, .5, .08, '#4aa84e'); dot(p, a, .58, b, .25, c[i % 5], { sy: .7 }); } };
  // cây tròn nhỏ
  const sapling = (p, x, z, s, g) => { p.cyl(x, 0, z, .28 * s, 1.8 * s, '#8a5a34', { seg: 6, r2: .2 * s }); p.post(x, z, .45 * s); for (const [a, b, c, r] of [[0, 2.7, 0, 1.35], [.8, 2.2, .3, .85], [-.75, 2.3, .2, .9]]) p.ball(x + a * s, b * s, z + c * s, r * s, g, { seg: 7 }); };
  const planter = (p, x, y, z, w) => { p.box(x, y, z, w, .34, .42, '#b8743c'); const c = ['#ff7aa2', '#ffd23f', '#ffffff', '#ff5d6c']; const n = Math.round(w / .42); for (let i = 0; i < n; i++) dot(p, x - w / 2 + w * (i + .5) / n, y + .42 + (i % 2) * .1, z + .06, i % 2 ? .22 : .26, i % 2 ? c[(i >> 1) % 4] : '#5bbf50'); };
  const sunflower = (p, x, z, h) => { p.box(x, 0, z, .11, h, .11, '#4aa84e'); dot(p, x + .24, h * .5, z, .26, '#5bbf50', { sy: .35 }); for (const k of [0, 1]) p.box(x + (k ? Math.SQRT1_2 * .36 : 0), h - (k ? Math.SQRT1_2 * .36 : .36), z + .02 * k, .72, .72, .1, k ? '#ffc21f' : '#ffd84d', { rz: k * PI / 4, flat: 1 }); p.cyl(x, h, z + .03, .24, .14, '#7a4a26', { rx: PI / 2, seg: 8, flat: 1 }); };
  const teddy = (p, color) => {                                          // gấu bông ngồi, gốc ở mông
    p.ball(0, .36, 0, .38, color, { seg: 7 }); p.ball(0, .36, .2, .24, '#fff0d4', { seg: 6, sz: .8 }); p.ball(0, .95, .02, .34, color, { seg: 8 }); dot(p, 0, .87, .3, .15, '#fff0d4'); dot(p, 0, .92, .43, .06, '#2b2140');
    for (const s of [-1, 1]) { dot(p, s * .26, 1.22, 0, .15, color); dot(p, s * .13, 1.02, .32, .05, '#2b2140'); dot(p, s * .22, .12, .42, .18, color, { sz: 1.5 }); dot(p, s * .42, .55, .1, .15, color, { sy: 1.6 }); }
  };

  C.block({ id: 'home', at: [3, 2], name: 'Nhà Của Con', icon: '🏡', ground: '#a5e287', high: 15,
    build(p) {
      const wall = '#ffeccb', wall2 = '#ffd3b0', roof = '#f0705c', tile = '#d9574a', white = '#fffaf0', wood = '#c98a4b';
      // ---- lối đi lát đá
      for (let i = 0; i < 9; i++) p.disc((i % 2 ? .45 : -.45), -1 + i * 1.9, i % 3 ? .8 : .95, i % 2 ? '#f3e3bd' : '#ead2a0', .06, { seg: 8 });
      p.slab(0, -3.3, 2.4, 2.4, '#ead2a0', .06);

      // ---- nhà chính hai tầng
      p.box(-2.5, 0, -10, 11.5, .4, 7.5, '#c9bba8'); p.box(-2.5, 0, -10, 11, 3.4, 7, wall, { solid: true }); p.box(-2.5, 3.4, -10, 11, 3.3, 7, wall2); p.box(-2.5, 3.28, -10, 11.2, .24, 7.2, white);
      p.at(-2.5, 6.7, -10, PI / 2, q => gable(q, 8.6, 3.5, 12.2, roof, tile, wall2));
      // cánh nhà trước, đầu hồi có trái tim lớn
      p.box(-5.5, 0, -7.4, 5.5, .4, 5.7, '#c9bba8'); p.box(-5.5, 0, -7.4, 5, 3.4, 5.2, wall, { solid: true }); p.box(-5.5, 3.4, -7.4, 5, 3.3, 5.2, wall2); p.box(-5.5, 3.28, -7.4, 5.2, .24, 5.4, white);
      p.at(-5.5, 6.7, -7.5, 0, q => gable(q, 6.4, 3.3, 6.4, roof, tile, wall2)); heart(p, -5.5, 7.75, -4.2, .78, '#ff5d7a', .16);
      p.window(-5.5, 1.15, -4.76, 2.6, 1.6); planter(p, -5.5, .72, -4.5, 3);
      p.window(-5.5, 4.45, -4.76, 2.2, 1.55); planter(p, -5.5, 4, -4.5, 2.7); for (const s of [-1, 1]) p.box(-5.5 + s * 1.62, 4.36, -4.76, .6, 1.8, .12, '#4fb8a8');
      // cửa ra vào, hiên và ban công
      p.box(.2, 0, -5.3, 5.9, .34, 2.5, '#d9a866', { solid: true }); p.box(0, 0, -3.85, 2.2, .18, .6, '#e8c48c');
      p.door(0, .34, -6.46, 1.7, 2.5, '#3f9fd8'); heart(p, 0, 2.05, -6.3, .34, '#ffd23f', .12); p.window(2.05, 1.3, -6.46, 1, 1.4);
      for (const x of [-2.5, 2.95]) { p.cyl(x, .34, -4.3, .17, 2.95, white, { seg: 8 }); }
      p.box(.2, 3.3, -5.35, 6.1, .26, 2.6, white); for (let i = 0; i <= 10; i++) p.box(-2.65 + i * .57, 3.56, -4.2, .13, .85, .13, white); p.box(.2, 4.4, -4.2, 5.95, .15, .22, wood); for (let i = 1; i < 4; i++) p.box(3.05, 3.56, -4.2 - i * .6, .13, .85, .13, white); p.box(3.05, 4.4, -5.35, .2, .15, 2.4, wood);
      p.door(-.6, 3.56, -6.46, 1.5, 2.2, '#8fd9ff'); p.window(1.75, 4.6, -6.46, 1.3, 1.4); planter(p, 1.5, 3.56, -4.62, 1.8);
      for (const z of [-11.7, -8.4]) for (const y of [1.3, 4.6]) p.window(3.02, y, z, 1.4, 1.4, PI / 2);
      for (const z of [-11.6]) for (const y of [1.3, 4.6]) p.window(-8.02, y, z, 1.4, 1.4, -PI / 2); for (const [x, y] of [[-5.9, 4.6], [.9, 4.6], [-5.9, 1.3]]) p.window(x, y, -13.52, 1.4, 1.4, PI); p.door(-1.2, .3, -13.52, 1.6, 2.5, '#4fb8a8', PI);
      // ống khói thả khói trái tim, mèo ngủ trên nóc
      p.box(-6.4, 7.4, -11.2, 1.15, 3.6, 1.15, '#e2937a'); p.box(-6.4, 11, -11.2, 1.45, .35, 1.45, white);
      p.part(-6.4, 11.5, -11.2, q => { heart(q, 0, .5, 0, .42, '#ffd0dc', .28); heart(q, .55, 1.6, 0, .66, '#ffb3c8', .34); heart(q, .1, 3.15, 0, .95, '#ff8fb0', .42); }, (g, t) => { g.position.y = 11.5 + Math.sin(t * 1.6) * .22; g.rotation.z = Math.sin(t * 1.1) * .1; g.rotation.y = Math.sin(t * .7) * .3; });
      p.at(-1.6, 10.25, -10, .3, q => { q.ball(0, .3, 0, .5, '#ffb04d', { seg: 7, sy: .7, sz: .75 }); q.ball(.5, .52, .12, .33, '#ffb04d', { seg: 8 }); for (const s of [-1, 1]) q.cone(.5 + s * .17, .74, .12, .13, .26, '#ffb04d', { seg: 4 }); for (const s of [-1, 1]) q.box(.5 + s * .13, .53, .43, .13, .04, .04, '#2b2140'); dot(q, .5, .45, .44, .06, '#ff7aa2'); dot(q, -.55, .3, .2, .15, '#fff3df', { sz: 2.2 }); });

      // ---- hàng rào trắng và cổng hoa
      p.fence(-8.6, -2.2, -1.9, -2.2); p.fence(1.9, -2.2, 5.4, -2.2);
      for (const s of [-1, 1]) p.cyl(s * 1.65, 0, -2.2, .15, 2.4, white, { seg: 8, solid: true });
      for (let i = 0; i <= 12; i++) { const a = PI * i / 12, x = Math.cos(a) * 1.65, y = 2.3 + Math.sin(a) * 1.05; dot(p, x, y, -2.2, .42, i % 2 ? '#4fae49' : '#66c258'); if (i % 2) dot(p, x, y + .05, -1.92, .21, ['#ff7aa2', '#ffffff', '#ffd23f'][(i >> 1) % 3]); }
      p.sign(.2, 3.95, -3.98, 'NHÀ CỦA CON', { w: 5.6, h: 1.3, bg: '#ff5d7a', fg: '#ffffff', frame: white });
      for (const [x, h] of [[-8.1, 1.9], [-7.3, 2.3], [-3.5, 2.1], [-2.8, 1.7]]) sunflower(p, x, -3.4, h); blooms(p, -5.4, -3.2, 4, 3, .9); blooms(p, 3.7, -3.1, 4, 3, 1);

      // ---- nhà cây
      const tx = 11, tz = -10.4, leaf = '#5cbc50', leaf2 = '#74cf60';
      p.cyl(tx, 0, tz, 1.25, 7.6, '#8f5e38', { r2: .75, seg: 10, solid: true }); for (let i = 0; i < 5; i++) dot(p, tx + Math.cos(i * 1.257 + .3) * 1.15, .1, tz + Math.sin(i * 1.257 + .3) * 1.15, .5, '#8f5e38', { sy: .7 });
      for (const [x, y, z, r, c] of [[11, 10.2, -12, 2.9, leaf2], [8, 8.5, -12.6, 2.3, leaf], [14.1, 8.6, -12.5, 2.4, leaf], [9.2, 10.9, -11.2, 1.8, leaf], [13.1, 11, -11.1, 1.9, leaf2], [11, 12.4, -11.6, 1.8, leaf]]) p.ball(x, y, z, r, c, { seg: 8 });
      for (const [x, y, z] of [[9, 10.6, -9.5], [12.5, 10.3, -9.3], [7.2, 8.9, -10.5], [14.9, 9.2, -10.3], [11.1, 12.6, -9.8], [10.8, 9.9, -9.1]]) dot(p, x, y, z, .34, '#ff5d5d');
      p.box(tx, 3.3, -8.9, 7, .3, 6.2, wood); for (let i = 0; i < 6; i++) p.box(tx - 3.5 + (i + .5) * 7 / 6, 3.6, -8.9, 7 / 6 - .1, .06, 6.2, i % 2 ? '#dda262' : '#d2965a');
      for (const [x, z] of [[7.8, -6.1], [14.2, -6.1], [7.8, -11.6], [14.2, -11.6]]) p.cyl(x, 0, z, .2, 3.4, '#a06a3c', { seg: 7, solid: true });
      // chòi gỗ trên cây
      p.box(10.4, 3.6, -9.6, 4.4, 2.6, 3.4, '#7fd0c4'); for (let i = 1; i < 5; i++) p.box(10.4, 3.6 + i * .52, -9.6, 4.46, .06, 3.46, '#5fb5a8'); p.at(10.4, 6.2, -9.6, 0, q => gable(q, 5.6, 2.1, 4.4, '#ffc53d', '#f0a92a', '#7fd0c4'));
      p.door(9.5, 3.66, -7.88, 1.2, 1.9, '#ff8a5c'); p.cyl(11.5, 5, -7.95, .66, .12, white, { rx: PI / 2, seg: 12, flat: 1 }); p.cyl(11.5, 5, -7.9, .5, .12, '#bfeaff', { rx: PI / 2, seg: 12, flat: 1 });
      // tay vịn, chừa lối thang và cầu trượt
      const rail = (x1, z1, x2, z2) => { const L = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.round(L / 1)); for (let i = 0; i <= n; i++) p.box(x1 + (x2 - x1) * i / n, 3.6, z1 + (z2 - z1) * i / n, .14, .95, .14, '#a06a3c'); p.box((x1 + x2) / 2, 4.5, (z1 + z2) / 2, x1 === x2 ? .18 : L + .14, .14, x1 === x2 ? L + .14 : .18, '#a06a3c'); };
      rail(9.7, -5.9, 11.7, -5.9); rail(14.4, -11.8, 14.4, -5.9); rail(7.6, -11.8, 7.6, -5.9);
      // cầu trượt: từ sàn (y 3.6, z -5.8) xuống (y .45, z -1.9)
      { const dz = 3.7, dy = 3.05, L = Math.hypot(dz, dy), a = Math.atan2(dy, dz), y = .5 + dy / 2, z = -5.85 + dz / 2;
        p.box(13, y, z, 1.5, .14, L + .1, '#ff6f91', { rx: a }); for (const s of [-1, 1]) { p.box(13 + s * .78, y - .04, z, .16, .46, L + .1, '#ffd23f', { rx: a }); p.box(13 + s * .78, .36, -1.85, .16, .46, .8, '#ffd23f'); p.cyl(13 + s * .78, 3.6, -5.85, .11, 1.3, '#ff6f91', { seg: 7 }); dot(p, 13 + s * .78, 5, -5.85, .23, '#ffd23f'); }
        p.box(13, .4, -1.85, 1.5, .14, .8, '#ff6f91'); p.box(13, 0, -1.9, 1.1, .4, .3, '#ffd23f'); p.solid(13, -3.7, 1.8, 4.4); }
      // thang leo
      { const a = .32; for (const s of [-1, 1]) p.box(8.7 + s * .5, 0, -4.7, .15, 3.9, .15, '#a06a3c', { rx: -a }); for (let i = 1; i < 7; i++) p.box(8.7, i * .53, -4.7 - i * .53 * Math.tan(a), 1.05, .13, .2, '#ffd23f'); p.solid(8.7, -5.2, 1.3, 1.6); }
      // dây đèn nối nhà với nhà cây
      { const c = ['#ffd23f', '#ff7aa2', '#7ad7f0', '#8fe07a']; let ox, oy, oz; for (let i = 0; i <= 8; i++) { const u = i / 8, x = 3.6 + u * 4.2, y = 6.4 - u * .2 - Math.sin(u * PI) * .8, z = -6 - u * 1.6; if (i) p.box((x + ox) / 2, (y + oy) / 2, (z + oz) / 2, Math.hypot(x - ox, y - oy) + .06, .04, .04, '#5b6478', { rz: Math.atan2(y - oy, x - ox) }); if (i && i < 8) dot(p, x, y - .2, z, .19, c[i % 4]); ox = x; oy = y; oz = z; } }

      // ---- xích đu: hai ghế đung đưa lệch nhịp
      { const x0 = -12.9, z0 = -4.6, H = 4.3; for (const s of [-1, 1]) { for (const e of [-1, 1]) p.cyl(x0 + s * 2.7, 0, z0 + e * 1.45, .16, Math.hypot(H, 1.45), '#ff7a6b', { seg: 6, rx: -e * Math.atan2(1.45, H) }); p.ball(x0 + s * 2.7, H, z0, .28, '#ffd23f', { seg: 6 }); p.box(x0 + s * 2.7, 1.5, z0, .14, .14, 1.9, '#ffd23f'); p.solid(x0 + s * 2.7, z0, .5, 3.2); }
        p.cyl(x0 - 2.7, H, z0, .15, 5.4, '#ff7a6b', { rz: -PI / 2, seg: 8 }); p.solid(x0, z0, 5, 1.6); p.slab(x0, z0, 5, 3, '#e9c98f', .05);
        const seat = (q, c) => { for (const s of [-1, 1]) q.cyl(s * .55, -3.2, 0, .045, 3.2, '#f7f1e6', { seg: 5 }); q.soft(0, -3.35, 0, 1.4, .18, .7, c, { b: .08 }); };
        p.part(x0 - 1.25, H, z0, q => { seat(q, '#4fb0f0'); q.at(0, -3.17, 0, 0, r => teddy(r, '#c98a55')); }, (g, t) => { g.rotation.x = Math.sin(t * 1.9) * .42; });
        p.part(x0 + 1.25, H, z0, q => seat(q, '#ffc53d'), (g, t) => { g.rotation.x = Math.sin(t * 1.9 + 1.6) * .3; }); }

      // ---- vườn rau
      p.box(-12.9, 0, -9.4, 6, .34, 3.4, '#b8743c', { solid: true }); p.box(-12.9, .3, -9.4, 5.6, .12, 3, '#7a5236');
      for (let i = 0; i < 4; i++) { const x = -14.9 + i * 1.33;
        dot(p, x, .52, -8.4, .26, '#ff8a3d'); for (const s of [-1, 1]) p.cone(x + s * .06, .66, -8.4, .11, .65, '#4aa84e', { seg: 4, rz: -s * .35 });
        dot(p, x, .62, -9.45, .42, '#7fd05c', { sy: .8 }); dot(p, x, .8, -9.4, .27, '#c5f09a');
        p.box(x, .4, -10.5, .1, 1.6, .1, '#8a5a34'); dot(p, x, 1.25, -10.5, .48, '#4aa84e', { sy: 1.5 }); for (const [a, b] of [[-.22, 1.5], [.24, 1.1]]) dot(p, x + a, b, -10.1, .18, '#ff4d4d'); }
      // ---- dây phơi quần áo bay bay
      for (const s of [-1, 1]) { p.cyl(-12.9 + s * 2.9, 0, -13.4, .13, 4, wood, { seg: 7, solid: true }); p.box(-12.9 + s * 2.9, 3.75, -13.4, .16, .16, 1, wood); }
      p.part(-12.9, 3.85, -13.4, q => { q.box(0, 0, 0, 5.8, .05, .05, '#ffffff'); const sh = (x, c) => { q.box(x, -1.3, 0, .85, 1.3, .12, c); for (const s of [-1, 1]) q.box(x + s * .55, -.55, 0, .45, .42, .12, c, { rz: s * .3 }); };
        sh(-2, '#4fb0f0'); heart(q, -2, -.68, .08, .26, '#ffffff', .06); sh(.25, '#ff8fb0'); q.cyl(.25, -1.75, 0, .72, .75, '#ff8fb0', { r2: .4, seg: 10, sz: 1 }); q.box(1.55, -1.5, 0, .95, 1.5, .08, '#ffd23f'); q.box(1.55, -1.1, .02, .97, .2, .08, '#ffffff'); for (const x of [-.85, 2.35]) { q.box(x, -.75, 0, .26, .75, .12, '#8fe07a'); q.box(x + .1, -.8, 0, .46, .24, .12, '#8fe07a'); } }, (g, t) => { g.rotation.x = Math.sin(t * 2.1) * .2 + .06; });

      // ---- hai mép: ghế, chuồng cún, hố cát, hòm thư
      for (const s of [-1, 1]) p.lamp(s * 15.4, 15.2); sapling(p, -15.3, 9.9, .6, '#6cc95a'); p.bush(-14.4, 12.8, .9); p.bench(-15.2, 6.4, PI / 2); dot(p, -15.2, .88, 5.9, .27, '#ff7aa2'); dot(p, -15.1, .82, 6.5, .21, '#7ad7f0'); blooms(p, -14.4, .6, 4, 2.4, 1.4);
      p.at(14.4, 0, 9.4, -.75, q => { q.box(0, 0, 0, 2, 1.5, 2, '#ffb35c', { solid: true }); q.at(0, 1.5, 0, 0, r => r.roof(0, 0, 0, 2.7, 1.1, 2.4, '#4fb0f0')); q.cyl(0, .55, .97, .55, .08, '#5a3a22', { rx: PI / 2, seg: 14, flat: 1 }); q.box(0, 0, 1.01, 1.1, .55, .06, '#5a3a22', { flat: 1 });
        q.ball(0, .5, 1.1, .42, '#fff3df', { seg: 6, sz: .8 }); q.ball(0, .95, 1.3, .4, '#fff3df', { seg: 9 }); for (const s of [-1, 1]) { dot(q, s * .38, .98, 1.25, .18, '#a8693a', { sy: 1.7 }); dot(q, s * .15, 1.03, 1.67, .065, '#2b2140'); dot(q, s * .2, .14, 1.5, .18, '#fff3df', { sz: 1.4 }); } dot(q, 0, .9, 1.7, .09, '#2b2140'); q.box(0, .68, 1.66, .12, .14, .06, '#ff7aa2'); });
      p.cyl(14.3, 0, 4, 1.75, .3, '#ff8a5c', { seg: 14, solid: true }); p.cyl(14.3, .28, 4, 1.5, .06, '#f7dc94', { seg: 14, flat: 1 });
      p.box(14.3, .3, 3.8, 1.2, .5, .9, '#efc873'); for (const [x, z] of [[13.7, 3.35], [14.9, 3.35], [13.7, 4.25], [14.9, 4.25]]) { p.cyl(x, .3, z, .26, .8, '#f3d180', { seg: 7 }); p.cone(x, 1.1, z, .3, .4, '#ff7aa2', { seg: 7 }); } p.cyl(14.5, .3, 5, .22, .4, '#4fb0f0', { r2: .3, seg: 8 });
      p.cyl(13.3, 0, 13.3, .1, 1.5, wood, { seg: 6, solid: true }); p.box(13.3, 1.4, 13.3, .75, .4, 1.05, '#ff5d6c'); p.cyl(13.3, 1.8, 12.775, .375, 1.05, '#ff5d6c', { rx: PI / 2, seg: 10 }); p.box(13.72, 1.75, 13.1, .06, .5, .1, '#ffd23f');
      sapling(p, 15, -.6, .6, '#57b84a');
    } });
})();


// Khu bệnh viện thú nhồi bông: gấu bông khổng lồ đeo băng, trái tim đập trên nóc nhà mềm như gối, xe cứu thương
(function () {
  const C = G.CITY, PI = Math.PI, PINK = '#ff8fab', DEEP = '#f2668b', CREAM = '#fff6ec', MINT = '#7fd8be', FUR = '#dd9f63', FUR2 = '#f8dcb4', INK = '#3a2a45', WHITE = '#ffffff';
  const memo = {};
  // trái tim phồng, tâm ở gốc, rộng khoảng 2, mặt hướng nam
  const heartGeo = fat => memo[fat] || (memo[fat] = (T => {
    const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); s.bezierCurveTo(-1, .95, -.2, 1, 0, .48); s.bezierCurveTo(.2, 1, 1, .95, 1, .32); s.bezierCurveTo(1, -.2, .35, -.55, 0, -.95);
    return new T.ExtrudeGeometry(s, fat ? { depth: .3, curveSegments: 7, bevelEnabled: true, bevelThickness: .22, bevelSize: .16, bevelSegments: 3 } : { depth: .1, curveSegments: 3, bevelEnabled: false }).translate(0, 0, fat ? -.15 : 0);
  })(window.THREE));
  const heart = (p, x, y, z, s, color, o = {}) => p.raw(heartGeo(o.fat ? 1 : 0), x, y, z, s, s, o.fat ? s : 1, color, { flat: 1, ...o });
  // hạt tròn 20 mặt và tấm tròn lát nền: rẻ hơn ball, disc nhiều lần
  const own = (k, f) => memo[k] || (memo[k] = f(window.THREE));
  const dotGeo = () => own('dot', T => { const g = new T.IcosahedronGeometry(1, 0); g.attributes.normal.copy(g.attributes.position); return g; });
  const dot = (p, x, y, z, r, color, o = {}) => p.raw(dotGeo(), x, y, z, r * 1.08, r * 1.08 * (o.sy || 1), r * 1.08 * (o.sz || 1), color, o);
  const round = (p, x, z, r, color, y, seg = 14) => p.raw(own('round' + seg, T => new T.CircleGeometry(1, seg).rotateX(-PI / 2)), x, y, z, r, 1, r, color, { flat: 1 });
  const bloom = (p, x, y, z, color, h = .5) => { p.box(x, y, z, .06, h, .06, '#4aa84e'); p.cyl(x, y + h, z, .08, .26, color, { r2: .22, seg: 6 }); };
  const topiary = (p, x, z, s, c1, c2) => { p.cyl(x, 0, z, .26 * s, 1.6 * s, '#8a5a34', { seg: 6, open: true }); p.ball(x, 2.5 * s, z, 1.4 * s, c1, { seg: 8 }); p.ball(x, 4.1 * s, z, .9 * s, c2, { seg: 7 }); p.post(x, z, .45 * s); };
  const plus = (p, x, y, z, s, color, o = {}) => { p.box(x, y - s / 2, z, s * .32, s, .1, color, { flat: 1, ...o }); p.box(x, y - s * .16, z, s, s * .32, .1, color, { flat: 1, ...o }); };
  // miếng băng dán cá nhân
  const plaster = (p, x, y, z, w, o = {}) => p.at(x, y, z, o.ry || 0, q => {
    const c = Math.cos(o.rz || 0), s = Math.sin(o.rz || 0), h = w * .32; q.box(h / 2 * s, -h / 2 * c, 0, w * .72, h, .12, '#ffd3a8', { rz: o.rz, flat: 1 });
    for (const k of [-1, 1]) q.cyl(k * w * .36 * c, k * w * .36 * s, -.06, h / 2, .12, '#ffd3a8', { rx: PI / 2, seg: 8, flat: 1 });
    q.box(h * .37 * s, -h * .37 * c, .05, w * .3, h * .74, .1, CREAM, { rz: o.rz, flat: 1 });
  });
  // thú bông nhỏ ngồi, gốc ở mông. ears: 'long' | 'round' | 'tri'
  const toy = (p, x, y, z, ry, color, ears, s = 1, fix, bust) => p.at(x, y, z, ry, q => {
    bust ? dot(q, 0, .36, 0, .38, color) : q.ball(0, .36, 0, .38, color, { seg: 6 }); dot(q, 0, .36, .2, .25, CREAM, { sz: .8 }); q.ball(0, .98, .02, .4, color, { seg: 7 }); dot(q, 0, .9, .34, .17, CREAM, { sy: .8 }); dot(q, 0, .96, .5, .06, INK);
    for (const k of [-1, 1]) {
      dot(q, k * .16, 1.07, .37, .06, INK); if (!bust) { dot(q, k * .24, .13, .36, .17, color, { sz: 1.5 }); dot(q, k * .4, .48, .1, .14, color, { sy: 1.8, rz: k * .5 }); }
      if (ears === 'long') dot(q, k * .17, 1.58, 0, .14, color, { sy: 2.6, rz: -k * .15 }); else if (ears === 'tri') q.cone(k * .23, 1.22, 0, .16, .34, color, { seg: 4, rz: -k * .3 }); else dot(q, k * .32, 1.3, 0, .17, color, { sz: .6 });
    }
    if (fix) fix(q);
  }, s);
  const line = (p, pts, z, t, color) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], L = Math.hypot(c - a, d - b), r = Math.atan2(d - b, c - a); p.box((a + c) / 2 + Math.sin(r) * t / 2, (b + d) / 2 - Math.cos(r) * t / 2, z, L + t * .6, t, .1, color, { rz: r, flat: 1 }); } };
  const button = (p, x, z, r, color, dark, y, seg) => { round(p, x, z, r, dark, y, seg); round(p, x, z, r * .86, color, y + .03, seg); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) round(p, x + a * r * .2, z + b * r * .2, r * .1, dark, y + .06, seg ? 10 : 6); };

  const hospital = p => {
    const x = -5, f = -8.25;
    p.box(x, .1, -12, 15.4, .4, 8, '#d9cfc6'); p.soft(x, .3, -12, 15, 8.2, 7.5, CREAM, { b: .8 }); p.solid(x, -12, 15, 7.5);
    p.box(x, .3, -12, 15.12, 1.1, 7.62, MINT);
    p.soft(x, 8.1, -12, 15.9, 1.3, 8.4, PINK, { b: .6 });                                                          // mái như chiếc gối, có đường chỉ khâu
    for (let i = 0; i < 12; i++) p.box(x - 7.04 + i * 1.28, 8.7, -7.79, .7, .13, .06, WHITE, { flat: 1 });
    for (const s of [-1, 1]) for (const z of [-15.6, -8.4]) dot(p, x + s * 7.6, 8.75, z, .5, '#ffd76e');
    for (const [wx, k] of [[-10.4, 0], [-6.8, 1], [-3.2, 2], [.4, 3]]) {                                          // bệnh nhân nhỏ nhìn ra cửa sổ
      p.window(wx, 5.65, f + .02, 1.8, 1.8, 0, [MINT, PINK, '#ffd76e', '#a9c8ff'][k]);
      p.box(wx, 5.3, f + .28, 2.3, .22, .5, WHITE); if (k !== 1) p.at(wx, 5.5, f + .3, 0, q => { const c = ['#c9b2f5', 0, '#ffb566', '#a9d8f5'][k]; toy(q, 0, 0, 0, 0, c, ['long', 0, 'tri', 'round'][k], .85, k === 2 ? r => r.cyl(0, 1.1, .02, .4, .17, WHITE, { seg: 8, rz: .15 }) : null, true); });
      else for (let i = 0; i < 3; i++) bloom(p, wx - .6 + i * .6, 5.5, f + .4, ['#ff7aa2', '#ff9f43', '#b48cff'][i], .45);
    }
    line(p, [[-12, 7.75], [-7.6, 7.75], [-7.1, 7.95], [-6.6, 7.75], [-6.2, 7.5], [-5.6, 8.05], [-5.05, 7.45], [-4.6, 7.75], [2, 7.75]].map(a => [a[0], a[1] - .1]), f + .07, .11, DEEP);   // nhịp tim
    // mặt sau: cửa sổ hoa và trái tim lớn dán băng
    for (const s of [-1, 1]) for (const k of [2.9, 5.7]) for (const y of [2, 5.3]) p.sign(x + s * k, y, -15.79, winSvg(k > 3 ? MINT : PINK), { w: 2.1, h: 2.1, board: false, ry: PI }); p.sign(x, 2.6, -15.79, '❤️‍🩹', { w: 3.4, h: 3.4, bg: 'none', board: false, ry: PI });
    // hiên, cửa kính, biển tên
    for (const s of [-1, 1]) { const c = x + s * 4.9; p.post(c, -6.2, .4); for (let i = 0; i < 6; i++) p.cyl(c, .1 + i * .55, -6.2, .3, .55, i % 2 ? WHITE : PINK, { seg: 9, open: true, flat: 1 }); }
    p.soft(x, 3.35, -7.1, 11, .5, 2.9, PINK, { b: .2 }); p.sign(x, 3.88, -5.95, 'BỆNH VIỆN', { w: 7.2, h: 1.8, bg: '#fffaf0', fg: '#d6336c', frame: DEEP });
    p.box(x, .15, f, 3.7, 3.05, .18, WHITE); for (const s of [-1, 1]) { p.box(x + s * .85, .2, f + .08, 1.55, 2.8, .12, '#8fd9ff', { top: '#dff6ff' }); heart(p, x + s * .85, 1.75, f + .2, .42, PINK); p.box(x + s * .18, 1, f + .2, .09, .9, .09, '#ffd23f'); }
    p.slab(x, -6.9, 3.6, 2.4, DEEP, .24); p.slab(x, -6.9, 3.2, 2, '#ffc2d1', .28);
    for (const s of [-1, 1]) { p.window(x + s * 3.3, 1.35, f + .02, 1.7, 1.4, 0, MINT); p.cyl(x + s * 2.35, .1, -7.7, .32, .6, '#ffd76e', { seg: 8, r2: .42 }); p.cone(x + s * 2.35, .6, -7.7, .5, 1.3, '#57b84a', { seg: 8 }); }
    // bệ của trái tim lớn
    p.cyl(x, 9.3, -12, 1.5, .45, WHITE, { seg: 14 }); p.cyl(x, 9.7, -12, .5, .7, '#ffd76e', { seg: 8 });
  };

  const bear = p => {                                                                                              // gốc ở mông gấu, ngồi quay mặt về nam, cao khoảng 10
    p.ball(0, 3, 0, 2.95, FUR, { seg: 14, sy: 1.08, sz: .88 }); p.ball(0, 2.95, 1.2, 2.1, FUR2, { seg: 11, sy: 1.08, sz: .78 });
    for (const s of [-1, 1]) {
      p.ball(s * 1.95, 1.15, 2.5, 1.08, FUR, { seg: 9, sz: 1.7, ry: s * .22 });
      p.ball(s * 2.3, 1.3, 4.1, 1.22, FUR, { seg: 9, sz: .5 }); p.ball(s * 2.3, 1.12, 4.56, .62, PINK, { seg: 7, sz: .35 }); for (const a of [-.55, 0, .55]) dot(p, s * 2.3 + a, 1.98 - Math.abs(a) * .35, 4.56, .23, PINK, { sz: .45 });
      p.ball(s * 1.85, 9.35, -.1, 1, FUR, { seg: 10, sz: .55 }); p.ball(s * 1.85, 9.35, .32, .62, '#ffc2d1', { seg: 7, sz: .4 });
      p.ball(s * .95, 7.75, 2.2, .35, INK, { seg: 8, sz: .6 }); dot(p, s * .95 + .1, 7.9, 2.4, .11, WHITE);
      p.cyl(s * 1.45, 6.95, 1.68, .42, .14, '#ff9fb2', { rx: PI / 2, rz: -s * .72, seg: 10, flat: 1 });
    }
    p.ball(0, 7.5, 0, 2.5, FUR, { seg: 14, sy: .94, sz: .94 }); p.ball(0, 6.95, 1.95, 1.02, FUR2, { seg: 10, sy: .8, sz: .75 }); p.ball(0, 7.4, 2.66, .34, INK, { seg: 7, sy: .75, sz: .7 });
    line(p, [[-.5, 6.85], [-.3, 6.66], [0, 6.58], [.3, 6.66], [.5, 6.85]], 2.64, .1, INK);
    // băng quấn đầu, nơ băng, băng dán
    p.cyl(.1, 8.33, 0, 2.43, .62, WHITE, { r2: 2.18, seg: 20, open: true, rz: -.13, flat: 1 }); p.cyl(.1, 8.5, 0, 2.44, .07, '#e5dcea', { r2: 2.41, seg: 20, open: true, rz: -.13, flat: 1 }); heart(p, 0, 8.72, 2.32, .3, DEEP, { rx: -.35 });
    plaster(p, 1.35, 4.55, 2.02, 1.7, { rz: .7, ry: .45 }); plaster(p, 1.35, 4.55, 2.08, 1.7, { rz: -.7, ry: .45 });
    for (let i = 0; i < 5; i++) p.box(-.05, 1.7 + i * .5, 2.86 - Math.abs(i - 2) * .1, .42, .08, .1, '#b9743b', { rz: i % 2 ? .3 : -.3 }); p.box(-.05, 1.6, 2.76, .07, 2.2, .08, '#b9743b');   // đường khâu bụng
    // chân bó bột có chữ kí trái tim
    p.cyl(-1.78, 1.18, 1.35, 1.2, 2.15, WHITE, { rx: PI / 2, ry: 0, seg: 14, r2: 1.27, flat: 1 }); for (const [a, b, c] of [[-1.95, 1.9, DEEP], [-1.35, 2.75, MINT]]) heart(p, a, 2.42, b, .3, c, { rx: -PI / 2 }); p.box(-2.3, 2.36, 2.7, .5, .1, .12, '#5aa9ff', { ry: .4 });
    // tay ôm nhiệt kế
    p.ball(-2.75, 3.7, .9, .82, FUR, { seg: 10, sy: 2, rz: -.42, rx: -.55 }); p.ball(-2.75, 2.55, 2.1, .82, FUR, { seg: 8 });
    p.at(-2.75, 2.5, 2.75, 0, q => { q.cyl(0, 0, 0, .2, 2.9, WHITE, { seg: 7, rz: .2 }); q.cyl(-.08, .4, .1, .11, 1.5, '#ff4d5e', { seg: 5, rz: .2, flat: 1 }); q.ball(0, 0, 0, .36, '#ff4d5e', { seg: 7 }); });
  };

  const ambulance = p => {                                                                                         // đầu xe hướng +z
    p.soft(0, .5, -.75, 2.2, 2.15, 3.1, WHITE, { b: .3 }); p.soft(0, .5, 1.45, 2.1, 1, 1.7, WHITE, { b: .28 }); p.box(0, 1.3, .98, 1.9, .95, 1, '#8fd9ff', { rx: -.12, top: '#dff6ff' }); p.box(0, 2.22, .75, 1.8, .14, .9, WHITE); p.box(0, 1.02, -.75, 2.24, .3, 3, PINK, { flat: 1 });
    p.box(0, .5, 2.27, 1.9, .28, .14, '#5b6478'); p.box(0, .9, 2.27, .9, .28, .08, '#5b6478'); for (const s of [-1, 1]) {
      dot(p, s * .75, 1.08, 2.24, .2, '#fff3b0'); for (const z of [-1.3, 1.35]) { p.cyl(s * .92 - .15, .56, z, .52, .3, '#3b3f52', { rz: -PI / 2, seg: 9 }); p.cyl(s * 1.08 - (s > 0 ? 0 : .06), .56, z, .27, .06, '#e8ecf2', { rz: -PI / 2, seg: 7, flat: 1 }); }
      heart(p, s * 1.06, 1.95, -.85, .52, DEEP, { ry: s * PI / 2 }); p.at(s * 1.17, 1.98, -.85, s * PI / 2, q => plus(q, 0, 0, 0, .5, WHITE)); p.box(s * 1.05, 1.42, 1, .02, .78, .75, '#cdeeff', { flat: 1 }); p.box(s * 1.06, .95, 1.05, .04, .08, .3, '#5b6478');
    }
  };

  // cửa sổ vẽ phẳng cho mặt sau nhà (không tốn tam giác), c là màu khung
  const winSvg = c => `<svg viewBox="0 0 100 100"><rect width="100" height="84" rx="7" fill="${c}"/><rect x="9" y="9" width="82" height="66" fill="#8fd9ff"/><path d="M9 75V52L52 9H80L14 75Z" fill="#c4efff"/><path d="M50 9V75M9 42H91" stroke="${c}" stroke-width="6"/><rect x="2" y="78" width="96" height="20" rx="5" fill="#c98a4b"/>${['#ff7aa2', '#ffd23f', '#ffffff', '#ff7aa2', '#ffd23f'].map((k, i) => `<circle cx="${14 + i * 18}" cy="78" r="11" fill="#5bbf50"/><circle cx="${14 + i * 18}" cy="74" r="7" fill="${k}"/>`).join('')}</svg>`;

  C.block({ id: 'hospital', at: [0, 2], name: 'Bệnh Viện Thú Nhồi Bông', icon: '🏥', ground: '#c4ecd2', high: 15.6,
    build(p) {
      // sân: chiếc cúc áo khổng lồ, lối vào là những cúc nhỏ
      button(p, 0, 8, 5.6, '#ffd0dc', '#ff9db5', .17, 32); button(p, -4.6, .6, 1.5, '#fff0c2', '#f5cf72', .17); button(p, -5, -3.4, 1.5, '#d9ccff', '#b49cf0', .17);
      for (const [x, z, c, d] of [[-8.6, 13.4, '#d9ccff', '#b49cf0'], [8.6, 13.4, '#fff0c2', '#f5cf72'], [8.8, 2.9, '#d5f3ff', '#8fcbe8']]) button(p, x, z, 1.4, c, d, .17);
      hospital(p);
      p.part(-5, 12.1, -12, q => { heart(q, 0, 0, 0, 2, '#ff5c80', { fat: 1 }); plus(q, 0, .1, .74, 1.6, WHITE); q.ball(-1.2, .95, .7, .3, '#ffd3de', { seg: 8, sz: .4, rz: .5, sy: .7 }); }, (g, t) => { const u = t % 1.15, b = Math.exp(-Math.pow((u - .15) / .09, 2)) + .7 * Math.exp(-Math.pow((u - .42) / .1, 2)); g.scale.setScalar(1 + b * .15); g.rotation.y = Math.sin(t * .7) * .22; });
      // gấu bông khổng lồ, tay phải vẫy
      p.at(7.4, .1, -6.7, 0, bear); p.solid(7.4, -5.6, 6, 7); round(p, 7.4, -5.6, 5, '#a9ddbb', .16, 20);
      p.part(9.75, 5.1, -6.4, q => { q.ball(.95, .95, .1, .8, FUR, { seg: 10, sy: 2, rz: -.8 }); q.ball(1.95, 2, .15, .86, FUR, { seg: 10 }); q.ball(1.98, 2.02, .8, .42, PINK, { seg: 9, sz: .4 }); q.cyl(.72, .7, .08, .9, .7, WHITE, { rz: -.8, seg: 14, r2: .92, flat: 1 }); }, (g, t) => { g.rotation.z = Math.sin(t * 2.2) * .16 - .1; });
      // xe cứu thương
      p.at(-10.9, .1, -3.6, PI / 2, ambulance); p.solid(-10.9, -3.6, 4.8, 2.4);
      p.part(-10.4, 2.72, -3.6, q => { q.box(0, 0, 0, .5, .1, 1.5, '#5b6478'); q.cyl(0, .08, -.42, .24, .34, '#ff4d5e', { seg: 9, flat: 1 }); q.cyl(0, .08, .42, .24, .34, '#4fa8ff', { seg: 9, flat: 1 }); }, (g, t) => { const k = Math.floor(t * 3) % 2; g.position.y = 2.74; g.scale.set(1, 1 + .3 * Math.abs(Math.sin(t * 9.4)), 1); g.rotation.y = k ? PI : 0; });
      // dây phơi thú bông vừa tắm xong
      for (const x of [12.2, 16.4]) { p.cyl(x, 0, -2.2, .13, 3.9, '#c98a4b', { seg: 7 }); p.post(x, -2.2, .25); p.ball(x, 3.95, -2.2, .2, '#ffd76e', { seg: 7 }); }
      p.box(14.3, 3.62, -2.2, 4.2, .05, .05, WHITE, { flat: 1 });
      p.part(14.3, 3.64, -2.2, q => { [['#ffb3c4', 'long'], ['#a9d8f5', 'round'], ['#ffd76e', 'tri']].forEach(([c, e], i) => { const x = -1.35 + i * 1.35; toy(q, x, -1.62, 0, 0, c, e, .92); for (const s of [-1, 1]) q.box(x + s * (e === 'long' ? .3 : .3), -.36, 0, .09, .5, .12, '#c98a4b'); }); }, (g, t) => { g.rotation.x = Math.sin(t * 1.9) * .22; });
      // cuộn chỉ và kim khâu khổng lồ
      p.at(14.2, .1, -7.6, 0, q => { q.cyl(0, 0, 0, 1.35, .35, '#d99a5b', { seg: 10 }); for (let i = 0; i < 5; i++) q.cyl(0, .35 + i * .38, 0, 1, .38, i % 2 ? '#b49cf0' : '#8763d9', { seg: 10, open: true, flat: 1 }); q.cyl(0, 2.25, 0, 1.35, .35, '#d99a5b', { seg: 10 }); q.cyl(.3, 2.3, .1, .1, 2.9, '#dfe6ee', { seg: 5, rz: -.35, r2: .13 }); q.ring(1.36, 5.28, .1, .26, .07, '#dfe6ee', { seg: 7 }); q.post(0, 0, 1.35); });
      // hàng ghế chờ khám
      p.bench(14.2, 5.6, -.95); p.at(14.2, 0, 5.6, -.95, q => { toy(q, -.7, .69, .02, 0, '#f4ece6', 'long', .95, r => plaster(r, -.17, 1.75, .14, .5, { rz: .6 })); toy(q, .55, .69, .02, 0, '#b88452', 'round', 1, r => { r.cyl(0, 1.12, .02, .39, .18, WHITE, { seg: 8, rz: -.15 }); }); });
      // ghế viên thuốc
      [[8, '#ff8fab'], [11, '#ffd76e']].forEach(([z, c]) => { p.cyl(-14.2, .62, z, .5, .9, c, { rz: PI / 2, seg: 9, open: true }); p.cyl(-14.2, .62, z, .5, .9, WHITE, { rz: -PI / 2, seg: 9, open: true }); p.ball(-15.1, .62, z, .5, c, { seg: 6 }); p.ball(-13.3, .62, z, .5, WHITE, { seg: 6 }); p.solid(-14.2, z, 2.8, 1); });
      // cây cối, đèn
      topiary(p, -15.2, -8.6, .85, '#4aa84e', '#6cc95a'); topiary(p, 5.4, -14.8, 1.1, '#6cc95a', '#8fd97a'); topiary(p, 14.4, -13.6, 1.15, '#57b84a', '#7dd068');
      p.lamp(-15.4, 15.4); p.lamp(15.4, 15.4); p.ball(14.6, .4, 10.4, .9, '#6cc95a', { seg: 7, sy: .8 });
      [[-15.2, 13.2, 0], [-14.4, 13.8, 1], [-13.6, 13.1, 2], [14.4, 12.8, 0], [15.1, 13.5, 1], [2.9, -3.1, 2], [3.4, -2.4, 0]].forEach(([x, z, c]) => bloom(p, x, 0, z, ['#ff7aa2', '#ffffff', '#ff9f43', '#b48cff'][c], .6));
    } });
})();


// Khu Tiệm Kem: cây kem ốc quế khổng lồ quay chậm, tiệm mái bánh kẹp kem, xe kem, bàn có dù
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const PINK = '#ff8fb0', CREAM = '#fff6e6', CHOCO = '#7d4a2f', MINT = '#7fdcc0', GOLD = '#ffd23f', RED = '#f2384f', VANI = '#ffe9a8', LILAC = '#b9a2f2', SKY = '#7ec8ff', WAFER = '#e8ae5f', WAFER2 = '#c07a35';
  const CANDY = [PINK, GOLD, MINT, LILAC, SKY];
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = (p, x, y, z, r, color, sy = 1) => p.raw(own('dot', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * sy, r, color);
  const flat = (p, x, y, z, r, color, n = 18) => p.raw(own('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, color, { flat: 1 });
  const face = (p, x, y, z, r, color, o) => p.raw(own('face', T => new T.CircleGeometry(1, 10)), x, y, z, r, r, r, color, { flat: 1, ...o });   // khoanh tròn quay về phía nam
  // mặt tròn xoay có mép gợn: rows hàng, at(j, góc) = [bán kính, độ cao]
  const lathe = (n, rows, at) => T => {
    const P = [], I = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, [r, y] = at(j, a, i); P.push(sin(a) * r, y, cos(a) * r); }
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, a + n, b, b, a + n, b + n); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  // viên kem tròn có "váy" gợn sóng ở chân (n = số múi)
  const scoop = (p, x, y, z, r, color, n = 9, o = {}) => p.raw(n < 7 ? own('nho' + n, lathe(n * 2, 4, (j, a) => [[.001, 1], [.72, .69], [1, 0], [1.13 + cos(a * n) * .1, -.46 - cos(a * n) * .08], [.7, -.62]][j])) : own('scoop' + n, lathe(n * 3, 7, (j, a) => {
    if (j < 5) { const f = j / 4 * 1.68; return [sin(f) + .001, cos(f)]; }
    const w = cos(a * n) * .5 + cos(a * 2 + 1) * .5; return j === 5 ? [1.12 + w * .07, -.36 - w * .05] : j === 6 ? [1.13 + w * .09, -.56 - w * .1] : [.72, -.66];
  })), x, y, z, r, r, r, color, { flat: 1, ...o });
  // nước xốt chảy trên đỉnh viên kem
  const sauce = (p, y, r, color) => p.raw(own('sauce', lathe(30, 4, (j, a, i) => { const L = .8 + [.12, .5, .12, .3, .1, .62, .12, .36, .1, .46][Math.floor(i / 3)] * (i % 3 === 1 ? 1 : .55), f = Math.min(1, j / 3) * L, R = j === 4 ? .97 : 1.05; return [sin(f) * R + .001, cos(f) * R]; })), 0, y, 0, r, r, r, color, { flat: 1 });
  // dải ốc quế chéo quanh thân nón
  const lattice = (p, y, R, H, color) => p.raw(own('lat', T => {
    const P = [], N = [], I = [], S = 7;
    for (const d of [-1, 1]) for (let k = 0; k < 9; k++) for (let i = 0; i <= S; i++) {
      const u = .1 + .9 * i / S, a = k / 9 * 2 * PI + d * 1.5 * Math.log(u + .25), w = .035 / u ** .6;
      for (const e of [-1, 1]) { const b = a + e * w, r = u * 1.025 + .008; P.push(sin(b) * r, u, cos(b) * r); N.push(sin(b), -.35, cos(b)); }
      if (i < S) { const q = P.length / 3 - 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }), 0, y, 0, R, H, R, color, { flat: 1 });
  // que kem
  const pop = (p, x, y, z, s, a, b, o = {}) => p.at(x, y, z, o.ry || 0, q => {
    const g = own('pop', T => { const h = new T.Shape(); h.moveTo(-.42, 0); h.lineTo(.42, 0); h.lineTo(.42, 1.25); h.absarc(0, 1.25, .42, 0, PI, false); return new T.ExtrudeGeometry(h, { depth: .22, bevelSize: .08, bevelThickness: .08, bevelSegments: 1, curveSegments: 4 }).translate(0, .08, -.11); });
    q.box(0, -.75, 0, .22, .85, .12, '#e3bd85'); q.raw(g, 0, 0, 0, 1, 1, 1, a, { top: b, flat: 1 });
    for (const e of [-1, 1]) q.raw(own('vach', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), e * .18, .4, .2, .1, .85, 1, '#ffffff', { flat: 1 });
    if (o.solid) q.post(0, 0, .5);
  }, s);
  // kem tươi xoắn
  const swirl = (p, y, r, color) => p.raw(own('xoan', lathe(11, 9, (j, a) => { const [R, h] = [[.001, 2.35], [.26, 1.85], [.24, 1.55], [.56, 1.35], [.6, 1.12], [.45, .98], [.86, .72], [.88, .42], [.68, .22], [.78, 0]][j]; return [R, h + sin(a) * .07 * (j > 0)]; })), 0, y, 0, r, r, r, color, { flat: 1 });
  const minicone = (p, x, y, z, s, a, b) => p.at(x, y, z, 0, q => { q.cone(0, 1, 0, .34, 1, WAFER, { seg: 6, rx: PI }); scoop(q, 0, 1.2, 0, .36, a, 5); if (b) scoop(q, 0, 1.62, 0, .29, b, 5); }, s);

  // bỏ các mặt úp xuống đất (máy quay luôn ở trên cao, không bao giờ thấy) cho nhẹ máy
  const got = p => { const P = p.P, I = [], v = (i, k) => P[i * 3 + k]; for (let t = 0; t < p.I.length; t += 3) { const [a, b, c] = p.I.slice(t, t + 3), ux = v(b, 0) - v(a, 0), uy = v(b, 1) - v(a, 1), uz = v(b, 2) - v(a, 2), wx = v(c, 0) - v(a, 0), wy = v(c, 1) - v(a, 1), wz = v(c, 2) - v(a, 2), nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, L = Math.hypot(nx, ny, nz); if (L > 1e-7 && ny / L > -.86) I.push(a, b, c); } p.I = I; };

  const KEMQUE = (() => { const o = (x, a, b) => `<path d="M${x - 15} 52h30L${x} 92z" fill="#e8ae5f"/><path d="M${x - 10} 56l16 18M${x + 10} 56l-16 18" stroke="#c07a35" stroke-width="2.500"/><circle cx="${x}" cy="28" r="13" fill="${b}"/><path d="M${x - 18} 48a18 17 0 0 1 36 0q-4 9-9 2-4 8-9 0-5 8-9 0-5 7-9-2z" fill="${a}"/><circle cx="${x}" cy="13" r="4.500" fill="#f2384f"/>`; return `<svg viewBox="0 0 200 100"><rect width="200" height="100" rx="12" fill="#ff8fb0"/><rect x="4" y="4" width="192" height="92" rx="9" fill="#fff6e6"/>${o(38, '#ff8fb0', '#ffe9a8')}${o(100, '#7fdcc0', '#ff8fb0')}${o(162, '#b9a2f2', '#7d4a2f')}<g fill="#ffd23f"><circle cx="69" cy="24" r="4"/><circle cx="131" cy="24" r="4"/><circle cx="69" cy="80" r="4"/><circle cx="131" cy="80" r="4"/></g></svg>`; })();
  C.block({ id: 'icecream', at: [1, 4], name: 'Tiệm Kem', icon: '🍦', ground: '#d5f3ea', high: 16.2,
    build(p) {
      // ---- sân: cây kem lớn vẽ phẳng trên nền, sàn ca rô trước tiệm
      p.slab(0, -3, 30, 4.4, '#fff6ee', .06); for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) p.raw(own('sq', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), -14.25 + i * 1.5, .075, -4.45 + j * 1.45, 1.5, 1, 1.45, '#ffc6d6', { flat: 1 });
      const tri = (x0, z0, x1, z1, x2, z2, y, color) => { const T = p.T, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x0, 0, z0, x1, 0, z1, x2, 0, z2], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); p.raw(g, 0, y, 0, 1, 1, 1, color, { flat: 1 }); };
      flat(p, 0, .06, 3.1, 2.5, '#fff3c9', 22); flat(p, -2.2, .075, 5.6, 2.5, '#ffd0de', 22); flat(p, 2.2, .09, 5.6, 2.5, '#c9bdf5', 22);
      tri(-4.2, 7, 0, 15, 4.2, 7, .105, '#f3cd92'); for (let i = 0; i < 4; i++) { const u = i / 4, x = -4.2 + 8.4 * u; for (const s of [-1, 1]) { const a = s * x, k = 1 - u, bx = a + s * 4.2 * k, bz = 7 + 8 * k, dx = s * .16; if (s > 0) tri(a, 7, bx, bz, a + dx, 7, .12, '#dfab66'); else tri(a + dx, 7, bx, bz, a, 7, .12, '#dfab66'); } }
      p.slab(0, 7, 8.8, .5, '#dfab66', .13);

      // ---- cây kem khổng lồ
      const X = 1.8, Z = -9.2;
      const puddle = own('pud', lathe(24, 1, (j, a) => j ? [1 + sin(a * 5) * .08 + sin(a * 3 + 1) * .08, 0] : [.001, 0])); p.raw(puddle, X, .12, Z, 3.7, 1, 3.7, PINK, { flat: 1 });
      p.cyl(X, 0, Z, 2.75, .75, '#ffffff', { seg: 18, r2: 2.55, solid: true }); p.cyl(X, .75, Z, 2.2, .4, MINT, { seg: 18, r2: 2.05 }); p.cyl(X, 1.1, Z, 1.5, 1.7, CREAM, { seg: 14, r2: 1.05, open: 1 }); p.cyl(X, 2.6, Z, 1.2, .28, GOLD, { seg: 16, r2: 1.1 });
      for (let i = 0; i < 12; i++) face(p, X + sin(i * PI / 6) * 2.68, .42, Z + cos(i * PI / 6) * 2.68, .22, CANDY[i % 5], { ry: i * PI / 6 });
      p.part(X, 1.2, Z, o => o.at(0, 0, 0, 0, q => {
        q.cyl(0, 6.2, 0, 2.75, 6.2, WAFER, { seg: 20, rx: PI, flat: 1, r2: .01, open: 1 }); lattice(q, 0, 2.75, 6.2, WAFER2);
        q.cyl(0, 5.7, 0, 2.72, .85, '#f0bd72', { seg: 22, r2: 2.98, open: 1 }); q.cyl(0, 6.35, 0, 3.02, .22, WAFER2, { seg: 22, open: 1 });
        scoop(q, 0, 8.1, 0, 2.95, '#ff7fa8', 8, { top: '#ffb3cb' }); scoop(q, 0, 10.75, 0, 2.4, '#63d3b2', 7, { top: '#b4f2dc' }); scoop(q, 0, 12.95, 0, 1.9, '#ffe08a', 7, { top: '#fff4cf' });
        sauce(q, 12.95, 1.9, CHOCO); q.ball(0, 15.25, 0, .52, RED, { seg: 10 }); dot(q, .2, 15.5, .38, .11, '#ffffff'); q.cyl(0, 15.65, 0, .06, .85, '#4a8f3c', { seg: 5, rz: -.35 });
        for (const s of [0, PI]) q.at(0, 8.15, 0, s, w => {                                              // gương mặt cười, có cả hai phía
          for (const e of [-1, 1]) { dot(w, e * .85, .3, 2.74, .29, '#3a2438', 1.3); face(w, e * .85 + .08, .46, 3.02, .09, '#ffffff'); face(w, e * 1.5, -.2, 2.72, .3, '#ff4f82', { ry: e * .5, rx: .05 }); }
          w.raw(own('cuoi', T => new T.TorusGeometry(1, .19, 4, 7, PI)), 0, .02, 2.9, .4, .36, .4, '#3a2438', { rz: PI, flat: 1 });
        });
        for (let i = 0; i < 8; i++) { const a = i * 2.4, f = .75 + (i % 5) * .16, r = 2.44; q.box(sin(a) * sin(f) * r, 10.75 + cos(f) * r - .05, cos(a) * sin(f) * r, .36, .13, .13, CANDY[i % 5] === MINT ? '#ffffff' : CANDY[i % 5], { ry: a, rz: i }); }
        q.cyl(-1.25, 13.4, -.5, .27, 3, '#d9924a', { seg: 9, rz: .42 }); for (let i = 0; i < 4; i++) q.cyl(-1.25 - sin(.42) * (1 + i * .5), 13.4 + cos(.42) * (1 + i * .5), -.5, .3, .14, CHOCO, { seg: 7, rz: .42, open: 1 });
        q.box(1.15, 13.6, -.45, 1.25, 1.9, .16, WAFER, { rz: -.4 }); for (let i = 0; i < 3; i++) q.box(1.15 + sin(.4) * (.7 + i * .45), 13.6 + cos(.4) * (.7 + i * .45), -.45, 1.27, .08, .2, WAFER2, { rz: -.4 });
      }, .88), (g, t) => { g.rotation.y = t * .3; });
      // hoa tuyết bay vòng quanh
      const flake = own('tuyet', T => { const h = new T.Shape(); for (let i = 0; i < 12; i++) { const a = i * PI / 6, r = i % 2 ? .26 : 1; h[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } return new T.ExtrudeGeometry(h, { depth: .12, bevelEnabled: false }).translate(0, 0, -.06); });
      p.part(X, 0, Z, q => { for (let i = 0; i < 5; i++) { const a = i * PI / 2.5; q.raw(flake, sin(a) * 4.3, 4.6 + (i * 3.1) % 8, cos(a) * 4.3, .62, .62, .62, i % 2 ? '#ffffff' : '#8fdcff', { ry: a, flat: 1 }); } }, (g, t) => { g.rotation.y = -t * .45; g.position.y = sin(t * 1.4) * .5; });

      // ---- tiệm, mái là bánh kẹp kem
      const S = -8, D = -11, F = -7.2, H = 4.1;
      p.box(S, 0, D, 11, .35, 8, '#cfa27c'); p.soft(S, 0, D, 10.4, H + .1, 7.6, '#fff0c9', { b: .35, solid: true });
      for (let i = 0; i < 13; i++) p.raw(own('vach', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), S - 4.8 + i * .8, .35, F + .05, .4, 1, 1, PINK, { flat: 1 });
      p.box(S, 1.32, F + .03, 10.2, .14, .12, '#ffffff');
      p.soft(S, H, D, 11.6, .7, 8.8, '#8a5233', { b: .25 }); p.box(S, H + .6, D, 11.2, .6, 8.4, '#fffaf0'); p.box(S, H + 1.15, D, 11.3, .6, 8.5, PINK); p.soft(S, H + 1.65, D, 11.6, .7, 8.8, '#8a5233', { b: .25 });
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) flat(p, S - 4.4 + i * 2.2, H + 2.37, D - 2.7 + j * 2.5, .28, '#5a3220', 6);
      for (const [y, l, z, c] of [[H + .95, .95, F + .5, '#fffaf0'], [H + 1.35, .62, F + .62, PINK]]) {                 // kem chảy ra khỏi bánh kẹp
        const T = p.T, P = [], I = [], n = 27; for (let i = 0; i <= n; i++) { const x = S - 5.6 + i / n * 11.2, v = Math.abs(sin(i / n * PI * 9)) ** .6, L = l * (.25 + v * [.75, .35, 1, .5, .8, .3, .95, .55, .7][Math.min(8, Math.floor(i / 3))]); P.push(x, y, z - .3, x, y - L * .4, z + .06, x, y - L, z - .02); if (i < n) for (let j = 0; j < 2; j++) { const k = i * 3 + j; I.push(k, k + 1, k + 3, k + 1, k + 4, k + 3); } }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 });
      }
      p.sign(S, H + 2.75, F - .3, 'TIỆM KEM', { w: 6.6, h: 1.5, bg: '#ff6f9c', fg: '#ffffff', frame: '#ffffff' }); p.sign(S, H + 2.75, F - .48, 'TIỆM KEM', { w: 6.6, h: 1.5, bg: '#ff6f9c', fg: '#ffffff', board: false, ry: PI }); p.sign(S - 1.9, .75, D - 3.84, KEMQUE, { w: 5.8, h: 2.9, ry: PI }); p.window(S + 3.1, 1.5, D - 3.82, 2, 1.8, PI, PINK); for (const s of [-1, 1]) { p.cyl(S + s * 2.4, H + 2.2, F - .5, .1, .7, '#ffffff', { seg: 6 }); pop(p, S + s * 4.5, H + 2.9, F - .5, 1.15, s < 0 ? SKY : LILAC, s < 0 ? '#ffffff' : PINK); }
      // quầy kem: ô cửa tối, chim cánh cụt đứng bán, sáu thùng kem
      const Q = S - 1.9; p.box(Q, 1.45, F + .02, 6, 2.1, .1, '#ffcf7a', { top: '#fff2c4', flat: 1 }); for (let i = 0; i < 3; i++) p.box(Q - 1.9 + i * 1.9, 2.75, F + .1, 1.5, .1, .2, CREAM); for (let i = 0; i < 6; i++) p.box(Q - 2.4 + i * .96, 2.85, F + .16, .3, .42, .1, CANDY[i % 5]);
      p.box(Q, 0, F + 1.45, 6.2, 1.25, 1, '#ffffff', { solid: true }); for (let i = 0; i < 6; i++) face(p, Q - 2.5 + i, .62, F + 1.97, .3, CANDY[i % 5]); p.box(Q, 1.25, F + 1.45, 6.5, .14, 1.3, WAFER2);
      for (let i = 0; i < 5; i++) { const x = Q - 2.4 + i * 1.2; p.cyl(x, 1.39, F + 1.55, .46, .3, '#dfe9f2', { seg: 9, r2: .52, open: 1 }); scoop(p, x, 1.82, F + 1.55, .42, ['#ff8fb0', CHOCO, '#ffe08a', '#63d3b2', LILAC][i], 5); }
      p.awning(Q, 3.5, F, 6.6, 1.7, MINT, '#ffffff');
      p.door(S + 3.4, .1, F + .04, 1.8, 2.8, '#ff7fa8'); face(p, S + 3.4, 2, F + .19, .56, '#ffffff'); face(p, S + 3.4, 2, F + .21, .44, '#bfeaff'); p.awning(S + 3.4, 3.3, F, 2.7, 1.2, PINK, '#ffffff');
      p.window(S - 5.24, 1.6, D, 3.4, 1.6, -PI / 2, '#ffffff');
      p.part(Q + .6, 1.25, F + .55, q => {
        q.ball(0, .72, 0, .52, '#4a63a0', { seg: 8, sy: 1.35 }); q.ball(0, .62, .17, .41, '#ffffff', { seg: 8, sy: 1.3 }); for (const e of [-1, 1]) { q.ball(e * .16, 1.08, .42, .07, '#2b2140', { seg: 5 }); face(q, e * .3, .94, .43, .08, '#ff9fb2', { ry: e * .6 }); q.ball(e * .56, .78, .08, .15, '#4a63a0', { seg: 6, sy: 2.3, rz: e * .75 }); }
        q.cone(0, .94, .46, .1, .24, '#ffab2e', { seg: 6, rx: PI / 2 }); q.cyl(0, 1.32, 0, .34, .3, '#ffffff', { seg: 10, r2: .4 }); q.cyl(0, 1.3, 0, .37, .1, PINK, { seg: 10 });
        q.at(.78, .95, .18, 0, w => minicone(w, 0, 0, 0, .6, PINK));
      }, (g, t) => { g.rotation.z = sin(t * 2.6) * .13; g.position.y = 1.25 + Math.abs(sin(t * 2.6)) * .1; });

      // ---- xe kem
      p.at(10.4, 0, -6.2, 0, q => {
        q.solid(0, 0, 8.2, 3.4);
        q.box(0, .55, 0, 7.8, .3, 3, '#5b6478'); q.soft(1.1, .75, 0, 5.9, 3.5, 3.3, '#fffaf0', { b: .4 }); q.soft(-2.75, .75, 0, 2.5, 1.55, 3.2, '#ff8fb0', { b: .4 }); q.soft(-2.35, 1.9, 0, 1.75, 1.75, 3, '#ff8fb0', { b: .4 });
        q.box(-3.18, 2.2, 0, .14, 1.05, 2.4, '#a9e4ff', { rz: -.08 }); q.box(-2.4, 2.2, 1.46, 1.05, .95, .1, '#a9e4ff', { top: '#e2f7ff' });
        q.box(1.1, .95, 1.64, 5.5, .75, .06, PINK); for (let i = 0; i < 9; i++) face(q, -1.35 + i * .61, 1.7, 1.69, .31, PINK);   // viền sóng
        q.box(.7, 2.05, 1.64, 3.3, 1.35, .08, '#ffcf7a', { top: '#fff2c4', flat: 1 }); q.box(.7, 1.95, 1.9, 3.6, .13, .65, WAFER2); [[PINK, 0], [CHOCO, 0], [MINT, 0]].forEach(([a, b], i) => minicone(q, -.3 + i, 2.05, 1.95, .62, a, b)); q.awning(.7, 3.6, 1.6, 3.9, 1.3, PINK, '#ffffff');
        q.sign(3.18, 2.1, 1.72, 'KEM', { w: 1.35, h: .8, bg: '#ffd23f', fg: '#c93f63', frame: '#ffffff' });
        for (const x of [-2.6, 2.6]) for (const s of [1, -1]) { q.cyl(x, .72, s * 1.35 - .22, .72, .44, '#3d4358', { seg: s > 0 ? 14 : 8, rx: PI / 2 }); if (s > 0) { q.cyl(x, .72, 1.55, .42, .08, '#ffffff', { seg: 10, rx: PI / 2 }); face(q, x, .72, 1.65, .17, GOLD); } }
        for (const s of [-1, 1]) dot(q, -3.95, 1.35, s * 1.05, .3, '#fff3a0'); q.box(-4, .65, 0, .3, .35, 3.12, '#ffffff');
        q.sign(1.1, 1.25, -1.68, KEMQUE, { w: 5, h: 2.5, ry: PI });
        for (let i = 0; i < 8; i++) q.box(-1.4 + i * .72, 4.2, 1.35, .24, .24, .24, CANDY[i % 5], { ry: .78 });
        q.cyl(1.1, 4.2, 0, .95, .3, GOLD, { seg: 12 }); q.cyl(1.1, 4.4, 0, .5, 1.3, WAFER, { seg: 12, r2: .95 }); q.ring(1.1, 5.65, 0, .95, .13, WAFER2, { rx: PI / 2, seg: 12 });
      });
      p.part(11.5, 5.6, -6.2, q => { swirl(q, 0, 1.25, '#fff8ea'); q.box(.55, 1.2, .1, .22, 1.6, .5, CHOCO, { rz: -.35 }); dot(q, 0, 2.75, 0, .28, RED); }, (g, t) => { g.rotation.y = t * 1.2; g.scale.y = 1 + sin(t * 3) * .05; });

      // ---- bàn có dù
      const table = (x, z, a, b) => {
        p.box(x, 0, z, .8, .1, .8, '#ffffff'); p.cyl(x, 0, z, .09, 3.3, '#ffffff', { seg: 5, open: 1 }); p.cyl(x, .95, z, .85, .12, CREAM, { seg: 12 }); p.post(x, z, .9);
        for (let i = 0; i < 8; i++) p.raw(own('sec', T => new T.CylinderGeometry(.03, 1, 1, 2, 1, true, 0, PI / 4).translate(0, .5, 0)), x, 2.75, z, 1.75, .95, 1.75, i % 2 ? a : b, { ry: i * PI / 4, flat: 1 });
         for (let i = 0; i < 8; i++) { const c = (i + .5) * PI / 4; p.raw(own('diem', T => new T.CircleGeometry(1, 4, PI, PI)), x + sin(c) * 1.63, 2.78, z + cos(c) * 1.63, .66, .4, 1, i % 2 ? a : b, { ry: c, flat: 1 }); } dot(p, x, 3.75, z, .18, GOLD);
        for (const s of [-1, 1]) { p.cyl(x, 0, z + s * 1.45, .1, .6, '#ffffff', { seg: 5, open: 1 }); p.cyl(x, .58, z + s * 1.45, .42, .16, a, { seg: 9 }); p.post(x, z + s * 1.45, .4); }
        p.cyl(x - .4, 1.07, z + .35, .12, .2, '#7ec8ff', { seg: 7, r2: .26, open: 1 }); scoop(p, x - .4, 1.36, z + .35, .27, a === '#ffffff' ? b : a, 5);
      };
      table(14.1, 2.2, PINK, '#ffffff'); table(14.1, 8.8, MINT, '#ffffff'); table(-14.7, 12.4, GOLD, '#ffffff');

      // ---- hàng rào que kem, cây, đèn
      [[4.8, SKY, '#ffffff'], [6.3, PINK, VANI], [7.8, MINT, SKY], [9.3, GOLD, PINK]].forEach(([x, a, b], i) => pop(p, x, .7, -15.4, 1.35 + (i % 2) * .25, a, b, { solid: 1 }));
      for (const [x, z, c] of [[15.2, -11.6, '#ffb3cf'], [-15, -4.4, '#9be3b4']]) { p.cyl(x, 0, z, .42, 1.9, WAFER, { seg: 8, r2: .62 }); p.post(x, z, .6); scoop(p, x, 2.6, z, 1.15, c, 5, { top: '#ffffff' }); scoop(p, x, 3.65, z, .85, '#fff4cf', 5); dot(p, x, 4.65, z, .22, RED); }   // cây kem
      for (const s of [-1, 1]) { p.lamp(s * 15.6, 15.4); for (let i = 0; i < 3; i++) { const x = s * 14.1 + cos(i * 2.1) * .9, z = (s < 0 ? 8.2 : 13.4) + sin(i * 2.1) * .7; p.cyl(x, 0, z, .05, .55, '#4aa84e', { seg: 4, open: 1 }); dot(p, x, .62, z, .28, ['#ffffff', '#ff7aa2', GOLD, LILAC][i], .6); } }
      for (let i = 0; i < 4; i++) p.box((i % 2 ? 1 : -1) * (12.4 + (i * 1.3) % 3.6), .05, -.2 + i * 4.1, .8, .12, .2, CANDY[i % 5], { ry: i * 1.3 });   // cốm rắc
      got(p); p.parts.slice(1).forEach(a => got(a.q));
    } });
})();


// Khu Thư Viện: toà nhà xếp bằng những quyển sách khổng lồ, mái là quyển sách úp, đèn đọc sách to soi trang sách đang lật
(function () {
  const C = G.CITY, PI = Math.PI, CREAM = '#fff4d8', LINE = '#e6d3a8', GOLD = '#ffd766', WOOD = '#b9824f';

  // sách nằm, gáy quay về nam, (x, y, z) là tâm đáy
  const lying = (p, x, y, z, w, h, d, color, ry = 0, dark = '#ffffff') => p.at(x, y, z, ry, q => {
    q.box(0, .2, -.15, w - .5, h - .4, d - .5, CREAM);
    for (let i = 1; i < 4; i++) q.box(0, h * i / 4, -.13, w - .44, .05, d - .44, LINE);
    q.box(0, 0, 0, w, .22, d, color); q.box(0, h - .22, 0, w, .22, d, color);
    q.soft(0, -.02, d / 2 - .1, w + .06, h + .04, .7, color, { b: .3 });
    for (const s of [-1, 1]) for (const k of [0, .42]) q.box(s * (w / 2 - .75 - k), .02, d / 2 + .22, .16, h - .02, .16, dark);
  });
  // sách đứng, gáy quay về nam
  const standing = (p, x, z, w, h, d, color, band, o = {}) => p.at(x, o.y || 0, z, o.ry || 0, q => {
    q.box(0, .15, -.1, w - .36, h - .35, d - .3, CREAM); for (const s of [-1, 1]) q.box(s * (w / 2 - .1), 0, 0, .2, h, d, color);
    q.soft(0, 0, d / 2 - .1, w + .06, h + .04, .6, color, { b: .25 });
    for (const y of [.09, .14, .8, .85]) q.box(0, h * y, d / 2 + .17, w * .8, .17, .14, band);
    if (o.icon) { q.cyl(0, h * .52, d / 2 + .1, w * .42, .16, '#fff4d8', { seg: 18, rx: PI / 2, flat: 1 }); q.sign(0, h * .52 - w * .4, d / 2 + .29, o.icon, { w: w * .8, h: w * .8, bg: 'none', board: false }); }
    if (!o.y) q.solid(0, 0, w, d);
  });
  // thanh tròn nối hai điểm
  const rod = (p, a, b, r, color, seg = 10) => { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d); p.cyl(a[0], a[1], a[2], r, L, color, { seg, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const pencil = (p, x, y, z, r, h, color) => { p.cyl(x, y, z, r, h, color, { seg: 6 }); p.cyl(x, y, z, r * 1.06, h * .09, '#ff9fb2', { seg: 8 }); p.cyl(x, y + h * .09, z, r * 1.1, h * .05, '#d5dbe6', { seg: 8 }); p.cone(x, y + h, z, r, r * 2.1, '#ffe3b8', { seg: 6 }); p.cone(x, y + h + r * 1.4, z, r * .36, r * .75, '#3a2f55', { seg: 6 }); };

  C.block({ id: 'library', at: [3, 1], name: 'Thư Viện', icon: '📚', ground: '#f0dcb4', high: 15.6,
    build(p) {
      const X = -2.5, Z = -10;
      // ---- nền, lối vào, thảm kể chuyện (phẳng)
      p.slab(X, Z + .3, 16, 12, '#d9c4a0', .14); p.slab(X, -1.6, 4.2, 5.6, '#e6bd86', .15);
      p.disc(0, 8, 6.2, '#e9b87c', .13, { seg: 28 }); p.disc(0, 8, 5.7, '#fbeccb', .15, { seg: 28 }); p.disc(0, 8, 3.4, '#f3cf97', .17, { seg: 28 }); p.disc(0, 8, 3, '#fbeccb', .19, { seg: 28 });

      // ---- ba quyển sách nằm chồng lên nhau làm nhà
      lying(p, X, .1, Z, 14, 4.1, 8.6, '#e8604c', 0, GOLD); p.solid(X, Z, 14, 9.2);
      lying(p, X + .25, 4.2, Z, 12.8, 2.5, 8, '#2b8c98', .05, GOLD);
      lying(p, X - .2, 6.7, Z - .1, 11.8, 2.2, 7.6, '#ffc23f', -.06, '#fff4d8');
      const f = Z + 4.55;
      p.at(X + .25, 4.2, Z, .05, q => q.sign(0, .36, 4.32, 'THƯ VIỆN', { w: 8.4, h: 1.8, bg: 'none', fg: '#fff3c4', board: false }));
      p.at(X - .2, 6.7, Z - .1, -.06, q => { for (const s of [-1, 1]) for (const k of [1.35, 3.05]) { q.cyl(s * k, 1.1, 3.9, .7, .28, '#fff4d8', { seg: 16, rx: PI / 2, flat: 1 }); q.cyl(s * k, 1.1, 3.95, .54, .26, '#7fd3f5', { seg: 16, rx: PI / 2, flat: 1 }); q.box(s * k, .62, 4.2, .08, .96, .06, '#fff4d8'); q.box(s * k, 1.06, 4.2, .96, .08, .06, '#fff4d8'); } });

      // ---- mái: quyển sách mở úp xuống, sống sách là nóc
      const y0 = 8.85, H = 3.7, W = 6.9, an = Math.atan2(H, W), L = Math.hypot(H, W);
      p.roof(X, y0, Z, 11.6, 3.1, 7, '#ffeec4');
      for (const s of [-1, 1]) {
        const cx = X + s * W / 2, rz = -s * an;
        p.box(cx, y0 + H / 2 - .28, Z, L - .5, .34, 8.1, CREAM, { rz }); p.box(cx, y0 + H / 2 - .16, Z, L - .4, .05, 8.16, LINE, { rz });
        p.box(cx, y0 + H / 2, Z, L, .26, 8.8, '#6b5bd2', { rz }); for (const e of [-1, 1]) p.box(cx, y0 + H / 2 + .03, Z + e * 3.9, L * .96, .26, .22, GOLD, { rz });
      }
      p.soft(X, y0 + H - .22, Z, 1.3, .55, 8.9, '#5646bd', { b: .22 });
      // cửa tròn trên mái và mọt sách đeo kính thò ra
      p.ring(X, y0 + 1.35, Z + 3.56, 1.05, .16, '#c9603f', { seg: 16 }); p.ball(X, y0 + 1.35, Z + 3.5, 1, '#4a3a63', { seg: 14, sz: .08 });
      p.part(X, y0 + 1.1, Z + 3.4, q => {
        const g = ['#8fd957', '#75c545']; for (let i = 0; i < 4; i++) q.ball(0, -.1 + (i > 1 ? (i - 1) * .16 : 0), i * .48, .52, g[i % 2], { seg: 9 });
        q.ball(0, .72, 1.95, .72, g[0], { seg: 11 });
        for (const s of [-1, 1]) { q.ball(s * .27, .85, 2.55, .19, '#ffffff', { seg: 9 }); q.ball(s * .26, .84, 2.7, .1, '#2b2140', { seg: 7 }); q.ring(s * .29, .85, 2.7, .27, .045, '#ff4d5e', { seg: 11 }); q.ball(s * .5, .5, 2.42, .12, '#ff9fb2', { seg: 7, sz: .5 }); rod(q, [s * .22, 1.3, 1.95], [s * .42, 1.85, 2], .045, '#4f9e30', 5); q.ball(s * .42, 1.9, 2, .13, '#ffd23f', { seg: 7 }); }
        q.box(0, .85, 2.7, .1, .06, .06, '#ff4d5e'); q.box(0, .42, 2.6, .3, .07, .08, '#a8434f');
      }, (g, t) => { const u = .5 + .5 * Math.sin(t * 1.1); g.position.z = C.blocks.library.lz + (u * u - 1) * 1.5; g.rotation.y = Math.sin(t * 1.7) * .22; g.rotation.x = Math.sin(t * 2.3) * .05; });

      // mặt sau và mặt bên cũng có hình: ruy băng đánh dấu trang, hình trên bìa
      p.box(X + 3, 2.2, Z - 4.42, 1, 4.6, .1, '#ff4d5e'); for (const s of [-1, 1]) p.box(X + 3 + s * .25, 1.75, Z - 4.42, .5, .6, .1, '#ff4d5e', { rz: s * .5 });
      p.sign(X, y0 + .35, Z - 3.6, '📚', { w: 2, h: 2, bg: 'none', board: false, ry: PI }); p.sign(-15.36, 2.4, Z, '🚀', { w: 3.4, h: 3.4, bg: 'none', board: false, ry: -PI / 2 });

      // ---- cửa vào, mái hiên là trang sách, hai cột bút chì
      p.door(X, .1, f + .02, 2.1, 2.9, '#6b5bd2'); p.sign(X, 1.6, f + .2, '📖', { w: 1, h: 1, bg: 'none', board: false });
      for (const s of [-1, 1]) {
        pencil(p, X + s * 1.75, .1, f + 1.15, .27, 2.75, s < 0 ? '#ffc23f' : '#54b6e8'); p.post(X + s * 1.75, f + 1.15, .4);
        p.box(X + s * 1.12, 3.52, f + .75, 2.4, .2, 2, '#54b6e8', { rz: -s * .3 }); p.box(X + s * 1.1, 3.42, f + .75, 2.2, .12, 1.8, CREAM, { rz: -s * .3 });
        // cửa kính nhìn thấy kệ sách
        const wx = X + s * 4.25; p.box(wx, .75, f - .08, 2.9, 2.75, .3, CREAM); p.box(wx, .92, f, 2.55, 2.4, .26, '#7a4a35');
        const cs = ['#54b6e8', '#ffc23f', '#7ccf5f', '#ff8fab', '#fff4d8', '#9a86f0'];
        for (let r = 0; r < 2; r++) { p.box(wx, .92 + r * 1.2, f + .1, 2.55, .12, .36, WOOD); for (let i = 0; i < 7; i++) p.box(wx - 1.05 + i * .35, 1.04 + r * 1.2, f + .13, .28, .68 + ((i * 5 + r * 3) % 4) * .08, .22, cs[(i * 2 + r + (s > 0 ? 3 : 0) + (i > 2 ? 1 : 0)) % 6]); }
        p.box(wx, .5, f + .2, 3.1, .3, .62, WOOD); p.flowers(wx, f + 1.2, 3, 2.8, .7);
      }

      // ---- giá sách khổng lồ bên trái, mèo ngủ trên cao
      standing(p, -10.75, Z + .2, 1.9, 8.4, 6.4, '#58b368', '#fff4d8', { icon: '🌻' }); standing(p, -12.65, Z + .5, 1.7, 6.8, 6, '#ff8fab', '#fff4d8', { icon: '⭐' }); standing(p, -14.45, Z + .1, 1.7, 7.7, 6.2, '#4f8fe0', GOLD, { icon: '🚀' });
      p.at(-12.65, 6.8, Z + 2, 0, q => { const c = '#ffb04d'; q.ball(0, .42, -.3, .72, c, { seg: 9, sy: .65, sz: 1.35 }); q.ball(0, .62, .75, .48, c, { seg: 9 }); for (const s of [-1, 1]) { q.cone(s * .27, .92, .72, .18, .38, c, { seg: 4 }); q.box(s * .18, .64, 1.2, .17, .05, .05, '#5a3a22'); } q.ball(0, .52, 1.2, .07, '#ff7a8a', { seg: 6 }); q.ball(.62, .25, .1, .16, '#f0933a', { seg: 7, sz: 4 }); });

      // ---- quyển sách mở trên bệ, trang tự lật, chữ bay lên
      const bx = 10, bz = -5.2;
      p.disc(bx, bz, 4.6, '#ffe58a', .16, { seg: 28 });
      p.box(bx, .1, bz, 7, .7, 4.9, WOOD); p.solid(bx, bz, 7.2, 5); p.box(bx, .78, bz, 7.12, .16, 4.8, '#e8604c');
      for (const s of [-1, 1]) { p.box(bx + s * 1.66, .94, bz, 3.24, .42, 4.4, CREAM); for (const y of [1.05, 1.2]) p.box(bx + s * 1.66, y, bz, 3.3, .04, 4.46, LINE); }
      const line = (x, w, k, c) => p.slab(x, bz - 1.4 + k * .55, w, .2, c, 1.4);
      p.sign(bx - 1.66, 1.4, bz + .5, '🐢', { w: 2.1, h: 2.1, bg: 'none', board: false, rx: -PI / 2 }); line(bx - 1.66, 2.3, 4, '#9a86f0'); line(bx - 1.66, 1.6, 5, '#9a86f0');
      p.sign(bx + 1.66, 1.4, bz + .5, '🌈', { w: 2.1, h: 2.1, bg: 'none', board: false, rx: -PI / 2 }); line(bx + 1.66, 2.3, 4, '#ff9f43'); line(bx + 1.66, 1.6, 5, '#ff9f43');
      p.part(bx, 1.42, bz, q => { q.box(1.58, 0, 0, 3.1, .05, 4.3, '#fffaf0'); q.box(1.58, -.02, 0, 2.4, .09, .2, '#7fd3f5'); q.box(1.58, -.02, .6, 2.4, .09, .2, '#ff8fab'); q.box(1.58, -.02, -.6, 2.4, .09, .2, '#7ccf5f'); },
        (g, t) => { const u = Math.min(1, (t % 4.5) / 2), e = u * u * (3 - 2 * u); g.rotation.z = .02 + e * (PI - .04); });
      p.part(bx, 3.4, bz - .3, q => { [['A', -2.1, .2, '#ff6b57'], ['B', 0, 1.1, '#2fa6b5'], ['C', 2.1, .3, '#8a74ea']].forEach(([c, x, y, col]) => { q.soft(x, y, 0, 1.25, 1.25, .5, col, { b: .18 }); q.sign(x, y + .1, .27, c, { w: 1.05, h: 1.05, bg: 'none', fg: '#ffffff', board: false }); }); for (const [x, y] of [[-1.1, 2], [1.2, 2.2], [-3, 1.6], [3, 1.7]]) q.ball(x, y, 0, .14, '#ffd23f', { seg: 6 }); },
        (g, t) => { g.position.y = 3.4 + Math.sin(t * 1.6) * .28; g.rotation.y = Math.sin(t * .8) * .25; });

      // ---- đèn đọc sách to
      const T1 = '#ff8a3d', T2 = '#fff4d8', A = [13.4, .7, -12], B = [15.3, 7.6, -12], D = [10.6, 12.2, -8.4];
      p.cyl(A[0], .1, A[2], 1.9, .7, T1, { seg: 20, r2: 1.6, solid: true }); p.cyl(A[0], .8, A[2], .6, .4, T2, { seg: 12 }); p.ball(A[0] - 1, .85, A[2] + .9, .24, '#ff4d5e', { seg: 8 });
      rod(p, A, B, .27, T2); rod(p, B, D, .24, T2); p.ball(...B, .55, T1, { seg: 12 }); p.ball(...D, .5, T1, { seg: 12 });
      rod(p, [14.5, 3.2, -11.6], [15.1, 6.6, -11.6], .12, '#8d99ad', 6);
      p.part(...D, q => { q.cyl(0, -2.5, 0, 2.3, 2.1, T1, { r2: .85, seg: 20 }); q.ring(0, -2.5, 0, 2.3, .13, T2, { rx: PI / 2, seg: 16 }); q.cyl(0, -.45, 0, .85, .4, T2, { r2: .5, seg: 12 }); q.ball(0, -2.55, 0, 1.15, '#fff2a0', { seg: 10 }); },
        (g, t) => { g.rotation.x = -.3 + Math.sin(t * .9) * .06; g.rotation.z = Math.sin(t * .7) * .08; });

      // ---- hai mép sân: ghế bằng sách, cốc bút, xe đẩy sách, cây
      const mini = (x, y, z, w, h, d, c, ry) => p.at(x, y, z, ry, q => { q.box(0, .05, -.04, w - .12, h - .1, d - .18, CREAM); q.box(0, 0, 0, w, .08, d, c); q.box(0, h - .08, 0, w, .08, d, c); q.box(0, 0, d / 2 - .04, w, h, .1, c); });
      p.cyl(-14.6, .1, -2.6, 1.05, 2, '#54b6e8', { seg: 16, r2: 1.15, solid: true }); p.cyl(-14.6, 1.2, -2.6, 1.13, .3, '#ffffff', { seg: 16 }); pencil(p, -15, 1.2, -2.8, .24, 2.6, '#ffc23f'); pencil(p, -14.2, 1.2, -2.9, .24, 2, '#ff6b57'); pencil(p, -14.6, 1.2, -2.2, .24, 1.5, '#7ccf5f');
      for (const [s, z] of [[-1, 9], [1, 4.5]]) { mini(s * 14.2, 0, z, 2, .42, 1.5, '#e8604c', .1); mini(s * 14.2, .42, z, 1.8, .4, 1.4, '#ffc23f', -.15); mini(s * 14.2, .82, z, 1.7, .34, 1.35, '#58b368', .12); p.post(s * 14.2, z, 1); }
      p.at(14.2, 0, 9.6, -PI / 2, q => { for (const y of [.45, 1.25]) { q.box(0, y, 0, 2.5, .12, 1, WOOD); ['#54b6e8', '#ff8fab', '#ffc23f', '#7ccf5f', '#9a86f0', '#ff6b57'].forEach((c, i) => q.box(-.9 + i * .34, y + .12, 0, .27, .5 + (i % 3) * .08, .7, c)); } for (const s of [-1, 1]) { q.box(s * 1.25, .3, 0, .12, 1.75, 1, WOOD); for (const e of [-1, 1]) q.ball(s * .95, .2, e * .4, .2, '#4b5d78', { seg: 7, sz: .5 }); } q.solid(0, 0, 2.6, 1.1); });
      p.tree(-14.6, 14, { s: .85 }); p.tree(14.6, 14, { s: .85 }); p.lamp(-15.6, 11.3); p.lamp(15.6, 1); p.bush(14, 11.9, .8); p.flowers(-14.5, .4, 2, 2, 1.4); p.tree(8.6, -15, { kind: 'pine', s: 1.1 }); p.bush(6.4, -12, 1.1);
    } });
  C.blocks.library.lz = -10 + 3.4 - .2;
})();


// Khu Chợ Trái Cây: quả dưa hấu khổng lồ đã cắt một miếng, ngồi trên nóc chợ mái sọc
(function () {
  const C = G.CITY, PI = Math.PI;
  const MELON = ['#2f8f45', '#8fd66a'], RED = '#ff5a62', PITH = '#f4ffdc', SEED = '#3a2233';

  // nửa quả cầu ít mặt, cho trái cây xếp trong sọt
  let dome = null; const heap = T => dome || (dome = new T.SphereGeometry(1, 5, 2, 0, PI * 2, 0, PI / 2));

  // dưa hấu tròn, sọc dọc, khoét một miếng mở về nam. R: cỡ, a: nửa góc khoét
  // viên nhỏ 20 mặt cho hạt, quả, nụ hoa; đĩa phẳng nằm; múi vỏ dưa
  let gem = null; const bead = (p, x, y, z, r, c, o = {}) => p.raw(gem || (gem = (T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; })(p.T)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const gore = (T, a, d, h) => { const g = new T.PlaneGeometry(1, 1, 1, h), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const f = a + d * (P.getX(i) + .5), t = PI * (.5 - P.getY(i)); P.setXYZ(i, -Math.cos(f) * Math.sin(t), Math.cos(t), Math.sin(f) * Math.sin(t)); } g.setAttribute('normal', P.clone()); return g; };
  const flatDisc = (p, x, z, r, c, y, n, o = {}) => p.raw(new p.T.CircleGeometry(1, n), x, y, z, r, o.k ? r * o.k : r, 1, c, { rx: -PI / 2, flat: 1 });
  function melon(p, x, y, z, R, a, n) {
    const T = p.T, from = PI / 2 + a, span = PI * 2 - 2 * a;                    // góc phi của hình cầu: hướng nam là PI/2
    for (let i = 0; i < n; i++) p.raw(gore(T, from + span * i / n, span / n, a ? 10 : 6), x, y, z, R, R * .92, R, MELON[i % 2], { flat: 1 });
    if (!a) return;
    const th = PI / 2 - a;
    for (const s of [-1, 1]) {
      const nx = -s * Math.cos(a), nz = Math.sin(a), g = k => new T.CircleGeometry(k, 20, s > 0 ? -PI / 2 : PI / 2, PI), o = { ry: -s * th, flat: 1 };
      [[1, '#2f8f45', 0], [.965, PITH, .03], [.89, RED, .06]].forEach(([k, c, e]) => p.raw(g(k), x + nx * e, y, z + nz * e, R, R * .92, R, c, o));
      for (const [r, h] of [[.32, .28], [.6, .12], [.34, -.12], [.62, -.3], [.3, -.52], [.56, .48], [.24, .62]]) p.raw(new T.CircleGeometry(1, 8), x + s * Math.sin(a) * r * R + nx * .1, y + h * R, z + Math.cos(a) * r * R + nz * .1, .15, .29, 1, SEED, { ry: -s * th, flat: 1 });
    }
  }
  // miếng dưa hình quạt đứng, vỏ ở dưới; mặt hướng nam
  function slice(p, x, y, z, r, d, o = {}) {
    const T = p.T, half = k => { const s = new T.Shape(); s.absarc(0, 0, k, PI, PI * 2, false); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: o.seg || 5 }).translate(0, 0, -.5); };
p.raw(half(1), x, y + r, z, r, r, d, '#2f8f45', { flat: 1 }); p.box(x, y + r - .01, z, r * 1.64, .03, d, RED, { flat: 1 });
    for (const [k, c, e] of [[.9, PITH, .015], [.8, RED, .03]]) p.raw(new T.CircleGeometry(k, 10, PI, PI), x, y + r + .01, z + d / 2 + e, r, r, 1, c, { flat: 1 });
    if (o.face) for (const e of [-.3, .3]) bead(p, x + e * r, y + r * .74, z + d / 2 + .06, r * .075, SEED, { sy: 1.5, sz: .4 });
  }
  let line = null; const rope = T => line || (line = new T.PlaneGeometry(1, 1));
  let sheetG = null; const sheet = (p, x, y, z, w, l, c, rx) => p.raw(sheetG || (sheetG = (T => { const g = new T.BoxGeometry(1, 1, 1); g.setIndex([...g.index.array].slice(12, 24)); return g.toNonIndexed(); })(p.T)), x, y, z, w, .06, l, c, { rx, flat: 1 });   // chỉ mặt trên, mặt dưới
  let half = null; const scal = T => half || (half = new T.CircleGeometry(1, 6, PI, PI));   // vỏ sò diềm mái
  // mái bạt sọc hai dốc, diềm vỏ sò. (0, y) là chân mái
  function canopy(p, y, w, d, a, b) {
    const n = Math.max(5, Math.round(w / .8)) | 1, s = w / n, h = d * .2, L = Math.hypot(d / 2, h) + .05, r = Math.atan2(h, d / 2);
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + s * (i + .5), c = i % 2 ? b : a;
      for (const k of [-1, 1]) { sheet(p, x, y + h / 2 + .05, k * d / 4, s, L, c, k * r); p.raw(scal(p.T), x, y + .05, k * (d / 2 + .02), s / 2, s / 2, 1, c, { flat: 1, ry: k > 0 ? 0 : PI }); }
    }
    p.cyl(-w / 2 - .1, y + h + .08, 0, .1, w + .2, '#fffaf0', { rz: -PI / 2, seg: 6 });
  }
  // một sọt trái cây nghiêng về phía khách
  function crate(p, x, y, z, color, kind) {
    p.box(x, y, z, 1.45, .45, 1.25, '#d99a55', { rx: .3 }); sheet(p, x, y + .45, z + .13, 1.25, 1.05, '#8a5a34', .3);
    const T = p.T;
    if (kind === 'chuoi') { for (let i = 0; i < 5; i++) p.raw(new T.TorusGeometry(1, .27, 4, 3, 2.2), x - .48 + i * .24, y + .05, z + .1, .55, .6, .55, i % 2 ? '#ffe14d' : '#ffd02e', { ry: PI / 2 + .1, rz: 0 }); return; }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) p.raw(heap(T), x - .41 + i * .41 + (j % 2) * .06, y + .56 - j * .11, z - .26 + j * .37, .24, kind === 'dai' ? .4 : .27, .24, Array.isArray(color) ? color[(i + j) % color.length] : color);
    if (kind === 'nho') for (let i = 0; i < 3; i++) p.cyl(x - .4 + i * .4, y + .8, z - .25, .04, .3, '#4aa84e', { seg: 4 });
  }
  function stall(p, x, z, ry, name, a, crates, extra) {
    p.at(x, 0, z, ry, q => {
      for (const s of [-1, 1]) for (const k of [-1, 1]) q.box(s * 2.35, 0, k * 1.35, .18, 3.3, .18, '#a86f42');
      q.box(0, 0, .55, 4.9, 1.05, 1.5, '#e8b06c', { top: '#f3c587' }); for (let i = 0; i < 5; i++) q.box(-1.96 + i * .98, .12, 1.31, .8, .8, .06, i % 2 ? '#fffaf0' : a, { flat: 1 });
      crates.forEach((c, i) => crate(q, -1.6 + i * 1.6, 1, .6, c[0], c[1]));
      canopy(q, 3.2, 5.6, 3.7, a, '#fffaf0');
      q.sign(0, 4, .1, name, { w: 2.9, h: 1, bg: '#fffaf0', fg: '#5a3a22', frame: a }); q.sign(0, 4, -.08, { CAM: '🍊', NHO: '🍇', 'CHUỐI': '🍌' }[name], { w: 1, h: 1, bg: 'none', board: false, ry: PI });
      q.solid(0, 0, 4.9, 3); if (extra) extra(q);
    });
  }
  const pine = (p, x, y, z, s) => { p.ball(x, y + .5 * s, z, .36 * s, '#f2a93b', { seg: 8, sy: 1.4 }); for (let i = 0; i < 5; i++) p.cone(x + Math.cos(i * 1.257) * .13 * s, y + .9 * s, z + Math.sin(i * 1.257) * .13 * s, .13 * s, .6 * s, '#3f9f4a', { seg: 4, rz: -Math.cos(i * 1.257) * .5, rx: Math.sin(i * 1.257) * .5 }); };
  // giỏ mây đựng trái cây
  const basket = (p, x, z, cols) => { p.cyl(x, 0, z, .55, .6, '#c98a4b', { r2: .75, seg: 9, open: 1 }); p.cyl(x, .5, z, .8, .14, '#e8b06c', { seg: 9 }); for (let i = 0; i < 5; i++) p.raw(heap(p.T), x + Math.cos(i * 1.257) * .4, .6, z + Math.sin(i * 1.257) * .4, .31, .36, .31, cols[i % cols.length]); p.raw(heap(p.T), x, .78, z, .32, .42, .32, cols[0]); };

  C.block({ id: 'market', at: [1, 2], name: 'Chợ Trái Cây', icon: '🍉', ground: '#f6e2b3', high: 14.6,
    build(p) {
      // ---- nền: sân chơi lát hình lát dưa tròn, màu nhạt để bệ và chữ vẫn nổi
      p.slab(0, -8.6, 33, 15.6, '#efcf97', .05);
      flatDisc(p, 0, 7.7, 7.6, '#86cf74', .07, 38); flatDisc(p, 0, 7.7, 7.1, '#fbffe9', .1, 38); flatDisc(p, 0, 7.7, 6.6, '#ffaea3', .13, 38);
      for (let i = 0; i < 12; i++) { const a = i * PI / 6, r = i % 2 ? 5.3 : 3.6; p.at(Math.sin(a) * r, 0, 7.7 + Math.cos(a) * r, a, q => flatDisc(q, 0, 0, .17, '#a85a5c', .16, 7, { k: 2 })); }

      // ---- nhà chợ chính
      const Z = -10.6;
      p.box(0, 0, Z, 11, .22, 7.6, '#e2c39a'); p.box(0, .2, Z - 3.1, 10, 4.1, .35, '#fff0cf'); p.solid(0, Z - .2, 10.4, 6.6); ['🍓', '🍍', '🍉', '🍊', '🍇'].forEach((e, i) => p.sign((i - 2) * 1.9, i % 2 ? 1.9 : 1.2, Z - 3.3, e, { w: 1.7, h: 1.7, bg: 'none', board: false, ry: PI }));
      for (const s of [-1, 1]) { for (const k of [-3, 3]) { p.cyl(s * 4.9, .2, Z + k, .24, 4.2, '#fffaf0', { seg: 8, open: 1 }); if (k > 0) p.cyl(s * 4.9, .2, Z + k, .36, .5, '#3fa552', { seg: 8 }); } }
      // kệ nước ép sau quầy
      for (const y of [2.7]) { p.box(0, y, Z - 2.7, 8.4, .12, .6, '#c98a4b'); for (let i = 0; i < 9; i++) { const c = ['#ff7a6b', '#ffb52e', '#8fd66a', '#b48cff', '#ff9ec2'][(i + (y > 2 ? 2 : 0)) % 5]; p.cyl(-3.8 + i * .95, y + .12, Z - 2.7, .24, .66, c, { seg: 6, open: 1 }); p.box(-3.8 + i * .95, y + .78, Z - 2.7, .22, .14, .22, '#fffaf0'); } }
      // quầy chính bày dưa
      p.box(0, .2, Z + 2.4, 8.6, 1.15, 1.5, '#3fa552', { top: '#57bf62' }); p.box(0, 1.35, Z + 2.4, 8.9, .14, 1.75, '#fff0cf'); for (let i = 0; i < 9; i++) p.raw(new p.T.CircleGeometry(1, 7), -3.8 + i * .95, .8, Z + 3.17, .13, .21, 1, SEED, { flat: 1 });
      for (const [x, r] of [[-3.5, .62], [3.5, .62]]) melon(p, x, 1.49 + r * .9, Z + 2.4, r, 0, 8);
      slice(p, -2, 1.49, Z + 2.5, .62, .3, { face: 1 }); slice(p, 2, 1.49, Z + 2.5, .62, .3, { face: 1 }); slice(p, 0, 1.49, Z + 2.5, .74, .3, { face: 1 });
      // nóc và mái hiên sọc
      p.box(0, 4.3, Z, 10.8, .7, 7.2, '#fff0cf'); p.box(0, 4.95, Z, 11.2, .22, 7.6, '#3fa552');
      for (let i = 0; i < 16; i++) sheet(p, -5.25 + i * .7, 4.1, Z + 4.3, .7, 1.7, i % 2 ? '#fffaf0' : '#ff5f5f', .32);
      for (let i = 0; i < 16; i++) p.raw(scal(p.T), -5.25 + i * .7, 3.86, Z + 5.07, .35, .4, 1, i % 2 ? '#fffaf0' : '#ff5f5f', { flat: 1 });
      p.sign(0, 5.4, Z + 3.95, 'CHỢ TRÁI CÂY', { w: 8, h: 1.55, bg: '#ff5f5f', fg: '#ffffff', frame: '#fffaf0' });
      // quả dưa khổng lồ
      p.cyl(0, 5.1, Z, 2.7, .7, '#d99a55', { r2: 3.1, seg: 20 }); p.cyl(0, 5.65, Z, 3.25, .25, '#f3c587', { seg: 20 });
      melon(p, 0, 9.2, Z, 4.4, .82, 18);
      p.cyl(0, 13.1, Z, .26, 1.1, '#4d7a35', { r2: .16, seg: 7, rz: -.25 }); p.ball(1.15, 13.55, Z, .95, '#57bf62', { seg: 9, sy: .2, sz: .6, rz: .25 }); p.ring(-.75, 13.7, Z, .42, .08, '#57bf62', { seg: 10 });

      // ---- bốn sạp mái sọc
      stall(p, -11.3, -4.6, .42, 'CAM', '#ff9a3d', [['#ff9a2e'], ['#ffd23f'], ['#ff9a2e']]);
      stall(p, 11.6, -11.8, -.3, 'NHO', '#a477e8', [[['#8a5ad1', '#a477e8'], 'nho'], [['#8fd66a', '#a9e27f'], 'nho'], [['#8a5ad1', '#7446bd'], 'nho']]);
      stall(p, 11.3, -4.6, -.42, 'CHUỐI', '#ffc62e', [['#ffd23f', 'chuoi'], ['#ff6b6b'], ['#ffd23f', 'chuoi']], q => { pine(q, 2.1, 1.05, 1, .8); });

      // ---- cái cân đồng hồ khổng lồ
      p.at(-10.6, .56, -12.2, .2, q => {
        q.box(0, -.4, 0, 4.4, .5, 3.1, '#fff0cf');
        q.box(0, .1, 0, 3.7, .6, 2.5, '#d9483f', { top: '#ee5c50' }); q.soft(0, .6, 0, 2.9, 3.3, 1.7, '#ff6b5e', { b: .35 });
        q.sign(0, 1.2, -.88, '⚖️', { w: 2, h: 2, bg: 'none', board: false, ry: PI });
        q.cyl(0, 2.25, .75, 1.5, .3, '#fffaf0', { rx: PI / 2, seg: 24, flat: 1 }); q.ring(0, 2.25, 1.02, 1.5, .13, '#ffd23f', { seg: 17 });
        for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.box(Math.sin(a) * 1.2, 2.25 + Math.cos(a) * 1.2 - .1, 1.06, i % 3 ? .07 : .12, .2, .05, i % 3 ? '#8a7f99' : '#2b2140', { flat: 1 }); }
        for (const s of [-1, 1]) { q.ball(s * .5, 2.5, 1.06, .13, '#2b2140', { seg: 6, sz: .4 }); q.ball(s * .78, 2.12, 1.06, .16, '#ff9fb2', { seg: 6, sz: .3 }); }
        q.cyl(0, 3.8, 0, .3, .7, '#cfd6e2', { seg: 10 }); q.solid(0, 0, 4.4, 3.1);
        q.part(0, 2.25, 1.18, k => k.at(0, 0, 0, 0, k => { k.box(0, -.25, 0, .14, 1.35, .06, '#d9483f', { flat: 1 }); k.ball(0, 0, .03, .19, '#d9483f', { seg: 8, sz: .5 }); }, 1.4), (g, t) => { g.rotation.order = 'YXZ'; g.rotation.y = .2; g.rotation.z = -.55 + Math.sin(t * 2.1) * .42 + Math.sin(t * 6.3) * .1; });
        q.part(0, 4.4, 0, w => w.at(0, 0, 0, .2, k => {
          k.cyl(0, 0, 0, 1.35, .35, '#e6ebf3', { r2: 1.9, seg: 20 }); k.cyl(0, .3, 0, 1.98, .12, '#ffffff', { seg: 20 });
          for (const [x, z, c] of [[-1, .35, '#ff5f5f'], [-.35, .85, '#ff9a2e'], [1.05, .3, '#8fd66a'], [-.6, -.6, '#8fd66a'], [.75, -.6, '#ff9a2e']]) { k.ball(x, .75, z, .5, c, { seg: 8 }); k.box(x, 1.18, z, .08, .22, .08, '#7a5236'); }
          pine(k, .3, .35, .25, 1.55);
        }, 1.4), (g, t) => { g.position.y = 6.72 + Math.sin(t * 2.1 + .5) * .13; g.rotation.z = Math.sin(t * 2.1) * .035; });
      }, 1.4);

      // ---- khinh khí cầu dâu tây nhỏ, buộc vào nóc sạp
      p.part(13.1, 7.4, -12.4, k => {
        const shape = [[0, -1.35], [.42, -1.1], [.85, -.45], [1.22, .35], [1.38, 1], [1.2, 1.6], [.7, 1.95], [0, 2.05]], at = y => { for (let i = 1; i < shape.length; i++) if (y <= shape[i][1]) { const [r0, y0] = shape[i - 1], [r1, y1] = shape[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return 0; };
        k.raw(new k.T.LatheGeometry(shape.map(v => new k.T.Vector2(...v)), 14), 0, 0, 0, 1, 1, 1, '#ff3f5e', { top: '#ff6b7f' });
        for (let i = 0; i < 14; i++) { const a = i * 2.4, y = 1.5 - i * .17, r = at(y); bead(k, Math.sin(a) * r, y, Math.cos(a) * r, .08, '#ffe680', { sy: 1.6 }); }
        for (let i = 0; i < 6; i++) k.ball(Math.sin(i * 1.047) * .6, 1.98, Math.cos(i * 1.047) * .6, .62, '#57bf62', { seg: 5, sy: .2, sz: .45, ry: i * 1.047 + PI / 2, });
        k.cyl(0, 2, 0, .1, .5, '#4d7a35', { seg: 6 }); k.cyl(0, -3.3, 0, .035, 2.1, '#fffaf0', { seg: 4 });
      }, (g, t) => { g.rotation.z = Math.sin(t * .9) * .09; g.rotation.x = Math.sin(t * .7 + 1) * .06; });

      // ---- dây cờ đuôi nheo từ nóc chợ ra hai cột
      for (const s of [-1, 1]) {
        p.cyl(s * 16.1, 0, -16.2, .15, 7.4, '#fffaf0', { seg: 6, open: 1, solid: true }); bead(p, s * 16.1, 7.6, -16.2, .36, '#ffd23f');
        const P = u => [s * 16.1 * u, 13.9 - 6.5 * u - Math.sin(u * PI) * 1.4, -10.6 - 5.6 * u], cs = ['#ff5f5f', '#ffd23f', '#57bf62', '#5fb8f3'], ry = s * Math.atan2(5.6, 16.1);
        for (let i = 0; i < 14; i++) { const A = P(i / 14), B = P((i + 1) / 14), m = A.map((v, k) => (v + B[k]) / 2), L = Math.hypot(...A.map((v, k) => v - B[k])); p.raw(rope(p.T), m[0], m[1], m[2], L, .07, 1, '#fffaf0', { ry, rz: s * Math.atan2(B[1] - A[1], Math.hypot(B[0] - A[0], B[2] - A[2])), flat: 1 }); if (i > 1) p.cone(m[0], m[1], m[2], .36, .8, cs[i % 4], { seg: 3, rx: PI, flat: 1, open: 1 }); }
      }

      // ---- hai mép sân: cây cam, ghế miếng dưa, giỏ quả, chú mèo con ngủ trên thùng
      for (const [x, z, k, c] of [[-14.8, 3.2, .9, '#ff9a2e'], [14.8, 3.2, .9, '#ff4f5e']]) { p.tree(x, z, { s: k }); for (const [a, b, e] of [[-.45, .25, .9], [.3, .62, .75], [.2, -.1, 1], [-.75, -.25, .75], [.95, -.25, .75]]) { const n = Math.hypot(a, b, e), q = (a > .9 ? 1.55 : 1.33) / n; bead(p, x + a * q * k, (2.7 + b * q) * k, z + e * q * k, .22, c); } }
      for (const s of [-1, 1]) {
        p.at(s * 14.4, 0, 8.3, s * -PI / 2, q => { slice(q, 0, .1, -.3, 1.45, .45, { seg: 8, face: 1 }); q.soft(0, .5, .25, 2.5, .2, 1, '#ff8f8a', { b: .08 }); for (const k of [-1, 1]) q.box(k * .9, 0, .25, .2, .52, .7, '#3fa552'); q.solid(0, 0, 2.6, 1.3); });
        p.lamp(s * 15.6, 5.8); for (const [x, k] of [[0, 1], [.75, .72], [-.6, .62]]) p.raw(new p.T.SphereGeometry(1, 8, 3, 0, PI * 2, 0, PI / 2), s * 14.9 + x, 0, 14 + (x ? .15 : 0), k * .8, k, k * .8, '#5bbf50'); for (let i = 0; i < 4; i++) bead(p, s * 14.9 + Math.cos(i * 1.7) * .55 + .15, .45 + (i % 3) * .16, 14.45 + (i % 2) * .1 - (i % 3) * .07, .12, '#ff4f5e');
        for (let i = 0; i < 5; i++) { const x = s * 14.3 + (i * 7 % 5 - 2) * .42, z = 10.7 + (i * 3 % 4) * .4; p.box(x, 0, z, .07, .5, .07, '#4aa84e'); bead(p, x, .6, z, .2, ['#ff7aa2', '#ffd23f', '#ff9f43', '#b48cff', '#ffffff'][i], { sy: 1.2 }); }
      }
      basket(p, -7, -3.3, ['#ff5f5f', '#8fd66a']); basket(p, 6.4, -5.2, ['#ff9a2e', '#ffd23f']); p.post(-7, -3.3, .75); p.post(6.4, -5.2, .75);
      p.at(-7, 0, -5.8, .2, q => { q.box(0, 0, 0, 1.5, 1, 1.1, '#d99a55'); for (const y of [.12, .42, .72]) q.box(0, y, .56, 1.5, .18, .05, '#f3c587', { flat: 1 }); q.solid(0, 0, 1.5, 1.1);
        q.ball(0, 1.24, 0, .5, '#f7f1ea', { seg: 8, sy: .55, sz: .7 }); q.ball(.42, 1.32, .14, .29, '#f7f1ea', { seg: 8 }); for (const s of [-1, 1]) { q.cone(.42 + s * .15, 1.5, .1, .1, .22, '#ff9a4d', { seg: 4 }); q.box(.42 + s * .11, 1.33, .42, .1, .03, .03, '#2b2140', { flat: 1 }); } bead(q, -.35, 1.2, .3, .12, '#ff9a4d', { sz: 1.2, sy: .8 }); q.ball(-.1, 1.42, -.02, .24, '#ff9a4d', { seg: 6, sy: .5 }); });
    } });
})();

