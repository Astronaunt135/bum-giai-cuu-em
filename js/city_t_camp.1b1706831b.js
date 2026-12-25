// ===== Trò trong phố, Khu Cắm Trại: nướng kẹo bông bên lửa trại (camp1), bay lên thác rồi trượt phao (camp2) =====
// Lúc chơi, bé chạm vào màn hình thì có tia sáng hoặc nước bắn lên kèm một nốt nhạc. Không chạm trò vẫn tự chạy tới hết.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), one = l => l[Math.floor(Math.random() * l.length)];
  const SONG = [523, 587, 659, 784, 880, 1047, 1175, 1319], tune = (i, d = .4, v = .16) => G.BK && G.BK.note(SONG[(i % 8 + 8) % 8], d, 'triangle', v), hiss = (d, f, v) => G.BK && G.BK.noise(d, f, v);
  const quiet = p => { p.catch(() => {}); return p; }, V3 = (x, y, z) => new window.THREE.Vector3(x, y, z), mod = a => { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; };
  const yawQ = a => new window.THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), a);

  // ---------- hai bé: giữ hình ở một chỗ do trò quyết định, hết trò thì trả về cho khung
  function kids(m) {
    const P = C.player, mk = (a, me) => ({ a, me, on: false, pos: V3(0, 0, 0), q: yawQ(0), arms: null, anim(v) { if (me) P.anim = v || 'idle'; else C.pal.anim = v || null; } });
    const L = [mk(C.hero.a, true), mk(C.pal.a, false)];
    const tick = t => { for (const k of L) { if (!k.on) continue; const R = k.a.root, r = k.a.rig; R.position.copy(k.pos); R.quaternion.copy(k.q); if (k.arms === 'up') for (const [j, s] of [[r.armL, 1], [r.armR, -1]]) { j.rotation.x = -.25; j.rotation.z = s * (2.5 + sin(t * 11 + s) * .22); } } };
    C.W.ticks.add(tick);
    m.clean(() => { C.W.ticks.delete(tick); C.halt(); for (const k of L) { k.on = false; k.anim(); k.a.root.rotation.set(0, k.me ? P.yaw : C.pal.yaw, 0); } });
    // nhảy tới một chỗ mới theo vòng cung
    for (const k of L) k.hop = (to, q, ms, arc = 1.6, sit = true) => { if (!k.on) { k.pos.copy(k.a.root.position); k.q.copy(k.a.root.quaternion); k.on = true; } const p0 = k.pos.clone(), q0 = k.q.clone(); if (sit) k.anim('sit'); else { k.anim(); k.arms = null; } return m.tween(ms, u => { k.pos.lerpVectors(p0, to, u); k.pos.y += sin(u * PI) * arc; k.q.slerpQuaternions(q0, q, u); }); };
    return L;
  }
  // đợi hai bé đi tới chỗ đứng
  async function gather(m, a, b) {
    C.pal.spot = b; await m.walk(a.x, a.z); C.player.yaw = PI; let t0 = C.now;
    await m.guard(new Promise(res => { const k = () => { if (Math.hypot(C.pal.x - b.x, C.pal.z - b.z) < 1.5 || C.now - t0 > 1.6) { C.W.ticks.delete(k); res(); } }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); res(); }); }));
  }
  const wait = (m, ms) => m.tween(ms, () => {});

  // ---------- hạt nhỏ bay lên rồi rơi (tia lửa, giọt nước): một lượt vẽ
  function drops(m, n, o) {
    const T = window.THREE, g = new T.IcosahedronGeometry(1, o.glow ? 0 : 1), mat = o.glow ? new T.MeshBasicMaterial({ color: '#ffffff', fog: false }) : new T.MeshLambertMaterial({ color: '#ffffff', emissive: '#3a6d88' }), I = new T.InstancedMesh(g, mat, n), M = new T.Matrix4(), col = new T.Color(), L = Array.from({ length: n }, () => ({ t: 9, life: 1, p: V3(0, -50, 0), v: V3(0, 0, 0), s: .1 })); let i = 0;
    I.frustumCulled = false; for (let k = 0; k < n; k++) { M.makeScale(0, 0, 0); I.setMatrixAt(k, M); I.setColorAt(k, col.set(o.colors[k % o.colors.length])); } C.scene.add(I);
    const tick = (t, dt) => { for (let k = 0; k < n; k++) { const d = L[k]; d.t += dt; d.v.y -= (d.g == null ? o.g : d.g) * dt; d.p.addScaledVector(d.v, dt); const u = d.t / d.life, s = u < 1 && d.p.y > .2 ? d.s * (1 - u * u) : 0; M.makeScale(s, s, s); M.setPosition(d.p); I.setMatrixAt(k, M); } I.instanceMatrix.needsUpdate = true; };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); C.scene.remove(I); g.dispose(); mat.dispose(); I.dispose(); });
    return (x, y, z, k, up = 4, out = 2, s = .13, life = 1) => { for (let j = 0; j < k; j++) { const d = L[i++ % n], a = Math.random() * 2 * PI, r = Math.random() * out; d.p.set(x + cos(a) * .2, y, z + sin(a) * .2); d.v.set(cos(a) * r, up * rnd(.5, 1), sin(a) * r); d.t = 0; d.life = life * rnd(.6, 1); d.s = s * rnd(.6, 1.2); } };
  }
  // chạm màn hình: trả điểm 3D nằm trên mặt đứng z = z0
  function touch(m, z0, f) {
    const cv = C.el.querySelector('.CT-cv'), h = e => { const v = V3(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2, .5).unproject(C.cam).sub(C.cam.position).normalize(), k = (z0 - C.cam.position.z) / v.z; if (k > 0 && k < 80) f(C.cam.position.clone().addScaledVector(v, k)); };
    cv.addEventListener('pointerdown', h); m.clean(() => cv.removeEventListener('pointerdown', h));
  }
  // phần cử động của khu ở gần (x, z), và thêm một lớp cử động lên trên cho tới khi hết trò
  const near = (b, x, z) => b.parts.find(a => Math.hypot(a.x - x, a.z - z) < .3);
  function over(m, a, f) { if (!a) return; const old = a.tick; a.tick = (g, t, dt) => { old(g, t, dt); f(g, t, dt); }; m.clean(() => { a.tick = old; a.g.position.set(a.x, a.y, a.z); }); }

  // =============== camp1: nướng kẹo bông, đom đóm xếp hình ===============
  const V1 = ['Mình nướng kẹo bông nhé!', 'Thơm quá, ăn thôi!', 'Đom đóm xếp hình kìa!'], E1 = [EN("Let's toast marshmallows!"), EN('Yummy!'), EN('Look! Fireflies!')];
  const line = (pts, n) => { const D = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), S = D.reduce((a, b) => a + b); return Array.from({ length: n }, (_, j) => { let d = S * j / n, i = 0; while (d > D[i]) d -= D[i++]; const u = d / D[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; }); };
  const arc = (x, y, r, a, b, n) => Array.from({ length: n }, (_, i) => { const t = a + (b - a) * i / (n - 1); return [x + cos(t) * r, y + sin(t) * r]; }), NF = 60;
  const SHAPES = {
    tim: () => line(Array.from({ length: 41 }, (_, i) => { const t = i / 40 * 2 * PI; return [sin(t) ** 3, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 16 + .1]; }), NF),
    sao: () => line(Array.from({ length: 11 }, (_, i) => { const t = PI / 2 + i / 10 * 2 * PI, r = i % 2 ? .48 : 1.12; return [cos(t) * r, sin(t) * r]; }), NF),
    cuoi: () => [...arc(0, 0, 1.05, 0, 2 * PI * 33 / 34, 34), ...arc(-.38, .3, .1, 0, 5, 6), ...arc(.38, .3, .1, 0, 5, 6), ...arc(0, -.02, .6, PI * 1.15, PI * 1.85, 14)],
    ca: () => [...line(Array.from({ length: 31 }, (_, i) => { const t = .32 + i / 30 * (2 * PI - .64) + PI; return [cos(t) * .85 - .25, sin(t) * .62]; }), 38), ...line([[.56, .2], [1.15, .62], [1.0, 0], [1.15, -.62], [.56, -.2]], 18), ...arc(-.7, .15, .06, 0, 4.7, 4)],
  };
  let last = '';
  C.toy({
    id: 'camp1', block: 'camp', at: [.4, -1.5], icon: '🍡', name: 'Nướng kẹo bông', r: 3.4, lines: () => [...V1, ...E1],
    // khúc gỗ cho bé ngồi, đối diện khúc gỗ có sẵn của khu; giỏ kẹo
    build(p) {
      p.at(-2.6, 0, -1.1, PI / 2 + .5, q => { q.cyl(-.95, .4, 0, .4, 1.9, '#9a6538', { rz: -PI / 2, seg: 9 }); for (const s of [-1, 1]) q.cyl(s * .96 - .02, .4, 0, .336, .04, '#f0cf98', { rz: -PI / 2, seg: 9, flat: 1 }); }); p.post(-2.6, -1.1, .7);
      p.at(-4.35, 0, -1.9, 0, q => { q.cyl(0, 0, 0, .55, .5, '#8a5a34', { seg: 9 }); q.cyl(0, .5, 0, .5, .03, '#f0cf98', { seg: 9, flat: 1 }); q.cyl(0, .52, 0, .3, .3, '#d9a24e', { r2: .42, seg: 9 }); ['#ffffff', '#ffc2d6', '#fff0b8', '#ffffff', '#c9f2dc'].forEach((c, i) => q.cyl(i ? cos(i * 1.57) * .2 : 0, i ? .74 : .86, i ? sin(i * 1.57) * .2 : 0, .12, .2, c, { seg: 7, rz: .3 * (i % 3 - 1) })); q.post(0, 0, .6); });
    },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.camp, X = b.x + .4, Z = b.z - 3.9, L = G.KID === 'bean' ? E1 : V1, sc = C.scene;
      m.freeze(true); m.shot({ x: X, z: Z + .8, y: 1.9, yaw: 0, dist: 13, pitch: .3 }); await gather(m, { x: X - 2.9, z: b.z - .5 }, { x: X + 2.9, z: b.z - .5 });

      // trời tối dần, lửa vẫn sáng; hết trò (kể cả bỏ dở) thì trời sáng lại
      // trời và đèn đổi qua C.sky (tối sẵn rồi thì chỉ tối thêm chút xíu); mây và biển chữ đổi màu riêng
      const D = C.DAY, mix = [], add = (c, to) => { const a = c.clone(), z = new T.Color(to); mix.push(k => c.copy(a).lerp(z, k)); }, ca = new T.Color(), cb = new T.Color(), to = (a, z, k) => '#' + ca.set(a).lerp(cb.set(z), k).getHexString();
      add(C.atlas.mat().color, '#8088b0'); for (const o of sc.children) if (o.isGroup && o.children[0] && o.children[0].material && o.children[0].material.isMeshBasicMaterial && o.children[0].material.fog === false) add(o.children[0].material.color, '#4d5a94');
      const deep = 1 - .85 * (C.night ? C.night() : 0); let live = true; m.clean(() => { live = false; mix.forEach(f => f(0)); C.sky({ ...D }); });          // nhịp tween chót có thể chạy sau khi đã dọn, nên phải khoá
      const night = v => { if (!live) return; const k = v * deep; mix.forEach(f => f(k)); C.sky({ bg: to(D.bg, '#26346f', k), fog: to(D.fog, '#26346f', k), hemi: to(D.hemi, '#aebcff', k), hemiI: D.hemiI + (1.25 - D.hemiI) * k, sunI: D.sunI + (.8 - D.sunI) * k }); };
      const fire = near(b, .4, -3.9), glowM = new T.MeshBasicMaterial({ vertexColors: true, fog: false }); let big = 0; m.clean(() => glowM.dispose());
      if (fire) { const me = fire.g.children[0], old = me.material; me.material = glowM; m.clean(() => { me.material = old; }); over(m, fire, g => { g.scale.y *= 1 + big * .55; g.scale.x *= 1 + big * .15; g.scale.z *= 1 + big * .15; }); }
      // quầng sáng: một ảnh tròn mờ dần
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c2 = cv.getContext('2d'), gr = c2.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 'rgba(255,255,255,1)'], [.16, 'rgba(255,255,255,.9)'], [.34, 'rgba(255,255,255,.34)'], [1, 'rgba(255,255,255,0)']].forEach(a => gr.addColorStop(...a)); c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64); const tex = new T.CanvasTexture(cv);
      const halo = new T.Mesh(new T.CircleGeometry(1, 28).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: tex, color: '#ff9a3c', transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); halo.position.set(X, .36, Z); sc.add(halo);
      // đom đóm
      const F = Array.from({ length: NF }, () => ({ h: V3(X + rnd(-9, 9), rnd(1.2, 6.5), Z + rnd(-5, 5)), s: rnd(0, 9), v: rnd(.5, 1.1), j: V3(0, 0, 0) })), fg = new T.BufferGeometry(), fp = new Float32Array(NF * 3), fc = new Float32Array(NF * 3); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); fg.setAttribute('color', new T.BufferAttribute(fc, 3));
      const flies = new T.Points(fg, new T.PointsMaterial({ map: tex, size: .85, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); flies.frustumCulled = false; sc.add(flies);
      m.clean(() => { for (const o of [halo, flies]) { sc.remove(o); o.geometry.dispose(); o.material.dispose(); } tex.dispose(); });
      const keys = Object.keys(SHAPES).filter(k => k !== last), pic = (last = one(keys)), S = SHAPES[pic](), hue = new T.Color(one(['#ffe65c', '#c8ff6a', '#ffd0f0', '#8ff0ff'])), yel = new T.Color('#e9ff6a'), tc = new T.Color(); let dark = 0, form = 0, wave = 0;
      const spark = drops(m, 90, { glow: true, colors: ['#ffd23f', '#ff9f43', '#fff3a0'], g: -.6 }), t0 = C.now; let puff = 0;
      const tick = (t, dt) => {
        halo.scale.setScalar((6.2 + sin(t * 9) * .25 + sin(t * 14) * .15 + big * 1.6)); halo.material.opacity = dark * .62; big *= Math.exp(-dt * 2.6);
        if (dark > .3 && t > puff) { puff = t + rnd(.1, .3); spark(X, 1.7, Z, 1, 2.6, .5, .06, 2.2); }
        F.forEach((f, i) => {
          f.j.multiplyScalar(Math.exp(-dt * 1.5)); const u = Math.max(0, Math.min(1, form * 1.7 - i / NF * .7)), e = u * u * (3 - 2 * u), a = t * f.v + f.s, q = S[i];
          const wx = f.h.x + sin(a) * 1.6 + sin(a * .43) * 1.2, wy = f.h.y + sin(a * 1.31) * .7, wz = f.h.z + cos(a * .8) * 1.5, tx = X + q[0] * 2.5 + sin(t * 2 + i) * .05, ty = 8.9 + q[1] * 2.1 + sin(t * 1.4) * .15 + cos(t * 2.3 + i) * .05, tz = Z + 2.4;
          fp[i * 3] = wx + (tx - wx) * e + f.j.x + sin(e * PI) * sin(i) * 1.2; fp[i * 3 + 1] = wy + (ty - wy) * e + f.j.y; fp[i * 3 + 2] = wz + (tz - wz) * e + f.j.z;
          const tw = dark * ((.45 + .55 * sin(t * 3.1 * f.v + f.s * 3) ** 2) * (1 - e) + e * (.75 + .25 * sin(t * 5 - i * .35))) + wave * e * .5; tc.copy(yel).lerp(hue, e); fc[i * 3] = tc.r * tw; fc[i * 3 + 1] = tc.g * tw; fc[i * 3 + 2] = tc.b * tw;
        }); fg.attributes.position.needsUpdate = fg.attributes.color.needsUpdate = true;
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      let nt = 0; touch(m, Z + 1.5, p => { if (dark < .4) return; tune(nt++); big = Math.min(1.4, big + .7); spark(X, 1.8, Z, 7, 5, 1.6, .08, 1.6); for (let k = 0; k < 5; k++) { const i = (nt * 5 + k * 13) % NF; F[i].j.set(p.x - fp[i * 3] + rnd(-.7, .7), p.y - fp[i * 3 + 1] + rnd(-.7, .7), p.z - fp[i * 3 + 2]); } });

      // ngồi xuống khúc gỗ
      const K = kids(m), seat = [[-2.6, -2.5], [2.62, -2.05]].map(([x, z], i) => ({ x: b.x + .4 + (i ? x : -2.6 + .15), z: b.z + (i ? z : -2.35) })); G.sfx('pop');
      K.forEach((k, i) => { const s = seat[i], w = i ? -1.25 : 1.25; k.yaw = w; k.fx = (X - s.x) / Math.hypot(X - s.x, Z - s.z); k.fz = (Z - s.z) / Math.hypot(X - s.x, Z - s.z); k.arm = i ? 'armL' : 'armR'; k.seat = V3(s.x, .14 + (i === 0) * (G.KID === 'bean' ? .5 : .42) + (i === 1) * (G.KID === 'bean' ? .42 : .5), s.z); });
      const down = Promise.all(K.map(k => k.hop(k.seat, yawQ(k.yaw), 700, .9))), dusk = m.tween(1600, u => { dark = u; night(u); }); const talk = quiet(m.say(L[0])); hiss(.8, 700, .05); await Promise.all([down, dusk]);

      // xiên kẹo: đầu xiên theo đúng bàn tay của bé
      const stickG = new T.CylinderGeometry(.035, .045, 1, 6).translate(0, .5, 0), stickM = new T.MeshLambertMaterial({ color: '#c98f57' }), candyG = new T.CylinderGeometry(.21, .21, .36, 14), kinds = ['#ffffff', '#ffc2d6', '#fff0b0', '#c4f5dd'], gold = new T.Color('#e09a45'); m.clean(() => { stickG.dispose(); stickM.dispose(); candyG.dispose(); });
      K.forEach((k, i) => { k.stick = new T.Mesh(stickG, stickM); const c = one(kinds); k.c0 = new T.Color(c); k.candy = new T.Mesh(candyG, new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .55 })); sc.add(k.stick, k.candy); m.clean(() => { sc.remove(k.stick, k.candy); k.candy.material.dispose(); }); k.tall = (i === 0) === (G.KID !== 'bean'); k.show = 0; k.up = 1; k.fly = 0; k.bite = 1; k.i = i; });
      let cook = 0; const UP = V3(0, 1, 0), hand = V3(0, 0, 0), tip = V3(0, 0, 0), dir = V3(0, 0, 0), mouth = V3(0, 0, 0), over1 = V3(0, 0, 0);
      const hold = t => K.forEach(k => {
        const r = k.a.rig, arm = r[k.arm], fx = k.fx, fz = k.fz; arm.rotation.x = -1.25 - k.up * .55; k.a.root.updateMatrixWorld(true); hand.set(0, k.tall ? -.39 : -.33, 0); arm.localToWorld(hand);
        tip.set(X - fx * 1.15, 1.75 + sin(t * 2.2 + k.i * 2) * .07 + big * .05, Z - fz * 1.15 + .35); over1.set(k.i ? .5 : -.5, 1.25, .1).applyQuaternion(k.q).add(hand); tip.lerp(over1, k.up); dir.copy(tip).sub(hand); const d = dir.length(); dir.normalize();
        k.stick.position.copy(hand).addScaledVector(dir, -.18); k.stick.scale.set(1, (d + .1) * k.show + .001, 1); k.stick.quaternion.setFromUnitVectors(UP, dir);
        mouth.set(0, k.tall ? 1.42 : 1.22, .68); k.a.root.localToWorld(mouth); k.candy.position.copy(tip).lerp(mouth, k.fly); k.candy.position.y += sin(k.fly * PI) * .35; k.candy.quaternion.copy(k.stick.quaternion); k.candy.rotateY(t * 2.2);
        k.candy.scale.setScalar(Math.max(.001, k.show * k.bite * (1 + cook * .4))); k.candy.material.color.copy(k.c0).lerp(gold, cook); k.candy.material.emissive.copy(k.candy.material.color);
      });
      C.W.ticks.add(hold); m.clean(() => C.W.ticks.delete(hold));
      await m.tween(450, u => { K.forEach(k => { k.show = u; }); }); G.sfx('pop'); await m.tween(700, u => { K.forEach(k => { k.up = 1 - u; }); });
      // nướng: kẹo phồng dần và vàng dần, lửa reo
      let nx = 0; await m.tween(6200, u => { cook = u; if (C.now > nx) { nx = C.now + rnd(.45, .8); hiss(.18, rnd(1800, 3200), .05); big = Math.max(big, rnd(.1, .4)); spark(X, 1.6, Z, 3, 3.4, .9, .06, 1.8); } }); await talk; tune(5); tune(7);
      await m.tween(700, u => { K.forEach(k => { k.up = u; }); }); const y2 = quiet(m.say(L[1])), turn = K.map(k => k.q.clone()); quiet(m.tween(600, u => { K.forEach((k, i) => { k.q.slerpQuaternions(turn[i], yawQ(i ? -.6 : .6), u); }); }));
      await m.tween(600, u => { K.forEach(k => { k.fly = u; }); }); for (const s of [.68, .36, 0]) { hiss(.09, 1500, .16); G.sfx('pop'); K.forEach(k => { const a = k.candy.position; spark(a.x, a.y, a.z, 3, 1.4, 1, .05, .5); }); await m.tween(380, u => { K.forEach(k => { k.bite += (s - k.bite) * u; }); }); }
      quiet(m.tween(400, u => { K.forEach(k => { k.show = 1 - u; }); })); await y2;

      // đom đóm bay lại xếp thành hình
      m.shot({ x: X, z: Z + 1.4, y: 5.3, yaw: 0, dist: 17, pitch: .08 }); K.forEach(k => { k.arms = 'up'; k.a.setMood('cheer'); }); m.clean(() => K.forEach(k => k.a.setMood('happy')));
      C.W.ticks.delete(hold); K.forEach(k => { k.stick.visible = k.candy.visible = false; });
      const y3 = quiet(m.say(L[2])); let n = 0; await m.tween(3000, u => { form = u; if (u * 8 > n) tune(n++, .5, .13); }); G.sfx('star'); big = 1.2; spark(X, 1.8, Z, 16, 7, 2.4, .09, 2);
      await m.tween(3400, u => { wave = sin(u * PI * 5) ** 2; }); await y3; wave = 0; K.forEach(k => { k.arms = null; });
      hiss(1, 900, .05); quiet(wait(m, 650).then(() => m.shot({ x: X, z: Z + 1.4, y: 2.2, yaw: 0, dist: 14, pitch: .3 })));
      await Promise.all([m.tween(1300, u => { form = 1 - u; dark = 1 - u; night(1 - u); }), K[0].hop(V3(C.player.x, .14, C.player.z), yawQ(0), 800, .8, false), K[1].hop(V3(C.pal.x, .14, C.pal.z), yawQ(0), 800, .8, false)]); C.player.yaw = C.pal.yaw = 0;
    },
  });

  // =============== camp2: cột nước đưa hai bé lên đỉnh thác, trượt phao xuống hồ ===============
  const V2 = ['Nước đưa mình lên cao!', 'Trượt thôi!', 'Ùm! Đã quá!'], E2 = [EN('Up, up, up!'), EN('Here we go!'), EN('Splash! So fun!')], SKY = .5;                  // SKY: mặt hồ
  const swim = (p, a, b, duck) => { for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * .62, .24, sin(i * PI / 4) * .62, .275, i % 2 ? b : a, { seg: 8 }); p.ring(0, .24, 0, .62, .27, a, { rx: PI / 2, seg: 18 }); if (duck) { p.ball(0, .72, .95, .32, a, { seg: 10 }); p.cyl(0, .3, .85, .2, .3, a, { seg: 8 }); p.ball(0, .68, 1.26, .14, '#ff8a3d', { seg: 7, sy: .5 }); for (const s of [-1, 1]) p.ball(s * .17, .82, 1.17, .055, '#2b2140', { seg: 6 }); } else p.ball(0, .24, .92, .16, '#ffd23f', { seg: 7 }); };
  const COLS = [['#ff5d7a', '#ffd23f'], ['#ff9f43', '#fff3a0'], ['#9b7bea', '#ffc2d6'], ['#3fbf7f', '#fff3a0']];
  C.toy({
    id: 'camp2', block: 'camp', at: [-8, -.9], icon: '🛟', name: 'Trượt thác bằng phao', r: 3.4, lines: () => [...V2, ...E2],
    build(p) { p.at(-5.2, 0, -.1, .3, q => { q.cyl(0, 0, 0, .1, 2.5, '#8a5a34', { seg: 6 }); [['#ff5d5d', '#ffffff'], ['#3fa9f5', '#ffffff'], ['#ffd23f', '#ff9f43']].forEach(([a, b], i) => { q.ring(0, .28 + i * .5, 0, .6, .25, a, { rx: PI / 2, seg: 14 }); for (let k = 0; k < 4; k++) q.ball(cos(k * PI / 2 + i) * .6, .28 + i * .5, sin(k * PI / 2 + i) * .6, .265, b, { seg: 6 }); }); q.post(0, 0, .85); }); },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.camp, X = b.x, Z = b.z, L = G.KID === 'bean' ? E2 : V2, P = C.player, A = (x, y, z) => V3(X + x, y, Z + z);
      const cam = { x: X - 8, z: Z - 4, y: 2.6, yaw: 0, dist: 15.5, pitch: .4 }; m.freeze(true); m.shot(cam); await gather(m, { x: X - 9.9, z: Z - .5 }, { x: X - 6.3, z: Z - .5 });
      const splash = drops(m, 170, { colors: ['#ffffff', '#bfeaff', '#7fd0ff'], g: 13 }); let nt = 0; touch(m, Z - 3, p => { tune(nt++, .3, .12); hiss(.2, 1300, .1); splash(p.x, Math.max(.6, p.y), p.z, 16, 6, 3.4, .16, 1.1); });

      // gấu con trong hồ nhường chỗ, vẫn nhún như cũ
      const bear = near(b, -7.5, -4.9), B = { k: 0, y: 0, r: 0 }; over(m, bear, g => { g.position.x = bear.x + 2.05 * B.k; g.position.z = bear.z - 1.55 * B.k; g.position.y += B.y; g.rotation.y += B.r; });
      // hai chiếc phao bay ra từ chồng phao
      const duck = Math.random() < .5, lead = Math.random() < .5 ? 0 : 1, twirl = Math.random() < .5, K = kids(m), pile = A(-13.2, 1.6, -1);
      K.forEach((k, i) => { const d = (i === 0) === duck; k.f = m.prop(p => d ? swim(p, '#ffd23f', '#ffe27a', true) : swim(p, '#ff5d5d', '#ffffff'), pile.x, pile.y, pile.z, { shadow: false }); k.f.g.visible = false; k.fp = pile.clone(); k.fq = yawQ(0); k.home = A(i ? -7 : -9.1, SKY, i ? -4.6 : -4.9); k.ride = false; });
      const tick = t => K.forEach((k, i) => { const bob = k.free ? sin(t * 2.6 + i * 2) * .05 : 0; k.f.g.position.set(k.fp.x, k.fp.y + bob, k.fp.z); k.f.g.quaternion.copy(k.fq); if (k.ride) { k.pos.set(0, .1, 0).applyQuaternion(k.fq).add(k.fp); k.pos.y += bob; k.q.copy(k.fq); } });
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const fly = (k, to, ms, arc) => { const a = k.fp.clone(); return m.tween(ms, u => { k.fp.lerpVectors(a, to, u); k.fp.y += sin(u * PI) * arc; }); };
      const wet = (k, n = 22) => { splash(k.fp.x, k.fp.y + .2, k.fp.z, n, 6, 3.4, .16, 1); hiss(.4, 1100, .16); };
      quiet(m.tween(900, u => { B.k = u; })); G.sfx('pop'); await Promise.all(K.map(async (k, i) => { await wait(m, 60 + i * 260); k.f.g.visible = true; await fly(k, k.home, 850, 3); wet(k, 14); k.free = true; }));
      // nhảy lên phao
      await Promise.all(K.map(async (k, i) => { await wait(m, 60 + i * 220); const to = k.home.clone(); to.y += .1; await k.hop(to, yawQ(0), 750, 2.1); k.ride = true; wet(k); }));

      // cột nước đẩy lên cao
      const TOP = 9.7, col = K.map(k => m.prop(p => { p.cyl(0, 0, 0, .6, 1, '#6fd0fb', { r2: .5, seg: 12, open: true, top: '#c9f1ff', flat: 1 }); for (let i = 0; i < 5; i++) p.box(cos(i * 1.257) * .53, 0, sin(i * 1.257) * .53, .13, 1, .13, i % 2 ? '#ffffff' : '#d9f6ff', { flat: 1, ry: -i * 1.257 }); }, k.home.x, 0, k.home.z, { shadow: false })), foam = K.map(() => m.prop(p => { for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .62, -.05 + (i % 2) * .1, sin(i * .9) * .62, .33, i % 2 ? '#ffffff' : '#d6f4ff', { seg: 7 }); p.ball(0, -.05, 0, .6, '#ffffff', { seg: 8, sy: .5 }); }, 0, -9, 0, { shadow: false }));
      const spout = (i, h) => { const c = col[i].g, on = h > SKY + .05; c.visible = foam[i].g.visible = on; c.scale.set(1, Math.max(.01, h - .3), 1); foam[i].g.position.set(K[i].home.x, h, K[i].home.z); foam[i].g.rotation.y = c.rotation.y = C.now * 3; }; [0, 1].forEach(i => spout(i, 0));
      const t1 = quiet(m.say(L[0])); let n = 0; K.forEach(k => { k.free = false; k.arms = 'up'; }); cam.dist = 17;
      await m.tween(3000, u => K.forEach((k, i) => { const h = SKY + (TOP - SKY) * u + sin(u * PI * 3 + i * 1.7) * .45 * sin(u * PI); k.fp.set(k.home.x, h, k.home.z); spout(i, h - .05); if (!i) { cam.y = 2.6 + 6 * u; if (u * 7 > n) { tune(n++, .3, .13); hiss(.45, 700 + n * 180, .07); } if (Math.random() < .5) splash(k.home.x + rnd(-1, 3), h, k.home.z, 1, 2, 3, .15, 1); } }));

      // đường trượt: máng nước uốn vòng quanh hồ
      const path = new T.CatmullRomCurve3([[-8, 9.15, -13.1], [-8, 9.1, -11.8], [-7.6, 8.95, -10.2], [-5.6, 8.4, -8.1], [-3.9, 7.5, -5], [-4.5, 6.55, -1.3], [-7.6, 5.7, .4], [-10.7, 4.9, -1.2], [-11.6, 4.1, -4], [-10.4, 3.4, -6.7], [-7.7, 2.75, -7.3], [-5.3, 2.05, -5.5], [-5.2, 1.4, -3.3], [-6.8, .85, -2.7], [-8.4, SKY + .04, -3.1], [-9.6, SKY, -4], [-10, SKY, -5.3], [-9.3, SKY, -6.6]].map(a => A(...a)), false, 'centripetal');
      const NS = 190, pts = path.getSpacedPoints(NS), LEN = path.getLength(), tan = pts.map((p, i) => pts[Math.min(NS, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize()), fall = pts.findIndex(p => p.y < SKY + .12);
      const upv = tan.map((d, i) => { const c = tan[Math.min(NS, i + 4)].clone().sub(tan[Math.max(0, i - 4)]).multiplyScalar(NS / LEN / 8), w = Math.max(0, Math.min(1, (fall - i) / 14)); return V3(0, 1, 0).addScaledVector(c.setY(0), 1.5 * w).normalize(); }), side = tan.map((d, i) => upv[i].clone().cross(d).normalize()); upv.forEach((u, i) => u.copy(tan[i]).cross(side[i]).normalize());
      const prof = [[-1.32, .5], [-1.24, .72], [-1.04, .66], [-.86, .16], [-.45, -.03], [0, -.07], [.45, -.03], [.86, .16], [1.04, .66], [1.24, .72], [1.32, .5]], NC = prof.length, vp = [], idx = [], rim = one(COLS).map(c => new T.Color(c)), cc = new Float32Array((fall + 1) * NC * 3), q0 = V3(0, 0, 0);
      for (let i = 0; i <= fall; i++) prof.forEach(([s, h], k) => { q0.copy(pts[i]).addScaledVector(side[i], s).addScaledVector(upv[i], h); vp.push(q0.x, q0.y, q0.z); const e = k < 3 || k > NC - 4, c = rim[(i >> 2) % 2]; if (e) { cc[(i * NC + k) * 3] = c.r; cc[(i * NC + k) * 3 + 1] = c.g; cc[(i * NC + k) * 3 + 2] = c.b; } if (i < fall && k < NC - 1) { const a = i * NC + k; idx.push(a, a + NC, a + 1, a + 1, a + NC, a + NC + 1); } });
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(vp, 3)); sg.setAttribute('color', new T.BufferAttribute(cc, 3)); sg.setIndex(idx); sg.computeVertexNormals(); sg.setDrawRange(0, 0); const sm = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), slide = new T.Mesh(sg, sm); slide.frustumCulled = false; C.scene.add(slide); m.clean(() => { C.scene.remove(slide); sg.dispose(); sm.dispose(); });
      const flow = t => { for (let i = 0; i <= fall; i++) for (let k = 3; k < NC - 3; k++) { const v = Math.max(0, sin(i * .55 - t * 11 + k * 2.3) * .55 + sin(i * .23 - t * 6 + k * 4.1) * .45), j = (i * NC + k) * 3; cc[j] = .16 + .74 * v; cc[j + 1] = .6 + .36 * v; cc[j + 2] = .93 + .07 * v; } sg.attributes.color.needsUpdate = true; }; C.W.ticks.add(flow); m.clean(() => C.W.ticks.delete(flow));
      const legs = [[-3.85, -5], [-11.6, -4]].map(([x, z]) => { let h = 9; pts.forEach(p => { if (Math.hypot(p.x - X - x, p.z - Z - z) < .5) h = Math.min(h, p.y); }); const g = m.prop(p => { p.cyl(0, 0, 0, .17, h - .2, '#ffb347', { seg: 8 }); p.cyl(0, 0, 0, .34, .3, '#d9843b', { seg: 8 }); }, X + x, 0, Z + z, { shadow: false }).g; g.scale.y = .001; return g; });
      // đặt phao lên máng ở quãng đường s
      const M4 = new T.Matrix4(), sit = (k, s, spin = 0) => { const f = Math.max(0, Math.min(NS - .001, s / LEN * NS)), i = f | 0, w = f - i; k.fp.lerpVectors(pts[i], pts[i + 1], w); const u = upv[i].clone().lerp(upv[i + 1], w).normalize(), d = tan[i].clone().lerp(tan[i + 1], w), r = u.clone().cross(d).normalize(); d.copy(r).cross(u); k.fq.setFromRotationMatrix(M4.makeBasis(r, u, d)); if (spin) k.fq.multiply(yawQ(spin)); };
      const S0 = [3.6, 1.35], who = [K[lead], K[1 - lead]]; await t1; G.sfx('pop'); who.forEach(k => { k.arms = null; });
      await Promise.all(who.map(async (k, j) => { await wait(m, 60 + j * 200); const to = { fp: V3(0, 0, 0), fq: yawQ(0) }, a = k.fq.clone(), p0 = k.fp.clone(); sit(to, S0[j]); await m.tween(950, u => { k.fp.lerpVectors(p0, to.fp, u); k.fp.y += sin(u * PI) * 1.5; k.fq.slerpQuaternions(a, to.fq, u); }); wet(k, 12); }).concat(m.tween(1200, u => { [0, 1].forEach(i => spout(i, SKY + (TOP - SKY) * (1 - u))); })));
      // máng nước hiện ra từ đỉnh thác xuống tới hồ
      Object.assign(cam, { x: X - 7, z: Z - 4, y: 4.6, dist: 21, pitch: .38 }); const t2 = quiet(m.say(L[1])); n = 0;
      await m.tween(1900, u => { sg.setDrawRange(0, Math.floor(u * fall) * (NC - 1) * 6); if (u * 10 > n) { G.BK && G.BK.note(1400 - n * 90, .2, 'sine', .12); n++; } legs.forEach((g, i) => { g.scale.y = Math.max(.001, Math.min(1, u * 1.6 - i * .2)); }); }); await t2;

      // trượt
      who.forEach(k => { k.arms = 'up'; k.a.setMood('cheer'); }); m.clean(() => K.forEach(k => k.a.setMood('happy'))); const END = [LEN - .1, LEN - 3.3], down = [0, 0], S = fall / NS * LEN; n = 0; let nz = 0;
      await m.tween(9000, u => {
        who.forEach((k, j) => { const s = S0[j] + (END[j] - S0[j]) * u; sit(k, s, twirl ? 4 * PI * Math.max(0, Math.min(1, (u - .15) / .6)) * (j ? -1 : 1) : 0); if (s < S && Math.random() < .55) splash(k.fp.x, k.fp.y + .3, k.fp.z, 1, 3, 2.4, .11, .7); if (s >= S && !down[j]) { down[j] = 1; wet(k, 45); hiss(.8, 800, .3); G.sfx('pop'); } });
        const h = who[0].fp; cam.x = X - 7.6 + (h.x - X + 7.6) * .55; cam.z = h.z * .45 + (Z - 3.6) * .55; cam.y = Math.max(1.8, h.y * .92); cam.dist = 14.5; cam.yaw = sin(u * PI * 2) * .22; cam.pitch = .42;
        if (C.now > nz && u < .9) { nz = C.now + .28; tune(7 - (n++ % 8), .25, .1); hiss(.35, 900 + sin(u * PI) * 900, .06); }
      });
      // về tới hồ: gấu con cũng nhảy lên mừng
      Object.assign(cam, { x: X - 7.8, z: Z - 4.4, y: 2, dist: 13, yaw: 0, pitch: .42 }); K.forEach(k => { k.free = true; const q = k.fq.clone(); quiet(m.tween(900, u => { k.fq.slerpQuaternions(q, yawQ(k === K[0] ? .25 : -.25), u); })); });
      G.sfx('win'); const t3 = quiet(m.say(L[2])); quiet(m.tween(1500, u => { const i = Math.floor(u * fall) * (NC - 1) * 6; sg.setDrawRange(i, idx.length - i); legs.forEach(g => { g.scale.y = Math.max(.001, 1 - u * 1.4); }); }));
      for (let j = 0; j < 2; j++) { splash(bear ? bear.g.position.x + X : X, .7, bear ? bear.g.position.z + Z : Z, 16, 6, 3, .15, 1); tune(4 + j * 2); await m.tween(900, u => { B.y = sin(u * PI) * 1.2; B.r = u * 2 * PI; }); } B.y = B.r = 0; await t3; slide.visible = false;

      // nhảy lên bờ, phao bay về chồng
      K.forEach(k => { k.arms = null; k.ride = false; }); G.sfx('pop');
      await Promise.all(K.map(async (k, i) => { await wait(m, 60 + i * 200); await k.hop(V3(k.me ? P.x : C.pal.x, .14, k.me ? P.z : C.pal.z), yawQ(0), 850, 2.2, false); k.free = false; await fly(k, pile, 700, 2.4); k.f.g.visible = false; }).concat(m.tween(1600, u => { B.k = 1 - u; }))); P.yaw = C.pal.yaw = 0;
    },
  });
})();


// ===== Trò trong phố (mẫu): đài phun nước quảng trường. Bấm nút thì nước vọt cao, hai bé nhảy, cầu vồng hiện ra =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN;
  const V = ['Nước vọt cao quá!', 'Cầu vồng kìa!'], E = [EN('Splash!'), EN('Look! A rainbow!')];
  C.toy({
    id: 'daiphun', block: 'plaza', at: [0, -2.2], icon: '⛲', name: 'Đài phun nước', r: 3.6,
    lines: () => [...V, ...E],
    async run(m, y) {
      const b = C.blocks.plaza, x = b.x, z = b.z - 7.5, L = G.KID === 'bean' ? E : V, P = C.player; let on = 1;
      m.freeze(true); m.shot({ x, z: z + 3, y: 4, yaw: 0, dist: 19, pitch: .3 }); C.pal.spot = { x: x + 2.6, z: y.z + 1.6 }; await m.walk(x - 2.6, y.z + 1.6); P.yaw = PI;
      // nước: nhiều giọt trong một phần cử động
      const n = 5 + Math.floor(Math.random() * 3), jets = Array.from({ length: n }, (_, i) => m.prop(p => { for (let k = 0; k < 6; k++) p.ball(0, k * .55, 0, .34 - k * .04, k % 2 ? '#dff6ff' : '#7fd0ff', { seg: 6 }); }, x + Math.cos(i / n * 2 * PI) * 1.7, 0, z + Math.sin(i / n * 2 * PI) * 1.7, { shadow: false }));
      const t0 = C.now, tick = t => jets.forEach((j, i) => { const u = ((t - t0) * .9 + i / n) % 1; j.g.position.y = 1.2 + Math.sin(u * PI) * 6 * on; j.g.scale.setScalar(.3 + Math.sin(u * PI) * on); }); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      G.sfx('star'); await m.say(L[0]); m.jump(); await m.nap(900);
      const bow = m.prop(p => { ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, i) => p.ring(0, 0, 0, 6.6 - i * .42, .24, c, { seg: 36, flat: 1 })); }, x, -6, z - 2.4, { shadow: false });
      G.sfx('win'); await m.tween(1200, u => { bow.g.position.y = -6 + u * 6.4; }); await m.say(L[1]); await Promise.all([m.play('cheer', 1400), m.nap(1400)]); m.jump(); await m.nap(700);
      await m.tween(900, u => { on = 1 - u; bow.g.scale.setScalar(1.001 - u); });
    },
  });
})();


// ===== Trò chơi ở Đảo Kho Báu =====
// dao1: đào dấu X. Cát bay tứ tung, văng ra toàn đồ linh tinh (tất thối, quần đùi chấm bi, vịt cao su…), rồi rương trồi lên và mỗi lần mở ra một bất ngờ khác: cua vua nhảy múa, chùm bóng bay nhấc bổng rương, pháo hoa.
// dao2: nhảy trên lưỡi hang cười cho đầu lâu buồn cười; nó nuốt ụp hai bé rồi ợ ra một bong bóng khổng lồ có hai bé bên trong, trôi quanh hang, vỡ cái bụp, mũ ngộ nghĩnh rơi trúng đầu.
// dao3: hai chú vẹt kéo thuyền bay lên trời, lượn quanh tàu mắc cạn; chạm thì vẹt quậy (nhảy tưng, xoay tít, lộn vòng); cá voi hoặc đàn cá bay nhảy qua; thuyền nảy trên mặt nước và cá nhảy lên đầu bé.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, pal = C.pal, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, hyp = Math.hypot, Y0 = .14;
  const rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), muot = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)];
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a), HEN = new Set(), sau = (ms, f) => { const i = setTimeout(() => { HEN.delete(i); f(); }, ms); HEN.add(i); };        // hẹn giờ, thoát trò là huỷ hết
  const INK = '#2b2140', WHITE = '#fffaf0', GOLD = '#ffc83a', RED = '#ee5a4c', WOOD = '#b57a45', WOOD2 = '#d8a86c', DARK = '#6b4630', NAVY = '#3a3560', SAND = '#efcf8e';
  const nhoTruoc = {}, khac = (k, n) => { let i = Math.floor(Math.random() * n); if (i === nhoTruoc[k]) i = (i + 1) % n; return (nhoTruoc[k] = i); };        // không bao giờ ra hai lần giống nhau liền

  // ---------- đồ dùng chung
  const loop = (m, f) => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); };
  const thang = (m, ms, f) => m.guard(new Promise(res => { const t0 = C.now, k = t => { const u = Math.min(1, (t - t0) / (ms / 1000)); f(u); if (u >= 1) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); }));
  const nghi = (m, s) => thang(m, s * 1000, () => {}), bo = q => q.catch(() => {});
  const cham = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };     // bé chạm bất cứ đâu
  const noi = (m, L) => i => { const q = m.say(L[i]); bo(q); return q; };
  // hai bé do trò điều khiển: k.on thì đứng ở (x, y, z), rx: lộn quanh bụng, co: cỡ, gan: đang ngồi trên vật khác
  const haiBe = m => {
    const K = [{ o: P, a: C.hero.a }, { o: pal, a: pal.a }].map(k => ({ ...k, on: false, x: 0, y: 0, z: 0, yaw: 0, rx: 0, rz: 0, co: 1, tu() { this.x = this.o.x; this.z = this.o.z; this.y = 0; this.yaw = this.o.yaw; this.rx = this.rz = 0; this.on = true; }, dang(a) { if (this.o === P) P.anim = a || 'idle'; else pal.anim = a || null; } })), spot = { x: 0, z: 0 }, S0 = K.map(k => k.a.root.scale.x), nha = K.map(k => ({ x: k.o.x, z: k.o.z }));
    loop(m, () => K.forEach((k, i) => { if (!k.on) return; const r = k.a.root; k.o.x = k.x; k.o.z = k.z; k.o.v = 0; k.o.yaw = k.yaw; if (k.o === pal) { spot.x = k.x; spot.z = k.z; pal.spot = spot; } if (k.gan) return; r.scale.setScalar(S0[i] * k.co); r.position.set(k.x, Y0 + k.y + 1.1 - 1.1 * cos(k.rx), k.z - 1.1 * sin(k.rx)); r.rotation.set(k.rx, k.yaw, k.rz); }));
    m.clean(() => { HEN.forEach(clearTimeout); HEN.clear(); }); m.clean(() => K.forEach((k, i) => { k.on = false; k.a.root.scale.setScalar(S0[i]); k.a.root.rotation.set(0, k.o.yaw, 0); P.v = pal.v = 0; if (!C.free(k.o.x, k.o.z, .5)) { k.o.x = nha[i].x; k.o.z = nha[i].z; } })); /* thoát lúc đang bay trên nước: về chỗ đứng cũ */ return K;
  };
  const nhay = (m, k, x, y, z, h, ms, yaw) => { const a = k.x, b = k.y, c = k.z, w = k.yaw; G.sfx('pop'); return thang(m, ms, u => { k.x = lerp(a, x, u); k.z = lerp(c, z, u); k.y = lerp(b, y, u) + 4 * h * u * (1 - u); if (yaw != null) k.yaw = turn(w, yaw, u); }); };
  // một đàn vật nhỏ: mỗi kiểu một lượt vẽ. fn(i, t, o) đặt o.x y z rx ry rz s
  const dan = (m, ves, n, fn) => {
    const T = window.THREE, D = new T.Object3D(), o = {}, L = ves.map(v => { const p = new C.Paint(); v(p); const im = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), Math.ceil(n / ves.length)); im.frustumCulled = false; C.scene.add(im); return im; });
    const ve = t => { for (let i = 0; i < n; i++) { o.x = o.y = o.z = o.rx = o.ry = o.rz = o.s = 0; fn(i, t, o); D.position.set(o.x, o.y + Y0, o.z); D.rotation.set(o.rx, o.ry, o.rz); D.scale.setScalar(Math.max(.0001, o.s)); D.updateMatrix(); L[i % L.length].setMatrixAt((i / L.length) | 0, D.matrix); } for (const im of L) im.instanceMatrix.needsUpdate = true; };
    ve(C.now); loop(m, ve); m.clean(() => L.forEach(im => { C.scene.remove(im); im.geometry.dispose(); im.dispose(); }));
  };
  // hạt bắn ra: phun(n, i => ({ x, y, z, vx, vy, vz, l, s })). g: sức kéo xuống; san: chạm đất thì nảy; xoay: tốc độ quay
  const hat = (m, ves, N, g, o = {}) => {
    const A = Array.from({ length: N }, () => ({ t: -99, l: 0 })); let c = 0;
    dan(m, ves, N, (i, t, q) => {
      const a = A[i], u = t - a.t; if (u < 0 || u > a.l) return; let y = a.y + a.vy * u - g * u * u / 2, k = u; if (o.san != null && y < o.san) { const v = a.vy, t1 = (v + Math.sqrt(Math.max(0, v * v + 2 * g * (a.y - o.san)))) / g, w = (u - t1), v2 = (g * t1 - v) * .4, d2 = 2 * v2 / g; k = t1 + Math.min(w, d2) * .6; y = w < d2 ? o.san + v2 * w - g * w * w / 2 : o.san; }
      q.x = a.x + a.vx * k; q.z = a.z + a.vz * k; q.y = y; const x = (o.xoay || 0) * k; q.rx = x + i; q.ry = i * 2.4; q.rz = x * .7; if (o.lac) { q.x += sin(t * 2 + i) * .3; q.rx = q.rz = 0; } q.s = a.s * Math.min(1, u * 9, (a.l - u) * 4);
    });
    return (n, f) => { for (let i = 0; i < n; i++) { const a = A[c++ % N]; a.t = C.now; a.l = 1; a.s = 1; Object.assign(a, f(i)); } };
  };
  const hinh = (m, cha, ve, x = 0, y = 0, z = 0) => { const p = new C.Paint(); ve(p); const g = p.mesh(); g.position.set(x, y, z); cha.add(g); m.clean(() => { cha.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); return g; };
  const nhom = m => { const g = new window.THREE.Group(); C.scene.add(g); m.clean(() => { C.unshadow(g); C.scene.remove(g); }); return g; };
  // đỉnh đầu cao hơn gốc của khớp đầu bao nhiêu
  const dinhDau = a => { const T = window.THREE, r = a.root, h = a.rig.head, q = r.quaternion.clone(), e = h.quaternion.clone(), v = new T.Vector3(); r.quaternion.identity(); h.quaternion.identity(); r.updateWorldMatrix(true, true); h.getWorldPosition(v); const y = new T.Box3().setFromObject(h).max.y - v.y; r.quaternion.copy(q); h.quaternion.copy(e); return y; };
  // đội mũ cho bé: mũ rơi từ trên cao xuống đầu, nảy nhẹ. st.co = 0 thì biến mất
  const doi = (m, k, ve, o = {}) => {
    const top = dinhDau(k.a), g = m.prop(ve, 0, -30, 0, { shadow: false }).g, st = { t: C.now, co: 1 }, up = new window.THREE.Vector3(), hp = new window.THREE.Vector3(); loop(m, t => { const u = t - st.t, r = k.a.root, h = u < .45 ? 7 * (1 - (u / .45) ** 2) : abs(sin((u - .45) * 9)) * Math.exp(-(u - .45) * 4) * .7; up.set(0, 1, 0).applyQuaternion(r.quaternion); k.a.rig.head.updateWorldMatrix(true, false); k.a.rig.head.getWorldPosition(hp); g.position.copy(hp).addScaledVector(up, top - (o.lun || .1) + h); g.quaternion.copy(r.quaternion); g.scale.setScalar(Math.max(.001, st.co * (o.s || 1))); if (o.tick) o.tick(g, t); });
    sau(430, () => { G.sfx('pop'); note(220, .14, 'triangle', .22, 140); }); return st;
  };
  // hình que nối hai điểm; lưới cong hai mặt
  const que = (p, a, b, r, c, seg = 5) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; return p.cyl(a[0], a[1], a[2], r, L, c, { seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) }); };
  const luoi = (p, f, nu, nv, c) => {
    const T = p.T, A = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) A.push(...f(i / nu, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    for (const nguoc of [0, 1]) { const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(A, 3)); const J = I.slice(); if (nguoc) for (let i = 0; i < J.length; i += 3) { const x = J[i]; J[i] = J[i + 1]; J[i + 1] = x; } e.setIndex(J); e.computeVertexNormals(); p.raw(e, 0, 0, 0, 1, 1, 1, c); e.dispose(); }
  };
  const xu = p => { p.cyl(0, -.05, 0, .3, .1, GOLD, { seg: 10, rx: PI / 2 }); p.cyl(0, 0, -.06, .19, .13, '#ffe58a', { seg: 8, rx: PI / 2 }); };
  const sao = c => p => { const T = p.T, s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .17 : .38; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } const g = new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }).translate(0, 0, -.05); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); };
  const giot = c => p => p.ball(0, 0, 0, .2, c, { seg: 6, flat: 1 });
  const mat2 = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, '#ffffff', { seg: 8 }); p.ball(s * x * .94, y, z + r * .62, r * .58, INK, { seg: 7 }); p.ball(s * x * .94 + r * .2, y + r * .25, z + r * 1.1, r * .2, '#ffffff', { seg: 5 }); } };
  const vuongMien = p => { p.cyl(0, 0, 0, .42, .3, GOLD, { seg: 12, r2: .48, open: true }); p.cyl(0, 0, 0, .4, .3, '#e0a020', { seg: 12, r2: .46 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.cone(sin(a) * .43, .26, cos(a) * .43, .15, .38, GOLD, { seg: 4 }); p.ball(sin(a) * .43, .68, cos(a) * .43, .07, i % 2 ? '#ff5d7a' : '#4cc3e8', { seg: 6 }); } p.ball(0, .16, .44, .1, '#ff5d7a', { seg: 7 }); };
  const muCuop = q => q.at(0, .06, 0, 0, p => { luoi(p, (u, v) => { const a = u * 2 * PI, w = 1 + .16 * cos(a * 3 + PI), r = .42 + v * .55 * w; return [sin(a) * r, .02 + v * v * (.5 - .3 * cos(a * 3 + PI)), cos(a) * r]; }, 18, 2, NAVY); p.ball(0, .08, 0, .5, NAVY, { seg: 11, sy: .85 }); p.ball(0, .56, .86, .17, '#ffffff', { seg: 9, sz: .5 }); for (const s of [-1, 1]) { p.ball(s * .065, .58, .94, .045, INK, { seg: 5 }); p.box(0, .34, .82, .46, .07, .06, '#ffffff', { rz: s * .45 }); } });
  const cuaCon = c => p => { p.ball(0, .3, 0, .46, c, { seg: 10, sy: .62, sz: .82 }); mat2(p, .17, .72, .2, .13); for (const s of [-1, 1]) { que(p, [s * .15, .45, .15], [s * .17, .66, .18], .045, c, 4); que(p, [s * .38, .34, .12], [s * .74, .56, .26], .07, c, 5); p.ball(s * .82, .7, .28, .2, c, { seg: 7, sy: 1.15, sz: .6 }); p.cone(s * .82, .74, .3, .09, .3, WHITE, { seg: 4 }); for (let i = 0; i < 3; i++) { que(p, [s * .3, .26, -.2 + i * .17], [s * .68, .3, -.24 + i * .2], .045, c, 3); que(p, [s * .68, .3, -.24 + i * .2], [s * .82, .0, -.26 + i * .22], .04, c, 3); } } p.box(0, .24, .36, .18, .04, .05, INK); };

  // ================================================================ dao1: đào kho báu
  const V1 = ['Con chạm để đào thật nhanh nhé!', 'Ơ, toàn đồ linh tinh thôi!', 'Kho báu đây rồi! Oa!'], E1 = ['Tap to dig, dig, dig!', 'Oh! That is so silly!', 'Treasure! You found it!'].map(EN);
  const LINHTINH = [
    p => { p.cyl(0, 0, .0, .34, .16, '#e0a020', { seg: 10, sz: 1.5 }); p.soft(0, .1, .16, .62, .5, 1.0, '#ffd23f', { b: .2 }); p.cyl(0, .35, -.14, .32, 1.0, '#ffd23f', { seg: 10, r2: .38, open: true }); p.cyl(0, 1.3, -.14, .42, .14, '#e0a020', { seg: 10 }); p.cyl(0, 1.42, -.14, .32, .03, '#7a5a20', { seg: 9 }); p.ball(0, .5, .62, .1, '#ffffff', { seg: 6 }); },                      // ủng
    p => { for (let i = 0; i < 6; i++) p.cyl(0, .5 + i * .2, -.2, .3, .21, i % 2 ? '#ff7aa8' : '#ffffff', { seg: 9 }); p.ball(0, .36, -.18, .34, '#4db8f0', { seg: 9 }); p.ball(0, .26, .22, .3, '#ff7aa8', { seg: 9, sz: 1.5 }); p.ball(0, .26, .52, .27, '#4db8f0', { seg: 9 }); p.ball(.1, .5, .42, .12, '#ffd2a6', { seg: 6 }); for (const [x, y, z, r] of [[.6, 1.5, 0, .16], [.85, 1.9, .1, .22], [.6, 2.35, 0, .14], [-.6, 1.8, 0, .18], [-.8, 2.25, .1, .13]]) p.ball(x, y, z, r, '#b6d96a', { seg: 7, flat: 1 }); },           // tất thối bốc khói
    p => { p.cyl(0, .75, 0, .62, .75, '#ff6a8a', { seg: 12, r2: .55, sz: .7 }); for (const s of [-1, 1]) p.cyl(s * .36, .0, 0, .42, .85, '#ff6a8a', { seg: 10, r2: .34, rz: -s * .16 }); p.cyl(0, 1.42, 0, .58, .16, '#ffffff', { seg: 12, sz: .72 }); for (const [x, y, z] of [[-.4, .4, .4], [.35, .25, .44], [0, 1, .42], [-.42, 1.1, .3], [.42, .8, .36], [.5, .3, -.3]]) p.ball(x, y, z, .11, '#ffffff', { seg: 6, sz: .5 }); },            // quần đùi chấm bi
    p => { p.ball(0, .45, 0, .62, '#ffd23f', { seg: 11, sy: .72, sz: 1.15 }); p.ball(0, 1.05, .34, .42, '#ffdc55', { seg: 10 }); p.ball(0, .97, .76, .22, '#ff8c2e', { seg: 8, sy: .42, sz: 1.1 }); mat2(p, .17, 1.18, .64, .1); p.cone(0, .55, -.62, .2, .4, '#ffd23f', { seg: 6, rx: -.8 }); for (const s of [-1, 1]) p.ball(s * .55, .52, -.05, .3, '#f5bd22', { seg: 7, sx: .4, sz: 1.2 }); },        // vịt cao su
    p => { p.ball(0, .55, 0, .58, '#7ccbc3', { seg: 11, sy: .85 }); p.cyl(0, .95, 0, .34, .12, '#fff3df', { seg: 10 }); p.ball(0, 1.16, 0, .12, RED, { seg: 7 }); que(p, [.45, .5, 0], [.95, .95, 0], .12, '#7ccbc3', 7); p.ring(-.62, .6, 0, .28, .07, '#7ccbc3', { seg: 10 }); mat2(p, .2, .68, .46, .11); p.ball(0, .42, .54, .1, '#c94f75', { seg: 6, sy: .6 }); },                         // ấm trà có mặt
  ];
  const xeng = p => { p.cyl(0, -.6, 0, .055, 1.5, WOOD2, { seg: 6 }); p.box(0, .86, 0, .42, .1, .1, RED); p.soft(0, -1.15, .02, .5, .66, .1, '#a9b0c4', { b: .04 }); };
  const ruongDay = p => { p.box(0, 0, 0, 2.6, 1.15, 1.7, '#a9662f'); for (const y of [.12, .62]) p.box(0, y, 0, 2.66, .4, 1.76, '#bd7a3e'); for (const x of [-1.1, 0, 1.1]) p.box(x, 0, 0, .28, 1.17, 1.84, GOLD); p.box(0, 1.1, 0, 2.75, .16, 1.86, GOLD); p.ball(0, 1.2, 0, 1.12, GOLD, { seg: 11, sy: .28, sz: .62 }); for (let i = 0; i < 8; i++) p.cyl(cos(i * 2.4) * .75, 1.42 - i * .012, sin(i * 2.4) * .4, .22, .07, i % 2 ? '#ffe58a' : GOLD, { seg: 8, rx: .3 * sin(i * 3), rz: .3 * cos(i * 2) }); p.box(0, .5, .94, .5, .5, .14, '#ffdc6b'); p.ball(0, .75, 1.02, .1, INK, { seg: 6 }); };
  const ruongNap = p => { luoi(p, (u, v) => { const a = u * PI; return [(v - .5) * 2.6, sin(a) * .72, .88 - cos(a) * .88]; }, 8, 1, '#b06f36'); for (const x of [-1.1, 0, 1.1]) luoi(p, (u, v) => { const a = u * PI; return [x + (v - .5) * .3, sin(a) * .77, .88 - cos(a) * .92]; }, 8, 1, GOLD); for (const s of [-1, 1]) luoi(p, (u, v) => { const a = u * PI; return [s * 1.3, sin(a) * .72 * v, .88 - cos(a) * .88 * v]; }, 8, 1, '#8f5528'); };
  C.toy({
    id: 'dao1', block: 'dao', at: [-1, 57.6], icon: '⛏️', name: 'Đào kho báu', kid: 'both', r: 4.2, lines: () => [...V1, ...E1],
    async run(m, y) {
      const say = noi(m, G.KID === 'bean' ? E1 : V1), B = C.VUNG.dao, X = B.x - 1, Z = B.z + 57, K = haiBe(m), st = { ho: 0, dich: 0, vung: [0, 0], cam: 1, rung: 0 };
      m.freeze(true); m.shot({ x: X, z: Z - .4, y: 1.7, yaw: .18, dist: 13, pitch: .3 }); pal.spot = { x: X + 2.3, z: Z + .3 }; await m.walk(X - 2.3, Z + .3); K.forEach((k, i) => { k.tu(); k.x = X + (i ? 2.3 : -2.3); k.z = Z + .3; k.yaw = i ? -1.35 : 1.35; });
      // hố, vành cát, hai cái xẻng
      const ho = m.prop(p => { p.cyl(0, -.1, 0, 1.45, .13, '#c39a5c', { seg: 18, sz: .78 }); p.cyl(0, -.08, 0, 1.15, .14, '#8a6438', { seg: 16, sz: .76 }); p.cyl(0, -.06, 0, .8, .14, '#5e4226', { seg: 14, sz: .74 }); }, X, .11, Z, { shadow: false }).g;
      const vanh = m.prop(p => { for (let i = 0; i < 13; i++) { const a = i * .483 + .1; p.ball(cos(a) * 1.55, -.05, sin(a) * 1.2, .42 + (i % 3) * .08, i % 2 ? SAND : '#e2bd78', { seg: 7, sy: .62 }); } }, X, 0, Z, { shadow: false }).g;
      const xe = K.map(() => m.prop(xeng, 0, -9, 0, { shadow: false }).g); xe.forEach(g => { g.rotation.order = 'YXZ'; });
      loop(m, t => {
        if (st.dich > st.ho) st.ho = Math.min(st.dich, st.ho + .012); const s = Math.max(.001, st.ho), r = st.rung * sin(t * 50) * .05; ho.scale.set(s, 1, s); vanh.scale.set(.55 + s * .45, s, .55 + s * .45); vanh.position.x = X + r; ho.visible = vanh.visible = s > .01;
        K.forEach((k, i) => { const g = xe[i], v = st.vung[i], sy = sin(k.yaw), cy = cos(k.yaw), r = k.a.rig; g.visible = st.cam > .02; if (!g.visible) return; g.position.set(k.x + sy * .74, lerp(1.0, 1.5, v) + k.y, k.z + cy * .74); g.rotation.set(lerp(-.3, -1.45, v), k.yaw, 0); g.scale.setScalar(st.cam); r.armL.rotation.x = r.armR.rotation.x = lerp(-.95, -1.75, v); r.armR.rotation.z = .25; r.armL.rotation.z = -.25; });
      });
      const cat = hat(m, [giot(SAND), giot('#e2bd78'), giot('#d3a964')], 90, 15, { san: .06 }), sap = hat(m, [sao(GOLD), sao('#ff8fb8'), sao('#7ae0ff')], 45, 5, { xoay: 4 }); let want = 0; cham(m, () => { want++; }); say(0);
      const xuc = async i => {        // một nhát xẻng: cắm, hất, cát bay qua vai
        const ms = want > 0 ? 250 : 420; if (want > 0) want--; const k = K[i]; st.dich = Math.min(1.12, st.dich + .19); noise(.12, 1500, .22); await thang(m, ms * .45, u => { st.vung[i] = -.25 * sin(u * PI); k.y = -.0; }); note(130 + Math.random() * 50, .1, 'triangle', .16, 90);
        cat(9, () => ({ x: X + (i ? .5 : -.5), y: .5, z: Z + .1, vx: (i ? 1 : -1) * rnd(1.4, 4.6), vy: rnd(4.5, 8.5), vz: rnd(-1.6, 2.4), l: rnd(1.2, 1.9), s: rnd(.6, 1.2) })); await thang(m, ms * .55, u => { st.vung[i] = sin(u * PI); k.y = sin(u * PI) * .22; });
      };
      const TOI = [[-3.7, 2.7], [4.1, 2.6], [-.5, 3.3]], do3 = LINHTINH.map((v, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, 2 + Math.floor(Math.random() * 2)).map(a => a[1]), ra = [];
      for (let v = 0; v < do3.length; v++) {
        for (let n = 0; n < 2; n++) await Promise.all([xuc(0), nghi(m, .13).then(() => xuc(1))]);
        // hất ra một món linh tinh, rơi bịch, nảy kêu chít chít
        const g = m.prop(LINHTINH[do3[v]], X, -2, Z).g, [tx, tz] = TOI[v], q = ra.push({ g, t: 1e9 }); note(260, .4, 'sine', .25, 900); G.sfx('pop'); K.forEach(k => k.dang('cheer')); st.cam = 0; if (!v) sau(450, () => say(1));
        await thang(m, 900, u => { g.position.set(X + tx * u, Y0 + lerp(-1, .02, Math.min(1, u * 3)) + 17 * u * (1 - u), Z + tz * u); g.rotation.set(-u * 4 * PI, .3 * u, u * 2 * PI); g.scale.setScalar(.5 + .6 * u); }); ra[q - 1].t = C.now; noise(.12, 900, .25); note(900, .09, 'square', .07, 1500); sau(110, () => note(1300, .09, 'square', .06, 800)); cat(6, () => ({ x: X + tx, y: .2, z: Z + tz, vx: rnd(-2, 2), vy: rnd(2, 4), vz: rnd(-1, 1), l: .9, s: .6 }));
        await nghi(m, .75); K.forEach(k => k.dang()); st.cam = 1;
      }
      loop(m, t => ra.forEach(a => { const u = t - a.t; if (u < 0) return; const k = Math.exp(-u * 3.5) * sin(u * 20) * .35 + sin(t * 6) * .04; a.g.scale.set(1.1 * (1 - k * .6), 1.1 * (1 + k), 1.1 * (1 - k * .6)); }));
      // xẻng chạm cộp! đất rung, rương trồi lên
      await Promise.all([xuc(0), nghi(m, .1).then(() => xuc(1))]); note(420, .12, 'square', .16, 380); note(210, .2, 'triangle', .3, 180); G.sfx('tap'); st.cam = 0; await nghi(m, .45);
      const R = nhom(m), than = hinh(m, R, ruongDay), nap = hinh(m, R, ruongNap, 0, 1.24, -.88); R.position.set(X, -3, Z); R.scale.setScalar(1.05); C.shadow(R, 1.7); const lon = { ho: st.ho };
      K.forEach((k, i) => { bo(nhay(m, k, X + (i ? 3.1 : -3.1), 0, Z + .9, .9, 420, i ? -.7 : .7)); }); sau(400, () => K.forEach(k => k.on && k.dang('idle')));
      noise(1.3, 180, .5); note(60, 1.3, 'sawtooth', .16, 130); await thang(m, 1300, u => { st.rung = 1 - u * .3; st.dich = st.ho = lerp(lon.ho, 1.35, u); R.position.set(X + sin(u * 90) * .07, Y0 + lerp(-2.4, -.05, muot(u)), Z); R.rotation.z = sin(u * 50) * .05 * (1 - u); if (Math.random() < .5) cat(2, () => ({ x: X + rnd(-1.4, 1.4), y: .2, z: Z + rnd(-.6, 1), vx: rnd(-3, 3), vy: rnd(3, 7), vz: rnd(-1, 2.5), l: 1.3, s: rnd(.6, 1.2) })); }); st.rung = 0; R.rotation.z = 0;
      for (let i = 0; i < 3; i++) { note(300 + i * 60, .1, 'square', .1); await thang(m, 170, u => { nap.rotation.x = -.16 * sin(u * PI); R.position.y = Y0 - .05 + sin(u * PI) * .18; }); }
      await nghi(m, .25); const tien = hat(m, [xu], 64, 13, { san: .12, xoay: 7 }), loai = khac('dao1', 3), s2 = say(2); G.sfx('win'); [523, 659, 784, 1047].forEach((f, i) => sau(i * 80, () => note(f, .25, 'triangle', .2)));
      const den = m.prop(p => { for (let i = 0; i < 9; i++) p.cone(sin(i * .7) * .5, .2, 0, .34, 4.6, i % 2 ? '#fff3a0' : '#ffe27a', { seg: 4, rz: (i - 4) * .3, flat: 1, rx: PI * 0 }); }, X, 1.2, Z - .7, { shadow: false }).g; den.scale.setScalar(.001);
      K.forEach(k => k.dang('cheer')); const phun = n => tien(n, () => ({ x: R.position.x + rnd(-.6, .6), y: R.position.y + 1.2, z: Z + .1, vx: rnd(-3.8, 3.8), vy: rnd(6, 11.5), vz: rnd(-.8, 3), l: rnd(2.4, 4), s: rnd(.8, 1.2) })); await thang(m, 420, u => { const e = u < .7 ? u / .7 * 1.12 : 1.12 - .12 * (u - .7) / .3; nap.rotation.x = -1.95 * e; den.scale.set(muot(u), muot(u), 1); if (Math.random() < .7) phun(2); });
      bo(thang(m, 700, u => { den.scale.set(1 - u * .999, 1 + u * .2, 1); den.visible = u < .98; })); const mu = K.map(k => doi(m, k, vuongMien, { lun: .16 }));
      if (loai === 0) {       // cua vua đội vương miện nhảy múa trên đống vàng
        const cua = m.prop(p => { cuaCon('#ff6b4f')(p); p.at(0, .82, .02, 0, q => { q.cyl(0, 0, 0, .2, .16, GOLD, { seg: 8, r2: .24 }); for (let i = 0; i < 5; i++) q.cone(sin(i * 1.257) * .2, .14, cos(i * 1.257) * .2, .07, .2, GOLD, { seg: 4 }); }); }, X, 0, Z, { s: 1.5 }).g; let e = 0; loop(m, t => { const b = t * 7.4; cua.position.set(X + sin(b / 2) * .5, Y0 + 1.5 * e + abs(sin(b)) * .4 * e, Z + .15); cua.rotation.set(0, sin(b / 4) * .5, sin(b) * .22); cua.scale.setScalar(1.5 * e + .001); }); bo(thang(m, 350, u => { e = u * (1 + .5 * sin(u * PI)); }));
        const NH = [392, 392, 523, 392, 659, 523, 784, 659]; for (let i = 0; i < 8; i++) { note(NH[i], .16, 'square', .08); note(NH[i] / 2, .2, 'triangle', .18); phun(3); K.forEach((k, j) => { bo(nhay(m, k, k.x, 0, k.z, .8, 330, (j ? -.6 : .6) + (i % 4 === 3 ? 0 : (i % 2 ? .5 : -.5)))); if (i === 3) bo(thang(m, 420, u => { k.rz = 0; })); }); if (i % 2) G.sfx('tap'); await nghi(m, .42); }
        sap(16, () => ({ x: X, y: 2.6, z: Z, vx: rnd(-4, 4), vy: rnd(1, 6), vz: rnd(-1, 3), l: 1.5, s: 1.1 })); await thang(m, 380, u => { e = 1 - u; });
      } else if (loai === 1) {   // chùm bóng bay nhấc bổng cả rương lên trời, vàng rơi như mưa
        const MB = ['#ff6a8a', '#4db8f0', '#ffd23f', '#7ed957', '#b48cff', '#ff9f43'], bong = hinh(m, R, p => MB.forEach((c, i) => { const a = i * 1.047, x = sin(a) * (i % 2 ? 1.5 : .9), z = cos(a) * .8, h = 4.2 + (i % 3) * .75; que(p, [x * .3, 1.2, z * .3], [x, h, z], .025, '#ffffff', 3); p.ball(x, h + .75, z, .72, c, { seg: 11, sy: 1.18 }); p.cone(x, h - .12, z, .12, .2, c, { seg: 5 }); p.ball(x - .24, h + 1.05, z + .52, .14, '#ffffff', { seg: 6, flat: 1 }); })); note(300, .7, 'sine', .16, 800); await thang(m, 550, u => { const e = muot(u) * (1 + .25 * sin(u * PI)); bong.scale.setScalar(Math.max(.001, e)); if (Math.random() < .4) phun(1); }); await nghi(m, .3);
        m.shot({ x: X, z: Z - 2, y: 5.2, yaw: .18, dist: 19, pitch: .06 }); K.forEach(k => k.dang('wave')); noise(2.4, 700, .1); note(330, 2.6, 'sine', .1, 990); let g0 = C.now; await thang(m, 3600, u => { const e = u * u * .8 + u * .2; R.position.y = Y0 + 15 * e; R.position.x = X + sin(u * 7) * 1.1 * u; R.rotation.z = sin(u * 9) * .16; R.rotation.y = sin(u * 4) * .4; if (C.now > g0) { g0 = C.now + .09; phun(1); if (Math.random() < .35) note(1200 + rnd(0, 700), .08, 'sine', .06); } }); await thang(m, 500, u => { R.scale.setScalar(1.05 * (1 - u) + .001); }); R.visible = false; sap(20, () => ({ x: R.position.x, y: R.position.y + 2, z: Z, vx: rnd(-6, 6), vy: rnd(-3, 5), vz: rnd(-2, 2), l: 1.4, s: 1.5 })); G.sfx('star'); await nghi(m, .7);
      } else {                    // pháo hoa phun từ rương
        m.shot({ x: X, z: Z - 2, y: 5.4, yaw: .18, dist: 19, pitch: .07 }); for (let i = 0; i < 6; i++) { const tx = (i % 2 ? 1 : -1) * rnd(1, 5), ty = rnd(5.5, 8.2), g = m.prop(p => { p.cyl(0, -.5, 0, .14, .8, RED, { seg: 7 }); p.cone(0, .3, 0, .2, .4, GOLD, { seg: 7 }); p.cone(0, -.5, 0, .16, .6, '#ff9440', { seg: 6, rx: PI, flat: 1 }); }, X, 0, Z, { shadow: false }).g; note(400, .4, 'sine', .12, 1500); await thang(m, 400, u => { const e = 1 - (1 - u) ** 2; g.position.set(X + tx * u, 1.6 + ty * e, Z - 2.4 * u); g.rotation.z = -tx * .1; }); g.visible = false; noise(.3, 1500, .3); note(150, .18, 'triangle', .3, 60); sap(14, k => ({ x: X + tx, y: 1.6 + ty, z: Z - 2.4, vx: cos(k * .449) * rnd(3.4, 5), vy: sin(k * .449) * rnd(3.4, 5) + 1.4, vz: rnd(-1, 1), l: rnd(1, 1.5), s: rnd(1.2, 1.8) })); if (i % 2) phun(5); K.forEach((k, j) => bo(nhay(m, k, k.x, 0, k.z, 1, 400))); } await nghi(m, .9);
      }
      await s2; m.shot({ x: X, z: Z + .6, y: 1.8, yaw: .12, dist: 11, pitch: .2 }); K.forEach(k => { k.yaw = .1; k.dang('cheer'); }); await nghi(m, 1.3); await thang(m, 450, u => { const e = 1 - muot(u); st.dich = 0; st.ho = 1.35 * e; if (R.visible) { R.position.y = Y0 - 2.4 * (1 - e); if (u > .98) R.visible = false; } ra.forEach(a => { a.t = 1e9; a.g.scale.setScalar(Math.max(.001, 1.1 * e)); }); mu.forEach(q => { q.co = e; }); }); K.forEach(k => { k.dang(); k.on = false; });
    },
  });

  // ================================================================ dao2: hang cười nuốt ụp rồi ợ ra bong bóng
  const V2 = ['Nhảy lên lưỡi cho hang cười nào!', 'Ợ! Hai bé nằm trong bong bóng rồi!', 'Bụp! Mũ rơi trúng đầu kìa!'], E2 = ['Jump on the big tongue!', 'Burp! You are in a bubble!', 'Pop! Silly hats for you!'].map(EN);
  const HX = 50, HZ = 37, HY = -.78, LX = (x, z) => HX + x * cos(HY) + z * sin(HY), LZ = (x, z) => HZ - x * sin(HY) + z * cos(HY);     // toạ độ theo đầu lâu: z ra trước miệng
  const MU2 = [muCuop, vuongMien, cuaCon('#ff6b4f'),
    p => { p.ball(0, .42, 0, .46, '#b07be0', { seg: 11, sy: 1.05 }); mat2(p, .17, .5, .36, .13); p.ball(0, .28, .43, .08, '#6d3f8f', { seg: 6 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; que(p, [sin(a) * .3, .14, cos(a) * .3], [sin(a) * .62, .0, cos(a) * .62], .1, '#b07be0', 5); p.ball(sin(a) * .7, .05, cos(a) * .7, .1, '#d3aef5', { seg: 6 }); } },      // bạch tuộc con
    p => { p.cyl(0, 0, 0, .5, .16, '#f5bd5a', { seg: 12 }); p.ball(0, .14, 0, .44, '#ff9fc0', { seg: 10, sy: .8 }); p.ball(.05, .42, 0, .33, '#ffd0de', { seg: 9, sy: .8 }); p.ball(0, .68, 0, .22, '#ffffff', { seg: 8 }); p.ball(0, .9, 0, .13, RED, { seg: 7 }); for (let i = 0; i < 7; i++) p.box(cos(i * .9) * .38, .28 + (i % 3) * .1, sin(i * .9) * .38, .05, .13, .05, ['#4db8f0', '#ffd23f', '#7ed957'][i % 3], { rz: i }); }];           // bánh kem
  C.toy({
    id: 'dao2', block: 'dao', at: [42.6, 44.6], icon: '👅', name: 'Chọc hang cười', kid: 'both', r: 4.4, lines: () => [...V2, ...E2],
    async run(m, y) {
      const T = window.THREE, say = noi(m, G.KID === 'bean' ? E2 : V2), B = C.VUNG.dao, wx = (x, z) => B.x + LX(x, z), wz = (x, z) => B.z + LZ(x, z), K = haiBe(m), st = { cuoi: 0, mi: 0, nay: -9, rut: 0, mat: 0, song: .1, cy: 5.6 };
      m.freeze(true); const cam = { x: wx(0, 6), z: wz(0, 6), y: 5.6, yaw: HY - .2, dist: 18.5, pitch: .13 }; m.shot(cam); pal.spot = { x: wx(1, 9), z: wz(1, 9) }; await m.walk(wx(-1, 9), wz(-1, 9)); K.forEach((k, i) => { k.tu(); k.x = wx(i ? 1 : -1, 9); k.z = wz(i ? 1 : -1, 9); k.yaw = HY; });
      // lưỡi biết uốn, mí mắt, má hồng, mắt bé trong hang
      const H = nhom(m); H.position.set(B.x + HX, Y0, B.z + HZ); H.rotation.y = HY; const N = 9, luoiG = Array.from({ length: N }, (_, i) => hinh(m, H, p => { const w = i === N - 1 ? 1.25 : i === N - 2 ? 1.65 : 1.85; p.soft(0, -.2, 0, w * 2, .42, .92, i % 2 ? '#ff9fb2' : '#ffaebd', { b: .16 }); p.box(0, .205, 0, .16, .03, .8, '#f27f98'); }, 0, 0, 5.2 + i * .75));
      const mi = hinh(m, H, p => p.ball(0, 0, 0, 1.72, '#e5dabd', { seg: 13, sz: .62, sy: 1 }), -2.5, 9.05, 5.0), mi2 = hinh(m, H, p => { for (let i = 0; i < 6; i++) { const a = PI + .4 + i * .47; p.ball(cos(a) * 1.05, .5 + sin(a) * .8, 1.02, .13, INK, { seg: 6 }); } p.ball(0, -.55, 0, .01, INK, { seg: 4 }); }, -2.5, 9.05, 5.05), toi = hinh(m, H, p => { for (const s of [-1, 1]) for (const e of [-1, 1]) { p.ball(s * 1.05 + e * .24, 0, 0, .2, '#ffffff', { seg: 8, sz: .4, flat: 1 }); p.ball(s * 1.05 + e * .24, 0, .07, .1, INK, { seg: 6, sz: .5, flat: 1 }); } }, 0, 2.5, 5.1);
      const vang = hat(m, [xu, giot('#ff5d7a'), xu, giot('#4cc3e8')], 48, 13, { san: .12, xoay: 7 }), bot = hat(m, [giot('#e8fbff'), giot('#c9f2ff'), giot('#ffd9ee')], 60, -1.1, { lac: 1 }), sang = hat(m, [sao(GOLD), sao('#ff8fb8'), sao('#7ae0ff')], 30, 5, { xoay: 4 });
      loop(m, t => {
        const u = t - st.nay, r = st.rut; luoiG.forEach((g, i) => { const z = 5.2 + i * .75 * (1 - r * .9), q = i / N; g.position.set(sin(t * 3 + i) * .05, .12 + (sin(t * 2.6 - i * .9) * .5 + .5) * st.song * q + (u < 1.2 ? Math.exp(-u * 3) * sin(u * 16 - i * .9) * .32 * q : 0) + r * q * 1.5 * (1 - r) * 3, z); g.rotation.x = -r * (1 - r) * 3 * q; g.scale.setScalar(Math.max(.001, r > .97 ? 0 : 1)); });
        mi.scale.set(1, 1, Math.max(.001, st.mi)); mi.visible = mi2.visible = st.mi > .3; mi2.scale.setScalar(Math.min(1, st.mi)); toi.visible = st.mat > .02; toi.scale.set(1, Math.max(.001, st.mat * (sin(t * 2.3) > .93 ? .12 : 1)), 1); toi.position.x = sin(t * 2) * .16; toi.position.y = 2.4 + abs(sin(t * 5)) * .1;
        cam.y = st.cy + st.cuoi * sin(t * 34) * .09;
      });
      const haha = n => { for (let i = 0; i < 4 + n; i++) sau(i * 120, () => note((i % 2 ? 175 : 208) + n * 16, .11, 'triangle', .3, (i % 2 ? 140 : 165) + n * 16)); };
      let want = 0; cham(m, () => { want++; }); const s0 = say(0); await nghi(m, .5);
      for (let n = 0; n < 4; n++) {
        const h = want ? 2.7 : 1.5, lon = want > 0 && n > 0; if (want) { want = Math.max(0, want - 2); G.sfx('star'); } K.forEach(k => k.dang('cheer')); G.sfx('pop'); note(200 + n * 60, .3, 'sine', .2, 480 + n * 90); const z0 = 9 - n * .75, z1 = z0 - .75, ms = 420 + h * 110;
        await thang(m, ms, u => K.forEach((k, i) => { const s = i ? 1 : -1, x = lerp(n % 2 ? -s : s, n % 2 ? s : -s, muot(u)), z = lerp(z0, z1, u) + (i ? 1 : -1) * sin(u * PI) * .8; k.x = wx(x, z); k.z = wz(x, z); k.y = .4 + 4 * (h + i * .3) * u * (1 - u); k.rx = lon ? (i ? -1 : 1) * 2 * PI * muot(u) : 0; })); K.forEach(k => { k.rx = 0; k.dang(); });
        st.nay = C.now; note(110, .16, 'sine', .35, 70); haha(n); vang(5 + n * 2, () => ({ x: wx(rnd(-1.5, 1.5), 5.4), y: rnd(1, 2.4), z: wz(rnd(-1.5, 1.5), 5.4), vx: sin(HY) * rnd(2, 6) + rnd(-2, 2), vy: rnd(3, 7), vz: cos(HY) * rnd(2, 6) + rnd(-2, 2), l: rnd(1.8, 2.8), s: rnd(.8, 1.2) })); bo(thang(m, 620, u => { st.cuoi = sin(u * PI) * (.6 + n * .3); st.mi = Math.min(1, sin(u * PI) * 1.8); })); st.song = .1 + n * .08; await nghi(m, .42);
      }
      // ụp! lưỡi cuộn hai bé vào miệng
      await Promise.race([s0, nghi(m, .9)]); K.forEach(k => k.dang('wave')); note(700, .5, 'sine', .22, 130); noise(.5, 500, .3); await thang(m, 620, u => { const e = u * u; st.rut = e; K.forEach((k, i) => { const x = (i ? 1 : -1) * (1 - u * .4), z = lerp(6, 2.6, e); k.x = wx(x, z); k.z = wz(x, z); k.y = .4 + sin(u * PI) * 1.2; k.co = 1 - e * .45; k.rz = sin(u * 12) * .12; }); });
      K.forEach(k => { k.co = .02; k.rz = 0; k.y = 1; }); note(90, .3, 'triangle', .4, 55); cam.dist = 14; st.cy = 4.4; await nghi(m, .25); bo(thang(m, 200, u => { st.mat = u; }));
      for (let i = 0; i < 4; i++) { note(i % 2 ? 190 : 150, .12, 'square', .1, i % 2 ? 150 : 190); noise(.09, 1100, .16); vang(3, () => ({ x: wx(rnd(-2, 2), 5.4), y: 2, z: wz(0, 5.4), vx: sin(HY) * 3 + rnd(-3, 3), vy: rnd(3, 6), vz: cos(HY) * 3 + rnd(-3, 3), l: 2, s: .8 })); await thang(m, 330, u => { st.mi = i % 2 ? sin(u * PI) : 0; st.cuoi = sin(u * PI) * .7; }); }
      // phồng… Ợ!
      note(70, .9, 'sawtooth', .1, 160); await thang(m, 800, u => { st.cuoi = u * 1.6; st.mi = u; st.mat = 1 - Math.max(0, u - .7) / .3; }); st.mat = 0; st.cuoi = 0; note(120, .75, 'sawtooth', .28, 48); noise(.6, 300, .35); say(1); cam.dist = 20;
      const V = (x, h, z) => new T.Vector3(wx(x, z), h, wz(x, z)), dao = pick([1, -1]), d = new T.CatmullRomCurve3([V(0, 2.8, 5), V(0, 4.2, 9), V(-6 * dao, 7.4, 12.5), V(-3 * dao, 10.6, 17), V(5 * dao, 9.6, 16.5), V(7 * dao, 6.6, 12), V(1.5 * dao, 4.4, 11.5), V(0, 2.75, 12.6)], false, 'centripetal'), Q = new T.Vector3();
      const vo = new T.Mesh(new T.SphereGeometry(2.45, 28, 18), new T.MeshPhongMaterial({ color: '#c8f1ff', transparent: true, opacity: .17, shininess: 120, specular: '#ffffff', depthWrite: false, side: T.DoubleSide })), BB = nhom(m); BB.add(vo); vo.renderOrder = 4; m.clean(() => { vo.geometry.dispose(); vo.material.dispose(); }); hinh(m, BB, p => { for (let i = 0; i < 6; i++) p.ball(-1.7 + i * .14, 1.0 + i * .17 - i * i * .004, 1.15 + i * .035, .13 + (i === 2 || i === 3 ? .05 : 0), '#ffffff', { seg: 6, flat: 1 }); p.ball(1.35, -1.2, 1.5, .13, '#ffffff', { seg: 6, flat: 1 }); });
      const bb = { s: .1, nay: 0, u: 0, lon: 0, vx: 0 }, kieu = khac('dao2', 3); let nayT = -9, soNay = 0; K.forEach(k => k.dang('cheer')); want = 0;
      loop(m, t => {
        if (!BB.visible) return; d.getPointAt(clamp(bb.u, 0, 1), Q); const n = t - nayT, w = n < 1 ? Math.exp(-n * 4) * sin(n * 22) * .14 : 0; Q.y += (n < .9 ? sin(n / .9 * PI) * 1.4 * Math.min(1, soNay) : 0) + sin(t * 1.7) * .16; BB.position.copy(Q); BB.scale.set(bb.s * (1 + w + sin(t * 3.1) * .025), bb.s * (1 - w + sin(t * 3.7) * .025), bb.s * (1 + w)); BB.rotation.y = C.view.yaw;
        K.forEach((k, i) => { const a = i * PI + (kieu === 0 ? t * 1.3 : sin(t * .9) * .5), r = .85 * bb.s; k.co = Math.max(.02, bb.s * .92); k.x = Q.x + cos(a + .8) * r; k.z = Q.z - sin(a + .8) * r * .7; k.y = Q.y - Y0 - 1.12 * bb.s + (kieu === 2 ? sin(t * 2.6 + i * PI) * .3 : 0); k.yaw = HY + sin(t * 1.4 + i) * .5; k.rx = kieu === 1 ? (i ? -1 : 1) * t * 1.5 : 0; k.rz = sin(t * 2.1 + i * 2) * .26; });
        cam.x = lerp(wx(0, 7), Q.x, .4); cam.z = lerp(wz(0, 7), Q.z, .4); cam.y = st.cy = lerp(5.2, Q.y, .55);
      });
      cham(m, () => { if (C.now - nayT < .5 || !BB.visible || bb.u > .93) return; nayT = C.now; soNay = 1; note(500, .25, 'sine', .22, 1100); bot(7, () => ({ x: Q.x + rnd(-2, 2), y: Q.y + rnd(-2, 1), z: Q.z + rnd(-1, 2), vx: rnd(-1.5, 1.5), vy: rnd(.5, 2), vz: rnd(-1, 1), l: rnd(1.4, 2.4), s: rnd(.6, 1.5) })); });
      bot(16, () => ({ x: wx(rnd(-1, 1), 5.6), y: rnd(1.6, 3.6), z: wz(rnd(-1, 1), 5.6), vx: sin(HY) * rnd(1, 5) + rnd(-1.5, 1.5), vy: rnd(.4, 2), vz: cos(HY) * rnd(1, 5) + rnd(-1.5, 1.5), l: rnd(2, 3.4), s: rnd(.7, 1.9) })); bo(thang(m, 700, u => { bb.s = lerp(.1, 1, muot(u)) * (1 + .15 * sin(u * PI)); st.mi = 1 - u; }));
      let kt = C.now; const NO = [523, 587, 659, 784, 880, 1047]; await thang(m, 9200, u => { bb.u = muot(u) * .55 + u * .45; if (C.now > kt) { kt = C.now + .42; note(pick(NO), .5, 'sine', .07); bot(1, () => ({ x: Q.x + rnd(-1, 1), y: Q.y - 2, z: Q.z, vx: rnd(-.6, .6), vy: .2, vz: rnd(-.5, .5), l: 2.4, s: rnd(.6, 1.3) })); } if (u > .4 && !soNay && u < .42) { nayT = C.now; soNay = 1; note(500, .25, 'sine', .18, 1000); } });
      // bụp!
      BB.visible = false; noise(.12, 2600, .5); note(900, .12, 'square', .1, 200); G.sfx('pop'); const X = Q.x, YY = Q.y, Z = Q.z; bot(20, () => ({ x: X + rnd(-2, 2), y: YY + rnd(-2, 2), z: Z + rnd(-1.5, 1.5), vx: rnd(-3, 3), vy: rnd(-1, 2), vz: rnd(-3, 3), l: rnd(.6, 1.2), s: rnd(.4, .9) })); sang(12, i => ({ x: X, y: YY, z: Z, vx: cos(i * .52) * 5, vy: sin(i * .52) * 5, vz: 1, l: .9, s: 1.2 }));
      cam.dist = 12; cam.yaw = HY - .05; cam.pitch = .2; cam.x = wx(0, 11.6); cam.z = wz(0, 11.6); st.cy = 2.5; const f = K.map(k => ({ x: k.x, y: k.y, z: k.z, rx: k.rx % (2 * PI), rz: k.rz })); await thang(m, 420, u => K.forEach((k, i) => { const s = i ? 1.25 : -1.25; k.co = 1; k.x = lerp(f[i].x, wx(s, 12.6), u); k.z = lerp(f[i].z, wz(s, 12.6), u); k.y = lerp(f[i].y, 0, u * u); k.rx = f[i].rx * (1 - u); k.rz = f[i].rz * (1 - u); k.yaw = HY; })); note(120, .16, 'sine', .3, 70); K.forEach(k => { k.rx = k.rz = 0; k.dang(); }); await thang(m, 260, u => K.forEach(k => { k.y = sin(u * PI) * .35; }));
      const a = Math.floor(Math.random() * 5), b2 = (a + 1 + Math.floor(Math.random() * 4)) % 5, mu = K.map((k, i) => doi(m, k, MU2[i ? b2 : a], { lun: .12, s: 1.1, tick: (g, t) => { g.rotation.z += sin(t * 5 + i) * .07; } })), s2 = say(2); await nghi(m, .7); haha(3); K.forEach(k => k.dang('cheer')); bo(thang(m, 300, u => { st.rut = 1 - u; })); st.song = .35; bo(thang(m, 1500, u => { st.cuoi = sin(u * PI); st.mi = Math.min(1, sin(u * PI) * 1.6); })); G.sfx('win');
      await s2; await nghi(m, .9); await thang(m, 350, u => { mu.forEach(q => { q.co = 1 - u; }); st.song = .1 * (1 - u); }); K.forEach(k => { k.dang(); k.on = false; });
    },
  });

  // ================================================================ dao3: thuyền bay vẹt kéo
  const V3 = ['Vẹt ơi, kéo thuyền bay lên nào!', 'Con chạm để vẹt quậy tưng bừng!', 'Ôi, cá nhảy lên đầu rồi!'], E3 = ['Up, up, up, parrots!', 'Tap! Make them go crazy!', 'A fish on your head!'].map(EN);
  const vThuyen = p => {      // mũi về +z
    const f = (a, b) => (u, v) => { const q = a + (b - a) * v, z = -2.3 + u * 5.1, k = Math.pow(Math.max(0, 1 - Math.max(0, (u - .4) / .6) ** 2), .55) * (u < .12 ? .82 + u * 1.5 : 1), h = 1.05 + Math.max(0, u - .6) * 1.7; return [cos(q * PI) * 1.32 * k, h - sin(q * PI) * (h + .12), z]; };
    luoi(p, f(0, .16), 9, 1, WHITE); luoi(p, f(.84, 1), 9, 1, WHITE); luoi(p, f(.16, .84), 9, 4, RED); p.cyl(0, .16, -2.26, .98, .1, '#c9443a', { seg: 12, rx: PI / 2, sz: .9 }); p.box(0, .5, .35, 2.2, .12, .55, WOOD2); p.box(0, .5, -1.15, 2.2, .12, .55, WOOD2);
    p.ball(0, 2.0, 2.75, .34, GOLD, { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .13, 2.06, 3.03, .06, INK, { seg: 5 }); p.ball(s * 1.02, .82, 1.35, .17, GOLD, { seg: 7, sx: .5 }); }
    que(p, [0, .6, -2.1], [0, 2.7, -2.35], .06, DARK, 5); p.box(0, 1.95, -2.75, .05, .72, .95, NAVY); for (const s of [-1, 1]) p.ball(s * .04, 2.34, -2.75, .2, '#ffffff', { seg: 8, sx: .2 });
  };
  const vVet = (c, c2) => p => { p.ball(0, .75, 0, .62, c, { seg: 10, sy: 1.2 }); p.ball(0, .72, .26, .44, '#fff0b8', { seg: 8, sy: 1.2, sz: .8 }); p.ball(0, 1.6, .08, .5, c, { seg: 11 }); mat2(p, .22, 1.7, .42, .16); p.ball(0, 1.5, .58, .2, '#ffb21f', { seg: 8, sy: 1.1 }); p.cone(0, 1.42, .72, .1, .24, '#e08a10', { seg: 5, rx: PI - .3 }); for (let i = 0; i < 3; i++) { que(p, [(i - 1) * .12, .35, -.35], [(i - 1) * .34, -.75, -.95], .11, [c2, GOLD, c][i], 4); p.cone(0, 1.95 + (i === 1 ? .06 : 0), .1 - i * .14, .09, .42, c2, { seg: 4, rx: -.3 - i * .3 }); } for (const s of [-1, 1]) p.ball(s * .22, .02, .16, .13, '#ff9440', { seg: 6, sz: 1.3 }); };
  const vCanh = (s, c, c2) => p => { p.ball(s * .62, 0, 0, .7, c, { seg: 9, sy: .16, sz: .62 }); p.ball(s * 1.2, 0, -.08, .55, c2, { seg: 8, sy: .15, sz: .6 }); for (let i = 0; i < 3; i++) p.ball(s * (.7 + i * .4), -.03, -.42 + i * .08, .17, GOLD, { seg: 5, sy: .3, sz: 2 }); };
  const VET = [['#e8503f', '#3f8fd8'], ['#2fae6a', '#ffd23f']], BX = 1, BZ = 4.6, vCa = c => p => { p.ball(0, 0, 0, .34, c, { seg: 9, sx: .6, sy: .9, sz: 1.5 }); p.cone(0, 0, -.42, .3, .45, c, { seg: 4, rx: -PI / 2, sx: .3 }); for (const s of [-1, 1]) { p.ball(s * .17, .08, .3, .09, '#ffffff', { seg: 6 }); p.ball(s * .22, .08, .34, .05, INK, { seg: 5 }); p.ball(s * .28, -.04, .02, .18, '#ffe27a', { seg: 5, sx: .3, sz: 1.3 }); } p.ball(0, -.02, .5, .08, '#ff8fa3', { seg: 5 }); };
  C.toy({
    id: 'dao3', block: 'dao', at: [46, -27], icon: '🦜', name: 'Thuyền bay vẹt kéo', kid: 'both', r: 4, lines: () => [...V3, ...E3],
    build(p) {      // thuyền con neo ở mép nước, hai chú vẹt đậu trên đầu thuyền ngủ gật
      p.cyl(-1.6, 0, 1.9, .16, 1.5, DARK, { seg: 5 }); p.ball(-1.6, 1.55, 1.9, .24, RED, { seg: 6 }); p.post(-1.6, 1.9, .3);
      p.part(BX, 0, BZ, q => q.at(0, 0, 0, -PI / 2, vThuyen), (g, t) => { g.position.y = -.05 + sin(t * 1.4) * .07; g.rotation.x = sin(t * 1.1) * .05; });
      VET.forEach(([c, c2], i) => p.part(BX + (i ? .75 : -1.45), 1, BZ, q => { q.ball(0, .75, 0, .62, c, { seg: 7, sy: 1.2 }); q.ball(0, .72, .26, .44, '#fff0b8', { seg: 5, sy: 1.2, sz: .8 }); q.ball(0, 1.6, .08, .5, c, { seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .6, .75, -.05, .36, c2, { seg: 5, sy: 1.6, sx: .5 }); q.box(s * .22, 1.62, .54, .24, .06, .06, INK); } q.ball(0, 1.5, .58, .2, '#ffb21f', { seg: 6, sy: 1.1 }); q.cone(0, 1.95, 0, .12, .4, c2, { seg: 4, rx: -.4 }); }, (g, t) => { const u = sin(t * 1.2 + i * 2); g.position.y = .52 + sin(t * 1.4) * .07; g.rotation.x = .1 + u * .12; g.rotation.z = sin(t * .8 + i) * .08; g.rotation.y = i ? .3 : -.3; }));
    },
    async run(m, y) {
      const T = window.THREE, say = noi(m, G.KID === 'bean' ? E3 : V3), B = C.VUNG.dao, X = B.x, Z = B.z, K = haiBe(m), st = { bank: 0, doc: 0, yaw: -PI / 2, lon: 0, xoay: 0, vo: .1, cao: 0, tay: 0, nhun: 0 };
      m.freeze(true); C.noCar = true; m.shot({ x: X + 46.4, z: Z - 23.6, y: 2.4, yaw: .25, dist: 13.5, pitch: .24 }); pal.spot = { x: X + 47.6, z: Z - 25.2 }; await m.walk(X + 45.2, Z - 25.2); P.yaw = pal.yaw = .2; const s0 = say(0);
      // thuyền thật thay cho thuyền neo
      y.parts.forEach(a => { a.g.visible = false; }); m.clean(() => y.parts.forEach(a => { a.g.visible = true; }));
      const O = nhom(m), G1 = new T.Group(); O.rotation.order = 'YXZ'; O.add(G1); O.position.set(X + 47, Y0, Z - 22.4); hinh(m, G1, vThuyen); C.shadow(O, 2);
      const vet = VET.map(([c, c2], i) => { const g = new T.Group(), s = i ? 1 : -1; G1.add(g); hinh(m, g, vVet(c, c2)); const L = hinh(m, g, vCanh(1, c, c2), .4, 1.05, -.05), R = hinh(m, g, vCanh(-1, c, c2), -.4, 1.05, -.05), day = [-1, 1].map(e => hinh(m, G1, p => p.cyl(0, 0, 0, .035, 1, '#e6cf9c', { seg: 4 }))); return { g, L, R, day, s }; });
      const A = new T.Vector3(), Bv = new T.Vector3(), up = new T.Vector3(0, 1, 0); let bay = 0;
      loop(m, t => {
        O.rotation.set(-st.doc, st.yaw + st.xoay, st.bank + st.lon); G1.position.y = st.nhun + (bay < .05 ? sin(t * 1.4) * .07 : 0);
        vet.forEach((v, i) => { const f = sin(t * lerp(5, 17, st.vo) + i * 1.3), e = muot(bay); v.g.position.set(lerp(v.s * .0, v.s * 1.35, e), lerp(.95, 4.7, e) + f * -.16 * e, lerp(i ? 1.9 : -1.9, .4 + v.s * .25, e)); v.g.rotation.set(.18 * e, lerp(i ? -.9 : .9, v.s * -.12, e), sin(t * 3 + i) * .1); v.L.rotation.z = lerp(-1.25, .1 + f * .85, e); v.R.rotation.z = -v.L.rotation.z; v.L.rotation.y = lerp(.8, 0, e); v.R.rotation.y = -v.L.rotation.y; v.day.forEach((d, j) => { const z = j ? -1.6 : 1.5; A.set(v.s * (j ? 1.2 : 1.15), 1.05, z); Bv.copy(v.g.position); Bv.y += .1; const L = Bv.sub(A).length(); d.visible = e > .1; d.position.copy(A); d.scale.set(1, L, 1); d.quaternion.setFromUnitVectors(up, Bv.normalize()); }); });
      });
      const quac = (k = 1) => { note(900 * k, .11, 'square', .07, 1500 * k); sau(140, () => note(1200 * k, .16, 'square', .07, 700 * k)); };
      const nuoc = hat(m, [giot('#ffffff'), giot('#8fe0f5'), giot('#5fc6ea')], 90, 14), long = hat(m, [sao(GOLD), sao('#ff8fb8'), p => p.ball(0, 0, 0, .3, '#e8503f', { seg: 6, sy: .12, sx: .4, flat: 1 }), p => p.ball(0, 0, 0, .3, '#2fae6a', { seg: 6, sy: .12, sx: .4, flat: 1 })], 48, 3, { xoay: 4 }), toe = (n, x, z, k = 1) => nuoc(n, () => ({ x: x + rnd(-1.4, 1.4) * k, y: .1, z: z + rnd(-1.4, 1.4) * k, vx: rnd(-4, 4) * k, vy: rnd(3, 8) * k, vz: rnd(-4, 4) * k, l: rnd(.7, 1.3), s: rnd(.7, 1.5) * k }));
      // hai bé nhảy vào thuyền
      quac(); await nghi(m, .5); const GHE = [new T.Vector3(0, .24, .35), new T.Vector3(0, .24, -1.15)], q = new T.Vector3();
      const ngoi = i => { G1.updateWorldMatrix(true, true); return G1.localToWorld(q.copy(GHE[i])); };
      for (let i = 0; i < 2; i++) { const k = K[i]; k.tu(); const p = ngoi(i); await nhay(m, k, p.x, p.y - Y0, p.z, 2, 620, st.yaw); k.dang('sit'); k.gan = true; toe(8, X + 47, Z - 21.4, .6); noise(.25, 1200, .2); bo(thang(m, 420, u => { st.nhun = -sin(u * PI) * .28; st.bank = sin(u * PI * 2) * .1; })); }
      loop(m, () => K.forEach((k, i) => { if (!k.gan) return; const p = ngoi(i), r = k.a.root; k.x = k.o.x = p.x; k.z = k.o.z = p.z; k.yaw = st.yaw; r.position.copy(p); r.quaternion.copy(O.quaternion); if (st.tay) { const w = sin(C.now * 11 + i * 2) * .2; k.a.rig.armL.rotation.set(0, 0, 2.5 + w); k.a.rig.armR.rotation.set(0, 0, -2.5 - w); } }));
      await Promise.race([s0, nghi(m, 1.6)]);
      // vẹt tỉnh dậy, căng dây, nhấc thuyền: hụt một cái rồi mới lên
      quac(1.2); bo(thang(m, 900, u => { bay = u; st.vo = u; })); await nghi(m, .95); noise(.6, 500, .2); note(180, .5, 'sine', .2, 420); await thang(m, 520, u => { O.position.y = Y0 + sin(u * PI) * 1.1; }); toe(16, O.position.x, O.position.z); noise(.3, 900, .35); note(120, .2, 'sine', .3, 70); await thang(m, 260, u => { st.nhun = -sin(u * PI) * .4; }); quac(1.4); await nghi(m, .3);
      const h = () => rnd(-.8, 1.4), V = (a, b, c) => new T.Vector3(X + a, Y0 + b, Z + c), duong = new T.CatmullRomCurve3([V(47, 0, -22.4), V(41.5, 2, -21.8), V(34, 7.5 + h(), -23), V(26, 11 + h(), -31), V(23, 13 + h(), -45), V(30, 15 + h(), -58.5), V(45, 16 + h(), -63), V(59, 15 + h(), -59.5), V(64.5, 13 + h(), -47), V(63, 9.5, -34), V(58, 4.5, -25), V(53, .1, -22.6), V(47, 0, -22.4)], false, 'centripetal'), LEN = duong.getLength(), Q = new T.Vector3(), D = new T.Vector3();
      const cam = { x: O.position.x, y: 3, z: O.position.z, yaw: .25, dist: 14.5, pitch: .2 }; m.shot(cam); let s = 0, v = 0, quay = 0, so = 0, n1 = 0, gap = 0, truocY = 0; st.tay = 1; sau(1500, () => { st.tay = 0; });
      // chạm: vẹt quậy, mỗi lần một kiểu
      const QUAY = () => { if (quay || s < 12 || s > LEN - 30) return; quay = 1; const k = (so++ + khac('quay', 3)) % 3; quac(1 + Math.random() * .5); st.tay = 1; long(9, () => ({ x: O.position.x + rnd(-1, 1), y: O.position.y + rnd(2, 5), z: O.position.z + rnd(-1, 1), vx: rnd(-3, 3), vy: rnd(0, 4), vz: rnd(-3, 3), l: rnd(1.2, 2), s: rnd(.9, 1.5) })); note(400, .8, 'sine', .16, k === 0 ? 1100 : 900); noise(.7, 900, .1); const c = so % 2 ? 1 : -1; bo(thang(m, k === 2 ? 1100 : 1250, u => { const e = muot(u); if (k === 0) st.lon = c * 2 * PI * e; else if (k === 1) st.xoay = c * 4 * PI * e; else st.cao = abs(sin(u * PI * 3)) * 2.3 * (1 - u * .5); }).then(() => { st.lon = st.xoay = st.cao = 0; quay = 0; st.tay = 0; })); };
      cham(m, QUAY); const U = .47, tai = duong.getPointAt(U), kieu = khac('dao3', 2);
      // bất ngờ giữa đường: cá voi phi qua đầu, hoặc một đàn cá bay nhảy vòng cung qua thuyền
      const voi = kieu === 0 ? m.prop(p => { p.ball(0, 0, 0, 2.6, '#4f93d8', { seg: 15, sy: .82, sz: 1.5 }); p.ball(0, -.55, .45, 2.35, '#e4f3ff', { seg: 13, sy: .72, sz: 1.42 }); que(p, [0, .2, -3.2], [0, .9, -5.4], .7, '#4f93d8', 8); for (const e of [-1, 1]) { p.ball(e * 1.1, 1.0, -5.8, 1.1, '#4f93d8', { seg: 8, sy: .22, sz: .7, ry: e * .4 }); p.ball(e * 2.5, -.7, .4, 1.1, '#3f7fc4', { seg: 8, sy: .22, sz: .6, rz: -e * .5 }); p.ball(e * 1.75, .35, 2.5, .3, INK, { seg: 8 }); p.ball(e * 1.88, .47, 2.72, .1, '#ffffff', { seg: 5 }); p.ball(e * 1.75, -.35, 2.75, .32, '#ff9fb2', { seg: 7, sz: .5 }); } p.ball(0, -.5, 3.75, .5, '#c94f75', { seg: 8, sy: .4, sz: .4 }); p.cyl(0, 1.9, .4, .5, .5, RED, { seg: 10, r2: .55, open: true }); p.cone(0, 2.1, .4, .75, 1.1, NAVY, { seg: 9 }); }, 0, -40, 0, { shadow: false }).g : null; if (voi) { voi.rotation.order = 'YXZ'; voi.visible = false; }
      let tG = -9; const huong = duong.getTangentAt(U); dan(m, ['#ff9f43', '#7fd6ff', '#ff8fb8'].map(vCa), 21, (i, t, o) => { if (kieu !== 1) return; const u = (t - tG - (i % 7) * .16 - (i % 3) * .07) / 2; if (u < 0 || u > 1) return; const a = lerp(-9, 9, u), w = (i % 7 - 3) * 1.5; o.x = tai.x + huong.z * a + huong.x * (w + 5); o.z = tai.z - huong.x * a + huong.z * (w + 5); o.y = 4 * (tai.y + 3.6 + (i % 3) * .9) * u * (1 - u); o.ry = Math.atan2(huong.z, -huong.x); o.rx = -1.1 * (1 - 2 * u); o.s = 2.1; });
      let last = C.now, tan = 0; noise(.7, 600, .2);
      await m.guard(new Promise(res => {
        const k = t => {
          const dt = Math.min(.05, t - last); last = t; const con = LEN - s; v += (clamp(con * .8, 2.2, 12.5) * Math.min(1, .22 + s / 11) - v) * (1 - Math.exp(-dt * 2.4)); s = Math.min(LEN, s + v * dt); const u = s / LEN; duong.getPointAt(u, Q); duong.getTangentAt(Math.min(.999, u), D); const w = Math.atan2(D.x, D.z), dw = turn(0, w - st.yaw, 1);
          // đoạn cuối thuyền nảy tưng tưng trên mặt nước như hòn sỏi
          const xa = clamp((LEN - s) / 13, 0, 1), nay = xa < 1 && xa > 0 ? abs(sin((1 - xa) * PI * 3)) * 1.5 * xa : 0; if (xa < 1 && truocY > .28 && nay < .28) { toe(18, Q.x, Q.z, 1.1); noise(.35, 1000, .4); note(150, .18, 'sine', .3, 80); G.sfx('pop'); } truocY = nay;
          st.yaw = turn(st.yaw, w, 1 - Math.exp(-dt * 4)); st.bank += (clamp(-dw * 1.8, -.45, .45) * Math.min(1, xa * 2) - st.bank) * (1 - Math.exp(-dt * 4)); st.doc += (Math.asin(clamp(D.y, -.7, .7)) * .55 * Math.min(1, xa * 2) - st.doc) * (1 - Math.exp(-dt * 4)); st.vo = clamp(.55 + D.y * 1.2 + (quay ? .4 : 0), .25, 1); O.position.set(Q.x, Math.max(Y0, Q.y) + st.cao + nay + sin(t * 2) * .12 * Math.min(1, s / 8, (LEN - s) / 8), Q.z);
          const go = clamp((LEN - s) / 16, 0, 1), y1 = Math.atan2(Q.x - X - 45, Q.z - Z + 48.5) - .35; cam.x = O.position.x; cam.z = O.position.z; cam.y = O.position.y + 1.9; cam.yaw = turn(cam.yaw, turn(.2, y1, muot(Math.min(s / 14, go))), 1 - Math.exp(-dt * 2.4)); cam.dist = 14.5 + Math.min(2.5, v * .2); cam.pitch = .15 + .2 * (1 - muot(O.position.y / 9));
          if (u > .1 && !n1) { n1 = 1; say(1); } if (u > .27 && u < .3 && !so) QUAY(); if (u > .7 && u < .73 && so < 2) QUAY();
          if (!gap && u > U - .075) { gap = 1; tG = t; quac(1.6); note(200, 1, 'sine', .2, 700); noise(.8, 500, .4); toe(26, tai.x + huong.z * -8, tai.z - huong.x * -8, 1.6); sau(1700, () => { toe(26, tai.x + huong.z * 8, tai.z - huong.x * 8, 1.6); noise(.7, 600, .4); }); st.tay = 1; sau(1800, () => { if (!quay) st.tay = 0; }); }
          if (voi && gap) { const e = (t - tG) / 1.9; voi.visible = e < 1; if (e < 1) { const a = lerp(-9, 9, e); voi.position.set(tai.x + huong.z * a + huong.x * 7, -4 + 4 * (tai.y + 8.5) * e * (1 - e), tai.z - huong.x * a + huong.z * 7); voi.rotation.set(-1.15 * (1 - 2 * e), Math.atan2(huong.z, -huong.x), 0); if (Math.random() < .5) nuoc(1, () => ({ x: voi.position.x + rnd(-1, 1), y: voi.position.y - 1, z: voi.position.z + rnd(-1, 1), vx: 0, vy: 0, vz: 0, l: 1, s: 1.2 })); } }
          if (s >= LEN - .1) { W.ticks.delete(k); res(); }
        }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); });
      }));
      // đỗ lại, vẹt đậu xuống thở phì phò, cá nhảy lên đầu
      const y0 = st.yaw, b0 = st.bank, d0 = st.doc; toe(14, O.position.x, O.position.z); m.shot({ x: X + 46.4, z: Z - 23.8, y: 2.6, yaw: .2, dist: 12, pitch: .22 }); await thang(m, 600, u => { bay = 1 - u; st.vo = 1 - u * .9; st.yaw = turn(y0, -PI / 2, muot(u)); st.bank = b0 * (1 - u); st.doc = d0 * (1 - u); O.position.y = lerp(O.position.y, Y0, u); }); bay = 0; st.tay = 0;
      for (let i = 0; i < 2; i++) { const k = K[i], r = k.a.root; k.x = r.position.x; k.y = r.position.y - Y0; k.z = r.position.z; k.gan = false; k.dang('cheer'); toe(6, O.position.x, O.position.z, .6); await nhay(m, k, X + (i ? 47.7 : 45.1), 0, Z - 26.4, 1.9, 600, .15); k.dang(); }
      m.shot({ x: X + 46.4, z: Z - 26, y: 1.9, yaw: .16, dist: 10.5, pitch: .4 }); K.forEach(k => { k.yaw = .16; }); const ai = Math.random() < .5 ? [0, 1] : [1, 0], mu = []; toe(12, X + 46.4, Z - 22); noise(.3, 1100, .3); mu.push(doi(m, K[ai[0]], vCa(pick(['#ff9f43', '#7fd6ff'])), { s: 1.9, lun: -.3, tick: (g, t) => { g.rotateY(.7 + sin(t * 3) * .4); g.rotateZ(sin(t * 19) * .3); } })); await nghi(m, .5); const s2 = say(2); K[ai[1]].dang('cheer'); await nghi(m, .7); mu.push(doi(m, K[ai[1]], pick([vCa('#ff8fb8'), cuaCon('#ff6b4f'), MU2[3]]), { s: 1.25, lun: -.05, tick: (g, t) => { g.rotateZ(sin(t * 9) * .16); } })); await nghi(m, .5); K.forEach(k => k.dang('cheer')); G.sfx('win'); quac();
      await s2; await nghi(m, 1.1); await thang(m, 320, u => mu.forEach(a => { a.co = 1 - u; })); K.forEach(k => { k.dang(); k.on = false; });
    },
  });
})();


// ===== Trò trong phố, khu Nông Trại =====
// farm1: rắc bắp cho đàn gà, gà nhảy rào chạy theo hai bé (bé tự lái được, đứng yên thì tự chạy), gà con đậu lên đầu.
// farm2: cưỡi máy cày con kéo xe rơm một vòng, bấm kèn, đón hai bạn thú, hoa nở theo vệt bánh.
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; }, pick = a => a[Math.floor(Math.random() * a.length)];
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const INK = '#2b2140', WHITE = '#fffaf0', RED = '#ee4b45', HAY = '#f5cf62', HAY2 = '#e0b144', BEAK = '#ff9f43';

  // ---------- các bạn thú, mặt hướng +z, chân ở y = 0
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 6 }); p.ball(s * x + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 4 }); } };
  const chick = (p, c = '#ffdf4f') => {
    p.ball(0, .36, 0, .29, c, { seg: 9, sy: .92, sz: 1.08 }); p.ball(0, .68, .1, .23, c, { seg: 9 }); p.cone(0, .65, .3, .065, .15, BEAK, { seg: 5, rx: PI / 2 }); eyes(p, .1, .72, .29, .038);
    p.cone(0, .86, .07, .05, .13, c, { seg: 5, rx: -.3 }); p.cone(0, .42, -.26, .1, .2, c, { seg: 5, rx: -1.1 });
    for (const s of [-1, 1]) { p.ball(s * .27, .37, -.02, .16, '#ffc93c', { seg: 6, sz: 1.2, sy: .8 }); p.cyl(s * .1, .02, .02, .025, .12, BEAK, { seg: 4 }); p.box(s * .1, 0, .06, .11, .03, .16, BEAK); }
  };
  const hen = (p, c, wing, roo) => {
    p.ball(0, .62, 0, .47, c, { seg: 11, sy: .92, sz: 1.15 }); p.ball(0, .95, .26, .3, c, { seg: 9, sy: 1.2 }); p.ball(0, 1.24, .34, .27, c, { seg: 10 }); p.cone(0, 1.2, .56, .09, .22, BEAK, { seg: 5, rx: PI / 2 }); p.ball(0, 1.05, .56, .08, RED, { seg: 5, sy: 1.4 }); eyes(p, .13, 1.3, .55, .05);
    for (let i = 0; i < 3; i++) p.ball(0, 1.53 - Math.abs(i - 1) * .05 + (roo ? .05 : 0), .46 - i * .13, roo ? .13 : .1, RED, { seg: 6, sx: .6 });
    if (roo) ['#2f7f8f', '#3fa36b', '#ff8a3d', '#ffd23f'].forEach((k, i) => p.ball(0, .95 + i * .16, -.5 - Math.sin(i) * .12, .13, k, { seg: 6, sy: 2.6, sz: 1.2, rx: -.9 + i * .3 })); else p.ball(0, .92, -.46, .24, wing, { seg: 7, sy: 1.3, rx: -.5 });
    for (const s of [-1, 1]) { p.ball(s * .42, .64, -.05, .27, wing, { seg: 7, sz: 1.3, sy: .8 }); p.cyl(s * .16, .02, .03, .04, .24, BEAK, { seg: 5 }); p.box(s * .16, 0, .1, .17, .04, .24, BEAK); }
  };
  const duck = p => { p.ball(0, .42, 0, .38, WHITE, { seg: 10, sy: .85, sz: 1.3 }); p.cone(0, .5, -.42, .16, .28, WHITE, { seg: 6, rx: -1 }); p.cyl(0, .55, .24, .15, .45, WHITE, { seg: 7 }); p.ball(0, 1.08, .28, .26, WHITE, { seg: 9 }); p.soft(0, .97, .58, .26, .1, .3, BEAK, { b: .04 }); eyes(p, .13, 1.14, .47, .045); p.ring(0, .8, .25, .17, .05, '#4db8f0', { rx: PI / 2, seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .35, .46, -.04, .24, '#efe6d6', { seg: 7, sz: 1.4, sy: .7 }); p.box(s * .15, 0, .08, .2, .05, .28, BEAK); } };
  const pig = p => { const c = '#ffb3c4', d = '#ff8fab'; p.ball(0, .55, -.05, .45, c, { seg: 11, sy: .9, sz: 1.2 }); p.ball(0, .82, .46, .38, c, { seg: 11 }); p.cyl(0, .76, .76, .16, .12, d, { rx: PI / 2, seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .06, .76, .89, .03, '#c94f75', { seg: 4 }); p.cone(s * .24, 1.08, .4, .13, .24, d, { seg: 5, rz: -s * .4 }); for (const z of [-.32, .24]) p.cyl(s * .24, 0, z, .1, .26, d, { seg: 6 }); } eyes(p, .17, .92, .77, .05); p.ring(0, .68, -.62, .1, .035, d, { seg: 8 }); };
  const lamb = p => { const k = '#ffe3cf'; for (const [x, y, z, r] of [[0, .68, -.1, .47], [.24, .72, .16, .3], [-.24, .72, .16, .3], [.2, .74, -.36, .3], [-.2, .74, -.36, .3], [0, 1, -.1, .3]]) p.ball(x, y, z, r, WHITE, { seg: 8 }); p.ball(0, 1.02, .5, .29, k, { seg: 10, sy: 1.05 }); p.ball(0, 1.3, .42, .21, WHITE, { seg: 7 }); p.ball(0, .95, .79, .05, '#e58a8a', { seg: 5 }); eyes(p, .13, 1.07, .74, .048); for (const s of [-1, 1]) { p.ball(s * .33, 1.1, .44, .13, k, { seg: 6, sy: .55, sx: 1.5 }); for (const z of [-.34, .2]) p.cyl(s * .22, 0, z, .08, .34, '#6b5a58', { seg: 6 }); } p.ball(0, .78, .5, .08, '#ffd23f', { seg: 6 }); };
  // tiếng kêu
  const CRY = { chick: () => note(1700 + Math.random() * 500, .07, 'sine', .06, 2500), hen: () => { note(520, .06, 'triangle', .12, 420); setTimeout(() => note(560, .13, 'triangle', .12, 760), 90); }, duck: () => { note(300, .12, 'sawtooth', .05, 230); setTimeout(() => note(290, .12, 'sawtooth', .05, 220), 170); }, pig: () => note(170, .16, 'sawtooth', .06, 260), lamb: () => { note(480, .34, 'triangle', .1, 400); } };
  const headTop = a => { a.root.updateWorldMatrix(true, true); return new window.THREE.Box3().setFromObject(a.rig.head).max.y - a.root.position.y - a.rig.root.position.y; };

  // ================================================================ farm1
  const V1 = ['Cục cục! Mời cả nhà gà ăn bắp nào!', 'Con chạy đi, đàn gà theo con đó!', 'Gà con đậu trên đầu con kìa!'], E1 = [EN('Cluck, cluck! Dinner time!'), EN('Run! They follow you!'), EN('A chick on your head!')];
  C.toy({
    id: 'farm1', block: 'farm', at: [-12.4, -1], icon: '🐔', name: 'Cho gà ăn', kid: 'both', r: 3.8,
    lines: () => [...V1, ...E1],
    build(p) {                                                          // thùng bắp đầy ắp cạnh hàng rào
      p.cyl(0, 0, 0, .42, .85, '#c98a4b', { seg: 12, r2: .52, solid: true }); for (const [y, r] of [[.16, .455], [.6, .505]]) p.cyl(0, y, 0, r, .09, '#5b6478', { seg: 12 }); p.cyl(0, .84, 0, .53, .06, '#a86f38', { seg: 12 }); p.ball(0, .86, 0, .46, '#ffd23f', { seg: 10, sy: .55 });
      for (let i = 0; i < 9; i++) p.ball(Math.cos(i * 2.4) * .3, 1.03 - (i % 3) * .03, Math.sin(i * 2.4) * .3, .08, i % 2 ? '#ffb800' : '#ffe58a', { seg: 5 });
      for (const [x, z, r] of [[.75, .25, .5], [-.72, .3, -.7]]) p.at(x, 0, z, r, q => { q.ball(0, .13, 0, .13, '#ffd23f', { seg: 7, sz: 2.6 }); for (const s of [-1, 1]) q.ball(s * .1, .1, -.24, .11, '#6cc95a', { seg: 6, sz: 2.4, ry: s * .3 }); });
    },
    async run(m, y) {
      const b = C.blocks.farm, X = b.x, Z = b.z, L = G.KID === 'bean' ? E1 : V1, P = C.player, pal = C.pal, H = C.hero.a, Q = pal.a, Y0 = .14;
      let dead = false, mode = 'eat', still = 0, tEnd = 0, away = 0, crumbs = [], calm = 0, side = 1, food = [], arm = [0, 0], cry = 0; const flock = [];
      const tw = (ms, f) => m.tween(ms, u => { if (!dead) f(u); }), wait = ms => tw(ms, () => {});
      const talk = i => { const s = m.say(L[i]); s.catch(() => {}); return s; };

      // đường ra: cửa chuồng, cầu thang, nhảy qua rào. [x, z, cao, kiểu nhảy]
      const GATE = [[-14.8, -5.5, .95], [-14.75, -4, .05], [-13.9, -2.7, 0], [-13.75, -1, 0, 1.55]], DOOR = [[-3.7, -5.75, 0], [-.4, -5.2, 0], [1.1, -2.6, 0]], POND = [[-13.4, 8.6, .02], [-11.6, 7.8, 0, .7]];
      const add = (kind, draw, s, from) => {
        const r = m.prop(draw, X + from[0][0], from[0][2], Z + from[0][1], { s: .001, sr: kind === 'chick' ? .4 : .6 }); const a = { r, g: r.g, kind, s, from, x: X + from[0][0], z: Z + from[0][1], y: from[0][2], yaw: 0, v: 0, ph: Math.random() * 6, route: null, on: false, rad: kind === 'chick' ? .36 : .58, up: 0, i: flock.length, pk: Math.random() * 3 }; r.g.visible = false; flock.push(a); return a;
      };
      const n = 6 + Math.floor(Math.random() * 3), tint = G.shuffle(['#ffdf4f', '#ffe98c', '#ffd23f', '#fff1b8', '#ffc65c', '#e8b27a', '#ffdf4f', '#ffe98c']);
      add('hen', p => hen(p, '#fff6ea', '#f0dcc0'), .92, GATE); for (let i = 0; i < n; i++) add('chick', p => chick(p, tint[i]), .82 + (i % 3) * .08, GATE); add('hen', p => hen(p, '#d9813f', '#b9602c', true), 1, GATE);
      const guest = pick([['duck', duck, POND], ['pig', pig, DOOR], ['lamb', lamb, DOOR]]); add(guest[0], guest[1], .95, guest[2]);
      let far = 1.2; for (const a of flock) { far += a.rad * .95 + .28; a.back = far; far += a.rad * .95; }
      const chicks = flock.filter(a => a.kind === 'chick');

      const go = (a, pts, sp = 6) => new Promise(res => { a.route = { pts: pts.map(q => ({ x: X + q[0], z: Z + q[1], y: q[2] || 0, hop: q[3] || 0 })), i: 0, x: a.x, z: a.z, y: a.y, sp, res }; });
      const out = a => { a.on = true; a.g.visible = true; a.x = X + a.from[0][0]; a.z = Z + a.from[0][1]; a.y = a.from[0][2]; a.grow = 1; CRY[a.kind](); return go(a, a.from.slice(1), 5.5 + Math.random()); };

      const tick = (t, dt) => {
        if (dead) return;
        // cánh tay rắc bắp (đè lên dáng của khung)
        [H, Q].forEach((k, i) => { const u = arm[i]; if (u > 0) { const w = u < .4 ? u / .4 * .9 : .9 - Math.min(1, (u - .4) / .3) * 3; k.rig.armR.rotation.x = w; k.rig.armR.rotation.z = -.25; k.rig.armL.rotation.x = -.5; } });
        for (const f of food) if (f.u < 1) { f.u = Math.min(1, f.u + dt / .55); f.r.g.position.set(f.x0 + (f.x - f.x0) * f.u, Y0 + 1.4 * (1 - f.u) + Math.sin(f.u * PI) * 1.3, f.z0 + (f.z - f.z0) * f.u); f.r.g.scale.set(.25 + f.u * .75, 1, .25 + f.u * .75); }
        // lúc rượt đuổi: bé tự chạy bằng cần điều khiển hoặc chạm; không làm gì thì hai bé tự chạy vòng quanh sân
        if (mode === 'follow') {
          const qx = clamp(P.x, X - 11.3, X + 11.3), qz = clamp(P.z, Z + .3, Z + 15.2); if (P.path && hyp(qx - P.x, qz - P.z) > .01) C.halt(); P.x = qx; P.z = qz;   // chỉ chạy trong sân, không ra đường
          if (P.v > 1) { still = 0; const l = crumbs[crumbs.length - 1]; if (hyp(P.x - l.x, P.z - l.z) > .25) crumbs.push({ x: P.x, z: P.z }); if (crumbs.length > 200) crumbs.shift(); } else still += dt;
          if (!P.path && still > away && t < tEnd) { const w = loop[li++ % loop.length]; C.walkTo(X + w[0], Z + w[1], { near: 1.6 }).then(ok => { away = ok ? 0 : 1.8; }); }
          const sx = Math.cos(P.yaw), sz = -Math.sin(P.yaw); pal.spot = { x: clamp(P.x + sx * 1.75 * side - Math.sin(P.yaw) * .5, X - 11.9, X + 11.9), z: clamp(P.z + sz * 1.75 * side - Math.cos(P.yaw) * .5, Z + .1, Z + 15.4) };
        }
        const live = flock.filter(a => a.on), cx = (P.x + pal.x) / 2, cz = (P.z + pal.z) / 2; let k = 0;
        for (const a of live) {
          let hop = 0;
          if (a.grow) { a.gs = Math.min(1, (a.gs || 0) + dt * 5 * a.grow); if (a.gs <= 0) a.gs = 0; }
          if (a.ride) { const o = a.ride, top = o.a.root.position, h = o.top + o.a.rig.root.position.y, u = o.u; a.x = o.x0 + (top.x - o.x0) * u; a.z = o.z0 + (top.z - o.z0) * u; a.y = (top.y - Y0 + h - .04) * u + Math.sin(u * PI) * 1.2; a.yaw = turn(a.yaw, o.a.root.rotation.y, 1 - Math.exp(-dt * 8)); a.v = 0; hop = u >= 1 ? Math.abs(Math.sin(t * 7)) * .05 : 0; }
          else if (a.route) {
            const R = a.route, q = R.pts[R.i], L0 = hyp(q.x - R.x, q.z - R.z) || .01; R.d = (R.d || 0) + R.sp * dt * (q.hop ? .8 : 1); const u = Math.min(1, R.d / L0); a.x = R.x + (q.x - R.x) * u; a.z = R.z + (q.z - R.z) * u; a.y = R.y + (q.y - R.y) * u + Math.sin(u * PI) * q.hop; a.v = R.sp; if (q.hop && !R.fl) { R.fl = 1; noise(.12, 900, .05); }
            a.yaw = turn(a.yaw, Math.atan2(q.x - R.x, q.z - R.z), 1 - Math.exp(-dt * 14)); hop = q.hop ? 0 : Math.abs(Math.sin(t * 13 + a.ph)) * .1; if (u >= 1) { R.i++; R.d = 0; R.fl = 0; R.x = q.x; R.z = q.z; R.y = q.y; if (R.i >= R.pts.length) { a.route = null; R.res(); } }
          } else {
            let tx, tz, look = null, max = 10.5; const i = k++;
            if (mode === 'eat') { const f = food[a.i % Math.max(1, food.length)], w = a.i * 2.4; tx = f ? f.x + Math.cos(w) * .75 : a.x; tz = f ? f.z + Math.sin(w) * .55 : a.z; max = 7; look = f ? Math.atan2(f.x - a.x, f.z - a.z) : null; }
            else if (mode === 'follow' && still < .7) { const c = crumbs[Math.max(0, crumbs.length - 1 - Math.round(a.back / .25))]; tx = c.x + Math.sin(a.ph) * .3; tz = c.z + Math.cos(a.ph) * .3; }
            else { const w = i / Math.max(1, live.length - (mode === 'ring' ? 2 : 0)) * 2 * PI + (mode === 'ring' ? (t - calm) * .55 : 0), r = mode === 'ring' ? 3.05 : 2.7; tx = cx + Math.cos(w) * r * 1.15; tz = cz + Math.sin(w) * r; if (mode !== 'ring') look = Math.atan2(cx - a.x, cz - a.z); }
            const d = hyp(tx - a.x, tz - a.z), want = d < .12 ? 0 : Math.min(max, d * 4.2); a.v += (want - a.v) * (1 - Math.exp(-dt * 10)); if (d > .02) { const st = Math.min(d, a.v * dt); a.x += (tx - a.x) / d * st; a.z += (tz - a.z) / d * st; }
            if (a.v > .7) a.yaw = turn(a.yaw, Math.atan2(tx - a.x, tz - a.z), 1 - Math.exp(-dt * 12)); else if (look != null) a.yaw = turn(a.yaw, look, 1 - Math.exp(-dt * 6));
            for (const o of live) if (o !== a && !o.route && !o.ride) { const ex = a.x - o.x, ez = a.z - o.z, e = hyp(ex, ez) || .01, w = (a.rad + o.rad) * .92; if (e < w) { const f = (w - e) * .5 * Math.min(1, dt * 14); a.x += ex / e * f; a.z += ez / e * f; } }
            for (const o of [P, pal]) { const ex = a.x - o.x, ez = a.z - o.z, e = hyp(ex, ez) || .01, w = a.rad + .72; if (e < w) { a.x += ex / e * (w - e); a.z += ez / e * (w - e); } }
            a.y = 0; hop = mode === 'ring' ? Math.abs(Math.sin(t * 6)) * .32 : a.v > .7 ? Math.abs(Math.sin(t * 13 + a.ph)) * (.08 + a.v * .018) : 0;
          }
          // mổ bắp, lạch bạch, nhún
          const pk = !a.route && !a.ride && a.v < .6 && mode !== 'ring' ? Math.max(0, Math.sin(t * (mode === 'eat' ? 9 : 3.4) + a.ph)) : 0, wob = a.v > .7 ? Math.sin(t * 13 + a.ph) * .16 : 0, sc = a.s * (a.gs || .001);
          a.g.position.set(a.x, Y0 + a.y + hop, a.z); a.g.rotation.set(pk * (a.kind === 'chick' ? .75 : .6), a.yaw, wob, 'YXZ'); a.g.scale.set(sc, sc * (1 + (hop > .02 ? .05 : -.03 * pk)), sc);
        }
        if (live.length && t > cry) { cry = t + (mode === 'follow' ? .28 : .5) + Math.random() * .4; CRY[pick(live).kind](); }
      };
      W.ticks.add(tick);
      m.clean(() => { dead = true; W.ticks.delete(tick); C.halt(); P.anim = 'idle'; pal.anim = null; P.v = 0; });

      // 1. ra sân, rắc bắp
      const hx = X - 6.6, px = X - 3.8, kz = Z + 4.1; C.noCar = true; m.freeze(true); m.shot({ x: X - 6, z: Z + 4.4, y: 1.6, yaw: 0, dist: 17, pitch: .42 }); pal.spot = { x: px, z: kz };
      await m.walk(hx, kz); pal.spot = { x: px, z: kz }; const pail = m.prop(p => { p.cyl(0, 0, 0, .3, .55, '#4db8f0', { seg: 10, r2: .4 }); p.cyl(0, .5, 0, .42, .07, '#2f8fd0', { seg: 10 }); p.ball(0, .52, 0, .35, '#ffd23f', { seg: 8, sy: .5 }); }, (hx + px) / 2, 0, kz + .1, { sr: .5 }); G.sfx('pop');
      await tw(260, u => { P.yaw = turn(P.yaw, 0, u); pal.yaw = turn(pal.yaw, 0, u); }); P.yaw = pal.yaw = 0;
      const s0 = talk(0), spots = G.shuffle([[-7.8, 7], [-6, 8.1], [-4.4, 6.9], [-2.6, 7.9]]), outs = [];
      const toss = async (i, q) => {
        const wh = i ? pal : P; let f = null; if (i) pal.yaw = Math.atan2(X + q[0] - pal.x, Z + q[1] - pal.z); else P.yaw = Math.atan2(X + q[0] - P.x, Z + q[1] - P.z);
        await tw(620, u => { arm[i] = Math.max(.01, u); if (u > .5 && !f) { f = { x0: wh.x, z0: wh.z + .6, x: X + q[0], z: Z + q[1], u: 0, r: m.prop(p => { for (let j = 0; j < 14; j++) { const a = j * 2.4, d = .16 + j * .055; p.ball(Math.cos(a) * d, .06, Math.sin(a) * d * .8, .085, j % 3 ? '#ffd23f' : '#ffb800', { seg: 5, sy: .7 }); } }, wh.x, 1.4, wh.z + .6, { shadow: false }) }; food.push(f); noise(.12, 3200, .06); } }); arm[i] = 0;
      };
      await toss(0, spots[0]); outs.push(...flock.map((a, i) => (async () => { await wait(i * 240); await m.guard(out(a)); })())); outs.forEach(o => o.catch(() => {}));
      await toss(1, spots[1]); await toss(0, spots[2]); await toss(1, spots[3]); P.yaw = pal.yaw = 0; await m.guard(Promise.all([...outs, s0]));
      await wait(1500); for (const f of food) { tw(1100, u => f.r.g.scale.setScalar(Math.max(.001, 1 - u))).catch(() => {}); G.sfx('pop'); await wait(260); } await wait(700); pail.remove(); food.forEach(f => f.r.remove()); food = [];

      // 2. chạy vòng quanh sân, cả đàn nối đuôi
      const flip = Math.random() < .5 ? -1 : 1; let loop = pick([[[-8, 9], [-4, 13], [4, 13], [8.6, 8], [4, 3], [-4, 3]], [[-7, 12], [0, 8], [7, 4], [8.6, 9], [5, 13], [0, 8], [-7, 3.6], [-8.8, 8]], [[-7, 13], [-3, 4], [1, 13], [5, 4], [9, 12], [1, 14]]]), li = 0; if (flip < 0) loop = loop.map(q => [-q[0], q[1]]);
      crumbs = Array.from({ length: 60 }, (_, i) => ({ x: P.x - (59 - i) * .06, z: Math.min(Z + 15, P.z + (59 - i) * .25) })); side = 1; still = 0; away = 0; mode = 'follow'; tEnd = C.now + 12.5; G.sfx('star'); talk(1);
      m.shot({ yaw: 0, y: 1.4, dist: 18, pitch: .52 }); m.freeze(false); C.noCar = true;
      await m.guard(new Promise(res => { const k = t => { if (dead || t >= tEnd) { W.ticks.delete(k); res(); } }; W.ticks.add(k); }));

      // 3. cả đàn nhảy múa quanh hai bé, hai gà con bay lên đầu
      m.freeze(true); const mx = X + clamp(P.x - X, -5, 5), mz = Z + clamp(P.z - Z, 5, 9); mode = 'ring'; calm = C.now; pal.spot = { x: mx + 1.15, z: mz }; m.shot({ x: mx, z: mz + .3, y: 1.7, yaw: 0, dist: 12.5, pitch: .36 }); await m.walk(mx - 1.15, mz); pal.spot = { x: mx + 1.15, z: mz };
      await tw(450, u => { P.yaw = turn(P.yaw, 0, u); pal.yaw = turn(pal.yaw, 0, u); }); P.yaw = pal.yaw = 0; await wait(500);
      const up = [H, Q].map((a, i) => { const c = chicks[i]; c.ride = { a, top: headTop(a), x0: c.x, z0: c.z, u: 0 }; return c; }); CRY.chick(); G.sfx('pop'); await tw(620, u => { up[0].ride.u = u; }); CRY.chick(); G.sfx('pop'); const s2 = talk(2); await tw(620, u => { up[1].ride.u = u; });
      G.sfx('win'); P.anim = pal.anim = 'cheer'; await m.guard(Promise.all([s2, wait(2600)])); P.anim = 'idle'; pal.anim = null; await wait(350);
      for (const c of up) { const o = c.ride, x1 = c.x + (c === up[0] ? -.9 : .9), z1 = mz + 1.5; o.x0 = x1; o.z0 = z1; } await tw(550, u => { for (const c of up) c.ride.u = 1 - u; }); for (const c of up) c.ride = null;

      // 4. gà về chuồng, hai bé vẫy tay
      m.shot({ x: X - 5.5, z: Z + 2.5, y: 1.8, yaw: 0, dist: 20, pitch: .42 }); P.anim = pal.anim = 'wave'; const face = [Math.atan2(X - 13 - P.x, Z - 1 - P.z) * .75, Math.atan2(X - 13 - pal.x, Z - 1 - pal.z) * .75]; tw(400, u => { P.yaw = face[0] * u; pal.yaw = face[1] * u; }).catch(() => {}); CRY.hen();
      const back = flock.map((a, i) => (async () => { await wait(i * 170); const w = a.from.slice().reverse(), g = [w[0][0], w[0][1], 0]; await m.guard(go(a, [g, ...w.slice(1).map((q, j) => [q[0], q[1], q[2], w[j][3] || 0])], 9)); a.grow = -1; await wait(260); a.on = false; a.g.visible = false; })()); back.forEach(o => o.catch(() => {})); await m.guard(Promise.all(back));
      P.anim = 'idle'; pal.anim = null; G.sfx('star');
    },
  });

  // ================================================================ farm2
  const V2 = ['Lên máy cày nào, nổ máy thôi!', 'Cho các bạn đi cùng với nhé!', 'Hoa nở theo mình kìa!'], E2 = [EN('Tractor ride! Here we go!'), EN('Hop on, friends!'), EN('Look! So many flowers!')];
  const TEAL = '#2fb7a8', DEEP = '#22938a', K = '#3b4356', SUN = '#ffd23f', AT = [-2.9, -3.2], TX = 1.35, WX = -1.3, HITCH = .75, BAR = 1.9;
  // hai bánh trên một trục (trục dọc theo z vì máy cày đậu hướng đông), có nan hoa để thấy bánh quay
  const axle = (r, w, half, col) => q => { for (const s of [-1, 1]) { const z = s * half; q.cyl(0, 0, z - w / 2, r, w, K, { rx: PI / 2, seg: 12 }); const f = z + s * w / 2; q.cyl(0, 0, f - .02, r * .62, .055, col, { rx: PI / 2, seg: 8, flat: 1 }); for (const a of [0, PI / 2]) q.box(Math.sin(a) * r * .5, -Math.cos(a) * r * .5, f + s * .03, r * .2, r, .05, WHITE, { rz: a, flat: 1 }); q.box(0, -r * .15, f + s * .04, r * .3, r * .3, .08, RED, { flat: 1 }); } };
  C.toy({
    id: 'farm2', block: 'farm', at: AT, icon: '🚜', name: 'Cưỡi máy cày', kid: 'both', r: 4.2,
    lines: () => [...V2, ...E2],
    build(p) {
      const Y = this; p.solid(.55, 0, 6.2, 2);
      const park = i => g => { if (!Y.busy) { if (!Y.sh) Y.sh = [0, 1].map(() => { const o = { visible: true, parent: true, position: { x: Y.x, z: Y.z } }; C.shadow(o, 1.7); return o; }); Y.sh[i].position.x = Y.x + g.position.x + (i ? 0 : .8); Y.sh[i].position.z = Y.z + g.position.z; } };
      p.part(TX, 0, 0, q => {                                           // máy cày, gốc dưới trục sau
        q.at(0, 0, 0, PI / 2, t => {
          t.box(0, .5, .85, .7, .3, 2.3, K); t.soft(0, .72, 1.42, 1, .78, 1.4, TEAL, { b: .2 }); t.box(0, .62, .1, 1, .3, 1.1, DEEP); t.box(0, 1.42, 1.42, .2, .06, 1.1, WHITE); t.box(0, .82, 2.12, .6, .1, .05, WHITE); t.box(0, .98, 2.12, .6, .06, .05, K);
          for (const s of [-1, 1]) { t.ball(s * .33, 1.24, 2.08, .15, '#fff6c8', { seg: 7 }); t.box(s * .33, 1.18, 2.2, .1, .12, .05, INK); t.box(s * .85, 1.62, 0, .5, .1, 1.1, DEEP); t.box(s * .85, 1.32, -.6, .5, .4, .1, DEEP); }
          t.box(0, .9, -.08, .78, .18, .7, RED); t.box(0, .95, -.5, .78, .67, .18, RED, { top: '#ff7a6b' });
          t.cyl(0, 1.4, .8, .04, .42, K, { seg: 5, rx: -.5 }); t.ring(0, 1.8, .6, .24, .045, K, { seg: 8, rx: 1.05 }); t.cyl(.32, 1.4, 1.75, .06, .75, K, { seg: 6 }); t.cyl(.32, 2.12, 1.75, .1, .14, '#8b93a5', { seg: 6 }); t.box(0, .52, -.7, .16, .1, .4, K);
        });
        q.part(0, .8, 0, axle(.8, .36, .86, SUN)); q.part(1.75, .46, 0, axle(.46, .26, .66, SUN));
      }, park(0));
      p.part(WX, 0, 0, q => {                                           // xe rơm
        q.at(0, 0, 0, PI / 2, t => {
          t.box(0, .56, 0, 1.7, .12, 2.5, '#a86f38'); t.box(0, .5, 1.55, .12, .1, .8, K); for (const s of [-1, 1]) { t.box(s * .82, .66, 0, .1, .42, 2.5, '#ff8a5c'); t.box(s * .82, 1.02, 0, .13, .09, 2.55, WHITE); t.box(0, .66, s * 1.2, 1.7, .42, .1, '#ff8a5c'); t.box(0, 1.02, s * 1.2, 1.72, .09, .13, WHITE); }
          t.box(0, .64, 0, 1.52, .35, 2.28, HAY2, { top: HAY }); for (let i = 0; i < 7; i++) t.box(((i * 37) % 11) / 11 * 1.2 - .55, .98, ((i * 53) % 13) / 13 * 2 - 1, .05, .05, .45, i % 2 ? HAY2 : '#ffe58a', { ry: i });
        });
        q.part(0, .44, 0, axle(.44, .2, .98, '#ff8a5c'));
      }, park(1));
    },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.farm, X = b.x, Z = b.z, L = G.KID === 'bean' ? E2 : V2, P = C.player, pal = C.pal, H = C.hero.a, Q = pal.a, Y0 = .14;
      const [tr, wa] = y.parts, tg = tr.g, wg = wa.g, wheels = [[tr.q.parts[0].g, .8], [tr.q.parts[1].g, .46], [wa.q.parts[0].g, .44]], sol = W.solids.filter(s => s.x0 != null && Math.abs((s.x0 + s.x1) / 2 - (y.x + .55)) < .05 && Math.abs((s.z0 + s.z1) / 2 - y.z) < .05);
      let dead = false, s = 0, v = 0, stop = 0, puffT = 0, engT = 0, honkT = -9, camOn = false, onReach = null; const tw = (ms, f) => m.tween(ms, u => { if (!dead) f(u); }), wait = ms => tw(ms, () => {}), talk = i => { const q = m.say(L[i]); q.catch(() => {}); return q; };

      // đường chạy: vòng tròn to hoặc đường lượn sóng, lệch ngẫu nhiên một chút
      const j = () => (Math.random() - .5) * .9, shape = pick([
        [[1.9, -1.3], [7.2, 1.7], [9.1, 6.6], [6.5, 11.7], [0, 13], [-6.4, 11.8], [-9.1, 6.8], [-8.5, 1.4], [-6, -2.6]],
        [[1.9, -1.3], [7.6, 1.6], [9.1, 6.4], [8.3, 11.6], [4.4, 12.7], [2.2, 8.8], [-1.2, 6.4], [-4, 9.3], [-5.8, 12.8], [-9, 11], [-9.3, 5.6], [-8.4, 1], [-6, -2.6]],
        [[1.9, -1.3], [6.4, 2.6], [3.2, 6.4], [6.6, 10.4], [3, 13.2], [-3, 13.2], [-6.6, 10.4], [-5.4, 6.4], [-8.8, 3.4], [-8, .2], [-5.6, -2.7]]]);
      const curve = new T.CatmullRomCurve3([[AT[0] + TX, AT[1]], ...shape.map((q, i) => (i > 1 && i < shape.length - 2 ? [q[0] + j(), q[1] + j()] : q))].map(q => new T.Vector3(X + q[0], 0, Z + q[1])), true, 'centripetal'); curve.arcLengthDivisions = 400;
      const LEN = curve.getLength(), at = d => curve.getPointAt(clamp(d / LEN, 0, .99999)), dir = d => { const q = curve.getTangentAt(clamp(d / LEN, 0, .99999)); return Math.atan2(q.x, q.z); }, trail = Array.from({ length: 160 }, (_, i) => { const q = at(i / 160 * LEN); return { x: q.x, z: q.z, d: i / 160 * LEN }; });
      const near = (x, z, d, gap) => trail.reduce((r, q) => (Math.abs(q.d - d) > gap ? Math.min(r, hyp(q.x - x, q.z - z)) : r), 99);

      const car = { x: X + AT[0] + TX, z: Z + AT[1], yaw: PI / 2 }, wag = { x: X + AT[0] + WX, z: Z + AT[1], yaw: PI / 2 }, seat = (o, sx, sy, sz) => ({ x: o.x + Math.sin(o.yaw) * sz + Math.cos(o.yaw) * sx, y: Y0 + sy, z: o.z + Math.cos(o.yaw) * sz - Math.sin(o.yaw) * sx, yaw: o.yaw });
      const HOP = (u, a, c, h) => ({ x: a.x + (c.x - a.x) * u, y: a.y + (c.y - a.y) * u + Math.sin(u * PI) * h, z: a.z + (c.z - a.z) * u, yaw: turn(a.yaw, c.yaw, u) });
      const kids = [{ a: H, o: car, at: [0, .78, -.02], u: 0, on: false }, { a: Q, o: wag, at: [0, .78, .45], u: 0, on: false }], pets = [];

      // hoa: ba loại, mỗi loại một lượt vẽ, nở dần theo bánh xe
      const flowerDraw = c => p => { p.cyl(0, 0, 0, .06, .62, '#4aa84e', { seg: 5 }); for (const k of [-1, 1]) p.ball(k * .16, .22, 0, .15, '#6cc95a', { seg: 5, sy: .4, rz: k * .6 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * PI / 3) * .21, .74, Math.sin(i * PI / 3) * .21, .15, c, { seg: 6, sy: .6 }); p.ball(0, .8, 0, .15, c === '#ffd23f' ? '#8a5a34' : '#ffb800', { seg: 7, sy: .7 }); };
      const seeds = [], cols = G.shuffle(['#ff7aa2', '#ffd23f', '#b48cff', '#ffffff', '#ff8a5c', '#6fc3ff']).slice(0, 3), M = new T.Matrix4(), QQ = new T.Quaternion(), VV = new T.Vector3(), SS = new T.Vector3(), UP = new T.Vector3(0, 1, 0);
      for (let d = 5; d < LEN - 5; d += .82) for (const k of [-1, 1]) { const q = at(d), a = dir(d), off = 1.62 + Math.random() * .55, x = q.x + Math.cos(a) * off * k, z = q.z - Math.sin(a) * off * k; if (z - Z > .7 && z - Z < 15.4 && Math.abs(x - X) < 11.2 && near(x, z, d, 3) > 1.5 && seeds.every(f => hyp(f.x - x, f.z - z) > .75)) [-3.6, 4.4].every(h => hyp(X + AT[0] + h - x, Z + .5 - z) > 1.1) && seeds.push({ x, z, d: d + 2.6, k: seeds.length % 3, s: 0, m: .95 + Math.random() * .5, r: Math.random() * 6 }); }
      const beds = cols.map((c, k) => { const p = new C.Paint(); flowerDraw(c)(p); const l = seeds.filter(f => f.k === k), im = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), Math.max(1, l.length)); im.frustumCulled = false; im.count = 0; C.scene.add(im); return { im, l }; });
      let wilt = 1; const drawFlowers = (t, dt) => { for (const { im, l } of beds) { let n = 0; for (const f of l) { if (s > f.d && f.s < 1) { if (!f.s) f.pop = 1; f.s = Math.min(1, f.s + dt * 2.4); } if (!f.s) continue; const e = f.s, k = (e < 1 ? 1 + 2.7 * (e - 1) ** 3 + 1.7 * (e - 1) ** 2 : 1) * f.m * wilt; if (k <= .001) continue; QQ.setFromAxisAngle(UP, f.r + Math.sin(t * 2 + f.r) * .1); M.compose(VV.set(f.x, Y0, f.z), QQ, SS.set(k, k, k)); im.setMatrixAt(n++, M); } im.count = n; im.instanceMatrix.needsUpdate = true; } };
      const puffs = [0, 1, 2, 3].map(() => { const r = m.prop(p => { p.ball(0, 0, 0, .24, '#ffffff', { seg: 7, flat: 1 }); p.ball(.18, .08, 0, .17, '#ffffff', { seg: 6, flat: 1 }); }, car.x, -5, car.z, { shadow: false }); r.t = 9; return r; });

      const cam = { x: X - 2, z: Z - 1.4, y: 1.9, yaw: 0, dist: 14, pitch: .36 };
      const place = () => { tg.position.set(car.x - y.x, bump, car.z - y.z); tg.rotation.y = car.yaw - PI / 2; wg.position.set(wag.x - y.x, 0, wag.z - y.z); wg.rotation.y = wag.yaw - PI / 2; if (y.sh) { y.sh[0].position.x = car.x + Math.sin(car.yaw) * .8; y.sh[0].position.z = car.z + Math.cos(car.yaw) * .8; y.sh[1].position.x = wag.x; y.sh[1].position.z = wag.z; } };
      let bump = 0;
      const tick = (t, dt) => {
        if (dead) return; const left = stop - s; v += (clamp(left * 1.9, 0, 5) - v) * (1 - Math.exp(-dt * 3)); const ds = Math.max(0, Math.min(left, v * dt)); s += ds;
        if (s > 0) {                                                     // máy cày đi theo đường, xe rơm bị kéo theo móc
          const q = at(s), e = clamp(Math.min(s / 1.5, (LEN - s) / 1.5), 0, 1); car.x = q.x; car.z = q.z; car.yaw = turn(PI / 2, dir(s), e); const hx = car.x - Math.sin(car.yaw) * HITCH, hz = car.z - Math.cos(car.yaw) * HITCH; let ex = hx - wag.x, ez = hz - wag.z, d = hyp(ex, ez) || 1; const a = turn(Math.atan2(ex, ez), PI / 2, clamp(1 - (LEN - s) / 2.5, 0, 1)); wag.yaw = a; wag.x = hx - Math.sin(a) * BAR; wag.z = hz - Math.cos(a) * BAR;
        }
        if (left < .12 && onReach) { const f = onReach; onReach = null; f(); }
        bump = v > .4 ? Math.abs(Math.sin(s * 2.1)) * .05 : engT > 0 ? Math.sin(t * 40) * .008 : 0; wheels.forEach(([g, r]) => { g.rotation.z -= ds / r; }); place();
        const jig = clamp(1 - (t - honkT) / .5, 0, 1), up = Math.sin(jig * PI) * .22;
        kids.forEach((k, i) => { if (!k.on) return; const g = seat(k.o, ...k.at); g.y += bump + (i ? up : 0); const c = k.u < 1 ? HOP(k.u, k.from, g, 1.1) : g; k.a.root.position.set(c.x, c.y, c.z); k.a.root.rotation.y = c.yaw; if (i) { pal.x = c.x; pal.z = c.z; pal.v = 0; pal.yaw = c.yaw; pal.spot = { x: c.x, z: c.z }; if (k.u >= 1) { Q.rig.armL.rotation.x = Q.rig.armR.rotation.x = -.2; Q.rig.armL.rotation.z = .3 + jig * 2.2; Q.rig.armR.rotation.z = -.3 - jig * 2.2; } } else { P.x = c.x; P.z = c.z; P.v = 0; P.yaw = c.yaw; } });
        for (const a of pets) { const st = a.home, hop = Math.abs(Math.sin(t * 5 + a.ph)); let c; if (a.u <= 0) c = { x: st.x, y: Y0 + hop * .28, z: st.z, yaw: st.yaw }; else { const g = seat(wag, ...a.at); g.y += up * 1.2 + (v > .4 ? hop * .04 : 0); c = a.u < 1 ? HOP(a.u, { ...st, y: Y0 }, g, 1.5) : g; } a.r.g.position.set(c.x, c.y, c.z); a.r.g.rotation.y = c.yaw; a.r.g.scale.setScalar(a.s * a.gs); }
        drawFlowers(t, dt); if (engT > 0 && (engT -= dt) <= 0) { engT = v > 1 ? .17 : .26; note(v > 1 ? 82 : 62, .1, 'square', .035, 55); }
        if (engT > 0 && (puffT -= dt) < 0) { puffT = v > 1 ? .45 : .7; const f = puffs.find(p => p.t > 1.5); if (f) { const o = seat(car, .45, 2.3, 1.9); f.t = 0; f.x = o.x; f.y = o.y; f.z = o.z; } }
        for (const f of puffs) { f.t += dt; const u = f.t / 1.4; f.g.visible = u < 1; if (u < 1) { f.g.position.set(f.x + u * .5, f.y + .15 + u * 2.4, f.z); f.g.scale.setScalar((.3 + u * .6) * (u > .7 ? (1 - u) / .3 : 1) + .001); } }
        if (camOn) { cam.x = car.x * .6 + wag.x * .4; cam.z = car.z * .6 + wag.z * .4 + .4; }
      };
      y.busy = true; sol.forEach(k => { k.off = true; }); W.ticks.add(tick); let horn = null;
      m.clean(() => {
        dead = true; W.ticks.delete(tick); if (horn) horn.remove(); beds.forEach(k => { C.scene.remove(k.im); k.im.geometry.dispose(); k.im.dispose(); });
        tg.position.set(TX, 0, 0); wg.position.set(WX, 0, 0); tg.rotation.y = wg.rotation.y = 0; wheels.forEach(([g]) => { g.rotation.z = 0; }); y.busy = false; sol.forEach(k => { k.off = false; });
        for (const o of [P, pal]) if (Math.abs(o.x - y.x - .55) < 4.2 && Math.abs(o.z - y.z) < 2.2) o.z = y.z + 2.4;   // thoát lúc còn ngồi trên xe: đứng ra phía trước xe
        C.halt(); P.anim = 'idle'; pal.anim = null; P.v = pal.v = 0; C.pushOut(P, .7); C.pushOut(pal, .6);
      });

      // 1. leo lên
      C.noCar = true; m.freeze(true); m.shot(cam); const gx = X + AT[0] + TX + .1, gz = Z - 1.2, wx = X + AT[0] + WX - .5; pal.spot = { x: wx, z: gz }; await m.walk(gx, gz); await wait(500);
      const board = async (k, an) => { G.sfx('pop'); const r = k.a.root; k.from = { x: r.position.x, y: r.position.y, z: r.position.z, yaw: r.rotation.y }; k.u = 0; k.on = true; if (k === kids[0]) P.anim = an; else pal.anim = an; await tw(620, u => { k.u = u; }); k.u = 1; };
      const s0 = talk(0); await board(kids[0], 'sit'); await board(kids[1], 'sit'); engT = .1; noise(.35, 160, .2); await s0; await wait(300);

      // 2. chạy; nút kèn to góc phải
      const honk = () => { honkT = C.now; note(392, .16, 'square', .1); setTimeout(() => { if (!dead) note(523, .28, 'square', .1); }, 170); };
      horn = G.el('button', 'CT-b CT-act', '🎺'); horn.setAttribute('aria-label', 'Bấm kèn'); horn.onclick = honk; C.el.appendChild(horn); honk(); camOn = true; Object.assign(cam, { dist: 16.5, pitch: .46, y: 1.6 });
      const all = G.shuffle([['duck', duck, .95], ['pig', pig, .95], ['lamb', lamb, .9], ['chick', p => chick(p), 1.15]]).slice(0, 2), stops = [.27 + Math.random() * .06, .55 + Math.random() * .08].map(k => k * LEN);
      all.forEach(([kind, draw, sc], i) => { const d = stops[i] - HITCH - BAR, q = at(d), a = dir(d), sd = [-1, 1].map(k => ({ x: q.x + Math.cos(a) * 2.15 * k, z: q.z - Math.sin(a) * 2.15 * k })).sort((p1, p2) => near(p2.x, p2.z, d, 3.5) - near(p1.x, p1.z, d, 3.5))[0]; seeds.forEach(f => { if (hyp(f.x - sd.x, f.z - sd.z) < 1) f.d = 1e9; }); pets.push({ kind, r: m.prop(draw, sd.x, 0, sd.z, { sr: .6 }), s: sc, gs: 1, u: 0, ph: i * 2, home: { ...sd, yaw: .2 * (q.x > sd.x ? 1 : -1) }, at: [i ? .4 : -.4, 1, -.62] }); });
      const ride = d => m.guard(new Promise(res => { stop = d; onReach = res; }));
      for (let i = 0; i < 2; i++) { await ride(stops[i]); CRY[pets[i].kind](); if (!i) talk(1); const a = pets[i]; await wait(250); G.sfx('pop'); await tw(750, u => { a.u = Math.max(.001, u); }); a.u = 1; honk(); await wait(350); }
      stop = LEN; onReach = null; await m.guard(new Promise(res => { const k = () => { if (dead || s > LEN * .74) { W.ticks.delete(k); res(); } }; W.ticks.add(k); })); G.sfx('star'); talk(2);
      await ride(LEN); s = LEN; camOn = false; horn.remove(); horn = null; engT = 0; noise(.3, 140, .15);

      // 3. xuống xe, cùng nhau ngắm hoa
      Object.assign(cam, { x: X - 1.5, z: Z + .8, y: 1.8, dist: 15, pitch: .42 }); const down = (k, x, z) => { k.from = { x, y: Y0, z, yaw: 0 }; return tw(600, u => { k.u = Math.min(.999, 1 - u); }).then(() => { k.on = false; if (k === kids[0]) { P.x = x; P.z = z; P.yaw = 0; P.anim = 'idle'; } else { pal.x = x; pal.z = z; pal.yaw = 0; pal.anim = null; pal.spot = { x, z }; } }); };
      G.sfx('pop'); await Promise.all([down(kids[0], gx - .6, Z + .3), down(kids[1], wx + 1.1, Z + .3)]); pets.forEach((a, i) => { a.home = { x: X + AT[0] + (i ? 4.4 : -3.6), z: Z + .5, yaw: 0 }; }); G.sfx('pop'); await tw(700, u => { pets.forEach(a => { a.u = 1 - u; }); });
      P.anim = pal.anim = 'cheer'; pets.forEach(a => CRY[a.kind]()); G.sfx('win'); await wait(1900); P.anim = pal.anim = 'wave'; await tw(800, u => { wilt = 1 - u; pets.forEach(a => { a.gs = Math.max(.001, 1 - u); }); }); P.anim = 'idle'; pal.anim = null;
    },
  });
})();

