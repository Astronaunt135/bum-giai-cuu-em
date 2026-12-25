// ===== Trong nhà: Nhà Của Con. Giường tầng tên lửa, bồn rửa có gương, lều bóng tay, bếp của bà, tàu chở gạch, giá vẽ =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const INK = '#2b2140', WOOD = '#c98a4b', CREAM = '#fffaf0', COL = ['#ff6b6b', '#ffd23f', '#4db8f0', '#7ed957', '#b48cff', '#ff9f43', '#ff8fc0'];
  // những gì còn lại sau khi chơi; hàm cử động của phòng đọc các biến này
  const S = { lamp: 0, tent: 0, pic: 0, step: 99, bowls: 0, top: 0, stir: 0, plan: 0, th: 2.2, ride: false, robot: 0, dance: false };
  const R = {};                                                          // các hình cần cử động
  const TOPC = ['#ff8a3d', '#b57a4a', '#ffd21f'], LAMP = ['#ffe27a', '#ff9fc4', '#9ff0ff', '#b6f59a', '#d3b0ff'];

  // ---------- hình dùng chung
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(own(r > .1 ? 'bead' : 'mini', T => { const g = r > .1 ? new T.IcosahedronGeometry(1, 0) : new T.OctahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  // cọ tiết kiệm: máy quay luôn nhìn từ nam lên bắc nên bỏ mặt đáy, mặt lưng; vật dẹt chỉ vẽ mặt trước
  const plane = (T, w) => { const g = new T.BufferGeometry(), F = { f: [[-.5, 0, .5], [.5, 0, .5], [.5, 1, .5], [-.5, 1, .5], [0, 0, 1]], t: [[-.5, 1, .5], [.5, 1, .5], [.5, 1, -.5], [-.5, 1, -.5], [0, 1, 0]], r: [[.5, 0, .5], [.5, 0, -.5], [.5, 1, -.5], [.5, 1, .5], [1, 0, 0]], l: [[-.5, 0, -.5], [-.5, 0, .5], [-.5, 1, .5], [-.5, 1, -.5], [-1, 0, 0]], b: [[.5, 0, -.5], [-.5, 0, -.5], [-.5, 1, -.5], [.5, 1, -.5], [0, 0, -1]] }, P = [], N = [], I = []; for (const k of w) { const q = F[k], b = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...q[i]); N.push(...q[4]); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
  const thrift = (p, sides) => {
    const cy = p.cyl, pt = p.part;
    p.box = (x, y, z, w, h, d, c, o = {}) => { if (o.solid) p.solid(x, z, w, d); const k = d <= .06 && !o.ry && !o.rx ? 'f' : h <= .06 && !o.rx && !o.rz ? 't' : sides; return p.raw(own('bx' + k, T => plane(T, k)), x, y, z, w, h, d, c, o); };
    p.slab = (x, z, w, d, c, y = .05, o = {}) => p.raw(own('bxt', T => plane(T, 't')), x, y - .05, z, w, .05, d, c, { flat: 1, ...o });
    p.disc = (x, z, R, c, y = .06, o = {}) => { const n = o.seg || 16; return p.raw(own('fan' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, R, 1, R, c, { flat: 1, ...o }); };
    p.cyl = (x, y, z, R, h, c, o = {}) => { if (o.rx || o.rz || o.open) return cy.call(p, x, y, z, R, h, c, o); if (o.solid) p.post(x, z, R); const n = o.seg || 12, k = o.r2 == null ? 1 : o.r2 / R; return p.raw(own(`cy${n}_${k.toFixed(2)}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1, !k); if (k) g.setIndex([...g.index.array].slice(0, n * 9)); return g.translate(0, .5, 0); }), x, y, z, R, h, R, c, o); };
    p.part = (x, y, z, f, t) => pt.call(p, x, y, z, q => { thrift(q, sides === 'ftrl' ? 'ftrlb' : sides); f(q); }, t); return p;
  };
  const quad = (p, x, y, z, w, h, c, rz = 0) => p.raw(own('q', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, rz });
  const star = (p, x, y, z, r, c) => { const a = r * .8; quad(p, x, y - a, z, a * 2, a * 2, c); quad(p, x + a * .707, y - a * .707, z + .01, a * 2, a * 2, c, PI / 4); };        // sao tám cánh dẹt
  const heart = (p, x, y, z, a, c, d = .06) => { const k = a / 2 * Math.SQRT1_2; quad(p, x + k, y - k, z + d / 2, a, a, c, PI / 4); for (const s of [-1, 1]) coin(p, x + s * k, y + k, z - d / 2, a / 2, c, { d, seg: 9 }); };
  const coin = (p, x, y, z, r, c, o = {}) => p.raw(own('coin' + (o.seg || 10), T => new T.CircleGeometry(1, o.seg || 10)), x, y, z + (o.d || .03), r, r, 1, c, { flat: 1 });            // đĩa dẹt quay mặt về nam
  const bar = (p, x1, y1, x2, y2, z, k, c) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1); return quad(p, (x1 + x2) / 2 + Math.sin(a) * k / 2, (y1 + y2) / 2 - Math.cos(a) * k / 2, z + .015, L, k, c, a); };
  // dải dẹt hình bầu dục nằm trên sàn, rộng từ a tới b tính từ đường ray
  const RX = 4.2, RZ = 2.45, CX = .5, CZ = .3, onTrack = th => [Math.cos(th) * RX, Math.sin(th) * RZ];
  const band = (p, a, b, y, c) => p.raw(own('band' + a + b, T => { const n = 30, P = [], N = [], I = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 * PI, [x, z] = onTrack(t), k = Math.hypot(Math.cos(t) * RZ, Math.sin(t) * RX), nx = Math.cos(t) * RZ / k, nz = Math.sin(t) * RX / k; for (const e of [a, b]) { P.push(x + nx * e, 0, z + nz * e); N.push(0, 1, 0); } if (i < n) { const v = i * 2; I.push(v, v + 2, v + 1, v + 1, v + 2, v + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }), 0, y, 0, 1, 1, 1, c, { flat: 1 });
  const books = (p, x, y, z, n, d = 0) => { let a = x; for (let i = 0; i < n; i++) { const w = .13 + (i * 7 % 3) * .04, h = .52 + (i * 5 % 4) * .07; p.box(a + w / 2, y, z, w, h, .42, COL[(i * 3 + d) % 7]); a += w + .02; } };
  const teddy = (p, c) => { p.ball(0, .36, 0, .38, c, { seg: 7 }); dot(p, 0, .36, .22, .22, '#fff0d4'); p.ball(0, .95, .02, .34, c, { seg: 7 }); dot(p, 0, .87, .3, .15, '#fff0d4'); dot(p, 0, .92, .43, .06, INK); for (const s of [-1, 1]) { dot(p, s * .26, 1.22, 0, .15, c); dot(p, s * .13, 1.02, .32, .05, INK); dot(p, s * .22, .12, .42, .18, c, { sz: 1.5 }); dot(p, s * .42, .55, .1, .15, c, { sy: 1.6 }); } };
  let _glow = null; const glowMat = () => _glow || (_glow = new window.THREE.MeshBasicMaterial({ vertexColors: true }));
  const glow = h => { h.g.traverse(o => { if (o.isMesh) o.material = glowMat(); }); return h; };                                        // vật tự sáng, không tối theo đèn
  const lit = (g, c) => { const o = g.children[0]; if (!o._lit) { o._lit = o.material = new window.THREE.MeshBasicMaterial({ vertexColors: true }); } o.material.color.set(c); };

  // ---------- bốn bức tranh: mỗi phần tử là một nét vẽ, hiện dần theo thứ tự
  const PIC = [
    { v: 'Con vẽ bạn robot nhé.', e: 'Draw a robot!', draw: [q => q.box(0, -.8, 0, 2.2, 1.6, .02, '#dff3ff', { flat: 1 }), q => q.box(0, -.8, .02, 2.2, .3, .02, '#8fd96b', { flat: 1 }), q => q.box(0, -.42, .05, .74, .6, .02, '#4db8f0', { flat: 1 }), q => q.box(0, .22, .05, .62, .44, .02, '#b8c7d9', { flat: 1 }), q => { for (const s of [-1, 1]) coin(q, s * .15, .46, .07, .08, INK, { seg: 8 }); bar(q, -.14, .33, .14, .33, .08, .05, '#ff5d6c'); }, q => { bar(q, -.38, .05, -.72, .32, .06, .11, '#ff9f43'); bar(q, .38, .05, .72, .32, .06, .11, '#ff9f43'); }, q => { for (const s of [-1, 1]) q.box(s * .2, -.7, .05, .16, .3, .02, '#5b6b80', { flat: 1 }); }, q => { bar(q, 0, .64, 0, .74, .06, .05, INK); coin(q, 0, .74, .07, .07, '#ff5d6c', { seg: 8 }); heart(q, 0, -.12, .08, .16, '#ffd23f', .02); }] },
    { v: 'Con vẽ chú cá vàng nhé.', e: 'Draw a yellow fish!', draw: [q => q.box(0, -.8, 0, 2.2, 1.6, .02, '#7fd0ff', { flat: 1 }), q => q.box(0, -.8, .02, 2.2, .24, .02, '#f3dc9a', { flat: 1 }), q => coin(q, -.1, .02, .05, .46, '#ffc928', { seg: 14 }), q => q.box(.48, -.3, .04, .44, .44, .02, '#ff9f43', { rz: PI / 4, flat: 1 }), q => { coin(q, -.32, .14, .08, .1, '#ffffff', { seg: 8 }); coin(q, -.34, .14, .11, .05, INK, { seg: 6 }); }, q => bar(q, -.02, .24, -.02, -.22, .08, .07, '#ff9f43'), q => { for (const [x, y, r] of [[-.68, .2, .07], [-.78, .4, .1], [-.66, .6, .08]]) coin(q, x, y, .05, r, '#e6f8ff', { seg: 8 }); }, q => { for (const x of [.7, .86]) bar(q, x, -.6, x + .06, -.12, .06, .08, '#3fa860'); }] },
    { v: 'Con vẽ ngôi nhà và mặt trời nhé.', e: 'Draw a house and the sun!', draw: [q => q.box(0, -.8, 0, 2.2, 1.6, .02, '#cfeeff', { flat: 1 }), q => q.box(0, -.8, .02, 2.2, .36, .02, '#8fd96b', { flat: 1 }), q => coin(q, .74, .46, .04, .2, '#ffd23f', { seg: 12 }), q => q.box(-.2, -.56, .05, .86, .66, .02, '#ffb98a', { flat: 1 }), q => q.roof(-.2, .1, .06, 1.16, .48, .02, '#ff5d6c', { flat: 1 }), q => q.box(-.2, -.56, .08, .22, .4, .02, '#8a5a34', { flat: 1 }), q => { for (const s of [-1, 1]) q.box(-.2 + s * .28, -.22, .08, .18, .18, .02, '#fff3b0', { flat: 1 }); }, q => { for (const [x, c] of [[.5, '#ff8fc0'], [.72, '#ffffff'], [.92, '#b48cff']]) { bar(q, x, -.64, x, -.42, .06, .04, '#3fa860'); coin(q, x, -.4, .08, .08, c, { seg: 7 }); } }] },
    { v: 'Con vẽ bông hoa thật to nhé.', e: 'Draw a big flower!', draw: [q => q.box(0, -.8, 0, 2.2, 1.6, .02, '#fff0c9', { flat: 1 }), q => q.box(0, -.8, .02, 2.2, .22, .02, '#b8794a', { flat: 1 }), q => bar(q, 0, -.62, 0, .1, .04, .09, '#3fa860'), q => { bar(q, 0, -.4, .3, -.22, .05, .14, '#5bbf50'); bar(q, 0, -.45, -.3, -.27, .05, .14, '#5bbf50'); }, q => { for (const i of [0, 2, 4]) coin(q, Math.cos(i * 1.047) * .28, .22 + Math.sin(i * 1.047) * .28, .06, .19, '#ff7aa2'); }, q => { for (const i of [1, 3, 5]) coin(q, Math.cos(i * 1.047) * .28, .22 + Math.sin(i * 1.047) * .28, .06, .19, '#b48cff'); }, q => coin(q, 0, .22, .1, .19, '#ffd23f'), q => { coin(q, .76, .3, .05, .1, '#4db8f0', { seg: 7 }); coin(q, .6, .3, .05, .1, '#4db8f0', { seg: 7 }); bar(q, .68, .2, .68, .42, .08, .05, INK); }] },
  ];
  const EASEL = [-10.7, .7, .3];

  // ---------- gạch: 10 viên, ba kiểu xếp. mỗi ô [x, tầng, z, xoay]
  const PLAN = [
    [[-.45, 0], [.45, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8]],
    [[-.95, 0], [.95, 0], [-.95, 1], [.95, 1], [-.95, 2], [.95, 2], [-.5, 3], [.5, 3], [0, 4], [0, 5]],
    [[-1, 0], [0, 0], [1, 0], [-.5, 1], [.5, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]],
  ], BH = .36, TOW = [0, -.55], place = i => { const [x, k] = PLAN[S.plan][i]; return [TOW[0] + x, .1 + k * BH, TOW[1], 0, 1]; }, SPOT = PLAN.map((_, n) => { const o = S.plan; S.plan = n; const l = PLAN[n].map((__, i) => place(i)); S.plan = o; return l; });
  const TOP = PLAN.map(l => .1 + (Math.max(...l.map(a => a[1])) + 1) * BH);
  const CAR = .8, SLOT = Array.from({ length: 10 }, (_, k) => { const i = 9 - k; return [(i % 2 - .5) * .4, .58 + Math.floor(i / 4) * BH * CAR, i > 7 ? 0 : (Math.floor(i / 2) % 2 - .5) * .74]; });          // trên toa gạch nhỏ lại một chút: 4, 4, 2 viên; viên nằm trên cùng lấy ra trước
  // ba toa tàu nối nhau trên đường ray; th là góc của đầu tàu
  const CARS = [{}, {}, {}], cars = th => { let a = th; for (let i = 0; i < 3; i++) { if (i) { let d = 2.02; while (d > 0) { a += .02; d -= .02 * Math.hypot(Math.sin(a) * RX, Math.cos(a) * RZ); } } carAt(a, CARS[i]); } return CARS; };
  const carAt = (a, o = {}) => { o.x = Math.cos(a) * RX; o.z = Math.sin(a) * RZ; o.ry = Math.atan2(Math.sin(a) * RX, -Math.cos(a) * RZ); return o; };      // tàu chạy theo chiều góc giảm dần
  const wheels = (q, l) => { for (const s of [-1, 1]) for (const e of [-1, 1]) { q.cyl(s * .5 - .06, .24, e * l, .24, .12, INK, { rz: -PI / 2, seg: 8 }); } };

  C.room({
    id: 'r_home', block: 'home', door: [0, -1.1], icon: '🏠', name: 'Nhà Của Con', size: [26, 17], high: 7.6, wall: '#ffe7b8', floor: '#eec08a', plank: '#dca76c', bg: '#ffe3bd',
    build(p) {
      thrift(p, 'ftrl'); const B = -8.5;
      // ---- màu tường và thảm của ba khu
      p.box(-9, .5, B + .03, 8, 7.1, .08, '#4a5bb0', { top: '#33408a' }); p.box(8.6, .5, B + .03, 8.8, 7.1, .08, '#ffc7a0');
      for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) p.box(4.7 + i * .78, 1.5 + j * .78, B + .1, .76, .76, .04, '#fff2e2', { flat: 1 });          // gạch men bếp
      p.box(-12.97, .4, -4.6, .08, 7.2, 7.8, '#4a5bb0', { top: '#33408a' }); p.box(12.97, .4, -4, .08, 7.2, 9, '#ffc7a0');
      for (const [x, y, r] of [[-12.4, 6.4, .22], [-11.9, 4.6, .15], [-5.7, 6.7, .24], [-5.4, 5.3, .15], [-6.6, 7.1, .13], [-11.4, 7.1, .14], [-12.5, 3.3, .13]]) star(p, x, y, B + .13, r, '#ffe27a');
      // ---- GIƯỜNG TẦNG TÊN LỬA
      const X = -8.8, Z = -6.75, hull = T => new T.CylinderGeometry(1, 1, 1, 12, 1, true, .92, 2 * PI - 1.84).translate(0, .5, 0);
      p.at(X, 0, Z, 0, () => {
        const g = own('hull', hull), A = 2.75, D = 1.6;
        p.raw(g, 0, .45, 0, A, 4.5, D, '#f7f9ff'); p.raw(g, 0, .45, 0, -A * .96, 4.5, D * .95, '#ffdc8a', { flat: 1 });
        const nose = (y, h, a, b, c) => p.raw(own('nose' + a + b, T => new T.CylinderGeometry(b, a, 1, 16).translate(0, .5, 0)), 0, y, 0, A, h, D, c);
        nose(0, .45, .86, 1.02, '#7f8ea3'); nose(4.93, .17, 1.03, 1.03, '#ffd23f'); nose(5.1, 1.1, 1, .86, '#ff5d6c'); nose(6.2, 1.1, .86, .56, '#ff5d6c'); nose(7.3, 1, .56, .1, '#ff5d6c'); p.ball(0, 8.4, 0, .26, '#ffd23f', { seg: 7 });
        for (const s of [-1, 1]) { p.raw(own('fin', T => new T.ExtrudeGeometry(new T.Shape([[0, 0], [1, 0], [1, .5], [0, 1.9]].map(a => new T.Vector2(...a))), { depth: .3, bevelEnabled: false }).translate(0, 0, -.15)), s * 2.55, 0, .3, 1.35, 1.5, 1, '#ff5d6c', { ry: s < 0 ? PI : 0 }); p.box(s * 2.2, .45, 1.02, .16, 4.5, .16, '#ff5d6c'); }
        coin(p, 0, 5.85, 1.5, .62, '#ffd23f', { seg: 16 }); coin(p, 0, 5.85, 1.53, .48, '#8fe0ff', { seg: 14 }); star(p, 0, 5.85, 1.58, .2, '#ffffff');
        // hai tầng giường: nệm, gối, chăn
        for (const [y, c, c2] of [[.55, '#4db8f0', '#bfe8ff'], [2.75, '#7ed957', '#d6f7bd']]) {
          p.box(0, y, 0, 4.4, .22, 2.3, WOOD); p.box(0, y + .2, 0, 4.3, .28, 2.2, '#fffdf6'); p.ball(-1.55, y + .55, .05, .5, '#ffffff', { seg: 7, sy: .4, sz: 1.5 }); p.box(.75, y + .44, .02, 2.75, .12, 2.24, c); p.box(-.45, y + .46, .02, .34, .13, 2.27, c2); p.box(.75, y + .02, 1.14, 2.75, .52, .06, c); for (const x of [0, .85, 1.7]) star(p, x, y + .28, 1.18, .12, '#ffe27a');
        }
        p.box(-.9, 3.3, 1.16, 2.5, .1, .1, '#ffd23f'); for (const x of [-2, -.9, .25]) p.box(x, 2.8, 1.16, .12, .6, .1, '#ffd23f');                 // thanh chắn tầng trên
        for (const s of [-1, 1]) p.box(1.6 + s * .42, 0, 1.55, .13, 3.5, .13, '#ffd23f', { rx: -.1 }); for (let i = 1; i < 7; i++) p.box(1.6, i * .5, 1.55 - i * .05, .84, .1, .14, '#ff9f43');      // thang
        p.at(-1.2, .95, -.6, .1, () => teddy(p, '#c98a55'), .62); p.solid(0, 0, 5.4, 3);
        for (const [x, c] of [[-1.6, '#ffd23f'], [0, '#ff9f43'], [1.6, '#ffd23f']]) p.cone(x, .3, 1.35, .46, 1.7, c, { rx: PI / 2 + .1, seg: 7, flat: 1 });          // lửa phụt
      });
      p.disc(X, -4, 2.3, '#ffb347', .06, { seg: 14 }); p.disc(X - 2.1, -4.1, 1.3, '#ffb347', .065, { seg: 12 }); p.disc(X + 2.1, -4.1, 1.3, '#ffb347', .065, { seg: 12 }); p.disc(X, -4, 1.7, '#ffe07a', .08, { seg: 14 });
      // đèn ngủ mặt trăng treo cạnh giường (đổi màu sau mỗi lần ngủ)
      p.box(-12.1, 7.2, B + .5, .14, .14, 1, '#ffd23f');
      p.part(-12.1, 5.7, -7.6, q => { q.box(0, .55, 0, .04, 1, .05, '#ffffff'); q.ball(0, 0, 0, .62, '#ffffff', { seg: 9 }); for (const [a, b, c] of [[.25, .2, .5], [-.2, -.15, .53], [.1, -.35, .45]]) dot(q, a, b, c, .11, '#d9d2ee', { sz: .4 }); }, (g, t) => { lit(g, LAMP[S.lamp]); g.rotation.z = Math.sin(t * 1.2) * .06; });
      // ---- BỒN RỬA có gương
      const bx = -2.7; p.box(bx, .5, B + .06, 3.6, 5.2, .06, '#a8e6dc'); for (const y of [1.7, 3, 4.3]) p.box(bx, y, B + .1, 3.6, .05, .03, '#d8f7f1'); for (const x of [-1.2, 0, 1.2]) p.box(bx + x, .5, B + .1, .05, 5.2, .03, '#d8f7f1');
      p.box(bx, 0, -7.75, 2.7, 1.2, 1.2, '#5fc9bd', { solid: true }); p.box(bx, 1.2, -7.75, 2.9, .16, 1.4, '#ffffff'); for (const s of [-1, 1]) { p.box(bx + s * .66, .2, -7.13, 1.1, .85, .05, '#7fdcd0'); dot(p, bx + s * .2, .65, -7.07, .07, '#ffd23f'); }
      p.cyl(bx, 1.3, -7.65, .62, .12, '#d9f3ff', { seg: 12, r2: .68 }); p.cyl(bx, 1.36, -8.15, .07, .5, '#b8c7d9', { seg: 6 }); p.box(bx, 1.82, -7.98, .13, .12, .5, '#b8c7d9');
      p.box(bx, 2.35, B + .14, 2.9, 2.35, .12, '#ffffff'); p.box(bx, 2.47, B + .19, 2.66, 2.11, .1, '#8fd3ea', { top: '#d9f5ff' });                      // gương
      for (const s of [-1, 1]) dot(p, bx + s * 1.62, 3.6, B + .3, .2, '#fff3b0', { sy: 1.5 }); heart(p, bx, 5.05, B + .2, .3, '#ff8fc0', .1);
      p.cyl(bx + 1.1, 1.36, -7.9, .14, .3, '#ffd23f', { seg: 7 }); for (const [a, c] of [[-.05, '#ff6b6b'], [.07, '#4db8f0']]) p.box(bx + 1.1 + a, 1.6, -7.9, .05, .45, .05, c, { rz: -a * 3 }); p.cyl(bx - 1.1, 1.36, -7.8, .17, .36, '#ff8fc0', { seg: 7 }); p.box(bx - 1.1, 1.72, -7.72, .06, .14, .22, '#ffffff');
      for (const s of [-1, 1]) p.box(bx + s * .72, 0, -6.45, .95, .22, .75, s < 0 ? '#ffd23f' : '#ff9f80'); p.slab(bx, -5.4, 3, 1.3, '#d8f7f1', .06); p.slab(bx, -5.4, 2.5, .85, '#8fded2', .08);     // bục đứng, thảm chân
      p.box(bx - 1.95, 2.9, B + .3, .1, .1, .3, '#ffffff'); p.box(bx - 1.95, 1.7, B + .36, .55, 1.25, .1, '#ff9f80'); p.box(bx - 1.95, 1.95, B + .4, .56, .14, .1, '#ffffff');       // khăn
      // ---- LỀU bóng tay
      const tx = 1.9; p.roof(tx, 0, -6.85, 5, 4.6, 2.7, '#ff9f5c'); p.roof(tx, .05, -6.78, 4.3, 3.95, 2.75, '#fff6de', { flat: 1 }); p.solid(tx, -6.9, 4.4, 2.8);
      { const a = Math.atan2(4.6, 2.5); for (const s of [-1, 1]) { for (const u of [.18, .5, .82]) p.box(tx + s * 2.5 * (1 - u), 4.6 * u, -6.85, .5, .07, 2.74, '#ffe07a', { rz: -s * a }); p.cyl(tx - s * .16, 4.3, -5.5, .07, .9, WOOD, { rz: s * .5, seg: 5 }); } }
      star(p, tx, 5.35, -5.55, .24, '#ffd23f'); p.slab(tx, -4.2, 5, 1.9, '#ffd9ec', .06); p.slab(tx, -4.2, 4.5, 1.45, '#ff9fc4', .08); for (const [x, c] of [[-1.75, '#4db8f0'], [1.75, '#7ed957']]) p.box(tx + x, .06, -4.2, 1.15, .24, 1.05, c);
      p.cyl(tx, .28, -3.75, .13, .6, '#4b5d78', { rx: -PI / 2, seg: 8 }); p.cyl(tx, .28, -4.33, .22, .14, '#ffd23f', { rx: -PI / 2, seg: 8 });                                    // đèn pin
      p.part(tx, 0, -5.42, q => { for (let i = 0; i < 15; i++) { const s = i < 8 ? -1 : 1, u = (i < 8 ? i : i - 7.5) / 7.5; dot(q, s * 2.5 * (1 - u), .15 + 4.5 * u, .08, .13, i % 2 ? '#ffffff' : '#ffe9a0'); } }, (g, t) => { lit(g, LAMP[(S.tent + (Math.sin(t * 2) > 0 ? 0 : 1)) % 5]); });
      p.box(tx, 6.05, B + .3, 4.6, .12, .6, WOOD); books(p, tx - 2.1, 6.17, B + .32, 8, 2); p.at(tx + .2, 6.17, B + .35, 0, () => teddy(p, '#8fd3ff'), .72); p.cyl(tx + 1.6, 6.17, B + .35, .3, .5, '#ffd23f', { seg: 8 }); for (let i = 0; i < 4; i++) p.box(tx + 1.45 + i * .1, 6.6, B + .35, .06, .4, .06, COL[i], { rz: (1.5 - i) * .12 });
      // ---- BẾP CỦA BÀ
      const cab = (x, w, n, c) => { p.box(x, 0, -7.6, w, 1.42, 1.6, c, { solid: true }); p.box(x, 1.42, -7.6, w + .06, .14, 1.72, '#fff6e6'); for (let i = 0; i < n; i++) { const a = x - w / 2 + w * (i + .5) / n; p.box(a, .2, -6.79, w / n - .16, 1.05, .05, '#ffe9d2'); dot(p, a, 1.05, -6.72, .07, '#ff7a6b'); } };
      p.box(5.1, 0, -7.55, 1.75, 4.1, 1.7, '#8fd8c8', { solid: true }); p.box(5.1, 2.62, -6.68, 1.7, .07, .05, '#5fb5a8'); for (const [y, h] of [[2.85, .7], [1.2, 1.1]]) p.box(5.78, y, -6.62, .1, h, .12, '#ffffff'); p.box(5.1, 4.1, -7.5, 1.2, .55, 1, WOOD); dot(p, 4.8, 4.75, -7.4, .26, '#ff7a6b'); dot(p, 5.3, 4.75, -7.4, .28, '#ffd23f');       // tủ lạnh
      p.sign(4.85, 1.35, -6.66, '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><rect y="70" width="100" height="30" fill="#8fd96b"/><circle cx="80" cy="20" r="12" fill="#ffd23f"/><g stroke="#2b2140" stroke-width="4" fill="none" stroke-linecap="round"><circle cx="30" cy="40" r="10" fill="#ffdcb8"/><path d="M30 50v24M30 58l-12 8M30 58l14 4M30 74l-8 14M30 74l8 14"/><circle cx="58" cy="50" r="8" fill="#ffdcb8"/><path d="M58 58v18M58 64l-14-2M58 64l12 6M58 76l-6 12M58 76l7 12"/></g></svg>', { w: 1, h: 1 });
      p.sign(4.85, 2.95, -6.66, '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fffbe0"/><path d="M12 82a38 38 0 0 1 76 0" fill="none" stroke="#ff6b6b" stroke-width="9"/><path d="M21 82a29 29 0 0 1 58 0" fill="none" stroke="#ffd23f" stroke-width="9"/><path d="M30 82a20 20 0 0 1 40 0" fill="none" stroke="#4db8f0" stroke-width="9"/><path d="M50 32c-14-20-30-2 0 16 30-18 14-36 0-16" fill="#ff8fc0"/></svg>', { w: .9, h: .9 });
      for (const [x, y, c] of [[4.85, 2.36, '#ff5d6c'], [4.85, 3.84, '#4db8f0'], [5.5, 2.2, '#ffd23f'], [5.5, 3.7, '#ff8fc0']]) dot(p, x, y, -6.63, .08, c);
      cab(7, 1.85, 2, '#ff9f80'); cab(11.4, 3, 3, '#ff9f80');
      p.box(8.9, 0, -7.6, 1.9, 1.5, 1.65, '#fdfdff', { solid: true }); p.box(8.9, 1.5, -7.6, 1.9, .08, 1.65, '#4b5568'); p.box(8.9, .28, -6.76, 1.4, .72, .05, '#4b5568'); p.box(8.9, .36, -6.73, 1.15, .5, .05, '#ffb35c'); for (const x of [-.6, -.2, .2, .6]) dot(p, 8.9 + x, 1.25, -6.74, .1, '#ff7a6b'); p.box(8.9, 1.06, -6.7, 1.3, .07, .08, '#b8c7d9');        // bếp lò
      p.cyl(8.9, 1.58, -7.35, .56, .07, '#ff8a3d', { seg: 10 }); p.cyl(8.9, 1.62, -7.35, .6, .68, '#e8523f', { seg: 14, r2: .66 }); p.cyl(8.9, 2.24, -7.35, .7, .08, '#ff8a75', { seg: 14 }); for (const s of [-1, 1]) p.box(8.9 + s * .8, 2, -7.35, .24, .1, .3, INK);        // nồi phở
      p.cyl(8.9, 4.5, -7.8, 1.25, 1, '#ffffff', { seg: 4, r2: .5, ry: PI / 4 }); p.box(8.9, 5.5, -8.05, .7, 1.6, .7, '#ffffff'); p.box(8.9, 4.4, -7.8, 1.8, .14, 1.3, '#ff9f80');           // máy hút mùi
      for (const y of [3.35, 4.45]) p.box(11.6, y, B + .4, 2.5, .1, .7, WOOD); for (let i = 0; i < 5; i++) { p.cyl(10.65 + i * .48, 3.45, B + .42, .18, .42, ['#ff6b6b', '#ffd23f', '#a7e08a', '#c98a4b', '#ff9fc4'][i], { seg: 7 }); p.cyl(10.65 + i * .48, 3.87, B + .42, .19, .08, '#ffffff', { seg: 7 }); } for (let i = 0; i < 4; i++) p.cyl(10.75 + i * .58, 4.86, B + .3, .27, .06, ['#bfe8ff', '#ffd9ec', '#fff3b0', '#d6f7bd'][i], { rx: PI / 2 - .15, seg: 10 });
      for (const [x, c, k] of [[6.4, '#5bbf50', .45], [7, '#ff7a6b', .3], [7.45, '#ffb347', .28]]) dot(p, x, 1.6 + k * .7, -7.6, k, c); p.box(11, 1.56, -7.4, .9, .07, .6, WOOD); for (let i = 0; i < 3; i++) dot(p, 10.8 + i * .2, 1.7, -7.4, .11, '#5bbf50'); p.cyl(12.3, 1.56, -7.6, .3, .5, '#8fd3ff', { seg: 8 }); for (let i = 0; i < 4; i++) p.box(12.15 + i * .1, 2, -7.6, .06, .6, .06, i % 2 ? WOOD : '#b8c7d9', { rz: (1.5 - i) * .14 });
      p.window(7, 3.1, B + .1, 1.6, 1.7, 0); for (const s of [-1, 1]) p.box(7 + s * .72, 3.05, B + .3, .4, 1.85, .08, '#ff8fa8'); p.box(7, 4.85, B + .3, 2, .3, .12, '#ffffff'); p.box(7, 2.86, B + .32, 1.9, .1, .4, '#ffffff'); for (let i = 0; i < 3; i++) { p.cyl(6.5 + i * .5, 2.96, B + .36, .13, .22, '#c9603f', { seg: 6 }); dot(p, 6.5 + i * .5, 3.32, B + .36, .2, '#6cc95a'); }
      // bàn sơ chế: rổ rau và đĩa
      p.at(10.75, 0, -4.1, 0, () => { p.box(0, .82, 0, 1.9, .12, 1.15, '#ffffff'); p.box(0, .25, 0, 1.6, .08, .9, WOOD); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * .8, 0, b * .42, .12, .84, .12, '#7fc7b8'); p.solid(0, 0, 1.9, 1.15); p.cyl(-.5, .94, 0, .33, .26, WOOD, { seg: 9, r2: .42 }); for (const [a, b, c] of [[-.65, .1, '#ff8a3d'], [-.4, -.12, '#ffd84d'], [-.38, .15, '#f4e3cf'], [-.62, -.15, '#6cc95a']]) dot(p, a, 1.24, b, .17, c); p.cyl(.45, .94, .05, .42, .05, '#bfe8ff', { seg: 12, r2: .48 }); p.box(-.4, .33, 0, .5, .4, .5, '#ffb347'); dot(p, .3, .5, 0, .24, '#ff7a6b'); });
      // bàn ăn
      p.disc(8.9, 1.4, 2.9, '#ffb98a', .06, { seg: 18 }); p.disc(8.9, 1.4, 2.5, '#fff0d8', .08, { seg: 18 });
      p.box(8.9, 1, 1.4, 3.6, .15, 1.9, '#e0a05c'); p.box(8.9, 1.14, 1.4, 3.62, .03, .7, '#ff9f80'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(8.9 + a * 1.55, 0, 1.4 + b * .7, .2, 1, .2, WOOD); p.solid(8.9, 1.4, 3.6, 1.9);
      for (const [x, z, c] of [[8.1, 3, '#4db8f0'], [9.7, 3, '#ffd23f'], [8.1, -.15, '#7ed957'], [9.7, -.15, '#ff8fc0']]) { p.cyl(x, .5, z, .42, .13, c, { seg: 9 }); p.cyl(x, 0, z, .12, .5, WOOD, { seg: 5, r2: .1 }); p.post(x, z, .35); }
      p.cyl(8.9, 1.17, 1.4, .1, .5, '#ffffff', { seg: 6, r2: .16 }); for (let i = 0; i < 4; i++) dot(p, 8.9 + Math.cos(i * 1.57) * .16, 1.8, 1.4 + Math.sin(i * 1.57) * .16, .15, COL[(i * 2) % 7]);
      // phần cử động của bếp: hơi nước, muôi khuấy, ba tô phở và món thả vào
      p.part(8.9, 0, -7.35, q => {
        q.cyl(0, 2.23, 0, .6, .06, '#f2c879', { seg: 12, flat: 1 });
        q.part(0, 2.6, 0, a => { for (let i = 0; i < 3; i++) dot(a, (i - 1) * .3, i * .5, (i % 2) * .16, .2 + i * .05, '#ffffff', { sy: 1.3 }); });
        q.part(0, 2.2, 0, a => { a.box(-.38, 0, 0, .08, 1.3, .08, WOOD, { rz: .55 }); });
        q.part(0, 1.17, 8.75, a => { for (const x of [-1.15, 0, 1.15]) { const z = x ? .1 : .55; a.cyl(x, 0, z, .24, .28, '#ffffff', { seg: 10, r2: .42 }); a.cyl(x, .24, z, .37, .04, '#f2c879', { seg: 10, flat: 1 }); for (const k of [-1, 0, 1]) a.box(x + k * .12, .27, z, .07, .03, .5, '#fffdf0', { ry: k * .4, flat: 1 }); a.box(x + .36, .3, z, .04, .04, .8, WOOD, { ry: .5 }); } });
        q.part(0, 1.46, 8.75, a => { for (const x of [-1.15, 0, 1.15]) for (let i = 0; i < 4; i++) { const u = x + Math.cos(i * 1.57 + .5) * .19, w = (x ? .1 : .55) + Math.sin(i * 1.57 + .5) * .19; a.disc(u, w, .12, '#ffffff', .03, { seg: 7 }); a.disc(u, w, .05, '#ffe6d0', .045, { seg: 5 }); } });
        R.kit = q;
      }, (g, t) => { const [st, la, bo, tp] = grp(R.kit), k = S.stir ? 1.35 : 1, u = t * (S.stir ? 5 : 1.2); st.scale.setScalar(k * (.85 + Math.sin(t * 2) * .12)); st.position.y = 2.55 + (t * .5 % 1) * .4; st.rotation.y = t * .6; la.position.set(Math.cos(u) * .15, 2.2, Math.sin(u) * .15); bo.visible = S.bowls > 0; bo.children[0].geometry.setDrawRange(0, bo.children[0].geometry.index.count / 3 * S.bowls); tp.visible = S.bowls === 3; lit(tp, TOPC[S.top]); });
      // ---- GIÁ VẼ
      p.at(EASEL[0], 0, EASEL[1], EASEL[2], () => { for (const s of [-1, 1]) p.box(s * .75, 0, -.06, .13, 2.95, .13, WOOD, { rz: s * .12 }); p.box(0, 0, -.55, .13, 2.9, .13, WOOD, { rx: .2 }); p.box(0, .85, .16, 2.4, .12, .36, WOOD); p.box(0, .95, .05, 2.4, 1.8, .1, '#ffffff'); for (let i = 0; i < 5; i++) p.cyl(-.8 + i * .4, .97, .26, .1, .14, COL[i], { seg: 6 }); p.solid(0, 0, 2.1, .9); });
      p.disc(-10.4, 1.4, 1.9, '#fff0c9', .05, { seg: 12 }); for (const [x, z, r, c] of [[-9.4, 2.6, .3, '#ff6b6b'], [-11.3, 2.5, .24, '#4db8f0'], [-9, .6, .2, '#ffd23f'], [-10.4, 2.2, .18, '#7ed957'], [-12, 1.7, .16, '#b48cff']]) p.disc(x, z, r, c, .075, { seg: 8 });
      p.part(EASEL[0], 1.86, EASEL[1], q => { PIC.forEach(k => { k.cut = []; q.part(0, 0, .13, a => { for (const f of k.draw) { f(a); k.cut.push(a.I.length); } }); }); R.pic = q; }, g => { g.rotation.y = EASEL[2]; R.pic.parts.forEach((a, i) => { a.g.visible = i === S.pic; if (i === S.pic) a.g.children[0].geometry.setDrawRange(0, PIC[i].cut[Math.min(S.step, PIC[i].cut.length) - 1] || 0); }); });
      // ---- GÓC ĐỒ CHƠI: thảm cỏ, đường ray, ga nhỏ
      p.at(CX, 0, CZ, 0, () => {
        band(p, -2.45, .95, .035, '#9fdc7c'); p.disc(0, 0, 2.2, '#9fdc7c', .034); band(p, .95, 1.12, .04, '#6cc95a'); band(p, -.55, .55, .055, '#e9cf9c'); for (const e of [-.4, .3]) band(p, e, e + .1, .11, '#7f8ea3');
        for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI, c = carAt(a); p.slab(c.x, c.z, 1, .16, '#a8744a', .09, { ry: c.ry }); }
        for (const [x, z, s] of [[-2.35, -.5, 1], [-2.85, .45, .7], [2.6, .5, .9]]) { p.box(x, 0, z, .1, .35 * s, .1, '#8a5a34'); p.cone(x, .28 * s, z, .34 * s, .8 * s, '#4aa84e', { seg: 6 }); }
        p.box(2.35, .03, -.55, .8, .55, .6, '#ffe2b0'); p.roof(2.35, .58, -.55, 1, .4, .8, '#ff6b6b'); p.box(2.35, .03, -.23, .22, .36, .04, '#4db8f0');                       // ga
        p.disc(-1.1, .5, .5, '#7fd0ff', .06, { seg: 10 });
      });
      p.part(CX, 0, CZ, q => {
        q.part(0, 0, 0, a => { a.box(0, .28, 0, .86, .2, 1.75, '#e8523f'); a.cyl(0, .82, -.05, .36, .9, '#4db8f0', { rx: PI / 2, seg: 10 }); a.cyl(0, .82, .82, .38, .07, '#ffd23f', { rx: PI / 2, seg: 10 }); a.cyl(0, 1.1, .5, .11, .42, '#ff6b6b', { seg: 7, r2: .19 }); dot(a, 0, 1.2, .08, .15, '#ffd23f'); a.box(0, .48, -.62, .9, .3, .5, '#ff9f43'); a.box(0, .48, -.86, .9, .85, .1, '#ff9f43'); for (const s of [-1, 1]) dot(a, s * .16, .9, .88, .07, INK); a.box(0, .68, .9, .2, .04, .03, '#ffffff'); a.box(0, .2, .92, .9, .2, .16, '#ffd23f'); wheels(a, .5); });
        for (const c of ['#7ed957', '#b48cff']) q.part(0, 0, 0, a => { a.box(0, .28, 0, .86, .24, 1.6, c); for (const s of [-1, 1]) { a.box(s * .43, .5, 0, .08, .3, 1.6, c); a.box(0, .5, s * .78, .86, .3, .08, c); } a.box(0, .34, .92, .12, .08, .4, INK); wheels(a, .5); });
        for (let i = 0; i < 10; i++) q.part(0, 0, 0, a => { a.box(0, 0, 0, .86, BH - .03, .5, COL[i % 7]); for (const s of [-1, 1]) a.box(s * .21, BH - .03, 0, .2, .07, .2, COL[i % 7], { top: '#ffffff' }); });
        q.part(0, 0, 0, a => {                                          // robot tự chế từ hộp giấy
          a.box(0, .34, 0, .62, .52, .42, '#d9a866'); a.box(0, .44, .22, .4, .28, .03, '#fff6e0'); for (const [x, c] of [[-.1, '#ff5d6c'], [.1, '#4db8f0']]) dot(a, x, .58, .25, .06, c); for (const s of [-1, 1]) a.cyl(s * .17, 0, 0, .1, .36, '#8fa3b8', { seg: 6 });
          a.part(0, .9, 0, h => { h.box(0, 0, 0, .56, .46, .42, '#b8c7d9'); for (const s of [-1, 1]) { coin(h, s * .13, .27, .21, .1, '#ffffff', { seg: 8 }); coin(h, s * .13, .27, .24, .05, INK, { seg: 6 }); } h.box(0, .09, .22, .2, .05, .03, '#ff5d6c'); for (const s of [-1, 1]) h.box(s * .12, .12, .22, .06, .06, .03, '#ff5d6c'); h.box(0, .46, 0, .04, .2, .04, INK); dot(h, 0, .72, 0, .09, '#ffd23f'); });
          for (const s of [-1, 1]) a.part(s * .36, .78, 0, h => { h.cyl(0, -.4, 0, .08, .42, '#8fa3b8', { seg: 6 }); dot(h, 0, -.44, 0, .12, '#ff9f43'); }); R.bot = a;
        });
        R.toy = q;
      }, toyTick);
      // ---- tường trái: cửa sổ trăng sao, bảng chữ, kệ thấp đầy sách và gấu
      p.at(-12.9, 0, -.6, PI / 2, () => { p.box(0, 3.2, .02, 3, 2.7, .14, '#ffffff'); p.box(0, 3.33, .07, 2.74, 2.44, .1, '#27336f', { top: '#5a52a8' }); coin(p, .7, 5, .13, .42, '#fff3b0', { seg: 12 }); coin(p, .87, 5.1, .15, .36, '#4c4a98', { seg: 12 }); for (const [x, y, r] of [[-.9, 5.2, .11], [-.4, 4.5, .08], [-1, 4, .07], [.2, 5.4, .06], [.9, 4.1, .08]]) star(p, x, y, .14, r, '#ffe27a'); p.box(0, 3.33, .13, .09, 2.44, .06, '#ffffff'); p.box(0, 4.5, .13, 2.74, .09, .06, '#ffffff'); for (const s of [-1, 1]) p.box(s * 1.62, 3, .16, .6, 3, .1, '#7f8fe0'); p.box(0, 6, .18, 4, .14, .14, '#ffd23f'); });
      p.at(-12.6, 0, 4.7, PI / 2, () => { p.box(0, 0, 0, 4.2, 1, .75, '#ffe9d2', { solid: true }); p.box(0, .06, .36, 4, .88, .06, WOOD); p.box(0, .06, .38, .08, .88, .1, '#ffe9d2'); books(p, -1.9, .1, .3, 9); p.box(1, .1, .36, 1.5, .5, .5, '#4db8f0'); star(p, 1, .35, .63, .13, '#ffffff'); for (const [x, t, c] of [[-1.6, 'A', '#ff6b6b'], [-1, 'B', '#4db8f0'], [-.4, 'C', '#7ed957']]) { p.box(x, 1, 0, .52, .52, .52, c); p.sign(x, 1.03, .27, t, { w: .46, h: .46, bg: 'none', fg: '#ffffff', board: false }); } p.at(1.3, 1, 0, 0, () => teddy(p, '#ffb566'), .62); });
      p.sign(-12.88, 2.6, 4.7, 'HELLO', { w: 3, h: 1, ry: PI / 2, bg: '#ffd23f', fg: '#2b2140', frame: '#ffffff' }); for (const [z, c, k] of [[3.6, '#ff9fc4', 0], [4.7, '#a7e08a', 1], [5.8, '#8fd3ff', 2]]) p.at(-12.88, 4.1, z, PI / 2, () => { p.box(0, 0, 0, .95, 1.15, .08, '#ffffff'); p.box(0, .1, .03, .78, .95, .06, c, { flat: 1 }); if (k === 0) heart(p, 0, .58, .08, .26, '#ff5d6c', .03); if (k === 1) star(p, 0, .58, .08, .26, '#ffd23f'); if (k === 2) { coin(p, 0, .55, .07, .27, '#ffd23f'); for (const s of [-1, 1]) coin(p, s * .1, .62, .11, .04, INK, { seg: 5 }); p.box(0, .4, .11, .18, .04, .02, INK); } });
      // chỗ đọc sách: ghế lười, sách mở to
      p.disc(-7.6, 5.4, 2.1, '#d3b0ff', .05, { seg: 16 }); p.disc(-7.6, 5.4, 1.65, '#ece0ff', .07, { seg: 16 }); p.ball(-8.5, .42, 5.5, .85, '#ff8fc0', { seg: 9, sy: .6 }); p.ball(-8.75, .85, 5.35, .55, '#ffa9cf', { seg: 8, sy: .7 }); p.post(-8.5, 5.5, .8);
      for (const s of [-1, 1]) { p.box(-6.9 + s * .37, .08, 5.7, .72, .08, 1, '#ffffff', { rz: s * .12 }); p.box(-6.9 + s * .37, .16, 5.4, .5, .03, .3, s < 0 ? '#4db8f0' : '#ffd23f', { rz: s * .12 }); for (const k of [0, 1]) p.box(-6.9 + s * .37, .17, 5.75 + k * .18, .5, .02, .06, '#b9b4c4', { rz: s * .12 }); }
      for (const [x, z, c] of [[-5.6, 4.3, 1], [-5.1, 4.7, 3]]) p.box(x, .05, z, .5, .45, .5, COL[c], { ry: z });
      // ---- tường phải: cửa sổ nắng, ảnh gia đình, đồng hồ, tủ giày thấp
      p.window(12.9, 3, -4.3, 2.6, 2.2, -PI / 2); for (const s of [-1, 1]) p.box(12.75, 2.8, -4.3 + s * 1.35, .1, 2.6, .5, '#ff8fa8'); p.box(12.72, 5.35, -4.3, .14, .14, 3.6, '#ffffff');
      p.at(12.88, 0, 5.1, -PI / 2, () => { for (const [x, y, w, h, c] of [[-.9, 3.1, 1.5, 1.8, '#bfe8ff'], [.9, 3.6, 1.3, 1.2, '#ffd9ec'], [.9, 2.2, 1.3, 1.1, '#fff3b0']]) { p.box(x, y, 0, w, h, .1, WOOD); p.box(x, y + .1, .04, w - .2, h - .2, .07, c, { flat: 1 }); } for (const [x, y, r, a, c] of [[-1.15, 3.75, .24, '#eeeaf4', '#8f6fd6'], [-.72, 3.6, .18, INK, '#ff9f43'], [.65, 4.05, .17, INK, '#4db8f0'], [1.1, 4, .16, INK, '#ffd23f']]) { p.box(x, y - r * 2.1, .09, r * 1.7, r * 1.4, .04, c, { flat: 1 }); coin(p, x, y + .04, .09, r * 1.12, a, { seg: 9 }); coin(p, x, y - .03, .13, r * .9, '#ffdcb8', { seg: 9 }); for (const s of [-1, 1]) coin(p, x + s * r * .35, y, .165, r * .13, INK, { seg: 5 }); } heart(p, .9, 2.75, .1, .4, '#ff5d6c', .04); });
      p.at(12.5, 0, 5.1, -PI / 2, () => { p.box(0, 0, 0, 3.4, .95, .8, '#7fc7b8', { solid: true }); p.box(0, .08, .38, 3.2, .8, .06, '#4f9d90'); p.box(0, .45, .4, 3.2, .06, .08, '#7fc7b8'); [0, 1, 2, 3].forEach(i => { for (const s of [0, .28]) p.box(-1.2 + i * .8 + s, .52, .45, .2, .16, .4, COL[i * 2 % 7]); }); p.cyl(-1.1, .95, 0, .25, .3, '#c9603f', { seg: 7, r2: .32 }); dot(p, -1.1, 1.45, 0, .4, '#5bbf50'); dot(p, -.9, 1.7, .05, .2, '#6cc95a'); p.box(.9, .95, 0, .8, .32, .5, '#ffd23f'); p.box(.9, 1.27, 0, .3, .1, .08, INK); });
      p.sign(12.88, 3.1, .1, 'NHÀ LÀ NHẤT', { w: 3.2, h: 1, ry: -PI / 2, bg: '#ff8fa8', fg: '#ffffff', frame: '#ffffff' });
      // ---- mèo ngủ vẫy đuôi trên nệm
      p.cyl(7, 0, 5.8, .95, .22, '#b48cff', { seg: 12 }); p.cyl(7, .2, 5.8, .72, .06, '#e4d6ff', { seg: 12 }); p.ball(7, .55, 5.75, .55, '#ffb04d', { seg: 8, sy: .65 }); p.ball(6.55, .62, 6, .33, '#ffb04d', { seg: 7 }); for (const s of [-1, 1]) { p.cone(6.55 + s * .17, .84, 6, .12, .24, '#ffb04d', { seg: 4 }); p.box(6.55 + s * .12, .64, 6.31, .13, .04, .03, INK); } dot(p, 6.55, .54, 6.33, .05, '#ff7aa2'); p.post(7, 5.8, .9);
      p.part(7.45, .45, 5.95, a => { dot(a, .1, 0, .12, .14, '#ffb04d'); dot(a, .22, .1, .24, .13, '#ffb04d'); dot(a, .26, .26, .32, .12, '#fff3df'); }, (g, t) => { g.rotation.y = Math.sin(t * 1.8) * .5; });
      p.sign(-12.8, 3.5, -4.7, 'CHÚC NGỦ NGON', { w: 3.6, h: 1.05, ry: PI / 2, bg: '#fff3b0', fg: '#4a5bb0', frame: '#ffffff' }); p.sign(11.4, 5.7, B + .2, 'BẾP CỦA BÀ', { w: 2.8, h: .85, bg: '#ff7a6b', fg: '#ffffff', frame: '#ffffff' });
    },
    people: [{ get look() { return C.npcs.nhome ? C.npcs.nhome.look : { kind: 'grandma', top: '#8f6fd6', apron: '#fff6e6' }; }, at: [7.3, -5.4], face: .5 }],
    spots: [
      { id: 'ngu', at: [-8.8, -4.2], icon: '🚀', name: 'Ngủ trên tên lửa', h: 5, lines: () => [...SLEEP, ...SKY.map(k => k.v), ...SLEEP_E.map(EN), ...SKY.map(k => EN(k.e))], run: sleep },
      { id: 'rang', at: [-2.7, -5.2], icon: '🪥', name: 'Đánh răng, rửa tay', h: 4.6, lines: () => [...WASH, ...WASH_E.map(EN)], run: wash },
      { id: 'leu', at: [1.9, -3.4], icon: '🔦', name: 'Bóng tay trong lều', h: 4.4, lines: () => ['Con đưa tay ra trước đèn pin nhé.', EN('Put your hands in the light!'), ...SHADOW.map(k => k.v), ...SHADOW.map(k => EN(k.e))], run: puppets },
      { id: 'pho', at: [9.1, -3], icon: '🍜', name: 'Nấu phở với bà', h: 4, lines: () => [...VEG.map(k => k.v), 'Nồi nóng, để bà thả vào nhé.', 'Ba tô phở thơm quá!', ...VEG.map(k => EN(k.e)), EN('Hot! Let Grandma do it.'), EN('Yummy noodle soup!')], run: cook },
      { id: 'tau', at: [-2.6, 3.7], r: 3, icon: '🚂', name: 'Tàu chở gạch', h: 3.4, lines: () => [...TRAIN, ...TRAIN_E.map(EN)], run: train },
      { id: 've', at: [-8.7, 1.5], icon: '🎨', name: 'Vẽ tranh', h: 3.6, lines: () => [...PIC.map(k => k.v), 'Tranh đẹp quá, để trên giá nhé!', ...PIC.map(k => EN(k.e)), EN('Beautiful picture!')], run: paint },
    ],
  });

  // ---------- cử động của góc đồ chơi: tàu, gạch, robot
  let lastT = 0; const fly = Array(10).fill(1), from = Array.from({ length: 10 }, () => [0, 0, 0, 0, 1]);             // fly: 0 → 1 đang bay tới chỗ mới
  const inCar = (o, l, r = []) => { const c = Math.cos(o.ry), s = Math.sin(o.ry); r[0] = o.x + l[0] * c + l[2] * s; r[1] = l[1]; r[2] = o.z - l[0] * s + l[2] * c; r[3] = o.ry + PI / 2; r[4] = CAR; return r; }, tmp = [], grp = a => a._g || (a._g = a.parts.map(k => k.g));
  function toyTick(g, t) {
    g.visible = !S.hide;
    const dt = Math.min(.05, t - lastT); lastT = t; const parts = grp(R.toy), P = C.player, r = C.rooms.r_home, cs = cars(S.th); let near = false; for (const c of cs) if (Math.hypot(P.x - r.x - CX - c.x, P.z - r.z - CZ - c.z) < 2) near = true;
    if (!S.ride && !S.hold && !near) S.th -= dt * .16;                          // không ai gần thì tàu tự chạy chậm
    S.cars = cars(S.th); for (let i = 0; i < 3; i++) { const c = cs[i]; parts[i].position.set(c.x, .06 + (S.ride ? Math.abs(Math.sin(t * 9 + i)) * .03 : 0), c.z); parts[i].rotation.y = c.ry; }
    for (let i = 0; i < 10; i++) { const b = parts[3 + i], to = S.at && S.at[i] === 'car' ? inCar(cs[2], SLOT[i], tmp) : SPOT[S.plan][i], u = fly[i], f = from[i]; b.position.set(f[0] + (to[0] - f[0]) * u, f[1] + (to[1] - f[1]) * u + Math.sin(u * PI) * 1.3, f[2] + (to[2] - f[2]) * u); b.rotation.y = f[3] + (to[3] - f[3]) * u; b.scale.setScalar(f[4] + (to[4] - f[4]) * u); }
    const bot = parts[13], [hd, aR, aL] = grp(R.bot), d = S.dance, u = S.robot; bot.position.set(1.15 + (TOW[0] - 1.15) * u, .06 + (TOP[S.plan] + .05) * u + Math.sin(u * PI) * 1.2 + (d ? Math.abs(Math.sin(t * 7)) * .28 : 0), .4 + (TOW[1] - .4) * u);
    bot.rotation.y = d ? Math.sin(t * 3.5) * .9 : Math.sin(t * .8) * .25; bot.rotation.z = d ? Math.sin(t * 7) * .14 : 0; hd.rotation.y = Math.sin(t * (d ? 7 : 1.1)) * .35; aL.rotation.z = d ? 1.9 + Math.sin(t * 10) * .8 : .2 + Math.max(0, Math.sin(t * .9)) * 1.6; aR.rotation.z = d ? -1.9 + Math.sin(t * 10) * .8 : -.2;
  }
  const hop = (m, i, where) => { const b = R.toy.parts[3 + i].g; from[i] = [b.position.x, b.position.y, b.position.z, b.rotation.y, b.scale.x]; fly[i] = 0; (S.at = S.at || [])[i] = where; return T(m, 400, u => { fly[i] = u; }); };

  // ---------- giúp các trò
  const mute = p => { p.catch(() => {}); return p; }, say = (m, v, e) => mute(m.say(both(v, e))), T = (m, ms, f) => { let on = !!f; m.clean(() => { on = false; }); return mute(m.tween(ms, u => { if (on) f(u); })); };      // bé bấm nút nhà giữa chừng: lời chưa đợi tới không báo lỗi; m.tween còn chạy thêm một khung sau khi dọn, chặn lại kẻo phòng tối luôn
  const kids = m => { const h = C.hero.a, q = C.pal.a, P = C.player, X = C.in.x, Z = C.in.z; m.clean(() => { P.anim = 'idle'; C.pal.anim = null; for (const a of [h, q]) { a.root.rotation.x = a.root.rotation.z = 0; } }); return { h, q, P, X, Z }; };
  const ride = (m, f) => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };       // đặt hai bé theo ý mình, chạy sau khung
  const stand = async (m, ax, az, ay, bx, bz, by) => { const X = C.in.x, Z = C.in.z; C.pal.spot = { x: X + bx, z: Z + bz }; await m.walk(X + ax, Z + az); C.player.yaw = ay; const look = { yaw: by }; ride(m, () => { if (C.pal.spot && C.pal.v < .4) C.pal.yaw = look.yaw; }); return look; };
  // tắt đèn dần: k = 0 sáng, 1 tối
  const dark = (m, deep = 1) => {
    const L = C.lights, s0 = L.sun.intensity, h0 = L.hemi.intensity, c0 = L.hemi.color.clone(), b0 = C.scene.background.clone(), f0 = C.scene.fog.color.clone(), am = C.atlas.mat(), T3 = window.THREE, nite = new T3.Color('#1c2458'), blue = new T3.Color('#8fa0ff'); let k = 0;
    const set = u => { k = u; L.sun.intensity = s0 * (1 - .95 * u * deep); L.hemi.intensity = h0 * (1 - .66 * u * deep); L.hemi.color.copy(c0).lerp(blue, u * deep); C.scene.background.copy(b0).lerp(nite, u); C.scene.fog.color.copy(f0).lerp(nite, u); am.color.setScalar(1 - .6 * u * deep); };
    m.clean(() => set(0)); return set;
  };
  const chime = (...n) => n.forEach((f, i) => setTimeout(() => C.on && G.BK.note(f, .5, 'sine', .16), i * 170));

  // ---------- 1. ngủ trên tên lửa, trần nhà thành trời sao
  const SLEEP = ['Mình tắt đèn đi ngủ nhé.', 'Trời sáng rồi, dậy thôi con!'], SLEEP_E = ['Lights off. Good night!', 'Good morning!'];
  const SKY = [
    { v: 'Nhìn kìa, các ngôi sao xếp thành con cá!', e: 'Look! A fish made of stars!', c: '#ffe27a', p: [[-2, 0], [-.9, .85], [.5, .75], [1.3, 0], [.5, -.75], [-.9, -.85], [2.3, .8], [2.3, -.8]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6], [6, 7], [7, 3]] },
    { v: 'Nhìn kìa, các ngôi sao xếp thành tên lửa!', e: 'Look! A rocket made of stars!', c: '#ffb0c8', p: [[0, 1.4], [-.7, .5], [.7, .5], [-.7, -.7], [.7, -.7], [-1.5, -1.3], [1.5, -1.3]], l: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [3, 4], [1, 2]] },
    { v: 'Nhìn kìa, các ngôi sao xếp thành ngôi nhà!', e: 'Look! A house made of stars!', c: '#a8f0ff', p: [[0, 1.4], [-1.4, .4], [1.4, .4], [-1.1, .4], [1.1, .4], [-1.1, -1.1], [1.1, -1.1]], l: [[0, 1], [0, 2], [1, 2], [3, 5], [4, 6], [5, 6]] },
  ];
  async function sleep(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), up = G.KID === 'bum' ? [h, q] : [q, h], set = dark(m), bx = X - 8.8, k = pick(SKY); let lay = 0;
    m.shot({ x: bx + .2, z: Z - 6, y: 3.1, yaw: 0, dist: 8.6, pitch: .16 }); const look = await stand(m, -9.7, -4.2, PI, -7.6, -4.2, PI);
    const p0 = [h, q].map(a => a.root.position.clone()), bed = [[1.05, 3.68], [1.05, 1.35]];                 // chân nằm bên phải, đầu gối bên trái
    ride(m, t => { if (!lay) return; up.forEach((a, i) => { const s = p0[a === h ? 0 : 1], r = a.root, u = lay; r.position.set(s.x + (bx + bed[i][0] - s.x) * u, s.y + (bed[i][1] - s.y) * u + Math.sin(u * PI) * .8, s.z + (Z - 6.35 - s.z) * u); r.rotation.set(-.35 * u, (1 - u) * PI, PI / 2 * u); }); });
    P.anim = C.pal.anim = 'idle'; G.sfx('pop'); await T(m, 1100, u => { lay = Math.max(.001, u); });
    const quilts = [[3.25, '#7ed957'], [1.05, '#4db8f0']].map(([b, c]) => m.prop(p => { p.soft(0, 0, 0, 1.75, .95, 1.9, c, { b: .4 }); for (const x of [-.45, .3]) star(p, x, .5, .96, .16, '#ffe27a'); }, bx + 1.05, b, Z - 6.4, { shadow: false }));
    const s1 = say(m, SLEEP[0], SLEEP_E[0]); await T(m, 1300, set); G.BK.note(330, .3, 'sine', .15); await s1;
    // trời sao hiện ra trên trần
    const sky = [0, 1, 2].map(j => glow(m.prop(p => { for (let i = 0; i < 12; i++) { const n = i * 3 + j; star(p, ((n * 47) % 100 / 100 - .5) * 17, ((n * 29) % 100 / 100) * 6.4 - .4, -(n % 4) * .1, .07 + (n % 3) * .035, n % 5 ? '#fff6c8' : '#bfe0ff'); } }, bx + .6, 6.6, Z - 7.6, { shadow: false })));
    ride(m, t => sky.forEach((s, j) => { s.g.visible = Math.sin(t * 2.4 + j * 2.1) > -.93; s.g.position.x = bx + .6 + Math.sin(t * .25) * .5; }));
    const cut = [], fig = glow(m.prop(p => { k.l.forEach(([a, b]) => { bar(p, k.p[a][0], k.p[a][1], k.p[b][0], k.p[b][1], 0, .06, '#ffffff'); cut.push(p.I.length); }); }, bx + .2, 10.4, Z - 7, { shadow: false })), pts = glow(m.prop(p => k.p.forEach(a => star(p, a[0], a[1], .05, .24, k.c)), bx + .2, 10.4, Z - 7, { shadow: false }));
    const gg = fig.g.children[0].geometry; gg.setDrawRange(0, 0); fig.g.scale.setScalar(1.25); m.shot({ x: bx + .3, z: Z - 6, y: 6, yaw: 0, dist: 15.5, pitch: .06 });
    chime(523, 659, 784, 659, 523, 587, 523); await T(m, 1000, u => { sky.forEach(s => s.g.scale.set(1, .6 + .4 * u, 1)); pts.g.scale.setScalar(.01 + u * 1.24); });
    const s2 = say(m, k.v, k.e); for (const n of cut) { G.BK.note(700 + rnd(5) * 90, .25, 'sine', .12); gg.setDrawRange(0, n); await T(m, 230); } await s2;
    await T(m, 1700, u => { const s = 1.25 + Math.sin(u * PI * 3) * .08; fig.g.scale.setScalar(s); pts.g.scale.setScalar(s); });
    [...sky, fig, pts].forEach(s => s.remove()); chime(523, 659, 784, 1046); S.lamp = (S.lamp + 1) % LAMP.length; m.shot({ x: bx + .2, z: Z - 6, y: 3.1, yaw: 0, dist: 8.6, pitch: .16 }); const s3 = say(m, SLEEP[1], SLEEP_E[1]); await T(m, 1000, u => set(1 - u));
    quilts.forEach(b => b.move(b.x + .2, b.y0 - .5, b.z, 400)); await T(m, 450); quilts.forEach(b => b.remove()); await T(m, 900, u => { lay = Math.max(.001, 1 - u); }); lay = 0; [h, q].forEach(a => { a.root.rotation.x = a.root.rotation.z = 0; }); await s3; P.yaw = look.yaw = C.pal.yaw = 0; C.pal.anim = 'cheer'; await m.play('cheer', 1300);
  }

  // ---------- 2. đánh răng, rửa tay trước gương
  const WASH = ['Mình chải răng thật sạch nhé.', 'Rửa tay với xà phòng nào.', 'Răng sạch, tay thơm rồi!'], WASH_E = ['Brush, brush, brush!', 'Now wash your hands.', 'All clean!'];
  async function wash(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), bx = X - 2.7, tint = pick(['#ffffff', '#ffd9ec', '#d9f5ff', '#e4ffd6']), mir = Z - 8.24; let mode = 'brush', foam = 0; m.clean(() => { if (P.z < Z - 5.8) { P.z = Z - 5.2; C.pal.z = Z - 4.8; } });
    m.shot({ x: bx, z: Z - 7.4, y: 2.6, yaw: 0, dist: 6.7, pitch: .3 }); await stand(m, -3.45, -6.35, PI, -1.95, -6.35, PI);
    ride(m, () => { P.x = bx - .75; C.pal.x = bx + .75; P.z = C.pal.z = Z - 6.3; for (const a of [h, q]) a.root.position.set(a === h ? P.x : C.pal.x, .36, P.z); });
    // hình trong gương: bản sao cái đầu, ép dẹt sát mặt gương
    const faces = [h, q].map((a, i) => { const g = new window.THREE.Group(), c = a.rig.head.clone(true); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.traverse(o => { o.frustumCulled = false; }); g.add(c); g.scale.set(1, 1, .06); g.position.set(bx + (i ? .68 : -.68), FACE, mir + .06); C.scene.add(g); m.clean(() => C.scene.remove(g)); return g; });
    const B = pick([['#ff6b6b', '#4db8f0'], ['#ffd23f', '#7ed957'], ['#b48cff', '#ff9f43']]), my = FACE + MOUTH;
    const brush = faces.map((f, i) => glow(m.prop(p => { p.box(.3, -.05, 0, .75, .1, .06, B[i], { flat: 1 }); p.box(.02, .04, 0, .26, .11, .06, '#ffffff', { flat: 1 }); }, f.position.x, my, mir + .32, { shadow: false })));
    const suds = faces.map((f, i) => glow(m.prop(p => { for (const [a, b, r] of [[-.17, 0, .1], [-.05, -.06, .12], [.09, -.05, .11], [.2, .02, .09], [0, -.16, .08]]) coin(p, a, b, 0, r, tint === '#ffffff' ? '#f2fbff' : tint, { seg: 9 }); for (const [a, b] of [[-.1, 0], [.1, -.02]]) coin(p, a, b, .04, .05, '#ffffff', { seg: 6 }); }, f.position.x, my, mir + .24, { shadow: false })));
    ride(m, t => { faces.forEach((f, i) => { f.position.y = FACE + Math.sin(t * 2.2 + i) * .02; f.rotation.z = Math.sin(t * 3 + i * 2) * .06; brush[i].g.position.x = f.position.x + Math.sin(t * 16 + i) * .13; brush[i].g.visible = suds[i].g.visible = mode === 'brush'; suds[i].g.scale.setScalar(.01 + foam); }); for (const [a, s] of [[h, 1], [q, 0]]) { const r = a.rig; if (mode === 'brush') { r.armR.rotation.x = -2.1 + Math.sin(t * 16 + s) * .18; r.armR.rotation.z = .35; } else if (mode === 'wash') { r.armL.rotation.x = r.armR.rotation.x = -1.35 + Math.sin(t * 11 + s) * .12; r.armL.rotation.z = -.25; r.armR.rotation.z = .25; } } });
    const bubs = []; ride(m, t => bubs.forEach(b => { b.g.position.y += .014; b.g.position.x = b.x0 + Math.sin(t * 2 + b.x0 * 5) * .18; const u = (t - b.t0) / b.life; b.g.scale.setScalar(u > 1 ? .001 : Math.min(1, u * 5) * b.k); if (u > 1 && !b.pop) { b.pop = 1; G.BK.note(900 + rnd(500), .06, 'sine', .08); } }));
    const bub = (x, yy, z, k) => { const b = m.prop(p => { p.ball(0, 0, 0, 1, pick(['#d9f5ff', '#ffe3f1', '#e9ffdc', '#fff6cf']), { seg: 9 }); dot(p, -.35, .45, .75, .2, '#ffffff'); }, x, yy, z, { shadow: false }); b.x0 = x; b.t0 = C.now; b.life = 1.5 + Math.random() * 1.6; b.k = k; bubs.push(b); };
    const s1 = say(m, WASH[0], WASH_E[0]); for (let i = 0; i < 9; i++) { G.BK.noise(.14, 3200, .1); foam = Math.min(1.15, foam + .15); if (i > 3) bub(bx + (Math.random() - .5) * 2.4, 3.2, mir + .5, .1 + Math.random() * .09); await T(m, 380); } await s1;
    mode = 'wash'; const jet = glow(m.prop(p => { p.cyl(0, 0, 0, .09, .46, '#aee6ff', { seg: 6, flat: 1 }); }, bx, 1.33, Z - 7.72, { shadow: false })), lather = m.prop(p => { for (let i = 0; i < 9; i++) dot(p, Math.cos(i * 2.4) * .1 * Math.sqrt(i) * 1.7, (i % 3) * .09, Math.sin(i * 2.4) * .08 * Math.sqrt(i) * 1.7, .2, tint); }, bx, 1.42, Z - 7.5, { shadow: false });
    G.BK.noise(2.4, 1800, .12); const n = 9 + rnd(6), s2 = say(m, WASH[1], WASH_E[1]); for (let i = 0; i < n; i++) { lather.g.scale.setScalar(.3 + i / n * .9); bub(bx + (Math.random() - .5) * 3, 1.7 + Math.random() * .9, Z - 7.1, .12 + Math.random() * .22); if (i % 2) G.sfx('pop'); await T(m, 270); } await s2;
    jet.remove(); await T(m, 300, u => lather.g.scale.setScalar(1.2 * (1.001 - u))); lather.remove(); mode = 'done'; chime(784, 988, 1175); const sp = glow(m.prop(p => { for (const s of [-.68, .68]) for (const [a, b, r] of [[-.55, .75, .13], [.5, .95, .17], [.45, .1, .1]]) star(p, s + a, b, 0, r, '#fff3a0'); }, bx, FACE, mir + .3, { shadow: false })); ride(m, t => { sp.g.visible = Math.sin(t * 9) > -.5; }); await say(m, WASH[2], WASH_E[2]); C.pal.anim = 'cheer'; await m.play('cheer', 1200);
    P.x = bx; P.z = Z - 5.2; C.pal.x = bx + 1.6; C.pal.z = Z - 4.8;
  }
  const MOUTH = -.36, FACE = 3.3;

  // ---------- 3. kể chuyện bằng bóng tay
  const SH = '#5a3d2b', SHADOW = [
    { v: 'Con thỏ vẫy tai kìa!', e: 'A bunny! Hop, hop!', build(p) { coin(p, 0, -.05, 0, .42, SH, { seg: 12 }); p.box(.1, -1.1, 0, .5, .9, .03, SH, { flat: 1 }); coin(p, .36, -.12, .001, .24, SH); for (const s of [-1, 1]) p.part(s * .17 - .05, .22, 0, a => { a.box(0, 0, 0, .2, .7, .03, SH, { flat: 1 }); coin(a, 0, .7, 0, .1, SH, { seg: 8 }); }); coin(p, .12, .06, .03, .06, '#fff0b8', { seg: 7 }); }, tick(a, t, g) { a[0].rotation.z = .22 + Math.sin(t * 5) * .2; a[1].rotation.z = -.22 + Math.sin(t * 5 + 1.4) * .25; g.position.y += Math.abs(Math.sin(t * 5)) * .1; } },
    { v: 'Con chim vỗ cánh bay kìa!', e: 'A bird! Flap, flap!', build(p) { coin(p, 0, 0, 0, .24, SH); p.box(0, -.5, 0, .2, .5, .03, SH, { flat: 1 }); coin(p, 0, .3, 0, .17, SH); p.box(.18, .22, 0, .2, .1, .03, SH, { flat: 1 }); for (const s of [-1, 1]) p.part(s * .12, .05, 0, a => { for (let i = 0; i < 4; i++) a.box(s * (.16 + i * .2), -.32 + i * .06, 0, .21, .5 - i * .07, .03, SH, { flat: 1 }); coin(a, s * .88, .02, 0, .1, SH, { seg: 7 }); }); }, tick(a, t, g) { const w = Math.sin(t * 7) * .55; a[0].rotation.z = -w; a[1].rotation.z = w; g.position.y += Math.sin(t * 7) * .06; g.position.x += Math.sin(t * 1.4) * .25; } },
    { v: 'Con chó sủa gâu gâu kìa!', e: 'A dog! Woof, woof!', build(p) { p.box(-.42, -1.1, 0, .5, 1.1, .03, SH, { flat: 1 }); coin(p, -.2, .1, 0, .4, SH, { seg: 12 }); p.box(.25, .05, 0, .7, .3, .03, SH, { flat: 1 }); coin(p, .6, .2, 0, .15, SH, { seg: 9 }); coin(p, .74, .3, 0, .08, SH, { seg: 7 }); p.box(-.5, .02, 0, .26, .62, .03, SH, { flat: 1, rz: .5 }); coin(p, -.52, 0, 0, .15, SH, { seg: 8 }); coin(p, -.05, .24, .03, .06, '#fff0b8', { seg: 7 }); p.part(-.02, .02, 0, a => { a.box(.28, -.2, 0, .56, .18, .03, SH, { flat: 1 }); coin(a, .56, -.11, 0, .09, SH, { seg: 7 }); }); }, tick(a, t, g) { a[0].rotation.z = -.2 - Math.abs(Math.sin(t * 6)) * .4; g.rotation.z = Math.sin(t * 3) * .05; } },
  ];
  async function puppets(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), tx = X + 1.9, set = dark(m, .85), zz = Z - 5.33; let sit = 0;
    m.shot({ x: tx, z: Z - 5, y: 1.9, yaw: 0, dist: 8.4, pitch: .24 }); S.hide = true; m.clean(() => { S.hide = false; }); await stand(m, .15, -4.2, PI - .95, 3.65, -4.2, PI + .95);
    ride(m, t => { P.anim = C.pal.anim = 'sit'; for (const [a, x, w, s] of [[h, .15, PI - .95, 0], [q, 3.65, PI + .95, 1]]) { a.root.position.set(X + x, SIT + .3, Z - 4.2); a.root.rotation.y = w; const r = a.rig; r.armL.rotation.x = -1.75 + Math.sin(t * 5 + s) * .25; r.armR.rotation.x = -1.75 + Math.sin(t * 5 + s + 1) * .25; r.armL.rotation.z = -.15; r.armR.rotation.z = .15; } });
    const s1 = say(m, 'Con đưa tay ra trước đèn pin nhé.', 'Put your hands in the light!'), lens = glow(m.prop(p => { coin(p, 0, 0, 0, 1.42, '#ffe9a0', { seg: 26 }); coin(p, 0, 0, .02, 1.25, '#fff6d2', { seg: 26 }); }, tx, 1.5, zz, { shadow: false })), tip = glow(m.prop(p => p.ball(0, 0, 0, .2, '#fffbe0', { seg: 8 }), tx, .28, Z - 4.42, { shadow: false }));
    lens.g.scale.setScalar(.01); G.sfx('tap'); await T(m, 1000, u => { set(u); lens.g.scale.set(.01 + u, .01 + u, 1); }); await s1;
    const i0 = rnd(3); for (const k of [SHADOW[i0], SHADOW[(i0 + 1 + rnd(2)) % 3]]) {
      let cur = null; const b = glow(m.prop(p => { k.build(p); cur = p; }, tx, 1.55, zz + .07, { shadow: false })); let sc = .01; const flip = Math.random() < .5 ? -1 : 1, x0 = b.g.position.x, y0 = b.g.position.y;
      const mat = _two || (_two = new window.THREE.MeshBasicMaterial({ vertexColors: true, side: window.THREE.DoubleSide })); b.g.traverse(o => { if (o.isMesh) o.material = mat; });
      const off = ride(m, t => { b.g.position.set(x0, y0, zz + .07); b.g.scale.set(sc * flip, sc, 1); k.tick(cur.parts.map(a => a.g), t, b.g); }); G.BK.note(330, .3, 'triangle', .12, 520);
      await T(m, 600, u => { sc = .01 + u * .99; }); const s2 = say(m, k.v, k.e); for (let i = 0; i < 5; i++) { G.BK.note([392, 494, 587][i % 3], .16, 'triangle', .1); await T(m, 480); } await s2; await T(m, 400, u => { sc = 1.001 - u; }); off(); b.remove();
    }
    S.tent = (S.tent + 1) % LAMP.length; G.sfx('star'); await T(m, 800, u => { set(1 - u); lens.g.scale.set(1.01 - u, 1.01 - u, 1); }); m.end(); C.freeze(true); m.clean(() => C.freeze(false)); P.anim = 'idle'; P.x = tx - 1.2; P.z = Z - 3.2; C.pal.x = tx + 1.2; C.pal.z = Z - 3.2; P.yaw = 0; await m.play('cheer', 900);
  }
  const SIT = -.3; let _two = null;

  // ---------- 4. nấu phở với bà
  const VEG = [{ v: 'Con xếp cà rốt ra đĩa giúp bà nhé.', e: 'Carrots on the plate, please!' }, { v: 'Con xếp nấm ra đĩa giúp bà nhé.', e: 'Mushrooms on the plate, please!' }, { v: 'Con xếp ngô ra đĩa giúp bà nhé.', e: 'Corn on the plate, please!' }];
  function food(p, v, x, y, z, k = 1) { if (v === 0) { p.cyl(x, y, z, .14 * k, .07 * k, '#ff8a3d', { seg: 7 }); p.cyl(x, y + .06 * k, z, .06 * k, .02, '#ffc08a', { seg: 5 }); } if (v === 1) { p.cyl(x, y, z, .06 * k, .12 * k, '#fff3df', { seg: 5 }); dot(p, x, y + .15 * k, z, .15 * k, '#b57a4a', { sy: .7 }); } if (v === 2) { p.cyl(x, y, z, .13 * k, .16 * k, '#ffd21f', { seg: 7 }); p.cyl(x, y + .15 * k, z, .06 * k, .02, '#fff3c0', { seg: 5 }); } }
  async function cook(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), v = (S.top + 1 + rnd(2)) % 3, bag = C.in.folk[0], tb = [X + 10.75, Z - 4.1], pot = [X + 8.9, Z - 7.35]; S.bowls = 0; m.clean(() => { bag.anim = null; S.stir = 0; if (S.bowls) S.bowls = 3; });
    m.shot({ x: X + 10.2, z: Z - 5, y: 1.5, yaw: 0, dist: 10, pitch: .5 }); C.pal.spot = { x: X + 11.6, z: Z - 2.2 }; await m.walk(X + 9.2, Z - 3.8); await stand(m, 9.2, -3.8, PI / 2 - .3, 12.3, -3.8, -PI / 2 + .3); bag.anim = 'talk'; const s1 = say(m, VEG[v].v, VEG[v].e), sp = [];
    for (let i = 0; i < 6; i++) { const a = i * 1.05, r = i ? .24 : 0, f = m.prop(p => food(p, v, 0, 0, 0, 1.25), tb[0] - .5, 1.25, tb[1], { shadow: false }); sp.push(f); (i % 2 ? C.pal : P).anim = 'carry'; G.sfx('pop'); await f.move(tb[0] + .45 + Math.cos(a) * r, 1, tb[1] + .05 + Math.sin(a) * r, 430, .8); P.anim = 'idle'; C.pal.anim = null; } await s1;
    // bà bưng đĩa thả vào nồi
    const dish = m.prop(p => { p.cyl(0, 0, 0, .42, .05, '#ffd9ec', { seg: 12, r2: .5 }); for (let i = 0; i < 6; i++) food(p, v, Math.cos(i * 1.05) * (i ? .24 : 0), .05, Math.sin(i * 1.05) * (i ? .24 : 0), 1.25); }, tb[0] + .45, .97, tb[1] + .05, { shadow: false }); sp.forEach(f => f.remove()); m.shot({ x: X + 9.4, z: Z - 6.8, y: 1.9, yaw: 0, dist: 9, pitch: .6 });
    const s2 = say(m, 'Nồi nóng, để bà thả vào nhé.', 'Hot! Let Grandma do it.'); bag.anim = 'carry'; await dish.move(X + 8, 1.75, Z - 4.75, 700, .9); await T(m, 250); await dish.move(pot[0] - .8, 3, pot[1] + .25, 700, .3); await T(m, 450, u => { dish.g.rotation.z = -u * 1.1; }); dish.remove(); const empty = m.prop(p => p.cyl(0, 0, 0, .42, .05, '#ffd9ec', { seg: 12, r2: .5 }), pot[0] - .8, 3, pot[1] + .25, { shadow: false }); empty.g.rotation.z = -1.1;
    const fl = []; for (let i = 0; i < 6; i++) { const a = i * 1.05, f = m.prop(p => food(p, v, 0, 0, 0, 1.25), pot[0] - .35, 2.9, pot[1] + .1, { shadow: false }); fl.push(f); f.move(pot[0] + Math.cos(a) * (i ? .36 : 0), 2.24, pot[1] + Math.sin(a) * (i ? .36 : 0), 380, .3).then(() => G.BK.noise(.16, 700, .16)).catch(() => {}); await T(m, 190); } await s2; empty.remove();
    S.stir = 1; let sx = 0; const t0 = C.now; ride(m, t => fl.forEach((f, i) => { const a = i * 1.05 + (t - t0) * 2.6, r = i ? .36 : 0; f.g.visible = t - t0 < 60; if (t - t0 > .5) f.g.position.set(pot[0] + Math.cos(a) * r, 2.38 + Math.sin(t * 5 + i) * .03, pot[1] + Math.sin(a) * r); }));
    for (let i = 0; i < 6; i++) { G.BK.noise(.3, 500 + i * 60, .1); G.BK.note(260 + i * 40, .18, 'sine', .1); await T(m, 420); } S.stir = 0; bag.anim = 'cheer'; S.top = v;
    // ba tô phở ra bàn
    m.shot({ x: X + 8.9, z: Z + .8, y: 1.3, yaw: 0, dist: 8.5, pitch: .62 }); C.pal.spot = { x: X + 11.6, z: Z + .3 }; const go = mute(m.walk(X + 6.5, Z + .8)); for (let i = 0; i < 3; i++) { await T(m, 520); S.bowls = i + 1; G.sfx('pop'); G.BK.note(520 + i * 130, .3, 'triangle', .14); } await go; P.yaw = PI / 2 - .3; G.sfx('win');
    const hs = [-1.15, 0, 1.15].map((x, i) => m.prop(p => { heart(p, 0, 0, 0, .22, '#ff8fb0', .1); }, X + 8.9 + x, 1.9, Z + 1.5, { shadow: false })); const s3 = say(m, 'Ba tô phở thơm quá!', 'Yummy noodle soup!'); await T(m, 1500, u => hs.forEach((o, i) => { o.g.position.y = 1.9 + u * 1.1; o.g.scale.setScalar(.01 + Math.sin(u * PI)); })); await s3; C.pal.anim = 'cheer'; await m.play('cheer', 1200);
  }

  // ---------- 5. tàu chở gạch, xếp tháp, robot nhảy mừng
  const TRAIN = ['Tàu chở gạch đây, tu tu!', 'Mình xếp tháp gạch thật cao nhé.', 'Robot nhảy mừng kìa!'], TRAIN_E = ['Choo choo! All aboard!', 'Build it up high!', 'The robot can dance!'];
  async function train(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), cx = X + CX, cz = Z + CZ; S.hold = true; let on = 0, v = 0; S.at = S.at || Array(10).fill('tower');
    m.clean(() => { S.hold = S.ride = S.dance = false; fly.fill(1); S.at = null; S.robot = S.robot > .5 ? 1 : 0; });
    m.shot({ x: cx, z: cz, y: .8, yaw: 0, dist: 13.5, pitch: .55 }); C.pal.spot = { x: cx + 2.4, z: cz + 4 }; await m.walk(cx - 1.2, cz + 4);
    if (S.robot) { await T(m, 500, u => { S.robot = 1 - u; }); S.robot = 0; }
    // tàu về trước mặt hai bé, gạch nhảy lên toa
    const want = PI / 2 - .55, a0 = S.th, turn = ((a0 - want) % (2 * PI) + 2 * PI) % (2 * PI); if (turn > .1) { S.ride = true; await T(m, 400 + turn * 190, u => { S.th = a0 - turn * u; }); S.ride = false; } S.th = want;
    for (let i = 9; i >= 0; i--) { hop(m, i, 'car').catch(() => {}); G.BK.note(700 - i * 30, .08, 'square', .06); await T(m, 85); } await T(m, 350);
    // hai bé lên tàu
    const p0 = [h, q].map(a => a.root.position.clone()), seat = (o, l) => { const p = inCar(o, l); return [cx + p[0], .14 + p[1], cz + p[2], o.ry]; };
    P.anim = C.pal.anim = 'sit'; let up = .001; ride(m, () => { if (!on || !S.cars) return; [[h, 0, [0, SEAT, -.55]], [q, 1, [0, SEAT - .1, -.1]]].forEach(([a, i, l]) => { const s = seat(S.cars[i], l), o = p0[i]; a.root.position.set(o.x + (s[0] - o.x) * up, o.y + (s[1] - o.y) * up + Math.sin(up * PI) * .7, o.z + (s[2] - o.z) * up); a.root.rotation.y = s[3]; }); });
    on = 1; G.sfx('pop'); await T(m, 700, u => { up = u; }); up = 1; S.ride = true; const s1 = say(m, TRAIN[0], TRAIN_E[0]); G.BK.note(523, .35, 'square', .1); G.BK.note(659, .35, 'square', .1);
    const s0 = S.th, laps = 3 * PI; let puff = 0; const smoke = []; ride(m, t => { if (S.ride && t > puff) { puff = t + .28; const c = inCar(S.cars[0], [0, 0, .5]); smoke.push({ t, b: m.prop(p => dot(p, 0, 0, 0, .2, '#ffffff'), cx + c[0], 1.6, cz + c[2], { shadow: false }) }); G.BK.noise(.09, 900, .09); } smoke.forEach(s => { const u = (t - s.t) / 1.1; s.b.g.visible = u < 1; s.b.g.position.y += .018; s.b.g.scale.setScalar(.6 + u * 1.3); }); });
    await T(m, 5400, u => { S.th = s0 - laps * u; }); await s1; S.ride = false; G.BK.noise(.5, 2400, .1);
    // xuống tàu, xếp tháp kiểu khác lần trước
    const e = [[cx - 1.95, cz + 1.05], [cx + 2.35, cz + 1.15]]; [h, q].forEach((a, i) => { p0[i].set(e[i][0], .14, e[i][1]); }); await T(m, 600, u => { up = 1 - u; }); on = 0; P.anim = 'idle'; C.pal.anim = null; [P.x, P.z] = e[0]; [C.pal.x, C.pal.z] = e[1]; C.pal.spot = { x: e[1][0], z: e[1][1] }; P.yaw = 1.1; C.pal.yaw = -1.1;
    S.plan = (S.plan + 1 + rnd(2)) % 3; m.shot({ x: cx, z: cz - .3, y: 1.7, yaw: 0, dist: 9.5, pitch: .3 }); const s2 = say(m, TRAIN[1], TRAIN_E[1]);
    for (let i = 0; i < 10; i++) { (i % 2 ? C.pal : P).anim = 'carry'; const w = hop(m, i, 'tower'); await w; G.BK.note(330 * 2 ** (i / 7), .14, 'triangle', .2); G.sfx('tap'); P.anim = 'idle'; C.pal.anim = null; } await s2;
    G.sfx('star'); await T(m, 700, u => { S.robot = u; }); S.robot = 1; S.dance = true; const s3 = say(m, TRAIN[2], TRAIN_E[2]); C.pal.anim = 'cheer'; P.anim = 'cheer'; const tune = pick([[523, 659, 784, 659, 698, 587, 523, 784], [392, 523, 659, 523, 587, 494, 392, 523], [659, 587, 523, 587, 659, 659, 784, 1046]]); for (const n of tune) { G.BK.note(n, .22, 'square', .07); await T(m, 230); } await s3; S.dance = false; P.anim = 'idle'; C.pal.anim = null; P.x = cx - 2; P.z = cz + 3.9; C.pal.x = cx + .6; C.pal.z = cz + 4.1;
  }
  const SEAT = .35;

  // ---------- 6. vẽ tranh, tranh ở lại trên giá
  async function paint(m, y) {
    m.freeze(true); const { h, q, P, X, Z } = kids(m), [ex, ez, er] = EASEL, k = (S.pic + 1 + rnd(3)) % 4, d = PIC[k]; m.clean(() => { S.step = 99; });
    m.shot({ x: X + ex, z: Z + ez, y: 1.75, yaw: er, dist: 7.6, pitch: .16 }); await stand(m, ex + 1.75, ez + .1, -PI / 2 + .45, ex - 1.55, ez + .75, PI / 2 + .2);
    S.pic = k; S.step = 1; G.sfx('pop'); const s1 = say(m, d.v, d.e), c = Math.cos(er), s = Math.sin(er), put = (b, x, yy) => b.g.position.set(X + ex + x * c + .4 * s, 1.86 + .14 + yy, Z + ez - x * s + .4 * c);
    const tips = [COL[rnd(7)], COL[rnd(7)]], br = tips.map(c => m.prop(p => { p.cyl(0, .12, 0, .045, .8, WOOD, { seg: 6 }); p.cyl(0, .08, 0, .07, .14, '#b8c7d9', { seg: 6 }); p.cone(0, .1, 0, .07, .2, c, { seg: 6, rx: PI }); }, 0, 0, 0, { shadow: false, ry: er })); br.forEach((b, i) => { b.g.rotation.z = i ? .7 : -.7; }); let who = 0, tt = 0;
    ride(m, t => { br.forEach((b, i) => { b.g.visible = i === who; put(b, Math.sin(t * 6) * .55, Math.sin(t * 3.7) * .45); }); const a = who ? q : h, r = a.rig; const w = Math.sin(t * 6) * .3; if (who) { r.armL.rotation.x = -1.7 + w; } else r.armR.rotation.x = -1.7 + w; });
    for (let i = 2; i <= d.draw.length; i++) { who = i % 2; G.BK.noise(.3, 1500 + i * 150, .07); await T(m, 780); S.step = i; G.BK.note(392 * 2 ** (i / 9), .2, 'triangle', .16); } await s1; who = -1; G.sfx('win');
    const sp = glow(m.prop(p => { for (let i = 0; i < 8; i++) star(p, Math.cos(i * .785) * 1.45, Math.sin(i * .785) * 1.15, 0, .13, i % 2 ? '#ffd23f' : '#ff9fc4'); }, X + ex + .3 * s, 1.9, Z + ez + .3 * c, { shadow: false, ry: er })); T(m, 1400, u => sp.g.scale.setScalar(.7 + u * .45)).catch(() => {}); C.pal.anim = 'cheer'; await Promise.all([say(m, 'Tranh đẹp quá, để trên giá nhé!', 'Beautiful picture!'), m.play('cheer', 1500)]);
  }
})();


// ===== Trong Bệnh Viện Thú Nhồi Bông: phòng khám của thú bông. Không kim tiêm, không thuốc, không đau =====
// Sáu chỗ chơi: nghe tim, soi X-quang, băng tai thỏ, đo cao với hươu cao cổ, đo mắt cho sư tử, rửa tay.
// Toạ độ trong file đều tính từ GIỮA phòng. `nest` đặt một nhóm con có tên vào p.part, sau đó run và tick lấy ra bằng N.<tên>.g; `redo` vẽ lại nhóm đó.
// S giữ những gì ở lại trong phòng sau khi chơi: phim đã chụp, thỏ đã khỏi, kính của sư tử, nam châm chiều cao, bạn đang chờ nghe tim.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), pick = a => a[Math.floor(Math.random() * a.length)];
  const PINK = '#ff8fab', DEEP = '#f2668b', CREAM = '#fff6ec', MINT = '#7fd8be', TEAL = '#3fb8a0', SUN = '#ffd23f', LILAC = '#b49cf0', SKY = '#8fd3ff', WOOD = '#d99a5b', INK = '#3a2a45', WHITE = '#ffffff', STEEL = '#cfd9e6', GREY = '#7f8ea3';
  const N = {}, S = { heart: 0, rate: 1, ph: 0, film: [2], jump: [], tag: {}, lift: 0, glass: null, n: 1 };

  // ---------- hình riêng
  const memo = {}, own = (k, f) => memo[k] || (memo[k] = f(window.THREE));
  // ---------- cọ nhẹ: cùng cách gọi như cọ của C.Paint nhưng ít tam giác hơn hẳn, để dành cho nhiều chi tiết
  const round = v => (v <= 6 ? 5 : v <= 9 ? 6 : v <= 12 ? 8 : v <= 16 ? 11 : 16), smoothN = g => { g.attributes.normal.copy(g.attributes.position); return g; };
  const quad = () => own('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), discGeo = n => own('disc' + n, T => new T.CircleGeometry(1, n));
  const ico = d => own('ico' + d, T => smoothN(new T.IcosahedronGeometry(1, d))), octa = () => own('octa', T => smoothN(new T.OctahedronGeometry(1, 0))), egg = () => own('egg', T => new T.SphereGeometry(1, 7, 4));
  const domeGeo = n => own('dome' + n, T => new T.SphereGeometry(1, n, n > 6 ? 3 : 2, 0, PI * 2, 0, PI / 2).rotateX(PI / 2));          // nửa cầu, mặt hướng nam
  const softGeo = (w, h, d, b) => own('soft' + [w, h, d, b].map(v => v.toFixed(2)), T => {                                               // hộp vát cạnh 44 tam giác: 24 đỉnh dùng chung nên cạnh vẫn mượt
    const H = [w / 2, h / 2, d / 2], V = [], M = [], I = [], id = (a, s) => a * 8 + (s[0] > 0 ? 4 : 0) + (s[1] > 0 ? 2 : 0) + (s[2] > 0 ? 1 : 0), S8 = Array.from({ length: 8 }, (_, i) => [i & 4 ? 1 : -1, i & 2 ? 1 : -1, i & 1 ? 1 : -1]);
    for (let a = 0; a < 3; a++) for (const s of S8) for (let k = 0; k < 3; k++) { V.push(s[k] * (H[k] - (k === a ? 0 : b)) + (k === 1 ? h / 2 : 0)); M.push(k === a ? s[k] : s[k] * .22); }
    const tri = (i, j, k) => { const P = n => [V[n * 3], V[n * 3 + 1] - h / 2, V[n * 3 + 2]], [A, B, D] = [P(i), P(j), P(k)], u = B.map((v, q) => v - A[q]), v = D.map((x, q) => x - A[q]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], out = A.reduce((t, x, q) => t + n[q] * (x + B[q] + D[q]), 0); out > 0 ? I.push(i, j, k) : I.push(i, k, j); }, four = (i, j, k, l) => { tri(i, j, k); tri(i, k, l); };
    for (let a = 0; a < 3; a++) { const [e, f] = [(a + 1) % 3, (a + 2) % 3], mk = (x, y, z) => { const s = []; s[a] = x; s[e] = y; s[f] = z; return s; }; for (const x of [-1, 1]) four(id(a, mk(x, -1, -1)), id(a, mk(x, 1, -1)), id(a, mk(x, 1, 1)), id(a, mk(x, -1, 1))); for (const y of [-1, 1]) for (const z of [-1, 1]) four(id(e, mk(-1, y, z)), id(e, mk(1, y, z)), id(f, mk(1, y, z)), id(f, mk(-1, y, z))); }
    for (const s of S8) tri(id(0, s), id(1, s), id(2, s));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(M, 3)); g.setIndex(I); return g;
  });
  const cylGeo = (k, n, cap) => own('cyl' + k.toFixed(2) + n + cap, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1, true).translate(0, .5, 0); if (!cap) return g; const P = [...g.attributes.position.array], M = [...g.attributes.normal.array], I = [...g.index.array], b = P.length / 3; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; P.push(sin(a) * k, 1, cos(a) * k); M.push(0, 1, 0); if (i > 1) I.push(b, b + i - 1, b + i); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(M, 3)); o.setIndex(I); return o; });
  const soft = (p, x, y, z, w, h, d, c, o = {}) => { if (o.solid) p.solid(x, z, w, d); p.raw(softGeo(w, h, d, Math.min(o.b || .25, w / 2.2, h / 2.2, d / 2.2)), x, y, z, 1, 1, 1, c, o); };
  const box = (p, x, y, z, w, h, d, c, o = {}) => (o.flat && d <= .1 ? p.raw(quad(), x, y, z + d / 2, w, h, 1, c, o) : p.box(x, y, z, w, h, d, c, o));
  const cyl = (p, x, y, z, r, h, c, o = {}) => { if (o.solid) p.post(x, z, r); p.raw(cylGeo(o.r2 == null ? 1 : o.r2 / r, r < .11 ? 5 : round(o.seg || 14), r < .11 || o.r2 === 0 || o.open ? 0 : 1), x, y, z, r, h, r, c, o); }, cone = (p, x, y, z, r, h, c, o = {}) => cyl(p, x, y, z, r, h, c, { ...o, r2: 0 });
  const ball = (p, x, y, z, r, c, o = {}) => p.raw((o.seg || 12) > 9 ? ico(1) : egg(), x, y, z, r, o.ry2 || r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dome = (p, x, y, z, r, c, o = {}) => p.raw(domeGeo(o.seg || 8), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(r < .11 ? octa() : ico(0), x, y, z, r * 1.08, r * 1.08 * (o.sy || 1), r * 1.08 * (o.sz || 1), c, o);
  const smile = (p, x, y, z, r, c = '#a8434f') => p.raw(own('smile', T => new T.CircleGeometry(1, 6, PI, PI)), x, y, z, r, r * .8, 1, c, { flat: 1 }), eye = (p, x, y, z, r) => dome(p, x, y, z, r, INK, { seg: 7 });
  const ring = (p, x, y, z, r, k, c, o = {}) => p.raw(own('ring' + (k / r).toFixed(2) + round(o.seg || 20), T => new T.TorusGeometry(1, k / r, 4, round(o.seg || 20))), x, y, z, r, r, r, c, o);
  const coin = (p, x, y, z, r, c, o = {}) => p.raw(discGeo(round(o.seg || 12)), x, y, z + .1, r, r, 1, c, { flat: 1, ...o });                // mặt tròn hướng nam
  const disc = (p, x, z, r, c, y = .06, o = {}) => p.raw(discGeo(o.seg || 28), x, y, z, r, r, 1, c, { flat: 1, rx: -PI / 2 }), slab = (p, x, z, w, d, c, y = .05) => p.raw(quad(), x, y, z + d / 2, w, d, 1, c, { flat: 1, rx: -PI / 2 });
  const heartShape = T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); s.bezierCurveTo(-1, .95, -.2, 1, 0, .48); s.bezierCurveTo(.2, 1, 1, .95, 1, .32); s.bezierCurveTo(1, -.2, .35, -.55, 0, -.95); return s; };
  const heartGeo = fat => own('heart' + fat, T => (fat ? new T.ExtrudeGeometry(heartShape(T), { depth: .3, curveSegments: 4, bevelEnabled: true, bevelThickness: .2, bevelSize: .15, bevelSegments: 1 }).translate(0, 0, -.15) : new T.ShapeGeometry(heartShape(T), 4).translate(0, 0, .1)));
  const starGeo = () => own('star', T => new T.ShapeGeometry(new T.Shape(Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5, r = i % 2 ? .45 : 1; return new T.Vector2(sin(a) * r, cos(a) * r); }))).translate(0, 0, .1));
  const heart = (p, x, y, z, s, c, o = {}) => p.raw(heartGeo(o.fat ? 1 : 0), x, y, z, s, s, o.fat ? s : 1, c, { flat: 1, ...o });
  const star = (p, x, y, z, s, c, o = {}) => p.raw(starGeo(), x, y, z, s, s, 1, c, { flat: 1, ...o });
  const plus = (p, x, y, z, s, c) => { box(p, x, y - s / 2, z, s * .32, s, .1, c, { flat: 1 }); box(p, x, y - s * .16, z, s, s * .32, .1, c, { flat: 1 }); };
  const button = (p, x, y, z, r, c, dark) => { coin(p, x, y, z, r, dark); coin(p, x, y, z + .05, r * .8, c); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) coin(p, x + a * r * .24, y + b * r * .24, z + .09, r * .12, dark, { seg: 6 }); };
  const line = (p, pts, z, t, c) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [d, e] = pts[i], L = Math.hypot(d - a, e - b), r = Math.atan2(e - b, d - a); box(p, (a + d) / 2 + sin(r) * t / 2, (b + e) / 2 - cos(r) * t / 2, z, L + t * .6, t, .06, c, { rz: r, flat: 1 }); } };
  // chữ số ghép từ bảy thanh, rõ hơn chữ in trên tấm ảnh chung
  const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const digit = (p, n, x, y, z, s, c) => { const w = s * .5, t = s * .17, h = s / 2, v = (dx, dy) => box(p, x + dx, y + dy, z, t, h + t * .4, .05, c, { flat: 1 }), u = dy => box(p, x, y + dy, z, w + t, t, .05, c, { flat: 1 }), D = { a: () => u(s - t), g: () => u(h - t / 2), d: () => u(0), f: () => v(-w / 2, h - t * .2), b: () => v(w / 2, h - t * .2), e: () => v(-w / 2, 0), c: () => v(w / 2, 0) }; for (const k of SEG[n]) D[k](); };
  const glasses = (p, x, y, z, r, c) => { for (const s of [-1, 1]) ring(p, x + s * r * 1.25, y, z, r, r * .17, c, { seg: 12 }); box(p, x, y - r * .1, z, r * .6, r * .2, r * .2, c); };

  const lens = (p, c) => { for (const s of [-1, 1]) p.raw(own('lens', T => new T.RingGeometry(.78, 1.2, 9, 1)), s * .19, .06, 0, .15, .15, 1, c, { flat: 1, rx: -.75 }); box(p, 0, .06, -.03, .1, .035, .06, c, { flat: 1 }); };                                      // kính nằm trên khay
  // thú bông ngồi, gốc ở mông, mặt hướng nam, cao khoảng 2. o: { ears: false (tai vẽ riêng), lo: hình nhẹ, patch: màu miếng vá }
  const FURS = { bear: '#c98f5a', mouse: '#c3bdd0', elephant: '#a9bfdb', lion: '#ffc55c', rabbit: '#fff3ee', cat: '#ffb566', dog: '#d9a877', frog: '#8fd97a' };
  const plush = (p, k, c, o = {}) => {
    c = c || FURS[k]; const lo = o.lo, light = k === 'mouse' || k === 'elephant' ? '#e9eefb' : '#fff3df';
    if (k === 'lion') { ball(p, 0, 1.42, -.14, .74, '#e0793a', { seg: 7, sz: .72 }); for (let i = 0; i < 9; i++) p.raw(octa(), sin(i * .698) * .66, 1.42 + cos(i * .698) * .66, -.04, .28, .28, .22, i % 2 ? '#c9602c' : '#e0793a', { rz: -i * .698 }); }
    ball(p, 0, .56, 0, .56, c, { seg: 7 }); dome(p, 0, .55, .22, .41, light, { seg: lo ? 6 : 8 }); ball(p, 0, 1.42, .04, .54, c, { sy: .94, seg: lo && k !== 'frog' ? 7 : 10 });
    for (const e of [-1, 1]) {
      dot(p, e * .34, .17, .48, .19, c, { sz: 1.7, ry: e * .25 }); coin(p, e * .42, .19, .71, .12, PINK, { seg: 6 }); dot(p, e * .55, .72, .16, .16, c, { sy: 2, rz: e * .55 });
      if (lo) coin(p, e * .2, 1.48, .5, .085, INK, { seg: 9 }); else dome(p, e * .2, 1.48, .5, .085, INK, { seg: 6, sz: 1.2 }); if (!lo) coin(p, e * .2 + .03, 1.51, .51, .026, WHITE, { seg: 5 }); coin(p, e * .34, 1.31, .36, .085, '#ff9fb2', { seg: 6, ry: e * .6 });
      if (o.ears === false) continue;
      if (k === 'bear' || k === 'lion') { dot(p, e * .38, 1.86, .06, .2, c, { sz: .6 }); coin(p, e * .38, 1.87, .09, .11, '#ffc2d1', { seg: 6 }); }
      if (k === 'mouse' || k === 'elephant') { const m = k === 'mouse', x = e * (m ? .52 : .74), y = m ? 1.88 : 1.45; ball(p, x, y, -.03, m ? .33 : .46, c, { seg: 9, sz: .25 }); dome(p, x, y, .04, m ? .22 : .31, '#ffc2d1', { sz: .25, seg: 6 }); }
      if (k === 'rabbit') ear(p, e * .21, 1.84, e * -.14, c);
      if (k === 'cat') cone(p, e * .32, 1.75, .02, .19, .4, c, { seg: 4, rz: -e * .25 });
      if (k === 'dog') dot(p, e * .54, 1.38, .05, .16, '#8a5a34', { sy: 2.1, rz: e * .2 });
      if (k === 'frog') { dot(p, e * .27, 1.9, .16, .19, c); dome(p, e * .27, 1.93, .3, .1, INK, { seg: 6 }); }
    }
    if (k === 'elephant') for (let i = 0; i < 4; i++) dot(p, sin(i * .5) * .1, 1.32 - i * .15, .6 + (i === 3 ? .09 : .02 * i), .16 - i * .014, c);
    else { dome(p, 0, 1.3, .48, .2, light, { seg: 6, sy: .75, sz: .8 }); dome(p, 0, 1.38, .59, .07, k === 'rabbit' || k === 'mouse' ? '#ff7a9c' : INK, { seg: 5 }); }
    if (k === 'bear' && !lo) p.at(.24, .36, .55, .3, q => { box(q, 0, 0, .06, .26, .26, .06, o.patch || SKY, { flat: 1 }); for (const a of [-1, 1]) box(q, a * .15, .1, .07, .1, .04, .04, INK, { flat: 1 }); });
    if (o.bow) for (const e of [-1, 1]) cone(p, e * .02, 1, .44, .13, .24, o.bow, { rz: -e * PI / 2, seg: 6 });
  };
  const ear = (p, x, y, rz, c) => { ball(p, x - sin(rz) * .36, y + cos(rz) * .36, 0, .15, c, { seg: 7, rz, ry2: .46 }); dome(p, x - sin(rz) * .36, y + cos(rz) * .36, .07, .085, '#ffb3c6', { seg: 6, rz, sy: 4 }); };
  const wrap = (p, i, c) => cyl(p, 0, .14 + i * .13, 0, .155 + (i === 1 || i === 2 ? .015 : 0), .125, i % 2 ? WHITE : c, { seg: 9, open: true });

  // Máy quay trong phòng luôn ở phía nam nhìn lên bắc, nên mặt nào quay lưng với MỌI chỗ máy quay có thể đứng thì bỏ hẳn (mặt sau, đáy). turn: các góc mà nhóm đó sẽ xoay tới.
  const cull = (p, ox = 0, oy = 0, oz = 0, turn = [0]) => {
    const P = p.P, keep = []; for (let i = 0; i < p.I.length; i += 3) {
      const [a, b, c] = [p.I[i] * 3, p.I[i + 1] * 3, p.I[i + 2] * 3], u = [0, 1, 2].map(k => P[b + k] - P[a + k]), v = [0, 1, 2].map(k => P[c + k] - P[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      if (n[1] > 300 && !P[a + 1] && !P[b + 1] && !P[c + 1]) continue;                             // mặt trên của khối nền nằm ngay dưới sàn: bỏ, kẻo lộ màu nâu khi quay gần
      if (turn.some(r => { const nx = n[0] * cos(r) + n[2] * sin(r), nz = n[2] * cos(r) - n[0] * sin(r), x = ox + P[a] * cos(r) + P[a + 2] * sin(r), y = oy + P[a + 1], z = oz + P[a + 2] * cos(r) - P[a] * sin(r); return nx * ((nx > 0 ? 9.5 : -9.5) - x) + n[1] * ((n[1] > 0 ? 13.5 : 2.4) - y) + nz * ((nz > 0 ? 25 : Math.max(0, z + 3)) - z) > 0; })) keep.push(p.I[i], p.I[i + 1], p.I[i + 2]);
    } p.I = keep;
  };
  // ---------- nhóm con có tên
  const nest = (q, name, x, y, z, draw, turn) => { q.part(x, y, z, draw); N[name] = q.parts[q.parts.length - 1]; if (turn) cull(N[name].q, x, y, z, turn); };
  const redo = (name, draw) => { const g = N[name].g; g.traverse(o => { if (o !== g && o.geometry) o.geometry.dispose(); }); g.clear(); const p = new C.Paint(); draw(p); for (const c of p.mesh().children.slice()) g.add(c); };
  const glow = name => { const T = window.THREE, m = own('basic', () => new T.MeshBasicMaterial({ vertexColors: true })); N[name].g.traverse(o => { if (o.isMesh && o.material === C.mat()) o.material = m; }); };   // màn hình tự sáng

  // ---------- phim X-quang: thứ giấu trong bụng gấu
  const HID = [
    { vi: 'Trong lớp bông có một chiếc cúc áo!', en: 'I see fluff and a button!', draw: (p, x, y, z, s) => button(p, x, y, z, s, '#ffe27a', '#d98a1f') },
    { vi: 'Trong lớp bông có một ngôi sao nhỏ!', en: 'I see fluff and a star!', draw: (p, x, y, z, s) => star(p, x, y, z, s * 1.25, SUN) },
    { vi: 'Trong lớp bông có một trái tim vải!', en: 'I see fluff and a heart!', draw: (p, x, y, z, s) => heart(p, x, y, z, s, '#ff7a9c') },
    { vi: 'Trong lớp bông có chiếc chuông nhỏ!', en: 'I see fluff and a bell!', draw: (p, x, y, z, s) => { cyl(p, x, y - s * .7, z, s, s * 1.4, SUN, { r2: s * .35, seg: 9, flat: 1 }); box(p, x, y - s * .85, z, s * 2.3, s * .25, .14, '#e89b1c', { flat: 1 }); dot(p, x, y - s, z, s * .28, '#e89b1c'); } },
  ];
  // bóng gấu trên phim, gốc ở mông, cao khoảng 2
  const film = (p, i, s, puffs = true) => p.at(0, 0, 0, 0, q => {
    const b = '#3f7fd6', b2 = '#5b9cf0', f = (x, y, r, c, z = 0) => coin(q, x, y, z - .1, r, c, { seg: 14 });
    f(0, .62, .6, b); f(0, 1.5, .55, b); for (const e of [-1, 1]) { f(e * .42, 1.96, .2, b); f(e * .42, 1.96, .1, b2, .03); f(e * .42, .16, .24, b); f(e * .64, .82, .2, b); f(e * .2, 1.58, .075, WHITE, .06); }
    if (puffs) for (const [x, y, r] of [[-.25, .4, .17], [.28, .36, .15], [-.32, .75, .15], [.32, .8, .16], [0, 1.02, .13], [-.24, 1.32, .14], [.24, 1.3, .14], [0, 1.78, .16], [.42, .14, .11], [-.42, .14, .11]]) coin(q, x, y, -.06, r, '#dcebff', { seg: 7 });
    HID[i].draw(q, 0, .66, .12, .22);
  }, s);

  // ---------- nhịp tim: đẩy vọt hai lần mỗi nhịp (thình, thịch)
  const pulse = u => Math.exp(-(((u - .12) / .07) ** 2)) + .65 * Math.exp(-(((u - .36) / .08) ** 2));
  const ecg = u => (u > .05 && u < .1 ? .18 : u > .16 && u < .2 ? -.22 : u >= .2 && u < .26 ? 1 : u >= .26 && u < .31 ? -.4 : u > .5 && u < .62 ? .25 : 0);
  let trace = null; const EN_N = 64;                                                                // đường chạy trên màn hình: một dải lưới, chỉ sửa đỉnh
  const mkTrace = () => { const T = window.THREE, g = new T.BufferGeometry(), I = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(EN_N * 6), 3)); for (let i = 0; i < EN_N - 1; i++) I.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); g.setIndex(I); const me = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#7dffb0', side: T.DoubleSide })); me.frustumCulled = false; N.mon.g.add(me); trace = { g, v: new Float32Array(EN_N), t: 0 }; };
  const beatTick = (t, dt) => {
    const old = S.ph; S.ph = (S.ph + Math.min(dt || .016, .1) * S.rate) % 1; S.ph2 = S.mine ? ((S.ph2 || 0) + Math.min(dt || .016, .1) * WHO[S.heart].rate) % 1 : S.ph; const k = 1 + pulse(S.ph2) * .28; N.pheart.g.scale.setScalar(k);
    if (S.loud && old > S.ph) { G.BK.note(120, .13, 'triangle', .5, 62); setTimeout(() => S.loud && G.BK.note(95, .12, 'triangle', .35, 55), 240 / S.rate); }
    if (!trace) mkTrace(); trace.t += Math.min(dt || .016, .1); while (trace.t > .03) { trace.t -= .03; trace.v.copyWithin(0, 1); trace.v[EN_N - 1] = ecg(S.ph); }
    const a = trace.g.attributes.position; for (let i = 0; i < EN_N; i++) { const x = -.92 + i * 1.84 / (EN_N - 1), y = trace.v[i] * .42; a.setXYZ(i * 2, x, y - .03, .02); a.setXYZ(i * 2 + 1, x, y + .035, .02); } a.needsUpdate = true;
  };
  const WHO = [
    { k: 'elephant', rate: .55, vi: 'Nghe này, tim voi to đập chậm: thình... thịch...', en: 'Listen! Big elephant, slow heart.' },
    { k: 'mouse', rate: 2.6, vi: 'Nghe này, tim chuột nhỏ đập nhanh thật nhanh!', en: 'Listen! Tiny mouse, fast heart!' },
    { k: 'bear', rate: 1.05, vi: 'Nghe này, tim gấu đập đều: thình thịch, thình thịch!', en: "Listen! Bear's heart goes boom, boom." },
  ];
  const patient = i => q => { plush(q, WHO[i].k, null, { bow: [SUN, '#ff7a6b', TEAL][i] }); };

  // ---------- thỏ
  const RAB = ['#fff3ee', '#e3cdb8', '#d8cdf2', '#ffd2dc', '#cfe3f7'], BAND = ['#ff7a9c', '#4db8f0', '#ffb52e', '#6cc95a', '#a884f0'];
  const rabbit = (r, name) => q => {                                                                // tai đau là nhóm con để dựng lên được; r: { c, side, band }
    plush(q, 'rabbit', r.c, { ears: false, bow: r.band }); ear(q, -r.side * .21, 1.84, r.side * .14, r.c);
    nest(q, name, r.side * .21, 1.82, 0, w => ear(w, 0, 0, 0, r.c)); for (let i = 0; i < 4; i++) nest(N[name].q, name + i, 0, 0, 0, w => wrap(w, i, r.band));
  };
  const jumper = r => q => { plush(q, 'rabbit', r.c, { lo: 1, ears: false }); for (const e of [-1, 1]) ear(q, e * .21, 1.84, -e * .14, r.c); cyl(q, r.side * .235, 2, 0, .19, .3, r.band, { seg: 9, rz: -r.side * .14 }); };
  const fresh = () => ({ c: pick(RAB.filter(c => !S.rab || c !== S.rab.c)), side: pick([-1, 1]), band: pick(BAND.filter(c => !S.rab || c !== S.rab.band)) });
  const SEAT = [-2.35, 1.35, -6.6], TRAMP = [4, 1.4], SLOT = [[0, .38], [-.62, -.42], [.66, -.4]];

  // ---------- bảng đo mắt
  const SHAPES = [[0, 3.05, .46, 0], [-.62, 2.05, .34, 1], [.62, 2.05, .34, 2], [-.85, 1.23, .24, 3], [0, 1.23, .24, 0], [.85, 1.23, .24, 1], [-.96, .6, .15, 2], [-.32, .6, .15, 1], [.32, .6, .15, 0], [.96, .6, .15, 3]];
  const shape = (p, x, y, z, s, k, c) => { if (k === 0) star(p, x, y, z, s * 1.05, c); if (k === 1) heart(p, x, y, z, s * .92, c); if (k === 2) coin(p, x, y, z + .05, s * .9, c, { seg: 14 }); if (k === 3) { box(p, x, y - s * .85, z, s * 1.3, s * .95, .1, c, { flat: 1 }); p.roof(x, y + s * .1, z + .05, s * 1.8, s * .75, .1, c, { flat: 1 }); } };
  const chart = blur => q => SHAPES.forEach(([x, y, s, k], i) => { if (!blur) return shape(q, x, y, 0, s, k, [DEEP, '#3f8fe0', TEAL][i % 3]); [[-.11, .05, '#ddcbe4'], [.1, -.03, '#bfc6dc']].forEach(([a, b, c], j) => shape(q, x + a, y + b, j * .015, s * 1.08, k, c)); });
  const STEP = .3, TK = 1.2, LX = 8.1, LZ = -5.9, CX = 10.2;
  const GLASS = ['#4db8f0', '#ff7a6b', '#7a5cd6', '#2fae86'];

  // ---------- thước hươu cao cổ: mỗi số cao bằng một khối bông
  const UNIT = .38, RX = 1.55, RZ = -8.72;
  const poster = `<svg viewBox="0 0 120 120"><rect width="120" height="120" rx="10" fill="#e8f8ff"/><rect x="5" y="5" width="110" height="110" rx="8" fill="none" stroke="#3fb8a0" stroke-width="4"/>${[0, 1, 2, 3].map(i => { const x = 33 + (i % 2) * 54, y = 34 + Math.floor(i / 2) * 52; return `<circle cx="${x}" cy="${y}" r="22" fill="#fff"/>` + ['<path d="M0-14Q10 0 0 8Q-10 0 0-14Z" fill="#4db8f0"/>', '<rect x="-9" y="-5" width="18" height="16" rx="4" fill="#ff8fab"/><rect x="-3" y="-13" width="6" height="8" fill="#7f8ea3"/>', '<ellipse cx="-5" cy="1" rx="6" ry="12" fill="#ffcf9f" transform="rotate(20)"/><ellipse cx="5" cy="1" rx="6" ry="12" fill="#f6b980" transform="rotate(-20)"/><circle cx="0" cy="9" r="4" fill="#bfe8ff"/>', '<rect x="-12" y="-9" width="24" height="19" rx="3" fill="#ffd23f"/><path d="M-12-2H12" stroke="#fff" stroke-width="3"/>'][i].replace(/^/, `<g transform="translate(${x} ${y})">`) + '</g>'; }).join('')}</svg>`;

  const side = (p, s, y, h, off, c) => p.raw(own('side' + s, T => { const g = new T.PlaneGeometry(1, 1).translate(0, .5, 0).rotateY(-s * PI / 2), n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -s * .25, .15, .95); return g; }), s * off, y, 0, 1, h, 18, c, { flat: 1 });
  // ---------- đồ đạc đứng yên
  function decor(p) {
    // ốp tường hồng có nẹp trắng, viền nhịp tim chạy ngang
    box(p, 0, 0, -8.96, 26, 1.35, .1, '#ffc6d3'); box(p, 0, 1.35, -8.94, 26, .14, .16, WHITE); for (const s of [-1, 1]) { side(p, s, 0, 7.15, 12.98, '#b9f0e1'); side(p, s, 0, 1.35, 12.93, '#ffc6d3'); box(p, s * 12.94, 1.35, 0, .16, .14, 18, WHITE); }
    line(p, [[-6.4, 6.45], [-5.9, 6.45], [-5.7, 6.75], [-5.45, 6.1], [-5.25, 6.45], [-4.9, 6.45]], -8.95, .1, DEEP); line(p, [[-.4, 6.45], [.2, 6.45], [.4, 6.75], [.65, 6.1], [.85, 6.45], [1.3, 6.45]], -8.95, .1, DEEP); line(p, [[4.2, 6.45], [7, 6.45], [7.2, 6.75], [7.45, 6.1], [7.65, 6.45], [12.6, 6.45]], -8.95, .1, DEEP);
    for (const s of [-1, 1]) p.at(s * 13.02, 0, 0, -s * PI / 2, q => { line(q, [[-8.6, 6.45], [-2.4, 6.45], [-2.2, 6.75], [-1.95, 6.1], [-1.75, 6.45], [8.6, 6.45]], 0, .1, DEEP); for (let i = 0; i < 5; i++) heart(q, -7 + i * 3.1, 4.6 + (i % 2) * .7, 0, .3, [PINK, '#ffe08a', '#9fdcff'][i % 3]); });
    // vạch màu dưới sàn dẫn đường như bệnh viện thật
    const way = (c, ...pts) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [d, e] = pts[i]; slab(p, (a + d) / 2, (b + e) / 2, Math.abs(a - d) + .2, Math.abs(b - e) + .2, c, .045); } };
    way(DEEP, [-.5, 7.4], [-.5, 3.6], [-8.2, 3.6], [-8.2, 2.6]); way('#4db8f0', [0, 7.4], [0, -2.6], [-9.2, -2.6], [-9.2, -3.6]); way('#6cc95a', [.5, 7.4], [.5, 3.6], [8.2, 3.6], [8.2, 4.2]); way('#ffb52e', [.25, 7.4], [.25, -3.1], [7.6, -3.1]);
    // thảm hình cúc áo
    disc(p, -3.2, .4, 2.7, PINK, .06); disc(p, -3.2, .4, 2.45, '#ffe0e8', .075); disc(p, -3.2, .4, 1.75, '#ffc6d3', .09); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) disc(p, -3.2 + a * .55, .4 + b * .55, .27, DEEP, .11, { seg: 12 });
    p.sign(-2.7, 5.5, -8.86, 'PHÒNG KHÁM GẤU BÔNG', { w: 6.2, h: 1.05, bg: '#fffaf0', fg: '#d6336c', frame: DEEP });

    // --- X-quang: bục, màn hình, bàn điều khiển, hộp đèn treo phim
    cyl(p, -9.3, 0, -7.35, 1.35, .14, STEEL, { seg: 18 }); cyl(p, -9.3, .12, -7.35, 1.15, .32, MINT, { seg: 18, solid: true }); soft(p, -9.3, 2.86, -8.9, 5.1, 3.36, .3, '#e9eef6', { b: .14 }); box(p, -9.3, 3.02, -8.78, 4.72, 3.04, .08, '#0d2352'); p.sign(-9.3, 6.32, -8.8, 'X-QUANG', { w: 2.1, h: .52, bg: '#2f6fd0', fg: '#ffffff', frame: '#1c4a96' });
    for (const s of [-1, 1]) { cyl(p, -9.3 + s * 1.9, 0, -8.6, .1, 2.9, GREY, { seg: 7 }); box(p, -9.3 + s * 1.9, 0, -7.6, .22, .08, 2, '#a9b8cc'); }
    box(p, -6.9, 0, -7.2, 1.1, .95, .8, WHITE, { solid: true }); box(p, -6.9, .55, -6.79, .9, .24, .04, MINT); box(p, -6.9, .92, -7.15, 1.2, .1, .9, '#a9b8cc', { rx: .18 }); cyl(p, -7.15, 1.02, -7.05, .17, .12, '#ff5d5d', { seg: 10 }); cyl(p, -6.68, 1.02, -7.05, .12, .1, '#6cc95a', { seg: 8 });
    soft(p, -5.95, 1.7, -8.9, 1.15, 4.1, .2, '#b8c7d9', { b: .08 }); for (let i = 0; i < 3; i++) { box(p, -5.95, 1.82 + i * 1.32, -8.78, .95, 1.2, .05, '#f4fbff', { flat: 1 }); box(p, -5.95, 2.95 + i * 1.32, -8.74, .3, .08, .08, GREY); }

    // --- giường, rèm, cửa sổ, đèn khám
    p.window(-2.7, 2.75, -8.9, 2.7, 2.2); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cyl(p, -2.7 + s * (1.55 + i * .24), 1.5, -8.62, .15, 3.75, i % 2 ? WHITE : PINK, { seg: 7, open: true }); cyl(p, -5.1, 5.2, -8.6, .06, 4.8, WOOD, { rz: -PI / 2, seg: 6 }); for (const s of [-1, 1]) ball(p, -2.7 + s * 2.42, 5.2, -8.6, .13, SUN, { seg: 6 });
    p.solid(-2.7, -6.6, 4.7, 2.3); for (const a of [-1, 1]) { box(p, -2.7 + a * 1.75, .22, -6.6, .16, .16, 1.9, GREY); for (const b of [-1, 1]) cyl(p, -2.7 + a * 1.75 - .06, .16, -6.6 + b * .85, .16, .12, INK, { rz: -PI / 2, seg: 8 }); } box(p, -2.7, .24, -6.6, 3.5, .14, .3, GREY); box(p, -4.2, .05, -5.35, .5, .12, .34, '#ff5d5d');      // bàn đạp nâng giường
    cyl(p, -.15, 0, -8.35, .32, .1, GREY, { seg: 10 }); cyl(p, -.15, 0, -8.35, .06, 4.7, STEEL, { seg: 6 }); box(p, -.75, 4.62, -7.9, 1.55, .08, .08, STEEL, { ry: .65 }); cyl(p, -1.35, 4.2, -7.45, .55, .34, WHITE, { r2: .2, seg: 14 }); cyl(p, -1.35, 4.16, -7.45, .45, .06, '#fff3b0', { seg: 14, flat: 1 });
    // tủ dụng cụ thấp: băng cuộn, bông, miếng dán
    box(p, .55, 0, -8.25, 1, 1.5, 1.1, WHITE, { solid: true }); for (let i = 0; i < 3; i++) { box(p, .55, .1 + i * .46, -7.69, .86, .4, .04, [PINK, MINT, SKY][i]); coin(p, .55, .3 + i * .46, -7.76, .05, SUN, { seg: 6 }); } cyl(p, .35, 1.5, -8.2, .14, .3, '#ff7a9c', { seg: 9 }); cyl(p, .72, 1.5, -8.1, .16, .24, WHITE, { seg: 9 }); for (const a of [-1, 0, 1]) dot(p, .55 + a * .12, 1.88 - Math.abs(a) * .05, -8.45, .13, WHITE); cyl(p, .55, 1.5, -8.45, .22, .32, '#bfe8ff', { seg: 9 });

    // --- hươu cao cổ: thước ở bên trái, cổ thẳng đứng, thân bên phải
    box(p, RX, .1, RZ - .1, 1.05, 11 * UNIT + .35, .14, '#7a5236'); box(p, RX, .14, RZ, .93, 11 * UNIT + .27, .1, '#fff7d6', { flat: 1 }); for (let i = 1; i <= 11; i++) { box(p, RX + .31, i * UNIT - .025, RZ + .08, .28, .05, .03, '#d6336c', { flat: 1 }); if (i < 11) { box(p, RX + .38, (i - .5) * UNIT, RZ + .08, .14, .03, .03, '#b98a6a', { flat: 1 }); if (i < 10) digit(p, i, RX - .15, i * UNIT - .13, RZ + .06, .27, [DEEP, '#2f8fd6', '#2fa06f'][i % 3]); else { digit(p, 1, RX - .34, i * UNIT - .13, RZ + .06, .27, DEEP); digit(p, 0, RX - .06, i * UNIT - .13, RZ + .06, .27, DEEP); } } }
    const GI = '#ffc24a', BR = '#b9743b'; soft(p, 2.75, .5, -8.6, 1.02, 4.9, .55, GI, { b: .25 }); for (const [x, y] of [[2.5, 2.7], [3, 3.3], [2.52, 3.95], [3.02, 4.5], [2.98, 2.15]]) p.at(x, y, -8.3, 0, q => coin(q, 0, 0, 0, .19, BR, { seg: 6 }));
    soft(p, 3.75, 1.05, -8.35, 2.6, 1.7, 1.1, GI, { b: .5 }); for (const [x, y, r] of [[3.65, 2.2, .24], [4.25, 1.6, .28], [3.55, 1.45, .2], [4.6, 2.2, .18]]) coin(p, x, y, -7.82, r, BR, { seg: 6 }); for (const x of [2.75, 4.65]) for (const z of [-8.6, -8.05]) { cyl(p, x, 0, z, .2, 1.4, GI, { seg: 8 }); cyl(p, x, 0, z, .23, .26, BR, { seg: 8 }); } p.solid(3.75, -8.35, 2.7, 1.2);
    box(p, 5.1, 1.5, -8.3, .1, .95, .1, GI, { rz: .35 }); dot(p, 4.95, 1.45, -8.3, .16, BR); box(p, 2.4, .02, -7.55, 1.9, .06, 1.1, MINT); for (const s of [-1, 1]) box(p, 2.55 + s * .22, .08, -7.5, .24, .02, .5, WHITE, { flat: 1 });     // dấu bàn chân để đứng
    // cân
    box(p, 5.55, 0, -7.75, 1.2, .22, 1.1, '#5aa9e6', { solid: true }); cyl(p, 5.55, .2, -8.2, .1, 1.8, STEEL, { seg: 7 }); coin(p, 5.55, 2.25, -8.24, .48, '#5aa9e6', { seg: 16 }); coin(p, 5.55, 2.25, -8.18, .39, WHITE, { seg: 16 }); for (let i = 0; i < 8; i++) box(p, 5.55 + sin(i * PI / 4) * .31, 2.225 + cos(i * PI / 4) * .31, -8.08, .05, .05, .02, INK, { flat: 1 }); box(p, 5.62, 2.25, -8.07, .05, .28, .03, '#ff5d5d', { rz: -.5, flat: 1 });
    p.at(5.55, .22, -7.6, .1, q => { ball(q, 0, .3, 0, .33, SUN, { seg: 8, sz: 1.2 }); ball(q, 0, .72, .12, .24, SUN, { seg: 8 }); dot(q, 0, .68, .38, .1, '#ff9f43', { sy: .5 }); for (const e of [-1, 1]) eye(q, e * .1, .78, .3, .045); });

    // --- góc đo mắt: bảng hình, ghế sư tử, bàn để kính
    box(p, CX, 1.62, -8.92, 3.05, 4.4, .16, TEAL); box(p, CX, 1.74, -8.82, 2.82, 4.16, .1, '#fffef8', { flat: 1 }); for (const y of [2.6 + .62, 2.6 + 1.85 - .32, 2.6 + 2.62 - .18]) box(p, CX, y - .1, -8.76, 2.5, .03, .03, '#e6e0ee', { flat: 1 }); box(p, CX, 5.98, -8.7, 2.2, .14, .4, WHITE); box(p, CX, 5.94, -8.66, 2, .05, .3, '#fff3b0', { flat: 1 });
    soft(p, LX, 0, LZ, 1.7, .62, 1.5, LILAC, { b: .2 }); p.solid(LX, LZ, 1.7, 1.5); cyl(p, 6.05, 0, -5.6, .09, .8, WOOD, { seg: 7 }); cyl(p, 6.05, 0, -5.6, .4, .08, WOOD, { seg: 10 }); cyl(p, 6.05, .8, -5.6, .72, .1, WHITE, { seg: 14 }); p.post(6.05, -5.6, .7);

    // --- góc nghe tim: ghế bành, chân màn hình
    p.at(-10.7, 0, .7, .35, q => { soft(q, 0, .1, 0, 2.3, .72, 1.9, DEEP, { b: .25, solid: true }); soft(q, 0, .55, -.8, 2.3, 1.75, .55, PINK, { b: .26 }); for (const e of [-1, 1]) soft(q, e * 1.05, .5, .05, .42, .72, 1.7, PINK, { b: .2 }); soft(q, 0, .74, .1, 1.6, .16, 1.5, '#ffe0e8', { b: .07 }); });
    cyl(p, -8.35, 0, -1, .5, .12, GREY, { seg: 12 }); cyl(p, -8.35, .1, -1, .08, 1.5, STEEL, { seg: 7 }); soft(p, -8.35, 1.5, -1.05, 2.3, 1.5, .3, WHITE, { b: .12 }); box(p, -8.35, 1.62, -.92, 2.02, 1.24, .05, '#10352c'); heart(p, -7.5, 2.7, -.88, .1, '#ff5c80'); p.post(-8.35, -1, .5);

    // --- bàn sửa búp bê sát tường trái: hộp cúc, cuộn chỉ, tay chân bông, búp bê chờ lắp chân
    box(p, -12.2, .92, -3.6, 1.5, .14, 3.4, WOOD); for (const [a, b] of [[-11.6, -5.1], [-11.6, -2.1], [-12.8, -5.1], [-12.8, -2.1]]) box(p, a, 0, b, .14, .92, .14, '#b07a42'); p.solid(-12.2, -3.6, 1.5, 3.4); box(p, -12.2, .3, -3.6, 1.3, .1, 3.2, '#b07a42'); for (const [z, c] of [[-4.6, '#fffaf0'], [-3.5, SKY], [-2.6, PINK]]) soft(p, -12.2, .4, z, .9, .45, .75, c, { b: .12 });
    p.at(-12, 1.06, -3.1, .9, q => { cyl(q, 0, 0, 0, .3, .62, '#ff7a6b', { r2: .16, seg: 8 }); ball(q, 0, .86, 0, .28, '#ffdcb8', { seg: 8 }); ball(q, 0, .93, -.06, .3, '#8b5a2b', { seg: 8 }); for (const e of [-1, 1]) { coin(q, e * .1, .88, .18, .035, INK, { seg: 5 }); dot(q, e * .3, .8, -.05, .12, '#8b5a2b', { sy: 1.5 }); } box(q, .12, .02, .36, .13, .13, .42, '#ffdcb8'); });
    cyl(p, -11.75, 1.06, -4, .08, .5, '#ffdcb8', { rz: PI / 2, ry: .7, seg: 6 }); cyl(p, -11.7, 1.06, -4.5, .08, .5, '#c98f5a', { rz: PI / 2, ry: -.4, seg: 6 }); for (let i = 0; i < 3; i++) { cyl(p, -12.6, 1.06, -5 + i * .48, .2, .32, ['#8763d9', '#ff9f43', '#4db8f0'][i], { seg: 8 }); cyl(p, -12.6, 1.38, -5 + i * .48, .24, .06, WOOD, { seg: 8 }); }
    for (const y of [2.7, 4]) { box(p, -12.6, y, -3.6, .75, .1, 3.4, WOOD); for (let i = 0; i < 4; i++) { const z = -4.85 + i * .84, c = [PINK, SUN, SKY, '#8fd97a', LILAC, '#ffb98a', MINT, '#ff7a6b'][i + (y > 3 ? 4 : 0)]; if (y < 3) { cyl(p, -12.55, y + .1, z, .27, .6, '#eaf7ff', { seg: 9, open: true }); cyl(p, -12.55, y + .12, z, .285, .36, c, { seg: 9, open: true }); cyl(p, -12.55, y + .7, z, .29, .1, WOOD, { seg: 9 }); } else p.at(-12.55, y + .1, z, 1.2, q => { dot(q, 0, .25, 0, .26, c); dot(q, 0, .62, .03, .23, c); for (const e of [-1, 1]) { dot(q, e * .15, .84, 0, .1, c); coin(q, e * .08, .66, .16, .035, INK, { seg: 5 }); } }); } }

    // --- bồn rửa tay tròn có bục cho bé đứng, xà phòng, khăn, tranh các bước
    cyl(p, 8.3, 0, 3, .6, .55, '#a9d8f5', { seg: 12, open: true }); cyl(p, 8.3, .4, 3, .85, .4, WHITE, { r2: 1.25, seg: 18 }); disc(p, 8.3, 3, 1.14, '#7fd0ff', .83, { seg: 18 }); ring(p, 8.3, .82, 3, 1.2, .1, WHITE, { rx: PI / 2, seg: 20 }); p.post(8.3, 3, 1.3);
    p.at(9.5, .84, 3, -1.95, q => { ball(q, 0, .3, 0, .36, SUN, { sz: 1.15 }); ball(q, 0, .82, .2, .28, SUN); dome(q, 0, .77, .42, .15, '#ff9f43', { seg: 6, sy: .5, sz: 1.6 }); for (const e of [-1, 1]) eye(q, e * .13, .92, .4, .06); dot(q, 0, .36, -.44, .14, SUN); });      // vòi vịt vàng
    soft(p, 7.12, .84, 3, .36, .5, .34, '#ff9fc4', { b: .1 }); cyl(p, 7.12, 1.3, 3, .06, .22, WHITE); box(p, 7.24, 1.48, 3, .34, .08, .12, WHITE);
    p.sign(12.86, 2.3, 4, poster, { w: 2.5, h: 2.5, ry: -PI / 2 }); box(p, 12.6, 1.85, 4.2, .5, .1, 1.5, WOOD); for (let i = 0; i < 3; i++) box(p, 12.45, 1.18, 3.75 + i * .45, .08, .72, .36, [SKY, PINK, SUN][i]);
    soft(p, 8.3, 0, 1.2, 1.7, STEP, .95, MINT, { b: .06 });

    // --- bể cá (mặt trước để trống cho dễ nhìn)
    box(p, 11.6, 0, TK, 2.5, .85, 1.2, '#b07a42', { solid: true }); box(p, 11.6, .06, TK + .62, 2.3, .7, .04, WOOD); box(p, 11.6, .85, TK - .52, 2.4, 1.45, .06, '#5cc3f2', { top: '#b4eaff', flat: 1 }); box(p, 11.6, .85, TK, 2.4, .14, 1.05, '#ffe3a3'); for (const s of [-1, 1]) for (const z of [TK - .5, TK + .5]) box(p, 11.6 + s * 1.2, .85, z, .08, 1.5, .08, STEEL); for (const z of [TK - .5, TK + .5]) box(p, 11.6, 2.3, z, 2.5, .08, .1, STEEL); for (const s of [-1, 1]) box(p, 11.6 + s * 1.2, 2.3, TK, .1, .08, 1.05, STEEL);
    for (const [x, h, c] of [[10.75, .75, '#4aa84e'], [10.95, .5, '#8fd97a'], [12.4, .85, '#4aa84e'], [12.2, .5, '#ff7a9c']]) cone(p, x, .98, TK - .25, .11, h, c, { seg: 5 }); cyl(p, 11.7, .98, TK - .2, .3, .32, '#ff9f80', { seg: 7 }); cone(p, 11.7, 1.3, TK - .2, .36, .32, DEEP, { seg: 7 });

    // --- quầy tiếp đón của cô y tá, thấp để không che bé
    soft(p, -5.6, 0, 6.7, 3.7, 1.02, 1, WHITE, { b: .2, solid: true }); box(p, -5.6, 1, 6.7, 3.9, .1, 1.15, PINK); p.sign(-5.6, .26, 7.23, 'TIẾP ĐÓN', { w: 2.2, h: .52, bg: '#7fd8be', fg: '#ffffff', board: false }); for (const s of [-1, 1]) heart(p, -5.6 + s * 1.45, .54, 7.18, .2, DEEP);
    box(p, -6.6, 1.1, 6.6, .75, .05, .55, '#fffaf0'); box(p, -6.6, 1.15, 6.6, .55, .02, .4, SKY); cyl(p, -4.3, 1.1, 6.6, .17, .3, SKY, { seg: 8 }); for (const [a, c] of [[-.12, PINK], [.12, SUN], [0, LILAC]]) { box(p, -4.3 + a, 1.4, 6.6, .04, .3, .04, '#4aa84e'); dot(p, -4.3 + a, 1.75, 6.6, .13, c); } cyl(p, -5.4, 1.1, 6.7, .2, .1, SUN, { r2: .05, seg: 9 }); dot(p, -5.4, 1.23, 6.7, .05, SUN);

    // --- ghế chờ, bàn đồ chơi, cây
    box(p, 12.1, .42, 7, 1.1, .16, 3.4, SKY); for (const z of [5.6, 8.4]) box(p, 12.1, 0, z, .9, .42, .14, GREY); box(p, 12.62, .55, 7, .12, .55, 3.4, SKY); p.solid(12.1, 7, 1.1, 3.4);
    p.at(12, .56, 6, -.75, q => { plush(q, 'frog', null, { lo: 1 }); heart(q, .2, .72, .58, .11, WHITE); }, .66); p.at(12, .56, 7.05, -.7, q => { plush(q, 'cat', null, { lo: 1 }); cyl(q, 0, 1.58, .04, .52, .2, WHITE, { seg: 10, rz: .14 }); }, .66); p.at(12, .56, 8.05, -.65, q => plush(q, 'dog', null, { lo: 1, bow: '#ff5d5d' }), .66);
    cyl(p, 9.6, .42, 7.1, .85, .1, SUN, { seg: 14 }); cyl(p, 9.6, 0, 7.1, .16, .42, WOOD, { seg: 7 }); p.post(9.6, 7.1, .85); for (const [x, z, y, c] of [[9.3, 7, .52, '#ff7a6b'], [9.62, 7.05, .52, '#4db8f0'], [9.45, 7.02, .8, '#7ed957']]) box(p, x, y, z, .28, .28, .28, c); box(p, 10, .52, 7.3, .5, .07, .36, LILAC, { ry: .5 });
    for (const [x, z] of [[-12, 7.6], [12.2, -7.6]]) { cyl(p, x, 0, z, .42, .62, x < 0 ? SUN : PINK, { r2: .56, seg: 10 }); for (let i = 0; i < 6; i++) dot(p, x + cos(i * 1.05) * .4, 1.1 + (i % 2) * .22, z + sin(i * 1.05) * .4, .2, i % 2 ? '#57b84a' : '#7dd068', { seg: 6, sy: 2.2, rz: -cos(i * 1.05) * .5 }); p.post(x, z, .55); }
    soft(p, -12.2, 0, 4.4, 1.3, .5, 1.3, LILAC, { b: .2, solid: true }); p.at(-12.2, .5, 4.4, 1, q => plush(q, 'bear', '#e8b98a', { lo: 1, patch: PINK, bow: TEAL }), .62);
    // sàn nhún của các bạn thỏ đã khỏi
    const [tx, tz] = TRAMP; disc(p, tx, tz, 2.05, '#d8f5c9', .065); for (let i = 0; i < 6; i++) cyl(p, tx + cos(i * 1.047) * 1.45, 0, tz + sin(i * 1.047) * 1.45, .08, .48, GREY, { seg: 6 }); cyl(p, tx, .44, tz, 1.45, .06, '#4a5b8c', { seg: 22, flat: 1 }); ring(p, tx, .49, tz, 1.5, .14, '#ffb52e', { rx: PI / 2, seg: 22 }); p.post(tx, tz, 1.65); p.sign(tx, .02, tz + 1.72, 'KHỎI RỒI!', { w: 2, h: .54, bg: '#6cc95a', fg: '#ffffff', board: false, rx: -.35 });
  }

  // ---------- sáu phần cử động, mỗi phần một góc
  const smooth = (g, k, to, dt, sp = 6) => { g[k] += (to - g[k]) * (1 - Math.exp(-(dt || .016) * sp)); };
  function moving(p) {
    S.rab = S.rab || fresh();
    p.part(0, 0, 0, q => {                                                                          // X-quang
      nest(q, 'xbear', -9.3, .46, -7.35, w => plush(w, 'bear'), [0]); nest(q, 'scr', -9.3, 3.2, -8.7, w => film(w, 0, 1.28), [0]); for (let i = 0; i < 3; i++) nest(q, 'film' + i, -5.95, 1.9 + i * 1.32, -8.7, () => {});
      nest(q, 'gate', -11.3, 0, -6.05, w => { for (const e of [-1, 1]) { box(w, e * 1.2, 0, 0, .2, 3.3, .22, WHITE); box(w, e * 1.2, 0, 0, .45, .14, .7, GREY); box(w, e * 1.2, 1.3, .1, .1, .5, .06, MINT); } soft(w, 0, 3.16, 0, 2.7, .32, .34, '#5aa9e6', { b: .12 }); nest(w, 'ray', 0, 1.2, 0, r => { box(r, 0, 0, 0, 2.2, .07, .06, '#7ae8ff', { flat: 1 }); }); }, [0]);
    }, () => { if (!S.scr) { S.scr = 1; glow('scr'); glow('ray'); S.film.forEach((f, i) => redoFilm(i)); } });
    p.part(0, 0, 0, q => {                                                                          // giường và bạn thỏ đợi băng
      nest(q, 'bed', -2.7, .5, -6.6, w => { box(w, 0, 0, 0, 4.2, .2, 2, STEEL); soft(w, 0, .18, 0, 4.1, .4, 1.95, WHITE, { b: .15 }); soft(w, .95, .3, 0, 2.2, .34, 2.06, MINT, { b: .12 }); heart(w, 1, .64, .3, .26, WHITE, { rx: -PI / 2 }); heart(w, 1.55, .64, -.35, .18, PINK, { rx: -PI / 2 }); soft(w, -1.5, .5, 0, .9, .32, 1.4, '#ffe0e8', { b: .14 }); soft(w, -2.16, -.1, 0, .22, 1.5, 2.1, PINK, { b: .1 }); soft(w, 2.16, -.1, 0, .22, 1, 2.1, PINK, { b: .1 }); for (const e of [-1, 1]) box(w, e * .9, -1.3, 0, .2, 1.32, .2, GREY); }, [0]);
      nest(q, 'rab', ...SEAT, rabbit(S.rab, 'ear'), [-.15, .15, .5, 1]);
    }, (g, t, dt) => { N.bed.g.position.y = .5 + S.lift; if (!S.fly) { const r = N.rab.g; r.position.set(SEAT[0], SEAT[1] - .26 + S.lift, SEAT[2]); r.rotation.y = sin(t * .8) * .12; } if (S.droop == null) { S.droop = 1; bare(); } N.ear.g.rotation.z = -S.rab.side * (S.droop * (1.7 + sin(t * 2.1) * .1) + .14); });
    p.part(TRAMP[0], .5, TRAMP[1], q => { if (!S.jump.length) S.jump = [{ c: '#e3cdb8', side: 1, band: '#4db8f0' }]; for (let i = 0; i < 3; i++) nest(q, 'jump' + i, SLOT[i][0], 0, SLOT[i][1], w => { if (S.jump[i]) jumper(S.jump[i])(w); }, [-.5, 0, .5]); }, (g, t) => { for (let i = 0; i < 3; i++) { const j = N['jump' + i].g, u = Math.abs(sin(t * 2.6 + i * 1.1)); j.position.y = u * (.95 + i * .12); j.scale.set(.66 * (1.08 - u * .08), .66 * (.86 + Math.min(1, u * 3) * .14), .66); j.rotation.y = sin(t * .7 + i * 2) * .5; } });
    p.part(0, 0, 0, q => {                                                                          // hươu cao cổ: đầu lắc lư, thanh đo, nam châm
      nest(q, 'gira', 2.75, 5.2, -8.35, w => { const Y = '#ffc24a'; ball(w, 0, .55, .1, .62, Y, { seg: 11, sy: .95 }); ball(w, 0, .3, .55, .42, '#ffe6b0', { seg: 9, sy: .72 }); for (const e of [-1, 1]) { dot(w, e * .14, .42, .93, .05, '#b9743b'); eye(w, e * .27, .74, .6, .11); coin(w, e * .27 + .03, .78, .61, .035, WHITE, { seg: 5 }); dot(w, e * .42, .45, .52, .1, '#ff9fb2'); cyl(w, e * .22, 1.05, .05, .06, .32, Y, { seg: 6 }); dot(w, e * .22, 1.42, .05, .13, '#b9743b'); ball(w, e * .74, .78, 0, .17, Y, { seg: 7, sz: .5, sy: .8, rz: e * .4 }); } smile(w, 0, .24, .97, .13); }, [-.24, 0, .24]);
      nest(q, 'bar', 2.15, 10 * UNIT, -7.95, w => { soft(w, .36, 0, 0, 1.42, .12, 1.25, '#6cc95a', { b: .05 }); box(w, -.32, .02, -.62, .34, .09, .16, '#ff5d5d', { flat: 1 }); dot(w, .9, .24, .3, .15, '#ff7a6b'); dot(w, .9, .24, .3, .1, INK, { sz: 1.6 }); }, [0]);   // thanh lá có con bọ rùa
      for (const [k, c] of [['bum', '#2f8fd6'], ['bean', '#ff5c8a']]) nest(q, 'mag' + k, RX - .6, 0, RZ + .14, w => { if (k === 'bum') star(w, 0, 0, 0, .25, c); else heart(w, 0, 0, 0, .23, c); });
    }, (g, t, dt) => { N.gira.g.rotation.z = sin(t * 1.1) * .07; N.gira.g.rotation.y = sin(t * .6) * .22; smooth(N.bar.g.position, 'y', S.bar == null ? 10 * UNIT : S.bar, dt, 5); for (const k of ['bum', 'bean']) { const m = N['mag' + k].g; m.visible = S.tag[k] != null; if (m.visible) m.position.y = S.tag[k]; } });
    p.part(0, 0, 0, q => {                                                                          // đo mắt
      nest(q, 'sharp', CX, 1.95, -8.74, chart(false)); nest(q, 'spot', CX, 5, -8.7, w => ring(w, 0, 0, 0, .62, .06, '#ffb52e', { seg: 16, flat: 1 }));
      nest(q, 'lion', LX, .6, LZ, w => { plush(w, 'lion', null, { bow: TEAL }); nest(w, 'lgl', 0, 1.49, .62, () => {}); }, [0, .4, 1, 1.7, 2.4]);
      for (let i = 0; i < 3; i++) nest(q, 'gl' + i, 6.05, .95, -5.9 + i * .3, w => lens(w, GLASS[i]));
    }, (g, t, dt) => { const l = N.lion.g; N.sharp.g.visible = !S.dim; N.spot.g.visible = !!S.aim; if (S.aim) { const [x, y, s] = SHAPES[S.aim - 1], o = N.spot.g; o.position.set(CX + x, 1.95 + y, -8.64); o.scale.setScalar(s * 2.4); } smooth(l.rotation, 'y', S.look == null ? .25 + sin(t * .7) * .12 : S.look, dt, 5); l.rotation.z = sin(t * 1.6) * .03; l.position.y = .6 + (S.happy ? Math.abs(sin(t * 6)) * .22 : 0); });
    p.part(0, 0, 0, q => {                                                                          // nghe tim, màn hình nhịp tim, và đàn cá
      nest(q, 'pat', -10.65, .86, .8, w => patient(S.heart)(w), [.45]); N.pat.ry = .45; nest(q, 'pheart', -10.42, 1.5, 1.4, w => heart(w, 0, 0, 0, .2, '#ff4d74', { fat: 1 }), [0]); nest(q, 'mon', -8.35, 2.2, -.88, w => { for (let i = -2; i <= 2; i++) box(w, i * .4, -.6, 0, .012, 1.2, .01, '#1f5a4a', { flat: 1 }); for (let i = -1; i <= 1; i++) box(w, 0, i * .32, 0, 2, .012, .01, '#1f5a4a', { flat: 1 }); });
      for (let i = 0; i < 4; i++) nest(q, 'fish' + i, 11.6, 1.5, TK, w => { const c = ['#ff9f43', '#ff6b8a', '#ffd23f', '#a884f0'][i]; dot(w, 0, 0, 0, .15, c, { sy: .8, sz: 1.5 }); cone(w, 0, 0, -.36, .13, .2, c, { rx: PI / 2, seg: 4 }); for (const e of [-1, 1]) dot(w, e * .11, .04, .12, .028, INK); });
    }, (g, t, dt) => { const pt = N.pat.g; pt.rotation.y = .45; pt.scale.setScalar(1 + sin(t * 2) * .01); beatTick(t, dt); for (let i = 0; i < 4; i++) { const f = N['fish' + i].g, a = t * (.35 + i * .06) + i * 1.7; f.position.set(11.6 + cos(a) * .85, 1.35 + i * .19 + sin(t + i) * .06, TK + sin(a) * .22); f.rotation.y = Math.atan2(-sin(a) * .85, cos(a) * .22); } });
  }
  const bare = () => { for (let i = 0; i < 4; i++) N['ear' + i].g.scale.setScalar(.001); };         // tai chưa quấn băng
  const redoFilm = i => { redo('film' + i, w => { box(w, 0, -.02, -.02, .82, .98, .03, '#12306b', { flat: 1 }); film(w, S.film[i], .4, false); }); glow('film' + i); };

  // ---------- đồ dùng chung khi chơi
  const X = x => C.in.x + x, Z = z => C.in.z + z, P = C.player, hero = () => C.hero.a, pal = C.pal, wait = (m, ms) => m.tween(ms, () => {});
  const shot = (m, x, z, y, dist, pitch, yaw = 0) => m.shot({ x: X(x), z: Z(z), y, dist, pitch, yaw });
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };
  const face = (yaw, y2) => { P.yaw = yaw; if (y2 != null) S.py = y2; };             // S.py: hướng mặt của bé đi cùng, giữ lại sau khi đã đi tới chỗ
  const mood = (m, k) => { for (const a of [hero(), pal.a]) a.setMood(k); m.clean(() => { for (const a of [hero(), pal.a]) if (a) a.setMood('happy'); }); };
  const begin = async (m, x, z, yaw, px, pz) => { m.freeze(true); m.clean(() => { P.anim = 'idle'; pal.anim = null; }); S.py = null; m.clean(() => { S.py = null; }); loop(m, (t, dt) => { if (S.py != null && Math.hypot(pal.x - pal.spot.x, pal.z - pal.spot.z) < 1.45 && pal.v < .25) pal.yaw += Math.atan2(sin(S.py - pal.yaw), cos(S.py - pal.yaw)) * .2; }); pal.spot = { x: X(px), z: Z(pz) }; await m.walk(X(x), Z(z)); P.yaw = yaw; };
  const end = async (m, x, z) => { S.py = null; pal.anim = null; await m.walk(X(x), Z(z)); P.yaw = 0; };
  const arms = (a, x, z) => { a.rig.armL.rotation.set(x, 0, z); a.rig.armR.rotation.set(x, 0, -z); };
  const L = {
    tim: [...WHO.map(w => [w.vi, w.en]), ['Mình chạy tại chỗ nào! Tim đập nhanh hơn rồi!', 'Run! My heart goes fast!'], ['Thở sâu nào. Tim đập chậm lại rồi.', 'Breathe slowly. My heart slows down.']],
    xq: [['Gấu ngồi yên nhé, máy đang chụp.', 'Sit still, teddy. X-ray time!'], ...HID.map(h => [h.vi, h.en]), ['Treo phim lên cho bác sĩ xem nào.', 'Hang up the picture!']],
    tai: [['Tai thỏ bị gập. Mình nâng giường lên nhé.', 'Bed goes up, up, up!'], ['Quấn băng nhẹ nhàng, vừa đủ, đừng chặt quá.', 'Wrap the ear, nice and soft.'], ['Tai thẳng rồi! Thỏ nhảy được rồi!', 'All better! Hop, hop, hop!']],
    mat: [['Sư tử nhìn xa thấy hình bị nhoè.', 'Lion sees blurry pictures.'], ['Kính này vẫn nhoè. Thử chiếc khác nhé.', 'Still blurry. Try another one!'], ['Đúng kính rồi, hình nào cũng rõ!', 'Clear! Lion can see now!']],
    tay: [['Làm ướt tay, lấy xà phòng, xoa hai bàn tay.', 'Water, soap, rub, rub, rub!'], ['Xoa cả mu bàn tay và kẽ ngón tay.', 'Rub the backs. Rub between fingers.'], ['Xả nước, lau khô. Vi khuẩn trôi đi rồi!', 'Rinse and dry. Bye, germs!']],
  };
  const say = (m, k, i) => m.say(both(L[k][i][0], L[k][i][1])), lines = k => () => L[k].map(a => (G.KID === 'bean' ? EN(a[1]) : a[0]));
  const TALL = n => both(`Con cao bằng ${['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám'][n]} khối bông!`, `You are ${['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n]} blocks tall!`), caoL = [['Con đứng thẳng, hai chân khép lại nhé.', 'Stand up straight and tall!'], ['Ăn đủ, ngủ ngon thì con sẽ cao thêm.', 'Eat well, sleep well, grow tall!']];

  // ===== 1. Nghe tim
  async function nghetim(m) {
    if (S.nt) { S.heart = (S.heart + 1) % WHO.length; redo('pat', patient(S.heart)); G.sfx('pop'); } S.nt = 1; const w = WHO[S.heart];
    m.clean(() => { S.loud = S.mine = false; S.rate = w.rate; }); S.rate = w.rate;
    shot(m, -9.3, .6, 1.7, 8.6, .24); await begin(m, -8.5, 1.25, -1.25, -6.8, 1.9); S.py = -1.1;
    // ống nghe: quàng cổ bé, dây nối tới ngực bạn thú bông
    const neck = m.prop(p => { ring(p, 0, 0, 0, .3, .035, '#4a6fc4', { rx: PI / 2 - .3, seg: 14 }); }, P.x, 1.1, P.z, { shadow: false }), T = window.THREE, a = [P.x - X(0) - .3, 1.12, P.z - Z(0) + .15], b = [-10.38, 1.52, 1.62];
    const tube = m.prop(p => { p.raw(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(...a), new T.Vector3((a[0] * 2 + b[0]) / 3, .82, 1.95), new T.Vector3((a[0] + b[0] * 2) / 3, 1.05, 1.95), new T.Vector3(...b)]), 14, .04, 5), 0, 0, 0, 1, 1, 1, '#4a6fc4'); cyl(p, b[0], b[1] - .02, b[2] - .02, .17, .1, STEEL, { rx: PI / 2, seg: 12 }); }, X(0), 0, Z(0), { shadow: false });
    const mine = m.prop(p => heart(p, 0, 0, 0, .24, '#ff4d74', { fat: 1 }), P.x, 1, P.z, { shadow: false }); mine.g.visible = false; let on = 0;
    loop(m, () => { neck.g.position.set(P.x, 1.28 + hero().rig.root.position.y, P.z); mine.g.position.set(P.x + sin(P.yaw) * .62, (G.KID === 'bean' ? .82 : .9) + hero().rig.root.position.y, P.z + cos(P.yaw) * .62); mine.g.rotation.y = P.yaw; mine.g.scale.setScalar(Math.max(.001, on * (1 + pulse(S.ph) * .35))); if (!on) hero().rig.armR.rotation.set(-1.25, 0, .15); });
    S.loud = true; await wait(m, 700); await say(m, 'tim', S.heart); await wait(m, 1300);
    // tới lượt tim của bé
    tube.remove(); face(.15, -.3); mine.g.visible = S.mine = true; on = 1; S.rate = 1.3; shot(m, -8.6, 1, 1.5, 7, .16); G.sfx('pop'); await wait(m, 700);
    P.anim = pal.anim = 'run'; mood(m, 'cheer'); const s1 = say(m, 'tim', 3); await Promise.all([s1, m.tween(3600, u => { S.rate = 1.3 + u * 1.6; })]);
    P.anim = 'idle'; pal.anim = null; mood(m, 'happy'); loop(m, t => { const k = (1 - cos(t * 2.2)) / 2; for (const h of [hero(), pal.a]) arms(h, 0, .3 + k * 1.7); });
    await Promise.all([say(m, 'tim', 4), m.tween(3800, u => { S.rate = 2.9 - u * 1.8; })]); S.loud = false; G.sfx('star'); await wait(m, 500);
  }

  // ===== 2. X-quang
  async function xquang(m) {
    let k = Math.floor(Math.random() * HID.length); if (k === S.last) k = (k + 1) % HID.length; S.last = k; const g = N.gate.g, r = N.ray.g, sc = N.scr.g, b = N.xbear.g;
    m.clean(() => { g.position.x = -11.3; r.visible = false; r.position.y = 1.2; sc.visible = true; sc.scale.setScalar(1); b.position.y = .46; }); r.visible = false;
    shot(m, -8.8, -7, 3.25, 9.6, .3); await begin(m, -6.9, -5.5, -1.7, -11.4, -5.9); face(-1.7, 1.7); sc.visible = false;
    G.BK.note(520, .12, 'square', .12); G.BK.note(780, .2, 'square', .1); const s0 = say(m, 'xq', 0); await m.tween(1500, u => { g.position.x = -11.3 + 2 * u; }); await s0;
    r.visible = true; G.BK.note(300, 2.2, 'sine', .15, 900); await m.tween(2300, u => { r.position.y = .35 + Math.abs(sin(u * PI * 1.5)) * 2.2; }); r.visible = false; G.sfx('correct');
    redo('scr', w => film(w, k, 1.28)); glow('scr'); sc.visible = true; face(.2, .3); await m.tween(500, u => { sc.scale.set(1, .05 + u * .95, 1); }); mood(m, 'wow'); await say(m, 'xq', 1 + k);
    // phim bay sang hộp đèn, đầy ba tấm thì thay tấm cũ nhất
    const i = S.n % 3; S.n++; const f = m.prop(w => { box(w, 0, -.02, -.02, .82, .98, .03, '#12306b', { flat: 1 }); film(w, k, .4, false); }, X(-9.3), 4, Z(-8), { shadow: false }); G.BK.noise(.3, 1800, .15);
    const s2 = say(m, 'xq', 5); await f.move(X(-5.95), 1.76 + i * 1.32, Z(-8.55), 1300, .6); S.film[i] = k; redoFilm(i); f.remove(); G.sfx('star'); await Promise.all([s2, m.tween(1100, u => { g.position.x = -9.3 - 2 * u; b.position.y = .46 + Math.abs(sin(u * PI * 3)) * .3; })]); mood(m, 'cheer'); await m.play('cheer', 900); await end(m, -7.6, -4.6);
  }

  // ===== 3. Băng tai thỏ trên giường nâng
  async function bangtai(m) {
    const r = N.rab.g, side = S.rab.side; let used = false;
    m.clean(() => { S.lift = 0; S.fly = false; S.droop = 1; if (used) { S.rab = fresh(); redo('rab', rabbit(S.rab, 'ear')); } bare(); r.scale.setScalar(1); r.rotation.set(0, 0, 0); });
    shot(m, -2.6, -6.2, 2.4, 8.6, .22); await begin(m, -4.3, -4.65, 1.45, -.5, -4.6); S.py = -1.9;
    const s0 = say(m, 'tai', 0); G.BK.note(180, 1.4, 'sawtooth', .07, 330); await Promise.all([s0, m.tween(1600, u => { S.lift = u * .85; })]);
    const s1 = say(m, 'tai', 1); face(1.25, -1.25);                                                    // cuộn băng lượn quanh tai, mỗi vòng tai thẳng thêm một chút
    const roll = m.prop(p => { cyl(p, 0, -.12, 0, .17, .24, S.rab.band, { seg: 11 }); cyl(p, 0, -.13, 0, .07, .26, WHITE, { seg: 8 }); }, X(.35), 1.6, Z(-7.7), { shadow: false }); await roll.move(X(SEAT[0] + side * .8), 3.7, Z(-6), 700, .5);
    await m.tween(700, u => { S.droop = 1 - u * .82; });
    for (let i = 0; i < 4; i++) { const rg = N['ear' + i].g; used = true; await m.tween(620, u => { const a = u * PI * 2 + PI / 2, tilt = side * (.14 + S.droop * 1.7), d = .3 + i * .13; S.droop = .18 - (i + u) * .045; roll.g.position.set(r.position.x + X(0) + side * .21 + sin(tilt) * d + cos(a) * .42, r.position.y + .14 + 1.82 + cos(tilt) * d, Z(0) + r.position.z + sin(a) * .42); rg.scale.setScalar(Math.max(.001, Math.min(1, u * 1.4))); }); G.BK.note(520 + i * 110, .16, 'triangle', .25); }
    S.droop = 0; roll.move(X(-4.4), 1.2, Z(-5), 500, .4); await s1; await m.tween(900, u => { S.lift = .85 * (1 - u); }); roll.remove(); G.sfx('correct');
    // thỏ nhảy ba bước ra sàn nhún; đủ ba bạn thì bạn tới trước về nhà
    S.fly = true; mood(m, 'cheer'); shot(m, .6, -2, 1.6, 13, .36); const s2 = say(m, 'tai', 2), i = S.jump.length < 3 ? S.jump.length : (S.old = ((S.old == null ? -1 : S.old) + 1) % 3), y0 = SEAT[1] - .26, pts = [[SEAT[0], y0, SEAT[2]], [-1.9, 0, -4], [1.1, 0, -1.6], [TRAMP[0] + SLOT[i][0], .5, TRAMP[1] + SLOT[i][1]]]; if (S.jump[i]) { const back = S.jump[i]; m.clean(() => { if (!S.jump[i]) { S.jump[i] = back; redo('jump' + i, jumper(back)); } }); S.jump[i] = null; redo('jump' + i, () => {}); G.sfx('pop'); }
    for (let k = 1; k < 4; k++) { const [a, b, c] = pts[k - 1], [d, e, f] = pts[k]; r.rotation.y = Math.atan2(d - a, f - c); G.sfx('pop'); await m.tween(720, u => { r.position.set(a + (d - a) * u, b + (e - b) * u + sin(u * PI) * 1.5, c + (f - c) * u); r.scale.setScalar(k === 3 ? 1 - u * .34 : 1); }); }
    S.jump[i] = { ...S.rab }; redo('jump' + i, jumper(S.jump[i])); r.scale.setScalar(.001); face(.9, .9); await s2; await Promise.all([m.play('cheer', 1100), wait(m, 1100)]);
    S.rab = fresh(); used = false; redo('rab', rabbit(S.rab, 'ear')); bare(); S.droop = 1; S.fly = false; shot(m, -2.6, -6, 2.2, 10, .26); G.sfx('pop'); await m.tween(500, u => { r.scale.setScalar(.01 + u * .99); }); await end(m, -3.2, -4.2);
  }

  // ===== 4. Đo cao bằng khối bông
  const CUBE = ['#ff8fab', '#ffd23f', '#7fd8be', '#8fd3ff', '#b49cf0', '#ffb98a', '#8fd97a', '#ff7a6b'];
  async function docao(m) {
    const kid = G.KID === 'bean' ? 'bean' : 'bum', sib = kid === 'bum' ? 'bean' : 'bum', tall = a => Math.round((a.height || 2) / UNIT) * UNIT, n = tall(hero()), cnt = Math.max(4, Math.min(8, Math.round(n / UNIT))), off = Math.floor(Math.random() * 8); m.clean(() => { S.bar = null; });
    shot(m, 1.9, -7.4, 2.9, 8.4, .1); await begin(m, 2.55, -7.45, 0, 4.3, -5.9); face(0, -1.1); const s0 = m.say(both(caoL[0][0], caoL[0][1])); await Promise.all([s0, wait(m, 700)]);
    S.bar = n + .02; G.BK.note(700, .8, 'sine', .15, 300); await wait(m, 900); G.sfx('tap'); S.tag[kid] = n + .02;
    // xếp khối bông bên cạnh, mỗi khối một nốt cao hơn
    const cubes = []; for (let i = 0; i < cnt; i++) { const c = CUBE[(i + off) % 8], q = m.prop(p => { soft(p, 0, 0, 0, UNIT * .98, UNIT * .98, UNIT * .98, c, { b: .08 }); for (const e of [-1, 1]) eye(p, e * .08, UNIT * .62, UNIT * .48, .034); smile(p, 0, UNIT * .48, UNIT * .5 + .005, .06); }, X(.62), 3.6, Z(-7.35), { shadow: i === 0, sr: .4 }); cubes.push(q); const y = i * UNIT; await m.tween(330, u => { q.g.position.y = 3.6 + (y - 3.6) * u * u + .1; }); G.BK.note(392 * 2 ** (i * 2 / 12), .22, 'triangle', .3); }
    mood(m, 'cheer'); await m.say(TALL(cnt)); await m.play('cheer', 700);
    // tới lượt anh hoặc em
    S.py = null; pal.spot = { x: X(2.55), z: Z(-7.45) }; S.bar = null; await m.walk(X(4.5), Z(-6.2)); P.yaw = -1.9; S.py = 0; await wait(m, 500); const h2 = tall(pal.a); S.bar = h2 + .02; G.BK.note(700, .8, 'sine', .15, 340); const s2 = m.say(both(caoL[1][0], caoL[1][1])); await wait(m, 1000); S.tag[sib] = h2 + .02; G.sfx('star'); face(-.4, 0); pal.anim = 'cheer'; await Promise.all([s2, wait(m, 1100)]); pal.anim = null; S.bar = null;
    cubes.reverse().forEach((c, i) => { c.move(X(.62 + (i % 2 ? 1 : -1) * .3), 0, Z(-6.9 + i * .1), 500, .4).catch(() => {}); }); G.sfx('pop'); await wait(m, 600); pal.spot = { x: X(1.2), z: Z(-5.2) }; await end(m, 3, -5);
  }

  // ===== 5. Tìm kính cho sư tử
  async function domat(m) {
    const col = G.shuffle(GLASS.filter(c => c !== S.glass)).slice(0, 3); const wear = c => redo('lgl', p => { if (c) glasses(p, 0, 0, 0, .19, c); }), tray = skip => { for (let i = 0; i < 3; i++) redo('gl' + i, p => { if (i !== skip) lens(p, col[i]); }); }, keep = S.glass; let done = null;
    m.clean(() => { S.dim = false; S.look = null; S.happy = false; S.aim = 0; if (!done) { wear(keep); tray(-1); } }); wear(null); tray(-1);
    shot(m, 8.4, -7, 2.75, 9.2, .2); await begin(m, 5.1, -4.9, 1.25, 10.6, -5.1); face(1.25, -1.3); S.look = 2.05; S.dim = true; const blur = m.prop(chart(true), X(CX), 1.95, Z(-8.74), { shadow: false }); loop(m, t => { blur.g.visible = S.dim; blur.g.position.x = X(CX) + sin(t * 1.7) * .035; }); G.BK.note(420, .5, 'sine', .15, 260); await say(m, 'mat', 0);
    const order = Math.random() < .5 ? [0, 1] : [2, 1, 0], fly = async i => { const f = m.prop(p => glasses(p, 0, 0, 0, .19, col[i]), X(6.05), 1.1, Z(-5.6), { shadow: false }); tray(i); S.look = .15; await f.move(X(LX), 2.05, Z(LZ + .72), 750, .7); wear(col[i]); f.remove(); G.sfx('tap'); await wait(m, 350); S.look = 2.05; await wait(m, 650); };
    for (let q = 0; q < order.length; q++) {
      const i = order[q]; await fly(i); if (q === order.length - 1) { S.glass = done = col[i]; S.dim = false; G.sfx('correct'); break; }
      G.BK.note(300, .3, 'triangle', .2, 220); if (q === 0) await say(m, 'mat', 1); else await wait(m, 500); S.look = .15; await wait(m, 350); wear(null); tray(-1);
    }
    // chỉ từng hình từ to tới nhỏ
    const s2 = say(m, 'mat', 2); mood(m, 'cheer'); for (const [r, w] of [[0, 1], [1, 2], [3, 3], [6, 4]]) { S.aim = 1 + r + Math.floor(Math.random() * w); G.BK.note(523 * 2 ** (r / 12), .25, 'triangle', .3); await wait(m, 620); } S.aim = 0; await s2; S.look = .1; S.happy = true; face(.35, -.3); G.sfx('win'); await Promise.all([m.play('cheer', 1300), wait(m, 1300)]); await end(m, 7, -4);
  }

  // ===== 6. Rửa tay
  async function ruatay(m) {
    shot(m, 8.3, 1.8, 1.45, 4.9, .4); await begin(m, 8.3, 1.25, 0, 6.3, 1.4); face(0, .7); const cx = P.x, cy = STEP + 1.06 * (hero().height || 2.25) / 2.25 - (G.KID === 'bean' ? .06 : 0), cz = P.z + .7, T = window.THREE;
    let mode = 'wet', foam = 0; const kids = hero(); loop(m, t => { const s = sin(t * 9); kids.root.position.y += STEP; if (mode === 'dry') return arms(kids, -1.35 + s * .08, -.2); arms(kids, -1.2 + (mode === 'back' ? s * .12 : 0), -.34); kids.rig.armL.rotation.x += mode === 'wet' ? 0 : s * .16; kids.rig.armR.rotation.x -= mode === 'wet' ? 0 : s * .16; kids.rig.head.rotation.x = .18; }); m.clean(() => { kids.rig.head.rotation.x = 0; });
    // vi khuẩn: cục bông xanh có mắt, bám quanh hai bàn tay
    const germs = Array.from({ length: 6 }, (_, i) => { const a = i * 1.047, c = pick(['#9bd94a', '#6cc95a', '#b6d63a']), g = m.prop(p => { ball(p, 0, 0, 0, .12, c, { seg: 7 }); for (let k = 0; k < 6; k++) dot(p, cos(k * 1.047) * .13, sin(k * 1.047) * .13, 0, .035, c); smile(p, 0, -.02, .115, .045); for (const e of [-1, 1]) eye(p, e * .055, .03, .1, .036); }, cx + cos(a) * .36, cy + .06 + (i % 2) * .1, cz + sin(a) * .16, { shadow: false }); g.a = a; g.free = false; return g; });
    const stream = m.prop(p => { const V = (x, y, z) => new T.Vector3(x, y, z); p.raw(new T.TubeGeometry(new T.CatmullRomCurve3([V(X(8.9) - cx, 1.6 - cy, Z(2.76) - cz), V((X(8.9) - cx) * .55, 1.7 - cy, (Z(2.76) - cz) * .55), V(.03, .04, .03), V(-.02, .8 - cy, .06)]), 12, .055, 5), 0, 0, 0, 1, 1, 1, '#8fdcff', { flat: 1 }); }, cx, cy, cz, { shadow: false }), drops = m.prop(p => { for (let i = 0; i < 7; i++) dot(p, sin(i * 2.4) * .3, .1 + (i % 3) * .14, cos(i * 2.4) * .16, .045, '#7fd0ff'); }, cx, cy - .3, cz, { shadow: false });
    const puff = m.prop(p => { for (let i = 0; i < 12; i++) dot(p, cos(i * 2.4) * (.1 + i * .02), sin(i * 1.7) * .1, sin(i * 2.4) * .14, .1 + (i % 3) * .03, i % 4 ? WHITE : '#e3f5ff'); }, cx, cy, cz, { shadow: false }); puff.g.scale.setScalar(.001);
    loop(m, t => { stream.g.scale.set(1, 1 + sin(t * 30) * .03, 1); drops.g.position.y = cy - .3 + (t * 2 % 1) * .25; puff.g.scale.setScalar(Math.max(.001, foam * (1 + sin(t * 9) * .06))); germs.forEach((g, i) => { if (!g.free) { g.g.position.y = cy + .16 + (i % 2) * .12 + Math.abs(sin(t * 3 + i)) * .05; g.g.rotation.z = sin(t * 5 + i) * .3; } }); });
    G.BK.noise(1.6, 2600, .22); const s0 = say(m, 'tay', 0); await wait(m, 1500); mode = 'rub'; drops.g.visible = stream.g.visible = false; G.sfx('pop');
    const soap = m.prop(p => dot(p, 0, 0, 0, .13, '#ff9fc4'), X(7.3), 1.4, Z(3), { shadow: false }); await soap.move(cx, cy, cz, 500, .5); soap.remove(); await m.tween(1500, u => { foam = .3 + u * .7; }); await s0;
    // mỗi con vi khuẩn bị một quả bong bóng ôm lấy rồi trôi lên
    const bubbles = [], glass = own('bub', () => new T.MeshBasicMaterial({ color: '#9fe3ff', transparent: true, opacity: .42, depthWrite: false }));
    const free = i => { const g = germs[i]; g.free = true; const b = m.prop(p => p.ball(0, 0, 0, .27, '#9fe3ff', { seg: 14 }), 0, 0, 0, { shadow: false }); b.g.children[0].material = glass; bubbles.push(b); const x0 = g.g.position.x, y0 = g.g.position.y, z0 = g.g.position.z, dx = cos(g.a) * 1.5, h = 1.9 + (i % 3) * .35; G.BK.note(700 + i * 90, .15, 'sine', .2, 1100); return m.tween(2600, u => { g.g.position.set(x0 + dx * u + sin(u * 9 + i) * .1, y0 + h * u, z0 + .3 * u); b.g.position.copy(g.g.position); b.g.scale.setScalar(Math.min(1, .3 + u * 3)); }).then(() => { b.remove(); g.remove(); G.sfx('pop'); }); };
    mode = 'back'; const s1 = say(m, 'tay', 1), fl = []; for (let i = 0; i < 6; i++) { fl.push(free(i).catch(() => {})); await wait(m, 520); if (i === 2) mode = 'rub'; } await s1;
    mode = 'wet'; drops.g.visible = stream.g.visible = true; G.BK.noise(1.4, 2600, .22); const s2 = say(m, 'tay', 2); await m.tween(1200, u => { foam = 1 - u; }); drops.g.visible = stream.g.visible = false; mode = 'dry';
    const towel = m.prop(p => { soft(p, 0, -.16, 0, .7, .34, .2, SUN, { b: .08 }); box(p, 0, -.06, .1, .7, .07, .02, WHITE); }, cx, cy + .02, cz - .06, { shadow: false }), stop = loop(m, t => { towel.g.position.x = cx + sin(t * 9) * .07; }); await Promise.all([s2, ...fl, wait(m, 1100)]); stop(); towel.remove();
    const shine = [-1, 0, 1].map(e => m.prop(p => star(p, 0, 0, 0, .15, SUN), cx + e * .5, cy + .5 - Math.abs(e) * .2, cz, { shadow: false })); mood(m, 'cheer'); G.sfx('win'); await m.tween(1100, u => shine.forEach((s, i) => { s.g.rotation.z = u * 3; s.g.position.y = cy + .5 + u * .7 - Math.abs(i - 1) * .2; })); await wait(m, 300);
  }

  C.room({
    id: 'r_hospital', block: 'hospital', door: [-5, -5.2], icon: '🏥', name: 'Bệnh Viện Thú Nhồi Bông', size: [26, 18], high: 7.2, wall: '#b9f0e1', floor: '#fbe8d2', plank: '#f1d7ba', bg: '#ffd9e2',
    build(p) { decor(p); cull(p); slab(p, 0, 9.25, 27, .5, '#8a6a4f', .01); moving(p); },
    people: [
      { look: { kind: 'cat', color: '#ffc58a', top: '#ffffff', sleeve: PINK, bottom: '#ffffff', shoes: '#ffffff', apron: '#ffc6d3', extraHead(p) { cyl(p, 0, .98, .05, .42, .3, '#ffffff', { r2: .5, seg: 12 }); plus(p, 0, 1.16, .5, .24, DEEP); }, extraBody(p) { heart(p, .2, 1.08, .52, .1, DEEP); box(p, -.2, .98, .5, .2, .13, .04, SKY); } }, at: [-5.6, 5.3], face: 0 },          // cô y tá Mèo
      { look: { kind: 'mouse', top: '#ffffff', sleeve: '#ffffff', bottom: '#4b8c7c', glasses: true, tie: TEAL, extraBody(p) { box(p, .5, .75, .55, .05, .05, .9, WOOD, { rx: -.7 }); } }, at: [12.05, -5.6], face: -.5 },   // chú Chuột đo mắt
    ],
    spots: [
      { id: 'nghetim', at: [-8, 2.3], icon: '🩺', name: 'Nghe tim', h: 3.4, lines: lines('tim'), run: nghetim },
      { id: 'xquang', at: [-8.7, -4.5], icon: '🩻', name: 'Soi X-quang', h: 3.4, lines: lines('xq'), run: xquang },
      { id: 'bangtai', at: [-2.7, -4.4], icon: '🩹', name: 'Băng tai thỏ', h: 3.9, lines: lines('tai'), run: bangtai },
      { id: 'docao', at: [2.5, -5.4], icon: '📏', name: 'Đo cao', h: 3.4, lines: () => [...caoL.map(a => both(a[0], a[1])), ...[4, 5, 6, 7, 8].map(TALL)], run: docao },
      { id: 'domat', at: [7.4, -3.6], icon: '👓', name: 'Tìm kính cho sư tử', h: 3.6, lines: lines('mat'), run: domat },
      { id: 'ruatay', at: [8.3, .8], icon: '🧼', name: 'Rửa tay', h: 2.9, lines: lines('tay'), run: ruatay },
    ],
  });
})();

