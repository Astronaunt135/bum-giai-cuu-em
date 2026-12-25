// ===== Trò trong phố ở Nhà Ga: (1) lên tàu hơi nước nhỏ đi vòng quanh sân, kéo còi, qua hầm, qua cầu vồng, đón bạn thú; (2) đàn còi hơi: dậm bễ ra nhạc, bay lên trong bong bóng =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const RED = '#ee4b40', NAVY = '#34406b', GOLD = '#ffcf3f', CREAM = '#fff6e2', TEAL = '#2fa39f', CORAL = '#ff8f70', WOOD = '#b9774a', STEEL = '#aebbd0', INK = '#2b2140', BOW = ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea', '#ff7ab8'];
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };                // nghỉ theo đồng hồ của phố
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const face = (p, x, y, z, r, color, n = 14) => p.cyl(x, y, z, r, .03, color, { rx: PI / 2, seg: n, flat: 1 });
  const heartGeo = T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.5, -.5, -1, -.1, -1, .38); s.bezierCurveTo(-1, .85, -.25, 1.05, 0, .5); s.bezierCurveTo(.25, 1.05, 1, .85, 1, .38); s.bezierCurveTo(1, -.1, .5, -.5, 0, -.95); return new T.ExtrudeGeometry(s, { depth: .4, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -.2); };
  const starGeo = T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .48 : 1; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } return new T.ExtrudeGeometry(s, { depth: .36, bevelEnabled: false }).translate(0, 0, -.18); };
  const shape = (f, c) => p => { const g = f(p.T); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); g.dispose(); };
  const cloud = p => { p.ball(0, 0, 0, .8, '#ffffff', { seg: 7 }); p.ball(.55, .1, .1, .5, '#f3f0fa', { seg: 6 }); p.ball(-.5, .15, 0, .55, '#ffffff', { seg: 6 }); };
  // khói, tim, sao: một đàn vật dùng lại nhiều lần
  const puffer = (m, kinds, each) => {
    const L = {}; for (const k in kinds) L[k] = Array.from({ length: each[k] }, (_, i) => { const r = m.prop(kinds[k](i), 0, 0, 0, { shadow: false }); r.g.visible = false; r.life = 0; return r; }); const all = Object.values(L).flat(), at = {};
    loop(m, t => { for (const r of all) { const u = r.life ? (t - r.t) / r.life : -1; r.g.visible = u > 0 && u < 1; if (!r.g.visible) continue; const e = 1 - (1 - u) * (1 - u); r.g.position.set(r.x + r.vx * e + sin(t * 2 + r.w) * .25 * u, r.y + r.vy * e - r.fall * u * u, r.z + r.vz * e); r.g.rotation.set(0, sin(t * 2 + r.w) * .4, sin(t * 1.7 + r.w) * .25); r.g.scale.setScalar(Math.max(.01, r.s * Math.min(1, u * 6) * (.7 + u * .6) * Math.min(1, (1 - u) * 4))); } });
    return (k, x, y, z, o = {}) => { at[k] = ((at[k] || 0) + 1) % L[k].length; Object.assign(L[k][at[k]], { t: C.now + (o.wait || 0), life: rnd(1.6, 2.2), x, y, z, vx: rnd(-.8, .8), vy: rnd(2, 3), vz: rnd(-.5, .5), s: .5, w: rnd(0, 6), fall: 0 }, o); };
  };
  // trả hai bé về dáng thường khi xong hoặc khi thoát giữa chừng
  const kids = m => {
    const r = [C.hero.a, C.pal.a], P = C.player; m.clean(() => {
      P.anim = 'idle'; C.pal.anim = null; C.pal.v = 0; r.forEach(a => { a.root.rotation.set(0, 0, 0); a.root.rotation.order = 'XYZ'; a.root.scale.set(1, 1, 1); });
      const B = C.blocks.train, z0 = B.z + .15; for (const [o, rr] of [[P, .75], [C.pal, .6]]) { if (Math.abs(o.x - B.x) < 11 && o.z < z0) o.z = z0; const q = { x: o.x, z: o.z }; C.pushOut(q, rr); o.x = q.x; o.z = q.z; }   // đừng để bé kẹt giữa tàu nhỏ và tàu lớn
    }); return r;
  };

  // =====================================================================================================
  // TRÒ 1: TÀU NHỎ. Đường ray là vòng chữ nhật bo góc quanh sân, tính theo quãng đường s, đi theo chiều kim đồng hồ
  const HX = 9.6, N = -1.5, SO = 12.9, R = 4.6, ARC = PI / 2 * R, SX = 2 * (HX - R), SZ = SO - N - 2 * R, LEN = 2 * SX + 2 * SZ + 4 * ARC, HILL0 = SX + ARC + SZ + ARC;
  const humpY = s => { const u = (s - HILL0 + .8) / (SX + 1.6); return u > 0 && u < 1 ? sin(u * PI) ** 2 * 1.5 : 0; };
  const track = s => {                                                 // -> x, z trong khu, yaw (hướng đầu tàu), y, độ dốc
    s = ((s % LEN) + LEN) % LEN; const s0 = s, y = humpY(s0), dip = (humpY(s0 + .3) - humpY(s0 - .3)) / .6; let x, z, yaw; const arc = (cx, cz, a0) => { const a = a0 + s / R; x = cx + sin(a) * R; z = cz - cos(a) * R; yaw = PI / 2 - a; };
    if (s < SX) { x = s - SX / 2; z = N; yaw = PI / 2; } else if ((s -= SX) < ARC) arc(HX - R, N + R, 0);
    else if ((s -= ARC) < SZ) { x = HX; z = N + R + s; yaw = 0; } else if ((s -= SZ) < ARC) arc(HX - R, SO - R, PI / 2);
    else if ((s -= ARC) < SX) { x = SX / 2 - s; z = SO; yaw = -PI / 2; } else if ((s -= SX) < ARC) arc(R - HX, SO - R, PI);
    else if ((s -= ARC) < SZ) { x = -HX; z = SO - R - s; yaw = -PI; } else { s -= SZ; arc(R - HX, N + R, 1.5 * PI); }
    return { x, z, yaw, y, pitch: -Math.atan(dip) };
  };
  const HOME = 7.6, GAP = [0, 2.8, 5.35], S = { on: 0, s: HOME, toot: -9, v: 0 };       // chỗ đậu của đầu tàu, khoảng cách từng toa tới đầu tàu
  const rail = (p, a, b, oy = 0) => {                                   // ray và tà vẹt từ quãng a tới b
    const n = Math.max(1, Math.round((b - a) / 1.02)), d = (b - a) / n;
    for (let i = 0; i < n; i++) { const q = track(a + (i + .5) * d); p.at(q.x, .02 + q.y, q.z + oy, q.yaw, k => { k.box(0, 0, 0, 1.7, .1, .42, i % 2 ? '#a56a42' : WOOD, { rx: q.pitch }); for (const s of [-1, 1]) k.box(s * .55, .09, 0, .12, .1, d * 1.09 / cos(q.pitch), STEEL, { rx: q.pitch }); }); }
  };
  let dia = null; const wheels = (p, r, z, x, col) => p.part(0, .2 + r, z, q => { dia = dia || new q.T.CircleGeometry(1, 9); for (const s of [-1, 1]) { q.cyl(s * x + .07, 0, 0, r, .14, NAVY, { rz: PI / 2, seg: 9, open: 1 }); q.raw(dia, s * (x + .07), 0, 0, r, r, 1, NAVY, { ry: s * PI / 2, flat: 1 }); if (col) q.box(s * (x + .075), -r * .8, 0, .06, r * 1.6, .14, col); } });
  const loco = p => {
    wheels(p, .46, -.75, .66, GOLD); wheels(p, .46, .3, .66, GOLD); wheels(p, .3, 1.2, .62);
    p.box(0, .56, 0, 1.15, .22, 3, NAVY); p.cyl(0, 1.24, -.15, .56, 1.5, RED, { rx: PI / 2, seg: 14, flat: 1, open: 1 }); p.cyl(0, 1.24, 1.05, .61, .42, NAVY, { rx: PI / 2, seg: 14, flat: 1 }); face(p, 0, 1.24, 1.47, .5, GOLD, 10); face(p, 0, 1.24, 1.5, .4, CREAM, 10);
    p.sign(0, .93, 1.55, '⭐', { w: .62, h: .62, bg: 'none', board: false }); for (const z of [.25, .72]) p.cyl(0, 1.24, z, .59, .1, GOLD, { rx: PI / 2, seg: 14, flat: 1, open: 1 });
    p.cyl(0, 1.7, 1.15, .19, .6, NAVY, { seg: 9 }); p.cyl(0, 2.22, 1.15, .22, .38, RED, { seg: 11, r2: .4 }); p.cyl(0, 2.58, 1.15, .43, .1, GOLD, { seg: 11 }); p.ball(0, 1.86, .5, .24, GOLD, { seg: 7 });
    for (let i = -1; i <= 1; i++) p.box(i * .42, .3, 1.7 - Math.abs(i) * .12, .2, .42, .1, i % 2 ? CREAM : RED, { rx: -.5 });
    for (const s of [-1, 1]) { p.box(s * .72, .62, -.85, .12, .68, 1.35, RED); p.box(s * .72, 1.28, -.85, .18, .09, 1.42, GOLD); } p.box(0, .62, -1.55, 1.56, .95, .12, RED); p.box(0, 1.55, -1.55, 1.66, .09, .2, GOLD); p.box(0, .62, -.2, 1.5, .9, .1, NAVY); p.box(0, .74, -.95, 1.35, .22, 1.1, '#7a4b2f'); p.box(0, .5, -1.75, .2, .12, .6, STEEL);
  };
  const wagon = c => p => {
    wheels(p, .33, -.62, .64, CREAM); wheels(p, .33, .62, .64, CREAM); p.box(0, .48, 0, 1.2, .16, 2.05, NAVY); p.box(0, .62, 0, 1.4, .16, 1.9, '#7a4b2f');
    for (const s of [-1, 1]) { p.box(s * .72, .56, 0, .12, .74, 2.05, c); p.box(s * .72, 1.28, 0, .18, .09, 2.14, CREAM); p.box(0, .56, s * .97, 1.5, s < 0 ? .98 : .74, .12, c); p.box(0, s < 0 ? 1.52 : 1.28, s * .97, 1.62, .09, .2, CREAM); p.box(s * .8, .82, 0, .06, .26, .26, GOLD, { rx: PI / 4 }); } p.box(0, .5, -1.2, .2, .12, .5, STEEL);
  };
  // đồi cười có đường hầm: đầu hầm quay về nam (+z)
  const hill = p => {
    const s = new p.T.Shape(); s.moveTo(2.75, 0); s.lineTo(2.75, 2.2); s.absarc(0, 2.2, 2.75, 0, PI, false); s.lineTo(-2.75, 0); s.lineTo(-1.45, 0); s.lineTo(-1.45, 2.45); s.absarc(0, 2.45, 1.45, PI, 0, true); s.lineTo(1.45, 0); s.closePath();
    const g = new p.T.ExtrudeGeometry(s, { depth: 2.3, bevelEnabled: true, bevelThickness: .25, bevelSize: .2, bevelSegments: 2, curveSegments: 9 }).translate(0, 0, -1.15); p.raw(g, 0, 0, 0, 1, 1, 1, '#4fb851', { top: '#8fe07a' }); g.dispose();
    for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const a = i / 8 * PI; p.soft(cos(a) * 1.55, 2.33 + sin(a) * 1.55, e * 1.42, .5, .4, .26, i % 2 ? '#d9a877' : '#b98457', { b: .08, rz: a - PI / 2 }); if (i < 4) for (const k of [-1, 1]) p.soft(k * 1.55, i * .58, e * 1.42, .44, .5, .26, i % 2 ? '#d9a877' : '#b98457', { b: .08 }); }
    for (const k of [-1, 1]) { p.ball(k * 1.3, 5.35, 0, .42, '#8fe07a', { seg: 9, sy: 2.1, sz: .6, rz: -k * .28 }); p.ball(k * 1.33, 5.35, .2, .24, '#ffb3cd', { seg: 8, sy: 2.3, sz: .4, rz: -k * .28 }); p.ball(k * 1.75, 3.35, 1.4, .26, '#ff9fb2', { seg: 8, sz: .35 }); p.bush(k * 2.7, 1.1, .9); p.bush(k * 2.7, -.9, 1); }
    for (const [x, y, c] of [[-2.3, 2, 0], [2.45, 1.6, 2], [0, 4.85, 6], [-2.2, 1, 5]]) { p.ball(x, y, 1.42, .2, BOW[c], { seg: 7, sz: .5 }); p.ball(x, y, 1.54, .08, '#fff3b0', { seg: 5 }); }
  };
  const flower = c => p => { p.cyl(0, 0, 0, .07, .95, '#4aa84e', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .2, .35, 0, .2, '#6cc95a', { seg: 6, sy: .4, rz: s * .5 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(cos(a) * .27, 1.15 + sin(a) * .27, 0, .19, c, { seg: 7, sz: .6 }); } p.ball(0, 1.15, .08, .18, '#fff3b0', { seg: 7, sz: .7 }); };
  const balloons = p => [[-.5, 2.2, 0], [.45, 2.5, 4], [0, 3.1, 2]].forEach(([x, y, c]) => { p.ball(x, y, 0, .42, BOW[c], { seg: 10, sy: 1.18 }); p.cone(x, y - .6, 0, .1, .14, BOW[c], { seg: 5 }); const L = Math.hypot(x, y - .55); p.cyl(0, 0, 0, .02, L, '#fffaf0', { seg: 4, rz: -Math.atan2(x, y - .55) }); });
  const PALS = [{ kind: 'rabbit', top: '#ff9fb8' }, { kind: 'bear', top: GOLD }, { kind: 'frog', top: '#7ea6ff' }, { kind: 'duck', top: CORAL }, { kind: 'panda', top: '#6cc95a' }, { kind: 'pig', top: '#4db8f0' }]; let last = -1;
  const V1 = ['Con chạm để kéo còi nhé!', 'Lên tàu đi bạn ơi!', 'Tàu về ga rồi!'], E1 = ['Tap to toot!', 'Hop on, friend!', 'We are back!'].map(EN);

  C.toy({
    id: 'train1', block: 'train', at: [0, N], icon: '🚂', name: 'Đi tàu nhỏ', r: 3.5, lines: () => [...V1, ...E1],
    build(p) {
      for (let i = 0; i < 7; i++) { const q = track(HOME - 7.4 + (i + .5) * 9.4 / 7); p.box(q.x, .02, 0, .46, .1, 1.7, i % 2 ? '#a56a42' : WOOD); } for (const s of [-1, 1]) p.box(track(HOME - 2.7).x, .11, s * .55, 9.45, .1, .12, STEEL); p.solid(-.6, 0, 9.2, 1.36);
      [loco, wagon(CORAL), wagon(TEAL)].forEach((f, i) => { let w = null; p.part(0, 0, 0, q => { f(q); w = q.parts; }, g => {
        const q = track(S.s - GAP[i]); g.rotation.order = 'YXZ'; g.position.set(q.x, q.y + .04, q.z - N); g.rotation.set(q.pitch, q.yaw, S.on ? sin(S.s * 2.3 + i) * .012 : 0); for (const a of w) a.g.rotation.x = (S.s - HOME) / (a.y - .2);
      }); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, B = C.blocks.train, P = C.player, T = window.THREE, rest = waits(m), [a, b] = kids(m), rig = [a, b], st = { k: [0, 0], max: 0, goal: null, chug: 0, camK: 0, joy: 0 }, bac = m.npc('ntrain');
      Object.assign(S, { on: 1, s: HOME, toot: -9, v: 0 }); m.clean(() => Object.assign(S, { on: 0, s: HOME, toot: -9, v: 0 }));
      const X = x => B.x + x, Z = z => B.z + z, cam = { x: X(0), z: Z(1), y: 1.8, yaw: 0, dist: 15, pitch: .34 }; m.freeze(true); m.shot(cam);

      // ---- khói, tim, sao; đồ dọc đường
      const puff = puffer(m, { cloud: () => cloud, heart: i => shape(heartGeo, ['#ff7aa8', '#ff5d7a', '#ffb3cf'][i % 3]), star: i => shape(starGeo, BOW[(i * 2 + 1) % 7]) }, { cloud: 12, heart: 9, star: 9 });
      const road = [], SEG = 14, s1 = HOME + 2, s2 = HOME - 7.4 + LEN; for (let i = 0; i < SEG; i++) { const r = m.prop(p => {
        const u = lerp(s1, s2, i / SEG), v = lerp(s1, s2, (i + 1) / SEG), c = track((u + v) / 2); p.at(-c.x, 0, -c.z, 0, q => { rail(q, u, v); for (let s = Math.ceil(u / .5) * .5; s < v; s += .5) { const h = track(s); if (h.y > .12) q.at(h.x, 0, h.z, h.yaw, k => k.box(0, 0, 0, 1.9, h.y + .01, .52, BOW[Math.floor(s / .5) % 7])); } }); r0 = c;
      }, 0, 0, 0, { shadow: false }); r.g.position.set(X(r0.x), .14, Z(r0.z)); r.g.scale.setScalar(.001); road.push(r); }
      const hz = 5.7, mound = m.prop(hill, X(HX), 0, Z(hz), { shadow: false }), eyes = m.prop(p => { for (const s of [-1, 1]) { p.ball(s * .75, 0, 0, .3, '#ffffff', { seg: 10, sz: .5, flat: 1 }); p.ball(s * .73, 0, .1, .18, INK, { seg: 9, sz: .5 }); p.ball(s * .68, .07, .19, .06, '#ffffff', { seg: 5, flat: 1 }); } }, X(HX), 4.35, Z(hz + 1.42), { shadow: false }); let wake = .12;
      mound.g.scale.setScalar(.001); eyes.g.scale.setScalar(.001);
      let k0; do k0 = Math.floor(Math.random() * PALS.length); while (k0 === last); last = k0;
      const buddy = C.villager({ ...PALS[k0], bottom: NAVY, s: .92 }), bg = new T.Group(); bg.add(buddy.g); C.scene.add(bg); const bst = { x: X(-6.9), y: .3, z: Z(8.2), yaw: PI / 2 - 1, ride: 0, anim: 'wave', s: 1 }; m.clean(() => { C.unshadow(bg); C.scene.remove(bg); bg.traverse(o => o.geometry && o.geometry.dispose()); });
      const stop = m.prop(p => { p.soft(0, 0, 0, 2.3, .2, 2.6, '#ffe2b0', { b: .08 }); p.box(1.1, .19, 0, .16, .03, 2.4, GOLD); p.sign(.62, .24, -1.1, '🚂', { w: .8, h: .7, bg: '#fffaf0', frame: TEAL }); }, X(-6.9), 0, Z(8.2), { shadow: false }); stop.g.scale.setScalar(.001); bg.scale.setScalar(.001);
      const bal = m.prop(balloons, 0, -9, 0, { shadow: false }); bal.g.visible = false; let bk = 0;
      // hoa mọc bên đường mỗi khi còi kêu
      const beds = Array.from({ length: 16 }, (_, i) => { const r = m.prop(flower(BOW[i % 7]), 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -1; return r; }), used = []; let bi = 0;
      const bloom = (s, side) => { for (const [d, o] of [[0, side], [0, -side], [1.6, side], [1.6, -side], [-1.6, side], [-1.6, -side]]) { const q = track(s + d), x = q.x + cos(q.yaw) * o * 1.75, z = q.z - sin(q.yaw) * o * 1.75; if (z < .4 || Math.hypot(x - HX, z - hz) < 3.9 || Math.hypot(x + 6.9, z - 8.2) < 2.4 || used.some(u => Math.hypot(u.x - x, u.z - z) < 1.25) || !C.free(X(x), Z(z), .4)) continue; if (bi >= beds.length) return; used.push({ x, z }); const r = beds[bi++]; r.g.position.set(X(x), .14, Z(z)); r.g.visible = true; r.t = C.now; return; } };

      // ---- còi
      const TUNES = [[392, 494], [440, 554], [494, 587], [523, 659]]; let tn = Math.floor(Math.random() * 4), side = 1, want = 0, idle = C.now + 99;
      const funnel = (h = 2.75) => { const q = track(S.s), d = 1.15; return [X(q.x + sin(q.yaw) * d), q.y + h, Z(q.z + cos(q.yaw) * d)]; };
      const toot = () => { S.toot = C.now; idle = C.now + 3; const f = TUNES[tn++ % 4], k = tn % 2 ? 'heart' : 'star', at = funnel(); f.forEach(v => { note(v, .55, 'sawtooth', .07); note(v / 2, .6, 'triangle', .16); }); noise(.5, 900, .07); for (let i = 0; i < 3; i++) puff(k, ...at, { wait: i * .12, s: rnd(.3, .44), vy: rnd(2, 3.6), vx: rnd(-1.3, 1.3), life: rnd(2, 2.8) }); side = -side; bloom(S.s + .5, side); wake = 1; };
      const bigToot = () => { [196, 247, 294].forEach(f => { note(f, 1.3, 'sawtooth', .06); note(f / 2, 1.3, 'triangle', .16); }); noise(1.1, 420, .1); for (let i = 0; i < 6; i++) puff(i % 2 ? 'heart' : 'star', X(10.7), 8.6, Z(-4.4), { wait: i * .16, s: rnd(.9, 1.3), vx: rnd(-6, 0), vy: rnd(1, 3), vz: rnd(0, 2.5), life: rnd(2.6, 3.4) }); };   // tàu khổng lồ đáp lại

      // ---- mỗi hình: tàu chạy, hai bé và bạn thú ngồi trên tàu
      const e = new T.Euler(0, 0, 0, 'YXZ'), v = new T.Vector3(), SEAT = [[0, .52, -1.02], [0, .42, -.2], [0, .3, -.22]], prev = [new T.Vector3(), new T.Vector3()], from = [{ x: X(1.6), z: Z(.75) }, { x: X(-.2), z: Z(.75) }];
      const seat = (i, out) => { const q = track(S.s - GAP[i]); e.set(q.pitch, q.yaw, 0); v.set(...SEAT[i]).applyEuler(e); out.set(X(q.x) + v.x, .18 + q.y + v.y, Z(q.z) + v.z); return q; };
      a.root.rotation.order = b.root.rotation.order = 'YXZ'; const pos = new T.Vector3();
      let lastT = C.now; loop(m, t => {
        const dt = Math.min(.05, t - lastT); lastT = t; const left = st.goal == null ? 99 : st.goal - S.s, top = Math.min(st.max, Math.sqrt(Math.max(0, left) * 5.5) + (left > .02 ? .12 : 0));
        S.v = top > S.v ? Math.min(top, S.v + dt * 3) : top; S.s = Math.min(st.goal == null ? 1e9 : st.goal, S.s + S.v * dt);
        if (S.v > .3 && S.s > st.chug) { st.chug = S.s + 1.15; noise(.13, 260 + (Math.floor(S.s) % 2) * 90, .07); puff('cloud', ...funnel(), { s: .42, vx: rnd(-.4, .4), vy: 1.9, life: 1.5 }); }
        const down = q => q.y > .05 && q.pitch > .12;
        rig.forEach((r, i) => {
          const k = st.k[i], o = r.root; if (k <= 0) return; const q = seat(i, pos), f = from[i]; o.position.set(lerp(f.x, pos.x, k), lerp(.14, pos.y, k) + sin(k * PI) * 1.1, lerp(f.z, pos.z, k)); const g = r.rig;
          if (k < 1) { o.rotation.set(0, lerp(PI, PI / 2, k), 0); } else {
            r.pose('sit', t + i * .4); o.rotation.set(q.pitch, q.yaw, sin(S.s * 1.3 + i) * .03); const u = (t - S.toot) / .55, A = st.leave ? {} : i ? C.pal : P; A.x = pos.x; A.z = pos.z; A.yaw = q.yaw; if (i && !st.leave) C.pal.spot = { x: pos.x, z: pos.z };
            if (down(q) || st.joy) { g.armL.rotation.set(0, 0, 2.6 + sin(t * 13) * .15); g.armR.rotation.set(0, 0, -2.6 - sin(t * 13 + 1) * .15); }
            else if (u < 1 && u >= 0) { g.armL.rotation.set(-2.5 + sin(u * PI) * .9, 0, .15); if (i) g.armR.rotation.set(-2.5 + sin(u * PI) * .9, 0, -.15); }
          }
        });
        // bạn thú
        const hop = bst.ride; if (hop > 0) { const q = seat(2, pos); bg.rotation.order = 'YXZ'; bg.position.set(lerp(bst.x, pos.x, hop), lerp(.14 + bst.y, pos.y, hop) + sin(hop * PI) * 1.3, lerp(bst.z, pos.z, hop)); bg.rotation.set(q.pitch * hop, hop < 1 ? lerp(bst.yaw, q.yaw < -2 ? q.yaw + 2 * PI : q.yaw, hop) : q.yaw, 0); if (hop < 1 && st.off) bg.rotation.y = lerp(0, q.yaw, hop); } else { bg.position.set(bst.x, .14 + bst.y, bst.z); bg.rotation.set(0, bst.yaw, 0); }
        buddy.pose(hop >= 1 ? (S.v > .5 ? 'wave' : 'idle') : bst.anim, t); if (hop >= 1) buddy.J.legL.rotation.x = buddy.J.legR.rotation.x = -1.35;
        if (bal.g.visible) { const q = seat(2, pos); v.set(-.6, .75, -.6).applyEuler(e); bal.g.position.set(pos.x + v.x, pos.y + v.y, pos.z + v.z); bal.g.rotation.set(0, 0, sin(t * 2.2) * .1); bal.g.scale.setScalar(Math.max(.01, bk)); }
        for (const r of beds) if (r.g.visible) { const u = (t - r.t) / .5; r.g.scale.setScalar(Math.max(.01, u < 1 ? smooth(u) * (1 + sin(u * PI) * .35) : 1) * (st.gone || 1)); r.g.rotation.z = sin(t * 2 + r.t) * .08; }
        const ey = mound.g.scale.y > .5 ? 1 : .001; eyes.g.scale.set(ey, ey * Math.max(.12, wake * (sin(t * 1.3) > .985 ? .12 : 1)), ey);
        if (bac) bac.anim = S.v > 1 && Math.hypot(bac.x - pos.x, bac.z - pos.z) < 14 ? 'wave' : 'idle';
        // máy quay chạy theo giữa đoàn tàu, luôn nhìn từ phía trong sân hoặc phía nam
        if (st.cam) { st.camK = Math.min(1, st.camK + dt * .8); const q = track(S.s - 2.2 + S.v * .22), c = smooth(st.camK); cam.x = X(lerp(0, q.x, c)); cam.z = Z(lerp(1, q.z, c)); cam.y = 1.9 + q.y * .5; cam.yaw = (-q.x / HX * .62 - Math.max(0, -sin(q.yaw)) * .35) * c; cam.dist = lerp(15, 13, c); cam.pitch = lerp(.34, .37, c); }
      });

      // ---- lên tàu; đường ray chạy ra nối thành vòng
      C.pal.spot = { ...from[1] }; await m.walk(from[0].x, from[0].z); P.yaw = PI; P.v = 0; const said = m.say(L[0]); said.catch(() => {});
      const board = async (i, d) => { await rest(d); G.sfx('pop'); (i ? C.pal : P).anim = 'cheer'; await m.tween(620, u => { st.k[i] = u; }); st.k[i] = 1; };
      const lay = (async () => { for (let i = 0; i < SEG; i++) { const r = road[i]; m.tween(420, u => { r.g.scale.setScalar(Math.max(.001, u * (1 + sin(u * PI) * .12))); }).then(() => r.g.scale.setScalar(1)).catch(() => {}); note(330 * 2 ** ([0, 2, 4, 7, 9][i % 5] / 12 + Math.floor(i / 5)), .16, 'triangle', .12); await rest(.13); } })();
      const rise = (async () => { await rest(.5); m.tween(700, u => { mound.g.scale.setScalar(Math.max(.001, u * (1 + sin(u * PI) * .15))); }).catch(() => {}); await rest(.6); C.shadow(bg, .8); await m.tween(500, u => { stop.g.scale.setScalar(Math.max(.001, u)); bg.scale.setScalar(Math.max(.001, u * (1 + sin(u * PI) * .3))); }); })();
      cam.dist = 25; cam.pitch = .55; cam.z = Z(4.5); await Promise.all([board(0, .1), board(1, .35), lay, rise]); P.anim = 'sit'; C.pal.anim = 'sit';
      taps(m, () => { want = 1; }); toot(); await rest(.5); st.cam = 1; st.max = 5; idle = C.now + 3.4;
      const until = async f => { while (!f()) { if ((want || C.now > idle) && C.now - S.toot > .45) { toot(); } want = 0; await m.nap(30); } };

      // ---- vòng một: hầm, cầu vồng, đón bạn ở trạm
      const WEST = HILL0 + SX + ARC, halt = WEST + (SO - R - 7.9) + GAP[2]; st.goal = halt; await until(() => S.s > halt - .05); S.v = 0; bst.anim = 'cheer';
      m.say(L[1]).catch(() => {}); idle = C.now + 9; await rest(.75); G.sfx('pop'); await m.tween(700, u => { bst.ride = u; }); bst.ride = 1; G.sfx('star'); bal.g.visible = true; m.tween(600, u => { bk = u * (1 + sin(u * PI) * .3); }).catch(() => {}); await rest(.45);
      // ---- vòng hai nhanh hơn, tàu khổng lồ trong ga đáp lời
      toot(); st.goal = null; st.max = 6.3; await until(() => S.s > LEN + 1.5); bigToot(); await until(() => S.s > LEN + HILL0 + 2); G.sfx('win'); st.goal = HOME + 2 * LEN; await until(() => S.s > st.goal - .05);
      S.v = 0; idle = C.now + 99; bigToot(); st.joy = 1; m.say(L[2]).catch(() => {}); await rest(.9); st.joy = 0;

      // ---- xuống tàu, cùng mừng, đường ray thu lại
      st.cam = 0; st.off = st.leave = 1; Object.assign(cam, { x: X(-.6), z: Z(1), y: 2, yaw: 0, dist: 14, pitch: .3 }); from[0] = { x: X(1.6), z: Z(1.1) }; from[1] = { x: X(-.5), z: Z(1.1) }; Object.assign(bst, { x: X(-2.8), z: Z(1.1), y: 0, yaw: 0, anim: 'cheer' }); m.tween(400, u => { bk = 1 - u; }).then(() => { bal.g.visible = false; }).catch(() => {});
      const down = i => m.tween(560, u => { if (i < 2) st.k[i] = 1 - u; else bst.ride = 1 - u; }); G.sfx('pop'); rig.forEach((r, i) => { const A = i ? C.pal : P; A.x = from[i].x; A.z = from[i].z; A.yaw = 0; A.anim = 'cheer'; }); C.pal.spot = { ...from[1] };
      await Promise.all([down(0), down(1), down(2)]); st.k = [0, 0]; bst.ride = 0; a.root.rotation.set(0, 0, 0); b.root.rotation.set(0, 0, 0); G.sfx('star'); for (let i = 0; i < 8; i++) puff(i % 2 ? 'heart' : 'star', X(-.6 + rnd(-3, 3)), 1, Z(0), { wait: i * .08, vy: rnd(3, 4.5), s: rnd(.3, .5) });
      await rest(1.2); C.unshadow(bg); await m.tween(900, u => { const k = Math.max(.001, 1 - u); [...road, mound, stop].forEach(r => r.g.scale.setScalar(k)); eyes.g.visible = false; st.gone = k; bg.scale.setScalar(k); });
    },
  });
  let r0 = null;

  // =====================================================================================================
  // TRÒ 2: ĐÀN CÒI HƠI. Hai bé dậm hai cái bễ, ống còi phun khói ra nhạc, cuối cùng thổi hai bong bóng khổng lồ đưa hai bé bay lên
  const PIPE = [[-1.15, 3.1, 0], [-.58, 3.7, 1], [0, 4.3, 2], [.58, 3.7, 3], [1.15, 3.1, 4]], K = { hit: [-9, -9, -9, -9, -9], sq: [0, 0], play: 0 }, PADX = 1.25, PADZ = 1.15;
  const V2 = ['Con chạm để dậm ra nhạc nhé!', 'Bong bóng bay lên nào!'], E2 = ['Tap to make music!', 'Up, up, up!'].map(EN);
  C.toy({
    id: 'train2', block: 'train', at: [-13.8, 8.7], icon: '🎶', name: 'Đàn còi hơi', r: 3.5, lines: () => [...V2, ...E2],
    build(p) {
      p.solid(0, -.55, 3.3, 1.1); p.soft(0, 0, -.55, 3.3, 1.35, 1.1, RED, { b: .12 }); p.box(0, 1.3, -.55, 3.5, .14, 1.25, GOLD); p.box(0, 0, -.55, 3.45, .2, 1.2, NAVY); for (const s of [-1, 1]) p.ball(s * 1.6, 1.55, -.2, .16, GOLD, { seg: 7 });
      face(p, -1.05, .82, .02, .32, GOLD, 12); face(p, -1.05, .82, .05, .25, '#ffffff', 12); p.box(-1.05, .8, .08, .05, .2, .02, RED, { rz: -.6 }); p.box(.35, .55, .02, 1.7, .5, .06, CREAM); for (let i = 0; i < 5; i++) p.box(-.33 + i * .34, .6, .06, .26, .38, .05, BOW[i]);
      for (const s of [-1, 1]) { p.disc(s * PADX, PADZ, .78, '#e2bb82', .05, { seg: 14 }); p.part(s * PADX, .05, PADZ, q => { q.cyl(0, 0, 0, .62, .2, NAVY, { seg: 12 }); q.cyl(0, .2, 0, .5, .16, CORAL, { seg: 12, r2: .62, open: 1 }); q.cyl(0, .36, 0, .66, .14, GOLD, { seg: 14 }); q.disc(0, 0, .42, s < 0 ? '#ff7ab8' : '#4db8f0', .515, { seg: 12 }); }, g => { g.scale.y = 1 - K.sq[s < 0 ? 0 : 1] * .6; }); }
      p.part(0, 1.42, -.55, q => PIPE.forEach(([x, h, c]) => { q.cyl(x, 0, 0, .2, h - 1.5, BOW[c], { seg: 9 }); q.cyl(x, h - 1.62, 0, .27, .12, GOLD, { seg: 9 }); q.cyl(x, h - 1.5, 0, .2, .3, CREAM, { seg: 9, r2: .27 }); }), (g, t) => {   // ống nào kêu thì vươn lên
        const at = g.children[0].geometry.attributes.position; if (!g._b) g._b = at.array.slice(); let ch = false; const u = PIPE.map((_, i) => { const w = (t - K.hit[i]) / .45, r = w > 0 && w < 1 ? sin(w * PI) * .35 : 0; if (r !== (g['_' + i] || 0)) { ch = true; g['_' + i] = r; } return r; });
        if (ch) { for (let i = 0; i < at.count; i++) { const x = g._b[i * 3], k = clamp(Math.round(x / .58) + 2, 0, 4); at.setY(i, g._b[i * 3 + 1] * (1 + u[k])); } at.needsUpdate = true; }
      });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, P = C.player, T = window.THREE, rest = waits(m), rig = kids(m), st = { k: [0, 0], h: [0, 0], fly: 0, z: 0, joy: 0 }, sq = K.sq = [0, 0]; K.hit.fill(-9); m.clean(() => { K.sq = [0, 0]; K.hit.fill(-9); });
      const cam = { x: y.x + .4, z: y.z + .5, y: 2.6, yaw: .5, dist: 12, pitch: .2 }; m.freeze(true); m.shot(cam);
      const puff = puffer(m, { cloud: () => cloud, star: i => shape(starGeo, BOW[i % 7]), heart: i => shape(heartGeo, BOW[(i * 3) % 7]) }, { cloud: 8, star: 10, heart: 10 }), PX = [y.x - PADX, y.x + PADX], pz = y.z + PADZ;
      // bong bóng trong suốt, vật liệu riêng
      const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n; varying vec3 e; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec3 n; varying vec3 e; void main(){ float k = 1. - abs(dot(normalize(n), normalize(e))); vec3 c = .72 + .28 * cos(6.283 * (n.y * .55 + n.x * .35 + vec3(0., .33, .67))); gl_FragColor = vec4(mix(c, vec3(1.), .25), .06 + .85 * pow(k, 2.2)); }' }); m.clean(() => mat.dispose());
      const bub = ['#aee6ff', '#ffc4e4'].map((c, i) => { const r = m.prop(p => p.ball(0, 0, 0, 1.75, c, { seg: 24, flat: 1 }), 0, 0, 0, { shadow: false }); r.g.children[0].material = mat; r.g.visible = false; r.k = 0; r.shine = m.prop(p => { p.ball(-.75, .95, 1.1, .2, '#ffffff', { seg: 8, sy: 1.5, sz: .4, rz: -.6, flat: 1 }); p.ball(-1.05, .45, 1.15, .1, '#ffffff', { seg: 6, flat: 1 }); }, 0, 0, 0, { shadow: false }); r.shine.g.visible = false; return r; });
      loop(m, t => {
        rig.forEach((r, i) => {
          const k = st.k[i]; if (k <= 0) return; const o = r.root, top = .19 + .5 * (1 - K.sq[i] * .6), f = st.fly, sway = f * sin(t * 1.1 + i * 2), x = PX[i] + (i ? 1 : -.4) * f * 1.35 + sway * .45, h = top + st.h[i] + f * (3.3 + i * .5 + sin(t * 1.7 + i) * .25), z = pz + f * 1.2;
          o.position.set(lerp(o.position.x, x, k), lerp(o.position.y, h, k) + sin(k * PI) * .6, lerp(o.position.z, z, k)); o.rotation.y = lerp(o.rotation.y, 0, k); o.rotation.z = sway * .14; const g = r.rig;
          if (f > .1) { r.pose('idle', t); o.rotation.y = 0; g.armL.rotation.set(0, 0, 1.5 + sin(t * 5 + i) * .4); g.armR.rotation.set(0, 0, -1.5 - sin(t * 5 + i) * .4); g.legL.rotation.x = sin(t * 3 + i) * .35; g.legR.rotation.x = -sin(t * 3 + i) * .35; }
          else if (st.h[i] > .15) { g.armL.rotation.set(0, 0, 2.3); g.armR.rotation.set(0, 0, -2.3); }
          const q = bub[i]; q.g.visible = q.shine.g.visible = q.k > .01; if (q.g.visible) { const w = 1 + sin(t * 4 + i) * .025; for (const e of [q, q.shine]) { e.g.position.set(o.position.x, o.position.y + 1.12, o.position.z); e.g.scale.set(q.k * w * .9, q.k / w * .9, q.k * w * .9); } }
        });
      });
      const pipe = (i, o = {}) => { const [x, h, c] = PIPE[i]; K.hit[i] = C.now; puff(o.k || 'star', y.x + x, h + .5, y.z - .55, { vy: rnd(2, 3.2), s: rnd(.32, .46), vz: rnd(0, 1), ...o }); puff('cloud', y.x + x, h + .4, y.z - .55, { s: .26, life: .9 }); };
      C.pal.spot = { x: PX[1], z: pz + 1.3 }; await m.walk(PX[0], pz + 1.3); P.yaw = 0; const said = m.say(L[0]); said.catch(() => {});
      G.sfx('pop'); await m.tween(520, u => { st.k = [u, u]; }); st.k = [1, 1]; P.x = PX[0]; C.pal.x = PX[1]; P.z = C.pal.z = pz; C.pal.spot = { x: PX[1], z: pz }; P.yaw = C.pal.yaw = 0;
      let want = 0; taps(m, () => { want = Math.min(2, want + 1); });
      // điệu nhạc tự đặt trên thang năm âm, mỗi lần một điệu
      const F = [392, 440, 523, 587, 659], tune = [[0, 2, 4, 2, 3, 1, 2, 0, 1, 3, 4, 2], [4, 3, 2, 3, 4, 4, 1, 2, 3, 1, 0, 2], [2, 2, 3, 4, 3, 2, 1, 0, 1, 2, 4, 2]][Math.floor(Math.random() * 3)];
      const stomp = async (i, w, d = 1) => { m.tween(380 * d, u => { st.h[w] = sin(u * PI) * 1.05; }).then(() => { st.h[w] = 0; m.tween(260, u => { sq[w] = sin(u * PI); }).catch(() => {}); }).catch(() => {}); await rest(.36 * d); note(F[i], .6, 'triangle', .3); note(F[i] * 2, .4, 'sine', .1); note(F[i] / 2, .5, 'sawtooth', .04); noise(.22, 1800, .06); pipe(i, { k: w ? 'heart' : 'star' }); };
      for (let n = 0; n < tune.length; n++) { const e = C.now + (n ? .75 : 1.3); while (!want && C.now < e) await m.nap(20); want = Math.max(0, want - 1); await stomp(tune[n], n % 2); await rest(.12); }
      await rest(.35);
      // tất cả ống cùng kêu, thổi hai bong bóng ôm lấy hai bé
      for (let i = 0; i < 5; i++) { pipe(i, { k: i % 2 ? 'heart' : 'star', s: .6 }); note(F[i], .8, 'triangle', .22); await rest(.09); }
      m.say(L[1]).catch(() => {}); noise(.9, 700, .1); await m.tween(800, u => { bub.forEach(q => { q.k = u * (1 + sin(u * PI) * .12); }); }); Object.assign(cam, { x: y.x + .9, y: 4.6, z: y.z + 1, dist: 15, pitch: .13 });
      note(262, 1.6, 'sine', .2, 784); await m.tween(1900, u => { st.fly = u; }); want = 0; const e2 = C.now + 4.2; let nx = C.now + .4, j = 0;
      while (C.now < e2) { if (want || C.now > nx) { want = 0; nx = C.now + .8; const i = [0, 2, 4, 3, 1][j++ % 5]; note(F[i], .7, 'sine', .22); pipe(i, { k: j % 2 ? 'heart' : 'star', vy: rnd(4, 6), life: 2.4, s: .5 }); } await m.nap(20); }
      Object.assign(cam, { x: y.x + .4, y: 2.6, z: y.z + .5, dist: 12, pitch: .2 }); note(784, 1.6, 'sine', .16, 262); await m.tween(1800, u => { st.fly = 1 - u; }); st.fly = 0;
      G.sfx('pop'); bub.forEach((q, i) => { q.k = 0; for (let n = 0; n < 4; n++) puff(n % 2 ? 'star' : 'heart', PX[i], 1.8, pz + .4, { vx: cos(n * PI / 2 + .7) * 2, vy: sin(n * PI / 2 + .7) * 1.6, vz: .6, s: .32, life: 1 }); }); sq.fill(0);
      G.sfx('win'); P.anim = C.pal.anim = 'cheer'; await rest(1.3); P.anim = 'idle'; C.pal.anim = null;
      // nhảy xuống đất, đứng trước đàn
      rig.forEach(r => { r.root.rotation.z = 0; }); P.z = C.pal.z = pz + 1.4; C.pal.spot = { x: PX[1], z: pz + 1.4 }; await m.tween(420, u => { st.k = [1 - u, 1 - u]; }); await rest(.2);
    },
  });
})();


// ===== Trò ngoài trời ở Núi Tuyết =====
// (1) cáp treo chim cánh cụt lên đỉnh rồi biến thành xe trượt, lao xuống dốc, đâm vào đống tuyết thành người tuyết
// (2) cù mũi bác gấu ngủ bằng lông vũ: hắt xì một cái bay lên bụng gấu nhún như nệm, rồi trượt xuống
// (3) lăn cầu tuyết to dần, bị cuốn dính vào, vỡ ra thành người tuyết khổng lồ biết nhảy, rồi thành cả đàn người tuyết tí hon
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot;
  const rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, sm = u => (u = max(0, min(1, u))) * u * (3 - 2 * u);
  const INK = '#2b2140', W1 = '#ffffff', RED = '#ef5548', YEL = '#ffc93d', SKY = '#5fb8f3', ICE = '#a5d8f8', WOOD = '#b9774a', WOOD2 = '#8d5836', MINT = '#5fd0b5', PINK = '#ff9ec4', LILAC = '#b48cff', ORG = '#ff9f43';
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a), chon = a => a[Math.floor(Math.random() * a.length)];
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const curve = (P, u) => { const n = P.length - 1, f = min(.99999, max(0, u)) * n, i = f | 0, t = f - i, g = k => P[max(0, min(n, k))]; return P[0].map((_, j) => cr(g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j], t)); };
  const R = () => C.noi('tuyet');

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  const go = (m, s, f) => { const t0 = C.now; return m.tween(s * 1000, () => f(min(1, (C.now - t0) / s))); };          // chạy đều, không nhanh dần chậm dần
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  // hai bé; dat(): đặt bé vào chỗ bất kỳ sau khi khung đặt xong
  const kids = m => { const r = [C.hero.a, C.pal.a], cu = r.map(a => a.root.rotation.order); r.forEach(a => { a.root.rotation.order = 'YXZ'; }); m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; C.pal.spot = null; r.forEach((a, i) => { a.root.rotation.order = cu[i]; a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(1); a.root.visible = true; }); }); return r; };
  const dat = (a, x, y, z, yaw, rx = 0, rz = 0) => { a.root.position.set(x, y, z); a.root.rotation.set(rx, yaw, rz); };
  const cho = (x, z, x2, z2) => { const P = C.player; P.x = x; P.z = z; C.pal.x = x2; C.pal.z = z2; C.pal.spot = { x: x2, z: z2 }; };
  // hạt tuyết bay, dùng lại; b(x, y, z, số hạt, sức bắn, o)
  const hat = (m, n, mau = [W1, '#e3f1ff', W1, '#cfe8ff']) => {
    const L = Array.from({ length: n }, (_, i) => { const r = m.prop(p => { p.ball(0, 0, 0, .3, mau[i % mau.length], { seg: 5, flat: 1 }); }, 0, -20, 0, { shadow: false }); r.g.visible = false; r.t = -99; r.life = 1; return r; }); let i = 0;
    loop(m, t => { for (const r of L) { const u = (t - r.t) / r.life; if (u < 0 || u >= 1) { r.g.visible = false; continue; } const s = t - r.t; r.g.visible = true; r.g.position.set(r.x + r.vx * s, max(.2, r.y + r.vy * s - r.gr * s * s), r.z + r.vz * s); r.g.rotation.set(s * 5, s * 3, 0); r.g.scale.setScalar(max(.01, r.s * (1 - u * u))); } });
    return (x, y, z, k = 6, v = 4, o = {}) => { for (let j = 0; j < k; j++) { const r = L[i++ % n], a = rnd(0, 2 * PI), w = rnd(.3, 1) * v; Object.assign(r, { t: C.now, life: rnd(.5, 1.1) * (o.life || 1), x: x + rnd(-.3, .3), y, z: z + rnd(-.3, .3), vx: cos(a) * w + (o.vx || 0), vy: rnd(.5, 1.1) * (o.vy || v), vz: sin(a) * w + (o.vz || 0), gr: o.gr == null ? 6 : o.gr, s: rnd(.6, 1.4) * (o.s || 1) }); } };
  };
  // người tuyết: mặt hướng +z, chân ở gốc
  const MU = [q => { q.cyl(0, 0, 0, .62, .1, INK, { seg: 12 }); q.cyl(0, .08, 0, .4, .62, INK, { seg: 12, r2: .44 }); q.cyl(0, .12, 0, .43, .14, RED, { seg: 12, open: 1 }); }, q => { q.cyl(0, 0, 0, .5, .2, W1, { seg: 12 }); q.cone(0, .18, 0, .46, .8, MINT, { seg: 10 }); q.ball(0, 1, 0, .17, W1, { seg: 7 }); }, q => { q.cyl(0, 0, 0, .42, .5, '#9fb0c4', { seg: 12, r2: .55 }); q.cyl(0, .47, 0, .6, .08, '#7d8da3', { seg: 12 }); for (const s of [-1, 1]) q.box(s * .62, .3, 0, .18, .08, .2, '#7d8da3'); }, q => { q.cyl(0, 0, 0, .82, .07, YEL, { seg: 14 }); q.cone(0, .05, 0, .5, .5, '#ffdc7a', { seg: 12 }); q.cyl(0, .06, 0, .5, .1, RED, { seg: 12, open: 1, r2: .42 }); }];
  const mat = (q, r, cuoi = 1) => { for (const s of [-1, 1]) { q.ball(s * r * .36, r * .22, r * .88, r * .13, INK, { seg: 7 }); q.ball(s * r * .33, r * .27, r * .99, r * .045, W1, { seg: 5, flat: 1 }); q.ball(s * r * .6, -r * .08, r * .76, r * .14, PINK, { seg: 6, sz: .4, flat: 1 }); } q.cone(0, r * .02, r * .9, r * .13, r * .75, ORG, { seg: 7, rx: PI / 2 }); if (cuoi) for (let i = 0; i < 5; i++) { const a = PI + (i + .5) * PI / 5; q.ball(cos(a) * r * .34, -r * .22 + sin(a) * r * .2, r * .92, r * .055, INK, { seg: 5 }); } };
  const tuyetCon = (mu, khan) => p => { p.ball(0, .48, 0, .55, W1, { seg: 10, sy: .92 }); p.ball(0, 1.18, 0, .4, W1, { seg: 10 }); p.at(0, 1.18, 0, 0, () => mat(p, .4)); p.cyl(0, .82, 0, .36, .16, khan, { seg: 10 }); p.box(.18, .5, .42, .15, .38, .08, khan, { rx: -.2 }); p.at(0, 1.5, 0, 0, () => mu(p), .62); for (const s of [-1, 1]) p.box(s * .72, .72, 0, .5, .07, .07, WOOD2, { rz: s * .5 }); };
  const canhCut = khan => p => { p.ball(0, .62, 0, .52, '#2f3a56', { seg: 10, sy: 1.15 }); p.ball(0, .56, .14, .43, W1, { seg: 9, sy: 1.1 }); p.ball(0, 1.32, 0, .4, '#2f3a56', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .16, 1.32, .24, .2, W1, { seg: 7, sz: .7 }); p.ball(s * .15, 1.37, .38, .065, INK, { seg: 6 }); p.ball(s * .22, .06, .2, .2, ORG, { seg: 6, sy: .4, sz: 1.3 }); p.ball(s * .55, .86, 0, .32, '#2f3a56', { seg: 7, sx: .35, rz: s * .9 }); } p.cone(0, 1.26, .34, .1, .28, ORG, { seg: 6, rx: PI / 2 }); p.cyl(0, .98, 0, .42, .16, khan, { seg: 10 }); };

  // =====================================================================================================
  // TRÒ 1: cáp treo chim cánh cụt
  const LEN = [[22, 6.6, -25.4], [36, 25.4, -57]];                                                                       // dây cáp riêng của trò
  const RUN = [[52, -56, 27.5], [50, -50, 23.5], [56, -44, 18.5], [51, -38, 13], [55, -32, 7.5], [52, -26, 2.4], [51, -20.5, 0], [51.2, -15.6, 0]], T1 = [23.4, -17];
  const DO0 = { x: T1[0], y: 0, z: T1[1] - 3.3, yaw: 0, rx: 0, rz: 0 }, A = { on: 0, roof: 1, tay: 1, ...DO0 }, HANG = 3.75;
  const V1 = ['Mình lên đỉnh núi nào!', 'Con chạm để trượt nhanh hơn nhé!', 'Tới nơi rồi! Vui quá!'], E1 = ['Up the mountain we go!', 'Tap to go faster!', 'Whee! We made it!'].map(EN);
  C.toy({
    id: 'tuyet1', block: 'tuyet', at: T1, icon: '🚡', name: 'Cáp treo trượt tuyết', r: 3.6, lines: () => [...V1, ...E1],
    build(p) {
      const [a, b] = LEN.map(([x, y, z]) => [x - T1[0], y, z - T1[1]]);
      // hai cột và dây cáp
      const cot = (x, y0, y1, z) => { p.cyl(x, y0, z - .7, .22, y1 - y0 + .5, '#5c6a86', { seg: 7 }); p.box(x, y1 + .18, z - .3, .3, .3, 1.2, RED); p.ball(x, y1 + .75, z - .7, .3, YEL, { seg: 5 }); }; cot(a[0], 0, a[1], a[2]); p.post(a[0], a[2] - .7, .4); cot(b[0], 10, b[1], b[2]);
      const L = hyp(b[0] - a[0], b[1] - a[1], b[2] - a[2]), g = new p.T.CylinderGeometry(.055, .055, L, 4, 1, true), q = new p.T.Quaternion().setFromUnitVectors(new p.T.Vector3(0, 1, 0), new p.T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()); g.applyQuaternion(q); p.raw(g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 1, 1, 1, INK, { flat: 1 }); g.dispose();
      // bục lên cáp
      p.box(0, 0, -3.3, 3.6, .16, 3.4, WOOD); for (let i = 0; i < 4; i++) p.box(-1.35 + i * .9, .16, -3.3, .8, .06, 3.2, i % 2 ? '#d29a63' : '#e0ab72', { flat: 1 }); p.solid(0, -3.4, 3, 3);
      // xe: đầu chim cánh cụt, lòng xe, hai ván trượt
      p.part(0, .22, -3.3, q => {
        q.soft(0, .3, -.1, 2.5, .34, 2.5, '#33415f', { b: .12 }); for (const s of [-1, 1]) { q.box(s * 1.16, .5, -.15, .2, .78, 2.3, '#33415f', { top: SKY }); q.box(s * .82, 0, .1, .3, .12, 3.2, RED); q.box(s * .82, .05, 1.8, .3, .12, .5, RED, { rx: -.6 }); for (const z of [-.8, .8]) q.box(s * .82, .1, z, .12, .26, .2, '#9fb0c4'); q.ball(s * 1.32, .8, .2, .5, '#33415f', { seg: 7, sx: .3, sz: .8, rz: s * .5 }); }
        q.box(0, .5, -1.25, 2.5, 1.15, .22, '#33415f', { top: SKY }); q.ball(0, .95, 1.1, .98, '#33415f', { seg: 12, sz: .7, sy: .9 }); for (const s of [-1, 1]) { q.ball(s * .36, 1.12, 1.52, .4, W1, { seg: 9, sz: .5 }); q.ball(s * .33, 1.18, 1.74, .14, INK, { seg: 7, sz: .6 }); q.ball(s * .29, 1.23, 1.82, .05, W1, { seg: 5, flat: 1 }); q.ball(s * .72, .82, 1.5, .16, PINK, { seg: 6, sz: .5, flat: 1 }); } q.cone(0, .92, 1.6, .28, .62, ORG, { seg: 7, rx: PI / 2 }); q.soft(0, .56, -.45, 2, .2, .9, RED, { b: .08 });
      }, (g, t) => { const nhun = A.on ? 0 : sin(t * 1.8) * .03; g.rotation.order = 'YXZ'; g.position.set(A.x - T1[0], A.y + .22 + nhun, A.z - T1[1]); g.rotation.set(A.rx, A.yaw, A.rz + (A.on ? 0 : sin(t * 1.3) * .02)); });
      // mái và tay treo: tới đỉnh thì bung ra
      p.part(0, .22, -3.3, q => { for (const s of [-1, 1]) for (const z of [-1.15, .85]) q.box(s * 1.1, .9, z, .1, 1.95, .1, W1); q.cyl(0, 2.8, -.15, 1.95, .5, YEL, { seg: 4, r2: 1.1, ry: PI / 4 }); q.cyl(0, 2.74, -.15, 2, .1, RED, { seg: 4, ry: PI / 4 }); q.box(0, 3.25, -.15, .14, .62, .14, INK); q.cyl(-.12, 3.8, -.15, .22, .24, '#5c6a86', { seg: 8, rz: -PI / 2 }); }, g => { const u = A.roof; g.visible = u > .02; g.rotation.order = 'YXZ'; g.position.set(A.x - T1[0] + (1 - u) * -5, A.y + .22 + (1 - u) * 4, A.z - T1[1]); g.rotation.set(A.rx, A.yaw, A.rz + (1 - u) * 4); g.scale.setScalar(max(.01, min(1, u * 1.6))); });
    },
    async run(m) {
      const L = G.KID === 'bean' ? E1 : V1, V = R(), P = C.player, rest = waits(m), [a, b] = kids(m), T = window.THREE, e = new T.Euler(0, 0, 0, 'YXZ'), v = new T.Vector3(), st = { in: [0, 0], cam: null, boc: 0, nga: 1 }, snow = hat(m, 26);
      m.clean(() => Object.assign(A, DO0, { on: 0, roof: 1 })); m.freeze(true); const S0 = [V.x + T1[0], V.z + T1[1]];
      m.shot({ x: S0[0], z: S0[1] - 1.6, y: 2.2, yaw: .45, dist: 12, pitch: .22 });
      // ghế: hai bé ngồi cạnh nhau, đi theo xe
      loop(m, t => {
        [a, b].forEach((r, i) => { const k = st.in[i]; if (k <= 0 || st.boc) return; e.set(A.rx, A.yaw, A.rz, 'YXZ'); v.set(i ? .55 : -.55, .5, -.42).applyEuler(e); const o = r.root.position; o.set(lerp(o.x, V.x + A.x + v.x, k), lerp(o.y, .14 + A.y + .22 + v.y, k) + sin(k * PI) * 1.4, lerp(o.z, V.z + A.z + v.z, k)); r.root.rotation.set(A.rx * st.nga, k > .5 ? A.yaw : r.root.rotation.y, A.rz); });
        if (st.cam) C.shot(st.cam(t));
      });
      C.pal.spot = { x: S0[0] + .9, z: S0[1] - .2 }; await m.walk(S0[0] - .9, S0[1] - .2); P.yaw = PI; m.say(L[0]).catch(() => {}); await rest(.3); A.on = 1;
      for (const i of [0, 1]) { G.sfx('pop'); (i ? C.pal : P).anim = 'sit'; await m.tween(480, u => { st.in[i] = u; }); st.in[i] = 1; note(i ? 659 : 523, .2, 'triangle', .2); }
      // ---- lên núi: móc vào dây, chạm thì xe đu đưa và rung chuông
      let lac = 0, ch = 0; const N = [784, 988, 880, 1175, 1047, 1319]; let bam = () => { lac = min(1, lac + .45); note(N[ch++ % 6], .5, 'triangle', .2); }; taps(m, () => bam());
      const [d0, d1] = LEN; st.cam = () => ({ x: V.x + A.x + .8, z: V.z + A.z, y: A.y + 2.6, yaw: .35, dist: 13, pitch: .17 }); note(262, .7, 'sawtooth', .06, 330);
      await go(m, 6.6, u => { if (!A.on) return; const w = u < .12 ? u * u / .24 : u > .9 ? 1 - (1 - u) * (1 - u) / .2 * .5 : u - .06, k = max(0, min(1, w / .945)), lx = lerp(d0[0], d1[0], k), ly = lerp(d0[1], d1[1], k) - HANG, lz = lerp(d0[2], d1[2], k), h = sm(k * 6); lac *= .985; A.x = lerp(DO0.x, lx, h); A.y = lerp(0, ly, h); A.z = lerp(DO0.z, lz, h); A.rz = sin(C.now * 3.2) * (.05 + lac * .22); A.rx = sin(C.now * 2.1) * .04; });
      // ---- bung mái, nhảy vọt lên, xoay một vòng rồi đáp xuống đỉnh dốc
      bam = () => {}; G.sfx('star'); note(392, .7, 'triangle', .25, 1175); noise(.5, 1500, .12); P.anim = C.pal.anim = 'cheer'; const s0 = { ...A }, dich = curve(RUN, 0); m.tween(900, u => { if (A.on) A.roof = 1 - u; }).catch(() => {}); st.cam = () => ({ x: V.x + A.x + 1, z: V.z + A.z, y: A.y + 1.5, yaw: .25, dist: 14.5, pitch: .16 });
      await go(m, 1.7, u => { if (!A.on) return; A.x = lerp(s0.x, dich[0], u); A.z = lerp(s0.z, dich[1], u); A.y = lerp(s0.y, dich[2] + .42, u) + sin(u * PI) * 5; A.yaw = sm(u) * 2 * PI; A.rx = sin(u * 2 * PI) * -.25; A.rz = 0; });
      snow(V.x + dich[0], dich[2] + .9, V.z + dich[1], 9, 5); noise(.35, 500, .25); note(110, .3, 'sine', .4); m.say(L[1]).catch(() => {});
      // ---- lao xuống: chạm thì nhanh hơn và nhảy bốc lên, lách qua các bạn cánh cụt
      let u = 0, v0 = .06, day = 0, hop = 0, vh = 0, lat = 0, latv = 0, last = C.now, pun = 0; st.nga = .3; bam = () => { day = min(.1, day + .035); if (hop < .05) vh = 7; note(N[ch++ % 6] * .75, .25, 'triangle', .2); noise(.2, 2200, .08); }; let ai = C.now + 2.2;
      st.cam = () => ({ x: V.x + A.x, z: V.z + A.z + 2.5, y: A.y + 1.5, yaw: (.3 + sin(u * 7) * .25) * (1 - sm((u - .6) / .25)), dist: 11.5, pitch: .03 });
      await new Promise(res => {
        const k = t => {
          if (!A.on || u >= 1) { C.W.ticks.delete(k); return res(); } const dt = min(.05, t - last); last = t; if (t > ai) { ai = t + 2.4; bam(); }
          day *= Math.exp(-dt * .8); v0 += (.105 + day - v0) * (1 - Math.exp(-dt * 2)); u = min(1, u + v0 * dt); const c = curve(RUN, u), c2 = curve(RUN, min(1, u + .012)), c1 = curve(RUN, max(0, u - .012)), dx = c2[0] - c1[0], dz = c2[1] - c1[1], dy = c2[2] - c1[2], yaw = Math.atan2(dx, dz);
          let muon = sin(u * 15) * 1.1; for (let i = 0; i < 4; i++) { const q = (t * .055 + i / 4) % 1, ur = u * 7 / 6, d = q - ur; if (d > -.05 && d < .11) muon = sin(q * 26 + i) * 1.1 > 0 ? -1.75 : 1.75; } if (u > .86) muon = 0; const l0 = lat; lat += (muon - lat) * (1 - Math.exp(-dt * 4.5)); latv = (lat - l0) / max(dt, .001);
          vh -= 16 * dt; hop = max(0, hop + vh * dt); if (hop <= 0 && vh < -3) { snow(V.x + A.x, A.y + .4, V.z + A.z, 4, 3); noise(.15, 600, .12); } if (hop <= 0) vh = 0;
          const bed = u > .8 ? .42 * (1 - sm((u - .8) / .15)) : .42; A.x = c[0] + cos(yaw) * lat; A.z = c[1] - sin(yaw) * lat; A.y = max(0, c[2]) + bed + hop; A.yaw = yaw + latv * .06; A.rx = Math.atan2(-dy, hyp(dx, dz)) * (hop > .1 ? .6 : 1); A.rz = -latv * .05;
          if (t > pun) { pun = t + .07; snow(V.x + A.x - sin(yaw) * 1.4, A.y + .3, V.z + A.z - cos(yaw) * 1.4, 1, 2.2, { life: .8, s: .8 }); }
        }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); res(); });
      }); await m.nap(0);
      // ---- cắm vào đống tuyết: hai bé thành hai người tuyết
      const X = V.x + A.x, Z = V.z + A.z + 1.3; st.cam = null; m.shot({ x: X, z: Z - .5, y: 1.9, yaw: .12, dist: 10.5, pitch: .2 });
      const dong = m.prop(p => { p.ball(0, 0, 0, 2.3, W1, { seg: 14, sy: .62 }); p.ball(-1.7, 0, .3, 1.2, '#eaf4ff', { seg: 10, sy: .6 }); p.ball(1.6, 0, .5, 1.3, '#eaf4ff', { seg: 10, sy: .6 }); }, X, 0, Z, { shadow: false }); dong.g.scale.setScalar(.01);
      snow(X, .8, Z, 26, 7, { vy: 9 }); noise(.7, 400, .35); note(98, .5, 'sine', .45, 50); st.boc = 1; a.root.visible = b.root.visible = false; m.tween(260, k => dong.g.scale.setScalar(max(.01, k))).catch(() => {}); bam = () => { snow(X + rnd(-1, 1), 1.6, Z, 3, 3); note(N[ch++ % 6], .2, 'triangle', .18); };
      const nguoi = [-1, 1].map((s, i) => { const r = m.prop(tuyetCon(MU[i ? 1 : 0], i ? PINK : SKY), X + s * 1.05, 0, Z + .9, { shadow: false }); r.g.scale.setScalar(.01); return r; }), fan = [[-3, .3, RED], [3.1, .1, YEL], [-3.7, -1.8, MINT]].map(([x, z, c]) => m.prop(canhCut(c), X + x, 0, Z + z, { ry: x < 0 ? 1 : -1 }));
      loop(m, t => fan.forEach((f, i) => { f.g.position.y = .14 + abs(sin(t * 6 + i)) * .5; f.g.rotation.z = sin(t * 6 + i) * .12; }));
      loop(m, () => { if (st.boc === 1) a.root.visible = b.root.visible = false; });
      await rest(.45); G.sfx('pop'); await m.tween(420, k => nguoi.forEach(r => { r.g.scale.setScalar(max(.01, k * 1.35)); r.g.position.y = .14 + sin(k * PI) * 1.3; }));
      await go(m, 1.35, k => nguoi.forEach((r, i) => { r.g.rotation.y = sin(k * 13 + i * 2) * .5; r.g.rotation.z = sin(k * 40) * .1 * k; }));
      cho(X - 1.05, Z + .9, X + 1.05, Z + .9); P.yaw = C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; st.boc = 2; st.in = [0, 0]; a.root.visible = b.root.visible = true; for (const r of nguoi) { snow(r.x, 1.2, r.z, 9, 5); r.g.visible = false; } G.sfx('win'); noise(.4, 1200, .2); m.say(L[2]).catch(() => {});
      await m.tween(900, k => dong.g.scale.set(1 + k * .15, max(.01, 1 - k), 1 + k * .15)); await rest(1.6);
    },
  });

  // =====================================================================================================
  // TRÒ 2: cù mũi bác gấu
  const T2 = [50.6, 48.6], NOSE = [50.9, 3.15, 44.5], F = { on: 0, x: 0, y: 0, z: 0, rx: 0, rz: 0 };
  const V2 = ['Suỵt! Con chạm để gãi mũi bác gấu.', 'Hắt xì!', 'Bụng bác gấu êm như nệm!'], E2 = ['Shh! Tap to tickle the bear.', 'Achoo!', 'Boing! Boing! Boing!'].map(EN);
  C.toy({
    id: 'tuyet2', block: 'tuyet', at: T2, icon: '🪶', name: 'Cù mũi bác gấu', r: 3.6, lines: () => [...V2, ...E2],
    build(p) {
      // bục gỗ trước mũi gấu, chậu cắm lông vũ, bảng nhỏ
      p.soft(0, 0, -2.6, 3.5, .5, 1.5, WOOD, { b: .1, top: W1 }); p.solid(0, -2.6, 3.4, 1.4); p.box(-2.3, 0, -2.2, .7, .55, .7, MINT, { top: '#4bb79c' }); p.post(-2.3, -2.2, .5); p.cyl(2.5, 0, -1.8, .1, 1.9, WOOD2, { seg: 6 }); p.post(2.5, -1.8, .25); p.sign(2.5, 1.7, -1.72, '🪶 🐻', { w: 1.9, h: 1.05, bg: '#fff3d6', frame: RED });
      p.part(-2.3, .5, -2.2, q => { q.cyl(0, 0, 0, .055, 2.9, '#fff3d6', { seg: 6, r2: .02 }); for (let i = 0; i < 8; i++) { const w = .5 - abs(i - 3) * .06; for (const s of [-1, 1]) q.ball(s * w * .45, .95 + i * .25, 0, w * .55, i > 5 ? YEL : i % 2 ? '#ff8fbf' : PINK, { seg: 6, sz: .18, sy: .7, rz: s * .7 }); } q.ball(0, 2.95, 0, .2, YEL, { seg: 6, sz: .3, sy: 1.5 }); }, (g, t) => { if (F.on) { g.position.set(F.x - T2[0], F.y, F.z - T2[1]); g.rotation.set(F.rx, 0, F.rz); } else { g.position.set(-2.3, .5, -2.2); g.rotation.set(sin(t * 1.2) * .08, 0, sin(t * 1.7) * .1); } });
    },
    async run(m) {
      const L = G.KID === 'bean' ? E2 : V2, V = R(), P = C.player, rest = waits(m), [a, b] = kids(m), at = (x, z) => [V.x + x, V.z + z], st = { k: 0, noi: 0, hit: -9, hut: 0, cam: null }, snow = hat(m, 24);
      const manh = V.tiles.find(t => t.i === 2 && t.j === 2), bung = manh && manh.parts && manh.parts[0], cu = bung && bung.tick, B = { h: 0, nen: -9, manhn: 0 };
      if (bung) bung.tick = (g, t) => { const n = (sin(t * 1.1) * .035) * (1 - min(1, B.h * 3)) + B.h, u = (t - B.nen) / .55, d = u > 0 && u < 1 ? -sin(u * PI) * B.manhn + (u > .5 ? sin((u - .5) * 4 * PI) * B.manhn * .35 : 0) : 0, y = n + d; g.scale.set(1 - y * .3, 1 + y, 1 + y * .35); }; m.clean(() => { if (bung) { bung.tick = cu; bung.g.scale.set(1, 1, 1); } F.on = 0; });
      m.freeze(true); m.shot({ x: V.x + 50.8, z: V.z + 45.6, y: 2.7, yaw: -.8, dist: 10.5, pitch: .13 });
      const mui = m.prop(p => { p.ball(0, 0, 0, .56, INK, { seg: 12, sy: .8 }); p.ball(-.16, .18, .4, .11, W1, { seg: 6, flat: 1 }); }, V.x + NOSE[0], NOSE[1] - .14, V.z + NOSE[2] - .06, { shadow: false }), HX = [50.1, 51.9], HZ = 46.05, HY = .64;
      const mt = [[49.57, 3.9, 43.45, -.3], [52.45, 3.9, 43.75, .05]].map(([x, y, z, r]) => { const q = m.prop(p => { p.ball(0, 0, 0, .74, '#fff1d6', { seg: 12, sz: .5 }); p.ball(0, 0, .13, .62, W1, { seg: 12, sz: .5, flat: 1 }); p.ball(0, 0, .34, .36, INK, { seg: 10, sz: .5 }); p.ball(.12, .14, .5, .12, W1, { seg: 6, flat: 1 }); }, V.x + x, y - .14, V.z + z, { ry: r, shadow: false }); q.g.scale.setScalar(.01); q.g.visible = false; return q; });
      const mo = (i, k) => { mt[i].g.visible = k > .02; mt[i].g.scale.set(1, max(.01, k), 1); };
      // hai bé: st.noi 0 đứng đất, 1 trên bục, 2 tự do (đặt theo pos)
      const pos = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]];
      loop(m, t => {
        [a, b].forEach((r, i) => { const o = r.root.position; if (st.noi === 1) { const k = st.k; dat(r, lerp(o.x, V.x + HX[i], k), lerp(.14, HY, k) + sin(k * PI) * .8, lerp(o.z, V.z + HZ - st.hut * .5, k), lerp(r.root.rotation.y, PI, k), st.hut * .22); if (!i && k > .5) { r.rig.armR.rotation.set(-1.9, 0, 0); r.rig.armL.rotation.set(-1.7, 0, 0); } } else if (st.noi === 2) { const q = pos[i]; dat(r, V.x + q[0], .14 + q[1], V.z + q[2], q[3], q[4]); } });
        if (F.on === 1) { const gx = HX[0] + .25, gy = 2.05, gz = HZ - .75, u = (t - st.hit) / .7, w = u > 0 && u < 1 ? sin(u * 6 * PI) * (1 - u) : 0, dx = NOSE[0] - .1 + w * .3 - gx, dy = NOSE[1] + .2 + abs(w) * .12 - gy, dz = NOSE[2] + .4 - gz; F.x = gx; F.y = gy - .3; F.z = gz + .1; F.rx = Math.atan2(dz, hyp(dx, dy)); F.rz = -Math.atan2(dx, dy); mui.g.scale.set(1 + abs(w) * .25 + B.h * 1.2, 1 + abs(w) * .3 + B.h * 1.2, 1 + abs(w) * .2); mui.g.position.x = V.x + NOSE[0] + w * .12; }
        if (st.cam) C.shot(st.cam(t));
      });
      C.pal.spot = { x: V.x + HX[1], z: V.z + 47.6 }; await m.walk(V.x + HX[0], V.z + 47.6); P.yaw = C.pal.yaw = PI; m.say(L[0]).catch(() => {}); st.noi = 1; P.anim = 'hold'; G.sfx('pop'); await m.tween(480, u => { st.k = u; }); st.k = 1; F.on = 1; G.sfx('pop');
      // ---- ba lần cù: bác gấu hít vào mỗi lần một sâu
      let bam = 0; const DO = [523, 587, 659, 698, 784, 880]; taps(m, () => { bam++; });
      for (let n = 0; n < 3; n++) {
        const han = C.now + (n ? 1.9 : 2.6); while (!bam && C.now < han) await m.nap(30); bam = 0; st.hit = C.now; for (let i = 0; i < 4; i++) rest(i * .1).then(() => note(1200 + i * 160, .08, 'sine', .14)).catch(() => {}); C.pal.anim = 'wave'; await rest(.6);
        const h0 = B.h, h1 = [.05, .1, .19][n]; noise(.9, 400 + n * 200, .12); note(150 + n * 40, .9, 'sine', .22, 230 + n * 90); if (n === 1) m.tween(300, u => mo(1, u * .45)).catch(() => {}); await m.tween([700, 750, 1300][n], u => { B.h = lerp(h0, h1, u); st.hut = u * [.15, .3, 1][n]; }); if (n < 2) { m.tween(420, u => { B.h = h1 - u * .03; st.hut = (1 - u) * [.15, .3][n]; }).catch(() => {}); if (n === 1) m.tween(300, u => mo(1, .45 * (1 - u))).catch(() => {}); await rest(.45); }
      }
      // ---- hắt xì!
      await rest(.35); m.say(L[1]).catch(() => {}); F.on = 0; bam = 0; noise(.9, 900, .5); note(330, .6, 'sawtooth', .16, 70); note(90, .5, 'sine', .4, 40); snow(V.x + NOSE[0], 2.6, V.z + 45.4, 24, 6, { vz: 9, vy: 6, gr: 4, s: 1.5 }); m.tween(260, u => { B.h = .19 - u * .25; }).then(() => m.tween(500, u => { B.h = -.06 + u * .06; })).catch(() => {}); mui.g.scale.set(1, 1, 1);
      const vong = m.prop(p => p.ring(0, 0, 0, 1, .16, W1, { seg: 20 }), V.x + NOSE[0], 2.6, V.z + 45, { shadow: false }); m.tween(700, u => { vong.g.scale.setScalar(.5 + u * 5); vong.g.position.z = V.z + 45 + u * 6; if (u > .98) vong.g.visible = false; }).catch(() => {});
      const Y = i => 8.98 - (i ? .25 : 0), CX = [42.6, 45.6], CZ = 36.6; st.noi = 2; P.anim = C.pal.anim = 'cheer'; st.cam = () => ({ x: V.x + 46.6, z: V.z + 41, y: 7.4, yaw: .12, dist: 19, pitch: .2 });
      const nay = (i, x0, y0, z0, x1, y1, z1, h, s, lon) => go(m, s, u => { const q = pos[i]; q[0] = lerp(x0, x1, u); q[1] = lerp(y0, y1, u) + 4 * h * u * (1 - u); q[2] = lerp(z0, z1, u); q[3] = lon % 2 ? u * 2 * PI : lerp(PI, 0, min(1, u * 2)) * (lon ? 0 : 1); q[4] = lon ? sm(u) * 2 * PI * (lon % 2 ? 0 : 1) : sm(u) * -4 * PI; });
      [0, 1].forEach(i => { pos[i][0] = HX[i]; pos[i][1] = HY; pos[i][2] = HZ; pos[i][3] = PI; });
      const dap = (x, k) => { B.nen = C.now; B.manhn = .07 + k * .05; note(130 + k * 30, .35, 'sine', .4, 300 + k * 90); note(261 + k * 65, .2, 'triangle', .15, 520 + k * 60); snow(V.x + x, 9.2, V.z + CZ, 4, 3.5, { life: .9 }); };
      rest(.95).then(() => m.tween(300, u => { mo(1, u); })).catch(() => {}); nay(0, HX[0], HY, HZ, CX[0], Y(0), CZ, 7.5, 1.75, 0).then(() => dap(CX[0], 1)).catch(() => {}); await rest(.18); await nay(1, HX[1], HY, HZ, CX[1], Y(1), CZ, 8, 1.75, 0); dap(CX[1], 1); m.say(L[2]).catch(() => {});
      // ---- nhún trên bụng gấu: chạm là bật cao hơn và lộn nhào; bác gấu hé mắt nhìn rồi cười
      st.cam = () => ({ x: V.x + 46.4, z: V.z + 40, y: 8, yaw: sin(C.now * .5) * .18, dist: 20, pitch: .13 });
      for (let n = 0; n < 6; n++) {
        const k = min(3, bam ? 2 + (n > 3) : n > 3 ? 1.6 : .8); bam = 0; const h = 1.6 + k * 1.05, s = .62 + k * .13, doi = n % 2 ? -1 : 1, X0 = pos.map(q => q[0]), lon = k > 1.5 ? 1 + n : n % 3 === 1 ? 2 : 1; note(DO[n % 6], .3, 'triangle', .22);
        const X1 = n % 3 === 2 ? [X0[1], X0[0]] : X0; if (n === 2) m.tween(300, u => mo(0, u)).catch(() => {}); if (n === 4) m.tween(260, u => { mo(0, 1 - u * .55); mo(1, 1 - u * .55); }).catch(() => {});
        nay(0, X0[0], Y(X0[0] > 44), CZ, X1[0], Y(X1[0] > 44), CZ, h + (doi > 0 ? .7 : 0), s, lon).catch(() => {}); await nay(1, X0[1], Y(X0[1] > 44), CZ, X1[1], Y(X1[1] > 44), CZ, h + (doi > 0 ? 0 : .7), s, lon + 1); dap(44, k);
      }
      // ---- trượt xuống bụng, tay giơ cao
      const TR = [[44.4, 9.2, 36.6], [43.9, 8.3, 39], [43.4, 5.9, 41], [43.2, 3, 42], [43.2, .9, 43.2], [43.1, 0, 45.4]]; st.cam = () => ({ x: V.x + 45, z: V.z + 43.6, y: 3.6, yaw: .2, dist: 13.5, pitch: .2 }); note(784, 1.2, 'triangle', .2, 262); P.anim = C.pal.anim = 'sit';
      const D0 = pos.map(q => q.slice(0, 3)), tru = (i, s) => go(m, s, u => { const w = min(1, u / .22), c = curve(TR, sm(u) * .3 + u * .7), d = curve(TR, min(1, u + .04)), q = pos[i], k = sm(w), dx = i ? 1.7 * max(0, (u - .75) / .25) : 0; q[0] = lerp(D0[i][0], c[0], k) + dx; q[1] = lerp(D0[i][1], c[1], k); q[2] = lerp(D0[i][2], c[2], k); q[3] = 0; q[4] = u > .92 ? 0 : -min(.75, max(0, (c[1] - d[1]) * .5)); });
      tru(0, 1.5).then(() => { P.anim = 'cheer'; snow(V.x + 43.1, .5, V.z + 45.4, 8, 4); noise(.3, 700, .2); }).catch(() => {}); await rest(.6); await tru(1, 1.5); snow(V.x + 44.8, .5, V.z + 45.4, 8, 4); noise(.3, 700, .2);
      cho(V.x + 43.1, V.z + 45.8, V.x + 44.8, V.z + 45.8); P.yaw = C.pal.yaw = 0; st.noi = 0; P.anim = C.pal.anim = 'wave'; st.cam = () => ({ x: V.x + 47.6, z: V.z + 44.6, y: 3, yaw: .1, dist: 13.5, pitch: .17 }); G.sfx('win');
      // bác gấu nháy mắt, ngáp rồi ngủ tiếp
      mo(0, .8); mo(1, .8); await rest(.6); await m.tween(200, u => mo(0, .8 * (1 - u))); await rest(.35); await m.tween(200, u => mo(0, .8 * u)); await rest(.45); note(220, 1.2, 'sine', .22, 110); await m.tween(900, u => { mo(0, .8 * (1 - u)); mo(1, .8 * (1 - u)); }); await rest(.5);
    },
  });

  // =====================================================================================================
  // TRÒ 3: lăn cầu tuyết
  const T3 = [29.6, 11.8], S0 = { x: 27.4, z: 10.4, r: .5 }, S = { on: 0, q: null, ...S0 };
  const V3 = ['Con chạm để lăn cầu tuyết nhé!', 'Ối, mình bị cuốn vào rồi!', 'Chào bạn người tuyết khổng lồ!'], E3 = ['Tap to roll the snowball!', 'Oh no! We are stuck!', 'Hello, big snowman!'].map(EN);
  const DUONG = [[27.4, 10.4], [24.6, 6.6], [18.6, 5.4], [14.8, 1], [17.6, -4.4], [22, -5.4], [23.4, -2], [22.2, 3.4]];
  C.toy({
    id: 'tuyet3', block: 'tuyet', at: T3, icon: '⛄', name: 'Lăn cầu tuyết', r: 3.6, lines: () => [...V3, ...E3],
    build(p) {
      // đống cầu tuyết nặn sẵn, bảng, xẻng cắm
      p.ball(1.5, .36, -.9, .45, W1, { seg: 9 }); p.ball(2.3, .36, -.8, .42, '#eaf4ff', { seg: 9 }); p.ball(1.9, .95, -.85, .38, W1, { seg: 9 }); p.post(1.9, -.85, .8); p.cyl(1.9, 0, -1.7, .1, 2, WOOD2, { seg: 6 }); p.sign(1.9, 1.9, -1.62, '⛄', { w: 1.5, h: 1.3, bg: '#d9f0ff', frame: SKY }); p.ball(1.9, 3.35, -1.68, .2, W1, { seg: 7 }); p.at(2.8, 0, -1.4, .3, () => { p.box(0, .5, 0, .09, 1.2, .09, WOOD, { rz: -.15 }); p.box(0, 0, 0, .5, .55, .08, RED, { rz: -.15 }); });
      p.part(S0.x - T3[0], .5, S0.z - T3[1], q => { q.ball(0, 0, 0, 1, W1, { seg: 16, top: W1 }); for (let i = 0; i < 9; i++) { const y = 1 - (i + .5) * 2 / 9, a = i * 2.4, r = Math.sqrt(1 - y * y); q.ball(cos(a) * r * .9, y * .9, sin(a) * r * .9, .22, i % 2 ? '#d3e6fa' : '#e6f1fd', { seg: 6 }); } }, g => { if (S.on === 2) { g.visible = false; return; } g.visible = true; g.position.set(S.x - T3[0], S.r * .95, S.z - T3[1]); g.scale.setScalar(S.r); if (S.q) g.quaternion.copy(S.q); else g.rotation.set(0, 0, 0); });
    },
    async run(m) {
      const L = G.KID === 'bean' ? E3 : V3, V = R(), P = C.player, rest = waits(m), [a, b] = kids(m), T = window.THREE, st = { mode: 0, u: 0, v: 0, roll: 0, cam: null, k: 0 }, snow = hat(m, 30), pos = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]];
      const q1 = new T.Quaternion(), q2 = new T.Quaternion(), ax = new T.Vector3(), up = new T.Vector3(0, 1, 0), v = new T.Vector3(); S.q = new T.Quaternion(); m.clean(() => Object.assign(S, S0, { on: 0, q: null })); m.freeze(true); m.shot({ x: V.x + 28, z: V.z + 10.6, y: 1.8, yaw: .3, dist: 11, pitch: .3 });
      let dir = Math.atan2(DUONG[1][0] - DUONG[0][0], DUONG[1][1] - DUONG[0][1]);
      loop(m, t => {
        [a, b].forEach((r, i) => {
          const s = i ? 1 : -1, sd = -s * .62;
          if (st.mode === 1) { const d = S.r + .5, k = st.k, o = r.root.position, x = V.x + S.x - sin(dir) * d + cos(dir) * sd, z = V.z + S.z - cos(dir) * d - sin(dir) * sd; dat(r, lerp(o.x, x, k), .14, lerp(o.z, z, k), dir, .16 * k); if (k > .6) { r.rig.armL.rotation.set(-1.5, 0, 0); r.rig.armR.rotation.set(-1.5, 0, 0); } }
          // dính hai bên hông quả cầu, quay tít như kim đồng hồ
          if (st.mode === 2) { const k = st.k, e = -s; ax.set(cos(dir), 0, -sin(dir)); q1.setFromAxisAngle(ax, st.roll); q2.setFromAxisAngle(up, dir + e * PI / 2); q1.multiply(q2); v.set(0, -1.15, .1).applyQuaternion(q1); const o = r.root.position, x = V.x + S.x + ax.x * e * (S.r * .9) + v.x, y = .14 + S.r * .95 + v.y, z = V.z + S.z + ax.z * e * (S.r * .9) + v.z; o.set(lerp(pos[i][0], x, k), lerp(pos[i][1], y, k), lerp(pos[i][2], z, k)); r.root.quaternion.copy(q1); const w = sin(t * 15 + i); r.rig.armL.rotation.set(0, 0, 2 + w * .4); r.rig.armR.rotation.set(0, 0, -2 + w * .4); r.rig.legL.rotation.x = w * .6; r.rig.legR.rotation.x = -w * .6; }
          if (st.mode === 3) { const q = pos[i]; dat(r, q[0], q[1], q[2], q[3], q[4]); }
        });
        if (st.cam) C.shot(st.cam(t));
      });
      const vp = (i, s) => [V.x + S.x - sin(dir) * 1.1 + cos(dir) * s * .62, V.z + S.z - cos(dir) * 1.1 - sin(dir) * s * .62]; const c0 = vp(0, 1), c1 = vp(1, -1); C.pal.spot = { x: c1[0], z: c1[1] }; await m.walk(c0[0], c0[1]); P.yaw = C.pal.yaw = dir; m.say(L[0]).catch(() => {}); S.on = 1; st.mode = 1; G.sfx('pop'); P.anim = C.pal.anim = 'run'; await m.tween(350, u => { st.k = u; }); st.k = 1;
      // ---- lăn: tới đâu tuyết dính tới đó
      let day = 0, n = 0; const N = [392, 440, 494, 523, 587, 659, 698, 784]; let bam = () => { day = min(1, day + .4); note(N[n++ % 8], .22, 'triangle', .2); snow(V.x + S.x, .4, V.z + S.z, 2, 2.5); }; taps(m, () => bam());
      st.cam = () => ({ x: V.x + S.x, z: V.z + S.z, y: 1.5 + S.r * .5, yaw: .15, dist: 11 + S.r * 2, pitch: .34 }); let last = C.now, pun = 0, DAI = 0; for (let i = 0; i < 80; i++) { const p0 = curve(DUONG, i / 80), p1 = curve(DUONG, (i + 1) / 80); DAI += hyp(p1[0] - p0[0], p1[1] - p0[1]); }
      const buoc = t => { const dt = min(.05, t - last); last = t; day *= Math.exp(-dt * .6); st.v += ((st.mode === 2 ? 5.5 : 3.3) + day * 2.6 - st.v) * (1 - Math.exp(-dt * 3)); st.u = min(1, st.u + st.v * dt / DAI); const c = curve(DUONG, st.u), dx = c[0] - S.x, dz = c[1] - S.z, d = hyp(dx, dz); if (d > .001) { let e = Math.atan2(dx, dz) - dir; e = ((e + 3 * PI) % (2 * PI)) - PI; dir += e * (1 - Math.exp(-dt * 7)); ax.set(cos(dir), 0, -sin(dir)); q1.setFromAxisAngle(ax, d / S.r); S.q.premultiply(q1); st.roll += d / S.r; } S.x = c[0]; S.z = c[1]; S.r = .5 + min(1, st.u / .68) * 1.35; if (t > pun) { pun = t + .12; snow(V.x + S.x - sin(dir) * S.r * .6, .3, V.z + S.z - cos(dir) * S.r * .6, 1, 1.6, { s: .6 }); } };
      const toi = muc => new Promise(res => { last = C.now; const k = t => { if (!S.on || st.u >= muc) { C.W.ticks.delete(k); return res(); } buoc(t); }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); res(); }); });
      await toi(.7); await m.nap(0);
      // ---- bị cuốn vào
      m.say(L[1]).catch(() => {}); G.sfx('pop'); note(700, .6, 'triangle', .25, 220); [a, b].forEach((r, i) => { const o = r.root.position; pos[i][0] = o.x; pos[i][1] = o.y; pos[i][2] = o.z; }); st.k = 0; st.mode = 2; st.roll = 0; P.anim = C.pal.anim = 'idle'; m.tween(320, u => { st.k = u; }).catch(() => {}); st.cam = () => ({ x: V.x + S.x, z: V.z + S.z, y: 2.1, yaw: .1, dist: 13, pitch: .24 });
      await toi(1); await m.nap(0); st.k = 1;
      // quay tít tại chỗ rồi vỡ tung
      await go(m, 1.3, u => { if (!S.on) return; st.roll += .1 + u * .22; ax.set(cos(dir), 0, -sin(dir)); q1.setFromAxisAngle(ax, .1 + u * .22); S.q.premultiply(q1); S.r = 1.85 + sin(u * 40) * .06 * u + u * .25; }); st.roll %= 2 * PI;
      const GX = V.x + S.x, GZ = V.z + S.z; S.on = 2; noise(.6, 700, .4); note(110, .4, 'sine', .45, 55); G.sfx('star'); snow(GX, 1.8, GZ, 30, 8, { vy: 9, s: 1.7, life: 1.3 }); [a, b].forEach((r, i) => { const o = r.root.position; pos[i][0] = o.x; pos[i][1] = o.y; pos[i][2] = o.z; }); const tu = pos.map(q => q.slice()), den = [[GX - 3.5, GZ + 1.9], [GX + 3.5, GZ + 1.9]]; st.mode = 3; P.anim = C.pal.anim = 'cheer';
      st.cam = () => ({ x: GX, z: GZ, y: 3, yaw: 0, dist: 15.5, pitch: .2 }); await go(m, .95, u => pos.forEach((q, i) => { q[0] = lerp(tu[i][0], den[i][0], u); q[2] = lerp(tu[i][2], den[i][1], u); q[1] = lerp(tu[i][1], .14, u) + sin(u * PI) * 3; q[3] = lerp(0, i ? -1.1 : 1.1, u); q[4] = -2 * PI * sm(u); }));
      cho(den[0][0], den[0][1], den[1][0], den[1][1]); P.yaw = 1.1; C.pal.yaw = -1.1; st.mode = 0; P.anim = C.pal.anim = 'idle';
      // ---- người tuyết khổng lồ ráp lại từng khúc
      const khan = chon([RED, SKY, LILAC, MINT]), mu = chon(MU), khuc = [[0, 1.5, p => { p.ball(0, 0, 0, 1.8, W1, { seg: 16, sy: .86 }); for (const y of [-.2, .5]) p.ball(0, y, 1.72 - abs(y) * .2, .15, INK, { seg: 7 }); }], [0, 3.55, p => { p.ball(0, 0, 0, 1.3, W1, { seg: 15, sy: .9 }); p.cyl(0, .75, 0, 1.05, .42, khan, { seg: 14 }); p.box(.5, -.35, 1.08, .42, 1.2, .16, khan, { rx: -.1 }); p.ball(0, .1, 1.27, .13, INK, { seg: 7 }); for (const s of [-1, 1]) { p.box(s * 1.75, .1, 0, 1.6, .15, .15, WOOD2, { rz: s * .55 }); p.ball(s * 2.45, .72, 0, .32, RED, { seg: 8 }); } }], [0, 5.15, p => { p.ball(0, 0, 0, 1.06, W1, { seg: 15 }); mat(p, 1.06); }], [0, 6, p => p.at(0, 0, 0, 0, () => mu(p), 1.55)]];
      const goc = new T.Group(); goc.position.set(GX, .14, GZ - .6); C.scene.add(goc); m.clean(() => C.scene.remove(goc)); const O = khuc.map(([x, y, f]) => { const r = m.prop(f, x, 0, 0, { shadow: false }); goc.add(r.g); r.g.position.set(x, 14, 0); r.g.visible = false; r.y = y; return r; });
      for (let i = 0; i < 4; i++) { const r = O[i]; r.g.visible = true; await go(m, .42, u => { r.g.position.y = lerp(r.y + 7, r.y, u * u); r.g.rotation.z = (1 - u) * (i % 2 ? .6 : -.6); }); note([131, 196, 262, 523][i], .3, 'triangle', .3); noise(.15, 400, .2); if (i < 3) snow(GX, r.y - .9, GZ + .4, 6, 5, { vy: 3 }); m.tween(240, u => { for (let j = 0; j <= i; j++) O[j].g.scale.set(1 + sin(u * PI) * .14, 1 - sin(u * PI) * .16, 1 + sin(u * PI) * .14); }).catch(() => {}); await rest(.12); }
      // ---- chào rồi nhảy múa, chạm thì bạn ấy bật lên xoay vòng
      G.sfx('win'); m.say(L[2]).catch(() => {}); P.anim = C.pal.anim = 'wave'; let bat = -9, xoay = 0; bam = () => { if (C.now - bat > .75) { bat = C.now; xoay++; note(N[n++ % 8] * 2, .25, 'triangle', .22); } };
      const t0 = C.now, mua = t => { const s = t - t0, u = (t - bat) / .75, nh = u > 0 && u < 1 ? sin(u * PI) : 0, k = min(1, s); goc.position.y = .14 + nh * 1.6 + abs(sin(s * 4.6)) * .22 * k; goc.rotation.y = (u > 0 && u < 1 ? sm(u) * 2 * PI : 0) + sin(s * 2.3) * .3 * k; goc.rotation.z = sin(s * 4.6) * .07 * k; O[1].g.position.x = sin(s * 4.6) * .18 * k; O[2].g.position.x = sin(s * 4.6 + .5) * .3 * k; O[2].g.rotation.z = sin(s * 4.6 + 1) * .16 * k; O[3].g.position.x = O[2].g.position.x + sin(s * 4.6 + 1) * -.14 * k; O[3].g.position.y = O[3].y + max(0, sin(s * 9.2)) * .3 * k + nh * .8; }; loop(m, mua);
      await rest(1.3); P.anim = C.pal.anim = 'cheer'; const BAI = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523]; for (let i = 0; i < 12; i++) { note(BAI[i], .28, 'triangle', .2); if (i % 4 === 3) bam(); if (i % 2) note(BAI[i] / 2, .2, 'sine', .2); await rest(.33); }
      // ---- nổ bụp thành đàn người tuyết tí hon chạy vòng quanh rồi lặn mất
      C.W.ticks.delete(mua); goc.visible = false; noise(.6, 900, .35); G.sfx('star'); snow(GX, 3, GZ, 30, 9, { vy: 9, s: 1.7, life: 1.2 }); const MAU = [RED, SKY, YEL, MINT, LILAC, PINK, ORG], dan = MAU.map((c, i) => { const r = m.prop(tuyetCon(MU[i % 4], c), GX, 0, GZ, { shadow: false }); r.a = i / 7 * 2 * PI; return r; }), d0 = C.now;
      loop(m, t => { const s = t - d0, an = max(0, s - 2.7) / .7; dan.forEach((r, i) => { const g = r.a + s * .95, ban = min(1, s / .6), h = abs(sin(s * 7 + i)); r.g.position.set(GX + sin(g) * 2.5 * ban, .14 + h * .55 + sin(ban * PI) * 2.6 - an * .6, GZ - .4 + cos(g) * 2 * ban); r.g.rotation.y = g + PI / 2 + (s > 1.9 ? sin(s * 9) * .3 : 0); r.g.scale.setScalar(max(.01, (.55 + ban * .4) * (1 - min(1, an)))); r.g.visible = an < 1; }); });
      for (let i = 0; i < 7; i++) { note(1047 + i * 90, .12, 'triangle', .16); await rest(.3); } await rest(1.7);
    },
  });
})();


// ===== Trò trong phố ở Vịnh Biển Xanh: (1) diều cá đuối chở hai bé bay qua hồ sao biển, chui qua vòm đá; (2) câu cá bất ngờ ở cuối cầu tàu; (3) vòi bạch tuộc bế hai bé lên đầu rồi trượt xuống =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot;
  const rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const RED = '#ee5a4c', YEL = '#ffcb45', CREAM = '#fff8ea', INK = '#2b2140', TEAL = '#2fb3ac', ORA = '#ff9a3d', BLUE = '#4a9be0', WOOD = '#a87343', WHITE = '#ffffff', RB = ['#ff6f6f', '#ffa24a', '#ffd94a', '#7fd67a', '#6cc3f5', '#b18cf0'];
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(30); };
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };
  const kids = m => { const r = [C.hero.a, C.pal.a]; m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; r.forEach(a => { a.root.rotation.x = a.root.rotation.z = 0; }); }); return r; };
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const pool = (m, n, build) => Array.from({ length: n }, (_, i) => { const r = m.prop(p => build(p, i), 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -99; return r; });
  // chùm hạt màu: mỗi hạt sinh ra ở (x, y, z), bay theo (vx, vy, vz), rơi dần, nhỏ dần
  const puffs = (m, n, build) => { const L = pool(m, n, build || ((p, i) => p.ball(0, 0, 0, .34, RB[i % 6], { seg: 6, flat: 1 }))); let k = 0; loop(m, t => L.forEach(r => { const u = (t - r.t) / (r.life || 1); r.g.visible = u >= 0 && u < 1; if (!r.g.visible) return; const e = (t - r.t); r.g.position.set(r.x + r.vx * e, r.y + r.vy * e - r.fall * e * e, r.z + r.vz * e); r.g.scale.setScalar(max(.01, r.s * min(1, u * 8) * (1 - u * u))); r.g.rotation.set(e * r.w, e * r.w * 1.3, 0); })); return (x, y, z, o = {}) => { const r = L[k++ % n]; Object.assign(r, { x, y, z, vx: 0, vy: 0, vz: 0, fall: 0, s: 1, w: 0, life: 1.2, t: C.now }, o); }; };
  const splash = p => { for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI, k = 1 - (i % 3) * .22; p.ball(cos(a) * .75 * k, (i % 3) * .34, sin(a) * .6 * k, .2 - (i % 3) * .035, i % 2 ? WHITE : '#c8f0ff', { seg: 5, flat: 1 }); } p.ball(0, .1, 0, .46, '#e8fbff', { seg: 7, sy: .7, flat: 1 }); };
  const splashes = (m, n) => { const L = pool(m, n, splash); let i = 0; loop(m, t => L.forEach(r => { const u = (t - r.t) / .8; r.g.visible = u >= 0 && u < 1; if (r.g.visible) r.g.scale.set(r.s * (.5 + u * 1.3), max(.01, r.s * sin(u * PI) * 1.35), r.s * (.5 + u * 1.1)); })); return (x, z, s = 1) => { const r = L[i++ % n]; r.g.position.set(x, .15, z); r.t = C.now; r.s = s; noise(.35, 1500, .1 * min(2, s)); }; };
  const starGeo = T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, k = i % 2 ? .48 : 1; s[i ? 'lineTo' : 'moveTo'](cos(a) * k, sin(a) * k); } return new T.ExtrudeGeometry(s, { depth: .28, bevelEnabled: false }).translate(0, 0, -.14); };
  const star = (p, x, y, z, r, c, o = {}) => { const g = starGeo(p.T); p.raw(g, x, y, z, r, r, r, c, o); g.dispose(); };
  const eyes = (p, x, y, z, r, o = {}) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, WHITE, { seg: 8, sz: .6 }); p.ball(s * x, y + (o.up || 0), z + r * .45, r * .58, INK, { seg: 7, sz: .6 }); p.ball(s * x + r * .16, y + r * .26, z + r * .74, r * .2, WHITE, { seg: 5, flat: 1 }); } };
  const mieng = (p, y, z, w, c = INK, n = 5, r = .04) => { for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1; p.ball(u * w, y + u * u * w * .45, z, r, c, { seg: 5, flat: 1 }); } };      // nụ cười
  // với tay cao tới đâu: đo trên chính hình của từng bé
  const ARM = 2.62, withArm = k => { const o = k.root.position.clone(), r = k.root.rotation.y; k.root.position.set(0, 0, 0); k.root.rotation.y = 0; k.pose('hold', 0); k.rig.armL.rotation.set(0, 0, ARM); k.root.updateMatrixWorld(true); const x = new window.THREE.Box3().setFromObject(k.rig.armL); k.root.position.copy(o); k.root.rotation.y = r; return { x: x.max.x - .13, y: x.max.y - .13, z: (x.min.z + x.max.z) / 2 }; };

  // =====================================================================================================
  // TRÒ 1: treo dưới diều cá đuối khổng lồ, bay qua hồ sao biển, chui qua vòm đá rồi lượn về
  const A = { on: 0 }, V1 = ['Chạm để cá đuối quay tít nhé!', 'Chui qua vòm đá nào!', 'Bạn diều ơi, bay nữa nha!'], E1 = ['Tap to spin!', 'Through the arch!', 'Thank you, kite!'].map(EN);
  const manta = (p, c, c2, big) => {                                                // mặt cười ở phía +z, bụng trắng quay xuống
    p.ball(0, 0, 0, 1, c, { seg: big ? 14 : 8, sx: .95, sy: .3, sz: 1.35 }); p.ball(0, -.1, .1, .9, CREAM, { seg: big ? 12 : 7, sx: .85, sy: .28, sz: 1.3 });
    for (const s of [-1, 1]) { p.cone(s * .52, .0, 1.15, .17, .55, c, { seg: 5, rx: PI / 2, rz: -s * .15 }); p.ball(s * .5, .1, .95, .23, WHITE, { seg: big ? 9 : 6 }); p.ball(s * .53, .08, 1.13, .13, INK, { seg: 7 }); p.ball(s * .5, .14, 1.23, .045, WHITE, { seg: 5, flat: 1 }); p.ball(s * .62, -.14, .82, .13, '#ff9fb2', { seg: 6, sy: .6, flat: 1 }); }
    mieng(p, -.24, 1.14, .3, INK, big ? 7 : 3, .05); if (big) for (const [x, z, r] of [[0, -.3, .2], [.35, .1, .13], [-.35, .1, .13], [.2, -.75, .11], [-.22, -.7, .11]]) p.ball(x, .25, z, r, c2, { seg: 7, sy: .4, flat: 1 });
    for (const s of [-1, 1]) p.part(s * .7, .02, .05, q => {                        // cánh vẫy: ba nan màu thu nhỏ dần
      const T = q.T, P = [], I = [], N = big ? 5 : 3; for (let i = 0; i <= N; i++) { const u = i / N, x = s * u * 2.1, w = 1.02 * (1 - u * u * .92); P.push(x, u * u * .25, w - u * .55, x, u * u * .25, -w * .95 - u * .55); }
      for (let i = 0; i < N; i++) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3, a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0); q.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); q.raw(g, 0, .03, 0, .62, 1, .62, c2, { flat: 1 }); q.raw(g, 0, -.03, 0, .8, 1, .8, CREAM, { flat: 1 });
    }, (g, t) => { g.rotation.z = s * (.12 + sin(t * 3.4) * .32); });
    p.part(0, 0, -1.25, q => { for (let i = 0; i < (big ? 7 : 4); i++) q.box(0, -.03, -.3 - i * .42, .16 - i * .012, .06, .4, RB[i % 6], { flat: 1 }); if (big) for (const i of [1, 3, 5]) for (const s of [-1, 1]) q.cone(0, 0, -.3 - i * .42, .15, .3, RB[(i + 3) % 6], { seg: 4, rz: s * PI / 2, flat: 1 }); }, (g, t) => { g.rotation.y = sin(t * 2.6) * .35; g.rotation.x = sin(t * 2) * .16; });
  };
  C.toy({
    id: 'vinh1', block: 'vinh', at: [-108.4, 20.8], icon: '🪁', name: 'Diều cá đuối', r: 3.4, lines: () => [...V1, ...E1],
    build(p) {
      p.cyl(3.7, 0, -1, .5, .2, '#d8cfc0', { seg: 10 }); p.cyl(3.7, 0, -1, .12, 1.5, WOOD, { seg: 6 }); p.cyl(3.2, 1.35, -1, .34, 1, YEL, { seg: 10, rz: -PI / 2 }); for (const s of [0, 1]) p.cyl(3.2 + s * .96, 1.35, -1, .5, .08, RED, { seg: 10, rz: -PI / 2 }); p.post(3.7, -1, .5);
      p.part(3.7, 5.2, -1.4, q => q.at(0, 0, 0, 0, e => manta(e, '#4f8fe6', '#ffd94a', 0), 1.05), (g, t) => { g.visible = !A.on; g.position.x = 3.7 + sin(t * .8) * .5; g.position.y = 5.2 + sin(t * 1.3) * .35; g.rotation.set(-.6 + sin(t * 1.1) * .08, sin(t * .7) * .25, sin(t * .9) * .12); });
      p.part(3.7, 1.4, -1, q => q.cyl(0, 0, 0, .025, 1, WHITE, { seg: 3, flat: 1 }), (g, t) => { g.visible = !A.on; const x = sin(t * .8) * .5, y = 3.6 + sin(t * 1.3) * .35, z = -.4; g.scale.y = hyp(x, y, z); g.rotation.set(Math.atan2(z, y), 0, -Math.asin(x / g.scale.y)); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, B = C.VUNG.vinh, P = C.player, rest = waits(m), K = kids(m), T = window.THREE, S = { k: 0, u: 0, spin: 0, ts: -9, tw: 0, hop: 0, open: 1 };
      m.clean(() => { A.on = 0; }); m.freeze(true); m.shot({ x: y.x + .6, z: y.z, y: 3.2, yaw: 0, dist: 13, pitch: .14 });
      const re = K.map(withArm), ht = max(re[0].y, re[1].y), GAP = 1.06, mau = G.shuffle([['#4f8fe6', '#ffd94a'], ['#ff7fa5', '#fff0b8'], ['#8f73d0', '#9ff0d0'], ['#ff9a3d', '#fff3c4'], ['#2fb3ac', '#ffd94a']]);
      // diều: đầu hướng +z, thanh nắm treo bên dưới
      A.on = 1; const D = m.prop(p => {
        p.at(0, 1.5, 0, 0, q => manta(q, mau[0][0], mau[0][1], 1), 1.75);
        p.box(0, -.06, 0, 3.5, .12, .12, YEL); for (const s of [-1, 1]) { p.ball(s * 1.78, 0, 0, .13, RED, { seg: 6 }); p.cyl(s * 1.7, 0, 0, .03, 1.62, WHITE, { seg: 3, rz: s * .62, flat: 1 }); p.cyl(s * .4, 0, 0, .03, 1.3, WHITE, { seg: 3, rz: -s * .1, flat: 1 }); }
      }, y.x + 3.7, 5, y.z - 1.4, { shadow: false });
      // đường bay: qua hồ, chui vòm (tâm x -105, z 65,6), lượn vòng về phía đông hoặc tây; số là chỗ bàn chân
      const w = Math.random() < .5 ? 1 : -1, V = (x, h, z) => new T.Vector3(B.x + x, h, B.z + z), X = d => -105 + d * w, home = V(-108.4, .14, 22.4);
      const curve = new T.CatmullRomCurve3([home, V(-108, 2.4, 25.4), V(X(-5), 4, 33), V(X(5.5), 3.4, 42), V(X(.6), 2.6, 52), V(X(0), 2.2, 60), V(X(0), 2.4, 67), V(X(3), 5.2, 74), V(X(12), 8.4, 75), V(X(18), 9.6, 66), V(X(15), 8, 53), V(X(4), 5.6, 41), V(-107.6, 3, 29), home], false, 'centripetal');
      const pos = new T.Vector3(), tan = new T.Vector3(), prev = D.g.position.clone(), smoke = puffs(m, 42), conf = puffs(m, 26, (p, i) => star(p, 0, 0, 0, .3, RB[i % 6], { flat: 1 }));
      let yaw = 0, roll = 0, lastP = 0, look = { x: y.x + .6, z: y.z, y: 3.2, yaw: 0, dist: 13, pitch: .14 };
      loop(m, t => {
        if (!A.on) return; const u = S.u; curve.getPointAt(u, pos); curve.getTangentAt(min(.999, u + .002), tan);
        const want = u < .03 || u > .985 ? 0 : Math.atan2(tan.x, tan.z), dy = Math.atan2(sin(want - yaw), cos(want - yaw)); yaw += dy * .06; roll += (clamp(-dy * 1.1, -.45, .45) - roll) * .07;
        const sp = S.tw * smooth((t - S.ts) / 1) * 2 * PI, bob = u > 0 && u < 1 ? sin(t * 2.2) * .16 : 0, up = S.hop * sin(clamp((t - S.ts) / 1, 0, 1) * PI) * 1.1, Y = yaw + sp, by = pos.y + bob + up + ht;      // by: độ cao thanh nắm
        if (S.k > 0) { D.g.position.set(lerp(prev.x, pos.x, S.k), lerp(prev.y, by, S.k), lerp(prev.z, pos.z, S.k)); D.g.rotation.set(-.12, Y, roll, 'YXZ'); }
        K.forEach((k, i) => {
          if (S.k < 1) { if (S.k > .25) k.root.rotation.y = 0; return; } const s = i ? 1 : -1, o = k.root, r = k.rig, h = s * GAP * .82; o.position.set(pos.x + cos(Y) * h - sin(Y) * re[i].z, by - re[i].y - sin(roll) * -h - .02, pos.z - sin(Y) * h - cos(Y) * re[i].z); o.rotation.set(u > 0 && u < 1 ? .16 + sin(t * 2.2 + i) * .1 : 0, Y, roll * .5, 'YXZ');
          if (S.open) { r.armL.rotation.set(0, 0, ARM); r.armR.rotation.set(0, 0, -ARM); if (u > .01 && u < .985) { r.legL.rotation.x = sin(t * 7 + i) * .5; r.legR.rotation.x = -sin(t * 7 + i) * .5; } }
        });
        if (S.k >= 1 && u > .02 && u < .8 && t - lastP > .1) { lastP = t; smoke(pos.x - sin(yaw) * 2.6 + rnd(-.2, .2), by + 1.1, pos.z - cos(yaw) * 2.6, { life: 2, s: 1.05, vy: .1 }); }
      });
      C.pal.spot = { x: home.x + GAP * .82, z: home.z }; await m.walk(home.x - GAP * .82, home.z); P.yaw = 0; m.say(L[0]).catch(() => {});
      note(330, .8, 'triangle', .2, 660); await m.tween(1100, u => { if (A.on) S.k = min(.999, u); }); P.anim = C.pal.anim = 'hold'; await rest(.25); C.pal.yaw = 0; S.k = 1; G.sfx('pop');
      // chạm: diều quay một vòng, tung sao; ba nốt nối nhau thành điệu
      const N = [523, 659, 784, 880, 1047, 784]; let ni = 0; const xoay = () => { if (C.now - S.ts < 1.05) return; S.ts = C.now; S.tw = ni % 2 ? -1 : 1; S.hop = 1; note(N[ni++ % 6], .35, 'triangle', .22); note(N[ni % 6], .35, 'sine', .15); for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI; conf(D.g.position.x + cos(a), D.g.position.y + .4, D.g.position.z + sin(a), { vx: cos(a) * 3.4, vz: sin(a) * 3.4, vy: 2.4, fall: 2.6, w: 4, life: 1.3 }); } };
      taps(m, () => { if (S.u > .04 && S.u < .93) xoay(); });
      // bất ngờ: lúc thì đàn diều con bay theo rồi vượt lên dẫn đường, lúc thì hai chú hải âu đậu ké lên hai đầu thanh nắm
      const kind = Math.random() < .5 ? 'con' : 'chim', ban = kind === 'con' ? [1, 2, 3].map(i => m.prop(p => manta(p, mau[i][0], mau[i][1], 0), 0, -9, 0, { shadow: false, s: .62 })) : [0, 1].map(() => m.prop(p => {
        p.ball(0, .3, 0, .3, WHITE, { seg: 9, sz: 1.35, sy: .9 }); p.ball(0, .68, .28, .21, WHITE, { seg: 8 }); p.cone(0, .64, .44, .08, .26, ORA, { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .12, .74, .42, .045, INK, { seg: 5 }); p.cyl(s * .1, 0, 0, .025, .12, ORA, { seg: 4 }); p.part(s * .22, .38, 0, q => q.ball(s * .34, 0, -.05, .4, '#dfe8f2', { seg: 7, sy: .16, sz: .55 }), (g, t) => { g.rotation.z = s * (abs(S.fly || 0) > .5 ? sin(t * 14) * .7 : -.95); }); }
      }, 0, -9, 0, { shadow: false, s: 1.15 })); ban.forEach(b => { b.g.visible = false; b.q = new T.Vector3(); }); let din = 0;
      loop(m, t => {
        if (!din || !A.on) return; const e = t - din;
        ban.forEach((b, i) => {
          b.g.visible = true; if (kind === 'con') { const u2 = clamp(S.u + lerp(-.035 - i * .022, .05 + i * .028, smooth((S.u - .4) / .16)), 0, 1); curve.getPointAt(u2, b.q); const k = smooth(e / 1.8), dz = 1 - k; curve.getTangentAt(clamp(u2, .001, .999), tan); const a = Math.atan2(tan.x, tan.z), sd = (i - 1) * 1.7; b.g.position.set(b.q.x + cos(a) * sd + dz * 14 * w, b.q.y + 3.4 + sin(t * 3 + i * 2) * .5 + dz * 5, b.q.z - sin(a) * sd); b.g.rotation.set(-.25, a, sin(t * 2.4 + i) * .3, 'YXZ'); }
          else { const g = D.g.position, a = D.g.rotation.y, e1 = (i ? 1 : -1) * 1.66, o = { x: g.x + cos(a) * e1, z: g.z - sin(a) * e1 }, k = smooth((e - i * .5) / 1.6), top = g.y + .04 - sin(D.g.rotation.z) * -e1; S.fly = 1 - k; b.g.position.set(lerp(o.x + (i ? 12 : -12), o.x, k), lerp(top + 6, top, k), lerp(o.z - 5, o.z, k)); b.g.rotation.set(0, a + (1 - k) * (i ? -1.2 : 1.2) + sin(t * 1.7 + i) * .3, 0); }
        });
      });
      // bay: máy quay đi trước mặt hai bé, tới vòm thì nhìn hai bé chui qua, rồi bay theo sau về nhà
      const DUR = 17.5, t0 = C.now; let said = 0, autoT = C.now + 3; G.sfx('star'); noise(1.2, 700, .08);
      while (C.now - t0 < DUR) {
        const q = (C.now - t0) / DUR, u = q < .08 ? q * q / .16 : q > .92 ? 1 - (1 - q) * (1 - q) / .16 : q - .04; S.u = clamp(u / .92, 0, 1); curve.getPointAt(S.u, pos);
        const z = pos.z - B.z, qua = S.u < .52; look = { x: qua ? lerp(pos.x, B.x - 105, smooth((z - 45) / 12)) : pos.x, z: pos.z + (qua ? 0 : -1.5), y: pos.y + 2.6, yaw: 0, dist: 14.5, pitch: qua ? .1 : .2 }; if (z > 70) look.dist = 12.5; m.shot(look);
        if (!said && z > 46) { said = 1; m.say(L[1]).catch(() => {}); } if (said === 1 && z > 65.6) { said = 2; G.sfx('win'); for (let i = 0; i < 22; i++) { const a = i / 22 * PI; conf(B.x - 105 + cos(a) * 6, 1.5 + sin(a) * 7, B.z + 66.5, { vx: -cos(a) * 1.4, vy: rnd(.5, 1.5), vz: rnd(1.5, 4), fall: 1.6, w: 3, life: rnd(1.4, 2.2), s: 1.5 }); } }
        if (!din && S.u > .1 + (kind === 'con' ? 0 : .02)) { din = C.now; if (kind === 'chim') [1400, 1100, 1500].forEach((f, i) => rest(i * .22).then(() => note(f, .16, 'square', .05, f * .7)).catch(() => {})); else [784, 988, 1175].forEach((f, i) => rest(i * .16).then(() => note(f, .3, 'triangle', .16)).catch(() => {})); }
        if (C.now > autoT && C.now - S.ts > 2.6 && S.u < .9 && abs(z - 65) > 9) { autoT = C.now + 2.6; xoay(); } await m.nap(16);
      }
      // đáp đất, diều cúi chào rồi về dây
      S.u = 1; m.shot({ x: y.x, z: y.z + 1, y: 2.8, yaw: 0, dist: 12.5, pitch: .14 }); G.sfx('pop'); await rest(.35); S.open = 0; S.k = 0; P.x = home.x - GAP * .82; P.z = home.z; P.yaw = 0; C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; const p0 = D.g.position.clone(), r0 = D.g.rotation.y; din = 0;
      if (kind === 'chim') { S.fly = 1; ban.forEach((b, i) => { const q = b.g.position.clone(); m.tween(1700, u => { b.g.position.set(q.x + (i ? 1 : -1) * u * 13, q.y + u * 7, q.z - u * 4); b.g.rotation.y = (i ? 1 : -1) * 1.2; }).catch(() => {}); }); } else ban.forEach((b, i) => { const q = b.g.position.clone(); m.tween(1500, u => { b.g.position.set(lerp(q.x, y.x + (i - 1) * 3.2, u), lerp(q.y, 4.2 + (i % 2) * .8, u), lerp(q.z, y.z - .5, u)); b.g.rotation.set(-.4, r0 * (1 - u), sin(u * 9) * .3); }).catch(() => {}); });
      m.say(L[2]).catch(() => {}); await m.tween(1000, u => { D.g.position.set(lerp(p0.x, y.x, u), lerp(p0.y, 3.9, u), lerp(p0.z, y.z - 1, u)); D.g.rotation.set(-.5 * u + sin(u * PI * 3) * .3, 0, sin(u * PI * 2) * .15); });
      G.sfx('win'); await rest(1); const p1 = D.g.position.clone(); await m.tween(800, u => { D.g.position.set(lerp(p1.x, y.x + 3.7, u), lerp(p1.y, 3.6, u), lerp(p1.z, y.z - 1.4, u)); D.g.scale.setScalar(1 - u * .4); });
    },
  });

  // =====================================================================================================
  // TRÒ 2: câu cá ở cuối cầu tàu, lần nào kéo lên cũng ra một thứ buồn cười; cuối cùng cá khổng lồ nhảy qua đầu
  const V2 = ['Con chạm để giật cần nhé!', 'Ơ, câu được cái gì thế này?', 'Oa, bạn cá khổng lồ!'], E2 = ['Tap to pull!', 'What is it?', 'Wow! A giant fish!'].map(EN);
  // các món câu được: gốc ở đáy, mặt quay ra +z
  const MON = {
    ung: p => { p.cyl(0, .12, -.1, .3, .95, YEL, { seg: 9, r2: .34 }); p.ball(0, .22, .2, .32, YEL, { seg: 9, sy: .75, sz: 1.5 }); p.box(0, 0, .16, .62, .1, 1.05, '#d9952a'); p.cyl(0, .98, -.1, .37, .12, RED, { seg: 9 }); p.ball(0, 1.24, -.02, .3, '#ff6f4f', { seg: 9, sy: .75 }); eyes(p, .14, 1.5, .1, .12); for (const s of [-1, 1]) { p.ball(s * .48, 1.32, .12, .18, '#ff6f4f', { seg: 7 }); p.cone(s * .58, 1.42, .16, .1, .26, '#ff6f4f', { seg: 5, rz: -s * .5 }); } mieng(p, 1.17, .27, .1, INK, 3); },          // chiếc ủng có cua ở
    vit: p => { p.ball(0, .48, -.05, .56, '#ffdc3f', { seg: 11, sy: .82, sz: 1.15 }); p.ball(0, 1.15, .22, .42, '#ffdc3f', { seg: 11 }); p.ball(0, 1.06, .62, .19, ORA, { seg: 8, sy: .5, sz: 1.1 }); eyes(p, .18, 1.27, .54, .1); for (const s of [-1, 1]) p.ball(s * .5, .56, -.12, .3, '#ffca1f', { seg: 7, sx: .35, sz: 1.2 }); p.cone(0, .62, -.6, .2, .4, '#ffdc3f', { seg: 5, rx: -.9 }); p.cyl(0, 1.48, .2, .34, .06, BLUE, { seg: 10 }); p.cyl(0, 1.5, .2, .23, .3, BLUE, { seg: 9 }); },          // vịt cao su đội mũ
    sao: p => { star(p, 0, .95, 0, .95, '#ff7a5c'); p.ball(0, .95, .05, .4, '#ff8f70', { seg: 8, sz: .5 }); for (const s of [-1, 1]) p.box(s * .22, .95, .3, .34, .25, .08, INK); p.box(0, 1.08, .3, .8, .07, .08, INK); for (const s of [-1, 1]) p.box(s * .28, 1.08, .35, .08, .08, .02, WHITE, { rz: .6, flat: 1 }); mieng(p, .74, .27, .17, INK, 5, .035); },          // sao biển đeo kính râm
    am: p => { p.ball(0, .5, 0, .58, '#7cc8f0', { seg: 11, sy: .82 }); p.cyl(0, 0, 0, .34, .1, WHITE, { seg: 9 }); p.cyl(-.5, .45, 0, .12, .55, '#7cc8f0', { seg: 6, r2: .08, rz: .8 }); p.ring(.62, .55, 0, .25, .07, WHITE, { seg: 9 }); p.cyl(0, .92, 0, .36, .1, WHITE, { seg: 10 }); p.ball(0, 1.28, 0, .36, '#c58af0', { seg: 10 }); eyes(p, .14, 1.32, .3, .11); mieng(p, 1.14, .33, .08, INK, 3, .03); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(cos(a) * .38, 1.0, sin(a) * .36, .12, '#b276e0', { seg: 5 }); } p.cyl(0, 1.6, 0, .3, .05, WHITE, { seg: 8 }); p.ball(0, 1.7, 0, .09, RED, { seg: 5 }); star(p, 0, .5, .56, .2, YEL, { flat: 1 }); },          // ấm trà có bạch tuộc con
    noc: p => { p.ball(0, .75, 0, .7, '#ffd23f', { seg: 12 }); p.ball(0, .62, .16, .6, CREAM, { seg: 10 }); eyes(p, .27, .95, .55, .16); p.ring(0, .68, .74, .1, .05, '#ff8a72', { seg: 8 }); for (let i = 0; i < 14; i++) { const u = 1 - (i + .5) / 14 * 2, r = Math.sqrt(1 - u * u), a = i * 2.4; if (sin(a) * r > .5) continue; p.ball(cos(a) * r * .74, .75 + u * .74, sin(a) * r * .74, .07, '#f4a92c', { seg: 4 }); } for (const s of [-1, 1]) p.ball(s * .74, .72, 0, .2, ORA, { seg: 6, sz: .3 }); },          // cá nóc phồng xẹp
    trai: p => { p.ball(0, .22, 0, .72, '#f29ac0', { seg: 11, sy: .38 }); p.ball(0, .34, 0, .6, '#fff0f6', { seg: 9, sy: .22 }); p.ball(0, .78, -.42, .74, '#f29ac0', { seg: 11, sz: .28, rx: -.35 }); p.ball(0, .8, -.32, .6, '#fff0f6', { seg: 9, sz: .24, rx: -.35 }); p.ball(0, .66, .08, .33, WHITE, { seg: 10 }); p.ball(-.1, .8, .32, .07, '#dff4ff', { seg: 5, flat: 1 }); p.ball(-.1, .66, .38, .045, INK, { seg: 5 }); p.ball(.1, .66, .38, .045, INK, { seg: 5 }); mieng(p, .55, .38, .07, INK, 3, .022); },          // trai mở nắp, ngọc trai biết cười
    tat: p => { p.cyl(0, .55, -.1, .3, .75, WHITE, { seg: 9 }); for (let i = 0; i < 3; i++) p.cyl(0, .62 + i * .24, -.1, .31, .12, [RED, TEAL, YEL][i], { seg: 9 }); p.ball(0, .36, -.05, .34, WHITE, { seg: 8 }); p.ball(0, .28, .36, .32, RED, { seg: 8, sz: 1.2, sy: .8 }); p.ball(0, 1.5, -.05, .34, '#4fc3a8', { seg: 10, sy: 1.1 }); eyes(p, .15, 1.62, .22, .12); p.ball(0, 1.4, .3, .12, '#ff8a72', { seg: 6, sy: .6 }); p.cone(0, 1.8, -.1, .16, .34, ORA, { seg: 4, rx: -.3 }); },          // cá con chui trong chiếc tất
  };
  C.toy({
    id: 'vinh2', block: 'vinh', at: [20, 62.2], icon: '🎣', name: 'Câu cá bất ngờ', r: 3.2, lines: () => [...V2, ...E2],
    build(p) { p.cyl(16.9 - 20, .1, .2, .34, .5, RED, { seg: 9, r2: .42 }); p.cyl(-3.1, .6, .2, .38, .02, '#8fdcf0', { seg: 9, flat: 1 }); p.at(-3.1, .55, .2, .4, q => { q.ball(0, .1, 0, .2, ORA, { seg: 7, sx: .5, sy: 1.2 }); q.cone(0, .28, 0, .16, .3, ORA, { seg: 4, sz: .3 }); }); p.post(-3.1, .2, .42); },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, P = C.player, rest = waits(m), K = kids(m), T = window.THREE, Z = y.z + 1.5, S = { k: 0, open: 1 }, LEN = 4.3, wet = splashes(m, 7), conf = puffs(m, 20, (p, i) => star(p, 0, 0, 0, .26, RB[i % 6], { flat: 1 }));
      m.freeze(true); m.shot({ x: y.x, z: y.z + 1.6, y: 2.9, yaw: 0, dist: 11.8, pitch: .15 });
      // hai cần câu: e = góc ngẩng, dây thả từ đầu cần xuống mồi
      const can = [0, 1].map(i => { const s = i ? 1 : -1, r = { x: y.x + s * 1.05, e: 1.5, want: .42, shake: 0, by: .1, tip: new T.Vector3(), free: 1 };
        r.rod = m.prop(p => { p.cyl(0, -.5, 0, .075, .9, WOOD, { seg: 6 }); p.cyl(0, .35, 0, .05, LEN - .85, i ? '#ff8fab' : '#5fc9f3', { seg: 5, r2: .02 }); p.cyl(-.16, .28, -.12, .15, .32, YEL, { seg: 8, rz: -PI / 2 }); p.ball(0, LEN - .5, 0, .06, RED, { seg: 5 }); }, r.x, 1, Z, { shadow: false });
        r.line = m.prop(p => p.cyl(0, 0, 0, .018, 1, WHITE, { seg: 3, flat: 1 }), r.x, 0, Z, { shadow: false }); r.phao = m.prop(p => { p.ball(0, .08, 0, .2, RED, { seg: 8 }); p.ball(0, -.02, 0, .19, WHITE, { seg: 8 }); p.cyl(0, .22, 0, .03, .2, WHITE, { seg: 4 }); }, r.x, 0, Z + 4, { shadow: false }); return r; });
      loop(m, t => can.forEach((r, i) => {
        r.e += (r.want - r.e) * .16; const e = r.e + sin(t * 38) * r.shake * .05, o = K[i].root.position, gx = r.x, gy = 1.12, gz = Z + .46; r.rod.g.position.set(gx, gy, gz); r.rod.g.rotation.set(PI / 2 - e, 0, 0); r.tip.set(gx, gy + sin(e) * (LEN - .5), gz + cos(e) * (LEN - .5));
        const hx = r.fish ? r.fish.x : gx, hy = r.fish ? r.fish.y : r.by + sin(t * 2.4 + i) * .07 - r.shake * .16 * abs(sin(t * 9)), hz = r.fish ? r.fish.z : r.tip.z, dx = hx - r.tip.x, dy = hy - r.tip.y, dz = hz - r.tip.z, d = hyp(dx, dy, dz) || .01;
        r.line.g.position.copy(r.tip); r.line.g.scale.set(1, d, 1); r.line.g.rotation.set(Math.atan2(dz, dy), 0, -Math.asin(dx / d)); r.phao.g.position.set(hx, hy, hz); r.phao.g.visible = !r.fish; r.line.g.visible = S.open > 0; if (!S.open) r.phao.g.visible = false;
        if (S.k) { K[i].root.rotation.y = 0; const g = K[i].rig, up = r.e > 1 ? .5 : 0; g.armL.rotation.set(-1.25 - up, 0, -.32); g.armR.rotation.set(-1.25 - up, 0, .32); K[i].root.rotation.x = r.e > .9 ? -.14 : r.shake * .1; }
      }));
      can.forEach(r => { r.rod.g.visible = r.line.g.visible = false; }); S.open = 0;
      C.pal.spot = { x: can[1].x, z: Z }; await m.walk(can[0].x, Z); P.yaw = 0; C.pal.yaw = 0; m.say(L[0]).catch(() => {}); S.k = 1; S.open = 1; can.forEach(r => { r.rod.g.visible = true; }); G.sfx('pop'); await rest(.55); can.forEach(r => wet(r.x, Z + 4.2, .6)); note(660, .2, 'sine', .15, 330);
      let want = 0; taps(m, () => { want++; });
      // chỗ các bạn câu được đứng nhảy: hai bên và sau lưng hai bé
      const CHO = [[-3.6, .9], [3.1, 1.5], [-2.5, -1.5], [2.5, -1.7], [0, -2.2]], mon = G.shuffle(Object.keys(MON)).slice(0, 5), ban = []; let who = Math.random() < .5 ? 0 : 1;
      loop(m, t => ban.forEach((b, i) => { if (!b.on) return; const h = abs(sin(t * 4.6 + i * 1.3)); b.g.position.y = .24 + h * .34; b.g.rotation.set(0, sin(t * 2.3 + i) * .35, sin(t * 4.6 + i * 1.3) * .12); const q = b.k === 'noc' ? 1 + sin(t * 3) * .22 : 1; b.g.scale.set(q * (1 + (1 - h) * .07), q * (.93 + h * .1), q * (1 + (1 - h) * .07)); }));
      const N = [523, 587, 659, 784, 880];
      for (let i = 0; i < 5; i++) {
        const r = can[who], o = K[who], nho = i === 0 ? 1.5 : .75; who = 1 - who; const e0 = C.now + nho; while (C.now < e0 && !(want && C.now > e0 - nho + .35)) await m.nap(30); want = 0;
        r.shake = 1; r.want = .2; noise(.4, 900, .1); [0, .16, .32].forEach(d => rest(d).then(() => note(196, .1, 'square', .08)).catch(() => {})); wet(r.x, r.tip.z, .5); await rest(.5);
        const b = m.prop(MON[mon[i]], r.x, -2, r.tip.z, { shadow: false }), c = CHO[i], f = { x: r.x, y: 0, z: r.tip.z }; b.k = mon[i]; ban.push(b); r.fish = f; r.shake = 0; r.want = 1.62; wet(r.x, r.tip.z, 1.25); G.sfx('pop'); note(N[i] / 2, .7, 'triangle', .2, N[i]);
        const x0 = r.x, z0 = r.tip.z, x1 = y.x + c[0], z1 = y.z + c[1]; await m.tween(1050, u => { b.g.position.set(lerp(x0, x1, u), lerp(-.4, .24, u) + sin(u * PI) * 6.2, lerp(z0, z1, u)); b.g.rotation.set(0, u * 2 * PI * (who ? 1 : -1), sin(u * PI) * .5); if (u < .55) { f.x = b.g.position.x; f.y = b.g.position.y + 1.6; f.z = b.g.position.z; } else r.fish = null; });
        r.fish = null; b.on = 1; note(N[i], .35, 'triangle', .22); note(N[i] * 1.5, .35, 'sine', .14); C.shadow(b.g, 1); if (!i) m.say(L[1]).catch(() => {}); for (let q = 0; q < 6; q++) { const a = q / 6 * 2 * PI; conf(x1, 1.2, z1, { vx: cos(a) * 2, vz: sin(a) * 2, vy: 3.2, fall: 4, w: 5, life: .9 }); } r.want = .42; await rest(i ? .3 : .9);
      }
      // hai cần cùng rung bần bật: cá khổng lồ nhảy vọt qua cầu tàu
      can.forEach(r => { r.shake = 1.6; r.want = .1; }); note(98, 1.6, 'sawtooth', .12, 147); noise(1.4, 400, .14); m.shot({ x: y.x, z: y.z + 1.6, y: 4.2, yaw: 0, dist: 18.5, pitch: .1 }); await rest(1.1);
      const dir = Math.random() < .5 ? 1 : -1, mc = G.shuffle([[ORA, WHITE], ['#ff7fa5', '#fff0b8'], ['#5fb8f3', '#fff0b8'], ['#8f73d0', '#ffd94a']])[0], F = m.prop(p => {                // cá to: đầu hướng +x, mặt cười về +z
        p.ball(0, 0, 0, 2, mc[0], { seg: 18, sx: 1.35, sz: .72 }); p.ball(.1, -.5, .02, 1.7, CREAM, { seg: 14, sx: 1.35, sy: .8, sz: .76 }); for (const x of [-.95, .35]) p.cyl(x - .18, 0, 0, 1.78 - abs(x) * .16, .36, mc[1], { seg: 14, rz: -PI / 2, sz: .74, open: true });
        p.part(-2.5, 0, 0, q => { for (const s of [-1, 1]) q.ball(-.75, s * .7, 0, 1, mc[0], { seg: 9, sx: .95, sy: .6, sz: .16, rz: -s * .7 }); q.ball(-.2, 0, 0, .55, mc[1], { seg: 7, sz: .3 }); }, (g, t) => { g.rotation.y = sin(t * 13) * .5; });
        p.ball(-.2, 1.9, 0, 1, mc[1], { seg: 9, sx: 1.2, sy: .7, sz: .14, rz: .25 }); for (const s of [-1, 1]) { p.ball(1.55, .55, s * 1.12, .52, WHITE, { seg: 11, sz: .6 }); p.ball(1.68, .55, s * 1.36, .31, INK, { seg: 9, sz: .6 }); p.ball(1.78, .7, s * 1.52, .1, WHITE, { seg: 5, flat: 1 }); p.ball(1.95, -.2, s * 1.1, .28, '#ff9fb2', { seg: 7, sz: .5, flat: 1 }); p.ball(-.1, -.35, s * 1.5, .75, mc[1], { seg: 8, sx: 1, sy: .6, sz: .2, rz: .5, ry: s * .4 }); for (let i = 0; i < 6; i++) p.ball(2.15 + (i - 2.5) * -.13, -.58 - sin(i / 5 * PI) * .2, s * (.72 + i * .08), .08, INK, { seg: 5, flat: 1 }); }
        p.cyl(.75, 1.75, 0, .75, .1, INK, { seg: 12, rz: -.2 }); p.cyl(.77, 1.82, 0, .5, .75, INK, { seg: 12, rz: -.2 }); p.cyl(.78, 1.9, 0, .52, .2, RED, { seg: 12, rz: -.2 });                    // mũ chóp cao lịch sự
      }, 0, -9, 0, { shadow: false }), sx = y.x - dir * 13, zz = y.z + 3.4; F.g.rotation.y = 0;
      m.say(L[2]).catch(() => {}); G.sfx('star'); S.open = 0; can.forEach(r => { r.shake = 0; r.want = 1.3; }); P.anim = C.pal.anim = 'idle'; wet(sx, zz, 3); wet(sx + dir, zz + 1, 2.4); note(196, 1.8, 'triangle', .25, 784);
      // hai mũ sao biển rơi xuống đầu hai bé lúc cá bay ngang
      const mu = [0, 1].map(i => { const h = m.prop(p => { star(p, 0, 0, 0, .55, [YEL, '#ff8fab'][i], { rx: -PI / 2 }); p.ball(0, .1, 0, .22, [YEL, '#ff8fab'][i], { seg: 7, sy: .7 }); eyes(p, .1, .16, .2, .07); }, 0, -9, 0, { shadow: false }); h.t = 0; return h; });
      loop(m, t => mu.forEach((h, i) => { if (!h.t) return; const o = K[i].root.position, top = o.y + K[i].height - .02, u = clamp((t - h.t) / .8, 0, 1), n = u < 1 ? 0 : max(0, 1 - (t - h.t - .8) * 2) * abs(sin((t - h.t) * 9)) * .3; h.g.position.set(o.x, lerp(7, top, u * u) + n, o.z); h.g.rotation.y = K[i].root.rotation.y + (1 - u) * 9; }));
      const D0 = 2.6, t0 = C.now; let roi = 0, uot = 0; while (C.now - t0 < D0) { const u = (C.now - t0) / D0, x = sx + dir * 26 * u, v = Math.atan2(cos(u * PI) * PI * 8.4, 26); F.g.position.set(x, -2.2 + sin(u * PI) * 9.6, zz); if (dir > 0) F.g.rotation.set(0, -.25, v); else F.g.rotation.set(0, PI + .25, v); if (!roi && u > .42) { roi = 1; mu[0].t = C.now; mu[1].t = C.now + .18; noise(.8, 1800, .06); } if (u > .2 && u < .8 && C.now > uot) { uot = C.now + .09; conf(x - dir * 2, F.g.position.y - 1, zz + rnd(-1, 1), { vy: -1, fall: 3, w: 4, life: 1.2, vx: rnd(-1, 1) }); } await m.nap(16); }
      F.g.visible = false; wet(sx + dir * 26, zz, 3); wet(sx + dir * 25, zz + 1, 2.4); noise(.9, 700, .2); S.k = 0; can.forEach(r => { r.rod.g.visible = r.phao.g.visible = false; }); K.forEach(k => { k.root.rotation.x = 0; }); P.yaw = C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; G.sfx('win'); m.shot({ x: y.x, z: y.z + .6, y: 2.4, yaw: 0, dist: 12.5, pitch: .14 });
      [523, 659, 784, 1047].forEach((f, i) => rest(i * .16).then(() => note(f, .4, 'triangle', .2)).catch(() => {})); await rest(2.2);
      // các bạn nhỏ lần lượt nhảy tõm về biển
      P.anim = C.pal.anim = 'wave'; await Promise.all(ban.map(async (b, i) => { await rest(i * .14); b.on = 0; C.unshadow(b.g); const q = b.g.position.clone(), s = q.x < y.x - .5 || (abs(q.x - y.x) <= .5 && i % 2) ? -1 : 1; await m.tween(850, u => { b.g.position.set(lerp(q.x, y.x + s * 12.5, u), q.y * (1 - u) + sin(u * PI) * 3.4 - u * .8, lerp(q.z, Z - 1, u)); b.g.rotation.z = -s * u * 6; }); b.g.visible = false; wet(y.x + s * 12.5, Z - 1, .9); G.sfx('pop'); })); await rest(.5);
    },
  });

  // =====================================================================================================
  // TRÒ 3: vòi bạch tuộc trồi lên từ cát, bế hai bé lên đầu nhún nhảy, trượt xuống, bạch tuộc con trượt theo
  const V3 = ['Bạn bạch tuộc bế hai con lên kìa!', 'Chạm để nhún thật cao!', 'Ơ, có ai trượt theo mình?'], E3 = ['Hello, octopus!', 'Tap to bounce!', 'Baby octopuses! So many!'].map(EN);
  const OX = 71, OZ = 34, TH = 1.12;
  const mang = v => ({ x: sin(v * 3) * .8, y: 3.3 * (1 - v) ** 1.5 + .25, z: 1.9 + v * 5.2 });      // tim máng trượt, theo khung của máng
  C.toy({
    id: 'vinh3', block: 'vinh', at: [79.6, 35.2], icon: '🐙', name: 'Trượt bạch tuộc', r: 3.4, lines: () => [...V3, ...E3],
    build(p) { p.cyl(2.2, 0, -2, .09, 1.5, WOOD, { seg: 5 }); p.sign(2.2, 1.4, -1.9, '🐙', { w: 1.3, h: 1.1, bg: '#e6dbfa', frame: '#8f73d0' }); p.post(2.2, -2, .25); for (let i = 0; i < 4; i++) p.disc(-1.9 + i * .34, 1.6 - i * .1, .2, ['#c3a8f2', '#a688e2'][i % 2], .05, { seg: 8 }); },
    async run(m, y) {
      const L = G.KID === 'bean' ? E3 : V3, B = C.VUNG.vinh, P = C.player, rest = waits(m), K = kids(m), T = window.THREE, ox = B.x + OX, oz = B.z + OZ, cT = cos(TH), sT = sin(TH), W = (x, z) => [ox + x * cT + z * sT, oz - x * sT + z * cT];
      const smoke = puffs(m, 26, (p, i) => { p.ball(0, 0, 0, .3, ['#c3a8f2', '#ffd94a', '#8fe3e4', '#ff9fc4'][i % 4], { seg: 6, flat: 1 }); }), S = { a: [null, null], sit: [0, 0], arm: 0 };
      m.freeze(true); m.shot({ x: y.x - 3, z: y.z, y: 3, yaw: .12, dist: 14.5, pitch: .14 });
      // chỗ hai bé: mỗi bé có vị trí riêng, khung đặt xong thì mình đặt lại
      const at = [0, 1].map(() => ({ on: 0, x: 0, y: .14, z: 0, yaw: 0, rx: 0, rz: 0, sit: 0 }));
      loop(m, t => K.forEach((k, i) => { const a = at[i]; if (!a.on) { if (tip.on) k.root.rotation.y = 0; return; } k.root.position.set(a.x, a.y - (a.sit ? .34 : 0), a.z); k.root.rotation.set(a.rx, a.yaw, a.rz, 'YXZ'); if (a.up) { k.rig.armL.rotation.set(0, 0, 2.5 + sin(t * 12 + i) * .15); k.rig.armR.rotation.set(0, 0, -2.5 - sin(t * 12 + i) * .15); } }));
      // vòi: mười bốn khúc tròn nối nhau theo đường cong từ gốc tới đĩa ngồi
      const SEG = 14, gx = ox + 5.1, gz = oz - 2.4, tip = { x: gx + 1, y: -1.6, z: gz + 1, on: 0 }, khuc = Array.from({ length: SEG }, (_, i) => m.prop(p => { const r = lerp(.74, .4, i / SEG); p.ball(0, 0, 0, r, i % 2 ? '#a688e2' : '#9b7bd9', { seg: 10 }); p.ball(0, -.05, r * .62, r * .42, '#e3d4fb', { seg: 7, sz: .6 }); }, gx, -3, gz, { shadow: false })), dia = m.prop(p => { p.ball(0, -.14, 0, 1.5, '#a688e2', { seg: 16, sy: .2, sz: .78 }); p.ball(0, -.02, 0, 1.3, '#e3d4fb', { seg: 14, sy: .13, sz: .76 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.05) * 1.3, 0, sin(i * 1.05) * 1, .17, '#ffd1ea', { seg: 6 }); }, gx, -3, gz, { shadow: false });
      const vis = v => { khuc.forEach(r => { r.g.visible = v; }); dia.g.visible = v; }; vis(false);
      loop(m, t => { if (!tip.on) return; const mx = lerp(gx, tip.x, .25) + 1.5 + sin(t * 2) * .25, my = max(tip.y + 1.2, 1.6), mz = gz - 1.4; khuc.forEach((r, i) => { const u = i / (SEG - 1), a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; r.g.position.set(a * gx + b * mx + c * tip.x, a * -.9 + b * my + c * (tip.y - .25), a * gz + b * mz + c * tip.z); }); dia.g.position.set(tip.x, tip.y, tip.z); dia.g.rotation.set(sin(t * 3) * .04, .12, sin(t * 2.4) * .05); });
      // hai bé đứng cạnh nhau, đĩa vòi trồi lên dưới chân rồi nhấc bổng
      const px = y.x - 1.6, pz = y.z + 2; C.pal.spot = { x: px + .68, z: pz }; await m.walk(px - .68, pz); P.yaw = C.pal.yaw = 0; m.say(L[0]).catch(() => {}); rest(.5).then(() => { C.pal.yaw = 0; }).catch(() => {});
      tip.on = 1; vis(true); note(98, .9, 'sine', .3, 196); noise(.8, 350, .12); for (let i = 0; i < 6; i++) smoke(gx + rnd(-.8, .8), .4, gz + rnd(-.8, .8), { vx: rnd(-2, 2), vz: rnd(-2, 2), vy: 2.5, fall: 4, life: .9 });
      await m.tween(850, u => { tip.x = lerp(gx + 1, px, u); tip.z = lerp(gz + 1, pz, u); tip.y = lerp(-1.6, 2.6, sin(u * PI * .5)) * (1 - smooth(u * 1.4 - .4)) + .12 * smooth(u * 1.4 - .4) - (u < .2 ? .4 : 0); }); G.sfx('pop');
      [523, 659, 784].forEach((f, i) => rest(.15 + i * .2).then(() => note(f, .4, 'triangle', .18)).catch(() => {})); at.forEach((a, i) => { a.on = 1; a.x = px + (i ? .68 : -.68); a.z = pz; a.y = .3; a.up = 1; }); P.anim = C.pal.anim = 'cheer';
      const TOP = 5.12, hx = i => ox + (i ? .72 : -.72), hz = oz + .35; m.shot({ x: ox + 2.6, z: oz + 1.4, y: 4.6, yaw: .12, dist: 14, pitch: .1 });
      const x0 = tip.x, z0 = tip.z; await m.tween(1900, u => { tip.x = lerp(x0, ox, smooth(u * 1.3 - .3)); tip.z = lerp(z0, oz + .35, smooth(u * 1.3 - .3)); tip.y = lerp(.12, TOP + .4, min(1, u * 1.35)) + sin(u * PI) * 1.2; at.forEach((a, i) => { a.x = tip.x + (i ? .7 : -.7); a.z = tip.z; a.y = tip.y + .17; }); });
      at.forEach((a, i) => { a.x = hx(i); a.z = hz; }); const ty = tip.y; m.tween(800, u => { tip.y = lerp(ty, 7.2, sin(u * PI)) * (1 - u) - 2.4 * u; tip.x = lerp(ox, gx + 1.6, smooth(u * 2)); tip.z = lerp(oz + .35, gz, smooth(u * 2)); }).then(() => { tip.on = 0; vis(false); }).catch(() => {});
      // nhún trên đầu: đầu mềm như nệm, chạm là nhún cao hơn
      const N = [392, 440, 523, 587, 659, 784, 880, 1047], hv = [0, 0], hy = [TOP + .4, TOP + .4]; let pw = 0, ni = 0, last = C.now, nhun = 1; taps(m, () => { pw = min(3, pw + 1); if (nhun) note(1175, .12, 'sine', .1); }); m.say(L[1]).catch(() => {});
      loop(m, t => {
        const dt = clamp(t - last, 0, .05); last = t; if (!nhun) return;
        at.forEach((a, i) => { hv[i] -= 15 * dt; hy[i] += hv[i] * dt; if (hy[i] < TOP) { hy[i] = TOP; hv[i] = 5.4 + min(3, pw) * .85 + i * .5; if (!i) pw = max(0, pw - .7); note(N[ni++ % 8], .3, 'triangle', .2); for (let q = 0; q < 3; q++) { const e = rnd(0, 6.3); smoke(a.x, TOP + .2, a.z, { vx: cos(e) * 2, vz: sin(e) * 2, vy: 1.4, fall: 2.5, life: .8 }); } } a.y = hy[i]; a.yaw = hv[i] > 0 || hy[i] > TOP + .5 ? a.yaw + dt * (i ? -5 : 5) * min(1.2, pw) : lerp(a.yaw, 0, .2); });
      });
      await rest(4.4); nhun = 0;
      // trượt xuống: có lúc trượt thẳng, có lúc xoay tít
      m.shot({ x: ox + 4, z: oz + 2.2, y: 2.6, yaw: .3, dist: 14.5, pitch: .16 }); const xoay = Math.random() < .5, E = W(.11, 8.3), pts = [[E[0] + 1.35, E[1] - .5], [E[0] + .15, E[1] + 1.5]];
      const truot = async (a, i) => {
        const s = mang(0), q = W(s.x, s.z), f = { x: a.x, y: a.y, z: a.z, yaw: Math.atan2(sin(a.yaw), cos(a.yaw)) }; a.up = 0; if (i) C.pal.anim = 'sit'; else P.anim = 'sit'; G.sfx('pop');
        await m.tween(420, u => { a.x = lerp(f.x, q[0], u); a.z = lerp(f.z, q[1], u); a.y = lerp(f.y, s.y + .22, u) + sin(u * PI) * .9; a.yaw = lerp(f.yaw, TH, u); if (u > .7) a.sit = 1; }); note(1047, 1.1, 'sine', .2, 262); noise(1, 1100, .07);
        const t0 = C.now; let v = 0; while (v < 1) { v = min(1, ((C.now - t0) / 1.15) ** 1.35); const p = mang(v), g = W(p.x, p.z), n = mang(min(1, v + .04)); a.x = g[0]; a.z = g[1]; a.y = p.y + .24; a.rx = clamp((p.y - n.y) * 1.6, 0, .55); a.yaw = TH + (xoay ? v * 2 * PI : sin(v * 9) * .25); if (v < 1) await m.nap(16); }
        const e = { x: a.x, y: a.y, z: a.z }; await m.tween(480, u => { a.rx = 0; a.x = lerp(e.x, pts[i][0], u); a.z = lerp(e.z, pts[i][1], u); a.y = lerp(e.y, .5, u) + sin(u * PI) * 1.1; }); a.sit = 0; a.y = .14; a.yaw = -.3; if (i) C.pal.anim = 'cheer'; else P.anim = 'cheer'; for (let k = 0; k < 7; k++) smoke(a.x, .3, a.z, { vx: rnd(-2.4, 2.4), vz: rnd(-2.4, 2.4), vy: 2.6, fall: 4, life: .9 }); G.sfx('star');
      };
      await truot(at[0], 0); await truot(at[1], 1); m.say(L[2]).catch(() => {});
      // bạch tuộc con bật ra từ đỉnh đầu, trượt nối đuôi, rồi chồng lên đầu hai bé
      const n = 4 + (Math.random() * 3 | 0), CC = G.shuffle(['#ff9fc4', '#ffb23e', '#7fd6c0', '#7cc3f5', '#c58af0', '#ffdc4a', '#ff8a72']), con = Array.from({ length: n }, (_, i) => { const r = m.prop(p => { const c = CC[i % 7]; p.ball(0, .5, 0, .4, c, { seg: 10, sy: 1.08 }); eyes(p, .15, .55, .33, .12); mieng(p, .35, .37, .08, INK, 3, .03); for (let k = 0; k < 6; k++) { const a = k * PI / 3 + .5; p.ball(cos(a) * .34, .13, sin(a) * .34, .14, c, { seg: 6, sy: .8 }); } if (i % 2) { p.ball(-.16, .95, .05, .13, RED, { seg: 5, sx: 1.2 }); p.ball(.16, .95, .05, .13, RED, { seg: 5, sx: 1.2 }); } else p.cone(0, .88, 0, .2, .36, YEL, { seg: 7 }); }, 0, -9, 0, { shadow: false, s: 1.12 }); r.st = 0; return r; });
      const len = [0, 0]; loop(m, t => con.forEach((r, i) => { if (r.st !== 2) return; const k = r.who, a = at[k], o = K[k].root.position; const b = abs(sin(t * 5.2 + k)) * .1 * (r.nth + 1); r.g.position.set(o.x + sin(t * 3 + r.nth * .7) * .09 * (r.nth + 1), o.y + K[k].height - .08 + r.nth * .98 + b, o.z); r.g.rotation.set(0, sin(t * 2 + i) * .4, sin(t * 3 + r.nth * .7) * .1); }));
      await Promise.all(con.map(async (r, i) => {
        await rest(i * .42); const s = mang(0), q = W(s.x, s.z), k = i % 2, nth = len[k]++; note(N[(i * 2) % 8] * 1.5, .16, 'square', .06); await m.tween(420, u => { r.g.position.set(lerp(ox, q[0], u), lerp(5, s.y + .1, u) + sin(u * PI) * 1.6, lerp(oz, q[1], u)); r.g.rotation.set(0, TH, u * 2 * PI); });
        const t0 = C.now; let v = 0; while (v < 1) { v = min(1, ((C.now - t0) / .85) ** 1.3); const p = mang(v), g = W(p.x, p.z); r.g.position.set(g[0], p.y + .12 + abs(sin(v * 12)) * .12, g[1]); r.g.rotation.set(0, TH + v * 6, 0); if (v < 1) await m.nap(16); }
        const e = r.g.position.clone(), o = K[k].root.position; await m.tween(520, u => { r.g.position.set(lerp(e.x, o.x, u), lerp(e.y, o.y + K[k].height - .08 + nth * .98, u) + sin(u * PI) * (1.4 + nth * .4), lerp(e.z, o.z, u)); r.g.rotation.set(u * 2 * PI, TH * (1 - u), 0); }); r.who = k; r.nth = nth; r.st = 2; G.sfx('pop'); note(N[(i * 2 + 1) % 8], .3, 'triangle', .2);
      }));
      m.shot({ x: E[0] + .7, z: E[1] + .4, y: 2.8, yaw: .3, dist: 12, pitch: .12 }); G.sfx('win'); P.anim = C.pal.anim = 'wave'; [523, 659, 784, 659, 784, 1047].forEach((f, i) => rest(i * .2).then(() => note(f, .3, 'triangle', .2)).catch(() => {})); await rest(2.4);
      // tạm biệt: các bạn nhỏ nhảy xuống cát, nhún chào rồi chui về nhà
      await Promise.all(con.map(async (r, i) => { await rest((len[r.who] - 1 - r.nth) * .16); r.st = 0; const q = r.g.position.clone(); await m.tween(900, u => { r.g.position.set(lerp(q.x, ox + 3.4, u), lerp(q.y, .2, u) + sin(u * PI) * 2.2, lerp(q.z, oz + 1, u)); r.g.rotation.set(0, 0, u * 2 * PI); r.g.scale.setScalar(1.12 * (1 - max(0, u - .8) * 4.9)); }); r.g.visible = false; }));
      P.x = pts[0][0]; P.z = pts[0][1]; C.pal.x = pts[1][0]; C.pal.z = pts[1][1]; C.pal.spot = { x: pts[1][0], z: pts[1][1] }; P.yaw = C.pal.yaw = -.3; at.forEach(a => { a.on = 0; }); P.anim = C.pal.anim = 'cheer'; await rest(.7);
    },
  });
})();

