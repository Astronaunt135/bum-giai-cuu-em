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


// ===== Trò trong phố, khu Bưu Điện =====
// post1: nhún trên gói quà lò xo, nhảy vào hòm thư khổng lồ, hòm thư rung rinh rồi hai bé bay ra trên lá thư có cánh, lượn một vòng trên mái, nhào lộn, chạm màn hình để thả thư xuống sân.
// post2: hai bé chui vào hộp quà, ba cái hộp nhảy vòng vòng đổi chỗ, chạm hộp nào thì hộp đó bật nắp.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = n => Math.floor(Math.random() * n);
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a), PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const last = {}, pick = (k, n) => (last[k] = last[k] == null ? rnd(n) : (last[k] + 1) % n);     // lần đầu ngẫu nhiên, các lần sau lần lượt
  const RED = '#ee4350', CREAM = '#fff6e6', BLUE = '#4aa9e0', GOLD = '#ffcf45', PINK = '#ff9fb2', INK = '#2b2140', WHITE = '#fffdf8', TINY = .001;
  const every = (m, f) => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
  const onTap = (m, f) => { const cv = C.el.querySelector('.CT-cv'); cv.addEventListener('pointerdown', f); m.clean(() => cv.removeEventListener('pointerdown', f)); };
  const lin = (m, ms, f) => m.tween(ms, u => f(u < .5 ? Math.sqrt(u / 2) : 1 - Math.sqrt((1 - u) / 2)));   // m.tween có nhịp êm hai đầu, đây là nhịp đều
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const heart = () => own('heart', T => { const s = new T.Shape(); s.moveTo(0, -.55); s.bezierCurveTo(-1.05, .2, -.55, .9, 0, .4); s.bezierCurveTo(.55, .9, 1.05, .2, 0, -.55); return new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -.11); });
  const flap = () => own('flap', T => new T.ShapeGeometry(new T.Shape([[-.5, 0], [0, -1], [.5, 0]].map(a => new T.Vector2(...a)))));
  // phong bì nằm ngửa, mặt trên ở y = 0, đầu thư hướng +z
  const lying = (p, w, d, c = CREAM, seal = RED, h = .12) => {
    p.box(0, -h, 0, w, h, d, c, { flat: 1 }); p.raw(flap(), 0, .02, -d / 2, w, d * .64, 1, '#d8b78c', { rx: -PI / 2, flat: 1 }); p.raw(flap(), 0, .045, -d / 2, w * .93, d * .57, 1, '#ffe6c4', { rx: -PI / 2, flat: 1 });
    p.raw(heart(), 0, .06, d * .06, d * .13, d * .13, .3, seal, { rx: -PI / 2, flat: 1 });
  };
  const gift = (p, w, h, d, c, rib) => { p.box(0, 0, 0, w, h, d, c); p.box(0, 0, 0, w * .17, h + .01, d + .06, rib); p.box(0, 0, 0, w + .06, h + .01, d * .17, rib); };
  const bow = (p, y, s, c) => { for (const k of [-1, 1]) p.ball(k * .42 * s, y + .22 * s, 0, .4 * s, c, { seg: 9, sy: .62, sz: .5, rz: k * .4 }); p.ball(0, y + .16 * s, 0, .2 * s, c, { seg: 8 }); };

  // hai bé: trong lúc chơi, vị trí do S quyết định (tick chạy sau khi khung đã đặt hai bé)
  const kidsOf = m => {
    const P = C.player, pal = C.pal, ks = [{ a: C.hero.a, o: P, x: P.x, z: P.z, yaw: P.yaw }, { a: pal.a, o: pal, x: pal.x, z: pal.z, yaw: pal.yaw }];
    ks.forEach((k, i) => { k.y = .14; k.i = i; k.flip = 0; k.half = (k.a.height || 2.2) / 2; k.hip = k.a.rig.legL.position.y; k.set = v => { if (i) pal.anim = v; else P.anim = v || 'idle'; }; });
    m.clean(() => { ks.forEach((k, i) => { k.a.root.rotation.set(0, i ? pal.yaw : P.yaw, 0); k.a.root.visible = true; }); P.anim = 'idle'; pal.anim = null; });
    return ks;
  };
  const put = k => { const R = k.a.root; R.rotation.set(k.flip, k.yaw, 0); R.position.set(k.x, k.y + k.half * (1 - cos(k.flip)), k.z - k.half * sin(k.flip)); };
  const home = (ks, stop) => { ks.forEach((k, i) => { k.o.x = k.x; k.o.z = k.z; k.o.yaw = k.yaw; k.o.v = 0; if (i) k.o.spot = { x: k.x, z: k.z }; k.set(null); }); stop(); ks.forEach(k => k.a.root.rotation.set(0, k.yaw, 0)); };
  const hop = (m, k, x, y, z, ms, up, o = {}) => { const a = { x: k.x, y: k.y, z: k.z, yaw: k.yaw }; let t = (o.yaw == null ? k.yaw : o.yaw) - a.yaw; t -= Math.round(t / (2 * PI)) * 2 * PI; return lin(m, ms, u => { k.x = mix(a.x, x, u); k.z = mix(a.z, z, u); k.y = mix(a.y, y, u) + 4 * up * u * (1 - u); k.yaw = a.yaw + t * Math.min(1, u * 1.5); k.flip = o.flip ? -2 * PI * clamp((u - .15) / .7, 0, 1) : 0; if (u >= 1) k.flip = 0; }); };
  const waitPal = async (m, x, z) => { for (let i = 0; i < 40 && hyp(C.pal.x - x, C.pal.z - z) > 1.2; i++) await m.nap(60); };

  // ---------------------------------------------------------------- post1
  const V1 = ['Mình chui vào hòm thư nào!', 'Bay rồi! Con chạm màn hình để thả thư nhé!', 'Thư tới nơi rồi!'], E1 = [EN('Into the mailbox!'), EN('We can fly! Tap, tap!'), EN('You have mail!')];
  const PATH = [[0, 4.95, -7], [0, 6, -3], [1.6, 8, 1.6], [6.5, 9.4, 4.4], [11, 11, 0], [8.6, 14, -7], [0, 16.6, -9.5], [-8.6, 15, -6], [-11, 12, 1.5], [-6, 10, 7], [1, 9.2, 8], [8, 8.6, 5.6], [10.2, 7.8, .6], [5.6, 6, -1.6], [1.4, 3.2, -.4], [0, .8, 3.4], [0, .5, 5]];

  C.toy({
    id: 'post1', block: 'post', at: [0, -2.6], icon: '💌', name: 'Thư bay', r: 3.6,
    lines: () => [...V1, ...E1],
    async run(m, y) {
      const T = window.THREE, b = C.blocks.post, X = b.x, Z = b.z, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E1 : V1, side = Math.random() < .5 ? 1 : -1, kind = pick('p1', 3);
      m.freeze(true); G.sfx('star'); const cam = { x: X, z: Z, y: 2.9, yaw: 0, dist: 19, pitch: .2 }; m.shot(cam);
      m.say(L[0]).catch(() => {}); pal.spot = { x: X + 1.15, z: Z + 5 }; await m.walk(X - 1.15, Z + 5); await waitPal(m, X + 1.15, Z + 5);

      // mượn cửa hòm thư, lá thư bay và lá cờ của khu; trả lại khi xong hoặc khi thoát
      const [pd, pl, pf] = b.parts, old = [pd, pl, pf].map(a => a.tick), S = { door: pd.g.rotation.x, flag: pf.g.rotation.z, thu: 1, back: 0, jig: 0, sq: 1, drop: -1 }, scl = new T.Vector3();
      m.clean(() => [pd, pl, pf].forEach((a, i) => { a.tick = old[i]; }));
      pd.tick = (g, t, dt) => { old[0](g, t, dt); g.rotation.x = mix(S.door, g.rotation.x, S.back); };
      pf.tick = (g, t, dt) => { old[2](g, t, dt); g.rotation.z = mix(S.flag + sin(t * 24) * .22 * S.jig, g.rotation.z, S.back); };
      pl.tick = (g, t, dt) => { old[1](g, t, dt); scl.copy(g.scale).multiplyScalar(Math.max(TINY, Math.max(S.thu, S.back))); g.scale.copy(scl); };
      const ks = kidsOf(m), DOOR = PI / 2, FY = 4.7, onDoor = z => 4.63 + (z - Z + 6.34) * cos(S.door);

      // gói quà lò xo để nhún
      const spring = m.prop(p => { for (const y of [.12, .34, .56]) p.ring(0, y, 0, 1.15, .09, '#9aa6bd', { rx: PI / 2, seg: 16 }); p.box(0, 0, 0, 4.4, .1, 2.2, '#c98a4b'); p.at(0, .66, 0, 0, q => { gift(q, 4.5, .4, 2.3, '#8fdcc4', RED); q.box(0, .4, 0, 4.2, .05, 2, PINK, { flat: 1 }); }); }, X, 0, Z + 1.7, { shadow: false });
      const letter = m.prop(p => {
        lying(p, 3.5, 2.4); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) p.box(-1.55 + i * .388, -.15, s * 1.2, .39, .19, .07, [RED, WHITE, BLUE][i % 3], { flat: 1 }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) p.box(s * 1.75, -.15, -1 + i * .4, .07, .19, .41, [BLUE, WHITE, RED][i % 3], { flat: 1 });
        p.raw(heart(), 0, -.16, 0, .7, .7, .3, PINK, { rx: PI / 2, flat: 1 });
        for (const s of [-1, 1]) p.part(s * 1.6, -.04, 0, q => { q.ball(s * .75, .02, .12, .95, '#ffffff', { seg: 12, sy: .13, sz: .62 }); q.ball(s * 1.45, .05, -.05, .8, '#ffffff', { seg: 12, sy: .13, sz: .55, ry: s * .3 }); q.ball(s * .75, -.02, -.5, .7, '#dff1ff', { seg: 10, sy: .12, sz: .5, ry: s * .35 }); }, (g, t) => { g.rotation.z = s * (sin(t * F.rate) * .5 + .12); g.scale.set(Math.max(TINY, F.wing), 1, Math.max(TINY, F.wing)); });
      }, X, 5, Z - 7, { shadow: false });
      const shLet = C.shadow(letter.g, TINY); shLet.r = TINY; letter.g.visible = false;
      const F = { on: false, ride: false, u: 0, loops: 0, a: 0, v: 2, hy: 0, vy: 0, wing: 0, rate: 9, size: .7, pitch: 0, bank: 0, yaw: 0, p: new T.Vector3(X, 4.95, Z - 7), q: new T.Quaternion(), trail: 0 };
      const curve = new T.CatmullRomCurve3(PATH.map(([x, y, z]) => new T.Vector3(X + x * side, y, Z + z)), false, 'centripetal'); curve.arcLengthDivisions = 400; const len = curve.getLength(), LOOP = .62;
      const q1 = new T.Quaternion(), v = new T.Vector3(), tg = new T.Vector3(), AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0), AZ = new T.Vector3(0, 0, 1), hist = [], small = [], hoops = [], stars = [], tail = [];
      const mini = (c, s, w = 1.1) => m.prop(p => { lying(p, w, w * .7, c, s, .06); for (const k of [-1, 1]) p.ball(k * w * .68, .04, 0, w * .36, '#ffffff', { seg: 8, sy: .18, sz: .62, rz: k * .35 }); }, X, -20, Z, { shadow: false });
      const COLS = [[CREAM, RED], ['#cfe8f8', BLUE], ['#ffe1e6', RED], ['#ffeab0', '#ff9f43']];
      if (kind === 0) [.2, .36, .5, .75].forEach((u, i) => { curve.getTangentAt(u, tg); const ry = Math.atan2(tg.x, tg.z); const h = m.prop(p => { for (let k = 0; k < 9; k++) { const a = k / 9 * 2 * PI; p.raw(heart(), cos(a) * 3.9, sin(a) * 3.9, 0, .75, .75, 1.3, [RED, GOLD, PINK, BLUE][(k + i) % 4], { ry: -ry, flat: 1 }); } }, X, 0, Z, { shadow: false }).g; curve.getPointAt(u, h.position); curve.getTangentAt(u, tg); h.rotation.set(-Math.asin(tg.y), Math.atan2(tg.x, tg.z), 0, 'YXZ'); h.scale.setScalar(TINY); hoops.push({ g: h, u, t: -1, i }); });
      if (kind === 1) for (let i = 0; i < 16; i++) stars.push({ t: 9, g: m.prop(p => p.raw(heart(), 0, 0, 0, .7, .7, 1.2, [GOLD, PINK, '#8fe0ff', '#b6f09a'][i % 4], { flat: 1 }), X, -20, Z, { shadow: false }).g });
      if (kind === 2) for (let i = 0; i < 6; i++) tail.push({ g: mini(...COLS[i % 4]).g, s: i % 2 ? 1 : -1, r: 1 + (i >> 1) });

      const letGo = () => {                                                    // thả một lá thư nhỏ, chao qua chao lại rồi nằm xuống sân
        if (!F.ride || !F.on || small.length >= 14) return; const c = COLS[small.length % 4], g = mini(c[0], c[1]).g, f = { g, x: F.p.x, y: F.p.y - .6, z: F.p.z, t: 0, tx: clamp(F.p.x + (Math.random() - .5) * 5, X - 10, X + 10), tz: clamp(F.p.z + (Math.random() - .5) * 5, Z + 1.5, Z + 13), ry: Math.random() * 6 }; f.T = Math.max(1.4, f.y / 3.4); small.push(f);
        F.vy += 5.5; const n = PENTA[2 + small.length % 6]; note(n, .4, 'triangle', .16, n * 1.5);
      };
      const stop = every(m, (t, dt) => {
        spring.g.scale.y = S.sq; if (S.drop >= 0) spring.g.position.y = .14 + S.drop;
        if (F.on && !F.done) {
          const end = (1 - F.u) * len; let want = Math.min(8, 1.6 + end * .62); F.v += (want - F.v) * (1 - Math.exp(-dt * 1.6));
          if (F.loops > 0 && F.u >= LOOP) { F.a += dt * F.v / 2.7; if (F.a >= 2 * PI) { F.a = 0; if (!--F.loops) F.u += .0001; } } else F.u = Math.min(1, F.u + F.v * dt / len);
          curve.getPointAt(F.u, F.p); curve.getTangentAt(F.u, tg); const flat = hyp(tg.x, tg.z), yaw = Math.atan2(tg.x, tg.z); let d = yaw - F.yaw; d -= Math.round(d / (2 * PI)) * 2 * PI; const k = 1 - Math.exp(-dt * 7);
          F.yaw += d * k; F.bank += (clamp(-d * 2.2, -.55, .55) - F.bank) * (1 - Math.exp(-dt * 4)); const near = clamp(end / 6, 0, 1); F.pitch += (-Math.atan2(tg.y, flat) * near * .8 - F.pitch) * k;
          cam.x = F.p.x; cam.z = F.p.z; cam.y = F.p.y + (F.loops > 0 && F.u >= LOOP ? 2 : .6); cam.yaw = (F.p.x - X) / 11 * .3; cam.dist = 16.5; cam.pitch = .2;
          F.p.y += 2.7 * (1 - cos(F.a)); F.p.x += sin(F.yaw) * 2.7 * sin(F.a); F.p.z += cos(F.yaw) * 2.7 * sin(F.a);
          F.vy += (-34 * F.hy - 4.5 * F.vy) * dt; F.hy += F.vy * dt; F.p.y = Math.max(.45, F.p.y + F.hy * near + sin(t * 2.6) * .12 * near);
          F.size = mix(.7, 1, clamp(F.u * 22, 0, 1)); F.wing = clamp((F.u - .02) * 16, 0, 1); F.rate = F.v > 6 ? 9 : 13;
          if (F.u >= 1) F.done = true;
        }
        if (letter.g.visible) {
          F.q.setFromAxisAngle(AY, F.yaw).multiply(q1.setFromAxisAngle(AX, F.pitch - F.a)).multiply(q1.setFromAxisAngle(AZ, F.bank * (F.a ? 0 : 1)));
          letter.g.position.copy(F.p); letter.g.quaternion.copy(F.q); letter.g.scale.setScalar(F.size); shLet.r = F.p.z > Z - 5 ? 1.9 * F.size : TINY;
        }
        ks.forEach((k, i) => {
          if (!F.ride) return put(k);
          v.set((i ? .82 : -.82) * mix(F.size, 1, .5), .15 - k.hip, -.25).applyQuaternion(F.q).add(F.p); k.a.root.position.copy(v); k.a.root.quaternion.copy(F.q); k.x = v.x; k.y = v.y; k.z = v.z; k.yaw = F.yaw;
          if (F.on) { const r = k.a.rig, w = sin(t * 5 + i * 2) * .25; r.armL.rotation.x = r.armR.rotation.x = -.2; r.armL.rotation.z = 2.1 + w; r.armR.rotation.z = -2.1 - w; }   // giơ hai tay reo vui
        });
        for (const f of small) { if (f.t >= 1) continue; f.t = Math.min(1, f.t + dt / f.T); const u = f.t, w = 1 - u * u * u; f.g.position.set(mix(f.x, f.tx, u) + sin(u * f.T * 3.2) * 1.1 * w * Math.min(1, u * 5), mix(f.y, .36, u), mix(f.z, f.tz, Math.sqrt(u))); f.g.rotation.set(sin(u * f.T * 3.2 + 1) * .35 * w, f.ry + u * 2, cos(u * f.T * 3.2) * .6 * w); if (u >= 1) noise(.1, 1400, .06); }
        for (const h of hoops) { if (!F.on) continue; if (h.t < 0) { if (F.u < h.u - .19) continue; h.g.scale.setScalar(clamp(h.t + 1 + (h.k = Math.min(1, (h.k || 0) + dt * 2)), TINY, 1) * (1 + sin(t * 5 + h.i) * .04)); if (F.u > h.u) { h.t = 0; [0, 2, 4].forEach(k => note(PENTA[h.i + k], .5, 'triangle', .12)); } } else if (h.t < 1) { h.t = Math.min(1, h.t + dt * 1.7); h.g.scale.setScalar(Math.max(TINY, h.t < .4 ? 1 + h.t : 1.4 * (1 - (h.t - .4) / .6))); } }
        if (stars.length) { F.trail -= dt; if (F.on && !F.done && F.wing > .5 && F.trail < 0) { F.trail = .11; const s = stars.reduce((a, c) => (c.t > a.t ? c : a)); s.t = 0; s.g.position.copy(v.set((Math.random() - .5) * 2, -.3, -1.7).applyQuaternion(F.q).add(F.p)); } for (const s of stars) if (s.t < 2) { s.t += dt; s.g.position.y -= dt * .5; s.g.rotation.y = t * 3; s.g.scale.setScalar(Math.max(TINY, 1.15 * (1 - s.t / 1.7))); } }
        if (tail.length && F.on) { hist.push({ t, p: F.p.clone(), q: F.q.clone() }); while (hist.length > 2 && hist[0].t < t - 1.8) hist.shift(); for (const o of tail) { const h = hist.find(h => h.t >= t - .42 * o.r) || hist[0], s = F.wing * (1 - (F.bye || 0)); o.g.position.copy(v.set(o.s * (1.2 + o.r * .85), .2 + sin(t * 4 + o.r * 2 + o.s) * .3 + (F.bye || 0) * 5, -1).applyQuaternion(h.q).add(h.p)); o.g.position.y = Math.max(.5, o.g.position.y); o.g.quaternion.copy(h.q); o.g.rotateZ(sin(t * 11 + o.r * 2 + o.s) * .35); o.g.scale.setScalar(Math.max(TINY, s)); } }
      });

      // nhún, nhún, rồi nhảy lộn vào cửa hòm thư
      S.drop = 7; note(700, .5, 'sine', .14, 260); const door0 = S.door, flag0 = S.flag; await m.tween(520, u => { S.drop = 7 * (1 - u); S.thu = 1 - u; }); G.sfx('pop'); await m.tween(240, u => { S.sq = 1 - sin(u * PI) * .3; });
      const boing = f => note(f, .35, 'sine', .22, f * 2.2), both = f => Promise.all(ks.map((k, i) => (async () => { await m.nap(i * 130); await f(k, i); })()));
      cam.dist = 20; cam.y = 4.2; cam.z = Z - 1.5; await both((k, i) => hop(m, k, X + (i ? 1.1 : -1.1), 1.22, Z + 1.7, 460, 1.1, { yaw: PI }));
      G.sfx('pop'); noise(.5, 420, .12);
      await Promise.all([m.tween(1100, u => { S.door = mix(door0, DOOR, u); S.flag = mix(flag0, 0, u); }), (async () => { for (const [h, f] of [[1.5, 240], [2.6, 300]]) { boing(f); await Promise.all([m.tween(260, u => { S.sq = 1 - sin(u * PI) * .35; }), both((k) => hop(m, k, k.x, k.y, k.z, 520 + h * 60, h))]); } })()]);
      boing(380); m.tween(300, u => { S.sq = 1 - sin(u * PI) * .4; }).catch(() => {}); await both((k, i) => hop(m, k, X + (i ? 1.1 : -1.1), onDoor(Z - 3), Z - 3, 950, 3.4, { flip: true }));
      G.sfx('pop'); await m.tween(260, u => { S.door = DOOR + sin(u * PI) * .06; }); boing(440); await both((k, i) => hop(m, k, X + (i ? .95 : -.95), FY, Z - 7.1, 560, 1, { yaw: 0 }));
      ks.forEach(k => k.set('wave')); await m.nap(650); note(420, .5, 'sine', .16, 180); await m.tween(520, u => { S.door = DOOR * (1 - u); }); G.sfx('tap'); noise(.18, 300, .2);
      await m.tween(300, u => { spring.g.scale.x = spring.g.scale.z = Math.max(TINY, 1 - u); }); spring.g.visible = false;

      // hòm thư rung rinh như đang cười
      ks.forEach(k => k.set('sit')); F.ride = true; letter.g.visible = true; S.jig = 1; cam.dist = 17; cam.y = 5.5;
      const puff = Array.from({ length: 6 }, (_, i) => m.prop(p => p.raw(heart(), 0, 0, 0, .6, .6, 1, [PINK, RED, GOLD][i % 3], { flat: 1 }), X, -20, Z - 5.4, { shadow: false }).g);
      [196, 247, 220, 294].forEach((f, i) => { m.nap(i * 380).then(() => note(f, .3, 'triangle', .22, f * 1.4)).catch(() => {}); });
      await lin(m, 1650, u => { S.door = Math.abs(sin(u * PI * 4)) * .09; puff.forEach((g, i) => { const w = clamp(u * 2.2 - i * .2, 0, 1), a = PI * (.08 + i * .168); g.position.set(X + cos(a) * (4 + w * 2.4), 6 + sin(a) * (3.6 + w * 2.2) + w * .6, Z - 5.3); g.scale.setScalar(Math.max(TINY, sin(w * PI) * 1.3)); g.rotation.z = sin(w * 9) * .3; }); });
      S.jig = 0; S.door = 0;

      // bật cửa, bay ra
      G.sfx('win'); noise(.5, 900, .16); note(330, .9, 'sine', .2, 1320); F.loops = kind === 1 ? 2 : 1; m.tween(420, u => { S.door = DOOR * u; }).then(() => m.nap(1500)).then(() => m.tween(700, u => { S.door = DOOR * (1 - u); })).catch(() => {});
      await m.nap(260); F.on = true; onTap(m, letGo); m.say(L[1]).catch(() => {});
      const hand = m.label('<div class="CT-bang">👆</div>', () => (small.length || F.u < .12 || F.done ? null : { x: F.p.x, y: F.p.y + 3.2, z: F.p.z }), { min: .8 }); let woo = 0, n0 = 0, idle = 0;
      while (!F.done) { await m.nap(100); if (F.a > 0 && !woo) { woo = 1; note(400, 1.6, 'sine', .16, 1300); } if (small.length === n0) { if (++idle > 34 && F.u > .15 && F.u < .9) { idle = 0; letGo(); } } else idle = 0; n0 = small.length; }   // bé không chạm thì thỉnh thoảng thư tự rơi

      // đáp xuống sân, hai bé nhảy xuống
      hand.remove(); G.sfx('pop'); noise(.4, 600, .1); F.rate = 5; F.ride = false; ks.forEach(k => { k.set('idle'); k.yaw = F.yaw; });
      cam.x = X; cam.z = Z + 2.5; cam.y = 3; cam.yaw = 0; cam.dist = 18; cam.pitch = .26; m.tween(900, u => { F.bye = u; }).catch(() => {});
      await both((k, i) => hop(m, k, X + (i ? 2.1 : -2.1), .14, Z + 7.6, 560, 1.1, { yaw: 0 })); ks.forEach(k => k.set('cheer')); G.sfx('win'); await Promise.all([m.say(L[2]), m.nap(1300)]);

      // lá thư bay về hòm, cửa khép lại
      ks.forEach((k, i) => { k.set('wave'); k.yaw = PI + (i ? .35 : -.35); }); const p0 = F.p.clone(), y0 = F.yaw, back = new T.CatmullRomCurve3([p0, new T.Vector3(X, 3.4, Z + 5.6), new T.Vector3(X, 7.2, Z + 1.4), new T.Vector3(X, 6.4, Z - 4), new T.Vector3(X, 4.95, Z - 7)]); F.pitch = F.bank = 0; F.rate = 12; note(300, 1.4, 'sine', .14, 900);
      await Promise.all([m.tween(1000, u => { S.door = DOOR * u; }), m.tween(1900, u => { back.getPoint(u, F.p); F.yaw = y0 + PI * clamp(u * 2.2, 0, 1); F.size = mix(1, .7, clamp(u * 2 - 1, 0, 1)); F.wing = clamp((1 - u) * 5, 0, 1); })]);
      await m.tween(380, u => { S.door = DOOR * (1 - u); }); letter.g.visible = false; G.sfx('correct'); noise(.15, 300, .16); ks.forEach(k => { k.set('cheer'); k.yaw = 0; });
      await Promise.all([m.nap(900), m.tween(900, u => { S.back = u; small.forEach(f => f.g.scale.setScalar(Math.max(TINY, 1 - u))); })]);
      home(ks, stop); await m.nap(60);
    },
  });

  // ---------------------------------------------------------------- post2
  const V2 = ['Mình trốn trong hộp quà nhé!', 'Con chạm vào một cái hộp nào!', 'Oà, đây rồi!'], E2 = [EN('Let us hide!'), EN('Tap a box!'), EN('Peekaboo!')];
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 7 }); p.ball(s * x + r * .3, y + r * .35, z + r * .75, r * .35, '#ffffff', { seg: 5 }); } };
  const TOYS = [
    p => { for (const s of [-1, 1]) { p.ball(s * .5, 1.95, 0, .24, '#c08a55', { seg: 9 }); p.ball(s * .72, .75, .2, .27, '#c08a55', { seg: 9, sy: 1.4, rz: s * .9 }); } p.ball(0, .55, 0, .72, '#c08a55', { seg: 14 }); p.ball(0, .55, .32, .48, '#ffe9c9', { seg: 11, sz: .85 }); p.ball(0, 1.55, 0, .62, '#c08a55', { seg: 15 }); p.ball(0, 1.42, .5, .25, '#ffe9c9', { seg: 10, sz: .7 }); p.ball(0, 1.52, .68, .08, INK, { seg: 7 }); eyes(p, .24, 1.68, .54, .08); p.raw(heart(), 0, .6, .76, .28, .28, .6, RED); },
    p => { p.ball(0, .7, 0, .85, '#ffd84d', { seg: 15, sy: .8, sz: 1.1 }); p.ball(0, 1.65, .2, .6, '#ffd84d', { seg: 14 }); p.ball(0, 1.52, .82, .26, '#ff9f43', { seg: 10, sy: .4, sz: 1.1 }); eyes(p, .25, 1.78, .72, .09); for (const s of [-1, 1]) p.ball(s * .8, .8, -.05, .42, '#ffc52e', { seg: 9, sy: .7, sz: 1.3 }); p.at(0, 2.22, .15, 0, q => bow(q, -.12, .8, RED)); },
    p => { [[-.75, 2.3, 0, '#ff7a93'], [.7, 2.5, -.1, '#4db8f0'], [0, 3.1, .1, '#ffd23f'], [-.35, 1.7, .4, '#7ed957'], [.5, 1.6, .35, '#b48cff']].forEach(([x, y, z, c]) => { p.ball(x, y, z, .52, c, { seg: 12, sy: 1.15 }); p.cone(x, y - .72, z, .12, .16, c, { seg: 6 }); const n = 5; for (let i = 0; i < n; i++) p.box(x * (1 - (i + .5) / n), (y - .7) * (1 - (i + .5) / n), z * (1 - i / n), .03, (y - .7) / n + .05, .03, '#fff6e6', { rz: -Math.atan2(x, y) * .9 }); }); },
    p => { p.cyl(0, 0, 0, .75, .7, '#4db8f0', { r2: .9, seg: 14 }); [[0, 1.75, 0, '#ff7aa2'], [-.65, 1.35, .2, '#ffd23f'], [.65, 1.4, .2, '#b48cff'], [-.35, 1.2, .6, '#ffffff'], [.4, 1.15, .6, '#ff9f43']].forEach(([x, y, z, c]) => { p.cyl(x * .8, .5, z * .8, .06, y - .5, '#4aa84e', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(x + cos(i * PI / 3) * .25, y + sin(i * PI / 3) * .25, z, .19, c, { seg: 7, sz: .6 }); p.ball(x, y, z + .1, .17, '#ffb800', { seg: 7 }); }); },
  ];

  C.toy({
    id: 'post2', block: 'post', at: [11.6, -2.2], icon: '🎁', name: 'Hộp quà trốn tìm', r: 3.2,
    lines: () => [...V2, ...E2],
    async run(m, y) {
      const T = window.THREE, b = C.blocks.post, X = b.x, Z = b.z + 6, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E2 : V2, toy = pick('p2', TOYS.length), W = 2.5, H = 1.75, FL = .85, IN = .14 + FL;
      m.freeze(true); G.sfx('star'); m.shot({ x: X, z: Z + .8, y: 1.9, yaw: 0, dist: 15, pitch: .3 });
      m.say(L[0]).catch(() => {}); pal.spot = { x: X + 2.1, z: Z + 4 }; await m.walk(X - 2.1, Z + 4); await waitPal(m, X + 2.1, Z + 4); const ks = kidsOf(m); ks.forEach(k => { k.yaw = PI; });

      // ba cái hộp rơi xuống: thân hộp hở miệng, nắp có nơ
      const skin = G.shuffle([['#ff7a93', CREAM], ['#57b7ea', GOLD], ['#7ccf62', RED], ['#b48cff', '#ffe27a']]);
      const box = [-4.3, 0, 4.3].map((dx, i) => {
        const [c, r] = skin[i], g = m.prop(p => { for (const s of [-1, 1]) { p.box(s * (W / 2 - .07), 0, 0, .14, H, W, c); p.box(0, 0, s * (W / 2 - .07), W, H, .14, c); p.box(0, 0, s * (W / 2 + .01), .42, H, .06, r); p.box(s * (W / 2 + .01), 0, 0, .06, H, .42, r); } p.box(0, 0, 0, W - .2, FL - .1, W - .2, '#fff1d6', { flat: 1 }); for (let i = 0; i < 16; i++) p.ball(-.84 + (i % 4) * .56, FL - .12, -.84 + (i >> 2) * .56, .3, ['#ffd97a', '#ff9fc4', '#8fd3ff', '#b7ec9c'][(i * 3 + (i >> 2)) % 4], { seg: 7 }); }, X + dx, 0, Z, { sr: 1.9 }).g;
        const lid = m.prop(p => { p.box(0, 0, 0, W + .24, .42, W + .24, c); p.box(0, 0, 0, .44, .44, W + .3, r); p.box(0, 0, 0, W + .3, .44, .44, r); bow(p, .4, 1.15, r); }, X + dx, H, Z, { shadow: false }).g;
        return { i, g, lid, x: X + dx, z: Z, y: 9 + i * 2, sq: 1, lx: 0, ly: 0, lz: 0, lr: 0, wob: 0, s: 1, open: true, busy: true, who: null };
      });
      const st = { toy: null, ty: 0, ts: TINY };
      const stop = every(m, t => {
        for (const o of box) {
          const w = o.wob ? sin(t * 26) * .06 * o.wob : 0, f = 1 + (1 - o.sq) * .5; o.g.position.set(o.x, .14 + o.y, o.z); o.g.scale.set(f * o.s, o.sq * o.s, f * o.s); o.g.rotation.z = w;
          o.lid.position.set(o.x + o.lx - sin(w) * H, .14 + o.y + (H * o.sq + o.ly) * o.s, o.z + o.lz); o.lid.scale.set(f * o.s, o.s, f * o.s); o.lid.rotation.set(o.lr, 0, w);
          if (o.who) { o.who.x = o.x; o.who.z = o.z; }
        }
        ks.forEach(put); if (st.toy) { const o = box[1]; st.toy.position.set(o.x, .14 + st.ty, o.z); st.toy.scale.setScalar(st.ts); st.toy.rotation.y = sin(t * 2.4) * .25; }
      });
      await Promise.all(box.map(async (o, i) => { await m.nap(i * 200); const y0 = o.y; note(620 - i * 60, .4, 'sine', .1, 240); await m.tween(560, u => { o.y = y0 * (1 - u); }); G.sfx('pop'); await m.tween(320, u => { o.sq = 1 - sin(u * PI) * .28; }); }));

      // mở nắp, hai bé nhảy vào hai hộp bên, thụp xuống, nắp đậy lại
      const lift = (o, ms = 420) => { const a = [o.lx, o.ly, o.lz, o.lr]; return m.tween(ms, u => { o.lx = 0; o.ly = mix(a[1], -H + .02, u) + sin(u * PI) * 3; o.lz = mix(a[2], -W - .1, u); o.lr = mix(a[3], 0, u) - sin(u * PI) * .5; }); };   // nắp bật ra sau hộp
      const cover = (o, ms = 420) => { const a = [o.ly, o.lz]; return m.tween(ms, u => { o.ly = mix(a[0], 0, u) + sin(u * PI) * 3.4; o.lz = mix(a[1], 0, clamp(u * 1.6, 0, 1)); }); };
      const mine = [box[0], box[2]]; G.sfx('tap'); await Promise.all(mine.map(o => lift(o)));
      await Promise.all(ks.map(async (k, i) => { await m.nap(i * 220); note(300 + i * 80, .4, 'sine', .2, 760); await hop(m, k, mine[i].x, IN, mine[i].z, 720, 2.9, { yaw: 0 }); mine[i].who = k; G.sfx('pop'); await m.tween(260, u => { mine[i].sq = 1 - sin(u * PI) * .22; }); k.set('wave'); }));
      await m.nap(700); await Promise.all(ks.map(k => { const y0 = k.y; return m.tween(380, u => { k.y = mix(y0, -1.5, u); }); })); ks.forEach(k => { k.a.root.visible = false; k.set('idle'); });
      await Promise.all(mine.map(o => cover(o))); G.sfx('tap'); mine.forEach(o => { o.wob = 1; }); await m.nap(500); mine.forEach(o => { o.wob = 0; });

      // ba hộp nhảy đổi chỗ
      const n = 4 + rnd(2); let prev = '';
      for (let i = 0; i < n; i++) {
        let a, c; do { [a, c] = G.shuffle([0, 1, 2]); } while ([a, c].sort().join('') === prev); prev = [a, c].sort().join(''); const A = box[a], B = box[c], ax = A.x, bx = B.x, ms = 760 - i * 50; note(PENTA[i], .3, 'triangle', .16, PENTA[i + 2]); note(PENTA[i] / 2, .3, 'triangle', .1);
        await m.tween(ms, u => { A.x = mix(ax, bx, u); B.x = mix(bx, ax, u); A.z = Z + sin(u * PI) * 2.7; B.z = Z - sin(u * PI) * 2.7; const h = Math.abs(sin(u * PI * 2)); A.y = h * .9; B.y = h * .9; A.sq = B.sq = 1 + h * .1; }); A.z = B.z = Z; A.y = B.y = 0; await m.tween(150, u => { A.sq = B.sq = 1 - sin(u * PI) * .16; }); G.sfx('pop');
      }

      // chạm hộp nào thì hộp đó mở; bé không chạm thì hộp tự rung rồi mở
      let want = null, found = 0, idle = 0; const V3 = new T.Vector3(); box.forEach(o => { o.open = false; });
      onTap(m, e => { let bd = 190; for (const o of box) { if (o.open) continue; V3.set(o.x, 1.4, o.z).project(C.cam); const d = hyp((V3.x + 1) * innerWidth / 2 - e.clientX, (1 - V3.y) * innerHeight / 2 - e.clientY); if (d < bd) { bd = d; want = o; } } });
      const hand = m.label('<div class="CT-bang">👆</div>', () => { const o = box.filter(o => !o.open).sort((a, c) => a.x - c.x)[0]; return want || !o ? null : { x: o.x, y: 4.1, z: o.z }; }, { min: .8 }); m.say(L[1]).catch(() => {});
      while (box.some(o => !o.open)) {
        await m.nap(80); if (!want) { idle++; if (idle > 50) want = box.filter(o => !o.open)[rnd(box.filter(o => !o.open).length)]; else { box.forEach(o => { o.wob = !o.open && idle % 24 > 16 ? .5 : 0; }); continue; } }
        const o = want; idle = 0; o.open = true; box.forEach(q => { q.wob = 0; }); o.wob = 1.4; note(260, .4, 'triangle', .2, 520); await m.nap(420); o.wob = 0; G.sfx('pop'); noise(.3, 1500, .12); const lid = lift(o, 480); await m.nap(140);
        if (o.who) { const k = o.who; k.y = -1.2; k.a.root.visible = true; k.yaw = 0; k.set('cheer'); note(520, .4, 'sine', .2, 1040); if (!found++) m.say(L[2]).catch(() => {}); await lin(m, 620, u => { k.y = mix(-1.2, IN, u) + 4 * 1.5 * u * (1 - u); }); }
        else { const g = m.prop(TOYS[toy], o.x, 0, o.z, { shadow: false }).g; st.toy = g; note(700, .5, 'triangle', .18, 1200); await lin(m, 700, u => { st.ts = Math.max(TINY, Math.min(1, u * 1.8)); st.ty = mix(-.6, FL + .1, u) + 4 * 1.2 * u * (1 - u); }); }
        await lid; if (want === o) want = null; await m.tween(200, u => { o.sq = 1 - sin(u * PI) * .12; });
      }
      hand.remove(); G.sfx('win'); ks.forEach(k => k.set('cheer')); await m.nap(1300);

      // nhảy ra ngoài, hộp thu nhỏ rồi biến mất
      mine.forEach(o => { o.who = null; }); const left = ks[0].x < ks[1].x ? -1 : 1;
      await Promise.all(ks.map(async (k, i) => { await m.nap(i * 160); note(420 + i * 90, .4, 'sine', .18, 840); await hop(m, k, X + (i ? -left : left) * 1.7, .14, Z + 4.2, 720, 2.7, { yaw: 0 }); G.sfx('pop'); }));
      await m.tween(520, u => { box.forEach(o => { o.s = Math.max(TINY, 1 - u); }); st.ts = Math.max(TINY, 1 - u); st.ty = (FL + .1) * (1 - u); }); await m.nap(500);
      home(ks, stop); await m.nap(60);
    },
  });
})();


// ===== Trò trong phố, khu Xưởng Robot =====
// robot1: bé bấm một động tác, hai bé nhảy, robot nhìn rồi bắt chước y hệt; cuối cùng cả ba nhảy lại chuỗi động tác bé đã chọn. Bé không bấm thì hai bé tự nhảy.
// robot2: hai bé ngồi băng chuyền chui qua máy, chui ra thành robot, bông hoa, hộp quà, phi hành gia hoặc khủng long (mỗi lần một khác).
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, abs = Math.abs, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const INK = '#2b3560', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff7a6b', STEEL = '#b9c6d6', GLOW = '#8df0ff', VIO = '#8f6ff0', LEAF = '#7ed957';
  const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lin = e => (e < .5 ? Math.sqrt(e / 2) : 1 - Math.sqrt((1 - e) / 2));   // lin: gỡ phần tăng giảm tốc của m.tween
  const note = (...a) => { if (G.BK && G.BK.note && !G.isSpeaking()) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise && !G.isSpeaking()) G.BK.noise(...a); };
  const bean = () => G.KID === 'bean', wait = (m, ms) => m.tween(ms, () => {});
  // m.tween còn gọi hàm thêm một khung sau khi bé bấm thoát, lúc mọi thứ đã trả về cũ; tw chặn khung thừa đó
  const tw = (m, ms, f) => { let on = true; m.clean(() => { on = false; }); return m.tween(ms, u => { if (on) f(u); }); };

  // ---------- dáng chung cho bé và robot: cùng một bộ số nên robot bắt chước đúng từng li. v: phách, 0 tới 4
  const still = () => ({ y: 0, aL: .22, aR: .22, aLx: 0, aRx: 0, lL: 0, lR: 0, hz: 0, ry: 0, rx: 0, rz: 0, sq: 1 });
  const MOVES = {
    up: { icon: '🙌', tune: [523, 659, 784, 1047], f: v => { const s = abs(sin(v * PI)); return { aL: 1.75 + s, aR: 1.75 + s, y: s * .16 }; } },
    jump: { icon: '🐰', tune: [392, 523, 392, 523], f: v => { const s = abs(sin(v * PI)); return { y: s * .75, aL: 1 + s * 1.3, aR: 1 + s * 1.3, sq: 1 - .14 * (1 - s) ** 3, lL: -s * .35, lR: s * .35 }; } },
    spin: { icon: '🌀', tune: [523, 587, 659, 784], f: v => ({ aL: 1.5, aR: 1.5, y: abs(sin(v * PI)) * .08 }), ry: v => 2 * PI * smooth(v / 4) },
    wave: { icon: '👋', tune: [659, 523, 659, 523], f: v => ({ aL: 2.4 + sin(v * 2 * PI) * .45, aR: .5, rz: -.1, hz: sin(v * PI) * .16 }) },
    squat: { icon: '🐸', tune: [262, 392, 262, 392], f: v => { const s = sin(v * PI / 2) ** 2; return { sq: 1 - .3 * s, aLx: -1.4 * s, aRx: -1.4 * s, y: (1 - s) * .12 }; } },
    kick: { icon: '⚽', tune: [440, 330, 440, 330], f: v => { const s = sin(v * PI); return { lL: -1.25 * Math.max(0, s), lR: -1.25 * Math.max(0, -s), aLx: s * .8, aRx: -s * .8, aL: .5, aR: .5, y: abs(s) * .1, rx: -abs(s) * .1 }; } },
    flap: { icon: '🐦', tune: [784, 880, 784, 880], f: v => { const s = sin(v * 2 * PI); return { aL: 1.35 + s * .85, aR: 1.35 + s * .85, y: .16 - s * .12 }; } },
    sway: { icon: '🐧', tune: [349, 440, 349, 440], f: v => { const s = sin(v * PI); return { rz: s * .2, aL: .85, aR: .85, hz: s * .12, lL: s * .3, lR: -s * .3, y: abs(s) * .06 }; } },
    bow: { f: v => ({ rx: .5, aLx: .4, aRx: .4 }) },
  };
  // dáng ở giây t theo danh sách động tác [{ k, t0, d }]
  function shape(list, t) {
    const q = still(); q.y = sin(t * 2.4) * .015 + .015; q.aL = q.aR = .22 + sin(t * 1.6) * .06; q.hz = sin(t * .9) * .05;
    const s = list.find(s => t >= s.t0 && t < s.t0 + s.d); if (!s) return q;
    const M = MOVES[s.k], v = (t - s.t0) / s.d * 4, e = smooth(Math.min(v, 4 - v) / .5), f = M.f(v); for (const k in f) q[k] += (f[k] - q[k]) * e; if (M.ry) q.ry = M.ry(v); q.v = v; q.s = s; return q;
  }
  function poseKid(a, q, yaw) {
    const r = a.rig, w = 1 / Math.sqrt(q.sq); a.root.rotation.set(q.rx, yaw + q.ry, q.rz, 'YXZ'); a.root.scale.set(w, q.sq, w); r.root.position.y = q.y;
    r.armL.rotation.set(q.aLx, 0, q.aL); r.armR.rotation.set(q.aRx, 0, -q.aR); r.legL.rotation.x = q.lL; r.legR.rotation.x = q.lR; r.head.rotation.z = q.hz;
  }
  const unpose = () => { for (const h of [C.hero, C.pal]) if (h.a) { h.a.root.rotation.set(0, h.a.root.rotation.y, 0, 'XYZ'); h.a.root.scale.set(1, 1, 1); } };
  const placeAt = (o, x, z) => { o.x = x; o.z = z; };

  // ---------- robot nhảy (vẽ tại chỗ, lúc rảnh thì đung đưa, quay đầu nhìn bé, thỉnh thoảng vẫy tay)
  const BOT = { q: null }; let J = null;
  function drawBot(p) {
    p.soft(0, .78, 0, 1.35, 1.1, .95, VIO, { b: .2, top: '#ab90ff' }); p.box(0, 1, .46, .95, .62, .1, CREAM); p.box(0, .82, 0, 1.4, .14, 1, SUN);
    [CORAL, SUN, LEAF].forEach((c, i) => p.cyl(-.27 + i * .27, 1.45, .56, .09, .05, c, { rx: PI / 2, seg: 7, flat: 1 })); for (let i = 0; i < 3; i++) p.box(-.18 + i * .18, 1.1, .5, .1, .08 + (i % 2) * .1, .03, INK, { flat: 1 });
    p.cyl(0, 1.84, 0, .28, .2, INK, { seg: 10 });
    p.part(0, 1.98, 0, h => {
      h.soft(0, 0, 0, 1.45, 1.15, 1.1, CREAM, { b: .24 }); h.box(0, .2, .52, 1.16, .74, .08, INK);
      for (const s of [-1, 1]) { h.cyl(s * .29, .66, .55, .17, .05, GLOW, { rx: PI / 2, seg: 9, flat: 1 }); h.cyl(s * .29, .66, .58, .07, .04, '#ffffff', { rx: PI / 2, seg: 6, flat: 1 }); h.cyl(s * .72, .56, 0, .26, .14, CORAL, { rz: -s * PI / 2, seg: 8 }); h.cyl(s * .45, .4, .58, .08, .03, '#ff9fb2', { rx: PI / 2, seg: 6, flat: 1 }); }
      for (let i = -2; i <= 2; i++) h.box(i * .1, .33 + i * i * .022, .56, .1, .07, .04, GLOW, { flat: 1, rz: i * .2 });
      h.cyl(0, 1.12, 0, .05, .34, STEEL, { seg: 4 });
      h.part(0, 1.52, 0, k => k.ball(0, 0, 0, .15, CORAL, { seg: 5 }));
    });
    for (const s of [-1, 1]) p.part(s * .82, 1.7, 0, k => { k.ball(0, 0, 0, .24, SUN, { seg: 6 }); k.cyl(0, -.72, 0, .13, .7, STEEL, { seg: 6 }); k.cyl(0, -.74, 0, .2, .14, INK, { seg: 7 }); k.ball(0, -.86, 0, .22, CORAL, { seg: 6 }); });
    for (const s of [-1, 1]) p.part(s * .34, .86, 0, k => { k.cyl(0, -.7, 0, .16, .7, STEEL, { seg: 6 }); k.box(0, -.86, .1, .48, .15, .76, INK); k.ball(0, -.7, .1, .24, CORAL, { seg: 6, sy: .75, sz: 1.5 }); });
  }
  const poseBot = (g, q, t) => {
    if (!J || !J[0].g) return; const [head, aR, aL, lR, lL] = J.map(a => a.g), w = 1 / Math.sqrt(q.sq); g.position.y = BOT.y0 + q.y; g.rotation.set(q.rx, q.ry, q.rz, 'YXZ'); g.scale.set(w, q.sq, w);
    aL.rotation.set(q.aLx, 0, q.aL); aR.rotation.set(q.aRx, 0, -q.aR); lL.rotation.x = q.lL; lR.rotation.x = q.lR; head.rotation.z = q.hz; head.rotation.y += ((q.hy || 0) - head.rotation.y) * .12; J[0].q.parts[0].g.scale.setScalar(1 + (q.s ? .7 : .15) * abs(sin(t * (q.s ? 7.85 : 2))));
  };

  const V1 = ['Con nhảy đi, robot bắt chước con đó!', 'Bây giờ mình cùng nhảy nào!', 'Bíp bốp! Vui quá!'], E1 = [EN('Dance! Robot copies you!'), EN('Now dance together!'), EN('Beep beep! So fun!')];
  C.toy({
    id: 'robot1', block: 'robot', at: [-6.3, -3.1], icon: '🕺', name: 'Nhảy cùng robot', r: 3.9, kid: 'both',
    lines: () => [...V1, ...E1],
    build(p) {
      p.cyl(0, 0, 0, 1.3, .2, INK, { seg: 14 }); p.cyl(0, .2, 0, 1.18, .08, SUN, { seg: 14, flat: 1 }); p.post(0, 0, 1.15);
      for (const s of [-1, 1]) { p.box(s * 2.05, 0, -.85, .95, 1.5, .8, INK); p.cyl(s * 2.05, .48, -.44, .34, .08, CORAL, { rx: PI / 2, seg: 9, flat: 1 }); p.cyl(s * 2.05, 1.13, -.44, .2, .08, GLOW, { rx: PI / 2, seg: 8, flat: 1 }); p.post(s * 2.05, -.85, .5); }
      BOT.y0 = .28; p.part(0, .28, 0, q => { drawBot(q); J = q.parts; }, (g, t) => {
        let q = BOT.q; if (!q) { const y = C.toys.robot1, P = C.player, d = hyp(P.x - y.x, P.z - y.z), k = t % 7; q = shape([{ k: 'wave', t0: t - k, d: 1.8 }], t); q.rz += sin(t * 2) * .03; q.hy = d < 9 ? clamp(Math.atan2(P.x - y.x, P.z - y.z), -1, 1) : sin(t * .6) * .5; } poseBot(g, q, t);
      });
    },
    async run(m, y) {
      const P = C.player, L = bean() ? E1 : V1, X = y.x, Z = y.z + 2.55, side = P.x > X ? 1 : -1, hx = X + side * 2.55, px = X - side * 2.55, W = C.W;
      const D = 1.6, LAG = .8, list = [], chosen = []; let lag = LAG, on = 0, amt = 0, face = 0, ready = false;
      m.freeze(true); m.shot({ x: X, z: Z - .6, y: 1.45, yaw: 0, dist: 10.6, pitch: .2 }); C.pal.spot = { x: px, z: Z };
      m.clean(() => { BOT.q = null; unpose(); });

      // sàn nhảy sáng theo nhịp, nốt nhạc bay ra từ loa
      const cols = ['#ff7aa2', '#ffd23f', '#7fd8ff', '#9be36b', '#c9a2ff', '#ffab5e'], floor = [0, 1].map(k => m.prop(p => { for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) p.slab((i - 3.5) * 1.12, (j - 1) * 1.12, 1.04, 1.04, (i + j + k) % 2 ? '#fff8e6' : cols[(i * 2 + j + k * 3) % 6], .1); }, X, 0, Z + .05, { shadow: false }));
      const notes = Array.from({ length: 6 }, (_, i) => m.prop(p => { const c = cols[i]; p.ball(0, 0, 0, .2, c, { seg: 7, sy: .8 }); p.box(.16, .02, 0, .07, .72, .07, c); p.box(.3, .56, 0, .32, .16, .07, c, { rz: -.5 }); }, X, 0, Z, { shadow: false }));
      const beatAt = {}; let bt = -1;
      const tick = t => {
        const k = shape(list, t), r = shape(list, t - lag); r.y0 = 0;
        if (ready) { // lúc robot bắt chước thì hai bé quay sang xem
          const want = r.s && !k.s ? .75 : .18; face += (want - face) * .12; const up = .07;
          [[C.hero.a, hx, side], [C.pal.a, px, -side]].forEach(([a, x, s]) => { a.root.position.set(x, .14 + up, Z); poseKid(a, k, -s * face); }); P.x = hx; P.z = Z; placeAt(C.pal, px, Z); C.pal.v = 0; P.yaw = -side * face; C.pal.yaw = side * face;
        }
        r.hy = r.s ? 0 : k.s ? sin(t * 2.5) * .55 : 0; BOT.q = r;
        // nhạc: bé nhảy một câu, robot lặp lại đúng câu đó bằng giọng máy
        for (const [who, q] of [['k', k], ['r', r]]) if (q.s && MOVES[q.s.k].tune) { const id = q.s.t0 * 8 + Math.floor(q.v); if (beatAt[who] !== id) { beatAt[who] = id; const f = MOVES[q.s.k].tune[Math.floor(q.v)] || 523; who === 'k' ? note(f, .3, 'triangle', .22) : note(f / 2, .2, 'square', .06); } }
        const b = Math.floor(t / .4); if (on && b !== bt) { bt = b; floor[0].g.visible = b % 2 === 0; floor[1].g.visible = b % 2 !== 0; b % 2 ? noise(.05, 5200, .1) : note(120, .16, 'sine', .28, 48); }
        notes.forEach((n, i) => { const u = (t * .42 + i / 6) % 1, s = i % 2 ? 1 : -1; n.g.position.set(X + s * (2.05 + u * .9 + sin(t * 2 + i) * .2), 1.6 + u * 3, y.z - .5); n.g.rotation.z = sin(t * 3 + i) * .3; n.g.scale.setScalar(Math.max(.001, amt * sin(u * PI))); });
      };
      floor.forEach(f => f.g.scale.set(.001, 1, .001)); tick(C.now); W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));

      await m.walk(hx, Z); for (let i = 0; i < 14 && hyp(C.pal.x - px, C.pal.z - Z) > 1.5; i++) await wait(m, 120);
      const from = [P.x, P.z, P.yaw, C.pal.x, C.pal.z, C.pal.yaw], turn = (a, b) => a + Math.atan2(sin(b - a), Math.cos(b - a));
      const slide = u => { P.x = from[0] + (hx - from[0]) * u; P.z = from[1] + (Z - from[1]) * u; P.yaw = from[2] + (turn(from[2], 0) - from[2]) * u; C.pal.x = from[3] + (px - from[3]) * u; C.pal.z = from[4] + (Z - from[4]) * u; C.pal.yaw = from[5] + (turn(from[5], 0) - from[5]) * u; C.pal.v = 0; floor.forEach(f => f.g.scale.set(Math.max(.001, u), 1, Math.max(.001, u))); };
      G.sfx('star'); on = 1; await tw(m, 450, slide); ready = true; amt = .7;

      // các nút động tác: mỗi lần một bộ khác nhau
      const keys = G.shuffle(Object.keys(MOVES).filter(k => MOVES[k].icon)).slice(0, bean() ? 4 : 5), bar = G.el('div'); let next = null, endAt = 0;
      bar.style.cssText = 'position:absolute;left:0;right:0;bottom:18px;display:flex;justify-content:center;gap:22px;z-index:29;pointer-events:none;transition:transform .35s,opacity .35s;transform:translateY(190px);opacity:0'; bar.className = 'CT-dance';
      const btns = keys.map((k, i) => { const b = G.el('button', 'CT-b', MOVES[k].icon); b.style.cssText = `position:relative;pointer-events:auto;width:${bean() ? 138 : 124}px;height:${bean() ? 138 : 124}px;font-size:${bean() ? 74 : 66}px;background:${['#ffc2da', '#ffe27a', '#b9e8ff', '#c9f2a8', '#ddc9ff'][i]};transition:transform .15s,box-shadow .15s`; b.setAttribute('aria-label', k); b.onclick = () => { G.sfx('pop'); next = k; }; bar.appendChild(b); return b; });
      C.el.appendChild(bar); m.clean(() => bar.remove());
      const light = k => btns.forEach((b, i) => { const v = keys[i] === k; b.style.transform = v ? 'translateY(-16px) scale(1.14)' : ''; b.style.boxShadow = v ? '0 0 0 9px #fff, 0 16px 0 rgba(0,0,0,.2)' : ''; });
      const go = (k, d) => { const t0 = C.now + .02; list.push({ k, t0, d }); endAt = t0 + d; light(k); };

      await m.say(L[0]); bar.style.transform = 'none'; bar.style.opacity = 1;
      const N = 6; while (chosen.length < N) {                          // bé chọn; để yên một lúc thì hai bé tự nhảy
        const patience = chosen.length ? 1.15 : 2.6;
        await m.guard(new Promise(res => { const f = t => { const free = t > endAt; if (!C.on || !C.busy || (free && (next || t > endAt + patience && t > start + patience))) { W.ticks.delete(f); res(); } }, start = chosen.length ? 0 : C.now; W.ticks.add(f); m.clean(() => { W.ticks.delete(f); res(); }); }));
        const last = chosen[chosen.length - 1], k = next || G.shuffle(keys.filter(x => x !== last))[0]; next = null; chosen.push(k); go(k, D);
      }
      await wait(m, (D + LAG) * 1000 + 150); light(null); bar.style.transform = 'translateY(190px)'; bar.style.opacity = 0;

      // cả ba nhảy cùng lúc, đúng chuỗi động tác bé vừa chọn
      lag = 0; amt = 1; G.sfx('win'); await m.say(L[1]); m.shot({ x: X, z: Z - .6, y: 1.9, yaw: side * .22, dist: 9.6, pitch: .2 });
      let i = 0; for (const k of chosen) { list.push({ k, t0: C.now + .02, d: 1.2 }); if (i++ === 3) m.shot({ x: X, z: Z - .6, y: 1.9, yaw: -side * .22, dist: 9.6, pitch: .2 }); await wait(m, 1220); }
      G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); list.push({ k: 'jump', t0: C.now + .02, d: 1.2 }); m.shot({ x: X, z: Z - .6, y: 1.6, yaw: 0, dist: 10.6, pitch: .2 }); await wait(m, 1300);
      list.push({ k: 'bow', t0: C.now + .02, d: 1.3 }); on = 0; await Promise.all([m.say(L[2]), wait(m, 1400)]);
      await tw(m, 450, u => { amt = 1 - u; floor.forEach(f => f.g.scale.set(Math.max(.001, 1 - u), 1, Math.max(.001, 1 - u))); });
    },
  });

  // ---------- robot2: băng chuyền biến hình
  // bộ đồ: h(p) quanh tâm đầu (bán kính đầu .6), b(p) quanh thân (chân ở 0, thân từ .4 tới 1.05)
  const shell = (p, c) => p.ball(0, .02, -.24, .76, c, { seg: 14 });
  const SUITS = [
    { h(p) { p.soft(0, .3, -.06, 1.4, .58, 1.24, SUN, { b: .16 }); p.soft(0, -.5, -.42, 1.4, 1.2, .56, SUN, { b: .16 }); for (const s of [-1, 1]) { p.cyl(s * .68, 0, 0, .26, .16, CORAL, { rz: -s * PI / 2, seg: 12 }); p.cyl(s * .24, .58, .57, .13, .05, GLOW, { rx: PI / 2, seg: 10, flat: 1 }); } p.cyl(0, .86, 0, .05, .34, STEEL, { seg: 6 }); p.ball(0, 1.28, 0, .15, CORAL, { seg: 8 }); },
      b(p) { p.soft(0, .4, 0, .92, .62, .84, '#62cfd8', { b: .12 }); p.box(0, .55, .41, .56, .32, .04, CREAM); for (let i = 0; i < 3; i++) p.ball(-.17 + i * .17, .71, .44, .06, [CORAL, SUN, LEAF][i], { seg: 6 }); } },
    { h(p) { for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + .17; p.ball(Math.cos(a) * .8, sin(a) * .78, -.12, .34, i % 3 ? (i % 3 === 1 ? '#ff8fc0' : '#ffa9d0') : '#ffc4df', { seg: 9, sz: .4 }); } p.ball(0, .02, -.2, .66, '#ffd23f', { seg: 12 }); },
      b(p) { p.cyl(0, .4, 0, .52, .6, '#6cc95a', { r2: .3, seg: 12 }); for (const s of [-1, 1]) p.ball(s * .5, .62, .1, .34, '#57b84a', { seg: 8, sy: .3, sz: .55, rz: s * .5 }); } },
    { h(p) { for (const s of [-1, 1]) p.ball(s * .42, .82, 0, .38, '#ff5d7a', { seg: 10, sy: .72, sz: .5, rz: s * .35 }); p.ball(0, .74, .04, .19, '#ffd23f', { seg: 8 }); p.ring(0, .34, -.04, .58, .07, '#ff5d7a', { rx: PI / 2, seg: 18 }); },
      b(p) { p.soft(0, .38, 0, 1, .66, .9, '#b48cff', { b: .08 }); p.box(0, .37, 0, .2, .69, .94, SUN); p.box(0, .62, 0, 1.03, .16, .94, SUN); } },
    { h(p) { shell(p, '#ffffff'); p.ring(0, 0, .2, .64, .1, '#5fa8ff', { seg: 20 }); for (const s of [-1, 1]) p.cyl(s * .66, 0, -.2, .22, .14, CORAL, { rz: -s * PI / 2, seg: 10 }); p.cyl(.4, .6, -.2, .04, .4, STEEL, { seg: 5, rz: -.2 }); p.ball(.48, 1.02, -.2, .1, CORAL, { seg: 7 }); },
      b(p) { p.soft(0, .4, 0, .88, .62, .8, '#ffffff', { b: .16 }); p.soft(0, .42, -.5, .7, .62, .34, '#cfd9e8', { b: .1 }); p.box(0, .6, .4, .44, .26, .05, '#5fa8ff'); p.ball(-.1, .73, .44, .05, CORAL, { seg: 6 }); p.ball(.1, .73, .44, .05, SUN, { seg: 6 }); } },
    { h(p) { shell(p, '#6cc95a'); for (const s of [-1, 1]) { p.ball(s * .34, .66, .08, .2, '#6cc95a', { seg: 9 }); p.ball(s * .34, .7, .22, .12, '#ffffff', { seg: 8 }); p.ball(s * .34, .7, .32, .06, INK, { seg: 6 }); } for (let i = 0; i < 4; i++) p.cone(0, .74 - i * .22, -.28 - i * .2, .17, .34, SUN, { seg: 5, rx: -.2 - i * .42 }); },
      b(p) { p.soft(0, .38, 0, .86, .64, .8, '#6cc95a', { b: .22 }); p.ball(0, .66, .32, .3, '#e8ffd0', { seg: 9, sz: .5 }); p.cone(0, .5, -.35, .24, .8, '#6cc95a', { seg: 8, rx: -1.9 }); } },
  ];
  let lastSuit = 0;
  const V2 = ['Lên máy biến hình nào!', 'Ôi, hai bạn biến hình rồi!'], E2 = [EN('Ride the magic machine!'), EN('Wow! Look at you!')];
  C.toy({
    id: 'robot2', block: 'robot', at: [4.9, -1.7], icon: '🎁', name: 'Máy biến hình', r: 4.4, kid: 'both',
    lines: () => [...V2, ...E2],
    async run(m) {
      const b = C.blocks.robot, P = C.player, W = C.W, L = bean() ? E2 : V2, CX = b.x + 3.9, BZ = b.z - 3.02, GZ = b.z - 1.2, sibOf = a => a === (bean() ? C.hero.a : C.pal.a);
      const sink = u => { if (!belt || !belt.g) return; belt.g.scale.y = Math.max(.001, u); belt.g.visible = u > .02; };   // đồ trên băng chuyền thụt xuống, nhường chỗ
      const belt = b.parts.find(a => abs(a.z + 3.2) < .01 && abs(a.y - 1.05) < .01), R = [{ a: C.hero.a, x0: CX - 2.55, x: CX - 2.55, k: 0 }, { a: C.pal.a, x0: CX - 4.15, x: CX - 4.15, k: 0 }], list = []; let mode = '', work = 0, thump = -1;
      m.freeze(true); m.shot({ x: CX - 1.6, z: b.z - 2.4, y: 2.2, yaw: 0, dist: 11.5, pitch: .24 }); C.pal.spot = { x: R[1].x0, z: GZ };
      m.clean(() => { sink(1); unpose(); });
      const puffs = Array.from({ length: 5 }, (_, i) => m.prop(p => { p.ball(0, 0, 0, .34 + (i % 3) * .08, ['#ffffff', '#ffe3ef', '#e2f6ff', '#fff6cf', '#eee4ff'][i], { seg: 8, flat: 1 }); }, CX, 3.6, b.z - 3.2, { shadow: false }));
      const SEAT = r => 1.2 - (sibOf(r.a) ? .26 : .36);                 // mông bé vừa chạm mặt băng chuyền
      const tick = t => {
        puffs.forEach((p, i) => { const u = (t * .9 + i / 5) % 1; p.g.position.set(CX + sin(i * 2.4) * 1.25 * u, 3.75 + u * 2.4, b.z - 3.2); p.g.scale.setScalar(Math.max(.001, work * sin(u * PI))); });
        if (work > .5) { const n = Math.floor(t / .22); if (n !== thump) { thump = n; n % 2 ? noise(.06, 900 + (n % 5) * 500, .12) : note([262, 330, 392, 523][(n / 2) % 4], .12, 'square', .05); } }
        if (!mode) return; const q = shape(list, t);
        for (const r of R) {
          const h = r.k, sit = mode === 'ride', in_ = clamp(1.35 - abs(r.x - CX), 0, 1), s = 1 - .16 * smooth(in_ * 1.4);
          r.a.root.position.set(r.x, .14 + SEAT(r) * h + (r.arc || 0), GZ + (BZ - GZ) * h);
          if (sit) { r.a.pose('sit', t); r.a.rig.armL.rotation.set(-.35, 0, .5 + sin(t * 5 + r.x) * .25); r.a.rig.armR.rotation.set(-.35, 0, -.5 - sin(t * 5 + r.x) * .25); r.a.root.rotation.set(0, 0, sin(t * 5) * .03, 'YXZ'); r.a.root.scale.setScalar(s); } else poseKid(r.a, q, 0);
          if (r === R[0]) { P.x = r.x; P.z = GZ; P.yaw = 0; } else { placeAt(C.pal, r.x, GZ); C.pal.v = 0; C.pal.yaw = 0; }
        }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));

      // chọn hai bộ đồ khác nhau, khác lần trước
      const n = SUITS.length, s0 = (lastSuit + 1 + Math.floor(Math.random() * 2)) % n, s1 = (s0 + 1 + Math.floor(Math.random() * (n - 1))) % n; lastSuit = s0;
      const dress = (r, S) => { const k = sibOf(r.a) ? .9 : 1; r.suit = [[S.h, r.a.rig.head, sibOf(r.a) ? 1.02 : 1], [S.b, r.a.rig.body, k]].map(([f, to, s]) => { const o = m.prop(f, 0, 0, 0, { shadow: false }); C.scene.remove(o.g); to.add(o.g); o.g.position.set(0, 0, 0); o.g.scale.setScalar(s); o.s = s; m.clean(() => o.g.removeFromParent()); return o; }); };

      await m.walk(R[0].x0, GZ); for (let i = 0; i < 14 && hyp(C.pal.x - R[1].x0, C.pal.z - GZ) > 1.4; i++) await wait(m, 120);
      const from = [P.x, P.z, P.yaw, C.pal.x, C.pal.z, C.pal.yaw], turn = a => a + Math.atan2(sin(-a), Math.cos(-a));
      await tw(m, 380, u => { P.x = from[0] + (R[0].x0 - from[0]) * u; P.z = from[1] + (GZ - from[1]) * u; P.yaw = from[2] + (turn(from[2]) - from[2]) * u; C.pal.x = from[3] + (R[1].x0 - from[3]) * u; C.pal.z = from[4] + (GZ - from[4]) * u; C.pal.yaw = from[5] + (turn(from[5]) - from[5]) * u; C.pal.v = 0; sink(1 - u); });
      mode = 'stand'; await m.say(L[0]);
      for (const r of R) { G.sfx('pop'); await tw(m, 480, u => { r.k = u; r.arc = sin(u * PI) * .8; }); r.arc = 0; }
      mode = 'ride'; await wait(m, 350);

      // chạy qua máy: bé vào, máy rung xì khói, bé ra trong bộ đồ mới
      m.shot({ x: CX, z: b.z - 2.4, y: 2.3, yaw: 0, dist: 11.5, pitch: .24 }); const GO = 6.7;
      await tw(m, 6600, e => { const u = lin(e); R.forEach((r, i) => { r.x = r.x0 + GO * u; if (!r.suit && r.x > CX) { dress(r, SUITS[i ? s1 : s0]); G.sfx('correct'); } }); work += ((R.some(r => abs(r.x - CX) < 1.5) ? 1 : 0) - work) * .12; });
      work = 0; G.sfx('star'); m.shot({ x: CX + 3.4, z: b.z - 1.6, y: 1.6, yaw: 0, dist: 8.6, pitch: .16 });
      mode = 'stand'; for (const r of R) { const x0 = r.x, dx = r === R[0] ? .55 : -.3; G.sfx('pop'); await tw(m, 480, u => { r.k = 1 - u; r.x = x0 + dx * u; r.arc = sin(u * PI) * .8; }); r.arc = 0; }
      G.sfx('win'); const show = G.shuffle(['spin', 'sway', 'jump', 'up', 'flap']).slice(0, 3); if (!show.includes('spin')) show[0] = 'spin';
      const dance = (async () => { for (const k of show) { const t0 = C.now + .02; list.push({ k, t0, d: 1.6 }); MOVES[k].tune.forEach((f, i) => { m.nap(i * 400).then(() => note(f, .3, 'triangle', .2)).catch(() => {}); }); await wait(m, 1650); } })(); await Promise.all([m.say(L[1]), dance]);

      // bộ đồ bay lên rồi tan thành sao
      G.sfx('star'); list.push({ k: 'up', t0: C.now + .02, d: 1.4 });
      await tw(m, 700, u => { for (const r of R) for (const o of r.suit) { o.g.position.y = u * 1.6; o.g.scale.setScalar(Math.max(.001, o.s * (1 + u * .25) * (1 - u * u * u))); } }); G.burst(innerWidth / 2, innerHeight * .4); G.sfx('pop');
      await tw(m, 700, sink); await wait(m, 200);
    },
  });
})();


// ===== Trò chơi ở Rừng Cổ Thụ =====
// rung1: gãi mũi gấu ngủ bằng lông chim, gấu hắt xì thổi hai bé bay vèo vào đống lá; mỗi lần văng ra một thứ khác (bướm, hoa, sao).
// rung2: nhún trên nấm lò xo, càng nhún càng cao, đổi chỗ, lộn vòng, rồi vọt lên trời và thả dù (bồ công anh, lá đỏ, nấm) trôi xuống.
// rung3: rung chuông gọi chim mẹ xuống, cưỡi chim bay một vòng quanh rừng, chui qua mây (mây dính đầu thành mũ) và cầu vồng, chạm thì chim lộn vòng.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, pal = C.pal, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, hyp = Math.hypot, Y0 = .14;
  const rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), muot = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)];
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
  const INK = '#2b2140', WHITE = '#fffaf0', WOOD = '#b9834f', WOOD2 = '#d8a86c', BARK = '#7d553c', DO = ['#e2453c', '#ff7a3d', '#ffb52e', '#c9302f', '#ff9a4d'];

  // ---------- đồ dùng chung
  const loop = (m, f) => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); };
  const thang = (m, ms, f) => m.guard(new Promise(res => { const t0 = C.now, k = t => { const u = Math.min(1, (t - t0) / (ms / 1000)); f(u); if (u >= 1) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); }));      // đi đều, không nhanh chậm
  const nghi = (m, s) => thang(m, s * 1000, () => {}), bo = q => q.catch(() => {});
  const cham = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };     // bé chạm bất cứ đâu
  const noi = (m, L) => i => { const q = m.say(L[i]); bo(q); return q; };
  // hai bé do trò điều khiển: k.on thì đứng ở (x, y, z), rx: lộn quanh bụng
  const haiBe = m => {
    const K = [{ o: P, a: C.hero.a }, { o: pal, a: pal.a }].map(k => ({ ...k, on: false, x: 0, y: 0, z: 0, yaw: 0, rx: 0, rz: 0, tu() { this.x = this.o.x; this.z = this.o.z; this.y = 0; this.yaw = this.o.yaw; this.rx = this.rz = 0; this.on = true; }, dang(a) { if (this.o === P) P.anim = a || 'idle'; else pal.anim = a || null; } })), spot = { x: 0, z: 0 };
    loop(m, () => { for (const k of K) if (k.on) { const r = k.a.root; k.o.x = k.x; k.o.z = k.z; k.o.v = 0; k.o.yaw = k.yaw; if (k.o === pal) { spot.x = k.x; spot.z = k.z; pal.spot = spot; } if (k.gan) continue; r.position.set(k.x, Y0 + k.y + 1.1 - 1.1 * cos(k.rx), k.z - 1.1 * sin(k.rx)); r.rotation.set(k.rx, k.yaw, k.rz); } });
    m.clean(() => { for (const k of K) k.on = false; P.v = pal.v = 0; }); return K;
  };
  const nhay = (m, k, x, y, z, h, ms, yaw) => { const a = k.x, b = k.y, c = k.z, w = k.yaw; G.sfx('pop'); return thang(m, ms, u => { k.x = lerp(a, x, u); k.z = lerp(c, z, u); k.y = lerp(b, y, u) + 4 * h * u * (1 - u); if (yaw != null) k.yaw = turn(w, yaw, u); }); };
  // một đàn vật nhỏ giống nhau, vài màu: mỗi màu một lượt vẽ. fn(i, t, o) đặt o.x y z rx ry rz s sx
  const dan = (m, ves, n, fn) => {
    const T = window.THREE, D = new T.Object3D(), o = {}, L = ves.map(v => { const p = new C.Paint(); v(p); const im = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), Math.ceil(n / ves.length)); im.frustumCulled = false; C.scene.add(im); return im; });
    const ve = t => { for (let i = 0; i < n; i++) { o.x = o.y = o.z = o.rx = o.ry = o.rz = 0; o.s = 0; o.sx = 1; fn(i, t, o); const s = Math.max(.0001, o.s); D.position.set(o.x, o.y + Y0, o.z); D.rotation.set(o.rx, o.ry, o.rz); D.scale.set(s * o.sx, s, s); D.updateMatrix(); L[i % L.length].setMatrixAt((i / L.length) | 0, D.matrix); } for (const im of L) im.instanceMatrix.needsUpdate = true; };
    ve(C.now); loop(m, ve); m.clean(() => L.forEach(im => { C.scene.remove(im); im.geometry.dispose(); im.dispose(); }));
  };
  // mượn một con vật cử động có sẵn trong vùng (gấu, chim mẹ): ẩn con thật, dùng bản sao cùng hình để diễn, xong thì trả lại
  const muon = (m, i, j, x, z) => { const B = C.VUNG.rung, t = B.tiles.find(q => q.i === i && q.j === j), a = t && t.parts.slice().sort((p, q) => hyp(p.x - x, p.z - z) - hyp(q.x - x, q.z - z))[0]; if (!a || !a.g) throw new Error('rừng chưa dựng mảnh ' + i + ',' + j); const g = a.g.clone(); g.visible = true; g.position.set(B.x + a.x, .13 + a.y, B.z + a.z); g.rotation.set(0, 0, 0); g.scale.set(1, 1, 1); C.scene.add(g); a.g.visible = false; m.clean(() => { C.scene.remove(g); a.g.visible = true; }); return g; };
  const hinh = (m, cha, ve, x = 0, y = 0, z = 0) => { const p = new C.Paint(); ve(p); const g = p.mesh(); g.position.set(x, y, z); cha.add(g); m.clean(() => { cha.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); return g; };
  const dinhDau = a => { const y = a.root.position.y; a.root.updateWorldMatrix(true, true); return new window.THREE.Box3().setFromObject(a.rig.head).max.y - y; };

  const phan = (i, j, x, z) => { const t = C.VUNG.rung.tiles.find(q => q.i === i && q.j === j); return t && t.parts.find(p => hyp(p.x - x, p.z - z) < 1.5); };

  // ================================================================ rung1: gấu hắt xì
  const V1 = ['Suỵt! Con gãi mũi gấu thử xem!', 'Hắt xì! Bay vèo vèo!', 'Gấu cười rồi lại ngủ khò!'], E1 = ['Shh! Tickle the bear!', 'Achoo! Wheee!', 'Good night, funny bear!'].map(EN);
  const long = p => { p.cyl(0, 0, -.1, .035, 1.9, WHITE, { seg: 5, rx: PI / 2, r2: .015 }); p.ball(0, 0, 1.15, .3, '#2fa3b5', { seg: 10, sy: .16, sz: 2.4 }); p.ball(0, .03, 1.4, .2, '#8fe3df', { seg: 8, sy: .14, sz: 2.2 }); p.ball(0, 0, 1.85, .13, '#ffd23f', { seg: 7, sy: .2, sz: 1.8 }); };
  // thứ văng ra khỏi mũi gấu
  const buom = c => p => { for (const s of [-1, 1]) { p.ball(s * .2, 0, .08, .2, c, { seg: 7, sy: .14, sz: 1.2 }); p.ball(s * .16, 0, -.16, .14, '#fff3b0', { seg: 6, sy: .14 }); } p.ball(0, .02, 0, .05, INK, { seg: 5, sz: 4 }); };
  const bong = c => p => { p.cyl(0, 0, 0, .05, .75, '#4aa84e', { seg: 4 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .2, .82, sin(i * 1.257) * .2, .16, c, { seg: 6, sy: .5 }); p.ball(0, .87, 0, .12, c === '#ffd23f' ? '#ff9f43' : '#ffd23f', { seg: 6 }); p.ball(.14, .3, 0, .13, '#6cc95a', { seg: 5, sy: .4 }); };
  const sao = c => p => { const T = p.T, s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .17 : .38; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } const g = new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }).translate(0, 0, -.05); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); };
  const LA = c => p => p.ball(0, 0, 0, .3, c, { seg: 6, sy: .1, sz: 1.5, flat: 1 });
  C.toy({
    id: 'rung1', block: 'rung', at: [-52, -3.4], icon: '🤧', name: 'Gãi mũi gấu', kid: 'both', r: 3.6, lines: () => [...V1, ...E1],
    build(p) {                                                          // gốc cây cắm lông chim đủ màu
      p.at(.8, 0, -2.6, 0, q => { q.cyl(0, 0, 0, .55, .7, BARK, { seg: 9, r2: .45, solid: true }); q.cyl(0, .69, 0, .45, .04, WOOD2, { seg: 9 }); q.cyl(0, .72, 0, .26, .45, '#5fc9b0', { seg: 10, r2: .32 }); q.cyl(0, .9, 0, .305, .1, '#ffd23f', { seg: 10 });
        for (const [x, a, c, d] of [[-.12, .45, '#2fa3b5', '#8fe3df'], [.12, -.4, '#ff7a6b', '#ffc2a8'], [0, .02, '#ffb52e', '#fff0ad']]) { q.cyl(x, 1, 0, .03, .5, WHITE, { seg: 4, rz: a }); q.ball(x - sin(a) * .95, 1 + cos(a) * .95, 0, .2, c, { seg: 8, sy: 2.4, sz: .22, rz: a }); q.ball(x - sin(a) * 1.05, 1 + cos(a) * 1.05, .04, .12, d, { seg: 6, sy: 2.4, sz: .22, rz: a }); } });
    },
    async run(m, y) {
      const say = noi(m, G.KID === 'bean' ? E1 : V1), B = C.VUNG.rung, X = B.x, Z = B.z, K = haiBe(m), [h, e] = K, bear = muon(m, 0, 1, -55, -9.8), NX = X - 57.3, NY = 1.8, NZ = Z - 7.5, st = { f: 0, nod: 0, lac: 0, mat: 0, mieng: 0, gai: 0, cam: 1, rung: 0 };
      // mắt mở, miệng tròn: chỉ hiện khi gấu tỉnh
      const mat = hinh(m, bear, p => { for (const s of [-1, 1]) { p.ball(s * .6, 0, 0, .33, '#ffffff', { seg: 10 }); p.ball(s * .56, -.02, .2, .2, INK, { seg: 9 }); p.ball(s * .56 + .07, .08, .37, .07, '#ffffff', { seg: 6 }); } }, -2.3, 1.82, 1.86), mieng = hinh(m, bear, p => { p.ball(0, 0, 0, .3, '#6b2f3a', { seg: 10, sz: .5 }); p.ball(0, -.12, .08, .18, '#ff8fa3', { seg: 8, sz: .5, sy: .6 }); }, -2.3, .86, 2.18);
      loop(m, t => {
        const f = st.f + st.rung * sin(t * 45) * .03; bear.scale.set(1 + f * .07, Math.max(.6, 1 + f * .2 + (abs(st.f) < .05 ? sin(t * 1.5) * .04 : 0)), 1 + f * .05 + Math.max(0, -f) * .16); bear.rotation.x = -f * .07 + st.nod; bear.rotation.z = st.lac * sin(t * 17) * .035; bear.position.y = .28 + st.lac * abs(sin(t * 8.5)) * .12;
        mat.scale.set(1, Math.max(.001, st.mat), Math.max(.001, st.mat)); mat.visible = st.mat > .02; mieng.scale.setScalar(Math.max(.001, st.mieng)); mieng.visible = st.mieng > .02;
      });
      const zzz = phan(0, 1, -57.3, -7.8), tatZ = v => { if (zzz && zzz.g) zzz.g.visible = v; }; m.clean(() => tatZ(true));
      m.freeze(true); m.shot({ x: X - 57.3, z: Z - 6.6, y: 1.9, yaw: .12, dist: 12, pitch: .2 });
      pal.spot = { x: X - 55.5, z: Z - 5.9 }; await m.walk(X - 59, Z - 5.7);
      // đống lá đón hai bé
      const dong = { s: 0, ep: 0 }, LX = X - 56.9, LZ = Z + 1.2, pile = m.prop(p => { p.ball(0, 0, 0, 2.6, '#e8623a', { seg: 14, sy: .42, sz: .8, top: '#ffb347' }); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46) * 2.5, q = 1 - (r / 2.62) ** 2; p.ball(cos(a) * r, 1.09 * Math.sqrt(Math.max(0, q)) + .05, sin(a) * r * .8, .3, DO[i % 5], { seg: 5, sy: .16, sz: 1.5, ry: a, rx: .3, flat: 1 }); } }, LX, 0, LZ, { sr: 2.6 });
      loop(m, () => pile.g.scale.set(Math.max(.001, dong.s * (1 + dong.ep * .12)), Math.max(.001, dong.s * (1 - dong.ep * .4)), Math.max(.001, dong.s * (1 + dong.ep * .12)))); bo(thang(m, 500, u => { dong.s = muot(u); }));
      // lông chim trong tay hai bé
      const fe = [0, 1].map(() => m.prop(long, 0, -9, 0, { shadow: false })), V = new window.THREE.Vector3(); let bay = 0;
      loop(m, t => K.forEach((k, i) => {
        const s = i ? 1 : -1, r = k.a.rig, g = fe[i].g; if (st.cam > 0) { r.armR.rotation.x = -1.45 * st.cam; r.armR.rotation.z = .15; r.armL.rotation.x = -1.2 * st.cam; r.armL.rotation.z = -.2; const w = st.gai * sin(t * 26 + i * 2) * .22; g.position.set(lerp(k.o.x, NX, .24), 1.36, lerp(k.o.z, NZ, .3)); V.set(NX + s * .1 + w, NY + .05 + st.gai * cos(t * 21 + i) * .14 - (1 - st.gai) * .5, NZ + .35); g.lookAt(V); }
        else if (bay) { const u = t - bay; g.position.set(NX + s * (1.4 + u * 2.6), 1.4 + 6 * u - 2.6 * u * u, NZ + 1.4 + u * 3.4); g.rotation.set(u * 5, u * 4, i); g.visible = g.position.y > .1; }
      }));
      P.yaw = Math.atan2(NX - P.x, NZ - P.z); pal.yaw = Math.atan2(NX - pal.spot.x, NZ - pal.spot.z);
      let want = 0; cham(m, () => { want++; }); const s0 = say(0); await nghi(m, .8);
      // ba lần gãi, mỗi lần gấu phồng thêm: ha… ha… ha…
      for (let i = 0; i < 3; i++) {
        const t1 = C.now + (i ? 1.1 : 1.5); while (!want && C.now < t1) await m.nap(30); want = Math.max(0, Math.min(1, want - 1));
        for (let k = 0; k < 5; k++) setTimeout(() => note(1150 + k * 90 + i * 120, .06, 'sine', .09, 1500), k * 85); await thang(m, 620, u => { st.gai = sin(u * PI) ** .5; }); st.gai = 0;
        const f0 = st.f; note(120 + i * 30, .5, 'sawtooth', .09, 165 + i * 45); noise(.45, 420 + i * 120, .12); await thang(m, 480, u => { st.f = lerp(f0, .3 + i * .3, muot(u)); st.mieng = sin(u * PI) * .7; });
      }
      await Promise.race([s0, nghi(m, 1.5)]); bo(thang(m, 200, u => { st.cam = 1 - u * .4; }));
      note(180, 1, 'sawtooth', .12, 330); noise(1, 650, .2); await thang(m, 950, u => { st.f = lerp(.9, 1.7, muot(u)); st.mieng = muot(u) * 1.2; st.rung = u; });
      st.rung = 0; tatZ(false); await nghi(m, .45);
      // HẮT XÌ!
      const loai = pick([0, 1, 2]), mau = [['#ff7aa8', '#4db8f0', '#ffb52e', '#b48cff'].map(buom), ['#ff7aa2', '#ffffff', '#ffd23f', '#b48cff'].map(bong), ['#ffd23f', '#ff8fb8', '#7ae0ff', '#fff3a0'].map(sao)][loai], N = 44, tS = C.now, D = Array.from({ length: N }, (_, i) => ({ a: rnd(-1.05, 1.05), r: rnd(3.5, 11.5), y: rnd(.6, 4.6), w: rnd(0, 6), d: rnd(0, .35), s: rnd(.8, 1.4) })); let tan = 1;
      // hoa chỉ mọc quanh đống lá, không mọc ngay chỗ hai bé đứng
      if (loai === 1) for (const d of D) { const x = NX + sin(d.a) * d.r - LX, z = NZ + cos(d.a) * d.r - LZ; if (hyp(x, z / .8) < 3.1) d.r += 3.2; }
      dan(m, mau, N, (i, t, o) => {
        const d = D[i], u = t - tS - d.d; if (u < 0) return; const q = 1 - Math.exp(-2.1 * u), R = d.r * q; o.x = NX + sin(d.a) * R; o.z = NZ + .5 + cos(d.a) * R; o.s = d.s * Math.min(1, u * 5) * tan;
        if (loai === 0) { o.x += sin(t * 1.1 + d.w) * .9 * q; o.z += cos(t * .9 + d.w) * .9 * q; o.y = NY + d.y * q * .9 + sin(t * 2.3 + d.w) * .45; o.ry = t * .8 + d.w; o.sx = .35 + .65 * abs(sin(t * 11 + d.w)); o.rx = 1.05; }
        else if (loai === 1) { const v = Math.min(1, u / 1.1); o.y = v < 1 ? NY * (1 - v) + 4 * d.y * v * (1 - v) : 0; o.rx = v < 1 ? v * 6.28 : 0; o.rz = v < 1 ? 0 : sin(t * 2 + d.w) * .12; if (v >= 1) o.s *= 1 + .5 * Math.exp(-6 * (u - 1.1)) * sin((u - 1.1) * 18); o.s *= 1.15; }
        else { o.y = NY + d.y * q * 1.1 + sin(t * 1.6 + d.w) * .5; o.rz = sin(t * 2 + d.w) * .6; o.ry = sin(t * 1.4 + d.w) * .8; o.s *= .85 + .35 * sin(t * 6 + d.w); }
      });
      dan(m, DO.slice(0, 3).map(LA), 27, (i, t, o) => { const u = t - tS - (i % 5) * .04; if (u < 0 || u > 3) return; const a = (i * 37 % 27 / 27 - .5) * 2.3, q = 1 - Math.exp(-2.6 * u), R = (4 + i * 13 % 9) * q; o.x = NX + sin(a) * R; o.z = NZ + .5 + cos(a) * R; o.y = Math.max(.1, NY + 3.4 * q - 1.5 * u + (i % 4) * .3); o.rx = t * 5 + i; o.ry = t * 3 + i; o.s = Math.min(1, (3 - u) * 2); });
      noise(.9, 900, .55); noise(.5, 2600, .3); note(300, .5, 'sawtooth', .2, 60); note(520, .22, 'square', .1, 140); st.cam = 0; bay = tS; say(1);
      bo(thang(m, 900, u => { st.f = u < .16 ? lerp(1.7, -1.1, u / .16) : lerp(-1.1, 0, muot((u - .16) / .84)); st.nod = u < .16 ? u * 1.1 : .176 * (1 - muot((u - .16) / .84)); st.mieng = 1.3 * (1 - u); }));
      m.shot({ x: X - 56.6, z: Z - 1.6, y: 3.1, yaw: .34, dist: 18, pitch: .24 });
      const cao = rnd(5.4, 6.8), vong = pick([1, 2]); K.forEach((k, i) => { k.tu(); k.yaw = PI; k.dang('cheer'); });
      const from = K.map(k => ({ x: k.x, z: k.z })); await thang(m, 1450, u => K.forEach((k, i) => { const v = clamp(u * 1.06 - i * .06, 0, 1); k.x = lerp(from[i].x, LX + (i ? 1.05 : -1.05), v); k.z = lerp(from[i].z, LZ + .1, v); k.y = 4 * (cao - i * .7) * v * (1 - v); k.rx = -(i ? 3 - vong : vong) * 2 * PI * muot(v); }));
      // phịch! chìm vào đống lá rồi ló ra
      noise(.4, 1700, .35); note(150, .2, 'sine', .3, 70); const tP = C.now; dan(m, DO.slice(1, 4).map(LA), 24, (i, t, o) => { const u = t - tP; if (u > 2.4) return; const a = i * 2.4, R = 1.2 + (i % 5) * .55 * Math.min(1, u * 2); o.x = LX + cos(a) * R; o.z = LZ + sin(a) * R * .8; o.y = Math.max(.1, .6 + (3.4 + i % 3) * u - 2.9 * u * u); o.rx = t * 6 + i; o.rz = t * 4; o.s = Math.min(1, (2.4 - u) * 2); });
      K.forEach(k => { k.rx = 0; k.yaw = 0; k.dang('idle'); }); await thang(m, 260, u => { dong.ep = sin(u * PI / 2); K.forEach(k => { k.y = -1.25 * u; }); }); await nghi(m, .55);
      const la = K.map(k => m.prop(LA('#ff7a3d'), 0, -9, 0, { shadow: false, s: 1.5 })), top = K.map(k => dinhDau(k.a)); loop(m, t => K.forEach((k, i) => { const g = la[i].g; g.position.set(k.x + (i ? .06 : -.05), k.a.root.position.y + top[i] + .02 + k.a.rig.root.position.y, k.z); g.rotation.set(.1, .7 + i, sin(t * 3) * .08); }));
      G.sfx('win'); K.forEach(k => k.dang('cheer')); await thang(m, 420, u => { dong.ep = 1 - u; K.forEach(k => { k.y = lerp(-1.25, .55, u) + sin(u * PI) * .7; }); });
      // gấu mở mắt, ngơ ngác, rồi cười rung cả bụng
      m.shot({ x: X - 57, z: Z - 3.4, y: 2.4, yaw: .22, dist: 15.5, pitch: .24 }); await thang(m, 260, u => { st.mat = muot(u); }); await nghi(m, .9); K.forEach(k => { k.dang('wave'); });
      for (let i = 0; i < 5; i++) setTimeout(() => note(i % 2 ? 165 : 196, .16, 'triangle', .28, i % 2 ? 140 : 160), i * 210); await thang(m, 1300, u => { st.lac = sin(u * PI) ** .5; st.mieng = sin(u * PI) * .8; }); st.lac = st.mieng = 0;
      const s2 = say(2); note(220, .9, 'sine', .2, 110); await thang(m, 900, u => { st.mieng = sin(u * PI); st.f = sin(u * PI) * .5; st.mat = 1 - muot(u * 1.4 - .2); }); st.mat = 0; st.f = 0; tatZ(true);
      await s2; await nghi(m, .5); la.forEach(q => q.remove()); K.forEach(k => k.dang()); const y1 = K.map(k => k.y); await thang(m, 700, u => { tan = 1 - muot(u); dong.s = 1 - muot(u); K.forEach((k, i) => { k.y = y1[i] * (1 - muot(u)); }); }); K.forEach(k => k.dang('cheer')); await Promise.all(K.map((k, i) => nhay(m, k, X - 53.6 + i * 1.9, 0, Z - 2.2 + i * .4, 1.3, 620, 0))); K.forEach(k => { k.dang(); k.on = false; });
    },
  });

  // ================================================================ rung2: nấm lò xo
  const V2 = ['Con chạm để nhún thật cao nhé!', 'Vọt lên trời nào!', 'Thả dù trôi êm quá!'], E2 = ['Tap to bounce up high!', 'Up, up, up!', 'Float down like a leaf!'].map(EN);
  const NAM = [[-3.3, .3, 1.15, 1.65, '#4d9cf0', '#a5d8ff'], [0, -1.7, 1.6, 2.05, '#ff6fa3', '#ffc0d8'], [3.3, .3, 1.15, 1.65, '#ffab2e', '#ffe08a']], NEN = [-9, -9, -9], TAM = [0, 0, 0];     // [x, z, cao mặt mũ, bán kính, màu]; giây vừa bị nhún, độ bẹp đang giữ
  const bep = (i, t) => { const u = t - NEN[i]; return 1 - TAM[i] * .42 + (u > 0 && u < 1.4 ? .3 * Math.exp(-3.6 * u) * sin(u * 19) : 0); };
  const DU = [
    p => { p.cyl(0, 0, 0, .045, 1.9, '#7cc24f', { seg: 5 }); p.ball(0, 1.95, 0, .2, '#b98d63', { seg: 7 }); for (let i = 0; i < 26; i++) { const y = 1 - i / 25 * 1.25, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4; p.ball(cos(a) * r * 1.15, 1.95 + y * 1.15, sin(a) * r * 1.15, .2, '#ffffff', { seg: 5, flat: 1 }); p.ball(cos(a) * r * .6, 1.95 + y * .6, sin(a) * r * .6, .07, '#e8f4ff', { seg: 4, flat: 1 }); } },
    p => { p.cyl(0, 0, 0, .05, 1.7, '#a8483a', { seg: 5 }); for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .95; p.ball(cos(a) * .85, 1.85 - abs(i - 2) * .06, sin(a) * .85, .52, i % 2 ? '#ff7a3d' : '#e2453c', { seg: 8, sy: .16, sz: 2.1, ry: PI / 2 - a, flat: 0 }); } p.ball(0, 1.88, .1, .7, '#e2453c', { seg: 9, sy: .2 }); for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .95; p.ball(cos(a) * .8, 1.97, sin(a) * .8, .05, '#ffd23f', { seg: 4, sz: 13, ry: PI / 2 - a }); } },
    p => { p.cyl(0, 0, 0, .1, 1.8, '#fff3df', { seg: 7 }); p.ball(0, 1.62, 0, 1.5, '#8a62d9', { seg: 14, sy: .52, top: '#c9a8ff' }); p.cyl(0, 1.2, 0, 1.44, .42, '#f4d9b0', { seg: 14 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? .95 : 0, k = i % 2 ? 1 : .55; p.ball(cos(a) * r * k * 1.1, 1.64 + .78 * Math.sqrt(1 - (r * k * 1.1 / 1.5) ** 2), sin(a) * r * k * 1.1, .19, '#fff8e8', { seg: 6, sy: .5 }); } },
  ];
  C.toy({
    id: 'rung2', block: 'rung', at: [33.5, 46.3], icon: '🍄', name: 'Nhún nấm lò xo', kid: 'both', r: 4.4, lines: () => [...V2, ...E2],
    build(p) {
      NAM.forEach(([x, z, h, R, c, c2], i) => {
        p.solid(x, z, 1.5, 1.5); p.cyl(x, 0, z, .8, .12, '#6cb455', { seg: 10 });
        p.part(x, 0, z, q => {
          q.cyl(0, 0, 0, R * .34, h * .72, '#ffe9c9', { seg: 8, r2: R * .26 }); for (const k of [.22, .42, .6]) q.cyl(0, h * k, 0, R * .37, .1, '#f0b878', { seg: 8, open: true });            // chân nấm có vòng như lò xo
          q.ball(0, h * .66, 0, R, c, { seg: 12, ry2: h * .34, top: c2 }); for (let j = 0; j < 6; j++) { const a = j * 1.047 + i, r = R * .66; q.cyl(cos(a) * r, h * .87, sin(a) * r, .21, .07, '#fff8e8', { seg: 6, r2: .15, rx: sin(a) * .28, rz: -cos(a) * .28 }); }
          if (i === 1) { for (const s of [-1, 1]) { q.ball(s * .5, h * .7, R * .86, .15, INK, { seg: 6 }); q.ball(s * .5 + .05, h * .74, R * .93, .05, '#ffffff', { seg: 4 }); } q.ball(0, h * .59, R * .95, .1, '#a8434f', { seg: 5, sy: .8 }); }
        }, (g, t) => { const k = bep(i, t); g.scale.set(1 + (1 - k) * .45, k, 1 + (1 - k) * .45); });
      });
    },
    async run(m, y) {
      const say = noi(m, G.KID === 'bean' ? E2 : V2), X = y.x, Z = y.z, K = haiBe(m), T0 = C.now; let want = 0, nay = 0; m.clean(() => { for (let i = 0; i < 3; i++) { NEN[i] = -9; TAM[i] = 0; } });
      m.freeze(true); C.noCar = true; m.shot({ x: X, z: Z, y: 2.6, yaw: -.28, dist: 14.5, pitch: .24 });
      // bào tử sáng bay lên và vòng nấm con mọc theo từng cú nhún
      const BT = Array.from({ length: 60 }, () => ({ t: -9, x: 0, y: 0, z: 0, a: 0, r: 0, s: 1 })); let bi = 0; dan(m, ['#fff59a', '#ffb3d1', '#b5f0ff'].map(c => p => p.ball(0, 0, 0, .16, c, { seg: 6, flat: 1 })), 60, (i, t, o) => { const b = BT[i], u = (t - b.t) / 2.6; if (u < 0 || u > 1) return; const q = 1 - (1 - u) * (1 - u); o.x = b.x + cos(b.a) * b.r * q + sin(t * 2 + i) * .15; o.z = b.z + sin(b.a) * b.r * q; o.y = b.y + 3.4 * u * b.s; o.s = b.s * sin(u * PI); });
      const phun = (x, z, h, n) => { for (let k = 0; k < n; k++) { const b = BT[bi++ % 60]; b.t = C.now + Math.random() * .1; b.x = x; b.y = h; b.z = z; b.a = rnd(0, 6.28); b.r = rnd(1, 3); b.s = rnd(.7, 1.4); } };
      const CON = []; for (let i = 0; CON.length < 30 && i < 90; i++) { const a = i * 2.4 + 1, r = 1 + (i % 5) * .11, x = X + cos(a) * 6 * r, z = Z - .4 + sin(a) * 4.1 * r; if (z > Z + 2 && abs(x - X) < 3.6) continue; CON.push({ x, z, s: rnd(.75, 1.35), t: 1e9, w: rnd(0, 6) }); } let ci = 0, tan = 1;
      dan(m, [['#ff6a5a', '#fff8e8'], ['#8a62d9', '#ffe27a'], ['#2f9d8c', '#fff8e8']].map(([c, d]) => p => { p.cyl(0, 0, 0, .12, .42, '#fff3df', { seg: 6 }); p.ball(0, .4, 0, .34, c, { seg: 9, sy: .7 }); for (let i = 0; i < 4; i++) p.ball(cos(i * 1.57) * .2, .55, sin(i * 1.57) * .2, .06, d, { seg: 4 }); }), 30, (i, t, o) => { const c = CON[i]; if (!c) return; const u = t - c.t; if (u < 0) return; o.x = c.x; o.z = c.z; o.s = c.s * tan * (u < .9 ? 1 + 1.6 * Math.exp(-5 * u) * sin(u * 16 - 1.2) - Math.exp(-9 * u) : 1); o.rz = sin(t * 5 + c.w) * .16; o.y = abs(sin(t * 5 + c.w)) * .12; });
      const moc = n => { for (let k = 0; k < n && ci < CON.length; k++) CON[ci++].t = C.now + k * .06; };
      const dinh = (i, x, z) => { const [nx, nz, h, R] = NAM[i]; return h * bep(i, C.now) - .34 * h * (1 - Math.sqrt(Math.max(0, 1 - (hyp(x - X - nx, z - Z - nz) / R) ** 2))); };

      pal.spot = { x: X + 3.4, z: Z + 2.9 }; await m.walk(X - 3.4, Z + 2.9); const s0 = say(0); await nghi(m, .35); K.forEach(k => { k.tu(); k.yaw = 0; });
      let cho = [0, 2]; const dat = (k, i) => { const j = cho[i]; return cho[0] === cho[1] ? [X + NAM[j][0] + (i ? .85 : -.85), Z + NAM[j][1] + .1] : [X + NAM[j][0], Z + NAM[j][1]]; };
      await Promise.all(K.map((k, i) => { const [x, z] = dat(k, i); return nhay(m, k, x, NAM[cho[i]][2], z, 1.6, 620); }));
      cham(m, () => { want++; });
      // một cú nhún: lún xuống rồi bật lên cao h, có thể đổi chỗ và lộn vòng
      const GR = 21, nhun = async (h, moi, lon) => {
        K.forEach((k, i) => { NEN[cho[i]] = -9; k.dang('idle'); }); const x0 = K.map(k => k.x), z0 = K.map(k => k.z); await thang(m, 170, u => { cho.forEach(j => { TAM[j] = sin(u * PI / 2); }); K.forEach((k, i) => { k.y = dinh(cho[i], k.x, k.z); }); });
        const cu = cho.slice(), y0 = K.map(k => k.y); cu.forEach(j => { TAM[j] = 0; NEN[j] = C.now; }); nay++; note(130 + nay * 38, .34, 'sine', .3, 420 + nay * 130); note(260 + nay * 60, .2, 'triangle', .12, 700 + nay * 150); [...new Set(cu)].forEach(j => phun(X + NAM[j][0], Z + NAM[j][1], NAM[j][2], 7)); moc(6);
        if (moi) cho = moi; const den = K.map(dat), ms = 2000 * Math.sqrt(2 * h / GR); K.forEach(k => k.dang('cheer'));
        await thang(m, ms, u => K.forEach((k, i) => { const e = NAM[cho[i]][2]; k.x = lerp(x0[i], den[i][0], u); k.z = lerp(z0[i], den[i][1], u) + (moi && cho[0] !== cho[1] && cu[0] !== cu[1] ? sin(u * PI) * (i ? -1.2 : 1.2) : 0); k.y = lerp(y0[i], e, u) + 4 * h * u * (1 - u) + (moi && i ? sin(u * PI) * .7 : 0); k.rx = lon ? (i ? -1 : 1) * 2 * PI * muot(u * 1.3 - .15) : 0; })); K.forEach(k => { k.rx = 0; });
      };
      const them = () => { const w = want; want = 0; if (w) G.sfx('star'); return w ? 1.35 : 1; };
      await nhun(1.8); await nhun(2.6 * them(), [2, 0]); m.shot({ x: X, z: Z, y: 3.6, yaw: -.28, dist: 16, pitch: .2 }); await nhun(3.2 * them(), null, true); await Promise.race([s0, nghi(m, .01)]); await nhun(3.6 * them(), pick([[0, 2], [0, 2], [2, 0]]), Math.random() < .5); await nhun(3.8 * them(), [1, 1]);
      // cú cuối: nấm hồng lún thật sâu, vọt lên trời
      say(1); K.forEach(k => k.dang('idle')); note(300, .6, 'sine', .2, 110); await thang(m, 620, u => { TAM[1] = 1.45 * muot(u); K.forEach(k => { k.y = dinh(1, k.x, k.z); }); }); await nghi(m, .25);
      TAM[1] = 0; NEN[1] = C.now; note(180, 1.1, 'sine', .32, 1500); note(90, .5, 'triangle', .3, 300); noise(1, 1100, .16); phun(X, Z - 1.7, 1.6, 22); moc(30); K.forEach(k => k.dang('cheer')); const cam = { x: X, z: Z, y: 3.6, yaw: -.28, dist: 18, pitch: .1 }; m.shot(cam); const y0 = K[0].y, TOP = 13.5;
      await thang(m, 1250, u => { const e = 1 - (1 - u) ** 2; K.forEach((k, i) => { k.x = X + (i ? 1 : -1) * lerp(.85, 1.9, e); k.y = lerp(y0, TOP - i * .8, e); k.yaw = 2 * PI * 2 * e; }); cam.y = lerp(3.6, TOP + .4, e); });
      // bung dù
      const kieu = pick([0, 1, 2]), du = K.map((k, i) => m.prop(DU[(kieu + (Math.random() < .5 ? 0 : i)) % 3], 0, -20, 0, { shadow: false, s: .01 })), top = K.map(k => dinhDau(k.a)); let mo = 0; G.sfx('correct'); K.forEach(k => { k.yaw = 0; k.dang('hold'); });
      loop(m, () => K.forEach((k, i) => { const g = du[i].g; g.visible = mo > .01; g.position.set(k.x - sin(k.rz) * 1.6, Y0 + k.y + 1.55, k.z + .1); g.rotation.set(0, 0, k.rz); g.scale.setScalar(Math.max(.01, mo)); })); await thang(m, 380, u => { mo = muot(u) * 1.12; }); say(2);
      const w0 = rnd(0, 6), LX = [X - 1.7, X + 1.7]; let rai = 0; await thang(m, 5200, u => { const t = u * 5.2; K.forEach((k, i) => { const g = Math.min(1, (1 - u) * 4), lac = sin(t * 1.9 + w0 + i * 1.3); k.y = (TOP - i * .8) * (1 - u) ** 1.12; k.x = lerp(X + (i ? 1.9 : -1.9), LX[i], u) + lac * 1.05 * g * Math.min(1, t); k.z = lerp(Z - 1.6, Z + 3.1, muot(u)); k.rz = -cos(t * 1.9 + w0 + i * 1.3) * .2 * g * Math.min(1, t); if (C.now > rai) { rai = C.now + .13; phun(k.x, k.z, k.y + 3, 1); } }); cam.y = Math.max(2.6, (K[0].y + K[1].y) / 2 + 1.6); cam.pitch = .1 + .14 * u; });
      K.forEach(k => { k.y = 0; k.rz = 0; k.dang('cheer'); }); G.sfx('win'); phun(X, Z + 2.6, .5, 24); await thang(m, 700, u => { mo = 1.12 * (1 - muot(u)); }); await nghi(m, 1.6);
      K.forEach(k => k.dang()); await thang(m, 600, u => { tan = 1 - muot(u); }); K.forEach(k => { k.on = false; });
    },
  });

  // ================================================================ rung3: cưỡi chim mẹ
  const V3 = ['Chim mẹ ơi, cho con bay với!', 'Con chạm để chim lộn vòng!', 'Mây dính thành mũ rồi kìa!'], E3 = ['Mama bird, let us fly!', 'Tap! Roll over, bird!', 'Look! A cloud hat!'].map(EN);
  const canh = s => p => { const T = '#1f7f95', B = '#58c6cf'; p.ball(s * 1.9, 0, 0, 2.1, T, { seg: 11, sy: .13, sz: .62, top: B }); p.ball(s * 3.7, .02, -.25, 1.5, '#2fa3b5', { seg: 9, sy: .13, sz: .62, top: B }); ['#ff9f43', '#ffd23f', '#58c6cf', '#ff9f43', '#ffd23f'].forEach((c, i) => p.ball(s * (1.5 + i * .85), -.05, -1.15 + i * .1, .36, c, { seg: 7, sy: .25, sz: 2.7, ry: -s * (.05 + i * .13) })); };
  const chimNho = (c, d) => p => { p.ball(0, 0, 0, .34, c, { seg: 9, sz: 1.35 }); p.ball(0, .2, .42, .25, c, { seg: 8 }); p.ball(0, -.08, .1, .28, '#fff3df', { seg: 7, sz: 1.3 }); p.cone(0, .18, .62, .08, .24, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .62, .1, -.02, .46, d, { seg: 7, sy: .14, sz: .6 }); p.ball(s * .15, .27, .6, .05, INK, { seg: 5 }); } p.ball(0, .04, -.6, .2, d, { seg: 6, sy: .3, sz: 1.7 }); };
  const mayMu = [      // mũ mây: tai thỏ, búi cao, sừng cừu xoăn
    p => { for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .36, .08, sin(i * .9) * .36, .3, '#ffffff', { seg: 7, flat: 1 }); p.ball(0, .24, 0, .4, '#ffffff', { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .22, .85, 0, .2, '#ffffff', { seg: 8, sy: 2.6, rz: -s * .18 }); p.ball(s * .22, .87, .12, .1, '#ffd0de', { seg: 6, sy: 3.4, rz: -s * .18 }); } },
    p => { for (const [y, r] of [[.1, .56], [.5, .44], [.85, .33], [1.13, .22]]) { p.ball(0, y, 0, r, '#ffffff', { seg: 9, sy: .72 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257 + y * 3) * r * .8, y, sin(i * 1.257 + y * 3) * r * .8, r * .42, '#eef8ff', { seg: 6 }); } p.ball(0, 1.36, 0, .12, '#ffd23f', { seg: 6 }); },
    p => { for (let i = 0; i < 8; i++) p.ball(cos(i * .785) * .44, .1 + (i % 2) * .08, sin(i * .785) * .44, .27, '#ffffff', { seg: 7 }); p.ball(0, .3, 0, .46, '#ffffff', { seg: 9, sy: .8 }); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = i * .95; p.ball(s * (.62 + cos(a) * (.3 - i * .035)), .12 + sin(a) * (.3 - i * .035), 0, .15 - i * .008, '#dff1ff', { seg: 6 }); } },
  ];
  C.toy({
    id: 'rung3', block: 'rung', at: [49, -38.6], icon: '🪶', name: 'Cưỡi chim mẹ', kid: 'both', r: 3.8, lines: () => [...V3, ...E3],
    build(p) {                                                          // cột chuông gọi chim, hình tổ chim nhỏ trên nóc
      p.at(-2.6, 0, -1.2, 0, q => {
        q.cyl(0, 0, 0, .42, .3, '#a7aec0', { seg: 9 }); q.cyl(0, .2, 0, .16, 3.1, BARK, { seg: 7, r2: .12 }); q.box(.55, 2.85, 0, 1.35, .15, .16, WOOD); q.box(.4, 2.45, 0, .1, .6, .1, WOOD, { rz: -.8 }); q.post(0, 0, .45);
        q.cyl(0, 3.25, 0, .3, .28, '#a9794a', { seg: 9, r2: .5 }); q.ring(0, 3.52, 0, .46, .09, '#d9ab6a', { rx: PI / 2, seg: 10 }); for (const [x, z, c] of [[-.18, .05, '#c9ecff'], [.17, .1, '#fff3df'], [0, -.17, '#ffd9b8']]) q.ball(x, 3.62, z, .19, c, { seg: 7, sy: 1.25 });
        q.sign(0, 1.45, .2, '🐦', { w: .95, h: .8, bg: '#bfe3ff', frame: WOOD });
        q.part(1.05, 2.84, 0, s => { s.cyl(0, -.2, 0, .03, .2, '#e6cf9c', { seg: 4 }); s.cyl(0, -.72, 0, .36, .5, '#ffd23f', { seg: 11, r2: .15, top: '#fff0a8' }); s.cyl(0, -.76, 0, .4, .08, '#e0a02a', { seg: 11 }); s.ball(0, -.8, 0, .1, '#c9483b', { seg: 6 }); s.cyl(0, -1.5, 0, .025, .72, '#ff7a6b', { seg: 4 }); s.ball(0, -1.55, 0, .09, '#ff7a6b', { seg: 6 }); }, (g, t) => { const u = t - (C._chuong || -9); g.rotation.z = sin(t * 1.3) * .05 + (u < 2.2 ? sin(u * 13) * .6 * (1 - u / 2.2) : 0); });
      });
    },
    async run(m, y) {
      const T = window.THREE, say = noi(m, G.KID === 'bean' ? E3 : V3), B = C.VUNG.rung, X = B.x, Z = B.z, K = haiBe(m), V = (x, yy, z) => new T.Vector3(X + x, yy, Z + z);
      m.freeze(true); C.noCar = true; m.shot({ x: X + 48.2, z: Z - 39, y: 2.6, yaw: .35, dist: 12, pitch: .2 });
      pal.spot = { x: X + 49.2, z: Z - 37.6 }; await m.walk(X + 47.3, Z - 38.4); P.yaw = .05; const s0 = say(0);
      for (let i = 0; i < 2; i++) { C._chuong = C.now; note(1046, .7, 'sine', .22); note(1568, .5, 'sine', .1); P.anim = 'wave'; await nghi(m, .55); } P.anim = 'idle';
      // chim: ngoài cùng quay theo hướng bay, bên trong ngả người về trước khi bay
      const goc = muon(m, 2, 0, 45.8, -49.8), O = new T.Group(); O.rotation.order = 'YXZ'; C.scene.add(O); O.position.copy(goc.position); O.position.y += 1.5; const than = new T.Group(); than.add(goc); goc.position.set(0, -1.5, 0); O.add(than); m.clean(() => { C.unshadow(O); C.scene.remove(O); });
      const cL = hinh(m, goc, canh(1), 2.1, 2.5, -.2), cR = hinh(m, goc, canh(-1), -2.1, 2.5, -.2), st = { ng: 0, vo: 0, gap: 1, lon: 0, yaw: 0, bank: 0, doc: 0, nhun: 0 }; C.shadow(O, 3);
      loop(m, t => {
        O.rotation.set(-st.doc, st.yaw, st.bank + st.lon); than.rotation.x = st.ng; const f = sin(t * lerp(4, 9, st.vo)); for (const [g, s] of [[cL, 1], [cR, -1]]) { g.rotation.z = s * lerp(.12 + f * .55 * Math.max(.35, st.vo), -1.15, st.gap); g.rotation.y = s * st.gap * .5; g.scale.setScalar(lerp(1, .55, st.gap)); } than.position.y = -f * .12 * (1 - st.gap) + st.nhun;
      });
      const cry = (k = 1) => { note(1400 * k, .1, 'sine', .12, 2100 * k); setTimeout(() => note(1700 * k, .16, 'sine', .12, 1250 * k), 120); };
      const DAT = [54.2, 1.62, -38.6], cong = a => new T.CatmullRomCurve3(a.map(q => V(...q)), false, 'centripetal'), Q = new T.Vector3(), Q2 = new T.Vector3();
      const theo = (c, u) => { c.getPointAt(clamp(u, 0, 1), O.position); c.getTangentAt(clamp(u, 0, .999), Q); return Q; };
      // bay từ tổ xuống
      m.shot({ x: X + 49.8, z: Z - 41.5, y: 6.5, yaw: .3, dist: 21, pitch: .1 }); cry(); pal.yaw = P.yaw = PI * .9; const xuong = cong([[45.8, 18, -49.8], [46.2, 21.5, -46.5], [54, 17.5, -37.5], [58.8, 9, -34.4], DAT]);
      bo(thang(m, 500, u => { st.gap = 1 - muot(u); st.vo = u; })); await thang(m, 2700, u => { const e = u * (1.45 - .45 * u), d = theo(xuong, e); if (u > .06) st.yaw = turn(st.yaw, Math.atan2(d.x, d.z), .12); st.ng = .7 * muot(u * 3); if (u > .8) { st.yaw = turn(st.yaw, -.95, .12); st.vo = 1; } });
      note(110, .2, 'sine', .25, 60); noise(.5, 700, .16); await thang(m, 420, u => { st.gap = muot(u); st.vo = 1 - u; st.yaw = turn(st.yaw, -.95, .3); st.nhun = -sin(u * PI) * .35; });
      // trèo lên lưng
      m.shot({ x: X + 52, z: Z - 38.6, y: 2.8, yaw: .15, dist: 13, pitch: .24 }); await Promise.race([s0, nghi(m, 1.2)]);
      const GHE = K.map((k, i) => { const a = i ? .8 : 1.2; return new T.Vector3((i ? 1 : -1) * .82, 1.5 + 2.95 * cos(a) - .1, -3.1 * sin(a)); }), up = new T.Vector3(), yen = i => { than.updateWorldMatrix(true, true); Q2.copy(GHE[i]); goc.localToWorld(Q2); up.set(0, 1, 0).applyQuaternion(O.quaternion); return Q2.addScaledVector(up, -.42); };
      const E = new T.Euler(0, 0, 0, 'YXZ');
      for (let i = 0; i < 2; i++) { const k = K[i]; k.tu(); const q = yen(i); await nhay(m, k, q.x, q.y - Y0, q.z, 2.4, 620, st.yaw); k.dang('sit'); k.gan = true; }
      loop(m, () => K.forEach((k, i) => { if (!k.gan) return; const q = yen(i), r = k.a.root; k.x = q.x; k.z = q.z; k.yaw = st.yaw; r.position.copy(q); E.set(-st.doc * .7, st.yaw, st.bank + st.lon); r.quaternion.setFromEuler(E); k.o.x = q.x; k.o.z = q.z; if (st.tay) { const w = sin(C.now * 11 + i * 2) * .18; k.a.rig.armL.rotation.set(0, 0, 2.5 + w); k.a.rig.armR.rotation.set(0, 0, -2.5 - w); } }));
      cry(1.1); await nghi(m, .35);

      // đường bay một vòng quanh rừng, mỗi lần cao thấp hơi khác
      const c = () => rnd(-1, 1.2), vong = cong([DAT, [48.5, 8, -34], [36.5, 13 + c(), -28.5], [19, 13.5 + c(), -23], [0, 14 + c(), -24], [-17, 14.5 + c(), -23], [-29, 15 + c(), -13], [-33, 14.5 + c(), 4], [-28, 13 + c(), 22], [-12, 13.5 + c(), 33.5], [8, 14 + c(), 33], [24, 15.5, 24], [41, 16.5, 11], [53, 15.5, -4], [58.5, 12.5, -20], [60, 6.5, -33], DAT]), LEN = vong.getLength();
      // mây, cầu vồng, đàn chim nhỏ bay theo
      const U1 = .36, U2 = .66, may = vong.getPointAt(U1), cv = vong.getPointAt(U2), ctv = vong.getTangentAt(U2), no = [-9, -9];
      const mayG = m.prop(p => { for (const [x, y2, z, r] of [[0, 0, 0, 2.6], [2.4, -.4, .6, 1.9], [-2.4, -.3, -.4, 2], [.8, 1.3, -.5, 1.9], [-1.1, 1.1, .7, 1.7], [3.9, -.7, 0, 1.2], [-3.9, -.6, .2, 1.3]]) p.ball(x, y2, z, r, '#ffffff', { seg: 11, sy: .78, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .8, .3, 2.45, .2, INK, { seg: 7 }); p.ball(s * 1.35, -.15, 2.3, .28, '#ffb3c8', { seg: 7, sz: .4, flat: 1 }); } p.ball(0, -.12, 2.55, .22, '#d9708a', { seg: 7, sy: .6, sz: .5 }); }, may.x, may.y + .6, may.z, { shadow: false });
      { const d = vong.getTangentAt(U1); mayG.g.rotation.y = Math.atan2(-d.x, -d.z); }
      const cvG = m.prop(p => { ['#ff5d5d', '#ff9f43', '#ffd23f', '#7ed957', '#4db8f0', '#a07be8'].forEach((k, i) => p.ring(0, 0, 0, 7.2 - i * .46, .25, k, { seg: 40, flat: 1 })); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * 7.7, sin(a) * 7.7, 0, .42, '#ffffff', { seg: 6, flat: 1 }); } }, cv.x, cv.y + .8, cv.z, { shadow: false }); cvG.g.rotation.y = Math.atan2(ctv.x, ctv.z); let hien = 0;
      loop(m, t => { const k = Math.max(.001, hien); mayG.g.scale.setScalar(no[0] > 0 ? Math.max(.001, 1 - (t - no[0]) * 4) : k * (1 + sin(t * 2) * .03)); cvG.g.scale.setScalar(k * (1 + (no[1] > 0 ? Math.max(0, .25 - abs(t - no[1] - .25)) * .6 : 0))); cvG.g.rotation.z = t * .5; }); bo(thang(m, 900, u => { hien = muot(u); }));
      const DAN = Array.from({ length: 9 }, (_, i) => { const s = i % 2 ? 1 : -1, h = Math.ceil((i + 1) / 2); return { x: s * (4.6 + h * .9), y: rnd(-1, 2.4), z: -1.5 - h * 1.25, w: rnd(0, 6), t: 0 }; }), qq = new T.Vector3(); let dem = 0, dX = 0;
      dan(m, [['#ff7a6b', '#ffb09a'], ['#ffd23f', '#ff9f43'], ['#7fd6ff', '#3f8fe0']].map(a => chimNho(...a)), 9, (i, t, o) => { const d = DAN[i]; d.t = clamp(d.t + ((i < dem ? 1 : 0) * 2 - 1) * .012, 0, 1); if (d.t <= 0) return; const e = muot(d.t), sy = sin(st.yaw), cy = cos(st.yaw), a = d.x * (1 + (1 - e) * 4), b = d.z - (1 - e) * 16; o.x = O.position.x + a * cy + b * sy; o.z = O.position.z - a * sy + b * cy; o.y = O.position.y + d.y + sin(t * 1.7 + d.w) * .5 + (1 - e) * 5; o.ry = st.yaw; o.rz = sin(t * 13 + d.w) * .3; o.sx = .55 + .45 * abs(sin(t * 12 + d.w)); o.s = Math.min(1, d.t * 5) * 1.05; });
      // vụn mây, sao rơi
      const VU = Array.from({ length: 42 }, () => ({ t: -9, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, l: 1 })); let vi = 0; const vun = (loai, n, o) => { for (let k = 0; k < n; k++) { while (vi % 3 !== loai % 3 && loai >= 0) vi++; const v = VU[vi++ % 42]; Object.assign(v, { t: C.now, x: O.position.x + rnd(-1.5, 1.5), y: O.position.y + rnd(-1, 2), z: O.position.z + rnd(-1.5, 1.5), vx: rnd(-4, 4), vy: rnd(-1, 4), vz: rnd(-4, 4), l: rnd(1, 1.9) }, o); } };
      dan(m, [p => { p.ball(0, 0, 0, .55, '#ffffff', { seg: 8, flat: 1 }); p.ball(.4, .1, 0, .36, '#ffffff', { seg: 7, flat: 1 }); }, sao('#ffd23f'), sao('#ff8fb8')], 42, (i, t, o) => { const v = VU[i], u = (t - v.t) / v.l; if (u < 0 || u > 1) return; const q = u * v.l; o.x = v.x + v.vx * q; o.y = v.y + v.vy * q - (i % 3 ? 2.2 * q * q : 0); o.z = v.z + v.vz * q; o.rz = t * 2 + i; o.ry = t + i; o.s = sin(Math.min(1, u * 1.2 + .15) * PI) * (i % 3 ? 1.5 : 1.2); });
      // mũ mây dính trên đầu hai bé
      const mu = K.map((k, i) => { const r = m.prop(pick(mayMu), 0, -30, 0, { shadow: false }); r.g.visible = false; return r.g; }); let coMu = 0; const top = K.map(k => { const r = k.a.root, q = r.quaternion.clone(); r.quaternion.identity(); const v = dinhDau(k.a); r.quaternion.copy(q); return v; });
      loop(m, t => K.forEach((k, i) => { const g = mu[i]; g.visible = coMu > .01; if (!g.visible) return; const r = k.a.root; up.set(0, 1, 0).applyQuaternion(r.quaternion); g.position.copy(r.position).addScaledVector(up, top[i] - .2); g.quaternion.copy(r.quaternion); g.scale.setScalar(coMu * (1 + sin(t * 7 + i) * .03)); }));

      // bay: chạm thì lộn một vòng; không chạm thì chim tự lộn một lần
      let lon = 0, soLon = 0; const LON = () => { if (lon || s < 14 || s > LEN - 26) return; lon = 1; soLon++; const chieu = soLon % 2 ? 1 : -1; note(500, .7, 'sine', .16, 1300); noise(.7, 900, .12); st.tay = 1; bo(thang(m, 950, u => { st.lon = chieu * 2 * PI * muot(u); }).then(() => { st.lon = 0; lon = 0; vun(1, 3); setTimeout(() => { if (!lon) st.tay = 0; }, 500); })); cry(1.2); };
      cham(m, LON); let s = 0, v = 0, yc = st.yaw, noiMay = 0; const cam = { x: O.position.x, z: O.position.z, y: 3.5, yaw: .4, dist: 14, pitch: .36 }; m.shot(cam); bo(thang(m, 350, u => { st.gap = 1 - u; st.vo = 1; })); noise(.6, 600, .2);
      await m.guard(new Promise(res => {
        let last = C.now; const k = t => {
          const dt = Math.min(.05, t - last); last = t; const con = LEN - s; v += (clamp(con * .95, 1.2, 16.5) * Math.min(1, .25 + s / 9) - v) * (1 - Math.exp(-dt * 2.6)); s = Math.min(LEN, s + v * dt); const d = theo(vong, s / LEN), w = Math.atan2(d.x, d.z), dw = turn(0, w - st.yaw, 1);
          const gan = clamp((LEN - s) / 9, 0, 1); st.yaw = turn(st.yaw, gan < 1 ? turn(-.95, w, gan) : w, 1 - Math.exp(-dt * 4.5)); st.bank += (clamp(-dw * 1.6, -.5, .5) * gan - st.bank) * (1 - Math.exp(-dt * 4)); st.doc += (Math.asin(clamp(d.y, -.8, .8)) * .7 * Math.min(gan, s / 6) - st.doc) * (1 - Math.exp(-dt * 5)); st.vo = clamp(.45 + d.y * 1.6, .2, 1);
          cam.x = O.position.x; cam.y = O.position.y + 1; cam.z = O.position.z; yc = turn(yc, w + PI - 1.2, 1 - Math.exp(-dt * 2.4)); cam.yaw = yc; cam.dist = 14 + Math.min(3, v * .18);
          const u = s / LEN; if (u > .06 && !st.n1) { st.n1 = 1; say(1); } dem = u > .9 ? 0 : u > .16 ? clamp(Math.floor((u - .16) * 60), 0, u > U2 ? 9 : 5) : 0;
          if (u > .24 && u < .3 && !soLon) LON();
          if (no[0] < 0 && u > U1 - .012) { no[0] = t; vun(0, 14, { vy: rnd(0, 3) }); noise(.5, 500, .3); note(700, .25, 'sine', .15, 300); }
          if (no[0] > 0 && !noiMay && t > no[0] + .5) { noiMay = 1; say(2); } if (noiMay || no[0] > 0) coMu = Math.min(1, coMu + dt * 4);
          if (no[1] < 0 && u > U2 - .008) { no[1] = t; [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => setTimeout(() => note(f, .3, 'triangle', .16), i * 70)); vun(1, 7); vun(2, 7); st.tay = 1; setTimeout(() => { if (!lon) st.tay = 0; }, 1100); }
          if (s >= LEN - .15) { W.ticks.delete(k); res(); }
        }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); });
      }));
      // hạ cánh, nhảy xuống, chào chim mẹ
      note(110, .2, 'sine', .25, 60); noise(.5, 700, .16); st.tay = 0; const g0 = [st.yaw, st.bank, st.doc]; m.shot({ x: X + 51.2, z: Z - 38.2, y: 2.9, yaw: .12, dist: 13.5, pitch: .22 }); await thang(m, 420, u => { st.gap = muot(u); st.vo = 0; st.yaw = turn(g0[0], -.95, u); st.bank = g0[1] * (1 - u); st.doc = g0[2] * (1 - u); st.nhun = -sin(u * PI) * .35; });
      for (let i = 0; i < 2; i++) { const k = K[i], r = k.a.root; k.x = r.position.x; k.y = r.position.y - Y0; k.z = r.position.z; k.gan = false; k.rx = k.rz = 0; k.dang('cheer'); await nhay(m, k, X + (i ? 49.9 : 47.8), 0, Z - 37.2, 1.8, 560, .15); k.dang('wave'); }
      cry(1.2); await thang(m, 700, u => { st.ng = .7 - .55 * muot(u); st.nhun = abs(sin(u * PI * 3)) * .3; }); await nghi(m, .4);
      const len = cong([DAT, [59.5, 8, -35.5], [56.5, 17, -40], [48, 21, -46.5], [45.8, 18, -49.8]]); cry(); bo(thang(m, 260, u => { st.gap = 1 - u; st.vo = 1; })); m.shot({ x: X + 50, z: Z - 41.5, y: 6, yaw: .25, dist: 20, pitch: .12 }); K.forEach(k => { k.yaw = PI * .92; });
      await thang(m, 2300, u => { const d = theo(len, muot(u)); if (u < .86) st.yaw = turn(st.yaw, Math.atan2(d.x, d.z), .13); else { st.yaw = turn(st.yaw, 0, .2); st.gap = (u - .86) / .14; } st.ng = u < .7 ? .6 : .6 * (1 - muot((u - .7) / .3)); });
      G.sfx('win'); K.forEach(k => { k.yaw = .1; k.dang('cheer'); }); m.shot({ x: X + 48.9, z: Z - 37.4, y: 2.2, yaw: .1, dist: 10.5, pitch: .24 }); await nghi(m, 1.5); await thang(m, 350, u => { coMu = Math.max(0, 1 - u); hien = 1 - u; }); coMu = 0; K.forEach(k => { k.dang(); k.on = false; });
    },
  });
})();


// ===== Trò trong phố, khu Trường Vui: (1) đánh trống ra chơi, các bạn thú chạy ra nhảy dây; (2) ô lò cò biến thành phím đàn =====
// Trong lúc chơi có một nút to ở góc phải (chạm đâu trên màn hình cũng được): bấm là trống kêu, là nhảy cao, là lò cò nhanh. Không bấm thì trò vẫn tự chạy.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, EN = C.EN, hyp = Math.hypot;
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => a.slice().sort(() => Math.random() - .5).slice(0, n);
  const lerpA = (a, b, k) => { const d = ((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; return a + d * k; };
  const RAIN = ['#ff5d6c', '#ff9f43', '#ffd23f', '#57c46a', '#3fa9f5', '#a477e8'];
  let sg = null;
  const starGeo = () => sg || (sg = (T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .45 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); })(window.THREE));

  // ---------- sân khấu chung: một tick đặt lại hai bé, các bạn thú, bóng dưới chân; tự dọn khi xong hoặc khi bé thoát
  function stage(m) {
    const waits = new Set(), S = { h: null, p: null, pals: [], each: null, press: null }; let dead = false, btn = null;
    const disc = r => m.prop(p => p.disc(0, 0, 1, '#d9a873', .1, { seg: 18 }), 0, 0, 0, { shadow: false, s: r });
    const sh = [disc(.6), disc(.6)], under = (o, x, z, y, on = true) => { o.g.visible = on; o.g.position.set(x, .14, z); const k = .62 * Math.max(.45, 1 - y * .35); o.g.scale.set(k, 1, k); };
    const put = (a, x, z, yaw, c) => { a.root.position.set(x, .14 + (c.y || 0), z); a.root.rotation.y = yaw + (c.spin || 0); if (c.pose) c.pose(a.rig); };
    const tick = (t, dt) => {
      const k = 1 - Math.exp(-dt * 9), h = S.h, p = S.p, pal = C.pal; if (S.each) S.each(t, dt);
      if (h) { if (h.hard) { P.x = h.x; P.z = h.z; } else { P.x += (h.x - P.x) * k; P.z += (h.z - P.z) * k; } P.yaw = lerpA(P.yaw, h.yaw || 0, k); put(C.hero.a, P.x, P.z, P.yaw, h); }
      if (p) {
        C.pal.spot = { x: p.x, z: p.z }; if (p.hard) { pal.x = p.x; pal.z = p.z; pal.v = 0; }
        if (p.hard || hyp(p.x - pal.x, p.z - pal.z) < 1.4 && pal.v < 2.5) { pal.x += (p.x - pal.x) * k; pal.z += (p.z - pal.z) * k; pal.yaw = lerpA(pal.yaw, p.yaw || 0, k); put(pal.a, pal.x, pal.z, pal.yaw, p); }
      }
      under(sh[0], P.x, P.z, h && h.y || 0); under(sh[1], pal.x, pal.z, p && p.y || 0);
      for (const a of S.pals) {
        const q = a.path[0]; let go = false;
        if (q) { const dx = q.x - a.x, dz = q.z - a.z, d = hyp(dx, dz), s = a.speed * dt; go = true; if (d <= s) { a.x = q.x; a.z = q.z; a.path.shift(); } else { a.x += dx / d * s; a.z += dz / d * s; } a.yaw = lerpA(a.yaw, Math.atan2(dx, dz), k); } else a.yaw = lerpA(a.yaw, a.face, k);
        if (a.leave && !a.path.length) a.grow = 0; if (a.grow != null) a.g.scale.setScalar(Math.max(.05, Math.min(1, a.g.scale.x + (a.grow ? dt : -dt) * 4.5)));   // chạy ra từ trong cửa: lớn dần; về lớp: nhỏ dần
        a.v.pose(go ? 'walk' : a.anim, t * (go ? 1.35 : 1) + a.seed); a.g.position.set(a.x, .14 + a.y, a.z); a.g.rotation.y = a.yaw + a.spin; if (!go && a.pose) a.pose(a.v.J); under(a.sh, a.x, a.z, a.y, a.g.visible && a.g.scale.x > .5);
      }
      for (const w of [...waits]) if (w.f()) { waits.delete(w); w.r(); }
    };
    W.ticks.add(tick);
    const down = e => { if (e.target.closest && e.target.closest('.CT-home')) return; if (e.target === btn || e.target.tagName === 'CANVAS') { e.stopPropagation(); if (S.press) S.press(); } };
    C.el.addEventListener('pointerdown', down, true);
    m.clean(() => { dead = true; W.ticks.delete(tick); C.el.removeEventListener('pointerdown', down, true); if (btn) btn.remove(); C.pal.anim = null; P.anim = 'idle'; C.halt(); waits.forEach(w => w.r()); });
    S.until = f => m.guard(new Promise(r => { if (dead) return r(); waits.add({ f, r }); }));
    S.wait = ms => { const t = C.now + ms / 1000; return S.until(() => C.now >= t); };
    // nút to góc phải, đúng chỗ nút bé vừa bấm
    S.button = (icon, f) => { S.press = f; if (btn) { btn.remove(); btn = null; } if (icon) { btn = document.createElement('button'); btn.className = 'CT-b CT-act'; btn.textContent = icon; C.el.appendChild(btn); } };
    S.say = t => m.say(t).catch(() => {});
    S.friend = (look, x, z) => {
      const v = C.villager(look), g = new window.THREE.Group(); g.add(v.g); g.position.set(x, .14, z); C.scene.add(g);
      const a = { v, g, x, z, y: 0, yaw: 0, face: 0, spin: 0, path: [], speed: 7.5, anim: 'idle', seed: Math.random() * 9, pose: null, sh: disc(.6) }; S.pals.push(a);
      m.clean(() => { C.scene.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); return a;
    };
    S.there = l => S.until(() => l.every(a => !a.path.length));
    // ngôi sao, chấm màu bay lên từ một điểm
    S.pop = (x, y, z, n = 5, wide = 1.6, high = 2.2) => {
      const l = Array.from({ length: n }, (_, i) => ({ q: m.prop(p => (i % 2 ? p.ball(0, 0, 0, .15, RAIN[i % 6], { seg: 6 }) : p.raw(starGeo(), 0, 0, 0, .26, .26, .12, i % 4 ? '#ff8fab' : '#ffd23f', { flat: 1 })), x, y, z, { shadow: false }), a: i / n * 2 * PI + Math.random(), r: wide * (.5 + Math.random() * .5), h: high * (.6 + Math.random() * .5) }));
      m.tween(900, u => l.forEach(o => { o.q.g.position.set(x + Math.cos(o.a) * o.r * u, .14 + y + o.h * Math.sin(u * PI * .62), z + Math.sin(o.a) * o.r * u * .6); o.q.g.rotation.z = u * 5; o.q.g.scale.setScalar(1.001 - u * u); })).then(() => l.forEach(o => o.q.remove())).catch(() => {});
    };
    return S;
  }

  // ==================== 1. TRỐNG TRƯỜNG VÀ NHẢY DÂY ====================
  const DX = 2.2, DZ = -1.9, V1 = ['Tùng, tùng, tùng! Ra chơi thôi!', 'Nhảy dây nào các bạn ơi!', 'Vui quá! Lần sau mình chơi nữa nhé!'], E1 = [EN('Boom, boom, boom! Playtime!'), EN('Jump! Jump! Jump!'), EN('Hooray! So much fun!')];
  let beat = -9;                                                                                       // lúc mặt trống vừa bị gõ
  const JUMPERS = [{ kind: 'cat', top: '#4db8f0' }, { kind: 'dog', top: '#ff7a6b' }, { kind: 'fox', top: '#6cc95a' }, { kind: 'pig', top: '#9b7bea' }, { kind: 'monkey', top: '#ffd23f' }, { kind: 'frog', top: '#ff9f43' }, { kind: 'duck', top: '#ff7aa2' }];
  const TURNERS = [{ kind: 'bear', top: '#ffd23f' }, { kind: 'rabbit', top: '#ff8fab' }, { kind: 'lion', top: '#3fa9f5' }, { kind: 'panda', top: '#57c46a' }];
  const SPAN = 4.05, HY = 1.53, RO = 1.36, sag = x => .1 + (RO - .1) * (1 - Math.pow(Math.abs(x) / SPAN, 3.2));   // dây: nửa chiều dài, độ cao tay, độ võng
  C.toy({
    id: 'school1', block: 'school', at: [DX, DZ], icon: '🥁', name: 'Trống trường', r: 3.8, lines: () => [...V1, ...E1],
    build(p) {
      const A = .4, L = .62, at = d => [0, .28 + d * Math.cos(A), d * Math.sin(A)];
      for (const s of [-1, 1]) { p.box(s * .62, 0, .25, .2, .42, .2, '#8a5a34'); p.box(s * .62, 0, -.42, .2, .75, .2, '#8a5a34'); p.box(s * .62, .1, -.08, .16, .16, .9, '#a87143'); }
      p.box(0, .1, -.42, 1.3, .16, .16, '#a87143'); p.post(0, 0, .9);
      p.part(0, 0, 0, q => {
        q.cyl(...at(0), .9, L / 2, '#d93f3f', { r2: 1, seg: 20, rx: A }); q.cyl(...at(L / 2), 1, L / 2, '#ef5350', { r2: .9, seg: 20, rx: A });
        q.cyl(...at(L), .86, .03, '#fff1d0', { seg: 24, rx: A, flat: 1 }); q.ring(...at(L), .88, .06, '#ffd23f', { rx: A - PI / 2, seg: 22 }); q.ring(...at(L / 2), 1, .05, '#ffd23f', { rx: A - PI / 2, seg: 22 });
        q.raw(starGeo(), ...at(L + .035), .5, .5, .03, '#ff9f43', { rx: A - PI / 2, flat: 1 }); q.cyl(...at(L + .03), .14, .04, '#fff1d0', { rx: A, seg: 12, flat: 1 });
        for (let i = 0; i < 12; i++) { const a = i * PI / 6, b = at(L * .82); q.ball(Math.sin(a) * .95, b[1] - Math.cos(a) * .95 * Math.sin(A), b[2] + Math.cos(a) * .95 * Math.cos(A), .055, '#ffd23f', { seg: 5 }); }
      }, (g, t) => { const u = t - beat, k = u < 1 ? Math.sin(u * 26) * Math.exp(-u * 6) * .09 : 0; g.scale.set(1 + k, 1 - k * 1.3, 1 + k); });
    },
    async run(m, y) {
      const b = C.blocks.school, X = b.x, Z = b.z, CZ = Z + 5, V = G.KID === 'bean' ? E1 : V1, S = stage(m), sib = a => a.rig.dims.height < 2.15 && a === (G.KID === 'bean' ? C.hero.a : C.pal.a);
      // ---- hai bé đứng hai bên trống, mỗi tay một dùi
      m.freeze(true); m.shot({ x: X + 1, z: Z - 2, y: 1.8, yaw: 0, dist: 10.5, pitch: .33 });
      const hx = y.x - 1.5, hz = y.z + .6, px = y.x + 1.35, pz = y.z + .95; S.p = { x: px, z: pz, yaw: Math.atan2(y.x - px, y.z - pz) }; await m.walk(hx, hz); S.h = { x: hx, z: hz, yaw: Math.atan2(y.x - hx, y.z - hz) };
      const sticks = []; for (const a of [C.hero.a, C.pal.a]) for (const k of ['armL', 'armR']) { const q = m.prop(p => { p.cyl(0, -.62, 0, .045, .66, '#c98a4b', { seg: 6 }); p.ball(0, -.66, 0, .12, '#fff1d0', { seg: 8 }); }, 0, 0, 0, { shadow: false }).g; a.rig[k].add(q); q.position.set(0, -.34, 0); sticks.push(q); }
      const drop = () => sticks.splice(0).forEach(q => q.parent && q.parent.remove(q)); m.clean(drop);
      const last = { h: [-9, -9], p: [-9, -9] }, turn = { h: 0, p: 0 }; let hits = 0, auto = 0, open = true;
      const drumPose = (who, a) => r => { const t = C.now, lo = sib(a) ? -1.6 : -1.45; ['armL', 'armR'].forEach((k, i) => { const u = (t - last[who][i]) / .3, up = u < 0 || u > 1 ? .75 : u < .25 ? .75 - u * 3 : (u - .25); r[k].rotation.x = lo - Math.max(0, up) * 1.3; r[k].rotation.z = (i ? 1 : -1) * .16; }); r.root.position.y = Math.max(0, .1 - (t - beat) * .5); };
      const waves = [0, 1, 2].map(() => { const q = m.prop(p => p.ring(0, 0, 0, 1, .05, '#fff1a8', { seg: 24, flat: 1 }), y.x, .85, y.z + .24, { shadow: false }); q.g.visible = false; q.t = -9; return q; });
      const hit = who => { hits++; beat = C.now; auto = C.now + .62; last[who][turn[who] ^= 1] = C.now - .06; note(170, .4, 'sine', .55, 62); noise(.07, 500, .25); if (hits % 4 === 0) S.pop(y.x, 1.1, y.z, 4); const w = waves[hits % 3]; w.t = C.now; };
      S.h.pose = drumPose('h', C.hero.a); S.p.pose = drumPose('p', C.pal.a); auto = C.now + .35;
      S.each = t => {
        if (open && t > auto) hit(hits % 2 ? 'p' : 'h');
        for (const w of waves) { const u = (t - w.t) / .6; w.g.visible = u >= 0 && u < 1; if (w.g.visible) { w.g.rotation.x = .4 - PI / 2; w.g.scale.setScalar(.78 + u * .28); w.g.position.y = 1 + u * .9; } }
      };
      S.button('🥁', () => { if (open) hit('h'); }); const t0 = C.now; S.say(V[0]); await S.until(() => hits >= 6 && C.now - t0 > 3.4);
      open = false; S.button(null); drop(); S.h.pose = S.p.pose = null; P.anim = C.pal.anim = 'cheer'; S.h.yaw = -2.5; S.p.yaw = -2.2;

      // ---- cửa trường mở, bốn bạn thú chạy ra
      const DOOR = Z - 4.5; m.prop(p => { p.box(0, 0, 0, 3.1, 3.2, .05, '#ffe2a0', { flat: 1, top: '#ffc766' }); p.box(0, .02, .02, 3.1, .5, .04, '#e0a860', { flat: 1 }); }, X, .1, DOOR + .06, { shadow: false });
      const leaf = [-1, 1].map(s => m.prop(p => { p.box(-s * .75, 0, 0, 1.5, 3.2, .12, '#3d93dd'); for (const f of [-1, 1]) { p.box(-s * .75, 1.6, f * .05, 1, 1.1, .06, '#d6f4ff'); p.ball(-s * 1.32, 1.25, f * .1, .13, '#ffd23f', { seg: 6 }); } }, X + s * 1.55, .1, DOOR + .2, { shadow: false })), swing = u => leaf.forEach((l, i) => { l.g.rotation.y = (i ? 1 : -1) * 1.95 * u; });
      const [j1, j2] = some(JUMPERS, 2), [t1, t2] = some(TURNERS, 2), F = [[t1, -1, -4.6, 1.08], [t2, 1, 4.6, 1.08], [j1, 0, -2.3, .86], [j2, 0, 2.3, .86]].map(([k, side, tx, s], i) => { const a = S.friend({ ...k, s }, X - .55, DOOR + .95); a.g.scale.setScalar(.05); a.side = side; a.home = { x: X + tx, z: CZ }; a.face = side ? -side * PI / 2 : 0; a.g.visible = false; return a; });
      G.sfx('correct'); await m.tween(550, swing);
      for (const [i, a] of F.entries()) { a.g.visible = true; a.grow = 1; a.path = [{ x: X - .9, z: Z - .6 }, { x: a.home.x, z: a.home.z }]; if (i) G.sfx('pop'); if (i === 2) { S.h.yaw = S.p.yaw = 0; m.shot({ x: X, z: CZ - .4, y: 1.9, yaw: 0, dist: 11.6, pitch: .27 }); } await S.wait(380); }
      await S.there(F); P.anim = 'idle'; C.pal.anim = null;
      S.h = null; S.p = { x: X + .77, z: CZ, yaw: 0 }; await m.walk(X - .77, CZ); S.h = { x: X - .77, z: CZ, yaw: 0 };

      // ---- dây: hai bạn quay ở hai đầu, bốn bạn nhảy ở giữa
      const [c1, c2] = pick([['#ff5d6c', '#fffaf0'], ['#3fa9f5', '#ffd23f'], ['#a477e8', '#ffb3c4'], ['#2f9e8f', '#ffe79a']]), N = 26;
      const rope = m.prop(p => { for (let i = 0; i < N; i++) { const a = -SPAN + 2 * SPAN * i / N, c = a + 2 * SPAN / N, ya = -sag(a), yc = -sag(c); p.cyl(a, ya, 0, .06, hyp(c - a, yc - ya) + .03, i >> 1 & 1 ? c1 : c2, { seg: 6, rz: Math.atan2(a - c, yc - ya), flat: 1 }); } for (const s of [-1, 1]) p.cyl(s * SPAN, -.1, 0, .09, .4, '#8a5a34', { seg: 7, rz: s * PI / 2 }); }, X, HY, CZ, { shadow: false });
      const REST = .8; let th = REST, om = 0, want = 0, n = 0, turns = Infinity, tos = 0, boost = 0, party = 0, seen = 1; const TW = 2 * PI, near = () => th - TW * Math.round(th / TW);
      const hold = J => { const s = Math.sin(th), c = Math.cos(th); for (const [k, q] of [['armL', -1], ['armR', 1]]) { J[k].rotation.x = -PI / 2 - (th > REST + .01 || om ? c * .16 : 0); J[k].rotation.z = q * .72 + s * .12; } };
      F[0].pose = F[1].pose = hold;
      const tuck = (r, h) => { const k = Math.min(1, h * 1.6); r.legL.rotation.x = -.7 * k; r.legR.rotation.x = -.35 * k; r.armL.rotation.z = .3 + k * 1.1; r.armR.rotation.z = -.3 - k * 1.1; if (r.root) r.root.position.y = 0; };
      const arc = (w, H) => { const d = near(); return om > .5 && th > PI && Math.abs(d) < w ? H * (1 - (d / w) ** 2) : 0; };
      const spin = w => { const d = near(); return Math.abs(d) < w ? (d + w) / (2 * w) * TW : 0; };
      S.each = (t, dt) => {
        om += (want - om) * (1 - Math.exp(-dt * 4)); th += om * dt; rope.g.rotation.x = th + (om < .3 && th < 1 ? Math.sin(t * 3) * .07 : 0); rope.g.scale.set(Math.max(.001, tos), 1, 1); rope.g.position.x = X - SPAN * (1 - tos); rope.g.visible = tos > .01;
        const lap = Math.floor((th + 1.5) / TW); if (lap >= seen) { seen = lap + 1; n = lap; party = n > turns - 3 ? 1 : 0; if (boost === 1) { boost = 2; note(1175, .3, 'triangle', .2, 1760); S.pop(P.x, 1.4, CZ, 6, 2, 2.6); } else boost = 0; const f = [523, 587, 659, 784, 880][n % 5]; note(f, .22, 'triangle', .22); setTimeout(() => C.busy && noise(.06, 900, .12), 300); }
        const hi = boost === 2, all = party && om > .5; S.h.y = hi ? arc(1.45, 1.55) : arc(1.12, .98); S.h.spin = hi || all ? spin(hi ? 1.45 : 1.12) : 0; S.p.y = arc(1.12, .94); S.p.spin = all ? -spin(1.12) : 0;
        F.slice(2).forEach((a, i) => { a.y = arc(1.12, .96); a.spin = all ? (i ? 1 : -1) * spin(1.12) : 0; });
      };
      S.h.pose = r => tuck(r, S.h.y); S.p.pose = r => tuck(r, S.p.y); for (const a of F.slice(2)) a.pose = J => tuck(J, a.y);
      G.sfx('star'); await m.tween(500, u => { tos = u; }); S.say(V[1]); await S.wait(500);
      want = 5.6; turns = 12 + Math.floor(Math.random() * 3); S.button('🦘', () => { if (boost !== 2) boost = 1; else boost = 2; G.sfx('pop'); });
      await S.until(() => { want = 5.6 + Math.min(1.5, n * .14); return n >= turns && near() > 1.15; });
      // ---- dây lên cao, cuộn lại; cả nhóm reo mừng rồi các bạn chạy về lớp
      S.button(null); const stop = th - near() + PI; want = 0; om = 0; const from = th; await m.tween(420, u => { th = from + (stop - from) * u; }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); S.pop(X, 1.6, CZ, 10, 5, 3.4);
      await m.tween(350, u => { tos = 1 - u; }); S.each = null; for (const c of [S.h, S.p]) { c.y = c.spin = 0; c.pose = null; } for (const a of F) { a.pose = null; a.y = a.spin = 0; a.face = 0; a.anim = 'cheer'; }
      P.anim = C.pal.anim = 'cheer'; S.say(V[2]); await S.wait(1900); P.anim = C.pal.anim = 'wave'; S.h.yaw = S.p.yaw = PI; m.shot({ x: X, z: Z + 1, y: 1.9, yaw: 0, dist: 15, pitch: .32 });
      for (const a of [F[2], F[3], F[0], F[1]]) { a.path = [{ x: X + Math.sign(a.home.x - X) * 1.5, z: Z + 1.4 }, { x: X - .8, z: Z - .8 }, { x: X - .55, z: DOOR + .95 }]; a.speed = 8.5; a.leave = true; await S.wait(300); }
      await S.there(F); await S.wait(260); F.forEach(a => { a.g.visible = false; a.sh.g.visible = false; }); await m.tween(450, u => swing(1 - u)); G.sfx('pop'); P.anim = 'idle'; C.pal.anim = null;
    },
  });

  // ==================== 2. LÒ CÒ RA NHẠC ====================
  const V2 = ['Mình nhảy lò cò ra nhạc nào!', 'Bài nhạc hay quá!'], E2 = [EN('Hop on the music!'), EN('Hop, hop, hooray!')];
  const TILE = [[0, 0], [0, 1], [-1, 2], [1, 2], [0, 3], [-1, 4], [1, 4], [0, 5]], ROWS = [[0], [1], [2, 3], [4], [5, 6], [7]];
  const TUNES = [[262, 294, 330, 349, 392, 440, 494, 523], [262, 294, 330, 392, 440, 523, 587, 659], [349, 392, 440, 466, 523, 587, 659, 698]];
  C.toy({
    id: 'school2', block: 'school', at: [13.8, 11], icon: '🎵', name: 'Lò cò ra nhạc', r: 4.6, lines: () => [...V2, ...E2],
    async run(m, y) {
      const b = C.blocks.school, X = b.x + 13.8, Z = b.z, V = G.KID === 'bean' ? E2 : V2, S = stage(m), F = pick(TUNES), wave = pick(['triangle', 'sine']);
      m.freeze(true); m.shot({ x: X, z: Z + 11, y: 1.2, yaw: -.8, dist: 13.5, pitch: .46 });
      const START = [[-1.5, 15.9], [.2, 16.6], [2.4, 17.1]].map(([x, z]) => ({ x: X + x, z: Z + z })), END = [[1.1, 6], [.4, 5], [-2.6, 4.7]].map(([x, z]) => ({ x: X + x, z: Z + z }));
      S.p = { ...START[1], yaw: PI }; await m.walk(START[0].x, START[0].z); S.h = { ...START[0], yaw: PI };
      const fr = S.friend(pick([{ kind: 'frog', top: '#ff9f43', s: .82 }, { kind: 'duck', top: '#4db8f0', s: .82 }, { kind: 'monkey', top: '#ff7a6b', s: .82 }, { kind: 'cat', top: '#9b7bea', s: .82 }]), START[2].x, START[2].z); fr.yaw = fr.face = PI; fr.g.scale.setScalar(.01); G.sfx('pop');
      // ---- tám ô nhô lên thành phím
      const at = i => ({ x: X + TILE[i][0] * .75, z: Z + 14.4 - TILE[i][1] * 1.5 }), H = .26, keys = TILE.map((_, i) => { const a = at(i), k = m.prop(p => { p.box(0, 0, 0, 1.36, H - .05, 1.36, '#fffaf0'); p.box(0, H - .05, 0, 1.24, .05, 1.24, RAIN[i % 6], { flat: 1 }); p.sign(0, H + .02, .5, String(i + 1), { w: 1, h: 1, rx: -PI / 2, bg: 'none', fg: '#ffffff', board: false }); }, a.x, -.4, a.z, { shadow: false }); k.t = -9; k.up = 0; return k; });
      const press = i => { keys[i].t = C.now; note(F[i], .55, wave, .3); S.pop(at(i).x, .4, at(i).z, 3, .7, 1.9); };
      S.each = t => keys.forEach(k => { const u = t - k.t; k.g.position.y = .14 - .4 + (.48 + .06) * k.up - (u < .5 ? Math.exp(-u * 7) * .16 : 0); });
      m.tween(400, u => fr.g.scale.setScalar(Math.max(.01, u))).catch(() => {}); S.say(V[0]); await m.tween(900, u => keys.forEach((k, i) => { k.up = Math.max(0, Math.min(1, u * 2.4 - i * .2)); })); G.sfx('star');

      // ---- ba bạn nhảy nối đuôi nhau. Mỗi nhịp, ai tới lượt thì nhảy một ô
      const TOP = .4, hop = { from: 0, dur: .34 };
      const line = async (seq, goal, dir) => {
        const L = seq.map((c, i) => ({ c, off: i * 2, i: -1, a: { x: c.x, z: c.z, y: 0 }, b: null, t: 0 })), rows = dir > 0 ? ROWS : ROWS.slice().reverse(), steps = rows.length + 1 + (seq.length - 1) * 2; let k = 0, next = 0, asked = false;
        const cell = (w, j) => j >= rows.length ? { ...goal[w], y: 0 } : { x: X, z: at(rows[j][0]).z, y: TOP, two: rows[j].length > 1, row: j };
        const each0 = S.each, step = () => { L.forEach((o, w) => { const j = k - o.off; if (j < 0 || j > rows.length) return; if (o.b) o.a = o.b; o.b = cell(w, j); o.t = C.now; o.i = j; o.hit = false; }); k++; next = C.now + .56; };
        S.button('🦶', () => { asked = true; }); next = C.now;
        S.each = t => {
          each0(t); if (k < steps && (t > next || asked && t > next - .56 + hop.dur + .02)) { asked = false; step(); }
          L.forEach((o, w) => { const c = o.c; c.hard = true; if (!o.b) return; const u = Math.min(1, (t - o.t) / hop.dur); c.x = o.a.x + (o.b.x - o.a.x) * u; c.z = o.a.z + (o.b.z - o.a.z) * u; c.y = o.a.y + (o.b.y - o.a.y) * u + Math.sin(u * PI) * .85; c.air = u < 1; c.two = u > .6 ? o.b.two : false; if (c.y < TOP + .05 && u >= 1 && o.b.row != null) c.y = TOP; if (u >= .92 && !o.hit) { o.hit = true; if (o.b.row != null) rows[o.b.row].forEach(press); else G.sfx('pop'); } });
        };
        const legs = c => r => { r.legR.rotation.x = c.two ? 0 : -.05; r.legL.rotation.x = c.two || (!c.air && !c.y) ? 0 : .95; r.legL.rotation.z = c.two ? .28 : 0; r.legR.rotation.z = c.two ? -.28 : 0; r.armL.rotation.z = c.air ? 1.7 : .9; r.armR.rotation.z = c.air ? -1.7 : -.9; if (r.root) r.root.position.y = 0; };
        for (const o of L) o.c.pose = legs(o.c); await S.until(() => k >= steps && C.now > next); S.button(null); S.each = each0;
        for (const o of L) { o.c.pose = null; o.c.y = 0; o.c.hard = false; }
      };
      const zero = () => { for (const a of [C.hero.a.rig, C.pal.a.rig, fr.v.J]) for (const k of ['legL', 'legR']) a[k].rotation.z = 0; }; m.clean(zero);
      await line([S.h, S.p, fr], END, 1); zero(); P.anim = C.pal.anim = 'cheer'; S.h.yaw = S.p.yaw = 0; fr.face = 0; fr.anim = 'cheer'; G.sfx('correct'); await S.wait(1000); P.anim = 'idle'; C.pal.anim = null; fr.anim = 'idle';
      await line([S.h, S.p, fr], START, -1); zero();
      // ---- cả đàn tự ngân một lượt, phím chìm xuống
      S.h.yaw = S.p.yaw = fr.face = -.8; P.anim = C.pal.anim = fr.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4); S.say(V[1]); for (let i = 0; i < 8; i++) { press(i); await S.wait(110); } await S.wait(1100);
      fr.anim = 'wave'; P.anim = C.pal.anim = 'wave'; await m.tween(700, u => keys.forEach(k => { k.up = 1 - u; })); G.sfx('pop'); await m.tween(300, u => fr.g.scale.setScalar(Math.max(.01, 1 - u))); P.anim = 'idle'; C.pal.anim = null;
    },
  });
})();


// ===== Trò trong phố, khu Trạm Vũ Trụ =====
// space1: phòng không trọng lực, vòm kính hạ xuống vòng đáp, hai bé và đồ chơi bay lơ lửng, chạm màn hình thì nhào lộn, rồi hạ xuống thật nhẹ.
// space2: kính ngắm sao, trời chuyển sang đêm, các ngôi sao nối nhau thành hình, chạm màn hình thì có sao băng.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, mix = (a, b, u) => a + (b - a) * u, ease = u => u * u * (3 - 2 * u), rnd = n => Math.floor(Math.random() * n);
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a), PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const last = {}, pick = (k, n) => (last[k] = last[k] == null ? rnd(n) : (last[k] + 1) % n);     // lần đầu ngẫu nhiên, các lần sau lần lượt, để lần nào cũng khác
  const starGeo = (T, r, d = .16) => new T.ExtrudeGeometry(new T.Shape(Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * .5 : r; return new T.Vector2(Math.cos(a) * k, Math.sin(a) * k); })), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
  // chạm màn hình trong lúc chơi (nút nhà vẫn chạy riêng)
  const onTap = (m, f) => { const cv = C.el.querySelector('.CT-cv'); cv.addEventListener('pointerdown', f); m.clean(() => cv.removeEventListener('pointerdown', f)); };
  const every = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };

  // ---------------------------------------------------------------- space1
  const V1 = ['Mình nhẹ như bông rồi!', 'Con chạm màn hình để nhào lộn nhé!', 'Hạ xuống thật nhẹ nào.'], E1 = [EN('We are floating!'), EN('Tap to roll!'), EN('Down we go, softly.')];
  // đồ chơi bay, vẽ quanh TÂM, cỡ chừng nửa mét
  const eye = (p, x, y, z, r = .07) => { for (const s of [-1, 1]) p.ball(s * x, y, z, r, '#2b2140', { seg: 6 }); };
  const TOYS = [
    p => { p.raw(starGeo(p.T, .62, .26), 0, 0, 0, 1, 1, 1, '#ffd23f', { top: '#ffe88a' }); eye(p, .15, .04, .16); },
    p => { p.ball(0, 0, 0, .44, '#ff9f6b', { seg: 14 }); p.raw(new p.T.TorusGeometry(.72, .07, 5, 22), 0, 0, 0, 1, 1, 1, '#ffe9c9', { rx: PI / 2 - .4 }); },
    p => { p.raw(new p.T.ExtrudeGeometry(new p.T.Shape([[-.6, -.35], [.6, -.35], [.5, .4]].map(a => new p.T.Vector2(...a))), { depth: .55, bevelEnabled: false }).translate(0, 0, -.27), 0, 0, 0, 1, 1, 1, '#ffc93d', { top: '#ffe27a' }); for (const [x, y, r] of [[.05, -.12, .1], [.35, .08, .12], [-.25, -.24, .07]]) p.cyl(x, y, .26, r, .04, '#eda52a', { rx: PI / 2, seg: 10 }); },
    p => { p.ball(0, 0, 0, .44, '#ff5d5d', { seg: 12, sy: .92 }); p.cyl(0, .36, 0, .035, .22, '#8a5a34', { seg: 5 }); p.ball(.14, .5, 0, .13, '#6cc95a', { seg: 7, sy: .4 }); },
    p => { p.ball(0, -.1, 0, .42, '#ffd84d', { seg: 12, sy: .8, sz: 1.2 }); p.ball(0, .36, .22, .28, '#ffd84d', { seg: 11 }); p.ball(0, .3, .52, .13, '#ff9f43', { seg: 8, sy: .45, sz: 1.2 }); eye(p, .13, .44, .44, .05); for (const s of [-1, 1]) p.ball(s * .4, -.04, -.05, .2, '#ffc52e', { seg: 7, sx: .4, sy: .7 }); },
    p => { p.ball(0, -.08, 0, .36, '#b88452', { seg: 11 }); p.ball(0, .42, 0, .32, '#b88452', { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .25, .66, 0, .12, '#b88452', { seg: 7 }); p.ball(s * .36, .02, .1, .13, '#a8744a', { seg: 7 }); p.ball(s * .2, -.4, .14, .15, '#a8744a', { seg: 7 }); } p.ball(0, .35, .26, .14, '#fff3df', { seg: 8, sz: .7 }); p.ball(0, .4, .36, .045, '#2b2140', { seg: 5 }); eye(p, .12, .5, .28, .045); },
    p => { p.soft(0, -.4, 0, .72, .72, .72, '#4db8f0', { b: .14 }); p.box(0, -.42, 0, .76, .76, .16, '#ffd23f'); p.box(0, -.42, 0, .16, .76, .76, '#ffd23f'); for (const s of [-1, 1]) p.ball(s * .16, .42, 0, .15, '#ffd23f', { seg: 7, sz: .5 }); },
    p => { p.cyl(0, -.5, 0, .27, .7, '#fff8ec', { seg: 12, r2: .3 }); p.cone(0, .2, 0, .3, .45, '#ff6b5e', { seg: 12 }); p.ball(0, 0, .26, .13, '#8fe0ff', { seg: 8, sz: .5 }); for (let i = 0; i < 3; i++) p.at(0, 0, 0, i * 2.094, q => q.box(0, -.55, .32, .08, .36, .26, '#ff6b5e')); },
    p => { p.ball(0, 0, 0, .46, '#ffffff', { seg: 14 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(Math.cos(a) * .3, i % 2 ? .24 : -.22, Math.sin(a) * .3, .16, ['#ff6b6b', '#4db8f0', '#ffd23f'][i % 3], { seg: 7 }); } },
  ];
  let glass = null; const glassMat = () => glass || (glass = new window.THREE.MeshBasicMaterial({ color: '#9fe4ff', transparent: true, opacity: .12, depthWrite: false, side: window.THREE.DoubleSide }));

  C.toy({
    id: 'space1', block: 'space', at: [8.6, -2.5], icon: '🫧', name: 'Phòng không trọng lực', r: 3.4,
    lines: () => [...V1, ...E1],
    // bàn điều khiển nhỏ có quả cầu kính, trong cầu là ngôi sao đang bay
    build(p) {
      p.cyl(0, 0, 0, .95, .22, '#8d9bb8', { seg: 18 }); p.cyl(0, .2, 0, .62, .95, '#fff8ec', { seg: 16, r2: .46 }); p.cyl(0, 1.12, 0, .72, .16, '#3fc1c0', { seg: 18 }); p.post(0, 0, .75);
      p.ring(0, 1.32, 0, .62, .06, '#ffc93d', { rx: PI / 2, seg: 18 }); for (const a of [.5, 2.07, 3.64, 5.21]) p.at(0, 1.3, 0, a, q => { q.raw(new q.T.TorusGeometry(.62, .035, 4, 9, PI / 2), 0, 0, 0, 1, 1, 1, '#dff6ff', { flat: 1 }); });
      for (const [i, c] of [[-1, '#ff6b5e'], [0, '#ffd23f'], [1, '#7ed957']]) p.ball(i * .2, .82, .5, .08, c, { seg: 7 });
      p.part(0, 1.62, 0, q => q.raw(starGeo(q.T, .26, .12), 0, 0, 0, 1, 1, 1, '#ffd23f', { top: '#ffe88a', flat: 1 }), (g, t) => { g.rotation.y = t * 1.3; g.position.y = 1.62 + Math.sin(t * 1.8) * .09; });
    },
    async run(m, y) {
      const b = C.blocks.space, cx = b.x, cz = b.z + 7.6, P = C.player, pal = C.pal, bean = G.KID === 'bean', L = bean ? E1 : V1, T = window.THREE, dir = Math.random() < .5 ? 1 : -1;
      m.freeze(true); P.yaw = Math.atan2(y.x - P.x, y.z - P.z); G.sfx('star'); await m.nap(350);
      m.shot({ x: cx, z: cz, y: 3.1, yaw: 0, dist: 14.5, pitch: .2 }); pal.spot = { x: cx + 1.75, z: cz }; await m.walk(cx - 1.75, cz);
      for (let i = 0; i < 30 && hyp(pal.x - cx - 1.75, pal.z - cz) > 1; i++) await m.nap(60);

      // vòm kính hạ xuống đúng vòng đáp
      const dome = m.prop(p => { p.ring(0, .1, 0, 6.72, .17, '#ffc93d', { rx: PI / 2, seg: 40 }); for (const a of [.52, 1.57, 2.62]) p.raw(new T.TorusGeometry(6.6, .07, 5, 36, PI), 0, .1, 0, 1, 1, 1, '#ffffff', { ry: a + PI / 2, flat: 1 }); p.ball(0, 6.75, 0, .34, '#ff6b5e', { seg: 9 }); }, cx, 0, cz, { shadow: false });
      const gm = new T.Mesh(new T.SphereGeometry(6.55, 32, 12, 0, 2 * PI, 0, PI / 2), glassMat()); gm.position.y = .1; gm.renderOrder = 3; dome.g.add(gm);
      const setDome = u => { dome.g.position.y = .14 + 12 * (1 - u); dome.g.scale.setScalar(Math.max(.01, Math.min(1, u * 1.7))); }; setDome(0);
      note(300, 1.1, 'sine', .16, 900); await m.tween(1300, setDome); G.sfx('pop');

      // đồ chơi hiện ra trên sàn
      const obs = G.shuffle(TOYS.map((_, i) => i)).slice(0, 6).map((k, i) => { const g = m.prop(TOYS[k], cx, 0, cz, { shadow: false }).g; g.scale.setScalar(.01); return { g, sh: C.shadow(g, .01), a: i / 6 * 2 * PI + .3, h: [1.1, 2.9, 2][i % 3], s: Math.random() * 6 }; });
      const S = { up: 0, off: 1, th: 0, w: .32, r: 1.75, show: 0, taps: 0, open: false }, q1 = new T.Quaternion(), q2 = new T.Quaternion(), v = new T.Vector3(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
      const kids = [{ a: C.hero.a, x: P.x, z: P.z, yaw: P.yaw }, { a: pal.a, x: pal.x, z: pal.z, yaw: pal.yaw }]; kids.forEach((k, i) => { k.t = PI + i * PI; k.ox = k.x - cx - Math.cos(k.t) * S.r; k.oz = k.z - cz; k.half = (k.a.height || 2.2) / 2; k.f = null; k.q = []; k.n = 0; });
      m.clean(() => kids.forEach((k, i) => k.a.root.rotation.set(0, i ? pal.yaw : P.yaw, 0)));
      const roll = (k, wait = 0) => { if (k.q.length + (k.f ? 1 : 0) < 2) k.q.push({ wait, u: 0, z: k.n++ % 2 === 0, d: Math.random() < .5 ? 1 : -1 }); };
      const stop = every(m, (t, dt) => {
        S.th += dt * S.w * S.up * dir; const up = S.up;
        kids.forEach((k, i) => {
          if (!k.f && k.q.length) k.f = k.q.shift(); let rz = 0, rx = 0;
          if (k.f) { const f = k.f; if (f.wait > 0) f.wait -= dt; else { if (!f.u) note(PENTA[2 + S.taps % 5] * (i ? 1.5 : 1), .5, 'sine', .14, PENTA[4 + S.taps % 5] * (i ? 1.5 : 1)); f.u = Math.min(1, f.u + dt / 1.25); const e = ease(f.u) * 2 * PI * f.d; if (f.z) rz = e; else rx = e; if (f.u >= 1) { k.f = null; rz = rx = 0; } } }
          const a = k.t + S.th, bob = Math.sin(t * 1.15 + i * 2.1) * .3; k.x = cx + Math.cos(a) * S.r + k.ox * S.off; k.z = cz + Math.sin(a) * S.r + k.oz * S.off;
          k.yaw += (Math.sin(t * .55 + i * 1.7) * .55 * up - k.yaw) * (1 - Math.exp(-dt * 4));
          q1.setFromAxisAngle(Y, k.yaw).multiply(q2.setFromAxisAngle(Z, rz + Math.sin(t * .8 + i * 2) * .3 * up)).multiply(q2.setFromAxisAngle(X, rx + Math.sin(t * .67 + i) * .28 * up));
          const R = k.a.root; R.quaternion.copy(q1); v.set(0, -k.half, 0).applyQuaternion(q1); R.position.set(k.x + v.x, .14 + k.half + up * (1.85 - Math.sin(a) * .55 + bob) + v.y, k.z + v.z);
          if (up > .02) { const r = k.a.rig, w = Math.sin(t * 2.3 + i * 1.4); r.armL.rotation.z = mix(r.armL.rotation.z, 1.55 + w * .45, up); r.armR.rotation.z = mix(r.armR.rotation.z, -1.55 - w * .45, up); r.legL.rotation.x = Math.sin(t * 2.6 + i) * .5 * up; r.legR.rotation.x = -r.legL.rotation.x; }
        });
        obs.forEach((o, i) => { const a = o.a + S.th * .45, s = Math.max(.01, S.show * 1.05); o.g.scale.setScalar(s); o.sh.r = .6 * s; o.g.position.set(cx + Math.cos(a) * 4.6, .72 + up * (o.h * (1 - .55 * Math.max(0, Math.sin(a))) + Math.sin(t * .9 + o.s) * .3), cz + Math.sin(a) * 4.6); o.g.rotation.set(Math.sin(t * .6 + o.s) * .8 * up, Math.sin(t * .4 + o.s) * .9 * up, Math.sin(t * .5 + o.s * 2) * .8 * up); });
      });
      await m.tween(500, u => { S.show = u; }); G.sfx('pop');

      // bay lên
      note(220, 2.2, 'sine', .14, 660); await m.tween(2400, u => { S.up = u; S.off = 1 - u; });
      onTap(m, () => { if (!S.open) return; S.taps++; roll(kids[0]); roll(kids[1], .3); });
      await m.say(L[0]); S.open = true; const hand = m.label('<div class="CT-bang">👆</div>', () => S.taps || !S.open ? null : ({ x: kids[0].x, y: kids[0].a.root.position.y + 3.4, z: kids[0].z }), { min: .9 });
      await m.say(L[1]);
      for (let i = 0, n0 = 0; i < 90; i++) { if (i % 30 === 12) { if (S.taps === n0) { roll(kids[rnd(2)]); } n0 = S.taps; } await m.nap(100); }   // bé không chạm thì thỉnh thoảng tự nhào lộn

      // mỗi lần một trò đặc biệt khác nhau
      const kind = pick('s1', 3);
      if (kind === 0) {                                                        // quay vòng tròn cùng nhau
        note(330, 1.6, 'triangle', .14, 990); await m.tween(900, u => { S.w = mix(.32, 2.1, u); }); await m.nap(2400); await m.tween(900, u => { S.w = mix(2.1, .32, u); });
      } else if (kind === 1) {                                                 // giọt nước khổng lồ lắc lư, rồi tách thành giọt nhỏ
        await m.tween(500, u => { S.r = mix(1.75, 2.35, u); });
        const w = m.prop(p => { p.ball(0, 0, 0, .85, '#7fd0ff', { seg: 20, top: '#dff6ff' }); p.ball(-.3, .42, .62, .14, '#ffffff', { seg: 7, flat: 1 }); eye(p, .2, .05, .82, .075); p.ball(0, -.14, .84, .07, '#ff7a93', { seg: 6 }); }, cx, 2.9, cz, { sr: .7 }); w.g.scale.setScalar(.01); let k = 0;
        const off = every(m, t => { const s = Math.sin(t * 5) * .11; w.g.scale.set(k * (1 + s), k * (1 - s), k * (1 + s * .6)); w.g.position.y = 3 + Math.sin(t * 1.2) * .2; });
        note(260, .8, 'sine', .2, 620); await m.tween(700, u => { k = Math.max(.01, u); }); await m.nap(2000); off(); const y0 = w.g.position.y; w.remove(); G.sfx('pop'); noise(.4, 1600, .12);
        const dr = Array.from({ length: 12 }, () => m.prop(p => p.ball(0, 0, 0, .2, '#a9e2ff', { seg: 8 }), cx, y0, cz, { shadow: false }).g); await m.tween(1100, u => dr.forEach((g, i) => { const a = i / 12 * 2 * PI, r = .5 + u * 3.2; g.position.set(cx + Math.cos(a) * r, y0 + (i % 3 - 1) * u * 1.1, cz + Math.sin(a) * r); g.scale.setScalar(Math.max(.01, 1.1 * (1 - u * u))); }));
        await m.tween(400, u => { S.r = mix(2.35, 1.75, u); });
      } else {                                                                 // sao nhỏ xoắn ốc bay lên quanh hai bé
        const st = Array.from({ length: 16 }, (_, i) => m.prop(p => p.raw(starGeo(p.T, .26, .1), 0, 0, 0, 1, 1, 1, ['#ffd23f', '#ff9fc4', '#8fe0ff', '#b6f09a'][i % 4], { flat: 1 }), cx, 0, cz, { shadow: false }).g); st.forEach(g => g.scale.setScalar(.01));
        [0, 2, 4, 5, 7].forEach((k, i) => setTimeout(() => { if (m.tok && C.busy) note(PENTA[k], .4, 'triangle', .14); }, i * 320));
        await m.tween(3800, u => st.forEach((g, i) => { const w = Math.max(0, Math.min(1, u * 1.7 - i / 16 * .7)), a = i * .8 + w * 5 * dir; g.position.set(cx + Math.cos(a) * 3.45, .5 + w * 4.2, cz + Math.sin(a) * 3.45); g.rotation.y = w * 6; g.scale.setScalar(Math.max(.01, Math.sin(w * PI) * 1.2)); }));
      }

      // hạ xuống nhẹ như lông
      S.open = false; hand.remove(); while (kids.some(k => k.f || k.q.length)) await m.nap(80);
      const t0 = S.th, t1 = Math.round((t0 + dir * .5) / PI) * PI; S.w = 0;                          // hạ xuống thì hai bé đứng cạnh nhau, không che nhau
      note(660, 2.6, 'sine', .14, 220); await Promise.all([m.say(L[2]), m.tween(3400, u => { S.up = 1 - u; S.th = mix(t0, t1, u); })]);
      P.x = kids[0].x; P.z = kids[0].z; pal.x = kids[1].x; pal.z = kids[1].z; pal.spot = { x: pal.x, z: pal.z }; P.yaw = pal.yaw = 0; stop(); kids.forEach(k => k.a.root.rotation.set(0, 0, 0)); obs.forEach(o => o.g.rotation.set(0, 0, 0));
      G.sfx('pop'); noise(.35, 700, .08); const puff = kids.flatMap(k => Array.from({ length: 6 }, (_, i) => ({ k, a: i * PI / 3, g: m.prop(p => p.ball(0, 0, 0, .22, '#ffffff', { seg: 7 }), k.x, .1, k.z, { shadow: false }).g })));
      await m.tween(600, u => { puff.forEach(o => { o.g.position.set(o.k.x + Math.cos(o.a) * (.4 + u * .7), .25, o.k.z + Math.sin(o.a) * (.4 + u * .7)); o.g.scale.setScalar(Math.max(.01, 1 - u)); }); });
      G.sfx('win'); m.clean(() => { pal.anim = null; }); pal.anim = 'cheer'; note(500, 1.2, 'sine', .12, 1100);
      await Promise.all([m.play('cheer', 1500), m.nap(1500), m.tween(1200, u => { setDome(1 - u); obs.forEach(o => { o.g.scale.setScalar(Math.max(.01, 1 - u)); o.sh.r = .6 * (1 - u) + .001; }); })]); pal.anim = null;
    },
  });

  // ---------------------------------------------------------------- space2
  // mỗi hình: điểm sao (x -8..8, y -5..5), nét nối theo thứ tự, câu tiếng Việt, câu tiếng Anh
  const SKY = [
    { v: 'A, chòm sao con cá!', e: EN('Look! A fish!'), p: [[-7, 0], [-3.4, 3], [1.6, 2.6], [4, .2], [7, 3.2], [7, -3], [1.6, -2.6], [-3.4, -3]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 3], [3, 6], [6, 7], [7, 0]], eye: [-4.2, .7] },
    { v: 'A, chòm sao ngôi nhà!', e: EN('Look! A house!'), p: [[-4, -4.5], [-4, 1], [-5.6, 1], [0, 5], [5.6, 1], [4, 1], [4, -4.5], [1.2, -4.5], [1.2, -1.2], [-1.2, -1.2], [-1.2, -4.5]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0]] },
    { v: 'A, chòm sao trái tim!', e: EN('Look! A heart!'), p: [[0, -4.8], [-4.4, -.6], [-5.4, 2.4], [-3, 4.6], [0, 2.4], [3, 4.6], [5.4, 2.4], [4.4, -.6]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]] },
    { v: 'A, chòm sao chiếc thuyền!', e: EN('Look! A boat!'), p: [[-6.4, -1.8], [-4, -4.6], [4, -4.6], [6.4, -1.8], [0, -1.8], [0, 5], [5, .4], [0, .4]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [5, 6], [6, 7]] },
    { v: 'A, chòm sao con mèo!', e: EN('Look! A cat!'), p: [[-4.6, -1.6], [-4.8, 4.8], [-1.8, 2.6], [1.8, 2.6], [4.8, 4.8], [4.6, -1.6], [1.8, -4.6], [-1.8, -4.6]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]], eye: [-1.9, .2], eye2: [1.9, .2], nose: [0, -1.8] },
  ];
  const V2 = ['Con chạm lên trời để gọi sao băng nhé!'], E2 = [EN('Tap the sky!')];
  let mats = null; const glow = () => mats || (mats = { on: new window.THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), far: new window.THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: 0 }) });
  const lit = (o, mat) => { o.g.traverse(k => { if (k.isMesh) k.material = mat; }); return o.g; };

  C.toy({
    id: 'space2', block: 'space', at: [13.5, 4.1], icon: '🔭', name: 'Kính ngắm sao', r: 3.2,
    lines: () => [...SKY.flatMap(s => [s.v, s.e]), ...V2, ...E2],
    async run(m) {
      const b = C.blocks.space, P = C.player, pal = C.pal, bean = G.KID === 'bean', T = window.THREE, yaw = -.85, look = PI - .5, fx = -Math.sin(yaw), fz = -Math.cos(yaw), M = glow(), at = (x, z) => [b.x + x, b.z + z];
      const [ex, ez] = at(13.46, 4.36), [px, pz] = at(11.7, 2.5), tx = b.x + 12.9, tz = b.z + 3.6, sh = SKY[pick('s2', SKY.length)]; let over = false;
      m.freeze(true); m.shot({ x: tx, z: tz, y: 3.75, yaw, dist: 11.5, pitch: -.2 }); pal.spot = { x: px, z: pz }; await m.walk(ex, ez); P.x = ex; P.z = ez; P.yaw = look; pal.yaw = PI + yaw;

      // trời tối dần: nhớ màu trời và đèn, thoát lúc nào cũng trả lại
      const sc = C.scene, lights = [], clouds = []; sc.traverse(o => { if (o.isLight) lights.push({ o, i: o.intensity, c: o.color.clone() }); else if (o.isMesh && o.material.isMeshBasicMaterial && o.material.fog === false && !o.material.vertexColors) clouds.push({ m: o.material, c: o.material.color.clone() }); });
      const day = sc.background.clone(), fog = sc.fog.color.clone(), dark = new T.Color('#27357a'), blue = new T.Color('#b9c6ff'), cld = new T.Color('#5a69ae');
      const night = u => { if (over) return; sc.background.lerpColors(day, dark, u); sc.fog.color.lerpColors(fog, dark, u); lights.forEach(l => { l.o.intensity = l.i * mix(1, l.o.isDirectionalLight ? .3 : .62, u); l.o.color.lerpColors(l.c, blue, u); }); clouds.forEach(c => c.m.color.lerpColors(c.c, cld, u)); M.far.opacity = u; };
      m.clean(() => { over = true; sc.background.copy(day); sc.fog.color.copy(fog); lights.forEach(l => { l.o.intensity = l.i; l.o.color.copy(l.c); }); clouds.forEach(c => c.m.color.copy(c.c)); M.far.opacity = 0; });
      const cam = { x: tx - fx * 11.3, z: tz - fz * 11.3 }, sky = (ang, el, d) => [cam.x + Math.sin(PI + yaw + ang) * d, 1.5 + Math.tan(el) * d, cam.z + Math.cos(PI + yaw + ang) * d];
      lit(m.prop(p => { for (let i = 0; i < 110; i++) { const a = (i * .618 % 1 - .5) * 1.9, e = .12 + (i * .377 % 1) * .62; p.ball(...sky(a, e, 85), .2 + (i % 4) * .09, i % 5 ? '#ffffff' : '#ffe9a8', { seg: 4, flat: 1 }); } }, 0, 0, 0, { shadow: false }), M.far);
      // trăng ngủ ở góc trái
      const [mx, my, mz] = sky(-.4, .3, 42), moon = lit(m.prop(p => { p.ball(0, 0, 0, 2.6, '#ffeeb0', { seg: 22, flat: 1 }); for (const [x, y, r] of [[-1.2, 1.2, .42], [1.4, .9, .3], [1, -1.5, .36]]) p.ball(x, y, 2, r, '#f7db8a', { seg: 9, sz: .3, flat: 1 }); for (const s of [-1, 1]) { p.raw(new T.TorusGeometry(.34, .08, 5, 10, PI), s * .85, .1, 2.55, 1, -1, 1, '#7a5a3a', { flat: 1 }); p.ball(s * 1.45, -.5, 2.05, .3, '#ffb48f', { seg: 8, sz: .3, flat: 1 }); } p.raw(new T.TorusGeometry(.4, .08, 5, 10, PI), 0, -.55, 2.6, 1, -1, 1, '#7a5a3a', { flat: 1 }); }, mx, my, mz, { shadow: false, ry: yaw }), M.on); moon.scale.setScalar(.01);

      const bend = { u: 0 }, AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0), QX = new T.Quaternion(); m.clean(() => C.hero.a.root.rotation.set(0, P.yaw, 0)); every(m, () => { if (pal.v < .3) pal.yaw = P.yaw === yaw ? yaw : PI + yaw; C.hero.a.root.quaternion.setFromAxisAngle(AY, P.yaw).multiply(QX.setFromAxisAngle(AX, bend.u)); });
      await m.tween(400, u => { bend.u = u * .2; }); note(880, 1.8, 'sine', .1, 330); await m.tween(2000, u => { night(u); moon.scale.setScalar(Math.max(.01, u)); });

      // từng ngôi sao sáng lên, kéo nét nối tới ngôi sao tiếp theo
      const [gx, gy, gz] = sky(-.02, .41, 38), K = .95, cy = Math.cos(yaw), sy = Math.sin(yaw), W = ([x, y], d = 0) => [gx + (x * cy + d * sy) * K, gy - .14 + y * K, gz + (-x * sy + d * cy) * K], stars = [];
      const put = (pt, r, c) => { const g = lit(m.prop(p => p.raw(starGeo(p.T, r), 0, 0, 0, 1, 1, 1, c, { flat: 1 }), ...W(pt), { shadow: false, ry: yaw }), M.on); g.scale.setScalar(.01); stars.push({ g, r }); G.sfx('pop'); return m.tween(200, u => g.scale.setScalar(Math.max(.01, u * (1.5 - u * .5)))); };
      const lines = [], seen = new Set(); let nn = 0;
      for (const [a, z] of sh.l) {
        const A = sh.p[a], B = sh.p[z]; if (!seen.has(a)) { seen.add(a); note(PENTA[nn++ % 9], .5, 'triangle', .16); await put(A, .78, '#ffe27a'); }
        const len = hyp(B[0] - A[0], B[1] - A[1]), an = Math.atan2(B[1] - A[1], B[0] - A[0]), g = lit(m.prop(p => p.box(.5, -.07, 0, 1, .14, .06, '#a9c4ff', { flat: 1 }), ...W(A, -.3), { shadow: false }), M.on); g.rotation.set(0, yaw, an, 'YXZ'); g.scale.set(.01, 1, 1); lines.push(g);
        await m.tween(230, u => { g.scale.x = Math.max(.01, u * len * K); }); if (!seen.has(z)) { seen.add(z); note(PENTA[nn++ % 9], .5, 'triangle', .16); await put(B, .78, '#ffe27a'); }
      }
      if (sh.eye) await put(sh.eye, .5, '#8fe0ff'); if (sh.eye2) await put(sh.eye2, .5, '#8fe0ff'); if (sh.nose) await put(sh.nose, .5, '#ff9fc4');
      G.sfx('star'); let hop = 0; every(m, t => { stars.forEach((s, i) => { if (hop) s.g.scale.setScalar(1 + Math.sin(t * 5 + i * 1.1) * .22); }); }); hop = 1; await m.tween(250, u => { bend.u = .2 * (1 - u); }); bend.u = 0; m.clean(() => { pal.anim = null; }); pal.anim = 'wave'; m.jump();
      await m.say(bean ? sh.e : sh.v);

      // chạm lên trời thì có sao băng; không chạm thì tự có vài ngôi
      let taps = 0, open = true, lastT = -9; const fly = () => {
        if (!open || C.now - lastT < .3) return; lastT = C.now; const c = rnd(4), a0 = -.5 + Math.random() * .8, e0 = .56 + Math.random() * .1, o = m.prop(p => { p.raw(starGeo(p.T, .8, .2), 0, 0, 0, 1, 1, 1, '#fff3b0', { flat: 1 }); p.raw(new T.ConeGeometry(.42, 6, 7).rotateZ(-PI / 2).translate(3.1, 0, 0).scale(1, 1, .4), 0, 0, -.1, 1, 1, 1, ['#8fe0ff', '#ffb3d1', '#c9b2f5', '#b6f09a'][c], { flat: 1 }); }, 0, 0, 0, { shadow: false }), g = lit(o, M.on); g.rotation.set(0, yaw, .5, 'YXZ');
        note(1568, .7, 'sine', .12, 523); m.tween(1050, u => { g.position.set(...sky(a0 + u * .52, e0 - u * .3, 33)); g.scale.setScalar(Math.max(.01, Math.sin(Math.min(1, u * 1.02) * PI) * 1.1)); }).then(() => o.remove()).catch(() => {});
      };
      onTap(m, () => { taps++; fly(); }); const hand = m.label('<div class="CT-bang">👆</div>', () => { if (taps) return null; const [x, y, z] = sky(.21, .3, 30); return { x, y, z }; }, { min: .9, far: 90 });
      fly(); await m.say(bean ? E2[0] : V2[0]); for (let i = 0, n0 = 0; i < 80; i++) { if (i % 20 === 8) { if (taps === n0) fly(); n0 = taps; } await m.nap(100); }
      open = false; hand.remove(); await m.nap(900);

      // sao đi ngủ, trời sáng lại
      note(330, 1.8, 'sine', .1, 880); hop = 0; await m.tween(1900, u => { night(1 - u); moon.scale.setScalar(Math.max(.01, 1 - u)); stars.forEach(s => s.g.scale.setScalar(Math.max(.01, 1 - u))); lines.forEach(g => { g.scale.y = Math.max(.01, 1 - u); g.visible = u < .97; }); });
      P.yaw = pal.yaw = yaw; pal.anim = 'cheer'; G.sfx('win'); await Promise.all([m.play('cheer', 1200), m.nap(1200)]); pal.anim = null;
    },
  });
})();


// ===== Trò ở Hồ và Thác Nước =====
// thac1: thuyền thiên nga ra tận chân thác, chui qua cổng cầu vồng thì đổi màu, dang cánh bay vòng trên mái đình rồi đáp xuống hồ.
// thac2: bình tưới khổng lồ tưới mầm cây, bông hoa nâng hai bé lên tận đám mây biết cười.
// thac3: nhún lá sen ra nhạc, chui vào nụ sen lớn, bụp một cái bay lên rồi thả dù lá sen xuống.
(function () {
  const G = window.G, C = G.CITY, V = C.VUNG.thac, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, abs = Math.abs, hyp = Math.hypot;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, sm = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const vong = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };          // xoay theo đường ngắn
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
  const INK = '#2b2140', WHITE = '#ffffff', SUN = '#ffcb45', CORAL = '#ff7a6b', PINK = '#ff9ec4', LEAF = '#57b84a', RAIN = ['#ff5d6c', '#ff9f43', '#ffd23f', '#7ed957', '#46cdb8', '#5fb8f3', '#b48cff'];

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  // chỗ của hai bé: ghế[i] = { to: () => ({ x, y, z, yaw, q? }) }, nhảy tới bằng hop. Chạy sau khung nên đè lên chỗ đứng thường
  const hai = m => {
    const A = [C.hero.a, C.pal.a], ghe = [null, null], P = C.player, pal = C.pal;
    loop(m, () => A.forEach((a, i) => { const g = ghe[i]; if (!g) return; const p = g.to(), u = g.u, o = a.root; o.position.set(lerp(g.x, p.x, u), lerp(g.y, p.y, u) + sin(u * PI) * g.h, lerp(g.z, p.z, u)); if (p.q && u >= 1) o.quaternion.copy(p.q); else o.rotation.set(0, vong(g.yaw, p.yaw || 0, u), 0); }));
    m.clean(() => { ghe[0] = ghe[1] = null; P.anim = 'idle'; pal.anim = null; });
    const hop = (i, to, ms = 600, h = 1.4) => { const o = A[i].root, g = ghe[i] = { to, u: 0, h, x: o.position.x, y: o.position.y, z: o.position.z, yaw: o.rotation.y }; return m.tween(ms, u => { g.u = u; }).then(() => { g.u = 1; }); };
    const xuong = async (i, x, z, yaw = 0, ms = 600, h = 1.4) => { await hop(i, () => ({ x, y: .14, z, yaw }), ms, h); const w = i ? pal : P; w.x = x; w.z = z; w.yaw = yaw; if (i) pal.spot = { x, z }; ghe[i] = null; };
    return { A, ghe, hop, xuong, anim: s => { P.anim = s || 'idle'; pal.anim = s || null; } };
  };
  const giot = p => { for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; p.ball(cos(a) * .6, (i % 3) * .25, sin(a) * .5, .2 - (i % 3) * .035, i % 2 ? WHITE : '#c8f0ff', { seg: 5, flat: 1 }); } p.ball(0, .3, 0, .3, WHITE, { seg: 5, sy: 1.8, flat: 1 }); };
  const toe = (m, n, y = .1) => { const L = Array.from({ length: n }, () => { const r = m.prop(giot, 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -9; return r; }); let i = 0; loop(m, t => L.forEach(r => { const u = (t - r.t) / .75; r.g.visible = u >= 0 && u < 1; if (r.g.visible) r.g.scale.set(r.s * (.5 + u * 1.3), Math.max(.01, r.s * sin(u * PI) * 1.9), r.s * (.5 + u * .7)); })); return (x, z, s = 1, kêu = 1) => { const r = L[i++ % n]; r.g.position.set(x, y + .14, z); r.t = C.now; r.s = s; if (kêu) noise(.35, 1500, .09); }; };
  // hạt bay tung toé: dùng lại, mỗi hạt một hình
  const hat = (m, n, ve) => { const L = Array.from({ length: n }, (_, i) => { const r = m.prop(p => ve(p, i), 0, 0, 0, { shadow: false }); r.g.visible = false; r.life = 0; return r; }); let k = 0; loop(m, t => L.forEach(r => { const u = r.life ? (t - r.t) / r.life : -1; r.g.visible = u > 0 && u < 1; if (!r.g.visible) return; const e = (t - r.t); r.g.position.set(r.x + r.vx * e + sin(e * 2.4 + r.w) * (r.lac || 0), Math.max(.2, r.y + r.vy * e - (r.roi || 0) * e * e / 2), r.z + r.vz * e); r.g.rotation.set(sin(e * 2 + r.w) * .5, e * 2 + r.w, sin(e * 1.7 + r.w) * .4); r.g.scale.setScalar(Math.max(.01, r.s * Math.min(1, u * 8) * Math.min(1, (1 - u) * 5))); })); return o => { const r = L[k++ % n]; Object.assign(r, { t: C.now + (o.cho || 0), life: 2, vx: 0, vy: 0, vz: 0, s: 1, w: rnd(0, 6), lac: 0, roi: 0 }, o); }; };
  const mat = (p, x, y, z, d, r) => { for (const s of [-1, 1]) { p.ball(x + s * d, y, z, r, INK, { seg: 6, sy: 1.15 }); p.ball(x + s * d + r * .3, y + r * .4, z + r * .8, r * .36, WHITE, { seg: 4 }); } };
  const ngoiSao = p => { p.cyl(0, -.08, 0, .3, .16, SUN, { seg: 5 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; p.cone(cos(a) * .22, 0, sin(a) * .22, .17, .34, SUN, { seg: 4, rz: -cos(a) * PI / 2, rx: sin(a) * PI / 2 }); } };
  const buom = c => p => { for (const s of [-1, 1]) { p.ball(s * .26, .06, .1, .26, c, { seg: 6, sy: .1, rz: s * .5, flat: 1 }); p.ball(s * .2, .05, -.18, .19, c, { seg: 5, sy: .1, rz: s * .5, flat: 1 }); } p.ball(0, 0, 0, .09, INK, { seg: 5, sz: 3 }); };
  const tim = c => p => { for (const s of [-1, 1]) p.ball(s * .16, .12, 0, .22, c, { seg: 7, sz: .6 }); p.cone(0, -.32, 0, .3, .01, c, { seg: 6 }); p.cyl(0, -.36, 0, .02, .44, c, { seg: 7, r2: .35, sz: .6 }); };
  const bongBong = c => p => { p.ball(0, 0, 0, .34, c, { seg: 9, flat: 1 }); p.ball(-.12, .14, .24, .08, WHITE, { seg: 5, flat: 1 }); };
  const canh = c => p => { p.ball(0, 0, 0, .3, c, { seg: 7, sy: .16, sz: .6, flat: 1 }); p.ball(.1, .02, 0, .16, WHITE, { seg: 5, sy: .2, sz: .5, flat: 1 }); };

  // =====================================================================================================
  // TRÒ 1: thuyền thiên nga
  const T1 = [-24.6, -25.2], NEO = { x: -24.4, y: 0, z: -29.45, yaw: -PI / 2 };
  const S = { on: 0, fly: 0, flap: 0, mau: 0, ...NEO, roll: 0, pitch: 0 };
  const V1 = ['Con chạm để thiên nga bơi nhanh nhé!', 'Chui qua cổng cầu vồng nào!', 'Ôi, thiên nga biết bay!'], E1 = ['Tap! Go, swan, go!', 'Into the rainbow!', 'Wow! We can fly!'].map(EN);
  const que = (p, a, b, r1, r2, c, seg = 6) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = hyp(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const COL = [[0, .75, 1.75], [0, 1.5, 2.3], [0, 2.3, 2.3], [0, 3, 2.05], [0, 3.6, 2.25]];
  const than = (p, m7) => {                                               // m7: màu cầu vồng, không có thì trắng
    const c = i => (m7 ? RAIN[i % 7] : WHITE);
    p.ball(0, .3, 0, 1.38, m7 ? '#ffd9ea' : WHITE, { seg: 10, sy: .56, sz: 1.62 }); p.cyl(0, .72, -.15, 1.02, .28, m7 ? SUN : '#8fd0ff', { seg: 8 }); p.box(0, .95, -1.02, 1.7, .95, .2, m7 ? '#b48cff' : '#5fb8f3', { rx: -.18 }); p.ball(0, 1.95, -1.18, .2, SUN, { seg: 5 });
    for (let i = 0; i < 4; i++) { que(p, COL[i], COL[i + 1], .42 - i * .05, .37 - i * .05, c(i + 1)); p.ball(...COL[i + 1], .375 - i * .05, c(i + 1), { seg: 5 }); }
    p.ball(0, 3.72, 2.42, .42, c(5), { seg: 8, sz: 1.12 }); p.cone(0, 3.64, 2.78, .17, .55, '#ff9f43', { seg: 6, rx: PI / 2 + .1 }); p.ball(0, 3.78, 2.86, .1, INK, { seg: 4 }); mat(p, 0, 3.84, 2.72, .24, .085); for (const s of [-1, 1]) p.ball(s * .33, 3.64, 2.62, .09, '#ff9fb2', { seg: 4, sz: .5 });
    p.cyl(0, 4.04, 2.36, .24, .16, SUN, { seg: 6, r2: .28 }); for (let i = 0; i < 5; i++) p.cone(cos(i * 1.257) * .22, 4.18, 2.36 + sin(i * 1.257) * .22, .08, .22, SUN, { seg: 4 });
    for (const s of [-1, 0, 1]) p.ball(s * .34, .95, -2.3, .36, c(s + 2), { seg: 5, sy: .5, sz: 1.5, rx: .55, ry: -s * .35 });
  };
  const canhNga = (s, m7) => q => { for (let i = 0; i < 6; i++) q.ball(s * (.5 + i * .34), .12 - i * .02, -.05 - i * .12, .62 - i * .05, m7 ? RAIN[i] : i % 2 ? '#e6f3ff' : WHITE, { seg: 5, sy: .16, sz: 1.5, ry: s * (.1 + i * .1) }); };
  const vay = s => g => { const f = S.fly; g.rotation.order = 'YZX'; g.rotation.y = s * 1.22 * (1 - f); g.rotation.z = s * lerp(.42, .12 + sin(S.flap) * .62, f); g.scale.setScalar(lerp(.82, 1.25, f)); };
  const dat = g => { g.rotation.order = 'YXZ'; g.position.set(V.x + S.x, .14 + S.y, V.z + S.z); g.rotation.set(S.pitch, S.yaw, S.roll); };
  // đường bơi và bay [x, cao, z], toạ độ vùng
  const DUONG = [[-24.4, 0, -29.45], [-25.6, 0, -31], [-25.4, 0, -35.5], [-27, 0, -41], [-32, 0, -45.6], [-37, 0, -48], [-41, 0, -51.4], [-45, 0, -52], [-48.6, 0, -49.2], [-49.8, 0, -44], [-50, 0, -38.5], [-49.6, 1.6, -32], [-47.4, 5.6, -24.6], [-42, 8.4, -17.6], [-34, 9.6, -14.6], [-26.6, 9.2, -17], [-23.4, 7.8, -23.4], [-24.2, 5.4, -30.4], [-26.4, 2.4, -37], [-28, .1, -42], [-27.2, 0, -46], [-24.2, 0, -45.6], [-22.9, 0, -41], [-23.3, 0, -36], [-23.6, 0, -31.2]];
  C.toy({
    id: 'thac1', block: 'thac', at: T1, icon: '🦢', name: 'Thuyền thiên nga', kid: 'both', r: 3.4, lines: () => [...V1, ...E1],
    build(p) {
      const Y = this; Y.nga = null; p.cyl(-2.55, 0, -2.05, .09, 1.6, '#b9774a', { seg: 6 }); p.post(-2.55, -2.05, .25); p.sign(-2.55, 1.45, -1.98, '🦢', { w: 1.3, h: 1.1, bg: '#d6f4ff', frame: '#5fb8f3' });
      p.part(S.x - T1[0], 0, S.z - T1[1], q => { than(q); for (const s of [-1, 1]) q.part(s * 1.12, .92, -.25, canhNga(s), vay(s)); }, (g, t) => {
        g.rotation.order = 'YXZ'; g.visible = !S.mau; if (!S.on) { S.y = sin(t * 1.5) * .05; S.roll = sin(t * 1.2) * .03; S.pitch = 0; } g.position.set(S.x - T1[0], S.y, S.z - T1[1]); g.rotation.set(S.pitch, S.yaw, S.roll); (Y.canh = Y.canh || Y.parts[0].q.parts).forEach(a => a.tick(a.g, t));
      });
    },
    async run(m, y) {
      const T = window.THREE, L = G.KID === 'bean' ? E1 : V1, P = C.player, pal = C.pal, rest = waits(m), H = hai(m), wet = toe(m, 8), X = V.x, Z = V.z, talk = i => { const q = m.say(L[i]); q.catch(() => {}); return q; };
      const bui = hat(m, 26, (p, i) => (i % 2 ? bongBong(RAIN[i % 7]) : canh(RAIN[i % 7]))(p));
      m.clean(() => Object.assign(S, NEO, { on: 0, fly: 0, mau: 0, roll: 0, pitch: 0, flap: 0 }));
      m.freeze(true); C.noCar = true; const cam = { x: y.x, z: y.z - 2.6, y: 2, yaw: 0, dist: 13, pitch: .32 }; m.shot(cam);
      // hai thuyền thiên nga đang dạo hồ: dạt sang bên nhường đường, bạn xanh bơi theo sau
      const ban = []; for (const t of V.tiles) for (const a of t.parts) if (t.i === 0 && t.j === 2) { const w = hyp(a.x + 24, a.z + 36) < 2 ? 'xanh' : hyp(a.x + 52, a.z + 30) < 2 ? 'cam' : ''; if (w) { const goc = a.tick, b = { w, k: 0, x: 0, z: 0, yaw: 0, to: null }; a.tick = (g, now, dt) => { goc(g, now, dt); if (!b.to) return; const p = b.to(), x = g.position.x, z = g.position.z, r = g.rotation.y; g.position.x = lerp(x, p.x, b.k); g.position.z = lerp(z, p.z, b.k); g.rotation.y = vong(r, p.yaw, b.k); }; m.clean(() => { a.tick = goc; }); ban.push(b); } }
      const xanh = ban.find(b => b.w === 'xanh'), camm = ban.find(b => b.w === 'cam'); if (camm) camm.to = () => ({ x: -56.6, z: -32, yaw: PI / 2 }); if (xanh) xanh.to = () => ({ x: -20.6, z: -42, yaw: -PI / 2 });
      m.tween(3500, u => ban.forEach(b => { b.k = u; })).catch(() => {});
      // lên thuyền
      pal.spot = { x: X - 23.6, z: Z - 26.9 }; await m.walk(X - 25.2, Z - 26.9); P.yaw = PI; S.on = 1; const said = talk(0);
      const g = y.parts[0].g, V3 = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler(), GH = 1.0, ghe = i => () => { E.set(S.pitch, S.yaw, S.roll, 'YXZ'); Q.setFromEuler(E); V3.set(i ? -.46 : .46, GH, -.2).applyQuaternion(Q); return { x: X + S.x + V3.x, y: .14 + S.y + V3.y, z: Z + S.z + V3.z, yaw: S.yaw, q: Q }; };
      loop(m, () => { if (S.on && !S.mau) dat(rb.g); });
      const rb = m.prop(q => { than(q, 1); for (const s of [-1, 1]) q.part(s * 1.12, .92, -.25, canhNga(s, 1), vay(s)); }, X + S.x, 0, Z + S.z, { shadow: false }); rb.g.visible = false;
      H.anim('sit'); G.sfx('pop'); const h0 = H.hop(0, ghe(0), 650, 1.5); await rest(.2); G.sfx('pop'); await Promise.all([h0, H.hop(1, ghe(1), 650, 1.5)]); wet(X - 24.4, Z - 31.2, .8); wet(X - 26.6, Z - 30, .7); await rest(.35);
      // cổng cầu vồng nhô lên từ mặt hồ
      const cv = new T.CatmullRomCurve3(DUONG.map(a => new T.Vector3(...a)), false, 'centripetal'), LEN = cv.getLength(), at = s => cv.getPointAt(clamp(s / LEN, 0, 1)), tg = s => cv.getTangentAt(clamp(s / LEN, 0, 1));
      const tim1 = (x, z, a, b) => { let best = 0, d = 1e9; for (let s = a * LEN; s < b * LEN; s += .5) { const q = at(s), e = hyp(q.x - x, q.z - z); if (e < d) { d = e; best = s; } } return best; };
      const sCong = tim1(-49.9, -42.5, 0, .6), sBay = tim1(-50, -38.5, 0, .6), sDap = tim1(-28, -42, .6, 1), qc = at(sCong), tc = tg(sCong);
      const cong = m.prop(p => { RAIN.forEach((c, i) => { const r = 4.3 - i * .24, gg = new T.TorusGeometry(r, .14, 5, 22, PI); p.raw(gg, 0, 0, 0, 1, 1.12, 1, c, { flat: 1 }); gg.dispose(); }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) p.ball(s * 3.6 + (i - 2) * .5, .15 + (i % 2) * .35, (i % 3 - 1) * .4, .55 + (i % 2) * .15, WHITE, { seg: 7, flat: 1 }); }, X + qc.x, -6, Z + qc.z, { ry: Math.atan2(tc.x, tc.z), shadow: false });
      // bơi: chạm là lao nhanh
      let s = 0, v = 0, boost = 0, stage = 0, foam = 0, done = false, auto = C.now + 2.2; const HONK = [[294, 440], [330, 494], [392, 523], [440, 587]]; let hk = 0;
      const dap = () => { boost = Math.min(4.5, boost + 2.6); const k = HONK[hk++ % 4]; note(k[0], .16, 'sawtooth', .07, k[1]); note(k[1], .2, 'triangle', .16); if (S.y < .3) { const t = tg(s); wet(X + S.x - t.x * 2.4, Z + S.z - t.z * 2.4, 1); } else for (let i = 0; i < 3; i++) bui({ x: X + S.x + rnd(-2, 2), y: S.y + .6, z: Z + S.z + rnd(-1, 1), vy: -1, s: .8, life: 1.6, roi: 1 }); }; taps(m, dap);
      const VET = []; loop(m, (t, dt) => {
        if (done || !S.on) return; boost *= Math.exp(-dt * 1.1); const air = clamp(S.y / 3, 0, 1), end = sm((LEN - s) / 9), go = (5.1 + air * 2.6 + boost) * Math.max(.16, end); v += (go - v) * (1 - Math.exp(-dt * 2.2)); s = Math.min(LEN, s + v * dt); if (LEN - s < .15) done = true;
        const q = at(s), a = tg(s), b = tg(Math.min(LEN, s + 4)), yaw = Math.atan2(a.x, a.z), yb = Math.atan2(b.x, b.z); let d = (yb - yaw) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI;
        S.x = q.x; S.z = q.z; S.y = Math.max(0, q.y) + (q.y < .2 ? sin(t * 2.6) * .06 : sin(t * 2.2) * .12); S.yaw = vong(S.yaw, yaw, 1 - Math.exp(-dt * 5)); S.roll += (clamp(-d * .42, -.34, .34) * (.35 + air * .65) - S.roll) * (1 - Math.exp(-dt * 3)); S.pitch += (clamp(-a.y * .55, -.4, .4) - S.pitch) * (1 - Math.exp(-dt * 4));
        const want = s > sBay - 3 && s < sDap ? 1 : 0; S.fly += (want - S.fly) * (1 - Math.exp(-dt * 4)); S.flap += dt * (5.4 + boost * 1.6); if (S.mau) dat(rb.g);
        VET.push(s); if (t > foam && S.y < .3 && v > 2) { foam = t + .42; wet(X + S.x - a.x * 2.3 + a.z * rnd(-1, 1), Z + S.z - a.z * 2.3 - a.x * rnd(-1, 1), .55, 0); }
        if (S.mau && t > foam) { foam = t + .1; bui({ x: X + S.x - a.x * 2.2 + rnd(-.9, .9), y: S.y + .9, z: Z + S.z - a.z * 2.2 + rnd(-.9, .9), vy: -.3, s: .75, life: 1.8, lac: .3 }); }
        if (t > auto && !want) { auto = t + 2.6; dap(); }
        // máy quay: nhìn từ phía nam, nghiêng dần theo chặng
        const n = s / LEN, k = 1 - Math.exp(-dt * 2), G1 = s < 11 ? [.3, 13.5, .34, 2.2] : s < sCong - 9 ? [1.12, 13, .3, 2.4] : s < sBay ? [.62, 15, .3, 2.4] : s < sDap ? [.12, 19, .2, 1.6] : [.3, 14.5, .36, 1.8]; cam.x = X + S.x; cam.z = Z + S.z; cam.yaw = lerp(cam.yaw, G1[0], k); cam.dist = lerp(cam.dist, G1[1], k); cam.pitch = lerp(cam.pitch, G1[2], k); cam.y = lerp(cam.y, S.y + G1[3], 1 - Math.exp(-dt * 5));
      });
      if (xanh) { let theo = false; const cho = xanh.to(); xanh.to = () => { if (S.y > 5 || (theo && s > sDap)) { theo = false; return cho; } if (s > 17 && s < sDap) theo = true; if (!theo) return cho; const ss = Math.min(sBay - 2, s - 8), q = at(ss), a = tg(ss), k = sm((s - 17) / 6), l = 3.6 * sm((sCong - 3 - ss) / 5); return { x: lerp(cho.x, q.x - a.z * l, k), z: lerp(cho.z, q.z + a.x * l, k), yaw: vong(cho.yaw, Math.atan2(a.x, a.z), k) }; }; }
      const toi = async a => { while (s < a) await m.nap(20); }; await said;
      await toi(sCong - 25); H.anim('cheer'); noise(2.2, 700, .12); await toi(sCong - 17); H.anim('wave'); G.sfx('star'); talk(1); m.tween(1500, u => { cong.g.position.y = lerp(-6, .1, u) + sin(u * PI) * .8; }).catch(() => {}); wet(X + qc.x - 3.6, Z + qc.z, 1.4); wet(X + qc.x + 3.6, Z + qc.z, 1.4);
      await toi(sCong - .4); S.mau = 1; rb.g.visible = true; dat(rb.g); G.sfx('win'); [523, 587, 659, 784, 880, 988, 1175].forEach((f, i) => { rest(i * .09).then(() => note(f, .3, 'triangle', .18)).catch(() => {}); }); for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI; bui({ x: X + S.x, y: 1.6, z: Z + S.z, vx: cos(a) * 4, vz: sin(a) * 3, vy: rnd(2, 5), roi: 5, life: 1.7, s: 1 }); }
      H.anim('cheer'); await toi(sBay + 1.5); wet(X + S.x - 1.5, Z + S.z + 1, 1.5); wet(X + S.x + 1.5, Z + S.z + 1, 1.5); noise(1.2, 1200, .1); talk(2); H.anim('wave'); await toi(sBay + 4); m.tween(900, u => { cong.g.position.y = lerp(.1, -6, u); }).catch(() => {});
      let di = 0; while (s < sDap - 1) { await m.nap(30); if (C.now > di) { di = C.now + .62; noise(.28, 420, .09); } }
      H.anim('cheer'); for (const [a, b] of [[-1.8, 0], [1.8, 0], [0, 1.8], [0, -2]]) wet(X + S.x + a, Z + S.z + b, 1.8); G.sfx('pop'); await rest(1.3); H.anim('sit'); while (!done) await m.nap(30);
      // về bến: hai bé nhảy lên ván, thiên nga trở lại màu trắng và về chỗ đậu
      m.tween(1600, u => ban.forEach(b => { b.k = 1 - u; })).catch(() => {}); Object.assign(cam, { x: y.x, z: y.z - 2, y: 2 }); G.sfx('pop'); H.anim('idle'); const a0 = H.xuong(0, X - 24.6, Z - 26.2, 0, 650, 1.6); await rest(.18); await Promise.all([a0, H.xuong(1, X - 22.9, Z - 26.2, 0, 650, 1.6)]);
      H.anim('wave'); note(392, .2, 'triangle', .16); const o = { x: S.x, z: S.z, yaw: S.yaw }; for (let i = 0; i < 12; i++) bui({ x: X + S.x + rnd(-1.5, 1.5), y: 1.4, z: Z + S.z + rnd(-1.5, 1.5), vy: rnd(1, 3), life: 1.3, s: .9 }); S.mau = 0; rb.g.visible = false; S.y = 0; await m.tween(1300, u => { S.x = lerp(o.x, NEO.x, u); S.z = lerp(o.z, NEO.z, u); S.yaw = vong(o.yaw, NEO.yaw, u); S.roll = S.pitch = 0; }); await rest(.4);
    },
  });

  // =====================================================================================================
  // TRÒ 2: tưới hoa khổng lồ
  const T2 = [36.5, 51.6], H0 = .95, B = { h: H0, la: .42, nu: .5, no: 0, xoay: 0, lac: .03, on: 0, mau: 0 };
  const V2 = ['Con chạm để tưới hoa nhé!', 'Lớn nhanh quá! Cao tít rồi!', 'A, đám mây biết cười!'], E2 = ['Tap to water the flower!', 'Up, up! So tall!', 'Hello, happy cloud!'].map(EN);
  const HOA = ['#ff7ab0', '#ff8a3d', '#a678f0', '#ff5d6c'], nga = y => sin(B.gio || 0) * B.lac * y;
  C.toy({
    id: 'thac2', block: 'thac', at: T2, icon: '🌻', name: 'Tưới hoa khổng lồ', kid: 'both', r: 3.6, lines: () => [...V2, ...E2],
    build(p) {
      p.cyl(0, 0, 0, 1.15, .28, '#8a5f3c', { seg: 14, r2: .8, top: '#a77a4f' }); p.post(0, 0, .75); for (let i = 0; i < 9; i++) { const a = i * .698; p.ball(cos(a) * 1.2, .1, sin(a) * 1.2, .2, i % 2 ? '#cfc6b8' : '#e9e2d4', { seg: 5, sy: .7 }); }
      p.part(0, .2, 0, q => { const g = new q.T.CylinderGeometry(.75, 1, 1, 8, 1, true).translate(0, .5, 0); q.raw(g, 0, 0, 0, 1, 1, 1, '#3f9f4c', { top: '#7ad05f' }); g.dispose(); }, (g, t) => { if (!B.on) B.gio = t * 1.6; const r = lerp(.09, .3, clamp((B.h - H0) / 6, 0, 1)); g.scale.set(r, B.h, r); g.rotation.z = -sin(B.gio) * B.lac; });
      // hai lá đỡ hai bé
      p.part(0, .4, 0, q => { for (const s of [-1, 1]) { q.ball(s * 1.25, .02, 0, 1.3, '#57b84a', { seg: 12, sy: .09, sz: .72, top: '#9adf7c' }); q.ball(s * 2.35, .1, 0, .32, '#57b84a', { seg: 6, sy: .3, sz: .8, rz: s * .5 }); q.box(s * 1.2, .1, 0, 2, .05, .1, '#b8ec95'); } }, g => { const h = Math.max(.3, B.h - 3.1 * B.la); g.position.set(nga(h), h, 0); g.scale.setScalar(B.la); g.rotation.y = B.xoay; });
      // đài và nụ ngủ, mặt cười
      p.part(0, 1, 0, q => { q.ball(0, .1, 0, .62, '#3f9f4c', { seg: 9, sy: .7 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; q.ball(cos(a) * .3, .75, sin(a) * .3, .48, i % 2 ? '#ff9ec4' : '#ffb7d4', { seg: 7, sy: 1.6, sz: .8, ry: -a }); } }, g => { const h = B.h; g.position.set(nga(h), h + .1, 0); const k = B.nu * (1 - B.no); g.visible = k > .02; g.scale.setScalar(Math.max(.01, k)); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, P = C.player, pal = C.pal, rest = waits(m), H = hai(m), X = y.x, Z = y.z, talk = i => { const q = m.say(L[i]); q.catch(() => {}); return q; }, home = { h: H0, la: .42, nu: .5, no: 0, xoay: 0, lac: .03, on: 0 };
      m.clean(() => Object.assign(B, home)); const c1 = pick(HOA), kieu = Math.floor(Math.random() * 4);
      m.freeze(true); C.noCar = true; const cam = { x: X + 1.6, z: Z + .4, y: 2.2, yaw: .3, dist: 14.5, pitch: .26 }; m.shot(cam); B.on = 1; B.gio = C.now * 1.6;
      loop(m, (t, dt) => { if (B.on) B.gio += dt * 1.5; });
      // nước từ vòi bình khổng lồ bay thành cầu vồng xuống gốc hoa
      const VX = V.x + 46.4, VY = 7.7, VZ = V.z + 52, nuoc = Array.from({ length: 22 }, (_, i) => { const r = m.prop(p => { p.ball(0, 0, 0, .24, i % 3 ? '#7bd3f2' : '#e6fbff', { seg: 6, sy: 1.4, flat: 1 }); }, 0, 0, 0, { shadow: false }); r.g.visible = false; return r; }); let chay = 0, wetT = 0; const wet = toe(m, 4);
      loop(m, t => { nuoc.forEach((r, i) => { const u = (t * .95 + i / 22) % 1; r.g.visible = chay > .02 && u < chay * 1.6; if (!r.g.visible) return; r.g.position.set(lerp(VX, X, u) + sin(i * 9) * .22, lerp(VY, .5, u * u) + sin(u * PI) * 1.5, lerp(VZ, Z, u) + cos(i * 7) * .22); r.g.scale.setScalar(.75 + (i % 3) * .25); }); if (chay > .7 && t > wetT) { wetT = t + .3; wet(X + rnd(-.6, .6), Z + .7, .7); } });
      const leaf = i => () => { const s = i ? 1 : -1, hh = Math.max(.3, B.h - 3.1 * B.la), a = B.xoay, d = 1.35 * B.la; return { x: X + nga(hh) + s * cos(a) * d, y: .14 + hh + .1, z: Z - s * sin(a) * d, yaw: a }; };
      let want = 0, N = 0; taps(m, () => { want++; note(660 + want % 5 * 80, .12, 'triangle', .14); });
      const tuoi = async (h1, o = {}) => { chay = Math.max(chay, .01); noise(1.5, 1900, .12); note(262 * Math.pow(1.19, N++), .9, 'triangle', .18, 392 * Math.pow(1.19, N)); m.tween(420, u => { chay = u; }).catch(() => {}); await rest(.45); const h0 = B.h, la0 = B.la, nu0 = B.nu; await m.tween(o.ms || 1000, u => { const e = u + sin(u * PI) * .1; B.h = lerp(h0, h1, e); B.la = lerp(la0, 1, o.la ? e : 1); B.nu = lerp(nu0, o.nu || nu0, e); B.lac = lerp(B.lac, .045, .05); cam.y = Math.max(2.2, B.h - 1.6); cam.dist = 14.5 + Math.min(4, B.h * .35); }); G.sfx('pop'); m.tween(400, u => { chay = 1 - u; }).then(() => { chay = 0; }, () => { chay = 0; }); };
      pal.spot = { x: X + 1.9, z: Z + 1.5 }; await m.walk(X - 1.9, Z + 1.5); P.yaw = PI * .8; const said = talk(0); { const e = C.now + 1.5; while (!want && C.now < e) await m.nap(30); want = 0; }
      await tuoi(3.5, { la: 1, nu: .8, ms: 1100 }); H.anim('cheer'); await said; H.anim('idle'); G.sfx('pop'); const h1 = H.hop(0, leaf(0), 600, 1.3); await rest(.18); G.sfx('pop'); await Promise.all([h1, H.hop(1, leaf(1), 600, 1.3)]); cam.yaw = .22;
      const CAO = [5.4, 7.7, 10.2]; for (let k = 0; k < 3; k++) { const e = C.now + (k ? 1.1 : .8); while (!want && C.now < e) await m.nap(30); want = 0; if (k === 1) talk(1); H.anim(k === 1 ? 'wave' : 'idle'); await tuoi(CAO[k], { nu: 1 + k * .18 }); H.anim(k === 2 ? 'cheer' : 'idle'); }
      // nụ xoè thành hoa to, chạm bụng đám mây đang ngủ
      const hoa = m.prop(p => { for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const a = (i + r * .5) * 2 * PI / 9, d = 1.55 - r * .45; p.ball(cos(a) * d, .1 + r * .16, sin(a) * d, .98 - r * .2, r ? '#ffd9ea' : c1, { seg: 9, sy: .16, sz: .46, ry: -a, rz: .28 }); } p.ball(0, .3, 0, .78, SUN, { seg: 12, sy: .55 }); }, X, 10, Z, { shadow: false }); hoa.g.visible = false;
      loop(m, () => { hoa.g.visible = B.no > .02; hoa.g.position.set(X + nga(B.h), .14 + B.h + .3, Z); hoa.g.scale.setScalar(Math.max(.01, B.no)); hoa.g.rotation.y = B.no * 2 + B.gio * .12; });
      const mayC = pick(['#ffffff', '#ffeef6', '#eef4ff']), may = m.prop(p => { for (const [a, b, c, r] of [[0, 0, 0, 1.7], [-1.7, -.2, 0, 1.25], [1.7, -.15, .1, 1.3], [-.8, .85, -.2, 1.2], [.9, .8, -.1, 1.25], [-2.8, -.45, 0, .8], [2.8, -.4, 0, .85], [0, -.5, .5, 1.3]]) p.ball(a, b, c, r, mayC, { seg: 12, sy: .82 }); for (const s of [-1, 1]) p.ball(s * 1.05, -.15, 1.62, .3, '#ffb3c8', { seg: 8, sz: .4, flat: 1 }); }, X, 21, Z, { shadow: false });
      const ngu = m.prop(p => { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = PI * (1.15 + i * .175); p.ball(s * .55 + cos(a) * .24, .32 + sin(a) * .18, 1.64, .055, INK, { seg: 5 }); } p.ball(0, -.12, 1.78, .12, INK, { seg: 6, sz: .5 }); }, X, 21, Z, { shadow: false }), thuc = m.prop(p => { mat(p, 0, .3, 1.62, .55, .2); for (let i = 0; i < 9; i++) { const a = PI * (1.08 + i * .105); p.ball(cos(a) * .42, .02 + sin(a) * .3, 1.76, .07, '#a8434f', { seg: 5 }); } }, X, 21, Z, { shadow: false }); thuc.g.visible = false;
      const my = { y: 21, k: 1, q: 0 }; loop(m, t => { for (const r of [may, ngu, thuc]) { r.g.position.set(X + nga(B.h) + sin(t * .8) * .15, my.y, Z - .4); r.g.scale.set(1 + my.q * .08, 1 - my.q * .12, 1); r.g.rotation.z = sin(t * 9) * my.q * .05; } });
      noise(.8, 900, .08); note(330, 1.1, 'triangle', .2, 880); m.tween(1500, u => { my.y = lerp(21, 13.7, u); cam.y = lerp(cam.y, 10.6, u * .2); cam.dist = lerp(cam.dist, 19, u * .2); cam.pitch = lerp(.26, .1, u); }).catch(() => {}); await rest(.5); await m.tween(1000, u => { B.no = u + sin(u * PI) * .12; }); G.sfx('star');
      my.q = 1; [784, 880, 988, 880, 988, 1175].forEach((f, i) => { rest(i * .1).then(() => note(f, .14, 'sine', .16)).catch(() => {}); }); await rest(.3); ngu.g.visible = false; thuc.g.visible = true; m.tween(900, u => { my.q = 1 - u * .6; }).catch(() => {}); H.anim('wave');
      // mây cười, mưa quà rơi xuống; chạm đất thì mọc hoa con
      const ve = [i => canh(pick(HOA)), i => bongBong(RAIN[i % 7]), i => ngoiSao, i => tim(['#ff5d7a', '#ff9ec4', '#ffb3cf'][i % 3])][kieu], mua = hat(m, 30, (p, i) => ve(i)(p)), con = Array.from({ length: 10 }, (_, i) => { const a = i * .628 + .3, d = 2.3 + i % 3 * .5, r = m.prop(p => { p.cyl(0, 0, 0, .05, .6, '#4aa84e', { seg: 4 }); for (let k = 0; k < 5; k++) p.ball(cos(k * 1.257) * .2, .66, sin(k * 1.257) * .2, .17, HOA[i % 4], { seg: 6, sy: .5 }); p.ball(0, .72, 0, .13, SUN, { seg: 6 }); }, X + cos(a) * d, -.1, Z + sin(a) * d, { shadow: false }); r.g.scale.setScalar(.01); return r; });
      const s3 = talk(2); const t0 = C.now; let sau = 0, them = 0; want = 0;
      while (C.now - t0 < 4.6) { if (C.now > sau || them > 0) { sau = C.now + .14; them = 0; mua({ x: X + rnd(-3.6, 3.6), y: 12.6, z: Z + rnd(-.6, 2.4), vy: -3.2, lac: .4, life: 3.6, s: rnd(.9, 1.4) }); } if (want) { want = 0; them = 1; my.q = 1; G.sfx('pop'); for (let i = 0; i < 4; i++) mua({ x: X + rnd(-3, 3), y: 12.8, z: Z + rnd(.4, 2.4), vy: -2, vx: rnd(-1, 1), lac: .5, life: 3.4, s: 1.3 }); } my.q = Math.max(.35, my.q * .96); if (C.now - t0 > 1.2) H.anim('cheer'); await m.nap(30); }
      await s3; con.forEach((r, i) => { m.tween(900 + i * 60, u => r.g.scale.setScalar(Math.max(.01, u * 1.5 + sin(u * PI) * .3))).catch(() => {}); });
      // hoa xoay nhẹ hạ hai bé xuống, mây bay đi
      H.anim('idle'); m.tween(2600, u => { my.y = lerp(13.7, 24, u); }).catch(() => {}); note(880, 1.6, 'triangle', .16, 262); const xb = B.xoay; await m.tween(2500, u => { B.h = lerp(10.2, 3.5, u); B.no = lerp(1, .45, u); B.xoay = xb + u * 2 * PI; cam.y = lerp(10.6, 2.2, u); cam.dist = lerp(19, 14.5, u); cam.pitch = lerp(.1, .28, u); });
      G.sfx('pop'); const x1 = H.xuong(0, X - 1.7, Z + 2.2, 0, 600, 1); await rest(.15); await Promise.all([x1, H.xuong(1, X + 1.7, Z + 2.2, 0, 600, 1)]); H.anim('cheer'); G.sfx('win'); m.tween(1500, u => { B.h = lerp(3.5, H0, u); B.la = lerp(1, .42, u); B.no = .45 * (1 - u); B.nu = lerp(1.36, .5, u); }).catch(() => {}); await rest(1.9);
    },
  });

  // =====================================================================================================
  // TRÒ 3: nhún lá sen, nụ sen thần kỳ
  const T3 = [-39, 104], LA = [[-36.8, 98.3], [-38.5, 94.1], [-42.3, 99.4], [-47.4, 99.5], [-51.4, 96.4]], N = LA.map(() => ({ y: 0, v: 0 })), SEN = [-45, 95.4];
  const V3 = ['Con chạm để nhún lá sen nhé!', 'Các bạn ếch hát kìa!', 'Suỵt, trốn trong nụ sen!'], E3 = ['Tap to jump, jump, jump!', 'Sing, little frogs!', 'Shh! Hide in the flower!'].map(EN);
  const laSen = (p, r, c = '#4fb457', d = '#7ed274') => { const T = p.T, g = new T.CylinderGeometry(1, .9, 1, 14, 1, false, .28, 5.72).translate(0, .5, 0); p.raw(g, 0, 0, 0, r, .12, r, c, { flat: 1 }); g.dispose(); const h = new T.CircleGeometry(1, 12, .5, 5.5).rotateX(-PI / 2); p.raw(h, 0, .135, 0, r * .78, 1, r * .78, d, { flat: 1 }); h.dispose(); };
  const ech = c => p => { p.ball(0, .36, 0, .46, '#6fcf54', { seg: 10, sy: .8 }); p.ball(0, .32, .16, .36, '#d9f7b8', { seg: 8, sy: .75, sz: .85 }); for (const s of [-1, 1]) { p.ball(s * .22, .72, .16, .17, '#6fcf54', { seg: 7 }); p.ball(s * .22, .75, .28, .09, INK, { seg: 6 }); p.ball(s * .24, .78, .355, .03, WHITE, { seg: 4 }); p.ball(s * .46, .14, .08, .2, '#5bbb45', { seg: 6, sz: 1.5, sy: .6 }); } p.box(0, .44, .4, .32, .05, .06, '#a8434f'); p.cone(0, .82, 0, .22, .42, c, { seg: 7 }); p.ball(0, 1.26, 0, .08, WHITE, { seg: 5 }); };
  C.toy({
    id: 'thac3', block: 'thac', at: T3, icon: '🐸', name: 'Nhún lá sen', kid: 'both', r: 3.4, lines: () => [...V3, ...E3],
    build(p) {
      p.part(0, 0, 0, q => {}, (g, t) => {                              // lò xo của năm lá
        const dt = clamp(t - (g._t || t), 0, .04); g._t = t; N.forEach((n, i) => { n.v += (-n.y * 90 - n.v * 6) * dt; n.y += n.v * dt; });
      });
      LA.forEach(([x, z], i) => p.part(x - T3[0], .12, z - T3[1], q => { laSen(q, 1.45); for (let k = 0; k < 5; k++) { const a = k * 1.257; q.ball(cos(a) * .17, .16, sin(a) * .17, .16, [PINK, SUN, '#8fd0ff', CORAL, '#c9a8ff'][i], { seg: 4, sy: .4 }); } q.ball(0, .22, 0, .1, WHITE, { seg: 4 }); }, (g, t) => { g.position.y = .12 + sin(t * 1.4 + i * 1.3) * .025 + N[i].y; g.scale.set(1 - N[i].y * .2, 1, 1 - N[i].y * .2); g.rotation.set(sin(t * 1.1 + i) * .025, i * 1.1, 0); }));
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E3 : V3, P = C.player, pal = C.pal, rest = waits(m), H = hai(m), X = V.x, Z = V.z, wet = toe(m, 6), talk = i => { const q = m.say(L[i]); q.catch(() => {}); return q; };
      m.clean(() => N.forEach(n => { n.y = n.v = 0; })); const kieu = Math.floor(Math.random() * 3), bay = hat(m, 32, (p, i) => [buom(RAIN[i % 7]), bongBong(RAIN[i % 7]), tim(RAIN[i % 7])][kieu](p));
      m.freeze(true); C.noCar = true; const cam = { x: X - 40.5, z: Z + 99.5, y: 1.8, yaw: 0, dist: 14, pitch: .4 }; m.shot(cam); pal.spot = { x: X - 38.3, z: Z + 102.1 }; await m.walk(X - 39.7, Z + 102.1); P.yaw = PI; const said = talk(0);
      let want = 0; taps(m, () => { want++; }); const tune = pick([[262, 330, 392, 440, 523], [294, 349, 440, 392, 587], [330, 392, 440, 523, 659]]), mu = G.shuffle([CORAL, SUN, '#5fb8f3', '#b48cff', PINK]), ban = [];
      // đứng trên lá: hai bé cạnh nhau, lên xuống theo lá
      const tren = (k, i) => () => ({ x: X + LA[k][0] + (i ? .55 : -.55), y: .14 + .26 + N[k].y, z: Z + LA[k][1] + .1, yaw: yw }); let yw = PI;
      const nhay = async (k, cao) => { const a = k ? LA[k - 1] : T3, b = LA[k]; yw = Math.atan2(b[0] - a[0], b[1] - a[1]); G.sfx('pop'); const p0 = H.hop(0, tren(k, 0), 680, cao); await rest(.1); await Promise.all([p0, H.hop(1, tren(k, 1), 680, cao)]); N[k].v = -5.5 - cao * .6; note(tune[k], .5, 'triangle', .26); note(tune[k] * 2, .3, 'sine', .1); wet(X + b[0] - 1.5, Z + b[1] + .6, .8); wet(X + b[0] + 1.5, Z + b[1] + .6, .8); for (let i = 0; i < 2; i++) bay({ x: X + b[0] + rnd(-1, 1), y: .6, z: Z + b[1], vy: rnd(1.5, 3), vx: rnd(-1, 1), lac: .3, life: 1.6, s: .8 }); };
      // bạn ếch nhô lên ở lá bé vừa rời đi
      const nho = k => { const [x, z] = LA[k], r = m.prop(ech(mu[k]), X + x, -1.4, Z + z, { shadow: false }); r.k = k; r.t = C.now; ban.push(r); wet(X + x, Z + z + .5, .9); note(120, .12, 'square', .05, 190); };
      loop(m, t => ban.forEach(r => { const u = sm((t - r.t) / .5), n = N[r.k], h = r.hat ? abs(sin((t - r.hat) * 6.5 + r.k * .8)) : 0; r.g.position.y = .14 + lerp(-1.3, .25, u) + sin(u * PI) * .9 + n.y + h * .45; r.g.scale.set(1.25 + h * .1, 1.25 - h * .12 + (1 - abs(sin(t * 3 + r.k))) * .06, 1.25 + h * .1); r.g.rotation.y = sin(t * 1.3 + r.k) * .3; }));
      { const e = C.now + 1.4; while (!want && C.now < e) await m.nap(30); want = 0; }
      for (let k = 0; k < 5; k++) { if (k) { const e = C.now + .75; while (!want && C.now < e) await m.nap(20); } const cao = 1.7 + k * .35 + (want ? .7 : 0); want = 0; m.tween(700, u => { cam.x = lerp(cam.x, X + clamp(LA[k][0], -47, -40), u * .25); }).catch(() => {}); const j = nhay(k, cao); if (k) { await rest(.3); nho(k - 1); } await j; if (k === 1) await said; }
      // đồng ca ếch
      H.anim('cheer'); talk(1); ban.forEach(r => { r.hat = C.now; }); for (let i = 0; i < 6; i++) { note(tune[i % 5] / 2, .16, 'square', .06, tune[i % 5] * .62); note(tune[(i * 2) % 5], .25, 'triangle', .16); N[i % 5].v -= 1.6; await rest(.27); }
      H.anim('idle'); cam.dist = 16.5; cam.y = 3.2; cam.x = X - 45; cam.z = Z + 98; cam.pitch = .3;
      // nhảy vào hoa sen lớn, cánh khép lại thành nụ
      const trong = i => () => ({ x: X + SEN[0] + (i ? .5 : -.5), y: 3.1, z: Z + SEN[1], yaw: 0 }), nu = m.prop(p => { for (let i = 0; i < 9; i++) p.part(cos(i * .698) * 1.5, 0, sin(i * .698) * 1.5, q => { q.ball(0, 2.1, 0, 2.1, i % 2 ? '#ff8fbc' : '#ffb0d0', { seg: 9, sx: 1, sz: .28, top: '#fff0f6' }); }, g => { g.rotation.order = 'YXZ'; g.rotation.y = PI / 2 - i * .698; g.rotation.x = lerp(.95, -.34, st.kin); g.scale.set(.62, lerp(.8, 1.12, st.kin), .7); }); p.ball(0, 0, 0, 1.5, '#ff8fbc', { seg: 10, sy: .5 }); }, X + SEN[0], 1.7, Z + SEN[1], { shadow: false }), st = { kin: 0, lac: 0 }; nu.g.scale.setScalar(.01);
      nho(4); const j0 = H.hop(0, trong(0), 850, 3.4); G.sfx('pop'); await rest(.14); G.sfx('pop'); m.tween(500, u => { nu.g.scale.setScalar(Math.max(.01, u)); }).catch(() => {}); await Promise.all([j0, H.hop(1, trong(1), 850, 3.4)]); noise(.5, 700, .08);
      loop(m, t => { nu.g.rotation.z = sin(t * 17) * .05 * st.lac; nu.g.rotation.y = sin(t * 6) * .08 * st.lac; }); await m.tween(700, u => { st.kin = u; }); C.hero.a.root.visible = C.pal.a.root.visible = false; m.clean(() => { C.hero.a.root.visible = C.pal.a.root.visible = true; });
      const s2 = talk(2); await rest(.5); for (let i = 0; i < 3; i++) { note(196 + i * 60, .3, 'sine', .25, 260 + i * 80); await m.tween(420, u => { st.lac = (i + 1) * .9 * sin(u * PI); nu.g.scale.setScalar(1 + sin(u * PI) * .07 * (i + 1)); }); } await s2;
      // bụp! bay vút lên, dù lá sen, đáp xuống lối ván
      C.hero.a.root.visible = C.pal.a.root.visible = true; H.anim('hold'); G.sfx('win'); noise(.5, 1400, .16); note(262, .8, 'triangle', .25, 1047); m.tween(260, u => { st.kin = 1 - u * 1.25; }).catch(() => {}); for (let i = 0; i < 32; i++) { const a = i * 2.4; bay({ cho: i * .015, x: X + SEN[0], y: 4, z: Z + SEN[1] + .6, vx: cos(a) * rnd(1.5, 5.5), vz: sin(a) * rnd(.5, 3) + .6, vy: rnd(4, 9), roi: kieu ? 5 : 3.4, lac: .5, life: rnd(2.4, 3.8), s: rnd(1, 1.7) }); }
      cam.y = 6.2; cam.dist = 19; cam.pitch = .2; cam.z = Z + 100; const D = [[-46.2, 104.2], [-43.6, 104.2]], bayLen = { u: 0 }, du = [0, 1].map(i => m.prop(p => { laSen(p, 1.35, i ? '#46a95c' : '#4fb457', i ? '#ffd0e2' : '#a8e88d'); p.cyl(0, -1.2, 0, .05, 1.25, '#3f9f4c', { seg: 5 }); }, 0, -9, 0, { shadow: false }));
      const kid = i => () => { const u = bayLen.u, a = clamp(u / .3, 0, 1), b = clamp((u - .3) / .7, 0, 1), up = 1 - (1 - a) * (1 - a), s = i ? 1 : -1; return { x: X + lerp(SEN[0] + s * .5, D[i][0], b) + sin(b * PI * 3 + i * 2) * .7 * (1 - b) + s * a * .8 * (1 - b), y: b > 0 ? lerp(10.2, .14, b * b * .35 + b * .65) : lerp(3.1, 10.2, up), z: Z + lerp(SEN[1], D[i][1], b), yaw: sin(b * 5 + i) * .4 * (1 - b) }; };
      H.ghe.forEach((g, i) => { g.to = kid(i); g.u = 1; }); const TOP = 2.55; loop(m, () => du.forEach((r, i) => { const u = bayLen.u, k = sm((u - .22) / .12) * (1 - sm((u - .99) / .01)), o = H.A[i].root.position; r.g.visible = k > .02; r.g.position.set(o.x, o.y + TOP, o.z); r.g.scale.setScalar(Math.max(.01, k)); r.g.rotation.set(sin(C.now * 2 + i) * .12, C.now * .7, sin(C.now * 1.7 + i) * .12); }));
      ban.forEach(r => { r.hat = C.now; }); { const t0 = C.now, D1 = 4.9; let ve = 0; while (bayLen.u < 1) { bayLen.u = Math.min(1, (C.now - t0) / D1); const u = bayLen.u; if (u > .3) { cam.y = lerp(6.2, 2.4, sm((u - .3) / .7)); cam.dist = lerp(19, 14.5, sm((u - .3) / .7)); cam.pitch = lerp(.2, .36, sm((u - .3) / .7)); cam.z = Z + lerp(100, 102, u); } if (!ve && u > .55) { ve = 1; m.tween(900, q => { nu.g.scale.setScalar(Math.max(.01, 1 - q)); }).catch(() => {}); } await m.nap(16); } }
      [[P, 0], [pal, 1]].forEach(([w, i]) => { w.x = X + D[i][0]; w.z = Z + D[i][1]; w.yaw = 0; }); pal.spot = { x: pal.x, z: pal.z }; H.ghe[0] = H.ghe[1] = null; G.sfx('pop'); H.anim('cheer'); G.sfx('star'); await rest(1.7); H.anim('idle');
    },
  });
})();


// ===== Trò ở vùng Thảo Nguyên =====
// thaonguyen1: bay khinh khí cầu lên thăm bác hươu khổng lồ (được liếm má, bị hắt xì thổi bay) hoặc cây bao báp (đàn khỉ nhảy lên đu dây).
// thaonguyen2: nhún trên trống gọi thú. Chạm màn hình là gõ thêm. Thú kéo tới nhảy, voi con nhảy lên trống to: BÙM, cả bọn bay lên trời.
// thaonguyen3: nhảy qua hồ trên lưng hà mã, cột nước nâng lên tận vòi voi, trượt cầu vồng về bờ.
(function () {
  const G = window.G, C = G.CITY, W = C.W, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs, max = Math.max, min = Math.min, Y0 = .14, INK = '#2b2140', TR = '#fffaf0';
  const clamp = (v, a, b) => max(a, min(b, v)), pick = a => a[Math.floor(Math.random() * a.length)], ease = u => (u = clamp(u, 0, 1)) * u * (3 - 2 * u);
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const NOT = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  const geo = {}, cau = (p, x, y, z, r, c, a = 7, b = 5, o = {}) => p.raw(geo[a + '_' + b] || (geo[a + '_' + b] = new p.T.SphereGeometry(1, a, b)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const tim = p => { p.box(0, -.16, 0, .46, .46, .16, '#ff5d8f', { rz: PI / 4 }); for (const s of [-1, 1]) cau(p, s * .17, .19, 0, .235, '#ff5d8f', 8, 5, { sz: .4 }); };
  // một mảnh đất của vùng và phần cử động gần điểm (x, z) nhất trong mảnh đó
  const phan = (i, j, x, z) => { const v = C.VUNG.thaonguyen, t = v.tiles.find(t => t.i === i && t.j === j && t.g); return (t && t.parts.filter(a => hyp(a.x - x, a.z - z) < 1.5)[0]) || null; };

  // ---------- sân khấu chung: hai bé được đặt ở đâu tuỳ ý, tự trả về chỗ trống khi xong hoặc khi thoát giữa chừng
  function san(m, L, ve) {
    const P = C.player, pal = C.pal, S = { dead: false, fs: [], L }, O = v => ({ o: v ? pal : P, a: v ? C.pal.a : C.hero.a, on: false, x: 0, y: 0, z: 0, yaw: 0, tilt: 0, roll: 0, off: null }), K = (S.K = [O(0), O(1)]);
    S.tw = (ms, f) => m.tween(ms, u => { if (!S.dead) f(u); }); S.wait = ms => S.tw(ms, () => {}); S.talk = i => { const q = m.say(L[i]); q.catch(() => {}); return q; };
    S.anim = (i, a) => { if (i !== 1) P.anim = a || 'idle'; if (i !== 0) pal.anim = a || null; };
    S.bat = () => { for (const k of K) { k.x = k.o.x; k.z = k.o.z; k.y = Y0; k.yaw = k.o.yaw; k.on = true; } };                                   // từ đây trò tự giữ hai bé
    // nhảy tới một chỗ: to là [x, y, z] hoặc hàm trả về chỗ đang di động
    S.nhay = async (k, to, ms = 480, h = 1.1, yaw) => { const f = typeof to === 'function' ? to : () => to, a = [k.x, k.y, k.z], y0 = k.yaw, q = f(), w = yaw == null ? Math.atan2(q[0] - a[0], q[2] - a[2]) : yaw; k.off = null; note(420, .12, 'sine', .07, 760); await S.tw(ms, u => { const b = f(); k.x = a[0] + (b[0] - a[0]) * u; k.y = a[1] + (b[1] - a[1]) * u + sin(u * PI) * h; k.z = a[2] + (b[2] - a[2]) * u; k.yaw = turn(y0, w, min(1, u * 2)); }); };
    // hạt bay: nước, tim, giấy màu
    const N = 90, T = window.THREE, p = new C.Paint(); cau(p, 0, 0, 0, 1, '#ffffff', 5, 4, { flat: 1 }); const im = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), N), hat = [], M = new T.Matrix4(), col = new T.Color(); im.frustumCulled = false; im.count = 0; C.scene.add(im);
    S.hat = (x, y, z, n, o = {}) => { for (let i = 0; i < n && hat.length < N; i++) { const a = Math.random() * 2 * PI, v = (o.v || 2.5) * (.4 + Math.random() * .7); hat.push({ x: x + cos(a) * (o.r || .2), y, z: z + sin(a) * (o.r || .2), vx: cos(a) * v + (o.vx || 0), vy: (o.up || 5) * (.6 + Math.random() * .6), vz: sin(a) * v + (o.vz || 0), t: 0, d: (o.d || 1) * (.7 + Math.random() * .5), s: (o.s || .16) * (.7 + Math.random() * .7), g: o.g == null ? 12 : o.g, c: pick(o.c || ['#8fdcff', '#d8f6ff', '#5cc4f2']) }); } };
    const tick = (t, dt) => {
      if (S.dead) return; for (const f of S.fs) f(t, dt);
      for (const k of K) if (k.on) { const o = k.o; if (k.off) k.off(k, t); o.x = k.x; o.z = k.z; o.v = 0; o.yaw = k.yaw; if (o === pal) pal.spot = { x: k.x, z: k.z }; k.a.root.position.set(k.x, k.y, k.z); k.a.root.rotation.set(k.tilt, k.yaw, k.roll, 'YXZ'); }
      let n = 0; for (let i = hat.length; i--;) { const h = hat[i]; h.t += dt; if (h.t > h.d) { hat.splice(i, 1); continue; } h.vy -= h.g * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; const s = h.s * min(1, (h.d - h.t) / h.d * 2.5); M.makeScale(s, s, s); M.setPosition(h.x, max(.16, h.y), h.z); im.setMatrixAt(n, M); im.setColorAt(n++, col.set(h.c)); }
      im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    };
    W.ticks.add(tick); C.noCar = true; m.freeze(true);
    S.cham = f => { const g = e => { if (!S.dead && !(e.target.closest && e.target.closest('button'))) f(); }; C.el.addEventListener('pointerdown', g); const off = () => C.el.removeEventListener('pointerdown', g); m.clean(off); return off; };
    m.clean(() => { S.dead = true; W.ticks.delete(tick); C.scene.remove(im); im.geometry.dispose(); im.dispose(); for (const k of K) if (k.on) { const b = ve[k.o === pal ? 1 : 0]; if (hyp(k.x - b[0], k.z - b[1]) > .4 || k.y > .5) { k.o.x = b[0]; k.o.z = b[1]; } k.a.root.rotation.set(0, k.yaw, 0, 'XYZ'); k.o.v = 0; } P.anim = 'idle'; pal.anim = null; });
    S.toi = async (a, b, yaw) => { pal.spot = { x: b[0], z: b[1] }; await m.walk(a[0], a[1]); const t0 = C.now; await m.guard(new Promise(r => { const k = t => { if (S.dead || t - t0 > 2.5 || hyp(pal.x - b[0], pal.z - b[1]) < .4) { W.ticks.delete(k); r(); } }; W.ticks.add(k); })); S.bat(); const y = K.map(k => k.yaw); await S.tw(260, u => K.forEach((k, i) => { k.yaw = turn(y[i], yaw, u); })); };
    return S;
  }

  // ---------- thú con, mặt hướng +z, chân ở y = 0
  const mat = (p, x, y, z, r = .07) => { for (const s of [-1, 1]) { cau(p, s * x, y, z, r, INK, 5, 4); cau(p, s * x + r * .3, y + r * .45, z + r * .75, r * .38, '#ffffff', 3, 2); } };
  const chan = (p, x, z, h, r, c, d) => { for (const s of [-1, 1]) for (const k of [-1, 1]) { p.cyl(s * x, 0, k * z, r, h, c, { seg: 6, open: 1 }); p.cyl(s * x, 0, k * z, r * 1.12, .12, d || c, { seg: 6 }); } };
  const THU = {
    ngua: p => { const a = '#fffaf0', b = '#40364f'; chan(p, .24, .38, .6, .11, a, b); cau(p, 0, .9, 0, .42, a, 9, 6, { sz: 1.5 }); for (const z of [-.42, -.16, .12, .38]) p.ring(0, .9, z, .43 * Math.sqrt(1 - (z / .66) ** 2), .045, b, { seg: 10 }); p.cyl(0, 1, .42, .23, .7, a, { r2: .2, rx: .5, seg: 7, open: 1 }); cau(p, 0, 1.75, .85, .34, a, 8, 6); cau(p, 0, 1.6, 1.15, .23, '#5a4d6a', 7, 5, { sz: 1.2 }); mat(p, .2, 1.84, 1.08); for (const s of [-1, 1]) p.cone(s * .22, 1.98, .75, .11, .38, a, { seg: 5, rz: -s * .3 }); for (let i = 0; i < 5; i++) p.box(0, 1.15 + i * .2, .22 + i * .1, .1, .22, .22, i % 2 ? a : b); cau(p, 0, .85, -.72, .1, b, 5, 3, { sy: 2.4 }); },
    huou: p => { const a = '#f7d383', b = '#bb7136'; chan(p, .22, .34, .75, .1, a, '#6b4a3a'); cau(p, 0, 1.05, 0, .42, a, 9, 6, { sz: 1.35 }); p.cyl(0, 1.15, .32, .2, 1.35, a, { r2: .15, rx: .22, seg: 7, open: 1 }); cau(p, 0, 2.6, .72, .3, a, 8, 6); cau(p, 0, 2.48, 1.0, .2, '#fff0c9', 7, 5, { sz: 1.25 }); mat(p, .18, 2.68, .93); for (const s of [-1, 1]) { p.cyl(s * .12, 2.82, .66, .04, .24, a, { seg: 4 }); cau(p, s * .12, 3.1, .66, .08, '#8c4e25', 5, 4); cau(p, s * .34, 2.66, .62, .14, a, 5, 4, { sy: .5 }); for (const [y, z, r] of [[1.15, -.3, .13], [1.0, .1, .14], [1.25, .3, .11], [1.6, .42, .09], [2.05, .52, .08]]) cau(p, s * (y > 1.5 ? .12 : .34), y, z, r, b, 5, 3, { sx: .6 }); } },
    lon: p => { const a = '#c08a68'; chan(p, .24, .34, .36, .1, a, '#5b4038'); cau(p, 0, .72, -.05, .45, a, 9, 6, { sz: 1.35, sy: .9 }); cau(p, 0, .95, .58, .38, a, 8, 6); p.cyl(0, .82, .86, .2, .2, '#e2ab8c', { rx: PI / 2, seg: 8 }); mat(p, .19, 1.08, .87); for (const s of [-1, 1]) { cau(p, s * .08, .84, 1.06, .04, '#7a4a3c', 4, 3); p.cone(s * .3, 1.2, .5, .13, .34, a, { seg: 4, rz: -s * .5 }); p.cone(s * .26, .74, .95, .06, .3, TR, { seg: 5, rz: -s * .7 }); } for (let i = 0; i < 5; i++) p.cone(0, 1.2 - i * .02, .4 - i * .22, .1, .32, '#7a4a30', { seg: 4 }); p.cyl(0, .85, -.6, .035, .55, a, { seg: 4 }); cau(p, 0, 1.42, -.6, .1, '#7a4a30', 5, 3); },
    sutu: p => { const a = '#eebb62', b = '#c4682f'; chan(p, .22, .3, .34, .12, a); cau(p, 0, .65, -.05, .4, a, 9, 6, { sz: 1.3 }); for (let i = 0; i < 9; i++) cau(p, cos(i * .698) * .42, 1.2 + sin(i * .698) * .42, .4, .24, i % 2 ? b : '#dd8440', 5, 4); cau(p, 0, 1.2, .55, .42, a, 9, 6); for (const s of [-1, 1]) { cau(p, s * .12, 1.05, .92, .15, TR, 6, 4); cau(p, s * .32, 1.55, .5, .13, a, 5, 4); } cau(p, 0, 1.15, 1.02, .07, '#8c4e25', 5, 3); mat(p, .17, 1.28, .9); p.cyl(0, .7, -.5, .05, .7, a, { seg: 5, rx: -.6 }); cau(p, 0, 1.3, -.92, .14, b, 5, 4); },
    hac: p => { const a = '#ff94b0'; for (const s of [-1, 1]) { p.cyl(s * .13, 0, 0, .045, 1.1, '#f07a90', { seg: 4, open: 1 }); p.box(s * .13, 0, .08, .16, .05, .28, '#f07a90'); } cau(p, 0, 1.35, 0, .4, a, 9, 6, { sz: 1.3 }); for (const s of [-1, 1]) cau(p, s * .34, 1.4, -.05, .3, '#ff7a9c', 6, 4, { sx: .4, sz: 1.4 }); p.cone(0, 1.4, -.4, .2, .5, '#ff7a9c', { seg: 5, rx: -1.3 }); p.cyl(0, 1.45, .36, .11, .85, a, { rx: .15, r2: .09, seg: 6, open: 1 }); cau(p, 0, 2.38, .52, .22, a, 7, 5); p.cone(0, 2.33, .68, .11, .36, INK, { seg: 5, rx: PI / 2 + .5 }); mat(p, .13, 2.44, .66, .05); },
    chon: p => { const a = '#dcae78'; cau(p, 0, .55, 0, .3, a, 8, 6, { sy: 1.75 }); cau(p, 0, .55, .12, .23, '#f8e6c4', 7, 5, { sy: 1.9 }); cau(p, 0, 1.25, .05, .31, a, 8, 6); cau(p, 0, 1.15, .31, .15, '#f8e6c4', 6, 4, { sz: 1.3 }); cau(p, 0, 1.2, .49, .055, INK, 4, 3); for (const s of [-1, 1]) { cau(p, s * .14, 1.32, .27, .1, '#6b4632', 5, 4); cau(p, s * .14, 1.33, .355, .045, INK, 4, 3); cau(p, s * .28, 1.42, 0, .1, '#6b4632', 5, 3); p.cyl(s * .26, .72, .12, .065, .36, a, { seg: 5, rz: s * 2.4 }); cau(p, s * .14, .06, .12, .13, a, 5, 3, { sy: .5, sz: 1.5 }); } p.cyl(0, .1, -.25, .07, .6, a, { seg: 5, rx: -1.2 }); },
    khi: (p, o = 0) => { const a = '#a06a40', b = '#f6d4a8'; cau(p, 0, .5, 0, .3, a, 8, 6, { sy: 1.2 }); cau(p, 0, .48, .14, .2, b, 6, 4, { sy: 1.2 }); cau(p, 0, 1.08, .03, .34, a, 8, 6); cau(p, 0, 1.02, .2, .23, b, 7, 5, { sy: .85 }); mat(p, .1, 1.12, .37, .05); for (const s of [-1, 1]) { cau(p, s * .36, 1.1, 0, .13, b, 5, 4, { sz: .5 }); p.cyl(s * .28, .75, 0, .075, .62, a, { seg: 5, rz: o ? -s * .15 : -s * 2.3 }); p.cyl(s * .13, 0, .05, .085, .32, a, { seg: 5 }); } p.cyl(0, .3, -.25, .045, .6, a, { seg: 4, rx: -.9 }); p.box(0, .92, .39, .13, .03, .03, '#a8434f'); },
    voi: p => { const a = '#93a6c4', b = '#ffb3c4'; for (const s of [-1, 1]) for (const k of [-1, 1]) p.cyl(s * .36, 0, k * .42, .24, .65, a, { seg: 8, open: 1 }).cyl(s * .36, 0, k * .42, .27, .12, TR, { seg: 8 }); cau(p, 0, 1.15, -.05, .78, a, 11, 8, { sz: 1.15 }); cau(p, 0, 1.85, .7, .62, a, 11, 8, { flat: 0 }); for (const s of [-1, 1]) { cau(p, s * .72, 1.95, .5, .52, a, 9, 6, { sx: .22, ry: -s * .5 }); cau(p, s * .75, 1.93, .57, .38, b, 8, 5, { sx: .18, ry: -s * .5 }); cau(p, s * .4, 1.68, 1.16, .12, b, 6, 4); } for (const [y, z, r] of [[1.65, 1.28, .22], [1.5, 1.5, .19], [1.5, 1.74, .17], [1.65, 1.94, .15], [1.86, 2.0, .15]]) cau(p, 0, y, z, r, a, 7, 5); mat(p, .24, 2.0, 1.22, .085); p.cone(0, 2.35, .6, .34, .62, '#ff5d7a', { seg: 9 }); cau(p, 0, 3, .6, .13, '#ffd23f', 6, 4); for (let i = 0; i < 4; i++) cau(p, cos(i * 1.57) * .24, 2.52, .6 + sin(i * 1.57) * .24, .07, '#ffd23f', 4, 3); },
  };

  // ================================================================ 1. khinh khí cầu
  const V1 = ['Vào giỏ nào, khinh khí cầu cất cánh đây!', 'Bác hươu hắt xì to quá! Mình bay vèo vèo!', 'Bầy khỉ nhảy lên đi nhờ kìa!'], E1 = [EN('Up, up, up we go!'), EN('Achoo! Bless you, giraffe!'), EN('Hello, funny monkeys!')];
  let lan1 = Math.random() < .5 ? 0 : 1;
  C.toy({
    id: 'thaonguyen1', block: 'thaonguyen', at: [6.9, 55.8], icon: '🎈', name: 'Bay khinh khí cầu', kid: 'both', r: 3.8, lines: () => [...V1, ...E1],
    async run(m) {
      const v = C.VUNG.thaonguyen, X = v.x, Z = v.z, BX = X + 13, BZ = Z + 55, L = G.KID === 'bean' ? E1 : V1, S = san(m, L, [[X + 7.3, Z + 55.2], [X + 6.5, Z + 57]]), K = S.K, bay = phan(1, 2, 13, 55); if (!bay) return;
      const den = lan1++ % 2, b = { x: BX, y: .15, z: BZ, ry: 0, rz: 0, rx: 0 }, cam = { x: BX, z: BZ, y: 4, yaw: 0, dist: 24, pitch: .2 }, goc = bay.tick; let theo = false, lua = 0, camY = 3;
      // giành quyền cử động quả cầu, trả lại nguyên vẹn khi xong
      const thu = [[bay, goc]]; bay.tick = () => {}; m.clean(() => { for (const [a, f] of thu) a.tick = f; bay.g.position.set(bay.x, bay.y, bay.z); bay.g.rotation.set(0, 0, 0); if (fl) { bay.g.remove(fl); fl.traverse(o => o.geometry && o.geometry.dispose()); } });
      let fl = null; { const p = new C.Paint(); p.cone(0, 0, 0, .42, 1.7, '#ff8a2b', { seg: 7, top: '#fff2a0', flat: 1 }); fl = p.mesh(); fl.position.set(0, 4.6, 0); fl.scale.setScalar(.01); bay.g.add(fl); }
      const phun = s => { lua = s; noise(s * .8, 420, .09); };
      S.fs.push((t, dt) => { lua = max(0, lua - dt); const s = min(1, lua * 3); fl.scale.set(max(.01, s * (.9 + sin(t * 40) * .12)), max(.01, s * (1 + sin(t * 31) * .2)), max(.01, s)); bay.g.position.set(b.x - X, b.y + sin(t * 1.1) * .1, b.z - Z); bay.g.rotation.set(b.rx + sin(t * .9) * .012, b.ry, b.rz + sin(t * .7) * .016); if (theo) { camY += (b.y + 3.6 - camY) * min(1, dt * 4); cam.x = b.x; cam.z = b.z; cam.y = camY; } });
      const giua = (dx, dz, dy = 1.02) => () => { const c = cos(b.ry), s = sin(b.ry); return [b.x + dx * c + dz * s, b.y + .13 + dy, b.z - dx * s + dz * c]; }, ngoi = (k, dx, dz) => { const f = giua(dx, dz); k.off = (q, t) => { const a = f(); q.x = a[0]; q.y = a[1] + sin(t * 1.1) * .1; q.z = a[2]; }; };

      // 1. lên bậc, vào giỏ
      m.shot(cam); cam.x = X + 10.5; const s0 = S.talk(0); await S.toi([X + 7.5, Z + 55.6], [X + 6.7, Z + 56.9], PI / 2);
      const len = async (k, dx) => { await S.nhay(k, [X + 9.2, .75, Z + 55.6], 360, .7); await S.nhay(k, [X + 10.15, 1.4, Z + 55.6], 330, .6); await S.nhay(k, giua(dx, .35), 520, 1.5, 0); ngoi(k, dx, .35); G.sfx('pop'); };
      await m.guard(Promise.all([len(K[0], -.55), (async () => { await S.wait(520); await len(K[1], .55); })(), s0])); S.anim(2, 'wave');

      // 2. cất cánh, bay tới nơi
      theo = true; phun(1.6); G.sfx('star'); const D = den ? { x: X + 39.6, y: 10.5, z: Z + 22.6, yaw: .5 } : { x: X - 43.6, y: 16.6, z: Z + 54.4, yaw: .25 };
      S.tw(2600, u => { cam.dist = 24 - 7.5 * u; cam.pitch = .2 + .06 * u; }).catch(() => {}); await S.tw(2600, u => { b.y = .15 + 7 * u; b.rz = sin(u * PI) * .05; }); S.anim(2, 'cheer'); phun(1.2);
      const chim = m.prop(p => { for (const [x, z] of [[0, 0], [-1, -.9], [1, -.9], [-2, -1.8], [2, -1.8]]) p.at(x, 0, z, 0, q => { cau(q, 0, 0, 0, .22, TR, 6, 4, { sz: 1.9 }); q.cone(0, 0, .4, .08, .3, '#ff9f43', { seg: 4, rx: PI / 2 }); for (const s of [-1, 1]) q.box(s * .5, .06, 0, .85, .05, .34, '#ffd9e6', { rz: s * .25 }); }); }, b.x, 30, b.z, { shadow: false });
      const A = { x: b.x, y: b.y, z: b.z }, dai = hyp(D.x - A.x, D.z - A.z), nx = -(D.z - A.z) / dai, nz = (D.x - A.x) / dai, lech = pick([-1, 1]) * 5;
      const di = (F, E, l) => u => { b.x = F.x + (E.x - F.x) * u + nx * sin(u * PI) * l; b.z = F.z + (E.z - F.z) * u + nz * sin(u * PI) * l; b.y = F.y + (E.y - F.y) * u + sin(u * PI) * 2.5; };
      { const f = di(A, D, lech); S.tw(5600, u => { cam.yaw = (den ? -.5 : .5) * sin(u * PI) + D.yaw * u; cam.dist = 16.5 - 2.5 * u; const a = u * 9; chim.g.position.set(b.x - 7 + u * 15, b.y + 1.6 + sin(a) * .5, b.z + 4.5 - u * 7); chim.g.rotation.y = 1.9; chim.g.rotation.z = sin(a * 2) * .16; }).then(() => chim.remove()).catch(() => {}); await S.wait(700); S.anim(2, 'wave'); await S.tw(5000, f); }
      S.anim(2, null); const quay = K.map(k => k.yaw);

      if (!den) {
        // 3a. bác hươu: cho ăn lá, được thơm má, rồi hắt xì
        const h = phan(0, 2, -55 + 0, 44) || C.VUNG.thaonguyen.tiles.find(t => t.i === 0 && t.j === 2).parts[0], ry = .85, T = window.THREE, q1 = new T.Quaternion(), q2 = new T.Quaternion(), ax = new T.Vector3(cos(ry), 0, -sin(ry)), ay = new T.Vector3(0, 1, 0), g0 = h.tick; let cui = 0, lac = 0, on = 0;
        thu.push([h, g0]); h.tick = (g, t) => { q1.setFromAxisAngle(ax, (.03 + sin(t * .55) * .07) * (1 - on) + cui); q2.setFromAxisAngle(ay, sin(t * .33) * .1 * (1 - on) + lac); g.quaternion.copy(q2.multiply(q1)); };
        const huong = Math.atan2(X - 47.6 - b.x, Z + 50.4 - b.z); S.tw(700, u => { on = u; K.forEach((k, i) => { k.yaw = turn(quay[i], huong + (i ? .25 : -.25), u); }); }).catch(() => {});
        const la = m.prop(p => { p.cyl(0, -.5, 0, .05, .9, '#8a5a34', { seg: 5 }); for (let i = 0; i < 7; i++) cau(p, cos(i * 2.4) * .3, .3 + (i % 3) * .22, sin(i * 2.4) * .3, .3, i % 2 ? '#8fb048' : '#b8d15e', 6, 4, { sy: .6 }); }, b.x, 0, b.z, { shadow: false }); G.sfx('pop'); let an = 0, day = 0;
        const dat = () => { const a = giua(0, 0)(), r = .9 + day * 1.5; la.g.position.set(a[0] + sin(huong) * r, a[1] + 2.4 + day * .2, a[2] + cos(huong) * r); la.g.scale.setScalar(max(.01, 1 - an)); }; S.fs.push(dat); await S.tw(800, u => { day = u; cui = .1 * u; });
        await S.tw(700, u => { cui = .1 + .11 * u; }); for (let i = 0; i < 4; i++) { note(170 + i * 12, .07, 'square', .06, 120); await S.tw(260, u => { cui = .21 - sin(u * PI) * .035; an = (i + u) / 4; }); }
        await S.tw(420, u => { cui = .21 - .08 * u; }); await S.tw(380, u => { cui = .13 + .13 * u; }); note(700, .25, 'sine', .1, 1500); S.anim(2, 'cheer'); { const a = giua(0, 0)(); S.hat(a[0], a[1] + 2, a[2], 16, { c: ['#ff5d8f', '#ffb3cf', '#ff7aa2'], g: -1.5, up: 1.5, d: 1.6, v: 2, s: .2 }); } G.sfx('win'); await S.tw(600, u => { cui = .26 - .14 * u; K.forEach((k, i) => { k.roll = sin(u * PI) * (i ? -.3 : .3); }); });
        await S.wait(500); S.anim(2, null); note(300, .5, 'sine', .08, 620); await S.tw(900, u => { cui = .12 - .26 * u; lac = sin(u * 20) * .02; }); noise(.45, 900, .22); note(900, .3, 'sawtooth', .07, 160); cui = .22; const s1 = S.talk(1);
        { const a = giua(0, 0)(); S.hat(a[0] + sin(huong) * 3, a[1] + 1.5, a[2] + cos(huong) * 3, 40, { c: ['#ffffff', '#e6f7ff', '#b8d15e'], g: 2, up: 1, d: 1.1, v: 3, vx: -sin(huong) * 9, vz: -cos(huong) * 9 }); } S.anim(2, 'cheer');
        const F = { x: b.x, y: b.y, z: b.z }, E = { x: X - 17, y: 13, z: Z + 58 }; S.tw(2600, u => { cui = .22 * (1 - u); on = 1 - u; cam.yaw = D.yaw * (1 - u); cam.dist = 14 + 3 * u; }).catch(() => {}); await S.tw(2600, u => { const w = 1 - (1 - u) ** 2; b.x = F.x + (E.x - F.x) * w; b.y = F.y + (E.y - F.y) * w; b.z = F.z + (E.z - F.z) * w; b.ry = w * 4 * PI; b.rz = sin(u * PI) * -.16; K.forEach((k, i) => { k.yaw = turn(huong, 0, u) + b.ry; }); }); b.ry = 0; K.forEach(k => { k.yaw = 0; });
        await m.guard(s1);
      } else {
        // 3b. bầy khỉ từ cây bao báp nhảy lên đi nhờ
        const cx = X + 48, cz = Z + 13.5, KH = []; await S.tw(400, u => { K.forEach((k, i) => { k.yaw = turn(quay[i], Math.atan2(cx - b.x, cz - b.z), u); }); }); const s2 = S.talk(2), cho = [[-1.05, 1.05, 2.45], [1.05, -1.05, 2.45], [1.05, 1.05, 2.45], [0, 1.5, -.95]];
        S.anim(2, 'wave'); for (let i = 0; i < 4; i++) { const r = m.prop(p => THU.khi(p, i === 3), cx, 0, cz, { shadow: false }), a = [cx - 5.4 + i * .9, 12.4 - i * .5, cz + 3 + i * .8], k = { r, x: a[0], y: a[1], z: a[2], u: 0, yaw: -1, i }; r.g.scale.setScalar(.95); KH.push(k); }
        S.fs.push(t => { for (const k of KH) { const c = cho[k.i], q = giua(c[0], c[1], c[2])(), h = k.u > 0 && k.u < 1 ? sin(k.u * PI) * 2.2 : 0, n = k.u >= 1 && k.i < 3 ? abs(sin(t * 7 + k.i)) * .18 : 0; k.r.g.position.set(k.x + (q[0] - k.x) * k.u, k.y + (q[1] - k.y) * k.u + h + n, k.z + (q[2] - k.z) * k.u); k.r.g.rotation.set(0, k.u > 0 && k.u < 1 ? k.u * 2 * PI : sin(t * 2 + k.i) * .4 + b.ry, k.i === 3 && k.u >= 1 ? sin(t * 2.6) * .35 : 0); } });
        for (const k of KH) { note(900 + k.i * 160, .09, 'square', .05, 1500); await S.tw(620, u => { k.u = u; if (u > .8) b.rz = sin((u - .8) * 5 * PI) * (k.i % 2 ? -.07 : .07); }); k.u = 1; G.sfx('pop'); if (k.i === 1) S.anim(2, 'cheer'); }
        const chuoi = m.prop(p => { for (let i = 0; i < 4; i++) p.cyl((i - 1.5) * .13, 0, 0, .08, .5, '#ffd23f', { seg: 5, rz: (i - 1.5) * .3 }); }, b.x, 0, b.z, { shadow: false }); S.fs.push(t => { const a = giua(0, .7, 4)(); chuoi.g.position.set(a[0], a[1] + abs(sin(t * 5)) * .5, a[2]); chuoi.g.rotation.y = t * 3; });
        { const a = giua(0, 0)(); S.hat(a[0], a[1] + 2.5, a[2], 30, { c: ['#ffd23f', '#ff7aa2', '#7ed957', '#7cc8f7'], up: 5, v: 4, d: 1.5 }); } G.sfx('win'); await S.tw(2300, u => { b.ry = u * 2 * PI; b.rz = sin(u * 6 * PI) * .06; K.forEach(k => { k.yaw = turn(-1.4, 0, u) + b.ry; }); }); b.ry = 0; K.forEach(k => { k.yaw = 0; }); await m.guard(s2); S.fs.push(() => {}); m.clean(() => {}); S.khi = KH;
      }

      // 4. bay về bãi, đáp nhẹ xuống, bước ra
      S.anim(2, 'wave'); { const F = { x: b.x, y: b.y, z: b.z }, d2 = hyp(BX - F.x, BZ - F.z); S.tw(3600, u => { cam.yaw = cam.yaw * (1 - u); cam.dist = 17 + 6 * u; }).catch(() => {}); phun(1); await S.tw(max(3200, d2 * 75), u => { b.x = F.x + (BX - F.x) * u; b.z = F.z + (BZ - F.z) * u; b.y = F.y + (4.5 - F.y) * u; }); }
      await S.tw(1700, u => { b.y = 4.5 - 4.35 * u; }); noise(.3, 200, .15); S.hat(BX, .3, BZ, 24, { c: ['#f2dfae', '#e3c081'], r: 1.8, up: 2, v: 4, d: .8, s: .24 }); await S.tw(420, u => { b.y = .15 + sin(u * PI) * .35; });
      if (S.khi) for (const k of S.khi) { k.x = X + 17 + k.i * 1.3; k.y = -.9; k.z = Z + 62 + (k.i % 2) * 1.2; S.tw(600, u => { k.u = 1 - u; if (u >= 1) k.u = 0; }).catch(() => {}); }
      S.anim(2, null); const xuong = async (k, q) => { await S.nhay(k, [X + 10.15, 1.4, Z + 55.6], 480, 1.5); await S.nhay(k, [X + 9.2, .75, Z + 55.6], 300, .5); await S.nhay(k, [q[0], Y0, q[1]], 380, .6); G.sfx('pop'); }; await m.guard(Promise.all([xuong(K[0], [X + 7.3, Z + 55.2]), (async () => { await S.wait(560); await xuong(K[1], [X + 6.5, Z + 57]); })()]));
      theo = false; cam.x = X + 9; cam.y = 3; cam.dist = 17; const y = K.map(k => k.yaw); await S.tw(250, u => K.forEach((k, i) => { k.yaw = turn(y[i], .3, u); })); S.anim(2, 'cheer'); G.sfx('star'); await S.wait(1300); S.anim(2, null);
    },
  });

  // ================================================================ 2. trống gọi thú
  const V2 = ['Nhảy lên trống nào! Chạm tay để gõ thật nhiều!', 'Các bạn thú nghe tiếng trống, chạy tới nhảy rồi!', 'Voi con nhảy lên trống to! Bùm! Bay lên nào!'], E2 = [EN('Jump on the drums! Tap, tap!'), EN('The animals want to dance!'), EN('Baby elephant! Boom! We fly!')];
  C.toy({
    id: 'thaonguyen2', block: 'thaonguyen', at: [26, 16.8], icon: '🥁', name: 'Nhún trống gọi thú', kid: 'both', r: 3.8, lines: () => [...V2, ...E2],
    async run(m) {
      const v = C.VUNG.thaonguyen, X = v.x + 26, Z = v.z + 12.6, L = G.KID === 'bean' ? E2 : V2, S = san(m, L, [[X - 1.1, Z + 4.4], [X + 1.1, Z + 4.4]]), K = S.K, MAU = ['#ff7aa2', '#ffd23f', '#7ed957', '#7cc8f7', '#b48cff'];
      const TRONG = [[X - 2.2, 1.45, Z - .2], [X + 2.2, 1.55, Z - .2]], TO = [X, 1.9, Z - 1.2]; let nhun = false, nang = 0, not = 0, nhip = .62, bang = 0;
      const vong = [0, 1, 2, 3].map(() => { const r = m.prop(p => p.ring(0, 0, 0, 1, .07, '#fff2a0', { rx: PI / 2, seg: 22, flat: 1 }), X, -3, Z, { shadow: false }); r.u = 2; return r; }), lan = (q, big = 1) => { const r = vong.find(o => o.u >= 1) || vong[0]; r.u = 0; r.big = big; r.g.position.set(q[0], q[1] + .06, q[2]); };
      const go = (i, them) => { const f = NOT[(i * 2 + not++) % 8]; note(i ? 196 : 147, .2, 'triangle', .22, 70); note(f, .16, 'sine', .08); lan(TRONG[i], them ? 1.6 : 1); if (them) S.hat(TRONG[i][0], TRONG[i][1] + .3, TRONG[i][2], 5, { c: MAU, up: 6, v: 2.6, d: .9 }); };
      const thu = [], ph = [0, .5]; let nhac = 0;
      S.fs.push((t, dt) => {
        nang = max(0, nang - dt * .55); nhac += dt * (1 + nang * .35);
        for (const r of vong) { r.u += dt * 1.8; const e = min(1, r.u); r.g.visible = r.u < 1; r.g.scale.set(.6 + e * 1.7 * (r.big || 1), 1, .6 + e * 1.7 * (r.big || 1)); }
        if (nhun) K.forEach((k, i) => { ph[i] += dt / nhip; if (ph[i] >= 1) { ph[i] %= 1; go(i, nang > .4); } const u = ph[i], q = TRONG[i]; k.x = q[0]; k.z = q[2]; k.y = q[1] + 4 * u * (1 - u) * (1.15 + min(2, nang) * .75); k.yaw = nang > 1.1 ? u * 2 * PI : sin(t * 2 + i) * .3; });
        for (const a of thu) { const h = abs(sin(nhac * 5 + a.i * .9)); if (a.di) { const c = a.di; c.u = min(1, c.u + dt * a.sp / c.d); a.x = c.x0 + (c.x1 - c.x0) * c.u; a.z = c.z0 + (c.z1 - c.z0) * c.u; a.yaw = turn(a.yaw, Math.atan2(c.x1 - c.x0, c.z1 - c.z0), min(1, dt * 10)); if (c.u >= 1) { a.di = null; c.res(); } } else a.yaw = turn(a.yaw, Math.atan2(X - a.x, Z + 1.5 - a.z) + sin(nhac * 2.5 + a.i) * .7, min(1, dt * 7)); a.r.g.position.set(a.x, Y0 + (a.di ? h * .4 : h * (.5 + min(1.2, nang) * .35)) + a.up, a.z); a.r.g.rotation.set(0, a.yaw + a.xoay, a.di ? sin(t * 14) * .06 : sin(nhac * 5 + a.i) * .16); const e = .96 + h * .08; a.r.g.scale.set(a.s / e, a.s * e, a.s / e); }
        if (bang > 0) { bang = max(0, bang - dt * 1.6); cam.y = 2.6 + sin(t * 60) * bang * .12; }
      });
      const cam = { x: X, z: Z + .4, y: 2.6, yaw: 0, dist: 14.5, pitch: .34 }; m.shot(cam); const s0 = S.talk(0); await S.toi([X - 1.6, Z + 3.6], [X + 1.6, Z + 3.6], PI);
      await m.guard(Promise.all([0, 1].map(async i => { await S.wait(i * 260); await S.nhay(K[i], TRONG[i], 560, 1.7, 0); go(i, 1); }))); nhun = true; ph[0] = 0; ph[1] = .5; const bo = S.cham(() => { nang = min(2.2, nang + .55); go(not % 2, 1); }); await m.guard(s0); await S.wait(500);

      // thú kéo tới: mỗi lần ba loài khác nhau, mỗi loài hai bạn
      const s1 = S.talk(1), loai = G.shuffle(['ngua', 'huou', 'lon', 'sutu', 'hac', 'chon']).slice(0, 3), cho = [[-5.6, .6], [5.6, .6], [-4.7, -2.6], [4.7, -2.6], [-2.4, -4.1], [2.4, -4.1]], KEU = { ngua: [700, 1100], huou: [260, 340], lon: [180, 130], sutu: [140, 90], hac: [900, 700], chon: [1500, 1900] };
      const chay = (a, x1, z1) => m.guard(new Promise(res => { a.di = { x0: a.x, z0: a.z, x1, z1, u: 0, d: max(.1, hyp(x1 - a.x, z1 - a.z)), res }; })), den = [];
      for (let i = 0; i < 6; i++) { const q = cho[i], n = loai[i >> 1], a = { i, x: X + q[0] * 2.6, z: Z + (i < 2 ? 4.5 : q[1] * .6 + 1), yaw: 0, s: n === 'chon' ? 1.05 : n === 'huou' ? .86 : .95, up: 0, xoay: 0, sp: 7.5, r: null }; a.r = m.prop(p => THU[n](p), a.x, 0, a.z, { sr: .8 }); thu.push(a); const e = chay(a, X + q[0], Z + q[1]); e.catch(() => {}); den.push(e); note(KEU[n][0], .16, 'triangle', .1, KEU[n][1]); await S.wait(430); }
      await m.guard(Promise.all([...den, s1])); G.sfx('star'); for (const a of thu) S.tw(700, u => { a.xoay = u * 2 * PI; }).catch(() => {}); await S.wait(2600);

      // voi con chạy tới, lấy đà, nhảy lên trống to
      const voi = { r: m.prop(p => THU.voi(p), X + 15, 0, Z + 5.2, { sr: 1.3 }), x: X + 13, y: 0, z: Z + 5.4, yaw: -PI / 2, k: 1 }; S.fs.push(t => { voi.r.g.position.set(voi.x, Y0 + voi.y, voi.z); voi.r.g.rotation.set(0, voi.yaw, 0); voi.r.g.scale.set(1.05 / voi.k, 1.05 * voi.k, 1.05 / voi.k); });
      const s2 = S.talk(2); S.tw(1500, u => { cam.dist = 14.5 + 4.5 * u; }).catch(() => {}); let b0 = 0; await S.tw(1700, u => { voi.x = X + 13 - 13 * u; voi.y = abs(sin(u * 5 * PI)) * .5; const n = Math.floor(u * 5); if (n !== b0) { b0 = n; note(70, .14, 'triangle', .2, 45); bang = .35; } }); await S.tw(300, u => { voi.yaw = -PI / 2 + PI / 2 * u; voi.k = 1 - .25 * u; voi.yaw = turn(-PI / 2, PI, u); });
      note(260, .5, 'sawtooth', .06, 620); { const y0 = voi.yaw; await S.tw(760, u => { voi.k = .75 + .3 * min(1, u * 4); voi.z = Z + 5.4 + (TO[2] - Z - 5.4) * u; voi.y = 1.7 * u + sin(u * PI) * 4.4; voi.yaw = y0 + PI * u; }); } voi.yaw = 2 * PI; voi.k = .8;
      // BÙM
      nhun = false; bo(); bang = 1; note(82, .9, 'triangle', .35, 38); noise(.5, 160, .3); G.sfx('win'); lan(TO, 3); lan(TRONG[0], 2.4); lan(TRONG[1], 2.4); S.hat(X, 2.4, Z - .5, 60, { c: MAU, up: 13, v: 6, d: 2, s: .2, r: 1 }); S.anim(2, 'cheer'); const y0 = K.map(k => k.y), cao = 6.5 + Math.random() * 1.5, kieu = pick([0, 1]);
      S.tw(400, u => { voi.k = .8 + .2 * u; }).catch(() => {}); await S.tw(2300, u => { const h = sin(u * PI); K.forEach((k, i) => { k.y = y0[i] + (TRONG[i][1] - y0[i]) * u + h * cao; if (kieu) { k.tilt = 0; k.yaw = u * 6 * PI * (i ? -1 : 1); } else { k.yaw = 0; k.roll = h * .5 * (i ? -1 : 1) * sin(u * 12); k.tilt = -h * .5; } }); for (const a of thu) { a.up = max(0, sin(min(1, u * 1.25) * PI)) * (2.2 + (a.i % 3) * .8); a.xoay = min(1, u * 1.25) * 2 * PI; } cam.y = 2.6 + h * 2.4; });
      K.forEach((k, i) => { k.tilt = k.roll = 0; k.yaw = 0; go(i, 1); }); await S.tw(500, u => K.forEach((k, i) => { k.y = TRONG[i][1] + sin(u * PI) * .7; })); await m.guard(s2);

      // chào nhau rồi ai về nhà nấy
      S.anim(2, 'wave'); note(523, .15, 'sine', .1); await S.wait(900); S.anim(2, null); const ra = [0, 1].map(i => S.nhay(K[i], [X + (i ? 1.6 : -1.6), Y0, Z + 3.6], 560, 1.2, 0)); ra.forEach(e => e.catch(() => {}));
      for (const a of thu) { a.sp = 9; a.xoay = 0; chay(a, X + cho[a.i][0] * 3, Z + (a.i < 2 ? 5 : cho[a.i][1] * .6 + 1)).then(() => a.r.remove()).catch(() => {}); } S.tw(1500, u => { if (u < .3) { voi.y = 1.7 * (1 - u / .3) + sin(u / .3 * PI) * 1; voi.z = TO[2] - 2.6 * u / .3; voi.yaw = turn(0, PI / 2, u / .3); } else { voi.y = abs(sin(u * 16)) * .4; voi.x = X + 16 * (u - .3) / .7; voi.yaw = PI / 2; } }).then(() => voi.r.remove()).catch(() => {});
      await m.guard(Promise.all(ra)); S.anim(2, 'wave'); await S.wait(1300); S.anim(2, null);
    },
  });

  // ================================================================ 3. lưng hà mã, cột nước, cầu vồng
  const V3 = ['Các bạn hà mã làm cầu cho mình nhảy qua đấy!', 'Ục ục ục! Cột nước đẩy mình lên cao rồi!', 'Trượt cầu vồng về bờ thôi!'], E3 = [EN('Hop, hop, hop on the hippos!'), EN('Whoosh! Up with the water!'), EN('Slide down the rainbow!')];
  const HM = ['#b79ac0', '#a58bb0', '#c4a6c9', '#9f8fc4'];
  const hama = (p, c, i) => {                                            // lưng phẳng ở cao 1,15; phần dưới chìm trong nước
    cau(p, 0, .2, -.35, 1.35, c, 12, 8, { sy: .72, sz: 1.25 }); cau(p, 0, .75, 1.35, .82, c, 10, 7, { sy: .85 }); cau(p, 0, .55, 2.05, .82, '#d9c0de', 10, 7, { sy: .62, sz: .85 });
    for (const s of [-1, 1]) { cau(p, s * .38, 1.42, 1.35, .22, c, 7, 5); cau(p, s * .38, 1.45, 1.52, .12, INK, 6, 4); cau(p, s * .38 + .04, 1.5, 1.62, .045, '#ffffff', 4, 3); cau(p, s * .58, 1.35, .85, .19, c, 6, 4); cau(p, s * .6, 1.36, .93, .11, '#ff9fb2', 5, 3); cau(p, s * .28, .98, 2.5, .1, '#7a5f86', 5, 4); cau(p, s * .68, .72, 1.95, .14, '#ffa9b5', 5, 4); }
    p.raw(geo.cuoi || (geo.cuoi = new p.T.TorusGeometry(1, .1, 3, 9, PI)), 0, .58, 2.72, .36, .26, .4, '#7a5f86', { rz: PI });
    if (i === 0) { for (let k = 0; k < 5; k++) cau(p, .3 + cos(k * 1.257) * .17, 1.62, 1.1 + sin(k * 1.257) * .17, .12, '#ffb3cf', 5, 3); cau(p, .3, 1.68, 1.1, .1, '#ffd23f', 5, 3); } if (i === 1) { cau(p, 0, 1.6, 1.2, .24, '#ffe04a', 7, 5); cau(p, 0, 1.88, 1.3, .16, '#ffe04a', 6, 4); p.cone(0, 1.86, 1.42, .07, .16, '#ff8a3d', { seg: 4, rx: PI / 2 }); } if (i === 2) { p.cone(0, 1.45, 1.15, .28, .6, '#7cc8f7', { seg: 8 }); cau(p, 0, 2.08, 1.15, .1, '#ffd23f', 5, 4); }
  };
  C.toy({
    id: 'thaonguyen3', block: 'thaonguyen', at: [-39.3, .9], icon: '🦛', name: 'Nhảy trên lưng hà mã', kid: 'both', r: 3.4, lines: () => [...V3, ...E3],
    async run(m) {
      const v = C.VUNG.thaonguyen, X = v.x, Z = v.z, L = G.KID === 'bean' ? E3 : V3, S = san(m, L, [[X - 36.4, Z + 2.6], [X - 36, Z + 4.6]]), K = S.K, cu = phan(0, 1, -52, 3); if (cu) { cu.g.visible = false; m.clean(() => { cu.g.visible = true; }); }
      const lat = pick([1, -1]), DUONG = lat > 0 ? [[-45.4, 3.6], [-48.6, 6.8], [-52.4, 4.6], [-51.4, -.6]] : [[-45.6, 2.4], [-49, -.6], [-52.8, 2.6], [-50.8, 6.4]], mau = G.shuffle(HM.slice()), H = [];
      const cam = { x: X - 45, z: Z + 2.4, y: 2, yaw: .25, dist: 21, pitch: .44 }; m.shot(cam); const s0 = S.talk(0);
      const song = [0, 1, 2].map(() => { const r = m.prop(p => p.ring(0, 0, 0, 1, .06, '#e2f8ff', { rx: PI / 2, seg: 20, flat: 1 }), X - 52, -3, Z, { shadow: false }); r.u = 2; return r; }), gon = (x, z, k = 1) => { const r = song.find(o => o.u >= 1) || song[0]; r.u = 0; r.k = k; r.g.position.set(x, .32, z); }, tung = (x, z, n = 14) => { S.hat(x, .4, z, n, { r: 1.2, up: 6, v: 2.4, d: .9 }); gon(x, z); noise(.25, 1300, .12); };
      DUONG.forEach((q, i) => { const n = DUONG[i + 1] || [q[0] + 3, q[1] + 3], r = m.prop(p => hama(p, mau[i], i), X + q[0], -3, Z + q[1], { shadow: false }); H.push({ r, x: X + q[0], z: Z + q[1], y: -3, lun: 0, yaw: i < 3 ? Math.atan2(n[0] - q[0], n[1] - q[1]) * .25 : .3, i }); });
      S.fs.push((t, dt) => { for (const h of H) { h.lun = max(0, h.lun - dt * 2.2); h.top = h.y + sin(t * 1.7 + h.i) * .06 - sin(min(1, h.lun) * PI) * .38; h.r.g.position.set(h.x, Y0 + h.top, h.z); h.r.g.rotation.set(sin(t * 1.3 + h.i) * .03, h.yaw + sin(t * .8 + h.i) * .05, 0); } for (const r of song) { r.u += dt * .9; const e = min(1, r.u), w = (1.4 + e * 2.6) * (r.k || 1); r.g.visible = r.u < 1; r.g.scale.set(w, 1 - e * .7, w); } });
      const lung = (h, dx = 0) => () => [h.x + dx, Y0 + h.top + 1.17, h.z - .35], dung = (k, h, dx) => { const f = lung(h, dx); k.off = q => { const a = f(); q.x = a[0]; q.y = a[1]; q.z = a[2]; }; };
      await S.toi([X - 39.9, Z + 1.9], [X - 39.4, Z + 3.7], -PI / 2);
      const noi = H.map(async h => { await S.wait(h.i * 230); tung(h.x, h.z, 12); note(120 + h.i * 25, .22, 'sine', .14, 260); await S.tw(620, u => { h.y = -3 + 3.05 * u + sin(u * PI) * .35; }); }); noi.forEach(e => e.catch(() => {})); await m.guard(Promise.all([...noi, s0]));

      // nhảy qua từng lưng, mỗi bạn hà mã một nốt, lún xuống rồi phì nước
      const qua = async (k, tre, dx) => { await S.wait(tre); for (const h of H) { const cuoi = h.i === 3; await S.nhay(k, lung(h, cuoi ? dx : 0), h.i ? 560 : 640, h.i ? 1.7 : 2.1); h.lun = 1; note(NOT[h.i + (dx > 0 ? 3 : 0)], .25, 'triangle', .14); note(150, .18, 'sine', .12, 80); gon(h.x, h.z); S.hat(h.x + sin(h.yaw) * 2.4, 1.2, h.z + cos(h.yaw) * 2.4, 7, { up: 5, v: 1, d: .8, s: .12 }); dung(k, h, cuoi ? dx : 0); await S.wait(300); } };
      S.tw(3600, u => { cam.x = X - 45 - 4 * u; }).catch(() => {}); await m.guard(Promise.all([qua(K[0], 0, -.42), qua(K[1], 880, .42)])); const hc = H[3], yy = K.map(k => k.yaw); await S.tw(350, u => K.forEach((k, i) => { k.yaw = turn(yy[i], .25, u); }));

      // cột nước nâng hai bé lên, voi khổng lồ cũng phun; chạm màn hình là tung thêm nước
      let h = 0, them = 0; const s1 = S.talk(1), cot = m.prop(p => { p.cyl(0, 0, 0, 1.05, 1, '#7fd6f7', { r2: .85, seg: 12, open: 1, flat: 1, top: '#c9f1ff' }); for (let i = 0; i < 6; i++) p.cyl(cos(i * 1.047) * .93, 0, sin(i * 1.047) * .93, .13, 1, i % 2 ? '#ffffff' : '#a9e6fb', { seg: 4, open: 1, flat: 1 }); }, hc.x, 0, hc.z, { shadow: false }), bot = m.prop(p => { for (let i = 0; i < 9; i++) cau(p, cos(i * .698) * .95, (i % 2) * .16, sin(i * .698) * .95, .46, i % 2 ? '#ffffff' : '#d8f6ff', 6, 4, { flat: 1 }); cau(p, 0, .05, 0, .95, '#eefaff', 8, 5, { sy: .4, flat: 1 }); }, hc.x, -4, hc.z, { shadow: false }); let phun = 0, dem = 0;
      S.fs.push((t, dt) => { them = max(0, them - dt * .8); const y = h + (h > 1 ? sin(t * 2.6) * .22 + them * 1.1 : 0), a = Y0 + hc.top + 1.0; cot.g.visible = bot.g.visible = h > .05; cot.g.position.set(hc.x, a, hc.z - .35); cot.g.scale.set(1 + sin(t * 23) * .04, max(.01, y), 1 + sin(t * 19) * .04); cot.g.rotation.y = t * 4; bot.g.position.set(hc.x, a + y, hc.z - .35); bot.g.rotation.y = -t * 2.5; const e = 1 + sin(t * 17) * .05; bot.g.scale.set(e, e, e); S.top = a + y + .28; if (phun && (dem -= dt) < 0) { dem = .09; S.hat(hc.x, a + y, hc.z - .35, 3, { up: 3.5, v: 3.4, d: 1.3, r: .9 }); } });
      const bo = S.cham(() => { if (!phun) return; them = min(1.6, them + .6); note(pick(NOT), .14, 'sine', .1, 1700); S.hat(hc.x, S.top, hc.z, 10, { up: 7, v: 4, d: 1.3 }); noise(.15, 1800, .08); });
      phun = 1; noise(1.4, 700, .14); note(120, 1.2, 'sine', .1, 520); K.forEach((k, i) => { k.off = q => { q.x = hc.x + (i ? .46 : -.46); q.z = hc.z - .35; q.y = max(Y0 + hc.top + 1.17, S.top || 0); }; }); S.anim(2, 'cheer');
      S.tw(2200, u => { cam.y = 2 + 6.2 * u; cam.x = X - 49 + (hc.x - X + 49) * u; cam.dist = 21 - 2.5 * u; cam.pitch = .44 - .2 * u; }).catch(() => {}); await S.tw(2400, u => { h = 8.2 * u; }); G.sfx('star'); await S.tw(2600, u => { K.forEach((k, i) => { k.yaw = .25 + u * 2 * PI; }); }); await m.guard(s1); S.anim(2, 'wave'); await S.wait(500);

      // cầu vồng mọc ra từ cột nước, hai bé ngồi trượt về bờ
      const A = [hc.x + .9, Y0 + 10.2, hc.z], B = [X - 36.6, Y0 + .1, Z + 3.6], T = window.THREE, cong = new T.CatmullRomCurve3([[A[0], A[1] - .2, A[2]], [A[0] + (B[0] - A[0]) * .22, 11.3, A[2] + (B[2] - A[2]) * .22], [A[0] + (B[0] - A[0]) * .55, 8.2, A[2] + (B[2] - A[2]) * .55], [A[0] + (B[0] - A[0]) * .82, 3, A[2] + (B[2] - A[2]) * .82], [B[0], .3, B[2]]].map(a => new T.Vector3(...a))), ngang = new T.Vector3(-(B[2] - A[2]), 0, B[0] - A[0]).normalize(), N = 26, SAC = ['#ff5d6c', '#ff9f43', '#ffd84d', '#6ccf5f', '#4fa8f5', '#9b7be8'];
      const cv = m.prop(p => { SAC.forEach((c, j) => { const P = [], NN = [], I = [], w0 = -1.5 + j * .5, q = new T.Vector3(); for (let i = 0; i <= N; i++) { cong.getPoint(i / N, q); for (const [w, d] of [[w0, 0], [w0 + .5, 0], [w0 + .5, -.22], [w0, -.22]]) { P.push(q.x - X + ngang.x * w, q.y + d, q.z - Z + ngang.z * w); NN.push(0, d ? -1 : 1, 0); } } for (let i = 0; i < N; i++) { const a = i * 4, b = a + 4; I.push(a, a + 1, b, a + 1, b + 1, b, a + 3, b + 3, a + 2, a + 2, b + 3, b + 2, a, b, a + 3, b, b + 3, a + 3, a + 1, a + 2, b + 1, b + 1, a + 2, b + 2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(NN, 3)); g.setIndex(I); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); }); }, X, -.14, Z, { shadow: false });
      // hiện dần từ đầu tới cuối: sáu dải nối nhau trong một hình, nên xếp lại thứ tự mặt theo từng khúc
      { const g = cv.g.children[0].geometry, ix = g.index.array, moi = new ix.constructor(ix.length), one = 24; let o = 0; for (let i = 0; i < N; i++) for (let j = 0; j < 6; j++) { const a = (j * N + i) * one; for (let k = 0; k < one; k++) moi[o++] = ix[a + k]; } g.index.array.set(moi); g.index.needsUpdate = true; g.setDrawRange(0, 0); const s2 = S.talk(2); let kk = -1; await S.tw(1300, u => { const n = Math.floor(u * N); g.setDrawRange(0, n * 6 * one); if (n % 4 === 0 && n !== kk) { kk = n; note(NOT[min(7, n >> 2)], .2, 'sine', .1); } });
        g.setDrawRange(0, Infinity); const o0 = new T.Vector3(), o1 = new T.Vector3(); bo(); const huong = Math.atan2(B[0] - A[0], B[2] - A[2]);
        const truot = async (k, i, tre) => { await S.wait(tre); const w = i ? .7 : -.7, at = u => { cong.getPoint(u, o0); return [o0.x + ngang.x * w, o0.y + .02, o0.z + ngang.z * w]; }; await S.nhay(k, at(.04), 420, .8, huong); S.anim(i, 'sit'); note(1300, 1.6, 'sine', .05, 420); await S.tw(2300, u => { const e = .04 + .955 * u; const a = at(e); cong.getTangent(e, o1); k.x = a[0]; k.y = a[1]; k.z = a[2]; k.tilt = clamp(-Math.asin(o1.y) * .7, -.3, .8); k.yaw = huong; if (Math.random() < .3) S.hat(k.x, k.y + .2, k.z, 1, { c: SAC, up: 2, v: 1, d: .8, s: .13 }); }); S.anim(i, null); k.tilt = 0; await S.nhay(k, [i ? X - 36 : X - 36.4, Y0, i ? Z + 4.6 : Z + 2.6], 300, .5); G.sfx('pop'); };
        S.tw(2900, u => { cam.x = hc.x + (X - 38.5 - hc.x) * u; cam.z = Z + 2.4 + 1.2 * u; cam.y = 8.2 - 6.4 * u; cam.dist = 18.5 - 2 * u; cam.pitch = .24 + .16 * u; }).catch(() => {}); S.wait(1200).then(() => S.tw(900, u => { h = 8.2 * (1 - u); })).then(() => { phun = 0; tung(hc.x, hc.z, 24); }).catch(() => {}); await m.guard(Promise.all([truot(K[0], 0, 0), truot(K[1], 1, 620), s2])); }
      const y = K.map(k => k.yaw); await S.tw(300, u => K.forEach((k, i) => { k.yaw = turn(y[i], .25, u); })); G.sfx('win'); S.anim(2, 'cheer'); S.hat(X - 36.2, 3, Z + 3.6, 34, { c: SAC, up: 6, v: 3.5, d: 1.5 }); H.forEach(q => { q.lun = 1; S.hat(q.x, 1.4, q.z, 5, {}); }); await S.wait(1500); S.anim(2, 'wave'); await S.tw(700, u => { for (const q of H) q.y = .05 - 3 * u; }); S.anim(2, null);
    },
  });
})();

