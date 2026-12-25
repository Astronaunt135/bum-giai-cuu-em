// ===== Trò ở Thung Lũng Khủng Long: (1) chui vào bong bóng bay lên miệng núi lửa, núi lửa ợ ra bong bóng có khủng long nhí; (2) trượt cầu trượt xương, xương dưới cát tự ráp thành bạn Xương nhảy múa; (3) trứng nhảy: gọi dậy, cho ăn lá, lớn vù vù, cưỡi một vòng, hắt xì là bé lại =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const INK = '#2b2140', CREAM = '#fff6e2', BONE = '#fffaf0', BONE2 = '#e6cf9f', CORAL = '#ff7a6b', SUN = '#ffcb45', WOOD = '#8a5a34', TEAL = '#4fb5a5';
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);
  const V = () => C.VUNG.khunglong, chon = L => L[Math.floor(Math.random() * L.length)];
  let lan = Math.floor(Math.random() * 3);                                 // mỗi lần chơi một bạn khác

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  // bé chạm bất cứ đâu (trừ các nút); cho(giây) đợi một cái chạm, không ai chạm thì tự làm tiếp
  const taps = m => { let n = 0; const f = e => { if (!(e.target.closest && e.target.closest('button'))) n++; }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); return async s => { const e = C.now + s; while (!n && C.now < e) await m.nap(30); n = Math.min(1, Math.max(0, n - 1)); }; };
  // hai bé: o[i] = { x, y, z, ry, rx, rz } thì khung đặt theo đó, null thì đứng đất như thường
  const kids = m => { const L = [C.hero.a, C.pal.a], o = [null, null]; loop(m, () => L.forEach((r, i) => { const q = o[i]; if (!q) return; r.root.position.set(q.x, .14 + q.y, q.z); r.root.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); })); m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; L.forEach(r => { r.root.rotation.x = r.root.rotation.z = 0; }); }); return o; };
  const both = a => { C.player.anim = a; C.pal.anim = a === 'idle' ? null : a; };
  const dat = (i, x, z) => { const o = i ? C.pal : C.player; o.x = x; o.z = z; };

  // ---------- hình: thân uốn trong mặt phẳng giữa người, mốc [z, y, bán kính]; lưng màu c, bụng màu b
  function than(p, L, c, b, seg = 9) {
    const T = p.T, m = L.length, P = [], K = [], I = [], A = new T.Color(c), D = new T.Color(b), q = new T.Color();
    L.forEach(([z, y, r], i) => { const a = L[Math.max(0, i - 1)], e = L[Math.min(m - 1, i + 1)], l = hyp(e[0] - a[0], e[1] - a[1]) || 1, nz = -(e[1] - a[1]) / l, ny = (e[0] - a[0]) / l; for (let k = 0; k < seg; k++) { const g = k / seg * 2 * PI, s = sin(g); P.push(cos(g) * r, y + ny * s * r, z + nz * s * r); q.copy(A).lerp(D, smooth((-.15 - s) / .5)).multiplyScalar(.9 + .1 * s); K.push(q.r, q.g, q.b); } });
    for (let i = 0; i < m - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, d = i * seg + (k + 1) % seg; I.push(a, a + seg, d, d, a + seg, d + seg); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal, v = new T.Vector3(), nm = new T.Matrix3().getNormalMatrix(p.M), base = p.P.length / 3;
    let up = 0; for (let k = 0; k < seg; k++) { const j = (m >> 1) * seg + k; up += N.getX(j) * cos(k / seg * 2 * PI); } if (up < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } }
    for (let i = 0; i < P.length / 3; i++) { v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(p.M); p.P.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).multiplyScalar(up < 0 ? -1 : 1).applyMatrix3(nm).normalize(); p.N.push(v.x, v.y, v.z); p.K.push(K[i * 3], K[i * 3 + 1], K[i * 3 + 2]); }
    I.forEach(i => p.I.push(base + i)); g.dispose();
  }
  const mat = (p, x, y, z, r, s) => { p.ball(x, y, z, r, '#ffffff', { seg: 9, sz: .7 }); p.ball(x + s * r * .1, y, z + r * .42, r * .64, INK, { seg: 8, sz: .6 }); p.ball(x + r * .22, y + r * .3, z + r * .82, r * .22, '#ffffff', { seg: 5, flat: 1 }); };
  const cuoi = (p, y, z, w, h) => { for (let i = 0; i < 7; i++) { const a = PI + (i + .5) * PI / 7; p.ball(cos(a) * w, y + sin(a) * h, z + (1 - Math.abs(cos(a))) * w * .25, .05, '#7a3f56', { seg: 5 }); } };
  // khủng long nhí, mặt nhìn +z, chân ở gốc, lưng cao 2. kieu 0 cổ dài, 1 ba sừng, 2 lưng gai. st.di: đang chạy
  const MAU = [['#7aa2e6', '#fff4d8', '#5b82d4'], ['#ff9ec4', '#fff0f6', '#ffb35c'], ['#8fd66f', '#f3f8c9', '#ffb23e']];
  const nhi = (kieu, st) => p => {
    const [c, b, d] = MAU[kieu], H = [[0, 3.35, 1.75, .56], [0, 1.95, 1.75, .8], [0, 1.6, 1.85, .62]][kieu];
    than(p, [[-2.7, .95, .04], [-2, .85, .2], [-1.2, 1, .5], [-.5, 1.2, .76], [.3, 1.22, .8], [.9, 1.3, .62], ...(kieu === 0 ? [[1.25, 1.75, .4], [1.4, 2.4, .3], [1.5, 3, .3], [1.65, 3.3, .2]] : [[1.35, 1.5, .5], [1.7, 1.6, .3]])], c, b, 11);
    const [, y, z, r] = H; p.ball(0, y, z, r, c, { seg: 13, sy: .92 }); p.ball(0, y - r * .28, z + r * .62, r * .62, b, { seg: 10, sy: .72 }); for (const s of [-1, 1]) { mat(p, s * r * .5, y + r * .3, z + r * .72, r * .3, s); p.ball(s * r * .8, y - r * .2, z + r * .55, r * .18, '#ff8fa3', { seg: 6, sz: .5 }); p.ball(s * r * .17, y - r * .08, z + r * 1.2, .045, '#7a3f56', { seg: 5 }); } cuoi(p, y - r * .32, z + r * 1.16, r * .3, r * .2);
    if (kieu === 0) { for (let i = 0; i < 6; i++) p.ball((i % 2 ? .55 : -.55), 1.55 + (i % 3) * .08, -.7 + i * .28, .15, d, { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .3, y + .55, z - .1, .13, d, { seg: 6, sy: 1.4 }); }
    if (kieu === 1) { p.ball(0, y + .35, z - .35, 1.12, d, { seg: 14, sz: .2, rx: -.3 }); for (let i = 0; i < 7; i++) { const a = i / 6 * PI; p.ball(cos(a) * 1.1, y + .35 + sin(a) * 1.05, z - .4 - sin(a) * .3, .17, CREAM, { seg: 6 }); } for (const s of [-1, 1]) p.cone(s * .4, y + .55, z + .3, .15, .75, CREAM, { seg: 7, rx: .5 }); p.cone(0, y + .1, z + .85, .13, .35, CREAM, { seg: 6, rx: .5 }); }
    if (kieu === 2) { for (const [zz, yy, h] of [[1.15, 1.95, .5], [-1.05, 1.42, .62], [-1.5, 1.2, .52], [-1.95, 1, .4]]) p.cone(0, yy, zz, .26, h, d, { seg: 4, rx: zz > 0 ? .1 : -.45 }); for (const s of [-1, 1]) p.cone(s * .22, y + .5, z - .1, .13, .34, d, { seg: 5, rz: -s * .3 }); }
    for (const [i, x, zz] of [[0, -.48, -.55], [1, .48, -.55], [1, -.46, .62], [0, .46, .62]]) p.part(x, 1.05, zz, q => { q.cyl(0, -1.05, 0, .29, 1.1, c, { seg: 8, r2: .34 }); for (const t of [-1, 0, 1]) q.ball(t * .16, -.95, .24, .09, CREAM, { seg: 5 }); }, (g, t) => { g.rotation.x = st.di ? sin(t * 9 + i * PI) * .6 : 0; });
  };
  // nửa vỏ trứng: nap = nắp trên; vành có răng cưa. Cả quả cao 2.6, rộng 2
  const vo = (nap, c, d) => p => {
    const g = new p.T.SphereGeometry(1, 14, 5, 0, PI * 2, nap ? 0 : PI / 2, PI / 2), y = 1.3; p.raw(g, 0, y, 0, 1, 1.3, 1, c, { flat: 1, top: nap ? '#ffffff' : c }); p.raw(g, 0, y, 0, -.96, 1.27, .96, CREAM, { flat: 1 }); g.dispose();
    if (!nap) for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; p.cone(cos(a) * .8, y - .05, sin(a) * .8, .25, .34, c, { seg: 4, sz: 1, flat: 1 }); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + (nap ? .5 : 0), h = (nap ? 1 : -1) * (.3 + (i % 2) * .3), k = Math.sqrt(1 - h * h); p.ball(cos(a) * k * .97, y + h * 1.3, sin(a) * k * .97, .15 + (i % 3) * .04, d, { seg: 6, flat: 1 }); }
  };
  const la = p => { p.ball(0, 0, 0, .5, '#4fae58', { seg: 7, sz: .55, sy: .18 }); p.ball(.45, .08, 0, .32, '#97d968', { seg: 6, sz: .55, sy: .2, rz: .3 }); p.cyl(-.75, -.05, 0, .05, .35, '#6a8f3c', { seg: 4, rz: -PI / 2 }); };

  // =====================================================================================================
  // TRÒ 1: máy thổi bong bóng hình đầu khủng long; bong bóng khổng lồ chở hai bé lên miệng núi lửa
  const A = { phong: -9 };
  const V1 = ['Con chạm để thổi bong bóng nhé!', 'Núi lửa sắp ợ kìa!', 'Có bạn khủng long nhí!'], E1 = ['Tap to blow a bubble!', 'The volcano is going to burp!', 'Hello, baby dinosaurs!'].map(EN);
  let nhoG = null; const bongMat = () => nhoG || (nhoG = new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .2, depthWrite: false }));
  // quả bóng xà phòng: óng ánh nhiều màu ở rìa, hai vệt sáng
  const bong = (m, r) => {
    const T = window.THREE, g = new T.Group(), s = new T.SphereGeometry(1, 26, 16), P = s.attributes.position, K = [], c = new T.Color(); for (let i = 0; i < P.count; i++) { c.setHSL((.5 + P.getY(i) * .22 + sin(P.getX(i) * 3) * .1 + 1) % 1, .85, .8); K.push(c.r, c.g, c.b); } s.setAttribute('color', new T.Float32BufferAttribute(K, 3));
    const a = new T.Mesh(s, bongMat()); a.renderOrder = 5; g.add(a); const p = new C.Paint(); for (let i = 0; i < 13; i++) { const u = 2.1 + i * .06, q = .55; p.ball(cos(u) * .97 * cos(q), sin(u) * .8 + .12, sin(q) * .95 - .1, .025 + sin(i / 12 * PI) * .04, '#ffffff', { seg: 5, flat: 1 }); } p.ball(.55, -.6, .58, .06, '#ffffff', { seg: 5, flat: 1 }); const h = p.mesh(); g.add(h);
    g.scale.setScalar(r); g.visible = false; C.scene.add(g); m.clean(() => { C.scene.remove(g); s.dispose(); h.traverse(k => k.geometry && k.geometry.dispose()); }); return g;
  };
  C.toy({
    id: 'khunglong1', block: 'khunglong', at: [20.6, -58.6], icon: '🫧', name: 'Bong bóng bay', r: 3.6, lines: () => [...V1, ...E1],
    build(p) {
      p.cyl(0, 0, 0, 1.15, .22, '#cfc6b8', { seg: 14 }); p.cyl(0, .2, 0, .85, .5, WOOD, { seg: 12, r2: .7 }); p.post(0, 0, 1.05);
      // cổ và đầu khủng long, miệng thổi về phía tây; hai quả khí hồng hai bên má
      p.part(0, .65, 0, q => q.at(0, 0, 0, -PI / 2, e => {
        than(e, [[-.15, -.1, .5], [-.05, .5, .42], [.05, 1.05, .38], [.25, 1.45, .4]], TEAL, CREAM, 10); e.ball(0, 1.75, .3, .66, TEAL, { seg: 14, sy: .9 }); for (const s of [-1, 1]) { mat(e, s * .34, 2.1, .72, .23, s); e.ball(s * .5, 1.62, .62, .24, '#ff9fb2', { seg: 8 }); }
        e.cyl(0, 1.5, .75, .24, .45, SUN, { seg: 10, r2: .38, rx: PI / 2 }); e.ring(0, 1.5, 1.2, .38, .07, CORAL, { seg: 14 }); for (let i = 0; i < 4; i++) e.cone(0, 2.2 - i * .42, .05 - i * .13 - (i ? .2 : 0), .17, .36, SUN, { seg: 5, rx: -.5 - i * .25 });
      }), (g, t) => { const u = (t - A.phong) / .55; g.scale.set(1, 1, 1); if (u > 0 && u < 1) g.scale.set(1 + sin(u * PI) * .18, 1 - sin(u * PI) * .13, 1 + sin(u * PI) * .18); g.rotation.z = u > 1 || u < 0 ? sin(t * 1.4) * .05 : 0; });
      p.cyl(1.35, 0, 1.1, .1, 1.7, WOOD, { seg: 6 }); p.sign(1.35, 1.5, 1.2, '🫧', { w: 1.2, h: 1, bg: '#d6f4ff', frame: TEAL }); p.post(1.35, 1.1, .2);
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, B = V(), P = C.player, rest = waits(m), tap = taps(m), o = kids(m), cam = { x: y.x - 1.6, y: 2.4, z: y.z, yaw: -.95, dist: 11.5, pitch: .22 };
      m.clean(() => { A.phong = -9; }); m.freeze(true); m.shot(cam);
      const X0 = y.x - 1.35, Y0 = 2.3, Z0 = y.z, big = bong(m, .01), b = { x: X0, y: Y0, z: Z0, r: 0, w: 0, k: 0 }, st = { bay: 0 };
      // bong bóng nhỏ và hạt nước dùng lại
      const hat = Array.from({ length: 26 }, (_, i) => { const g = bong(m, .3); g.t = -9; g.i = i; return g; }); let hi = 0;
      const tha = (x, yy, z, v = {}) => { const g = hat[hi++ % 26]; Object.assign(g, { t: C.now + (v.cho || 0), l: v.l || rnd(1.6, 2.6), p0: [x, yy, z], v: [v.x || 0, v.y || 0, v.z || 0], s: v.s || rnd(.18, .42) }); };
      loop(m, t => hat.forEach(g => { const u = (t - g.t) / g.l; g.visible = u > 0 && u < 1; if (!g.visible) return; const e = 1 - (1 - u) * (1 - u); g.position.set(g.p0[0] + g.v[0] * e + sin(t * 2 + g.i) * .2, g.p0[1] + g.v[1] * e, g.p0[2] + g.v[2] * e + cos(t * 1.7 + g.i) * .2); g.scale.setScalar(g.s * Math.min(1, u * 6) * (u > .94 ? 1.25 : 1)); }));
      // quả to: rung rinh; hai bé ở trong thì lơ lửng theo
      loop(m, t => {
        big.visible = b.r > .02; if (!big.visible) return; const w = .035 + b.w; big.position.set(b.x, b.y, b.z); big.scale.set(b.r * (1 + sin(t * 5) * w), b.r * (1 - sin(t * 5) * w), b.r * (1 + cos(t * 4.3) * w)); big.rotation.y = Math.atan2(sin(C.view.yaw), cos(C.view.yaw));
        if (st.bay) for (let i = 0; i < 2; i++) { const s = i ? 1 : -1, k = st.bay, q = o[i], a = C.view.yaw; q.x = lerp(q.x0, b.x + cos(a) * s * .85, k); q.z = lerp(q.z0, b.z - sin(a) * s * .85, k); q.y = lerp(0, b.y - 1.35 + sin(t * 2 + i * 2) * .16, k); q.ry = lerp(q.r0, a + sin(t * .9 + i) * .5, k); q.rz = k * sin(t * 1.5 + i * 2.4) * .28; q.rx = k * sin(t * 1.2 + i) * .16; }
      });
      C.pal.spot = { x: y.x - 2.4, z: y.z + 1.75 }; await m.walk(y.x - 2.4, y.z - 1.75); P.yaw = -.2; C.pal.yaw = PI + .2; m.say(L[0]).catch(() => {}); await rest(.5);
      // năm hơi thổi, mỗi hơi một nốt cao dần
      for (let i = 0; i < 5; i++) {
        await tap(i ? 1 : 1.7); A.phong = C.now; note([262, 330, 392, 494, 587][i], .5, 'sine', .28, [330, 392, 494, 587, 784][i]); noise(.45, 700 + i * 150, .09); const r0 = b.r, r1 = [.55, .95, 1.35, 1.75, 2.15][i];
        for (let k = 0; k < 3; k++) tha(X0 - .3, Y0, Z0, { x: rnd(-4, -1.5), y: rnd(.5, 3), z: rnd(-2.5, 2.5), cho: k * .08 }); both(i % 2 ? 'cheer' : 'wave');
        await m.tween(420, u => { b.r = lerp(r0, r1, u); b.x = X0 - b.r * .95; b.w = .1 * (1 - u); });
      }
      // bong bóng nuốt hai bé
      G.sfx('pop'); both('cheer'); [P, C.pal].forEach((k, i) => { o[i] = { x: k.x, y: 0, z: k.z, x0: k.x, z0: k.z, r0: i ? PI + .2 : -.2, ry: 0 }; }); const bx = b.x; await m.tween(750, u => { st.bay = Math.max(.001, u); b.x = lerp(bx, y.x - 2.8, u); b.y = lerp(Y0, 2.5, u); b.r = lerp(2.15, 2.5, u); }); both('wave');
      // bay lượn lên cao, vòng qua sườn núi tới miệng núi lửa
      const NX = B.x + 48, NZ = B.z - 63.5, S = [b.x, b.y, b.z], D1 = [B.x + 21, 15, B.z - 48], D2 = [B.x + 38, 32, B.z - 46], D3 = [NX - 3.5, 32.6, NZ + 6.5];
      const cong = (a, c, d, e, u) => { const v = 1 - u; return [0, 1, 2].map(i => v * v * v * a[i] + 3 * v * v * u * c[i] + 3 * v * u * u * d[i] + u * u * u * e[i]); };
      const theo = (u, y0, y1, d0, d1, p0, p1) => { cam.x = b.x; cam.y = b.y; cam.z = b.z; cam.yaw = lerp(y0, y1, u); cam.dist = lerp(d0, d1, u); cam.pitch = lerp(p0, p1, u); };
      [523, 659, 784, 1047].forEach((f, i) => rest(i * .3).then(() => note(f, .5, 'sine', .18)).catch(() => {}));
      let bui = 0; await m.tween(5600, u => { const q = cong(S, D1, D2, D3, u); b.x = q[0] + sin(u * 9) * .5; b.y = q[1]; b.z = q[2]; theo(u, -.95, -.35, 11.5, 15, .22, .3); if (C.now > bui) { bui = C.now + .35; tha(b.x + rnd(-2, 2), b.y - 2.6, b.z + rnd(-2, 2), { y: -rnd(1, 3) }); } });
      // núi lửa ùng ục rồi ợ một cái
      m.say(L[1]).catch(() => {}); both('hold'); cam.x = NX - 1; cam.y = 29.5; cam.z = NZ + 3; cam.dist = 17; cam.pitch = .34; const vuot = t => { b.y = 32.6 + sin(t * 2) * .25; }; loop(m, t => { if (st.cho) vuot(t); if (st.rung) cam.x = NX - 1 + sin(t * 38) * .16; }); st.cho = 1;
      for (let i = 0; i < 4; i++) { st.rung = i > 1; note(70 + i * 14, .4, 'triangle', .35, 100 + i * 14); noise(.35, 200, .12); for (let k = 0; k < 2; k++) tha(NX + rnd(-3, 3), 26, NZ + rnd(-3, 3), { y: rnd(1, 3), s: rnd(.4, .9), l: 1.1 }); await rest(.55); }
      note(150, .9, 'sawtooth', .22, 62); noise(.8, 350, .2); st.rung = 1; st.cho = 0;
      // năm bạn nhí bay ra trong bong bóng, mỗi bạn một kiểu
      const doan = Array.from({ length: 5 }, (_, i) => { const r = m.prop(p => p.at(0, -1.15, 0, 0, q => nhi((i + lan) % 3, { di: 0 })(q), .62), NX, 0, NZ, { shadow: false }), g = bong(m, 1.75), a = i / 5 * 2 * PI + .5; r.g.visible = false; return { r, g, a, t: C.now + i * .13, d: rnd(6.5, 8.5), h: rnd(2, 7), song: 1, p: 0 }; }); lan++;
      loop(m, t => doan.forEach((k, i) => { const u = smooth((t - k.t) / 1.6), v = k.song && t > k.t; k.r.g.visible = k.g.visible = v; if (!v) return; const a = k.a + t * .12, x = NX + cos(a) * k.d * u, yy = 26 + k.h * u + sin(t * 1.4 + i) * .5 + k.p, z = NZ + sin(a) * k.d * u * .8, s = Math.max(.01, Math.min(1, u * 1.6)); k.r.g.position.set(x, yy, z); k.r.g.rotation.set(0, C.view.yaw + sin(t * 1.3 + i) * .6, sin(t * 1.1 + i * 2) * .3); k.r.g.scale.setScalar(s); k.g.position.set(x, yy, z); k.g.scale.setScalar(s * (1.75 + sin(t * 4 + i) * .05)); k.g.rotation.y = C.view.yaw; }));
      for (let i = 0; i < 14; i++) tha(NX + rnd(-2, 2), 26, NZ + rnd(-2, 2), { x: rnd(-8, 8), y: rnd(4, 11), z: rnd(-5, 5), s: rnd(.35, 1), l: rnd(2, 3.6), cho: i * .05 });
      both('cheer'); cam.y = 31; cam.dist = 23; cam.pitch = .2; const y1 = b.y; m.tween(700, u => { b.w = .16 * (1 - u); b.y = y1 + sin(u * PI) * 2.6; b.z = lerp(D3[2], NZ + 8.5, u); }).catch(() => {}); await rest(1); st.rung = 0; m.say(L[2]).catch(() => {});
      // chạm vào là các bạn kêu, nhún lên
      for (let i = 0; i < 5; i++) { await tap(.75); const k = doan[i]; note([659, 784, 880, 988, 1175][i], .3, 'triangle', .22, [988, 1047, 1175, 1319, 1568][i]); m.tween(500, u => { k.p = sin(u * PI) * 1.8; }).catch(() => {}); both(i % 2 ? 'cheer' : 'wave'); await rest(.3); }
      // về lại chỗ cũ rồi bụp
      const S2 = [b.x, b.y, b.z], E2 = [y.x - 3.2, 2.5, y.z + 3.6]; both('wave'); doan.forEach((k, i) => rest(1 + i * .25).then(() => { k.song = 0; k.r.g.visible = k.g.visible = false; G.sfx('pop'); }).catch(() => {}));
      await m.tween(3600, u => { const q = cong(S2, [B.x + 38, 36, B.z - 44], [B.x + 19, 16, B.z - 50], E2, u); b.x = q[0]; b.y = q[1]; b.z = q[2]; theo(u, -.35, -.95, 21, 12, .2, .24); });
      G.sfx('pop'); note(900, .12, 'square', .1, 200); noise(.25, 2500, .16); for (let i = 0; i < 14; i++) tha(b.x, b.y, b.z, { x: rnd(-4, 4), y: rnd(-1.5, 3), z: rnd(-4, 4), s: rnd(.12, .3), l: rnd(.6, 1.1) }); b.r = 0; st.bay = 0;
      both('cheer'); const q = o.map(k => ({ ...k })), dich = [[y.x - 3.6, y.z + 2.6], [y.x - 3.6, y.z + 4.8]]; await m.tween(380, u => o.forEach((k, i) => { k.x = lerp(q[i].x, dich[i][0], u); k.z = lerp(q[i].z, dich[i][1], u); k.y = q[i].y * (1 - u); k.rx = q[i].rx * (1 - u); k.rz = q[i].rz * (1 - u); k.ry = lerp(q[i].ry, -PI / 2, u); }));
      dich.forEach(([x, z], i) => { dat(i, x, z); }); P.yaw = C.pal.yaw = -PI / 2; o[0] = o[1] = null; C.pal.spot = { x: dich[1][0], z: dich[1][1] }; G.sfx('win'); await rest(1.3);
    },
  });

  // =====================================================================================================
  // TRÒ 2: leo thang lên lưng bộ xương, trượt vèo xuống (mỗi đốt sườn một nốt nhạc), dưới cát có xương tự ráp thành bạn Xương nhảy múa
  const V2 = ['Leo lên nào, rồi trượt vèo!', 'Con chạm để đào cát nhé!', 'Bạn Xương thích nhảy lắm!'], E2 = ['Up we go! Then slide!', 'Tap to dig!', 'Dance with Mister Bones!'].map(EN);
  const DOC = [[-44, 8.25], [-42.4, 7.9], [-40, 6.2], [-37.6, 4.2], [-35.2, 2.35], [-33, 1.1], [-31, .62], [-29.4, .5]];
  const doc = u => { const n = DOC.length - 1, f = clamp(u, 0, .9999) * n, i = f | 0, t = f - i, g = k => DOC[clamp(k, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)); };
  const khuc = (p, x1, y1, z1, x2, y2, z2, r) => { const T = p.T, d = new T.Vector3(x2 - x1, y2 - y1, z2 - z1), l = d.length(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); p.cyl(x1, y1, z1, r, l, BONE, { seg: 6, rx: e.x, ry: e.y, rz: e.z, top: BONE }); for (const [x, y, z] of [[x1, y1, z1], [x2, y2, z2]]) p.ball(x, y, z, r * 1.6, BONE, { seg: 7 }); };
  // các mảnh xương của bạn Xương: gốc [cao, trước], hình vẽ quanh gốc
  const MANH = mu => [
    [[1.15, 0, -.42], p => { khuc(p, 0, 0, 0, 0, -.55, .12, .11); khuc(p, 0, -.55, .12, 0, -1, 0, .09); p.ball(0, -1.05, .2, .26, BONE, { seg: 8, sy: .45, sz: 1.5 }); }],
    [[1.15, 0, .42], p => { khuc(p, 0, 0, 0, 0, -.55, .12, .11); khuc(p, 0, -.55, .12, 0, -1, 0, .09); p.ball(0, -1.05, .2, .26, BONE, { seg: 8, sy: .45, sz: 1.5 }); }],
    [[1.2, 0, 0], p => { for (let i = 0; i < 6; i++) p.ball(0, i * .24, -.1 + sin(i * .5) * .08, .17, i % 2 ? BONE2 : BONE, { seg: 7, sy: .75 }); for (let i = 0; i < 6; i++) p.ball(0, -.1 - i * .1 + i * i * .018, -.3 - i * .27, .19 - i * .022, i % 2 ? BONE : BONE2, { seg: 6 }); for (let i = 0; i < 3; i++) p.ring(0, .38 + i * .3, .12, .46 - Math.abs(i - 1) * .06, .065, BONE, { seg: 14, rx: PI / 2 + .15 }); p.ball(0, 0, 0, .36, BONE, { seg: 8, sy: .6 }); for (const s of [-1, 1]) { khuc(p, s * .42, 1, .15, s * .75, .75, .5, .07); khuc(p, s * .75, .75, .5, s * .7, 1.1, .75, .06); } for (const s of [-1, 1]) p.cone(s * .02, 1.28, .5, .17, .34, CORAL, { seg: 5, rz: s * PI / 2 }); p.ball(0, 1.28, .52, .09, SUN, { seg: 6 }); }],
    [[2.75, .05, 0], p => { p.ball(0, .45, 0, .68, BONE, { seg: 14, sy: .9 }); p.ball(0, .2, .55, .5, BONE, { seg: 12, sy: .62, sz: 1.15 }); p.ball(0, -.12, .5, .42, BONE2, { seg: 10, sy: .4, sz: 1.1 }); for (let i = 0; i < 7; i++) { const a = -.95 + i * .317; p.box(sin(a) * .47, -.02, .55 + cos(a) * .5, .1, .15, .06, '#ffffff', { ry: a, flat: 1 }); } for (const s of [-1, 1]) { p.ball(s * .33, .62, .5, .24, INK, { seg: 9, sz: .5 }); p.ball(s * .33 + .03, .66, .61, .1, SUN, { seg: 7, flat: 1 }); p.ball(s * .12, .36, 1.07, .05, INK, { seg: 5 }); p.ball(s * .55, .25, .55, .11, '#ffb3c1', { seg: 6, sz: .5 }); } }],
    [[3.72, .02, 0], p => { p.cyl(0, 0, 0, .4, .8, mu, { seg: 10, r2: .03 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 2.4) * (.36 - i * .05), .1 + i * .11, sin(i * 2.4) * (.36 - i * .05), .06, '#ffffff', { seg: 5, flat: 1 }); p.ball(0, .84, 0, .15, SUN, { seg: 7 }); }],
  ];
  C.toy({
    id: 'khunglong2', block: 'khunglong', at: [-46.8, -20.2], icon: '🦴', name: 'Cầu trượt xương', r: 3.4, lines: () => [...V2, ...E2],
    build(p) { p.cyl(-2.1, 0, -.4, .09, 1.6, WOOD, { seg: 6 }); p.sign(-2.1, 1.4, -.3, '🛝', { w: 1.3, h: 1.1, bg: '#fff3d6', frame: CORAL }); p.post(-2.1, -.4, .2); for (const s of [-1, 1]) for (const k of [-1, 1]) p.ball(-2.1 + s * .72, 1.4 + (k > 0 ? 1.2 : -.05), -.3 + s * k * .01, .16, BONE, { seg: 6 }); },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, B = V(), P = C.player, rest = waits(m), tap = taps(m), o = kids(m), X = x => B.x + x, Z = z => B.z + z, SZ = -27, cam = { x: X(-45), y: 4.4, z: Z(-23), yaw: .12, dist: 16, pitch: .16 };
      m.freeze(true); m.shot(cam);
      const t02 = B.tiles.find(t => t.i === 0 && t.j === 2), be = t02 && t02.parts && t02.parts[0] && t02.parts[0].g; if (be) { be.visible = false; m.clean(() => { be.visible = true; }); }      // bạn nhí nhường máng
      // cát bắn: mười hai cụm dùng lại
      const cat = Array.from({ length: 12 }, () => { const r = m.prop(p => { for (let i = 0; i < 6; i++) p.ball(cos(i * 1.05) * .3, (i % 3) * .14, sin(i * 1.05) * .3, .17 - (i % 3) * .03, i % 2 ? '#f5e4b8' : '#e0c488', { seg: 5, flat: 1 }); }, 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -9; return r; }); let ci = 0;
      const ban = (x, z, n = 4, s = 1) => { for (let i = 0; i < n; i++) { const r = cat[ci++ % 12], a = i / n * 2 * PI + rnd(0, 1); Object.assign(r, { t: C.now, x0: x, z0: z, a, s: s * rnd(.8, 1.3), h: rnd(1.2, 2.4) * s }); } noise(.3, 1400, .13); };
      loop(m, t => cat.forEach(r => { const u = (t - r.t) / .7; r.g.visible = u >= 0 && u < 1; if (!r.g.visible) return; r.g.position.set(r.x0 + cos(r.a) * u * 1.7 * r.s, .1 + sin(u * PI) * r.h, r.z0 + sin(r.a) * u * 1.5 * r.s); r.g.scale.setScalar(Math.max(.01, r.s * (1.1 - u))); }));
      const lx = X(-46.8), fz = Z(SZ + 5.6); C.pal.spot = { x: lx + 1.4, z: fz + 1.8 }; await m.walk(lx, fz + .5); m.say(L[0]).catch(() => {});
      // leo thang: chân thang ở nam, nghiêng về bắc
      both('run'); const leo = (i, cho) => rest(cho).then(() => { const k = i ? C.pal : P; o[i] = { x: k.x, y: 0, z: k.z, ry: PI }; const s0 = { ...o[i] }; let buoc = 0; return m.tween(2300, u => { const q = o[i]; if (!q) return; const v = clamp((u - .1) / .82, 0, 1); q.x = lerp(s0.x, lx, Math.min(1, u * 8)); q.z = lerp(lerp(s0.z, fz, Math.min(1, u * 8)), Z(SZ + 1.5), v); q.y = v * 8.15; q.ry = PI; if (Math.floor(v * 8) > buoc) { buoc++; note(330 + buoc * 40, .12, 'square', .06); } }); });
      m.tween(3000, u => { cam.y = lerp(4.4, 7.4, u); }).catch(() => {}); await Promise.all([leo(0, 0).then(() => { P.anim = 'idle'; return m.tween(650, u => { const q = o[0]; q.x = lerp(lx, X(-43.9), u); q.z = lerp(Z(SZ + 1.5), Z(SZ), u); q.ry = lerp(PI, PI / 2, u); }); }), leo(1, .75).then(() => { C.pal.anim = null; return m.tween(550, u => { const q = o[1]; q.x = lerp(lx, X(-45.5), u); q.z = lerp(Z(SZ + 1.5), Z(SZ), u); q.ry = lerp(PI, PI / 2, u); }); })]);
      both('sit'); await rest(.45);
      // trượt: ngồi trên máng, nghiêng theo dốc, mỗi đốt sườn ngân một nốt
      const DAI = [262, 294, 330, 392, 440, 523, 587, 659], tr = lan++ % 2 ? DAI.slice() : DAI.slice().reverse(); G.sfx('star'); noise(1.6, 900, .1); let nn = 0;
      const truot = (i, cho) => rest(cho).then(() => { const x0 = o[i].x; return m.tween(1900, u => { const q = o[i], [x, h] = doc(u), [x2, h2] = doc(Math.min(1, u + .03)), k = Math.min(1, u * 8); q.x = lerp(x0, X(x), k); q.y = lerp(8.15, h, k) - .12; q.z = Z(SZ); q.ry = PI / 2; q.rz = 0; q.rx = 0; const doc2 = Math.atan2(h - h2, x2 - x || .01) * (u < .97 ? 1 : 0); q.rz = -doc2 * .55; if (!i) { cam.x = lerp(X(-45), X(-33), u); cam.y = lerp(7.4, 2.6, u); cam.dist = lerp(16, 13.5, u); cam.yaw = lerp(.12, -.4, u); if (Math.floor(u * 8) >= nn && nn < 8) { note(tr[nn], .5, 'triangle', .24); note(tr[nn] * 2, .3, 'sine', .1); nn++; } } }); }).then(() => { const q = o[i], x0 = q.x, y0 = q.y, x1 = X(i ? -30.6 : -28.6), z1 = Z(i ? -23.4 : -24.2); return m.tween(480, u => { q.rz = 0; q.x = lerp(x0, x1, u); q.z = lerp(Z(SZ), z1, u); q.y = lerp(y0, 0, u) + sin(u * PI) * 1.1; q.ry = lerp(PI / 2, 0, u); }).then(() => { ban(x1, z1, 5, 1.1); G.sfx('pop'); dat(i, x1, z1); o[i] = null; }); });
      if (P) C.player.anim = 'sit'; await Promise.all([truot(0, 0), truot(1, .55)]); both('cheer');
      // đứng quanh đống cát ngọ nguậy
      const DX = X(-35.2), DZ = Z(-22.6); cam.x = DX; cam.y = 1.9; cam.z = DZ; cam.yaw = 0; cam.dist = 11; cam.pitch = .24; C.pal.spot = { x: DX + 2.6, z: DZ + 1 }; await rest(.3); both('idle'); const dong = m.prop(p => { p.ball(0, 0, 0, 1.25, '#f0dba6', { seg: 12, sy: .45 }); p.ball(.7, 0, .35, .7, '#e6cb8c', { seg: 9, sy: .45 }); p.ball(-.75, 0, .2, .75, '#f7e8c0', { seg: 9, sy: .4 }); }, DX, 0, DZ, { shadow: false });
      const st = { lac: 1, cao: 1, nhay: 0, yaw: 0, y: 0 }; loop(m, t => { dong.g.scale.set(1 + sin(t * 17) * .05 * st.lac, Math.max(.05, st.cao * (1 + sin(t * 13) * .16 * st.lac)), 1); });
      await m.walk(DX - 2.6, DZ + 1); P.yaw = 1; C.pal.yaw = -1; m.say(L[1]).catch(() => {}); await rest(.4);
      // mỗi cái chạm: một mảnh xương bay lên rồi tự gắn vào chỗ
      const DS = MANH(chon([CORAL, '#b48cff', '#58b7ee', '#ff8fc0'])), M = DS.map(([g, ve]) => { const r = m.prop(ve, DX, 0, DZ, { shadow: false }); r.g.visible = false; return { r, goc: g, k: 0 }; }), WAY = [[-2.4, 1], [2.4, 1], [-1.2, 2.2], [1.6, 2], [0, 2.6]];
      loop(m, t => M.forEach((q, i) => {
        if (!q.on) return; const [gy, gz, gx] = q.goc, u = q.k, n = st.nhay, h = sin(t * 7), a = st.yaw, bx = gx * cos(a) + gz * sin(a), bz = -gx * sin(a) + gz * cos(a), nh = n * Math.abs(h) * .5, lx2 = n * (i === 3 ? h * .28 : i === 4 ? h * .42 : 0);
        const tx = DX + bx + lx2 * (i === 4 ? 1.1 : .2), ty = gy + st.y + nh + (i === 4 ? n * Math.max(0, sin(t * 7 + 1)) * .3 : 0), tz = DZ + .1 + bz, v = 1 - u; q.r.g.position.set(tx + WAY[i][0] * sin(u * PI) * .9, .14 + lerp(-.8, ty, u) + WAY[i][1] * sin(u * PI) * .8, tz); q.r.g.rotation.set(i < 2 ? n * (i ? h : -h) * .75 : v * 7, a + v * 9, i === 3 ? -h * .16 * n : i === 2 ? h * .1 * n : 0);
      }));
      for (let i = 0; i < 5; i++) { await tap(i ? 1 : 1.5); const q = M[i]; both(i % 2 ? 'wave' : 'cheer'); ban(DX, DZ, 4, .9); note([392, 440, 494, 587, 784][i], .16, 'square', .1); q.on = 1; q.r.g.visible = true; await m.tween(620, u => { q.k = u; st.cao = 1 - (i + u) * .13; }); G.sfx('pop'); note([784, 880, 988, 1175, 1568][i], .2, 'triangle', .2); }
      // múa: điệu mộc cầm, quay vòng, hai bé nhảy theo
      st.lac = 0; m.say(L[2]).catch(() => {}); cam.dist = 11.5; const NH = chon([[523, 523, 784, 659, 523, 659, 784, 1047, 880, 784, 659, 523], [659, 784, 880, 784, 659, 523, 587, 659, 784, 659, 587, 523], [784, 659, 784, 1047, 880, 784, 659, 784, 587, 659, 587, 523]]); m.tween(400, u => { st.nhay = u; }).catch(() => {});
      for (let i = 0; i < 12; i++) { note(NH[i], .22, 'triangle', .26); note(NH[i] * 2, .1, 'square', .05); if (i % 2 === 0) noise(.06, 3000, .1); if (i === 4 || i === 9) { G.sfx('star'); const y0 = st.yaw; m.tween(900, u => { st.yaw = y0 + u * 2 * PI; }).catch(() => {}); } if (i % 3 === 0) { both(i % 2 ? 'wave' : 'cheer'); if (i) C.jump(); } await rest(.36); }
      // chào rồi lặn xuống cát, mũ rơi lại cuối cùng
      st.yaw = 0; both('wave'); await m.tween(300, u => { st.nhay = 1 - u; }); await m.tween(650, u => { st.y = sin(u * PI * .5) * 1.5; }); note(700, .5, 'sine', .2, 180); await m.tween(520, u => { st.y = lerp(1.5, -4.6, u); st.cao = .35 + u * .5; }); ban(DX, DZ, 6, 1.3); G.sfx('pop'); M.forEach(q => { q.r.g.visible = false; q.on = 0; });
      await m.tween(500, u => { st.cao = .85 * (1 - u) + .02; }); both('cheer'); G.sfx('win'); await rest(1);
    },
  });

  // =====================================================================================================
  // TRÒ 3: quả trứng biết nhảy. Gọi dậy, cho ăn lá thì lớn vù vù, cưỡi một vòng, hắt xì một cái lại bé tí, chui vào vỏ
  const D = { on: 0, mo: 0 }, TC = ['#fff0cf', CORAL];
  const V3 = ['Con chạm để gọi bạn trứng dậy!', 'Bạn ấy đói, con cho ăn lá nhé!', 'Hắt xì! Bạn ấy bé lại rồi!'], E3 = ['Tap to wake the egg!', 'Yum! Feed me leaves!', 'Achoo! So small again!'].map(EN);
  C.toy({
    id: 'khunglong3', block: 'khunglong', at: [40.2, -1.8], icon: '🥚', name: 'Trứng nhảy', r: 3.4, lines: () => [...V3, ...E3],
    build(p) {
      p.cyl(0, 0, 0, 1.25, .35, '#c99a55', { seg: 14, r2: 1.4 }); p.cyl(0, .3, 0, 1.1, .08, '#ecd193', { seg: 12 }); for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; p.box(cos(a) * 1.28, .16 + (i % 2) * .1, sin(a) * 1.28, .95, .15, .16, i % 2 ? '#a9783f' : '#d9b068', { ry: -a + PI / 2 + (i % 3 - 1) * .2, rz: (i % 3 - 1) * .15 }); } p.post(0, 0, 1.2);
      p.part(0, .3, 0, q => { vo(false, ...TC)(q); vo(true, ...TC)(q); }, (g, t) => { g.visible = !D.on; const k = t % 3.4, u = k < 1 ? sin(k * 22) * (1 - k) : 0; g.rotation.z = u * .16; g.position.y = .3 + (k > 1.2 && k < 1.6 ? sin((k - 1.2) / .4 * PI) * .35 : 0); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E3 : V3, B = V(), P = C.player, rest = waits(m), tap = taps(m), o = kids(m), CX = B.x + 50, CZ = B.z - 7, kieu = lan++ % 3, cam = { x: y.x + 2, y: 1.8, z: y.z - 1, yaw: 0, dist: 13, pitch: .3 };
      m.clean(() => { D.on = 0; }); m.freeze(true); m.shot(cam); const TS = 1.15;
      const cup = m.prop(vo(false, ...TC), y.x, .3, y.z, { sr: 1 }), nap = m.prop(vo(true, ...TC), y.x, .3, y.z, { shadow: false }), e = { x: y.x, y: .3, z: y.z, rz: 0, mo: 0, s: 1 }; D.on = 1;
      loop(m, t => { cup.g.position.set(e.x, .14 + e.y, e.z); cup.g.rotation.z = e.rz; cup.g.scale.setScalar(e.s); const v = e.mo; nap.g.scale.setScalar(e.s); if (v <= 0) { nap.g.position.copy(cup.g.position); nap.g.rotation.z = e.rz; } else { nap.g.position.set(e.x + 2.3 * v, .14 + e.y + sin(v * PI) * 2.6 - v * .25, e.z - 1.2 * v); nap.g.rotation.z = -v * 2.9; } });
      // trứng nhảy tưng tưng ra bãi cỏ, hai bé chạy theo
      note(520, .2, 'sine', .25, 900); const nhay = async (x1, z1, n) => { const x0 = e.x, z0 = e.z, y0 = e.y; for (let i = 0; i < n; i++) { note(420 + i * 60, .22, 'sine', .22, 700 + i * 60); await m.tween(430, u => { const v = (i + u) / n; e.x = lerp(x0, x1, v); e.z = lerp(z0, z1, v); e.y = lerp(y0, i === n - 1 && z1 === y.z ? .3 : 0, v) + sin(u * PI) * 1.5; e.rz = sin(u * PI * 2) * .22; }); noise(.1, 500, .1); } };
      m.tween(2200, u => { cam.x = lerp(y.x + 2, CX, u); cam.z = lerp(y.z - 1, CZ, u); }).catch(() => {}); C.pal.spot = { x: CX + 3, z: CZ + 1.6 }; await Promise.all([nhay(CX, CZ, 5), rest(.35).then(() => m.walk(CX - 3, CZ + 1.6))]); P.yaw = 1; C.pal.yaw = -1; cam.dist = 11.5;
      m.say(L[0]).catch(() => {});
      for (let i = 0; i < 3; i++) { await tap(i ? 1.1 : 1.8); G.sfx('pop'); note(200 + i * 60, .15, 'square', .12); noise(.12, 2200, .12); both(i % 2 ? 'cheer' : 'wave'); await m.tween(520, u => { e.rz = sin(u * PI * 6) * (.12 + i * .08) * (1 - u); e.y = sin(u * PI) * .25 * i; }); }
      // nở
      const st = { di: 0, an: 0 }, r = m.prop(nhi(kieu, st), CX, 0, CZ, { sr: 1.6 }), d = { x: CX, y: .5, z: CZ, ry: 0, s: .01, rx: 0 }, H = [[3.35, 2.3], [1.95, 2.5], [1.6, 2.45]][kieu];
      loop(m, t => { r.g.position.set(d.x, .14 + d.y, d.z); r.g.rotation.set(d.rx, d.ry, 0); const k = st.an; r.g.scale.set(d.s * (1 + k * .14), d.s * (1 - k * .12 + (st.di ? 0 : sin(t * 4) * .015)), d.s * (1 + k * .1)); });
      G.sfx('star'); noise(.4, 2600, .16); [523, 659, 784].forEach((f, i) => rest(i * .1).then(() => note(f, .3, 'triangle', .2)).catch(() => {})); both('cheer');
      await m.tween(700, u => { e.mo = Math.max(.001, u); d.s = lerp(.01, .42, u); d.y = lerp(.5, 1.1, u); }); await rest(.35); await m.tween(500, u => { d.y = lerp(1.1, 0, u) + sin(u * PI) * 1.4; d.z = lerp(CZ, CZ + 1.9, u); }); e.y = 0; const cx0 = CX; m.tween(600, u => { e.x = lerp(cx0, CX - .2, u); e.z = lerp(CZ, CZ - 5, u); }).catch(() => {});
      m.say(L[1]).catch(() => {});
      // bốn miếng lá, mỗi miếng lớn thêm; lần cuối nấc cụt
      const SZ = [.42, .72, 1.05, 1.4, 1.8]; let z0 = d.z; cam.y = 2.4;
      for (let i = 0; i < 4; i++) {
        await tap(i ? .9 : 1.6); const s = i % 2 ? 1 : -1, k = s > 0 ? C.pal : P, x0 = k.x, zz = k.z, l = m.prop(la, x0, 1.6, zz, { shadow: false }); (s < 0 ? (P.anim = 'cheer') : (C.pal.anim = 'cheer')); G.sfx('pop'); await m.tween(480, u => { l.g.position.set(lerp(x0, d.x, u), lerp(1.9, H[0] * d.s + .1, u) + sin(u * PI) * 1.6, lerp(zz, d.z + H[1] * d.s, u)); l.g.rotation.z = u * 7; }); l.remove();
        for (let j = 0; j < 2; j++) { noise(.09, 1600, .16); note(240, .08, 'square', .07); await m.tween(150, u => { st.an = sin(u * PI) * .7; }); } note(180 + i * 40, .5, 'triangle', .3, 420 + i * 120); const s0 = d.s, a = z0; z0 = CZ + 1.9 - i * .8; await m.tween(560, u => { d.s = lerp(s0, SZ[i + 1], u) + sin(u * PI) * .16; d.z = lerp(a, z0, u); cam.dist = lerp(11.5 + i * 1.3, 12.8 + i * 1.3, u); st.an = sin(u * PI * 3) * .6 * (1 - u); }); st.an = 0; both('idle');
      }
      // nằm xuống cho hai bé nhảy lên lưng
      const cho = { x: P.x, z: P.z }, ch2 = { x: C.pal.x, z: C.pal.z }, NG = 1.98; both('sit'); G.sfx('star'); await m.tween(350, u => { d.y = -.7 * u; });
      const len = (i, u) => { const s0 = i ? ch2 : cho, zz = (i ? -.42 : .36) * d.s, gx = d.x + sin(d.ry) * zz, gz = d.z + cos(d.ry) * zz, gy = d.y + NG * d.s - .1; o[i] = o[i] || {}; Object.assign(o[i], { x: lerp(s0.x, gx, u), z: lerp(s0.z, gz, u), y: lerp(0, gy, u) + sin(u * PI) * 1.6, ry: lerp(i ? -1 : 1, d.ry, u) }); };
      await m.tween(600, u => len(0, u)); G.sfx('pop'); await m.tween(600, u => { len(0, 1); len(1, u); }); G.sfx('pop'); await m.tween(300, u => { d.y = -.7 * (1 - u); len(0, 1); len(1, 1); });
      // chạy một vòng tưng tưng trên bãi cỏ
      st.di = 1; const dir = Math.random() < .5 ? 1 : -1, NHAC = [392, 523, 659, 523, 440, 587, 698, 587, 494, 659, 784, 1047]; let nb = 0; const z1 = d.z; both('sit'); cam.dist = 18; cam.y = 3; const tam = CZ - .6, R1 = 5.8, R2 = 3.1;
      const vong = (u, n0) => { const a = PI / 2 - dir * u * 2 * PI, x = CX + cos(a) * R1 * n0, z = tam + sin(a) * R2 * n0; return [x, z]; };
      // nối êm từ chỗ đứng vào vòng chạy
      let nhip = 0, p0 = [d.x, d.z]; const T1 = C.now, DAIV = 7.2;
      await m.tween(DAIV * 1000, () => { const v = clamp((C.now - T1) / DAIV, 0, 1), k = Math.min(1, v * 6) * Math.min(1, (1 - v) * 6), [x, z] = vong(smooth(v) * .35 + v * .65, smooth(k)), h = Math.abs(sin((C.now - T1) * 5.2)); const cz = lerp(z1, tam, smooth(k)), nz = z - tam + cz, dx = x - p0[0], dz = nz - p0[1]; if (hyp(dx, dz) > .02) { let g = Math.atan2(dx, dz) - d.ry; g = Math.atan2(sin(g), cos(g)); d.ry += g * .16; } p0 = [x, nz]; d.x = x; d.z = nz; d.y = h * .75; len(0, 1); len(1, 1); if (h < .25 && !nhip) { nhip = 1; note(NHAC[nb++ % 12], .2, 'triangle', .22); noise(.1, 260, .16); } else if (h > .6) nhip = 0; cam.x = lerp(CX, x, .35); });
      st.di = 0; d.y = 0; const y0 = d.ry; let q = Math.atan2(sin(-y0), cos(-y0)); await m.tween(420, u => { d.ry = y0 + q * u; len(0, 1); len(1, 1); }); cam.x = CX; cam.dist = 15;
      // ngứa mũi… hắt xì: bé lại tí xíu, hai bé rơi nhẹ xuống cỏ
      for (let i = 0; i < 2; i++) { note(300 + i * 90, .4, 'sine', .22, 420 + i * 120); await m.tween(480, u => { d.rx = -sin(u * PI * .5) * (.1 + i * .07); st.an = -u * .5; len(0, 1); len(1, 1); }); }
      noise(.5, 1500, .3); note(700, .35, 'sawtooth', .14, 140); G.sfx('pop'); both('cheer'); const s0 = d.s, qa = o.map(k => ({ ...k })), dich = [[CX - 2.8, CZ + 2], [CX + 2.8, CZ + 2]], bui = Array.from({ length: 7 }, (_, i) => m.prop(p => p.ball(0, 0, 0, .5, i % 2 ? '#ffffff' : '#dff3c4', { seg: 7, flat: 1 }), d.x, 1, d.z, { shadow: false })), bx = d.x, bz = d.z;
      m.say(L[2]).catch(() => {});
      await m.tween(900, u => { const v = Math.min(1, u * 1.6); d.rx = lerp(-.17, 0, v); st.an = (1 - v) * .8; d.s = lerp(s0, .42, v); d.x = lerp(bx, CX, u); d.z = lerp(bz, CZ + 1.6, u); d.y = sin(u * PI) * 1.8; o.forEach((k, i) => { k.x = lerp(qa[i].x, dich[i][0], u); k.z = lerp(qa[i].z, dich[i][1], u); k.y = lerp(qa[i].y, 0, u * u) + sin(u * PI) * 1.7; k.ry = lerp(qa[i].ry, i ? -1 : 1, u); k.rz = sin(u * PI) * (i ? -.4 : .4); }); bui.forEach((r2, i) => { const a = i / 7 * 2 * PI; r2.g.position.set(bx + cos(a) * u * 3.4, 1.3 + sin(u * PI) * .8, bz + 1 + sin(a) * u * 2.6); r2.g.scale.setScalar(Math.max(.01, 1.3 * (1 - u))); }); });
      dich.forEach(([x, z], i) => dat(i, x, z)); P.yaw = 1; C.pal.yaw = -1; o[0] = o[1] = null; C.pal.spot = { x: dich[1][0], z: dich[1][1] }; both('idle'); cam.dist = 11.5; cam.y = 1.8; await rest(.5); both('wave');
      // chui vào vỏ, đậy nắp, nhảy về tổ
      const ex = e.x, ez = e.z; for (let i = 0; i < 2; i++) { note(880, .14, 'sine', .2, 1175); await m.tween(260, u => { d.y = sin(u * PI) * .6; }); }
      const d0 = d.z, dx0 = d.x; d.ry = PI; await m.tween(800, u => { d.x = lerp(dx0, ex, u); d.z = lerp(d0, ez, u); d.y = lerp(0, .5, u) + Math.abs(sin(u * PI * 2)) * 1.6; }); await m.tween(350, u => { d.s = lerp(.42, .3, u); d.y = lerp(.5, .3, u); d.ry = lerp(PI, 0, u); }); await m.tween(480, u => { e.mo = 1 - u; }); e.mo = 0; r.g.visible = false; d.s = .01; G.sfx('pop'); noise(.1, 700, .14);
      cam.x = y.x + 4; cam.z = y.z - 2; cam.dist = 14; await nhay(y.x, y.z, 4); e.rz = 0; e.y = .3; both('cheer'); G.sfx('win'); await rest(1.1);
    },
  });
})();


// ===== Ba trò ở Làng Quê =====
// lang1: cưỡi trâu nhảy qua đụn rơm, trượt vũng bùn, cò đậu lên mũi trâu, trâu hắt xì một cái cả hai bé bay vào đống rơm
// lang2: ngồi thúng lên cọn nước khổng lồ, tới đỉnh gặp mây con biết cười, mây nhả cầu vồng, rồi quay tít xuống, cá chép nhảy qua đầu
// lang3: nhún trên lá sen, ếch con ra hát, bông sen khổng lồ nở và bật hai bé bay về bờ bằng dù cánh hoa
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot;
  const rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), sm = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, chon = a => a[Math.floor(Math.random() * a.length)];
  const gocGan = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
  const INK = '#2b2140', W1 = '#ffffff', VANG = '#ffcf3d', ROM = '#e9c560', ROM2 = '#ffe695', RED = '#ff5a45', LA = '#66c265', LA2 = '#a8e67a', HONG = '#ff9ec4', TRE2 = '#d9b566';
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a), NGU = [392, 440, 523, 587, 659, 784, 880, 1047];
  const que = (p, a, b, r, c, n = 5, r2) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = hyp(...d) || 1; return p.cyl(a[0], a[1], a[2], r, L, c, { seg: n, open: true, r2: r2 == null ? r : r2, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const nho = {}, tron = (p, x, z, r, c, y, n = 14) => p.raw(nho[n] || (nho[n] = new p.T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 }), vanh = (p, y, r, k, c, n) => { const id = `${r}_${k}_${n}`; return p.raw(nho[id] || (nho[id] = new p.T.TorusGeometry(r, k, 3, n).rotateX(PI / 2)), 0, y, 0, 1, 1, 1, c, {}); };
  const mat = (p, x, y, z, r, k = 1) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 7, sy: 1.2 }); p.ball(s * x + r * .25, y + r * .45, z + r * .75, r * .36, W1, { seg: 4, flat: 1 }); if (k) p.ball(s * x * 1.75, y - r * 1.7, z - r * .3, r * 1.1, '#ff9fb2', { seg: 6, sy: .7, sz: .4 }); } };

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  const go = (m, s, f) => { const t0 = C.now; return m.tween(s * 1000, () => f(min(1, (C.now - t0) / s))); };        // chạy đều
  // hai bé: mỗi bé một trạng thái { x, y, z, yaw, rx, rz }, đặt lại sau khi khung đặt xong
  const haiBe = m => {
    const A = [C.hero.a, C.pal.a], cu = A.map(a => a.root.rotation.order), S = A.map(a => ({ a, on: false, x: 0, y: .14, z: 0, yaw: 0, rx: 0, rz: 0, theo: null }));
    A.forEach(a => { a.root.rotation.order = 'YXZ'; }); loop(m, t => { for (const s of S) { if (!s.on) continue; if (s.theo) s.theo(s, t); s.a.root.position.set(s.x, s.y, s.z); s.a.root.rotation.set(s.rx, s.yaw, s.rz); } });
    m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; C.pal.spot = null; A.forEach((a, i) => { a.root.rotation.order = cu[i]; a.root.rotation.set(0, 0, 0); }); });
    S.anim = v => { C.player.anim = v || 'idle'; C.pal.anim = v; };
    S.vao = i => { const s = S[i], o = s.a.root; s.x = o.position.x; s.y = o.position.y; s.z = o.position.z; s.yaw = o.rotation.y; s.rx = s.rz = 0; s.on = true; };
    // nhảy từ chỗ đang đứng tới chỗ den() trả về (đích có thể đang chạy), xong thì bám theo đích
    S.nhay = (i, den, cao = 1.6, giay = .6, lon = 0) => { const s = S[i]; if (!s.on) S.vao(i); const a = { x: s.x, y: s.y, z: s.z, yaw: s.yaw }, t0 = C.now, b = {}; s.theo = (q, t) => { const u = min(1, (t - t0) / giay); den(b, t); q.x = lerp(a.x, b.x, u); q.y = lerp(a.y, b.y, u) + sin(u * PI) * cao; q.z = lerp(a.z, b.z, u); q.yaw = a.yaw + gocGan(a.yaw, b.yaw || 0) * u; q.rx = (b.rx || 0) * u + lon * 2 * PI * u; q.rz = (b.rz || 0) * u; }; return waits(m)(giay); };
    // trả bé về mặt đất, khung lại tự lo
    S.ve = (x, z, x2, z2, yaw = 0) => { const P = C.player; P.x = x; P.z = z; P.yaw = yaw; C.pal.x = x2; C.pal.z = z2; C.pal.yaw = yaw; C.pal.spot = { x: x2, z: z2 }; S.forEach(s => { s.on = false; s.theo = null; }); };
    return S;
  };
  // hạt bay dùng lại nhiều lần
  const hat = (m, n, ve) => {
    const L = Array.from({ length: n }, (_, i) => { const r = m.prop(p => ve(p, i), 0, -20, 0, { shadow: false }); r.g.visible = false; r.t = -99; r.life = 1; return r; }); let i = 0;
    loop(m, t => { for (const r of L) { const s = t - r.t, u = s / r.life; r.g.visible = u >= 0 && u < 1; if (!r.g.visible) continue; r.g.position.set(r.x + r.vx * s, max(.18, r.y + r.vy * s - r.gr * s * s), r.z + r.vz * s); r.g.rotation.set(s * r.w, s * r.w * .7, s); r.g.scale.setScalar(max(.01, r.s * min(1, u * 8) * (1 - u * u))); } });
    return (x, y, z, k = 6, v = 4, o = {}) => { for (let j = 0; j < k; j++) { const r = L[i++ % n], a = rnd(0, 2 * PI), w = rnd(.3, 1) * v; Object.assign(r, { t: C.now, life: rnd(.7, 1.2) * (o.life || 1), x: x + rnd(-.4, .4), y, z: z + rnd(-.4, .4), vx: cos(a) * w, vy: rnd(.5, 1.1) * (o.vy == null ? v : o.vy), vz: sin(a) * w, gr: o.gr == null ? 6 : o.gr, w: rnd(2, 6), s: rnd(.6, 1.3) * (o.s || 1) }); } };
  };
  const giot = (p, i) => p.ball(0, 0, 0, .22, i % 3 ? '#a6e6f7' : W1, { seg: 5, flat: 1 });
  const co = p => {                                                     // cò trắng, mặt hướng +z, chân ở gốc
    p.ball(0, .62, 0, .3, W1, { seg: 8, sy: .85, sz: 1.5 }); que(p, [0, .7, .32], [0, 1.15, .5], .07, W1); p.ball(0, 1.22, .55, .15, W1, { seg: 7 }); p.cone(0, 1.2, .66, .055, .5, '#ffa52e', { seg: 5, rx: PI / 2 }); mat(p, .09, 1.27, .65, .032, 0); for (const s of [-1, 1]) { que(p, [s * .1, 0, .05], [s * .1, .45, 0], .03, INK, 3); } p.cone(0, .62, -.4, .13, .35, INK, { seg: 5, rx: -1.8 });
    for (const s of [-1, 1]) p.part(s * .2, .72, 0, q => { q.ball(s * .42, 0, -.05, .45, W1, { seg: 7, sy: .14, sz: .65 }); q.ball(s * .78, 0, -.12, .2, INK, { seg: 5, sy: .2 }); }, (g, t) => { g.rotation.z = s * (g.parent.userData.bay ? sin(t * 13) * .75 : -1.15); });
  };

  // =====================================================================================================
  // TRÒ 1: cưỡi trâu
  const T1 = [94.6, 19.4], SAN = [106, 15], XAM = '#73788c', XAM2 = '#9aa0b4', NHA = { x: T1[0], y: 0, z: T1[1], yaw: 2.4, rx: 0, rz: 0, buoc: 0, dau: 0, on: 0 }, B = { ...NHA };
  const V1 = ['Con chạm để trâu nhảy nhé!', 'Ôi, cò đậu lên mũi trâu!', 'Hắt xì! Bay lên nào!'], E1 = ['Tap! Jump, buffalo, jump!', 'A bird on his nose!', 'Achoo! Up we go!'].map(EN);
  const TX = { m: null };                                              // ma trận dùng lại
  // đặt một phần thân trâu: khớp ở (0, y, z) trong thân, xoay thêm rx
  const khop = (g, y, z, rx, ry = 0) => { const T = window.THREE, X = TX.m || (TX.m = { e: new T.Euler(0, 0, 0, 'YXZ'), q: new T.Quaternion(), q2: new T.Quaternion(), v: new T.Vector3(), e2: new T.Euler() }); X.q.setFromEuler(X.e.set(B.rx, B.yaw, B.rz)); X.v.set(0, y, z).applyQuaternion(X.q); g.position.set(B.x - T1[0] + X.v.x, B.y + X.v.y, B.z - T1[1] + X.v.z); g.quaternion.copy(X.q).multiply(X.q2.setFromEuler(X.e2.set(rx, ry, 0))); };
  const LUNG = 1.98;                                                   // lưng trâu cao bao nhiêu
  C.toy({
    id: 'lang1', block: 'lang', at: T1, icon: '🐃', name: 'Cưỡi trâu', r: 3.8, lines: () => [...V1, ...E1],
    build(p) {
      p.post(0, 0, 1.35);
      p.part(0, 0, 0, q => { q.ball(0, 1.3, -.2, .88, XAM, { seg: 10, sz: 1.6, top: XAM2 }); q.ball(0, 1.45, .8, .74, XAM, { seg: 9, top: XAM2 }); que(q, [0, 1.7, -1.55], [.14, .9, -1.85], .06, XAM); q.ball(.14, .82, -1.86, .14, INK, { seg: 5, sy: 1.7 });
        q.box(0, 1.98, -.1, 1.25, .13, 2.1, RED); for (const s of [-1, 1]) { q.box(s * .72, 1.5, -.1, .1, .56, 2, RED, { rz: s * .28 }); for (let i = 0; i < 4; i++) q.cone(s * .86, 1.62, -.85 + i * .5, .15, -.26, VANG, { seg: 4 }); } }, g => khop(g, 0, 0, 0));
      p.part(0, 1.8, 1.25, q => { q.ball(0, .12, .35, .54, XAM, { seg: 9, sz: 1.1, top: XAM2 }); q.ball(0, -.14, .84, .38, '#cfc8d6', { seg: 8, sy: .8 }); for (const s of [-1, 1]) { q.ball(s * .14, -.08, 1.17, .065, INK, { seg: 4 }); q.ball(s * .7, .16, .1, .28, XAM, { seg: 6, sy: .5, sz: .6 }); let e = [s * .3, .45, .22]; for (const f of [[.82, .58, .05, .16], [1.16, .92, -.12, .12], [1.04, 1.32, -.3, .015]]) { const h = [s * f[0], f[1], f[2]]; que(q, e, h, e[1] < .5 ? .17 : e[1] < .7 ? .16 : .12, '#4b4658', 5, f[3]); e = h; } } mat(q, .29, .28, .8, .1); q.box(0, -.34, 1.12, .3, .05, .05, '#a8434f');
        q.ball(0, .66, .24, .13, VANG, { seg: 5 }); for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * .2, .66 + sin(i * 1.257) * .2, .22, .13, HONG, { seg: 4, sz: .5 }); q.ball(0, -.62, .5, .17, VANG, { seg: 6 }); }, (g, t) => khop(g, 1.8, 1.25, B.on ? B.dau : sin(t * .9) * .1, B.on ? 0 : sin(t * .6) * .2));
      for (const k of [0, 1]) p.part(0, .95, 0, q => { for (const [x, z] of k ? [[-.5, .8], [.5, -1]] : [[.5, .8], [-.5, -1]]) { q.cyl(x, -.95, z, .22, 1, XAM, { seg: 6, r2: .28, open: true }); q.cyl(x, -.95, z, .24, .2, INK, { seg: 6, open: true }); } }, (g, t) => khop(g, .95, 0, (k ? -1 : 1) * sin(B.buoc) * .3));
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, V = C.VUNG.lang, P = C.player, rest = waits(m), wx = x => V.x + x, wz = z => V.z + z; m.clean(() => Object.assign(B, NHA)); m.freeze(true); const S = haiBe(m), chieu = Math.random() < .5 ? 1 : -1;
      const rom = hat(m, 26, (p, i) => p.box(0, 0, 0, .09, .5, .09, i % 2 ? ROM : ROM2, { flat: 1 })), bun = hat(m, 26, (p, i) => p.ball(0, 0, 0, .24, i % 3 ? '#a4744a' : '#8a5c38', { seg: 5 }));
      const shot = { x: y.x + 2, z: y.z - 1, y: 1.8, yaw: PI - .5, dist: 11, pitch: .3 }; m.shot(shot);
      // đường chạy: hình bầu dục quanh bãi cỏ, vũng bùn ở giữa, bốn đụn rơm trên đường
      const RX = 7.4, RZ = 4.3, cho = u => { const a = PI + chieu * u; return [SAN[0] + cos(a) * RX, SAN[1] + sin(a) * RZ]; };
      const dun = [.95, 2.3, 4.05, 5.45].map(u => { const [x, z] = cho(u + rnd(-.12, .12)), r = m.prop(p => { p.ball(0, .25, 0, .85, ROM, { seg: 9, sy: .75, top: ROM2 }); for (let i = 0; i < 7; i++) p.cone(cos(i * .9) * .75, .1, sin(i * .9) * .75, .13, .75, i % 2 ? ROM2 : ROM, { seg: 4, rz: -cos(i * .9) * .7, rx: sin(i * .9) * .7 }); }, wx(x), 0, wz(z), { sr: 1.2 }); return Object.assign(r, { xx: x, zz: z, het: 0 }); });
      const vung = m.prop(p => { p.disc(0, 0, 2.7, '#8a5c38', .05, { seg: 22 }); p.disc(.1, .1, 2.4, '#a4744a', .07, { seg: 20 }); p.disc(-.7, -.5, .7, '#c49468', .085, { seg: 12 }); p.disc(1, .7, .45, '#c49468', .085, { seg: 10 }); }, wx(SAN[0]), 0, wz(SAN[1]), { shadow: false });
      const dongX = SAN[0] + 7.2, dongZ = SAN[1] - 1.4, dong = m.prop(p => { p.ball(0, .3, 0, 2.3, ROM, { seg: 14, sy: .75, top: ROM2 }); for (let i = 0; i < 14; i++) { const a = i * .449; p.cone(cos(a) * 2, .05, sin(a) * 2, .24, 1.2, i % 2 ? ROM2 : ROM, { seg: 4, rz: -cos(a) * .75, rx: sin(a) * .75 }); } }, wx(dongX), 0, wz(dongZ), { sr: 2.6 }); dong.g.scale.setScalar(.01); dong.g.visible = false;
      // trâu chạy: v tốc độ, h độ cao cú nhảy
      const st = { v: 0, want: 0, h: 0, vh: 0, u: 0, to: null, t: C.now, nn: 0 }; B.on = 1;
      const nhun = (cao = 6.6) => { if (st.h <= 0) { st.vh = cao; st.h = .001; note(NGU[st.nn++ % 8], .3, 'triangle', .22); G.sfx('pop'); } };
      loop(m, t => {
        const dt = clamp(t - st.t, 0, .05); st.t = t; if (!B.on) return; st.v += (st.want - st.v) * (1 - Math.exp(-dt * 4)); B.buoc += st.v * dt * 2.3;
        if (st.to) { const dx = st.to[0] - B.x, dz = st.to[1] - B.z, d = hyp(dx, dz); if (d > .15) { B.yaw += gocGan(B.yaw, Math.atan2(dx, dz)) * (1 - Math.exp(-dt * 7)); const k = min(d, st.v * dt); B.x += dx / d * k; B.z += dz / d * k; } }
        if (st.h > 0) { st.vh -= 15 * dt; st.h += st.vh * dt; if (st.h <= 0) { st.h = 0; st.nay = t; noise(.2, 300, .12); (hyp(B.x - SAN[0], B.z - SAN[1]) < 3 ? bun : rom)(wx(B.x), .3, wz(B.z), 5, 3); } }
        B.y = st.h + (st.v > .5 && !st.h ? abs(sin(B.buoc)) * .09 : 0); B.rx = st.h > 0 ? clamp(-st.vh * .06, -.4, .4) : B.rx * (1 - min(1, dt * 9));
      });
      const ngoi = (k, o = {}) => (q, t) => { const z = k ? -.62 : .42, c = cos(B.yaw), s = sin(B.yaw), up = LUNG - .18; q.x = wx(B.x + s * z + s * sin(B.rx) * up); q.z = wz(B.z + c * z + c * sin(B.rx) * up); q.y = .14 + B.y + up * cos(B.rx) - z * sin(B.rx) + max(0, st.vh * .018); q.yaw = B.yaw; q.rx = B.rx * .6; q.rz = B.rz; };
      // hai bé leo lên lưng trâu
      G.sfx('pop'); C.player.anim = 'sit'; await S.nhay(0, ngoi(0), 1.6, .65); G.sfx('pop'); C.pal.anim = 'sit'; await S.nhay(1, ngoi(1), 1.6, .65);
      note(130, .7, 'sawtooth', .14, 98); await go(m, .7, u => { B.dau = -.45 * sin(u * PI); });
      m.say(L[0]).catch(() => {}); taps(m, () => nhun(7.2)); st.want = 5.2; st.to = cho(0); Object.assign(shot, { yaw: PI - .25, dist: 14, pitch: .36 }); let cam = 1; loop(m, () => { if (!cam) return; shot.x = wx(lerp(B.x, SAN[0], .45)); shot.z = wz(lerp(B.z, SAN[1], .4)); });
      while (hyp(B.x - st.to[0], B.z - st.to[1]) > 1) await m.nap(20);
      // một vòng rưỡi quanh bãi, tới đụn rơm nào cũng nhảy
      const het = 2 * PI * 1.5; let u = 0, t0 = C.now; const quanh = t => { const dt = clamp(t - t0, 0, .05); t0 = t; u += dt * st.v / 6; st.to = cho(u + .35); for (const d of dun) { const k = hyp(B.x - d.xx, B.z - d.zz); if (k < 2.6 && !d.gan) { d.gan = 1; if (st.h <= 0) nhun(6.8); } if (k < 1.1 && d.gan === 1) { d.gan = 2; rom(d.x, .6, d.z, 9, 4); note(NGU[(st.nn + 2) % 8], .35, 'sine', .2); } if (k > 3.4) d.gan = 0; const s = d.gan === 2 ? .72 + abs(sin(t * 14)) * .14 : 1; d.g.scale.set(1.05, s, 1.05); } };
      C.W.ticks.add(quanh); m.clean(() => C.W.ticks.delete(quanh)); while (u < het) await m.nap(20); C.W.ticks.delete(quanh);
      // lao vào vũng bùn, quay tít
      st.to = [SAN[0] - 1.2, SAN[1]]; st.want = 7; while (hyp(B.x - SAN[0], B.z - SAN[1]) > 2.1) await m.nap(20);
      st.to = null; st.want = 0; const x0 = B.x, z0 = B.z, y0 = B.yaw, dich = y0 + gocGan(y0, PI + .25) + chieu * 4 * PI; noise(1.2, 500, .16); note(520, 1.1, 'sine', .2, 190); S.anim('cheer'); let bt = 0; const N0 = st.h;
      await go(m, 1.7, k => { if (!B.on) return; const e = 1 - (1 - k) * (1 - k); B.x = lerp(x0, SAN[0], e); B.z = lerp(z0, SAN[1], e); B.yaw = lerp(y0, dich, e); B.rz = sin(k * PI) * .12; if (C.now > bt && k < .85) { bt = C.now + .12; bun(wx(B.x), .3, wz(B.z), 3, 5); } }); B.rz = 0; S.anim('sit');
      // cò bay tới đậu lên đầu hai bé và lên mũi trâu
      cam = 0; Object.assign(shot, { x: wx(SAN[0]) + .2, z: wz(SAN[1]) - 1.2, y: 2.7, yaw: PI + 1.05, dist: 9.5, pitch: .17 }); await rest(.35);
      const mui = q => { const d = B.dau, c = cos(B.yaw), s = sin(B.yaw), z = 1.25 + 1.02 * cos(d), h = 1.8 + .12 - 1.02 * sin(d); q.x = wx(B.x + s * z); q.z = wz(B.z + c * z); q.y = .14 + B.y + h; }, dauBe = i => q => { q.x = S[i].x; q.z = S[i].z; q.y = S[i].y + (i ? caoP : caoH); };
      const cao = S.map(s => { const b = new window.THREE.Box3().setFromObject(s.a.root); return clamp(b.max.y - s.a.root.position.y, 1.2, 2.6) - .1; }), caoH = cao[0], caoP = cao[1];
      const chim = [dauBe(0), dauBe(1), mui].map((den, i) => { const r = m.prop(co, wx(SAN[0]) + (i - 1) * 6 + rnd(-2, 2), 9, wz(SAN[1]) + 12, { shadow: false, s: i === 2 ? 1 : .8 }); r.den = den; r.t = C.now + i * .55; r.a = r.g.position.clone(); r.k = 0; r.g.userData.bay = 1; return r; }), b0 = {};
      loop(m, t => { for (const r of chim) { if (r.bay) { const s = t - r.bay; r.g.userData.bay = 1; r.g.position.set(r.b.x + r.vx * s, r.b.y + 7 * s - s * s, r.b.z + r.vz * s); r.g.rotation.set(0, Math.atan2(r.vx, r.vz), s < .8 ? s * 8 : 0); r.g.visible = s < 3.5; continue; } r.k = clamp((t - r.t) / 1.5, 0, 1); r.den(b0); const e = sm(r.k); r.g.position.set(lerp(r.a.x, b0.x, e), lerp(r.a.y, b0.y, e) + sin(e * PI) * .8, lerp(r.a.z, b0.z, e)); r.g.rotation.y = r.k < 1 ? Math.atan2(b0.x - r.a.x, b0.z - r.a.z) : B.yaw + (r === chim[2] ? PI * .6 : sin(t * 1.5 + r.t) * .5); r.g.userData.bay = r.k < 1 ? 1 : 0; if (r.k >= 1 && !r.keu) { r.keu = 1; note(NGU[5 + chim.indexOf(r)], .2, 'triangle', .22); } } });
      await rest(1.4); m.say(L[1]).catch(() => {}); await rest(1.3);
      // cò gãi mũi, trâu ngứa quá: hít, hít, HẮT XÌ
      await go(m, 1.1, k => { B.dau = sin(k * PI * 6) * .09; }); dong.g.visible = true; Object.assign(shot, { dist: 14, pitch: .24, y: 3.4, x: wx(SAN[0]) + 2.6, yaw: PI + .15 });
      m.tween(450, k => { dong.g.scale.setScalar(max(.01, k)); }).catch(() => {});
      for (const [d, g] of [[-.3, 330], [-.55, 440], [-.85, 587]]) { const a = B.dau; noise(.3, 1800, .07); note(g, .3, 'sine', .14, g * 1.25); await go(m, .42, k => { B.dau = lerp(a, d, sm(k)); B.rx = lerp(0, d * .16, k); }); }
      G.sfx('win'); noise(.7, 900, .3); note(240, .6, 'sawtooth', .16, 80); const gio = m.prop(p => { for (let i = 0; i < 9; i++) p.ball(cos(i * 2.4) * .5, sin(i * 2.4) * .4, i * .28, .22 + i * .05, W1, { seg: 7, flat: 1 }); }, wx(B.x + sin(B.yaw) * 2.6), 1.5, wz(B.z + cos(B.yaw) * 2.6), { shadow: false, ry: B.yaw });
      go(m, .8, k => { B.dau = lerp(.6, 0, sm(k)); B.rx = sin(k * PI * 2) * .12 * (1 - k); gio.g.scale.setScalar(.6 + k * 1.6); gio.g.position.y = 1.6 + k * .8; if (k >= 1) gio.g.visible = false; }).catch(() => {});
      chim.forEach((r, i) => { r.bay = C.now; r.b = r.g.position.clone(); r.vx = (i - 1) * 4 + rnd(-1, 1); r.vz = rnd(2, 5); }); m.say(L[2]).catch(() => {}); S.anim('cheer');
      // hai bé bay vèo lên trời rồi rơi tõm vào đống rơm
      const roi = i => q => { q.x = wx(dongX) + (i ? -.75 : .75); q.z = wz(dongZ) - .5; q.y = 1.35; q.yaw = PI; }; S.nhay(1, roi(1), 6.4, 1.75, -1).then(() => { rom(wx(dongX) - .7, 1.6, wz(dongZ), 11, 5); G.sfx('pop'); }).catch(() => {}); await S.nhay(0, roi(0), 7.6, 2, 2); rom(wx(dongX) + .7, 1.6, wz(dongZ), 13, 6); G.sfx('pop'); noise(.4, 700, .16); S.anim('sit');
      let nx = C.now; loop(m, t => { const s = t - nx; dong.g.scale.y = 1 + (s < 1.2 ? sin(s * 16) * .16 * Math.exp(-s * 3) : 0); }); Object.assign(shot, { x: wx(dongX) - .8, z: wz(dongZ), y: 1.8, dist: 9.5, pitch: .24, yaw: PI + .2 }); await rest(1.1);
      // trâu xin lỗi, cọ mũi, cùng cười
      st.to = [dongX - 3.6, dongZ - 1.2]; st.want = 4; await rest(1.1); st.want = 0; st.to = null; const yq = B.yaw, yk = yq + gocGan(yq, 1.9); go(m, .5, k => { if (B.on) B.yaw = lerp(yq, yk, sm(k)); }).catch(() => {}); note(130, .8, 'sawtooth', .13, 104);
      go(m, 1.8, k => { if (B.on) B.dau = sin(k * PI * 4) * .28; }).catch(() => {}); S.anim('cheer'); await rest(1.7);
      const v = [[dongX + .9, dongZ - 3.3], [dongX - 1, dongZ - 3.4]].map(([x, z]) => [wx(x), wz(z)]); S.anim(null); S.nhay(1, q => { q.x = v[1][0]; q.z = v[1][1]; q.y = .14; q.yaw = PI; }, .9, .55).catch(() => {}); G.sfx('pop'); await S.nhay(0, q => { q.x = v[0][0]; q.z = v[0][1]; q.y = .14; q.yaw = PI; }, .9, .6); S.ve(...v[0], ...v[1], PI);
      // trâu nhảy cẫng về chỗ cũ
      st.to = [T1[0], T1[1]]; st.want = 7.5; S.anim('wave'); while (hyp(B.x - T1[0], B.z - T1[1]) > .5) { if (st.h <= 0) nhun(4.6); shot.x = lerp(shot.x, wx(B.x + 4), .02); await m.nap(30); }
    },
  });

  // =====================================================================================================
  // TRÒ 2: cọn nước khổng lồ
  const T2 = [-62, -41.2], TAM = [-62, 7.9, -47], RB = 7.15, ZB = -43.05, DUOI = -PI / 2, BEN = { x: TAM[0] - 2.4, y: .02, z: ZB + .5, on: 0, rz: 0, ry: 0 }, D = { ...BEN };
  const V2 = ['Con chạm để cọn quay nhanh nhé!', 'Chào bạn mây! Con chạm vào mây đi!', 'Cầu vồng kìa!'], E2 = ['Tap to spin the wheel!', 'Hello, cloud! Tap, tap!', 'Wow! A rainbow!'].map(EN);
  const MAU = ['#ff6b5e', '#ffa53d', '#ffe04a', '#6fd66b', '#5fb8f3', '#b48cff'];
  C.toy({
    id: 'lang2', block: 'lang', at: T2, icon: '🎡', name: 'Đu cọn nước', r: 3.6, lines: () => [...V2, ...E2],
    build(p) {
      // cọc tre có chong chóng tre báo chỗ lên thúng
      que(p, [3.2, 0, .2], [3.2, 2.5, .2], .1, TRE2); p.post(3.2, .2, .3); p.sign(3.2, 1.5, .34, '🎡', { w: 1.2, h: 1.2, bg: '#d6f4ff', frame: '#b9774a' }); p.part(3.2, 2.9, .25, q => { for (let i = 0; i < 6; i++) q.ball(cos(i * PI / 3) * .34, sin(i * PI / 3) * .34, 0, .24, MAU[i], { seg: 5, sz: .25 }); q.ball(0, 0, .08, .11, W1, { seg: 5 }); }, (g, t) => { g.rotation.z = -t * 2.4; });
      // cái thúng
      p.part(D.x - T2[0], D.y, D.z - T2[1], q => {
        const g = new q.T.CylinderGeometry(1.2, .85, .8, 16, 1, true).translate(0, .4, 0); q.raw(g, 0, 0, 0, 1, 1, 1, '#d9a45c', { top: '#eec27c' }); q.raw(g, 0, 0, 0, -.97, 1, .97, '#b67c3c', { flat: 1 }); g.dispose(); q.disc(0, 0, .95, '#c98f4e', .1, { seg: 14 }); q.cyl(0, -.02, 0, .84, .04, '#a87343', { seg: 12 });
        q.ring(0, .8, 0, 1.2, .09, RED, { rx: PI / 2, seg: 16 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.ball(cos(a) * 1.21, .8, sin(a) * 1.21, .13, i % 2 ? VANG : HONG, { seg: 5 }); }
        for (const s of [-1, 1]) { que(q, [s * 1.18, .75, 0], [s * 1.02, 2.5, 0], .06, TRE2); que(q, [s * 1.02, 2.5, 0], [0, 3.05, 0], .06, TRE2); } q.ball(0, 3.05, 0, .2, VANG, { seg: 7 }); q.ball(0, 2.72, 0, .24, RED, { seg: 8, top: '#ffb14a' });
      }, (g, t) => { g.position.set(D.x - T2[0], D.y, D.z - T2[1]); g.rotation.set(0, D.ry, D.on ? D.rz : 0); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, V = C.VUNG.lang, rest = waits(m), wx = x => V.x + x, wz = z => V.z + z; C.dungVung(y.x, y.z, 20); m.clean(() => Object.assign(D, BEN)); m.freeze(true); const S = haiBe(m);
      const o = V.tiles.find(t => t.i === 1 && t.j === 0), banh = o && o.parts[0], cu = banh && banh.tick, st = { a: banh ? banh.g.rotation.z : C.now * .32, v: .32, want: .32, day: 0, moc: 0, lech: 0, t: C.now, nn: 0 };
      if (banh) { banh.tick = g => { g.rotation.z = st.a; }; m.clean(() => { banh.tick = cu; }); }
      const nuoc = hat(m, 30, giot), shot = { x: wx(TAM[0]) - 1, z: wz(ZB), y: 2.2, yaw: 0, dist: 11, pitch: .22 }; m.shot(shot);
      const tay = m.prop(p => { que(p, [0, 0, 0], [0, 0, -3], .1, '#a4683c'); p.ball(0, 0, 0, .2, VANG, { seg: 6 }); }, 0, -20, 0, { shadow: false }); tay.g.visible = false;            // đòn gỗ nối thúng với bánh cọn
      D.on = 1; const HB = 2.72;                                       // móc treo ở đỉnh quai thúng
      loop(m, t => {
        const dt = clamp(t - st.t, 0, .05); st.t = t; if (!D.on) return; if (!st.tay) { st.day *= Math.exp(-dt * .8); st.v += (st.want + st.day - st.v) * (1 - Math.exp(-dt * 3)); st.a += st.v * dt; }
        if (st.moc) { const a = st.a + st.lech, x = TAM[0] + cos(a) * RB, yy = TAM[1] + sin(a) * RB; D.rz = lerp(D.rz, clamp(-st.v * .16, -.3, .3) + sin(t * 2.2) * .04, min(1, dt * 4)); D.x = x; D.y = yy - .35; D.z = ZB; tay.g.visible = true; tay.g.position.set(wx(x), yy + .45, wz(ZB) - 1.05); if (st.v > .5 && t > (st.gt || 0)) { st.gt = t + .28; nuoc(wx(TAM[0] + cos(st.a * 3) * 5), 1.2 + abs(sin(t)) * 6, wz(-45.6), 2, 2); } } else tay.g.visible = false;
      });
      const ghe = i => q => { const s = i ? .52 : -.52; q.x = wx(D.x) + s * cos(D.rz); q.z = wz(D.z) + .12; q.y = .14 + D.y + .1 + s * sin(D.rz) * -1; q.yaw = i ? -.25 : .25; q.rz = D.rz; };
      G.sfx('pop'); await S.nhay(0, ghe(0), 1.5, .6); G.sfx('pop'); await S.nhay(1, ghe(1), 1.5, .6); S.anim('wave');
      // thúng trôi tới chân bánh cọn rồi móc vào
      const x0 = D.x, y0 = D.y, z0 = D.z; await go(m, .8, u => { if (!D.on) return; const e = sm(u); D.x = lerp(x0, TAM[0], e); D.z = lerp(z0, ZB, e); D.y = lerp(y0, TAM[1] - RB - .35, e) + sin(u * PI) * .25; }); st.lech = DUOI - st.a; st.moc = 1; G.sfx('correct'); nuoc(wx(TAM[0]), .5, wz(ZB) - 1, 8, 4);
      m.say(L[0]).catch(() => {}); Object.assign(shot, { x: wx(TAM[0]), y: 7.5, z: wz(-45), dist: 20, pitch: .1 });
      let len = 1; taps(m, () => { if (len === 1) { st.day = min(1.1, st.day + .45); note(NGU[st.nn++ % 8], .28, 'triangle', .22); noise(.3, 1500, .08); nuoc(wx(D.x), D.y + .4, wz(D.z) - 1.2, 4, 4); } else if (len === 2) cham(); });
      // lên tới đỉnh
      st.want = .5; const dinh = st.a + PI, goc = () => dinh - st.a; let nhac = C.now + 1; while (goc() > .85) { if (C.now > nhac) { nhac = C.now + 1.1; note(NGU[st.nn++ % 8], .35, 'sine', .15); } await m.nap(20); }
      len = 0; st.day = 0; const a0 = st.a; st.tay = 1; Object.assign(shot, { x: wx(TAM[0]) + 1.6, y: 16.4, dist: 12.5, pitch: .04 });
      // mây con trôi tới
      const may = m.prop(p => { p.ball(0, 0, 0, 1.25, W1, { seg: 14, sy: .8, flat: 1 }); for (const [x, yy, r] of [[-1.35, -.2, .85], [1.35, -.2, .9], [-.7, .65, .8], [.65, .75, .9], [-2, -.42, .5], [2.05, -.4, .5]]) p.ball(x, yy, 0, r, yy > 0 ? W1 : '#eef8ff', { seg: 10, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .48, .1, 1.18, .17, INK, { seg: 8, sy: 1.3, sz: .5 }); p.ball(s * .44, .2, 1.28, .06, W1, { seg: 4, flat: 1 }); p.ball(s * .95, -.2, 1.08, .24, HONG, { seg: 8, sy: .65, sz: .4, flat: 1 }); } for (let i = 0; i < 7; i++) { const a = PI + (i + .5) * PI / 7; p.ball(cos(a) * .24, -.16 + sin(a) * .17, 1.22, .045, INK, { seg: 4 }); } }, wx(TAM[0]) + 16, 17.2, wz(ZB) - 1, { shadow: false }), mm = { x: 16, cuoi: 0, bam: 0 };
      loop(m, t => { may.g.position.set(wx(TAM[0]) + mm.x, 17.2 + sin(t * 1.6) * .16, wz(ZB) - .8); const s = max(0, 1 - (t - mm.cuoi) / .6); may.g.scale.set(1 + sin(s * 14) * .14 * s, 1 - sin(s * 14) * .14 * s, 1); may.g.rotation.z = sin(t * 1.3) * .05 + s * sin(t * 26) * .1; });
      // mưa kẹo từ mây: sao và cánh hoa
      const sao = hat(m, 26, (p, i) => { const c = MAU[i % 6]; for (let k = 0; k < 5; k++) p.ball(cos(k * 1.257) * .15, sin(k * 1.257) * .15, 0, .12, c, { seg: 4, sz: .5, flat: 1 }); p.ball(0, 0, .04, .09, W1, { seg: 4, flat: 1 }); });
      const cham = () => { mm.cuoi = C.now; mm.bam++; note(NGU[(mm.bam * 2) % 8], .22, 'triangle', .24); note(NGU[(mm.bam * 2 + 2) % 8] * 1.5, .16, 'sine', .14); sao(wx(TAM[0]) + mm.x, 16.6, wz(ZB) + .4, 5, 3, { vy: 1.5, gr: 2.2, life: 1.7 }); };
      go(m, 2, u => { mm.x = lerp(15, 3.7, sm(u)); }).catch(() => {}); await go(m, 1.5, u => { st.a = lerp(a0, dinh, u * (2 - u)); st.v = .4 * (1 - u); });
      m.say(L[1]).catch(() => {}); note(784, .5, 'sine', .2, 1047); S.anim('wave'); await rest(1.1); len = 2; let e = C.now + 4, tu = C.now + 1; while (C.now < e && mm.bam < 6) { if (C.now > tu) { tu = C.now + .95; cham(); } await m.nap(30); } len = 0;
      // cầu vồng vẽ dần từ mây sang bên kia
      const cv = MAU.map((c, i) => { const r = m.prop(p => { const g = new p.T.RingGeometry(9.4 - i * .5, 9.92 - i * .5, 40, 1); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); }, wx(TAM[0]) - 5, 9.4, wz(ZB) - 8 + i * .02, { shadow: false }), k = r.g.children[0].geometry; r.k = k; r.n = k.index.count; k.setDrawRange(0, 0); return r; });
      Object.assign(shot, { x: wx(TAM[0]) - 1.5, y: 15.2, dist: 18, pitch: .05 }); mm.cuoi = C.now; G.sfx('win'); m.say(L[2]).catch(() => {}); S.anim('cheer'); [523, 659, 784, 1047, 1319].forEach((f, i) => rest(i * .16).then(() => note(f, .5, 'triangle', .2)).catch(() => {}));
      await go(m, 1.5, u => { cv.forEach((r, i) => r.k.setDrawRange(0, Math.floor(r.n / 2 * clamp(u * 1.3 - i * .05, 0, 1) / 6) * 6)); mm.x = lerp(3.7, 4.6, u); }); sao(wx(TAM[0]) + 1, 18, wz(ZB), 14, 5, { vy: 2, gr: 2, life: 1.8 }); await rest(1.1);
      // quay tít xuống một vòng rưỡi, tới nơi cá chép nhảy qua đầu
      st.tay = 0; st.v = .1; st.want = 2.1; len = 1; Object.assign(shot, { x: wx(TAM[0]), y: 8.2, dist: 19, pitch: .1 }); noise(1.8, 800, .13); note(1047, 1.6, 'sine', .16, 262); const cuoi = dinh + 3 * PI; while (cuoi - st.a > 1.5) await m.nap(16); len = 0; const a1 = st.a; st.tay = 1; Object.assign(shot, { y: 3, dist: 13, pitch: .2 });
      const ca = m.prop(p => { p.ball(0, 0, 0, .95, '#ff7a3d', { seg: 12, sy: .62, sz: .5, top: '#ffb14a' }); p.ball(-.1, -.2, 0, .8, '#fff0d6', { seg: 9, sy: .5, sz: .52 }); for (const s of [-1, 1]) { p.ball(-1.2, s * .3, 0, .5, RED, { seg: 6, sy: .5, sz: .2, rz: -s * .7 }); p.ball(.55, .16, s * .42, .12, INK, { seg: 6 }); p.ball(.58, .2, s * .52, .045, W1, { seg: 4, flat: 1 }); p.ball(.1, -.25, s * .5, .3, RED, { seg: 6, sy: .4, sz: .5, rx: s * .6 }); que(p, [.9, -.08, s * .1], [1.2, -.3, s * .25], .03, '#c9502a'); } p.ball(-.05, .6, 0, .45, RED, { seg: 6, sy: .5, sz: .15 }); }, wx(TAM[0]) - 5, -3, wz(-45.4), { shadow: false }); ca.g.visible = false;
      await go(m, 1.5, u => { st.a = lerp(a1, cuoi, u * (2 - u)); st.v = 1.8 * (1 - u); }); st.v = 0; G.sfx('pop'); noise(.8, 700, .24); nuoc(wx(TAM[0]) - 1.4, .4, wz(ZB) - 1.2, 10, 6); nuoc(wx(TAM[0]) + 1.4, .4, wz(ZB) - 1.2, 10, 6);
      const huong = Math.random() < .5 ? 1 : -1; ca.g.visible = true; nuoc(wx(TAM[0]) - huong * 4.4, .3, wz(-45), 6, 4); note(300, .9, 'sine', .22, 720);
      await go(m, 1.5, u => { ca.g.position.set(wx(TAM[0]) + huong * lerp(-4.4, 4.4, u), -.8 + sin(u * PI) * 5.8, wz(-45.2) + sin(u * PI) * 2.2); ca.g.rotation.set(0, huong > 0 ? 0 : PI, cos(u * PI) * 1.1); }); ca.g.visible = false; nuoc(wx(TAM[0]) + huong * 4.4, .3, wz(-45), 8, 5); noise(.4, 900, .16);
      // gỡ thúng, về bờ
      st.moc = 0; const x1 = D.x, y1 = D.y, z1 = D.z, r1 = D.rz; await go(m, .8, u => { if (!D.on) return; const k = sm(u); D.x = lerp(x1, BEN.x, k); D.y = lerp(y1, BEN.y, k); D.z = lerp(z1, BEN.z, k); D.rz = r1 * (1 - k); });
      // bánh cọn trả lại nhịp cũ, khớp hình nên không giật
      const a2 = st.a, n = Math.ceil((a2 + .4 - C.now * .32) / (PI / 3)) * PI / 3, t2 = C.now; st.tay = 1; loop(m, t => { const u = clamp((t - t2) / 1.5, 0, 1); st.a = lerp(a2, t * .32 + n, sm(u)); });
      const v = [[wx(D.x) - .2, wz(-40)], [wx(D.x) + 1.8, wz(-39.8)]]; S.anim(null); G.sfx('pop'); S.nhay(1, q => { q.x = v[1][0]; q.z = v[1][1]; q.y = .14; }, 1.3, .65).catch(() => {}); await S.nhay(0, q => { q.x = v[0][0]; q.z = v[0][1]; q.y = .14; }, 1.3, .6); await rest(.1); S.ve(...v[0], ...v[1]); S.anim('cheer'); G.sfx('star'); await rest(1.3);
    },
  });

  // =====================================================================================================
  // TRÒ 3: nhún lá sen
  const T3 = [-25.4, 60.2], SEN = [[-28.4, .3, 54.4], [-31.4, .75, 51.4], [-34.6, 1.55, 49.2], [-34.2, 1.7, 45.2], [-33, 1.7, 41.6]], NU = [-29, 42.8], K = { nen: SEN.map(() => ({ t: -9, s: 0 })), nu: 1, lac: -9 };
  const V3 = ['Con chạm để nhún cao hơn nhé!', 'Ếch con ra hát kìa!', 'Bay về bằng cánh hoa nào!'], E3 = ['Tap to bounce up high!', 'Look! Singing frogs!', 'Fly home on a petal!'].map(EN);
  const canh = (p, s, c1, c2) => p.ball(0, s * .5, 0, s * .5, c1, { seg: 8, sx: 1, sz: .3, top: c2 });
  const nhip3 = [523, 523, 587, 659, 784, 659, 587, 523, 440, 523, 587, 523];
  C.toy({
    id: 'lang3', block: 'lang', at: T3, icon: '🪷', name: 'Nhún lá sen', r: 3.6, lines: () => [...V3, ...E3],
    build(p) {
      SEN.forEach(([x, h, z], i) => {
        const X = x - T3[0], Z = z - T3[1]; que(p, [X, -.2, Z], [X, h - .1, Z], .12, '#5aa53f');
        p.part(X, h, Z, q => { q.cyl(0, -.28, 0, .35, .28, '#4fae55', { seg: 12, r2: 1.5, open: true }); tron(q, 0, 0, 1.48, i % 2 ? '#74c968' : LA, .01, 12); tron(q, 0, 0, .3, LA2, .05, 6); for (let k = 0; k < 6; k++) q.raw(nho.gan || (nho.gan = new q.T.PlaneGeometry(1, 1).rotateX(-PI / 2)), cos(k * 1.047) * .85, .03, sin(k * 1.047) * .85, 1, 1, .08, LA2, { ry: -k * 1.047, flat: 1 }); vanh(q, .02, 1.48, .06, LA2, 12); }, (g, t) => { const s = t - K.nen[i].t, e = s < 1.4 ? sin(s * 13) * Math.exp(-s * 3.2) : 0; g.position.y = h - e * .32 * K.nen[i].s + sin(t * 1.4 + i) * .025; g.rotation.x = e * .1 + sin(t * 1.1 + i) * .02; });
      });
      // nụ sen khổng lồ
      const X = NU[0] - T3[0], Z = NU[1] - T3[1]; que(p, [X, -.3, Z], [X, .7, Z], .2, '#5aa53f', 6); p.part(X, .55, Z, q => { q.ball(0, 1.05, 0, .95, '#ff8ab8', { seg: 9, sy: 1.25, top: '#ffd9e8' }); for (let i = 0; i < 5; i++) { const a = i * 1.257; q.at(cos(a) * .32, .02, sin(a) * .32, -a + PI / 2, e => e.ball(0, 1, .22, .72, i % 2 ? '#ff9ec4' : '#ffb2d2', { seg: 6, sy: 1.45, sz: .55, top: '#ffe6f0' })); q.ball(cos(a + .6) * .6, .2, sin(a + .6) * .6, .4, '#7cc65a', { seg: 4, sy: .9, sz: .6, ry: -a }); } mat(q, .3, 1.05, .93, .09); q.box(0, .8, 1, .18, .045, .05, '#a8434f'); }, (g, t) => { const s = t - K.lac, e = s < 1 ? sin(s * 22) * (1 - s) : 0; g.visible = K.nu > .02; g.scale.set(K.nu * (1 + e * .1), K.nu * (1 - e * .12), K.nu * (1 + e * .1)); g.rotation.z = sin(t * 1.2) * .05 + e * .16; });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E3 : V3, V = C.VUNG.lang, rest = waits(m), wx = x => V.x + x, wz = z => V.z + z; m.clean(() => { K.nu = 1; K.lac = -9; }); m.freeze(true); const S = haiBe(m), nuoc = hat(m, 26, giot);
      const lap = hat(m, 28, (p, i) => { const c = ['#ffe04a', '#ffb2d2', W1, '#ffd23f'][i % 4]; p.ball(0, 0, 0, .13, c, { seg: 4, flat: 1 }); }), shot = { x: wx(-27.5), z: wz(56), y: 1.8, yaw: -.25, dist: 13, pitch: .32 }; m.shot(shot); let cam = 1, nn = 0;
      loop(m, () => { if (cam) { shot.x = lerp(shot.x, S[0].on ? S[0].x + .6 : shot.x, .06); shot.z = lerp(shot.z, S[0].on ? S[0].z + .6 : shot.z, .06); } });
      const nay = (i, k = 1) => { K.nen[i].t = C.now; K.nen[i].s = k; note(NGU[nn++ % 8], .32, 'triangle', .24); noise(.12, 900, .06); nuoc(wx(SEN[i][0]), .3, wz(SEN[i][2]) + 1.2, 4, 3); };
      const tren = (i, k = 0) => q => { const n = K.nen[i], s = C.now - n.t, e = s < 1.4 ? sin(s * 13) * Math.exp(-s * 3.2) : 0; q.x = wx(SEN[i][0]) + k * .5; q.z = wz(SEN[i][2]) + k * .15; q.y = .14 + SEN[i][1] - e * .32 * n.s; };
      // ếch con ngoi lên cạnh lá, đậu mép lá hát theo
      const mauE = G.shuffle(['#7ed957', '#5fd0b5', '#ffcf4a', '#ff9f6b', '#8fb8ff']), ech = SEN.map(([x, h, z], i) => { const r = m.prop(p => { p.ball(0, .3, 0, .36, mauE[i], { seg: 9, sy: .85, top: W1 }); p.ball(0, .24, .16, .27, '#fff6d8', { seg: 8, sy: .8 }); p.ball(0, .6, .05, .33, mauE[i], { seg: 9, sy: .75 }); for (const s of [-1, 1]) { p.ball(s * .19, .84, .1, .14, mauE[i], { seg: 7 }); p.ball(s * .19, .87, .2, .085, W1, { seg: 6 }); p.ball(s * .19, .87, .265, .05, INK, { seg: 5 }); p.ball(s * .36, .1, .12, .17, mauE[i], { seg: 6, sy: .6, sz: 1.4 }); p.ball(s * .24, .55, .3, .07, '#ff9fb2', { seg: 5, sz: .4 }); } }, 0, -20, 0, { shadow: false }); r.part = null; const mo = m.prop(p => p.ball(0, 0, 0, .13, '#a8434f', { seg: 7, sz: .5 }), 0, -20, 0, { shadow: false }); r.g.add(mo.g); mo.g.position.set(0, .56, .34); r.mo = mo.g; r.t = 1e9; r.i = i; r.hat = -9; r.nhay = 0; r.X = wx(x) + (i % 2 ? -1 : 1) * .95; r.Z = wz(z) - .75; r.Y = .14 + h; r.g.scale.setScalar(1.05); return r; });
      const ca = i => { const r = ech[i]; r.hat = C.now; note([262, 294, 330, 392, 440][i], .16, 'square', .1, [196, 220, 262, 294, 330][i]); };
      loop(m, t => { for (const r of ech) { const s = t - r.t; r.g.visible = s >= 0; if (s < 0) continue; const u = min(1, s / .6), h = max(0, sin(clamp((t - r.hat) / .4, 0, 1) * PI)), n = K.nen[r.i], e = t - n.t < 1.4 ? sin((t - n.t) * 13) * Math.exp(-(t - n.t) * 3.2) : 0; r.g.position.set(r.X + (1 - u) * (r.i % 2 ? -1.6 : 1.6), lerp(-.6, r.Y, u) + sin(u * PI) * 1.5 - e * .28 * n.s * (u >= 1 ? 1 : 0) + abs(sin(t * 5.2 + r.i)) * r.nhay + h * .15, r.Z); r.g.rotation.y = sin(t * 1.3 + r.i) * .25; r.g.scale.y = 1.05 + h * .22; r.mo.scale.set(.6 + h, .35 + h * 1.6, 1); } });
      // nhảy từ lá này sang lá kia; chạm là nhún thêm một cái cao
      let muon = 0; taps(m, () => { muon = min(2, muon + 1); }); const bat = async (i, cao, s) => { nay(i, cao / 1.6); C.player.anim = 'cheer'; await S.nhay(0, tren(i, .4), cao, s); C.player.anim = 'hold'; };
      m.say(L[0]).catch(() => {}); C.player.anim = 'cheer'; G.sfx('pop'); await S.nhay(0, tren(0, .4), 2, .75); nay(0, 1);
      for (let i = 0; i < SEN.length; i++) {
        if (i) { C.player.anim = C.pal.anim = 'cheer'; nay(i - 1, 1); S.nhay(0, tren(i, .4), 1.7, .72).catch(() => {}); await rest(.18); } else C.pal.anim = 'cheer';
        const p2 = i ? S.nhay(1, tren(i - 1, -.4), 1.6, .7) : null; if (p2) p2.then(() => nay(i - 1, .7)).catch(() => {}); await rest(.56); if (i) nay(i, 1);
        ech[i].t = C.now + .1; nuoc(ech[i].X, .3, ech[i].Z, 6, 3); await rest(.4); ca(i); if (i === 1) m.say(L[1]).catch(() => {});
        // nhún tại chỗ: tự nhún một cái, chạm thì nhún cao hơn
        const n = 1 + (muon > 0 ? 1 : 0); for (let k = 0; k < n; k++) { const cao = muon ? 3.4 : 1.7; muon = max(0, muon - 1); await bat(i, cao, cao > 2 ? .95 : .7); nay(i, cao / 2); for (let j = 0; j <= i; j++) rest(j * .09).then(() => ca(j)).catch(() => {}); }
      }
      // lên nụ sen: nụ rung, rồi nở bung
      const dy = { h: 2.75, x: wx(NU[0]), z: wz(NU[1]), r: 0 }, ngoi = i => q => { const a = dy.r + (i ? PI : 0); q.x = dy.x + cos(a) * .5; q.z = dy.z + sin(a) * .5; q.y = dy.h; q.yaw = dy.r * .5 * 0 + (i ? .2 : -.2); };
      nay(4, 1); C.player.anim = 'cheer'; S.nhay(0, ngoi(0), 2.2, .8).then(() => { K.lac = C.now; G.sfx('pop'); }).catch(() => {}); await rest(.35); S.nhay(1, tren(4, -.3), 1.6, .6).catch(() => {}); await rest(.7); nay(4, .8); await S.nhay(1, ngoi(1), 2.2, .8); K.lac = C.now; G.sfx('pop'); cam = 0; Object.assign(shot, { x: dy.x, z: dy.z + 1, y: 3.4, yaw: -.15, dist: 12.5, pitch: .22 }); await rest(.55); K.lac = C.now; note(330, .5, 'sine', .2, 660); await rest(.5);
      const hoa = [0, 1].flatMap(v => Array.from({ length: v ? 6 : 8 }, (_, i) => { const r = m.prop(p => canh(p, v ? 1.9 : 2.5, v ? '#ffb2d2' : '#ff8ab8', '#fff0f6'), 0, -20, 0, { shadow: false }); r.v = v; r.a = i * 2 * PI / (v ? 6 : 8) + v * .4; r.g.rotation.order = 'YXZ'; return r; })), nhuy = m.prop(p => { p.cyl(0, 0, 0, .5, .5, '#cfe86a', { seg: 12, r2: .85 }); p.disc(0, 0, .83, '#ffe26a', .52, { seg: 12 }); for (let i = 0; i < 10; i++) p.ball(cos(i * .628) * .98, .48, sin(i * .628) * .98, .11, '#ffc928', { seg: 5 }); }, dy.x, -20, dy.z, { shadow: false }), cuong = m.prop(p => que(p, [0, 0, 0], [0, 1, 0], .26, '#5aa53f', 7), dy.x, 0, dy.z, { shadow: false }); cuong.g.visible = false;
      const N = { no: 0, on: 0, ng: 0, bay: 0 }; loop(m, t => { if (!N.on) return; const h = dy.h - .55, gx = dy.x, gz = dy.z; nhuy.g.position.set(gx, h, gz); cuong.g.visible = true; cuong.g.position.set(wx(NU[0]), 0, wz(NU[1])); const dx = gx - wx(NU[0]), dz = gz - wz(NU[1]), len = hyp(dx, h, dz); cuong.g.scale.y = len; cuong.g.rotation.set(Math.atan2(dz, h), 0, -Math.asin(dx / len)); for (const r of hoa) { if (r.dung) continue; const a = r.a + dy.r, k = r.v ? .55 : .8; r.g.position.set(gx + cos(a) * k, h + .1, gz + sin(a) * k); r.g.rotation.set(N.no * (r.v ? .75 : 1.2) + sin(t * 2 + r.a) * .04, PI / 2 - a, 0); r.g.scale.setScalar(.35 + N.no * .65); } });
      K.nu = 0; N.on = 1; G.sfx('win'); lap(dy.x, 3, dy.z, 20, 6, { gr: 3, life: 1.4 }); [523, 659, 784, 1047].forEach((f, i) => note(f, .9 + i * .1, 'triangle', .14)); S.anim('cheer'); await go(m, .9, u => { N.no = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; });
      // bông sen vươn cao, xoay tròn, cả dàn ếch đồng ca
      ech.forEach(r => { r.nhay = .45; }); Object.assign(shot, { x: dy.x - 1, z: dy.z + 2, y: 4.6, dist: 16, pitch: .2, yaw: -.2 }); let k = 0, luc = C.now; const h0 = dy.h; await go(m, 4.4, u => { if (!N.on) return; dy.h = h0 + sm(u * 1.6) * 2.7; dy.r = sm(u) * 2 * PI; if (C.now >= luc && k < 12) { luc += .35; const f = nhip3[k++]; note(f, .3, 'triangle', .24); ca(k % 5); if (k % 3 === 0) lap(dy.x, dy.h + 1, dy.z, 4, 3, { gr: 2 }); } });
      // cuống cong như cái nỏ, bật hai bé về bờ; mỗi bé một cánh hoa làm dù
      const h1 = dy.h, bx = dy.x, bz = dy.z; note(196, .8, 'sine', .22, 130); await go(m, .9, u => { if (!N.on) return; const e = sm(u); dy.z = bz - e * 2.1; dy.h = h1 - e * 1.5; }); await rest(.15);
      const bo = [[-28.6, 60.8], [-26.4, 61.2]].map(([x, z]) => [wx(x), wz(z)]), du = [hoa[0], hoa[4]]; m.say(L[2]).catch(() => {}); G.sfx('star'); noise(.5, 1200, .16); note(262, .6, 'triangle', .22, 1047); du.forEach(r => { r.dung = 1; }); N.bay = C.now; const tu = S.map(s => ({ x: s.x, y: s.y, z: s.z })); S.anim('hold');
      go(m, .8, u => { dy.h = h1 - 1.5 * (1 - sm(u * 3)) + sin(u * 20) * .3 * (1 - u); dy.z = bz - 2.1 * (1 - sm(u * 3)) + sin(u * 18) * .5 * (1 - u); }).catch(() => {});
      const LAU = 4.6; S.forEach((s, i) => { s.theo = (q, t) => { const u = clamp((t - N.bay) / (LAU + i * .35), 0, 1), e = u < .22 ? u / .22 * .4 : .4 + (u - .22) / .78 * .6, a = tu[i], b = bo[i], lac = sin(t * 2.3 + i * 2) * (u > .2 && u < .95 ? 1 : 0); q.x = lerp(a.x, b[0], e) + lac * .5 * (1 - u); q.z = lerp(a.z, b[1], e); const dinh = 9.5; q.y = u < .22 ? lerp(a.y, dinh, sin(u / .22 * PI / 2)) : lerp(dinh, .14, (u - .22) / .78); q.yaw = 0; q.rx = 0; q.rz = lac * .16; const g = du[i].g; g.position.set(q.x - sin(q.rz) * 2.5, q.y + 2.75, q.z - 1.2); g.rotation.set(PI / 2 - .12, 0, q.rz * .8); g.scale.setScalar(1.05); }; });
      Object.assign(shot, { yaw: -.12, dist: 15, pitch: .24 }); while (C.now - N.bay < LAU + .4) { shot.x = (S[0].x + S[1].x) / 2; shot.z = (S[0].z + S[1].z) / 2; shot.y = max(2, S[0].y + .8); if (Math.random() < .12) lap(S[0].x, S[0].y + 2.6, S[0].z, 1, 1.5, { gr: 1 }); await m.nap(16); }
      G.sfx('pop'); S.ve(...bo[0], ...bo[1]); S.anim('cheer'); du.forEach((r, i) => { const p0 = r.g.position.clone(); go(m, 1.1, u => { r.g.position.set(p0.x + (i ? 1 : -1) * u * 1.5, lerp(p0.y, .3, u * u), p0.z - u * 1.2); r.g.rotation.y = u * 2; r.g.scale.setScalar(max(.01, 1.05 * (1 - u * .8))); }).catch(() => {}); }); [0, 1, 2, 3, 4].forEach(i => rest(i * .12).then(() => ca(i)).catch(() => {})); await rest(1.4);
    },
  });
})();


// ===== Trò trong phố: sách nổi khổng lồ ở Thư Viện. Trang sách lật ra, cảnh giấy bật dậy, hai bé nhỏ lại rồi nhảy vào truyện =====
// Ba truyện tự nghĩ, chơi lần lượt: rùa lướt sóng gặp cá voi, tàu thắp sao gọi trăng dậy, khủng long cổ dài làm cầu trượt. Chạm màn hình là truyện đáp lại.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, CREAM = '#fffaf0', LINE = '#e6d3a8';
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mixN = (a, b, k) => a + (b - a) * k, smooth = u => u * u * (3 - 2 * u);
  const back = u => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;                                        // bật lên quá một chút rồi đứng yên
  const even = e => e < .5 ? Math.sqrt(e / 2) : 1 - Math.sqrt(Math.max(0, 1 - e) / 2);                   // m.tween cho nhịp nhanh dần chậm dần, đổi lại thành đều
  const PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  const note = (f, d, k, v, to) => { if (G.BK && G.BK.note) G.BK.note(f, d, k, v, to); }, noise = (d, f, v) => { if (G.BK && G.BK.noise) G.BK.noise(d, f, v); };

  // ---------- giấy cắt: hình phẳng có viền kem, chân ở y = 0
  const sang = (p, f) => { const a = p.N.length; f(); for (let i = a; i < p.N.length; i += 3) { p.N[i] = 0; p.N[i + 1] = .8; p.N[i + 2] = .6; } return p; };       // giấy đứng vẫn sáng như giấy nằm
  const smile = (p, x, y, z, r, k, c, ry = 0) => p.raw(new window.THREE.TorusGeometry(r, k, 5, 10, PI), x, y, z, 1, 1, 1, c, { rz: PI, ry, flat: 1 });
  const paper = (p, pts, x, y, z, color, o = {}) => sang(p, () => paper0(p, pts, x, y, z, color, o)), paper0 = (p, pts, x, y, z, color, o = {}) => {
    const T = window.THREE, n = pts.length, area = pts.reduce((s, a, i) => { const b = pts[(i + 1) % n]; return s + a[0] * b[1] - b[0] * a[1]; }, 0), k = area > 0 ? 1 : -1, e = o.e == null ? .09 : o.e;
    const geo = (q, d) => new T.ExtrudeGeometry(new T.Shape(q.map(a => new T.Vector2(a[0], a[1]))), { depth: d, bevelEnabled: false });
    if (e) {
      const nor = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l * k, -dx / l * k]; };
      const out = pts.map((a, i) => { const u = nor(pts[(i + n - 1) % n], a), v = nor(a, pts[(i + 1) % n]), l = Math.hypot(u[0] + v[0], u[1] + v[1]) || 1; return [a[0] + (u[0] + v[0]) / l * e, Math.max(o.free ? -99 : 0, a[1] + (u[1] + v[1]) / l * e)]; });
      p.raw(geo(out, .05), x, y, z - .05, 1, 1, 1, CREAM, { flat: 1 });
    }
    return p.raw(geo(pts, .06), x, y, z, 1, 1, 1, color, o);
  };
  const arc = (rx, ry, a0 = 0, a1 = PI, n = 22, cx = 0, cy = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + cos(a) * rx, cy + sin(a) * ry]; });
  const star = (r, q = .5) => Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * q : r; return [cos(a) * k, sin(a) * k]; });
  const cloud = (p, x, y, z, s, c = '#ffffff') => paper(p, [[-1.1, 0], [1.1, 0], ...arc(.42, .42, -.9, 1.7, 6, .85, .4), ...arc(.62, .6, .5, 2.7, 8, .05, .62), ...arc(.42, .4, 1.4, 4, 6, -.82, .38)].map(a => [a[0] * s, a[1] * s]), x, y, z, c, { free: 1, e: .07 });
  const wave = (w, h, n, ph = 0) => { const a = [[-w / 2, 0], [w / 2, 0]], N = n * 8; for (let i = N; i >= 0; i--) a.push([-w / 2 + w * i / N, h * (.62 + .38 * sin(i / 8 * 2 * PI + ph))]); return a; };
  const heart = s => Array.from({ length: 21 }, (_, i) => { const a = i / 21 * 2 * PI; return [s * sin(a) ** 3, s * (.81 * cos(a) - .31 * cos(2 * a) - .12 * cos(3 * a) - .06 * cos(4 * a))]; });

  // ---------- ba truyện. S: sân khấu; toạ độ tính từ giữa hai trang, y = 0 là mặt giấy, trang rộng ±4.7, sâu ±2.8
  const STORY = {
    // ===== Rùa lướt sóng
    sea: { icon: '🐢', page: '#58c3ea', foam: '#8edcf5', cover: '#2b8c98', bits: ['#ffffff', '#bff0ff', '#7fd8f5', '#fff3a8'],
      vi: ['Con chạm vào màn hình, rùa nhảy sóng đó!', 'Bạn cá voi phun nước nâng mình lên kìa!'], en: ['Tap! The turtle jumps!', 'Wow! Hello, whale!'],
      build(S) {
        S.pop(p => { paper(p, arc(4.55, 4.5), 0, 0, 0, '#a9e6ff', { top: '#e9faff' }); paper(p, arc(1, 1, 0, 2 * PI, 22, 0, 0).slice(0, -1), -2.6, 2.35, .1, '#ffd54a', { free: 1 }); }, 0, 0, -2.6, .1);
        const c1 = S.pop(p => cloud(p, 0, 0, 0, .85), -.9, 3.1, -2.3, .5), c2 = S.pop(p => cloud(p, 0, 0, 0, .7), 2.3, 2.3, -2.3, .55);
        S.pop(p => { paper(p, arc(1.15, .8), 0, 0, 0, '#ffe09a'); p.cyl(.1, .5, .02, .11, 1.5, '#b98350', { seg: 7, r2: .08 }); for (let i = 0; i < 5; i++) p.ball(.1 + cos(i * 1.257) * .45, 2, .04 + sin(i * 1.257) * .3, .52, i % 2 ? '#6cc95a' : '#4fb35a', { seg: 7, sy: .2, sz: .4, ry: -i * 1.257, rz: -.25 }); p.ball(0, 1.86, .2, .12, '#8a5a34', { seg: 6 }); }, 3.1, 0, -2.2, .35);
        const W = [[-1.9, .75, 4, '#3fb0df', .3], [1.95, .42, 6, '#46b8e6', .5], [2.45, .34, 5, '#79d3f2', .6]].map(([z, h, n, c, d], i) => S.pop(p => paper(p, wave(8.7, h, n, i), 0, 0, 0, c, { top: i === 2 ? '#c8f2ff' : '#9fe3f8', e: .07 }), 0, 0, z, d));
        const whale = S.add(p => {
          p.ball(0, .55, 0, 1.25, '#5b7fe0', { seg: 18, sy: .8, sz: .85 }); p.ball(0, .28, .28, 1.1, '#e8f1ff', { seg: 16, sy: .62, sz: .78 });
          for (const s of [-1, 1]) { p.ball(s * .66, .82, .76, .13, '#2b2140', { seg: 9 }); p.ball(s * .63, .87, .87, .045, '#ffffff', { seg: 6 }); p.ball(s * .88, .56, .66, .15, '#ff9fb2', { seg: 8, sz: .5 }); p.ball(s * 1.3, .3, .1, .5, '#4a6bd0', { seg: 9, sy: .3, sz: .6, rz: -s * .5 }); }
          p.at(0, .36, 1.08, 0, q => q.raw(new window.THREE.TorusGeometry(.32, .045, 5, 12, PI), 0, .1, 0, 1, 1, 1, '#33458f', { rz: PI, flat: 1 })); p.ball(0, 1.55, -.1, .2, '#33458f', { seg: 8, sy: .25 });
        }, 0, -1.7, -.75); whale.visible = false;
        const jet = S.add(p => { for (let i = 0; i < 7; i++) { const a = i * .9; p.cyl(cos(a) * .22, 0, sin(a) * .22, .2, 1, i % 2 ? '#dff7ff' : '#9fe2fa', { seg: 7, flat: 1 }); } }, 0, 1.2, -.85), froth = S.add(p => { for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .25 + (i % 4) * .22; p.ball(cos(a) * r, (i % 3) * .1, sin(a) * r, .3, i % 2 ? '#ffffff' : '#d5f4ff', { seg: 8 }); } }, 0, 1.2, -.85); jet.visible = froth.visible = false;
        const T0 = S.add(p => {
          p.ball(0, .3, 0, .98, '#3fae63', { seg: 16, sy: .62, sz: 1.22 }); p.ball(0, .2, 0, 1.06, '#f3d48a', { seg: 16, sy: .26, sz: 1.24 });
          for (const [x, z, r] of [[.5, .5, .22], [-.5, .5, .22], [.62, -.25, .24], [-.62, -.25, .24], [.3, -.85, .2], [-.3, -.85, .2]]) p.ball(x, .3 + .6 * Math.sqrt(Math.max(0, 1 - x * x - z * z / 1.5)), z, r, '#8fdc7a', { seg: 7, sy: .35 });
          p.ball(0, .5, 1.62, .46, '#9be07f', { seg: 13 }); p.cyl(0, .1, 1.05, .24, .6, '#9be07f', { seg: 8, rx: .95 });
          for (const s of [-1, 1]) { p.ball(s * .24, .66, 1.98, .09, '#2b2140', { seg: 8 }); p.ball(s * .22, .7, 2.05, .03, '#ffffff', { seg: 5 }); p.ball(s * .36, .46, 1.88, .1, '#ff9fb2', { seg: 7, sz: .5 }); }
          smile(p, 0, .47, 2.04, .13, .025, '#b0564f'); p.ball(0, .22, -1.35, .16, '#9be07f', { seg: 7, sz: 1.5 });
          for (const s of [-1, 1]) for (const e of [1, -1]) p.part(s * .85, .16, e * .75, q => q.ball(s * .42, 0, 0, .5, '#9be07f', { seg: 9, sy: .22, sz: .55, ry: s * e * .4 }), (g, t) => { g.rotation.z = s * sin(t * 6 + (e > 0 ? 0 : 1.6)) * .4; });
        }, -3, 0, 0, { s: .92 });
        let a = -PI / 2, sp = 1, hop = 0, free = null, wet = 0;
        const at = q => { const x = 2.9 * sin(q), z = -.42 * sin(2 * q), dx = 2.9 * cos(q), dz = -.84 * cos(2 * q); return [x, 0, z, Math.atan2(dx, dz)]; };
        S.ride(T0, [[0, .86, .38], [0, .8, -.5]]);
        S.tick = (t, dt) => {
          W.forEach((g, i) => { g.position.x = S.x(sin(t * 1.3 + i * 1.7) * .16); }); c1.position.x = S.x(-.9 + sin(t * .5) * .3); c2.position.x = S.x(2.3 - sin(t * .4) * .25);
          const calm = free ? 0 : 1; if (calm) a += dt * sp * 1.05; if (hop > 0) { hop = Math.max(0, hop - dt * 1.5); if (!hop) { splash(T0, 8); noise(.35, 1500, .12); } }
          const q = free || at(a), y = q[1] + sin(t * 3.2) * .06 + sin((1 - hop) * PI) * (hop ? 1.25 : 0), roll = calm * sin(t * 2.1) * .07;
          T0.position.set(S.x(q[0]), S.y(y), S.z(q[2])); T0.rotation.set(0, 0, 0); T0.rotation.order = 'YXZ'; T0.rotation.y = q[3]; T0.rotation.x = hop ? (hop - .5) * -.9 : sin(t * 3.2 + 1) * .06; T0.rotation.z = roll;
          if (calm && !hop && (wet += dt) > .28) { wet = 0; S.bits(q[0] - sin(q[3]) * 1.3, .25, q[2] - cos(q[3]) * 1.3, 1, .9); }
          if (jet.visible) { jet.rotation.y = t * 5; froth.rotation.y = -t * 3; froth.scale.setScalar(1 + sin(t * 9) * .06); if (Math.random() < dt * 14) S.bits((Math.random() - .5) * 1.6, S.top, -.85, 1, 1.6); }
        };
        const splash = (g, n) => S.bits(g.position.x - S.x(0), .3, g.position.z - S.z(0), n, 2.2);
        S.tap = k => { if (free) { S.bits(0, S.top || 1.5, .2, 6, 3); return; } if (hop) return; hop = 1; note(PENTA[k % 8], .3, 'triangle', .22, PENTA[k % 8] * 1.5); splash(T0, 5); };
        return async say => {
          const b0 = Math.floor(Math.random() * 2); S.bg(say(0)); await S.tween(4600, () => { }); if (!hop) S.tap(b0); await S.tween(4300, () => { }); if (!hop) S.tap(b0 + 2); await S.tween(1100, () => { });
          // cá voi nhô lên, đỡ rùa lên lưng rồi phun nước nâng cả nhà lên cao
          const q0 = [T0.position.x - S.x(0), 0, T0.position.z - S.z(0), at(a)[3]], turn = (q0[3] % (2 * PI) + 3 * PI) % (2 * PI) - PI; free = q0.slice(); hop = 0; whale.visible = true; noise(.8, 500, .16); note(196, .9, 'sine', .25, 330);
          await S.tween(1300, u => { free = [mixN(q0[0], 0, u), 0, mixN(q0[2], 1.15, sin(u * PI / 2)), mixN(turn, .25, u)]; whale.position.y = S.y(-1.7 + 1.7 * u); if (Math.random() < .3) S.bits((Math.random() - .5) * 2.4, .1, .2, 1, 1.6); });
          G.sfx('pop'); await S.tween(750, u => { free = [0, 1.3 * u + sin(u * PI) * .9, mixN(1.15, -.85, u), .25]; });
          jet.visible = froth.visible = true; noise(1.6, 1800, .2); S.bg(say(1)); const n = 1 + Math.floor(Math.random() * 2);
          const lift = h => { jet.scale.set(1, Math.max(.05, h), 1); froth.position.y = S.y(1.3 + h); S.top = 1.5 + h; };
          await S.tween(1300, u => { lift(1.35 * u); free = [0, 1.45 + 1.35 * u, -.85, .25]; }); [0, 2, 4, 5].forEach((k, i) => setTimeout(() => S.on && note(PENTA[k], .3, 'triangle', .2), i * 130));
          await S.tween(2600, u => { const h = 1.35 + sin(even(u) * PI * 4) * .22; lift(h); free = [0, 1.45 + h, -.85, .25 + 2 * PI * n * u]; });
          await S.tween(1100, u => { lift(1.35 * (1 - u)); free = [0, mixN(2.8, .05, u) + sin(u * PI) * .5, mixN(-.85, 1.2, u), .25 + .5 * u]; whale.position.y = S.y(-.25 * u); if (u > .9) jet.visible = froth.visible = false; });
          jet.visible = froth.visible = false; splash(T0, 12); noise(.5, 1200, .2); G.sfx('star'); await S.tween(500, () => { });
        };
      } },

    // ===== Tàu thắp sao
    sky: { icon: '🚀', page: '#4a4fa8', foam: '#6a70cf', cover: '#6b5bd2', bits: ['#ffe066', '#ffffff', '#ff9fd0', '#8fe3ff'],
      vi: ['Con chạm vào màn hình, tàu lộn vòng đó!', 'Sao sáng hết rồi! Bạn trăng dậy kìa!'], en: ['Tap! The rocket spins!', 'Good morning, Moon!'],
      build(S) {
        S.pop(p => { paper(p, arc(4.6, 4.9), 0, 0, 0, '#5a62c4', { top: '#2c2f74' }); for (let i = 0; i < 26; i++) { const x = ((i * 47) % 83 / 83 - .5) * 8, y = .5 + (i * 29) % 37 / 37 * 4; if ((x / 4.4) ** 2 + (y / 4.7) ** 2 < .92) p.ball(x, y, .09, .035 + (i % 3) * .015, '#fff6cf', { seg: 5, flat: 1 }); } }, 0, 0, -2.6, .1);
        const moon = S.pop(p => { sang(p, () => p.cyl(0, 0, 0, .95, .16, '#ffe9a3', { seg: 28, rx: PI / 2, flat: 1 })); p.ring(0, 0, .1, .95, .07, CREAM, { seg: 28, flat: 1 }); for (const [x, y, r] of [[.5, .5, .15], [-.55, .42, .11], [.62, -.3, .1]]) p.cyl(x, y, .1, r, .1, '#f5d277', { seg: 12, rx: PI / 2, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .55, -.12, .17, .13, '#ffb0a0', { seg: 8, sz: .3 }); }, 2.55, 2.75, -2.3, .5);
        const tor = (p, x, y, r, rz, c = '#6a4a2a') => p.raw(new window.THREE.TorusGeometry(r, .035, 5, 10, PI), x, y, .2, 1, 1, 1, c, { rz, flat: 1 });
        const zz = S.pop(p => { for (const s of [-1, 1]) tor(p, s * .32, .1, .14, PI); p.ball(0, -.28, .2, .07, '#6a4a2a', { seg: 7, sz: .4 }); }, 2.55, 2.75, -2.3, .5), wake = S.add(p => { for (const s of [-1, 1]) { p.ball(s * .32, .08, .2, .13, '#3a2a55', { seg: 9, sz: .5 }); p.ball(s * .32 + .04, .13, .27, .045, '#ffffff', { seg: 5 }); } tor(p, 0, -.2, .28, PI); }, 2.55, 2.75, -2.3); wake.visible = false;
        S.pop(p => { p.ball(0, .75, 0, .62, '#ff9f6b', { seg: 15 }); p.ball(0, .92, 0, .56, '#ffc48f', { seg: 13, sy: .5 }); p.ring(0, .75, 0, .95, .09, '#ffe3a0', { rx: PI / 2 - .35, seg: 22 }); p.cyl(0, 0, 0, .07, .2, CREAM, { seg: 6 }); }, -3.7, 0, 1.6, .7);
        S.pop(p => { paper(p, [[-4.3, 0], [4.3, 0], [4.3, .3], [3.2, .62], [2.2, .42], [1, .75], [-.4, .5], [-1.8, .85], [-3.2, .5], [-4.3, .55]], 0, 0, 0, '#8a7be0', { top: '#b9adff', e: .07 }); }, 0, 0, -1.75, .3);
        S.pop(p => { p.ball(0, 0, 0, .8, '#a79be8', { seg: 14, sy: .4 }); p.ring(0, .3, 0, .4, .08, '#8a7be0', { rx: PI / 2, seg: 14 }); }, 3.3, 0, 1.55, .75);
        const pal = S.add(p => { p.ball(0, .5, 0, .42, '#7fe0a8', { seg: 13, sy: 1.1 }); p.ball(0, .4, .22, .27, '#d8ffe6', { seg: 9, sy: 1, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .15, .72, .36, .085, '#2b2140', { seg: 8 }); p.ball(s * .27, .6, .34, .06, '#ff9fb2', { seg: 6, sz: .5 }); p.cyl(s * .16, .85, 0, .03, .35, '#5cc48a', { seg: 5, rz: -s * .3 }); p.ball(s * .27, 1.22, 0, .1, '#ffe066', { seg: 7 }); p.part(s * .38, .55, 0, q => q.ball(s * .12, .16, 0, .09, '#7fe0a8', { seg: 7, sy: 2.4, rz: -s * .5 }), (g, t) => { g.rotation.z = s * sin(t * 9) * .5; }); } smile(p, 0, .57, .42, .1, .022, '#2f7a55'); }, 3.3, -1.2, 1.55); pal.visible = false;
        const P5 = [[-3.05, 2.35], [-1.95, 3.45], [-.5, 2.5], [.85, 3.75], [1.35, 1.75]], dim = P5.map(([x, y], i) => S.pop(p => paper(p, star(.36), 0, 0, 0, '#7f86d8', { free: 1, e: .06 }), x, y, -2.1, .4 + i * .05)), lit = P5.map(([x, y]) => { const g = S.add(p => { paper(p, star(.46), 0, 0, 0, '#ffd83d', { free: 1, e: .08, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .1, .04, .09, .04, '#6a4a2a', { seg: 6 }); }, x, y, -2); g.visible = false; g._u = 0; return g; });
        const R = S.add(p => {
          p.ball(0, 0, 0, .55, '#ff6b57', { seg: 16, sy: .8, sz: 2.5 }); p.ball(0, -.06, 0, .57, '#fffaf0', { seg: 16, sy: .72, sz: 2.2 }); p.ball(0, .02, 1.12, .3, '#ffd23f', { seg: 12, sz: 1.1 });
          for (const z of [.36, -.44]) { p.ring(0, .38, z, .34, .075, '#4db8f0', { rx: PI / 2, seg: 16 }); p.cyl(0, .33, z, .32, .06, '#35407f', { seg: 14 }); }
          for (const s of [-1, 1]) { p.box(s * .62, -.12, -.85, .62, .1, .6, '#4db8f0', { ry: s * .45 }); p.ball(s * .56, -.02, .55, .11, '#8fe3ff', { seg: 8 }); } p.box(0, .3, -1.05, .1, .55, .5, '#4db8f0', { rx: -.35 }); p.cyl(0, -.02, -1.25, .3, .3, '#8d99ad', { seg: 12, rx: -PI / 2, r2: .22 });
          p.part(0, -.02, -1.5, q => { q.cone(0, 0, 0, .27, .95, '#ff9f43', { seg: 9, rx: -PI / 2, flat: 1 }); q.cone(0, 0, .02, .16, .6, '#fff3a8', { seg: 8, rx: -PI / 2, flat: 1 }); }, (g, t) => { g.scale.set(1, 1, .8 + sin(t * 31) * .25); });
        }, -3, 1, .2, { s: .95 });
        S.ride(R, [[0, .42, .36], [0, .42, -.44]]);
        let a = -PI / 2, loop = 0, dir = 1, big = 0, n = 0, puff = 0; const at = q => new window.THREE.Vector3(2.95 * sin(q), 1.75 + .75 * sin(2 * q), .35 - .45 * sin(2 * q)), v = new window.THREE.Vector3();
        const light = i => { if (lit[i]._on) return; lit[i]._on = true; lit[i].visible = true; dim[i]._hide = true; dim[i].visible = false; note(PENTA[n++ % 8], .5, 'triangle', .24); G.sfx('pop'); S.bits(P5[i][0], P5[i][1], -1.8, 6, 1.8); };
        S.tick = (t, dt) => {
          if (!big) a += dt * 1.05; if (loop > 0) loop = Math.max(0, loop - dt * 1.05); const q = at(a), d = at(a + .05).sub(at(a - .05)).normalize(), y = Math.atan2(d.x, d.z) * 1; q.y += sin(t * 2.6) * .05;
          const th = smooth(1 - loop) * 2 * PI; R.rotation.order = 'YXZ';                                                        // lộn một vòng tròn đứng
          if (loop > 0) { const rr = .8; q.y += rr * (1 - cos(th)) * .9; q.x += Math.sign(d.x) * rr * sin(th); }
          R.position.set(S.x(q.x), S.y(q.y), S.z(q.z)); R.rotation.set(-Math.asin(clamp(d.y, -.5, .5)) * .8 - (loop > 0 ? th : 0), y, sin(t * 1.7) * .08);
          if ((puff += dt) > .16) { puff = 0; v.set(0, 0, -1.7).applyQuaternion(R.quaternion); S.bits(q.x + v.x, q.y + v.y, q.z + v.z, 1, .4); }
          if (S.riding) P5.forEach(([x, yy], i) => { if (Math.abs(q.x - x) < .3 && (i % 2 ? dir < 0 || a > PI * 2.4 : true)) light(i); }); dir = Math.sign(d.x);
          lit.forEach((g, i) => { if (!g.visible) return; g._u = Math.min(1, g._u + dt * 2.6); g.scale.setScalar(Math.max(.01, back(g._u)) * (1 + sin(t * 4 + i) * .07) * S.k); g.rotation.z = sin(t * 2 + i) * .15; });
          if (wake.visible) { const k = 1 + sin(t * 5) * .04; moon.scale.setScalar(k * S.k); wake.scale.setScalar(k * S.k); }
          if (pal.visible) pal.position.y = S.y(S.rise + Math.abs(sin(t * 5)) * .18 * S.rise * 3);
        };
        S.rise = 0;
        S.tap = k => { if (loop) return; loop = 1; note(PENTA[k % 8], .5, 'triangle', .22, PENTA[k % 8] * 2); };
        return async say => {
          const r = Math.random() * 1200; S.bg(say(0)); await S.tween(3600 + r, () => { }); if (!loop) S.tap(1); await S.tween(4200 - r, () => { }); for (let i = 0; i < 5; i++) if (!lit[i]._on) { light(i); await S.tween(260, () => { }); }
          zz._hide = true; zz.visible = false; wake.visible = true; pal.visible = true; G.sfx('win'); S.bits(2.55, 2.75, -1.8, 10, 2.6); S.bg(say(1)); if (!loop) S.tap(3);
          await S.tween(900, u => { pal.position.y = S.y(-1.2 + 1.32 * back(u)); S.rise = .12; });
          await S.tween(3400, u => { const k = Math.floor(even(u) * 6); if (k !== S.fw) { S.fw = k; const c = Math.floor(Math.random() * 5); S.bits(P5[c][0], P5[c][1] + .3, -1.6, 7, 2.8); note(PENTA[2 + k % 6], .25, 'sine', .16); } });
          big = 1; const a0 = a, a1 = Math.ceil((a0 + .6) / PI) * PI; await S.tween(400 + (a1 - a0) * 520, u => { a = mixN(a0, a1, u); });
        };
      } },

    // ===== Khủng long cầu trượt
    dino: { icon: '🦕', page: '#8fd468', foam: '#a9e384', cover: '#58a84f', bits: ['#ff8fab', '#ffd23f', '#ffffff', '#c58bff'],
      vi: ['Con chạm vào màn hình, khủng long hát đó!', 'Cổ bạn ấy dài như cầu trượt!'], en: ['Tap! The dino sings!', 'Slide down the long neck!'],
      build(S) {
        const T = window.THREE, V = (x, y, z = -.35) => new T.Vector3(x, y, z);
        S.pop(p => { paper(p, arc(4.6, 5), 0, 0, 0, '#ffe7b8', { top: '#ffd0c2' }); paper(p, [[-4, 0], [-.6, 0], [-1.7, 1.9], [-2, 2.05], [-2.5, 2.05], [-2.8, 1.9]], .5, 0, .1, '#c98bd8', { top: '#f0b7d8' }); paper(p, arc(2, 1.2), 2.4, 0, .1, '#7cc96a'); }, 0, 0, -2.6, .1);
        const sun = S.pop(p => { paper(p, Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * PI, r = i % 2 ? .62 : .86; return [cos(a) * r, sin(a) * r]; }), 0, 0, 0, '#ffb52e', { free: 1 }); sang(p, () => p.cyl(0, 0, .06, .56, .08, '#ffd95a', { seg: 20, rx: PI / 2, flat: 1 })); }, 2.7, 3.2, -2.35, .55);
        const palm = (x, z, s, d) => S.pop(p => { p.cyl(0, 0, 0, .16 * s, 2 * s, '#b98350', { seg: 7, r2: .11 * s }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .6 * s, 2 * s, sin(i * 1.047) * .4 * s, .68 * s, i % 2 ? '#4fb35a' : '#6cc95a', { seg: 7, sy: .18, sz: .4, ry: -i * 1.047, rz: -.25 }); }, x, 0, z, d);
        palm(4, -1.6, 1.15, .4); palm(-4.15, -1.7, 1, .7); S.pop(p => { for (let i = 0; i < 9; i++) { const x = -4.2 + i * 1.05, c = ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff'][i % 4]; p.cyl(x, 0, 0, .03, .3, '#4aa84e', { seg: 5 }); p.ball(x, .36, 0, .14, c, { seg: 7, sy: .7 }); p.ball(x, .42, .04, .06, '#ffb800', { seg: 5 }); } }, 0, 0, 2.5, .6);
        const LI = '#6fc6e8', LI2 = '#ffd36b', body = S.add(p => {
          p.ball(.6, 1, 0, 1.12, LI, { seg: 18, sy: .7, sz: .68 }); p.ball(.55, .8, 0, 1, '#d9f3fb', { seg: 14, sy: .62, sz: .72 }); for (const [x, y, z, r] of [[.2, 1.35, .52, .16], [.8, 1.3, .6, .2], [1.25, 1.05, .56, .13], [-.1, 1.05, .66, .12]]) p.ball(x, y, z, r, LI2, { seg: 8, sz: .4 });
          for (const x of [-.05, 1.2]) for (const z of [-.42, .42]) { p.cyl(x, 0, z, .25, .75, LI, { seg: 9, r2: .3 }); for (const e of [-1, 0, 1]) p.ball(x - .2, .07, z + e * .13, .08, CREAM, { seg: 6 }); }
        }, 0, 0, -.35), NK = 9, neck = Array.from({ length: NK }, (_, i) => S.add(p => p.ball(0, 0, 0, .44 - i * .02, LI, { seg: 11 }).ball(0, .02, .3 - i * .012, .11, LI2, { seg: 6, sz: .5 }), 0, 0, -.35)), tail = Array.from({ length: 8 }, (_, i) => S.add(p => p.ball(0, 0, 0, .46 - i * .045, LI, { seg: 10 }), 0, 0, -.35));
        const head = S.add(p => {
          p.ball(0, 0, 0, .5, LI, { seg: 15, sy: .82, sz: .85 }); p.ball(-.42, -.1, 0, .36, LI, { seg: 12, sy: .75 }); for (const s of [-1, 1]) { p.ball(-.2, .2, s * .36, .13, '#ffffff', { seg: 9 }); p.ball(-.24, .2, s * .45, .08, '#2b2140', { seg: 8 }); p.ball(-.27, .24, s * .52, .028, '#ffffff', { seg: 5 }); p.ball(-.36, -.06, s * .33, .1, '#ff9fb2', { seg: 7, sz: .5 }); p.ball(-.72, .02, s * .1, .03, '#3f86a5', { seg: 5 }); p.cyl(.12, .3, s * .2, .05, .26, LI2, { seg: 6 }); p.ball(.12, .6, s * .2, .1, LI2, { seg: 7 }); }
          p.raw(new T.TorusGeometry(.2, .03, 5, 10, PI), -.46, -.08, .26, 1, 1, 1, '#2f7393', { rz: PI, ry: -.35, flat: 1 });
        }, 0, 0, -.35);
        let up = 0, sing = 0, wag = 0, lava = 0; const B = [-.2, 1.42], hd = () => [mixN(-3, -2.35, up), mixN(.85, 3.7, up) + sin(C.now * 1.8) * .05 + sin(sing * PI * 4) * .14 * sing], nk = s => { const h = hd(), c = [mixN(-1.7, -1.5, up), mixN(1.75, 1.5, up)], k = 1 - s; return [k * k * B[0] + 2 * k * s * c[0] + s * s * h[0], k * k * B[1] + 2 * k * s * c[1] + s * s * h[1]]; }, tl = s => [1.45 + 2.5 * s, 1.1 * (1 - s) ** 1.7 + .12 + wag * s * s];
        S.tick = (t, dt) => {
          if (sing > 0) sing = Math.max(0, sing - dt * 1.1); neck.forEach((g, i) => { const q = nk(i / NK); g.position.set(S.x(q[0] * S.k), S.y(q[1] * S.k), S.z(-.35)); }); tail.forEach((g, i) => { const q = tl(i / 7); g.position.set(S.x(q[0] * S.k), S.y(q[1] * S.k), S.z(-.35)); }); const h = hd(); head.position.set(S.x(h[0] * S.k), S.y(h[1] * S.k), S.z(-.35)); head.rotation.set(0, .55 + sin(t * 1.1) * .12, sin(sing * PI * 6) * .2 * sing);
          sun.rotation.z = sin(t * 1.2) * .22; if ((lava += dt) > .5) { lava = 0; S.bits(-1.75, 2.2, -2.3, 1, 1.5); }
        };
        S.tap = k => { sing = 1; [0, 1, 2].forEach(i => setTimeout(() => S.on && note(PENTA[(k * 2 + i * 2) % 8] / 2, .28, 'square', .09), i * 140)); const h = hd(); S.bits(h[0] - .7, h[1] + .1, 0, 6, 2); };
        // đường trượt: từ đỉnh đầu xuống cổ, qua lưng, hết đuôi
        const slide = () => { const o = up; up = 1; const l = [V(-2.2, 4.12)]; for (let i = 8; i >= 0; i--) { const s = i / 9, a = nk(Math.max(0, s - .02)), b = nk(s + .02), d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = nk(s), r = .4 - s * .14; l.push(V(q[0] - (b[1] - a[1]) / d * -r, q[1] + (b[0] - a[0]) / d * -r)); } up = o; l.push(V(.6, 1.78)); for (let i = 1; i < 8; i++) { const q = tl(i / 7); l.push(V(q[0] + .06, q[1] + .42 - i * .04)); } return new T.CatmullRomCurve3(l, false, 'centripetal'); };
        let curve = null, w = [0, 0], mode = 'head', run = 0; const q1 = new T.Quaternion(), mt = new T.Matrix4(), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), eu = new T.Euler();
        S.seat = i => {
          if (mode === 'head') { const h = hd(), q = i ? nk(.8) : [h[0] + .08, h[1]], y = i ? .24 : .38; return { p: V(q[0] + (i ? .12 : 0), q[1] + y), q: q1.setFromEuler(eu.set(0, mixN(-PI / 2 + .7, PI / 2 - .6, smooth(clamp(up * 1.5 - .5))), 0)).clone(), sit: 1, pose: up > .7 && sin(C.now * 2) > 0 ? 'wave' : 'sit' }; }
          if (mode === 'slide') { const u = clamp(w[i]); if (S.landed) { return { p: V(3.75 - i * .7, 0, .9 + i * .5), q: q1.setFromEuler(eu.set(0, .2, 0)).clone(), pose: 'cheer' }; } const p = curve.getPointAt(u); Z.copy(curve.getTangentAt(u)); Z.y = Math.max(Z.y, -1.1 * Math.abs(Z.x)); Z.normalize(); X.set(0, 1, 0).cross(Z).normalize(); Y.copy(Z).cross(X); mt.makeBasis(X, Y, Z); return { p, q: q1.setFromRotationMatrix(mt).clone(), sit: 1, pose: 'sit', lean: 1 }; }
          const r = clamp(run * 1.12 - i * .12), x = mixN(3.75 - i * .7, -2.7 + i * .8, r), z = mixN(.9 + i * .5, 1.35 - i * .25, r) + sin(r * PI) * .45; return { p: V(x, Math.abs(sin(r * PI * 7)) * .22, z), q: q1.setFromEuler(eu.set(0, -PI / 2 + .55 * (1 - sin(r * PI) * .5), 0)).clone(), pose: r > 0 && r < 1 ? 'run' : 'idle' };
        };
        const ride = async (last) => {
          note(330, 1.2, 'sine', .2, 880); await S.tween(1900, u => { up = u; }); curve = slide(); w = [.03, .16]; mode = 'slide'; S.landed = false; await S.hopTo(380); note(1175, 1.5, 'sine', .22, 294); let k = -1;
          await S.tween(1900, u => { const e = even(u); w = [mixN(.03, .86, clamp(e * 1.12 - .12) ** 1.6), mixN(.16, 1, clamp(e * 1.12) ** 1.6)]; const j = Math.floor(e * 6); if (j !== k) { k = j; const p = curve.getPointAt(w[1]); S.bits(p.x, p.y, 0, 2, 1); } });
          if (last) return; G.sfx('pop'); S.landed = true; S.bits(3.4, .3, .8, 10, 2.4); S.tween(1100, u => { up = 1 - u; }).catch(() => { }); await S.hopTo(600); await S.tween(700, () => { });
        };
        return async say => {
          S.bg(say(0)); await S.tween(2300, () => { }); if (!sing) S.tap(1 + Math.floor(Math.random() * 3)); await S.tween(700, () => { }); await ride(); S.bg(say(1));
          mode = 'run'; run = 0; await S.tween(1500, u => { run = even(u); }); mode = 'head'; await S.hopTo(700); await ride(true);
          S.tween(350, u => { wag = sin(u * PI) * .9; }).catch(() => { }); note(392, .5, 'triangle', .25, 1175); S.bits(3.6, .5, .3, 12, 3);                 // đuôi hất nhẹ, hai bé bay ra khỏi sách
        };
      } },
  };
  const ORDER = ['sea', 'sky', 'dino'], V0 = 'Sách mở ra rồi, mình nhảy vào truyện nhé!', E0 = EN('Jump into the book!');
  let turn = Math.floor(Math.random() * 3);

  C.toy({
    id: 'library1', block: 'library', at: [10, -1.6], icon: '📖', name: 'Sách nổi khổng lồ', r: 3.6, stories: ORDER, next: k => { turn = ORDER.indexOf(k); },
    lines: () => [V0, E0, ...ORDER.flatMap(k => [...STORY[k].vi, ...STORY[k].en.map(EN)])],
    async run(m, y) {
      const T = window.THREE, b = C.blocks.library, BX = b.x + 10, BZ = b.z - 5.2, TY = 1.76, bean = G.KID === 'bean', P = C.player, D = STORY[ORDER[turn++ % 3]], L = bean ? [E0, ...D.en.map(EN)] : [V0, ...D.vi];
      const old = [b.parts[1].g, b.parts[2].g], KS = .56, kids = [C.hero.a, C.pal.a], G0 = [{ x: BX - 3.3, z: b.z - .8 }, { x: BX + 3.3, z: b.z - .8 }];
      const bg = p => { p.catch(() => { }); return p; };
      // ---- trả mọi thứ về như cũ, kể cả khi thoát giữa chừng
      const S = { m, on: true, k: 1, x: v => BX + v, y: v => TY + v, z: v => BZ + v, bg, riding: false }, tw = S.tween = (ms, f) => m.tween(ms, u => { if (S.on) f(u); }), mix = [0, 0]; let ready = false;
      m.clean(() => { S.on = false; old.forEach(g => { g.visible = true; g.scale.setScalar(1); }); kids.forEach(a => { a.root.scale.setScalar(1); a.root.rotation.set(0, a.root.rotation.y, 0); }); });
      m.freeze(true); C.pal.spot = G0[1]; m.shot({ x: BX, z: BZ + 1, y: 2.9, yaw: 0, dist: 13, pitch: .4 }); await m.walk(G0[0].x, G0[0].z); P.yaw = PI;

      // ---- giấy vụn bay (một kho nhỏ dùng lại)
      const bits = Array.from({ length: 34 }, (_, i) => { const r = m.prop(p => i % 3 ? p.ball(0, 0, 0, .1, D.bits[i % D.bits.length], { seg: 6, flat: 1 }) : paper(p, D.icon === '🦕' ? heart(.17) : star(.18), 0, 0, 0, D.bits[i % D.bits.length], { free: 1, e: 0, flat: 1 }), 0, 0, 0, { shadow: false }); r.g.visible = false; return { g: r.g, u: 1, v: [0, 0, 0] }; }); let bi = 0;
      S.bits = (x, yy, z, n, f) => { for (let i = 0; i < n; i++) { const q = bits[bi++ % bits.length], a = Math.random() * 2 * PI; q.u = 0; q.v = [cos(a) * f * .55, f * (.7 + Math.random() * .7), sin(a) * f * .4]; q.g.visible = true; q.g.position.set(BX + x, TY + yy, BZ + z); } };
      // ---- sân khấu: add = vật thường, pop = giấy gập bật dậy theo trang
      const pops = [], solids = [];
      S.add = (draw, x, yy, z, o = {}) => { const g = m.prop(draw, BX + x, TY + yy - .14, BZ + z, { shadow: false }).g; g._s = o.s || 1; g.scale.setScalar(.001); solids.push(g); return g; };
      S.pop = (draw, x, yy, z, d) => { const g = m.prop(draw, BX + x, TY + yy - .14, BZ + z, { shadow: false }).g; g.visible = false; pops.push({ g, d, y: yy }); return g; };
      const fold = u => { for (const q of pops) { const v = clamp((u - q.d * .75) / .42), e = v <= 0 ? 0 : back(v); q.g.visible = v > 0 && !q.g._hide; q.g.rotation.x = -PI / 2 * (1 - e); q.g.scale.set(mixN(.4, 1, clamp(e)), Math.max(.02, e), 1); q.g.position.y = TY + q.y * clamp(e); } };
      const grow = u => { S.k = Math.max(.001, u); for (const g of solids) g.scale.setScalar(Math.max(.001, u * g._s)); };
      // ---- quyển sách to: hai xấp giấy, bìa, một tờ lật
      const cover = m.prop(p => { p.soft(0, -.3, 0, 10, .14, 6.1, D.cover, { b: .06 }); for (const s of [-1, 1]) { p.box(s * 2.42, -.17, 0, 4.76, .15, 5.7, CREAM); for (const v of [-.12, -.07]) p.box(s * 2.42, v, 0, 4.8, .02, 5.74, LINE); } p.slab(2.42, 0, 4.66, 5.6, D.page, .03); for (let i = 0; i < 9; i++) p.slab(.6 + (i * 1.7) % 3.6, -2.2 + i * .52, .6, .09, D.foam, .042); for (let i = 0; i < 6; i++) p.slab(-2.4 - (i % 2) * .3, -1.7 + i * .68, 3.4 - (i % 2) * .6, .16, i % 2 ? '#ffd9a0' : '#d9cdf5', .03); }, BX, TY - .14, BZ, { shadow: false }).g;
      const leaf = m.prop(p => { p.box(2.4, .03, 0, 4.7, .03, 5.64, CREAM); p.box(2.4, 0, 0, 4.7, .03, 5.64, D.page, { flat: 1 }); for (let i = 0; i < 9; i++) p.box(.6 + (i * 1.9) % 3.6, -.008, -2.2 + i * .52, .6, .01, .09, D.foam, { flat: 1 }); p.sign(2.4, .07, 1.7, D.icon, { w: 3.4, h: 3.4, bg: 'none', board: false, rx: -PI / 2 }); p.box(2.4, .055, 0, 4.1, .012, .001, CREAM); }, BX, TY - .1, BZ, { shadow: false }).g;
      cover.scale.setScalar(.001); leaf.scale.setScalar(.001);
      const va = new T.Vector3();
      S.ride = (v, seats) => { S.seat = i => { va.set(...seats[i]).multiplyScalar(v.scale.x).applyQuaternion(v.quaternion); return { p: new T.Vector3(v.position.x - BX + va.x, v.position.y - TY + va.y, v.position.z - BZ + va.z), q: v.quaternion.clone(), sit: 1, pose: 'sit' }; }; };
      const go = D.build(S); let leafU = 0, taps = 0;

      // ---- hai bé: đứng đất (0) hoặc trong truyện (1), chuyển nhau bằng cú nhảy vòng cung
      const yq = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), prev = [null, null]; let hopU = 1;
      S.hopTo = ms => { [0, 1].forEach(i => { prev[i] = { p: kids[i].root.position.clone(), q: kids[i].root.quaternion.clone() }; }); hopU = 0; G.sfx('pop'); return tw(ms, u => { hopU = u; }); };
      const place = t => kids.forEach((a, i) => {
        const k = mix[i], g = G0[i]; if (k <= 0) { a.root.scale.setScalar(1); a.root.rotation.set(0, i ? (hyp(C.pal.x - g.x, C.pal.z - g.z) < 1.6 ? S.face == null ? PI : S.face : C.pal.yaw) : P.yaw, 0); return; }
        const s = S.seat(i), sc = KS, up = va.set(0, 1, 0).applyQuaternion(s.q), hip = s.sit ? (a === kids[bean ? 0 : 1] ? .3 : .4) * sc : 0, x = BX + s.p.x - up.x * hip, yy = TY + s.p.y - up.y * hip, z = BZ + s.p.z - up.z * hip;
        yq.setFromAxisAngle(UP, i ? PI : P.yaw); a.root.quaternion.copy(yq).slerp(s.q, smooth(k)); a.root.scale.setScalar(mixN(1, sc, k)); a.root.position.set(mixN(g.x, x, k), mixN(.14, yy, k) + sin(k * PI) * 2.3, mixN(g.z, z, k));
        if (hopU < 1 && prev[i]) { const u = hopU, e = a.root.position; e.set(mixN(prev[i].p.x, e.x, u), mixN(prev[i].p.y, e.y, u) + sin(u * PI) * .8, mixN(prev[i].p.z, e.z, u)); a.root.quaternion.copy(prev[i].q.clone().slerp(a.root.quaternion, u)); }
        a.pose(k < 1 || hopU < 1 ? 'cheer' : s.pose, t + i * .4);
      });
      const hyp = Math.hypot, tick = (t, dt) => {
        if (ready) S.tick(t, dt); place(t);
        for (const q of bits) if (q.u < 1) { q.u = Math.min(1, q.u + dt * 1.15); q.v[1] -= dt * 3.6; const o = q.g.position; o.x += q.v[0] * dt; o.y = Math.max(TY + .05, o.y + q.v[1] * dt); o.z += q.v[2] * dt; q.g.rotation.z += dt * 3; q.g.scale.setScalar(Math.max(.01, sin(Math.min(1, q.u * 1.15) * PI) * 1.2)); q.g.visible = q.u < 1; }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); ready = true;
      const down = e => { if (e.target.closest && e.target.closest('button')) return; e.stopPropagation(); if (S.riding) S.tap(taps++); };          // chạm đâu cũng được
      C.el.addEventListener('pointerdown', down, true); m.clean(() => C.el.removeEventListener('pointerdown', down, true));

      // ---- mở sách
      let talk = bg(m.say(L[0])); noise(.5, 700, .14); note(262, .5, 'triangle', .2, 523);
      await tw(750, u => { const e = Math.max(.001, back(u)); old.forEach(g => g.scale.setScalar(Math.max(.001, 1 - u))); cover.scale.set(mixN(.68, 1, e), 1, mixN(.76, 1, e)); leaf.scale.copy(cover.scale); }); old.forEach(g => { g.visible = false; });
      noise(.9, 1600, .16); let hit = 0;
      const page = u => { leafU = u; leaf.rotation.z = PI * smooth(clamp(u / .8)); leaf.position.y = TY + .02 + .05 * clamp(u / .8); };
      await tw(2300, u => { const e = even(u); page(e); fold(e * 1.25 - .15); grow(back(clamp((e - .6) / .4))); const j = Math.floor(e * 6); if (j > hit) { hit = j; note(PENTA[j], .22, 'triangle', .18); } });
      fold(1.3); grow(1); S.bits(0, 1.5, .5, 12, 3); G.sfx('star');
      // ---- nhảy vào, chơi, nhảy ra
      const leap = (a, z, ms) => tw(ms, u => { const e = even(u); [0, 1].forEach(i => { const k = smooth(clamp(e * 1.3 - i * .3)); mix[i] = mixN(a, z, k); }); });
      m.shot({ x: BX, z: BZ + .5, y: 3.3, yaw: 0, dist: 11.2, pitch: .3 }); setTimeout(() => S.on && G.sfx('pop'), 320); await leap(0, 1, 1300); S.bits(0, 1, .6, 6, 2); await talk; m.shot({ x: BX, z: BZ + .4, y: 3.35, yaw: 0, dist: 10.2, pitch: .27 });
      S.riding = true; await go(i => { const p = talk.then(() => m.say(L[i + 1])); talk = bg(p); return p; }); S.riding = false;
      m.shot({ x: BX, z: BZ + 1.2, y: 2.9, yaw: 0, dist: 13, pitch: .38 }); note(523, .5, 'triangle', .2, 1047); await leap(1, 0, 1250); G.sfx('pop'); P.yaw = 0; S.face = 0; await Promise.all([talk, m.play('cheer', 900)]);
      // ---- gập sách, trả quyển sách nhỏ
      noise(.8, 900, .14); await tw(1500, u => { const e = even(u); fold(1.05 - e * 1.5); grow(clamp(1 - e * 2)); page(clamp(1.1 - e * 1.1)); if (e > .5) ready = false; });
      old.forEach(g => { g.visible = true; }); await tw(600, u => { const e = 1 - u; cover.scale.set(mixN(.68, 1, e), Math.max(.01, e), mixN(.76, 1, e)); leaf.scale.copy(cover.scale); cover.position.y = TY - .3 * u; leaf.position.y = TY + .02 - .3 * u; old.forEach(g => g.scale.setScalar(Math.max(.001, back(u)))); });
      cover.visible = leaf.visible = false; C.pal.yaw = 0; G.sfx('star');
    },
  });
})();


// ===== Trò trong phố, Chợ Trái Cây: quả dưa hấu lăn (market1) và cái cân bật tung (market2) =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, W = C.W;
  const GREEN = '#2f8f45', LIME = '#8fd66a', PITH = '#f4ffdc', RED = '#ff5a62', SEED = '#3a2233', cl = u => Math.max(0, Math.min(1, u)), ease = u => u * u * (3 - 2 * u), mixN = (a, b, u) => a + (b - a) * u;
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const SONG = [523, 659, 784, 659, 880, 784, 659, 784, 1047, 880, 784, 659, 587, 659, 523, 784];

  // ---------- đạo diễn: điều khiển hẳn hình hai bé, trả lại nguyên vẹn khi xong hoặc khi thoát giữa chừng
  function stage(m) {
    const P = C.player, pal = C.pal, kids = [], waits = new Set(); let dead = false, talk = Promise.resolve();
    m.clean(() => { dead = true; waits.forEach(f => f()); });
    const run = (ms, f) => m.guard(new Promise(res => { let t0 = null; const dur = (C.auto ? 60 : ms) / 1000, end = () => { W.ticks.delete(k); waits.delete(end); res(); }, k = (t, dt) => { if (dead) return end(); if (t0 == null) t0 = t - dt; const u = Math.min(1, (t - t0) / dur); if (f) f(u, t - t0, dt); if (u >= 1) end(); }; waits.add(end); W.ticks.add(k); }));
    const tell = s => { talk = talk.then(() => (dead ? null : m.say(s))).catch(() => {}); return talk; };
    // k: { x, y (so với mặt đất), z, yaw, anim, flip: góc lộn vòng, arms: kiểu tay }
    const apply = k => {
      const r = k.a.root, h = 1.1, up = [Math.sin(k.yaw) * Math.sin(k.flip), Math.cos(k.flip), Math.cos(k.yaw) * Math.sin(k.flip)]; r.rotation.order = 'YXZ'; r.rotation.set(k.flip, k.yaw, 0);
      r.position.set(k.x - up[0] * h, .16 + k.y + h - up[1] * h, k.z - up[2] * h); k.a.pose(k.anim, C.now + k.off);
      const R = k.a.rig, t = C.now + k.off, arm = (z, x) => { R.armL.rotation.z = z; R.armR.rotation.z = -z; R.armL.rotation.x = R.armR.rotation.x = x; };
      if (k.arms === 'wide') { const s = Math.sin(t * 7) * .35; arm(1.55, 0); R.armL.rotation.z += s; R.armR.rotation.z += s; } else if (k.arms === 'push') arm(.12, -1.5); else if (k.arms === 'eat') arm(-.12, -1.75); else if (k.arms === 'up') arm(2.7, 0);
      if (k.pal) { pal.x = k.x; pal.z = k.z; pal.yaw = k.yaw; pal.v = 0; pal.spot = { x: k.x, z: k.z }; } else { P.x = k.x; P.z = k.z; P.yaw = k.yaw; P.v = 0; }
    };
    const put = (k, o) => { Object.assign(k, o); apply(k); };
    // từ lúc này hình hai bé do trò điều khiển
    const take = () => {
      C.halt(); kids.push({ a: C.hero.a, x: P.x, y: 0, z: P.z, yaw: P.yaw, anim: 'idle', flip: 0, off: 0 }, { a: pal.a, pal: 1, x: pal.x, y: 0, z: pal.z, yaw: pal.yaw, anim: 'idle', flip: 0, off: .4 });
      const all = () => kids.forEach(apply); W.ticks.add(all); all();
      m.clean(() => { W.ticks.delete(all); for (const k of kids) { const r = k.a.root; r.rotation.order = 'XYZ'; r.rotation.set(0, k.yaw, 0); k.a.setMood('happy'); } P.v = pal.v = 0; C.pushOut(P, .7); C.pushOut(pal, .55); pal.spot = null; }); return kids;
    };
    // nhảy vòng cung tới một chỗ
    const hop = (k, to, ms, h = 1.6, o = {}) => { const a = { x: k.x, y: k.y, z: k.z, yaw: k.yaw }, dy = to.yaw == null ? 0 : to.turn ? to.yaw - a.yaw : Math.atan2(Math.sin(to.yaw - a.yaw), Math.cos(to.yaw - a.yaw)); note(420, .22, 'sine', .16, 900); return run(ms, u => { const y1 = typeof to.y === 'function' ? to.y() : to.y || 0; put(k, { x: mixN(a.x, to.x, u), z: mixN(a.z, to.z, u), y: mixN(a.y, y1, u) + 4 * h * u * (1 - u), yaw: a.yaw + dy * ease(u), anim: 'idle', arms: u < 1 ? 'up' : o.arms, flip: (o.flip || 0) * 2 * PI * ease(cl(u * 1.25 - .12)) }); if (u >= 1) put(k, { flip: 0, anim: o.anim || 'idle' }); }); };
    // chạy theo một đường cong. d: đã đi bao xa
    const along = pts => { const T = window.THREE, c = new T.CatmullRomCurve3(pts.map(a => new T.Vector3(a[0], 0, a[1])), false, 'centripetal'), L = c.getLength(); return { L, at: d => { const u = cl(d / L), p = c.getPointAt(u), t = c.getTangentAt(u); return { x: p.x, z: p.z, yaw: Math.atan2(t.x, t.z), tx: t.x, tz: t.z }; } }; };
    // nhiều mảnh nhỏ bay tung rồi rơi (một lượt vẽ). list: [{ x, y, z, vx, vy, vz, c, s }]
    const bits = (list, geo, tall = 1.5) => {
      const T = window.THREE, mat = new T.MeshLambertMaterial({ color: '#ffffff' }), g = geo || new T.IcosahedronGeometry(1, 0), me = new T.InstancedMesh(g, mat, list.length), o = new T.Object3D(), c = new T.Color(); me.frustumCulled = false; list.forEach((b, i) => me.setColorAt(i, c.set(b.c))); C.scene.add(me); let t0 = null;
      const tick = t => { if (t0 == null) t0 = t; const s = t - t0; list.forEach((b, i) => { const T1 = (b.vy + Math.sqrt(b.vy * b.vy + 26 * Math.max(0, b.y - .28))) / 13, q = Math.min(s, T1), fade = cl((T1 + (b.stay || .5) - s) * 4); o.position.set(b.x + b.vx * q, Math.max(.28, b.y + b.vy * q - 6.5 * q * q), b.z + b.vz * q); o.rotation.set(q * 6 + i, q * 5, i); o.scale.set(b.s * fade + 1e-4, b.s * tall * fade + 1e-4, b.s * fade + 1e-4); o.updateMatrix(); me.setMatrixAt(i, o.matrix); }); me.instanceMatrix.needsUpdate = true; };
      tick(C.now); W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); C.scene.remove(me); g.dispose(); mat.dispose(); me.dispose(); });
    };
    return { run, tell, take, put, hop, along, bits, kids, talked: () => m.guard(talk) };
  }

  // ---------- dưa hấu
  const RAD = 1.5;
  const gore = (T, a, d, h) => { const g = new T.PlaneGeometry(1, 1, 1, h), Q = g.attributes.position; for (let i = 0; i < Q.count; i++) { const f = a + d * (Q.getX(i) + .5), t = PI * (.5 - Q.getY(i)); Q.setXYZ(i, -Math.cos(f) * Math.sin(t), Math.cos(t), Math.sin(f) * Math.sin(t)); } g.setAttribute('normal', Q.clone()); return g; };
  function ball(p, r = RAD, n = 16, h = 10) {
    for (let i = 0; i < n; i++) p.raw(gore(p.T, i * 2 * PI / n, 2 * PI / n, h), 0, 0, 0, r, r, r, i % 2 ? LIME : GREEN, { flat: 1 });
    p.cyl(0, r * .97, 0, r * .06, r * .24, '#4d7a35', { seg: 5, rz: -.3 }); p.ball(r * .27, r * 1.06, 0, r * .2, '#57bf62', { seg: 6, sy: .25, sz: .6 });
  }
  // một phần tám quả dưa, hướng nam, tâm quả ở gốc
  function wedge(p) {
    const T = p.T, a = PI / 8, r = RAD; for (let i = 0; i < 2; i++) p.raw(gore(T, PI / 2 - a + i * a, a, 10), 0, 0, 0, r, r, r, i ? LIME : GREEN, { flat: 1 });
    for (const s of [-1, 1]) {
      const ry = -(PI / 2 - s * a) + (s > 0 ? PI : 0), nx = s * Math.cos(a), nz = -Math.sin(a), g = k => new T.CircleGeometry(k, 14, s > 0 ? PI / 2 : -PI / 2, PI);
      [[1, GREEN, 0], [.95, PITH, .012], [.86, RED, .024]].forEach(([k, c, e]) => p.raw(g(k), nx * e, 0, nz * e, r, r, 1, c, { ry, flat: 1 }));
      for (const [d, h] of [[.34, .3], [.6, .06], [.34, -.2], [.55, -.42], [.55, .5]]) p.raw(new T.CircleGeometry(1, 6), s * Math.sin(a) * d * r + nx * .04, h * r, Math.cos(a) * d * r + nz * .04, .055, .1, 1, SEED, { ry, flat: 1 });
    }
  }
  // miếng dưa cầm tay: st 0 nguyên, 1 đã cắn, 2 chỉ còn vỏ
  function bite(p, st, r = .54) {
    const T = p.T, shape = k => { const s = new T.Shape(); s.moveTo(-k, 0); s.absarc(0, 0, k, PI, 2 * PI, false); if (st === 1) for (const j of [1, 0, -1]) { s.lineTo(j * .5 + .24, 0); s.absarc(j * .5, 0, .24, 0, PI, true); } if (st === 2) { s.lineTo(.84, 0); s.absarc(0, 0, .84, 0, PI, true); } s.closePath(); return s; }, ex = (k, d) => new T.ExtrudeGeometry(shape(k), { depth: d, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -d / 2);
    p.raw(ex(1, .3), 0, 0, 0, r, r, r, GREEN, { flat: 1 }); p.raw(ex(.93, .33), 0, 0, 0, r, r, r, PITH, { flat: 1 }); if (st < 2) { p.raw(ex(.84, .36), 0, 0, 0, r, r, r, RED, { flat: 1 }); for (const s of [-1, 1]) for (const [x, y] of [[-.42, -.42], [0, -.55], [.42, -.42]]) p.ball(x * r, y * r, s * .185 * r, .045, SEED, { seg: 5, sy: 1.5, sz: .4 }); }
  }
  const flower = (p, c) => { p.cyl(0, 0, 0, .06, 1, '#4aa84e', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .2, .35, 0, .2, '#57bf62', { seg: 5, sy: .3, sz: .6, rz: s * .5 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * PI / 3) * .27, 1.1 + Math.sin(i * PI / 3) * .27, 0, .19, c, { seg: 6, sz: .5 }); p.ball(0, 1.1, .05, .2, '#ffd23f', { seg: 7, sz: .7 }); };

  const V1 = ['Đẩy quả dưa nào!', 'Dưa lăn mất rồi, đuổi theo!', 'Dưa nở ra rồi, mời cả nhà ăn!'], E1 = [EN('Push the watermelon!'), EN('Run, run! Catch it!'), EN('Yummy watermelon!')]; let turn1 = Math.floor(Math.random() * 3);
  C.toy({
    id: 'market1', block: 'market', at: [-2, -5.4], icon: '🍉', name: 'Quả dưa hấu lăn', r: 4, lines: () => [...V1, ...E1],
    build(p) {
      p.box(0, 0, 0, 2.5, .5, 2.2, '#d99a55', { top: '#e8b06c' }); for (const y of [.06, .29]) p.box(0, y, 1.11, 2.5, .16, .05, '#f3c587', { flat: 1 }); for (const s of [-1, 1]) p.box(s * 1.12, 0, 1.02, .2, .62, .24, '#a86f42');
      p.cyl(0, .45, 0, 1.15, .2, '#f0cf7a', { seg: 12, r2: .9 }); for (let i = 0; i < 9; i++) p.cone(Math.cos(i * .7) * 1.05, .42, Math.sin(i * .7) * .95, .12, .42, i % 2 ? '#ffe08a' : '#e8bd5c', { seg: 4, rz: -Math.cos(i * .7) * .9, rx: Math.sin(i * .7) * .9 });
      p.solid(0, 0, 2.5, 2.2); p.part(0, .55 + RAD, 0, q => ball(q), (g, t) => { g.rotation.z = Math.sin(t * 1.4) * .05; });
    },
    async run(m, y) {
      const S = stage(m), { run, put, hop } = S, L = G.KID === 'bean' ? E1 : V1, b = C.blocks.market, X = b.x, Z = b.z, T = window.THREE, seller = m.npc('nmarket'), kind = turn1++ % 3, side = Math.random() < .5 ? 1 : -1, cam = { x: y.x, y: 2.2, z: y.z + 1.2, yaw: 0, dist: 13, pitch: .3 };
      m.freeze(true); m.shot(cam); C.pal.spot = { x: y.x + 2.25, z: y.z + .5 };
      await Promise.all([m.walk(y.x - 2.25, y.z + .5), run(500)]); for (let i = 0; i < 25 && Math.hypot(C.pal.x - y.x - 2.25, C.pal.z - y.z - .5) > .8; i++) await run(80);
      const [H, B] = S.take(), both = o => { put(H, o); put(B, o); }, melon = m.prop(q => ball(q), y.x, .55 + RAD, y.z, { shadow: true, sr: 1.7 }), g = melon.g, show = y.parts[0].g; show.visible = false; m.clean(() => { show.visible = true; show.scale.setScalar(1); });
      const from = [H, B].map(k => ({ x: k.x, z: k.z, yaw: k.yaw })), turnTo = (a, c, u) => a + Math.atan2(Math.sin(c - a), Math.cos(c - a)) * u;
      await run(350, u => [H, B].forEach((k, i) => put(k, { x: mixN(from[i].x, y.x + (i ? 2 : -2), u), z: mixN(from[i].z, y.z + .35, u), yaw: turnTo(from[i].yaw, i ? -PI / 2 : PI / 2, u), anim: 'walk' })));
      // lăn thật: xoay đúng theo quãng đường đi được
      const ax = new T.Vector3(), dq = new T.Quaternion(), roll = (x, h, z) => { const dx = x - g.position.x, dz = z - g.position.z, d = Math.hypot(dx, dz); if (d > 1e-5) { ax.set(dz / d, 0, -dx / d); g.quaternion.premultiply(dq.setFromAxisAngle(ax, d / RAD)); } g.position.set(x, .2 + RAD + h, z); };

      // 1. hai bé đẩy qua đẩy lại
      S.tell(L[0]); let sway = 0;
      for (const [i, to] of [[0, .28], [1, -.36], [0, .46]]) { const a = sway; noise(.25, 380, .16); note(260 + Math.abs(to) * 300, .3, 'triangle', .2, 420 + Math.abs(to) * 400); await run(620, u => { const e = ease(u); sway = mixN(a, to, e); roll(y.x + sway, .5, y.z); [H, B].forEach((k, j) => put(k, { x: y.x + (j ? 2 : -2) + sway * .85, anim: 'walk', arms: 'push', flip: j === i ? .3 * Math.sin(u * PI) : -.12 * Math.sin(u * PI) })); }); }
      // quả dưa nhảy khỏi thùng
      G.sfx('pop'); note(300, .5, 'sine', .25, 1100); H.a.setMood('wow'); B.a.setMood('wow'); both({ anim: 'idle', arms: 'up', flip: 0 }); const bx = y.x + sway, zs = Z - 1.6;
      await run(720, u => { roll(mixN(bx, y.x, u), mixN(.5, 0, u) + 4 * 1.3 * u * (1 - u), mixN(y.z, zs, u)); put(H, { yaw: turnTo(PI / 2, .5, ease(u)) }); put(B, { yaw: turnTo(-PI / 2, -.5, ease(u)) }); });

      // 2. đuổi theo quả dưa. Mỗi lần chơi một đường khác
      S.tell(L[1]); H.a.setMood('happy'); B.a.setMood('happy'); noise(.2, 200, .3); const F = (px, pz) => [X + px * side, Z + pz], route = [
        [F(-5.6, 3), F(-5, 9.4), F(1, 11.6), F(6.4, 8.6), F(5, 3.6), F(0, 5.6)], [F(4, 2.6), F(6.4, 7), F(1.6, 10.6), F(-4.6, 11), F(-6.2, 6), F(-1, 5.4)], [F(-5, 2.2), F(0, 5), F(5.4, 8), F(1.4, 11.6), F(-4.6, 9.4), F(-1.4, 5.8)]][kind];
      const way = S.along([[y.x, zs], ...route]), ways = [H, B].map((k, j) => S.along([[k.x, k.z], [y.x + (j ? 1.5 : -1.5), zs - .7], ...route])), gap = [2.9, 4.7], secs = way.L / 6.6; let beat = -1;
      await run(secs * 1000, (u, t) => {
        const d = way.L * (u < .85 ? u * 1.08 : 1 - (1 - u) * (1 - u) * 3.65), p = way.at(d), bump = Math.abs(Math.sin(d * .62)); roll(p.x, bump * bump * .55, p.z);
        [H, B].forEach((k, j) => { const w = ways[j], lead = w.L - way.L - gap[j], e = Math.max(0, d + lead - Math.max(0, lead) * (1 - cl(d / 7))), q = w.at(e), s = j ? .75 : -.75, f = cl(e / 4); put(k, { x: q.x + q.tz * s * f, z: q.z - q.tx * s * f, yaw: turnTo(k.yaw, q.yaw, .25), anim: e > 0 ? 'run' : 'idle', arms: Math.floor(t * 1.4 + j) % 3 ? null : 'up' }); });
        cam.x += ((X + (p.x - X) * .5) - cam.x) * .06; cam.z += ((Z + 6) - cam.z) * .06; cam.dist += (17.5 - cam.dist) * .05; cam.pitch += (.42 - cam.pitch) * .05;
        const bt = Math.floor(t / .24); if (bt !== beat) { beat = bt; note(SONG[bt % 16], .2, 'triangle', .13); if (bt % 2) noise(.12, 260, .12); }
      });

      // 3. nhảy lên lưng quả dưa, cưỡi đi một vòng
      const top = s => 2 * RAD - .04 - (RAD - Math.sqrt(RAD * RAD - s * s)), mx = g.position.x, mz = g.position.z, dir = side, seat = .68;
      const loop = kind === 1 ? [[mx, mz], F(4.8, 3.6), F(6, 8), F(1, 7.6), F(-5, 7), F(-5.4, 10.8), F(0, 11), F(0, 7)] : kind === 2 ? [[mx, mz], F(4, 3.2), F(0, 7), F(-5, 10.6), F(-6, 5.4), F(0, 6.6), F(5.6, 10.4), F(0, 11.2), F(0, 7)] : [[mx, mz], F(-5, 3.6), F(-6, 8.6), F(0, 11.6), F(6, 8.6), F(5, 4), F(0, 3.2), F(-3.6, 6), F(0, 7)], ride = S.along(loop), s0 = ride.at(0);
      const onTop = (j, q, x, z) => { const s = j ? -seat : seat; return { x: x + q.tz * s, z: z - q.tx * s }; }; G.sfx('star');
      await Promise.all([H, B].map(async (k, j) => { if (j) await run(260); await hop(k, { ...onTop(j, s0, mx, mz), y: top(seat), yaw: s0.yaw }, 760, 1.7, { arms: 'wide' }); note(j ? 660 : 520, .2, 'sine', .2, 300); }));
      H.a.setMood('cheer'); B.a.setMood('cheer'); beat = -1; const rs = ride.L / 6.4; let boing = 0;
      await run(rs * 1000, (u, t) => {
        const e = u < .1 ? u * u * 5.6 : u > .86 ? 1 - (1 - u) * (1 - u) * 3.8 : .056 + (u - .1) * (.9255 - .056) / .76, d = ride.L * e, q = ride.at(d), hopU = (t * .62) % 1, h = hopU < .42 ? Math.sin(hopU / .42 * PI) * cl((u - .04) * 9) * cl((.93 - u) * 9) : 0;
        roll(q.x, h * .8, q.z); if (h > .05 && !boing) note(240, .35, 'sine', .22, 760); boing = h > .05 ? 1 : 0;
        [H, B].forEach((k, j) => { const yaw = turnTo(k.yaw, q.yaw, .3), rt = { tx: Math.sin(yaw), tz: Math.cos(yaw) }; put(k, { ...onTop(j, rt, q.x, q.z), y: top(seat) + h * 1.25, yaw, anim: h > .1 ? 'idle' : 'run', arms: h > .1 ? 'up' : 'wide' }); });
        cam.x += ((X + (q.x - X) * .5) - cam.x) * .06; cam.z += ((Z + 6) - cam.z) * .06; cam.y += (2.8 - cam.y) * .05;
        const bt = Math.floor(t / .22); if (bt !== beat) { beat = bt; note(SONG[(bt + 4) % 16] * (bt % 4 === 3 ? 2 : 1), .2, 'triangle', .13); }
      });

      // 4. nhào xuống, quả dưa rung rung rồi nở ra như bông hoa
      const cx = X, cz = Z + 7, sgn = onTop(0, { tx: Math.sin(H.yaw), tz: Math.cos(H.yaw) }, 0, 0).x > 0 ? 1 : -1; both({ anim: 'idle' });
      await Promise.all([H, B].map((k, j) => hop(k, { x: cx + (j ? -sgn : sgn) * 4.7, y: 0, z: cz + .5, yaw: (j ? sgn : -sgn) * PI / 2 }, 900, 1.6, { flip: 1 }).then(() => { G.sfx('pop'); })));
      const q0 = g.quaternion.clone(), q1 = new T.Quaternion(); H.a.setMood('wow'); B.a.setMood('wow');
      for (let i = 0; i < 3; i++) { note(330 * Math.pow(1.26, i), .3, 'sine', .22, 520 * Math.pow(1.26, i)); await run(430, u => { g.quaternion.slerpQuaternions(q0, q1, ease((i + u) / 3)); const s = Math.sin(u * PI) * (.07 + i * .05); g.scale.set(1 + s, 1 - s * .7, 1 + s); g.position.set(cx + Math.sin(u * PI * 4) * .06 * i, .2 + RAD * g.scale.y, cz); }); }
      g.visible = false; const petals = Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * PI / 4, w = m.prop(wedge, cx, .06 + RAD, cz, { shadow: false }); w.g.rotation.order = 'YXZ'; w.g.rotation.y = a; w.a = a; return w; });
      noise(.35, 900, .4); G.sfx('win'); H.a.setMood('cheer'); B.a.setMood('cheer'); both({ anim: 'cheer', arms: null }); put(H, { yaw: -sgn * .6 }); put(B, { yaw: sgn * .6 }); if (seller) seller.anim = 'cheer';
      S.bits(Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, v = 1.6 + (i * 7 % 10) * .42; return { x: cx, y: 1.8, z: cz, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 6 + (i * 3 % 7) * .7, c: i % 3 ? SEED : ['#ff8f8a', '#ffd23f', '#8fd66a'][i % 9 / 3 | 0], s: i % 3 ? .1 : .14, stay: .7 }; }));
      const t0 = C.now, open = t => { const s = t - t0, th = 1.36 * (1 - Math.exp(-3.4 * s) * Math.cos(6.5 * s)); petals.forEach(w => { const e = th + Math.sin(s * 2.2 + w.a) * .04; w.g.rotation.x = e; w.g.position.x = cx + Math.sin(w.a) * RAD * e; w.g.position.z = cz + Math.cos(w.a) * RAD * e; }); }; W.ticks.add(open); m.clean(() => W.ticks.delete(open)); S.tell(L[2]);
      const camTo = { x: cx, y: 1.7, z: cz + .5, dist: 14.5, pitch: .44 }, glide = (ms, f) => run(ms, (u, t, dt) => { for (const k in camTo) cam[k] += (camTo[k] - cam[k]) * .05; if (f) f(u, t, dt); }); await glide(1300);

      // 5. mỗi lần một bất ngờ: hoa mọc, dưa con lăn vòng, đàn vịt con múa
      const gone = [], end = 3400;
      if (kind === 0) {
        const c = ['#ff7aa2', '#ff9f43', '#b48cff', '#ffffff', '#5fb8f3'], fl = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * PI + .22, r = 5 + (i % 3) * .75, s = Math.sin(a), k = Math.abs(s) > .8 ? 1.9 : 0, f = m.prop(q => flower(q, c[i % 5]), cx + s * (r + k), .05, cz + Math.cos(a) * (r - .4), { shadow: false }); f.g.scale.setScalar(.001); return f; }); gone.push(...fl); let n = 0;
        await glide(end, (u, t) => fl.forEach((f, i) => { const v = t - i * .13; if (v > 0 && i >= n) { n = i + 1; note(523 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][i % 7] / 12), .25, 'triangle', .16); } f.g.scale.setScalar(v <= 0 ? .001 : 1.15 * (1 - Math.exp(-6 * v) * Math.cos(9 * v))); f.g.rotation.z = Math.sin(t * 4 + i) * .1; }));
      } else if (kind === 1) {
        const n = 6, bb = Array.from({ length: n }, () => m.prop(q => ball(q, .55, 10, 6), cx, .6, cz, { sr: .6 })), hold = bb.map(() => new T.Vector3(cx, 0, cz)); gone.push(...bb); let k0 = 0;
        await glide(end + 500, (u, t) => bb.forEach((f, i) => { const v = t - i * .16, e = ease(cl(v / .8)), a = (i / n) * 2 * PI + Math.max(0, v - .4) * 1.5, x = cx + Math.sin(a) * 6.4 * e, z = cz + .3 + Math.cos(a) * 4.9 * e, o = hold[i], dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz); if (v > 0 && i >= k0) { k0 = i + 1; G.sfx('pop'); note(500 + i * 90, .2, 'sine', .16, 900 + i * 90); } if (d > 1e-5) { ax.set(dz / d, 0, -dx / d); f.g.quaternion.premultiply(dq.setFromAxisAngle(ax, d / .55)); } o.set(x, 0, z); f.g.visible = v > 0; f.g.position.set(x, .75 + (v < .8 ? 4 * 2.6 * cl(v / .8) * (1 - cl(v / .8)) : Math.abs(Math.sin(v * 6)) * .5), z); }));
      } else {
        const ds = [0, 1, 2, 3].map(i => { const v = C.villager({ kind: 'duck', s: .62, top: ['#ff7aa2', '#5fb8f3', '#8fd66a', '#ff9f43'][i], hat: ['bow', 'cap', 'straw', 'bow'][i], hatColor: '#ff5f5f' }), h = new T.Group(); h.add(v.g); h.position.set(cx, .16, cz); h.visible = false; C.scene.add(h); C.shadow(h, .6); m.clean(() => { C.scene.remove(h); C.unshadow(h); h.traverse(q => q.geometry && q.geometry.dispose()); }); return { v, h, g: h }; }); gone.push(...ds); let k0 = 0;
        await glide(end + 700, (u, t) => ds.forEach((f, i) => { const v = t - i * .22, e = cl(v / .85), x = cx + (i - 1.5) * 1.75 * ease(e), z = cz + 5.2 * ease(e); if (v > 0 && i >= k0) { k0 = i + 1; note(700 + i * 60, .1, 'square', .05, 480); } f.h.visible = v > 0; f.h.position.set(x, .16 + 4 * 2.8 * e * (1 - e), z); f.h.rotation.y = e < 1 ? 0 : Math.floor(t * 1.6 + i) % 4 === 0 ? (t * 1.6 % 1) * 2 * PI : Math.sin(t * 5) * .5; f.v.pose(e < 1 ? 'cheer' : i % 2 ? 'cheer' : 'wave', t + i * .3); }));
      }

      // 6. ăn dưa
      const face = [H, B].map(k => k.yaw), eat = [H, B].map(k => [0, 1, 2].map(s => { const f = m.prop(q => bite(q, s), cx, 2, cz, { shadow: false }); f.g.visible = false; return f; })), mouth = k => ({ x: k.x + Math.sin(k.yaw) * .82, y: 1.42, z: k.z + Math.cos(k.yaw) * .84 }); G.sfx('star'); both({ anim: 'idle', arms: 'eat' });
      await glide(800, u => [H, B].forEach((k, j) => { put(k, { yaw: turnTo(face[j], (j ? sgn : -sgn) * .45, ease(u)) }); const a = mouth(k), s = eat[j][0].g; s.visible = true; s.position.set(mixN(cx, a.x, u), mixN(1.6, a.y, u) + 4 * 2 * u * (1 - u), mixN(cz, a.z, u)); s.rotation.set(0, k.yaw, u * 2 * PI); }));
      for (const st of [0, 1, 2]) { await glide(st === 2 ? 700 : 850, (u, t) => [H, B].forEach((k, j) => { const a = mouth(k), n = Math.abs(Math.sin(t * 7)); eat[j].forEach((f, i) => { f.g.visible = i === st; f.g.position.set(a.x, a.y + n * .1, a.z); f.g.rotation.set(-.15, k.yaw, 0); }); put(k, { flip: st < 2 ? n * .1 : 0 }); })); if (st < 2) { noise(.09, 1500, .3); note(300, .08, 'square', .05, 180); } }
      await S.talked();

      // 7. dọn sân, một quả dưa mới lại nằm trên thùng
      G.sfx('win'); eat.flat().forEach(f => { f.g.visible = false; }); both({ anim: 'cheer', arms: null, flip: 0 }); show.visible = true; W.ticks.delete(open);
      await glide(1000, u => { const s = Math.max(.001, 1 - ease(u)); petals.forEach(w => { w.g.scale.setScalar(s); w.g.position.y = .2 + RAD * s; }); gone.forEach(f => f.g.scale.setScalar(s)); show.scale.setScalar(.001 + ease(cl(u * 1.4)) * (1 + Math.sin(u * PI) * .15)); });
      both({ anim: 'idle' });
    },
  });

  // ---------- cái cân đồng hồ: nhảy lên, quả to rơi xuống, một thứ bé tí làm cân bật tung
  const K = { w: 0, n: 0, nv: 0, p: 0, v: 0, play: false }, PAN = 1.08, DIAL = 4.85;
  const FRUIT = {
    cam: [p => { p.ball(0, .85, 0, .85, '#ff9a2e', { seg: 14 }); p.cyl(0, 1.65, 0, .07, .2, '#4d7a35', { seg: 5 }); p.ball(.25, 1.75, 0, .24, '#57bf62', { seg: 6, sy: .25, sz: .6 }); }, '#ff9a2e'],
    thom: [p => { p.ball(0, .95, 0, .72, '#f2a93b', { seg: 10, sy: 1.3 }); for (let i = 0; i < 18; i++) p.ball(Math.sin(i * 2.4) * .7 * Math.cos((i % 3 - 1) * .6), .95 + (i % 3 - 1) * .5, Math.cos(i * 2.4) * .7 * Math.cos((i % 3 - 1) * .6), .08, '#c97a1e', { seg: 4 }); for (let i = 0; i < 7; i++) p.cone(Math.cos(i * .9) * .2, 1.75, Math.sin(i * .9) * .2, .18, .85, i % 2 ? '#3f9f4a' : '#57bf62', { seg: 4, rz: -Math.cos(i * .9) * .5, rx: Math.sin(i * .9) * .5 }); }, '#f2a93b'],
    dau: [p => { p.ball(0, .95, 0, .85, '#ff3f5e', { seg: 12, sy: .95 }); p.cone(0, .75, 0, .74, .78, '#ff3f5e', { seg: 12, rx: PI }); for (let i = 0; i < 16; i++) p.ball(Math.sin(i * 2.4) * .8, .75 + (i % 3) * .3, Math.cos(i * 2.4) * .8, .06, '#ffe680', { seg: 4 }); for (let i = 0; i < 6; i++) p.ball(Math.sin(i * 1.05) * .4, 1.7, Math.cos(i * 1.05) * .4, .4, '#57bf62', { seg: 5, sy: .2, sz: .5, ry: i * 1.05 + PI / 2 }); }, '#ff3f5e'],
    dua: [p => p.at(0, .85, 0, 0, q => ball(q, .85, 12, 8)), LIME],
  };
  const TINY = [
    p => { p.ball(0, .3, 0, .32, '#ff4f5e', { seg: 9 }); p.cyl(0, .55, 0, .035, .5, '#4d7a35', { seg: 4, rz: -.25 }); p.ball(.28, 1, 0, .16, '#57bf62', { seg: 6, sy: .3 }); },
    p => { for (const s of [-1, 1]) { p.ball(s * .32, .5, 0, .34, '#ff9ec2', { seg: 8, sz: .2, sy: 1.1 }); p.ball(s * .26, .16, 0, .22, '#b48cff', { seg: 7, sz: .2 }); } p.ball(0, .35, 0, .08, SEED, { seg: 6, sy: 4 }); },
    p => { p.ball(0, .28, 0, .2, '#ffffff', { seg: 8, sy: 2.6, sz: .3, rz: .5 }); p.cyl(.18, -.15, 0, .03, .5, '#e8d9b0', { seg: 4, rz: .5 }); },
  ];
  const V2 = ['Hai đứa mình lên cân nào!', 'Nặng quá, nặng quá!', 'Bật tung lên nào!'], E2 = [EN('Jump on the scale!'), EN('So heavy! So heavy!'), EN('Up, up we go!')]; let turn2 = Math.floor(Math.random() * 3);
  C.toy({
    id: 'market2', block: 'market', at: [7.3, -2], icon: '⚖️', name: 'Cái cân nhún nhảy', r: 3.2, lines: () => [...V2, ...E2],
    build(p) {
      p.soft(0, 0, -.25, 3.5, .42, 2, '#ff6b5e', { b: .16, top: '#ff8577' }); p.cyl(0, .38, -.1, .55, .32, '#8d97a8', { seg: 10, open: 1 }); p.box(0, .13, .76, 2.2, .16, .04, '#ffd23f', { flat: 1 });
      p.soft(0, 0, -1.5, 1.1, 3.8, .6, '#ff6b5e', { b: .14 }); p.cyl(0, DIAL, -1.7, 1.42, .4, '#d9483f', { rx: PI / 2, seg: 22 }); p.cyl(0, DIAL, -1.32, 1.28, .06, '#fffaf0', { rx: PI / 2, seg: 22, flat: 1 }); p.ring(0, DIAL, -1.28, 1.34, .1, '#ffd23f', { seg: 24 });
      for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.box(Math.sin(a) * 1.05, DIAL + Math.cos(a) * 1.05 - .09, -1.24, i % 3 ? .06 : .12, .18, .03, i ? '#8a7f99' : '#ff4f5e', { flat: 1 }); }
      for (const s of [-1, 1]) { p.ball(s * .85, DIAL + 1.35, -1.5, .34, '#ffd23f', { seg: 9 }); p.ball(s * .85, DIAL + 1.7, -1.5, .1, '#d9483f', { seg: 6 }); p.ball(s * .42, DIAL - .32, -1.24, .1, '#ff9fb2', { seg: 6, sz: .3 }); }
      p.solid(0, -.45, 3.9, 2.7);
      p.part(0, PAN - .3, -.1, q => { q.soft(0, 0, 0, 4, .3, 1.8, '#e6ebf3', { b: .13, top: '#ffffff' }); q.box(0, .08, .89, 3.4, .12, .05, '#5fb8f3', { flat: 1 }); q.cyl(0, -.12, 0, .42, .16, '#cfd6e2', { seg: 10 }); }, (g, t) => { if (g._y == null) g._y = g.position.y; g.position.y = g._y + (K.play ? K.p : 0); });
      p.part(0, DIAL, -1.2, q => { q.box(0, -.22, 0, .13, 1.12, .05, '#2b2140', { flat: 1 }); q.ball(0, 0, .03, .17, '#d9483f', { seg: 8, sz: .5 }); }, (g, t) => { g.rotation.z = K.play ? -K.n * 2 * PI : Math.sin(t * 1.7) * .12; });
    },
    async run(m, y) {
      const S = stage(m), { run, put, hop } = S, L = G.KID === 'bean' ? E2 : V2, T = window.THREE, seller = m.npc('nmarket'), n = turn2++, zp = y.z - .05, cam = { x: y.x, y: 2.9, z: y.z, yaw: 0, dist: 13.5, pitch: .16 };
      m.freeze(true); m.shot(cam); C.pal.spot = { x: y.x + 1.1, z: y.z + 2.7 };
      await Promise.all([m.walk(y.x - 1.1, y.z + 2.7), run(600)]); for (let i = 0; i < 25 && Math.hypot(C.pal.x - y.x - 1.1, C.pal.z - y.z - 2.7) > 1; i++) await run(80);
      const [H, B] = S.take(), J = [H, B], both = o => J.forEach(k => put(k, o)); Object.assign(K, { w: 0, n: 0, nv: 0, p: 0, v: 0, play: true });
      const on = [0, 0], things = [], spring = (t, dt) => { for (let i = 0; i < 3; i++) { const d = dt / 3; K.v += ((-.26 * K.w - K.p) * 150 - K.v * 7) * d; K.p = Math.max(-.33, Math.min(.35, K.p + K.v * d)); K.nv += ((K.w - K.n) * 60 - K.nv * 5) * d; K.n += K.nv * d; } J.forEach((k, j) => { if (on[j]) put(k, { y: PAN - .14 + K.p }); }); things.forEach(f => { if (f.k) f.g.position.set(f.k.x, .16 + f.k.y + 2.32, f.k.z); else if (f.stay) f.g.position.y = .14 + PAN + K.p; }); };
      W.ticks.add(spring); m.clean(() => { W.ticks.delete(spring); K.play = false; }); const land = (w, f = 1) => { K.w = w; K.v -= 2.6 * f; noise(.14, 240, .3); note(520, .4, 'sine', .22, 180); }, panY = () => PAN - .14 + K.p;

      // 1. từng bé nhảy lên, vừa nhảy vừa quay mặt lại
      S.tell(L[0]); J.forEach(k => put(k, { yaw: PI })); if (seller) seller.anim = 'wave';
      const bw = G.KID === 'bean' ? [.2, .46] : [.26, .46];
      for (const [j, k] of J.entries()) { await hop(k, { x: y.x + (j ? 1.12 : -1.12), y: panY, z: zp, yaw: j ? 0 : 2 * PI, turn: 1 }, 720, 1.5); k.yaw = 0; on[j] = 1; land(bw[j]); G.sfx('pop'); k.arms = 'wide'; await run(j ? 900 : 700); k.arms = null; }

      // 2. hai quả thật to rơi vào tay
      const names = [['cam', 'thom'], ['dua', 'dau'], ['thom', 'dua']][n % 3];
      for (const [j, k] of J.entries()) {
        const f = m.prop(FRUIT[names[j]][0], k.x, 11, k.z, { shadow: false }); f.c = FRUIT[names[j]][1]; k.a.setMood('wow'); put(k, { anim: 'hold' }); note(1300, .75, 'sine', .14, 420);
        await run(680, u => { f.g.position.set(k.x, mixN(11, .16 + k.y + 2.32, u * u), k.z); f.g.rotation.y = u * 5; }); f.k = k; things.push(f); land(j ? .9 : .68, 1.3); if (!j) S.tell(L[1]); await run(j ? 700 : 850, u => { const s = Math.sin(u * PI * 3) * .12 * (1 - u); f.g.scale.set(1 + s, 1 - s, 1 + s); });
      }
      // 3. một thứ bé tí từ từ bay xuống
      const bug = n % 3 === 1, t1 = m.prop(TINY[n % 3], y.x, 9, zp + .5, { shadow: false }); let wing = 0;
      await run(2100, (u, t) => { const s = Math.sin(t * 3.4) * 1.1 * (1 - u); t1.g.position.set(y.x + s, mixN(8.2, .14 + PAN + K.p, u), zp + .62); t1.g.rotation.z = Math.sin(t * 3.4 + 1) * .4 * (1 - u); if (bug) t1.g.rotation.y = Math.sin(t * 16) * .8 * (1 - u); K.nv += Math.sin(t * 40) * .02; const b = Math.floor(t / .3); if (b !== wing) { wing = b; note(1568 - b * 70, .16, 'sine', .1); } });
      t1.stay = 1; things.push(t1); K.w = 1; K.v -= 1.2; note(1047, .15, 'sine', .2); await run(420);
      for (let i = 0; i < 3; i++) { note(i % 2 ? 1760 : 2093, .25, 'triangle', .2); await run(170, u => { cam.x = y.x + Math.sin(u * PI * 2) * .1; J.forEach((k, j) => { k.x = y.x + (j ? 1.12 : -1.12) + Math.sin(u * 2 * PI) * .06; }); }); }

      // 4. bật tung! hai quả nổ thành mưa quả bé, hai bé lộn vòng rồi nhún mấy cái
      S.tell(L[2]); noise(.4, 700, .35); note(180, .7, 'sine', .35, 1400); G.sfx('win'); K.w = 0; K.v = 9; on[0] = on[1] = 0; cam.y = 4.3; cam.dist = 16.5; J.forEach(k => k.a.setMood('cheer')); if (seller) seller.anim = 'cheer';
      const fly = things.filter(f => f.k).map((f, j) => { const a = f.g.position.clone(); f.k = null; return run(760, u => { f.g.position.set(a.x + (j ? 1 : -1) * 1.2 * u, a.y + 4.6 * (1 - (1 - u) * (1 - u)), a.z); f.g.rotation.x = u * 6; f.g.scale.setScalar(1 + .25 * u); if (u >= 1) { f.g.visible = false; G.sfx('pop'); noise(.18, 1400, .25); S.bits(Array.from({ length: 26 }, (_, i) => { const r = i * 2.4, v = 1 + (i % 6) * .55; return { x: f.g.position.x, y: f.g.position.y + .8, z: a.z + .4, vx: Math.cos(r) * v, vz: 1.4 + Math.abs(Math.sin(r)) * v, vy: 1 + (i % 5) * .9, c: i % 4 ? f.c : '#ffd23f', s: .19 + (i % 3) * .05, stay: 1.4 }; }), new T.SphereGeometry(1, 8, 6), 1); } }); });
      const ta = { x: t1.g.position.x, y: t1.g.position.y }; t1.stay = 0; fly.push(run(1500, u => { t1.g.position.set(ta.x + Math.sin(u * 9) * .5, ta.y + 7 * u, zp + .62); t1.g.rotation.y = u * 14; t1.g.scale.setScalar(1.001 - ease(cl(u * 3 - 2))); }));
      const jump = async (j, h, ms, flip) => { const k = J[j]; await hop(k, { x: y.x + (j ? 1.12 : -1.12), y: panY, z: zp, yaw: flip ? 0 : 2 * PI * (j ? -1 : 1), turn: 1 }, ms, h, { flip }); k.yaw = 0; };
      await Promise.all([...fly, jump(0, 4.6, 1500, 1), jump(1, 4.1, 1440, 1).then(() => {})]); land(.2, 1.6); G.sfx('pop'); cam.y = 3.3; cam.dist = 14.5;
      await run(130, () => J.forEach(k => put(k, { y: panY() }))); K.v = 6; await Promise.all([jump(0, 2.3, 1000, 0), jump(1, 2.3, 1000, 0)]); land(.2, 1.4);
      await run(130, () => J.forEach(k => put(k, { y: panY() }))); K.v = 5; K.w = 0; await Promise.all(J.map((k, j) => hop(k, { x: y.x + (j ? 1.4 : -1.4), y: 0, z: y.z + 3.2, yaw: 0 }, 900, 1.9, { flip: 1 }))); G.sfx('pop'); noise(.12, 260, .25);
      Object.assign(cam, { y: 2.2, z: y.z + 1.6, dist: 12.5, pitch: .24 }); both({ anim: 'cheer', arms: null }); await run(1500); both({ anim: 'idle' }); await S.talked();
    },
  });
})();


// ===== Trò trong phố ở Nhà Khủng Long =====
// museum1: bạn cổ dài. Lượt lẻ: đầu làm thang máy nâng hai bé lên cao, rồi trượt cổ, lưng, đuôi, đuôi hất nhẹ vào đống lá.
//          Lượt chẵn: chạy theo đuôi leo lên lưng, rồi trượt xuống theo cổ, đầu hất nhẹ vào đống lá.
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
  const LEAF = ['#4aa84e', '#6cc95a', '#8fd84f', '#ffc94d', '#ff9f43'], SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047];

  // ---------- đồ dùng chung cho các trò trong file: giờ, nhảy, đặt hai bé vào chỗ bất kỳ
  function kit(m) {
    const T = window.THREE, P = C.player, pal = C.pal, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Y = V(0, 1, 0), dead = new Set(), my = new Set();
    const tick = f => { W.ticks.add(f); my.add(f); return () => { W.ticks.delete(f); my.delete(f); }; };
    // chạy đều trong ms, f(u 0..1, dt); thoát giữa chừng thì tự gỡ
    const flow = (ms, f = () => {}) => m.guard(new Promise(res => { const t0 = C.now; dead.add(res); const off = tick((t, dt) => { const u = Math.min(1, (t - t0) * 1000 / ms); f(u, dt); if (u >= 1) { off(); dead.delete(res); res(); } }); }));
    const ease = u => u * u * (3 - 2 * u), wait = ms => flow(ms), lines = t => { const p = m.say(t); p.catch(() => {}); return p; };
    const yawQ = y => new T.Quaternion().setFromAxisAngle(Y, y), kids = [];
    for (const [who, a] of [[P, C.hero.a], [pal, pal.a]]) {
      const k = { who, a, sink: a.height > 2.1 ? .36 : .31, p: V(), q: new T.Quaternion(), get: null, hop: null };
      // get() trả { p, q }; hop: nhảy từ chỗ cũ tới chỗ mới, h: độ cao, spin: số vòng xoay
      k.go = (get, ms, h = 1.2, spin = 0) => { const a0 = k.p.clone(), q0 = k.q.clone(); k.get = get; k.hop = { a0, q0, u: 0, h, spin }; return flow(ms, u => { if (k.hop) k.hop.u = u; }).then(() => { k.hop = null; }); };
      k.stand = (x, z, yaw = 0, y = .14) => () => ({ p: V(x, y, z), q: yawQ(yaw) });
      k.anim = s => { if (who === P) P.anim = s || 'idle'; else pal.anim = s; };
      k.settle = (x, z, yaw = 0) => { who.x = x; who.z = z; who.yaw = yaw; who.v = 0; if (who === pal) pal.spot = { x, z }; k.get = null; k.a.root.rotation.set(0, yaw, 0); };
      kids.push(k);
    }
    const place = () => { for (const k of kids) { if (!k.get) { k.p.copy(k.a.root.position); k.q.copy(k.a.root.quaternion); continue; } const g = k.get(), h = k.hop; if (h) { const u = h.u; k.p.copy(h.a0).lerp(g.p, u); k.p.y += Math.sin(u * PI) * h.h; k.q.copy(h.q0).slerp(g.q, ease(u)); if (h.spin) k.q.multiply(yawQ(h.spin * 2 * PI * (1 - u))); } else { k.p.copy(g.p); k.q.copy(g.q); } k.a.root.position.copy(k.p); k.a.root.quaternion.copy(k.q); } };
    m.clean(() => { my.forEach(f => W.ticks.delete(f)); for (const k of kids) { k.get = k.hop = null; k.a.root.rotation.set(0, k.who.yaw, 0); k.a.root.position.set(k.who.x, .14, k.who.z); } P.anim = 'idle'; pal.anim = null; dead.forEach(r => r()); });
    // lá bay tung toé, một lượt vẽ cho mỗi chiếc, tự rơi rồi mất
    const burst = (x, y, z, n = 10, cols = LEAF, draw) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + Math.random(), v = 2 + Math.random() * 2.5, up = 4 + Math.random() * 3.5, f = m.prop(draw ? p => draw(p, i) : p => p.ball(0, 0, 0, .3, cols[i % cols.length], { seg: 6, sy: .25, sz: .6 }), x, y, z, { shadow: false }), t0 = C.now, off = tick(t => { const s = t - t0; f.g.position.set(x + Math.cos(a) * v * s, Math.max(.2, y + up * s - 5.5 * s * s), z + Math.sin(a) * v * s); f.g.rotation.set(s * 4 + i, s * 3, 0); f.g.scale.setScalar(clamp((1.7 - s) * 2.5, .01, 1)); if (s > 1.7) { off(); f.remove(); } }); } };
    return { T, V, Y, tick, flow, ease, wait, lines, yawQ, kids, place, burst, hero: kids[0], pal: kids[1] };
  }

  // ---------- uốn hình có sẵn (cổ, đuôi) theo một đường cong: tư thế nghỉ trùng khít hình gốc nên đổi qua lại không giật
  const N = 56;
  function bend(T, part, rest, headY, pivot) {
    const src = part.g.children[0].geometry, geo = src.clone(), mesh = new T.Mesh(geo, C.mat()), A = geo.attributes.position, B = geo.attributes.normal, n = A.count, v = new T.Vector3(), w = new T.Vector3();
    mesh.frustumCulled = false; const curve = new T.CatmullRomCurve3(rest.map(a => new T.Vector3(a[0], a[1], a[2]))), F = Array.from({ length: N + 1 }, () => ({ c: new T.Vector3(), t: new T.Vector3(), a: new T.Vector3(), b: new T.Vector3() })), head = { p: new T.Vector3(...pivot || [0, 0, 0]), q: new T.Quaternion() };
    const frames = pts => {
      pts.forEach((p, i) => curve.points[i].set(p[0], p[1], p[2])); for (let i = 0; i <= N; i++) curve.getPoint(i / N, F[i].c);
      for (let i = 0; i <= N; i++) { const f = F[i]; f.t.copy(F[Math.min(N, i + 1)].c).sub(F[Math.max(0, i - 1)].c).normalize(); if (i) f.a.copy(F[i - 1].a); else f.a.set(0, 0, 1); f.a.addScaledVector(f.t, -f.a.dot(f.t)).normalize(); f.b.crossVectors(f.t, f.a); }
    };
    frames(rest); const id = new Int16Array(n), L = new Float32Array(n * 3), M = new Float32Array(n * 3);
    // ống cổ là mảnh liền chứa đỉnh thấp nhất: luôn uốn theo cổ, kể cả đoạn chui trong đầu; các mảnh khác ở trên cao thì gắn cứng vào đầu
    const own = Int32Array.from({ length: n }, (_, i) => i), root = i => { while (own[i] !== i) i = own[i] = own[own[i]]; return i; }, ix = geo.index; for (let i = 0; i < ix.count; i += 3) { const a = root(ix.getX(i)); own[root(ix.getX(i + 1))] = a; own[root(ix.getX(i + 2))] = a; }
    let low = 0; for (let i = 1; i < n; i++) if (A.getY(i) < A.getY(low)) low = i; low = root(low);
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(A, i); w.fromBufferAttribute(B, i);
      if (headY != null && v.y > headY && root(i) !== low) { id[i] = -1; v.sub(head.p); L.set([v.x, v.y, v.z], i * 3); M.set([w.x, w.y, w.z], i * 3); continue; }
      let k = 0, best = 1e9; for (let j = 0; j <= N; j++) { const d = v.distanceToSquared(F[j].c); if (d < best) { best = d; k = j; } } const f = F[k]; v.sub(f.c); id[i] = k; L.set([v.dot(f.a), v.dot(f.t), v.dot(f.b)], i * 3); M.set([w.dot(f.a), w.dot(f.t), w.dot(f.b)], i * 3);
    }
    const R = u => { const f = clamp(u, 0, 1) * (rest.length - 1), k = Math.min(rest.length - 2, Math.floor(f)), e = f - k, s = e * e * (3 - 2 * e); return rest[k][3] * (1 - s) + rest[k + 1][3] * s; };
    return { mesh, geo, head, R, F,
      pose(pts) {
        frames(pts); const a = A.array, b = B.array;
        for (let i = 0; i < n; i++) { const j = i * 3; if (id[i] < 0) { v.set(L[j], L[j + 1], L[j + 2]).applyQuaternion(head.q).add(head.p); w.set(M[j], M[j + 1], M[j + 2]).applyQuaternion(head.q); } else { const f = F[id[i]]; v.copy(f.c).addScaledVector(f.a, L[j]).addScaledVector(f.t, L[j + 1]).addScaledVector(f.b, L[j + 2]); w.set(0, 0, 0).addScaledVector(f.a, M[j]).addScaledVector(f.t, M[j + 1]).addScaledVector(f.b, M[j + 2]); } a[j] = v.x; a[j + 1] = v.y; a[j + 2] = v.z; b[j] = w.x; b[j + 1] = w.y; b[j + 2] = w.z; }
        A.needsUpdate = B.needsUpdate = true;
      } };
  }

  // ---------- tư thế của cổ (toạ độ khu): 0 nghỉ, 1 vươn chéo lên cao, 2 ngang, 3 cúi sát đất; [x, y, z, bán kính]
  const NO = [7.6, 5.4, -6.9], TO = [12.8, 4.55, -10.6];
  const NECK = [
    { pts: [[8.7, 4.9, -7.7, 1.5], [7.7, 5.8, -6.9, 1.3], [6.8, 7.6, -6.15, .98], [6.4, 9.8, -5.85, .78], [6.45, 11.9, -5.85, .68], [6.25, 13.6, -5.5, .72]], h: [6.15, 14.15, -5.15], r: [0, 0] },
    { pts: [[8.7, 4.9, -7.7], [7.6, 6, -6.9], [6.1, 7.7, -6], [4.5, 9.4, -5.2], [2.9, 11, -4.5], [1.6, 12.3, -4]], h: [1.15, 12.75, -3.75], r: [-.5, .05] },
    { pts: [[8.7, 4.9, -7.7], [7.6, 5.9, -6.8], [6, 6.4, -5.7], [4, 6.6, -4.6], [2, 6.7, -3.6], [.3, 6.8, -2.9]], h: [-.2, 7.2, -2.65], r: [-.5, .1] },
    { pts: [[8.7, 4.9, -7.7], [7.6, 5.75, -6.8], [6, 5.2, -5.5], [4.4, 3.7, -4.2], [3, 2.2, -3.1], [2, 1.3, -2.3]], h: [1.55, 1.42, -2], r: [-.4, .06] },
  ];
  const TAIL = {
    rest: [[11.8, 4.65, -9.9, 1], [12.8, 4.55, -10.6, .8], [14.1, 4.05, -11.2, .58], [15.4, 3.75, -11, .38], [16.3, 4.25, -10.1, .2], [16.4, 5.05, -9.5, .05]],
    jump: [[11.8, 4.65, -9.9], [12.9, 4.5, -10.5], [14.4, 3.8, -10.3], [15.5, 3.3, -9.3], [15.9, 3.4, -8], [15.8, 4.1, -6.9]],
    flick: [[11.8, 4.65, -9.9], [12.9, 4.5, -10.5], [14.4, 4.1, -10.3], [15.5, 4.3, -9.3], [15.9, 5.3, -8.2], [15.7, 6.5, -7.4]],
    ground: [[11.8, 4.65, -9.9], [12.9, 4.4, -10.5], [14.4, 3.4, -10], [15, 2.1, -8.6], [14.4, .95, -7], [13.2, .3, -5.6]],
  };
  // sống lưng: z trong hệ của thân -> điểm trên mặt da
  const BACK = [[1.5, 6.95], [.4, 7.02], [-.9, 6.98], [-2.1, 6.62], [-3.1, 6]].map(([z, y]) => [10 + z * Math.sin(-.95), y, -8.6 + z * Math.cos(-.95)]);

  let turn = 0;
  const V1 = ['Bạn cổ dài cúi xuống đón mình kìa!', 'Cao quá! Thấy cả thành phố!', 'Trượt thôi! Vèo!'], E1 = [EN('Hello, big dinosaur!'), EN('Wow! So high!'), EN('Slide down! Whee!')];
  const V2 = ['Mình leo lên đuôi bạn cổ dài nhé!', 'Trượt cổ thôi! Vèo!'], E2 = [EN('Up, up, up the tail!'), EN('Slide down! Whee!')];

  C.toy({
    id: 'museum1', block: 'museum', at: [4.6, -2], icon: '🦕', name: 'Cưỡi bạn cổ dài', r: 3.8, lines: () => [...V1, ...E1, ...V2, ...E2],
    async run(m) {
      const K = kit(m), { T, V, Y, flow, ease, wait, lines, hero, pal, kids } = K, b = C.blocks.museum, X = x => b.x + x, Z = z => b.z + z, bean = G.KID === 'bean', way = turn++ % 2, P = C.player;
      const [np, tp] = b.parts, rel = (a, o) => [a[0] - o[0], a[1] - o[1], a[2] - o[2], a[3]];
      const neck = bend(T, np, NECK[0].pts.map(a => rel(a, NO)), 7.55, rel(NECK[0].h, NO)), tail = bend(T, tp, TAIL.rest.map(a => rel(a, TO)));
      const gN = new T.Group(), gT = new T.Group(); gN.add(neck.mesh); gT.add(tail.mesh); gN.position.set(X(NO[0]), .13 + NO[1], Z(NO[2])); gT.position.set(X(TO[0]), .13 + TO[1], Z(TO[2])); C.scene.add(gN); C.scene.add(gT); np.g.visible = tp.g.visible = false;
      m.clean(() => { np.g.visible = tp.g.visible = true; for (const g of [gN, gT]) C.scene.remove(g); neck.geo.dispose(); tail.geo.dispose(); });
      // trạng thái của bạn cổ dài
      const D = { a: 0, nod: 0, sway: 0, t0: TAIL.rest, t1: TAIL.rest, tw: 1, calm: 1, tcalm: 1 }, np6 = NECK[0].pts.map(() => [0, 0, 0]), tp6 = TAIL.rest.map(() => [0, 0, 0]), eu = new T.Euler(0, 0, 0, 'YXZ');
      const cr = (p0, p1, p2, p3, u) => .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
      const mix = f => { const i = clamp(Math.floor(D.a), 0, 2), u = D.a - i, g = k => f(NECK[clamp(k, 0, 3)]); return cr(g(i - 1), g(i), g(i + 1), g(i + 2), u); };
      const shape = t => {
        for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) np6[i][k] = mix(n => n.pts[i][k]) - NO[k] + (i > 1 && k !== 0 ? Math.sin(t * 1.7 + i * .5) * .05 * (i - 1) * D.sway : 0) + (k === 1 ? D.nod * i * i / 25 : 0);
        for (let k = 0; k < 3; k++) neck.head.p.setComponent(k, mix(n => n.h[k]) - NO[k] + (k ? Math.sin(t * 1.7 + 2.6) * .22 * D.sway : 0) + (k === 1 ? D.nod * 1.12 : 0)); eu.set(mix(n => n.r[1]) - D.nod * .25, mix(n => n.r[0]) + Math.sin(t * 1.1) * .07 * D.sway, 0); neck.head.q.setFromEuler(eu); neck.pose(np6);
        gN.rotation.set(np.g.rotation.x * D.calm, np.g.rotation.y * D.calm, np.g.rotation.z * D.calm);
        for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) tp6[i][k] = D.t0[i][k] + (D.t1[i][k] - D.t0[i][k]) * D.tw - TO[k]; tail.pose(tp6); gT.rotation.set(tp.g.rotation.x * D.tcalm, tp.g.rotation.y * D.tcalm, 0);
      };
      const neckTo = (a, ms) => { const a0 = D.a, c0 = D.calm, c1 = a === 0 ? 1 : 0; return flow(ms, u => { const e = ease(u); D.a = a0 + (a - a0) * e; D.calm = c0 + (c1 - c0) * e; D.sway = 1 - D.calm; }); };
      const tailTo = (p, ms) => { const now = tp6.map(a => a.map((v, k) => v + TO[k])), c0 = D.tcalm, c1 = p === TAIL.rest ? 1 : 0; D.t0 = now; D.t1 = p; D.tw = 0; return flow(ms, u => { D.tw = ease(u); D.tcalm = c0 + (c1 - c0) * D.tw; }); };

      // đường trượt trên da: từ đỉnh đầu, qua cổ, lưng, tới chót đuôi. s: quãng đường tính từ đầu
      const seat = () => { const q = neck.head.q.clone().multiply(K.yawQ(-.32)); return { p: V(0, 1.2, -.6).applyQuaternion(q).add(neck.head.p).add(gN.position), q }; };
      const NU = [.93, .82, .69, .55, .42, .3], TU = [.3, .48, .66, .82, .96], pts = Array.from({ length: 1 + NU.length + BACK.length + TU.length }, () => V()), cv = new T.CatmullRomCurve3(pts), Q = 72, dp = Array.from({ length: Q + 1 }, () => V()), len = new Float32Array(Q + 1);
      const skin = (o, u, g, out) => { const f = o.F[Math.round(u * N)]; out.copy(Y).addScaledVector(f.t, -f.t.y).normalize().multiplyScalar(o.R(u)).add(f.c).add(g.position); };
      const track = () => { let i = 0; pts[i++].copy(seat().p); for (const u of NU) skin(neck, u, gN, pts[i++]); for (const a of BACK) pts[i++].set(X(a[0]), a[1] + .13, Z(a[2])); for (const u of TU) skin(tail, u, gT, pts[i++]); for (let j = 0; j <= Q; j++) { cv.getPoint(j / Q, dp[j]); len[j] = j ? len[j - 1] + dp[j].distanceTo(dp[j - 1]) : 0; } };
      const f1 = V(), up = V(), sd = V(), bas = new T.Matrix4();
      // dir: 1 mặt quay về đuôi, -1 mặt quay về đầu; lean: nghiêng theo dốc bao nhiêu; bump: nhún qua gai lưng
      const on = (k, o) => () => { const s = clamp(o.s + (o.base ? spine[0] : 0), 0, len[Q]); let j = 1; while (j < Q && len[j] < s) j++; const e = (s - len[j - 1]) / (len[j] - len[j - 1] || 1), p = dp[j - 1].clone().lerp(dp[j], e); f1.copy(dp[Math.min(Q, j + 2)]).sub(dp[Math.max(0, j - 3)]).normalize(); up.copy(Y).addScaledVector(f1, -f1.y).normalize().lerp(Y, 1 - o.lean).normalize(); f1.multiplyScalar(o.dir); f1.addScaledVector(up, -f1.dot(up)).normalize(); sd.crossVectors(up, f1); const q = new T.Quaternion().setFromRotationMatrix(bas.makeBasis(sd, up, f1)); p.addScaledVector(up, (o.y || 0) - (o.sit === false ? 0 : k.sink)); return { p, q }; };
      const spine = [0, 0]; const mark = () => { let j = 0; while (j < Q && dp[j].distanceTo(pts[1 + NU.length]) > .5) j++; spine[0] = len[j]; while (j < Q && dp[j].distanceTo(pts[4 + NU.length]) > .5) j++; spine[1] = len[j]; };
      const bump = s => { const u = (s - spine[0]) / (spine[1] - spine[0]); return u > 0 && u < 1 ? .1 + Math.abs(Math.sin(u * PI * 3)) * .4 : 0; };
      K.tick(t => { shape(t); track(); mark(); K.place(); }); shape(C.now); track(); mark();

      const hum = (f = 98) => { note(f, .8, 'triangle', .3, f * 1.5); setTimeout(() => C.busy && note(f * 1.5, .6, 'triangle', .25, f * 1.12), 420); };
      const pile = (x, z) => { const h = m.prop(p => { p.ball(0, .1, 0, 1.9, '#5bbf50', { seg: 10, sy: .3, sz: .8 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .35 + (i % 9) * .19; p.ball(Math.cos(a) * r, .62 - r * r * .14 + (i % 3) * .05, Math.sin(a) * r * .8, .36, LEAF[i % 5], { seg: 5, sy: .22, sz: .55, ry: a, rz: .35 }); } }, X(x), 0, Z(z), { sr: 1.9 }); h.g.scale.setScalar(.01); return { size: (a, c, ms) => flow(ms, u => { const e = ease(u); h.g.scale.setScalar(a + (c - a) * e + Math.sin(u * PI) * .15 * c); }), g: h.g }; };
      // bay vào đống lá rồi bật ra đứng trước đống lá
      const land = async (k, x, z, outX, outZ, h, ms, spin) => { k.anim('cheer'); await k.go(k.stand(X(x), Z(z), 0, .4), ms, h, spin); G.sfx('pop'); noise(.35, 2200, .2); K.burst(X(x), .6, Z(z), 7); await k.go(k.stand(X(outX), Z(outZ)), 480, 1.1); k.settle(X(outX), Z(outZ)); };
      const L = bean ? [E1, E2][way] : [V1, V2][way];
      m.freeze(true);

      if (way === 0) {
        // ---- đầu làm thang máy
        m.shot({ x: X(4), z: Z(-3), y: 4.5, yaw: 0, dist: 19, pitch: .2 }); C.pal.spot = { x: X(5.7), z: Z(.5) }; hum();
        const said = lines(L[0]); await Promise.all([m.walk(X(3.4), Z(.6)), neckTo(3, 2100)]); P.yaw = -2.2; C.pal.yaw = -2.2; m.shot({ x: X(3), z: Z(-2), y: 2.3, yaw: 0, dist: 13, pitch: .24 }); await said;
        const o = { s: 2.6, dir: -1, lean: .75 }; G.sfx('pop'); const h1 = hero.go(seat2(hero), 650, 1.5).then(() => { hero.anim('sit'); note(330, .2, 'sine', .3, 660); }); await wait(260); G.sfx('pop'); await Promise.all([h1, pal.go(on(pal, o), 650, 1.5).then(() => { pal.anim('sit'); note(392, .2, 'sine', .3, 784); })]); await wait(250);
        // nâng lên cao, mỗi bậc một nốt
        let step = -1; m.shot({ x: X(3.4), z: Z(-4), y: 8, yaw: .12, dist: 19, pitch: .1 }); await Promise.all([neckTo(1, 3000), flow(2900, u => { const i = Math.floor(ease(u) * 8); if (i !== step) { step = i; note(SCALE[i], .3, 'triangle', .22); } if (u > .6) m.shot({ x: X(2.6), z: Z(-4), y: 11.6, yaw: .2, dist: 13, pitch: .12 }); })]);
        const said2 = lines(L[1]); hero.anim('wave'); await wait(500); pal.anim('wave');
        // gật gù vài cái, mỗi lần mỗi khác
        const nod = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < nod; i++) { note(220 + i * 60, .3, 'sine', .3, 440 + i * 80); await flow(620, u => { D.nod = Math.sin(u * 2 * PI) * .75; }); } D.nod = 0; await said2;
        const heap = pile(12, -1.4); heap.size(.01, 1, 500).catch(() => {}); tailTo(TAIL.jump, 900).catch(() => {});
        // quay lưng lại rồi trượt: bạn ngồi sau xuống trước
        m.shot({ x: X(6.5), z: Z(-6), y: 8.6, yaw: .1, dist: 19, pitch: .16 }); const said3 = lines(L[2]), a = { s: 0, dir: 1, lean: .8, y: 0 }, c = { s: 2.6, dir: 1, lean: .8, y: 0 }; G.sfx('pop'); await Promise.all([hero.go(on(hero, a), 520, .7), pal.go(on(pal, c), 520, .7)]); hero.anim('sit'); pal.anim('sit'); await wait(200);
        note(1200, 1.6, 'sine', .2, 260); noise(1.8, 900, .12); let v = 1, n = -1; const end = len[Q] - .25; let offPal = null, offHero = null;
        await m.guard(new Promise((res, rej) => { m.clean(res); const off = K.tick((t, dt) => {
          v = Math.min(10.5, v + 7.5 * dt); a.s += v * dt; if (!offPal) c.s = a.s + 2.6 - .7 * Math.min(1, a.s / 4); a.y = bump(a.s); c.y = bump(c.s); const i = Math.floor(clamp((a.s - spine[0]) / (spine[1] - spine[0]), -.01, 1.01) * 4); if (i !== n) { n = i; if (i > 0 && i < 5) note(SCALE[i + 4], .16, 'square', .1, SCALE[i + 4] * 1.4); }
          m.shot({ x: hero.p.x * .55 + X(8.5) * .45, z: Z(-5.5), y: hero.p.y * .6 + 3, yaw: .1, dist: 15.5, pitch: .17 });
          const fling = (k, x, ox) => { noise(.5, 700, .16); note(300, .6, 'sine', .25, 1100); return land(k, x, -1.4, ox, 1, 4.2, 1150, 1); };
          if (!offPal && c.s >= end) { c.s = end; offPal = fling(pal, 13, 13.4); tailTo(TAIL.flick, 220).then(() => tailTo(TAIL.jump, 260)).catch(() => {}); m.shot({ x: X(12.6), z: Z(-3), y: 4, yaw: .05, dist: 17, pitch: .2 }); }
          else if (offPal && !offHero && a.s >= end) { a.s = end; offHero = fling(hero, 11.2, 10.9); tailTo(TAIL.flick, 220).then(() => wait(200)).then(() => tailTo(TAIL.rest, 900)).catch(() => {}); off(); Promise.all([offPal, offHero]).then(res, rej); }
          if (offPal) m.shot({ x: X(12.4), z: Z(-3), y: 4, yaw: .05, dist: 17, pitch: .2 });
        }); }));
        G.sfx('win'); hero.anim('cheer'); pal.anim('cheer'); await Promise.all([said3, wait(900), neckTo(0, 2000), heap.size(1, .01, 700)]); hum(110);
      } else {
        // ---- leo đuôi lên lưng, trượt xuống theo cổ
        m.shot({ x: X(12), z: Z(-5), y: 3.6, yaw: .15, dist: 15, pitch: .22 }); C.pal.spot = { x: X(11.4), z: Z(-3.2) }; hum(); const said = lines(L[0]); await Promise.all([m.walk(X(13), Z(-3.4)), tailTo(TAIL.ground, 1700)]); P.yaw = C.pal.yaw = PI; await said;
        const a = { s: len[Q] - .3, dir: -1, lean: .25, y: 0, sit: false }, c = { ...a }; G.sfx('pop'); await hero.go(on(hero, a), 420, .8); hero.anim('run');
        // chạy lên đuôi, mỗi bước một nốt; em theo sau
        let n = -1, joined = false; const s0 = a.s, s1 = spine[0] + .5; await flow(2700, u => {
          a.s = s0 + (s1 - s0) * u; a.y = bump(a.s) * .55; c.s = Math.min(s0, a.s + 1.7); c.y = bump(c.s) * .55; const i = Math.floor(u * 10); if (i !== n) { n = i; note(SCALE[i], .2, 'triangle', .24); }
          if (!joined && a.s < s0 - 1.6) { joined = true; pal.go(on(pal, c), 380, .8).then(() => pal.anim('run')).catch(() => {}); } if (u > .35) m.shot({ x: X(9.5), z: Z(-6), y: 6.6, yaw: .12, dist: 14.5, pitch: .2 });
        });
        hero.anim('cheer'); pal.anim('cheer'); a.y = c.y = 0; G.sfx('star'); hum(130); await wait(700); tailTo(TAIL.rest, 1200).catch(() => {});
        // cổ hạ xuống thành cầu trượt
        Object.assign(a, { sit: true, lean: .8, y: -.02, base: 1, s: .5 }); Object.assign(c, { sit: true, lean: .8, y: .02, base: 1, s: 2.2 }); hero.anim('sit'); pal.anim('sit'); m.shot({ x: X(5), z: Z(-4), y: 4.8, yaw: .05, dist: 17, pitch: .2 }); const heap = pile(-1.6, 1); heap.size(.01, 1, 600).catch(() => {});
        await flow(1800, u => { D.a = 3 * ease(u); D.calm = 1 - ease(u); D.sway = 1 - D.calm; }); a.base = c.base = 0; a.s = spine[0] + .5; c.s = a.s + 1.7;
        const said2 = lines(L[1]); note(1100, 1.3, 'sine', .2, 280); noise(1.4, 900, .12); let v = .8, off1 = null, off2 = null; const end = 1.7;
        await m.guard(new Promise((res, rej) => { m.clean(res); const off = K.tick((t, dt) => {
          v = Math.min(8.5, v + 6 * dt); if (!off1) a.s -= v * dt; c.s -= v * dt; a.y = bump(a.s); c.y = bump(c.s); m.shot({ x: X(3), z: Z(-2.5), y: 3.6, yaw: .05, dist: 16, pitch: .22 });
          const fling = (k, x, ox) => { noise(.5, 700, .16); note(300, .6, 'sine', .25, 1100); flow(420, u => { D.nod = Math.sin(u * PI) * .9; }).catch(() => {}); return land(k, x, 1, ox, 3.2, 3.4, 1050, 1); };
          if (!off1 && a.s <= end) { a.s = end; off1 = fling(hero, -2.4, -3); } if (off1 && !off2 && c.s <= end) { c.s = end; off2 = fling(pal, -.8, -.4); off(); Promise.all([off1, off2]).then(res, rej); }
        }); }));
        G.sfx('win'); hero.anim('cheer'); pal.anim('cheer'); await Promise.all([said2, wait(900), neckTo(0, 2200), heap.size(1, .01, 700)]); hum(110);
      }
      hero.anim('idle'); pal.anim(null); await wait(300);
      function seat2(k) { return () => { const s = seat(); s.p.addScaledVector(V(0, 1, 0).applyQuaternion(s.q), -k.sink); return s; }; }
    },
  });

  // ---------- museum2: đào hố cát, xương nhiều màu bay lên, ráp thành bạn khủng long xương nhỏ rồi cùng nhảy. Mỗi lần một bạn khác
  const V3 = ['Đào lên xem có gì nào!', 'Ô! Bạn khủng long nhỏ biết nhảy!', 'Tạm biệt bạn nhé!'], E3 = [EN('Dig, dig, dig!'), EN('Look! A dancing dinosaur!'), EN('Bye-bye, little dino!')];
  const INK = '#2b2140', KIND = [['#ff7a4d', '#ffb347', '#ffe58a'], ['#3f8fe0', '#6cc4ff', '#c9ecff'], ['#9b6bf0', '#ff8fc0', '#ffd3e6']];
  // các mảnh xương, vẽ quanh khớp: { at: chỗ của khớp trên bạn khủng long, draw }
  const bones = kind => {
    const [c1, c2, BONE] = KIND[kind], b8 = { seg: 8 }, stick = (p, x, y, z, h, r = .13) => { p.cyl(x, y - h, z, r, h, BONE, { seg: 7 }); for (const s of [-1, 1]) { p.ball(x + s * r * .8, y, z, r * 1.25, BONE, { seg: 6 }); p.ball(x + s * r * .8, y - h, z, r * 1.25, BONE, { seg: 6 }); } };
    const leg = s => ({ n: 'leg', s, at: [s * .48, 1.15, 0], draw: p => { stick(p, 0, 0, 0, .85, .14); p.soft(0, -1.15, .16, .46, .26, .72, c1, { b: .1 }); for (const t of [-1, 0, 1]) p.ball(t * .15, -1.03, .52, .08, '#ffffff', { seg: 5 }); } });
    const arm = s => ({ n: 'arm', s, at: [s * .62, 1.95, .38], draw: p => { stick(p, 0, 0, 0, .5, .09); p.ball(0, -.6, .03, .15, c1, { seg: 6 }); } });
    return [leg(-1), leg(1),
      { n: 'hip', at: [0, 1.3, -.05], draw: p => { p.ball(0, 0, 0, .5, BONE, { seg: 9, sy: .7 }); p.ball(0, .02, .3, .22, c1, b8); } },
      { n: 'tail', at: [0, 1.35, -.45], draw: p => { for (let i = 0; i < 6; i++) p.ball(0, -.08 * i + i * i * .035, -.32 * i, .27 - i * .032, i % 2 ? c2 : BONE, { seg: 7 }); } },
      { n: 'rib', at: [0, 1.7, .1], draw: p => { for (let i = 0; i < 4; i++) p.ball(0, i * .24 - .05, -.32 + i * .06, .17, i % 2 ? c2 : BONE, { seg: 7 }); for (let i = 0; i < 3; i++) p.ring(0, i * .25 + .02, .05, .5 - Math.abs(i - 1) * .06, .075, BONE, { rx: PI / 2 + .15, seg: 14 }); if (kind === 2) for (let i = 0; i < 3; i++) p.cone(0, i * .27 - .02, -.42, .14, .42, c1, { seg: 5, rx: -1.2 }); } },
      arm(-1), arm(1),
      { n: 'head', at: [0, 2.62, .28], draw: p => {
        p.ball(0, .42, 0, .72, BONE, { seg: 14, sy: .9 }); p.ball(0, .2, .56, .56, BONE, { seg: 12, sy: .62, sz: 1.15 }); p.ball(0, .02, .46, .47, c2, { seg: 10, sy: .5, sz: 1.2 });
        for (const s of [-1, 1]) { p.ball(s * .33, .62, .5, .25, '#ffffff', { seg: 10 }); p.ball(s * .34, .64, .68, .13, INK, b8); p.ball(s * .34 + .05, .7, .79, .045, '#ffffff', { seg: 5 }); p.ball(s * .5, .22, .72, .13, '#ff9fb2', { seg: 7, sz: .5 }); p.ball(s * .12, .38, 1.15, .045, INK, { seg: 5 }); }
        p.raw(new p.T.TorusGeometry(.24, .035, 5, 10, PI - .8).rotateZ(PI + .4), 0, .22, 1.17, 1, 1, 1, '#a8434f', { flat: 1 });
        if (kind === 0) for (let i = 0; i < 3; i++) p.cone(0, .98 - i * .1, .1 - i * .32, .15, .42, c1, { seg: 6, rx: -.35 * i });
        if (kind === 1) { p.ball(0, .72, -.28, 1, c1, { seg: 14, sz: .16, sy: .85, rx: -.25 }); for (let i = 0; i < 5; i++) { const a = .35 + i * .61; p.ball(Math.cos(a) * .95, .75 + Math.sin(a) * .78, -.4, .13, c2, { seg: 6 }); } for (const s of [-1, 1]) p.cone(s * .32, .92, .3, .11, .55, '#ffffff', { seg: 6, rx: .5 }); p.cone(0, .48, .95, .1, .32, '#ffffff', { seg: 6, rx: .3 }); }
        if (kind === 2) { p.ball(0, 1.05, -.42, .26, c1, { seg: 9, sz: 2.4, rx: .55 }); p.ball(0, 1.42, -.98, .19, c2, { seg: 7 }); }
      } }];
  };
  const TUNE = [[523, 659, 784, 659, 880, 784, 659, 523], [392, 523, 659, 784, 659, 523, 587, 523], [659, 587, 523, 587, 659, 784, 880, 1047]];
  let turn2 = Math.floor(Math.random() * 3);

  C.toy({
    id: 'museum2', block: 'museum', at: [-9, -1.1], icon: '🦴', name: 'Đào xương khủng long', r: 3.4, lines: () => [...V3, ...E3],
    async run(m) {
      const K = kit(m), { T, V, flow, ease, wait, lines, yawQ, hero, pal, kids } = K, b = C.blocks.museum, X = x => b.x + x, Z = z => b.z + z, L = G.KID === 'bean' ? E3 : V3, kind = turn2++ % 3, P = C.player;
      const eu = new T.Euler(0, 0, 0, 'YXZ'), quat = (x, y, z) => new T.Quaternion().setFromEuler(eu.set(x, y, z)), S = { dig: 0, tool: 0 };
      m.freeze(true); m.shot({ x: X(-12), z: Z(-2.4), y: 1.9, yaw: .85, dist: 11.5, pitch: .36 }); C.pal.spot = { x: X(-10.6), z: Z(-1.1) }; const said = lines(L[0]); await m.walk(X(-13.7), Z(-1.1)); await wait(250);
      // xẻng: hai tay cầm, cúi xuống xúc rồi hất lên
      const HOME = [[-13.7, -1.1, 2.4], [-10.6, -1.1, -2.4]], spades = kids.map((k, i) => m.prop(p => { p.cyl(0, -.55, 0, .06, 1.35, '#8a5a34', { seg: 7 }); p.box(0, .78, 0, .34, .1, .1, '#8a5a34'); p.soft(0, -.98, 0, .44, .52, .1, i ? '#ff8a5c' : '#4d9de0', { b: .045 }); }, X(-12), -4, Z(-1), { shadow: false }));
      const grip = K.tick(() => {
        K.place(); if (!S.tool) return; kids.forEach((k, i) => { for (const [arm, z] of [[k.a.rig.armL, -.35], [k.a.rig.armR, .35]]) arm.rotation.set(-1.05 + S.dig * .55, 0, z); const g = spades[i].g, d = V(0, .95 - S.dig * .3, .72).applyQuaternion(k.q).add(k.p); g.position.copy(d); g.quaternion.copy(k.q).multiply(quat(-.15 - S.dig * .75, 0, 0)); g.scale.setScalar(S.tool); });
      });
      kids.forEach((k, i) => { const [x, z, y] = HOME[i]; k.settle(X(x), Z(z), y); k.get = () => ({ p: V(X(x), .14, Z(z)), q: quat(Math.max(-.12, S.dig * .32), y, 0) }); });
      note(440, .15, 'triangle', .25, 660); await flow(300, u => { S.tool = Math.max(.01, u); });
      // các mảnh xương: k 0 ở trong cát, 1 bay vòng vòng, 2 đã ráp
      const B = bones(kind).map((d, i) => ({ d, i, pr: m.prop(d.draw, X(-12), -5, Z(-3.7), { shadow: false }), up: 0, on: 0, x: -14 + (i * 3.1) % 3.8, a: i / 8 * 2 * PI })), R = { x: -12.2, z: -3.7, y: 0, yaw: 0, roll: 0, jaw: 0, arm: 0, leg: 0, s: 1 }, body = V(), bq = new T.Quaternion();
      const shade = m.prop(() => {}, X(-12), 0, Z(-3.7), { sr: 1.2 }); const cloud = { x: -12.1, y: 4, z: -3.4, r: 1.9 };
      K.tick(t => {
        body.set(X(R.x), .14 + R.y, Z(R.z)); shade.g.position.copy(body); shade.g.visible = B[2].on > .9 && R.y > -.5; bq.copy(quat(0, R.yaw, R.roll));
        for (const o of B) {
          const g = o.pr.g; if (!o.up) { g.visible = false; continue; } g.visible = true; const a = o.a + t * 1.5, u = ease(o.up), p = V(X(o.x + (cloud.x + Math.cos(a) * cloud.r * 1.35 - o.x) * u), -.6 + (cloud.y + .6 + Math.sin(a) * cloud.r * .72) * u + Math.sin(o.up * PI) * 1.2, Z(-3.7 + (cloud.z + 3.7) * u)), q = quat(t * 1.3 + o.i, t * 1.1 + o.i, 0);
          if (o.on) { const e = ease(o.on), n = o.d.n, w = n === 'leg' ? R.leg * o.d.s * .55 : n === 'arm' ? -R.arm : n === 'head' ? R.jaw : 0, p2 = V(...o.d.at).multiplyScalar(R.s).applyQuaternion(bq).add(body), q2 = bq.clone().multiply(quat(w, n === 'tail' ? Math.sin(t * 7) * .35 : 0, n === 'arm' ? o.d.s * (.25 + R.arm * .1) : 0)); p.lerp(p2, e); p.y += Math.sin(o.on * PI) * 1.6; q.slerp(q2, e); }
          g.position.copy(p); g.quaternion.copy(q); g.scale.setScalar(Math.min(1, .3 + o.up) * (o.on ? 1 - o.on + o.on * R.s : 1));
        }
      });
      await said;
      // ba nhát xẻng, mỗi nhát vài khúc xương vọt lên
      const get = [[0, 1, 3], [2, 5, 6], [4, 7]];
      for (let r = 0; r < 3; r++) {
        await flow(300, u => { S.dig = -.35 * ease(u); }); await flow(200, u => { S.dig = -.35 + 1.35 * u; }); noise(.25, 1500, .25); note(150, .15, 'triangle', .3, 90); await flow(140);
        for (const x of [-13.2, -11.2]) K.burst(X(x), .4, Z(-3), 6, ['#e8bd7c', '#d9a662', '#f6dba6']); get[r].forEach((i, j) => { flow(750 + j * 130, u => { B[i].up = Math.max(.01, u); }).catch(() => {}); note(SCALE[r * 3 + j], .35, 'triangle', .22, SCALE[r * 3 + j] * 1.5); }); flow(380, u => { S.dig = 1 - 1.25 * ease(u); }).catch(() => {}); if (r === 0) m.shot({ x: X(-12), z: Z(-2.6), y: 2.8, yaw: .85, dist: 12.5, pitch: .24 }); await wait(720);
      }
      flow(300, u => { S.dig *= 1 - u; S.tool = Math.max(.01, 1 - u); }).then(() => { S.tool = 0; spades.forEach(s => { s.g.visible = false; }); }).catch(() => {}); kids.forEach(k => k.anim('cheer')); await wait(650);
      // cả đám xương bay sang sân, ráp từng mảnh theo nốt nhạc; hai bé chạy theo
      const DX = -6.8, DZ = 2.6, SPOT = [[-9.6, 4], [-4, 4]]; Object.assign(R, { x: DX, z: DZ, yaw: 0 }); kids.forEach(k => { k.anim(null); k.get = null; k.a.root.rotation.set(0, k.who.yaw, 0); }); m.shot({ x: X(DX), z: Z(2.6), y: 2.2, yaw: .12, dist: 11.5, pitch: .2 }); C.pal.spot = { x: X(SPOT[1][0]), z: Z(SPOT[1][1]) }; const run = m.walk(X(SPOT[0][0]), Z(SPOT[0][1]));
      flow(1500, u => { const e = ease(u); cloud.x = -12.1 + (DX + 12.1) * e; cloud.z = -3.4 + (DZ + 3.4) * e; cloud.y = 4 + e * .5; }).catch(() => {}); await run; await wait(350); const face = (k, i) => { const y = i ? -.5 : .5; k.settle(X(SPOT[i][0]), Z(SPOT[i][1]), y); }; kids.forEach(face);
      for (let i = 0; i < 8; i++) { flow(420, u => { B[i].on = Math.max(.01, u); }).then(() => { note(SCALE[i], .25, 'triangle', .28); note(SCALE[i] * 2, .12, 'sine', .12); }).catch(() => {}); await wait(210); } await wait(450);
      G.sfx('star'); K.burst(X(DX), 2.6, Z(DZ), 12, ['#ff7aa2', '#ffd23f', '#6cc95a', '#4db8f0', '#b48cff']); const said2 = lines(L[1]); await flow(700, u => { R.y = Math.abs(Math.sin(u * 2 * PI)) * .6; R.arm = Math.sin(u * PI) * 2.4; R.jaw = -Math.sin(u * PI) * .25; }); await said2;
      // nhảy: mỗi lần một thứ tự động tác khác, cả ba cùng làm
      const MOVES = G.shuffle(['hop', 'twist', 'sway', 'spin']), tune = TUNE[Math.floor(Math.random() * 3)], D = { y: 0, yaw: 0, roll: 0 };
      kids.forEach((k, i) => { const [x, z] = SPOT[i], y0 = i ? -.5 : .5, s = i ? -1 : 1; k.get = () => ({ p: V(X(x), .14 + D.y, Z(z)), q: quat(0, y0 + D.yaw * s, D.roll * s) }); });
      for (let r = 0; r < 4; r++) {
        const mv = MOVES[r]; kids.forEach(k => k.anim(mv === 'hop' || mv === 'spin' ? 'cheer' : mv === 'sway' ? 'wave' : null)); let n = -1;
        await flow(1750, u => {
          const i = Math.min(3, Math.floor(u * 4)), h = u * 4 % 1, w = Math.sin(u * 4 * PI); if (i !== n) { n = i; const f = tune[(r % 2) * 4 + i]; note(f, .38, 'triangle', .26); note(f / 2, .3, 'sine', .22); if (i % 2 === 0) noise(.06, 5000, .1); }
          D.y = mv === 'hop' ? Math.sin(h * PI) * .9 : Math.sin(h * PI) * .22; D.yaw = mv === 'spin' ? ease(u) * 2 * PI : mv === 'twist' ? w * .8 : 0; D.roll = mv === 'sway' ? w * .28 : 0;
          R.y = D.y; R.yaw = D.yaw; R.roll = D.roll; R.arm = mv === 'hop' || mv === 'spin' ? 2.3 : 1.1 + w * .9; R.leg = mv === 'sway' ? 0 : Math.sin(u * 8 * PI) * .5; R.jaw = Math.sin(u * 8 * PI) * .12;
        });
      }
      G.sfx('win'); K.burst(X(DX), 3, Z(DZ), 14, ['#ff7aa2', '#ffd23f', '#6cc95a', '#4db8f0', '#b48cff']); kids.forEach((k, i) => { k.anim('wave'); face(k, i); });
      // chào rồi nhảy ùm về hố cát ngủ tiếp
      const said3 = lines(L[2]); await flow(1100, u => { R.leg = 0; R.arm = 2.3 + Math.sin(u * 6 * PI) * .35; R.jaw = Math.sin(u * PI) * .35; R.roll = Math.sin(u * 4 * PI) * .1; }); await said3;
      m.shot({ x: X(-9.2), z: Z(0), y: 2.4, yaw: 0, dist: 16, pitch: .28 }); await flow(250, u => { R.yaw = -1.9 * u; }); note(260, 1, 'sine', .25, 900);
      await flow(1150, u => { R.x = DX + (-12.2 - DX) * u; R.z = DZ + (-3.7 - DZ) * u; R.y = Math.sin(u * PI) * 3.6 - u * 1.2; R.leg = Math.sin(u * 20) * .8; R.s = 1 - .45 * u * u; }); noise(.4, 1200, .25); note(180, .3, 'triangle', .3, 80); K.burst(X(-12.2), .4, Z(-3.4), 12, ['#e8bd7c', '#d9a662', '#f6dba6']);
      await flow(260, u => { R.y = -1.2 - u * 2.2; }); B.forEach(o => { o.up = o.on = 0; }); kids.forEach(k => k.anim(null)); grip(); await wait(700);
    },
  });
})();


// ===== Trò trong phố, khu Nhà Hát: thảm đàn khổng lồ. Cuộn thảm lăn ra thành cây đàn, bé tự bước (hay chạm) phím nào phím đó hát =====
// Không đúng sai: ngôi sao chỉ gợi nốt tiếp theo của một bài đồng dao xưa, bé thích đi đâu cũng ra nhạc. Bé đứng yên thì anh (em) nhảy đàn giúp. Bước ra khỏi thảm là xong.
// Trò thứ hai: loa kèn thổi bong bóng nhạc, hai bé bay một vòng quanh sân khấu.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, EN = C.EN, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);
  const lerpA = (a, b, k) => { const d = ((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; return a + d * k; };
  const RAIN = ['#ff5d6c', '#ff9f43', '#ffd23f', '#57c46a', '#2fc1b8', '#3fa9f5', '#a477e8', '#ff7fb0'], INK = '#2b2140', DEEP = '#4a3580', CREAM = '#fffaf0';
  const NAMES = ['Đồ', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Đố'], HZ = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3], BHZ = [277.2, 311.1, 370, 415.3, 466.2], BLACK = [0, 1, 3, 4, 5];   // phím đen nằm sau phím trắng thứ mấy
  // bốn bài đồng dao, nhạc xưa (đã hết bản quyền): [phím, số phách]
  const TUNES = [
    [[2, 1], [1, 1], [0, 1], [1, 1], [2, 1], [2, 1], [2, 2], [1, 1], [1, 1], [1, 2], [2, 1], [4, 1], [4, 2]],
    [[0, 1], [0, 1], [4, 1], [4, 1], [5, 1], [5, 1], [4, 2], [3, 1], [3, 1], [2, 1], [2, 1], [1, 1], [1, 1], [0, 2]],
    [[2, 1], [2, 1], [3, 1], [4, 1], [4, 1], [3, 1], [2, 1], [1, 1], [0, 1], [0, 1], [1, 1], [2, 1], [1, 2], [0, 2]],
    [[0, 1], [1, 1], [2, 1], [0, 1], [0, 1], [1, 1], [2, 1], [0, 1], [2, 1], [3, 1], [4, 2]],
  ];
  // ba thứ tiếng đàn: dương cầm, chuông, kèn
  const VOICE = [
    (f, v) => { note(f, .95, 'triangle', .34 * v); note(f * 2, .4, 'sine', .08 * v); },
    (f, v) => { note(f * 2, 1.2, 'sine', .22 * v); note(f * 4, .5, 'triangle', .04 * v); note(f * 6, .18, 'sine', .04 * v); },
    (f, v) => { note(f, .5, 'sawtooth', .075 * v); note(f * 1.005, .5, 'square', .05 * v); note(f, .45, 'sine', .14 * v); },
  ];
  let last = { tune: -1, voice: -1 }; const other = (n, k) => { let v; do v = Math.floor(Math.random() * n); while (v === last[k]); return (last[k] = v); };
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const star = () => own('star', T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .5 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 1 }).translate(0, 0, -.15); });
  const tone8 = (p, c, two) => { p.ball(0, 0, 0, .2, c, { seg: 8, sy: .78, rz: .35, flat: 1 }); p.box(.16, .04, 0, .06, .72, .07, c, { flat: 1 }); if (two) { p.ball(.55, 0, 0, .2, c, { seg: 8, sy: .78, rz: .35, flat: 1 }); p.box(.71, .04, 0, .06, .72, .07, c, { flat: 1 }); p.box(.435, .66, 0, .61, .14, .08, c, { flat: 1 }); } else p.box(.27, .56, 0, .26, .14, .07, c, { rz: -.6, flat: 1 }); };

  // ---------- cuộn thảm nằm dọc theo z, bán kính R
  const LZ = 5.8, KW = 2.5, N = 8, R = .72, H = .36, AT = [12.8, 5];
  const roll = p => {
    p.cyl(0, 0, -LZ / 2, R * .9, LZ, DEEP, { rx: PI / 2, seg: 12 });
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.box(Math.sin(a) * R * .86, Math.cos(a) * R * .86, 0, .32, .1, LZ - .1, i % 3 === 2 ? INK : CREAM, { rz: -a, flat: 1 }); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cyl(0, 0, s > 0 ? LZ / 2 - .02 + i * .02 : -LZ / 2 - .06 - i * .02, R * (.88 - i * .27), .08, RAIN[[0, 2, 5][i]], { rx: PI / 2, seg: 12, flat: 1 });
  };

  const V = ['Thảm đàn khổng lồ kìa!', 'Con bước lên phím nào, phím đó hát!', 'Buổi hoà nhạc hay quá!'], E = [EN('Wow! A giant piano!'), EN('Step on the keys!'), EN('What a lovely song!')];
  C.toy({
    id: 'music1', block: 'music', at: AT, icon: '🎹', name: 'Thảm đàn khổng lồ', r: 4.4, lines: () => [...V, ...E],
    build(p) {
      p.solid(0, 0, R * 2.1, LZ);
      p.at(0, R, 0, 0, roll); for (const z of [-1.7, 1.7]) { p.ring(0, R, z, R + .1, .09, '#ff5d6c', { seg: 14 }); p.ball(0, R * 2 + .14, z, .17, '#ffd23f', { seg: 6 }); for (const s of [-1, 1]) p.cone(s * .1, R * 2 + .14, z, .19, .36, '#ff5d6c', { seg: 7, rz: -s * PI / 2 }); }
      for (const z of [-2.5, 2.5]) for (const s of [-1, 1]) p.box(s * .62, 0, z, .24, .3, .4, '#c98a4b');
      // nốt nhạc nhún nhảy trên cuộn thảm để bé nhìn thấy từ xa
      p.part(0, 0, 0, q => { q.at(-.5, 2.1, 0, 0, w => tone8(w, '#a477e8', 1), 1.25); q.at(.1, 2.75, 1.2, 0, w => tone8(w, '#ff9f43'), 1.1); q.at(-.1, 2.6, -1.3, 0, w => tone8(w, '#2fc1b8'), 1.1); }, (g, t) => { g.position.y = .14 + Math.abs(Math.sin(t * 2.6)) * .3; g.rotation.z = Math.sin(t * 2.6) * .06; });
    },
    async run(m, y) {
      const b = C.blocks.music, X = b.x, Z = y.z, X0 = X - KW * N / 2, X1 = X + KW * N / 2, L = G.KID === 'bean' ? E : V, pal = C.pal;
      const edge = Z + LZ / 2 + 1.5, waits = new Set(); let dead = false;
      const until = f => m.guard(new Promise(r => { if (dead) return r(); waits.add({ f, r }); })), wait = ms => { const t = C.now + ms / 1000; return until(() => C.now >= t); }, say = t => m.say(t).catch(() => {});
      let play = VOICE[other(3, 'voice')], tune = TUNES[other(4, 'tune')];

      // ---------- đồ: cuộn thảm đang lăn, nền thảm, 8 phím trắng, 5 phím đen (ẩn tới khi thảm lăn qua)
      const roller = m.prop(roll, y.x, R, Z, { shadow: false }), mat = m.prop(p => { p.box(-(X1 - X0 + .7) / 2, 0, 0, X1 - X0 + .7, .1, LZ + .6, DEEP, { flat: 1 }); for (const s of [-1, 1]) p.box(-(X1 - X0 + .7) / 2, .1, s * (LZ / 2 + .16), X1 - X0 + .7, .05, .16, '#ffd23f', { flat: 1 }); }, X1 + .35, .02, Z, { shadow: false }); mat.g.visible = false;
      const lit = (k, w, l, z, h, c) => { const p = new C.Paint(); p.box(0, h - .02, z, w, .05, l, c, { flat: 1 }); const g = p.mesh(); g.visible = false; k.g.add(g); k.lit = g; };
      const keys = [];
      for (let i = 0; i < N; i++) { const k = m.prop(p => { p.box(0, 0, 0, KW - .1, H, LZ, CREAM); p.box(0, H - .03, LZ / 2 - .3, KW - .1, .04, .5, RAIN[i], { flat: 1 }); p.sign(0, H + .045, LZ / 2 - .72, NAMES[i], { w: 1.7, h: 1, rx: -PI / 2, bg: 'none', fg: INK, board: false }); }, X0 + KW * (i + .5), .1, Z, { shadow: false }); lit(k, KW - .1, LZ, 0, H, RAIN[i]); Object.assign(k, { cx: k.x, cz: Z + .55, top: H, hz: HZ[i], c: i }); keys.push(k); }
      BLACK.forEach((w, j) => { const l = 2.7, k = m.prop(p => { p.box(0, 0, 0, 1.3, H + .28, l, INK, { top: '#5a4d85' }); }, X0 + KW * (w + 1), .1, Z - LZ / 2 + l / 2, { shadow: false }); lit(k, 1.3, l, 0, H + .28, RAIN[(w + 6) % 8]); Object.assign(k, { cx: k.x, cz: k.z, top: H + .28, hz: BHZ[j], c: (w + 6) % 8 }); keys.push(k); });
      for (const k of keys) { k.up = 0; k.t = -9; k.dip = 0; k.g.visible = false; }
      const find = (x, z) => { if (Math.abs(z - Z) > LZ / 2 + .15 || x < X0 - .15 || x > X1 + .15) return -1; if (z < Z - LZ / 2 + 2.6) for (let j = 0; j < 5; j++) if (Math.abs(x - keys[8 + j].cx) < .65) return 8 + j; return clamp(Math.floor((x - X0) / KW), 0, N - 1); };
      const topOf = i => (i < 0 ? 0 : (.1 + keys[i].top) * Math.min(1, keys[i].up) - keys[i].dip);

      // nốt nhạc bay lên từ phím (dùng lại một ít nốt có sẵn)
      const fly = Array.from({ length: 16 }, (_, i) => { const f = m.prop(p => tone8(p, RAIN[i % 8], i > 7), 0, 0, 0, { shadow: false }); f.t = -9; f.g.visible = false; return f; });
      const puff = (c, x, h, z, big = 1) => { const f = fly[c].t < fly[c + 8].t ? fly[c] : fly[c + 8]; Object.assign(f, { t: C.now, fx: x, fy: h, fz: z, big, sw: Math.random() * 6 }); };
      const press = (i, vol = 1) => { const k = keys[i]; k.t = C.now; play(k.hz, vol); puff(k.c, k.cx, 1.2, k.cz - .2); for (const f of fans) f.t = C.now + f.lag; };

      // ngôi sao gợi nốt tiếp theo
      const st = m.prop(p => { p.raw(star(), 0, 0, 0, .62, .62, .62, '#ffd23f', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .17, .06, .22, .075, INK, { seg: 6, flat: 1 }); for (const s of [-1, 1]) p.box(s * .075, -.2, .24, .17, .055, .05, '#a8434f', { flat: 1, rz: s * .55 }); }, 0, 0, 0, { shadow: false }), halo = m.prop(p => p.ring(0, 0, 0, .62, .09, '#ffb800', { rx: PI / 2, seg: 22, flat: 1 }), 0, 0, 0, { shadow: false }); st.g.visible = halo.g.visible = false;
      let steps = [], at = 0, aim = -1, from = null, aimT = 0, rest = 0;
      const next = () => { from = { x: st.g.position.x, z: st.g.position.z }; aimT = C.now; aim = at < steps.length ? steps[at][0] : -1; };
      const newTune = () => { steps = []; for (const [k] of tune) { const l = steps[steps.length - 1]; if (l && l[0] === k) l[1]++; else steps.push([k, 1]); } at = 0; st.g.position.set(X, 5, Z); next(); st.g.visible = halo.g.visible = true; };

      // các bạn nhỏ tới nghe, nhún theo từng nốt
      const fans = [], LOOK = [{ kind: 'frog', top: '#ff9f43' }, { kind: 'rabbit', top: '#3fa9f5' }, { kind: 'duck', top: '#ff7aa2' }, { kind: 'bear', top: '#57c46a' }].sort(() => Math.random() - .5);
      const fan = () => { const i = fans.length; if (i > 3) return; const v = C.villager({ ...LOOK[i], s: .85 }), g = new window.THREE.Group(), x = X + [-3.8, 3.8, -8, 8][i], z = Z - LZ / 2 - 1.7; g.add(v.g); g.position.set(x, .14, z); g.scale.setScalar(.01); C.scene.add(g); C.shadow(g, .8); m.clean(() => { C.scene.remove(g); C.unshadow(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); fans.push({ v, g, x, z, t: -9, lag: i * .05, grow: 1, born: C.now, anim: 'idle' }); G.sfx('pop'); };

      // bóng dưới chân hai bé, nằm trên mặt phím
      const shade = [0, 1].map(() => m.prop(p => p.disc(0, 0, .62, '#9a8fb5', .06, { seg: 18 }), 0, 0, 0, { shadow: false }));

      // ---------- mỗi hình: phím nhún, bé tới phím nào phím đó kêu
      let on = false, cur = -1, air = false, auto = true, act = C.now, hLift = 0, pLift = 0, own2 = false, jump = null, palKey = -1, outT = 0, out = false, spin = 0, rx = null;
      const palTo = (i, vol, done, delay = 0) => { const k = keys[i], busy = P.x > k.cx - KW / 2 && P.x < k.cx + KW / 2, z = busy && P.z > Z - 1.3 ? (P.z < Z + .75 ? P.z + 1.7 : P.z - 1.9) : k.cz, d = hyp(k.cx - pal.x, z - pal.z); jump = { x0: pal.x, z0: pal.z, y0: pLift, x1: k.cx, z1: z, i, vol, done, t0: C.now + delay, d: .34 + d * .022, h: 1 + d * .13 }; };
      const hit = () => { const [k, n] = steps[at]; at++; rest = C.now + n * .27; for (let r = 1; r < n; r++) m.guard(wait(r * 270)).then(() => press(k)).catch(() => {}); if (at % 2 === 0) fan(); aim = -1; const q = at; wait((n - 1) * 270 + 60).then(() => { if (at === q) next(); }).catch(() => {}); };
      const tick = (t, dt) => {
        const soft = 1 - Math.exp(-dt * 20);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i], u = t - k.t, held = on && (cur === i && !air || palKey === i && !jump); k.dip += ((held ? .13 : 0) - k.dip) * soft; k.g.visible = k.up > .01; k.g.scale.y = Math.max(.01, k.up);
          k.g.position.y = .24 - k.dip * .9 - (u < .5 ? Math.sin(Math.min(1, u * 9) * PI) * .05 : 0); k.lit.visible = held || u < .32;
        }
        for (const f of fly) { const u = (t - f.t) / 1.25; f.g.visible = u >= 0 && u < 1; if (!f.g.visible) continue; f.g.position.set(f.fx + Math.sin(u * 5 + f.sw) * .45, f.fy + u * 3.4 * f.big, f.fz); f.g.rotation.z = Math.sin(u * 7 + f.sw) * .25; f.g.scale.setScalar(Math.max(.01, Math.min(1, u * 6) * Math.min(1, (1 - u) * 3)) * 1.5 * f.big); }
        // bé
        if (on) {
          const k = find(P.x, P.z);
          if (P.hop > 0) air = true;
          else if (k !== cur || air) { if (k >= 0) { press(k); if (!auto) act = t; if (k === aim) hit(); else if (!auto && !jump) { const s = k < N ? (k < 6 ? k + 2 : k - 2) : -1; if (s >= 0 && s !== aim) palTo(s, .4, null, .12); } } cur = k; air = false; auto = auto && P.frozen > 0; }
          hLift += (topOf(k) - hLift) * soft; C.hero.a.root.position.y += hLift; C.hero.a.root.rotation.y += spin;
          if (!P.frozen) { const d = Math.max(X0 - P.x, P.x - X1, Math.abs(P.z - Z) - LZ / 2); outT = d > .35 ? outT + dt : 0; if (d > 2.2 || outT > .7) out = true; for (const f of fans) { const ex = P.x - f.x, ez = P.z - f.z, e = hyp(ex, ez); if (e < 1.25 && e > .01) { P.x = f.x + ex / e * 1.25; P.z = f.z + ez / e * 1.25; } } }
        } else { hLift += -hLift * soft; C.hero.a.root.position.y += hLift; }
        // anh (em) nhảy từ phím này sang phím kia
        if (own2) {
          if (jump && t >= jump.t0) {
            const j = jump, u = Math.min(1, (t - j.t0) / j.d); palKey = -1; pal.x = j.x0 + (j.x1 - j.x0) * u; pal.z = j.z0 + (j.z1 - j.z0) * u; pLift = j.y0 + (topOf(j.i) - j.y0) * u; rx = Math.sin(u * PI) * j.h; pal.yaw = lerpA(pal.yaw, hyp(j.x1 - j.x0, j.z1 - j.z0) > .4 ? Math.atan2(j.x1 - j.x0, j.z1 - j.z0) * .6 : 0, soft);
            if (u >= 1) { jump = null; palKey = j.i; rx = 0; if (j.i >= 0) press(j.i, j.vol); if (j.done) j.done(); }
          } else if (!jump) { pLift += (topOf(palKey) - pLift) * soft; pal.yaw = lerpA(pal.yaw, 0, soft * .4); }
          pal.v = 0; pal.spot = { x: pal.x, z: pal.z }; const r = pal.a.root; r.position.set(pal.x, .14 + pLift + (rx || 0), pal.z); r.rotation.y = pal.yaw + spin; if (rx > .15) { const q = pal.a.rig; q.armL.rotation.z = 1.7; q.armR.rotation.z = -1.7; q.legL.rotation.x = -.6; q.legR.rotation.x = .3; }
        }
        shade.forEach((s, i) => { const o = i ? pal : P, l = i ? pLift : hLift, h = i ? rx || 0 : P.hop > 0 ? 1 : 0; s.g.visible = on && l > .12 && (i || cur >= 0); s.g.position.set(o.x, .1 + l, o.z); s.g.scale.setScalar(1 - Math.min(.5, h * .3)); });
        for (const f of fans) { const u = (t - f.t) / .3, s = clamp((t - f.born) * 3.5, .01, 1); f.v.pose(f.anim, t + f.lag * 9); f.g.scale.setScalar(f.grow ? s : Math.max(.01, f.g.scale.x - dt * 4)); if (!f.grow && f.g.scale.x < .05) f.g.visible = false; f.g.position.y = .14 + (u > 0 && u < 1 ? Math.sin(u * PI) * .42 : 0); f.g.rotation.y = Math.sin(t * 2 + f.lag * 20) * .12; }
        if (st.g.visible) { const g = st.g, u = clamp((t - aimT) / .42, 0, 1); if (aim >= 0) { const k = keys[aim]; g.position.set(from.x + (k.cx - from.x) * u, 1.75 + Math.sin(u * PI) * 1.1 + Math.sin(t * 4) * .14, Z + .35); halo.g.position.set(k.cx, .1 + topOf(aim) + .12, Z + .35); halo.g.scale.setScalar(.85 + Math.sin(t * 6) * .16); } g.scale.setScalar(aim < 0 ? Math.max(.01, g.scale.x - dt * 5) : Math.min(1.15, g.scale.x + dt * 6)); halo.g.visible = aim >= 0 && u >= 1; g.rotation.y = Math.sin(t * 2.4) * .5; }
        for (const w of [...waits]) if (w.f()) { waits.delete(w); w.r(); }
      };
      W.ticks.add(tick);
      // cuộn thảm thật giấu đi trong lúc thảm mở, xong trả về chỗ cũ
      const wall = W.solids.find(s => !s.r && Math.abs((s.x0 + s.x1) / 2 - y.x) < .01 && Math.abs((s.z0 + s.z1) / 2 - y.z) < .01); if (y.g) y.g.scale.setScalar(.001); if (wall) { wall.off = true; C.unbake(); }
      m.clean(() => { dead = true; W.ticks.delete(tick); if (y.g) y.g.scale.setScalar(1); if (wall) { wall.off = false; C.unbake(); } P.anim = 'idle'; pal.anim = null; C.halt(); waits.forEach(w => w.r()); });

      // ---------- mở màn: hai bé đứng phía trước, thảm lăn sang trái, từng phím bật lên và hát
      const view = { x: X, z: Z - .7, y: .8, yaw: 0, dist: 19.5, pitch: .52 };
      m.freeze(true); C.noCar = true; m.shot({ ...view, x: X + 3, dist: 17 }); pal.spot = { x: X1 - 3.6, z: edge + .3 }; await m.walk(X1 - 1.2, edge); P.yaw = PI * .95; P.anim = pal.anim = 'cheer'; say(L[0]);
      const lay = async (dir, ms) => {
        let n = dir > 0 ? 0 : N; const end = X0 - .55, a = y.x; mat.g.visible = true;
        await m.tween(ms, u => {
          const v = dir > 0 ? u : 1 - u, x = a + (end - a) * v, r = R * (1 - .72 * v); roller.g.position.set(x, .14 + r + .1, Z); roller.g.rotation.z = (a - x) / .55; roller.g.scale.set(r / R, r / R, 1); mat.g.scale.x = clamp((X1 + .35 - x) / (X1 - X0 + .7), .001, 1); mat.g.visible = mat.g.scale.x > .002;
          for (const k of keys) { const w = clamp((k.cx - .9 - x) / 1.5, 0, 1); k.up = dir > 0 ? w + Math.sin(w * PI) * .35 : w; }
          const c = keys.slice(0, N).filter(k => k.up > .3).length; if (dir > 0 && c > n) { n = c; press(N - n, .7); } else if (dir < 0 && c < n) { n = c; play(HZ[N - 1 - n], .35); }
        });
      };
      m.shot(view); await lay(1, 2300); await m.tween(260, u => roller.g.scale.set(.28 * (1 - u) + .001, .28 * (1 - u) + .001, 1)); roller.g.visible = false; G.sfx('correct'); P.anim = 'idle'; pal.anim = null;

      // ---------- lên đàn: bước vào là phím hát ngay, rồi thả cho bé tự đi
      on = true; own2 = true; palTo(6, .5); await Promise.all([m.walk(keys[4].cx, Z + .55), until(() => !jump)]); P.yaw = 0; auto = false; act = C.now; newTune(); m.freeze(false); say(L[1]);
      const me = { get x() { return P.x; }, get z() { return P.z; }, h: 1.3, px: 52, fn: () => C.jump() };                                                   // chạm vào chính mình: nhảy một cái, phím dưới chân kêu lại
      let said = false;
      while (!out) {
        W.taps = [me];
        await until(() => out || at >= steps.length || aim >= 0 && !jump && C.now - act > 4.2 && C.now - aimT > .3);
        if (out) break;
        if (at < steps.length) { const k = aim; if (cur === k) { auto = true; C.jump(); await until(() => out || P.hop <= 0 && !air); auto = false; } else { palTo(k, 1, () => { if (aim === k) hit(); }); await until(() => out || !jump); } continue; }
        // ---------- hết bài: cả cây đàn tự ngân lại bài vừa chơi, hai bé và các bạn cùng nhảy
        await until(() => out || C.now > rest); if (out) break; await wait(500); if (out) break;
        m.freeze(true); W.taps = null; st.g.visible = halo.g.visible = false; while (fans.length < 4) { fan(); await wait(110); } P.yaw = 0; P.anim = pal.anim = 'cheer'; fans.forEach(f => { f.anim = 'cheer'; }); m.shot({ x: X, z: Z - 3, y: 3.4, yaw: 0, dist: 21, pitch: .3 });
        for (const [k, n] of tune) { press(k); if (k > 1 && n > 1) play(HZ[k] / 2, .5); await wait(n * 235); }
        for (let i = 0; i < N; i++) { press(i, .7); fly[i + 8].t = -9; puff(i, keys[i].cx, 1.4, Z - 1, 1.5); if (i % 2 === 0) spin = 0; await wait(70); }
        for (const i of [0, 2, 4, 7]) { keys[i].t = C.now + .1; play(HZ[i], .6); } noise(.5, 5000, .06); G.burst(innerWidth / 2, innerHeight * .35); if (!said) { said = true; say(L[2]); } await m.tween(900, u => { spin = u * 2 * PI; }); spin = 0; await wait(700);
        P.anim = 'idle'; pal.anim = null; fans.forEach(f => { f.anim = 'idle'; });
        if (C.now - act > 16) break;                                                                                                                      // bé đứng yên từ nãy: tự kết thúc
        play = VOICE[other(3, 'voice')]; tune = TUNES[other(4, 'tune')]; m.shot(view); for (const i of [0, 2, 4, 7, 4, 2]) { keys[i].t = C.now; play(HZ[i], .6); await wait(95); } newTune(); m.freeze(false);
      }

      // ---------- ra khỏi thảm: chào nhau, thảm cuộn lại
      while (P.frozen) m.freeze(false); m.freeze(true); W.taps = null; st.g.visible = halo.g.visible = false; aim = -1; auto = true; jump = null; for (const f of fans) { f.anim = 'wave'; }
      if (!said) say(L[2]); m.shot({ ...view, dist: 18 }); const clear = P.z > Z + LZ / 2 + .7 || P.x < X0 - 1.6 || P.z < Z - LZ / 2 - 1.1 && P.x < X1;
      const px = clamp(P.x, X0 + 1, X1 - 2); own2 = false; palKey = -1; pal.spot = { x: px + (px > X ? -3.2 : 3.2), z: edge + .5 }; const p0 = pLift + (rx || 0), off = (t, dt) => { pLift += -pLift * Math.min(1, dt * 14); if (find(pal.x, pal.z) >= 0) pLift = Math.max(pLift, topOf(find(pal.x, pal.z))); if (pLift > .01) pal.a.root.position.y += pLift; }; pLift = p0; W.ticks.add(off); m.clean(() => W.ticks.delete(off));
      if (!clear) await m.walk(px, edge); const t0 = C.now; await until(() => C.now - t0 > 2 || pal.z > Z + LZ / 2 + .4); P.yaw = PI; on = false; cur = -1; P.anim = pal.anim = 'wave';
      fans.forEach(f => { f.grow = 0; }); roller.g.visible = true; await lay(-1, 1300); mat.g.visible = false; roller.g.visible = false; if (y.g) y.g.scale.setScalar(1); G.sfx('pop'); await m.tween(320, u => { if (y.g) y.g.scale.set(1 + Math.sin(u * PI) * .12, 1 - Math.sin(u * PI) * .16, 1); }); P.anim = 'idle'; pal.anim = null;
    },
  });

  // ==================== 2. LOA KÈN THỔI BONG BÓNG NHẠC: hai bé bay trong bong bóng, chạm là bong bóng hát nốt tiếp theo ====================
  const V2 = ['Loa kèn thổi bong bóng kìa!', 'Con chạm để bong bóng hát nhé!', 'Bay cùng nốt nhạc, thích quá!'], E2 = [EN('Look! Big bubbles!'), EN('Tap to sing!'), EN('We can fly! Hooray!')];
  const BR = 1.5, TINT = [['#7fd8ff', '#ffb3dc'], ['#b9a2ff', '#9ff0c8'], ['#ffd98a', '#8fd0ff']]; let tint = 0;
  C.toy({
    id: 'music2', block: 'music', at: [11.8, -1], icon: '🎺', name: 'Bong bóng nhạc', r: 3.4, lines: () => [...V2, ...E2],
    async run(m, y) {
      const T = window.THREE, b = C.blocks.music, X = b.x, Z = b.z, L = G.KID === 'bean' ? E2 : V2, pal = C.pal, HA = C.hero.a, PA = pal.a, col = TINT[tint++ % 3], way = tint % 2 ? 1 : -1;
      const play = VOICE[other(2, 'voice')], tune = TUNES[other(4, 'tune')], MX = X + 13.78, MY = 3.35, MZ = Z - 1.8;                      // miệng loa kèn của khu phố
      const waits = new Set(); let dead = false, btn = null, press = null; const until = f => m.guard(new Promise(r => { if (dead) return r(); waits.add({ f, r }); })), wait = ms => { const t = C.now + ms / 1000; return until(() => C.now >= t); }, say = t => m.say(t).catch(() => {});

      // ---------- bong bóng: vỏ trong, viền luôn quay về máy quay, đốm sáng
      const junk = [], keep = o => { junk.push(o); return o; }, ball = keep(new T.SphereGeometry(1, 22, 14)), rim = keep(new T.RingGeometry(.93, 1, 40)), glint = keep(new T.CircleGeometry(.1, 12));
      const film = (c, o) => keep(new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })), white = film('#ffffff', .9);
      const bubble = c => {
        const g = new T.Group(), f = new T.Group(); g.add(new T.Mesh(ball, film(c, .11))); f.add(new T.Mesh(rim, film(c, .85)));
        for (const [x, y1, sx, sy, r] of [[-.52, .56, 1.9, 1, .75], [-.72, .28, .8, .8, 0], [.55, -.55, 1.5, .6, .75]]) { const d = new T.Mesh(glint, white); d.position.set(x, y1, .3); d.scale.set(sx, sy, 1); d.rotation.z = r; f.add(d); }
        g.add(f); g.visible = false; C.scene.add(g); m.clean(() => C.scene.remove(g)); return { g, f, sq: 0, t: -9 };
      };
      const big = [bubble(col[0]), bubble(col[1])], small = Array.from({ length: 8 }, (_, i) => { const o = bubble(RAIN[i]), p = new C.Paint(); p.at(-.12, -.28, 0, 0, w => tone8(w, RAIN[i], i % 3 === 1), .95); const n = p.mesh(); n.traverse(k => k.geometry && keep(k.geometry)); o.g.add(n); o.n = n; return o; });
      const ripple = [0, 1, 2].map(() => { const r = m.prop(p => p.ring(0, 0, 0, 1, .045, '#fff3b0', { seg: 22, flat: 1 }), MX, MY, MZ, { shadow: false }); r.g.visible = false; r.g.rotation.set(-.35, -.3, 0); r.t = -9; return r; });
      let si = 0, ri = 0; const blow = (x, y1, z, vx = 0, i = si++ % 8) => { const o = small[i]; Object.assign(o, { t: C.now, x, y: y1, z, vx, sw: Math.random() * 6 }); return o; }, toot = (f, to) => { note(f, .5, 'sawtooth', .07, to); note(f, .5, 'triangle', .2, to); ripple[ri++ % 3].t = C.now; };

      // ---------- mỗi hình
      const S = { fly: false, h: null, p: null, each: null }, cam = { x: X + 11.6, z: Z + .4, y: 2.2, yaw: -.5, dist: 11, pitch: .24 };
      const float = (a, o, q, t, s) => { a.root.position.set(o.x, o.y - 1.12, o.z); a.root.rotation.y = Math.sin(t * .9 + s) * .45 + q.spin; a.root.rotation.z = Math.sin(t * 1.7 + s) * .1; const r = a.rig; r.armL.rotation.z = 1.35 + Math.sin(t * 3 + s) * .3; r.armR.rotation.z = -1.35 + Math.sin(t * 3 + s) * .3; r.legL.rotation.x = Math.sin(t * 4 + s) * .4; r.legR.rotation.x = -Math.sin(t * 4 + s) * .4; };
      const place = (o, x, y1, z, s, t) => { const k = Math.exp(-(t - o.t) * 5) * Math.sin((t - o.t) * 22) * .11; o.g.visible = s > .01; o.g.position.set(x, y1, z); o.g.scale.set(s * (1 + k), s * (1 - k), s); o.f.quaternion.copy(C.cam.quaternion); };
      const tick = (t, dt) => {
        if (S.each) S.each(t, dt);
        if (S.fly) { P.x = S.h.x; P.z = S.h.z; pal.x = S.p.x; pal.z = S.p.z; pal.v = 0; pal.spot = { x: S.p.x, z: S.p.z }; float(HA, S.h, big[0], t, 0); float(PA, S.p, big[1], t, 2); place(big[0], S.h.x, S.h.y, S.h.z, BR, t); place(big[1], S.p.x, S.p.y, S.p.z, BR, t); }
        for (const q of big) q.spin = t - q.t < .8 ? (1 - Math.cos((t - q.t) / .8 * PI)) * PI : 0;
        for (const o of small) { const u = (t - o.t) / 2.6; if (u >= 1 || u < 0) { o.g.visible = false; continue; } const s = Math.min(1, u * 5) * (u > .94 ? 1 + (u - .94) * 6 : 1) * .62; o.g.visible = true; o.g.position.set(o.x + o.vx * u + Math.sin(u * 6 + o.sw) * .4, o.y + u * 3, o.z + u * .6); o.g.scale.setScalar(s); o.f.quaternion.copy(C.cam.quaternion); o.n.rotation.z = Math.sin(t * 3 + o.sw) * .25; }
        for (const r of ripple) { const u = (t - r.t) / .7; r.g.visible = u >= 0 && u < 1; r.g.scale.setScalar(.7 + u * .9); r.g.position.set(MX - u * .5, MY + u * .3, MZ + u * 1.5); }
        for (const w of [...waits]) if (w.f()) { waits.delete(w); w.r(); }
      };
      W.ticks.add(tick);
      const down = e => { if (press && C.on && (e.target === btn || e.target.tagName === 'CANVAS')) { e.stopPropagation(); press(); } }; C.el.addEventListener('pointerdown', down, true);
      const button = v => { if (btn) { btn.remove(); btn = null; } if (v) { btn = document.createElement('button'); btn.className = 'CT-b CT-act'; btn.textContent = v; C.el.appendChild(btn); } };
      m.clean(() => { dead = true; W.ticks.delete(tick); C.el.removeEventListener('pointerdown', down, true); button(null); HA.root.rotation.z = PA.root.rotation.z = 0; P.anim = 'idle'; pal.anim = null; C.halt(); junk.forEach(o => o.dispose()); waits.forEach(w => w.r()); });

      // ---------- hai bé đứng trước loa, loa thổi ra hai quả bong bóng to
      const A = { x: X + 10.6, z: Z + 1.4 }, OFF = 3.15; m.freeze(true); C.noCar = true; m.shot(cam); pal.spot = { x: A.x - OFF, z: A.z }; await m.walk(A.x, A.z);
      const near = C.now; await until(() => hyp(pal.x - A.x + OFF, pal.z - A.z) < .7 || C.now - near > 2.5); P.yaw = pal.yaw = .75; say(L[0]);
      for (const [f, g] of [[196, 262], [262, 330], [330, 523]]) { toot(f, g); blow(MX - .3, MY - .3, MZ + .6, -2.5); await wait(330); }
      const grow = async (i, to) => { toot(i ? 392 : 294, i ? 784 : 587); const o = big[i]; await m.tween(1050, u => { const s = .25 + (BR - .25) * Math.min(1, u * 1.15); place(o, MX + (to.x - MX) * u, MY + (1.26 - MY) * u + Math.sin(u * PI) * 1.1, MZ + .4 + (to.z - MZ - .4) * u, s, C.now); }); o.t = C.now; note(700, .18, 'sine', .2, 1100); };
      const hx = P.x, hz = P.z, qx = pal.x, qz = pal.z; await grow(0, { x: hx, z: hz }); S.each = t => place(big[0], hx, 1.26, hz, BR, t); await grow(1, { x: qx, z: qz }); S.each = null;

      // ---------- bay: lên cao, lượn ngang mặt đàn và sân khấu, hai quả xoay quanh nhau, đáp xuống giữa sân
      const V3 = (x, y1, z) => new T.Vector3(X + x, y1, Z + z), path = new T.CatmullRomCurve3(way > 0 ? [new T.Vector3(hx, 1.26, hz), V3(10.4, 4, 1.4), V3(6.5, 7.2, .4), V3(0, 6.2, .2), V3(-4.5, 7.6, .6), V3(-6, 6, 4), V3(-1.5, 4.4, 5.6), V3(2, 1.26, 6)] : [new T.Vector3(hx, 1.26, hz), V3(10.2, 4, 1.4), V3(5, 5.4, 3), V3(-2, 7.4, .3), V3(1.5, 8, .2), V3(6.8, 7, .4), V3(5.5, 4.4, 4.6), V3(2, 1.26, 6)], false, 'centripetal');
      const o0 = { x: qx - hx, z: qz - hz }, pos = new T.Vector3(), smooth = (a, c, u) => { const v = clamp((u - a) / (c - a), 0, 1); return v * v * (3 - 2 * v); }, DUR = 14.5, t0 = C.now; S.h = { x: hx, y: 1.26, z: hz }; S.p = { x: qx, y: 1.26, z: qz };
      const seq = tune.map(n => n[0]); let ni = 0, nt = t0 + .9;
      const sing = v => { const i = seq[ni++ % seq.length], o = big[v ? 0 : ni % 2]; play(HZ[i], v ? 1 : .55); if (v) o.t = C.now; const s = v || ni % 2 ? S.h : S.p; blow(s.x + (Math.random() - .5) * 2, s.y + .9, s.z - 1.5, (Math.random() - .5) * 3, i); nt = C.now + (v ? .95 : .62); };
      S.each = t => {
        const u = smooth(0, 1, (t - t0) / DUR) * .35 + clamp((t - t0) / DUR, 0, 1) * .65, k = smooth(0, .12, u) * (1 - smooth(.9, 1, u)), a = PI + way * 2 * PI * smooth(.22, .78, u), w = smooth(0, .15, u); path.getPoint(u, pos);
        const bob = Math.sin(t * 2.2) * .22 * k; S.h = { x: pos.x, y: pos.y + bob, z: pos.z }; const ox = Math.cos(a) * OFF, oy = Math.sin(a) * OFF * .98; S.p = { x: pos.x + o0.x * (1 - w) + ox * w, y: Math.max(1.26, pos.y + oy * w - bob), z: pos.z + o0.z * (1 - w) };
        cam.x = pos.x - 1.4 * w + (o0.x / 2) * (1 - w); cam.y = Math.max(2, pos.y * .92); cam.z = pos.z; cam.yaw = -.5 * (1 - w); cam.dist = 11 + 3.5 * k; cam.pitch = .24 - .08 * k; if (t > nt && u < .96) sing(false);
      };
      S.fly = true; note(220, .8, 'sine', .15, 520); press = () => sing(true); button('🎵'); wait(700).then(() => say(L[1])).catch(() => {});
      await until(() => C.now - t0 >= DUR);

      // ---------- chạm đất: bong bóng nổ nhẹ thành nốt nhạc
      press = null; button(null); S.fly = false; S.each = null; HA.root.rotation.z = PA.root.rotation.z = 0; P.yaw = pal.yaw = 0; P.anim = pal.anim = 'cheer'; m.shot({ x: P.x - OFF / 2, z: P.z, y: 2.3, yaw: 0, dist: 12, pitch: .26 });
      const pop = async (i, x, z) => { note(500 + i * 200, .14, 'sine', .3, 1500); noise(.07, 3000, .15); for (let k = 0; k < 4; k++) blow(x + (k - 1.5) * .8, 1.2 + (k % 2) * .6, z - 1.3, (k - 1.5) * 2, i * 4 + k); await m.tween(150, u => { place(big[i], x, 1.26, z, BR * (1 + u * .16), C.now); }); big[i].g.visible = false; };
      await pop(0, P.x, P.z); await wait(180); await pop(1, pal.x, pal.z); G.sfx('win'); say(L[2]); await wait(2100); P.anim = 'idle'; pal.anim = null; await wait(350);
    },
  });
})();


// ===== Trò trong phố, Công Viên: đi vòng quay lên đỉnh ngắm cả thành phố (park1), đoàn tàu trượt vòi chú voi (park2) =====
// Lúc chơi, bé chạm vào màn hình thì có bóng bay hoặc bong bóng bay lên kèm một nốt nhạc. Không chạm trò vẫn tự chạy tới hết.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), mix = (a, b, u) => a + (b - a) * u, ease = u => u * u * (3 - 2 * u);
  const RAIN = ['#ff7a6b', '#ff9f43', '#ffcb45', '#7ed957', '#5fd0b5', '#5fb8f3', '#b48cff', '#ff9ec4'], CREAM = '#fff6e2', SUN = '#ffcb45', INK = '#2b2140';
  const SONG = [523, 587, 659, 784, 880, 1047, 1175, 1319], tune = (i, d = .4, v = .15) => G.BK && G.BK.note(SONG[(i % 8 + 8) % 8], d, 'triangle', v), hiss = (d, f, v) => G.BK && G.BK.noise(d, f, v);
  const quiet = p => { p.catch(() => {}); return p; }, V3 = (x, y, z) => new window.THREE.Vector3(x, y, z);
  // mỗi lần chơi một kiểu, đủ hết các kiểu rồi mới lặp lại
  const pick = n => { let i = Math.floor(Math.random() * n); return () => (i = (i + 1) % n); };

  // chạy đều trong ms mili giây theo giờ của phố; bỏ dở thì dừng ngay, không gọi f nữa
  const runner = m => { let dead = false; m.clean(() => { dead = true; }); return (ms, f = () => {}) => m.guard(new Promise(res => { const t0 = C.now, k = t => { if (dead) { C.W.ticks.delete(k); return res(); } const u = Math.min(1, (t - t0) * 1000 / ms); f(u); if (u >= 1) { C.W.ticks.delete(k); res(); } }; C.W.ticks.add(k); })); };

  // ---------- hai bé: trò quyết định chỗ và dáng, hết trò thì trả về cho khung
  function kids(m, run) {
    const P = C.player, mk = (a, me) => ({ a, me, on: false, pos: V3(0, 0, 0), yaw: 0, tx: 0, tz: 0, look: 0, arms: '', hip: (G.KID === 'bean') === me ? .4 : .5, anim(v) { if (me) P.anim = v || 'idle'; else C.pal.anim = v || null; } });
    const L = [mk(C.hero.a, true), mk(C.pal.a, false)];
    const apply = t => { for (const k of L) { if (!k.on) continue; const r = k.a.rig; k.a.root.position.copy(k.pos); k.a.root.rotation.set(k.tx, k.yaw, k.tz); r.head.rotation.y = k.look; if (k.arms) for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { if (k.arms === 'wave' && s < 0) continue; j.rotation.x = -.25; j.rotation.z = s * (2.5 + sin(t * 11 + s) * .22); } } };
    m.clean(() => { C.halt(); for (const k of L) { k.on = false; k.anim(); k.a.rig.head.rotation.y = 0; k.a.root.rotation.set(0, k.me ? P.yaw : C.pal.yaw, 0); } });
    for (const k of L) {
      k.take = () => { if (k.on) return; k.pos.copy(k.a.root.position); k.yaw = k.me ? P.yaw : C.pal.yaw; k.on = true; };
      // quay người theo đường ngắn nhất
      const turn = y => { let d = (y - k.yaw) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; const a = k.yaw; return u => { k.yaw = a + d * u; }; };
      k.hop = (to, yaw, ms, arc, anim) => { k.take(); k.anim(anim); const p0 = k.pos.clone(), q = turn(yaw), tx = k.tx; return run(ms, u => { k.pos.lerpVectors(p0, to, u); k.pos.y += sin(u * PI) * arc; k.tx = tx * (1 - u); q(ease(u)); }); };
      k.walk = async (pts, v = 6) => { k.take(); k.anim('run'); for (const p of pts) { const p0 = k.pos.clone(), q = turn(Math.atan2(p.x - p0.x, p.z - p0.z)); await run(Math.max(60, p0.distanceTo(p) / v * 1000), u => { k.pos.lerpVectors(p0, p, u); q(Math.min(1, u * 2.2)); }); } k.anim(); };
    }
    L.apply = apply; return L;
  }
  // đợi hai bé đi tới chỗ đứng
  async function gather(m, run, a, b) { C.pal.spot = b; await m.walk(a.x, a.z); for (let i = 0; i < 12 && Math.hypot(C.pal.x - b.x, C.pal.z - b.z) > 1.5; i++) await run(130); }

  // ---------- nhiều vật nhỏ bay (bóng bay, bong bóng, cát, giấy màu): một lượt vẽ. o: { draw(p), colors, g: rơi, sway, glass }
  function flock(m, n, o) {
    const T = window.THREE, p = new C.Paint(); o.draw(p); const geo = p.mesh().children[0].geometry, mat = o.glass ? new T.MeshLambertMaterial({ transparent: true, opacity: .55, emissive: '#5a7d9a', depthWrite: false }) : C.mat(), I = new T.InstancedMesh(geo, mat, n), M = new T.Matrix4(), Q = new T.Quaternion(), S = V3(0, 0, 0), E = new T.Euler(), col = new T.Color(), L = Array.from({ length: n }, () => ({ t: 9, life: 1, p: V3(0, -50, 0), v: V3(0, 0, 0), s: 1, r: 0 })); let i = 0;
    I.frustumCulled = false; M.makeScale(0, 0, 0); for (let k = 0; k < n; k++) { I.setMatrixAt(k, M); I.setColorAt(k, col.set(o.colors[k % o.colors.length])); } C.scene.add(I);
    const tick = (t, dt) => { for (let k = 0; k < n; k++) { const d = L[k]; d.t += dt; const u = d.t / d.life; if (u < 1) { d.v.y -= (o.g || 0) * dt; d.p.addScaledVector(d.v, dt); if (o.sway) { d.p.x += sin(t * 2 + d.r) * o.sway * dt; E.set(0, 0, sin(t * 2.4 + d.r) * .12); } else E.set(t * 3 + d.r, d.r, t * 2); } const s = u < 1 && d.p.y > .2 ? d.s * Math.min(1, u * 6) * Math.min(1, (1 - u) * 5) * Math.max(0, Math.min(1, (d.p.distanceTo(C.cam.position) - 4.5) / 3)) : 0;   // sát máy quay thì nhỏ lại, khỏi che hai bé
      M.compose(d.p, Q.setFromEuler(E), S.setScalar(s)); I.setMatrixAt(k, M); } I.instanceMatrix.needsUpdate = true; };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); C.scene.remove(I); geo.dispose(); if (o.glass) mat.dispose(); I.dispose(); });
    return (x, y, z, vx, vy, vz, life, s) => { const d = L[i++ % n]; d.p.set(x, y, z); d.v.set(vx, vy, vz); d.t = 0; d.life = life; d.s = s; d.r = Math.random() * 6; };
  }
  const BALLOON = { colors: RAIN, sway: .7, draw: p => { p.ball(0, 0, 0, .5, '#ffffff', { seg: 10, sy: 1.18 }); p.cone(0, -.7, 0, .1, .16, '#e8e8e8', { seg: 5 }); p.cyl(0, -1.5, 0, .018, .84, '#ffffff', { seg: 3, open: true }); } };
  const BUBBLE = { colors: ['#ffffff', '#bfefff', '#ffd9f2', '#d9d2ff'], sway: .5, glass: 1, draw: p => p.ball(0, 0, 0, .34, '#ffffff', { seg: 10 }) };
  // chạm màn hình: điểm 3D cách máy quay một khoảng d
  function touch(m, d, f) { const cv = C.el.querySelector('.CT-cv'), h = e => { const v = V3(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2, .5).unproject(C.cam).sub(C.cam.position).normalize(); f(C.cam.position.clone().addScaledVector(v, d())); }; cv.addEventListener('pointerdown', h); m.clean(() => cv.removeEventListener('pointerdown', h)); }

  // =============== park1: vòng quay khổng lồ ===============
  const WY = 11, WZ = -11.4, R = 6.7, W0 = .16, ROUND = 2 * PI / W0;                                        // khớp với vòng quay trong city_b_park.js
  const FACE = [['#c98a52', 'round'], ['#ffffff', 'long'], ['#ffb566', 'tri'], ['#ffd84d', 'duck'], ['#b9b4c4', 'round'], ['#ffb3c4', 'tri'], ['#7ed957', 'round'], ['#ff9f43', 'tri']];
  // tay lái vòng quay của khu: off là số giây lệch so với giờ phố. Hết trò thì vòng quay tự chạy nhanh hoặc chậm một chút cho tới khi khớp lại, không giật
  let wh = null;
  function wheel() {
    if (wh) return wh; const ps = C.blocks.park.parts.filter(a => Math.abs(a.x) < .1 && Math.abs(a.y - WY) < .1 && Math.abs(a.z - WZ) < .1); if (ps.length < 2) return null;
    const S = wh = { off: 0, live: false, i: -1, k: 1, to: 1 }, old = ps.map(a => a.tick), box = ps[1];
    let own = null; const mine = g => { if (own) return own; const B = g.userData.base; own = Array.from({ length: 8 }, () => []); for (let v = 0; v < B.length / 3; v++) for (let i = 0; i < 8; i++) { const x = B[v * 3] - cos(i * PI / 4) * R, y = B[v * 3 + 1] - sin(i * PI / 4) * R; if (Math.abs(x) < 1.6 && y > -2.4 && y < 1) { own[i].push(v); break; } } return own; };
    ps[0].tick = (g, t, dt) => {
      if (!S.live) { S.to = 1; const e = ((S.off + ROUND / 2) % ROUND + ROUND) % ROUND - ROUND / 2; S.off = e > 0 ? Math.max(0, e - dt * .7) : Math.min(0, e + dt * 1.2); }
      S.k += Math.sign(S.to - S.k) * Math.min(Math.abs(S.to - S.k), dt * 2.5); old[0](g, t + S.off, dt);
    };
    box.tick = (g, t, dt) => {
      old[1](g, t + S.off, dt); if (S.i >= 0 && S.k < 1) { const A = g.children[0].geometry.attributes.position.array, a = S.i * PI / 4 + (t + S.off) * W0, x = cos(a) * R, y = sin(a) * R, k = S.k; for (const v of mine(g)[S.i]) { A[v * 3] = x + (A[v * 3] - x) * k; A[v * 3 + 1] = y + (A[v * 3 + 1] - y) * k; A[v * 3 + 2] *= k; } }
      if (!S.live && !S.off && S.k === 1) { ps.forEach((a, j) => { a.tick = old[j]; }); wh = null; }
    };
    return S;
  }
  // cabin to cho hai bé, gốc ở trục treo; bạn thú của cabin cũ ngồi giữa
  const LOW = .16;
  function gondola(p, i) { p.at(0, -LOW, 0, 0, () => body(p, i)); p.cyl(0, 0, -1.1, .15, 2.2, SUN, { rx: PI / 2, seg: 8 }); }
  function body(p, i) {
    const c = RAIN[i], [fur, ear] = FACE[i], bead = (x, y, z, r, col, o) => p.ball(x, y, z, r, col, { seg: 6, ...o });
    p.soft(0, -2.24, 0, 3.1, .2, 1.56, c, { b: .08 }); p.box(0, -2.1, -.36, 2.8, .32, .7, CREAM);                               // sàn, ghế
    p.soft(0, -2.2, .72, 3.1, .82, .14, c, { b: .06 }); p.soft(0, -2.2, -.74, 3.1, 1.12, .14, c, { b: .06 }); for (const s of [-1, 1]) p.soft(s * 1.5, -2.2, 0, .12, .5, 1.5, c, { b: .05 });
    p.box(0, -1.42, .72, 3.16, .1, .2, CREAM); p.box(0, -1.12, -.74, 3.16, .1, .2, CREAM); for (let k = 0; k < 5; k++) bead(-1.2 + k * .6, -1.8, .8, .15, k % 2 ? CREAM : SUN, { sz: .4 });
    for (const s of [-1, 1]) for (const z of [-.72, .72]) p.cyl(s * 1.48, -2.1, z, .05, 2.62, CREAM, { seg: 6 });
    for (let k = 0; k < 8; k++) p.box(-1.4 + k * .4, .42, 0, .41, .12, 1.62, k % 2 ? CREAM : c); p.ball(0, .52, 0, 1.55, c, { seg: 14, sy: .34, sz: .5 }); bead(0, 1.1, 0, .18, SUN, { seg: 8 }); 
    const y = -1.5, z = .2; p.ball(0, y, z, .34, fur, { seg: 10 }); for (const s of [-1, 1]) { if (ear === 'long') bead(s * .13, y + .5, z, .1, fur, { sy: 3 }); else if (ear === 'tri') p.cone(s * .2, y + .22, z, .12, .26, fur, { seg: 5 }); else if (ear === 'round') bead(s * .27, y + .27, z, .14, fur); bead(s * .13, y + .05, z + .31, .055, INK); } bead(0, y - .07, z + .33, .08, ear === 'duck' ? '#ff8a2b' : '#ffffff', { sx: 1.3, sy: .7 });
  }
  const V1 = ['Mình lên vòng quay nào!', 'Cao quá! Thấy cả thành phố!', 'Mình bay xuống nhé!'], E1 = [EN("Let's ride the big wheel!"), EN('Wow! We are so high!'), EN('Down we go!')], gift1 = pick(3);
  C.toy({
    id: 'park1', block: 'park', at: [4.3, -5.2], icon: '🎡', name: 'Vòng quay khổng lồ', r: 3, lines: () => [...V1, ...E1],
    async run(m, y) {
      const b = C.blocks.park, X = b.x, Z = b.z + WZ, YY = .13 + WY, L = G.KID === 'bean' ? E1 : V1, P = C.player, S = wheel(); if (!S) return;
      const run = runner(m), K = kids(m, run), [me, pal] = K, at = (x, yy, z) => V3(X + x, yy + .14, b.z + z); let song = 0;
      // chọn cabin sắp xuống tới đáy, đủ lâu để hai bé leo bậc thang
      let A = (C.now + S.off) * W0, job = null; const down = -PI / 2, left = i => ((down - i * PI / 4 - A) % (2 * PI) + 2 * PI) % (2 * PI), i = [0, 1, 2, 3, 4, 5, 6, 7].filter(j => left(j) > .55).sort((p, q) => left(p) - left(q))[0];
      S.live = true; S.i = i; S.to = 0; const ang = () => A + i * PI / 4, gd = m.prop(p => gondola(p, i), X, 0, Z, { shadow: false }); gd.g.scale.setScalar(.01); let grow = .01, grown = 1; m.clean(() => { S.live = false; });
      const seats = [[me, .76], [pal, -.76]], seat = (k, x) => { const w = gd.g.rotation.z, h = -1.78 - LOW - k.hip + .12, z = -.34; return V3(gd.g.position.x + x * cos(w) - h * sin(w), gd.g.position.y + x * sin(w) + h * cos(w), Z + z); };
      const shot = { x: X, z: Z + 2.5, y: 4.2, yaw: 0, dist: 17, pitch: .2 }; let cam = null, sway = 0;
      const tick = (t, dt) => {
        if (job) { const u = Math.min(1, (t - job.t0) / job.D), h = u * u * (3 - 2 * u); A = job.a + job.d * h + job.v0 * job.D * u * (1 - u) * (1 - u) - job.v1 * job.D * u * u * (1 - u); }
        S.off = A / W0 - t; grow += (grown - grow) * (1 - Math.exp(-dt * 7)); const a = ang(); gd.g.position.set(X + cos(a) * R, YY + sin(a) * R, Z); gd.g.rotation.z = sin(t * 1.5) * .05 * sway; gd.g.scale.setScalar(grow);
        for (const [k, x] of seats) if (k.sit) { k.pos.copy(seat(k, x)); k.tz = gd.g.rotation.z; k.yaw = 0; } K.apply(t); if (cam) cam(t, dt);
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const spin = (d, ms, v1 = 0) => { const v0 = job ? job.v1 : W0; job = { a: A, d, v0, v1, t0: C.now, D: ms / 1000 }; return run(ms); };
      const fly = flock(m, 46, BALLOON), balloon = p => { fly(p.x, p.y, p.z, rnd(-.3, .3), rnd(1.6, 2.6), rnd(-.3, .3), rnd(4, 6), rnd(.8, 1.2)); tune(song++); };
      touch(m, () => Math.max(6, C.view.dist - 1), balloon);

      // 1. leo bậc thang hai bên, vào cabin
      m.freeze(true); m.shot(shot); quiet(m.say(L[0])); G.sfx('star'); const land = spin(left(i), 5400);
      await gather(m, run, { x: X + 4.65, z: b.z - 5.9 }, { x: X - 4.65, z: b.z - 5.9 }); P.yaw = PI;
      const STEP = [[4.65, .5, -7.2], [4.65, 1, -7.6], [4.65, 1.5, -8], [4.4, 1.84, -8.5]], DECK = [[2.55, 1.84, -8.75], [2.35, 1.84, -10.5], [2.35, 1.84, WZ]], pt = (s, a) => at(s * a[0], a[1], a[2]);
      const board = async (k, s) => { for (const a of STEP) { await k.hop(pt(s, a), PI, 230, .3, 'walk'); if (k.me) tune(song++, .25, .1); } await k.walk([pt(s, DECK[0])], 5); await run(120, u => { k.yaw = mix(k.yaw, PI, u); }); };
      await Promise.all([board(me, 1), board(pal, -1), land]);
      await Promise.all(seats.map(async ([k, x]) => { const s = k.me ? 1 : -1; await k.walk([pt(s, DECK[1]), pt(s, DECK[2])], 5); await k.hop(seat(k, x), 0, 620, .3, 'sit'); k.sit = true; k.tx = 0; })); G.sfx('pop'); await run(250);

      // 2. lên cao: máy quay bay theo cabin
      hiss(1.2, 500, .05); sway = 1; let yaw = 0, dist = 14, pitch = .16; const top0 = C.now;
      cam = (t, dt) => { shot.x = gd.g.position.x * .8 + X * .2; shot.y = gd.g.position.y - .9; shot.z = Z; const k = 1 - Math.exp(-dt * 1.2); shot.yaw += (yaw - shot.yaw) * k; shot.dist += (dist - shot.dist) * k; shot.pitch += (pitch - shot.pitch) * k; for (const [q, x] of seats) q.look = sin((t - top0) * .8 + x) * .45; };
      yaw = .35; dist = 12; const up = spin(PI, 8200); for (let j = 0; j < 7; j++) { await run(1100); tune(song++, .5, .09); } await up;

      // 3. trên đỉnh: máy quay lượn một vòng quanh cabin để thấy cả thành phố, mỗi lần một món quà
      dist = 11; pitch = .22; const g = gift1(); quiet(m.say(L[1])); me.arms = 'up'; pal.arms = 'wave'; G.sfx('win'); let gift = null, gu = 0; const c0 = gd.g.position.clone();
      if (g === 1) { const birds = Array.from({ length: 7 }, (_, j) => m.prop(p => { const c = ['#ffffff', '#ffd9ec', '#d6ecff'][j % 3]; p.ball(0, 0, 0, .22, c, { seg: 8, sz: 2 }); p.ball(0, .14, .44, .19, c, { seg: 8 }); p.cone(0, .1, .6, .06, .2, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .1, .2, .57, .035, INK, { seg: 5 }); p.part(s * .12, .06, 0, q => q.ball(s * .5, 0, 0, .5, c, { seg: 7, sy: .12, sz: .42 }), (w, t) => { w.rotation.z = s * sin(t * 9 + j) * .6; }); } }, X, -9, Z, { shadow: false })); gift = (u, sx, sz) => birds.forEach((q, j) => { const r = j % 2 ? 1 : -1, n = Math.ceil(j / 2), x = mix(-15, 15, u) - n * 1.5, d = 7 + r * n * 1.1; q.g.position.set(c0.x + sz * x - sx * d, c0.y + 1.6 + sin(C.now * 2 + j) * .25 + n * .2, c0.z - sx * x - sz * d); q.g.rotation.y = Math.atan2(sz, -sx); }); }
      if (g === 2) { const cl = m.prop(p => { ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, j) => p.ring(0, -.9, -.9, 4.1 - j * .28, .15, c, { seg: 30, flat: 1 })); for (const [x, yy, r] of [[0, 0, 1.4], [-1.5, -.3, 1.05], [1.5, -.3, 1.05], [-2.5, -.6, .7], [2.5, -.6, .7], [0, -.6, 1.3]]) p.ball(x, yy, 0, r, '#ffffff', { seg: 14, sz: .75, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .45, .15, 1.02, .14, INK, { seg: 8, sy: 1.3, sz: .5 }); p.ball(s * .8, -.18, .98, .2, '#ffb3c4', { seg: 8, sy: .7, sz: .3 }); } for (let j = 0; j < 7; j++) { const a = PI * (1.15 + j * .7 / 6); p.ball(cos(a) * .32, .02 + sin(a) * .32, 1.06, .06, INK, { seg: 5, sz: .5 }); } }, X, -20, Z, { shadow: false }); gift = (u, sx, sz) => { const x = mix(11, -11, u), d = 13; cl.g.position.set(c0.x + sz * x - sx * d, c0.y + 1.2 + sin(C.now * 1.6) * .3, c0.z - sx * x - sz * d); cl.g.rotation.y = C.view.yaw; }; }
      const from = shot.yaw, ring = u => { yaw = shot.yaw = mix(from, 2 * PI, u < .5 ? 2 * u * u * .7 + u * .3 : 1 - ((1 - u) * (1 - u) * 2 * .7 + (1 - u) * .3)); if (gift) gift(u, sin(C.view.yaw), cos(C.view.yaw)); };
      let pop = 0; await run(8600, u => { ring(u); if (u * (g === 0 ? 30 : 8) > pop) { pop++; const a = C.view.yaw, x = (pop % 2 ? 1 : -1) * rnd(3.5, 9), d = rnd(1, 9); balloon(V3(c0.x + cos(a) * x - sin(a) * d, c0.y - rnd(3, 6), c0.z - sin(a) * x - cos(a) * d)); } });

      // 4. bay xuống, giơ tay reo
      shot.yaw -= 2 * PI; yaw = -.35; dist = 13; pitch = .16; quiet(m.say(L[2])); me.arms = pal.arms = 'up'; if (G.BK) G.BK.note(880, 1.6, 'sine', .07, 330); const dn = spin(PI, 6600); for (let j = 0; j < 5; j++) { await run(1150); tune(7 - j, .4, .09); } await dn;
      // 5. ra khỏi cabin, xuống bậc thang
      me.arms = pal.arms = ''; sway = 0; G.sfx('correct'); cam = null; Object.assign(shot, { x: X, z: Z + 2.5, y: 4.2, yaw: 0, dist: 17, pitch: .2 }); await run(300);
      for (const [k] of seats) { k.sit = false; k.look = k.tz = 0; }
      const out = async (k, s) => { await k.hop(pt(s, DECK[2]), s * PI / 2, 480, .3, 'sit'); await k.walk([DECK[1], DECK[0], STEP[3]].map(a => pt(s, a)), 6); for (const a of [STEP[2], STEP[1], STEP[0], [4.65, 0, -5.9]]) await k.hop(pt(s, a), 0, 200, .25, 'walk'); k.anim(); };
      job = null; const off = [out(me, 1), out(pal, -1)]; off.forEach(quiet); await run(900); grown = .01; S.to = 1; G.sfx('pop'); await Promise.all(off);
      P.yaw = C.pal.yaw = 0; me.on = pal.on = false; m.jump(); await m.play('cheer', 700);
    },
  });

  // =============== park2: đoàn tàu trượt vòi chú voi ===============
  const EX = -11, PATH = [[6.95, -10.6], [6.62, -8.9], [5.35, -7.4], [3.4, -6.2], [1.8, -5], [.95, -3.7], [.75, -2.5]];           // [y, z], khớp với máng trượt trong city_b_park.js
  const curve = u => { const n = PATH.length - 1, f = Math.min(.9999, Math.max(0, u)) * n, i = f | 0, t = f - i, g = k => PATH[Math.max(0, Math.min(n, k))], h = j => { const [a, b, c, d] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }; return [h(0), h(1)]; };
  const LEN = [0]; { let [y, z] = curve(0); for (let i = 1; i <= 80; i++) { const [a, b] = curve(i / 80); LEN.push(LEN[i - 1] + Math.hypot(a - y, b - z)); y = a; z = b; } } const END = LEN[80];
  // chỗ trên máng sau s mét: [y, z, độ nghiêng]; s âm là còn trên sàn chòi
  const slide = s => { if (s < 0) { const k = Math.min(1, -s / .35); return [mix(6.95, 6.42, k), -10.6 + s, 0]; } let i = 1; while (i < 80 && LEN[i] < s) i++; const u = (i - 1 + Math.min(1, (s - LEN[i - 1]) / (LEN[i] - LEN[i - 1]))) / 80, [y, z] = curve(u), a = curve(u - .03), b = curve(u + .03); return [y, z, Math.atan2(a[0] - b[0], b[1] - a[1]) * Math.min(1, s / .8)]; };
  const V2 = ['Đoàn tàu trượt voi khởi hành!', 'Hú hu! Trượt nào!'], E2 = [EN('Slide train! Climb up!'), EN('Wheee!')], gift2 = pick(3);
  C.toy({
    id: 'park2', block: 'park', at: [-9.4, -1.2], icon: '🐘', name: 'Cầu trượt chú voi', r: 3.2, lines: () => [...V2, ...E2],
    async run(m, y) {
      const b = C.blocks.park, X = b.x + EX, L = G.KID === 'bean' ? E2 : V2, P = C.player, run = runner(m), K = kids(m, run), [me, pal] = K, at = (x, yy, z) => V3(X + x, yy + .14, b.z + z); let song = 0;
      const shot = { x: X, z: b.z - 5, y: 3.4, yaw: .1, dist: 17, pitch: .28 };
      // thỏ con của khu làm đầu tàu: thu nhỏ ở chỗ cũ, hiện ra trên đỉnh máng
      const bun = b.parts.find(a => Math.abs(a.x - EX) < .1 && Math.abs(a.z) < .1 && Math.abs(a.y) < .1); let bs = null, bk = 1, bp = null;
      if (bun) { const old = bun.goc || (bun.goc = bun.tick); let show = 1; bun.tick = (g, t, dt) => { old(g, t, dt); if (bs == null && !bp) { show = Math.max(.01, show - dt * 4); g.scale.multiplyScalar(show); return; } g.scale.setScalar(bk); if (bp) { g.position.x = bp.x - b.x; g.position.y = bp.y - .13 + Math.abs(sin(t * 5)) * .5; g.position.z = bp.z - b.z; g.rotation.x = 0; } else { const [yy, z, r] = slide(bs); g.position.y = yy; g.position.z = z; g.rotation.x = r * .85; } }; m.clean(() => { bun.g.position.x = bun.x; let k = 0; const back = (g, t, dt) => { old(g, t, dt); k = Math.min(1, k + dt * 2.5); g.scale.multiplyScalar(Math.max(.01, k)); if (k >= 1) bun.tick = old; }; bun.tick = back; }); }
      const sit = (k, s) => { const [yy, z, r] = slide(s), h = k.hip - .13; return { p: at(0, yy + .02 - cos(r) * h, z - sin(r) * h), r }; };
      let S = null; const GO = .9, cars = [[me, 0], [pal, 1.35]]; let cam = null;
      const tick = (t, dt) => { if (S != null) for (const [k, d] of cars) if (k.sit) { const q = sit(k, S - d); k.pos.copy(q.p); k.tx = q.r; k.yaw = 0; } K.apply(t); if (cam) cam(t, dt); }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const fly = flock(m, 40, BUBBLE), bubble = p => { fly(p.x, p.y, p.z, rnd(-.5, .5), rnd(.7, 1.7), rnd(-.2, .6), rnd(2.5, 4.5), rnd(.5, 1.3)); tune(song++); }; touch(m, () => Math.max(6, C.view.dist - 1.5), bubble);
      const sand = flock(m, 40, { colors: ['#ffe2a0', '#f3cd7a', '#fff0c4'], g: 9, draw: p => p.ball(0, 0, 0, .13, '#ffffff', { seg: 5 }) }), puff = p => { hiss(.35, 900, .1); for (let j = 0; j < 13; j++) { const a = j / 13 * 2 * PI; sand(p.x, .4, p.z, cos(a) * rnd(.8, 2.2), rnd(2, 4), sin(a) * rnd(.8, 2.2), .8, rnd(.7, 1.4)); } };

      // 1. chạy vòng ra thang, leo lên lưng voi
      m.freeze(true); m.shot(shot); quiet(m.say(L[0])); G.sfx('star'); await gather(m, run, { x: X + .2, z: b.z - .7 }, { x: X + 1.6, z: b.z - .6 });
      Object.assign(shot, { x: X - 1.6, z: b.z - 10.5, y: 4.4, yaw: -1.05, dist: 15, pitch: .24 });
      const ROAD = [[-2.4, 0, -2.2], [-3.2, 0, -6], [-4.2, 0, -9.6], [-5, 0, -12.2]].map(a => at(...a));
      const climb = async (k, wait, d) => {
        k.take(); if (wait) await run(wait); await k.walk(ROAD, 7.5); k.anim('carry'); const p0 = k.pos.clone(), p1 = at(-4.75, 0, -12.2), p2 = at(-2.55, 6.3, -12.2), y0 = k.yaw; await run(150, u => { k.pos.lerpVectors(p0, p1, u); k.yaw = mix(y0, PI / 2, u); });
        let n = 0; await run(1900, u => { k.pos.lerpVectors(p1, p2, u); if (u * 6 > n) { n++; tune(song++, .22, .09); } });
        await k.hop(sit(k, GO - d).p, 0, 480, .45, 'sit'); k.sit = true; S = GO;
      };
      quiet(run(1500).then(() => { bs = GO + 1.25; bk = .01; G.sfx('pop'); return run(350, u => { bk = Math.max(.01, u); }); })); S = GO;
      await Promise.all([climb(me, 0, 0), climb(pal, 850, 1.35)]);

      // 2. tàu trượt xuống, máy quay chạy theo
      Object.assign(shot, { x: X, z: b.z - 9, y: 6.6, yaw: .5, dist: 12, pitch: .24 }); if (G.BK) { G.BK.note(330, .5, 'sawtooth', .07, 660); } await run(900); quiet(m.say(L[1])); me.arms = pal.arms = 'up';
      cam = () => { const q = slide(Math.max(0, Math.min(END, S))); shot.y = q[0] + .9; shot.z = b.z + q[1]; }; const g = gift2(), LAND = [[1.35, 0, -.7], [-1.35, 0, -.7]], jobs = [];
      if (G.BK) G.BK.note(990, 1.9, 'sine', .07, 300); let nb = 0;
      await run(2900, u => {
        const s = GO + (u * u * (1.7 - .7 * u)) * (END + 1.5 - GO); S = s; const h = s + 1.25; if (h < END) bs = h; else if (!bp) { bp = at(0, .1, -1.6); jobs.push(run(500, v => { bp.x = X + v * .1; bp.z = b.z + mix(-2.1, -.2, v); bp.y = .27 + sin(v * PI) * .8; })); }
        cars.forEach(([k, d], j) => { if (k.sit && s - d >= END - .05) { k.sit = false; k.arms = ''; const to = at(...LAND[j]); jobs.push(k.hop(to, 0, 520, .9, 'sit').then(() => { k.tx = 0; k.anim('cheer'); puff(to); G.sfx('pop'); })); } });
        if (u * 9 > nb) { nb++; const [yy, z] = slide(s); bubble(V3(X + rnd(-1.6, 1.6), yy + .6, b.z + z - 1)); }
      }); jobs.forEach(quiet); await Promise.all(jobs);

      // 3. chú voi ăn mừng: bong bóng, cánh hoa hoặc bóng bay
      cam = null; Object.assign(shot, { x: X, z: b.z - 2.2, y: 2.9, yaw: .5, dist: 12, pitch: .22 }); G.sfx('win'); if (G.BK) { G.BK.note(392, .3, 'sawtooth', .06, 784); }
      const more = g === 0 ? bubble : g === 1 ? (f => p => { f(p.x, p.y + 4, p.z, rnd(-.6, .6), rnd(-.3, .6), rnd(-.2, .5), 3, rnd(.8, 1.3)); tune(song++, .3, .08); })(flock(m, 34, { colors: ['#ff9ec4', '#ffcb45', '#ffffff', '#b48cff', '#ff7a6b'], g: 1.1, draw: p => p.ball(0, 0, 0, .2, '#ffffff', { seg: 6, sy: .25, sz: .7 }) })) : (f => p => { f(p.x, p.y, p.z, rnd(-.3, .3), rnd(1.6, 2.6), 0, 4, rnd(.7, 1)); tune(song++); })(flock(m, 30, BALLOON));
      let n = 0; await run(2600, u => { if (u * 24 > n) { n++; const s = n % 2 ? 1 : -1; more(V3(X + s * rnd(1.8, 4.2), rnd(.8, 3), b.z - rnd(1.5, 5))); } });
      // trả bé về chỗ trống đang đứng
      const e = [me, pal].map(k => k.pos); P.x = e[0].x; P.z = e[0].z; P.yaw = C.pal.yaw = 0; C.pal.x = e[1].x; C.pal.z = e[1].z; C.pal.spot = { x: e[1].x, z: e[1].z }; for (const k of K) { k.on = false; k.anim(); } await run(500);
    },
  });
})();


// ===== Trò trong phố ở Bến Cảng: (1) đu dây kéo còi tàu, tàu phun khói trái tim, cá heo nhảy; (2) thuyền thúng quay, cá voi con phun nước nâng thúng lên cao =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const RED = '#f0584c', YEL = '#ffc22e', CREAM = '#fff8ea', INK = '#2b2140', TEAL = '#2fb8ac', PINKS = ['#ff7aa8', '#ff5d7a', '#ffb3cf', '#ffffff', '#ffd23f', '#b48cff'];
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);

  // ---------- hình: trái tim phồng, cá heo (đầu hướng +x), chùm nước bắn
  const heartGeo = T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.5, -.5, -1, -.1, -1, .38); s.bezierCurveTo(-1, .85, -.25, 1.05, 0, .5); s.bezierCurveTo(.25, 1.05, 1, .85, 1, .38); s.bezierCurveTo(1, -.1, .5, -.5, 0, -.95); return new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelThickness: .16, bevelSize: .1, bevelSegments: 2, curveSegments: 7 }).translate(0, 0, -.11); };
  const heart = c => p => { const g = heartGeo(p.T); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); };
  const bigHeart = p => {
    heart('#ff6f9f')(p); for (const s of [-1, 1]) { p.ball(s * .33, .28, .3, .1, INK, { seg: 9, sz: .5 }); p.ball(s * .33 + .03, .32, .35, .035, '#ffffff', { seg: 5 }); p.ball(s * .56, .08, .27, .11, '#ffc2d6', { seg: 8, sz: .4, flat: 1 }); }
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) * PI / 7; p.ball(cos(a) * .2, .12 + sin(a) * .16, .3, .035, INK, { seg: 5 }); }
    for (const [x, y, r] of [[-1.12, .1, .3], [-.85, .95, .34], [.95, .9, .32], [1.1, -.05, .3], [.55, -.72, .28], [-.6, -.68, .3]]) p.ball(x, y, -.22, r, '#ffffff', { seg: 9, flat: 1 });
  };
  const dolphin = c => p => {
    p.ball(0, 0, 0, 1.15, c, { seg: 14, sy: .42, sz: .42 }); p.ball(.08, -.12, 0, 1, '#fff6ee', { seg: 12, sy: .36, sz: .4 }); p.ball(.85, .08, 0, .42, c, { seg: 11, sz: .9 }); p.ball(1.3, -.04, 0, .3, c, { seg: 8, sy: .38, sz: .55 });
    p.cone(-.12, .36, 0, .32, .58, c, { seg: 6, rz: .5, sz: 1 }); p.ball(-1.12, .02, 0, .42, c, { seg: 8, sy: .4, sz: .4 }); for (const s of [-1, 1]) { p.ball(-1.52, .03, s * .28, .36, c, { seg: 8, sy: .22, sz: 1, ry: s * .55 }); p.ball(.2, -.34, s * .42, .34, c, { seg: 7, sy: .22, sz: .6, rx: s * .6, ry: -s * .4 }); p.ball(.98, .14, s * .34, .085, INK, { seg: 7 }); p.ball(1.01, .17, s * .4, .03, '#ffffff', { seg: 5 }); p.ball(.8, -.02, s * .36, .09, '#ff9fb2', { seg: 6, sz: .4 }); }
  };
  const splash = p => { for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; p.ball(cos(a) * .6, (i % 3) * .25, sin(a) * .45, .2 - (i % 3) * .035, i % 2 ? '#ffffff' : '#c8f0ff', { seg: 5, flat: 1 }); } p.ball(0, .3, 0, .3, '#ffffff', { seg: 6, sy: 1.8, flat: 1 }); };

  // ---------- đồ dùng chung cho hai trò
  // nghỉ theo đồng hồ của phố
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  // bé chạm bất cứ đâu (trừ các nút) thì gọi fn
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  const kids = m => { const r = [C.hero.a, C.pal.a]; m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; r.forEach(a => { a.root.rotation.z = 0; a.root.rotation.x = 0; }); }); return r; };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  // các chùm nước dùng lại nhiều lần
  const splashes = (m, n) => { const L = Array.from({ length: n }, () => { const r = m.prop(splash, 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -9; return r; }); let i = 0; loop(m, t => L.forEach(r => { const u = (t - r.t) / .75; r.g.visible = u >= 0 && u < 1; if (r.g.visible) { r.g.scale.set(r.s * (.5 + u * 1.3), Math.max(.01, r.s * sin(u * PI) * 1.9), r.s * (.5 + u * .7)); } })); return (x, z, s = 1) => { const r = L[i++ % n]; r.g.position.set(x, .2, z); r.t = C.now; r.s = s; noise(.35, 1500, .1); }; };

  // =====================================================================================================
  // TRÒ 1: hai bé đu hai đầu dây, một bạn xuống thì một bạn lên, mỗi lần kéo là tàu kêu "tu tu" và phun khói trái tim
  const A = { on: 0, h: [2.9, 2.9], w: [1, 1], top: 4.05, toot: -9 }, HX = 1.25, RW = .64, ARM = 2.62;
  const V1 = ['Con chạm để kéo còi tàu nhé!', 'Cá heo nhảy kìa!', 'Trái tim khổng lồ!'], E1 = ['Tap to pull the rope!', 'Look! Dolphins!', 'A giant heart!'].map(EN);
  C.toy({
    id: 'port1', block: 'port', at: [-4, -2.5], icon: '📯', name: 'Kéo còi tàu', r: 3.6, lines: () => [...V1, ...E1],
    build(p) {
      p.cyl(0, 0, -.35, .5, .22, '#d8cfc0', { seg: 12 }); for (let i = 0; i < 6; i++) p.cyl(0, .2 + i * .65, -.35, .17, .66, i % 2 ? CREAM : RED, { seg: 8, flat: 1 }); p.post(0, -.35, .3);
      p.box(0, 4.05, -.35, 4.1, .22, .26, YEL); p.box(0, 4.05, 0, .24, .2, .8, YEL); p.box(0, 4.05, .3, 4.1, .2, .2, YEL); for (const s of [-1, 1]) { p.box(s * HX, 4.05, 0, .2, .2, .8, YEL); p.ball(s * 2.1, 4.16, -.35, .2, RED, { seg: 8 }); }
      // còi đồng trên nóc, phồng lên khi kêu
      p.part(0, 4.25, -.35, q => { q.cyl(0, 0, 0, .14, .4, '#e0a02a', { seg: 8 }); q.ball(.35, .5, 0, .24, YEL, { seg: 9 }); q.cyl(.4, .5, 0, .17, 1.2, YEL, { seg: 10, r2: .24, rz: 1.25 }); q.cyl(-.7, .86, 0, .24, .5, '#ffd75e', { seg: 12, r2: .62, rz: 1.25 }); q.cyl(-1.13, 1, 0, .5, .05, '#a8641c', { seg: 12, rz: 1.25, flat: 1 }); }, (g, t) => { const u = (t - A.toot) / .9; g.scale.setScalar(u > 0 && u < 1 ? 1 + sin(u * PI) * .22 + sin(t * 60) * .03 : 1); });
      // mỗi bé hai dây, hai vòng tay nắm ở hai bên đầu
      [-1, 1].forEach((s, i) => {
        p.part(s * HX, 4.05, .3, q => { for (const e of [-1, 1]) q.box(e * RW, -1, 0, .06, 1, .06, '#a87343'); }, g => { g.scale.set(A.w[i], Math.max(.05, A.top - A.h[i] - .16), 1); });
        p.part(s * HX, 2.9, .3, q => { for (const e of [-1, 1]) q.ring(e * RW, 0, 0, .16, .05, RED, { seg: 12 }); }, (g, t) => { g.position.y = A.h[i]; g.scale.x = A.w[i]; g.rotation.x = A.on ? 0 : sin(t * 1.6 + i) * .15; });
      });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, B = C.blocks.port, P = C.player, rest = waits(m), [a, b] = kids(m), ship = B.parts[0].g, st = { k: 0, q: 0, amp: .9, want: 0, spin: 0 };
      m.clean(() => { A.on = 0; A.h = [2.9, 2.9]; A.w = [1, 1]; A.toot = -9; ship.scale.set(1, 1, 1); });
      m.freeze(true); m.shot({ x: y.x, z: y.z, y: 2.4, yaw: 0, dist: 11, pitch: .16 });
      // với tay cao tới đâu, đưa ra trước bao nhiêu: đo trên chính hình của từng bé
      const reach = [a, b].map(k => { const o = k.root.position.clone(), r = k.root.rotation.y; k.root.position.set(0, 0, 0); k.root.rotation.y = 0; k.pose('hold', 0); k.rig.armL.rotation.set(0, 0, ARM); k.root.updateMatrixWorld(true); const x = new window.THREE.Box3().setFromObject(k.rig.armL); k.root.position.copy(o); k.root.rotation.y = r; return { x: x.max.x - .13, y: x.max.y - .13, z: (x.min.z + x.max.z) / 2 }; });
      const hz = y.z + .3, z0 = hz - reach[0].z;
      // khói trái tim: mười tám trái dùng lại
      const puffs = Array.from({ length: 18 }, (_, i) => { const r = m.prop(heart(PINKS[i % 6]), 0, 0, 0, { shadow: false }); r.g.visible = false; r.life = 0; return r; }), FX = B.x - 13.3, FY = 11.3, FZ = B.z - 9.6; let pi = 0;
      const puff = (o = {}) => { const r = puffs[pi++ % 18]; Object.assign(r, { t: C.now + (o.wait || 0), life: rnd(3, 4), x: FX, y: FY, z: FZ, vx: rnd(3, 11), vy: rnd(.8, 3), vz: rnd(0, 2), s: rnd(.55, .95), w: rnd(0, 6), fall: 0 }, o); };
      loop(m, t => puffs.forEach(r => { const u = r.life ? (t - r.t) / r.life : -1; r.g.visible = u > 0 && u < 1; if (!r.g.visible) return; const e = 1 - (1 - u) * (1 - u); r.g.position.set(r.x + r.vx * e + sin(t * 2 + r.w) * .3 * u, r.y + r.vy * e - r.fall * u * u, r.z + r.vz * e); r.g.rotation.y = sin(t * 2.3 + r.w) * .45; r.g.rotation.z = sin(t * 1.7 + r.w) * .2; r.g.scale.setScalar(Math.max(.01, r.s * Math.min(1, u * 6) * (.7 + u * .6) * Math.min(1, (1 - u) * 5))); }));
      // cá heo nhảy qua đầu đàn vịt
      const wet = splashes(m, 6), fish = G.shuffle(['#7fc8f5', '#ff9fc4', '#a994f0', '#5fd6c4']).slice(0, 3).map(c => { const r = m.prop(dolphin(c), 0, -9, 0, { shadow: false }); r.g.visible = false; return r; }), LZ = B.z - 5.35;
      const LEFT = { x: -8.7, w: 6, h: 5.4 }, RIGHT = { x: -1.1, w: 4.2, h: 5.2 };      // hai bên giàn dây, tránh thuyền thúng
      const leap = (i, dir, o = {}) => { const f = fish[i % 3], w = o.w || 9.5, cx = B.x + (o.x == null ? -4 : o.x), h = o.h || 4.3, ms = o.ms || 1500; let inn = 0, out = 0; return m.tween(20, () => {}).then(() => { const t0 = C.now; return new Promise(res => { const k = t => { const u = (t - t0) / (ms / 1000), x = cx + dir * (u - .5) * w; if (u >= 1 || !A.on) { f.g.visible = false; C.W.ticks.delete(k); return res(); } f.g.visible = true; f.g.position.set(x, -.9 + sin(u * PI) * h, LZ); f.g.scale.setScalar(o.s || 1.15); f.g.rotation.set(o.roll ? smooth(u) * 2 * PI : 0, dir > 0 ? 0 : PI, Math.atan2(cos(u * PI) * PI * h, w)); if (!inn && u > .1) { inn = 1; wet(x, LZ, 1); } if (!out && u > .9) { out = 1; wet(x, LZ, 1.2); } }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); }); }); };
      // đặt hai bé theo tay nắm, sau khi khung đặt xong
      A.on = 1;
      // sàn gỗ cao hơn bóng chung của phố, nên lúc đu thì dùng bóng riêng nằm trên sàn
      const blob = [a, b].map(() => { const r = m.prop(p => p.disc(0, 0, .62, '#9a673b', .11, { seg: 16 }), 0, 0, 0, { shadow: false }); r.g.visible = false; return r.g; }); let own = false;
      const shade = v => { if (v === own) return; own = v; [a, b].forEach((r, i) => { blob[i].visible = v; C.unshadow(r.root); if (!v) C.shadow(r.root, .95); }); }; m.clean(() => shade(false));
      loop(m, t => {
        shade(st.k > .5);
        const u = (t - A.toot) / .8; ship.scale.y = u > 0 && u < 1 ? 1 - sin(u * 2 * PI) * .03 * (1 - u) : 1;
        [a, b].forEach((r, i) => {
          const s = i ? 1 : -1, G2 = r.rig, up = st.amp * (1 + (i ? 1 : -1) * st.q) / 2, o = r.root, bx = B.x - 4 + s * HX, k = st.k, bz = hz - reach[i].z; if (k <= 0) { return; }
          const gy = Math.max(.17, .17 + up); o.position.set(lerp(o.position.x, bx, k), lerp(o.position.y, gy, k) + sin(k * PI) * .5, lerp(o.position.z, bz, k)); o.rotation.y = lerp(o.rotation.y, 0, k); 
          G2.armL.rotation.set(0, 0, ARM); G2.armR.rotation.set(0, 0, -ARM); if (up > .12 && k > .9) { r.rig.legL.rotation.x = sin(t * 9 + i) * .45; r.rig.legR.rotation.x = -sin(t * 9 + i) * .45; }
          A.h[i] = lerp(2.9, gy + reach[i].y - .04, k); A.w[i] = lerp(1, reach[i].x / RW, k); blob[i].position.x = o.position.x; blob[i].position.z = o.position.z; blob[i].scale.set(1 - up * .22, 1, 1 - up * .22);
        });
      });
      C.pal.spot = { x: B.x - 4 + HX, z: z0 }; await m.walk(B.x - 4 - HX, z0); P.yaw = 0; const said = m.say(L[0]); said.catch(() => {}); await rest(.25);
      P.anim = 'hold'; C.pal.anim = 'hold'; G.sfx('pop'); await m.tween(520, u => { st.k = u; });
      let want = 0; taps(m, () => { want++; });
      // mỗi lần kéo là một nốt còi, năm lần thành một điệu
      const tune = [[196, 247, 294, 247, 392], [196, 220, 247, 294, 392], [220, 196, 247, 330, 392]][Math.floor(Math.random() * 3)]; let side = Math.random() < .5 ? 1 : -1;
      const pull = async (f, n) => { const q0 = st.q, a0 = st.amp, a1 = Math.min(1.45, .95 + n * .12); side = -side; m.tween(420, u => { st.q = lerp(q0, side, u); st.amp = lerp(a0, a1, u); }).catch(() => {}); await rest(.2); A.toot = C.now; note(f, .95, 'sawtooth', .13); note(f * 1.5, .95, 'triangle', .2); note(f / 2, 1, 'triangle', .25); noise(.7, 500, .09); for (let i = 0; i < 2 + n; i++) puff({ wait: i * .12 }); await rest(.32); };
      await Promise.all([said, rest(.6)]);
      m.shot({ x: B.x - 5.2, z: B.z - 5, y: 5.6, yaw: 0, dist: 20.5, pitch: .14 });
      for (let i = 0; i < 5; i++) {
        const e = C.now + (i ? 1.5 : .9); while (!want && C.now < e) await m.nap(30); want = Math.max(0, Math.min(1, want - 1));
        await pull(tune[i], i); if (i === 1) m.say(L[1]).catch(() => {}); if (i) leap(i, side, { roll: i === 3, ...(i % 2 ? RIGHT : LEFT) }).catch(() => {});
      }
      await rest(1.1);
      // khói cuộn lại thành trái tim khổng lồ biết cười, rồi vỡ thành mưa tim
      const big = m.prop(bigHeart, FX, FY, FZ, { shadow: false }), q0 = st.q; big.g.scale.setScalar(.01); A.toot = C.now; [196, 247, 294].forEach(f => note(f, 1.3, 'sawtooth', .07)); noise(1, 500, .1); for (let i = 0; i < 4; i++) puff({ wait: i * .1 });
      m.say(L[2]).catch(() => {}); await m.tween(1500, u => { st.q = q0 * (1 - u); big.g.position.set(lerp(FX, B.x - 4.6, u), lerp(FY, 10, u) + sin(u * PI) * 1.4, lerp(FZ, B.z - 6.4, u)); big.g.scale.setScalar(Math.max(.01, .2 + u * 2.7)); big.g.rotation.z = sin(u * PI * 2) * .2; });
      G.sfx('win'); [0, 1, 2].forEach(i => rest(i * .3).then(() => leap(i, i % 2 ? -1 : 1, { ...[LEFT, RIGHT, { x: -4.6, w: 8, h: 6 }][i], ms: 1600 })).catch(() => {}));
      const t0 = C.now; while (C.now - t0 < 2.3) { big.g.scale.setScalar(2.9 + Math.abs(sin((C.now - t0) * 5)) * .28); big.g.rotation.z = sin((C.now - t0) * 2.6) * .1; await m.nap(16); }
      const bp = big.g.position.clone(); big.remove(); G.sfx('star'); for (let i = 0; i < 18; i++) { const an = i / 18 * 2 * PI; puff({ x: bp.x, y: bp.y, z: bp.z + .4, vx: cos(an) * rnd(4, 9), vy: sin(an) * rnd(2, 4) + 1, vz: rnd(0, 2), fall: 9, life: rnd(1.6, 2.3), s: rnd(.5, .9) }); }
      C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; await m.tween(480, u => { st.k = 1 - u; }); await rest(1.7);
    },
  });

  // =====================================================================================================
  // TRÒ 2: thuyền thúng quay tít, cá voi con ngoi lên phun nước nâng thúng lên cao hơn cả tàu
  const D = { on: 0, x: 0, y: 0, z: -3.35, a: 0, tilt: 0 }, FLOOR = .3;
  const V2 = ['Con chạm để thúng quay nhé!', 'A, bạn cá voi!', 'Bay lên cao nào!'], E2 = ['Tap to spin!', 'Hello, whale!', 'Up, up, up!'].map(EN);
  const whale = p => {
    p.ball(0, 0, 0, 1.75, '#5aa9ee', { seg: 18, sy: .78, sz: .78 }); p.ball(0, -.3, .16, 1.62, '#eaf7ff', { seg: 14, sy: .62, sz: .8 }); p.cyl(0, 1.24, 0, .34, .16, '#3d8bd4', { seg: 10 });
    for (const s of [-1, 1]) { p.ball(s * .72, .52, 1.08, .22, '#ffffff', { seg: 10, sz: .6, flat: 1 }); p.ball(s * .7, .52, 1.2, .14, INK, { seg: 9, sz: .6 }); p.ball(s * .66, .58, 1.28, .05, '#ffffff', { seg: 5, flat: 1 }); p.ball(s * 1.12, .24, 1.02, .19, '#ff9fb2', { seg: 8, sz: .5, flat: 1 }); p.ball(s * 1.85, .1, .1, .6, '#4a98e0', { seg: 9, sy: .22, sz: .6, rz: s * .5 }); }
    for (let i = 0; i < 9; i++) { const a = PI + (i + .5) * PI / 9; p.ball(cos(a) * .42, .36 + sin(a) * .2, 1.3, .055, INK, { seg: 5 }); }
  };
  C.toy({
    id: 'port2', block: 'port', at: [3.2, -2.5], icon: '🐳', name: 'Thuyền thúng', r: 3.4, lines: () => [...V2, ...E2],
    build(p) {
      p.cyl(2.7, 0, -.1, .12, 2.2, CREAM, { seg: 7 }); p.post(2.7, -.1, .25); p.sign(2.7, 2, .06, '🐳', { w: 1.5, h: 1.3, bg: '#d6f4ff', frame: TEAL }); p.ball(2.7, 3.55, 0, .18, YEL, { seg: 7 });
      p.part(0, 0, D.z, q => {
        const g = new q.T.CylinderGeometry(1.42, 1, .78, 18, 1, true).translate(0, .39, 0); q.raw(g, 0, 0, 0, 1, 1, 1, '#d9a45c', { top: '#eec27c' }); q.raw(g, 0, 0, 0, -.97, 1, .97, '#b67c3c', { flat: 1 }); g.dispose();
        q.disc(0, 0, 1.12, '#c98f4e', FLOOR - .02, { seg: 18 }); q.cyl(0, 0, 0, 1, .03, '#a87343', { seg: 14 }); q.ring(0, .78, 0, 1.42, .1, RED, { rx: PI / 2, seg: 18 }); q.ring(0, .42, 0, 1.23, .05, CREAM, { rx: PI / 2, seg: 16 });
        for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.ball(cos(a) * 1.42, .78, sin(a) * 1.42, .16, i % 2 ? YEL : TEAL, { seg: 6 }); }
      }, (g, t) => { const bob = D.on ? 0 : sin(t * 1.5) * .05; g.position.set(D.x, D.y + bob, D.z); g.rotation.set(D.on ? D.tilt : sin(t * 1.2) * .03, D.a, D.on ? D.tilt * .7 : sin(t * .9) * .03); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, P = C.player, rest = waits(m), [a, b] = kids(m), st = { in: [0, 0], v: 0, base: 1.2, kick: 0, lift: 0, hop: 0, t: C.now }, home = { x: 0, y: 0, z: D.z, a: 0, tilt: 0 };
      m.clean(() => Object.assign(D, home, { on: 0 }));
      m.freeze(true); m.shot({ x: y.x, z: y.z - 3, y: 2.4, yaw: 0, dist: 14, pitch: .3 });
      const wet = splashes(m, 6), WX = () => y.x + D.x, WZ = () => y.z + D.z;
      loop(m, t => {
        const dt = Math.min(.05, Math.max(0, t - st.t)); st.t = t; if (!D.on) return;
        st.v += (st.base + st.kick - st.v) * (1 - Math.exp(-dt * 4)); st.kick *= Math.exp(-dt * .9); D.a += st.v * dt; D.tilt = sin(t * 2.1) * .035; if (!st.lift) D.y = sin(t * 2.4) * .06;
        [a, b].forEach((r, i) => {
          const k = st.in[i], an = D.a + (i ? PI : 0), o = r.root; if (k <= 0) return; const tx = WX() + sin(an) * .62, tz = WZ() + cos(an) * .62, ty = .14 + D.y + FLOOR;
          o.position.set(lerp(o.position.x, tx, k), lerp(o.position.y, ty, k) + sin(k * PI) * 1.5, lerp(o.position.z, tz, k)); if (k > .5) o.rotation.y = an;
        });
      });
      // hai bé ra mép bến rồi nhảy vào thúng
      C.pal.spot = { x: y.x + .9, z: y.z + .1 }; await m.walk(y.x - .9, y.z + .1); P.yaw = PI; await rest(.2); D.on = 1; st.v = 0; st.base = 0;
      G.sfx('pop'); await m.tween(600, u => { st.in[0] = u; }); wet(WX() - .9, WZ() + .7, .7); st.in[0] = 1; G.sfx('pop'); await m.tween(600, u => { st.in[1] = u; }); st.in[1] = 1; wet(WX() + .9, WZ() + .7, .7);
      // quay tít giữa làn nước, chạm là quay nhanh hơn
      // khung gọi tween thêm một nhịp sau khi thoát, nên chỗ nào sửa D đều xem D.on trước
      let high = 0; const N = [523, 587, 659, 784, 880, 1047]; let ni = 0; const kick = () => { st.kick = Math.min(7, st.kick + 2.4); st.hop = Math.min(1.4, st.hop + .7); note(N[ni++ % 6], .25, 'triangle', .22); noise(.25, 1800, .07); if (!high) wet(WX() + (ni % 2 ? 1.2 : -1.2), WZ() + .5, .8); }; taps(m, kick);
      m.say(L[0]).catch(() => {}); st.base = 1.6; P.anim = C.pal.anim = 'wave'; const dir = Math.random() < .5 ? 1 : -1; m.shot({ x: y.x, z: y.z - 3, y: 2.4, yaw: 0, dist: 13, pitch: .34 });
      let auto = C.now + 1.5; await m.tween(4600, u => { if (!D.on) return; D.x = sin(u * 2 * PI) * 1.05 * dir; if (C.now > auto) { auto = C.now + 1.6; kick(); } });
      // cá voi con ngoi lên ngay dưới thúng
      D.x = 0; const wz = D.z, w = m.prop(whale, y.x, -2.6, y.z + wz, { shadow: false }), jet = m.prop(p => { p.cyl(0, 0, 0, .42, 1, '#9fe3ff', { seg: 10, r2: .62, open: 1, top: '#e8fbff' }); p.cyl(0, 0, 0, .28, 1, '#ffffff', { seg: 8, r2: .72, open: 1, flat: 1 }); }, y.x, 0, y.z + wz, { shadow: false }); jet.g.visible = false;
      const rain = Array.from({ length: 5 }, () => { const r = m.prop(p => { for (let i = 0; i < 9; i++) { const an = i / 9 * 2 * PI; p.ball(cos(an), (i % 3) * .3, sin(an), .15, i % 2 ? '#ffffff' : '#8fdcff', { seg: 5, flat: 1 }); } }, y.x, 0, y.z + wz, { shadow: false }); r.g.visible = false; return r; });
      m.shot({ x: y.x - .6, z: y.z - 3, y: 4, yaw: 0, dist: 17, pitch: .16 }); G.sfx('star'); note(180, .9, 'sine', .3, 420); wet(y.x - 1.6, y.z + wz + .6, 1.3); wet(y.x + 1.6, y.z + wz + .6, 1.3); st.lift = 1; m.say(L[1]).catch(() => {}); const y0 = D.y;
      await m.tween(1100, u => { if (!D.on) return; w.g.position.y = lerp(-2.4, .8, u); D.y = Math.max(y0, w.g.position.y + 1.24 - .14); }); await rest(1.2);
      // vòi nước nâng thúng lên
      high = 1; noise(1.6, 900, .16); note(262, 1.5, 'triangle', .2, 1047); m.say(L[2]).catch(() => {}); P.anim = C.pal.anim = 'cheer'; st.base = 2.2; st.hop = 0; let lift = 0; const base = 1.9, t1 = C.now;
      loop(m, t => {
        st.hop *= .985; const h = lift * (4.1 + sin((t - t1) * 1.9) * .45 + st.hop * .8); w.g.position.y = .8 + sin(t * 3) * .05; w.g.rotation.z = sin(t * 2.2) * .05; if (st.lift) D.y = base + h; jet.g.visible = h > .1; jet.g.position.y = base + .1; jet.g.scale.set(1 + sin(t * 23) * .08, Math.max(.01, h), 1 + sin(t * 19) * .08);
        rain.forEach((r, i) => { const u = (t * .8 + i / 5) % 1; r.g.visible = h > .8; const s = 1.1 + u * 1.05; r.g.scale.set(s, 1, s * .8); r.g.position.y = Math.max(.1, base + h + .5 + sin(u * PI * .6) * .6 - u * u * (h + 1.6)); r.g.rotation.y = i + t * .5; });
      });
      await m.tween(1500, u => { lift = u; }); auto = C.now + 1.2; const t2 = C.now; while (C.now - t2 < 5.6) { if (C.now > auto) { auto = C.now + 1.5; kick(); noise(.6, 1000, .08); } await m.nap(30); }
      // hạ xuống nhẹ nhàng, cá voi lặn, thúng về bến
      st.base = 1; P.anim = C.pal.anim = 'wave'; await m.tween(1700, u => { lift = 1 - u; }); await m.tween(150, () => {}); st.lift = 0; const wy = w.g.position.y, d0 = base; st.lift = 1; let sink = 0; loop(m, () => { if (sink > 0) { w.g.position.y = lerp(wy, -2.6, sink); D.y = lerp(d0, 0, Math.min(1, sink * 1.6)); } });
      wet(y.x - 1.6, y.z + wz + .6, 1.2); wet(y.x + 1.6, y.z + wz + .6, 1.2); note(420, .8, 'sine', .25, 180); st.base = 0; st.kick = 0; await m.tween(1000, u => { sink = Math.max(.001, u); }); w.g.visible = false;
      // quay cho hai bé đứng ngang nhau rồi nhảy lên bến
      const a0 = D.a, a1 = Math.ceil(a0 / (2 * PI)) * 2 * PI - PI / 2, ae = a1 < a0 ? a1 + 2 * PI : a1; st.v = 0; await m.tween(600, u => { if (!D.on) return; D.a = lerp(a0, ae, u); st.v = 0; }); home.a = D.a % (2 * PI);
      G.sfx('pop'); await Promise.all([m.tween(650, u => { st.in[0] = 1 - u; }), rest(.18).then(() => m.tween(650, u => { st.in[1] = 1 - u; }))]); P.yaw = 0; C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; G.sfx('win'); await rest(1.1);
    },
  });
})();

