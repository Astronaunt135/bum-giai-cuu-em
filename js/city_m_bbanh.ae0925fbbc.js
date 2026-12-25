// Nhiệm vụ Bean: Thợ bánh tí hon. Xây nhà bánh cho Chuột Nhắt: ba tầng vuông, cửa sổ tròn (lăn trốn mất, phải lái xe đuổi!), mái tam giác, rồi phô mai cho… mấy bạn chuột thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GOLD = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];
  const ICING = ['#ff8fb0', '#7ec8ff', '#8fdc9c', '#c3a1ff', '#ffb066'], PINK = '#ff6f9c', CHEESE = '#ffcf3a', SHAPES = ['circle', 'square', 'triangle'];

  // ---------- bánh ba hình: vẽ quanh TÂM hình, mặt quay về nam. Tam giác đều, vuông đúng bốn cạnh bằng nhau
  let tg = null; const triGeo = () => tg || (tg = (T => { const s = new T.Shape(); s.moveTo(-1.21, -.7); s.lineTo(1.21, -.7); s.lineTo(0, 1.396); s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); })(window.THREE));
  const layer = (p, k, r, z, d, c) => k === 'circle' ? p.cyl(0, 0, z, r * 1.08, d, c, { seg: 28, rx: PI / 2 }) : k === 'square' ? p.box(0, -r, z + d / 2, r * 2, r * 2, d, c) : p.raw(triGeo(), 0, 0, z, r, r, d, c);
  const cake = (p, k, c, o = {}) => {
    layer(p, k, 1, -.5, .4, o.cheese ? c : '#d9964a'); if (!o.cheese) layer(p, k, .97, -.1, .14, '#fff6e6'); layer(p, k, 1, o.cheese ? -.1 : .04, o.cheese ? .54 : .4, c); const y = k === 'triangle' ? -.05 : .12;
    if (o.cheese) { for (const [a, b, r] of k === 'triangle' ? [[-.62, -.42, .17], [.3, -.36, .2], [.02, .55, .15], [-.2, .02, .13]] : [[-.5, -.45, .2], [.45, -.4, .17], [.4, .45, .2], [-.4, .4, .14]]) p.ball(a, b, .44, r, '#e79a1c', { seg: 9, sz: .25 }); return; }
    layer(p, k, .84, .44, .04, '#fffaf0'); if (o.face === false) return void layer(p, k, .72, .47, .05, c);
    for (const s of [-1, 1]) { p.ball(s * .3, y, .52, .13, INK, { seg: 9, sz: .6 }); p.ball(s * .3 + .04, y + .05, .6, .05, '#ffffff', { seg: 5 }); p.ball(s * .52, y - .24, .5, .11, '#ff9fb2', { seg: 7, sz: .4 }); }
    for (let i = -2; i < 3; i++) p.ball(i * .08, y - .3 + i * i * .018, .52, .05, '#a8434f', { seg: 5 });
  };
  // ngả hình về phía máy quay cho khỏi bẹp
  const lean = (p, y, z, rx, s, f) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(0, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, 0, 0)), new T.Vector3(s, s, s))); f(p); p.M = old; };
  const LOW = { circle: 1.08, square: 1, triangle: .7 };                 // từ tâm xuống đáy
  const shown = (k, c, o) => p => lean(p, LOW[k] * 1.4 + .15, -2.5, -.3, 1.4, q => cake(q, k, c, o)), lying = (k, c, o) => p => lean(p, LOW[k] * 1.1 + .35, 0, -.55, 1.1, q => cake(q, k, c, o));
  const hat = (p, star) => { const w = star ? '#ffe37a' : '#ffffff'; p.cyl(0, 0, 0, .5, .45, w, { seg: 16, r2: .54 }); p.cyl(0, .04, 0, .53, .13, star ? '#ff9f1c' : PINK, { seg: 16 }); for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 3) * .38, .68, sin(i * PI / 3) * .38, .36, w, { seg: 9, sy: .85 }); p.ball(0, .85, 0, .45, w, { seg: 10, sy: .8 }); };
  const crown = p => { hat(p, 1); for (const x of [-1, 0, 1]) p.cyl(x * .3, .9, .1, .05, x ? .75 : 1, '#ff9f1c', { seg: 6, rz: -x * .75 }); SHAPES.forEach((k, i) => p.at((i - 1) * .88, 1.62 + (i === 1 ? .42 : 0), .2, 0, q => cake(q, k, [PINK, '#7ec8ff', CHEESE][i], { face: false }), .42)); };
  // chuột nhắt cao khoảng 1.9
  const mouse = c => p => {
    const f = '#b9b4c8'; for (const s of [-1, 1]) p.ball(s * .22, .12, .16, .18, '#ff9fb2', { seg: 7, sy: .6, sz: 1.4 }); p.ball(0, .58, 0, .46, f, { seg: 12, sy: 1.05 }); p.ball(0, .54, .2, .33, '#ffffff', { seg: 9 }); p.cyl(0, .9, 0, .36, .14, c, { seg: 12 }); p.ball(.2, .8, .36, .13, c, { seg: 7, sy: 1.6 });
    p.ball(0, 1.32, .04, .5, f, { seg: 14, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .48, 1.74, -.05, .32, f, { seg: 10, sz: .35 }); p.ball(s * .48, 1.74, .05, .21, '#ffb9c9', { seg: 9, sz: .35 }); p.ball(s * .19, 1.4, .47, .09, INK, { seg: 7 }); p.ball(s * .19 + .03, 1.44, .55, .032, '#ffffff', { seg: 5 }); p.ball(s * .48, .8, .2, .13, f, { seg: 6 }); }
    p.ball(0, 1.22, .52, .1, '#ff7fa5', { seg: 7 }); for (let i = 0; i < 6; i++) p.ball(.35 + i * .13, .3 + sin(i * .9) * .16 + i * .06, -.4, .065, '#ff9fb2', { seg: 5 });
  };

  const NAME = { circle: EN('A circle.'), square: EN('A square.'), triangle: EN('A triangle.') };
  const T = {
    plan: 'Tầng nhà hình vuông. Con đi nhặt bánh vuông nhé.', squares: EN('Find the squares!'), 
    win: 'Bây giờ mình gắn cửa sổ tròn nhé.', run: 'Ối! Bánh tròn lăn đi mất rồi!', car: 'Con lên xe đuổi theo bánh tròn nhé!',
    circle: EN('Where is the circle?'), got: 'Bánh tròn nhảy lên đầu con! Mình mang về tiệm nhé.', roof: 'Cửa sổ tròn đẹp quá! Nhà còn thiếu cái mái nhọn.',
    tri: EN('Where is the triangle?'), done: 'Nhà bánh xong rồi! Ơ, nhà rung rinh kìa!', who: 'A, Chuột Nhắt! Bạn ấy thèm phô mai hình tam giác.', tris: EN('Find the triangles!'),
    family: 'A, còn hai em chuột nữa! Cả nhà cùng ăn!', cup: 'Tặng con mũ vàng của thợ bánh tí hon!',
  };

  C.mission({ id: 'bbanh', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Thợ bánh tí hon', icon: '🧁', giver: 'nbakery', levels: 1, total: 4,
    story: h => [`${h} ơi, Chuột Nhắt chưa có nhà ở!`, 'Con làm thợ bánh, xây nhà bánh cho bạn nhé?'], end: 'Nhà bánh đẹp nhất phố! Cám ơn thợ bánh tí hon!',
    steps: async m => {
      const P = C.player, B = C.blocks.bakery, S = C.blocks.school, tx = B.x, tz = B.z - 1.2, FL = 2.5, at = (x, z) => ({ x: B.x + x, z: B.z + z });
      const spot = a => { C.pal.spot = a; }; m.clean(() => spot(null));
      const stand = async (x, z) => { const a = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(a.x, a.z); else await m.walk(a.x, a.z); P.yaw = 0; };
      const look = (o = {}) => { C.freeze(true); m.shot({ x: tx, z: tz + 2, y: 4.7, yaw: 0, dist: 21, pitch: .2, ...o }); };
      const house = []; let dance = [], wob = 0;
      const tick = now => { dance.forEach((r, i) => { r.g.position.y = .14 + Math.abs(sin(now * 4 + i * .9)) * .7; r.g.rotation.y = sin(now * 2 + i) * .4; }); house.forEach(r => { r.g.rotation.z = wob * sin(now * 16) * .035; }); };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const spots = [[-7.5, 7.5], [-2.8, 4], [3, 4.5], [7.5, 8]].map(a => at(...a));       // bốn chỗ thoáng, không bánh nào che bánh nào
      m.carry({ build: hat });

      // 1. nhặt ba bánh vuông: mỗi cái bay lên thành một tầng nhà
      await m.say(T.plan); const cols = G.shuffle(ICING.slice(1)), odd = pick(['circle', 'triangle']);
      await m.collect({ key: 'find-square', label: 'Find the squares', spots, items: [0, 1, 2].map(i => ({ ok: true, c: cols[i], build: lying('square', cols[i]) })).concat({ ok: false, k: odd, build: lying(odd, cols[3]) }), ask: T.squares, explain: o => NAME[o.k],
        found: async o => { const i = house.length, r = m.prop(p => cake(p, 'square', o.c, { face: false }), P.x, 2.5, P.z, { s: FL / 2, shadow: false }); house.push(r); await Promise.all([r.move(tx, FL * (i + .5) - .1, tz, 800, 3).then(() => G.sfx('pop')), m.say(NAME.square)]); } });

      // 2. cửa sổ tròn lăn trốn mất, lái xe đuổi theo tới trường
      look(); const R = 1.62, by = B.z + 3.2, run = m.prop(p => cake(p, 'circle', PINK), tx + 3.4, R, by, { s: 1.5, shadow: false }); G.sfx('pop'); m.shot({ x: tx + 2, z: by, y: 2.4, yaw: 0, dist: 15, pitch: .25 }); await m.say(T.win);
      const roll = (x, z) => { const g = run.g.position; run.g.rotation.z -= (x - g.x) / R; g.x = x; g.z = z; }, x0 = run.x;
      await Promise.all([m.tween(2200, u => roll(x0 + u * 12, by + u * 4)), m.say(T.run)]); m.shot(null); C.freeze(false);
      let last = C.now; const flee = now => { const dt = Math.min(.1, now - last), g = run.g.position, want = Math.min(S.x + 1, Math.max(g.x, P.x + 11)), d = Math.min(want - g.x, 13 * dt); last = now; roll(g.x + d, B.z + 10.4); g.y = R + .14 + (d > .001 ? Math.abs(sin(now * 7)) * .5 : Math.abs(sin(now * 4)) * .35); };
      C.W.ticks.add(flee); m.clean(() => C.W.ticks.delete(flee));
      await m.ride('buggy', { say: T.car }); await m.go('school', { icon: '🧁' }); C.W.ticks.delete(flee); run.remove(); const jeep = P.car; m.unride();
      if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (S.x + 9.5 - a) * u; jeep.z = b + (S.z + 14 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); }
      const el = C.who('nschool') ? 'nschool' : undefined, o1 = pick(['square', 'triangle']), shot = { y: 2.4, pitch: .36, dist: 17 };
      // hai bánh cùng màu hồng: chỉ khác nhau ở hình
      const opt = (k, ok, c) => { const dom = G.el('div', 'CT-c item', '🐾'); dom.style.position = 'relative'; dom.style.top = '190px'; return { ok, k, dom, y: 3, build: shown(k, c) }; };
      await m.choose({ key: 'circle', label: 'Where is the circle?', at: 'school', shot, options: [opt('circle', true, PINK), opt(o1, false, PINK)], ask: T.circle, explain: o => NAME[o.k], after: NAME.circle });
      C.freeze(true); P.yaw = 0; m.shot({ x: P.x, z: P.z, y: 2.6, yaw: 0, dist: 11, pitch: .3 }); const hop = m.prop(p => cake(p, 'circle', PINK), P.x, 2.2, P.z - 2.5, { shadow: false }); await hop.move(P.x, 4.2, P.z, 600, 1.5); hop.remove(); G.sfx('pop');
      m.carry({ build: p => { hat(p); p.at(0, 2.2, 0, 0, q => cake(q, 'circle', PINK), 1); } }); await m.say(T.got, el); m.shot(null); C.freeze(false);
      await m.go('bakery', { icon: '🏠' }); look(); m.carry({ build: hat }); const win = m.prop(p => cake(p, 'circle', PINK, { face: false }), P.x, 3.5, P.z, { shadow: false, s: .85 }); await win.move(tx, FL * 1.5 - .1, tz + .75, 900, 3); G.sfx('star');

      // 3. mái nhà tam giác
      await m.say(T.roof); m.shot(null); C.freeze(false); const o2 = pick(['square', 'circle']), rc = cols[3];
      await m.choose({ key: 'triangle', label: 'Where is the triangle?', at: 'bakery', shot, options: [opt('triangle', true, rc), opt(o2, false, rc)], ask: T.tri, explain: o => NAME[o.k], after: NAME.triangle });
      look({ y: 5.4, dist: 23 }); spot(at(6, 7)); const top = m.prop(p => { cake(p, 'triangle', rc, { face: false }); p.ball(0, 1.55, 0, .2, '#ff4d5e', { seg: 9 }); }, P.x, 3, P.z, { shadow: false, s: 1.5 }); await Promise.all([top.move(tx, FL * 3 + .7 * 1.5 - .1, tz, 1000, 3), stand(-5, 7)]); G.sfx('star'); house.push(top);

      // 4. nhà rung rinh, chuột nhảy ra, đòi phô mai tam giác
      wob = 1; await m.say(T.done); const leap = async (c, x) => { const r = m.prop(mouse(c), tx, FL * 1.1, tz + 1, { s: .4 }); G.sfx('pop'); const q = at(x, 3); await Promise.all([r.move(q.x, 0, q.z, 900, 3), m.tween(900, u => r.g.scale.setScalar(.4 + u * .9))]); dance.push(r); return r; };
      const nhat = await leap('#ff5d6e', 0); wob = 0; house.forEach(r => { r.g.rotation.z = 0; }); await m.say(T.who);
      const o3 = pick(['circle', 'square']), eat = []; spot(null); dance = []; await nhat.move(at(3, .3).x, 0, at(3, .3).z, 500, 1.5); dance = [nhat]; m.shot(null); C.freeze(false);
      await m.collect({ key: 'find-triangle', label: 'Find the triangles', at: 'bakery', spots, items: [0, 1, 2].map(() => ({ ok: true, build: lying('triangle', CHEESE, { cheese: 1 }) })).concat({ ok: false, k: o3, build: lying(o3, CHEESE, { cheese: 1 }) }), ask: T.tris, explain: o => NAME[o.k],
        found: async () => { const r = m.prop(p => cake(p, 'triangle', CHEESE, { cheese: 1 }), P.x, 2.5, P.z, { s: .8 }), q = at(-4.6 + eat.length * 1.1, -.6 + eat.length * .35); eat.push(r); await Promise.all([r.move(q.x, .7, q.z, 700, 3), m.say(NAME.triangle)]); } });

      // kết: còn hai em chuột nữa, mỗi bạn một miếng, kẹo màu rơi, mũ vàng
      look({ y: 4.6, dist: 23, z: tz + 3 }); spot(at(8, 5.5)); dance = []; await Promise.all([stand(-6.5, 6), nhat.move(at(0, 4).x, 0, at(0, 4).z, 500, 1.5)]); dance = [nhat]; wob = 1; await Promise.all([leap('#3fa9f5', -3), m.nap(300).then(() => leap('#7ed957', 3))]); wob = 0; house.forEach(r => { r.g.rotation.z = 0; });
      await Promise.all(eat.map((r, i) => { const q = at((i - 1) * 3 + 1.35, 4.6); return r.move(q.x, .7, q.z, 700, 2); })); await m.say(T.family);
      const candy = m.prop(p => { for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 2.5 + (i * 37 % 70) / 9, x = cos(a) * r; p.box(x, (i * 53 % 97) / 8, sin(a) * r * .5, .16, .42, .16, [...ICING, GOLD][i % 6], { rz: i, ry: i * 2 }); } }, tx, 9, tz + 2, { shadow: false }); G.sfx('win'); m.tween(2600, u => { candy.g.position.y = 9 - u * 9; }).catch(() => {});
      await m.nap(1500); m.carry({ build: crown }); m.shot({ x: P.x, z: P.z, y: 2.7, yaw: 0, dist: 10, pitch: .2 }); G.sfx('star'); await m.say(T.cup);
    },
    lines: () => [...Object.values(T), ...Object.values(NAME)] });
})();


// Nhiệm vụ Bean: Đội trưởng bóng bay. Vịt con Tí Tí thèm bay: buộc bóng vào giỏ, gió cuốn giỏ sang trạm cứu hỏa, lái xe đi tìm, đưa bạn về, và… ai tự vỗ cánh bay được thế kia?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', BEAK = '#ff9a2e', YEL = '#ffd84d';
  const COL = ['#ff4d5e', '#3fa9f5', '#ffc21f', '#5cc54a', '#b06cf0'], pick = a => a[Math.floor(Math.random() * a.length)];
  const WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'], bal = n => `${WORD[n]} balloon${n > 1 ? 's' : ''}`;
  const please = n => EN(`${bal(n)}, please!`), named = n => EN(`${bal(n)}.`), find = n => EN(`Find ${bal(n).toLowerCase()}!`), num = n => EN(`${WORD[n]}!`);

  // ---------- hình vẽ
  const balloon = (p, x, y, z, r, c) => { p.ball(x, y, z, r, c, { seg: 14, sy: 1.18 }); p.cone(x, y - r * 1.36, z, r * .2, r * .26, c, { seg: 7 }); p.ball(x - r * .36, y + r * .5, z + r * .74, r * .17, '#ffffff', { seg: 7, sy: 1.5, sz: .5 }); };
  const string = (p, x1, y1, x2, y2, z) => p.box(x1, y1, z, .055, Math.hypot(x2 - x1, y2 - y1), .055, '#ffffff', { rz: -Math.atan2(x2 - x1, y2 - y1), flat: 1 });
  // n quả xếp thành vòng cung một hàng, quả nào cũng thấy rõ để đếm
  const bunch = (p, n, y0, y, k = .4, c0 = 0) => { for (let i = 0; i < n; i++) { const u = i - (n - 1) / 2, x = u * 1.42, h = y - u * u * .2; string(p, u * k, y0, x, h - .8, -.35); balloon(p, x, h, -.35, .64, COL[(i + c0) % 5]); } };
  const helmet = (p, y) => { p.ball(0, y, 0, .62, '#e8392f', { seg: 14, sy: .8 }); p.ball(0, y - .06, .06, .86, '#c92a24', { seg: 14, sy: .12, sz: 1.08 }); p.ball(0, y + .1, 0, .1, '#ffd95c', { seg: 10, ry2: .47, sz: 6 }); p.cyl(0, y + .1, .56, .2, .08, '#ffc93d', { seg: 12, rx: PI / 2 - .3 }); };
  const head = (p, y, hat) => {
    p.ball(0, y, 0, .52, YEL, { seg: 14 }); p.ball(0, y - .1, .55, .2, BEAK, { seg: 10, sy: .5, sz: 1.2 });
    for (const s of [-1, 1]) { p.ball(s * .21, y + .1, .44, .095, INK, { seg: 8, sy: 1.25 }); p.ball(s * .21 + .03, y + .15, .52, .035, '#ffffff', { seg: 5 }); p.ball(s * .36, y - .1, .37, .1, '#ff9fb2', { seg: 6, sz: .5 }); }
    if (hat) helmet(p, y + .42); else p.cone(0, y + .44, 0, .09, .34, '#ffb800', { seg: 6, rx: -.35 });
  };
  const wing = p => p.ball(.42, 0, 0, .46, '#ffc02e', { seg: 9, sy: .22, sz: .7 });
  // giỏ mây có vịt con, n quả bóng; cả giỏ đung đưa
  const drawBasket = (q, n, o) => {
    q.cyl(0, 0, 0, .82, 1.05, '#c98a4b', { r2: 1.05, seg: 18 }); for (const y of [.28, .62]) q.ring(0, y, 0, .87 + y * .17, .06, '#a86a35', { seg: 20, rx: PI / 2 }); q.ring(0, 1.05, 0, 1.03, .11, '#8a5a34', { seg: 20, rx: PI / 2 });
    for (const s of [-1, 1]) q.ball(s * .2, .68, 1, .2, '#ff6f91', { seg: 8, sz: .5, sy: .75 }); q.ball(0, .68, 1.05, .1, '#ffffff', { seg: 6 });
    if (!o.empty) { q.ball(0, 1.15, 0, .62, YEL, { seg: 12 }); if (n) for (const s of [-1, 1]) q.ball(s * .68, 1.35, .1, .32, '#ffc02e', { seg: 8, sy: .4, rz: s * .5 }); head(q, 1.95, o.hat); }
    bunch(q, n, 1.1, 4.7, .5);
  };
  const flap = (p, y, dx, v) => { for (const s of [-1, 1]) p.part(s * dx, y, 0, q => q.at(0, 0, 0, s < 0 ? PI : 0, wing), (g, t) => { g.rotation.z = s * sin(t * v) * .75; }); };
  // không bóng: đứng dưới đất, vỗ cánh lia lịa; có bóng: đung đưa
  const basket = (m, n, x, y, z, o = {}) => m.prop(p => { if (!n) { drawBasket(p, 0, o); return flap(p, 1.4, .5, 13); } p.part(0, 0, 0, q => drawBasket(q, n, o), (g, t) => { g.rotation.z = sin(t * 1.7) * .05; g.position.y = .12 + sin(t * 2.1) * .12; }); }, x, y, z, { s: 1.15, sr: 1.2 });
  const flyer = p => {
    p.ball(0, .7, 0, .58, YEL, { seg: 12, sz: 1.15 }); p.cone(0, .8, -.55, .22, .5, YEL, { seg: 7, rx: -1.1 }); head(p, 1.42, true); for (const s of [-1, 1]) p.ball(s * .2, .14, .1, .16, BEAK, { seg: 7, sy: .4, sz: 1.5 });
    flap(p, .85, .42, 15);
  };
  let tint = 0; const loose = p => { p.cone(0, 0, 0, .24, .26, '#fff3df', { seg: 8 }); string(p, 0, .2, 0, 1.1, 0); balloon(p, 0, 1.75, 0, .68, COL[tint++ % 5]); };

  // ---------- lời
  const S = {
    b: 'Phụt! Bóng xì hơi rồi. Mình lấy thêm bóng nhé!', c: 'Bay rồi! Ối, gió thổi giỏ sang trạm cứu hỏa rồi!',
    ride: 'Đội trưởng lên xe đi tìm Tí Tí nhé!', walk: 'Con vào sân trạm cứu hỏa nhé.',
    d0: 'Gâu gâu! Tí Tí trốn sau một chùm bóng đấy.', d1: 'Ú òa! Tí Tí đội mũ nặng quá, chưa bay được!', e1: 'Bay lên rồi! Chú tặng Tí Tí cái mũ luôn.', home: 'Con đưa Tí Tí về với mẹ nhé!',
    f: 'Ơ kìa! Tí Tí tự vỗ cánh bay được rồi!',
  };

  C.mission({ id: 'bbong', kid: 'bean', area: 'so', skill: 'so.tia', title: 'Đội trưởng bóng bay', icon: '🎈', giver: 'npark', levels: 1, total: 4,
    story: h => [`${h} ơi, vịt con Tí Tí muốn bay lên trời!`, 'Con làm đội trưởng, buộc bóng bay vào giỏ nhé!'],
    end: 'Cô tặng đội trưởng chùm bóng này. Cám ơn con!',
    steps: async m => {
      const P = C.player, park = C.blocks.park, fire = C.blocks.fire, X = park.x, Z = park.z, FX = fire.x, FZ = fire.z;
      const [n1, n2, n4] = pick([[2, 3, 4], [2, 3, 5], [1, 3, 5], [1, 4, 5]]);      // càng về sau càng nhiều bóng; mỗi lượt đếm thành tiếng tối đa 10 quả
      const near = (x, z, o = {}) => m.shot({ x, z, y: 3, yaw: 0, dist: 15, pitch: .28, ...o });
      const lift = (n, who, after) => m.count({ key: 'lay-' + n, label: `Lấy ${n} quả bóng bay`, n, spread: Math.min(6, n + 2), at: who === 'nfire' ? 'fire' : 'park', item: { icon: '🎈', build: loose },
        ask: () => m.say(please(n), who), explain: got => m.say(named(got), who), tick: got => { m.say(num(got), who).catch(() => {}); }, after });

      // mở: vịt con vỗ cánh trong giỏ
      let b = basket(m, 0, X, 0, Z - .6); m.freeze(true); near(X, Z);
      await m.tween(1100, u => { b.g.position.y = b.y0 + Math.abs(sin(u * PI * 3)) * .5; }); m.shot(null); m.freeze(false);

      // 1. hai hoặc ba quả: giỏ nhấc lên một tí, rồi bóng xì hơi bay vèo
      await lift(n1, 'npark', async () => {
        b.remove(); b = basket(m, n1, X, 0, Z - .6); near(X, Z); G.sfx('star'); await b.move(X, 1, Z - .6, 1000);
        b.remove(); b = basket(m, 0, X, 1, Z - .6); const zip = Array.from({ length: n1 }, (_, i) => m.prop(p => balloon(p, 0, 0, 0, .55, COL[i]), X + (i - (n1 - 1) / 2) * 1.6, 5.4, Z - 1, { shadow: false })); G.sfx('pop');
        const talk = m.say(S.b); talk.catch(() => {}); b.move(X, 0, Z - .6, 700).catch(() => {});
        await m.tween(2400, u => zip.forEach((k, i) => { const a = u * PI * 7 + i * PI; k.g.position.set(k.x + sin(a) * 3.2 * (1 - u * .3), 5.4 + cos(a * 1.3) * 1.3 + u * 2, k.z + cos(a) * 1.5); k.g.rotation.z = a; k.g.scale.setScalar(Math.max(.05, 1 - u)); }));
        zip.forEach(k => k.remove()); await talk;
      });

      // 2. ba hoặc bốn quả: bay thật, gió cuốn sang trạm cứu hỏa
      await lift(n2, 'npark', async () => {
        b.remove(); b = basket(m, n2, X, 0, Z - .6); near(X, Z, { y: 4, dist: 18 }); G.sfx('star'); await b.move(X, 3, Z - .6, 1500);
        const talk = m.say(S.c); talk.catch(() => {}); await b.move(X - 26, 8, Z + 3, 3200, 1.5); await talk; b.remove();
      });

      // lái xe đi tìm
      await m.ride('buggy', { say: S.ride }); await m.go({ x: (X + FX) / 2, z: Z + 8 }, { icon: '🎈' }); m.unride(); await m.go('fire', { say: S.walk, icon: '🚒' });

      // 3. tìm đúng chùm bóng của Tí Tí
      await m.choose({ key: 'tim-' + n2, label: `Tìm chùm ${n2} quả bóng`, at: 'fire', gap: 7.4, shot: { y: 1.8, dist: 18, pitch: .62 },
        options: [n2, 1].map(n => ({ ok: n === n2, n, color: '#fff3df', build: p => { p.soft(0, .15, -.35, 1.1, .8, .9, '#ff9fc4', { b: .12 }); p.box(0, .15, -.35, .2, .84, .95, '#ffffff'); bunch(p, n, .9, 3.3, .2, n === 1 ? 1 : 0); } })),
        ask: again => m.say(again ? find(n2) : [S.d0, find(n2)], 'nfire'), explain: o => m.say(named(o.n), 'nfire'),
        after: async () => {
          const x = P.x + (P.x < FX ? 3 : -3), z = P.z; near((x + P.x) / 2, z, { dist: 13, y: 2.4 }); b = basket(m, 0, x, 0, z, { hat: true }); G.sfx('star'); await m.tween(700, u => { b.g.scale.setScalar(.1 + u * 1.05); b.g.position.y = b.y0 + sin(u * PI) * 1.6; });
          await m.say(S.d1, 'nfire'); b.remove();
        } });

      // 4. mũ nặng nên cần nhiều bóng hơn
      b = basket(m, 0, FX, 0, FZ - .4, { hat: true }); m.freeze(true); near(FX, FZ); await m.tween(900, u => { b.g.position.y = b.y0 + Math.abs(sin(u * PI * 2)) * .25; }); m.shot(null); m.freeze(false);
      await lift(n4, 'nfire', async () => { b.remove(); b = basket(m, n4, FX, 0, FZ - .4, { hat: true }); near(FX, FZ, { y: 4, dist: 18 }); G.sfx('star'); await b.move(FX, 2.6, FZ - .4, 1400); await m.say(S.e1, 'nfire'); b.remove(); });

      // đội cả giỏ bay về công viên
      m.carry({ build: p => p.at(0, 0, 0, 0, q => drawBasket(q, n4, { hat: true }), .72) }); await m.go({ x: X - 7, z: Z + 8 }, { say: S.home, icon: '🦆' });

      // kết: vịt con tự bay
      m.freeze(true); m.carry(null); C.pal.spot = { x: X - 4.6, z: Z + 9.6 }; m.clean(() => { C.pal.spot = null; }); const bx = X - 3.4, bz = Z + 6.5; b = basket(m, n4, bx, 3, bz, { hat: true }); near(X - 5.5, Z + 7, { y: 3.2, dist: 16, pitch: .24 });
      await Promise.all([m.walk(X - 7, Z + 8.4), m.npcTo('npark', X - 10.4, Z + 7), b.move(bx, 0, bz, 1300)]); P.yaw = 0;
      b.remove(); b = basket(m, n4, bx, 0, bz, { empty: true }); const d = m.prop(flyer, bx, 1.2, bz); G.sfx('star'); const talk = m.say(S.f); talk.catch(() => {});
      await m.tween(5200, u => { const a = u * PI * 4, r = 3.6 * (1 - u * .15); d.g.position.set(X - 7 + cos(a) * r, 1.4 + Math.min(1, u * 4) * 2.4 + sin(a * 2) * .35, Z + 7.6 + sin(a) * 2.2); d.g.rotation.y = -a; });
      d.g.rotation.y = 0; await talk; b.remove(); m.carry({ build: p => p.at(0, -.4, 0, 0, q => bunch(q, n4, 0, 2.9, .1), .8) });
      const up = [-13, -10, -2, 1.5, 4].map((x, i) => m.prop(p => { string(p, 0, 0, 0, 1.2, 0); balloon(p, 0, 1.9, 0, .7, COL[i]); }, X + x, 0, Z + 2 + (i % 2) * 2, { shadow: false })); up.forEach((k, i) => k.move(k.x + (i - 2) * .6, 9 + i % 3 * 1.5, k.z, 6500).catch(() => {}));
      m.jump();
    },
    lines: () => [...Object.values(S), ...[1, 2, 3, 4, 5].flatMap(n => [please(n), find(n)]), ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap(n => [named(n), num(n)])] });
})();


// Nhiệm vụ Bean: Đội trưởng gom cá. Cá voi hắt xì, đàn cá ngồi bong bóng bay khắp phố: gom cá theo màu, ra bãi biển đón bạn cá đeo kính râm, tìm nhà đúng màu, và… ai đang làm cá voi ngứa mũi thế?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  // xanh dương và xanh lá không bao giờ đi cùng một câu (tiếng Việt đều gọi là xanh)
  const COL = { blue: ['#2673f0', '#1c55c4'], green: ['#2fb344', '#1f8a35'], red: ['#f0302c', '#c01c22'], yellow: ['#ffe324', '#fbd000'] };
  const PAD = '#fff3df';                                             // bệ màu kem để không lẫn với màu đang hỏi
  const COOL = ['blue', 'green'], WARM = ['red', 'yellow'], BOW = ['#f0302c', '#ff9330', '#ffd81f', '#2fb344', '#2673f0', '#9a5be0'];

  // cá mập mạp dài khoảng 2.2, đầu hướng +x, tâm ở gốc. stripes: cá bảy màu; shades: đeo kính râm
  const fish = (p, a, b, o = {}) => {
    if (o.stripes) for (let i = 0; i < 6; i++) { const x = .62 - i * .25; p.ball(x, 0, 0, Math.sqrt(1 - (x / .95) ** 2) * .72 + .06, BOW[i], { seg: 12, sz: .78 }); }
    else p.ball(0, 0, 0, .95, a, { ry2: .76, sz: .6, seg: 16 });
    p.cone(-1.38, 0, 0, .62, .85, b, { rz: -PI / 2, seg: 5 }); p.cone(-.15, .58, 0, .36, .55, b, { rz: .45, seg: 5 });
    for (const k of [-1, 1]) {
      p.ball(-.12, -.18, k * .56, .3, b, { sy: .6, sz: .3, ry: k * .5, seg: 7 });
      if (o.shades) p.cyl(.48, .2, k * .46, .3, .1, INK, { rx: k * PI / 2, seg: 14 }); else { p.ball(.5, .2, k * .4, .22, '#ffffff', { seg: 9 }); p.ball(.57, .21, k * .53, .125, INK, { seg: 8 }); p.ball(.61, .27, k * .63, .045, '#ffffff', { seg: 5 }); }
    }
    if (o.shades) p.box(.8, .24, 0, .1, .1, .75, INK); p.ball(.93, -.16, 0, .13, '#ff9fb2', { seg: 6 });
  };
  const bubble = (p, y, r) => { p.ring(0, y, 0, r, .07, '#bff1ff', { seg: 28 }); p.ring(0, y, 0, r * .8, .05, '#ffffff', { seg: 4 * 5, rx: PI / 2 }); p.ball(-r * .5, y + r * .62, .35, .17, '#ffffff', { seg: 7 }); p.ball(-r * .7, y + r * .32, .35, .09, '#ffffff', { seg: 6 }); };
  const swim = (c, o = {}) => p => { bubble(p, 1.75, 1.62); p.at(.15, 1.75, 0, -.45, q => fish(q, ...COL[c], o)); };
  const ball = c => p => { p.ball(0, 1.1, 0, 1, COL[c][0], { seg: 18 }); p.ball(-.38, 1.55, .72, .2, '#ffffff', { seg: 8 }); p.ball(-.6, 1.25, .76, .1, '#ffffff', { seg: 6 }); };
  // nhà san hô một màu, cửa tròn tối để cá ngồi vào
  const house = c => p => { const [a, b] = COL[c]; p.cyl(0, 0, 0, 1.95, 2.9, a, { r2: 1.6, seg: 18 }); p.cone(0, 2.8, 0, 2.2, 1.9, b, { seg: 18 }); p.ball(0, 4.75, 0, .34, a, { seg: 9 }); for (const s of [-1, 1]) { p.cyl(s * 2, 0, .1, .62, 1.9, a, { seg: 10 }); p.cone(s * 2, 1.85, .1, .8, 1.2, b, { seg: 10 }); } p.cyl(0, 1.5, 1.35, 1.2, .6, b, { rx: PI / 2, seg: 20 }); p.cyl(0, 1.5, 1.45, .98, .54, '#123a5c', { rx: PI / 2, seg: 20 }); };
  const starShape = (p, c) => { p.ball(0, 0, 0, .32, c, { seg: 8, sz: .6 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + PI / 2; p.cone(cos(a) * .2, sin(a) * .2, 0, .24, .62, c, { rz: a - PI / 2, seg: 4 }); } };

  const FIND = c => EN(`Find the ${c} fish!`), WHERE = c => EN(`Where is the ${c} fish?`), HOME = c => EN(`Find the ${c} house!`), BUB = c => EN(`Find the ${c} bubbles!`);
  const FISH = c => EN(`A ${c} fish.`), YES = c => EN(`A ${c} fish!`), HOUSE = c => EN(`A ${c} house.`), BALL = c => EN(`A ${c} bubble.`);
  const T = {
    a1: 'Hắt… hắt… hắt xì! Ối, cá bay đi hết rồi!', in: 'Tõm! Cá về bể rồi. Còn một bạn bay ra biển!',
    car: 'Con lên xe đi đón bạn ấy nhé.', sun: 'Ô, có hai bạn cá đeo kính râm tắm nắng!',
    hat: 'Bạn cá ngồi trên đầu con! Mình về Thủy Cung nhé.', room: 'Nhà của bạn cá cùng màu với bạn đấy.',
    itch: 'Tõm! Cá vào nhà rồi. Ơ, ai cù mũi cá voi thế?', who: 'Cá bảy màu kìa! Con nhặt bong bóng làm cầu thang nhé.',
    hop: 'Boing! Boing! Hấp! Cá làm mũ cho con!', stars: 'Hắt… hắt… hắt xì! Ha ha, bay ra toàn ngôi sao!',
  };

  C.mission({ id: 'bca', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Đội trưởng gom cá', icon: '🐟', giver: 'naqua', levels: 1, total: 4,
    story: h => [`${h} ơi, cá voi trên nóc bị ngứa mũi!`, 'Con làm đội trưởng, trông đàn cá giúp chú nhé?'], end: 'Đàn cá về đủ rồi. Cám ơn đội trưởng nhí!',
    steps: async m => {
      const P = C.player, A = C.blocks.aqua, B = C.blocks.beach, at = (x, z) => ({ x: A.x + x, z: A.z + z }), SP = at(1.7, -9.6);
      const c1 = pick(COOL), n1 = pick(WARM), c2 = pick(WARM), n2 = pick(COOL), n3 = pick(COOL), c4 = COOL.find(c => c !== c1), n4 = pick(WARM);
      const also = p => { p.catch(() => {}); return p; }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const stand = async (x, z) => { const q = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = 0; };
      // vật bơi, nhảy tại chỗ
      const live = [], tick = t => live.forEach((r, i) => r.f(r, t, i)); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const whale = dist => m.shot({ ...at(0, -4), y: 7.5, yaw: 0, dist, pitch: .2 });
      const sneeze = async (n, make, s) => { G.sfx('pop'); await Promise.all(Array.from({ length: n }, async (_, i) => { await m.nap(i * 110); const a = -.35 + i / (n - 1) * (PI + .7), r = m.prop(make(i), SP.x, 14, SP.z, { s, shadow: false }); await r.move(SP.x + cos(a) * 30, 4 + (i % 3) * 5, SP.z + Math.abs(sin(a)) * 24 + 4, 1900, 7); r.remove(); })); };

      // mở: cá voi hắt xì, cá bay tung lên trời
      C.freeze(true); whale(31); await m.nap(700); const all = ['blue', 'red', 'green', 'yellow']; const s1 = also(m.say(T.a1)); await m.nap(1700); await Promise.all([sneeze(8, i => swim(all[i % 4]), .9), s1]); m.shot(null); C.freeze(false);

      // 1. gom ba bạn cá cùng màu; mỗi bạn nhảy tõm vào bể
      let k = 0; await m.collect({ key: 'fish-' + c1, label: `Find the ${c1} fish`, at: 'aqua', items: [0, 1, 2].map(() => ({ ok: true, build: swim(c1) })).concat({ ok: false, build: swim(n1) }), ask: FIND(c1), explain: () => FISH(n1),
        found: async () => { const i = k++, q = at(-6.45, -5.9), r = m.prop(p => fish(p, ...COL[c1]), P.x, 2.8, P.z, { shadow: false, s: .8 }); await Promise.all([m.say(YES(c1)), r.move(q.x, 1.55 + i * 1.05, q.z, 1000, 4).then(() => { G.sfx('pop'); live.push({ g: r.g, f: (o, t) => { const u = t * .8 + i * 2; o.g.position.x = q.x + sin(u) * 2.1; o.g.rotation.y = cos(u) > 0 ? 0 : PI; } }); })]); } });
      C.freeze(true); m.shot({ ...at(-6.45, -5), y: 2.6, yaw: 0, dist: 13, pitch: .22 }); await m.nap(500); await m.say(T.in); m.shot(null); C.freeze(false);

      // 2. ra bãi biển đón bạn cá đeo kính râm
      await m.ride('buggy', { say: T.car }); await m.go('beach', { icon: '🏖️' }); const jeep = P.car; m.unride();
      if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (B.x + 9.5 - a) * u; jeep.z = b + (B.z + 14 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); }
      await m.say(T.sun);
      await m.choose({ key: 'where-' + c2, label: `Where is the ${c2} fish?`, at: 'beach', options: [{ ok: true, c: c2, color: PAD, build: swim(c2, { shades: 1 }) }, { ok: false, c: n2, color: PAD, build: swim(n2, { shades: 1 }) }], ask: WHERE(c2), explain: o => FISH(o.c), after: YES(c2) });
      m.carry({ build: p => p.at(0, .1, 0, 0, swim(c2, { shades: 1 }), .72) }); C.freeze(true); P.yaw = 0; m.shot({ x: P.x, z: P.z, y: 2.6, yaw: 0, dist: 11, pitch: .3 }); await m.say(T.hat); m.shot(null); C.freeze(false);

      // 3. đưa về đúng nhà cùng màu
      const side = pick([-1, 1]), hx = s => at(s * 6, -1.2), h1 = hx(side), h2 = hx(-side); m.prop(house(c2), h1.x, 0, h1.z, { shadow: false }); m.prop(house(n3), h2.x, 0, h2.z, { shadow: false });
      await m.go('aqua', { icon: '🏠' }); C.freeze(true); m.shot({ ...at(0, 2.6), y: 2.4, yaw: 0, dist: 20, pitch: .46 }); bum(at(3, 10)); await stand(0, 9.5); await m.say(T.room);
      await m.choose({ key: 'house-' + c2, label: `Find the ${c2} house`, options: [{ ok: true, c: c2, color: PAD, at: at(side * 6, 3.6) }, { ok: false, c: n3, color: PAD, at: at(-side * 6, 3.6) }], ask: HOME(c2), explain: o => HOUSE(o.c), after: HOUSE(c2) });
      C.freeze(true); bum(at(side * 1.6, 5)); m.carry(null); m.shot({ ...at(side * 6, 1), y: 2.2, yaw: 0, dist: 14, pitch: .3 }); const f2 = m.prop(p => p.at(0, 0, 0, -1.1, q => fish(q, ...COL[c2], { shades: 1 })), P.x, 3.2, P.z, { shadow: false, s: .8 });
      await f2.move(h1.x, 1.4, h1.z + 2, 900, 2.5); G.sfx('star'); live.push({ g: f2.g, f: (o, t) => { o.g.position.y = 1.54 + sin(t * 3) * .12; } }); await m.nap(500);

      // 4. ai cù cá voi? cá bảy màu nhảy trên vòi nước; nhặt bong bóng làm cầu thang
      whale(29); await m.nap(500); await m.say(T.itch); const rb = m.prop(p => p.at(0, 0, 0, -.4, q => fish(q, 0, '#ff7ac0', { stripes: 1 })), SP.x, 16.4, SP.z, { s: 1.35, shadow: false }), dance = { g: rb.g, f: (o, t) => { o.g.position.y = 16.5 + Math.abs(sin(t * 3)) * .9; o.g.rotation.y = sin(t * 2) * .7; } };
      live.push(dance); G.sfx('star'); m.shot({ ...at(1, -6), y: 12.5, yaw: 0, dist: 19, pitch: .12 }); await m.nap(600); await m.say(T.who); m.shot(null); C.freeze(false); bum(null);
      const ST = [[-5, 10.4, -3.4], [-3.4, 7.3, -1.4], [-1, 4.2, .2]]; let j = 0; const steps = [];
      await m.collect({ key: 'bubble-' + c4, label: `Find the ${c4} bubbles`, at: 'aqua', items: [0, 1, 2].map(() => ({ ok: true, build: ball(c4) })).concat({ ok: false, build: ball(n4) }), ask: BUB(c4), explain: () => BALL(n4),
        found: async () => { const [x, y, z] = ST[2 - j++], q = at(x, z), r = m.prop(ball(c4), P.x, 2.6, P.z, { shadow: false }); steps.unshift(r); await Promise.all([m.say(BALL(c4)), r.move(q.x, y - 1.1, q.z, 1000, 3)]); G.sfx('pop'); } });
      C.freeze(true); bum(at(3.4, 6)); await stand(-1, 5.5); m.shot({ ...at(0, -2), y: 7.6, yaw: 0, dist: 29, pitch: .2 }); await m.nap(900);
      live.splice(live.indexOf(dance), 1); rb.y0 = rb.g.position.y; rb.g.rotation.y = 0; const hops = also(m.say(T.hop));
      for (const r of steps) { await rb.move(r.x, r.y0 + 2.9, r.z, 750, 2.2); G.sfx('pop'); const y = r.g.position.y; m.tween(400, u => { r.g.position.y = y - sin(u * PI) * .5; }).catch(() => {}); await m.nap(120); }
      await rb.move(P.x, 3.3, P.z, 750, 2.2); rb.remove(); G.sfx('star'); m.carry({ build: p => p.at(0, .85, 0, -.4, q => fish(q, 0, '#ff7ac0', { stripes: 1 })) }); m.shot({ x: P.x, z: P.z, y: 2.6, yaw: 0, dist: 11, pitch: .25 }); await hops; await m.nap(700);
      // kết: cá voi hắt xì lần nữa, sao bay ra và treo thành cầu vồng sao trên sân
      m.shot({ ...at(0, -2), y: 5.6, yaw: 0, dist: 33, pitch: .2 }); await m.nap(400); const s2 = also(m.say(T.stars)); await m.nap(1700); G.sfx('win');
      const sky = Array.from({ length: 13 }, async (_, i) => { await m.nap(i * 70); const a = PI * i / 12, r = m.prop(p => starShape(p, BOW[i % 6]), SP.x, 14, SP.z, { s: 1.7, shadow: false }), q = at(cos(a) * 11.5, .5); await r.move(q.x, 2 + sin(a) * 9.6, q.z, 1300, 4); live.push({ g: r.g, f: (o, t) => { o.g.rotation.z = sin(t * 2.5 + i) * .35; } }); });
      await Promise.all([...sky, s2]); await m.nap(600);
    },
    lines: () => [...Object.values(T), ...[...COOL, ...WARM].flatMap(c => [FIND, WHERE, HOME, BUB, FISH, YES, HOUSE, BALL].map(f => f(c)))] });
})();


// Nhiệm vụ Bean: Cái ôm cho Nhím. Bean làm bưu tá nhí: tặng quà, nghe "please", "thank you", ôm và vẫy tay. Nhím cũng muốn ôm mà gai nhọn làm nổ bóng… cho tới khi con mở gói quà cuối cùng!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', RED = '#f23b55', PINK = '#ff7fa8', CREAM = '#fff6e6', GOLD = '#ffcf45', pick = a => a[Math.floor(Math.random() * a.length)];
  const eyes = (p, y, z, dx, r = .11) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .35, y + r * .4, z + r * .75, r * .4, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx, r = .13) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, r, '#ff9fb2', { seg: 6, sz: .5 }); };
  let hg = null; const heartGeo = T => { if (hg) return hg; const s = new T.Shape(); s.moveTo(0, -.6); s.bezierCurveTo(-1.15, .2, -.6, 1, 0, .42); s.bezierCurveTo(.6, 1, 1.15, .2, 0, -.6); return (hg = new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelThickness: .1, bevelSize: .08, bevelSegments: 2, curveSegments: 7 }).translate(0, 0, -.1)); };
  const heart = (p, x, y, z, k, c = RED) => p.raw(heartGeo(p.T), x, y, z, k, k, k, c, { top: '#ff8fa6' });

  // ---------- gói quà: hộp vuông, nơ to, trái tim ở mặt trước
  const BOX = { pink: ['#ff8fb8', '#ffffff'], blue: ['#4db4f0', GOLD], purple: ['#9a6be8', '#ffb3d1'] };
  const bow = (p, y, c) => { for (const s of [-1, 1]) p.ball(s * .36, y + .18, 0, .34, c, { seg: 9, sy: .7, sz: .5, rz: s * .45 }); p.ball(0, y + .12, 0, .17, c, { seg: 8 }); };
  const box = (p, k) => { const [c, r] = BOX[k]; p.soft(0, 0, 0, 1.6, 1.15, 1.5, c, { b: .12 }); p.box(0, -.01, 0, .3, 1.17, 1.53, r); p.box(0, -.01, 0, 1.63, 1.17, .3, r); heart(p, 0, .58, .8, .3); };
  const lid = (p, k) => { const [c, r] = BOX[k]; p.soft(0, 0, 0, 1.82, .32, 1.72, c, { b: .1 }); p.box(0, .01, 0, .32, .33, 1.75, r); p.box(0, .01, 0, 1.85, .33, .32, r); bow(p, .3, r); };
  const parcel = k => p => { box(p, k); p.at(0, 1.1, 0, 0, q => lid(q, k)); };
  const tower = l => p => l.forEach((k, i) => p.at((i % 2) * .14 - .07, i * 1.0, 0, (i - 1) * .22, q => { box(q, k); q.at(0, 1.05, 0, 0, a => (i === l.length - 1 ? lid(a, k) : a.soft(0, 0, 0, 1.8, .28, 1.7, BOX[k][0], { b: .1 }))); }, .72));

  // ---------- hai dáng gấu bông trên bệ: ôm nhau, và vẫy tay
  const teddy = (p, c, m, o = {}) => {
    for (const s of [-1, 1]) { p.ball(s * .27, .2, .12, .25, c, { seg: 8, sz: 1.3 }); p.ball(s * .4, 2.12, 0, .22, c, { seg: 8 }); p.ball(s * .4, 2.12, .13, .12, m, { seg: 7 }); }
    p.ball(0, .82, 0, .56, c, { seg: 12, sy: 1.1 }); p.ball(0, .8, .27, .37, m, { seg: 9 }); p.ball(0, 1.68, 0, .57, c, { seg: 14 }); p.ball(0, 1.54, .43, .23, m, { seg: 9, sy: .8 }); p.ball(0, 1.62, .64, .09, INK, { seg: 6 }); eyes(p, 1.78, .5, .21, .085); cheeks(p, 1.55, .45, .4, .11);
    if (o.hug) for (const s of [-1, 1]) p.ball(s * .5, 1.05, .5, .17, c, { seg: 7, sz: 3, ry: -s * .25 }); else { p.ball(-.62, .85, .1, .17, c, { seg: 7, sy: 2, rz: -.5 }); }
  };
  const hugPair = p => p.part(0, .1, 0, q => { q.at(-.62, 0, 0, 1.1, r => teddy(r, '#c98a4b', '#ffe6c4', { hug: 1 })); q.at(.62, 0, 0, -1.1, r => teddy(r, '#ffb3c9', '#fff3f6', { hug: 1 })); heart(q, 0, 3.05, 0, .62); }, (g, t) => { g.rotation.z = sin(t * 2.6) * .09; g.position.y = .1 + Math.abs(sin(t * 2.6)) * .06; });
  const waver = p => {
    p.at(0, .1, 0, 0, q => teddy(q, '#5fbfe8', '#e6f7ff'));
    p.part(.52, 1.25, .05, q => { q.cyl(0, 0, 0, .17, 1.05, '#5fbfe8', { seg: 8, r2: .2 }); q.ball(0, 1.2, 0, .32, '#5fbfe8', { seg: 10 }); q.ball(0, 1.2, .2, .2, '#e6f7ff', { seg: 8 }); }, (g, t) => { g.rotation.z = -.45 + sin(t * 8) * .42; });
  };

  // ---------- Nhím con: L là màu các vòng len đã mặc (0 tới 3 vòng), mặt quay về +z
  const WOOL = ['#ff86b0', '#ffd23f', '#6cc5f2'];
  const hog = (L = []) => p => {
    const T = p.T, B = '#80543a', S = '#fbe3c4', Y = new T.Vector3(0, 1, 0);
    for (const s of [-1, 1]) { p.ball(s * .33, .14, .3, .24, S, { seg: 8, sy: .6, sz: 1.4 }); p.ball(s * .74, 1.05, .45, .17, S, { seg: 8, sx: 1, sy: 1.9, rz: -s * .9 }); }
    p.ball(0, .95, -.05, .8, B, { seg: 14, sy: 1.08 }); p.ball(0, .8, .3, .6, S, { seg: 12 });
    // gai tua tủa sau lưng và trên đầu
    for (let i = 0; i < 74; i++) { const y = 1 - 2 * (i + .5) / 74, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = new T.Vector3(cos(a) * r, y, sin(a) * r); if (d.z > .22 - Math.max(0, y) * .35 || y < -.55) continue; const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(Y, d)); p.cone(d.x * .72, 1.3 + d.y * .85, -.12 + d.z * .72, .17, .68, '#5d3a28', { seg: 5, rx: e.x, ry: e.y, rz: e.z, top: '#fff0d2' }); }
    p.ball(0, 1.62, .2, .6, S, { seg: 14 }); p.ball(0, 1.95, -.08, .58, B, { seg: 12, sy: .8 }); for (const s of [-1, 1]) { p.ball(s * .5, 2.02, .22, .2, B, { seg: 8 }); p.ball(s * .5, 2.02, .34, .11, '#ffb3c4', { seg: 6 }); }
    p.ball(0, 1.5, .76, .24, S, { seg: 9 }); p.ball(0, 1.57, .99, .14, INK, { seg: 8 }); eyes(p, 1.78, .73, .24, .12); cheeks(p, 1.52, .68, .42); p.box(0, 1.31, .86, .2, .05, .05, '#a8434f');
    // len: mỗi vòng là một dải bông xù
    L.forEach((c, i) => { const y = [.42, .84, 1.2][i], r = [.82, .92, .8][i]; p.ring(0, y, 0, r, .24, c, { rx: PI / 2, seg: 16 }); for (let j = 0; j < 14; j++) { const a = j * PI / 7 + i * .3; p.ball(cos(a) * (r + .08), y, sin(a) * (r + .08), .27, j % 2 ? c : ['#ffa6c6', '#ffe173', '#93d8fa'][WOOL.indexOf(c)], { seg: 7 }); } });
    if (L.length > 2) { p.ball(0, 2.18, -.02, .66, L[2], { seg: 14, sy: .72 }); p.ring(0, 2.06, 0, .62, .15, '#ffffff', { rx: PI / 2, seg: 16 }); p.ball(0, 2.8, 0, .33, '#ffffff', { seg: 9 }); for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * .24, 2.8 + sin(i * 2) * .14, sin(i * PI / 4) * .24, .17, '#fff3df', { seg: 6 }); }
  };

  const panda = p => {
    const W = '#ffffff', K = '#3a3550'; for (const s of [-1, 1]) { p.ball(s * .36, .26, .2, .32, K, { seg: 9, sz: 1.3 }); p.ball(s * .74, 1.15, .22, .22, K, { seg: 8, sy: 2, rz: s * .6 }); p.ball(s * .54, 2.72, 0, .28, K, { seg: 9 }); }
    p.ball(0, .98, 0, .74, W, { seg: 14, sy: 1.1 }); p.cyl(0, 1.3, 0, .72, .3, K, { seg: 14, r2: .6 }); p.ball(0, 2.1, .05, .78, W, { seg: 16, sy: .94 });
    for (const s of [-1, 1]) p.ball(s * .3, 2.17, .62, .22, K, { seg: 9, sy: 1.25, sz: .6, rz: s * .45 }); for (const s of [-1, 1]) { p.ball(s * .27, 2.19, .77, .1, '#ffffff', { seg: 8 }); p.ball(s * .27, 2.19, .84, .062, INK, { seg: 7 }); } p.ball(0, 1.96, .84, .1, INK, { seg: 7, sy: .75 }); p.box(0, 1.78, .8, .22, .05, .05, '#a8434f'); cheeks(p, 1.9, .7, .52);
  };
  const balloon = p => { p.ball(0, 0, 0, 1.05, RED, { seg: 18, sy: 1.16, top: '#ff7d8d' }); p.cone(0, -1.42, 0, .2, .3, RED, { seg: 7 }); p.ball(.38, .5, .75, .2, '#ffd3da', { seg: 7, sz: .4 }); p.box(0, -3.1, 0, .06, 1.75, .06, '#ffffff'); };

  // ---------- Cánh Cụt trong khinh khí cầu; con cá là món quà
  const fish = p => { p.ball(0, 0, 0, .8, '#ff9f43', { seg: 14, sy: .62, sz: .5 }); for (const s of [-1, 1]) { p.ball(.95, s * .26, 0, .4, '#ff7a3d', { seg: 8, sy: .5, sz: .3, rz: s * .7 }); p.ball(-.42, .13, s * .33, .15, '#ffffff', { seg: 8 }); p.ball(-.45, .13, s * .45, .08, INK, { seg: 6 }); } p.ball(0, .5, 0, .3, '#ff7a3d', { seg: 7, sy: .8, sz: .3 }); for (const x of [0, .3]) p.box(x, -.3, 0, .1, .62, .82, '#ffd9a8'); };
  const ship = p => {
    const c = ['#ff6b6b', '#fff6e6', '#ffd23f', '#fff6e6', '#5ec4f2', '#fff6e6'], T = p.T, R = 2.4;                               // quả cầu nhiều múi
    for (let i = 0; i < 12; i++) p.raw(new T.SphereGeometry(1, 2, 12, i * PI / 6, PI / 6), 0, 7.6, 0, R, R * 1.08, R, c[i % 6]); p.cyl(0, 4.85, 0, .75, .55, '#ff6b6b', { r2: 1.2, seg: 14, open: 1 });
    for (const x of [-1, 1]) for (const z of [-1, 1]) p.box(x * .82, 1.2, z * .7, .08, 3.75, .08, '#a06a3c');
    p.soft(0, .1, 0, 2.3, 1.2, 1.9, '#d29a5b', { b: .2 }); for (let i = 0; i < 4; i++) p.box(0, .3 + i * .24, 0, 2.34, .07, 1.94, '#b57c40'); p.soft(0, 1.2, 0, 2.5, .24, 2.1, '#8a5a34', { b: .1 }); heart(p, 0, .72, 1.02, .4);
    p.ball(0, 1.75, .1, .62, '#2f3b63', { seg: 12 }); p.ball(0, 1.7, .36, .48, '#ffffff', { seg: 10 }); p.ball(0, 2.55, .1, .64, '#2f3b63', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .2, 2.55, .34, .42, '#ffffff', { seg: 10 }); eyes(p, 2.63, .74, .22, .11); cheeks(p, 2.4, .68, .42); p.cone(0, 2.45, .72, .16, .4, '#ff9f43', { seg: 6, rx: PI / 2 }); p.cyl(0, 1.98, .1, .55, .2, '#ff6b6b', { seg: 12 });
    p.ball(-.66, 1.75, .3, .16, '#2f3b63', { seg: 7, sy: 2.2, rz: .5 }); p.part(.58, 1.95, .3, q => q.ball(0, .42, 0, .17, '#2f3b63', { seg: 8, sy: 3 }), (g, t) => { g.rotation.z = -.7 + sin(t * 7) * .4; });
  };

  // ---------- cuộn len và đồ khác hẳn
  const wool = c => p => { p.ball(0, .92, 0, .86, c, { seg: 14 }); for (const [a, b] of [[0, .3], [.5, .9], [1.1, -.5], [1.7, .5], [2.4, 1.2]]) p.ring(0, .92, 0, .87, .07, '#ffffff', { seg: 18, rx: b, ry: a }); [[.8, .12, .3], [1.05, .1, .5], [1.3, .1, .45], [1.5, .1, .2]].forEach(([x, y, z]) => p.ball(x, y, z, .13, c, { seg: 6 })); };
  const THING = {
    apple: { t: EN('An apple.'), b: p => { for (const s of [-1, 1]) p.ball(s * .2, .8, 0, .68, '#f0382e', { seg: 12 }); p.cyl(0, 1.35, 0, .08, .42, '#6b4a35', { seg: 5 }); p.ball(.32, 1.66, 0, .28, '#5cc54a', { seg: 7, sy: .4 }); } },
    duck: { t: EN('A duck.'), b: p => { p.ball(0, .7, 0, .72, '#ffd23f', { seg: 13, sy: .85, sx: 1, sz: 1.2 }); p.ball(0, 1.6, .35, .52, '#ffd23f', { seg: 12 }); p.ball(0, 1.5, .9, .24, '#ff8f3d', { seg: 8, sy: .4 }); eyes(p, 1.72, .78, .2, .09); for (const s of [-1, 1]) p.ball(s * .68, .8, -.1, .34, '#ffbe2e', { seg: 8, sx: 1, sy: .7, sz: 1.3 }); } },
    shoe: { t: EN('A shoe.'), b: p => { p.soft(.15, 0, 0, 2.1, .28, .95, '#ffffff', { b: .1 }); p.soft(-.42, .2, 0, .95, 1.25, .86, '#35b06a', { b: .22 }); p.soft(.45, .2, 0, 1.35, .62, .86, '#35b06a', { b: .26 }); p.cyl(-.42, 1.42, 0, .33, .04, INK, { seg: 14 }); for (const x of [.05, .32, .59]) p.box(x, .82, 0, .1, .07, .66, '#ffffff'); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1.1, .13, '#4a3f8f', { seg: 18 }); p.cyl(0, .2, 0, .64, 1.1, '#4a3f8f', { seg: 16, r2: .72 }); p.cyl(0, .3, 0, .68, .26, RED, { seg: 16 }); } },
  };
  const cap = p => { const N = '#2f4a86', K = '#3aa3dc'; p.cyl(0, 0, 0, .66, .3, N, { seg: 18 }); p.cyl(0, .28, 0, .68, .26, K, { seg: 18, r2: .92 }); p.ball(0, .56, 0, .92, K, { seg: 16, sy: .2 }); p.cyl(0, .26, 0, .7, .08, GOLD, { seg: 18 }); p.ball(0, .04, .5, .58, '#22365f', { seg: 14, sy: .14, sz: .9, rx: .2 }); heart(p, 0, .5, .84, .27); };

  const T = {
    find: EN('Find the parcels, please!'), thanks: EN('Thank you!'), please: EN('A parcel, please!'), hug: EN('A hug, please!'), big: EN('A big hug!'),
    pop: 'Bụp! Gai của Nhím làm nổ bóng rồi!', sad: 'Nhím cũng muốn ôm, mà gai nhọn quá.', car: 'Con lên xe đi giao gói tiếp theo nhé.',
    wave: EN('Wave bye-bye!'), bye: EN('Bye-bye!'), last: 'Gói cuối là của Nhím đó! Toàn len mềm thôi!', wool: EN('Find the wool, please!'), soft: EN('So soft!'),
    first: 'Cái ôm đầu tiên của Nhím! Ấm quá chừng!', isHug: EN('A hug.'), isWave: EN('A wave.'),
  };

  C.mission({ id: 'bcamon', kid: 'bean', area: 'kn', skill: 'kn.be_banbe', title: 'Cái ôm cho Nhím', icon: '🎁', giver: 'npost', levels: 1, total: 4,
    story: h => `${h} ơi, con làm bưu tá nhí, tặng quà cho các bạn nhé?`, end: 'Nhím được ôm rồi, ai cũng vui. Cám ơn bưu tá nhí!',
    steps: async m => {
      const P = C.player, F = C.blocks.post, M = C.blocks.music, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, b, o) => { const q = at(x, z, b); return m.prop(f, q.x, 0, q.z, o); };
      const stand = async (x, z, b, yaw) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else { await m.walk(q.x, q.z); const a = P.x, c = P.z; await m.tween(160, u => { P.x = a + (q.x - a) * u; P.z = c + (q.z - c) * u; }); } if (yaw != null) P.yaw = yaw; };
      const bum = q => { C.pal.spot = q; }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, cam = (x, z, dist, b, y = 1.9, pitch = .36) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const dom = C.who('npost'), rig = C.hero.a; m.clean(() => { bum(null); rig.root.rotation.z = 0; if (dom && dom.home) { dom.x = dom.home.x; dom.z = dom.home.z; dom.yaw = dom.home.yaw; } });
      const bg = f => { f.catch(() => {}); return f; };

      // cử động chung: ai vui thì nhún, Nhím chạy theo bé, tháp quà lắc lư, hai bạn ôm nhau thì đung đưa
      const dance = []; let nh = null, tail = false, hugging = null, last = C.now;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t; dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 4 + i * .9)) * .4; });
        if (P.held) P.held.rotation.z = sin(t * 3.2) * (P.v > 1 ? .09 : .03);
        if (tail && nh) { const g = nh.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz), go = d > 4.4; if (d > 30) { g.x = P.x - dx / d * 8; g.z = P.z - dz / d * 8; } else if (go) { const s = Math.min(d - 4, Math.max(5, (d - 3) * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; nh.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (go ? Math.abs(sin(t * 10)) * .5 : 0); nh.x = g.x; nh.z = g.z; }
        if (hugging) { const s = sin(t * 2.6) * .07; rig.root.rotation.z = s; hugging.g.rotation.z = s; const r = rig.rig; r.armL.rotation.x = r.armR.rotation.x = -1.45; r.armL.rotation.z = -.25; r.armR.rotation.z = .25; }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const hearts = async (x, z, n = 6) => { for (let i = 0; i < n; i++) { const a = x + (i % 2 ? .9 : -.9) * (.4 + (i % 3) * .5), h = m.prop(p => heart(p, 0, 0, 0, .34 + (i % 3) * .1, [RED, PINK, '#ff9f43'][i % 3]), a, 2.6, z + .3, { shadow: false }); bg(h.move(a + (i % 2 ? .6 : -.6), 6.4, z, 1700).then(() => h.remove())); await m.nap(230); } };
      const embrace = async (r, say) => { hugging = r; G.sfx('star'); bg(hearts((P.x + r.g.position.x) / 2, r.g.position.z)); await m.say(say); await m.nap(700); hugging = null; rig.root.rotation.z = 0; r.g.rotation.z = 0; };
      // quà bay từ đầu bé xuống đất, bật nắp, rồi biến đi khi mở xong
      const load = []; const wear = () => m.carry(load.length ? { build: tower(load) } : null);
      const drop = async (k, x, z, b) => { load.splice(load.indexOf(k), 1); wear(); const q = at(x, z, b), r = m.prop(parcel(k), P.x, 2.6, P.z); await r.move(q.x, 0, q.z, 800, 2); G.sfx('pop'); return r; };
      const open = async (r, k, dx = -2) => { for (let i = 0; i < 2; i++) await m.tween(170, u => { r.g.rotation.z = sin(u * PI * 2) * .14; }); const b = m.prop(p => box(p, k), r.x, 0, r.z), l = m.prop(p => lid(p, k), r.x, 1.1, r.z, { shadow: false }); r.remove(); G.sfx('star'); bg(Promise.all([l.move(r.x + dx, 0, r.z - .6, 750, 3), m.tween(750, u => { l.g.rotation.z = u * PI * 2; })])); return { x: r.x, z: r.z, async gone() { await m.tween(300, u => { b.g.scale.setScalar(1.001 - u); l.g.scale.setScalar(1.001 - u); }); b.remove(); l.remove(); } }; };
      const other = (a, b) => { const k = pick([a, b]); return { ok: false, k, build: THING[k].b }; };

      // 1. gom ba gói quà: đội lên đầu thành cái tháp lắc lư
      const pan = put(panda, 0, -.9, F, { s: 1.12 }); nh = put(hog(), 4.6, -1.6, F, { ry: -.5, s: 1.05 }); dance.push(pan);
      await m.collect({ key: 'find-parcels', label: 'Find the parcels', at: 'post', items: Object.keys(BOX).map(k => ({ ok: true, k, build: parcel(k) })).concat(other('apple', 'duck')), ask: T.find, explain: o => THING[o.k].t, found: o => { load.push(o.k); load.sort((a, b) => ['purple', 'blue', 'pink'].indexOf(a) - ['purple', 'blue', 'pink'].indexOf(b)); wear(); return m.say(T.thanks); } });

      // 2. Gấu Trúc xin quà, rồi xin một cái ôm
      lock(); bum(at(-5.6, .2)); cam(-.4, .4, 14, F, 2.6); await stand(-3.1, .5, F, 1.2); await m.say(T.please); const g1 = await open(await drop('pink', 1.9, 1.5), 'pink');
      dance.length = 0; pan.g.position.y = pan.y0; const bal = m.prop(balloon, g1.x, .6, g1.z, { shadow: false, s: .3 }), bq = at(1.25, -.7); bg(g1.gone()); await Promise.all([bal.move(bq.x, 4.7, bq.z, 900), m.tween(900, u => bal.g.scale.setScalar(.3 + .7 * u))]); dance.push(pan); await m.say(T.thanks);
      const two = ok => [{ ok: ok === 'hug', k: 'isHug', color: '#ffc2d6', build: hugPair }, { ok: ok === 'wave', k: 'isWave', color: '#bfe6fb', build: waver }];
      const shot = { y: 2.9, dist: 19, pitch: .42 };
      await m.choose({ key: 'hug', label: 'A hug, please', at: 'post', gap: 10, shot, options: two('hug'), ask: T.hug, explain: o => T[o.k] });
      lock(); dance.length = 0; pan.g.position.y = pan.y0; bum(at(-4.4, -.6)); cam(.2, -.2, 12.5, F, 2.7, .3); pan.g.rotation.y = -1; await stand(-1.35, -.25, F, 1.25); await embrace(pan, T.big);

      // Nhím cũng nhảy tới đòi ôm: BỤP!
      pan.g.rotation.y = 0; const h1 = at(2.5, -.3); nh.g.rotation.y = -1.2; await nh.move(h1.x, 0, h1.z, 600, .5); await nh.move(h1.x - .2, 1.9, h1.z, 330); G.sfx('pop'); if (G.BK && G.BK.noise) G.BK.noise(.18, 1400, .5); await m.tween(90, u => bal.g.scale.setScalar(1 + u * .35)); bal.remove();
      for (let i = 0; i < 12; i++) { const a = i * PI / 6, s = m.prop(p => p.ball(0, 0, 0, .24, i % 2 ? RED : '#ffb3bf', { seg: 6, sy: .5 }), bq.x, 4.8, bq.z, { shadow: false }); bg(s.move(bq.x + cos(a) * 3.4, .1, bq.z + 1 + sin(a) * 1.4, 900, 2.4).then(() => m.nap(500)).then(() => s.remove())); }
      bg(nh.move(h1.x + .5, 0, h1.z + .4, 400, .4)); C.jump(); bg(m.tween(600, u => { pan.g.rotation.y = u * PI * 2; })); await m.say(T.pop);
      nh.g.rotation.y = -.15; cam(2.2, .2, 9.5, F, 1.8, .26); bg(m.tween(700, u => { nh.g.rotation.x = .22 * u; nh.g.scale.setScalar(1.05 - .12 * u); })); await m.say(T.sad); nh.g.rotation.x = 0; nh.g.scale.setScalar(1.05);

      // 3. lái xe sang Nhà Hát, Nhím chạy theo; Cánh Cụt nhận quà rồi bay đi
      const sh = put(ship, 0, .9, M, { sr: 1.6 }); free(); tail = true; dance.push(pan); await m.ride('buggy', { say: T.car }); await m.rings([{ x: F.x + 11, z: F.z + 24 }, { x: M.x - 9, z: M.z + 24 }], { ry: PI / 2 }); m.unride(); await m.go('music', { icon: '🐧' });
      tail = false; lock(); { const q = at(8.6, 1.2, M); bg(nh.move(q.x, 0, q.z, 700, 1).then(() => { nh.g.rotation.y = -.5; })); } bum(at(-6, 1.6, M)); cam(0, 1.4, 18, M, 3.7, .3); await stand(-3.5, 2.2, M, 1.2); await m.say(T.please);
      const g2 = await open(await drop('blue', 2.7, 3, M), 'blue'), fq = at(0, 1.05, M), fi = m.prop(fish, g2.x, 1, g2.z, { shadow: false, s: 1.15 }); bg(g2.gone()); await Promise.all([fi.move(fq.x, 3.6, fq.z, 900, 2.6), m.tween(900, u => { fi.g.rotation.z = u * PI * 2; })]); G.sfx('pop'); await m.say(T.thanks);
      await m.choose({ key: 'wave', label: 'Wave bye-bye', at: 'music', gap: 11, shot: { y: 3.7, dist: 21, pitch: .36 }, options: two('wave'), ask: T.wave, explain: o => T[o.k] });
      lock(); bum(at(-4.8, 3.4, M)); cam(0, 2.4, 19, M, 4.4, .26); await stand(-2.4, 5, M, .35); P.anim = C.pal.anim = 'wave'; const sx = sh.x + 5, fly = Promise.all([sh.move(sx, 15, sh.z - 5, 4200), fi.move(fi.x + 5, 18.6, fi.z - 5, 4200)]); bg(fly); await m.nap(600); await m.say(T.bye); await fly; P.anim = 'idle'; C.pal.anim = null; sh.remove(); fi.remove();

      // 4. gói cuối là của Nhím: ba cuộn len bắn tung lên trời rồi rơi khắp sân, mỗi cuộn mặc cho Nhím một vòng bông xù
      const HX = 0, HZ = .6, hq = at(HX, HZ, M); cam(0, 2.6, 16, M, 2.2, .4); bg(nh.move(hq.x, 0, hq.z, 800, 1).then(() => { nh.g.rotation.y = 0; })); const g3 = await open(await drop('purple', 0, 4.6, M), 'purple', 2.4), W0 = [[-7.6, 5.4], [-3.8, 3.6], [3.8, 3.6], [7.6, 5.4]].map(a => at(...a, M)), UP = [[-6, 3], [0, 1], [6, 3]].map(a => at(...a, M));
      const balls = WOOL.map(c => m.prop(wool(c), g3.x, .8, g3.z, { s: .5, shadow: false })), roll = Promise.all(balls.map((b, i) => Promise.all([b.move(UP[i].x, 15, UP[i].z, 1500, 2), m.tween(1500, u => { b.g.scale.setScalar(.5 + .5 * u); b.g.rotation.z = u * 9; })]))); bg(roll); await m.say(T.last); await roll; await g3.gone(); balls.forEach(b => b.remove());
      const on = []; const items = WOOL.map((c, i) => ({ ok: true, c, i, build: wool(c) })).concat(other('shoe', 'hat'));
      await m.collect({ key: 'find-wool', label: 'Find the wool', at: 'music', spots: W0, shot: { ...at(0, 6, M), y: 1.6, yaw: 0, dist: 19, pitch: .56 }, items, ask: T.wool, explain: o => THING[o.k].t, found: async o => { const b = m.prop(wool(o.c), P.x, 1.4, P.z, { shadow: false }); await Promise.all([b.move(hq.x, .4, hq.z, 700, 2.4), m.tween(700, u => b.g.scale.setScalar(1 - .5 * u))]); b.remove(); on.push(o.c); const old = nh; nh = m.prop(hog(on), hq.x, 0, hq.z, { s: 1.05 }); old.remove(); G.sfx('star'); bg(m.tween(420, u => { nh.g.scale.setScalar(1.05 * (1 + sin(u * PI) * .28)); })); await m.say(T.soft); } });

      // 5. cái ôm đầu tiên, rồi cả bọn ùa vào ôm chung
      free(); dance.length = 0; dance.push(nh); await m.go({ x: hq.x - .6, z: hq.z + 1.6 }, { say: T.hug, icon: '💗', r: 2.2 }); lock(); dance.length = 0; nh.g.position.y = nh.y0; bum(at(-3.6, 1.6, M)); cam(-.5, HZ, 11.5, M, 2.2, .28); nh.g.rotation.y = -1; await stand(HX - 1.45, HZ + .65, M, 1.4); await embrace(nh, T.first);
      { const a = at(12, 7, M); dom.x = a.x; dom.z = a.z; } const pq = at(2.1, 1, M), pd = at(4.6, 1.6, M), ps = at(11, 5, M); pan.x = ps.x; pan.z = ps.z; cam(.6, 1.6, 15.5, M, 3.1, .3);
      const arch = m.prop(p => { for (let i = 0; i < 13; i++) { const a = PI * i / 12; heart(p, cos(a) * 7.6, sin(a) * 6 + .9, 0, i % 2 ? .75 : .95, [RED, PINK, GOLD, '#9a6be8', '#5ec4f2'][i % 5]); } }, M.x, -9, M.z - .9, { shadow: false }); bg(arch.move(M.x, 0, M.z - .9, 900)); pan.g.rotation.y = -1.2; bum(at(-3.9, 1, M)); await Promise.all([stand(-2.1, 1.5, M), m.npcTo('npost', pd.x, pd.z, 8), pan.move(pq.x, 0, pq.z, 1000, 1.6)]); pan.g.rotation.y = -.35; nh.g.rotation.y = -.1; P.yaw = .3; await m.nap(400);
      m.carry({ build: cap }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); dance.push(nh, pan); bg(hearts(hq.x, hq.z + .6, 10)); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Cứu hộ biển nhí. Nhặt vỏ sò trang trí lâu đài cát… ơ, một cái vỏ có chân chạy mất! Tìm bạn cua ở bến cảng, tìm nhà mới thật to cho cua, đưa sao biển về nước, và cá voi tặng quà.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };

  // ---------- đồ biển, mặt quay về nam, vẽ quanh gốc
  const fan = (a, b) => p => {                                         // vỏ sò hình quạt, dựng đứng
    for (let i = -4; i <= 4; i++) { const t = i * .3, l = .78 - Math.abs(i) * .035; p.ball(sin(t) * l, .35 + cos(t) * l, 0, .19, i % 2 ? b : a, { seg: 8, sy: 3.7, sz: 1.1, rz: -t }); }
    p.ball(0, .35, 0, .3, a, { seg: 9, sz: .8 }); for (const s of [-1, 1]) p.ball(s * .3, .2, 0, .2, b, { seg: 7, sz: .7 });
  };
  const SPI = ['#ffb35c', '#fff0d2', '#ff8f6b'];
  const conch = p => {                                                 // vỏ ốc xoắn, miệng vỏ quay về trước, chóp chếch lên
    [[0, .72, 0, .74], [.34, 1.12, -.12, .58], [.6, 1.46, -.2, .43], [.8, 1.74, -.26, .3], [.94, 1.95, -.3, .19], [1.03, 2.1, -.33, .1]].forEach(([x, y, z, r], i) => p.ball(x, y, z, r, SPI[i % 2], { seg: 14, sy: .86, rz: -.65 }));
    p.ball(-.2, .56, .42, .46, '#ff9f8a', { seg: 12, sz: .8 }); p.ball(-.2, .54, .58, .36, '#8a3f4c', { seg: 11, sz: .72 });
  };
  const crabBody = p => {
    const c = '#f4483a', d = '#d2342b'; p.ball(0, .5, 0, .56, c, { seg: 14, sy: .76, sz: .85 });
    for (const s of [-1, 1]) {
      p.cyl(s * .2, .8, .2, .06, .4, c, { seg: 6 }); p.ball(s * .2, 1.28, .22, .19, '#ffffff', { seg: 9 }); p.ball(s * .2, 1.29, .37, .1, INK, { seg: 7 }); p.ball(s * .34, .48, .42, .1, '#ff9fb2', { seg: 6, sz: .5 });
      p.ball(s * .7, .62, .24, .16, d, { seg: 7 }); p.ball(s * .95, .86, .32, .3, c, { seg: 10, sz: .7 }); p.cone(s * .8, 1.02, .32, .14, .42, c, { seg: 6, rz: s * .2 }); p.cone(s * 1.12, 1.02, .32, .14, .42, c, { seg: 6, rz: -s * .3 });
      for (let i = 0; i < 3; i++) p.box(s * .6, .06, -.28 + i * .22, .55, .13, .13, d, { rz: -s * .5 });
    }
    p.box(0, .42, .47, .24, .05, .05, '#7c1a1f');
  };
  const hermit = (p, k = 1) => { p.at(.1, .1, -.42 * k - .1, 0, conch, k); p.at(-.1 * k, 0, .42 * k, 0, crabBody); };          // cua đội vỏ ốc
  const star = c => p => p.at(0, .15, 0, 0, q => {
    for (let i = 0; i < 5; i++) { const a = i * PI * .4; for (const [d, r] of [[.3, .36], [.58, .28], [.84, .2]]) q.ball(sin(a) * d, .85 + cos(a) * d, 0, r, c, { seg: 9, sz: .6 }); q.ball(sin(a) * .74, .85 + cos(a) * .74, .15, .07, '#fff3c4', { seg: 5 }); }
    q.ball(0, .85, .06, .42, c, { seg: 11, sz: .6 }); eyes(q, .95, .3, .15, .085); q.box(0, .74, .3, .17, .045, .05, '#a8434f');
  });
  const THING = {
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .8, 0, .75, '#3fa9f5', { seg: 14 }); p.ball(0, .8, 0, .765, '#ffffff', { seg: 14, sy: .3 }); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .6, .85, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .63, .22, '#ffd23f', { seg: 16 }); } },
    banana: { t: EN('A banana.'), b: p => { for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a), 1.4 - cos(a) * .9, 0, .34 - Math.abs(i - 4) * .045, i === 0 ? '#8a6a2f' : i === 8 ? '#a8c34a' : '#ffdc35', { seg: 8 }); } } },
  };
  const VISIT = {
    fish: { t: EN('A fish.'), b: p => {                                // cá ngồi trong xô nước
      p.cyl(0, 0, 0, .62, .85, '#ffd23f', { r2: .85, seg: 16 }); p.cyl(0, .8, 0, .9, .12, '#ffffff', { seg: 16 }); p.cyl(0, .86, 0, .78, .08, '#7fd8f5', { seg: 16 });
      p.ball(0, 1.6, 0, .66, '#3f8fe8', { seg: 14, sz: .7 }); p.ball(0, 1.42, .16, .5, '#d9efff', { seg: 11, sz: .7 }); for (const s of [-1, 1]) { p.ball(s * .72, 1.5, 0, .26, '#2b6fc4', { seg: 8, sz: .35, sy: .7, rz: s * .5 }); p.ball(s * .2, 2.48, -.05, .26, '#2b6fc4', { seg: 8, sy: 1.5, sz: .4, rz: -s * .6 }); } eyes(p, 1.74, .42, .24, .12); p.ball(0, 1.48, .5, .12, '#ff8fa8', { seg: 8 });
    } },
    bird: { t: EN('A bird.'), b: p => {
      for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .06, .5, '#ff9f43', { seg: 5 }); p.ball(s * .2, .06, .12, .17, '#ff9f43', { seg: 6, sy: .4, sz: 1.4 }); p.ball(s * .62, 1, -.05, .22, '#8fa3bd', { seg: 8, sy: 2, rz: s * .3 }); }
      p.ball(0, .95, 0, .62, '#ffffff', { seg: 13 }); p.ball(0, 1.8, .06, .48, '#ffffff', { seg: 13 }); eyes(p, 1.9, .46, .2, .1); p.cone(0, 1.72, .46, .15, .48, '#ff9f43', { seg: 7, rx: PI / 2 });
    } },
  };
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'], cap = s => s[0].toUpperCase() + s.slice(1);
  const TOTAL = 5, nAsk = n => EN(`Pick up ${NUM[n]} starfish!`), nSaid = n => EN(`${cap(NUM[n])} starfish.`);
  const STARC = ['#9b6bff', '#8a7bff', '#b06bf0', '#7f6bff', '#a779f0'];
  const ICON = `<svg viewBox="0 0 100 100" style="width:46px;height:46px"><path d="M50 6 62 37 95 38 69 59 79 92 50 73 21 92 31 59 5 38 38 37Z" fill="#9b6bff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="42" cy="50" r="4" fill="${INK}"/><circle cx="58" cy="50" r="4" fill="${INK}"/></svg>`;
  const T = {
    deco: 'Con đi trên cát, nhặt vỏ sò cho lâu đài nhé.', shells: EN('Pick up the shells!'), one: EN('A shell!'), nice: 'Lâu đài đẹp quá! Ơ, cái vỏ kia đang nhúc nhích!', crab: EN('A crab!'), run: 'Ối, bạn cua chạy ra bến cảng rồi!',
    car: 'Con lên xe đi tìm bạn cua nhé.', where: EN('Where is the crab?'), yes: EN('The crab!'),
    tight: 'Vỏ cũ của cua chật quá! Mình về biển tìm vỏ mới nào!', wave: 'Rì rào! Sóng tặng mình hai cái vỏ này.', big: EN('Find the big shell!'), bigY: EN('A big shell!'), small: EN('A small shell.'), fit: 'Vừa khít! Cua có nhà mới thật rộng rồi.',
    stars: 'Sóng đánh sao biển lên bờ rồi. Mình đưa bạn về nước nhé!', whale: EN('A whale!'), gift: 'Cá voi tặng con ngôi sao cứu hộ vàng!',
  };

  C.mission({ id: 'bcat', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Cứu hộ biển nhí', icon: '🐚', giver: 'nbeach', levels: 1, total: 4,
    story: h => [`${h} ơi, sóng to vừa ập vào bờ!`, 'Con làm cứu hộ biển nhí với cô nhé?'], end: 'Bạn nào cũng về nhà rồi. Cám ơn cứu hộ nhí của cô!',
    steps: async m => {
      const P = C.player, B = C.blocks.beach, I = C.blocks.port, at = (x, z) => ({ x: B.x + x, z: B.z + z }), bot = C.auto && C.auto !== 'walk';
      const dance = []; const tick = now => dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 3.4 + i * .8)) * .5; r.g.rotation.y = sin(now * 1.7 + i) * .35; }); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const pal = a => { C.pal.spot = a; }; m.clean(() => pal(null));                    // chỗ đứng của bạn đi cùng, để không che cảnh
      const stand = async q => { C.freeze(true); pal({ x: q.x + 3, z: q.z + .4 }); if (bot) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = 0; };
      const park = async (b, x, z) => { const c = P.car; m.unride(); if (c) { const x0 = c.x, z0 = c.z; await m.tween(700, u => { c.x = x0 + (b.x + x - x0) * u; c.z = z0 + (b.z + z - z0) * u; c.g.position.set(c.x, .14 + sin(u * PI) * 2, c.z); }); } };
      const free = () => { m.shot(null); C.freeze(false); pal(null); };

      // 1. nhặt vỏ sò, trang trí lâu đài cát… một cái vỏ có chân!
      const SH = [fan('#ff7fae', '#ffd3e2'), conch, fan('#9b7bff', '#ddd0ff')], SPOT = [[7.8, -.3], [10, .5], [12, -1.2]], k1 = pick(Object.keys(THING));
      await m.say(T.deco);
      await m.collect({ key: 'find-shell', label: 'Pick up the shells', items: SH.map(build => ({ ok: true, build })).concat({ ok: false, k: k1, build: THING[k1].b }), ask: T.shells, found: () => m.say(T.one), explain: o => THING[o.k].t });
      await stand(at(4.6, 4.6)); pal(at(2, 5.2)); m.shot({ ...at(9, 0), y: 2, yaw: 0, dist: 15, pitch: .36 });
      const deco = await Promise.all(SH.map(async (b, i) => { await m.nap(i * 300); const r = m.prop(b, P.x, 2, P.z), q = at(...SPOT[i]); await r.move(q.x, 0, q.z, 900, 3); G.sfx('pop'); return r; }));
      await m.say(T.nice); const w = deco[1]; await m.tween(1100, u => { w.g.rotation.z = sin(u * 30) * .16; }); w.remove(); const c1 = m.prop(p => hermit(p), w.x, 0, w.z); G.sfx('star'); await c1.move(w.x, 0, w.z, 600, 1.6); await m.say(T.crab);
      const talk = m.say(T.run); talk.catch(() => {}); for (const [x, z] of [[9.6, 3], [11.4, 5], [14, 5.6], [17, 5.6], [21, 5.6]]) { const q = at(x, z); await c1.move(q.x, 0, q.z, 480, 1); G.sfx('pop'); } c1.remove(); await talk;

      // 2. lái xe tới bến cảng tìm bạn cua
      free(); await m.ride('buggy', { say: T.car }); await m.go('port', { icon: '🦀' }); await park(I, 9.5, 14);
      const cap2 = C.who('nport') ? 'nport' : undefined, v = pick(Object.keys(VISIT)), paw = (y, top) => { const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; }, back = (f, s) => p => p.at(0, 0, -2.2, 0, f, s);
      await m.choose({ key: 'where-crab', label: 'Where is the crab?', at: 'port', options: [{ ok: true, ...paw(2, 175), build: back(p => hermit(p), 1.3) }, { ok: false, k: v, ...paw(2, 175), build: back(VISIT[v].b, 1.2) }], ask: T.where, explain: o => VISIT[o.k].t, after: T.yes });
      C.freeze(true); pal({ x: P.x - 3, z: P.z + .5 }); P.yaw = 0; m.shot({ x: P.x, z: P.z, y: 2.2, yaw: 0, dist: 11, pitch: .36 }); const ride = p => p.at(0, 0, 0, 0, q => hermit(q), .8);
      const c2 = m.prop(p => hermit(p), P.x + 2.4, 0, P.z + .2, { s: 1.1 }); await m.say(T.tight, cap2); await c2.move(P.x, 2.4, P.z, 800, 2); c2.remove(); G.sfx('pop'); m.carry({ build: ride });

      // 3. về biển: nhà mới của cua phải là cái vỏ to
      free(); await m.go('beach', { icon: '🐚' }); await park(B, -9.5, 14.5); await stand(at(0, 10)); m.shot({ ...at(0, 3), y: 2.2, yaw: 0, dist: 20, pitch: .44 });
      const side = pick([-1, 1]), BIG = 2.1, big = m.prop(p => p.at(0, 0, 0, 0, conch, BIG), ...[at(side * 4.6, -12)].flatMap(q => [q.x, 0, q.z])), tiny = m.prop(p => p.at(0, 0, 0, 0, conch, .7), at(-side * 4.6, -12).x, 0, at(0, -12).z);
      const talk2 = m.say(T.wave); talk2.catch(() => {}); await Promise.all([[big, side], [tiny, -side]].map(async ([r, s]) => { const q = at(s * 4.6, .6); await r.move(q.x, 0, q.z, 1200, 5); G.sfx('pop'); })); await talk2;
      const bed = s => ({ ...paw(.2, 105), at: at(s * 4.6, 4.8) });
      await m.choose({ key: 'big-shell', label: 'Find the big shell', options: [{ ok: true, ...bed(side) }, { ok: false, ...bed(-side) }], ask: T.big, explain: T.small, after: T.bigY });
      C.freeze(true); const hx = at(side * 4.6, .6); await stand(at(side * 8.6, 4)); pal(at(side * 10.6, 5)); m.shot({ x: hx.x, z: hx.z + 1, y: 2.2, yaw: 0, dist: 14, pitch: .36 }); m.carry(null);
      const c3 = m.prop(ride, P.x, 2.5, P.z), sx = hx.x - side * 3.4; await c3.move(sx, 0, hx.z + .8, 800, 2.5); c3.remove(); const shell0 = m.prop(p => p.at(0, 0, 0, 0, conch, .8), sx, 0, hx.z + .4), c4 = m.prop(p => p.at(0, 0, 0, 0, crabBody, .9), sx, 0, hx.z + 1.4); await m.nap(500);
      await c4.move(hx.x, 1.2, hx.z + 1, 800, 2.4); c4.remove(); big.remove(); tiny.remove(); const home = m.prop(p => hermit(p, BIG), hx.x, 0, hx.z); G.sfx('star'); dance.push(home); await m.say(T.fit);
      const q0 = at(...SPOT[1]); await shell0.move(q0.x, 0, q0.z, 900, 4); G.sfx('pop'); dance.length = 0; const q1 = at(4.2, -1.6); await home.move(q1.x, 0, q1.z, 700, 1.5); dance.push(home);

      // 4. đưa sao biển về nước
      const n = pick([2, 3, 4]); await m.say(T.stars); free();
      await m.count({ key: 'star-' + n, skill: 'so.be_dem', label: `Pick up ${NUM[n]} starfish`, at: 'beach', n, spread: TOTAL, item: { icon: ICON, build: star('#9b6bff') }, ask: nAsk(n), explain: g => nSaid(g), after: nSaid(n) });
      await stand(at(-3.5, 1.6)); m.shot({ ...at(-3.5, -3.4), y: 3.6, yaw: 0, dist: 22, pitch: .34 });
      const jump = i => async () => { const s = m.prop(star(STARC[i]), i < n ? P.x : P.x + (i % 2 ? 4 : -4), i < n ? 2 : 0, i < n ? P.z : P.z - 2), q = at(-6.2 + i * 1.35, -12.6 - (i % 2)); await m.nap(i * 260); await s.move(q.x, .1, q.z, 1100, 5); G.sfx('pop'); dance.push(s); return s; };
      const sea = await Promise.all(Array.from({ length: TOTAL }, (_, i) => jump(i)()));

      // kết: cá voi phun nước, cầu vồng, ngôi sao vàng rơi lên đầu bé
      const wx = at(-3.1, -14.2), jet = m.prop(p => { p.cyl(0, 0, 0, .28, 5, '#a9e6fb', { r2: .55, seg: 10, flat: 1 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(cos(a) * 1.1, 5 - (i % 2) * .5, sin(a) * .8, .5, i % 2 ? '#d8f5ff' : '#a9e6fb', { seg: 8, flat: 1 }); } p.ball(0, 5.3, 0, .8, '#e9fbff', { seg: 10, flat: 1 }); }, wx.x, 1.5, wx.z, { shadow: false });
      jet.g.scale.y = .01; await Promise.all([m.tween(900, u => { jet.g.scale.y = Math.max(.01, u); }), ...sea.map(async (s, i) => { const a = i * PI * .4 + .3; dance.splice(dance.indexOf(s), 1); await s.move(wx.x + cos(a) * 2, 6.2 + sin(a) * .9, wx.z + 1 + sin(a) * .5, 900, 1); dance.push(s); })]);   // các bạn sao biển nhún nhảy trên vòi nước
      G.sfx('star'); await m.say(T.whale);
      const RB = ['#ff5d6e', '#ff9f43', '#ffe04a', '#6fd86a', '#5fc0f5', '#a98bff'], bow = m.prop(p => RB.forEach((c, i) => p.raw(new p.T.TorusGeometry(1, .036, 5, 30, PI), 0, 0, 0, 11 - i * .72, 10 - i * .72, 8, c, { flat: 1 })), wx.x, -12, wx.z - 1.6, { shadow: false }); await bow.move(wx.x, 0, wx.z - 1.6, 1100);
      const gold = p => p.at(0, 0, 0, 0, star('#ffcf33'), 1.15), g = m.prop(gold, wx.x, 8.6, wx.z, { shadow: false }); await g.move(P.x, 2.5, P.z, 1500, 3); g.remove(); m.carry({ build: gold }); G.sfx('win'); await m.say(T.gift);
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t), ...Object.values(VISIT).map(x => x.t), ...[2, 3, 4].map(nAsk), ...[1, 2, 3, 4, 5].map(nSaid)] });
})();


// Nhiệm vụ Bean: Tiệc trà của bà. Bean làm chủ nhà nhí: chào cún con, tìm tách, tìm thìa, sang xưởng chào robot, đội ấm trà về… mà sao ấm trà lại kêu meo meo?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', PINK = '#ff6f91', SUN = '#ffd23f', CREAM = '#fffaf0', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- đồ tiệc trà, vẽ quanh gốc, mặt quay về nam
  const cup = p => {
    p.cyl(0, 0, 0, 1.25, .14, '#ffffff', { seg: 20 }); p.cyl(0, .12, 0, .62, 1.2, '#3fa9f5', { r2: .95, seg: 20 }); p.cyl(0, 1.3, 0, .98, .1, '#ffffff', { seg: 20 }); p.cyl(0, 1.38, 0, .84, .04, '#b5652b', { seg: 18, flat: 1 });
    p.ring(1.05, .78, 0, .38, .11, '#3fa9f5', { seg: 16 }); for (let i = -1; i < 2; i++) p.ball(sin(i * .75) * .8, .8, cos(i * .75) * .8, .17, '#ffffff', { seg: 8 });
  };
  const spoon = p => { const c = '#ffbe2e'; p.cyl(0, .15, 0, .13, 1.35, c, { seg: 8 }); p.ball(0, .2, 0, .2, c, { seg: 8 }); p.ball(0, 1.95, 0, .52, c, { seg: 14, sy: 1.3, sz: .34 }); p.ball(0, 1.97, .13, .37, '#fff0b0', { seg: 12, sy: 1.3, sz: .2 }); };
  const pot = p => {                                                            // ấm trà, chưa có nắp
    p.cyl(0, 0, 0, .68, .2, '#ffffff', { seg: 18 }); p.ball(0, .98, 0, 1, PINK, { seg: 18, sy: .88 }); p.cyl(0, 1.72, 0, .6, .12, '#ffffff', { seg: 18 }); p.cyl(0, 1.83, 0, .5, .02, '#7a3046', { seg: 16, flat: 1 });
    [[-.92, .8, .3], [-1.12, .98, .26], [-1.3, 1.2, .22], [-1.42, 1.44, .19], [-1.52, 1.64, .18]].forEach(([x, y, r]) => p.ball(x, y, 0, r, PINK, { seg: 9 })); p.ring(-1.55, 1.76, 0, .15, .05, '#ffffff', { seg: 10, rx: PI / 2 });
    p.ring(1.12, 1.02, 0, .48, .13, '#ffffff', { seg: 18 }); for (const [a, y] of [[-.6, 1.12], [0, .78], [.6, 1.12]]) p.ball(sin(a) * .93, y, cos(a) * .93, .17, SUN, { seg: 8 });
  };
  const lid = p => { p.ball(0, 0, 0, .62, PINK, { seg: 16, sy: .5 }); p.ball(0, .4, 0, .19, SUN, { seg: 9 }); };
  const teapot = p => { pot(p); p.at(0, 1.84, 0, 0, lid); };
  const THING = {
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .9, 0, .85, '#3fbf6a', { seg: 14 }); p.ball(0, .9, 0, .865, '#ffffff', { seg: 14, sy: .28 }); } },
    apple: { t: EN('An apple.'), b: p => { for (const s of [-1, 1]) p.ball(s * .2, .78, 0, .66, '#f0382e', { seg: 12 }); p.cyl(0, 1.3, 0, .07, .4, '#6b4a35', { seg: 5 }); p.ball(.28, 1.6, 0, .26, '#5cc54a', { seg: 7, sy: .4 }); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1.05, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .62, .95, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .65, .24, SUN, { seg: 16 }); } },
    shoe: { t: EN('A shoe.'), b: p => { p.soft(.15, 0, 0, 2.1, .26, .95, '#ffffff', { b: .1 }); p.soft(-.42, .2, 0, .95, 1.25, .86, '#3fa9f5', { b: .22 }); p.soft(.45, .2, 0, 1.35, .62, .86, '#3fa9f5', { b: .26 }); p.cyl(-.42, 1.42, 0, .33, .04, INK, { seg: 14 }); for (const x of [.05, .32, .59]) p.box(x, .82, 0, .1, .07, .66, '#ffffff'); } },
  };

  // ---------- thú con
  const face = (p, y, z) => { for (const s of [-1, 1]) { p.ball(s * .24, y + .08, z, .11, INK, { seg: 8 }); p.ball(s * .24 + .04, y + .13, z + .09, .04, '#ffffff', { seg: 5 }); p.ball(s * .43, y - .12, z - .08, .11, '#ff9fb2', { seg: 6, sz: .5 }); } };
  const catHead = (p, y, c) => {
    p.ball(0, y, 0, .66, c, { seg: 14, sy: .92 }); for (const s of [-1, 1]) { p.cone(s * .4, y + .36, 0, .25, .52, c, { seg: 4, rz: -s * .25 }); p.cone(s * .39, y + .38, .1, .14, .34, '#ff9fbd', { seg: 4, rz: -s * .25 }); p.ball(s * .13, y - .16, .56, .17, '#fff3df', { seg: 8, sy: .8 }); for (const k of [-1, 1]) p.box(s * .52, y - .14 + k * .06, .52, .42, .03, .03, INK, { rz: s * k * .18 }); }
    p.ball(0, y - .06, .72, .08, '#ff6f91', { seg: 6 }); face(p, y, .57); for (const x of [-.14, 0, .14]) p.box(x, y + .42, .4, .06, .22, .06, '#7a4a2b', { rx: -.7 });
  };
  const cat = c => p => { for (const s of [-1, 1]) for (const z of [-.3, .3]) p.cyl(s * .3, 0, z, .17, .45, c, { seg: 8 }); p.ball(0, .75, -.1, .56, c, { seg: 12, sz: 1.15 }); p.ball(0, .7, .24, .36, '#fff3df', { seg: 9 }); [[.8, -.75], [1.02, -.92], [1.28, -.98], [1.54, -.92]].forEach(([y, z]) => p.ball(.12, y, z, .14, c, { seg: 7 })); p.at(0, 0, .15, 0, q => catHead(q, 1.62, c)); };
  const peek = c => p => { catHead(p, .5, c); for (const s of [-1, 1]) p.ball(s * .5, .02, .62, .19, c, { seg: 8 }); };
  const frog = p => { const c = '#6fd04f'; p.ball(0, .55, 0, .62, c, { seg: 12, sy: .85 }); p.ball(0, .5, .28, .42, '#d9f7b8', { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .6, .22, .1, .3, c, { seg: 8, sz: 1.3 }); p.ball(s * .4, .12, .55, .18, c, { seg: 7, sy: .5 }); p.ball(s * .36, 1.75, .1, .28, c, { seg: 9 }); p.ball(s * .36, 1.78, .26, .2, '#ffffff', { seg: 8 }); p.ball(s * .36, 1.78, .42, .1, INK, { seg: 7 }); } p.ball(0, 1.28, .05, .7, c, { seg: 14, sy: .78 }); p.box(0, 1.1, .7, .56, .06, .06, '#a8434f'); };
  const puppy = p => { const c = '#fff3df', b = '#a8693a'; for (const s of [-1, 1]) for (const z of [-.3, .34]) p.cyl(s * .27, 0, z, .16, .42, c, { seg: 8 }); p.ball(0, .68, -.02, .48, c, { seg: 12, sz: 1.2 }); p.ball(.2, .86, -.25, .28, b, { seg: 8 }); p.cone(0, .85, -.6, .12, .55, b, { seg: 6, rx: -.5 }); p.cyl(0, .98, .22, .4, .13, PINK, { seg: 12 }); p.ball(0, 1.4, .25, .54, c, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .52, 1.38, .22, .2, b, { seg: 8, sy: 1.7 }); p.ball(s * .2, 1.48, .72, .09, INK, { seg: 7 }); } p.ball(0, 1.26, .7, .22, '#ffffff', { seg: 8, sy: .8 }); p.ball(0, 1.34, .9, .1, INK, { seg: 7 }); p.box(0, 1.08, .84, .13, .16, .06, PINK); };
  const FUR = ['#ffab4a', '#a9b3c9', '#ffd98a'];

  const table = p => { for (const s of [-1, 1]) p.box(s * 3.6, 0, 0, .3, 1, 1.4, '#a06a3c'); p.soft(0, .92, 0, 8.4, .2, 2.3, '#c98a4b', { b: .08 }); p.box(0, 1.1, 0, 8.1, .05, 2.1, CREAM); for (let i = 0; i < 9; i++) { const x = -3.6 + i * .9; p.box(x, .62, 1.17, .9, .5, .06, i % 2 ? CREAM : '#ff9fbd'); p.cone(x, .62, 1.17, .42, .3, i % 2 ? CREAM : '#ff9fbd', { seg: 4, rx: PI }); } };
  const stand = p => { p.cyl(0, 0, 0, .55, .95, '#a06a3c', { seg: 12, r2: .4 }); p.cyl(0, .92, 0, 1.15, .18, SUN, { seg: 18 }); };
  // thẻ dấu chân nằm thấp dưới bệ để không che đồ vật
  const paw = () => { const e = G.el('div', 'CT-c item', '👣'); e.style.position = 'relative'; e.style.top = '175px'; return { dom: e, y: 2 }; };
  const show = b => p => p.at(0, 0, -2.1, 0, b, 1.25);

  const T = {
    greet: 'Chủ nhà ra chào khách nào! Con tới chào cún con nhé.', dog: EN('Hello, dog!'), woof: 'Gâu gâu! Cún con mừng quá, đi theo con luôn!',
    lost: 'Ơ, tách trà của bà đâu mất rồi?', cup: EN('Where is the cup?'), cupYes: EN('The cup!'),
    spoons: EN('Find the spoons!'), spoon: EN('A spoon!'),
    go: 'Con sang xưởng robot lấy ấm trà cho bà nhé.', robot: EN('Hello, robot!'), beep: 'Bíp bốp! Chào chủ nhà nhí!',
    pot: EN('Where is the teapot?'), potYes: EN('The teapot!'), meow: 'Ơ, sao ấm trà lại kêu meo meo?', home: 'Con đội ấm trà về cho bà nhé. Chú đi theo con!',
    boo: 'Òa! Các bạn nhỏ trốn trong ấm trà!', cats: EN('Find the cats!'), cat: EN('A cat!'), frog: EN('A frog.'),
    tea: EN('Tea time!'),
  };

  C.mission({ id: 'bchao', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Tiệc trà của bà', icon: '☕', giver: 'nhome', levels: 1, total: 4,
    story: h => [`${h} ơi, hôm nay nhà mình mở tiệc trà!`, 'Con làm chủ nhà nhí, đón khách giúp bà nhé?'], end: 'Cám ơn con! Bà tặng con vòng hoa của chủ nhà nhí!',
    steps: async m => {
      const P = C.player, H = C.blocks.home, R = C.blocks.robot, at = (x, z) => ({ x: H.x + x, z: H.z + z }), quick = () => C.auto && C.auto !== 'walk';
      const walk = async (x, z) => { const q = at(x, z); if (quick()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const bum = q => { C.pal.spot = q; }; m.clean(() => bum(null));
      // khách rời chỗ của mình trong lúc dự tiệc, xong việc thì về chỗ cũ
      const granny = C.who('nhome'), bot = C.who('nrobot'); m.clean(() => [granny, bot].forEach(n => { if (n) { n.lead = false; n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; } }));
      const dance = []; let pup = null, last = C.now, bubbles = null;
      const tick = now => {
        const dt = Math.min(.1, now - last); last = now;
        if (pup) { const s = C.view.shot, q = pup.spot || (s ? { x: P.x - 2.9, z: P.z + .3 } : { x: P.x - sin(P.yaw) * 2.6 - cos(P.yaw) * 1.7, z: P.z - cos(P.yaw) * 2.6 + sin(P.yaw) * 1.7 }), g = pup.g.position, dx = q.x - g.x, dz = q.z - g.z, d = Math.hypot(dx, dz);
          if (d > 25) { g.x = q.x; g.z = q.z; } pup.run = d > (pup.run ? .3 : 1.2); if (pup.run && d <= 25) { const v = Math.min(d, Math.max(4, d * 3) * dt); g.x += dx / d * v; g.z += dz / d * v; pup.g.rotation.y = Math.atan2(dx, dz); } else pup.g.rotation.y = sin(now * 6) * .12; g.y = .14 + (pup.run ? Math.abs(sin(now * 11)) * .3 : 0); }
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 3.4 + i * .9)) * (r.hop || .3); r.g.rotation.y = sin(now * 1.8 + i) * .25; });
        if (bubbles) bubbles.forEach((r, i) => { const u = ((now - bubbles.t0) * .22 + i / bubbles.length) % 1; r.g.position.set(r.x + sin(u * 7 + i) * .9 - u * 3.4 + (i % 3) * u * 2, 3 + u * 7.5, r.z + sin(i * 2.1) * u * 1.5); r.g.scale.setScalar(Math.min(1, u * 5) * (now - bubbles.t0 < u / .22 ? 0.001 : 1)); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      // đồ vật bay từ chỗ này tới chỗ kia và đổi cỡ
      const fly = async (b, a, s0, q, y, s1, o = {}) => { const r = m.prop(b, a.x, a.y || 0, a.z, { s: s0, shadow: false }); await Promise.all([r.move(q.x, y, q.z, o.ms || 900, o.arc == null ? 3 : o.arc), m.tween(o.ms || 900, u => r.g.scale.setScalar(s0 + (s1 - s0) * u))]); G.sfx('pop'); return r; };
      const [d2, d3] = G.shuffle(['hat', 'shoe']), d1 = pick(['ball', 'apple']), CUPX = [-2.6, 0, 2.6], TOP = 1.15, TZ = -.3;

      // 1. chủ nhà chào khách: cún con nhảy ra khỏi chuồng rồi đi theo
      m.prop(table, H.x, 0, H.z + TZ, { shadow: false }); const seat = at(-6.2, .4); C.npcTo('nhome', seat.x, seat.z, 5);
      const den = at(11, 9.8); await m.go(den, { say: T.greet, icon: '🐶' }); C.freeze(true); bum(at(6, 9)); m.shot({ ...at(10.6, 9.8), y: 1.6, yaw: 0, dist: 12, pitch: .4 }); const dog = m.prop(puppy, H.x + 13.4, .4, H.z + 10.2); await dog.move(H.x + 8.4, 0, H.z + 11, 800, 2); G.sfx('pop'); dance.push(dog); P.yaw = -1; m.play('wave', 1200).catch(() => {}); await m.say(T.dog); await m.say(T.woof); dance.pop(); pup = dog; bum(null);

      // 2. tách trà ở đâu?
      m.shot(null); C.freeze(false); await m.go('home', { say: T.lost, icon: '☕' });
      const two = (b, k) => [{ ok: true, ...paw(), build: show(b) }, { ok: false, k, ...paw(), build: show(THING[k].b) }], name = o => THING[o.k].t, padAt = c => ({ x: c.x + (P.x < c.x ? -3.3 : 3.3), z: c.z + 2.4 });
      const sit = b => { if (pup) pup.spot = b ? { x: b.x - 6.6, z: b.z + 13 } : null; };            // cún ngồi một bên để không che đồ vật
      sit(H); await m.choose({ key: 'where-cup', label: 'Where is the cup?', at: 'home', options: two(cup, d1), ask: T.cup, explain: name, after: T.cupYes });
      const table1 = () => { C.freeze(true); bum(at(4.8, 4.6)); m.shot({ ...at(0, .6), y: 1.8, yaw: 0, dist: 16, pitch: .4 }); };
      const from = padAt(H); table1(); await fly(cup, from, 1.25, at(CUPX[1], TZ), TOP, .72); await Promise.all([0, 2].map(async i => { await m.nap(i * 200); await fly(cup, { ...at(CUPX[1], TZ), y: TOP }, .3, at(CUPX[i], TZ), TOP, .72, { ms: 700, arc: 2 }); })); await m.nap(300); m.shot(null); bum(null); C.freeze(false);

      // 3. gom thìa: nhặt được cái nào, cái đó bay về bàn
      let k = 0;
      await m.collect({ key: 'find-spoons', label: 'Find the spoons', at: 'home', items: [0, 1, 2].map(() => ({ ok: true, build: spoon })).concat({ ok: false, k: d2, build: THING[d2].b }), ask: T.spoons, explain: name, found: () => { const i = k++; fly(spoon, { x: P.x, z: P.z, y: 2 }, 1, at(CUPX[i] + 1.3, TZ + .1), TOP, .72, { arc: 4 }).catch(() => {}); return m.say(T.spoon); } });

      // 4. sang xưởng chào chú robot, tìm ấm trà
      sit(null); await m.go('nrobot', { say: T.go, icon: '🤖' }); C.freeze(true); const by = { x: bot.x + 3, z: bot.z + 1 }; pup.spot = { x: by.x + 2.4, z: by.z + .6 }; bum({ x: by.x + 4.6, z: by.z + .2 }); m.shot({ x: by.x + .6, z: by.z, y: 1.9, yaw: 0, dist: 11, pitch: .32 }); if (quick()) C.tp(by.x, by.z); else await m.walk(by.x, by.z); P.yaw = Math.atan2(bot.x - P.x, bot.z - P.z); m.play('wave', 1200).catch(() => {}); await m.say(T.robot); await m.say(T.beep, 'nrobot'); m.shot(null); bum(null); C.freeze(false); C.npcTo('nrobot', R.x - 8, R.z + 2.5, 5);
      sit(R); await m.choose({ key: 'where-teapot', label: 'Where is the teapot?', at: 'robot', options: two(teapot, d3), ask: T.pot, explain: name, after: T.potYes });
      { C.freeze(true); sit(null); const q = padAt({ x: R.x, z: R.z }); bum({ x: q.x + 3.4, z: q.z + 2.6 }); pup.spot = { x: q.x - 3.2, z: q.z + 2.6 }; const a = m.prop(pot, q.x, 0, q.z, { s: 1.25 }), b = m.prop(lid, q.x, 2.3, q.z, { s: 1.25, shadow: false }); m.shot({ x: q.x, z: q.z + 1, y: 1.8, yaw: 0, dist: 11, pitch: .36 }); b.hop = .5; dance.push(b); G.sfx('pop'); await m.say(T.meow, 'nrobot'); await m.nap(500); dance.pop(); a.remove(); b.remove(); bum(null); sit(null); }
      m.carry({ build: p => p.at(0, 0, 0, 0, teapot, .8) }); await m.say(T.home, 'nrobot'); m.shot(null); C.freeze(false); m.follow('nrobot'); await m.go('home', { icon: '🏡' });

      // 5. nắp ấm bật tung: ba bạn mèo con và một bạn ếch chạy khắp sân
      C.freeze(true); m.follow('nrobot', false); const guest = at(9, 1.2); if (Math.hypot(bot.x - guest.x, bot.z - guest.z) > 22) { bot.x = guest.x + 3; bot.z = guest.z + 3; } C.npcTo('nrobot', guest.x, guest.z, 6);
      const PX = 6, S = 1.05, SY = 1.1; m.prop(stand, H.x + PX, 0, H.z + TZ); m.shot({ ...at(4.2, .4), y: 2, yaw: 0, dist: 16, pitch: .34 }); bum(at(-1.6, 3.2)); pup.spot = at(1, 3.4); await walk(3.4, 3.2); P.yaw = 0; m.carry(null); await fly(teapot, { x: P.x, z: P.z, y: 2.4 }, .8, at(PX, TZ), SY, S).then(r => r.remove());
      const body = m.prop(pot, H.x + PX, SY, H.z + TZ, { s: S, shadow: false }), top = m.prop(lid, H.x + PX, SY + 1.84 * S, H.z + TZ, { s: S, shadow: false }); top.hop = .35; dance.push(top); await m.nap(1100); dance.pop(); G.sfx('star');
      const spots = G.shuffle([[-7.5, 5.2], [-2.6, 3.6], [2.8, 4], [7.8, 5.4]]).map(a => at(...a)), tip = { ...at(PX, TZ), y: SY + 1.6 }, crew = [...FUR.map(cat), frog]; m.shot({ ...at(0, 3), y: 2, yaw: 0, dist: 20, pitch: .5 }); const up = top.move(H.x + PX, 8, H.z + TZ, 700).then(() => top.move(H.x + PX, SY + 1.84 * S, H.z + TZ, 900));
      bum(at(-1.8, 7.8)); sit(H); const back = walk(.8, 7.8), out = await Promise.all(crew.map(async (b, i) => { await m.nap(i * 180); return fly(b, tip, .4, spots[i], 0, .95, { ms: 1000, arc: 4 }); })); await up; await back; await m.say(T.boo); out.forEach(r => r.remove()); bum(null); k = 0; sit(H);
      await m.collect({ key: 'find-cats', label: 'Find the cats', at: 'home', spots, items: FUR.map(c => ({ ok: true, c, build: p => p.at(0, 0, 0, 0, cat(c), .95) })).concat({ ok: false, build: p => p.at(0, 0, 0, 0, frog, .95) }), ask: T.cats, explain: () => T.frog, found: o => { const i = k++; fly(peek(o.c), { x: P.x, z: P.z, y: 1 }, .95, at(CUPX[i], TZ), TOP + .95, .8, { arc: 4 }).then(r => { r.hop = .22; dance.push(r); }).catch(() => {}); return m.say(T.cat); } });

      // kết: mỗi tách một bạn mèo, ếch con ngồi trên nắp, ấm trà thổi bong bóng, cờ giăng kín sân
      table1(); bum(at(3.8, 4.4)); await walk(.4, 4.6); P.yaw = 0; pup.spot = at(-3.2, 4.4); await m.nap(1400);
      m.shot({ ...at(0, .8), y: 3.4, yaw: 0, dist: 24, pitch: .3 }); const pal = [PINK, SUN, '#5fc9f3', '#7ed957', '#b48cff', '#ff9f43'];
      const flags = m.prop(p => { const f = u => [(u * 2 - 1) * 10.4, 8.4 - sin(u * PI) * 1.3]; for (const s of [-1, 1]) { p.cyl(s * 10.4, 0, 0, .16, 8.6, CREAM, { seg: 8 }); p.ball(s * 10.4, 8.7, 0, .36, SUN, { seg: 9 }); } for (let i = 0; i < 18; i++) { const [x, y] = f(i / 18), [a, b] = f((i + 1) / 18); p.box((x + a) / 2, (y + b) / 2, 0, Math.hypot(a - x, b - y) + .04, .07, .07, CREAM, { rz: Math.atan2(b - y, a - x) }); p.cone((x + a) / 2, (y + b) / 2, 0, .5, .95, pal[i % 6], { seg: 4, rx: PI, sz: .3 }); } }, H.x, -10, H.z - 1.7, { shadow: false }); await flags.move(H.x, 0, H.z - 1.7, 900); G.sfx('star');
      fly(frog, { ...at(9.5, 6) }, .8, at(PX, TZ), SY + 2.45 * S, .6, { arc: 6 }).then(r => { r.hop = .5; dance.push(r); }).catch(() => {});
      bubbles = Array.from({ length: 16 }, (_, i) => { const r = m.prop(p => { p.ball(0, 0, 0, .3 + (i % 3) * .12, ['#c9f0ff', '#ffd6e6', '#fff3b8', '#d9ffd0'][i % 4], { seg: 10 }); p.ball(-.1, .14, .28 + (i % 3) * .1, .08, '#ffffff', { seg: 5 }); }, H.x + PX - 1.6, 3, H.z + TZ, { shadow: false }); r.g.scale.setScalar(.001); return r; }); bubbles.t0 = C.now;
      await m.say(T.tea); await m.nap(1200);
      m.carry({ build: p => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(cos(a) * .6, .06, sin(a) * .6, .2, i % 2 ? '#5bbf50' : pal[i / 2 % 5], { seg: 8 }); if (i % 2 === 0) p.ball(cos(a) * .76, .1, sin(a) * .76, .09, CREAM, { seg: 6 }); } } }); G.sfx('win');
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Người đi chợ nhí. Cô Mèo có vị khách bé tí xíu là bạn sâu con. Con chọn táo, chuối, cam cho sâu ăn: ăn quả nào mọc thêm khúc màu quả đó,
// con cưỡi sâu ra công viên, rồi sâu ngủ trong kén và… bướm to chở cả giỏ đi chợ bay về!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const RED = '#f0382e', YEL = '#ffd22e', ORA = '#ff8f1f', LEAF = '#5cc54a', GREEN = '#8fdc5a';
  const NUM = ['', 'One orange.', 'Two oranges.', 'Three oranges.', 'Four oranges.', 'Five oranges.', 'Six oranges.'], WORD = { 3: 'three', 4: 'four' };
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 9, sy: 1.25, sz: .6 }); p.ball(s * dx + r * .3, y + r * .5, z + r * .5, r * .38, '#ffffff', { seg: 5 }); p.ball(s * dx * 1.75, y - r * 1.9, z - r * .5, r, '#ff9fb2', { seg: 7, sz: .5 }); } };

  // ---------- trái cây: vẽ quanh gốc, cao khoảng 2
  const apple = p => { for (const s of [-1, 1]) p.ball(s * .24, .85, 0, .74, RED, { seg: 14 }); p.ball(-.45, 1.2, .5, .13, '#ffb3a8', { seg: 6 }); p.cyl(0, 1.4, 0, .08, .5, '#6b4a35', { seg: 6, rz: -.15 }); p.ball(.4, 1.8, 0, .34, LEAF, { seg: 8, sy: .4, sz: .6, rz: .3 }); };
  const banana = p => { for (const [z, y, k] of [[-.24, .25, 1], [.24, 0, .95]]) for (let i = 0; i < 11; i++) { const a = -1.3 + i * .26; p.ball(sin(a) * k * 1.05, 1.35 + y - cos(a) * k, z, (.36 - Math.abs(i - 5) * .04) * k, i === 0 ? '#8a6a2f' : i === 10 ? '#a8c34a' : YEL, { seg: 9 }); } };
  const orange = p => { p.ball(0, .8, 0, .8, ORA, { seg: 16 }); p.ball(-.32, 1.15, .6, .12, '#ffd09a', { seg: 6 }); p.cyl(0, 1.55, 0, .09, .16, '#4d7a35', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .27, 1.68, 0, .28, LEAF, { seg: 7, sy: .35, sz: .55, rz: s * .3 }); };
  const grapes = p => { for (const [y, l] of [[1.55, [-.5, 0, .5]], [1.1, [-.28, .28]], [.68, [0]]]) for (const x of l) for (const z of [-.22, .26]) p.ball(x, y, z, .33, z > 0 ? '#8b52d6' : '#7440bd', { seg: 9 }); p.cyl(0, 1.75, 0, .08, .5, '#6b4a35', { seg: 6 }); p.ball(.35, 2.1, 0, .36, LEAF, { seg: 8, sy: .4 }); };
  const pic = s => `<svg viewBox="0 0 100 100">${s}</svg>`, ST = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const F = {
    apple: { t: EN('An apple.'), b: apple, svg: `<path d="M50 32Q26 18 14 40q-8 28 16 50 10 6 20 0 10 6 20 0 24-22 16-50Q74 18 50 32Z" fill="${RED}" ${ST}/><path d="M50 32Q48 18 54 8" fill="none" ${ST}/><path d="M56 20q14-16 28-8-10 16-28 8Z" fill="${LEAF}" ${ST}/>` },
    banana: { t: EN('A banana.'), b: banana, svg: `<path d="M18 14q-4 48 26 66 26 14 48-6 0-8-6-8-22 8-38-10-14-16-18-44Z" fill="${YEL}" ${ST}/><path d="M18 14l12-2-2-8h-9Z" fill="#8a6a2f" ${ST}/>` },
    grapes: { t: EN('Grapes.'), b: grapes, svg: [[26, 40], [50, 40], [74, 40], [38, 60], [62, 60], [50, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#8b52d6" ${ST}/>`).join('') + `<path d="M50 26V8M52 18q16-14 30-4-12 14-30 4Z" fill="${LEAF}" ${ST}/>` },
  };
  const ORANGE = `<svg viewBox="0 0 100 100" style="width:36px;height:36px"><circle cx="50" cy="56" r="38" fill="${ORA}" stroke="${INK}" stroke-width="6"/><path d="M50 20q14-18 30-8-10 16-30 8Z" fill="${LEAF}"/></svg>`;

  // ---------- sâu con: đầu và từng khúc thân rời nhau, mặt quay về +z
  const head = p => { p.ball(0, .95, 0, .95, GREEN, { seg: 16, sy: .95 }); eyes(p, 1.12, .84, .34, .17); for (let i = 0; i < 7; i++) { const a = PI * (1.2 + i * .1); p.ball(cos(a) * .27, .86 + sin(a) * .22, .93, .065, '#a8434f', { seg: 6 }); } for (const s of [-1, 1]) { p.cyl(s * .34, 1.7, 0, .06, .6, '#4aa84e', { seg: 6, rz: -s * .35 }); p.ball(s * .56, 2.32, 0, .19, '#ff7aa2', { seg: 8 }); } };
  const bit = c => p => { p.ball(0, .76, 0, .76, c, { seg: 14 }); p.ball(0, 1.42, 0, .16, '#ffffff', { seg: 6, sy: .5 }); for (const s of [-1, 1]) p.ball(s * .38, .12, .3, .18, '#6b4a35', { seg: 6, sy: .8 }); };
  const cocoon = p => { p.ball(0, 1.95, 0, 1.45, '#cdeb8f', { seg: 18, sy: 1.35, top: '#f3ffd0' }); for (let i = 0; i < 5; i++) { const y = .8 + i * .58, r = 1.47 * Math.sqrt(Math.max(.05, 1 - ((y - 1.95) / 1.96) ** 2)); p.ring(0, y, 0, r, .07, i % 2 ? '#ffe27a' : '#9fcf5a', { rx: PI / 2, seg: 22 }); } for (const s of [-1, 1]) p.ball(s * .5, 3.85, 0, .6, LEAF, { seg: 8, sy: .3, sz: .6, rz: s * .4 }); };
  // bướm đứng thẳng, mặt về +z, cánh xoè hai bên; phần thân ở quanh gốc
  const wing = s => q => {
    q.ball(s * 1.75, .95, 0, 1.55, INK, { seg: 16, sy: .84, sz: .05, rz: s * .45 }); q.ball(s * 1.75, .95, 0, 1.42, RED, { seg: 16, sy: .82, sz: .09, rz: s * .45 }); q.ball(s * 1.35, .72, 0, .72, YEL, { seg: 12, sy: .72, sz: .22, rz: s * .45 });
    q.ball(s * 1.25, -.95, 0, 1.15, INK, { seg: 14, sy: .84, sz: .06, rz: -s * .5 }); q.ball(s * 1.25, -.95, 0, 1.02, YEL, { seg: 14, sy: .82, sz: .11, rz: -s * .5 }); q.ball(s * 1.35, -1.05, 0, .5, ORA, { seg: 10, sz: .27 });
    for (const [x, y] of [[2.55, 1.75], [2.8, 1.1], [2.1, 2]]) q.ball(s * x, y, 0, .2, ORA, { seg: 8, sz: .8 });
  };
  const body = p => {
    [[-1.1, .3, ORA], [-.62, .38, ORA], [-.15, .42, YEL], [.35, .42, RED]].forEach(([y, r, c]) => p.ball(0, y, 0, r, c, { seg: 10 })); p.at(0, .55, .05, 0, head, .68);
  };
  const butterfly = p => {
    body(p); for (const s of [-1, 1]) p.part(s * .22, 0, -.12, wing(s), (g, t) => { g.rotation.y = s * (.2 + sin(t * 9) * .55); });
  };
  const leaf = p => { p.ball(0, .12, 0, 2.3, LEAF, { seg: 18, sy: .07, sz: .62 }); p.box(0, .24, 0, 4, .05, .1, '#3f9f4a', { flat: 1 }); p.cyl(2.2, .1, 0, .1, .9, '#3f9f4a', { seg: 6, rz: -1.3 }); };
  const basket = p => { p.cyl(0, 0, 0, 1.45, 1.15, '#d99a55', { r2: 1.8, seg: 20, top: '#f0b877' }); for (const y of [.25, .62]) p.cyl(0, y, 0, 1.6 + y * .22, .1, '#b97a3c', { seg: 20 }); p.ring(0, 1.15, 0, 1.78, .13, '#b97a3c', { rx: PI / 2, seg: 22 }); for (const s of [-1, 1]) { p.cyl(s * 1.72, 1.1, 0, .05, 3.25, '#fffaf0', { seg: 5, rz: s * .43 }); p.ball(s * 1.75, 1.1, .25, .24, '#ff7aa2', { seg: 8 }); } };
  const tree = p => { p.cyl(0, 0, 0, .5, 2.6, '#8a5a34', { seg: 9, r2: .36 }); p.ball(0, 3.8, 0, 1.9, '#57b84a', { seg: 14, top: '#8edb6a' }); for (const s of [-1, 1]) p.ball(s * 1.25, 3.2, .2, 1.25, '#57b84a', { seg: 11, top: '#8edb6a' }); for (const [x, y, z] of [[-1.5, 3.1, 1.3], [-.6, 4, 1.8], [.5, 3.2, 1.8], [1.6, 3.4, 1.3], [.9, 4.7, 1.4], [-.9, 5, 1.2]]) p.ball(x, y, z, .34, ORA, { seg: 9 }); };
  const flower = c => p => { p.cyl(0, 0, 0, .09, 1.2, '#4aa84e', { seg: 6 }); p.ball(.32, .4, 0, .3, LEAF, { seg: 7, sy: .35, sz: .5, rz: .5 }); for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 3) * .38, 1.45 + sin(i * PI / 3) * .38, 0, .28, c, { seg: 8, sz: .55 }); p.ball(0, 1.45, .12, .27, '#fff0a0', { seg: 8 }); };
  const crown = p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * .66, .06, sin(a) * .66, .22, i % 2 ? LEAF : [RED, YEL, ORA][i / 2 % 3], { seg: 8 }); } p.at(0, .72, .45, 0, q => { body(q); wing(1)(q); wing(-1)(q); }, .24); };

  const T = {
    guest: 'Ơ, chiếc lá rung rinh! Ai ở dưới lá thế?', hi: EN('Hello! I am hungry!'),
    apple: EN('Find the apple!'), yum1: EN('Yum! An apple!'), red: 'Sâu con mọc thêm khúc đỏ! Nhưng sâu vẫn đói.',
    ban: EN('Find the bananas!'), one: EN('A banana!'), yum2: EN('Yum! Three bananas!'),
    park: 'Sâu con chở con ra công viên. Con trèo lên nhé!',
    tree: 'Rung cây nào! Cam rụng đầy sân rồi!', yum3: EN('Yum! Oranges!'),
    full: 'Oáp! Sâu con no bụng, buồn ngủ rồi.', wake: 'Kén rung rinh kìa! Con tới gõ cửa nhé.', knock: EN('Wake up!'), wow: 'Oa! Sâu con hoá thành bướm rồi!', hib: EN('Hello, butterfly!'),
    fly: 'Bướm chở con bay về chợ. Con vịn giỏ nhé!', sky: EN('We can fly!'), bloom: 'Bướm vỗ cánh, cả chợ nở hoa kìa con!',
  };
  const ask3 = n => EN(`Get ${WORD[n]} oranges!`);

  C.mission({ id: 'bcho', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Người đi chợ nhí', icon: '🍎', giver: 'nmarket', levels: 1, total: 3,
    story: h => [`${h} ơi, chợ cô có vị khách bé xíu!`, 'Khách đói bụng lắm. Con đi chợ giúp cô nhé?'], end: 'Tặng con vòng hoa này. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, M = C.blocks.market, K = C.blocks.park, at = (x, z, b = M) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o, b, y = 0) => { const q = at(x, z, b); return m.prop(f, q.x, y, q.z, o); };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 1.8, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, also = p => { p.catch(() => {}); return p; };

      // ---- sâu con: đầu + các khúc; 'still' nằm dài một chỗ, 'ride' thì bò dưới chân bé, khúc sau nối khúc trước
      const W = { mode: 'still', s: .5, x: 0, z: 0, dir: -1, segs: [], eat: 0, hop: 0 }, dance = []; let fly = null;
      const seat = (i, s = W.s) => { const g = 1.08 * s; return { x: W.x + W.dir * (i ? 1.35 * s + (i - 1) * g : 0), z: W.z - (i ? .1 : 0) }; };
      const tick = t => {
        const S = W.segs;
        if (W.mode === 'ride') {
          const fx = sin(P.yaw), fz = cos(P.yaw), h = S[0].g.position; h.x = P.x + fx * 1.7; h.z = P.z + fz * 1.7; S[0].g.rotation.y = P.yaw;
          for (let i = 1; i < S.length; i++) { const a = S[i - 1].g.position, b = S[i].g.position, dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz) || 1, gap = i === 1 ? 1.35 * W.s : 1.08 * W.s; if (d > gap) { b.x = a.x - dx / d * gap; b.z = a.z - dz / d * gap; } S[i].g.rotation.y = Math.atan2(dx, dz); }
          C.hero.a.root.position.y += 1.15 * W.s + (P.v > 1 ? Math.abs(sin(t * 9 - .8)) * .16 : 0);
        } else if (W.mode === 'still') S.forEach((r, i) => { const q = seat(i); r.g.position.x = q.x; r.g.position.z = q.z; r.g.rotation.y = 0; });
        if (W.mode !== 'sleep') S.forEach((r, i) => { const k = r.k == null ? 1 : r.k; r.g.scale.setScalar(Math.max(.01, W.s * k)); r.g.position.y = .14 + (W.mode === 'ride' && P.v > 1 ? Math.abs(sin(t * 9 - i * .8)) * .16 : Math.abs(sin(t * 3 - i * .7)) * .12 + W.hop * Math.abs(sin(t * 8 - i * .5)) * .5); });
        if (S[0] && W.mode !== 'sleep') S[0].g.rotation.x = W.eat ? .15 + sin(t * 16) * .16 : 0;
        dance.forEach((r, i) => { r.g.position.y = r.y1 + Math.abs(sin(t * 3 + i)) * .5; });
        if (fly) { const y = fly.y + sin(t * 2.4) * .18; fly.bk.g.position.set(P.x, .14 + y, P.z); fly.bf.g.position.set(P.x, y + 5.3, P.z); const h = C.hero.a.root.position, b = C.pal.a && C.pal.a.root.position; h.set(P.x - .6, .3 + y, P.z + .25); if (b) { C.pal.x = P.x; C.pal.z = P.z; b.set(P.x + .65, .3 + y, P.z - .1); } }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const add = async (f, ms = 420) => { const r = m.prop(f, W.x, 0, W.z, { s: .01, sr: .8 }); r.k = .01; W.segs.push(r); G.sfx('pop'); await m.tween(ms, u => { r.k = Math.max(.01, u); }); r.k = 1; };
      const grow = s => { const a = W.s; return m.tween(500, u => { W.s = a + (s - a) * u; }); };
      // từng quả bay từ tay bé vào miệng sâu, sâu nhai rồi mọc một khúc cùng màu
      const feed = async (f, c, n, s) => { for (let i = 0; i < n; i++) { const r = m.prop(f, P.x, 2, P.z, { s: .7, shadow: false }), h = W.segs[0].g.position; await r.move(h.x, .3, h.z + 1, 620, 2.4); W.eat = 1; note(300 + i * 60, .1, 'square', .06, 200); await m.tween(330, u => r.g.scale.setScalar(.7 * (1 - u) + .01)); r.remove(); await add(bit(c)); W.eat = 0; } await grow(s); };

      // mở: chiếc lá rung rinh, sâu con tí xíu chui ra
      lock(); W.x = at(1, 0).x; W.z = at(0, 1.6).z; const lf = put(leaf, 1, 2.4, { sr: 2 }); bum(at(-6, 4.5)); cam(.5, 1.6, 13); await stand(-4, 4.6); P.yaw = PI * .7;
      const t0 = also(m.say(T.guest)); await m.tween(1500, u => { lf.g.rotation.z = sin(u * 26) * .1; }); await t0;
      const a0 = at(6.4, 1.2); const lift = also(lf.move(a0.x, 0, a0.z, 800, 2.5)); await add(head, 350); await add(bit(GREEN), 250); await lift; W.hop = 1; await m.say(T.hi); W.hop = 0; lf.remove();

      // 1. chọn quả táo
      const w1 = pick(['banana', 'grapes']), w2 = pick(['apple', 'grapes']), opt = (k, ok) => ({ ok, k, html: pic(F[k].svg), cls: 'item', y: 3.4, build: p => p.at(0, .15, 0, 0, F[k].b, 1.25) });
      await m.choose({ key: 'apple', label: 'Find the apple', gap: 10, options: [opt('apple', true), opt(w1, false)], ask: T.apple, explain: o => F[o.k].t });
      const table = async () => { lock(); bum(at(-6.4, 4.8)); cam(-.5, 1.4, 14); await stand(4.6, 4); P.yaw = -PI * .75; };
      await table(); await feed(apple, RED, 1, .66); await m.say(T.yum1); W.hop = 1; await m.say(T.red); W.hop = 0;

      // 2. nhặt chuối
      free();
      await m.collect({ key: 'bananas', label: 'Find the bananas', items: [0, 1, 2].map(() => ({ ok: true, build: banana })).concat({ ok: false, k: w2, build: F[w2].b }), ask: T.ban, found: () => m.say(T.one), explain: o => F[o.k].t });
      await table(); await feed(banana, YEL, 3, .9); W.hop = 1; await m.say(T.yum2); W.hop = 0;

      // 3. cưỡi sâu ra công viên
      free(); { const q = seat(2); await m.go({ x: q.x, z: q.z + .6 }, { say: T.park, r: 2.6, icon: '🐛' }); }
      lock(); G.sfx('star'); W.mode = 'ride'; P.yaw = PI / 2; P.anim = 'sit'; m.clean(() => { P.anim = 'idle'; }); const tr = put(tree, 4, -.6, { sr: 2 }, K); free();
      await m.rings([{ x: M.x + 22, z: M.z + 14 }, { x: M.x + 23, z: K.z - 4 }]); await m.go('park', { icon: '🍊' });
      P.anim = 'idle'; W.mode = 'still'; W.x = K.x - .5; W.z = K.z + .3;

      // rung cây, cam rụng, đếm cam
      lock(); cam(1, 2, 17, K, 2.6); bum(at(-7, 4.4, K)); await stand(1.4, 3.6, K); P.yaw = PI * .75; const t3 = also(m.say(T.tree)), drop = [0, 1, 2, 3, 4].map(i => put(orange, 2.6 + i * .7, .6, { s: .6, shadow: false }, K, 3.4));
      await m.tween(900, u => { tr.g.rotation.z = sin(u * 30) * .07; }); await Promise.all(drop.map(async (r, i) => { await m.nap(i * 110); const q = at(-4 + i * 2.6, 4 + (i % 2) * 1.8, K); await r.move(q.x, 0, q.z, 700, 1.6); G.sfx('pop'); })); await t3; drop.forEach(r => r.remove());
      const n = pick([3, 4]);
      await m.count({ key: 'oranges-' + n, label: `Get ${WORD[n]} oranges`, at: 'park', n, spread: n + 2, item: { icon: ORANGE, build: orange }, ask: ask3(n), explain: g => EN(NUM[g]) });
      lock(); bum(at(-6.6, 5, K)); cam(-1.5, 1.4, 16, K); await stand(3.6, 4.2, K); P.yaw = -PI * .75; await feed(orange, ORA, n, 1); W.hop = 1; await m.say(T.yum3); W.hop = 0;

      // sâu ngủ trong kén
      await m.say(T.full); const c0 = at(-2, 2.2, K), S = W.segs, from = S.map(r => ({ x: r.g.position.x, z: r.g.position.z })); W.mode = 'sleep'; cam(-2, 2.2, 13, K, 2.4);
      const co = m.prop(cocoon, c0.x, 0, c0.z, { s: .01, sr: 1.5 }); await m.tween(1500, u => { S.forEach((r, i) => { const v = Math.min(1, u * 1.4), a = u * 9 + i; r.g.position.set(from[i].x + (c0.x - from[i].x) * v + cos(a) * (1 - v), .3 + v * 1.2, from[i].z + (c0.z - from[i].z) * v); r.g.scale.setScalar(Math.max(.01, W.s * (1 - u * .95))); }); co.g.scale.setScalar(Math.max(.01, u)); }); S.forEach(r => r.remove()); W.segs = [];
      await m.nap(600); const t4 = also(m.say(T.wake)), shake = ms => m.tween(ms, u => { co.g.rotation.z = sin(u * 32) * .11 * (1 - u * .4); }); await shake(1300); await t4;
      free(); await m.go({ x: c0.x, z: c0.z + 1.6 }, { r: 2.3, icon: '✊' });
      lock(); bum(at(-6, 5.4, K)); await stand(1.8, 5.2, K); P.yaw = -PI * .75; cam(-2, 2.2, 14, K, 3, .34); for (let i = 0; i < 3; i++) { note(200 + i * 70, .12, 'triangle', .2); await shake(350); } await m.say(T.knock); await shake(900);
      // kén mở: bướm bay lên
      G.sfx('star'); const bf = m.prop(butterfly, c0.x, 1.6, c0.z, { s: .1, shadow: false }), dust = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m.prop(p => p.ball(0, 0, 0, .3, [RED, YEL, ORA, '#ffffff'][i % 4], { seg: 7 }), c0.x, 2, c0.z, { shadow: false }));
      dust.forEach((r, i) => also(r.move(c0.x + cos(i * PI / 4) * 4.5, -.6, c0.z + sin(i * PI / 4) * 3, 1000, 3).then(() => r.remove())));
      await Promise.all([m.tween(500, u => co.g.scale.setScalar(Math.max(.01, 1 - u))), m.tween(1100, u => bf.g.scale.setScalar(.1 + u * .9)), bf.move(c0.x, 3.4, c0.z, 1100)]); co.remove(); G.burst(innerWidth / 2, innerHeight * .4); await m.say(T.wow); await m.say(T.hib);

      // bay về chợ trong chiếc giỏ
      const g0 = at(0, 7, K), bk = put(basket, 0, 7, { sr: 1.9 }, K, -2.2); cam(0, 6, 17, K, 3.4); await Promise.all([bk.move(g0.x, 0, g0.z, 600, 1), bf.move(g0.x, 5.16, g0.z, 900)]); const t5 = also(m.say(T.fly)); await stand(0, 9, K); await t5;
      P.x = g0.x; P.z = g0.z; P.path = null; P.v = 0; P.yaw = 0; fly = { y: 0, bk, bf }; G.sfx('pop');
      const rb = m.prop(p => { ['#ff5d6e', ORA, YEL, '#6cd052', '#4fb8f5', '#a47be8'].forEach((c, i) => p.ring(0, 0, 0, 10 - i * .62, .32, c, { seg: 40 })); }, K.x + 24, 0, K.z - 16, { shadow: false }), end = at(0, 7.5);
      const V3 = window.THREE.Vector3, road = new window.THREE.CatmullRomCurve3([g0, { x: K.x + 15, z: K.z + 6 }, { x: K.x + 24, z: K.z - 8 }, { x: K.x + 23, z: K.z - 26 }, { x: M.x + 13, z: M.z + 13 }, end].map(q => new V3(q.x, 0, q.z)));
      await m.tween(900, u => { fly.y = u * 3; m.shot({ x: P.x, z: P.z, y: 3.4 + fly.y, yaw: 0, dist: 18, pitch: .42 }); }); const t6 = also(m.say(T.sky));
      await m.tween(9500, u => { const q = road.getPointAt(u); P.x = q.x; P.z = q.z; fly.y = 3 + sin(u * PI) * 2.6; m.shot({ x: P.x, z: P.z, y: 3.4 + fly.y, yaw: 0, dist: 19, pitch: .46 }); }); await t6;
      await m.tween(900, u => { fly.y = 3 * (1 - u); m.shot({ x: P.x, z: P.z, y: 3.4 + fly.y, yaw: 0, dist: 18, pitch: .42 }); }); fly = null; rb.remove(); G.sfx('star'); C.pal.x = end.x + 1.6; C.pal.z = end.z + 2.6;
      for (const r of [bk, bf]) { r.x = end.x; r.z = end.z; } bk.y0 = .14; bf.y0 = 5.3; await stand(-1, 10.5); { const q = at(-9.5, -1), k = at(-9.5, -1); await Promise.all([bk.move(q.x, 0, q.z, 700, 1.5), bf.move(k.x, 3.6, k.z, 900, 1)]); }

      // kết: bướm đậu lên quả dưa khổng lồ, cả sân chợ nở hoa, bé đội vòng hoa
      const col = ['#ff7aa2', YEL, '#b48cff', ORA, '#ffffff', RED]; C.who('nmarket').anim = 'cheer'; cam(0, 1, 28, M, 5.4, .3); bum(at(3, 4.6)); const t7 = also(m.say(T.bloom)), top = at(0, -5.4);
      const up2 = also(Promise.all([bf.move(top.x, 9.6, top.z, 1800, 2), m.tween(1800, u => bf.g.scale.setScalar(1 + u * .9)), stand(0, 4.6)]));
      const fl = [...Array(14)].map((_, i) => { const s = i % 2 ? 1 : -1, k = i >> 1; return put(flower(col[i % 6]), s * (5.4 + (k % 3) * 2.2), 1.6 + k * 1.25, { s: .01, sr: .5 }); }); await Promise.all(fl.map(async (r, i) => { await m.nap(300 + i * 110); G.sfx('pop'); await m.tween(420, u => r.g.scale.setScalar(Math.max(.01, u * 1.25))); }));
      await up2; await t7; P.yaw = 0; bf.y1 = 9.6; dance.push(bf); for (let i = 0; i < 4; i++) { const r = put(butterfly, [-7.5, 7.5, -4.6, 4.8][i], [4, 4.6, .6, 1][i], { s: .38, shadow: false }, M, 4); r.y1 = 3.6 + (i % 2); dance.push(r); }
      m.carry({ build: crown }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(F).map(x => x.t), ...NUM.slice(1).map(EN), ask3(3), ask3(4)] });
})();


// Nhiệm vụ Bean: Người giao bánh quy. Gia đình chuột ở trong hũ bánh rỗng: hai bánh cho bố mẹ, ba bánh mang ra chợ cho ba em, năm bánh cho cả nhà… mà em út ăn hết, tròn như quả bóng!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', PINK = '#ff9fb2', CHIP = '#54301f', DOUGH = '#e2a04f', EDGE = '#b97431', RED = '#f0525f';
  const ONE = ['', 'One!', 'Two!', 'Three!', 'Four!', 'Five!', 'Six!', 'Seven!', 'Eight!'].map(EN), HAVE = ['', 'One cookie.', 'Two cookies.', 'Three cookies.', 'Four cookies.', 'Five cookies.', 'Six cookies.', 'Seven cookies.', 'Eight cookies.'].map(EN);

  // ---------- vẽ nghiêng quanh trục ngang
  const lean = (p, x, y, z, rx, s, f) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, 0, 0)), new T.Vector3(s, s, s))); f(p); p.M = old; };
  // bánh quy sô cô la bán kính 1, vẽ quanh TÂM, mặt quay về nam
  const CHIPS = [[-.05, .02, .17], [.5, .3, .15], [-.52, .32, .16], [.42, -.42, .16], [-.38, -.5, .14], [.02, .62, .13], [.68, -.08, .1], [-.7, -.12, .11]];
  const cookie = (p, face) => {
    for (let i = 0; i < 11; i++) { const a = i * PI / 5.5; p.ball(cos(a) * .85, sin(a) * .85, 0, .22, EDGE, { seg: 6, sz: .8 }); }
    p.cyl(0, 0, -.17, .95, .3, EDGE, { seg: 20, rx: PI / 2 }); p.ball(0, 0, .1, .93, face ? '#f0b866' : DOUGH, { seg: 18, sz: .24, flat: 1 });
    const z = (x, y) => .1 + .22 * Math.sqrt(Math.max(0, 1 - (x * x + y * y) / .87));
    for (const [x, y, r] of face ? [[-.68, .3, .1], [.7, .22, .1], [-.1, .72, .11], [.42, .62, .09], [-.5, -.6, .1], [.52, -.56, .1], [0, -.74, .08]] : CHIPS) p.ball(x, y, z(x, y), r, CHIP, { seg: 7, sz: .55 });
    if (!face) return;
    for (const s of [-1, 1]) { p.ball(s * .3, .16, .34, .12, INK, { seg: 9, sy: 1.25, sz: .5 }); p.ball(s * .3 + .035, .22, .4, .04, '#ffffff', { seg: 5 }); p.ball(s * .52, -.08, .3, .11, '#ff8f7d', { seg: 7, sz: .4 }); }
    for (let i = -3; i < 4; i++) p.ball(i * .075, -.17 + i * i * .015, .34, .05, '#a8434f', { seg: 5 });
  };
  const pickup = p => p.part(0, .2, 0, q => lean(q, 0, 1, 0, -.6, .98, cookie), (g, t) => { g.position.y = .2 + Math.abs(sin(t * 2.3 + g.id)) * .22; });
  const tray = (n, c) => p => lean(p, 0, 1.75, -2.4, -.42, 1, q => {
    q.cyl(0, 0, -.35, 1.95, .16, '#ffffff', { seg: 28, rx: PI / 2 }); q.cyl(0, 0, -.25, 1.78, .1, c, { seg: 28, rx: PI / 2 });
    for (const [x, y] of n === 1 ? [[0, 0]] : [[0, .83], [-.86, -.55], [.86, -.55]]) q.at(x, y, .05, 0, cookie, .8);
  });
  const onHead = p => { p.cyl(0, 0, 0, 1.25, .12, '#ffffff', { seg: 22 }); p.cyl(0, .1, 0, 1.12, .06, '#7ec8ff', { seg: 22 }); for (let i = 0; i < 3; i++) { const a = PI / 2 + i * PI * 2 / 3; lean(p, cos(a) * .58, .3, sin(a) * .58, -PI / 2, .55, cookie); } };

  // ---------- chuột: mặt quay về nam, cao khoảng 2; st.fat làm bụng phình, st.eat là đang nhai
  const FUR = '#a9a6bd', mface = (q, y, z, k = 1) => { for (const s of [-1, 1]) { q.ball(s * .2 * k, y, z, .1 * k, INK, { seg: 8 }); q.ball(s * .2 * k + .03 * k, y + .045 * k, z + .08 * k, .036 * k, '#ffffff', { seg: 5 }); q.ball(s * .36 * k, y - .17 * k, z - .06 * k, .1 * k, PINK, { seg: 6, sz: .5 }); } q.ball(0, y - .13 * k, z + .1 * k, .1 * k, '#ff6f97', { seg: 7 }); q.box(0, y - .32 * k, z + .02 * k, .09 * k, .13 * k, .05 * k, '#ffffff'); };
  const ears = (q, y, dx, r) => { for (const s of [-1, 1]) { q.ball(s * dx, y, -.05, r, FUR, { seg: 12, sz: .3 }); q.ball(s * dx, y, .04, r * .7, '#ffb9c9', { seg: 10, sz: .3 }); } };
  const mouse = (c, st, kind) => p => {
    for (const s of [-1, 1]) p.ball(s * .24, .12, .18, .19, PINK, { seg: 7, sy: .6, sz: 1.5 });
    for (let i = 0; i < 8; i++) p.ball(.3 + i * .12, .25 + sin(i * .8) * .16 + i * .07, -.42, .07, PINK, { seg: 5 });
    p.part(0, .62, 0, q => {
      q.ball(0, 0, 0, .5, c, { seg: 14, sy: 1.05 }); q.ball(0, -.02, .19, .36, kind === 'mum' ? '#fffaf0' : '#ffffff', { seg: 10 });
      if (kind === 'mum') q.cyl(0, -.42, 0, .66, .34, c, { seg: 14, r2: .46 });
    }, g => { const f = 1 + (st.fat || 0); g.scale.set(f, 1 + (st.fat || 0) * .5, f); });
    for (const s of [-1, 1]) p.ball(s * .52, .8, .16, .14, FUR, { seg: 7, sy: 1.4, rz: s * .7 });
    p.part(0, 1.4, .05, q => {
      q.ball(0, .05, 0, .54, FUR, { seg: 16, sy: .93 }); q.ball(0, -.12, .34, .26, '#e6e3ee', { seg: 9, sy: .8 }); ears(q, .52, .52, .38); mface(q, .14, .47);
      if (kind === 'dad') { q.cyl(0, .45, 0, .52, .08, '#5a4630', { seg: 16 }); q.cyl(0, .5, 0, .34, .4, '#5a4630', { seg: 14 }); q.cyl(0, .53, 0, .36, .1, RED, { seg: 14 }); for (const s of [-1, 1]) q.cone(s * .02, -.5, .42, .15, .3, RED, { seg: 6, rz: s * PI / 2 }); }
      if (kind === 'mum') { for (let i = 0; i < 5; i++) q.ball(.3 + cos(i * 1.257) * .14, .56 + sin(i * 1.257) * .14, .28, .1, '#ffffff', { seg: 6 }); q.ball(.3, .56, .36, .09, '#ffc400', { seg: 6 }); }
      if (kind === 'baby') { for (const s of [-1, 1]) q.cone(0, .62, .1, .2, .42, '#ffd23f', { seg: 7, rz: s * PI / 2 }); q.ball(0, .62, .1, .12, '#ff9f1c', { seg: 7 }); q.cyl(0, -.5, .08, .36, .12, '#ffffff', { seg: 12 }); }
    }, (g, t) => { g.rotation.x = st.eat ? sin(t * 24) * .14 : sin(t * 1.9) * .04; g.rotation.z = sin(t * 1.4) * .06; });
  };
  // em út no căng: quả bóng lông bán kính 1.7, vẽ quanh tâm
  const roundMouse = p => {
    p.ball(0, 0, 0, 1.7, FUR, { seg: 24 }); p.ball(0, -.35, .42, 1.36, '#f1eef8', { seg: 18 });
    for (const s of [-1, 1]) { p.ball(s * .95, 1.55, 0, .5, FUR, { seg: 12, sz: .3 }); p.ball(s * .95, 1.55, .1, .35, '#ffb9c9', { seg: 10, sz: .3 }); p.ball(s * 1.72, -.1, .3, .24, FUR, { seg: 7, sy: .8 }); p.ball(s * .62, -1.45, .8, .3, PINK, { seg: 8, sy: .6, sz: 1.2 }); p.cone(0, 1.72, .1, .28, .6, '#ffd23f', { seg: 7, rz: s * PI / 2 }); p.ball(s * .5, .55, 1.58, .16, INK, { seg: 9 }); p.ball(s * .5 + .05, .62, 1.71, .055, '#ffffff', { seg: 5 }); p.ball(s * .92, .2, 1.45, .24, PINK, { seg: 8, sz: .4 }); }
    p.ball(0, 1.72, .1, .17, '#ff9f1c', { seg: 7 }); p.ball(0, .3, 1.76, .15, '#ff6f97', { seg: 8 }); for (let i = -3; i < 4; i++) p.ball(i * .1, -.04 + i * i * .014, 1.76, .05, '#a8434f', { seg: 5 }); p.ball(-.42, -.2, 1.72, .08, CHIP, { seg: 5 }); p.ball(.5, -.12, 1.68, .07, DOUGH, { seg: 5 });
  };

  // ---------- hũ bánh quy là nhà chuột; nắp để riêng để nảy lên
  const jar = p => {
    p.cyl(0, 0, 0, 1.75, .5, '#8fd3ee', { seg: 26, r2: 2.15 }); p.cyl(0, .5, 0, 2.15, 2.5, '#a9e2f7', { seg: 26 }); p.cyl(0, 3, 0, 2.15, .4, '#8fd3ee', { seg: 26, r2: 1.75 }); p.cyl(0, 3.3, 0, 1.8, .3, '#ffffff', { seg: 26 }); p.cyl(0, 3.56, 0, 1.55, .06, '#3f5f75', { seg: 22, flat: 1 });
    p.cyl(0, .62, 0, 2.19, .16, '#ffffff', { seg: 26 }); p.cyl(0, 2.72, 0, 2.19, .16, '#ffffff', { seg: 26 });
    p.box(0, .1, 2.02, 1.3, 1, .3, '#ffffff'); p.cyl(0, 1.1, 2.02, .65, .3, '#ffffff', { seg: 18, rx: PI / 2 }); p.box(0, .1, 2.12, 1, 1, .28, RED); p.cyl(0, 1.1, 2.12, .5, .28, RED, { seg: 18, rx: PI / 2 }); p.ball(.3, .85, 2.45, .08, '#ffd23f', { seg: 6 });
    p.at(0, 2.22, 2.12, 0, q => { for (const s of [-1, 1]) { q.cyl(s * .36, .3, 0, .27, .12, '#ffffff', { seg: 14, rx: PI / 2 }); q.cyl(s * .36, .3, .06, .16, .1, PINK, { seg: 12, rx: PI / 2 }); q.ball(s * .15, .03, .16, .055, INK, { seg: 6 }); } q.cyl(0, -.04, 0, .42, .14, '#ffffff', { seg: 18, rx: PI / 2 }); q.ball(0, -.1, .17, .08, '#ff6f97', { seg: 6 }); }); for (const s of [-1, 1]) { p.at(s * 1.3, 1.65, 1.68, s * .65, q => { q.cyl(0, 0, 0, .42, .12, '#ffffff', { seg: 16, rx: PI / 2 }); q.cyl(0, 0, .06, .32, .1, '#ffe27a', { seg: 16, rx: PI / 2 }); q.box(0, -.32, .15, .07, .64, .05, '#ffffff'); q.box(0, -.035, .15, .64, .07, .05, '#ffffff'); }); }
  };
  const lid = p => { p.cyl(0, 0, 0, 2.05, .3, RED, { seg: 26 }); p.ball(0, .28, 0, 1.75, RED, { seg: 22, sy: .36 }); p.ball(0, 1.12, 0, .4, '#ffd23f', { seg: 12 }); };
  const rug = p => { const a = '#bfe9d6', b = '#e3f7ec', w = 2.3; p.slab(0, 7.4, 21.3, 14.4, '#ffffff', .11); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) p.slab((i - 4) * w, 1.65 + j * w, w, w, (i + j) % 2 ? a : b, .12); };
  const basket = p => { p.cyl(0, 0, 0, 1.3, 1.7, '#c98a4b', { seg: 16, r2: 1 }); for (const y of [.1, .6, 1.1]) p.cyl(0, y, 0, 1.34 - y * .17, .2, '#a86f38', { seg: 16, r2: 1.31 - y * .17 }); p.ring(0, 1.7, 0, .5, .1, '#a86f38', { seg: 12 }); };
  const crumb = p => { p.ball(0, 0, 0, .16, DOUGH, { seg: 5 }); };
  const ICON = '<svg viewBox="0 0 100 100" style="width:42px;height:42px"><circle cx="50" cy="50" r="44" fill="#e2a04f" stroke="#2b2140" stroke-width="6"/><g fill="#54301f"><circle cx="35" cy="35" r="8"/><circle cx="64" cy="32" r="7"/><circle cx="50" cy="56" r="8"/><circle cx="30" cy="66" r="6"/><circle cx="70" cy="68" r="8"/></g></svg>';

  const T = {
    two: EN('Two cookies, please!'), kids: 'Còn ba em chuột đang chơi ngoài chợ.', three: EN('Find three cookies!'), car: 'Con lên xe đi giao bánh nào!',
    hide: 'Chít chít! Ba em chuột trốn trong giỏ!', each: EN('One, two, three!'), home: 'Ba em chuột chạy theo con về nhà kìa!', all: EN('One, two, three, four, five!'), five: EN('Five cookies, please!'),
    ate: 'Ơ kìa! Em út ăn hết cả năm cái!', ball: 'Em tròn như quả bóng! Con đẩy em nhé.', burp: 'Ợ! Em xin lỗi cả nhà ạ!', gift: 'Bánh khổng lồ đây! Có phần con nữa nhé.',
  };

  C.mission({ id: 'bdem', kid: 'bean', area: 'so', skill: 'so.be_dem', title: 'Người giao bánh quy', icon: '🍪', giver: 'nbakery', levels: 1, total: 3,
    story: h => [`Rột rột! ${h} ơi, nhà Chuột đói bụng quá!`, 'Con làm người giao bánh quy nhé?'], end: 'Cả nhà Chuột no rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, B = C.blocks.bakery, K = C.blocks.market, at = (x, z, b = B) => ({ x: b.x + x, z: b.z + z }), quick = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o = {}, b) => { const q = at(x, z, b); return m.prop(f, q.x, o.y || 0, q.z, o); };
      const spot = a => { C.pal.spot = a; }; m.clean(() => spot(null));
      const stand = async (x, z, b) => { const q = at(x, z, b); if (quick()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); spot(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, o = {}, b) => m.shot({ ...at(x, z, b), y: 2.2, yaw: 0, dist, pitch: .34, ...o });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, squeak = () => note(1300, .12, 'sine', .12, 1900), rumble = () => note(95, .5, 'sawtooth', .12, 60);
      const go = async f => { f = f.catch(() => {}); await f; };

      // cả nhà chuột: đứng thì nhún nhẹ, vui thì nhảy; ba em biết chạy theo bé
      const all = [], line = [], trail = []; let last = C.now;
      const tick = now => {
        const dt = Math.min(.1, now - last); last = now; if (!trail[0] || Math.hypot(P.x - trail[0].x, P.z - trail[0].z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 90) trail.pop(); }
        all.forEach((r, i) => { if (r.busy || line.includes(r)) return; r.g.position.y = .14 + (r.happy ? Math.abs(sin(now * 5 + i)) * .6 : Math.abs(sin(now * 2 + i)) * .06); });
        line.forEach((r, i) => { let left = 2.6 + i * 1.8, a = trail[0]; for (let j = 1; j < trail.length && left > 0; j++) { left -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (left > 0) return; const g = r.g.position, dx = a.x - g.x, dz = a.z - g.z, d = Math.hypot(dx, dz), run = d > .3; if (d > 25) { g.x = a.x; g.z = a.z; } else if (run) { const s = Math.min(d, Math.max(4, d * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (run ? Math.abs(sin(now * 11 + i)) * .5 : 0); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const born = (c, kind, x, z, s, b, y = 0) => { const st = {}, r = put(mouse(c, st, kind), x, z, { s, y, sr: s * .7 }, b); r.st = st; r.s = s; all.push(r); return r; };
      const hop = async (r, x, z, ms = 700, arc = 2, b) => { const q = at(x, z, b); r.busy = true; await r.move(q.x, 0, q.z, ms, arc); r.busy = false; G.sfx('pop'); };
      const crumbs = (x, y, z, n = 6, far = 1.6) => { for (let i = 0; i < n; i++) { const c = m.prop(crumb, x, y, z, { shadow: false }), a = i * 2.4; c.move(x + cos(a) * far, 0, z + sin(a) * far, 550, 1.2).then(() => c.remove()).catch(() => {}); } };
      // một bánh bay từ bé tới miệng chuột rồi bị gặm dần
      const feed = async (r, from, o = {}) => {
        const c = m.prop(p => cookie(p), from.x, from.y || 2.6, from.z, { s: .62, shadow: false }), gx = r.g.position.x, gz = r.g.position.z + .85 * r.s, y = 1.05 * r.s; await c.move(gx, y, gz, o.ms || 700, 2); r.st.eat = 1;
        for (let i = 0; i < (o.bites || 3); i++) { G.sfx('pop'); crumbs(gx, y, gz, 3, 1); c.g.scale.setScalar(.62 * (1 - (i + 1) / ((o.bites || 3) + .6))); await m.nap(o.bite || 260); } c.remove(); r.st.eat = 0;
      };

      // mở: hũ bánh rỗng kêu rột rột, nắp nảy, bố mẹ chuột nhảy ra
      put(rug, 0, 0, { shadow: false }).g.traverse(o => { if (!o.isMesh) return; o.material = o.material.clone(); o.material.depthWrite = false; o.renderOrder = 1; });     // thảm che bánh quy lát sân cho khỏi lẫn, không che bóng dưới chân
      put(jar, 0, -1.6, { sr: 2.3 }); const top = put(lid, 0, -1.6, { y: 3.55, shadow: false }), LY = top.y0; lock(); cam(0, 1.2, 17); spot(at(4.6, 9)); await stand(1.2, 9); P.yaw = PI;
      rumble(); await m.tween(900, u => { top.g.position.y = LY + Math.abs(sin(u * PI * 3)) * .55; top.g.rotation.z = sin(u * PI * 6) * .1; }); rumble();
      const dad = born('#4f8fe8', 'dad', 0, -1.6, 1.35, B, 2.4), mum = born('#ff7fb0', 'mum', 0, -1.6, 1.3, B, 2.4); dad.busy = mum.busy = true;
      await Promise.all([m.tween(900, u => { top.g.position.y = LY + sin(u * PI) * 3.4; top.g.rotation.z = u * PI * 2; }), hop(dad, -3.7, 1, 900, 3.4), m.nap(200).then(() => hop(mum, 3.7, 1, 900, 3.4))]); top.g.rotation.z = 0; top.g.position.y = LY; squeak();

      // 1. hai bánh cho bố mẹ
      const count = (n, ask, spread) => m.count({ key: 'cookies-' + n, label: `Get ${n} cookies`, n, spread, at: 'bakery', item: { icon: ICON, build: pickup }, ask, explain: g => m.say(HAVE[g]), tick: g => { m.say(ONE[g]).catch(() => {}); }, after: null });
      await count(2, T.two, 4);
      lock(); cam(0, 2, 15); spot(at(4.6, 8.4)); await stand(0, 7.2); P.yaw = PI; await Promise.all([feed(dad, { x: P.x - .6, z: P.z }), feed(mum, { x: P.x + .6, z: P.z })]); dad.happy = mum.happy = true; squeak();

      // 2. chọn khay ba bánh, chở ra chợ
      await m.say(T.kids); dad.happy = mum.happy = false; await Promise.all([hop(dad, -7.4, .6, 600, 1.6), hop(mum, 7.4, .6, 600, 1.6)]);     // đứng dạt sang hai bên cho khỏi che khay bánh
      const [c1, c2] = G.shuffle(['#7ec8ff', '#ff9fc4']);
      await m.choose({ key: 'three', label: 'Find three cookies', at: 'bakery', gap: 7.6, shot: { y: 2, dist: 17, pitch: .42 }, options: [{ ok: true, n: 3, y: 3.6, build: tray(3, c1) }, { ok: false, n: 1, y: 3.6, build: tray(1, c2) }], ask: T.three, explain: o => HAVE[o.n] });
      m.carry({ build: onHead }); G.sfx('star');
      const hid = [-4, 0, 4].map((x, i) => { const r = put(basket, x, 3.4, { sr: 1.2 }, K); r.wob = now => { r.g.rotation.z = Math.max(0, sin(now * 2.2 + i * 2)) * sin(now * 26) * .09; }; C.W.ticks.add(r.wob); m.clean(() => C.W.ticks.delete(r.wob)); return r; });
      await m.ride('buggy', { say: T.car }); await m.go('market', { icon: '🐭' }); const jeep = P.car; lock(); m.unride();
      if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (K.x + 9.8 - a) * u; jeep.z = b + (K.z + 14 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); }
      cam(0, 4, 15, {}, K); spot(at(6.6, 8.4, K)); await stand(-6.8, 7.4, K); P.yaw = 2.1; await m.nap(500);
      // ba cái giỏ úp bật tung: ba em chuột ở trong
      const kid = [['#ff8a3d'], ['#ffd23f', 'baby'], ['#5cc26a']].map(([c, k], i) => { const r = born(c, k, (i - 1) * 4, 3.4, i === 1 ? .95 : 1.15, K); return r; });
      const talk = m.say(T.hide); talk.catch(() => {}); await Promise.all(hid.map(async (r, i) => { await m.nap(i * 260); C.W.ticks.delete(r.wob); squeak(); kid[i].busy = true; const g = kid[i].g; go(m.tween(600, u => { g.position.y = .14 + sin(u * PI) * 1.7; }).then(() => { kid[i].busy = false; })); await Promise.all([r.move(r.x + (i - 1) * 2.5, 0, r.z - 3.4, 800, 5), m.tween(800, u => { r.g.rotation.x = -u * PI; r.g.rotation.z = 0; })]); r.remove(); })); await talk;
      m.carry(null); const say3 = m.say(T.each); say3.catch(() => {}); await Promise.all(kid.map(async (r, i) => { await m.nap(i * 550); await feed(r, { x: P.x + (i - 1) * .6, z: P.z }); r.happy = true; })); await say3;

      // ba em chạy theo bé về nhà
      kid.forEach(r => { r.happy = false; }); trail.length = 0; line.push(...kid); free(); await m.go('bakery', { say: T.home, icon: '🏠' });
      line.length = 0; lock(); cam(0, 2.4, 18, { pitch: .36 }); spot(at(6.4, 9.6)); const row = [dad, kid[0], kid[1], kid[2], mum], RX = [-6.4, -3.3, 0, 3.3, 6.4];
      await Promise.all([stand(0, 9.8), ...row.map((r, i) => { const p = r.g.position; r.x = p.x; r.z = p.z; r.y0 = .14; r.g.rotation.y = 0; return hop(r, RX[i], i % 4 ? .9 : .4, 700, 1.6); })]); P.yaw = PI;
      const say5 = m.say(T.all); say5.catch(() => {}); for (const r of row) { r.busy = true; await m.tween(430, u => { r.g.position.y = .14 + sin(u * PI) * 1.5; }); r.busy = false; } await say5;

      // 3. năm bánh cho cả nhà
      await count(5, T.five, 7);
      const baby = kid[1]; lock(); cam(0, 2.6, 16); spot(at(7.2, 8)); await stand(-4.6, 7.6); P.yaw = PI * .8;
      const plate = put(p => { p.cyl(0, 0, 0, 3.6, .14, '#ffffff', { seg: 28 }); p.cyl(0, .1, 0, 3.4, .08, '#7ec8ff', { seg: 28 }); }, 0, 4.6, { shadow: false }), five = [-2.4, -1.2, 0, 1.2, 2.4].map(x => { const c = m.prop(p => lean(p, 0, 0, 0, -.7, .68, cookie), P.x, 2.6, P.z, { shadow: false }); c.tx = B.x + x; return c; });
      plate.g.scale.z = .42; await Promise.all(five.map(async (c, i) => { await m.nap(i * 160); await c.move(c.tx, .55, B.z + 4.6, 600, 2); G.sfx('pop'); })); await m.nap(250);
      // em út hút vèo cả năm cái, bụng phình dần
      const bp = baby.g.position; for (const [i, c] of five.entries()) { baby.st.eat = 1; await c.move(bp.x, 1.05, bp.z + .9, 230, .6); c.remove(); G.sfx('pop'); crumbs(bp.x, 1, bp.z + 1, 3, 1.2); baby.st.fat = (i + 1) * .16; await m.nap(90); } baby.st.eat = 0; plate.remove();
      row.forEach(r => { if (r !== baby) { r.busy = true; go(m.tween(500, u => { r.g.position.y = .14 + sin(u * PI) * 1; }).then(() => { r.busy = false; })); } });
      const R = 1.7, say6 = m.say(T.ate); say6.catch(() => {}); await m.nap(350); G.sfx('star'); baby.g.visible = false; baby.busy = true; const big = m.prop(roundMouse, B.x, R - .1, B.z + 3.6, { s: .4, sr: 1.7 });
      await m.tween(700, u => { big.g.scale.setScalar(.4 + .6 * u + sin(u * PI) * .22); }); await say6; await m.say(T.ball);

      // bé chạy tới đẩy: em lăn qua lăn lại, ai cũng phải nhảy lên né
      free(); m.shot({ ...at(0, 5), y: 2, yaw: 0, dist: 19, pitch: .5 }); await m.go({ x: B.x, z: B.z + 3.6 }, { r: 3.1, icon: '👋' }); lock(); cam(0, 3, 18, { pitch: .4 }); spot(at(3.4, 10)); await stand(0, 8.4); P.yaw = PI; note(200, .3, 'triangle', .25, 420);
      let was = 0; const hits = row.filter(r => r !== baby), roll = async (from, to, ms) => m.tween(ms, u => { const x = from + (to - from) * u; big.g.position.x = B.x + x; big.g.position.y = big.y0 + Math.abs(sin(u * PI * 3)) * .5; big.g.rotation.z = -x / R; hits.forEach(r => { const d = Math.abs(r.g.position.x - B.x - x); if (d < 1.9 && !r.up) { r.up = r.busy = true; squeak(); go(m.tween(520, v => { r.g.position.y = .14 + sin(v * PI) * 2.3; }).then(() => { r.busy = r.up = false; })); } }); was = x; });
      await roll(0, 7.4, 850); G.sfx('pop'); await roll(was, -7.4, 1400); G.sfx('pop'); await roll(was, 0, 900); big.g.rotation.z = 0;
      await m.tween(700, u => { big.g.scale.setScalar(1 + sin(u * PI * 5) * .07); }); note(150, .75, 'sawtooth', .22, 55); crumbs(B.x, 2, B.z + 5, 14, 5);
      const say7 = m.say(T.burp); say7.catch(() => {}); await m.tween(600, u => { big.g.scale.setScalar(1 - u * .55); big.g.position.y = big.y0 + sin(u * PI) * 1.8 - u * .9; }); big.remove(); baby.st.fat = .12; baby.g.visible = true; await hop(baby, 0, 3.4, 300, .6); squeak(); await say7;

      // kết: bánh quy khổng lồ lăn tới, em út leo lên nóc, hũ đầy bánh, bé cũng có bánh
      const S = 2.3, gx = B.x, gz = B.z + 1.9, d0 = 2 * PI * S, huge = m.prop(p => cookie(p, true), gx - d0, S - .12, gz, { s: S, shadow: false }), dark = m.prop(p => p.at(0, 0, 0, 0, q => q.raw(new q.T.CircleGeometry(1, 26).rotateX(-PI / 2), 0, .14, 0, 2.1, 1, 1, '#93c9b1', { flat: 1 })), gx - d0, 0, gz, { shadow: false }); baby.busy = true; cam(0, 2, 19, { y: 3, pitch: .3 }); spot(at(5.6, 7)); go(baby.move(gx, 0, B.z + 4.6, 400, .8)); const walk = stand(-7.2, 7.4); walk.catch(() => {}); hits.forEach(r => { r.busy = true; });
      await Promise.all([m.tween(1700, u => { huge.g.position.x = dark.g.position.x = gx - d0 * (1 - u); huge.g.rotation.z = 2 * PI * (1 - u); hits.forEach(r => { const d = Math.abs(r.g.position.x - huge.g.position.x); r.g.position.y = .14 + Math.max(0, 1 - d / 3.4) * 2.6; }); })]); huge.g.rotation.z = 0; hits.forEach(r => { r.busy = false; r.happy = true; });
      top.remove(); const pile = put(p => { for (const [x, y, z, a] of [[-.95, 0, .5, .2], [.95, 0, .5, -.2], [0, .1, .9, 0], [-.5, .85, .2, .1], [.55, .85, .2, -.15], [0, 1.6, 0, 0]]) p.at(x, y, z, a, cookie, .78); }, 0, -1.6, { y: 9, shadow: false }); await Promise.all([pile.move(B.x, 4.1, B.z - 1.6, 600), baby.move(gx, S * 2 - .1, gz, 800, 2.2)]); G.sfx('win'); await walk; P.yaw = 0;
      m.carry({ build: p => p.part(0, .75, 0, q => q.at(0, 0, 0, 0, w => cookie(w, true), .85), (g, t) => { g.rotation.y = sin(t * 2) * .25; }) }); G.burst(innerWidth / 2, innerHeight * .35); await m.say(T.gift);
    },
    lines: () => [...Object.values(T), ...ONE.slice(1), ...HAVE.slice(1)] });
})();


// Nhiệm vụ Bean: Người ủ trứng nhí. Ba quả trứng khủng long lạnh run: đội mũ len cho ấm, trứng nở, em bé theo sau con; quả thứ ba phải tới bếp lửa… và cổ em bé dài ra mãi, dài ra mãi!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WHITE = '#ffffff', pick = a => a[Math.floor(Math.random() * a.length)];
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r * 1.35, WHITE, { seg: 10 }); p.ball(s * dx, y, z + r * .75, r, INK, { seg: 8, sy: 1.15 }); p.ball(s * dx + r * .3, y + r * .45, z + r * 1.6, r * .36, WHITE, { seg: 5 }); p.ball(s * dx * 1.6, y - r * 2.1, z - r * .4, r * 1.05, '#ff9fb2', { seg: 6, sz: .5 }); } };

  // ---------- mũ len: gốc ở vành mũ
  const HAT = ['#f0382e', '#ffc61a', '#2f7df0'];
  const hat = (p, c) => {
    p.raw(new p.T.SphereGeometry(.6, 16, 8, 0, PI * 2, 0, PI / 2), 0, .1, 0, 1, 1.15, 1, c); p.ring(0, .12, 0, .57, .15, WHITE, { rx: PI / 2, seg: 18 }); p.ball(0, .92, 0, .25, WHITE, { seg: 10 });
    for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(sin(a) * .57, .42, cos(a) * .57, .075, WHITE, { seg: 6 }); }
  };
  const HATS = '<svg viewBox="0 0 100 90" style="width:44px;height:40px"><circle cx="50" cy="14" r="12" fill="#fff" stroke="#2b2140" stroke-width="4"/><path d="M16 66Q16 22 50 22T84 66Z" fill="#f0382e" stroke="#2b2140" stroke-width="4"/><rect x="8" y="62" width="84" height="20" rx="10" fill="#fff" stroke="#2b2140" stroke-width="4"/></svg>';

  // ---------- quả trứng to có mặt: lạnh thì xanh ngắt, đọng tuyết; ấm thì kem, có đốm
  const EY = 1.15, egg = (p, c, cold, noFace) => {
    p.ball(0, EY, 0, .86, cold ? '#a9d3f5' : '#fff0cf', { seg: 20, sy: 1.32, top: cold ? '#d9efff' : '#fffaf0' });
    for (const [a, y, r] of [[1.1, 1.5, .2], [-1.15, 1.2, .24], [2.3, 1.1, .26], [-2.4, 1.6, .2], [.75, .6, .18], [-.7, .5, .2], [3.1, .7, .2]]) { const k = Math.sqrt(1 - ((y - EY) / 1.135) ** 2) * .82; p.ball(sin(a) * k, y, cos(a) * k, r, cold ? '#7fb4e6' : c, { seg: 8, sz: .5, ry: a }); }
    if (!noFace) { eyes(p, 1.3, .8, .28, .1); if (cold) for (let i = 0; i < 5; i++) p.box(-.2 + i * .1, .98 + (i % 2) * .05, .85, .1, .06, .05, INK); else p.raw(new p.T.TorusGeometry(.13, .035, 5, 10, PI), 0, 1.06, .85, 1, 1, 1, INK, { rz: PI, flat: 1 }); }
    if (cold) for (const [x, z, r] of [[0, 0, .42], [.3, .15, .26], [-.32, .1, .28], [0, .34, .25]]) p.ball(x, 2.22 - Math.hypot(x, z) * .35, z, r, WHITE, { seg: 8, sy: .5 });
  };
  const HY = 1.86;                                                       // vành mũ trên quả trứng
  const zig = (p, r, y, up) => { for (let i = 0; i < 11; i++) { const a = i * 2 * PI / 11; p.cone(sin(a) * r, y, cos(a) * r, .26, .3, '#fff0cf', { seg: 4, ry: a, rx: up ? 0 : PI }); } };
  const cup = p => { p.raw(new p.T.SphereGeometry(.86, 18, 8, 0, PI * 2, PI / 2, PI / 2), 0, 1, 0, 1, 1.1, 1, '#fff0cf'); p.cyl(0, .8, 0, .78, .1, '#e7cf9f', { seg: 16 }); zig(p, .78, .95, true); };
  const lid = p => { p.raw(new p.T.SphereGeometry(.86, 18, 8, 0, PI * 2, 0, PI / 2), 0, 0, 0, 1, 1.25, 1, '#fff0cf'); zig(p, .78, .04); };
  const nest = p => { p.cyl(0, .02, 0, 2.9, .2, '#f2cf74', { seg: 20 }); for (let i = 0; i < 40; i++) { const a = i * 2 * PI / 20, k = i > 19; p.box(cos(a) * (k ? 2.85 : 3.1), k ? .34 : .05, sin(a) * (k ? 1.5 : 1.7), 1.25, .34, .32, i % 3 ? '#e2b04a' : '#c98f35', { ry: -a + PI / 2 + (i % 2 ? .25 : -.2), rz: i % 2 ? .1 : -.1 }); } };

  // ---------- khủng long con: mặt quay về +z, cao khoảng 2 (chưa kể mũ)
  const tail = (p, c, pts) => pts.forEach(([y, z, r]) => p.ball(0, y, z, r, c, { seg: 9 }));
  const paws = (p, c, dx, zs, r, h) => { for (const s of [-1, 1]) for (const z of zs) { p.cyl(s * dx, 0, z, r, h, c, { seg: 10, r2: r * .9 }); for (const t of [-1, 0, 1]) p.ball(s * dx + t * r * .55, .09, z + r * .88, .085, '#fff6df', { seg: 6 }); } };
  const nod = (g, t) => { g.rotation.z = sin(t * 2.1) * .07; g.rotation.x = sin(t * 1.6) * .05; };
  const DINO = {
    trike(p, h) {                                                        // ba sừng, vành cổ xoè
      const c = '#a678f0', d = '#7d4fd0', f = '#ffb84d'; paws(p, c, .42, [-.42, .42], .24, .5); p.ball(0, .82, -.05, .7, c, { seg: 14, sy: .88, sz: 1.2 }); p.ball(0, .62, .25, .5, '#e5d4ff', { seg: 10 }); tail(p, c, [[.75, -.85, .36], [.68, -1.15, .25], [.7, -1.4, .15]]);
      for (const [x, y, z] of [[.5, 1.2, -.2], [-.5, 1.15, -.35], [.62, .8, -.4], [-.64, .85, 0]]) p.ball(x, y, z, .14, d, { seg: 7 });
      p.part(0, 1.25, .5, q => {
        q.ball(0, .42, -.12, .98, f, { seg: 18, sz: .2 }); q.ball(0, .42, -.03, .8, '#ff8a5c', { seg: 16, sz: .22 }); for (let i = 0; i < 9; i++) { const a = -.5 + i * (PI + 1) / 8; q.ball(cos(a) * .97, .42 + sin(a) * .97, -.12, .17, WHITE, { seg: 7 }); }
        q.ball(0, .2, .26, .58, c, { seg: 14 }); q.ball(0, 0, .66, .36, '#c7a6ff', { seg: 10, sy: .8 }); q.cone(0, .16, .88, .13, .4, WHITE, { seg: 8, rx: .7 }); for (const s of [-1, 1]) q.cone(s * .34, .62, .5, .13, .62, WHITE, { seg: 8, rx: .55, rz: -s * .22 });
        eyes(q, .34, .7, .27, .11); q.box(0, -.16, .98, .24, .05, .05, '#7a3b8d'); if (h) q.at(0, .82, .0, 0, r => hat(r, h), .82);
      }, nod);
    },
    rex(p, h) {                                                          // đầu to, tay tí hon
      const c = '#5fc94a', d = '#36993a', b = '#eaf8b4'; for (const s of [-1, 1]) { p.ball(s * .36, .45, -.02, .34, c, { seg: 10, sy: 1.2 }); p.ball(s * .36, .12, .16, .25, c, { seg: 9, sy: .5, sz: 1.5 }); for (const t of [-1, 0, 1]) p.ball(s * .36 + t * .13, .09, .5, .075, '#fff6df', { seg: 6 }); p.ball(s * .5, 1.02, .42, .13, c, { seg: 7, sz: 1.7 }); }
      p.ball(0, .85, 0, .62, c, { seg: 14, sy: 1.15 }); p.ball(0, .8, .2, .5, b, { seg: 12, sy: 1.15 }); tail(p, c, [[.65, -.6, .42], [.55, -.92, .3], [.55, -1.2, .2], [.65, -1.42, .12]]); for (const [y, z] of [[1.25, -.5], [.95, -.72], [.82, -.98]]) p.cone(0, y, z, .15, .34, '#ff9f43', { seg: 5, rx: -.9 });
      p.part(0, 1.5, .12, q => { q.ball(0, .3, 0, .66, c, { seg: 16 }); q.ball(0, .12, .5, .5, c, { seg: 14, sy: .72 }); q.ball(0, -.06, .48, .45, b, { seg: 12, sy: .6 }); for (const s of [-1, 1]) { q.ball(s * .14, .32, .92, .05, d, { seg: 5 }); q.cone(s * .22, .04, .87, .07, .17, WHITE, { seg: 5, rx: PI }); } q.box(0, .02, .95, .46, .045, .06, d); eyes(q, .5, .5, .3, .12); if (h) q.at(0, .74, -.06, 0, r => hat(r, h), .95); }, nod);
    },
    long(p, h, st = { n: 1 }) {                                          // cổ dài: st.n là độ dài cổ
      const c = '#2fbfa3', y = '#ffd23f', b = '#d9f6bd'; paws(p, c, .4, [-.45, .42], .23, .55); p.ball(0, .9, -.05, .68, c, { seg: 14, sy: .86, sz: 1.25 }); p.ball(0, .72, .1, .52, b, { seg: 10, sz: 1.3 }); tail(p, c, [[.85, -.88, .34], [.72, -1.2, .24], [.68, -1.48, .16], [.74, -1.7, .1]]);
      for (const s of [-1, 1]) for (const [u, z, r] of [[1.12, .15, .17], [.95, -.35, .2], [1.2, -.55, .12]]) p.ball(s * .58, u, z, r, y, { seg: 8, sx: .5 });
      p.part(0, 1, .55, q => { q.cyl(0, 0, 0, .36, 1, c, { seg: 14, r2: .27 }); q.cyl(0, 0, .1, .28, 1, b, { seg: 12, r2: .2 }); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) q.ball(s * (.3 - i * .02), .2 + i * .22, -.08, .07, y, { seg: 6 }); }, g => { g.scale.y = .9 * st.n; });
      p.part(0, 1.9, .55, q => { q.ball(0, .28, .02, .52, c, { seg: 14 }); q.ball(0, .12, .46, .4, c, { seg: 12, sy: .74 }); q.ball(0, 0, .44, .35, b, { seg: 10, sy: .6 }); for (const s of [-1, 1]) q.ball(s * .12, .26, .82, .045, '#1f7f6c', { seg: 5 }); q.box(0, .03, .83, .3, .045, .05, '#1f7f6c'); eyes(q, .4, .4, .26, .11); if (h) q.at(0, .62, -.04, 0, r => hat(r, h), .82); }, (g, t) => { nod(g, t); g.position.y = 1 + .9 * st.n; g.position.x = sin(t * 5) * .05 * (st.n - 1); });
    },
  };
  const KIDS = ['trike', 'rex', 'long'];

  // ---------- bạn đi lạc vào đám trốn tìm
  const DUCK = p => { for (const s of [-1, 1]) { p.ball(s * .28, .1, .2, .24, '#ff8a2b', { seg: 7, sy: .4, sz: 1.4 }); p.ball(s * .72, .85, -.1, .3, '#ffbf2e', { seg: 8, sy: .8, sz: 1.5 }); } p.ball(0, .8, -.05, .72, '#ffd84d', { seg: 14, sy: .85, sz: 1.15 }); p.ball(0, 1.75, .25, .55, '#ffd84d', { seg: 14 }); p.ball(0, 1.62, .82, .26, '#ff8a2b', { seg: 9, sy: .4, sz: 1.2 }); eyes(p, 1.9, .7, .22, .09); };
  const PIG = p => { const c = '#ff9fbd'; for (const s of [-1, 1]) { for (const z of [-.35, .4]) p.cyl(s * .36, 0, z, .19, .45, c, { seg: 8 }); p.cone(s * .4, 2.05, .3, .22, .4, '#ff7fa6', { seg: 4, rz: -s * .35 }); p.ball(s * .1, 1.5, 1.2, .055, '#a83a60', { seg: 5 }); } p.ball(0, .85, -.05, .68, c, { seg: 14, sz: 1.15 }); p.ball(0, 1.65, .3, .64, c, { seg: 14 }); p.cyl(0, 1.5, .85, .25, .34, '#ff7fa6', { seg: 10, rx: PI / 2 }); eyes(p, 1.85, .84, .28, .09); };
  const ODD = { duck: { t: EN('A duck.'), b: DUCK }, pig: { t: EN('A pig.'), b: PIG } };

  // ---------- bếp lửa và người tuyết
  const fire = p => {
    for (let i = 0; i < 11; i++) { const a = i * 2 * PI / 11; p.ball(cos(a) * 1.45, .2, sin(a) * 1.45, .36, i % 2 ? '#9aa3b5' : '#7d879c', { seg: 7, sy: .8 }); } for (let i = 0; i < 3; i++) p.cyl(cos(i * 2.09) * 1.05, .22, sin(i * 2.09) * 1.05, .2, 2.1, '#8a5a34', { seg: 8, rz: PI / 2 * .93, ry: -i * 2.09 });
    p.part(0, .3, 0, q => { for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; q.cone(cos(a) * .55, 0, sin(a) * .55, .42, 1.5 + (i % 3) * .4, '#ff6a1f', { seg: 7, flat: 1, top: '#ffb02e' }); } q.cone(0, .05, 0, .75, 3, '#ff7d1f', { seg: 9, flat: 1, top: '#ffd23f' }); q.cone(0, .1, .42, .42, 1.8, '#ffd23f', { seg: 8, flat: 1, top: '#fff6b8' }); }, (g, t) => { g.scale.set(1 + sin(t * 9) * .06, 1 + sin(t * 13) * .1, 1); g.rotation.y = sin(t * 3) * .3; });
  };
  const snow = p => {
    p.cyl(0, .02, 0, 1.9, .14, '#e6f4ff', { seg: 18 }); p.ball(0, .85, 0, 1, WHITE, { seg: 16, sy: .92 }); p.ball(0, 2.15, 0, .7, WHITE, { seg: 14 }); eyes(p, 2.3, .6, .24, .09); p.cone(0, 2.1, .65, .13, .6, '#ff8420', { seg: 7, rx: PI / 2 }); for (const y of [.75, 1.15]) p.ball(0, y, .95, .1, INK, { seg: 6 });
    p.cyl(0, 1.6, 0, .62, .22, '#3fa9f5', { seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .85, 1.1, 0, .07, 1.1, '#8a5a34', { seg: 5, rz: -s * 1 }); p.soft(s * 1.5, .1, .7, .75, .75, .75, '#9fdcff', { b: .12, ry: s * .4 }); } p.cyl(0, 2.7, 0, .7, .1, '#3b4668', { seg: 14 }); p.cyl(0, 2.75, 0, .45, .6, '#3b4668', { seg: 14 });
  };
  // ---------- giường vỏ trứng
  const BX = [-2.5, 0, 2.5], bed = (p, c) => { p.at(0, -.05, 0, 0, cup, 1.18); p.ball(0, 1.05, .05, .86, c, { seg: 14, sy: .3 }); p.ball(0, 1.22, -.5, .5, WHITE, { seg: 10, sy: .5, sz: .6 }); };
  const beds = n => p => p.at(0, 0, -2.6, 0, q => { for (let i = 0; i < n; i++) q.at(n > 1 ? (i - 1) * 2.35 : 0, 0, i === 1 && n > 1 ? .3 : 0, 0, r => bed(r, HAT[i]), 1.15); }, 1.2);
  const hood = p => { const c = '#5fc94a'; p.raw(new p.T.SphereGeometry(.86, 18, 8, 0, PI * 2, 0, PI / 2), 0, -.35, -.05, 1, 1.2, 1.05, c); p.ball(0, .28, .62, .5, c, { seg: 12, sy: .55 }); for (let i = 0; i < 5; i++) p.cone(-.4 + i * .2, .16, 1.02 - Math.abs(i - 2) * .07, .08, .2, WHITE, { seg: 4, rx: PI }); eyes(p, .72, .55, .34, .15); for (const [y, z] of [[.66, .05], [.5, -.42], [.12, -.76]]) p.cone(0, y, z, .2, .5, '#ff9f43', { seg: 5, rx: -.35 + z * 1.1 }); };

  const T = {
    cold: 'Brr! Trứng run cầm cập kìa con.', hats: EN('Get three hats!'), warm: EN('Three hats! Warm eggs!'),
    crack: EN('Crack! Crack!'), run: 'Hai em bé nở ra rồi, trốn đâu mất tiêu!', find: EN('Find two baby dinos!'), one: EN('One dino!'), two: EN('Two dinos!'),
    car: 'Còn một quả chưa nở. Con chở tới khu cắm trại nhé.', where: EN('Where is it warm?'), ice: EN('Brr! It is cold.'), fire: EN('The fire is warm!'), far: 'Lửa nóng lắm, mình đứng xa ra con nhé.',
    neck: 'Ôi! Cổ em dài ra mãi, dài ra mãi!', three: EN('One, two, three dinos!'), home: 'Ba em đi theo con đó. Mình về nhà nào!',
    beds: EN('Find three beds!'), bed1: EN('One bed.'), beds3: EN('Three beds!'), shh: 'Suỵt! Ba em ngủ rồi. Khò khò.', roar: 'Gừ à! Ba em giả vờ ngủ, hù cô Khỉ kìa!', gift: 'Tặng con mũ khủng long nè!',
  };
  const HATN = ['', 'One hat.', 'Two hats.', 'Three hats.', 'Four hats.', 'Five hats.', 'Six hats.'];

  C.mission({ id: 'bdino', kid: 'bean', area: 'en', skill: 'en.vitri', title: 'Người ủ trứng nhí', icon: '🥚', giver: 'nmuseum', levels: 1, total: 4,
    story: h => [`${h} ơi, ba quả trứng khủng long bị lạnh!`, 'Con ủ ấm cho trứng nở giúp cô nhé?'], end: 'Trứng nở đủ ba em rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, D = C.blocks.museum, K = C.blocks.camp, mk = C.who('nmuseum'), at = (x, z, b = D) => ({ x: b.x + x, z: b.z + z });
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, 0, q.z, o); }, bot = () => C.auto && C.auto !== 'walk', bum = a => { C.pal.spot = a; };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 1.8, pitch = .4) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), both = async (say, f) => { const a = m.say(say), b = f(); a.catch(() => {}); b.catch(() => {}); await a; await b; };
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, chirp = () => { note(620, .12, 'triangle', .12, 900); setTimeout(() => note(700, .16, 'triangle', .12, 520), 150); };

      // ---- em bé đi theo đúng đường con vừa đi; con nào vui thì nhún, trứng lạnh thì run
      const line = [], trail = [], dance = [], shake = []; let last = C.now;
      const tick = now => {
        const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || Math.hypot(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 160) trail.pop(); }
        line.forEach((r, i) => {
          let need = (P.car ? 4.6 : 2.9) + i * 2.3, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (need > 0) a = null;
          const g = r.g.position, dx = a ? a.x - g.x : 0, dz = a ? a.z - g.z : 0, d = Math.hypot(dx, dz), go = d > .3; if (d > 25) { g.x = a.x; g.z = a.z; } else if (go) { const s = Math.min(d, Math.max(4, d * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } else if (P.v < .5) r.g.rotation.y *= 1 - Math.min(1, dt * 4);
          g.y = .14 + (go ? Math.abs(sin(now * 10 + i)) * .45 : 0); r.g.rotation.z = go ? sin(now * 12 + i) * .1 : 0; });
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 4.2 + i * .9)) * .5; }); shake.forEach((r, i) => { r.g.rotation.z = sin(now * 34 + i * 2) * .06; });
      };
      C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); bum(null); if (mk) { mk.y = 0; if (mk.home) { mk.x = mk.home.x; mk.z = mk.home.z; mk.yaw = mk.home.yaw; } } });
      const settle = r => { for (const l of [line, dance, shake]) { const i = l.indexOf(r); if (i >= 0) l.splice(i, 1); } r.x = r.g.position.x; r.z = r.g.position.z; r.g.position.y = r.y0; r.g.rotation.z = 0; return r; };
      const set = (r, q, ry = 0) => { settle(r); r.y0 = .14; r.g.position.set(q.x, .14, q.z); r.x = q.x; r.z = q.z; r.g.rotation.y = ry; };
      const bits = (x, y, z, c, n = 9, k = 2.6) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, r = m.prop(p => p.cone(0, 0, 0, .26, .3, c, { seg: 3 }), x, y, z, { shadow: false }); r.move(x + cos(a) * k, -.6, z + sin(a) * k, 750, 2.2).then(() => r.remove()).catch(() => {}); } };
      const baby = (i, x, y, z, o, st) => m.prop(p => DINO[KIDS[i]](p, HAT[i], st), x, y, z, o);
      // trứng vỡ: nửa trên bật lên, nửa dưới ở lại
      const crack = r => { const { x, z } = settle(r), y = r.g.position.y - .14; r.remove(); G.sfx('pop'); note(900, .08, 'square', .1, 300); const b = m.prop(cup, x, y, z, { shadow: false }), a = m.prop(lid, x, y + 1.1, z, { shadow: false }); bits(x, y + 1, z, '#fff0cf'); a.move(x + 1.6, 5.5, z - 1.5, 500).then(() => a.move(x + 3, -1.5, z - 2.5, 450)).then(() => a.remove()).catch(() => {}); return b; };

      // 1. ba quả trứng lạnh run, đội mũ len cho ấm
      const NX = 1.5, NZ = .4, EX = [-1.75, 0, 1.75], ez = i => NZ + (i === 1 ? .35 : -.1), ne = put(nest, NX, NZ, { shadow: false }); const eggs = EX.map((x, i) => put(p => egg(p, HAT[i], true), NX + x, ez(i), { sr: .9 })); eggs.forEach(e => { e.g.position.y = .3; e.y0 = .3; shake.push(e); });
      lock(); bum(at(-6, 4)); cam(NX - .8, .8, 12); await stand(-3.6, 3.4); P.yaw = PI * .7; await m.say(T.cold);
      await m.count({ key: 'hats-3', label: 'Get three hats', n: 3, item: { icon: HATS, build: p => p.at(0, .1, 0, 0, q => hat(q, pick(HAT)), 1.35) }, ask: T.hats, explain: g => EN(HATN[g]) });
      lock(); bum(at(-6, 4)); cam(NX - .6, .8, 11.5); await stand(-3.4, 3.4); P.yaw = PI * .7;
      const wear = async () => { for (let i = 0; i < 3; i++) { const e = eggs[i], h = m.prop(p => hat(p, HAT[i]), P.x, 2.6, P.z, { shadow: false, s: 1.1 }); await h.move(e.x, .16 + HY, e.z, 480, 1.8); h.remove(); shake.splice(shake.indexOf(e), 1); e.remove(); eggs[i] = m.prop(p => { egg(p, HAT[i], false); p.at(0, HY, 0, 0, q => hat(q, HAT[i]), 1.1); }, e.x, .16, e.z, { sr: .9 }); eggs[i].y0 = .3; G.sfx('star'); dance.push(eggs[i]); } };
      await both(T.warm, wear);

      // 2. hai quả nở, hai em chạy đi trốn; con đi tìm
      eggs.forEach(settle); shake.push(eggs[0], eggs[1]); const cups = []; await m.nap(300);
      await both(T.crack, async () => { await m.nap(500); for (const i of [0, 1]) { const e = eggs[i]; cups.push(crack(e)); const b = baby(i, e.x, .5, e.z, { s: .95, shadow: false }); b.y0 = .64; dance.push(b); eggs[i] = b; chirp(); await m.nap(650); } });
      await both(T.run, async () => { await m.nap(900); await Promise.all([0, 1].map(async i => { const b = settle(eggs[i]), q = at(i ? 11 : -10, 3 + i * 2); b.g.rotation.y = i ? PI * .4 : -PI * .4; await b.move(q.x, 0, q.z, 1200, 3); b.remove(); })); });
      const w = pick(Object.keys(ODD)); let n = 0;
      await m.collect({ key: 'find-2-dinos', label: 'Find two baby dinos', items: [0, 1].map(i => ({ ok: true, i, build: p => DINO[KIDS[i]](p, HAT[i]) })).concat({ ok: false, k: w, build: ODD[w].b }), spots: G.shuffle([[-7.6, 4.4], [-1.4, 5.6], [7.4, 5]]).map(a => at(...a)), ask: T.find, explain: o => ODD[o.k].t,
        found: async o => { const b = baby(o.i, P.x, 0, P.z - .8, {}); b.i = o.i; line.push(b); chirp(); await m.say(n++ ? T.two : T.one); } });

      // 3. chở quả trứng thứ ba tới bếp lửa ở khu cắm trại
      { const e = settle(eggs[2]); e.remove(); m.carry({ build: p => p.at(0, -.1, 0, 0, q => { egg(q, HAT[2], false); q.at(0, HY, 0, 0, r => hat(r, HAT[2]), 1.1); }, .72) }); G.sfx('pop'); }
      free(); await m.ride('dinocar', { say: T.car }); await m.go('camp', { icon: '🔥' }); const car = P.car; lock(); m.unride(); if (car) { const a = car.x, b = car.z; await m.tween(600, u => { car.x = a + (K.x + 10 - a) * u; car.z = b + (K.z + 14.6 - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); }); }
      // bếp lửa thật của khu cắm trại cháy bùng lên; người tuyết đứng xa một bên
      const FX = .4, sd = pick([-1, 1]); put(fire, FX, -3.9, { shadow: false, s: 1.25 }, K); bum(at(-4.4, 11, K)); cam(0, 3, 21, K, 2, .44);
      // hai em đứng đợi ở bên kia người tuyết, mặt quay ra, để không che con lúc con mang trứng tới bếp
      const two = line.slice(); two.forEach((b, i) => { set(b, at(-sd * (5.4 + i * 2.9), 2.6 + i * 1.2, K), sd * .25); dance.push(b); }); await stand(0, 9.6, K); P.yaw = PI;
      await m.choose({ key: 'where-warm', label: 'Where is it warm?', options: [{ ok: true, at: at(FX, 2.4, K) }, { ok: false, at: at(sd * 8.2, 5.6, K), build: p => p.at(0, 0, -4, 0, snow, 1.15) }], ask: T.where, explain: T.ice, after: [T.fire, T.far] });
      lock(); const s = -1, ex = FX + s * 3.4; m.carry(null); const e3 = m.prop(p => { egg(p, HAT[2], false); p.at(0, HY, 0, 0, q => hat(q, HAT[2]), 1.1); }, P.x, 2, P.z, { s: 1, sr: .9 });
      bum(at(ex + s * 6.6, 4.6, K)); cam(ex + s * .5, 1.6, 13.5, K, 2); two.forEach(settle);
      await Promise.all([e3.move(K.x + ex, 0, K.z + 1.4, 700, 2), stand(ex + s * 4.8, 3.6, K), ...two.map((b, i) => { const q = at(ex + (i ? -s : s) * 2.5, i ? 2.4 : 2, K); b.y0 = .14; b.g.rotation.y = PI; return b.move(q.x, 0, q.z, 700, .8); })]); P.yaw = -s * PI * .6; two.forEach((b, i) => { b.g.rotation.y = (i ? s : -s) * .5; });
      shake.push(e3); await m.nap(1100); crack(e3); chirp(); const st = { n: .15 }, q3 = at(ex, 1.4, K), lo = baby(2, q3.x, .1, q3.z, {}, st); lo.y0 = .14; lo.i = 2;
      // cổ dài ra mãi, máy quay ngước theo, rồi "bùng" ngắn lại
      cam(ex + s * .5, 1.6, 19, K, 4, .2); await both(T.neck, async () => { for (const a of [1.3, 2.6, 4, 5.6]) { const b = st.n; note(260 + a * 90, .3, 'sine', .14, 420 + a * 130); await m.tween(420, u => { st.n = b + (a - b) * u + sin(u * PI) * .35; }); await m.nap(240); } await m.nap(500); });
      note(900, .4, 'sine', .14, 200); await m.tween(420, u => { st.n = 5.6 - 4.6 * u; }); G.sfx('pop'); st.n = 1; cam(ex + s * .5, 1.6, 13.5, K);
      const all = [two.find(b => b.i === 0), two.find(b => b.i === 1), lo]; await both(T.three, async () => { for (const b of all) { chirp(); await b.move(b.x, 0, b.z, 420, 1.6); G.sfx('star'); await m.nap(200); } });

      // 4. ba em nối đuôi con đi bộ về Nhà Khủng Long, tìm ba cái giường
      all.forEach(b => { b.y0 = .14; line.push(b); }); cups.forEach(c => c.remove()); ne.remove(); C.noCar = true; free(); await m.go('museum', { say: T.home, icon: '🦕' }); let bx = 0;
      lock(); await Promise.all(all.map((b, i) => { settle(b); b.y0 = .14; const q = at(...[[-9.6, 7.4], [-7.4, 8.8], [-9.4, 10.4]][i]); b.g.rotation.y = .5; return b.move(q.x, 0, q.z, 600, 1.2); })); dance.push(...all);
      await m.choose({ key: 'three-beds', label: 'Find three beds', at: 'museum', gap: 9.8, options: [{ ok: true, y: 2, build: beds(3) }, { ok: false, y: 2, build: beds(1) }], ask: T.beds, explain: T.bed1, after: async () => { bx = P.x - D.x < 0 ? -4.7 : 4.7; await m.say(T.beds3); } });
      lock(); const bz = 2.2, row = BX.map((x, i) => put(p => bed(p, HAT[i]), bx + x, bz)), t = bx < 0 ? 1 : -1; bum(at(bx + t * 8.4, 5)); cam(bx + t * 1, 2.6, 15); await stand(bx + t * 6.2, 5); P.yaw = -t * PI * .65;
      if (mk) { const q = at(bx - t * 5.6, 3); mk.x = q.x; mk.z = q.z; }
      const zz = []; await both(T.shh, async () => { for (let i = 0; i < 3; i++) { const b = settle(all[i]), r = row[i]; b.g.rotation.y = 0; await b.move(r.x, 1, r.z, 450, 2.2); b.y0 = 1.14; G.sfx('pop'); m.tween(300, u => { b.g.rotation.x = -.6 * u; }).catch(() => {}); zz.push(m.label('<span style="font-size:58px">💤</span>', { x: r.x + .9, y: 4.6, z: r.z })); } note(150, .7, 'sine', .14, 95); await m.nap(800); note(150, .7, 'sine', .14, 95); });
      // giả vờ ngủ: bật dậy gầm một tiếng, cô Khỉ nhảy dựng
      await m.nap(700); zz.forEach(l => l.remove()); note(170, .7, 'sawtooth', .16, 90); G.burst(innerWidth / 2, innerHeight * .45); if (mk) m.tween(1700, u => { mk.y = Math.abs(sin(u * PI * 2)) * (u < .5 ? 3 : 1.6); }).then(() => { mk.y = 0; }).catch(() => {});
      await both(T.roar, async () => { await Promise.all(all.map((b, i) => { const q = at(bx + BX[i], bz + 2.4); b.g.rotation.x = 0; return b.move(q.x, 0, q.z, 650, 3); })); all.forEach(b => { b.y0 = .14; dance.push(b); }); });
      P.yaw = 0; m.carry({ build: hood }); G.sfx('win'); chirp(); await m.say(T.gift);
    },
    lines: () => [...Object.values(T), ...Object.values(ODD).map(x => x.t), ...HATN.slice(1).map(EN)] });
})();


// Nhiệm vụ Bean: Bác nông dân nhí. Cho bò ăn cỏ, mang cà rốt tới khu cắm trại cho thỏ, đếm giun cho gà, và… đống cỏ biết đi kia là ai thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const NUM = ['', 'One worm.', 'Two worms.', 'Three worms.', 'Four worms.', 'Five worms.', 'Six worms.'];
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .75, r * .38, '#ffffff', { seg: 5 }); p.ball(s * dx * 1.65, y - r * 1.9, z - r * .8, r, '#ff9fb2', { seg: 6, sz: .5 }); } };

  // ---------- thú: mặt quay về +z, vẽ quanh gốc; đầu là phần cử động, st.eat = 1 thì cúi xuống nhai
  const nod = st => (g, t) => { g.rotation.x = st.eat ? .3 + sin(t * 13) * .2 : sin(t * 1.8) * .05; g.rotation.z = sin(t * 1.1) * .05; };
  const cow = (p, st, calf) => {                                         // cao khoảng 3
    const W = '#ffffff', B = calf ? '#b06a3c' : '#4a3a3a';
    for (const s of [-1, 1]) for (const z of [-.85, .75]) { p.cyl(s * .48, 0, z, .24, .28, '#6b4a35', { seg: 8 }); p.cyl(s * .48, .26, z, .22, .8, W, { seg: 8 }); }
    p.ball(0, 1.45, 0, .95, W, { seg: 14, sy: .88, sz: 1.42 }); for (const [x, y, z, r] of [[-.55, 1.75, -.35, .5], [.58, 1.6, .15, .46], [.35, 1.9, -.85, .42]]) p.ball(x, y, z, r, B, { seg: 9 });
    if (!calf) p.ball(0, .72, -.4, .34, '#ffb3c4', { seg: 8, sy: .7 });
    p.cyl(0, 1, -1.42, .06, .85, W, { seg: 5, rx: -.25 }); p.ball(0, .95, -1.4, .17, B, { seg: 6, sy: 1.4 });
    p.part(0, 2.15, 1.15, q => {
      q.ball(0, .1, .15, .68, W, { seg: 14 }); q.ball(.32, .36, .42, .37, B, { seg: 8 });
      for (const s of [-1, 1]) { q.ball(s * .8, .28, .1, .28, s > 0 ? B : W, { seg: 8, sy: .55, sz: .5 }); if (!calf) q.cone(s * .36, .62, .1, .13, .42, '#f3dca6', { seg: 6, rz: -s * .3 }); q.ball(s * .26, .24, .74, .17, W, { seg: 8, sz: .6 }); q.ball(s * .16, -.14, 1.05, .06, '#b4516b', { seg: 5 }); }
      if (calf) q.cone(0, .7, .2, .2, .34, B, { seg: 5 }); q.ball(0, -.18, .64, .45, '#ffb3c4', { seg: 10, sy: .7 }); eyes(q, .24, .83, .26, .12);
      q.ball(0, -.6, .35, .2, '#ffd23f', { seg: 8 });
    }, nod(st));
  };
  const rabbit = (p, st) => {
    const W = '#f7efe9'; for (const s of [-1, 1]) { p.ball(s * .34, .16, .3, .24, W, { seg: 8, sy: .6, sz: 1.6 }); p.ball(s * .5, .5, -.1, .36, W, { seg: 8 }); p.ball(s * .3, .85, .5, .16, W, { seg: 7, sy: 1.3 }); }
    p.ball(0, .75, -.05, .62, W, { seg: 12, sy: 1.1 }); p.ball(0, .72, .3, .4, '#ffffff', { seg: 9 }); p.ball(0, .5, -.7, .25, '#ffffff', { seg: 8 });
    p.part(0, 1.35, .1, q => { q.ball(0, .4, 0, .6, W, { seg: 14 }); for (const s of [-1, 1]) { q.ball(s * .24, 1.4, -.05, .19, W, { seg: 9, sy: 3.2, rz: -s * .14 }); q.ball(s * .24, 1.4, .08, .11, '#ffb3c4', { seg: 7, sy: 3.6, rz: -s * .14 }); q.ball(s * .12, .24, .53, .16, '#ffffff', { seg: 7 }); } q.box(0, .04, .58, .16, .15, .05, '#ffffff'); q.ball(0, .36, .66, .08, '#ff7f9f', { seg: 6 }); eyes(q, .48, .52, .24, .1); }, nod(st));
  };
  const hen = (p, st) => {
    const W = '#fff6ea'; for (const s of [-1, 1]) { p.cyl(s * .24, 0, .05, .07, .5, '#ff9f43', { seg: 6 }); p.ball(s * .24, .06, .2, .17, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); p.ball(s * .72, 1, -.05, .4, '#f2d3a8', { seg: 9, sx: 1, sy: .75, sz: 1.2 }); }
    p.ball(0, 1, 0, .8, W, { seg: 14, sy: .85, sz: 1.12 }); for (let i = -1; i < 2; i++) p.ball(i * .22, 1.6, -.85, .26, i ? '#f2d3a8' : W, { seg: 7, sy: 1.8, rx: -.5 });
    p.part(0, 1.65, .5, q => { q.ball(0, .25, 0, .48, W, { seg: 12, sy: 1.1 }); for (let i = -1; i < 2; i++) q.ball(0, .85 - Math.abs(i) * .06, .02 - i * .24, .18, '#e8413a', { seg: 7 }); q.cone(0, .22, .4, .16, .42, '#ff9f43', { seg: 6, rx: PI / 2 }); q.ball(0, -.02, .5, .13, '#e8413a', { seg: 6, sy: 1.4 }); eyes(q, .38, .4, .22, .09); }, nod(st));
  };

  // ---------- đồ ăn và đồ ngộ nghĩnh
  const blade = (p, x, z, h, a, c) => p.cone(x, 0, z, .16, h, c, { seg: 4, rz: -cos(a) * .38, rx: sin(a) * .38, top: '#c4f07a' });
  const grass = p => { for (let i = 0; i < 17; i++) { const a = i * 2.4, r = Math.sqrt(i) * .17; blade(p, cos(a) * r, sin(a) * r, 2 - r * .9, a, i % 2 ? '#3fae3f' : '#62c94c'); } };
  const carrot = p => { p.cyl(0, .05, 0, .09, 1.35, '#ff8420', { r2: .46, seg: 12 }); p.ball(0, 1.38, 0, .46, '#ff8420', { seg: 10, sy: .4 }); for (const y of [.6, .95]) p.cyl(0, y, 0, .16 + y * .26, .05, '#e06a10', { seg: 10 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .2, 1.95, sin(i * 1.257) * .2, .17, i % 2 ? '#4aa84e' : '#6cc95a', { seg: 6, sy: 2.9, rz: -cos(i * 1.257) * .35, rx: sin(i * 1.257) * .35 }); };
  const worm = p => { for (let i = 0; i < 8; i++) p.ball(-.8 + i * .2, .32 + Math.max(0, sin(i * .95)) * .42, 0, .25, i % 2 ? '#ff8fae' : '#ffabc2', { seg: 8 }); p.ball(.85, .62, .06, .36, '#ffabc2', { seg: 10 }); for (const s of [-1, 1]) p.ball(.88 + s * .14, .72, .38, .075, INK, { seg: 6 }); p.box(.88, .5, .4, .18, .05, .04, '#a8434f'); };
  const THING = {
    fish: { t: EN('A fish.'), svg: '<ellipse cx="44" cy="50" rx="34" ry="22" fill="#4aa8f0"/><path d="M72 50 96 30v40Z" fill="#2f86d0"/><circle cx="26" cy="45" r="5" fill="#2b2140"/>', b: p => { p.ball(-.15, 1, 0, .95, '#4aa8f0', { seg: 14, sy: .68, sz: .5 }); for (const s of [-1, 1]) p.ball(1, 1 + s * .3, 0, .42, '#2f86d0', { seg: 8, sy: .55, sz: .3, rz: s * .8 }); p.ball(-.1, 1.65, 0, .35, '#2f86d0', { seg: 7, sy: .7, sz: .3 }); p.ball(-.65, 1.15, .36, .16, '#ffffff', { seg: 8 }); p.ball(-.68, 1.16, .49, .08, INK, { seg: 6 }); } },
    shoe: { t: EN('A shoe.'), svg: '<path d="M14 26h32l8 20 32 8q10 4 8 20H14Z" fill="#ff5d6e"/><path d="M12 72h84v10H12Z" fill="#fff" stroke="#2b2140" stroke-width="3"/><path d="M48 44l14-6M54 52l14-6" stroke="#fff" stroke-width="5"/>', b: p => { p.soft(0, .1, 0, 2.1, .28, .95, '#ffffff', { b: .12 }); p.soft(-.5, .32, 0, 1, 1.2, .85, '#ff5d6e', { b: .22 }); p.soft(.35, .32, 0, 1.25, .62, .85, '#ff5d6e', { b: .28 }); for (const x of [0, .28]) p.box(x, .92 - x * .3, 0, .1, .1, .7, '#ffffff'); p.cyl(-.5, 1.48, 0, .3, .08, '#7a2b3a', { seg: 10 }); } },
    ball: { t: EN('A ball.'), svg: '<circle cx="50" cy="50" r="38" fill="#ffd23f"/><path d="M13 43q37 20 74 0v15q-37 20-74 0Z" fill="#8b6cf0"/>', b: p => { p.ball(0, .85, 0, .8, '#ffd23f', { seg: 16 }); p.ball(0, .85, 0, .82, '#8b6cf0', { seg: 16, sy: .28 }); } },
  };
  const pic = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const GRASS = '<path d="M50 92Q38 50 14 34q12 30 20 58ZM50 92Q44 40 34 10q26 34 24 82ZM52 92q0-44 22-70-4 40-8 70ZM58 92q8-34 34-46-14 24-20 46Z" fill="#4db83f" stroke="#2f8a35" stroke-width="3" stroke-linejoin="round"/>';
  const WORM = '<svg viewBox="0 0 100 70" style="width:40px;height:28px"><path d="M12 54q14-40 30-8t44-20" fill="none" stroke="#ff8fae" stroke-width="20" stroke-linecap="round"/><circle cx="84" cy="24" r="4" fill="#2b2140"/></svg>';
  // đống cỏ biết đi: vòm cỏ có hoa, dưới lòi bốn móng, sau lòi cái đuôi
  const heap = p => {
    for (const s of [-1, 1]) for (const z of [-.6, .6]) p.cyl(s * .5, 0, z, .2, .5, '#ffffff', { seg: 7 }), p.cyl(s * .5, 0, z, .23, .2, '#6b4a35', { seg: 7 });
    p.ball(0, 1.15, 0, 1.25, '#4fb944', { seg: 14, sy: .78, sz: 1.1 });
    for (let j = 0; j < 4; j++) for (let i = 0, n = [15, 12, 8, 3][j]; i < n; i++) { const a = i * 2 * PI / n + j * .5, r = [1.2, .98, .62, .2][j], t = [1.15, .8, .45, .15][j]; p.cone(cos(a) * r, [.55, 1.15, 1.65, 1.95][j], sin(a) * r * 1.08, .2, .95, (i + j) % 2 ? '#3fae3f' : '#6cd052', { seg: 4, rz: -cos(a) * t, rx: sin(a) * t, top: '#c4f07a' }); }
    for (const [x, y, z, c] of [[-.6, 1.75, .85, '#ff7aa2'], [.55, 1.4, 1.2, '#ffd23f'], [.2, 2.3, .4, '#ffffff'], [-1, 1.2, .8, '#b48cff']]) { p.ball(x, y, z, .2, c, { seg: 7 }); p.ball(x, y + .04, z + .14, .1, '#ffb800', { seg: 5 }); }
    p.cyl(0, .9, -1.35, .07, .9, '#ffffff', { seg: 5, rx: -.8 }); p.ball(0, 1.55, -2, .2, '#b06a3c', { seg: 6 });
  };
  const hat = p => { p.cyl(0, 0, 0, 1.25, .1, '#f0cf7a', { seg: 20 }); p.ball(0, .1, 0, .68, '#f0cf7a', { seg: 14, sy: .95 }); p.cyl(0, .1, 0, .7, .2, '#e8413a', { seg: 16 }); p.ball(.5, .3, .5, .2, '#ff7aa2', { seg: 7 }); p.ball(.5, .3, .66, .09, '#ffd23f', { seg: 5 }); };

  const T = {
    odd: 'Ơ kìa! Đống cỏ kia biết đi hả con?', cow: EN('The cow eats grass.'), what: EN('What does the cow eat?'), yum: EN('Yum! The cow eats grass!'),
    wait: 'Thỏ con thích cà rốt. Con nhặt giúp thỏ nhé.', find: EN('Find the carrots!'), one: EN('A carrot!'), bring: 'Thỏ đang cắm trại. Con mang cà rốt tới nhé.',
    rab: EN('The rabbit eats carrots!'), car: 'Con lên xe về nông trại nhé. Thỏ chạy theo con đó.',
    eats: EN('The hen eats worms.'), three: EN('Get three worms!'), yum3: EN('Three worms! Yum!'), egg: 'Cục ta cục tác! Gà đẻ trứng tặng con này!',
    grab: EN('Catch the grass!'), run: 'Hi hi! Đống cỏ chạy mất rồi. Con đuổi theo nhé!',
    calf: 'A! Bê con trốn trong đống cỏ!', hello: EN('Hello, baby cow!'), hat: 'Tặng con mũ rơm của bác nông dân nhí!',
  };

  C.mission({ id: 'bfarm', kid: 'bean', area: 'kh', skill: 'kh.dongvat', title: 'Bác nông dân nhí', icon: '🐮', giver: 'nfarm', levels: 1, total: 3,
    story: h => [`${h} ơi, hôm nay con làm bác nông dân nhé!`, 'Các bạn thú đói bụng rồi. Con cho ăn giúp bác nhé?'], end: 'Bạn nào cũng no bụng rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, F = C.blocks.farm, K = C.blocks.camp, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z });
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, 0, q.z, o); }, bot = () => C.auto && C.auto !== 'walk';
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 1.8, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, moo = () => note(170, .8, 'sawtooth', .12, 115), cluck = () => { note(520, .1, 'square', .08, 700); setTimeout(() => note(620, .2, 'square', .08, 420), 170); };
      const munch = async (st, n = 3) => { st.eat = 1; for (let i = 0; i < n; i++) { G.sfx('pop'); await m.nap(330); } st.eat = 0; };
      // cử động chung: con nào vui thì nhún nhảy, đống cỏ đang đi thì lắc lư, thỏ chạy theo bé
      const dance = [], walkers = [], tail = []; let last = C.now;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t; dance.forEach((r, i) => { r.g.position.y = .14 + Math.abs(sin(t * 4 + i * .9)) * .5; }); walkers.forEach(r => { r.g.rotation.z = sin(t * 15) * .1; });
        tail.forEach(r => { const g = r.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz), go = d > 4; if (go) { const s = Math.min(d - 3.6, Math.max(5, (d - 3) * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (go ? Math.abs(sin(t * 10)) * .6 : 0); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const scoot = async (r, q, ms, arc = 0) => { r.g.rotation.y = Math.atan2(q.x - r.x, q.z - r.z); walkers.push(r); await r.move(q.x, 0, q.z, ms, arc); walkers.splice(walkers.indexOf(r), 1); r.g.rotation.z = 0; };

      // mở: đống cỏ có chân chạy ngang sân
      const sc = {}, sr = {}, sh = {}, moc = put(p => cow(p, sc), 0, -.4, { ry: .45, sr: 1.6 });
      lock(); cam(0, 2, 19); let pile = put(heap, 9.5, 3.4, { sr: 1.3 }); const talk = m.say(T.odd); talk.catch(() => {}); await scoot(pile, at(-11.5, 3.4), 3000); await talk; pile.remove();

      // 1. bò ăn gì?
      bum(at(-6, 3.2)); await stand(-4, 3.4); P.yaw = PI * .75; cam(0, .5, 13); moo(); await m.say(T.cow); const w1 = pick(Object.keys(THING)), w2 = pick(Object.keys(THING).filter(k => k !== w1)), card = s => ({ html: pic(s), cls: 'item', y: 3.5 });
      await m.choose({ key: 'cow-eats', label: 'What does the cow eat?', gap: 10, options: [{ ok: true, ...card(GRASS), build: grass }, { ok: false, k: w1, ...card(THING[w1].svg), build: THING[w1].b }], ask: T.what, explain: o => THING[o.k].t });
      lock(); bum(at(5.6, 2.6)); cam(0, .5, 13); const tuft = m.prop(grass, P.x, 1, P.z - 1, { shadow: false }), mouth = at(.9, 1.7); await tuft.move(mouth.x, .3, mouth.z, 800, 2.5); const eat1 = munch(sc, 4); eat1.catch(() => {}); await m.say(T.yum); await eat1; tuft.remove(); moo();

      // 2. nhặt cà rốt, mang tới khu cắm trại cho thỏ
      free(); await m.say(T.wait);
      await m.collect({ key: 'find-carrots', label: 'Find the carrots', items: [0, 1, 2].map(() => ({ ok: true, build: carrot })).concat({ ok: false, k: w2, build: THING[w2].b }), ask: T.find, found: () => m.say(T.one), explain: o => THING[o.k].t });
      m.carry({ build: p => { for (let i = -1; i < 2; i++) p.at(i * .55, Math.abs(i) * -.05, 0, 0, carrot, .7); } });
      let bun = put(p => rabbit(p, sr), 1.6, 4, { ry: -.3, s: 1.15 }, K); await m.go(at(-1, 6.5, K), { say: T.bring, icon: '🐰' });
      lock(); const pal = at(-5, 5.6, K); bum(pal); cam(0, 4, 13, K); await stand(-2.6, 5, K); P.yaw = PI / 2; m.carry(null);
      const three = [0, 1, 2].map(i => m.prop(carrot, P.x, 2.4, P.z, { s: .7, shadow: false })); await Promise.all(three.map(async (c, i) => { await m.nap(i * 200); const q = at(.7 + i * .8, 5.7, K); await c.move(q.x, 0, q.z, 700, 2); }));
      const eat2 = (async () => { for (const c of three) { await munch(sr, 2); c.remove(); } })(); eat2.catch(() => {}); await m.say(T.rab); await eat2; dance.push(bun); G.sfx('star'); await m.nap(1400); dance.pop(); bun.g.position.y = .14;
      cam(0, 3, 16, K); pile = put(heap, 10, .6, { sr: 1.3 }, K); await scoot(pile, at(-10.5, .6, K), 2600); pile.remove();

      // 3. lái xe về, thỏ chạy theo
      { const a = at(-6, -.6); moc.g.position.set(a.x, .14, a.z); moc.x = a.x; moc.z = a.z; }
      free(); tail.push(bun); await m.ride('buggy', { say: T.car }); await m.rings([{ x: K.x - 4, z: K.z + 24 }, { x: K.x - 24, z: K.z + 24 }, { x: F.x + 5, z: F.z + 24 }], { ry: PI / 2 }); m.unride();
      const chick = put(p => hen(p, sh), 0, -.4, { ry: .2, s: 1.25 }); await m.go('farm', { icon: '🐔' }); tail.pop(); { const a = at(6.6, 0); bun.g.position.set(a.x, .14, a.z); bun.g.rotation.y = -.35; bun.x = a.x; bun.z = a.z; }

      // 4. đếm ba con giun cho gà
      lock(); bum(at(-6, 4)); cam(0, .5, 13); await stand(-3.6, 3.6); P.yaw = PI * .75; cluck(); await m.say(T.eats);
      await m.count({ key: 'worms-3', skill: 'so.be_dem', label: 'Get three worms', n: 3, item: { icon: WORM, build: worm }, ask: T.three, explain: g => EN(NUM[g]), after: null });
      lock(); bum(at(-6, 4)); await stand(-3.4, 3.4); P.yaw = PI / 2; cam(0, .8, 13); const ws = [0, 1, 2].map(i => m.prop(worm, P.x, 1.5, P.z, { s: .7, shadow: false })); await Promise.all(ws.map(async (w, i) => { await m.nap(i * 200); const q = at(-.9 + i * 1.3, 1.9 + (i % 2) * .4); await w.move(q.x, 0, q.z, 650, 2); }));
      const eat3 = (async () => { for (const w of ws) { await munch(sh, 2); w.remove(); } })(); eat3.catch(() => {}); await m.say(T.yum3); await eat3; cluck();
      const e0 = at(1.4, -.2), egg = m.prop(p => { p.ball(0, .62, 0, .5, '#fff3dc', { seg: 14, sy: 1.25 }); for (let i = 0; i < 9; i++) p.cone(cos(i * .7) * .5, 0, sin(i * .7) * .5, .16, .5, '#f5cf62', { seg: 4, rz: -cos(i * .7) * .9, rx: sin(i * .7) * .9 }); }, e0.x, .8, e0.z); const e1 = at(2.6, 1.9); await egg.move(e1.x, 0, e1.z, 700, 1.6); G.sfx('star'); await m.say(T.egg);

      // 5. đuổi bắt đống cỏ biết đi
      cam(0, 4, 20); pile = put(heap, -11.5, 5, { sr: 1.3 }); await scoot(pile, at(-1, 8.2), 2200);
      const runs = [[7.5, 5.5], [-6.5, 6.5]]; for (let i = 0; i < 3; i++) { free(); await m.go({ x: pile.x, z: pile.z }, { say: i ? undefined : T.grab, r: 2.4, icon: '🌿' }); if (i === 2) break; lock(); cam(0, 6, 20); const t4 = i ? null : m.say(T.run); if (t4) t4.catch(() => {}); await scoot(pile, at(...runs[i]), 1100, 1.2); await t4; }
      // bò mẹ ăn từng miếng, bê con lộ ra
      lock(); await stand(-9.2, 8.2); P.yaw = PI / 2; bum(at(-10.5, 6)); pile.g.rotation.y = .3; cam(-4.6, 5.8, 14); G.sfx('correct'); await moc.move(at(-3.5, 0).x, 0, at(0, 5.7).z, 1300, .6); moc.g.rotation.y = -1.3; moo();
      const sb = {}, calf = m.prop(p => cow(p, sb, true), pile.x, 0, pile.z, { ry: .3, s: .01 });
      for (let i = 0; i < 3; i++) { sc.eat = 1; G.sfx('pop'); const a = 1 - i * .27; await m.tween(520, u => pile.g.scale.setScalar(a - .27 * u)); await m.nap(200); } sc.eat = 0;
      pile.remove(); G.sfx('star'); const bits = [0, 1, 2, 3, 4, 5].map(i => m.prop(grass, pile.x, .6, pile.z, { s: .32, shadow: false })); bits.forEach((b, i) => b.move(pile.x + cos(i * 1.05) * 3, -1, pile.z + sin(i * 1.05) * 3, 900, 3).then(() => b.remove()).catch(() => {})); await m.tween(500, u => calf.g.scale.setScalar(.01 + .66 * u)); note(330, .6, 'sawtooth', .1, 260);
      dance.push(calf); await m.say(T.calf); await m.say(T.hello);

      // kết: cả nông trại nhún nhảy, bé đội mũ rơm
      const e = [[calf, -2.5, 3.2, .2], [moc, -6.6, 1.6, .45], [chick, 2.2, 2.4, -.1], [bun, 6, 3, -.35]]; dance.length = 0; cam(0, 4, 21, F, 2.4, .36); egg.remove(); bum(at(3, 7.4));
      await Promise.all([stand(0, 7.4), ...e.map(([r, x, z, ry]) => { const q = at(x, z); r.g.rotation.y = ry; return r.move(q.x, 0, q.z, 900, 1.5); })]); P.yaw = 0; e.forEach(a => dance.push(a[0])); m.carry({ build: hat }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(T.hat);
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t), ...NUM.slice(1).map(EN)] });
})();


// Nhiệm vụ Bean: Bác sĩ thú bông. Gấu bông khổng lồ trượt cầu trượt vui quá nên bung chỉ: gom băng dán, lái xe cứu thương ra công viên, dán đầu, tay, chân.
// Bất ngờ: cục bông trên bụng gấu biết nhúc nhích… là đuôi bạn thỏ con! Rồi gấu dẫn con về gặp mẹ gấu khổng lồ ở bệnh viện.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, FUR = '#dd9f63', FUR2 = '#f8dcb4', INK = '#2b2140', PINK = '#ff8fab', WHITE = '#ffffff', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- hình vẽ
  const heart = (p, x, y, z, s, c) => { for (const k of [-1, 1]) p.ball(x + k * .36 * s, y + .2 * s, z, .46 * s, c, { seg: 9, sz: .6 }); p.box(x + .28 * s, y - .33 * s, z, .8 * s, .8 * s, .5 * s, c, { rz: PI / 4 }); };
  // miếng băng dán: tâm ở gốc, mặt quay về nam
  const band = (p, w = 2, rz = 0) => {
    const h = w * .36, c = cos(rz), s = sin(rz), b = (W, H, D, z, col) => p.box(H / 2 * s, -H / 2 * c, z, W, H, D, col, { rz, flat: 1 });
    b(w * .7, h, .16, 0, '#ff8a8a'); for (const k of [-1, 1]) { p.cyl(k * w * .35 * c, k * w * .35 * s, -.08, h / 2, .16, '#ff8a8a', { rx: PI / 2, seg: 14, flat: 1 }); for (const j of [-1, 0, 1]) p.ball(k * w * .37 * c - j * h * .24 * s, k * w * .37 * s + j * h * .24 * c, .08, w * .026, '#fff1e6', { seg: 5 }); }
    b(w * .34, h * .84, .16, .05, '#fffaf0');
  };
  const cross = p => { band(p, 2.5, .7); p.at(0, 0, .1, 0, q => band(q, 2.5, -.7)); heart(p, 0, -.02, .28, .34, '#ff4d6d'); };
  const flatBand = p => { p.at(0, 1.15, 0, 0, q => band(q, 2.3, .35)); p.cyl(0, 0, 0, .75, .08, '#ffe08a', { seg: 16, flat: 1 }); };
  const stack = n => p => { for (let i = 0; i < n; i++) p.at(0, .55 + i * .85, 0, 0, q => band(q, 2, i % 2 ? -.12 : .12)); };
  const puff = p => { [[0, 0, .2, .62], [-.6, .1, 0, .46], [.6, .05, 0, .48], [-.25, .52, 0, .46], [.32, .5, .05, .42], [.1, -.45, .05, .42]].forEach(([x, y, z, r]) => p.ball(x, y, z, r, WHITE, { seg: 9, flat: 1 })); for (const [x, y] of [[-.95, -.3], [.98, -.3], [-.9, .62], [.95, .58]]) p.box(x, y, .1, .4, .09, .09, '#a8652f', { rz: x * y > 0 ? .6 : -.6 }); };
  // mặt gấu: điểm (u, v) trên mặt cầu bán kính R, ngửa lên góc t
  const on = (R, t, u, v, k = 1) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return [u * R * k, (v * cos(t) + w * sin(t)) * R * k, (w * cos(t) - v * sin(t)) * R * k]; };
  const face = (p, R, t) => {
    p.ball(0, 0, 0, R, FUR, { seg: 18, sy: .94 }); for (const s of [-1, 1]) { p.ball(s * R * .74, R * .74, -.1, R * .4, FUR, { seg: 11, sz: .55 }); p.ball(s * R * .74, R * .74, R * .1, R * .25, '#ffc2d1', { seg: 9, sz: .5 }); const e = on(R, t, s * .38, .1), g = on(R, t, s * .38 + .04, .18, 1.09), c = on(R, t, s * .62, -.2, .96); p.ball(...e, R * .14, INK, { seg: 10 }); p.ball(...g, R * .045, WHITE, { seg: 6 }); p.ball(...c, R * .16, '#ff9fb2', { seg: 8, sz: .6 }); }
    p.ball(...on(R, t, 0, -.3, .86), R * .38, FUR2, { seg: 12, sy: .78 }); p.ball(...on(R, t, 0, -.16, 1.18), R * .13, INK, { seg: 8, sy: .75 });
  };
  const mouth = (R, t, up) => p => { for (let i = -7; i <= 7; i++) { const a = on(R, t, i * .024, (up ? -.47 : -.37) + (up ? 1 : -1) * i * i * .0017, 1.17); p.ball(...a, R * .032, INK, { seg: 6 }); } };
  const pads = (p, x, y, z, r) => { p.ball(x, y - r * .2, z, r * .5, PINK, { seg: 9, sz: .3 }); for (const [a, b] of [[-.55, .35], [0, .6], [.55, .35]]) p.ball(x + a * r, y + b * r, z, r * .2, PINK, { seg: 7, sz: .4 }); };
  const PART = {                                                                       // chỗ của từng phần khi gấu nằm; pad: chỗ bé đứng; fix: chỗ dán băng (trong hệ của phần đó)
    head: { at: [-5.4, 2.5, 0], roll: .3, pad: [-7, 4.6], fix: on(2.25, .45, .1, .62, 1.02), b: p => face(p, 2.25, .45) },
    hand: { at: [-1.9, 2.3, 1.5], roll: 0, pad: [-1.6, 8], fix: [.1, -.35, 2.75], b: p => { p.ball(0, -.55, 1.1, .85, FUR, { seg: 11, sz: 2, rx: .45 }); p.ball(0, -1.2, 2.6, 1.05, FUR, { seg: 12 }); } },
    foot: { at: [4, 1.5, .9], roll: 0, pad: [8.6, 5.2], fix: [3.5, 1.35, 1.35], b: p => { p.ball(1.3, 0, 0, 2.2, FUR, { seg: 11, sy: .55, sz: .55 }); p.ball(3.4, .25, .4, 1.65, FUR, { seg: 13, sz: .62 }); pads(p, 3.4, .1, 1.34, 1.5); } },
    tummy: { at: [.7, 1.9, -.1], roll: 0, pad: [1.2, 5.4], fix: [.7, 1.1, 2.05], b: p => { p.ball(0, 0, 0, 3.4, FUR, { seg: 18, sy: .62, sz: .68 }); p.ball(.3, .35, .62, 2.4, FUR2, { seg: 14, sy: .68, sz: .78 }); p.ball(4.6, .1, -1.5, 1.5, FUR, { seg: 11, sz: .7 }); p.ball(3.3, -.4, -1.2, 1.6, FUR, { seg: 9, sy: .7, sz: .7 }); } },
  };
  // gấu đứng, đã dán băng đầy đủ
  const stand = p => {
    for (const s of [-1, 1]) { p.ball(s * 1.05, 1, .1, 1, FUR, { seg: 11, sy: 1.05 }); p.ball(s * 1.05, .5, .8, .95, FUR, { seg: 10, sy: .55, sz: 1.1 }); p.ball(s * 2.15, 3.7, .35, .8, FUR, { seg: 10, sy: 1.75, rz: s * .55 }); p.ball(s * 2.75, 2.75, .6, .85, FUR, { seg: 10 }); }
    p.ball(0, 3.2, 0, 2.25, FUR, { seg: 16, sy: 1.08, sz: .9 }); p.ball(0, 3.1, .75, 1.65, FUR2, { seg: 13, sy: 1.08, sz: .85 }); p.at(0, 6.6, .2, 0, q => { face(q, 2.2, .1); mouth(2.2, .1, true)(q); q.at(.9, 1.35, 1.6, .3, r => cross(r), .6); });
    p.at(2.85, 2.8, 1.45, .2, q => cross(q), .55); p.at(-1.05, .75, 1.8, 0, q => cross(q), .5);
  };
  const bunny = p => {
    const c = '#fff7fb'; p.ball(0, .62, 0, .62, c, { seg: 11 }); p.ball(0, .55, -.62, .3, WHITE, { seg: 8, flat: 1 }); p.ball(0, 1.62, .08, .6, c, { seg: 13 });
    for (const s of [-1, 1]) { p.ball(s * .26, 2.55, 0, .2, c, { seg: 8, sy: 2.9, rz: -s * .14 }); p.ball(s * .27, 2.55, .13, .11, '#ffb3cc', { seg: 7, sy: 3.4, sz: .6, rz: -s * .14 }); p.ball(s * .24, 1.72, .6, .11, INK, { seg: 8 }); p.ball(s * .24 + .03, 1.77, .7, .035, WHITE, { seg: 5 }); p.ball(s * .42, 1.5, .52, .12, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .36, .16, .4, .24, c, { seg: 7, sy: .7, sz: 1.5 }); p.ball(s * .55, .85, .3, .18, c, { seg: 7, sy: 1.5, rz: s * .5 }); }
    p.ball(0, 1.55, .69, .08, PINK, { seg: 6 }); p.cyl(0, 1.08, 0, .5, .16, '#7fd8be', { seg: 12 });
  };
  const hat = p => { p.cyl(0, 0, 0, .78, .5, WHITE, { seg: 16, r2: .95 }); p.ball(0, .52, 0, .95, WHITE, { seg: 14, sy: .4 }); p.cyl(0, .02, 0, .8, .16, '#7fd8be', { seg: 16 }); heart(p, 0, .42, .95, .5, '#ff4d6d'); };
  const THING = {
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .85, 0, .8, '#3fa9f5', { seg: 14 }); p.ball(0, .85, 0, .815, WHITE, { seg: 14, sy: .3 }); } },
    apple: { t: EN('An apple.'), b: p => { for (const s of [-1, 1]) p.ball(s * .2, .8, 0, .68, '#f0382e', { seg: 12 }); p.cyl(0, 1.35, 0, .07, .4, '#6b4a35', { seg: 5 }); p.ball(.28, 1.65, 0, .28, '#5cc54a', { seg: 7, sy: .4 }); } },
    cup: { t: EN('A cup.'), b: p => { p.cyl(0, .1, 0, .6, 1.2, '#8b6cf0', { seg: 16, r2: .75 }); p.cyl(0, 1.28, 0, .66, .04, '#5a3f9e', { seg: 16, flat: 1 }); p.ring(.88, .75, 0, .34, .1, '#8b6cf0', { seg: 12 }); } },
  };
  const NAME = { head: EN('The head.'), hand: EN('The hand.'), foot: EN('The foot.'), tummy: EN('The tummy.') }, ASK = { head: EN('Fix the head!'), hand: EN('Fix the hand!'), foot: EN('Fix the foot!') };
  const GLAD = { head: 'Gấu bông gật gù. Đầu lành rồi!', hand: 'Gấu bông vẫy tay chào con kìa!', foot: 'Hi hi! Gấu bông nhột chân quá!' };
  const T = {
    find: EN('Find the bandages!'), one: EN('A bandage!'), car: 'Đủ băng dán rồi. Con lên xe cứu thương nhé!', drive: 'Ò e ò e! Mình tới công viên nào!',
    see: 'Gấu bông to quá! Đầu, tay, chân đều xì bông rồi.', wig: 'Ơ, cục bông trên bụng đang nhúc nhích!', bun: 'Bụp! Đó là cái đuôi của bạn thỏ con!', lead: 'Gấu bông khỏe rồi! Con đi theo gấu về bệnh viện nhé.',
    mom: 'A! Mẹ của gấu bông đang đợi kìa!', hug: 'Gấu bông ôm mẹ thật chặt!', cap: 'Tặng con mũ bác sĩ thú bông!',
  };

  C.mission({ id: 'bgau', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Bác sĩ thú bông', icon: '🧸', giver: 'nhospital', levels: 1, total: 4,
    story: h => [`${h} ơi, gấu bông chơi cầu trượt bị bung chỉ!`, 'Con làm bác sĩ, dán băng cho bạn nhé?'], end: 'Cám ơn bác sĩ tí hon. Con khéo tay quá!',
    steps: async m => {
      const P = C.player, H = C.blocks.hospital, K = C.blocks.park, O = { x: K.x - .5, z: K.z + 2.4 }, park = (x, z) => ({ x: O.x + x, z: O.z + z });
      const mesh = b => { const p = new C.Paint(); b(p); return p.mesh(); }, pal = a => { C.pal.spot = a; }, goTo = async q => { if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); }; m.clean(() => pal(null));
      const live = new Set(), tick = now => live.forEach(f => f(now)); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));

      // gấu bông nằm trên thảm ở công viên, có sẵn từ đầu nên lái xe tới là thấy
      const rug = m.prop(p => { p.soft(.8, 0, .2, 19, .12, 7.4, '#8fd9ff', { b: .05 }); p.soft(.8, .03, .2, 18.2, .12, 6.6, '#d9f4ff', { b: .05 }); p.soft(-6, .1, -.6, 4.6, 1, 4, '#ffd0dc', { b: .4 }); }, O.x, 0, O.z, { shadow: false }), B = {};
      for (const k of Object.keys(PART)) {
        const d = PART[k], r = B[k] = m.prop(d.b, O.x + d.at[0], d.at[1], O.z + d.at[2], { shadow: k === 'tummy', sr: 3 }); r.g.rotation.z = d.roll; const add = (b, v) => { const g = mesh(b); g.position.set(...d.fix); g.rotation.x = -.45; g.visible = v; r.g.add(g); return g; };
        r.puff = add(puff, true); if (k !== 'tummy') { r.band = add(cross, false); if (k === 'foot') r.band.scale.setScalar(.85); }
        live.add(now => { if (r.puff.visible && !r.busy) r.puff.scale.setScalar(1 + sin(now * 3 + d.at[0]) * .07); });
      }
      const sad = mesh(mouth(2.25, .45, false)), glad = mesh(mouth(2.25, .45, true)); glad.visible = false; B.head.g.add(sad, glad);

      // 1. gom băng dán trong sân bệnh viện, đội lên đầu
      const bad = pick(Object.keys(THING)); let n = 0;
      await m.collect({ key: 'find-bandages', label: 'Find the bandages', items: [0, 1, 2].map(() => ({ ok: true, build: flatBand })).concat({ ok: false, k: bad, build: THING[bad].b }), ask: T.find, found: () => { m.carry({ build: stack(++n) }); return m.say(T.one); }, explain: o => THING[o.k].t });

      // 2. lái xe cứu thương ra công viên
      await m.ride(C.cars.cuuthuong ? 'cuuthuong' : 'buggy', { say: T.car }); await m.go({ x: K.x + 2, z: K.z + 20 }, { say: T.drive, icon: '🧸' }); const car = P.car; m.unride();
      if (car) { const a = car.x, b = car.z, w = car.yaw; await m.tween(800, u => { car.x = a + (K.x + 15 - a) * u; car.z = b + (K.z + 21 - b) * u; car.yaw = w + (-PI / 2 - w) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); car.g.rotation.y = car.yaw; }); }
      const cam = () => { C.freeze(true); m.shot({ x: O.x + .6, z: O.z + 3.4, y: 1.6, yaw: 0, dist: 23, pitch: .56 }); };
      cam(); pal(park(11, 10)); await goTo(park(1.8, 11.5)); P.yaw = PI; await m.say(T.see, C.who('npark') ? 'npark' : undefined);

      // 3. nghe rồi dán đúng chỗ: đầu, tay, chân. Chỗ chưa dán nào cũng xì bông nên phải nghe mới biết
      const todo = G.shuffle(['head', 'hand', 'foot']); if (todo[2] === 'hand') todo.reverse();
      for (let i = 0; i < 3; i++) {
        const k = todo[i], o = pick(todo.slice(i + 1).concat(k === 'hand' ? [] : 'tummy')), duo = [k, o], xs = duo.map(v => PART[v].pad[0]);
        const cols = G.shuffle(['#ff9fc4', '#ffe08a']); cam(); await goTo(park(duo.includes('hand') ? { head: -6, foot: 3.4 }[duo.find(v => v !== 'hand')] : (xs[0] + xs[1]) / 2, 11.7)); P.yaw = PI;
        const opt = v => { const e = G.el('div', 'CT-c item', '🩹'); e.style.position = 'relative'; e.style.top = '110px'; return { ok: v === k, k: v, dom: e, y: 1.6, build: p => p.cyl(0, .1, 0, 2.7, .22, v === k ? cols[0] : cols[1], { seg: 28, flat: 1 }), at: park(...PART[v].pad) }; };
        await m.choose({ key: 'fix-' + k, label: 'Fix the ' + k, options: duo.map(opt), ask: ASK[k], explain: x => NAME[x.k], after: async () => {
          const r = B[k], f = PART[k].fix, e = Math.cos(r.g.rotation.z), s = Math.sin(r.g.rotation.z); P.yaw = PI; await m.say(NAME[k]);
          m.carry(2 - i ? { build: stack(2 - i) } : null); const fly = m.prop(cross, P.x, 3.4, P.z, { shadow: false }); fly.g.rotation.x = -.45; r.busy = true; G.sfx('pop');
          await Promise.all([fly.move(r.g.position.x + f[0] * e - f[1] * s, r.g.position.y + f[0] * s + f[1] * e - .14, r.g.position.z + f[2] + .2, 750, 2.5), m.tween(750, u => r.puff.scale.setScalar(Math.max(.01, 1 - u)))]); fly.remove(); r.puff.visible = false; r.band.visible = true; G.sfx('star');
          const z0 = r.g.rotation.z, x0 = r.g.rotation.x, wave = m.tween(1700, u => { const a = sin(u * PI * 6) * sin(u * PI); if (k === 'head') r.g.rotation.z = z0 + a * .22; else if (k === 'hand') r.g.rotation.x = x0 - sin(u * PI) * .75 + a * .22; else r.g.rotation.z = z0 + sin(u * PI) * .3 + a * .14; });
          await Promise.all([wave, m.say(GLAD[k])]);
        } });
      }

      // 4. bất ngờ: cục bông cuối cùng là đuôi thỏ
      cam(); pal(park(5.5, 8)); await goTo(park(-3.6, 8)); P.yaw = PI; const t = B.tummy, f = PART.tummy.fix, tx = t.x + f[0], tz = t.z + f[2]; m.shot({ x: O.x + .6, z: O.z + 3.2, y: 2, yaw: 0, dist: 19, pitch: .44 }); t.busy = true;
      await Promise.all([m.say(T.wig), m.tween(1500, u => { t.puff.rotation.z = sin(u * PI * 8) * .35; t.puff.scale.setScalar(1 + sin(u * PI * 5) * .15); })]);
      t.puff.visible = false; const bun = m.prop(bunny, tx, 2.2, tz - 1.2, { shadow: false, s: 1.15 }); sad.visible = false; glad.visible = true; G.sfx('win'); await bun.move(tx, 3.5, tz - 1.4, 800, 3); let hop = now => { bun.g.position.y = 3.64 + Math.abs(sin(now * 4)) * .5; }; live.add(hop); await m.say(T.bun); live.delete(hop); bun.y0 = bun.g.position.y;
      await bun.move(P.x, 2.4, P.z, 900, 3); bun.remove(); G.sfx('pop'); m.carry({ build: p => p.at(0, 0, 0, 0, bunny, .8) });

      // 5. gấu đứng dậy, dẫn con về bệnh viện
      Object.values(B).forEach(r => r.remove()); rug.remove(); const bear = m.prop(stand, O.x, 0, O.z, { s: .72, sr: 2.2 }); m.shot({ x: O.x, z: O.z + 3, y: 3, yaw: 0, dist: 19, pitch: .36 }); G.sfx('star'); await m.tween(900, u => { bear.g.position.y = .14 + sin(u * PI) * 2.4; });
      const E = { x: H.x + 4.6, z: H.z + 3.2 }; let last = C.now, way = [], ask = 0;
      const lead = now => {
        const dt = Math.min(.1, now - last), g = bear.g.position; last = now; if (now > ask) { ask = now + 2; way = C.path(g.x, g.z, E.x, E.z, false).slice(1); }
        while (way.length > 1 && hyp(way[0].x - g.x, way[0].z - g.z) < .5) way.shift(); const a = way[0], left = hyp(E.x - g.x, E.z - g.z), near = hyp(P.x - E.x, P.z - E.z) - left, go = a && left > .6 && near < 8;   // near: gấu đang đi trước bé bao xa; xa quá thì đứng đợi
        if (go) { const dx = a.x - g.x, dz = a.z - g.z, d = hyp(dx, dz) || 1, v = Math.min(d, (near < 5 ? Math.max(9, P.v * 1.6) : Math.max(6, P.v)) * dt); g.x += dx / d * v; g.z += dz / d * v; bear.g.rotation.y = Math.atan2(dx, dz); } else bear.g.rotation.y = Math.atan2(P.x - g.x, P.z - g.z);
        g.y = .14 + (go ? Math.abs(sin(now * 7)) * .3 : Math.abs(sin(now * 3)) * .15); bear.g.rotation.z = go ? sin(now * 7) * .09 : 0;
      };
      live.add(lead); m.shot(null); pal(null); C.freeze(false); while (P.frozen) C.freeze(false);
      await m.go('hospital', { say: T.lead, icon: '🏥' });

      // 6. về với mẹ gấu khổng lồ
      C.freeze(true); live.delete(lead); const s0 = { x: H.x - 1.5, z: H.z + 6.5 }; pal({ x: s0.x - 3, z: s0.z + .3 }); m.shot({ x: H.x + 3.6, z: H.z - .5, y: 4.4, yaw: 0, dist: 23, pitch: .26 }); await goTo(s0); P.yaw = 2.4; bear.g.rotation.z = 0;
      bear.x = bear.g.position.x; bear.z = bear.g.position.z; bear.y0 = .14; if (hyp(bear.x - E.x, bear.z - E.z) > 1) await bear.move(E.x, 0, E.z, 900, 1.5); bear.g.rotation.y = PI * .85; await m.say(T.mom);
      const lap = { x: H.x + 7.4, z: H.z - .9 }; await bear.move(lap.x, 0, lap.z, 1000, 3); bear.g.rotation.y = 0; G.sfx('star');
      const hearts = [0, 1, 2, 3, 4].map(i => m.prop(p => heart(p, 0, 0, 0, 1.1, ['#ff5c80', '#ffd23f', '#ff9fc4', '#7fd8be', '#b48cff'][i]), lap.x - cos(PI * (.1 + i * .2)) * 6.4, 2, lap.z + 1.5, { shadow: false })); hearts.forEach((r, i) => live.add(now => { r.g.position.y = 5.6 + sin(PI * (.1 + i * .2)) * 6.6 + sin(now * 2.4 + i) * .4; r.g.rotation.y = sin(now * 1.6 + i) * .5; })); live.add(now => { bear.g.rotation.z = sin(now * 2.6) * .07; });
      await m.say(T.hug);
      m.carry(null); const b2 = m.prop(bunny, P.x, 2.4, P.z, { shadow: false, s: .8 }); await b2.move(lap.x - 3.6, 0, lap.z + 1.8, 900, 4); live.add(now => { b2.g.position.y = .14 + Math.abs(sin(now * 4)) * .7; }); m.carry({ build: p => p.at(0, -.4, 0, 0, hat, 1.1) }); G.sfx('win'); P.yaw = 0; await m.say(T.cap);
    },
    lines: () => [...Object.values(T), ...Object.values(NAME), ...Object.values(ASK), ...Object.values(GLAD), ...Object.values(THING).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Ngôi nhà đói bụng. Nhà bé tí có cái miệng hình tròn, hình vuông: cho ăn đúng khối thì nhà cao lên… rồi nhà hắt xì, mọc chân chạy đi tìm mái!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const FUR = '#ff9d3c', FUR2 = '#e87a22', MILK = '#fff6e4', PINK = '#ff6f9c', PINK2 = '#ffc2d4', DARK = '#3a2440';
  const KIND = ['circle', 'square', 'triangle'], CUB = ['', 'One', 'Two', 'Three'];
  const PAINT = [['#f0423c', '#ffb0a6'], ['#2f80ed', '#a9d2ff'], ['#ffc91f', '#fff0a8'], ['#2fb457', '#b4efbd'], ['#8f55e0', '#dcc4ff']];

  // ---------- ba hình, tâm ở gốc, mặt quay về nam; k = cỡ, d = dày
  const shape = (p, k, c, s = 1, d = .8, z = 0) => {
    if (k === 'circle') p.cyl(0, 0, z - d / 2, 1.12 * s, d, c, { rx: PI / 2, seg: 28 });
    else if (k === 'square') p.box(0, -1.04 * s, z, 2.08 * s, 2.08 * s, d, c);
    else p.roof(0, -1.05 * s, z, 2.6 * s, 2.2 * s, d, c);
  };
  const inner = (p, k, c, s, d, z = 0) => p.at(0, k === 'triangle' ? -.12 : 0, 0, 0, q => shape(q, k, c, s, d, z));       // hình nhỏ lồng giữa hình to
  // khối gỗ đồ chơi có mắt cười
  const block = (p, k, [c, c2]) => {
    shape(p, k, c); inner(p, k, c2, .66, .94); const y = k === 'triangle' ? -.36 : .1;
    for (const s of [-1, 1]) { p.ball(s * .27, y, .47, .12, INK, { seg: 8 }); p.ball(s * .27 + .04, y + .05, .57, .045, '#ffffff', { seg: 5 }); }
    for (let i = -2; i < 3; i++) p.box(i * .09, y - .34 + i * i * .022, .48, .1, .06, .04, INK, { rz: i * .28 });
  };
  const hole = (p, k, z, s = 1, rim = MILK) => { shape(p, k, rim, s, .3, z); inner(p, k, DARK, s * .78, .34, z + .01); };   // cái lỗ

  // ---------- ngôi nhà mèo: các tầng mọc từ dưới lên, mặt luôn ở trên cùng. st giữ trạng thái, từng phần tự chạy theo st
  const LOW = 2.1, MID = 1.8, HEAD = 3.1;
  const base = st => st.legs * .85, neck = st => base(st) + LOW * st.low + MID * st.mid, crown = st => neck(st) + HEAD;
  const house = (p, st) => {
    const on = v => Math.max(.001, v), stripe = (q, y) => { for (const s of [-1, 1]) q.box(s * 2.02, y, .1, .3, .28, 2.9, FUR2); };
    p.part(0, 0, 0, q => { for (const s of [-1, 1]) { q.cyl(s * 1.15, .3, 0, .36, .75, FUR2, { seg: 10 }); q.soft(s * 1.15, 0, .45, 1.15, .6, 1.8, MILK, { b: .26 }); for (const e of [-1, 0, 1]) q.ball(s * 1.15 + e * .32, .2, 1.36, .13, PINK, { seg: 6 }); } }, g => g.scale.setScalar(on(st.legs)));
    // tầng dưới: cửa ra vào và hai cửa sổ hình thứ hai
    p.part(0, 0, 0, q => {
      q.soft(0, 0, 0, 4.1, LOW + .06, 3, FUR, { b: .12 }); stripe(q, .5); stripe(q, 1.25); q.box(0, LOW - .16, 0, 4.4, .22, 3.3, MILK); q.box(0, .04, 1.48, 1.5, 1.66, .16, MILK); q.box(0, .04, 1.54, 1.2, 1.5, .12, DARK);
      for (const s of [-1, 1]) q.at(s * 1.38, .98, 1.5, 0, k => { shape(k, st.k2, MILK, .5, .16); inner(k, st.k2, '#8fe0ff', .37, .22); });
    }, g => { g.position.y = base(st); g.scale.set(1, on(st.low), 1); g.visible = st.low > .01; });
    p.part(-.6, 0, 1.62, q => { q.box(.6, .05, 0, 1.2, 1.48, .1, '#45b5c4'); q.ball(1, .75, .1, .1, '#ffd23f', { seg: 7 }); }, g => { g.position.y = base(st); g.scale.set(1, on(st.low), 1); g.rotation.y = -st.door * 1.9; g.visible = st.low > .01; });
    // tầng giữa: ba cửa sổ hình thứ nhất
    p.part(0, 0, 0, q => {
      q.soft(0, 0, 0, 4.1, MID + .06, 3, FUR, { b: .12 }); stripe(q, .35); stripe(q, 1.05); q.box(0, MID - .14, 0, 4.4, .22, 3.3, MILK);
      for (let i = -1; i < 2; i++) q.at(i * 1.28, .84, 1.5, 0, k => { shape(k, st.k1, MILK, .5, .16); inner(k, st.k1, '#8fe0ff', .37, .22); });
    }, g => { g.position.y = base(st) + LOW * st.low; g.scale.set(1, on(st.mid), 1); g.visible = st.mid > .01; });
    // mặt
    const face = (draw, f) => p.part(0, 0, 0, draw, (g, t) => { g.position.y = neck(st); if (f) f(g, t); });
    face(q => {
      q.soft(0, 0, 0, 4.4, HEAD, 3.2, FUR, { b: .3 }); q.soft(0, .12, 1.45, 3, 1.75, .4, MILK, { b: .16 }); q.soft(0, HEAD - .1, 0, 4.7, .3, 3.5, MILK, { b: .12 });
      for (const s of [-1, 1]) { q.ball(s * 1.72, 1.45, 1.52, .32, '#ff8fa8', { seg: 10, sz: .4 }); for (const y of [.6, 1.3, 2]) q.box(s * 2.17, y, 0, .12, .28, 2.2, FUR2); } for (const x of [-.42, 0, .42]) q.box(x, 2.52, 1.58, .2, .42, .08, FUR2);
    });
    for (const s of [-1, 1]) p.part(s * .98, 0, 1.62, q => { q.ball(0, 0, 0, .46, '#ffffff', { seg: 14, sz: .5 }); q.ball(0, 0, .2, .29, INK, { seg: 12, sz: .5 }); q.ball(.1, .12, .33, .1, '#ffffff', { seg: 7 }); }, (g, t) => { const b = (t + 1) % 3.4 < .14 ? .12 : 1; g.position.y = neck(st) + 2.12; g.scale.y = Math.min(b, 1 - st.shut * .9); });
    KIND.forEach(k => face(q => q.at(0, .95, 1.62, 0, r => hole(r, k, 0, .82, PINK)), (g, t) => { const v = st.hole === k ? 1 : 0; g.visible = !!v; const b = 1 + sin(t * 5) * .05 * (1 - st.chew); g.scale.set(b, b, 1); }));
    face(q => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = PI + i * PI / 5; q.ball(s * .3 + cos(a) * .3, 1.05 + sin(a) * .3, 1.68, .075, INK, { seg: 6 }); } }, g => { g.visible = !st.hole; });
    // râu và mũi mèo, tai, đuôi
    face(q => { q.ball(0, 1.42, 1.72, .2, PINK, { seg: 10, sy: .75 }); for (const s of [-1, 1]) for (let i = -1; i < 2; i++) q.box(s * 2.2, 1.02 + i * .3, 1.75, 1.5, .09, .09, INK, { rz: s * i * .2 }); }, g => { g.visible = st.cat > .01; g.scale.set(on(st.cat), 1, 1); });
    [-1, 1].forEach((s, i) => p.part(s * 1.35, 0, 0, q => q.at(0, 1.05, 0, 0, r => { shape(r, 'triangle', PINK, .82); inner(r, 'triangle', PINK2, .54, .94); }), (g, t) => { const v = st.ear[i]; g.visible = v > .01; g.position.y = crown(st) + .02; g.scale.setScalar(on(v)); g.rotation.z = -s * (.12 + (sin(t * 2.3 + i) > .93 ? .16 : 0)); }));
    p.part(1.9, 0, -1.3, q => { for (let i = 0; i < 12; i++) q.ball(.25 + sin(i * .3) * 1.5, .25 + i * .28, 0, .42 - i * .012, i % 3 === 2 ? MILK : i % 2 ? FUR2 : FUR, { seg: 8 }); }, (g, t) => { g.visible = st.cat > .01; g.position.y = base(st) + .4; g.scale.setScalar(on(st.cat)); g.rotation.z = -.2 + sin(t * 4) * .22; });
    // cái mái lúc đầu: hai tam giác chồng lên nhau
    p.part(0, 0, 0, q => { for (const y of [0, 1]) q.at(0, y + 1.05, y * .02, 0, r => { shape(r, 'triangle', PINK, 1 - y * .02, .9); inner(r, 'triangle', PINK2, .62, 1.02); }); }, g => { g.visible = st.roof > .01; g.position.y = crown(st) - .1; g.scale.setScalar(on(st.roof)); });
  };
  const kitten = (p, c, c2) => {
    for (const s of [-1, 1]) { p.ball(s * .28, .16, .3, .2, MILK, { seg: 7 }); p.cone(s * .38, 1.62, 0, .24, .5, c, { seg: 4, rz: -s * .25 }); p.ball(s * .24, 1.28, .56, .12, INK, { seg: 8 }); p.ball(s * .24 + .04, 1.33, .66, .045, '#ffffff', { seg: 5 }); p.ball(s * .42, 1.05, .5, .1, '#ff9fb2', { seg: 6, sz: .5 }); }
    p.ball(0, .55, 0, .48, c, { seg: 10 }); p.ball(0, .5, .22, .32, MILK, { seg: 8 }); p.ball(0, 1.2, 0, .64, c, { seg: 14, sy: .92 }); p.ball(0, 1.02, .5, .2, MILK, { seg: 8, sy: .7 }); p.ball(0, 1.12, .68, .07, PINK, { seg: 6 }); for (const y of [.5, .8, 1.1, 1.35]) p.ball(.35 + y * .35, y, -.5, .13, c2, { seg: 6 });
  };
  const helmet = p => { p.cyl(0, 0, .06, 1.02, .1, '#ffcb45', { seg: 20 }); p.ball(0, .08, 0, .84, '#ffcb45', { seg: 16, sy: .85 }); p.soft(0, .1, 0, .24, .74, 1.5, '#fff0b5', { b: .1 }); for (const s of [-1, 1]) p.at(s * .6, 1.02, 0, 0, q => { shape(q, 'triangle', PINK, .42, .3); inner(q, 'triangle', PINK2, .27, .38); }); };

  const find = k => EN(`Find the ${k}!`), finds = k => EN(`Find the ${k}s!`), a = k => EN(`A ${k}.`), num = (n, k) => EN(`${CUB[n]} ${k}${n > 1 ? 's' : ''}!`), where = k => EN(`Where does the ${k} go?`);
  const T = {
    hungry: 'Ọc ọc! Bụng nhà kêu to quá!', gulp: 'Ực! Ngon quá! Nhà cao lên rồi kìa!', sneeze: 'Ợ! Nhà no quá. Hắt… xì!', legs: 'Ơ kìa! Mái bay mất, nhà mọc chân đi tìm!', follow: EN('Follow the house!'),
    ears: 'Meo! Hai tam giác thành hai tai mèo rồi!', ride: 'Nhà mèo cõng con về. Nhún, nhảy!', open: 'Cạch! Ba bạn mèo con ở trong nhà!', hat: 'Tặng con mũ thợ xây có tai mèo!',
  };

  C.mission({ id: 'bhinh', kid: 'bean', area: 'so', skill: 'toan.be_hinh', title: 'Ngôi nhà đói bụng', icon: '🏠', giver: 'nbuild', levels: 1, total: 4,
    story: h => [`${h} ơi, chị có ngôi nhà biết ăn khối hình!`, 'Con làm thợ xây, cho nhà ăn giúp chị nhé?'], end: 'Nhà cao và đẹp quá! Cám ơn thợ xây tí hon!',
    steps: async m => {
      const P = C.player, B = C.blocks.build, R = C.blocks.train, at = (x, z, b = B) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const [k1, k2] = G.shuffle(['circle', 'square']), kEnd = pick(KIND), st = { k1, k2, legs: 0, low: 0, mid: 0, hole: k1, shut: 0, chew: 0, cat: 0, ear: [0, 0], roof: 1, door: 0 };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, spot = q => { C.pal.spot = q; }; m.clean(() => spot(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); spot(null); while (P.frozen) C.freeze(false); }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...q) => { if (G.BK && G.BK.note) G.BK.note(...q); }, meow = (f = 620) => note(f, .45, 'triangle', .14, f * .6), ease = (o, k, to, ms) => { const v = o[k]; return m.tween(ms, u => { o[k] = v + (to - v) * u; }); };
      const home = at(0, 0), H = m.prop(p => house(p, st), home.x, 0, home.z, { sr: 2.4 }); H.g.visible = false;
      const mouth = () => ({ x: H.x, y: neck(st) + .95, z: H.z + 1.7 }), fly = (k, c, from, s = 1) => { const r = m.prop(p => block(p, k, c), from.x, from.y, from.z, { shadow: false, s }); return r; };
      // nhà nhún nhảy khi vui, bẹp ra khi nhai; hai bé ngồi trên nóc nhà khi được cõng
      let happy = false, riding = false, chase = null; const kits = [];
      const tick = t => {
        const q = 1 + sin(t * (happy ? 7 : 2.4)) * (happy ? .035 : .012) + sin(t * 22) * .05 * st.chew; if (st.up) H.g.scale.set(2 - q, q, 2 - q); kits.forEach((r, i) => { r.g.position.y = .14 + Math.abs(sin(t * 5 + i)) * .55; });
        if (chase) { chase.x = (P.x * .55 + H.g.position.x * .45); chase.z = P.z * .5 + H.g.position.z * .5; } if (P.held && P.held.front) P.held.rotation.y = 0;
        if (riding) { const g = H.g.position, y = g.y + crown(st) * q + .15; P.x = g.x; P.z = g.z; C.pal.x = g.x; C.pal.z = g.z; [[C.hero.a, -.42], [C.pal.a, .5]].forEach(([w, dx]) => { if (w) { w.root.position.set(g.x + dx, y, g.z + .9); w.root.rotation.y = 0; } }); if (riding.x != null) riding.x = g.x; }
      };
      C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); if (riding) { riding = false; const q = at(0, 12); C.tp(q.x, q.z); } });
      const hops = async (x, z, n, ms, arc, turn = .8) => { const x0 = H.x, z0 = H.z; H.g.rotation.y = Math.max(-turn, Math.min(turn, (x - x0) * .1)); for (let i = 1; i <= n; i++) { await H.move(x0 + (x - x0) * i / n, 0, z0 + (z - z0) * i / n, ms, arc); G.sfx('pop'); note(150, .12, 'sine', .2, 80); } H.g.rotation.y = 0; };
      const eat = async (r, grow, to) => { const q = mouth(); G.sfx('star'); await r.move(q.x, q.y, q.z + .5, 650, 2.4); await m.tween(260, u => { r.g.scale.setScalar(.72 * (1 - u) + .001); r.g.position.z = q.z + .5 - u; }); r.remove(); st.chew = 1; for (let i = 0; i < 2; i++) { G.sfx('pop'); await m.nap(230); } st.chew = 0; note(200, .35, 'triangle', .18, 420); await ease(st, grow, to, 500); };
      // khối sai: bay tới miệng lỗ, va cộp rồi nảy ra
      const bonk = async (r, q) => { await r.move(q.x, q.y, q.z + .7, 520, 2); note(110, .18, 'square', .12, 70); G.sfx('pop'); };

      // mở: ngôi nhà bé tí trồi lên, bụng kêu ọc ọc
      lock(); cam(0, 3, 2.6, 17, .32); spot(at(5.2, 9)); await Promise.all([stand(2.4, 8.6), (async () => { await m.nap(700); H.g.visible = true; G.sfx('star'); await m.tween(800, u => H.g.scale.setScalar(.01 + .99 * u + sin(u * PI) * .12)); })()]); P.yaw = PI; st.up = true; st.chew = .6; note(90, .6, 'sawtooth', .1, 130); await m.say(T.hungry); st.chew = 0;

      // 1. miệng hình gì thì ăn khối hình đó
      const paint = G.shuffle(PAINT), opt = (k, ok, c) => { const o = { ok, k, c, y: 2.2 }; o.build = p => p.part(0, 0, -1.1, q => block(q, k, c), (g, t) => { o.pos = g.parent.position; g.visible = !o.gone; g.position.y = 1.75 + Math.abs(sin(t * 2.6)) * .2; g.rotation.y = sin(t * 1.4) * .22; }); return o; };
      const o1 = opt(k1, true, paint[0]), o2 = opt(pick(KIND.filter(k => k !== k1)), false, paint[0]);
      await m.choose({ key: 'find-' + k1, label: `Find the ${k1}`, gap: 9, shot: { y: 2.9, dist: 16.5, pitch: .36 }, options: [o1, o2], ask: find(k1),
        explain: async o => { o.gone = true; const f = { x: o.pos.x, y: 1.75, z: o.pos.z - 1.1 }, r = fly(o.k, o.c, f, .8); await bonk(r, mouth()); await Promise.all([r.move(f.x + Math.sign(f.x - H.x) * 5, 1, f.z + 2, 700, 2.2), m.say(a(o.k))]); r.remove(); },
        after: async o => { lock(); o.gone = o2.gone = true; cam(0, 2, 3, 15, .3); await eat(fly(o.k, o.c, { x: o.pos.x, y: 1.75, z: o.pos.z - 1.1 }, .8), 'mid', 1); await m.say(T.gulp); } });

      // 2. nhặt ba khối cho nhà ăn tiếp; chỉ một khối khác hình (tối đa 4 món cho bé 3 tuổi)
      st.hole = k2; G.sfx('pop'); let n = 0; const odd = pick(KIND.filter(k => k !== k2)), it = (k, c) => ({ ok: k === k2, k, c, build: p => p.part(0, 1.35, -.9, q => block(q, k, c), (g, t) => { g.position.y = 1.35 + Math.abs(sin(t * 2.4 + c[0].charCodeAt(1))) * .2; g.rotation.y = sin(t * 1.3 + c[0].charCodeAt(2)) * .25; }) });
      await m.collect({ key: `find-${k2}s`, label: `Find the ${k2}s`, items: [it(k2, paint[0]), it(k2, paint[1]), it(k2, paint[2]), it(odd, paint[0])], spots: [[-8.6, 5.4], [-4.8, 9.4], [4.8, 9.4], [8.6, 5.4]].map(q => at(...q)), shot: { ...at(0, 5.6), y: 2.7, yaw: 0, dist: 20.5, pitch: .46 },
        ask: finds(k2), explain: o => a(o.k), found: async o => { n++; const say = m.say(num(n, k2)); say.catch(() => {}); await eat(fly(k2, o.c, { x: P.x, y: 3, z: P.z }, .8), 'low', n / 3); await say; } });

      // bất ngờ: ợ, hắt xì, mái bay mất, nhà mọc chân
      lock(); st.hole = null; cam(0, 2, 4.6, 19, .24); spot(at(6, 8)); await stand(-4.4, 7.4); P.yaw = PI * .8; note(95, .7, 'sawtooth', .16, 60); const s1 = m.say(T.sneeze); s1.catch(() => {}); st.chew = .5; await m.nap(900); st.chew = 0; st.shut = 1; await m.tween(800, u => { H.g.rotation.x = -.16 * u; });
      G.sfx('win'); if (G.BK && G.BK.noise) G.BK.noise(.4, 1800, .25); st.roof = 0; const top = crown(st), tri = [0, 1].map(i => m.prop(p => { shape(p, 'triangle', PINK); inner(p, 'triangle', PINK2, .66, .94); }, H.x, top + 1 + i, H.z, { shadow: false })), gone = tri.map(async (r, i) => { await Promise.all([(async () => { await r.move(H.x + (i ? 2.6 : -2.6), top + 1.2, H.z + 2, 800, 1.2); await r.move(H.x - 22, 6 + i * 2.5, H.z + 3, 1300, 2.5); })(), m.tween(2100, u => { r.g.rotation.z = u * (i ? -12 : 12); })]); r.remove(); }); gone.forEach(q => q.catch(() => {}));
      await m.tween(160, u => { H.g.rotation.x = -.16 + .36 * u; }); await m.tween(300, u => { H.g.rotation.x = .2 * (1 - u); }); st.shut = 0; await Promise.all([s1, ...gone]);
      const s2 = m.say(T.legs); s2.catch(() => {}); G.sfx('star'); note(200, .4, 'triangle', .2, 700); await ease(st, 'legs', 1, 450); await H.move(H.x, 0, H.z, 450, 1.4); G.sfx('pop'); await H.move(H.x, 0, H.z, 450, 1.4); await s2;

      // đi theo ngôi nhà biết đi tới nhà ga
      const way = [[B.x - 17, B.z + 7.6], [R.x + 14, R.z + 7.6], [R.x, R.z]]; free(); chase = { x: P.x, z: P.z, y: 3.4, yaw: 0, dist: 21, pitch: .42 }; m.shot(chase);
      for (let i = 0; i < 3; i++) { const [x, z] = way[i], run = hops(x, z, [4, 4, 3][i], 430, 2.2); run.catch(() => {}); await m.go(i < 2 ? { x: x + 4.4, z: z + 3 } : { x: x + 4, z: z + 9 }, { say: i ? undefined : T.follow, icon: '🏠', r: 4 }); await run; } chase = null; m.shot(null);

      // 3. nhặt hai khối tam giác; mỗi khối thành một cái tai
      let e = 0; const pk = [PINK, PINK2];
      await m.collect({ key: 'find-triangles', label: 'Find the triangles', at: 'train', items: ['triangle', 'triangle', 'circle', 'square'].map(k => ({ ok: k === 'triangle', k, build: p => p.part(0, 1.35, -.9, q => { shape(q, k, pk[0]); inner(q, k, pk[1], .66, .94); }, (g, t) => { g.rotation.y = sin(t * 1.5) * .25; g.position.y = 1.35 + Math.abs(sin(t * 2.4)) * .2; }) })), spots: [[-8.4, 5.6], [-4.6, 9.2], [4.6, 9.2], [8.4, 5.6]].map(q => at(...q, R)), shot: { ...at(0, 4.8, R), y: 3.4, yaw: 0, dist: 23, pitch: .42 },
        ask: finds('triangle'), explain: o => a(o.k), found: async () => { const i = e++, say = m.say(num(e, 'triangle')); say.catch(() => {}); G.sfx('star'); const r = m.prop(p => { shape(p, 'triangle', PINK); inner(p, 'triangle', PINK2, .66, .94); }, P.x, 3, P.z, { shadow: false }); await r.move(H.x + (i ? 1.35 : -1.35), crown(st) + 1, H.z, 850, 3); r.remove(); st.ear[i] = 1; G.sfx('pop'); await say; } });
      lock(); cam(0, 2, 5.4, 18, .2, R); spot(at(6, 8, R)); await stand(-4.6, 7.4, R); P.yaw = PI * .8; meow(); await ease(st, 'cat', 1, 500); happy = true; await m.say(T.ears); happy = false;

      // nhà mèo cõng hai bé về công trường
      const eye = { ...at(0, 3, R), y: 6.9, yaw: 0, dist: 20, pitch: .2 }, p0 = { x: P.x, z: P.z }, a0 = C.hero.a.root.position, lift = u => { a0.set(p0.x + (H.x - .42 - p0.x) * u, (crown(st) + .3) * u + sin(u * PI) * 2.6, p0.z + (H.z + .9 - p0.z) * u); };
      let ju = 0; const jump = () => lift(ju); C.W.ticks.add(jump); m.clean(() => C.W.ticks.delete(jump)); G.sfx('pop'); await m.tween(750, u => { ju = u; }); C.W.ticks.delete(jump); spot(null); riding = eye; m.shot(eye); P.anim = 'cheer'; const s3 = m.say(T.ride); s3.catch(() => {});
      await hops(R.x + 15, R.z + 7.6, 3, 560, 2.4, .3); await hops(B.x - 15, B.z + 7.6, 3, 560, 2.4, .3); await hops(home.x, home.z, 3, 560, 2.4, .3); await s3; riding = false; P.anim = 'idle'; { const q = at(0, 11); C.tp(q.x, q.z); } G.sfx('star'); m.shot(null);

      // 4. thả khối vào đúng lỗ thì cửa mở
      const kc = paint[4], hold = () => m.carry({ build: p => p.at(0, .75, 0, 0, q => block(q, kEnd, kc), .85) }) || (P.held.front = true), kNo = pick(KIND.filter(k => k !== kEnd));
      const board = (k, ok) => { const o = { ok, k, y: 3.4 }; o.build = p => { p.soft(0, .15, -1.5, 3.4, 4.5, .7, '#45b5c4', { b: .25 }); for (const s of [-1, 1]) for (const y of [.5, 4.3]) p.ball(s * 1.38, y, -1.12, .13, '#ffd23f', { seg: 6 }); p.at(0, 2.85, -1.12, 0, q => hole(q, k, 0, 1.12)); p.part(0, 0, 0, () => {}, g => { o.w = g.parent.position; }); }; return o; };
      lock(); hold();
      const into = o => ({ x: o.w.x, y: 2.85, z: o.w.z - .9 }), top2 = () => ({ x: P.x, y: 3.2, z: P.z });
      await m.choose({ key: 'where-' + kEnd, label: `Where does the ${kEnd} go?`, gap: 9.4, shot: { y: 3.8, dist: 19, pitch: .32 }, options: [board(kEnd, true), board(kNo, false)], ask: where(kEnd),
        explain: async o => { m.carry(null); const f = top2(), r = fly(kEnd, kc, f, .85); await bonk(r, into(o)); await Promise.all([r.move(f.x, f.y, f.z, 600, 2), m.say(a(o.k))]); r.remove(); hold(); },
        after: async o => { m.carry(null); const r = fly(kEnd, kc, top2(), .85), q = into(o); G.sfx('star'); await r.move(q.x, q.y, q.z + .5, 600, 1.8); await m.tween(420, u => { r.g.position.z = q.z + .5 - u * 1.4; }); r.remove(); G.sfx('correct'); note(520, .2, 'triangle', .2, 1040); } });

      // kết: cửa mở, ba mèo con nhảy ra, cả nhà nhún nhảy
      lock(); cam(0, 4, 4, 19, .24); spot(at(7.6, 7)); await stand(-7.2, 7); P.yaw = PI * .75; const s4 = m.say(T.open); s4.catch(() => {}); await ease(st, 'door', 1, 500); G.sfx('pop');
      const FURS = [['#ffffff', '#e9e2f2'], ['#8d8fa8', '#6f718c'], ['#ffc861', '#f0a63a']], goal = [[-3.1, 5], [3.1, 5], [0, 6]];
      for (let i = 0; i < 3; i++) { const r = m.prop(p => kitten(p, ...FURS[i]), H.x, .9, H.z + 1.7, { s: 1.25 }), q = at(...goal[i]); meow(700 + i * 130); await r.move(q.x, 0, q.z, 620, 2); kits.push(r); G.sfx('pop'); } await s4;
      happy = true; P.yaw = 0; m.carry({ build: helmet }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(T.hat);
    },
    lines: () => [...Object.values(T), ...KIND.flatMap(k => [find(k), finds(k), a(k), where(k), num(1, k), num(2, k), num(3, k)])] });
})();

