// Nhiệm vụ Bean: Đội rửa tay. Gấu Mèo tới ăn bánh mà hai tay toàn bùn: nước, xà phòng, bong bóng, khăn, mỗi lần một bước… và bong bóng to quá, cuốn luôn bạn bay lên!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', FUR = '#a3a9bd', DARK = '#474a63', SNOW = '#fbf8ff', MUD = '#8a5228', PINK = '#ff7fae', BLUE = '#3fa9f5', SUN = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- bong bóng xà phòng trong suốt, viền óng ánh
  let film = null;
  const glass = r => {
    const TH = window.THREE; film = film || new TH.ShaderMaterial({ transparent: true, depthWrite: false,
      vertexShader: 'varying vec3 n,e,w; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); e=normalize(-p.xyz); w=normal; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying vec3 n,e,w; void main(){ float f=1.-abs(dot(normalize(n),normalize(e))); vec3 c=mix(vec3(.55,.86,1.),mix(vec3(1.,.55,.85),vec3(.65,.6,1.),.5+.5*sin(w.y*5.+w.x*3.)),smoothstep(.35,.95,f)); gl_FragColor=vec4(mix(c,vec3(1.),.15),.16+.8*f*f); }' });
    return new TH.Mesh(new TH.SphereGeometry(r, 28, 20), film);
  };
  const shine = (p, r) => { p.ball(-.42 * r, .52 * r, .62 * r, .17 * r, '#ffffff', { seg: 8, flat: 1, sy: 1.2 }); p.ball(-.62 * r, .22 * r, .64 * r, .08 * r, '#ffffff', { seg: 6, flat: 1 }); };
  const bubble = r => p => p.part(0, r + .25, 0, q => shine(q, r), (g, t) => { if (!g.userData.k) { g.userData.k = 1 + Math.random() * 5; g.add(glass(r)); } g.position.y = r + .3 + sin(t * 2.2 + g.userData.k) * .22; g.scale.set(1 + sin(t * 4 + g.userData.k) * .035, 1 - sin(t * 4 + g.userData.k) * .035, 1); });
  const drops = (n, R, r, c = '#5cc4ff') => p => { for (let i = 0; i < n; i++) { const a = i * 2.4, h = 1 - 2 * (i + .5) / n, k = Math.sqrt(1 - h * h); p.ball(cos(a) * k * R, h * R, sin(a) * k * R, r * (1 + (i % 3) * .3), i % 3 ? c : '#d8f3ff', { seg: 6, flat: 1 }); } };

  // ---------- bốn món rửa tay: to, mặt quay về nam
  const tap = p => {                                                            // vòi nước chảy vào thùng gỗ
    p.cyl(0, 0, 0, 1.2, .85, '#d39a58', { seg: 18, r2: 1.4 }); for (const y of [.14, .6]) p.cyl(0, y, 0, 1.27 + y * .17, .12, '#8a5a34', { seg: 18 }); p.cyl(0, .84, 0, 1.28, .04, BLUE, { seg: 18, flat: 1 });
    p.cyl(1.72, 0, 0, .34, .2, '#8d9bb3', { seg: 12 }); p.cyl(1.72, 0, 0, .21, 2.35, '#cfdaea', { seg: 12 }); p.ball(1.72, 2.35, 0, .27, '#cfdaea', { seg: 10 }); p.cyl(1.72, 2.35, 0, .2, 1.75, '#cfdaea', { rz: PI / 2, seg: 12 }); p.ball(0, 2.35, 0, .24, '#cfdaea', { seg: 10 }); p.cyl(0, 1.95, 0, .29, .36, '#8d9bb3', { seg: 12, r2: .22 });
    p.cyl(1.72, 2.5, 0, .09, .3, '#8d9bb3', { seg: 8 }); for (let i = 0; i < 4; i++) p.ball(1.72 + cos(i * PI / 2) * .24, 2.8, sin(i * PI / 2) * .24, .15, '#ff5d6e', { seg: 8 }); p.ball(1.72, 2.8, 0, .16, '#ff5d6e', { seg: 8 });
    p.part(0, .86, 0, q => { q.cyl(0, 0, 0, .24, 1.12, '#4dbdff', { seg: 10, r2: .17, flat: 1 }); for (let i = 0; i < 9; i++) q.ball(cos(i * .7) * (.42 + (i % 2) * .22), .1 + (i % 3) * .1, sin(i * .7) * (.42 + (i % 2) * .22), .13, i % 2 ? '#ffffff' : '#a9e2ff', { seg: 6, flat: 1 }); }, (g, t) => { g.scale.set(1 + sin(t * 19) * .13, 1, 1 + cos(t * 17) * .13); g.rotation.y = t * 2; });
  };
  const soapBar = p => { p.soft(0, 0, 0, 2.1, .75, 1.35, PINK, { b: .3 }); p.ball(0, .72, 0, .72, '#ffc2d8', { seg: 16, sy: .13, sz: .56 }); p.ball(0, .77, 0, .5, PINK, { seg: 14, sy: .13, sz: .5 }); for (const [x, y, z, r] of [[-1, .55, .3, .3], [-.8, .82, -.1, .26], [-1.1, .3, .55, .2], [1, .62, -.2, .28], [.85, .85, .15, .2]]) { p.ball(x, y, z, r, '#ffffff', { seg: 8, flat: 1 }); } };
  const soap = p => { p.part(0, .95, 0, q => { soapBar(q); }, (g, t) => { g.scale.setScalar(1.3); g.rotation.x = .72; g.rotation.z = sin(t * 2) * .09; g.position.y = .95 + sin(t * 2.6) * .1; }); for (const [x, y, r] of [[-.9, 2.75, .36], [.1, 3.2, .48], [1, 2.7, .3]]) p.part(x, y, 0, q => shine(q, r), (g, t) => { if (!g.userData.k) { g.userData.k = 1; g.add(glass(r)); } g.position.y = y + sin(t * 2 + x * 3) * .16; }); };
  const cloth = (p, a, b) => { p.box(0, -1.75, .12, 1.75, 1.8, .1, a); p.box(0, -1.1, -.12, 1.75, 1.15, .1, a); p.box(0, 0, 0, 1.75, .13, .34, a); for (const y of [-1.5, -1.12]) p.box(0, y, .13, 1.77, .2, .11, b); for (let i = 0; i < 8; i++) p.box(-.77 + i * .22, -1.95, .12, .1, .22, .08, b); };
  const towel = (a = '#ffcf3d', b = '#ffffff') => p => {                        // khăn vắt trên giá gỗ
    for (const s of [-1, 1]) { p.cyl(s * 1.15, 0, 0, .13, 2.6, '#a06a3c', { seg: 8 }); p.box(s * 1.15, 0, 0, .26, .16, 1.1, '#8a5a34'); p.ball(s * 1.15, 2.65, 0, .2, '#ff7a6b', { seg: 8 }); } p.cyl(1.15, 2.35, 0, .1, 2.3, '#a06a3c', { rz: PI / 2, seg: 8 });
    p.part(0, 2.42, 0, q => cloth(q, a, b), (g, t) => { g.rotation.x = sin(t * 2.4) * .1; });
  };
  const THING = {
    banana: { t: EN('A banana.'), b: p => { for (const [z, y] of [[-.24, .22], [.24, 0]]) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * 1.05, 1.35 + y - cos(a) * .95, z, .37 - Math.abs(i - 4) * .05, i % 8 ? '#ffd21a' : '#7a5a2f', { seg: 8 }); } } },
    duck: { t: EN('A duck.'), b: p => { p.ball(0, .72, -.1, .85, SUN, { seg: 14, sy: .78, sz: 1.15 }); p.cone(0, .9, -.95, .3, .6, SUN, { seg: 7, rx: -.9 }); p.ball(0, 1.72, .35, .6, SUN, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .78, .85, -.1, .4, '#ffbe1f', { seg: 8, sy: .7, sz: 1.3 }); p.ball(s * .25, 1.85, .87, .1, INK, { seg: 7 }); p.ball(s * .25 + .03, 1.89, .95, .04, '#ffffff', { seg: 5 }); } p.ball(0, 1.6, .98, .26, '#ff8a2b', { seg: 9, sy: .4, sz: 1.1 }); } },
    sock: { t: EN('A sock.'), b: p => { p.cyl(-.25, .55, 0, .46, 1.5, '#7ed957', { seg: 14 }); p.ball(-.25, .5, 0, .5, '#7ed957', { seg: 12 }); p.ball(.25, .42, 0, .46, '#7ed957', { seg: 12 }); p.ball(.68, .4, 0, .44, '#ff5d6e', { seg: 12 }); for (const y of [.95, 1.35]) p.cyl(-.25, y, 0, .48, .2, '#ffffff', { seg: 14 }); p.cyl(-.25, 1.85, 0, .56, .36, '#ff5d6e', { seg: 14 }); p.cyl(-.25, 2.19, 0, .42, .04, INK, { seg: 12, flat: 1 }); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1.1, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .66, 1.1, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .7, .26, SUN, { seg: 16 }); } },
  };
  const cookie = p => { p.cyl(0, 0, 0, 1, .3, '#d9964a', { seg: 20, r2: .92, rx: PI / 2 }); for (const [x, y] of [[.1, .55], [-.5, .3], [.5, .1], [-.1, -.05], [-.55, -.35], [.2, -.55], [.62, -.38]]) p.ball(x, y, .3, .15, '#5a321c', { seg: 7, sz: .6 }); };

  // ---------- Gấu Mèo: mặt nạ đen, đuôi khoanh, cao khoảng 3; hai tay làm riêng để đổi bùn, bọt, sạch
  const raccoon = p => {
    for (let i = 0; i < 7; i++) p.ball(-.62 - i * .2 - (i > 4 ? -.1 * (i - 4) : 0), .5 + i * .26, -.55 - i * .02, .3 + (i < 5 ? i * .025 : .06 - (i - 5) * .1), i % 2 ? DARK : FUR, { seg: 9 });
    for (const s of [-1, 1]) { p.cyl(s * .38, .1, 0, .27, .5, DARK, { seg: 10 }); p.ball(s * .4, .16, .22, .32, DARK, { seg: 9, sy: .55, sz: 1.4 }); }
    p.ball(0, 1.05, 0, .82, FUR, { seg: 16, sy: 1.02 }); p.ball(0, 1, .32, .62, SNOW, { seg: 12, sy: 1.02 });
    p.ball(0, 2.2, .1, .92, FUR, { seg: 18, sy: .84 });
    for (const s of [-1, 1]) {
      p.ball(s * .62, 2.88, 0, .3, DARK, { seg: 10, sz: .6 }); p.ball(s * .62, 2.87, .12, .18, '#ffb9cb', { seg: 8, sz: .6 }); p.ball(s * .7, 1.95, .28, .36, SNOW, { seg: 9, sy: .7 });
      p.ball(s * .38, 2.2, .62, .36, DARK, { seg: 11, sy: .78, sz: .8, rz: s * .35 }); p.ball(s * .4, 2.56, .68, .27, SNOW, { seg: 9, sy: .38, sz: .7, rz: -s * .2 });
      p.ball(s * .34, 2.24, .87, .15, '#ffffff', { seg: 10, sz: .6 }); p.ball(s * .33, 2.24, .955, .092, INK, { seg: 8 }); p.ball(s * .33 + .03, 2.28, 1.03, .035, '#ffffff', { seg: 5 });
    }
    p.ball(0, 1.95, .84, .34, SNOW, { seg: 11, sy: .74 }); p.ball(0, 2.06, 1.16, .13, INK, { seg: 9, sy: .75 }); p.ball(0, 1.78, 1.1, .11, '#e0526c', { seg: 8, sy: .8 });
  };
  const paw = (p, s, fur, pad, plump = 1) => { p.ball(0, 0, 0, .5, fur, { seg: 12, sz: .5 }); for (const a of [-.62, -.2, .2, .62]) { p.ball(sin(a) * .62, cos(a) * .62, 0, .19 * plump, fur, { seg: 8, sy: 1.25, rz: -a }); if (pad) p.ball(sin(a) * .64, cos(a) * .66, .13, .1, pad, { seg: 7 }); } p.ball(-s * .52, .06, .02, .18 * plump, fur, { seg: 8, sy: 1.2, rz: s * 1.1 }); if (pad) p.ball(0, -.04, .19, .27, pad, { seg: 10, sz: .4 }); };
  const star = (p, x, y, z, r) => { for (let i = 0; i < 4; i++) p.cone(x, y, z, r * .24, r, '#fff07a', { seg: 4, rz: i * PI / 2, flat: 1 }); p.ball(x, y, z, r * .24, '#ffffff', { seg: 6, flat: 1 }); };
  const HAND = {
    mud: s => p => { paw(p, s, MUD, null, 1.4); p.ball(0, .02, .04, .62, MUD, { seg: 14, sz: .5 }); for (const [x, y, r] of [[-.16, .08, .2], [.24, -.16, .15], [.14, .3, .12]]) p.ball(x, y, .27, r, '#a06a3c', { seg: 9, sz: .4 }); for (const [x, h] of [[-.22, .28], [.2, .46]]) { p.cyl(x, -.3 - h, .08, .08, h, MUD, { seg: 7 }); p.ball(x, -.3 - h, .08, .13, MUD, { seg: 7 }); } },
    wet: s => p => { paw(p, s, '#5c607c', '#ffb0c4'); for (const [x, y, r] of [[-.2, .12, .15], [.2, -.2, .13], [.38, .5, .1]]) p.ball(x, y, .26, r, '#9a6a42', { seg: 7, sz: .5 }); drops(11, .68, .09)(p); },
    rinse: s => p => { paw(p, s, '#5c607c', '#ff9dbb'); drops(11, .68, .09)(p); },
    foam: s => p => { paw(p, s, '#5c607c', '#ffb0c4'); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * .72; p.ball(cos(a) * r, sin(a) * r + .1, .2 + (i % 3) * .07, .21 + (i % 4) * .035, i % 4 ? '#ffffff' : '#d6eeff', { seg: 8, flat: 1 }); } },
    clean: s => p => { paw(p, s, '#5c607c', '#ff9dbb'); star(p, s * .72, .62, .3, .42); star(p, -s * .62, -.42, .3, .3); star(p, -s * .3, 1.02, .3, .26); },
  };

  const T = {
    greet: 'Con chạy ra chào bạn Gấu Mèo nhé!', dirty: EN('Dirty hands!'), water: EN('Where is the water?'), wet: EN('Water! Splash, splash!'),
    post: 'Xà phòng còn ở bưu điện. Con tới lấy nhé!', soap: EN('Where is the soap?'), soapY: EN('The soap!'), home: 'Con đội xà phòng về cho bạn nhé!',
    rub: EN('Rub, rub, rub!'), pop: EN('Pop the bubbles!'), fly: 'Ối! Bong bóng cuốn Gấu Mèo bay lên rồi!', big: EN('Pop the big bubble!'), rain: 'Ào! Nước rửa trôi hết xà phòng rồi!',
    towels: EN('Find the towels!'), towel: EN('A towel!'), clean: EN('Clean hands!'), five: EN('High five!'), crown: 'Tặng con vương miện bong bóng nè!', no: EN('A towel.'),
  };

  C.mission({ id: 'bruatay', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Đội rửa tay', icon: '🧼', giver: 'nhome', levels: 1, total: 4,
    story: h => [`${h} ơi, Gấu Mèo tới ăn bánh quy!`, 'Mà tay bạn toàn bùn. Con rửa giúp bạn nhé?'], end: 'Tay sạch rồi, mình ăn bánh thôi! Bà cám ơn con!',
    steps: async m => {
      const TH = window.THREE, P = C.player, H = C.blocks.home, O = C.blocks.post, at = (x, z) => ({ x: H.x + x, z: H.z + z }), S = 1.25, granny = C.who('nhome');
      const walk = async (x, z) => { const q = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const lock = () => { if (!P.frozen) C.freeze(true); }, bum = q => { C.pal.spot = q; }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, view = (x, z, y, dist, pitch) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch });
      m.clean(() => { bum(null); if (granny) { granny.x = granny.home.x; granny.z = granny.home.z; granny.yaw = granny.home.yaw; } });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, splash = () => { if (G.BK && G.BK.noise) G.BK.noise(.7, 1400, .12); };

      // ---- Gấu Mèo và hai bàn tay biết đổi
      const home = at(0, .6), body = m.prop(raccoon, home.x, 0, home.z, { s: S, sr: 1.7 }), up = new TH.Vector3(0, 1, 0), v = new TH.Vector3(), V = (x, y, z) => new TH.Vector3(x, y, z);
      const paint = f => { const p = new C.Paint(); f(p); return p.mesh(); };
      const arms = [-1, 1].map(s => { const arm = paint(p => p.cyl(0, 0, 0, .2, 1, FUR, { seg: 9, r2: .17 })), hand = new TH.Group(), looks = {}; for (const k in HAND) { looks[k] = paint(HAND[k](s)); looks[k].visible = k === 'mud'; hand.add(looks[k]); } const from = V(s * .66, 1.45, .15), pos = V(s * 1.5, 2.1, .6); hand.scale.setScalar(1.12); arm.position.copy(from); body.g.add(arm, hand); return { s, arm, hand, looks, from, pos }; });
      const mode = { k: 'up' }, wear = k => arms.forEach(a => { for (const j in a.looks) a.looks[j].visible = j === k; });
      const POSE = {
        up: (s, t) => [s * 1.62, 2 + sin(t * 3 + s) * .12, .6], dip: (s, t) => [s * .42, 1.12 + sin(t * 8 + s) * .1, 1.55], rub: (s, t) => [s * (.36 + sin(t * 11) * .1), 1.3 + s * sin(t * 11) * .16, 1.25],
        cheer: (s, t) => [s * 1.5, 2.6 + sin(t * 9 + s) * .2, .5], float: (s, t) => [s * 1.05, 2 + sin(t * 9 + s) * .18, .75], five: (s, t) => (s > 0 ? [1.72, 1.55, .75] : [-1.62, 2.1 + sin(t * 3) * .1, .6]), eat: (s, t) => [s * 1.05, 1.15 + sin(t * 9) * .08, 1.05],
      };
      // ---- bong bóng nhỏ bay lên: theo sau bánh xà phòng, hoặc từ hai bàn tay đầy bọt
      const puffs = Array.from({ length: 12 }, () => { const r = .24 + Math.random() * .24, q = m.prop(p => shine(p, r), H.x, -20, H.z, { shadow: false }); q.g.add(glass(r)); q.t = 9; return q; }); let puff = null, next = 0, turn = 0, last = C.now;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t; if (mode.free) { body.g.rotation.z = sin(t * 2.2) * .22; } else { body.g.rotation.z = sin(t * 1.6) * .03; body.g.position.y = .14 + (mode.k === 'cheer' ? Math.abs(sin(t * 6)) * .5 : 0); }
        arms.forEach(a => { const q = POSE[mode.k](a.s, t); a.pos.lerp(v.set(...q), 1 - Math.exp(-dt * 9)); a.hand.position.copy(a.pos); a.hand.rotation.z = mode.k === 'up' ? -a.s * .25 + sin(t * 4 + a.s) * .12 : mode.k === 'rub' ? a.s * .5 : 0; v.copy(a.pos).sub(a.from); const L = v.length(); a.arm.scale.set(1, L, 1); a.arm.quaternion.setFromUnitVectors(up, v.normalize()); });
        if (puff && t > next) { next = t + .28; const b = puffs[turn++ % 12], q = puff(); b.t = 0; b.g.position.set(q.x + sin(turn * 2.4) * .5, q.y, q.z + .2); }
        puffs.forEach((b, i) => { b.t += dt; if (b.t > 2.4) { b.g.position.y = -20; return; } b.g.position.y += dt * 1.5; b.g.position.x += sin(t * 3 + i) * dt * .6; b.g.scale.setScalar(Math.min(1, b.t * 4) * Math.min(1, (2.4 - b.t) * 5)); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const burst = (x, y, z, n, R, r) => { const q = m.prop(drops(n, 1, r / R), x, y, z, { shadow: false, s: .2 }); G.sfx('pop'); return m.tween(480, u => q.g.scale.setScalar(R * (.3 + .7 * u))).then(() => q.remove()); };
      const names = G.shuffle(Object.keys(THING)), two = names[0], three = names.filter(k => k !== two), odd = k => ({ ok: false, k, build: THING[k].b }), told = o => (o.k ? THING[o.k].t : T.no);

      // bé hay chạm thẳng vào bạn, vào bong bóng hay vào biểu tượng: chạm đâu cũng đi tới đúng chỗ, không chạy lạc ra sau nhà
      const reach = async (q, o, [x, z, h, px]) => { const fn = () => { G.sfx('tap'); C.walkTo(q.x, q.z); }; C.W.taps = [{ x: H.x + x, z: H.z + z, h, px, fn }, { x: q.x, z: q.z, h: 5.2, px: 90, fn }]; await m.go(q, o); C.W.taps = null; };

      // mở: chạy ra gặp Gấu Mèo, hai tay toàn bùn
      await reach(at(0, 4.2), { say: T.greet, r: 2.6, icon: '🦝' }, [0, .6, 2.4, 120]); lock(); bum(at(6.6, 1.8)); view(.4, 1.6, 2.2, 11.5, .3); await walk(3.6, 3.4); P.yaw = -1.9; note(300, .3, 'square', .06, 170); await m.say(T.dirty);

      // 1. nước
      bum(null); await m.choose({ key: 'where-water', label: 'Where is the water?', at: 'home', gap: 9.6, options: [{ ok: true, build: tap }, { ok: false, build: towel() }], ask: T.water, explain: told, shot: { ...at(0, 3.6), y: 2, dist: 18, pitch: .42 } });
      lock(); const tub = m.prop(tap, P.x, 0, P.z, { sr: 1.4 }), tz = at(0, 2.75); bum(at(6.6, 1.8)); view(.3, 1.8, 2, 11.5, .32); await Promise.all([tub.move(tz.x, 0, tz.z, 900, 2.6), walk(4.4, 4)]); P.yaw = -1.9; G.sfx('pop');
      mode.k = 'dip'; splash(); await m.nap(500); burst(tz.x, 1.7, tz.z, 16, 1.7, .17).catch(() => {}); const w = m.say(T.wet); w.catch(() => {}); await m.nap(450); wear('wet'); splash(); burst(tz.x, 1.7, tz.z, 16, 2.1, .17).catch(() => {}); await w; mode.k = 'up';

      // 2. xà phòng gửi ở bưu điện, đội về nhà, bong bóng bay theo
      free(); await m.go('post', { say: T.post, icon: '🧼' });
      await m.choose({ key: 'where-soap', label: 'Where is the soap?', at: 'post', gap: 7.6, options: [{ ok: true, build: soap }, odd(two)], ask: T.soap, explain: told, after: T.soapY });
      m.carry({ build: p => p.at(0, 0, 0, 0, soapBar, .85) }); puff = () => ({ x: P.x - sin(P.yaw) * .8, y: 3.4, z: P.z - cos(P.yaw) * .8 }); G.sfx('star');
      await reach(at(0, 6), { say: T.home, icon: '🦝' }, [0, .6, 2.4, 120]);
      lock(); tub.remove(); bum(at(6.6, 1.8)); view(.3, 1.8, 2.2, 11.5, .3); await walk(3.8, 3.8); P.yaw = -1.9; m.carry(null); puff = null; mode.k = 'rub'; const bar = m.prop(soapBar, P.x, 2.6, P.z, { s: .8, shadow: false }), hz = at(0, .6 + 1.5 * S); await Promise.all([bar.move(hz.x, 1.5, hz.z, 800, 1.6), m.tween(800, u => bar.g.scale.setScalar(.8 - .35 * u))]); G.sfx('pop');
      wear('foam'); puff = () => ({ x: H.x + sin(C.now * 5) * .7, y: 2.1, z: hz.z + .3 }); const rb = m.tween(1700, u => { bar.g.position.x = H.x + sin(u * 22) * .4; bar.g.rotation.y = u * 6; }); rb.catch(() => {}); await m.say(T.rub); await rb; bar.remove(); mode.k = 'up';

      // 3. bụp bụp, làm vỡ bong bóng
      bum(null); await m.collect({ key: 'pop-bubbles', label: 'Pop the bubbles', at: 'home', spots: [[-7.4, 5.2], [-3.4, 8.2], [3.6, 8.2], [7.4, 5.2]].map(a => at(...a)), items: [0, 1, 2].map(() => ({ ok: true, build: bubble(1.2) })).concat(odd(three[0])), ask: T.pop, explain: told, found: () => { burst(P.x, 1.8, P.z, 14, 2.2, .2).catch(() => {}); C.jump(); } });
      // bất ngờ: bong bóng khổng lồ cuốn Gấu Mèo bay lên
      lock(); puff = null; bum(at(7.6, 3.4)); view(0, 2.6, 3.4, 16, .24); await walk(-6.6, 7.6); P.yaw = 2.4; const RR = 3.05, orb = m.prop(p => shine(p, RR), home.x, 1.75 * S, home.z + .2, { shadow: false, s: .02 }); orb.g.add(glass(RR)); note(260, 1, 'sine', .12, 640);
      await m.tween(1100, u => orb.g.scale.setScalar(.02 + .98 * u)); mode.k = 'float'; mode.free = true; const lift = at(0, 1.2), rise = Promise.all([orb.move(lift.x, 1.75 * S + 1.5, lift.z + .2, 1500), body.move(lift.x, 1.5, lift.z, 1500)]); rise.catch(() => {}); await m.say(T.fly); await rise;
      const bob = t => { const y = sin(t * 2) * .22; body.g.position.y = 1.64 + y; orb.g.position.y = 1.75 * S + 1.64 + y; orb.g.scale.set(1 + sin(t * 3) * .025, 1 - sin(t * 3) * .025, 1); }; C.W.ticks.add(bob); const calm = () => C.W.ticks.delete(bob); m.clean(calm);
      while (P.frozen) C.freeze(false); await reach(at(-4.5, 2.8), { say: T.big, r: 1.7, icon: '👆' }, [0, 1.2, 3.8, 180]); lock(); P.yaw = PI / 2; C.jump(); await m.nap(260); calm(); orb.remove(); splash(); burst(lift.x, 4, lift.z, 30, 4.2, .24).catch(() => {});
      wear('rinse'); const rain = m.prop(p => { for (let i = 0; i < 46; i++) { const x = ((i * 37) % 46) / 46 * 9 - 4.5, y = (i * 7 % 23) * .3, z = (i * 17 % 29) / 29 * 4 - 1; p.ball(x, y, z, .15, '#5cc4ff', { seg: 6, flat: 1 }); p.cone(x, y + .08, z, .12, .34, '#5cc4ff', { seg: 6, flat: 1 }); } }, lift.x, 5.5, lift.z, { shadow: false }); rain.move(lift.x, -8, lift.z, 1500).then(() => rain.remove()).catch(() => {});
      await body.move(lift.x, 0, lift.z, 450); mode.free = false; mode.k = 'up'; G.sfx('pop'); await m.say(T.rain);

      // 4. hai chiếc khăn: một chiếc lau tay, một chiếc quấn lên đầu
      let got = 0; const KH = [['#ffcf3d', '#ffffff'], ['#4fb0f0', '#ffffff']], fold = ([a, b]) => p => { p.soft(0, 0, 0, 1.5, .32, .95, a, { b: .12 }); p.box(.3, .02, 0, .25, .33, .97, b); }; let wipe = null; bum(null);
      await m.collect({ key: 'find-towels', label: 'Find the towels', at: 'home', spots: [[-6.8, 5.6], [0, 7.2], [6.8, 5.6]].map(a => at(...a)), items: KH.map((c, i) => ({ ok: true, i, build: towel(...c) })).concat(odd(three[1])), ask: T.towels, explain: told, found: async o => {
        const f = m.prop(fold(KH[o.i]), P.x, 2.4, P.z, { shadow: false }), first = !got++, say = m.say(T.towel); say.catch(() => {}); G.sfx('star'); await f.move(lift.x, first ? 1.6 : 2.86 * S, lift.z + (first ? 1.75 : .1), 800, 2.4); G.sfx('pop'); if (first) { wipe = f; mode.k = 'rub'; } else { f.remove(); const [a, b] = KH[o.i], hat = paint(p => { for (let i = 0; i < 9; i++) p.ball(cos(i * .698) * .56, 2.82, sin(i * .698) * .5 + .1, .3, i % 3 ? a : b, { seg: 8 }); p.ball(0, 3.05, .1, .55, a, { seg: 12, sy: .75 }); p.ball(.1, 3.45, .1, .28, b, { seg: 9 }); }); body.g.add(hat); } await say; } });
      lock(); bum(at(5.6, 2)); view(.3, 1.9, 2.4, 11.5, .28); await walk(-4, 4.2); P.yaw = 1.9; const x0 = wipe.g.position.x; await m.tween(1100, u => { wipe.g.position.x = x0 + sin(u * 20) * .45; }); wipe.remove(); wear('clean'); mode.k = 'up'; G.sfx('star'); await m.say(T.clean);

      // kết: đập tay, bánh quy khổng lồ, vương miện bong bóng
      mode.k = 'five'; while (P.frozen) C.freeze(false); view(0, 2.4, 2.2, 14, .32); const mt = at(3.5, 3); await reach(mt, { say: T.five, r: 1.6, icon: '✋' }, [0, .6, 2.4, 190]); lock(); await walk(3.4, 2.7); P.yaw = -PI / 2; m.play('cheer', 900).catch(() => {}); G.sfx('star'); burst(H.x + 2.4, 2.4, H.z + 2.4, 14, 1.6, .16).catch(() => {}); await m.nap(700);
      const plate = m.prop(p => { p.cyl(0, 0, 0, .5, .9, '#a06a3c', { seg: 12 }); p.cyl(0, .85, 0, 1.9, .16, '#ffffff', { seg: 22 }); for (const x of [-.95, 0, .95]) p.at(x, 1.85, x ? 0 : .35, 0, cookie, .85); }, H.x - 4.6, 9, H.z + 1.8, { sr: 1.6 }), gz = at(-8, 2.6); C.npcTo('nhome', gz.x, gz.z, 6); bum(at(6.2, 3.4)); view(-1, 2, 2.6, 17, .28);
      await Promise.all([plate.move(H.x - 4.6, 0, H.z + 1.8, 800), walk(2.9, 4.6)]); P.yaw = 0; G.sfx('pop'); const bite = m.prop(cookie, H.x - 4.6, 2, H.z + 2.2, { s: .8, shadow: false }); mode.k = 'eat'; await bite.move(lift.x, 1.55, lift.z + 1.75, 700, 1.6);
      puff = () => ({ x: P.x, y: 4, z: P.z }); m.carry({ build: p => { p.cyl(0, 0, 0, .62, .24, SUN, { seg: 18 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(cos(a) * .6, .42 + (i % 2) * .1, sin(a) * .6, .24, ['#bfeaff', '#ffc2e0'][i % 2], { seg: 10 }); p.ball(cos(a) * .6 - .07, .5 + (i % 2) * .1, sin(a) * .6 + .2, .06, '#ffffff', { seg: 5 }); } p.ball(0, .8, 0, .4, '#d9f3ff', { seg: 12 }); p.ball(-.13, .95, .32, .09, '#ffffff', { seg: 6 }); } }); G.sfx('win'); await m.say(T.crown);
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Bé tên lửa tập bay. Dạy bé tên lửa bay lên (mây dính thành tóc xoăn), hứng sao rơi xuống cho bạn ăn, ăn no bay nhanh quá cắm đầu xuống đất,
// đi tìm cô Rùa dạy bay chậm, rồi cả nhà lên trời sao. Mà tên lửa khổng lồ trong sân hoá ra là… mẹ của bé!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GOLD = '#ffcf33', RED = '#ff5a4f', pick = a => a[Math.floor(Math.random() * a.length)];
  const lathe = (p, y, pts, c, o = {}) => p.raw(new p.T.LatheGeometry(pts.map(a => new p.T.Vector2(...a)), o.seg || 18), 0, y, 0, 1, 1, 1, c, o);
  const plate = (p, pts, d, c, x, y, z, o) => p.raw(new p.T.ExtrudeGeometry(new p.T.Shape(pts.map(a => new p.T.Vector2(...a))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), x, y, z, 1, 1, 1, c, o);
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 9 }); p.ball(s * dx + r * .3, y + r * .38, z + r * .75, r * .4, '#ffffff', { seg: 6 }); } };
  const grin = (p, y, z, r, k = .05) => p.raw(new p.T.TorusGeometry(r, k, 5, 10, PI), 0, y, z, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });

  // ---------- ngôi sao biết cười, vẽ quanh TÂM
  const star = (p, r = .85, c = '#ffd21f') => { plate(p, Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * .56 : r; return [cos(a) * k, sin(a) * k]; }), r * .45, c, 0, 0, 0, { top: '#ffec80', flat: 1 }); eyes(p, r * .08, r * .25, r * .22, r * .11); grin(p, -r * .08, r * .24, r * .14, r * .035); for (const s of [-1, 1]) p.ball(s * r * .42, -r * .08, r * .22, r * .09, '#ff9f7a', { seg: 6, sz: .4 }); };
  const chute = (p, y, r = 1.15) => { p.raw(new p.T.SphereGeometry(r, 16, 6, 0, 2 * PI, 0, PI / 2), 0, y, 0, 1, .8, 1, '#ff6fa5', { top: '#ffd0e2' }); p.cyl(0, y - .06, 0, r, .1, '#ffffff', { seg: 16 }); for (const s of [-1, 1]) p.cyl(s * r * .48, y - 1, 0, .035, 1.08, '#6b5a8a', { seg: 4, rz: -s * .42 }); };
  const balloon = (p, y) => { p.ball(0, y, 0, .85, '#4a9bff', { seg: 14, sy: 1.12 }); p.ball(-.3, y + .35, .6, .16, '#ffffff', { seg: 6 }); p.cone(0, y - 1.1, 0, .16, .2, '#4a9bff', { seg: 6 }); p.cyl(0, y - 1.75, 0, .035, .75, '#6b5a8a', { seg: 4 }); };
  const arrow = (p, up) => plate(p, [[-.45, 0], [.45, 0], [.45, 2], [1.15, 2], [0, 3.5], [-1.15, 2], [-.45, 2]].map(([x, y]) => [x, up ? y : 3.5 - y]), .22, GOLD, 0, .5, -1.15, { flat: 1 });

  // ---------- bé tên lửa: cao khoảng 3, mặt quay về nam, gốc ở chân. st.fire: độ to của lửa
  const beep = (p, st, c = RED) => {
    for (let i = 0; i < 4; i++) p.at(0, 0, 0, PI / 4 + i * PI / 2, q => { plate(q, [[.55, .5], [.85, 1.35], [1.25, 1.1], [1.62, .45], [1.62, 0], [1.3, 0], [1.1, .35]], .2, c, 0, 0, 0); q.ball(1.46, .08, 0, .2, GOLD, { seg: 7 }); });
    p.cyl(0, .16, 0, .62, .34, '#7c89a8', { seg: 14, r2: .5 }); lathe(p, .42, [[.4, 0], [.82, .2], [1.04, .75], [1.04, 1.25], [.86, 1.75]], '#ffffff'); lathe(p, 2.12, [[.9, 0], [.9, .16]], GOLD); lathe(p, 2.26, [[.86, 0], [.66, .4], [.36, .72], [0, .88]], c); p.ball(0, 3.2, 0, .17, GOLD, { seg: 8 });
    eyes(p, 1.52, .96, .36, .19); for (const s of [-1, 1]) p.ball(s * .66, 1.2, .74, .16, '#ff9fb2', { seg: 7, sz: .5 }); grin(p, 1.24, 1.02, .2, .055);
    p.part(0, .2, 0, q => { q.cone(0, 0, 0, .52, 1.5, '#ff8a1f', { seg: 10, rx: PI, flat: 1 }); q.cone(0, .02, 0, .32, 1, '#fff06a', { seg: 8, rx: PI, flat: 1 }); }, (g, t) => { const f = st.fire || 0; g.visible = f > .02; g.scale.set(.7 + f * .3, Math.max(.01, f * (.85 + sin(t * 38) * .2)), .7 + f * .3); });
  };
  const curls = p => { for (let i = 0; i < 16; i++) { const a = i * 2.4, h = i / 15; p.ball(cos(a) * .82 * (1 - h * .75), 2.42 + h * .95, sin(a) * .8 * (1 - h * .75) - .05, .42, i % 2 ? '#ffffff' : '#dcecff', { seg: 8 }); } };
  // tên lửa con làm mẫu trên bệ: lên thì phụt lửa, xuống thì bung dù
  const demo = up => p => { arrow(p, up); p.part(0, .2, 0, q => { if (up) { q.cone(0, .15, 0, .36, .8, '#ff8a1f', { seg: 8, rx: PI, flat: 1 }); q.cone(0, .16, 0, .2, .5, '#fff06a', { seg: 7, rx: PI, flat: 1 }); } else q.at(0, 0, 0, 0, r => chute(r, 2.75, 1.05)); q.at(0, 0, 0, 0, r => { for (let i = 0; i < 3; i++) r.at(0, 0, 0, PI / 2 + i * 2.094, w => plate(w, [[.3, .3], [.45, .8], [.85, .3], [.85, 0]], .14, RED, 0, 0, 0)); r.cyl(0, .15, 0, .45, 1.1, '#ffffff', { seg: 12 }); r.cone(0, 1.25, 0, .47, .75, RED, { seg: 12 }); r.cyl(0, .8, .38, .2, .1, '#5fc9f3', { seg: 10, rx: PI / 2 }); }); }, (g, t) => { const u = (t * (up ? .55 : .4)) % 1; g.position.y = up ? .5 + u * u * 3.2 : 3.3 - u * 3; g.scale.setScalar(Math.max(.01, Math.min(1, u * 9, (1 - u) * 9))); g.rotation.z = up ? 0 : sin(t * 2.6) * .12; }); };
  const falling = (up, ph) => p => p.part(0, 0, 0, q => { star(q, .92); if (up) balloon(q, 2.55); else chute(q, 1.55); }, (g, t) => { const u = (t * .3 + ph) % 1; g.position.y = up ? 1 + u * 3 : 4 - u * 3; g.scale.setScalar(Math.max(.01, Math.min(1, u * 9, (1 - u) * 9))); g.rotation.z = sin(t * 2.2 + ph * 6) * .14; });

  // ---------- cô Rùa và bạn Thỏ
  const turtle = p => {
    for (const s of [-1, 1]) for (const z of [-.5, .5]) p.ball(s * .62, .2, z, .26, '#8fd45e', { seg: 8, sy: .85 }); p.ball(0, .42, 0, .86, '#ffe3a0', { seg: 14, sy: .4 }); p.ball(0, .5, 0, .9, '#2f9e6e', { seg: 16, sy: .85 });
    for (const [a, h] of [[0, 1.2], [.2, .9], [1.46, .9], [2.7, .9], [3.95, .9], [5.2, .9]]) { const r = h > 1 ? 0 : .66; p.ball(sin(a) * r, h, cos(a) * r, .25, '#8be0a8', { seg: 7, sy: .5 }); }
    p.cyl(0, .5, .8, .22, .6, '#8fd45e', { seg: 9, rx: .35 }); p.ball(0, 1.25, 1.08, .48, '#8fd45e', { seg: 13 }); eyes(p, 1.36, 1.48, .2, .1); grin(p, 1.16, 1.53, .12, .035); for (const s of [-1, 1]) { p.ball(s * .34, 1.16, 1.4, .09, '#ff9fb2', { seg: 6, sz: .5 }); p.ring(s * .2, 1.36, 1.55, .17, .028, '#7a4a2b', { seg: 12 }); } p.cone(0, .4, -.8, .14, .4, '#8fd45e', { seg: 6, rx: -1.8 });
  };
  const rabbit = p => {
    const W = '#fdf6f0'; for (const s of [-1, 1]) { p.ball(s * .3, .2, .55, .19, W, { seg: 7, sz: 1.8 }); p.ball(s * .34, .2, -.6, .22, W, { seg: 7, sz: 1.9 }); p.ball(s * .22, 1.75, .3, .15, W, { seg: 8, sy: 3.1, rx: -.75 }); p.ball(s * .22, 1.78, .38, .085, '#ffb3c4', { seg: 7, sy: 3.6, rx: -.75 }); }
    p.ball(0, .68, -.1, .54, W, { seg: 12, sz: 1.45 }); p.ball(0, .85, -.95, .24, '#ffffff', { seg: 7 }); p.ball(0, 1.12, .72, .47, W, { seg: 12 }); eyes(p, 1.22, 1.1, .2, .1); p.ball(0, 1.06, 1.18, .075, '#ff7f9f', { seg: 6 }); p.cyl(0, .72, .5, .43, .16, '#ff5a4f', { seg: 12, rx: .9 });
    for (const [x, y, l] of [[-.55, .5, 1.1], [.55, .8, 1.3], [0, 1.25, .9]]) p.box(x, y, -1.5 - l / 2, .1, .1, l, '#ffffff', { flat: 1 });
  };
  const round = (f, r, w, hop) => p => p.part(0, .1, 0, q => q.at(0, 0, 0, 0, f, .82), (g, t) => { const a = t * w; g.position.set(cos(a) * r, .12 + (hop ? Math.abs(sin(t * 11)) * .45 : Math.abs(sin(t * 1.6)) * .05), sin(a) * r); g.rotation.y = -a; });
  const umbrella = p => { p.cyl(0, 0, 0, .06, 2.1, '#7a4a2b', { seg: 6 }); for (let i = 0; i < 8; i++) p.raw(new p.T.SphereGeometry(1.9, 4, 6, i * PI / 4, PI / 4, 0, PI / 2), 0, 1.6, 0, 1, .55, 1, i % 2 ? '#ffffff' : '#ff6fa5'); p.ball(0, 2.7, 0, .13, GOLD, { seg: 7 }); };
  const heart = p => { for (const s of [-1, 1]) p.ball(s * .3, .25, 0, .42, '#ff5d8f', { seg: 9, sz: .6 }); p.cone(0, .12, 0, .66, .85, '#ff5d8f', { seg: 12, rx: PI }); };

  const T = {
    up: EN('Which one goes up?'), noUp: EN('It goes down.'), up3: EN('Up, up, up!'), hair: 'Hi hi! Mây dính thành tóc xoăn rồi!',
    eat: 'Bé tên lửa đói rồi. Bạn ấy thích ăn sao lắm.', down: EN('Catch the stars coming down!'), noDown: EN('It goes up.'), one: EN('Down!'), fast3: EN('Yum! Fast, fast, fast!'), oops: 'Ối! Bay nhanh quá, cắm đầu rồi!',
    ride: 'Mình đi tìm cô Rùa dạy bay chậm nhé.', fast: EN('Go fast!'), slow: EN('Who is slow?'), noSlow: EN('The rabbit is fast.'), slow3: EN('Slow, slow, slow.'), back: 'Cô Rùa ngồi trên đầu con đó. Mình về nhé.',
    board: 'Con lên tên lửa bay cùng bạn nhé!', tap: EN('Tap to go fast!'), land: EN('Down, down. Slow, slow.'), mum: 'A! Tên lửa to mở mắt! Mẹ của bé đó!',
  };

  C.mission({ id: 'bsao', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Bé tên lửa tập bay', icon: '🚀', giver: 'nspace', levels: 1, total: 3,
    story: h => `${h} ơi, con dạy bé tên lửa bay nhé?`, end: 'Bé tên lửa biết bay rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, TH = window.THREE, B = C.blocks.space, M = C.blocks.museum, at = (x, z, b = B) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const spot = a => { C.pal.spot = a; }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); spot(null); while (P.frozen) C.freeze(false); };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, whoosh = up => note(up ? 240 : 900, .9, 'sine', .14, up ? 950 : 260), bip = () => { note(880, .1, 'square', .05); setTimeout(() => note(1180, .14, 'square', .05), 130); };
      const every = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
      const stick = (g, draw, x = 0, y = 0, z = 0) => { const p = new C.Paint(); draw(p); const k = p.mesh(); k.position.set(x, y, z); g.add(k); return k; };

      // ---- bé tên lửa: b.goal() là chỗ bạn muốn bay tới (bay theo bé); không có goal thì cảnh dựng tự đặt chỗ
      const st = { fire: 0 }, home = at(0, .6), b = { x: B.x - 15, y: .14, z: home.z, rz: 0, ry: 0, s: 1, fat: 1, goal: null, wig: 0, bob: 1 }, r = m.prop(p => beep(p, st), b.x, 0, b.z, { sr: 1.4 });
      every((t, dt) => {
        if (b.goal) { const a = b.goal(), dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z, d = Math.hypot(dx, dz), k = 1 - Math.exp(-Math.min(.1, dt || .03) * 4.5); if (d > 30) { b.x = a.x; b.y = a.y; b.z = a.z; } else { b.x += dx * k; b.y += dy * k; b.z += dz * k; } b.rz += (Math.max(-.5, Math.min(.5, -dx * .12)) - b.rz) * k; }
        r.g.position.set(b.x, b.y + (b.bob ? Math.abs(sin(t * 3)) * .16 : 0), b.z); r.g.rotation.set(0, b.ry, b.rz + (b.wig ? sin(t * 13) * .13 : 0)); r.g.scale.set(b.s * b.fat, b.s, b.s * b.fat);
      });
      const put = o => { o = { y: b.y, ...o }; const a = {}; for (const k in o) a[k] = b[k]; return (ms, arc = 0) => m.tween(ms, u => { for (const k in o) b[k] = a[k] + (o[k] - a[k]) * u; if (arc) b.y += sin(u * PI) * arc; }); };

      // mở: bé tên lửa nhảy tưng tưng vào sân
      lock(); spot(at(4, 11)); cam(0, 3, 2, 19, .4); await Promise.all([stand(0, 11), (async () => { for (let i = 1; i <= 4; i++) { await put({ x: B.x - 15 + 15 * i / 4 })(330, 1.3); bip(); } await put({ x: B.x + 8.4, z: B.z + 3.4 })(500, 1.6); bip(); })()]); P.yaw = PI;

      // 1. cái nào bay lên?
      await m.choose({ key: 'goes-up', label: 'Which one goes up?', options: [{ ok: true, build: demo(true) }, { ok: false, build: demo(false) }], ask: T.up, explain: T.noUp });
      lock(); spot(at(5, 5.4)); cam(0, .6, 4, 18, .2); await stand(-4.6, 6); P.yaw = 2.4; const cloud = m.prop(p => { for (const [x, y, z, k] of [[0, 0, 0, 1.3], [-1.3, -.2, 0, .95], [1.3, -.2, .1, 1], [.5, .55, -.2, .95], [-.6, .5, 0, .85]]) p.ball(x, y, z, k, '#ffffff', { seg: 10 }); }, home.x, 7, home.z - .3, { s: .8, shadow: false });
      await put({ x: home.x, z: home.z })(500, 1.4); b.bob = 0; st.fire = 1; whoosh(true); const s1 = m.say(T.up3); s1.catch(() => {}); await put({ y: 3.5 })(1500); G.sfx('pop'); const hair = stick(r.g, curls); cloud.remove(); await s1; st.fire = 0; await put({ y: .14 })(800); G.sfx('star'); b.bob = 1; cam(0, .6, 1.9, 9.5, .16); await m.say(T.hair);

      // 2. hứng sao đang rơi xuống cho bạn ăn
      cam(0, 4, 2, 19, .42); await m.say(T.eat); let ate = 0;
      await m.collect({ key: 'coming-down', label: 'Catch the stars coming down', items: [0, 1, 2].map(i => ({ ok: true, build: falling(false, i * .31) })).concat({ ok: false, build: falling(true, .6) }), spots: [[-8, 7], [-4, 3.4], [4, 3.4], [8, 7]].map(a => at(...a)), ask: T.down, explain: T.noDown,
        found: async () => { const s = m.prop(p => star(p, .8), P.x, 2.4, P.z, { shadow: false }), say = m.say(T.one); say.catch(() => {}); await Promise.all([s.move(b.x, 1.3, b.z + 1.1, 800, 2.6), m.tween(800, u => s.g.scale.setScalar(1 - .55 * u))]); s.remove(); G.sfx('pop'); bip(); await put({ fat: 1 + ++ate * .13 })(260); await say; } });
      // no quá, phóng vù vù quanh sân rồi cắm đầu xuống đất
      lock(); spot(at(5.5, 9)); cam(0, 4, 3, 21, .36); if (bot()) C.tp(at(-5.5, 9).x, at(-5.5, 9).z); else await stand(-5.5, 9); P.yaw = 2.4; b.bob = 0; st.fire = 1.2; whoosh(true); const s2 = m.say(T.fast3); s2.catch(() => {}); const c0 = at(0, 3);
      await put({ y: 4.2, fat: 1 })(400); hair.visible = false; const x0 = b.x, z0 = b.z; await m.tween(3000, u => { const a = -PI / 2 + u * 6 * PI, k = Math.min(1, u * 5); b.x = x0 + (c0.x + cos(a) * 6 - x0) * k; b.z = z0 + (c0.z + sin(a) * 3.4 - z0) * k; b.y = 4.2 + sin(u * 20) * .8; b.rz = sin(a) * 1.1; }); await s2;
      const hole = at(0, 4); st.fire = .5; whoosh(false); await put({ x: hole.x, z: hole.z, y: 3, rz: PI })(500); st.fire = 0; b.wig = 1; G.sfx('pop'); const dirt = m.prop(p => { for (let i = 0; i < 11; i++) p.ball(cos(i * .571) * .85, .12, sin(i * .571) * .85, .36, i % 2 ? '#a893d6' : '#c3b2ea', { seg: 7 }); }, hole.x, 0, hole.z, { shadow: false }); const dizzy = m.prop(p => { for (let i = 0; i < 5; i++) p.at(cos(i * 1.257) * 1.7, 0, sin(i * 1.257) * 1.7, 0, q => star(q, .36)); }, hole.x, 3.6, hole.z, { shadow: false }), spin = every(t => { dizzy.g.rotation.y = t * 2.4; });
      cam(0, 4, 1.9, 15, .24); await m.say(T.oops); spin(); dizzy.remove(); b.wig = 0; await put({ y: .14, rz: 0 })(700, 2.4); G.sfx('star'); dirt.remove();

      // 3. lái xe thật nhanh đi tìm cô Rùa, bé tên lửa bay theo
      free(); st.fire = .6; const beside = () => ({ x: P.x - (P.car ? 3.6 : 3), y: P.car ? 1.6 : .5, z: P.z - 1.6 }); b.goal = beside; await m.ride('buggy', { say: T.ride });
      for (let i = 0; i < 40 && G.isSpeaking(); i++) await m.nap(100); await m.rings([{ x: 84, z: C.road(1) }], { say: T.fast, ry: PI / 2 }); await m.rings([{ x: C.road(4), z: -58 }, { x: C.road(4), z: -40 }]); await m.go('museum', { icon: '🐢' });
      const jeep = P.car; C.freeze(true); m.unride(); if (jeep) { const a = jeep.x, c = jeep.z; await m.tween(700, u => { jeep.x = a + (M.x - 9.5 - a) * u; jeep.z = c + (M.z + 14 - c) * u; jeep.g.position.set(jeep.x, .14 + sin(u * PI) * 1.6, jeep.z); }); }
      const perch = at(-8.4, 3.4, M); b.goal = () => ({ ...perch, y: .5 }); C.freeze(false);
      await m.choose({ key: 'who-slow', label: 'Who is slow?', at: 'museum', gap: 7.4, options: [{ ok: true, build: round(turtle, .55, .32) }, { ok: false, build: round(rabbit, 1, 6.5, true) }], ask: T.slow, explain: T.noSlow });
      lock(); P.yaw = 0; spot({ x: P.x + 3, z: P.z + .3 }); m.shot({ x: P.x, z: P.z, y: 2.3, yaw: 0, dist: 11, pitch: .28 }); const hop = m.prop(turtle, P.x + 2.6, 0, P.z + .2, { s: .8, shadow: false }); await hop.move(P.x, 2.5, P.z, 700, 1.6); hop.remove(); m.carry({ build: p => p.at(0, -.05, 0, 0, turtle, .8) }); G.sfx('pop'); await m.say(T.slow3);
      free(); b.goal = beside; await m.go('space', { say: T.back, icon: '🚀' });

      // 4. cô Rùa ngồi lên chóp, hai bé lên sàn vàng, bay tới trời sao
      lock(); spot(at(4.6, 11.4)); cam(0, 5, 2.6, 18, .34); b.goal = null; st.fire = 0; const pad = at(0, 5); await Promise.all([stand(-3, 11), put({ x: pad.x, z: pad.z, y: .34, rz: 0 })(800, 1)]); P.yaw = 2.8; m.carry(null);
      const tt = m.prop(turtle, P.x, 2.6, P.z, { s: .62, shadow: false }); await tt.move(b.x, 3.1, b.z, 800, 2); tt.remove(); const teach = new TH.Group(); r.g.add(teach); teach.position.y = 3; const tg = stick(teach, turtle); tg.scale.setScalar(.62); const um = stick(teach, umbrella, 0, .5, -.3); um.scale.setScalar(.001);
      const deck = stick(r.g, p => { p.cyl(0, -.2, 0, 2.7, .24, GOLD, { seg: 26 }); p.cyl(0, .02, 0, 2.5, .06, '#fff3c4', { seg: 26, flat: 1 }); for (let i = 0; i < 12; i++) p.ball(cos(i * .5236) * 2.68, -.08, sin(i * .5236) * 2.68, .15, i % 2 ? RED : '#4a9bff', { seg: 6 }); }); void deck; G.sfx('star');
      free(); await m.go(pad, { say: T.board, r: 3.1, icon: '🚀' }); lock();
      // hai bé đứng trên sàn: đặt lại chỗ sau khi khung tính xong mỗi hình
      const kids = [C.hero.a, C.pal.a], from = kids.map(a => a.root.position.clone()), on = { u: 0 }; spot(at(1.85, 5.5));
      const riders = every(() => { const co = cos(b.rz), si = sin(b.rz); kids.forEach((a, i) => { const lx = i ? 1.8 : -1.8, ly = .1, g = r.g.position, f = from[i]; const tx = g.x + lx * co - ly * si, ty = g.y + lx * si + ly * co, tz = g.z + .7, u = on.u; a.root.position.set(f.x + (tx - f.x) * u, f.y + (ty - f.y) * u + sin(u * PI) * 1.2, f.z + (tz - f.z) * u); a.root.rotation.set(0, 0, b.rz * u); }); });
      const view = { x: pad.x, z: pad.z, y: 2.8, yaw: 0, dist: 15, pitch: .2 }; m.shot(view); const eye = every(() => { view.y = b.y + 2.4; }); b.bob = 0; await m.tween(600, u => { on.u = u; }); G.sfx('pop');
      // trời tối dần, sao hiện ra
      const D = C.DAY, ca = new TH.Color(), cb = new TH.Color(), mix = (a, z, k) => '#' + ca.set(a).lerp(cb.set(z), k).getHexString(); let live = true; const night = k => { if (live) C.sky({ bg: mix(D.bg, '#1d2766', k), fog: mix(D.fog, '#1d2766', k), hemi: mix(D.hemi, '#cfd6ff', k), hemiI: D.hemiI + (2.3 - D.hemiI) * k, sunI: D.sunI + (1.5 - D.sunI) * k }); }; m.clean(() => { live = false; C.sky({ ...D }); });
      const TOP = 27, sky = [[-8.5, 4, 0, 1.2], [8.4, 1, 0, 1.1], [-5.6, 8.2, -3, 1], [5.4, 7.6, -2, 1.2], [-10, -1.4, -2, 1], [10.4, 6, -4, .9], [0, 9.6, -4, 1], [-3.4, -3.6, -3, .8], [5, -3.4, -2, .9]].map(([x, y, z, k], i) => { const s = m.prop(p => star(p, k, ['#ffd21f', '#ffb84d', '#ff9fd0', '#8fe6ff'][i % 4]), pad.x + x, TOP + y, pad.z + z, { shadow: false }); s.g.scale.setScalar(.001); return s; });
      const moon = m.prop(p => { p.ball(0, 0, 0, 2.6, '#fff2c0', { seg: 20, flat: 1 }); for (const [x, y, k] of [[-1.2, 1.2, .5], [1.4, .9, .35], [.9, -1.5, .45]]) p.ball(x, y, Math.sqrt(6.4 - x * x - y * y), k, '#f0d890', { seg: 9, sz: .25 }); for (const s of [-1, 1]) { p.raw(new p.T.TorusGeometry(.34, .07, 5, 10, PI), s * .8, .1, 2.5, 1, 1, 1, INK, { rz: PI, flat: 1 }); p.ball(s * 1.35, -.5, 2.1, .26, '#ffb08a', { seg: 7, sz: .4 }); } grin(p, -.45, 2.55, .3, .07); }, pad.x + 9.5, TOP + 5, pad.z - 9, { shadow: false });
      let party = 0; every(t => { sky.forEach((s, i) => { s.g.rotation.z = sin(t * 1.7 + i) * .22; s.g.position.y = s.y0 + sin(t * (party ? 7 : 1.4) + i * 2) * (party ? .6 : .2); }); });
      P.anim = C.pal.anim = 'cheer'; st.fire = 1.3; whoosh(true); const s3 = m.say(T.up3); s3.catch(() => {}); view.dist = 19; await m.tween(4200, u => { b.y = .34 + (TOP - .34) * u; night(u); sky.forEach(s => s.g.scale.setScalar(Math.max(.001, u * u))); }); await s3; P.anim = 'idle'; C.pal.anim = null;
      // bé chạm màn hình thì tên lửa lộn một vòng thật nhanh; không chạm thì một lúc sau bạn tự bay
      st.fire = .5; let hit = null; const cv = C.el.querySelector('.CT-cv'), tap = () => { if (hit) hit(); }; cv.addEventListener('pointerdown', tap); m.clean(() => cv.removeEventListener('pointerdown', tap));
      for (let i = 0; i < 2; i++) {
        const got = new Promise(res => { hit = res; if (C.auto) setTimeout(res, 300); setTimeout(res, 6000); }); if (!i) await m.say(T.tap); await m.guard(got); hit = null; st.fire = 1.5; party = 1; whoosh(true); G.sfx('star'); P.anim = C.pal.anim = 'cheer';
        const d = i ? 1 : -1; await m.tween(1700, u => { const a = u * 2 * PI; b.x = pad.x + sin(a) * 4.2 * d; b.y = TOP + (1 - cos(a)) * 2.6; b.rz = -a * d; }); b.x = pad.x; b.y = TOP; b.rz = 0; st.fire = .5; party = 0; P.anim = 'idle'; C.pal.anim = null;
      }
      // cô Rùa bung ô, hạ xuống thật chậm
      st.fire = .15; G.sfx('pop'); await m.tween(400, u => um.scale.setScalar(Math.max(.001, u * 1.15))); const s4 = m.say(T.land); s4.catch(() => {}); view.dist = 16; whoosh(false); await m.nap(700); await m.tween(6000, u => { b.y = TOP + (.34 - TOP) * u; b.x = pad.x + sin(u * 4 * PI) * 1.3 * (1 - u); b.rz = sin(u * 4 * PI) * .12 * (1 - u); night(1 - u); }); await s4;
      st.fire = 0; b.rz = 0; b.x = pad.x; G.sfx('star'); sky.forEach(s => s.remove()); moon.remove(); eye();

      // kết: tên lửa khổng lồ mở mắt, hoá ra là mẹ
      const down = at(-8.2, .8), bum = at(8.2, 1.2); P.x = down.x; P.z = down.z; P.yaw = PI; C.pal.x = bum.x; C.pal.z = bum.z; spot(bum); await m.tween(500, u => { on.u = 1 - u; from[0].set(down.x, .14, down.z); from[1].set(bum.x, .14, bum.z); }); riders();
      cam(0, -4, 6.6, 29, .12); await m.nap(500); const lids = []; for (const s of [-1, 1]) lids.push(m.prop(p => { p.ball(0, 0, 0, .82, '#ffffff', { seg: 14, sy: 1.15, sz: .5 }); p.ball(-s * .1, -.05, .34, .46, INK, { seg: 12, sz: .5 }); p.ball(-s * .1 + .16, .18, .55, .17, '#ffffff', { seg: 7 }); for (const k of [-1, 0, 1]) p.cyl(k * .4, .82, .1, .06, .42, INK, { seg: 5, rz: -k * .5 }); }, B.x + s * .95, 11.5, B.z - 6.75, { shadow: false }));
      m.prop(p => { grin(p, 0, 0, .5, .1); for (const s of [-1, 1]) p.ball(s * 1.6, .12, -.3, .34, '#ff9fb2', { seg: 8, sz: .5 }); }, B.x, 10.55, B.z - 6.35, { shadow: false }); lids.forEach(e => e.g.scale.set(1, .06, 1)); await m.nap(500); note(523, .25, 'sine', .14); note(784, .5, 'sine', .12); await m.tween(700, u => lids.forEach(e => e.g.scale.set(1, .06 + .94 * u, 1))); G.sfx('win');
      const hearts = [-1, 0, 1].map((k, i) => m.prop(heart, B.x + 3.1 + k * .9, 8 + i * .9, B.z - 4.8, { s: .75, shadow: false })), hx = at(2.6, -4.6); every(t => { hearts.forEach((h, i) => { h.g.position.y = h.y0 + sin(t * 2.4 + i * 2) * .35; }); }); um.visible = false; deck.visible = false; st.fire = .7; await put({ x: hx.x, z: hx.z, y: 5.4, rz: .22 })(1100, 1);
      m.carry({ build: p => p.at(0, .55, 0, 0, q => star(q, .8)) }); P.yaw = C.pal.yaw = 0; await m.say(T.mum);
    },
    lines: () => Object.values(T) });
})();


// Tàu quà to: Bean làm bác tài, chở hai hộp quà TO tới Tiệm Kem. Trong hộp to có hộp nhỏ, trong hộp nhỏ có bạn chuột trốn sẵn,
// vì hôm nay là sinh nhật bác Voi mà bác quên mất. Bóng to kéo bác bay lên, bánh to kéo bác xuống. Chỉ dạy một điều: to và nhỏ.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, cos = Math.cos;
  const RED = '#ff6b5e', TEAL = '#35b8b0', NAVY = '#34406b', CREAM = '#fff6e2', GOLD = '#ffd23f', INK = '#2b2140', BLUE = '#5aa9f5', PINK = '#ff8fb8', GREEN = '#6fd46a', VIO = '#a98bf0', GREY = '#b9b4c4';

  // ---------- hình 3D
  const gift = (p, s, color, bow, o = {}) => {                         // hộp quà vuông cạnh s, đáy ở y = 0
    p.soft(0, 0, 0, s, s * .8, s, color, { b: s * .06 }); p.box(0, .01, 0, s * .2, s * .8, s * 1.02, bow); p.box(0, .01, 0, s * 1.02, s * .8, s * .2, bow); if (!o.open) lid(p, s, color, bow, s * .78);
  };
  const lid = (p, s, color, bow, y = 0) => {
    p.soft(0, y, 0, s * 1.12, s * .2, s * 1.12, color, { b: s * .05, top: '#ffffff' }); p.box(0, y + .01, 0, s * .22, s * .2, s * 1.14, bow); p.box(0, y + .01, 0, s * 1.14, s * .2, s * .22, bow);
    for (const e of [-1, 1]) p.ball(e * s * .2, y + s * .33, 0, s * .2, bow, { sy: .62, sz: .5, rz: e * .5, seg: 9 }); p.ball(0, y + s * .27, 0, s * .1, bow, { seg: 7 });
  };
  const balloon = (p, r, h, color) => {                                // dây từ gốc lên cao h, bóng bán kính r
    p.cyl(0, 0, 0, .035, h - r * .9, '#ffffff', { seg: 4 }); p.cone(0, h - r * 1.28, 0, r * .16, r * .22, color, { seg: 7 }); p.ball(0, h, 0, r, color, { sy: 1.12, seg: 14 }); p.ball(-r * .38, h + r * .45, r * .72, r * .17, '#ffffff', { seg: 6, flat: 1 });
  };
  const cake = (p, s) => p.at(0, 0, 0, 0, q => {                       // bánh ba tầng, cao chừng 3 khi s = 1
    q.cyl(0, 0, 0, 1.75, .12, '#ffffff', { seg: 20 }); [[1.45, .95, PINK], [1.08, .8, CREAM], [.7, .65, '#8fdcc4']].reduce((y, [r, h, c], i) => { q.cyl(0, y, 0, r, h, c, { seg: 18 }); q.ring(0, y + h - .04, 0, r * .97, .11, i % 2 ? PINK : '#ffffff', { rx: PI / 2, seg: 18 }); for (let k = 0; k < 9 - i * 2; k++) { const a = k / (9 - i * 2) * 2 * PI; q.ball(sin(a) * r * .99, y + h * .42, cos(a) * r * .99, .12, ['#ff5d6e', GOLD, BLUE][k % 3], { seg: 6 }); } return y + h; }, .12);
    q.cyl(0, 2.5, 0, .1, .5, BLUE, { seg: 7 }); q.ball(0, 3.14, 0, .14, '#ffb02e', { sy: 1.6, seg: 7, flat: 1 });
  }, s);
  const mouse = p => {                                                 // bạn chuột bé xíu, mũ sinh nhật
    p.cyl(0, .1, 0, .36, .6, GOLD, { r2: .24, seg: 10 }); p.ball(0, .98, 0, .42, GREY, { seg: 12 }); p.ball(0, .9, .36, .16, '#fff3df', { seg: 8, sy: .75 }); p.ball(0, .95, .52, .07, PINK, { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .4, 1.34, -.04, .28, GREY, { seg: 10, sz: .4 }); p.ball(s * .4, 1.34, .07, .18, PINK, { seg: 9, sz: .3 }); p.ball(s * .16, 1.07, .37, .065, INK, { seg: 6 }); p.ball(s * .17, .08, .12, .15, GREY, { seg: 7, sy: .5, sz: 1.4 }); p.ball(s * .36, .56, .12, .11, GREY, { seg: 6 }); }
    p.ball(0, .3, -.5, .07, PINK, { seg: 6, sz: 4.5, rx: .5 }); p.cone(0, 1.32, 0, .22, .5, RED, { seg: 9 }); p.ball(0, 1.84, 0, .09, '#ffffff', { seg: 6 });
  };
  // vòm hầm: miệng rộng 2 * r, quay về nam và bắc
  const tunnel = (p, k) => p.at(0, 0, 0, 0, q => {
    const r = 2.6, w = .95, d = 2.6, C5 = [RED, '#ffb04a', GOLD, GREEN, BLUE, VIO, PINK]; for (const s of [-1, 1]) { q.soft(s * (r + w / 2), 0, 0, w + .2, 2.4, d, s < 0 ? RED : PINK, { b: .15 }); q.soft(s * (r + w / 2), 0, 0, w + .6, .5, d + .4, CREAM, { b: .12 }); }
    for (let i = 0; i < 7; i++) { const a = (i + .5) / 7 * PI, R = r + w / 2; q.at(-cos(a) * R, 2.35 + sin(a) * R, 0, 0, z => z.raw(boxG(), 0, 0, 0, w, 1.52, d, C5[i], { rz: PI / 2 - a + PI / 2 })); }
    q.ball(0, 2.35 + r + w + .3, 0, .42, GOLD, { seg: 9 });
  }, k);
  let bg = null; const boxG = () => bg || (bg = new window.THREE.BoxGeometry(1, 1, 1));

  // ---------- đoàn tàu đồ chơi, đầu hướng +z
  const rim = (p, z, w) => { for (const s of [-1, 1]) { p.cyl(s * w + .1, .4, z, .4, .2, NAVY, { rz: PI / 2, seg: 11 }); p.cyl(s * w + (s > 0 ? .16 : -.04), .4, z, .2, .1, GOLD, { rz: PI / 2, seg: 8 }); } };
  const loco = (p, wheel) => {
    p.box(0, .5, 0, 1.9, .3, 4.2, NAVY); p.cyl(0, 1.5, -.1, .85, 2, TEAL, { rx: PI / 2, seg: 16 }); for (const z of [.35, 1.25]) p.cyl(0, 1.5, z, .88, .12, GOLD, { rx: PI / 2, seg: 16 }); p.cyl(0, 1.5, 1.88, .9, .22, RED, { rx: PI / 2, seg: 16 }); p.cyl(0, 1.5, 2.08, .76, .06, CREAM, { rx: PI / 2, seg: 16 });
    for (const s of [-1, 1]) { p.ball(s * .28, 1.68, 2.15, .13, INK, { seg: 8 }); p.ball(s * .48, 1.36, 2.12, .12, PINK, { seg: 7, sz: .4 }); } p.ball(0, 1.42, 2.18, .13, RED, { seg: 8 }); p.box(0, 1.12, 2.13, .4, .07, .06, INK);      // mặt cười
    p.cyl(0, 2.2, 1.2, .26, .55, NAVY, { seg: 9 }); p.cyl(0, 2.7, 1.2, .3, .4, GOLD, { r2: .55, seg: 11 }); p.ball(0, 2.35, .35, .3, GOLD, { seg: 9 });
    p.box(0, .8, -1.1, 1.9, .25, 1.9, RED); for (const s of [-1, 1]) p.box(s * .92, .8, -1.1, .12, .8, 1.9, RED); p.box(0, .8, -2.02, 1.9, .6, .12, RED); p.box(0, .8, -.18, 1.9, .95, .14, RED); p.box(0, 1.72, -.18, 2, .1, .24, GOLD);
    p.box(0, .28, 2.25, 1.8, .35, .3, GOLD); for (const s of [-1, 1]) for (const z of [1.3, .1, -1.3]) wheel(s * .98, z, .5, GOLD);
  };
  const locoProp = p => loco(p, (x, z, r, c) => { p.cyl(x + .13, r, z, r, .26, NAVY, { rz: PI / 2, seg: 12 }); p.cyl(x + (x > 0 ? .2 : -.1), r, z, r * .6, .1, c, { rz: PI / 2, seg: 9 }); });
  C.car({ id: 'tauqua', name: 'Tàu quà của con', icon: '🚂', speed: 13, seat: [0, .55, -.72], seat2: [0, .55, -1.6], build: loco });
  const wagV = p => { p.box(0, .4, 0, 1.9, .22, 2.9, NAVY); p.box(0, .6, 0, 2.2, .2, 3, GOLD); for (const s of [-1, 1]) { p.box(s * 1.05, .7, 0, .16, .75, 3, RED); p.box(0, .7, s * 1.42, 2.2, .75, .16, RED); p.box(s * 1.05, 1.42, 0, .24, .12, 3.1, CREAM); p.box(0, 1.42, s * 1.42, 2.3, .12, .24, CREAM); } rim(p, -.85, 1); rim(p, .85, 1); p.box(0, .5, 1.7, .2, .14, .6, NAVY); };
  const wagB = p => { p.box(0, .4, 0, 1.9, .22, 4.6, NAVY); p.box(0, .6, 0, 2.3, .25, 4.8, TEAL); for (const z of [-2.35, 2.35]) p.box(0, .8, z, 2.3, .3, .14, GOLD); rim(p, -1.5, 1); rim(p, 0, 1); rim(p, 1.5, 1); p.box(0, .5, 2.6, .2, .14, .6, NAVY); };
  const BIG = 2.1, SMALL = .75, DECK = .85, LV = 3, LB = 4.8, S1 = 2.35 + LV / 2, S2 = S1 + LV / 2 + .2 + LB / 2;     // S1, S2: tâm toa cách tâm đầu tàu

  // ---------- lời
  const T = {
    boxes: 'Hộp quà ở sân ga này. Con tìm hộp to nhé.', heavy: 'Bác lên tàu đây. Ối, toa kêu cót két!', ride: 'Tu tu! Con lên lái tàu theo chấm vàng nhé.', wig: 'Ơ, hộp quà nhúc nhích kìa con!',
    tun: 'Tàu mình to lắm. Con tìm hầm to nhé.', shake: 'Cốc cốc cốc! Hộp to đang rung. Con lại gần xem nào!', nest: 'Trong hộp to có hộp nhỏ!', nest2: 'Trong hộp nhỏ có bạn chuột!',
    bal: 'Ôi, sinh nhật bác mà bác quên! Con lấy bóng to nhé.', cake: 'Ối, bác bay lên rồi! Bánh to nặng, kéo bác xuống được đấy!', down: 'Bịch! Bác xuống đất rồi.',
  };
  const E = {
    qBox: EN('Find the big boxes.'), box1: EN('A big box!'), box0: EN('A small box.'), qTun: EN('Find the big tunnel.'), tun1: EN('A big tunnel!'), tun0: EN('A small tunnel.'), hbd: EN('Happy birthday!'),
    qBal: EN('Find the big balloons.'), bal1: EN('A big balloon!'), bal0: EN('A small balloon.'), qCake: EN('Find the big cake.'), cake1: EN('A big cake!'), cake0: EN('A small cake.'),
  };

  // quà để lại trong phố: toa bóng bay đậu trước cây kem lớn
  let left = null;
  const leave = () => { if (left) { left.visible = true; return; } const p = new C.Paint(); wagV(p); p.at(0, .8, -.1, 0, q => gift(q, 1.2, PINK, GOLD)); [[-.7, 1, 3.4, RED], [.75, .9, 3.1, BLUE], [0, -1, 4.1, GOLD]].forEach(([x, z, h, c]) => p.at(x, .8, z, 0, q => balloon(q, .72, h, c))); const g = p.mesh(), b = C.blocks.icecream; g.position.set(b.x + 9.4, .14, b.z - .9); g.rotation.y = PI / 2; C.scene.add(g); left = g; };

  async function steps(m) {
    const st = C.blocks.train, ice = C.blocks.icecream, P = C.player, W = C.W, bac = m.npc('ntrain'), tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
    m.clean(() => { bac.y = 0; bac.x = bac.home.x; bac.z = bac.home.z; bac.yaw = bac.home.yaw; });
    if (left) left.visible = false; m.clean(() => { if (left) left.visible = true; });      // chơi lại: cất toa quà cũ đi, kẻo lẫn với bóng phải tìm
    const say1 = (vn, en) => again => (again ? en : [vn, en]);

    // ---- 1. sân ga: chất hai hộp to lên toa
    const zT = st.z + 1.2, xE = st.x + 7.4, xV = xE - S1, xB = xE - S2, park = [m.prop(locoProp, xE, 0, zT, { ry: PI / 2, sr: 2 }), m.prop(wagV, xV, 0, zT, { ry: PI / 2, sr: 1.6 }), m.prop(wagB, xB, 0, zT, { ry: PI / 2, sr: 2.2 })], load = [];
    const colors = G.shuffle([[RED, GOLD], [BLUE, CREAM], [VIO, GOLD], [GREEN, CREAM]]).slice(0, 2);
    await m.collect({ key: 'hop-to', label: 'Tìm hộp to', at: { x: st.x, z: st.z + 8 }, spots: [[-7.8, 8], [-3.1, 4.1], [3.1, 4.1], [7.8, 8]].map(([x, z]) => ({ x: st.x + x, z: st.z + z })),
      items: colors.flatMap(c => [BIG, SMALL].map(s => ({ ok: s === BIG, s, c, build: p => gift(p, s, ...c) }))), ask: say1(T.boxes, E.qBox), explain: () => E.box0,
      found: async o => { const i = load.length, b = m.prop(p => gift(p, BIG, ...o.c), P.x, 1.2, P.z, { sr: 1.2 }); load.push({ b, c: o.c }); await Promise.all([b.move(xB + (i ? -1.18 : 1.18), DECK, zT, 750, 2.4), m.say(E.box1)]); G.sfx('pop'); } });

    // ---- 2. bác Voi lên toa, bé lái tàu ra phố
    C.freeze(true); m.shot({ x: st.x + 2, z: st.z + 3, y: 1.6, yaw: 0, dist: 17, pitch: .42 }); if (C.auto) { bac.x = xV - 1; bac.z = zT + 3; } else await m.npcTo('ntrain', xV, zT + 2.8, 7);
    const bx = bac.x, bz = bac.z; await m.tween(600, u => { bac.x = bx + (xV - bx) * u; bac.z = bz + (zT - bz) * u; bac.y = .7 * u + sin(u * PI) * 1.4; }); G.sfx('pop'); m.tween(500, u => { park[1].g.position.y = .14 - sin(u * PI) * .22; }).catch(() => {}); await m.say(T.heavy); m.shot(null); C.freeze(false);
    const go = m.ride('tauqua', { at: { x: xE, z: zT }, say: T.ride }), eng = W.garage[W.garage.length - 1]; eng.yaw = PI / 2; eng.g.rotation.y = PI / 2; park[0].remove(); await go;
    // các toa nối đuôi theo đúng vết đầu tàu
    let hist = [{ x: P.x, z: P.z }, { x: P.x - 60, z: P.z }], jig = 0; const at = d => { let a = { x: P.x, z: P.z }; for (const b of hist) { const L = hyp(b.x - a.x, b.z - a.z); if (L >= d && L > 0) return { x: a.x + (b.x - a.x) * d / L, z: a.z + (b.z - a.z) * d / L }; d -= L; a = b; } return a; };
    const put = (g, s, len, y = .14) => { const a = at(s - len * .36), b = at(s + len * .36), yaw = Math.atan2(a.x - b.x, a.z - b.z); g.position.set((a.x + b.x) / 2, y, (a.z + b.z) / 2); g.rotation.y = yaw; return { x: g.position.x, z: g.position.z, yaw }; };
    const puff = [0, 1, 2].map(() => m.prop(p => p.ball(0, 0, 0, 1, '#ffffff', { seg: 7, flat: 1 }), P.x, 3, P.z, { shadow: false }));
    const stop = tick(now => {
      if (!P.car) return; const h = hist[0], d = hyp(P.x - h.x, P.z - h.z); if (d > 9) hist = [{ x: P.x, z: P.z }, { x: P.x - sin(P.yaw) * 60, z: P.z - cos(P.yaw) * 60 }]; else if (d > .35) { hist.unshift({ x: P.x, z: P.z }); if (hist.length > 160) hist.length = 160; }
      const v = put(park[1].g, S1, LV); bac.x = v.x; bac.z = v.z; bac.y = .7; bac.yaw = v.yaw; const b = put(park[2].g, S2, LB);
      load.forEach(({ b: q }, i) => { const o = i ? -1.18 : 1.18, k = i ? jig : 0; q.g.position.set(b.x + sin(b.yaw) * o, .14 + DECK + Math.abs(sin(now * 11)) * .35 * k, b.z + cos(b.yaw) * o); q.g.rotation.y = b.yaw + sin(now * 17) * .16 * k; });
      puff.forEach((f, i) => { const k = (now * .8 + i / 3) % 1; f.g.position.set(P.x + sin(P.yaw) * (1.2 - k * 3), 3.3 + k * 1.7, P.z + cos(P.yaw) * (1.2 - k * 3)); f.g.scale.setScalar(.15 + .5 * k * (1.6 - k)); });
    });
    const S = C.road(5); await m.go({ x: C.road(2) + 3, z: S }, { icon: '🚂' }); jig = 1; G.sfx('pop'); await m.say(T.wig); jig = .25;
    await m.go({ x: ice.x, z: S + 1 }, { icon: '🍦' });

    // ---- 3. hai cái hầm trước sân Tiệm Kem: tàu to phải chui hầm to
    const side = Math.random() < .5 ? -1 : 1, zH = ice.z + 15.2, X = [ice.x + side * 5.6, ice.x - side * 5.6]; const tun = [m.prop(p => tunnel(p, 1), X[0], 0, zH, { shadow: false }), m.prop(p => tunnel(p, .3), X[1], 0, zH, { shadow: false })];
    G.sfx('star'); m.shot({ x: ice.x, z: S - 4, y: 2, yaw: 0, dist: 25, pitch: .52 });
    await m.choose({ key: 'ham-to', label: 'Tìm hầm to', options: [{ ok: true, at: { x: X[0], z: zH + 1 } }, { ok: false, at: { x: X[1], z: zH + 1 } }], ask: say1(T.tun, E.qTun), explain: () => E.tun0,
      after: async () => { const talk = m.say(E.tun1); talk.catch(() => {}); m.shot({ x: ice.x, z: ice.z + 9, y: 2, yaw: 0, dist: 25, pitch: .5 }); await m.walk(X[0], zH - 3); await m.walk(X[0] * .75 + ice.x * .25, ice.z + 4.5); await talk; } });

    // ---- 4. trong hộp to có hộp nhỏ, trong hộp nhỏ có chuột
    C.freeze(true); C.noCar = true; const cx = ice.x, cz = ice.z + 5.5, view = { x: cx, z: cz - 1, y: 2, yaw: 0, dist: 15, pitch: .4 }; m.shot(view); jig = 0; stop(); puff.forEach(f => f.remove()); m.unride(); W.garage = W.garage.filter(c => c !== eng); C.scene.remove(eng.g); park[1].remove(); park[2].remove(); tun.forEach(t => t.remove()); G.sfx('star');
    // tàu đậu ngoài rìa sân cho rộng chỗ
    const zP = ice.z - 1; [[locoProp, 4], [wagV, 4 - S1], [wagB, 4 - S2]].forEach(([f, x]) => m.prop(f, ice.x + x, 0, zP, { ry: PI / 2, sr: 1.8 }));
    Object.assign(P, { x: cx - 3.4, z: ice.z + 9.4, yaw: 2.4 }); C.pal.spot = { x: cx + 3.6, z: ice.z + 9.8 }; m.clean(() => { C.pal.spot = null; }); const home = { x: cx, z: ice.z + 1.8 }; bac.x = home.x - 4; bac.z = ice.z + 3; bac.y = 0; bac.yaw = .4;
    const reset = (r, x, y, z) => { r.x = x; r.z = z; r.y0 = y + .14; r.g.position.set(x, y + .14, z); r.g.rotation.y = 0; }, [A, B] = [load[1], load[0]]; reset(B.b, cx + 5.4, 0, ice.z + 3); reset(A.b, ice.x + 4 - S2, DECK, zP); await A.b.move(cx, 0, cz, 700, 2.6); G.sfx('pop');
    let on = 1; const sh = tick(now => { A.b.g.rotation.z = sin(now * 23) * .07 * on; A.b.g.position.y = .14 + Math.abs(sin(now * 12)) * .3 * on; }); C.freeze(false); while (P.frozen) C.freeze(false); await m.go({ x: cx, z: cz }, { say: T.shake, icon: '🎁' }); on = 0; sh(); C.freeze(true); await m.walk(cx - 3.4, ice.z + 9.4); P.yaw = 2.4;
    // mở một hộp: nắp bay lên, thân hộp xẹp xuống, vật bên trong hiện ra
    const open = async (box, s, c, inner) => { box.remove(); const body = m.prop(p => gift(p, s, ...c, { open: 1 }), cx, 0, cz, { sr: s * .6 }), top = m.prop(p => lid(p, s, ...c), cx, s * .78, cz, { shadow: false }); G.sfx('star'); inner.g.visible = true; await Promise.all([top.move(cx - 3.2, 0, cz - 1.5, 800, 3.4), m.tween(800, u => { body.g.scale.set(1 + u * .25, Math.max(.02, 1 - u), 1 + u * .25); top.g.rotation.x = u * 6.28; })]); body.remove(); top.remove(); };
    const c2 = [GOLD, RED], small = m.prop(p => gift(p, .95, ...c2), cx, 0, cz, { sr: .6 }), chu = m.prop(mouse, cx, 0, cz, { sr: .5 }); small.g.visible = chu.g.visible = false; chu.g.scale.setScalar(.32);
    await open(A.b, BIG, A.c, small); m.shot({ ...view, dist: 10, y: 1.4 }); await m.say(T.nest); await open(small, .95, c2, chu); await m.tween(400, u => chu.g.scale.setScalar(.32 + .43 * u)); await m.say(T.nest2); let hop = 1; tick(now => { if (hop) chu.g.position.y = .14 + Math.abs(sin(now * 6)) * .45; });
    G.burst(innerWidth / 2, innerHeight * .4); await m.say(E.hbd, 'chuot'); m.shot(view); hop = 0; await chu.move(cx + 2.6, 0, ice.z + 1.8, 600, 1); hop = 1; await m.npcTo('ntrain', home.x - 1, home.z);

    // ---- 5. bóng to buộc vào bác Voi: bác bay lên
    const tied = []; let up = 0; tick(now => { if (!tied.length) return; bac.y = up + sin(now * 2) * .12; tied.forEach((b, i) => { if (b.fly) return; const s = i ? 1 : -1; b.r.g.position.set(bac.x + s * .75, bac.y + 1.5, bac.z - .2); b.r.g.rotation.z = -s * (.24 + sin(now * 2.2 + i) * .05); }); });
    const lift = v => { const a = up; return m.tween(900, u => { up = a + (v - a) * u; }); }, bc = G.shuffle([RED, BLUE, GOLD, VIO]).slice(0, 2);
    const bl = B.b; bl.remove(); G.sfx('star'); G.burst(innerWidth * .72, innerHeight * .45); while (P.frozen) C.freeze(false);
    await m.collect({ key: 'bong-to', label: 'Tìm bóng to', at: 'icecream', spots: [[-7.6, 8.2], [-3.4, 4.4], [3.4, 4.4], [7.6, 8.2]].map(([x, z]) => ({ x: ice.x + x, z: ice.z + z })), shot: { x: ice.x, z: ice.z + 6.6, y: 2.6, yaw: 0, dist: 23, pitch: .5 },
      items: bc.flatMap(c => [1, 0].map(k => ({ ok: !!k, c, build: p => (k ? balloon(p, 1.15, 2.9, c) : balloon(p, .36, 1.35, c)) }))), ask: say1(T.bal, E.qBal), explain: () => E.bal0,
      found: async o => { tied.push({ r: m.prop(p => balloon(p, 1.05, 2.3, o.c), P.x, 0, P.z, { shadow: false }) }); await Promise.all([lift(tied.length * 1.25), m.say(E.bal1)]); } });

    // ---- 6. bánh to kéo bác xuống, bánh nhỏ cho chuột
    const s2 = Math.random() < .5 ? -1 : 1, zC = ice.z + 2.2, big = m.prop(p => cake(p, 1), ice.x + s2 * 5.4, 0, zC, { sr: 1.8 }), lil = m.prop(p => cake(p, .3), ice.x - s2 * 5.4, 0, zC, { sr: .6 }); G.sfx('pop'); let gave = false;
    const give = async () => { if (gave) return; gave = true; await lil.move(chu.x + 1.25, 0, chu.z + .5, 650, 1.6); G.sfx('pop'); };
    C.freeze(true); m.shot({ x: ice.x, z: ice.z + 5.6, y: 3.2, yaw: 0, dist: 21, pitch: .42 }); C.pal.spot = { x: ice.x + 2.6, z: ice.z + 11.4 }; await m.walk(ice.x, ice.z + 10.6); C.freeze(false);
    await m.choose({ key: 'banh-to', label: 'Tìm bánh to', options: [{ ok: true, at: { x: ice.x + s2 * 5.4, z: ice.z + 5.2 } }, { ok: false, at: { x: ice.x - s2 * 5.4, z: ice.z + 5.2 } }], ask: say1(T.cake, E.qCake), explain: async () => { await m.say(E.cake0); await give(); },
      after: async () => { await m.say(E.cake1); await big.move(bac.x - 2.3, up + .3, bac.z + .9, 700, 1); G.sfx('pop'); const y0 = up; await m.tween(900, u => { up = y0 * (1 - u); big.g.position.y = .14 + (y0 + .3) * (1 - u); }); big.y0 = .14; G.sfx('correct'); await m.say(T.down); await give(); } });

    // ---- 7. tiệc sinh nhật
    C.freeze(true); m.shot({ x: ice.x + .6, z: ice.z + 3.4, y: 2.4, yaw: 0, dist: 15, pitch: .34 }); bac.anim = 'cheer'; const kem = m.npc('nicecream'); if (kem) kem.anim = 'cheer'; P.anim = 'cheer'; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); await m.say(E.hbd, 'chuot'); await m.nap(700); bac.anim = 'idle'; P.anim = 'idle';
    leave(); m.shot({ x: ice.x + 8, z: ice.z + 2, y: 2.2, yaw: 0, dist: 14, pitch: .34 }); G.sfx('star');
  }

  C.mission({ id: 'btau', kid: 'bean', area: 'so', skill: 'so.sosanh', title: 'Tàu chở quà to', icon: '🎁', giver: 'ntrain', levels: 1, total: 4, steps,
    story: h => [`${h} ơi, con lái tàu chở quà tới Tiệm Kem nhé!`, 'Quà của ai thế nhỉ? Bác cũng không biết!'],
    end: h => `Cám ơn bác tài ${h}! Toa bóng bay này tặng con đấy!`,
    lines: () => [...Object.values(T), ...Object.values(E)] });
})();


// Nhiệm vụ Bean: Đoàn tàu ba màu. Bean xếp chỗ: bạn màu nào ngồi toa màu đó (đỏ, vàng, xanh dương). Bạn tắc kè hoa tới muộn, vừa tới đúng toa thì hắt xì… đổi màu mất rồi!
// Tàu chạy tới Xưởng Vẽ, tắc kè hoa lại biến mất: bạn đổi màu y hệt cái toa, chỉ còn hai con mắt. Rung chuông thì khói tàu thành cầu vồng, ở lại luôn trên phố.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', DARK = '#3d3548', CREAM = '#fff6e2', VIO = '#9a6be0', VIO2 = '#7a4cc4', MINT = '#7fdcb4', pick = a => a[Math.floor(Math.random() * a.length)];
  const COL = { red: { c: '#ee2b35', d: '#c21a28', Up: 'Red', icon: '🔴' }, yellow: { c: '#ffd21a', d: '#f0ae00', Up: 'Yellow', icon: '🟡' }, blue: { c: '#2a78f5', d: '#1a55c8', Up: 'Blue', icon: '🔵' } }, KEYS = Object.keys(COL);

  // ---------- các bạn đi tàu: mặt quay về +z, vẽ quanh gốc, cao chừng 2
  const eyes = (p, y, z, dx, r = .13) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const bigEyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, '#ffffff', { seg: 10 }); p.ball(s * dx, y, z + r * .62, r * .55, INK, { seg: 8 }); p.ball(s * dx + r * .2, y + r * .22, z + r * 1.05, r * .18, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx, c = '#ff9fb2') => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .13, c, { seg: 6, sz: .5 }); };
  const BEAST = {
    ladybug(p, c) {
      for (const s of [-1, 1]) for (const z of [-.5, 0, .5]) p.ball(s * .85, .18, z, .19, INK, { seg: 6 });
      p.ball(0, .85, -.15, 1, c, { seg: 16, sy: .86 }); p.box(0, .95, -.2, .07, .8, 1.5, INK); for (const [x, y, z, r] of [[-.55, 1.35, .22, .22], [.55, 1.35, .22, .22], [-.86, .85, .15, .2], [.86, .85, .15, .2], [-.45, 1.5, -.5, .2], [.45, 1.5, -.5, .2]]) p.ball(x, y, z, r, INK, { seg: 8 });
      p.ball(0, .92, .86, .55, INK, { seg: 14 }); bigEyes(p, 1.08, 1.26, .23, .2); p.box(0, .68, 1.36, .24, .06, .05, '#ff9fb2'); for (const s of [-1, 1]) { p.cyl(s * .2, 1.35, .85, .045, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .4, 1.86, .85, .13, c, { seg: 7 }); }
    },
    crab(p, c) {
      for (const s of [-1, 1]) { for (const z of [-.4, .05, .5]) { p.cyl(s * .75, .55, z, .09, .55, c, { seg: 6, rz: -s * 2.1 }); p.cyl(s * 1.18, .32, z, .08, .36, c, { seg: 6, rx: PI }); } p.cyl(s * .75, .85, .35, .12, .65, c, { seg: 7, rz: -s * .75 }); p.ball(s * 1.28, 1.6, .4, .42, c, { seg: 10, sz: .6 }); p.cone(s * 1.12, 1.78, .4, .18, .52, c, { seg: 7, rz: s * .25 }); p.cone(s * 1.46, 1.78, .4, .18, .52, c, { seg: 7, rz: -s * .3 }); }
      p.ball(0, .75, 0, .88, c, { seg: 16, sy: .72 }); p.ball(0, .55, .28, .66, '#ffb09a', { seg: 12, sy: .6 }); for (const s of [-1, 1]) p.cyl(s * .28, 1.2, .3, .08, .4, c, { seg: 6 }); bigEyes(p, 1.72, .32, .28, .25); p.box(0, .8, .87, .36, .07, .06, '#7a1420'); cheeks(p, .88, .78, .42, '#ff8f9a');
    },
    duck(p, c) {
      for (const s of [-1, 1]) p.ball(s * .3, .1, .3, .27, '#ff8a1f', { seg: 7, sy: .4, sz: 1.4 });
      p.ball(0, .8, -.1, .78, c, { seg: 14, sy: .85, sz: 1.15 }); p.cone(0, .95, -.95, .3, .55, c, { seg: 7, rx: -.7 }); for (const s of [-1, 1]) p.ball(s * .72, .85, -.1, .4, '#ffe05a', { seg: 9, sz: 1.3, sy: .8 });
      p.ball(0, 1.75, .25, .62, c, { seg: 14 }); p.ball(0, 1.6, .9, .27, '#ff8a1f', { seg: 10, sy: .42, sz: 1.2 }); eyes(p, 1.9, .77, .25); cheeks(p, 1.62, .74, .42); for (const [x, r] of [[0, 0], [.12, -.4], [-.12, .4]]) p.cone(x, 2.28, .2, .09, .34, c, { seg: 5, rz: r });
    },
    giraffe(p, c) {
      const b = '#d98a1c'; for (const s of [-1, 1]) for (const z of [-.4, .35]) { p.cyl(s * .35, 0, z, .16, .65, c, { seg: 7 }); p.cyl(s * .35, 0, z, .18, .16, b, { seg: 7 }); }
      p.ball(0, .95, -.05, .62, c, { seg: 12, sz: 1.2, sy: .85 }); p.cyl(0, 1, .35, .32, 1.35, c, { seg: 10, r2: .24 }); for (const [x, y, z] of [[.5, 1.05, .1], [-.5, 1.1, .05], [.18, 1.5, .58], [-.16, 1.95, .52]]) p.ball(x, y, z, .15, b, { seg: 6 });
      p.ball(0, 2.6, .42, .48, c, { seg: 12 }); p.ball(0, 2.42, .82, .33, '#ffeaa0', { seg: 10, sy: .75 }); for (const s of [-1, 1]) { p.ball(s * .12, 2.48, 1.12, .045, b, { seg: 5 }); p.cyl(s * .18, 2.95, .35, .055, .34, c, { seg: 5 }); p.ball(s * .18, 3.32, .35, .11, b, { seg: 6 }); p.ball(s * .55, 2.75, .3, .2, c, { seg: 7, sy: .55, sz: .5 }); } eyes(p, 2.72, .8, .25, .12); cheeks(p, 2.45, .76, .37);
    },
    bird(p, c) {
      for (const s of [-1, 1]) { p.cyl(s * .22, 0, .05, .06, .4, '#ff9f43', { seg: 5 }); p.ball(s * .22, .06, .16, .16, '#ff9f43', { seg: 6, sy: .35, sz: 1.5 }); }
      p.ball(0, 1.12, 0, .88, c, { seg: 16, sy: 1.02 }); p.ball(0, .92, .34, .62, '#e4f3ff', { seg: 12 }); for (const s of [-1, 1]) p.ball(s * .85, 1.05, -.05, .5, '#1a55c8', { seg: 9, sx: 1, sz: .9, sy: .8, rz: -s * .5 });
      for (const s of [-1, 0, 1]) { p.cone(s * .12, 1.88, .1, .11, .55, '#1a55c8', { seg: 5, rz: -s * .45 }); p.ball(s * .2, 1, -.95, .2, '#1a55c8', { seg: 6, sz: 2.2, rx: .5 }); } p.cone(0, 1.32, .78, .2, .48, '#ffb02e', { seg: 7, rx: PI / 2 }); bigEyes(p, 1.52, .66, .3, .21); cheeks(p, 1.2, .82, .46);
    },
    whale(p, c) {
      p.ball(0, .85, 0, 1, c, { seg: 16, sy: .82, sz: 1.05 }); p.ball(0, .6, .18, .88, '#e4f3ff', { seg: 14, sy: .68 }); for (const s of [-1, 1]) p.ball(s * 1, .55, .15, .38, '#1a55c8', { seg: 8, sy: .4, rz: -s * .5 });
      p.ball(.75, 1.25, -.75, .34, c, { seg: 8 }); p.ball(1, 1.65, -.8, .24, c, { seg: 7 }); for (const s of [-1, 1]) p.ball(1.05 + s * .32, 1.98, -.8, .34, c, { seg: 8, sy: .5, sz: .5, rz: s * .5 });
      eyes(p, 1.08, .88, .42, .14); cheeks(p, .82, .92, .58); p.box(0, .62, 1.03, .28, .05, .1, '#1a3f8c'); p.cyl(-.1, 1.6, 0, .07, .5, '#9fdcff', { seg: 6 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.ball(-.1 + s * (.12 + i * .15), 2.2 + sin(i * 1.05) * .22, 0, .13, i % 2 ? '#d6f2ff' : '#9fdcff', { seg: 6 });
    },
  };
  const WHO = { red: ['ladybug', 'crab'], yellow: ['duck', 'giraffe'], blue: ['bird', 'whale'] };
  // tắc kè hoa: đầu quay về nam, thân cong, mắt lồi to, đuôi cuộn xoắn ốc. cs: màu từng khúc
  const cham = (p, cs) => {
    const c = i => cs[i % cs.length], sp = '#ffffff'; for (const [x, z] of [[-.5, .3], [.12, .34], [-.5, -.2], [.12, -.2]]) { p.cyl(x, .05, z, .11, .6, c(1), { seg: 6 }); p.ball(x, .1, z + .08, .19, c(1), { seg: 7, sy: .6 }); }
    for (const [i, x, y, r] of [[0, .3, .98, .5], [1, 0, 1.06, .58], [2, -.35, 1.02, .56], [3, -.72, .88, .42]]) p.ball(x, y, 0, r, c(i), { seg: 12 });
    for (let i = 0; i < 5; i++) p.cone(.32 - i * .27, 1.42 + sin((i + .6) * .62) * .14, 0, .13, .3, c(i + 1), { seg: 5 });
    for (let i = 0; i < 17; i++) { const a = -1.35 + i * .5, R = .62 - i * .031; p.ball(-1.3 - sin(a + 1.2) * R * .9, 1.02 - cos(a + 1.2) * R, 0, .23 - i * .008, c(i >> 1), { seg: 7 }); }
    p.ball(.72, 1.42, .2, .55, c(0), { seg: 14 }); p.ball(.8, 1.28, .56, .36, c(0), { seg: 10, sy: .75 }); p.cone(.6, 1.72, -.05, .32, .62, c(1), { seg: 6, rz: .35 });
    for (const s of [-1, 1]) { p.ball(.74 + s * .42, 1.7, .42, .3, c(2), { seg: 10 }); p.ball(.74 + s * .43, 1.72, .59, .21, sp, { seg: 9 }); p.ball(.74 + s * .43, 1.72, .75, .115, INK, { seg: 8 }); p.ball(.8 + s * .33, 1.26, .78, .1, '#ff9fb2', { seg: 6, sz: .5 }); } p.box(.8, 1.12, .87, .24, .06, .06, '#7a2740'); for (const s of [-1, 1]) p.box(.8 + s * .17, 1.14, .85, .16, .06, .06, '#7a2740', { rz: s * .6 });
  };
  const one = k => p => cham(p, [COL[k].c, COL[k].c, COL[k].d]);

  // ---------- đoàn tàu, đầu hướng +z. Đầu máy màu tím kem để không lẫn với ba màu đang học
  const rim = (p, z, w, r = .5) => { for (const s of [-1, 1]) { p.cyl(s * w + .12, r, z, r, .24, DARK, { rz: PI / 2, seg: 14 }); p.cyl(s * w + (s > 0 ? .18 : -.08), r, z, r * .55, .1, CREAM, { rz: PI / 2, seg: 9 }); } };
  const loco = (p, wheel) => {
    p.box(0, .55, 0, 1.9, .3, 4.3, DARK); p.cyl(0, 1.75, -.1, .95, 2, VIO, { rx: PI / 2, seg: 18 }); for (const z of [.1, 1]) p.cyl(0, 1.75, z, .99, .14, CREAM, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.75, 1.88, 1.02, .24, VIO2, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.75, 2.08, .82, .07, CREAM, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.75, 2.12, .34, .24, MINT, { rx: PI / 2, seg: 12 });
    p.cyl(0, 2.5, 1.25, .3, .8, DARK, { seg: 10 }); p.cyl(0, 3.2, 1.25, .34, .55, VIO, { r2: .72, seg: 14 }); p.cyl(0, 3.7, 1.25, .78, .14, CREAM, { seg: 14 }); p.ball(0, 2.7, -.05, .34, MINT, { seg: 10 });
    p.box(0, .85, -1.15, 1.9, .22, 2, VIO2); for (const s of [-1, 1]) { p.soft(s * .95, .85, -1.15, .16, .95, 2.05, VIO, { b: .07 }); p.box(s * .95, 1.75, -1.15, .24, .12, 2.1, CREAM); } p.box(0, .85, -.14, 1.9, 1.1, .14, VIO);
    for (let i = -2; i < 3; i++) p.box(i * .4, .3, 2.45 - Math.abs(i) * .12, .22, .75, .18, i % 2 ? CREAM : MINT, { rx: -.35 }); for (const s of [-1, 1]) { p.ball(s * .72, 1.05, 2.2, .2, '#fffbe0', { seg: 9 }); for (const [z, r] of [[1.4, .46], [.25, .46], [-1.15, .66]]) wheel(s * .98, z, r, MINT); }
  };
  const locoProp = p => loco(p, (x, z, r, c) => { p.cyl(x + .13, r, z, r, .26, DARK, { rz: PI / 2, seg: 14 }); p.cyl(x + (x > 0 ? .2 : -.1), r, z, r * .6, .1, c, { rz: PI / 2, seg: 9 }); });
  C.car({ id: 'tausacmau', name: 'Tàu ba màu', icon: '🚂', speed: 13, seat: [0, .6, -.72], seat2: [0, .6, -1.65], build: loco });
  const wagon = k => p => {
    const { c, d } = COL[k]; p.box(0, .5, 0, 1.8, .24, 4.4, DARK); p.box(0, .7, 0, 2.4, .2, 4.6, d); for (const s of [-1, 1]) { p.soft(s * 1.2, .72, 0, .24, 1.05, 4.7, c, { b: .1 }); p.soft(0, .72, s * 2.25, 2.6, 1.05, .24, c, { b: .1 }); p.box(s * 1.2, 1.72, 0, .34, .13, 4.8, CREAM); p.box(0, 1.72, s * 2.25, 2.74, .13, .34, CREAM); }
    rim(p, -1.45, 1.05); rim(p, 1.45, 1.05); p.box(0, .55, 3, .24, .16, 1.6, DARK);
  };
  const bell = p => { for (const s of [-1, 1]) p.box(s * .62, -.2, 0, .12, 1.35, .14, DARK); p.box(0, 1.1, 0, 1.4, .14, .16, DARK); };
  const cup = p => { p.cyl(0, -.85, 0, .5, .14, '#e8a92e', { seg: 14 }); p.cyl(0, -.75, 0, .44, .7, '#ffc94a', { seg: 14, r2: .2 }); p.ball(0, -.88, 0, .15, DARK, { seg: 7 }); };
  const E0 = 9.4, GAP = 6.1, SL = [-1.45, 1.45, 0], DZ = .6;                             // đầu máy ở E0, các toa cách nhau GAP, chỗ ngồi trong toa

  // cầu vồng khói: ba dải cục khói, để lại trên Xưởng Vẽ sau khi xong việc
  let left = null; const RB = 10.2;
  const smoke = p => { KEYS.forEach((k, j) => { const R = RB - j * 1.15, n = 23 - j * 3; for (let i = 0; i <= n; i++) { const a = PI * i / n, v = sin(i * 12.9 + j * 5) * .5; p.ball(cos(a) * (R + v * .3), sin(a) * (R + v * .3) * .86, v * .5, .92 + v * .42, COL[k].c, { seg: 8 }); } }); for (const s of [-1, 1]) for (const [x, y, r] of [[0, .5, 1.05], [-1.1, .4, .8], [1.1, .4, .8], [.2, 1.1, .8]]) p.ball(s * (RB - 1.1) + x, y, .6, r, '#ffffff', { seg: 8 }); };

  const T = {
    hop: 'Hai bạn nhảy tót lên toa rồi!', carry: 'Bạn này nhờ con đưa lên toa đó.', late: 'Ô, bạn tắc kè hoa tới muộn kìa!', achoo: 'Hắt, hắt, xì!', change: 'Ơ kìa! Bạn đổi màu mất rồi!', thanks: EN('Thank you!'),
    ride: 'Đủ chỗ rồi! Con lên lái tàu nhé.', drive: 'Tu tu! Con lái theo chấm vàng nhé.', gone: 'Tới Xưởng Vẽ rồi! Ơ, tắc kè hoa đâu mất rồi?', peek: EN('Peekaboo!'), trick: 'Bạn đổi màu giống cái toa để trốn đó!', bell: 'Con tới rung chuông tàu nhé!', bow: 'Oa! Khói tàu thành cầu vồng rồi!',
  };
  const find = k => EN(`Find the ${k} ones!`), word = k => EN(`${COL[k].Up}!`), itis = k => EN(`It is ${k}.`), please = k => EN(`${COL[k].Up} wagon, please!`), wag = k => EN(`The ${k} wagon.`), pair = (k, n) => EN(`${COL[k].Up} ${n}, ${k} wagon!`), look = k => EN(`Look in the ${k} wagon!`);

  C.mission({ id: 'btaumau', kid: 'bean', area: 'en', skill: 'en.be_mau', title: 'Đoàn tàu ba màu', icon: '🚃', giver: 'ntrain', levels: 1, total: 4,
    story: h => [`${h} ơi, tàu ba màu sắp chạy rồi!`, 'Bạn màu nào ngồi toa màu đó. Con xếp chỗ nhé?'], end: 'Ai cũng được đi chơi rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, W = C.W, S = C.blocks.train, A = C.blocks.art, bac = m.npc('ntrain'), monkey = Object.values(C.npcs).find(n => n.block === 'art'), bot = () => C.auto && C.auto !== 'walk';
      const [a, b, c] = G.shuffle(KEYS), order = G.shuffle(KEYS), hide = pick([b, c]), cars = {}, crew = []; let B = S, party = 0;
      const spot = q => { C.pal.spot = q; }, note = (...x) => { if (G.BK && G.BK.note) G.BK.note(...x); }, toot = () => { note(520, .22, 'triangle', .12); setTimeout(() => note(660, .4, 'triangle', .12), 230); };
      if (left) left.visible = false; m.clean(() => { spot(null); if (left) left.visible = true; bac.x = bac.home.x; bac.z = bac.home.z; bac.yaw = bac.home.yaw; });
      const wide = (o = {}) => m.shot({ x: B.x + .3, z: B.z + 4, y: 1.8, yaw: 0, dist: 25, pitch: .46, ...o }), near = (x, z, dist = 12, y = 2.2) => m.shot({ x, z, y, yaw: 0, dist, pitch: .32 });
      const stand = async (x, z) => { if (bot()) C.tp(B.x + x, B.z + z); else await m.walk(B.x + x, B.z + z); P.yaw = 0; };

      // ---- tàu đậu ở sân ga: đầu máy phía đông, ba toa nối sau
      order.forEach((k, i) => { cars[k] = { g: m.prop(wagon(k), 0, 0, 0, { sr: 2.4 }).g, i }; });
      const park = () => { order.forEach((k, i) => { const w = cars[k]; w.x = B.x + E0 - GAP * (i + 1); w.z = B.z + DZ; w.yaw = PI / 2; }); };
      park(); let eng = m.prop(locoProp, S.x + E0, 0, S.z + DZ, { ry: PI / 2, sr: 2.4 }), head = { x: S.x + E0, z: S.z + DZ, yaw: PI / 2 }, ring = 0; const post = m.prop(bell, 0, 0, 0, { shadow: false }), cupp = m.prop(cup, 0, 0, 0, { shadow: false });
      const puffs = Array.from({ length: 6 }, (_, i) => m.prop(p => p.ball(0, 0, 0, 1, COL[KEYS[i % 3]].c, { seg: 8, flat: 1 }), S.x, -9, S.z, { shadow: false }));
      const seat = (w, o, y = o ? 1.2 : 1.55) => ({ x: w.x + sin(w.yaw) * o, y, z: w.z + cos(w.yaw) * o });
      const tick = now => {
        if (P.car) head = { x: P.x, z: P.z, yaw: P.yaw };
        for (const k of KEYS) { const w = cars[k]; w.g.position.set(w.x, .14 + (P.car && P.v > 1 ? Math.abs(sin(now * 9 + w.i)) * .05 : 0), w.z); w.g.rotation.y = w.yaw; }
        crew.forEach((r, i) => { if (r.fly) return; const q = seat(cars[r.k], r.o), amp = party ? .75 : P.car ? .22 : .1; r.r.g.position.set(q.x, .14 + q.y + Math.abs(sin(now * (party ? 5 : 3.4) + i * .9)) * amp, q.z); r.r.g.rotation.y = cars[r.k].yaw - PI / 2 + sin(now * 2 + i) * .18; });
        const q = { x: head.x - sin(head.yaw) * .1 + sin(head.yaw) * .45, z: head.z + cos(head.yaw) * .35 }; post.g.position.set(q.x, 2.95, q.z); post.g.rotation.y = head.yaw - PI / 2; cupp.g.position.set(q.x, 4.1, q.z); cupp.g.rotation.z = ring * sin(now * 13) * .55;
        puffs.forEach((f, i) => { const u = (now * .55 + i / 6) % 1, on = P.car || party; f.g.visible = !!on; if (on) { f.g.position.set(head.x + sin(head.yaw) * (1.25 - u * 4), 4.2 + u * 3, head.z + cos(head.yaw) * (1.25 - u * 4)); f.g.scale.setScalar(.2 + .75 * u * (1.7 - u)); } });
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
      // phụt khói màu từ ống khói khi có bạn lên toa
      const whiff = k => { toot(); for (let i = 0; i < 3; i++) { const f = m.prop(p => p.ball(0, 0, 0, .55 + i * .16, COL[k].c, { seg: 8, flat: 1 }), head.x + 1.25, 4.1, head.z, { shadow: false }); f.move(head.x + .4 - i * 1.3, 6 + i * .9, head.z, 1100 + i * 250).then(() => f.remove()).catch(() => {}); } };
      const board = async (r, k, slot, ms = 850) => { const q = seat(cars[k], SL[slot]); r.g.rotation.y = 0; await r.move(q.x, q.y, q.z, ms, 2.8); G.sfx('pop'); whiff(k); const e = { r, k, o: SL[slot] }; crew.push(e); return e; };
      const make = (n, k, x, z, s = .85, y = 0) => m.prop(p => BEAST[n](p, COL[k].c), x, y, z, { s });

      // 1. tìm hai bạn cùng màu
      const nb = pick(WHO[b]), nc = pick(WHO[c]), spots = {}, sp = [[-7.6, 7.4], [-2.7, 6.2], [2.7, 6.2], [7.6, 7.4]].map(([x, z]) => ({ x: S.x + x, z: S.z + z })); let n = 0;
      const item = (w, k, ok) => { const o = { ok, k, w }; o.build = p => p.part(0, 0, 0, q => BEAST[w](q, COL[k].c), (g, t) => { spots[w] = { x: g.parent.position.x, z: g.parent.position.z }; g.position.y = Math.abs(sin(t * 2.6 + w.length)) * .2; g.rotation.y = sin(t * 1.5 + w.length) * .25; }); return o; };
      await m.collect({ key: 'find-' + a, label: `Find the ${a} ones`, items: [...WHO[a].map(w => item(w, a, true)), item(nb, b, false), item(nc, c, false)], spots: sp, shot: { x: S.x + .3, z: S.z + 5.4, y: 1.6, yaw: 0, dist: 25, pitch: .5 }, ask: find(a),
        found: async o => { const r = make(o.w, a, P.x, P.z, .88, 1); await Promise.all([board(r, a, n++), m.say(word(a))]); }, explain: o => itis(o.k), after: T.hop });

      // 2. đội một bạn tới đúng toa; bạn còn lại tự nhảy lên toa của mình
      const G2 = w => spots[w] || sp[0]; C.freeze(true); wide(); spot({ x: S.x + 3, z: S.z + 13.4 }); const rb = make(nb, b, G2(nb).x, G2(nb).z), rc = make(nc, c, G2(nc).x, G2(nc).z, .92);
      await Promise.all([stand(-1.5, 11.6), board(rc, c, 0), m.say(T.carry), (async () => { await m.nap(900); await rb.move(P.x, 2.5, P.z, 700, 1.5); })()]); rb.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, q => BEAST[nb](q, COL[b].c), .8) }); G.sfx('pop');
      const pad = k => ({ x: cars[k].x, z: cars[k].z + 4.3 }), opt = (k, ok) => ({ ok, k, color: COL[k].c, at: pad(k) });
      await m.choose({ key: 'wagon-' + b, label: `${COL[b].Up} wagon`, options: [opt(b, true), opt(pick([a, c]), false)], ask: please(b), explain: o => wag(o.k),
        after: async () => { m.carry(null); await Promise.all([board(make(nb, b, P.x, P.z, .92, 2.4), b, 0), m.say(pair(b, nb))]); } });

      // 3. tắc kè hoa tới muộn, tới đúng toa thì hắt xì, đổi màu
      C.freeze(true); wide(); spot({ x: S.x - 6.5, z: S.z + 12.4 }); let kid = m.prop(one(c), S.x + 14, 0, S.z + 11, { s: 1.05 }); const run = (async () => { for (let i = 1; i < 5; i++) { await kid.move(S.x + 14 - i * 3.2, 0, S.z + 11, 330, .8); G.sfx('pop'); } })();
      await Promise.all([run, stand(-1.5, 11.6), m.say(T.late)]); await kid.move(P.x, 2.4, P.z, 450, 1.4); kid.remove(); const hold = f => m.carry({ build: p => p.at(.1, 0, 0, 0, f) }); hold(one(c)); C.freeze(false);
      await m.go(pad(c), { say: please(c), icon: COL[c].icon, r: 2.4 }); C.freeze(true); P.yaw = 0; spot({ x: P.x + 3.4, z: P.z + 1.6 }); near(P.x, P.z, 12, 2.9);
      const boom = (x, y, z, k) => { for (let i = 0; i < 9; i++) { const t = i * PI / 4.5, f = m.prop(p => p.ball(0, 0, 0, .34, i % 3 ? COL[k].c : '#ffffff', { seg: 7, flat: 1 }), x, y, z, { shadow: false }); f.move(x + cos(t) * 3, y + sin(t) * 2.2, z + .8, 700).then(() => f.remove()).catch(() => {}); } };
      await m.nap(350); const shake = t => { if (P.held) P.held.rotation.z = sin(t * 38) * .09; }; W.ticks.add(shake); m.clean(() => W.ticks.delete(shake)); await m.say(T.achoo); W.ticks.delete(shake); note(900, .25, 'sawtooth', .1, 220); boom(P.x, 4, P.z, a); hold(one(a)); C.jump(); await m.say(T.change);
      wide(); spot({ x: S.x + 3, z: S.z + 13.4 }); await stand(-1.5, 11.6);
      let cr; await m.choose({ key: 'wagon-' + a, label: `${COL[a].Up} wagon`, options: [opt(a, true), opt(pick([b, c]), false)], ask: please(a), explain: o => wag(o.k),
        after: async () => { m.carry(null); const r = m.prop(one(a), P.x, 2.4, P.z, { s: .8 }); [cr] = await Promise.all([board(r, a, 2), m.say(T.thanks)]); } });

      // 4. lái tàu tới Xưởng Vẽ; giữa đường tắc kè hoa hắt xì, bay sang toa khác
      spot(null); wide(); const go = m.ride('tausacmau', { at: { x: S.x + E0, z: S.z + DZ }, say: T.ride }), car = W.garage[W.garage.length - 1]; car.yaw = PI / 2; car.g.rotation.y = PI / 2; eng.remove(); await go;
      let hist = [{ x: P.x, z: P.z }, { x: P.x - 60, z: P.z }]; const back = d => { let q = { x: P.x, z: P.z }; for (const h of hist) { const L = hyp(h.x - q.x, h.z - q.z); if (L >= d && L > 0) return { x: q.x + (h.x - q.x) * d / L, z: q.z + (h.z - q.z) * d / L }; d -= L; q = h; } return q; };
      const trail = () => {
        if (!P.car) return; const h = hist[0], d = hyp(P.x - h.x, P.z - h.z); if (d > 9) hist = [{ x: P.x, z: P.z }, { x: P.x - sin(P.yaw) * 60, z: P.z - cos(P.yaw) * 60 }]; else if (d > .35) { hist.unshift({ x: P.x, z: P.z }); if (hist.length > 220) hist.length = 220; }
        order.forEach((k, i) => { const w = cars[k], f = back(GAP * (i + 1) - 1.6), r = back(GAP * (i + 1) + 1.6); w.x = (f.x + r.x) / 2; w.z = (f.z + r.z) / 2; w.yaw = Math.atan2(f.x - r.x, f.z - r.z); });
        m.shot({ x: P.x - 6, z: P.z, y: 2, yaw: 0, dist: 26, pitch: .6 });
      };
      W.ticks.add(trail); const off = () => W.ticks.delete(trail); m.clean(off); toot(); const zR = C.road(5);
      await m.go({ x: S.x + 4, z: zR - 1 }, { say: T.drive, icon: '🚂' }); await m.go({ x: C.road(3) + 6, z: zR }, { icon: '🚂' });
      const drift = (async () => {                                                      // bay vèo từ toa này sang toa kia, đáp xuống thì đổi màu
        const from = cars[a], to = cars[hide]; cr.fly = true; note(900, .25, 'sawtooth', .1, 220); boom(cr.r.g.position.x, 3.4, cr.r.g.position.z, hide);
        await m.tween(1300, u => { const p = seat(from, cr.o), q = seat(to, SL[1]); cr.r.g.position.set(p.x + (q.x - p.x) * u, 1 + sin(u * PI) * 3.6, p.z + (q.z - p.z) * u); cr.r.g.rotation.y = u * PI * 4; }); cr.r.remove(); crew.splice(crew.indexOf(cr), 1); cr = { r: m.prop(one(hide), P.x, 1, P.z, { s: .8 }), k: hide, o: SL[1] }; crew.push(cr); G.sfx('pop');
      })(); drift.catch(() => {});
      await m.go({ x: A.x, z: zR }, { icon: '🎨' }); await drift;

      // 5. tắc kè hoa trốn ở đâu? Chỉ còn hai con mắt trên thành toa
      C.freeze(true); C.noCar = true; off(); m.unride(); W.garage = W.garage.filter(x => x !== car); C.scene.remove(car.g); B = A; park(); head = { x: A.x + E0, z: A.z + DZ, yaw: PI / 2 }; eng = m.prop(locoProp, head.x, 0, head.z, { ry: PI / 2, sr: 2.4 }); G.sfx('star');
      crew.splice(crew.indexOf(cr), 1); cr.r.remove(); bac.x = A.x - 12.6; bac.z = A.z + 8.8; const wx = cars[hide].x, wz = cars[hide].z;
      const peep = m.prop(p => p.part(0, 0, 0, q => { for (const s of [-1, 1]) { q.ball(s * .5, 0, 0, .46, COL[hide].d, { seg: 12 }); q.ball(s * .5, .02, .24, .34, '#ffffff', { seg: 10 }); q.ball(s * .5, .02, .5, .17, INK, { seg: 8 }); } }, (g, t) => { g.scale.y = t % 2.4 < .16 ? .12 : 1; g.rotation.z = sin(t * 1.4) * .06; }), wx, 1.05, wz + 1.3, { shadow: false });
      C.tp(A.x - 1.5, A.z + 11.6); P.yaw = PI; spot({ x: A.x + 3, z: A.z + 13.4 }); wide(); await m.say(T.gone);
      await m.choose({ key: 'look-' + hide, label: `Look in the ${hide} wagon`, options: [opt(hide, true), opt(pick(KEYS.filter(k => k !== hide)), false)], ask: look(hide), explain: o => wag(o.k),
        after: async () => {
          spot(cars[hide].i === 2 ? { x: wx + 6.4, z: wz + 3 } : { x: wx - 5.6, z: wz + 4.2 }); near(wx + .4, wz + 2.4, 14, 2.2); if (!bot()) await m.walk(wx - 2.6, wz + 4.6); P.yaw = .5; peep.remove(); boom(wx, 2.4, wz + 1.6, hide); G.sfx('star'); kid = m.prop(one(hide), wx, 1, wz, { s: 1.25 }); await kid.move(wx + .6, 0, wz + 3.6, 650, 2.6); let on = 1; const hopp = t => { if (on) kid.g.position.y = .14 + Math.abs(sin(t * 6)) * .45; }; W.ticks.add(hopp); m.clean(() => W.ticks.delete(hopp));
          await m.say(T.peek); await m.say(T.trick); on = 0; W.ticks.delete(hopp);
        } });

      // kết: rung chuông, khói thành cầu vồng
      spot(null); wide(); const eq = { x: head.x - 1.2, z: head.z + 4.2 }; await m.go(eq, { say: T.bell, icon: '🔔', r: 2.2 }); C.freeze(true); await kid.move(P.x, 2.4, P.z, 600, 2); kid.remove(); hold(p => cham(p, KEYS.map(k => COL[k].c))); P.yaw = 0; spot({ x: P.x - 3, z: P.z + 1.2 });
      near(head.x - 1.6, head.z + 1.5, 15, 3); ring = 1; for (let i = 0; i < 4; i++) { note(i % 2 ? 784 : 988, .5, 'sine', .16); await m.nap(300); } party = 1; const mk = monkey && m.npc(monkey.id); if (mk) mk.anim = 'cheer'; bac.anim = 'cheer';
      if (!left) { const p = new C.Paint(); smoke(p); left = p.mesh(); left.position.set(A.x - .6, .1, A.z - 1.9); C.scene.add(left); } left.visible = true; left.scale.setScalar(.01); wide({ y: 4.6, dist: 29, pitch: .3, z: A.z + 2 }); G.sfx('win');
      await m.tween(1500, u => left.scale.set(Math.max(.01, u), Math.max(.01, u), 1)); G.burst(innerWidth / 2, innerHeight * .35); P.anim = 'cheer'; await m.say(T.bow); P.anim = 'idle'; ring = 0; await m.nap(500);
    },
    lines: () => [...Object.values(T), ...KEYS.flatMap(k => [find(k), word(k), itis(k), please(k), wag(k), look(k), ...WHO[k].map(n => pair(k, n))])] });
})();


// Nhiệm vụ Bean: Chiếc giỏ háu ăn. Cô Mèo gửi giỏ trái cây tặng bà, nhưng chiếc giỏ mọc chân, tự xin ăn bằng tiếng Anh: táo, chuối, cam, rồi nuốt luôn hai quả dưa hấu.
// Bụng giỏ tròn vo như quả bóng, con đẩy giỏ lăn tới nhà bà, và… giỏ ợ một cái, nửa quả dưa bay lên đầu bà thành cái mũ!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const RED = '#f0382e', YEL = '#ffd52e', ORA = '#ff8a1c', LEAF = '#5cc54a', FLESH = '#ff4b57', RIND = '#2f9a45', RIND2 = '#9be06c', STRAW = '#eab667', STRAW2 = '#cf8f43', RIM = '#a8622c';

  // ---------- trái cây: vẽ quanh gốc, cao khoảng 2, mỗi hình là MỘT quả
  const apple = p => { for (const s of [-1, 1]) p.ball(s * .26, .88, 0, .78, RED, { seg: 16 }); p.ball(-.5, 1.25, .5, .14, '#ffc2ba', { seg: 7 }); p.cyl(0, 1.45, 0, .09, .5, '#6b4a35', { seg: 7, rz: -.15 }); p.ball(.44, 1.85, 0, .38, LEAF, { seg: 9, sy: .4, sz: .6, rz: .3 }); };
  let tube = null; const banana = p => {
    if (!tube) { const V = p.T.Vector3, at = u => { const a = -1.35 + u * 2.7; return new V(sin(a) * 1.15, 1.6 - cos(a) * 1.15, 0); }, cv = new p.T.CatmullRomCurve3([...Array(9)].map((_, i) => at(i / 8))), n = 20, k = 10; tube = new p.T.TubeGeometry(cv, n, 1, k); const q = tube.attributes.position, v = new V(); for (let i = 0; i <= n; i++) { const c = cv.getPointAt(i / n), w = .17 + .29 * Math.sqrt(sin(PI * i / n)); for (let e = 0; e <= k; e++) { v.fromBufferAttribute(q, i * (k + 1) + e).sub(c).multiplyScalar(w).add(c); q.setXYZ(i * (k + 1) + e, v.x, v.y, v.z); } } }
    p.raw(tube, 0, 0, 0, 1, 1, 1, YEL); p.ball(-1.12, 1.35, 0, .19, '#6b4a25', { seg: 8 }); p.cyl(1.1, 1.3, 0, .17, .5, '#8fae3a', { r2: .13, seg: 8, rz: -.25 });
  };
  const orange = p => { p.ball(0, .85, 0, .85, ORA, { seg: 18 }); p.ball(-.35, 1.22, .62, .13, '#ffd09a', { seg: 7 }); p.cyl(0, 1.64, 0, .09, .16, '#4d7a35', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .3, 1.78, 0, .31, LEAF, { seg: 8, sy: .35, sz: .55, rz: s * .3 }); };
  // vỏ dưa: các múi xanh đậm, xanh nhạt xen nhau, từ góc a0 tới a1 tính từ đỉnh
  const rind = (p, y, r, a0, a1, o = {}) => { for (let i = 0; i < 14; i++) p.raw(new p.T.SphereGeometry(r, 3, 12, i * PI / 7, PI / 7, a0, a1 - a0), 0, y, o.z || 0, 1, 1, 1, i % 2 ? RIND2 : RIND, { flat: 1, ...o }); };
  const seeds = (p, y, z, k) => { for (let i = 0; i < 9; i++) { const a = i * PI / 4, r = i === 8 ? 0 : k * .6; p.ball(cos(a) * r, y + sin(a) * r, z, k * .085, INK, { seg: 6, sy: 1.5, sz: .5, rz: a - PI / 2 }); } };
  // dưa hấu: quả tròn to, cắt một miếng phía trước nên thấy ruột đỏ có hạt
  const melon = p => { const r = 1.25, c = .95, z = r * cos(c), k = r * sin(c); rind(p, r, r, c, PI, { rx: PI / 2 }); p.cyl(0, r, z - .04, k, .05, '#f6ffdf', { rx: PI / 2, seg: 26, flat: 1 }); p.cyl(0, r, z - .01, k * .88, .06, FLESH, { rx: PI / 2, seg: 26, flat: 1 }); seeds(p, r, z + .06, k); p.cyl(0, r * 2 - .05, -.1, .08, .32, '#6b8a35', { seg: 6, rz: .3 }); };
  // nửa quả dưa úp xuống làm mũ, vành trắng đỏ ở dưới; gốc ở ngang vành
  const helmet = p => { rind(p, 0, 1, 0, PI / 2); p.ring(0, 0, 0, .95, .09, '#f6ffdf', { rx: PI / 2, seg: 24 }); p.ring(0, -.07, 0, .87, .09, FLESH, { rx: PI / 2, seg: 24 }); p.cyl(0, .96, 0, .08, .34, '#6b8a35', { seg: 6, rz: .35 }); };
  const slice = p => { for (const [r, d, c] of [[1.45, .5, RIND], [1.3, .54, '#f6ffdf'], [1.18, .58, FLESH]]) { const s = new p.T.Shape(); s.moveTo(-r, 0); s.absarc(0, 0, r, PI, 2 * PI, false); s.lineTo(-r, 0); p.raw(new p.T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 18 }), 0, 1.5 + (d - .5) * .4, -d / 2, 1, 1, 1, c, { flat: 1 }); } for (const [x, y] of [[-.7, 1.2], [-.25, 1.15], [.25, 1.15], [.7, 1.2], [-.42, .8], [0, .7], [.42, .8]]) p.ball(x, y, .3, .08, INK, { seg: 6, sy: 1.5, sz: .5 }); };
  const F = { apple: { t: EN('An apple.'), b: apple }, banana: { t: EN('A banana.'), b: banana }, orange: { t: EN('An orange.'), b: orange }, watermelon: { t: EN('A watermelon.'), b: melon } };
  const BANANA = `<svg viewBox="0 0 100 100" style="width:44px;height:44px"><path d="M16 14q-6 34 24 58 28 18 50-2 2-8-6-10-24 6-38-12-14-18-16-38Z" fill="${YEL}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M15 16l14-3-2-9h-9Z" fill="#7a5a2f"/></svg>`;

  // ---------- hai cái cây ở quảng trường
  const orangeTree = p => { p.cyl(0, 0, 0, .55, 2.6, '#8a5a34', { seg: 10, r2: .4 }); p.ball(0, 4.1, 0, 2.1, '#4fb044', { seg: 16, top: '#86d863' }); for (const s of [-1, 1]) p.ball(s * 1.45, 3.4, .1, 1.35, '#4fb044', { seg: 12, top: '#86d863' }); for (const [x, y, z] of [[-1.75, 3, 1.35], [-.65, 3.1, 1.85], [.6, 3.6, 2.05], [1.7, 3.3, 1.35], [.95, 4.9, 1.7], [-.8, 4.6, 2]]) { p.ball(x, y, z, .5, ORA, { seg: 12 }); p.ball(x, y + .48, z, .17, '#3f8a35', { seg: 6, sy: .5 }); } };
  const bananaTree = p => {
    for (let i = 0; i < 6; i++) p.cyl(sin(i * .3) * .25, i * .62, 0, .42 - i * .03, .66, i % 2 ? '#a9bd5a' : '#94ab4b', { seg: 10 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .2; p.ball(.25 + cos(a) * 1.5, 4.1 + (i % 2) * .35, sin(a) * 1.3 - .3, 1.65, i % 2 ? '#62c94c' : '#4fb044', { seg: 10, sy: .1, sz: .3, ry: -a, rz: -.3 }); }
    for (const [x, y, k] of [[-.75, 2.9, .85], [1.05, 2.7, .85]]) { p.cyl(x, y + .75, .9, .08, .7, '#7f9a40', { seg: 6 }); for (const e of [-1, 0, 1]) p.at(x, y - .75, 1 + e * .02, e * .95, q => { for (let i = 0; i < 9; i++) { const a = -.2 + i * .22; q.ball(-.1 + (1 - cos(a)) * .75, 1.6 - sin(a) * 1.05, .32, .29 - Math.abs(i - 4) * .025, i === 8 ? '#7a5a2f' : YEL, { seg: 8 }); } }, k); }
  };

  // ---------- chiếc giỏ mây. gang: chỗ trái cây nằm; st: { walk, eat }
  const R = y => 1.12 + y * .24, brick = (p, r0, rows, h) => { for (let j = 0; j < rows; j++) for (let i = 0; i < 16; i++) { const a = (i + (j % 2) / 2) * PI / 8, r = r0(j * h + h / 2); p.soft(sin(a) * r, j * h + .02, cos(a) * r, r * .43, h - .04, .2, (i + j) % 2 ? STRAW : STRAW2, { ry: a, b: .08 }); } };
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, '#ffffff', { seg: 14, sz: .6 }); p.ball(s * dx - s * r * .1, y - r * .05, z + r * .42, r * .56, INK, { seg: 10, sz: .5 }); p.ball(s * dx + r * .15, y + r * .25, z + r * .72, r * .2, '#ffffff', { seg: 6, sz: .5 }); p.ball(s * dx * 1.95, y - r * 1.3, z - r * .5, r * .6, '#ff8fa6', { seg: 8, sz: .4 }); } };
  const FILL = { apple: [apple, -.62, .15, .5, .7, .2], banana: [banana, .62, .12, .55, .68, -.3], banana2: [banana, .5, .3, .05, .68, .5], orange: [orange, 0, .1, .75, .55, 0], orange2: [orange, -.75, .1, -.3, .55, 0], orange3: [orange, .8, .1, -.45, .5, 0], melon: [melon, 0, .15, -.35, .72, 0] };
  const basket = (st, list, o = {}) => p => {
    const lift = o.plain ? 0 : .8; if (!o.plain) for (const s of [-1, 1]) p.part(s * .55, 1, .1, q => { q.cyl(0, -.8, 0, .17, .9, STRAW2, { seg: 8 }); q.soft(0, -1, .14, .62, .42, .95, '#ff4d5e', { b: .18 }); q.box(0, -1, .14, .64, .1, .97, '#ffffff'); }, (g, t) => { g.rotation.x = st.walk ? sin(t * 14) * .8 * s : 0; });
    p.at(0, lift, 0, 0, q => {
      q.cyl(0, 0, 0, 1.02, 1.6, '#9a5a28', { r2: 1.42, seg: 20 }); brick(q, R, 4, .4); q.cyl(0, 1.58, 0, 1.44, .06, '#6e3d18', { seg: 22, flat: 1 }); q.ring(0, 1.62, 0, 1.5, .15, RIM, { rx: PI / 2, seg: 26 }); q.ring(0, .06, 0, 1.12, .1, RIM, { rx: PI / 2, seg: 22 });
      q.raw(new q.T.TorusGeometry(1.45, .13, 8, 22, PI), 0, 1.62, -.1, 1, 1, 1, RIM); q.ball(-1.45, 1.95, .02, .26, '#ff7aa2', { seg: 9 }); for (const s of [-1, 1]) q.ball(-1.45, 1.95 + s * .32, .02, .3, '#ff9fc0', { seg: 9, sy: .75, sz: .5 });
      list.forEach(k => { const [f, x, y, z, s, a] = FILL[k]; q.at(x, 1.5 + y, z, a, f, s); });
      if (!o.plain) eyes(q, 1.12, 1.42, .46, .36);
    });
    if (!o.plain) p.part(0, lift + .56, 1.36, q => { q.ball(0, 0, 0, .36, '#7a2433', { seg: 14, sy: .55, sz: .4 }); q.ball(0, -.08, .09, .22, '#ff7d8c', { seg: 9, sy: .45, sz: .4 }); q.box(0, .08, .11, .3, .08, .08, '#ffffff'); }, (g, t) => { g.scale.set(1, st.eat ? 1.2 + sin(t * 18) * .9 : 1, 1); });
  };
  // giỏ no căng thành quả bóng: đan ô quanh trục x nên lăn rất đẹp; tâm ở gốc, bán kính 1.75
  const RB = 1.75, ball = p => {
    p.ball(0, 0, 0, RB - .06, '#9a5a28', { seg: 20, flat: 1 }); for (let j = -2; j < 3; j++) for (let i = 0; i < 14; i++) { const a = j * .5, b = (i + (j & 1) / 2) * PI / 7; p.raw(new p.T.SphereGeometry(1, 8, 6), sin(a) * (RB - .06), -sin(b) * cos(a) * (RB - .06), cos(b) * cos(a) * (RB - .06), .42, .37 * cos(a) + .02, .14, (i + j) & 1 ? STRAW : STRAW2, { rx: b, ry: a, flat: 1 }); }
    for (const s of [-1, 1]) { p.ball(s * 1.62, 0, 0, .5, RIM, { seg: 14 }); p.cyl(s * 1.85, 0, 0, .14, .42, STRAW2, { seg: 8, rz: -s * PI / 2 }); p.soft(s * 2.35, -.28, .1, .34, .5, .8, '#ff4d5e', { b: .15 }); }
    eyes(p, .5, 1.62, .52, .42); for (const s of [-1, 1]) p.ring(s * .52, .5, 1.86, .3, .05, '#7ab8ff', { seg: 14 }); p.ball(0, -.28, 1.7, .4, '#7a2433', { seg: 12, sy: .4, sz: .35 }); p.ball(0, -.33, 1.8, .26, '#ff7d8c', { seg: 9, sy: .4, sz: .3 });
  };
  const paw = () => { const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = '175px'; return { dom: e, y: 2 }; };

  const T = {
    take: 'Chiếc giỏ ở kia kìa. Con tới lấy giỏ nhé.', legs: 'Ơ kìa! Chiếc giỏ mọc chân, đòi ăn rồi!', apple: EN('An apple, please!'), yum1: EN('Yum! An apple!'), two: EN('Two bananas, please!'), yum2: EN('Yum! Two bananas!'),
    plaza: 'Giỏ vẫn còn đói. Mình ra quảng trường nhé!', tree: EN('Find the orange tree!'), yum3: EN('Yum! Oranges!'), melon: EN('Find the watermelons!'), yum4: EN('Yum! Watermelons!'),
    push: 'Ôi, bụng giỏ tròn vo! Con đẩy giỏ tới nhà bà nhé.', what: 'Ôi, quả bóng gì mà to thế này?', burp: 'Bụng giỏ kêu ùng ục. Ợ! Ợ! Ợ!', hat: 'Ha ha! Dưa hấu thành mũ của bà rồi!', hug: EN('Thank you! Come here!'), gift: 'Bà tặng con cái mũ dưa hấu giống bà nè!',
  };
  const NUM = ['', 'One banana.', 'Two bananas.', 'Three bananas.', 'Four bananas.', 'Five bananas.', 'Six bananas.'].map(s => s && EN(s)), TREE = EN('A banana tree.');

  C.mission({ id: 'bthucan', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Chiếc giỏ háu ăn', icon: '🧺', giver: 'nmarket', levels: 1, total: 4,
    story: h => [`${h} ơi, cô gửi trái cây tặng bà ngoại.`, 'Con mang giỏ trái cây cho bà giúp cô nhé?'], end: 'Giỏ no rồi, bà vui rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, M = C.blocks.market, Q = C.blocks.plaza, H = C.blocks.home, gran = C.who('nhome'), at = (x, z, b = M) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o, b, y = 0) => { const q = at(x, z, b); return m.prop(f, q.x, y, q.z, o); };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, cam = (x, z, dist, b, y = 1.8, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, also = p => { p.catch(() => {}); return p; }, gio = t => m.say(t, 'gio');
      m.clean(() => { bum(null); if (gran && gran.home) { gran.x = gran.home.x; gran.z = gran.home.z; gran.yaw = gran.home.yaw; } });

      // ---- chiếc giỏ: 'stay' đứng nhìn bé, 'follow' lon ton chạy theo, 'ball' là quả bóng lăn trước mặt bé
      const S = 1.25, B = { mode: 'none', r: null, x: 0, z: 0, yaw: 0, roll: 0, fat: 0, hop: 0, st: {}, list: [] }, dance = []; let hat = null, last = C.now, face = false;
      const near = (a, b, k) => a + (((b - a + PI * 5) % (2 * PI)) - PI) * k;
      const tick = t => {
        const dt = Math.min(.1, t - last), g = B.r && B.r.g; last = t; dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 3.6 + i * .8)) * .6; r.g.rotation.y = sin(t * 1.8 + i) * .3; });
        if (face) gran.yaw = 0; if (hat) { hat.g.position.set(gran.x, .14 + gran.v.g.position.y + 2.62, gran.z); hat.g.rotation.set(.05, gran.yaw, -.1); }
        if (!g || B.mode === 'none') return;
        if (B.mode === 'follow') {
          const tx = P.x - sin(P.yaw) * 3 - cos(P.yaw) * 1.9, tz = P.z - cos(P.yaw) * 3 + sin(P.yaw) * 1.9, dx = tx - B.x, dz = tz - B.z, d = hyp(dx, dz); B.st.walk = d > .5; if (d > 24) { B.x = tx; B.z = tz; } else if (d > .5) { const s = Math.min(d, Math.max(4, d * 3) * dt); B.x += dx / d * s; B.z += dz / d * s; B.yaw = near(B.yaw, Math.atan2(dx, dz), Math.min(1, dt * 10)); }
        } else if (B.mode === 'stay') B.yaw = near(B.yaw, 0, Math.min(1, dt * 7));
        if (B.mode === 'ball') {
          const tx = P.x + sin(P.yaw) * 3, tz = P.z + cos(P.yaw) * 3, d = hyp(tx - B.x, tz - B.z), k = d > 24 ? 1 : 1 - Math.exp(-dt * 12); B.x += (tx - B.x) * k; B.z += (tz - B.z) * k; B.yaw = near(B.yaw, P.yaw, Math.min(1, dt * 8)); if (d < 24) B.roll += P.v * dt / RB;
        }
        if (B.ball) { g.rotation.order = 'YXZ'; g.position.set(B.x, .14 + RB + B.hop + (B.mode === 'ball' && P.v > 1 ? Math.abs(sin(t * 6)) * .35 : 0), B.z); g.rotation.set(B.roll, B.yaw, B.mode === 'show' ? sin(t * 2.4) * .06 : 0); }
        else { const q = B.st.eat ? sin(t * 18) * .06 : sin(t * 3) * .02; g.position.set(B.x, .14 + B.hop + (B.st.walk ? Math.abs(sin(t * 14)) * .3 : 0), B.z); g.rotation.set(0, B.yaw, B.st.walk ? sin(t * 14) * .08 : 0); g.scale.set(S * (1 + B.fat - q), S * (1 + q), S * (1 + B.fat - q)); }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const look = (list = B.list, o) => { if (B.r) B.r.remove(); B.list = list; B.r = m.prop(basket(B.st, list, o), B.x, 0, B.z, { s: S, sr: 1.9 }); B.r.g.rotation.y = B.yaw; };
      const hopTo = async (x, z, b, ms = 700) => { const q = at(x, z, b), a = { x: B.x, z: B.z }; B.mode = 'move'; B.st.walk = 1; if (hyp(q.x - a.x, q.z - a.z) > .5) B.yaw = Math.atan2(q.x - a.x, q.z - a.z); await m.tween(ms, u => { B.x = a.x + (q.x - a.x) * u; B.z = a.z + (q.z - a.z) * u; }); B.st.walk = 0; B.mode = 'stay'; };
      const gulp = async (f, from, s = .8, arc = 2.6) => { const r = m.prop(f, from.x, from.y == null ? 2 : from.y, from.z, { s, shadow: false }); B.st.eat = 1; await r.move(B.x, 2.6, B.z + .3, 650, arc); r.remove(); G.sfx('pop'); note(260, .16, 'square', .07, 150); };
      const chew = async () => { await m.nap(500); B.st.eat = 0; };

      // mở: tới lấy giỏ, chiếc giỏ mọc chân bật dậy
      { const q = at(-1.5, 1.6); B.x = q.x; B.z = q.z; } look([], { plain: 1 }); await m.go({ x: B.x, z: B.z + 2.6 }, { say: T.take, r: 2.2, icon: '🧺' });
      lock(); bum(at(-6.6, 4.6)); cam(-1, 1.8, 13); await stand(2.8, 4.4); P.yaw = -PI * .7; await m.tween(900, u => { B.r.g.rotation.z = sin(u * 34) * .12; }); look([]); B.mode = 'stay'; G.sfx('star'); await m.tween(700, u => { B.hop = sin(u * PI) * 1.8; }); B.hop = 0; await m.say(T.legs);

      // 1. giỏ xin một quả táo
      const w1 = pick(['banana', 'watermelon']), opt = (k, ok) => ({ ok, k, ...paw(), build: p => p.at(0, .2, 0, 0, F[k].b, k === 'watermelon' ? 1.1 : 1.35) }), back = also(hopTo(0, .2));
      await m.choose({ key: 'apple', label: 'An apple', gap: 9.6, options: [opt('apple', true), opt(w1, false)], ask: () => gio(T.apple), explain: o => gio(F[o.k].t) }); await back;
      lock(); bum(at(-6.4, 4.8)); cam(.4, 1.4, 13.5); await stand(3.8, 3.6); P.yaw = -PI * .7; await gulp(apple, P); look(['apple']); const c1 = also(chew()); await gio(T.yum1); await c1;

      // 2. hai quả chuối
      await hopTo(-1.4, -.8); await m.count({ key: 'bananas-2', label: 'Two bananas', n: 2, spread: 4, item: { icon: BANANA, build: banana }, ask: () => gio(T.two), explain: g => gio(NUM[g]) });
      lock(); bum(at(-7, 4.6)); cam(-1, .8, 13.5); await stand(2.6, 3.2); P.yaw = -PI * .7; await gulp(banana, P); look(['apple', 'banana']); await gulp(banana, P); look(['apple', 'banana', 'banana2']); const c2 = also(chew()); await gio(T.yum2); await c2;

      // 3. giỏ chạy theo ra quảng trường, tìm cây cam
      let sd = 1, ot = null; const grow = f => p => p.at(0, 0, -4.3, 0, f);        // cây nằm sau bệ, cùng đổi chỗ với bệ; chọn xong thì cây ở lại
      free(); B.mode = 'follow'; await m.go('plaza', { say: T.plaza, icon: '🍊' }); const b3 = also(hopTo(0, .6, Q));
      await m.choose({ key: 'orange-tree', label: 'The orange tree', at: 'plaza', gap: 12.8, shot: { y: 2.6, dist: 21, pitch: .42 }, options: [{ ok: true, ...paw(), build: grow(orangeTree) }, { ok: false, ...paw(), build: grow(bananaTree) }], ask: () => gio(T.tree), explain: () => gio(TREE), after: async () => { sd = P.x > Q.x ? 1 : -1; ot = put(orangeTree, sd * 6.4, .2, { sr: 2.4 }, Q); put(bananaTree, -sd * 6.4, .2, { sr: 2.4 }, Q); } }); await b3;
      // rung cây: quả đầu tiên nảy trên đầu bé rồi mới rơi vào giỏ
      lock(); bum(at(-sd * 5, 6.4, Q)); cam(sd * 2.6, 1.4, 17, Q, 2.6); await stand(sd * 4.4, 4, Q); P.yaw = -sd * PI * .3;
      await m.tween(900, u => { ot.g.rotation.z = sin(u * 30) * .07; }); const tp = at(sd * 5.6, 1.9, Q), first = m.prop(orange, tp.x, 3.4, tp.z, { s: .6, shadow: false }); await first.move(P.x, 2.5, P.z, 450); G.sfx('pop'); note(500, .15, 'triangle', .12, 900); first.remove(); await gulp(orange, { x: P.x, y: 2.5, z: P.z }, .6, 2);
      look([...B.list, 'orange']); await gulp(orange, { ...tp, y: 3.6 }, .6); await gulp(orange, { ...tp, y: 3.2 }, .6); look([...B.list, 'orange2', 'orange3']); const c3 = also(chew()); await gio(T.yum3); await c3;

      // 4. hai quả dưa hấu to: nuốt chửng, bụng phình ra
      const w4 = pick(['apple', 'banana']); await hopTo(0, .4, Q, 300);
      await m.collect({ key: 'watermelons', label: 'Find the watermelons', at: 'plaza', spots: [[-6, 5], [0, 7.4], [6, 5]].map(a => at(...a, Q)), items: [{ ok: true, build: p => p.at(0, 0, 0, 0, melon, 1.15) }, { ok: true, build: p => p.at(0, 0, 0, 0, melon, 1.15) }, { ok: false, k: w4, build: p => p.at(0, 0, 0, 0, F[w4].b, 1.2) }], ask: () => gio(T.melon), explain: o => gio(F[o.k].t),
        found: async () => { await gulp(melon, P, .9, 3); const f0 = B.fat; await m.tween(350, u => { B.fat = f0 + .17 * u; }); B.st.eat = 0; } });
      lock(); bum(at(-5.4, 6.4, Q)); cam(.8, 2.6, 14, Q, 2); await stand(-2.6, 4.6, Q); P.yaw = PI * .75; await gio(T.yum4);
      // phình thành quả bóng rồi lăn tới trước mặt bé
      await m.tween(900, u => { B.fat = .34 + .25 * u + sin(u * 40) * .04; }); B.r.remove(); B.ball = 1; B.yaw = B.roll = 0; B.mode = 'show'; G.sfx('star'); note(180, .4, 'sine', .2, 420); B.r = m.prop(ball, B.x, RB, B.z, { sr: 2.2 }); await m.tween(500, u => { B.hop = sin(u * PI) * 1.4; }); B.hop = 0;
      { const a = { x: B.x, z: B.z }, q = { x: P.x + 3, z: P.z }; await m.tween(700, u => { B.x = a.x + (q.x - a.x) * u; B.z = a.z + (q.z - a.z) * u; }); P.yaw = PI / 2; }
      const g0 = at(4.4, 2.6, H); if (gran) { gran.x = g0.x; gran.z = g0.z; gran.yaw = 0; }
      free(); B.mode = 'ball'; await m.go('home', { say: T.push, icon: '👵' });

      // nhà bà: giỏ ợ một cái, trái cây bay tung lên
      lock(); face = true; bum(at(-7.6, 4.4, H)); cam(0, 2.4, 15.5, H, 2.4, .36); await stand(-5, 6, H); P.yaw = PI * .65; B.mode = 'show'; { const a = { x: B.x, z: B.z }, q = at(-.6, 2.4, H), r0 = B.roll, r1 = Math.ceil(B.roll / 2 / PI + .5) * 2 * PI, y0 = B.yaw; await m.tween(1100, u => { B.x = a.x + (q.x - a.x) * u; B.z = a.z + (q.z - a.z) * u; B.roll = r0 + (r1 - r0) * u; B.yaw = near(y0, 0, u); }); B.roll = B.yaw = 0; }
      await m.say(T.what, 'nhome'); const t5 = also(m.say(T.burp, 'gio')); await m.tween(1700, u => { const k = 1 + u * .16 + sin(u * 60) * .03; B.r.g.scale.set(k, 2 - k, k); }); await t5;
      note(120, .7, 'sawtooth', .22, 70); G.sfx('pop'); B.ball = 0; B.fat = 0; look([]); B.mode = 'stay'; B.st.eat = 1; G.burst(innerWidth / 2, innerHeight * .4);
      const fly = [[apple, -3.4, 5.2], [banana, -4.6, 1.2], [banana, 1.6, 5.4], [orange, -1.6, 5.8], [orange, 2.2, .2], [orange, -2.8, -.2]].map(([f, x, z], i) => { const r = m.prop(f, B.x, 2.6, B.z, { s: .7, shadow: false }), q = at(x, z, H); return also(m.nap(i * 90).then(() => r.move(q.x, 0, q.z, 1100, 5.5)).then(() => { G.sfx('pop'); return r; })); });
      const h = m.prop(helmet, B.x, 2.6, B.z, { s: 1.12, shadow: false }); await h.move(gran.x, 2.62, gran.z, 1300, 4.5); hat = h; G.sfx('star'); if (gran) gran.anim = 'cheer'; B.st.eat = 0; await m.say(T.hat); gran.anim = 'idle';
      // trái cây nhảy ngược vào giỏ, thành giỏ quà đầy ắp; bé chạy tới bà
      const fruits = await Promise.all(fly); await Promise.all(fruits.map(async (r, i) => { await m.nap(i * 90); await r.move(B.x, 2.4, B.z, 550, 2.4); r.remove(); G.sfx('pop'); })); look(['apple', 'banana', 'banana2', 'orange', 'orange2', 'orange3', 'melon']);
      free(); const t6 = also(m.say(T.hug, 'nhome')); await m.go({ x: gran.x - .4, z: gran.z + 2 }, { r: 2.2, icon: '👵' }); await t6;

      // kết: bé cũng đội mũ dưa hấu, dưa cắt miếng nhún nhảy khắp sân
      lock(); bum(at(-3.4, 6.6, H)); await stand(2.1, 6.2, H); P.yaw = 0; cam(.6, 3, 16, H, 2.3, .34); m.carry({ build: p => p.at(0, -.62, 0, 0, helmet, 1.02) }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
      [[-7.8, 1.2], [-4.2, .4], [7.8, 1.8], [-6.6, 5.4], [6.4, 6]].forEach(([x, z], i) => { const r = put(slice, x, z, { s: .01, sr: 1.1 }, H); r.y0 = .14; dance.push(r); also(m.nap(i * 140).then(() => m.tween(400, u => r.g.scale.setScalar(Math.max(.01, u))))); }); gran.anim = 'cheer'; await m.say(T.gift, 'nhome');
    },
    lines: () => [...Object.values(T), ...Object.values(F).map(x => x.t), ...NUM.slice(1), TREE] });
})();


// Nhiệm vụ Bean: Đầu bếp của cá. Một cá, hai cá, rồi cả đàn cá mê bánh vòng: ăn no là tròn xoe, ợ ra bong bóng.
// Đội bánh khổng lồ từ Tiệm Bánh về cho cả đàn bay theo, chọn bồn nhiều, bồn ít bong bóng, và… ai trong đống bọt vừa ợ to nhất thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)];
  const SUIT = [['#ff8a2b', '#ffffff', '#ff5d3d'], ['#ff6fa5', '#ffe14d', '#d94bd0'], ['#ffd62e', '#4a7df0', '#ff9f2e'], ['#5b8cff', '#ffe14d', '#3557d6'], ['#a06bf5', '#ffffff', '#ff7ac0'], ['#38c98b', '#fff06a', '#1f9e86']];

  // ---------- hình vẽ. Cá: đầu hướng +z, tâm ở gốc, dài khoảng 2.6
  let geo = null; const GEO = () => { const T = window.THREE; return geo || (geo = { don: new T.TorusGeometry(1, .43, 12, 28), ice: new T.TorusGeometry(1, .4, 12, 28), rim: new T.TorusGeometry(1, .07, 8, 28), tub: new T.CylinderGeometry(1, .76, 1, 26).translate(0, .5, 0), ball: new T.SphereGeometry(1, 20, 14) }); };
  const fish = (p, [a, b, c]) => {
    p.ball(0, 0, 0, .8, a, { seg: 18, sz: 1.2, sy: .98 }); p.ball(0, -.03, -.12, .8, b, { seg: 16, sy: 1.02, sz: .26 }); p.ball(0, -.02, -.62, .62, b, { seg: 14, sy: 1.02, sz: .24 });
    p.ball(0, .82, -.15, .2, c, { seg: 8, sy: 1.5, sz: 2.5 }); for (const s of [-1, 1]) {
      p.ball(s * .82, -.15, -.05, .42, c, { seg: 8, sy: .3, sz: .8, rz: -s * .5 });
      p.ball(s * .4, .27, .67, .32, '#ffffff', { seg: 12 }); p.ball(s * .42, .29, .87, .185, INK, { seg: 10 }); p.ball(s * .42 + .06, .38, 1.02, .065, '#ffffff', { seg: 6 }); p.ball(s * .56, -.14, .7, .15, '#ff9fb2', { seg: 7, sz: .5 });
    }
    p.ring(0, -.24, .93, .14, .075, '#ff5d7a', { seg: 12 }); p.ball(0, -.24, .92, .1, '#8f2744', { seg: 7, sz: .4 });
    p.part(0, 0, -.9, q => { for (const s of [-1, 1]) q.ball(0, s * .34, -.4, .5, c, { seg: 9, sx: 1, sz: .95, sy: .62, rx: s * .75 }); q.ball(0, 0, -.1, .25, c, { seg: 7 }); }, (g, t) => { g.rotation.y = sin(t * 9) * .45; });
  };
  // bánh vòng đứng, mặt kem hướng +z, tâm ở gốc, bán kính ngoài 1.43
  const SPR = ['#ffffff', '#ffe14d', '#5fd0ff', '#7ee06a', '#ff9f43'], ICE = ['#ff7ab8', '#8b4a2b', '#b98cff'];
  const donut = (p, ice = ICE[0]) => {
    p.raw(GEO().don, 0, 0, 0, 1, 1, 1, '#e8a552', { flat: 1 }); p.raw(GEO().ice, 0, 0, .13, 1.01, 1.01, .92, ice, { flat: 1 });
    for (let i = 0; i < 18; i++) { const a = i * 2 * PI / 18 + (i % 2) * .1, r = 1 + [-.2, .16, 0][i % 3]; p.box(cos(a) * r, sin(a) * r - .05, .47 - (i % 3 ? .03 : 0), .09, .26, .09, SPR[i % 5], { rz: i * 1.9, flat: 1 }); }
  };
  const ICON = '<svg viewBox="0 0 100 100" style="width:44px;height:44px"><circle cx="50" cy="50" r="44" fill="#e8a552"/><path d="M50 12a38 38 0 1 0 .1 0Z" fill="#ff7ab8"/><circle cx="50" cy="50" r="15" fill="#fffaf0"/><path d="M28 34l8 5M68 28l-5 8M76 58l-9-2M38 74l5-8M60 78l-2-9M22 56l9 0" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>';
  const tub = c => p => {
    for (const x of [-1.25, 1.25]) for (const z of [-.75, .75]) p.ball(x, .2, z, .26, '#ffc928', { seg: 8 }); p.raw(GEO().tub, 0, .22, 0, 2.05, 1.5, 1.4, c, {}); p.raw(GEO().rim, 0, 1.72, 0, 2.05, 1.42, 1.6, '#ffffff', { rx: PI / 2, flat: 1 });
    p.raw(GEO().tub, 0, 1.6, 0, 1.96, .12, 1.32, '#c9f3ff', { flat: 1 }); p.cyl(-1.75, 1.6, -.5, .12, 1.15, '#ffc928', { seg: 8 }); p.cyl(-1.75, 2.68, -.5, .11, .7, '#ffc928', { seg: 8, rz: -PI / 2 }); p.ball(-1.75, 2.75, -.5, .2, '#ff5d6e', { seg: 8 });
    for (let i = -1; i < 2; i++) p.ball(i * .85, 1, 1.24 - Math.abs(i) * .15, .2, '#ffffff', { seg: 8, sz: .5 });
  };
  const bowl = p => {
    p.cyl(0, 0, 0, 1.75, .5, '#ff7a6b', { r2: 1.5, seg: 22 }); p.cyl(0, .42, 0, 1.45, .16, '#ffd23f', { seg: 22 }); p.cyl(0, .85, 0, 1.45, .22, '#ffe2a0', { r2: 1.75, seg: 20 });
    for (const [x, z, c] of [[-.9, .5, '#ff9f43'], [.2, .9, '#ff6f91'], [.95, .2, '#8fe09a'], [-.2, -.6, '#ffd23f']]) p.ball(x, 1.1, z, .2, c, { seg: 7 }); for (const [x, h, c] of [[-1.15, 4, '#2fbf7f'], [1.1, 5, '#38c98b'], [.7, 3, '#6fdc7a']]) for (let i = 0; i < h; i++) p.cone(x + (i % 2 ? .08 : -.08), 1.05 + i * .32, -.7, .22 - i * .015, .6, c, { rz: i % 2 ? -.28 : .28, seg: 5 });
    p.raw(GEO().rim, 0, 4.86, 0, 1.36, 1.36, 1.6, '#ffffff', { rx: PI / 2, flat: 1 });
  };
  const HEAP = [[0, .7, 0, 1.35], [-1.1, .55, .3, .9], [1.1, .6, .2, .95], [-.55, 1.5, .2, .95], [.6, 1.55, .1, 1], [0, 2.3, 0, .95], [.1, 1.1, 1, .8], [-.8, .5, 1, .6], [.9, .45, 1, .55], [.35, 2.95, .1, .5], [-1.6, .35, .2, .5], [1.65, .35, .3, .5]];
  const heap = p => HEAP.forEach(([x, y, z, r], i) => p.ball(x, y, z, r, i % 3 === 1 ? '#dff6ff' : '#ffffff', { seg: 14 }));
  const beard = p => { for (const [x, y, z, r] of [[0, .02, .5, .3], [-.27, .1, .45, .24], [.27, .1, .45, .24], [-.46, .28, .32, .18], [.46, .28, .32, .18], [0, -.22, .5, .24], [.1, -.42, .48, .16], [-.3, 1.42, .05, .26], [.05, 1.55, .02, .32], [.38, 1.4, .05, .24]]) p.ball(x, y, z, r, y > .15 && y < .2 ? '#dff6ff' : '#ffffff', { seg: 10 }); };

  // ---------- bong bóng xà phòng trong suốt, viền ánh cầu vồng (một chất liệu cho cả nhiệm vụ)
  const skins = {}, SKIN = (k = .34) => skins[k] || (skins[k] = new window.THREE.ShaderMaterial({ uniforms: { k: { value: k } }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = vec4(position, 1.); vec3 k = normal;\n#ifdef USE_INSTANCING\n p = instanceMatrix * p; k = mat3(instanceMatrix) * k;\n#endif\n vec4 e = modelViewMatrix * p; n = normalMatrix * k; v = -e.xyz; gl_Position = projectionMatrix * e; }',
    fragmentShader: 'uniform float k; varying vec3 n; varying vec3 v; void main(){ vec3 a = normalize(n), b = normalize(v); float f = pow(1. - abs(dot(a, b)), 1.7), h = smoothstep(.93, .96, dot(a, normalize(vec3(-.45, .55, .7)))) + .6 * smoothstep(.975, .985, dot(a, normalize(vec3(.5, -.45, .72)))); vec3 c = mix(vec3(.45, .82, 1.), .5 + .5 * cos(6.283 * (a.y * .55 + a.x * .3 + vec3(0., .33, .67))), .38); gl_FragColor = vec4(mix(c, vec3(1.), clamp(h, 0., 1.)), clamp(k + .85 * f + h, 0., 1.));\n#include <colorspace_fragment>\n}' }));
  // bong bóng trong bồn: ít là 2, nhiều là 19
  const PILE = { less: [[-.65, .8, .3, .85], [.9, .7, .3, .74]], more: (() => { const o = []; [[7, 1.5, .5, .74], [6, 1.1, 1.4, .72], [4, .65, 2.3, .7], [2, .35, 3.1, .62]].forEach(([n, r, y, s], j) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + j * .6; o.push([cos(a) * r, y, sin(a) * r * .62, s * (i % 2 ? .86 : 1)]); } }); return o; })() };

  const NUM = ['', 'One donut.', 'Two donuts.', 'Three donuts.', 'Four donuts.', 'Five donuts.'];
  const T = {
    one: EN('One fish! Feed one fish!'), b1: EN('One bubble! Excuse me!'), two: EN('Two fish! Get two donuts!'), b2: EN('Two fish! Two bubbles!'),
    shop: 'Cả đàn cá kéo tới Tiệm Bánh rồi. Con tới đó nhé!', where: EN('Find many fish!'), many: EN('Many fish!'), single: EN('One fish.'), chase: 'Con mang bánh khổng lồ về nhé. Cả đàn cá bay theo kìa!',
    b9: EN('Many fish! Many bubbles!'), want: EN('Many fish want more bubbles.'), few: EN('One fish wants less.'), more: EN('Which tub has more?'), less: EN('Which tub has less?'), has: { more: EN('This tub has more.'), less: EN('This tub has less.') },
    beard: 'Ha ha! Chú Ếch mọc râu bong bóng!', who: 'Ợ… ợ… ợ! Ơ, ai ợ to thế? Con tới xem nào!', aha: 'A ha! Chú Ếch ăn vụng bánh vòng của cá!', sorry: EN('Oops! Excuse me!'),
  };

  C.mission({ id: 'bthucung', kid: 'bean', area: 'so', skill: 'toan.be_sosanh', title: 'Đầu bếp của cá', icon: '🍩', giver: 'naqua', levels: 1, total: 4,
    story: h => `${h} ơi, cá thèm bánh vòng quá! Con làm đầu bếp nhé?`, end: 'Tặng đầu bếp nhí cái phao bánh vòng!',
    steps: async m => {
      const TH = window.THREE, P = C.player, A = C.blocks.aqua, K = C.blocks.bakery, frog = C.who('naqua'), at = (x, z, b = A) => ({ x: b.x + x, z: b.z + z });
      const lock = () => { if (!P.frozen) C.freeze(true); }, bum = a => { C.pal.spot = a; }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, y = 2.4, pitch = .36, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const stand = async (x, z, b) => { const q = at(x, z, b); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const put = (f, x, y, z, o) => m.prop(f, A.x + x, y, A.z + z, { shadow: false, ...o });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, burpSound = k => note(190 / k, .3 * k, 'sawtooth', .14, 85 / k);
      const aside = p => { p.catch(() => {}); return p; };
      m.clean(() => { bum(null); if (frog) { frog.hidden = false; frog.x = frog.home.x; frog.z = frog.home.z; frog.yaw = frog.home.yaw; } });

      // ---- cá bơi trong không khí: mỗi con có f(t) trả chỗ muốn tới [x, y, z, hướng]; không có f thì đứng yên cho cảnh dựng sẵn
      const all = [], air = []; let last = C.now, shake = 0, ringOn = null, look = null;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t;
        for (const r of all) { const g = r.g; g.scale.set(r.s * r.fat, r.s * r.fat, r.s * (1 + (r.fat - 1) * .45)); if (!r.f) continue; const q = r.f(t), k = 1 - Math.exp(-dt * (C.auto ? 30 : r.k || 4)), dx = q[0] - g.position.x, dz = q[2] - g.position.z; g.position.x += dx * k; g.position.y += (q[1] - g.position.y) * k; g.position.z += dz * k; const w = Math.hypot(dx, dz) > 1.6 || q[3] == null ? Math.atan2(dx, dz) : q[3]; g.rotation.y += Math.atan2(sin(w - g.rotation.y), cos(w - g.rotation.y)) * Math.min(1, dt * 9); }
        for (const b of air) { b.age += dt; const s = Math.min(1, .15 + b.age * 2.4); b.r.g.scale.setScalar(s * b.size); b.r.g.position.set(b.x + (b.to ? b.to * Math.min(1, b.age * 1.1) ** .5 : sin(b.age * 1.3 + b.x) * .3), b.y + b.age * b.v, b.z); if (b.age > 11) { b.r.remove(); b.dead = 1; } } for (let i = air.length; i--;) if (air[i].dead) air.splice(i, 1);
        if (shake && C.view.shot) C.view.shot.x += sin(t * 60) * shake;
        if (look != null) frog.yaw = look;
        if (ringOn) { ringOn.g.position.set(P.x, C.hero.a.root.position.y + .5, P.z); ringOn.g.rotation.y = P.yaw; }
        const d = Math.hypot(P.x - A.x, P.z - A.z + .6); if (!P.frozen && d < 2.5) { P.x = A.x + (P.x - A.x) / (d || 1) * 2.5; P.z = A.z - .6 + (P.z - A.z + .6) / (d || 1) * 2.5; }           // không đi xuyên bể kính
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const newFish = (suit, x, y, z, s, b = A) => { const r = m.prop(p => fish(p, suit), b.x + x, y, b.z + z, { shadow: false, s }); Object.assign(r, { s, fat: 1, f: null }); all.push(r); return r; };
      const leap = (r, x, y, z, ms, arc) => { r.f = null; const a = r.g.position.clone(), q = at(x, z); r.g.rotation.y = Math.atan2(q.x - a.x, q.z - a.z + .01); return m.tween(ms, u => { r.g.position.set(a.x + (q.x - a.x) * u, a.y + (y - a.y) * u + sin(u * PI) * arc, a.z + (q.z - a.z) * u); }); };
      const grow = (r, k) => m.tween(450, u => { r.fat = r.was + (k - r.was) * u; }), fatten = r => { r.was = r.fat; return grow(r, 1.42); };
      const sphere = (list, x, y, z) => { const r = put(() => {}, x, y, z), i = new TH.InstancedMesh(GEO().ball, SKIN(), list.length), M = new TH.Matrix4(); list.forEach(([a, b, c, s], k) => i.setMatrixAt(k, M.makeScale(s, s, s).setPosition(a, b, c))); i.frustumCulled = false; i.renderOrder = 5; r.g.add(i); return r; };
      const puff = (x, y, z, size, v = .55, to = 0) => { const r = sphere([[0, 0, 0, 1]], x, y, z); r.g.scale.setScalar(.01); air.push({ r, x: A.x + x, y, z: A.z + z, size, v, to, age: 0 }); }, clearAir = () => { air.splice(0).forEach(b => b.r.remove()); };
      const burp = (r, size = .75, to = 0) => { burpSound(1); const g = r.g.position; aside(m.tween(300, u => { r.fat = 1.42 + sin(u * PI) * .3; })); puff(g.x - A.x + (to ? 0 : .3), g.y + (to ? .1 : .7), g.z - A.z + (to ? 3 : 1.2), size, to ? .2 : .55, to); };
      const tank = a => t => [A.x + sin(t * .9 + a) * .75, 2.75 + sin(t * 1.7 + a) * .22 + (a ? .3 : -.1), A.z - .6 + cos(t * .9 + a) * .45, sin(t * .6 + a) * .8];
      const bite = async (d, n = 3) => { const s = d.g.scale.x; for (let i = 0; i < n; i++) { G.sfx('pop'); const a = s * (1 - i / n); await m.tween(230, u => d.g.scale.setScalar(Math.max(.01, a - s / n * u))); await m.nap(90); } d.remove(); };
      // cá nhảy lên khỏi bể đớp bánh, rồi tòm xuống, tròn xoe
      const feed = async (r, d, x, a) => { r.f = null; await Promise.all([leap(r, x, 5.9, 1.4, 650, 1.6), d.move(A.x + x, 5.5, A.z + 2.9, 650, 2)]); r.g.rotation.y = 0; await Promise.all([bite(d), fatten(r)]); await leap(r, x * .4, 2.8, -.6, 500, 1.2); G.sfx('pop'); r.f = tank(a); };

      // ---- mở: bể kính tròn, một bạn cá
      const b0 = put(bowl, 0, 0, -.6, { shadow: true, sr: 2.2 }); {
        const g = b0.g, wat = new TH.MeshLambertMaterial({ color: '#46bdf5', transparent: true, opacity: .16, depthWrite: false }), w = new TH.Mesh(new TH.SphereGeometry(2.32, 28, 14, 0, 2 * PI, PI * .33, PI * .52), wat), top = new TH.Mesh(new TH.CircleGeometry(2, 28), new TH.MeshLambertMaterial({ color: '#c4f2ff', transparent: true, opacity: .5, depthWrite: false })), gl = new TH.Mesh(new TH.SphereGeometry(2.45, 32, 20, 0, 2 * PI, PI * .19, PI * .81), SKIN(.02));
        w.position.y = gl.position.y = 2.85; top.rotation.x = -PI / 2; top.position.y = 4.03; w.renderOrder = 1; top.renderOrder = 2; gl.renderOrder = 3; g.add(w, top, gl);
      }
      const suits = G.shuffle(SUIT), f1 = newFish(SUIT[0], 0, 2.8, -.6, .92); f1.f = tank(0);
      m.carry({ build: p => p.at(0, .95, 0, 0, q => donut(q), .8) });

      // 1. một cá, một bánh
      await m.go(at(0, 5), { say: T.one, icon: '🐟', r: 2.6 }); lock(); bum(at(-5, 5.4)); cam(0, 0, 14, 3.6, .22); await stand(-3.4, 3.4); P.yaw = 0; m.carry(null);
      await feed(f1, put(p => donut(p), -3.4, 3.4, 3.4, { s: .8 }), 0, 0); f1.f = () => [A.x, 2.8, A.z - .3, .25]; await m.nap(600); burp(f1, 1.05, 3.6); await m.say(T.b1); await m.nap(500);

      // 2. hai cá, hai bánh: con đếm và nhặt
      const f2 = newFish(SUIT[1], 9, 1, 4, .92); G.sfx('star'); await leap(f2, 0, 3.4, -.6, 1000, 5.5); G.sfx('pop'); f2.f = tank(PI); clearAir(); free();
      await m.count({ key: 'donuts-2', skill: 'so.be_dem', label: 'Get two donuts', n: 2, item: { icon: ICON, build: p => p.part(0, 1.3, 0, q => donut(q), (g, t) => { g.rotation.y = sin(t * 1.6) * .45; }) }, ask: T.two, explain: g => EN(NUM[g]) });
      lock(); bum(at(-5, 5.4)); cam(0, 0, 14, 3.6, .22); await stand(-3.4, 3.4); P.yaw = 0; f1.was = 1; f1.fat = 1;
      const two = [0, 1].map(i => put(p => donut(p, ICE[i]), -3.4, 3.4 + i, 3.4, { s: .8 })); await Promise.all([feed(f1, two[0], -1.7, 0), feed(f2, two[1], 1.7, PI)]); await m.nap(300);
      f1.f = () => [A.x - 1, 2.8, A.z - .3, .3]; f2.f = () => [A.x + 1, 2.8, A.z - .3, -.3]; await m.nap(400); burp(f1, 1.05, -2.7); await m.nap(350); burp(f2, 1.05, 2.7); await m.say(T.b2);

      // 3. cả đàn cá ở Tiệm Bánh: đâu là nhiều cá?
      const sd = pick([-1, 1]), OFF = i => [(i % 3 - 1) * 1.75 + (Math.floor(i / 3) % 2) * .5, Math.floor(i / 3) * 1.45, -(i % 2) * .5], school = []; for (let i = 0; i < 10; i++) { const o = OFF(i), lone = i === 9, x = lone ? -sd * 5.4 : sd * 5.4 + o[0], y = lone ? 2.6 : 1.7 + o[1], z = lone ? 4 : 3.6 + o[2], r = newFish(lone ? SUIT[0] : suits[i % 6], x, y, z, lone ? .9 : .74, K); r.f = t => [K.x + x, y + sin(t * 2.2 + i) * .16, K.z + z, sin(t * .8 + i) * .5 - sd * .25 * (lone ? -1 : 1)]; school.push(r); }
      free(); await m.go('bakery', { say: T.shop, icon: '🍩' }); clearAir(); lock(); bum(at(2.6, 12.4, K)); cam(0, 5.4, 21, 2.9, .32, K); await stand(0, 11.4, K); P.yaw = PI;
      await m.choose({ key: 'many-fish', label: 'Find many fish', options: [{ ok: true, at: at(sd * 5.4, 7.4, K), color: '#fff3df' }, { ok: false, at: at(-sd * 5.4, 7.4, K), color: '#fff3df' }], ask: T.where, explain: T.single, after: T.many });

      // bánh khổng lồ rơi xuống đầu, cả đàn đuổi theo về Thủy Cung
      lock(); bum({ x: P.x - sd * 3, z: P.z + 1 }); P.yaw = 0; m.shot({ x: P.x, z: P.z, y: 3.2, yaw: 0, dist: 14, pitch: .3 }); const big = p => p.at(0, 1.35, 0, 0, q => donut(q), 1.2);
      const drop = m.prop(big, P.x, 13, P.z, { shadow: false }); await drop.move(P.x, 2.4, P.z, 800); drop.remove(); m.carry({ build: big }); G.sfx('star'); note(120, .25, 'sine', .3, 60);
      school.forEach((r, i) => { r.k = 5 - i * .33; r.f = t => { const a = t * 1.7 + i * .63, d = 2.3 + (i % 3) * .45; return [P.x + cos(a) * d, 3 + (i % 4) * .55 + sin(t * 3 + i) * .2, P.z - .8 + sin(a) * d * .55]; }; }); await m.nap(900);
      free(); await m.go(at(0, 9), { say: T.chase, icon: '🐠' });

      // cả đàn xúm vào rỉa bánh, con nào cũng tròn xoe, rồi ợ liên thanh
      lock(); bum(at(-7.6, 6.8)); cam(0, 2, 18, 4, .24); await stand(-5.4, 6.4); P.yaw = 2.2; m.carry(null); const gd = put(p => donut(p), -5.4, 4, 6.4, { s: 1.2 }); aside(m.tween(700, u => gd.g.scale.setScalar(1.2 + u * .6))); await gd.move(A.x, 4.6, A.z + 3.2, 700, 2);
      school.forEach((r, i) => { r.k = 5; r.f = t => { const a = i * PI / 5 + t * .35, q = 1.1 + gd.g.scale.x * 1.35 + Math.abs(sin(t * 7 + i)) * .25; return [A.x + cos(a) * q * 1.1, 4.6 + sin(a) * q * .8, A.z + 3.3, cos(a) > 0 ? -1.1 : 1.1]; }; }); await m.nap(900);
      school.forEach(r => aside(fatten(r))); await bite(gd, 6);
      const HOV = (r, i, y = 5.7) => t => [A.x + (i % 5 - 2) * 2.15 + (i > 4 ? .5 : 0), y + (i > 4 ? 1.75 : 0) + sin(t * 2 + i) * .15, A.z - .8, (2 - i % 5) * .14 + sin(t + i) * .2]; school.forEach((r, i) => { r.f = HOV(r, i, 5.6); }); cam(0, 0, 19, 5, .2); await m.nap(700);
      const pops = aside((async () => { for (const r of school) { burp(r, .6); await m.nap(170); } })()); await m.say(T.b9); await pops;

      // 4. bồn nào nhiều bong bóng hơn? cả đàn nhảy vào, bọt bắn tung toé
      const tubs = (c, s) => ['more', 'less'].map((k, i) => { const x = (i ? -s : s) * 5.6, t = put(tub(c), x, 0, .9, { shadow: true, sr: 1.8 }), b = sphere(PILE[k], x, 1.75, .9); return { k, x, t, b, gone() { t.remove(); b.remove(); } }; });
      const ask = async (k, s, q) => { lock(); bum(at(2.6, 11.4)); cam(0, 3.2, 21, 3.2, .33); await stand(0, 8.9); P.yaw = PI; if (q) await m.say(q); await m.choose({ key: 'tub-' + k, label: T[k].slice(4), options: ['more', 'less'].map((o, i) => ({ ok: o === k, k: o, at: at((i ? -s : s) * 5.6, 5.3), color: '#fff3df' })), ask: T[k], explain: o => T.has[o.k], after: T.has[k] }); };
      const s1 = pick([-1, 1]), t1 = tubs('#ff8fb8', s1); clearAir(); G.sfx('star'); await ask('more', s1, T.want);
      lock(); bum(at(s1 * 1.2, 6)); await stand(s1 * 2.2, 5); P.yaw = s1 * 2.4; cam(s1 * 4.6, 1, 14, 3.2, .26);
      await Promise.all(school.map(async (r, i) => { await m.nap(i * 130); const x = t1[0].x + (i % 4 - 1.5) * .8; await leap(r, x, 2.4 + Math.floor(i / 4) * .9, .9 + (i % 2) * .4, 600, 2.5); r.g.rotation.y = 0; G.sfx('pop'); r.f = t => [A.x + x, 2.35 + Math.floor(i / 4) * .95 + Math.abs(sin(t * 5 + i)) * .3, A.z + .9 + (i % 2) * .4, sin(t * 2 + i) * .5]; for (let j = 0; j < 2; j++) puff(x + j - .5, 2.8, 2, .35 + (i % 3) * .15, 1.4 + j * .5); }));
      const wad = [0, 1, 2].map(i => put(p => { p.ball(0, 0, 0, .5, '#ffffff', { seg: 10 }); p.ball(.35, .2, 0, .35, '#dff6ff', { seg: 9 }); }, t1[0].x, 3, .9)); look = -.35; m.shot({ x: frog.x - 1, z: frog.z, y: 1.9, yaw: -.35, dist: 9, pitch: .22 }); await Promise.all(wad.map(async (w, i) => { await m.nap(i * 130); await w.move(frog.x, 2.3, frog.z + .4, 650, 3); w.remove(); G.sfx('pop'); }));
      { const p = new C.Paint(); beard(p); const g = p.mesh(), h = frog.v.J.head; h.add(g); m.clean(() => { h.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); } frog.anim = 'wave'; await m.say(T.beard); frog.anim = 'idle'; look = null;

      // 5. bạn cá đầu tiên chỉ thích ít bong bóng
      t1.forEach(t => t.gone()); clearAir(); school.forEach((r, i) => { r.f = HOV(r, i, 6.1); }); f2.f = tank(PI); const s2 = pick([-1, 1]), t2 = tubs('#8b9cff', s2); f1.f = t => [A.x, 5.1 + Math.abs(sin(t * 4)) * .5, A.z + 1.4, sin(t * 3) * .4];
      await ask('less', s2, T.few); const lt = t2[1]; lock(); bum(at(lt.x * .2, 6.4)); await stand(lt.x * .4, 5.2); P.yaw = lt.x > 0 ? 2.4 : -2.4; cam(lt.x * .85, 1, 13, 2.8, .26); await leap(f1, lt.x, 2.5, .9, 800, 2.5); G.sfx('star'); f1.f = t => [A.x + lt.x, 2.5 + sin(t * 2.5) * .1, A.z + .9, sin(t * 1.5) * .3]; puff(lt.x + .8, 2.6, 2, .5, .8); await m.nap(800);

      // 6. đống bọt biết ợ: chú Ếch trốn bên trong
      const hx = t2[0].x; t2[0].gone(); frog.hidden = true; frog.x = A.x + hx; frog.z = A.z + 2; const pile = put(heap, hx, 0, 2.4, { shadow: true, sr: 1.9 }); let wob = 1; const wt = t => { pile.g.scale.set(1 + sin(t * 11) * .05 * wob, 1 - sin(t * 11) * .07 * wob, 1 + sin(t * 11) * .05 * wob); }; C.W.ticks.add(wt); m.clean(() => C.W.ticks.delete(wt));
      cam(hx * .7, 2, 17, 3, .3); await m.nap(500); wob = 2.4; shake = .06; burpSound(2.6); for (let i = 0; i < 5; i++) puff(hx + (i - 2) * .7, 3, 3, .4 + (i % 3) * .2, 1.6); await m.nap(900); shake = 0; wob = 1; clearAir(); free();
      await m.go(at(hx, 5.6), { say: T.who, icon: '❓', r: 2.4 }); lock(); bum(at(hx * .15, 6.6)); await stand(hx * .5, 5.4); P.yaw = hx > 0 ? 2.3 : -2.3; cam(hx * .85, 2, 11.5, 2.5, .24);
      pile.remove(); C.W.ticks.delete(wt); G.sfx('pop'); HEAP.forEach(([x, y, z, r], i) => { const b = put(p => p.ball(0, 0, 0, r * .6, '#ffffff', { seg: 10 }), hx + x, y, 2.4 + z); aside(b.move(A.x + hx + x * 4, -1.5, A.z + 2.4 + z * 3 - 1, 900, 3 + (i % 3)).then(() => b.remove())); });
      frog.hidden = false; frog.x = A.x + hx; frog.z = A.z + 2.2; const loot = put(p => donut(p, ICE[1]), hx + (hx > 0 ? 1.7 : -1.7), 1.45, 2.7, { s: .85 }); G.sfx('star'); await m.say(T.aha);
      burpSound(2); const huge = sphere([[0, 0, 0, 1]], hx, 2, 3.4); await m.tween(700, u => huge.g.scale.setScalar(.1 + u * 1.6)); aside(huge.move(A.x + hx, 8.2, A.z + 1, 3800)); await m.say(T.sorry);

      // kết: phao bánh vòng cho đầu bếp nhí, cả đàn cá lượn quanh trong mưa bong bóng
      loot.remove(); bum(at(3.4, 8)); cam(0, 4, 19, 3.6, .3); await stand(0, 7.4); P.yaw = 0; const fl = m.prop(p => donut(p), P.x, 9, P.z, { shadow: false, s: .82 }); fl.g.rotation.x = -PI / 2; await fl.move(P.x, .4, P.z, 700); fl.remove();
      ringOn = m.prop(p => { const q = new C.Paint(); donut(q); const M = new TH.Matrix4().makeRotationX(-PI / 2), v = new TH.Vector3(); for (const k of ['P', 'N']) for (let i = 0; i < q[k].length; i += 3) { v.set(q[k][i], q[k][i + 1], q[k][i + 2]).applyMatrix4(M); q[k][i] = v.x; q[k][i + 1] = v.y; q[k][i + 2] = v.z; } p.P = q.P; p.N = q.N; p.K = q.K; p.I = q.I; }, P.x, 1, P.z, { shadow: false, s: .82 });
      school.forEach((r, i) => { r.f = t => { const a = i * PI / 9; return [P.x - cos(a) * 7.2, 2.6 + sin(a) * 4.4 + sin(t * 3 + i) * .25, P.z - 3.4, cos(a) * .5 + sin(t * 2 + i) * .25]; }; }); for (let i = 0; i < 14; i++) puff((i - 6.5) * 1.35, 1 + (i % 4) * .9, 2 + (i % 3) * .8, .3 + (i % 3) * .14, .7); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(500);
    },
    lines: () => [...Object.values(T).flatMap(v => (typeof v === 'string' ? [v] : Object.values(v))), ...NUM.slice(1).map(EN)] });
})();

