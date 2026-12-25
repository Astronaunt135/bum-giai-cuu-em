// Nhiệm vụ Bean: Người giữ thú nhí. Gió thổi bung cổng, thú con đi chơi hết: gom đàn thú, lái xe tới tiệm kem tìm sư tử con, dẫn bạn về nhà, và… khỉ con trốn ở đâu thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', ORANGE = '#ff9f43', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- thú con: cao khoảng 2.3, mặt quay về nam, vẽ quanh gốc
  const eyes = (p, y, z, dx = .27, r = .13) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + .04, y + .05, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx = .46) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .13, '#ff9fb2', { seg: 6, sz: .5 }); };
  const feet = (p, c, dx = .34) => { for (const s of [-1, 1]) for (const z of [-.3, .34]) p.cyl(s * dx, 0, z, .2, .5, c, { seg: 8 }); };
  const smile = (p, y, z) => p.box(0, y, z, .26, .05, .05, '#a8434f');
  const HEAD = {
    lion(p) {
      for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * .78, sin(a) * .76, -.12, .33, i % 2 ? '#c9601f' : '#e8802c', { seg: 7 }); }
      p.ball(0, 0, -.35, .8, '#c9601f', { seg: 10 }); p.ball(0, 0, 0, .74, '#ffc94d', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .55, .72, .12, .2, '#ffc94d', { seg: 8 }); p.ball(s * .14, -.2, .64, .2, '#fff3df', { seg: 8, sy: .8 }); }
      p.ball(0, -.06, .8, .12, '#7a3b1d', { seg: 7, sy: .75 }); eyes(p, .14, .66); cheeks(p, -.12, .58, .5); smile(p, -.38, .74);
    },
    elephant(p) {
      const c = '#9db4d8'; p.ball(0, 0, 0, .74, c, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .95, .05, -.1, .62, c, { seg: 10, sz: .2, ry: -s * .3 }); p.ball(s * .97, .03, .03, .42, '#ffb9c9', { seg: 9, sz: .14, ry: -s * .3 }); }
      [[-.1, .72, .24], [-.34, .92, .22], [-.56, 1.1, .2], [-.6, 1.34, .19], [-.42, 1.5, .18]].forEach(([y, z, r]) => p.ball(0, y, z, r, c, { seg: 8 })); eyes(p, .2, .64, .32); cheeks(p, -.1, .58, .46);
    },
    penguin(p) {
      p.ball(0, 0, 0, .7, '#2f3b63', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .22, .02, .24, .46, '#ffffff', { seg: 10 }); p.ball(0, -.2, .26, .5, '#ffffff', { seg: 10, sy: .8 });
      eyes(p, .1, .68, .24, .12); cheeks(p, -.16, .62, .44); p.cone(0, -.06, .66, .17, .42, ORANGE, { seg: 6, rx: PI / 2 });
    },
    cow(p) {
      p.ball(0, 0, 0, .72, '#ffffff', { seg: 14 }); p.ball(.34, .28, .32, .4, '#4a3a3a', { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .82, .16, -.05, .27, s > 0 ? '#4a3a3a' : '#ffffff', { seg: 8, sy: .6, sz: .5 }); p.cone(s * .38, .56, 0, .13, .42, '#f3dca6', { seg: 6, rz: -s * .3 }); p.ball(s * .16, -.24, .92, .06, '#b4516b', { seg: 5 }); }
      p.ball(0, -.28, .5, .46, '#ffb3c4', { seg: 10, sy: .7 }); for (const s of [-1, 1]) p.ball(s * .27, .14, .64, .17, '#ffffff', { seg: 8, sz: .6 }); eyes(p, .14, .72);
    },
    pig(p) {
      const c = '#ff9fbd'; p.ball(0, 0, 0, .74, c, { seg: 14 }); for (const s of [-1, 1]) { p.cone(s * .42, .5, .05, .24, .42, '#ff7fa6', { seg: 4, rz: -s * .35 }); p.ball(s * .1, -.1, .98, .055, '#a83a60', { seg: 5 }); }
      p.cyl(0, -.1, .6, .28, .34, '#ff7fa6', { seg: 10, rx: PI / 2 }); eyes(p, .2, .64, .3); smile(p, -.46, .6);
    },
    frog(p) {
      const c = '#6fd04f'; p.ball(0, -.08, 0, .78, c, { seg: 14, sy: .8 }); for (const s of [-1, 1]) { p.ball(s * .4, .5, .1, .3, c, { seg: 9 }); p.ball(s * .4, .53, .26, .22, '#ffffff', { seg: 8 }); p.ball(s * .4, .53, .43, .11, INK, { seg: 7 }); }
      p.box(0, -.26, .72, .66, .06, .06, '#a8434f'); cheeks(p, -.12, .6, .52);
    },
    monkey(p) {
      const f = '#9a6238', k = '#f6d3a8'; p.ball(0, 0, 0, .7, f, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .74, .04, 0, .28, f, { seg: 8, sz: .5 }); p.ball(s * .76, .04, .09, .18, k, { seg: 7, sz: .5 }); p.ball(s * .2, .12, .36, .36, k, { seg: 8 }); }
      p.ball(0, -.22, .36, .44, k, { seg: 10, sy: .76 }); eyes(p, .12, .7, .2); p.ball(0, -.08, .78, .07, f, { seg: 5 }); smile(p, -.3, .77); p.cone(0, .58, 0, .16, .34, f, { seg: 5 });
    },
  };
  const COAT = { lion: ['#ffc94d', '#fff0c4'], elephant: ['#9db4d8', '#c7d6ee'], cow: ['#ffffff', '#ffe3ea'], pig: ['#ff9fbd', '#ffd0df'], frog: ['#6fd04f', '#d9f7b8'], monkey: ['#9a6238', '#f6d3a8'] };
  const head = (p, k, x, y, z, s) => p.at(x, y, z, 0, HEAD[k], s);
  const beast = (p, k) => {
    if (k === 'penguin') { p.ball(0, .82, 0, .66, '#2f3b63', { seg: 12, sy: 1.15 }); p.ball(0, .76, .2, .53, '#ffffff', { seg: 10, sy: 1.15 }); for (const s of [-1, 1]) { p.ball(s * .27, .1, .28, .25, ORANGE, { seg: 7, sy: .45, sz: 1.4 }); p.ball(s * .7, .85, 0, .18, '#2f3b63', { seg: 7, sy: 2.5, rz: s * .55 }); } p.cyl(0, 1.24, 0, .58, .22, '#ff7a6b', { seg: 12, r2: .5 }); return head(p, k, 0, 1.8, .06, .92); }
    const [c, b] = COAT[k]; feet(p, k === 'cow' ? '#4a3a3a' : c); p.ball(0, .8, -.05, .62, c, { seg: 12, sz: 1.12 }); p.ball(0, .74, .3, .42, b, { seg: 9 });
    if (k === 'cow') p.ball(-.42, .95, -.2, .3, '#4a3a3a', { seg: 7 });
    if (k === 'lion') { p.ball(0, .95, -.95, .1, c, { seg: 6, sz: 3 }); p.ball(0, 1.02, -1.3, .22, '#c9601f', { seg: 7 }); }
    if (k === 'monkey') for (const [y, z] of [[.6, -.75], [.6, -1], [.8, -1.18], [1.05, -1.2], [1.25, -1.05]]) p.ball(0, y, z, .12, c, { seg: 6 });
    head(p, k, 0, 1.72, .22, .95);
  };
  const cream = (p, x, y, z, c) => { p.cone(x, y + .62, z, .26, .62, '#e0a050', { seg: 8, rx: PI }); p.ball(x, y + .72, z, .31, c, { seg: 9 }); p.ball(x, y + 1.08, z, .23, '#fff3df', { seg: 8 }); p.ball(x, y + 1.32, z, .09, '#ff4d5e', { seg: 6 }); };
  // nhà của thú: mặt bạn thú thật to trên nóc
  const HOUSE = { lion: ['#ffe2a0', '#e8802c'], elephant: ['#d7e4fa', '#6f8fc9'], penguin: ['#e8f8ff', '#5fb4e8'] };
  const house = (p, k) => { const [w, r] = HOUSE[k]; p.box(0, 0, 0, 3.7, .25, 3, '#cfc6b8'); p.box(0, .2, 0, 3.3, 2.2, 2.5, w); p.roof(0, 2.4, 0, 3.9, 1.5, 3.1, r); p.cyl(0, 1.2, 1.1, .85, .24, '#6b4a35', { seg: 18, rx: PI / 2 }); p.box(0, .2, 1.23, 1.7, 1.05, .22, '#6b4a35'); for (const s of [-1, 1]) p.ball(s * 1.45, .4, 1.4, .3, '#6cc95a', { seg: 7 }); head(p, k, 0, 3.65, .95, 1.35); };
  const banana = p => { for (const [z, y, k] of [[-.22, .25, 1], [.22, 0, .95]]) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * k, 1.3 + y - cos(a) * k * .9, z, (.34 - Math.abs(i - 4) * .045) * k, i === 0 ? '#8a6a2f' : i === 8 ? '#a8c34a' : '#ffdc35', { seg: 8 }); } };
  // thẻ dấu chân nằm thấp dưới bệ để không che thú; chạm vào chính con thú là đi tới
  const paw = (y, top) => { const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; };
  const THING = {
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .8, 0, .75, '#3fa9f5', { seg: 14 }); p.ball(0, .8, 0, .765, '#ffffff', { seg: 14, sy: .3 }); } },
    apple: { t: EN('An apple.'), b: p => { for (const s of [-1, 1]) p.ball(s * .2, .75, 0, .62, '#f0382e', { seg: 12 }); p.cyl(0, 1.25, 0, .07, .4, '#6b4a35', { seg: 5 }); p.ball(.28, 1.55, 0, .26, '#5cc54a', { seg: 7, sy: .4 }); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .6, .85, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .63, .22, '#ffd23f', { seg: 16 }); } },
  };
  const VISIT = { cow: EN('A cow.'), pig: EN('A pig.'), frog: EN('A frog.') };
  const HERD = {
    penguin: { ask: EN('Find the penguins!'), one: EN('A penguin!'), after: 'Ùm! Các bạn cánh cụt về hồ bơi rồi!', to: [[8.6, -5.9], [10.2, -6.2], [10.9, -7.5]], look: [9.6, -6.2] },
    elephant: { ask: EN('Find the elephants!'), one: EN('An elephant!'), after: 'Ùm! Các bạn voi con về hồ tắm rồi!', to: [[-10.4, -6.4], [-9, -5.7], [-8.8, -7.6]], look: [-9.4, -6.2] },
  };
  const HOME = { lion: EN("The lion's house."), penguin: EN("The penguin's house."), elephant: EN("The elephant's house.") };
  const T = {
    car: 'Sư tử con đi ăn kem rồi. Con lên xe đi tìm nhé.', lion: EN('Where is the lion?'), yes: EN('The lion!'), nose: 'Sư tử con ăn kem dính cả lên mũi!',
    hop: 'Hi hi, bạn nào vừa nhảy lên đầu con thế?', back: 'Con dẫn sư tử con về sở thú nhé.', home: EN('Take the lion home!'),
    miss: 'Ơ, anh còn thiếu một bạn!', monkey: EN('Where is the monkey?'), aha: 'A ha! Khỉ ngồi trên đầu con! Khỉ đòi ăn chuối kìa.', ban: EN('Find the bananas!'), one: EN('A banana!'), yum: 'Măm măm! Khỉ con no bụng rồi.', top: 'Hấp! Khỉ con nhảy lên lưng bác hươu cao cổ!',
  };

  C.mission({ id: 'bzoo', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Người giữ thú nhí', icon: '🦁', giver: 'nzoo', levels: 1, total: 4,
    story: h => [`${h} ơi, gió thổi bung cổng rồi!`, 'Thú con chạy đi chơi hết. Con giúp anh tìm nhé?'], end: 'Thú con về đủ rồi. Tặng người giữ thú nhí cúp vàng!',
    steps: async m => {
      const P = C.player, Z = C.blocks.zoo, I = C.blocks.icecream, at = (x, z) => ({ x: Z.x + x, z: Z.z + z });
      // ---- đoàn thú đi theo sau bé, đúng đường bé vừa đi
      const line = [], trail = [], dance = []; let last = C.now;
      const tick = now => {
        const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || Math.hypot(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); trail.length > 120 && trail.pop(); }
        line.forEach((r, i) => { let need = 3.1 + i * 1.9, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (need > 0) a = null;
          const g = r.g.position, dx = a ? a.x - g.x : 0, dz = a ? a.z - g.z : 0, d = Math.hypot(dx, dz), go = d > .3; if (d > 25) { g.x = a.x; g.z = a.z; } else if (go) { const s = Math.min(d, Math.max(4, d * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } else if (P.v < .5) r.g.rotation.y *= 1 - Math.min(1, dt * 4);
          g.y = .14 + (go ? Math.abs(sin(now * 9 + i)) * .35 : 0); });
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 3.4 + i * .8)) * .55; r.g.rotation.y = sin(now * 1.7 + i) * .35; });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const join = (k, x, z, s) => { const r = m.prop(p => beast(p, k), x, 0, z, { s }); line.push(r); return r; };
      const bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));               // chỗ đứng của bạn đi cùng, để không che cảnh
      const leave = r => { const i = line.indexOf(r); if (i >= 0) line.splice(i, 1); r.x = r.g.position.x; r.z = r.g.position.z; r.y0 = .14; r.g.rotation.y = 0; return r; };

      // 1. gom đàn thú ở sân sở thú
      const hk = pick(['penguin', 'elephant']), H = HERD[hk], v1 = pick(Object.keys(VISIT)), v2 = pick(Object.keys(VISIT).filter(k => k !== v1));
      await m.collect({ key: 'find-' + hk, label: `Find the ${hk}s`, items: [0, 1, 2].map(() => ({ ok: true, build: p => beast(p, hk) })).concat({ ok: false, k: v1, build: p => beast(p, v1) }), ask: H.ask, found: () => { join(hk, P.x, P.z - .6, .85); return m.say(H.one); }, explain: o => VISIT[o.k] });
      C.freeze(true); m.shot({ ...at(...H.look), y: 1.6, yaw: 0, dist: 15, pitch: .5 }); const herd = line.slice(); await m.nap(500);
      await Promise.all(herd.map(async (r, i) => { await m.nap(i * 350); leave(r); const q = at(...H.to[i]); await r.move(q.x, .1, q.z, 1100, 4); G.sfx('pop'); dance.push(r); })); await m.say(H.after);

      // 2. lái xe tới tiệm kem, tìm sư tử con
      m.shot(null); C.freeze(false); await m.ride('buggy', { say: T.car }); await m.go('icecream', { icon: '🍦' }); const jeep = P.car; m.unride(); if (jeep) { const a = jeep.x, b = jeep.z; await m.tween(700, u => { jeep.x = a + (I.x + 9.5 - a) * u; jeep.z = b + (I.z + 14 - b) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 2, jeep.z); }); } const who = C.who('nicecream') ? 'nicecream' : undefined;
      const eat = (k, c) => p => p.at(0, 0, -2.1, 0, q => { beast(q, k); cream(q, .85, .55, .75, c); }, 1.25);
      await m.choose({ key: 'where-lion', label: 'Where is the lion?', at: 'icecream', options: [{ ok: true, ...paw(2, 175), build: eat('lion', '#ff8fb8') }, { ok: false, k: v2, ...paw(2, 175), build: eat(v2, '#8fd3ff') }], ask: T.lion, explain: o => VISIT[o.k], after: T.yes });
      const sd = P.x < I.x ? -1 : 1, lion = join('lion', P.x + sd * 2.8, P.z, 1.05); line.pop(); bum({ x: P.x - sd * 2.8, z: P.z + .4 }); C.freeze(true); P.yaw = 0; m.shot({ x: P.x, z: P.z, y: 2, yaw: 0, dist: 11, pitch: .38 }); await m.say(T.nose, who);
      // khỉ con từ trên cây nhảy lên đầu bé
      const kid = m.prop(p => beast(p, 'monkey'), P.x + 6, 5, P.z - 4, { s: .75, shadow: false }); await kid.move(P.x, 2.6, P.z, 900, 3); kid.remove(); G.sfx('pop'); const ride = p => p.at(0, 0, 0, 0, q => beast(q, 'monkey'), .75); m.carry({ build: ride }); await m.say(T.hop, who);

      // 3. dẫn sư tử con về đúng nhà
      m.shot(null); C.freeze(false); bum(null); line.push(lion); const other = pick(['penguin', 'elephant']), side = pick([-1, 1]); m.prop(p => house(p, 'lion'), Z.x + side * 6, 0, Z.z - 1.2, { shadow: false }); m.prop(p => house(p, other), Z.x - side * 6, 0, Z.z - 1.2, { shadow: false });
      await m.go('zoo', { say: T.back, icon: '🦁' }); C.freeze(true); m.shot({ ...at(0, 2.6), y: 2.4, yaw: 0, dist: 20, pitch: .46 }); const mid = at(0, 9.5); if (C.auto && C.auto !== 'walk') C.tp(mid.x, mid.z); else await m.walk(mid.x, mid.z);
      const door = s => ({ ...paw(3.6, 190), at: at(s * 6, 3.6) });
      await m.choose({ key: 'home-lion', label: 'Take the lion home', options: [{ ok: true, k: 'lion', ...door(side) }, { ok: false, k: other, ...door(-side) }], ask: T.home, explain: o => HOME[o.k], after: HOME.lion });
      C.freeze(true); const hd = at(side * 6, 1.3); m.shot({ x: hd.x, z: hd.z, y: 2, yaw: 0, dist: 13, pitch: .4 }); leave(lion); await lion.move(hd.x, 0, hd.z, 900, 2.5); G.sfx('star'); dance.push(lion); await m.nap(900);

      // 4. còn thiếu khỉ con… đang ngồi ngay trên đầu bé
      await m.say(T.miss); const mid2 = at(0, 9.5); bum({ x: mid2.x + 3, z: mid2.z }); m.shot({ ...mid2, y: 2.9, yaw: 0, dist: 10, pitch: .3 }); if (C.auto && C.auto !== 'walk') C.tp(mid2.x, mid2.z); else await m.walk(mid2.x, mid2.z); P.yaw = 0; await m.say(T.monkey); await m.nap(700); G.sfx('star'); await m.say(T.aha); m.shot(null); C.freeze(false); bum(null);
      const b = pick(Object.keys(THING));
      await m.collect({ key: 'find-banana', label: 'Find the bananas', at: 'zoo', items: [0, 1, 2].map(() => ({ ok: true, build: banana })).concat({ ok: false, k: b, build: THING[b].b }), ask: T.ban, found: () => m.say(T.one), explain: o => THING[o.k].t, after: T.yum });
      // kết: khỉ nhảy lên lưng hươu cao cổ, bóng bay, cúp vàng
      C.freeze(true); const end = at(0, 4); bum({ x: end.x + 3, z: end.z }); if (C.auto && C.auto !== 'walk') C.tp(end.x, end.z); else await m.walk(end.x, end.z); P.yaw = 0; m.carry(null); m.shot({ ...at(0, 1), y: 4.6, yaw: 0, dist: 27, pitch: .27 });
      const k2 = m.prop(ride, P.x, 2.5, P.z, { shadow: false }), hs = at(-.6, -4.2); await Promise.all([k2.move(hs.x, 7.9, hs.z, 1300, 5), m.tween(1300, u => k2.g.scale.setScalar(1 + u * .9))]); dance.push(k2); G.sfx('star'); await m.say(T.top);
      const col = ['#ff5d6e', '#ffd23f', '#5fc9f3', '#7ed957', '#b48cff', ORANGE], arch = m.prop(p => { for (let i = 0; i < 15; i++) { const a = PI * i / 14; p.ball(cos(a) * 9.2, sin(a) * 6.4 + .6, 0, .72, col[i % 6], { seg: 9, sy: 1.15 }); } }, Z.x, -8, Z.z + .9, { shadow: false }); await arch.move(Z.x, 0, Z.z + .9, 900);
      m.carry({ build: p => { const g = '#ffcf33'; p.cyl(0, 0, 0, .5, .2, '#7a4a2b', { seg: 12 }); p.cyl(0, .2, 0, .14, .4, g, { seg: 8 }); p.cyl(0, .55, 0, .25, .85, g, { seg: 14, r2: .65, top: '#fff0a0' }); for (const s of [-1, 1]) p.ring(s * .68, 1.02, 0, .25, .07, g, { seg: 10 }); p.ball(0, .95, .5, .17, '#8a4b1d', { seg: 8, sz: .5 }); for (let i = -1; i < 2; i++) p.ball(i * .17, 1.2 - Math.abs(i) * .05, .56, .08, '#8a4b1d', { seg: 6, sz: .5 }); } }); G.sfx('win');
    },
    lines: () => [...Object.values(T), ...Object.values(VISIT), ...Object.values(HOME), ...Object.values(THING).map(x => x.t), ...Object.values(HERD).flatMap(x => [x.ask, x.one, x.after])] });
})();


// Nhiệm vụ Bean (thay trò be_bears): Thợ chuyển nhà của ba con gấu. Bố to, mẹ vừa, con nhỏ trốn trong thùng giấy, bát lẫn lộn trên cỏ, gấu bố ngồi thùng xe tải sang nhà mới,
// ba chiếc ghế, ba chiếc giường… và cái chăn trên giường nhỏ sao lại biết ngáy thế nhỉ? Giữ thứ tự truyện: gia đình, bát, ghế, giường, ngủ.
// Chỉ dạy một điều: to, vừa, nhỏ. Mức 1 hai lựa chọn to và nhỏ, mức 2 đủ ba cỡ, mức 3 ba cỡ gần nhau hơn. Câu "middle-sized" mức nào cũng có đủ ba cỡ cạnh nhau, cỡ vừa đứng giữa, để chỉ hiểu một cách.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', WHITE = '#ffffff', RED = '#e8473f', SUN = '#ffd23f', PINK = '#ff9fb2', TILT = -1.15;
  const KEY = ['papa', 'mama', 'baby'], FUR = { papa: ['#8c97b0', '#dfe5f0'], mama: ['#d9785f', '#ffd9c4'], baby: ['#ffe3a1', '#fff7dc'] };
  const SIZE = [[1.95, 1.3, .82], [1.95, 1.36, .9], [1.95, 1.44, 1.02]];                       // cỡ bố, mẹ, con theo mức

  // ---------- hình vẽ. Đồ của ba gấu cùng một kiểu, chỉ khác cỡ. Gốc ở chân, mặt quay về nam
  const heart = (p, x, y, z, a, c, d = .12) => { const k = a / 2 * Math.SQRT1_2; p.box(x + k, y - k, z, a, a, d, c, { rz: PI / 4, flat: 1 }); for (const s of [-1, 1]) p.cyl(x + s * k, y + k, z - d / 2, a / 2, d, c, { rx: PI / 2, seg: 10, flat: 1 }); };
  const lids = (p, y, z, dx) => { for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) p.box(s * dx + i * .038, y - .06 + i * i * .009, z - abs(i) * .008, .056, .056, .05, INK, { flat: 1, rz: Math.atan(i * .47) }); };
  const looks = (p, y, z, dx) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, .1, INK, { seg: 8 }); p.ball(s * dx + .03, y + .04, z + .08, .036, WHITE, { seg: 5 }); } };
  const bear = (p, k, st) => {                                                                  // cao 2,6. st: { joy, sit, sleep, lie }: nằm trong chăn (lie) thì giấu tay và mũ
    const [F, L] = FUR[k]; p.ball(0, .98, 0, .68, F, { seg: 12, sy: 1.02, sz: .92 }); p.ball(0, .95, .3, .47, L, { seg: 9, sz: .85 });
    p.ball(0, 1.95, .02, .68, F, { seg: 14, sy: .93 }); for (const s of [-1, 1]) { p.ball(s * .52, 2.4, -.04, .25, F, { seg: 8, sz: .6 }); p.ball(s * .52, 2.4, .09, .15, k === 'baby' ? '#ffc48a' : L, { seg: 7, sz: .5 }); p.ball(s * .43, 1.78, .5, .12, PINK, { seg: 6, sz: .5 }); }
    p.ball(0, 1.76, .5, .29, L, { seg: 9, sy: .78 }); p.ball(0, 1.87, .76, .1, INK, { seg: 6, sy: .75 }); for (let i = -3; i <= 3; i++) p.box(i * .045, 1.66 + i * i * .009, .765, .06, .035, .04, INK, { flat: 1, rz: i * .16 });
    if (k === 'papa') p.part(0, 2.42, -.02, q => { q.cyl(0, 0, 0, .66, .08, RED, { seg: 16 }); q.cyl(0, .06, 0, .43, .42, RED, { seg: 14 }); q.cyl(0, .1, 0, .45, .12, SUN, { seg: 14 }); }, g => { g.visible = !st.lie; });
    if (k === 'mama') { p.cyl(0, 1.3, 0, .6, .2, '#a45bdc', { seg: 14, r2: .5 }); for (const s of [-1, 1]) p.cone(s * .38, 1.33, .58, .19, .4, '#a45bdc', { seg: 7, rz: s * PI / 2 }); for (const s of [-1, 1]) p.cone(.36 + s * .34, 2.52, .3, .19, .36, '#a45bdc', { seg: 7, rz: s * PI / 2 }); p.ball(.36, 2.52, .34, .1, '#ffe27a', { seg: 6 }); }
    if (k === 'baby') { p.ball(0, .8, 0, .71, '#5fcf8e', { seg: 12, sy: .8, sz: .95 }); for (const s of [-1, 1]) p.box(s * .3, 1.1, .5, .13, .3, .1, '#5fcf8e', { rx: -.4 }); heart(p, 0, .86, .68, .24, WHITE); }
    p.part(0, 1.98, .58, q => looks(q, .04, .02, .25), g => { g.visible = !st.sleep; }); p.part(0, 1.98, .6, q => lids(q, 0, .04, .25), g => { g.visible = !!st.sleep; });
    p.part(0, .55, 0, q => { for (const s of [-1, 1]) { q.ball(s * .33, -.14, 0, .32, k === 'baby' ? '#5fcf8e' : F, { seg: 8, sy: 1.1 }); q.ball(s * .35, -.36, .16, .3, F, { seg: 8, sy: .65, sz: 1.25 }); q.ball(s * .35, -.36, .5, .16, L, { seg: 6, sz: .4 }); } }, g => { g.rotation.x = st.sit ? -1.35 : 0; g.position.z = st.sit ? .25 : 0; });
    for (const s of [-1, 1]) p.part(s * .55, 1.3, .1, q => { q.ball(s * .1, -.34, .05, .22, F, { seg: 8, sy: 1.9 }); q.ball(s * .12, -.68, .08, .2, F, { seg: 7 }); }, (g, t) => { g.visible = !st.lie; g.rotation.z = s * (st.joy ? 2.45 + sin(t * 11) * .25 : .38 + sin(t * 2) * .05); });
  };
  const girl = (p, st) => {                                                                     // cao 2,5: tóc vàng, nơ đỏ, váy xanh
    const H = '#ffcb3d', S = '#ffd9b0'; for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .1, .6, S, { seg: 7 }); p.ball(s * .2, .1, .1, .17, RED, { seg: 7, sy: .7, sz: 1.4 }); }
    p.cyl(0, .5, 0, .66, .95, '#4fb4ea', { seg: 14, r2: .3 }); p.ball(0, 1.3, .3, .1, WHITE, { seg: 6 }); p.ball(0, 1.92, -.12, .68, H, { seg: 11, sz: .9 }); for (const s of [-1, 1]) { p.ball(s * .58, 1.5, -.1, .26, H, { seg: 7, sy: 1.6 }); p.ball(s * .38, 1.72, .46, .1, PINK, { seg: 6, sz: .5 }); p.cone(s * .42 + .28, 2.5, .2, .24, .44, RED, { seg: 7, rz: s * PI / 2 }); }
    p.ball(0, 1.85, .08, .56, S, { seg: 12, sy: .94 }); p.ball(0, 2.22, .24, .44, H, { seg: 9, sy: .42, sz: .75 }); for (let i = -3; i <= 3; i++) p.box(i * .05, 1.58 + i * i * .011, .61, .06, .04, .04, '#b8324a', { flat: 1, rz: i * .18 }); looks(p, 1.88, .59, .2);
    for (const s of [-1, 1]) p.part(s * .32, 1.3, 0, q => { q.cyl(s * .1, -.62, 0, .1, .62, S, { seg: 7 }); q.ball(s * .1, -.66, 0, .14, S, { seg: 7 }); q.ball(s * .05, -.08, 0, .2, '#4fb4ea', { seg: 7 }); }, (g, t) => { g.rotation.z = s * (st.joy && s > 0 ? 2.4 + sin(t * 10) * .4 : .5); });
  };
  const bowl = p => { p.cyl(0, 0, 0, .42, .16, '#2f86d6', { seg: 16 }); p.cyl(0, .12, 0, .5, .78, '#5bb8f5', { seg: 20, r2: 1 }); p.cyl(0, .42, 0, .745, .2, WHITE, { seg: 20, r2: .87, flat: 1 }); p.ring(0, .9, 0, .97, .07, '#e6f5ff', { rx: PI / 2, seg: 20 }); p.cyl(0, .8, 0, .92, .08, '#ffe9b8', { seg: 20, flat: 1 }); for (const [x, z] of [[-.3, .2], [.35, .1], [0, -.35]]) p.cyl(x, .84, z, .12, .06, '#ffbf5a', { seg: 8, flat: 1 }); };
  const bowls = p => { bowl(p); p.part(0, 1.1, 0, q => { for (let i = 0; i < 6; i++) q.ball((i % 2 ? .34 : -.34) + sin(i * 1.4) * .12, i * .17, 0, .1 + i * .012, '#eef6ff', { seg: 6, flat: 1 }); }, (g, t) => { g.position.y = 1.1 + sin(t * 2) * .1; g.rotation.y = sin(t * 1.5) * .6; }); };
  const chair = p => {                                                                          // mặt ghế cao 1,05
    const O = '#ff9f43', D = '#c9702a'; for (const x of [-.72, .72]) { p.box(x, 0, .62, .26, .85, .26, D); p.box(x, 0, -.62, .26, .85, .26, D); } p.soft(0, .75, 0, 1.9, .32, 1.7, '#ff7a5a', { b: .12 });
    p.soft(0, .9, -.72, 1.9, 1.7, .26, O, { b: .1 }); p.cyl(0, 2.55, -.85, .95, .26, O, { rx: PI / 2, seg: 20, sz: 1 }); p.box(0, 1.2, -.6, 1.3, 1.2, .08, '#ffd08a'); heart(p, 0, 2.8, -.55, .55, RED, .1); for (const s of [-1, 1]) { p.soft(s * .95, 1.35, -.05, .24, .2, 1.4, D, { b: .08 }); p.box(s * .95, .9, .5, .18, .5, .18, D); }
  };
  // giường: tâm ở gốc, đầu giường phía bắc; rộng 2,2, dài 2,8, mặt nệm cao 0,64. st.lump: có người trùm chăn (0 tới 1), st.off: chăn đã bay
  const bed = (p, st) => {
    const W = '#e0a868', D = '#c98a4b'; for (const s of [-1, 1]) { p.cyl(s * 1.04, 0, -1.33, .13, 1.85, D, { seg: 8 }); p.ball(s * 1.04, 1.92, -1.33, .19, SUN, { seg: 6 }); p.cyl(s * 1.04, 0, 1.33, .13, .85, D, { seg: 8 }); p.ball(s * 1.04, .92, 1.33, .17, SUN, { seg: 6 }); }
    p.soft(0, .45, -1.33, 2, 1.25, .16, W, { b: .07 }); p.soft(0, .16, 1.33, 2, .5, .16, W, { b: .07 }); p.box(0, .2, 0, 2.05, .2, 2.6, W); p.soft(0, .34, 0, 2.04, .3, 2.56, WHITE, { b: .12 }); p.ball(0, .78, -.85, .8, '#eaf4ff', { seg: 10, sy: .3, sz: .5 });
    const V = '#8f7bff', dots = (q, y) => { for (const [x, z] of [[-.6, -.3], [.1, .2], [.7, -.25], [-.4, .6], [.6, .55]]) q.cyl(x, y, z, .13, .03, '#ffe27a', { seg: 7, flat: 1 }); };
    p.part(0, .4, .42, q => { q.soft(0, 0, 0, 2.16, .3, 1.84, V, { b: .12 }); dots(q, .29); }, g => { g.visible = !st.off; });
    p.part(0, .62, .1, q => { q.ball(0, 0, 0, .95, V, { seg: 13, sy: .8, sz: 1.12 }); for (const [x, y, z] of [[-.5, .5, .42], [.1, .68, .38], [.62, .42, .35], [-.15, .4, .9], [.4, .3, .9]]) q.ball(x, y, z, .11, '#ffe27a', { seg: 5 }); }, (g, t) => { const k = st.lump || 0; g.visible = k > .02 && !st.off; g.scale.set(.4 + .6 * k, k * (1 + sin(t * 3.2) * .13), .4 + .6 * k); });
  };
  const box = p => {                                                                            // thùng giấy hở nắp, cao 1,6: gấu bên trong lấp ló tai và mắt
    const A = '#d9a066', B = '#c48a4e'; p.box(0, 0, .86, 2, 1.6, .1, A); p.box(0, 0, -.86, 2, 1.6, .1, B); for (const s of [-1, 1]) { p.box(s, 0, 0, .1, 1.6, 1.8, B); p.box(s * 1.3, 1.46, 0, .7, .07, 1.7, '#e6b680', { rz: -s * .5 }); } p.box(0, 1.42, 1.12, 1.9, .07, .62, '#e6b680', { rx: .5 });
    p.box(0, .02, .92, .3, 1.5, .03, '#f3dfb8', { flat: 1 }); heart(p, 0, .84, .95, .5, RED, .06);
  };
  const zed = p => { const c = '#6a5af0'; for (const y of [0, .8]) p.box(0, y, 0, .95, .22, .18, c, { flat: 1 }); p.box(-.33, .06, 0, .22, 1.02, .17, c, { rz: -.66, flat: 1 }); };
  // nhà mới mở mặt trước như nhà búp bê: sàn z -1,5 tới 5,9, cao hơn lối mòn của khu
  const house = p => {
    p.box(0, 0, 2.2, 23.4, .17, 7.4, '#c98f57', { flat: 1 }); for (let i = 0; i < 7; i++) p.box(0, .02, -.8 + i, 23.2, .18, .92, i % 2 ? '#e0ad72' : '#d9a066', { flat: 1 });
    p.box(0, 0, -1.4, 23.6, 5.6, .3, '#fff0d2'); for (let i = 0; i < 12; i++) p.box(-10.7 + i * 1.945, .3, -1.23, .8, 5.2, .04, '#ffe2ae', { flat: 1 }); p.box(0, .05, -1.18, 23.4, .4, .12, '#c98a4b');
    for (const s of [-1, 1]) { p.box(s * 11.7, 0, 1.4, .3, 2.1, 5.6, '#ffe2ae'); p.box(s * 11.7, 2.1, 1.4, .42, .18, 5.7, '#c98a4b'); }
    p.roof(0, 5.5, -1.4, 26, 4.4, 1, '#ef5b4c'); p.roof(0, 5.55, -1.32, 20.5, 3.2, 1.02, '#fff7e6', { flat: 1 }); heart(p, 0, 7.05, -.78, 1.1, '#ff5d7a', .14);
    p.box(3.5, 2.6, -1.2, 3, 2.3, .12, '#a8713f'); p.box(3.5, 2.75, -1.14, 2.7, 2, .1, '#3d4f9e', { flat: 1 }); p.ball(3.9, 4, -1.08, .5, '#ffe27a', { seg: 10, sz: .15, flat: 1 }); for (const [x, y] of [[2.6, 4.3], [2.9, 3.2], [4.5, 3.1]]) p.ball(x, y, -1.08, .09, WHITE, { seg: 5, flat: 1 }); p.box(3.5, 2.75, -1.05, .12, 2, .08, '#a8713f'); p.box(3.5, 3.7, -1.05, 2.7, .12, .08, '#a8713f');
    p.box(-3.5, 2.7, -1.2, 2.6, 2.1, .1, SUN); p.box(-3.5, 2.82, -1.14, 2.3, 1.86, .1, '#bfeaff', { flat: 1 }); [[-4, .5, 'papa'], [-3.25, .36, 'mama'], [-2.7, .24, 'baby']].forEach(([x, r, k]) => { const c = FUR[k][0]; p.ball(x, 2.85 + r * 1.2, -1, r, c, { seg: 8, sz: .25 }); for (const s of [-1, 1]) { p.ball(x + s * r * .75, 2.85 + r * 1.95, -1, r * .35, c, { seg: 5, sz: .4 }); p.ball(x + s * r * .35, 2.85 + r * 1.3, -.88, r * .14, INK, { seg: 5 }); } });
  };
  const ears = p => { p.ball(0, .1, 0, .84, '#d9785f', { seg: 14, sy: .62 }); for (const s of [-1, 1]) { p.ball(s * .62, .62, 0, .36, '#d9785f', { seg: 10, sz: .55 }); p.ball(s * .62, .62, .16, .21, '#ffd9c4', { seg: 8, sz: .4 }); } heart(p, 0, .3, .78, .3, SUN, .12); };

  // ---------- lời của trò cũ, giữ nguyên văn: [câu kể, câu hỏi, lời khi đúng, câu khi đúng]
  const Q = {
    family: ['Nhà gấu có ba con: bố to, mẹ vừa, con nhỏ.', EN('Where is the big bear?'), EN('The big bear!'), 'Gấu bố to ra chào con đấy.'],
    bowl: ['Gấu con đói bụng, tìm cái bát nhỏ.', EN('Where is the small bowl?'), EN('The small bowl!'), 'Gấu con nhỏ, ăn cháo bát nhỏ.'],
    chair: ['Gấu bố mỏi chân, tìm cái ghế to.', EN('Where is the big chair?'), EN('The big chair!'), 'Gấu bố to, ngồi ghế to.'],
    bed: ['Gấu mẹ buồn ngủ, tìm cái giường vừa.', EN('Where is the middle-sized bed?'), EN('The middle-sized bed!'), 'Gấu mẹ nằm giường vừa, không to, không nhỏ.'],
    sleep: ['Gấu con đi ngủ, mà giường nhỏ có ai nằm rồi.', EN('Who is in the small bed?'), EN('Goodbye, three bears!'), 'Cô bé nói: Cháu xin lỗi ạ, cháu chào cả nhà gấu ạ!'],
  };
  const WHO = { papa: 'Đây là gấu bố.', mama: 'Đây là gấu mẹ.', baby: 'Đây là gấu con.' }, CO = { papa: ['big', 'to'], mama: ['middle-sized', 'vừa'], baby: ['small', 'nhỏ'] }, VN = { bowl: 'Bát', chair: 'Ghế', bed: 'Giường' };
  const noBear = k => [EN(`This bear is ${CO[k][0]}.`), WHO[k]], no = (w, k) => [EN(`This ${w} is ${CO[k][0]}.`), `${VN[w]} này ${CO[k][1]}.`], TRUCK = 'Con lên xe tải nhé.';

  C.mission({ id: 'c_be_bears', thay: 'be_bears', kid: 'bean', area: 'toan', skill: 'toan.be_bacco', title: 'Ba gấu dọn nhà', icon: '🐻', giver: 'nhome', levels: 3, total: 4,
    story: h => [`${h} ơi, nhà gấu dọn nhà. Con làm thợ chuyển nhà nhé?`, Q.family[0]], end: 'Hết chuyện rồi. Bố to, mẹ vừa, con nhỏ, cả nhà gấu chào con!',
    steps: async (m, lv) => {
      const P = C.player, H = C.blocks.home, K = C.blocks.camp, Z = SIZE[lv - 1], S = { papa: Z[0], mama: Z[1], baby: Z[2] }, at = (x, z, b = H) => ({ x: b.x + x, z: b.z + z }), side = () => (Math.random() < .5 ? -1 : 1);
      const stand = async (x, z, b) => { const q = at(x, z, b); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = PI; }, pal = (x, z, b) => { C.pal.spot = x == null ? null : at(x, z, b); }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); };
      const cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, boing = k => note({ papa: 120, mama: 200, baby: 320 }[k], .35, 'sine', .22, { papa: 300, mama: 460, baby: 700 }[k]);

      // bé đi lạc ra khỏi khung hình thì máy quay đi theo bé, về lại thì quay như cũ. Nhà búp bê mở mặt trước: bé đứng ngoài hiên, không đi xuyên giường
      let fix = null, inHouse = false, lx = P.x, lz = P.z; const watch = () => {
        if (inHouse && !P.frozen) { const x = P.x - K.x, z = P.z - K.z; if (abs(x) < 12 && z > -1.6 && z < 5.6) { if (lz - K.z >= 5.5) P.z = K.z + 5.6; else { P.x = lx; P.z = lz; } C.halt(); } } lx = P.x; lz = P.z;
        const s = fix || C.view.shot; if (!s) return; const k = fix ? .04 : 0, out = !P.frozen && (abs(P.x - s.x) > s.dist * (.52 - k) || P.z - s.z > s.dist * (.44 - k) || s.z - P.z > 13 - k * 30);
        if (out && !fix) { fix = s; C.shot(null); } else if (!out && fix) { if (!C.view.shot) C.shot(fix); fix = null; }
      };
      C.W.ticks.add(watch); m.clean(() => C.W.ticks.delete(watch));

      // ---- ba gấu: đứng yên ở b, nhún theo mode ('hop' vui, 'want' đang xin, 'peek' lấp ló trong thùng), hoặc ngồi trên xe
      const st = {}, B = {}, order = lv > 1 ? G.shuffle(KEY) : G.shuffle(['papa', 'baby']); let car = null;
      const put = (r, q) => { r.b = { x: q.x, y: (q.y || 0) + .14, z: q.z, rx: q.rx || 0, ry: q.ry || 0 }; r.g.position.set(r.b.x, r.b.y, r.b.z); r.g.rotation.set(r.b.rx, r.b.ry, 0); };
      const leap = async (r, q, ms = 800, arc = 2.5, spin = 0) => { const a = { ...r.b }, rx = q.rx || 0, ry = q.ry || 0; r.busy = true; await m.tween(ms, u => { r.g.position.set(a.x + (q.x - a.x) * u, a.y + ((q.y || 0) + .14 - a.y) * u + sin(u * PI) * arc, a.z + (q.z - a.z) * u); r.g.rotation.set(a.rx + (rx - a.rx) * u, a.ry + (ry - a.ry) * u + spin * 2 * PI * u, 0); }); put(r, q); r.busy = false; };
      for (const k of KEY) { st[k] = {}; const i = order.indexOf(k), x = i < 0 ? 19 : lv > 1 ? -7 + i * 7 : -5.2 + i * 10.4; B[k] = m.prop(p => bear(p, k, st[k]), H.x + x, 0, H.z + .6, { s: S[k], sr: S[k] }); put(B[k], { x: H.x + x, z: H.z + .6 }); B[k].mode = 'peek'; }
      B.mama.g.visible = lv > 1;
      const seat = { papa: [0, .94 - .55 * S.papa, -.95], mama: [0, 3.35 - .3 * S.mama, 1.35], baby: [0, .94 - .55 * S.papa + 2.82 * S.papa - .3 * S.baby, -.97] };      // chỗ ngồi trên xe: bố trong thùng, mẹ trên nóc, con trên mũ của bố
      const tick = t => KEY.forEach((k, i) => {
        const r = B[k], b = r.b, s = S[k]; if (r.ride && car) { const [x, y, z] = seat[k], w = car.yaw, u = r.u, X = car.x + sin(w) * z + cos(w) * x, D = car.z + cos(w) * z - sin(w) * x; r.g.position.set(b.x + (X - b.x) * u, b.y + (y + .14 - b.y) * u + sin(u * PI) * 3 + (u < 1 ? 0 : abs(sin(t * 5 + i * 1.1)) * .16), b.z + (D - b.z) * u); r.g.rotation.set(0, w * u, sin(t * 4 + i) * .04 * u); return; }
        if (r.busy) return; const M = r.mode; r.g.position.y = b.y + (M === 'hop' ? abs(sin(t * 6 + i)) * .55 * s : M === 'want' ? abs(sin(t * 4)) * .28 * s : M === 'peek' ? (sin(t * 2.2 + i * 2) * .22 - .3) * s : 0); if (!b.rx) r.g.rotation.z = M === 'want' ? sin(t * 4) * .08 : 0;
      });
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); const mode = (v, ...ks) => (ks.length ? ks : KEY).forEach(k => { B[k].mode = v; st[k].joy = v === 'hop'; });
      const pad = (k, x, z, b, o = {}) => ({ ok: false, k, y: 1.2, color: '#ffe08a', at: at(x, z, b), ...o });

      // 1. gấu to trốn trong thùng nào
      const boxes = {}; order.forEach(k => { boxes[k] = m.prop(box, B[k].x, 0, B[k].z, { s: S[k], sr: S[k] * 1.1 }); });
      const open = async (k, w) => { G.sfx('pop'); const r = boxes[k]; mode('hop', k); await m.tween(350, u => r.g.scale.set(S[k] * (1 + u * .3), S[k] * (1.001 - u), S[k] * (1 + u * .3))); r.g.visible = false; boing(k); if (w) await m.say(w); };
      lock(); pal(4.6, 13); cam(0, 4.2, 2, 21, .44); await stand(0, 11.8);
      await m.choose({ key: 'big-bear', label: 'Where is the big bear?', options: order.map(k => pad(k, B[k].x - H.x, 5.6, H, { ok: k === 'papa' })), ask: Q.family[1], explain: o => open(o.k, noBear(o.k)), after: async () => {
        await open('papa', Q.family.slice(2)); if (B.mama.b.x > H.x + 15) { B.mama.g.visible = true; mode('hop', 'mama'); await Promise.all([leap(B.mama, at(0, .6), 900, 3), m.say(WHO.mama)]); } else if (boxes.mama.g.visible) await open('mama', WHO.mama); if (boxes.baby.g.visible) await open('baby', WHO.baby);
      } });

      // 2. bát lẫn lộn trên cỏ: tìm bát nhỏ, đội tới cho gấu con
      lock(); mode('idle'); const sg = side(), home = { papa: at(-7.2 * sg, .2), mama: at(0, .2), baby: at(6.8 * sg, 1.2) }, BW = .84; cam(0, 5.4, 1.8, 22, .5); pal(4.6, 13.6); await Promise.all(KEY.map((k, i) => leap(B[k], home[k], 700, 1.6 + i * .3))); mode('want', 'baby');
      const has = lv > 1 ? KEY : ['papa', 'baby'], spots = (lv > 1 ? [[-7.4, 5.4], [-1.9, 4.4], [3.6, 5.4]] : [[-5, 5], [3.4, 5]]).map(([x, z]) => [x * sg, z]);
      await m.collect({ key: 'small-bowl', label: 'Where is the small bowl?', items: has.map(k => ({ ok: k === 'baby', k, build: p => p.at(0, .1, 0, 0, bowls, S[k] * BW) })), spots: spots.map(a => at(...a)), shot: { ...at(0, 5.4), y: 1.8, yaw: 0, dist: 22, pitch: .5 }, ask: Q.bowl.slice(0, 2), explain: o => no('bowl', o.k), after: () => { m.carry({ build: p => p.at(0, 0, 0, 0, bowls, S.baby * BW) }); return m.say(Q.bowl[2]); } });
      free(); pal(4.6, 13.6); cam(0, 5.4, 1.8, 22, .5); await m.go({ x: home.baby.x, z: home.baby.z + 3 }, { r: 2.4, icon: '🥣' }); lock(); m.carry(null); P.yaw = PI;
      const dish = k => { const r = m.prop(bowls, P.x, 2.6, P.z, { s: S[k] * BW, shadow: false }); put(r, { x: P.x, y: 2.6, z: P.z }); return r; }, D = { baby: dish('baby') }; cam(3.2 * sg, 3, 1.8, 16, .4);
      for (const k of ['papa', 'mama']) { D[k] = dish(k); put(D[k], at(k === 'papa' ? -13 * sg : 0, 9)); leap(D[k], { x: B[k].b.x, y: 0, z: B[k].b.z + 1.25 * S[k] + S[k] * BW * .8 }, 900, 3).catch(() => {}); }
      const b = B.baby.b, s3 = S.baby, eat = m.say(Q.bowl[3]); eat.catch(() => {}); await leap(D.baby, { x: b.x, y: .75 * s3, z: b.z + 1.35 * s3 }, 700, 2); mode('hop', 'papa', 'mama'); await leap(D.baby, { x: b.x, y: 1.1 * s3, z: b.z + 1.1 * s3, rx: -.9 }, 600, .2); note(260, .5, 'sawtooth', .06, 180); await m.nap(500); await eat;
      D.baby.remove(); const cap = m.prop(p => p.at(0, 0, 0, 0, bowl, 1), 0, 0, 0, { shadow: false, s: BW }); B.baby.g.add(cap.g); cap.g.rotation.x = PI - .12; cap.g.position.set(0, 3.05, 0); G.sfx('star'); boing('baby'); mode('hop'); await m.nap(1300);      // gấu con úp cái bát lên đầu làm mũ
      D.papa.remove(); D.mama.remove(); mode('idle');

      // 3. lên xe tải sang nhà mới, lái tới đúng cái ghế to
      const sc = side(), CX = { papa: 7 * sc, mama: 0, baby: -7 * sc }, chairs = {}, mk = (k, y = 0) => { const q = at(CX[k], 1.2, K), r = m.prop(chair, q.x, y, q.z, { s: S[k], sr: S[k] }); put(r, { ...q, y }); return r; }; has.forEach(k => { chairs[k] = mk(k); });
      lock(); cam(0, 5, 2.2, 22, .46); const ride = m.ride(C.cars.bxe_truck ? 'bxe_truck' : 'truck', { say: TRUCK, at: at(-1.5 * sg, 8.4) }); ride.catch(() => {}); car = C.W.garage[C.W.garage.length - 1]; car.yaw = PI / 2; car.g.rotation.y = PI / 2;
      for (const k of KEY) { const r = B[k]; r.u = 0; r.ride = true; st[k].sit = true; await m.tween(520, u => { r.u = u; }); r.u = 1; boing(k); }
      m.shot(null); pal(null); free(); await ride; await m.go('camp', { icon: '🏡' });
      lock(); const a0 = { x: P.x, z: P.z, yaw: P.yaw }, a1 = at(0, 17, K), dy = Math.atan2(sin(PI - a0.yaw), cos(PI - a0.yaw)); cam(0, 7, 2, 29, .6, K); await m.tween(900, u => { P.x = a0.x + (a1.x - a0.x) * u; P.z = a0.z + (a1.z - a0.z) * u; P.yaw = a0.yaw + dy * u; }); mode('want', 'papa');
      await m.choose({ key: 'big-chair', label: 'Where is the big chair?', options: has.map(k => pad(k, CX[k], 6.2, K, { ok: k === 'papa', color: '#ffb3c8' })), ask: Q.chair.slice(0, 2), explain: async o => { const r = chairs[o.k]; await Promise.all([m.tween(600, u => { r.g.rotation.y = sin(u * PI * 4) * .25; }), m.say(no('chair', o.k))]); }, after: async () => {
        cam(0, 4.4, 2.4, 23, .4, K); const fly = async k => { const r = B[k], c = chairs[k] || (chairs[k] = mk(k, 9)), q = at(CX[k], 1.2, K); if (c.b.y > 1) await leap(c, q, 500, 0); r.ride = false; put(r, { x: r.g.position.x, y: r.g.position.y - .14, z: r.g.position.z, ry: 0 }); await leap(r, { x: q.x, y: .75 * S[k], z: q.z + .1 * S[k] }, 850, 3.4); boing(k); await m.tween(400, u => { const e = sin(u * PI * 3) * (1 - u) * .18; c.g.scale.set(S[k] * (1 + e * .4), S[k] * (1 - e), S[k]); }); mode('hop', k); r.mode = 'idle'; };
        const px = P.x, pz = P.z, bx = at(CX.papa * .45, 12.6, K); m.tween(900, u => { P.x = px + (bx.x - px) * u; P.z = pz + (bx.z - pz) * u; }).catch(() => {}); const v = m.say(Q.chair[2]); v.catch(() => {}); await fly('papa'); await v; const w = m.say(Q.chair[3]); w.catch(() => {}); await fly('mama'); await fly('baby'); await w;
      } });

      // nhà mới bật lên, trời tối dần
      lock(); const truck = P.car; m.unride(); let gone = false; const X = window.THREE, ca = new X.Color(), cb = new X.Color(), mix = (a, z, k) => '#' + ca.set(a).lerp(cb.set(z), k).getHexString(), DAY = C.DAY, dusk = k => { if (!gone) C.sky({ bg: mix(DAY.bg, '#6d78cf', k), fog: mix(DAY.fog, '#6d78cf', k), hemi: mix(DAY.hemi, '#dcdcff', k), sun: mix(DAY.sun, '#ffd9b0', k), sunI: DAY.sunI - .75 * k, hemiI: DAY.hemiI - .25 * k }); }; m.clean(() => { gone = true; C.sky(DAY); });
      if (truck) { const x0 = truck.x, z0 = truck.z, q = at(-15, 21, K); m.tween(800, u => { truck.x = x0 + (q.x - x0) * u; truck.z = z0 + (q.z - z0) * u; truck.yaw = PI + (-PI / 2) * u; truck.g.position.set(truck.x, .14 + sin(u * PI) * 1.8, truck.z); truck.g.rotation.y = truck.yaw; }).catch(() => {}); }
      cam(0, 5.2, 2.6, 23, .42, K); pal(4.4, 14.6, K); KEY.forEach(k => { st[k].sit = false; }); mode('idle'); cap.g.removeFromParent();
      const sb = side(), BX = { papa: 7 * sb, mama: 0, baby: -7 * sb }, BZ = 2.6, bs = { papa: {}, mama: {}, baby: {} }, room = { papa: at(-3.9 * sb, .4, K), mama: at(3.3 * sb, 1.2, K), baby: at(-10 * sb, 1.6, K) }, fly = at(0, 0, K);
      await Promise.all([stand(0, 13.6, K), ...KEY.map(k => leap(B[k], at(BX[k] * .8, 9.6 - S[k], K), 700, 2.5)), ...KEY.map(async k => { await m.nap(200); await leap(chairs[k], at(CX[k], -4, K), 800, 5); chairs[k].remove(); })]);
      const hs = m.prop(house, fly.x, -11, fly.z, { shadow: false }); if (truck) truck.g.visible = false;      // xe đỗ ngoài khung hình, ẩn cho nhẹ máy
      G.sfx('star'); await Promise.all([hs.move(fly.x, 0, fly.z, 900), m.tween(1500, dusk)]); const beds = {};
      for (const k of KEY) { const q = at(BX[k], BZ, K), r = beds[k] = m.prop(p => bed(p, bs[k]), q.x, 11, q.z, { s: S[k], sr: S[k] }); put(r, { ...q, y: 11 }); leap(r, { ...q, y: .2 }, 650, 0).then(() => boing(k), () => {}); await m.nap(220); }
      inHouse = true; await Promise.all(KEY.map(k => leap(B[k], { ...room[k], y: .2 }, 800, 3))); mode('want', 'mama');

      // 4. giường vừa: luôn đủ ba cỡ, cỡ vừa đứng giữa
      const lie = k => ({ ...at(BX[k], BZ + .95 * S[k], K), y: .47 * S[k] + .2, rx: TILT }), squash = k => m.tween(420, u => { const e = sin(u * PI * 3) * (1 - u) * .2, s = S[k]; beds[k].g.scale.set(s * (1 + e * .4), s * (1 - e), s); });
      const intoBed = async k => { await leap(B[k], lie(k), 1000, 3.6); boing(k); st[k].sleep = st[k].lie = true; bs[k].lump = 1.35; await squash(k); };
      await m.choose({ key: 'middle-bed', label: 'Where is the middle-sized bed?', options: KEY.map(k => pad(k, BX[k], 9, K, { ok: k === 'mama', color: '#cdb4ff' })), ask: Q.bed.slice(0, 2), explain: async o => { boing(o.k); await Promise.all([squash(o.k), m.say(no('bed', o.k))]); }, after: async () => {
        mode('idle'); cam(0, 4, 2.2, 21, .42, K); const v = m.say(Q.bed[2]); v.catch(() => {}); await intoBed('mama'); await v; const w = m.say(Q.bed[3]); w.catch(() => {}); await intoBed('papa'); await w;
      } });

      // 5. ai nằm trong giường nhỏ: cái chăn phồng lên và ngáy. Con tới xem
      lock(); cam(BX.baby * .36, 4.8, 2, 19, .44, K); pal(4.4 * sb, 13.8, K); const bq = at(BX.baby, BZ, K), Y = S.baby, gs = {}, tuft = m.prop(p => { p.ball(0, 0, 0, .5, '#ffcb3d', { seg: 12, sy: .62 }); for (const s of [-1, 1]) p.cone(s * .42, .34, .12, .24, .44, RED, { seg: 7, rz: s * PI / 2 }); }, bq.x, .98 * Y + .2, bq.z - .9 * Y, { s: Y, shadow: false });
      const zs = [0, 1, 2].map(() => m.prop(zed, bq.x, 0, bq.z, { shadow: false })); let snore = true; const breathe = t => { zs.forEach((r, i) => { r.g.visible = snore; const v = (t * .4 + i / 3) % 1; r.g.position.set(bq.x + .5 + v * 1.6, 1.8 * Y + v * 3, bq.z - .6); r.g.rotation.z = sin(t * 2 + i) * .25; r.g.scale.setScalar(sin(v * PI) * .8 + .001); }); }; C.W.ticks.add(breathe); m.clean(() => C.W.ticks.delete(breathe));
      const up = m.tween(700, u => { bs.baby.lump = u * 1.35; }); note(80, .9, 'sawtooth', .1, 130); mode('want', 'baby'); await Promise.all([up, stand(0, 11.4, K)]);
      // trên đường đi, ghé giường nào thì nghe tên gấu nằm giường đó, rồi nghe lại câu hỏi
      let told = null; const seen = {}, peek = () => { if (told || P.frozen) return; for (const k of ['papa', 'mama']) if (!seen[k] && Math.hypot(P.x - K.x - BX[k], P.z - K.z - 7) < 2.7) { seen[k] = true; told = m.say([WHO[k], Q.sleep[1]]).catch(() => {}).then(() => { told = null; }); } };
      await m.say(Q.sleep[0]); free(); C.W.ticks.add(peek); m.clean(() => C.W.ticks.delete(peek)); await m.go(at(BX.baby, 7.4, K), { say: Q.sleep[1], r: 2.4, icon: '❓' }); C.W.ticks.delete(peek); lock(); if (told) await told;
      const near = BX.baby * .72; cam(near, 3.6, 1.8, 15, .4, K); pal(BX.baby + 5.6 * sb, 8.4, K); await stand(BX.baby + 2.9 * sb, 6.9, K); P.yaw = PI - .5 * sb; mode('idle', 'baby'); await m.nap(300);
      snore = false; bs.baby.off = true; tuft.remove(); G.sfx('pop'); const V = '#8f7bff', cloth = m.prop(p => { p.soft(0, 0, 0, 2.1, .16, 1.8, V, { b: .07 }); for (const [x, z] of [[-.6, -.4], [.2, .3], [.7, -.3], [-.4, .5]]) p.cyl(x, .15, z, .13, .04, '#ffe27a', { seg: 9, flat: 1 }); }, bq.x, Y, bq.z, { s: Y, shadow: false }); put(cloth, { x: bq.x, y: Y, z: bq.z }); leap(cloth, { x: bq.x, y: 9, z: bq.z - 4 }, 900, 2, 1).then(() => cloth.remove(), () => {});
      const g = m.prop(p => girl(p, gs), bq.x, .6 * Y, bq.z, { s: Y * .95, sr: .8 }); put(g, { x: bq.x, y: .62 * Y, z: bq.z }); G.sfx('win'); st.papa.sleep = st.mama.sleep = false; mode('hop', 'baby'); await leap(g, { x: bq.x, y: .62 * Y, z: bq.z }, 700, 2.2); await leap(g, { ...at(BX.baby, 6.8, K) }, 800, 2.4); mode('idle', 'baby');
      const bow = m.tween(1500, u => { g.g.rotation.x = sin(u * PI) * .55; }); await Promise.all([bow, m.say(Q.sleep[3])]);
      gs.joy = true; const bye = m.say(Q.sleep[2]); bye.catch(() => {}); let bedtime = null; for (let i = 1; i <= 4; i++) { if (i === 3) { bs.baby.off = false; bs.baby.lump = 0; bedtime = intoBed('baby'); bedtime.catch(() => {}); } await leap(g, { ...at(BX.baby - sb * i * 2.6, 6.8 + i * 1.6, K), ry: -.5 * sb }, 420, 1.1); } g.g.visible = false; await bye; await bedtime; await m.nap(600);

      // kết: sáng ra cả nhà gấu vẫy tay, tặng con đôi tai gấu
      cam(0, 6, 2.6, 21, .36, K); pal(-2.4, 12.2, K); G.sfx('star'); KEY.forEach(k => { st[k].sleep = st[k].lie = false; bs[k].lump = 0; }); const out = { papa: at(6 * sb, 8, K), mama: at(0, 7.6, K), baby: at(-5 * sb, 8.6, K) };
      await Promise.all([m.tween(1200, u => dusk(1 - u)), stand(2.4, 12, K), ...KEY.map(async (k, i) => { await m.nap(i * 160); await leap(B[k], out[k], 900, 3); boing(k); })]); mode('hop'); P.yaw = 0;
      m.carry({ build: p => p.at(0, -.35, 0, 0, ears, 1.05) }); G.sfx('win'); await m.nap(900);
    },
    lines: () => [...Object.values(Q).flat(), TRUCK, ...Object.values(WHO), ...['mama', 'baby'].flatMap(noBear), ...['papa', 'mama'].flatMap(k => no('bowl', k)), ...['mama', 'baby'].flatMap(k => no('chair', k)), ...['papa', 'baby'].flatMap(k => no('bed', k))] });
})();


// Nhiệm vụ Bean: Thợ giặt nhí. Cừu Con vừa cắt lông, trần trùi trụi, run cầm cập. Gió thổi bay hết quần áo trên dây phơi của bà:
// mũ đậu lên vòi cứu hoả, tất đậu lên tai thỏ đá… Con nghe tên món đồ, tìm về mặc cho Cừu. Mà sao có món tự nhảy tưng tưng, úp chụp lên đầu anh thế kia?
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WHITE = '#ffffff', GOLD = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];
  const SKIN = '#f9c9b0', WOOL = '#fffaf0', STONE = '#c3c9d8';

  // vẽ trong hệ toạ độ con xoay đủ ba trục (p.at chỉ xoay quanh trục đứng)
  const turn = (p, x, y, z, rx, ry, rz, s, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s))); fn(p); p.M = old; };
  let sg = null; const star = (p, x, y, z, r, c, o) => { if (!sg) { const T = window.THREE; sg = new T.ExtrudeGeometry(new T.Shape(Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, q = i % 2 ? .5 : 1; return new T.Vector2(cos(a) * q, sin(a) * q); })), { depth: .3, bevelEnabled: false }).translate(0, 0, -.15); } p.raw(sg, x, y, z, r, r, r, c, { flat: 1, ...o }); };
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 6 }); p.ball(s * x + r * .3, y + r * .35, z + r * .75, r * .38, WHITE, { seg: 5 }); } };

  // ================= QUẦN ÁO. Mỗi món vẽ đúng một lần theo thân hình Cừu, nên lúc nằm riêng và lúc mặc vào là cùng một món =================
  // theo thân (gốc ở chân)
  const shirtBody = p => { p.cyl(0, 1.02, 0, .95, .78, GOLD, { r2: .92, seg: 16 }); p.ball(0, 1.8, 0, .92, GOLD, { seg: 12, sy: .92 }); p.cyl(0, 1, 0, .98, .16, '#ff8c2f', { seg: 16 }); star(p, 0, 1.72, .93, .46, '#ff8c2f'); p.cyl(0, 2.5, 0, .52, .14, '#ff8c2f', { seg: 14, r2: .48 }); };
  const coatBody = (p, bare) => {
    p.cyl(0, .86, 0, 1.12, .95, '#e0304a', { r2: 1, seg: 16 }); p.ball(0, 1.8, 0, 1, '#e0304a', { seg: 12, sy: .9 }); p.cyl(0, .82, 0, 1.17, .2, WHITE, { seg: 16 });
    p.box(0, .9, 1.02, .3, 1.35, .14, WHITE, { rx: -.06 }); for (const y of [1.1, 1.5, 1.9]) p.ball(0, y, 1.13 - (y - 1.1) * .07, .13, GOLD, { seg: 5, sz: .6 }); for (const s of [-1, 1]) p.soft(s * .62, 1.05, .86, .42, .36, .14, '#ff7d8d', { b: .06, ry: s * .6 });
    if (!bare) for (let i = 0; i < 8; i++) p.ball(sin(i * .785) * .62, 2.52, cos(i * .785) * .62, .28, WHITE, { seg: 5 });
  };
  const shortsBody = p => { p.cyl(0, .82, 0, .9, .6, '#2f86ff', { seg: 16, r2: .86 }); p.cyl(0, 1.32, 0, .9, .14, '#1c56c4', { seg: 16 }); for (const s of [-1, 1]) p.box(s * .09, .98, .92, .06, .36, .06, WHITE, { rz: s * .15 }); };
  const skirtBody = p => { p.cyl(0, .74, 0, 1.32, .62, '#ff6fae', { r2: .84, seg: 14 }); for (let i = 0; i < 14; i++) { const a = i * PI / 7; p.ball(sin(a) * 1.28, .78, cos(a) * 1.28, .26, i % 2 ? '#ffc1dc' : '#ff6fae', { seg: 5 }); } p.cyl(0, 1.3, 0, .9, .18, GOLD, { seg: 14 }); };
  const scarfBody = (p, w = 1) => { const n = 12; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; p.ball(sin(a) * .66 * w, 2.52, cos(a) * .66 * w, .29, i % 2 ? '#35b045' : WHITE, { seg: 5 }); } for (let i = 0; i < 5; i++) p.box(.4 * w, 2.08 - i * .26, .98 * w + (w < 1 ? .12 : .06), .46, .27, .16, i % 2 ? WHITE : '#35b045', { flat: 1 }); for (let i = -1; i < 2; i++) p.box(.4 * w + i * .15, .86, .98 * w + (w < 1 ? .12 : .06), .08, .2, .1, '#35b045'); };
  // theo tay (gốc ở vai, bàn tay ở y -1), chân (gốc ở hông, gót ở y -1.02)
  const shirtArm = p => { p.cyl(0, -.55, 0, .37, .6, GOLD, { seg: 12, r2: .32 }); p.cyl(0, -.58, 0, .4, .14, '#ff8c2f', { seg: 12 }); p.ball(0, .02, 0, .34, GOLD, { seg: 6 }); };
  const coatArm = p => { p.cyl(0, -.82, 0, .34, .88, '#e0304a', { seg: 12 }); p.cyl(0, -.9, 0, .39, .2, WHITE, { seg: 12 }); p.ball(0, .03, 0, .37, '#e0304a', { seg: 6 }); };
  const glove = p => { p.soft(0, -1.24, 0, .5, .44, .3, '#ff8a1f', { b: .13 }); for (let i = -1; i < 2; i++) p.ball(i * .17, -1.33, 0, .115, '#ff8a1f', { seg: 5, sy: 1.9 }); p.ball(.32, -1.02, .04, .12, '#ff8a1f', { seg: 5, sy: 1.6, rz: .8 }); p.cyl(0, -.86, 0, .3, .24, '#ffe27a', { seg: 12 }); };
  const shortsLeg = p => { p.cyl(0, -.62, 0, .4, .62, '#2f86ff', { seg: 12, r2: .36 }); p.cyl(0, -.63, 0, .42, .1, WHITE, { seg: 12 }); };
  // in: tất nằm trong giày thì chỉ vẽ phần cổ tất thò ra
  const sock = (p, inn) => { p.cyl(0, -.86, 0, .28, .62, WHITE, { seg: 12 }); for (const y of inn === true ? [-.36] : [-.38, -.56, -.74]) p.cyl(0, y, 0, .3, .1, '#ff4f94', { seg: 12 }); if (inn === true) return; p.ball(0, -.86, .14, .29, WHITE, { seg: 7, sy: .72, sz: 1.5 }); p.ball(0, -.86, .42, .22, '#ff4f94', { seg: 6, sy: .85 }); p.ball(0, -.88, -.12, .22, '#ff4f94', { seg: 6, sy: .8 }); };
  const shoe = p => { p.soft(0, -1.06, .15, .62, .16, 1.14, WHITE, { b: .07 }); p.cyl(0, -.94, -.12, .29, .5, '#f0322e', { seg: 12, r2: .25 }); p.cyl(0, -.46, -.12, .29, .09, WHITE, { seg: 12 }); p.cyl(0, -.4, -.12, .22, .04, INK, { seg: 10 }); p.ball(0, -.88, .28, .29, '#f0322e', { seg: 9, sy: .7, sz: 1.2 }); p.ball(0, -.92, .54, .2, WHITE, { seg: 6, sy: .75 }); for (const [y, z] of [[-.68, .24], [-.75, .38]]) p.box(0, y, z, .34, .07, .08, WHITE); for (const s of [-1, 1]) star(p, s * .28, -.7, -.12, .13, GOLD, { ry: PI / 2 }); };
  // theo đầu (gốc ở cổ)
  const hat = p => { p.ball(0, 1.16, -.04, .82, '#9b55e6', { seg: 12, sy: .95 }); p.cyl(0, 1, -.04, .9, .36, GOLD, { seg: 16, r2: .87 }); for (let i = 0; i < 12; i++) p.box(sin(i * PI / 6) * .89, 1.03, cos(i * PI / 6) * .89 - .04, .06, .3, .05, '#f0a92a', { ry: i * PI / 6 }); p.ball(0, 2.05, -.04, .3, WHITE, { seg: 7 }); for (let i = 0; i < 5; i++) p.ball(.42 + cos(i * 1.257) * .15, 1.55 + sin(i * 1.257) * .15, .56, .1, WHITE, { seg: 5 }); p.ball(.42, 1.55, .63, .1, '#ff5a5a', { seg: 5 }); };
  const glasses = p => { for (const s of [-1, 1]) { p.ring(s * .36, .86, .84, .29, .07, '#ff2f6a', { seg: 18 }); p.cyl(s * .36, .86, .8, .27, .03, '#a9e4ff', { rx: PI / 2, seg: 14, flat: 1 }); p.box(s * .7, .85, .5, .09, .09, .72, '#ff2f6a'); } p.box(0, .87, .85, .2, .1, .1, '#ff2f6a'); };
  const glassesOn = p => { for (const s of [-1, 1]) { p.ring(s * .36, .86, .86, .3, .07, '#ff2f6a', { seg: 18 }); p.box(s * .68, .85, .5, .09, .09, .72, '#ff2f6a'); } p.box(0, .87, .88, .16, .1, .1, '#ff2f6a'); };

  // món đồ khi nằm riêng: đáy ở y = 0, cao chừng 1.6 tới 2.2, mặt quay về nam
  const arms = (p, f, a) => { for (const s of [-1, 1]) turn(p, s * .74, 2.2, 0, 0, 0, s * a, 1, f); };
  const two = (p, f, dx, y, s, ry) => { for (const k of [-1, 1]) turn(p, k * dx, y, 0, 0, k * ry, 0, s, f); };
  const W = {
    shirt: { vi: 'Cái áo', b: p => p.at(0, -1, 0, 0, q => { shirtBody(q); arms(q, shirtArm, 1); q.cyl(0, 2.6, 0, .4, .06, '#8a5a10', { seg: 14 }); }) },
    coat: { vi: 'Áo khoác', b: p => p.at(0, -.8, 0, 0, q => { coatBody(q); arms(q, coatArm, .75); q.cyl(0, 2.6, 0, .45, .06, '#7a1626', { seg: 14 }); }) },
    shorts: { vi: 'Quần đùi', pl: 1, b: p => p.at(0, -.45, 0, 0, q => { shortsBody(q); for (const s of [-1, 1]) q.at(s * .46, 1.08, 0, 0, shortsLeg); q.cyl(0, 1.44, 0, .8, .04, '#123a86', { seg: 14 }); }, 1.25) },
    skirt: { vi: 'Cái váy', b: p => p.at(0, -.5, 0, 0, q => { skirtBody(q); q.cyl(0, 1.46, 0, .8, .04, '#a8336a', { seg: 14 }); }, 1.15) },
    scarf: { vi: 'Khăn quàng cổ', b: p => p.at(0, -.8, 0, 0, scarfBody) },
    hat: { vi: 'Cái mũ', b: p => p.at(0, -1.1, 0, 0, hat, 1.15) },
    glasses: { vi: 'Mắt kính', pl: 1, b: p => p.at(0, -.7, -.7, 0, glasses, 1.6) },
    socks: { vi: 'Đôi tất', pl: 1, one: p => turn(p, -.2, 1.9, 0, 0, 1.15, 0, 1.75, sock), b: p => two(p, sock, .62, 1.8, 1.65, 1.1) },
    shoes: { vi: 'Đôi giày', pl: 1, one: p => turn(p, -.2, 1.95, 0, 0, 1.15, 0, 1.8, shoe), b: p => two(p, shoe, .75, 1.7, 1.55, 1.1) },
    gloves: { vi: 'Đôi găng tay', pl: 1, one: p => turn(p, 0, -1.2, 0, 0, 0, PI, 1.6, glove), b: p => { for (const s of [-1, 1]) turn(p, s * .62, -1.05, 0, 0, s > 0 ? PI : 0, PI + s * .12, 1.45, glove); } },
  };
  // hai món gần giống nhau hoặc mặc cùng một chỗ thì không đứng chung một câu (luật của trò cũ)
  const TWIN = [['shirt', 'coat'], ['shorts', 'skirt'], ['socks', 'shoes']], twin = (a, b) => TWIN.some(t => t.includes(a) && t.includes(b));
  const PAIR = ['socks', 'shoes', 'gloves'], COVER = ['hat', 'shirt', 'coat', 'shorts', 'skirt'], ONE = [...COVER, 'scarf', 'glasses'], NHE = ONE.filter(k => k !== 'coat');
  const plan = () => {
    const c = pick(COVER), a = pick(ONE.filter(k => k !== c && !twin(k, c))), pr = G.shuffle(PAIR).slice(0, 2); if (pr[0] === 'shoes' && pr[1] === 'socks') pr.reverse();                 // tất trước, giày sau
    const k = [a, pr[0], c, pr[1]], left = G.shuffle(Object.keys(W).filter(x => !k.includes(x))), take = (x, l) => { const i = left.findIndex(y => l.includes(y) && !twin(x, y)); return left.splice(i, 1)[0]; };
    const all = Object.keys(W); return { k, no: [take(k[1], NHE), take(k[3], NHE), take(k[0], all), take(k[2], all)] };            // no: món nhiễu của câu 2, 4, 1, 3
  };

  // ================= CHỖ ĐẬU NGỘ NGHĨNH: tượng, vòi nước, nấm… có mắt; on: món đồ đậu trên đó =================
  const PERCH = {
    hat: { b: p => { p.cyl(0, 0, 0, .85, .2, '#d92c34', { seg: 14 }); p.cyl(0, .2, 0, .6, 1.3, '#f0413f', { seg: 14 }); p.cyl(0, 1.35, 0, .74, .16, '#d92c34', { seg: 14 }); p.ball(0, 1.5, 0, .6, '#f0413f', { seg: 11 }); for (const s of [-1, 1]) p.cyl(s * .55, .85, 0, .24, .35, GOLD, { rz: -s * PI / 2, seg: 10 }); p.cyl(0, .55, .5, .28, .25, GOLD, { rx: PI / 2, seg: 12 }); eyes(p, .24, 1.2, .6, .13); }, on: p => p.at(0, .62, 0, 0, hat) },          // vòi cứu hoả
    scarf: { b: p => { p.ball(0, 1.1, 0, 1, INK, { seg: 12, sy: 1.1 }); p.ball(0, 1, .22, .84, WHITE, { seg: 11, sy: 1.1 }); p.ball(0, 2.75, 0, .68, INK, { seg: 11 }); for (const s of [-1, 1]) { p.ball(s * .24, 2.8, .32, .38, WHITE, { seg: 7 }); p.ball(s * .42, .12, .45, .32, '#ff9f43', { seg: 6, sy: .4, sz: 1.4 }); p.ball(s * 1, 1.3, 0, .22, INK, { seg: 6, sy: 2.6, rz: s * .35 }); } eyes(p, .24, 2.85, .66, .11); p.cone(0, 2.62, .6, .17, .4, '#ff9f43', { rx: PI / 2, seg: 8 }); }, on: p => p.at(0, -.35, 0, 0, scarfBody) },          // tượng cánh cụt
    glasses: { b: p => { p.cyl(0, 0, 0, .13, 2.1, '#4aa84e', { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .55, .8, 0, .5, '#5cc54a', { seg: 6, sy: .35, rz: s * .5 }); for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * 1.05, 2.6 + cos(i * PI / 6) * 1.05, 0, .36, i % 2 ? '#ffb01f' : GOLD, { seg: 6, sz: .4 }); p.cyl(0, 2.6, -.1, .88, .3, '#8a5230', { rx: PI / 2, seg: 16 }); eyes(p, .44, 2.72, .26, .15); for (let i = -2; i <= 2; i++) p.ball(i * .13, 2.2 + i * i * .035, .24, .055, INK, { seg: 5 }); }, on: p => p.at(0, 1.66, -.7, 0, glassesOn, 1.24) },          // hoa hướng dương
    shirt: { b: p => { p.cyl(0, 0, 0, .72, 2.5, '#38a89a', { seg: 14, r2: .82 }); p.cyl(0, 2.45, 0, .98, .16, '#2b8579', { seg: 14 }); p.ball(0, 2.6, 0, .88, '#4cc3b3', { seg: 12, sy: .72 }); p.ring(0, 3.25, 0, .2, .06, '#2b8579', { seg: 12 }); eyes(p, .3, 2.88, .72, .15); }, on: p => { shirtBody(p); arms(p, shirtArm, .7); } },          // thùng rác tròn
    coat: { b: p => { p.cyl(0, 0, 0, .9, 1.8, '#4a7fd6', { seg: 14, r2: .7 }); for (const s of [-1, 1]) p.ball(s * .38, .14, .5, .34, '#6b4a35', { seg: 6, sy: .6, sz: 1.4 }); p.ball(0, 2.85, 0, .62, '#ffd3ac', { seg: 11 }); p.ball(0, 2.55, .34, .52, WHITE, { seg: 7, sy: .85, sz: .6 }); p.ball(0, 2.85, .62, .17, '#ff9f8a', { seg: 6 }); eyes(p, .23, 3.02, .53, .09); p.cone(0, 3.15, -.05, .7, 1.3, '#2fae5a', { seg: 14 }); }, on: p => { coatBody(p); arms(p, coatArm, .5); } },          // chú lùn trong vườn
    shorts: { b: p => { for (const s of [-1, 1]) { p.cyl(s * .46, .1, 0, .14, 1, '#ff8a3d', { seg: 8 }); p.ball(s * .46, .12, .22, .34, '#ff8a3d', { seg: 6, sy: .4, sz: 1.5 }); p.ball(s * .95, 1.85, -.05, .3, '#ffbe1f', { seg: 6, sy: 1.7, rz: s * .5 }); } p.ball(0, 1.6, 0, .84, GOLD, { seg: 12, sy: 1.05 }); p.cone(0, 1.2, -.8, .3, .7, '#ffbe1f', { seg: 8, rx: -.9 }); p.ball(0, 2.9, .1, .72, GOLD, { seg: 11 }); p.ball(0, 2.78, .8, .32, '#ff8a3d', { seg: 6, sy: .4, sz: 1.2 }); eyes(p, .3, 3, .73, .12); }, on: p => { shortsBody(p); for (const s of [-1, 1]) p.at(s * .46, 1.08, 0, 0, shortsLeg); } },          // tượng vịt mặc quần đùi
    skirt: { b: p => { p.cyl(0, 0, 0, .7, .22, '#4b5d78', { seg: 14 }); p.cyl(0, .2, 0, .16, 2, '#4b5d78', { seg: 10 }); p.ball(0, 2.5, 0, .78, '#fff0a0', { seg: 12, flat: 1 }); eyes(p, .28, 2.45, .7, .13); }, on: p => p.at(0, 2.15, 0, 0, skirtBody) },          // cây đèn
    socks: { b: p => { p.ball(0, .8, 0, .85, STONE, { seg: 11 }); p.ball(0, 1.85, .1, .68, STONE, { seg: 11 }); for (const s of [-1, 1]) { p.ball(s * .4, .15, .55, .3, STONE, { seg: 6, sy: .55, sz: 1.5 }); p.cyl(s * .36, 2.2, 0, .17, 1.1, STONE, { seg: 9, rz: -s * .3 }); } eyes(p, .26, 1.95, .7, .11); p.ball(0, 1.75, .78, .1, '#ff8fab', { seg: 5 }); p.box(0, 1.42, .72, .2, .2, .06, WHITE); }, on: p => { for (const s of [-1, 1]) turn(p, s * .4, 2.42, 0, 0, s * PI / 2, PI - s * .3, 1.2, sock); } },          // thỏ đá, tất trùm hai tai
    gloves: { b: p => { p.cyl(0, 0, 0, .6, .7, '#d9713f', { seg: 14, r2: .78 }); p.cyl(0, .62, 0, .84, .16, '#e98955', { seg: 14 }); p.ball(0, 1.75, 0, .7, '#3fa65a', { seg: 11, sy: 1.75 }); for (const s of [-1, 1]) { p.cyl(s * .55, 1.45, 0, .23, .65, '#3fa65a', { seg: 9, rz: -s * PI / 2 }); p.cyl(s * 1.15, 1.35, 0, .24, .9, '#3fa65a', { seg: 9 }); } eyes(p, .26, 2, .64, .13); p.ball(0, 3, 0, .24, '#ff7aa2', { seg: 6 }); }, on: p => { for (const s of [-1, 1]) turn(p, s * 1.15, 1, 0, 0, s > 0 ? PI : 0, PI, 1.3, glove); } },          // xương rồng giơ hai tay
    shoes: { b: p => { for (const s of [-1, 1]) { p.cyl(s * .85, 0, 0, .34, 1, '#fff3df', { seg: 12, r2: .28 }); p.ball(s * .85, 1, 0, .82, '#8f6be8', { seg: 11, sy: .62 }); for (let i = 0; i < 4; i++) p.ball(s * .85 + sin(i * 1.4 - .6) * .6, 1.22, cos(i * 1.4 - .6) * .6, .13, WHITE, { seg: 5 }); p.at(s * .85, 0, 0, 0, q => eyes(q, .13, .58, .32, .07)); } }, on: p => { for (const s of [-1, 1]) turn(p, s * .85, 3.05, 0, 0, s * .9, 0, 1.4, shoe); } },          // hai cây nấm
  };
  // ốc sên cõng một chiếc
  const snail = f => p => { p.ball(0, .22, .1, .42, '#ffd9a0', { seg: 7, sy: .5, sz: 2.3 }); p.ball(0, .55, .95, .36, '#ffd9a0', { seg: 7 }); for (const s of [-1, 1]) { p.cyl(s * .18, .8, 1, .05, .45, '#ffd9a0', { seg: 5 }); p.ball(s * .18, 1.28, 1, .13, WHITE, { seg: 5 }); p.ball(s * .18, 1.3, 1.1, .07, INK, { seg: 5 }); } p.ball(0, .72, -.15, .66, '#7cc4ff', { seg: 8, sy: .95 }); p.part(0, 1.3, -.15, f, (g, t) => { g.rotation.z = sin(t * 3) * .1; g.position.y = 1.3 + Math.abs(sin(t * 3)) * .1; }); };

  // ================= NHÂN VẬT =================
  // Cừu vừa cắt lông: da hồng, chỉ còn chỏm lông trên đầu và cái đuôi. w: { món: 1, joey } những thứ đang mặc
  const LEG = .55, sheep = (p, st, w) => {
    const top = w.shirt || w.coat;
    p.at(0, LEG, 0, 0, () => {
    p.ball(0, 1.65, 0, .84, SKIN, { seg: 12, sy: 1.1 }); p.ball(0, 1.35, -.95, .3, WOOL, { seg: 6 }); if (!top) { p.box(0, 1.3, .84, .07, .07, .05, '#c98468'); for (const [x, y] of [[-.4, 1.9], [.42, 1.6], [-.3, 1.05]]) p.ball(x, y, .72, .1, WOOL, { seg: 5 }); }
    if (w.shorts) shortsBody(p); if (w.skirt) skirtBody(p); if (w.shirt) shirtBody(p); if (w.coat) coatBody(p, w.scarf); if (w.scarf) p.at(0, 0, w.coat ? .12 : 0, 0, q => scarfBody(q, 1));
    });
    for (const s of [-1, 1]) {
      p.part(s * .42, 1.05 + LEG, 0, q => { q.cyl(0, -.9 - LEG, 0, .19, .95 + LEG, SKIN, { seg: 10 }); q.at(0, -LEG, 0, 0, () => { if (w.socks) sock(q, !!w.shoes); if (w.shoes) shoe(q); else if (!w.socks) q.ball(0, -.9, .1, .26, '#7a5646', { seg: 6, sy: .62, sz: 1.35 }); }); if (w.shorts) shortsLeg(q); }, (g, t) => { g.rotation.x = st.walk ? sin(t * 11) * s * .5 : st.cold ? sin(t * 32) * .05 : 0; });
      p.part(s * .76, 2.2 + LEG, 0, q => turn(q, 0, 0, 0, 0, 0, s * .42, 1, r => { r.cyl(0, -.95, 0, .18, .95, SKIN, { seg: 10 }); if (w.gloves) { if (s > 0) r.at(0, 0, 0, PI, glove); else glove(r); } else r.ball(0, -1, 0, .24, '#7a5646', { seg: 6 }); if (w.shirt) shirtArm(r); if (w.coat) coatArm(r); }), (g, t) => { g.rotation.z = st.joy ? s * (1.9 + sin(t * 11) * .25) : st.cold ? s * -.3 + sin(t * 30) * .07 : 0; g.rotation.x = st.joy ? 0 : st.cold ? -.95 : st.walk ? -sin(t * 11) * s * .5 : 0; });
    }
    p.part(0, 2.45 + LEG, 0, q => {
      q.ball(0, .72, 0, .8, SKIN, { seg: 12, sy: .95 }); q.ball(0, .5, .62, .42, '#ffe3d4', { seg: 10, sy: .75, sz: .7 }); q.ball(0, .62, .9, .12, '#e87f8c', { seg: 6, sy: .7 }); q.box(0, .4, .9, .26, .05, .05, '#a8434f');
      for (const s of [-1, 1]) { q.ball(s * .95, .78, -.05, .2, SKIN, { seg: 6, sy: .75, sz: .6, rz: -s * .3 }); q.ball(s * 1.08, .72, -.05, .3, SKIN, { seg: 6, sy: .55, sz: .5, rz: -s * .45 }); q.ball(s * .6, .55, .6, .14, '#ff9fb2', { seg: 5, sz: .5 }); }
      eyes(q, .33, .87, .7, .13); if (w.hat) for (const s of [-1, 1]) for (const z of [.25, -.2]) q.ball(s * .74, 1.02, z, .26, WOOL, { seg: 6 }); else for (const [x, y, z, r] of [[0, 1.5, 0, .5], [-.42, 1.35, .12, .36], [.42, 1.35, .12, .36], [0, 1.35, .4, .34], [0, 1.4, -.42, .42], [-.36, 1.7, -.05, .3], [.36, 1.7, -.05, .3]]) q.ball(x, y, z, r, WOOL, { seg: 6 });
      if (w.hat) hat(q); if (w.glasses) glassesOn(q); if (w.joey) q.at(0, w.hat ? 2.2 : 1.9, 0, 0, joey, .8);
    }, (g, t) => { g.rotation.z = st.cold ? sin(t * 34) * .05 : sin(t * 1.9) * .06; });
  };
  // bạn bé tí trốn trong áo quần: chuột túi con, cao chừng 1.3
  const joey = p => {
    const F = '#d98b4a', L = '#ffe6c4'; for (const s of [-1, 1]) { p.ball(s * .2, .08, .16, .13, F, { seg: 5, sy: .6, sz: 2.2 }); p.ball(s * .24, .3, -.02, .2, F, { seg: 6, sy: 1.1 }); p.ball(s * .27, .62, .2, .08, F, { seg: 5, sy: 1.7, rx: -.7 }); p.ball(s * .17, 1.38, -.04, .1, F, { seg: 6, sy: 2.6, rz: -s * .2 }); p.ball(s * .17, 1.38, .03, .055, '#ffb3a0', { seg: 5, sy: 2.8, rz: -s * .2 }); }
    p.ball(0, .5, 0, .3, F, { seg: 7, sy: 1.25 }); p.ball(0, .46, .12, .22, L, { seg: 6, sy: 1.2 }); p.ball(0, 1, .06, .32, F, { seg: 8, sy: .92 }); p.ball(0, .92, .33, .16, L, { seg: 6, sy: .75 }); p.ball(0, .97, .48, .055, INK, { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .14, 1.07, .33, .065, INK, { seg: 5 }); for (let i = 0; i < 4; i++) p.ball(0, .2 - i * .03, -.28 - i * .15, .13 - i * .018, F, { seg: 5 });
  };
  // mũ lông cừu có hai tai: quà của bà
  const woolHat = p => { for (const [x, y, z, r] of [[0, .3, 0, .62], [.45, .15, .25, .33], [-.45, .15, .25, .33], [.45, .15, -.25, .33], [-.45, .15, -.25, .33], [0, .12, .5, .32], [0, .12, -.5, .32], [0, .72, 0, .36], [.3, .6, .15, .28], [-.3, .6, .15, .28]]) p.ball(x, y, z, r, WOOL, { seg: 5 }); for (const s of [-1, 1]) { p.ball(s * .88, .12, .05, .34, SKIN, { seg: 6, sy: .5, sz: .5, rz: -s * .4 }); p.ball(s * .88, .12, .14, .2, '#ff9fb2', { seg: 5, sy: .5, sz: .5, rz: -s * .4 }); } };
  // đống lông vừa cắt, có cái kéo
  const fluff = p => { for (let i = 0; i < 9; i++) p.ball(cos(i * 2.4) * Math.sqrt(i) * .34, .35 + (i < 4 ? .45 : 0), sin(i * 2.4) * Math.sqrt(i) * .34, .5, WOOL, { seg: 6 }); };
  const pole = p => { p.cyl(0, 0, 0, .5, .16, '#a06a3c', { seg: 12 }); p.cyl(0, 0, 0, .15, 4.7, '#c98a4b', { seg: 8 }); p.box(0, 4.45, 0, .2, .2, 1.1, '#c98a4b'); p.ball(0, 4.85, 0, .24, '#ff7aa2', { seg: 6 }); };
  const gust = p => { const pt = i => i < 6 ? [i * 1.1 - 3, sin(i * .7) * .3] : [3 + sin((i - 6) * .75) * (1.1 - (i - 6) * .09), 1 - cos((i - 6) * .75) * (1.1 - (i - 6) * .09)]; for (let i = 0; i < 13; i++) { const [x, y] = pt(i), [u, v] = pt(i + 1), d = Math.hypot(u - x, v - y); p.box((x + u) / 2, (y + v) / 2 - .09, 0, d + .1, .18, .14, WHITE, { rz: Math.atan2(v - y, u - x), flat: 1 }); } };

  const T = {
    wind: 'Ối! Gió thổi bay hết quần áo rồi!', cold: EN("Brr! I'm cold!"), car: 'Quần áo bay sang bưu điện rồi. Con lên xe nhé!',
    run: EN('Run, run! Catch it!'), boo: EN('Peekaboo!'), joey: 'Hi hi! Tớ là Chuột Túi bé tí!', go: EN("I'm ready! Let's go!"), red: EN('Red light. Let’s wait!'), green: EN('Green light! Let’s walk!'), gift: 'Bà làm mũ lông cừu tặng con này!',
  };
  const low = s => s[0].toLowerCase() + s.slice(1), find = k => EN(`Find the ${k}!`), put = k => EN(`Put on the ${k}!`), on = k => [EN(`The ${k} ${W[k].pl ? 'are' : 'is'} on!`), W[k].vi + '!'], told = k => [EN(W[k].pl ? `Those are ${k}.` : `That's a ${k}.`), W[k].vi + '.'];
  const H0 = { shirt: 1.2, coat: 1.1, shorts: .5, skirt: .4, scarf: 1.4, hat: 3.4, glasses: 2.9, socks: 0, shoes: 0, gloves: .9 };          // món đồ bay tới đâu trên người Cừu

  C.mission({ id: 'c_be_clothes', thay: 'be_clothes', kid: 'bean', area: 'en', skill: 'en.be_quanao', title: 'Thợ giặt nhí', icon: '🧺', giver: 'nhome', levels: 1, total: 4,
    story: h => [`${h} ơi, Cừu Con vừa cắt lông, lạnh quá!`, 'Con lấy quần áo mặc cho bạn giúp bà nhé?'], end: 'Cừu Con ấm rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, H = C.blocks.home, O = C.blocks.post, at = (x, z, b = H) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const { k: K, no: N } = plan(), wear = {}, st = { cold: 1 }, line = []; let car;
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = (q, anim) => { C.pal.spot = q; C.pal.anim = anim || null; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 2, pitch = .36) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (!G.MUTE && G.BK && G.BK.note) G.BK.note(...a); }, whoosh = () => { if (!G.MUTE && G.BK && G.BK.noise) G.BK.noise(1.3, 600, .22); }, baa = () => note(420, .5, 'sawtooth', .07, 330), boing = () => note(260, .22, 'sine', .22, 760);
      const voice = async (t, icon) => { const i = m.d.icon; m.d.icon = icon; try { await m.say(t, 'cuu'); } finally { m.d.icon = i; } }, cuu = t => voice(t, '🐑');          // Cừu nói: hiện hình cừu

      // Cừu: S giữ chỗ đứng, tick lo đi theo bé, ngồi xe, nhún nhảy
      const S = { ...at(0, .9), yaw: 0, mode: '', hop: 0, g: null }; let last = C.now;
      const dress = o => { Object.assign(wear, o); const old = S.r; S.r = m.prop(p => sheep(p, st, wear), S.x, 0, S.z, { s: .8, sr: 1.2 }); S.r.g.position.y = .14; S.r.g.rotation.y = S.yaw; if (old) old.remove(); };
      const extra = [], tick = t => {
        const dt = Math.min(.1, t - last), g = S.r.g; last = t; for (const f of extra) f(t, dt);
        if (S.mode === 'follow') { const dx = P.x - S.x, dz = P.z - S.z, d = Math.hypot(dx, dz); st.walk = d > (st.walk ? 3.3 : 4.1); if (d > 26) { S.x = P.x - 3; S.z = P.z - 1; } else if (st.walk) { const s = Math.min(d - 3.1, Math.max(4, (d - 2.5) * 3) * dt); S.x += dx / d * s; S.z += dz / d * s; S.yaw = Math.atan2(dx, dz); } }
        if (S.mode === 'car' && P.car) { const c = P.car; S.x = c.x - sin(c.yaw) * 1.75; S.z = c.z - cos(c.yaw) * 1.75; S.yaw = c.yaw; g.position.set(S.x, 1.25 + Math.abs(sin(t * 5)) * .08, S.z); }
        else g.position.set(S.x, .14 + (st.walk ? Math.abs(sin(t * 11)) * .2 : 0) + S.hop, S.z); g.rotation.y = S.yaw;
      };
      dress({}); C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const hop = (n = 2) => m.tween(n * 380, u => { S.hop = Math.abs(sin(u * PI * n)) * .8; }).then(() => { S.hop = 0; });
      const sheepTo = async (x, z, b, ms = 700) => { S.mode = ''; const a = { x: S.x, z: S.z }, q = at(x, z, b); if (Math.hypot(q.x - a.x, q.z - a.z) > .4) S.yaw = Math.atan2(q.x - a.x, q.z - a.z); st.walk = 1; await m.tween(ms, u => { S.x = a.x + (q.x - a.x) * u; S.z = a.z + (q.z - a.z) * u; }); st.walk = 0; S.yaw = 0; };
      const fly = async (b, a, y0, q, y1, s0, s1, ms, arc = 2, spin = 0) => { const r = m.prop(b, a.x, y0, a.z, { shadow: false, s: s0 }), tw = m.tween(ms, u => { r.g.scale.setScalar(s0 + (s1 - s0) * u); r.g.rotation.y = spin * u; }); tw.catch(() => {}); await r.move(q.x, y1, q.z, ms, arc); await tw; r.remove(); };
      // món đồ bay vào đúng chỗ trên người Cừu, Cừu reo lên
      const wearIt = async (k, a, y0 = 2.6, s0 = .8, talk = null) => { await fly(W[k].b, a, y0, { x: S.x, z: S.z + .5 }, H0[k], s0, .8, 850, 2, PI * 2); st.cold = 0; dress({ [k]: 1 }); G.sfx('star'); st.joy = 1; baa(); const j = hop(3); j.catch(() => {}); if (talk) await talk; await cuu(on(k)); await j; st.joy = 0; };

      // dây phơi của bà ngay sau lưng Cừu
      const LY = 4.4, LZ = -.9; for (const s of [-1, 1]) { const q = at(s * 9.2, LZ); m.prop(pole, q.x, 0, q.z); } m.prop(p => p.box(0, 0, 0, 18.4, .06, .06, WHITE), H.x, LY, H.z + LZ, { shadow: false });
      const heap = m.prop(fluff, H.x - 9.6, 0, H.z + 2.3), hang = (k, x, sway = 1) => { const q = at(x, LZ + .1), r = m.prop(p => p.part(0, 0, 0, g => { g.at(0, -1.95, 0, 0, W[k].b, .92); for (const s of [-1, 1]) g.box(s * .45, -.28, .1, .12, .42, .12, '#ff9f43'); }, (g, t) => { g.rotation.x = sin(t * 2.3 + x) * .14 * sway; g.rotation.z = sin(t * 1.7 + x) * .05; }), q.x, LY, q.z, { shadow: false }); line.push(r); return r; };
      const perches = [], perch = (k, x, z, b) => { const q = at(x, z, b), r = m.prop(PERCH[k].b, q.x, 0, q.z, { sr: 1.3 }); perches.push(r); return r; };

      // mở: đồ đang phơi thì gió ào tới cuốn đi; hai món đậu ngay trong sân
      const sd = pick([-1, 1]), spot = { [K[0]]: sd * 6.4, [N[2]]: -sd * 6.4 }, pz = 2.2; for (const k of [K[0], N[2]]) perch(k, spot[k], pz);
      const wash = [K[1], K[0], K[2], N[2]].map((k, i) => ({ k, r: hang(k, [-6.8, -3.6, 3.6, 6.8][i]) }));
      lock(); bum(at(2.8, 7)); cam(0, 1.6, 20, H, 2.6, .3); const tc = cuu(T.cold); tc.catch(() => {}); await stand(0, 7.4); P.yaw = PI; await tc;
      whoosh(); const gs = [0, 1, 2, 3].map(i => { const r = m.prop(gust, H.x - 19 - i * 5, 2 + i * 1.3, H.z + 1 + i, { shadow: false }); r.move(H.x + 22, 3 + i, H.z + 1 + i, 1900 + i * 300, 1).then(() => r.remove()).catch(() => {}); return r; }); void gs;
      const blow = Promise.all(wash.map(async ({ k, r }, i) => { await m.nap(300 + i * 130); r.remove(); line.splice(line.indexOf(r), 1); const a = { x: r.x, z: r.z }; if (spot[k] != null) { const q = at(spot[k], pz); await fly(W[k].b, a, 2.4, q, 2.4, .9, .9, 1500, 3, PI * 4); const s = m.prop(PERCH[k].on, q.x, 0, q.z, { shadow: false }); wash[i].s = s; G.sfx('pop'); } else await fly(W[k].b, a, 2.4, at(24, 12 + i), 11, .9, .7, 1500, 2, PI * 5); })); blow.catch(() => {});
      const ts = m.say(T.wind); ts.catch(() => {}); await blow; await ts;

      // tìm món đồ đang đậu trên hai chỗ ngộ nghĩnh; món còn lại bay về dây phơi
      const hunt = async (key, k, no, b, mine, z) => {
        const o = (n, ok) => ({ ok, k: n, y: 4.6, at: at(mine[n], z + 1.9, b), build: p => p.at(0, 0, -1.9, 0, PERCH[n].on) });
        cam(0, 2.6, 18, b, 2.2, .42); bum(at(3, 9.4, b)); while (P.frozen) C.freeze(false);
        await m.choose({ key: key + k, label: `Find the ${k} (${low(W[k].vi)})`, shot: { ...at(0, 2.8, b), y: 2.2, yaw: 0, dist: 18, pitch: .42 }, options: [o(k, true), o(no, false)], ask: () => cuu(find(k)), explain: x => voice(told(x.k), '🐑') });
        lock();
      };
      const back = (n, x, b, z) => { const q = at(x, z, b); fly(W[n].b, q, 2.4, at(24, 0, b), 12, .9, .5, 1100, 2, PI * 4).catch(() => {}); };

      // 1. món thứ nhất: tìm, đội về, mặc cho Cừu
      wash.forEach(w => { if (w.s) w.s.remove(); }); await hunt('find-', K[0], N[2], H, spot, pz);
      { const q = at(spot[N[2]], pz); fly(W[N[2]].b, q, 2.4, at(-6.6, LZ), 2.4, .9, .9, 1100, 2, PI * 2).then(() => hang(N[2], -6.6)).catch(() => {}); }
      m.carry({ build: p => p.at(0, .15, 0, 0, W[K[0]].b, .85) }); G.sfx('pop'); free(); const t1 = cuu(put(K[0])); t1.catch(() => {}); await m.go({ x: S.x, z: S.z + 1.2 }, { r: 2.9, icon: '🐑' }); await t1;
      lock(); bum(at(-sd * 4.2, 3.6)); await stand(sd * 3, 3.2); P.yaw = -sd * PI / 2.2; cam(0, .9, 12.5); await m.nap(350); m.carry(null); await wearIt(K[0], P);

      // 2. một đôi: ốc sên cõng mỗi con một chiếc
      const sink = () => Promise.all(perches.splice(0).map(r => r.move(r.x, -5, r.z, 600).then(() => r.remove())));          // xong việc thì mấy bức tượng thụt xuống đất, nhường chỗ
      const pairUp = async (k, no, b, ok) => {
        await sink();
        const L = G.shuffle([[-7.4, 4.6], [7.4, 4.6], [pick([-3.2, 3.2]), 7.2]]), F = k2 => snail(p => p.at(0, 0, 0, 0, W[k2].one || W[k2].b, .8));
        bum(at(0, 11.4, b)); while (P.frozen) C.freeze(false);
        await m.collect({ key: ok + k, label: `Find the ${k} (${low(W[k].vi)})`, at: b.id, spots: L.map(a => at(...a, b)), shot: { ...at(0, 5, b), y: 1.8, yaw: 0, dist: 19, pitch: .5 }, items: [{ ok: true, k, build: F(k) }, { ok: true, k, build: F(k) }, { ok: false, k: no, build: F(no) }], ask: () => { bum(at(4.4, 10.6, b)); return cuu(find(k)); }, explain: x => voice(told(x.k), '🐑') });
        lock(); m.carry({ build: p => p.at(0, .15, 0, 0, W[k].b, .8) }); bum(at(-4.2, 3.6, b)); cam(0, .9, 12.5, b); await stand(3, 3.2, b); P.yaw = -PI / 2.2; m.carry(null); await wearIt(k, P);
      };
      await pairUp(K[1], N[0], H, 'pair-'); hang(N[0], 6.6); await m.nap(300);

      // 3. Cừu đứng sau xe, cùng sang bưu điện
      free(); S.mode = 'car'; { const q = at(4.6, 9.4); const go = m.ride('buggy', { say: T.car, at: q }); car = C.W.garage[C.W.garage.length - 1]; await go; } st.joy = 1; await m.rings([{ x: H.x - 12, z: H.z + 24 }], { r: 5, ry: PI / 2 }); line.splice(0).forEach(r => r.remove()); heap.g.visible = false; await m.rings([{ x: O.x - 24, z: O.z }], { r: 5 }); await m.rings([{ x: O.x - 8, z: O.z + 24 }], { r: 5, ry: PI / 2 });
      const sp3 = { [K[2]]: -sd * 6.4, [N[3]]: sd * 6.4 }; for (const k of [K[2], N[3]]) { perch(k, sp3[k], 1.6, O); wash.push({ s: m.prop(PERCH[k].on, O.x + sp3[k], 0, O.z + 1.6, { shadow: false }) }); }
      await m.go(at(0, 9, O), { icon: '📮', r: 4.5 }); st.joy = 0; m.unride(); lock(); { const q = at(-.4, 16.4, O); car.x = q.x; car.z = q.z; car.yaw = PI / 2; car.g.position.set(q.x, .14, q.z); car.g.rotation.y = PI / 2; }          // cất xe sau lưng máy quay; tới cảnh 4 thì gỡ hẳn
      cam(0, 3, 19, O, 2.2, .42); bum(at(3, 9.4, O)); await Promise.all([sheepTo(0, .5, O, 900), stand(0, 8.6, O)]); P.yaw = PI;
      wash.forEach(w => { if (w.s) w.s.remove(); }); await hunt('hop-', K[2], N[3], O, sp3, 1.6); back(N[3], sp3[N[3]], O, 1.6);

      // món đồ tự nhảy tưng tưng, úp chụp lên đầu anh
      const by = at(-sd * 1.6, 5.6, O), kk = K[2]; { bum(by); cam(-sd * 2.4, 3, 15.5, O); await stand(-sd * 6.4, 5.4, O); P.yaw = sd * PI / 2; }
      const toy = m.prop(W[kk].b, O.x + sp3[kk], 1.8, O.z + 1.6, { s: .8 }); await toy.move(at(-sd * 5.2, 3.2, O).x, 0, at(0, 3.2, O).z, 420, .8); boing(); let wob = 1;
      for (const [x, z] of [[-sd * 4, 3.6], [-sd * 2.8, 4.2]]) { const q = at(x, z, O); await toy.move(q.x, 0, q.z, 430, 1.9); boing(); await m.nap(120); }
      const covY = { hat: 1.6, shirt: .9, coat: .7, shorts: 1.3, skirt: 1.2 }[kk]; await toy.move(by.x, covY, by.z, 520, 2.6); G.sfx('pop'); const hood = t => { if (!wob) return; const a = C.pal.a.root.position; toy.g.position.set(a.x, a.y + covY + Math.abs(sin(t * 7)) * .18, a.z); toy.g.rotation.z = sin(t * 9) * .16; toy.g.rotation.y = sin(t * 5) * .5; }; extra.push(hood);
      bum(by, 'cheer'); while (P.frozen) C.freeze(false); m.shot({ ...at(-sd * 2.4, 3, O), y: 2, yaw: 0, dist: 15.5, pitch: .36 }); const t3 = cuu(T.run); t3.catch(() => {}); await m.go(by, { r: 2.3, icon: '👋' }); await t3;
      lock(); bum(by); P.yaw = Math.atan2(by.x - P.x, by.z - P.z); wob = 0; extra.splice(extra.indexOf(hood), 1); toy.x = by.x; toy.z = by.z; toy.y0 = toy.g.position.y; toy.g.rotation.set(0, 0, 0); const jq = at(sd * .9, 4.9, O), jo = m.prop(joey, by.x, 2, by.z, { s: .9 }); cam(sd * -.4, 2.4, 11.5, O, 2, .3);
      const up = toy.move(jq.x, 1.7, jq.z, 700, 1.6); up.catch(() => {}); boing(); await jo.move(jq.x, 0, jq.z, 600, 2.2); await up; let jump = 1; const jig = t => { if (jump) { const v = Math.abs(sin(t * 7)); jo.g.position.y = .14 + v * .7; toy.g.position.y = 1.6 + v * .7; } }; extra.push(jig); m.play('cheer', 900).catch(() => {});
      await voice(T.boo, '🦘'); const tj = voice(T.joey, '🦘'); tj.catch(() => {}); await m.nap(700); jump = 0; cam(0, .9, 12.5, O); toy.remove(); bum(at(sd * 4, 3.4, O)); const js = jo.move(S.x - sd * 2.4, 0, S.z + 1.6, 900, 1.2); js.catch(() => {}); await wearIt(kk, jq, 1.8, .8, tj); await js;

      // 4. đôi thứ hai, rồi cả đoàn đi bộ về nhà; Chuột Túi nhảy tót lên đầu Cừu
      jo.g.rotation.y = 0; jump = 1; toy.g.visible = false; C.W.garage = C.W.garage.filter(c => c !== car); C.scene.remove(car.g); await pairUp(K[3], N[1], O, 'pair2-');
      // tới góc đường: dừng lại, có đèn thì đợi hình người xanh rồi mới dắt Cừu qua vạch trắng; phố không có đèn thì đi luôn
      const cross = async () => {
        const den = C.den && C.den.near && C.den.near(P.x, P.z), l = den && typeof den.ph === 'number' ? den : null, go = () => !l || (l.ph === 6 && l.t < 4);
        lock(); m.shot({ ...at(-15.6, -19.5, O), y: 2.2, yaw: -1.1, dist: 16, pitch: .4 }); await Promise.all([sheepTo(-14.5, -16.2, O, 500), stand(-16.3, -16.3, O)]); P.yaw = S.yaw = PI;
        if (go()) cuu(T.green).catch(() => {}); else { while (l.ph === 6 || l.ph === 7) await m.nap(80); await cuu(T.red); while (!go()) await m.nap(80); G.sfx('star'); }
        await Promise.all([sheepTo(-14.5, 15.4, H, 1900), stand(-16.3, 14.9, H)]); S.mode = 'follow'; free();
      };
      extra.length = 0; jo.y0 = jo.g.position.y; boing(); await jo.move(S.x, 3.6, S.z, 500, 1.5); jo.remove(); dress({ joey: 1 }); hang(N[2], -5.6); hang(N[0], 5.6); heap.g.visible = true;
      free(); S.mode = 'follow'; const tg = cuu(T.go); tg.catch(() => {}); await m.go(at(-17, 9, O), { icon: '👣' }); await m.go(at(-16.3, -16.3, O), { icon: '🚦', r: 1.8 }); await tg; await cross(); await m.go(at(0, 9), { icon: '🏡', r: 3.4 });

      // kết: bà làm mũ từ đống lông vừa cắt, ba bạn thành ba chú cừu
      lock(); cam(0, 2.6, 18, H, 2.4, .34); bum(at(3.6, 5.6)); await Promise.all([sheepTo(0, 2.2, H, 800), stand(-3.6, 5.6)]); P.yaw = 0; S.yaw = 0; heap.remove(); const ph = m.prop(woolHat, heap.x + .55, .35, heap.z, { s: .9, shadow: false }), hh = m.prop(woolHat, heap.x - .55, .35, heap.z, { s: .9, shadow: false }), pb = C.pal.a.root.position;
      const tl = m.say(T.gift); tl.catch(() => {}); await m.nap(350); await Promise.all([hh.move(P.x, 2, P.z, 1000, 3), ph.move(pb.x, 2, pb.z, 1200, 4)]); hh.remove(); m.carry({ build: p => p.at(0, -.42, 0, 0, woolHat, .95) }); extra.push(() => { C.pal.yaw = 0; ph.g.position.set(pb.x, pb.y + 2.55, pb.z); }); ph.g.scale.setScalar(1); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await tl;
      P.anim = 'cheer'; C.pal.anim = 'cheer'; st.joy = 1; baa(); const y0 = S.yaw, tw = m.tween(1500, u => { S.yaw = y0 + u * PI * 4; }); tw.catch(() => {}); await hop(4); await tw; S.yaw = 0; await m.nap(700); P.anim = 'idle'; C.pal.anim = null;
    },
    lines: () => [...Object.values(T), ...Object.keys(W).flatMap(k => [find(k), put(k), ...on(k), ...told(k)])] });
})();


// Nhiệm vụ Bean (thay trò be_count): Bác tài xe buýt sở thú. Chạm từng bạn, bạn nhảy lên xe và đọc số; số cuối cùng là tất cả. Chở ra công viên, lái xe đón khách mới,
// về sở thú mỗi bạn một phòng trong khách sạn cửa sổ tròn. Bất ngờ: chiếc mũ bác tài cứ nhúc nhích cả chuyến… hoá ra có bạn ếch đi xe trốn vé!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', CREAM = '#fff8ea', SUN = '#ffd23f', ORANGE = '#ff9a3d', TEAL = '#2fb8a6', WHITE = '#ffffff';
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'], ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const COL = ['', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#ff7ab0', '#1fb6a6', '#e0533d', '#5a6ff0', '#8a5a34'];          // màu số y như thẻ số của trò cũ
  const THING = { 1: 'cat', 2: 'duck', 3: 'fish', 4: 'bee', 5: 'frog', 6: 'duck', 7: 'bee', 8: 'fish', 9: 'cat', 10: 'duck' }, many = n => (n === 1 || THING[n] === 'fish' ? THING[n] : THING[n] + 's');
  const told = n => [EN(`${NUM[n]} ${many(n)}!`), VN[n] + '!'], thats = n => EN(`That's ${NUM[n]}.`), day = n => `Đây là số ${VN[n].toLowerCase()}.`;
  const chant = n => { if (n === 1) return EN('one'); const s = NUM.slice(1, n + 1).join(', '); return EN(s[0].toUpperCase() + s.slice(1) + '!'); };
  const T = { ask: EN('How many?'), askVn: 'Có mấy bạn?', touch: 'Con chạm vào từng bạn nhé.', ride: 'Bác tài lái xe buýt tới công viên đón khách nào!', join: 'Cho các bạn đi cùng với nhé!', back: 'Đủ khách rồi! Mình về sở thú nào!', frog: 'A, Ếch Cốm ở trong mũ!', full: 'Phòng nào cũng có bạn ở rồi. Vui quá!' };

  // ---------- các bạn thú: mặt quay về nam, cao khoảng 1.6
  const eyes = (p, y, z, dx, r = .1) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 6 }); p.ball(s * dx + r * .35, y + r * .4, z + r * .75, r * .4, WHITE, { seg: 4 }); } };
  const cheeks = (p, y, z, dx) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .09, '#ff9fb2', { seg: 5, sz: .5 }); };
  const PET = {
    cat(p) { const c = '#ff9f4a'; p.ball(0, .48, 0, .5, c, { seg: 9 }); p.ball(0, 1.15, .05, .55, c, { seg: 9, sy: .88 }); for (const s of [-1, 1]) { p.cone(s * .33, 1.48, 0, .2, .4, c, { seg: 4, rz: -s * .25 }); p.ball(s * .27, .1, .3, .17, CREAM, { seg: 6 }); p.box(s * .5, 1.02, .42, .34, .03, .03, WHITE, { rz: s * .12 }); } p.ball(.5, .75, -.3, .13, c, { seg: 6, sy: 3, rz: -.4 }); p.ball(0, 1, .45, .2, CREAM, { seg: 7, sy: .7 }); p.ball(0, 1.08, .62, .06, '#ff6f91', { seg: 5 }); eyes(p, 1.22, .52, .2); },
    duck(p) { const c = '#ffd52e'; p.ball(0, .5, -.05, .56, c, { seg: 9, sy: .85, sz: 1.1 }); p.cone(0, .5, -.62, .2, .4, c, { seg: 5, rx: -.9 }); p.ball(0, 1.18, .08, .47, c, { seg: 9 }); p.ball(0, 1.06, .56, .22, '#ff8a2b', { seg: 8, sy: .45, sz: 1.1 }); for (const s of [-1, 1]) { p.ball(s * .54, .55, 0, .26, '#ffbf1f', { seg: 6, sx: .5, sz: 1.3, sy: .75 }); p.ball(s * .22, .07, .3, .2, '#ff8a2b', { seg: 6, sy: .4, sz: 1.3 }); } p.ball(0, 1.68, 0, .09, c, { seg: 5, sy: 1.7 }); eyes(p, 1.28, .47, .2); },
    // cá ngồi trong bát nước
    fish(p) { const c = '#ff6f61'; p.cyl(0, 0, 0, .42, .55, '#8edbff', { seg: 10, r2: .66 }); p.cyl(0, .5, 0, .7, .1, WHITE, { seg: 10 }); p.cyl(0, .56, 0, .6, .06, '#49b8f0', { seg: 10 }); p.ball(0, 1.08, .05, .52, c, { seg: 9, sy: .95, sz: .85 }); p.cone(0, 1.45, -.05, .22, .42, SUN, { seg: 4 }); for (const s of [-1, 1]) p.ball(s * .58, 1.05, 0, .22, SUN, { seg: 6, sy: 1.2, sz: .35, rz: s * .5 }); for (const y of [-.05, .05]) p.ball(0, .92 + y, .5, .1, '#ffd9d0', { seg: 6, sy: .5, sz: .6 }); eyes(p, 1.22, .44, .22, .12); cheeks(p, 1.02, .42, .32); },
    bee(p) { p.ball(0, .72, 0, .55, SUN, { seg: 9, sy: .92, sz: 1.1 }); for (const z of [-.12, -.4]) p.cyl(0, .72, z, z < -.3 ? .47 : .55, .14, INK, { seg: 10, rx: PI / 2 }); p.cone(0, .72, -.55, .1, .3, INK, { seg: 5, rx: -PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .5, 1.32, -.15, .38, '#d8f3ff', { seg: 8, sz: .3, rz: -s * .5, sy: 1.15 }); p.cyl(s * .17, 1.12, .25, .03, .36, INK, { seg: 4, rz: -s * .3 }); p.ball(s * .29, 1.5, .25, .09, INK, { seg: 5 }); p.ball(s * .2, .12, .1, .11, INK, { seg: 5 }); p.cyl(s * .2, .1, .1, .04, .25, INK, { seg: 4 }); } eyes(p, .86, .54, .2, .11); cheeks(p, .66, .53, .32); p.box(0, .62, .6, .18, .05, .05, '#a8434f'); },
    frog(p) { const c = '#6fcf4a'; p.ball(0, .45, 0, .52, c, { seg: 9, sy: .85 }); p.ball(0, 1, .06, .58, c, { seg: 9, sy: .75 }); for (const s of [-1, 1]) { p.ball(s * .48, .2, .05, .27, c, { seg: 7, sy: .75, sz: 1.4 }); p.ball(s * .32, 1.4, .1, .22, c, { seg: 7 }); p.ball(s * .32, 1.44, .22, .17, WHITE, { seg: 7 }); p.ball(s * .32, 1.45, .36, .08, INK, { seg: 5 }); } p.box(0, .88, .6, .4, .05, .05, '#a8434f'); cheeks(p, .98, .54, .4); },
  };
  const num = (p, n, x, y, z, w) => p.sign(x, y, z, String(n), { w, h: w, bg: 'none', fg: COL[n], board: false });
  const ticket = n => p => { p.cyl(0, 0, 0, .37, .08, INK, { rx: PI / 2, seg: 10, flat: 1 }); p.cyl(0, 0, .03, .32, .08, SUN, { rx: PI / 2, seg: 10, flat: 1 }); p.sign(0, -.29, .13, String(n), { w: .6, h: .6, bg: 'none', fg: INK, board: false }); };
  // chấm tròn xếp như thẻ số cũ: tới 5 thì một hàng, hơn 5 thì năm trên, còn lại dưới
  const dots = (n, k) => Array.from({ length: n }, (_, i) => (n > 5 ? [(i % 5 - 2) * k, i < 5 ? k : 0] : [(i - (n - 1) / 2) * k, k / 2]));
  const board = (p, n, y, s = 1) => p.at(0, y, 0, 0, q => { q.soft(0, 0, 0, 2.9, 3.3, .3, COL[n], { b: .14 }); q.soft(0, .15, .1, 2.55, 3, .3, CREAM, { b: .12 }); num(q, n, 0, 1.12, .29, 2); for (const [x, h] of dots(n, .47)) q.cyl(x, .5 + h, .2, .2, .16, COL[n], { rx: PI / 2, seg: 9, flat: 1 }); }, s);
  // biển ở bến xe, cổng qua bằng xe, khách sạn có đúng ngần ấy cửa sổ tròn
  const stop = n => p => { p.cyl(0, 0, -1.7, .5, .16, '#5b6478', { seg: 12 }); p.cyl(0, 0, -1.7, .13, .6, '#5b6478', { seg: 8 }); p.at(0, 0, -1.7, 0, q => { board(q, n, .3); q.soft(0, 3.6, 0, 1.5, .5, .6, ORANGE, { b: .15 }); for (const s of [-1, 1]) q.cyl(s * .42, 3.53, .2, .16, .2, INK, { rx: PI / 2, seg: 8 }); for (const s of [-1, 0, 1]) q.box(s * .4, 3.8, .28, .28, .2, .05, '#cdeeff', { flat: 1 }); }); };
  const gate = n => p => { for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) p.cyl(s * 2.35, i * .75, 0, .3, .75, i % 2 ? CREAM : COL[n], { seg: 10 }); p.ball(s * 2.35, 4, 0, .42, SUN, { seg: 9 }); } p.soft(0, 3.55, -.1, 5.2, .4, .5, COL[n], { b: .15 }); board(p, n, 3.75, 1.08); };
  const RW = 1, WY = 1.25, HZ = -3.1, wins = n => dots(n, RW).map(([x, y]) => [x, WY + (n > 5 ? y : .5)]);
  const hotel = (n, lit) => p => p.at(0, 0, HZ, 0, q => {
    q.soft(0, 0, 0, 5.7, 3.2, 2, lit ? '#ffe9b8' : CREAM, { b: .2 }); q.box(0, 0, 0, 5.9, .3, 2.2, COL[n]); q.soft(0, 3.1, 0, 6.1, .4, 2.4, COL[n], { b: .15 }); for (const s of [-1, 1]) q.cone(s * 2.6, 3.45, 0, .5, .9, SUN, { seg: 7 });
    for (const [x, y] of wins(n)) { q.cyl(x, y, .95, .47, .14, COL[n], { rx: PI / 2, seg: 12, flat: 1 }); q.cyl(x, y, 1.02, .39, .12, lit ? '#fff1a0' : '#3c4a86', { rx: PI / 2, seg: 12, flat: 1 }); }
    q.soft(0, 3.45, .1, 2.2, 1.95, .5, COL[n], { b: .15 }); q.soft(0, 3.55, .22, 1.95, 1.75, .5, CREAM, { b: .12 }); num(q, n, 0, 3.55, .5, 1.7);
  });

  // ---------- xe buýt hổ hai tầng, mui trần: hàng ghế sau cao, hàng ghế trước thấp để thấy đủ mười bạn
  const HI = [.62, 2.4], LO = [-.62, 1.62], seatOf = (i, n) => { const [x, y] = n > 5 && i > 4 ? LO : HI, k = n > 3 ? .96 : 1.3; return [x, y, n > 5 ? -2.75 + (i % 5) * k : -.83 + (i - (n - 1) / 2) * k]; };
  const bus = (p, wheel) => {
    p.soft(0, .4, 0, 2.5, 1.2, 6.2, ORANGE, { b: .28 }); p.soft(.62, 1.5, -.85, 1.22, .88, 4.4, ORANGE, { b: .12 }); p.box(-.62, 1.52, -.85, 1.2, .08, 4.3, CREAM); p.box(.62, 2.32, -.85, 1.1, .07, 4.3, CREAM); p.box(-1.2, 1.55, -.85, .08, .26, 4.3, SUN); p.box(1.2, 2.3, -.85, .08, .45, 4.4, SUN); p.box(0, 1.5, 1.36, 2.4, .6, .1, SUN);
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) p.cone(s * 1.24, i % 2 ? 1.42 : .6, -2.6 + i * .85, .2, i % 2 ? -.6 : .6, INK, { seg: 4, sz: .3, flat: 1 }); wheel(s * 1.15, 1.95, .55, CREAM); wheel(s * 1.15, -1.95, .55, CREAM); }
    // mặt hổ ở đầu xe
    p.soft(0, 1.2, 2.62, 2.4, .5, .9, ORANGE, { b: .2 }); for (const s of [-1, 1]) { p.ball(s * .95, 1.85, 2.75, .34, ORANGE, { seg: 9, sz: .6 }); p.ball(s * .95, 1.85, 2.92, .2, '#ffc7b0', { seg: 7, sz: .5 }); p.ball(s * .58, 1.32, 3.05, .27, WHITE, { seg: 9, sz: .5 }); p.ball(s * .55, 1.32, 3.17, .15, INK, { seg: 7, sz: .5 }); p.ball(s * .27, .82, 3.08, .32, CREAM, { seg: 8, sy: .8, sz: .7 }); } p.ball(0, 1, 3.28, .16, '#ff6f91', { seg: 7, sy: .8 }); for (const x of [-.25, 0, .25]) p.box(x, 1.52, 3.06, .1, .22, .08, INK, { flat: 1 });
    p.part(0, 1.2, -3.05, q => { for (let i = 0; i < 4; i++) q.ball(0, i * .27, -.12 - i * .08, .17, i % 2 ? INK : ORANGE, { seg: 7 }); }, () => {});
  };
  C.car({ id: 'c_count_bus', name: 'Xe buýt hổ', icon: '🚌', speed: 12, seat: [-.55, .95, 1.95], seat2: [.55, .95, 1.95], build: bus });
  const plate = n => p => { p.cyl(0, 0, 0, .1, .9, '#5b6478', { seg: 6 }); board(p, n, .75, .62); p.at(0, .75, 0, 0, q => { q.soft(0, .15, -.1, 2.55, 3, .3, CREAM, { b: .12 }); q.sign(0, .5, -.27, String(n), { w: 2.4, h: 2.4, bg: 'none', fg: COL[n], board: false, ry: PI }); }, .62); };      // hai mặt đều có số
  // mũ bác tài: phần chóp biết nhấc lên, bên trong có đôi mắt ếch
  const hat = st => p => { p.cyl(0, 0, 0, .74, .42, '#2f6fd0', { seg: 16, r2: .8 }); p.cyl(0, .02, 0, .77, .16, SUN, { seg: 16 }); p.soft(0, 0, .72, 1.05, .1, .6, INK, { b: .05 }); p.part(0, .4, 0, q => { q.cyl(0, 0, 0, .98, .34, '#3f8cff', { seg: 16, r2: .86 }); q.sign(0, -.12, 1, '🚌', { w: .55, h: .55, bg: 'none', board: false }); }, () => {}); p.part(0, .1, 0, q => { q.ball(0, 0, 0, .5, '#6fcf4a', { seg: 9, sy: .6 }); for (const s of [-1, 1]) { q.ball(s * .26, .32, .3, .2, '#6fcf4a', { seg: 7 }); q.ball(s * .26, .34, .42, .15, WHITE, { seg: 7 }); q.ball(s * .26, .34, .54, .07, INK, { seg: 5 }); } }, () => {}); st.p = p; };
  const trophy = p => { p.cyl(0, 0, 0, .7, .25, '#7a4a2b', { seg: 12 }); p.cyl(0, .2, 0, .16, .4, SUN, { seg: 8 }); p.at(0, .3, 0, PI / 2, q => bus(q, (x, z, r) => q.cyl(x, r, z, r, .3, INK, { rz: PI / 2, seg: 8 })), .4); };

  C.mission({ id: 'c_be_count', kid: 'bean', thay: 'be_count', area: 'so', skill: 'so.be_dem', title: 'Bác tài đếm khách', icon: '🚌', giver: 'nzoo', levels: 3, total: [3, 3, 3],
    story: ['Con làm bác tài, đi đón khách nhé?', 'Mình cùng đếm nhé. Con chạm vào từng bạn một.'], end: 'Bean đếm giỏi quá!',
    steps: async (m, lv) => {
      const P = C.player, W = C.W, Z = C.blocks.zoo, K = C.blocks.park, TH = window.THREE, bot = C.auto && C.auto !== 'walk', pick = a => a[Math.floor(Math.random() * a.length)];
      // mỗi lượt ba số khác nhau: khách lượt đi, khách lượt về, lượt về thêm một bạn ếch
      let n1, n2; if (lv === 1) [n1, n2] = pick([[3, 1], [1, 2]]); else if (lv === 2) [n1, n2] = pick([[5, 3], [2, 4], [3, 4]]); else { n2 = pick([6, 7, 8, 9]); n1 = pick([6, 7, 8, 9, 10].filter(x => x !== n2 && x !== n2 + 1)); }
      const n3 = n2 + 1, near = n => ALL.filter(x => (lv === 3 ? Math.abs(x - n) < 4 : lv === 2 ? x <= 5 : x <= 3) && x !== n), nums = n => [n, ...G.shuffle(near(n)).slice(0, lv > 1 ? 2 : 1)];
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, pal = (b, x, z) => { C.pal.spot = b ? { x: b.x + x, z: b.z + z } : null; }, cam = (b, x, z, y, dist, pitch) => m.shot({ x: b.x + x, z: b.z + z, y, yaw: 0, dist, pitch });
      const put = async (b, x, z) => { if (bot) C.tp(b.x + x, b.z + z); else await m.walk(b.x + x, b.z + z); }, note = (i, d = .16) => { if (!G.MUTE && G.BK) G.BK.note(330 * 2 ** (i / 6), d, 'triangle', .2); };
      let live = true; m.clean(() => { live = false; pal(null); });
      // cún theo chân bé hay ngồi lẫn vào hàng khách, làm bé đếm nhầm: cho cún nghỉ tới khi xong việc
      { const pet = C.vatnuoi && C.vatnuoi.g; if (pet && pet.parent) { const home = pet.parent; home.remove(pet); m.clean(() => home.add(pet)); } }

      // ---- đoàn khách. wait: còn đợi đếm thì nhảy tưng tưng, đếm rồi thì đứng yên
      const zoo = [], deck = new TH.Group(), v3 = new TH.Vector3(); let car = null, conga = null, st = {}, peek = THING[n1] === 'frog' ? 0 : 1;          // đang đếm năm bạn ếch thì ếch trong mũ nấp kỹ
      const tick = (now, dt) => {
        zoo.forEach((r, i) => { r.g.rotation.z = r.wait ? sin(now * 5 + i) * .1 : sin(now * 2 + i) * .03; if (r.wait === 1) r.g.position.y = .14 + Math.abs(sin(now * 4 + i * .7)) * .45; });
        if (car) car.parts[0].g.rotation.z = sin(now * 6) * .5;
        if (st.p && st.p.parts[0].g) { const k = peek * Math.max(0, sin(now * 1.1) - .35) / .65, [top, frog] = st.p.parts; top.g.position.y = .4 + k * .62; top.g.rotation.z = k * .25 + (k > 0 ? sin(now * 22) * .05 : 0); frog.g.visible = peek > 0; frog.g.position.y = .1 + k * .42; frog.g.rotation.y = sin(now * 3) * .4; }
        if (conga) { let a = P; const d0 = hyp(P.x - conga.x, P.z - conga.z); if (d0 > 1.2) conga.on = true; if (conga.on) conga.list.forEach((r, i) => { const g = r.g.position, dx = a.x - g.x, dz = a.z - g.z, d = hyp(dx, dz), want = i ? 1.15 : 1.9; if (d > want) { const s = Math.min(d - want, Math.max(5, d * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; g.y = .14 + Math.abs(sin(now * 11 + i)) * .35; r.g.rotation.y = Math.atan2(dx, dz); } else g.y = .14; a = g; }); }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
      const guest = (kind, x, z, s) => { const r = m.prop(PET[kind], x, 0, z, { s, sr: s * .75 }); r.s = s; r.kind = kind; zoo.push(r); return r; };
      const tag = (r, n) => { const t = m.prop(ticket(n), 0, 0, 0, { shadow: false }); t.g.position.set(0, .5, r.kind === 'fish' ? .72 : .68); r.g.add(t.g); };
      const gone = r => { zoo.splice(zoo.indexOf(r), 1); r.remove(); r.g.removeFromParent(); };
      // bay theo vòng cung tới đích (đích có thể đang chạy); xong thì rơi vào to.parent nếu có
      const fly = async (r, to, ms, arc, s) => { const g = r.g; if (g.parent !== C.scene) { g.getWorldPosition(v3); const x = v3.x, y = v3.y, z = v3.z; C.scene.add(g); g.position.set(x, y, z); g.rotation.y = 0; C.shadow(g, .8); } const a = g.position.clone(), s0 = r.s, s1 = s || r.s; await m.tween(ms, u => { if (!live) return; const b = to(); g.position.set(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u + sin(u * PI) * arc, a.z + (b.z - a.z) * u); g.scale.setScalar(s0 + (s1 - s0) * u); }); r.s = s1; };
      const land = (r, b, x, z, ms = 700, arc = 2.4, s) => fly(r, () => v3.set(b.x + x, .14, b.z + z), ms, arc, s);
      const sit = async (r, i, n) => { const q = seatOf(i, n), w = new TH.Vector3(); r.wait = 0; await fly(r, () => car.g.localToWorld(w.set(...q)), 520, 2.2, n > 3 ? .68 : .95); C.unshadow(r.g); deck.add(r.g); r.g.position.set(...q); r.g.rotation.y = -PI / 2; };
      const bounce = (r, i) => { const y = r.g.position.y; note(i); return m.tween(340, u => { if (!live) return; r.g.position.y = y + sin(u * PI) * .55; r.g.scale.setScalar(r.s * (1 + sin(u * PI) * .22)); }); };
      const sing = async list => { const say = m.say(chant(list.length)); say.catch(() => {}); for (let i = 0; i < list.length; i++) { bounce(list[i], i).catch(() => {}); await m.nap(450); } await say; await m.nap(300); };
      const dock = async (b, x, z, yaw = PI / 2, ms = 800) => { const x0 = P.x, z0 = P.z, y0 = P.yaw, d = Math.atan2(sin(yaw - y0), cos(yaw - y0)); await m.tween(ms, u => { if (!live || !P.car) return; P.v = 0; P.x = x0 + (b.x + x - x0) * u; P.z = z0 + (b.z + z - z0) * u; P.yaw = y0 + d * u; }); };
      const confetti = (x, z) => { const c = m.prop(p => { for (let i = 0; i < 40; i++) p.ball(((i * 37) % 23) * .5 - 5.5, ((i * 17) % 13) * .6, ((i * 29) % 11) * .5 - 2.5, .15, COL[1 + i % 9], { seg: 4, sz: .5, flat: 1 }); }, x, 8, z, { shadow: false }); c.move(x, -9, z, 3600).then(() => c.remove()).catch(() => {}); };
      const wrong = o => m.say([thats(o.k), day(o.k)]), ask = (list, before) => async again => { if (before) await before(); if (again) list.forEach((r, i) => setTimeout(() => { if (live && list.includes(r)) bounce(r, i).catch(() => {}); }, i * 200)); await m.say(again ? [T.ask, T.askVn] : T.ask); };
      const quiz = (n, build, list, o) => m.choose({ key: 'dem-' + n, label: `Đếm ${n}`, options: nums(n).map(j => ({ ok: j === n, k: j, color: WHITE, y: 3, build: build(j) })), ask: ask(list, o.before), explain: wrong, ...o });
      // số vừa đếm được gắn lên đuôi xe
      let sign = null; const hang = async (n, from) => { if (sign) sign.g.removeFromParent(); const s = sign = m.prop(plate(n), from.x, 1, from.z, { shadow: false }), w = new TH.Vector3(); s.s = 1; await fly(s, () => car.g.localToWorld(w.set(.62, 2.35, -3.1)), 800, 2.5); deck.add(s.g); s.g.position.set(.62, 2.35, -3.1); s.g.rotation.y = -PI / 2; G.sfx('correct'); };

      // ===== 1. Sở Thú: chạm từng bạn, bạn nào được chạm thì nhảy lên xe và có số
      m.unride(); lock(); m.carry({ build: hat(st) }); P.held.scale.setScalar(.86); const wreck = c => { W.garage = W.garage.filter(x => x !== c); C.scene.remove(c.g); C.unshadow(c.g); };
      car = C.spawnCar('c_count_bus', Z.x, Z.z + 1.2, PI / 2); car.g.add(deck); m.clean(() => wreck(car));
      const rows = n1 > 5 ? i => [(i % 5 - 2) * 3.1, i < 5 ? 5.6 : 8.6] : i => [(i - (n1 - 1) / 2) * 3.6, 6.8];
      let line = Array.from({ length: n1 }, () => guest(THING[n1], Z.x, Z.z - 5, 1.2)); cam(Z, 0, 5.4, 2, 21, .52); pal(Z, 9.4, 11.5);
      await Promise.all([put(Z, 0, 12.4), ...line.map(async (r, i) => { await m.nap(i * 110); const [x, z] = rows(i); await land(r, Z, x, z, 900, 5); r.x = Z.x + x; r.z = Z.z + z; r.wait = 1; G.sfx('pop'); })]);
      const S = line.map((r, i) => { const s = m.station({ pad: false, y: 2 }, r.x, r.z, i); s.r = 1.9; s.who = r; return s; }), on1 = []; let q = Promise.resolve(); free();
      while (S.some(s => !s.off)) {
        const s = await m.step(() => S, { quick: true, bot: l => l[0], nag: () => m.say(T.touch).catch(() => {}) }), i = on1.length, r = s.who; s.kill(); on1.push(r);
        q = q.then(async () => { tag(r, i + 1); G.sfx('pop'); note(i); const go = sit(r, i, n1); if (lv < 3 || i > 4) await Promise.all([m.say(EN(NUM[i + 1])), go]); else { await go; if (i === 4) await sing(on1.slice(0, 5)); } }); q.catch(() => {});
      }
      lock(); await q; await m.nap(300);
      // hơn 5 bạn thì có khách ngồi ghế thấp: lùi biển ra và nhìn từ cao hơn, biển giữa không che mất bạn nào
      const low = n1 > 5; await quiz(n1, stop, on1, { at: { x: Z.x, z: Z.z + (low ? 10.8 : 9.6) }, gap: lv > 1 ? 6 : 7.4, shot: { x: Z.x, z: Z.z + (low ? 8.2 : 7.4), y: 2.2, dist: low ? 23 : 22, pitch: low ? .84 : .66 }, after: async () => { C.freeze(true); cam(Z, 0, 2.4, 2.4, 15, .4); await Promise.all([hang(n1, P), m.say(told(n1))]); } });

      // ===== 2. lái xe ra công viên: xuống xe đếm lại vẫn từng ấy bạn; rồi lái qua đón khách mới
      { const old = car, go = m.ride('c_count_bus', { at: { x: old.x, z: old.z }, say: T.ride }); car = W.garage[W.garage.length - 1]; car.yaw = car.g.rotation.y = old.yaw; car.g.add(deck); wreck(old); pal(null); m.shot(null); free(); await go; }
      await m.go('park', { icon: '🎡' }); lock(); cam(K, 0, 6.4, 1.8, 19, .46); await dock(K, 0, 5.4);
      const step1 = n1 > 5 ? 1.75 : 2.3; await Promise.all(on1.map(async (r, i) => { await m.nap(i * 130); await land(r, K, (i - (n1 - 1) / 2) * step1, 9.6, 600, 2, n1 > 5 ? .95 : 1.15); G.sfx('pop'); })); if (lv < 3) await sing(on1); else await m.nap(500);
      sign.g.removeFromParent(); sign = null; await Promise.all([dock(K, -9.6, 8.2, PI / 2, 900), ...on1.map(async (r, i) => { await m.nap(i * 90); await land(r, K, (i - (n1 - 1) / 2) * .9, -5.6, 900, 5, .4); gone(r); })]); peek = 1;
      const gap = Math.min(5.5, 13.2 / Math.max(1, n2 - 1)), X = i => 8 - (n2 - 1 - i) * gap, pend = Array.from({ length: n2 }, (_, i) => { const r = guest(THING[n2], K.x + X(i), K.z - 4, n2 > 5 ? .95 : 1.2); r.i = i; return r; }), on2 = [], jobs = []; cam(K, 0, 5.6, 2, 23, .56);
      await Promise.all([m.say(T.join), ...pend.map(async (r, i) => { await m.nap(i * 90); await land(r, K, X(i), 2.8, 700, 3); r.x = K.x + X(i); r.z = K.z + 2.8; r.wait = 1; })]);
      let last = 0; const board2 = now => { if (!pend.length || !P.car || now - last < .38) return; let b = null, d = 3.7; if (Math.abs(P.z - K.z - 7) > 8) return; for (const r of pend) { const e = Math.abs(P.x - r.x); if (e < d) { d = e; b = r; } } if (!b) return; last = now; pend.splice(pend.indexOf(b), 1); const i = on2.push(b) - 1; tag(b, i + 1); G.sfx('pop'); note(i); const j = sit(b, i, n2); j.catch(() => {}); jobs.push(j); };
      W.ticks.add(board2); m.clean(() => W.ticks.delete(board2)); free();
      while (pend.length) { const a = pend.reduce((x, y) => (hyp(P.x - y.x, P.z - y.z) < hyp(P.x - x.x, P.z - x.z) ? y : x)); await m.go({ x: a.x, z: K.z + 7.6 }, { r: 3.4, icon: '👋' }); await m.nap(200); }
      lock(); W.ticks.delete(board2); await Promise.all(jobs); cam(K, .5, 6.6, 2.4, 15, .4); await dock(K, 0, 7); await sing(on2);
      const side = async () => { for (let k = 0; k < 80 && P.path; k++) await m.nap(60); await dock(K, 0, 13.6, PI / 2, 500); };
      await quiz(n2, gate, on2, { at: { x: K.x, z: K.z + 5.4 }, gap: 8.4, before: side, shot: { x: K.x, z: K.z + 7.4, y: 3.2, dist: 25, pitch: .47 }, after: async () => { C.freeze(true); const f = { x: P.x, z: P.z }; confetti(P.x, P.z); cam({ x: f.x, z: f.z }, 0, 1, 3, 16, .42); await dock({ x: 0, z: 0 }, f.x, f.z + 1.4, PI / 2, 500); await Promise.all([hang(n2, f), m.say(told(n2))]); } });

      // ===== 3. về sở thú: ếch nhảy ra khỏi mũ, đếm lại cả hàng; dắt cả đoàn tới khách sạn có đủ phòng
      free(); await m.go('zoo', { icon: '🦒', say: T.back }); lock(); cam(Z, 0, 6.2, 1.8, 19, .48); await dock(Z, 0, 4.4); m.unride(); car.g.position.set(car.x, .14, car.z); pal(Z, 11.4, 8); C.pal.x = Z.x + 11.4; C.pal.z = Z.z + 8;
      const gap3 = n3 > 5 ? 1.7 : 2.3, X3 = i => (i - (n3 - 1) / 2) * gap3; await put(Z, Math.min(9.6, X3(n3 - 1) + 2.4), 9.6); P.yaw = 0; const s3 = n3 > 5 ? .92 : 1.15;
      await Promise.all(on2.map(async (r, i) => { await m.nap(i * 130); await land(r, Z, X3(i), 9.2, 600, 2, s3); G.sfx('pop'); }));
      sign.g.removeFromParent(); sign = null; peek = 0; const frog = guest('frog', P.x, P.z, .6), cap = m.prop(hat({}), 0, 0, 0, { shadow: false }); st = {}; m.carry(null); cap.g.scale.setScalar(.46); cap.g.position.set(0, 1.4, -.22); cap.g.rotation.x = -.25; cap.g.children.forEach((c, i) => { if (i === cap.g.children.length - 1) c.visible = false; }); frog.g.add(cap.g); frog.g.position.y = 2.9; G.sfx('star'); cam(Z, 1, 7.6, 1.8, 16, .42); await Promise.all([land(frog, Z, X3(n3 - 1), 9.2, 1100, 3.2, s3), m.say(T.frog)]); tag(frog, n3); const all3 = [...on2, frog]; await sing(all3);
      // xe tự chạy đi, ba khách sạn mọc lên; hỏi lại thì cả đoàn đứng lại thành hàng, quay mặt ra cho bé đếm
      { const x0 = car.g.position.x; cam(Z, 0, 6.6, 2.6, 21, .5); await m.tween(1100, u => { if (live) car.g.position.x = x0 + 26 * u * u; }); car.g.visible = false; }
      const at3 = { x: Z.x, z: Z.z + 10 }, g3 = 7; let H = null;
      await put(Z, 0, 14.4); conga = { list: all3, x: P.x, z: P.z, on: false }; m.clean(() => { conga = null; });
      await quiz(n3, j => hotel(j), all3, { at: at3, gap: g3, shot: { x: Z.x, z: Z.z + 7, y: 2.4, dist: 21.5, pitch: .56 }, before: async () => { while (P.path) await m.nap(60); if (!conga) return; const re = conga.on; conga.on = false; conga.x = P.x; conga.z = P.z; if (re) await Promise.all(all3.map((r, i) => { r.g.rotation.y = 0; return land(r, Z, X3(i), 9.2, 450, .8); })); }, after: async () => {
        C.freeze(true); conga = null; H = m.lay(lv > 1 ? 3 : 2, at3, { gap: g3 }).sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0]; const h = m.prop(hotel(n3, true), H.x, 0, H.z, { shadow: false }); h.g.scale.setScalar(1.012); cam(H, 0, -2.4, 2.4, 13, .3); C.trailTo(null); await put(H, 4.7, 2.4); P.yaw = 0;
        const ws = wins(n3); for (let i = 0; i < n3; i++) { const r = all3[i], [x, y] = ws[i]; r.g.rotation.y = 0; note(i); fly(r, () => v3.set(H.x + x, y - .28, H.z + HZ + 1.22), 620, 1.6, .4).then(() => { C.unshadow(r.g); G.sfx('pop'); }).catch(() => {}); await m.nap(n3 > 5 ? 260 : 420); } await m.nap(700); await m.say(thats(n3));
      } });
      // kết: phòng nào cũng sáng đèn, bé được cúp xe buýt vàng
      lock(); cam(H, 1.6, -1.2, 2.8, 15.5, .3); pal(H, 6.2, 2.2); confetti(H.x, H.z - .4); zoo.forEach((r, i) => { const y = r.g.position.y; m.tween(2600, u => { if (live) r.g.position.y = y + Math.abs(sin(u * PI * 5 + i)) * .12 * (u < 1 ? 1 : 0); }).catch(() => {}); });
      m.carry({ build: trophy }); G.sfx('win'); P.anim = 'cheer'; await m.say(T.full); P.anim = 'idle'; await m.nap(700);
    },
    lines: () => [...Object.values(T), ...ALL.flatMap(n => [EN(NUM[n]), chant(n), ...told(n), thats(n), day(n)])] });
})();


// Nhiệm vụ Bean: Người gác bầu trời (thay trò be_day). Cỗ máy trời ở Trạm Vũ Trụ bị nấc cụt: mỗi tiếng "hức" là cả phố đổi ngày thành đêm, đồ vật văng lộn xộn.
// Con đưa từng thứ về sân khấu ban ngày hay ban đêm, lái xe tên lửa đi bật lại trời cho Teddy và gà trống, rồi kéo cần gạt… và ai trốn trong máy, gáy ò ó o giữa đêm thế kia?
// Dạy đúng một điều: ngày hay đêm. Mức 1, 2, 3 theo đúng lv 0, 1, 2 của trò cũ; đáp án sai không bao giờ là vật thấy được cả ngày lẫn đêm.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', FUR = '#c98a52', LIGHT = '#ffe2bd', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- đồ phát sáng: không tối đi theo trời, bóng khối tô sẵn vào màu đỉnh
  let lit = null;
  const glow = root => {
    const TH = window.THREE; lit = lit || new TH.MeshBasicMaterial({ vertexColors: true, fog: false });
    root.traverse(o => { const g = o.isMesh && o.geometry, c = g && g.attributes.color, n = g && g.attributes.normal; if (!c || !n || g._lit) return; g._lit = 1; o.material = lit; for (let i = 0; i < c.count; i++) { const k = .76 + .24 * Math.max(0, n.getX(i) * -.25 + n.getY(i) * .5 + n.getZ(i) * .85); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } c.needsUpdate = true; });
  };
  // tấm phẳng dày d theo đường viền, mặt quay về nam
  const plate = (p, pts, x, y, z, d, c, s = 1, o) => { const T = p.T, g = new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(a[0], a[1]))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2); return p.raw(g, x, y, z, s, s, 1, c, { flat: 1, ...o }); };
  const STAR = Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5, r = i % 2 ? .5 : 1; return [sin(a) * r, cos(a) * r]; });
  const MOON = [...Array.from({ length: 19 }, (_, i) => { const a = .75 + i * (2 * PI - 1.5) / 18; return [cos(a), sin(a)]; }), ...Array.from({ length: 11 }, (_, i) => { const r = Math.hypot(cos(.75) - .6, sin(.75)), a = -1.42 - i * (2 * PI - 2.84) / 10; return [.6 + cos(a) * r, sin(a) * r]; }).slice(1, -1)];
  const eye = (p, x, y, z, r) => { p.ball(x, y, z, r, INK, { seg: 8 }); p.ball(x + r * .3, y + r * .4, z + r * .7, r * .38, '#ffffff', { seg: 5 }); };
  const arc = (p, x, y, z, r, k, up, c = INK) => p.raw(new p.T.TorusGeometry(r, k, 3, 7, PI), x, y, z, 1, 1, 1, c, { rz: up ? 0 : PI, flat: 1 });
  const cheek = (p, x, y, z, r, c = '#ff9a8a') => p.ball(x, y, z, r, c, { seg: 6, sz: .4 });

  // bớt mặt của các quả cầu cho nhẹ máy: vật ở xa, nhìn không khác
  const thin = f => (p, ...a) => { const b = p.ball; p.ball = (x, y, z, r, c, o = {}) => b.call(p, x, y, z, r, c, { ...o, seg: Math.max(o.seg < 5 ? 4 : 5, Math.round((o.seg || 12) * .68)) }); f(p, ...a); p.ball = b; };

  // ---------- Teddy: đầu (tâm ở gốc), rồi cả người, giường
  const head = (p, o = {}) => {
    p.ball(0, 0, 0, .72, FUR, { seg: 14, sy: .93 }); for (const s of [-1, 1]) { p.ball(s * .56, .54, -.05, .27, FUR, { seg: 8, sz: .6 }); p.ball(s * .56, .54, .08, .16, LIGHT, { seg: 7, sz: .5 }); if (!o.shades) o.shut ? arc(p, s * .27, .06, .67, .13, .04) : eye(p, s * .27, .12, .63, .1); cheek(p, s * .47, -.14, .53, .13); }
    p.ball(0, -.2, .55, .3, LIGHT, { seg: 9, sy: .75, sz: .75 }); p.ball(0, -.08, .78, .1, INK, { seg: 6, sy: .75 }); if (o.yawn) p.ball(0, -.32, .73, .13, '#a8434f', { seg: 7, sz: .5 }); else arc(p, 0, -.24, .76, .1, .025);
    if (o.cap) { p.cone(.06, .38, -.06, .6, 1.15, '#6f8cff', { seg: 14, rz: -.35 }); p.raw(new p.T.TorusGeometry(.54, .13, 4, 12), 0, .42, -.03, 1, 1, 1, '#ffffff', { rx: PI / 2 }); p.ball(.5, 1.42, -.06, .2, '#ffffff', { seg: 7 }); }
  };
  const body = (p, o = {}) => {
    const c = o.pj || FUR; for (const s of [-1, 1]) { p.cyl(s * .28, .1, 0, .24, .5, c, { seg: 9 }); p.ball(s * .28, .16, .16, .25, FUR, { seg: 8, sy: .65, sz: 1.3 }); if (o.up) p.ball(s * .72, 1.62, 0, .19, c, { seg: 7, sy: 2.5, rz: -s * .45 }); else p.ball(s * .6, .98, .12, .18, c, { seg: 7, sy: 2, rz: s * .55 }); if (o.up) p.ball(s * .93, 2.06, 0, .2, FUR, { seg: 7 }); }
    p.ball(0, .85, 0, .58, c, { seg: 12, sy: 1.05 }); if (o.pj) for (let i = 0; i < 3; i++) p.ball(0, .62 + i * .22, .56 - Math.abs(i - 1) * .04, .06, '#ffffff', { seg: 5 }); else p.ball(0, .82, .28, .38, LIGHT, { seg: 9, sz: .85 }); p.at(0, 1.92, 0, 0, q => head(q, o));
  };
  const bedFrame = (p, c) => { p.box(0, .25, 0, 3.7, .5, 1.8, c); for (const x of [-1.8, 1.8]) p.box(x, 0, 0, .26, x < 0 ? 2 : 1.25, 2, '#a5673a'); p.box(0, .65, 0, 3.4, .35, 1.65, '#ffffff'); };
  const zed = (p, x, y, s, c) => { for (const k of [0, 1]) p.box(x, y + k * s, 0, s, s * .2, .12, c, { flat: 1 }); { const a = -.78, h = s * 1.15; p.box(x + sin(a) * h / 2, y + s * .6 - cos(a) * h / 2, 0, s * .2, h, .12, c, { rz: a, flat: 1 }); } };
  const Zs = p => { zed(p, .35, 1.95, .5, '#ffffff'); zed(p, 1.2, 2.3, .72, '#ffffff'); };
  const sleeping = p => { bedFrame(p, '#c98a4b'); p.soft(-1.15, .92, 0, 1.15, .4, 1.4, '#e3eaff', { b: .18 }); p.at(-.95, 1.55, .12, 0, q => head(q, { shut: 1, cap: 1 }), .92); p.ball(.55, 1, 0, 1.15, '#5876e8', { seg: 14, sy: .52, sz: .78 }); p.soft(.55, .55, 0, 2.35, .62, 1.95, '#5876e8', { b: .2 }); for (const [x, y] of [[-.2, .85], [.55, .78], [1.3, .85]]) plate(p, STAR, x, y, 1, .06, '#ffe45c', .17); Zs(p); };
  const waking = p => { bedFrame(p, '#c98a4b'); p.soft(-1.2, .92, -.2, 1, .75, 1, '#ffffff', { b: .2 }); p.at(-.35, .5, 0, 0, q => body(q, { up: 1, yawn: 1 })); p.soft(.45, .8, .05, 2.5, .5, 1.95, '#ffb02e', { b: .2 }); for (const x of [-.3, .45, 1.2]) p.box(x, .82, .06, .2, .5, 1.98, '#fff3cf', { flat: 1 }); };
  const bedtime = p => { p.at(-.95, 0, .35, .15, q => { body(q, { shut: 1, cap: 1, pj: '#8fb0ff', yawn: 1 }); }); p.at(.95, 0, -.3, 0, q => { bedFrame(q, '#c98a4b'); q.soft(1.05, .95, 0, 1, .36, 1.3, '#e3eaff', { b: .16 }); q.soft(-.3, .82, 0, 1.6, .34, 1.9, '#5876e8', { b: .15 }); }, .75); };

  // ---------- 14 thứ của trò cũ, chân ở gốc, cao chừng 2,5
  const sunAt = p => { p.ball(0, 0, 0, .85, '#ffd92e', { seg: 18 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(sin(a) * .88, cos(a) * .88, 0, .27, .55, '#ff962a', { seg: 5, rz: -a, open: true }); } for (const s of [-1, 1]) { eye(p, s * .28, .14, .78, .1); cheek(p, s * .5, -.12, .68, .14); } arc(p, 0, -.12, .83, .22, .04); };
  const moonAt = p => { plate(p, MOON, 0, 0, 0, .5, '#ffe45c', 1.1); eye(p, -.48, .18, .3, .1); cheek(p, -.62, -.12, .26, .13, '#ffae4a'); arc(p, -.42, -.22, .28, .14, .035); };
  const cloud = (p, x, y, z, s) => { for (const [a, b, r] of [[-.42, 0, .34], [0, .14, .45], [.45, 0, .36]]) p.ball(x + a * s, y + b * s, z, r * s, '#ffffff', { seg: 8, sz: .55, flat: 1 }); };
  const ART = {
    sun: p => p.at(0, 1.45, 0, 0, sunAt), moon: p => p.at(0, 1.2, 0, 0, moonAt),
    stars: p => { for (const [x, y, s, c] of [[-.45, 1.5, 1, '#ffe14d'], [.85, 2.15, .52, '#fff0a0'], [.8, .75, .62, '#ffcf30']]) plate(p, STAR, x, y, 0, .4, c, s); for (const s of [-1, 1]) eye(p, -.45 + s * .22, 1.55, .24, .09); arc(p, -.45, 1.36, .24, .13, .03); },
    kite: p => {
      const y = 1.95, t = [0, 1.2], r = [.9, .3], b = [0, -1.15], l = [-.9, .3], o = [0, .3]; [[t, r, o, '#ffd23f'], [r, b, o, '#5fcb52'], [b, l, o, '#3f8cff'], [l, t, o, '#ff5a5a']].forEach(([a, e, f, c]) => plate(p, [a, f, e], 0, y, 0, .16, c)); p.box(0, y - 1.15, .1, .06, 2.35, .06, '#fffaf0', { flat: 1 }); p.box(0, y + .27, .1, 1.8, .06, .06, '#fffaf0', { flat: 1 });
      for (let i = 0; i < 9; i++) p.ball(sin(i * .8) * .22, y - 1.2 - i * .085, .02, .05, INK, { seg: 5 }); for (const i of [2, 6]) for (const s of [-1, 1]) p.ball(sin(i * .8) * .22 + s * .17, y - 1.2 - i * .085, .05, .16, '#ff7ab0', { seg: 6, sy: .7, sz: .5 });
    },
    swing: p => {
      for (const s of [-1, 1]) for (const z of [-1, 1]) p.box(s * 1.3, 0, z * .35, .16, 2.85, .16, '#e0702a', { rx: -z * .13 }); p.box(0, 2.72, 0, 3, .18, .2, '#e0702a'); for (const s of [-1, 1]) p.cyl(s * .62, .72, .1, .04, 2.05, INK, { seg: 5 }); p.box(0, .62, .1, 1.45, .14, .6, '#ff5a5a');
      p.at(0, .55, .1, 0, q => { for (const s of [-1, 1]) { q.ball(s * .28, .22, .55, .2, FUR, { seg: 7, sz: 1.5 }); q.ball(s * .5, .78, .05, .15, FUR, { seg: 7, sy: 1.7, rz: -s * .5 }); } q.ball(0, .55, 0, .43, FUR, { seg: 10 }); q.ball(0, .52, .2, .29, LIGHT, { seg: 8 }); q.at(0, 1.25, .02, 0, h => head(h), .72); });
    },
    rainbow: p => { ['#ff5a5a', '#ff9f2f', '#ffe14d', '#5fcb52', '#4aa3ff', '#a06be8'].forEach((c, i) => p.raw(new p.T.TorusGeometry(1.55 - i * .17, .1, 4, 16, PI), 0, .55, 0, 1, 1, 1.6, c, { flat: 1 })); for (const s of [-1, 1]) cloud(p, s * 1.15, .35, .18, .95); },
    rooster: p => {
      for (const s of [-1, 1]) { p.cyl(s * .24, 0, 0, .07, .6, '#ff9f2f', { seg: 5 }); p.ball(s * .24, .07, .14, .17, '#ff9f2f', { seg: 6, sy: .4, sz: 1.5 }); p.ball(s * .63, 1, -.05, .36, '#d9662a', { seg: 8, sy: .8, sz: 1.25, rz: s * .2 }); }
      p.ball(0, 1, 0, .7, '#ffb14a', { seg: 13 }); ['#2f8f6a', '#2f6fd8', '#e8413a', '#2f8f6a', '#ffd23f'].forEach((c, i) => p.ball((i - 2) * .32, 1.7 - Math.abs(i - 2) * .12, -.72, .2, c, { seg: 7, sy: 3.2, rz: -(i - 2) * .32 }));
      p.ball(0, 1.6, .22, .4, '#ffb14a', { seg: 10, sy: 1.5 }); p.ball(0, 2.2, .3, .44, '#ffc46a', { seg: 12 }); for (let i = -1; i < 2; i++) p.ball(i * .2, 2.72 - Math.abs(i) * .1, .28, .19, '#ff3030', { seg: 7, sy: 1.3 }); p.cone(0, 2.22, .66, .17, .45, '#ffd92e', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .1, 1.86, .7, .13, '#ff3030', { seg: 6, sy: 1.5 }); eye(p, s * .22, 2.32, .64, .09); }
    },
    shades: p => p.at(0, 1.05, 0, 0, q => {
      q.ball(0, -.8, -.05, .55, '#5fc9f3', { seg: 10, sy: .55 }); q.at(0, 0, 0, 0, h => head(h, { shades: 1 }), 1.25); for (const s of [-1, 1]) { q.cyl(s * .44, .16, .78, .43, .14, '#ff3f7f', { seg: 18, rx: PI / 2 }); q.cyl(s * .44, .16, .84, .35, .14, '#29233f', { seg: 18, rx: PI / 2 }); q.box(s * .44 - .1, .2, .99, .08, .3, .03, '#ffffff', { rz: -.5, flat: 1 }); q.box(s * .86, .1, .45, .08, .12, .8, '#ff3f7f'); } q.box(0, .18, .86, .22, .11, .1, '#ff3f7f');
      q.cyl(0, .62, -.05, 1.35, .12, '#ffdf6b', { seg: 20 }); q.cyl(0, .7, -.05, .72, .62, '#ffdf6b', { seg: 16, r2: .56 }); q.cyl(0, .72, -.05, .75, .2, '#ff5a5a', { seg: 16, r2: .71 });
    }),
    owl: p => {
      p.cyl(-1.25, .28, 0, .17, 2.5, '#8a5a34', { seg: 7, rz: -PI / 2 }); for (const x of [-1.1, 1.15]) p.ball(x, .45, 0, .24, '#4a8f5a', { seg: 6, sy: .5 }); p.at(0, .42, 0, 0, q => {
        q.ball(0, .72, 0, .75, '#a5723f', { seg: 13, sy: 1.1 }); q.ball(0, .6, .3, .52, '#f3d9a8', { seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .7, .72, 0, .28, '#7d5228', { seg: 8, sy: 2, rz: s * .15 }); q.cone(s * .5, 1.9, 0, .22, .55, '#7d5228', { seg: 6, rz: -s * .3 }); q.ball(s * .25, 0, .3, .15, '#ff9f2f', { seg: 6 }); } q.ball(0, 1.5, 0, .7, '#a5723f', { seg: 13, sy: .9 });
        for (const s of [-1, 1]) { q.ball(s * .31, 1.56, .42, .34, '#ffffff', { seg: 11, sz: .6 }); eye(q, s * .31, 1.56, .6, .18); } q.cone(0, 1.38, .6, .13, .32, '#ff9f2f', { seg: 5, rx: 1.9 }); });
    },
    lamp: p => { p.disc(0, .1, .95, '#ffe98a', .06); p.cyl(0, 0, 0, .42, .22, '#4b5d88', { seg: 10 }); p.cyl(0, .2, 0, .13, 2, '#4b5d88', { seg: 8 }); p.cyl(0, 2.15, 0, .3, .72, '#fff4a0', { seg: 6, r2: .46, flat: 1 }); p.cone(0, 2.86, 0, .68, .45, '#4b5d88', { seg: 6 }); p.ball(0, 3.35, 0, .1, '#4b5d88', { seg: 5 }); for (let i = 0; i < 7; i++) { const s = i < 4 ? 1 : -1, b = ((i % 4) - 1.2) * .5; p.box(s * .85 * cos(b), 2.48 - sin(b) * .85, .1, .34, .1, .08, '#ffd23f', { rz: -s * b, flat: 1 }); } },
    bat: p => {
      const w = [[.2, .15], [.75, 1], [1.75, .85], [1.45, .3], [1.5, -.3], [1.1, -.05], [.85, -.5], [.55, -.15], [.2, -.4]]; plate(p, w, 0, 1.35, 0, .14, '#a87be0'); plate(p, w.map(([a, b]) => [-a, b]).reverse(), 0, 1.35, 0, .14, '#a87be0'); p.ball(0, 1.05, 0, .42, '#bd97f0', { seg: 10, sy: 1.25 }); p.ball(0, 1, .22, .27, '#eadcff', { seg: 8, sy: 1.2 }); p.ball(0, 1.7, .1, .47, '#bd97f0', { seg: 12 });
      for (const s of [-1, 1]) { p.cone(s * .3, 1.98, .05, .2, .6, '#bd97f0', { seg: 6, rz: -s * .25 }); p.ball(s * .18, 1.76, .47, .15, '#ffffff', { seg: 8, sz: .5 }); eye(p, s * .18, 1.75, .54, .085); p.cone(s * .1, 1.5, .52, .045, .13, '#ffffff', { seg: 4, rx: PI }); p.ball(s * .15, .5, .1, .1, INK, { seg: 5 }); } arc(p, 0, 1.56, .53, .13, .03);
    },
    sleep: sleeping, wake: waking, night: bedtime,
  };
  for (const k in ART) ART[k] = thin(ART[k]);
  const SHINE = { sun: 1, moon: 1, stars: 1, lamp: 1, rainbow: 1 };

  // d: ngày hay đêm; hi, en, why, vi: nguyên văn trò cũ; at: chỗ đứng trên sân khấu [x, y, z, cỡ]; w: rộng
  const T = {
    sun: { d: 'day', en: 'The sun!', why: 'The sun shines in the day.', vi: 'Mặt trời chiếu sáng ban ngày.', nm: 'mặt trời', at: [-2.35, 3.1, 0, 1] },
    kite: { d: 'day', en: 'A kite!', why: 'We fly kites in the day.', vi: 'Mình thả diều vào ban ngày.', nm: 'thả diều', at: [2.4, 2.75, 0, .95] },
    swing: { d: 'day', en: 'A swing!', why: 'We play outside in the day.', vi: 'Mình ra ngoài chơi vào ban ngày.', nm: 'chơi xích đu', at: [.1, .1, .7, .95] },
    rainbow: { d: 'day', en: 'A rainbow!', why: 'We see rainbows in the day.', vi: 'Mình thấy cầu vồng vào ban ngày.', nm: 'cầu vồng', at: [0, 2.55, 0, 1.05] },
    rooster: { d: 'day', en: 'A rooster!', why: 'The rooster says, wake up! It is day!', vi: 'Gà trống gáy ò ó o gọi trời sáng.', nm: 'gà trống gáy', at: [-2.3, .1, .8, .85] },
    shades: { d: 'day', en: 'Sunglasses!', why: 'We wear sunglasses in the day.', vi: 'Mình đeo kính râm lúc trời nắng.', nm: 'kính râm', at: [2.4, .1, .8, .95] },
    wake: { d: 'day', hi: 'Teddy wakes up.', en: 'Good morning!', why: 'Teddy wakes up in the morning.', vi: 'Chào buổi sáng, Teddy!', nm: 'chào buổi sáng', at: [-1, .1, .8, .85] },
    moon: { d: 'night', en: 'The moon!', why: 'The moon comes at night.', vi: 'Mặt trăng sáng vào ban đêm.', nm: 'mặt trăng', at: [-2.35, 3.2, 0, 1] },
    stars: { d: 'night', en: 'The stars!', why: 'The stars shine at night.', vi: 'Các ngôi sao sáng vào ban đêm.', nm: 'ngôi sao', at: [2.4, 2.85, 0, .95] },
    sleep: { d: 'night', en: 'Teddy is sleeping!', why: 'Teddy sleeps at night.', vi: 'Ban đêm, Teddy ngủ khò khò.', nm: 'Teddy đang ngủ', at: [0, .1, .8, .95] },
    owl: { d: 'night', en: 'An owl!', why: 'The owl wakes up at night.', vi: 'Con cú thức dậy vào ban đêm.', nm: 'con cú', at: [2.2, .1, .7, .95] },
    lamp: { d: 'night', en: 'A street lamp!', why: 'Street lamps light up at night.', vi: 'Đèn đường bật sáng vào ban đêm.', nm: 'đèn đường', at: [-.3, .1, .6, 1.05] },
    bat: { d: 'night', en: 'A bat!', why: 'Bats fly at night.', vi: 'Con dơi bay vào ban đêm.', nm: 'con dơi', at: [0, 3.35, .2, .85] },
    night: { d: 'night', hi: 'Teddy goes to bed.', en: 'Good night!', why: 'Teddy goes to bed at night.', vi: 'Chúc Teddy ngủ ngon!', nm: 'chúc ngủ ngon', at: [.2, .1, .8, .95] },
  };
  const ask = k => (T[k].hi ? [EN(T[k].hi), EN('Good morning or good night?')] : [EN('Day or night?'), EN(T[k].en)]), told = k => (T[k].hi ? [EN(T[k].en), T[k].vi] : [EN(T[k].why), T[k].vi]), why = k => EN(T[k].why), label = k => `${T[k].en.replace(/[!.]/g, '')} (${T[k].nm})`;
  const FIND = { day: EN('Find the day ones!'), night: EN('Find the night ones!') };
  const L = {
    toNight: 'Hức! Trời tối mất rồi!', toDay: 'Hức! Trời sáng mất rồi!', lever: 'Con chạy tới kéo cần gạt nào!', chick: 'Ha ha! Gà trống con trốn trong máy, nên máy nấc cụt!',
    go1: 'Trời sáng trưng mà Teddy đang ngủ kìa! Con lên xe nhé.', go2: 'Trời tối thui mà gà trống đang gáy kìa! Con lên xe nhé.', go3: 'Trời tối thui mà Teddy đã dậy rồi! Con lên xe nhé.',
  };

  // ---------- hai sân khấu: nửa sân ban ngày, nửa sân ban đêm (rộng 7,4)
  const theatre = day => thin(p => {
    const W = 7.4, H = 5.9; p.soft(0, 0, -.55, W + .5, H + .3, .4, day ? '#ffb02e' : '#8f7bf0', { b: .18 }); p.soft(0, .15, -.4, W, H, .4, day ? '#7fd0ff' : '#1f2b69', { b: .15, top: day ? '#5fbcff' : '#27367f', flat: 1 }); p.soft(0, 0, .8, W + .3, .16, 2.7, day ? '#86d65c' : '#2b6a66', { b: .06, flat: 1 });
    for (const [x, r] of [[-2.2, 1.7], [1.4, 2.2]]) p.ball(x, .1, -.15, r, day ? '#a4e07f' : '#2f7a70', { seg: 14, sy: .55, sz: .12, flat: 1 });
    if (day) { cloud(p, -.4, 4.9, -.1, .95); cloud(p, 3, 2.45, -.1, .7); cloud(p, -3, 2.5, -.1, .65); } else [[-3.2, 5.4], [-1.1, 5.5], [.6, 4.9], [3.3, 5.5], [-3.2, 2.4], [-.9, 3.1], [1.2, 2.5], [3.3, 2.5], [1.6, 5.6], [-.3, 4.2]].forEach(([x, y], i) => p.ball(x, y, -.17, i % 3 ? .06 : .1, '#ffffff', { seg: 4, sz: .4, flat: 1 }));
    ['#ff8fc0', '#ffffff', '#ffd23f', '#ff8fc0'].forEach((c, i) => { const x = [-3.4, -3, 3.1, 3.45][i], z = 1.8 - (i % 2) * .4; p.cyl(x, .1, z, .05, .4, day ? '#3f9a3a' : '#23604f', { seg: 4 }); if (day) { for (let j = 0; j < 5; j++) p.ball(x + cos(j * 1.257) * .14, .55, z + sin(j * 1.257) * .14, .1, c, { seg: 3 }); p.ball(x, .6, z, .09, '#ffb52e', { seg: 5 }); } else p.ball(x, .55, z, .12, '#8d86c9', { seg: 5, sy: 1.6 }); });
  });
  // ---------- cỗ máy trời: đĩa nửa ngày nửa đêm, mặt mũi, nắp trên đầu. st: { u: 0 ngày 1 đêm, hic, lid, bar }
  const machine = st => p => {
    p.soft(0, 0, 0, 3.6, .4, 2.6, '#5a6796', { b: .15 }); p.part(0, .35, 0, thin(q => {
      q.soft(0, 0, 0, 3.1, 2.3, 2, '#ff8a6b', { b: .5 }); for (const s of [-1, 1]) { q.ball(s * .55, 1.4, .95, .32, '#ffffff', { seg: 11, sz: .5 }); eye(q, s * .55, 1.38, 1.09, .17); cheek(q, s * 1.02, .95, .97, .2, '#ffc2ae'); q.cyl(s * 1.55, 1.1, 0, .32, .3, '#ffd23f', { seg: 10, rz: -s * PI / 2 }); }
      q.box(0, .1, 1, 2, .14, .1, '#ffd23f'); q.cyl(0, 2.2, 0, .28, .7, '#8d9bb8', { seg: 8 });
    }), (g, t) => { const h = st.hic; g.scale.set(1 - h * .14, 1 + h * .24, 1 - h * .14); g.rotation.z = st.fun ? sin(t * 8) * .06 : sin(t * 1.6) * .015; });
    p.part(0, 1.3, 1.05, q => q.ball(0, 0, 0, .24, '#a8434f', { seg: 10, sz: .4 }), (g, t) => { const h = st.hic; g.scale.set(1 + h * .5, .4 + h * 1.4, 1); g.position.y = 1.2 + h * .15; });
    p.part(0, 4.25, .1, q => {
      const TH = q.T, half = (a, c) => q.raw(new TH.CylinderGeometry(1.5, 1.5, .36, 20, 1, false, a, PI).rotateX(PI / 2), 0, 0, 0, 1, 1, 1, c, { flat: 1 }); half(PI / 2, '#74caff'); half(-PI / 2, '#26336f'); q.raw(new TH.TorusGeometry(1.55, .16, 4, 22), 0, 0, .1, 1, 1, 1, '#ffd23f'); q.box(0, -.05, .1, 3, .1, .36, '#ffd23f');
      q.at(0, .78, .3, 0, thin(sunAt), .48); q.raw(new TH.ExtrudeGeometry(new TH.Shape(MOON.map(a => new TH.Vector2(-a[0] * .5, -a[1] * .5))), { depth: .16, bevelEnabled: false }), 0, -.78, .15, 1, 1, 1, '#ffe45c', { flat: 1 }); for (const [x, y] of [[-.9, -.55], [.95, -.5], [.75, -.95], [-.7, -1.05]]) plate(q, STAR, x, -Math.abs(y), .2, .1, '#ffffff', .12, { rz: PI });
    }, g => { glow(g); g.rotation.z = -st.u * PI; g.scale.setScalar(1 + st.hic * .12); });
  };
  const lever = st => p => { p.soft(0, 0, 0, 1.3, .5, 1, '#5a6796', { b: .12 }); p.part(0, .4, 0, q => { q.cyl(0, 0, 0, .13, 1.7, '#dfe5ee', { seg: 8 }); q.ball(0, 1.85, 0, .4, '#ff3f5a', { seg: 12 }); }, (g, t) => { g.rotation.z = .55 - st.bar * 1.1; g.scale.setScalar(st.call ? 1.12 + sin(t * 7) * .1 : 1); }); };
  // công tắc trời: bệ to có mặt trời hoặc mặt trăng ở phía sau, bé đứng phía trước không bị che
  const button = d => p => { p.cyl(0, 0, -2.5, .85, .5, '#5a6796', { seg: 16 }); p.cyl(0, .45, -2.5, .2, 1.5, '#dfe5ee', { seg: 8 }); p.part(0, 2.9, -2.5, q => q.at(0, 0, 0, 0, thin(d === 'day' ? sunAt : moonAt), 1.15), (g, t) => { glow(g); g.position.y = 2.9 + sin(t * 2.4) * .12; g.rotation.z = sin(t * 1.7) * .12; }); };
  const chick = thin(p => { for (const s of [-1, 1]) { p.ball(s * .2, .06, .12, .13, '#ff9f2f', { seg: 5, sy: .4, sz: 1.4 }); p.ball(s * .47, .52, 0, .2, '#ffc928', { seg: 7, sy: .8, sz: 1.2 }); eye(p, s * .19, 1.18, .37, .075); cheek(p, s * .3, 1.02, .34, .09); } p.ball(0, .5, 0, .48, '#ffe04a', { seg: 11 }); p.ball(0, 1.1, .05, .42, '#ffe04a', { seg: 11 }); p.cone(0, 1.08, .42, .12, .28, '#ff8a1f', { seg: 5, rx: PI / 2 }); for (let i = -1; i < 2; i++) p.ball(i * .13, 1.55 - Math.abs(i) * .05, .05, .13, '#ff3f3f', { seg: 6, sy: 1.3 }); ['#2f8f6a', '#e8413a', '#2f6fd8'].forEach((c, i) => p.ball((i - 1) * .18, .85, -.45, .12, c, { seg: 6, sy: 2.2, rz: -(i - 1) * .35 })); });

  // ---------- chia 14 thứ theo mức: a = câu 1, find/no = câu nhặt, last = câu cuối, rest = tự về chỗ lúc kết
  const plan = lv => {
    const flip = Math.random() < .5, D = G.shuffle(['sun', 'kite', 'swing']), N = G.shuffle(['moon', 'stars']);
    if (lv === 1) return flip ? { a: N[0], find: [D[0], D[1]], no: [N[1]], last: D[2], trip: 'sleep' } : { a: D[0], find: N, no: [D[1]], last: D[1], trip: 'sleep', rest: [D[2]] };
    if (lv === 2) return flip ? { a: 'owl', find: ['rainbow', D[0]], no: [N[0]], last: 'lamp', trip: 'rooster' } : { a: 'rainbow', find: ['owl', N[0]], no: [D[0]], last: 'lamp', trip: 'rooster' };
    if (D[0] === 'swing') D.reverse();                                   // mức 3: xích đu sẽ đè lên giường Teddy trên sân khấu
    return flip ? { a: 'bat', find: ['shades', D[0]], no: [N[0]], trip: 'wake', then: 'night' } : { a: 'shades', find: ['bat', N[0]], no: [D[0]], trip: 'wake', then: 'night' };
  };

  C.mission({ id: 'c_be_day', thay: 'be_day', kid: 'bean', area: 'kh', skill: 'kh.be_ngaydem', title: 'Người gác bầu trời', icon: '🌗', giver: 'nspace', levels: 3, total: [4, 4, 4],
    story: h => [`${h} ơi, máy trời nấc cụt nên ngày đêm lộn xộn rồi!`, 'Trời sáng là ban ngày, trời tối là ban đêm.'], end: [EN('Good morning! Good night!'), 'Bean biết ban ngày và ban đêm rồi!'],
    steps: async (m, lv) => {
      const P = C.player, S = C.blocks.space, X = plan(lv), B = C.blocks[X.trip === 'rooster' ? 'farm' : 'home'], at = (x, z, b = S) => ({ x: b.x + x, z: b.z + 8 + z });
      const note = (...a) => { if (C.on && G.BK && G.BK.note) G.BK.note(...a); }, tune = (l, gap = 150, d = .4) => l.forEach((f, i) => setTimeout(() => note(f, d, 'triangle', .18), i * gap)), crow = () => [[520, .14, 620], [620, .14, 700], [780, .55, 520]].forEach(([f, d, t], i) => setTimeout(() => note(f, d, 'square', .06, t), i * 190));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, pal = q => { C.pal.spot = q; }, walk = async (x, z, b) => { const a = at(x, z, b); if (C.auto && C.auto !== 'walk') C.tp(a.x, a.z); else await m.walk(a.x, a.z); };
      let hold = null, dead = false, bag = 0; const view = (x, z, y, dist, pitch, b) => { hold = { ...at(x, z, b), y, yaw: 0, dist, pitch }; C.shot(hold); }, home = () => view(0, -2, 2.7, 21, .4), follow = () => { hold = null; C.shot(null); };

      // ---- trời thật của cả phố: giờ chạy tới 10 giờ sáng hoặc 10 giờ đêm; xong việc hay thoát thì trả lại giờ cũ
      const h0 = C.time ? C.time() : 10, st = { u: 0, hic: 0, bar: 0 }; let hour = h0;
      const time = h => { if (!dead && C.setTime) C.setTime(h); }; m.clean(() => { time(h0); C.sky(C.DAY); dead = true; if (C.time) G.LS.set('city_ngaydem', { h: Math.round(h0 * 100) / 100 }); });
      const isDay = () => !(Math.round(st.u) % 2), sky = async (day, ms = 1500, spin = false) => { const same = isDay() === day; let to = day ? 10 : 22; while (to <= hour + (spin && same ? 12 : 1)) to += 24; const a = hour, u0 = st.u, u1 = u0 + (same ? (spin ? 2 : 0) : 1); await m.tween(ms, u => { hour = a + (to - a) * u; st.u = u0 + (u1 - u0) * u; time(hour); }); hour = to % 24; tune(day ? [523, 659, 784] : [440, 370, 294], 130, .3); };
      const hic = () => { note(300, .16, 'square', .09, 760); return m.tween(420, u => { st.hic = sin(u * PI); }); };

      const kept = [], tick = now => { if (hold && !C.view.shot) C.shot(hold); if (bag && P.held) P.held.rotation.y = 0; kept.forEach((r, i) => { r.g.rotation.z = sin(now * 1.9 + i * 1.7) * .045; r.g.position.y = r.y0 + (st.fun ? Math.abs(sin(now * 5 + i)) * .3 : 0); }); }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const SX = { day: -6.9, night: 6.9 }, SZ = -7.2; for (const d of ['day', 'night']) { const q = at(SX[d], SZ), r = m.prop(theatre(d === 'day'), q.x, 0, q.z, { shadow: false }); glow(r.g); }
      const MA = at(0, -7.6), mac = m.prop(machine(st), MA.x, 0, MA.z, { sr: 1.8 }), lv0 = at(2.5, -4); m.prop(lever(st), lv0.x, 0, lv0.z, { shadow: false });
      const shown = new Set(), thing = (k, x, y, z, o) => { const r = m.prop(ART[k], x, y, z, { shadow: false, ...o }); if (SHINE[k] || (o && o.lit)) glow(r.g); return r; };
      // một thứ bay về chỗ của nó trên sân khấu rồi ở lại đó
      const settle = async (k, from) => { const t = T[k], [x0, y, z, s] = t.at, x = k === 'bat' ? ([...X.find, ...X.no].includes('stars') ? -1.3 : 1.3) : x0, q = at(SX[t.d] + x, SZ + z), r = thing(k, from.x, from.y, from.z, { s: .9, lit: 1 }); shown.add(k); G.sfx('star'); await Promise.all([r.move(q.x, y, q.z, 900, 2.6), m.tween(900, u => r.g.scale.setScalar(.9 + (s - .9) * u))]); G.sfx('pop'); kept.push(r); };
      // máy nấc một cái, văng một thứ vào tay bé
      const spit = async k => { await hic(); const r = thing(k, MA.x, 5, MA.z + 1, { s: .6 }); await Promise.all([r.move(P.x, 2.5, P.z, 900, 3), m.tween(900, u => r.g.scale.setScalar(.6 + .3 * u))]); r.remove(); G.sfx('pop'); m.carry({ build: p => p.at(0, -.1, 0, 0, ART[k], .9) }); if (P.held) glow(P.held); bag = 1; };

      // ---- cách 1: ôm đồ chạy vào sân khấu ban ngày hay ban đêm
      const PADC = { day: '#ffe27a', night: '#7f8cf0' };
      const bring = async k => {
        lock(); pal(at(3, 5)); home(); await walk(0, 4.4); P.yaw = PI; const day = T[k].d === 'day'; if (isDay() !== day) await Promise.all([hic(), sky(day, 1300)]);   // trời phố cùng buổi với vật đang hỏi, bé khỏi phân vân
          await spit(k);
        await m.choose({ key: 'day-' + k, label: label(k), options: ['day', 'night'].map(d => ({ ok: d === T[k].d, color: PADC[d], at: at(SX[d], -2.6) })), ask: () => m.say(ask(k)), explain: () => m.say(why(k)), after: async () => {
          lock(); P.yaw = PI; bag = 0; m.carry(null); view(SX[T[k].d] * .72, -4.6, 2.9, 15, .3); await settle(k, { x: P.x, y: 2.5, z: P.z }); await m.say(told(k)); } });
        home();
      };

      // ---- cách 3: trời cả phố đang nhầm, chạy tới công tắc mặt trời hay mặt trăng
      const press = (k, show) => m.choose({ key: 'day-' + k, label: label(k), at: B.id, gap: 9.4, shot: { ...at(0, -2.2, B), y: 2.4, dist: 19, pitch: .38 }, options: ['day', 'night'].map(d => ({ ok: d === T[k].d, color: PADC[d], y: 4.4, build: button(d) })), ask: () => m.say(ask(k)), explain: () => m.say(why(k)), after: async () => {
        lock(); G.sfx('star'); await sky(T[k].d === 'day', 1800); view(0, -4.6, 2.2, 13, .28, B); if (show) show(); await m.say(told(k)); } });

      // mở: máy nấc, một ngày một đêm trôi vèo qua
      const first = T[X.a].d === 'day'; lock(); pal(at(3, 5)); home(); st.u = h0 > 6 && h0 < 18 ? 0 : 1; await Promise.all([walk(0, 4.4), hic(), sky(first, 2200, true)]); P.yaw = PI;
      await bring(X.a);

      // ---- cách 2: máy nấc, trời đổi, đồ văng ra sân: nhặt những thứ của buổi đó
      const side = T[X.find[0]].d; lock(); await Promise.all([hic(), sky(side === 'day', 1300), m.say(side === 'day' ? L.toDay : L.toNight)]); follow();
      const lie = k => ({ ok: X.find.includes(k), k, y: 3, build: p => { const f = q => q.at(0, 0, 0, 0, ART[k], 1.05); p.part(0, .1, 0, f, (g, t) => { if (SHINE[k]) glow(g); g.rotation.y = sin(t * 1.5) * .22; g.position.y = .1 + Math.abs(sin(t * 2.2)) * .2; }); } });
      await m.collect({ key: 'find-' + side, label: `Find the ${side} ones`, items: [...X.find, ...X.no].map(lie), spots: [[-7.6, .4], [0, -.8], [7.6, .4]].map(a => at(...a)), shot: { ...at(0, -1.4), y: 2, yaw: 0, dist: 22, pitch: .5 }, ask: FIND[side], explain: o => m.say(why(o.k)),
        found: async o => { P.yaw = PI; await settle(o.k, { x: P.x, y: 2.5, z: P.z }); await m.say(told(o.k)); } });

      // ---- lái xe tên lửa đi xem ai đang bị nhầm ngày với đêm
      const want = T[X.trip].d !== 'day'; if (isDay() !== want) { lock(); home(); await Promise.all([hic(), sky(want, 1300)]); }
      const big = (k, s) => { const q = at(0, -6.6, B); return thing(k, q.x, 0, q.z, { s, shadow: true, sr: 2 }); }; let act = big(X.trip, X.trip === 'rooster' ? 1.7 : 1.5);
      let mv = 0; const live = now => { if (!act) return; const c = X.trip === 'rooster' || mv; act.g.position.y = act.y0 + (c ? Math.abs(sin(now * 4)) * .35 : 0); act.g.rotation.z = c ? sin(now * 4) * .05 : sin(now * 1.6) * .015; }; C.W.ticks.add(live); m.clean(() => C.W.ticks.delete(live));
      follow(); pal(null); free(); await m.ride('tenlua', { say: L['go' + lv] }); await m.go(at(0, 5, B), { icon: X.trip === 'rooster' ? '🐓' : '🧸' });
      const car = P.car; lock(); m.unride(); if (car) { const a = car.x, b = car.z, q = at(9.6, 5.4, B); await m.tween(700, u => { car.x = a + (q.x - a) * u; car.z = b + (q.z - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); }); }
      if (X.trip === 'rooster') crow(); view(0, -4, 2.2, 15, .32, B); await walk(0, 4, B); P.yaw = PI;
      await press(X.trip, () => { if (X.trip === 'rooster') crow(); mv = X.trip === 'sleep' ? 0 : 1; });
      if (X.then) { lock(); mv = 0; note(420, 1, 'sine', .16, 190); act.remove(); G.sfx('pop'); act = big(X.then, 1.5); await press(X.then); }

      // ---- lên xe về Trạm Vũ Trụ
      follow(); lock(); if (car) { if (C.auto && C.auto !== 'walk') C.tp(car.x - 2.4, car.z); else await m.walk(car.x - 2.4, car.z); C.noCar = m._walk = false; C.enter(car); C.noLeave = true; } pal(null); free(); await m.go(at(0, 5), { icon: '🌗' }); lock(); if (P.car) { const c = P.car; m.unride(); const a = c.x, b = c.z, q = at(12.4, 5.5); await m.tween(600, u => { c.x = a + (q.x - a) * u; c.z = b + (q.z - b) * u; c.g.position.set(c.x, .14 + sin(u * PI) * 1.5, c.z); }); }
      if (act) act.remove(); act = null; if (X.last) await bring(X.last);

      // ---- kết: mọi thứ về đủ chỗ, bé kéo cần gạt, trời phố đổi; rồi ai gáy giữa đêm?
      lock(); home(); pal(at(4.4, 1.5)); const rest = [X.trip, X.then, ...(X.rest || []), ...X.no].filter(k => k && !shown.has(k)); await Promise.all([walk(0, 4.4), ...rest.map(async (k, i) => { await m.nap(i * 250); await settle(k, { x: MA.x, y: 5, z: MA.z + 1 }); })]);
      st.call = 1; free(); await m.go(at(2.5, -1.9), { say: L.lever, icon: '🌗', r: 2.2 }); lock(); st.call = 0; P.yaw = PI; view(0, -4, 3, 17, .28); const pull = async day => { G.sfx('pop'); await Promise.all([m.tween(500, u => { st.bar = st.bar > .5 && u > .5 ? 1 : u; }), sky(day, 1700)]); st.bar = 0; };
      if (!isDay()) { await pull(true); await m.nap(500); } await pull(false); await m.nap(900);
      await hic(); await m.nap(250); await hic(); const top = 5.9, ga = m.prop(chick, MA.x, 3.4, MA.z + .4, { shadow: false, s: 1.15 }); glow(ga.g); G.sfx('star'); await ga.move(MA.x, top, MA.z + .4, 500, 1.6); st.fun = 1; crow(); P.anim = C.pal.anim = 'cheer';
      const flap = now => { if (ga.fly) return; ga.g.position.y = ga.y0 + Math.abs(sin(now * 7)) * .3; ga.g.rotation.z = sin(now * 9) * .12; }; C.W.ticks.add(flap); m.clean(() => C.W.ticks.delete(flap)); await Promise.all([sky(true, 1800), m.say(L.chick)]); st.fun = 0; P.anim = 'idle'; C.pal.anim = null;

      // quà: gà trống con đậu trên đầu, mặt trời và mặt trăng tí hon bay quanh con (vòng nghiêng: phía trước thì thấp, không che mặt bé)
      ga.fly = 1; ga.g.rotation.z = 0; await walk(0, 3); P.yaw = 0; view(0, 2, 2.6, 13, .36); await ga.move(P.x, 2.45, P.z, 900, 2); ga.remove(); m.carry({ build: p => p.at(0, -.05, 0, 0, chick, .9) }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
      const mini = [sunAt, moonAt].map(f => { const r = m.prop(thin(f), P.x, 2.4, P.z, { shadow: false, s: .5 }); glow(r.g); return r; }), spin = now => mini.forEach((r, i) => { const a = now * 1.5 + i * PI; r.g.position.set(P.x + cos(a) * 2, 2.2 - sin(a) * 1.2, P.z + sin(a) * 1.3); }); C.W.ticks.add(spin); m.clean(() => C.W.ticks.delete(spin)); await m.nap(700);
    },
    lines: () => [...Object.values(L), ...Object.values(FIND), ...Object.keys(T).flatMap(k => [...ask(k), ...told(k), why(k)])] });
})();


// Nhiệm vụ Bean (thay trò be_full): Quầy nước khổng lồ. Bean nhún bàn đạp cho chú Cam chân dài "hắt" nước vào cốc cao gấp đôi người, khách thú uống cạn sột soạt,
// con mang ly nước ra công viên tìm cốc cạn mà rót… và cái cốc to nhất hoá ra là bể bơi: Voi Con nhảy ùm, nước tràn sạch, cả nhóm thành đài phun nước!
// Dạy một điều: full / empty (mức 1), thêm half full (mức 2), thêm holds more (mức 3: hai bình khác dáng rót vào hai cốc giống hệt nhau, nhìn mức nước mà biết).
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', RIM = '#3d8fc6', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- bình chứa: [cao, các mốc [độ cao 0..1, bán kính] từ đáy lên miệng], giữ dáng của trò cũ. K: tỉ lệ ra thành phố
  // ba cặp của mức 3 tính theo thể tích khối tròn xoay (bình rộng và đĩa thu nhỏ một chút để nước không tràn cốc)
  const K = .0245, KM = .0165, V = {
    glass: [180, [[0, 44], [1, 60]]], mug: [160, [[0, 50], [.05, 54], [1, 54]]], jar: [180, [[0, 52], [.05, 60], [.8, 60], [.9, 48], [1, 48]]], bottle: [190, [[0, 42], [.05, 48], [.55, 48], [.76, 19], [1, 19]]],
    tall: [250, [[0, 40], [1, 40]]], wide: [155, [[0, 84], [.06, 90], [1, 90]]], big: [240, [[0, 66], [.05, 73], [1, 73]]], small: [140, [[0, 40], [.06, 45], [1, 45]]], tower: [260, [[0, 66], [.04, 71], [1, 71]]], dish: [62, [[0, 94], [.15, 104], [1, 108]]],
    cup: [245, [[0, 80], [1, 80]]], pool: [112, [[0, 150], [.08, 160], [1, 168]]],
  };
  const half = (v, y) => { const a = V[v][1]; for (let i = 1; i < a.length; i++) if (y <= a[i][0]) { const [y0, w0] = a[i - 1], [y1, w1] = a[i]; return w0 + (w1 - w0) * (y - y0) / (y1 - y0); } return a[a.length - 1][1]; };
  const vol = (v, f) => { let s = 0; for (let i = 0; i < 40; i++) { const r = half(v, f * (i + .5) / 40); s += r * r * f / 40 * V[v][0]; } return s; };
  const level = (v, u) => { let a = 0, b = 1; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; if (vol(v, m) < u) a = m; else b = m; } return (a + b) / 2; };

  // hình có phần trong suốt: treo thêm lưới riêng vào hình của cọ
  const hang = (p, o) => { if (!p.them) { p.them = []; const f = p.mesh; p.mesh = () => { const g = f.call(p); p.them.forEach(x => g.add(x)); return g; }; } o.applyMatrix4(p.M); p.them.push(o); };
  let kinh = null; const glassMat = () => kinh || (kinh = new window.THREE.MeshLambertMaterial({ color: '#eaf8ff', emissive: '#86b4cc', transparent: true, opacity: .55, depthWrite: false, side: window.THREE.BackSide }));
  const SEG = 18, tor = (p, y, r, k, seg = SEG, c = RIM) => p.raw(new p.T.TorusGeometry(1, k / r, 4, seg), 0, y, 0, r, r, r, c, { rx: PI / 2 });       // vòng miệng, vòng đáy: mỏng nên 4 cạnh là đủ
  // nước trong bình, mức f đổi được mà không tạo hình mới
  const water = (v, k, col) => {
    const ROW = v === 'bottle' || v === 'jar' ? 8 : 4, T = window.THREE, n = SEG + 1, N = (ROW + 2) * n, P = new Float32Array(N * 3), Q = new Float32Array(N * 3), L = new Float32Array(N * 3), I = [], c = new T.Color(col), c2 = c.clone().lerp(new T.Color('#ffffff'), .45), [H] = V[v];
    for (let j = 0; j < ROW + 2; j++) for (let i = 0; i < n; i++) { const o = (j * n + i) * 3, a = i / SEG * 2 * PI, top = j >= ROW, q = top ? c2 : c, s = top ? 1 : .86 + .14 * j / ROW; Q[o] = top ? 0 : sin(a); Q[o + 1] = top ? 1 : .1; Q[o + 2] = top ? 0 : cos(a); L[o] = q.r * s; L[o + 1] = q.g * s; L[o + 2] = q.b * s; if (j < ROW + 1 && j !== ROW - 1 && i < SEG) { const b = j * n + i; I.push(b, b + 1, b + n, b + 1, b + n + 1, b + n); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 3)); g.setAttribute('color', new T.BufferAttribute(L, 3)); g.setIndex(I); g.boundingSphere = new T.Sphere(new T.Vector3(0, H * k / 2, 0), H * k + 5);
    const m = new T.Mesh(g, C.mat());
    m.set = f => { m.f = f; m.visible = f > .012; for (let j = 0; j < ROW + 2; j++) { const y = f * Math.min(1, j / (ROW - 1)), r = j > ROW ? 0 : half(v, y) * k * .93; for (let i = 0; i < n; i++) { const o = (j * n + i) * 3, a = i / SEG * 2 * PI; P[o] = sin(a) * r; P[o + 1] = y * H * k + .06; P[o + 2] = cos(a) * r; } } g.attributes.position.needsUpdate = true; };
    return m;
  };
  // vẽ một bình; trả { set(mức), H, r }
  const vessel = (p, v, f, col, k = K, ref = {}) => {
    const T = window.THREE, [H, a] = V[v], h = H * k, r1 = half(v, 1) * k, r0 = a[0][1] * k, w = water(v, k, col); w.set(f); hang(p, w);
    hang(p, new T.Mesh(new T.LatheGeometry(a.map(([y, r]) => new T.Vector2(r * k, y * h)), SEG), glassMat())); p.cyl(0, 0, 0, r0 * 1.04, .07, '#ffffff', { seg: SEG, flat: 1 }); tor(p, .06, r0 * 1.02, Math.max(.04, .06 * k / K));
    if (v !== 'pool') for (const [e, c] of [[-.95, '#ffffff'], [1.45, RIM], [-1.5, RIM]]) for (let i = 1; i < a.length; i++) { const [y0, w0] = a[i - 1], [y1, w1] = a[i], q = e === -.95 ? .97 : 1, X0 = sin(e) * w0 * k * q, X1 = sin(e) * w1 * k * q, Z0 = cos(e) * w0 * k * q, Y = (y1 - y0) * h; if (Y < .25 || (e > 1 && v === 'bottle' && y0 > .7)) continue; if (q < 1 && y0 > .5) continue; p.cyl(X0, y0 * h, Z0, .045 * k / K * (q < 1 ? 1.7 : 1), Math.hypot(X1 - X0, Y), c, { seg: 5, rz: -Math.atan2(X1 - X0, Y), flat: 1 }); } tor(p, h, r1, Math.max(.05, .075 * k / K), v === 'bottle' ? 12 : SEG);
    if (v === 'mug') { const r = half(v, .5) * k; p.at(r + h * .1, h * .52, 0, 0, q => { q.raw(new T.TorusGeometry(h * .24, h * .045, 6, 14, PI), 0, 0, 0, 1, 1, 1, RIM, { rz: -PI / 2 }); }); }
    if (v === 'jar') for (const y of [.8, .9]) tor(p, h * y, half(v, y) * k, .05, SEG, '#8cc9e8'); if (v === 'bottle') tor(p, h * .76, half(v, .76) * k, .05, 12, '#8cc9e8');
    ref.set = f => { ref.f = f; w.set(f); }; ref.f = f; ref.H = h; ref.v = v; ref.r = r1; ref.col = col; return ref;
  };
  const redMark = (p, v) => { const r = half(v, .5) * K + .1, y = V[v][0] * K * .5; for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; p.box(sin(a) * r, y - .07, cos(a) * r, r * .28, .14, .1, '#ff3f6e', { ry: a, flat: 1 }); } for (const s of [-1, 1]) p.cone(s * (r + .85), y, 0, .42, .75, '#ff3f6e', { rz: s * PI / 2, seg: 4 }); };

  // ---------- chú Cam: máy nước có chân dài, vòi là cái mũi. Gốc toạ độ ngay dưới vòi
  const TAP = 5.35, orange = o => p => p.part(0, 0, 0, q => {
    const z = -2.7; for (const s of [-1, 1]) { q.cyl(s * .85, 0, z, .2, 5.4, '#ffffff', { seg: 8, open: true }); for (let i = 0; i < 4; i++) q.cyl(s * .85, .7 + i * 1.15, z, .215, .45, '#ff8fab', { seg: 8, open: true }); q.soft(s * .95, 0, z + .3, .9, .5, 1.5, '#e8484f', { b: .2 }); }
    q.ball(0, 7, z, 2.05, '#ff9a2e', { seg: 17 }); q.ball(0, 9, z, .22, '#6b8f3a', { seg: 7 }); q.ball(.75, 9.2, z, .8, '#57b84a', { seg: 9, sy: .25, rz: .35 });
    for (const s of [-1, 1]) { q.ball(s * .72, 7.65, z + 1.72, .4, '#ffffff', { seg: 10 }); q.ball(s * .7, 7.62, z + 2.05, .22, INK, { seg: 8 }); q.ball(s * .76, 7.72, z + 2.24, .07, '#ffffff', { seg: 5 }); q.ball(s * 1.35, 6.75, z + 1.38, .3, '#ff6f5e', { seg: 8, sz: .5 }); }
    q.raw(new q.T.TorusGeometry(.5, .09, 5, 10, PI), 0, 6.5, z + 1.92, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });
    q.cyl(0, 7, z + 1.8, .3, 1.15, '#c3cbdb', { seg: 10, rx: PI / 2 }); q.ball(0, 7, .15, .42, '#c3cbdb', { seg: 10 }); q.cyl(0, TAP, .1, .32, 1.5, '#c3cbdb', { seg: 10 }); q.cyl(0, TAP, .1, .42, .25, '#8d97a8', { seg: 10 });
  }, (g, t) => { g.rotation.z = o.run ? sin(t * 38) * .012 : sin(t * 1.7) * .012; g.scale.y = o.run ? 1 + sin(t * 14) * .02 : 1 + sin(t * 2.3) * .008; });
  const pedal = o => p => { p.cyl(0, 0, 0, 1.5, .16, '#5b6478', { seg: 20 }); p.part(0, .15, 0, q => { for (let i = 0; i < 3; i++) tor(q, .1 + i * .13, .8, .07, 14, '#8d97a8'); q.cyl(0, .4, 0, 1.4, .25, '#ff5d5d', { seg: 20 }); q.cyl(0, .6, 0, 1.15, .07, '#ffd23f', { seg: 20, flat: 1 }); }, (g, t) => { g.scale.y = o.busy ? o.s : .85 + Math.abs(sin(t * 3)) * .25; }); };
  const straw = (h, x, y) => p => { const bar = (x0, y0, x1, y1) => p.cyl(x0, y0, 0, .13, Math.hypot(x1 - x0, y1 - y0), '#ff6f9c', { seg: 7, rz: -Math.atan2(x1 - x0, y1 - y0), flat: 1 }), s = Math.sign(x); bar(0, .3, s * .35, h + 1); p.ball(s * .35, h + 1, 0, .16, '#ffffff', { seg: 7 }); bar(s * .35, h + 1, x, y); };
  const tray = (n, col, f) => p => { p.cyl(0, 0, 0, 1.25, .12, '#c98a4b', { seg: 18 }); for (let i = 0; i < n; i++) p.at(n > 1 ? (i ? .58 : -.58) : 0, .12, 0, 0, q => vessel(q, 'mug', f, col, .0095)); };
  const LOOK = {
    dog: { kind: 'dog', top: '#ff8a5c' }, cat: { kind: 'cat', color: '#a9a3b8', top: '#7fd8be' }, mouse: { kind: 'mouse', top: '#ffd23f', s: .85 }, rabbit: { kind: 'rabbit', top: '#ff9fc4' }, pig: { kind: 'pig', top: '#8fd3ff' }, frog: { kind: 'frog', top: '#ffb347' },
    ele: { kind: 'elephant', top: '#ff8fab', s: 2, extraBody: p => { p.ring(0, .85, 0, .72, .22, '#ffd23f', { rx: PI / 2, seg: 15 }); for (let i = 0; i < 6; i++) p.ball(sin(i * 1.047) * .82, .98, cos(i * 1.047) * .82, .13, '#ff5d5d', { seg: 5 }); }, extraHead: p => { for (const s of [-1, 1]) { p.ring(s * .23, .62, .63, .2, .06, '#2f7de0', { seg: 9 }); } p.box(0, .59, .62, .14, .07, .06, '#2f7de0'); } },
  };

  // ---------- kho câu, giữ khoá của trò cũ: [việc, bình được rót hoặc uống, bình trong câu hỏi]; mức 3: [bình chứa nhiều, bình chứa ít]
  const I = {
    'full-glass': ['full', 'glass', 'jar'], 'full-bottle': ['full', 'bottle', 'mug'], 'empty-mug': ['empty', 'mug', 'bottle'], 'empty-jar': ['empty', 'jar', 'glass'],
    'half-jar': ['half', 'jar', 'glass'], 'half-glass': ['half', 'glass', 'mug'], 'half-mug': ['half', 'mug', 'jar'], 'more-wide': ['more', 'wide', 'tall'], 'more-tower': ['more', 'tower', 'dish'], 'more-big': ['more', 'big', 'small'],
  };
  const F = { full: 1, half: .5, empty: 0 }, FULL = .95, lv01 = k => F[k] * FULL, JUICE = ['#ff9f3f', '#ff6f9c', '#6cc53f', '#2ba6ff'];
  const Q = { full: EN('Which one is full?'), empty: EN('Which one is empty?'), half: EN('Which one is half full?'), more: EN('Which one holds more?') }, THIS = { full: EN('This one is full.'), empty: EN('This one is empty.'), half: EN('This one is half full.'), more: EN('This one holds less.') };
  const FIND = { full: EN('Find the full ones!'), half: EN('Find the half full ones!') };
  const SEE = { full: [EN("It's full!"), 'Đầy rồi!'], empty: [EN("It's empty!"), 'Hết sạch rồi!'], half: [EN("It's half full!"), 'Đầy một nửa.'], more: [EN('This one holds more!'), 'Bình này chứa nhiều hơn.'] };
  const T = {
    fill: EN('Fill it up!'), drink: EN('Drink it up!'), halfway: EN('Fill it half way!'), both: EN('Pour them both!'),
    park: 'Ở công viên có bạn hết nước rồi. Con mang tới nhé!', ele: 'Voi to lắm, không vừa cái cốc.', pool: 'Cái cốc to nhất này cho Voi Con. Con bơm đầy nhé!', um: 'Ùm! Đã quá!', wet: 'Vui quá, ướt hết cả rồi!',
  };

  C.mission({ id: 'c_be_full', thay: 'be_full', kid: 'bean', area: 'toan', skill: 'toan.be_succhua', title: 'Quầy nước khổng lồ', icon: '🥤', giver: 'nicecream', levels: 3, total: 4,
    story: (h, s, lv) => [`${h} ơi, trời nóng quá! Con mở quầy nước nhé.`, ...(lv > 1 ? [] : ['Cốc nào cạn, con bơm cho thật đầy.'])], end: 'Bean rót nước giỏi quá!',
    steps: async (m, lv) => {
      const P = C.player, TH = window.THREE, ICE = C.blocks.icecream, PARK = C.blocks.park, bear = C.who('nicecream'); let B = ICE; const at = (x, z) => ({ x: B.x + x, z: B.z + 8 + z });
      const goTo = async (x, z) => { const a = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(a.x, a.z); else await m.walk(a.x, a.z); P.yaw = PI; }, free = () => { while (P.frozen) C.freeze(false); }, view = (x, z, y, dist, pitch) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch }), pal = (x, z) => { C.pal.spot = at(x, z); };
      const prop = (b, x, y, z, o) => { const a = at(x, z); return m.prop(b, a.x, y, a.z, { shadow: false, ...o }); }, snd = (f, d, w, v, to) => G.BK && G.BK.note(f, d, w, v, to), hiss = (d, f, v) => G.BK && G.BK.noise(d, f, v);
      m.clean(() => { if (bear && bear.home) { bear.x = bear.home.x; bear.z = bear.home.z; bear.yaw = bear.home.yaw; } });

      // ---- giọt nước: một lưới chung, vừa bắn tung toé vừa làm đài phun
      const giot = new TH.SphereGeometry(1, 5, 3), gp = giot.attributes.position; for (let i = 0; i < gp.count; i++) { const y = gp.getY(i), k = y > .2 ? .72 : 1.08; gp.setXYZ(i, gp.getX(i) * k, y > .9 ? 1.75 : y, gp.getZ(i) * k); }      // giọt nước: đáy tròn, đầu nhọn
      const ND = 110, drops = new TH.InstancedMesh(giot, new TH.MeshLambertMaterial(), ND), D = new Float32Array(ND * 7), mt = new TH.Matrix4(), dc = new TH.Color(), jets = []; drops.frustumCulled = false; let next = 0, used = ND;
      const drop = (x, y, z, vx, vy, vz, col, r = .17) => { const o = next * 7; D[o] = x; D[o + 1] = y; D[o + 2] = z; D[o + 3] = vx; D[o + 4] = vy; D[o + 5] = vz; D[o + 6] = r; drops.setColorAt(next, dc.set(col)); drops.instanceColor.needsUpdate = true; next = (next + 1) % ND; };
      const burst = (x, y, z, col, n = 14, v = 4) => { for (let i = 0; i < n; i++) { const a = i * 2.4, s = v * (.35 + (i % 4) * .22); drop(x, y, z, sin(a) * s, v * (1 + (i % 3) * .35), cos(a) * s, col); } };
      for (let i = 0; i < ND; i++) { mt.makeScale(0, 0, 0); drops.setMatrixAt(i, mt); drops.setColorAt(i, dc.set('#2ba6ff')); } C.scene.add(drops); m.clean(() => { C.scene.remove(drops); drops.geometry.dispose(); drops.material.dispose(); drops.dispose(); });
      const acts = []; let last = C.now;
      const tick = now => {
        const dt = Math.min(.05, Math.max(0, now - last)); last = now;
        for (const j of jets) { j.t += dt; while (j.t > j.gap) { j.t -= j.gap; j.n++; const w = (j.n * 7 % 5 - 2) * .09; drop(j.x, j.y, j.z, j.vx + w * 2, j.vy + w, j.vz + w, j.col, j.r); } }
        let hi = 0; for (let i = 0; i < ND; i++) { const o = i * 7; if (D[o + 6] <= 0) continue; hi = i + 1; D[o + 4] -= 13 * dt; D[o] += D[o + 3] * dt; D[o + 1] += D[o + 4] * dt; D[o + 2] += D[o + 5] * dt; if (D[o + 1] < .15) D[o + 6] = 0; const r = D[o + 6]; mt.makeScale(r, r * 1.2, r); mt.setPosition(D[o], D[o + 1], D[o + 2]); drops.setMatrixAt(i, mt); } if (hi || used) drops.instanceMatrix.needsUpdate = true; drops.count = used = hi; if (!hi) next = 0;           // chỉ vẽ những giọt đang bay
        for (const a of acts) { a.v.pose(a.anim, now + a.k); const g = a.v.g; g.position.set(a.x, .14 + a.y + g.position.y, a.z); g.rotation.y = a.yaw; a.v.J.body.scale.x = a.v.J.body.scale.z = a.fat; if (a.gulp) { a.v.J.head.rotation.x = .12 + sin(now * 16) * .06; a.v.J.body.scale.y *= 1 + sin(now * 16) * .025; } }
      }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));

      // ---- bạn thú
      const actor = (k, x, z, yaw = 0, s = 1.35) => { const a = at(x, z), v = C.villager({ ...LOOK[k], s: LOOK[k].s ? LOOK[k].s * (k === 'ele' ? 1 : 1.35) : s }), r = { v, k: acts.length * 1.7, x: a.x, z: a.z, y: 0, yaw, fat: 1, anim: 'idle', s: v.g.scale.x }; C.scene.add(v.g); C.shadow(v.g, k === 'ele' ? 1.6 : 1); r.remove = () => { if (r.dead) return; r.dead = 1; const i = acts.indexOf(r); if (i >= 0) acts.splice(i, 1); C.scene.remove(v.g); C.unshadow(v.g); v.g.traverse(o => o.geometry && o.geometry.dispose()); }; acts.push(r); m.clean(r.remove); return r; };
      const trot = async (r, x, z, yaw = 0, ms = 1100) => { const a = at(x, z), x0 = r.x, z0 = r.z; r.yaw = Math.atan2(a.x - x0, a.z - z0); r.anim = 'walk'; await m.tween(ms, u => { r.x = x0 + (a.x - x0) * u; r.z = z0 + (a.z - z0) * u; }); r.anim = 'idle'; r.yaw = yaw; };

      // ---- bình to đặt giữa phố
      const big = (v, f, col, x, z, o = {}) => { const ref = {}, r = prop(p => { vessel(p, v, f, col, K, ref); if (o.mark) redMark(p, v); }, x, o.y || 0, z, { shadow: true, sr: ref.r }); ref.p = r; ref.gone = () => r.remove(); return ref; };
      const drain = (c, to, ms) => { const f0 = c.f; return m.tween(ms, u => c.set(f0 + (to - f0) * u)); };
      const slurp = async (c, who, side = 1) => {                                      // bạn thú cắm ống hút, uống cạn, bụng tròn ra, ợ một cái
        const [bx, bz] = [c.p.x - B.x, c.p.z - B.z - 8]; await trot(who, bx + side * (c.r + 1.7), bz + .25, -side * 1.1, 800); const mouth = who.s * 1.88; const s = m.prop(straw(c.H, side * (c.r + 1.7 - .62 * who.s), mouth), c.p.x, 0, c.p.z + .2, { shadow: false }); G.sfx('pop'); who.gulp = true;
        const f0 = c.f, fat = who.fat; let beat = 0; await m.tween(2300, u => { c.set(f0 * (1 - u)); who.fat = fat + .55 * f0 * u; if (u - beat > .07) { beat = u; hiss(.12, 700 + u * 900, .06); snd(200 + u * 260, .08, 'sine', .06, 300 + u * 260); } }); who.gulp = false; snd(170, .35, 'sawtooth', .1, 85); s.remove(); who.anim = 'cheer'; burst(who.x, mouth + .3, who.z + .6, c.col, 6, 2.4);
      };

      // ---- bàn đạp: bé chạy tới, nhún ba cái, nước dâng một nấc. steps: [{ x, z }], run(u từ, u tới, ms)
      const pump = async (list, cue, run) => {
        const st = {}, pads = list.map(([x, z]) => { const k = x + '|' + z; if (!st[k]) { const o = { s: 1 }; o.p = prop(pedal(o), x, 0, z); st[k] = o; } return st[k]; });
        for (let i = 0; i < list.length; i++) {
          const [x, z] = list[i], o = pads[i]; free(); await m.go(at(x, z), { icon: '👣', r: 1.9, say: i ? null : cue }); C.freeze(true); await goTo(x, z); o.busy = true;
          for (let j = 0; j < 3; j++) { C.jump(); await m.nap(200); G.sfx('tap'); await Promise.all([m.tween(520, u => { o.s = 1 - .75 * sin(u * PI); }), run((i * 3 + j) / (list.length * 3), (i * 3 + j + 1) / (list.length * 3), 520, i, j)]); }
          o.busy = false;
        }
        Object.values(st).forEach(o => o.p.remove());
      };
      // dòng nước từ vòi xuống mặt nước
      const stream = (x, z, top, col, r = .2) => { const s = prop(p => p.cyl(0, 0, 0, r, 1, col, { seg: 9, flat: 1 }), x, 0, z); s.g.visible = false; s.to = y => { s.g.visible = true; s.g.position.y = y + .14; s.g.scale.y = Math.max(.01, top - y); }; return s; };
      
      const pour = (c, st, goal, o) => async (a, b, ms) => { o.run = true; hiss(.5, 600 + b * 1500, .08); snd(260 + b * 420, .3, 'sine', .07, 320 + b * 460); await m.tween(ms, u => { const f = goal * (a + (b - a) * u); c.set(f); st.to(f * c.H + .05); }); st.g.visible = false; o.run = false; };

      // ---- câu hỏi: ba (hai) bình cùng dáng, khác mức nước, đứng thật giữa phố; bé đi tới bình mình chọn
      const ask = async (key, o = {}) => {
        const [kind, , v] = I[key], kinds = G.shuffle(lv > 1 ? ['full', 'half', 'empty'] : ['full', 'empty']), xs = kinds.length > 2 ? [-7.4, 0, 7.4] : [-4.6, 4.6], z = -5, col = o.col || pick(JUICE);
        const hx = o.keep && kinds.length > 2 ? -3.7 : 0;                    // đội khay ly thì đứng lệch, khay không che cốc giữa
        C.freeze(true); view(o.cx || 0, -1.6, 2.4, kinds.length > 2 ? 23 : 20.5, .36); pal(kinds.length > 2 ? 4.4 : 3.4, 7); const set = o.set || kinds.map((k, i) => { const c = big(v, lv01(k), col, xs[i], z, { y: 10 }); c.k = k; return c; });
        if (!o.set) { const w = goTo(0, 5.6); for (const c of set) { await c.p.move(c.p.x, 0, c.p.z, 420); G.sfx('pop'); if (c.f) burst(c.p.x, c.H * c.f, c.p.z, col, 4, 2); } await w; } else await goTo(hx, 5.6);
        await m.choose({ key, label: { full: 'Đầy', empty: 'Cạn', half: 'Đầy một nửa' }[kind], options: set.map(c => ({ ok: c.k === kind, c, at: { x: c.p.x, z: c.p.z + 5.4 } })), ask: Q[kind], explain: async x => { const c = x.c, g = c.p.g; await Promise.all([m.say(THIS[c.k]), m.tween(o.keep ? 1900 : 600, u => { g.rotation.z = sin(u * PI * 6) * .06; if (o.keep) g.position.y = .14 + 3.4 * Math.min(1, 3 * sin(u * PI)); })]); if (!o.keep) { await c.p.move(c.p.x, -c.H - .4, c.p.z, 500); g.visible = false; } }, after: async x => { C.freeze(true); await o.after(x.c, set); } });
        C.freeze(true); view(o.cx || 0, -1.6, 2.4, kinds.length > 2 ? 23 : 20.5, .36); if (!o.keep) set.forEach(c => c.gone());
      };
      // nhặt ly: chạy quanh nhặt mọi ly đúng, xếp lên khay đội đầu
      const gather = async (kind, col) => {
        const oth = lv > 1 ? ['full', 'half', 'empty'].filter(k => k !== kind) : ['empty', 'empty']; let n = 0; const mug = (k, i, st = { up: 0 }) => ({ ok: k === kind, k, st, y: 3, build: p => p.part(0, .1, 0, q => vessel(q, 'mug', lv01(k), col, .0165), (g, t) => { g.position.y = .1 + Math.abs(sin(t * 2.2 + i)) * .16 + st.up; }) }); view(0, 0, 1.6, 21, .5); pal(4.4, 7);
        await m.collect({ key: `${kind}-ly`, label: { full: 'Nhặt ly đầy', half: 'Nhặt ly đầy một nửa' }[kind], items: [mug(kind, 0), mug(kind, 1), mug(oth[0], 2), mug(oth[1], 3)], spots: [[-7, -1.2], [-2.7, -2.6], [2.7, -2.6], [7, -1.2]].map(a => at(...a)), shot: { ...at(0, .4), y: 1.8, yaw: 0, dist: 20.5, pitch: .5 }, ask: FIND[kind], explain: async x => { m.tween(350, u => { x.st.up = 2.7 * u; }).catch(() => {}); await m.say(THIS[x.k]); }, found: async () => { m.carry({ build: tray(++n, col, lv01(kind)) }); if (n === 1) await m.say(SEE[kind][0]); } });
      };

      // ---- mức 3: hai bình khác dáng rót vào hai cốc giống hệt nhau
      const more = async (key, first) => {
        const [, a, b] = I[key], col = '#2ba6ff', xs = [-4.9, 4.9], z = -5, sh = V.cup[0] * KM + 1.05, X = { shadow: true, sr: 1.8 }; C.freeze(true); view(0, -2, 4.5, 23, .2); pal(9.6, 6.6);
        const cols = G.shuffle([a, b]).map((v, i) => {
          const c = { v, src: {}, dst: {}, x: xs[i], ok: v === a, all: vol(v, 1) };
          c.p = prop(p => { vessel(p, 'cup', 0, col, KM, c.dst); const w = half(v, .5) * KM; p.cyl(0, sh - .16, 0, Math.max(1.5, w + .2), .16, '#c98a4b', { seg: 20 }); for (const s of [-1, 1]) p.cyl(s * 1.75, 0, -.5, .11, sh, '#8a5a34', { seg: 7 }); p.box(0, sh - .3, -.5, 3.7, .18, .3, '#8a5a34'); p.cyl(0, sh - .62, 0, .2, .5, '#8d97a8', { seg: 9 }); p.at(0, sh, 0, 0, q => vessel(q, v, 1, col, KM, c.src)); }, xs[i], 12, z, X); c.st = stream(xs[i], z, sh - .5, col, .15); return c;
        });
        const w = goTo(0, 5.6); for (const c of cols) { await c.p.move(c.p.x, 0, c.p.z, 500); G.sfx('pop'); } await w;
        await pump([[xs[0], .6], [xs[1], .6]], T.both, async (_, e, ms, i, j) => { const c = cols[i]; hiss(.5, 900 + j * 400, .08); snd(260 + j * 140, .3, 'sine', .07, 420 + j * 140); const u0 = j / 3; await m.tween(ms, u => { const q = c.all * (u0 + u / 3); c.dst.set(level('cup', q)); c.src.set(level(c.v, c.all - q)); c.st.to(c.dst.f * c.dst.H + .05); }); c.st.g.visible = false; if (j === 2) burst(c.p.x, c.dst.H * c.dst.f, c.p.z, col, 5, 2.4); });
        C.freeze(true); view(0, -2, 4.5, 23, .2); await goTo(0, 5.6);
        await m.choose({ key, label: { 'more-wide': 'Bình rộng, bình cao', 'more-tower': 'Bình cao, bình dẹt', 'more-big': 'Bình to, bình nhỏ' }[key], options: cols.map(c => ({ ok: c.ok, c, at: { x: c.p.x, z: c.p.z + 5.4 } })), ask: Q.more, explain: () => THIS.more, after: async x => {
          C.freeze(true); const c = x.c, y = c.dst.H * c.dst.f, ring = prop(p => p.ring(0, 0, 0, 1.5, .1, '#ffd23f', { rx: PI / 2, seg: 24 }), c.x, y, z); G.sfx('star'); burst(c.p.x, y + .4, c.p.z, col, 16, 5); await m.say(first ? SEE.more : SEE.more[0]); ring.remove(); } });
        C.freeze(true); view(0, -2, 4.5, 23, .2); cols.forEach(c => { c.p.remove(); c.st.remove(); });
      };

      // ==================== 1. mở quầy
      C.freeze(true); pal(9.6, 6.6); const run = {}, dog = actor('dog', 13, -3.6), cat = actor('cat', 14, -1.4); let cam1 = null; const col = pick(JUICE.slice(0, 3)), pairs = k => G.shuffle(Object.keys(I).filter(x => I[x][0] === k));
      const [fk] = pairs('full'), [ek] = pairs('empty'), [hk] = pairs('half');
      if (lv < 3) {
        const v = lv === 1 ? I[pick(['full-glass', 'full-bottle'])][1] : I[hk][1]; view(0, -2.4, 4, 22.5, .24); const c = big(v, 0, col, 0, -5, { mark: lv === 2 }); cam1 = prop(orange(run), -16, 0, -5, { shadow: true, sr: 1.4 }); const st = stream(0, -5, TAP, col);
        const a = at(0, -5); await Promise.all([cam1.move(a.x, 0, a.z, 1300, 2), trot(dog, 9.4, -3.4, -.5, 1300), trot(cat, 11.4, -.6, -.7, 1300), goTo(0, 4.6)]); G.sfx('pop'); const goal = lv === 1 ? FULL : .5;
        await pump(lv === 1 ? [[-5.4, .6], [5.4, .6], [-5.4, .6]] : [[-5.4, .6], [5.4, .6]], lv === 1 ? T.fill : T.halfway, pour(c, st, goal, run)); C.freeze(true); G.sfx('star'); burst(c.p.x, c.H * goal, c.p.z, col, 14, goal > .9 ? 5 : 2.5); await m.say(lv === 1 ? SEE.full : SEE.half);
        if (lv === 1) { const s = m.say(T.drink); s.catch(() => {}); await slurp(c, dog); await s; await m.say(SEE.empty); } else await slurp(c, dog); st.remove(); c.gone(); dog.anim = 'idle'; await trot(dog, lv > 1 ? 11.8 : 9.4, -6.6, -.4, 700);
        // 2. khách tìm cốc của mình
        const serve = async c => { await slurp(c, cat, c.p.x > B.x + 3 ? -1 : 1); await m.nap(700); cat.anim = 'idle'; }, refill = async (c, set) => {     // cốc cạn được đưa tới dưới vòi, chú Cam rót đầy lại
          for (const s of set) if (s !== c && s.p.g.visible) { s.p.move(s.p.x, -s.H - .4, s.p.z, 400).catch(() => {}); } await m.nap(420); const q = at(0, -5); await c.p.move(q.x, 0, q.z, 600, 1.2); const st = stream(0, -5, TAP, c.col); await pour(c, st, FULL, run)(0, 1, 1500); st.remove(); G.sfx('star'); burst(q.x, c.H, q.z, c.col, 14, 5); await m.say(SEE.full[0]); };
        if (lv === 1) { await ask(fk, { after: serve }); await trot(cat, 11.8, -3, -.6, 700); await ask(ek, { after: refill }); }
        else { await ask(hk, { after: serve }); await trot(cat, 11.8, -3, -.6, 700); const k = pick([fk, ek]); await ask(k, { after: I[k][0] === 'full' ? serve : refill }); }
      } else { const [m1, m2] = pairs('more'); trot(dog, -10.2, -2.6, .6, 100).catch(() => {}); trot(cat, 10.6, -2.6, -.6, 100).catch(() => {}); await more(m1, true); await more(m2, false); }

      // ==================== 3. gom ly lên khay
      const mk = lv === 1 ? 'full' : lv === 2 ? 'half' : pick(['full', 'half']), jc = pick(JUICE); if (cam1) { const c = cam1, a = at(-24, -7); c.move(a.x, 0, a.z, 1500, 2).then(() => c.remove()).catch(() => {}); }          // chú Cam đi trước, lát nữa gặp lại ở công viên
      await gather(mk, jc);

      // ==================== 4. mang ra công viên, rót cho bạn hết nước
      B = PARK; const pk = pairs('empty').find(k => k !== ek) || ek, three = lv > 1, zs = -5, kinds = G.shuffle(three ? ['full', 'half', 'empty'] : ['full', 'empty']), xs = three ? [-7.4, 0, 7.4] : [-4.6, 4.6], names = G.shuffle(['rabbit', 'pig', 'frog']), pc = jc;
      const set = kinds.map((k, i) => { const c = big(I[pk][2], lv01(k), pc, xs[i], zs); c.k = k; c.who = actor(names[i], xs[i] + 2.6, zs + .4, -.3); return c; });
      m.shot(null); C.pal.spot = null; free(); m.follow('nicecream'); await m.go('park', { say: T.park, icon: '🎡' }); m.follow('nicecream', false); dog.remove(); cat.remove();
      const w1 = at(-11.8, 1.2); C.freeze(true); m.npcTo('nicecream', w1.x, w1.z, 7).then(() => { if (bear) bear.yaw = .8; }).catch(() => {});
      await ask(pk, { set, keep: true, after: async c => {
        const fly = m.prop(p => vessel(p, 'mug', lv01(mk), jc, .0095), P.x, 3.2, P.z, { shadow: false }), f2 = m.prop(p => vessel(p, 'mug', lv01(mk), jc, .0095), P.x + .6, 3.2, P.z, { shadow: false }); m.carry(null); G.sfx('pop');
        await Promise.all([fly.move(c.p.x - 1, c.H + 1.3, c.p.z, 700, 1.5), f2.move(c.p.x + 1, c.H + 1.3, c.p.z, 800, 1.5)]); hiss(.7, 900, .09); await Promise.all([m.tween(350, u => { fly.g.rotation.z = -1.9 * u; f2.g.rotation.z = 1.9 * u; }), drain(c, FULL, 1300)]); fly.remove(); f2.remove(); G.sfx('star'); burst(c.p.x, c.H, c.p.z, c.col, 14, 5); c.who.anim = 'cheer'; await m.say(SEE.full[0]); c.who.anim = 'idle'; } });

      // ==================== 5. cái cốc to nhất
      view(0, -2.6, 3.4, 25, .3); pal(3.4, 7); const seats = [[-9.6, -6.6], [9.6, -6.6], [-11.6, -2.4]]; const ele = actor('ele', 17, -1.5, -PI / 2);
      await Promise.all([goTo(0, 5.8), trot(ele, 10, -1.4, -.5, 1700), ...set.map((c, i) => { const [x, z] = seats[three ? [0, 2, 1][i] : i], a = at(x, z); return Promise.all([c.p.move(a.x, 0, a.z, 900, 1.5), trot(c.who, x + (x < 0 ? 2.3 : -2.3), z + 1.6, x < 0 ? .4 : -.4, 1000)]); })]);
      await m.say(T.ele); const pool = big('pool', 0, '#2ba6ff', 0, -4.6, { y: 14 }), pa = at(0, -4.6); await pool.p.move(pa.x, 0, pa.z, 600); hiss(.3, 300, .3); G.sfx('pop'); acts.forEach(a => { m.tween(400, u => { a.y = sin(u * PI) * .8; }).catch(() => {}); });
      const run2 = {}, cam2 = prop(orange(run2), -17, 0, -7.2, { shadow: true, sr: 1.4 }), oa = at(0, -7.2); await cam2.move(oa.x, 0, oa.z, 1200, 2.5); G.sfx('pop'); const st2 = stream(0, -7.2, TAP, '#2ba6ff', .3);
      await pump([[-5.6, 2], [5.6, 2]], T.pool, pour(pool, st2, FULL, run2)); C.freeze(true); st2.remove(); G.sfx('star'); burst(pa.x, pool.H, pa.z, '#2ba6ff', 16, 5); await Promise.all([m.say(SEE.full[0]), goTo(-2.4, 4.6)]);
      // Voi Con lấy đà, nhảy ùm: nước bay sạch, cốc cạn
      const a2 = at(8.4, -4.4); await trot(ele, 8.4, -4.4, -PI / 2, 500); const ca = at(-26, -11); cam2.move(ca.x, 0, ca.z, 1700, 1).then(() => cam2.remove()).catch(() => {}); ele.anim = 'cheer'; snd(300, .9, 'sine', .15, 900); await m.tween(1100, u => { ele.x = a2.x + (pa.x - a2.x) * u; ele.z = a2.z + (pa.z - a2.z) * u; ele.y = sin(u * PI) * 6 + .2 * u; ele.yaw = -PI / 2 * (1 - u); });
      hiss(1.2, 500, .5); G.sfx('win'); for (let i = 0; i < 90; i++) { const a = i * 2.4, s = 2.5 + (i % 7) * .95; drop(pa.x + sin(a) * 3.2, 2.4, pa.z + cos(a) * 3.2, sin(a) * s, 7 + (i % 5) * 1.5, cos(a) * s, i % 6 ? '#2ba6ff' : '#d6f1ff', .24); } C.jump(); const cry = m.say(T.um); cry.catch(() => {}); await drain(pool, 0, 650); await cry; ele.anim = 'idle'; await m.say(SEE.empty[0]);
      // cả phố thành đài phun: vòi Voi Con và miệng các bạn cùng phun, cầu vồng hiện ra
      const jet = (x, y, z, vx, vy, vz, col, gap = .06, r = .17) => jets.push({ x, y, z, vx, vy, vz, col, gap, r, t: 0, n: 0 }); view(0, -3.4, 4.6, 27, .22); G.sfx('star');
      jet(pa.x, 4.6, pa.z + 1.7, 0, 11, .4, '#6ec6ff', .035, .22); ele.anim = 'cheer'; set.forEach(c => { const s = c.who.x < B.x ? 1 : -1; c.who.anim = 'cheer'; jet(c.who.x, 2.6, c.who.z + .7, s * 2.2, 6.5, .6, c.col); });
      const bow = prop(p => ['#ff5d5d', '#ff9f43', '#ffd23f', '#6cc95a', '#2ba6ff', '#a06be0'].forEach((k, i) => p.raw(new p.T.TorusGeometry(10.4 - i * .55, .3, 4, 22, PI), 0, 0, 0, 1, 1, 1, k, { flat: 1 })), 0, -11, -8.4); bow.move(pa.x, 0, at(0, -8.4).z, 1500).catch(() => {});
      await m.say(T.wet); m.carry({ build: p => { vessel(p, 'glass', FULL, '#ff9f3f', .0085); p.cyl(.2, .3, 0, .05, 1.7, '#ff6f9c', { seg: 6, rz: -.2, flat: 1 }); p.cone(-.35, 1.75, 0, .6, .35, '#ffd23f', { seg: 8, rz: .3 }); p.cyl(-.25, 1, 0, .03, .85, '#8a5a34', { seg: 5, rz: .1 }); } }); G.sfx('star'); P.yaw = 0; await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(Q), ...Object.values(THIS), ...Object.values(FIND), ...Object.values(SEE).flat()] });
})();


// Nhiệm vụ Bean (thay trò be_jobs): Điện thoại có chân. Con trực điện thoại ở Trạm Cứu Hoả; chiếc điện thoại đỏ biết nhảy, reng ở đâu là Teddy đang cần người giúp ở đó.
// "Who can help?": chạy tới đúng người, người ấy theo con đi làm, con phụ một tay. Hồi chuông cuối cùng là cả bảy người thợ gọi để mừng… chính con, rồi nối đuôi đi diễu hành sau lưng con.
// An toàn: lửa chỉ là ngọn nhỏ, Teddy đứng xa, con chỉ bơm nước sau vạch; bác sĩ không kim tiêm. `no` là những nghề làm nhiễu không gây hai đáp án đúng (y như trò cũ), không thêm nghề khác vào.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, hyp = Math.hypot, INK = '#2b2140', WOOD = '#c98a4b', STEEL = '#c3cbdb', RED = '#e8362f', GOLD = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };

  // ---------- đồ vật (gốc ở giữa đáy)
  const heart = (p, x, y, z, s, c) => { for (const k of [-1, 1]) p.ball(x + k * .36 * s, y + .2 * s, z, .46 * s, c, { seg: 8, sz: .6 }); p.box(x + .28 * s, y - .33 * s, z, .8 * s, .8 * s, .5 * s, c, { rz: PI / 4 }); };
  const leaf = (p, y, s = 1) => { for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .2 * s, y + .4 * s, sin(i * 1.257) * .2 * s, .13 * s, i % 2 ? '#3f9a3a' : '#55b84a', { seg: 6, sy: 3.4, rz: -cos(i * 1.257) * .45, rx: sin(i * 1.257) * .45 }); };
  const carrot = p => { p.cone(0, 1.5, 0, .5, 1.5, '#ff8c2f', { seg: 12, rx: PI }); p.ball(0, 1.5, 0, .5, '#ff8c2f', { seg: 12, sy: .45 }); for (const [y, r] of [[1.2, .42], [.85, .3], [.55, .2]]) p.cyl(0, y, 0, r, .05, '#e26d1c', { seg: 12 }); leaf(p, 1.65); };
  const tomato = p => { p.ball(0, .7, 0, .78, '#ff4a3d', { seg: 14, sy: .88 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .28, 1.36, sin(i * 1.257) * .28, .26, '#4fae4a', { seg: 6, sy: .25, sz: .5, ry: -i * 1.257 }); p.cyl(0, 1.35, 0, .06, .3, '#3f8a3a', { seg: 5 }); };
  const corn = p => { p.ball(0, 1.05, 0, .44, '#ffd23f', { seg: 10, sy: 2.1 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) p.ball((i - 2) * .15, .75 + j * .24, .4 - abs(i - 2) * .06, .085, '#ffe36e', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .36, .62, .06, .24, '#5cc04a', { seg: 8, sy: 2.5, sz: .8, rz: s * .28 }); };
  const brick = p => { p.soft(0, .3, 0, 1.6, .86, .8, '#e8734a', { b: .06 }); for (const [x, y] of [[-.35, .85], [.3, .55]]) p.box(x, y, .4, .5, .08, .03, '#ffb59a', { flat: 1 }); };
  const gift = p => { p.soft(0, 0, 0, 1.5, 1.2, 1.3, '#e9b277', { b: .08 }); p.box(0, .02, 0, .26, 1.22, 1.34, '#ff5fa2', { flat: 1 }); p.box(0, .5, 0, 1.54, .24, 1.34, '#ff5fa2', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .34, 1.42, 0, .34, '#ff5fa2', { seg: 9, sy: .7, sz: .5, rz: s * .5 }); p.ball(0, 1.34, 0, .17, '#ff8fc0', { seg: 7 }); };
  const steth = p => { const V = '#5b4a94'; p.raw(new p.T.TorusGeometry(.5, .08, 6, 14, PI), 0, 1.35, 0, 1, 1, 1, V, { rz: PI }); for (const s of [-1, 1]) { p.cyl(s * .5, 1.3, 0, .08, .55, V, { seg: 6 }); p.ball(s * .5, 1.9, 0, .13, INK, { seg: 6 }); } p.cyl(0, .35, 0, .08, .55, V, { seg: 6 }); p.cyl(0, .4, -.05, .42, .2, '#dde3ee', { seg: 16, rx: PI / 2 }); p.cyl(0, .4, .12, .28, .06, '#8fa3c4', { seg: 14, rx: PI / 2 }); };
  const warm = p => { p.soft(0, .1, 0, 1.25, 1.35, .5, '#ff7a8c', { b: .22 }); p.cyl(0, 1.4, 0, .24, .3, '#ff7a8c', { seg: 10 }); p.cyl(0, 1.68, 0, .3, .16, '#fff', { seg: 10 }); heart(p, 0, .8, .24, .42, '#ffffff'); };
  const star = p => { const T = p.T, s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .42 : .95; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } p.raw(new T.ExtrudeGeometry(s, { depth: .34, bevelEnabled: false }).translate(0, 0, -.17), 0, .85, 0, 1, 1, 1, GOLD, { top: '#ffe98a' }); };
  const flame = p => { p.ball(0, .42, 0, .46, '#ff8c2f', { seg: 10, flat: 1 }); p.cone(0, .52, 0, .42, 1, '#ff8c2f', { seg: 10, flat: 1 }); p.cone(-.3, .4, 0, .2, .6, '#ff8c2f', { seg: 7, rz: .25, flat: 1 }); p.cone(.3, .4, 0, .2, .7, '#ff8c2f', { seg: 7, rz: -.2, flat: 1 }); p.ball(0, .36, .26, .28, '#ffe05a', { seg: 8, flat: 1 }); p.cone(0, .42, .26, .25, .55, '#ffe05a', { seg: 8, flat: 1 }); };
  const ODD = { ball: { t: EN('A ball.'), b: p => { p.ball(0, .85, 0, .8, '#3fa9f5', { seg: 14 }); p.ball(0, .85, 0, .815, '#fff', { seg: 14, sy: .3 }); } }, hat: { t: EN('A hat.'), b: p => { p.cyl(0, .3, 0, 1.05, .1, '#7a5bd6', { seg: 18 }); p.cyl(0, .35, 0, .62, .85, '#7a5bd6', { seg: 16 }); p.cyl(0, .45, 0, .65, .2, GOLD, { seg: 16 }); } } };

  // vẽ người ít tam giác hơn: người trong câu hỏi giảm nhẹ; `xa` là cả đội ở cảnh kết, máy quay đứng xa nên giảm nhiều hơn
  const thin = (f, xa) => {
    const q = C.Paint.prototype, { ball, cyl, ring, soft } = q, cap = (o, n) => ({ ...o, seg: Math.min(o.seg || 12, n) });
    q.ball = function (x, y, z, r, c, o = {}) { return ball.call(this, x, y, z, r, c, cap(o, xa ? (r > .5 ? 10 : r > .28 ? 7 : r > .14 ? 6 : 5) : r > .5 ? 13 : r > .28 ? 9 : r > .14 ? 7 : 6)); };
    q.ring = function (x, y, z, r, k, c, o = {}) { return ring.call(this, x, y, z, r, k, c, cap({ seg: 20, ...o }, r > .3 ? 12 : xa ? 8 : 10)); };
    if (xa) { q.cyl = function (x, y, z, r, h, c, o = {}) { return cyl.call(this, x, y, z, r, h, c, cap(o, r > .7 ? 14 : 10)); }; q.soft = function (x, y, z, w, h, d, c, o = {}) { return this.box(x, y, z, w, h, d, c, o); }; }
    try { return f(); } finally { Object.assign(q, { ball, cyl, ring, soft }); }
  };

  // ---------- bảy nghề: hình người 3D có đủ đồ nghề. hand: vật ở tay phải (gốc là bàn tay)
  const button = (p, c, ys) => ys.forEach(y => p.ball(0, y, .5 - (y - .6) * .15, .06, c, { seg: 6 }));
  const box = p => { p.box(0, .72, .82, .94, .74, .8, '#e9b277'); p.box(0, .73, .82, .18, .76, .83, '#ff5fa2', { flat: 1 }); p.box(0, 1.02, .82, .97, .16, .83, '#ff5fa2', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .2, 1.58, .82, .2, '#ff5fa2', { seg: 7, sy: .7, sz: .5, rz: s * .5 }); };
  const J = {
    fire: { en: 'firefighter', vi: 'Lính cứu hoả dập lửa.', so: 'lính cứu hoả', f: '🧑‍🚒', look: { top: '#f0a83a', sleeve: '#f0a83a', bottom: '#d98f28', shoes: '#3a3550', hat: 'hard', hatColor: RED,
      extraBody: p => { for (const [y, r] of [[.72, .52], [1.12, .46]]) p.cyl(0, y, 0, r, .14, '#fff27a', { r2: r - .02, seg: 16, flat: 1 }); p.box(0, .6, .5, .07, .9, .05, INK, { rx: -.15 }); },
      extraHead: p => { p.cyl(0, .9, -.3, .74, .07, '#c92a24', { seg: 14 }); p.ball(0, 1.05, 0, .1, GOLD, { seg: 8, ry2: .38, sz: 6 }); p.cyl(0, 1.16, .56, .27, .1, GOLD, { seg: 12, rx: PI / 2 - .3 }); p.cyl(0, 1.17, .64, .13, .06, '#ff7a2f', { seg: 10, rx: PI / 2 - .3 }); } },
      hand: p => { p.cyl(0, -.45, 0, .13, .95, RED, { seg: 9 }); p.cyl(0, .5, 0, .17, .2, STEEL, { seg: 10 }); p.cyl(0, .68, 0, .15, .34, GOLD, { seg: 10, r2: .27 }); } },
    doctor: { en: 'doctor', vi: 'Bác sĩ khám bệnh.', so: 'bác sĩ', f: '🧑‍⚕️', look: { top: '#ffffff', sleeve: '#ffffff', bottom: '#5bb8f5', shoes: '#e8edf5',
      extraBody: p => { p.box(0, 1.15, .4, .34, .42, .06, '#5bb8f5', { rx: -.18 }); p.cyl(0, 1.38, 0, .42, .12, '#5b4a94', { seg: 14, r2: .4 }); for (const s of [-1, 1]) p.box(s * .2, .98, .47, .08, .46, .06, '#5b4a94', { rx: -.15 }); p.cyl(.2, .92, .5, .17, .1, '#dde3ee', { seg: 12, rx: PI / 2 }); button(p, '#8fa3c4', [.62, .8]); },
      extraHead: p => { p.cyl(0, .86, 0, .635, .14, '#5b4a94', { seg: 16, r2: .6 }); p.cyl(0, .95, .56, .27, .09, '#eef2f8', { seg: 14, rx: PI / 2 }); p.cyl(0, .95, .62, .1, .06, '#8fa3c4', { seg: 10, rx: PI / 2 }); } },
      hand: p => { p.ring(0, -.12, 0, .2, .06, INK, { seg: 10 }); p.box(0, -1.05, 0, 1, .85, .5, '#ff5a5a'); heart(p, 0, -.6, .26, .34, '#fff'); } },
    rider: { en: 'delivery rider', vi: 'Người giao hàng đưa đồ tới nhà.', so: 'người giao hàng', f: '🛵', look: { top: '#39b3a6', sleeve: '#39b3a6', bottom: '#4a5a8c', shoes: '#ffffff', extraBody: p => { p.cyl(0, 1.2, 0, .45, .14, '#fff', { seg: 14, r2: .43, flat: 1 }); box(p); },
      extraHead: p => { p.ball(0, .8, -.15, .72, '#7a5bd6', { seg: 14, sy: .84 }); p.box(0, .98, .34, .86, .12, .26, GOLD, { rx: -.5 }); for (const s of [-1, 1]) p.box(s * .58, .16, .14, .07, .5, .1, INK, { rz: -s * .12 }); p.ball(0, 1.36, -.15, .12, GOLD, { seg: 7, sy: .5, sz: 3 }); } } },
    cook: { en: 'cook', vi: 'Đầu bếp nấu ăn.', so: 'đầu bếp', f: '🧑‍🍳', look: { top: '#ffffff', sleeve: '#ffffff', bottom: '#5b4a5e', shoes: '#3a3550', apron: '#ffc2d6', hat: 'chef', extraBody: p => { p.cyl(0, 1.38, 0, .43, .14, '#ff5a5a', { seg: 14, r2: .38 }); p.cone(0, 1.06, .46, .16, .34, '#ff5a5a', { seg: 4, rx: PI }); }, extraHead: p => { for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .36, 1.55, sin(i * 1.257) * .36, .34, '#fff', { seg: 6 }); } },
      hand: p => { p.cyl(0, -.3, 0, .06, 1.15, WOOD, { seg: 7 }); p.ball(0, 1, .06, .3, '#dde3ee', { seg: 10, sz: .65 }); p.ball(0, 1, .2, .2, '#8fa3c4', { seg: 8, sz: .5 }); } },
    farmer: { en: 'farmer', vi: 'Bác nông dân trồng rau.', so: 'bác nông dân', f: '🧑‍🌾', look: { top: '#c9674a', sleeve: '#c9674a', bottom: '#4f86d9', apron: '#4f86d9', shoes: '#3f6fc4', hat: 'straw', hatColor: '#e0703a', extraBody: p => { for (const s of [-1, 1]) p.box(s * .22, 1.15, .42, .12, .4, .07, '#4f86d9', { rx: -.3 }); },
      extraHead: p => p.cyl(0, .92, 0, 1.15, .06, '#f0cf7a', { seg: 18, r2: 1.02 }) },
      hand: p => { p.ring(0, -.2, 0, .42, .06, '#a86a35', { seg: 12 }); p.cyl(0, -.95, 0, .42, .62, '#d9a066', { seg: 12, r2: .56 }); for (const [x, z] of [[-.2, 0], [.18, .12], [.05, -.2]]) { p.cone(x, -.3, z, .2, .5, '#ff8c2f', { seg: 7, rx: PI }); p.ball(x, -.1, z, .12, '#3f9a3a', { seg: 5, sy: 2.4 }); }; } },
    teacher: { en: 'teacher', vi: 'Thầy cô giáo dạy học.', so: 'thầy cô giáo', f: '🧑‍🏫', look: { top: '#d95a8a', sleeve: '#d95a8a', bottom: '#4a5a8c', shoes: '#3a3550', glasses: true, extraBody: p => { p.cone(0, 1.12, .4, .22, .34, '#fff', { seg: 4, rx: PI }); p.at(.05, .82, .78, 0, q => { for (const s of [-1, 1]) { q.box(s * .27, 0, 0, .56, .72, .08, '#3f9be8', { rx: -.35, ry: s * .2 }); q.box(s * .26, .05, .05, .48, .62, .07, '#fffdf4', { rx: -.35, ry: s * .2, flat: 1 }); } }); } },
      hand: p => { p.cyl(0, -.3, 0, .05, 1.7, WOOD, { seg: 6 }); p.ball(0, 1.45, 0, .15, '#ff5a5a', { seg: 7 }); } },
    builder: { en: 'builder', vi: 'Thợ xây xây nhà.', so: 'thợ xây', f: '👷', look: { top: '#4f86d9', sleeve: '#4f86d9', bottom: '#4a5a8c', shoes: '#8a5a34', hat: 'hard', hatColor: GOLD, extraBody: p => { p.cyl(0, .72, 0, .54, .78, '#a4e03a', { seg: 16, r2: .42 }); p.box(0, .72, .42, .26, .8, .16, '#4f86d9', { rx: -.15 }); p.cyl(0, .88, 0, .53, .13, '#ffffff', { seg: 16, r2: .5, flat: 1 }); }, extraHead: p => p.soft(0, .88, .62, .8, .09, .5, '#f0bd1f', { b: .03 }) },
      hand: p => { p.cyl(0, -.45, 0, .08, 1.3, WOOD, { seg: 7 }); p.box(.08, .8, 0, .85, .36, .36, '#8fa3c4'); p.box(-.3, .77, 0, .16, .42, .42, '#6f82a3'); } },
  };
  const JOBS = Object.keys(J), HAIR = ['#2f2230', '#4a2c18', '#3b2a4a'], SKIN = ['#ffd9b3', '#f2bd8c', '#e0a070'];
  // chuyện cần giúp: nguyên văn trò cũ. at: khu có chuyện; no: người không giúp được việc này
  const Q = {
    fire: { say: ['Oh no! A little fire!', 'Nhà có lửa nhỏ.'], no: ['teacher', 'farmer', 'rider'], at: 'park', car: 'cuuhoa', rank: 1 },
    doctor: { say: ["Teddy's tummy hurts!", 'Teddy bị đau bụng.'], no: ['fire', 'rider', 'builder'], at: 'hospital', car: 'cuuthuong', rank: 0 },
    rider: { say: ['This gift is for Grandma!', 'Hộp quà này gửi cho bà.'], no: ['doctor', 'cook', 'fire'], at: 'home', car: 'buggy', rank: 3 },
    cook: { say: ['We want some soup!', 'Mọi người muốn ăn súp.'], no: ['fire', 'doctor', 'builder'], at: 'market', car: 'buggy', rank: 0 },
    farmer: { say: ['The carrots are ready!', 'Cà rốt lớn rồi, nhổ thôi.'], no: ['doctor', 'fire', 'teacher'], at: 'farm', car: 'buggy', rank: 5 },
    teacher: { say: ['Teddy wants to count!', 'Teddy muốn học đếm.'], no: ['fire', 'farmer', 'rider'], at: 'school', car: 'buggy', rank: 4 },
    builder: { say: ['The wall is broken!', 'Bức tường bị thủng rồi.'], no: ['doctor', 'cook', 'teacher'], at: 'build', car: 'buggy', rank: 2 },
  };
  const WHO = EN('Who can help?'), Iam = j => EN(`I'm the ${J[j].en}!`), thanks = j => EN(`Thank you, ${J[j].en}!`), NUM = ['One!', 'Two!', 'Three!'].map(EN), FOOD = EN('Find the food!'), BRICKS = EN('Find the bricks!'), ALL = EN('So many helpers! Thank you!');

  // ---------- điện thoại có chân, bong bóng hình trên đầu điện thoại
  const phoneB = p => {
    for (const s of [-1, 1]) { p.cyl(s * .42, 0, 0, .11, .5, '#fff', { seg: 7 }); p.soft(s * .42, 0, .14, .42, .24, .66, '#3f6fc4', { b: .1 }); }
    p.soft(0, .42, 0, 1.75, .95, 1.25, RED, { b: .22 }); p.soft(0, 1.2, -.12, 1.15, .42, .75, RED, { b: .14 }); for (const s of [-1, 1]) { p.box(s * .5, 1.5, -.12, .2, .3, .5, RED); p.ball(s * .34, 1.02, .6, .17, '#fff', { seg: 9 }); p.ball(s * .34, 1.02, .72, .1, INK, { seg: 7 }); p.ball(s * .68, .8, .58, .12, '#ffb3c0', { seg: 6, sz: .5 }); }
    p.raw(new p.T.TorusGeometry(.22, .05, 5, 9, PI), 0, .8, .64, 1, 1, 1, INK, { rz: PI, flat: 1 });
    p.part(0, 1.78, -.12, q => { q.soft(0, 0, 0, 2, .26, .4, '#c9241e', { b: .1 }); for (const s of [-1, 1]) q.soft(s * .86, -.24, 0, .52, .44, .56, '#c9241e', { b: .14 }); }, (g, t) => { const r = phoneB.ring ? 1 : 0; g.position.y = 1.78 + r * abs(sin(t * 26)) * .28; g.rotation.z = r * sin(t * 34) * .22; });
  };
  const face = (p, sad) => { const F = '#c98a52'; p.ball(0, 0, 0, .8, F, { seg: 14, sy: .94, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .6, .62, 0, .32, F, { seg: 9, sz: .5 }); p.ball(s * .3, .12, .44, .11, INK, { seg: 7 }); } p.ball(0, -.2, .4, .32, '#ffe6c4', { seg: 9, sy: .75, sz: .5 }); p.ball(0, -.08, .56, .1, INK, { seg: 6 }); p.raw(new p.T.TorusGeometry(.16, .035, 5, 8, PI), 0, sad ? -.4 : -.26, .56, 1, 1, 1, INK, { rz: sad ? 0 : PI, flat: 1 }); };
  const zig = (p, x, y, s, k) => { for (let i = 0; i < 3; i++) p.box(x + (i % 2 ? .1 : -.1) * s * k, y + i * .26 * s, 0, .13 * s, .36 * s, .12, '#ff3d3d', { rz: (i % 2 ? -.6 : .6) * k, flat: 1 }); };
  const MINI = {
    fire: p => { p.box(-.45, -.95, 0, 1.3, 1, .3, '#ffc78a'); p.roof(-.45, .05, 0, 1.7, .75, .4, '#ff7a5c'); p.box(-.45, -.95, .1, .34, .62, .3, '#8a5a34'); for (const s of [-1, 1]) p.box(-.45 + s * .42, -.5, .1, .24, .26, .3, '#8fd9ff'); p.at(.75, -.95, .2, 0, flame, 1); }, doctor: p => { p.at(-.1, .55, 0, 0, q => face(q, 1), .72); p.ball(-.1, -.55, 0, .74, '#c98a52', { seg: 12, sz: .5 }); p.ball(-.1, -.55, .2, .5, '#ffe6c4', { seg: 10, sz: .5 }); for (const s of [-1, 1]) zig(p, -.1 + s * 1.05, -.9, 1, s); },
    rider: p => p.at(0, -.95, 0, .25, gift, 1.25), cook: p => { p.cyl(0, -.9, 0, .95, 1, '#8fa3c4', { seg: 16 }); p.cyl(0, .08, 0, 1, .12, '#5b6a8c', { seg: 16 }); p.cyl(0, .16, 0, .85, .06, '#ff9a3f', { seg: 16, flat: 1 }); for (const s of [-1, 0, 1]) p.ball(s * .45, .75 + (s ? 0 : .15), 0, .17, '#dfe6f0', { seg: 6, sy: 2 }); },
    farmer: p => { p.box(0, -1.1, 0, 2.6, .55, .5, '#8a5830'); for (const s of [-1, 0, 1]) { p.ball(s * .8, -.5, .1, .27, '#ff8c2f', { seg: 8 }); p.at(s * .8, -.4, .1, 0, q => leaf(q, 0, 1.15)); } }, teacher: p => { p.at(-.5, -.35, .1, 0, face, .85); p.sign(.55, .2, .35, '1 2 3', { w: 1.6, h: .8, bg: '#2f7d5a', fg: '#ffffff', frame: WOOD }); },
    builder: p => { for (let r = 0; r < 4; r++) for (let i = -2; i < 3; i++) { const x = i * .56 + (r % 2 ? .28 : 0); if (abs(x) > 1.2 || (r === 1 && i === 0) || (r === 2 && i === 0)) continue; p.box(x, -.95 + r * .44, 0, .52, .4, .3, r % 2 ? '#e8734a' : '#d9613a', { flat: 1 }); } },
  };
  const bubble = k => p => { p.cyl(0, 0, -.35, 2.15, .12, INK, { seg: 28, rx: PI / 2, flat: 1 }); p.cyl(0, 0, -.22, 1.98, .12, '#fffaf0', { seg: 28, rx: PI / 2, flat: 1 }); p.ball(-.2, -2.35, -.2, .3, '#fffaf0', { seg: 8, flat: 1 }); p.ball(-.1, -2.85, -.2, .18, '#fffaf0', { seg: 7, flat: 1 }); p.at(0, 0, .05, 0, MINI[k]); };
  const cap = p => { p.cyl(0, 0, 0, .95, .1, '#c92a24', { seg: 18 }); p.ball(0, .05, 0, .72, RED, { seg: 14, sy: .95 }); p.ball(0, .3, 0, .12, GOLD, { seg: 9, ry2: .5, sz: 5.6 }); p.at(0, .05, .68, 0, star, .55); };

  C.mission({ id: 'c_be_jobs', kid: 'bean', thay: 'be_jobs', area: 'en', skill: 'en.be_nghe', title: 'Điện thoại có chân', icon: '☎️', giver: 'nfire', levels: 3, total: [4, 3, 4],
    story: (h, s, lv) => [...(lv === 2 ? [] : [`Reng reng! ${h} nghe điện thoại giúp chú nhé!`]), 'Có việc cần giúp rồi! Con gọi đúng người tới giúp nhé.'], end: 'Bean biết gọi ai giúp rồi, giỏi quá!',
    steps: async (m, lv) => {
      const P = C.player, W = C.W, TH = window.THREE, B = k => C.blocks[Q[k].at], pal = a => { C.pal.spot = a; }, dom = C.who('nfire'), gran = C.who('nhome'), auto = () => C.auto && C.auto !== 'walk';
      const list = (lv === 1 ? G.shuffle(['fire', 'doctor', 'rider', 'cook']).slice(0, 3) : lv === 2 ? [pick(['doctor', 'rider']), 'teacher', 'farmer'] : ['builder', ...G.shuffle(['fire', 'doctor', 'rider', 'farmer']).slice(0, 2)]).map(k => [Q[k].rank + Math.random() * .5, k]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
      if (list[0] === 'fire') list.push(...list.splice(0, 1));                                 // chú Đốm cũng mặc đồ cứu hoả: chuyện lửa không hỏi ở sân của chú
      m.plan(3 + (list.includes('cook') || list.includes('builder') ? 1 : 0));
      const goTo = async (x, z, yaw) => { if (auto()) C.tp(x, z); else await m.walk(x, z); if (yaw != null) P.yaw = yaw; }, free = () => { while (P.frozen) C.freeze(false); };
      const live = new Set(), tick = (now, dt) => { for (const f of live) f(now, dt); }; W.ticks.add(tick);
      m.clean(() => { W.ticks.delete(tick); phoneB.ring = 0; pal(null); for (const n of [dom, gran]) { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; n.hidden = false; n.to = null; } });
      const props = [], prop = (b, x, y, z, o) => { const r = m.prop(b, x, y, z, o); props.push(r); return r; };                 // đồ của một cảnh: xong việc thì thu nhỏ, biến mất
      const sweep = async () => { const l = props.splice(0); await m.tween(350, u => l.forEach(r => r.g.scale.setScalar(Math.max(.001, 1 - u)))); l.forEach(r => r.remove()); live.clear(); };
      const fly = async (b, a, c, ms = 700, arc = 3, o = {}) => { const r = m.prop(b, a.x, a.y, a.z, { shadow: false, ...o }); await r.move(c.x, c.y, c.z, ms, arc); return r; };

      // ---------- nhân vật tạm
      let id = 0; const kill = n => { W.npcs = W.npcs.filter(x => x !== n); C.scene.remove(n.g); C.unshadow(n.g); };
      const add = (def, x, z, xa) => { const n = thin(() => C.addNpc({ id: 'jb' + id++, name: '', block: 'fire', at: [0, 0], ...def }), xa); n.x = x; n.z = z; n.home = null; m.clean(() => kill(n)); return n; };
      let sex = +(Math.random() < .5); const person = (j, f, x, z, xa) => {
        const o = J[j], i = JOBS.indexOf(j), cung = ['fire', 'rider', 'builder'].includes(j), hr = HAIR[(i + f) % 3], n = add({ look: { kind: f && !cung ? 'woman' : 'man', color: SKIN[(i + f) % 3], hair: HAIR[(i + f) % 3], s: 1.28, ...o.look, ...(j === 'rider' ? { color: '#ffdcb8' } : {}), ...(f && cung ? { extraHead: p => { o.look.extraHead(p); for (const s of [-1, 1]) { p.ball(s * .62, .2, .02, .2, hr, { seg: 8, sy: 1.9, rz: s * .25 }); p.ball(s * .57, .5, .06, .1, '#ff7ab0', { seg: 6 }); } } } : {}) }, face2: o.f }, x, z, xa); n.j = j;
        if (o.hand) { const p = new C.Paint(); thin(() => o.hand(p), xa); const g = p.mesh(); g.position.set(-.06, -.72, .1); n.v.J.armR.add(g); n.hand = g; } return n;
      };
      const run = (n, x, z, v = 8) => { n.lead = false; n.to = { x, z, v }; }, off = n => { n.to = { x: n.x + (n.x < P.x ? -15 : 15), z: n.z - 2, v: 9, res: () => kill(n) }; };
      const ted = add({ look: { kind: 'bear', color: '#c98a52', belly: '#ffe6c4', s: 1.35 }, face2: '🧸' }, 0, -300); ted.fat = 1;
      const tedTick = () => { ted.v.g.rotation.y = ted.nam ? -ted.yaw : 0;          // nam: quay mặt về máy quay khi đứng khoe hộp quà
        if (ted.fat !== 1 && ted.g.visible) { const s = ted.v.J.body.scale; s.x *= ted.fat; s.z *= ted.fat; } };
      const say = (t, n) => m.say(t, n.id);

      // ---------- điện thoại: đứng ở đâu cũng nhún theo hồi chuông; đi đường thì nhảy tót lên đầu con
      const ph = m.prop(phoneB, 0, 0, 0, { sr: 1.1 }); ph.g.visible = false; let bub = null, rung = 0;
      const phTick = now => { if (!ph.g.visible) return; if (phoneB.ring) { if (!ph.busy) { ph.g.position.y = .14 + abs(sin(now * 9)) * .5; ph.g.rotation.y = sin(now * 5) * .35; } if (now > rung) { rung = now + 1.5; for (let i = 0; i < 6; i++) note(i % 2 ? 1050 : 880, .09, 'square', .05); note(990, .5, 'triangle', .16); } } else if (!ph.busy) { ph.g.position.y = .14; ph.g.rotation.y = 0; } if (bub) bub.g.rotation.y = sin(now * 1.4) * .12; };
      const always = (now, dt) => { tedTick(); phTick(now, dt); }; W.ticks.add(always); m.clean(() => W.ticks.delete(always));
      const jumpTo = async (x, z, ms = 500) => { ph.busy = true; await ph.move(x, 0, z, ms, 2.2); ph.busy = false; G.sfx('pop'); };
      const ring = async at => {                                                                    // chuông reng ở một góc sân, con chạy tới nghe
        m.carry(null); ph.g.visible = true; ph.x = P.x; ph.z = P.z; ph.y0 = 2.6; phoneB.ring = 1; const s = P.x > at.x ? -1 : 1; C.freeze(true); await jumpTo(at.x + s * 5.5, at.z - 1.6); free(); await m.go({ x: ph.x, z: ph.z }, { icon: '☎️', r: 2.9 }); C.freeze(true); phoneB.ring = 0;
      };
      const hop = () => { ph.g.visible = false; if (bub) { bub.remove(); bub = null; } m.carry({ build: p => p.at(0, -.25, 0, 0, phoneB, .8) }); G.sfx('pop'); };

      // ---------- bé phụ một tay: tới từng chỗ sáng, chỗ nào trước cũng được. spots: [{ x, z, build, color, fn }]
      const help = async (spots, shot) => {
        const S = spots.map((o, i) => m.station(o, o.x, o.z, i)); for (;;) {
          const l = S.filter(s => !s.off); if (!l.length) break; m.shot(shot); C.trailTo(l.slice().sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0]); l.forEach(s => s.cls('glow', true)); free();
          const s = await m.step(() => S, { bot: x => x[0], nag: () => m.say(C.T0.follow).catch(() => {}) }); C.freeze(true); C.trailTo(null); s.off = true; l.forEach(x => x.cls('glow', false)); G.sfx('star'); await s.o.fn(s, l.length === 1); s.kill();
        }
      };

      // hàng rào thật quanh đám lửa: đi bộ hay lái xe, từ phía nào tới cũng không vào được
      let rao = null; const moRao = () => { if (!rao) return; const s = rao; rao = null; s.off = true; W.solids = W.solids.filter(x => x !== s); for (const l of W.hash.values()) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } C.unbake(); }; m.clean(moRao);
      const chan = (x0, x1, z0, z1) => { moRao(); rao = { x0, x1, z0, z1, h: 1 }; C.addSolid(rao); C.unbake(); };

      // ---------- bảy cảnh. set(b): dựng chuyện cần giúp, trả { cut: góc quay lúc nghe điện thoại, solve(n): người ấy tới cùng con làm }
      const SET = {
        fire(b) {
          const X = b.x, Z = b.z + 3.6, at = (x, y, z) => ({ x: X + x, y, z: Z + z });
          prop(p => { p.box(0, 0, 0, 8, .3, 4, '#cfc6b8'); p.box(0, .2, 0, 7.4, 3.6, 3.4, '#ffdca8'); p.roof(0, 3.8, 0, 4.8, 2.3, 8.4, '#ff7a5c', { ry: PI / 2 }); p.door(0, .2, 1.72, 1.5, 2.4, '#8a5a34'); for (const s of [-1, 1]) p.window(s * 2.4, 1.6, 1.74, 1.4, 1.3); p.box(2.4, 4.6, -.6, .8, 1.9, .8, '#c9603f'); }, X, 0, Z, { shadow: false });
          prop(p => { for (let i = 0; i < 12; i++) p.box(-8.25 + i * 1.5, .75, 0, 1.5, .26, .08, i % 2 ? '#fff' : RED, { flat: 1 }); for (let i = 0; i < 5; i++) { p.cone(-9 + i * 4.5, 0, 0, .45, 1.2, '#ff8a2f', { seg: 10 }); p.cyl(-9 + i * 4.5, .45, 0, .3, .2, '#fff', { seg: 10, r2: .24, flat: 1 }); } }, X, 0, Z + 5.6, { shadow: false });
          chan(X - 8, X + 8, Z - 2.2, Z + 5.6);
          const F = [at(-2.6, .3, 2.2), at(3.5, .3, 2.2), at(-1.6, 5.1, 1.1)].map((a, i) => { const r = prop(p => { p.at(0, 0, 0, 0, flame, 1.15); for (let j = 0; j < 3; j++) p.part(0, 1.6, 0, q => q.ball(0, 0, 0, .42, '#b9bdcb', { seg: 7, flat: 1 }), (g, t) => { const u = (t * .45 + j / 3 + i * .2) % 1; g.position.set(sin(u * 5 + i) * .3, 1.6 + u * 2.6, 0); g.scale.setScalar(.35 + u * .9); }); }, a.x, a.y, a.z, { shadow: false }); r.pos = a; return r; });
          live.add(now => F.forEach((r, i) => { if (!r.out) r.g.scale.set(1 + sin(now * 9 + i) * .06, 1 + sin(now * 12 + i * 2) * .14, 1); })); ted.x = X + 8.6; ted.z = Z + 6.9; ted.anim = 'wave';          // Teddy đứng ngoài dây chắn
          return { cut: { x: X + 2.5, z: Z + 1, y: 2.4, dist: 17, pitch: .34 }, solve: async n => {
            const shot = { x: X, z: b.z + 8, y: 2.2, yaw: 0, dist: 21, pitch: .5 }; m.shot(shot); pal({ x: X + 8, z: b.z + 13.4 }); run(n, X + 1.55, Z + 6.1); await goTo(X, b.z + 13, PI); live.add(() => { if (!n.to) n.yaw = PI; n.v.J.armR.rotation.x = -1.9; });
            const pump = p => p.at(0, 0, -2.1, 0, q => { q.cyl(0, 0, 0, .62, 1.2, '#3fa9f5', { seg: 14 }); q.cyl(0, 1.2, 0, .68, .16, '#fff', { seg: 14 }); q.part(0, 1.3, 0, r => { r.cyl(0, 0, 0, .09, .8, '#8fa3c4', { seg: 7 }); r.cyl(-.62, .8, 0, .13, 1.24, RED, { seg: 8, rz: -PI / 2 }); }, (g, t) => { g.position.y = 1.28 + abs(sin(t * 2.4)) * .22; }); });
            await help([-5.4, 0, 5.4].map((x, i) => ({ x: X + x, z: b.z + 12.6, color: '#8fd3ff', build: pump, fn: async () => {
              const f = F[[0, 2, 1][i]], a = f.pos, h = { x: X + 1.15, y: 2, z: Z + 5.2 }; P.yaw = PI; C.jump(); hiss(1.1, 1500, .25);
              const jet = m.prop(p => { for (let k = 0; k < 12; k++) p.part(0, 0, 0, q => q.ball(0, 0, 0, .3, k % 3 ? '#4fb7f5' : '#bfe9ff', { seg: 7, flat: 1 }), (g, t) => { const u = (t * 1.5 + k / 12) % 1; g.position.set(h.x + (a.x - h.x) * u, h.y + (a.y + .6 - h.y) * u + sin(u * PI) * 2, h.z + (a.z - h.z) * u); }); }, 0, 0, 0, { shadow: false });
              await m.nap(550); f.out = true; const s0 = f.g.scale.y; await m.tween(900, u => f.g.scale.set(1 - u + .001, s0 * (1 - u) + .001, 1 - u + .001)); jet.remove(); f.g.visible = false; G.sfx('pop');
            } })), shot);
            moRao(); const bow = prop(p => ['#ff5d5d', '#ff9f43', '#ffd23f', '#5cc54a', '#3fa9f5', '#8a5bd6'].forEach((c, i) => p.raw(new p.T.TorusGeometry(8.6 - i * .5, .27, 4, 20, PI), 0, 0, 0, 1, 1, 1, c, { flat: 1 })), X, 0, Z - 3.4, { shadow: false }); m.shot({ x: X, z: Z + 3, y: 3.6, yaw: 0, dist: 22, pitch: .32 }); G.sfx('win'); ted.anim = 'cheer'; await m.tween(900, u => bow.g.scale.setScalar(.01 + u * .99));
          } };
        },
        doctor(b) {
          const X = b.x, Z = b.z + 3.4; prop(p => { p.soft(0, 0, 0, 5, .95, 2.4, '#7f9cff', { b: .25 }); p.soft(0, .5, -1, 5, 2.3, .7, '#6b86ec', { b: .25 }); for (const s of [-1, 1]) p.soft(s * 2.4, .3, 0, .7, 1.4, 2.4, '#6b86ec', { b: .25 }); }, X, 0, Z, { shadow: false });
          ted.x = X; ted.z = Z + .3; ted.y = .85; const sit = v => { v.J.legL.rotation.x = v.J.legR.rotation.x = -1.35; v.J.armL.rotation.set(-1, 0, -.35); v.J.armR.rotation.set(-1, 0, .35); v.J.head.rotation.x = .2; }; ted.anim = (v, t) => { sit(v); v.g.rotation.z = sin(t * 5) * .06; };
          const ow = prop(p => { for (const s of [-1, 1]) for (const k of [0, 1]) p.part(s * (1.5 + k * .5), 2 + k * .5, .5, q => zig(q, 0, 0, 1.1, s), (g, t) => g.scale.setScalar(.8 + .35 * abs(sin(t * 4 + k)))); }, X, 0, Z + .6, { shadow: false });
          return { cut: { x: X, z: Z + 1, y: 2.2, dist: 11.5, pitch: .3 }, solve: async n => {
            const shot = { x: X, z: b.z + 6.8, y: 2, yaw: 0, dist: 17.5, pitch: .48 }; m.shot(shot); pal({ x: X + 6.4, z: b.z + 12.4 }); run(n, X + 3.5, Z + 1.7); await goTo(X, b.z + 13, PI); const tum = { x: X, y: 1.9, z: Z + 1.25 }; let k = 0;
            const it = (x, build, fn) => ({ x: X + x, z: b.z + 10, build: p => p.part(0, .3, 0, q => q.at(0, 0, 0, 0, build, 1.15), (g, t) => { g.position.y = .35 + abs(sin(t * 2.4)) * .2; g.rotation.y = sin(t * 1.5) * .3; }), fn: async s => { s.pad.g.visible = false; const r = await fly(build, { x: s.x, y: .6, z: s.z }, { x: tum.x, y: tum.y - .4, z: tum.z }, 800, 2.6); r.g.scale.setScalar(.8); props.push(r); await fn(r); if (++k === 1) ow.g.scale.setScalar(.6); else ow.g.visible = false; } });
            await help([it(-4.6, steth, async () => { for (let i = 0; i < 4; i++) { note(i % 2 ? 62 : 78, .16, 'sine', .5); await m.tween(260, u => { ted.fat = 1 + sin(u * PI) * .3; }); } ted.fat = 1; }), it(4.6, warm, async r => { const h = [0, 1, 2].map(i => m.prop(p => heart(p, 0, 0, 0, .8, '#ff5c80'), X + (i - 1) * 1.5, 3, Z + 1, { shadow: false })); note(520, .5, 'sine', .2, 780); await Promise.all(h.map((x, i) => x.move(X + (i - 1) * 2.4, 5.4, Z + 1, 1000 + i * 200))); h.forEach(x => x.remove()); void r; })], shot);
            // ợ một cái: bong bóng to phình ra rồi nổ, bụng nhẹ tênh
            m.shot({ x: X, z: Z + 1.6, y: 2.6, yaw: 0, dist: 13, pitch: .3 }); const o = m.prop(p => p.ball(0, 0, 0, 1, '#b9f0a0', { seg: 16, flat: 1 }), X, 3.5, Z + 1.4, { shadow: false }); note(150, .8, 'sawtooth', .16, 70); await m.tween(1100, u => { o.g.scale.setScalar(.05 + u * 1.3); o.g.position.y = 3.64 + u * 1.5; ted.fat = 1.35 - u * .35; }); o.remove(); ted.fat = 1; G.sfx('pop');
            props.filter(r => r.x === tum.x && r.z === tum.z).forEach(r => { r.g.visible = false; }); await m.tween(450, u => { ted.y = .85 + sin(u * PI) * 1.4 - .85 * u; ted.z = Z + .3 + 2.6 * u; }); ted.y = 0; ted.anim = 'cheer';
          } };
        },
        rider(b, here) {
          const g0 = { x: here.x - 8.2, z: here.z + 2.6 }, box = m.prop(gift, g0.x, 0, g0.z, { s: 1.25 }); ted.x = g0.x - 2.5; ted.z = g0.z; ted.nam = 1; ted.anim = 'wave';
          return { box, cut: { x: g0.x - 1, z: g0.z, y: 1.6, dist: 10, pitch: .3 }, cut2: () => ({ x: gran.x + .6, z: gran.z, y: 1.8, dist: 9, pitch: .26 }), g0, load: async n => {          // chất quà lên xe
            C.freeze(true); await fly(gift, { x: g0.x, y: 0, z: g0.z }, { x: n.x, y: 2.8, z: n.z }, 600, 1.5, { s: 1.25 }).then(r => r.remove());
          }, solve: async n => {
            const X = b.x, Z = b.z, shot = { x: X, z: Z + 6, y: 2.2, yaw: 0, dist: 19, pitch: .44 }; gran.hidden = true; gran.x = X; gran.z = Z - .6; m.shot(shot); pal({ x: X + 5, z: Z + 10.5 }); run(n, X - 4.4, Z + 6); await goTo(X, Z + 13.5, PI);
            const bx = await fly(gift, { x: X - 4.4, y: 2.6, z: Z + 6 }, { x: X - 2, y: 0, z: Z + 7 }, 600, 1.4, { s: 1.25, shadow: true }), bell = p => p.at(0, 0, -2, 0, q => { q.cyl(0, 0, 0, .14, 2.3, '#fff', { seg: 8 }); q.box(0, 2.2, 0, 1.5, .18, .3, '#fff'); q.part(0, 2.2, .1, r => { r.cyl(0, -.95, 0, .55, .75, GOLD, { seg: 14, r2: .3 }); r.cyl(0, -1.02, 0, .66, .16, '#ffe07a', { seg: 14 }); r.ball(0, -1.1, 0, .15, '#8a5a34', { seg: 6 }); }, (g, t) => { g.rotation.z = sin(t * 3) * .18; }); });
            await help([{ x: X + 2.4, z: Z + 7.6, build: bell, fn: async () => {
              for (const f of [784, 622]) { note(f, .7, 'sine', .3); await m.nap(420); } gran.hidden = false; await new Promise(r => { gran.to = { x: X + .4, z: Z + 4.4, v: 4, res: r }; }).then(() => m.nap(1)); gran.anim = 'wave'; await m.nap(500); m.shot({ x: X - .8, z: Z + 5.6, y: 2.8, yaw: 0, dist: 14, pitch: .3 });
              await m.tween(700, u => { bx.g.rotation.z = sin(u * PI * 8) * .12; }); G.sfx('star');          // hộp quà bật ra bông hoa mặt trời to đùng
              const fl = m.prop(p => { p.cyl(0, 0, 0, .16, 3.8, '#4fae4a', { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .6, 1.6, 0, .55, '#5cc04a', { seg: 8, sy: .4, sz: .5, rz: s * .5 }); for (let i = 0; i < 12; i++) p.ball(sin(i * PI / 6) * 1.2, 4.3 + cos(i * PI / 6) * 1.2, 0, .46, i % 2 ? '#ffd23f' : '#ffb52e', { seg: 7, sz: .4 }); p.ball(0, 4.3, .06, 1, '#9a6238', { seg: 14, sz: .4 }); for (const s of [-1, 1]) p.ball(s * .32, 4.45, .46, .12, INK, { seg: 7 }); p.raw(new p.T.TorusGeometry(.3, .06, 5, 9, PI), 0, 4.2, .46, 1, 1, 1, INK, { rz: PI, flat: 1 }); }, bx.x, .7, bx.z, { shadow: false });
              await m.tween(900, u => { fl.g.scale.set(.2 + .8 * u, .02 + u * (1 + .25 * sin(u * PI)), .2 + .8 * u); }); live.add(now => { fl.g.rotation.z = sin(now * 2) * .08; }); props.push(fl, bx); G.sfx('win'); gran.anim = 'cheer'; n.anim = 'cheer'; await m.nap(900);
            } }], shot); ted.nam = 0; ted.x = X + 5; ted.z = Z + 5; ted.anim = 'cheer';
          } };
        },
        cook(b) {
          const X = b.x, Z = b.z + 3.4, SO = '#ff9a3f'; prop(p => { for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * 1.6, .28, sin(i * .9) * 1.3, .5, i % 2 ? '#a6adbd' : '#8d95a8', { seg: 7, sy: .7 }); p.cyl(0, .4, 0, 1.75, 2, '#8fa3c4', { seg: 20, r2: 1.95 }); p.cyl(0, 2.32, 0, 2.08, .2, '#5b6a8c', { seg: 20 }); p.cyl(0, 2.42, 0, 1.8, .12, '#dff2ff', { seg: 20, flat: 1 }); for (const s of [-1, 1]) p.ring(s * 2.05, 1.7, 0, .34, .11, '#5b6a8c', { seg: 10 }); }, X, 0, Z, { shadow: false });
          const soup = prop(p => { p.cyl(0, 0, 0, 1.8, .14, SO, { seg: 20, flat: 1 }); for (const [x, z, c] of [[-.8, .5, '#ff5a4d'], [.6, .8, '#ffd23f'], [.2, -.4, '#4fae4a'], [1.1, 0, '#ff5a4d']]) p.ball(x, .16, z, .2, c, { seg: 7, sy: .5 }); for (let j = 0; j < 4; j++) p.part(0, .4, 0, q => q.ball(0, 0, 0, .34, '#ffffff', { seg: 7, flat: 1 }), (g, t) => { const u = (t * .5 + j / 4) % 1; g.position.set(sin(j * 2 + u * 3) * .9, .4 + u * 2.4, 0); g.scale.setScalar(Math.max(.01, sin(u * PI) * .9)); }); }, X, 2.42, Z, { shadow: false }); soup.g.visible = false;
          ted.x = X - 6; ted.z = Z + .8; const rab = add({ look: { kind: 'rabbit', top: '#7fc4ff', s: 1.25 }, face2: '🐰' }, X + 6, Z + .8), hold = (v, t) => { v.J.armL.rotation.set(-1.15, 0, -.25); v.J.armR.rotation.set(-1.15, 0, .25); v.g.rotation.z = sin(t * 3) * .05; }; ted.anim = rab.anim = hold; props.push({ g: new TH.Group(), remove: () => kill(rab) });
          const bowls = [ted, rab].map(n => { const g = new TH.Group(), a = new C.Paint(), c = new C.Paint(); a.cyl(0, 0, 0, .36, .42, '#fffaf0', { seg: 14, r2: .62 }); a.cyl(0, .2, 0, .5, .1, '#ff7ab0', { seg: 14, r2: .54, flat: 1 }); c.cyl(0, .4, 0, .54, .05, SO, { seg: 14, flat: 1 }); const f = c.mesh(); f.visible = false; g.add(a.mesh(), f); g.position.set(0, .82, .92); n.v.g.add(g); m.clean(() => n.v.g.remove(g)); return { g, f, n }; });
          return { cut: { x: X, z: Z + 1, y: 2.2, dist: 16, pitch: .32 }, solve: async n => {
            run(n, X - 2.9, Z + 1.2); pal({ x: X + 8.4, z: b.z + 13.6 }); const o = pick(Object.keys(ODD)); let k = 0; C.freeze(true);
            await m.collect({ key: 'soup', label: 'Find the food', at: { x: X, z: b.z + 8 }, spots: [[-7.6, 9.2], [-3, 10.4], [3, 10.4], [7.6, 9.2]].map(([x, z]) => ({ x: X + x, z: b.z + z })), shot: { x: X, z: b.z + 7.6, y: 1.9, yaw: 0, dist: 20.5, pitch: .5 }, ask: FOOD, items: [carrot, tomato, corn].map(v => ({ ok: true, build: v })).concat({ ok: false, k: o, build: ODD[o].b }), explain: x => m.say(ODD[x.k].t),
              found: async x => { const r = await fly(x.build, { x: P.x, y: 2.6, z: P.z }, { x: X, y: 2.2, z: Z }, 750, 3); r.remove(); hiss(.25, 700, .3); G.sfx('pop'); const d = m.prop(p => { for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * 1.2, 0, sin(i * .9) * 1.2, .24, k ? SO : '#dff2ff', { seg: 6, flat: 1 }); }, X, 2.5, Z, { shadow: false }); await m.tween(420, u => { d.g.position.y = 2.6 + sin(u * PI) * 1.6; d.g.scale.setScalar(.6 + u * .8); }); d.remove(); if (++k === 3) soup.g.visible = true; },
              after: async () => {
                m.shot({ x: X, z: Z + 1.4, y: 2.4, yaw: 0, dist: 16, pitch: .34 }); live.add(now => { if (!n.eat) { n.v.J.armR.rotation.set(-1.7 + sin(now * 5) * .25, 0, .5 + cos(now * 5) * .25); n.yaw = PI / 2; } }); await m.nap(1100);
                await Promise.all(bowls.map(async (w, i) => { await m.nap(i * 250); const d = await fly(p => p.ball(0, 0, 0, .42, SO, { seg: 9, flat: 1 }), { x: X, y: 2.8, z: Z }, { x: w.n.x, y: 1.4, z: w.n.z + 1.1 }, 600, 2); d.remove(); w.f.visible = true; G.sfx('pop'); }));
                await m.nap(300); note(300, .7, 'sawtooth', .07, 620); await m.tween(700, u => bowls.forEach(w => { w.g.position.y = .82 + u * .75; w.g.rotation.x = -u * .9; })); bowls.forEach(w => { w.f.visible = false; });             // húp một hơi, bụng Teddy tròn vo
                n.eat = true; await m.tween(500, u => { ted.fat = 1 + u * .75; bowls.forEach(w => { w.g.scale.setScalar(1 - u + .001); }); }); G.sfx('star'); ted.anim = rab.anim = n.anim = 'cheer';
              } });
          } };
        },
        farmer(b) {
          const X = b.x, Z = b.z + 4.6, xs = [-4.6, 0, 4.6]; prop(p => { p.soft(0, 0, 0, 13.6, .5, 3.4, '#a8703f', { b: .2 }); for (const x of xs) p.ball(x, .4, 0, 1.05, '#8a5830', { seg: 12, sy: .4 }); for (let i = 0; i < 8; i++) p.ball(-6 + i * 1.7, .5, i % 2 ? 1.1 : -1.1, .2, '#8a5830', { seg: 6 }); }, X, 0, Z, { shadow: false });
          const tops = xs.map(x => { const r = prop(p => { p.ball(0, 0, 0, .42, '#ff8c2f', { seg: 10, sy: .5 }); leaf(p, .1, 1.5); }, X + x, .75, Z, { shadow: false }); live.add(now => { if (r.g.visible && !r.up) r.g.rotation.z = sin(now * 2.4 + x) * .08; }); return r; });
          prop(p => { p.cyl(0, 0, 0, .9, 1, '#d9a066', { seg: 14, r2: 1.15 }); p.cyl(0, .7, 0, 1.12, .16, '#a86a35', { seg: 14 }); }, X + 9, 0, Z + .6, { sr: 1.2 }); ted.x = X - 8.8; ted.z = Z + .6; ted.anim = 'wave';
          return { cut: { x: X, z: Z + 1, y: 1.8, dist: 15.5, pitch: .4 }, solve: async n => {
            const shot = { x: X, z: b.z + 7, y: 2, yaw: 0, dist: 19.5, pitch: .5 }; m.shot(shot); pal({ x: X + 6.8, z: b.z + 12.6 }); run(n, X - 7, Z + 2.8); await goTo(X, b.z + 13, PI); let k = 0;
            await help(xs.map((x, i) => ({ x: X + x, z: Z + 4.3, color: '#ffb98a', fn: async (s, last) => {
              run(n, X + x - 1.9, Z + 2.7); await m.nap(500); P.yaw = PI; P.anim = 'cheer'; tops[i].up = true; await m.tween(600, u => { tops[i].g.rotation.z = sin(u * PI * 8) * .2; tops[i].g.position.y = .89 + u * .25; }); tops[i].g.visible = false;
              if (!last) { hiss(.2, 500, .3); const r = await fly(carrot, { x: X + x, y: 0, z: Z }, { x: X + 9 + (k ? .4 : -.35), y: .5, z: Z + .6 }, 900, 4.5); props.push(r); k++; G.sfx('star'); P.anim = 'idle'; return; }
              // củ cuối to khổng lồ: cả nhà cùng kéo
              P.anim = 'idle'; run(ted, X + x + 2.4, Z + 2.6, 9); run(n, X + x - 2.4, Z + 2.6, 9); pal({ x: X + x + (x > 3 ? -3 : 3.4), z: Z + 4.6 }); m.shot({ x: X + x * .7, z: Z + 3, y: 3.4, yaw: 0, dist: 19, pitch: .34 }); const G0 = m.prop(p => p.at(0, 0, 0, 0, carrot, 4), X + x, -6.4, Z, { shadow: false }); props.push(G0);
              for (let j = 0; j < 3; j++) { note(150 + j * 60, .5, 'sawtooth', .08, 230 + j * 80); C.pal.anim = P.anim = 'cheer'; ted.anim = n.anim = 'cheer'; await m.tween(750, u => { G0.g.position.y = -6.26 + (j + u) * 1.05; G0.g.rotation.z = sin(u * PI * 6) * .07; }); }
              G0.y0 = G0.g.position.y; hiss(.4, 400, .4); G.sfx('win'); await G0.move(X + x, .55, Z, 1000, 6.5); note(120, .5, 'sine', .5, 50); await m.tween(500, u => G0.g.scale.set(1 + sin(u * PI * 2) * .12, 1 - sin(u * PI * 2) * .14, 1)); P.anim = 'idle'; C.pal.anim = null;
            } })), shot);
          } };
        },
        teacher(b) {
          const X = b.x, Z = b.z + 3; prop(p => { p.box(0, .9, 0, 7.4, 3.7, .2, WOOD); p.box(0, 1.15, .08, 6.8, 3.2, .12, '#2f7d5a', { flat: 1 }); p.sign(0, 1.75, .24, '1 2 3', { w: 5.4, h: 2, bg: 'none', fg: '#ffffff', board: false }); for (const s of [-1, 1]) p.box(s * 3, 0, -.1, .25, 1, .25, WOOD); }, X, 0, Z - 1.4, { shadow: false });
          ted.x = X; ted.z = Z + 1.8; ted.anim = 'wave';
          return { cut: { x: X, z: Z + 1, y: 2.4, dist: 14, pitch: .3 }, solve: async n => {
            const shot = { x: X, z: b.z + 7, y: 2.9, yaw: 0, dist: 19, pitch: .44 }; m.shot(shot); pal({ x: X + 8.6, z: b.z + 12.6 }); run(n, X + 4, Z + 1.6); await goTo(X, b.z + 13.4, PI); let k = 0; const top = [], base = 3.45; ted.anim = 'idle';
            live.add(now => top.forEach((r, i) => { const y = abs(sin((now - r.t) * 6)) * (now - r.t < 1 ? .3 : 0); r.g.position.set(ted.x + sin(now * 2) * .08 * (i + 1), base + .14 + i * 1.35 + y * (i + 1), ted.z); r.g.rotation.z = -sin(now * 2) * .06 * (i + 1); }));
            await help([-5.6, 0, 5.6].map((x, i) => ({ x: X + x, z: b.z + (i === 1 ? 10.6 : 9.6), color: '#cdb4ff', build: p => p.part(0, .4, 0, q => q.at(0, 0, 0, 0, star, 1), (g, t) => { g.rotation.y = sin(t * 1.8 + i) * .6; g.position.y = .4 + abs(sin(t * 2.2 + i)) * .3; }), fn: async s => {
              s.pad.g.visible = false; const r = await fly(star, { x: s.x, y: .6, z: s.z }, { x: X, y: base + k * 1.35, z: ted.z }, 800, 3); r.t = C.now; top.push(r); props.push(r); note([523, 659, 784][k], .5, 'triangle', .3); ted.anim = n.anim = 'cheer'; await say(NUM[k++], n); ted.anim = n.anim = 'idle';
            } })), shot); ted.anim = n.anim = 'cheer'; G.sfx('win'); await m.nap(900);
          } };
        },
        builder(b) {
          const X = b.x, Z = b.z + 3.2, HOLE = [[0, 2], [-1, 1], [1, 1]].map(([i, r]) => ({ x: X + i * 1.9 + (r % 2 ? .95 : 0), y: .1 + r * 1.05, z: Z })), wall = (p, x, y, c) => p.soft(x, y, 0, 1.84, 1, .95, c, { b: .07 });
          prop(p => { for (let r = 0; r < 4; r++) for (let i = -2; i < 3; i++) { const x = i * 1.9 + (r % 2 ? .95 : 0), y = .1 + r * 1.05; if (HOLE.some(h => abs(h.x - X - x) < .1 && abs(h.y - y) < .1)) continue; wall(p, x, y, (i + r) % 2 ? '#e8734a' : '#dc6440'); } }, X, 0, Z, { shadow: false }); ted.x = X; ted.z = Z - 1.4; ted.anim = 'idle';
          return { cut: { x: X, z: Z + 1, y: 2.4, dist: 14, pitch: .28 }, solve: async n => {
            run(n, X + 6.4, Z + 1.6); pal({ x: X + 8.4, z: b.z + 13.6 }); const o = pick(Object.keys(ODD)); let k = 0; C.freeze(true);
            await m.collect({ key: 'bricks', label: 'Find the bricks', at: { x: X, z: b.z + 8 }, spots: [[-7.6, 9.2], [-3, 10.4], [3, 10.4], [7.6, 9.2]].map(([x, z]) => ({ x: X + x, z: b.z + z })), shot: { x: X, z: b.z + 7.4, y: 2.1, yaw: 0, dist: 20.5, pitch: .48 }, ask: BRICKS, items: [0, 1, 2].map(() => ({ ok: true, build: p => p.at(0, 0, 0, 0, brick, 1.1) })).concat({ ok: false, k: o, build: ODD[o].b }), explain: x => m.say(ODD[x.k].t),
              found: async () => { const h = HOLE[[1, 2, 0][k++]], r = await fly(p => wall(p, 0, 0, '#ff9a5c'), { x: P.x, y: 2.6, z: P.z }, h, 850, 2.5); props.push(r); for (let i = 0; i < 2; i++) { note(230, .08, 'square', .16); n.anim = 'cheer'; await m.tween(200, u => { r.g.position.z = Z + sin(u * PI) * .25; }); } n.anim = 'idle'; G.sfx('pop'); },
              after: async () => {                                                              // tường kín rồi, Teddy nhún một cái là thò đầu lên trên
                m.shot({ x: X, z: Z + 1.4, y: 3.2, yaw: 0, dist: 15, pitch: .28 }); G.sfx('star'); ted.anim = 'wave'; await m.tween(1000, u => { ted.y = u * 2.6 + sin(u * PI) * 1.2; }); ted.y = 2.6; G.sfx('win'); n.anim = 'cheer'; await m.nap(800);
              } });
          } };
        },
      };

      // ---------- một cuộc gọi: nghe điện thoại, chọn người, đi cùng người ấy, làm việc
      let car = null; const drop = () => { if (car) { W.garage = (W.garage || []).filter(c => c !== car); C.scene.remove(car.g); C.unshadow(car.g); car = null; } };
      let here = C.blocks.fire, mate = null, nhac = lv !== 2;          // nhac: lần lên xe đầu tiên nhắc "Con lên xe nhé." (mức 2 đã đủ 26 lời)
      for (let i = 0; i < list.length; i++) {
        const k = list[i], q = Q[k], b = B(k), at = { x: here.x, z: here.z + 8 }; m.shot(null); pal(null); await ring(at);
        if (i) await sweep(); if (mate) { kill(mate); mate = null; } gran.hidden = false; gran.x = gran.home.x; gran.z = gran.home.z; gran.anim = 'idle'; ted.y = 0; ted.fat = 1; ted.nam = 0; ted.anim = 'idle';
        const S = SET[k](b, at), v = c => m.shot({ yaw: 0, ...c }); v(S.cut); await m.nap(250); await say(EN(q.say[0]), ted); if (S.cut2) { v(S.cut2()); await m.nap(200); await say(q.say[1], ted); m.shot(null); } else await say(q.say[1], ted);
        // người giúp chạy vào đứng sau bệ; chuyện cần giúp hiện trong bong bóng trên đầu điện thoại
        phoneB.ring = 0; ph.x = at.x; ph.z = at.z - 7.6; ph.g.position.set(ph.x, .14, ph.z); bub = m.prop(bubble(k), ph.x, 5.1, ph.z, { shadow: false, s: .88 }); const no = G.shuffle(q.no).slice(0, lv === 1 ? 1 : 2), f = (sex = 1 - sex), men = [k, ...no].map((j, x) => person(j, x ? (f + x) % 2 : f, 0, -300));
        const opt = n => ({ ok: n.j === k, n, build: p => p.part(0, 0, 0, () => {}, g => { if (n.go || !g.parent) return; n.go = 1; const px = g.parent.position.x, pz = g.parent.position.z - 2.4; n.x = px + (px < at.x ? -8 : 8); n.z = pz; n.yaw = 0; n.to = { x: px, z: pz, v: 11 }; }) });
        await m.choose({ key: k, label: `${J[k].en} (${J[k].so})`, at, shot: { x: at.x, z: at.z - 1.6, y: 3, dist: 18.5, pitch: .4 }, options: men.map(opt), ask: () => m.say(WHO), explain: async o => { o.n.anim = 'wave'; await say([Iam(o.n.j), J[o.n.j].vi], o.n); o.n.anim = 'idle'; off(o.n); },
          after: async o => { mate = o.n; run(mate, mate.x + (mate.x > at.x ? -1.9 : 1.9), mate.z + .6, 5); men.forEach(n => { if (n !== mate && W.npcs.includes(n)) off(n); }); note(880, .1, 'sine', .18); mate.anim = 'cheer'; await say(Iam(k), mate); mate.anim = 'idle'; } });
        if (S.box) { const s = m.prop(p => { p.cyl(0, .02, 0, 2.1, .16, GOLD, { seg: 24, flat: 1 }); }, S.g0.x, 0, S.g0.z, { shadow: false }); await m.go(S.g0, { icon: '🎁', r: 2 }); s.remove(); S.box.remove(); await S.load(mate); free(); }
        // đi: gần thì người ấy theo sau con, xa thì lên xe
        hop(); const far = hyp(b.x - here.x, b.z - here.z) > 90 || q.car === 'cuuhoa' || k === 'rider'; drop();
        if (far) {
          const cho = { x: here.x, z: here.z + 12 }; await m.ride(q.car, { say: nhac ? [J[k].vi, C.T0.car] : J[k].vi, at: C.free(cho.x, cho.z, 1.9) ? cho : null }); nhac = false;          // xe đợi giữa sân, không kẹt vào rào, vào Teddy
          car = P.car; mate.x = mate.z = 1e4; const seat = { cuuhoa: [0, 1.75, -1.5], cuuthuong: [0, 1.9, -1.2], buggy: [0, 1.25, -1.75] }[q.car], load = k === 'rider' ? m.prop(gift, 0, -9, 0, { shadow: false }) : null, me = mate;
          const on = now => { const c = P.car; if (!c) return; const s = sin(P.yaw), o = cos(P.yaw), g = me.g; g.visible = true; g.position.set(P.x + s * seat[2], .14 + seat[1] + abs(sin(now * 5)) * .12, P.z + o * seat[2]); g.rotation.y = P.yaw; me.v.pose('wave', now); if (load) { load.g.position.set(P.x + s * 1.35, 1.55, P.z + o * 1.35); load.g.rotation.y = P.yaw; load.g.scale.setScalar(.75); } }; W.ticks.add(on); m.clean(() => W.ticks.delete(on));
          await m.go({ x: b.x + 2, z: b.z + 21 }, { icon: q.car === 'cuuhoa' ? '🔥' : C.blocks[q.at].icon }); W.ticks.delete(on); if (load) load.remove(); mate.x = P.x - 2; mate.z = P.z - 2.4; C.freeze(true); m.unride(); if (car) { const x0 = car.x, z0 = car.z, y0 = car.yaw; await m.tween(600, u => { car.x = x0 + (b.x + 14 - x0) * u; car.z = z0 + (b.z + 21 - z0) * u; car.yaw = y0 + (-PI / 2 - y0) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.3, car.z); car.g.rotation.y = car.yaw; }); }
        } else { m.follow(mate.id); await m.go({ x: b.x, z: b.z + 13 }, { say: J[k].vi, icon: C.blocks[q.at].icon }); C.freeze(true); mate.lead = false; if (hyp(mate.x - P.x, mate.z - P.z) > 4) { mate.x = P.x + 2.4; mate.z = P.z + 1.6; } }
        ph.g.visible = true; m.carry(null); ph.busy = false; ph.x = b.x - 9.4; ph.z = b.z + 13.4; ph.g.position.set(ph.x, .14, ph.z);
        await S.solve(mate); C.freeze(true); mate.anim = 'cheer'; await say(thanks(k), ted); mate.anim = 'idle'; ph.g.visible = false; here = b;
      }

      // ---------- kết: hồi chuông cuối cùng là để mừng con
      const A = { x: here.x, z: here.z + 8 }; m.shot(null); pal(null); await ring(A); await sweep(); if (mate) kill(mate); drop(); ted.y = 0; ted.fat = 1; ted.nam = 0; ted.anim = 'idle'; gran.hidden = false; gran.anim = 'idle'; gran.to = { x: gran.home.x, z: gran.home.z, v: 7 };          // bà về chỗ, không đứng chắn hàng thợ
      ph.x = A.x; ph.z = A.z - 1.2; pal({ x: A.x + 2.4, z: A.z + 3.6 }); m.shot({ x: A.x, z: A.z - .8, y: 2.4, yaw: 0, dist: 21, pitch: .46 }); await Promise.all([goTo(A.x, A.z + 2.6, PI), jumpTo(A.x, A.z - 1.2)]);
      const team = JOBS.map((j, i) => { const s = i % 2 ? 1 : -1, n = person(j, (i + sex) % 2, A.x + s * 14, A.z - 3 - (i % 3), 1); run(n, A.x + (i - 3) * 2.75, A.z - 5.4 + abs(i - 3) * .75, 11); return n; }); dom.x = A.x - 14; dom.z = A.z + 1; dom.to = { x: A.x - 8.6, z: A.z + .6, v: 10 }; ted.x = A.x + 14; ted.z = A.z + 1; run(ted, A.x + 8.6, A.z + .6, 10); phoneB.ring = 1; const den = Promise.all(team.map(n => new Promise(r => { n.to.res = r; }))); await m.nap(1500); await m.guard(Promise.race([den, m.nap(3500)])); phoneB.ring = 0; G.sfx('win');          // đợi cả đội xếp hàng xong P.yaw = 0;
      const pop = (x, z) => { const c = m.prop(p => { for (let i = 0; i < 22; i++) p.part(0, 0, 0, q => q.box(0, 0, 0, .34, .34, .08, ['#ff5d5d', '#ffd23f', '#5cc54a', '#3fa9f5', '#ff7ab0', '#8a5bd6'][i % 6], { flat: 1 }), (g, t) => { const u = Math.min(1, (t - c0) / 1.9), a = i * 2.4, r = 1 + (i % 5); g.position.set(cos(a) * r * u * 1.5, 2 + sin(Math.min(1, u * 1.15) * PI) * (4 + i % 4) - u, sin(a) * r * u); g.rotation.set(t * 5 + i, t * 4, i); g.scale.setScalar(u < 1 ? 1 : .001); }); }, x, 0, z, { shadow: false }), c0 = C.now; G.sfx('star'); m.tween(2000, () => {}).then(() => c.remove(), () => {}); return c; };
      team.forEach(n => { n.anim = 'cheer'; }); dom.anim = ted.anim = 'cheer'; pop(A.x, A.z); m.carry({ build: p => p.at(0, -.55, 0, 0, cap, 1.05) }); await say(ALL, ted);
      // diễu hành: con đi đâu, cả đoàn nối đuôi đúng theo bước chân con
      const line = [dom, ...team, ted], N = 220, hx = new Float32Array(N), hz = new Float32Array(N); let h = 0, len = 0; const mark = () => { hx[h % N] = P.x; hz[h % N] = P.z; h++; }; ph.g.visible = false; let beat = 0;
      line.forEach(n => { n.anim = 'idle'; n.to = null; }); mark();
      live.add((now, dt) => {
        const j = (h - 1) % N; if (hyp(P.x - hx[j], P.z - hz[j]) > .3) { mark(); len++; if (now > beat) { beat = now + .36; note(len % 2 ? 110 : 165, .12, 'sine', .3); } }
        for (let i = 0; i < line.length; i++) { const n = line[i], q = h - 1 - Math.round(9 + i * 7.4); let x, z; if (q >= 0 && h - q < N) { x = hx[q % N]; z = hz[q % N]; } else { const e = Math.max(0, h - N + 2); x = hx[e % N]; z = hz[e % N]; if (q < 0) { n.anim = 'cheer'; continue; } } const dx = x - n.x, dz = z - n.z, d = hyp(dx, dz); if (d < .12) { n.anim = 'cheer'; continue; } const s = Math.min(d, 9.6 * (C.auto ? 3 : 1) * dt); n.x += dx / d * s; n.z += dz / d * s; n.yaw = Math.atan2(dx, dz); n.anim = 'walk'; }
      });
      pal(null); m.shot({ x: A.x, z: A.z - .6, y: 2, yaw: 0, dist: 24, pitch: .62 }); free();
      for (const [x, z] of [[8.4, 4], [8.4, -5.6], [-8.4, -5.6], [-8.4, 4.6], [2, 5]]) { await m.go({ x: A.x + x, z: A.z + z }, { icon: '⭐', r: 2.2 }); pop(A.x + x, A.z + z); }
      C.freeze(true); live.clear(); P.yaw = 0; line.forEach(n => { n.anim = 'cheer'; }); await m.nap(700);
    },
    lines: () => [WHO, FOOD, BRICKS, ALL, C.T0.follow, ...NUM, ...JOBS.flatMap(j => [Iam(j), J[j].vi, thanks(j), EN(Q[j].say[0]), Q[j].say[1]]), ...Object.values(ODD).map(o => o.t)] });
})();


// Nhiệm vụ Bean: Kho thóc lắc mông. Kho thóc thời gian bị nấc: cho nó ăn đúng thứ tự thì vật lớn lên thật (trứng, gà con, gà mẹ). Nó hắt xì bay sang khu khác, rồi nhả anh ra với bộ râu dài thượt!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WHITE = '#ffffff', CREAM = '#fff3c9', pick = a => a[Math.floor(Math.random() * a.length)];
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .75, r * .38, WHITE, { seg: 5 }); p.ball(s * dx * 1.7, y - r * 1.8, z - r * .7, r, '#ff9fb2', { seg: 6, sz: .5 }); } };

  const it = (f, k) => p => { const ball = p.ball; p.ball = (x, y, z, r, c, o = {}) => ball.call(p, x, y, z, r, c, { ...o, seg: Math.max(5, Math.round((o.seg || 12) * k)) }); f(p); p.ball = ball; };   // vẽ cùng hình với ít mặt hơn
  // ---------- năm chuỗi, mỗi chuỗi ba vật thật; gốc ở mặt đất, mặt quay về nam
  const mound = p => { p.cyl(0, 0, 0, 1.15, .4, '#8f5f3e', { seg: 16, r2: .85 }); for (const [x, z] of [[-.6, .5], [.55, .6], [.75, -.2]]) p.ball(x, .3, z, .15, '#b07a50', { seg: 5 }); };
  const leaf = (p, s, y, k, c) => p.ball(s * .55 * k, y, .05, .52 * k, c, { seg: 10, sy: .45, sz: .55, rz: s * .55 });
  const seed = p => { mound(p); const T = p.T, pts = [[0, 0], [.42, .08], [.68, .35], [.72, .65], [.58, 1.05], [.32, 1.5], [0, 1.95]].map(a => new T.Vector2(...a)); for (let i = 0; i < 10; i++) p.raw(new T.LatheGeometry(pts, 2, (i - .5) * PI / 5, PI / 5), 0, .28, 0, 1, 1, .62, i % 2 ? '#5a4038' : '#fff3d6'); };   // hạt hướng dương sọc trắng nâu, nhọn đầu
  const sprout = p => { mound(p); p.cyl(0, .35, 0, .13, 1, '#5bbf50', { seg: 8 }); for (const s of [-1, 1]) leaf(p, s, 1.5, 1.35, s > 0 ? '#6cd052' : '#4fb944'); p.ball(0, 1.4, .05, .17, '#8be36a', { seg: 8 }); };
  const bloom = p => { mound(p); p.cyl(0, .35, 0, .13, 1.6, '#4aa84e', { seg: 8 }); for (const s of [-1, 1]) leaf(p, s, .95, 1, '#5bbf50'); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(sin(a) * .68, 2.35 + cos(a) * .68, .12, .4, i % 2 ? '#ff7ab0' : '#ff97c3', { seg: 9, sz: .45 }); } p.ball(0, 2.35, .22, .45, '#ffd23f', { seg: 12, sz: .6 }); eyes(p, 2.42, .45, .16, .06); };
  const egg = p => { p.ball(0, 1.02, 0, .78, '#fff0cf', { seg: 18, sy: 1.3, top: WHITE }); for (const [a, y, r] of [[.6, 1.5, .15], [-.5, .75, .17], [.9, .7, .13], [-.9, 1.4, .13], [2.6, 1.1, .2], [-2.4, 1.3, .18]]) { const k = Math.sqrt(1 - ((y - 1.02) / 1.014) ** 2) * .74; p.ball(sin(a) * k, y, cos(a) * k, r, '#e8b877', { seg: 7, sz: .5, ry: a }); } };
  const chick = p => { for (const s of [-1, 1]) { p.cyl(s * .22, 0, .05, .06, .35, '#ff9f43', { seg: 6 }); p.ball(s * .22, .06, .2, .16, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); p.ball(s * .62, .8, -.05, .28, '#ffc928', { seg: 8, sy: .8, sz: 1.2 }); } p.ball(0, .8, 0, .64, '#ffe04f', { seg: 14, sy: .92 }); p.ball(0, 1.6, .15, .52, '#ffe04f', { seg: 14 }); p.cone(0, 1.52, .72, .15, .32, '#ff8c2f', { seg: 6, rx: PI / 2 }); for (let i = -1; i < 2; i++) p.ball(i * .1, 2.16, .1, .08, '#ffc928', { seg: 6, sy: 2, rz: -i * .5 }); eyes(p, 1.72, .57, .2, .09); };
  const hen = p => {
    for (const s of [-1, 1]) { p.cyl(s * .28, 0, .05, .08, .55, '#ff9f43', { seg: 6 }); p.ball(s * .28, .07, .25, .2, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); p.ball(s * .86, 1.15, -.05, .46, '#f2d3a8', { seg: 9, sy: .75, sz: 1.2 }); }
    p.ball(0, 1.15, 0, .95, '#fff6ea', { seg: 14, sy: .85, sz: 1.12 }); for (let i = -1; i < 2; i++) p.ball(i * .27, 1.85, -1, .3, i ? '#c9702a' : '#e0893e', { seg: 7, sy: 1.8, rx: -.5 });
    p.ball(0, 2.2, .55, .55, '#fff6ea', { seg: 12, sy: 1.1 }); for (let i = -1; i < 2; i++) p.ball(0, 2.88 - Math.abs(i) * .07, .57 - i * .27, .2, '#e8413a', { seg: 7 }); p.cone(0, 2.16, 1.02, .18, .46, '#ff9f43', { seg: 6, rx: PI / 2 }); p.ball(0, 1.88, 1.1, .15, '#e8413a', { seg: 6, sy: 1.4 }); eyes(p, 2.36, 1.02, .24, .1);
  };
  const worm = p => { p.ball(0, .12, 0, 1.45, '#5bbf50', { seg: 14, sy: .1, sz: .62 }); p.box(0, .24, 0, 2.5, .04, .08, '#8be36a'); for (let i = 0; i < 5; i++) p.ball(-1.05 + i * .42, .62 + (i % 2) * .22, 0, .38, i % 2 ? '#a5e05a' : '#d3f27a', { seg: 10 }); p.ball(.95, 1.05, .1, .52, '#a5e05a', { seg: 13 }); for (const s of [-1, 1]) { p.cyl(.95 + s * .2, 1.45, .05, .04, .4, INK, { seg: 5, rz: -s * .3 }); p.ball(.95 + s * .34, 1.88, .05, .1, '#ff7f8f', { seg: 6 }); } p.at(.95, 0, .1, 0, q => { eyes(q, 1.14, .46, .19, .09); q.box(0, .84, .5, .24, .06, .05, '#a8434f'); }); };
  const cocoon = p => { p.cyl(-1, 0, 0, .15, 2.75, '#8a5a34', { seg: 7 }); p.cyl(-1.15, 2.6, 0, .12, 2, '#8a5a34', { seg: 7, rz: -PI / 2 }); leaf(p, 1, 2.85, .8, '#6cc94f'); p.cyl(0, 2.2, 0, .05, .45, CREAM, { seg: 5 }); p.ball(0, 1.35, 0, .62, '#dfc98c', { seg: 14, sy: 1.5 }); for (let i = 0; i < 5; i++) { const y = .72 + i * .3, r = .64 * Math.sqrt(1 - ((y - 1.35) / .95) ** 2); p.ring(0, y, 0, r, .06, '#b8995a', { rx: PI / 2 + (i % 2 ? .15 : -.15), seg: 11 }); } };
  const butterfly = p => {
    for (const s of [-1, 1]) { p.ball(s * .85, 1.95, -.05, .85, '#ff9f3a', { seg: 14, sz: .12, sy: .95 }); p.ball(s * .7, .85, -.05, .62, '#ff7a5a', { seg: 12, sz: .14 }); p.ball(s * .92, 2.02, .05, .42, '#ffe27a', { seg: 10, sz: .14 }); p.ball(s * .74, .82, .05, .27, '#8fd6ff', { seg: 9, sz: .16 }); p.cyl(s * .1, 2.2, .1, .04, .65, INK, { seg: 5, rz: -s * .45 }); p.ball(s * .38, 2.8, .1, .1, INK, { seg: 6 }); }
    p.ball(0, 1.3, .08, .22, '#7a4a28', { seg: 9, sy: 3.4 }); p.ball(0, 2.1, .14, .34, '#8f5a34', { seg: 11 }); eyes(p, 2.17, .41, .13, .065);
  };
  const BR = ['#ff5a5a', '#3f8cff', '#ffd23f'], brick = (p, i, y) => { p.soft(0, y, 0, 1.7, .92, 1.25, BR[i], { b: .12 }); for (const s of [-1, 1]) p.cyl(s * .42, y + .9, 0, .26, .16, BR[i], { seg: 10 }); };
  const tower = n => p => { for (let i = 0; i < n; i++) brick(p, i, i * .94); };
  // táo: miếng cắn khoét thật (bỏ vỏ trong hình cầu cắn, lót lòng táo màu kem)
  const cut = (T, seg, keep, flip) => { const g = new T.SphereGeometry(1, seg, Math.round(seg * .7)).toNonIndexed(), P = g.attributes.position, N = g.attributes.normal, a = [], b = []; for (let i = 0; i < P.count; i += 3) { const v = [0, 1, 2].map(k => [P.getX(i + k), P.getY(i + k), P.getZ(i + k)]); if (!keep(...[0, 1, 2].map(k => (v[0][k] + v[1][k] + v[2][k]) / 3))) continue; for (const k of flip ? [0, 2, 1] : [0, 1, 2]) { a.push(...v[k]); const s = flip ? -1 : 1; b.push(N.getX(i + k) * s, N.getY(i + k) * s, N.getZ(i + k) * s); } } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(a, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(b, 3)); return o; };
  const stem = (p, y) => { p.cyl(0, y, 0, .08, .5, '#7a4a28', { seg: 6, rz: -.15 }); p.ball(.42, y + .38, 0, .36, '#6cc94f', { seg: 9, sy: .38, sz: .6, rz: .3 }); };
  const apple = p => { p.ball(0, 1, 0, 1, '#f23d3d', { seg: 18, sy: .92 }); p.ball(-.42, 1.4, .72, .17, '#ffb0b0', { seg: 7, sy: 1.4, sz: .5 }); stem(p, 1.8); };
  let gA = null, gB = null; const BX = .85, BZ = .5, BRD = .62;
  const bitten = p => { const T = p.T; gA = gA || cut(T, 24, (x, y, z) => Math.hypot(x - BX, y, z - BZ) > BRD, false); gB = gB || cut(T, 14, (x, y, z) => Math.hypot(x * BRD + BX, y * BRD, z * BRD + BZ) < 1, true); p.raw(gA, 0, 1, 0, 1, 1, 1, '#f23d3d'); p.raw(gB, BX, 1, BZ, BRD, BRD, BRD, CREAM, { flat: 1 }); p.ball(-.42, 1.4, .72, .17, '#ffb0b0', { seg: 7, sy: 1.4, sz: .5 }); stem(p, 1.88); };
  const core = p => { p.cyl(0, .12, 0, .62, .3, '#f23d3d', { seg: 14, r2: .6 }); p.cyl(0, .4, 0, .58, .6, CREAM, { seg: 14, r2: .26 }); p.cyl(0, 1, 0, .26, .6, CREAM, { seg: 14, r2: .58 }); p.cyl(0, 1.58, 0, .62, .32, '#f23d3d', { seg: 14, r2: .5 }); for (const s of [-1, 1]) p.ball(s * .11, 1 + s * .08, .27, .1, '#5a3418', { seg: 7, sy: 1.6, sz: .6 }); stem(p, 1.86); };

  // m: ba vật; n: tên tiếng Anh; w: câu chuyện của trò cũ; sai: vật đối chọn ở câu "first" (chuỗi sống dùng vật kế tiếp, vì gà mẹ đẻ trứng, hoa có hạt)
  const R = {
    plant: { m: [seed, sprout, bloom], n: ['A seed.', 'A sprout.', 'A flower.'], w: 'Hạt giống nảy mầm, rồi nở hoa.', sai: 1 },
    chick: { m: [egg, chick, hen], n: ['An egg.', 'A chick.', 'A hen.'], w: 'Trứng nở ra gà con, gà con lớn thành gà mẹ.', sai: 1 },
    butterfly: { m: [worm, cocoon, butterfly], n: ['A caterpillar.', 'A cocoon.', 'A butterfly.'], w: 'Sâu làm kén, rồi hoá thành bướm.', sai: 1 },
    tower: { m: [tower(1), tower(2), tower(3)], n: ['One block.', 'Two blocks.', 'Three blocks.'], w: 'Mình xếp một khối, hai khối, rồi ba khối.', sai: 2, at: 'build' },
    apple: { m: [apple, bitten, core], n: ['An apple.', 'One bite.', 'An apple core.'], w: 'Quả táo còn nguyên, mình cắn một miếng, rồi ăn hết.', sai: 2, at: 'market' },
  };

  for (const r of Object.values(R)) r.m = r.m.map(f => it(f, .85));

  // ---------- kho thóc thời gian: mái xanh, mắt to, miệng là cửa kho, đồng hồ trên trán, đi ủng
  const barn = st => p => {
    const T = p.T, Y = '#ffb937', D = '#e8942a', H = '#2fa9a0', side = [[-2.2, .5], [2.2, .5], [2.35, 3.1], [1.65, 4.5], [0, 5.3], [-1.65, 4.5], [-2.35, 3.1]];
    p.raw(new T.ExtrudeGeometry(new T.Shape(side.map(a => new T.Vector2(...a))), { depth: 3.2, bevelEnabled: false }).translate(0, 0, -1.6), 0, 0, 0, 1, 1, 1, Y, { top: '#ffd467' });
    const bar = (x1, y1, x2, y2, z, th, d, c) => p.box((x1 + x2) / 2, (y1 + y2) / 2, z, Math.hypot(x2 - x1, y2 - y1), th, d, c, { rz: Math.atan2(y2 - y1, x2 - x1), flat: 1 });
    for (const s of [-1, 1]) { const e = (a, b, c, d) => (s < 0 ? [-a, b, -c, d] : [c, d, a, b]); bar(...e(2.62, 2.85, 1.65, 4.5), 0, .28, 3.9, H); bar(...e(1.7, 4.46, 0, 5.32), 0, .28, 3.9, '#3fc4b9'); for (const z of [1.62, -1.62]) p.box(s * 2.08, .5, z, .26, 2.7, .1, WHITE, { flat: 1 }); }
    for (const s of [-1, 1]) { p.soft(s * .95, 0, .15, .85, .42, 1.3, '#e8413a', { b: .16 }); p.cyl(s * .95, .3, 0, .33, .4, '#e8413a', { seg: 10 }); p.ball(s * 1.62, 2.02, 1.6, .3, '#ff9f8a', { seg: 7, sz: .3 }); }
    for (const [x, y, r] of [[-.35, 5.45, -.5], [0, 5.55, 0], [.35, 5.45, .5]]) p.cone(x, y - .15, .6, .17, .95, '#f5cf62', { seg: 5, rz: -r });                 // chỏm rơm
    p.cyl(1.15, 4.5, -.8, .3, 1.35, '#5b6478', { seg: 10 }); p.cyl(1.15, 5.8, -.8, .42, .22, '#ff5d6e', { seg: 10 });                                               // ống khói phì bong bóng
    for (const s of [-1, 1]) p.ball(s * .85, 1.55, -1.6, 1, D, { seg: 11, sz: .75 }); p.box(.95, 1.45, -2.4, .6, .55, .12, '#ff7aa2', { rz: .15 }); p.cone(0, 2.4, -1.75, .2, 1, '#f5cf62', { seg: 5, rx: -1.1 });      // cái mông tròn, có miếng vá
    p.cyl(0, 4.1, 1.55, .56, .14, WHITE, { seg: 18, rx: PI / 2, flat: 1 }); for (let i = 0; i < 4; i++) p.ball(sin(i * PI / 2) * .43, 4.1 + cos(i * PI / 2) * .43, 1.7, .05, INK, { seg: 5 });
    p.part(0, 4.1, 1.72, q => { q.box(0, -.05, 0, .09, .44, .04, '#e8413a', { flat: 1 }); q.ball(0, 0, 0, .08, INK, { seg: 6 }); }, g => { g.rotation.z = -st.clock; });
    p.part(0, 1.36, 1.6, q => { q.ball(0, 0, 0, 1.34, WHITE, { seg: 14, sy: .78, sz: .1 }); q.ball(0, 0, .06, 1.2, '#7a2338', { seg: 14, sy: .77, sz: .1 }); for (const s of [-1, 1]) q.box(s * .24, .5, .12, .42, .32, .14, WHITE); }, (g, t) => { const o = st.open + (st.chew ? .5 + sin(t * 17) * .45 : 0); g.scale.set(1 - (1 - Math.min(1, o)) * .25, .16 + .84 * Math.min(1, o), 1); });
    p.part(0, .62, 1.55, q => { q.soft(0, -.1, .85, 1.5, .24, 1.7, '#ff7a93', { b: .11 }); q.ball(0, .02, 1.7, .75, '#ff7a93', { seg: 12, sy: .16 }); q.box(0, .13, .85, .07, .03, 1.5, '#e85a78', { flat: 1 }); }, g => { g.visible = st.tongue > .05; g.scale.z = Math.max(.05, st.tongue); });
    p.part(0, 2.95, 1.6, q => { for (const s of [-1, 1]) { q.ball(s * .68, 0, 0, .5, WHITE, { seg: 10, sz: .55 }); q.ball(s * .62, -.02, .24, .25, INK, { seg: 8, sz: .5 }); q.ball(s * .62 + .09, .1, .36, .09, WHITE, { seg: 6 }); } }, (g, t) => { g.scale.y = st.shut || t % 3.4 < .13 ? .12 : 1; });
  };
  const beard = p => { p.ball(0, .02, .42, .4, '#f3f1f7', { seg: 12, sy: .62, sz: .5 }); for (const [x, y, r] of [[-.3, -.12, .27], [.3, -.12, .27], [0, -.28, .36], [-.16, -.62, .29], [.16, -.62, .29], [0, -.98, .24], [.05, -1.22, .14]]) p.ball(x, y, .46, r, r > .28 ? WHITE : '#ebe8f2', { seg: 10, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .22, .14, .58, .2, WHITE, { seg: 8, sy: .55, sz: .6, rz: s * .35 }); p.ball(s * .24, .74, .52, .15, WHITE, { seg: 7, sy: .5, sz: .5 }); } };
  const hat = p => p.at(0, -.05, 0, 0, q => { q.cyl(0, -.05, 0, 3.1, .22, '#f0cf7a', { seg: 20 }); const old = q.part; let n = 0; q.part = (x, y, z, draw) => { const k = [1, .55, 0, 1][n++]; return k ? q.at(x, y, z, 0, draw, k) : q; }; it(barn({}), .55)(q); q.part = old; }, .33);

  const T = {
    odd: EN('Look! A dancing barn!'), first: EN('What comes first?'), next: EN('What comes next?'), dau: 'Cái nào trước tiên?', roi: 'Rồi đến cái nào?', het: 'Con nhặt hết nhé!', feed: 'Con cho kho thóc ăn nhé!', walk: 'Con dắt bạn ấy đi, xem bạn ấy lớn nào!',
    big: EN('Magic! You are so big!'), choo: 'Hắt… hắt… hắt xì!', car: 'Ối, kho thóc bay mất rồi! Mình lái xe theo nhé!', shake: EN('Shake, shake, shake!'),
    inn: 'Mình chui vào bụng kho thóc nhé!', beard: 'Ha ha! Râu dài như ông nội kìa!', small: EN('Magic! You are so small!'), all: EN('First, next, last!'),
  };

  C.mission({ id: 'c_be_order', thay: 'be_order', kid: 'bean', area: 'kh', skill: 'kh.be_thutu', title: 'Kho thóc lắc mông', icon: '🌱', giver: 'nfarm', levels: 1, total: 4,
    story: h => [`${h} ơi, kho thóc thời gian của bác bị nấc!`, 'Con cho nó ăn đúng thứ tự giúp bác nhé?'], end: 'Kho thóc hết nấc rồi, tặng con cái mũ này!',
    steps: async m => {
      const P = C.player, F = C.blocks.farm, kA = pick(['plant', 'chick', 'butterfly']), kB = pick(['tower', 'apple']), A = R[kA], B = R[kB], S = C.blocks[B.at], at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z });
      const put = (f, x, z, o, b, y = 0) => { const q = at(x, z, b); return m.prop(f, q.x, y, q.z, o); }, bot = () => C.auto && C.auto !== 'walk', bum = a => { C.pal.spot = a; }, also = p => { p.catch(() => {}); return p; };
      const stand = async (x, z, b, yaw) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); if (yaw != null) P.yaw = yaw; }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 2, pitch = .4) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hic = () => { note(260, .1, 'square', .1, 620); }, chomp = () => { note(180, .09, 'square', .1, 90); };
      const both = async (say, f) => { const a = also(m.say(say)), b = also(f()); await a; await b; };

      // ---- kho thóc sống: lắc mông, nhún, nhai, phì bong bóng; dance là các vật đang vui; anh to nhỏ theo pk
      const st = { open: .25, chew: 0, tongue: 0, clock: 0, spin: 1, shut: 0, wig: .35, turn: 0, hop: 0 }, dance = [], bub = []; let tip = 0, pk = 1, bd = null, last = C.now, puff = 0, pet = null;
      const kb = m.prop(barn(st), at(13).x, 0, at(0, .2).z, { sr: 2.4 }), pr = C.pal.a.root, ps = pr.scale.clone();
      for (let i = 0; i < 8; i++) { const r = m.prop(p => { p.ball(0, 0, 0, .34, ['#a6e6ff', '#ffc6e2', '#d9ccff', '#c6f5d4'][i % 4], { seg: 8 }); p.ball(.1, .14, .26, .09, WHITE, { seg: 5 }); }, 0, -9, 0, { shadow: false }); r.t = 9; r.g.visible = false; bub.push(r); }
      const blow = (n, x, y, z) => { for (let i = 0; i < n; i++) { const r = bub.find(b => b.t > 1.9); if (!r) return; r.t = -i * .09; r.o = [x, y, z, i * 2.4]; } };
      const tick = t => {
        const dt = Math.min(.1, t - last), g = kb.g; last = t; st.clock += dt * st.spin * (.8 + st.wig * 6);
        g.rotation.z = tip + sin(t * 9) * .13 * st.wig; g.rotation.y = st.turn + cos(t * 9) * .16 * st.wig; g.scale.y = 1 + sin(t * 18) * .05 * st.wig; g.scale.x = 1 - sin(t * 18) * .035 * st.wig; if (st.hop) g.position.y = kb.y0 + Math.abs(sin(t * 7)) * .5;
        if (st.wig > .6 && t > puff) { puff = t + .45; if (!tip) blow(1, g.position.x + 1.1, g.position.y + 6, g.position.z - .8); }
        bub.forEach(r => { r.t += dt; const on = r.t > 0 && r.t < 1.9; r.g.visible = on; if (on) { const [x, y, z, a] = r.o; r.g.position.set(x + sin(a + r.t * 3) * .7 * r.t, y + r.t * 1.7, z + cos(a) * .6 * r.t); r.g.scale.setScalar(Math.min(1, r.t * 3) * (.7 + (a % 1) * .8)); } });
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 5 + i * .8)) * .45; });
        if (pet) { const q = pet.g.position, x = Math.max(at(-5).x, Math.min(at(7).x, P.x + 1.7)), d = x - q.x; q.x += d * Math.min(1, dt * 5); pet.x = q.x; if (pet.roll) pet.g.rotation.z = (-Math.max(-.5, Math.min(.5, d * .5)) + sin(t * 8) * .05) * pet.roll; q.y = pet.y0 + (Math.abs(d) > .25 ? Math.abs(sin(t * 9)) * .35 : 0); }
        if (pk !== 1 || bd) pr.scale.copy(ps).multiplyScalar(pk); if (bd) bd.visible = true;
      };
      C.W.ticks.add(tick); const shave = () => { if (bd) { pr.remove(bd); bd.traverse(o => o.geometry && o.geometry.dispose()); bd = null; } }; m.clean(() => { C.W.ticks.delete(tick); shave(); pr.scale.copy(ps); bum(null); });
      const say3 = i => EN(i), wiggle = async (ms, k = 1) => { st.wig = k; await m.nap(ms); st.wig = .35; }, turn = (a, ms = 450) => { const s = st.turn; return m.tween(ms, u => { st.turn = s + (a - s) * u; }); };
      const gulp = async () => { st.open = 0; st.tongue = 0; st.chew = 1; for (let i = 0; i < 3; i++) { chomp(); await m.nap(230); } st.chew = 0; st.open = .25; }, swirl = async () => { st.open = 0; st.tongue = 0; st.spin = 6; hic(); await wiggle(700, 1.2); st.spin = 1; st.open = .25; },
      // vật bé vừa chọn bay vào miệng kho thóc: đồ ăn thì nhai, còn lại (con vật, cây, khối) thì chỉ làm đồng hồ quay tít
      feed = async (f, b, food) => { const c = m.prop(f, P.x, 1, P.z, { s: .9 }), q = at(0, 1.7, b); await c.move(q.x, .9, q.z, 600, 1.8); await m.tween(180, u => c.g.scale.setScalar(.9 - u * .7)); c.remove(); await (food ? gulp() : swirl()); }, open = async () => { st.open = 1; st.tongue = 1; await m.nap(260); };
      const bits = (r, c = ['#ffd23f', '#ff7aa2', '#8fd3ff']) => { for (let i = 0; i < 8; i++) { const a = i * PI / 4, s = m.prop(p => p.ball(0, 0, 0, .17, c[i % c.length], { seg: 5 }), r.x, 1.2, r.z, { shadow: false }); also(s.move(r.x + cos(a) * 2.2, -.5, r.z + sin(a) * 1.6, 650, 1.8).then(() => s.remove())); } };
      const mat = i => p => { p.cyl(0, 0, 0, 1.7, .16, INK, { seg: 24 }); p.cyl(0, .08, 0, 1.52, .14, i ? '#8fd3ff' : '#ff9fc4', { seg: 24, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * .45, .24, .15, .3, WHITE, { seg: 8, sy: .15, sz: 1.5 }); p.ball(s * .45, .24, -.5, .22, WHITE, { seg: 7, sy: .15 }); } };   // thảm nhảy có hai bàn chân
      // đổi vật cũ thành vật mới ngay trước mắt bé: co lại, nổ bông, phồng lên
      const morph = async (r, f, k = 1) => { const { x, z } = r, y = r.g.position.y; await m.tween(260, u => { r.g.scale.set(k * (1 + u * .25), k * (1 - u * .5), k * (1 + u * .25)); }); r.remove(); bits(r); G.sfx('pop'); const n = m.prop(f, x, y - .14, z, { s: .3 * k, sr: .9 * k }); n.y0 = r.y0; n.g.position.y = r.y0; await m.tween(420, u => { const e = u < .75 ? .3 + u * 1.2 : 1.2 - (u - .75) * .8; n.g.scale.setScalar(k * e); }); n.g.scale.setScalar(k); return n; };

      // mở: kho thóc nhún vào sân, quay lưng lắc mông, nấc
      lock(); bum(at(7, 7.4)); cam(0, 2.4, 19); st.wig = 1; st.hop = 1;
      await both(T.odd, async () => { await stand(4.6, 7.6, F, -PI * .8); await kb.move(at(0).x, 0, kb.z, 1300); st.hop = 0; await turn(PI); await m.nap(700); await turn(PI * 2); st.turn = 0; for (let i = 0; i < 2; i++) { hic(); await kb.move(kb.x, 0, kb.z, 320, .9); } }); st.wig = .35;

      // 1. cái gì trước tiên? bé bê tới bỏ lên lưỡi kho thóc
      const opt = (R, i, ok) => ({ ok, i, build: p => p.at(0, .16, 0, 0, R.m[i]) }), told = R => o => say3(R.n[o.i]);
      await m.choose({ key: 'first-' + A.n[0], label: 'What comes first?', gap: 10.4, options: [opt(A, 0, true), opt(A, A.sai, false)], ask: [T.first, T.dau], explain: told(A) });
      const bring = async (f, n, b, say) => { m.carry({ build: p => { for (let i = 0; i < n; i++) p.at((i - (n - 1) / 2) * 1.05, 0, 0, 0, f, n > 1 ? .5 : .75); } }); cam(0, 3, 18, b); await open(); free(); await m.go(at(0, 5.2, b), { say, r: 2.2, icon: '😋' }); lock(); m.carry(null); };
      bum(at(-5.4, 7)); await bring(A.m[0], 1, F, T.feed);
      let one = m.prop(A.m[0], P.x, 2.4, P.z, { s: .8 }); { const q = at(0, 2.75); await one.move(q.x, .72, q.z, 650, 1.6); } G.sfx('star'); one.y0 = .86; await both(say3(A.n[0]), () => wiggle(700));

      // 2. rồi đến cái gì? kho thóc nuốt câu trả lời, nhả vật đầu ra đường sao
      await m.choose({ key: 'next-' + A.n[1], label: 'What comes next?', gap: 10.4, options: [opt(A, 1, true), opt(A, 2, false)], ask: [T.next, T.roi], explain: told(A) });
      lock(); cam(0, 3, 18); bum(at(-9, 9.6)); st.open = 1; { const e = also(feed(A.m[1], F)), w = also(stand(-6.6, 8.6, F, PI / 2)); await both(say3(A.n[1]), () => m.nap(100)); one.g.visible = false; await e; one.g.visible = true; await w; }
      const road = put(p => { for (let i = 0; i < 15; i++) p.box(-7 + i, .02, 0, .98, .07, 2.2, ['#ff8f8f', '#ffc46b', '#fff08a', '#a6eb9a', '#9fdcff', '#d2b8ff'][i % 6], { flat: 1 }); }, 0, 8.6, { shadow: false }), p0 = at(-5, 5.2);
      await one.move(p0.x, 0, p0.z, 800, 2.2); one.g.scale.setScalar(1); one.y0 = .14; one.roll = A === R.chick ? 1 : .15; pet = one; free(); cam(0, 4.4, 20, F, 2, .42);
      const grow = async i => { lock(); const r = pet; pet = null; st.wig = 1; r.g.rotation.z = 0; const n = await morph(r, A.m[i]); n.roll = .15; st.wig = .35; pet = n; };
      await m.go(at(0, 8.6), { say: T.walk, r: 1.9, icon: '⭐' }); await grow(1); free(); await m.go(at(6.6, 8.6), { r: 1.9, icon: '⭐' }); await grow(2);
      one = pet; pet = null; one.g.rotation.z = 0; one.g.position.y = .14; dance.push(one); await m.say(A.w); dance.pop();

      // trò đùa: lớn quá đà thành khổng lồ, làm kho thóc nhột mũi, hắt xì bay lên trời
      bum(at(-8.8, 9)); also(one.move(at(5.2).x, 0, at(0, 3.4).z, 600, .8)); free(); await m.go(at(-6.2, 8.6), { r: 1.9, icon: '⭐' }); lock(); P.yaw = PI * .8; hic(); cam(1.6, 2, 27, F, 4, .32); blow(5, one.x, 1, one.z); st.wig = 1;
      await both(T.big, async () => { await m.tween(1300, u => one.g.scale.setScalar(1 + u * 1.9 + sin(u * 20) * .08 * (1 - u))); }); st.wig = .2; st.shut = 1;
      await both(T.choo, async () => { for (let i = 0; i < 2; i++) { await m.tween(420, u => { one.g.rotation.z = sin(u * PI) * .22; }); await m.nap(200); } st.open = 1; }); G.sfx('pop'); note(700, .5, 'sawtooth', .12, 120); st.shut = 0;
      { const y = at(3, -30); cam(1.6, 2, 30, F, 8.5, .12); blow(6, kb.x, 1.5, kb.z + 2.5); st.wig = 1; await Promise.all([kb.move(y.x, 34, y.z, 1500, 3), m.tween(700, u => one.g.scale.setScalar(2.9 - u * 1.9))]); road.remove(); }

      // 3. lái xe đuổi theo; kho thóc cắm đầu xuống đất, đồ rơi tung toé
      m.shot(null); bum(null); free(); tip = PI; { const q = at(0, .2, S); kb.x = q.x; kb.z = q.z; kb.y0 = 5.7; kb.g.position.set(q.x, 5.7, q.z); } st.wig = 1; await m.ride('buggy', { say: T.car }); await m.go(B.at, { icon: '🛖' }); m.unride(); { const c = C.W.garage[C.W.garage.length - 1], q = at(-9, 21, S); c.x = q.x; c.z = q.z; c.yaw = PI / 2; c.g.position.set(q.x, .14, q.z); c.g.rotation.y = PI / 2; c.g.visible = one.g.visible = false; } m._walk = true;
      lock(); cam(0, 3, 17, S); bum(at(-4, 8.6, S)); hic(); await stand(0, 9.4, S, PI); hic(); await m.nap(700); st.wig = .5;
      await m.collect({ key: 'first-' + B.n[0], at: B.at, label: 'What comes first?', items: [0, 1, 2].map(() => ({ ok: true, i: 0, y: 3.4, build: B.m[0] })).concat({ ok: false, i: B.sai, y: 3.4, build: B.m[B.sai] }), spots: G.shuffle([[-8, 5], [-3.2, 6.6], [3.2, 6.2], [8, 5.4]]).map(a => at(...a, S)), ask: again => (again ? [T.first, T.dau, T.het] : T.first), explain: told(B) });
      lock(); cam(0, 3, 18, S); await m.tween(900, u => { tip = PI * (1 - u); kb.g.position.y = 5.7 + sin(u * PI) * 2 - u * 5.56; }); tip = 0; kb.y0 = .14; kb.g.position.y = .14; G.sfx('star'); bum(at(-6, 7.4, S));
      await bring(B.m[0], 3, S); const X = [-2.7, 0, 2.7], row = X.map((x, i) => m.prop(B.m[0], P.x, 2, P.z, { s: .6 })); await Promise.all(row.map(async (r, i) => { await m.nap(i * 150); const q = at(X[i], 3.4, S); await r.move(q.x, 0, q.z, 600, 2); r.g.scale.setScalar(1); G.sfx('pop'); })); st.tongue = 0; st.open = .25;

      // 4. rồi đến cái gì? lắc mông với kho thóc thì cả ba cùng biến hoá
      await m.choose({ key: 'next-' + B.n[1], at: B.at, label: 'What comes next?', gap: 13.4, shot: { dist: 21 }, options: [opt(B, 1, true), opt(B, 2, false)], ask: again => (again ? [T.next, T.roi] : T.next), explain: told(B) });
      lock(); cam(0, 4, 20, S); bum(null); st.open = 1; await both(say3(B.n[1]), () => feed(B.m[1], S, B.at === 'market'));
      const mats = [-6.4, 6.4].map((x, i) => put(mat(i), x, 7.6, { shadow: false }, S)), side = [P.x < S.x ? 1 : 0]; side.push(1 - side[0]);
      for (let i = 0; i < 2; i++) { const a = side[i]; free(); await m.go(at(a ? 6.4 : -6.4, 7.6, S), { say: i ? undefined : T.shake, r: 1.7, icon: '🕺' }); lock(); m.jump(); st.wig = 1.3; st.hop = 1; const q = turn(PI * (i + 1), 400); await q; await Promise.all(row.map(async (r, j) => { await m.nap(j * 180); if (B.at === 'market') chomp(); row[j] = await morph(r, B.m[i + 1]); })); }
      st.turn = 0; st.hop = 0; kb.g.position.y = .14; st.wig = .35; mats.forEach(r => r.remove()); dance.push(...row); await m.say(B.w); dance.length = 0; row.forEach(r => { r.g.position.y = r.y0; });

      // chui vào miệng kho thóc, vèo một cái về nông trại
      cam(0, 3, 17, S); row.forEach((r, i) => also(r.move(at([-6, 6, 9][i], 0, S).x, 0, at(0, [3, 3, 4.4][i], S).z, 600, 1.2))); st.open = 1; free(); await m.go(at(0, 4.4, S), { say: T.inn, r: 2, icon: '🛖' }); lock();
      bum(at(.9, -.1, S)); st.wig = .1; cam(0, 1.4, 11, S, 2, .2); await stand(-.8, .1, S); await m.nap(500); st.open = 0; st.tongue = 0; hic(); st.spin = 5; cam(0, 1.6, 5.4, S, 2.2, .1); await wiggle(1100, 1.2);
      row.forEach(r => r.remove()); kb.x = at(0).x; kb.z = at(0, .2).z; kb.g.position.set(kb.x, .14, kb.z); { const q = at(-.8, .1); C.tp(q.x, q.z); C.pal.x = q.x + 1.7; C.pal.z = q.z - .2; bum(at(.9, -.1)); } cam(0, 1.6, 5.4, F, 2.2, .1); { const q = at(8.4, 2.4); one.g.position.set(q.x, .14, q.z); one.x = q.x; one.z = q.z; one.y0 = .14; one.g.scale.setScalar(1); one.g.visible = true; }
      await wiggle(500, 1.2); st.spin = 1; { const p = new C.Paint(); beard(p); bd = p.mesh(); const s = 1 / (ps.y || 1); bd.scale.setScalar(s); bd.position.set(0, 1.12, .12); pr.add(bd); }
      cam(0, 4, 14, F, 2, .3); hic(); st.open = 1; blow(6, kb.x, 1.6, kb.z + 2); await stand(-3.4, 6, F, PI * .55); G.sfx('pop'); bum(at(1.6, 5.8)); cam(.4, 4.4, 10.5, F, 1.8, .24); await m.nap(900); const face = setYaw => { C.pal.yaw = setYaw; }; face(0); st.open = .25; G.sfx('win');
      P.anim = 'cheer'; await m.say(T.beard); P.anim = 'idle';
      { const r = put(mat(0), -5.6, 7.8, { shadow: false }); cam(-.6, 4.4, 16, F, 2, .36); free(); await m.go(at(-5.6, 7.8), { r: 1.7, icon: '🕺' }); lock(); m.jump(); await m.nap(300); r.remove(); }
      // chạy ngược: vào lại, ra thành em bé tí hon; rồi một cái bong bóng là lớn lại như cũ
      cam(0, 3.6, 14, F, 2.2, .3); st.open = 1; { bum(at(.2, -.1)); await m.nap(1100); st.open = .25; st.spin = -6; st.wig = 1.2; shave(); pk = .45; await turn(-PI * 2, 900); st.turn = 0; } st.spin = 1; hic(); st.open = 1; bum(at(1.6, 5.8)); cam(-.8, 4.8, 14, F, 1.6, .3); await m.nap(900); face(0); st.open = .25; st.wig = .35;
      C.pal.anim = 'cheer'; free(); await m.go(at(-1, 6.4), { say: T.small, r: 1.9, icon: '✨' }); lock(); m.jump(); blow(6, C.pal.x, .6, C.pal.z); await m.tween(700, u => { pk = .45 + .55 * u + sin(u * PI) * .15; }); pk = 1; pr.scale.copy(ps); C.pal.anim = null; G.sfx('star');

      // kết: ba vật nhảy ra lần lượt: đầu, giữa, cuối; bé đội mũ kho thóc
      one.remove(); cam(0, 3.6, 18, F, 2.4, .36); bum(at(8, 7.4)); await stand(4.6, 7.6, F, 0); face(0); st.open = 1;
      await both(T.all, async () => { for (let i = 0; i < 3; i++) { const q = at(-7 + i * 4.1, 4.6), r = m.prop(A.m[i], kb.x, .8, kb.z + 1.5, { s: .4 }); also(m.tween(500, u => r.g.scale.setScalar(.4 + u * .7))); await r.move(q.x, 0, q.z, 560, 2.4); G.sfx('star'); dance.push(r); } });
      st.open = .4; st.wig = 1; st.hop = 1; P.yaw = 0; m.carry({ build: hat }); C.hero.a && (P.anim = 'cheer'); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); const pf = [0, 1, 2]; for (const i of pf) blow(2, P.x + i * .3, 4.8, P.z); await m.nap(1100);
    },
    lines: () => [...Object.values(T), ...Object.values(R).flatMap(r => [r.w, ...r.n.map(EN)])] });
})();

