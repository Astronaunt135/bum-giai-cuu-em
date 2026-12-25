// Truyện "Vịt con tìm mẹ", chặng 3: Dấu chân trên cát. Bé làm thám tử lần theo dấu chân vịt to, đi đúng một vòng tròn; cái ô biết đi, cái mũ úp mất Chíp, vịt cát biết kêu.
(function () {
  const C = G.CITY, EN = C.EN, V = C.VIT, A = V.A, S = V.S, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = V.INK, BEAK = V.BEAK, SAND = '#efb765', SAND2 = '#d99a48', SAND3 = '#ffdf9e';
  const BIG = 2.6, SMALL = .95, FBIG = 3, FSMALL = .8;                    // mũ to nhỏ, dấu chân to nhỏ: chênh gần 3 lần trở lên

  // ---------- dấu chân vịt có màng: mũi hướng +z, gốc ở gót, dài 1 khi s = 1. Viền cát đùn lên, lòng sẫm
  const webS = T => { const s = new T.Shape(); s.moveTo(0, .1); s.quadraticCurveTo(-.2, .05, -.16, -.16); s.lineTo(-.55, -.8); s.quadraticCurveTo(-.62, -1, -.42, -.94); s.quadraticCurveTo(-.25, -.76, -.1, -.92); s.quadraticCurveTo(0, -1.18, .1, -.92); s.quadraticCurveTo(.25, -.76, .42, -.94); s.quadraticCurveTo(.62, -1, .55, -.8); s.lineTo(.16, -.16); s.quadraticCurveTo(.2, .05, 0, .1); return s; }, web = T => new T.ShapeGeometry(webS(T), 4).rotateX(-PI / 2);
  let geo = null; const G0 = p => geo || (geo = web(p.T));
  const foot = (p, k = 1, y = 0) => { p.at(0, y, -.04 * k, 0, q => q.raw(G0(p), 0, .02, -.03, 1.16, 1, 1.12, '#fffaf0', { flat: 1 }), k); p.at(0, y + .02, 0, 0, q => { q.raw(G0(p), 0, .02, 0, 1, 1, 1, '#cb8f48', { flat: 1 }); for (const a of [-.52, 0, .52]) q.at(0, 0, 0, a, r => r.raw(new p.T.CircleGeometry(1, 10).rotateX(-PI / 2), 0, .035, .5, .06, 1, .4, '#a8713a', { flat: 1 })); }, k); };
  const patch = f => p => p.at(0, 0, -4.3, 0, q => { q.cyl(0, -.06, 0, 2.35, .1, '#f3cf86', { seg: 26, flat: 1 }); q.at(0, .05, 0, PI, f); });   // khoảnh cát tròn bằng nhau, chỉ dấu chân khác cỡ
  const gold = p => { p.cyl(0, 0, 0, .5, .16, '#ff8a2b', { seg: 16 }); p.at(0, .16, 0, 0, q => { const f = new p.T.ExtrudeGeometry(webS(p.T), { depth: .22, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 4 }).rotateZ(PI).translate(0, .08, 0); q.raw(f, 0, 0, -.11, 1.15, 1.15, 1, '#ffcf33'); q.ball(0, .52, .16, .16, '#ff5d86', { seg: 8, sz: .5 }); }); };

  // ---------- đồ thám tử
  const cap = p => { for (let i = 0; i < 8; i++) p.raw(new p.T.SphereGeometry(1, 4, 6, i * PI / 4, PI / 4, 0, PI / 2), 0, 0, 0, .66, .5, .66, i % 2 ? '#a9713e' : '#c98f55', { flat: 1 }); for (const s of [-1, 1]) p.ball(0, .02, s * .58, .42, '#a9713e', { seg: 12, sy: .16, sz: .9, rx: s * .18 }); p.cyl(0, -.04, 0, .68, .12, '#7d4f28', { seg: 18 }); for (const s of [-1, 1]) p.ball(s * .13, .53, 0, .12, '#ff5d7a', { seg: 8, sz: .6 }); };   // mũ hai vành
  const lens = (p, r, eye) => { p.ring(0, 0, 0, r, r * .13, '#ffb52e', { seg: 28 }); p.cyl(0, -r * 1.06, 0, r * .15, r * .2, '#8a5a34', { seg: 8 }); p.cyl(0, -r * 2.1, 0, r * .17, r * 1.1, '#c0392f', { seg: 10 }); p.cyl(0, 0, -r * .03, r * .95, r * .05, eye ? V.YEL : '#bfeaff', { seg: 26, rx: PI / 2, flat: 1 }); if (!eye) p.box(-r * .3, r * .1, r * .04, r * .14, r * .5, .02, '#ffffff', { rz: -.6, flat: 1 }); };
  // kính lúp soi mắt Chíp: con mắt to đùng, tròng đảo qua đảo lại, chớp chớp
  const eyeLens = p => p.at(0, 0, 0, 0, () => { lens(p, 1.05, 1); p.ball(0, 0, .02, .82, '#ffffff', { seg: 20, sz: .22 }); p.part(0, 0, .16, q => { q.ball(0, 0, 0, .5, INK, { seg: 18, sz: .3 }); q.ball(.17, .2, .13, .17, '#ffffff', { seg: 9, sz: .4 }); q.ball(-.15, -.18, .14, .08, '#ffffff', { seg: 7, sz: .4 }); }, (g, t) => { g.position.x = sin(t * 2.6) * .2; g.position.y = sin(t * 1.7) * .1; g.scale.y = t % 1.7 < .14 ? .08 : 1; }); });

  // ---------- mũ rơm, cái mũ biết đi
  const hat = (p, k = 1) => p.at(0, 0, 0, 0, q => { q.cyl(0, 0, 0, .92, .07, '#ffd76a', { seg: 22 }); q.cyl(0, .07, 0, .86, .03, '#f0bd45', { seg: 22, flat: 1 }); q.cyl(0, .06, 0, .56, .6, '#ffd76a', { r2: .47, seg: 18 }); q.ball(0, .66, 0, .47, '#ffe28a', { seg: 14, sy: .28 }); q.cyl(0, .1, 0, .585, .17, '#3f9fe8', { r2: .565, seg: 18 }); for (let i = 0; i < 5; i++) q.ball(.42 + cos(i * 1.257) * .1, .2 + sin(i * 1.257) * .1, .42 - cos(i * 1.257) * .1, .075, '#ffffff', { seg: 6 }); q.ball(.45, .2, .47, .07, '#ff8a2b', { seg: 6 }); }, k);
  const step = (st, i) => (g, t) => { g.position.y = st.go ? Math.max(0, sin(t * 13 + i * PI)) * .28 : 0; g.position.z = (st.z || 0) + (st.go ? cos(t * 13 + i * PI) * .16 : 0); };
  const hatWalk = (p, st) => { for (const s of [0, 1]) p.part((s - .5) * .62, 0, 0, q => { q.cyl(0, .05, 0, .08, .8, BEAK, { seg: 6 }); q.ball(0, .08, .2, .27, BEAK, { seg: 9, sy: .35, sz: 1.4 }); }, step(st, s)); p.ball(0, 1.15, 0, .62, V.YEL, { seg: 12 }); p.at(0, .98, 0, 0, q => hat(q, BIG)); };
  const mound = k => p => { p.ball(0, 0, 0, 1, SAND3, { seg: 14, sy: k }); p.cyl(0, 0, 0, 1.25, .08, '#f3cf86', { seg: 16, flat: 1 }); };
  const hatOn = k => p => p.at(0, 0, -3, 0, q => { q.cyl(0, 0, 0, 1.5, .1, '#f3cf86', { seg: 18, flat: 1 }); q.cyl(0, .05, 0, .36, .5, '#c98a4b', { r2: .28, seg: 10 }); q.cyl(0, .5, 0, .5, .1, '#a86c3a', { seg: 12 }); q.at(0, .6, 0, 0, r => hat(r, k)); });

  // ---------- cái ô biết đi: ô nằm nghiêng che kín vịt mẹ, chỉ lộ hai bàn chân cam và cái đuôi trắng
  const para = (p, st) => {
    const R = 1.85, y = 2.2; for (let i = 0; i < 10; i++) p.raw(new p.T.SphereGeometry(1, 4, 7, i * PI / 5, PI / 5, 0, PI / 2), 0, y, 0, R, 1.05, R, i % 2 ? '#ffffff' : '#ff5d86', { flat: 1, rx: PI / 2 }); p.ball(0, y, 1.1, .16, '#ffd23f', { seg: 8 });
    for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(cos(a) * R * .98, y + sin(a) * R * .98, .02, .13, '#ffd23f', { seg: 7 }); }
    for (const s of [0, 1]) p.part((s - .5) * .95, 0, .1, q => { q.cyl(0, .1, 0, .11, .7, BEAK, { seg: 7 }); q.ball(0, .12, .26, .34, BEAK, { seg: 9, sy: .35, sz: 1.4 }); }, step(st, s)); st.z = .1;
    p.part(1.25, 0, -.35, q => q.at(0, 1.15, 0, -PI / 2, r => { r.ball(0, 0, .2, .85, '#ffffff', { seg: 14, sy: .86 }); for (const [a, b, c] of [[.35, -.62, .4], [.65, -.88, .3], [.98, -.96, .21], [1.2, -.84, .13]]) r.ball(0, a, b, c, '#ffffff', { seg: 9 }); }), (g, t) => { g.rotation.z = sin(t * 13) * (st.wag ? .16 : 0); g.position.x += ((st.tail ? 1.25 : .1) - g.position.x) * .18; });
  };

  // ---------- vịt cát: đắp dần từng phần (0 ụ cát, 1 thân, 2 cánh và đuôi, 3 cổ và đầu, 4 mỏ)
  const grain = (p, l) => l.forEach(([x, y, z, r]) => p.ball(x, y, z, r, SAND2, { seg: 5 }));
  const PART = [
    p => { p.cyl(0, 0, .1, 1.75, .28, SAND2, { r2: 1.35, seg: 20 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .7) * 1.55, .08, sin(i * .7) * 1.55 + .1, .2 + (i % 3) * .06, SAND, { seg: 7 }); },
    p => { p.ball(0, 1.08, 0, .98, SAND, { seg: 18, sy: .9, sz: 1.2, top: SAND3 }); grain(p, [[-.4, 1.1, 1.07, .05], [.35, .8, 1.1, .06], [.1, 1.3, 1.1, .05], [-.2, .6, 1.02, .05]]); },
    p => { for (const s of [-1, 1]) { p.ball(s * .9, 1.12, -.1, .46, SAND, { seg: 11, sy: .78, sz: 1.5, rz: s * .25, top: SAND3 }); for (let i = 0; i < 3; i++) p.box(s * 1.26, .92 + i * .16, -.3, .06, .05, .7, SAND2, { rz: s * .2 }); } for (const [a, b, r] of [[0, 0, .36], [.26, -.2, .27], [.52, -.26, .18]]) p.ball(0, 1.45 + a, -1.1 + b, r, SAND, { seg: 9 }); },
    p => { p.cyl(0, 1.5, .42, .44, .75, SAND, { r2: .36, seg: 13 }); p.ball(0, 2.5, .5, .68, SAND, { seg: 18, top: SAND3 }); for (const [x, h] of [[-.12, .2], [0, .28], [.12, .2]]) p.ball(x, 3.14, .48, .09, SAND3, { seg: 6, sy: h / .09, rz: -x * 4 }); },
    p => { p.ball(0, 2.36, 1.2, .32, SAND2, { seg: 12, sy: .4, sz: 1.2 }); p.ball(0, 2.25, 1.12, .24, '#b87a35', { seg: 10, sy: .4 }); for (const s of [-1, 1]) p.ball(s * .34, .2, 1.12, .36, SAND2, { seg: 9, sy: .4, sz: 1.3 }); },
  ];
  const scarf = p => { p.cyl(0, 1.72, .46, .56, .26, V.SCARF, { seg: 18, r2: .5 }); p.box(.3, 1.12, 1.03, .3, .68, .11, V.SCARF, { rx: -.12, rz: .14 }); for (const [x, y, z] of [[-.32, 1.86, .93], [0, 1.86, 1.01], [.28, 1.7, 1.04], [.32, 1.32, 1.1], [-.45, 1.84, .74]]) p.ball(x, y, z, .065, '#fff6e2', { seg: 6 }); };
  const shell = c => p => { for (let i = -3; i <= 3; i++) { const t = i * .36, l = .27; p.ball(sin(t) * l, cos(t) * l, 0, .085, i % 2 ? '#ffffff' : c, { seg: 7, sy: 2.9, sz: 1.1, rz: -t }); } p.ball(0, -.02, .03, .13, c, { seg: 8 }); };
  const eyesOn = p => { for (const s of [-1, 1]) { p.at(s * .27, 2.56, 1.08, 0, shell('#ff8fb0'), .52); p.ball(s * .27, 2.66, 1.2, .085, INK, { seg: 8 }); p.ball(s * .27 + .03, 2.7, 1.27, .032, '#ffffff', { seg: 5 }); } };
  const sandChick = p => { p.cyl(0, 0, 0, .72, .14, SAND2, { r2: .6, seg: 14 }); p.ball(0, .58, 0, .5, SAND, { seg: 13, top: SAND3 }); for (const s of [-1, 1]) p.ball(s * .46, .6, -.05, .22, SAND, { seg: 8, sy: .75, sz: 1.35, rz: s * .3 }); p.ball(0, 1.3, .12, .46, SAND, { seg: 14, top: SAND3 }); p.ball(0, 1.22, .6, .17, SAND2, { seg: 8, sy: .4, sz: 1.1 }); for (const s of [-1, 1]) p.ball(s * .19, 1.4, .5, .07, INK, { seg: 7 }); p.cone(0, 1.68, .1, .3, .3, '#ffffff', { seg: 8 }); };   // vịt cát nhỏ xíu, đội vỏ sò
  const bucket = (p, k = 1) => p.at(0, 0, 0, 0, q => { q.cyl(0, .05, 0, .42, .8, '#3fa9f5', { r2: .6, seg: 14 }); q.cyl(0, .82, 0, .64, .11, '#ffffff', { seg: 16 }); q.cyl(0, .36, 0, .53, .13, '#ffd23f', { r2: .56, seg: 14 }); q.ball(0, .9, 0, .56, SAND, { seg: 12, sy: .62, top: SAND3 }); q.raw(new p.T.TorusGeometry(1, .06, 5, 14, PI), 0, .88, 0, .62, .72, .62, '#ffffff', { rx: .3 }); }, k);
  const ICON = `<svg viewBox="0 0 100 100" style="width:42px;height:42px"><ellipse cx="50" cy="34" rx="33" ry="18" fill="#f3c067" stroke="${INK}" stroke-width="5"/><path d="M15 36h70l-10 54H25Z" fill="#3fa9f5" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M20 58h60" stroke="#ffd23f" stroke-width="9"/></svg>`;

  const NUM = ['', 'One bucket.', 'Two buckets.', 'Three buckets.', 'Four buckets.', 'Five buckets.', 'Six buckets.', 'Seven buckets.'];
  const T = {
    eye: 'Ha ha! Mắt Chíp to đùng kìa!', sit: 'Dấu chân to quá! Chíp ngồi lọt thỏm.', qf: EN('Find the big footprint!'), f1: EN('A big footprint!'), f0: EN('A small footprint.'),
    mum: 'Dấu chân của vịt mẹ đó! Mình lần theo nào.', follow: EN('Follow the big footprints!'), loop: 'Ơ! Mình đi một vòng, về chỗ cũ rồi!', none: 'Chíp quay lại, chẳng thấy ai cả!',
    hot: 'Nắng quá! Cô cho Chíp mượn mũ nhé.', lost: 'Ối! Mũ to quá, Chíp đâu mất rồi?', qh: EN('Find the small hat!'), h1: EN('A small hat!'), h0: EN('A big hat.'), fit: 'Vừa khít! Chíp đẹp quá đi!',
    wig: 'Suỵt! Cát nhúc nhích kìa con.', qc: EN('Find the small crabs!'), c1: EN('A small crab!'), c0: EN('A big crab.'), side: 'Cua đi ngang! Mình đi ngang theo nào!',
    miss: 'Chíp nhớ mẹ. Mình đắp vịt cát thật to nhé!', qb: EN('Get four buckets!'), made: 'Thân to, đầu to, mỏ cũng to!', d1: EN('A big duck!'), d0: EN('A small duck!'),
    noeye: 'Vịt cát chưa có mắt. Con đi lấy vỏ sò nhé!', who: 'Ơ! Ai quàng khăn cho vịt cát thế?', same: 'Khăn này giống hệt khăn của Chíp!', quack: 'Cạp cạp! Ủa, vịt cát biết kêu à?', away: 'Chẳng có ai! Chỉ có dấu chân to đi xa.',
    toot: 'Tu tu! Tàu ngoài Bến Cảng gọi kìa!', gift: 'Tặng con dấu chân vàng của thám tử!',
  };

  // quà để lại trên bãi: hai mẹ con vịt cát quàng khăn, đứng ngoài sân chơi
  let left = null;
  const leave = () => { if (left) { left.visible = true; return; } const p = new C.Paint(); PART.forEach(f => f(p)); scarf(p); eyesOn(p); p.at(1.5, 0, 1.3, .2, sandChick, .62); const g = p.mesh(), b = C.blocks.beach; g.position.set(b.x - 13.4, .14, b.z + .6); g.rotation.y = .45; C.scene.add(g); left = g; };

  C.mission({ id: 'vitcon3', kid: 'bean', area: 'en', skill: 'en.tu', after: 'vitcon2', title: 'Dấu chân trên cát', icon: '🔍', giver: 'nbeach', levels: 1, total: 4,
    story: h => [`${h} ơi, Chíp nghe tiếng mẹ nên ra biển đó!`, 'Cô có kính lúp đây. Con làm thám tử nhé?'], end: 'Cám ơn thám tử nhí! Hẹn con ở Bến Cảng nhé.',
    steps: async m => {
      const P = C.player, D = V.dir(m), B = C.blocks.beach, na = m.npc('nbeach'), at = D.at, rig = C.hero.a.rig, nap = m.nap;
      m.clean(() => { na.lead = false; na.to = null; na.x = na.home.x; na.z = na.home.z; na.yaw = na.home.yaw; P.anim = 'idle'; });
      if (left) { left.visible = false; m.clean(() => { left.visible = true; }); }                                     // chơi lại: cất hai con vịt cát lần trước, xong thì bày ra lại
      const cô = (x, z) => { na.lead = false; const q = at(x, z); if (D.bot()) { na.x = q.x; na.z = q.z; } else m.npcTo('nbeach', q.x, q.z, 6).catch(() => {}); };                    // cô Na Na luôn đi cùng
      const wear = (o, f, x, y, z, r = {}) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); g.rotation.set(r.rx || 0, r.ry || 0, r.rz || 0); if (r.s) g.scale.setScalar(r.s); o.add(g); m.clean(() => o.remove(g)); return g; };   // gắn đồ lên người
      const put = (r, x, z, yaw) => { D.settle(r); const q = at(x, z); r.g.position.set(q.x, .14, q.z); r.x = q.x; r.z = q.z; r.y0 = .14; if (yaw != null) r.g.rotation.y = yaw; }, toot = () => { S0(196, .5); setTimeout(() => S0(196, .8), 620); }, S0 = (f, d) => { if (G.BK && G.BK.note) G.BK.note(f, d, 'triangle', .16, f * .98); };
      const grow = (r, k = 1, ms = 420) => m.tween(ms, u => r.g.scale.setScalar(Math.max(.01, k * (u < .75 ? u * 1.5 : 1.125 - (u - .75) * .5)))), pr = (x, z, a, k) => { const q = at(x, z); return m.prop(p => foot(p, k), q.x, .02, q.z, { ry: a, shadow: false }); };

      // ---- 1. kính lúp, con mắt to đùng, Chíp ngồi lọt thỏm trong dấu chân
      D.lock(); D.sib(-6.6, 6.6); cô(5.4, 4.4); const chip = D.cast('chip', .6, 4.6, { ry: -.3 }), f0 = pr(-.1, 1.2, .1, FBIG); D.cam(-.4, 4.6, 10.5, { y: 1.5, pitch: .3 }); await D.stand(-2.7, 5.2, .9);
      { const q = at(5, 4.8), r = await D.fly(p => lens(p, .5), { x: q.x, y: 2.2, z: q.z }, { x: P.x + .4, y: 1.5, z: P.z }, 650, 1.6); r.remove(); } G.sfx('star'); wear(rig.head, cap, 0, .74, -.04); wear(rig.armR, p => lens(p, .4), -.05, .28, .16, { rz: .1 }); P.anim = 'cheer';
      await nap(700); P.anim = 'idle'; chip.g.rotation.y = 0; const big = D.put(eyeLens, -1.7, 5.9, { y: 1.2, shadow: false }), z1 = at(.6, 5.75); await big.move(z1.x, 1.42, z1.z, 700, .5); D.cam(.1, 5, 7.6, { y: 1.5, pitch: .2 }); S.chip(); await m.say(T.eye); await nap(700); big.remove();
      D.cam(-.4, 3, 10, { y: 1, pitch: .85 }); { const q = at(.06, 2.9); await D.both(T.sit, async () => { await D.hop(chip, .06, 2.9, 2.2, 800); chip.g.rotation.y = 0; S.pop(); D.drops(q.x, q.z, SAND3, 8, 2.2); D.wobble(chip); await nap(700); D.settle(chip); }); } await nap(400);
      f0.remove(); await D.hop(chip, -7.6, 3, 1.4, 600); chip.g.rotation.y = .7; D.free(); cô(10.6, 3);
      await m.choose({ key: 'big-foot', label: 'Find the big footprint', shot: { ...at(0, 6.8), y: .4, pitch: .92, dist: 20.5 }, options: [{ ok: true, ...V.paw(1.2, 120), build: patch(p => foot(p, FBIG)), k: 1 }, { ok: false, ...V.paw(1.2, 120), build: patch(p => foot(p, FSMALL)) }].map(o => ({ ...o, build: o.k ? patch(p => p.at(0, 0, -1.55, 0, q => foot(q, FBIG))) : patch(p => p.at(0, 0, -.42, 0, q => foot(q, FSMALL))) })), ask: T.qf, explain: T.f0, after: T.f1 });

      // ---- 2. lần theo dấu chân: dấu to hiện dần thành một vòng, dấu nhỏ của Chíp chạy theo bên trong
      const dir = P.x < B.x ? -1 : 1, X = a => dir * sin(a) * 8.2, Z = a => 7.4 - cos(a) * 5, N = 24, legs = 6, marks = [], tiny = []; let ph = 0, th = 0; D.follow(chip); na.lead = true;
      const turn = a => Math.atan2(dir * cos(a) * 8.2, sin(a) * 5), print = (i, k, off) => { const a = (i + .3) / N * 2 * PI, t = turn(a), o = (i % 2 ? 1 : -1) * off; return pr(X(a) * (k < 1 ? .8 : 1) + cos(t) * o, (Z(a) - 7.4) * (k < 1 ? .72 : 1) + 7.4 - sin(t) * o, t, k); };
      const lay = async n => { while (ph < n) { const r = print(ph++, 1.75, .5); marks.push(r); grow(r).catch(() => {}); S.pop(); await nap(130); } }, patter = n => { for (; th < n; th++) tiny.push(print(th, .55, .22)); };
      await D.both(T.mum, async () => { D.cam(dir * 2.4, 4.4, 15, { y: .8, pitch: .85 }); await lay(5); }); m.shot(null);
      for (let j = 1; j <= legs; j++) { const a = j / legs * 2 * PI, q = at(X(a), Z(a)); lay(Math.min(N, j * 4 + 3)).catch(() => {}); await m.go(q, { r: 2, icon: '🐾', say: j === 1 ? T.follow : undefined }); patter(j * 4); S.chip(); }
      await lay(N); patter(N); D.lock(); na.lead = false; D.cam(0, 7.6, 24, { y: 0, pitch: 1.22 }); cô(-3.4, 8); D.sib(-5.6, 7.7); await D.both(T.loop, async () => { await D.stand(-.9, 7.6, 0); await D.walk(chip, 1.3, 7.9, 700); chip.g.rotation.y = 0; }); await nap(900);
      // cái ô biết đi rón rén sau lưng; quay lại thì nó đứng im
      const st = { tail: 1 }, um = D.put(p => para(p, st), 13.5, 3.8, { sr: 1.7 }), sneak = async (x, ms) => { st.go = st.wag = st.tail = 1; const q = at(x, 3.8); await um.move(q.x, 0, q.z, ms); }, still = () => { st.go = st.wag = st.tail = 0; S.pop(); }, look = v => { P.yaw = v ? PI * .86 : 0; chip.g.rotation.y = v ? PI * 1.1 : 0; };
      D.cam(.9, 6, 13.5, { y: 1.9, pitch: .3 }); await sneak(6.4, 1600); still(); look(1); await nap(900); look(0); await nap(350); await sneak(3.4, 1500); S.farQuack(); await nap(900); still(); look(1); await m.say(T.none); look(0); await nap(300); await sneak(13.5, 1500); um.remove();

      // ---- 3. nắng quá: mũ to úp mất cả Chíp, rồi tìm cái mũ nhỏ
      [...marks, ...tiny].forEach(r => r.remove()); cô(4.6, 6.6); D.cam(.6, 6.8, 11, { y: 1.5, pitch: .3 }); const hq = at(4.4, 6.6);
      await D.both(T.hot, async () => { const c = chip.g.position; for (let i = 0; i < 2; i++) { const r = m.prop(p => p.ball(0, 0, 0, .13, '#6fd0f7', { seg: 7, sy: 1.4 }), c.x + (i ? .5 : -.5), 1.7, c.z + .3, { shadow: false }); r.move(r.x + (i ? .8 : -.8), 0, r.z + .3, 700, .8).then(() => r.remove()).catch(() => {}); await nap(350); } const h = await D.fly(p => hat(p, BIG), { x: hq.x, y: 2.4, z: hq.z }, { x: c.x, y: .98, z: c.z }, 900, 2.4); h.remove(); chip.g.visible = false; });
      const hs = {}, hw = m.prop(p => hatWalk(p, hs), chip.g.position.x, 0, chip.g.position.z, { sr: 1.7 }); D.cam(.6, 7, 11.5, { y: 1.8, pitch: .14 }); S.pop(); D.drops(hw.x, hw.z, SAND3, 8, 2.4);
      await D.both(T.lost, async () => { hs.go = 1; for (const [x, z] of [[3, 8.6], [.6, 9.2], [2.1, 7.4], [1.3, 7.9]]) { await D.walk(hw, x, z, 620); S.chip(); } hs.go = 0; }); hw.g.rotation.y = 0; await nap(300);
      { const c = hw.g.position.clone(); hw.remove(); chip.g.visible = true; D.wobble(chip); const h = m.prop(p => hat(p, BIG), c.x, .98, c.z); S.pop(); const q = at(12, 2); await h.move(q.x, 1, q.z, 800, 3.6); h.remove(); D.settle(chip); } await D.hop(chip, -7.6, 4, 1.4, 600); chip.g.rotation.y = .7; D.free(); cô(10.6, 3);
      await m.choose({ key: 'small-hat', label: 'Find the small hat', options: [{ ok: true, ...V.paw(1.6, 130), build: hatOn(SMALL) }, { ok: false, ...V.paw(1.6, 130), build: hatOn(BIG) }], ask: T.qh, explain: T.h0, after: T.h1 });
      D.lock(); D.sib(3.1, 4.6); cô(5, 5.4); put(chip, 1, 6.6, -.4); D.cam(-.4, 6.2, 9, { y: 1.5, pitch: .28 }); await D.stand(-2, 6.8, 1.1);
      await D.both(T.fit, async () => { const c = chip.g.position, h = await D.fly(p => hat(p, SMALL), { x: P.x, y: 2.4, z: P.z }, { x: c.x, y: 1.95, z: c.z }, 800, 1.4); h.remove(); const kid = chip.g.children[chip.g.children.length - 1]; wear(kid, p => hat(p, SMALL), 0, .78, -.05, { rx: -.12 }); G.sfx('star'); S.chip(); D.party(chip); await nap(1300); D.settle(chip); });

      // ---- 4. cát nhúc nhích: tìm mấy bạn cua nhỏ
      const SP = [[-7.4, 6], [-2.6, 3.2], [3, 3.4], [7.6, 6.2]], md = SP.map(([x, z]) => D.put(mound(.55), x, z)); await D.hop(chip, -4.8, 9, 1.4, 600); chip.g.rotation.y = PI * .85; D.sib(-6.6, 10.4); cô(10.8, 9.5); D.cam(0, 6, 19, { y: 1, pitch: .5 }); await D.stand(-2.2, 9.6, PI); md.forEach(D.wobble); await m.say(T.wig); md.forEach((r, i) => { D.settle(r); D.drops(r.x, r.z, SAND3, 7, 1.8); r.remove(); }); S.pop(); D.follow(chip); D.free();
      const cr = [], face = () => cr.forEach(r => { if (D.line.includes(r)) r.g.rotation.y = 0; }); C.W.ticks.add(face); m.clean(() => C.W.ticks.delete(face)); await m.collect({ key: 'small-crabs', label: 'Find the small crabs', spots: SP.map(a => at(...a)), items: [0, 1, 2].map(() => ({ ok: true, y: 1.6, build: p => { crab(p, .62); } })).concat({ ok: false, y: 3.4, build: p => { crab(p, 1.75); } }), ask: T.qc, explain: T.c0,
        found: async () => { const p0 = { x: P.x - B.x, z: P.z - B.z }, r = D.cast('crab', p0.x + .8, p0.z, { s: .62 }); cr.push(r); D.follow(r); await m.say(T.c1); } });
      // cả bọn đi ngang như cua
      D.lock(); const boss = D.cast('crab', 3.4, 2.6, { s: 1.75, sr: 1.6 }); cô(8.4, 4.6); await D.stand(-3.4, 7.4, 0); put(chip, -1, 7.6, 0); cr.forEach((r, i) => put(r, 1.1 + i * 1.75, 7.6 + (i % 2) * .3, 0)); D.sib(-7, 7.2); D.cam(.3, 6.4, 14.5, { y: 1.7, pitch: .34 }); boss.st.talk = 1; cr.forEach(r => { r.st.talk = 1; });
      await D.both(T.side, async () => { const all = [chip, ...cr, boss], x0 = all.map(r => r.g.position.x), px = P.x; P.anim = 'walk'; try { for (const [a, b] of [[0, 2.2], [2.2, -1.4], [-1.4, 2.2], [2.2, 0]]) { S.pop(); await m.tween(620, u => { const d = a + (b - a) * u; all.forEach((r, i) => { const k = r === boss ? -1 : 1; r.g.position.x = x0[i] + d * k; r.g.position.y = .14 + Math.abs(sin(u * PI * 3 + i)) * .3; r.g.rotation.z = sin(u * PI * 3 + i) * .12; }); P.x = px + d; P.yaw = 0; }); } } finally { P.anim = 'idle'; } all.forEach(r => { D.settle(r); r.g.position.y = r.y0 = .14; }); });
      boss.st.talk = 0; cr.forEach(r => { r.st.talk = 0; }); { D.walk(boss, -12.4, 1.4, 1800).then(() => { boss.g.rotation.y = .5; }).catch(() => {}); }

      // ---- 5. đắp vịt cát thật to bằng bốn xô cát
      const SX = 2.4, SZ = .3, K = 1.45, sq = at(SX, SZ), piece = i => m.prop(PART[i], sq.x, 0, sq.z, { shadow: i === 0, sr: 2.4 }); S.chip(); D.sib(-6.4, 7); await m.say(T.miss); D.follow(chip, ...cr); D.free(); cô(11.4, 4);
      await m.count({ key: 'buckets-4', label: 'Get four buckets', n: 4, item: { icon: ICON, build: p => bucket(p, 1.15) }, ask: T.qb, explain: g => EN(NUM[g]) });
      D.lock(); cô(8.6, 3.4); D.sib(-6.6, 6.4); put(chip, -.8, 5.4, 2.4); cr.forEach((r, i) => put(r, 4 + i * 1.5, 5.4 + i * .3, PI)); D.cam(.6, 2.6, 15.5, { y: 2.3, pitch: .34 }); await D.stand(-4.1, 5.4, 2.2); const parts = [piece(0)]; parts[0].g.scale.setScalar(K);
      const pour = async i => { const r = await D.fly(p => bucket(p), { x: P.x, y: 2, z: P.z }, { x: sq.x, y: 3.6, z: sq.z + .6 }, 620, 1.4); r.g.rotation.z = 2.4; D.drops(sq.x, sq.z + .8, SAND, 9, 2.4); S.pop(); const q = piece(i); parts.push(q); grow(q, K, 450).catch(() => {}); await nap(260); r.remove(); };
      await pour(1); await pour(2); await D.both(T.made, async () => { await pour(3); await pour(4); }); G.sfx('star'); await nap(400); D.cam(SX, SZ + .8, 13.5, { y: 3, pitch: .24 }); await m.say(T.d1);
      const lq = at(-1.5, 3); cr.forEach((r, i) => { D.hop(r, ...[[-2.9, 2.6], [-1.4, 1.5], [.1, 2.9]][i], 1.4, 650).then(() => { r.g.rotation.y = [.9, 0, -.9][i]; }).catch(() => {}); }); D.hop(chip, 1.2, 4.2, 1.4, 650).then(() => { chip.g.rotation.y = -1; }).catch(() => {}); D.cam(.3, 2.6, 12.5, { y: 2, pitch: .34 }); await nap(800);
      const ch2 = m.prop(sandChick, lq.x, 0, lq.z, { ry: .1 }); S.pop(); D.drops(lq.x, lq.z, SAND, 7, 1.6); await grow(ch2, .95); await m.say(T.d0);

      // ---- 6. ra chân hải đăng lấy vỏ sò làm mắt; lúc quay lại, vịt cát đã quàng khăn
      const sh = D.put(p => { mound(.3)(p); p.at(-.42, .55, .3, .2, shell('#ff8fb0'), 1.15); p.at(.42, .55, .3, -.2, shell('#ff8fb0'), 1.15); }, -9.2, -2.2); D.follow(chip, ...cr); na.lead = true; D.free(); await m.go({ x: sh.x, z: sh.z }, { say: T.noeye, r: 2.4, icon: '🐚' });
      sh.remove(); G.sfx('star'); m.carry({ build: p => { p.at(-.42, .1, 0, 0, shell('#ff8fb0'), 1.15); p.at(.42, .1, 0, 0, shell('#ff8fb0'), 1.15); } }); const sc = m.prop(scarf, sq.x, 0, sq.z, { shadow: false }); sc.g.scale.setScalar(K); await m.go(at(-2.6, 5.2), { r: 2, icon: '🦆' });
      D.lock(); na.lead = false; cô(7.4, 4.8); D.sib(-5.6, 6.6); put(chip, .1, 4.8, 2.4); cr.forEach((r, i) => put(r, -3.8 - i * 1.3, 3.2 + i * .8, 1.4)); D.cam(.9, 2.2, 14, { y: 2.6, pitch: .28 }); await D.stand(-2.6, 5.4, 2.3); await m.say(T.who);
      m.carry(null); { const e = await Promise.all([-1, 1].map(s => D.fly(shell('#ff8fb0'), { x: P.x + s * .4, y: 2.6, z: P.z }, { x: sq.x + s * .27 * K, y: 2.56 * K, z: sq.z + 1.1 * K }, 800, 1.6))); e.forEach(r => r.remove()); const ey = m.prop(eyesOn, sq.x, 0, sq.z, { shadow: false }); ey.g.scale.setScalar(K); parts.push(ey, sc); G.sfx('star'); }
      await D.both(T.same, async () => { await D.hop(chip, 1.1, 3.4, 1.4, 600); chip.g.rotation.y = 0; D.love(chip, 2.4); D.party(chip); await nap(900); D.settle(chip); });

      // cái đuôi trốn sau vịt cát: Chíp tìm bên này thì đuôi ló bên kia
      const ts = { wag: 1 }, tl = D.put(p => p.at(0, 0, 0, 0, q => A.mumTail(q, ts)), SX + .3, SZ - 1.5, { s: 1.35, shadow: false }), peep = async (s, ms = 380) => { tl.g.rotation.y = s > 0 ? 0 : PI; const q = at(SX + s * 2.05, SZ - 1.2); tl.x = at(SX, 0).x; await tl.move(q.x, .3, q.z, ms); }, duck = async s => { void s; const q = at(SX, SZ - 1.3); await tl.move(q.x, .1, q.z, 260); };
      D.cam(SX - .5, 1.8, 13, { y: 2.3, pitch: .24 }); S.quack(); parts.forEach(r => { r.x = r.g.position.x; }); m.tween(700, u => parts.forEach(r => { r.g.scale.setScalar(K * (1 + sin(u * PI * 4) * .035)); })).catch(() => {}); await D.both(T.quack, () => peep(1)); await nap(900);
      for (const s of [1, -1]) { D.walk(chip, SX + s * 3.1, 2.6, 1000).then(() => { chip.g.rotation.y = PI; }).catch(() => {}); await nap(700); await duck(s); await nap(350); S.chip(); await peep(-s); await nap(850); }
      await duck(-1); tl.remove(); S.farQuack(); await D.walk(chip, SX + 3, -.4, 800); const go = [0, 1, 2, 3, 4].map(i => [6.2 + i * 1.75, 2.2 + (i % 2) * .8]); D.cam(5.4, 2.6, 16, { y: 1.4, pitch: .5 }); cô(9.4, -.6);
      await D.both(T.away, async () => { for (const [x, z] of go) { const r = pr(x, z, PI / 2, 1.6); grow(r, 1, 260).catch(() => {}); S.pop(); await nap(200); } await D.hop(chip, 5.4, 3.6, 1.6, 700); chip.g.rotation.y = PI / 2; });
      cr.forEach((r, i) => { r.st.talk = 1; D.hop(r, 4.2 - i * 1.1, 5 + i * .3, 1.8, 700).then(() => { r.g.rotation.y = .6; }).catch(() => {}); }); toot(); await m.say(T.toot);

      // kết: dấu chân vàng, cả bọn đứng cạnh vịt cát to và vịt cát nhỏ
      cô(8.6, 4.2); D.sib(-5.2, 6.4); put(boss, 5.9, 1.4, -.2); await D.hop(chip, -.9, 5.7, 1.4, 600); chip.g.rotation.y = 0; cr.forEach((r, i) => { D.settle(r); put(r, .9 + i * 1.5, 5.7, 0); }); await D.stand(-2.9, 5.7, 0); D.cam(.4, 3.4, 15, { y: 2.4, pitch: .3 });
      const g0 = at(SX, SZ + .4), gd = await D.fly(gold, { x: g0.x, y: 5, z: g0.z }, { x: P.x, y: 2.6, z: P.z }, 1100, 2); gd.remove(); m.carry({ build: gold }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); D.party(chip, ...cr, boss); m.clean(leave); await m.say(T.gift);
    },
    lines: () => [...Object.values(T), ...NUM.slice(1).map(EN)] });
  // cua có trạng thái riêng để vẽ vào trạm nhặt (phần cử động không nhận tỉ lệ của p.at nên phóng cả nhóm)
  function crab(p, k) { const q = new C.Paint(); A.crab(q, {}); for (let i = 0; i < q.P.length; i++) q.P[i] *= k; const n = p.P.length / 3; for (const v of q.P) p.P.push(v); for (const v of q.N) p.N.push(v); for (const v of q.K) p.K.push(v); for (const v of q.I) p.I.push(n + v); for (const a of q.parts) p.part(0, .75 * k, .1 * k, z => { const b = a.q, n2 = z.P.length / 3; b.P.forEach(v => z.P.push(v * k)); b.N.forEach(v => z.N.push(v)); b.K.forEach(v => z.K.push(v)); b.I.forEach(v => z.I.push(n2 + v)); }, (g, t) => { g.rotation.z = sin(t * 5) * .14; g.position.y = (.75 + Math.abs(sin(t * 5)) * .14) * k; }); }
})();


// Nhiệm vụ Bean, truyện "Vịt con tìm mẹ", chặng 4 (kết): "Mẹ ơi, con đây!". Bé làm thuyền trưởng nhí, rủ các bạn gọi mẹ thật to… mà mẹ thì đứng ngay sau lưng.
(function () {
  const C = G.CITY, V = C.VIT, A = V.A, S = V.S, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = V.INK, BEAK = V.BEAK, GOLD = '#ffd23f', RED = '#f0584c', NAVY = '#22336b', CREAM = '#fff8ea', TEAL = '#2fb8ac';
  const HUES = ['#ff7aa2', GOLD, '#5fc9f3', '#7ed957', '#b48cff', '#ff9440'];

  // ---------- đồ vật của chặng này: mặt quay về +z, vẽ quanh gốc
  // mũ thuyền trưởng: vành xanh, chóp trắng phồng, mỏ neo vàng; gốc ở vành mũ
  const capHat = p => {
    p.cyl(0, 0, 0, .56, .2, NAVY, { r2: .6, seg: 18 }); p.cyl(0, .19, 0, .6, .2, '#ffffff', { r2: .84, seg: 18 }); p.ball(0, .39, 0, .84, '#ffffff', { seg: 16, sy: .24 }); p.ring(0, .06, 0, .59, .035, GOLD, { rx: PI / 2, seg: 18 });
    p.ball(0, .02, .46, .44, INK, { seg: 12, sy: .13, sz: .75 }); p.at(0, .16, .72, 0, q => { q.box(0, 0, 0, .06, .26, .05, GOLD); q.box(0, .19, 0, .2, .05, .05, GOLD); q.ball(0, .3, 0, .055, GOLD, { seg: 6 }); for (let i = 0; i < 7; i++) { const a = PI * (1 + i / 6); q.ball(cos(a) * .16, .13 + sin(a) * .13, 0, .036, GOLD, { seg: 5 }); } });
  };
  const shell = p => V.eggCap(p, 0, 0, .66);
  // Chíp không đội vỏ trứng: hình Chíp dùng chung, bỏ các mảnh vỏ, thêm chỏm tóc tơ; hat: đội mũ thuyền trưởng nhỏ
  const bareChip = (p, st, hat) => {
    const part = p.part; p.part = function (x, y, z, draw, tick) { return part.call(this, x, y, z, q => { const raw = q.raw; q.raw = function (g, ...a) { return a[6] === V.SHELL || a[6] === '#8fd0c4' ? this : raw.call(this, g, ...a); }; draw(q); delete q.raw; if (hat) q.at(0, .7, -.04, 0, capHat, .72); else for (const s of [-1, 0, 1]) q.cone(s * .1, .72, -.02, .06, .28, V.YEL, { seg: 5, rz: -s * .45 }); }, tick); };
    A.chip(p, st); delete p.part;
  };
  // bụi cây biết đi: chân vịt cam ở dưới, đuôi trắng ngoáy ở sau, hé một góc khăn hồng
  const walkBush = p => {
    for (const s of [-1, 1]) { p.cyl(s * .42, .05, .1, .1, .5, BEAK, { seg: 6 }); p.ball(s * .42, .1, .42, .34, BEAK, { seg: 8, sy: .35, sz: 1.4 }); }
    for (const [x, y, z, r, c] of [[0, 1.45, 0, 1.15, '#57b84a'], [-.8, 1.15, .1, .75, '#4aa84e'], [.8, 1.15, .1, .75, '#4aa84e'], [0, 1, .6, .78, '#6cc95a'], [0, 2.3, .1, .85, '#6cc95a'], [-.55, 1.95, .3, .6, '#57b84a'], [.55, 1.95, .3, .6, '#6cc95a']]) p.ball(x, y, z, r, c, { seg: 9 });
    for (const [x, y, z, c] of [[-.7, 1.7, .95, '#ff7aa2'], [.75, 1.35, .95, '#ffffff'], [.1, 2.75, .7, GOLD], [-.3, 1.05, 1.3, '#ffffff'], [.4, 2.1, .95, '#ff7aa2'], [-.95, 1.2, .8, GOLD]]) p.ball(x, y, z, .15, c, { seg: 6 });
    p.part(0, 1.35, -.95, q => { for (const [a, b, r] of [[0, 0, .42], [.3, -.26, .32], [.62, -.36, .22], [.84, -.24, .13]]) q.ball(0, a, b, r, '#ffffff', { seg: 8 }); }, (g, t) => { g.rotation.y = sin(t * 11) * .3; });
  };
  // phao vịt bơm hơi trắng, to: nhìn từ sau thì giống hệt vịt mẹ, quay lại thì mặt ngố
  const floaty = p => {
    p.ball(0, 1.02, 0, 1.02, '#ffffff', { seg: 14, sy: .86, sz: 1.2 }); for (const [a, b, r] of [[0, 0, .34], [.26, -.2, .25], [.52, -.24, .16]]) p.ball(0, 1.45 + a, -1.1 + b, r, '#ffffff', { seg: 7 }); p.cyl(0, 1.5, .4, .42, .8, '#ffffff', { r2: .36, seg: 10 }); p.ball(0, 2.55, .5, .72, '#ffffff', { seg: 14 });
    p.raw(new p.T.TorusGeometry(1, .035, 4, 22), 0, 1.02, 0, 1.04, .9, 1.25, '#5fc9f3', { rx: PI / 2 }); p.ball(0, 2.36, 1.2, .36, '#ff9f43', { seg: 9, sy: .42, sz: 1.1 }); p.box(0, 2.35, 1.2, .74, .04, .5, '#e8701c');
    for (const s of [-1, 1]) { p.ball(s * .27, 2.86, 1.06, .25, '#eaf6ff', { seg: 9, sz: .5 }); p.ball(s * .17, 2.84 + s * .05, 1.2, .11, INK, { seg: 7, sz: .5 }); p.ball(s * .98, 1.05, .1, .3, '#dff1ff', { seg: 7, sx: .4, sz: 1.6 }); } p.cyl(.6, 1.3, .92, .12, .28, RED, { seg: 7, rx: PI / 2.4 });
  };
  const bell = (p, c = GOLD) => { p.cyl(0, .22, 0, .62, .16, c, { r2: .56, seg: 14 }); p.cyl(0, .36, 0, .54, .62, c, { r2: .34, seg: 14 }); p.ball(0, .98, 0, .345, c, { seg: 12, sy: .8 }); p.ball(0, .16, 0, .17, '#c98a2b', { seg: 8 }); p.ring(0, 1.32, 0, .13, .05, '#c98a2b', { seg: 10 }); for (const s of [-1, 1]) p.ball(s * .2, 1.16, .2, .17, RED, { seg: 7, sy: .7, sz: .6, rz: s * .4 }); p.ball(0, 1.16, .26, .1, '#c23c35', { seg: 6 }); };
  const BELL = `<svg viewBox="0 0 100 100" style="width:38px;height:38px"><path d="M50 14c-20 0-24 16-25 34-1 12-6 18-11 24h72c-5-6-10-12-11-24-1-18-5-34-25-34Z" fill="${GOLD}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="82" r="9" fill="#c98a2b" stroke="${INK}" stroke-width="5"/></svg>`;
  // giàn chuông trên bờ, bốn quả bốn màu; st.ring = 1 thì lắc
  const rack = (p, st) => {
    for (const s of [-1, 1]) { p.cyl(s * 3.3, 0, 0, .17, 3.6, '#c98a4b', { seg: 8 }); p.box(s * 3.3, 0, 0, .9, .22, 1.1, '#a86f38'); p.ball(s * 3.3, 3.75, 0, .26, RED, { seg: 8 }); } p.box(0, 3.3, 0, 6.9, .24, .24, '#c98a4b');
    [GOLD, '#ff7aa2', '#5fc9f3', '#7ed957'].forEach((c, i) => p.part(-2.25 + i * 1.5, 3.25, 0, q => q.at(0, -1.42, 0, 0, r => bell(r, c)), (g, t) => { g.rotation.z = st.ring ? sin(t * 13 + i * 1.6) * .5 : sin(t * 1.5 + i) * .03; }));
  };

  // ---- thuyền có bánh xe: mũi hướng +z, sàn cao 1.35, dài 7
  const DECK = 1.35, half = z => 1.55 * (z > .4 ? Math.sqrt(Math.max(0, 1 - Math.pow((z - .4) / 3.2, 2.2))) : .82 + .18 * Math.min(1, (z + 3.2) / 2.4));
  const rim = (() => { const r = []; for (let i = 0; i <= 12; i++) { const z = -3.2 + 6.8 * Math.pow(i / 12, .85); r.push([half(z), z]); } return [...r, ...r.slice(0, -1).reverse().map(([x, z]) => [-x, z])]; })();
  const lift = z => Math.pow(Math.max(0, z) / 3.6, 2) * .7;
  const band = (T, y0, k0, y1, k1) => { const P = [], I = [], n = rim.length; for (let i = 0; i <= n; i++) { const [x, z] = rim[i % n]; P.push(x * k0, y0 + lift(z) * (y0 > .7 ? 1 : .3), z * k0, x * k1, y1 + lift(z), z * k1); } for (let i = 0; i < n; i++) { const a = i * 2; I.push(a, a + 1, a + 3, a, a + 3, a + 2, a, a + 3, a + 1, a, a + 2, a + 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const N = []; for (let i = 0; i <= n; i++) { const a = rim[(i + n - 1) % n], b = rim[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; for (let k = 0; k < 2; k++) N.push(dz / l * (i > 12 && i < n ? 1 : 1), .15, -dx / l); } g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
  const boat = (p, st) => {
    const T = p.T, put = (g, c) => p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 });
    put(band(T, .5, .8, .95, .97), RED); put(band(T, .95, .97, 1.15, 1), GOLD); put(band(T, 1.15, 1, 1.75, 1.06), '#3f8fe8'); put(band(T, 1.75, 1.06, 1.87, 1.08), CREAM); put(band(T, DECK, .99, 1.8, 1.02), '#2f73c4');
    const sh = new T.Shape(rim.map(([x, z]) => new T.Vector2(x, -z))); put(new T.ShapeGeometry(sh).rotateX(-PI / 2).translate(0, DECK, 0), '#e0a868'); for (let i = -1; i < 2; i++) p.box(i * .55, DECK, -.4, .05, .02, 5, '#b9814a', { flat: 1 });
    // mặt cười hai bên mũi, phao cứu sinh hai bên hông
    for (const s of [-1, 1]) {
      const x = half(2.3) * 1.04; p.ball(s * (x - .02), 1.55, 2.25, .34, '#ffffff', { seg: 10 }); p.ball(s * (x + .22), 1.57, 2.4, .17, INK, { seg: 8 }); p.ball(s * (x + .33), 1.65, 2.48, .06, '#ffffff', { seg: 5 }); p.ball(s * (half(1.55) + .04), 1.2, 1.6, .17, '#ff9fb2', { seg: 7 });
      p.ring(s * 1.66, 1.38, -.9, .42, .13, CREAM, { ry: PI / 2, seg: 14 }); for (let i = 0; i < 4; i++) p.ball(s * 1.68, 1.38 + sin(i * PI / 2 + .78) * .42, -.9 + cos(i * PI / 2 + .78) * .42, .17, RED, { seg: 6 });
      p.cyl(s * 1.2 - .16, .52, -1.9, .1, .32, '#4b5d78', { seg: 5, rz: -PI / 2 });
    }
    // bánh lái, cột cờ, dây cờ đuôi nheo từ cột tới mũi thuyền
    p.cyl(0, DECK, 1.85, .12, .85, '#a86f38', { seg: 7 }); p.at(0, DECK + 1, 1.7, 0, q => { q.ring(0, 0, 0, .42, .07, '#8a5a34', { seg: 14 }); for (let i = 0; i < 4; i++) q.box(0, 0, 0, .06, .6, .06, '#c98a4b', { rz: i * PI / 2 }); q.ball(0, 0, 0, .1, GOLD, { seg: 6 }); });
    p.cyl(0, DECK, -2.95, .1, 4.6, CREAM, { seg: 7 }); p.cyl(0, 2.3, 3.45, .06, 2.1, CREAM, { seg: 6 }); p.ball(0, 4.45, 3.45, .13, GOLD, { seg: 7 });
    for (let i = 1; i < 12; i++) { const u = i / 12; p.cone(0, 5.7 - u * 1.35 - sin(u * PI) * .3 - .45, -2.95 + u * 6.4, .24, .44, HUES[i % 6], { seg: 4, rx: PI, sz: 1 }); }
    p.part(0, 5.95, -2.95, q => { q.box(0, 0, -.75, .06, .85, 1.5, '#ff7aa2'); q.ball(.05, .42, -.75, .24, CREAM, { seg: 8, sz: 1.2 }); q.ball(.05, .62, -.55, .15, CREAM, { seg: 7 }); q.ball(.07, .6, -.36, .08, BEAK, { seg: 5 }); }, (g, t) => { g.rotation.y = sin(t * 3) * .3; });
    // bốn bánh xe tròn, quay khi thuyền chạy
    for (const z of [1.7, -1.8]) p.part(0, .55, z, q => { for (const s of [-1, 1]) { q.cyl(s * 1.45 - .18, 0, 0, .55, .36, '#39324f', { rz: -PI / 2, seg: 14 }); q.cyl(s * 1.45 - .21, 0, 0, .34, .42, GOLD, { rz: -PI / 2, seg: 10 }); q.box(s * 1.45, -.05, 0, .46, .1, .6, RED); } q.cyl(-1.3, 0, 0, .08, 2.6, '#4b5d78', { rz: -PI / 2, seg: 5 }); }, g => { g.rotation.x = st.roll || 0; });
  };

  const NUM = ['', 'One bell.', 'Two bells.', 'Three bells.', 'Four bells.', 'Five bells.', 'Six bells.'];
  const T = {
    hat: 'Đội mũ vào, con là thuyền trưởng nhí!', tiny: 'Chíp gọi mẹ, mà tiếng bé xíu xiu.', ride: 'Con lên xe, sang nông trại rủ thêm bạn nhé!',
    frogs: EN('Find the frogs!'), cow: EN('A cow.'), back1: 'Ba bạn ếch nhảy phóc lên lưng bò!', back2: 'Về bến cảng nào! Ủa, bụi cây cũng đi theo?',
    quack: EN('Who says quack?'), pig: EN('A pig.'), hug0: 'Mẹ ơi! Chíp ôm chầm lấy bạn vịt to…', pfff: 'Xì xì xì! Hoá ra là phao vịt!',
    bells: EN('Get four bells!'), go: EN('Go ring the bells!'), all: 'Nào! Cả bọn cùng gọi mẹ thật to!', moo: EN('Moo!'), rib: EN('Ribbit!'), oink: EN('Oink!'), tu: 'Tu tu! Tàu Vui cũng gọi giúp mình.',
    hush: 'Im ru. Chẳng ai trả lời hết…', shh: 'Suỵt! Con nhìn sau lưng cả bọn kìa!', left: 'Bên này hả con? Đâu có ai!', right: 'Bên kia hả? Cũng đâu có ai!',
    find: EN('Find Mummy Duck!'), crab: EN('A crab.'), mum: EN('Mummy Duck!'), hug: 'Mẹ ơi, con đây! Hai mẹ con ôm nhau thật chặt.', scarf: 'Hai chiếc khăn hồng giống hệt nhau kìa!', told: 'Mẹ đi sau Chíp suốt từ nông trại đó!',
    boat: 'Thuyền có bánh xe! Mời thuyền trưởng nhí lên lái!', drive: 'Con lái thuyền, cả nhà diễu hành theo con!', photo: 'Cả nhà đứng sát vào, cười tươi nào!', gift: 'Chíp tặng con vỏ trứng, con tặng Chíp cái mũ!', last: 'Mẹ thương Chíp lắm, mẹ đi tìm Chíp mãi đó!',
  };

  C.mission({ id: 'vitcon4', kid: 'bean', area: 'en', skill: 'en.tu', after: 'vitcon3', title: 'Mẹ ơi, con đây!', icon: '🦆', giver: 'nport', levels: 1, total: 4,
    story: h => [`Thuyền trưởng ${h} ơi, Chíp vẫn chưa thấy mẹ!`, 'Mình rủ thật nhiều bạn gọi mẹ thật to nhé?'], end: 'Thế là Chíp có mẹ rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      const D = V.dir(m), P = C.player, F = 'farm', K = C.blocks.port, W = C.W, cap = C.who('nport'), later = p => { p.catch(() => {}); }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = () => { if (G.BK && G.BK.noise) G.BK.noise(1.6, 2600, .1); };
      m.clean(() => { cap.x = cap.home.x; cap.z = cap.home.z; cap.yaw = cap.home.yaw; cap.to = null; cap.anim = 'idle'; });
      const spot = (r, x, z, ry = 0, b) => { D.settle(r); const q = D.at(x, z, b); r.g.position.set(q.x, .14, q.z); r.x = q.x; r.z = q.z; r.y0 = .14; r.g.rotation.y = ry; return r; };
      const blank = () => D.put(() => {}, 0, 0, { shadow: false });                                             // chỗ trống trong hàng, chừa chỗ cho con vật dài
      const toot = () => { note(233, .55, 'square', .06, 230); note(294, .55, 'square', .05, 290); setTimeout(() => { note(233, .8, 'square', .06, 230); note(294, .8, 'square', .05, 290); }, 620); };
      // gắn hình này lên hình kia (ếch lên lưng bò, cả nhà lên thuyền) rồi gỡ ra
      const ride = (r, on, x, y, z, ry = 0, s = 1) => { D.settle(r); C.unshadow(r.g); on.add(r.g); r.g.position.set(x, y, z); r.g.rotation.set(0, ry, 0); r.g.scale.setScalar(s); m.clean(() => { if (r.g.parent) r.g.parent.remove(r.g); }); return r; };
      const off = r => { C.scene.add(r.g); r.g.scale.setScalar(1); C.shadow(r.g, 1); return r; };
      const wear = (f, y, s, head = C.hero.a.rig.head) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.y = y; g.scale.setScalar(s); g.rotation.x = -.08; head.add(g); const r = { g, off() { if (g.parent) g.parent.remove(g); } }; m.clean(r.off); return r; };
      // vòng tiếng kêu lan ra: kêu nhỏ vòng nhỏ, kêu to vòng to
      const wave = (x, y, z, k = 3, c = GOLD, n = 3) => { for (let i = 0; i < n; i++) later((async () => { await m.nap(i * 170); const r = m.prop(p => p.ring(0, 0, 0, 1, .07, c, { seg: 22 }), x, y, z, { shadow: false }); r.g.scale.setScalar(.2); await m.tween(750, u => { r.g.scale.set(.2 + k * u, .2 + k * u, 1); r.g.position.z = z + 1.4 * u; }); r.remove(); })()); };
      const mouth = (r, y, k, c) => { const a = r.g.rotation.y, q = r.g.position; wave(q.x + sin(a) * 1.6, y, q.z + cos(a) * 1.6 + .4, k, c); };
      // giấy màu rơi quanh (x, z) của thành phố
      const paper = (x, z, n = 3, w = 7) => { for (let k = 0; k < n; k++) later((async () => { const r = m.prop(p => { for (let i = 0; i < 26; i++) p.box((Math.random() * 2 - 1) * w, Math.random() * 5, (Math.random() * 2 - 1) * w * .8, .3, .05, .2, HUES[(i + k) % 6], { flat: 1, rx: i, rz: i * 2 }); }, x, 6 + k * 1.5, z, { shadow: false }); await m.tween(3200 + k * 500, u => { r.g.position.y = 6 + k * 1.5 - (11 + k * 1.5) * u; r.g.rotation.y = sin(u * 9 + k) * .16; }); r.remove(); })()); };

      // khung cảnh chạy từng hình: ai cũng quay về hướng `look`, thuyền chở cả nhà theo bé
      let look = null, sail = null; const crew = [];
      const tick = (now, dt) => {
        if (look != null) { for (const r of crew) r.g.rotation.y += (look - r.g.rotation.y) * Math.min(1, dt * 8); cap.yaw = look; cap.g.rotation.y = look; P.yaw = C.pal.a.root.rotation.y = look; }
        else if (C.pal.spot && P.frozen && C.pal.v < .3) { C.pal.yaw += (0 - C.pal.yaw) * Math.min(1, dt * 6); C.pal.a.root.rotation.y = C.pal.yaw; }
        if (look == null && ((sail && !sail.go) || crew.length)) { cap.yaw = -.25; cap.g.rotation.y = -.25; }
        if (!sail) return; const b = sail.r.g, d = ((P.yaw - sail.yaw + PI * 3) % (2 * PI)) - PI; if (sail.go) sail.yaw += d * Math.min(1, dt * 4); if (sail.go) b.position.set(P.x, .14 + Math.abs(sin(now * 9)) * .06 * Math.min(1, P.v / 5), P.z); b.rotation.y = sail.yaw; b.rotation.z = sin(now * 2.2) * .035; sail.st.roll = (sail.st.roll || 0) + P.v * dt / .55;
        for (const [a, x, z, ry, an] of [[C.hero.a, ...sail.me], [C.pal.a, ...sail.bum]]) { const s = sin(sail.yaw), c = cos(sail.yaw); a.root.position.set(b.position.x + c * x + s * z, b.position.y + DECK, b.position.z - s * x + c * z); a.root.rotation.y = sail.yaw + ry; a.pose(an, now + x); }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));

      // ---- 1. đội mũ thuyền trưởng; Chíp gọi mẹ mà tiếng bé xíu
      D.lock(); const chip = D.cast('chip', 1.6, 6.4, { ry: 0 }); D.sib(-3.6, 5.6); D.cam(1, 6, 9.5, { y: 1.7, pitch: .3 }); later(m.npcTo('nport', K.x + 4.6, K.z + 5.6, 6)); await D.stand(-.8, 6.2, 0);
      { const h = m.prop(capHat, K.x + 4.6, 4, K.z + 5.6, { shadow: false }); P.yaw = 0; await m.tween(850, u => { h.g.position.set(K.x + 4.6 - 5.4 * u, 4 - 1.5 * u + sin(u * PI) * 1.6, K.z + 5.6 + .6 * u); h.g.rotation.y = u * PI * 2; }); h.remove(); } const hat = wear(capHat, .4, .98); G.sfx('star'); later(m.play('cheer', 1500)); await m.say(T.hat);
      D.cam(1.6, 6.4, 6.5, { y: 1.3, pitch: .25 }); D.face(chip, { x: chip.x, z: chip.z + 5 }); S.chip(); wave(chip.x, 1.6, chip.z + .7, .45); await D.talk(chip, () => { later((async () => { await m.nap(700); S.chip(); wave(chip.x, 1.6, chip.z + .7, .45); })()); }, T.tiny);

      // ---- 2. lái xe sang nông trại, Chíp ngồi trên mũi xe
      D.free(); await m.ride('buggy', { say: T.ride }); const car = P.car; ride(chip, car.g, 0, 1.38, 1.35); S.chip(); await m.go({ x: C.blocks.farm.x - 7, z: C.blocks.farm.z + 11 }, { icon: '🚜', r: 6 }); m.unride(); off(chip);
      D.lock(); { const q = D.at(-8.6, 14.4, F); car.x = q.x; car.z = q.z; car.yaw = PI / 2; car.g.position.set(q.x, .14, q.z); car.g.rotation.y = PI / 2; } spot(chip, -4, 11, .4, F); D.follow(chip); await D.stand(-3, 10, null, F); D.free();

      // ---- 3. tìm ba bạn ếch; ếch nhảy lên lưng bò
      await m.collect({ key: 'find-frogs', label: 'Find the frogs', at: 'farm', items: [0, 1, 2].map(() => ({ ok: true, build: p => A.frog(p) })).concat({ ok: false, build: p => p.at(0, 0, 0, 0, q => A.cow(q)) }), ask: T.frogs, found: async () => { S.ribbit(); m.jump(); await m.nap(350); }, explain: T.cow });
      D.lock(); D.cam(.4, 4.6, 12.5, { b: F, y: 1.9, pitch: .34 }); D.sib(-5.8, 4.4, F); const cow = D.cast('cow', 1.6, 4.4, { ry: 1.1 }, F); spot(chip, -1.6, 6.2, 1.2, F); const frogs = [0, 1, 2].map(i => D.cast('frog', -2.6 + i * 1.5, 2.3 - (i % 2) * .4, { s: .62 }, F)); const bush = D.put(walkBush, 9.5, 1.2, { ry: -PI / 2 }, F); await D.stand(-3.6, 5.8, 1.1, F); S.moo();
      await D.both(T.back1, async () => { for (let i = 0; i < 3; i++) { const r = frogs[i], k = .62 - i * .74, q = D.at(1.6 + sin(1.1) * k, 4.4 + cos(1.1) * k, F); S.ribbit(); D.face(r, q); await r.move(q.x, 2.05, q.z, 620, 2.2); ride(r, cow.g, 0, 2.1, k, i === 1 ? .5 : 0, .55); cow.g.scale.set(1.06, .92, 1.06); await m.nap(120); cow.g.scale.setScalar(1); } });
      later(bush.move(D.at(7, 0, F).x, 0, D.at(0, 2.2, F).z, 900, .3)); await m.nap(500);

      // ---- 4. cả đoàn về bến cảng; cuối hàng là bụi cây biết đi
      { const pad = [blank(), blank()]; D.follow(chip, pad[0], cow, pad[1], bush); } D.free(); await m.go('port', { say: T.back2, icon: '⚓' });

      // ---- 5. ai kêu quạc? Chíp ôm chầm lấy… cái phao vịt
      D.lock(); spot(cow, -9.6, 4.6, .9); spot(bush, 11.4, 1.6, -.5); spot(chip, -5.6, 10.2, PI * .8); cap.to = null; cap.x = K.x + 9.4; cap.z = K.z + 7.4; D.cam(0, 8, 17, { pitch: .5 }); await m.nap(300);
      await m.choose({ key: 'who-quack', label: 'Who says quack', shot: { dist: 15.5 }, options: [{ ok: true, ...V.paw(2, 150), build: V.behind(p => p.at(0, 0, 0, PI, floaty)) }, { ok: false, ...V.paw(2, 150), build: V.behind(p => A.pig(p)) }], ask: async a => { await m.say(T.quack); if (!a) S.quack(); }, explain: T.pig });
      D.lock(); const sx = P.x < K.x ? -1 : 1, fx = sx * 3.3, fl = D.put(floaty, fx, 2.6, { ry: PI }), pig = D.cast('pig', -sx * 5.6, 3, { ry: sx * .7 }); D.sib(fx + sx * 5, 4); D.cam(fx - sx * .9, 4, 11, { y: 1.9, pitch: .32 }); spot(chip, fx - sx * 5, 5.4, sx * 1.4); await D.stand(fx + sx * 2.7, 5.8, -sx * PI * .75);
      await D.both(T.hug0, async () => { await D.walk(chip, fx - sx * 1.7, 3.6, 900); S.chip(); await D.hop(chip, fx - sx * .9, 4, 1.2, 420); D.love(chip, 2.4); fl.g.scale.set(1.14, .9, 1.14); await m.nap(500); });
      G.sfx('pop'); fl.g.scale.setScalar(1); await m.tween(450, u => { fl.g.rotation.y = PI * (1 - u); }); chip.st.look = sx * .5; await m.nap(550); await D.hop(chip, fx - sx * 2.6, 5, 1.1, 380); chip.g.rotation.y = sx * 1.2;
      // xì hơi, bay vòng vòng khắp bến rồi đậu lên đầu Thuyền Trưởng
      const q0 = { ...fl.g.position }, qx = cap.x, qz = cap.z; { D.cam(1.5, 4, 17, { y: 3, pitch: .34 }); hiss(); await D.both(T.pfff, async () => { const x0 = fl.x, z0 = fl.z; await m.tween(3000, u => { const e = Math.min(1, u * 1.02), w = sin(u * PI), a = u * PI * 6; fl.g.position.set(x0 + (qx - x0) * e + sin(a) * 5 * w, .14 + 3 * e + Math.abs(sin(a * .7)) * 3.4 * w, z0 + (qz - z0) * e + (cos(a) - 1) * 1.6 * w); fl.g.rotation.set(a * .9, a * 1.7, a * .5); fl.g.scale.setScalar(1 - .5 * u); }); }); }
      void q0; fl.g.rotation.set(0, 0, 0); { const h = cap.v.J.head; ride(fl, h, 0, 1.2, 0, 0, .5); fl.g.scale.set(.56, .3, .56); } S.farQuack(); cap.anim = 'cheer'; D.cam(9.4, 7.2, 7.5, { y: 2.6, pitch: .22 }); await m.nap(1500); cap.anim = 'idle';

      // ---- 6. bốn quả chuông làm dàn gọi mẹ
      D.follow(chip); spot(cow, -12.4, 2.6, .9); spot(pig, -12.2, 6.6, 1.1); spot(bush, 12, .8, -.6); cap.x = K.x + 13; cap.z = K.z + 5; D.free();
      await m.count({ key: 'bells-4', label: 'Get four bells', n: 4, item: { icon: BELL, build: p => p.at(0, 0, 0, 0, q => bell(q), 1.35) }, ask: T.bells, explain: g => EN(NUM[g]), after: () => m.say(EN(NUM[4])) });
      const rs = {}, rk = D.put(p => rack(p, rs), 0, -.9, { shadow: false }); G.sfx('star'); D.drops(K.x, K.z - .9, GOLD, 8, 3); spot(cow, -8.4, 2.8, .9); spot(pig, 7.6, 3.4, -.9); spot(bush, 11.6, 1.4, -.4);
      await m.go({ x: K.x, z: K.z + 1.6 }, { say: T.go, r: 1.8, icon: '🔔' });
      D.lock(); D.sib(-2.8, 1.8); D.cam(0, .6, 12, { y: 2.2, pitch: .3 }); P.yaw = PI; rs.ring = 1; P.anim = 'cheer'; [784, 988, 1175, 1568, 1175, 1568].forEach((f, i) => setTimeout(() => note(f, .5, 'sine', .12), i * 170)); wave(K.x, 2.6, K.z, 4); await m.nap(1500); P.anim = 'idle'; spot(cow, -4.7, 6, .3); spot(pig, 3.6, 6.2, -.2); spot(chip, 1.7, 6.9, 0); spot(bush, 8.6, 2.4, -.4); cap.x = K.x + 5.6; cap.z = K.z + 6.4; D.sib(-2.2, 6.2); D.cam(0, 5.6, 14.5, { y: 1.9, pitch: .4 }); await D.stand(-.1, 6.9, 0); rs.ring = 0;

      // ---- 7. moo, ribbit, oink, tu tu… rồi im ru
      const X = K.x, Z = K.z; crew.push(cow, pig, chip); D.cam(0, 5.6, 14.5, { y: 1.9, pitch: .4 }); await m.say(T.all);
      D.cam(-4.6, 6.2, 8.5, { y: 2.1, pitch: .28 }); await D.talk(cow, () => { S.moo(); mouth(cow, 2.2, 3.4, '#ffffff'); }, T.moo); await D.talk(frogs[0], () => { S.ribbit(); frogs.forEach(r => { r.st.talk = 1; }); wave(X - 5, 3.4, Z + 7, 2.2, '#7ed957'); }, T.rib); frogs.forEach(r => { r.st.talk = 0; });
      D.cam(3.2, 6.2, 8, { y: 1.8, pitch: .28 }); await D.talk(pig, () => { S.oink(); mouth(pig, 1.8, 2.8, '#ff9fc4'); }, T.oink); D.cam(-1, -4, 21, { y: 4.4, pitch: .3 }); toot(); wave(X - 1, 6, Z - 5, 6, CREAM); await m.say(T.tu);
      D.cam(0, 4.8, 17, { y: 1.9, pitch: .5 }); chip.st.sad = 1; await m.say(T.hush); chip.st.sad = 0;

      // bụi cây rũ lá: mẹ đây mà! Mọi người ngó bên nào thì mẹ lại ở bên kia
      let mum = null; const mst = { wag: 1 }; spot(bush, 9, 3, -.2); D.cam(.6, 4.6, 17, { y: 2, pitch: .5 }); D.wobble(bush); await m.nap(700); D.settle(bush); { const { x, z } = bush.g.position; bush.remove(); G.sfx('pop'); D.drops(x, z, '#57b84a', 12, 2.6); mum = m.prop(p => A.mum(p, mst), x, 0, z, { ry: -.3 }); mum.st = mst; mum.y0 = mum.g.position.y; } D.wobble(mum); await m.say(T.shh); D.settle(mum);
      const sneak = async (to, x, line) => { look = to; await D.both(line, async () => { await m.nap(350); await D.walk(mum, x, 2.6, 1900); mum.g.rotation.y = -Math.sign(x) * .3; }); S.farQuack(); await m.nap(500); };
      S.quack(); await sneak(PI * .5, -8.4, T.left); await sneak(-PI * .5, 9, T.right); look = 0; await m.nap(500); look = null; crew.length = 0;

      // ---- 8. bé là người chỉ ra mẹ
      mum.remove(); rk.g.visible = false; spot(cow, -11.6, 4.4, .9); spot(pig, 11, 4, -.9); spot(chip, -5.8, 10.2, 2.4); cap.x = K.x + 11.4; cap.z = K.z + 8; D.free();
      await m.choose({ key: 'mummy-duck', label: 'Find Mummy Duck', shot: { dist: 15.5 }, options: [{ ok: true, ...V.paw(2, 150), build: V.behind(p => A.mum(p)) }, { ok: false, ...V.paw(2, 150), build: V.behind(p => A.crab(p), -2, 1.15) }], ask: T.find, explain: T.crab, after: T.mum });
      D.lock(); rk.g.visible = true; const s2 = P.x < K.x ? -1 : 1, mx = s2 * 3.1, crab = D.cast('crab', -s2 * 5.4, 2.6, { ry: s2 * .6 }); mum = D.cast('mum', mx, 3, {}); D.sib(mx + s2 * 4.7, 3.8); D.cam(mx - s2 * .9, 4.4, 9.5, { y: 1.9, pitch: .28 }); spot(chip, mx - s2 * 6.5, 6, s2 * 1.3); await D.stand(mx + s2 * 2.8, 6, -s2 * PI * .75);
      S.quack(); await D.both(T.hug, async () => { S.chip(); mum.g.rotation.y = -s2 * .9; await D.walk(chip, mx - s2 * 3.2, 5, 750); later(D.hop(mum, mx - s2 * .5, 3.7, .8, 500)); await D.hop(chip, mx - s2 * 1.75, 4.5, 1.8, 600); chip.g.rotation.y = s2 * 1; mum.g.rotation.y = -s2 * .75; D.love(mum, 3.6); D.love(chip, 2.4); chip.st.talk = mum.st.talk = 1; await m.nap(500); S.quack(); D.party(chip, mum); for (let i = 0; i < 3; i++) { await m.nap(420); D.love(i % 2 ? mum : chip, 2.8 + i * .4); } });
      chip.st.talk = mum.st.talk = 0; D.settle(chip); D.settle(mum); D.cam(mx + s2 * .1, 4.7, 7.8, { y: 1.7, pitch: .2 }); chip.g.rotation.y = s2 * .25; mum.g.rotation.y = -s2 * .25; P.yaw = -s2 * .7; await m.say(T.scarf); await D.talk(mum, S.quack, T.told);

      // ---- 9. thuyền có bánh xe: bé cầm lái, cả nhà diễu hành
      spot(cow, -8.6, 6.4, 1); spot(pig, 8.4, 6.6, -1); D.sib(-6, 9); rk.remove(); const bst = {}, BX = 0, BZ = 5.6; later(D.walk(mum, -4.8, 3, 900)); later(D.walk(chip, -5.2, 5.4, 900)); later(D.walk(crab, 6, 3, 900)); later(m.npcTo('nport', K.x + 11.6, K.z + 6, 6)); D.cam(0, 5.4, 19, { y: 3.4, pitch: .36 }); await D.stand(-2, 11, PI);
      const bt = D.put(p => boat(p, bst), BX, BZ, { ry: PI / 2, sr: 3 }), rope = m.prop(p => { p.cyl(0, 0, 0, .07, 16, INK, { seg: 5 }); for (const s of [-1, 1]) p.cyl(0, 0, 0, .05, 3, INK, { seg: 4, rz: s * .7 }); }, X, 0, Z + BZ, { shadow: false }); toot();
      await D.both(T.boat, async () => { await m.tween(2400, u => { const y = 11 * (1 - u); bt.g.position.y = .14 + y; bt.g.rotation.z = sin(u * 12) * .06 * (1 - u); rope.g.position.y = y + 4.4; }); G.sfx('pop'); D.drops(X, Z + BZ, CREAM, 10, 4.6); await m.tween(300, u => { bt.g.position.y = .14 + sin(u * PI) * .5; }); later(rope.move(X, 14, Z + BZ, 900).then(() => rope.remove())); });
      bt.y0 = .14; D.free(); await m.go({ x: X, z: Z + BZ }, { r: 2.8, icon: '⚓' });
      D.lock(); m.jump(); G.sfx('star'); if (D.bot()) C.tp(X, Z + BZ); else { P.x = X; P.z = Z + BZ; } P.yaw = PI / 2; sail = { r: bt, st: bst, yaw: PI / 2, go: true, me: [0, .75, 0, 'wave'], bum: [.85, -.35, 0, 'wave'] };
      D.cam(0, 5.6, 15, { y: 2.4, pitch: .36 }); await D.hop(chip, -1, 5.6, 2.4, 500); ride(chip, bt.g, 0, DECK + .45, 2.75, 0, .9); S.chip(); await D.hop(mum, 0, 4.6, 2.6, 600); ride(mum, bt.g, -.15, DECK, -1.75, 0, .92); S.quack();
      const owl = D.cast('owl', 9, -3); ride(owl, bt.g, 0, 5.95, -2.95, 0, .52); S.hoo();                          // bạn cú đậu trên cột buồm
      { const g = [blank(), blank(), blank(), blank()]; spot(cow, -7, 6, PI / 2); D.follow(g[0], g[1], cow, g[2], pig, g[3], crab); } cap.anim = 'cheer'; D.free(); let first = T.drive;
      for (const [x, z] of [[7, 7.6], [2.5, 12.4], [-6.8, 11], [-5.5, 5]]) { await m.rings([D.at(x, z)], { say: first || undefined, r: 2.8 }); first = null; toot(); paper(P.x, P.z, 1, 6); }

      // ---- 10. ảnh chung cả nhà, vỏ trứng đổi mũ
      D.lock(); sail.go = false; cap.to = null; for (const r of [cow, pig, crab]) D.settle(r); C.tp(X, Z + 5); sail.yaw = PI / 2; bt.g.position.set(X, .14, Z + 5); bt.x = X; bt.z = Z + 5; const front = -PI / 2;
      sail.me = [-.35, .55, front, 'cheer']; sail.bum = [-.35, -.55, front, 'cheer']; chip.g.position.set(-.45, DECK, 1.75); chip.g.rotation.y = front; chip.g.scale.setScalar(1); mum.g.position.set(.1, DECK, -2); mum.g.rotation.y = front + .15; owl.g.rotation.y = front;
      spot(cow, -5.2, 8, .5); spot(pig, 4.4, 8, -.35); spot(crab, 1.6, 9, -.1); cap.x = K.x + 6.6; cap.z = K.z + 7; D.cam(.5, 6.4, 15.5, { y: 3.1, pitch: .22 }); D.party(cow, pig, crab); cap.anim = 'cheer';
      await m.say(T.photo); [cow, pig, crab].forEach(D.settle); await m.nap(300);
      { const e = G.el('div', ''), f = G.el('div', ''); e.style.cssText = 'position:absolute;inset:0;background:#fff;z-index:43;pointer-events:none;opacity:0'; f.style.cssText = 'position:absolute;left:11%;right:11%;top:11%;bottom:6%;box-sizing:border-box;border:22px solid #fffdf6;border-bottom-width:64px;border-radius:12px;box-shadow:0 0 0 2000px rgba(43,33,64,.5),0 16px 30px rgba(43,33,64,.6);transform:rotate(-1.5deg);z-index:30;pointer-events:none'; f.innerHTML = `<svg viewBox="0 0 220 40" style="position:absolute;left:50%;bottom:-54px;width:240px;margin-left:-120px">${[20, 65, 110, 155, 200].map((x, i) => `<path d="M${x} 34C${x - 22} 18 ${x - 12} 4 ${x} 13 ${x + 12} 4 ${x + 22} 18 ${x} 34Z" fill="${HUES[i]}"/>`).join('')}</svg>`; for (const x of [f, e]) { C.el.appendChild(x); m.clean(() => x.remove()); }
        e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600 }); note(2200, .05, 'square', .1, 900); paper(X, Z + 5, 1, 8); await m.nap(2600); e.remove(); f.remove(); }
      // Chíp tặng vỏ trứng, bé tặng lại chiếc mũ
      sail.me[3] = 'idle'; sail.bum[3] = 'idle'; D.cam(1.1, 5, 6.8, { y: 3, pitch: .2 }); await m.nap(500);
      const pos = o => { const v = new window.THREE.Vector3(); o.getWorldPosition(v); return v; }, a0 = pos(C.hero.a.rig.head), b0 = pos(chip.g), c2 = {}, at2 = chip.g.position.clone(), swap = (r, a, b, h) => m.tween(1100, u => { r.g.position.set(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u + sin(u * PI) * h, a.z + (b.z - a.z) * u + sin(u * PI) * .7); r.g.rotation.y = u * PI * 2; });
      hat.off(); chip.g.parent.remove(chip.g); let kid = ride(D.put(p => bareChip(p, c2), 0, 0), bt.g, at2.x, at2.y, at2.z, front); const top = { x: b0.x, y: b0.y + 1.7, z: b0.z }, mine = { x: a0.x, y: a0.y + .45, z: a0.z }, h1 = m.prop(capHat, mine.x, mine.y, mine.z, { shadow: false }), e1 = m.prop(shell, top.x, top.y, top.z, { shadow: false }); S.chip();
      await D.both(T.gift, async () => { await m.nap(500); await Promise.all([swap(h1, mine, top, 1.5), swap(e1, top, mine, .5)]); h1.remove(); e1.remove(); kid.remove(); kid.g.parent && kid.g.parent.remove(kid.g); kid = ride(D.put(p => bareChip(p, c2, 1), 0, 0), bt.g, at2.x, at2.y, at2.z, front); wear(shell, .3, 1.02); G.sfx('star'); c2.talk = 1; sail.me[3] = 'cheer'; await m.nap(600); c2.talk = 0; });
      D.cam(0, 5.6, 16.5, { y: 3.3, pitch: .3 }); mum.st.talk = 1; D.party(cow, pig, crab); sail.me[3] = sail.bum[3] = 'wave'; toot(); G.sfx('win'); paper(X, Z + 6, 3, 9); G.burst(innerWidth / 2, innerHeight * .35); await m.say(T.last); mum.st.talk = 0; await m.nap(900);
    },
    lines: () => [...Object.values(T), ...NUM.slice(1).map(EN)] });
})();


// Nhiệm vụ của Bum: kiến trúc sư trưởng xây nhà cho một vị khách bí mật. Khách là Hươu Cao Cổ: nhà mới xong thì đầu đội luôn cái mái, rồi ngôi nhà... biết đi!
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)], tot = v => v.reduce((x, y) => x + y, 0);

  // ---------- kho số. Mọi câu đọc đều ghép từ các bảng này
  const POOL = {
    1: { base: [[2, 1], [3, 1], [2, 2], [3, 2], [4, 1]], plan: [[3, 2], [4, 2], [4, 3], [5, 2], [5, 3]], stair: [[1, 2, 3], [2, 3, 5], [1, 3, 4], [2, 4, 5], [1, 4, 6]], roof: [[3, 1], [2, 2], [3, 2], [4, 2], [3, 3], [5, 2]], neck: [4, 5, 6] },
    2: { base: [[4, 2], [5, 2], [4, 3], [5, 3], [6, 2], [5, 4]], plan: [[[3, 2], [2, 2], [2, 1]], [[4, 2], [3, 1], [1, 1]], [[3, 3], [3, 2], [1, 2]], [[2, 4], [2, 3], [2, 2]], [[4, 1], [1, 3], [1, 1]]],
      stair: [[[2, 1], [3, 2], [4, 3]], [[1, 3], [4, 2], [5, 3]], [[3, 1], [2, 5], [6, 3]], [[2, 3], [5, 2], [4, 4]], [[1, 2], [3, 3], [2, 6]]],
      key: [{ 5: [[2, 3], [4, 1], [3, 2]], 7: [[3, 4], [5, 2], [6, 1]] }, { 6: [[3, 3], [4, 2], [1, 5]], 8: [[5, 3], [4, 4], [2, 6]] }, { 7: [[4, 3], [2, 5], [1, 6]], 9: [[5, 4], [6, 3], [2, 7]] }, { 6: [[2, 4], [5, 1], [3, 3]], 10: [[5, 5], [6, 4], [3, 7]] }],
      roof: [[[4, 2], [3, 2], [5, 2]], [[3, 4], [4, 2], [5, 3]], [[5, 3], [3, 4], [6, 3]], [[4, 5], [5, 3], [6, 4]], [[6, 4], [5, 4], [8, 3]]], neck: [7, 8, 9, 10] },
    3: { base: [[4, 3, 2], [5, 3, 4], [5, 4, 3], [4, 4, 3], [6, 4, 5], [5, 5, 4]], plan: [[5, 3, 2], [4, 3, 2], [4, 4, 3], [5, 4, 3], [6, 4, 2], [6, 3, 2]],
      stair: [[[4, 1], [3, 4], [2, 6], [5, 5]], [[3, 3], [5, 2], [4, 5], [8, 2]], [[2, 4], [6, 2], [3, 6], [7, 4]], [[1, 6], [5, 3], [4, 6], [9, 2]]],
      key: [{ 7: [[3, 4], [2, 2, 3], [1, 4, 2]], 9: [[4, 5], [3, 3, 3], [2, 5, 2]], 10: [[6, 4], [2, 3, 5], [4, 4, 2]] }, { 8: [[5, 3], [2, 2, 4], [3, 4, 1]], 10: [[7, 3], [5, 3, 2], [1, 5, 4]], 12: [[6, 6], [4, 4, 4], [5, 5, 2]] }, { 6: [[4, 2], [2, 2, 2], [1, 2, 3]], 9: [[6, 3], [4, 3, 2], [1, 4, 4]], 11: [[6, 5], [5, 3, 3], [2, 4, 5]] }],
      roof: [[[2, 3, 4], [3, 3, 2], [4, 4, 2]], [[5, 3, 2], [4, 3, 2], [4, 4, 3]], [[4, 4, 3], [5, 3, 2], [6, 4, 2]], [[5, 4, 3], [6, 3, 2], [5, 5, 3]], [[3, 3, 2], [2, 2, 3], [4, 3, 2]]], neck: [[5, 2], [6, 2], [5, 3], [6, 3], [7, 2], [7, 3]] },
  };
  const HAVE = { 1: 2, 2: 3, 3: 3 }, FL = ['một', 'hai', 'ba'];
  const S = {
    sum: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}.`, on: (a, b) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[b]}.`, why: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`, upto: (a, t) => `Từ ${N[a]}, con đếm tiếp tới ${N[t]}.`,
    b12: (a, b) => `Hàng trước cần ${N[a]} khối, hàng sau cần ${N[b]} khối.`, b3: c => `Trong kho đã có ${N[c]} khối rồi.`, got: n => `Con lấy ${N[n]} khối.`, more: n => `Con cần lấy thêm ${N[n]} khối.`,
    fl: (j, n) => `Tầng ${FL[j]} có ${N[n]} khối.`, fl2: (j, a, b) => `Tầng ${FL[j]} có ${N[a]} cộng ${N[b]} khối.`, all: t => `Cả nhà có ${N[t]} khối.`, mine: (j, n) => (n ? `Tầng ${FL[j]} của con có ${N[n]} khối.` : `Tầng ${FL[j]} của con chưa có khối nào.`), want: (j, n) => `Tầng ${FL[j]} cần ${N[n]} khối.`,
    st: n => `Bậc này cao ${N[n]} khối.`, low: n => `Bây giờ bậc ${N[n]} khối là thấp nhất.`,
    key: v => `Chìa này ghi ${v.map(x => N[x]).join(' cộng ')}.`, room: n => `Con mang chìa tới phòng số ${N[n]}.`,
    r1: (a, b) => `Mái nhà cần ${N[a]} viên đỏ và ${N[b]} viên vàng.`, r2: n => `Mái nhà cần đúng ${N[n]} viên ngói.`, r3: n => `Mái này có ${N[n]} viên ngói.`, r4: v => `Mái này ghi ${v.map(x => N[x]).join(' cộng ')}.`,
    h12: (h, n) => `Nhà có ${N[h]} tầng, còn cổ Hươu dài bằng ${N[n]} tầng.`, h3: n => `Khi múa, Hươu nhón chân, cao thêm ${N[n]} tầng.`, h4: n => `Nhà của con cao ${N[n]} tầng.`, h5: n => `Vậy mình xây thêm ${N[n]} tầng.`,
  };
  const L = {
    peek: 'Ơ, cái gì vừa ló lên sau toà nhà vậy?', gone: 'Trốn mất rồi! Mình làm chân nhà trước nhé.',
    bAsk: 'Con lấy đủ khối cho cả hai hàng nhé.', bAsk3: 'Con lấy thêm cho đủ cả hai hàng nhé.', many: 'Như vậy là nhiều hơn số cần.', few: 'Như vậy vẫn còn thiếu con ạ.',
    pAsk: 'Con xây đúng số khối của mỗi tầng nhé.', pHow: 'Đứng trong ô thì khối rơi. Đủ như bản vẽ thì bước ra.', p3: 'Ôi, gà giẫm mực che mất số của tầng ba rồi!', p3c: 'Con tìm số khối của tầng ba, rồi xây cho đúng nhé.', p3d: 'Con cộng tầng một với tầng hai trước.', pOk: 'Đúng như bản vẽ! Kiến trúc sư giỏi quá!',
    sAsk: 'Con xếp cầu thang, từ bậc thấp đến bậc cao nhé.', sAsk2: 'Mỗi thùng là một bậc thang. Con cộng số khối nhé.', sLow: 'Vẫn còn bậc thấp hơn con ạ.', sOk: 'Cầu thang đẹp quá! Leo lên không bị hụt chân.',
    kStory: 'Các bạn thú muốn thuê phòng trong nhà của con!', kAsk: 'Con cộng số trên chìa, rồi mở đúng phòng nhé.', kOk: 'Phòng nào cũng có bạn ở rồi. Vui quá!',
    ride: 'Mình lái xe tải đi lấy mái nhà nhé.', ring: 'Con lái qua các vòng vàng nhé.', art: 'Con tới Xưởng Vẽ nhé.', monkey: 'Khẹc khẹc! Mình sơn ba cái mái đây rồi!', rAsk: 'Con lái tới cái mái có đúng số viên nhé.', rOk: 'Đúng mái rồi! Khẹc khẹc, chở cẩn thận nhé!', back: 'Con chở mái nhà về công trường nhé.',
    roof: 'Hạ mái xuống nào! Mời Khách Bí Mật vào nhà!', bonk: 'Cốc! Ui da, đầu mình đụng mái rồi!', who: 'Khách là bạn Hươu Cao Cổ! Cổ bạn dài hơn cả nhà!', hAsk: 'Con xây thêm tầng cho vừa cổ Hươu nhé.', hAsk3: 'Con xây thêm cho vừa lúc Hươu múa nhé.', hFew: 'Nhà vẫn còn thấp quá.', hMany: 'Nhà cao quá, che mất mặt Hươu rồi.', hNeck: 'Con cộng cổ Hươu với lúc nhón chân trước.',
    fit: 'Vừa khít! Cái mái thành mũ của mình luôn!', walk: 'Ơ kìa, ngôi nhà biết đi!', hat: 'Tặng con chiếc mũ vàng của kiến trúc sư trưởng!',
  };

  // ---------- hình vẽ
  const CORAL = '#ff7a6b', SUN = '#ffcb45', SKY = '#6db8f5', LEAF = '#7bcf6a', GRAPE = '#a98bf0', PEACH = '#ff9f55', TEAL = '#45b5c4', CREAM = '#fff3dc', INK = '#2b3560', FUR = '#ffc95c', SPOT = '#c9793a';
  const COL = [CORAL, SUN, SKY, LEAF, GRAPE, PEACH, TEAL, CORAL, SUN, SKY, LEAF], SQ = ['🟥', '🟨', '🟦'], BW = 1.25, FH = 1.05, Y0 = .42;
  const cube = (p, c, win = true) => { p.soft(0, 0, 0, 1.2, 1.02, 1.2, c, { b: .1 }); p.cyl(0, 1, 0, .36, .13, c, { seg: 10 }); if (win) { p.box(0, .24, .59, .66, .6, .06, CREAM, { flat: 1 }); p.box(0, .31, .62, .5, .46, .05, '#8fd9ff', { top: '#d6f4ff', flat: 1 }); p.box(0, .31, .65, .06, .46, .03, CREAM, { flat: 1 }); } };
  const brick = (p, s = 1) => { p.soft(0, .05, 0, 1.15 * s, .85 * s, 1 * s, PEACH, { b: .1 }); for (const x of [-1, 1]) p.cyl(x * .28 * s, .88 * s, 0, .2 * s, .16 * s, '#ffb877', { seg: 9 }); };
  const crate = p => { p.box(0, 0, -.2, 2, .9, 1.3, '#d99a55'); for (const y of [.1, .52]) p.box(0, y, .46, 2, .26, .06, '#f3c587', { flat: 1 }); [[-.6, CORAL], [0, SUN], [.6, SKY]].forEach(([x, c]) => p.soft(x, .7, -.2, .55, .55, .7, c, { b: .08 })); };
  const roof = (p, s = 1) => { p.roof(0, 0, 0, 3.5 * s, 1.7 * s, 1.9 * s, CORAL, { top: '#ff9a83' }); p.box(0, -.02, 0, 3.6 * s, .16 * s, 2 * s, CREAM); p.cyl(0, .5 * s, .92 * s, .36 * s, .1 * s, CREAM, { rx: PI / 2, seg: 14 }); p.cyl(0, .5 * s, .97 * s, .24 * s, .1 * s, '#8fd9ff', { rx: PI / 2, seg: 12 }); p.box(.85 * s, .75 * s, 0, .45 * s, 1.1 * s, .5 * s, '#e8604c'); p.box(.85 * s, 1.8 * s, 0, .6 * s, .14 * s, .64 * s, CREAM); };
  const door = c => p => p.at(0, 0, -1.5, 0, q => { q.box(0, 0, 0, 2.7, 3.3, .3, CREAM); q.box(0, 0, .12, 2.1, 2.9, .2, c); for (const y of [.35, 1.6]) q.box(0, y, .22, 1.4, .95, .06, CREAM, { flat: 1 }); q.ball(.78, 1.4, .3, .15, SUN, { seg: 7 }); q.roof(0, 3.3, 0, 3.2, .9, .8, c); });
  const key = p => { p.ring(0, 1, 0, .4, .14, SUN, { seg: 14 }); p.box(0, -.35, 0, .2, 1, .16, SUN); for (const y of [-.3, .02]) p.box(.2, y, 0, .3, .16, .16, SUN); };
  // Hươu Cao Cổ: cổ dài tới độ cao top; đầu quay về nam
  const giraffe = top => p => {
    for (const x of [-1, 1]) for (const z of [-1, 1]) { p.cyl(x * .7, -5, z * .5, .22, 6.6, FUR, { seg: 8, flat: 1 }); }
    p.ball(0, 1.9, 0, 1, FUR, { seg: 12, sy: .72 }); p.cyl(0, 2, 0, .5, top - 1.6, FUR, { r2: .36, seg: 12 });
    for (let y = 2.5, i = 0; y < top - .1; y += .52, i++) { const a = i * 2.1, r = .47 - .13 * (y - 2) / Math.max(1, top - 2); p.ball(Math.sin(a) * r * .86, y, Math.abs(Math.cos(a)) * r * .86, .17, SPOT, { seg: 7 }); }
    p.at(0, top + .75, .12, 0, q => {
      q.ball(0, 0, 0, .74, FUR, { seg: 16, sy: .95 }); q.ball(0, -.26, .56, .44, '#ffe9bd', { seg: 12, sy: .72 });
      for (const s of [-1, 1]) { q.ball(s * .15, -.18, .95, .05, SPOT, { seg: 6 }); q.ball(s * .33, .16, .6, .14, '#2b2140', { seg: 9 }); q.ball(s * .36, .22, .72, .05, '#fff', { seg: 6 }); q.ball(s * .55, -.12, .5, .13, '#ff9fb2', { seg: 7, sz: .5 }); q.ball(s * .86, .22, -.05, .3, FUR, { seg: 9, sy: .5, sz: .4, rz: s * .35 }); q.cyl(s * .26, .6, -.05, .09, .42, FUR, { seg: 7 }); q.ball(s * .26, 1.06, -.05, .15, SPOT, { seg: 8 }); }
      q.box(0, -.44, .93, .26, .05, .05, '#a8434f');
    });
    for (const s of [-1, 1]) p.cone(s * .22, top - .12, .5, .2, .4, '#ff5f8f', { seg: 8, rz: s * PI / 2 }); p.ball(0, top - .12, .54, .12, '#ffd23f', { seg: 7 });
  };
  const hatGold = p => { p.ball(0, .15, 0, .72, '#ffc62e', { seg: 14, sy: .72, top: '#fff0a0' }); p.cyl(0, .1, 0, .9, .1, '#ffb000', { seg: 18 }); p.ball(0, .45, .58, .16, '#ffffff', { seg: 8 }); };
  // chú gà nghịch mực, vừa nhảy vừa để lại dấu chân
  const hen = p => { for (let i = 0; i < 5; i++) for (const e of [-1, 0, 1]) p.box(1 + i * .8, .02, (i % 2 ? .3 : -.3) + e * .1, .3, .03, .07, INK, { ry: e * .6, flat: 1 }); p.part(0, 0, 0, q => { q.ball(0, .75, 0, .6, '#ffffff', { seg: 11, sy: .9 }); q.ball(-.6, 1, 0, .3, '#ffffff', { seg: 8 }); q.ball(.35, 1.45, .1, .36, '#ffffff', { seg: 10 }); for (const x of [.2, .38, .56]) q.ball(x, 1.82, .1, .12, '#ff4d4d', { seg: 7 }); q.cone(.42, 1.42, .42, .12, .3, '#ffb000', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { q.ball(.35 + s * .16, 1.54, .41, .06, INK, { seg: 6 }); q.cyl(s * .2, 0, 0, .06, .35, '#ffb000', { seg: 5 }); q.box(s * .2, 0, .1, .26, .07, .36, INK); } }, (g, t) => { g.position.y = Math.abs(Math.sin(t * 5)) * .35; g.rotation.y = Math.sin(t * 1.3) * .4; }); };
  const PET = [{ kind: 'rabbit', top: '#ff9fc4' }, { kind: 'frog', top: '#ffd23f' }, { kind: 'panda', top: '#6cb8ff' }, { kind: 'duck', top: '#ff7a6b' }];
  // bản vẽ: giấy xanh, tầng cao ở trên
  const paper = (rows, head = '') => `<div style="background:#2f66c4;border-radius:16px;padding:8px 16px;color:#fff;font-size:42px;line-height:1.15;text-align:center;border:3px dashed #a9ccff">${head}${rows.join('')}</div>`;
  const row = (j, t) => `<div style="white-space:nowrap">${SQ[j]} ${t}</div>`, sq = (j, n) => `<span style="font-size:32px;letter-spacing:1px">${SQ[j].repeat(n)}</span>`;

  async function steps(m, lv) {
    const B = C.blocks.build, A = C.blocks.art, D = POOL[lv], P = C.player, hx = B.x, hz = B.z + .6; let tag = null;
    const board = html => { if (tag) tag.remove(); tag = html ? m.label(`<div class="CT-c item" style="padding:5px">${html}</div>`, () => ({ x: hx - 9, y: 4.6, z: hz }), { far: 300, ref: 28, max: 1 }) : null; };
    const scene = async (s, f) => { m.freeze(true); m.shot({ x: hx, z: hz + 1, yaw: 0, y: 2.6, dist: 16, pitch: .3, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const guest = (look, x, z, s = .7) => { const r = m.prop(() => { }, x, 0, z), v = C.villager({ ...look, s }), k = t => v.pose(r.anim || 'idle', t); r.g.add(v.g); r.anim = 'idle'; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); return r; };
    const tell = l => m.say(l, 'khach');

    // ---- ngôi nhà: rows[j] là các khối của tầng j, xếp giữa, có số đếm nổi bên cạnh
    const rows = [], nums = [], drop = (o, y) => { o.g.position.y += 5; const f = o.g.position.y, t = y + .14; return m.tween(420, u => { o.g.position.y = f + (t - f) * u; }).catch(() => { }); };
    const line = j => { const l = rows[j]; l.forEach((o, i) => { o.x = hx + (i - (l.length - 1) / 2) * BW; o.g.position.x = o.x; }); const e = nums[j]; if (e) { e.hide = !l.length; e.el.firstChild.textContent = l.length; } };
    const lay = (j, quick) => { rows[j] = rows[j] || []; const y = Y0 + j * FH, o = m.prop(p => cube(p, COL[j]), hx, y, hz, { shadow: false }); rows[j].push(o); line(j); if (!quick) drop(o, y); return o; };
    const pull = j => { const l = rows[j]; if (l && l.length) l.pop().remove(); if (l) line(j); };
    const fill = list => list.forEach((n, j) => { rows[j] = rows[j] || []; while (rows[j].length > n) pull(j); while (rows[j].length < n) lay(j, true); });
    // đứng trong ô thì cứ gần một giây lại chạy một lần, bước ra là dừng
    const hold = f => async s => { f(); await m.nap(900); s.armed = false; };

    // ---- mở đầu: lá thư và hai cái sừng thập thò sau toà nhà
    const spy = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * .5, 0, 0, .2, 1.3, FUR, { seg: 8 }); p.ball(s * .5, 1.45, 0, .34, SPOT, { seg: 9 }); p.ball(s * .95, .1, 0, .42, FUR, { seg: 9, sy: .5, sz: .4, rz: s * .4 }); } p.ball(0, -.7, 0, 1, FUR, { seg: 12 }); }, B.x - 1.9, 4, B.z - 13, { shadow: false });
    await scene({ x: hx, z: hz - 1, y: 4.6, dist: 23, pitch: .2 }, async () => { board(`<span style="font-size:92px">✉️</span>`); await m.nap(1300); board(null); await spy.move(spy.x, 10, spy.z, 700); await m.say(L.peek); await spy.move(spy.x, 4, spy.z, 260); await m.say(L.gone); }); spy.remove();

    // ---- 1. Chân nhà: lấy đủ khối cho hai hàng
    const [a, b, c = 0] = pick(D.base), t1 = a + b, n1 = t1 - c, stock = []; for (let i = 0; i < c; i++) stock.push(m.prop(p => brick(p), hx + 6 + (i % 3) * 1.25, Math.floor(i / 3) * .9, hz - .4, { shadow: !Math.floor(i / 3) }));
    board(lv === 1 ? `<span style="font-size:36px">${'🟧'.repeat(b)}<br>${'🟧'.repeat(a)}</span>` : paper([`<div>${a} + ${b} 🟧</div>`, lv === 3 ? `<div>📦 ${c}</div>` : '']));
    await m.count({ key: `chan-${a}-${b}${c ? '-co' + c : ''}`, label: c ? `Cần ${a} + ${b}, đã có ${c}, lấy thêm mấy` : `Lấy ${a} + ${b} khối`, n: n1, item: { icon: '🟧', build: p => brick(p) },
      ask: () => m.say([S.b12(a, b), ...(c ? [S.b3(c), L.bAsk3] : [L.bAsk])]), explain: g => [S.got(g), g > n1 ? L.many : L.few, ...(c ? [S.sum(a, b), S.upto(c, t1)] : [S.on(a, b)])], brief: () => (c ? [S.sum(a, b), S.sum(c, n1), S.more(n1)] : [S.sum(a, b)]), after: c ? S.why(c, n1) : S.why(a, b) });
    board(null); stock.forEach(s => s.remove());
    await scene({ dist: 13, pitch: .42, y: 1.4 }, async () => {
      for (const [n, z] of [[b, -.42], [a, .42]]) for (let i = 0; i < n; i++) { const o = m.prop(p => { p.box(0, 0, 0, 7.9 / n - .08, .4, .8, i % 2 ? PEACH : '#ffb877'); }, hx + (i - (n - 1) / 2) * 7.9 / n, 0, hz + z, { shadow: false }); drop(o, 0); G.sfx('pop'); await m.nap(150); } G.sfx('star'); await m.nap(700);
    });

    // ---- 2. Xây theo bản vẽ
    const plan = pick(D.plan), goal = lv === 2 ? plan.map(tot) : plan, fl = goal.length, T = tot(goal), hist = [];
    for (let j = 0; j < fl; j++) { rows[j] = []; nums[j] = m.label('<div class="CT-c item" style="font-size:40px;padding:0 12px">0</div>', () => ({ x: hx + 5 + j * 1.7, y: Y0 + j * FH - .1, z: hz + .6 }), { far: 300, ref: 26, max: .9 }); nums[j].hide = true; }
    board(paper(goal.map((n, j) => row(j, lv === 1 ? `${n} ${sq(j, n)}` : lv === 2 ? plan[j].join(' + ') : j === 2 ? '🐾' : n)).reverse(), lv === 3 ? `<div style="border-bottom:3px solid #a9ccff">🏠 ${T}</div>` : ''));
    const chick = lv === 3 ? m.prop(hen, hx - 8.4, 0, hz + .4) : null;
    await m.make({ key: 'banve-' + plan.map(v => [].concat(v).join('va')).join('-'), label: lv === 1 ? `Xây tầng ${goal.join(' và ')} khối` : lv === 2 ? `Xây các tầng ${plan.map(v => v.join('+')).join(', ')}` : `${T} khối, hai tầng dưới ${goal[0]} và ${goal[1]}, tầng ba mấy khối`, skill: lv === 1 ? 'so.tia' : undefined, shot: { z: -3.2, y: 2.4, dist: 24, pitch: .46 },
      build(api) { goal.forEach((_, j) => api.pad((j - (fl - 1) / 2) * 5.4, -1.2, `<span style="font-size:44px">${SQ[j]}➕</span>`, hold(() => { if (rows[j].length < 7) { lay(j); hist.push(j); } else G.sfx('wrong'); }), { y: 1.2, color: COL[j] })); api.pad(-10, 4, '↩️', hold(() => { if (hist.length) pull(hist.pop()); }), { color: '#ffb98a', y: 1.6 }); },
      check: () => { const j = goal.findIndex((n, i) => rows[i].length !== n); return j < 0 || { j, n: rows[j].length }; }, reset: () => { goal.forEach((n, j) => { if (rows[j].length !== n) while (rows[j].length) pull(j); }); hist.length = 0; rows.forEach((l, j) => l.forEach(() => hist.push(j))); },
      wrong: () => fill(goal.map((n, j) => (j === fl - 1 ? n + 1 : n))), solve: async fast => { if (fast) return fill(goal); fill(goal.map(() => 0)); for (let j = 0; j < fl; j++) for (let i = 0; i < goal[j]; i++) { lay(j); G.sfx('pop'); await m.nap(420); } },
      ask: async again => { if (lv === 3) await m.say([...(again ? [] : [L.p3]), S.all(T), S.fl(0, goal[0]), S.fl(1, goal[1]), L.p3c]); else await m.say([...(again || lv === 1 ? [L.pAsk] : []), ...goal.map((n, j) => (lv === 1 ? S.fl(j, n) : S.fl2(j, ...plan[j])))]); if (lv === 3 ? again : !again) await m.say(L.pHow); },
      explain: r => [S.mine(r.j, r.n), ...(lv === 1 ? [S.want(r.j, goal[r.j])] : lv === 2 ? [S.on(...plan[r.j])] : r.j < 2 ? [S.want(r.j, goal[r.j])] : [L.p3d, S.sum(goal[0], goal[1]), S.upto(goal[0] + goal[1], T)])],
      brief: r => (lv === 2 ? [S.sum(...plan[r.j]), S.want(r.j, goal[r.j])] : lv === 3 && r.j === 2 ? [S.sum(goal[0], goal[1]), S.sum(goal[0] + goal[1], goal[2]), S.want(2, goal[2])] : [S.want(r.j, goal[r.j])]),
      after: () => m.say([...(lv === 3 ? [S.why(goal[0] + goal[1], goal[2])] : []), L.pOk]) });
    if (chick) chick.remove(); board(null); nums.forEach(l => { l.hide = true; });

    // ---- 3. Cầu thang: bậc thấp trước, bậc cao sau
    const st = pick(D.stair), val = v => tot([].concat(v)), k0 = st.length, step = i => hx - 4.9 - (k0 - 1 - i) * 1.05;
    await m.order({ key: 'thang-' + st.map(v => [].concat(v).join('va')).join('-'), label: `Xếp bậc thang ${st.map(v => [].concat(v).join('+')).join(', ')}`, skill: lv === 1 ? 'so.sosanh' : undefined, gap: k0 > 3 ? 5.6 : 6.8,
      items: st.map((v, i) => ({ pos: i, v, html: lv === 1 ? `<span style="font-size:70px">${v}</span>` : `<span style="font-size:52px">${v.join(' + ')}</span>`, y: lv === 1 ? 3.7 : 2.3, build: lv === 1 ? p => { for (let q = 0; q < v; q++) p.soft(0, .14 + q * .55, -.5, 1.5, .53, 1, q % 2 ? '#c9b4ff' : GRAPE, { b: .08 }); } : crate })),
      ask: () => m.say(lv === 1 ? L.sAsk : [L.sAsk2, L.sAsk]), explain: o => (lv === 1 ? [S.st(o.v), L.sLow] : [S.on(...o.v), L.sLow]), brief: (o, i) => (lv === 1 ? [S.low(st[i])] : [S.sum(...o.v), S.sum(...st[i]), S.low(val(st[i]))]),
      placed: async (o, i) => { for (let q = 0; q < val(o.v); q++) { const x = m.prop(p => p.soft(0, 0, 0, 1, .29, 1.3, q % 2 ? '#c9b4ff' : GRAPE, { b: .06 }), step(i), q * .3, hz, { shadow: !q }); drop(x, q * .3); } G.sfx('star'); if (lv > 1) await m.say(S.sum(...o.v)); else await m.nap(350); }, after: L.sOk });

    // ---- 4. (mức 2, 3) các bạn thú thuê phòng: cộng số trên chìa để mở đúng cửa
    const pets = [];
    if (lv > 1) {
      const set = pick(D.key), ks = Object.keys(set).map(Number), extra = pick(ks), items = ks.flatMap(k => G.shuffle(set[k]).slice(0, lv === 2 ? 2 : k === extra ? 2 : 1).map(v => ({ v, bin: String(k), build: key, html: `<span style="font-size:44px">${v.join(' + ')}</span>` })));
      await m.sort({ key: `chia-${items.map(o => o.v.join('va')).sort().join('-')}`, label: `Chìa khoá mở phòng ${ks.join(', ')}`, gap: ks.length > 2 ? 6.8 : 9, bins: ks.map((k, i) => ({ id: String(k), html: `<span style="font-size:66px">${k}</span>`, build: door([CORAL, TEAL, GRAPE][i]), y: 3.7 })), items,
        ask: again => m.say(again ? L.kAsk : [L.kStory, L.kAsk]), show: it => m.say(S.key(it.v)), explain: (it, o) => [S.room(+o.id), ...(it.v[2] ? [S.sum(it.v[0], it.v[1]), S.on(it.v[0] + it.v[1], it.v[2])] : [S.on(...it.v)])], brief: it => (it.v[2] ? [S.sum(it.v[0], it.v[1]), S.sum(it.v[0] + it.v[1], it.v[2])] : [S.sum(...it.v)]),
        placed: async () => { const i = pets.length, r = guest(PET[i], P.x, P.z - 1.4); pets.push(r); r.anim = 'cheer'; G.sfx('pop'); await m.nap(500); r.move(hx + 5.6 + i * 1.6, 0, hz - .6 + (i % 2) * .8, 900, 2).catch(() => { }); }, after: L.kOk });
    }

    // ---- 5. Lái xe tải tới Xưởng Vẽ, chọn mái đúng số viên ngói, chở về
    await m.ride('truck', { say: L.ride }); const car = P.car; await m.rings([{ x: B.x, z: C.road(5) }, { x: C.road(4), z: C.road(5) }, { x: A.x, z: C.road(5) }], { say: L.ring }); await m.go('art', { say: L.art, icon: '🎨' });
    const rf = pick(D.roof), need = tot(lv === 1 ? rf : rf[0]);
    const opts = lv === 1 ? [need, need + 1, need - 1].map(n => ({ ok: n === need, n, html: `${n}<div style="font-size:26px;letter-spacing:-1px">${'🟥'.repeat(rf[0])}${'🟨'.repeat(n - rf[0])}</div>` })) : rf.map((v, i) => ({ ok: !i, v, html: `<span style="font-size:${lv === 3 ? 48 : 60}px">${v.join(' + ')}</span>` }));
    m.freeze(true); try { await m.say(L.monkey, 'nart'); } finally { m.freeze(false); }
    await m.choose({ key: 'mai-' + (lv === 1 ? rf : rf[0]).join('-'), label: lv === 1 ? `Mái có ${rf.join(' + ')} viên ngói` : `Tìm mái ${need} viên: ${rf[0].join(' + ')}`, at: 'art', options: opts.map(o => ({ ...o, build: p => p.at(0, 0, -3.6, 0, q => { for (const s of [-1, 1]) q.box(s * 1.2, 0, 0, .25, 1, 1.4, '#d59a5b'); q.at(0, 1, 0, 0, w => roof(w)); }) })),
      ask: () => m.say([lv === 1 ? S.r1(...rf) : S.r2(need), L.rAsk]), explain: o => (lv === 1 ? [S.r3(o.n), S.on(...rf)] : [S.r4(o.v), ...(lv === 3 ? [S.sum(o.v[0], o.v[1]), S.sum(o.v[0] + o.v[1], o.v[2])] : [S.sum(...o.v)]), S.r2(need)]), brief: () => (lv === 1 ? [S.sum(...rf)] : lv === 2 ? [S.sum(...rf[0])] : [S.sum(rf[0][0], rf[0][1]), S.sum(rf[0][0] + rf[0][1], rf[0][2])]), after: () => m.say(L.rOk, 'nart') });
    const load = m.prop(p => roof(p, .85), P.x, 2.9, P.z, { shadow: false }), ride = () => { load.g.position.set(P.x - Math.sin(P.yaw) * .8, 2.95, P.z - Math.cos(P.yaw) * .8); load.g.rotation.y = P.yaw; }; C.W.ticks.add(ride); m.clean(() => C.W.ticks.delete(ride));
    await m.go('build', { say: L.back, icon: '🏠' }); m.unride(); C.W.ticks.delete(ride); load.remove(); if (car) { C.scene.remove(car.g); C.W.garage = C.W.garage.filter(x => x !== car); }

    // ---- 6. Khách Bí Mật lộ diện: cổ dài hơn nhà!
    const have = HAVE[lv], nk = pick(D.neck), [neck, tip] = lv === 3 ? nk : [nk, 0], want = neck + tip, H = n => Y0 + n * FH, gz = hz - 1.45, gir = m.prop(giraffe(H(neck)), hx, 0, gz, { shadow: false }), hat = m.prop(p => roof(p), hx, 13, hz, { shadow: false }); gir.g.visible = false;
    const pose = u => gir.g.position.set(hx, .14 + u, gz);
    await m.walk(hx + 6, hz + 6.5);
    await scene({ y: 4, dist: 19, pitch: .26, z: hz }, async () => {
      await Promise.all([m.say(L.roof), hat.move(hx, H(have) + .05, hz, 2200)]); G.sfx('star');
      const low = -(neck - .4) * FH, top = H(neck) + 1.5; gir.g.visible = true; pose(low); m.shot({ x: hx + 1.5, z: hz, yaw: 0, y: Math.max(4, H(neck) * .52), dist: 13 + neck * 1.4, pitch: .22 }); await m.nap(300); G.sfx('pop');
      await m.tween(900, u => { pose(low * (1 - u)); hat.g.position.set(hx, .14 + Math.max(H(have) + .05, top + low * (1 - u)), hz + (gz + .1 - hz) * u); }); hat.x = hx; hat.y0 = .14 + top; hat.z = gz + .1;
      await tell(L.bonk); await m.say(L.who);
    });
    let more = 0; const up = n => { while (more > n) { more--; const l = rows[have + more]; while (l.length) l.pop().remove(); } while (more < n) { const j = have + more; rows[j] = []; lay(j, true); lay(j, true); rows[j].forEach(o => drop(o, Y0 + j * FH)); more++; } cnt.el.firstChild.innerHTML = `🏠 ${have + more}`; };
    const cnt = m.label('<div class="CT-c item" style="font-size:44px">🏠</div>', () => ({ x: hx + 5.6, y: 1.6, z: hz }), { far: 300, ref: 28, max: 1 }); up(0);
    if (lv < 3) m.prop(p => { p.box(0, 0, 0, .9, H(want) + .1, .16, '#fff6d8'); for (let i = 1; i <= want; i++) { p.box(0, Y0 + i * FH - .05, .09, .9, .08, .04, INK, { flat: 1 }); p.sign(0, Y0 + (i - 1) * FH + .12, .12, String(i), { w: .78, h: .78, bg: 'none', fg: i > have ? '#e8604c' : INK, board: false }); } }, hx - 3.9 - (goal[0] > 5 ? .6 : 0), 0, hz + 1.1, { shadow: false }); else board(paper([`<div>🦒 ${neck}</div>`, `<div>💃 + ${tip}</div>`]));
    await m.make({ key: `tang-${have}-${neck}${tip ? '-' + tip : ''}`, label: tip ? `${neck} + ${tip}, đã có ${have}, thêm mấy` : `${have} + mấy = ${want}`, skill: 'so.tach', shot: { z: -3.6, y: 4.6, dist: 28, pitch: .32 },
      build(api) { api.pad(-3.6, 0, '➕', hold(() => (more + have < 12 ? up(more + 1) : G.sfx('wrong'))), { y: 1.2, color: '#b7ec9c' }); api.pad(3.6, 0, '➖', hold(() => (more ? up(more - 1) : G.sfx('wrong'))), { y: 1.2, color: '#ffb98a' }); },
      check: () => have + more === want || have + more, reset: () => up(0), wrong: () => up(want - have - 1), solve: async fast => { if (fast) return up(want - have); up(0); while (have + more < want) { up(more + 1); G.sfx('pop'); await m.nap(700); } },
      ask: () => m.say([S.h12(have, neck), ...(tip ? [S.h3(tip), L.hAsk3] : [L.hAsk])]), explain: n => [S.h4(n), n < want ? L.hFew : L.hMany, ...(tip ? [L.hNeck, S.sum(neck, tip)] : []), S.upto(have, want)], brief: () => [...(tip ? [S.sum(neck, tip)] : []), S.sum(have, want - have), S.h5(want - have)], after: S.why(have, want - have) });
    cnt.remove(); board(null);

    // ---- ngôi nhà biết đi
    const pals = pets.length ? pets : [0, 1, 2].map(i => guest(PET[i], hx + 6 + i * 1.6, hz + 1)), all = rows.flat(), base = all.map(o => [o.g.position.x, Y0 + rows.findIndex(l => l.includes(o)) * FH + .14]); pals.forEach(p => { p.anim = 'cheer'; });
    const boots = [-1, 1].map(e => m.prop(p => { p.soft(0, 0, .14, .72, .42, 1.05, '#ff5f5f', { b: .14 }); p.cyl(0, .3, -.1, .33, .5, '#ff5f5f', { seg: 10 }); p.cyl(0, .74, -.1, .38, .14, CREAM, { seg: 10 }); }, hx + e * .7, 0, gz + .5, { shadow: false }));
    // dời cả nhà lẫn Hươu: dx, dy, dz; lift: nhón chân; w: nhịp bước chân
    const go = (dx, dy, dz, rz, lift, w = 0) => {
      gir.g.position.set(hx + dx, .14 + dy + lift, gz + dz); all.forEach((o, i) => { o.g.position.set(base[i][0] + dx - base[i][1] * Math.sin(rz), base[i][1] + dy, hz + dz); o.g.rotation.z = rz; });
      hat.g.position.set(hx + dx, .14 + H(neck) + 1.5 + dy + lift, gz + .1 + dz); hat.g.rotation.z = Math.sin(dx * 3) * .06; boots.forEach((b, i) => b.g.position.set(hx + dx + (i ? .7 : -.7), .14 + Math.max(0, Math.sin(w + i * PI)) * .55, gz + .5 + dz));
    };
    const view = { y: H(want) * .5 + .8, dist: 17 + want * 1.15, pitch: .2, z: hz + 1 }, tp = tip * FH, dy = 1.9, dz = 3.4;
    await scene(view, async () => {
      await m.tween(900, u => go(0, 0, 0, 0, tp * u)); G.sfx('star'); await tell(L.fit); await m.tween(700, u => go(0, dy * u, 0, 0, tp)); await m.tween(900, u => go(0, dy, dz * u, Math.sin(u * 9) * .01, tp, u * 9));
      await Promise.all([m.say(L.walk), m.tween(4200, u => go(Math.sin(u * 2 * PI) * 2.6, dy + Math.abs(Math.sin(u * 20)) * .18, dz, Math.sin(u * 20) * .012, tp, u * 20))]);
      await m.tween(900, u => go(0, dy, dz * (1 - u), 0, tp, u * 9)); await m.tween(500, u => go(0, dy * (1 - u), 0, 0, tp)); boots.forEach(b => b.remove());
    });
    m.freeze(true); m.shot({ x: P.x, z: P.z, yaw: 0, y: 2, dist: 9, pitch: .26 }); m.carry({ build: hatGold }); P.yaw = 0; G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(L.hat); m.shot({ x: hx, yaw: 0, ...view });
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.forEach(x => o.add(x)), full = (a, b) => add(S.sum(a, b), S.on(a, b), S.why(a, b));
    for (let n = 0; n <= 14; n++) add(S.got(n)); for (let j = 0; j < 3; j++) for (let n = 0; n <= 7; n++) add(S.mine(j, n));
    for (const lv of [1, 2, 3]) for (const [a, b, c] of POOL[lv].base) { add(S.b12(a, b)); full(a, b); if (c) add(S.b3(c), S.upto(c, a + b), S.sum(c, a + b - c), S.more(a + b - c), S.why(c, a + b - c)); }
    for (const p of POOL[1].plan) p.forEach((n, j) => add(S.fl(j, n), S.want(j, n))); for (const p of POOL[2].plan) p.forEach((v, j) => { add(S.fl2(j, ...v), S.want(j, tot(v))); full(...v); }); for (const [a, b, c] of POOL[3].plan) add(S.all(a + b + c), S.fl(0, a), S.fl(1, b), S.want(0, a), S.want(1, b), S.want(2, c), S.sum(a, b), S.upto(a + b, a + b + c), S.sum(a + b, c), S.why(a + b, c));
    for (const l of POOL[1].stair) l.forEach(n => add(S.st(n), S.low(n))); for (const lv of [2, 3]) for (const l of POOL[lv].stair) l.forEach(v => { full(...v); add(S.low(tot(v))); });
    for (const lv of [2, 3]) for (const s of POOL[lv].key) for (const k in s) { add(S.room(+k)); for (const v of s[k]) { add(S.key(v)); if (v[2]) add(S.sum(v[0], v[1]), S.sum(v[0] + v[1], v[2]), S.on(v[0] + v[1], v[2])); else full(...v); } }
    for (const v of POOL[1].roof) { add(S.r1(...v)); full(...v); for (const d of [-1, 0, 1]) add(S.r3(tot(v) + d)); } for (const r of POOL[2].roof) { add(S.r2(tot(r[0]))); r.forEach(v => { add(S.r4(v), S.sum(...v)); }); } for (const r of POOL[3].roof) { add(S.r2(tot(r[0]))); r.forEach(v => add(S.r4(v), S.sum(v[0], v[1]), S.sum(v[0] + v[1], v[2]))); }
    for (const lv of [1, 2, 3]) { const h = HAVE[lv]; for (const k of POOL[lv].neck) { const [n, t] = [].concat(k, 0), w = n + t; add(S.h12(h, n), S.upto(h, w), S.sum(h, w - h), S.h5(w - h), S.why(h, w - h)); if (t) add(S.h3(t), S.sum(n, t)); } for (let n = h; n <= 12; n++) add(S.h4(n)); }
    return [...o];
  };

  C.mission({ id: 'xaythap', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Kiến Trúc Sư Trưởng', icon: '🏗️', giver: 'nbuild', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, có Khách Bí Mật nhờ mình xây nhà thật cao!`, 'Con làm kiến trúc sư trưởng, người vẽ ra ngôi nhà nhé?'], end: 'Cám ơn kiến trúc sư trưởng! Cả phố có ngôi nhà vui nhất rồi.', steps, lines });
})();


// Truyện "Cỗ xe cầu vồng" của Bean, đồ dùng chung cho bốn chặng (city_m_xecauvong1.js tới 4.js): cỗ xe, bốn giọt màu, Mây Con, cầu vồng, tiếng động.
// Chuyện: bốn giọt màu nhảy khỏi xe để đi chơi với một đám mây xám đang buồn. Mỗi chặng một giọt về xe; chặng cuối cả bốn giọt vẽ cầu vồng tặng mây.
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fffaf0', TYRE = '#39324f', PINK = '#ff9fb2';
  const COL = { red: '#ff4257', yellow: '#ffcf24', blue: '#2f8dff', green: '#4cc94a' }, GREY = { red: '#b4b8c4', yellow: '#cfd2da', blue: '#a6abb9', green: '#c1c5cf' };
  const ORDER = ['red', 'yellow', 'blue', 'green'], BANDS = ['red', 'yellow', 'green', 'blue'];      // thứ tự về xe; thứ tự dải cầu vồng từ ngoài vào trong
  const first = n => Object.fromEntries(ORDER.slice(0, n).map(k => [k, 1]));                            // n giọt đầu đã về xe
  const eyes = (p, y, z, dx, r, look = 0) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 9, sy: 1.25, sz: .6 }); p.ball(s * dx + r * .3 + look * r, y + r * .45, z + r * .5, r * .36, '#ffffff', { seg: 6 }); } };
  // miệng cong: k > 0 là cười, k < 0 là mếu
  const mouth = (p, y, z, w, k = 1) => { for (let i = -3; i <= 3; i++) p.box(i * w / 6, y + (i * i / 9 - .5) * w * .34 * k, z - Math.abs(i) * .012, w / 5, w * .15, .06, INK, { flat: 1, rz: Math.atan(i * .453) * k }); };
  const half = (p, r, k, color, x, y, z, o = {}) => p.raw(new p.T.TorusGeometry(r, k, 6, o.seg || 14, PI), x, y, z, 1, 1, o.sz || 1, color, { flat: 1, ...o });
  const heart = (p, c = '#ff5d86') => { for (const s of [-1, 1]) p.ball(s * .22, .3, 0, .3, c, { seg: 10 }); p.cone(0, .24, 0, .48, .62, c, { seg: 12, rx: PI }); };

  // ---------- cỗ xe, đầu hướng +z, dài 4.4. have: { red, yellow, blue, green }, thiếu màu nào thì chỗ đó xám. o: { sad, sleep, wheels: false = không vẽ bánh }
  const body = (p, have = {}, o = {}) => {
    const c = k => (have[k] ? COL[k] : GREY[k]), L = o.lite, sg = L ? 8 : 14, bx = (x, y, z, w, h, d, col, b) => (L ? p.box(x, y, z, w, h, d, col) : p.soft(x, y, z, w, h, d, col, { b }));   // lite: bản ít tam giác cho xe bé lái
    bx(0, .42, 0, 1.84, .5, 4.1, CREAM, .2);                                                               // gầm
    p.soft(0, .72, 1.36, 2, .72, 1.5, c('yellow'), { b: .3 });                                             // mũi xe: vàng
    p.soft(0, .74, -1.5, 2.04, .74, 1.24, c('green'), { b: .28 });                                         // đuôi xe: xanh lá
    for (const s of [-1, 1]) { bx(s * .93, .66, -.08, .24, .66, 1.7, c('blue'), .1); for (const z of [1.35, -1.35]) p.raw(new p.T.CylinderGeometry(.74, .74, .52, L ? 8 : 14, 1, false, 0, PI).rotateZ(PI / 2), s * .98, .62, z, 1, 1, 1, c('red')); }   // cửa: xanh biển, vòm bánh: đỏ
    p.box(0, .86, .5, 1.72, .5, .08, '#c9f0ff', { rx: -.28, flat: 1 }); bx(0, .8, -.72, 1.6, .7, .24, '#fff0d8', .1);
    BANDS.forEach((k, i) => p.raw(new p.T.TorusGeometry(1.12 - i * .17, .092, L ? 4 : 6, sg, PI), 0, 1.36, -1.28, 1, 1, 2.1, c(k), { flat: 1 }));          // cầu vồng sau lưng ghế
    BANDS.forEach((k, i) => p.box(-.36 + i * .24, 1.4, 1.3, .2, .06, 1.1, c(k), { flat: 1 }));                   // bốn sọc trên mũi xe
    p.at(0, .95, 2.06, 0, q => { for (const s of [-1, 1]) { q.ball(s * .55, .22, 0, .36, '#ffffff', { seg: L ? 9 : 12, sz: .55 }); if (o.sleep) { q.ball(s * .55, .24, .03, .375, c('yellow'), { seg: 12, sz: .62 }); for (let j = -2; j <= 2; j++) q.box(s * .55 + j * .1, .12 + j * j * .02, .24 - Math.abs(j) * .02, .12, .07, .05, INK, { flat: 1, rz: j * .2 }); } else { q.ball(s * .53, .2, .15, .2, INK, { seg: L ? 7 : 9, sz: .5 }); q.ball(s * .53 + .07, .29, .23, .075, '#ffffff', { seg: 6, sz: .35 }); } q.ball(s * .88, -.14, -.02, .15, PINK, { seg: L ? 5 : 7, sz: .6 }); } mouth(q, -.27, .1, .6, o.sad ? -1 : 1); });
  };
  const wheelAt = (p, x, z, r = .52, square) => { if (square) { p.soft(x * 1.08, 0, z, .44, 1.2, 1.2, TYRE, { b: .08 }); p.box(x * 1.08 + (x > 0 ? .2 : -.2), .27, z, .1, .66, .66, '#ffffff', { flat: 1 }); p.box(x * 1.08 + (x > 0 ? .25 : -.25), .46, z, .08, .28, .28, '#ffcf24', { flat: 1 }); return; } p.cyl(x + .19, r, z, r, .38, TYRE, { rz: PI / 2, seg: 16 }); p.cyl(x + (x > 0 ? .22 : -.13), r, z, r * .6, .1, '#ffffff', { rz: PI / 2, seg: 12 }); p.cyl(x + (x > 0 ? .27 : -.21), r, z, r * .24, .06, '#ffcf24', { rz: PI / 2, seg: 7 }); };
  const WH = [[1.08, 1.35], [-1.08, 1.35], [-1.08, -1.35], [1.08, -1.35]];
  // o.square: bốn bánh vuông; o.n: chỉ lắp n bánh tròn đầu tiên (các chỗ còn lại vuông nếu o.square, không thì trống)
  const car = (p, have, o = {}) => { body(p, have, o); WH.forEach(([x, z], i) => { if (o.n == null ? !o.square : i < o.n) wheelAt(p, x, z); else if (o.square) wheelAt(p, x, z, .52, true); }); };
  // xe cho bé lái: xcv0 (toàn xám) tới xcv3; xecauvong là xe đủ màu, phần thưởng cuối truyện
  for (let n = 0; n <= 4; n++) C.car({ id: n === 4 ? 'xecauvong' : 'xcv' + n, name: 'Cỗ xe cầu vồng', icon: '🌈', speed: n === 4 ? 21 : 15, seat: [-.42, .62, -.05], seat2: [.42, .62, -.05], build(p, wheel) { body(p, first(n), { lite: 1 }); for (const [x, z] of WH) wheel(x, z, .52, '#ffffff'); } });

  // ---------- giọt màu: cao 1.7, mặt hướng +z. o: { sad, hat(p): vẽ mũ với gốc ở đỉnh đầu (thay chỏm giọt) }
  const drop = (p, k, o = {}) => {
    const c = COL[k] || k; for (const s of [-1, 1]) { p.ball(s * .24, .1, .06, .17, c, { seg: 8, sy: .6, sz: 1.35 }); p.ball(s * .66, .66, .1, .15, c, { seg: 7, sy: 1.5, rz: s * .5 }); }
    p.ball(0, .7, 0, .62, c, { seg: 18, sy: .95 }); if (o.hat) p.at(0, 1.22, 0, 0, o.hat); else { p.cyl(0, 1.06, 0, .47, .44, c, { r2: .2, seg: 16, flat: 1 }); p.cyl(0, 1.48, 0, .2, .34, c, { r2: .03, seg: 10, flat: 1 }); }
    p.ball(-.3, .98, .36, .1, '#ffffff', { seg: 7, sy: 1.5, rz: -.5 }); eyes(p, .78, .55, .21, .1); for (const s of [-1, 1]) p.ball(s * .4, .6, .45, .1, PINK, { seg: 6, sz: .5 }); mouth(p, .56, .61, .26, o.sad ? -1 : 1);
  };
  // ---------- Mây Con: rộng 3.8, cao 2.2, gốc ở đáy mây. o: { mood: 'sad' | 'happy', color }
  const cloud = (p, o = {}) => {
    const happy = o.mood === 'happy', c = o.color || (happy ? '#ffffff' : '#a9b0c4'), top = happy ? '#ffffff' : '#c6ccdb';
    for (const [x, y, z, r] of [[0, 1.05, 0, 1.05], [-1.05, .8, 0, .78], [1.05, .8, 0, .78], [-.55, 1.5, -.1, .68], [.6, 1.55, -.1, .74], [0, .6, .1, .85], [-1.6, .6, 0, .42], [1.6, .6, 0, .42]]) p.ball(x, y, z, r, c, { seg: 14, top });
    eyes(p, 1.1, .97, .36, .15); for (const s of [-1, 1]) p.ball(s * .72, .84, .8, .17, PINK, { seg: 7, sz: .5 }); mouth(p, .74, 1, .46, happy ? 1 : -1); if (!happy) { p.ball(.52, .82, 1.02, .1, '#6fd0f7', { seg: 7, sy: 1.5 }); for (const s of [-1, 1]) p.box(s * .38, 1.38, .95, .34, .07, .06, INK, { flat: 1, rz: -s * .35 }); }
  };
  // ---------- cầu vồng bốn dải, chân ở mặt đất, bán kính ngoài R. have: dải nào đã có màu (mặc định đủ)
  const rainbow = (p, R = 9, w = .7, have = first(4)) => BANDS.forEach((k, i) => have[k] && half(p, R - i * w * 1.02, w / 2, COL[k], 0, 0, 0, { seg: 36, sz: .8 }));
  // vệt màu loang dưới đất và dấu chân của giọt màu (hai bàn chân nhỏ, mũi hướng +z)
  const splat = (p, k, r = 1.2) => { const c = COL[k] || k; p.cyl(0, .02, 0, r, .05, c, { seg: 20, flat: 1 }); for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; p.cyl(cos(a) * r * 1.05, .02, sin(a) * r * 1.05, r * (.22 + (i % 3) * .09), .05, c, { seg: 10, flat: 1 }); } };
  const feet = (p, k) => { const c = COL[k] || k; for (const s of [-1, 1]) { p.at(s * .42, .03, s * .3, 0, q => { q.ball(0, 0, 0, .34, c, { seg: 10, sy: .16, sz: 1.4 }); for (const x of [-.2, 0, .2]) q.ball(x, 0, .56, .12, c, { seg: 6, sy: .3 }); }); } };

  // ---------- tiếng động (im khi tắt tiếng hoặc đã rời phố)
  const tone = l => { for (const [ms, ...a] of l) setTimeout(() => { if (C.on && !G.MUTE && G.BK && G.BK.note) G.BK.note(...a); }, ms); };
  const sound = {
    honk: () => tone([[0, 523, .16, 'square', .08], [200, 784, .3, 'square', .08]]), sadhonk: () => tone([[0, 392, .25, 'square', .07, 330], [300, 294, .5, 'square', .07, 196]]),
    giggle: () => tone([0, 1, 2, 3].map(i => [i * 110, 900 + (i % 2) * 260, .09, 'sine', .11, 1250])), boing: () => tone([[0, 170, .4, 'sine', .2, 520]]), splash: () => tone([[0, 320, .2, 'sine', .14, 900], [120, 500, .2, 'sine', .1, 1300]]),
    magic: () => tone([523, 659, 784, 1047, 1319].map((f, i) => [i * 95, f, .28, 'sine', .11])), thunder: () => tone([[0, 90, .7, 'sawtooth', .1, 50]]), clunk: () => tone([[0, 130, .12, 'square', .14, 80]]),
  };

  // ---------- đồ nghề cho một lượt chơi: const X = C.XC.kit(m, 'garage')
  const kit = (m, home) => {
    const P = C.player, T = window.THREE, W = C.W, X = {}, bot = () => C.auto && C.auto !== 'walk';
    X.at = (x, z, b = home) => ({ x: C.blocks[b].x + x, z: C.blocks[b].z + z });                       // toạ độ trong khu thành toạ độ thành phố
    X.pal = (x, z, b) => { C.pal.spot = x == null ? null : X.at(x, z, b); }; m.clean(() => { C.pal.spot = null; });
    X.lock = () => { if (!P.frozen) C.freeze(true); }; X.free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); };
    X.stand = async (x, z, b, yaw = 0) => { const q = X.at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = yaw; };   // đưa bé tới chỗ đứng xem cảnh
    X.cam = (x, z, dist, b, y = 1.8, pitch = .4, yaw = 0) => m.shot({ ...X.at(x, z, b), y, yaw, dist, pitch });
    X.both = async (say, f) => { const a = m.say(say), b = f(); a.catch(() => {}); b.catch(() => {}); await a; await b; };                          // vừa nói vừa diễn
    // diễn viên: vẽ bằng build(p) quanh gốc, đi lại được, đổi hình được. a.anim: 'idle' | 'dance' | 'shake' | 'float' | 'still'; o: { y, ry, s, anim, shadow }
    X.actor = (build, x, z, o = {}) => {
      const g = new T.Group(), a = { g, x, z, y: o.y || 0, yaw: o.ry || 0, s: o.s || 1, anim: o.anim || 'idle', ph: Math.random() * 6, sq: 1, off: false }; let mesh = null, parts = [];
      const kill = () => { if (!mesh) return; g.remove(mesh); mesh.traverse(k => k.geometry && k.geometry.dispose()); mesh = null; };
      a.look = f => { kill(); const p = new C.Paint(); f(p); mesh = p.mesh(); parts = p.parts; g.add(mesh); return a; }; a.look(build);        // đổi hình tại chỗ (xe thêm màu, mây đổi mặt)
      const tick = t => {
        if (!a.host) g.position.set(a.x, a.y + .14, a.z); g.rotation.y = a.yaw; const u = t + a.ph, k = a.anim;
        mesh.position.y = k === 'dance' ? Math.abs(sin(u * 5)) * .5 : k === 'float' ? sin(u * 1.8) * .22 : 0; mesh.rotation.z = k === 'shake' ? sin(t * 32) * .07 : k === 'dance' ? sin(u * 5) * .08 : 0;
        const br = k === 'still' ? 0 : sin(u * 2.4) * .02, sy = a.s * a.sq * (1 + br), sx = a.s * (1 + (1 - a.sq) * .5); mesh.scale.set(sx, sy, sx); parts.forEach(q => q.tick && q.tick(q.g, t));
      };
      a.move = (tx, ty, tz, ms = 700, arc = 0) => { const x0 = a.x, y0 = a.y, z0 = a.z; return m.tween(ms, u => { a.x = x0 + (tx - x0) * u; a.y = y0 + (ty - y0) * u + sin(u * PI) * arc; a.z = z0 + (tz - z0) * u; }); };
      a.hop = (h = 1.2, ms = 450) => a.move(a.x, a.y, a.z, ms, h); a.squash = (k = .5, ms = 260) => m.tween(ms, u => { a.sq = 1 - (1 - k) * sin(u * PI); }).then(() => { a.sq = 1; });
      a.grow = (s, ms = 500) => { const s0 = a.s; return m.tween(ms, u => { a.s = s0 + (s - s0) * u; }); }; a.face = (x, z) => { const q = x.g || x.x != null ? x : { x, z }; a.yaw = Math.atan2(q.x - a.x, q.z - a.z); return a; };
      a.on = (host, lx, ly, lz, yaw = 0) => { a.host = host; C.unshadow(g); host.add(g); g.position.set(lx, ly, lz); a.yaw = yaw; };                                 // ngồi lên xe thật: a.on(c.g, 0, 1.45, 1.3)
      a.down = (x, y, z) => { a.host = null; C.scene.add(g); C.unshadow(g); if (o.shadow !== false) C.shadow(g, o.sr || 1); a.x = x; a.y = y; a.z = z; };
      a.remove = () => { if (a.off) return; a.off = true; W.ticks.delete(tick); C.unshadow(g); kill(); g.removeFromParent(); };
      C.scene.add(g); if (o.shadow !== false) C.shadow(g, o.sr || 1); tick(C.now || 0); W.ticks.add(tick); m.clean(a.remove); return a;
    };
    X.car = (have, x, z, o = {}) => { const a = X.actor(p => car(p, have, o), x, z, { sr: 2.4, ...o }); a.paint = (h, k = {}) => a.look(p => car(p, h, k)); return a; };
    X.drop = (k, x, z, o = {}) => X.actor(p => drop(p, k, o), x, z, o);
    X.cloud = (x, z, o = {}) => { const a = X.actor(p => cloud(p, o), x, z, { y: 4, anim: 'float', shadow: false, ...o }); a.mood = (mood, color) => a.look(p => cloud(p, { mood, color })); return a; };
    // bắn tung các giọt nhỏ
    X.spray = (x, y, z, k, n = 10, r = 2.6) => { sound.splash(); for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, q = m.prop(p => p.ball(0, 0, 0, .2, Array.isArray(k) ? COL[k[i % k.length]] || k[i % k.length] : COL[k] || k, { seg: 7 }), x, y, z, { shadow: false }); q.move(x + cos(a) * r, -.4, z + sin(a) * r, 700, 2.2).then(() => q.remove()).catch(() => {}); } };
    X.love = (x, y, z) => { const h = m.prop(p => heart(p), x, y, z, { shadow: false }); h.move(x, y + 1.6, z, 1600).then(() => h.remove()).catch(() => {}); };
    // bé lái cỗ xe thật: n = số giọt đã về (0..4). Trả về xe; X.hush(xe) để bé xuống và cất xe đi
    X.ride = async (n, at, yaw, say) => { const r = m.ride(n === 4 ? 'xecauvong' : 'xcv' + n, { at, say }), c = W.garage[W.garage.length - 1]; c.yaw = yaw; c.g.rotation.y = yaw; await r; sound.honk(); return c; };
    X.hush = c => { m.unride(); W.garage = W.garage.filter(x => x !== c); C.scene.remove(c.g); };
    // xe bé đang đậu ở gara và trong phố: cất đi trong lúc diễn để không vướng, tự trả lại khi xong
    X.clear = () => { const l = (W.garage || []).map(c => ({ c, x: c.x })); l.forEach(a => { a.c.x = 9999; a.c.g.visible = false; }); m.clean(() => l.forEach(a => { a.c.x = a.x; a.c.g.visible = true; })); };
    return X;
  };

  C.XC = { COL, GREY, ORDER, BANDS, first, eyes, mouth, half, heart, body, car, wheelAt, WH, drop, cloud, rainbow, splat, feet, tone, sound, kit };
})();


// Truyện "Cỗ xe cầu vồng" chặng 1: Dấu chân đỏ. Kéo khăn ra thì xe xám xịt, lần theo dấu chân tới trạm cứu hoả, giọt Đỏ nhảy ra khỏi xô, tung hứng trên vòi nước, rồi chui vào máy phun sơn… bùm!
(function () {
  const C = G.CITY, EN = C.EN, XC = C.XC, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fffaf0', SUN = '#ffd23f', RED = XC.COL.red, BLUE = XC.COL.blue, YEL = XC.COL.yellow;
  const mix = a => G.shuffle(a);

  // ---------- đồ vật, vẽ quanh gốc
  // khăn trùm cỗ xe: hai cục mắt, một cục cầu vồng đội lên, viền lượn sóng
  const cloth = p => {
    const V = '#9a7bf0', W = '#fff3c4'; p.soft(0, .1, 0, 3.1, 1.75, 5.1, V, { b: .7, top: '#b79dff' }); p.soft(0, .9, -1.25, 2.9, 1.9, 1.5, V, { b: .72, top: '#b79dff' }); for (const s of [-1, 1]) p.ball(s * .55, 1.45, 1.9, .55, '#a88bf6', { seg: 12 });
    for (let i = 0; i < 11; i++) for (const s of [-1, 1]) p.ball(s * 1.5, .22, -2.2 + i * .44, .27, i % 2 ? W : V, { seg: 7 }); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.ball(-1.3 + i * .44, .22, s * 2.45, .27, i % 2 ? W : V, { seg: 7 });
    for (const [x, z, r] of [[.75, .7, .24], [-.7, .35, .3], [.2, 1.15, .2]]) p.cyl(x, 1.8, z, r, .07, W, { seg: 10, flat: 1 }); for (const [x, y, z] of [[-1.53, 1, .9], [1.53, 1.1, .4], [1.53, .8, 1.6], [-1.53, 1.2, -.2]]) p.cyl(x - Math.sign(x) * .02, y, z, .26, .07, W, { rz: -Math.sign(x) * PI / 2, seg: 10, flat: 1 });
  };
  // khăn trùm kín bạn Thỏ: hai cái tai đội lên
  const ghost = p => { const V = '#9a7bf0', W = '#fff3c4'; p.cyl(0, .1, 0, 1.15, 1.7, V, { r2: .8, seg: 16 }); p.ball(0, 2.05, 0, .86, V, { seg: 16, top: '#b79dff' }); for (const s of [-1, 1]) p.ball(s * .3, 3.15, 0, .3, V, { seg: 9, sy: 2.3, rz: -s * .18, top: '#b79dff' }); for (let i = 0; i < 12; i++) p.ball(cos(i * PI / 6) * 1.1, .2, sin(i * PI / 6) * 1.1, .26, i % 2 ? W : V, { seg: 7 }); for (const [x, y, z] of [[-.4, 1.35, .82], [.45, .9, .95], [.1, 2.45, .72]]) p.ball(x, y, z, .16, W, { seg: 8, sz: .4 }); };
  const nose = p => p.part(0, 0, 0, q => { q.ball(0, .5, 0, .5, '#bfeaff', { seg: 14, top: '#f2fcff' }); q.ball(-.18, .72, .34, .09, '#ffffff', { seg: 6 }); }, (g, t) => { g.scale.setScalar(.35 + (sin(t * 2.1) + 1) * .55); });          // bong bóng ngáy
  // dấu chân ĐANG nhảy tại chỗ
  const step = (k, s = 1.75, ry = PI) => p => p.at(0, .06, 0, ry, () => { for (const d of [-1, 1]) p.part(d * .44 * s, .04, d * .3 * s, q => q.at(0, 0, 0, ry, () => { const c = XC.COL[k]; q.ball(0, 0, 0, .34 * s, c, { seg: 12, sy: .2, sz: 1.4 }); for (const x of [-.2, 0, .2]) q.ball(x * 1.25 * s, 0, .6 * s, .15 * s, c, { seg: 7, sy: .45 }); }), (g, t) => { const u = Math.max(0, sin(t * 5 + (d > 0 ? PI : 0))); g.position.y = .04 + u * .38; g.rotation.x = -u * .3; }); });
  const bucket = (k, open) => p => {
    const c = XC.COL[k]; p.cyl(0, 0, 0, 1.02, 1.9, c, { r2: 1.32, seg: 22 }); p.cyl(0, .62, 0, 1.13, .62, CREAM, { r2: 1.22, seg: 22, flat: 1 }); p.cyl(0, 1.84, 0, 1.4, .18, CREAM, { seg: 22 }); p.cyl(0, 2, 0, 1.22, .05, c, { seg: 20, flat: 1 });
    p.at(0, .92, 1.18, 0, q => { q.ball(-.0, .02, 0, .26, c, { seg: 12, sz: .25 }); q.cone(0, .15, 0, .19, .34, c, { seg: 10 }); });                                                     // giọt sơn trên nhãn
    for (const [a, l] of [[.5, .5], [1.3, .85], [-.6, .7], [2.3, .5], [-1.6, .6]]) p.ball(sin(a) * 1.36, 1.86 - l * .35, cos(a) * 1.36, .15, c, { seg: 7, sy: 1.2 + l * 2 }); p.raw(new p.T.TorusGeometry(1.36, .07, 6, 18, PI), 0, 1.95, 0, 1, .82, 1, '#5b6478', { ry: .5 }); if (!open) { p.cyl(0, 2, 0, 1.3, .14, CREAM, { seg: 20 }); p.ball(0, 2.22, 0, .24, SUN, { seg: 9 }); }
  };
  // năm món để tung hứng, tô màu nào cũng được
  const THING = {
    apple: (p, c) => { p.ball(-.3, .78, 0, .7, c, { seg: 14, sy: 1.05 }); p.ball(.3, .78, 0, .7, c, { seg: 14, sy: 1.05 }); p.ball(-.45, 1.1, .55, .13, '#ffffff', { seg: 6, sy: 1.5 }); p.cyl(0, 1.4, 0, .07, .42, '#7a4b2f', { seg: 6, rz: .2 }); p.ball(.3, 1.68, 0, .28, '#6cc95a', { seg: 8, sy: .35, sz: .6, rz: .4 }); },
    ball: (p, c) => { p.ball(0, .95, 0, .95, c, { seg: 18 }); p.ring(0, .95, 0, .93, .08, '#ffffff', { ry: PI / 2, seg: 22 }); p.ring(0, .95, 0, .93, .08, '#ffffff', { rx: PI / 2, seg: 22 }); p.ball(-.4, 1.45, .62, .13, '#ffffff', { seg: 6 }); },
    umbrella: (p, c) => { p.cyl(0, .25, 0, .06, 1.75, '#7a4b2f', { seg: 6 }); p.raw(new p.T.TorusGeometry(.2, .06, 6, 10, PI), .2, .25, 0, 1, 1, 1, '#7a4b2f', { rx: PI }); p.raw(new p.T.SphereGeometry(1.25, 16, 7, 0, PI * 2, 0, PI / 2), 0, 1.15, 0, 1, .82, 1, c, { flat: 1 }); for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * 1.18, 1.16, sin(i * PI / 4) * 1.18, .12, '#ffffff', { seg: 6 }); p.cone(0, 2.12, 0, .1, .34, '#ffffff', { seg: 6 }); },
    boot: (p, c) => { p.soft(0, .02, .2, .95, .22, 1.7, '#ffffff', { b: .1 }); p.ball(0, .52, .5, .5, c, { seg: 12, sy: .85, sz: 1.15 }); p.cyl(0, .22, -.2, .47, 1.3, c, { r2: .52, seg: 14 }); p.cyl(0, 1.38, -.2, .58, .24, '#ffffff', { seg: 14 }); p.cyl(0, 1.61, -.2, .44, .03, INK, { seg: 12 }); p.ball(-.2, .75, .82, .1, '#ffffff', { seg: 6 }); },
    balloon: (p, c) => { p.ball(0, 1.45, 0, .82, c, { seg: 16, sy: 1.15 }); p.cone(0, .42, 0, .17, .24, c, { seg: 7 }); p.cyl(0, 0, 0, .035, .45, '#ffffff', { seg: 5 }); p.ball(-.3, 1.85, .58, .15, '#ffffff', { seg: 7, sy: 1.5 }); },
  };
  const helmet = p => { p.cyl(0, -.04, .06, .74, .08, '#ffb01f', { seg: 18 }); p.ball(0, .02, 0, .56, SUN, { seg: 14, sy: .8 }); p.ball(0, .08, 0, .1, '#fff0a0', { seg: 10, sy: 4.4, sz: 5.5 }); p.cyl(0, .22, .5, .2, .08, '#ffffff', { rx: PI / 2 - .25, seg: 12, flat: 1 }); p.ball(0, .26, .6, .09, RED, { seg: 7, sy: 1.3, sz: .5 }); };
  const hydrant = p => { p.cyl(0, 0, 0, .95, .22, SUN, { seg: 14 }); p.cyl(0, .2, 0, .66, 1, '#ff8a3d', { seg: 14 }); p.cyl(0, 1.15, 0, .8, .2, SUN, { seg: 14 }); p.cyl(0, 1.3, 0, .42, .22, '#5b6478', { seg: 10 }); for (const s of [-1, 1]) p.cyl(s * .55, .75, 0, .28, .34, SUN, { rz: -s * PI / 2, seg: 9 }); XC.eyes(p, .92, .62, .24, .1); XC.mouth(p, .56, .68, .3, 1); };
  // cột nước cao st.h, trên đầu toé vòng
  const jet = st => p => {
    p.part(0, 1.4, 0, q => { q.cyl(0, 0, 0, .3, 1, '#8edcff', { r2: .42, seg: 12, flat: 1 }); q.cyl(0, 0, .04, .17, 1.01, '#e2f8ff', { r2: .26, seg: 10, flat: 1 }); }, (g, t) => { g.visible = st.h > .05; g.scale.set(1 + sin(t * 17) * .1, Math.max(.01, st.h), 1 + cos(t * 15) * .1); });
    p.part(0, 1.4, 0, q => { for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9; q.ball(cos(a) * .75, i % 2 ? .1 : -.05, sin(a) * .75, .25, i % 2 ? '#e2f8ff' : '#8edcff', { seg: 7 }); q.ball(cos(a + .3) * 1.2, -.4 - (i % 3) * .2, sin(a + .3) * 1.2, .15, '#bdeeff', { seg: 6 }); } }, (g, t) => { g.visible = st.h > .3; g.position.y = 1.4 + st.h; g.rotation.y = t * 3; g.scale.y = 1 + sin(t * 11) * .3; });
  };
  // máy phun sơn: phễu trên đầu, bụng kính, vòi chĩa sang trái (−x)
  const machine = (paint, face = {}) => p => {
    p.soft(0, .5, 0, 2.7, 2.3, 2.1, '#fff0d0', { b: .4 }); p.box(0, .42, 0, 2.5, .22, 1.9, '#7a5cf0'); for (const x of [-.85, .85]) for (const z of [-.75, .75]) { p.cyl(x, .38, z - .16, .38, .32, '#39324f', { rx: PI / 2, seg: 14 }); p.cyl(x, .38, z + (z > 0 ? .14 : -.2), .2, .08, SUN, { rx: PI / 2, seg: 10 }); }
    p.cyl(0, 2.7, 0, .4, .4, '#7a5cf0', { seg: 14 }); p.cyl(0, 3.05, 0, .42, .85, '#9ff0e0', { r2: 1.15, seg: 18 }); p.ring(0, 3.9, 0, 1.12, .1, '#ffffff', { rx: PI / 2, seg: 20 }); p.cyl(0, 3.84, 0, 1, .04, paint || '#5fbfb0', { seg: 18, flat: 1 });
    XC.eyes(p, 2.15, 1.06, .5, .2, -.1); if (face.puff) for (const s of [-1, 1]) p.ball(s * .85, 1.75, .95, .42, '#ffb3c0', { seg: 10 }); else for (const s of [-1, 1]) p.ball(s * .95, 1.8, .98, .19, '#ff9fb2', { seg: 8, sz: .5 }); if (face.puff) p.ball(0, 1.68, 1.08, .15, INK, { seg: 9, sz: .5 }); else XC.mouth(p, 1.68, 1.09, .5, 1);
    p.cyl(0, 1, .98, .5, .14, '#7a5cf0', { rx: PI / 2, seg: 18 }); p.cyl(0, 1, 1.08, .4, .08, paint || '#d8f3ff', { rx: PI / 2, seg: 18, flat: 1 }); p.ball(-.14, 1.12, 1.17, .07, '#ffffff', { seg: 6 });
    p.cyl(-1.25, 1.55, 0, .42, .9, '#7a5cf0', { rz: PI / 2, seg: 14 }); p.cyl(-2, 1.55, 0, .45, .55, SUN, { r2: .68, rz: PI / 2, seg: 16 }); p.cyl(-2.5, 1.55, 0, .54, .06, paint || INK, { rz: PI / 2, seg: 14, flat: 1 });
    for (const [x, c] of [[1.55, YEL], [1.62, '#ff9fc4']]) p.ring(x, x > 1.6 ? 1.2 : 2.1, .2, .3, .08, c, { ry: PI / 2, seg: 14 }); p.cyl(.95, 2.75, -.5, .1, .6, '#5b6478', { seg: 7 }); p.ball(.95, 3.42, -.5, .2, paint ? '#ff8a3d' : '#cfd6e2', { seg: 9 });
  };
  const button = (c, st) => p => p.at(0, 0, -2.5, 0, q => { q.cyl(0, 0, 0, 1.75, .5, INK, { r2: 1.55, seg: 24 }); q.cyl(0, .42, 0, 1.45, .3, CREAM, { seg: 24 }); q.part(0, .7, 0, r => { r.cyl(0, 0, 0, 1.12, .4, c, { seg: 24 }); r.ball(0, .4, 0, 1.12, c, { seg: 22, sy: .62 }); r.ball(-.4, .95, .45, .2, '#ffffff', { seg: 8, sy: .6 }); }, g => { g.position.y = st.down ? .32 : .7; }); });
  const earPaint = p => { const y = .56; p.ball(-.215, y + 1.1, .01, .185, RED, { seg: 9, sy: 2.3, rz: .15 }); p.ball(.215, y + .98, 0, .18, RED, { seg: 9, sy: 2.4, rz: -.15 }); p.ball(.46, y + 1.24, .06, .185, RED, { seg: 9, sy: 2, rz: 1.05 }); p.ball(.62, y + 1.05, .07, .165, RED, { seg: 9, sy: 1.6, rz: .35 }); p.ball(0, y - .05, .7, .13, RED, { seg: 8 }); };

  const NAME = { apple: 'apple', ball: 'ball', umbrella: 'umbrella', boot: 'boot', balloon: 'balloon' }, one = (k, c) => EN(`A ${c} ${NAME[k]}${c === 'red' ? '!' : '.'}`), OTHER = ['blue', 'yellow'];
  const T = {
    snore: 'Suỵt! Ai ngáy khò khò dưới khăn thế?', pull: 'Con chạy tới kéo khăn ra nào!', tada: 'Ta đa! Ơ… xe cầu vồng xám xịt rồi!', under: 'Ối! Khăn trùm kín cả Thỏ rồi!', gone: 'Bốn giọt màu nhảy đi đâu rồi? Có dấu chân kìa!',
    askFeet: EN('Find the red footprints!'), feet: EN('Red footprints!'), blueFeet: EN('Blue footprints.'), away: 'Dấu chân đỏ chạy tuốt ra đường kìa!', ride: 'Lên xe thôi! Mình đuổi theo dấu chân đỏ!',
    dog: 'Gâu gâu! Dấu chân đỏ chui vào xô rồi!', askBucket: EN('Where is the red bucket?'), redB: EN('A red bucket!'), blueB: EN('A blue bucket.'), pop: 'Bụp! Giọt Đỏ đội mũ cứu hoả nhảy ra!', secret: 'Sao Đỏ bỏ xe đi chơi? Suỵt! Bí mật!',
    tap: 'Con chạy tới vặn vòi nước cho Đỏ nào!', jet: 'Xoè! Đỏ cưỡi vòi nước, đòi chơi tung hứng!', askThing: EN('Find the red things!'), fast: 'Nhanh nữa! Nhanh nữa nào!', flop: 'Bẹp! Đỏ rơi trúng đầu con rồi!', home: 'Lên xe nào! Mình đưa Đỏ về với cỗ xe!',
    dive: 'Tõm! Đỏ chui tọt vào máy phun sơn!', askButton: EN('Press the red button!'), redP: EN('A red button!'), blueP: EN('A blue button.'), boom: 'Bùm! Đỏ bay vèo vào cỗ xe!', ears: 'Ơ kìa! Tai Thỏ cũng đỏ chót luôn!', drive: 'Xe có màu đỏ rồi! Con lái thử nhé!',
    peek: 'Ơ, ai thò đầu sau nóc nhà thế?', cloud: 'Một đám mây xám nhỏ xíu! Lạ ghê!', next: 'Dưới đất lại có dấu chân màu vàng kìa!',
  };

  C.mission({ id: 'xecauvong1', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Dấu chân đỏ', icon: '🌈', giver: 'ngarage', levels: 1, total: 4,
    story: h => [`${h} ơi, gara có một cỗ xe cầu vồng đấy!`, 'Con làm thợ sơn nhí giúp Thỏ nhé?'], end: 'Thợ sơn nhí giỏi quá! Lần sau mình tìm giọt Vàng nhé!',
    steps: async m => {
      const P = C.player, W = C.W, X = XC.kit(m, 'garage'), S = XC.sound, NO = 'kể';                         // NO: lời kể, không phải lời của nhân vật nào
      const tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); }, bg = p => { p.catch(() => {}); return p; };
      const prop = (f, x, y, z, b, o) => { const q = X.at(x, z, b); return m.prop(f, q.x, y, q.z, o); }, ring = (f, n) => Promise.all(Array.from({ length: n }, (_, i) => f(i)));
      const bubbles = (x, y, z, n = 9) => ring(async i => { const q = m.prop(p => { p.ball(0, 0, 0, .3 + (i % 3) * .12, '#c9f0ff', { seg: 10, top: '#ffffff' }); }, x, y, z, { shadow: false }); await m.nap(i * 70); await q.move(x - 1.5 + sin(i * 2.4) * 2, y + 3 + (i % 3), z + cos(i * 2.4) * 1.6, 1100); G.sfx('pop'); q.remove(); }, n);
      const buggy = async (at, yaw, say) => { const r = bg(m.ride('buggy', { at, say })), c = W.garage[W.garage.length - 1]; c.yaw = yaw; c.g.rotation.y = yaw; return { c, r }; };
      const tho = C.who('ngarage'), south = C.road(4), roads = [{ x: C.road(2), z: south }, { x: C.road(1), z: south }]; X.clear();

      // 1. ai ngáy dưới khăn? bé kéo khăn: ta đa… xe xám xịt
      X.lock(); X.cam(-1.2, .8, 14, 'garage', 1.7, .34); X.pal(-6.6, 4.6); const cq = X.at(0, -1.2), CY = .42, car = X.car({}, cq.x, cq.z, { ry: CY, sleep: 1, anim: 'still' }), sheet = X.actor(cloth, cq.x, cq.z, { ry: CY, sr: 2.6, anim: 'still' });
      const calm = tick(t => { sheet.sq = 1 + sin(t * 2.1) * .07; }), zz = prop(nose, 1.55, 1, 2.1, 'garage', { shadow: false }), zl = m.label('<b style="font-size:92px;filter:drop-shadow(0 5px 0 #2b2140)">💤</b>', { x: cq.x + 2.6, y: 4, z: cq.z }, { ref: 14 });
      await X.stand(-5, 5.2, 'garage', 2.4); await m.say(T.snore); X.free(); X.pal(-6.6, 4.6); m.shot({ ...X.at(-1.2, 1.4), y: 1.7, yaw: 0, dist: 16, pitch: .4 }); await m.go(X.at(-.4, 3.4), { say: T.pull, icon: '✋', r: 1.7 });
      X.lock(); calm(); zz.remove(); zl.remove(); G.sfx('pop'); await X.stand(-3.6, 3.2, 'garage', 2.3); for (const k of [.5, .9]) { S.boing(); sheet.sq = 1; await sheet.move(cq.x - k, 0, cq.z + k, 260); await sheet.move(cq.x, 0, cq.z, 200); }
      S.magic(); const tq = { x: tho.x, z: tho.z }; G.burst(innerWidth / 2, innerHeight * .45);
      await X.both(T.tada, async () => { bg(sheet.grow(.5, 1000)); bg(m.tween(1000, u => { sheet.yaw = CY + u * 5; })); await sheet.move(tq.x, 2.2, tq.z, 1000, 4.5); sheet.look(ghost); sheet.s = 1; sheet.y = 0; sheet.yaw = .4; sheet.anim = 'shake'; tho.hidden = true; m.clean(() => { tho.hidden = false; }); await m.nap(300); car.paint({}, { sad: 1 }); car.anim = 'idle'; S.sadhonk(); await car.hop(.5, 380); });
      X.pal(-1.6, 4.4); X.cam(-6.2, 0, 14, 'garage', 1.8, .32); S.clunk(); await X.both(T.under, async () => { for (const [x, z] of [[-7.4, -.8], [-10, 0], [-8.8, -1.4]]) { const q = X.at(x, z); await sheet.move(q.x, 0, q.z, 480, .5); } });
      { const q = X.at(-17, 8); S.boing(); tho.hidden = false; bg(sheet.move(q.x, 1, q.z, 1100, 6).then(() => sheet.remove())); } const FT = [[-7.8, 4.2], [0, 4.9], [7.8, 4.2], [7.6, 10.4]], pre = []; X.pal(-6.2, 4.8); X.cam(-.6, 2.6, 17, 'garage', 1.7, .46);
      await X.both(T.gone, async () => { await m.nap(900); for (let i = 0; i < 4; i++) { pre.push(prop(p => XC.feet(p, 'red'), .6 + i * 1.6, .1, 2.4 + i * .8, 'garage', { s: 1.3, ry: 1.1, shadow: false })); S.boing(); await m.nap(330); } });
      pre.forEach(f => f.remove()); let n1 = 0; const lined = []; const LINE = [[-8.6, 9], [-9.4, 11.6], [-9.8, 14.2]];
      await m.collect({ key: 'red-feet', label: 'Find the red footprints', spots: FT.map(a => X.at(...a)), items: [0, 1, 2].map(() => ({ ok: true, build: step('red') })).concat({ ok: false, build: step('blue') }), ask: T.askFeet, explain: T.blueFeet,
        found: async () => { const t = X.at(...LINE[n1++]), f = m.prop(step('red', 1.4, 0), P.x, .1, P.z, { shadow: false, ry: -.25 }); lined.push(f); X.spray(P.x, .6, P.z, 'red', 7, 2); const v = bg(m.say(T.feet)); await f.move(t.x, 0, t.z, 800, 2.6); await v; } });

      // 2. đuổi theo dấu chân bằng xe vàng tới trạm cứu hoả
      const A = C.blocks.garage, F = C.blocks.fire, way = [[A.x - 10, A.z + 16.5], [A.x - 15, south - 1], [roads[0].x, south], [roads[1].x - 3, south], [F.x + 9, F.z + 17], [F.x + 2.5, F.z + 12.6]];
      const trail = m.prop(p => { let left = 0; for (let i = 1; i < way.length; i++) { const [ax, az] = way[i - 1], [bx, bz] = way[i], L = Math.hypot(bx - ax, bz - az); let d = left; for (; d < L; d += 4.6) p.at(ax + (bx - ax) * d / L, 0, az + (bz - az) * d / L, Math.atan2(bx - ax, bz - az), q => XC.feet(q, 'red'), 1.5); left = d - L; } }, 0, .06, 0, { shadow: false });
      X.lock(); X.cam(-6, 11, 19, 'garage', 1.6, .6); await m.say(T.away); X.free();
      { const { c, r } = await buggy(X.at(-3.6, 12), -PI / 2, T.ride); await r; S.honk(); await m.rings(roads, { ry: PI / 2 }); await m.go('fire', { icon: '👣' }); X.lock(); X.hush(c); }

      // 3. xô đỏ hay xô xanh biển
      X.pal(1.2, 9, 'fire'); X.cam(-3, 6, 19, 'fire', 1.7, .42); await X.stand(-1.4, 8, 'fire', PI); C.who('nfire').anim = 'cheer'; await m.say(T.dog, 'nfire'); C.who('nfire').anim = 'idle';
      let bk = null, side = 1; const BZ = 2.1, opt = (k, ok) => ({ ok, k, color: '#fff3dc', build: p => p.at(0, 0, -2.4, 0, bucket(k)) });
      await m.choose({ key: 'red-bucket', label: 'Where is the red bucket?', at: 'fire', gap: 7.4, options: [opt('red', true), opt('blue', false)], ask: T.askBucket, explain: () => { const q = { x: P.x, z: P.z - 2 }; bg(bubbles(q.x, 2, q.z, 6)); return T.blueB; }, after: async () => { side = P.x < F.x ? -1 : 1; } });
      X.lock(); const bx = side * 3.7, bq = X.at(bx, BZ, 'fire'); trail.remove(); lined.forEach(f => f.remove()); bk = m.prop(bucket('red'), bq.x, 0, bq.z, { sr: 1.6 }); X.pal(bx - side * 6.6, 5.6, 'fire'); X.cam(bx - side * 1.6, 3.2, 12.5, 'fire', 1.7, .34); await X.stand(bx - side * 3.8, 5, 'fire', side * 2.3);
      await X.both(T.redB, () => m.tween(1500, u => { bk.g.rotation.z = sin(u * 34) * .13; bk.g.position.y = .14 + Math.abs(sin(u * 17)) * .3; })); bk.g.rotation.z = 0;
      const lid = m.prop(p => { p.cyl(0, 0, 0, 1.3, .14, CREAM, { seg: 20 }); p.ball(0, .2, 0, .24, SUN, { seg: 9 }); }, bq.x, 2, bq.z, { shadow: false }); bk.remove(); bk = m.prop(bucket('red', 1), bq.x, 0, bq.z, { sr: 1.6 });
      const red = X.drop('red', bq.x, bq.z, { hat: helmet, y: .4, s: .7 }), rq = X.at(bx + side * .2, 5, 'fire'); S.boing(); X.spray(bq.x, 2.2, bq.z, 'red', 12, 3.6); const pool = m.prop(p => XC.splat(p, 'red', 1.1), rq.x, .14, rq.z, { shadow: false }); bg(lid.move(bq.x + side * 3, 0, bq.z - 1.5, 900, 5));
      await X.both(T.pop, async () => { bg(red.grow(1.15, 600)); await red.move(rq.x, 0, rq.z, 850, 4.2); await red.squash(.45, 340); red.yaw = -side * .35; red.anim = 'dance'; S.giggle(); }); red.anim = 'idle'; red.yaw = 0; S.giggle(); bg(red.hop(1.2, 500)); await m.say(T.secret, NO);

      // 4. Đỏ cưỡi vòi nước, tung hứng đồ đỏ
      const jx = -2.2, jz = .3, jq = X.at(jx, jz, 'fire'), st = { h: 0 }, hy = m.prop(p => { hydrant(p); jet(st)(p); }, jq.x, 7, jq.z), air = []; let sp = 2.3; X.cam(-1.2, 3, 17, 'fire', 2.9, .34); X.pal(-6.8, 9, 'fire'); bk.remove(); lid.remove(); pool.remove();      // gỡ vũng đỏ kẻo món khác màu nằm ngay trên đó
      await X.stand(2.6, 8.4, 'fire', -2.5); await hy.move(jq.x, 0, jq.z, 500); S.clunk(); await red.move(jq.x, 1.5, jq.z, 700, 3); await red.squash(.6, 240);
      X.free(); X.pal(-6.8, 9, 'fire'); m.shot({ ...X.at(-1.2, 3.4, 'fire'), y: 2.7, yaw: 0, dist: 18, pitch: .38 }); await m.go(X.at(jx + .6, jz + 2.6, 'fire'), { say: T.tap, icon: '✋', r: 1.8 }); X.lock(); X.cam(-1.2, 3, 17, 'fire', 2.9, .34); S.clunk(); S.splash(); await X.stand(-3.2, 5.6, 'fire', 2.8);
      tick(t => { if (!st.on) return; red.y = 1.4 + st.h + sin(t * 4) * .15; air.forEach((a, i) => { const k = t * sp + i * 2 * PI / 3; a.g.position.set(jq.x + cos(k) * 2.5, red.y + 2.1 + sin(k) * 1.5, jq.z + .9); a.g.rotation.z = -k * .6; }); });
      st.on = 1; await X.both(T.jet, async () => { await m.tween(900, u => { st.h = u * 2.7; }); red.anim = 'shake'; S.giggle(); }); red.anim = 'idle';
      const ks = mix(Object.keys(THING)).slice(0, 3), odd = { k: ks.find(k => k !== 'apple'), c: mix(OTHER)[0] };                                                       // món khác màu: cùng hình với một món đỏ
      await m.collect({ key: 'red-things', label: 'Find the red things', at: 'fire', spots: [[-7.8, 5], [2.6, 5.2], [7.8, 4], [5.4, 9]].map(a => X.at(...a, 'fire')), items: ks.map(k => ({ ok: true, k, build: p => THING[k](p, RED) })).concat({ ok: false, ...odd, build: p => THING[odd.k](p, XC.COL[odd.c]) }), shot: { ...X.at(0, 6.4, 'fire'), y: 2.4, yaw: 0, dist: 21, pitch: .52 },
        ask: T.askThing, explain: o => one(o.k, o.c), found: async o => { const a = m.prop(p => p.at(0, -.6, 0, 0, q => THING[o.k](q, RED), .85), P.x, 2.4, P.z, { shadow: false }), v = bg(m.say(one(o.k, 'red'))); await a.move(jq.x, red.y + 2.6, jq.z + .7, 750, 2); air.push(a); S.boing(); await v; } });
      X.lock(); X.pal(-6.8, 3.9, 'fire'); X.cam(-.6, 2.4, 19, 'fire', 4.8, .26); await X.stand(-4, 2.9, 'fire', PI);
      const spy = X.at(3.2, -11.4, 'fire'), may = X.cloud(spy.x, spy.z, { y: 6.6, color: '#8f98b3' }); bg(may.move(spy.x, 10, spy.z, 700)); S.giggle(); sp = 7; bg(m.tween(1500, u => { st.h = 2.7 + u * 1.1; })); await m.say(T.fast, NO); bg(may.move(spy.x, 6.6, spy.z, 400).then(() => may.remove()));       // Mây Con lấp ló, không ai nhắc tới
      const fall = air.splice(0); st.on = 0; S.splash(); bg(m.tween(260, u => { st.h = 3.8 * (1 - u); })); fall.forEach((a, i) => { const q = X.at(1.2 + i * 2.3, 3 + (i % 2) * .8, 'fire'); a.x = a.g.position.x; a.z = a.g.position.z; a.y0 = a.g.position.y; a.g.rotation.z = 0; bg(a.move(q.x, .5, q.z, 700 + i * 120, 1.5).then(() => G.sfx('pop'))); });
      await red.move(P.x, 2.25, P.z, 750, 1.6); S.boing(); bg(red.squash(.35, 420)); P.anim = 'cheer'; await m.say(T.flop); P.anim = 'idle';

      // 5. đưa Đỏ về gara, Đỏ ngồi trên mũi xe
      { X.free(); X.pal(-7.4, 8.4, 'fire'); const at = X.at(2.4, 9.4, 'fire'), { c, r } = await buggy(at, PI / 2, T.home); C.pal.spot = null; await red.move(at.x + 1.35, 1.3, at.z, 700, 2.4); red.on(c.g, 0, 1.32, 1.3); red.s = .95; await r; S.honk(); hy.remove(); fall.forEach(a => a.remove());
        const mac0 = X.at(6, -1.6); st.mac = X.actor(machine(), mac0.x, mac0.z, { sr: 1.9 }); await m.rings(roads.slice().reverse(), { ry: PI / 2 }); await m.go('garage', { icon: '🏠' }); X.lock(); const q = X.at(3.4, 3.2); red.down(c.g.position.x, 1.3, c.g.position.z); red.s = 1; X.hush(c); X.pal(-5, 3.2); X.cam(2.2, .8, 16, 'garage', 1.8, .34); bg(X.stand(-2.4, 4.2, 'garage', 2.3)); await red.move(q.x, 0, q.z, 900, 2.5); }
      const mac = st.mac, mq = X.at(6, -1.6); await m.nap(300); S.boing(); await red.move(mq.x, 3.95, mq.z, 950, 3.4); await red.squash(.5, 260); await X.both(T.dive, async () => { S.splash(); bg(red.grow(.25, 500)); await red.move(mq.x, 2.6, mq.z, 500); red.g.visible = false; X.spray(mq.x, 4, mq.z, 'red', 8, 1.8); mac.look(machine(RED)); await mac.squash(1.25, 420); });

      // 6. bấm nút: đỏ thì bùm, xanh biển thì phì bong bóng
      const br = { down: 0 }, bb = { down: 0 };
      await m.choose({ key: 'red-button', label: 'Press the red button', gap: 7.4, options: [{ ok: true, color: RED, build: button(RED, br) }, { ok: false, color: BLUE, build: button(BLUE, bb) }], ask: T.askButton, explain: () => { bb.down = 1; const q = X.at(3.4, -1); S.boing(); bg(mac.squash(1.3, 500)); bg(bubbles(q.x, 1.7, q.z, 10)); return T.blueP; }, after: async () => { br.down = 1; S.clunk(); } });
      X.lock(); X.pal(-5.4, 7); X.cam(2.2, .4, 16, 'garage', 2.2, .32); bg(X.stand(-3, 5.4, 'garage', 2.6)); mac.look(machine(RED, { puff: 1 })); mac.anim = 'shake'; await X.both(T.redP, async () => { for (const k of [1.08, 1.16, 1.24]) { S.clunk(); await mac.grow(k, 420); } });
      mac.anim = 'idle'; mac.look(machine()); bg(mac.grow(1, 200)); S.thunder(); red.look(p => XC.drop(p, 'red')); red.x = X.at(3.4, 0).x; red.y = 1; red.z = mq.z; red.s = .9; red.g.visible = true; red.yaw = -PI / 2; S.splash(); X.spray(red.x, 1.6, red.z, 'red', 12, 3);
      const sayB = bg(m.say(T.boom)); bg(m.tween(750, u => { red.yaw = -PI / 2 + u * 9; })); await red.move(cq.x, 1.6, cq.z, 750, 2.2); red.g.visible = false; G.burst(innerWidth / 2, innerHeight * .45); car.paint(XC.first(1), {}); X.spray(cq.x, 2, cq.z, 'red', 16, 5); S.magic(); bg(car.squash(.6, 420));
      const blots = [[-2.8, 2.2, .9], [2.6, 2.6, 1.1], [-4.4, -.4, .6], [.4, 4, .55]].map(([x, z, r]) => prop(p => XC.splat(p, 'red', r), x, .12, z, 'garage', { shadow: false }));
      const ear = new C.Paint(); earPaint(ear); const em = ear.mesh(); tho.v.J.head.add(em); m.clean(() => { em.removeFromParent(); em.traverse(k => k.geometry && k.geometry.dispose()); }); await sayB;
      X.cam(-.6, .8, 14, 'garage', 1.6, .3); car.anim = 'dance'; X.love(cq.x + 1.8, 2.6, cq.z + 1); S.honk(); await m.nap(800); S.honk(); await m.nap(700); car.anim = 'idle';
      { const q = X.at(-9, -.2); X.cam(-9.4, -2.2, 8, 'garage', 2.2, .24); await m.npcTo('ngarage', q.x, q.z, 6); tho.anim = 'cheer'; G.sfx('pop'); S.giggle(); await m.say(T.ears, NO); tho.anim = 'idle'; }

      // 7. lái thử một vòng sân
      blots.forEach(b => bg(m.tween(500, u => b.g.scale.setScalar(Math.max(.01, 1 - u))).then(() => b.remove()))); mac.remove(); car.remove(); X.free(); C.trailTo(null); { const c = await X.ride(1, cq, CY, T.drive); await m.rings([X.at(7, 8), X.at(0, 11.5), X.at(-7, 8)], { r: 3.2, ry: .001 }); X.lock(); X.hush(c); }
      const c2 = X.car(XC.first(1), X.at(-.6, .8).x, X.at(0, .8).z, { ry: .5 }), hq = X.at(2.1, -9.6), sky = X.cloud(hq.x, hq.z, { y: 4.4, s: 1.1, color: '#8f98b3' }); X.pal(-7.2, 3.8); X.cam(.6, .6, 18, 'garage', 4, .22); await X.stand(-4.6, 3, 'garage', 2.6);
      S.giggle(); bg(sky.move(hq.x, 7.7, hq.z, 1300)); await m.say(T.peek); S.honk(); bg(c2.hop(.8, 400)); await m.say(T.cloud); G.sfx('pop'); await sky.move(hq.x, 4.4, hq.z, 420); sky.remove();
      X.cam(1.6, 5, 17, 'garage', 1.5, .5); P.yaw = 1.2; await X.both(T.next, async () => { for (let i = 0; i < 6; i++) { prop(p => { p.at(0, -.02, -.02, 0, q => XC.feet(q, '#d98a00'), 1.16); p.at(0, .03, 0, 0, q => XC.feet(q, 'yellow')); }, 3 + i * 1.75, .12, 7 + (i % 2) * .7, 'garage', { s: 1.25, ry: PI / 2, shadow: false }); S.boing(); await m.nap(260); } });
    },
    lines: () => [...Object.values(T), ...Object.keys(THING).flatMap(k => ['red', ...OTHER].map(c => one(k, c)))] });
})();

