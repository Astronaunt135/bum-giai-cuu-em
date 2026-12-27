// ===== Trò trong phố, Khu Sở Thú =====
// zoo1: cho bác hươu cao cổ (cái cổng khổng lồ) ăn, bác cúi xuống cho hai bé ngồi lên ghế trên đầu, chạm màn hình thì cổ dài ra tới tận mây, rồi trượt cầu vồng dọc cổ bác xuống đất.
// zoo2: sân thành hồ băng, đàn cánh cụt trượt bụng nối đuôi hai bé, chạm màn hình thì cả đàn nhảy xoay một vòng.
// Không chạm gì trò vẫn tự chạy tới hết.
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a), one = l => l[Math.floor(Math.random() * l.length)], V3 = (x, y, z) => new window.THREE.Vector3(x, y, z), quiet = p => { p.catch(() => {}); return p; };
  const SONG = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568], tune = (i, d = .4, v = .16, to = 0) => { if (G.BK && G.BK.note) G.BK.note(SONG[clamp(i, 0, 8)], d, 'triangle', v, to); }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const GOLD = '#ffc84a', SPOT = '#c97431', CREAM = '#fff3d6', INK = '#2b2140', CORAL = '#ff7a6b', NAVY = '#2f3b63', ORANGE = '#ff9f43', RAIN = ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'];
  const yawQ = a => new window.THREE.Quaternion().setFromEuler(new window.THREE.Euler(0, a, 0)), turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };

  // ---------- đồ dùng chung
  // hai bé: lúc 'on' thì hình đứng ở chỗ do trò đặt; hết trò trả về cho khung
  function kids(m) {
    const P = C.player, bum = G.KID !== 'bean', mk = (a, me) => ({ a, me, on: false, pos: V3(0, 0, 0), q: yawQ(0), arms: '', butt: me === bum ? .38 : .28, feed: 0, anim(v) { if (me) P.anim = v || 'idle'; else C.pal.anim = v || null; }, get base() { return me ? P : C.pal; } });
    const L = [mk(C.hero.a, true), mk(C.pal.a, false)];
    const tick = t => { for (const k of L) {
      const r = k.a.rig; if (k.on) { k.a.root.position.copy(k.pos); k.a.root.quaternion.copy(k.q); }
      if (k.arms === 'up') for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { j.rotation.x = -.25; j.rotation.z = s * (2.5 + sin(t * 11 + s) * .22); }
      if (k.arms === 'hold') for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { j.rotation.x = -.5; j.rotation.z = s * .55; }
      if (k.arms === 'wide') for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { j.rotation.x = 0; j.rotation.z = s * (1.45 + sin(t * 5 + s) * .2); }
      if (k.feed > 0) for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { j.rotation.x = -1.75 * k.feed; j.rotation.z = s * -.12; }
    } };
    W.ticks.add(tick);
    m.clean(() => { W.ticks.delete(tick); C.halt(); P.v = 0; for (const k of L) { k.on = false; k.arms = ''; k.feed = 0; k.anim(); k.a.root.rotation.set(0, k.base.yaw, 0); } });
    return L;
  }
  // hạt nhỏ bay rồi rơi (vụn lá, sao, tuyết): một lượt vẽ
  function drops(m, n, g0) {
    const T = window.THREE, g = new T.IcosahedronGeometry(1, 0), mat = new T.MeshBasicMaterial({ color: '#ffffff' }), I = new T.InstancedMesh(g, mat, n), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), S = V3(1, 1, 1), col = new T.Color(), L = Array.from({ length: n }, () => ({ t: 9, life: 1, p: V3(0, -50, 0), v: V3(0, 0, 0), s: .1, g: g0 })); let i = 0;
    I.frustumCulled = false; for (let k = 0; k < n; k++) { M.makeScale(0, 0, 0); I.setMatrixAt(k, M); I.setColorAt(k, col.set('#ffffff')); } C.scene.add(I);
    const tick = (t, dt) => { for (let k = 0; k < n; k++) { const d = L[k]; d.t += dt; d.v.y -= d.g * dt; d.p.addScaledVector(d.v, dt); const u = d.t / d.life, s = u < 1 && d.p.y > .15 ? d.s * (1 - u * u) : 0; Q.setFromEuler(E.set(d.t * 5 + k, d.t * 4, k)); M.compose(d.p, Q, S.set(s, s * .55, s)); I.setMatrixAt(k, M); } I.instanceMatrix.needsUpdate = true; };
    W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); C.scene.remove(I); g.dispose(); mat.dispose(); I.dispose(); });
    return (p, k, o = {}) => { for (let j = 0; j < k; j++) { const c = i++ % n, d = L[c], a = Math.random() * 2 * PI, r = Math.random() * (o.out || 2); d.p.set(p.x + cos(a) * .2, p.y, p.z + sin(a) * .2); d.v.set(cos(a) * r, (o.up == null ? 4 : o.up) * rnd(.5, 1), sin(a) * r); d.g = o.g == null ? g0 : o.g; d.t = 0; d.life = (o.life || 1) * rnd(.6, 1); d.s = (o.s || .13) * rnd(.6, 1.2); I.setColorAt(c, col.set(one(o.c || RAIN))); } I.instanceColor.needsUpdate = true; };
  }
  const onTap = (m, f) => { const cv = C.el.querySelector('.CT-cv'), h = () => f(); cv.addEventListener('pointerdown', h); m.clean(() => cv.removeEventListener('pointerdown', h)); };
  const hand = (m, at) => m.label('<div style="font-size:84px;line-height:1;animation:CT-p .8s ease-in-out infinite;filter:drop-shadow(0 5px 0 rgba(43,33,64,.35))">👆</div>', at, { far: 300, min: .9, max: 1 });

  // ---------- hình bác hươu, giống hệt cái cổng của khu (gốc ở giữa đầu)
  const ball = (p, x, y, z, r, c, o = {}) => p.ball(x, y, z, r, c, { seg: 8, ...o });
  const patchOn = (p, f, u, v, ru, rv, c, tn = 0) => { const T = p.T, P = [...f(u, v)], I = [], n = 6; for (let i = 0; i < n; i++) { const a = tn + i * 2 * PI / n; P.push(...f(u + cos(a) * ru, v + sin(a) * rv)); } for (let i = 0; i < n; i++) I.push(0, 1 + i, 1 + (i + 1) % n); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
  const tube = (p, pts, r, c, n = 8, s = 6) => { const T = p.T; p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
  const NL = 6.6, R1 = 1.05, R2 = .56;
  const drawNeck = p => {
    const w = (u, v) => { const r = (R1 + (R2 - R1) * v / NL) * 1.055; return [sin(u) * r, v, cos(u) * r]; };
    p.raw(new p.T.CylinderGeometry(R2, R1, NL, 14, 22, true).translate(0, NL / 2, 0), 0, 0, 0, 1, 1, 1, GOLD, { top: '#ffd76e' });
    for (const [u, v, a, b, t] of [[-.35, 1, .5, .55, 0], [.75, 1.7, .5, .5, .4], [-.1, 2.6, .55, .5, .3], [1.05, 3.1, .45, .45, .1], [.1, 5.2, .6, .42, .5], [2.4, 1.2, .5, .5, 0], [3.4, 2.2, .5, .55, .3], [2.3, 3, .5, .45, .6], [3.1, 5.1, .6, .45, .2], [-1.3, 5.4, .5, .35, 0]]) patchOn(p, w, u, v, a, b, SPOT, t);
    for (let i = 0; i < 7; i++) ball(p, -1.02 + i * .075, 1 + i * .92, 0, .3, '#a65a28', { seg: 6, sy: 1.8, sz: .7 });
    p.cyl(0, 3.75, 0, .95, .75, CORAL, { r2: .88, seg: 14 }); p.cyl(0, 3.98, 0, .97, .24, CREAM, { seg: 14, open: 1 }); p.box(.35, 2.35, .92, .62, 1.55, .16, CORAL, { rx: -.05 }); p.box(.35, 2.62, .95, .64, .24, .16, CREAM, { rx: -.05 });
  };
  const drawHead = h => {
    ball(h, 0, 0, 0, 1.02, GOLD, { seg: 16, sy: .95 }); ball(h, 0, -.32, 1.05, .74, CREAM, { seg: 14, sy: .78, sz: 1.15 });
    for (const s of [-1, 1]) {
      ball(h, s * .62, .18, .7, .27, '#ffffff', { seg: 9 }); ball(h, s * .67, .18, .84, .19, INK); ball(h, s * .67 + .057, .247, .992, .076, '#ffffff', { seg: 5 });
      for (let i = 0; i < 2; i++) h.box(s * (.66 + i * .13), .42 - i * .04, .88 - i * .07, .05, .24, .05, INK, { rz: -s * (.15 + i * .35) });
      ball(h, s * .24, -.12, 1.83, .075, '#a65a28', { seg: 5 }); ball(h, s * .62, -.32, 1.25, .2, '#ff9fb2', { sy: .8 });
      ball(h, s * 1.25, .35, -.25, .55, GOLD, { sy: .5, sz: .3, rz: s * .3 }); ball(h, s * 1.3, .36, -.14, .34, '#ffb9a0', { sy: .45, sz: .3, rz: s * .3 });
    }
  };
  const drawHorns = h => { for (const s of [-1, 1]) { h.cyl(s * .36, 0, 0, .12, .85, GOLD, { seg: 7, rz: -s * .15 }); ball(h, s * .48, .92, 0, .25, '#7a4a2b'); } };
  const drawTwig = h => { tube(h, [[.3, -.62, 1.75], [.85, -.75, 2], [1.35, -.55, 2.05]], .05, '#6c8f3a', 3, 3); for (let i = 0; i < 4; i++) ball(h, .7 + i * .22, -.72 + (i % 2 ? .24 : -.16) + i * .05, 2, .24, i % 2 ? '#6cc95a' : '#4aa84e', { seg: 5, sy: .5, sz: .35, rz: i % 2 ? .8 : -.6 }); };
  const drawBird = b => { ball(b, 0, .3, 0, .34, '#ff5d6e'); ball(b, 0, .24, .16, .24, '#ffd9c2', { seg: 6 }); for (const s of [-1, 1]) { ball(b, s * .13, .42, .27, .055, INK, { seg: 5 }); ball(b, s * .33, .28, -.05, .16, '#d93c55', { seg: 6, sz: 1.3, sy: 1.1 }); } b.cone(0, .33, .3, .08, .18, '#ffd23f', { seg: 5, rx: PI / 2 }); };
  // ghế hai chỗ đội trên đầu bác
  const SEAT = 1.16, drawBench = b => {
    b.ring(0, -.02, -.05, 1.03, .07, CORAL, { seg: 28 }); b.soft(0, .86, .02, 2.75, .2, 1.05, '#2fa894', { b: .08 }); for (const s of [-1, 1]) b.soft(s * .68, 1, .04, 1.2, .16, .92, s < 0 ? '#ffd23f' : CORAL, { b: .07 });
    b.soft(0, 1, -.58, 2.75, .95, .18, '#2fa894', { b: .08 }); for (let i = 0; i < 5; i++) ball(b, -1.1 + i * .55, 1.95, -.58, .17, RAIN[i], { seg: 7 }); for (const s of [-1, 1]) { b.soft(s * 1.38, 1, 0, .14, .42, 1, '#2fa894', { b: .05 }); ball(b, s * 1.38, 1.42, .48, .13, '#ffd23f', { seg: 6 }); }
  };
  const FOOD = [
    ['#6cc95a', p => { p.cyl(0, -.5, 0, .05, .9, '#8a5a34', { seg: 5 }); for (let i = 0; i < 7; i++) ball(p, (i % 2 ? .24 : -.24) * (i < 6 ? 1 : 0), -.05 + i * .11, .05, .24, i % 2 ? '#6cc95a' : '#4aa84e', { seg: 6, sy: .5, sz: .4, rz: i % 2 ? .6 : -.6 }); }],
    ['#ff9f43', p => { p.cone(0, .35, 0, .24, .95, '#ff8a2b', { seg: 9, rx: PI }); for (const s of [-1, 0, 1]) ball(p, s * .13, .52, 0, .1, '#57b84a', { seg: 5, sy: 2.6, rz: -s * .45 }); }],
    ['#ff5d5d', p => { ball(p, 0, .1, 0, .34, '#ff5d5d', { seg: 11, sy: .92 }); p.cyl(0, .36, 0, .035, .22, '#7a4a2b', { seg: 5 }); ball(p, .15, .52, 0, .14, '#6cc95a', { seg: 5, sy: .4 }); }],
    ['#ff6b81', p => { const T = p.T, g = new T.CylinderGeometry(1, 1, 1, 14, 1, false, 0, PI).rotateX(PI / 2).rotateZ(-PI / 2 - PI / 2); p.raw(g, 0, .3, 0, .56, .56, .16, '#4aa84e', { flat: 1 }); p.raw(g, 0, .31, 0, .47, .47, .2, '#ff6b81', { flat: 1 }); for (let i = 0; i < 4; i++) ball(p, -.24 + i * .16, .14 - (i % 2) * .1, .1, .035, INK, { seg: 4 }); }],
  ];

  // ================================================================ zoo1
  const V1 = ['Bác hươu ơi, mời bác ăn nhé!', 'Con chạm đi, mình lên cao nào!', 'Trượt cầu vồng thôi!'], E1 = [EN('Yum, yum! Eat up, giraffe!'), EN('Tap, tap! Up we go!'), EN('Rainbow slide! Whee!')];
  C.toy({
    id: 'zoo1', block: 'zoo', at: [4.4, -1.5], icon: '🦒', name: 'Chơi với bác hươu cao cổ', kid: 'both', r: 3,
    lines: () => [...V1, ...E1],
    build(p) {                                                          // sọt đồ ăn của bác hươu
      p.cyl(0, 0, 0, .5, .75, '#c98a4b', { seg: 11, r2: .64 }); p.post(0, 0, .55); for (const [y, r] of [[.14, .535], [.52, .62]]) p.cyl(0, y, 0, r, .09, '#a86f38', { seg: 11 }); p.cyl(0, .74, 0, .66, .07, '#a86f38', { seg: 11 });
      for (let i = 0; i < 5; i++) { const a = i * 1.257; p.at(cos(a) * .32, .95, sin(a) * .32, -a, q => { q.cyl(0, -.2, 0, .04, .6, '#6c8f3a', { seg: 4, rz: -.35 }); for (let j = 0; j < 3; j++) ball(q, .16 + j * .1, .28 + (j % 2) * .2, 0, .2, j % 2 ? '#6cc95a' : '#4aa84e', { seg: 5, sy: .5, rz: .5 }); }); }
      ball(p, .1, .9, .36, .2, '#ff5d5d', { seg: 7 }); p.cone(-.25, 1.02, .38, .14, .55, '#ff8a2b', { seg: 6, rx: 1.9, rz: .5 });
    },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.zoo, X = b.x, Z = b.z, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E1 : V1, at = (x, yy, z) => V3(X + x, yy + .13, Z + z);
      const real = b.parts.find(a => Math.abs(a.x - 2.75) < .2 && Math.abs(a.z + 4.4) < .2 && a.y > 6); if (!real) return;
      let dead = false; const tw = (ms, f) => m.tween(ms, u => { if (!dead) f(u); }), wait = ms => tw(ms, () => {}), talk = i => quiet(m.say(L[i]));
      const add = (d, o) => m.prop(d, 0, -60, 0, { shadow: false, ...o }).g;
      m.clean(() => { dead = true; real.g.visible = true; });

      // ---------- bác hươu sống dậy: đầu, và cổ mềm uốn theo đường cong
      const head = add(drawHead, { shadow: true, sr: 1.5 }), horns = add(drawHorns), twig = add(drawTwig), bird = add(drawBird), bench = add(drawBench), neck = add(drawNeck);
      head.add(horns, twig, bench); horns.position.set(0, .7, -.1); twig.position.set(0, 0, 0); bench.position.set(0, 0, 0); bench.scale.setScalar(.001); bench.visible = false; neck.position.set(0, 0, 0); neck.children[0].frustumCulled = false;
      const tongue = add(t => { tube(t, [[0, 0, 0], [0, -.05, .5], [0, .12, .95]], .13, '#b56bb5', 5, 6); ball(t, 0, .14, .98, .16, '#c87fc8', { seg: 6, sy: .6 }); }); head.add(tongue); tongue.position.set(0, -.5, 1.6); tongue.scale.set(1, 1, .001);
      const ng = neck.children[0].geometry, np = ng.attributes.position, nn = ng.attributes.normal, p0 = Float32Array.from(np.array), n0 = Float32Array.from(nn.array), NF = 36, F = Array.from({ length: NF + 1 }, () => ({ p: V3(0, 0, 0), x: V3(0, 0, 0), y: V3(0, 0, 0), z: V3(0, 0, 0), s: 0 }));
      const c0 = V3(0, 0, 0), c1 = V3(0, 0, 0), c2 = V3(0, 0, 0), c3 = V3(0, 0, 0), xa = V3(1, 0, 0), bez = (t, o) => { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(c3, t * t * t); }, dbez = (t, o) => { const u = 1 - t; o.set(0, 0, 0).addScaledVector(c0, -3 * u * u).addScaledVector(c1, 3 * u * u - 6 * u * t).addScaledVector(c2, 6 * u * t - 3 * t * t).addScaledVector(c3, 3 * t * t); return o.normalize(); };
      let len = NL;
      const bend = () => {                                              // dựng khung dọc đường cong rồi đặt từng đỉnh
        const NB = NF * 2; let s = 0; const pr = V3(0, 0, 0), q = V3(0, 0, 0), tab = [0]; bez(0, pr); for (let i = 1; i <= NB; i++) { bez(i / NB, q); s += q.distanceTo(pr); tab.push(s); pr.copy(q); } len = s;
        const x = xa.clone(); for (let i = 0, j = 0; i <= NF; i++) { const f = F[i], w = s * i / NF; while (j < NB - 1 && tab[j + 1] < w) j++; const t = (j + (w - tab[j]) / (tab[j + 1] - tab[j] || 1)) / NB; bez(t, f.p); dbez(t, f.y); x.addScaledVector(f.y, -x.dot(f.y)).normalize(); f.x.copy(x); f.z.crossVectors(f.x, f.y); }
        const slim = clamp(Math.sqrt(NL * 1.25 / s), .74, 1);
        for (let i = 0; i < np.count; i++) {
          const vx = p0[i * 3], vy = p0[i * 3 + 1], vz = p0[i * 3 + 2], h = clamp(vy / NL, 0, 1) * NF, k = Math.min(NF - 1, h | 0), w = h - k, a = F[k], c = F[k + 1], ov = vy < 0 ? vy : vy > NL ? vy - NL : 0, g = 1 + (slim - 1) * Math.min(1, h / 6), nx = n0[i * 3], ny = n0[i * 3 + 1], nz = n0[i * 3 + 2], e = w, d = 1 - w;
          const xx = a.x.x * d + c.x.x * e, xy = a.x.y * d + c.x.y * e, xz = a.x.z * d + c.x.z * e, yx = a.y.x * d + c.y.x * e, yy = a.y.y * d + c.y.y * e, yz = a.y.z * d + c.y.z * e, zx = a.z.x * d + c.z.x * e, zy = a.z.y * d + c.z.y * e, zz = a.z.z * d + c.z.z * e;
          np.array[i * 3] = a.p.x * d + c.p.x * e + xx * vx * g + zx * vz * g + yx * ov; np.array[i * 3 + 1] = a.p.y * d + c.p.y * e + xy * vx * g + zy * vz * g + yy * ov; np.array[i * 3 + 2] = a.p.z * d + c.p.z * e + xz * vx * g + zz * vz * g + yz * ov;
          nn.array[i * 3] = xx * nx + yx * ny + zx * nz; nn.array[i * 3 + 1] = xy * nx + yy * ny + zy * nz; nn.array[i * 3 + 2] = xz * nx + yz * ny + zz * nz;
        } np.needsUpdate = nn.needsUpdate = true;
      };
      // quả bóng nối cổ với thân: giống khu, đứng yên
      const hub = add(q => ball(q, 0, 0, 0, 1.2, GOLD, { seg: 12 })); const base = at(real.x, real.y, real.z); hub.position.copy(base);

      // tư thế = 12 số chạy theo đích như lò xo: đầu (3), tay nắm gốc (3), tay nắm đầu (3), xoay ngang, cúi, nghiêng
      const S = new Float64Array(12), Vv = new Float64Array(12), D = new Float64Array(12); let rest = true, om = 4.2, zeta = .95, air = 0, nod = 0, first = true;
      const pose = (h, a, c, yaw = 0, pitch = 0, roll = 0) => { rest = false; [h.x, h.y, h.z, ...a, ...c, yaw, pitch, roll].forEach((v, i) => { D[i] = v; }); };
      const up = V3(0, 1, 0), eul = new T.Euler(0, 0, 0, 'YXZ'), qr = new T.Quaternion(), q5 = yawQ(.5), tv = V3(0, 0, 0);
      const goRest = () => {
        const g = real.g; up.set(0, 1, 0).applyQuaternion(g.quaternion); xa.set(1, 0, 0).applyQuaternion(g.quaternion); tv.set(.05, NL + .35, 0).applyQuaternion(g.quaternion).add(base); eul.setFromQuaternion(qr.copy(g.quaternion).multiply(q5), 'YXZ');
        [tv.x, tv.y, tv.z, up.x * 2.2, up.y * 2.2, up.z * 2.2, -up.x * 2.2, -up.y * 2.2, -up.z * 2.2, eul.y, eul.x, eul.z].forEach((v, i) => { D[i] = v; });
      };
      const K = kids(m), drop = drops(m, 130, 9), eye = { x: X, z: Z, y: 3, yaw: 0, dist: 14, pitch: .2 }, B = { sit: 0, bird: 0, birdOn: 1 }; let camOn = false;
      const step = (t, dt) => {
        if (dead) return; if (rest) goRest(); if (first) { S.set(D); first = false; }
        for (let n = 0; n < 2; n++) for (let i = 0; i < 12; i++) { const h = dt / 2; Vv[i] += (om * om * (D[i] - S[i]) - 2 * zeta * om * Vv[i]) * h; S[i] += Vv[i] * h; }
        head.position.set(S[0] + sin(t * 1.1) * .18 * air, S[1] + sin(t * 1.9) * .1 * air, S[2]); eul.set(S[10] + nod, S[9], S[11] + sin(t * 1.3) * .03 * air, 'YXZ'); head.quaternion.setFromEuler(eul);
        c0.copy(base); c1.set(S[3], S[4], S[5]).add(base); tv.set(S[6], S[7], S[8]); const l = tv.length(); c3.copy(head.position).addScaledVector(tv, .35 / l); c2.copy(head.position).add(tv); bend();
        // con chim: đậu trên đầu, lúc bác đội ghế thì bay lượn quanh
        tv.set(0, .92, -.1); head.localToWorld(tv); const a = t * 1.5, fx = head.position.x + cos(a) * 2.7, fy = head.position.y + 4.1 + sin(t * 2.3) * .3, fz = head.position.z - .8 + sin(a) * 1.4, w = B.bird; bird.position.set(tv.x + (fx - tv.x) * w, tv.y + (fy - tv.y) * w, tv.z + (fz - tv.z) * w); bird.rotation.set(0, turn(S[9], -a, w), sin(t * 20) * .18 * w); bird.scale.set(1 + Math.abs(sin(t * 20)) * .35 * w, 1, 1);
        for (const k of K) if (k.ride) k.ride(k, t);
        if (camOn === 'head') { eye.x = S[0]; eye.z = S[2]; eye.y = S[1] + .7; } if (camOn === 'slide') { const p = K[0].pos, q = K[1].pos; eye.x = (p.x + q.x) / 2; eye.y = Math.max(2.2, (p.y + q.y) / 2 + .4); eye.z = (p.z + q.z) / 2; }
      };
      W.ticks.add(step); m.clean(() => W.ticks.delete(step));

      // ---------- 1. mời bác ăn
      const HX = 2.6, HZ = 1.7, hop = P.x < X + HX ? 0 : 1, side = [hop ? 1 : -1, hop ? -1 : 1], sx = i => X + HX + side[i] * 3.15, KZ = Z + HZ;
      C.noCar = true; m.freeze(true); Object.assign(eye, { x: X + HX, z: Z + HZ - .6, y: 3.9, dist: 15, pitch: .16 }); m.shot(eye); pal.spot = { x: sx(1), z: KZ };
      await m.walk(sx(0), KZ); let faceOn = true; const faceTick = (t, dt) => { if (!dead && faceOn) [P, pal].forEach((o, i) => { if (i ? pal.v < 1 : !P.path) o.yaw = turn(o.yaw, -side[i] * PI / 2 * .8, 1 - Math.exp(-dt * 10)); }); }; W.ticks.add(faceTick); m.clean(() => W.ticks.delete(faceTick)); await wait(350); if (hyp(pal.x - sx(1), pal.z - KZ) > 1.5) await wait(600);
      real.g.visible = false; const menu = G.shuffle(FOOD).slice(0, 2); talk(0); nodYes();
      function nodYes() { quiet(tw(700, u => { nod = sin(u * PI * 3) * .16 * (1 - u); })); note(150, .5, 'triangle', .14, 210); }
      const items = menu.map(([, d]) => { const g = add(d, { s: 1.25 }); g.scale.setScalar(.001); return g; }), held = [1, 1], lift = [0, 0];
      const carry = (k, i) => { const o = items[i], q = k.a.root; tv.set(0, .55 + (k.butt > .3 ? .62 : .48) * k.feed, .35 + .4 * k.feed).applyQuaternion(q.quaternion).add(q.position); if (held[i]) { o.position.copy(tv); o.rotation.y = q.rotation.y; o.scale.setScalar(1.25 * Math.max(.001, lift[i])); } };
      const foodTick = () => { if (!dead) K.forEach((k, i) => carry(k, i)); }; W.ticks.add(foodTick); m.clean(() => W.ticks.delete(foodTick));
      G.sfx('pop'); await tw(420, u => { lift[0] = lift[1] = u; K[0].feed = K[1].feed = u; });
      quiet(tw(500, u => { twig.scale.setScalar(Math.max(.001, 1 - u)); }));
      const funny = one(['lick', 'sneeze']);
      for (let i = 0; i < 2; i++) {
        om = i ? 5 : 3.6; pose(at(HX, 2.45, HZ), [0, 4.2, 3.2], [-side[i] * .5, 4.4, -.8], side[i] * 1.52, .12); await wait(i ? 900 : 1500);
        const o = items[i], from = o.position.clone(), to = V3(0, 0, 0), s0 = o.scale.x; held[i] = 0; const col = [menu[i][0], '#ffffff', menu[i][0]];
        await tw(260, u => { to.set(0, -.45, 1.85); head.localToWorld(to); o.position.lerpVectors(from, to, u); });
        for (let j = 0; j < 3; j++) { hiss(.1, 1500 - j * 200, .2); note(230 + j * 30, .09, 'triangle', .12, 170); drop(o.position, 7, { c: col, up: 3, out: 1.8, s: .12, life: .8 }); await tw(210, u => { nod = sin(u * PI) * .14; o.scale.setScalar(Math.max(.001, s0 * (1 - (j + u) / 3))); to.set(0, -.45, 1.85); head.localToWorld(to); o.position.copy(to); }); }
        K[i].feed = 0; nod = 0; G.sfx('star'); K[i].anim('cheer'); quiet(wait(1000).then(() => { K[i].anim(); }));
        if (i && funny === 'lick') { note(420, .35, 'sine', .14, 900); await tw(280, u => { tongue.scale.z = Math.max(.001, 1.5 * u); }); await tw(420, u => { nod = -sin(u * PI) * .22; }); drop(K[i].a.root.position.clone().add(V3(0, 1.6, .3)), 10, { c: ['#ff9fb2', '#ffd9e4', '#ffffff'], up: 3, g: 3, s: .12 }); await tw(220, u => { tongue.scale.z = Math.max(.001, 1.5 * (1 - u)); }); nod = 0; }
        if (i && funny === 'sneeze') { note(300, .4, 'sine', .12, 620); await tw(480, u => { nod = -.3 * u; }); hiss(.4, 900, .3); to.set(0, -.4, 1.9); head.localToWorld(to); drop(to, 40, { c: ['#6cc95a', '#4aa84e', '#ffd23f', '#ff9fb2'], up: 5, out: 4.5, s: .17, life: 1.5, g: 5 }); await tw(200, u => { nod = -.3 + .5 * u; }); await tw(260, u => { nod = .2 * (1 - u); }); }
      }

      // ---------- 2. bác cúi xuống, hiện ghế, hai bé nhảy lên
      om = 4.6; pose(at(HX, 1.08, HZ - .1), [0, 3.6, 3.6], [0, 3.4, -2.4], 0, 0); B.bird = 0; bench.visible = true; await wait(650);
      G.sfx('pop'); await tw(420, u => { const k = u < .8 ? u / .8 * 1.12 : 1.12 - (u - .8) / .2 * .12; bench.scale.setScalar(Math.max(.001, k)); horns.rotation.x = -1.15 * u; B.bird = u; }); await wait(350);
      const qh = new T.Quaternion(), spot = i => { const k = K[i]; tv.set(side[i] * .68, SEAT - k.butt, .06); return head.localToWorld(tv); };
      const mount = async i => { const k = K[i], a = k.a.root.position.clone(), qa = k.a.root.quaternion.clone(); k.u = 0; k.pos.copy(a); k.q.copy(qa); k.on = true; k.anim('sit'); G.sfx('pop'); note(400, .3, 'sine', .14, 900); k.ride = () => { const u = k.u; k.pos.lerpVectors(a, spot(i), u); k.pos.y += sin(u * PI) * 1.5; k.q.slerpQuaternions(qa, qh.copy(head.quaternion), u); }; await tw(620, u => { k.u = u; }); quiet(tw(260, u => { nod = sin(u * PI) * .06; })); };
      await mount(0); await mount(1); faceOn = false; K.forEach(k => { k.arms = 'hold'; });

      // ---------- 3. lên cao: mỗi lần chạm cổ bác dài thêm một khúc
      const cloud = p => { for (const [x, yy, z, r] of [[0, 0, 0, 1.1], [1.1, -.2, .1, .8], [-1.1, -.2, 0, .85], [.5, .5, -.1, .8], [-.5, .45, 0, .75]]) ball(p, x, yy, z, r, '#ffffff', { seg: 10, sy: .8 }); for (const s of [-1, 1]) { ball(p, s * .3, .05, 1.06, .09, INK, { seg: 6 }); ball(p, s * .58, -.15, .98, .13, '#ffb3c4', { seg: 6, sy: .6, sz: .4 }); } tube(p, [[-.15, -.14, 1.1], [0, -.22, 1.13], [.15, -.14, 1.1]], .03, '#a8434f', 3, 3); };
      const sky = [[-4.6, 15.5, -5.5, 1], [9.2, 18.2, -6, 1.15], [-3.4, 20.6, -7, 1.2], [8.4, 23.6, -5, 1], [-1.4, 25.6, -9, 1.3], [5.8, 13.6, -9, .9]].map(([x, yy, z, s]) => { const g = add(cloud); g.position.copy(at(x, yy, z)); g.scale.setScalar(.001); return { g, x: g.position.x, s, u: 0, h: yy, ph: rnd(0, 6) }; });
      const skyTick = (t, dt) => { if (dead) return; for (const c of sky) { c.u = clamp(c.u + (S[1] > c.h - 7 && !c.off ? dt * 2.2 : -dt * 2), 0, 1); c.g.position.x = c.x + sin(t * .5 + c.ph) * .6; c.g.scale.setScalar(Math.max(.001, c.s * c.u * (1 + sin(t * 2 + c.ph) * .03))); c.g.visible = c.u > 0; } }; W.ticks.add(skyTick); m.clean(() => W.ticks.delete(skyTick));
      const MAX = 6, BASE = 11.6, UP = 1.95; let lv = 0, tapped = 0, spinU = 0; const high = () => pose(at(2.9 + sin(lv * 1.9) * .9 * (lv ? 1 : 0), BASE + lv * UP, -2.2), [0, 4 + lv * .5, -.4], [0, -3.6, -.9], sin(lv * 1.4) * .16, -.02);
      om = 2.7; zeta = .9; air = 1; camOn = 'head'; Object.assign(eye, { dist: 11.5, pitch: .24, yaw: 0 }); hiss(1.1, 500, .14); note(200, 1.1, 'sine', .14, 620); high(); talk(1); await wait(1500);
      zeta = .42; om = 5.2; let last = C.now, top = 0, tapOn = true;
      const grow = me => {
        if (!tapOn || dead || C.now - last < .32) return; last = C.now; if (me) tapped++;
        tune(lv, .45, .2); for (const s of [-1, 1]) drop(head.position.clone().add(V3(s * 1.7, 1, 0)), 8, { up: 5, out: 3, s: .2, g: 4, life: 1.2 }); K.forEach(k => { k.arms = 'up'; });
        if (lv < MAX) { if (++lv === MAX) top = C.now; high(); hiss(.25, 700 + lv * 120, .12); eye.yaw = [0, .35, -.3, .4, -.35, .2, 0][lv]; } else Vv[1] += 6;
      };
      onTap(m, () => grow(1)); const finger = hand(m, () => ({ x: S[0], y: S[1] - 3.4, z: S[2] + 1.2 }));
      const t0 = C.now; await m.guard(new Promise(res => { const k = t => { if (dead) { W.ticks.delete(k); return res(); } if (t - last > (tapped ? 1.6 : 1.35)) grow(0); if (top && t - top > (tapped ? 1.8 : 1) || t - t0 > 14) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); }));
      finger.remove(); G.sfx('win'); zeta = .8; om = 2.6; const px = D[0]; // trên mây: đung đưa, ngắm cả thành phố
      for (const s of [-1, 1]) drop(head.position.clone().add(V3(s * 1.8, 1, 0)), 18, { up: 6, out: 6, s: .24, g: 3, life: 1.8, c: ['#ffd23f', '#fff3b0', '#ffffff'] });
      for (const s of [-1, 1]) { D[0] = px + s * 2.6; D[9] = s * .3; D[11] = -s * .16; eye.yaw = -s * .45; tune(s < 0 ? 4 : 6, .6, .12); await wait(1150); } tapOn = false;

      // ---------- 4. trượt cầu vồng: từ đầu, dọc cổ, qua lưng, vòng ra sân
      eye.yaw = 0; camOn = false; Object.assign(eye, { x: X + 1, z: Z - 2, y: 8.6, dist: 21, pitch: .4 }); om = 3.4; zeta = 1; air = 0; const HL = at(7.4, 13, -3.6); pose(HL, [1.3, 3, .1], [-1.7, -2.7, -.1], 0, 0); sky.forEach(c => { c.off = 1; }); await wait(1150);
      const Q0 = base, Q1 = base.clone().add(V3(1.3, 3, .1)), Q2 = HL.clone().add(V3(-1.7, -2.7, -.1)), Q3 = HL.clone().add(V3(-.19, -.3, 0)), line = [], tmp = V3(0, 0, 0);
      const cb = new T.CubicBezierCurve3(Q0, Q1, Q2, Q3); for (const t of [.8, .6, .42, .24]) { const p = cb.getPoint(t), d = cb.getTangent(t), r = (R1 + (R2 - R1) * t) + .42; line.push(p.add(tmp.set(-d.y, d.x, 0).normalize().multiplyScalar(r))); }
      const wob = rnd(-.8, .8); line.push(at(.9, 8.95, -4.4), at(-1.2, 8.6, -4.35), at(-3.2, 7.75, -4), at(-5.4, 5.9, -2.4), at(-6.9 + wob * .4, 4, .4), at(-7 + wob, 2.2, 3.6), at(-5.4 + wob * .5, .95, 6.2), at(-3, .34, 7.3), at(-.8, .16, 7.4), at(.6, .14, 7.4));
      const curve = new T.CatmullRomCurve3(line, false, 'centripetal'); curve.arcLengthDivisions = 400; const LEN = curve.getLength(), NS = 130, fr = Array.from({ length: NS + 1 }, (_, i) => { const p = curve.getPointAt(i / NS), d = curve.getTangentAt(i / NS), r = V3(0, 1, 0).cross(d).normalize(), u = d.clone().cross(r).normalize(); return { p, d, r, u }; });
      const HW = 1.02, nb = 6, pv = [], pc = [], ix = [], co = new T.Color(); for (let i = 0; i <= NS; i++) { const f = fr[i]; for (let j = 0; j < nb; j++) for (const e of [0, 1]) { const w = (j + e) / nb * 2 - 1; tmp.copy(f.p).addScaledVector(f.r, w * HW).addScaledVector(f.u, w * w * w * w * .28); pv.push(tmp.x, tmp.y, tmp.z); co.set(RAIN[j]); pc.push(co.r, co.g, co.b); } if (i < NS) for (let j = 0; j < nb; j++) { const a = i * nb * 2 + j * 2, c = a + nb * 2; ix.push(a, a + 1, c, a + 1, c + 1, c); } }
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(pv, 3)); sg.setAttribute('color', new T.Float32BufferAttribute(pc, 3)); sg.setIndex(ix); sg.setDrawRange(0, 0); const sm = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }), slide = new T.Mesh(sg, sm); slide.frustumCulled = false; C.scene.add(slide); m.clean(() => { C.scene.remove(slide); sg.dispose(); sm.dispose(); });
      const range = (a, z) => { const q = nb * 6, i = Math.round(a * NS), j = Math.round(z * NS); sg.setDrawRange(i * q, Math.max(0, j - i) * q); };
      talk(2); G.sfx('star'); let nt = 0; await tw(1300, u => { range(0, u); const f = fr[Math.round(u * NS)]; if (Math.random() < .7) drop(f.p, 2, { up: 2, out: 2, s: .16, g: 3 }); if (u * 8 > nt) tune(nt++, .3, .1); });
      const M4 = new T.Matrix4(), qb = new T.Quaternion(), onSlide = (k, s) => { const f = clamp(s / LEN, 0, 1) * NS, i = Math.min(NS - 1, f | 0), w = f - i, a = fr[i], c = fr[i + 1], d = V3(0, 0, 0).lerpVectors(a.d, c.d, w).normalize(), r = V3(0, 1, 0).cross(d).normalize(), u = d.clone().cross(r); k.pos.lerpVectors(a.p, c.p, w).addScaledVector(u, .06 - k.butt); k.q.setFromRotationMatrix(M4.makeBasis(r, u, d)).multiply(yawQ(-.6 * d.x)); };   // ngồi hơi quay mặt ra phía máy quay
      const s0 = [2.7, 1], s1 = [LEN - .7, LEN - 2.5], ord = side[0] < 0 ? [0, 1] : [1, 0], S0 = i => s0[ord[i]], S1 = i => s1[ord[i]];
      const board = async i => { const k = K[i], a = k.pos.clone(), qa = k.q.clone(), g = { butt: k.butt, pos: V3(0, 0, 0), q: new T.Quaternion() }; k.ride = null; k.arms = 'up'; onSlide(g, S0(i)); G.sfx('pop'); await tw(560, u => { k.pos.lerpVectors(a, g.pos, u); k.pos.y += sin(u * PI) * .9; k.q.slerpQuaternions(qa, qb.copy(g.q), u); }); };
      const lead = ord.indexOf(0), tail = 1 - lead; await board(lead); await board(tail);
      camOn = 'slide'; eye.dist = 14; eye.pitch = .38; note(900, 2.6, 'sine', .1, 260); let nx = 0;
      const noBench = () => quiet(tw(400, u => { bench.scale.setScalar(Math.max(.001, 1 - u)); horns.rotation.x = -1.15 * (1 - u); })); noBench(); let look = false;
      await tw(4100, u => { eye.pitch = .38 - .2 * u; if (u > .4 && !look) { look = true; om = 2.6; pose(at(4.2, 9.2, .2), [0, 4, 1.8], [0, 3, -2.2], -.85, .35); } K.forEach((k, i) => onSlide(k, S0(i) + (S1(i) - S0(i)) * u)); if (u > .12 && u < .97 && Math.random() < .5) drop(K[tail].pos, 1, { up: 2.5, out: 2, s: .17, g: 4 }); if (u * 9 > nx) { tune(8 - nx, .22, .1); nx++; } });

      // ---------- 5. xuống đất, bác hươu thò đầu vào chụp ảnh chung
      hiss(.5, 800, .2); G.sfx('pop'); const land = [[1.35, 7.9], [-1.35, 7.9]], where = i => land[ord[i]]; camOn = false; Object.assign(eye, { x: X, z: Z + 7.4, y: 2.3, dist: 11, pitch: .16 });
      om = 3; pose(at(0, 3.1, 4.9), [-.6, 4, 4], [0, 3.8, -2.6], 0, .06);
      await Promise.all(K.map(async (k, i) => { const a = k.pos.clone(), qa = k.q.clone(), [lx, lz] = where(i), to = V3(X + lx, .14, Z + lz); k.arms = ''; if (i === tail) await wait(120); await tw(620, u => { if (u > .5) k.anim(); k.pos.lerpVectors(a, to, u); k.pos.y += sin(u * PI) * 1.1; k.q.slerpQuaternions(qa, qb.identity(), u); }); const o = k.base; o.x = to.x; o.z = to.z; o.yaw = 0; o.v = 0; if (!k.me) pal.spot = { x: to.x, z: to.z }; k.on = false; k.a.root.rotation.set(0, 0, 0); }));
      quiet(tw(900, u => range(u, 1)).then(() => { slide.visible = false; })); quiet(tw(500, u => { B.bird = 1 - u; }));
      G.sfx('win'); K.forEach(k => k.anim('cheer')); drop(V3(X, 3.6, Z + 7.6), 40, { up: 6, out: 5, s: .2, g: 6, life: 1.8 }); await wait(900); nodYes(); await wait(1500); K.forEach(k => k.anim());

      // bác về chỗ cũ, lại ngậm nhành lá
      quiet(tw(700, u => { twig.scale.setScalar(Math.max(.001, u)); })); K.forEach(k => k.anim('wave')); Object.assign(eye, { z: Z + 3, y: 5, dist: 19, pitch: .22 }); om = 3.8; zeta = 1; rest = true; await wait(1300);
      await m.guard(new Promise(res => { const k = () => { let e = 0; for (let i = 0; i < 12; i++) e = Math.max(e, Math.abs(D[i] - S[i])); if (dead || e < .08) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); }));
      real.g.visible = true; K.forEach(k => k.anim());
    },
  });

  // ================================================================ zoo2
  const V2 = ['Phù! Sân thành hồ băng rồi!', 'Con chạm đi, cả đàn nhảy nào!', 'Tháp cánh cụt kìa!'], E2 = [EN('Brrr! Look, it is ice!'), EN('Tap, tap! Jump, penguins!'), EN('Look! A penguin tower!')];
  // cánh cụt: thân và đầu rời nhau để lúc nằm sấp đầu vẫn ngẩng; chân ở y = 0, mặt hướng +z
  const drawPenBody = scarf => p => {
    ball(p, 0, .82, 0, .56, NAVY, { seg: 10, sy: 1.4 }); ball(p, 0, .72, .15, .47, '#ffffff', { seg: 10, sy: 1.35 }); p.cone(0, .3, -.5, .16, .34, NAVY, { seg: 5, rx: -1.9 });
    for (const s of [-1, 1]) { ball(p, s * .22, .08, .2, .22, ORANGE, { seg: 6, sy: .4, sz: 1.4 }); ball(p, s * .62, .92, 0, .16, NAVY, { seg: 7, sy: 2.7, rz: s * .75 }); }
    p.cyl(0, 1.12, 0, .55, .24, scarf, { r2: .48, seg: 12 }); p.box(.24, .68, .54, .22, .52, .08, scarf, { rx: -.12 });
  };
  const drawPenHead = p => { ball(p, 0, .12, 0, .47, NAVY, { seg: 11 }); ball(p, 0, .1, .15, .39, '#ffffff', { seg: 9, sy: .8 }); for (const s of [-1, 1]) { ball(p, s * .17, .2, .47, .08, INK, { seg: 6 }); ball(p, s * .17 + .025, .23, .535, .03, '#ffffff', { seg: 4 }); ball(p, s * .3, .02, .42, .08, '#ffb3c4', { seg: 5, sy: .7, sz: .5 }); } p.cone(0, .05, .46, .12, .32, ORANGE, { seg: 6, rx: PI / 2 }); };
  C.toy({
    id: 'zoo2', block: 'zoo', at: [9, -2.1], icon: '🐧', name: 'Trượt băng với cánh cụt', kid: 'both', r: 3.2,
    lines: () => [...V2, ...E2],
    build(p) {                                                          // nhà tuyết của đàn cánh cụt
      const T = p.T; p.post(0, 0, .95); p.at(0, 0, 0, 0, () => {     // thấp thôi, kẻo che biển của chuồng
      p.raw(new T.SphereGeometry(1, 14, 6, 0, 2 * PI, 0, PI / 2), 0, 0, 0, 1.25, 1.2, 1.1, '#e4f5ff', { top: '#ffffff' });
      for (const [y, r] of [[.38, 1.2], [.74, 1.0]]) p.ring(0, y, 0, r, .035, '#b5ddf5', { seg: 16, rx: PI / 2 });
      p.raw(new T.CylinderGeometry(1, 1, 1, 12, 1, false, -PI / 2, PI).rotateX(-PI / 2), 0, 0, 1, .62, .85, .7, '#d4eefc'); p.raw(new T.CircleGeometry(1, 12, 0, PI), 0, 0, 1.36, .46, .66, 1, '#3a5a86', { flat: 1 });
      for (const [x, z, r] of [[-1.35, .5, .3], [1.3, .6, .35], [1.6, .2, .22]]) ball(p, x, .1, z, r, '#ffffff', { seg: 7, sy: .8 }); }, .82);
    },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.zoo, X = b.x, Z = b.z, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E2 : V2, ICE = .3, SC = .72, N = 6;
      let dead = false; const tw = (ms, f) => m.tween(ms, u => { if (!dead) f(u); }), wait = ms => tw(ms, () => {}), talk = i => quiet(m.say(L[i])); m.clean(() => { dead = true; });
      const K = kids(m), drop = drops(m, 170, 9), eye = { x: X + 5, z: Z + 3, y: 2, yaw: 0, dist: 15, pitch: .36 };

      // ---------- 1. ra trước nhà tuyết, băng lan ra khắp sân
      const start = [[8.9, 3.6], [8.9, 1.55]]; C.noCar = true; m.freeze(true); m.shot(eye); pal.spot = { x: X + start[1][0], z: Z + start[1][1] };
      await m.walk(X + start[0][0], Z + start[0][1]); const y0 = [P.yaw, pal.yaw]; await tw(320, u => { P.yaw = turn(y0[0], -.6, u); pal.yaw = turn(y0[1], -.6, u); });
      const RX = 10.9, RZ = 7.1, ice = m.prop(p => {
        const oval = (r, yy, c, dx = 0, dz = 0, k = 1) => p.raw(new T.CircleGeometry(1, 40).rotateX(-PI / 2), dx, yy, dz, RX * r, 1, RZ * r * k, c, { flat: 1 });
        p.raw(new T.CylinderGeometry(1, 1.02, 1, 40, 1, true), 0, 0, 0, RX, .28, RZ, '#ffffff', { flat: 1 }); oval(1, .14, '#ffffff'); oval(.965, .15, '#bfe9fb'); oval(.8, .155, '#cdf0fd'); oval(.52, .16, '#ddf6ff');
        for (const [x, z, w, a] of [[-6, -2.6, 2.6, .5], [-5.2, -2.2, 1.4, .5], [5.4, 2.4, 3, .5], [6.6, 2.4, 1.5, .5], [1, -4.4, 1.8, .5], [-2, 4.4, 2, .5]]) p.box(x, .16, z, w, .006, .16, '#ffffff', { ry: a, flat: 1 });
        for (let i = 0; i < 46; i++) { const a = i / 46 * 2 * PI, r = .34 + (i * 37 % 10) * .035; ball(p, cos(a) * RX * 1.0, .1, sin(a) * RZ * 1.0, r, i % 3 ? '#ffffff' : '#eaf8ff', { seg: 7, sy: .62 }); }
      }, X, 0, Z + 7.9, { shadow: false }).g; ice.scale.set(.001, 1, .001);
      // bóng dưới chân: khung vẽ bóng thấp hơn mặt băng nên tự vẽ
      const sg = new T.CircleGeometry(1, 14).rotateX(-PI / 2), smt = new T.MeshBasicMaterial({ color: '#2d5f86', transparent: true, opacity: .2, depthWrite: false }), SH = new T.InstancedMesh(sg, smt, N + 2), M4 = new T.Matrix4(); SH.frustumCulled = false; SH.count = 0; C.scene.add(SH); m.clean(() => { C.scene.remove(SH); sg.dispose(); smt.dispose(); SH.dispose(); });
      talk(0); hiss(1.3, 2600, .16); G.sfx('star'); K.forEach(k => { k.anim('cheer'); }); let lift = 0, nt = 0;
      await tw(1300, u => { ice.scale.set(Math.max(.001, u), 1, Math.max(.001, u)); lift = u; if (u * 7 > nt) tune(nt++, .3, .1); drop(V3(X + rnd(-9, 9), rnd(3, 7), Z + rnd(2, 13)), 1, { up: 0, out: 1, g: 2, s: .13, life: 2.5, c: ['#ffffff', '#dff6ff'] }); }); K.forEach(k => k.anim());

      // ---------- đường trượt: từ cửa nhà tuyết, lượn số tám khắp hồ
      const flip = Math.random() < .5, raw = flip ? [[9, -1], [8.9, 2.6], [6.6, 5.6], [2, 5], [-3, 3.4], [-7.4, 5.2], [-7.6, 9.4], [-3.6, 11], [0, 8], [3.6, 4.8], [7.6, 5.6], [8, 10], [4, 12.4], [-1, 12], [-5, 8.6], [-7.6, 5.4], [-4.4, 3], [0, 4.6], [3.4, 8.6], [2.6, 11.6], [0, 12]]
        : [[9, -1], [8.9, 2.6], [5.6, 5.6], [0, 7.8], [-4.6, 10.8], [-8, 9.4], [-7.8, 5.2], [-4, 4], [.4, 7], [4.4, 11.4], [8, 10.2], [8, 6], [4.6, 3.4], [0, 3.4], [-4.6, 4.6], [-7.6, 8.4], [-5, 12], [0, 12.4]];
      const curve = new T.CatmullRomCurve3(raw.map(q => V3(X + q[0], ICE, Z + q[1])), false, 'centripetal'); curve.arcLengthDivisions = 500; const LEN = curve.getLength(), at = (s, o) => curve.getPointAt(clamp(s / LEN, 0, 1), o), dir = (s, o) => curve.getTangentAt(clamp(s / LEN, 0, 1), o), d1 = V3(0, 0, 0), d2 = V3(0, 0, 0);
      const head = (o, s, dt) => { at(s, o.pos); dir(s, d1); dir(s + .6, d2); const c = d1.x * d2.z - d1.z * d2.x; o.yaw = Math.atan2(d1.x, d1.z); o.roll += (clamp(c * 1.1, -.42, .42) - o.roll) * (1 - Math.exp(-dt * 8)); };
      // vệt giày trượt trên băng, hiện dần theo bước hai bé
      const NT = 320, tv = [], ti = []; for (let i = 0; i <= NT; i++) { const p = curve.getPointAt(i / NT), d = curve.getTangentAt(i / NT); for (const e of [-.2, -.13, .13, .2]) tv.push(p.x + d.z * e, ICE + .012, p.z - d.x * e); if (i < NT) for (const j of [0, 2]) { const a = i * 4 + j; ti.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } }
      const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(tv, 3)); tg.setIndex(ti); tg.setDrawRange(0, 0); const tm = new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide }), track = new T.Mesh(tg, tm); track.frustumCulled = false; C.scene.add(track); m.clean(() => { C.scene.remove(track); tg.dispose(); tm.dispose(); });

      // ---------- đàn cánh cụt
      const cols = G.shuffle(['#ff7a6b', '#ffd23f', '#2fa894', '#9b7bea', '#ff8fb8', '#ff9f43']), flock = cols.map((c, i) => { const g = m.prop(drawPenBody(c), 0, -40, 0, { shadow: false }).g, h = m.prop(drawPenHead, 0, 0, 0, { shadow: false }).g; g.add(h); h.position.set(0, 1.5, 0); g.visible = false; g.rotation.order = 'YXZ'; return { g, h, i, pos: V3(0, 0, 0), yaw: 0, roll: 0, lie: 1, gs: 0, up: 0, spin: 0, on: false }; });
      const team = [...K.map((k, i) => Object.assign(k, { back: i * 1.9, yaw: 0, roll: 0, up: 0, spin: 0, jt: -9 })), ...flock.map((f, i) => Object.assign(f, { back: 1.9 + 1.75 + i * 1.6, jt: -9 }))];
      let sH = 0, mode = 'wait', lastJ = 0, jn = 0; const eu = new T.Euler(0, 0, 0, 'YXZ');
      const jump = () => { if (dead || mode !== 'skate' || C.now - lastJ < .55) return; lastJ = C.now; tune(jn % 9, .4, .18); jn++; hiss(.12, 2400, .1); team.forEach((o, i) => { o.jt = C.now + i * .075; }); for (const k of K) drop(k.pos, 7, { up: 3, out: 3, s: .13, c: ['#ffffff', '#bfe9fb', '#ffd23f'] }); };
      const tick = (t, dt) => {
        if (dead) return; let n = 0;
        if (mode === 'wait') { P.lift = 0; for (const k of K) k.a.root.position.y += (ICE - .14) * lift; }
        for (const o of team) {
          const u = (t - o.jt) / .62; let h = 0, sp = 0; if (u > 0 && u < 1) { h = sin(u * PI) * 1.35; sp = 2 * PI * (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2); }
          if (mode === 'skate') { const s = sH - o.back; if (o.g) { if (s > .2) { if (!o.on) { o.on = true; o.g.visible = true; note(620, .09, 'square', .05, 820); } o.gs = Math.min(1, o.gs + dt * 4); } else { o.pos.set(0, -40, 0); continue; } } head(o, Math.max(0, s), dt); }
          if (o.g) { if (!o.on) continue; const l = o.lie, s = SC * Math.max(.001, o.gs); o.g.position.set(o.pos.x, o.pos.y + h + o.up + .42 * SC * l, o.pos.z); o.g.rotation.set(l * PI / 2, o.yaw + sp + o.spin, (o.roll + sin(t * 9 + o.i) * .07) * (l > .5 ? 1 : .6), 'YXZ'); if (l > 0) { const c = sin(o.yaw + sp) * .8 * l * SC, e = cos(o.yaw + sp) * .8 * l * SC; o.g.position.x -= c; o.g.position.z -= e; } o.g.scale.setScalar(s); o.h.rotation.set(-l * 1.35, 0, sin(t * 3 + o.i) * .08); }
          else if (o.on) { o.q.setFromEuler(eu.set(mode === 'skate' ? .1 : 0, o.yaw + sp, o.roll, 'YXZ')); o.pos.y = o.pos.y + 0; o.a.root.quaternion.copy(o.q); o.a.root.position.set(o.pos.x, o.pos.y + h + o.up, o.pos.z); if (mode === 'skate') { const w = sin(t * 5.2 + o.back), r = o.a.rig; if (h > .05) { r.armL.rotation.z = 2.7; r.armR.rotation.z = -2.7; r.legL.rotation.x = r.legR.rotation.x = 0; } else { r.legL.rotation.x = w * .5; r.legR.rotation.x = -w * .5; r.armL.rotation.z = 1.35 + w * .25; r.armR.rotation.z = -1.35 + w * .25; } } }
          const px = o.g ? o.pos.x : o.a.root.position.x, pz = o.g ? o.pos.z : o.a.root.position.z, hh = h + o.up, r = (o.g ? .62 : .66) * (1 - Math.min(.5, hh * .15)) * (o.g ? o.gs : lift); M4.makeScale(Math.max(.001, r), 1, Math.max(.001, r)); M4.setPosition(px, ICE + .02, pz); if (!o.g || o.up < .5) SH.setMatrixAt(n++, M4);
        }
        SH.count = n; SH.instanceMatrix.needsUpdate = true;
        if (mode === 'skate') { eye.x = X + (K[0].pos.x - X) * .42; eye.z = Z + 6.6 + (K[0].pos.z - Z - 7) * .3; { const a = Math.ceil(3.2 / LEN * NT), z = Math.round(sH / LEN * NT); tg.setDrawRange(a * 12, Math.max(0, z - a) * 12); } if (Math.random() < .35) drop(V3(X + rnd(-10, 10), rnd(5, 8), Z + rnd(1, 13)), 1, { up: 0, out: .8, g: 1.4, s: .12, life: 3, c: ['#ffffff'] }); }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));

      // ---------- 2. trượt nối đuôi, chạm thì cả đàn nhảy xoay
      await wait(500); const s0 = 3.75, go0 = K.map(k => ({ p: k.a.root.position.clone(), y: k.me ? P.yaw : pal.yaw })); K.forEach((k, i) => { k.pos.copy(go0[i].p); k.pos.y = ICE; k.on = true; });
      const g0 = V3(0, 0, 0); K.forEach(k => { k.yaw = go0[k.me ? 0 : 1].y; }); mode = 'line'; await tw(380, u => { K.forEach((k, i) => { at(s0 - k.back, g0); dir(s0 - k.back, d1); k.pos.lerpVectors(go0[i].p, g0, u); k.pos.y = ICE; k.yaw = turn(go0[i].y, Math.atan2(d1.x, d1.z), u); }); });
      sH = s0; mode = 'skate'; Object.assign(eye, { y: 1.2, dist: 17.5, pitch: .5 }); talk(1); onTap(m, jump); const finger = hand(m, () => ({ x: K[0].pos.x, y: 4.6, z: K[0].pos.z })); let tapped = 0; onTap(m, () => { if (!tapped++) finger.remove(); });
      const END = LEN; let v = 0; lastJ = C.now + .6;
      await m.guard(new Promise(res => { const k = (t, dt) => { if (dead) { W.ticks.delete(k); return res(); } v += ((END - sH < 6 ? Math.max(1.6, (END - sH) * 1.25) : 7.4) - v) * (1 - Math.exp(-dt * 2.2)); sH += v * dt; if (t - lastJ > (tapped ? 3.2 : 2.1) && END - sH > 8) jump(); if (sH >= END - .15) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); })); finger.remove();

      // ---------- 3. tháp cánh cụt
      mode = 'show'; Object.assign(eye, { x: X, z: Z + 8, y: 2.6, dist: 13, pitch: .2 }); const spots = Math.random() < .5 ? [[-1.12, 0], [0, 0], [1.12, 0], [-.56, 1], [.56, 1], [0, 2]] : [[-.56, 0], [.56, 0], [-.56, 1], [.56, 1], [0, 2], [0, 3]], ROW = 1.36;
      const order = K.map(k => k.pos.x), kx = order[0] < order[1] ? [-1, 1] : [1, -1];
      await Promise.all(K.map(async (k, i) => { const a = k.pos.clone(), ya = k.yaw, to = V3(X + kx[i] * 3, ICE, Z + 8.6), ra = k.roll; await tw(800, u => { k.pos.lerpVectors(a, to, u); k.yaw = turn(ya, 0, u); k.roll = ra * (1 - u); k.up = sin(u * PI) * .5; }); k.arms = 'up'; }));
      const put = async (f, j) => { const a = f.pos.clone(), ya = f.yaw, ra = f.roll, ua = f.up, [x, r] = spots[j], to = V3(X + x, ICE, Z + 7.6); note(500, .3, 'sine', .1, 1000); await tw(520, u => { f.pos.lerpVectors(a, to, u); f.up = ua + (r * ROW - ua) * u + sin(u * PI) * 1.6; f.yaw = turn(ya, 0, Math.min(1, u * 1.5)); f.lie = Math.max(0, 1 - u * 1.8); f.roll = ra * (1 - u); f.spin = r > 1 ? u * 2 * PI : 0; }); f.spin = 0; tune(j + 1, .4, .18); drop(V3(to.x, ICE + r * ROW + .1, to.z + .4), 6, { up: 2, out: 2.4, s: .12, c: ['#ffffff', '#bfe9fb'] }); };
      for (let j = 0; j < N; j++) { const q = put(flock[j], j); if (j === 3) talk(2); if (j < 3) { quiet(q); await wait(300); } else await q; }
      G.sfx('win'); K.forEach(k => { k.arms = ''; k.anim('cheer'); }); for (const s of [-1, 1]) drop(V3(X + s * 1.6, 4.6, Z + 7.4), 24, { up: 5, out: 4, s: .2, g: 5, life: 1.8 });
      await tw(2100, u => { flock.forEach((f, j) => { f.roll = sin(u * PI * 5) * .13 * (spots[j][1] + .4) * (1 - u * .4); f.pos.x = X + spots[j][0] - sin(u * PI * 5) * .1 * spots[j][1]; }); }); K.forEach(k => k.anim('wave'));

      // ---------- 4. cả đàn nhảy xuống, trượt về nhà tuyết, băng tan
      Object.assign(eye, { x: X + 2.4, z: Z + 5.4, y: 2, dist: 17, pitch: .36 }); const door = V3(X + 9, ICE, Z - .9);
      await Promise.all(flock.slice().reverse().map(async (f, j) => {
        await wait(j * 230); const a = f.pos.clone(), ua = f.up, ra = f.roll, w = V3(X + 2.8 + (j % 2) * 1.1, ICE, Z + 5.4 - (j % 3) * .5), mid = V3(X + 7.6, ICE, Z + 3), ya = Math.atan2(w.x - a.x, w.z - a.z); note(880, .25, 'sine', .08, 420);
        await tw(480, u => { f.pos.lerpVectors(a, w, u); f.up = ua * (1 - u * u) + sin(u * PI) * .9; f.yaw = turn(0, ya, u); f.roll = ra * (1 - u); f.lie = Math.max(0, u * 2 - 1); });
        const c = new T.QuadraticBezierCurve3(w, mid, door); await tw(900, u => { c.getPoint(u, f.pos); c.getTangent(Math.min(.999, u), d1); f.yaw = turn(f.yaw, Math.atan2(d1.x, d1.z), .25); f.gs = u > .85 ? Math.max(.001, 1 - (u - .85) / .15) : 1; }); f.on = false; f.g.visible = false; G.sfx('pop');
      }));
      tg.setDrawRange(0, 0); hiss(.9, 1800, .12); await tw(900, u => { const s = Math.max(.001, 1 - u); ice.scale.set(s, 1, s); lift = 1 - u; K.forEach(k => { k.pos.y = ICE - (ICE - .14) * u; }); smt.opacity = .2 * (1 - u); });
      K.forEach(k => { const o = k.base; o.x = k.pos.x; o.z = k.pos.z; o.yaw = 0; o.v = 0; if (!k.me) pal.spot = { x: k.pos.x, z: k.pos.z }; k.on = false; k.anim(); k.a.root.rotation.set(0, 0, 0); }); G.sfx('star');
    },
  });
})();


// Xe đầu tiên của bé: xe vàng mui trần
G.CITY.car({ id: 'buggy', name: 'Xe vàng', icon: '🚙', need: 0, speed: 19, seat: [-.45, .62, .1], seat2: [.45, .62, -.75],
  build(p, wheel) {
    p.soft(0, .45, 0, 2.3, .75, 4.3, '#ffc93d', { b: .28 }); p.soft(0, 1, 1.35, 2.05, .4, 1.3, '#ffd95e', { b: .16 }); p.box(0, 1.12, .62, 1.9, .65, .1, '#bfefff', { rx: -.3 });
    p.soft(0, .99, -.35, 1.9, .25, 1.9, '#7a4b2f', { b: .1 }); p.soft(0, 1.15, -1.5, 1.95, .75, .35, '#ff7a6b', { b: .12 });
    for (const s of [-1, 1]) { p.ball(s * .75, 1.02, 2.12, .22, '#fffbe0', { seg: 9 }); p.box(s * .75, .75, -2.14, .4, .22, .08, '#ff4d5e'); wheel(s * 1.12, 1.35, .52, '#ffffff'); wheel(s * 1.12, -1.35, .52, '#ffffff'); }
    p.box(0, .5, 2.2, 1.5, .2, .1, '#5b6478');
  } });


// Xe buýt nhỏ chạy trên phố: thân xanh ngọc, nóc kem, các bạn thú ngồi bên cửa sổ
G.CITY.car({ id: 'bus', name: 'Xe buýt', icon: '🚌', traffic: true, speed: 14, seat: [-.5, .85, -.2], seat2: [.5, .85, -.2],
  build(p, wheel) {
    const B = '#25b8b0', B2 = '#5fd6cd', W = '#fffaf0', K = '#39324f', PI = Math.PI;
    p.soft(0, .38, 0, 2.4, 1.3, 4.9, B, { b: .24 }); p.box(0, 1.64, 0, 2.1, .06, 4.5, '#6b4a35'); p.soft(0, 2.95, 0, 2.42, .34, 4.8, W, { b: .15 }); p.box(0, 3.27, -1.1, 1.2, .15, 1.2, B2);
    for (const s of [-1, 1]) {
      for (const z of [2.2, .95, -.25, -1.3, -2.25]) p.box(s * 1.1, 1.6, z, .14, 1.42, .16, B2);                       // cột cửa sổ
      p.box(s * 1.2, 1.18, 0, .05, .16, 4.3, '#ffc93d'); p.box(s * 1.2, 2.3, 2.34, .16, .07, .07, K); p.box(s * 1.23, 1.95, 2.36, .13, .5, .16, K);
      p.cyl(s * .85, 1, 2.42, .24, .07, '#fffbe0', { seg: 12, rx: PI / 2 }); p.box(s * .85, .9, -2.45, .32, .3, .07, '#ff4d5e'); wheel(s * 1.13, 1.45, .52, W); wheel(s * 1.13, -1.45, .52, W);
    }
    p.box(0, 1.6, -2.25, 2.2, .5, .12, B2);
    // cửa lên xuống bên phải (phía vỉa hè)
    p.box(-1.21, .55, .35, .06, 1.1, 1, W); for (const z of [.12, .58]) p.box(-1.235, .68, z, .05, .85, .36, '#8fd9ff', { top: '#d6f4ff' });
    p.box(0, .72, 2.44, .95, .2, .06, K); for (const z of [2.38, -2.38]) p.box(0, .38, z, 2.1, .2, .22, '#8a93a8');
    const o = { h: .5, bg: '#2b2140', fg: '#ffd95e', frame: W };
    p.sign(0, 2.85, 2.5, 'XE BUÝT', { ...o, w: 1.9 }); p.sign(0, 2.85, -2.5, 'XE BUÝT', { ...o, w: 1.9, ry: PI }); p.sign(1.24, .62, -.1, '🚌', { w: .52, h: .52, bg: W, board: false, ry: PI / 2 });
    const ban = (x, z, ry, fur, shirt, ear, cap) => p.at(x, 1.7, z, ry, q => {
      q.ball(0, .08, 0, .32, shirt, { seg: 6 }); q.ball(0, .62, 0, .34, fur, { seg: 7 }); q.ball(0, .53, .28, .13, '#fff3df', { seg: 5 }); q.box(0, .54, .39, .09, .07, .05, '#2b2140');
      for (const s of [-1, 1]) { q.box(s * .13, .66, .3, .07, .1, .05, '#2b2140'); if (ear === 'tri') q.cone(s * .2, .85, 0, .13, .26, fur, { seg: 4 }); else q.ball(s * .24, .88, 0, .12, fur, { seg: 6 }); }
      if (cap) { q.cyl(0, .86, 0, .27, .14, cap, { seg: 9 }); q.box(0, .86, .27, .4, .05, .22, cap); }
    });
    ban(.5, 1.45, 0, '#ff8a3d', '#4b5d8c', 'tri', '#3f6fd8'); ban(.72, -1.75, .9, '#ffb3c4', '#ffd23f', 'tri'); ban(-.72, -1.75, -.9, '#c9a27a', '#ff7a6b', 'round');
  } });


// Xe cứu hoả nhỏ: buồng lái mui trần cho hai bé ngồi cạnh nhau, thùng sau có thang, đèn, cuộn vòi. 114 là số gọi cứu hoả.
G.CITY.car({ id: 'cuuhoa', name: 'Xe cứu hoả', icon: '🚒', need: 4, speed: 21, seat: [.55, .66, .26], seat2: [-.55, .66, .14],
  build(p, wheel) {
    const R = '#f0382e', D = '#c9261f', W = '#fffaf0', M = '#cfd8e4', K = '#4b5568', H = Math.PI / 2;
    // khung gầm, mũi xe, buồng lái
    p.soft(0, .4, 0, 2.2, .7, 4.6, R, { b: .2 }); p.soft(0, .85, 1.7, 2.1, .62, 1.2, R, { b: .2 });
    for (const s of [-1, 1]) p.soft(s * 1.03, .95, .45, .13, .5, 1.6, R, { b: .06 });
    p.box(0, 1, -.36, 1.9, .85, .2, '#5a3a2c');                                            // lưng ghế
    p.box(0, 1.4, 1.2, 1.8, .42, .08, '#bfefff', { rx: -.25 }); p.ring(.55, 1.5, .93, .21, .04, K, { rx: -.6, seg: 10 });
    // thùng sau: cửa cuốn bạc, vạch trắng, số 114
    p.soft(0, .95, -1.42, 2.2, .85, 1.75, R, { b: .12 }); p.box(0, 1.76, -1.42, 1.9, .07, 1.5, M);
    for (const s of [-1, 1]) {
      p.box(s * 1.09, .74, 0, .06, .13, 4, W); p.box(s * 1.1, 1.02, -1.98, .06, .6, .5, M); for (let i = 0; i < 2; i++) p.box(s * 1.13, 1.18 + i * .22, -1.98, .03, .04, .5, '#94a1b3');
      p.sign(s * 1.16, 1.06, -1.16, '114', { w: .95, h: .52, ry: s * H, bg: W, fg: D, board: false }); p.box(s * 1.1, 1.02, -1.16, .08, .6, 1.03, D);
      // đèn trước, đèn sau, đèn xoay xanh đỏ
      p.cyl(s * .74, 1.12, 2.24, .22, .15, '#fffbe0', { rx: H, r2: .17, seg: 10 }); p.box(s * .8, .98, -2.32, .3, .26, .08, '#ffb52e');
      p.cyl(s * .9, 1.76, -.72, .2, .1, K, { seg: 8 }); p.cyl(s * .9, 1.86, -.72, .17, .22, s > 0 ? '#b3202f' : '#1f5cb8', { seg: 6, r2: .1 });
      p.part(s * .9, 1.93, -.72, q => { q.cyl(0, -.1, 0, .22, .32, s > 0 ? '#ff2a3c' : '#2a90ff', { seg: 7, r2: .14, top: s > 0 ? '#ff9a9a' : '#9fd8ff', flat: 1 }); },
        (g, t) => { const m = g.children[0]; if (!m.userData.sang) { m.userData.sang = 1; m.material = new window.THREE.MeshBasicMaterial({ vertexColors: true }); } g.rotation.y = t * 3; g.scale.setScalar(Math.max(.01, Math.min(1, Math.sin(t * 7) * s * 2.5 + .1))); });   // hai đèn thay nhau sáng, khoảng một nhịp mỗi giây
      wheel(s * 1.06, 1.45, .54, '#ffd23f'); wheel(s * 1.06, -1.4, .54, '#ffd23f');
    }
    p.box(0, .48, 2.32, 1.9, .24, .16, M); p.box(0, .86, 2.3, .9, .3, .06, K); for (const y of [.92, 1.05]) p.box(0, y, 2.33, .9, .05, .04, M);
    p.cyl(0, 1.45, 1.75, .17, .2, '#ffd23f', { seg: 8, r2: .08 });       // chuông vàng
    // cuộn vòi nước ở đuôi xe
    p.cyl(0, 1.22, -2.28, .33, .16, '#ffd23f', { rx: -H, seg: 12 }); p.cyl(0, 1.22, -2.4, .14, .1, D, { rx: -H, seg: 8 }); p.box(0, .48, -2.34, 1.9, .2, .14, M);
    // thang bạc gác chéo trên thùng
    const a = .2, y0 = 1.95, z0 = -.68, L = 1.8, at = t => [y0 + Math.sin(a) * t, z0 - Math.cos(a) * t];
    for (const s of [-1, 1]) { const [y, z] = at(L / 2); p.box(s * .33, y, z, .1, .13, L, W, { rx: a }); }
    for (let i = 0; i < 5; i++) { const [y, z] = at(.18 + i * .36); p.box(0, y + .03, z, .62, .08, .08, W); }
    { const [y, z] = at(1.55); p.box(0, 1.8, z, .3, y - 1.8, .3, K); p.box(0, 1.8, -.8, .5, .17, .2, K); }
  } });


// Xe cứu thương thú nhồi bông: hai bé ngồi trước mui trần, sau là giường có gấu bông dán băng đắp chăn và thỏ bông đeo nơ
G.CITY.car({ id: 'cuuthuong', name: 'Xe cứu thương gấu bông', icon: '🚑', need: 7, speed: 21, seat: [-.68, 1.02, .27], seat2: [.68, 1.02, .27],
  build(p, wheel) {
    const PI = Math.PI, trang = '#ffffff', hong = '#ff6f8f', ngoc = '#7fdcc8', nau = '#c98a55', kem = '#ffe9c9', muc = '#2b2140';
    const tim = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 34C-46 4-34-32-12-30-4-29 0-20 0-18 0-20 4-29 12-30 34-32 46 4 0 34z" fill="#ff3d5e"/><path d="M-5-17H5V-6H16V4H5V15H-5V4H-16V-6H-5z" fill="#fff"/></g>`;
    p.soft(0, .42, 0, 2.3, .66, 4.5, trang, { b: .22 }); p.box(0, .6, 0, 2.34, .2, 3.9, hong);                                // thân, sọc hồng
    p.soft(0, 1, 1.62, 2.1, .42, 1.15, trang, { b: .16 }); p.box(0, 1.2, 1.24, 1.95, .48, .08, '#bfefff', { rx: -.2 });      // nắp máy, kính thấp
    p.at(0, 1.43, 1.36, PI, q => q.sign(0, 0, 0, `<svg viewBox="0 0 80 80">${tim(40, 38, 1.05)}</svg>`, { w: .72, h: .72, rx: -PI / 2, board: false }));
    p.box(0, 1, .35, 1.95, .3, 1.1, hong); p.box(0, 1, -.25, 2.2, .8, .16, ngoc);                                            // ghế, lưng ghế
    // thùng sau mui trần
    p.box(0, 1, -1.25, 2.1, .12, 1.9, ngoc); p.box(0, 1, -2.2, 2.26, .62, .12, trang); p.box(0, 1.6, -2.2, 2.3, .08, .18, hong);
    for (const s of [-1, 1]) {
      p.box(s * 1.08, 1, -1.25, .12, .62, 1.9, trang); p.box(s * 1.08, 1.6, -1.25, .18, .08, 1.95, hong);
      p.sign(s * 1.155, 1.04, -1.22, `<svg viewBox="0 0 170 54"><path d="M52 27h16l8-15 12 30 9-15h15" fill="none" stroke="#ff6f8f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${tim(26, 25, .72)}<g fill="#c98a55"><circle cx="128" cy="13" r="8"/><circle cx="156" cy="13" r="8"/><circle cx="142" cy="28" r="20"/></g><ellipse cx="142" cy="35" rx="9" ry="7" fill="#ffe9c9"/><g fill="#2b2140"><circle cx="134" cy="25" r="2.6"/><circle cx="150" cy="25" r="2.6"/><circle cx="142" cy="32" r="3"/></g></svg>`, { w: 1.7, h: .54, ry: s * PI / 2, board: false });
      // đèn hiệu bốn góc, đèn trước, đèn sau
      const den = s < 0 ? '#b3202f' : '#1f5cb8', sang = s < 0 ? '#ff2a3c' : '#2a90ff';
      p.box(s * .98, 1.66, -2.15, .36, .1, .36, '#5b6478'); p.cyl(s * .98, 1.76, -2.15, .16, .24, den, { seg: 4, r2: .1 });
      p.box(s * .8, 1.38, 1.75, .36, .1, .36, '#5b6478'); p.cyl(s * .8, 1.48, 1.75, .16, .24, den, { seg: 4, r2: .1 });
      p.cyl(s * .74, .98, 2.14, .2, .14, '#fff3b0', { rx: PI / 2, seg: 6 }); p.box(s * .88, .82, -2.24, .32, .18, .08, '#ff3d4f');
      p.part(s * .98, 1.76, -2.15, q => { for (const [x, y, z] of [[0, 0, 0], [-s * .18, -.28, 3.9]]) q.cyl(x, y - .01, z, .2, .3, sang, { seg: 5, r2: .13, top: s < 0 ? '#ff9a9a' : '#9fd8ff', flat: 1 }); },
        (g, t) => { const m = g.children[0]; if (!m.userData.sang) { m.userData.sang = 1; m.material = new window.THREE.MeshBasicMaterial({ vertexColors: true }); } g.visible = Math.sin(t * 7) * s > 0; });   // bên đỏ, bên xanh thay nhau sáng
      wheel(s * 1.08, 1.4, .5, hong); wheel(s * 1.08, -1.4, .5, hong);
    }
    p.box(0, .46, 2.24, 1.6, .18, .1, ngoc);
    p.sign(0, 1.03, -2.275, `<svg viewBox="0 0 80 80">${tim(40, 38, 1.05)}</svg>`, { w: .56, h: .56, ry: PI, board: false });
    // giường, gấu bông gối đầu sát lưng ghế, mặt nhìn về đuôi xe
    p.box(-.42, 1.12, -1.25, 1, .2, 1.75, '#fff6e6'); p.box(-.42, 1.3, -.62, .9, .2, .46, trang, { rx: .35 });
    p.ball(-.42, 1.42, -1.45, .4, '#8ec9ff', { seg: 7, sy: .7, sz: 1.5 }); p.box(-.42, 1.32, -1.3, 1.02, .1, .2, '#ffd23f');
    const mat = (x, y, z, R, mau, rx) => { const c = Math.cos(rx), n = Math.sin(rx), f = (dx, dy, dz, r, m, o) => p.ball(x + dx * R, y + (dy * c + dz * n) * R, z + (dy * n - dz * c) * R, r * R, m, { seg: 6, ...o });
      const cham = (dx, dy, dz, r) => p.cyl(x + dx * R, y + (dy * c + dz * n) * R, z + (dy * n - dz * c) * R, r * R, .05, muc, { seg: 5, rx: rx - PI / 2 });
      f(0, 0, 0, 1, mau, { seg: 9 }); f(0, -.28, .8, .4, kem); cham(0, -.18, 1.14, .15); for (const s of [-1, 1]) cham(s * .36, .16, .9, .14); return f; };
    const g = mat(-.42, 1.78, -.72, .38, nau, .75); for (const s of [-1, 1]) g(s * .72, .75, 0, .36, nau);
    p.box(-.25, 2.1, -.83, .3, .05, .12, '#ffd9a8', { ry: .5, rx: -.6 });
    // thỏ bông ngồi cạnh, tai dài, nơ hồng
    p.ball(.55, 1.4, -1.35, .32, '#f3ecff', { seg: 7 });
    mat(.55, 1.92, -1.35, .32, '#f3ecff', .2); for (const s of [-1, 1]) p.ball(.55 + s * .15, 2.36, -1.28, .1, s < 0 ? '#ffb3cc' : '#f3ecff', { seg: 5, sy: 2.6, rz: -s * .18 });
    for (const s of [-1, 1]) p.cone(.55 + s * .02, 1.64, -1.66, .1, .2, hong, { seg: 5, rz: s * PI / 2 });
  } });


// Xe khủng long: thân xanh mui trần, đầu khủng long cười ở mũi xe, gai cam dọc lưng, đuôi cong vểnh phía sau
G.CITY.car({ id: 'dinocar', name: 'Xe khủng long', icon: '🦖', need: 14, speed: 22, seat: [-.58, .72, -.2], seat2: [.58, .72, .1],
  build(p, wheel) {
    const X = '#5cc84f', D = '#3fa845', B = '#fff0b8', CAM = '#ff8a3d', K = '#2b2140', W = '#ffffff', H = Math.PI / 2;
    // thân, bụng, khoang ngồi, lưng ghế
    p.soft(0, .42, -.15, 2.2, .8, 3.7, X, { b: .3 }); p.box(0, .34, -.1, 1.8, .3, 3.4, B);
    p.box(0, 1.02, -.1, 1.8, .22, 1.5, '#7a4b2f'); p.box(0, 1.05, -.97, 2, .82, .26, D, { top: X });
    // cổ và đầu: mõm dài, hai mắt to trên trán, miệng cười có răng
    p.soft(0, .8, 1.25, 1.9, .55, .9, X, { b: .22 });
    p.box(0, .74, 1.9, 1.5, .28, 1.06, B); p.box(0, 1, 1.9, 1.42, .12, 1, '#a8434f'); p.soft(0, 1.08, 1.88, 1.7, .48, 1.16, X, { b: .2 });
    for (const s of [-1, 1]) {
      p.box(s * 1, 1, -.1, .18, .4, 1.7, X);
      p.ball(s * .48, 1.6, 1.55, .32, X, { seg: 7 }); p.ball(s * .48, 1.64, 1.74, .22, W, { seg: 7 }); p.ball(s * .46, 1.65, 1.91, .11, K, { seg: 6 }); p.box(s * .43, 1.69, 1.99, .06, .06, .05, W);
      p.cyl(s * .3, 1.42, 2.42, .08, .06, D, { seg: 6, rx: H }); p.cyl(s * .82, 1.25, 1.75, .15, .06, '#ff9fb2', { seg: 7, rz: -s * H });
      for (const x of [.2, .55]) p.cone(s * x, 1.12, 2.4, .1, .2, W, { seg: 4, rx: Math.PI });
      for (const [y, z, r] of [[1.22, -.4, .13], [1.2, .2, .1]]) p.cyl(s * 1.07, y, z, r, .05, D, { seg: 7, rz: -s * H });
      p.box(s * .8, .8, -1.99, .3, .2, .08, '#ff4d5e');
      wheel(s * 1.08, 1.25, .54, '#ffd23f'); wheel(s * 1.08, -1.3, .54, '#ffd23f');
    }
    // đuôi thon dần, cong lên và ngoặt sang bên: các khúc nối liền [x, y, z, bán kính]
    const T = [[0, .95, -1.35, .66], [0, 1.02, -1.83, .5], [.1, 1.3, -2.08, .36], [.3, 1.68, -2.16, .25], [.62, 1.98, -2.14, .15], [.95, 2.1, -2.06, .02]];
    for (let i = 0; i < 5; i++) {
      const [x, y, z, r] = T[i], [a, b, c, k] = T[i + 1], dx = a - x, dy = b - y, dz = c - z, L = Math.hypot(dx, dy, dz);
      p.cyl(x, y, z, r, L, X, { r2: k, seg: 8, open: true, rx: Math.asin(dz / L), rz: Math.atan2(-dx, dy) }); if (i && i < 4) p.ball(x, y, z, r, X, { seg: 7 });
    }
    // gai: trên trán, sau lưng ghế, dọc đuôi
    const gai = (x, y, z, r, h, rx, rz = 0) => p.cone(x, y, z, r, h, CAM, { seg: 4, rx, rz, top: '#ffd23f' });
    gai(0, 1.52, 1.75, .17, .36, -.2); gai(0, 1.32, 1.25, .2, .42, -.2);
    gai(0, 1.82, -.98, .26, .55, -.2); gai(0, 1.5, -1.42, .26, .55, -.4); gai(0, 1.42, -1.9, .22, .42, -.7); gai(.02, 1.62, -2.2, .15, .26, -1, .4); gai(.36, 1.92, -2.18, .12, .3, -.3, .5);
  } });


// Xe bán kem: hai bé ngồi ghế trước mui trần, thùng kem thấp phía sau, cây kem ốc quế khổng lồ trên nóc
G.CITY.car({ id: 'kem', name: 'Xe kem', icon: '🍦', need: 2, speed: 19, seat: [-.62, 1.08, .42], seat2: [.62, 1.08, .42],
  build(p, wheel) {
    const PI = Math.PI, hong = '#ff9ec4', kem = '#fff6e6', bac = '#7fdcc8', que = '#e9a552';
    p.soft(0, .42, 0, 2.3, .72, 4.5, hong, { b: .24 }); p.box(0, .5, 0, 2.34, .14, 3.7, kem);                          // thân, sọc kem
    p.soft(0, 1, 1.62, 2.1, .42, 1.1, '#ffb7d3', { b: .16 }); p.box(0, 1.2, 1.12, 1.95, .5, .08, '#bfefff', { rx: -.3 });   // nắp máy, kính thấp
    p.box(0, 1, .35, 1.95, .37, 1.1, '#7a4b2f'); p.box(0, 1.1, -.22, 2, .7, .16, bac);                                 // ghế, lưng ghế
    p.box(0, 1, -1.28, 2.2, .95, 1.85, kem); p.box(0, 1.9, -1.28, 2.32, .14, 1.97, hong);                 // thùng kem, nóc
    for (const s of [-1, 1]) {
      p.box(s * 1.1, 1.2, -1.28, .06, .42, 1.3, '#5b4a78'); p.box(s * 1.16, 1.12, -1.28, .28, .07, 1.45, bac);          // quầy bán
      for (let i = 0; i < 5; i++) p.box(s * 1.1, 1.69, -1.92 + i * .32, .4, .06, .32, i % 2 ? kem : '#ff6f91', { rz: -s * .45 });
      [['#ff7aa2', -1.65], ['#8a5a34', -1.28], ['#9be08a', -.91]].forEach(([c, z]) => p.ball(s * 1.165, 1.27, z, .13, c, { seg: 5 }));
      p.cyl(s * .72, .98, 2.12, .22, .16, '#fffbe0', { rx: PI / 2, seg: 10 }); p.box(s * .85, .72, -2.24, .34, .2, .08, '#ff4d5e');
      wheel(s * 1.1, 1.4, .5, bac); wheel(s * 1.1, -1.4, .5, bac);
    }
    p.box(0, .48, 2.24, 1.5, .18, .1, '#8a6fb0'); p.sign(0, 1.22, -2.27, 'KEM', { w: 1.2, h: .5, ry: PI, bg: '#ff6f91', fg: '#ffffff', board: false });
    // cây kem
    p.cyl(0, 2.02, -1.35, .3, .16, bac, { seg: 8 });
    p.cyl(0, 2.1, -1.35, .1, 1.85, que, { r2: .46, seg: 10, top: '#f6c479' });
    for (const [y, r] of [[2.8, .26], [3.25, .35], [3.7, .44]]) p.cyl(0, y, -1.35, r, .07, '#c47f35', { seg: 10, open: true, r2: r + .015 });
    p.ball(0, 4.18, -1.35, .62, '#ff8fb8', { seg: 10, sy: .8 }); p.ball(0, 4.65, -1.35, .49, '#fff3d6', { seg: 10, sy: .8 }); p.ball(0, 5.02, -1.35, .34, '#8a5a34', { seg: 9, sy: .85 }); p.ball(0, 5.36, -1.35, .15, '#f0304a', { seg: 7 });
    ['#ffd23f', '#5ac8fa', '#7ed957', '#ffffff', '#b48cff'].forEach((c, i) => { const a = i * 1.257; p.box(Math.cos(a) * .58, 4.2 + (i % 2) * .14, -1.35 + Math.sin(a) * .58, .08, .2, .08, c, { rz: .7, ry: a }); });
  } });


// Mô tô của bé (có ngay từ đầu, chạy trên phố như ô tô) và xe máy của bác chó giao bánh chạy trên phố. `bike`: xe hai bánh, nghiêng vào khúc cua (city_s_dichuyen.js), lên xe là đội mũ bảo hiểm (city_s_mubaohiem.js)
G.CITY.car({ id: 'moto', name: 'Mô tô', icon: '🏍️', need: 0, speed: 22, bike: true, seat: [0, .92, -.12], seat2: [0, 1, -1.02],
  build(p, wheel, mau = '#ff5a4d') {
    const K = '#39324f', M = '#cfd8e4', W = '#fffaf0', Y = '#ffd23f', H = Math.PI / 2;
    // khung, máy, ống xả
    p.box(0, .5, 0, .34, .5, 1.5, K); p.soft(0, .42, .1, .72, .55, .8, M, { b: .12 }); for (let i = 0; i < 3; i++) p.box(0, .52 + i * .14, .1, .8, .05, .72, '#8a93a8');
    for (const s of [-1, 1]) { p.cyl(s * .42, .5, -.1, .12, 1.45, M, { rx: -H + .12, r2: .16, seg: 8 }); p.cyl(s * .42, .67, -1.52, .12, .04, K, { rx: -H + .12, seg: 8 }); }
    // bình xăng tròn, yên dài cho hai bé, đuôi xe
    p.ball(0, 1.14, .5, .46, mau, { seg: 12, sy: .72, sz: 1.35 }); p.ball(0, 1.42, .42, .12, M, { seg: 7, sy: .5 });
    p.soft(0, 1.02, -.62, .62, .28, 1.75, '#7a4b2f', { b: .12 }); p.soft(0, .84, -.95, .56, .26, 1.3, mau, { b: .1 }); p.soft(0, 1.1, -1.55, .5, .34, .3, mau, { b: .1 });
    // chắn bùn, càng trước, tay lái, đèn mắt cười
    for (const z of [1.28, -1.28]) for (let i = -2; i <= 2; i++) p.box(0, .56 + Math.cos(i * .45) * .72, z + Math.sin(i * .45) * .72, .46, .07, .36, mau, { rx: i * .45 });
    for (const s of [-1, 1]) {
      p.cyl(s * .27, .56, 1.28, .07, 1.25, M, { rx: -.42, seg: 7 }); p.cyl(s * .1, 1.62, .78, .055, .62, K, { rz: -s * H + s * .16, rx: 0, seg: 6 }); p.cyl(s * .62, 1.7, .78, .09, .24, '#ff9f43', { rz: -s * H + s * .16, seg: 7 });
      p.cyl(s * .42, 1.72, .84, .04, .34, K, { rz: -s * .5, seg: 5 }); p.ball(s * .6, 2.08, .84, .15, '#bfefff', { seg: 7, sz: .4 });
      p.box(s * .33, .82, -.62, .06, .22, .7, Y); p.box(s * .17, 1.16, -1.72, .2, .16, .06, '#ff4d5e');
    }
    p.ball(0, 1.42, 1.08, .32, mau, { seg: 10, sz: .8 }); p.cyl(0, 1.42, 1.22, .25, .16, '#fffbe0', { rx: H, seg: 12 }); p.box(0, 1.66, 1, .56, .36, .05, '#bfefff', { rx: -.5 });
    p.box(0, 1.02, 1.33, .34, .24, .05, W); wheel(0, 1.28, .6, Y); wheel(0, -1.28, .6, Y);
  } });
G.CITY.car({ id: 'xemay', name: 'Xe máy giao bánh', icon: '🛵', traffic: true, bike: true, speed: 12,
  build(p, wheel) {
    const X = '#5fd0b5', K = '#39324f', W = '#fffaf0', FUR = '#d9a066', R = '#ff6f61', H = Math.PI / 2;
    p.soft(0, .5, -.75, .8, .62, 1.35, X, { b: .2 }); p.box(0, .48, .2, .7, .1, .95, K); p.soft(0, .5, .82, .8, 1.05, .22, X, { b: .1 }); p.soft(0, 1.1, -.62, .6, .16, .95, '#7a4b2f', { b: .07 });
    p.cyl(0, 1.4, .82, .06, .3, K, { seg: 6 }); for (const s of [-1, 1]) { p.cyl(0, 1.66, .8, .05, .5, K, { rz: -s * H, seg: 6 }); p.cyl(s * .4, 1.66, .8, .08, .2, R, { rz: -s * H, seg: 7 }); p.ball(s * .45, 1.95, .86, .12, '#bfefff', { seg: 6, sz: .4 }); }
    p.ball(0, 1.5, .96, .2, '#fffbe0', { seg: 9 }); p.box(0, .78, -1.44, .4, .16, .06, '#ff4d5e'); p.box(0, .62, 1.16, .4, .08, .8, X);
    // thùng bánh
    p.soft(0, 1.22, -1.32, 1.05, .9, .85, R, { b: .1 }); p.box(0, 1.98, -1.32, 1.1, .16, .9, W); p.sign(0, 1.34, -1.77, '🍰', { w: .62, h: .62, bg: W, board: false, ry: Math.PI }); for (const s of [-1, 1]) p.sign(s * .54, 1.34, -1.32, '🍰', { w: .62, h: .62, bg: W, board: false, ry: s * H });
    // bác chó đội mũ bảo hiểm
    p.cyl(0, 1.24, -.42, .36, .72, '#3fa9f5', { r2: .27, seg: 10 }); p.ball(0, 2.3, -.4, .44, FUR, { seg: 9 }); p.ball(0, 2.2, -.04, .17, '#fff3df', { seg: 6 }); p.ball(0, 2.27, .1, .06, K, { seg: 5 }); p.ball(0, 2.44, -.42, .5, '#ffd23f', { seg: 9, sy: .74 }); p.cyl(0, 2.36, -.36, .55, .06, R, { seg: 12 });
    for (const s of [-1, 1]) { p.ball(s * .16, 2.3, -.02, .06, K, { seg: 6 }); p.ball(s * .45, 2.12, -.42, .13, '#8a5a34', { seg: 6, sy: 1.8 }); p.cyl(s * .3, 1.85, -.38, .1, .98, '#3fa9f5', { rx: 1.75, rz: -s * .08, seg: 6 }); p.cyl(s * .22, 1.24, -.3, .13, .55, '#4b5d8c', { rx: H, seg: 6 }); p.cyl(s * .22, .6, .22, .12, .66, '#4b5d8c', { seg: 6 }); p.box(s * .22, .56, .32, .2, .14, .42, '#6b4a35'); }
    wheel(0, 1.2, .46, W); wheel(0, -1, .46, W);
  } });


// Xe robot: đầu xe là mặt robot cười, mắt sáng, tai tròn có ăng ten; hai bé ngồi cạnh nhau, mui trần, lưng ghế cao phía sau
G.CITY.car({ id: 'robotcar', name: 'Xe robot', icon: '🤖', need: 10, speed: 22, seat: [-.66, 1.05, -.1], seat2: [.66, 1.05, -.1],
  build(p, wheel) {
    const PI = Math.PI, ngoc = '#45c1cf', dam = '#2f93a6', kem = '#fff3dc', vang = '#ffcb45', cam = '#ff7a6b', muc = '#2b3560', thep = '#b9c6d6', sang = '#8df0ff';
    p.box(0, .4, 0, 1.8, .2, 4, muc); p.soft(0, .5, -.35, 2.1, .62, 3.5, ngoc, { b: .2 }); p.box(0, .66, -.35, 2.14, .13, 3, kem);   // gầm, thân, sọc
    // đầu robot ở mũi xe: hộp to, màn hình tối, mắt, má hồng, miệng cười
    p.soft(0, .42, 1.6, 2.1, 1.3, 1.3, ngoc, { b: .28, top: '#7fe0e6' }); p.box(0, .58, 2.2, 1.76, 1, .16, muc, { flat: 1 });
    p.sign(0, .58, 2.29, '<svg viewBox="0 0 176 100"><rect width="176" height="100" fill="#2b3560"/><path d="M54 54Q88 100 122 54" fill="none" stroke="#fff3dc" stroke-width="9" stroke-linecap="round"/><circle cx="22" cy="62" r="11" fill="#ff7a6b"/><circle cx="154" cy="62" r="11" fill="#ff7a6b"/></svg>', { w: 1.76, h: 1, board: false });
    for (const s of [-1, 1]) {
      p.ball(s * .45, 1.22, 2.28, .22, sang, { seg: 9, sz: .4, flat: 1 }); p.ball(s * .45, 1.22, 2.35, .11, muc, { seg: 6, sz: .4 }); p.box(s * .45 + .05, 1.25, 2.39, .07, .07, .03, '#ffffff', { flat: 1 });
    }
    // tai tròn và hai ăng ten nghiêng ra ngoài
    for (const s of [-1, 1]) {
      p.cyl(s * 1.17, 1.3, 1.6, .27, .16, vang, { rz: s * PI / 2, seg: 10 }); p.cyl(s * .85, 1.62, 1.6, .13, .14, thep, { seg: 6 });
      p.cyl(s * .85, 1.7, 1.6, .045, .9, thep, { seg: 5, rz: -s * .3 }); p.ball(s * 1.12, 2.62, 1.6, .16, cam, { seg: 7 });
    }
    // khoang ngồi: ghế, bảng lái có đèn, lưng ghế
    p.box(0, 1.05, -.25, 1.8, .24, 1.3, '#7a4b2f'); p.box(0, 1.4, .92, 1.6, .26, .14, dam, { rx: -.35 });
    [cam, vang, '#7ed957'].forEach((c, i) => p.box(-.3 + i * .3, 1.57, .85, .13, .1, .1, c, { rx: -.35 }));
    for (const s of [-1, 1]) { p.box(s * .98, .95, -.3, .18, .42, 1.6, dam); }
    p.box(0, .95, -1.15, 2.05, .95, .26, vang);
    // ba lô máy phía sau: đồng hồ, đèn hậu, ăng ten ngắn phát sóng (thấp để không che đầu bé)
    p.soft(0, .85, -1.7, 1.7, .85, .85, kem, { b: .16 });
    p.sign(0, 1.02, -2.14, '<svg viewBox="0 0 120 60"><rect width="120" height="60" rx="12" fill="#2b3560"/><path d="M36 48C14 32 20 12 36 22C52 12 58 32 36 48z" fill="#ff7a6b"/><rect x="66" y="32" width="10" height="16" rx="2" fill="#ffcb45"/><rect x="81" y="23" width="10" height="25" rx="2" fill="#7ed957"/><rect x="96" y="13" width="10" height="35" rx="2" fill="#8df0ff"/></svg>', { w: 1.2, h: .6, ry: PI, board: false });
    for (const s of [-1, 1]) p.box(s * .82, .68, -2.12, .32, .2, .08, '#ff4d5e');
    p.cyl(0, 1.68, -1.7, .2, .16, dam, { seg: 7 }); p.cyl(0, 1.8, -1.7, .06, .6, thep, { seg: 5 }); p.ball(0, 2.48, -1.7, .17, cam, { seg: 7 });
    for (const [y, r] of [[1.98, .32], [2.17, .23]]) p.cyl(0, y, -1.7, r, .06, vang, { seg: 8 });
    // tay robot dọc hông: vai tròn, cánh tay, bàn tay kẹp
    for (const s of [-1, 1]) {
      p.cyl(s * 1.1, 1.03, -.55, .18, .15, vang, { rz: -s * PI / 2, seg: 8 }); p.box(s * 1.16, .95, -.1, .13, .15, .8, thep); p.box(s * 1.16, .9, .38, .16, .26, .16, cam);
      for (const e of [-1, 1]) p.box(s * 1.16, .98 + e * .1, .54, .1, .08, .24, cam);
      wheel(s * 1.02, 1.4, .5, vang); wheel(s * 1.02, -1.45, .5, vang);
    }
  } });


// Taxi vàng chạy trên phố: chú gấu lái xe, sọc ca rô, hộp đèn TAXI trên nóc
G.CITY.car({ id: 'taxi', name: 'Taxi vàng', icon: '🚕', traffic: true, speed: 17, seat: [-.5, .14, -.75], seat2: [.5, .14, -.75],
  build(p, wheel) {
    const Y = '#ffc62e', Y2 = '#ffd95e', K = '#39324f', W = '#fffaf0';
    p.soft(0, .4, 0, 2.3, .82, 4.6, Y, { b: .28 }); p.soft(0, 1.02, 1.62, 2.05, .3, 1.15, Y2, { b: .13 }); p.box(0, 1.2, -1.95, 1.9, .08, .5, Y2);
    p.box(0, 1.2, -.32, 1.9, .06, 2.6, '#6b4a35'); p.box(0, 1.1, -1.5, 1.8, .62, .26, '#e8604c', { rx: -.1 });
    // khoang xe: bốn cột, nóc, cửa sổ mở nên nhìn thấy bác tài
    for (const s of [-1, 1]) {
      p.box(s * .98, 1.12, .98, .13, 1.38, .13, Y2, { rx: -.2 }); p.box(s * .98, 1.12, -.4, .13, 1.34, .16, Y2); p.box(s * .98, 1.12, -1.72, .16, 1.36, .2, Y2, { rx: .1 });
      for (let i = 0; i < 8; i++) p.box(s * 1.155, .8 + (i % 2) * .15, -.77 + i * .22, .05, .15, .22, K); p.box(s * 1.145, .8, 0, .04, .3, 1.8, W);
      p.box(s * 1.17, 1.24, .92, .26, .24, .14, K);
      p.ball(s * .76, .98, 2.2, .25, '#fffbe0', { seg: 8 }); p.box(s * .78, .78, -2.31, .4, .24, .08, '#ff4d5e'); wheel(s * 1.1, 1.42, .52, W); wheel(s * 1.1, -1.42, .52, W);
    }
    p.soft(0, 2.4, -.42, 2.2, .24, 2.75, Y, { b: .11 });
    p.box(0, .72, 2.28, .8, .16, .08, K); for (const z of [2.24, -2.24]) p.box(0, .42, z, 2, .2, .22, '#8a93a8');
    p.sign(0, 2.68, -.25, 'TAXI', { w: 1.35, h: .5, bg: '#fffbe0', fg: '#2b2140', frame: K }); p.sign(0, 2.68, -.45, 'TAXI', { w: 1.35, h: .5, bg: '#fffbe0', fg: '#2b2140', frame: K, ry: Math.PI });
    // bác tài gấu
    p.at(.46, 1.15, .32, 0, q => {
      q.ball(0, .2, 0, .34, '#3fa9f5', { seg: 7 }); q.ball(0, .72, 0, .36, '#a8744a', { seg: 9 }); q.ball(0, .62, .3, .15, '#fff3df', { seg: 6 }); q.box(0, .64, .42, .1, .07, .05, '#2b2140');
      for (const s of [-1, 1]) { q.ball(s * .27, .98, -.02, .13, '#a8744a', { seg: 6 }); q.box(s * .14, .76, .32, .07, .1, .05, '#2b2140'); }
      q.cyl(0, .2, .46, .24, .05, K, { seg: 9, rx: 1.05 });
    });
  } });


// Xe tên lửa: mũi đỏ nhọn, buồng lái mui trần cho hai bé ngồi cạnh nhau, cánh xoè, ba ống phụt lửa ở đuôi
G.CITY.car({ id: 'tenlua', name: 'Xe tên lửa', icon: '🚀', need: 20, speed: 25, seat: [.55, .84, .1], seat2: [-.55, .84, -.1],
  build(p, wheel) {
    const T = p.T, H = Math.PI / 2, W = '#f7f9ff', R = '#ff4b4b', B = '#2f7bff', Y = '#ffd23f', K = '#4b5568', M = '#b9c4d6';
    const y = 1;                                                                       // trục thân tên lửa
    const ong = (x, yy, z, r, r2, L, c, seg = 16, open = false) => p.cyl(x, yy, z, r, L, c, { rx: L < 0 ? -H : H, r2, seg, open });
    const dia = (x, yy, z, r, c, o) => p.cone(x, yy, z, r, .01, c, { open: true, ...o });      // đĩa phẳng
    // cánh: hình [dọc xe, cao], dày t, ngả sang bên một góc
    const canh = (x, yy, z, pts, t, nga, c) => { const g = new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a))), { depth: t, bevelEnabled: false }).translate(0, 0, -t / 2).rotateY(-H).rotateZ(-nga); p.raw(g, x, yy, z, 1, 1, 1, c); };
    // thân giữa và buồng lái
    p.box(0, .42, 0, 1.86, .7, 3.1, W);
    p.box(0, 1.05, .1, 1.6, .1, 1.5, '#5a3a6b'); p.box(0, 1.05, -.62, 1.62, .92, .24, B);    // sàn ghế, lưng ghế
    for (const s of [-1, 1]) p.box(s * .88, .85, .2, .15, .54, 1.75, R);                     // thành buồng lái
    // mũi tên lửa
    ong(0, y, .85, .86, .8, .5, W); ong(0, y, 1.35, .82, .78, .12, Y); ong(0, y, 1.47, .77, .5, .5, R, 16, true); ong(0, y, 1.97, .5, .14, .4, R, 16, true); p.ball(0, y, 2.36, .14, Y, { seg: 7 });
    p.box(0, 1.72, .95, 1.4, .34, .06, '#bfefff', { rx: -.45 }); p.ring(.52, 1.55, .72, .19, .04, K, { rx: -.5, seg: 9 });   // kính chắn gió thấp, vô lăng
    // khoang máy sau
    ong(0, y, -1.95, .74, .88, .5, R); ong(0, y, -1.45, .88, .88, .7, W); ong(0, y, -1.5, .91, .91, .12, Y);
    // ba ống phụt và lửa
    for (const [x, yy, r] of [[0, 1.3, .25], [-.36, .78, .21], [.36, .78, .21]]) {
      p.cyl(x, yy, -1.9, r * .7, .3, M, { rx: -H, r2: r, seg: 9 }); dia(x, yy, -2.205, r * .85, K, { rx: -H, seg: 9 });
    }
    // lửa phụt bập bùng, sáng như thật
    p.part(0, 0, -2.17, q => { for (const [x, yy, r] of [[0, 1.3, .25], [-.36, .78, .21], [.36, .78, .21]]) { q.cone(x, yy, 0, r * .9, .3, '#ff8a1f', { rx: -H, seg: 8, open: true, top: '#ff4b2b', flat: 1 }); q.cone(x, yy, .01, r * .6, .33, '#fff06a', { rx: -H, seg: 6, open: true, flat: 1 }); } },
      (g, t) => { const m = g.children[0]; if (!m.userData.sang) { m.userData.sang = 1; m.material = new window.THREE.MeshBasicMaterial({ vertexColors: true }); } g.scale.z = .72 + Math.sin(t * 17) * .16 + Math.sin(t * 29) * .12; });
    // cánh đuôi
    canh(0, 1.75, -1.4, [[.55, 0], [-.5, 0], [-.85, .95], [-.45, .95]], .12, 0, B);
    for (const s of [-1, 1]) {
      canh(s * .62, 1.5, -1.4, [[.6, 0], [-.45, 0], [-.85, .85], [-.45, .85]], .12, s * .85, R);
      // cánh giữa đeo tên lửa con
      p.box(s * .98, 1.02, -.25, .3, .1, .9, B); ong(s * 1.1, 1.12, -.75, .17, .17, 1, W, 9); p.cone(s * 1.1, 1.12, .25, .17, .38, R, { rx: H, seg: 9, open: true }); p.cone(s * 1.1, 1.12, -.75, .13, .28, '#ff9f2e', { rx: -H, seg: 7, open: true });
      // ô cửa tròn, đèn
      for (const z of [-.42, .42]) { p.cyl(s * .93, .74, z, .19, .06, Y, { rz: -s * H, seg: 9 }); dia(s * .995, .74, z, .13, '#8fe0ff', { rz: -s * H, seg: 9 }); }
      p.ball(s * .52, 1.02, 1.86, .17, '#fffbe0', { seg: 7 });
      wheel(s * 1.05, 1.3, .5, Y); wheel(s * 1.05, -1.35, .5, Y);
    }
  } });


// Xe tải chở hàng chạy trên phố: đầu cam, thùng xanh ngọc, bên hông có thùng quà
G.CITY.car({ id: 'truck', name: 'Xe tải', icon: '🚚', traffic: true, speed: 9,
  build(p, wheel) {
    const cam = '#ff8a3d', kem = '#fffaf0', ngoc = '#2fb7a8', xam = '#5b6478';
    // gầm và cản
    p.box(0, .48, -.05, 1.9, .26, 4.5, xam); p.soft(0, .38, 2.28, 2.3, .34, .3, kem, { b: .1 }); p.box(0, .42, -2.36, 2.1, .24, .16, xam);
    // đầu xe: thân dưới, buồng lái, nóc
    p.soft(0, .62, 1.55, 2.2, .95, 1.55, cam, { b: .2 }); p.soft(0, 1.35, 1.42, 2.06, 1.05, 1.2, cam, { b: .2 }); p.soft(0, 2.3, 1.36, 2.12, .2, 1.24, kem, { b: .08 });
    // kính trước, kính hông
    p.box(0, 1.5, 2, 1.72, .68, .08, '#8fd9ff', { top: '#e2f7ff' }); for (const s of [-1, 1]) p.box(s * 1.02, 1.52, 1.45, .07, .6, .72, '#8fd9ff', { top: '#e2f7ff' });
    // mặt cười: đèn tròn, lưới tản nhiệt
    for (const s of [-1, 1]) { p.ball(s * .78, 1.05, 2.3, .2, '#fffbe0', { seg: 9, sz: .6 }); p.box(s * .8, .5, -2.45, .36, .16, .06, '#ff4d5e'); p.box(s * 1.2, 1.5, 1.98, .16, .38, .1, xam); p.box(s * 1.08, 1.12, 1.4, .06, .08, .3, kem); }
    p.box(0, .84, 2.31, .84, .1, .06, xam); p.box(0, 1.02, 2.31, .84, .1, .06, xam);
    // thùng hàng
    p.soft(0, .74, -.86, 2.36, 2.12, 2.92, ngoc, { b: .12 }); p.box(0, .92, -.86, 2.42, .2, 2.7, '#ffd23f'); p.soft(0, 2.84, -.86, 2.2, .1, 2.7, kem, { b: .04 });
    // cửa sau hai cánh
    for (const s of [-1, 1]) { p.box(s * .53, 1.18, -2.34, .98, 1.5, .06, kem); p.box(s * .14, 1.7, -2.39, .08, .5, .06, xam); }
    // hình thùng quà hai bên hông, vệt gió luôn ở phía đuôi xe
    const qua = gio => '<svg viewBox="0 0 200 120"><rect width="200" height="120" rx="16" fill="#fffaf0"/><rect x="62" y="48" width="76" height="58" rx="6" fill="#ff8a3d"/><rect x="54" y="36" width="92" height="20" rx="6" fill="#ffb066"/><rect x="92" y="36" width="16" height="70" fill="#ff4d7a"/><path d="M100 36C80 6 56 22 72 34zM100 36C120 6 144 22 128 34z" fill="#ff4d7a"/><path d="' + gio + '" stroke="#2fb7a8" stroke-width="7" stroke-linecap="round"/></svg>';
    for (const s of [-1, 1]) p.sign(s * 1.2, 1.3, -.86, qua(s < 0 ? 'M14 58h30M22 76h22M14 94h30' : 'M156 58h30M156 76h22M156 94h30'), { w: 2.2, h: 1.32, ry: s * Math.PI / 2, board: false });
    for (const s of [-1, 1]) { wheel(s * 1.05, 1.5, .5, kem); wheel(s * 1.05, -1.45, .5, kem); }
  } });


// ===== Đảo Kho Báu: vùng ngoài phố ở góc đông nam (132 x 132, 3 x 3 mảnh) =====
// MẶT BẰNG (toạ độ tính từ tâm vùng, bắc là z âm)
//   0,0 Xóm Vỏ Tàu: quán nước dừa hình thùng gỗ, nhà thuyền úp, tiệm mũ, quầy trái cây
//   1,0 bờ đường bắc: mỏ neo vàng, pháo trồng hoa, bến câu cá, cầu sang cồn tàu
//   2,0 Cồn Tàu Mắc Cạn: tàu cướp biển KHỔNG LỒ, mũi tàu là vịt cao su
//   0,1 bờ đường tây: bảng bản đồ kho báu, tượng két thuyền trưởng, bạch tuộc vẫy tay, cầu sang đảo chòi
//   1,1 ngã rẽ: bánh lái lớn quay, cổng chào vào sân đón     2,1 sân đón có hoa la bàn, két chỉ đường, CẦU GỖ LỚN, cá voi phun nước
//   0,2 Đảo Chòi Canh: chòi canh cao, tượng gỗ cười, rùa bò, thuyền úp
//   1,2 đảo chính phía tây: cầu dây, rương vàng, dấu X, võng khỉ ngủ, bè buồm, chai thư
//   2,2 đảo chính phía đông: HANG ĐẦU LÂU CƯỜI KHỔNG LỒ, thác nhỏ, lâu đài cát, vỏ sò ngọc, cua đi ngang
// LỐI ĐI: sân đón (22, 0) → cầu lớn x 22 → đảo chính → cầu dây z 45 → đảo chòi → cầu x -40 → đường. Sân đón → cầu x 32 → cồn tàu → cầu z -38 → đường.
// CHỖ TRỐNG phẳng 18 x 12 để đặt nhiệm vụ (tâm): (20, 49) giữa đảo chính; (40, -34) trước tàu mắc cạn; (-38, 50) đảo chòi canh; (-38, -34) sân xóm Vỏ Tàu
(function () {
  const C = window.G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, min = Math.min, max = Math.max, abs = Math.abs;
  C.VUNG.dao.cho = [[20, 49], [40, -34], [-38, 50], [-38, -34]];
  const SAND = '#f3dc9c', WET = '#dfc07e', PATH = '#e4c083', WOOD = '#b57a45', WOOD2 = '#a06a3a', DARK = '#7a4c2c', RED = '#ee5a4c', CREAM = '#fff6e2', GOLD = '#ffc83a', TEAL = '#2fb8ac', NAVY = '#33508f', INK = '#2b2140', BONE = '#f2e8d2', ROPE = '#ecd29a', LEAF = '#4fb457', GRASS = '#a5d873', GRASS2 = '#b9e588', PINK = '#ff9fb2', WHITE = '#ffffff';
  const kho = {}, K = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const rnd = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

  // ---------- cọ riêng của vùng
  // cầu đều mặt và trụ không đáy: nhìn như nhau mà nhẹ gần một nửa
  const nhe = p => {
    p.ball = (x, y, z, r, c, o = {}) => { const s = o.seg || 12, k = s < 8 || (r < .33 && s < 10) ? 0 : s < 12 ? 1 : s < 20 ? 2 : 3; return p.raw(K('cau' + k, T => (k ? new T.IcosahedronGeometry(1, k) : new T.OctahedronGeometry(1, 1))), x, y, z, r, o.ry2 || r * (o.sy || 1), r * (o.sz || 1), c, o); };
    p.cyl = (x, y, z, r, h, c, o = {}) => { const n = o.seg || 14, k = o.r2 == null ? 1 : o.r2 / r, d = o.day || (o.rx || 0) > .5 || abs(o.rz || 0) > .5; if (o.solid) p.post(x, z, r); return p.raw(K(`tru${k.toFixed(2)}_${n}_${o.open ? 1 : 0}${d ? 1 : 0}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1, true).translate(0, .5, 0), P = [...g.attributes.position.array], N = [...g.attributes.normal.array], I = [...g.index.array], nap = (y, R, s) => { const b = P.length / 3; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(sin(a) * R, y, cos(a) * R); N.push(0, s, 0); } for (let i = 1; i < n - 1; i++) s > 0 ? I.push(b, b + i, b + i + 1) : I.push(b, b + i + 1, b + i); }; if (k < .02) for (let q = I.length - 3; q >= 0; q -= 3) { const y = [0, 1, 2].map(e => I[q + e]).filter(v => P[v * 3 + 1] > .5).length; if (y > 1) I.splice(q, 3); } if (!o.open) { if (k > .02) nap(1, k, 1); if (d) nap(0, 1, -1); } const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); e.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); e.setIndex(I); return e; }), x, y, z, r, h, r, c, o); };
    p.ring = (x, y, z, r, k, c, o = {}) => { const n = o.seg || 16; return p.raw(K(`vong${(k / r).toFixed(2)}_${n}`, T => new T.TorusGeometry(1, k / r, 4, n)), x, y, z, r, r, r, c, o); };
    p.part = (x, y, z, ve, tick) => C.Paint.prototype.part.call(p, x, y, z, q => ve(nhe(q)), tick); return p;
  };
  // lưới cong f(u, v) → [x, y, z]. o: ds hai mặt, out: tâm để quay mặt ra ngoài, tint(u, v) → màu, flat
  function grid(p, f, nu, nv, color, o = {}) {
    const T = p.T, P = [], I = [], g = new T.BufferGeometry();
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(...f(i / nu, j / nv));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, b, b + 1, a, b + 1, a + 1); }
    for (let k = I.length - 3; k >= 0; k -= 3) { const d = (a, b) => hyp(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]) < 1e-4; if (d(I[k], I[k + 1]) || d(I[k + 1], I[k + 2]) || d(I[k], I[k + 2])) I.splice(k, 3); }   // bỏ tam giác dẹt
    if (o.out) { let s = 0; for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [0, 1, 2].map(n => new T.Vector3().fromArray(P, I[k + n] * 3)), m = b.clone().sub(a).cross(c.clone().sub(a)); s += m.dot(a.sub(new T.Vector3(...o.out))); } if (s < 0) I.reverse(); }
    if (o.flip) I.reverse();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    const son = () => { const b = p.K.length; p.raw(g, 0, 0, 0, 1, 1, 1, color, { flat: o.flat === false ? 0 : 1, top: o.top }); if (o.tint) { const c = new T.Color(); let n = b; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { c.set(o.tint(i / nu, j / nv)); p.K[n++] = c.r; p.K[n++] = c.g; p.K[n++] = c.b; } } };
    son(); if (o.ds) { g.setIndex([...I].reverse()); g.computeVertexNormals(); son(); } return p;
  }
  // ống theo dây điểm; r là số hoặc hàm theo u
  function tube(p, pts, r, color, n = 5, o = {}) {
    const T = p.T, V = pts.map(a => new T.Vector3(...a)), m = V.length - 1, fr = V.map((v, i) => { const t = V[min(m, i + 1)].clone().sub(V[max(0, i - 1)]).normalize(), a = abs(t.z) > .8 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 0, 1), x = t.clone().cross(a).normalize(); return [x, t.clone().cross(x).normalize()]; });
    return grid(p, (u, w) => { const i = Math.round(u * m), a = w * 2 * PI, R = typeof r === 'function' ? r(u) : r, [x, y] = fr[i], v = V[i]; return [0, 1, 2].map(k => v.getComponent(k) + (x.getComponent(k) * cos(a) + y.getComponent(k) * sin(a)) * R); }, m, n, color, { ...o, flip: true });
  }
  const sagPts = (a, b, sag, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sin(u * PI) * sag, a[2] + (b[2] - a[2]) * u]; });
  const rope = (p, a, b, sag = .4, r = .07, c = ROPE, n = 3) => tube(p, sagPts(a, b, sag, n), r, c, 3);
  const line = (p, a, b, r, c, n = 5) => tube(p, [a, b], r, c, n);
  const quad = (p, x, z, w, d, c, y = .07, ry = 0) => p.raw(K('quad', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ry });
  const coin = (p, x, y, z, r, c, n = 14, o = {}) => p.raw(K('coin' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });   // hình tròn đứng, quay nam
  const dot = (p, x, y, z, r, c, o = {}) => p.raw(K('dot' + (o.k ?? (r < .16 ? 0 : 1)), T => new T.OctahedronGeometry(1, o.k ?? (r < .16 ? 0 : 1))), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const rock = (p, x, y, z, sx, sy, sz, c = '#a9a39a', o = {}) => p.raw(K('rock' + (o.v || 0) + (sx < 3.3 ? 'n' : ''), T => { const g = new T.IcosahedronGeometry(1, sx < 3.3 ? 0 : 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), d = P.getZ(i), k = .84 + .3 * rnd(Math.round(a * 20) + (o.v || 0) * 9, Math.round(b * 20) * 7 + Math.round(d * 20)); P.setXYZ(i, a * k, b * k, d * k); } g.computeVertexNormals(); return g; }), x, y, z, sx, sy, sz, c, { ry: o.ry || 0, top: o.top || '#d8d2c4' });
  const tilt = (p, x, y, z, rx, ry, rz, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))); fn(p); p.M = old; return p; };
  // mảng nền tròn méo tự nhiên
  const blob = (p, x, z, rx, rz, c, y = .068, sd = 1, n = 22) => grid(p, (u, v) => { const a = -u * 2 * PI, k = v * (1 + .09 * sin(a * 3 + sd) + .06 * sin(a * 5 + sd * 2.3)); return [x + cos(a) * rx * k, y, z + sin(a) * rz * k]; }, n, 1, c, { flip: true });
  const smooth = (L, k = 4, closed) => { const n = L.length, o = [], at = i => (closed ? L[(i + n) % n] : L[max(0, min(n - 1, i))]); for (let i = 0; i < (closed ? n : n - 1); i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; o.push([0, 1].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } if (!closed) o.push(L[n - 1]); return o; };
  // dải nền theo dây điểm, lệch từ a tới b so với tim
  function strip(p, L, a, b, c, y) { const m = L.length - 1; return grid(p, (u, v) => { const i = Math.round(u * m), q = L[min(m, i + 1)], o = L[max(0, i - 1)], d = hyp(q[0] - o[0], q[1] - o[1]) || 1, k = a + (b - a) * v; return [L[i][0] + (q[1] - o[1]) / d * k, y, L[i][1] - (q[0] - o[0]) / d * k]; }, m, 1, c, { flip: b < a }); }
  const path = (p, L, w = 4.4, dau, cuoi) => { const S = smooth(L, 5); for (const e of [dau && L[0], cuoi && L[L.length - 1]]) if (e) blob(p, e[0], e[1], w / 2, w / 2, PATH, .082, 0, 12); strip(p, S, w / 2, -w / 2, PATH, .082); S.forEach((s, i) => { if (i % 4 === 1) for (const e of [-1, 1]) if (rnd(i, s[0]) > .5) blob(p, s[0] + e * (rnd(i, 3) - .2) * w * .3, s[1] + (rnd(i, 7) - .5), .5 + rnd(i) * .3, .36, '#d5ab6c', .092, i, 7); }); };

  // ---------- bờ nước: điểm đi theo chiều đất nằm BÊN PHẢI khi nhìn từ trên (z xuống nam)
  const ISL = [
    { mo: 1, L: [[15, -72], [14.5, -62], [13, -55], [16, -48], [13.5, -40], [15, -32], [14, -25], [17, -19], [25, -16], [34, -16.5], [41, -13], [44, -6], [43.5, 3], [42, 11], [37, 16.5], [29, 18.5], [20, 18], [12, 17.5], [5, 14.5], [-4, 13.5], [-14, 15], [-24, 13], [-34, 14], [-44, 13], [-54, 15], [-72, 13.5]], them: [[-72, -72]] },
    { L: [[-13, 51], [-12, 44], [-10, 36], [-2, 31], [8, 30], [16, 28.5], [28, 28], [38, 30], [47, 27.5], [56, 29], [61.5, 36], [61.5, 47], [60, 56], [51, 61], [38, 60], [26, 61.5], [14, 60], [2, 61], [-8, 58]] },
    { L: [[22, -42], [22.5, -33], [29, -25.5], [40, -23.5], [50, -25], [58, -31], [61, -42], [59, -54], [49, -60], [36, -61], [25.5, -55]].reverse() },
    { L: [[-60, 42], [-58, 31], [-50, 25], [-40, 23.5], [-30, 25], [-23, 32], [-21, 43], [-23, 54], [-33, 61], [-46, 61], [-56, 55]] },
    { mo: 1, L: [[-63.6, 13], [-63, 24], [-64, 36], [-62.8, 47], [-64, 58], [-63, 72]], them: [[-72, 72], [-72, 10]] },
    { mo: 1, L: [[72, -63], [58, -64.2], [44, -63.4], [30, -64.4], [14, -63.6]], them: [[14, -72], [72, -72]] },
  ];
  for (const s of ISL) { s.B = smooth(s.L, 4, !s.mo); if (!s.mo) s.B.push(s.B[0]); s.poly = [...s.B, ...(s.them || [])]; }
  const CAU = [[18.6, 25.4, 15, 31], [28.8, 35.2, -27.5, -14], [11, 25, -41.2, -34.8], [-43.2, -36.8, 11, 27], [-26, -9, 41.8, 48.2]];
  const trong = (x, z) => ISL.some(s => { let k = false; for (let i = 0, j = s.poly.length - 1; i < s.poly.length; j = i++) { const [a, b] = s.poly[i], [c, d] = s.poly[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) k = !k; } return k; });
  const xaBo = (x, z) => { let m = 1e9; for (const s of ISL) for (let i = 1; i < s.B.length; i++) { const [a, b] = s.B[i - 1], [c, d] = s.B[i], u = max(0, min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1))); m = min(m, hyp(x - a - (c - a) * u, z - b - (d - b) * u)); } return m; };
  const NUOC = [[0, '#c9f4ec'], [1.6, '#93e4e6'], [4, '#5fd0e6'], [8, '#42b9e3'], [14, '#339fda'], [22, '#2c8fd0']];

  // biển ngoài mép bản đồ (phía đông, phía nam), dừng ở dải cát xa có bọt sóng
  function bienXa(p, i, j) {
    const T = p.T, X = -66 + i * 44, Z = -66 + j * 44, mau = (x, z) => { const e = trong(x, z) ? 0 : xaBo(x, z); let k = 0; while (k < NUOC.length - 2 && e > NUOC[k + 1][0]) k++; return new T.Color(NUOC[k][1]).lerp(new T.Color(NUOC[k + 1][1]), min(1, (e - NUOC[k][0]) / (NUOC[k + 1][0] - NUOC[k][0]))); }, xa = t => 6.5 + .7 * sin(t * .31);
    const ve = (a, b, f) => { const g = (o0, o1, y, c, tint) => grid(p, (u, v) => { const t = a + (b - a) * u, o = v ? o1(t) : o0(t), [x, z] = f(t, o); return [x, y, z]; }, 7, 1, c, { out: [...f((a + b) / 2, 3)].reduce((q, e, k) => (k ? [q[0], -60, e] : [e]), []), tint }); g(() => 0, xa, .02, WHITE, (u, v) => (v ? '#a5e8e8' : mau(...f(a + (b - a) * u, 0)))); g(t => xa(t) - .5, t => xa(t) + .7, .034, '#f2fdf9'); };
    if (i === 2) ve(max(-63.4, Z), j === 2 ? 72 : Z + 44, (t, o) => [66 + o, t]); if (j === 2) ve(max(-62.6, X), X + 44, (t, o) => [t, 66 + o]);
  }
  // biển, bãi cát ven bờ và vật cản nước của mảnh (i, j)
  function bien(p, i, j) {
    const T = p.T, X = -66 + i * 44, Z = -66 + j * 44, N = 13, S = 44 / N, P = [], c1 = new T.Color(), c2 = new T.Color(), KK = [], I = [], sd = [];
    for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) {
      const x = X + a * S, z = Z + b * S, d = xaBo(x, z), dat = trong(x, z); sd.push(dat ? -d : d); P.push(x, .02, z); const e = dat ? 0 : max(0, d + (rnd(x, z) - .5) * d * .16); let k = 0; while (k < NUOC.length - 2 && e > NUOC[k + 1][0]) k++;
      c1.set(NUOC[k][1]).lerp(c2.set(NUOC[k + 1][1]), min(1, (e - NUOC[k][0]) / (NUOC[k + 1][0] - NUOC[k][0]))); KK.push(c1.r, c1.g, c1.b);
    }
    for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const q = a * (N + 1) + b, r = q + N + 1; if (max(sd[q], sd[r], sd[q + 1], sd[r + 1]) > -.2) I.push(q, q + 1, r + 1, q, r + 1, r); }
    if (I.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const n0 = p.K.length; p.raw(g, 0, 0, 0, 1, 1, 1, WHITE, { flat: 1 }); for (let n = 0; n < KK.length; n++) p.K[n0 + n] = KK[n]; }
    for (const s of ISL) { let g = []; const ve = () => { if (g.length > 1) { strip(p, g, 0, -5.2, SAND, .046); strip(p, g, 1.1, -.1, '#f2fdf9', .034); strip(p, g, .1, -1.3, WET, .056); } g = []; };
      for (let k = 1; k < s.B.length; k++) { const a = s.B[k - 1], b = s.B[k], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; if (x >= X && x < X + 44 && z >= Z && z < Z + 44) { if (!g.length) g.push(a); g.push(b); } else ve(); } ve(); }
    if (i === 2 || j === 2) bienXa(p, i, j);
    // chặn nước: ô 1,1; gộp thành hình chữ nhật
    const M = 40, q = 44 / M, on = []; for (let b = 0; b < M; b++) for (let a = 0; a < M; a++) { const x = X + (a + .5) * q, z = Z + (b + .5) * q; on.push(!trong(x, z) && !CAU.some(r => x + q / 2 > r[0] && x - q / 2 < r[1] && z + q / 2 > r[2] && z - q / 2 < r[3])); }
    for (let b = 0; b < M; b++) for (let a = 0; a < M; a++) if (on[b * M + a]) { let w = 1, h = 1; while (a + w < M && on[b * M + a + w]) w++; const du = k => { for (let e = a; e < a + w; e++) if (!on[k * M + e]) return false; return true; }; while (b + h < M && du(b + h)) h++; for (let k = b; k < b + h; k++) for (let e = a; e < a + w; e++) on[k * M + e] = false; p.solid(X + (a + w / 2) * q, Z + (b + h / 2) * q, w * q, h * q); }
  }
  // gợn sóng: vạch trắng nở ra rồi tắt, mỗi vạch một nhịp
  function song(p, i, j, n = 34) {
    const X = -66 + i * 44, Z = -66 + j * 44, L = []; for (let k = 0; k < n * 6 && L.length < n; k++) { const x = X + 2 + rnd(k, i + 3) * 40, z = Z + 2 + rnd(k + 50, j + 5) * 40; if (!trong(x, z) && xaBo(x, z) > 2.2 && !CAU.some(r => x > r[0] - 1 && x < r[1] + 1 && z > r[2] && z < r[3])) L.push([x, z, .7 + rnd(k, 9) * .9]); }
    p.part(0, .034, 0, q => L.forEach(s => quad(q, s[0], s[1], .1, .16, '#d9f7ff', 0)), (g, t) => { const m = g.children[0]; if (!m) return; const a = m.geometry.attributes.position; for (let k = 0; k < L.length; k++) { const s = L[k], u = (t * .16 + k * .377) % 1, w = sin(u * PI) * s[2], z = s[1] + u * 1.4; for (let v = 0; v < 4; v++) a.setXYZ(k * 4 + v, s[0] + (v % 2 ? w : -w), 0, z + (v < 2 ? -.08 : .08) * (w > .1 ? 1 : 0)); } a.needsUpdate = true; m.frustumCulled = false; });
  }

  // ---------- đồ dùng nhiều lần
  function dua(p, x, z, s = 1, ry = 0, o = {}) {                       // dừa thân cong
    const h = o.cao || 5.6 * s, ng = (o.nga ?? 1.5) * s, top = [x + cos(ry) * ng, (o.y || 0) + h, z + sin(ry) * ng], G1 = ['#4fb457', '#62c25a', '#3fa65a'][Math.floor(rnd(x, z) * 3)];
    tube(p, Array.from({ length: 5 }, (_, i) => { const u = i / 4; return [x + cos(ry) * ng * u * u, (o.y || 0) + h * u, z + sin(ry) * ng * u * u]; }), u => (.36 - .17 * u + (u === 0 ? .14 : 0)) * s, '#b98752', 5, { tint: u => (Math.round(u * 4) % 2 ? '#a5733f' : '#c99a62') }); if (!o.y) p.post(x, z, .45 * s);
    for (let i = 0; i < 6; i++) { const a = i * PI / 3 + ry + .2, L = (2.7 + rnd(i, x) * .6) * s, up = (i % 2 ? .75 : .35) * s, ca = cos(a), sa = sin(a); grid(p, (u, v) => { const d = L * u, w = sin(PI * min(1, .12 + u * .9)) * .64 * s * (v - .5) * 2, y = up * sin(u * PI * .62) * 1.25 - u * u * 1.9 * s - abs(v - .5) * .36 * s; return [top[0] + ca * d - sa * w, top[1] + y, top[2] + sa * d + ca * w]; }, 3, 2, G1, { ds: 1, tint: (u, v) => (v === .5 ? '#a4dc6a' : u > .8 ? '#8fd05e' : G1) }); }
    for (let i = 0; i < 3; i++) dot(p, top[0] + cos(i * 2.1 + ry) * .34 * s, top[1] - .3 * s, top[2] + sin(i * 2.1 + ry) * .34 * s, .3 * s, '#8a5a34', { k: 0 });
  }
  const thung = (p, x, z, s = 1, y = 0, c = WOOD) => { grid(p, (u, v) => { const a = -u * 2 * PI, r = (.62 + sin(v * PI) * .16) * s; return [x + cos(a) * r, y + v * 1.5 * s, z + sin(a) * r]; }, 9, 2, c, { out: [x, y + .75 * s, z], flat: false }); quad8(p, x, y + 1.5 * s, z, .62 * s, '#d09a5e'); for (const v of [.2, .8]) p.cyl(x, y + v * 1.5 * s - .07 * s, z, .76 * s, .14 * s, '#6d7488', { seg: 9, open: true }); if (!y) p.post(x, z, .7 * s); };
  function quad8(p, x, y, z, r, c) { p.raw(K('nap', T => new T.CircleGeometry(1, 9).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 }); }
  const thungGo = (p, x, z, s = 1, y = 0, ry = 0) => p.at(x, y, z, ry, q => { q.box(0, 0, 0, 1.4 * s, 1.3 * s, 1.4 * s, '#d39a58'); for (const h of [.05, 1.02]) q.box(0, h * s, 0, 1.48 * s, .22 * s, 1.48 * s, WOOD2); if (!y) q.post(0, 0, .9 * s); });
  const den = (p, x, z, ry = 0) => p.at(x, 0, z, ry, q => { tube(q, [[0, 0, 0], [0, 2.6, 0], [.15, 3.3, 0], [.8, 3.6, 0]], .11, DARK, 6); q.cyl(.8, 2.65, 0, .26, .55, '#ffe9a0', { seg: 6 }); q.cone(.8, 3.2, 0, .38, .3, RED, { seg: 6 }); q.cyl(.8, 2.55, 0, .32, .12, RED, { seg: 6 }); q.post(0, 0, .28); });
  const co = (p, x, z, s = 1, c = LEAF) => { for (let i = 0; i < 5; i++) p.raw(K('la', T => new T.ConeGeometry(.12, 1, 3).translate(0, .5, 0)), x + cos(i * 1.3) * .16 * s, 0, z + sin(i * 1.3) * .16 * s, s, (.7 + (i % 3) * .2) * s, s, c, { rz: -cos(i * 1.3) * .5, rx: sin(i * 1.3) * .5, top: '#a4dc6a' }); };
  const bui = (p, x, z, s = 1, c = '#58b957') => { for (const [a, b, r] of [[0, 0, .85], [.75, .2, .6]]) dot(p, x + a * s, r * .5 * s, z + b * s, r * s * 1.06, c, { top: '#a8e07a', sy: .85, k: 1 }); for (let i = 0; i < 3; i++) dot(p, x + cos(i * 1.7) * .62 * s, (.55 + (i % 2) * .3) * s, z + (.35 + sin(i * 1.7) * .3) * s, .15 * s, ['#ff7aa2', '#ffd23f', '#ffffff'][i % 3], { k: 0 }); p.post(x + .25 * s, z + .1 * s, .7 * s); };
  const saoBien = (p, x, z, s = .5, c = '#ff8f5c') => { for (let i = 0; i < 5; i++) { const a = i * PI * .4 + x; p.raw(K('canh', T => new T.ConeGeometry(.42, 1, 4, 1, true).rotateX(PI / 2).scale(1, .35, 1).translate(0, 0, .5)), x, .12, z, s, s, s, c, { ry: a }); } };
  const oc = (p, x, z, s = .4, c = '#ffc2cf') => { p.cone(x, .1, z, .5 * s, 1.3 * s, c, { seg: 7, rx: 1.2, ry: x }); dot(p, x, .3 * s, z, .55 * s, WHITE, { sy: .8 }); };
  const xu = (p, x, y, z, r = .35, o = {}) => p.cyl(x, y, z, r, .1, rnd(x, z) > .4 ? GOLD : '#ffdc6b', { seg: 7, ...o });
  // mặt cười đầu lâu vui: khăn đỏ, hai cây kẹo mút bắt chéo
  const LAU = '<svg viewBox="0 0 100 100"><g stroke="#c98a4b" stroke-width="6" stroke-linecap="round"><path d="M14 88L80 26M86 88L20 26"/></g><circle cx="83" cy="22" r="13" fill="#ff7aa2"/><circle cx="83" cy="22" r="6" fill="#ffd9e4"/><circle cx="17" cy="22" r="13" fill="#4cc3e8"/><circle cx="17" cy="22" r="6" fill="#d7f4ff"/><path d="M50 16c-22 0-31 15-31 31 0 11 5 17 11 21v10c0 6 5 9 20 9s20-3 20-9V68c6-4 11-10 11-21 0-16-9-31-31-31z" fill="#fffaf0" stroke="#2b2140" stroke-width="3.5"/><path d="M19 42c0-18 11-28 31-28s31 10 31 28c-18-8-44-8-62 0z" fill="#ee5a4c" stroke="#2b2140" stroke-width="3"/><g fill="#fff"><circle cx="38" cy="27" r="3.5"/><circle cx="54" cy="23" r="3.5"/><circle cx="67" cy="31" r="3.5"/></g><circle cx="38" cy="52" r="7.5" fill="#2b2140"/><circle cx="62" cy="52" r="7.5" fill="#2b2140"/><circle cx="40.5" cy="49.5" r="2.6" fill="#fff"/><circle cx="64.5" cy="49.5" r="2.6" fill="#fff"/><path d="M47 62l3-4 3 4z" fill="#2b2140"/><path d="M34 68q16 14 32 0" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/><circle cx="29" cy="62" r="4" fill="#ffb3c4"/><circle cx="71" cy="62" r="4" fill="#ffb3c4"/></svg>';

  // cầu gỗ dọc trục z trong hệ con: dài L, rộng 6
  function cau(p, x, z, L, ry, o = {}) {
    p.at(x, 0, z, ry, q => {
      const n = Math.round(L / .62), c = o.mau || ['#c98d53', '#b97d46', '#d49b62']; quad(q, 0, 0, 6.2, L, '#7b4f2e', .066);
      for (let i = 0; i < n; i++) quad(q, (rnd(i, L) - .5) * .16, -L / 2 + L * (i + .5) / n, 6 + rnd(i, 4) * .3, L / n * .84, c[i % 3], .098, (rnd(i, 2) - .5) * .03);
      const m = Math.max(2, Math.round(L / (o.buoc || 3.6)));
      for (const s of [-1, 1]) {
        q.box(s * 3.2, 0, 0, .28, .3, L, DARK);
        for (let i = 0; i <= m; i++) { const k = -L / 2 + L * i / m, H = o.cao || 1.7; q.cyl(s * 3.2, -.05, k, .24, H, DARK, { seg: 6, r2: .2 }); q.cyl(s * 3.2, H, k, .31, .2, o.day ? ROPE : i % 2 ? RED : GOLD, { seg: 6 });
          if (i < m) { const e = k + L / m; rope(q, [s * 3.2, H - .15, k], [s * 3.2, H - .15, e], .38, .075); rope(q, [s * 3.2, H - .85, k], [s * 3.2, H - .85, e], .2, .06, ROPE, 2); } }
        q.solid(s * 3.35, 0, .3, L);
      }
    });
  }
  const co3 = (p, a, b, sag, n, KM = [RED, GOLD, TEAL, '#ff9440', '#9a7be0']) => { rope(p, a, b, sag, .04, CREAM, 6); for (let i = 1; i < n; i++) { const u = i / n, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u - sin(u * PI) * sag, z = a[2] + (b[2] - a[2]) * u; p.cone(x, y, z, .3, .58, KM[i % KM.length], { seg: 3, rx: PI, open: 1 }); } };
  // két: thân màu, đứng ở gốc
  const ket = (q, c, c2) => { grid(q, (u, v) => { const a = -u * 2 * PI, r = sin(max(.02, min(.98, v)) * PI) * (.62 - v * .1) + .02; return [cos(a) * r, v * 2, sin(a) * r * 1.05]; }, 10, 6, c, { out: [0, 1, 0], flat: false }); q.ball(0, 1.95, .1, .56, c, { seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .27, 2.05, .48, .23, WHITE, { seg: 7, sz: .6 }); dot(q, s * .29, 2.05, .64, .11, INK); q.ball(s * .6, 1.05, -.05, .5, c2, { seg: 7, sy: 1.25, sz: .8, rz: s * .2 }); q.box(s * .22, -.02, .1, .16, .2, .4, '#ff9440'); } q.ball(0, 1.8, .66, .24, '#ffb21f', { seg: 7, sy: 1.1 }); dot(q, 0, 1.56, .72, .14, '#e08a10'); q.ball(0, .95, .42, .36, '#fff0b8', { seg: 7, sy: 1.3, sz: .6 }); for (let i = -1; i < 2; i++) line(q, [i * .12, .45, -.4], [i * .34, -.75, -1], .12, [c2, GOLD, RED][i + 1], 5); };
  const muCB = (q, y, r, c = '#3a3560') => { q.ball(0, y, 0, r * .72, c, { seg: 10, sy: .75 }); grid(q, (u, v) => { v = v === .5 ? .82 : v; const a = -u * 2 * PI, k = 1 + .12 * cos(a * 3 + PI), R = r * (.6 + v * .62 * k); return [cos(a) * R, y - .02 + v * v * r * (.5 + .3 * cos(a * 3)), sin(a) * R]; }, 15, 2, c, { ds: 1, tint: (u, v) => (v > .9 ? GOLD : c) }); };
  const gio = (g, t, k = .22) => { const m = g.children[0], a = m.geometry.attributes.position; const B = g.userData.b || (g.userData.b = Float32Array.from(a.array)); for (let i = 0; i < a.count; i++) { const x = B[i * 3]; a.setZ(i, B[i * 3 + 2] + sin(x * 1.3 - t * 5) * k * min(1, abs(x) * .5)); } a.needsUpdate = true; };
  const haiAu = (p, x, y, z, ry = 0, s = 1) => p.at(x, y, z, ry, q => { q.ball(0, .32, 0, .3, WHITE, { seg: 7, sz: 1.5, sy: .85 }); q.ball(0, .66, .32, .2, WHITE, { seg: 6 }); q.cone(0, .62, .48, .07, .26, '#ff9440', { seg: 5, rx: PI / 2 }); for (const e of [-1, 1]) { dot(q, e * .13, .7, .46, .05, INK, { k: 0 }); q.ball(e * .27, .36, -.08, .12, '#a9b8cc', { seg: 5, sz: 3.2, sy: 1.4 }); q.box(e * .1, 0, 0, .05, .12, .05, '#ff9440'); } }, s);
  const cua = (q, c = '#ff6b4f', con) => { q.ball(0, .42, 0, .6, c, { seg: con ? 7 : 10, sy: .62, sz: .8 }); for (const s of [-1, 1]) { line(q, [s * .2, .6, .3], [s * .24, 1.02, .34], .06, c, 3); q.ball(s * .24, 1.08, .36, .15, WHITE, { seg: 7 }); dot(q, s * .24, 1.09, .49, .08, INK); line(q, [s * .5, .45, .2], [s * 1, .7, .4], .1, c, 5); q.ball(s * 1.08, .92, .42, .28, c, { seg: 7, sy: 1.1, sz: .6 }); q.cone(s * 1.08, 1, .44, .12, .36, WHITE, { seg: 4 }); if (!con) for (let i = 0; i < 3; i++) tube(q, [[s * .4, .35, -.25 + i * .22], [s * .85, .42, -.3 + i * .25], [s * 1.02, 0, -.32 + i * .27]], .055, '#e0543b', 3); } tube(q, [[-.16, .42, .5], [0, .34, .53], [.16, .42, .5]], .03, INK, 4); };
  const lauDai = (q, s = 1) => { const c = '#eec987', d = '#d9ab62'; q.at(0, 0, 0, 0, k => { k.box(0, 0, 0, 3.4, 1.3, 2.4, c); for (let i = 0; i < 5; i++) k.box(-1.4 + i * .7, 1.3, 1.1, .36, .32, .25, c); for (const [x, z, h] of [[-1.8, 1.2, 2.2], [1.8, 1.2, 2.2], [-1.8, -1.2, 2.6], [1.8, -1.2, 2.6], [0, -.3, 3.3]]) { k.cyl(x, 0, z, .68, h, c, { r2: .52, seg: 7 }); k.cone(x, h, z, .68, 1.15, d, { seg: 7 }); } k.box(0, 0, 1.22, .8, .9, .06, '#8a5a34'); coin(k, 0, .9, 1.26, .4, '#8a5a34'); line(k, [0, 4.2, -.3], [0, 5.3, -.3], .04, WHITE, 4); k.box(.35, 4.85, -.3, .7, .42, .04, RED); oc(k, -2.6, 1.6, .5); }, s); };

  // ================= 0,0 XÓM VỎ TÀU
  function xom(p) {
    blob(p, -58, -57, 7, 7, GRASS, .066, 1); blob(p, -28, -58, 6, 6, GRASS, .066, 3); blob(p, -61, -28, 4.5, 6, GRASS2, .066, 2);
    path(p, [[-38, -21.6], [-38, -27], [-38, -44]], 5, 0, 1); path(p, [[-21.4, -37], [-33, -41], [-46, -41], [-55, -40]], 4.4, 0, 1);
    // quán nước dừa: thùng gỗ khổng lồ đội quả dừa có ống hút
    p.at(-37, 0, -53, 0, q => {
      grid(q, (u, v) => { const a = -u * 2 * PI, r = 5 + sin(v * PI) * 1; return [cos(a) * r, v * 8, sin(a) * r]; }, 28, 6, WOOD, { out: [0, 4, 0], tint: u => (Math.round(u * 28) % 2 ? '#c48a50' : '#a76f3d') });
      for (const v of [.12, .5, .88]) q.cyl(0, v * 8 - .25, 0, 5.06 + sin(v * PI), .5, '#5f6a86', { seg: 28, open: true }); q.cyl(0, 7.9, 0, 5.4, .3, '#8a5a34', { seg: 24 });
      for (let k = 0; k < 2; k++) q.cone(0, 8.2 + k * 1.25, 0, 6.6 - k * 1.7, 2.3, k ? '#eccb7d' : '#dcb562', { seg: 14, top: '#f6e2a4' });
      q.ball(0, 13.1, 0, 2.7, '#6fc25a', { seg: 16, sy: .95, top: '#a4dc6a' }); q.cyl(0, 14.6, 0, 1.85, .55, '#fffaf0', { seg: 16 }); q.cyl(0, 15.05, 0, 1.45, .14, '#cdeef7', { seg: 14 }); tube(q, [[.4, 14.9, 0], [1, 17.4, .2], [2.4, 18, .3]], .2, RED, 7, { tint: u => (u > .4 && u < .6 ? WHITE : RED) }); q.cone(-1.2, 15.2, .6, .9, 1.1, '#ff7aa2', { seg: 8, rz: .4 });
      q.door(0, .05, 5.95, 2, 3, '#3f8f8a'); for (const s of [-1, 1]) { q.at(s * 3.3, 2, 5, s * .58, k => { k.cyl(0, .9, 0, .95, .25, '#fffaf0', { seg: 14, rx: PI / 2 }); coin(k, 0, .9, .28, .74, '#8fd9ff'); k.box(0, .16, .3, .1, 1.45, .05, '#fffaf0'); k.box(0, -.4, .4, 1.9, .3, .5, DARK); for (let i = -1; i < 2; i++) dot(k, i * .5, .05, .45, .26, ['#ff7aa2', GOLD, '#b48cff'][i + 1]); }); }
      q.sign(0, 4.1, 6.3, 'QUÁN NƯỚC DỪA', { w: 6, h: 1.25, bg: '#2f7f78', fg: '#fff6e2', frame: DARK }); q.post(0, 0, 6);
    }); p.solid(-37, -53, 8.4, 8.4);
    for (const [x, z] of [[-31.5, -44], [-43.5, -44.5]]) { p.cyl(x, 0, z, .14, 2.6, DARK, { seg: 5 }); p.cone(x, 2.3, z, 1.8, .9, x < -40 ? RED : TEAL, { seg: 10, top: CREAM }); p.cyl(x, .95, z, .95, .14, '#d09a5e', { seg: 12 }); p.cyl(x, 0, z, .3, .95, DARK, { seg: 7 }); p.cyl(x + .4, 1.09, z + .2, .22, .4, '#6fc25a', { seg: 7 }); p.post(x, z, 1); for (const s of [-1, 1]) { thungNho(p, x + s * 1.7, z + .4); } }
    // nhà thuyền úp
    p.at(-57, 0, -51.5, .35, q => {
      const f = (u, v) => { const x = (u - .5) * 13, a = v * PI, k = Math.pow(max(0, 1 - Math.pow(abs(u - .5) * 2, 2.6)), .55); return [x, 1.4 + sin(a) * 5 * (.35 + .65 * k) - (1 - k) * .9, cos(a) * 4 * k]; };
      grid(q, f, 14, 9, RED, { out: [0, 1, 0], tint: (u, v) => { const k = Math.round(v * 9); return k < 2 || k > 7 ? '#fff6e2' : k % 2 ? '#d9584a' : '#ee6d5c'; } }); tube(q, [-6.6, -3.5, 0, 3.5, 6.6].map(x => [x, 6.55 - abs(x) * .36, 0]), .22, DARK, 5);
      q.box(0, 0, 0, 11, 1.7, 6.4, '#ffe2b0'); for (const s of [-1, 1]) q.cyl(s * 5.6, 0, 2.6, .24, 2, DARK, { seg: 7 });
      q.box(0, 0, 3.1, 3.6, 3.6, 1.7, '#ffe2b0'); q.roof(0, 3.6, 3.1, 4.4, 1.5, 2.1, '#3f8fd8'); q.door(0, .05, 3.98, 1.7, 2.7, '#e0a030'); for (const s of [-1, 1]) q.window(s * 3.5, .45, 3.25, 1.2, 1);
      q.cyl(3.4, 5, -1, .5, 2.4, '#8d93a6', { seg: 8 }); q.cone(3.4, 7.4, -1, .8, .7, '#5f6a86', { seg: 8 }); q.sign(0, 3.75, 4.2, 'NHÀ THUYỀN', { w: 2.6, h: .6, bg: 'none', fg: '#fff6e2', board: false });
      for (const x of [-4.4, -1.6, 1.6, 4.4]) q.post(x, -.2, 3.4); q.post(0, 3, 1.9);
    }); p.solid(-57, -51.5, 8, 5);
    // tiệm mũ thuyền trưởng
    p.at(-58, 0, -34, 1.05, q => {
      q.cyl(0, 0, 0, 3.6, 4, '#ffd9a0', { seg: 18, top: '#ffe9c4' }); q.cyl(0, 0, 0, 3.8, .5, '#cfc6b8', { seg: 18 }); q.post(0, 0, 3.9); q.door(0, .05, 3.6, 1.7, 2.7, '#8c5fc9'); for (const s of [-1, 1]) q.window(s * 2.4, 1.3, 2.75, 1, 1.1, s * .75);
      q.at(0, 4.1, 0, 0, k => { muCB(k, .5, 3.9, '#4a4480'); }); q.sign(0, 5.3, 4.95, LAU, { w: 2.05, h: 2.05, board: false }); tube(q, [[2.2, 5.8, 0], [3.5, 8.2, -.4], [5, 8.8, -1], [5.9, 7.9, -1.4]], u => .5 * sin(PI * (.15 + u * .75)), '#ff7aa2', 6); q.sign(0, 3.05, 3.86, 'TIỆM MŨ', { w: 2.8, h: .7, bg: '#8c5fc9', fg: '#ffffff', frame: GOLD });
    }); p.solid(-58, -34, 8.6, 8.6);
    // quầy trái cây
    p.at(-26.5, 0, -50, -.35, q => { q.box(0, 0, 0, 5, 1.2, 1.8, '#d39a58'); q.box(0, 1.2, 0, 5.3, .14, 2.1, DARK); for (const s of [-1, 1]) for (const z of [-.8, .9]) q.cyl(s * 2.5, 0, z, .1, 3.4, DARK, { seg: 6 }); q.awning(0, 3.5, -1.1, 5.6, 2.6, TEAL, CREAM); for (let i = 0; i < 4; i++) { q.box(-1.9 + i * 1.25, 1.34, .1, 1.1, .35, 1.4, '#e6b877'); for (let k = 0; k < 5; k++) dot(q, -2.2 + i * 1.25 + (k % 3) * .3, 1.75 + (k > 2 ? .22 : 0), .3 - (k > 2 ? .3 : 0) + (k % 2) * .1, .24, ['#ff6b5c', '#ffb02e', '#8ccf4d', '#b48cff'][i], { k: 0 }); } q.solid(0, 0, 5.2, 2.2); });
    for (const [x, z, s, y] of [[-50.6, -63.2, 1.1], [-52.4, -63.8, .9], [-51.6, -61.6, 1], [-25, -44, .9]]) thung(p, x, z, s, y || 0); thungGo(p, -27.4, -43.4, 1, 0, .3); thungGo(p, -50.3, -36, .9, 0, .5);
    for (const [x, z, s, r, cao] of [[-64, -62, 1.4, .5], [-46, -63, 1.35, 1.2], [-29, -63.5, 1.5, 2], [-64.4, -43, 1.2, 0], [-63.5, -24.5, 1.1, .6], [-51, -25, 1, 2.6]]) dua(p, x, z, s, r, { cao });
    for (const [x, z] of [[-62, -58], [-30, -60], [-24, -56], [-54.6, -62], [-63, -29], [-25, -25.5]]) bui(p, x, z, 1 + rnd(x) * .4); den(p, -31, -25, 0); den(p, -45, -25, PI); den(p, -29.5, -41.6, 1);
    co3(p, [-43.5, 5, -47.6], [-51.8, 4.6, -46], 1, 8); co3(p, [-31, 5, -48.4], [-27, 4, -51], .6, 5);
    // biển gỗ đung đưa trước quán; khói bếp; chong chóng vỏ sò
    p.part(-32, 8.25, -49.4, q => { for (const s of [-1, 1]) line(q, [s * .8, 0, 0], [s * .8, -.9, 0], .05, ROPE, 4); q.cyl(0, -2, -.12, 1.15, .24, '#6fc25a', { seg: 14, rx: PI / 2 }); coin(q, 0, -2, .14, .92, WHITE, 14); coin(q, 0, -2, .16, .5, '#cdeef7', 12); }, (g, t) => { g.rotation.z = sin(t * 1.6) * .18; });
    p.part(-53.6, 8.2, -52.2, q => { for (let i = 0; i < 4; i++) q.ball(sin(i) * .4, i * .9, 0, .4 + i * .14, '#ffffff', { seg: 7 }); }, (g, t) => { g.scale.setScalar(.85 + sin(t * 1.3) * .12); g.position.x = -53.6 + sin(t * .7) * .3; g.rotation.y = t * .4; });
    p.cyl(-48.4, 0, -27, .16, 4.4, DARK, { seg: 7 }); p.post(-48.4, -27, .35);
    p.part(-48.4, 4.5, -26.7, q => { for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.ball(cos(a) * .95, sin(a) * .95, 0, .62, [RED, GOLD, TEAL][i % 3], { seg: 8, sz: .22, sy: .55, rz: a }); } q.ball(0, 0, .1, .3, WHITE, { seg: 8 }); }, (g, t) => { g.rotation.z = t * 1.7; });
  }
  function thungNho(p, x, z) { p.cyl(x, 0, z, .42, .75, '#c98a4b', { seg: 8, r2: .46 }); p.cyl(x, .75, z, .48, .12, RED, { seg: 8 }); p.post(x, z, .45); }

  // ================= 1,0 BỜ ĐƯỜNG BẮC
  function boBac(p) {
    bien(p, 1, 0); song(p, 1, 0, 16); blob(p, -16, -58, 5, 6, GRASS, .066, 4); blob(p, -16.5, -30, 4.5, 6.5, GRASS2, .066, 5);
    path(p, [[-22, -37], [-14, -37.5], [-7.4, -38]], 4.4); cau(p, 18.2, -38, 13, PI / 2, { cao: 1.6 });
    // mỏ neo vàng khổng lồ trên bệ đá
    p.at(-15.5, 0, -48, .5, q => { rock(q, 0, .3, 0, 3, 1.3, 2.4, '#a9a39a', { v: 1 }); rock(q, 1.8, .2, .9, 1.2, .9, 1.1, '#bdb6aa', { v: 2 }); q.post(0, 0, 2.6); tilt(q, 0, .8, 0, 0, 0, .16, k => { k.cyl(0, 1, 0, .42, 6.4, GOLD, { seg: 10, r2: .34 }); k.cyl(-1.9, 6, 0, .28, 3.8, GOLD, { seg: 8, rz: -PI / 2 }); for (const s of [-1, 1]) k.ball(s * 1.95, 6, 0, .42, GOLD, { seg: 8 }); k.ring(0, 8.1, 0, .82, .24, GOLD, { seg: 16 }); tube(k, Array.from({ length: 9 }, (_, i) => { const a = PI + i * PI / 8; return [cos(a) * 2.9, 3.6 + sin(a) * 2.7, 0]; }), .42, GOLD, 8); for (const s of [-1, 1]) k.cone(s * 2.9, 3.4, 0, .85, 1.5, GOLD, { seg: 4 }); }); tube(q, [[-1.3, 8.4, .4], [-2.4, 5, 1.2], [-2, 1.6, 1.8], [-3, .3, 2.6], [-4.2, .25, 1.6]], .2, ROPE, 6); });
    // pháo đồ chơi trồng hoa
    for (const [x, z, c] of [[-15.5, -27, '#5f6a86'], [10.6, -54, '#4a7a86']]) p.at(x, 0, z, x < 0 ? .4 : -.2, q => { for (const s of [-1, 1]) { q.cyl(s * 1.15 + (s < 0 ? -.15 : -.15), .85, 0, .85, .3, WOOD, { seg: 12, rz: -PI / 2 }); q.cyl(s * 1.2 - .2, .85, 0, .25, .42, GOLD, { seg: 8, rz: -PI / 2 }); } q.box(0, .5, -.3, 1.7, .5, 2.6, WOOD2); q.cyl(0, 1.2, -1.2, .82, 3.2, c, { seg: 12, r2: .62, rx: 1.05 }); q.ball(0, 1.2, -1.25, .82, c, { seg: 10 }); q.cyl(0, 2.65, 1.3, .8, .35, GOLD, { seg: 12, rx: 1.05 }); for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .18 + i * .1; dot(q, cos(a) * r, 3.15 + sin(a) * r * .8, 1.95 + (i % 3) * .14, .34, ['#ff7aa2', GOLD, '#b48cff', WHITE][i % 4]); } q.post(0, .2, 1.7); });
    // bến câu cá: sàn gỗ, cần câu, giỏ cá
    p.at(10.4, 0, -24, 0, q => { quad(q, 0, 0, 5, 5.4, '#7b4f2e', .07); for (let i = 0; i < 8; i++) quad(q, 0, -2.4 + i * .68, 4.9, .56, i % 2 ? '#c98d53' : '#b97d46', .098); for (const z of [-1, .8]) { tube(q, [[1.6, .2, z], [3.4, 2.4, z], [5.4, 3, z]], u => .09 - u * .05, '#c79a5b', 5); line(q, [5.4, 3, z], [5.6, .2, z], .025, WHITE, 3); dot(q, 5.6, .22, z, .17, RED); } q.cyl(.4, 0, 1.9, .55, .7, '#d9a35c', { seg: 9, r2: .65 }); dot(q, .3, .8, 1.9, .3, '#6fb8e8', { sy: .6 }); dot(q, .7, .78, 2, .26, '#ff9a6b', { sy: .6 }); q.post(.4, 1.9, .6); });
    haiAu(p, 12, 0, -59.5, .8); haiAu(p, 10.8, 0, -61, .2, .8);
    // thuyền câu con neo ngoài khơi
    p.part(19, .1, -52, q => thuyen(q, TEAL, 1), (g, t) => { g.position.y = .1 + sin(t * 1.3) * .1; g.rotation.z = sin(t * 1.1) * .06; g.rotation.y = .5 + sin(t * .4) * .1; });
    for (const [x, z, s, r, cao] of [[-20, -62, 1.4, 1], [-11, -62, 1.2, .4], [-19.5, -55, 1.1, 3], [-19.5, -24.5, 1.2, 2.6, 9], [-11.5, -31.5, 1, .4], [9.4, -29.2, 1, 1.6], [10, -47, 1.15, .3, 9], [10.4, -63, 1.1, 1]]) dua(p, x, z, s, r, { cao });
    for (const [x, z] of [[-12.5, -56.5], [-19.6, -31], [-19, -43.8], [9.4, -50]]) bui(p, x, z, .9); for (const [x, z, r] of [[9.2, -33.6, PI], [9.2, -42.4, PI], [-9.4, -34, 0], [-9.4, -42, 0], [-9.4, -58, 0]]) den(p, x, z, r); p.bench(-11, -26, PI / 2);
    for (const [x, z] of [[11.6, -51], [12.4, -44.6], [11.8, -28.6]]) saoBien(p, x, z, .5, rnd(x) > .5 ? '#ff8f5c' : '#ff7aa2');
    p.at(9.6, 0, -44.7, -PI / 2, q => { bien2(q, 'TÀU MẮC CẠN', TEAL); });
  }
  // thuyền gỗ con, mũi về +x
  function thuyen(q, c, buom) {
    const f = (u, v) => { const x = -2.6 + u * 5.2, k = Math.pow(max(0, 1 - Math.pow(max(0, (u - .45) / .55), 2)), .6) * (u < .1 ? .8 + u * 2 : 1); return [x, .95 + max(0, u - .6) * 1.3 - sin(v * PI) * (.95 + max(0, u - .6) * 1.3) * .98, cos(v * PI) * 1.15 * k]; };
    grid(q, f, 7, 6, c, { ds: 1, tint: (u, v) => (abs(v - .5) > .4 ? CREAM : c) }); q.box(-1, .55, 0, .5, .1, 1.9, WOOD); q.box(.7, .6, 0, .5, .1, 1.8, WOOD);
    if (buom) { q.cyl(.1, .3, 0, .09, 4.2, DARK, { seg: 6 }); grid(q, (u, v) => [.15 - u * 2.3 * (1 - v), 1.1 + v * 3, sin(u * PI) * .35 * (1 - v)], 4, 4, CREAM, { ds: 1, tint: (u, v) => (Math.round(v * 4) % 2 ? RED : CREAM) }); q.cone(.1, 4.5, 0, .2, .4, GOLD, { seg: 6 }); }
  }
  // bảng tên gỗ thấp trên hai cọc, mặt quay nam trong hệ con
  function bien2(q, chu, c = NAVY, w = 4.2) { for (const s of [-1, 1]) q.cyl(s * w * .42, 0, 0, .14, 2.3, DARK, { seg: 6 }); q.sign(0, 1.25, .16, chu, { w, h: 1, bg: c, fg: '#fff6e2', frame: '#d39a58' }); q.sign(0, 1.25, -.17, chu, { w, h: 1, bg: c, fg: '#fff6e2', board: false, ry: PI }); q.post(-w * .42, 0, .25); q.post(w * .42, 0, .25); q.solid(0, 0, w * .8, .2); }

  // ================= 2,0 CỒN TÀU MẮC CẠN
  const L = 28, wide = u => 4.5 * (u > .58 ? Math.sqrt(max(0, 1 - Math.pow((u - .58) / .42, 2))) : .84 + .16 * u / .58), mep = u => 5.4 + 2.5 * Math.pow(max(0, (u - .58) / .42), 2) + 1.4 * Math.pow(max(0, (.26 - u) / .26), 1.4);
  const vo = (u, v, s) => { const m = max(0, (u - .58) / .42); return [(.5 - u) * L - m * m * v * 2.6, -1.4 + (mep(u) + 1.4) * v, s * wide(u) * (.45 + .55 * Math.pow(v, .5)) * (1 + .06 * sin(v * PI))]; };
  function tau(q) {
    const B = [[0, .3, '#6f4630'], [.3, .44, '#8d5836'], [.44, .57, '#a2683d'], [.57, .7, '#b87a47'], [.7, .78, GOLD], [.78, .93, '#c4544a'], [.93, 1.05, '#8a3d3c']];
    for (const s of [1, -1]) for (const [a, b, c] of B) grid(q, (u, v) => vo(u, a + (b - a) * v, s), 12, 1, c, { out: [0, 3, 0] });
    grid(q, (u, v) => { const h = vo(0, v * 1.05, 1); return [h[0], h[1], (u * 2 - 1) * h[2]]; }, 4, 4, '#8d5836', { out: [0, 3, 0] }); grid(q, (u, v) => { const h = vo(u, .9, 1); return [h[0], h[1], h[2] * .97 * (1 - 2 * v)]; }, 12, 1, '#dba566', { ds: 0, flip: false, out: [0, -20, 0] });
    for (const s of [1, -1]) tube(q, Array.from({ length: 11 }, (_, i) => { const h = vo(i / 10, 1.06, s); return h; }), .2, GOLD, 4);
    // lầu lái đuôi tàu
    q.box(10.6, 5.6, 0, 6.2, 3.9, 7.4, '#c4544a'); q.box(10.6, 9.4, 0, 7, .35, 8.2, GOLD); q.box(5.5, 5, 0, 4, 1.4, 7.6, '#b87a47'); for (const s of [-1, 1]) { if (s > 0) for (let i = 0; i < 5; i++) q.cyl(7.5 + i * 1.55, 9.7, s * 3.9, .11, .9, CREAM, { seg: 5 }); q.box(10.6, 10.55, s * 3.9, 7, .2, .26, DARK); for (let i = 0; i < 3; i++) { q.box(8.7 + i * 1.9, 6.5, s * 3.72, 1.3, 1.9, .14, GOLD); q.box(8.7 + i * 1.9, 6.65, s * 3.78, .98, 1.55, .14, '#ffe9a0', { top: '#fff7d8' }); } } for (let i = 0; i < 4; i++) { q.box(13.75, 6.5, -2.55 + i * 1.7, .14, 1.9, 1.3, GOLD); q.box(13.8, 6.65, -2.55 + i * 1.7, .14, 1.55, .98, '#ffe9a0'); }
    q.door(7.45, 5.6, 0, 1.6, 2.6, '#6d3f8f', -PI / 2); q.cyl(13.6, 10.6, 0, .14, 1.4, DARK, { seg: 6 }); q.cyl(13.6, 12, 0, .45, .8, '#ffe9a0', { seg: 7 }); q.cone(13.6, 12.8, 0, .62, .6, GOLD, { seg: 7 });
    // cửa sổ tròn có chậu hoa, ván vá, miếng băng cá nhân
    for (const s of [1]) { for (let i = 0; i < 4; i++) { const h = vo(.24 + i * .1, .62, s); q.cyl(h[0], h[1], h[2] - .12, .62, .26, GOLD, { seg: 9, rx: PI / 2 }); coin(q, h[0], h[1], h[2] + s * .17, .43, '#7fd0ee', 12, { ry: s < 0 ? PI : 0 }); } }
    const va = (u, v, rz, w, c) => { const h = vo(u, v, 1); q.box(h[0], h[1], h[2] + .05, w, .55, .22, c, { rz }); for (const e of [-1, 1]) dot(q, h[0] + cos(rz) * e * w * .4, h[1] + .27 + sin(rz) * e * w * .4, h[2] + .2, .08, INK, { k: 0 }); };
    va(.08, .45, .22, 3, '#e0b070'); va(.1, .5, -.18, 2.8, '#d39a58'); va(.09, .38, -.05, 2.6, '#c98a4b');
    { const h = vo(.68, .6, 1); tilt(q, h[0], h[1], h[2] - .05, 0, -.28, 0, k => { for (const r of [.7, -.7]) { k.box(.5 * sin(r), -.5 * cos(r), r > 0 ? 0 : .02, 2.6, 1, .24, '#ffd2a6', { rz: r }); for (const e of [-1, 1]) k.cyl(e * 1.3 * cos(r) + .5 * -sin(r) * 0, e * 1.3 * sin(r), -.02, .5, .26, '#ffd2a6', { seg: 9, rx: PI / 2 }); } k.box(0, -.4, .1, .85, .8, .16, '#fff1de'); }); }
    // mũi tàu: vịt cao su vàng đội mũ
    { const h = vo(1, 1, 1); tube(q, [[h[0] + 1, h[1] - .4, 0], [h[0] - 5.6, h[1] + 2.6, 0]], u => .34 - u * .14, DARK, 7); q.at(h[0] - 1.5, h[1] - 2.4, 0, -PI / 2, k => { k.ball(0, .7, .1, 1.45, '#ffd23f', { seg: 11, sy: .85, sz: 1.2 }); k.ball(0, 2.35, .9, 1.05, '#ffdc55', { seg: 11 }); k.ball(0, 2.15, 1.95, .52, '#ff8c2e', { seg: 9, sy: .42, sz: 1 }); for (const s of [-1, 1]) { k.ball(s * .48, 2.62, 1.66, .2, INK, { seg: 8 }); dot(k, s * .5, 2.7, 1.84, .07, WHITE); k.ball(s * 1.25, .85, -.1, .75, '#ffc02e', { seg: 8, sy: .7, sz: 1.3 }); } k.at(0, 3.05, .8, 0, m => muCB(m, 0, 1.05, '#3a3560')); }); }
    // cột buồm và buồm xoay chéo cho thấy hình
    const cot = (x, y, h, r) => q.cyl(x, y, 0, r, h, '#9a6538', { seg: 7, r2: r * .6 }), buom = (x, y, w, h, bung, son, nu = 6, nv = 3, ry = -.5) => q.at(x, y, 0, ry, k => { k.cyl(-w / 2 - .5, h, 0, .2, w + 1, DARK, { seg: 5, rz: -PI / 2 }); k.cyl(-w / 2 - .2, 0, 0, .16, w + .4, DARK, { seg: 5, rz: -PI / 2 }); grid(k, (u, v) => [(u - .5) * w * (1 + .06 * sin(v * PI)), h - v * h, .25 + sin(v * PI) * bung * (1 - Math.pow(u * 2 - 1, 2) * .35)], nu, nv, CREAM, { ds: 1, tint: son }); });
    cot(0, 4, 18.5, .5); buom(0, 8.6, 9.6, 7.2, 1.5, (u, v) => (v < .1 ? '#f0dfba' : CREAM)); buom(0, 16.8, 6.6, 3.6, .8, u => (Math.round(u * 6) % 2 ? '#f6b9a9' : CREAM), 6, 2); q.at(0, 0, 0, -.5, k => { k.sign(0, 9.6, 1.95, LAU, { w: 5, h: 5, board: false }); k.box(-3.3, 14, 1, 1.5, 1.2, .1, '#8fd0c8', { rz: .2 }); });
    q.cyl(0, 20.6, 0, 1.2, 1.1, WOOD, { seg: 10, r2: 1.45, open: true }); q.cyl(0, 20.6, 0, 1.2, .14, DARK, { seg: 10 }); q.cyl(0, 21.65, 0, 1.52, .16, GOLD, { seg: 10, open: true });
    cot(-7.6, 5, 13.4, .42); buom(-7.6, 9, 7, 5.6, 1.1, (u, v) => (Math.round(v * 5) % 2 ? '#e96a5a' : CREAM), 4, 5); buom(-7.6, 15.3, 4.8, 2.3, .5, () => CREAM, 4, 1); q.ball(-7.6, 18.6, 0, .34, GOLD, { seg: 8 });
    cot(9.6, 9.5, 9.6, .36); grid(q, (u, v) => [9.4 + u * 5.4 * (1 - v * .92), 12 + v * 5.6, .25 + sin(u * PI) * .8 * (1 - v)], 5, 4, CREAM, { ds: 1, tint: u => (u > .7 ? '#7ccbc3' : CREAM) }); q.cyl(9.6, 11.9, 0, .14, 5.8, DARK, { seg: 6, rz: -PI / 2 });
    const T0 = vo(1, 1, 1); for (const [a, b] of [[[-7.6, 18.4, 0], [T0[0] - 5.2, T0[1] + 2.4, 0]], [[0, 22, 0], [-7.6, 18.4, 0]], [[0, 22, 0], [9.6, 18.8, 0]], [[9.6, 18.8, 0], [13.9, 10.6, 0]]]) rope(q, a, b, .4, .06, '#c9ab74', 4);
    for (const s of [1, -1]) for (const x of [-1.6, 0, 1.6]) line(q, [x * 1.1, 6, s * 4.5], [x * .25, 20.4, s * .3], .06, '#c9ab74', 3); for (let i = 1; i < 7; i++) { const u = i / 9, w = 1.76 * (1 - u) + .4 * u; line(q, [-w, 6 + 14.4 * u, 4.5 - 4.2 * u + .04], [w, 6 + 14.4 * u, 4.5 - 4.2 * u + .04], .05, '#c9ab74', 3); }
    // cây dừa mọc trên boong, thùng, chim
    dua(q, 3.4, 1.6, .8, .6, { y: 5.4 }); thung(q, -3.4, 2, .8, 5.4);
  }
  function conTau(p) {
    bien(p, 2, 0); cau(p, 32, -20.5, 12, 0, { cao: 1.6 });
    path(p, [[32, -27], [33, -31], [39, -34], [46, -35], [53, -38]], 4.4, 0, 1); path(p, [[24, -38], [29, -36], [34, -34]], 4.4, 0, 1);
    // vết cát bị cày và ụ cát quanh thân tàu
    blob(p, 43, -47, 18, 7, '#e6c886', .07, 6); tilt(p, 43, .2, -49.5, .1, 0, -.075, tau);
    for (const [x, z, a, b, c] of [[31, -45.2, 4, .9, 1.5], [40, -44.1, 6, .9, 1.4], [51, -44.6, 6, 1.1, 1.8], [57.6, -50, 1.8, 1.2, 4]]) p.ball(x, 0, z, a, SAND, { seg: 7, ry2: b, sz: c / a }); for (let x = 31; x <= 56; x += 2.5) p.post(x, -49.5, x < 34 ? 3.2 : 4.7); p.solid(45, -49.5, 24, 9); p.solid(40, -44.2, 11, 2.2); p.solid(51, -44.6, 11, 2.6); p.solid(31, -45.2, 6.6, 1.4);
    // cầu ván lên tàu, thang dây, mỏ neo rơi, đồ đạc vương trên cát
    tilt(p, 47.6, 2.6, -42.6, .92, 0, 0, q => { q.box(0, 0, 0, 2.2, .16, 6.2, '#c98d53'); for (let i = 0; i < 6; i++) q.box(0, .16, -2.6 + i, 2.2, .1, .16, DARK); }); p.post(47.6, -42.6, 1.7);
    thung(p, 54.6, -36.6, 1); thung(p, 56, -37.8, .85); thungGo(p, 53.4, -34, 1, 0, .5); thungGo(p, 40, -58.4, 1, 0, .2); xu(p, 41.4, .1, -57.7, .36); xu(p, 38.7, .1, -57.4, .36); p.at(55.4, 0, -33.2, .6, q => { tube(q, [[0, .72, -1], [0, .72, 1]], .7, WOOD, 9); coin(q, 0, .72, 1.02, .68, '#d09a5e'); q.post(0, 0, 1); });
    for (const [x, z, s, r, cao] of [[29.6, -58, 1.3, 2.6, 9], [54.4, -56.9, 1.4, 4.4, 9], [59, -39.6, 1.05, 0]]) dua(p, x, z, s, r, { cao }); rock(p, 63, 0, -58, 2.4, 3, 2.2, '#a9a39a', { v: 1 }); rock(p, 64, 0, -48, 1.6, 2, 1.8, '#b9b2a6', { v: 2 });
    for (const [x, z] of [[27.4, -30.4], [51, -28]]) saoBien(p, x, z, .55); oc(p, 25, -34, .7, '#ffe0a8'); bui(p, 27.8, -56.6, .8); den(p, 37, -26.2, .4);
    p.at(25.8, 0, -33.4, .5, q => bien2(q, 'CỒN TÀU', RED, 3.4));
    // cờ trên đỉnh cột, khỉ đu dây, sóng
    p.part(43.9, 22.4, -47.3, q => grid(q, (u, v) => [u * 4.6, v * 2.6, 0], 8, 2, '#3a3560', { ds: 1, tint: (u, v) => (u > .35 && u < .65 && v > .2 && v < .8 ? CREAM : v > .9 || v < .1 ? GOLD : '#4a4480') }), (g, t) => gio(g, t, .3));
    p.part(36.6, 13.6, -43.6, q => { line(q, [0, 0, 0], [0, -4.4, 0], .06, ROPE, 4); q.ball(0, -5.2, 0, .55, '#a0673c', { seg: 7, sy: 1.15 }); q.ball(0, -5.2, .3, .38, '#f0c8a0', { seg: 7, sy: 1.1, sz: .6 }); q.ball(0, -4.2, .1, .52, '#a0673c', { seg: 10 }); q.ball(0, -4.3, .42, .34, '#f0c8a0', { seg: 7, sy: .8, sz: .6 }); for (const s of [-1, 1]) { q.ball(s * .55, -4.15, 0, .2, '#f0c8a0', { seg: 7, sz: .5 }); dot(q, s * .18, -4.05, .58, .08, INK); line(q, [s * .4, -4.9, 0], [s * .1, -3.4, 0], .12, '#a0673c', 5); tube(q, [[s * .3, -5.6, .1], [s * .55, -6, .4], [s * .4, -6.3, .7]], .13, '#a0673c', 5); } tube(q, [[-.14, -4.4, .62], [0, -4.47, .65], [.14, -4.4, .62]], .03, INK, 3); q.ball(0, -3.86, .05, .48, RED, { seg: 7, sy: .6 }); tube(q, [[0, -5.6, -.4], [.3, -6, -.9], [.1, -5.4, -1.3], [-.2, -5, -1.1]], .08, '#a0673c', 5); }, (g, t) => { g.rotation.z = sin(t * 1.5) * .38; g.rotation.x = sin(t * .75) * .1; });
    song(p, 2, 0, 34);
  }

  // ================= 0,1 BỜ ĐƯỜNG TÂY
  function boTay(p) {
    bien(p, 0, 1); song(p, 0, 1, 26); cau(p, -40, 18.7, 13, 0, { cao: 1.6 }); blob(p, -58, -15, 6.5, 5, GRASS, .066, 1); blob(p, -28, -15, 4.5, 5, GRASS2, .066, 7);
    path(p, [[-38, -22], [-38, -14], [-38, -7.4]], 5);
    // bảng bản đồ kho báu
    p.at(-50.5, 0, -13.2, .12, q => { for (const s of [-1, 1]) { tube(q, [[s * 4.4, 0, 0], [s * 4.2, 6.6, 0]], .3, DARK, 7); q.ball(s * 4.2, 6.8, 0, .46, GOLD, { seg: 8 }); q.post(s * 4.4, 0, .5); } q.solid(0, 0, 9, .8); q.box(0, 1.2, 0, 8, 5, .3, '#c98d53');
      grid(q, (u, v) => [(u - .5) * 7.6 * (1 + .02 * sin(v * 20)), 1.4 + v * 4.6, .26 + sin(u * PI) * .1], 10, 6, '#f6e2ab', { tint: (u, v) => (u < .06 || u > .94 || v < .06 || v > .94 ? '#dcb870' : '#f8e7b8'), out: [0, 3, -9] });
      const m = (x, y, r, c, sy = 1) => coin(q, x, y, .42, r, c, 12, { sy }); m(-2.2, 4.4, 1.05, '#8fd07a', .7); m(1.9, 4.5, 1, '#efc777', .7); m(-2, 2.6, 1, '#8fd07a', .75); m(1.5, 2.6, 1.7, '#8fd07a', .62); coin(q, 2.4, 2.8, .45, .3, WHITE); for (const s of [-1, 1]) { q.box(1.1 + s * .4, 2.6 - .39, s > 0 ? .46 : .475, .24, 1.12, .05, RED, { rz: s * .8 }); dot(q, 2.4 + s * .1, 2.85, .48, .06, INK, { k: 0 }); } q.box(1.9, 4.3, .44, .9, .22, .05, '#8a5a34'); q.box(1.9, 4.5, .44, .5, .55, .05, WHITE);
      for (let i = 0; i < 9; i++) { const u = i / 8; q.box(-2 + u * 2.8, 2.7 - sin(u * PI * 2) * .3, .46, .22, .09, .04, INK, { rz: cos(u * 6) * .5 }); } q.sign(0, 6.35, .2, 'BẢN ĐỒ KHO BÁU', { w: 6.4, h: 1, bg: RED, fg: '#fff6e2', frame: GOLD }); q.sign(0, 1.6, -.18, LAU, { w: 4.2, h: 4.2, board: false, ry: PI }); q.sign(0, 6.35, .02, 'BẢN ĐỒ KHO BÁU', { w: 6.4, h: 1, bg: RED, fg: '#fff6e2', board: false, ry: PI }); });
    // tượng két thuyền trưởng
    p.at(-28, 0, -14.5, 0, q => { q.cyl(0, 0, 0, 2.1, .7, '#cfc6b8', { seg: 14 }); q.cyl(0, .7, 0, 1.6, 1.5, '#e2dacb', { seg: 14, r2: 1.4 }); q.sign(0, 1.05, 1.62, '⭐', { w: .9, h: .9, bg: 'none', board: false }); q.at(0, 2.2, 0, 0, k => { ket(k, '#2fae7d', '#3f8fd8'); k.at(0, 2.3, 0, 0, m => muCB(m, 0, .85, '#3a3560')); line(k, [.7, 1, .5], [1.25, 1.6, 1], .12, '#3f8fd8', 5); tube(k, [[1.2, 1.55, .9], [1.3, 1.7, 1.9]], u => .16 + u * .1, GOLD, 7); }, 1.9); q.post(0, 0, 2.2); });
    for (const [x, z, s, r, cao] of [[-63, -19, 1.3, .4], [-58.6, -18.6, 1, 2.4, 9], [-24, -18.6, 1.15, 3, 9], [-33.4, -19, 1, 5, 9], [-62, 10.4, 1, 1.3], [-47.6, 10.6, 1.1, 1.8, 9], [-27, 10.6, 1.15, 1.2]]) dua(p, x, z, s, r, { cao }); for (const [x, z] of [[-61, -13.4], [-44.6, -18.5], [-24.4, -12], [-32.4, 10.6]]) bui(p, x, z, 1); for (const [x, z, r] of [[-34, -9.4, 0], [-42, -9.4, PI], [-58, -9.4, 0], [-35.4, 10, 0], [-44.8, 10, PI]]) den(p, x, z, r);
    p.bench(-56, 10.4, PI); p.bench(-30.4, 9.9, PI); saoBien(p, -52, 12, .5); saoBien(p, -23.4, 11, .5, '#ff7aa2'); oc(p, -58.8, 12.4, .7);
    // phao tiêu
    p.part(-27, .05, 18.4, q => { q.cyl(0, 0, 0, .95, .6, RED, { seg: 12, r2: .8 }); q.cone(0, .6, 0, .65, 1.9, CREAM, { seg: 10 }); q.cyl(0, 1.2, 0, .47, .4, RED, { seg: 10, r2: .34 }); q.ball(0, 2.6, 0, .28, GOLD, { seg: 8 }); }, (g, t) => { g.rotation.z = sin(t * 1.4) * .12; g.rotation.x = sin(t * 1.1) * .09; });
    // bạch tuộc hồng vẫy tay
    p.part(-52.5, 0, 19.6, q => { const c = '#f58fb4', d = '#ffd0de'; grid(q, (u, v) => { const a = -u * 2 * PI, y = v * 3.4, r = 1.75 * Math.sqrt(max(0, 1 - Math.pow(max(0, v - .4) / .6, 2))) * (.82 + .18 * min(1, v * 2.5)); return [cos(a) * r, y - .1, sin(a) * r]; }, 16, 8, c, { out: [0, 1.4, 0], flat: false, top: '#ffb0c9' }); for (const s of [-1, 1]) { q.ball(s * .62, 1.7, 1.45, .46, WHITE, { seg: 10, sz: .5 }); q.ball(s * .6, 1.72, 1.68, .24, INK, { seg: 8, sz: .5 }); dot(q, s * .6 + .08, 1.84, 1.8, .08, WHITE); q.ball(s * 1.15, 1.15, 1.28, .24, '#ff6f9c', { seg: 7, sz: .4 }); } tube(q, [[-.4, 1.1, 1.66], [-.2, .92, 1.72], [0, .87, 1.74], [.2, .92, 1.72], [.4, 1.1, 1.66]], .06, INK, 4);
      for (let i = 0; i < 7; i++) { const a = -.3 + i * .62, H = i === 0 || i === 6 ? 3 : 1.1, R = 2.4 + (i % 2) * .7; tube(q, Array.from({ length: 6 }, (_, k) => { const u = k / 5; return [cos(a) * (1 + R * u), H * sin(u * PI * (H > 2 ? .75 : 1)) - (H > 2 ? 0 : .1), sin(a) * (1 + R * u) + (H > 2 ? sin(u * 5) * .3 : 0)]; }), u => .42 * (1 - u * .72), c, 5, { tint: u => (u > .85 ? d : c) }); } q.at(0, 3.1, 0, .3, k => muCB(k, 0, 1.15, '#3f8fd8')); }, (g, t) => { g.position.y = -.1 + sin(t * 1.2) * .16; g.rotation.y = sin(t * .7) * .35; g.rotation.z = sin(t * 2.2) * .05; g.scale.y = 1 + sin(t * 2.4) * .035; });
  }

  // ================= 1,1 NGÃ RẼ, CỔNG CHÀO
  function ngaRe(p) {
    bien(p, 1, 1); blob(p, -15, -15, 6.4, 6.2, GRASS, .066, 2); blob(p, 14.4, -18, 5, 2.6, GRASS2, .066, 3); sanDon(p, 0);
    // bánh lái khổng lồ
    p.cyl(-15, 0, -15, 3.6, .5, '#cfc6b8', { seg: 18 }); p.cyl(-15, .5, -15, 2.9, .5, '#e2dacb', { seg: 18 }); p.post(-15, -15, 3.7); p.at(-15, 1, -15, .785, q => { for (const s of [-1, 1]) line(q, [s * 1.6, 0, -1.4], [0, 4.6, -.7], .3, DARK, 7); q.box(0, 0, -.9, 4, .5, 1.6, WOOD); q.cyl(0, 4.6, -1, .4, 1.4, GOLD, { seg: 9, rx: PI / 2 }); });
    p.part(-14.7, 5.6, -14.7, q => q.at(0, 0, 0, .785, k => { k.ring(0, 0, 0, 2.7, .3, '#c07f45', { seg: 22 }); k.ring(0, 0, 0, 1, .26, '#a06a3a', { seg: 12 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4, c = cos(a), s = sin(a); line(k, [c * .4, s * .4, 0], [c * 3.2, s * 3.2, 0], .16, i ? '#c07f45' : RED, 6); k.ball(c * 3.6, s * 3.6, 0, .34, i ? '#a06a3a' : RED, { seg: 7, sy: 1 }); } k.ball(0, 0, .1, .55, GOLD, { seg: 10 }); }), (() => { let ax = null; return (g, t) => { ax = ax || new window.THREE.Vector3(sin(.785), 0, cos(.785)); g.quaternion.setFromAxisAngle(ax, sin(t * .35) * 2.4); }; })());
    // cổng chào: hai cột buồm, lá buồm cuốn, cờ; không có xà ngang vì máy quay (cao 7,5 tới 13) đi qua đúng chỗ đó
    for (const s of [-1, 1]) { p.cyl(9, 0, s * 9.4, .62, 10.8, '#9a6538', { seg: 9, r2: .42 }); p.cyl(9, 0, s * 9.4, .9, .8, '#cfc6b8', { seg: 10 }); for (const y of [2.4, 6.4]) p.cyl(9, y, s * 9.4, .64, .5, y > 3 ? RED : GOLD, { seg: 9 }); p.ball(9, 11.1, s * 9.4, .6, GOLD, { seg: 9 }); p.post(9, s * 9.4, .8); }
    for (const s of [-1, 1]) { for (const e of [-1, 1]) p.sign(9 + e * .68, 7.4, s * 9.4, LAU, { w: 2.6, h: 2.6, ry: e * PI / 2, board: false }); p.cyl(9, 0, s * 16.6, .3, 5.2, '#9a6538', { seg: 7, r2: .24 }); p.ball(9, 5.3, s * 16.6, .36, GOLD, { seg: 8 }); p.post(9, s * 16.6, .35); co3(p, [9, 10.6, s * 9.8], [9, 5, s * 16.4], .9, 9); }
    p.at(9, 0, -13.2, PI / 2, q => { q.sign(0, 2, .16, 'ĐẢO KHO BÁU', { w: 6.2, h: 1.7, bg: '#b9483d', fg: '#fff1c9', frame: '#d39a58' }); q.sign(0, 2, -.05, 'ĐẢO KHO BÁU', { w: 6.2, h: 1.7, bg: '#b9483d', fg: '#fff1c9', board: false, ry: PI }); q.box(0, .9, .07, 6.8, .2, .2, DARK); q.solid(0, 0, 6.6, .3); });
    // bờ nam: thuyền hoa, ghế, dừa
    p.at(-13, 0, 10.6, .1, q => { thuyen(q, '#3f8fd8'); for (let i = 0; i < 9; i++) dot(q, -1.9 + i * .43, .95 + (i % 2) * .16, (i % 3 - 1) * .42, .34, ['#ff7aa2', GOLD, WHITE, '#b48cff', '#6fc25a'][i % 5]); for (const x of [-1.3, 0, 1.3]) q.post(x, 0, 1.1); });
    for (const [x, z, s, r, cao] of [[-20, -19.4, 1.2, 3.6, 9], [-9.8, -20, 1, 5, 9], [12.5, -13.6, 1, 3.8, 9], [-20, 11, 1.1, 2], [4.4, 11, 1, 1.2]]) dua(p, x, z, s, r, { cao }); for (const [x, z] of [[-19.8, -11], [-10.6, -11], [10.2, 12.2], [17.4, -17]]) bui(p, x, z, .95); for (const [x, z, r] of [[-9.6, -9.6, 0], [-6, 9.8, 0], [12, 13.6, .8]]) den(p, x, z, r); p.bench(-2, 10.2, PI); saoBien(p, .6, 12.2, .5); oc(p, 7.2, 13.4, .7);
    song(p, 1, 1, 9);
  }
  // hoa la bàn lát nền sân đón, chia hai nửa cho hai mảnh. nua: 0 tây, 1 đông
  function sanDon(p, nua) {
    const cx = 22; const cat = x => (nua ? max(x, cx) : min(x, cx)), vong = (r, r0, c, y) => { const n = 18, a0 = nua ? -PI / 2 : PI / 2; grid(p, (u, v) => { const a = a0 + u * PI, k = r0 + (r - r0) * v; return [cx + cos(a) * k, y, sin(a) * k]; }, n, 1, c, { out: [cx, -50, 0] }); };
    vong(14.6, 0, '#efe2c8', .06); vong(12.4, 0, '#ead3a0', .068); vong(12.4, 11.7, '#c98d53', .074); vong(9, 8.5, '#e06a56', .074); vong(3, 0, '#f7ecd0', .074);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4, R = i % 2 ? 5.6 : 8.2, w = i % 2 ? .8 : 1.15; for (const s of [-1, 1]) { const pt = [[0, 0], [cos(a) * R, sin(a) * R], [cos(a) * 1.8 - sin(a) * w * s, sin(a) * 1.8 + cos(a) * w * s]]; const mid = (pt[1][0] + pt[2][0]) / 2 + (abs(cos(a)) < .1 ? -sin(a) * s * .5 : 0); if ((mid >= 0) !== !!nua) continue; grid(p, (u, v) => { const q = [0, 1].map(k => pt[0][k] * (1 - u) + (pt[1][k] * (1 - v) + pt[2][k] * v) * u); return [cat(cx + q[0]), .083 + (i % 2 ? 0 : .006), q[1]]; }, 1, 1, s > 0 ? (i === 6 ? RED : i % 2 ? '#7ccbc3' : NAVY) : (i === 6 ? '#ff8d7c' : i % 2 ? '#a9e0d9' : '#5f7fc4'), { out: [cx, -50, 0] }); } }
    vong(1.2, 0, GOLD, .096);
  }

  // ================= 2,1 SÂN ĐÓN, CẦU LỚN
  function sanDong(p) {
    bien(p, 2, 1); sanDon(p, 1); path(p, [[32, -7.5], [32, -11], [32, -15]], 4.6, 1); path(p, [[22, 9.5], [22, 13], [22, 16]], 5.4, 1); cau(p, 22, 22.6, 14.6, 0, { cao: 2, buoc: 3.9 });
    // cổng cầu: bốn cột buồm và dây văng, không xà ngang cho máy quay nhìn thoáng
    for (const z of [16.4, 29]) for (const s of [-1, 1]) { p.cyl(22 + s * 3.9, 0, z, .56, 10.6, '#9a6538', { seg: 9, r2: .38 }); p.cyl(22 + s * 3.9, 0, z, .8, .9, '#cfc6b8', { seg: 9 }); p.cyl(22 + s * 3.9, 6.7, z, .52, .6, RED, { seg: 9 }); p.ball(22 + s * 3.9, 10.8, z, .5, GOLD, { seg: 9 }); p.post(22 + s * 3.9, z, .6); }
    for (const s of [-1, 1]) { rope(p, [22 + s * 3.9, 7, 16.4], [22 + s * 3.9, 7, 29], 4.4, .12, ROPE, 12); for (let i = 2; i < 11; i++) { const u = i / 12; line(p, [22 + s * 3.9, 7 - sin(u * PI) * 4.4, 16.4 + 12.6 * u], [22 + s * 3.3, .2, 16.4 + 12.6 * u], .04, ROPE, 3); } }
    p.at(29.4, 0, 15.4, 0, q => bien2(q, 'CẦU KHO BÁU', '#2f7f78', 5));
    // cột chỉ đường
    p.at(36.6, 0, -9.6, 0, q => { tube(q, [[0, 0, 0], [.1, 3, 0], [0, 5.2, 0]], .22, DARK, 7); q.post(0, 0, .5); for (const [y, chu, c, s] of [[3.9, 'TÀU', RED, 1], [2.9, 'HANG', '#8c5fc9', 1], [1.9, 'CHÒI', TEAL, -1]]) { q.sign(s * .75, y, .28, chu, { w: 2.3, h: .72, bg: c, fg: '#ffffff', board: false }); q.box(s * .75, y - .06, .14, 2.45, .84, .16, WOOD, {}); q.cone(s * 1.95, y + .36, .14, .44, .5, WOOD, { seg: 4, rz: -s * PI / 2, sz: .4 }); } rock(q, .5, 0, .2, .8, .5, .7, '#a9a39a', { v: 1 }); });
    for (const [x, z, s, r, cao] of [[40, 8.6, 1.1, .3, 9], [38, -13, 1, 5.2], [14.6, 14.6, .9, 2.4]]) if (x > 22) dua(p, x, z, s, r, { cao }); for (const [x, z] of [[39.4, 12], [27.2, -13.8], [41, -8]]) bui(p, x, z, .9); for (const [x, z, r] of [[17.6, 13.8, PI], [36.2, 12.4, .5], [28, -12.6, PI], [41, .4, 0]]) den(p, x, z, r); p.bench(38.6, 4.2, -PI / 2); p.bench(38.6, -3.8, -PI / 2); thung(p, 34.4, 13.4, .9); thung(p, 33, 14.4, .75); saoBien(p, 41.6, -4.6, .5); oc(p, 40.6, 5.4, .7);
    // đảo đá nhỏ có cọ và cờ, bè rùa
    rock(p, 58, -.3, -12, 3.6, 2.2, 3, '#b3ab9d', { v: 1 }); rock(p, 61, -.3, -10, 2, 1.4, 2, '#a59d90', { v: 2 }); p.ball(58, 1.3, -12, 2.3, GRASS, { seg: 10, sy: .4 }); dua(p, 57.6, -12, .85, .4, { y: 1.6 }); haiAu(p, 60.6, .9, -9.6, .6); rock(p, 64, -.2, 14, 2.2, 1.7, 2.6, '#b3ab9d', { v: 0 }); rock(p, 52, -.3, 19, 1.5, 1, 1.3, '#a59d90', { v: 2 }); haiAu(p, 52, .6, 19, 0, .9);
    // cá voi phun nước
    p.part(54, 0, 4, q => { const c = '#4f93d8'; grid(q, (u, v) => { const x = -4 + u * 8.4, r = 2.3 * Math.pow(max(0, sin(PI * Math.pow(u, 1.5) * .995 + .004)), .62), a = -v * 2 * PI; return [x, .55 + sin(a) * r * .85 + (u < .3 ? (.3 - u) * 3.4 : 0), cos(a) * r]; }, 12, 12, c, { out: [1, .5, 0], tint: (u, v) => (sin(-v * 2 * PI) < -.1 ? '#dff0fb' : u > .75 ? '#66a6e4' : c) }); for (const s of [-1, 1]) { q.ball(2.6, 1.1, s * 1.85, .3, WHITE, { seg: 8 }); q.ball(2.7, 1.12, s * 2.04, .18, INK, { seg: 7 }); q.ball(2.3, .6, s * 2, .28, PINK, { seg: 7, sz: .4 }); q.ball(.6, .2, s * 2.5, 1.1, '#3f82c6', { seg: 8, sy: .22, sz: .7, ry: s * .5 }); q.ball(-4.9, 2.3, s * .95, 1.15, '#3f82c6', { seg: 8, sy: .22, sz: .6, ry: s * .8, rz: -.3 }); } tube(q, [[3.7, .7, 1.4], [4.35, .5, .8], [4.5, .45, 0], [4.35, .5, -.8], [3.7, .7, -1.4]], .07, '#2b4f7c', 4);
      q.cyl(1, 2.2, 0, .22, 2.3, '#d8f4ff', { seg: 7, r2: .4 }); for (let i = 0; i < 7; i++) { const a = i * PI / 3.5; tube(q, [[1, 4.3, 0], [1 + cos(a) * .7, 5, sin(a) * .7], [1 + cos(a) * 1.4, 4.4, sin(a) * 1.4]], u => .24 - u * .1, '#e4f8ff', 5); } }, (g, t) => { g.position.y = -.25 + sin(t * .9) * .3; g.rotation.y = .5 + sin(t * .25) * .35; g.rotation.z = sin(t * .9 + 1) * .05; const a = g.children[0].geometry.attributes.position, B = g.userData.b || (g.userData.b = Float32Array.from(a.array)), k = .62 + .38 * sin(t * 2.6); for (let i = 0; i < a.count; i++) { const y = B[i * 3 + 1]; if (y > 2.75) a.setY(i, 2.4 + (y - 2.4) * k); } a.needsUpdate = true; });
    p.part(36.6, 5.15, -9.6, q => ket(q, '#ee5a4c', '#3f8fd8'), (g, t) => { g.rotation.y = sin(t * .8) * .7; g.rotation.z = max(0, sin(t * 1.7)) * sin(t * 9) * .08; });
    song(p, 2, 1, 26);
  }

  // ================= 0,2 ĐẢO CHÒI CANH
  function daoChoi(p) {
    bien(p, 0, 2); song(p, 0, 2, 24); blob(p, -52, 34, 5.5, 6.5, GRASS, .066, 1); blob(p, -28, 36, 4.5, 6, GRASS2, .066, 4); blob(p, -54, 52, 3, 4, GRASS, .066, 6);
    path(p, [[-40, 25], [-40, 31], [-40, 38], [-38, 43]], 4.6, 0, 1); path(p, [[-40, 35], [-45, 37], [-48, 37]], 4, 0, 1); path(p, [[-24, 45], [-29, 44], [-37, 41]], 4.4, 0, 1);
    // chòi canh
    p.at(-52.5, 0, 35.5, .2, q => {
      const H = 11; for (const a of [-1, 1]) for (const b of [-1, 1]) { line(q, [a * 3, 0, b * 3], [a * 1.9, H, b * 1.9], .32, '#9a6538', 7); q.cyl(a * 3, 0, b * 3, .6, .5, '#a9a39a', { seg: 8 }); q.post(a * 3, b * 3, .7); }
      for (const [y0, y1] of [[.8, 5.4], [5.6, 10.2]]) { const k = y => 3 - 1.1 * y / H; for (const s of [-1, 1]) { line(q, [-k(y0), y0, s * k(y0)], [k(y1), y1, s * k(y1)], .15, WOOD, 5); line(q, [k(y0), y0, s * k(y0)], [-k(y1), y1, s * k(y1)], .15, WOOD, 5); line(q, [s * k(y0), y0, -k(y0)], [s * k(y1), y1, k(y1)], .15, WOOD, 5); } } for (const s of [-1, 1]) { line(q, [-2.6, 5.5, s * 2.5], [2.6, 5.5, s * 2.5], .2, DARK, 5); line(q, [s * 2.5, 5.5, -2.6], [s * 2.5, 5.5, 2.6], .2, DARK, 5); }
      q.box(0, H, 0, 6, .4, 6, '#c98d53'); for (let i = 0; i < 6; i++) q.box(-2.5 + i, H + .4, 0, .82, .08, 6, i % 2 ? '#d49b62' : '#b97d46'); for (const s of [-1, 1]) { q.box(0, H + 1.4, s * 2.9, 6, .18, .18, DARK); q.box(s * 2.9, H + 1.4, 0, .18, .18, 6, DARK); for (let i = 0; i < 7; i++) { q.box(-2.9 + i * .97, H + .4, s * 2.9, .14, 1.1, .14, WOOD); q.box(s * 2.9, H + .4, -2.9 + i * .97, .14, 1.1, .14, WOOD); } for (const b of [-1, 1]) q.cyl(s * 2.5, H + .4, b * 2.5, .17, 3.2, DARK, { seg: 6 }); }
      q.cyl(0, H + 3.3, 0, 4.6, 1.6, '#d9b05a', { seg: 12, r2: 2.8, top: '#eccb7d' }); q.cone(0, H + 4.7, 0, 3.4, 2.4, '#e3bf6c', { seg: 12, top: '#f6e2a4' }); q.cyl(0, H + 6.8, 0, .12, 2.6, DARK, { seg: 6 });
      for (const s of [-1, 1]) line(q, [s * .55, 0, 4], [s * .55, H + .3, 3], .1, DARK, 5); for (let i = 1; i < 15; i++) q.box(0, i * .76, 4 - i * .069, 1.1, .1, .14, '#d49b62'); q.post(0, 3.8, .8); q.sign(0, H + .62, 3.14, 'CHÒI CANH', { w: 3.6, h: .95, bg: NAVY, fg: '#fff6e2', frame: '#d39a58' });
      tube(q, [[2.6, H + 2.9, 2.9], [2.6, H + 2.5, 2.9]], .05, ROPE, 4); q.cyl(2.6, H + 1.85, 2.9, .45, .65, GOLD, { seg: 9, r2: .2 }); dot(q, 2.6, H + 1.8, 2.9, .14, DARK);
    });
    p.part(-52.5, 12.6, 37.6, q => { q.cyl(0, -1.2, 0, .12, 1.3, DARK, { seg: 6 }); tube(q, [[0, .1, -.9], [0, .3, .4]], .26, '#5f6a86', 8); tube(q, [[0, .28, .3], [0, .5, 1.7]], .38, GOLD, 9); q.cyl(0, .5, 1.6, .5, .2, RED, { seg: 10, rx: PI / 2 }); coin(q, 0, .5, 1.83, .4, '#8fd9ff'); }, (g, t) => { g.rotation.y = sin(t * .5) * 1.1; });
    // cờ gắn lên cột (gió lay cả lá cờ, đặt cùng mảng tĩnh cho nhẹ)
    p.at(-52.5, 0, 35.5, .2, q => grid(q, (u, v) => [u * 3, 18.4 + v * 1.7 + sin(u * 3) * .15, sin(u * 5) * .25], 6, 2, RED, { ds: 1, tint: (u, v) => (v === .5 && u > .2 && u < .75 ? CREAM : RED) }));
    // ba tượng gỗ cười
    for (const [x, z, h, c, c2, r] of [[-28.6, 33.5, 5, '#c07f45', TEAL, -.35], [-32, 30.8, 4, '#a8703e', RED, -.1], [-25.8, 37.6, 4.2, '#b5794a', '#8c5fc9', -.7]]) p.at(x, 0, z, r, q => { q.cyl(0, 0, 0, 1.15, h, c, { seg: 10, r2: 1 }); q.cyl(0, h * .12, 0, 1.2, .3, c2, { seg: 10 }); q.cyl(0, h, 0, 1.3, .4, c2, { seg: 10 }); for (let i = 0; i < 5; i++) q.cone((i - 2) * .5, h + .35, 0, .3, 1.5 - abs(i - 2) * .35, [GOLD, RED, '#6fc25a'][i % 3], { seg: 5, rz: -(i - 2) * .22 }); for (const s of [-1, 1]) { q.ball(s * .45, h * .72, .95, .4, WHITE, { seg: 7, sz: .5 }); q.ball(s * .43, h * .72, 1.14, .2, INK, { seg: 7, sz: .5 }); q.box(s * .45, h * .72 + .42, 1.02, .8, .18, .26, DARK, { rz: -s * .18 }); q.ball(s * 1.2, h * .6, 0, .35, c2, { seg: 7, sz: .5 }); } q.ball(0, h * .6, 1.12, .34, '#e0a869', { seg: 7, sy: 1.3 }); tube(q, Array.from({ length: 5 }, (_, k) => k * 1.5).map(i => [(i - 3) * .24, h * .38 - cos((i - 3) * .45) * .22 + .1, 1.13 + cos((i - 3) * .3) * .05]), .17, '#7b3a2c', 4); for (const s of [-1, 0, 1]) q.box(s * .26, h * .33 + abs(s) * .05, 1.28, .2, .2, .08, WHITE); q.post(0, 0, 1.3); });
    // thuyền thúng úp, lưới, cua, xuồng
    p.at(-55, 0, 49.5, 0, q => { q.ball(0, .1, 0, 1.7, '#d9a35c', { seg: 12, sy: .62 }); q.cyl(0, .05, 0, 1.82, .28, WOOD2, { seg: 12 }); line(q, [-2.2, .2, 1], [2.2, 1.25, -.2], .09, DARK, 5); q.post(0, 0, 1.8); }); p.at(-30, 0, 59.3, .15, q => { thuyen(q, RED); q.post(-1, 0, 1.2); q.post(1, 0, 1.2); });
    for (const [x, z, s, r, cao] of [[-56.6, 41.8, 1.2, 3], [-45.8, 26.8, 1.05, 3.6], [-28.8, 27.6, 1.05, 4.4], [-50.5, 58.2, 1.25, 1.8], [-25, 52.6, 1.3, .6], [-55.6, 30, 1, 3.6]]) dua(p, x, z, s, r, { cao }); for (const [x, z] of [[-57, 46], [-45, 33.2], [-53, 55], [-26.6, 30.4]]) bui(p, x, z, 1); den(p, -44, 41, PI); den(p, -36.4, 33, 0); den(p, -25.8, 49.4, 0); thung(p, -47.4, 33, .9); thungGo(p, -48.6, 31.4, .9, 0, .4);
    for (const [x, z] of [[-43, 58.6], [-24, 47.8], [-34.6, 25.8]]) saoBien(p, x, z, .5, '#ff7aa2'); oc(p, -47.4, 59.2, .8); rock(p, -61.5, -.2, 62, 2.2, 1.8, 2, '#b3ab9d', { v: 1 }); rock(p, -18.6, -.3, 58, 1.8, 1.2, 1.6, '#a59d90', { v: 2 }); rock(p, -30, -.2, 65, 3, 1.5, 1.6, '#b3ab9d', { v: 0 });
    // rùa biển bò qua bãi
    p.part(-34, 0, 62.6, q => { q.ball(0, .5, 0, 1.05, '#5a9e63', { seg: 11, sy: .62, sz: 1.15, top: '#8fd07a' }); for (let i = 0; i < 6; i++) dot(q, cos(i * PI / 3) * .58, .92, sin(i * PI / 3) * .64, .3, '#3f7f55', { sy: .4, k: 0 }); dot(q, 0, 1.12, 0, .36, '#3f7f55', { sy: .4 }); q.ball(1.45, .62, 0, .42, '#a8d98a', { seg: 7 }); for (const s of [-1, 1]) { dot(q, 1.66, .78, s * .26, .1, INK); q.ball(.7, .22, s * 1.15, .55, '#a8d98a', { seg: 7, sy: .28, sz: .5, ry: -s * .7 }); q.ball(-.8, .2, s * .95, .4, '#a8d98a', { seg: 7, sy: .28, sz: .55, ry: s * .6 }); } }, (g, t) => { const u = sin(t * .16) * 4; g.position.x = -40 + u; g.rotation.y = lat(cos(t * .16)); g.position.z = 62.6; g.position.y = -.2 + sin(t * 1.3) * .07; g.rotation.z = sin(t * 3) * .05; });
  }
  const lat = c => (1 - max(-1, min(1, c * 5))) * PI / 2;              // quay đầu êm khi đổi chiều

  // ================= 1,2 ĐẢO CHÍNH PHÍA TÂY
  function daoTay(p) {
    bien(p, 1, 2); blob(p, 6, 36, 8, 4.4, GRASS, .066, 1); blob(p, -7, 41, 3.4, 5, GRASS2, .066, 5); blob(p, 5, 57.6, 7, 2.6, GRASS, .066, 2);
    cau(p, -17.2, 45, 14, PI / 2, { cao: 1.9, buoc: 2.8, day: 1, mau: ['#d8b07a', '#c89a62', '#e3c08c'] }); path(p, [[-9.6, 45], [-4, 44], [4, 43], [12, 41], [22, 38.4]], 4.6); path(p, [[22, 31], [22, 35], [22, 39]], 5, 0, 1);
    // rương khổng lồ và vàng
    p.at(-1.5, 0, 50.3, .12, q => {
      q.box(0, .3, 0, 7.4, 3.1, 4.4, '#a9662f'); for (let i = 0; i < 4; i++) q.box(0, .35 + i * .78, 0, 7.5, .66, 4.5, i % 2 ? '#bd7a3e' : '#b06f36'); for (const x of [-3.3, -1.2, 1.2, 3.3]) q.box(x, .28, 0, .5, 3.2, 4.66, GOLD); q.box(0, 3.1, 0, 7.8, .4, 4.8, GOLD); for (const s of [-1, 1]) for (const z of [-1.9, 1.9]) q.ball(s * 3.4, .25, z, .42, GOLD, { seg: 7 }); q.soft(0, 1.7, 2.45, 1.7, 1.8, .5, '#ffdc6b', { b: .2 }); q.cyl(0, 2.7, 2.6, .26, .2, INK, { seg: 9, rx: PI / 2 }); q.box(0, 2.05, 2.68, .16, .6, .1, INK);
      q.ball(0, 3.2, 0, 3.3, GOLD, { seg: 14, ry2: 1.3, sz: .6 }); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = Math.sqrt(i / 14) * 2.9; xu(q, cos(a) * r, 3.15 + 1.3 * Math.sqrt(max(0, 1 - (r / 3.3) ** 2)), sin(a) * r * .58, .4, { rx: rnd(i) - .5, rz: rnd(i, 2) - .5 }); } for (const [x, z, c, s] of [[-1.6, .9, '#ff5d7a', .55], [1.7, .8, '#4cc3e8', .6], [.3, 1.3, '#7ed957', .5], [2.5, -.1, '#b48cff', .5], [-2.6, .2, '#4cc3e8', .45]]) dot(q, x, 4.3, z, s, c, { k: 0, sy: 1.3 }); q.cyl(-.4, 4.3, .3, .75, .5, GOLD, { seg: 10, open: true }); for (let i = 0; i < 6; i++) q.cone(-.4 + cos(i * 1.047) * .7, 4.75, .3 + sin(i * 1.047) * .7, .2, .5, GOLD, { seg: 4 });
      for (let i = 0; i < 9; i++) xu(q, -4.6 + rnd(i, 1) * 9.4, .1, 2.8 + rnd(i, 5) * 1.6, .36); q.solid(0, 0, 7.6, 4.7);
    });
    p.part(-1.78, 3.5, 48.1, q => q.at(0, 0, 0, .12, k => { grid(k, (u, v) => { const a = u * PI; return [(v - .5) * 7.6, sin(a) * 2, 2.3 - cos(a) * 2.3]; }, 9, 1, '#b06f36', { ds: 1, tint: u => (Math.round(u * 9) % 2 ? '#bd7a3e' : '#a9662f') }); for (const x of [-3.3, -1.2, 1.2, 3.3]) grid(k, (u, v) => { const a = u * PI; return [x + (v - .5) * .5, sin(a) * 2.08, 2.3 - cos(a) * 2.38]; }, 9, 1, GOLD, { out: [x, 0, 2.3] }); for (const s of [-1, 1]) grid(k, (u, v) => { const a = u * PI; return [s * 3.8, sin(a) * 2 * v, 2.3 - cos(a) * 2.3 * v]; }, 8, 1, '#8f5528', { ds: 1 }); k.box(0, -.1, 4.55, 1.3, .9, .3, '#ffdc6b'); }), (g, t) => { g.rotation.x = -1.05 + sin(t * 1.1) * .16; });
    smooth([[20.6, 41.4], [17.6, 47], [11, 50.6], [5.4, 52.6], [2.4, 56]], 5).forEach((a, i, S) => { const b = S[min(S.length - 1, i + 1)], c = S[max(0, i - 1)]; quad(p, a[0], a[1], .95, .36, '#e8705e', .1, -Math.atan2(b[1] - c[1], b[0] - c[0])); });
    // dấu X, hố đào, xẻng
    blob(p, -1, 56.9, 3.5, 2.9, '#e9cd8e', .07, 3); for (const s of [-1, 1]) quad(p, -1, 56.9, 5.4, .95, RED, s > 0 ? .1 : .088, s * .72); p.at(3.6, 0, 55, -.4, q => { q.ball(0, 0, 0, 1.2, '#dcb878', { seg: 9, sy: .7 }); tilt(q, .1, .4, .1, .25, 0, -.3, k => { k.cyl(0, .3, 0, .1, 2.6, WOOD, { seg: 6 }); k.box(0, 2.9, 0, .9, .16, .16, RED); k.soft(0, -.5, 0, .85, 1.1, .16, '#8d93a6', { b: .07 }); }); q.post(0, 0, 1.1); });
    // góc nghỉ: hai cây dừa mắc võng, bếp trại, đàn
    dua(p, 1.6, 34.4, 1.15, 2.8, { nga: .8 }); dua(p, 9.2, 34.6, 1.15, .2, { nga: .8 }); p.post(5.4, 34.5, 1.5); p.at(12.6, 0, 37, 0, q => { for (let i = 0; i < 7; i++) rock(q, cos(i * .9) * 1, .1, sin(i * .9) * 1, .34, .3, .32, '#a9a39a', { v: i % 3 }); for (let i = 0; i < 3; i++) line(q, [cos(i * 2.1) * .8, .12, sin(i * 2.1) * .8], [-cos(i * 2.1) * .3, .6, -sin(i * 2.1) * .3], .15, DARK, 5); for (const [r, h, c] of [[.5, 1.3, '#ff9440'], [.3, .9, GOLD]]) q.cone(0, .3, r < .4 ? .2 : 0, r, h, c, { seg: 7 }); for (const s of [-1, 1]) line(q, [s * 1.2, 0, 0], [s * 1, 2.2, 0], .08, DARK, 5); line(q, [-1.1, 2.15, 0], [1.1, 2.15, 0], .07, DARK, 5); q.ball(0, 1.75, 0, .42, '#5f6a86', { seg: 9 }); q.post(0, 0, 1.25); });
    for (const [x, z, r] of [[15.2, 36, 1.2], [10.6, 39.4, .3]]) p.at(x, 0, z, r, q => { tube(q, [[-1, .38, 0], [1, .38, 0]], .38, WOOD2, 8); coin(q, 1.01, .38, 0, .37, '#ecc790', 9, { ry: PI / 2 }); coin(q, -1.01, .38, 0, .37, '#ecc790', 9, { ry: -PI / 2 }); q.post(-.5, 0, .5); q.post(.5, 0, .5); });
    p.part(5.4, 2.6, 34.5, q => { grid(q, (u, v) => { const x = (u - .5) * 6.6, w = .25 + sin(u * PI) * .85; return [x, -sin(u * PI) * 1.4 + (v - .5) ** 2 * 1.6 * sin(u * PI), (v - .5) * 2 * w]; }, 10, 4, '#8fd0c8', { ds: 1, tint: u => (Math.round(u * 10) % 2 ? RED : CREAM) }); q.ball(-.1, -.95, 0, .62, '#a8744a', { seg: 9, sy: .75, sz: .9, }); q.ball(.3, -.75, .06, .5, '#f0c8a0', { seg: 8, sy: .6, sz: .7 }); q.ball(1.35, -.45, 0, .56, '#a8744a', { seg: 10 }); q.ball(1.42, -.4, .32, .36, '#f0c8a0', { seg: 8, sz: .6 }); q.ball(1.6, -.05, -.02, .5, RED, { seg: 8, sy: .55 }); for (const s of [-1, 1]) q.ball(1.3 + s * .22, -.32, .56, .09, INK, { seg: 6, sy: .3 }); tube(q, [[-.6, -.8, .3], [-1.3, -.5, .4], [-1.7, -.2, .3]], .15, '#a8744a', 5); tube(q, [[.4, -.6, .5], [.9, -.35, .8], [1.2, -.75, .6]], .12, '#a8744a', 5); }, (g, t) => { g.rotation.x = sin(t * 1.25) * .24; });
    // chai thư khổng lồ
    p.at(-7.6, 0, 37.4, .5, q => { tilt(q, 0, .9, 0, 0, 0, .28, k => { tube(k, [[-2.2, 0, 0], [-2.1, 0, 0], [1, 0, 0], [1.7, 0, 0], [2.1, 0, 0], [3, 0, 0]], u => [.7, 1.05, 1.05, .8, .42, .42][Math.round(u * 5)], '#8fdcc6', 12, { tint: u => (u < .1 ? '#5fbfa4' : u > .9 ? '#5fbfa4' : '#a6e8d6') }); k.cyl(3, 0, 0, .4, .6, '#c98a4b', { rz: -PI / 2, seg: 9 }); k.soft(-.5, .55, .55, 1.9, .5, .85, '#fbedc6', { b: .1, rx: .7 }); k.box(-.5, .62, .8, .24, .5, .5, RED, { rx: .7 }); }); q.post(-.8, 0, 1.2); q.post(.9, 0, 1); q.post(2.6, 0, .6); });
    for (const [x, z, s, r, cao] of [[-9.4, 51, 1.2, 3], [-6.6, 56.6, 1.1, 2.4], [8.6, 58.6, 1.2, 1.6], [16.6, 32.6, 1.05, 4.4, 9]]) dua(p, x, z, s, r, { cao }); for (const [x, z] of [[-2, 34], [-9.6, 54.4], [12, 58.8], [12.8, 32.4]]) bui(p, x, z, .95); den(p, -9.2, 41, 0); den(p, 8, 45.4, 0); den(p, 18.6, 34, PI);
 saoBien(p, -10.6, 48.8, .5); saoBien(p, 10.6, 32, .55, '#ff7aa2'); oc(p, 6, 59.4, .8);
    // bè buồm chòng chành ngoài khơi
    p.part(2, .05, 23.8, q => { for (let i = 0; i < 6; i++) { tube(q, [[-2.4 - (i % 2) * .3, .2, -1.5 + i * .6], [2.4 + (i % 2) * .3, .2, -1.5 + i * .6]], .32, i % 2 ? '#c98d53' : '#b97d46', 6); } for (const x of [-1.5, 1.5]) q.box(x, .5, 0, .2, .1, 3.6, ROPE); q.cyl(0, .4, 0, .14, 4.8, DARK, { seg: 6 }); grid(q, (u, v) => [(u - .5) * 3.4, 1.7 + v * 2.8, .15 + sin(u * PI) * sin(v * PI) * .6], 6, 4, '#ffb45c', { ds: 1, tint: u => (Math.round(u * 6) % 2 ? '#ffb45c' : CREAM) }); q.box(0, 4.5, .1, 3.8, .16, .16, DARK); q.box(0, 1.6, .1, 3.8, .16, .16, DARK); thungGo(q, 1.5, -.6, .7, .5, .3); }, (g, t) => { g.position.set(2 + sin(t * .22) * 4, .05 + sin(t * 1.3) * .08, 23.6); g.rotation.z = sin(t * 1.1) * .06; g.rotation.x = sin(t * .9) * .05; g.rotation.y = .15 + sin(t * .3) * .2; });
    for (const [x, z, a, v] of [[-17, 63.5, 2.4, 1], [6, 65, 3, 2], [18, 65, 2, 0], [-19.6, 27, 1.8, 2]]) rock(p, x, -.3, z, a, a * .7, a * .8, '#b3ab9d', { v });
  }

  // ================= 2,2 HANG ĐẦU LÂU, THÁC
  const DOC = [[9.4, -3.4], [9.6, -1.2], [9.1, -.2], [6, .1], [5.6, .9], [5.1, 1.2], [2, 1.5], [.3, 1.9]];      // dòng thác: [cao, ra trước]
  function dauLau(q) {
    // khối đá sau đầu
    for (const [x, y, z, a, b, c, v] of [[-7.4, 1.6, -3.4, 4, 4.4, 4, 0], [7.4, 1.6, -3.4, 4, 5, 4, 1], [0, 3.4, -7.6, 6.6, 7, 4, 2], [-8.6, .6, 1.4, 2.3, 2, 2, 1], [8.8, .6, 1.2, 2.2, 2.2, 2, 2]]) rock(q, x, y, z, a, b, c, '#a89f92', { v, top: '#cfc7b4' });
    for (const [x, y, z, r] of [[-7.4, 5.4, -3.6, 3], [7.4, 6, -3.6, 3], [0, 9.6, -8.4, 3.6]]) q.ball(x, y, z, r, '#7fc862', { seg: 7, sy: .34, top: '#b2e283' });
    q.ball(0, 10.4, -1.2, 7, BONE, { seg: 14, sy: .9, sz: .94, top: '#fffbef' }); q.soft(0, .0, -.4, 10.4, 8, 10, BONE, { b: 2.2, top: '#f8f1df' }); for (const s of [-1, 1]) q.ball(s * 4.2, 6.7, 3.4, 2, BONE, { seg: 10, sy: .8 });
    // khăn đỏ chấm trắng
    const kh = (u, v, k = 1) => { const a = u * 2 * PI, th = v * (.37 - .03 * sin(a)) * PI, r = 7.22 * k; return [sin(th) * cos(a) * r, 10.4 + cos(th) * r * .9, -1.2 + sin(th) * sin(a) * r * .94]; }; grid(q, (u, v) => kh(u, v), 20, 4, RED, { out: [0, 8, -1.2], top: '#ff7a68', flat: false }); for (let i = 0; i < 7; i++) { const h = kh(-.06 + i / 9.5, i % 2 ? .46 : .8, 1.004); q.ball(h[0], h[1], h[2], .5, WHITE, { seg: 6, sy: .8 }); } tube(q, Array.from({ length: 16 }, (_, i) => kh(i / 15, 1, 1.01)), .28, '#c9443a', 3); q.ball(6.7, 11.6, -2, 1, RED, { seg: 7 }); for (const s of [0, 1]) tube(q, [[6.9, 11.6, -2], [8.4, 11 - s * .8, -2.4 - s], [9.4, 9.2 - s, -2.2 - s * 1.4]], u => .3 + u * .6, RED, 5, {});
    // mắt vui: một mắt mở, một mắt bịt; mũi, má
    q.ball(-2.5, 9.1, 4.35, 1.9, '#4a3a63', { seg: 11, sz: .5 }); q.ball(-2.5, 9.05, 4.95, 1.5, WHITE, { seg: 11, sz: .42, flat: 1 }); q.ball(-2.3, 9, 5.42, .82, INK, { seg: 10, sz: .4 }); q.ball(-1.95, 9.4, 5.72, .32, WHITE, { seg: 8, sz: .5, flat: 1 }); q.ball(-2.6, 8.6, 5.7, .16, WHITE, { seg: 7, sz: .5, flat: 1 });
    q.ball(2.6, 9.1, 4.65, 1.75, '#3f8fd8', { seg: 11, sz: .45 }); tube(q, [[3.9, 10, 4.4], [5.3, 11, 3], [6.2, 11.8, 1]], .17, '#3f8fd8', 4); q.sign(2.6, 8.25, 5.5, '⭐', { w: 1.7, h: 1.7, bg: 'none', board: false }); for (const s of [-1, 1]) tube(q, [[s * 1.5, 11.25, 5], [s * 2.6, 11.6, 4.85], [s * 3.7, 11.2, 4.3]], .16, '#b9a888', 4);
    for (const s of [-1, 1]) { q.ball(s * .45, 6.8, 5.15, .5, INK, { seg: 8, sy: 1.2, sz: .5, rz: s * .35 }); q.ball(s * 4.3, 6.9, 5.2, .8, PINK, { seg: 9, sz: .4 }); }
    // miệng cười là cửa hang
    const mieng = (r, z, c) => grid(q, (u, v) => { const a = PI + u * PI, x = cos(a) * 4 * r, y0 = 4.9 + (x / 4) ** 2 * .7, y = 4.9 + (x / 4) ** 2 * .7 + sin(a) * 4.6 * r; return [x, y0 + (max(.06, y) - y0) * v, z]; }, 14, 1, c, { out: [0, 3, -50] }); mieng(1.1, 4.66, '#d9ccb0'); mieng(1, 4.74, '#3a2450'); mieng(.74, 4.8, '#5a3570'); for (const [x, w] of [[-.62, 1.15], [.62, 1.15], [-2.5, .8], [2.5, .8]]) q.box(x, 4.95 + (x / 4) ** 2 * .7 - w * 1.05, 4.85, w, w * 1.1, .4, '#fffdf4'); q.ball(-1.3, .7, 5, 1.1, GOLD, { seg: 9, sy: .7, sz: .5 }); q.ball(1.2, .6, 5, 1, GOLD, { seg: 9, sy: .7, sz: .5 }); for (let i = 0; i < 4; i++) xu(q, -1.8 + i * 1.1, .9 + (i % 3) * .25, 5.4, .3, { rx: 1.2, rz: i }); dot(q, .1, 1.2, 5.4, .45, '#ff5d7a', { k: 0 }); dot(q, -1.8, 1.3, 5.4, .36, '#4cc3e8', { k: 0 });
    // lưỡi hồng làm thảm chào
    grid(q, (u, v) => [(v - .5) * 3.6 * (u < .8 ? 1 : Math.sqrt(max(0, 1 - ((u - .8) / .2) ** 2))), .096, 5 + u * 6], 8, 2, '#ff9fb2', { out: [0, -50, 8], tint: (u, v) => (v === .5 ? '#f57f98' : '#ffa9bb') });
    for (const s of [-1, 1]) { q.at(s * 4.8, 0, 6.6, 0, k => { k.cyl(0, 0, 0, .12, 2.4, DARK, { seg: 6 }); k.cyl(0, 2.3, 0, .32, .35, GOLD, { seg: 8, r2: .42 }); k.cone(0, 2.6, 0, .32, .85, '#ff9440', { seg: 7, top: '#ffe27a' }); k.post(0, 0, .3); }); }
    q.post(0, -.8, 6.4); q.post(-3.2, 2, 3.2); q.post(3.2, 2, 3.2); for (const [x, z, r] of [[-7.4, -3.4, 4], [7.4, -3.4, 4], [0, -7.6, 5.4], [-8.6, 1.4, 2.2], [8.8, 1.2, 2.2]]) q.post(x, z, r);
  }
  function daoDong(p) {
    bien(p, 2, 2); blob(p, 37, 36, 5, 4, GRASS, .066, 2); blob(p, 57, 45, 4.4, 6, GRASS, .066, 3); blob(p, 30.5, 34, 3, 3.6, GRASS2, .066, 5);
    path(p, [[22, 38.4], [30, 40], [38, 43], [42.4, 44.4]], 4.8, 0, 1); path(p, [[33, 41], [34, 46], [34.6, 50]], 4, 0, 1);
    p.at(50, 0, 37, -.78, dauLau); p.solid(50.4, 36.4, 9, 9); p.solid(59, 53, 6.2, 6.2); p.post(60.4, 45, 2.6); p.at(37.4, 0, 38.2, -.5, q => bien2(q, 'HANG CƯỜI', '#8c5fc9', 3.8));
    // vách đá và thác
    for (const [x, y, z, a, b, c, v] of [[59, 2.6, 53, 4, 7, 5, 0], [56.6, 1.6, 57.6, 3.6, 5, 3.2, 1], [57.4, 1.4, 48.4, 3, 5, 2.8, 2], [61.6, 3, 57.6, 3, 5.4, 3.4, 1], [61.6, 2, 48.6, 3, 5, 3.4, 0], [53.4, .4, 58.4, 1.8, 1.8, 1.6, 2], [54, .4, 48.2, 1.6, 1.7, 1.4, 0]]) rock(p, x, y, z, a, b, c, '#a89f92', { v, top: '#d3cbb8' }); for (const [x, y, z, r] of [[59.4, 8.7, 52.6, 3.4], [56.8, 5.8, 57.8, 2.5], [61.6, 7.4, 58, 2.4], [61.4, 6, 48.4, 2.5]]) p.ball(x, y, z, r, '#7fc862', { seg: 7, sy: .32, top: '#b2e283' }); dua(p, 60.6, 54.6, .9, 5.4, { y: 9 }); bui2(p, 60, 9.4, 50.6);
    for (const [x, z, r] of [[59, 53, 4.4], [56.6, 57.6, 3.2], [57.4, 48.4, 2.8], [61.6, 57.6, 3], [53.4, 58.4, 1.5], [54, 48.2, 1.4]]) p.post(x, z, r);
    blob(p, 49.6, 53.2, 4.9, 4.3, '#cdbf9f', .09, 2); blob(p, 49.8, 53.2, 4.1, 3.6, '#5fd0e6', .102, 2); blob(p, 50.4, 53.2, 2.8, 2.4, '#8fe6ee', .112, 4); p.post(49.8, 53.2, 4.6); for (let i = 0; i < 9; i++) { const a = .9 + i * .56; rock(p, 49.7 + cos(a) * 4.6, .1, 53.2 + sin(a) * 4, .6 + rnd(i) * .3, .5, .55, i % 2 ? '#bdb5a6' : '#a89f92', { v: i % 3 }); } for (const [x, z] of [[47.6, 51.4], [48.2, 55.6]]) { p.cyl(x, .08, z, .6, .06, '#6fc25a', { seg: 9 }); dot(p, x, .3, z, .24, '#ff9ec4'); }
    p.part(55.4, 0, 53, q => q.at(0, 0, 0, -PI / 2, k => grid(k, (u, v) => { const m = u * (DOC.length - 1), i = min(DOC.length - 2, Math.floor(m)), f = m - i, w = 3 + (1 - DOC[i][0] / 9.6) * 1.2; return [(v - .5) * w, DOC[i][0] + (DOC[i + 1][0] - DOC[i][0]) * f, DOC[i][1] + (DOC[i + 1][1] - DOC[i][1]) * f + .35 - (v - .5) ** 2 * .9 + .2]; }, 21, 6, WHITE, { out: [0, 4, -20] })), (g, t) => { const c = g.children[0].geometry.attributes.color; for (let i = 0; i < c.count; i++) { const r = ((i / 7) | 0) * 1.33, k = i % 7, a = sin(r * .7 - t * 6.5 + k * 2.2) * .5 + sin(r * .33 - t * 4 + k * 4.1) * .5, m = max(0, min(1, max(0, a) + (r > 23 ? .5 : 0) + (r > 10 && r < 14 ? .3 : 0) + (k % 4 === 1 ? .15 : 0))); c.setXYZ(i, .14 + .82 * m, .58 + .4 * m, .88 + .12 * m); } c.needsUpdate = true; }); for (let i = 0; i < 4; i++) p.ball(53 - rnd(i) * .6, .25, 51.4 + i * .8, .45 + (i % 3) * .08, WHITE, { seg: 7, sy: .7 });
    // lâu đài cát, xô xẻng, vỏ sò ngọc, ống nhòm
    p.at(35.4, 0, 55.4, .15, q => { lauDai(q, .95); q.solid(0, -.1, 4.6, 3.6); q.cyl(3.4, 0, 1.4, .4, .7, '#4cc3e8', { seg: 9, r2: .52 }); q.post(3.4, 1.4, .5); }); p.at(34, 0, 32, -.2, q => { for (const [rx, y] of [[0, .1], [-1.05, .5]]) tilt(q, 0, y, rx ? -.9 : 0, rx, 0, 0, k => grid(k, (u, v) => { const a = u * PI, r = v * 2.1 * (1 + .05 * cos(u * 14 * PI)); return [cos(a) * r, .1 + Math.pow(v, 2) * .55 + (Math.round(u * 14) % 2) * .12 * v, sin(a) * r * .95]; }, 14, 2, '#ffb7c8', { ds: 1, tint: (u, v) => (v > .9 ? '#fff0f3' : Math.round(u * 14) % 2 ? '#ff9db4' : '#ffc4d2') })); q.ball(0, .75, .75, .58, '#fffdf8', { seg: 12 }); dot(q, .18, 1, 1.2, .1, WHITE); q.post(0, .6, 1.8); });
    for (const [x, z, s, r, cao] of [[30.4, 59, 1.15, 1.8], [42.4, 58.4, 1.2, 1.4, 9], [28.8, 32.4, 1, .5, 9]]) dua(p, x, z, s, r, { cao }); saoBien(p, 30.6, 54, .55);
    for (const [x, z, a, v] of [[31, 65, 2.4, 0], [46, 65.4, 3, 1], [63.6, 63.6, 3, 2], [65, 40, 2, 0], [64.6, 28, 2.6, 1]]) rock(p, x, -.3, z, a, a * .8, a * .8, '#b3ab9d', { v });
    p.part(50.7, 16.6, 36, q => q.at(0, 0, 0, -.6, k => ket(k, '#3fb86a', GOLD), 1.25), (g, t) => { g.rotation.y = sin(t * .6) * .8; g.position.y = 16.55 + abs(sin(t * 3)) * .14; });
    p.part(36, 0, 51.6, q => { cua(q); q.at(-2.6, 0, .3, 0, k => cua(k, '#ff9440', 1), .6); }, (g, t) => { g.position.set(35.6 + sin(t * .55) * 2, abs(sin(t * 7)) * .06, 51.6); g.rotation.z = sin(t * 7) * .04; });
  }
  function bui2(p, x, y, z) { for (const [a, b, r] of [[0, 0, .9], [.8, .3, .6]]) dot(p, x + a, y, z + b, r, '#58b957', { top: '#a8e07a' }); }

  C.vung({ id: 'dao', ground: SAND, manh: [[0, 0, xom], [1, 0, boBac], [2, 0, conTau], [0, 1, boTay], [1, 1, ngaRe], [2, 1, sanDong], [0, 2, daoChoi], [1, 2, daoTay], [2, 2, daoDong]].map(([i, j, f]) => [i, j, p => f(nhe(p))]) });
})();


// ===== Vùng ngoài phố: Thung Lũng Khủng Long (đông). Mọi con vật, công trình tự thiết kế; khủng long hiền, thấp thoáng cười, không gây sợ =====
// Mặt bằng (toạ độ tính từ TÂM vùng, x -66..66, z -126..126). Đường vành đai x -7..7 chạy dọc giữa vùng; đường nối z -78..-66 và 66..78 vào từ phía tây.
//            i=0 (x -66..-22, sát phố)           i=1 (hai bên đường)                    i=2 (x 22..66, mép ngoài)
//   j=0      rừng dương xỉ, bạn Vây Lưng         cúc đá khổng lồ | khúc cây rỗng        vách đá chim bay (cao 24)
//   j=1      CỔNG ĐÁ vào thung lũng, bạn Giáp    trạm xe buýt lưng gai | biển chỉ đường NÚI LỬA phun bong bóng (cao 27), vũng bùn ục ục
//   j=2      xương hoá thạch làm cầu trượt       bạn Mào Dài và con | bản đồ, ghế       ổ trứng khổng lồ
//   j=3      hồ của bạn Cổ Cong, cầu gỗ          vòng đá đón nắng | quầy vỏ trứng       BẠN CỔ DÀI KHỔNG LỒ gặm lá (cao 27)
//   j=4      cổng xương sườn, suối, đá nhảy      suối chui qua đường | hoa khổng lồ     thác nước, cầu xương
//   j=5      gia đình Ba Sừng, vườn mộc lan      bia đá bọ ba thuỳ | nấm, ốc cúc đá     suối nước nóng, bạn Tay Ngắn tắm, mạch nước phun
// Lối đi: đường mòn đông x ≈ 26 và đường mòn tây x ≈ -26 chạy suốt bắc nam, nối nhau qua sân đón (22, 0) bằng vạch dấu chân; nhánh rẽ vào từng điểm.
// Chỗ trống phẳng 18 x 12 để đặt nhiệm vụ (tâm): (-40,-108) rừng dương xỉ · (38,-92) chân vách đá · (-42,-9) bãi khai quật · (50,-7) cạnh ổ trứng · (-52,54) bờ suối · (-37,115) đồng Ba Sừng · (39,93) cạnh suối nước nóng
(function () {
  const C = window.G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const INK = '#2b2140', CREAM = '#fff6e2', BONE = '#fdf1d6', BONE2 = '#e8d3a6', WOOD = '#b27a48', WOOD2 = '#8a5a34', STONE = '#b9b1a6', STONE2 = '#9a9290', SAND = '#efd9a4', CORAL = '#ff7a6b', SUN = '#ffcb45', PINK = '#ff9ec4', LILAC = '#a98be8', LEAF = '#3f9d5a', TIP = '#97d968';
  const R = (i, k = 1) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };        // số ngẫu nhiên cố định
  const cc = {}, col = c => cc[c] || (cc[c] = new window.THREE.Color(c)), geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const _c = () => new window.THREE.Color(), mix = (a, b, t) => _c().copy(col(a)).lerp(col(b), clamp(t, 0, 1));

  // ---------- lưới tự do: V đỉnh [x,y,z], K màu, I tam giác; phẳng từng mặt (flat) hoặc mượt; N cho sẵn thì dùng
  function luoi(p, V, K, I, o = {}) {
    const T = p.T; let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V.flat(), 3)); g.setAttribute('color', new T.Float32BufferAttribute(K.flatMap(c => [c.r, c.g, c.b]), 3)); if (o.N) g.setAttribute('normal', new T.Float32BufferAttribute(o.N.flat(), 3)); g.setIndex(I);
    if (o.flat) g = g.toNonIndexed(); if (!o.N) g.computeVertexNormals();
    const P = g.attributes.position, N = g.attributes.normal, Q = g.attributes.color, v = new T.Vector3(), nm = new T.Matrix3().getNormalMatrix(p.M), b = p.P.length / 3;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(p.M); p.P.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); p.N.push(v.x, v.y, v.z); p.K.push(Q.getX(i), Q.getY(i), Q.getZ(i)); }
    if (g.index) for (let i = 0; i < g.index.count; i++) p.I.push(b + g.index.getX(i)); else for (let i = 0; i < P.count; i++) p.I.push(b + i);
  }
  // điểm trên đường cong trơn qua mọi mốc
  const cr = (L, u) => { const n = L.length - 1, f = clamp(u, 0, .99999) * n, i = f | 0, t = f - i, g = k => L[clamp(k, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)); };
  // (o.dung: lưng luôn ngửa lên trời, dùng cho cổ đổi hướng)
  // ống uốn theo đường cong, mốc [x, y, z, bán kính ngang, bán kính đứng?]: thân, cổ, đuôi, xương, thân cây. Trả về hàm tìm điểm trên mặt ống (u dọc, a quanh: 0 bên phải, PI/2 trên lưng)
  function ong(p, L, o = {}) {
    const T = p.T, n = o.n || 12, s = o.seg || 8, A = L.map(q => [q[0], q[1], q[2], q[3], q[4] == null ? q[3] : q[4]]), S = [], V = [], K = [], I = [], up = new T.Vector3(0, 1, 0); let side = null;
    for (let i = 0; i <= n; i++) {
      const u = i / n, q = cr(A, u), a = cr(A, u - .02), b = cr(A, u + .02), t = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      if (!side || o.dung) { side = new T.Vector3().crossVectors(Math.abs(t.y) > .92 && !o.dung ? new T.Vector3(0, 0, 1) : up, t).normalize(); } else side = side.clone().addScaledVector(t, -side.dot(t)).normalize();
      S.push({ q, side, nor: new T.Vector3().crossVectors(t, side) });
    }
    const c0 = o.c || '#ffffff', b0 = o.bung; let i = 0;
    for (const { q, side, nor } of S) {
      const u = i++ / n, rx = Math.max(.005, q[3]), ry = Math.max(.005, q[4]);
      for (let k = 0; k < s; k++) {
        const a = k / s * 2 * PI, cx = cos(a), sy = sin(a), x = q[0] + side.x * cx * rx + nor.x * sy * ry, y = q[1] + side.y * cx * rx + nor.y * sy * ry, z = q[2] + side.z * cx * rx + nor.z * sy * ry; V.push([x, y, z]);
        let c = b0 ? mix(c0, b0, sm(.05, -.8, sy)) : _c().copy(col(c0)); if (o.lung) c.lerp(col(o.lung), sm(.35, .95, sy) * .75); if (o.mau) c = o.mau(c, u, a, x, y, z) || c; const d = .88 + .12 * (sy * .5 + .5); c.multiplyScalar(d); K.push(c);
      }
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < s; k++) { const a = i * s + k, b = i * s + (k + 1) % s; I.push(a, b, a + s, b, b + s, a + s); }
    luoi(p, V, K, I, { flat: o.flat });
    return (u, a) => { const f = clamp(u, 0, 1) * n, i = Math.min(n - 1, f | 0), t = f - i, g = e => { const { q, side, nor } = S[e], cx = cos(a) * q[3], sy = sin(a) * q[4]; return [q[0] + side.x * cx + nor.x * sy, q[1] + side.y * cx + nor.y * sy, q[2] + side.z * cx + nor.z * sy]; }, A = g(i), B = g(i + 1); return A.map((v, j) => v + (B[j] - v) * t); };
  }
  // dải nằm trên đất (lối mòn, suối): mốc [x, z, nửa rộng], màu mép và màu lòng
  function dai(p, L, y, mep, long, n = 14, k = .78) {
    const V = [], K = [], I = [], N = []; for (let i = 0; i <= n; i++) { const u = i / n, q = cr(L, u), a = cr(L, u - .03), b = cr(L, u + .03), d = hyp(b[0] - a[0], b[1] - a[1]) || 1, sx = -(b[1] - a[1]) / d, sz = (b[0] - a[0]) / d, w = q[2] * (1 + (i % n ? (R(i, L[0][0]) - .5) * .12 : 0)); const pha = c => (Array.isArray(c) ? mix(c[0], c[1], sm(c[2] || .4, c[3] || .6, u)) : col(c)); for (const [f, c] of [[-1, mep], [-k, long], [k, long], [1, mep]]) { V.push([q[0] + sx * w * f, y, q[1] + sz * w * f]); K.push(pha(c)); N.push([0, 1, 0]); } if (i < n) for (let j = 0; j < 3; j++) { const e = i * 4 + j; I.push(e, e + 4, e + 1, e + 1, e + 4, e + 5); } }
    luoi(p, V, K, up(V, I), { N });
  }
  const up = (V, I) => { for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [V[I[i]], V[I[i + 1]], V[I[i + 2]]]; if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; } } return I; };
  const CUOI = [[-56.4, -101], [-40.4, -58.4], [47.4, -101.4], [36.2, -20.4], [62, 8.8], [-42, 55], [39, 69], [-36.4, 112], [-45, 101], [-14.4, 109.6], [41, 107]];      // các khoảng đất tròn cuối đường
  const mon = (p, L, n, y) => { const e = L[L.length - 1]; let mep = '#d9c184', m = n || 14; if (CUOI.some(q => hyp(q[0] - e[0], q[1] - e[1]) < 2.2)) { let l = 0; for (let i = 1; i < L.length; i++) l += hyp(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); mep = [mep, '#f0dfae', 1 - 3.8 / l, 1 - 2 / l]; m = Math.max(m, Math.ceil(l / 2.3)); } dai(p, L, y || (L[0][2] < 2.25 ? .022 : .03) + (Math.floor((L[1][1] + 126) / 42) % 2 ? .003 : 0), mep, '#f0dfae', m); };           // nhánh hẹp nằm dưới đường chính nên chỗ nối liền mạch
  const nut = (p, x, z, r = 3.2) => vat(p, x, z, r, r * .9, [[1, '#d9c184'], [.8, '#f0dfae']], .0193, 14, x);                            // cuối đường: khoảng đất tròn để đứng ngắm
  // một phần tư sân đón, viền đá và mảnh khảm
  const san = (p, k) => { const V = [], K = [], I = [], N = [], n = 9; [[15.2, '#c9b184'], [14.4, '#dccaa0'], [14.1, '#f1e4c6'], [6.2, '#f6ecd4'], [6, '#ecd6a4'], [5.2, '#ecd6a4'], [5, '#f8f0dc'], [.01, '#f8f0dc']].forEach(([r, c], j) => { for (let i = 0; i <= n; i++) { const a = (k + i / n) * PI / 2; V.push([24 + cos(a) * r, .038, sin(a) * r]); K.push(col(c)); N.push([0, 1, 0]); if (i < n && j < 7) { const e = j * (n + 1) + i; I.push(e, e + 1, e + n + 1, e + 1, e + n + 2, e + n + 1); } } }); luoi(p, V, K, up(V, I), { N }); for (let i = 0; i < 4; i++) { const a = (k + (i + .5) / 4) * PI / 2; dau(p, 24 + cos(a) * 10.2, sin(a) * 10.2, -a, .95, '#e3cc98', .046); } };
  // mảng đất méo tự nhiên, vòng màu từ ngoài vào trong [[tỉ lệ, màu], …]
  function vat(p, x, z, rx, rz, W, y = .015, n = 20, sd = 1) {
    const V = [], K = [], I = [], N = [], m = W.length; W.forEach(([f, c]) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, r = f * (1 + .1 * sin(a * 3 + sd) + .06 * sin(a * 5 + sd * 2)); V.push([x + cos(a) * rx * r, y, z + sin(a) * rz * r]); K.push(col(c)); N.push([0, 1, 0]); } });
    V.push([x, y, z]); K.push(col(W[m - 1][1])); N.push([0, 1, 0]);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; if (j === m - 1) I.push(a, b, m * n); else I.push(a, b, a + n, b, b + n, a + n); }
    luoi(p, V, K, up(V, I), { N });
  }
  const co = (p, x, z, r, sd = 1, c = '#a5cb66') => vat(p, x, z, r, r * .8, [[1, c], [.6, c]], .012, 12, sd);
  // núi, cột đá xoay tròn, gồ ghề: mặt cắt [bán kính, cao]
  function nui(p, x, z, L, s, o = {}) {
    const V = [], K = [], I = [], sd = o.sd || 1, rr = o.rr || ((a, y, r) => r * (1 + (o.go == null ? .13 : o.go) * (sin(a * 3 + sd) * .5 + sin(a * 5 + sd * 2.3 + y * .4) * .4 + (R(Math.round(a * 9), sd + Math.round(y * 3)) - .5) * .7)));
    L.forEach(([r, y, c], j) => { for (let i = 0; i < s; i++) { const a = i / s * 2 * PI + (j % 2) * PI / s, k = rr(a, y, r); V.push([x + cos(a) * k * (o.kx || 1), y, z + sin(a) * k * (o.kz || 1)]); const e = _c().copy(col(c || STONE)); e.multiplyScalar(.9 + R(i * 3 + j, sd) * .16); K.push(e); } });
    for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < s; i++) { const a = j * s + i, b = j * s + (i + 1) % s, d = a + s, e = b + s; if (j % 2) I.push(a, d, e, a, e, b); else I.push(a, d, b, b, d, e); }
    luoi(p, V, K, I, { flat: o.flat !== false });
  }

  // ---------- đồ nhỏ dùng nhiều
  const dot = k => mem('dot' + k, T => new T.OctahedronGeometry(1, k));
  const hat = (p, x, y, z, r, c, o = {}) => p.raw(dot(o.k == null ? (r < .17 && c !== INK ? 0 : 1) : o.k), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const flat = (p, x, z, rx, rz, c, y, n = 12, ry = 0) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, rx, 1, rz, c, { flat: 1, ry });
  const daG = (d, i) => mem(`da${d}_${i}`, T => { const g = new T.IcosahedronGeometry(1, d), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k), f = 1 + (R(Math.round(x * 50) + Math.round(y * 50) * 3 + Math.round(z * 50) * 7, i + 1) - .5) * .42; P.setXYZ(k, x * f, y * f, z * f); } g.computeVertexNormals(); return g; });
  const da = (p, x, z, r, c = STONE, o = {}) => { p.raw(daG(r > 1.2 || o.min ? 1 : 0, Math.abs(Math.round(x * 3 + z)) % 4), x, (o.y || 0) + r * .32 * (o.sy || 1), z, r * (o.sx || 1), r * .85 * (o.sy || 1), r * (o.sz || 1), c, { ry: x + z, top: o.top || '#d8d2c6' }); if (o.solid !== false && r > .5) chan(p, x, z, r * .92 * Math.max(o.sx || 1, o.sz || 1), r * 1.2 * (o.sy || 1)); };
  const chan = (p, x, z, r, h = 9) => { p.post(x, z, r); p.solids[p.solids.length - 1].h = h; };
  const hop = (p, x, z, w, d, h = 9) => { p.solid(x, z, w, d); p.solids[p.solids.length - 1].h = h; };
  // tàu lá: lá chét hai bên một sống lá cong; vẽ hai mặt, pháp tuyến ngửa lên nên luôn sáng
  function tau(p, x, y, z, a, L, len, ro, n, w, c1, c2) {
    const V = [], K = [], I = [], N = [], ca = cos(a), sa = sin(a), P = u => { const d = L * u * (1 - .12 * u); return [x + ca * d, y + len * u - ro * u * u, z + sa * d]; };
    for (let i = 0; i < n; i++) { const u = (i + .5) / n, h = .56 / n, A = P(Math.max(0, u - h)), B = P(Math.min(1, u + h)), M = P(u), l = w * Math.pow(sin(PI * (.16 + .8 * u)), .8), c = mix(c1, c2, u * .8 + .1); for (const s of [-1, 1]) { const b = V.length, f = l * .45; V.push(A, B, [M[0] - sa * l * s + ca * f, M[1] - l * .28, M[2] + ca * l * s + sa * f]); K.push(c.clone().multiplyScalar(.82), c, c.clone().lerp(col(c2), .5)); for (let k = 0; k < 3; k++) N.push([ca * .25 - sa * s * .25, .94, sa * .25 + ca * s * .25]); I.push(b, b + 1, b + 2, b, b + 2, b + 1); } }
    luoi(p, V, K, I, { N });
  }
  const tan = (p, x, y, z, m, L, len, ro, n, w, c1 = LEAF, c2 = TIP, sd = 0) => { for (let i = 0; i < m; i++) { const f = .86 + R(i, sd + x) * .28; tau(p, x, y, z, i / m * 2 * PI + sd + R(i, x) * .3, L * f, len * f, ro * (.9 + R(i, z) * .25), n, w, c1, c2); } };
  const duongxi = (p, x, z, h = 6, o = {}) => {                             // cây dương xỉ khổng lồ
    const dx = (R(x, z) - .5) * h * .22, dz = (R(z, x) - .5) * h * .18, s = h / 6; ong(p, [[x, 0, z, .62 * s], [x + dx * .2, h * .3, z + dz * .2, .4 * s], [x + dx * .6, h * .7, z + dz * .6, .34 * s], [x + dx, h, z + dz, .42 * s]], { n: 6, seg: 6, c: '#8b6240', mau: (c, u) => c.multiplyScalar((Math.round(u * 6) % 2) ? .82 : 1.08) });
    tan(p, x + dx, h - .1, z + dz, o.m || 8, 4.3 * s, 2 * s, 3.6 * s, o.n || 8, 1.02 * s, o.c1, o.c2, R(x, 3) * 6); tan(p, x + dx, h, z + dz, 3, 1.9 * s, 2.6 * s, 1.3 * s, 4, .62 * s, '#69bd58', '#c8ee86', R(z, 4) * 6); chan(p, x, z, .62 * s);
  };
  const buixi = (p, x, z, s = 1, c1 = LEAF, c2 = TIP) => tan(p, x, .05, z, 6, 1.8 * s, 1.75 * s, 1.55 * s, 5, .56 * s, c1, c2, R(x, z) * 6);
  const vantue = (p, x, z, s = 1) => { nui(p, x, z, [[.75 * s, 0, '#8d6742'], [.98 * s, .5 * s, '#a87c50'], [.95 * s, 1.1 * s, '#8d6742'], [.62 * s, 1.7 * s, '#a87c50'], [0, 1.8 * s, '#8d6742']], 7, { go: .08 }); tan(p, x, 1.6 * s, z, 8, 2.7 * s, 1.9 * s, 1.7 * s, 6, .5 * s, '#2f8f6a', '#7fd08a', R(x, z) * 5); hat(p, x, 2.1 * s, z, .42 * s, '#ffb04d', { sy: 1.7 }); chan(p, x, z, .95 * s, 3 * s); };
  const duoingua = (p, x, z, h = 6) => { const n = Math.round(h / 1.15), r = .13 + h * .022; for (let i = 0; i < n; i++) { const y = i * h / n, k = r * (1 - i / n * .55); p.cyl(x, y, z, k, h / n, i % 2 ? '#5fb06a' : '#4a9a62', { r2: k * .88, seg: 6, open: true }); p.cyl(x, y + h / n * .86, z, k * .9, h / n * .5, '#7fce72', { r2: k * 3.4 * (1 - i / n * .5), seg: 7, open: true }); p.cyl(x, y + h / n * .86 + .03, z, k * 3.3 * (1 - i / n * .5), h / n * .5, '#5aa95f', { r2: k * .8, seg: 7, open: true }); } hat(p, x, h + .2, z, r * 1.5, '#e8b05a', { sy: 1.9 }); chan(p, x, z, r + .15); };
  const thongco = (p, x, z, h = 15, c = '#3b8c58') => {                      // thông cổ tán ô
    const k = (R(x, z) - .5) * 1.6; ong(p, [[x, 0, z, h * .06], [x + k * .2, h * .2, z, h * .036], [x + k * .7, h * .6, z, h * .028], [x + k, h * .93, z, h * .018]], { n: 6, seg: 6, c: '#94694a' });
    for (let i = 0; i < 6; i++) { const a = i * 2.4 + x, t = i / 6, d = h * .2 * (1 - t * .75), y = h * (.72 + t * .27); p.ball(x + k + cos(a) * d, y, z + sin(a) * d, h * (.165 - t * .05), c, { seg: 7, sy: .4, top: t > .5 ? '#8fd070' : '#69b565' }); if (i < 4) p.at(x + k, h * .66, z, -a, q => q.box(d * .45, 0, 0, d * 1.05, h * .016, h * .016, '#94694a', { rz: .5 })); } chan(p, x, z, h * .055);
  };
  const hoa = (p, x, z, n = 6, w = 3) => { const c = ['#ff8fb0', '#ffd23f', '#ffffff', '#b99bf5', '#ff9f5a']; for (let i = 0; i < n; i++) { const a = x + (R(i, x) - .5) * w, b = z + (R(i, z + 2) - .5) * w * .7, h = .4 + R(i, 5) * .3; p.cyl(a, 0, b, .04, h, '#57a552', { seg: 3, open: true }); hat(p, a, h, b, .2, c[(i + Math.abs(Math.round(x))) % 5], { k: 0, sy: .5 }); hat(p, a, h + .08, b, .09, '#ffb800', { k: 0 }); } };
  const coLau = (p, x, z, n = 5, h = 1) => { for (let i = 0; i < n; i++) tau(p, x + (R(i, x) - .5) * 1.1, 0, z + (R(i, z) - .5) * .9, R(i, 9) * 6.3, .5 * h, 1.4 * h, .3 * h, 2, .1, '#6fae4e', '#c3e27a'); };
  const laurong = (p, x, z, n = 4, h = 1.8) => { for (let i = 0; i < n; i++) { const a = x + (R(i, x + 1) - .5) * 1.4, b = z + (R(i, z + 1) - .5) * 1.2, k = h * (.75 + R(i, 7) * .5); p.cyl(a, 0, b, .06, k, '#5aa552', { seg: 4, open: true }); p.cyl(a, k - .1, b, .13, .55, '#9a5f38', { seg: 6 }); } };
  // đèn ngọn dương xỉ cuộn, treo quả trứng sáng
  const den = (p, x, z, ry = 0) => p.at(x, 0, z, ry, q => { ong(q, [[0, 0, 0, .24], [0, 1.5, 0, .15], [0, 3.1, .05, .13], [0, 4, .5, .12], [0, 4.1, 1.15, .11], [0, 3.6, 1.45, .1], [0, 3.2, 1.15, .08], [0, 3.4, .85, .06]], { n: 11, seg: 4, c: '#5d8f4c', lung: '#8fc865' }); hat(q, 0, 2.72, 1.18, .34, '#fff3b0', { sy: 1.3 }); q.cyl(0, 3.05, 1.18, .2, .14, '#c98a4b', { seg: 6, r2: .1 }); q.mark('lamp', 0, 2.75, 1.18); q.post(0, 0, .3); q.solids[q.solids.length - 1].h = 4; });
  const ghe = (p, x, z, ry) => p.at(x, 0, z, ry, q => { q.soft(0, .5, 0, 2.8, .28, .85, '#c9935c', { b: .12 }); for (const s of [-1, 1]) q.raw(daG(0, 1), s * .95, .25, 0, .42, .4, .42, STONE); hop(q, 0, 0, 2.8, .9, 1); });
  const dau = (p, x, z, ry, s = 1, c = '#cdb377', y = .045) => { const f = (a, b, rx, rz, t = 0) => flat(p, x + cos(ry) * a * s + sin(ry) * b * s, z - sin(ry) * a * s + cos(ry) * b * s, rx * s, rz * s, c, y, 6, ry + t); f(0, -.1, .42, .5); f(0, .72, .17, .36); f(-.42, .56, .16, .33, -.5); f(.42, .56, .16, .33, .5); };   // dấu chân ba ngón
  const buoc = (p, L, n, s, c, y) => { for (let i = 0; i < n; i++) { const u = (i + .5) / n, q = cr(L, u), a = cr(L, u - .02), b = cr(L, u + .02), ry = Math.atan2(b[0] - a[0], b[1] - a[1]), k = (i % 2 ? 1 : -1) * .55 * s; dau(p, q[0] + cos(ry) * k, q[1] - sin(ry) * k, ry, s, c, y); } };
  const trung = (p, x, y, z, r, c, d, o = {}) => { p.at(x, y, z, o.ry || 0, q => { q.ball(0, r * 1.22, 0, r, c, { seg: o.seg || 12, sy: 1.3, rz: o.rz || 0 }); for (let i = 0; i < (o.n || 7); i++) { const a = i * 2.4 + x, h = -.55 + (i * .37 % 1) * 1.35, k = Math.sqrt(1 - h * h * .92) * .97; q.at(0, 0, 0, PI / 2 - a, e => hat(e, 0, r * 1.22 + h * r * 1.26, k * r, r * (.13 + (i % 3) * .045), d, { sz: .3 })); } }); };
  const but = (p, x, y, z, w, h, t, ry, o = {}) => { if (y < 1.5) for (const k of [-.36, 0, .36]) chan(p, x + cos(ry) * k * w, z - sin(ry) * k * w, .28, 2); return p.sign(x, y, z, t, { w, h, ry, bg: '#fff3d6', fg: '#6a4326', frame: WOOD2, ...o }); };         // biển thấp cắm trên đất thì đi vòng qua, không đi xuyên

  // ---------- khủng long: vẽ mặt nhìn về +z rồi p.at xoay
  const mat = (p, x, y, z, r, yaw, lid) => p.at(x, y, z, yaw, q => { hat(q, 0, 0, 0, r, '#ffffff', { k: r > .22 ? 2 : 1, sz: .72 }); hat(q, 0, r * .02, r * .5, r * .66, INK, { sz: .45, sy: 1.1 }); hat(q, r * .24, r * .32, r * .78, r * .22, '#ffffff', { k: 0 }); if (lid) hat(q, 0, r * .3, -.06 * r, r * 1.12, lid, { k: 1, sy: .82, sz: .72 }); });
  const cuoi = (p, S, u0, a0, a1, r, c = '#7a3f56') => { const L = [], m = 5; for (let i = 0; i <= m; i++) { const u = u0 + (.97 - u0) * i / m; L.push([...S(u, a0 + (a1 - a0) * sm(0, .5, i / m)), r]); } for (let i = m; i >= 0; i--) { const u = u0 + (.97 - u0) * i / m; L.push([...S(u, PI - (a0 + (a1 - a0) * sm(0, .5, i / m))), r]); } ong(p, L, { n: 14, seg: 4, c }); };
  const cot = (p, x, z, h, r, c, r2, o = {}) => { ong(p, [[x, 0, z, r * 1.12], [x, h * .12, z, r], [x + (o.dx || 0) * .4, h * .55, z + (o.dz || 0) * .5, (r + r2) * .47], [x + (o.dx || 0), h, z + (o.dz || 0), r2]], { n: 5, seg: 8, c, mau: (c, u) => c.multiplyScalar(.86 + .14 * u) }); for (const t of [-1, 0, 1]) hat(p, x + t * r * .62, r * .2, z + r * (t ? .86 : 1.02), r * .27, '#fff3da', { k: 0, sy: .9 }); };
  // đầu cử động: phần gắn ở (x, y, z), vẽ mặt theo hướng ry, gật quanh trục ngang của chính nó
  const dauGat = (p, x, y, z, ry, s, ve, am = .06, sp = 1.1, ph = 0) => { let ax = null; p.part(x, y, z, q => q.at(0, 0, 0, ry, ve, s), (g, t) => { ax = ax || new p.T.Vector3(cos(ry), 0, -sin(ry)); g.quaternion.setFromAxisAngle(ax, sin(t * sp + ph) * am + sin(t * sp * 2.7 + ph) * am * .35); }); };
  const W2 = (x, z, ry, a, b, s) => [x + (cos(ry) * a + sin(ry) * b) * s, z + (-sin(ry) * a + cos(ry) * b) * s];              // điểm (a, b) của con vật ra toạ độ vùng
  // khủng long con cổ dài, thấp poly
  const nhi = (p, c, b, d, cui) => {
    const S = ong(p, cui ? [[0, .5, -2.3, .05], [0, .6, -1.6, .17], [0, .95, -.9, .4], [0, 1.15, -.1, .7], [0, 1.15, .5, .6], [0, 1.25, 1.1, .36], [0, 1.1, 1.75, .27], [0, .85, 2.2, .3], [0, .7, 2.6, .42], [0, .45, 3, .32], [0, .32, 3.2, .06]] : [[0, .5, -2.3, .05], [0, .6, -1.6, .17], [0, .95, -.9, .4], [0, 1.15, -.1, .7], [0, 1.2, .5, .6], [0, 1.6, .95, .36], [0, 2.2, 1.15, .27], [0, 2.75, 1.2, .3], [0, 3.05, 1.45, .44], [0, 2.95, 1.95, .34], [0, 2.86, 2.25, .06]], { n: 19, seg: 8, c, bung: b, lung: d });
    for (const s of [-1, 1]) { for (const z of [-.5, .55]) { p.cyl(s * .4, 0, z, .24, .95, c, { seg: 7, r2: .27, open: true }); hat(p, s * .4, .1, z + .16, .17, '#fff3da', { k: 0, sy: .6 }); } cui ? mat(p, s * .36, .92, 2.62, .15, s * .9) : mat(p, s * .35, 3.18, 1.62, .15, s * .8); }
    for (let i = 0; i < 6; i++) hat(p, ...S(.24 + i * .06, i % 2 ? .75 : PI - .75), .13, d, { k: 0 });
  };

  // ---------- hạt nổi (bong bóng, hơi nước): n quả cầu, mỗi hình đặt lại vị trí và cỡ
  const hatNoi = (p, x, y, z, n, c, tick, o = {}) => {
    let m = 0, B = null, mt = null; p.part(x, y, z, q => { for (let i = 0; i < n; i++) { q.ball(0, 0, 0, 1, Array.isArray(c) ? c[i % c.length] : c, { seg: o.seg || 7, top: '#ffffff' }); if (!i) m = q.P.length / 3; } }, (g, t) => {
      const h = g.children[0], P = h.geometry.attributes.position; if (!B) { B = P.array.slice(); if (o.trong) { mt = h.material.clone(); mt.transparent = true; mt.opacity = o.trong; mt.depthWrite = false; mt.emissive.set('#5c6670'); h.material = mt; } h.frustumCulled = false; }
      for (let i = 0; i < n; i++) { const [a, b, c, s] = tick(i, t), k = i * m * 3; for (let j = 0; j < m * 3; j += 3) { P.array[k + j] = a + B[k + j] * s; P.array[k + j + 1] = b + B[k + j + 1] * s; P.array[k + j + 2] = c + B[k + j + 2] * s; } } P.needsUpdate = true;
    });
  };
  const vo = (g, t, f) => { const P = g.children[0].geometry.attributes.position, B = g.userData.b || (g.userData.b = P.array.slice()); f(P.array, B); P.needsUpdate = true; };      // cử động từng đỉnh
  // màng cánh hai mặt
  const mang = (p, V, c, c2) => { const K = V.map((v, i) => mix(c, c2, i / V.length)), I = []; for (let i = 1; i < V.length - 1; i++) I.push(0, i, i + 1, 0, i + 1, i); luoi(p, V, K, I, { N: V.map(() => [0, 1, 0]) }); };

  const M = [], manh = (i, j, f) => M.push([i, j, f]);

  // ===== (0,0) rừng dương xỉ và bạn Vây Lưng =====
  manh(0, 0, p => {
    co(p, -56, -94, 7, 1); co(p, -34, -120, 6, 2); co(p, -60, -116, 5, 4, '#9cc561'); co(p, -28, -95, 4, 3);
    mon(p, [[-26.6, -89.5, 2.1], [-28.4, -94, 2.3], [-33, -100, 2.6], [-40, -104, 3.4], [-48, -102, 2.6], [-55, -101, 2.4]]); nut(p, -56.4, -101); nut(p, -40, -103.4, 3.6); mon(p, [[-27.5, -92, 2.3], [-27, -88, 2.3], [-26, -83.5, 2.3]], 6);
    // Vây Lưng: thân cam đất, hai hàng vây vàng
    const X = -55.5, Z = -92.5, ry = .75, s = 1.12, c = '#ef8f5b', d = '#d9683f', b = '#ffe9bd';
    p.at(X, 0, Z, ry, q => {
      const S = ong(q, [[0, 1.7, -5.8, .08], [0, 1.6, -4.4, .33], [0, 2.1, -2.8, .78], [0, 2.95, -1.1, 1.4, 1.5], [0, 2.8, .7, 1.3, 1.3], [0, 2.15, 2, .8], [0, 1.8, 2.9, .5]], { n: 24, seg: 12, c, bung: b, lung: d });
      const G = mem('vay', T => { const h = new T.Shape([[-.35, 0], [.35, 0], [.72, .62], [0, 1.5], [-.72, .62]].map(a => new T.Vector2(...a))); return new T.ExtrudeGeometry(h, { depth: .16, bevelEnabled: false }).translate(0, 0, -.08).rotateY(PI / 2); });
      for (let i = 0; i < 11; i++) { const u = .2 + i * .066, [x, y, z] = S(u, PI / 2), k = .45 + .75 * sin(PI * clamp((i + .8) / 11.5, 0, 1)); q.raw(G, x + (i % 2 ? .26 : -.26), y - .18, z, k, k * 1.05, k, '#ffb23e', { top: '#ffe58a', rz: i % 2 ? -.16 : .16 }); }
      for (const k of [-1, 1]) { cot(q, k * .95, -1.5, 2.9, .48, c, .72, { dx: -k * .15 }); cot(q, k * .85, 1.05, 2.3, .42, c, .55, { dx: -k * .1 }); q.cone(k * .1, 1.65, -5.1, .13, .85, CREAM, { seg: 6, rz: -k * 1.1 }); q.cone(k * .1, 1.6, -4.5, .13, .8, CREAM, { seg: 6, rz: -k * 1.1 }); for (let i = 0; i < 5; i++) hat(q, ...S(.36 + i * .1, k > 0 ? .35 + (i % 2) * .4 : PI - .35 - (i % 2) * .4), .22 - i * .015, d, { k: 0 }); }
      chan(q, 0, -1.2, 1.9, 4); chan(q, 0, 1, 1.7, 4); chan(q, 0, -3.4, .9, 3); chan(q, 0, -4.9, .5, 3); chan(q, 0, 3.2, .8, 2);
    }, s);
    dauGat(p, ...(([x, z]) => [x, 1.95 * s, z])(W2(X, Z, ry, 0, 2.7, s)), ry, s, q => { const S = ong(q, [[0, -.1, -.3, .42], [0, 0, .5, .56, .5], [0, -.18, 1.35, .5, .42], [0, -.4, 1.95, .34, .24], [0, -.46, 2.2, .06]], { n: 9, seg: 10, c, bung: b, lung: d }); for (const k of [-1, 1]) { mat(q, k * .46, .22, .78, .17, k * .95); hat(q, k * .16, -.18, 2.02, .05, d, { k: 0 }); hat(q, k * .5, -.16, 1.1, .13, '#ff9fa8', { k: 0 }); } cuoi(q, S, .55, -.05, -.4, .035); tau(q, .1, -.5, 2.05, 1.2, .9, .2, .6, 4, .25, LEAF, TIP); }, .09, .9);
    // rừng: dương xỉ khổng lồ, thông cổ làm nền
    [[-61, -121, 8], [-47, -122.5, 7], [-63, -106, 6.6], [-25, -112, 6]].forEach(a => duongxi(p, ...a)); thongco(p, -54, -121.5, 16); duoingua(p, -40.5, -121, 6.5); duoingua(p, -42, -122.4, 5); duoingua(p, -28.5, -121.5, 5.4);
    vantue(p, -62.5, -88, 1.1); [[-52, -117.5, 1.2], [-28, -102.5, 1], [-60, -100, 1.1], [-45, -90, 1], [-38, -87.5, .9]].forEach(a => buixi(p, ...a)); hoa(p, -47, -95, 7, 3); hoa(p, -30, -117.5, 6, 3); da(p, -57, -110, 1.1); da(p, -44, -86.5, .9);
    den(p, -31, -90, -.8);
    // khúc cây đổ có rêu, chuồn chuồn khổng lồ thời cổ bay lượn bên trên
    p.at(-36, 0, -93.5, .35, q => { q.cyl(-2.6, .75, 0, .78, 5.2, '#9a6b42', { rz: -PI / 2, seg: 10, r2: .66 }); q.cyl(2.58, .75, 0, .6, .06, '#efcf9b', { rz: -PI / 2, seg: 10 }); q.cyl(-2.66, .75, 0, .7, .06, '#efcf9b', { rz: -PI / 2, seg: 10 }); q.ball(-.6, 1.4, 0, .75, '#8cc95e', { seg: 7, sy: .3, sz: .8 }); q.ball(1.3, 1.32, .1, .5, '#8cc95e', { seg: 7, sy: .3 }); hop(q, 0, 0, 5.2, 1.5, 1.5); });
    p.part(-37, 4, -96, q => { q.at(4.4, 0, 0, 0, e => { ong(e, [[0, 0, -1.9, .05], [0, .04, -1, .1], [0, .06, 0, .13], [0, .1, .5, .24], [0, .1, .85, .16]], { n: 8, seg: 6, c: '#39a9c9', lung: '#7de0e0' }); for (const k of [-1, 1]) { hat(e, k * .15, .16, .95, .17, '#ff6b8a'); mang(e, [[0, .2, .35], [k * 1.6, .25, .85], [k * 1.9, .25, .55], [k * 1.2, .2, .25]], '#c8f4ff', '#ffffff'); mang(e, [[0, .2, .1], [k * 1.6, .22, -.1], [k * 1.65, .22, -.45], [k * .8, .2, -.35]], '#ffd9ec', '#ffffff'); } }); }, (g, t) => { g.rotation.y = -t * .5; g.position.y = 4 + sin(t * 1.3) * .8; vo(g, t, (P, B) => { const f = sin(t * 26) * .35; for (let i = 0; i < P.length; i += 3) P[i + 1] = B[i + 1] + Math.abs(B[i] - 4.4) * (Math.abs(B[i] - 4.4) > .3 ? f : 0); }); });
  });

  // ===== (1,0) cúc đá khổng lồ, khúc cây rỗng =====
  const cucda = (p, r, c1, c2, n = 62, g = 8) => {                                         // vỏ cúc đá xoắn, đứng dựng, mặt hướng +z
    const L = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * PI * 2.35, k = r * Math.pow(.42, (40 - i) / 40 * 2.35); L.push([cos(a) * k, r * 1.42 + sin(a) * k, 0, k * .4, k * .42]); }
    ong(p, L, { n, seg: g, c: c1, mau: (c, u) => c.lerp(col(c2), Math.round(u * n) % 2 ? .8 : 0) });
  };
  manh(1, 0, p => {
    co(p, -15, -106, 6, 2); co(p, 15, -114, 5.5, 5); co(p, 14.5, -92, 4.5, 1); vat(p, -15, -107, 5.6, 4.4, [[1, '#d9c184'], [.8, SAND]], .02, 16);
    p.at(-15.5, 0, -108.5, .5, q => { cucda(q, 2.7, '#e3b27c', '#c98a5c'); q.raw(daG(1, 2), 0, .5, 0, 3.6, 1.2, 1.7, STONE, { top: '#d8d2c6' }); }); chan(p, -15.5, -108.5, 2.9, 7);
    but(p, -11.6, .7, -103.6, 2.6, .9, 'CÚC ĐÁ', .5); p.box(-11.6, 0, -103.7, .16, .8, .16, WOOD2, { ry: .5 });
    [[-19.5, -120, 6.4], [18.5, -121, 7.2], [-19, -89, 5.4]].forEach(a => duongxi(p, ...a)); [[13, -118, 5], [15, -117, 6.8], [16.6, -115.4, 4.4], [12.4, -114.6, 3.6]].forEach(a => duoingua(p, ...a));
    // khúc cây rỗng: bé chui qua được
    p.at(15, 0, -98, .12, q => { q.raw(mem('ongcay', T => new T.CylinderGeometry(2.5, 2.8, 9, 14, 1, true, .55, 2 * PI - 1.1).rotateX(-PI / 2)), 0, 1.75, 0, 1, 1, 1, '#a06f45'); q.raw(mem('ongcay2', T => { const g = new T.CylinderGeometry(2.15, 2.4, 9, 14, 1, true, .55, 2 * PI - 1.1).rotateX(-PI / 2), I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.computeVertexNormals(); return g; }), 0, 1.75, 0, 1, 1, 1, '#caa070'); for (const s of [-1, 1]) q.raw(mem('vongcay', T => new T.RingGeometry(2.15, 2.8, 14, 1)), 0, 1.75, s * 4.5, s < 0 ? .9 : 1, 1, 1, '#efcf9b', { ry: s < 0 ? PI : 0 }); for (const [x, y, z, r] of [[-1, 4.1, -1, 1.2], [.9, 4.05, 2.2, 1], [-2.3, 2.6, 2.4, .9]]) q.ball(x, y, z, r, '#84c45c', { seg: 7, sy: .35, sz: 1.2 }); for (const s of [-1, 1]) hop(q, s * 2.5, 0, .7, 9, 3.5); ong(q, [[1.9, 3.2, -2.6, .5], [3, 4.4, -3, .35], [3.4, 5.6, -2.8, .24]], { n: 4, seg: 6, c: '#a06f45' }); hat(q, 3.4, 5.9, -2.8, .9, '#7cc95c', { k: 1 }); });
    // khủng long nhí thò đầu khỏi khúc cây
    p.part(15, 0, -98, q => q.at(0, 0, 0, .12, e => nhi(e, '#ffc65a', '#fff3cf', '#f29a3d'), 1), (g, t) => { const k = sm(-.2, .5, sin(t * .5)); g.position.z = -98 + k * 3.4; g.position.y = Math.abs(sin(t * 5)) * .12 * (k > .02 && k < .98 ? 1 : 0); });
    [[-11, -96, 1], [10.6, -88, .9], [-19.5, -101, 1.1], [19.5, -108, 1.1], [-12, -119, 1]].forEach(a => buixi(p, ...a)); da(p, -18.5, -95, 1.3); da(p, -10.8, -113, .8); da(p, 10.5, -106, .9); hoa(p, -13, -91, 7, 4); hoa(p, 18, -88, 6, 3); den(p, -9.8, -99.5, -PI / 2); den(p, 9.8, -109, PI / 2);
  });

  // ===== (2,0) vách đá chim bay =====
  const chimbay = (p, c, c2, b) => { ong(p, [[0, .05, -1.4, .05], [0, .1, -.8, .28], [0, .1, 0, .48], [0, .25, .7, .34], [0, .55, 1.15, .3], [0, .62, 1.6, .36], [0, .5, 2.2, .2], [0, .4, 3, .05]], { n: 16, seg: 8, c, bung: b }); ong(p, [[0, .8, 1.7, .2, .2], [0, 1.2, 1.1, .1, .22], [0, 1.45, .4, .03, .08]], { n: 5, seg: 6, c: c2 }); for (const s of [-1, 1]) { mat(p, s * .3, .78, 1.72, .13, s * .9); mang(p, [[0, .2, .75], [s * 2, .3, 1.2], [s * 4.6, .25, .3], [s * 3, .2, -.2], [s * 1.8, .15, -.5], [0, .15, -1]], c, c2); hat(p, s * .2, -.1, -1.2, .16, c2, { k: 0, sz: 2.4 }); } };
  manh(2, 0, p => {
    co(p, 55, -106, 9, 3); co(p, 30, -118, 6, 1); mon(p, [[26, -83.5, 2.4], [26.5, -90, 2.4], [31, -94, 3], [40, -97, 3], [47, -101, 2.4]], 12); nut(p, 47.4, -101.4); mon(p, [[27.4, -90.5, 2.2], [26, -104, 2.3], [27, -115, 2.3], [26, -126, 2.3]], 8);
    const G = '#c4a58a', H = '#a98670', D = '#8f6f63', A = '#d9bf9f', g = '#93c95f';
    const tru = (x, z, r, h, sd) => nui(p, x, z, [[r * 1.25, 0, D], [r * 1.05, h * .1, H], [r, h * .25, G], [r * .86, h * .38, H], [r * .92, h * .5, A], [r * .78, h * .64, G], [r * .84, h * .78, H], [r * .8, h * .9, A], [r * 1.02, h * .96, g], [r * .8, h + .5, '#a8d86c'], [0, h + .7, '#a8d86c']], 13, { sd, go: .16 });
    tru(56, -112, 6.2, 22, 1); tru(61.5, -101.5, 4, 14, 2); tru(47, -118, 3.8, 15.5, 3); tru(64, -120, 3.6, 11, 4); tru(50.5, -106.5, 2.2, 5.5, 5);
    chan(p, 56, -112, 7.2, 22); chan(p, 61.5, -101.5, 4.7, 14); chan(p, 47, -118, 4.4, 15); chan(p, 64, -120, 4, 11); chan(p, 50.5, -106.5, 2.6, 6); hop(p, 64.5, -110, 3, 9, 1); for (const [x, z, r, h] of [[56, -112, 8, 21], [61.5, -101.5, 5.2, 13], [47, -118, 5, 14], [64, -120, 4.4, 10]]) hop(p, x, z, r, r, h);
    for (const [x, y, z, r] of [[52.4, 9, -108.2, 1.2], [59, 15, -107.6, 1.3], [46.8, 8, -114.5, .9], [58.8, 6.6, -98.8, 1]]) p.ball(x, y, z, r, '#86c25a', { seg: 7, sy: .45 });
    // cầu treo nối hai vách, dây leo rủ
    for (let i = 0; i < 9; i++) { const u = i / 8; p.box(49.2 + 3.6 * u, 15.9 + 4.4 * u - sin(u * PI) * 1.4, -116.6 + 2.4 * u, .5, .14, 1.5, i % 2 ? WOOD : '#c9935c', { ry: -.6, rz: .6 }); }
    // tổ trên đỉnh, chim non há mỏ hiền
    p.at(56.5, 22.6, -110.5, .1, q => { q.ring(0, .3, 0, 2.1, .5, '#c79a5c', { rx: PI / 2, seg: 12 }); for (let i = 0; i < 14; i++) q.box(cos(i * .45) * 2.2, .35 + (i % 3) * .2, sin(i * .45) * 2.2, 1.7, .16, .16, i % 2 ? '#a9783f' : '#e0b873', { ry: -i * .45 + 1.2, rz: .15 }); trung(q, -.8, .1, .1, .7, '#ffe1ee', '#ff9ec4', { n: 5, seg: 8 }); trung(q, .7, .1, -.5, .65, '#dff3ff', '#7fc4ee', { n: 5, seg: 8 }); });
    p.part(56.9, 23.2, -109.4, q => { q.ball(0, .4, 0, .55, '#ffb3a1', { seg: 8 }); q.ball(0, 1.1, .1, .45, '#ffb3a1', { seg: 9 }); q.cone(0, 1, .45, .2, .8, '#ffcf5a', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { mat(q, s * .25, 1.25, .42, .13, s * .4); hat(q, s * .6, .5, 0, .4, '#ff8f7f', { sx: .4 }); } hat(q, 0, 1.6, -.1, .16, '#ff7a6b', { sy: 1.6 }); }, (g, t) => { g.position.y = 23.2 + Math.max(0, sin(t * 3.4)) * .35; g.rotation.y = sin(t * .7) * .7; });
    // chim bay lượn vòng quanh vách
    const bay = (cx, cy, cz, R0, sp, ph, s, a, b, c) => p.part(cx + R0, cy, cz, q => q.at(0, 0, 0, 0, e => chimbay(e, a, b, c), s), (g, t) => { const k = t * sp + ph; g.position.set(cx + cos(k) * R0, cy + sin(t * .6 + ph) * 1.6, cz + sin(k) * R0 * .85); g.rotation.set(0, -k + (sp < 0 ? PI : 0), 0); g.rotation.order = 'YXZ'; g.rotation.z = sp < 0 ? .3 : -.3; vo(g, t, (P, B) => { const f = sin(t * 2.6 + ph) * .28 + .06; for (let i = 0; i < P.length; i += 3) { const x = Math.abs(B[i]) / s; if (x > .5) P[i + 1] = B[i + 1] + (x * x * .2 * f + x * f * .5) * s; } }); });
    bay(53, 18, -106, 11, .3, 0, 1.15, '#ff9f7e', '#ff6f7d', '#fff0d8'); bay(50, 11.5, -101, 9.5, -.36, 2, .72, '#8fb7f0', '#7a6fe0', '#f2f7ff');
    duongxi(p, 34, -121, 7.5); duongxi(p, 40, -110, 5.6, { m: 8 }); vantue(p, 32.5, -103.5, 1.1); [[43, -104, 1], [56, -98, 1.1], [29.5, -109, 1], [52, -90, 1.1], [60, -88, 1.2]].forEach(a => buixi(p, ...a));
    // cụm tinh thể
    p.at(60, 0, -92.5, 0, q => { da(q, 0, 0, 1.7, STONE2); for (let i = 0; i < 7; i++) { const a = i * .9, k = i ? .9 : 0, h = 3.4 - (i % 3) * .8 - (i ? .6 : 0), c = ['#a98be8', '#7fc8f0', '#ff9ec4'][i % 3]; q.cyl(cos(a) * k, .5, sin(a) * k, .38, h * .72, c, { seg: 6, rz: -cos(a) * .4 * (i ? 1 : 0), rx: sin(a) * .4 * (i ? 1 : 0), r2: .32, top: '#ffffff' }); q.cone(cos(a) * (k + (i ? h * .28 : 0)), .5 + h * (i ? .66 : .72), sin(a) * (k + (i ? h * .28 : 0)), .33, .7, c, { seg: 6, rz: -cos(a) * .4 * (i ? 1 : 0), rx: sin(a) * .4 * (i ? 1 : 0) }); } });
    da(p, 53, -96.5, 1); da(p, 43.5, -108.5, 1.2, H, { top: A }); da(p, 27.5, -99.5, .9); hoa(p, 49, -86, 7, 4); hoa(p, 31, -86, 6, 3); den(p, 30, -99.5, PI); but(p, 33.4, .8, -101.2, 3.4, .9, 'VÁCH CHIM BAY', 0); p.box(33.4, 0, -101.3, .18, .9, .18, WOOD2);
  });

  // ===== (0,1) cổng đá, bạn Giáp ngủ =====
  manh(0, 1, p => {
    co(p, -44, -52, 8, 2); co(p, -60, -50, 5, 1); co(p, -34, -81, 3, 3); mon(p, [[-26, -84, 2.3], [-26.4, -81, 2.3], [-26, -78.2, 2.3]], 4); mon(p, [[-26, -65.8, 2.3], [-26.6, -58, 2.4], [-25.4, -50, 2.4], [-26, -41.5, 2.4]], 10); mon(p, [[-25, -56, 2.1], [-33, -58, 2.1], [-39, -58.5, 2.4]], 6); nut(p, -40.4, -58.4, 2.9);
    // hai trụ đá xếp tảng, đà đá, chạm dấu chân
    const X = -55, Z = -72; for (const s of [-1, 1]) {
      const z = Z + s * 10.1; [[2.7, 2.6, STONE2], [2.5, 2.3, STONE], [2.6, 2.2, '#a79f98'], [2.3, 2.1, STONE], [2.5, 1.4, STONE2]].reduce((y, [r, h, c], i) => { p.raw(daG(1, i % 4), X + (i % 2) * .2, y + h / 2, z, r * .96, h * .72, r * .92, c, { ry: i * 1.3 + s, top: '#ddd6ca' }); return y + h * .94; }, 0); hop(p, X, z, 4.6, 4.5, 11);
      p.ball(X + .6, 9.8, z + s * .7, 1.5, '#86c25a', { seg: 8, sy: .5 }); p.ball(X - 1.4, 5.2, z + s * 1.2, 1.1, '#86c25a', { seg: 7, sy: .5 });
      for (const f of [-1, 1]) { hat(p, X + f * 2.55, 4.2, z, .62, '#7a7168', { sx: .28 }); for (const t of [-1, 0, 1]) hat(p, X + f * 2.6, 5.15 - Math.abs(t) * .22, z + t * .62, .27, '#7a7168', { sx: .4, sy: 1.6, k: 0 }); }
      den(p, X + 5.4, Z + s * 8.6, s < 0 ? 0 : PI);
      for (let i = 0; i < 3; i++) tau(p, X + 1.8 * (i - 1), 10, z - s * .8, -s * PI / 2, 1.4, -1.6, 1.2 + i * .5, 5, .4, LEAF, TIP);
    }
    p.raw(mem('da_dai', T => { const g = new T.BoxGeometry(4.4, 2.5, 27, 3, 2, 12), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const z = P.getZ(i), k = 1 - Math.pow(Math.abs(z) / 13.5, 4) * .3; P.setXYZ(i, P.getX(i) * k * (.95 + .1 * sin(z * 1.3)), P.getY(i) * k + 1.3 * (1 - z * z / 182) + (P.getY(i) > 0 ? .18 * sin(z * 2.1) : 0), z); } g.computeVertexNormals(); return g; }), X, 11, Z, 1, 1, 1, '#aca49b', { top: '#ddd6ca' });
    for (const f of [-1, 1]) but(p, X + f * 2.5, 10.9, Z, 14, 1.9, 'THUNG LŨNG KHỦNG LONG', f * PI / 2, { bg: '#5b7f4a', fg: '#fff6d8', frame: '#e8c275' });
    p.at(X, 13.1, Z - 1, 0, q => { nhi(q, '#5fbfa8', '#f0f8d0', '#3a9c8a'); }, 1.5); p.at(X - .2, 12.6, Z + 6, 0, q => { trung(q, 0, 0, 0, .9, '#fff0cf', CORAL, { seg: 8 }); trung(q, .3, -.1, 1.6, .7, '#e9e0ff', LILAC, { seg: 8 }); }); p.at(X, 12.4, Z - 8, 0, q => buixi(q, 0, 0, 1.1));
    // bạn Giáp cuộn tròn ngủ, lưng phập phồng
    const c = '#c99a5b', d = '#8f6a45', b = '#f6e2b8';
    p.part(-45, 0, -51, q => q.at(0, 0, 0, 2.6, e => {
      const S = ong(e, [[4.1, .75, 1.6, .5, .4], [3.6, .6, -.4, .42], [2.6, .7, -2.2, .6], [1.1, 1, -2.7, 1.2, .95], [-.6, 1.25, -1.7, 1.9, 1.25], [-1.2, 1.3, .2, 2, 1.3], [-.7, 1.05, 1.9, 1.4, 1], [.1, .85, 2.9, .85, .75]], { n: 20, seg: 10, c, bung: b, lung: '#b07f49' });
      hat(e, 4.2, .8, 2.3, .95, d, { k: 2, sy: .75 }); hat(e, 3.7, .8, 2.6, .6, d); hat(e, 4.7, .8, 2.5, .6, d);
      for (let i = 0; i < 9; i++) for (const a of [.55, 1.15, 2, 2.6]) { const u = .3 + i * .066; hat(e, ...S(u, a), .26 + .1 * sin(i * .4), i % 2 ? '#f0cd8c' : d, { k: 0, sy: 1.25 }); }
      const H = ong(e, [[-.3, .9, 2.6, .75, .6], [.3, .75, 3.6, .85, .62], [.9, .6, 4.4, .66, .5], [1.3, .5, 5, .4, .3], [1.45, .46, 5.25, .05]], { n: 8, seg: 9, c, bung: b }); cuoi(e, H, .6, 0, -.3, .04);
      for (const s of [-1, 1]) { const E = H(.42, s > 0 ? .7 : PI - .7); ong(e, [[E[0] - .2, E[1] + .02, E[2] - .12, .035], [E[0], E[1] - .06, E[2] + .1, .045], [E[0] + .2, E[1] + .02, E[2] + .12, .035]], { n: 5, seg: 4, c: INK }); const q0 = H(.12, s > 0 ? .45 : PI - .45); e.cone(q0[0], q0[1], q0[2], .28, .75, '#f0cd8c', { seg: 5, rz: -s * 1 }); hat(e, ...H(.6, s > 0 ? .1 : PI - .1), .14, '#ff9fa8', { k: 0 }); }
    }), (g, t) => { const k = sin(t * 1.2); g.scale.set(1 + k * .012, 1 + k * .045, 1 + k * .012); }); chan(p, -45, -51, 4.1, 3); chan(p, -47.6, -54.2, 1.4, 2);
    hatNoi(p, -47.5, 2.2, -54.5, 3, '#cfe6ff', (i, t) => { const u = (t * .22 + i / 3) % 1; return [sin(u * 5 + i) * .5 + u, u * 4, u * -.6, (.12 + u * .42) * sm(1, .85, u)]; }, { trong: .75 });
    but(p, -38.3, .9, -55.4, 3, .85, 'SUỴT, NGỦ NÀO', .3); p.box(-38.3, 0, -55.5, .18, 1, .18, WOOD2, { ry: .3 });
    [[-62, -46, 7], [-35, -45.5, 6.2]].forEach(a => duongxi(p, ...a)); thongco(p, -61.5, -57, 13.5, '#4a9a58'); vantue(p, -33, -62, 1.1); [[-41, -80.7, 1], [-47, -81.4, 1.2], [-62.5, -63.5, 1], [-33, -80.9, 1], [-42, -62.4, .9], [-55.5, -47, 1]].forEach(a => buixi(p, ...a)); hoa(p, -39, -46.5, 8, 4); hoa(p, -48, -63, 6, 3); da(p, -30.5, -48, 1.1); da(p, -52, -60.5, 1.3); da(p, -61, -81.5, 1.2);
  });

  // ===== (1,1) trạm xe buýt lưng gai, biển chỉ đường, cây lá quạt vàng =====
  const laquat = (p, x, z, s) => { ong(p, [[x, 0, z, .5 * s], [x + .1, 1.6 * s, z, .32 * s], [x - .15 * s, 3.4 * s, z + .1, .24 * s]], { n: 4, seg: 6, c: '#8d6a4c' }); [[0, 4.6, 0, 1.75], [1.3, 3.8, .4, 1.2], [-1.35, 3.9, -.2, 1.3], [.2, 3.7, -1.2, 1.1], [-.2, 5.8, .1, 1.15], [-.3, 3.5, 1.2, 1]].forEach(([a, b, c, r], i) => hat(p, x + a * s, b * s, z + c * s, r * s, i % 2 ? '#f0b93a' : '#f7c948', { k: 2, sy: .85, top: '#ffe98a' })); for (let i = 0; i < 9; i++) flat(p, x + (R(i, x) - .5) * 5 * s, z + (R(i, z) - .5) * 4 * s, .2, .13, '#f7c948', .03, 5, i); chan(p, x, z, .5 * s); };
  manh(1, 1, p => {
    co(p, 15, -50, 5, 1); co(p, 14.5, -76, 5, 4); co(p, -15, -52, 5, 2); co(p, -15, -81, 3, 3);
    // trạm xe buýt: mái là lưng khủng long có gai
    p.at(-13.6, 0, -57, PI / 2, q => { vat(q, 0, .4, 4.6, 2.6, [[1, '#cfc6b8'], [.9, '#e6dfd2']], .03, 14); for (const s of [-1, 1]) cot(q, s * 2.5, -.6, 3.45, .42, '#6dc27f', .5, { dz: .3 }); const S = ong(q, [[-5.4, 2.1, -.5, .08], [-4.4, 2.6, -.4, .35], [-3, 3.3, -.2, .9, .5], [0, 3.8, 0, 1.75, .55], [2.3, 3.6, 0, 1.15, .5], [3.1, 3.9, .1, .66, .56], [3.9, 4.05, .2, .68, .58], [4.6, 3.85, .25, .48, .34], [4.95, 3.75, .25, .05]], { n: 24, seg: 10, c: '#6dc27f', bung: '#eef7c4', lung: '#4aa868' }); for (let i = 0; i < 9; i++) { const [x, y, z] = S(.12 + i * .075, PI / 2); q.cone(x, y - .08, z, .3, .5 + .35 * sin(i * .39), '#ffb23e', { seg: 5, top: '#ffe58a' }); } for (const s of [-1, 1]) mat(q, 3.9, 4.35, .23 + s * .58, .2, s > 0 ? .2 : PI - .2); cuoi(q, S, .87, -.1, -.35, .05); q.box(0, .75, -.7, 4.2, .16, .8, WOOD); q.box(0, 1.1, -1.08, 4.2, .7, .12, WOOD); for (const s of [-1, 1]) q.box(s * 1.6, 0, -.7, .2, .75, .6, STONE2); but(q, 0, 2.1, -1, 3.2, .85, 'TRẠM XE BUÝT', 0); hop(q, 0, -.85, 5.6, 1, 3); });
    // biển chỉ đường nhiều tầng
    p.at(10.6, 0, -58, 0, q => { ong(q, [[0, 0, 0, .3], [.08, 2.5, 0, .2], [0, 5, 0, .16]], { n: 5, seg: 6, c: WOOD2 }); [['🌋 NÚI LỬA', 3.9, .35, '#ff8a6b'], ['🥚 Ổ TRỨNG', 2.9, -.25, '#ffcb45'], ['🦕 CỔ DÀI', 1.9, .2, '#7fb0ee']].forEach(([t, y, r, c]) => q.sign(sin(r) * .3 + .9, y, .26, t, { w: 3, h: .78, ry: r, bg: c, fg: '#ffffff', frame: WOOD2 })); trung(q, 0, 4.9, 0, .38, '#fff0cf', CORAL, { n: 5, seg: 8 }); q.post(0, 0, .35); });
    laquat(p, 16.5, -73, 1.35); laquat(p, 15.5, -47, 1.1); laquat(p, -16, -46, 1.15); duongxi(p, 18.5, -81, 5.4); vantue(p, -18, -81.4, .95); [[12, -80, 1], [18.5, -62.5, 1.1], [-19, -62.8, 1], [-11, -47, .9], [11.5, -68, 1], [-12, -81.2, .9]].forEach(a => buixi(p, ...a)); hoa(p, 18, -55, 7, 3.4); hoa(p, -18.5, -52, 6, 3); da(p, 11.5, -52, 1); da(p, 19.5, -67.5, 1.2); den(p, 9.8, -45, PI / 2); den(p, -9.8, -50, -PI / 2); den(p, 9.8, -72, PI / 2); den(p, -10, -63.4, -PI / 2);
    // xe trứng lăn: khủng long nhí đẩy quả trứng qua lại trên cỏ
    p.part(15, 0, -61, q => { q.at(0, 0, 0, 0, e => nhi(e, '#ff9ec4', '#fff0f6', '#ee6f9f'), .8); trung(q, 0, 0, 2.5, .62, '#dff3ff', '#5fb8f3', { seg: 9 }); }, (g, t) => { const k = t * .35 % 2, u = k < 1 ? k : 2 - k; g.position.z = -64 + sm(.05, .95, u) * 7; g.rotation.y = (k < 1 ? 0 : PI) - PI * (1 - sm(0, .24, k % 1)); g.position.y = Math.abs(sin(t * 6)) * .08; });
    buoc(p, [[12, -71], [15, -66], [14, -56], [17, -51]], 9, .5, '#94b957', .03);
  });

  // ===== (2,1) núi lửa phun bong bóng =====
  const NX = 48, NZ = -63.5, NR = (a, y) => { const L = [[16.6, 0], [14, 2.4], [11.8, 5.6], [9.4, 10], [7.2, 15], [5.6, 20], [4.8, 24], [4.7, 26.2]]; let i = 0; while (i < L.length - 2 && y > L[i + 1][1]) i++; const t = clamp((y - L[i][1]) / (L[i + 1][1] - L[i][1]), 0, 1), r = L[i][0] + (L[i + 1][0] - L[i][0]) * t; return r * (1 + (.075 * sin(a * 5 + 1) + .045 * sin(a * 9 + y * .22)) * (1 - y / 40)); };
  manh(2, 1, p => {
    vat(p, NX, NZ, 18.2, 18.4, [[1, '#a5cb66'], [.94, '#8fb95e']], .015, 26, 3); mon(p, [[26, -41.5, 2.4], [25.4, -52, 2.4], [26.4, -63, 2.4], [25.6, -74, 2.4], [26, -84, 2.4]], 12); vat(p, 31.5, -47, 3.6, 3, [[1, '#d9c184'], [.8, '#f0dfae']], .025, 14);
    const C1 = ['#7fa85a', '#93905f', '#a07f66', '#a8796a', '#9c6b69', '#8d5f6a', '#7d566a', '#73506a'], Y = [0, 2.4, 5.6, 10, 15, 20, 24, 26.2];
    nui(p, NX, NZ, [...Y.map((y, i) => [1, y, C1[i]]), [.9, 26.6, '#ffb08a'], [.74, 25, '#ff8f9f'], [0, 24.4, '#ffb3d1']], 30, { rr: (a, y, r) => (r === 1 ? NR(a, y) : r * NR(a, 26.2)) });
    // dòng kẹo nóng màu san hô chảy theo khe
    for (const [a0, y1, w, k] of [[2.75, 2, 1.7, 1], [2.1, 9, 1.25, 2], [3.75, 5.5, 1.35, 3], [1.25, 4, 1.5, 4], [5.1, 7, 1.4, 5], [.2, 11, 1.2, 6]]) {
      const V = [], K = [], I = [], n = 14; for (let i = 0; i <= n; i++) { const u = i / n, y = 26.3 + (y1 - 26.3) * u, a = a0 + sin(u * 5 + k) * .13, ww = w * (.62 + .5 * u) * (u > .93 ? .75 : 1); for (const [f, e, c] of [[-1, .12, '#f2606b'], [-.45, .42, '#ff9a5a'], [.45, .42, '#ffd06b'], [1, .12, '#f2606b']]) { const b = a + f * ww / NR(a, y) / 1.5, r = NR(b, y) + e; V.push([NX + cos(b) * r, y + .1, NZ + sin(b) * r]); K.push(col(c)); } if (i < n) for (let j = 0; j < 3; j++) { const e = i * 4 + j; I.push(e, e + 1, e + 4, e + 1, e + 5, e + 4); } }
      luoi(p, V, K, I); const a = a0 + sin(5 + k) * .13, r = NR(a, y1) + .5; hat(p, NX + cos(a) * r, y1, NZ + sin(a) * r, w * .72, '#ff8f63', { k: 2, sy: .7 });
    }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + .5, y = 1.5 + (i % 3) * 3, r = NR(a, y) + .1; p.ball(NX + cos(a) * r, y, NZ + sin(a) * r, 1.3 - (i % 3) * .2, i % 2 ? '#7dbb55' : '#94cb62', { seg: 7, sy: .5 }); }
    chan(p, NX, NZ, 16.9, 26); hop(p, NX, NZ, 16, 16, 16);
    // bong bóng xà phòng bay lên từ miệng núi
    hatNoi(p, NX, 26, NZ, 23, ['#ffc9e2', '#bfe9ff', '#fff2b8', '#d8ccff', '#c6f5d4'], (i, t) => { const T0 = 7 + R(i, 2) * 5, u = (t / T0 + R(i, 1)) % 1, a = i * 2.4 + u * 2, d = 1 + u * (3 + R(i, 3) * 6), s = (.4 + R(i, 4) * 1.15) * sm(0, .15, u) * (u > .97 ? 0 : 1); return [cos(a) * d, -1 + u * (12 + R(i, 5) * 7), sin(a) * d, s]; }, { trong: .72, seg: 7 });
    // vũng bùn ục ục
    vat(p, 32, -46.8, 2.7, 2.2, [[1, '#c98b73'], [.86, '#f2a08c'], [.5, '#ffb9a6']], .045, 16, 2); for (let i = 0; i < 9; i++) { const a = i * .7; da(p, 32 + cos(a) * 3, -46.8 + sin(a) * 2.5, .5 + (i % 3) * .1, i % 2 ? STONE : '#c4a58a'); } chan(p, 32, -46.8, 2.6, 1);
    hatNoi(p, 32, .05, -46.8, 6, '#ffc4b4', (i, t) => { const u = (t * .45 + i * .37) % 1, a = i * 2.2; return [cos(a) * 1.5, u * .25, sin(a) * 1.1, sm(0, .85, u) * .55 * (u > .9 ? 0 : 1)]; }, { seg: 8 });
    // đài ngắm có ống nhòm và máy thổi bong bóng nhỏ
    p.at(31.3, 0, -78.6, -.5, q => { q.box(0, 0, 0, 5.2, .22, 4.4, WOOD); for (let i = 0; i < 5; i++) q.box(-2.08 + i * 1.04, .2, 0, .94, .06, 4.3, i % 2 ? '#c9935c' : '#d9a66c'); for (const [x, z] of [[-2.5, -2.1], [2.5, -2.1], [2.5, 2.1]]) { q.box(x, 0, z, .22, 1.5, .22, WOOD2); hat(q, x, 1.6, z, .2, SUN, { k: 0 }); } q.box(0, 1.2, -2.1, 5, .14, .12, WOOD2); q.box(2.5, 1.2, 0, .12, .14, 4.2, WOOD2); q.cyl(1.2, .2, -1, .1, 1.3, '#5b6478', { seg: 6 }); q.cyl(1.2, 1.75, -1.5, .2, 1.1, '#ff7a6b', { rx: PI / 2 - .5, seg: 8, r2: .28 }); hop(q, 0, -2.1, 5, .4, 1.4); hop(q, 2.5, 0, .4, 4.2, 1.4); chan(q, 1.2, -1, .3, 2); });
    but(p, 30.4, 1, -52.4, 3.6, .95, 'NÚI LỬA BONG BÓNG', -.4); for (const s of [-1, 1]) p.box(30.4 + s * 1.2, 0, -52.5 + s * .5, .16, 1.1, .16, WOOD2);
    [[63, -45, 7.4], [36, -82.5, 5.8]].forEach(a => duongxi(p, ...a)); thongco(p, 63, -81, 14); vantue(p, 57, -44.8, 1.1); [[41, -45, 1.1], [30.6, -56.5, 1], [30, -70.5, 1], [49, -44.5, 1.2], [56, -82, 1.2], [45, -82.3, 1], [64, -66, 1]].forEach(a => buixi(p, ...a)); hoa(p, 45, -46.6, 7, 3.4); hoa(p, 30.4, -64, 6, 2.4); da(p, 37.5, -46, 1.3, '#a98670'); da(p, 51.5, -82, 1.5, '#a98670'); den(p, 29.8, -60.3, -PI / 2 - .3);
  });

  // ===== (0,2) xương hoá thạch làm cầu trượt, bãi khai quật =====
  manh(0, 2, p => {
    vat(p, -46, -26, 19, 9.5, [[1, '#d9c184'], [.93, SAND], [.6, '#f5e4b8']], .0155, 26, 2); vat(p, -42, -9, 11.4, 6.8, [[1, '#d9c184'], [.94, '#f2e0ae']], .0187, 22, 4); mon(p, [[-26, -42, 2.4], [-25.2, -32, 2.4], [-26.4, -20, 2.4], [-26.6, -8, 2.4], [-26, 0, 2.4]], 12); mon(p, [[-24.5, -9, 2.2], [-30, -9, 2.2], [-33, -9, 2.2]], 4);
    // bộ xương: sống lưng, sườn, chân, đuôi, sọ hiền
    const Z = -27, SP = [[-63.5, 1, Z + 4, .14], [-60.5, .9, Z + 3.2, .26], [-57.5, 2, Z + 1.6, .38], [-54, 4.8, Z + .3, .5], [-50, 7, Z, .6], [-46, 7.5, Z, .6], [-42.6, 6.8, Z, .55], [-39.4, 4.8, Z, .5], [-36.4, 2.7, Z, .45], [-33.8, 1.3, Z, .4]];
    ong(p, SP, { n: 32, seg: 6, c: BONE, mau: (c, u) => (Math.round(u * 32) % 2 ? c.lerp(col(BONE2), .75) : c) });
    for (let i = 0; i < 12; i++) { const q = cr(SP, .1 + i * .045); p.cone(q[0], q[1] + .3, q[2], .24, .7 + .4 * sin(i * .3), BONE, { seg: 5 }); }
    for (let i = 0; i < 6; i++) { const u = .47 + i * .045, q = cr(SP, u), w = 3.5 - Math.abs(i - 2) * .32; for (const s of [-1, 1]) { ong(p, [[q[0], q[1], Z, .3], [q[0] + .1, q[1] - .3, Z + s * w * .65, .3], [q[0] + .2, q[1] * .55, Z + s * w, .28], [q[0] + .3, q[1] * .14, Z + s * w * .82, .24], [q[0] + .3, 0, Z + s * w * .74, .2]], { n: 6, seg: 6, c: BONE, lung: BONE2 }); chan(p, q[0] + .3, Z + s * w * .8, .35, 4); } }
    for (const [x, y] of [[-51.4, 6.2], [-41.8, 5.8]]) for (const s of [-1, 1]) { const z = Z + s * 2.7; ong(p, [[x, y, Z + s * .5, .42], [x + .5, y * .85, z, .5], [x + .2, y * .5, z + s * .3, .3], [x - .1, y * .42, z + s * .3, .46], [x, y * .1, z + s * .2, .3], [x, .1, z + s * .2, .5]], { n: 7, seg: 6, c: BONE }); for (const t of [-1, 0, 1]) hat(p, x + .5, .2, z + s * .2 + t * .4, .24, BONE2, { k: 0, sx: 2 }); chan(p, x, z + s * .2, .6, 4); }
    // máng trượt màu ngà theo cổ xuống hố cát, hai mép tròn
    { const L = [[-44, 8.25], [-42.4, 7.9], [-40, 6.2], [-37.6, 4.2], [-35.2, 2.35], [-33, 1.1], [-31, .62], [-29.4, .5]], V = [], K = [], I = [], F = [[-1.15, .75, SUN], [-1, .2, '#ffe08a'], [-.55, 0, '#fff1c4'], [.55, 0, '#fff1c4'], [1, .2, '#ffe08a'], [1.15, .75, SUN]], n = 20;
      for (let i = 0; i <= n; i++) { const q = cr(L, i / n); for (const [z, y, c] of F) { V.push([q[0], q[1] + y, Z + z]); K.push(col(c)); } if (i < n) for (let j = 0; j < 5; j++) { const e = i * 6 + j; I.push(e, e + 1, e + 6, e + 1, e + 7, e + 6); } }
      luoi(p, V, K, I); luoi(p, V.map(([x, y, z]) => [x, y - .07, z]), K.map(() => col('#e9a93a')), I.flatMap((_, i) => (i % 3 ? [] : [I[i], I[i + 2], I[i + 1]]))); for (const s of [-1, 1]) ong(p, L.map(([x, y]) => [x, y + .78, Z + s * 1.18, .13]), { n: 12, seg: 4, c: CORAL }); hop(p, -36.5, Z, 14, 2.6, 4); }
    for (const [x, z, r] of [[-63.5, -23, .4], [-62, -23.4, .4], [-60.5, -23.8, .45], [-59, -24.6, .5], [-57.5, -25.4, .55]]) chan(p, x, z, r, 1.6);
    // sàn trên lưng và thang
    p.box(-46, 7.95, Z, 4.6, .2, 2.9, WOOD); for (const s of [-1, 1]) if (s < 0) { p.box(-46, 9, Z - 1.4, 4.6, .14, .14, WOOD2); for (const x of [-48.2, -46, -43.8]) p.box(x, 8.1, Z - 1.4, .16, 1, .16, WOOD2); } for (const s of [-1, 1]) p.box(-46.8 + s * .75, -.1, Z + 4.6, .16, 9.1, .16, WOOD2, { rx: -.37 }); for (let i = 1; i < 11; i++) p.box(-46.8, i * .78, Z + 4.6 - i * .302, 1.5, .13, .16, i % 2 ? CORAL : SUN); hop(p, -46.8, Z + 3.4, 1.8, 2.8, 5);
    // sọ to nằm trên cát, cười
    p.at(-54.5, 0, -14.5, .5, q => { const S = ong(q, [[0, 1.6, -1.7, .5], [0, 1.9, -.6, 1.35, 1.3], [0, 1.6, .9, 1.2, 1.05], [0, 1.15, 2.4, .85, .7], [0, 1, 3.2, .1]], { n: 12, seg: 10, c: BONE, bung: BONE2 }); for (const s of [-1, 1]) { hat(q, s * 1, 2.35, .3, .48, '#8a6a55', { sx: .6 }); hat(q, s * .34, 1.55, 2.7, .16, '#8a6a55'); } cuoi(q, S, .45, -.1, -.45, .07, '#8a6a55'); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) q.box(s * (.95 - i * .13), .55, .9 + i * .42, .16, .34, .2, '#fffdf4'); chan(q, 0, .3, 1.7, 3); chan(q, 0, 2.2, 1, 2); });
    // lều nghiên cứu, thùng, xẻng, dây rào, thảm xương đang cọ
    p.at(-60.5, 0, -7.5, .9, q => { q.cyl(0, 0, 0, 3, 3.6, '#fff0d2', { r2: 1.5, seg: 8 }); for (const i of [0, 1, 3, 4, 6]) q.box(cos(i * PI / 4) * 2.94, 0, sin(i * PI / 4) * 2.94, .2, 3.8, .2, CORAL, { rz: cos(i * PI / 4) * .4, rx: -sin(i * PI / 4) * .4 }); q.cone(0, 3.5, 0, 2.1, 1.6, CORAL, { seg: 8 }); q.box(0, 0, 2.8, 1.5, 2.2, .5, '#8a6a55', { rx: -.38 }); q.box(0, 5, 0, .1, 1, .1, WOOD2); q.box(.5, 5.5, 0, .9, .5, .06, SUN); chan(q, 0, 0, 2.9, 4); });
    p.at(-55, 0, -3.6, .2, q => { q.box(0, 0, 0, 1.7, 1.2, 1.2, WOOD); q.box(0, 1.2, 0, 1.8, .12, 1.3, '#d9a66c'); q.box(1.5, 0, .3, 1.1, .8, 1, '#c9935c'); cucdaNho(q, 0, 1.3, 0, .4); hop(q, .5, 0, 3, 1.4, 1.4); for (const [x, c] of [[-1.6, CORAL], [-2.2, '#5fb8f3']]) { q.cyl(x, 0, 0, .06, 1.8, WOOD2, { seg: 5, rz: .12 }); q.box(x, 0, 0, .5, .6, .1, '#8f9bb0'); q.box(x - .2, 1.8, 0, .45, .1, .12, c); } });
    for (const [x, z, r] of [[-31.5, -17.5, .5], [-59, -18, .6]]) p.at(x, .1, z, x, q => cucdaNho(q, 0, .2, 0, r));
    for (const [a, b, c, d] of [[-52, -16.8, -48.4, -17], [-44, -17.1, -36, -16.6]]) { for (const [x, z] of [[a, b], [c, d]]) { p.cyl(x, 0, z, .12, 1.1, CORAL, { seg: 6 }); chan(p, x, z, .25, 1); } const L = hyp(c - a, d - b); p.box((a + c) / 2, .85, (b + d) / 2, L, .06, .06, '#ffffff', { ry: -Math.atan2(d - b, c - a) }); hop(p, (a + c) / 2, (b + d) / 2, L, .3, 1); }
    // bạn nhí trượt máng
    p.part(-44, 8.6, Z, q => q.at(0, 0, 0, PI / 2, e => { hat(e, 0, .1, 0, .55, '#7fd08a', { k: 2, sz: 1.2 }); ong(e, [[0, .3, -1.6, .04], [0, .15, -1, .18], [0, .1, -.3, .4]], { n: 5, seg: 6, c: '#7fd08a' }); hat(e, 0, .85, .25, .5, '#7fd08a', { k: 2 }); hat(e, 0, .72, .62, .32, '#eef7c4', { k: 2, sy: .8 }); for (const s of [-1, 1]) { mat(e, s * .3, 1.02, .58, .14, s * .5); hat(e, s * .58, .7, .1, .16, '#7fd08a', { sy: 2, rz: s * -.9 }); hat(e, s * .3, -.1, .75, .18, '#5fb870', { sz: 1.5 }); } for (let i = 0; i < 3; i++) e.cone(0, 1.2 - i * .35, -.1 - i * .3, .15, .32, '#ff9f5a', { seg: 4, rx: -.6 }); }), (g, t) => { const k = t % 7, u = clamp((k - 1.2) / 2.3, 0, 1), e = u * u * (1.5 - .5 * u), q = cr([[-44, 8.6], [-42.4, 8.25], [-40, 6.55], [-37.6, 4.55], [-35.2, 2.7], [-33, 1.45], [-31, .97], [-29.4, .85]], e), h = k > 3.7 && k < 6.2 ? Math.abs(sin((k - 3.7) * 5)) * .9 : 0, s = k < .5 ? k * 2 : k > 6.4 ? Math.max(.01, (7 - k) / .6) : 1; const x = sm(3.45, 3.75, k); g.position.set(q[0] + x * .9, q[1] + h - x * .3, Z); g.rotation.z = (-.55 * sin(u * PI) - .1) * sm(0, .12, u) * sm(1, .8, u); g.scale.setScalar(Math.max(.01, s)); });
    [[-62, -38.5, 7.2], [-34, -39, 6.4]].forEach(a => duongxi(p, ...a)); duoingua(p, -47.6, -39.5, 5.6); [[-54, -38, 1.2], [-41, -38.5, 1.1], [-63.5, -1.8, 1]].forEach(a => buixi(p, ...a)); hoa(p, -58, -35.4, 6, 3); da(p, -43, -37, 1.1, '#d3bd92'); da(p, -30, -21.5, .8, '#d3bd92'); da(p, -64, -20, 1.2, '#d3bd92'); den(p, -30.2, -13.2, -PI / 2); but(p, -31, 1.1, -33.4, 4, .95, 'CẦU TRƯỢT XƯƠNG', .5); for (const s of [-1, 1]) p.box(-31 + s * 1.3, 0, -33.5 - s * .7, .16, 1.2, .16, WOOD2);
  });
  function cucdaNho(p, x, y, z, r) { const L = []; for (let i = 0; i <= 12; i++) { const a = i * .95, k = r * (.12 + i * .073); L.push([x + cos(a) * k, y + r + sin(a) * k, z, k * .4]); } ong(p, L, { n: 16, seg: 4, c: '#d99a6a', mau: (c, u) => (Math.round(u * 16) % 2 ? c.lerp(col('#f2cf9b'), .8) : c) }); }

  // ===== (1,2) bạn Mào Dài và con, bảng bản đồ =====
  manh(1, 2, p => {
    san(p, 2);
    co(p, -15, -24, 6.5, 1); co(p, 15, -30, 5.5, 3); co(p, -17, -8, 4, 5); mon(p, [[-7.6, 0, 2.2], [-14, .3, 2.2], [-24.4, -.4, 2.2]], 6);
    for (let i = 0; i < 7; i++) dau(p, -5.4 + i * 1.8, (i % 2 ? .75 : -.75), PI / 2, .85, '#fff3c9', .05);          // vạch sang đường hình dấu chân
    const X = -15.4, Z = -23.5, ry = .55, s = 1.08, c = '#4fb5a5', d = '#2f8f8a', b = '#f3f4cf', e = '#ff8a6b';
    p.at(X, 0, Z, ry, q => {
      const S = ong(q, [[0, 2.6, -5.6, .08], [0, 2.8, -4, .45, .6], [0, 3, -2, .95, 1.1], [0, 3.3, -.2, 1.3, 1.4], [0, 3.8, 1, .95, 1], [0, 4.7, 1.7, .6], [0, 5.6, 2, .5]], { n: 22, seg: 11, c, bung: b, lung: d });
      for (const k of [-1, 1]) { ong(q, [[k * .75, 3.4, -.7, .75, .95], [k * 1, 2.2, -.2, .55, .7], [k * .95, 1.2, -.75, .32], [k * .95, .35, -.5, .3], [k * .95, .1, -.3, .42, .2]], { n: 9, seg: 8, c }); hat(q, k * .75, 3.42, -.72, .84, c, { k: 2, sy: 1.02 }); hat(q, k * .7, 3.42, 1.18, .31, c); hat(q, k * .95, .16, .1, .4, c, { sy: .5, sz: 1.5 }); for (const t of [-1, 0, 1]) hat(q, k * .95 + t * .22, .12, .62, .11, CREAM, { k: 0 }); ong(q, [[k * .7, 3.4, 1.2, .28], [k * .95, 2.6, 1.7, .2], [k * .8, 2.1, 2.2, .17]], { n: 4, seg: 6, c }); for (let i = 0; i < 6; i++) hat(q, ...S(.3 + i * .08, k > 0 ? .5 + (i % 2) * .35 : PI - .5 - (i % 2) * .35), .2, '#8fd9bd', { k: 0 }); }
      chan(q, 0, -.5, 1.5, 5); chan(q, 0, -2.6, .9, 4);
    }, s);
    dauGat(p, ...(([x, z]) => [x, 5.6 * s, z])(W2(X, Z, ry, 0, 2, s)), ry, s, q => { const S = ong(q, [[0, -.2, -.1, .42], [0, .25, .5, .6], [0, .1, 1.3, .48, .42], [0, -.1, 1.9, .52, .24], [0, -.16, 2.3, .4, .12], [0, -.16, 2.45, .05]], { n: 12, seg: 10, c, bung: b }); ong(q, [[0, .5, .9, .22], [0, .95, .1, .3], [0, 1.35, -1, .3], [0, 1.45, -2, .24], [0, 1.4, -2.5, .06]], { n: 9, seg: 7, c: e, lung: '#ffc05a' }); for (const k of [-1, 1]) { mat(q, k * .48, .42, .72, .19, k * .9); hat(q, k * .2, .1, 2, .05, d, { k: 0 }); hat(q, k * .5, 0, 1.1, .13, '#ff9fa8', { k: 0 }); } cuoi(q, S, .55, 0, -.35, .035); }, .07, .8);
    chan(p, -11.8, -18.5, .8, 2.5);
    p.part(-11.8, 0, -18.5, q => q.at(0, 0, 0, -2.4, g => { ong(g, [[0, 1, -2, .05], [0, 1.1, -1.2, .3], [0, 1.25, -.2, .55], [0, 1.7, .45, .36], [0, 2.1, .7, .45], [0, 2.05, 1.25, .34], [0, 1.95, 1.6, .28, .1], [0, 1.95, 1.7, .04]], { n: 14, seg: 9, c: '#7fd6c3', bung: b }); ong(g, [[0, 2.4, .8, .14], [0, 2.7, .2, .13], [0, 2.72, -.2, .04]], { n: 4, seg: 5, c: e }); for (const k of [-1, 1]) { mat(g, k * .36, 2.25, .9, .15, k * .8); g.cyl(k * .35, 0, 0, .17, 1, '#7fd6c3', { seg: 6, r2: .25, open: true }); hat(g, k * .35, .1, .15, .2, CREAM, { k: 0, sy: .5, sz: 1.4 }); } }), (g, t) => { const k = Math.max(0, sin(t * 1.1)); g.position.y = Math.abs(sin(t * 6)) * .5 * k; g.rotation.y = sin(t * .55) * .35; });
    // bản đồ thung lũng
    p.at(13.4, 0, -12.2, -.1, q => { for (const s of [-1, 1]) { ong(q, [[s * 2.3, 0, 0, .3], [s * 2.35, 1.8, 0, .2], [s * 2.2, 3.7, 0, .24]], { n: 4, seg: 6, c: WOOD2 }); } q.box(0, .95, 0, 4.5, 2.5, .16, WOOD); q.sign(0, 1.05, .12, '<svg viewBox="0 0 176 96"><rect width="176" height="96" rx="8" fill="#e9f3c4"/><path d="M0 48H176" stroke="#8a90a0" stroke-width="7"/><path d="M12 62Q60 78 96 60T170 74" stroke="#6cc7ea" stroke-width="7" fill="none"/><path d="M52 36L70 8L88 36Z" fill="#a06f60"/><circle cx="70" cy="6" r="4" fill="#ffb3d1"/><circle cx="78" cy="3" r="3" fill="#bfe9ff"/><path d="M112 34q-3-26 8-26q8 0 6 6q-6-2-5 14q12-4 16 6z" fill="#6f9be3"/><ellipse cx="28" cy="26" rx="8" ry="11" fill="#fff" stroke="#e8a33d" stroke-width="3"/><ellipse cx="150" cy="22" rx="12" ry="6" fill="#ff9f7e"/><circle cx="96" cy="48" r="6" fill="#ff5d5d" stroke="#fff" stroke-width="2"/></svg>', { w: 4.2, h: 2.3, svg: true, board: false }); q.roof(0, 3.55, 0, 1.7, .8, 5.6, '#7bb55a', { ry: PI / 2 }); hop(q, 0, 0, 5, .5, 3); });
    duongxi(p, 16.5, -36, 6.2); duongxi(p, -18.5, -38, 6.6); vantue(p, 18.5, -25, 1.1); [[12, -29, 1], [-11.5, -34, 1], [19.5, -18, 1], [-19.5, -13, 1.1], [11, -39.5, .9]].forEach(a => buixi(p, ...a)); ghe(p, 18.6, -13, -.2); hoa(p, 12, -22, 8, 3.6); hoa(p, -18, -6.5, 7, 3); hoa(p, -11, -39, 6, 3); da(p, 10.6, -33.5, 1); da(p, -10.8, -11, .9); den(p, 9.6, -17, PI / 2); den(p, -9.8, -5, -PI / 2); den(p, -9.8, -29, -PI / 2);
  });

  // ===== (2,2) ổ trứng khổng lồ =====
  manh(2, 2, p => {
    const X = 48.5, Z = -28; san(p, 3); co(p, 48, -28, 13, 2); co(p, 61, -10, 5, 1); vat(p, 50, -7, 11.2, 6.6, [[1, '#a5cb66'], [.94, '#c9e288']], .0165, 22, 2); mon(p, [[29, -14, 2.4], [27.4, -22, 2.4], [26.6, -32, 2.4], [26, -42, 2.4]], 10); mon(p, [[28, -19, 2.1], [32, -20, 2.1], [36.4, -20.6, 2.2]], 6); nut(p, 36.2, -20.4, 2.7); mon(p, [[36.6, -4, 2.2], [40, -5.4, 2.2], [42, -6.5, 2.2]], 4);
    // tổ: đáy rơm, vòng cành đan
    nui(p, X, Z, [[8.6, 0, '#b98a4a'], [9, .9, '#c99a55'], [8.4, 1.9, '#d9b068'], [6.9, 2, '#e8c883'], [5.8, .9, '#d9b068'], [0, .8, '#ecd193']], 22, { go: .05 });
    for (let i = 0; i < 52; i++) { const a = i * 2 * PI / 26 + (i > 25 ? .12 : 0), k = i > 25 ? 7.6 + R(i, 1) * .8 : 8.7 + R(i, 1) * .5, y = i > 25 ? 1.5 + R(i, 2) * .7 : .2 + R(i, 2) * 1; p.box(X + cos(a) * k, y, Z + sin(a) * k, 3 + R(i, 3) * 1.6, .32, .34, ['#a9783f', '#d9b068', '#8a5a34', '#c99a55'][i % 4], { ry: -a + PI / 2 + (R(i, 4) - .5) * .7, rz: (R(i, 5) - .5) * .5 }); }
    for (let i = 0; i < 7; i++) tau(p, X + cos(i) * 7.4, 1.8, Z + sin(i) * 7.4, i + 1.3, 2, .6, .9, 5, .4, LEAF, TIP); chan(p, X, Z, 8.9, 3);
    trung(p, X - 3.2, .7, Z - 1.6, 1.85, '#ffe3cf', '#ff9a7a', { seg: 12, rz: .12, n: 7 }); trung(p, X + 3.4, .7, Z - 1.4, 1.9, '#dff0ff', '#7fb8ee', { seg: 12, rz: -.14, n: 7 }); trung(p, X + .2, .7, Z - 3.6, 2.1, '#efe6ff', '#b79af0', { seg: 12, n: 7 }); trung(p, X - 2.4, .7, Z + 3, 1.5, '#fff3c4', '#ffc23e', { seg: 10, rz: .15, n: 6 });
    // trứng đang nở: nửa vỏ dưới răng cưa
    const vo2 = (q, y0, r, len, c, k) => { const V = [], K = [], I = [], s = 16; for (let j = 0; j <= 4; j++) for (let i = 0; i < s; i++) { const a = i / s * 2 * PI, b = j / 4 * (PI * .5 + (j === 4 ? (i % 2 ? .32 : -.02) : 0)), x = sin(b) * r, y = y0 + len * (1 - cos(b)); V.push([cos(a) * x, y, sin(a) * x]); K.push(mix(c, CREAM, j / 4)); } for (let j = 0; j < 4; j++) for (let i = 0; i < s; i++) { const a = j * s + i, b = j * s + (i + 1) % s; I.push(a, a + s, b, b, a + s, b + s, a, b, a + s, b, b + s, a + s); } luoi(q, V, K, I, { N: V.map(v => { const l = hyp(v[0], v[2]) || 1; return [v[0] / l * .8, .6, v[2] / l * .8]; }) }); };
    p.at(X + 1.7, .7, Z + 2.7, 0, q => { vo2(q, 0, 1.9, 2.3, '#ffd3e4', 1); for (let i = 0; i < 6; i++) q.at(0, 0, 0, i * 1.05, e => hat(e, 0, 1.3 + (i % 2) * .5, 1.78 - (i % 2 ? 0 : .12), .28, PINK, { sz: .3 })); });
    p.part(X + 1.7, 2.4, Z + 2.7, q => { q.ball(0, 0, 0, 1.25, '#8fd66f', { seg: 12, sy: 1.1 }); q.ball(0, -.1, .35, 1, '#f3f8c9', { seg: 10, sy: 1.1 }); q.ball(0, 1.75, .1, 1.15, '#8fd66f', { seg: 14 }); q.ball(0, 1.45, .75, .8, '#a9e283', { seg: 12, sy: .72 }); for (const s of [-1, 1]) { mat(q, s * .5, 2.1, .95, .3, s * .3); hat(q, s * .86, 1.5, .85, .2, '#ff9fa8', { sz: .5 }); hat(q, s * .25, 1.62, 1.48, .06, '#4f9a45', { k: 0 }); hat(q, s * 1.15, .55, .75, .26, '#8fd66f', { sz: 1.7 }); } q.raw(mem('cuoi', T => new T.TorusGeometry(.32, .05, 5, 10, PI)), 0, 1.42, 1.5, 1, 1, 1, '#7a3f56', { rz: PI }); for (let i = 0; i < 3; i++) q.cone(0, 2.75 - i * .35, -.1 - i * .5, .22, .5, '#ffb23e', { seg: 5, rx: -.3 - i * .5 }); q.ball(0, 2.72, .15, .85, '#ffd3e4', { seg: 9, sy: .4 }); for (let i = 0; i < 7; i++) { const a = i * .9; q.cone(cos(a) * .72, 2.72, .15 + sin(a) * .72, .26, .42, '#ffd3e4', { seg: 4, rx: PI }); } }, (g, t) => { const k = sin(t * .7); g.position.y = 2.1 + sm(-.4, .5, k) * .8; g.rotation.y = -.35 + sin(t * .9) * .35; g.rotation.z = sin(t * 1.7) * .07; });
    // thang dây và biển
    p.at(38.4, 0, -21, -.5, q => { but(q, 0, 1.1, 0, 3.2, .95, 'Ổ TRỨNG TO', 0); for (const s of [-1, 1]) q.box(s * 1.2, 0, -.1, .16, 1.2, .16, WOOD2); });
    [[62, -38, 7.6], [63, -20, 6.4]].forEach(a => duongxi(p, ...a)); vantue(p, 33, -29, 1.15); [[41, -40, 1.2], [54, -39.4, 1.2], [60, -14.5, 1], [64, -4, 1.1]].forEach(a => buixi(p, ...a)); hoa(p, 32, -24, 7, 3); hoa(p, 60.5, -1.6, 7, 3); da(p, 57.5, -17.6, 1.2); da(p, 30, -38, 1.1); ghe(p, 36.8, -10.5, .9); den(p, 33.6, -13.4, 0); den(p, 62.4, -11, -PI / 2);
    buoc(p, [[38, -13], [44, -17], [52, -17], [58, -14]], 6, 1.1, '#93b955', .03);
  });

  // ===== (0,3) hồ của bạn Cổ Cong =====
  const HX = -47, HZ = 21;
  manh(0, 3, p => {
    vat(p, HX, HZ, 16, 14, [[1, '#d9c184'], [.93, SAND], [.84, '#a8e4ec'], [.7, '#6fcbe8'], [.4, '#4fb4dd']], .03, 30, 1.5); dai(p, [[-31, 42.5, 2.5], [-31.8, 38, 2.6], [-34, 34, 2.8], [-36.4, 31, 3], [-39.6, 27.4, 3.2]], .0395, [SAND, '#76cee9'], ['#7ed0ea', '#6ac8e6'], 12, .74);
    mon(p, [[-26, 0, 2.4], [-25, 10, 2.4], [-26, 22, 2.4], [-25.2, 32, 2.4], [-25.6, 42, 2.4]], 12); mon(p, [[-24, 12, 2], [-29, 13, 2], [-32, 13.6, 2]], 4);
    chan(p, HX, HZ, 9.4, .5); for (const [x, z, r] of [[-54, 20, 5], [-41, 18.5, 5], [-49, 27, 4.6], [-45, 14.6, 4.6], [-41.4, 24.5, 4], [-52, 14.4, 3.6], [-53, 11.8, 2.2]]) chan(p, x, z, r, .5);
    // cầu gỗ ra hồ, thuyền lá
    for (let i = 0; i < 9; i++) p.box(-32.4 - i * .92, .14, 13.8 + i * .28, .82, .16, 3, i % 2 ? '#c9935c' : '#d9a66c', { ry: -.3 }); for (const [x, z] of [[-33, 12.3], [-32.2, 15.5], [-39.4, 14.4], [-38.6, 17.5]]) { p.cyl(x, 0, z, .18, 1.3, WOOD2, { seg: 6 }); hat(p, x, 1.35, z, .24, SUN, { k: 0 }); chan(p, x, z, .25, 1.2); }
    for (const [x, z, r, f] of [[-57, 26, 1.3, 1], [-55, 28.4, .95, 0], [-38.6, 24, 1.1, 1], [-40, 12, .9, 0], [-50.5, 11.4, 1.2, 1], [-58.5, 16.5, 1, 0]]) { p.raw(mem('sen', T => new T.CircleGeometry(1, 12, .3, 5.7).rotateX(-PI / 2)), x, .07, z, r, 1, r, '#5fb85c', { flat: 1, ry: x }); if (f) for (let i = 0; i < 6; i++) hat(p, x + cos(i * 1.05) * .25, .32, z + sin(i * 1.05) * .25, .24, i % 2 ? '#ffb3d1' : '#ffd6e6', { k: 0, sy: 1.4 }); }
    for (let i = 0; i < 15; i++) { const a = .35 + i * .37; if (a > 5.3 && a < 6.2 || (a > .6 && a < 1)) continue; da(p, HX + cos(a) * 15.2, HZ + sin(a) * 13, .55 + R(i, 3) * .55, i % 2 ? STONE : '#cfc4b2'); }
    // Cổ Cong bơi vòng: lưng, cổ, đầu, đuôi, vây
    p.part(HX, .05, HZ, q => q.at(5.6, 0, 0, 0, e => { const c = '#57a6d9', d = '#3b7fc4', b = '#eaf6ff', S = ong(e, [[0, .1, -4.2, .06], [0, .3, -3, .3], [0, .35, -1.4, 1], [0, .5, .3, 1.35, 1.1], [0, .7, 1.7, .8], [0, 1.7, 2.6, .5], [0, 3.2, 2.9, .4], [0, 4.5, 2.7, .38], [0, 5.2, 3.1, .55, .5], [0, 5, 3.9, .45, .36], [0, 4.9, 4.4, .06]], { n: 32, seg: 11, c, bung: b, lung: d }); for (const k of [-1, 1]) { mat(e, k * .46, 5.35, 3.3, .18, k * .9); hat(e, k * .48, 5.02, 3.5, .12, '#ff9fa8', { k: 0 }); hat(e, k * 1.7, .1, .8, .9, d, { sy: .2, sz: .55, ry: -k * .5 }); hat(e, k * 1.4, .1, -1.6, .6, d, { sy: .2, sz: .55, ry: -k * .5 }); } cuoi(e, S, .9, .1, -.3, .035); for (let i = 0; i < 6; i++) hat(e, ...S(.24 + i * .05, i % 2 ? 1 : PI - 1), .22, d, { k: 0 }); hat(e, 0, 1.75, .1, .4, '#ffd84d', { sz: 1.2 }); hat(e, 0, 2.15, .35, .26, '#ffd84d'); hat(e, 0, 2.1, .64, .12, '#ff8a2b', { k: 0, sy: .5 }); }, .95), (g, t) => { g.rotation.y = -t * .13; g.position.y = .05 + sin(t * 1.4) * .1; });
    // cá nhảy
    p.part(HX - 3, -1.2, HZ + 5, q => { ong(q, [[-.9, 0, 0, .05, .3], [-.5, 0, 0, .1, .14], [0, 0, 0, .2, .32], [.5, 0, 0, .15, .22], [.75, 0, 0, .03]], { n: 8, seg: 7, c: '#ff9f5a', bung: '#fff3cf' }); for (const s of [-1, 1]) hat(q, .45, .08, s * .15, .06, INK, { k: 0 }); }, (g, t) => { const u = (t % 5) / 1.3; g.position.set(HX - 5 + u * 4, u < 1 ? -.6 + 9.6 * u * (1 - u) : -1.2, HZ + 5); g.rotation.z = 1.1 - u * 2.2; });
    laurong(p, -60.6, 12, 5); laurong(p, -56, 35.4, 5, 2); laurong(p, -37, 9.4, 4); laurong(p, -44, 35.2, 5); laquat(p, -62, 32.5, 1); [[-62, 37.5, 7]].forEach(a => duongxi(p, ...a)); duongxi(p, -39, 4, 5.4); thongco(p, -61, 4.5, 12.5); vantue(p, -40, 39, 1); [[-50, 4, 1.1], [-32, 5.4, 1], [-30.5, 24, 1], [-63.6, 24, 1], [-44.5, 4.4, .9], [-52, 38, 1]].forEach(a => buixi(p, ...a)); hoa(p, -55, 4.4, 8, 4); hoa(p, -30, 19, 6, 2.4); hoa(p, -34, 39.5, 6, 3); ghe(p, -30.4, 8.4, -.9); den(p, -30.2, 16.6, -PI / 2); but(p, -30.4, .9, 28.4, 3.2, .9, 'HỒ CỔ CONG', .5); p.box(-30.4, 0, 28.3, .18, 1, .18, WOOD2, { ry: .5 });
  });

  // ===== (1,3) vòng đá đón nắng, quầy vỏ trứng =====
  manh(1, 3, p => {
    san(p, 1);
    co(p, -15, 23, 6, 2); co(p, 15.5, 30, 6, 3); co(p, 14, 14, 3.6, 1);
    vat(p, -15, 23, 6, 6, [[1, '#d9c184'], [.9, '#efe2c8'], [.35, '#f7cf6b']], .022, 20, 2);
    for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9 + .2, x = -15 + cos(a) * 5, z = 23 + sin(a) * 5, h = 1.7 + (i % 3) * .55; if (i === 0 || i === 4) continue; p.raw(daG(1, i % 4), x, h * .5, z, .62, h * .62, .5, i % 2 ? STONE : '#c9b9a0', { ry: -a, top: '#e2dbcf' }); chan(p, x, z, .6, h); flat(p, -15 + cos(a) * 3.5, 23 + sin(a) * 3.5, .3, .3, ['#ff8a6b', SUN, '#7fc8f0'][i % 3], .05, 6); }
    p.at(-15, 0, 23, .5, q => { q.cyl(0, 0, 0, 1.25, .5, STONE, { seg: 10 }); q.cyl(0, .5, 0, 1.05, .16, '#e8dfcf', { seg: 10 }); q.raw(mem('kim', T => new T.ExtrudeGeometry(new T.Shape([[-.7, 0], [.8, 0], [-.7, 1.7]].map(a => new T.Vector2(...a))), { depth: .14, bevelEnabled: false })), 0, .64, -.07, 1, 1, 1, '#ff9f5a'); chan(q, 0, 0, 1.25, 1.5); });
    // quầy hình vỏ trứng
    p.at(15.6, 0, 27, -PI / 2 + .25, q => { const c = '#fff0d6'; q.raw(mem('votrung', T => new T.SphereGeometry(1, 18, 10, PI * .72, PI * 1.56)), 0, 2.6, 0, 2.7, 3.5, 2.5, c, { top: '#fffaf0' }); q.raw(mem('votrung2', T => { const g = new T.SphereGeometry(1, 18, 10, PI * .72, PI * 1.56), I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } const N = g.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); return g; }), 0, 2.6, 0, 2.6, 3.4, 2.4, '#ffd9a8', { flat: 1 }); q.soft(0, 0, 2.05, 4, 1.25, .8, '#6dc27f', { b: .2 }); q.box(0, 1.22, 2.05, 4.3, .16, 1.1, CREAM); q.awning(0, 3.4, 1.6, 4.6, 1.6, CORAL, CREAM); but(q, 0, 4.1, 2.2, 3.6, .95, 'NƯỚC LÁ MÁT', 0); for (let i = 0; i < 3; i++) { const x = -1.3 + i * .75; q.cyl(x, 1.38, 2.1, .2, .5, ['#7ed957', '#ffcb45', '#ff9ec4'][i], { seg: 7, r2: .26 }); q.cyl(x + .1, 1.7, 2.1, .03, .5, '#ffffff', { seg: 4, rz: -.2 }); } trung(q, 1.35, 1.36, 2.05, .32, '#dff3ff', '#5fb8f3', { n: 4, seg: 7 }); for (const [a, b, r] of [[-2.35, 2.2, .4], [2.3, 3.3, .36], [-1.8, 4.3, .3]]) hat(q, a, b, .7, r, '#ffb98f', { sx: .4 }); hop(q, 0, .3, 5.2, 4.6, 5); });
    for (const [x, z] of [[11.4, 21.8], [18.6, 19]]) p.at(x, 0, z, 0, q => { q.cyl(0, 0, 0, .3, .75, WOOD2, { seg: 6 }); q.cyl(0, .75, 0, .95, .16, '#efcf9b', { seg: 10 }); chan(q, 0, 0, .95, 1); for (const s of [-1, 1]) { hat(q, s * 1.6, .28, .2, .42, s < 0 ? CORAL : '#7fc8f0', { sy: .8 }); } });
    // bướm lớn bay trên hoa
    hoa(p, 13.6, 36.5, 12, 6); p.part(13.5, 2.2, 36.5, q => { for (const [x, z, c, d, y] of [[1.6, 0, '#ff9f5a', '#ffe08a', 0], [-1.3, .8, '#8fb7f0', '#e2efff', .7]]) q.at(x, y, z, x, e => { ong(e, [[0, 0, -.35, .04], [0, 0, 0, .08], [0, .03, .35, .06]], { n: 4, seg: 5, c: INK }); for (const s of [-1, 1]) { mang(e, [[0, 0, .1], [s * .75, .25, .6], [s * .95, .3, .15], [s * .3, .1, -.05]], c, d); mang(e, [[0, 0, 0], [s * .6, .2, -.1], [s * .5, .2, -.55], [s * .1, 0, -.25]], d, c); } }); }, (g, t) => { g.rotation.y = t * .6; g.position.y = 2.2 + sin(t * 1.9) * .6; vo(g, t, (P, B) => { const f = .6 + sin(t * 11) * .9; for (let i = 0; i < P.length; i += 3) { const k = B[i + 1] > .35 ? .7 : 0; P[i + 1] = k + (B[i + 1] - k) * f; } }); });
    duongxi(p, -18, 38, 6.4); duongxi(p, 19, 40.4, 5.6); laquat(p, -17.5, 10, 1.15); [[-11, 13.6, 1], [-19.6, 31, 1], [11, 40, 1], [19.6, 13.8, 1], [-11.6, 33, 1], [19.8, 34, .9]].forEach(a => buixi(p, ...a)); hoa(p, -13, 7, 7, 4); hoa(p, 15.6, 11.6, 6, 3.6); da(p, -19.6, 16, 1.1); da(p, 10.6, 30.4, .8); ghe(p, 14, 14.4, .2); den(p, 9.8, 12, PI / 2); den(p, -9.8, 29.5, -PI / 2); den(p, 9.8, 33.5, PI / 2);
  });

  // ===== (2,3) bạn Cổ Dài khổng lồ gặm lá =====
  manh(2, 3, p => {
    const c = '#7aa2e6', d = '#5b82d4', b = '#fff4d8'; san(p, 0); co(p, 48, 22, 15, 1); co(p, 34, 36, 6, 2, '#9cc561'); mon(p, [[29, 14, 2.4], [26.8, 22, 2.4], [26, 32, 2.4], [26, 42, 2.4]], 9); mon(p, [[37.8, 1.6, 2.4], [44, 2.2, 2.4], [51, 2.4, 2.4], [57, 4.6, 2.4], [61.6, 8.4, 2.4]], 9)      /* đi xa bụng bạn Cổ Dài để máy quay của Bean không chui vào thân */; nut(p, 62, 8.8, 2.9);
    const vet = (e, u, a, x, y, z) => { const n = sin(x * 1.1 + z * .7) * sin(y * 1.3 + x * .4) * sin(z * 1.2 - y * .6); if (sin(a) > -.1) e.lerp(col(d), sm(.12, .4, n) * .8); };
    const S = ong(p, [[45, 2.4, 38.6, .1], [51, 1.35, 40, .42], [57.6, 1.7, 38.8, .75], [62.6, 3.2, 34.4, 1.2], [62.8, 5.8, 28.6, 1.9], [59, 8, 24.8, 3], [53.6, 9.2, 22.8, 4.1, 4.2], [47.6, 9.5, 21.8, 4.4, 4.5], [42.6, 9.7, 21.2, 3.7], [39.4, 11, 20.8, 2.65], [37.6, 13, 20.5, 2.05], [36.9, 14.2, 20.5, 1.5]], { n: 38, seg: 16, c, bung: b, lung: d, mau: vet, dung: true });
    for (const [x, z, h, dz] of [[43.4, 24.6, 9, -.7], [43.2, 18, 9, .7], [55, 26.6, 8.6, -.8], [54.4, 19.6, 8.6, .8]]) { ong(p, [[x, 0, z, 1.62], [x, .8, z, 1.5], [x + .1, 4, z + dz * .3, 1.5], [x + .2, h, z + dz, 1.95]], { n: 6, seg: 10, c, mau: (e, u) => { e.multiplyScalar(.88 + .12 * u); } }); for (const t of [-1, 0, 1]) hat(p, x - 1.35 + Math.abs(t) * .28, .42, z + t * .92, .46, '#fff3da', { k: t ? 0 : 1, sy: .85 }); chan(p, x, z, 1.75, 9); hop(p, x, z, 3.06, 3.06, 9); }
    for (const [x, z, r] of [[46, 38.6, .5], [48.5, 39.4, .6], [51, 40, .7], [53.4, 39.8, .8], [56, 39.3, .9], [58.6, 38, 1], [61, 36, 1.2], [62.4, 33.6, 1.2]]) chan(p, x, z, r, 3);
    // cổ và đầu đung đưa
    const px = 39.4, py = 10.6, pz = 20.8;
    p.part(px, py, pz, q => q.at(-px, -py, -pz, 0, e => {
      const N = ong(e, [[40, 10.2, 20.9, 2.3], [37.7, 12.9, 20.5, 2.1], [36, 16.2, 20.5, 1.6], [35.2, 19.8, 21, 1.32], [34.8, 22.8, 22, 1.2], [33.9, 24.8, 23.6, 1.32], [32.7, 25.2, 25.3, 1.62, 1.5], [31.6, 24.8, 26.9, 1.3, 1.12], [30.9, 24.4, 28.1, .8, .66], [30.6, 24.3, 28.6, .08]], { n: 34, seg: 13, c, bung: b, lung: d, mau: vet, dung: true });
      e.at(32.7, 25.2, 25.3, -.6, h => { for (const s of [-1, 1]) { mat(h, s * 1.32, .85, .5, .46, s * 1.05); hat(h, s * 1.38, -.15, 1.1, .3, '#ff9fb2', { sx: .5 }); hat(h, s * .32, .15, 3.1, .13, d, { k: 0 }); } }); cuoi(e, N, .76, .05, -.4, .085);
      for (let i = 0; i < 5; i++) tau(e, 30.8, 23.9, 28.3, .6 + i * .55, 1.6, -.1, .8, 5, .4, LEAF, TIP);
    }), (g, t) => { const a = sin(t * .42) * 1.5, k = sin(t * .31 + 1) * .9, n = sin(t * 2.4) * .14 * sm(.1, .7, sin(t * .42)); vo(g, t, (P, B) => { for (let i = 0; i < P.length; i += 3) { const u = clamp((B[i + 1] - .5) / 14, 0, 1.1), w = u * u; P[i] = B[i] + a * w; P[i + 2] = B[i + 2] + k * w; P[i + 1] = B[i + 1] - Math.abs(a) * .12 * w + n * w; } }); });
    // cây cổ thụ cho bạn ấy ăn
    ong(p, [[31.5, 0, 34.5, 1.5], [31.6, 1.5, 34.4, .95], [31, 8, 34, .72], [31.6, 15, 34.4, .6], [31, 21, 34, .42]], { n: 11, seg: 9, c: '#8d6847' }); chan(p, 31.5, 34.5, 1.35); for (const [a, h, l] of [[.3, 13, 4], [2.4, 15, 3.6], [4.4, 11.5, 3.6]]) ong(p, [[31.3, h, 34.2, .35], [31.3 + cos(a) * l * .6, h + 1.4, 34.2 + sin(a) * l * .6, .25], [31.3 + cos(a) * l, h + 3.2, 34.2 + sin(a) * l, .14]], { n: 4, seg: 6, c: '#8d6847' });
    [[31, 23.6, 34, 3.6], [34, 21.6, 35.4, 2.7], [28.4, 21.4, 35.6, 2.6], [31.4, 21.4, 31.6, 2.4], [35, 16.8, 35.4, 2], [28.4, 18.8, 36.8, 2], [32.6, 25.8, 35.6, 2.1]].forEach(([x, y, z, r], i) => p.ball(x, y, z, r, i % 2 ? '#4fae58' : '#3f9d55', { seg: 8, sy: .72, top: '#a4dc6a' }));
    // lá rơi
    p.part(31, 0, 30.5, q => { for (let i = 0; i < 9; i++) mang(q, [[0, 0, -.35], [.2, .04, 0], [0, 0, .4], [-.2, .04, 0]], TIP, '#e2f08a'); }, (g, t) => vo(g, t, (P, B) => { const m = P.length / 9; for (let i = 0; i < 9; i++) { const u = (t * .09 + R(i, 1)) % 1, x = (R(i, 2) - .5) * 5 + sin(u * 14 + i) * .9, y = 21 * (1 - u) + .15, z = (R(i, 3) - .5) * 4 + cos(u * 11 + i) * .7, a = u * 20 + i, k = u > .96 ? (1 - u) * 25 : 1; for (let j = i * m; j < (i + 1) * m; j += 3) { P[j] = x + (B[j] * cos(a) - B[j + 2] * sin(a)) * k; P[j + 1] = y + B[j + 1] + B[j] * sin(a * 1.3) * .8 * k; P[j + 2] = z + (B[j] * sin(a) + B[j + 2] * cos(a)) * k; } } }));
    // chim nhỏ đậu trên lưng, vòng hoa ở chân
    for (const [u, k] of [[.62, 0], [.655, 1], [.58, 2]]) { const [x, y, z] = S(u, PI / 2); p.at(x, y + .3, z, k * 1.3 - .6, q => { hat(q, 0, .2, 0, .42, ['#ffd84d', '#ff9f7e', '#ffffff'][k], { sz: 1.3 }); hat(q, 0, .68, .3, .3, ['#ffd84d', '#ff9f7e', '#ffffff'][k]); q.cone(0, .66, .52, .1, .3, '#ff8a2b', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) hat(q, s * .16, .76, .5, .06, INK, { k: 0 }); }); }
    vat(p, 63.1, 4.1, 2.3, 2.2, [[1, '#d9b068'], [.7, '#ecd193']], .043, 12, 2); trung(p, 63.4, 0, 4.6, 1.05, '#ffe3cf', '#ff9a7a', { seg: 9, rz: -.16, n: 6, ry: -.8 }); trung(p, 62.3, 0, 3.1, .75, '#dff0ff', '#7fb8ee', { seg: 8, rz: .2, n: 5, ry: -.4 }); chan(p, 63.4, 4.6, 1.05, 2.6); chan(p, 62.3, 3.1, .75, 2);
    p.at(39.6, 0, 14.6, -.3, q => { but(q, 0, 1.1, 0, 3.4, .95, 'BẠN CỔ DÀI', 0); for (const s of [-1, 1]) q.box(s * 1.3, 0, -.1, .16, 1.2, .16, WOOD2); });
    duongxi(p, 63, 16.5, 5.6); [[38, 28.5, 1.1], [48, 31.6, 1.2], [36, 40, 1.1], [64.4, 13, .8], [34.6, 15.4, 1]].forEach(a => buixi(p, ...a)); hoa(p, 50, 6.9, 9, 5); hoa(p, 51, 34.6, 6, 3); da(p, 37.4, 33.6, 1.2); da(p, 59.6, 13.6, .9); ghe(p, 36.6, 10.8, 2.3); den(p, 33.6, 13.4, PI); den(p, 47, 13.2, PI); buoc(p, [[57.6, 10.6], [53, 9.8], [47, 9.4], [42.4, 7.2]], 6, 1.5, '#93b955', .03);
  });

  // ===== (0,4) cổng xương sườn, suối và đá nhảy =====
  const NUOC = '#7ed0ea', NUOC2 = '#a8e4ec';
  manh(0, 4, p => {
    co(p, -60, 47, 5, 1); co(p, -44, 62, 4, 3); co(p, -40, 81, 3, 1); vat(p, -52, 54, 11, 6.8, [[1, '#a5cb66'], [.94, '#c9e288']], .0165, 22, 5);
    dai(p, [[-21.5, 50.8, 2.7], [-24.5, 50.5, 2.7], [-28.5, 48, 2.6], [-30.6, 45, 2.5], [-31, 42, 2.5]], .036, SAND, NUOC, 10, .74); mon(p, [[-25.6, 42, 2.3], [-25.6, 45, 2.3], [-25.6, 48.2, 2.3]], 3); mon(p, [[-25.6, 53, 2.3], [-26.2, 59, 2.4], [-26, 65.8, 2.4]], 5); mon(p, [[-26, 78.2, 2.3], [-26, 84.4, 2.3]], 2); mon(p, [[-25, 58.6, 2.1], [-34, 58, 2.1], [-41, 55.6, 2.3]], 6); nut(p, -42, 55, 2.8);
    // đá nhảy và cầu ván phẳng qua suối
    for (let i = 0; i < 7; i++) p.box(-25.6, .07, 48.1 + i * .84, 4.6, .13, .76, i % 2 ? '#c9935c' : '#d9a66c'); for (const s of [-1, 1]) for (const z of [47.7, 53.6]) { p.cyl(-25.6 + s * 2.6, 0, z, .17, 1.2, WOOD2, { seg: 6 }); hat(p, -25.6 + s * 2.6, 1.3, z, .22, BONE, { k: 0 }); chan(p, -25.6 + s * 2.6, z, .25, 1.2); }
    for (const [x, z] of [[-31.4, 47.2], [-29.8, 46], [-28.4, 44.6]]) p.cyl(x, 0, z, .62, .2, '#d3cabb', { seg: 8 });
    // sáu cặp sườn ôm qua đường, sống lưng phía trên, sọ hiền ở đầu phía phố
    const Z = 72, SX = i => -60 + i * 4; ong(p, [[-65, 10.4, Z, .5], [-60, 11.6, Z, .75], [-50, 12.1, Z, .8], [-42, 11.2, Z, .65], [-36, 9.6, Z, .4], [-31, 9, Z, .12]], { n: 28, seg: 6, c: BONE, mau: (e, u) => (Math.round(u * 28) % 2 ? e.lerp(col(BONE2), .75) : e) });
    for (let i = 0; i < 6; i++) { const x = SX(i), h = 11.7 - Math.abs(i - 2) * .25; p.cone(x, h + .4, Z, .4, 1.5, BONE, { seg: 6 }); for (const s of [-1, 1]) { ong(p, [[x, h, Z, .5], [x + .1, h - .4, Z + s * 4.6, .52], [x + .25, h * .62, Z + s * 8.9, .5], [x + .4, h * .2, Z + s * 9.5, .46], [x + .4, -.1, Z + s * 9, .55]], { n: 8, seg: 6, c: BONE, lung: BONE2 }); chan(p, x + .4, Z + s * 9.2, .7, 6); } }
    p.at(-63.4, 9.6, Z, -PI / 2, q => { const S = ong(q, [[0, .4, -1.8, .6], [0, .9, -.4, 1.7, 1.5], [0, .5, 1.2, 1.5, 1.2], [0, -.1, 2.9, 1.05, .75], [0, -.25, 3.7, .1]], { n: 12, seg: 11, c: BONE, bung: BONE2 }); for (const s of [-1, 1]) { hat(q, s * 1.3, 1.3, .5, .55, '#8a6a55', { sx: .6 }); hat(q, s * .42, .4, 3.2, .18, '#8a6a55'); for (let i = 0; i < 5; i++) q.box(s * (1.2 - i * .16), -.75, .8 + i * .45, .18, .4, .22, '#fffdf4'); } cuoi(q, S, .45, -.1, -.45, .08, '#8a6a55'); });
    for (let i = 0; i < 5; i++) tau(p, SX(i) + .2, 10 - i * .1, Z + (i % 2 ? 6.6 : -6.6), i % 2 ? PI / 2 : -PI / 2, .7, -2, .6, 5, .34, LEAF, TIP); for (const x of [-54, -46]) { p.box(x, 9.1, Z, .05, 2.4, .05, WOOD2); hat(p, x, 8.8, Z, .5, '#fff3b0', { sy: 1.3 }); p.mark('lamp', x, 8.8, Z); }
    but(p, -36, .9, 62.4, 3.6, .95, 'ĐƯỜNG XƯƠNG SƯỜN', .3, { h: .85 }); p.box(-36, 0, 62.3, .18, 1, .18, WOOD2, { ry: .3 });
    // ếch cổ nhảy trên đá
    p.part(-29.8, .2, 46, q => { hat(q, 0, .42, 0, .55, '#8fd05a', { k: 2, sy: .8 }); hat(q, 0, .35, .2, .42, '#f1f8c4', { sy: .8 }); for (const s of [-1, 1]) { mat(q, s * .28, .9, .25, .18, s * .2); hat(q, s * .5, .2, -.1, .3, '#6fb84a', { sz: 1.4 }); hat(q, s * .3, .06, .5, .15, '#6fb84a', { k: 0, sy: .5 }); } }, (g, t) => { const k = (t * .5) % 4, i = k | 0, u = clamp((k - i - .5) * 2.4, 0, 1), P = [[-31.4, 47.2], [-29.8, 46], [-28.4, 44.6], [-29.8, 46], [-31.4, 47.2]], a = P[i], b = P[i + 1]; g.position.set(a[0] + (b[0] - a[0]) * u, .2 + sin(u * PI) * 1.3, a[1] + (b[1] - a[1]) * u); const c = P[(i + 3) % 4], h = Math.atan2(a[0] - c[0], a[1] - c[1]); let e = Math.atan2(b[0] - a[0], b[1] - a[1]) - h; e = Math.atan2(sin(e), cos(e)); g.rotation.y = h + e * sm(.05, .42, k - i); });
    // lá và bọt trôi trên suối
    hatNoi(p, -28, .07, 47, 8, '#ffffff', (i, t) => { const u = (t * .06 + i / 8) % 1, q = cr([[-21.5, 50.8], [-24.5, 50.5], [-28.5, 48], [-30.6, 45], [-31, 42.4]], u), w = sin(i * 2.3) * 1.2; return [q[0] + 28 + w * .5, 0, q[1] - 47 + w, .13 + (i % 3) * .05]; }, { seg: 5 });
    [[-63.4, 62.4, 6.2], [-37, 45, 6]].forEach(a => duongxi(p, ...a)); vantue(p, -34, 63.4, .95); laurong(p, -33.8, 49.4, 4); laurong(p, -28, 52.4, 3, 1.5); [[-42, 45, 1.1], [-47.6, 63.6, 1], [-56, 82.6, 1.1], [-38, 82, 1], [-47, 82.4, .9], [-55.5, 44.8, 1], [-41, 49, .9]].forEach(a => buixi(p, ...a)); hoa(p, -48.6, 46, 7, 3.6); hoa(p, -33, 53.6, 6, 3); hoa(p, -42, 81.6, 6, 3); da(p, -63.8, 53, 1.1); da(p, -28.4, 62.4, .9); den(p, -29, 55.4, -PI / 2);
  });

  // lội suối: chỗ nào nông thì bé đi qua được, nước gợn và bắn quanh chân (cầu ván thì khô)
  const LOI = [[[-8.2, 50.4], [-13, 49.6], [-18, 51.4], [-24.5, 50.5], [-28.5, 48], [-30.6, 45], [-31, 42], [-31.8, 38], [-34, 34], [-36.4, 31], [-39.6, 27.4]], [[8.2, 50.4], [12, 50.6], [17, 51.6], [22.5, 50], [29, 50.6], [35, 52.4], [41, 56.4], [45.5, 58.6]]];
  const oNuoc = (x, z) => { if (z > 46.8 && z < 54.4 && (Math.abs(x + 25.6) < 2.5 || Math.abs(x - 26) < 2.7)) return false; for (const L of LOI) for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], dx = b[0] - a[0], dz = b[1] - a[1], u = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); if (hyp(x - a[0] - dx * u, z - a[1] - dz * u) < 2) return true; } return false; };

  // ===== (1,4) suối chui qua đường, hoa khổng lồ =====
  manh(1, 4, p => {
    co(p, -15, 60, 5, 1); co(p, 15, 70, 6, 4); dai(p, [[22.5, 50, 2.7], [17, 51.6, 2.8], [12, 50.6, 2.6], [8.2, 50.4, 2.4]], .0395, SAND, NUOC, 8, .74); dai(p, [[-8.2, 50.4, 2.4], [-13, 49.6, 2.7], [-18, 51.4, 2.8], [-22.5, 50.8, 2.7]], .0395, SAND, NUOC, 8, .74);
    { let k = 0, l = 0; p.part(0, 0, 50, q => { for (let i = 0; i < 2; i++) q.raw(mem('gon', T => new T.RingGeometry(.86, 1, 16).rotateX(-PI / 2)), 0, 0, 0, 1, 1, 1, '#eafaff', { flat: 1 }); for (let i = 0; i < 8; i++) hat(q, 0, 0, 0, .12, '#f4fdff', { k: 0 }); }, (g, t) => {
      const P0 = C.player, V = C.VUNG.khunglong, x = P0.x - V.x, z = P0.z - V.z, uot = oNuoc(x, z); k += ((uot ? 1 : 0) - k) * .2; l += ((P0.v > 1 ? 1 : 0) - l) * .15; g.visible = k > .03; if (!g.visible) return; g.position.set(x, .06, z); const s = P0.car ? 1.9 : 1;
      vo(g, t, (P, B) => { const m = 34 * 3; for (let i = 0; i < 2; i++) { const u = (t * .8 + i / 2) % 1, r = (.45 + u * .85) * s * k * (u > .95 ? 0 : 1); for (let j = i * m; j < (i + 1) * m; j += 3) { P[j] = B[j] * r; P[j + 2] = B[j + 2] * r; } } const n = (P.length - 2 * m) / 8; for (let i = 0; i < 8; i++) { const u = (t * 1.7 + i * .39) % 1, a = i * 2.4, r = (.35 + u * .8) * s, e = k * l * (1 - u * .6); for (let j = 2 * m + i * n; j < 2 * m + (i + 1) * n; j += 3) { P[j] = cos(a) * r + B[j] * e; P[j + 1] = 3.4 * u * (1 - u) * l * s + B[j + 1] * e; P[j + 2] = sin(a) * r + B[j + 2] * e; } } });
    }); }
    // miệng cống đá hai bên đường
    for (const s of [-1, 1]) { p.at(s * 8.9, 0, 50.4, s * PI / 2, q => { for (let i = 0; i < 7; i++) { const a = PI * i / 6; q.raw(daG(0, i % 4), cos(a) * 2.5, .15 + sin(a) * 1.25, 0, .62, .5, .5, i % 2 ? STONE : '#cfc4b2', { rz: a }); } flat(q, 0, 0, .1, .1, INK, .04, 5); q.raw(mem('hoc', T => new T.CircleGeometry(1, 12, 0, PI)), 0, .06, .06, 2.2, 1.15, 1, '#3f6f8c', { flat: 1 }); }); hop(p, s * 9.2, 50.4, .8, 6, 1.6); }
    // ba bông mộc lan khổng lồ
    const bong = (x, z, h, r, c, c2) => { ong(p, [[x, 0, z, .3], [x + .3, h * .4, z + .1, .2], [x, h, z, .17]], { n: 6, seg: 6, c: '#5aa552' }); for (let i = 0; i < 3; i++) tau(p, x + .15, h * (.2 + i * .16), z, i * 2.2 + x, r * 1.3, .6, .9, 4, r * .42, '#4fa556', '#a4dc6a'); for (const [m, k, y, cc1] of [[6, 1, .02, c], [5, .7, .3, c2]]) for (let i = 0; i < m; i++) { const a = i / m * 2 * PI + k; p.at(x, h, z, -a, q => hat(q, r * .62 * k, r * (.12 + y), 0, r * .56 * k, cc1, { k: 1, sy: .3, sz: .74, rz: .45 + y, top: c2 })); } p.ball(x, h + r * .28, z, r * .24, '#ffcf4a', { seg: 8, sy: 1.1 }); chan(p, x, z, .35, 5); };
    bong(15, 70, 5.4, 2.7, '#ff9ec4', '#ffd0e2'); bong(18.4, 63.6, 3.8, 2, '#ffd7a0', '#fff0cf'); bong(11.8, 63.4, 3, 1.7, '#c3adf5', '#e8ddff'); bong(-15.6, 59.4, 4.2, 2.2, '#ffb08f', '#ffe0cf');
    // ong bông xù bay quanh hoa
    p.part(15, 6.6, 67, q => q.at(3.6, 0, 0, 0, e => { e.ball(0, 0, 0, .6, '#ffcf3f', { seg: 10, sz: 1.35 }); for (const z of [-.35, .1]) e.ring(0, 0, z, .56, .09, INK, { seg: 12 }); e.ball(0, .1, .85, .42, '#ffcf3f', { seg: 9 }); for (const s of [-1, 1]) { mat(e, s * .22, .2, 1.15, .13, s * .3); mang(e, [[s * .2, .45, .1], [s * 1.25, 1.1, .3], [s * 1.3, 1, -.35], [s * .5, .6, -.4]], '#e6f7ff', '#ffffff'); ong(e, [[s * .12, .45, 1, .03], [s * .25, .8, 1.15, .03], [s * .3, .9, 1.3, .06]], { n: 3, seg: 4, c: INK }); } }), (g, t) => { g.rotation.y = -t * .55; g.position.y = 6.4 + sin(t * 1.7) * .9; vo(g, t, (P, B) => { const f = sin(t * 30) * .5; for (let i = 0; i < P.length; i += 3) { const x = Math.abs(B[i] - 3.6); if (x > .45 && B[i + 1] > .5) P[i + 1] = B[i + 1] + (x - .4) * f; } }); });
    duongxi(p, 18.4, 81, 6.6); duongxi(p, -18.6, 45, 5.8); laquat(p, -16.5, 81.4, .85); laurong(p, 14, 47.4, 4); laurong(p, -12.6, 53.6, 4); laurong(p, 19.6, 54.6, 4, 1.5); [[11.6, 77, 1], [18.8, 45, 1], [-19.4, 63.2, 1], [-11, 63.6, .9], [11.4, 57, 1], [-11.6, 44.6, 1]].forEach(a => buixi(p, ...a)); hoa(p, 14, 59, 8, 4); hoa(p, -18.4, 55.6, 6, 3); da(p, 12.6, 53.8, .8); da(p, -15.4, 47, .9); da(p, 20, 74.6, 1.2); den(p, 9.8, 60, PI / 2); den(p, -9.8, 58, -PI / 2); den(p, 9.8, 73, PI / 2);
  });

  // ===== (2,4) thác nước, cầu xương =====
  const TH = [[13.6, 63.4], [13.7, 61.4], [13.2, 60.3], [7.6, 59.9], [7.2, 58.6], [6.6, 57.8], [.25, 57.3]];                    // [cao, x] của mặt nước
  const thacG = T => { const g = new T.PlaneGeometry(1, 1, 8, 28), P = g.attributes.position, len = TH.slice(1).map((q, i) => hyp(q[0] - TH[i][0], q[1] - TH[i][1])), sum = len.reduce((a, b) => a + b); for (let i = 0; i < P.count; i++) { let d = (.5 - P.getY(i)) * sum, k = 0; while (k < len.length - 1 && d > len[k]) d -= len[k++]; const u = Math.min(1, d / len[k]), a = TH[k], b = TH[k + 1], z = P.getX(i), low = Math.max(0, (9 - a[0]) / 9); P.setXYZ(i, a[1] + (b[1] - a[1]) * u - (.25 - z * z) * 1.2, a[0] + (b[0] - a[0]) * u, z * (4.2 + low * 2)); } g.computeVertexNormals(); return g; };
  manh(2, 4, p => {
    const Z = 60, A = '#a98670', B = '#c4a58a', D = '#8f6f63', G = '#d9bf9f', g = '#93c95f'; co(p, 34, 76, 6, 1); co(p, 58, 78, 5, 2); co(p, 33, 62, 4, 4);
    mon(p, [[26, 42, 2.4], [26, 45, 2.4], [26, 47.4, 2.4]], 3); mon(p, [[26, 54, 2.4], [25.4, 62, 2.4], [26.4, 73, 2.4], [26, 84.4, 2.4]], 10); mon(p, [[24.4, 66, 2.2], [32, 68, 2.2], [38, 69, 2.4]], 6); nut(p, 39, 69);
    // vách đá ba bậc
    nui(p, 64, 53, [[5, 0, D], [4.6, 3, A], [4, 7, B], [3.6, 11, G], [3.3, 14.4, A], [3.4, 15, g], [0, 15.8, '#a8d86c']], 11, { sd: 2, go: .2 }); nui(p, 64, 67.4, [[5.4, 0, D], [4.8, 3, B], [4.3, 6.4, A], [3.6, 10, G], [3.2, 12.6, B], [3.4, 13.2, g], [0, 14, '#a8d86c']], 11, { sd: 5, go: .2 }); nui(p, 66, Z, [[5.5, 0, D], [5.2, 5, A], [4.6, 13, B], [0, 13.5, NUOC]], 10, { sd: 3, go: .1 }); nui(p, 61.6, Z, [[4, 0, D], [3.8, 3.5, A], [3.4, 7.2, B], [0, 7.4, NUOC]], 10, { sd: 4, go: .08 });
    da(p, 57.8, 54.2, 1.9, A, { sy: 1.5, top: G }); da(p, 57.6, 65.8, 2, A, { sy: 1.4, top: G }); for (const [x, y, z, r] of [[60.6, 9.6, 55.4, 1.2], [60.8, 8, 64.6, 1.3], [59.4, 4.6, 55.2, 1]]) p.ball(x, y, z, r, '#86c25a', { seg: 7, sy: .45 });
    chan(p, 64, 53, 4.8, 14); chan(p, 64, 67.4, 5, 13); chan(p, 63, Z, 5.4, 13); for (const [z, r] of [[53, 5.6], [67.4, 6], [Z, 6]]) hop(p, 63.6, z, r, r, 12); p.at(64, 14.8, 53, 0, q => tan(q, 0, .8, 0, 7, 2.6, 1.8, 2, 6, .55, LEAF, TIP)); p.at(64, 13, 67.4, 0, q => tan(q, 0, .8, 0, 7, 2.4, 1.6, 2, 6, .5, LEAF, TIP));
    p.part(0, 0, Z, q => q.raw(thacG(q.T), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }), (g, t) => { const c = g.children[0].geometry.attributes.color, W = 9; for (let i = 0; i < c.count; i++) { const r = i / W | 0, k = i % W, a = sin(r * .62 - t * 6 + k * 2.1), b = sin(r * .3 - t * 3.6 + k * 4.3), v = clamp(Math.max(0, a * .5 + b * .5) + (k % 3 === 1 ? .16 : 0) + (r > 25 ? .55 : 0) + (r > 12 && r < 16 ? .35 : 0), 0, 1); c.setXYZ(i, .14 + .82 * v, .58 + .4 * v, .86 + .14 * v); } c.needsUpdate = true; });
    // hồ dưới thác, suối chảy về tây
    vat(p, 50, Z - .5, 8.6, 7.4, [[1, '#d9c184'], [.94, SAND], [.86, NUOC2], [.66, NUOC], [.3, '#57badf']], .03, 24, 3); dai(p, [[45.5, 58.6, 3.4], [41, 56.4, 3], [35, 52.4, 2.7], [29, 50.6, 2.7], [21.5, 50, 2.7]], .036, ['#76cce8', SAND, .1, .24], ['#6fc7e5', NUOC, .1, .4], 14, .74); chan(p, 51, Z - .5, 6.2, .5); chan(p, 55, Z, 3.4, .5);
    for (let i = 0; i < 12; i++) { const a = -2.4 + i * .43; if (i === 10 || i === 11 || (cos(a) > .75)) continue; da(p, 50 + cos(a) * 8.4, Z - .5 + sin(a) * 7.3, .6 + R(i, 1) * .5, i % 2 ? STONE : '#cfc4b2'); }
    hatNoi(p, 56.6, .3, Z, 9, '#ffffff', (i, t) => { const u = (t * .5 + i * .31) % 1; return [-u * 1.8, sin(u * PI) * .9, (i / 8 - .5) * 6, (.3 + .5 * u) * sm(1, .6, u)]; }, { trong: .85, seg: 6 });
    // cầu ván lan can xương
    for (let i = 0; i < 8; i++) p.box(26, .07, 47.3 + i * .92, 5, .14, .84, i % 2 ? '#c9935c' : '#d9a66c'); for (const s of [-1, 1]) { const x = 26 + s * 2.8; ong(p, [[x, .9, 46.6, .22], [x, 1.5, 47.4, .13], [x, 1.75, 50.6, .13], [x, 1.5, 53.8, .13], [x, .9, 54.6, .22]], { n: 9, seg: 6, c: BONE }); for (const z of [46.6, 54.6]) for (const k of [-1, 1]) hat(p, x + k * .16, .85, z, .26, BONE, { k: 0 }); for (const z of [47.4, 49.5, 51.7, 53.8]) p.cyl(x, 0, z, .1, 1.6, BONE2, { seg: 5 }); hop(p, x, 50.6, .4, 7.6, 1.6); }
    // bé Cổ Dài cúi uống nước
    p.at(43.4, 0, 69.2, 2.45, q => { nhi(q, '#ffb37a', '#fff3da', '#ef8a55', true); chan(q, 0, 0, 1.2, 2); chan(q, 0, -1.5, .5, 2); chan(q, 0, 1.6, .6, 2); chan(q, 0, 2.5, .7, 2); }, 1.55);
    p.part(47, -1.2, Z - 2, q => { ong(q, [[-.9, 0, 0, .05, .34], [-.5, 0, 0, .1, .14], [0, 0, 0, .22, .36], [.5, 0, 0, .15, .22], [.75, 0, 0, .03]], { n: 8, seg: 7, c: '#ff8fb0', bung: '#fff3f7' }); for (const s of [-1, 1]) hat(q, .45, .08, s * .15, .06, INK, { k: 0 }); }, (g, t) => { const u = ((t + 2) % 6) / 1.3; g.position.set(46 + u * 5, u < 1 ? -.6 + 10 * u * (1 - u) : -1.2, Z - 2); g.rotation.z = 1.1 - u * 2.2; });
    [[35, 44.6, 6.4], [62, 80, 6.6]].forEach(a => duongxi(p, ...a)); thongco(p, 57, 45.4, 13.5); buixi(p, 45, 80, 1.3); laurong(p, 40.4, 60.6, 5); laurong(p, 37.6, 49.8, 5); [[47, 46.6, 1.2], [31, 59, 1], [36, 80, 1.3], [55.6, 71.4, 1], [30.6, 46.6, .9]].forEach(a => buixi(p, ...a)); hoa(p, 43, 47.4, 8, 4); hoa(p, 33.4, 72.4, 7, 3.6); da(p, 35.4, 57.4, 1, STONE); da(p, 53, 48.4, 1.3); ghe(p, 36.6, 65, .6); den(p, 30, 63, -PI / 2); den(p, 30, 56.4, -PI / 2);
    but(p, 31, .9, 70.6, 2.8, .9, 'THÁC MÁT', .3); p.box(31, 0, 70.5, .18, 1, .18, WOOD2, { ry: .3 });
  });

  // ===== (0,5) gia đình Ba Sừng =====
  const basung = (p, c, d, b, f, only) => {                                 // only: 'than' (thân) hoặc 'dau' (đầu, gốc ở cổ)
    if (only !== 'dau') { const S = ong(p, [[0, 1.1, -4.6, .06], [0, 1.4, -3.4, .45], [0, 2.2, -1.8, 1.25], [0, 2.55, -.1, 1.65, 1.55], [0, 2.5, 1.5, 1.35], [0, 2.6, 2.5, .95]], { n: 18, seg: 12, c, bung: b, lung: d }); for (const k of [-1, 1]) { cot(p, k * 1, -1.6, 2.3, .52, c, .78, { dx: -k * .1 }); cot(p, k * .98, 1.3, 2.3, .48, c, .66, { dx: -k * .1 }); for (let i = 0; i < 6; i++) hat(p, ...S(.34 + i * .1, k > 0 ? .3 + (i % 2) * .45 : PI - .3 - (i % 2) * .45), .25, d, { k: 0 }); } }
    if (only !== 'than') p.at(0, only === 'dau' ? 0 : 2.6, only === 'dau' ? 0 : 2.4, 0, q => {
      q.ball(0, 1.05, .05, 1.95, f, { seg: 14, sz: .16, rx: -.3, sy: .95 }); q.ball(0, 1, .22, 1.55, '#ffe3a8', { seg: 12, sz: .14, rx: -.3, sy: .93 }); for (let i = 0; i < 9; i++) { const a = -.35 + i * (PI + .7) / 8, y = sin(a) * 1.85; hat(q, cos(a) * 1.95, 1.05 + y * .95, .05 - y * .3, .3, CREAM, { k: 0, sz: .8 }); }
      const S = ong(q, [[0, 0, -.2, .9], [0, .1, .8, 1.02, .95], [0, -.25, 1.8, .72, .66], [0, -.6, 2.5, .36, .36], [0, -.75, 2.75, .06]], { n: 9, seg: 10, c, bung: b }); for (const k of [-1, 1]) { ong(q, [[k * .55, .75, .9, .27], [k * .72, 1.4, 1.5, .19], [k * .78, 1.85, 2.3, .05]], { n: 5, seg: 7, c: CREAM }); mat(q, k * .86, .28, 1.12, .24, k * .95); hat(q, k * .82, -.28, 1.4, .18, '#ff9fa8', { k: 1, sx: .5 }); hat(q, k * .24, -.25, 2.25, .07, d, { k: 0 }); } q.cone(0, .12, 2.05, .22, .62, CREAM, { seg: 7, rx: .45 }); cuoi(q, S, .52, 0, -.4, .05);
    });
  };
  const basungcon = (g, c, b, d, m) => { ong(g, [[0, .5, -1.9, .05], [0, .7, -1.2, .3], [0, 1, 0, .75], [0, 1.05, .8, .55]], { n: 9, seg: 8, c: c, bung: b, lung: d }); g.ball(0, 1.75, .85, .85, '#ffd06b', { seg: 10, sz: .18, rx: -.25 }); hat(g, 0, 1.35, 1.35, .58, c, { k: 2 }); hat(g, 0, 1.15, 1.8, .32, m); for (const k of [-1, 1]) { mat(g, k * .36, 1.55, 1.72, .17, k * .45); g.cone(k * .3, 1.8, 1.45, .1, .4, CREAM, { seg: 5, rx: .5 }); for (const z of [-.35, .6]) g.cyl(k * .4, 0, z, .22, .7, c, { seg: 7 }); } g.cone(0, 1.3, 2.05, .09, .24, CREAM, { seg: 5, rx: .5 }); };
  manh(0, 5, p => {
    co(p, -54, 98, 10, 1); co(p, -34, 92, 5, 3); vat(p, -37, 115, 11.4, 6.8, [[1, '#a5cb66'], [.94, '#c9e288']], .0165, 22, 1); mon(p, [[-26, 84, 2.3], [-26.8, 92, 2.4], [-29, 101, 2.4], [-33, 107.6, 2.4], [-36, 111, 2.6]], 10); nut(p, -36.4, 112); mon(p, [[-27, 100, 2.1], [-37, 100.6, 2.1], [-44, 101, 2.3]], 6); nut(p, -45, 101, 2.9); mon(p, [[-27.4, 94, 2], [-24, 100, 2], [-22, 108, 2]], 5);
    const X = -54, Z = 97, ry = 1.15, c = LILAC, d = '#8465cf', b = '#f3ebff'; p.at(X, 0, Z, ry, q => { basung(q, c, d, b, '#ffb35c', 'than'); chan(q, 0, -1.4, 2, 5); chan(q, 0, 1.4, 1.9, 5); chan(q, 0, 4, 1.5, 3); chan(q, 0, -3.4, .8, 3); }, 1.35); dauGat(p, ...(([x, z]) => [x, 2.6 * 1.35, z])(W2(X, Z, ry, 0, 2.4, 1.35)), ry, 1.35, q => basung(q, c, d, b, '#ffb35c', 'dau'), .07, .75);
    // hai con: một đuổi bướm vòng quanh, một đứng ngửi hoa
    p.part(-46, 0, 109, q => { q.at(4.2, 0, 0, 0, e => { basungcon(e, '#ff9ec4', '#fff0f6', '#ee7fae', '#ffc4dc'); mang(e, [[0, 2.6, 3.4], [.55, 3, 3.8], [.6, 2.9, 3.2]], '#ffe08a', '#ffffff'); mang(e, [[0, 2.6, 3.4], [-.55, 3, 3.8], [-.6, 2.9, 3.2]], '#ffe08a', '#ffffff'); }); }, (g, t) => { g.rotation.y = -t * .4; g.position.y = Math.abs(sin(t * 4.2)) * .3; });
    p.at(-41, 0, 93.4, -.6, q => { basungcon(q, '#8fc6f0', '#f0f9ff', '#5f9fdc', '#cfe8fb'); chan(q, 0, 0, 1, 2); }, 1.1); hoa(p, -43, 95.2, 6, 2);
    // cụm mộc lan, ổ cỏ, máng nước
    const moclan = (x, z, s) => { ong(p, [[x, 0, z, .5 * s], [x + .2, 1.6 * s, z, .32 * s], [x - .1, 3 * s, z, .22 * s]], { n: 4, seg: 6, c: '#8d6a4c' }); [[0, 4, 0, 1.7], [1.2, 3.4, .3, 1.2], [-1.2, 3.5, -.2, 1.25], [0, 3.3, 1.1, 1]].forEach(([a, y, e, r], i) => hat(p, x + a * s, y * s, z + e * s, r * s, i % 2 ? '#4fa556' : '#5db55c', { k: 2, sy: .85, top: '#97d968' })); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 3.2 + (i % 4) * .55, k = 1.75 - Math.abs(y - 3.9) * .5; hat(p, x + cos(a) * k * s, y * s, z + sin(a) * k * s, .34 * s, i % 2 ? '#ffd0e2' : '#ffffff', { k: 0, sy: .7 }); } chan(p, x, z, .5 * s); };
    moclan(-61, 119, 1.5); moclan(-49, 121.6, 1.2); moclan(-25.6, 121, 1.2); [[-62.5, 107, 6.8], [-62, 88, 6]].forEach(a => duongxi(p, ...a)); [[-36, 87.4, 1.1], [-50, 88, 1.1], [-31.6, 96.4, 1], [-55, 113, 1.1], [-43.6, 122.6, 1], [-31.4, 123.4, 1.1]].forEach(a => buixi(p, ...a));
    for (const [x, z] of [[-57, 107.6], [-46, 88.4]]) hoa(p, x, z, 8, 4); da(p, -57, 86.6, 1.2); da(p, -24.6, 113, 1); den(p, -31.6, 104.8, -PI / 2); but(p, -33, .9, 90.6, 3.2, .9, 'NHÀ BA SỪNG', .5); p.box(-33, 0, 90.5, .18, 1, .18, WOOD2, { ry: .5 }); buoc(p, [[-60, 111.6], [-56, 104], [-49, 103.6]], 7, .9, '#93b955', .03);
  });

  // ===== (1,5) bia đá bọ ba thuỳ, nấm và ốc cúc đá =====
  manh(1, 5, p => {
    co(p, -15, 105, 6, 1); co(p, 15, 108, 6.5, 3); co(p, 15, 90, 4, 2); mon(p, [[-22, 108, 2], [-18.6, 109.4, 2], [-15.6, 109.8, 2.4]], 4, .019); nut(p, -14.4, 109.6, 2.8);
    // tấm bia có hình bọ ba thuỳ nổi
    p.at(-15.4, 0, 104.6, .45, q => { q.raw(daG(1, 1), 0, 2.4, -.7, 3.1, 3.2, .95, STONE, { top: '#ddd6ca' }); q.raw(daG(1, 3), 0, .3, 0, 3.4, .7, 1.4, STONE2); q.at(0, 2.3, .12, 0, e => { const c = '#c08a5e', d = '#e3b27c'; hat(e, 0, 1.45, 0, 1.15, d, { k: 1, sy: .6, sz: .45 }); for (let i = 0; i < 8; i++) { const w = 1.05 - i * .085; hat(e, 0, .95 - i * .3, .12, .3, c, { sx: 1.1 - i * .07, sy: .55, sz: 1.3 }); for (const s of [-1, 1]) hat(e, s * w * .72, .9 - i * .3, 0, .22, i % 2 ? c : d, { k: 0, sx: w * 2, sy: .62, sz: 1.2, rz: -s * .16 }); } for (const s of [-1, 1]) { hat(e, s * .55, 1.6, .45, .2, INK); hat(e, s * .58, 1.68, .62, .07, '#ffffff', { k: 0 }); } }); chan(q, 0, -.4, 3, 5); });
    but(p, -10.8, .7, 100, 3, .85, 'BỌ BA THUỲ', .4); p.box(-10.8, 0, 99.9, .16, .8, .16, WOOD2, { ry: .4 });
    // nấm khổng lồ
    const nam = (x, z, h, r, c) => { ong(p, [[x, 0, z, r * .3], [x + .1, h * .5, z, r * .2], [x, h, z, r * .24]], { n: 5, seg: 8, c: '#fff1dc' }); p.raw(mem('munam', T => new T.SphereGeometry(1, 13, 5, 0, PI * 2, 0, PI / 2)), x, h - .15, z, r, r * .72, r, c, { top: '#ffb8a0' }); p.cyl(x, h - .22, z, r * .5, .14, '#f6dcc0', { seg: 13, r2: r * .98, open: true }); for (let i = 0; i < 6; i++) { const a = i * 1.05 + x, k = i % 2 ? .45 : .78; hat(p, x + cos(a) * r * k, h - .15 + r * .72 * Math.sqrt(1 - k * k), z + sin(a) * r * k, r * .13, '#fffaf0', { sy: .5 }); } chan(p, x, z, r * .34, h); };
    nam(18.4, 104.6, 4.8, 2.7, '#f2705f'); nam(18.6, 110.4, 1.75, 1.15, '#ffb04d'); nam(13.4, 111.6, 1.2, .8, '#ffb04d'); nam(11.4, 105.6, 1.3, .95, '#b79af0'); nam(18.8, 115, 1.6, 1, '#f2705f');
    // ốc cúc đá bò chậm trên cỏ
    p.part(14, 0, 97, q => { ong(q, [[0, .1, -1.7, .1, .06], [0, .3, -.8, .5, .3], [0, .35, .4, .55, .34], [0, .6, 1.3, .42], [0, 1, 1.7, .4], [0, 1.1, 2, .1]], { n: 12, seg: 8, c: '#f7cfa0', bung: '#fff3da' }); q.at(0, .15, -.3, PI / 2, e => cucda(e, 1.05, '#7fb8ee', '#5a8fd6', 42, 6)); for (const s of [-1, 1]) { ong(q, [[s * .15, 1.2, 1.7, .06], [s * .25, 1.7, 1.85, .05]], { n: 2, seg: 5, c: '#f7cfa0' }); mat(q, s * .26, 1.8, 1.9, .16, s * .2); hat(q, s * .3, .95, 1.95, .1, '#ff9fa8', { k: 0 }); } }, (g, t) => { const k = t * .05 % 2, u = k < 1 ? k : 2 - k; g.position.z = 92 + u * 8; g.rotation.y = (k < 1 ? 0 : PI) - PI * (1 - sm(0, .09, k % 1)); g.scale.z = 1 + sin(t * 2.6) * .06; });
    duongxi(p, -18.6, 120, 7); duongxi(p, 17, 122.4, 6); duoingua(p, -12, 119.6, 5.4); duoingua(p, -13.4, 121, 4); duoingua(p, -11, 121.4, 3.2); vantue(p, 18, 88, 1.05); [[11, 89, 1], [-11.4, 92, 1.1], [-19.6, 98.4, 1], [11.4, 117.6, 1.1], [-20, 114, .9], [19.8, 99.6, 1]].forEach(a => buixi(p, ...a)); hoa(p, 12, 101, 7, 3); hoa(p, -13.6, 96, 7, 3.4); hoa(p, -15, 114.6, 8, 4); da(p, -11, 112.6, .9); da(p, 10.8, 112, .8); da(p, 20, 94, 1.1); den(p, 9.8, 93.6, PI / 2); den(p, -9.8, 106.6, -PI / 2); den(p, 9.8, 109.6, PI / 2);
  });

  // ===== (2,5) suối nước nóng, bạn Tay Ngắn tắm, mạch nước phun =====
  manh(2, 5, p => {
    const X = 53, Z = 110; co(p, 39, 93, 11, 1, '#c9e288'); co(p, 30, 118, 6, 2); mon(p, [[26, 84, 2.4], [26.4, 91, 2.4], [28, 99, 2.4], [33, 104, 2.4], [40, 106, 2.6]], 11); nut(p, 41, 107, 3); mon(p, [[29, 101, 2.2], [26.6, 110, 2.2], [26, 118, 2.2], [26, 126, 2.2]], 7);
    vat(p, X, Z, 11.4, 9.6, [[1, '#e3c9a0'], [.92, '#f4e3c0'], [.8, '#ffd9a0'], [.72, '#a6e8d8'], [.5, '#6fd3cf'], [.25, '#4fbfc9']], .03, 28, 2); chan(p, X, Z, 7, .6); chan(p, X - 3.6, Z, 4.6, .6); chan(p, X + 3.6, Z, 4.6, .6);
    for (let i = 0; i < 20; i++) { const a = i * PI / 10; if (i === 10) continue; da(p, X + cos(a) * 9.3, Z + sin(a) * 7.8, .75 + R(i, 1) * .5, ['#d9bf9f', STONE, '#c4a58a'][i % 3]); }
    for (const [x, z] of [[X - 7, Z + 3], [X + 6, Z - 3.6], [X - 4.5, Z + 5]]) { flat(p, x, z, .9, .7, '#ffffff', .05, 9); flat(p, x + .8, z + .3, .5, .45, '#ffffff', .055, 8); }
    // bạn Tay Ngắn ngâm nước, bọt xà phòng trên đầu, vịt vàng
    p.part(X, .1, Z, q => q.at(0, 0, 0, -.55, e => { const c = '#7cc576', d = '#56a463', b = '#f4f6cc'; const S0 = ong(e, [[0, .1, -5, .1], [0, .8, -4, .4], [0, .4, -2.8, .9], [0, .9, -1, 1.8], [0, 1.9, 0, 1.75], [0, 3.1, .5, 1.25], [0, 4, .7, 1]], { n: 16, seg: 11, c, bung: b, lung: d, mau: (k, u, a) => { if (u > .5 && sin(a) < -.1) k.lerp(col(b), .5); } });
      const S = ong(e, [[0, 3.9, -.1, .8], [0, 4.5, .6, 1.35, 1.2], [0, 4.4, 1.7, 1.25, 1], [0, 4.1, 2.9, 1.05, .74], [0, 3.95, 3.6, .6, .45], [0, 3.9, 3.8, .06]], { n: 12, seg: 12, c, bung: b, lung: d }); cuoi(e, S, .52, .05, -.35, .07);
      for (const s of [-1, 1]) { mat(e, s * .92, 5.15, 1.2, .36, s * .7); hat(e, s * 1.12, 4.35, 2, .24, '#ff9fa8', { sx: .5 }); hat(e, s * .35, 4.62, 3.3, .09, d, { k: 0 }); ong(e, [[s * 1.15, 2.7, .9, .32], [s * 1.35, 2.2, 1.6, .24], [s * 1, 2.1, 2.1, .2]], { n: 4, seg: 6, c }); hat(e, s * .9, 2.1, 2.3, .22, c); for (let i = 0; i < 4; i++) hat(e, ...S0(.36 + i * .13, s > 0 ? .7 : PI - .7), .24, d, { k: 0 }); e.box(s * .45, 3.72, 3.2 - .2, .16, .2, .14, '#ffffff', { rx: .1 }); }
      for (const [x, y, z, r] of [[0, 5.9, .5, .75], [.6, 5.75, .2, .5], [-.6, 5.8, .3, .55], [.15, 6.5, .4, .45], [-.25, 6.3, .8, .4]]) hat(e, x, y, z, r, '#ffffff', { k: 1 }); for (let i = 0; i < 4; i++) { const [x, y, z] = S0(.3 + i * .11, PI / 2); e.cone(x, y - .1, z, .28, .6, '#ffc05a', { seg: 5, rx: -.5 }); } hat(e, 2.6, .35, 2.2, .5, '#ffd84d', { sz: 1.2 }); hat(e, 2.6, .85, 2.55, .34, '#ffd84d'); hat(e, 2.6, .8, 2.92, .15, '#ff8a2b', { k: 0, sy: .5 }); for (const s of [-1, 1]) hat(e, 2.6 + s * .16, .95, 2.82, .05, INK, { k: 0 }); }, 1.15), (g, t) => { g.position.y = .1 + sin(t * 1.3) * .14; g.rotation.y = sin(t * .45) * .18; g.rotation.z = sin(t * 1.1) * .03; });
    // hơi nước và mạch phun cầu vồng
    hatNoi(p, X, .4, Z, 10, '#ffffff', (i, t) => { const u = (t * .12 + R(i, 1)) % 1, a = i * 2.4; return [cos(a) * 5.6 + sin(u * 4 + i) * .6, u * 5.5, sin(a) * 4.4, (.35 + u * .8) * sm(0, .15, u) * sm(1, .7, u)]; }, { trong: .5 });
    const FX = 60.5, FZ = 93; nui(p, FX, FZ, [[3, 0, '#e9cfa0'], [2.2, .7, '#ffd9a0'], [1.3, 1.5, '#ffb98a'], [.9, 1.6, '#8fe0d8'], [0, 1.2, '#6fd3cf']], 12, { go: .1 }); chan(p, FX, FZ, 2.5, 3);
    hatNoi(p, FX, 1.4, FZ, 16, ['#bfeef5', '#ffffff', '#d9f6ff'], (i, t) => { const k = t % 8, on = sm(1, 1.8, k) * sm(6.2, 5, k), u = (t * .75 + i / 16) % 1, a = i * 2.4; return [cos(a) * u * 1.9, on * (22 * u - 21 * u * u) * .95 + .05, sin(a) * u * 1.9, (.28 + u * .4) * on * sm(1, .85, u) + .001]; }, { trong: .85, seg: 6 });
    // giá khăn, đèn đá, xô gỗ
    p.at(41.5, 0, 111.4, 1.1, q => { for (const s of [-1, 1]) q.box(s * 1.4, 0, 0, .16, 2, .16, WOOD2); q.box(0, 1.9, 0, 3.2, .14, .14, WOOD2); q.box(-.65, .9, .02, .95, 1.05, .1, '#ff9ec4'); q.box(.55, 1, .02, .9, .95, .1, '#7fc8f0'); q.box(.55, 1.25, .08, .9, .14, .02, '#ffffff'); hop(q, 0, 0, 3.2, .4, 2); }); p.cyl(43.6, 0, 116.6, .5, .7, WOOD, { seg: 9, r2: .6 }); flat(p, 43.6, 116.6, .52, .52, NUOC, .72, 9); chan(p, 43.6, 116.6, .6, 1);
    [[62.5, 121, 7.4], [35, 122.6, 6.6], [63.4, 101.6, 5.6]].forEach(a => duongxi(p, ...a)); vantue(p, 30.4, 112.6, 1.1); [[56, 122, 1.2], [41, 121, 1.1], [52, 88, 1.1], [31, 87, 1], [64, 87, 1.1], [31.6, 107.6, 1]].forEach(a => buixi(p, ...a)); hoa(p, 37, 115.6, 8, 4); hoa(p, 53, 97.6, 7, 4); hoa(p, 41, 86.6, 7, 4); da(p, 56, 87, 1.2); da(p, 29.4, 122, 1); den(p, 32, 100.4, PI); den(p, 38.6, 109.6, -PI / 2); but(p, 36, .9, 109.8, 3.6, .9, 'SUỐI NƯỚC NÓNG', .2); p.box(36, 0, 109.7, .18, 1, .18, WOOD2, { ry: .2 });
  });

  C.vung({ id: 'khunglong', manh: M });
  C.VUNG.khunglong.cho = [[-40, -108], [38, -92], [-42, -9], [50, -7], [-52, 54], [-37, 115], [39, 93]];
})();

