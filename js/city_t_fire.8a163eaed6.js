// ===== Trò trong phố ở Trạm Cứu Hỏa =====
// fire1: chạy vào tháp, chuông reo, ra sân thượng rồi ôm cột vàng trượt xoay tròn xuống phao êm.
// fire2: súng nước phun vọt lên trời, cầu vồng hiện từng màu, bong bóng đưa hai bé lên đỉnh rồi trượt cầu vồng xuống đống bọt.
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
  const RED = '#e8392f', GOLD = '#ffc93d', WARM = '#ffd98a', SCALE = [523, 587, 659, 784, 880, 1047], BOW = ['#ff5d5d', '#ff9f43', '#ffd93b', '#6cd45a', '#45b4f5', '#a77bf0'];
  const ease = u => u * u * (3 - 2 * u), turns = { fire1: 0, fire2: 0 };

  // ---------- đồ dùng chung: giờ, đặt hai bé vào chỗ bất kỳ. Thoát giữa chừng thì mọi thứ tự gỡ
  function kit(m, b) {
    const T = window.THREE, P = C.player, pal = C.pal, V = (x, y, z) => new T.Vector3(b.x + x, y, b.z + z), Y = new T.Vector3(0, 1, 0), my = new Set(), dead = new Set(), kids = [];   // V: toạ độ trong khu
    const tick = f => { W.ticks.add(f); my.add(f); return () => { W.ticks.delete(f); my.delete(f); }; };
    const flow = (ms, f = () => {}) => m.guard(new Promise(res => { const t0 = C.now; dead.add(res); const off = tick(t => { const u = Math.min(1, (t - t0) * 1000 / ms); f(u); if (u >= 1) { off(); dead.delete(res); res(); } }); }));
    const talk = t => { const p = m.say(t); p.catch(() => {}); return p; }, yawQ = y => new T.Quaternion().setFromAxisAngle(Y, y);
    for (const [who, a] of [[P, C.hero.a], [pal, pal.a]]) {
      const k = { who, a, sink: a.height > 2.1 ? .36 : .31, p: new T.Vector3(), q: new T.Quaternion(), get: null, hop: null };
      k.hopTo = (get, ms, h = 1) => { const a0 = k.p.clone(), q0 = k.q.clone(); k.get = get; k.hop = { a0, q0, u: 0, h }; return flow(ms, u => { if (k.hop) k.hop.u = u; }).then(() => { k.hop = null; }); };
      k.stand = (x, y, z, yaw = 0) => { const p = V(x, y, z), q = yawQ(yaw); return () => ({ p, q }); };
      k.run = async (pts, ms, yaw) => {                                 // chạy theo đường gấp khúc, mặt quay theo hướng đi
        const L = [k.p.clone(), ...pts.map(a => V(...a))], D = [0], p = new T.Vector3(), f = new T.Vector3(0, 0, 1).applyQuaternion(k.q); let u = 0, y = Math.atan2(f.x, f.z), last = C.now;
        for (let i = 1; i < L.length; i++) D.push(D[i - 1] + L[i].distanceTo(L[i - 1])); const all = D[D.length - 1] || 1; k.anim('run');
        k.get = () => { const d = u * all; let i = 1; while (i < D.length - 1 && D[i] < d) i++; p.copy(L[i - 1]).lerp(L[i], (d - D[i - 1]) / (D[i] - D[i - 1] || 1)); let e = (u >= 1 && yaw != null ? yaw : Math.atan2(L[i].x - L[i - 1].x, L[i].z - L[i - 1].z)) - y; e = Math.atan2(Math.sin(e), Math.cos(e)); y += e * Math.min(1, (C.now - last) * 12); last = C.now; return { p, q: yawQ(y) }; };
        await flow(ms, v => { u = v; }); k.anim(null);
      };
      k.anim = s => { if (who === P) P.anim = s || 'idle'; else pal.anim = s; };
      k.settle = (x, z, yaw = 0) => { who.x = b.x + x; who.z = b.z + z; who.yaw = yaw; who.v = 0; if (who === pal) pal.spot = { x: who.x, z: who.z }; k.get = null; a.root.rotation.set(0, yaw, 0); };
      kids.push(k);
    }
    tick(() => { for (const k of kids) { if (!k.get) { k.p.copy(k.a.root.position); k.q.copy(k.a.root.quaternion); continue; } const g = k.get(), h = k.hop; if (h) { k.p.copy(h.a0).lerp(g.p, h.u); k.p.y += Math.sin(h.u * PI) * h.h; k.q.copy(h.q0).slerp(g.q, ease(h.u)); } else { k.p.copy(g.p); k.q.copy(g.q); } k.a.root.position.copy(k.p); k.a.root.quaternion.copy(k.q); } });
    m.clean(() => { my.forEach(f => W.ticks.delete(f)); my.clear(); for (const k of kids) { k.get = k.hop = null; k.a.root.rotation.set(0, k.who.yaw, 0); k.a.root.position.set(k.who.x, .14, k.who.z); } P.anim = 'idle'; pal.anim = null; dead.forEach(r => r()); });
    // mảnh vui bay tung ra rồi biến mất
    const burst = (x, y, z, n, draw) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + Math.random(), v = 2 + Math.random() * 2.4, up = 4 + Math.random() * 3, o = V(x, y, z), f = m.prop(p => draw(p, i), o.x, o.y, o.z, { shadow: false }), t0 = C.now, off = tick(t => { const s = t - t0; f.g.position.set(o.x + Math.cos(a) * v * s, Math.max(.3, o.y + up * s - 5 * s * s), o.z + Math.sin(a) * v * s); f.g.rotation.set(0, s * 3 + i, s * 2); f.g.scale.setScalar(clamp((1.7 - s) * 2.5, .01, 1)); if (s > 1.7) { off(); f.remove(); } }); } };
    // vật dùng hình riêng (không qua cọ vẽ)
    const add = (o, ...junk) => { C.scene.add(o); m.clean(() => { C.scene.remove(o); junk.forEach(j => j.dispose()); }); return o; };
    return { T, V, tick, flow, talk, yawQ, burst, add, kids, hero: kids[0], pal: kids[1], prop: (d, x, y, z, o) => m.prop(d, b.x + x, y, b.z + z, { shadow: false, ...o }), shot: s => m.shot({ ...s, x: b.x + s.x, z: b.z + s.z }) };
  }
  const star = c => p => { for (let i = 0; i < 5; i++) p.cone(0, 0, 0, .13, .42, c, { seg: 4, rz: i * PI * .4 }); };
  const BITS = [(p, i) => star(BOW[i % 6])(p), (p, i) => p.ball(0, 0, 0, .24, i % 2 ? '#ffffff' : '#c9f1ff', { seg: 8 }), (p, i) => { const c = i % 2 ? '#ff7aa2' : '#ff5d7a'; for (const s of [-1, 1]) p.ball(s * .12, .1, 0, .17, c, { seg: 7 }); p.cone(0, .02, 0, .25, .36, c, { seg: 7, rx: PI }); }];

  // ==================== 1. TỤT CỘT ====================
  const A = [-6.4, -5.3], TX = -10.6, TZ = -11, TOP = 9.94;             // chân cột, tâm tháp, mặt sân thượng
  C.toy({
    id: 'fire1', block: 'fire', at: A, icon: '🧑‍🚒', name: 'Tụt cột cứu hỏa', r: 4,
    build(p) {
      // cột vàng
      p.cyl(0, 0, 0, .13, 13, GOLD, { seg: 10 }); p.ball(0, 13.1, 0, .34, GOLD, { seg: 10 }); p.cyl(0, 0, 0, .5, .16, '#c98a1c', { seg: 12 });
      // ban công có lỗ tròn ở giữa, lan can ba phía
      const y = 9.55, w = '#fff3dc'; p.box(0, y, -2.12, 3.3, .25, 1.75, w); p.box(0, y, 1.42, 3.3, .25, .4, w); for (const s of [-1, 1]) p.box(s * 1.45, y, 0, .4, .25, 2.5, w);
      p.ring(0, y + .25, 0, 1.24, .09, RED, { rx: PI / 2, seg: 22 });
      for (const s of [-1, 1]) { for (const z of [-1.9, -.1, 1.52]) p.box(s * 1.55, y + .25, z, .14, 1, .14, '#ffffff'); for (const h of [.65, 1.15]) p.box(s * 1.55, y + h, -.2, .1, .1, 3.5, h > 1 ? GOLD : '#ffffff'); p.box(s * 1.3, y - 1.3, -2.98, .18, 1.75, .18, RED, { rx: .8 }); }
      for (const h of [.65, 1.15]) p.box(0, y + h, 1.52, 3.1, .1, .1, h > 1 ? GOLD : '#ffffff');
      // nhà cầu thang trên sân thượng: hai bé đi ra từ đây
      p.at(.7, 9.65, -6.2, 0, q => { q.box(0, 0, 0, 2.1, 2.9, 1.7, '#e2604c'); q.box(0, 2.9, .1, 2.5, .25, 2.2, '#ffffff'); q.box(0, .05, .84, 1.75, 2.65, .1, '#ffffff'); q.box(0, .05, .9, 1.45, 2.45, .08, '#8a5230', { top: WARM, flat: 1 }); });
      p.post(0, 0, 1.45);
      // phao tròn êm dưới chân cột (cử động được để lún xuống)
      p.part(0, 0, 0, q => { const T = window.THREE, g = new T.TorusGeometry(1.3, .46, 8, 4, PI / 4); for (let i = 0; i < 8; i++) q.raw(g, 0, .48, 0, 1, 1, 1, i % 2 ? '#ffffff' : RED, { rx: PI / 2, rz: i * PI / 4 }); g.dispose(); });
    },
    lines: () => [...L1, ...E1],
    async run(m, y) {
      const b = C.blocks.fire, L = G.KID === 'bean' ? E1 : L1, K = kit(m, b), { hero, pal, V, T } = K, n = turns.fire1++, bits = BITS[n % 3], cush = y.parts[0].g;
      m.clean(() => cush.scale.set(1, 1, 1)); m.freeze(true);
      K.shot({ x: -8, z: -6, y: 5.2, yaw: 0, dist: 19, pitch: .26 }); C.pal.spot = { x: b.x - 9.2, z: b.z - 3.4 };
      // chuông tháp lắc mạnh hơn
      const bell = b.parts.find(a => Math.abs(a.x - TX) < .1 && a.y > 12), old = bell && bell.tick; let ring = 0, want = 0, ph = 0, side = 0;
      if (bell) { bell.tick = (g, t, dt) => { old(g, t, dt); ring += (want - ring) * Math.min(1, dt * 3); ph += dt * 6.5; const s = Math.sin(ph); g.rotation.z = g.rotation.z * (1 - ring) + s * .52 * ring; if (ring > .5 && Math.sign(s) !== side) { side = Math.sign(s); note(side > 0 ? 1047 : 880, .7, 'triangle', .16); note(side > 0 ? 2093 : 1760, .4, 'sine', .05); } }; m.clean(() => { bell.tick = old; }); }
      await m.walk(b.x - 10.6, b.z - 4.4); C.player.yaw = PI; await K.flow(250); want = 1; K.talk(L[0]);
      // cửa tháp mở ra, hai bé chạy vào
      const leaf = [-1, 1].map(s => K.prop(p => { p.box(-s * .5, 0, 0, 1, 3.1, .1, '#3f7fc4'); p.box(-s * .5, 1.7, .04, .62, 1, .08, '#5b9be0'); p.box(-s * .5, .35, .04, .62, 1, .08, '#5b9be0'); p.ball(-s * .84, 1.6, .12, .12, GOLD, { seg: 7 }); }, TX + s, .1, TZ + 3.3)), hall = K.prop(p => p.box(0, 0, 0, 1.96, 3.08, .06, '#8a5230', { top: WARM, flat: 1 }), TX, .1, TZ + 3.2);
      const door = (a, z, ms) => K.flow(ms, u => { const e = a + (z - a) * ease(u); leaf[0].g.rotation.y = -e * 1.85; leaf[1].g.rotation.y = e * 1.85; });
      G.sfx('pop'); await door(0, 1, 550);
      const inside = [[TX, .36, -6.9], [TX, .36, -9.6]], go = hero.run(inside, 1050); await K.flow(420); await Promise.all([go, pal.run([[TX, .14, -5.6], ...inside], 1250)]);
      K.flow(100).then(() => door(1, 0, 450)).catch(() => {});
      // tiếng chân lên cầu thang, cửa sổ sáng đèn có hai cái bóng nhỏ chạy qua
      K.shot({ x: -8.6, z: -7, y: 9, yaw: 0, dist: 18, pitch: .2 });
      const lit = K.prop(p => { p.box(0, 0, 0, 1.4, 1.45, .06, '#fff0a8', { flat: 1 }); p.box(0, 0, .06, .09, 1.45, .06, '#ffffff'); p.box(0, .7, .06, 1.4, .09, .06, '#ffffff'); }, TX, 7.65, TZ + 2.93); lit.g.scale.setScalar(.001);
      const heads = [0, 1].map(i => K.prop(p => { p.ball(0, 0, 0, .3 - i * .04, '#6b4a5e', { seg: 9, sz: .1, flat: 1 }); p.box(0, -.62, 0, .34, .4, .03, '#6b4a5e', { flat: 1 }); }, TX, 0, TZ + 2.98)); heads.forEach(h => { h.g.visible = false; });
      let st = -1; await K.flow(1900, u => { const k = Math.floor(u * 9); if (k !== st) { st = k; note(330 * 2 ** (k / 9), .12, 'triangle', .2); } lit.g.scale.setScalar(clamp(u > .2 ? Math.min((u - .2) * 8, (1 - u) * 12) : 0, .001, 1)); heads.forEach((h, i) => { const v = (u - .3 - i * .12) / .42; h.g.visible = v > 0 && v < 1 && u < .92; h.g.position.x = b.x + TX - .4 + v * .8; h.g.position.y = 8.35 + .14 + Math.abs(Math.sin(v * 9)) * .1; }); });
      lit.remove(); heads.forEach(h => h.remove());
      // ra sân thượng
      K.shot({ x: -6.4, z: -7.4, y: 11, yaw: .12, dist: 13, pitch: .34 }); hero.get = hero.stand(-5.7, TOP, -11.5); pal.get = pal.stand(-5.7, TOP, -11.6);
      G.sfx('pop'); const out = hero.run([[-5.7, TOP, -10], [-6.6, TOP, -8.5], [-7.3, TOP, -7.35]], 1150, .3); await K.flow(480); await Promise.all([out, pal.run([[-5.7, TOP, -10], [-5.5, TOP, -8.6]], 950, 0)]);
      want = 0; hero.anim('wave'); pal.anim('wave'); K.talk(L[1]); await K.flow(1500); hero.anim(null); pal.anim(null);
      // trượt: ôm cột, xoay vòng quanh. Mỗi lần một kiểu
      const face = {}, slide = async (k, i) => {
        const dir = i ? -1 : 1, spin = [2, 3, 2][n % 3], S = { u: 0 }, p = new T.Vector3(), base = PI, end = base + dir * (spin * 2 * PI - PI);
        const fall = n % 3 === 1 ? u => (u < .4 ? .42 * ease(u / .4) : u < .6 ? .42 + .03 * Math.sin((u - .4) * 5 * PI) : .42 + .58 * ((u - .6) / .4) ** 1.5) : n % 3 === 2 ? u => (Math.floor(u * 3) + ease(u * 3 % 1)) / 3 : u => u * u * (1.7 - .7 * u);
        k.get = () => { const u = Math.min(1, S.u), f = base + (end - base) * u, r = .6 + .7 * ease(clamp((u - .93) / .07, 0, 1)); p.copy(V(A[0] + Math.sin(f) * r, TOP + .15 - k.sink - (TOP - .75) * fall(Math.min(u, .9999)), A[1] + Math.cos(f) * r)); return { p, q: K.yawQ(f + PI) }; };
        k.anim('sit'); G.sfx('pop'); const g = k.get; await k.hopTo(g, 480, .5); note(i ? 1500 : 1250, 2.3, 'sine', .11, i ? 420 : 330); face[i] = 1;
        await K.flow(2700, u => { S.u = u; });
        // lún phao, nảy lên, nhảy ra ngoài
        k.anim('cheer'); noise(.25, 500, .3); note(220, .3, 'sine', .3, 120); K.burst(A[0], .8, A[1], 9, bits); squash();
        await k.hopTo(k.stand(...(i ? [-4.6, .14, -2] : [-8, .14, -2]), 0), 620, 1.7); G.sfx('star');
      };
      let sq = 9; K.tick((t, dt) => { sq += dt; const e = Math.exp(-sq * 4) * Math.cos(sq * 17) * .55; cush.scale.set(1 + e * .3, 1 - e, 1 + e * .3); }); const squash = () => { sq = 0; };
      const cam = { x: b.x - 6.4, z: b.z - 5.2, y: 11, yaw: 0, dist: 13.5, pitch: .3 }; const lead = n % 2 ? pal : hero, tail = lead === hero ? pal : hero;   // lượt lẻ thì em (hoặc anh) trượt trước
      if (lead === pal) { await pal.run([[-6.2, TOP, -7.35]], 380, 0); }
      m.shot(cam); K.tick(() => { cam.y = clamp((lead.p.y + tail.p.y) / 2 + 1, 2.6, 11); cam.dist = 13.5 + (11 - cam.y) * .25; });
      const one = slide(lead, lead === hero ? 0 : 1); await K.flow(700); await Promise.all([tail.run([[lead === hero ? -6.2 : -6.6, TOP, -7.4]], 380, 0).then(() => slide(tail, tail === hero ? 0 : 1)), one]);
      hero.anim('cheer'); pal.anim('cheer'); G.sfx('win'); await Promise.all([K.talk(L[2]), K.flow(1700)]);
      hero.anim(null); pal.anim(null); hero.settle(-8, -2); pal.settle(-4.6, -2); await K.flow(150);
    },
  });
  const L1 = ['Leng keng! Mình lên tháp nào!', 'Ôm chắc cột rồi trượt xuống nhé!', 'Hạ cánh êm ru! Vui quá!'], E1 = [EN('Ding ding! Up we go!'), EN('Hold tight! Slide down!'), EN('Soft landing! So much fun!')];

  // ==================== 2. SÚNG NƯỚC CẦU VỒNG ====================
  const N = [10.2, -1.9], R = 8.4, CX = .8, CY = -2.8, CZ = 3.2, BAND = .37;   // súng nước; vòng tròn cầu vồng
  const arch = (T, r1, r0, d, col) => {                                  // dải cong nửa vòng, vẽ dần được từ phải sang trái bằng setDrawRange
    const P = [], Nn = [], K = [], I = [], c = new T.Color(col), n = 44, a0 = -1.25;
    const quad = (a, b2, f, nx) => { for (const [ang, r, z] of f(a, b2)) { P.push(CX - Math.sin(ang) * r, CY + Math.cos(ang) * r, z); const v = nx(ang); Nn.push(...v); K.push(c.r, c.g, c.b); } const o = P.length / 3 - 4; I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
    for (let i = 0; i < n; i++) { const a = a0 + i / n * 2.5, b2 = a0 + (i + 1) / n * 2.5; quad(a, b2, (s, e) => [[s, r1, d], [e, r1, d], [e, r0, d], [s, r0, d]], () => [0, .35, .94]); quad(a, b2, (s, e) => [[s, r1, -d], [e, r1, -d], [e, r1, d], [s, r1, d]], s => [-Math.sin(s), Math.cos(s), 0]); quad(a, b2, (s, e) => [[s, r0, d], [e, r0, d], [e, r0, -d], [s, r0, -d]], s => [Math.sin(s), -Math.cos(s), 0]); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I); return { g, n };
  };
  C.toy({
    id: 'fire2', block: 'fire', at: N, icon: '🌈', name: 'Súng nước cầu vồng', r: 3.8,
    build(p) {
      p.cyl(0, 0, 0, .85, .3, GOLD, { seg: 14 }); p.cyl(0, .3, 0, .55, .7, RED, { seg: 12, r2: .4 }); p.post(0, 0, .7);
      const hose = [[.3, .4], [.2, -1.1], [-.7, -2.1], [-1.9, -2.5], [-3, -2.6]]; for (let i = 0; i < 4; i++) { const [x, z] = hose[i], [u, v] = hose[i + 1]; p.at(x, 0, z, Math.atan2(u - x, v - z), q => q.cyl(0, .16, 0, .16, Math.hypot(u - x, v - z) + .08, '#fff3dc', { seg: 7, rx: PI / 2 })); }
      p.part(0, 1.15, 0, q => { q.ball(0, 0, 0, .5, RED, { seg: 11 }); q.cyl(0, 0, 0, .27, 1.55, GOLD, { seg: 11, r2: .2, rz: .6 }); q.cyl(-.8, 1.16, 0, .3, .3, RED, { seg: 11, rz: .6 }); q.ring(0, 0, .5, .42, .07, '#ffffff', { seg: 14 }); q.box(0, -.36, .47, .08, .72, .06, '#ffffff'); q.box(0, -.04, .47, .72, .08, .06, '#ffffff'); q.box(.62, -.1, 0, .8, .12, .12, '#4b5568'); q.box(1, -.12, 0, .16, .16, .9, INK); });
    },
    lines: () => [...L2, ...E2],
    async run(m, y) {
      const b = C.blocks.fire, L = G.KID === 'bean' ? E2 : L2, K = kit(m, b), { hero, pal, V, T } = K, n = turns.fire2++, gun = y.parts[0].g, rnd = Math.random;
      m.clean(() => { gun.rotation.z = 0; gun.position.y = 1.15; }); m.freeze(true); C.pal.spot = { x: b.x + 8.4, z: b.z + .3 };
      K.shot({ x: 3.4, z: .5, y: 3.4, yaw: 0, dist: 19, pitch: .24 }); await m.walk(b.x + 10.6, b.z + .5);
      K.flow(260).then(() => pal.run([[10.6, .14, .7], [12.7, .14, .7]], 750, -2.2)).catch(() => {}); await hero.run([[11.7, .14, -.4], [11.75, .14, -1.8]], 700, -PI / 2); hero.get = hero.stand(11.75, .14, -1.8, -PI / 2); hero.anim('idle');
      K.talk(L[0]); K.shot({ x: 1, z: 1.6, y: 3.9, yaw: 0, dist: 21.5, pitch: .22 });
      // súng nước rung lấy hơi rồi phun: 210 giọt, một lượt vẽ
      let kick = 0; K.tick((t, dt) => { gun.rotation.z = Math.sin(t * 38) * .035 * kick + Math.sin(t * 1.3) * .07 * kick; gun.position.y = 1.15 + Math.sin(t * 31) * .02 * kick; });
      for (const f of [180, 240, 320]) { note(f, .22, 'sawtooth', .07, f * 1.3); await K.flow(210, u => { kick = u * .6; }); }
      const cnt = 210, sg = new T.SphereGeometry(1, 7, 5), sm = new T.MeshBasicMaterial({ color: '#ffffff' }), wet = K.add(new T.InstancedMesh(sg, sm, cnt), sg, sm); wet.frustumCulled = false; m.clean(() => wet.dispose());
      const D = Array.from({ length: cnt }, (_, i) => ({ r: .11 + rnd() * .14, a: rnd() * 2 * PI, s: .1 + rnd() * .55, h: rnd() })), M = new T.Matrix4(), col = new T.Color(), t0 = C.now; let t1 = 1e9; D.forEach((d, i) => wet.setColorAt(i, col.set(['#7fd0ff', '#dff6ff', '#a9e4ff', '#ffffff'][i % 4])));
      K.tick(t => { for (let i = 0; i < cnt; i++) { const d = D[i], v = (t - t0) * .62 + i / cnt, u = v % 1, born = t - u / .62, on = born >= t0 && born <= t1, far = -6.4 + Math.sin(born * 1.4) * 1.6, H = 6 + Math.sin(born * 2.1) * .7; let k = on ? d.r * (.7 + u * .9) : 0; const w = d.s * u * 1.5; let x = 9.25 + (far - 9.25) * u, yy = 2.65 - 2.4 * u + 4 * H * u * (1 - u), z = -1.9 + 1.2 * u; if (u > .95) { k *= (1 - u) * 20; yy += (u - .95) * 18 * d.h; } M.makeScale(k, k, k).setPosition(b.x + x + Math.cos(d.a) * w, Math.max(.2, yy + Math.sin(d.a) * w), b.z + z + Math.sin(d.a * 3) * w); wet.setMatrixAt(i, M); } wet.instanceMatrix.needsUpdate = true; });
      kick = 1; const hiss = () => { noise(1.1, 2600, .16); noise(1.1, 900, .1); }; hiss(); const wind = K.tick(((l = C.now) => t => { if (t - l > .9 && t < t1) { l = t; hiss(); } })()); pal.anim('cheer'); await K.flow(1500);
      // cầu vồng mọc từng màu, mỗi màu một nốt
      const tune = n % 2 ? [...SCALE].reverse() : SCALE, bow = BOW.map((c, i) => { const { g, n: s } = arch(T, R - i * BAND, R - (i + 1) * BAND, .75, c), o = new T.Mesh(g, C.mat()); o.position.set(b.x, .14, b.z + CZ); g.setDrawRange(0, 0); o.frustumCulled = false; K.add(o, g); return { g, s }; });
      let hit = -1; await K.flow(2600, u => { bow.forEach((o, i) => { const v = clamp((u * 2.6 - i * .28) / 1.15, 0, 1); o.g.setDrawRange(0, Math.round(ease(v) * o.s) * 18); }); const k = Math.min(5, Math.floor(u * 2.6 / .28)); if (k !== hit && u < .7) { hit = k; note(tune[k], .5, 'triangle', .24); } }); G.sfx('star');
      // nước nghỉ, súng thổi hai bong bóng to đưa hai bé lên đỉnh
      t1 = C.now; pal.anim(null); K.flow(500, u => { kick = 1 - u; }).catch(() => {}); K.talk(L[1]);
      await hero.run([[11.6, .14, -.3], [10.1, .14, .7]], 560, -PI / 2);
      const cam = { x: b.x + 1, z: b.z + 1.6, y: 3.9, yaw: 0, dist: 21.5, pitch: .22 }; m.shot(cam); let near = 0; const eye = K.tick((t, dt) => { near = Math.min(1, near + dt * .8); const x = (hero.p.x + pal.p.x) / 2 - b.x, yy = (hero.p.y + pal.p.y) / 2; cam.x = b.x + x * .5; cam.z = b.z + 2.2; cam.y = Math.max(2.8, yy * .7 + 1.1); cam.dist = 21.5 - 6 * near; });
      const on = a => V(CX - Math.sin(a) * R, CY + Math.cos(a) * R + .14, CZ), bg = new T.SphereGeometry(1, 22, 16), tint = [['#9fe3ff', '#ffc2e2'], ['#b8f2b0', '#ffe49a'], ['#d4bcff', '#9fe3ff']][n % 3];
      const float = async (k, i) => {
        const rr = k.a.height * .5 + .42, mat = new T.MeshBasicMaterial({ color: tint[i], transparent: true, opacity: .5, depthWrite: false, side: T.BackSide }), ball = K.add(new T.Mesh(bg, mat), mat), glint = K.prop(p => { p.ball(-.5, .62, .56, .13, '#ffffff', { seg: 7, flat: 1 }); p.ball(-.68, .4, .56, .07, '#ffffff', { seg: 6, flat: 1 }); }, 0, 0, 0); ball.renderOrder = 2; let gr = 0, pop = 0;
        const off = K.tick(t => { const s = rr * gr * (1 + pop), w = Math.sin(t * 5 + i) * .035; ball.position.set(k.p.x, k.p.y + k.a.height * .5, k.p.z); ball.scale.set(s * (1 + w), s * (1 - w), s * (1 + w)); glint.g.position.copy(ball.position); glint.g.scale.setScalar(Math.max(.001, s)); });
        note(300, .5, 'sine', .22, 700); await K.flow(480, u => { gr = ease(u); }); const a = k.p.clone(), top = on(i ? -.17 : .12), e = top.clone(); e.y += .9; const c = a.clone(); c.y = 9; c.x += .8; let v = 0; const q = k.q.clone(), p = new T.Vector3();
        k.get = () => { const s = ease(v), z = 1 - s; p.set(a.x * z * z + 2 * c.x * z * s + e.x * s * s, a.y * z * z + 2 * c.y * z * s + e.y * s * s + Math.sin(C.now * 3 + i) * .08 * Math.sin(v * PI), a.z * z * z + 2 * a.z * z * s + e.z * s * s); return { p, q }; };
        await K.flow(3300, u => { v = u; }); G.sfx('pop'); K.flow(140, u => { pop = u * .35; mat.opacity = .5 * (1 - u); }).then(() => { off(); ball.visible = false; glint.remove(); }).catch(() => {}); K.burst(k.p.x - b.x, k.p.y + 1, k.p.z - b.z, 6, BITS[1]);
        k.anim('sit'); await k.hopTo(ride(k, i, () => 0), 360, .15);
      };
      // chỗ ngồi trên lưng cầu vồng, nghiêng theo độ dốc
      const Zz = new T.Vector3(0, 0, 1), ride = (k, i, at) => { const p = new T.Vector3(), a0 = i ? -.17 : .12; return () => { const a = a0 + (1.16 - a0) * at(), up = on(a); p.set(up.x + Math.sin(a) * k.sink, up.y - Math.cos(a) * k.sink, up.z); return { p, q: new T.Quaternion().setFromAxisAngle(Zz, a).multiply(K.yawQ(-PI / 2)) }; }; };
      const h1 = float(hero, 0); await K.flow(450); await Promise.all([h1, float(pal, 1)]); m.clean(() => bg.dispose());
      // đống bọt đợi sẵn ở chân cầu vồng
      const FX = -8.5, foam = K.prop(p => { for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * 1.75; p.ball(Math.cos(a) * r, .28 + (1 - r / 2) * .4, Math.sin(a) * r, .62 - r * .1, ['#ffffff', '#e4f7ff', n % 3 === 1 ? '#ffe3f1' : '#f4fbff'][i % 3], { seg: 9 }); } if (n % 3 === 2) for (const [x, z] of [[1.3, 1.3], [-1.2, 1.4], [0, 1.9]]) p.at(x, .5, z, .3 - x * .3, d => { d.ball(0, .2, 0, .34, '#ffd84d', { seg: 8, sy: .75, sz: 1.25 }); d.ball(0, .6, .2, .25, '#ffd84d', { seg: 8 }); d.cone(0, .57, .4, .1, .22, '#ff9f43', { seg: 5, rx: PI / 2 }); }); }, FX, 0, CZ);
      let fs = 9; K.tick((t, dt) => { fs += dt; const e = Math.exp(-fs * 4) * Math.cos(fs * 15) * .4; foam.g.scale.set(grow * (1 + e * .4), Math.max(.001, grow * (1 - e)), grow * (1 + e * .4)); }); let grow = .001; await K.flow(350, u => { grow = Math.max(.001, ease(u)); }); K.talk(L[2]); eye();
      K.shot({ x: -2.6, z: 2.4, y: 3.2, yaw: .1, dist: 18, pitch: .22 });
      const hats = [], slide = async (k, i) => {
        let u = 0; k.get = ride(k, i, () => u); note(500, 1.7, 'sine', .13, 1500); let sc = 0; await K.flow(1900, v => { u = v * v * (1.5 - .5 * v); if (v * 6 > sc) { note(SCALE[5 - Math.min(5, sc)] * (i ? 1.5 : 1), .16, 'triangle', .1); sc++; } });
        k.anim('cheer'); await k.hopTo(k.stand(FX + (i ? .75 : -.7), .14, CZ, 0), 420, .7); fs = 0; noise(.45, 1200, .35); note(260, .3, 'sine', .25, 110); K.burst(FX, .9, CZ, 9, n % 3 === 1 ? BITS[2] : BITS[1]);
        const hat = K.prop(p => { p.ball(0, .02, 0, .42, '#ffffff', { seg: 9, sy: .6 }); p.ball(.12, .3, 0, .27, '#f0faff', { seg: 8 }); p.ball(-.03, .52, 0, .15, '#ffffff', { seg: 7 }); }, 0, 0, 0), up = new T.Vector3(); hats.push(hat); K.tick(() => { up.set(0, k.a.height - .02, 0).applyQuaternion(k.q); hat.g.position.copy(k.p).add(up); hat.g.position.y += k.a.rig.root.position.y; hat.g.quaternion.copy(k.q); });
      };
      const s1 = slide(hero, 0); await K.flow(480); await Promise.all([s1, slide(pal, 1)]); await K.flow(650);
      hero.anim(null); pal.anim(null); G.sfx('pop'); const j = hero.hopTo(hero.stand(-9.4, .14, 6.6), 620, 1.3); await K.flow(160); await Promise.all([j, pal.hopTo(pal.stand(-7, .14, 6.6), 620, 1.3)]);
      hero.anim('cheer'); pal.anim('cheer'); G.sfx('win'); await K.flow(1500);
      // cầu vồng tan dần theo chiều cũ, bọt xẹp, mũ bọt bay mất
      hero.anim('wave'); pal.anim('wave'); await K.flow(1100, u => { bow.forEach(o => { const s = Math.round(ease(u) * o.s); o.g.setDrawRange(s * 18, (o.s - s) * 18); }); grow = Math.max(.001, 1 - u); hats.forEach(h => h.g.scale.setScalar(Math.max(.001, 1 - u))); });
      hero.anim(null); pal.anim(null); wind(); hero.settle(-9.4, 6.6); pal.settle(-7, 6.6); await K.flow(150);
    },
  });
  const INK = '#2b2140', L2 = ['Phun nước lên trời nào!', 'Bong bóng đưa mình lên cầu vồng!', 'Trượt cầu vồng! Vui quá!'], E2 = [EN('Spray the water up high!'), EN('Float up to the rainbow!'), EN('Rainbow slide! Wheee!')];
})();


// ===== Trò trong phố, khu Gara Xe =====
// garage1: rửa xe. Xe con vật lấm bùn chạy vào, chạm màn hình thì bọt nở ra, chui qua cổng bàn chải quay, sạch lấp lánh rồi chở hai bé đi dạo.
// garage2: bơm bóng. Bé nhún lên bơm, bóng to dần thành hình, rồi xì hơi bay vòng vèo hoặc tách thành thật nhiều bóng nhỏ.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = n => Math.floor(Math.random() * n), R = (a, b) => a + Math.random() * (b - a);
  const INK = '#2b3560', SUN = '#ffcb45', CORAL = '#ff6f61', MINT = '#7fd8c4', CREAM = '#fff3dc', BLUE = '#4a94ea';
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a), PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const last = {}, pick = (k, n) => (last[k] = last[k] == null ? rnd(n) : (last[k] + 1) % n);     // lần đầu ngẫu nhiên, sau đó lần lượt
  const every = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };
  const onTap = (m, f) => { const cv = C.el.querySelector('.CT-cv'); cv.addEventListener('pointerdown', f); m.clean(() => cv.removeEventListener('pointerdown', f)); };
  const lin = (m, ms, f) => m.tween(ms, u => f(u < .5 ? Math.sqrt(u / 2) : 1 - Math.sqrt(Math.max(0, 1 - u) / 2)));       // tween chạy đều
  const back = u => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2, turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const geo = f => { const p = new C.Paint(); f(p); return p.mesh().children[0].geometry; }, piece = (f, to, x = 0, y = 0, z = 0) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); to.add(g); return g; };
  const flatShape = (T, pts, d) => new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
  const starPts = (n, r, k) => Array.from({ length: n * 2 }, (_, i) => { const a = PI / 2 + i * PI / n, q = i % 2 ? r * k : r; return [Math.cos(a) * q, Math.sin(a) * q]; });
  const heartPts = Array.from({ length: 18 }, (_, i) => { const a = i / 18 * 2 * PI; return [Math.sin(a) ** 3, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]; });
  let soap = null; const soapMat = () => soap || (soap = new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .62, depthWrite: false }));

  // hạt bay (bong bóng, giọt nước, sao, tim): cả đàn một lượt vẽ. emit({ x, y, z, vx, vy, vz, g, life, s, c })
  function pool(m, build, n, mat) {
    const T = window.THREE, g = geo(build), im = new T.InstancedMesh(g, mat || C.mat(), n), M = new T.Matrix4(), Q = new T.Quaternion(), Z = new T.Vector3(0, 0, 1), V = new T.Vector3(), S = new T.Vector3(), K = new T.Color(), L = [];
    im.frustumCulled = false; im.count = 0; im.setColorAt(0, K); C.scene.add(im); m.clean(() => { C.scene.remove(im); g.dispose(); im.dispose(); });
    every(m, (t, dt) => {
      let k = 0; for (let i = L.length; i--;) { const o = L[i]; o.age += dt; if (o.age >= o.life || o.y < .1) { L.splice(i, 1); continue; } o.vy -= o.g * dt; o.x += (o.vx + (o.sway ? Math.sin(t * 2 + o.r * 9) * o.sway : 0)) * dt; o.y += o.vy * dt; o.z += o.vz * dt; }
      for (const o of L) { const u = o.age / o.life, s = o.s * Math.min(1, u * 7) * Math.min(1, (1 - u) * 4); im.setMatrixAt(k, M.compose(V.set(o.x, o.y, o.z), Q.setFromAxisAngle(Z, o.r + o.w * o.age), S.setScalar(Math.max(.001, s)))); im.setColorAt(k++, K.set(o.c)); }
      im.count = k; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    });
    return o => { if (L.length < n) L.push({ vx: 0, vy: 0, vz: 0, g: 0, life: 1, s: 1, c: '#ffffff', r: 0, w: 0, age: 0, ...o }); };
  }
  const bubblePool = (m, n = 40) => { const e = pool(m, p => { p.ball(0, 0, 0, 1, '#d4f1ff', { seg: 12, flat: 1 }); p.ball(-.36, .42, .74, .22, '#ffffff', { seg: 6, flat: 1 }); }, n, soapMat()); return (x, y, z, o) => e({ x, y, z, vx: R(-.5, .5), vy: R(.7, 1.7), vz: R(-.4, .4), life: R(1.6, 2.8), s: R(.13, .36), sway: .5, r: R(-.3, .3), c: ['#ffffff', '#ffd9ee', '#d6fff0', '#e6ddff'][rnd(4)], ...o }); };
  // trả hai bé về dáng thường, dù thoát lúc nào
  const tidyKids = m => m.clean(() => { const P = C.player, pal = C.pal; P.anim = 'idle'; pal.anim = null; C.hero.a.root.rotation.set(0, P.yaw, 0); if (pal.a) pal.a.root.rotation.set(0, pal.yaw, 0); });

  // ================================================================ garage1: rửa xe
  const V1 = ['Ôi, xe lấm bùn rồi!', 'Con chạm để tạo bọt nhé!', 'Sạch bong! Lên xe đi dạo nào!'], E1 = [EN('Oh no! A muddy car!'), EN('Tap for bubbles!'), EN('All clean! Hop in!')];

  // xe mui trần hình con vật, đầu xe hướng +z
  const CARS = [
    { c: '#ffd23f', c2: '#ffe27a', hub: '#ff9f43', horn: [660, 660], extra(p) {                  // vịt
      p.ball(0, 1.18, 2.3, .52, '#ff9f43', { seg: 12, ry2: .15, sz: .75 }); p.ball(0, 1.04, 2.22, .42, '#f0862e', { seg: 10, ry2: .1, sz: .75 });
      for (const s of [-1, 1]) p.ball(s * 1.28, 1.02, -.35, .16, '#ffbf2e', { seg: 9, ry2: .36, sz: 5.4 }); p.cone(0, 1.35, -2, .42, .95, '#ffbf2e', { seg: 8, rx: -.75 }); for (const a of [-.4, 0, .4]) p.cone(a * .35, 1.62, 1.3, .1, .5, '#ffbf2e', { seg: 5, rz: -a }); } },
    { c: '#6cc95a', c2: '#8fe07c', hub: SUN, horn: [330, 392], extra(p) {                          // ếch
      for (const s of [-1, 1]) { p.ball(s * .52, 1.72, 1.66, .47, '#6cc95a', { seg: 11 }); p.ball(s * .14, 1.28, 2.13, .05, '#3d8a35', { seg: 5 }); for (const [y, z, r] of [[.95, -.9, .2], [1.08, -.35, .14], [.85, .4, .17]]) p.ball(s * 1.24, y, z, .05, '#4aa84e', { seg: 7, ry2: r, sz: r / .05 }); } } },
    { c: '#ff9fbb', c2: '#ffc0d2', hub: '#ffffff', horn: [440, 587], extra(p) {                    // heo
      p.cyl(0, 1.12, 2.08, .36, .3, '#ff7a9e', { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .13, 1.12, 2.39, .07, '#b8446a', { seg: 6, sz: .5 }); p.cone(s * .72, 1.66, 1.2, .25, .55, '#ff7a9e', { seg: 5, rz: -s * .25 }); }
      p.ring(0, 1.35, -2.3, .2, .07, '#ff7a9e', { seg: 12, ry: PI / 2 }); p.ring(0, 1.62, -2.36, .13, .06, '#ff7a9e', { seg: 10, ry: PI / 2 }); } },
    { c: '#7db4f5', c2: '#a5cffb', hub: CORAL, horn: [262, 523], extra(p) {                       // voi
      for (let i = 0; i < 6; i++) p.ball(0, 1.18 - Math.sin(i * .62) * .42, 2.18 + i * .15, .23 - i * .018, '#6ba3e8', { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * 1.12, 1.72, 1.32, .5, '#6ba3e8', { seg: 11, sz: .24, ry2: .56 }); p.ball(s * 1.14, 1.7, 1.42, .32, '#ffb3c4', { seg: 9, sz: .24, ry2: .38 }); } p.cyl(0, 1.1, -2.3, .05, .5, '#6ba3e8', { seg: 5, rx: -.6 }); p.ball(0, 1.5, -2.6, .12, INK, { seg: 6 }); } },
  ];
  function drawCar(p, k) {
    p.soft(0, .38, 0, 2.5, .98, 4.4, k.c, { b: .42, top: k.c2 }); p.soft(0, 1.02, 1.4, 2.25, .62, 1.5, k.c, { b: .28, top: k.c2 }); p.soft(0, 1.02, -1.62, 2.25, .46, 1.05, k.c, { b: .2, top: k.c2 });
    p.soft(0, 1.08, -.25, 2, .22, 1.7, '#8a5a34', { b: .08 }); p.soft(0, 1.2, -1.12, 1.95, .78, .34, CREAM, { b: .13 }); p.box(0, 1.56, .74, 1.85, .46, .09, '#c9f0ff', { rx: -.32, flat: 1 }); p.ring(-.52, 1.72, .5, .21, .045, INK, { seg: 12, rx: -.5 });
    for (const s of [-1, 1]) { p.ball(s * .92, .82, 2.06, .19, '#fffbe0', { seg: 8 }); p.box(s * .8, .8, -2.2, .4, .22, .08, '#ff4d5e'); } p.box(0, .42, 2.12, 1.7, .2, .22, '#8a93a8'); p.box(0, .42, -2.12, 1.7, .2, .22, '#8a93a8');
    k.extra(p);
    for (const z of [1.38, -1.38]) p.part(0, .52, z, q => { for (const s of [-1, 1]) { q.cyl(s * 1.12 + .18, 0, 0, .52, .36, '#39324f', { rz: PI / 2, seg: 14 }); q.cyl(s * 1.12 + (s > 0 ? .24 : -.14), 0, 0, .3, .1, k.hub, { rz: PI / 2, seg: 10, flat: 1 }); q.box(s * 1.35, -.24, 0, .05, .48, .1, INK, { flat: 1 }); } });
  }
  const face = (p, k, glad) => {
    const T = p.T; for (const s of [-1, 1]) {
      p.ball(s * .5, 1.78, 1.86, .36, '#ffffff', { seg: 12, flat: 1 }); p.ball(s * .47, glad ? 1.84 : 1.7, 2.1, .2, INK, { seg: 9 }); p.ball(s * .47 + .07, glad ? 1.94 : 1.79, 2.26, .065, '#ffffff', { seg: 5, flat: 1 });
      if (!glad) p.ball(s * .5, 1.9, 1.84, .385, k.c, { seg: 10, ry2: .27 }); p.ball(s * .72, 1.18, 2.1, .16, '#ff8fa8', { seg: 7, sz: .4 });
    }
    p.raw(new T.TorusGeometry(glad ? .34 : .22, .055, 5, 12, PI), 0, glad ? .92 : .68, 2.22, 1, 1, 1, INK, { flat: 1, rz: glad ? PI : 0 });
  };
  // vệt bùn: [x, y, z, rộng x, y, z]. bọt: [x, y, z, cỡ]
  const MUD = [[-1.25, .85, -1.1, .07, .36, .62], [-1.25, 1, .25, .07, .3, .5], [-1.24, .75, 1.35, .07, .3, .4], [1.25, .9, -.6, .07, .34, .6], [1.25, .9, .8, .07, .34, .55], [-.6, 1.63, 1.15, .42, .07, .36], [.55, 1.63, 1.35, .36, .07, .3], [-.5, 1.48, -1.7, .45, .07, .32], [.6, 1.48, -1.6, .35, .07, .3], [-.62, .82, 2.19, .3, .24, .06], [.42, .66, 2.2, .26, .18, .06], [0, .95, -2.2, .55, .3, .06]];
  const FOAM = [[-1.15, .95, -1.6, 1], [-1.2, .75, -.6, 1.05], [-1.15, 1.2, .1, .95], [-1.2, .8, 1.1, 1.05], [-1, 1.35, 1.6, .75], [1.15, 1, -1.5, 1], [1.2, .9, -.3, 1.05], [1.15, 1, .9, 1], [-.65, 1.75, .85, .9], [.6, 1.8, .9, .95], [0, 2.1, .75, .85], [-.55, 1.6, -.3, 1.05], [.6, 1.65, -.45, 1.05], [0, 2.1, -.5, 1], [-.65, 1.65, -1.6, .95], [.65, 1.65, -1.7, .95], [0, 1.25, -2.15, 1], [0, .62, 2.2, .72], [-.75, .6, 2.1, .6], [.75, .6, 2.1, .6]];
  const TINT = [['#ffffff', '#dff4ff'], ['#ffffff', '#ffe0ef'], ['#ffffff', '#e2ffe6'], ['#ffffff', '#ece2ff']];

  // cổng rửa xe: ba bàn chải quay, mặt cười trên nóc
  const roller = (q, len, cols) => { q.cyl(0, 0, 0, .13, len, INK, { seg: 8 }); const n = Math.round(len / .34); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) q.box(0, (i + .15) * len / n, 0, 1.12, .24, .12, cols[i % cols.length], { ry: k * PI / 4 + i * .28, flat: 1 }); };
  const gate = p => {
    for (const s of [-1, 1]) { p.soft(s * 2.5, 0, 0, .55, 3.7, 1.3, BLUE, { b: .18 }); p.box(s * 2.5, 0, 0, .85, .3, 1.7, INK); for (let i = 0; i < 4; i++) p.box(s * 2.5, .6 + i * .75, .65, .4, .32, .06, i % 2 ? SUN : '#ffffff', { flat: 1 }); }
    p.soft(0, 3.55, 0, 6.1, 1.15, 1.9, CORAL, { b: .32, top: '#ff9486' }); for (let i = 0; i < 9; i++) p.box(-2.6 + i * .65, 3.4, .96, .65, .34, .1, i % 2 ? '#ffffff' : SUN, { flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * .6, 4.24, .92, .27, '#ffffff', { seg: 10 }); p.ball(s * .6, 4.24, 1.12, .15, INK, { seg: 8 }); p.ball(s * 1.15, 4, .92, .18, '#ffb3a8', { seg: 7, sz: .4 }); } p.raw(new p.T.TorusGeometry(.3, .06, 5, 12, PI), 0, 4.12, .98, 1, 1, 1, INK, { rz: PI, flat: 1 });
    for (const [x, y, r] of [[-2.1, 4.9, .42], [-1.4, 5.05, .58], [-.6, 4.9, .45], [1.6, 4.95, .55], [2.3, 4.85, .38]]) p.ball(x, y, 0, r, '#e4f7ff', { seg: 10, top: '#ffffff' });
    for (const s of [-1, 1]) p.part(s * 1.62, .2, 0, q => roller(q, 3, ['#ff7aa2', '#ffffff', '#5cc8f2']), (g, t) => { g.rotation.y = s * t * 7; });
    p.part(0, 3, 0, q => { for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) q.box(-1.3 + i * .325, 0, 0, .24, .52, .12, ['#ffd23f', '#ffffff', '#7ed957'][i % 3], { rx: k * PI / 3 + i * .2, flat: 1 }); }, (g, t) => { g.rotation.x = t * 7; });
  };

  C.toy({
    id: 'garage1', block: 'garage', at: [-4.2, -2.8], icon: '🧽', name: 'Rửa xe', r: 3.4,
    lines: () => [...V1, ...E1],
    // xô xà phòng lớn, miếng bọt biển và cây chổi
    build(p) {
      p.disc(0, 0, 1.15, '#a9e2ff', .1, { seg: 20 }); p.cyl(0, .05, 0, .56, .95, '#4db8f0', { r2: .74, seg: 14 }); p.ring(0, 1, 0, .74, .06, '#ffffff', { rx: PI / 2, seg: 14 }); p.cyl(0, .42, 0, .66, .16, SUN, { r2: .69, seg: 16 });
      for (const [x, y, z, r] of [[-.35, 1.1, .1, .32], [.3, 1.12, .2, .36], [0, 1.25, -.25, .4], [.05, 1.1, .45, .28], [-.5, 1.02, -.25, .24], [.55, 1.02, -.2, .24]]) p.ball(x, y, z, r, '#eaf8ff', { seg: 8, top: '#ffffff' });
      p.soft(-.2, 1.5, .1, .8, .34, .5, SUN, { b: .1, rz: .22 }); p.soft(-.17, 1.4, .1, .8, .12, .5, '#7ed957', { b: .05, rz: .22 });
      p.box(.55, .3, -.45, .1, 2, .1, '#c98a4b', { rz: -.18 }); p.soft(.9, 2.2, -.45, .3, .55, .34, CORAL, { b: .08, rz: -.18 }); p.post(0, 0, .75);
      p.part(0, 1.6, 0, q => { for (let i = 0; i < 3; i++) q.ball([-.35, .3, 0][i], i * .35, [.2, 0, -.2][i], [.13, .17, .11][i], ['#ffffff', '#cdeeff', '#ffd9ee'][i], { seg: 8, flat: 1 }); }, (g, t) => { const u = t * .4 % 1; g.position.y = 1.5 + u * 1.1; g.position.x = Math.sin(t * 2) * .1; g.scale.setScalar(Math.max(.01, Math.sin(u * PI))); });
    },
    async run(m, y) {
      const T = window.THREE, b = C.blocks.garage, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E1 : V1, W = (x, z) => ({ x: b.x + x, z: b.z + z }), A = 1, fx = Math.sin(A), fz = Math.cos(A);   // A: hướng xe đi qua cổng
      const k = CARS[pick('car', CARS.length)], tint = TINT[rnd(TINT.length)], trail = pick('trail', 3), O = W(.9, 6.4), axis = t => ({ x: O.x + fx * t, z: O.z + fz * t }), T0 = -8, T1 = 4.4;
      m.freeze(true); tidyKids(m); P.yaw = Math.atan2(y.x - P.x, y.z - P.z); m.shot({ x: b.x - 5.6, z: b.z + 1.7, y: 1.6, yaw: .12, dist: 11.5, pitch: .47 });
      const bub = bubblePool(m, 60), drop = pool(m, p => p.ball(0, 0, 0, 1, '#ffffff', { seg: 6, flat: 1 }), 90), star = pool(m, p => p.raw(flatShape(p.T, starPts(4, 1, .32), .12), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }), 40, new T.MeshBasicMaterial({ vertexColors: true })), heart = pool(m, p => p.raw(flatShape(p.T, heartPts, .3), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }), 30);

      // xe: mọi chuyển động ghi vào car, khung đặt hình mỗi nhịp
      let paint; const car = { x: b.x - 9.5, z: b.z + 21, yaw: PI, lift: 0, roll: 0, sq: 0, spin: 0 }, obj = m.prop(p => { paint = p; drawCar(p, k); }, car.x, 0, car.z, { sr: 2.4 }), sad = piece(p => face(p, k, false), obj.g), glad = piece(p => face(p, k, true), obj.g); glad.visible = false;
      const mud = MUD.map(([x, yy, z, a, h, d]) => ({ z, g: piece(p => { p.ball(0, 0, 0, a, '#8a5f3c', { seg: 9, ry2: h, sz: d / a }); p.ball(a > .1 ? a * .9 : 0, h > .1 ? -h * .8 : 0, d > .1 ? d * .8 : 0, a * .55 + .02, '#7a5232', { seg: 7, ry2: h * .5 + .02, sz: d / a }); }, obj.g, x, yy, z) }));
      const foam = G.shuffle(FOAM).map(([x, yy, z, s], i) => { const g = piece(p => { for (const [u, v, w, r] of [[0, 0, 0, .46], [.34, .14, .12, .32], [-.3, .16, -.14, .34], [.04, .3, .3, .28], [.02, -.1, -.36, .3]]) p.ball(u, v, w, r, tint[1], { seg: 8, top: tint[0], flat: 1 }); }, obj.g, x, yy, z); g.scale.setScalar(.001); g.visible = false; g.rotation.y = i * 1.3; return { z, g, s, on: 0, v: 0, seed: i }; }); let full = 0;
      const at = (sx, sy, sz) => ({ x: car.x + Math.sin(car.yaw) * sz + Math.cos(car.yaw) * sx, y: .14 + car.lift + sy, z: car.z + Math.cos(car.yaw) * sz - Math.sin(car.yaw) * sx });
      // hai bé: on 0 đứng dưới đất, 1 ngồi trong xe; gx, gz là chỗ đứng
      const kids = [{ a: C.hero.a, seat: [-.45, .74, 0] }, { a: pal.a, seat: [.45, .74, 0] }]; kids.forEach((q, i) => { q.seat[2] = (G.KID === 'bean') === !i ? .1 : -.62; q.on = 0; q.gx = q.gz = q.gy = 0; q.lock = false; q.scrub = 0; q.up = 0; q.sp = m.prop(p => { p.soft(0, -.16, 0, .62, .24, .42, SUN, { b: .08 }); p.soft(0, -.2, 0, .62, .1, .42, '#7ed957', { b: .04 }); p.ball(.15, .1, .1, .13, '#ffffff', { seg: 7, flat: 1 }); p.ball(-.1, .11, 0, .16, '#ffffff', { seg: 7, flat: 1 }); }, P.x, 1, P.z, { shadow: false }); q.sp.g.visible = false; });
      let brush = false, px = car.x, pz = car.z;
      every(m, (t, dt) => {
        const g = obj.g, d = hyp(car.x - px, car.z - pz); px = car.x; pz = car.z; car.spin += d / .52; paint.parts.forEach(a => { a.g.rotation.x = car.spin; });
        const v = d / Math.max(dt, .001), hum = Math.min(1, v / 4) * Math.sin(t * 22) * .02; g.position.set(car.x, .14 + car.lift + hum, car.z); g.rotation.set(0, car.yaw, car.roll); g.scale.set(1 + car.sq * .5, 1 - car.sq, 1 + car.sq * .5);
        foam.forEach(f => { f.v += (f.on - f.v) * (1 - Math.exp(-dt * (f.on ? 9 : 14))); const s = f.v * f.s * (1 + Math.sin(t * 3 + f.seed) * .05); f.g.visible = s > .02; f.g.scale.setScalar(Math.max(.001, s)); });
        if (brush) {                                                           // qua tới bàn chải nào thì sạch tới đó
          const c = (car.x - O.x) * fx + (car.z - O.z) * fz; for (const l of [foam, mud]) for (const f of l) if (!f.gone && c + f.z > .1) { f.gone = true; if (l === foam) f.on = 0; else f.g.visible = false; const w = at(f.g.position.x, f.g.position.y, f.z); for (let i = 0; i < 3; i++) drop({ ...w, vx: R(-2.4, 2.4), vy: R(1.5, 4), vz: R(-2, 2), g: 9, life: .8, s: R(.09, .2), c: ['#ffffff', '#9fe0ff', '#d6f4ff'][i] }); if (l === foam) { bub(w.x, w.y + .4, w.z); note(PENTA[rnd(9)], .12, 'sine', .07); } }
          if (Math.abs(c) < 3.4) for (let i = 0; i < 2; i++) { const u = R(-1.9, 1.9), o = axis(R(-.6, .9)); drop({ x: o.x + fz * u, y: 3.4, z: o.z - fx * u, vx: R(-.4, .4), vy: -3, g: 8, life: .7, s: R(.06, .12), c: '#8fd9ff' }); }
        }
        kids.forEach((q, i) => {
          const r = q.a.root; q.up += ((q.scrub ? 1 : 0) - q.up) * (1 - Math.exp(-dt * 10)); if (!q.lock) r.position.y += q.up * .5; q.sp.g.visible = q.scrub > 0; if (q.scrub) { const s = Math.sin(t * 9 + i * 2), yaw = i ? pal.yaw : P.yaw, h = q.a.height * .52; q.a.rig.armL.rotation.x = -1.35 + s * .35; q.a.rig.armR.rotation.x = -1.35 + s * .35; q.a.rig.armL.rotation.z = -.2; q.a.rig.armR.rotation.z = .2; r.rotation.z = s * .05; q.sp.g.position.set(r.position.x + Math.sin(yaw) * .82, .2 + h + q.up * .5 + s * .2, r.position.z + Math.cos(yaw) * .82); q.sp.g.rotation.y = yaw; } else if (!q.lock) r.rotation.z = 0;
          if (!q.lock) return; const s = at(...q.seat), u = q.on, x = mix(q.gx, s.x, u), z = mix(q.gz, s.z, u); r.position.set(x, mix(.14, s.y, u) + Math.sin(u * PI) * 1.5, z); const yaw = turn(q.gy, car.yaw, u); r.rotation.set(0, yaw, car.roll * u);
          if (i) { pal.x = x; pal.z = z; pal.yaw = yaw; pal.v = 0; pal.spot = { x, z }; } else { P.x = x; P.z = z; P.yaw = yaw; P.v = 0; }
        });
      });
      const honk = () => { k.horn.forEach((f, i) => { note(f, i ? .3 : .14, 'square', .07); note(f * 1.26, i ? .3 : .14, 'triangle', .12); }); };
      const bounce = (h = .7, ms = 520) => m.tween(ms, u => { car.lift = Math.sin(u * PI) * h; car.sq = Math.sin(u * 2 * PI) * -.09; }), wiggle = (ms = 700, a = .1) => m.tween(ms, u => { car.roll = Math.sin(u * PI * 6) * a * (1 - u); });
      const road = (pts, ms, tick) => { const cv = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(b.x + x, 0, b.z + z)), false, 'centripetal'), v = new T.Vector3(), y0 = car.yaw; cv.arcLengthDivisions = 300; return m.tween(ms, u => { cv.getPointAt(u, v); car.x = v.x; car.z = v.z; cv.getTangentAt(u, v); car.yaw = turn(y0, Math.atan2(v.x, v.z), Math.min(1, u * 9)); if (tick) tick(u); }); };

      // 1. xe lấm bùn lạch bạch chạy vào, hai bé đứng sau xe
      const s0 = axis(T0), K = [1.15, -1].map(u => ({ x: s0.x + fz * 2.15 + fx * u, z: s0.z - fx * 2.15 + fz * u })), look = Math.atan2(-fz, fx);
      pal.spot = K[1]; car.yaw = PI; const come = road([[-9.6, 21], [-10, 12], [-9.7, 5.5], [-8.6, 2.4], [s0.x - b.x - fx * 1, s0.z - b.z - fz * 1], [s0.x - b.x, s0.z - b.z]], 3000, u => { car.roll = Math.sin(u * 26) * .06; }); come.catch(() => {});
      [180, 165, 150, 140].forEach((f, i) => note(f, 1.2 + i * .5, 'triangle', .05)); await m.walk(K[0].x, K[0].z); await come; car.yaw = A; car.roll = 0; for (let i = 0; i < 20 && hyp(pal.x - K[1].x, pal.z - K[1].z) > .9; i++) await m.nap(60);
      P.yaw = look; every(m, () => { if (kids[1].scrub && pal.v < .4) pal.yaw = look; }); note(300, .5, 'triangle', .14, 180); wiggle(600, .07).catch(() => {}); await m.say(L[0]);

      // 2. chạm thì bọt nở; không chạm thì hai bé vẫn kì cọ, bọt tự nở chậm
      kids.forEach(q => { q.scrub = 1; }); const stools = K.map((q, i) => m.prop(p => { p.soft(0, 0, 0, 1.25, .46, 1.05, [CORAL, MINT][i], { b: .12 }); }, q.x, 0, q.z, { ry: look, sr: .9 })); G.sfx('pop'); await Promise.all([m.walk(K[0].x, K[0].z), m.nap(120)]); P.x = K[0].x; P.z = K[0].z; pal.x = K[1].x; pal.z = K[1].z; P.yaw = pal.yaw = look;
      let taps = 0, when = C.now, open = true; const puff = n => { for (let i = 0; i < n; i++) { const f = foam.find(q => !q.on); if (f) { f.on = 1; full++; const w = at(f.g.position.x, f.g.position.y + .5, f.z); bub(w.x, w.y, w.z); note(PENTA[full % 9], .14, 'sine', .12); } } };
      onTap(m, () => { if (!open || C.now - when < .12) return; taps++; when = C.now; if (full < foam.length) puff(2); for (let i = 0; i < 4; i++) { const w = at(R(-1.2, 1.2), R(1.4, 2.2), R(-1.8, 1.8)); bub(w.x, w.y, w.z); } G.sfx('pop'); car.sq = .07; m.tween(260, u => { car.sq = .07 * (1 - u); }).catch(() => {}); });
      const hand = m.label('<div class="CT-bang">👆</div>', () => taps || !open ? null : { x: car.x - .6, y: 3.3, z: car.z + .8 }, { min: .9 }); const talk = m.say(L[1]); talk.catch(() => {}); const t0 = C.now;
      while (full < foam.length || C.now - t0 < 5) { if (C.now - when > 1) puff(1); await m.nap(420); } await talk; open = false; hand.remove(); await m.nap(500);

      // 3. cổng bàn chải mọc lên, xe chui qua; hai bé chạy vòng sang bên kia
      kids.forEach(q => { q.scrub = 0; }); m.shot({ x: b.x - .2, z: b.z + 6.4, y: 1.6, yaw: .62, dist: 16.5, pitch: .42 });
      const arch = m.prop(gate, O.x, 0, O.z, { ry: A, shadow: false }); arch.g.scale.setScalar(.01); const grow = m.tween(800, u => arch.g.scale.set(Math.max(.01, Math.min(1, u * 1.4)), Math.max(.01, back(u)), Math.max(.01, Math.min(1, u * 1.4)))); note(200, .8, 'sine', .16, 700); await grow; stools.forEach(q => q.remove()); await m.nap(250);
      honk(); brush = true; const s1 = axis(T1), E = [-.9, .9].map(u => ({ x: s1.x + fz * 2.3 + fx * u, z: s1.z - fx * 2.3 + fz * u })), via = W(4, 2.2);
      const wash = m.tween(4600, u => { const q = axis(mix(T0, T1, u)), n = Math.exp(-(((mix(T0, T1, u)) / 2.2) ** 2)); car.x = q.x; car.z = q.z; car.roll = Math.sin(u * 60) * .05 * n; if (u > .52) { sad.visible = false; glad.visible = true; } }); wash.catch(() => {}); for (let i = 0; i < 3; i++) noise(1.6 + i * 1.3, 900 + i * 500, .05);
      pal.spot = { x: via.x - .6, z: via.z + .6 }; await m.walk(via.x, via.z); pal.spot = E[1]; await m.walk(E[0].x, E[0].z); P.yaw = look; await wash; brush = false; foam.forEach(f => { f.on = 0; }); mud.forEach(f => { f.g.visible = false; });

      // 4. sạch bong, lấp lánh
      const shine = n => { for (let i = 0; i < n; i++) { const w = at(R(-1.4, 1.4), R(.7, 2.4), R(-2, 2.2)); star({ ...w, z: w.z + .5, life: R(.6, 1.3), s: R(.2, .5), w: 1.5, c: ['#ffffff', '#fff3a8', '#ffe066'][rnd(3)] }); } };
      shine(12); G.sfx('star'); pal.yaw = look; P.anim = pal.anim = 'cheer'; honk(); const say = m.say(L[2]); say.catch(() => {}); await bounce(.8); shine(10); await wiggle(600, .12); shine(8); await say; P.anim = 'idle'; pal.anim = null;

      // 5. cổng thu lại, hai bé nhảy lên xe, đi một vòng; chạm thì xe nhún và bấm còi
      m.shot({ x: b.x, z: b.z + 6, y: 1.9, yaw: 0, dist: 18.5, pitch: .42 });
      note(700, .7, 'sine', .12, 200); const hide = m.tween(700, u => { arch.g.scale.setScalar(Math.max(.01, 1 - u)); }).then(() => arch.remove()); hide.catch(() => {});
      kids.forEach((q, i) => { const o = i ? pal : P; q.gx = o.x; q.gz = o.z; q.gy = look; q.lock = true; });
      const hop = async (q, to, i) => { G.sfx('pop'); const from = q.on; if (to) { if (i) pal.anim = 'sit'; else P.anim = 'sit'; } await m.tween(620, u => { q.on = mix(from, to, u); }); if (to) { car.sq = .08; m.tween(250, u => { car.sq = .08 * (1 - u); }).catch(() => {}); } else if (i) pal.anim = null; else P.anim = 'idle'; };
      await hop(kids[0], 1, 0); await hop(kids[1], 1, 1); await hide; honk();
      let busy = false, lastT = 0, auto = false; const jump = () => { if (busy) return; busy = true; honk(); shine(5); bounce(1, 560).then(() => { busy = false; }).catch(() => {}); }; onTap(m, jump); const hand2 = m.label('<div class="CT-bang">📣</div>', () => busy || open ? null : { x: car.x, y: 4.4 + car.lift, z: car.z }, { min: .8 });
      await road([[s1.x - b.x, s1.z - b.z], [8.1, 10.1], [9.1, 7.2], [7.2, 3.9], [2.6, 2.6], [-3, 2.6], [-7.6, 4.2], [-8.8, 7.6], [-6.2, 10.4], [-.4, 10.8]], 7200, u => {
        if (C.now - lastT > .11 && u > .03 && u < .97) { lastT = C.now; const w = at(R(-.5, .5), .9, -2.5); if (trail === 0) bub(w.x, w.y, w.z, { s: R(.2, .42), life: 2.2 }); else if (trail === 1) heart({ ...w, vy: R(.7, 1.4), vx: R(-.4, .4), life: 1.7, s: R(.2, .34), r: R(-.3, .3), c: ['#ff5d7a', '#ff9fc4', '#ffd23f'][rnd(3)] }); else star({ ...w, vy: R(.7, 1.5), vx: R(-.4, .4), life: 1.6, s: R(.25, .45), w: 2, c: ['#ffd23f', '#8fe0ff', '#ff9fc4', '#b6f09a'][rnd(4)] }); }
        if (u > .45 && !auto) { auto = true; jump(); }                   // giữa đường xe tự nhún một lần
      });
      hand2.remove(); busy = true; car.lift = 0;

      // 6. xuống xe, vẫy chào, xe chạy đi
      [[-1.5, 7.4], [1, 7.4]].forEach(([x, z], i) => Object.assign(kids[i], { gx: b.x + x, gz: b.z + z, gy: 0 })); await hop(kids[0], 0, 0); await hop(kids[1], 0, 1); kids.forEach(q => { q.lock = false; }); P.yaw = pal.yaw = 0; pal.anim = 'wave'; P.anim = 'wave'; honk();
      await road([[-.4, 10.8], [4.4, 11.3], [7.8, 13.6], [9.4, 18], [9.6, 23]], 2300); obj.g.visible = false; G.sfx('win'); pal.anim = 'cheer'; await Promise.all([m.play('cheer', 1300), m.nap(1300)]); pal.anim = null;
    },
  });

  // ================================================================ garage2: bơm bóng
  const V2 = ['Con chạm để nhún bơm bóng nhé!', 'Bóng to đùng luôn!', 'Ha ha, bóng xì hơi rồi!', 'Nhiều bóng bay quá!'], E2 = [EN('Tap to pump!'), EN('Wow! So big!'), EN('Ha ha! There it goes!'), EN('So many balloons!')];
  const shineOn = (p, x, y, z, r) => p.ball(x, y, z, r, '#ffffff', { seg: 8, flat: 1, sz: .5, sy: 1.3 }), eyes = (p, x, y, z, r = .16) => { for (const s of [-1, 1]) { p.ball(x + s * r * 1.7, y, z, r, '#ffffff', { seg: 9, flat: 1 }); p.ball(x + s * r * 1.7, y, z + r * .7, r * .58, INK, { seg: 7 }); } }, smile = (p, x, y, z, r = .22) => p.raw(new p.T.TorusGeometry(r, .045, 5, 10, PI), x, y, z, 1, 1, 1, INK, { rz: PI, flat: 1 });
  // bóng hình, vẽ quanh vòi bơm ở gốc, mặt nhìn về nam, cao chừng 3,4 khi căng hết
  const BALL = [
    p => { p.ball(0, 1.45, 0, 1.75, CORAL, { seg: 18, ry2: .85, sz: .56 }); p.ball(-.1, 2.35, 0, 1.05, '#ff8d7f', { seg: 16, ry2: .8, sz: .76 }); for (const x of [-1, 1]) { p.ball(x, .68, .5, .5, INK, { seg: 13, sz: .7 }); p.ball(x, .68, .82, .24, SUN, { seg: 9, sz: .4 }); } eyes(p, -.1, 2.4, .72, .22); smile(p, 0, 1.68, .98, .3); shineOn(p, -1.1, 1.85, .72, .14); },
    p => { p.ball(0, 1.6, 0, 1.35, '#ff9f43', { seg: 18, ry2: 1.2, sz: .7 }); for (const s of [-1, 1]) p.ball(1.75, 1.6 + s * .5, 0, .6, SUN, { seg: 11, ry2: .42, sz: .4, rz: s * .7 }); p.ball(0, 2.85, 0, .6, SUN, { seg: 11, ry2: .42, sz: .4 }); p.ball(.35, 1.3, .85, .42, SUN, { seg: 9, ry2: .24, sz: .5, rz: -.4 }); for (const x of [.15, .75]) p.ball(x, 1.75, .72, .08, '#ffffff', { seg: 7, ry2: .7, sz: 1.6 }); eyes(p, -.6, 2, .78, .2); smile(p, -.6, 1.55, .9, .22); shineOn(p, -.25, 2.45, .56, .13); },
    p => { p.ball(0, 1.25, 0, 1.2, '#7ed957', { seg: 17, ry2: 1.05, sz: .85 }); p.ball(0, 1.05, .5, .8, '#e9ffc9', { seg: 13, ry2: .75, sz: .75 }); p.ball(-.35, 2.55, .15, .92, '#7ed957', { seg: 16, ry2: .74, sz: .9 }); for (let i = 0; i < 4; i++) p.ball(1.2 + i * .38, .75 + i * .16, -.1, .55 - i * .12, '#7ed957', { seg: 10 }); for (const [x, y] of [[.5, 3.05], [.95, 2.35], [1.25, 1.75], [1.7, 1.35]]) p.cone(x, y, -.05, .24, .5, '#ff9f43', { seg: 5, rz: -.9 }); for (const s of [-1, 1]) { p.ball(-.1 + s * .7, .35, .4, .4, '#6cc95a', { seg: 9 }); p.ball(-.1 + s * 1, 1.5, .5, .24, '#6cc95a', { seg: 8 }); } eyes(p, -.35, 2.75, .86, .2); smile(p, -.35, 2.3, .93, .28); shineOn(p, -.95, 2.95, .5, .12); },
    p => { p.ball(0, 1.7, 0, 1.3, '#9db8ff', { seg: 18, ry2: 1.25, sz: .85 }); for (const s of [-1, 1]) { p.ball(s * 1.45, 2, -.1, .75, '#86a3f5', { seg: 13, ry2: .9, sz: .3 }); p.ball(s * 1.45, 2, .08, .5, '#ffb3c4', { seg: 11, ry2: .62, sz: .25 }); p.ball(s * .75, 1.5, .9, .2, '#ff9fb2', { seg: 8, sz: .4 }); } for (let i = 0; i < 6; i++) p.ball(Math.sin(i * .45) * .3, 1.6 - i * .2, 1.12 + Math.sin(i * .5) * .3, .3 - i * .022, '#86a3f5', { seg: 9 }); eyes(p, 0, 2.15, 1, .22); shineOn(p, -.65, 2.65, .62, .14); },
  ];
  const PCOL = [CORAL, SUN, '#5cc8f2', '#7ed957', '#ff9fc4', '#b48cff'];

  C.toy({
    id: 'garage2', block: 'garage', at: [3.3, -2.5], icon: '🎈', name: 'Bơm bóng', r: 3.2,
    lines: () => [...V2, ...E2],
    // máy bơm mặt cười, trên nóc có quả bóng phồng ra xẹp vào
    build(p) {
      p.cyl(0, 0, 0, .85, .2, INK, { seg: 18 }); p.soft(0, .15, 0, 1.15, 1.25, .95, MINT, { b: .24, top: '#a5ecdc' }); p.cyl(0, .82, .44, .36, .1, '#ffffff', { rx: PI / 2, seg: 16, flat: 1 }); p.ring(0, .82, .52, .36, .05, INK, { seg: 16 });
      for (const s of [-1, 1]) p.ball(s * .14, .9, .56, .05, INK, { seg: 6 }); p.raw(new p.T.TorusGeometry(.13, .03, 5, 9, PI), 0, .8, .56, 1, 1, 1, INK, { rz: PI, flat: 1 }); p.cyl(0, 1.38, 0, .16, .22, INK, { seg: 9 });
      for (const [x, y, z] of [[.62, .5, .1], [.8, .36, .2], [.93, .2, .3], [.9, .12, .5], [.72, .1, .66]]) p.ball(x, y, z, .11, CORAL, { seg: 6 }); p.post(0, 0, .75);
      p.part(0, 1.55, 0, q => { q.ball(0, .52, 0, .5, CORAL, { seg: 13, ry2: .54, top: '#ff9486' }); q.cone(0, -.08, 0, .12, .16, CORAL, { seg: 7 }); q.ball(-.18, .72, .36, .09, '#ffffff', { seg: 6, flat: 1 }); }, (g, t) => { const u = Math.max(0, Math.sin(t * 2.2)); g.scale.set(.72 + u * .4, .72 + u * .45, .72 + u * .4); });
    },
    async run(m, y) {
      const b = C.blocks.garage, P = C.player, pal = C.pal, L = G.KID === 'bean' ? E2 : V2, kind = pick('ball', BALL.length), end = pick('end', 2), N = 8, bx = b.x - 3, bz = b.z + 6.2, cx = b.x + 1.9, cz = b.z + 5.6;
      m.freeze(true); tidyKids(m); P.yaw = Math.atan2(y.x - P.x, y.z - P.z); m.shot({ x: b.x + .7, z: b.z + 5.2, y: 2.9, yaw: 0, dist: 14, pitch: .27 }); G.sfx('star');
      // bơm chân kiểu đàn xếp, ống dẫn, đế bóng
      const S = { press: 0, size: .16, want: .16, wob: 0, h: 0, x: 0, y: 0, rz: 0, out: false }, base = m.prop(p => { p.cyl(0, 0, 0, 1.25, .16, INK, { seg: 24 }); }, bx, 0, bz, { shadow: false });
      const bel = m.prop(p => { for (let i = 0; i < 4; i++) { p.cyl(0, i * .2, 0, .82, .1, i % 2 ? '#ffffff' : SUN, { r2: 1.02, seg: 20 }); p.cyl(0, i * .2 + .1, 0, 1.02, .1, i % 2 ? '#ffffff' : SUN, { r2: .82, seg: 20 }); } }, bx, .16, bz, { shadow: false }), lid = m.prop(p => { p.cyl(0, 0, 0, 1.08, .16, CORAL, { seg: 24, top: '#ff9486' }); p.raw(flatShape(p.T, starPts(5, .6, .5), .04), 0, .19, 0, 1, 1, 1, '#ffffff', { rx: -PI / 2, flat: 1 }); }, bx, .96, bz, { shadow: false });
      m.prop(p => { for (let i = 0; i <= 14; i++) { const u = i / 14; p.ball(mix(1.2, 4.35, u), .12, Math.sin(u * PI) * 1.15, .13, i % 2 ? '#5cc8f2' : '#ffffff', { seg: 7 }); } }, bx, 0, bz, { shadow: false }); m.prop(p => { p.cyl(0, 0, 0, .8, .2, INK, { seg: 20 }); p.cyl(0, .2, 0, .36, .32, MINT, { r2: .2, seg: 14 }); }, cx, 0, cz, { shadow: false });
      const bal = m.prop(p => { BALL[kind](p); p.cone(0, -.1, 0, .2, .4, '#ffffff', { seg: 8 }); }, cx, .5, cz, { sr: 1.5 }), bub = pool(m, p => p.ball(0, 0, 0, 1, '#ffffff', { seg: 7, flat: 1 }), 60);
      const jump = { u: 1, on: false, h: 1.3 }; let pumped = 0;
      every(m, (t, dt) => {
        S.size += (S.want - S.size) * (1 - Math.exp(-dt * 7)); S.wob = Math.max(0, S.wob - dt * 1.5); const w = Math.sin(t * 17) * S.wob * .13, limp = clamp(1 - S.size * 1.5, 0, 1);
        if (!S.out) { bal.g.scale.set(S.size * (1 + w), S.size * (1 - w) * (1 - limp * .35), S.size * (1 + w)); bal.g.rotation.set(0, Math.sin(t * .8) * .12, Math.sin(t * 1.5) * .05 + limp * .35 * Math.sin(t * .9)); }
        S.press = Math.max(0, S.press - dt * 2.6); const top = .8 * (1 - S.press * .62); bel.g.scale.y = 1 - S.press * .62; lid.g.position.y = .14 + .16 + top; lid.g.scale.setScalar(1);
        if (jump.on) { jump.u = Math.min(1, jump.u + dt / .52); C.hero.a.root.position.set(bx, .14 + .32 + top + Math.sin(jump.u * PI) * jump.h, bz); P.x = bx; P.z = bz; P.v = 0; if (jump.u >= 1 && jump.go) { jump.go = false; land(); } }
      });
      const land = () => { S.press = 1; pumped++; S.want = .16 + 1.12 * Math.min(1, pumped / N); S.wob = 1; noise(.28, 700 + pumped * 90, .16); note(180 + pumped * 45, .3, 'sine', .2, 330 + pumped * 70); for (let i = 0; i < 6; i++) bub({ x: bx + R(-1, 1), y: .4, z: bz + .9, vx: R(-1.6, 1.6), vy: R(.4, 1.4), vz: R(.2, 1), life: .6, s: R(.08, .18) }); };
      const leap = () => { if (jump.u < 1 || jump.go || pumped >= N) return; jump.u = 0; jump.go = true; note(400, .2, 'sine', .1, 760); };
      const PS = { x: b.x + 6, z: b.z + 6.6 }; pal.spot = PS; await m.walk(bx - 1.9, bz + .2); P.yaw = PI / 2; for (let i = 0; i < 20 && hyp(pal.x - PS.x, pal.z - PS.z) > .9; i++) await m.nap(60);
      // nhảy lên bơm
      G.sfx('pop'); const x0 = P.x, z0 = P.z; let up = 0; const lift = every(m, () => { P.x = mix(x0, bx, up); P.z = mix(z0, bz, up); C.hero.a.root.position.set(P.x, .14 + 1.12 * up + Math.sin(up * PI) * 1.1, P.z); }); await m.tween(520, u => { up = u; }); lift(); jump.on = true; P.yaw = .75; S.press = .5;
      const gaze = every(m, () => { if (pal.v < .4) pal.yaw = turn(pal.yaw, S.out ? Math.atan2(bal.g.position.x - pal.x, bal.g.position.z - pal.z) : -.8, .12); if (S.out && jump.on) P.yaw = turn(P.yaw, Math.atan2(bal.g.position.x - P.x, bal.g.position.z - P.z), .12); });
      let open = true, when = C.now, taps = 0; onTap(m, () => { if (!open) return; taps++; when = C.now; leap(); }); const hand = m.label('<div class="CT-bang">👆</div>', () => taps || !open ? null : { x: bx, y: 4.9, z: bz }, { min: .9 });
      const talk = m.say(L[0]); talk.catch(() => {}); while (pumped < N) { if (C.now - when > 1.15) leap(); await m.nap(90); } await talk; open = false; hand.remove();
      S.wob = 1.4; G.sfx('star'); pal.anim = 'cheer'; P.anim = 'cheer'; await m.say(L[1]); await m.nap(900); pal.anim = null; P.anim = 'idle';

      if (end === 0) {
        // tuột vòi: bóng xì hơi, bay vòng vèo, nhỏ dần, rồi đậu lên đầu em (anh)
        S.out = true; note(900, .25, 'sine', .14, 1400); const say = m.nap(700).then(() => m.say(L[2])); say.catch(() => {}); let beat = 0; const p0 = bal.g.position.clone(), prev = p0.clone(), D = Math.random() < .5 ? 1 : -1;
        await lin(m, 5200, u => {
          const e = Math.min(1, u * 5), a = u * 21 * D, r = 2.6 + Math.sin(u * 17) * 1.6, f = u > .84 ? (u - .84) / .16 : 0, s = mix(1.28, .3, u ** .8), q = bal.g, hy = pal.a.root.position.y + pal.a.height + .12;
          let x = b.x + .6 + Math.sin(a) * r * 1.5, yy = 3.6 + Math.sin(u * 27) * 1.1, z = b.z + 5 + Math.cos(a) * r * .75; x = mix(p0.x, x, e); yy = mix(p0.y, yy, e); z = mix(p0.z, z, e); x = mix(x, pal.x, f); yy = mix(yy, hy, f) + Math.sin(f * PI) * .8; z = mix(z, pal.z, f);
          yy += (1 - f) * e * (2.8 * Math.exp(-(((x - P.x) ** 2 + (z - P.z) ** 2) / 6)) + 1.6 * Math.exp(-(((x - pal.x) ** 2 + (z - pal.z) ** 2) / 5)));      // bay cao lên khi ngang qua đầu hai bé
          q.position.set(x, yy, z); q.scale.set(s, s * (1 + Math.sin(u * 160) * .07), s); q.rotation.set(0, 0, (Math.sin(u * 40) * .5 + u * 12.566 * D) * (1 - f)); if (C.now - beat > .07 && u < .9) { beat = C.now; bub({ x: prev.x, y: prev.y, z: prev.z, vx: R(-.6, .6), vy: R(-.4, .5), life: .8, s: R(.1, .24) * (1.2 - u * .5) }); note(R(170, 260) * (1.5 - u * .6), .09, 'sawtooth', .05, R(120, 180)); } prev.copy(q.position);
        });
        G.sfx('pop'); await say; every(m, t => { const k = pal.a.root.position; bal.g.position.set(k.x, k.y + pal.a.height + .12 + (pal.anim === 'cheer' ? Math.abs(Math.sin((t + .4) * 6)) * .45 : 0), k.z); bal.g.rotation.z = Math.sin(t * 5) * .2; bal.g.rotation.y = pal.yaw; });
      } else {
        // bóng nở tung thành thật nhiều bóng nhỏ bay lên
        S.out = true; const s0 = bal.g.scale.x; await m.tween(420, u => bal.g.scale.setScalar(s0 * (1 + u * .16))); bal.g.visible = false; C.unshadow(bal.g); G.sfx('pop'); note(700, .5, 'triangle', .16, 1400); const oy = 2.4;
        for (let i = 0; i < 26; i++) bub({ x: cx, y: oy, z: cz, vx: R(-5, 5), vy: R(1, 6), vz: R(-2, 3), g: 7, life: 1.3, s: R(.08, .16), c: PCOL[i % 6] });
        const mini = Array.from({ length: 14 }, (_, i) => ({ a: i / 14 * 2 * PI, r: R(2.4, 5.2), h: R(1.5, 4.6), s: R(.75, 1.1), v: R(.55, 1), g: m.prop(p => { const c = PCOL[i % 6]; p.ball(0, .62, 0, .5, c, { seg: 12, ry2: .58 }); p.cone(0, -.04, 0, .11, .16, c, { seg: 6 }); p.box(0, -1, 0, .025, 1, .025, '#ffffff', { flat: 1 }); p.ball(-.18, .84, .36, .08, '#ffffff', { seg: 6, flat: 1 }); }, cx, oy, cz, { shadow: false }).g }));
        const say = m.say(L[3]); say.catch(() => {}); [0, 2, 4, 5, 7].forEach((q, i) => note(PENTA[q], .5 + i * .16, 'triangle', .08));
        await lin(m, 5200, u => { const o = 1 - (1 - Math.min(1, u * 2.6)) ** 3; mini.forEach((q, i) => { const a = q.a + u * .9; q.g.position.set(mix(cx, b.x + .6 + Math.cos(a) * q.r * 1.35, o), oy + (q.h - 1.4) * o * .6 + Math.max(0, u - .35) * 13 * q.v, mix(cz, b.z + 5 + Math.sin(a) * q.r * .7, o)); q.g.rotation.z = Math.sin(u * 14 + i) * .16; q.g.scale.setScalar(Math.max(.01, q.s * Math.min(1, u * 6))); }); }); await say;
      }
      // xuống bơm, cười vui
      jump.on = false; gaze(); let dn = 0; const x1 = b.x - 1, z1 = b.z + 8.2, off = every(m, () => { P.x = mix(bx, x1, dn); P.z = mix(bz, z1, dn); C.hero.a.root.position.set(P.x, .14 + 1.12 * (1 - dn) + Math.sin(dn * PI) * .9, P.z); }); await m.tween(520, u => { dn = u; }); off(); P.yaw = pal.yaw = 0;
      G.sfx('win'); pal.anim = 'cheer'; await Promise.all([m.play('cheer', 1500), m.nap(1500)]); pal.anim = null;
    },
  });
})();


// Khu Nhà Của Con: home1 = cầu trượt nhà cây (hố bóng, bóng bay hoặc ô đưa lên lại), home2 = xích đu với tới sao (chạm màn hình thì đu cao hơn)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, P = C.player, mix = (a, b, u) => a + (b - a) * u, cl = u => Math.max(0, Math.min(1, u)), ez = u => u * u * (3 - 2 * u);
  const COL = ['#ff5d7a', '#ffd23f', '#4fb0f0', '#7ed957', '#ff9f43', '#b48cff'], pick = l => l[Math.floor(Math.random() * l.length)];
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, wind = (d, f, v) => { if (G.BK && G.BK.noise) G.BK.noise(d, f, v); };
  const also = p => { p.catch(() => {}); return p; };

  // ---------- điều khiển thẳng hình hai bé. p: chỗ đặt điểm tựa, h: điểm tựa cao bao nhiêu trên người (0 = bàn chân, hip = mông), rx: ngả người
  function dolls(m) {
    const T = window.THREE, v = new T.Vector3(), after = [], K = [C.hero.a, C.pal.a].map((a, i) => ({ a, i, hip: (i === 0) === (G.KID === 'bum') ? .5 : .4, on: false, p: new T.Vector3(), h: 0, yaw: 0, rx: 0, anim: 'idle', arm: null, armX: 0, leg: null }));
    const tick = t => {
      after.forEach(f => f(t));
      for (const k of K) {
        if (!k.on) continue; const r = k.a.rig, g = k.a.root; k.a.pose(k.anim, t + k.i * .4);
        if (k.arm != null) { r.armL.rotation.z = k.arm; r.armR.rotation.z = -k.arm; r.armL.rotation.x = r.armR.rotation.x = k.armX; }
        if (k.leg != null) { r.legL.rotation.x = k.leg + Math.sin(t * 9 + k.i) * .05; r.legR.rotation.x = k.leg - Math.sin(t * 9 + k.i) * .05; }
        if (k.climb) { const s = Math.sin(k.climb); r.legL.rotation.x = -.5 + s * .5; r.legR.rotation.x = -.5 - s * .5; r.armL.rotation.set(-2.3 - s * .45, 0, .1); r.armR.rotation.set(-2.3 + s * .45, 0, -.1); }
        g.rotation.set(k.rx, k.yaw, 0, 'YXZ'); v.set(0, k.h, 0).applyEuler(g.rotation); g.position.copy(k.p).sub(v); if (k.hang) k.hang.g.position.copy(g.position);
      }
    };
    C.W.ticks.add(tick);
    m.clean(() => { C.W.ticks.delete(tick); for (const k of K) { k.a.root.rotation.set(0, k.a.root.rotation.y, 0, 'XYZ'); } });
    K.after = after;
    K.take = k => { if (k.on) return; k.p.copy(k.a.root.position); k.yaw = k.a.root.rotation.y; k.on = true; };
    // trả bé về cho khung ở đúng chỗ đang đứng
    K.give = () => { const [a, b] = K; P.x = a.p.x; P.z = a.p.z; P.yaw = a.yaw; C.pal.x = b.p.x; C.pal.z = b.p.z; C.pal.yaw = b.yaw; C.pal.spot = { x: b.p.x, z: b.p.z }; for (const k of K) { k.on = false; k.a.root.rotation.set(0, k.yaw, 0, 'XYZ'); } };
    return K;
  }
  // chạy đều theo thời gian (m.tween thì nhanh chậm hai đầu)
  const go = (m, ms, f) => { const t0 = C.now, d = (C.auto ? 60 : ms) / 1000; return m.tween(ms, () => f(cl((C.now - t0) / d))); };
  // nhảy một vòng cung tới (x, y, z); yaw mới, điểm tựa mới
  const hop = (m, k, x, y, z, ms, up, o = {}) => { const a = k.p.clone(), h0 = k.h, h1 = o.h == null ? 0 : o.h, r0 = k.rx, y0 = k.yaw, y1 = o.yaw == null ? k.yaw : y0 + Math.atan2(Math.sin(o.yaw - y0), Math.cos(o.yaw - y0)); k.leg = null; k.anim = 'idle'; k.arm = 2.2; k.armX = 0; if (!o.mute) note(520 + k.i * 130, .16, 'sine', .12, 900); return go(m, ms, u => { k.p.set(mix(a.x, x, u), mix(a.y, y, u) + Math.sin(u * PI) * up, mix(a.z, z, u)); k.h = mix(h0, h1, u); k.rx = mix(r0, 0, u); k.yaw = mix(y0, y1, ez(u)); if (u >= 1) k.arm = null; }); };
  // chạm màn hình trong lúc chơi
  const onTap = (m, f) => { const h = e => { if (e.target.tagName === 'CANVAS') f(e); }; C.el.addEventListener('pointerdown', h); m.clean(() => C.el.removeEventListener('pointerdown', h)); };

  // ===== Trò 1: cầu trượt nhà cây =====
  const V1 = ['Leo lên nhà cây nào!', 'Trượt thôi, vèo!', 'Hai đứa cùng trượt nào!'], E1 = [EN('Climb up, up, up!'), EN('Down we go! Whee!'), EN('Slide together!')];
  // máng trượt (toạ độ khu, đã cộng độ cao nền): sàn, đầu dốc, chân dốc, đuôi máng
  const RUN = [[-6.05, 3.8], [-5.76, 3.8], [-2.06, .75], [-1.5, .68]], LEN = RUN.slice(1).map((a, i) => Math.hypot(a[0] - RUN[i][0], a[1] - RUN[i][1])), FULL = LEN.reduce((a, b) => a + b);
  const onSlide = d => { let i = 0; d = Math.max(0, Math.min(FULL, d)); while (i < LEN.length - 1 && d > LEN[i]) d -= LEN[i++]; const u = d / LEN[i], a = RUN[i], b = RUN[i + 1]; return [mix(a[0], b[0], u), mix(a[1], b[1], u), i]; };
  // món đồ trong hố: bóng, lá mùa thu, hoa
  const STUFF = {
    ball: (p, c) => p.ball(0, 0, 0, .27, c, { seg: 7 }),
    leaf: (p, c, i) => { p.ball(0, 0, 0, .34, ['#ff9f43', '#ffc53d', '#ff7a4d', '#e8b04a', '#9ccf4f', '#ff8a5c'][i % 6], { seg: 6, sy: .16, sz: .62 }); p.box(.38, -.02, 0, .24, .05, .05, '#a06a3c'); },
    flower: (p, c, i) => { for (let j = 0; j < 5; j++) p.ball(Math.cos(j * 1.257) * .2, 0, Math.sin(j * 1.257) * .2, .15, c, { seg: 5, sy: .5 }); p.ball(0, .05, 0, .13, c === '#ffd23f' ? '#ffffff' : '#ffd23f', { seg: 5, sy: .7 }); },
  };
  C.toy({
    id: 'home1', block: 'home', at: [12.4, .5], icon: '🛝', name: 'Cầu trượt nhà cây', r: 3.6,
    lines: () => [...V1, ...E1],
    async run(m, y) {
      const b = C.blocks.home, X = x => b.x + x, Z = z => b.z + z, L = G.KID === 'bean' ? E1 : V1, SX = X(13), POOL = [X(13), Z(.45)], kind = pick(Object.keys(STUFF)), YD = 3.8, YG = .14;
      m.freeze(true); m.shot({ x: X(11), y: 2.8, z: Z(-3.4), yaw: -.45, dist: 13.2, pitch: .26 }); C.pal.spot = { x: X(10.4), z: Z(-2.6) };
      const talk = also(m.say(L[0])); await m.walk(X(8.7), Z(-2.7)); const K = dolls(m), [A, B] = K; for (const k of K) K.take(k);

      // hố mềm ở chân cầu trượt
      const pool = m.prop(p => { p.disc(0, 0, 1.4, '#8fdcff', .1); p.ring(0, .24, 0, 1.38, .27, '#4fb0f0', { rx: PI / 2, seg: 18 }); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .698) * 1.38, .42, Math.sin(i * .698) * 1.38, .13, '#fffaf0', { seg: 5 }); for (let i = 0; i < 12; i++) p.at(Math.cos(i * 2.4) * .3 * Math.sqrt(i), .24 + (i % 3) * .07, Math.sin(i * 2.4) * .3 * Math.sqrt(i), i, q => STUFF[kind](q, COL[i % 6], i)); }, POOL[0], 0, POOL[1], { sr: 1.9 });
      const bits = Array.from({ length: 18 }, (_, i) => { const e = m.prop(p => STUFF[kind](p, COL[i % 6], i), POOL[0], .3, POOL[1], { shadow: false }), s = { g: e.g, a: [0, 0, 0], t: -9, d: 1, up: 0 }; s.b = spot(); return s; });
      function spot() { const a = Math.random() * 2 * PI, r = Math.sqrt(Math.random()) * 1.05; return [POOL[0] + Math.cos(a) * r, .5 + Math.random() * .2, POOL[1] + Math.sin(a) * r]; }
      const splash = (n, up) => { G.shuffle(bits).filter(s => C.now - s.t > s.d).slice(0, n).forEach(s => { s.a = s.b; s.b = spot(); s.t = C.now; s.up = up * (.55 + Math.random() * .6); s.d = .55 + Math.sqrt(s.up) * .42; }); };
      let show = 0; pool.g.scale.setScalar(.01); K.after.push(t => bits.forEach((s, i) => { const u = cl((t - s.t) / s.d), w = Math.sin(u * PI); s.g.position.set(mix(s.a[0], s.b[0], u) + (u < 1 ? Math.sin(i * 2.4) * w * .6 : 0), mix(s.a[1], s.b[1], u) + 4 * u * (1 - u) * s.up, mix(s.a[2], s.b[2], u) + (u < 1 ? Math.cos(i * 2.4) * w * .6 : 0)); s.g.rotation.set(u * 5, i + u * 4, 0); s.g.scale.setScalar(Math.max(.01, show)); }));
      bits.forEach(s => { s.a = s.b; }); G.sfx('pop'); also(m.tween(500, u => { show = u; pool.g.scale.setScalar(.01 + u * .99); }));
      onTap(m, () => { splash(4, 2.2); note(pick([523, 587, 659, 784, 880]), .2, 'sine', .12); });

      // leo thang rồi đi trên sàn tới đầu cầu trượt
      const climb = async (k, late, toX) => {
        if (late) await m.tween(late, () => {}); const foot = X(8.7);
        if (Math.hypot(k.p.x - foot, k.p.z - Z(-3.7)) > .3) { const a = k.p.clone(); k.anim = 'walk'; k.yaw = Math.atan2(foot - a.x, Z(-3.7) - a.z); await go(m, 650, u => k.p.set(mix(a.x, foot, u), YG, mix(a.z, Z(-3.7), u))); }
        k.yaw = PI; k.anim = 'idle'; const z0 = k.p.z; let st = 0;
        await go(m, 1900, u => { const h = u * 3.7; k.climb = 1 + u * 19; k.rx = .3 * cl(u * 6) * cl((1 - u) * 6); k.p.set(foot, YG + h + .02, mix(z0, Z(-4.28 - h * .331), cl(u * 6))); if (Math.floor(u * 6) > st) { st++; note(330 + st * 60 + k.i * 40, .12, 'triangle', .13); } });
        k.climb = 0; k.rx = 0; const z1 = k.p.z; k.anim = 'walk'; await go(m, 320, u => k.p.set(foot, mix(YG + 3.72, YD, u) + Math.sin(u * PI) * .15, mix(z1, Z(-6.65), u)));
        k.yaw = PI / 2; await go(m, Math.abs(toX - foot) * 230, u => k.p.set(mix(foot, toX, u), YD, Z(-6.65))); k.anim = 'idle'; k.yaw = 0;
      };
      const order = Math.random() < .5 ? [A, B] : [B, A], [F, S] = order;                         // ai leo trước, trượt trước
      if (F === B) { also(go(m, 500, u => { A.p.x = X(8.7) - ez(u) * 1.5; })); }
      await Promise.all([climb(F, F === A ? 0 : 200, SX), climb(S, 1150, X(11.5)), talk]);

      // ngồi xuống, trượt, bay vào hố. d0: chỗ ngồi trên máng; tx, tz: chỗ rơi trong hố
      const sit = (k, d0, ms = 420) => { const a = k.p.clone(), [z, h] = onSlide(d0), h0 = k.h; k.anim = 'sit'; k.yaw = 0; return go(m, ms, u => { k.p.set(mix(a.x, SX, u), mix(a.y, h + .15, u) + Math.sin(u * PI) * .25, mix(a.z, Z(z), u)); k.h = mix(h0, k.hip, u); k.leg = -1.45 * u; }); };
      const slide = async (k, d0, tx, tz, style, big) => {
        const T1 = 1.5; k.anim = 'sit'; if (style === 'up') k.arm = 2.5; if (style === 'back') { k.arm = 2.9; } if (style === 'wave') k.arm = 1.5; k.armX = 0; wind(1.3, 900, .1); note(880, 1.2, 'sine', .1, 330); const c0 = Math.min(1, (FULL - d0) / FULL);
        await go(m, T1 * 1000 * Math.sqrt(c0), u => { const [z, h, i] = onSlide(d0 + (FULL - d0) * (.22 * u + .78 * u * u)), want = i === 1 ? (style === 'back' ? -.35 : .18) : -.12; k.rx += (want - k.rx) * .16; k.leg += ((i === 1 ? -.88 : -1.55) - k.rx - k.leg) * .2; k.p.set(SX, h + (i === 1 ? .17 : .15), Z(z)); if (style === 'wave') k.arm = 1.7 + Math.sin(u * 22) * .5; });
        const a = k.p.clone(), r0 = k.rx; await go(m, 430, u => { k.p.set(mix(a.x, tx, u), mix(a.y, .5, u) + Math.sin(u * PI) * .55, mix(a.z, tz, u)); k.rx = mix(r0, -.1, u); k.arm = 2.4; k.leg = -1.4; });
        splash(big ? 14 : 8, big ? 4.2 : 3); wind(.35, 500, .16); note(262, .25, 'sine', .2, 523); G.sfx('pop'); k.anim = 'sit'; await go(m, 420, u => { k.p.y = .5 + Math.sin(u * PI * 2) * .12 * (1 - u); });
      };
      const out = [[X(10), Z(.3)], [X(8.6), Z(-1.6)]], leave = k => hop(m, k, out[k.i][0], YG, out[k.i][1], 560, 1.1, { yaw: -.45 });

      // lượt một: từng bé trượt
      P.x = out[0][0]; P.z = out[0][1]; C.pal.x = out[1][0]; C.pal.z = out[1][1]; C.pal.spot = { x: out[1][0], z: out[1][1] };
      m.shot({ x: X(12.4), y: 2.5, z: Z(-2.6), yaw: -.55, dist: 11.2, pitch: .26 }); const st = G.shuffle(['up', 'back', 'wave']), say2 = also(m.say(L[1])); await sit(F, .05);
      const first = (async () => { await slide(F, .05, POOL[0], POOL[1], st[0]); await leave(F); F.anim = 'cheer'; })(), second = (async () => { await m.tween(700, () => {}); const x0 = S.p.x; S.anim = 'walk'; S.yaw = PI / 2; await go(m, 450, u => { S.p.x = mix(x0, SX, u); }); await sit(S, .05); await m.tween(150, () => {}); await slide(S, .05, POOL[0], POOL[1], st[1]); await leave(S); S.anim = 'cheer'; })();
      await Promise.all([first, second, say2]); await m.tween(350, () => {});

      // bóng bay hoặc chiếc ô đưa hai bé lên lại
      const lift = pick(['balloon', 'umbrella']), hangs = K.map(k => m.prop(p => {
        const s = k.i ? .88 : 1, c = i => COL[(i + k.i * 3) % 6];
        if (lift === 'balloon') for (const [x, y1, z, i] of [[-.62, 3.3, 0, 0], [.62, 3.4, 0, 1], [0, 4, -.25, 2]]) { const sx = x || .56, L0 = y1 - 1.35; p.box(sx, 1.35 * s, 0, .03, L0 + 1.35 * (1 - s), .03, '#ffffff', { rz: x ? 0 : Math.atan2(.5, L0) }); p.ball(x, y1 + .5, z, .55, c(i), { seg: 9, sy: 1.15 }); p.ball(x - .2, y1 + .75, z + .42, .1, '#ffffff', { seg: 5 }); p.cone(x, y1 - .2, z, .11, .16, c(i), { seg: 5 }); }
        else { p.box(.74, .85 * s, .08, .08, 2.35, .08, '#a06a3c'); for (let i = 0; i < 8; i++) p.at(.74, 2.75, .08, i * PI / 4, q => q.box(0, .02, .62, .82, .09, 1.35, i % 2 ? '#fffaf0' : c(0), { rx: .42 })); p.cone(.74, 2.95, .05, .45, .42, c(0), { seg: 8 }); p.ball(.74, 3.42, .05, .1, '#ffd23f', { seg: 6 }); }
      }, k.p.x, 0, k.p.z, { shadow: false })); hangs.forEach(h => h.g.scale.setScalar(.01));
      G.sfx('star'); m.shot({ x: X(11), y: 3.9, z: Z(-3), yaw: -.4, dist: 14.5, pitch: .22 }); for (const k of K) { k.hang = hangs[k.i]; k.anim = 'idle'; k.arm = lift === 'balloon' ? 2.55 : 2.05; k.leg = 0; } await m.tween(420, u => hangs.forEach(h => h.g.scale.setScalar(.01 + u * .99)));
      const T = window.THREE, crv = l => new T.CatmullRomCurve3(l.map(([x, yy, z]) => new T.Vector3(X(x), yy, Z(z)))), ways = [crv([[10, YG, .3], [10.7, 3.3, -1], [12.2, 5.5, -3.6], [12.9, 5.3, -5.7], [13, YD, -6.7]]), crv([[8.6, YG, -1.6], [9.2, 3.3, -2.5], [10.7, 5.5, -4.4], [11.2, 5.3, -5.9], [11.4, YD, -6.7]])]; [392, 494, 587, 784, 988].forEach((f, i) => also(m.tween(300 + i * 420, () => {}).then(() => note(f, .5, 'sine', .12))));
      await go(m, 2600, u => { for (const k of K) { const w = ez(cl(u * 1.12 - k.i * .12)); ways[k.i].getPoint(w, k.p); k.rx = Math.sin(u * PI) * .16; k.leg = Math.sin(u * 13 + k.i) * .4 * Math.sin(u * PI); k.yaw = mix(-.45, 0, u) + Math.sin(u * 6 + k.i) * .15 * (1 - u); } });
      for (const k of K) { k.arm = null; k.leg = null; k.rx = 0; k.yaw = 0; k.hang = null; } also(m.tween(1300, u => hangs.forEach(h => { h.g.position.y = YD + u * u * 9; h.g.scale.setScalar(1.001 - u * .75); })).then(() => hangs.forEach(h => h.remove())));

      // lượt hai: ngồi nối nhau thành đoàn tàu, bé nhỏ ngồi trước
      const small = K.find(k => k.hip < .5), tall = K.find(k => k.hip >= .5), say3 = also(m.say(L[2])); m.shot({ x: X(12.6), y: 2.5, z: Z(-2.2), yaw: -.6, dist: 10.8, pitch: .26 });
      const near = async (k, d0) => { if (Math.abs(k.p.x - SX) > .5) { const x0 = k.p.x; k.yaw = PI / 2; k.anim = 'walk'; await go(m, 450, u => { k.p.x = mix(x0, SX, u); }); } await sit(k, d0); };
      if (small === B) { const z0 = A.p.z; also(go(m, 300, u => { A.p.z = mix(z0, Z(-7.1), u); A.p.x = mix(SX, X(13.3), u); })); } await near(small, .95); await near(tall, .05); await m.tween(250, () => {});
      note(784, .18, 'square', .06); also(m.tween(230, () => {}).then(() => note(784, .35, 'square', .06))); await m.tween(420, () => {});
      const ride = (k, d0, x, z, l) => (l ? m.tween(l, () => {}) : Promise.resolve()).then(() => slide(k, d0, POOL[0] + x, POOL[1] + z, 'up', true));
      await Promise.all([ride(small, .95, .5, .35, 0), ride(tall, .05, -.45, -.3, 40), say3]); splash(18, 4.8); G.sfx('win');
      await go(m, 900, u => { for (const k of K) { k.p.y = .5 + Math.abs(Math.sin(u * PI * 3)) * .22; k.arm = 2.5 + Math.sin(u * 25) * .25; } });
      await Promise.all(K.map(k => leave(k))); K.forEach(k => { k.anim = 'cheer'; }); splash(10, 3.4); await m.tween(900, () => {}); K.forEach(k => { k.anim = 'idle'; });
      C.unshadow(pool.g); await m.tween(450, u => { show = 1 - u; pool.g.scale.setScalar(1.001 - u); }); K.give();
    },
  });

  // ===== Trò 2: xích đu với tới sao =====
  const V2 = ['Gấu ơi, cho mình đu với nhé!', 'Con chạm màn hình để đu cao hơn!', 'Cao quá! Với tới sao rồi!'], E2 = [EN('Teddy, our turn please!'), EN('Tap to swing higher!'), EN('So high! We got the stars!')];
  const seat = (q, c) => { for (const s of [-1, 1]) q.cyl(s * .55, -3.2, 0, .045, 3.2, '#f7f1e6', { seg: 5 }); q.soft(0, -3.35, 0, 1.4, .18, .7, c, { b: .08 }); };
  const teddy = p => {                                                   // giống hệt gấu ngồi sẵn trên ghế xanh của khu
    const color = '#c98a55', dot = (x, y, z, r, c, o = {}) => p.raw(new window.THREE.IcosahedronGeometry(1, 1), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
    p.ball(0, .36, 0, .38, color, { seg: 7 }); p.ball(0, .36, .2, .24, '#fff0d4', { seg: 6, sz: .8 }); p.ball(0, .95, .02, .34, color, { seg: 8 }); dot(0, .87, .3, .15, '#fff0d4'); dot(0, .92, .43, .06, '#2b2140');
    for (const s of [-1, 1]) { dot(s * .26, 1.22, 0, .15, color); dot(s * .13, 1.02, .32, .05, '#2b2140'); dot(s * .22, .12, .42, .18, color, { sz: 1.5 }); dot(s * .42, .55, .1, .15, color, { sy: 1.6 }); }
  };
  const star = (p, c) => { for (let i = 0; i < 5; i++) p.cone(-Math.sin(i * 1.2566) * .16, Math.cos(i * 1.2566) * .16, 0, .2, .36, c, { seg: 4, rz: i * 1.2566 }); p.ball(0, 0, 0, .24, c, { seg: 7, sz: .7 }); };
  C.toy({
    id: 'home2', block: 'home', at: [-12.2, -3.1], icon: '🧸', name: 'Xích đu với tới sao', r: 3.4,
    lines: () => [...V2, ...E2],
    async run(m, y) {
      const b = C.blocks.home, X = x => b.x + x, Z = z => b.z + z, L = G.KID === 'bean' ? E2 : V2, YG = .14, PY = 4.43, PZ = Z(-4.6), SXS = [X(-11.65), X(-14.15)], R = 3.03;
      m.freeze(true); m.shot({ x: X(-12.6), y: 2.5, z: Z(-3.4), yaw: .85, dist: 11, pitch: .2 }); C.pal.spot = { x: SXS[1], z: Z(-2.9) }; const talk = also(m.say(L[0])); await m.walk(SXS[0], Z(-2.8));
      const K = dolls(m), T = window.THREE;
      // ghế của khu tạm ẩn, thay bằng ghế của trò (cùng chỗ, cùng góc) để hai bé ngồi lên được
      const parts = b.parts.filter(a => Math.abs(a.y - 4.3) < .01 && Math.abs(a.z + 4.6) < .01), idle = [t => Math.sin(t * 1.9 + 1.6) * .3, t => Math.sin(t * 1.9) * .42];
      const seats = ['#ffc53d', '#4fb0f0'].map((c, i) => m.prop(p => seat(p, c), SXS[i], PY - .14, PZ, { shadow: false })), bear = m.prop(teddy, SXS[1], 1, PZ, { sr: .8 });
      parts.forEach(a => { a.g.visible = false; }); m.clean(() => parts.forEach(a => { a.g.visible = true; }));
      // góc đu: own = 0 là nhịp cũ của khu, 1 là nhịp của trò
      let own = 0, amp = 0, goal = 0, ph = 0, last = C.now, bearOn = true; const lag = pick([0, 0, PI]), th = [0, 0], old = [0, 0], riders = [false, false], stars = []; let beat = 0;
      K.after.push(t => {
        const dt = Math.min(.05, t - last); last = t; ph += dt * 2.25; amp += (goal - amp) * (1 - Math.exp(-dt * 1.6));
        for (const i of [0, 1]) {
          old[i] = th[i]; th[i] = mix(idle[i](t), Math.sin(ph + i * lag) * amp, own); seats[i].g.rotation.x = th[i]; const k = K[i]; if (!riders[i]) continue;
          const v = cl(.5 + Math.cos(ph + i * lag) * -.5), w = cl(amp * 2); k.p.set(SXS[i], PY - Math.cos(th[i]) * R, PZ - Math.sin(th[i]) * R); k.rx = th[i] + w * (.12 - v * .34); k.leg = mix(-1.3, -1 - v * .6, w); k.arm = 2.45; k.armX = -.35;
          if (own > .9 && th[i] * old[i] < 0 && amp > .2) { if (!i) wind(.5, 500 + amp * 300, .05 + amp * .05); }
        }
        if (own > .9 && Math.sin(ph) < 0 !== beat < 0) { beat = Math.sin(ph) < 0 ? -1 : 1; note(beat < 0 ? 392 : 330, .4, 'sine', .06 + amp * .05); }
        if (bearOn) { bear.g.position.set(SXS[1], PY - Math.cos(th[1]) * 3.17, PZ - Math.sin(th[1]) * 3.17); bear.g.rotation.x = th[1]; }
      });

      // gấu nhảy xuống đất, nhường ghế
      await Promise.all([talk, (async () => { await m.tween(500, () => {}); const a = bear.g.position.clone(); a.y += 0; bearOn = false; const r0 = bear.g.rotation.x, tx = X(-12.9), tz = Z(-1.6); note(420, .3, 'triangle', .16, 840); await go(m, 750, u => { bear.g.position.set(mix(a.x, tx, u), mix(a.y, YG, u) + Math.sin(u * PI) * 2.3, mix(a.z, tz, u)); bear.g.rotation.set(mix(r0, 0, u), u * (2 * PI + .5), 0); }); G.sfx('pop'); })()]);
      const T0 = C.now; let bearBob = true; K.after.push(t => { if (!bearBob) return; const s = Math.abs(Math.sin((t - T0) * 2.25)); bear.g.position.y = YG + s * .16; bear.g.scale.set(1 + (1 - s) * .05, 1 - (1 - s) * .07, 1 + (1 - s) * .05); });
      // ghế đứng yên cho hai bé ngồi lên
      await m.tween(700, u => { own = u; }); for (const k of K) K.take(k);
      await Promise.all(K.map(async k => { if (k.i) await m.tween(180, () => {}); const a = k.p.clone(), y0 = k.yaw, d = Math.atan2(Math.sin(-y0), Math.cos(-y0)), sy = PY - R; k.anim = 'sit'; note(520 + k.i * 130, .16, 'sine', .12, 900); await go(m, 650, u => { k.p.set(mix(a.x, SXS[k.i], u), mix(a.y, sy, u) + Math.sin(u * PI) * .7, mix(a.z, PZ, u)); k.h = k.hip * u; k.yaw = y0 + d * ez(cl(u * 1.4)); k.leg = -1.3 * u; k.arm = 2.45 * u; }); riders[k.i] = true; }));

      // sao treo trên đường mũi chân sẽ tới: đu càng cao càng với được sao cao hơn
      const LV = [.46, .68, .9], NOTE = [659, 784, 880, 988, 1175, 1319]; let got = 0;
      LV.forEach((A, n) => [0, 1].forEach(i => { const f = 1.2, s = m.prop(p => star(p, COL[(n * 2 + i + 1) % 6 === 2 ? 1 : (n * 2 + i + 1) % 6]), SXS[i], PY - Math.cos(A) * R + Math.sin(A) * f - .14, PZ + Math.sin(A) * R + Math.cos(A) * f, { shadow: false }); s.A = A; s.i = i; s.y1 = s.g.position.y; s.g.scale.setScalar(.01); s.born = C.now + n * .18; stars.push(s); }));
      const bits = Array.from({ length: 20 }, (_, i) => { const e = m.prop(p => p.ball(0, 0, 0, .13, COL[i % 6], { seg: 5 }), 0, -5, 0, { shadow: false }); return { g: e.g, t: -9, o: new T.Vector3(), a: i * 2.4 }; }); let nb = 0;
      const pop = p => { for (let j = 0; j < 7; j++) { const e = bits[nb++ % bits.length]; e.t = C.now; e.o.copy(p); } };
      K.after.push(t => {
        for (const s of stars) { const u = cl((t - s.born) * 3); if (s.got) { const w = cl((t - s.got) / .55); s.g.scale.setScalar(Math.max(.01, 1 + w * 1.2 - w * w * 2.2)); s.g.rotation.y = w * 9; s.g.position.y = s.y1 + w * 1.1; if (w >= 1) s.g.visible = false; } else { s.g.scale.setScalar(Math.max(.01, u) * (1 + Math.sin(t * 5 + s.A * 9) * .07)); s.g.rotation.y = .5 + Math.sin(t * 2 + s.i) * .4; if (riders[s.i] && th[s.i] < -s.A + .05) { s.got = t; pop(s.g.position); note(NOTE[got], .5, 'triangle', .22); note(NOTE[got] * 1.5, .5, 'sine', .1); got++; } } }
        for (const e of bits) { const w = (t - e.t) / .9; e.g.visible = w < 1; if (w < 1) { e.g.position.set(e.o.x + Math.cos(e.a) * w * 1.5, e.o.y + (Math.sin(e.a * 1.7) * .9 + .9) * w - w * w * 1.9, e.o.z + Math.sin(e.a) * w * 1.5); e.g.scale.setScalar(1.05 - w); } }
      });
      m.shot({ x: X(-12.7), y: 2.9, z: Z(-3.4), yaw: .92, dist: 10.6, pitch: .15 }); ph = PI; goal = .38; let taps = 0; onTap(m, () => { if (goal && got < 6) { taps++; goal = Math.min(1.02, goal + .07); note(440 + goal * 500, .14, 'sine', .12, 700 + goal * 500); } });
      const hint = also(m.say(L[1])); for (let n = 0; n < 48 && got < 6; n++) { await m.tween(250, () => {}); if (goal < 1.02) goal = Math.min(1.02, goal + .017); } await hint;
      G.sfx('win'); pop(new T.Vector3(SXS[0], 3.4, PZ + 1)); pop(new T.Vector3(SXS[1], 3.4, PZ + 1)); await Promise.all([m.say(L[2]), m.tween(2300, () => {})]);

      // đu chậm lại, nhảy xuống, gấu về ghế
      goal = 0; const a0 = amp; await m.tween(2000, u => { amp = Math.min(amp, a0 * (1 - u)); }); amp = 0; m.shot({ x: X(-12.6), y: 2.4, z: Z(-3.2), yaw: .8, dist: 11, pitch: .2 });
      riders[0] = riders[1] = false; await Promise.all(K.map(k => hop(m, k, SXS[k.i], YG, Z(-2.6), 600, .7, { yaw: .4 }))); G.sfx('pop'); K.forEach(k => { k.anim = 'cheer'; });
      bearBob = false; bear.g.scale.setScalar(1); const c = bear.g.position.clone(), r1 = bear.g.rotation.y % (2 * PI); note(420, .3, 'triangle', .16, 840);
      await go(m, 750, u => { bear.g.position.set(mix(c.x, SXS[1], u), mix(c.y, PY - 3.17, u) + Math.sin(u * PI) * 2.3, mix(c.z, PZ, u)); bear.g.rotation.set(0, mix(r1, 0, u), 0); }); bearOn = true;
      await m.tween(900, u => { own = 1 - u; }); K.forEach(k => { k.anim = 'idle'; }); K.give();
    },
  });
})();


// ===== Trò trong phố, khu bệnh viện thú nhồi bông =====
// hospital1: ôm gấu bông khổng lồ, nghe tim gấu đập, trái tim bay khắp nơi. hospital2: nắm bóng bay trái tim bay lên nóc nhà thăm trái tim lớn.
// Trong lúc chơi bé chạm vào màn hình thì tim đập thêm một nhịp; không chạm trò vẫn tự chạy.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, rnd = (a, b) => a + Math.random() * (b - a), mix = (a, b, u) => a + (b - a) * u;
  const SETS = [['#ff5c80', '#ffb3c4', '#ffffff', '#ff8fab'], ['#ff5c80', '#ffd23f', '#7fd8be', '#8fc4ff', '#c9a6ff'], ['#ff9f43', '#ffd76e', '#ff7aa2', '#ffffff'], ['#b48cff', '#ff8fab', '#8fdcff', '#ffffff']];
  let lastSet = -1; const colors = () => { let i; do i = Math.floor(Math.random() * SETS.length); while (i === lastSet); lastSet = i; return SETS[i]; };
  const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), hiss = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
  const boing = () => note(260, .28, 'triangle', .22, 560), swoosh = () => hiss(.6, 900, .1);
  const TUNE = [523, 587, 659, 784, 880, 784, 1047, 880, 988, 1047]; const lubdub = i => { note(150, .16, 'sine', .42, 85); setTimeout(() => note(118, .2, 'sine', .34, 70), 190); note(TUNE[i % TUNE.length], .45, 'triangle', .13); };
  const thump = u => (u < 0 ? 0 : Math.exp(-(((u - .1) / .07) ** 2)) + .65 * Math.exp(-(((u - .32) / .09) ** 2)));       // nhịp tim: thình, thịch

  // trái tim phồng, rộng 2, tâm ở gốc, mặt hướng nam
  const geo = {}; const heartGeo = fat => geo[fat] || (geo[fat] = (T => {
    const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); s.bezierCurveTo(-1, .95, -.2, 1, 0, .48); s.bezierCurveTo(.2, 1, 1, .95, 1, .32); s.bezierCurveTo(1, -.2, .35, -.55, 0, -.95);
    return new T.ExtrudeGeometry(s, { depth: .3, curveSegments: fat ? 7 : 4, bevelEnabled: true, bevelThickness: .2, bevelSize: .14, bevelSegments: fat ? 3 : 1 }).translate(0, 0, -.15);
  })(window.THREE));
  const heart = (p, x, y, z, s, color, fat = 1, o = {}) => p.raw(heartGeo(fat), x, y, z, s, s, s, color, { flat: 1, ...o });
  const shine = (p, x, y, z, s) => p.ball(x - .55 * s, y + .45 * s, z + .33 * s, .16 * s, '#ffffff', { seg: 7, sz: .4 });

  // sân khấu chung: hai bé do trò điều khiển, đàn trái tim bay, chạm màn hình là tim đập
  function stage(m, cols) {
    const mk = (a, ph) => ({ a, ph, on: false, x: 0, y: .14, z: 0, yaw: 0, rx: 0, rz: 0, pose: 'idle', arms: null }), me = mk(C.hero.a, 0), pal = mk(C.pal.a, .4), S = { me, pal, both: [me, pal], beat: -9, beats: 0, each: 0, onBeat: null, step: null };
    const pool = Array.from({ length: 26 }, (_, i) => { const h = m.prop(p => heart(p, 0, 0, 0, 1, cols[i % cols.length], 0), 0, -20, 0, { shadow: false }); h.g.visible = false; return { g: h.g, t: 9, life: 1 }; }); let at = 0;
    S.emit = (x, y, z, o = {}) => { const h = pool[at++ % pool.length]; Object.assign(h, { x, y, z, t: 0, life: o.life || rnd(2, 2.9), s: o.s || rnd(.2, .4), vx: o.vx == null ? rnd(-1, 1) : o.vx, vy: o.vy == null ? rnd(1.5, 2.6) : o.vy, vz: o.vz == null ? rnd(.3, 1.4) : o.vz, fall: o.fall || 0, w: rnd(0, 6) }); };
    S.burst = (x, y, z, n, v = 1) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + rnd(-.1, .1), r = rnd(2.2, 4.4) * v; S.emit(x, y, z, { vx: Math.cos(a) * r, vy: 2.4 + Math.sin(a) * r * .8, vz: rnd(.8, 2.6), fall: 2, s: rnd(.26, .5), life: rnd(2.2, 3) }); } };
    S.pulse = () => thump(C.now - S.beat); S.thump = () => { if (C.now - S.beat < .3) return; S.beat = C.now; lubdub(S.beats++); if (S.onBeat) S.onBeat(); };
    const tick = (t, dt) => {
      if (S.each && t - S.beat > S.each) S.thump(); if (S.step) S.step(t, dt);
      for (const k of S.both) if (k.on) { k.a.root.position.set(k.x, k.y, k.z); k.a.root.rotation.set(k.rx, k.yaw, k.rz); k.a.pose(k.pose, t + k.ph); if (k.arms != null) { const r = k.a.rig; r.armL.rotation.x = r.armR.rotation.x = k.arms; r.armL.rotation.z = -.12; r.armR.rotation.z = .12; } }
      for (const h of pool) { if (h.t >= h.life) { if (h.g.visible) h.g.visible = false; continue; } h.t += dt; h.vy -= h.fall * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; const u = Math.min(1, h.t / h.life), k = Math.min(1, u * 7, (1 - u) * 3.5); h.g.visible = true; h.g.position.set(h.x + Math.sin(t * 2.4 + h.w) * .35, h.y, h.z); h.g.rotation.set(0, C.view.yaw + Math.sin(t * 2 + h.w) * .5, Math.sin(t * 3 + h.w) * .25); h.g.scale.setScalar(Math.max(.001, h.s * k)); }
    };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); S.each = 0; for (const k of S.both) { k.on = false; k.a.root.rotation.set(0, k.a.root.rotation.y, 0); } C.halt(); });
    const poke = e => { if (!e.target.closest('.CT-home')) S.thump(); }; C.el.addEventListener('pointerdown', poke); m.clean(() => C.el.removeEventListener('pointerdown', poke));
    // S.take: trò giữ hai bé từ đúng chỗ đang đứng. S.give: trả hai bé về phố ở đúng chỗ vừa đáp
    S.take = () => { const P = C.player, q = C.pal; Object.assign(me, { on: true, x: P.x, y: .14, z: P.z, yaw: P.yaw }); Object.assign(pal, { on: true, x: q.x, y: .14, z: q.z, yaw: q.yaw }); };
    S.give = () => { const P = C.player, q = C.pal; P.x = me.x; P.z = me.z; P.yaw = me.yaw; q.x = pal.x; q.z = pal.z; q.yaw = pal.yaw; q.v = 0; q.spot = { x: pal.x, z: pal.z }; for (const k of S.both) { k.on = false; k.a.root.rotation.x = k.a.root.rotation.z = 0; } };
    S.go = (k, to, ms, arc = 0) => { const f = { ...k }; return m.tween(ms, u => { for (const n in to) k[n] = mix(f[n], to[n], u); if (arc) k.y = mix(f.y, to.y == null ? f.y : to.y, u) + Math.sin(u * PI) * arc; }); };
    S.wait = ms => m.tween(ms, () => { });
    S.say = s => { const w = m.say(s); w.catch(() => { }); return w; };
    return S;
  }
  // mượn một phần cử động của khu; trả lại nguyên vẹn khi xong hoặc thoát
  const borrow = (m, find, f) => { const a = C.blocks.hospital.parts.find(find); if (!a) return; const old = a.tick; a.tick = (g, t, dt) => { old(g, t, dt); f(g, t); }; m.clean(() => { a.tick = old; a.g.rotation.set(0, 0, 0); a.g.scale.setScalar(1); }); };

  // ---------- 1. Ôm gấu bông khổng lồ
  const V1 = ['Ôm gấu bông nào!', 'Nghe tim gấu đập kìa!', 'Gấu bông yêu con lắm!'], E1 = [EN('Big bear hug!'), EN('Boom boom! Hear the heart!'), EN('Bear loves you!')];
  C.toy({
    id: 'hospital1', block: 'hospital', at: [7.4, -.9], icon: '🧸', name: 'Ôm gấu bông', r: 3.6, lines: () => [...V1, ...E1],
    async run(m, y) {
      const b = C.blocks.hospital, L = G.KID === 'bean' ? E1 : V1, bx = b.x + 7.4, bz = b.z - 6.7, cols = colors(), end = Math.floor(Math.random() * 3), S = stage(m, cols), { me, pal } = S;
      const cam = { x: bx, z: bz + 2.6, y: 3.3, yaw: 0, dist: 14.5, pitch: .16 }; m.freeze(true); m.shot(cam);
      let hug = 0, tight = 0, big = 0; const T = window.THREE, reach = new T.Quaternion().setFromUnitVectors(new T.Vector3(1.95, 2, .15).normalize(), new T.Vector3(.12, -1.5, 2.4).normalize()), press = new T.Quaternion();      // tay vẫy hạ xuống, vòng ra trước ôm bé
      borrow(m, a => a.x > 9 && a.y > 4, g => { g.rotation.x = g.rotation.y = 0; if (hug) { g.quaternion.slerp(reach, hug); press.setFromAxisAngle(C.scene.up, -(tight * .14 + S.pulse() * .05) * hug); g.quaternion.premultiply(press); } });
      const love = m.prop(p => { heart(p, 0, 0, 0, 1, '#ff4d74'); shine(p, 0, 0, 0, 1); }, bx, -20, bz + 2.75, { shadow: false });
      S.step = t => { love.g.visible = big > .01; love.g.position.set(bx, 5.5, bz + 2.75); love.g.scale.setScalar(Math.max(.001, big * (1 + S.pulse() * .24))); love.g.rotation.z = Math.sin(t * 1.7) * .06; cam.dist = 14.5 - hug * 1.2; };
      C.pal.spot = { x: bx + 1.6, z: bz + 6 }; const talk = S.say(L[0]); await m.walk(bx - 1.6, bz + 6); await S.wait(450); S.take();
      // nhảy lên hai chân gấu, úp mặt vào bụng mềm
      const up = (k, s, d) => S.wait(d).then(() => { boing(); k.pose = 'cheer'; return S.go(k, { x: bx + s * 1.32, y: s < 0 ? 2.52 : 2.32, z: bz + 3.35, yaw: PI - s * .25 }, 850, 1.9); }).then(() => { k.pose = 'idle'; k.arms = -1.5; hiss(.25, 420, .16); return S.go(k, { z: bz + 3.02, rx: -.1 }, 260); });
      for (const k of S.both) k.yaw = PI; await Promise.all([up(me, -1, 0), up(pal, 1, 260), m.tween(1100, u => { cam.y = 3.3 + u * .8; })]); await talk;
      S.onBeat = () => { for (let i = 0; i < 3; i++) S.emit(bx + rnd(-.9, .9), 5.6, bz + 3.1, { vx: rnd(-1.7, 1.7) }); }; S.each = 1.05;
      const listen = S.say(L[1]); await m.tween(900, u => { big = u * .72; }); await Promise.all([listen, S.wait(1700)]);
      // quay lại, ngồi vào lòng gấu; tay gấu vòng xuống ôm
      const sit = (k, s) => { k.arms = null; k.pose = 'cheer'; return S.go(k, { x: bx + s * 1.25, y: 1.95, z: bz + 3.05, yaw: -s * .16, rx: 0 }, 600, .8).then(() => { k.pose = 'sit'; }); };
      boing(); await Promise.all([sit(me, -1), sit(pal, 1), m.tween(1000, u => { hug = u; })]);
      const lap = me.y; let sway = 1; const step0 = S.step; S.step = (t, dt) => { step0(t, dt); if (sway) for (const k of S.both) { k.y = lap + S.pulse() * .13 * sway; k.rz = Math.sin(t * 2.6) * .07 * sway; } };
      S.onBeat = () => { const a = S.beats * 1.3; for (let i = 0; i < 4; i++) { if (end === 1) { const c = a + i * PI / 2; S.emit(bx + Math.cos(c) * 3.6, Math.abs(Math.cos(c)) < .7 ? 5.4 : rnd(2, 4), bz + 3.4, { vx: -Math.sin(c) * 1.6, vz: .5, vy: 2.3 }); } else { const s = i % 2 ? 1 : -1; S.emit(bx + s * rnd(2, 3.6), rnd(3, 6), bz + 3.2, { vx: s * rnd(.1, 1.4) }); } } }; S.each = .82;
      const love2 = S.say(L[2]); await S.wait(3600); await love2;
      // ôm thật chặt rồi tung hai bé lên giữa một trời trái tim
      S.each = .5; await m.tween(1100, u => { tight = u; big = .72 + u * .3; sway = 1 - u; }); sway = 0; S.each = 0; S.beat = -9; S.onBeat = null; G.sfx('win'); hiss(.4, 700, .16);
      for (let i = 0; i < (end === 2 ? 3 : 2); i++) { S.burst(bx, 5.5, bz + 3.2, i ? 9 : 17, end === 0 ? 1.15 : .95); boing(); me.pose = pal.pose = 'cheer'; await Promise.all([S.go(me, { y: lap }, 900, 2.1), S.go(pal, { y: lap }, 900, 2.1), m.tween(300, u => { hug = Math.min(hug, 1 - u); tight = 0; big = i ? big : 1.02 * (1 - u) + .4 * u; })]); }
      const down = (k, s, d) => S.wait(d).then(() => { swoosh(); return S.go(k, { x: bx + s * 1.6, y: .14, z: bz + 6.2, yaw: 0, rz: 0 }, 850, 1.7); }).then(() => { G.sfx('pop'); k.pose = 'cheer'; });
      await Promise.all([down(me, -1, 0), down(pal, 1, 180), m.tween(700, u => { big = .4 * (1 - u); cam.y = 4.1 - u * .8; })]); G.sfx('star'); await S.wait(1100); S.give();
    },
  });

  // ---------- 2. Bóng bay trái tim: bay lên nóc bệnh viện
  const V2 = ['Nắm chặt bóng nhé! Bay nào!', 'Chào trái tim khổng lồ!', 'Hạ cánh êm quá!'], E2 = [EN('Hold on! Up, up, up!'), EN('Hello, big heart!'), EN('Soft landing!')];
  C.toy({
    id: 'hospital2', block: 'hospital', at: [-3, -2.4], icon: '🎈', name: 'Bóng bay trái tim', r: 3.2, lines: () => [...V2, ...E2],
    // bình bơm bóng và chùm bóng trái tim, đứng bên phải lối vào
    build(p) {
      p.at(1.9, 0, -.9, 0, q => {
        q.cyl(0, 0, 0, .75, .16, '#b49cf0', { seg: 12 }); q.cyl(0, .16, 0, .48, 1.25, '#7fd8be', { seg: 12 }); q.ball(0, 1.41, 0, .48, '#7fd8be', { seg: 10, sy: .6 }); q.cyl(0, 1.62, 0, .13, .3, '#ffd76e', { seg: 8 }); q.box(0, 1.85, 0, .5, .12, .14, '#ff8fab'); heart(q, 0, .9, .5, .26, '#ff5c80', 0, { }); q.post(0, 0, .6);
      });
      p.part(1.9, 1.95, -.9, q => { [[-.75, 1.6, '#ff5c80', .5], [.8, 1.75, '#ffd23f', .46], [0, 2.45, '#8fc4ff', .54]].forEach(([x, y, c, s]) => { q.box(x / 2, 0, 0, .035, Math.hypot(x, y - s), .035, '#ffffff', { rz: -Math.atan2(x, y - s), flat: 1 }); if (x) q.raw(heartGeo(0), x, y, 0, s, s, s, c, { flat: 1 }); else heart(q, x, y, -.1, s, c, 0); }); }, (g, t) => { g.rotation.z = Math.sin(t * 1.3) * .09; g.rotation.x = Math.sin(t * .9) * .05; });
    },
    async run(m, y) {
      const b = C.blocks.hospital, L = G.KID === 'bean' ? E2 : V2, hx = b.x - 5, hz = b.z - 12, z0 = b.z - 2, cols = colors(), way = Math.floor(Math.random() * 3), S = stage(m, cols), { me, pal } = S, ROOF = 9.56;
      const cam = { x: hx, z: z0, y: 3, yaw: 0, dist: 13, pitch: .24 }; m.freeze(true); m.shot(cam); let kick = 0, follow = 0;
      borrow(m, a => a.y > 11, g => { if (!kick) return; g.scale.setScalar(mix(g.scale.x, 1 + S.pulse() * .3, kick)); g.rotation.y *= 1 - kick; });
      // bóng: dây nối từ tay bé, bóng to dần khi bơm
      const c1 = cols[0], c2 = cols[1] === '#ffffff' ? cols[3] : cols[1], bal = [c1, c2].map(c => { const h = m.prop(p => { p.box(0, 0, 0, .05, 1.5, .05, '#ffffff', { flat: 1 }); p.cone(0, 1.42, 0, .14, .2, c, { seg: 6 }); heart(p, 0, 2.72, 0, 1.25, c); shine(p, 0, 2.72, 0, 1.25); }, hx, -20, z0, { shadow: false }); return { g: h.g, s: 0, free: 0 }; });
      S.step = t => {
        S.both.forEach((k, i) => { const q = bal[i]; q.g.visible = q.s > .01; q.g.scale.setScalar(Math.max(.001, q.s)); if (!q.free) q.g.position.set(k.x - Math.sin(k.rz) * 2.3, k.y + 2.3, k.z); q.g.rotation.set(0, Math.sin(t * 1.4 + i) * .22, k.rz * .5 + Math.sin(t * 1.8 + i * 2) * .06); });
        if (follow) { const f = follow; cam.x = mix(hx, (me.x + pal.x) / 2, f); cam.y = mix(3, (me.y + pal.y) / 2 + 2.6, f); cam.z = mix(z0, (me.z + pal.z) / 2, f); cam.dist = 13 + f * 2.4; }
      };
      C.pal.spot = { x: hx + 1.7, z: z0 }; await m.walk(hx - 1.7, z0); await S.wait(400); S.take(); me.pose = pal.pose = 'hold'; for (const k of S.both) S.go(k, { yaw: 0 }, 400).catch(() => { });
      for (let i = 0; i < 3; i++) { hiss(.35, 1500, .14); note(330 + i * 110, .3, 'triangle', .16, 480 + i * 130); await m.tween(420, u => { bal[0].s = bal[1].s = (i + u) / 3; }); }
      // bay lên: cao dần, đung đưa, rồi lượn vào nóc nhà
      const talk = S.say(L[0]); swoosh(); let sw = 0; const st = S.step; S.step = (t, dt) => { if (sw) S.both.forEach((k, i) => { k.rz = Math.sin(t * 1.9 + i * .7) * .13 * sw; }); st(t, dt); };
      let puff = 0; const trail = () => { if (C.now > puff) { puff = C.now + .28; for (const k of S.both) S.emit(k.x, k.y, k.z, { vy: -.4, vx: rnd(-.6, .6), vz: .4, s: rnd(.16, .26), life: 1.6 }); } };
      TUNE.slice(0, 6).forEach((f, i) => S.wait(350 + i * 480).then(() => note(f, .4, 'triangle', .13)).catch(() => { }));
      await m.tween(3600, u => { sw = Math.min(1, u * 4); follow = Math.min(1, u * 2.5); S.both.forEach((k, i) => { const s = i ? 1 : -1; k.x = hx + s * (1.7 + Math.sin(u * PI) * .9); k.y = .14 + u * 11.2; k.z = z0 + Math.sin(u * PI) * 1.2; }); trail(); });
      await Promise.all([talk, ...S.both.map((k, i) => S.go(k, { x: hx + (i ? 3.4 : -3.4), y: ROOF, z: hz + 1.5, yaw: i ? -.5 : .5 }, 1700, 1)), m.tween(1700, u => { sw = 1 - u; })]); sw = 0;
      // cụng vào trái tim lớn: mỗi lần chạm tim đập thật to, trái tim nhỏ phun ra
      G.sfx('pop'); follow = 0; const hold = { ...cam }; const st2 = S.step; S.step = (t, dt) => { st2(t, dt); cam.x = mix(hold.x, hx, kick); cam.y = mix(hold.y, 12.1, kick); cam.z = mix(hold.z, hz + 1, kick); cam.dist = 15.4; };
      S.onBeat = () => { S.burst(hx, 12.4, hz + 1.2, 7, .9); }; const hi = S.say(L[1]); await m.tween(600, u => { kick = u; });
      for (let i = 0; i < 4; i++) { await Promise.all(S.both.map((k, j) => { const s = j ? 1 : -1; return S.go(k, { x: hx + s * 2.75, rz: s * .2 }, 300); })); S.thump(); await Promise.all(S.both.map((k, j) => { const s = j ? 1 : -1; return S.go(k, { x: hx + s * 3.6, rz: 0, y: ROOF }, 620, .8); })); }
      await hi; S.onBeat = null; G.sfx('win'); S.burst(hx, 12.4, hz + 1.2, 14, 1.2);
      // lướt xuống: mỗi lần một kiểu
      const from = S.both.map(k => ({ ...k })), eye = { ...cam }; S.step = st2; swoosh();
      await m.tween(5200, u => {
        sw = Math.min(1, u * 5, (1 - u) * 5); kick = Math.max(0, 1 - u * 5); trail(); const lift = Math.sin(Math.min(1, u * 4) * PI) * .9, out = Math.min(1, u * 2.6);
        S.both.forEach((k, i) => { const s = i ? 1 : -1, f = from[i], a = u * 2 * PI, env = Math.sin(u * PI); let x = hx + s * mix(3.6, 1.7, u), z = mix(f.z, z0 + 1.4 + env * 3.4, out); if (way === 0) { const r = mix(3.6, 1.7, u), c = a * 1; x = hx + env * 1.5 + s * Math.cos(c) * r; z += s * Math.sin(c) * r * .4 * env; } else if (way === 1) { x += Math.sin(a * 1.5) * 2.6 * env; } else { x += Math.sin(a) * 3.2 * env; z += Math.sin(a * 2 + (i ? PI : 0)) * .8 * env; } k.x = x; k.z = z; k.y = mix(f.y, .14, u) + lift; k.yaw = mix(f.yaw, 0, Math.min(1, u * 2)); });
        const e = Math.min(1, u * 3), mx = (me.x + pal.x) / 2, my = (me.y + pal.y) / 2, mz = (me.z + pal.z) / 2; cam.x = mix(eye.x, mx, e); cam.y = mix(eye.y, my + 2.4 - Math.sin(u * PI) * 1.5, e); cam.z = mix(eye.z, mz, e); cam.dist = mix(15.4, 14, e) + Math.sin(u * PI) * 2.5;
      });
      // thả bóng bay về trời
      G.sfx('pop'); me.pose = pal.pose = 'cheer'; me.rz = pal.rz = 0; const bye = S.say(L[2]), p0 = bal.map(q => q.g.position.clone()); bal.forEach(q => { q.free = 1; });
      await Promise.all([bye, m.tween(2300, u => { bal.forEach((q, i) => { q.g.position.set(p0[i].x + (i ? 1 : -1) * u * 1.5, p0[i].y + u * u * 11, p0[i].z - u * 2); q.s = 1 - Math.max(0, u - .7) * 3.3; }); })]); S.give();
    },
  });
})();


// Trò trong phố, khu Tiệm Kem: (1) viên kem trên cây kem khổng lồ rơi xuống sân, hai bé nhún trên viên kem như bạt nhún; (2) xe kem bắn kem, hai bé đỡ thành tháp rồi ăn
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, cos = Math.cos, exp = Math.exp, bean = () => G.KID === 'bean';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, u) => a + (b - a) * u, rnd = (a, b) => a + Math.random() * (b - a);
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760], note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const COL = ['#ff5f8f', '#ffd23f', '#58c7f3', '#7ed957', '#b48cff', '#ff9f43'], WAFER = '#e8ae5f', WAFER2 = '#c07a35', CHOCO = '#7d4a2f', RED = '#f2384f', INK = '#2b2140';

  // ---- dùng chung cho hai trò
  const kit = m => {
    const wait = ms => m.tween(ms, () => { }), say = t => { m.say(t).catch(() => { }); }, tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); };
    m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; for (const a of [C.hero.a, C.pal.a]) if (a) { const r = a.root.rotation; r.order = 'XYZ'; r.x = r.z = 0; a.root.scale.setScalar(1); } });
    // hai bé đi vào chỗ rồi quay mặt theo hướng yaw
    const stand = async (x1, z1, x2, z2, yaw) => { C.pal.spot = { x: x2, z: z2 }; await m.walk(x1, z1); for (let i = 0; i < 24 && hyp(C.pal.x - x2, C.pal.z - z2) > 1.45; i++) await wait(100); C.player.yaw = C.pal.yaw = yaw; };
    // nút lớn: chạm đâu trên màn hình cũng được; lâu quá thì tự chơi tiếp để không ai bị kẹt
    const button = icon => {
      const b = G.el('button', 'CT-b CT-act', icon); b.setAttribute('aria-label', 'Bấm nào'); b.style.zIndex = 46; C.el.appendChild(b); let hit = 0, seen = 0;
      const f = e => { if (e.target.closest && e.target.closest('.CT-home')) return; hit++; seen = 1; }; C.el.addEventListener('pointerdown', f);
      const off = () => { b.remove(); C.el.removeEventListener('pointerdown', f); }; m.clean(off);
      return { off, take: () => { const h = hit; hit = 0; return h; }, press: async () => { for (let t = 0, n = seen ? 40 : 16; t < n && !hit; t++) await wait(100); hit = 0; } };
    };
    // nhiều vật nhỏ giống nhau trong một lượt vẽ
    const many = (draw, n) => { const T = window.THREE, q = new C.Paint(); draw(q); const g = q.mesh().children[0].geometry, im = new T.InstancedMesh(g, C.mat(), n), c = new T.Color(), mt = new T.Matrix4(), e = new T.Euler(), qt = new T.Quaternion(), v = new T.Vector3(), s = new T.Vector3(); im.frustumCulled = false; for (let i = 0; i < n; i++) { im.setMatrixAt(i, mt.makeScale(0, 0, 0)); im.setColorAt(i, c.set('#ffffff')); } C.scene.add(im); m.clean(() => { C.scene.remove(im); g.dispose(); im.dispose(); });
      return { im, col(i, k) { im.setColorAt(i, c.set(k)); im.instanceColor.needsUpdate = true; }, put(i, x, y, z, k, rx = 0, ry = 0, rz = 0) { im.setMatrixAt(i, mt.compose(v.set(x, y, z), qt.setFromEuler(e.set(rx, ry, rz)), s.setScalar(Math.max(.0001, k)))); }, done() { im.instanceMatrix.needsUpdate = true; } }; };
    return { wait, say, tick, stand, button, many };
  };
  // lộn vòng quanh bụng (cao 1.15)
  const spin = (r, yaw, th) => { r.rotation.order = 'YXZ'; r.rotation.set(th, yaw, 0); r.position.x -= 1.15 * sin(th) * sin(yaw); r.position.z -= 1.15 * sin(th) * cos(yaw); r.position.y += 1.15 * (1 - cos(th)); };
  const cherry = R => p => { p.ball(0, 0, 0, R, RED, { seg: 14 }); p.ball(R * .4, R * .55, R * .55, R * .17, '#ffffff', { seg: 6 }); p.cyl(0, R * .85, 0, R * .11, R * 1.5, '#4a8f3c', { seg: 5, rz: -.35 }); for (const s of [-1, 1]) p.ball(s * R * .32, R * .08, R * .92, R * .13, INK, { seg: 7 }); p.raw(new p.T.TorusGeometry(R * .2, R * .05, 4, 8, PI), 0, -R * .1, R * .97, 1, 1, 1, INK, { rz: PI, flat: 1 }); };

  // ==================== 1. Bạt nhún viên kem ====================
  const V1 = ['Ơ, viên kem rơi kìa!', 'Nhún nào! Cao nữa lên!', 'Viên kem về chỗ rồi!'], E1 = [EN('Oh! The ice cream fell!'), EN('Bounce! Bounce! Up high!'), EN('Back on top! Yummy!')];
  // cây kem thật của khu: phần cử động to nhất. Viên vani trên cùng được bớt ra khỏi hình (đổi danh sách tam giác) trong lúc nó rơi xuống sân
  const K = .88, VY = 12.95 * K, R0 = 1.9 * K; let bare = null;
  const statue = () => {
    const a = C.blocks.icecream.parts.reduce((p, q) => (q.q.all > p.q.all ? q : p)), geo = a.g.children[0].geometry;
    if (!bare) { const P = geo.attributes.position, Q = geo.attributes.color, I = geo.index, keep = [], top = i => { const y = P.getY(i); return y > 13.2 * K || (y > 11.62 * K && Q.getY(i) <= Q.getX(i) * 1.12); }; for (let t = 0; t < I.count; t += 3) { const x = I.getX(t), y = I.getX(t + 1), z = I.getX(t + 2); if (!(top(x) && top(y) && top(z))) keep.push(x, y, z); } bare = { full: I, cut: new window.THREE.BufferAttribute(new I.array.constructor(keep), 1) }; }
    return { a, geo };
  };
  const N = 32, ROW = 9, DRIP = [.8, 1.1, .86, 1.28, .8, 1.02, 1.36, .84, 1.12, .8, 1.24, .86, 1.05, .82, 1.32, .9];

  C.toy({
    id: 'icecream1', block: 'icecream', at: [1.8, -2.6], icon: '🍨', name: 'Nhún trên viên kem', r: 3.4, lines: () => [...V1, ...E1],
    async run(m) {
      const B = C.blocks.icecream, T = window.THREE, P = C.player, L = bean() ? E1 : V1, { wait, say, tick, stand, button, many } = kit(m), AX = B.x + 1.8, AZ = B.z + 5.4, GV = 14, PX = 1.5;
      m.freeze(true); C.noCar = true; const { a: part, geo } = statue(), sg = part.g;
      m.clean(() => { geo.setIndex(bare.full); sg.rotation.z = 0; sg.scale.setScalar(1); });
      const far = { x: AX - .3, z: B.z - 2, y: 6.1, yaw: -.12, dist: 28, pitch: .15 }; m.shot(far); await stand(AX - 5.3, AZ + 1, AX + 5.3, AZ + 1, PI);

      // ---- viên kem mềm: mỗi hình tính lại mặt cong, fm = 0 là viên tròn trên cây, 1 là viên bẹp dưới sân
      const st = { fm: 0, sq: 0, on: 0, pos: new T.Vector3(), ry: 0, rx: 0, zoom: 1, tilt: 0, hit: -9, sprk: 1 }, F = {}, form = d => { const f = st.fm; F.R = mix(R0, 3.45, f) * (1 + .045 * d) * (1 + st.sq * .22); F.H = mix(R0, 1.35, f) * (1 - st.sq * .75); F.p = mix(1, .55, f); F.q = mix(1, .8, f); F.low = Math.max(.2, mix(R0 * .66, .85, f) * (1 - st.sq * .3)); };
      const S = [C.hero.a, C.pal.a].map((a, i) => ({ a, i, px: (i ? 1 : -1) * PX, base: i ? C.pal : P, mode: 'ground', t0: 0, h: 0, lv: 0, n: 0, d: 0, amp: 0, wob: -9, trick: 0, done: false }));
      const dent = (x, z) => { let y = 0; for (const s of S) { const q = (x - s.px) ** 2 + z * z; y += s.d * exp(-q / 1.7); const w = now - s.wob; if (w < 1.6) y -= s.amp * .16 * sin(Math.sqrt(q) * 3.2 - w * 15) * exp(-w * 3) * cl(w * 8); } return y; };
      let now = C.now; const surf = (x, z) => { const r = hyp(x, z), f = cl(r / F.R, 0, .999) ** (1 / F.q); return F.H * (1 - f * f) ** (F.p / 2) - dent(x, z) * st.on; };
      const soft = (rows, color) => { const g = new T.BufferGeometry(), v = new Float32Array((rows + 1) * N * 3), I = []; for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N; I.push(a, a + N, b, b, a + N, b + N); } const k = [], c = new T.Color(); for (let j = 0; j <= rows; j++) for (let i = 0; i < N; i++) { color(c, j / rows); k.push(c.r, c.g, c.b); } g.setAttribute('position', new T.BufferAttribute(v, 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(v.length), 3)); g.setAttribute('color', new T.Float32BufferAttribute(k, 3)); g.setIndex(I); const o = new T.Mesh(g, C.mat()); o.frustumCulled = false; m.clean(() => g.dispose()); return { o, g, v }; };
      const c1 = new T.Color('#ffe08a'), c2 = new T.Color('#fff4cf'), cream = soft(ROW + 4, (c, u) => c.copy(c2).lerp(c1, u)), sauce = soft(6, c => c.set(CHOCO));
      const ball = new T.Group(); ball.add(cream.o, sauce.o); ball.rotation.order = 'YXZ'; ball.visible = false; C.scene.add(ball); const shade = C.shadow(ball, .001); m.clean(() => { C.scene.remove(ball); C.unshadow(ball); });
      const draw = () => {
        form(st.on * Math.max(0, S[0].d + S[1].d)); let k = 0; const v = cream.v, w = sauce.v;
        for (let j = 0; j <= ROW + 4; j++) for (let i = 0; i < N; i++) {
          const a = i / N * 2 * PI, e = cos(a * 8) * .5 + cos(a * 2 + 1) * .5; let r, y;
          if (j <= ROW) { const f = j / ROW * 1.5; r = F.R * sin(f) ** F.q + .001; y = F.H * cos(f) ** F.p - dent(sin(a) * r, cos(a) * r) * st.on; } else { const q = j - ROW; r = F.R * (q === 1 ? 1.11 + e * .06 : q === 2 ? 1.13 + e * .08 : q === 3 ? .72 : .001); y = -F.low * (q === 1 ? .55 + e * .07 : q === 2 ? .84 + e * .14 : 1); }
          v[k++] = sin(a) * r; v[k++] = y; v[k++] = cos(a) * r;
        }
        k = 0; for (let j = 0; j <= 6; j++) for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, f = Math.min(1, j / 5) * DRIP[i >> 1] * (i % 2 ? .97 : 1), r = F.R * sin(f) ** F.q * (j === 6 ? .97 : 1.025) + .001; w[k++] = sin(a) * r; w[k++] = F.H * cos(f) ** F.p - dent(sin(a) * r, cos(a) * r) * st.on + (j === 6 ? -.08 : .07); w[k++] = cos(a) * r; }
        for (const s of [cream, sauce]) { s.g.attributes.position.needsUpdate = true; s.g.computeVertexNormals(); }
      };
      // quả anh đào và hai chiếc bánh quế đi theo viên kem
      const top = m.prop(cherry(.52 * K), 0, 0, 0, { shadow: false }), roll = m.prop(p => { p.cyl(0, 0, 0, .24, 2.64, '#d9924a', { seg: 9 }); for (let i = 0; i < 4; i++) p.cyl(0, .88 + i * .44, 0, .265, .13, CHOCO, { seg: 7, open: 1 }); }, 0, 0, 0, { shadow: false }), waf = m.prop(p => { p.box(0, 0, 0, 1.1, 1.67, .14, WAFER); for (let i = 0; i < 3; i++) p.box(0, .6 + i * .4, 0, 1.12, .07, .18, WAFER2); }, 0, 0, 0, { shadow: false });
      for (const o of [top, roll, waf]) { C.scene.remove(o.g); ball.add(o.g); } const ch = { y: 0, v: 0, r: 0 };

      // ---- cốm màu: bay ra từ bóng kẹo, rơi xuống dính trên kem, nảy theo mỗi lần nhún
      const NS = 96, bits = many(p => p.box(0, -.075, 0, .4, .15, .15, '#ffffff', { flat: 1 }), NS), list = []; let turn = 0;
      const drop = (x, y, z, col) => { const o = list[turn] || (list[turn] = {}), a = rnd(0, 6.28), r = Math.sqrt(Math.random()) * 2.75; Object.assign(o, { x: sin(a) * r, z: cos(a) * r, fx: x, fy: y, fz: z, t: now, fly: rnd(.7, 1.15), y: 0, v: 0, r: rnd(0, 6), s: rnd(3, 9) }); bits.col(turn, col); turn = (turn + 1) % NS; };
      const NB = 28, blob = many(p => p.ball(0, 0, 0, .3, '#ffffff', { seg: 7 }), NB), bl = []; let bt = 0;
      const splash = (n, x, z, v) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rnd(0, .5), r = v * rnd(.5, 1); bl[bt] = { x: x + sin(a) * 2.4, z: z + cos(a) * 2.4, vx: sin(a) * r, vz: cos(a) * r, vy: rnd(4, 7.5), t: now, k: rnd(.5, 1.1) }; blob.col(bt, i % 3 ? '#ffeeb0' : CHOCO); bt = (bt + 1) % NB; } };

      const seat = new T.Vector3(), up = new T.Vector3(), rest = () => { form(0); return surf(PX, 0); }, go = (s, mode, t) => { s.mode = mode; s.t0 = t; }, HT = [.8, 1.9, 3.1, 4.3], dur = h => 2 * Math.sqrt(2 * h / GV);
      let where = 'top', fl = 0, push = 0, idle = 0, lead = 0, over = false, Y0 = 0, pops = 0; const balls = [], btn = { take: () => 0 };
      const launch = (s, t) => { s.wob = t; s.amp = .35 + s.h * .05; for (const o of list) if (o && now - o.t > o.fly) { const q = (o.x - s.px) ** 2 + o.z ** 2; o.v = Math.max(o.v, (2.2 + s.h * .7) * exp(-q / 6) * rnd(.7, 1.2) + .8); } ch.v = Math.max(ch.v, 3 + s.h * .9); for (let i = 0; i < 2; i++) drop(s.px, 1, .4, COL[(turn + i) % 6]); };
      tick(t => {
        now = t; const dt = Math.min(.05, t - (st.last || t)); st.last = t;
        // cây kem lắc, và chỗ ngồi của viên kem trên đỉnh cây
        const hw = t - st.hit, sq = hw < 2 ? .16 * exp(-hw * 3.2) * sin(hw * 15) : 0; sg.scale.set(1 + sq * .4, 1 - sq, 1 + sq * .4); sg.rotation.z = st.tilt; up.set(0, VY, 0).multiply(sg.scale).applyQuaternion(sg.quaternion); seat.set(B.x + sg.position.x, B.g.position.y + sg.position.y, B.z + sg.position.z).add(up); const ang = ((sg.rotation.y + PI) % (2 * PI)) - PI;
        // hai bé: tính độ lún trước, đặt vị trí sau khi có mặt kem
        for (const s of S) {
          let e = t - s.t0; const T0 = dur(s.h);
          if (s.mode === 'on' && e >= .7) { go(s, 'dip', t); e = 0; noise(.18, 420, .3); }
          if (s.mode === 'air' && e >= T0) { go(s, 'dip', t - (e - T0)); e -= T0; note(150, .22, 'sine', .25, 340); }
          if (s.mode === 'dip' && e >= .27) {
            if (over && s.lv === 3 && s.n > 1) { launch(s, t); go(s, 'off', t); G.sfx('pop'); }
            else {
              if (!s.i) { if (push || ++idle > 1) { lead = Math.min(3, lead + 1); push = 0; idle = 0; } s.lv = lead; } else s.lv = Math.min(lead, s.lv + 1);
              s.n = s.lv === 3 ? s.n + 1 : 0; s.h = HT[s.lv]; s.trick = s.lv < 2 ? 0 : 1 + Math.floor(Math.random() * 2); launch(s, t); go(s, 'air', t); if (S.every(q => q.lv === 3 && q.n > 1)) over = true;
            }
            e = 0;
          }
          s.e = e; const w = t - s.wob; s.d = s.mode === 'dip' ? sin(cl(e / .27) * PI) * (.4 + s.h * .09) : -s.amp * exp(-w * 4.5) * sin(w * 19);
        }
        if (where === 'top') { st.pos.copy(seat); st.ry = ang; st.rz = st.tilt; }
        else if (where === 'fall') { const u = fl; st.pos.set(mix(seat.x, AX, ss(u)), mix(seat.y, .14 + .85, u * u) + 2.4 * 4 * u * (1 - u) * (1 - u), mix(seat.z, AZ, Math.sin(u * PI / 2) ** 1.3)); st.ry = mix(ang, 0, ss(u)); st.rx = 2 * PI * ss((u - .18) / .74); st.rz = st.tilt * (1 - u); }
        else if (where === 'yard') { form(0); st.pos.set(AX, .14 + F.low, AZ); st.ry = st.rx = st.rz = 0; }
        else { const u = fl; st.pos.set(mix(AX, seat.x, ss(u)), mix(.14 + .85, seat.y, 1 - (1 - u) ** 2) + 3.4 * 4 * u * u * (1 - u), mix(AZ, seat.z, ss(u))); st.ry = mix(0, ang, ss(u)); st.rx = -2 * PI * ss(u); st.rz = 0; }
        ball.position.copy(st.pos); ball.rotation.set(st.rx, st.ry, st.rz || 0); shade.r = mix(1.3, 4.3, cl(st.fm)); if (ball.visible) draw(); ball.updateMatrixWorld();
        // anh đào nảy, bánh quế cắm phía sau
        const f = st.fm, z1 = -.25 * f; ch.v -= 16 * dt; ch.y += ch.v * dt; if (ch.y <= 0) { ch.y = 0; ch.v = ch.v < -3 ? -ch.v * .42 : 0; } ch.r += (ch.y > .1 ? ch.v * dt * .8 : -ch.r * Math.min(1, dt * 6)); const cy = surf(0, z1);
        top.g.position.set(0, cy + mix(2.3 * K - R0, .4, f) + ch.y, z1); top.g.rotation.set(ch.r, 0, 0);
        roll.g.position.set(mix(-1.1, -1.2, f), mix(.4, surf(-1.2, -1.9) - .45, f), mix(-.44, -1.9, f)); roll.g.rotation.set(-.1 * f, 0, .42); waf.g.position.set(mix(1.01, 1.25, f), mix(.57, surf(1.25, -1.9) - .4, f), mix(-.4, -1.9, f)); waf.g.rotation.set(-.12 * f, 0, -.4);
        // bóng kẹo lơ lửng
        for (const o of balls) { const e = t - o.t; o.p.g.position.y = o.y + sin(t * 2 + o.k * 2 + o.i) * .1; o.p.g.rotation.y = sin(t * 1.3 + o.k) * .5; o.p.g.scale.setScalar(Math.max(.001, o.hit ? (t - o.hit < .12 ? 1 + (t - o.hit) * 5 : 0) : cl(e * 2.4) * (1 + sin(cl(e * 2.4) * PI) * .3))); }
        // vị trí hai bé
        for (const s of S) {
          const r = s.a.root, b = s.base, e = s.e, X = AX + s.px, face = -.36 + s.px * -.12; if (s.mode === 'ground') continue; r.rotation.order = 'YXZ';
          if (s.mode === 'on') { const u = cl(e / .7); r.position.set(mix(b.x, X, u), mix(.14, Y0, u) + sin(u * PI) * 2.1, mix(b.z, AZ, u)); r.rotation.set(0, mix(b.yaw, face, ss(u)), 0); }
          else if (s.mode === 'dip') { r.position.set(X, st.pos.y + surf(s.px, 0), AZ); r.rotation.set(0, face, 0); }
          else if (s.mode === 'air') {
            const u = cl(e / dur(s.h)), y = s.h * 4 * u * (1 - u), v = ss((u - .14) / .72) * 2 * PI; r.position.set(X, Y0 + y, AZ); if (s.trick === 1) spin(r, face, s.i ? -v : v); else r.rotation.set(0, face + (s.trick === 2 ? v * 2 : 0), 0);
            for (const o of balls) if (!o.hit && o.i === s.i && u < .6 && y > o.need) { o.hit = t; noise(.12, 1800, .35); note(SCALE[pops++ % 10], .4, 'triangle', .22); for (let i = 0; i < 9; i++) drop(s.px, o.y - st.pos.y, 0, i % 3 ? o.c : COL[(i + o.k) % 6]); }
          } else if (s.mode === 'off') { const u = cl(e / 1.1); r.position.set(mix(X, b.x, u), mix(Y0, .14, u) + sin(u * PI) * 2.7, mix(AZ, b.z, u)); spin(r, 0, 2 * PI * ss((u - .1) / .78)); if (u >= 1) { s.mode = 'ground'; r.rotation.set(0, 0, 0); r.position.set(b.x, .14, b.z); s.done = true; b.yaw = 0; G.sfx('pop'); } }
        }
        // cốm và giọt kem
        const cs = cos(st.ry), sn = sin(st.ry), k = F.R / 3.45; for (let i = 0; i < list.length; i++) {
          const o = list[i], u = cl((t - o.t) / o.fly), x = o.x * k, z = o.z * k; let y = surf(x, z) + .06, lx = x, lz = z, rx = 0;
          if (u < 1) { lx = mix(o.fx, x, u); lz = mix(o.fz, z, u); y = mix(o.fy, y, u) + 1.7 * 4 * u * (1 - u); rx = (1 - u) * o.s * 2; } else { o.v -= 15 * dt; o.y += o.v * dt; if (o.y < 0) { o.y = 0; o.v = 0; } y += o.y; rx = o.y * 2; }
          up.set(lx, y, lz).applyMatrix4(ball.matrixWorld); bits.put(i, up.x, up.y, up.z, st.sprk * cl(u * 6), rx, o.r + st.ry, rx * .5);
        } bits.done();
        for (let i = 0; i < bl.length; i++) { const o = bl[i], e = t - o.t, y = 1 + o.vy * e - 8 * e * e; blob.put(i, o.x + o.vx * e, Math.max(.2, y), o.z + o.vz * e, y > .2 ? o.k : o.k * cl(1 - (e - o.vy / 7) * 3)); } blob.done();
      });

      // ---- viên kem lắc rồi rơi
      geo.setIndex(bare.cut); ball.visible = true; note(700, .7, 'sine', .1, 420); await m.tween(1300, u => { st.tilt = sin(u * 17) * .055 * Math.min(1, u * 1.6); });
      say(L[0]); G.sfx('pop'); where = 'fall'; note(1100, 1.25, 'sine', .14, 200); const t0 = C.now; m.tween(500, u => { st.tilt *= 1 - u; }).catch(() => { });
      await m.tween(1450, () => { fl = cl((C.now - t0) / 1.42); }); where = 'yard'; const cam = { x: AX, z: AZ, y: 3.6, yaw: -.36, dist: 16.5, pitch: .2 }; m.shot(cam); splash(18, AX, AZ, 4.5); noise(.45, 320, .6); note(110, .4, 'sine', .35, 60); ch.v = 9;
      P.yaw = PI / 2; C.pal.yaw = -PI / 2; const t1 = C.now; await m.tween(1100, () => { const e = C.now - t1; st.fm = 1 - exp(-e * 5.5) * cos(e * 13); }); st.fm = 1; st.on = 1; Y0 = 0; now = C.now; for (const s of S) s.d = 0; Y0 = rest() + F.low + .14;

      // ---- nhún: hai bé so le, càng bấm càng cao; bay tới đâu nổ bóng kẹo tới đó
      const SHAPE = [c => p => { p.ball(0, 0, 0, .56, c, { seg: 14 }); p.ball(-.2, .24, .4, .13, '#ffffff', { seg: 6 }); }, c => p => { p.cyl(0, 0, -.14, .36, .28, c, { rx: PI / 2, seg: 5 }); for (let k = 0; k < 5; k++) { const a = PI / 2 + k * 1.2566; p.cone(cos(a) * .24, sin(a) * .24, 0, .27, .55, c, { rz: a - PI / 2, seg: 6 }); } }, c => p => { for (const s of [-1, 1]) p.ball(s * .24, .14, 0, .36, c, { seg: 12, sz: .7 }); p.cone(0, .06, 0, .54, .72, c, { seg: 14, rx: PI, sz: .7 }); p.ball(-.3, .3, .22, .09, '#ffffff', { seg: 5 }); }, c => p => { p.ring(0, 0, 0, .4, .2, c, { seg: 16 }); for (let k = 0; k < 6; k++) p.ball(cos(k * 1.05) * .4, sin(k * 1.05) * .4, .19, .06, '#ffffff', { seg: 5 }); }];
      const hue = G.shuffle(COL), shp = Math.floor(Math.random() * 4); for (const s of S) for (let k = 0; k < 3; k++) { const y = Y0 + 2.75 + [1.4, 2.6, 3.8][k], c = hue[(k * 2 + s.i) % 6]; balls.push({ i: s.i, k, y, need: [1.25, 2.45, 3.6][k], c, t: C.now + .1 + k * .13, hit: 0, p: m.prop(SHAPE[(shp + k) % 4](c), AX + s.px, y, AZ, { shadow: false }) }); }
      Object.assign(btn, button('⬆️')); P.anim = C.pal.anim = 'hold'; Object.assign(cam, { y: 4.9, dist: 15.6, pitch: .12 }); go(S[0], 'on', C.now); say(L[1]); await wait(620); go(S[1], 'on', C.now);
      while (!S.every(s => s.done)) { if (btn.take()) push = 1; await wait(50); } btn.off(); P.anim = 'idle'; C.pal.anim = null;

      // ---- viên kem nén xuống rồi bật về đỉnh cây
      m.shot(far); note(200, .6, 'sine', .2, 120); await m.tween(650, u => { st.sq = u * .75; }); G.sfx('star'); note(260, 1.3, 'sine', .16, 1200); splash(8, AX, AZ, 3); where = 'home'; const t2 = C.now; ch.v = 6;
      await m.tween(1450, () => { const u = cl((C.now - t2) / 1.42); fl = u; st.sq = .75 * (1 - ss(u * 6)) - .2 * sin(cl(u * 3) * PI); st.fm = 1 - ss(u * 2.2); }); where = 'top'; st.fm = 0; st.sq = 0; st.on = 0; st.hit = C.now; noise(.25, 500, .4); note(392, .5, 'triangle', .25); ch.v = 5;
      G.sfx('win'); say(L[2]); P.anim = C.pal.anim = 'cheer'; await wait(1700); await m.tween(350, u => { st.sprk = 1 - u; }); P.anim = 'idle'; C.pal.anim = null; await wait(200);
    },
  });

  // ==================== 2. Tháp kem ====================
  const V2 = ['Đỡ kem nào!', 'Tháp kem cao quá!', 'Măm măm, ngon quá!'], E2 = [EN('Catch the ice cream!'), EN('Wow! So tall!'), EN('Yum, yum, yum!')];
  const FLAVOR = [['#ff8fb0', '#ffc4d6'], ['#8a5233', '#a86b45'], ['#ffe08a', '#fff4cf'], ['#63d3b2', '#b4f2dc'], ['#b9a2f2', '#ddd0ff'], ['#7ec8ff', '#c9e9ff'], ['#ffab5e', '#ffd2a3'], ['#a5dd6b', '#d4f2ac']];
  let sg = null; const scoopGeo = () => sg || (sg = (T => { const n = 21, P = [], I = [], at = (j, a) => { if (j < 6) { const f = j / 5 * 1.68; return [sin(f) + .001, cos(f)]; } const w = cos(a * 7) * .5 + cos(a * 2 + 1) * .5; return j === 6 ? [1.12 + w * .07, -.36 - w * .05] : j === 7 ? [1.13 + w * .09, -.56 - w * .1] : j === 8 ? [.6, -.62] : [.001, -.6]; }; for (let j = 0; j < 10; j++) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, [r, y] = at(j, a); P.push(sin(a) * r, y, cos(a) * r); } for (let j = 0; j < 9; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, a + n, b, b, a + n, b + n); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; })(window.THREE));
  const SR = .62, STEP = .74, CONE = 1.15;
  const TOPS = [cherry(.36), p => { p.ball(0, .28, 0, .4, '#4a63a0', { seg: 10, sy: 1.25 }); p.ball(0, .22, .14, .31, '#ffffff', { seg: 9, sy: 1.2 }); for (const s of [-1, 1]) { p.ball(s * .13, .5, .33, .06, INK, { seg: 6 }); p.ball(s * .42, .3, .03, .12, '#4a63a0', { seg: 6, sy: 2, rz: s * .9 }); p.ball(s * .16, -.18, .2, .13, '#ffab2e', { seg: 6, sy: .5 }); } p.cone(0, .4, .36, .08, .2, '#ffab2e', { seg: 6, rx: PI / 2 }); },
    p => { p.cyl(0, .3, -.1, .28, .2, '#ffd23f', { rx: PI / 2, seg: 5 }); for (let k = 0; k < 5; k++) { const a = PI / 2 + k * 1.2566; p.cone(cos(a) * .18, .3 + sin(a) * .18, 0, .21, .45, '#ffd23f', { rz: a - PI / 2, seg: 6 }); } for (const s of [-1, 1]) p.ball(s * .1, .34, .12, .05, INK, { seg: 5 }); },
    p => { p.cyl(0, .3, -.07, .46, .14, '#ff9f43', { rx: PI / 2, seg: 16 }); p.cyl(0, .3, -.08, .38, .165, '#ffd9a0', { rx: PI / 2, seg: 16 }); for (let k = 0; k < 6; k++) p.box(cos(k * 1.047) * .19, .3 + sin(k * 1.047) * .19, .085, .3, .035, .03, '#ff9f43', { rz: k * 1.047 }); }];

  C.toy({
    id: 'icecream2', block: 'icecream', at: [9.2, -2.2], icon: '🍦', name: 'Tháp kem cao ngất', r: 3, lines: () => [...V2, ...E2],
    async run(m) {
      const B = C.blocks.icecream, P = C.player, L = bean() ? E2 : V2, { wait, say, tick, stand, button, many } = kit(m), X = B.x + 8.6, Z = B.z - 1.3, gun = B.parts.find(a => a.x > 9 && a.y > 4), GX = B.x + 11.5, GY = 8, GZ = B.z - 6.2;
      m.freeze(true); C.noCar = true; if (gun) m.clean(() => { gun.g.scale.x = gun.g.scale.z = 1; gun.g.position.y = gun.y; });
      const cam = { x: X + .3, z: Z, y: 2.9, yaw: -.12, dist: 12, pitch: .16 }; m.shot(cam); await stand(X - 2, Z, X + 2, Z, 0);
      const cone = p => { p.cyl(0, CONE, 0, .5, CONE, WAFER, { seg: 14, rx: PI, r2: .03 }); p.cyl(0, CONE - .24, 0, .5, .26, WAFER2, { seg: 14, r2: .56 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; p.box(sin(a) * .3, .5, cos(a) * .3, .05, .55, .05, WAFER2, { ry: a, rz: .35 }); } };
      const K2 = [C.hero.a, C.pal.a].map((a, i) => ({ a, i, s: i ? 1 : -1, b: i ? C.pal : P, th: 0, w: 0, sq: 0, sv: 0, low: 0, size: .001, items: [], arm: i ? a.rig.armL : a.rig.armR, len: 0, hand: new window.THREE.Vector3(), cone: m.prop(cone, 0, 0, 0, { shadow: false }) }));
      for (const k of K2) { k.a.root.updateMatrixWorld(true); const v = k.arm.getWorldPosition(new window.THREE.Vector3()), b = new window.THREE.Box3().setFromObject(k.arm); k.len = v.distanceTo(b.getCenter(k.hand)) * 1.75 / k.arm.getWorldScale(new window.THREE.Vector3()).y; }   // độ dài cánh tay, để cây kem nằm đúng bàn tay
      const crumbs = many(p => p.ball(0, 0, 0, .13, '#ffffff', { seg: 5 }), 40), cr = []; let ci = 0, now = C.now, kick = -9, last = C.now;
      const puff = (x, y, z, c, n = 5) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28); cr[ci] = { x, y, z, vx: sin(a) * rnd(1, 2.4), vz: cos(a) * rnd(.6, 1.6), vy: rnd(1.5, 4), t: now, k: rnd(.6, 1.3) }; crumbs.col(ci, c); ci = (ci + 1) % 40; } };
      const slot = (k, j, out) => { const g = k.cone.g.position, lean = k.th * (.1 + j * .16) * (j + 1), y = CONE + (j ? .3 + SR * .3 : 0) + (j ? (j - 1) * STEP : 0); out.x = g.x + lean; out.y = g.y + y * (1 - k.sq * .16) - Math.abs(lean) * .12; out.z = g.z; return out; }, o1 = {};
      tick(t => {
        const dt = Math.min(.05, t - last); last = now = t; if (gun) { const e = t - kick, s = e < 1 ? .3 * exp(-e * 5) * cos(e * 16) : 0; gun.g.scale.x = gun.g.scale.z = 1 + s; gun.g.position.y = gun.y + (e < .3 ? sin(e / .3 * PI) * .35 : 0); }
        for (const k of K2) {
          const n = k.items.filter(o => o.on).length, r = k.a.root, rig = k.a.rig; k.w += (-(30 - n * 2.4) * k.th - 1.5 * k.w) * dt; k.th += k.w * dt; k.sv += (-220 * k.sq - 11 * k.sv) * dt; k.sq += k.sv * dt;
          const step = k.th * .55, sway = (1 - k.low) * n; r.position.x = k.b.x + step * (1 - k.low); r.rotation.set(0, 0, -k.th * .12 * (1 - k.low)); if (sway && Math.abs(k.w) > .5) r.position.y += Math.abs(sin(t * 11)) * .1;
          if (k.low > 0) { const u = k.low; const o = k.i ? rig.armR : rig.armL; k.arm.rotation.set(mix(-2.7, -.85, u), 0, k.s * mix(.1, 1.2, u)); o.rotation.set(mix(-2.7, -.2, u), 0, -k.s * .2); k.a.root.updateMatrixWorld(true); k.arm.localToWorld(k.hand.set(0, -k.len, 0)); }
          const g = k.cone.g, h = (k.a.height || 2.2) * 1.01; if (k.low > 0) g.position.set(mix(r.position.x, k.hand.x + k.s * .22, k.low), mix(r.position.y + h, k.hand.y - .42, k.low), mix(r.position.z, k.hand.z + .12, k.low)); else g.position.set(r.position.x, r.position.y + h, r.position.z); g.rotation.z = -k.th * .3; g.scale.setScalar(Math.max(.001, k.size));
          k.items.forEach((o, j) => {
            const q = o.p.g; slot(k, j + 1, o1);
            if (o.eat) { const u = cl((t - o.eat) / .34), my = r.position.y + (k.a.height || 2.2) * .56; q.position.set(mix(o1.x, r.position.x, u), mix(o1.y, my, u) + sin(u * PI) * .5, mix(o1.z, r.position.z + .6, u)); q.scale.setScalar(Math.max(.001, (o.top ? 1 : SR) * (1 - u * u))); if (u >= 1 && !o.gone) { o.gone = 1; q.visible = false; puff(r.position.x, my, r.position.z + .7, o.c, 4); } return; }
            if (o.on) { q.position.set(o1.x, o1.y - (o.top ? .02 : 0), o1.z); q.rotation.z = -k.th * (.25 + j * .1); const e = t - o.on, s = e < .8 ? .28 * exp(-e * 6) * cos(e * 18) : 0; q.scale.set((o.top ? 1 : SR) * (1 + s * .6), (o.top ? 1 : SR) * (1 - s), (o.top ? 1 : SR) * (1 + s * .6)); return; }
            const u = cl((t - o.t) / .8); q.position.set(mix(GX, o1.x, u), mix(GY, o1.y, u) + sin(u * PI) * 2.3, mix(GZ, o1.z, u)); q.rotation.set((1 - u) * 6.28, 0, 0); q.scale.setScalar((o.top ? 1 : SR) * mix(.35, 1, cl(u * 2)));
            if (u >= 1) { o.on = t; k.sv += 5; k.w += o.kick; note(SCALE[(j * 2 + k.i) % 10], .35, 'triangle', .22); noise(.1, 700, .25); puff(o1.x, o1.y, o1.z + .3, o.c, 5); }
          });
        }
        for (let i = 0; i < cr.length; i++) { const o = cr[i], e = t - o.t; crumbs.put(i, o.x + o.vx * e, Math.max(.2, o.y + o.vy * e - 6 * e * e), o.z + o.vz * e, o.k * cl(1.25 - e)); } crumbs.done();
      });
      G.sfx('pop'); P.anim = C.pal.anim = 'hold'; await m.tween(400, u => { for (const k of K2) k.size = u * (1 + sin(u * PI) * .25); }); say(L[0]);

      // ---- mỗi lần bấm, xe kem bắn một viên; lần lượt hai bé đỡ
      const btn = button('🍦'), bag = K2.map(() => G.shuffle(FLAVOR)), shoot = (k, f, top) => { const c = top ? '#ffffff' : f[0], o = { top, c, t: C.now, on: 0, eat: 0, kick: (Math.random() < .5 ? -1 : 1) * rnd(.7, 1.1), p: m.prop(top ? f : p => { p.raw(scoopGeo(), 0, 0, 0, 1, 1, 1, f[0], { top: f[1], flat: 1 }); }, GX, GY, GZ, { shadow: false }) }; o.p.g.scale.setScalar(.001); k.items.push(o); kick = C.now; note(240, .3, 'sine', .25, 760); return o; };
      const high = n => { cam.y = 2.9 + n * .36; cam.dist = 12 + n * .62; };
      for (let n = 0; n < 8; n++) { await btn.press(); const k = K2[n % 2]; high((n >> 1) + 1); shoot(k, bag[k.i][n >> 1]); await wait(420); }
      const tops = G.shuffle(TOPS); await btn.press(); shoot(K2[0], tops[0], 1); await wait(260); shoot(K2[1], tops[1], 1); btn.off(); await wait(1000);
      G.sfx('star'); say(L[1]); for (const k of K2) k.w += k.s * 1.6; await wait(2300);
      // ---- hạ xuống ăn từ trên xuống
      cam.y = 2.5; cam.dist = 10.5; await m.tween(650, u => { for (const k of K2) { k.low = u; k.th *= 1 - u * .2; } }); say(L[2]);
      for (let j = 4; j >= 0; j--) { K2.forEach(k => { if (k.items[j]) k.items[j].eat = C.now + k.i * .12; }); note(SCALE[8 - j], .2, 'square', .08); await wait(430); }
      noise(.3, 2600, .3); K2.forEach(k => puff(k.cone.g.position.x, k.cone.g.position.y + .7, k.cone.g.position.z, WAFER, 8)); await m.tween(300, u => { for (const k of K2) k.size = Math.max(.001, 1 - u); }); for (const k of K2) { k.low = 0; k.th = k.w = 0; }
      G.sfx('win'); P.anim = C.pal.anim = 'cheer'; await wait(1500); P.anim = 'idle'; C.pal.anim = null;
    },
  });
})();

