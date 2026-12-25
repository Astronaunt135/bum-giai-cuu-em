// Truyện "Cỗ xe cầu vồng", chặng 2: Kỹ sư nhí. Ai lắp bánh VUÔNG cho xe thế này? Cái hộp có chân chạy trốn ra nhà ga, hoá ra là giọt Vàng; bé xếp bậc thang cứu bạn rồi cho xe tắm hồ sơn.
(function () {
  const C = G.CITY, EN = C.EN, XC = C.XC, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fffaf0', SUN = '#ffcf24', TYRE = '#39324f', CARD = '#d9a066', CARD2 = '#b97f45', ORANGE = '#ff8a4c', GRAPE = '#a98bf0', TUBE = '#ff8fb6', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- hình phẳng dựng đứng, mặt quay về nam: tâm (y, z), r là nửa bề ngang
  const plate = { circle: (p, y, z, r, d, c) => p.cyl(0, y, z, r, d, c, { rx: -PI / 2, seg: 28 }), square: (p, y, z, r, d, c) => p.box(0, y - r, z - d / 2, r * 2, r * 2, d, c), triangle: (p, y, z, r, d, c) => p.cyl(0, y - r * .2, z, r * 1.25, d, c, { rx: -PI / 2, seg: 3, flat: 1 }) };
  // bánh xe biết cười, ba kiểu chỉ khác ở hình; bánh tròn lăn qua lăn lại, bánh kia đứng lắc
  const wheel = k => p => { const y0 = k === 'triangle' ? .86 : 1; p.part(0, y0, 0, q => {
    const f = plate[k]; f(q, 0, .3, 1, .62, TYRE); f(q, 0, .36, .72, .1, '#ffffff'); f(q, 0, .42, .56, .08, SUN);
    const y = k === 'triangle' ? -.2 : 0; for (const s of [-1, 1]) { q.ball(s * .2, y + .12, .46, .085, INK, { seg: 7, sy: 1.3, sz: .6 }); q.ball(s * .36, y - .06, .44, .07, '#ff9fb2', { seg: 6, sz: .5 }); } for (let i = -2; i <= 2; i++) q.box(i * .06, y - .17 + i * i * .014, .45, .075, .05, .05, INK, { flat: 1, rz: i * .22 });
  }, (g, t) => { const u = sin(t * 2.4); if (k === 'circle') { g.position.x = u * .45; g.rotation.z = -u * .45; } else g.rotation.z = sin(t * 5) * .05; }); };
  // cái hộp có chân: hộp giấy úp lên giọt Vàng, thò chóp đầu, hai mắt và hai bàn chân. st.run: đang chạy
  const boxy = (p, st) => {
    p.part(0, .42, 0, q => {
      q.box(0, 0, 0, 1.75, 1.5, 1.55, CARD, { top: '#e8b67e' }); q.box(0, .02, 0, .3, 1.52, 1.6, '#f3d39c'); for (const s of [-1, 1]) { q.box(s * 1, 1.4, 0, .75, .07, 1.5, CARD2, { rz: -s * .45 }); q.box(0, 1.4, s * .92, 1.6, .07, .6, CARD2, { rx: s * .5 }); }
      q.cyl(0, 1.3, 0, .46, .4, XC.COL.yellow, { r2: .2, seg: 14, flat: 1 }); q.cyl(0, 1.69, 0, .2, .32, XC.COL.yellow, { r2: .03, seg: 9, flat: 1 });
      q.box(0, .74, .78, 1.1, .5, .06, INK, { flat: 1 }); for (const s of [-1, 1]) { q.ball(s * .27, .99, .8, .2, '#ffffff', { seg: 10, sz: .5 }); q.ball(s * .27, .98, .89, .11, INK, { seg: 8, sz: .5 }); q.ball(s * .27 + .04, 1.03, .94, .04, '#ffffff', { seg: 5 }); }
      q.sign(-.55, .16, .81, '?', { w: .42, h: .42, bg: 'none', fg: '#8a5a34', board: false });
    }, (g, t) => { g.rotation.z = st.run ? sin(t * 16) * .13 : sin(t * 2.2) * .04; g.position.y = st.run ? .42 + Math.abs(sin(t * 16)) * .22 : .3 + Math.abs(sin(t * 2.2)) * .1; });
    for (const s of [-1, 1]) p.part(s * .36, .14, .1, q => { q.cyl(0, 0, -.06, .1, .4, XC.COL.yellow, { seg: 7 }); q.ball(0, 0, .1, .24, XC.COL.yellow, { seg: 9, sy: .6, sz: 1.45 }); }, (g, t) => { const u = st.run ? sin(t * 16 + (s > 0 ? PI : 0)) : 0; g.position.y = .14 + Math.max(0, u) * .35; g.position.z = .1 + (st.run ? cos(t * 16 + (s > 0 ? PI : 0)) * .35 : 0); });
  };
  // lều: cùng vải, cùng cửa, cùng cờ; một cái tam giác, một cái vuông
  const tent = k => p => p.at(0, .02, -2.8, 0, q => {
    const tri = k === 'triangle', W = 4.7, H = tri ? 4.5 : 4.2, slice = (w, h, z, d, c) => (tri ? q.roof(0, 0, z, w, h, d, c, { flat: 1 }) : q.box(0, 0, z, w, h, d, c, { flat: 1 }));
    for (let i = 0; i < 5; i++) slice(W, H, -1.15 + i * .55, .552, i % 2 ? CREAM : ORANGE); slice(W * .82, H * .82, 1.36, .1, CREAM); slice(W * .66, H * .66, 1.42, .1, ORANGE); slice(W * .48, H * .48, 1.48, .1, INK);
    q.cyl(0, H - .1, .9, .06, 1.3, '#8a5a34', { seg: 6 }); q.box(.5, H + .6, .9, .95, .55, .06, SUN); q.ball(0, H + 1.25, .9, .13, SUN, { seg: 7 });
    q.part(0, .78, 1.62, e => { for (const s of [-1, 1]) { e.ball(s * .26, 0, 0, .2, '#ffffff', { seg: 10, sz: .4 }); e.ball(s * .26, 0, .07, .11, INK, { seg: 8, sz: .5 }); } }, (g, t) => { const b = (t + (tri ? .4 : 0)) % 3; g.scale.y = b < .15 ? .1 : 1; g.position.x = sin(t * 1.4) * .16; });      // cả hai lều đều có ai nhìn ra
  });
  // hồ phao đựng sơn vàng: tròn, vuông hoặc tam giác
  const pool = k => p => {
    const c = XC.COL.yellow;
    if (k === 'circle') { for (let i = 0; i < 24; i++) { const a = i * PI / 12; p.ball(sin(a) * 2.95, .38, cos(a) * 2.95, .46, i % 2 ? CREAM : TUBE, { seg: 8 }); } p.cyl(0, .05, 0, 2.9, .34, c, { seg: 28, flat: 1 }); }
    else { const n = k === 'square' ? 4 : 3, R = k === 'square' ? 3.75 : 4, a0 = k === 'square' ? PI / 4 : PI, zc = k === 'square' ? 0 : .7, V = Array.from({ length: n }, (_, i) => [sin(a0 + i * 2 * PI / n) * R, cos(a0 + i * 2 * PI / n) * R + zc]); V.forEach((a, i) => { const b = V[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(L / .78); for (let j = 0; j < m; j++) p.ball(a[0] + (b[0] - a[0]) * j / m, .38, a[1] + (b[1] - a[1]) * j / m, .46, j % 2 ? CREAM : TUBE, { seg: 8 }); }); p.cyl(0, .05, zc, R * .98, .34, c, { seg: n, ry: a0, flat: 1 }); }
    for (const [x, z, r] of [[-.9, .3, .5], [.8, -.4, .34], [.3, 1, .24]]) p.cyl(x, .4, z, r, .03, '#ffe57a', { seg: 14, flat: 1 });
  };
  // khối vuông biết cười làm bậc thang, cạnh 1.5
  const cube = p => { p.soft(0, 0, 0, 1.5, 1.5, 1.5, GRAPE, { b: .14, top: '#c3aaff' }); p.box(0, .2, .74, 1.1, 1.1, .05, '#e6dbff', { flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .24, .88, .79, .1, INK, { seg: 7, sy: 1.3, sz: .4 }); p.ball(s * .42, .64, .78, .09, '#ff9fb2', { seg: 6, sz: .3 }); } for (let i = -2; i <= 2; i++) p.box(i * .08, .52 + i * i * .018, .79, .1, .06, .04, INK, { flat: 1, rz: i * .22 }); };
  const ICON = '<svg viewBox="0 0 100 100" style="width:36px;height:36px"><rect x="10" y="10" width="80" height="80" rx="8" fill="#a98bf0" stroke="#5b42a8" stroke-width="7"/></svg>';
  const helmet = p => p.at(0, -.2, 0, 0, () => { p.cyl(0, 0, 0, .86, .1, SUN, { seg: 20 }); p.ball(0, .08, 0, .76, SUN, { seg: 18, sy: .85, top: '#ffe98a' }); p.soft(0, 0, .7, .9, .1, .5, SUN, { b: .04 }); p.soft(0, .1, 0, .2, .68, 1.42, '#fff0b5', { b: .09 }); p.cyl(0, .3, .66, .2, .1, '#ffffff', { rx: PI / 2 - .2, seg: 14 }); p.ball(0, .28, .8, .1, ORANGE, { seg: 8, sz: .5 }); }, .9);
  const rain = p => { const c = XC.COL.blue; p.ball(0, .3, 0, .3, c, { seg: 10 }); p.cone(0, .4, 0, .26, .62, c, { seg: 10, flat: 1 }); p.ball(-.1, .36, .24, .07, '#ffffff', { seg: 5 }); };

  const NAME = { circle: EN('A circle.'), square: EN('A square.'), triangle: EN('A triangle.') }, SQ = ['', 'One square.', 'Two squares.', 'Three squares.', 'Four squares.', 'Five squares.', 'Six squares.'];
  const T = {
    bump: 'Cộp! Cộp! Cỗ xe cầu vồng nhảy xóc cà tưng!', who: 'Ối! Ai lắp bánh vuông cho xe thế này?', legs: 'Ơ, cái hộp có chân kìa!', askWheel: EN('Get the circles!'), wheel: EN('A circle!'),
    fixed: 'Bánh tròn lăn êm ru! Xe hết buồn rồi.', run: 'Cái hộp có chân lại chạy kìa! Mình đuổi theo!', on: 'Kỹ sư nhí lên xe nào!', drive: 'Hộp chạy ra nhà ga rồi, mình lái theo nào!',
    hide: 'Cái hộp trốn trong lều hình tam giác đó.', askTri: EN('Go to the triangle!'), boo: 'Ú oà! Hoá ra là giọt màu Vàng!', climb: 'Vàng leo tót lên toa than. Ối, cao quá!', steps: 'Con đứng dưới này, xếp bậc thang cho Vàng xuống nhé.',
    askSq: EN('Get three squares!'), three: EN('One, two, three!'), hug: 'Bụp! Vàng xuống rồi, thơm con một cái.', bath: 'Hồ sơn đây! Xe thích tắm hồ hình tròn.', askPool: EN('Go to the circle!'),
    dive: 'Ùm! Xe lộn một vòng xuống hồ sơn!', shake: 'Xe lắc mình như bạn cún. Phành phạch!', nose: 'Bẹt! Vòi bác Voi cũng vàng khè luôn!', on2: 'Xe có màu vàng rồi! Mình về khoe chị Bưởi.',
    hat: 'Chị tặng kỹ sư nhí mũ vàng nè!', sleep: 'Vàng ngáp to, rồi chui tọt vào xe ngủ.', rain: 'Tí tách! Ơ, mưa màu xanh biển kìa!', touch: 'Con dẫm thử vũng nước xanh biển nào!', cloud: 'Một đám mây xám trôi vội qua.', why: 'Bạn mây ơi, bạn đi đâu mà vội thế?',
  };

  C.mission({ id: 'xecauvong2', after: 'xecauvong1', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Kỹ sư nhí và bánh xe vuông', icon: '🔧', giver: 'nbuild', levels: 1, total: 4,
    story: h => [`${h} ơi, nghe kìa: cộp, cộp, cộp!`, 'Con làm kỹ sư nhí giúp chị nhé?'], end: 'Kỹ sư nhí giỏi quá! Xe chạy êm ru rồi!',
    steps: async m => {
      const P = C.player, X = XC.kit(m, 'build'), S = XC.sound, R1 = XC.first(1), R2 = XC.first(2); X.clear();
      const later = (ms, f) => { m.nap(ms).then(f).catch(() => {}); }, corner = { x: C.road(3), z: C.road(5) };
      const local = (a, x, z) => ({ x: a.x + x * cos(a.yaw) + z * sin(a.yaw), z: a.z - x * sin(a.yaw) + z * cos(a.yaw) });
      // cái hộp có chân: chạy theo các điểm, mặt nhìn về phía đang chạy, để lại dấu chân vàng
      const makeBox = (q, yaw) => { const st = {}, a = X.actor(p => boxy(p, st), q.x, q.z, { ry: yaw, anim: 'still' }); a.st = st; a.run = async (pts, v = 9) => { st.run = 1; for (const t of pts) { a.face(t); await a.move(t.x, 0, t.z, Math.hypot(t.x - a.x, t.z - a.z) / v * 1000); } st.run = 0; }; return a; };
      const foot = (x, z, ry, s = .55) => m.prop(p => XC.feet(p, 'yellow'), x, 0, z, { ry, s, shadow: false });

      // ---- mở: xe nhảy cà tưng trên bốn bánh vuông, cái hộp lạ cười khúc khích
      X.lock(); X.pal(-7.6, 6.6); const c0 = X.at(17, 5), car = X.car(R1, c0.x, c0.z, { square: true, sad: true, ry: -PI / 2, anim: 'still' }); car.g.rotation.order = 'YXZ'; X.cam(0, 2.6, 16); await X.stand(-5.2, 5.6, undefined, PI / 2);
      await X.both(T.bump, async () => { const e = X.at(1.2, .6); let n = 0; await m.tween(3600, u => { const w = u * 8, k = Math.abs(sin(w * PI)); car.x = c0.x + (e.x - c0.x) * u; car.z = c0.z + (e.z - c0.z) * u; car.y = k * .8; car.g.rotation.x = cos(w * PI) * k * .3; car.yaw = -PI / 2 + Math.max(0, u - .7) / .3 * 2.1; if (Math.floor(w) > n) { n = Math.floor(w); S.clunk(); } }); car.y = 0; car.g.rotation.x = 0; });
      S.sadhonk(); await X.both(T.who, async () => { await car.squash(.8, 300); car.anim = 'shake'; await m.nap(600); car.anim = 'still'; });
      const b0 = X.at(-3.4, -1.9), box = makeBox(b0, .3); S.giggle(); await X.both(T.legs, async () => { box.y = -2; await box.move(b0.x, 0, b0.z, 380, .6); await m.nap(700); await box.run([X.at(-4.4, 2.4), X.at(1.6, 5), X.at(9.6, 5.4)], 7); S.giggle(); await box.run([X.at(20, 5.4)], 12); }); box.g.visible = false;

      // 1. nhặt bốn bánh tròn: mỗi bánh bay tới, bánh vuông văng ra, xe ngẩng cao thêm
      let n1 = 0; const odd = pick(['square', 'triangle']), SP = [[-8, 5], [-5, 10], [5.2, 10.4], [8.4, 6], [-.6, 6.6]].map(a => X.at(...a));
      await m.collect({ key: 'circles', label: 'Get the circles', items: [0, 1, 2, 3].map(() => ({ ok: true, y: 2.4, build: wheel('circle') })).concat({ ok: false, k: odd, y: 2.4, build: wheel(odd) }), spots: G.shuffle(SP), ask: T.askWheel, explain: o => NAME[o.k],
        found: async () => {
          const [lx, lz] = XC.WH[n1], t = local(car, lx * 1.2, lz), old = m.prop(p => XC.wheelAt(p, 0, 0, .52, true), t.x, 0, t.z), w = m.prop(wheel('circle'), P.x, 2.4, P.z), v = m.say(T.wheel); v.catch(() => {}); car.paint(R1, { square: true, sad: n1 < 3, n: ++n1 });
          const away = local(car, lx * 5, lz * 2.2); S.boing(); old.move(away.x, -1.6, away.z, 850, 3).then(() => old.remove()).catch(() => {}); m.tween(800, u => { old.g.rotation.x = u * 9; }).catch(() => {});
          await Promise.all([w.move(t.x, -.2, t.z, 700, 2.6), m.tween(700, u => w.g.scale.setScalar(1 - u * .48))]); w.remove(); S.clunk(); await car.hop(.5 + n1 * .25, 300); S.honk(); await v;
        } });
      // xe chạy một vòng ăn mừng
      X.lock(); X.pal(-9.6, 6.8); X.cam(0, 2.6, 17); await X.stand(-7.4, 6.4, undefined, PI / 2); car.paint(R1);
      await X.both(T.fixed, async () => { const O = X.at(1.2, 3.6), y0 = car.yaw; await m.tween(2600, u => { const a = PI + u * PI * 2; car.x = O.x + sin(a) * 3; car.z = O.z + cos(a) * 3; car.yaw = a + PI / 2; }); car.yaw = PI * 1.5 - PI * 2; await m.tween(300, u => { car.yaw = -PI / 2 + (y0 + PI / 2) * u; }); S.honk(); });
      const bs = X.at(17, 9.6 - 3); box.x = bs.x; box.z = bs.z; box.g.visible = true; S.giggle(); X.cam(2, 5, 19); await X.both(T.run, async () => { await box.run([X.at(8.4, 7)], 8); await box.hop(1.2, 380); S.giggle(); await box.run([X.at(6.4, 13.8)], 9); });

      // lái xe đuổi theo cái hộp: hộp chạy trên vỉa hè, qua vạch kẻ, luôn ở phía trước
      car.g.visible = false; const lead = [X.at(-12, 16.6), X.at(-34, 16.8), X.at(-41, 13), X.at(-40, 4)]; box.st.run = 1; box.face(lead[0]); let li = 0, tl = C.now, steps = 0;
      const flee = now => { const dt = Math.min(.1, now - tl); tl = now; const t = lead[li], far = Math.hypot(P.x - box.x, P.z - box.z); if (!t) { box.st.run = 0; return; } const go = P.car && far < 17; box.st.run = go ? 1 : 0; if (!go) return; const dx = t.x - box.x, dz = t.z - box.z, d = Math.hypot(dx, dz), v = Math.min(d, (far < 9 ? 17 : 11) * dt); if (d < .3) { li++; return; } box.x += dx / d * v; box.z += dz / d * v; box.yaw = Math.atan2(dx, dz); steps += v; if (steps > 3.2) { steps = 0; foot(box.x, box.z, box.yaw); } };
      C.W.ticks.add(flee); m.clean(() => C.W.ticks.delete(flee)); X.free(); const c1 = await X.ride(1, { x: car.x, z: car.z }, car.yaw, T.on); car.g.visible = false;
      await m.rings([corner], { say: T.drive, ry: PI / 2 }); await m.go('train', { icon: '⛺' });

      // 2. hai cái lều: hộp trốn trong lều tam giác
      X.lock(); C.W.ticks.delete(flee); box.g.visible = false; X.hush(c1); const cp = X.at(12, -.1, 'train'); car.x = cp.x; car.z = cp.z; car.yaw = -.75; car.g.visible = true; car.anim = 'idle';
      const pop = async () => { const l = C.W.pads.slice(); S.boing(); await m.tween(600, u => l.forEach(s => s.pad.g.scale.set(1, .05 + .95 * u + sin(u * PI) * .3, 1))); l.forEach(s => s.pad.g.scale.setScalar(1)); };
      await m.choose({ key: 'triangle', label: 'Go to the triangle', at: 'train', gap: 9, options: [{ ok: true, k: 'triangle', build: tent('triangle') }, { ok: false, k: 'square', build: tent('square') }], ask: async again => { if (!again) { await pop(); S.giggle(); await m.say(T.hide); } await m.say(T.askTri); }, explain: o => NAME[o.k] });
      const TR = C.blocks.train, sd = P.x < TR.x ? -1 : 1, tx = sd * 4.5, tn = m.prop(tent('triangle'), TR.x + tx, 0, TR.z + 4.5, {}); X.lock(); X.pal(tx - sd * 7.4, 8.2, 'train'); X.cam(tx - sd * 1.8, 4.4, 14, 'train'); await X.stand(tx - sd * 4.6, 7.2, 'train', sd * 1.9);
      const q1 = X.at(tx - sd * .3, 6.6, 'train'); box.x = TR.x + tx; box.z = TR.z + 3.4; box.yaw = 0; m.tween(700, u => { tn.g.rotation.z = sin(u * 40) * .05; }).catch(() => {}); await m.nap(500); box.g.visible = true; await box.run([q1], 6); await m.nap(350); box.yaw = -sd * .4;
      const yel = X.drop('yellow', q1.x, q1.z, { ry: -sd * .4 }); box.look(p => p.at(0, -.42, 0, 0, q => { q.box(0, .42, 0, 1.75, 1.5, 1.55, CARD, { top: '#e8b67e' }); q.box(0, .44, 0, .3, 1.52, 1.6, '#f3d39c'); for (const s of [-1, 1]) q.box(s * 1, 1.82, 0, .75, .07, 1.5, CARD2, { rz: -s * .45 }); }));
      X.spray(q1.x, 1, q1.z, 'yellow', 12); S.magic(); box.move(q1.x + sd * 3.4, .1, q1.z - .6, 900, 4.5).catch(() => {}); m.tween(900, u => { box.g.rotation.z = u * PI * 2; }).catch(() => {}); yel.anim = 'dance'; await m.say(T.boo);
      // Vàng leo lên toa than rồi mới biết là cao
      X.cam(0, 2.2, 19, 'train', 2.4, .34); X.pal(-9, 6.4, 'train'); X.stand(-6.6, 5.6, 'train', .9).catch(() => {}); tn.move(TR.x + tx, -6, TR.z + 4.5, 700).then(() => tn.remove()).catch(() => {}); box.move(q1.x + sd * 3.4, -2.4, q1.z - .6, 700).then(() => box.remove()).catch(() => {});
      const face = sad => yel.look(p => XC.drop(p, 'yellow', { sad })), top = X.at(-1.8, -4.1, 'train'), mid = X.at(-1.8, -.6, 'train'); yel.anim = 'still'; S.giggle(); await X.both(T.climb, async () => { yel.face(mid); await yel.move(mid.x, 0, mid.z, 700, 1.4); S.boing(); await yel.move(top.x, 4.3, top.z, 800, 3); yel.yaw = 0; await yel.squash(.6); yel.anim = 'dance'; await m.nap(500); face(true); yel.anim = 'shake'; S.sadhonk(); });
      await m.say(T.steps); yel.anim = 'idle';

      // 3. ba khối vuông thành bậc thang
      await m.count({ key: 'three-squares', label: 'Get three squares', at: 'train', n: 3, spread: 6, item: { icon: ICON, build: cube }, tick: () => { yel.move(top.x, 4.3, top.z, 300, .7).catch(() => {}); }, ask: T.askSq, explain: g => EN(SQ[g]) });
      X.lock(); X.pal(-9.4, 6.2, 'train'); X.cam(0, 1.8, 18, 'train', 2.2, .3); await X.stand(-6.8, 5.4, 'train', 1.2); face(false);
      const ST = [[3.6, 1.25], [1.6, 2.15], [-1.2, 3.1]], stair = []; for (const [x, h] of ST) { const q = X.at(x, -2.3 + h / 2 + .1, 'train'), a = X.actor(cube, P.x, P.z, { y: 2.2, s: .4, anim: 'still' }); stair.push(a); await a.move(q.x, 0, q.z, 480, 2.4); S.boing(); await a.grow(h / 1.5 * 1.15, 200); await a.grow(h / 1.5, 120); }
      await X.both(T.three, async () => { for (let i = 2; i >= 0; i--) { const a = stair[i]; yel.yaw = .5; await yel.move(a.x, ST[i][1], a.z + .1, 480, 1.3); S.boing(); a.squash(.75, 260).catch(() => {}); await yel.squash(.6, 240); } const q = X.at(3.4, 2.2, 'train'); await yel.move(q.x, 0, q.z, 450, 1.4); S.splash(); });
      stair.forEach((a, i) => later(i * 120, () => a.grow(.02, 300).then(a.remove)));
      await X.both(T.hug, async () => { const q = X.at(-5, 5.7, 'train'); X.cam(-4.6, 4.6, 11, 'train'); yel.face(q); for (let i = 1; i <= 3; i++) await yel.move(yel.x + (q.x - yel.x) / (4 - i), 0, yel.z + (q.z - yel.z) / (4 - i), 330, 1); yel.yaw = -.75; await yel.move(P.x + 1.2, 0, P.z + .15, 260, .3); X.love(P.x + .5, 2.6, P.z + .5); S.giggle(); P.anim = 'cheer'; await m.nap(900); P.anim = 'idle'; });

      // 4. hồ sơn tròn cho xe tắm
      const o4 = pick(['square', 'triangle']); let far = 0;
      { const q = X.at(12, -.1, 'train'); car.x = q.x; car.z = q.z; }
      await m.choose({ key: 'circle', label: 'Go to the circle', at: 'train', gap: 9.4, options: [{ ok: true, k: 'circle', build: p => p.at(0, 0, -3.9, 0, pool('circle')) }, { ok: false, k: o4, build: p => p.at(0, 0, o4 === 'square' ? -3.9 : -4.2, 0, pool(o4)) }], explain: o => NAME[o.k],
        ask: async again => { if (!again) { const q = X.at(0, 8.2, 'train'); yel.move(q.x, 0, q.z, 600, 1.2).then(() => { yel.yaw = PI; }).catch(() => {}); await Promise.all([pop(), m.say(T.bath)]); } await m.say(T.askPool); }, after: () => { far = P.x < TR.x ? -1 : 1; } });
      X.lock(); const px = far * 4.7, O = X.at(px, .6, 'train'), pl = m.prop(pool('circle'), O.x, 0, O.z, { shadow: false }); const kx = px > 0 ? px - 5.6 : px + 5.6; { const q = X.at(kx + 1.9, 6.2, 'train'); yel.x = q.x; yel.z = q.z; yel.face(O); } X.pal(kx - 2.2, 6.9, 'train'); X.cam(-1.6, 1.8, 20, 'train', 2.4, .42); await X.stand(kx, 6.4, 'train', Math.atan2(px - kx, -5.8));
      S.honk(); car.anim = 'still'; yel.anim = 'dance';
      await X.both(T.dive, async () => { await car.squash(.6, 380); S.boing(); const x0 = car.x, z0 = car.z, y0 = car.yaw; await m.tween(1200, u => { car.x = x0 + (O.x - x0) * u; car.z = z0 + (O.z - z0) * u; car.y = -.35 * u + sin(u * PI) * 5.5; car.g.rotation.x = u * PI * 2; car.yaw = y0 + (.35 - y0) * u; }); car.g.rotation.x = 0; X.spray(O.x, .6, O.z, 'yellow', 14, 4.6); car.paint(R2); m.tween(500, u => { pl.g.scale.set(1 + sin(u * PI) * .12, 1, 1 + sin(u * PI) * .12); }).catch(() => {}); await car.squash(.55, 420); later(200, () => X.spray(O.x, .8, O.z, 'yellow', 8, 3)); await m.tween(700, u => { car.yaw = .35 + u * PI * 2; }); car.yaw = .35; });
      const V = C.who('ntrain'); await X.both(T.shake, async () => { const q = X.at(px, 4.4, 'train'); await car.move(q.x, 0, q.z, 600, 2); car.anim = 'shake'; for (let i = 0; i < 3; i++) { X.spray(car.x, 1.4, car.z, 'yellow', 8, 3.6); await m.nap(330); } const b = m.prop(p => p.ball(0, 0, 0, .34, XC.COL.yellow, { seg: 10 }), car.x, 1.6, car.z, { shadow: false }); await b.move(V.x + .75, 1.75, V.z + 1, 700, 4); b.remove(); car.anim = 'idle'; });
      S.clunk(); X.cam(-12.6, 4.6, 7.5, 'train', 1.5, .22, .75); V.anim = 'cheer'; X.spray(V.x + .8, 1.8, V.z + 1.1, 'yellow', 7, 1.5); V.yaw = .8;
      // sơn dính vào vòi: gắn thẳng lên đầu bác Voi để đi theo mọi cử động
      const sp = new C.Paint(); for (const [x, y, z, r] of [[.09, -.11, .8, .15], [.23, -.12, .87, .15], [.37, -.07, .9, .15], [.49, .03, .9, .15], [.55, .15, .88, .16], [.36, .36, .56, .12], [-.3, .62, .52, .15], [.02, .3, .62, .1]]) sp.ball(x, y, z, r, XC.COL.yellow, { seg: 9 });
      const sm = sp.mesh(), wash = () => { sm.removeFromParent(); sm.traverse(k => k.geometry && k.geometry.dispose()); }; V.v.J.head.add(sm); m.clean(wash);
      S.giggle(); await m.say(T.nose); V.anim = 'idle';

      // lái chiếc xe đã có màu vàng về khoe, Vàng ngồi trên nắp xe
      X.free(); pl.move(O.x, -1.5, O.z, 600).then(() => pl.remove()).catch(() => {}); car.g.visible = false; car.anim = 'still'; yel.anim = 'idle'; const rd = X.ride(2, { x: car.x, z: car.z }, car.yaw, T.on2), c2 = C.W.garage[C.W.garage.length - 1]; S.boing(); yel.on(c2.g, 0, 1.38, 1.15, 0); rd.catch(() => {}); await rd;
      await m.rings([corner], { ry: PI / 2 }); await m.go('build', { icon: '👷‍♀️' });

      // ---- kết: mũ kỹ sư, Vàng đi ngủ, mưa xanh biển và đám mây xám
      X.lock(); wash(); const e = X.at(2.4, 1.6); car.x = c2.g.position.x; car.z = c2.g.position.z; car.yaw = c2.yaw; car.paint(R2); car.g.visible = true; X.hush(c2); yel.on(car.g, 0, 1.38, 1.15, 0); X.pal(-6.2, 6.8); X.cam(-3.6, 3, 17, undefined, 2.2, .36);
      const B = C.who('nbuild'); await Promise.all([X.stand(-3.6, 6), m.tween(900, u => { car.x += (e.x - car.x) * u; car.z += (e.z - car.z) * u; car.yaw += (-.45 - car.yaw) * u; })]); S.honk(); P.yaw = -1; B.anim = 'cheer';
      await X.both(T.hat, async () => { const h = m.prop(helmet, B.x + .6, 2.6, B.z + .4, { shadow: false }); m.tween(1100, u => { h.g.rotation.y = u * PI * 4; }).catch(() => {}); await h.move(P.x, 2.3, P.z, 1100, 2.6); h.remove(); m.carry({ build: helmet }); S.magic(); P.yaw = 0; P.anim = 'cheer'; await m.nap(700); P.anim = 'idle'; }); B.anim = 'idle';
      X.cam(-.6, 3.8, 14); await X.both(T.sleep, async () => { const w = local(car, 0, 1.15); yel.down(w.x, 1.38, w.z); yel.yaw = 0; await yel.squash(1.35, 700); S.boing(); await Promise.all([yel.move(w.x, 1.2, w.z, 600, 2), yel.grow(.12, 600)]); yel.remove(); X.spray(w.x, 1.4, w.z, 'yellow', 7, 1.8); car.paint(R2, { sleep: true }); await car.squash(1.25, 400); });
      // vài giọt mưa xanh biển rơi trúng mũi xe đang ngủ
      const wet = [], plop = async (x, z, y = 0, s = 1) => { const q = X.at(x, z), r = m.prop(rain, q.x, 13, q.z, { shadow: false, s }); await r.move(q.x, y, q.z, 700); r.remove(); S.splash(); if (!y) wet.push(m.prop(p => XC.splat(p, 'blue', .55 * s), q.x, .09, q.z, { shadow: false })); else X.spray(q.x, y + .4, q.z, 'blue', 6, 1.5); };
      X.cam(-.6, 3.4, 16, undefined, 2.6); await X.both(T.rain, async () => { const l = [[-7.6, 3.4], [6.8, 5.8], [-1, 2.4], [7.4, 1], [.4, 8.4]]; await Promise.all(l.map(async (a, i) => { await m.nap(i * 260); await plop(a[0], a[1], 0, 1.2); })); await plop(1.7, 3, 1.4, 1.1); car.paint(R2); S.honk(); await car.hop(.8, 380); });
      const u0 = X.at(5, 7.4); wet.push(m.prop(p => XC.splat(p, 'blue', 1.7), u0.x, .07, u0.z, { shadow: false })); X.free(); await m.go(u0, { say: T.touch, r: 1.6, icon: '💧' }); X.lock(); m.jump(); X.spray(P.x, .4, P.z, 'blue', 12, 3); await m.nap(500);
      // mây xám ló ra sau nhà khối màu rồi trôi vội đi
      const cq = X.at(-8.6, -13), cl = X.cloud(cq.x, cq.z, { y: 6, s: 1.25 }); X.pal(.9, 9.6); X.cam(-.4, 3.4, 22, undefined, 4.3, .22); P.yaw = PI; await X.both(T.cloud, async () => { await cl.move(cq.x, 9.6, cq.z, 900); await m.nap(600); S.thunder(); const a = X.at(-5.6, 1); await cl.move(a.x, 6.6, a.z, 900, 1.5); });
      P.yaw = PI * .8; car.yaw = .2; await X.both(T.why, async () => { const a = X.at(26, 0), fx = cl.x; cl.yaw = .9; let k = 0; await m.tween(3800, u => { cl.x = fx + (a.x - fx) * u; if (u * 6 > k + 1 && k < 4) { k++; const r = m.prop(rain, cl.x, 6, cl.z + .6, { shadow: false }); r.move(cl.x, 0, cl.z + .6, 500).then(() => r.remove()).catch(() => {}); } }); });
      P.yaw = 0; X.cam(.6, 5.2, 17);
    },
    lines: () => [...Object.values(T), ...Object.values(NAME), ...SQ.slice(1).map(EN)] });
})();


// Truyện "Cỗ xe cầu vồng", chặng 3: Trốn tìm. Giọt Xanh Biển rủ cả rừng chơi trốn tìm, bé đội mũ thám tử lần theo dấu chân. Dạy on / under.
// Bạn nhím ngủ nướng trong túi, táo dính lên lưng nhím, "cái mũ" trên đống rơm, ba cái gối kê dưới… boing! Hết chặng: mây xám rơi một giọt nước mắt.
(function () {
  const C = G.CITY, XC = C.XC, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fffaf0', SUN = '#ffd23f', RED = '#ff4d5e', WOOD = '#c98a4b', WOOD2 = '#a86f38', HAY = '#f3c550', HAY2 = '#d99f2f', BLUE = XC.COL.blue;

  // ---------- đồ vật, vẽ quanh gốc, mặt hướng +z
  const apple = (p, x = 0, y = 0, z = 0, s = 1) => p.at(x, y, z, 0, q => { for (const k of [-1, 1]) q.ball(k * .16, .5, 0, .46, RED, { seg: 11, sy: .95 }); q.cyl(0, .88, 0, .05, .3, '#7a5236', { seg: 5, rz: -.25 }); q.ball(.24, 1.08, 0, .2, '#63c74d', { seg: 7, sy: .4, sz: .6, rz: .4 }); q.ball(-.3, .7, .3, .09, '#ffffff', { seg: 6, sy: 1.5 }); }, s);
  const chair = p => { const c = '#5ec8c0', d = '#3fa39c'; p.soft(0, 1.4, 0, 2, .22, 1.7, c, { b: .1 }); for (const a of [-1, 1]) { for (const b of [-1, 1]) p.box(a * .85, 0, b * .7, .2, 1.45, .2, d); p.box(a * .85, 1.5, -.74, .2, 1.55, .2, d); } for (const y of [2.05, 2.6]) p.soft(0, y, -.74, 1.9, .34, .18, c, { b: .08 }); };
  const table = p => { p.soft(0, 1.95, 0, 4, .24, 2.1, WOOD, { b: .1 }); for (let i = -2; i <= 2; i++) p.box(i * .32, 2.17, 0, .33, .05, 2.14, i % 2 ? '#ffffff' : RED, { flat: 1 }); for (const a of [-1, 1]) { for (const b of [-1, 1]) p.box(a * 1.75, 0, b * .8, .24, 2, .24, WOOD2); p.box(a * 1.75, .5, 0, .16, .18, 1.6, WOOD2); } };
  // túi ngủ xanh biển chấm trắng, phồng phồng
  const bag = p => { p.ball(0, .66, 0, .85, BLUE, { seg: 16, sy: .8, sz: .85 }); p.cyl(0, 1.22, 0, .3, .16, SUN, { seg: 12 }); p.cyl(0, 1.34, 0, .16, .34, BLUE, { r2: .42, seg: 12 }); for (const [x, y, z] of [[-.4, .7, .56], [.32, .92, .5], [.1, .45, .68], [-.12, 1.08, .4], [.62, .55, .4]]) p.ball(x, y, z, .11, '#ffffff', { seg: 7, sz: .5 }); };
  // đống rơm bắc cầu: hai chân, một thanh ngang, ở giữa trống nên nhìn thấy bên dưới. Mặt trên cao 2.95
  const bale = (p, x, y, z, w, d = 1.6) => { p.soft(x, y, z, w, .98, d, HAY, { b: .12 }); for (const k of w > 2 ? [-1.2, 0, 1.2] : [0]) p.box(x + k, y - .01, z, .12, 1.01, d + .04, '#e8604c', { flat: 1 }); for (let i = 0; i < w * 3; i++) p.box(x - w / 2 + .2 + i * .33, y + .2 + (i * 37 % 10) * .06, z + d / 2, .26, .05, .04, HAY2, { flat: 1, rz: (i % 3 - 1) * .5 }); };
  const mound = (p, y) => { p.ball(0, y, 0, .85, HAY, { seg: 10, sy: .28, sz: .75 }); for (let i = 0; i < 9; i++) p.box(cos(i * .7) * .62, y + .08, sin(i * .7) * .42, .5, .06, .06, i % 2 ? HAY2 : '#ffe08a', { ry: i * 1.3, rz: .3 }); };
  const stack = p => { for (const s of [-1, 1]) { bale(p, s * 1.6, 0, 0, 1.3); bale(p, s * 1.55, .98, 0, 1.25); } bale(p, 0, 1.96, 0, 4.4); };
  // chóp nhọn đúng bằng chóp đầu của giọt Xanh Biển, nên trông như cái mũ
  const HS = 1.3, tip = (p, y) => p.at(0, y, 0, 0, q => { q.cyl(0, 0, 0, .47, .44, BLUE, { r2: .2, seg: 16, flat: 1 }); q.cyl(0, .42, 0, .2, .34, BLUE, { r2: .03, seg: 10, flat: 1 }); }, HS);
  const pillow = (p, c = '#ff9fc4') => { p.soft(0, 0, 0, 2, .62, 1.5, c, { b: .29 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.ball(a * .92, .31, b * .67, .15, '#ffffff', { seg: 7 }); for (const x of [-.5, 0, .5]) p.box(x, .59, 0, .16, .05, 1.1, '#ffffff', { flat: 1 }); };
  const PCOL = ['#ff9fc4', '#ffd23f', '#b48cff'], PIL = '<svg viewBox="0 0 100 100" style="width:40px;height:40px"><path d="M12 28Q50 16 88 28Q98 50 88 74Q50 86 12 74Q2 50 12 28Z" fill="#ff9fc4" stroke="#2b2140" stroke-width="5"/><path d="M34 26V76M50 24V78M66 26V76" stroke="#fff" stroke-width="6"/></svg>';
  const feather = p => { p.ball(0, 0, 0, .3, '#ffffff', { seg: 6, sy: .3, sz: .5 }); };
  // mũ thám tử (gốc ở vành mũ) và kính lúp vàng
  const deer = p => { const c = '#b9814c', d = '#8a5a34'; p.raw(new p.T.SphereGeometry(.68, 18, 9, 0, PI * 2, 0, PI / 2), 0, 0, 0, 1, .92, 1.02, c); for (let i = 0; i < 4; i++) p.raw(new p.T.TorusGeometry(.685, .035, 4, 18, PI), 0, 0, 0, 1, .92, 1.02, i % 2 ? '#ffe2ac' : d, { ry: i * PI / 4, flat: 1 }); p.cyl(0, -.03, 0, .7, .12, d, { seg: 20 }); for (const s of [-1, 1]) p.ball(0, .02, s * .74, .4, c, { seg: 12, sy: .16, sz: .85, rx: s * .15 }); for (const s of [-1, 1]) p.ball(s * .2, .68, 0, .2, RED, { seg: 8, sy: .6, sz: .5, rz: s * .4 }); p.ball(0, .67, .02, .1, RED, { seg: 7 }); };
  const lens = p => { const g = '#ffcf33'; p.ring(0, 1.5, 0, .78, .17, g, { seg: 24 }); p.cyl(0, 1.5, -.04, .7, .08, '#c9f0ff', { rx: PI / 2, seg: 20, flat: 1 }); p.box(-.25, 1.62, .07, .14, .5, .03, '#ffffff', { rz: -.6, flat: 1 }); p.cyl(0, .5, 0, .13, .3, '#fff0a0', { seg: 9 }); p.cyl(0, -.25, 0, .2, .8, g, { r2: .16, seg: 10 }); };

  // ---------- các bạn thú
  // nhím: st { sleep, n: số táo trên lưng, bum: đói meo }
  const hog = (st = {}) => p => {
    const F = '#ffe3c2', S = '#8a5f45', S2 = '#6d4833'; p.ball(0, .85, -.12, .92, S, { seg: 14, sy: .92 }); p.ball(0, .72, .3, .74, F, { seg: 14, sy: .9 });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r; i++) { const e = .1 + r * .36, a = PI + (i - (8 - r) / 2) * (.42 + r * .05); p.at(0, .85, -.12, a, q => q.cone(0, sin(e) * .8, cos(e) * .8, .17, .5, (r + i) % 2 ? S : S2, { seg: 5, rx: PI / 2 - e })); }
    for (let i = 0; i < 6; i++) p.cone(-.6 + i * .24, 1.42 - Math.abs(i - 2.5) * .09, .32, .13, .4, i % 2 ? S : S2, { seg: 5, rz: (2.5 - i) * .22, rx: .15 });
    for (const s of [-1, 1]) { p.ball(s * .6, 1.28, .22, .18, S, { seg: 8, sz: .6 }); p.ball(s * .6, 1.28, .3, .1, '#ffb3c4', { seg: 7, sz: .6 }); p.ball(s * .33, .1, .5, .2, S, { seg: 8, sy: .6, sz: 1.4 }); p.ball(s * .72, .62, .52, .16, S, { seg: 8 }); p.ball(s * .45, .72, .9, .12, '#ff9fb2', { seg: 6, sz: .5 }); }
    p.cone(0, .8, .9, .24, .42, F, { seg: 10, rx: PI / 2 }); p.ball(0, .82, 1.36, .15, INK, { seg: 8 });
    if (st.sleep) { for (const s of [-1, 1]) for (let j = -2; j <= 2; j++) p.box(s * .3 + j * .07, .94 + j * j * .016, .99 - Math.abs(s * .3 + j * .07) * .25, .09, .055, .06, INK, { flat: 1, rz: j * .22 }); p.cyl(0, 1.38, .1, .52, .2, '#ffffff', { seg: 14, rx: -.1 }); p.cone(0, 1.5, .08, .46, 1.15, BLUE, { seg: 12, rz: -.5 }); p.ball(.6, 2.45, .08, .22, '#ffffff', { seg: 8 }); }
    else XC.eyes(p, .97, .98, .29, .12); XC.mouth(p, .52, .99, .22, st.sad ? -1 : 1);
    [[-.55, 1.35, -.5], [.55, 1.35, -.5], [0, 1.62, -.35]].slice(0, st.n || 0).forEach(([x, y, z]) => apple(p, x, y, z, .72));
  };
  const frog = p => { const c = '#6fd04f'; for (const s of [-1, 1]) { p.ball(s * .56, .28, -.05, .34, c, { seg: 9, sy: .8, sz: 1.2 }); p.ball(s * .5, .1, .4, .2, '#5bbd3e', { seg: 7, sy: .4, sz: 1.4 }); p.ball(s * .32, 1.62, .2, .25, c, { seg: 9 }); p.ball(s * .32, 1.65, .34, .17, '#ffffff', { seg: 8 }); p.ball(s * .32, 1.65, .46, .09, INK, { seg: 7 }); p.ball(s * .46, 1.12, .52, .11, '#ff9fb2', { seg: 6, sz: .5 }); } p.ball(0, .55, 0, .6, c, { seg: 14 }); p.ball(0, .48, .28, .42, '#e4f9c4', { seg: 10 }); p.ball(0, 1.18, .08, .62, c, { seg: 14, sy: .75 }); XC.mouth(p, 1, .66, .5, 1); };
  const hen = hat => p => { const W = '#fff6ea', K = '#e8dcc8'; for (const s of [-1, 1]) { p.cyl(s * .28, 0, 0, .07, .4, '#ff9f43', { seg: 5 }); p.ball(s * .28, .06, .14, .2, '#ff9f43', { seg: 7, sy: .3, sz: 1.4 }); p.ball(s * .72, 1, -.05, .4, K, { seg: 9, sy: .75, sz: 1.2 }); } p.ball(0, 1, 0, .82, W, { seg: 14, sy: .85, sz: 1.12 }); for (let i = -1; i < 2; i++) p.ball(i * .22, 1.55, -.85, .25, i ? K : W, { seg: 7, sy: 1.8, rx: -.5 }); p.ball(0, 1.85, .42, .5, W, { seg: 12, sy: 1.1 }); p.cone(0, 1.82, .84, .16, .4, '#ffb52e', { seg: 6, rx: PI / 2 }); p.ball(0, 1.55, .92, .13, RED, { seg: 6, sy: 1.4 }); XC.eyes(p, 1.98, .86, .22, .1); if (hat) p.at(0, 0, .4, 0, q => tip(q, 2.22)); else for (let i = -1; i < 2; i++) p.ball(0, 2.42 - Math.abs(i) * .07, .44 - i * .24, .19, RED, { seg: 7 }); };

  // vật trong câu hỏi: đang nhúc nhích. w: lắc mạnh hay nhẹ
  const wob = (p, x, y, z, f, w = 1) => p.part(x, y, z, f, (g, t) => { const k = Math.max(0, sin(t * 1.7 + x)) * w; g.rotation.z = sin(t * 17) * .13 * k; g.scale.set(1 + sin(t * 5) * .04, 1 + sin(t * 5 + PI) * .05, 1); });
  const bagTable = on => p => { p.at(0, 0, -3, 0, table); wob(p, 0, on ? 2.2 : 0, -2.75, bag); };
  const hatHay = on => p => { p.at(0, 0, -3, 0, q => { stack(q); mound(q, on ? 2.95 : .12); }); wob(p, 0, on ? 2.98 : .16, -3 + (on ? 0 : .15), q => tip(q, 0)); };

  const T = {
    hat: 'Con đội mũ thám tử vào nào!', peek: 'Hi hi hi! Ai cười sau cái lều thế nhỉ?', feet: 'Dấu chân xanh biển! Mình đi theo nhé.',
    askBag: EN('Find the bag under the table!'), under: EN('Under the table!'), hog: 'Ối! Trong túi là bạn nhím ngáy khò khò!', wake: 'Bụp! Nhím dậy rồi, bụng đói sôi ùng ục.',
    askApple: EN('Find the apples on the chairs!'), chair: EN('On the chair!'), roll: 'Táo nặng quá, nhím lăn lông lốc!', tell: 'Xanh Biển chạy sang nông trại rồi, nhím bảo thế.',
    on: 'Thám tử lên xe nào!', follow: 'Ơ, đám mây xám cứ bay theo xe mình.', arrive: 'Hi hi hi! Ai cười ở đống rơm thế?',
    askHat: EN('Find the hat on the hay!'), hay: EN('On the hay!'), found: 'A! Không phải mũ, là đầu của Xanh Biển!', plan: 'Ôi, cao quá! Mình kê gối cho bạn nhảy nhé.',
    askPil: EN('Get three pillows!'), three: EN('Three pillows under Blue!'), jump: 'Một, hai, ba, nhảy! Tưng tưng tưng!', sneeze: 'Lông gối bay vào mũi gà: ách xì!',
    hug: 'Xanh Biển ở trên nóc xe! Con lại ôm xe nào.', melt: 'Màu xanh biển chảy khắp cửa xe rồi!', beep: 'Bíp bíp! Xe vui quá, nhún nhảy luôn!', prize: 'Tặng con kính lúp vàng của thám tử!',
    askCloud: EN('Go under the cloud!'), tear: 'Tõm! Giọt nước mắt rơi trúng đầu con.', why: 'Sao bạn mây buồn thế nhỉ?', bye: 'Mây bay về phía xưởng vẽ mất rồi.',
  };
  const SAY = { bagOn: EN('On the table.'), appleUnder: EN('Under the chair.'), hatUnder: EN('Under the hay.') }, PILS = ['', 'One pillow.', 'Two pillows.', 'Three pillows.', 'Four pillows.', 'Five pillows.', 'Six pillows.'];

  C.mission({ id: 'xecauvong3', after: 'xecauvong2', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Giọt Xanh Biển trốn tìm', icon: '🔍', giver: 'ncamp', levels: 1, total: 4,
    story: h => [`${h} ơi, giọt Xanh Biển rủ mình trốn tìm!`, 'Con làm thám tử, đi tìm giúp mình nhé?'], end: 'Thám tử nhí giỏi quá! Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, W = C.W, X = XC.kit(m, 'camp'), S = XC.sound, note = (...a) => XC.tone([[0, ...a]]), first = XC.first, F = 'farm'; X.clear();
      const pr = (f, x, y, z, b, o) => { const q = X.at(x, z, b); return m.prop(f, q.x, y, q.z, o); }, ac = (f, x, z, b, o) => { const q = X.at(x, z, b); return X.actor(f, q.x, q.z, o); };
      const mv = (a, x, y, z, b, ms, arc) => { const q = X.at(x, z, b); return a.move(q.x, y, q.z, ms, arc); }, puff = (x, y, z, c = '#ffffff', n = 7, r = 1.6) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, q = m.prop(p => p.ball(0, 0, 0, .34, c, { seg: 7 }), x, y, z, { shadow: false }); q.move(x + cos(a) * r, y + .7, z + sin(a) * r * .6, 500).catch(() => {}); m.tween(520, u => q.g.scale.setScalar(Math.max(.01, 1 - u))).then(() => q.remove()).catch(() => {}); } };
      m.clean(() => { P.anim = 'idle'; }); const tickOn = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
      // góc máy cố định lúc bé tự đi: bé chạy ra quá r mét quanh (x, z) thì máy quay lại theo bé
      const watch = (x, z, r, cam) => { let out = false; cam(); return tickOn(() => { const o = Math.hypot(P.x - x, P.z - z) > r; if (o !== out) { out = o; if (o) m.shot(null); else cam(); } }); };
      const block = (x, z, r, b) => { const s = { ...X.at(x, z, b), r }; C.addSolid(s); const off = () => { s.off = true; for (const [, l] of W.hash) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } const j = W.solids.indexOf(s); if (j >= 0) W.solids.splice(j, 1); }; m.clean(off); return off; };
      const stick = (f, h, x, y, z, k = 1) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); g.scale.setScalar(k); h.add(g); m.clean(() => { g.removeFromParent(); g.traverse(k => k.geometry && k.geometry.dispose()); }); return g; }, wear = () => { stick(deer, C.hero.a.rig.head, 0, .34, -.03).rotation.x = -.14; }, grip = () => { stick(lens, C.hero.a.rig.armR, 0, -.3, .14, .42).rotation.x = .5; };

      // 1. mở: xe đợi ở bìa rừng, bé đội mũ thám tử, Xanh Biển thò đầu sau lều rồi chạy biến, dấu chân hiện ra từng cái một
      X.lock(); const car = (() => { const q = X.at(-10, 9.6); return X.car(first(2), q.x, q.z, { ry: .75 }); })();
      X.pal(4.8, 9.4); X.cam(2.2, 6, 11); await X.stand(2, 8.4, 'camp', .1);
      { const h = pr(deer, 2, 5.6, 8.4, 'camp', { shadow: false }); await X.both(T.hat, async () => { await h.move(P.x, 1.75, P.z, 700); h.remove(); wear(); G.sfx('star'); puff(P.x, 2.4, P.z, SUN, 6, 1.2); }); }
      const bl = ac(p => XC.drop(p, 'blue'), 9.6, -5.4, 'camp', { s: 1.25 }); X.cam(4.4, 3.2, 19, 'camp', 2, .38);
      S.giggle(); await X.both(T.peek, async () => { await mv(bl, 10.4, 0, -1.6, 'camp', 600, 1.6); S.giggle(); await bl.hop(.9, 380); await bl.hop(.9, 380); await m.nap(300); S.boing(); await mv(bl, 9.4, 0, -5.6, 'camp', 420, 1); bl.remove(); });
      const TRACK = [[9.4, .6], [7.9, 2.6], [6, 4.2], [3.8, 5.4], [1.4, 6.2], [-1, 7.2]]; X.cam(3, 4.5, 17, 'camp', 1.6, .5); const steps = [];
      await X.both(T.feet, async () => { for (let i = 0; i < TRACK.length; i++) { const [x, z] = TRACK[i], [nx, nz] = TRACK[i + 1] || [-3.4, 8.2], f = pr(p => XC.feet(p, 'blue'), x, .04, z, 'camp', { ry: Math.atan2(nx - x, nz - z), s: 1.35, shadow: false }); steps.push(f); note(300 + i * 60, .12, 'sine', .14, 520 + i * 60); await m.tween(170, u => f.g.scale.setScalar(.01 + 1.35 * u)); } });
      // bé đi ngang dấu chân nào thì dấu đó nhún và kêu "chụt"
      const offFeet = tickOn(t => { for (const f of steps) { if (f.hit == null && Math.hypot(P.x - f.x, P.z - f.z) < 1.3) { f.hit = t; note(520 + Math.random() * 200, .1, 'sine', .12, 900); } if (f.hit != null) { const u = Math.min(1, (t - f.hit) / .5); f.g.scale.setScalar(1.35 * (1 + sin(u * PI) * .45)); } } });
      X.free(); await m.go(X.at(-1, 7.2), { r: 1.8, icon: '👣' }); offFeet(); steps.forEach(f => f.remove());

      // 2. cái túi nào nhúc nhích ở DƯỚI bàn?
      await m.choose({ key: 'under-table', label: 'Find the bag under the table', gap: 8.4, options: [{ ok: true, build: bagTable(false) }, { ok: false, build: bagTable(true) }], ask: T.askBag, explain: SAY.bagOn, after: T.under });
      X.lock(); const sx = P.x < C.blocks.camp.x ? -1 : 1, bx = sx * 4.2, tables = [pr(table, bx, 0, 1.5, 'camp'), pr(table, -bx, 0, 1.5, 'camp')], b1 = ac(bag, bx, 1.75, 'camp', { anim: 'shake' }), b2 = ac(bag, -bx, 1.75, 'camp', { y: 2.2, shadow: false });
      X.pal(bx - sx * 6.6, 6.6); X.cam(bx - sx * .8, 3.2, 12, 'camp', 1.5, .3); await X.stand(bx - sx * 3.6, 5.4, 'camp', sx * 2.3);
      await mv(b1, bx, 0, 4.4, 'camp', 600, .3); const st = { sleep: 1 }, h = ac(hog(st), bx, 4.4, 'camp', { s: .1, ry: -sx * .35, sr: 1.1 }), HZ = () => ({ x: h.x + sin(h.yaw) * 1.75, z: h.z + cos(h.yaw) * 1.75 });
      await X.both(T.hog, async () => { b1.remove(); G.sfx('pop'); puff(h.x, .8, h.z, BLUE, 8, 2); await h.grow(1.35, 300); await h.squash(.7, 300); });
      const nz = HZ(), bub = m.prop(p => { p.ball(0, 0, 0, .5, '#bfeaff', { seg: 16 }); p.ball(-.17, .2, .4, .1, '#ffffff', { seg: 7 }); }, nz.x, 1.1, nz.z, { shadow: false }); bub.g.scale.setScalar(.1);
      { for (const [a, b] of [[.1, .9], [.9, .4], [.4, 1.5]]) { b > a ? note(120, .5, 'sawtooth', .07, 75) : note(420, .4, 'sine', .06, 260); await Promise.all([m.tween(720, u => { const k = a + (b - a) * u; bub.g.scale.setScalar(k); bub.g.position.set(nz.x + sin(h.yaw) * k * .4, 1.24 + k * .12, nz.z + cos(h.yaw) * k * .4); }), h.grow(b > a ? 1.45 : 1.32, 700)]); } }
      // bong bóng nổ, nhím giật mình, túi bên kia cũng giật mình: ếch phóng vèo ra
      bub.remove(); G.sfx('pop'); puff(nz.x, 1.4, nz.z, '#bfeaff', 9, 1.8); st.sleep = 0; st.sad = 1; h.look(hog(st)); X.cam(0, 3, 17, 'camp', 1.8, .38);
      await X.both(T.wake, async () => { b2.remove(); const fr = ac(frog, -bx, 1.75, 'camp', { y: 2.2, s: 1.2 }); await Promise.all([h.hop(2, 480), fr.hop(1.6, 480)]); note(150, .22, 'square', .08, 95); fr.face(X.at(-bx * 3, 6)); mv(fr, -sx * 15, 0, 5, 'camp', 1300, 4.5).then(() => fr.remove()).catch(() => {}); await h.squash(.8, 300); note(95, .5, 'sawtooth', .08, 60); h.anim = 'shake'; await m.nap(500); h.anim = 'idle'; });
      tables.forEach(t => t.remove()); X.pal(null);

      // 3. nhặt táo ở TRÊN ghế; quả ở DƯỚI ghế thì để lại
      { h.yaw = 0; const q = X.at(0, .9); h.x = q.x; h.z = q.z; } const item = (ok, i) => { const nut = {}, o = { ok, y: 3.4, nut }; o.build = p => { chair(p); p.part(0, ok ? 1.62 : .04, ok ? .1 : .3, q => apple(q, 0, 0, 0, 1.12), (g, t) => { nut.g = g; g.rotation.z = sin(t * 3 + i * 2) * .1; }); }; return o; };
      await m.collect({ key: 'on-chair', label: 'Find the apples on the chairs', items: [item(true, 0), item(true, 1), item(true, 2), item(false, 3)], spots: [[-7.2, 6.4], [-3.4, 3.4], [3.4, 3.4], [7.2, 6.4]].map(a => X.at(...a)), shot: { ...X.at(0, 6.8), y: 1.6, yaw: 0, dist: 20, pitch: .52 }, ask: T.askApple, explain: SAY.appleUnder,
        found: async o => { const c = o.nut.g.parent.position, x = c.x, z = c.z; m.prop(chair, x, 0, z); const a = m.prop(p => apple(p, 0, 0, 0, 1.05), x, 1.6, z + .1, { shadow: false }); await X.both(T.chair, async () => { await a.move(h.x, 1.9, h.z - .4, 650, 2.6); a.remove(); st.n = (st.n || 0) + 1; st.sad = 0; h.look(hog(st)); G.sfx('pop'); await h.squash(.72, 280); }); } });
      X.lock(); X.cam(0, 2.6, 12, 'camp', 1.6, .34); X.pal(-6, 7.6); await X.stand(-3.8, 6.2, 'camp', 2.4);
      h.anim = 'dance'; S.giggle(); await m.tween(1000, u => { h.yaw = u * PI * 2; }); h.yaw = 0; await mv(h, 0, 0, 5.4, 'camp', 520, 1.4);
      // cuộn tròn lăn một vòng quanh sân: xoay quanh tâm người, không quanh bàn chân
      h.anim = 'still'; const roll = async (dx, turns, ms) => { const x0 = h.x, R = .95 * h.s, a0 = h.g.rotation.z; await m.tween(ms, u => { const a = a0 - turns * 2 * PI * u; h.g.rotation.z = a; h.x = x0 + dx * u + sin(a) * R; h.y = R - cos(a) * R; h.g.position.set(h.x, h.y + .14, h.z); }); h.x = x0 + dx; h.y = 0; h.g.rotation.z = 0; };
      X.cam(1, 3, 15, 'camp', 1.6, .36); await X.both(T.roll, async () => { S.boing(); await roll(4.8, 2, 1000); S.clunk(); await h.squash(.7, 240); await roll(-4.8, -2, 1000); await h.squash(.6, 260); }); h.anim = 'idle';
      const cl = (() => { const q = X.at(4.6, -13); return X.cloud(q.x, q.z, { y: 1 }); })(), RAIN = p => { XC.cloud(p); for (let i = 0; i < 5; i++) p.part(-1.2 + i * .6, 0, 0, q => q.ball(0, 0, 0, .13, '#6fd0f7', { seg: 6, sy: 1.6 }), (g, t) => { const u = (t * .9 + i * .37) % 1; g.position.y = .2 - u * 4.6; g.scale.setScalar(u > .92 ? .01 : 1); }); };
      X.cam(.6, 1.8, 20, 'camp', 3, .3); await X.both(T.tell, async () => { h.yaw = -.9; await h.hop(.8, 380); await mv(cl, 4.6, 8.4, -11.5, 'camp', 1300); await m.nap(700); await mv(cl, 4.6, 1, -13, 'camp', 700); });

      // 4. lái xe sang nông trại, mây xám lẽo đẽo bay theo
      X.free(); cl.look(RAIN); const go0 = { x: car.x, z: car.z }; { const y0 = car.yaw; await m.tween(500, u => { car.yaw = y0 + (-.75 - y0) * u; }); } car.remove(); const c1 = await X.ride(2, go0, -.75, T.on);
      { cl.x = P.x + 7; cl.z = P.z - 7; cl.y = 6; } let l0 = C.now; const offCl = tickOn(t => { const k = 1 - Math.exp(-Math.min(.1, t - l0) * 2.5), go = P.car ? P.v * .4 : 0; l0 = t; cl.x += (P.x + 4.6 + sin(P.yaw) * go - cl.x) * k; cl.z += (P.z - 5.6 + cos(P.yaw) * go - cl.z) * k; cl.y += (4 - cl.y) * k; });
      const nc = { x: C.road(3), z: C.road(1) }; m.nap(1400).then(() => m.say(T.follow)).catch(() => {}); await m.rings([{ x: nc.x + 2, z: nc.z }, { x: nc.x - 20, z: nc.z - 2.2 }], { ry: PI / 2 });
      const hays = [-1, 1].map(s => pr(p => { stack(p); mound(p, .12); mound(p, 2.95); }, s * 4.2, 0, 1.5, F)); await m.go(F, { icon: '🌾' });

      // 5. cái mũ ở TRÊN đống rơm
      X.lock(); X.hush(c1); offCl(); cl.x += 60; const cr = (() => { const q = X.at(-10.4, 8.4, F); return X.car(first(2), q.x, q.z, { ry: .7 }); })(), offCar = block(-10.4, 8.4, 2.3, F);
      X.pal(3.4, 9.4, F); X.cam(0, 4.4, 20, F, 2, .36); const sit = X.stand(0, 8.6, F, PI); sit.catch(() => {}); S.giggle(); await X.both(T.arrive, async () => { for (let i = 0; i < 4; i++) { const g = hays[i % 2].g; await m.tween(320, u => { g.rotation.z = sin(u * PI * 4) * .05; g.position.y = .14 + sin(u * PI) * .18; }); if (i === 1) S.giggle(); } hays.forEach(q => { q.g.rotation.z = 0; }); }); await sit; hays.forEach(q => q.remove());
      await m.choose({ key: 'on-hay', label: 'Find the hat on the hay', at: F, gap: 8.4, options: [{ ok: true, build: hatHay(true) }, { ok: false, build: hatHay(false) }], ask: T.askHat, explain: SAY.hatUnder, after: T.hay });
      X.lock(); const hx = (P.x < C.blocks.farm.x ? -1 : 1), tx = hx * 4.2, tw = pr(p => { stack(p); mound(p, 2.95); }, tx, 0, 1.5, F), tw2 = pr(p => { stack(p); mound(p, .12); }, -tx, 0, 1.5, F), b = ac(p => tip(p, 0), tx, 1.5, F, { y: 2.98, anim: 'still', shadow: false }), hat2 = pr(p => tip(p, 0), -tx, .16, 1.65, F, { shadow: false });
      X.pal(tx + hx * 2.9, 5.2, F); X.cam(tx - hx * 1.4, 2.6, 14, F, 2.6, .28); await X.stand(tx - hx * 3.6, 5.6, F, hx * 2.4);
      await X.both(T.found, async () => { await m.tween(700, u => { b.g.rotation.z = sin(u * 30) * .12; }); b.g.rotation.z = 0; S.boing(); b.look(p => XC.drop(p, 'blue')); b.s = .4; await Promise.all([b.grow(HS, 320), b.move(b.x, 2.98, b.z, 500, 1.8)]); await b.squash(.6, 260); puff(b.x, 3.1, b.z, HAY, 8, 1.8); b.anim = 'dance'; S.giggle(); });
      // cái mũ kia: bạn gà mái đội, chui ra "cục tác"
      const he = ac(hen(true), -tx, 3.2, F, { s: .1, sr: 1 }); X.cam(0, 3.4, 18, F, 2.2, .34); hat2.remove(); await he.grow(1.1, 260); [0, 1, 2].forEach(i => XC.tone([[i * 150, i === 2 ? 760 : 520, i === 2 ? .3 : .08, 'square', .06, i === 2 ? 540 : 480]])); await mv(he, -tx + hx * .6, 0, 4.8, F, 700, 1.4); he.yaw = hx * .5;
      X.cam(tx - hx * 1.2, 2.6, 14, F, 2.7, .28); b.anim = 'shake'; await X.both(T.plan, async () => { X.spray(b.x, 4.6, b.z + .5, '#9be0fb', 6, 1.6); await m.nap(500); await b.squash(.8, 400); await m.nap(900); });

      // 6. ba cái gối kê ở DƯỚI
      tw2.remove(); await mv(he, -tx, 0, -.6, F, 900, 1.6); he.yaw = hx * .5; { const q = X.at(tx, -.2, F); tw.g.position.z = q.z; b.z = q.z; } const offs = [block(tx - 1.2, -.2, 1.3, F), block(tx + 1.2, -.2, 1.3, F), block(-tx, -.6, 1, F), offCar];
      await m.count({ key: 'pillows-3', label: 'Get three pillows', at: F, n: 3, item: { icon: PIL, build: p => p.at(0, .1, 0, .3, q => pillow(q)) }, ask: T.askPil, explain: g => EN(PILS[g]) });
      X.lock(); offs.forEach(f => f()); X.pal(tx - hx * 7.4, 8.4, F); X.cam(tx - hx * 2, 3.7, 16, F, 2.5, .32); await X.stand(tx - hx * 3.4, 7.4, F, hx * 2.4); b.anim = 'idle';
      const PX = tx, PZ = 3, ps = PCOL.map(c => m.prop(p => pillow(p, c), P.x, 2.4, P.z, { shadow: false })); await X.both(T.three, async () => { for (let i = 0; i < 3; i++) { const q = X.at(PX, PZ, F); await ps[i].move(q.x, i * .56, q.z, 480, 2); ps[i].g.rotation.y = (i - 1) * .14; note(392 * [1, 1.25, 1.5][i], .16, 'sine', .16); } });
      // boing, boing, rồi vọt lên nóc xe
      { const q = X.at(-hx * 3.6, 2.6, F); cr.yaw = Math.atan2(q.x - cr.x, q.z - cr.z); X.cam(hx * .5, 3.6, 20, F, 3.1, .3); S.honk(); he.yaw = hx * 1.4; mv(he, hx * 8, 0, 4.4, F, 1000, 5).then(() => { he.yaw = -hx * .5; }).catch(() => {}); await cr.move(q.x, 0, q.z, 1000); cr.yaw = hx * .55; }
      const puffs = (n, y) => { const q = X.at(PX, PZ, F); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 1.4 + (i % 4) * .9, f = m.prop(feather, q.x, y, q.z, { shadow: false, ry: a }), x = q.x + cos(a) * r, z = q.z + sin(a) * r * .8; f.move(x, y + 1.6 + (i % 3) * .8, z, 420).then(() => f.move(x + sin(a) * .8, .1, z + .4, 2200)).then(() => f.remove()).catch(() => {}); } };
      const press = k => m.tween(260, u => ps.forEach((q, i) => { q.g.scale.y = 1 - sin(u * PI) * k; q.g.scale.x = q.g.scale.z = 1 + sin(u * PI) * k * .25; q.g.position.y = .14 + i * .56 * (1 - sin(u * PI) * k); }));
      await X.both(T.jump, async () => { await mv(b, PX, 1.68, PZ, F, 620, 2.2); S.boing(); puffs(5, 1.6); await Promise.all([press(.6), b.squash(.45, 260)]); await b.hop(3.2, 760); S.boing(); puffs(7, 1.6); await Promise.all([press(.75), b.squash(.35, 260)]); await m.tween(20, () => {}); const u0 = b.yaw; await Promise.all([b.hop(5.2, 1050), m.tween(1050, u => { b.yaw = u0 + u * PI * 4; })]); S.boing(); puffs(16, 1.6); await press(.8); });
      const RF = { x: cr.x - sin(cr.yaw) * 1.28, z: cr.z - cos(cr.yaw) * 1.28 }; { const p0 = b.yaw; await Promise.all([b.move(RF.x, 2.5, RF.z, 950, 4), m.tween(950, u => { b.yaw = p0 + (cr.yaw - p0) * u; })]); } S.clunk(); await Promise.all([cr.squash(.6, 320), b.squash(.55, 320)]);
      // gà mái hít phải lông gối
      X.cam(hx * 3.6, 3.4, 15, F, 2, .32); await X.both(T.sneeze, async () => { he.anim = 'shake'; await he.grow(1.35, 900); note(900, .16, 'square', .09, 200); puffs(10, 1); he.look(hen(false)); const ht = m.prop(p => tip(p, 0), he.x, 2.6, he.z, { shadow: false }); ht.move(he.x + hx * 3, 7, he.z - 3, 700).then(() => ht.move(he.x + hx * 4, 0, he.z - 3, 600)).then(() => ht.remove()).catch(() => {}); he.anim = 'idle'; await Promise.all([he.grow(1.1, 200), mv(he, hx * 9.8, 0, 4.4, F, 520, 1.4)]); });

      // 7. ôm xe: Xanh Biển tan thành màu, chảy xuống cửa xe
      const FX = cr.x + sin(cr.yaw) * 3.1, FZ = cr.z + cos(cr.yaw) * 3.1; X.free(); X.pal(hx * 2.4, 6.6, F); const offW = watch(FX, FZ, 8, () => X.cam(-hx * 1.4, 4.4, 17, F, 1.9, .42)); b.anim = 'dance'; await m.go({ x: FX, z: FZ }, { say: T.hug, r: 1.8, icon: '💙' }); offW();
      X.lock(); b.anim = 'idle'; X.pal(hx * 2.4, 6.6, F); { const lx = -hx * 3.6 + hx * 4, a = X.stand(lx, 5.8, F, -hx * 2.1); X.cam(-hx * 2.6, 3, 11.5, F, 1.7, .34); await a; } X.love(cr.x - hx * 2.2, 2.6, cr.z + 1); P.anim = 'cheer';
      const side = (s, l, y) => { const c = cos(cr.yaw), n = sin(cr.yaw); return [cr.x + c * s + n * l, y, cr.z - n * s + c * l]; };
      await X.both(T.melt, async () => {
        const down = []; S.splash(); const y0 = b.y; await Promise.all([m.tween(900, u => { b.sq = 1 - .75 * u; b.y = y0 - .3 * u; b.s = HS * (1 + .25 * u); }), (async () => { for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, l = -1.1 + (i >> 1) * .42, d = m.prop(p => p.ball(0, 0, 0, .24, BLUE, { seg: 8, sy: 1.5 }), ...side(s * .5, -1.2, 2.5), { shadow: false }); down.push(d.move(...side(s * 1.12, l, 1.2), 420, .5).then(() => d.move(...side(s * 1.2, l, .2), 480)).then(() => d.remove())); down[i].catch(() => {}); if (i % 2) await m.nap(90); } })()]);
        cr.paint(first(3)); S.magic(); const [ax, , az] = side(0, 0, 0); const sp = m.prop(p => XC.splat(p, 'blue', 2.3), ax, .02, az, { shadow: false }); void sp; await m.tween(400, u => { b.s = Math.max(.01, HS * 1.25 * (1 - u)); }); b.remove(); X.spray(ax, 1.6, az, 'blue', 12, 3.4); await Promise.all(down); await cr.hop(1.2, 480); await cr.squash(.75, 260); });
      P.anim = 'idle'; cr.anim = 'dance'; S.honk(); he.anim = 'dance'; await m.say(T.beep); S.honk();
      m.carry({ build: lens }); G.sfx('win'); X.cam(hx * .2, 5, 11, F, 2.2, .32); P.yaw = 0; await m.say(T.prize); cr.anim = 'idle'; he.anim = 'idle';
      m.carry(null); grip();          // kính lúp nhỏ lại, bé cầm ở tay

      // 8. mây xám đậu trên đầu cả nhà, một giọt nước mắt rơi "tõm"
      cl.look(p => XC.cloud(p)); const CX = hx * 2.4, CZ = 8.6; { const q = X.at(-hx * 16, 0, F); cl.x = q.x; cl.z = q.z; cl.y = 9; } C.shadow(cl.g, 2.6); X.free(); X.pal(CX - hx * 3.4, CZ + .6, F); const at8 = X.at(CX, CZ, F), offC = watch(at8.x, at8.z, 9, () => X.cam(0, 5.4, 21, F, 4.4, .4)); S.thunder(); await mv(cl, CX, 7.4, CZ, F, 1700);
      await m.go(at8, { say: T.askCloud, r: 1.8, icon: '☁️' }); offC();
      X.lock(); X.pal(CX - hx * 3.4, CZ + .6, F); X.cam(CX, CZ - .6, 15.5, F, 4.1, .16); await X.stand(CX, CZ + .7, F, 0);
      await mv(cl, CX, 6.1, CZ, F, 600); const tr = m.prop(p => { p.ball(0, .3, 0, .34, '#6fd0f7', { seg: 12 }); p.cone(0, .46, 0, .27, .6, '#6fd0f7', { seg: 12 }); p.ball(-.12, .38, .26, .08, '#ffffff', { seg: 6 }); }, cl.x + .5, 6.7, cl.z + 1.05, { shadow: false }); tr.g.scale.setScalar(.2);
      await m.tween(700, u => { tr.g.scale.setScalar(.2 + .8 * u); }); await tr.move(P.x, 2.3, P.z, 640); tr.remove(); X.spray(P.x, 2.6, P.z, '#6fd0f7', 12, 2.4); m.jump(); await m.say(T.tear);
      P.yaw = PI; await X.both(T.why, async () => { cl.anim = 'shake'; await m.nap(700); cl.anim = 'float'; await cl.squash(.8, 500); }); P.yaw = hx * .8;
      X.cam(1.5, 5, 21, F, 3.6, .3); await X.both(T.bye, async () => { cl.yaw = .7; await mv(cl, 26, 11, 2, F, 2600); }); P.yaw = 0;
    },
    lines: () => [...Object.values(T), ...Object.values(SAY), ...PILS.slice(1).map(EN)] });
})();


// Truyện "Cỗ xe cầu vồng" của Bean, chặng 4 (kết): Hoạ sĩ nhí. in / out: mũ trong hộp, lông vũ trong hộp, sơn trong xô.
// Xanh Lá nằm trong bụng Mây Con. Cù cho mây cười thì Xanh Lá bật ra; bốn giọt vẽ cầu vồng tặng mây, mây hoá trắng, cỗ xe đủ màu về tay bé.
(function () {
  const C = G.CITY, V = C.XC, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), COL = V.COL, KS = V.ORDER;
  const INK = '#2b2140', CREAM = '#fffaf0', GRAPE = '#8f6ae0', SUN = '#ffd23f', PINK = '#ff9fb2', PAPER = '#dfa765', INNER = '#8a5a34', WOOD = '#e9b06a', TIN = '#d5dfeb';
  const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

  // ---------- Mây Con nhiều nét mặt. o: { f: 'sad' | 'hold' nhịn cười | 'laugh' | 'happy', k: 0 xám tới 1 trắng, belly: 1 bụng xanh lá, 2 thấy cả hai mắt Xanh Lá }
  const arcEyes = (p, y, z, up) => { for (const s of [-1, 1]) for (let j = -2; j <= 2; j++) p.box(s * .38 + j * .085, y - j * j * .026 * up, z, .12, .075, .06, INK, { flat: 1, rz: -j * .24 * up }); };
  const may = (p, o = {}) => {
    const f = o.f || 'sad', k = o.k || 0, c = mix('#a9b0c4', '#ffffff', k), top = mix('#c6ccdb', '#ffffff', k), u = o.belly ? .44 : 0, z = o.belly ? .96 : .97;
    for (const [x, y, q, r] of [[0, 1.05, 0, 1.05], [-1.05, .8, 0, .78], [1.05, .8, 0, .78], [-.55, 1.5, -.1, .68], [.6, 1.55, -.1, .74], [0, .6, .1, .85], [-1.6, .6, 0, .42], [1.6, .6, 0, .42]]) p.ball(x, y, q, r, c, { seg: 14, top });
    if (f === 'laugh') arcEyes(p, 1.24 + u, z, 1); else if (f === 'hold') arcEyes(p, 1.12 + u, z, -1); else V.eyes(p, 1.1 + u, z, .36, .15);
    for (const s of [-1, 1]) p.ball(s * (f === 'hold' ? .66 : .74), .84 + u * .9, .84, f === 'hold' ? .27 : .17, PINK, { seg: 9, sz: .5 });
    if (f === 'laugh') { p.ball(0, .76 + u, z + .03, .29, '#8e2f4a', { seg: 12, sy: .85, sz: .35 }); p.ball(0, .65 + u, z + .1, .17, '#ff8fa5', { seg: 8, sy: .55, sz: .35 }); }
    else if (f === 'hold') p.box(0, .76 + u, z + .06, .26, .08, .08, INK, { flat: 1 }); else V.mouth(p, .74 + u, z + .04, .46, f === 'happy' ? 1 : -1);
    if (f === 'sad') { p.ball(.54, .82 + u * .9, 1.03, .1, '#6fd0f7', { seg: 7, sy: 1.5 }); for (const s of [-1, 1]) p.box(s * .38, 1.38 + u, z - .03, .34, .07, .06, INK, { flat: 1, rz: -s * .35 }); }
    if (o.belly) p.part(0, .52, .52, q => { q.ball(0, 0, 0, .8, COL.green, { seg: 16, sz: .85, top: '#8df08a' }); q.ball(-.3, .3, .5, .1, '#ffffff', { seg: 6 }); if (o.belly > 1) { V.eyes(q, .06, .64, .24, .11); V.mouth(q, -.2, .67, .28, 1); } }, (g, t) => { const s = 1 + sin(t * 4.2) * .13; g.scale.set(s, s, s); });
  };

  // ---------- mũ nồi hoạ sĩ, cọ vẽ, giọt màu đội mũ cầm cọ
  const beret = p => { p.cyl(0, -.08, 0, .46, .18, '#6b4fc0', { r2: .5, seg: 14 }); p.ball(-.08, .2, 0, .74, GRAPE, { seg: 16, sy: .4, rz: .14 }); p.cyl(-.13, .44, 0, .05, .24, '#6b4fc0', { seg: 6, rz: .2 }); p.ball(-.19, .72, 0, .13, SUN, { seg: 8 }); };
  const brush = (p, c = '#ffe9bd') => { p.cyl(0, 0, 0, .1, 1.35, '#3f6fe0', { r2: .19, seg: 8 }); p.cyl(0, .3, 0, .16, .16, SUN, { seg: 8 }); p.cyl(0, 1.35, 0, .23, .4, '#aab6c8', { r2: .3, seg: 10 }); p.cyl(0, 1.75, 0, .3, .3, c, { r2: .4, seg: 10, flat: 1 }); p.cone(0, 2.05, 0, .4, .75, c, { seg: 10, flat: 1 }); };
  const giot = (p, k, o = {}) => { V.drop(p, k, o.hat ? { hat: beret } : {}); if (o.brush) p.at(.82, .32, .3, 0, q => brush(q, o.dip ? COL[k] : undefined), .78); };
  // ---------- hộp giấy mở nắp; vật trong hộp ló ra ngoài, vật ngoài hộp nằm hẳn dưới đất
  const crate = p => {
    p.box(0, .02, 0, 2, .1, 1.5, INNER, { flat: 1 }); for (const s of [-1, 1]) { p.box(0, 0, s * .75, 2.1, 1.05, .1, PAPER); p.box(s * 1, 0, 0, .1, 1.05, 1.5, PAPER); p.box(s * 1.24, .93, 0, .55, .08, 1.5, '#f0c184', { rz: -s * .5 }); }
    p.box(0, .8, .98, 2, .08, .5, '#f0c184', { rx: .5 }); p.box(0, .1, .81, .5, .5, .04, CREAM, { flat: 1 }); p.ball(0, .35, .83, .15, '#ff7a6b', { seg: 8, sz: .3 });
  };
  const hatIn = p => { crate(p); p.part(0, 1.02, 0, q => q.at(0, 0, 0, 0, beret, 1.35), (g, t) => { g.rotation.z = sin(t * 3) * .12; g.position.y = 1.02 + Math.abs(sin(t * 3)) * .16; }); };
  const hatOut = p => { p.at(-.85, 0, -.35, 0, crate); p.part(1.55, .13, .75, q => q.at(0, 0, 0, 0, beret, 1.35), (g, t) => { g.rotation.z = sin(t * 3) * .07; }); };
  // lông vũ: phiến lá dẹt màu hồng, sống lông trắng, có khía hai bên; lying: nằm bẹp dưới đất
  const quill = (p, lie) => {
    const T = p.T, n = 18, P = [], N = [], I = [], hw = v => .56 * Math.pow(sin(PI * Math.pow(v, .62)), .8) * (1 - (Math.floor(v * 18) % 4 === 3 ? .3 : 0));
    for (let i = 0; i <= n; i++) { const v = i / n, y = .5 + v * 2.1, w = Math.max(.01, hw(v)); for (const [x, z] of [[-w, 0], [0, .12], [w, 0]]) { P.push(lie ? y : x, lie ? z + .5 - x * .62 : y, lie ? x * .8 + z : z); N.push(0, lie ? 1 : .3, lie ? .3 : 1); } if (i < n) for (const k of [0, 1]) { const a = i * 3 + k; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a, a + 3, a + 1, a + 1, a + 3, a + 4); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, 0, 0, 0, 1, 1, 1, '#ff6fb1', { flat: 1, top: lie ? undefined : '#ffb3d8' });
    if (lie) p.cyl(-.1, .6, .1, .07, 2.6, '#ffffff', { r2: .03, seg: 6, rz: -PI / 2, flat: 1 }); else p.cyl(0, -.1, .1, .07, 2.6, '#ffffff', { r2: .03, seg: 6, flat: 1 });
  };
  const feaIn = p => p.at(0, 0, -1.9, 0, () => { crate(p); p.part(0, .3, 0, q => q.at(0, 0, 0, 0, k => quill(k), 1.25), (g, t) => { g.rotation.z = sin(t * 2.6) * .2; }); });
  const feaOut = p => p.at(-1.5, 0, -2, 0, () => { crate(p); p.part(1.65, 0, .35, q => q.at(0, 0, 0, 0, k => quill(k, 1), 1.25), (g, t) => { g.rotation.y = sin(t * 2.6) * .1; }); });
  // ---------- xô sơn bốn màu: đứng đầy sơn, hoặc nằm lăn và sơn đổ hết ra ngoài
  const bail = (p, y, r) => p.raw(new p.T.TorusGeometry(r, .06, 5, 14, PI), 0, y, 0, 1, .75, 1, '#8794a8', { rx: -.9 });
  const pail = p => {
    p.cyl(0, 0, 0, .92, 1.9, CREAM, { r2: 1.25, seg: 20 }); p.cyl(0, .55, 0, 1.03, .45, GRAPE, { r2: 1.12, seg: 20, open: 1 }); p.ring(0, 1.9, 0, 1.25, .1, TIN, { rx: PI / 2, seg: 20 }); bail(p, 1.85, 1.25);
    V.BANDS.forEach((k, i) => { p.raw(new p.T.CylinderGeometry(1.2, 1.2, .14, 7, 1, false, i * PI / 2 + PI / 4, PI / 2), 0, 1.9, 0, 1, 1, 1, COL[k], { flat: 1 }); const a = -.75 + i * .5; p.ball(sin(a) * 1.2, 1.6 - (i % 2) * .2, cos(a) * 1.2, .19, COL[k], { seg: 8, sy: 1.9 + (i % 2) * .7, sz: .6, ry: a }); });
  };
  const bubbles = p => p.part(0, 2, 0, q => V.BANDS.forEach((k, i) => { const a = i * PI / 2 + PI / 2; q.ball(sin(a) * .6, 0, cos(a) * .6, .24 + (i % 2) * .07, COL[k], { seg: 9 }); }), (g, t) => { g.position.y = 2 + sin(t * 3.4) * .1; g.scale.y = 1 + sin(t * 3.4) * .25; });
  const pailIn = p => p.at(0, 0, -2, 0, () => { pail(p); bubbles(p); });
  const pailOut = p => {
    p.at(-1.7, 0, -2.2, -.35, q => { q.cyl(-1.1, 1.05, 0, .92, 1.9, CREAM, { r2: 1.25, seg: 20, rz: -PI / 2 }); q.cyl(-.55, 1.05, 0, 1.03, .45, GRAPE, { r2: 1.12, seg: 20, open: 1, rz: -PI / 2 }); q.cyl(.8, 1.05, 0, 1.17, .04, INNER, { seg: 20, rz: -PI / 2, flat: 1 }); q.ring(.82, 1.05, 0, 1.23, .1, TIN, { ry: PI / 2, seg: 20 }); });
    [['red', .9, -2.5, .85], ['yellow', 1.8, -1.5, .8], ['green', 2.6, -2.5, .7], ['blue', .8, -1, .62]].forEach(([k, x, z, r], i) => p.at(x, .02 + i * .012, z, i, q => V.splat(q, k, r)));
  };
  // ---------- dải cầu vồng vẽ dần từ trái sang phải (chỉ số tam giác xếp theo chiều vẽ, nên chỉ cần tăng số tam giác được vẽ)
  const SEG = 44, bandGeo = (T, r, w) => {
    const Q = [], N = [], I = [], M = 8; for (let i = 0; i <= SEG; i++) for (let j = 0; j <= M; j++) { const a = PI * (1 - i / SEG), t = j / M * 2 * PI, k = r + cos(t) * w / 2; Q.push(cos(a) * k, sin(a) * k, sin(t) * w * .42); N.push(cos(a) * cos(t), sin(a) * cos(t), sin(t)); if (i < SEG && j < M) { const b = i * (M + 1) + j, c = b + M + 1; I.push(b, b + 1, c, b + 1, c + 1, c); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(Q, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  };
  const puff = p => { for (const [x, y, z, r] of [[0, .55, .1, .95], [-1, .4, .15, .7], [1.05, .42, .1, .74], [.35, 1.05, -.1, .7], [-.5, .9, 0, .62]]) p.ball(x, y, z, r, '#ffffff', { seg: 11 }); };
  const star = (p, c = SUN) => { for (let i = 0; i < 5; i++) p.cone(0, 0, 0, .17, .42, c, { seg: 4, rz: i * 2 * PI / 5, flat: 1 }); p.ball(0, 0, 0, .17, c, { seg: 7, flat: 1 }); };
  const song = () => V.tone([[0, 523], [220, 659], [440, 784], [660, 1047], [1000, 880], [1220, 1047], [1440, 1319], [1900, 1175], [2120, 1319], [2340, 1568]].map(([t, f], i) => [t, f, i === 9 ? .9 : .32, 'triangle', .13]));

  const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'], many = n => EN(n === 1 ? 'One brush.' : `${NUM[n]} brushes.`);
  const T = {
    in: EN('In the box!'), out: EN('Out of the box!'), hats: 'Mũ hoạ sĩ trốn trong hộp rồi!', askHat: EN('Find the hats in the boxes!'), feet: 'Ơ, dấu chân xanh lá kìa! Mình đi theo nhé!',
    on: 'Con lên xe nào! Các giọt màu ngồi cùng con.', splash: 'Tõm! Vũng sơn xanh lá! Sắp tới rồi!',
    see: 'Ơ, bạn mây ngồi trong đài phun nước!', belly: 'Bụng mây phập phồng, màu xanh lá kìa!', need: 'Mình lấy lông vũ cù mây nhé!', askFea: EN('Find the feather in the box!'),
    tick: EN('Tickle, tickle, tickle!'), hold: 'Mây nhịn cười, phồng má lên rồi. Cù nữa đi con!', pop: 'Há há há! Phụt! Xanh Lá bật ra rồi!',
    why: 'Mây thì thầm: Mình chưa bao giờ có cầu vồng.', came: 'Mây buồn, nên các giọt màu tới chơi với mây đó.', gift: 'Mình vẽ cầu vồng tặng mây nhé!', askBr: EN('Get four brushes!'), four: EN('One, two, three, four!'),
    askPail: EN('Find the paint in the bucket!'), pailOut: EN('Out of the bucket!'), jump: EN('In the bucket!'), go: EN('One, two, three, go!'),
    bow: 'Cầu vồng đầu tiên của mây!', white: 'Mây hoá trắng, cười toe rồi!', hug: 'Mây muốn ôm con. Con chạy tới nhé!', thanks: 'Mây ôm con thật chặt. Cám ơn bạn của mình!',
    full: 'Xanh Lá về xe. Xe đủ màu rồi!', town: 'Cả phố ra vẫy tay với con kìa!', mine: 'Xe cầu vồng tặng con đó! Con lái nhé!', last: 'Cầu vồng ở lại với cả phố mình rồi!',
  };

  C.mission({ id: 'xecauvong4', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Cầu vồng tặng mây', icon: '🌈', giver: 'nart', after: 'xecauvong3', levels: 1, total: 4,
    story: h => [`${h} ơi, xe chỉ còn thiếu màu xanh lá thôi!`, 'Con làm hoạ sĩ nhí, đi tìm Xanh Lá nhé?'], end: 'Cám ơn hoạ sĩ nhí! Bạn nào buồn, mình rủ chơi cùng nhé!',
    steps: async m => {
      const X = V.kit(m, 'art'), P = C.player, W = C.W, S = V.sound, L = 'plaza', at = (x, z) => X.at(x, z), pl = (x, z) => X.at(x, z, L), say = t => m.say(t, 'may'), D = {}; X.clear();
      const both = async (t, f) => { const a = say(t), b = f(); a.catch(() => {}); b.catch(() => {}); await a; await b; }, soft = p => { p.catch(() => {}); return p; };
      // giọt màu ngồi trên xe thật, rồi nhảy xuống lại
      const SEAT = { red: [0, 1.36, 1.5], yellow: [-.72, 1.38, -1.85], blue: [.72, 1.38, -1.85], green: [0, 2.5, -1.28] }, sit = (c, k) => { const a = D[k]; a.s = .56; a.anim = 'idle'; a.on(c.g, ...SEAT[k]); }, off = (k, q) => { const a = D[k]; a.down(q.x, 0, q.z); a.yaw = 0; a.s = 1; };
      const dress = (k, o) => D[k].look(p => giot(p, k, o));

      // ===== 1. sân xưởng vẽ: Đỏ nhảy vào hộp, nhảy ra; mũ hoạ sĩ trốn trong hộp
      X.lock(); { const q = at(8.4, 1.2); D.xe = X.car(V.first(3), q.x, q.z, { ry: -.55 }); } ['red', 'yellow', 'blue'].forEach((k, i) => { const q = at(-3.4 + i * 3.2, 1.1); D[k] = X.drop(k, q.x, q.z, { sr: .85 }); });
      const bx = m.prop(crate, at(1.4, 5.4).x, 0, at(0, 5.4).z, { sr: 1.4 }); X.pal(-7.4, 7); X.cam(0, 3, 16, 'art', 1.8, .42); await X.stand(-4.8, 6.6, 'art', 2.2); S.honk();
      await both(T.in, async () => { await D.red.move(bx.x, .14, bx.z, 750, 3); S.giggle(); await D.red.squash(.6); await D.red.hop(.5, 350); });
      await both(T.out, async () => { const q = at(-1.8, 5.8); S.boing(); await D.red.move(q.x, 0, q.z, 750, 3); await D.red.squash(.6); });
      bx.remove(); soft(D.red.move(at(-3.4, 0).x, 0, at(0, 1.1).z, 700, 1.5)); const SP = [[-7.4, 5.4], [-2.4, 7.2], [2.9, 5.6], [7.6, 7.4]].map(a => at(...a)), nm = m.npc('nart');
      if (nm) nm.anim = 'cheer'; X.cam(-2.5, 4, 21, 'art', 1.8, .5); await both(T.hats, () => Promise.all(SP.map(async (q, i) => { await m.nap(i * 160); const h = m.prop(beret, nm ? nm.x : q.x, 2, nm ? nm.z : q.z, { s: 1.35 }); S.boing(); await h.move(q.x, .3, q.z, 900, 5); h.remove(); }))); if (nm) nm.anim = 'idle';
      let n1 = 0; const hatted = ['red', 'yellow', 'blue'];
      await m.collect({ key: 'hat-in', label: 'Find the hats in the boxes', items: [0, 1, 2].map(() => ({ ok: true, y: 3, build: hatIn })).concat({ ok: false, y: 3, build: hatOut }), spots: SP, ask: T.askHat, explain: () => T.out,
        found: () => both(T.in, async () => { const k = hatted[n1++], a = D[k], h = m.prop(beret, P.x, 2.6, P.z, { s: 1.3, shadow: false }); await h.move(a.x, 1.35, a.z, 700, 2.4); h.remove(); S.magic(); dress(k, { hat: 1 }); await a.squash(.6); a.anim = 'dance'; }) });
      // dấu chân xanh lá chạy ra phố
      X.lock(); X.pal(-6.4, 8.4); X.cam(0, 6, 18, 'art', 1.6, .5); soft(X.stand(-4.2, 8.6, 'art', 1.2)); await both(T.feet, async () => { for (let i = 0; i < 6; i++) { const q = at(3 - i * .55, 4 + i * 2.1); m.prop(p => V.feet(p, 'green'), q.x, 0, q.z, { ry: -.26, shadow: false }); G.sfx('pop'); await m.nap(230); } });

      // ===== 2. lái xe ra quảng trường, tõm vào vũng sơn xanh lá
      const RD = i => C.road(i), PU = { x: RD(4), z: RD(3) }; m.prop(p => V.splat(p, 'green', 2.6), PU.x, -.1, PU.z, { shadow: false }); const mc = { ...pl(0, -3.75) }, ma = X.actor(p => may(p, { belly: 1 }), mc.x, mc.z, { y: .85, s: 1.1, shadow: false });
      const q0 = at(5.5, 6); D.xe.remove(); X.free(); const go1 = X.ride(3, q0, 0, T.on), c1 = W.garage[W.garage.length - 1]; for (const k of hatted) sit(c1, k); await go1; await m.rings([{ x: RD(4), z: RD(5) }], { ry: PI / 2 }); await m.rings([PU]);
      X.spray(P.x, .6, P.z, 'green', 14, 4); S.splash(); c1.g.scale.y = .8; soft(m.tween(350, u => { c1.g.scale.y = .8 + u * .2; })); soft(say(T.splash)); await m.rings([{ x: RD(3), z: RD(3) }], { ry: PI / 2 }); await m.go(L, { icon: '⛲' });

      // ===== 3. bạn mây ngồi trong đài phun nước, bụng xanh lá phập phồng
      X.lock(); X.hush(c1); const CP = pl(11.2, -2), ROW = { red: [-8.4, .3], yellow: [-6.5, -.2], blue: [6.5, -.2], green: [8.4, .3] }, home = (k, ms = 700) => { const q = pl(...ROW[k]); return D[k].move(q.x, 0, q.z, ms, 1.8); };
      const xe = X.car(V.first(3), CP.x, CP.z, { ry: -.6 }); hatted.forEach(k => { off(k, pl(...ROW[k])); D[k].anim = 'idle'; D[k].face(ma); });
      X.pal(-5.8, 2.6); X.cam(0, -2, 15, L, 2, .34); await X.stand(-3.8, 1.5, L, 2.5); await say(T.see); m.shot({ ...pl(-1.1, -2.6), y: 1.1, yaw: 0, dist: 12.5, pitch: .26 });
      await both(T.belly, async () => { S.giggle(); await ma.squash(.82, 500); S.giggle(); await ma.squash(.82, 500); }); X.cam(0, -2, 14.5, L, 2, .34); hatted.forEach(k => { D[k].yaw = 0; D[k].anim = 'dance'; }); await say(T.need); hatted.forEach(k => { D[k].anim = 'idle'; });
      await m.choose({ key: 'feather-in', label: 'Find the feather in the box', at: L, gap: 8.6, options: [{ ok: true, build: feaIn }, { ok: false, build: feaOut }], shot: { ...pl(0, 7.4), dist: 17.8 }, ask: T.askFea, explain: () => T.out, after: async () => { m.carry({ build: p => p.at(0, -.6, 0, 0, k => quill(k), 1.1) }); S.magic(); await say(T.in); } });

      // cù ba lần: bên này, bên kia, rồi chính giữa
      const tickle = async (x, z, f, belly, big) => { X.cam(0, -1.4, 17, L, 1.8, .46); X.pal(x < 0 ? -7 : 7.2, 3.2); await m.go(pl(x, z), { r: 1.7, icon: '🪶' }); X.lock(); P.yaw = Math.atan2(ma.x - P.x, ma.z - P.z); ma.look(p => may(p, { belly, f })); S.giggle(); ma.anim = 'shake'; await ma.grow(big, 350); };
      soft(say(T.tick)); while (P.frozen) C.freeze(false); await tickle(-4.6, -1.6, 'laugh', 2, 1.12); for (let i = 0; i < 2; i++) { S.giggle(); await ma.squash(.8, 380); } ma.anim = 'idle';
      while (P.frozen) C.freeze(false); await tickle(4.6, -1.6, 'hold', 2, 1.3); await say(T.hold); while (P.frozen) C.freeze(false);
      await tickle(0, -.7, 'hold', 2, 1.45); m.carry(null); soft(say(T.pop)); ma.look(p => may(p, { belly: 2, f: 'laugh' })); S.boing(); await ma.squash(.7, 400); G.burst(innerWidth / 2, innerHeight * .45);
      { X.spray(ma.x, 1.4, ma.z + 1, 'green', 16, 5); const q = pl(3.2, 1); D.green = X.drop('green', ma.x, ma.z + 1, { y: .8, s: .4, sr: .85 }); ma.look(p => may(p, { f: 'laugh', k: .12 })); ma.anim = 'idle'; soft(ma.grow(1, 900)); soft(D.green.grow(1, 700)); await D.green.move(q.x, 0, q.z, 1100, 5); S.splash(); await D.green.squash(.4, 350); D.green.anim = 'dance'; await m.nap(900); }

      // ===== 4. vì sao mây buồn; ai cũng thương mây
      D.green.anim = 'idle'; ma.look(p => may(p, { f: 'sad' })); X.pal(-7.8, 1.8); X.cam(0, -1.6, 13, L, 1.8, .3); await X.stand(-5.9, 1.2, L, 2.2); await Promise.all([[-1.6, .1], [-3.6, .1], [1.6, .1], [3.6, .1]].map((a, i) => { const k = ['yellow', 'red', 'blue', 'green'][i], q = pl(...a); return D[k].move(q.x, 0, q.z, 600, 1).then(() => D[k].face(ma)); }));
      await both(T.why, async () => { for (let i = 0; i < 2; i++) { const t = m.prop(p => { p.ball(0, 0, 0, .17, '#6fd0f7', { seg: 9 }); p.cone(0, .06, 0, .14, .32, '#6fd0f7', { seg: 8 }); }, ma.x + .55, 1.5, ma.z + 1.15, { shadow: false }); await t.move(ma.x + .6, .75, ma.z + 1.5, 700); t.remove(); V.tone([[0, 700, .16, 'sine', .12, 380]]); await m.nap(300); } });
      await both(T.came, async () => { for (let i = 0; i < 5; i++) { if (i < 4) soft(D[KS[i]].hop(.8, 380)); X.love(ma.x - 2 + i, 2.2 + (i % 2) * .5, ma.z + 1.6); await m.nap(180); } });
      ma.look(p => may(p, { f: 'happy', k: .2 })); S.magic(); KS.forEach(k => { D[k].yaw = 0; D[k].anim = 'dance'; }); { const h = m.prop(beret, P.x, 3.4, P.z, { s: 1.3, shadow: false }); soft(h.move(D.green.x, 1.4, D.green.z, 700, 2).then(() => { h.remove(); dress('green', { hat: 1 }); })); } await say(T.gift); await Promise.all(KS.map(k => { D[k].anim = 'idle'; return home(k); }));
      await m.count({ key: 'brush-4', label: 'Get four brushes', at: L, n: 4, spread: 7, item: { icon: '🖌️', build: p => brush(p) }, ask: T.askBr, explain: got => many(got),
        after: () => both(T.four, async () => { X.cam(0, 2, 18, L, 1.8, .42); for (const k of KS) { const b = m.prop(p => brush(p), P.x, 2.4, P.z, { shadow: false }); await b.move(D[k].x + .7, .4, D[k].z, 480, 2.6); b.remove(); dress(k, { hat: 1, brush: 1 }); G.sfx('star'); soft(D[k].hop(1, 350)); } }) });

      // ===== 5. xô sơn: cả bốn bạn nhảy vào nhúng cọ
      let pk = null; await m.choose({ key: 'paint-in', label: 'Find the paint in the bucket', at: L, gap: 9, options: [{ ok: true, build: pailIn }, { ok: false, build: pailOut }], shot: { ...pl(0, 7.4), dist: 17.8 }, ask: T.askPail, explain: () => T.pailOut, after: async () => { pk = { x: P.x, z: P.z }; } });
      X.lock(); const sx = pk.x < pl(0, 0).x ? -4.5 : 4.5, bk = X.actor(p => { pail(p); bubbles(p); }, pl(sx, 0).x, pl(0, 2.5).z, { sr: 1.6, anim: 'still' }), BZ = 2.4; X.pal(3.2, 8.6); X.cam(0, 2.4, 19, L, 2.4, .4); soft(X.stand(1, 8.4, L, PI)); { const q = pl(-8.2, 3.6); S.boing(); await bk.move(q.x, 0, q.z, 900, 2.6); }
      await both(T.jump, async () => { for (const k of KS) { D[k].face(bk); await D[k].move(bk.x, 1.2, bk.z, 620, 3.6); X.spray(bk.x, 2.1, bk.z, k, 9, 2.4); D[k].g.visible = false; dress(k, { hat: 1, brush: 1, dip: 1 }); soft(bk.squash(.75, 260)); await m.nap(120); } });
      // bay lên! mỗi bạn kéo theo một dải màu
      const R0 = 9.2, BW = .8, bow = V.BANDS.map((k, i) => { const r = m.prop(p => p.raw(bandGeo(p.T, R0 - i * BW * .98, BW), 0, 0, 0, 1, 1, 1, COL[k], { flat: 1 }), pl(0, 0).x, 0, pl(0, BZ).z, { shadow: false }); r.geo = r.g.children[0].geometry; r.geo.setDrawRange(0, 0); return r; }), bx0 = pl(0, 0).x, bz0 = pl(0, BZ).z;
      m.shot({ x: bx0, z: bz0, y: 4.7, yaw: 0, dist: 25, pitch: .2 }); bk.anim = 'shake'; await both(T.go, async () => { for (let i = 0; i < 3; i++) { S.clunk(); await bk.squash(.7, 380); } }); bk.anim = 'still'; song(); S.boing(); V.BANDS.forEach(k => { D[k].g.visible = true; D[k].s = .95; });
      let lastStar = 0; const land = { red: [6.6, 5.4], yellow: [4.4, 4.2], blue: [-4.6, 4.6], green: [-6.6, 5.4] };
      await m.tween(4200, u => { V.BANDS.forEach((k, i) => { const v = clamp(u * 1.3 - i * .1, 0, 1), a = PI * (1 - v), r = R0 - i * BW * .98, d = D[k]; bow[i].geo.setDrawRange(0, Math.floor(v * SEG) * 48); d.x = bx0 + cos(a) * r; d.y = Math.max(0, sin(a) * r - .3); d.z = bz0 + .75; d.yaw = v < 1 ? .5 : 0; }); if (u - lastStar > .045) { lastStar = u; const k = V.BANDS[Math.floor(u * 40) % 4], d = D[k]; if (d.y > .5) { const s = m.prop(p => star(p, ['#ffffff', SUN][Math.floor(u * 60) % 2]), d.x, d.y + .6, d.z + .4, { shadow: false }); soft(s.move(d.x - .6, d.y - 1.6, d.z + 1, 1100)).then(() => s.remove()).catch(() => {}); } } });
      bow.forEach(r => r.geo.setDrawRange(0, SEG * 48)); bk.remove(); for (const s of [-1, 1]) m.prop(puff, pl(s * 7.95, 0).x, 0, pl(0, BZ + .5).z, { s: 1.35, sr: 1.8 }); G.burst(innerWidth / 2, innerHeight * .35); G.sfx('win'); KS.forEach(k => { soft(D[k].move(pl(...land[k]).x, 0, pl(...land[k]).z, 700, 2.4)).then(() => { D[k].anim = 'dance'; D[k].yaw = 0; }).catch(() => {}); });
      ma.look(p => may(p, { f: 'happy', k: .3 })); await say(T.bow);
      // mây bay lên giữa cầu vồng, xoay một vòng, mỗi dải màu làm mây trắng thêm một chút
      let st = 0; S.magic(); await Promise.all([ma.move(pl(0, 0).x, 2.7, pl(0, BZ + .6).z, 2600), ma.grow(1.55, 2600), m.tween(2600, u => { ma.yaw = u * 2 * PI; const k = Math.floor(u * 6); if (k > st) { st = k; ma.look(p => may(p, { f: k > 3 ? 'laugh' : 'happy', k: .3 + k * .117 })); X.spray(ma.x, ma.y + 1, ma.z, ['#ffffff', V.BANDS[k % 4]], 7, 3); } })]); ma.yaw = 0; ma.anim = 'float'; ma.look(p => may(p, { f: 'laugh', k: 1 })); S.giggle(); song(); await say(T.white);

      // ===== 6. ôm mây một cái
      X.cam(0, 5, 14.5, L, 2, .4); ma.look(p => may(p, { f: 'happy', k: 1 })); ma.anim = 'idle'; await ma.move(pl(0, 0).x, .1, pl(0, 4.4).z, 900); X.pal(3.4, 9.4); while (P.frozen) C.freeze(false); await m.go(pl(-2.6, 7), { r: 1.7, icon: '🤍', say: T.hug });
      X.lock(); await X.stand(-2.5, 6.6, L, 2.3); ma.yaw = -.3; await both(T.thanks, async () => { ma.look(p => may(p, { f: 'laugh', k: 1 })); await ma.move(ma.x, .1, pl(0, 4.9).z, 500); P.anim = 'cheer'; await ma.squash(.8, 600); for (let i = 0; i < 7; i++) { X.love(ma.x - 2.7 + i * .9, 3.5 + (i % 3) * .5, ma.z + .3); await m.nap(170); } await ma.squash(.85, 600); }); P.anim = 'idle';

      // ===== 7. Xanh Lá về xe, cả phố ra vẫy tay, bé lái chui qua cầu vồng
      const CQ = pl(0, 7.4); X.cam(0, 5.6, 21, L, 2.6, .36); X.pal(-1.8, 10.8); soft(X.stand(-3, 8.2, L, 1.4)); ma.yaw = 0; soft(ma.move(pl(0, 0).x, 3.2, pl(0, BZ + .4).z, 1000)); ma.look(p => may(p, { f: 'happy', k: 1 })); xe.yaw = -PI / 2 + .3; await xe.move(CQ.x + 1.4, 0, CQ.z, 1100); xe.yaw = .35;
      await both(T.full, async () => { D.green.anim = 'idle'; await D.green.move(xe.x, 1.5, xe.z - .4, 800, 3.4); xe.paint(V.first(4)); X.spray(xe.x, 2, xe.z, 'green', 14, 3.6); S.magic(); await xe.squash(.7, 350); S.honk(); xe.anim = 'dance'; await D.green.move(...(q => [q.x, 0, q.z])(pl(6.2, 8.6)), 700, 3); D.green.anim = 'dance'; });
      [['ngarage', 10, 5], ['nbuild', 11.6, 8.2], ['ncamp', -9.3, 5.6], ['nart', -5.8, 8.8]].forEach(([id, x, z]) => { const n = C.who(id); if (!n) return; const w = n.walk, a = pl(x + Math.sign(x) * 5.5, z), b = pl(x, z); n.walk = null; n.x = a.x; n.z = a.z; m.clean(() => { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; n.walk = w; n.anim = 'idle'; }); m.npcTo(id, b.x, b.z, 5).then(() => { n.anim = x > 0 ? 'cheer' : 'wave'; n.yaw = -Math.sign(x) * .9; }).catch(() => {}); });
      { const n = C.who('thitruong'); if (n) n.anim = 'wave'; } X.cam(0, 5, 26, L, 3.6, .3); xe.anim = 'idle'; await say(T.town);
      const cx = xe.x, cz = xe.z; xe.remove(); X.free(); const go2 = X.ride(4, { x: cx, z: cz }, .35, T.mine), c4 = W.garage[W.garage.length - 1]; KS.forEach(k => sit(c4, k)); let fly = true, back = false, wide = false; const follow = (t, dt) => { if (!fly) return; if (back) { const w = Math.hypot(P.x - bx0, P.z - bz0 - 2) < (wide ? 17 : 13); if (w !== wide) { wide = w; m.shot(w ? { x: bx0, z: bz0 + 1, y: 4.4, yaw: 0, dist: 27, pitch: .22 } : null); } } const k = Math.min(1, dt * 2.6); ma.x += (P.x - ma.x) * k; ma.z += (P.z - 3.4 - ma.z) * k; ma.y += (4.3 - ma.y) * k; };
      await go2; W.ticks.add(follow); m.clean(() => W.ticks.delete(follow)); song(); ma.anim = 'float'; await m.rings([{ x: RD(3), z: RD(3) }], { ry: PI / 4 }); back = true; await m.rings([pl(0, BZ + .6)]);   // còn ở xa thì máy quay theo xe, tới gần mới lùi ra thấy cả cầu vồng
      X.lock(); fly = false; { const x0 = P.x, z0 = P.z, y0 = P.yaw, d = Math.atan2(sin(-y0), cos(-y0)); soft(m.tween(1300, u => { P.x = x0 + (bx0 - x0) * u; P.z = z0 + (bz0 + 1.8 - z0) * u; P.yaw = y0 + d * u; })); } m.shot({ x: bx0, z: bz0 + 1.6, y: 4.5, yaw: 0, dist: 22, pitch: .2 }); song(); S.honk(); soft(ma.move(bx0, 3.7, bz0 - .9, 1100)); ma.look(p => may(p, { f: 'laugh', k: 1 })); KS.forEach(k => { D[k].anim = 'dance'; }); { const a = D.red, q = pl(3.4, 6); off('red', P); a.y = 1.36; a.anim = 'dance'; soft(a.move(q.x, 0, q.z, 800, 2)); }   // Đỏ ngồi mũi xe thì che mặt bé, nên nhảy xuống múa bên cạnh
      const party = async () => { for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1; X.spray(bx0 + s * (6 - i * .6), 6 + i * .4, bz0 + 1, V.BANDS, 12, 4.5); X.love(bx0 - s * 3, 4, bz0 + 2); await m.nap(420); } }; await both(T.last, party); await m.nap(700);
    },
    lines: () => [...Object.values(T), ...[1, 2, 3, 5, 6, 7].map(many)] });

  // ---------- phần thưởng ở lại quảng trường sau khi xong truyện: cỗ xe đủ màu cho bé lái, cầu vồng nhỏ và Mây Con trắng (chỉ Bean)
  let g = null, mm = null, xe = null, tale = 0, hide = false, has = false; const SPOT = [13.4, 8.6, 0];
  const won = () => G.KID === 'bean' && !!(G.LS.get('city', {}).last || {}).xecauvong4;
  const build = () => {
    const b = C.blocks.plaza, p = new C.Paint(), q = new C.Paint(); V.BANDS.forEach((k, i) => p.raw(bandGeo(p.T, 6.6 - i * .56, .57), 0, 0, 0, 1, 1, 1, COL[k], { flat: 1 })); for (const s of [-1, 1]) p.at(s * 5.76, -.1, .35, 0, puff);
    g = p.mesh(); g.position.set(b.x, .14, b.z - 12.4); may(q, { f: 'happy', k: 1 }); mm = q.mesh(); g.add(mm); C.scene.add(g);
  };
  const gift = park => {
    if (!C.scene) return; const on = has = won(), b = C.blocks.plaza, W = C.W, x = b.x + SPOT[0], z = b.z + SPOT[1]; if (on && !g) build(); if (g) g.visible = on;
    if (xe && !(W.garage || []).includes(xe)) { C.scene.remove(xe.g); xe = null; }
    if (!on) { if (xe) { if (C.player.car === xe) C.leave(); W.garage = W.garage.filter(c => c !== xe); C.unshadow(xe.g); C.scene.remove(xe.g); xe = null; } return; }
    if (!xe) xe = C.spawnCar('xecauvong', x, z, SPOT[2]); else if (park && C.player.car !== xe) { xe.x = x; xe.z = z; xe.yaw = SPOT[2]; xe.g.position.set(x, .14, z); xe.g.rotation.y = SPOT[2]; xe.g.visible = true; }
  };
  C.sys({ id: 'xecauvong', open() { gift(true); }, close() { if (g) g.visible = false; }, tick(t) {
    if (!g) return; const v = !C.in && !hide && has; if (g.visible !== v) g.visible = v; if (!v) return;
    const P = C.player, b = C.blocks.plaza, near = Math.hypot(P.x - b.x, P.z - b.z) < 20 ? 1 : .4; mm.position.set(2.7 + sin(t * .35) * .9, 1.9 + sin(t * 1.7) * .25 * near, 1.2); mm.rotation.z = sin(t * 1.7) * .06 * near;
  } });
  document.addEventListener('city:done', () => gift(false));
  // đang kể lại truyện này thì cất cầu vồng quà đi cho khỏi lộ
  const start0 = C.start; C.start = async (d, ...a) => { const k = ++tale; hide = /^xecauvong/.test(d.id); try { return await start0(d, ...a); } finally { if (k === tale) hide = false; } };
})();


// Chú Ếch chăm cá: yếm lội nước, ủng cao vàng, mũ câu cá, vợt trên lưng, xô cá trên tay
G.CITY.npc({ id: 'naqua', name: 'Chú Ếch Bì Bõm', block: 'aqua', at: [13.3, 4.8], face: -.55, areas: ['kh', 'en'], face2: '🐸',
  hello: ['Bì bõm! Chào con đến Thủy Cung!', 'Con xem kìa, cá voi đang phun nước đấy!', 'Chú vừa cho đàn cá ăn no rồi.'],
  look: { kind: 'frog', color: '#7ed957', top: '#ffffff', bottom: '#1f8fa8', belly: '#eaffd8', shoes: '#ffc928', sleeve: '#ffffff',
    extraBody(p) {
      const PI = Math.PI, W = '#1f8fa8';
      // yếm lội nước, dây đeo, túi có hình cá
      p.cyl(0, .56, 0, .55, .46, W, { r2: .5, seg: 14 }); p.soft(0, .85, .3, .62, .5, .3, W, { b: .08 }); for (const s of [-1, 1]) { p.box(s * .22, 1.25, .33, .11, .32, .1, W, { rx: -.35 }); p.ball(s * .22, 1.27, .45, .07, '#ffd23f', { seg: 6 }); }
      p.ball(.02, 1.06, .47, .15, '#ff8a3d', { sy: .7, sz: .4, seg: 8 }); p.cone(-.24, 1.06, .47, .11, .14, '#ff8a3d', { rz: -PI / 2, seg: 4 });
      // ủng cao, cổ ủng loe
      for (const s of [-1, 1]) { p.cyl(s * .28, .04, .03, .25, .5, '#ffc928', { r2: .26, seg: 10 }); p.cyl(s * .28, .46, .03, .285, .11, '#ff9f43', { seg: 10 }); p.soft(s * .28, 0, .17, .46, .26, .62, '#ffc928', { b: .12 }); }
      // xô cá bên tay phải
      p.cyl(-.84, .06, .12, .24, .48, '#ff6b6b', { r2: .33, seg: 12 }); p.cyl(-.84, .5, .12, .3, .05, '#7bdcf5', { seg: 12, flat: 1 }); p.ring(-.84, .53, .12, .3, .03, '#5b6478', { seg: 14 });
      p.ball(-.92, .66, .16, .14, '#ffa53d', { sy: 1.5, sz: .6, seg: 7 }); p.cone(-.92, .8, .16, .15, .16, '#ffd23f', { rx: PI, seg: 4 }); p.ball(-.72, .6, .1, .13, '#7a8ff0', { sy: 1.2, seg: 7 });
      // vợt cá đeo chéo lưng
      p.cyl(-.55, .3, -.5, .055, 2.5, '#c98a4b', { rz: -.5, seg: 6 }); p.at(.86, 2.86, -.5, 0, q => { q.ring(0, 0, 0, .46, .06, '#ff6b6b', { seg: 16 }); for (const k of [-.22, 0, .22]) { q.box(k, -.42, -.02, .035, .84, .035, '#ffffff'); q.box(0, k - .017, -.02, .84, .035, .035, '#ffffff'); } });
    },
    extraHead(p) {
      const PI = Math.PI;
      p.cyl(0, 1.02, -.24, .5, .06, '#ffe6a8', { rx: -.35, seg: 16 }); p.cyl(0, 1.04, -.25, .33, .32, '#ffe6a8', { r2: .27, rx: -.35, seg: 12 }); p.cyl(0, 1.06, -.255, .345, .1, '#ff6b6b', { rx: -.35, seg: 12 });
      p.ball(.2, 1.2, .02, .08, '#ff8a3d', { sz: .5, seg: 6 });
      // mắt to, miệng cười
      for (const s of [-1, 1]) {
        p.ball(s * .3, 1.12, .12, .165, '#ffffff', { seg: 10 }); p.ball(s * .29, 1.12, .225, .1, '#2b2140', { seg: 9 }); p.ball(s * .29 + .035, 1.16, .31, .032, '#ffffff', { seg: 5 });
        p.box(s * .24, .3, .53, .12, .045, .06, '#a8434f', { rz: s * .4, ry: s * .4 }); p.box(s * .325, .355, .49, .11, .045, .06, '#a8434f', { rz: s * .85, ry: s * .6 });
      }
    } } });


// Người dân Thủy Cung: Bạn Cá Voi Con (mũ thuỷ thủ, ống nhòm), Cô Sứa Đèn Lồng, Chú Cá Sấu Lau Kính (bàn chải răng khổng lồ, khăn lau)
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', sin = Math.sin, cos = Math.cos;

  // ---------- đồ nghề cầm tay: mỗi p.part trong extraBody được gắn vào bàn tay theo look.cam, part trong extraHead là v.dau.
  // C.villager lo phần gắn đồ; C.addNpc bọc pose sau cùng, để mỗi hình đồ nghề đều về tư thế nghỉ trước khi `anim` của việc chỉnh lại.
  const goc = C.villager, them = C.addNpc; let q, e, a, b;
  C.villager = look => {
    const v = goc(look), cam = look.cam; if (!cam) return v;
    const T = window.THREE, J = v.J, kids = J.body.children; if (!q) { q = new T.Quaternion(); e = new T.Euler(); a = new T.Vector3(); b = new T.Vector3(); }
    v.do = kids.slice(kids.length - cam.length); v.dau = J.head.children.slice(1); cam.forEach((d, i) => J[d.tay].add(v.do[i]));
    v.xoay = (i, x, y, z) => { v.do[i].quaternion.copy(J[cam[i].tay].quaternion).invert().multiply(q.setFromEuler(e.set(x, y, z))); };   // hướng đồ nghề theo thân người, tay vung cũng không lệch
    v.tro = (tay, x, y, z) => { J[tay].quaternion.setFromUnitVectors(b.set(0, -1, 0), a.set(x, y, z).normalize()); };                       // chỉ cánh tay về một hướng
    v.hien = i => { for (let k = 0; k < cam.length; k++) v.do[k].visible = k === i; };
    v.nghi = () => {
      J.armR.position.x = -.46; J.armR.position.z = 0; J.armR.scale.y = 1;
      for (let i = 0; i < cam.length; i++) { const o = v.do[i], n = cam[i].nghi; o.visible = !cam[i].an; o.position.set(0, -.7, 0); v.xoay(i, n[0], n[1], n[2]); }
      for (let i = 0; i < v.dau.length; i++) { const o = v.dau[i]; o.visible = !look.dauAn; o.scale.set(1, 1, 1); o.rotation.x = 0; }
    };
    v.nghi(); return v;
  };
  C.addNpc = def => {
    const n = them(def), v = n.v; if (!v.nghi) return n; const pose = v.pose, J = v.J;
    v.pose = (anim, t) => { J.armL.rotation.y = J.armR.rotation.y = v.g.rotation.y = 0; pose(anim, t); v.nghi(); }; return n;
  };
  // quả cầu ít mặt cho chi tiết bé: seg cạnh ngang, rows tầng
  const cau = {}, lo = (p, x, y, z, r, col, o = {}) => { const n = o.seg || 5, h = o.rows || 3, k = n + '_' + h; return p.raw(cau[k] || (cau[k] = new window.THREE.SphereGeometry(1, n, h)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), col, o); };
  // vẽ đầu mới hẳn: bỏ mặt tam giác của cái đầu có sẵn (giữ điểm để hệ thống chớp mắt tìm đúng chỗ)
  const dauMoi = p => { p.I.length = 0; };
  // miệng cười cong ôm mặt tròn bán kính R, tâm z0
  const smile = (p, y, R, z0, n, step, col, k = .3) => { for (let i = -n; i <= n; i++) { const f = i * step; p.box(sin(f) * (R - .035), y + f * f * k, z0 + cos(f) * (R - .035), step * R * 1.15, .05, .12, col, { ry: f, rz: Math.atan(2 * k * f / R) }); } };
  const eye = (p, s, x, y, z, r) => { p.ball(s * x, y, z, r, INK, { seg: 7, sy: 1.15 }); lo(p, s * x + r * .3, y + r * .5, z + r * .82, r * .36, '#ffffff'); };

  // ================= Bạn Cá Voi Con =================
  // đi vòng theo thứ tự này để không băng ngang chỗ cô Sứa và chú Cá Sấu đứng sát kính, nên ghé bể rùa hai lần
  const NGAM = { at: [-13.2, -.9], face: .15, s: 13, bong: '🔭', anim(v, t) {                              // ngắm biển bằng ống nhòm bên bể rùa
        const k = sin(t * .7); v.g.rotation.y = k * .4; v.tro('armR', -.1, .46, .52); v.xoay(0, -.06 + sin(t * 1.1) * .07, .02, 0); v.tro('armL', -.3, .5, .75); v.J.legL.rotation.x = Math.max(0, sin(t * 1.4)) * -.3; } };
  C.npc({ id: 'naqua1', name: 'Bạn Cá Voi Con', block: 'aqua', at: [-13.2, -.9], face: 0, areas: ['kh', 'toan'], face2: '🐳',
    hello: ['Báo cáo thuyền trưởng! Tớ là Cá Voi Con đây!', 'Tớ hắt xì một cái, cái mũ bay lên tận nóc nhà luôn!', 'Cá voi trên nóc to ghê, tớ nhận làm ông nội luôn!', 'Chú Cá Sấu vừa lau kính xong, tớ lỡ phun nước ướt hết.', 'Tối đến, tớ chỉ ngủ khi cô Sứa hát cho nghe.'],
    helloEn: [C.EN('Hello! I am Baby Whale!'), C.EN('Look! I can spray water!'), C.EN('Oops! The big window is wet!'), C.EN('I love my sailor hat!')],
    viec: [
      NGAM,
      { at: [-12.6, -4.6], face: -2.6, s: 12, bong: '🌴', anim(v, t) {                           // lấy hơi rồi phun nước tưới cây dừa
        const u = ((t + 1) % 3) / 3, on = u > .25, w = on ? Math.min(1, sin((u - .25) / .75 * PI) * 1.6) : 0, h = on ? 0 : sin(u / .25 * PI); v.J.head.rotation.x = -.22 * h + .3 * w; v.J.body.scale.y = 1 + h * .08; v.tro('armR', -.55, -.6 + w * .5, -.25); v.tro('armL', .55, -.6 + w * .5, -.25); v.do[0].visible = false;
        v.dau[0].rotation.x = w * .95; v.dau[0].scale.set(.8 + w * .4, .35 + w * 3.4, .8 + w * .4); } },
      NGAM,
      { at: [13.7, -.4], face: 2.6, s: 10, bong: '⚓', anim(v, t) {                                // nghiêm! chào tàu ngầm
        const u = t % 4, k = u < 3 ? 1 : 0; v.J.head.rotation.z = k * .05; v.J.head.rotation.x = -.04; v.J.head.rotation.y = 0; v.do[0].visible = false; if (k) { v.J.armR.position.set(-.63, 1.52, .12); v.J.armR.scale.y = 1.25; v.tro('armR', -.42, .76, .44); } else { v.J.legL.rotation.x = sin((u - 3) * PI * 4) * .7; v.J.legR.rotation.x = -v.J.legL.rotation.x; } } },
      { at: [9.6, -2.9], face: 2.5, s: 12, bong: '🐢', anim(v, t) {                                 // bơi trên cạn theo bạn rùa trong bể
        const f = t * 3; v.do[0].visible = false; v.tro('armL', .8, sin(f) * .7, .35 + cos(f) * .5); v.tro('armR', -.8, sin(f) * .7, .35 + cos(f) * .5); v.J.body.rotation.z = sin(f * .5) * .08; v.J.head.rotation.z = sin(f * .5) * .14; v.g.rotation.y = sin(f * .5) * .3; v.g.position.y = Math.abs(sin(f)) * .16; v.J.legL.rotation.x = sin(f * 2) * .35; v.J.legR.rotation.x = -sin(f * 2) * .35; v.dau[0].scale.y = 1 + sin(f) * .25; } }
    ],
    look: { kind: 'duck', s: .9, color: '#4a98ea', top: '#ffffff', bottom: '#2a4f9c', shoes: '#ffd23f', cam: [{ tay: 'armR', nghi: [-.25, -.35, 0] }],
      extraBody(p) {
        const N = '#2a4f9c', SK = '#4a98ea', DK = '#2f74c4';
        p.ball(0, .95, .02, .6, '#ffffff', { sy: .86, seg: 10 }); for (const [y, r] of [[.68, .555], [.88, .615], [1.08, .59]]) p.cyl(0, y, .02, r, .08, N, { r2: r, seg: 12, open: 1 });
        p.cyl(0, 1.22, .02, .55, .16, N, { r2: .42, seg: 12, open: 1 }); p.ball(0, 1.17, .56, .12, '#ff5d5d', { seg: 5 }); for (const s of [-1, 1]) p.cone(s * .13, .86, .62, .11, .34, '#ff5d5d', { rz: s * .4, seg: 5 });
        // đuôi cá voi cong lên
        p.ball(0, .72, -.62, .36, SK, { sz: 1.35, rx: .4, seg: 7 }); p.ball(0, .95, -1.05, .22, SK, { sz: 1.5, rx: .75, seg: 6 }); for (const s of [-1, 1]) p.ball(s * .36, 1.24, -1.3, .46, DK, { sy: .24, sz: .55, ry: s * .5, rz: s * .25, seg: 7 });
        // ống nhòm vàng có tay cầm
        p.part(0, 0, 0, w => { w.box(0, -.04, .22, .1, .38, .13, '#8a5a34'); w.cyl(0, .36, .16, .1, .4, '#a4602c', { rx: PI / 2, seg: 9 }); w.cyl(0, .36, .5, .14, .42, '#ffd23f', { rx: PI / 2, seg: 10, open: 1 }); w.cyl(0, .36, .88, .19, .42, '#ff9f43', { rx: PI / 2, seg: 10, open: 1 }); w.cyl(0, .36, 1.24, .24, .1, '#ffe98a', { rx: PI / 2, seg: 10 }); w.cyl(0, .36, 1.31, .18, .05, '#9be4fa', { rx: PI / 2, seg: 10, flat: 1 }); });
      },
      extraHead(p) {
        dauMoi(p);
        const SK = '#4a98ea', N = '#2a4f9c';
        p.ball(0, .66, 0, .9, SK, { sy: .84, sz: 1.02, seg: 15, top: '#78bdf7' }); p.ball(0, .42, .025, .88, '#f6fbff', { sy: .62, sz: 1.01, seg: 14 });
        for (const s of [-1, 1]) { eye(p, s, .5, .84, .74, .13); p.ball(s * .72, .58, .58, .13, '#ff9fb8', { sz: .5, ry: s * .8, sy: .75, seg: 6 }); }
        smile(p, .48, .935, .02, 3, .18, '#2f5fa8', .35);
        // mũ thuỷ thủ đội lệch, dải ruy băng bay sau
        p.cyl(-.24, 1.3, .1, .4, .2, '#ffffff', { rz: .22, seg: 11, open: 1 }); p.cyl(-.24, 1.31, .1, .415, .1, N, { rz: .22, seg: 11, open: 1 }); p.cyl(-.28, 1.48, .1, .47, .13, '#ffffff', { rz: .22, r2: .5, seg: 11 }); lo(p, -.32, 1.64, .1, .1, '#ff5d5d', { rows: 4 }); lo(p, -.19, 1.36, .5, .075, '#ffd23f', { sz: .5 });
        for (const s of [-1, 1]) p.box(-.3 + s * .09, 1.02, -.44, .1, .36, .04, N, { rx: .45, rz: s * .25 });
        // lỗ phun và tia nước
        p.cyl(.36, 1.32, -.08, .13, .06, N, { seg: 9, rz: -.35 });
        p.part(.37, 1.36, -.08, w => { w.cyl(0, 0, 0, .055, .5, '#7fd8ff', { r2: .1, seg: 6, open: 1, top: '#e6faff' }); w.ball(0, .52, 0, .15, '#e6f9ff', { sy: .7, seg: 6 }); for (let i = 0; i < 5; i++) { const f = i * PI / 2.5; lo(w, cos(f) * .2, .55, sin(f) * .2, .1, '#a9e6ff'); w.cone(cos(f) * .32, .3, sin(f) * .32, .06, .18, '#7fd8ff', { seg: 4 }); } });
      } } });

  // ================= Cô Sứa Đèn Lồng =================
  C.npc({ id: 'naqua2', name: 'Cô Sứa Đèn Lồng', block: 'aqua', at: [-13.95, 13.1], face: -.63, areas: ['tv', 'kn'], face2: '🪼',
    hello: ['Chào con yêu. Đèn của cô sáng rồi, con thấy ấm không?', 'Cô đi nhẹ thôi, kẻo mấy bạn cá giật mình thức giấc.', 'Cái đèn hồng hay dỗi lắm, ngày nào cô cũng khen nó xinh.', 'Cá Voi Con đòi nghe kể chuyện, mà chưa hết chuyện đã ngáy.', 'Chú Cá Sấu soi bóng trên kính, cứ tưởng có hai chú cơ!'],
    helloEn: [C.EN('Hello, my little friend.'), C.EN('My lantern is warm and bright.'), C.EN('Shh! The fish are sleeping.'), C.EN('Baby Whale loves my stories.')],
    viec: [
      { at: [-13.95, 13.1], face: -.63, s: 13, bong: '🏮', anim(v, t) {                             // giơ đèn lồng thắp sáng cột đèn sứa tím
        const k = .5 + .5 * sin(t * 1.3); v.tro('armR', .15, -.05 + k * .3, .65); v.xoay(0, -.1 - k * .35, .35, 0); v.tro('armL', .4, -.2 + k * .3, .5); v.J.head.rotation.x = -.12 - k * .1; v.J.body.rotation.y = sin(t * 1.3) * .15; v.g.position.y = k * .12; } },
      { at: [13.95, 13.1], face: .63, s: 12, bong: '✨', anim(v, t) {                               // phủi bụi cho cột đèn sứa hồng
        v.hien(2); const w = sin(t * 7); v.tro('armL', .62 + w * .12, .6, .4); v.xoay(2, .3, 0, -.15 + w * -.4); v.tro('armR', -.6, -.75, .15); v.J.head.rotation.x = -.14; v.J.head.rotation.z = sin(t * 1.6) * .1; v.J.body.rotation.y = w * .07; } },
      { at: [-6, -3.7], face: 2.5, s: 14, bong: '🎶', anim(v, t) {                                // hát ru đàn cá, đung đưa đèn
        const w = sin(t * 1.5); v.tro('armR', -.75, -.05 + w * .25, .45); v.xoay(0, 0, w * .45, w * .12); v.tro('armL', .75, -.05 - w * .25, .45); v.g.rotation.y = w * .25; v.J.body.rotation.z = w * .07; v.J.head.rotation.z = -w * .13; v.g.position.y = .06 + Math.abs(cos(t * 1.5)) * .1; } },
      { at: [-13.1, 9], face: .75, s: 15, bong: '📖', anim(v, t) {                                // kể chuyện bên ghế băng
        v.hien(1); v.tro('armL', -.25, -.28, .75); v.tro('armR', .15, -.28, .75); v.xoay(1, -.5, 0, sin(t * .9) * .04); const u = t % 6; v.J.head.rotation.x = u < 4 ? .16 : -.06; v.J.head.rotation.y = u < 4 ? sin(t * 1.1) * .18 : .25; } }
    ],
    look: { kind: 'duck', s: 1.02, color: '#ffb8d8', top: '#ff8fc0', bottom: '#f472ae', sleeve: '#ffa3cd', shoes: '#c9a4f5', cam: [{ tay: 'armR', nghi: [0, -.25, 0] }, { tay: 'armL', nghi: [0, 0, 0], an: 1 }, { tay: 'armL', nghi: [.4, 0, 0], an: 1 }],
      extraBody(p) {
        // váy tua sứa uốn lượn
        p.cyl(0, .66, 0, .64, .34, '#ffd0e6', { r2: .46, seg: 12, open: 1 }); const K = ['#ff7ab6', '#ffe3f1', '#c9a4f5', '#ffa8cf'], X = [[.5, .78], [.63, .55], [.6, .33], [.7, .1]];
        for (let i = 0; i < 10; i++) { const f = i * PI / 5 + .26, g = i % 2 ? .05 : -.05; for (let j = 0; j < 3; j++) { const [r0, y0] = X[j], [r1, y1] = X[j + 1], f0 = f + (j % 2 ? g : -g), f1 = f + (j % 2 ? -g : g), x = sin(f0) * r0, z = cos(f0) * r0, dx = sin(f1) * r1 - x, dy = y1 - y0, dz = cos(f1) * r1 - z, L = Math.hypot(dx, dy, dz); p.cyl(x, y0, z, .115 - j * .025, L * 1.06, K[i % 4], { r2: .09 - j * .025, seg: 4, open: 1, rz: -Math.asin(dx / L), rx: Math.atan2(dz, dy) }); } }
        p.cyl(0, .97, 0, .47, .1, '#fff0f8', { r2: .45, seg: 12, open: 1 }); p.ball(0, 1.02, .46, .1, '#ffd23f', { seg: 5, sz: .6 });
        // đèn lồng treo đầu gậy
        p.part(0, 0, 0, w => { w.cyl(0, -.12, -.1, .045, 1.15, '#a4602c', { rx: .85, seg: 5 }); w.box(0, .37, .78, .025, .26, .025, INK); w.cyl(0, .33, .78, .16, .08, '#ffb52e', { seg: 7 }); w.ball(0, .08, .78, .32, '#ff6a4d', { sy: .86, seg: 8, top: '#ffb347' }); for (let i = 0; i < 5; i++) lo(w, sin(i * 1.257) * .24, .08, .78 + cos(i * 1.257) * .24, .1, '#fff0a0', { sy: 2 }); w.cyl(0, -.24, .78, .14, .08, '#ffb52e', { seg: 7 }); w.cone(0, -.5, .78, .075, .28, '#ffd23f', { seg: 5 }); });
        // quyển truyện mở
        p.part(0, 0, 0, w => { for (const s of [-1, 1]) { w.box(-.2 + s * .24, .06, .2, .48, .05, .64, '#8d63d6', { rz: s * .2 }); w.box(-.2 + s * .23, .1, .2, .42, .05, .56, '#fffaf0', { rz: s * .2 }); w.box(-.2 + s * .23, .15, .12, .26, .02, .2, s < 0 ? '#5fd0f0' : '#ffb0c8', { rz: s * .2 }); w.box(-.2 + s * .23, .15, .36, .3, .02, .05, '#b9b4c4', { rz: s * .2 }); } });
        // chổi lông phủi bụi
        p.part(0, 0, 0, w => { w.cyl(0, -.2, 0, .045, .75, '#ffd23f', { seg: 5 }); for (let i = 0; i < 5; i++) { const f = i * 1.257; lo(w, sin(f) * .13, .72, cos(f) * .13, .16, i % 2 ? '#c9a4f5' : '#fff0f8', { sy: 1.6 }); } lo(w, 0, .95, 0, .17, '#dcd0ff'); });
      },
      extraHead(p) {
        dauMoi(p);
        // mũ chuông của sứa trùm kín đầu, viền bèo
        p.ball(0, .66, 0, .93, '#ff9dca', { sy: .9, seg: 13, top: '#ffd9ec' });
        for (let i = 0; i < 12; i++) { const f = i * PI / 6; lo(p, sin(f) * .8, .16, cos(f) * .8, .225, i % 2 ? '#ffe3f1' : '#f77fb8', { rows: 4, ry: f }); }
        for (const [f, y, r] of [[-2.4, .95, .13], [2.6, .85, .16], [3.1, 1.1, .12], [1.35, 1, .11], [-.35, 1.33, .12]]) { const R = .92 * Math.sqrt(1 - ((y - .66) / .84) ** 2); lo(p, sin(f) * R, y, cos(f) * R, r, '#fff0f8', { sy: .8 }); }
        for (const s of [-1, 1]) { eye(p, s, .3, .69, .855, .115); for (const k of [0, 1]) p.box(s * (.4 + k * .04), .75 - k * .07, .86 - k * .03, .13, .03, .03, INK, { rz: s * (.55 - k * .4), ry: s * .4 }); lo(p, s * .52, .52, .75, .12, '#ff6fa8', { sz: .4, sy: .7, ry: s * .6, seg: 6, rows: 4 }); }
        smile(p, .49, .915, 0, 2, .09, '#b8386f', 1.1);
        // hai đốm sáng như bông hoa cài trên đỉnh
        for (let i = 0; i < 5; i++) lo(p, .42 + cos(i * 1.257) * .13, 1.32 + sin(i * 1.257) * .1, .32 + sin(i * 1.257) * .06, .095, '#c9a4f5'); lo(p, .44, 1.36, .37, .08, '#ffd23f');
      } } });

  // ================= Chú Cá Sấu Lau Kính =================
  // lau xong mỗi tấm kính lại đi đánh răng: vui, và không đi xuyên chỗ cô Sứa hát
  const DANH = { at: [-12.9, 5.3], face: .5, s: 13, bong: '🪥', anim(v, t) {                               // đánh răng, bọt trắng xoá
        const w = sin(t * 9); v.dau[0].visible = true; v.tro('armR', -.04, -.6 + w * .05, .62 + w * .1); v.xoay(0, .42, PI / 2, 0); v.J.head.rotation.x = -.04; v.J.head.rotation.y = 0; v.J.head.rotation.z = w * .02; v.tro('armL', .55, -.6, .25); v.J.legL.rotation.x = Math.max(0, sin(t * 4.5)) * -.25; } };
  C.npc({ id: 'naqua3', name: 'Chú Cá Sấu Lau Kính', block: 'aqua', at: [-9.2, -4.2], face: 1.15, areas: ['kn', 'kh'], face2: '🐊',
    hello: ['Chào con! Chú hiền khô à, chỉ cắn mỗi bánh mì thôi!', 'Răng chú nhiều lắm, đánh xong là tới giờ ăn trưa luôn!', 'Kính sạch quá, bạn cá cứ rủ chú vào bơi cùng.', 'Cá Voi Con lại phun nước lên kính rồi. Chú lau tiếp đây!', 'Cô Sứa cho chú mượn đèn, để soi cái răng trong cùng.'],
    helloEn: [C.EN('Hi! I am a friendly crocodile!'), C.EN('Brush, brush, brush my teeth!'), C.EN('I clean the big window.'), C.EN('Baby Whale, no more water, please!')],
    viec: [
      { at: [-9.2, -4.2], face: 1.15, s: 14, bong: '🧽', anim(v, t) {                             // lau kính bể san hô bằng khăn
        const f = t * 4; v.tro('armL', .62 + cos(f) * .2, .55 + sin(f) * .28, .1 + cos(f) * .25); v.xoay(1, 0, PI / 2, 0); v.J.head.rotation.y = .3 + sin(t * .8) * .15; v.J.body.rotation.y = cos(f) * .06; v.J.head.rotation.z = -.08; } },
      DANH,
      { at: [5.4, -4.3], face: -2, s: 14, bong: '🫧', anim(v, t) {                                // cọ kính trên cao bằng bàn chải răng khổng lồ
        const w = sin(t * 5); v.tro('armR', -.55, .5 + w * .22, .4); v.xoay(0, .1, -1.14, .1 + w * .1); v.tro('armL', .5, -.8, .1); v.J.head.rotation.x = -.2; v.J.head.rotation.y = -.2; v.g.position.y = Math.max(0, w) * .06; v.J.body.rotation.z = w * .04; } },
      DANH
    ],
    look: { kind: 'frog', s: 1.12, color: '#3f9d5a', top: '#ff9f43', bottom: '#6b52b8', sleeve: '#ff9f43', shoes: '#6b52b8', cam: [{ tay: 'armR', nghi: [0, -.3, .3] }, { tay: 'armL', nghi: [0, .3, 0] }], dauAn: 1,
      extraBody(p) {
        const SK = '#3f9d5a', DK = '#2c7a43', L = '#ffe45c';
        p.cyl(0, .42, 0, .56, .36, '#6b52b8', { r2: .53, seg: 12, open: 1 }); p.box(0, .6, .37, .7, .72, .18, '#8fdcf5'); p.box(0, .68, .47, .46, .24, .05, '#ffffff'); lo(p, -.14, 1.13, .46, .09, '#ffffff', { sz: .5, seg: 6 }); lo(p, .08, 1.18, .46, .06, '#ffffff', { sz: .5, seg: 6 });
        for (const s of [-1, 1]) p.box(s * .24, 1.2, .36, .1, .3, .08, '#8fdcf5', { rx: -.3 }); p.box(.02, .84, .5, .3, .2, .13, L, { rz: .15 });
        // đuôi dài quét sau lưng, gai
        p.ball(0, .62, -.55, .4, SK, { sz: 1.3, rx: -.35, seg: 7 }); p.ball(0, .42, -1, .28, SK, { sz: 1.4, rx: -.3, seg: 6 }); p.ball(0, .3, -1.42, .18, SK, { sz: 1.6, rx: -.1, seg: 5 }); p.cone(0, .28, -1.6, .13, .45, SK, { rx: -PI / 2 + .25, seg: 5 });
        for (const [y, z, r] of [[1.2, -.42, .14], [.98, -.62, .16], [.82, -.92, .15], [.58, -1.2, .13], [.42, -1.5, .1]]) p.cone(0, y, z, r, r * 2, DK, { rx: -.7, seg: 4, open: 1 });
        // bàn chải răng khổng lồ
        p.part(0, 0, 0, w => { w.cyl(0, -.4, 0, .085, 1.15, '#ff5d8f', { seg: 6 }); w.cyl(0, -.2, 0, .1, .34, '#ffffff', { seg: 6, open: 1 }); w.box(0, .65, 0, .24, .6, .12, '#ff5d8f'); for (let i = 0; i < 4; i++) w.box(0, .7 + i * .13, .15, .2, .11, .2, i % 2 ? '#5fd0f0' : '#ffffff', { flat: 1 }); });
        // khăn lau vắt trên bàn tay
        p.part(0, 0, 0, w => { w.box(0, -.3, .15, .62, .6, .08, L); for (const y of [-.2, .16]) w.box(0, y, .17, .63, .06, .07, '#ff9f43'); w.box(0, .02, .05, .4, .2, .3, L); });
      },
      extraHead(p) {
        dauMoi(p);
        const SK = '#3f9d5a', LT = '#d8f0a8', DK = '#2c7a43';
        // mõm dài, hàm dưới, răng
        lo(p, 0, .56, 0, .62, SK, { seg: 14, rows: 8, sy: .94 }); p.soft(0, .4, .82, .72, .3, 1.05, SK, { b: .14, top: '#5cb872' }); p.box(0, .16, .76, .62, .15, .95, LT); p.box(0, .28, .72, .56, .16, .9, '#e8606e');
        for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) p.cone(s * .315, .43, .62 + i * .155, .06, .15, '#ffffff', { rx: PI, seg: 4, open: 1 }); lo(p, s * .17, .69, 1.24, .1, '#5cb872'); p.box(s * .17, .7, 1.31, .06, .06, .06, INK); lo(p, s * .42, .4, .5, .13, '#ff9fb2', { sz: .5, seg: 6, rows: 4, ry: s * .9 }); }
        for (const x of [-.18, 0, .18]) p.cone(x, .43, 1.32, .06, .14, '#ffffff', { rx: PI, seg: 4, open: 1 });
        // mắt to trên đỉnh đầu
        for (const s of [-1, 1]) { lo(p, s * .3, 1.06, .1, .22, SK, { seg: 8, rows: 5 }); lo(p, s * .3, 1.13, .19, .165, '#fff6c9', { seg: 8, rows: 5 }); eye(p, s, .28, 1.14, .3, .09); }
        // mũ tắm chấm bi
        p.ball(0, 1.02, -.24, .5, '#ffffff', { sy: .74, seg: 9, top: '#8fd8ff' }); p.cyl(0, .9, -.25, .54, .1, '#ff8fc0', { rx: -.2, r2: .5, seg: 11, open: 1 }); for (const [x, y, z] of [[0, 1.37, -.3], [-.28, 1.24, -.4], [.28, 1.24, -.4], [0, 1.15, -.68], [-.3, 1.06, -.6], [.3, 1.06, -.6]]) lo(p, x, y, z, .085, '#ff8fc0');
        for (const y of [.7, .45]) p.cone(0, y, -.58, .12, .24, DK, { rx: -1.2, seg: 4, open: 1 });
        // bọt kem đánh răng (chỉ hiện lúc đánh răng)
        p.part(0, 0, 0, w => { for (const [x, y, z, r] of [[-.34, .4, .75, .13], [-.36, .36, .95, .16], [-.32, .42, 1.14, .13], [-.15, .36, 1.33, .15], [.1, .38, 1.34, .13], [.3, .36, 1.18, .12], [-.42, .24, 1.05, .09], [-.02, .2, 1.36, .1], [.32, .3, .95, .1]]) lo(w, x, y, z, r, '#ffffff', { flat: 1 }); lo(w, -.5, .62, 1.2, .08, '#c9f1ff'); lo(w, .45, .75, 1.25, .1, '#c9f1ff'); });
      } } });
})();


// Hoạ sĩ Khỉ Lem: mũ nồi, áo choàng dính sơn, bảng màu cầm tay, cọ gài tai, đuôi chấm sơn
(function () {
  const PI = Math.PI, FUR = '#a5683a', SKIN = '#ffdcb0', INK = '#2b2140', RED = '#ff5d6c', SUN = '#ffd23f', SKY = '#3fb4f0', LEAF = '#63c95a', GRAPE = '#8f6ae0';
  G.CITY.npc({ id: 'nart', name: 'Hoạ sĩ Khỉ Lem', block: 'art', at: [-13.2, 4], face: .5, areas: ['ve', 'kn'], face2: '🐵',
    hello: ['Chào con! Chú là hoạ sĩ Khỉ Lem đây.', 'Đuôi chú cũng biết vẽ đó. Con xem này!', 'Mặt chú lem sơn rồi. Vẽ vui quá mà!'],
    look: { kind: 'monkey', color: FUR, top: '#fff6e6', bottom: '#4a5fae', sleeve: '#fff6e6', shoes: RED, s: 1.15,
      extraBody(p) {
        const T = p.T;
        // áo choàng loe, viền xanh, khăn cổ đỏ thắt nơ
        p.cyl(0, .38, 0, .7, .85, '#fff6e6', { r2: .44, seg: 16 }); p.cyl(0, .36, 0, .72, .1, SKY, { r2: .7, seg: 16 });
        p.ring(0, 1.46, 0, .37, .1, RED, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) p.ball(s * .17, 1.36, .42, .16, RED, { seg: 8, sy: .7, sz: .6, rz: s * .35 }); p.ball(0, 1.36, .48, .09, '#ffb0b0', { seg: 7 });
        // vết sơn trên áo
        for (const [a, y, r, c] of [[-.75, .62, .12, SUN], [-.5, .84, .09, RED], [-1, .9, .08, LEAF], [-.15, .56, .1, GRAPE], [2.5, .7, .15, SKY], [3.5, .85, .12, SUN]]) { const k = .7 - (y - .38) * .306; p.ball(Math.sin(a) * k, y, Math.cos(a) * k, r, c, { seg: 7, sz: .5, ry: a }); }
        // bảng màu trước bụng
        p.at(.36, .8, .74, .3, q => {
          const g = new T.CylinderGeometry(1, 1, 1, 18).rotateX(PI / 2); q.raw(g, 0, 0, 0, .44, .34, .07, '#e9b06a'); q.raw(g, -.16, -.17, .025, .1, .09, .05, '#8a5a34', { flat: 1 });
          [[-.27, .06, RED], [-.13, .2, SUN], [.08, .22, LEAF], [.26, .1, SKY], [.24, -.12, GRAPE]].forEach(([x, y, c]) => q.ball(x, y, .05, .085, c, { seg: 7, sz: .6 }));
        });
        // đuôi cong hình dấu hỏi, chóp chấm sơn xanh
        const V = [[0, .7, -.5], [.25, .5, -.9], [.7, .6, -1.05], [1, 1.05, -1], [.95, 1.5, -.95], [.65, 1.65, -.95], [.5, 1.42, -.95]].map(v => new T.Vector3(...v)); p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(V), 20, .085, 7), 0, 0, 0, 1, 1, 1, FUR, { flat: 1 }); p.ball(.5, 1.4, -.95, .16, SKY, { seg: 8, sy: 1.25 });
      },
      extraHead(p) {
        const y = .56;
        for (const s of [-1, 1]) {
          p.ball(s * .68, y + .06, -.02, .3, FUR, { seg: 10, sz: .5 }); p.ball(s * .7, y + .06, .1, .2, '#ffb9a0', { seg: 9, sz: .4 });
          p.ball(s * .2, y + .08, .34, .29, SKIN, { seg: 12, sy: 1.05 }); p.ball(s * .2, y + .08, .6, .1, INK, { seg: 9, sy: 1.2 }); p.ball(s * .2 + .03, y + .13, .69, .035, '#ffffff', { seg: 6 });
          p.raw(new p.T.TorusGeometry(.1, .024, 4, 7, PI), s * .21, y + .27, .57, 1, .6, 1, '#6b3f20', { ry: s * .3, rx: -.3 });
        }
        // mõm to cười tươi
        p.ball(0, y - .2, .42, .38, SKIN, { seg: 14, sy: .7, sz: .85 });
        p.raw(new p.T.TorusGeometry(.17, .028, 5, 10, PI), 0, y - .2, .735, 1, 1, 1, '#a8434f', { rz: PI });
        // má lem sơn
        p.ball(.41, y - .1, .52, .1, SKY, { seg: 7, sz: .45, ry: .6 }); p.ball(.47, y + .03, .46, .05, SKY, { seg: 6, sz: .5 }); p.ball(-.42, y - .1, .51, .09, SUN, { seg: 7, sz: .45, ry: -.6 });
        // chỏm tóc, mũ nồi lệch
        p.cyl(0, y + .38, 0, .5, .14, '#6b4fc0', { r2: .52, seg: 16, rz: .16 }); p.ball(-.12, y + .58, -.03, .72, GRAPE, { seg: 16, sy: .34, rz: .2 }); p.cyl(-.17, y + .78, -.03, .045, .2, '#6b4fc0', { seg: 6, rz: .25 }); p.ball(-.5, y + .68, .4, .1, SUN, { seg: 7, sy: .6 });
        // cọ gài tai
        p.cyl(.62, y + .1, -.42, .04, .95, SUN, { seg: 6, rx: 1.15, rz: -.1 }); p.cyl(.67, y + .47, .4, .06, .14, '#d5dfeb', { seg: 7, rx: 1.15 }); p.ball(.67, y + .57, .6, .085, RED, { seg: 8, sz: 1.7, rx: -.4 });
      } } });
})();

