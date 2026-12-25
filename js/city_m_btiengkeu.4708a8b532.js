// Nhiệm vụ Bean: Đôi tai thám tử. Các bạn thú trốn sau đống rơm; con đội tai thỏ, nghe moo, quack, baa, oink để tìm. Vịt với cừu nhảy cả lên đầu con, còn bác Bò Rơm… cũng trốn luôn!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', HAY = '#f7cf57', HAY2 = '#e3ae3a', HAY3 = '#ffe48f', ORANGE = '#ff9a2e', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- bạn thú: đầu to, cao khoảng 2.7, mặt quay về nam, vẽ quanh gốc
  const eyes = (p, y, z, dx, r = .14) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 9, sy: 1.15 }); p.ball(s * dx + .05, y + .06, z + r * .8, r * .38, '#ffffff', { seg: 6 }); } };
  const cheeks = (p, y, z, dx) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .14, '#ff8fa8', { seg: 7, sz: .45 }); };
  const body = (p, c, belly, foot) => { for (const s of [-1, 1]) for (const z of [-.38, .36]) { p.cyl(s * .38, .18, z, .2, .5, c, { seg: 8 }); p.cyl(s * .38, 0, z, .23, .22, foot, { seg: 8 }); } p.ball(0, .95, -.08, .72, c, { seg: 14, sz: 1.15 }); p.ball(0, .88, .34, .46, belly, { seg: 10 }); };
  const HEAD = {                                                       // vẽ quanh tâm đầu
    cow(p) {
      const W = '#ffffff', B = '#4d3a3a'; p.ball(0, 0, 0, .78, W, { seg: 16 }); p.ball(.36, .24, .3, .47, B, { seg: 10 }); p.ball(-.3, .5, -.2, .42, B, { seg: 9 });
      for (const s of [-1, 1]) { p.ball(s * .95, .2, -.05, .33, s > 0 ? B : W, { seg: 9, sy: .55, sz: .5, rz: s * .2 }); p.ball(s * .97, .19, .07, .2, '#ffb3c4', { seg: 7, sy: .5, sz: .4, rz: s * .2 }); p.cone(s * .4, .62, 0, .16, .55, '#f3dca6', { seg: 8, rz: -s * .35 }); p.ball(s * .28, .16, .66, .22, W, { seg: 9, sz: .6 }); p.ball(s * .18, -.24, 1.07, .075, '#b4516b', { seg: 6 }); }
      p.ball(0, -.3, .58, .52, '#ffb3c4', { seg: 12, sy: .72 }); eyes(p, .18, .8, .28, .13); p.box(0, -.52, 1, .3, .05, .05, '#a8434f');
    },
    duck(p) {
      const Y = '#ffd72e'; p.ball(0, 0, 0, .74, Y, { seg: 16 }); for (let i = -1; i < 2; i++) p.ball(i * .14, .8, -.05, .13, Y, { seg: 7, sy: 2, rz: -i * .5 });
      p.ball(0, -.1, .78, .42, ORANGE, { seg: 12, sy: .3, sz: 1.05 }); p.ball(0, -.24, .7, .34, '#e87a1c', { seg: 10, sy: .28 }); eyes(p, .2, .64, .3); cheeks(p, -.14, .58, .5);
    },
    sheep(p) {
      const W = '#ffffff', F = '#4a4358'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a) * .72, .1 + sin(a) * .68, -.1, .34, i % 2 ? W : '#efeaf6', { seg: 8 }); } p.ball(0, .1, -.3, .8, W, { seg: 12 });
      for (const s of [-1, 1]) p.ball(s * .92, -.05, .1, .32, F, { seg: 9, sy: .5, sz: .5, rz: -s * .45 }); p.ball(0, -.08, .22, .6, F, { seg: 14, sy: 1.08 }); for (const [x, y] of [[-.28, .58], [0, .68], [.28, .58]]) p.ball(x, y, .42, .28, W, { seg: 8 });
      for (const s of [-1, 1]) { p.ball(s * .23, .1, .72, .19, '#ffffff', { seg: 9, sz: .6 }); p.ball(s * .22, .1, .83, .1, INK, { seg: 8 }); } cheeks(p, -.18, .68, .38); p.ball(0, -.2, .82, .1, '#ff9fb2', { seg: 7, sy: .7 }); p.box(0, -.42, .76, .24, .05, .05, '#ffb3c4');
    },
    pig(p) {
      const P = '#ff9dbd', D = '#f56f9c'; p.ball(0, 0, 0, .78, P, { seg: 16 }); for (const s of [-1, 1]) { p.cone(s * .46, .5, .08, .28, .5, D, { seg: 5, rz: -s * .4, rx: .25 }); }
      p.cyl(0, -.1, .62, .36, .36, D, { seg: 14, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(s * .13, -.1, .99, .085, '#9c2f58', { seg: 7, sy: 1.4, sz: .5 }); eyes(p, .24, .68, .32); cheeks(p, -.16, .64, .54); p.box(0, -.54, .62, .3, .05, .05, '#a83a60');
    },
    cat(p) {
      const O = '#9aa0b5'; p.ball(0, 0, 0, .76, O, { seg: 16, sy: .94 }); for (const s of [-1, 1]) { p.cone(s * .46, .42, 0, .3, .66, O, { seg: 4, rz: -s * .25 }); p.cone(s * .46, .48, .1, .16, .42, '#ffb3c4', { seg: 4, rz: -s * .25 }); p.ball(s * .15, -.22, .68, .22, '#ffffff', { seg: 9, sy: .8 }); for (const k of [0, 1]) p.box(s * .66, -.2 + k * .14, .62, .5, .04, .04, INK, { rz: s * (k * .3 - .1) }); }
      p.ball(0, -.08, .84, .1, '#ff7f9f', { seg: 7, sy: .7 }); eyes(p, .16, .66, .3); for (let i = -1; i < 2; i++) p.box(i * .17, .5, .48, .07, .26, .1, '#6d7288', { rx: -.7 });
    },
    dog(p) {
      const T = '#c98a4b', K = '#7a4a28'; p.ball(0, 0, 0, .76, T, { seg: 16 }); for (const s of [-1, 1]) p.ball(s * .76, -.05, .05, .27, K, { seg: 10, sy: 2, sz: .7, rz: s * .22 }); p.ball(.3, .22, .42, .36, '#fff3df', { seg: 9, sz: .8 }); p.ball(0, -.22, .54, .42, '#fff3df', { seg: 11, sy: .78 }); p.ball(0, -.06, .95, .16, INK, { seg: 8, sy: .75 }); eyes(p, .2, .7, .3); p.ball(0, -.54, .72, .17, '#ff6f8f', { seg: 8, sy: 1.2, sz: .5 });
    },
    frog(p) {
      const V = '#5cc83c'; p.ball(0, -.08, 0, .84, V, { seg: 16, sy: .8 }); for (const s of [-1, 1]) { p.ball(s * .44, .54, .12, .34, V, { seg: 10 }); p.ball(s * .44, .58, .3, .25, '#ffffff', { seg: 10 }); p.ball(s * .44, .58, .49, .13, INK, { seg: 8 }); } p.box(0, -.28, .76, .8, .07, .07, '#a8434f'); cheeks(p, -.12, .66, .58);
    },
  };
  const COAT = { cow: ['#ffffff', '#ffe3ea', '#6b4a35'], sheep: ['#ffffff', '#ffffff', '#4a4358'], pig: ['#ff9dbd', '#ffd0df', '#f56f9c'], cat: ['#9aa0b5', '#ffffff', '#ffffff'], dog: ['#c98a4b', '#fff3df', '#fff3df'], frog: ['#5cc83c', '#dff7b8', '#4aae2e'] };
  const beast = (p, k, wig) => {
    if (k === 'duck') { const Y = '#ffd72e'; for (const s of [-1, 1]) { p.ball(s * .3, .1, .22, .28, ORANGE, { seg: 8, sy: .4, sz: 1.35 }); p.ball(s * .72, .85, -.05, .4, '#ffc400', { seg: 9, sx: .5, sy: .7, sz: 1.1, rz: s * .3 }); } p.ball(0, .78, -.05, .72, Y, { seg: 14, sy: .88, sz: 1.12 }); p.cone(0, .9, -.75, .3, .55, Y, { seg: 7, rx: -.9 }); p.ball(0, .74, .3, .48, '#fff0a0', { seg: 10 }); }
    else {
      body(p, ...COAT[k]);
      if (k === 'cow') { p.ball(-.5, 1.15, -.25, .38, '#4d3a3a', { seg: 8 }); p.ball(.52, .85, -.4, .32, '#4d3a3a', { seg: 8 }); p.ball(0, 1.05, .8, .17, '#ffb800', { seg: 9 }); }
      if (k === 'sheep') for (let i = 0; i < 18; i++) { const h = -.7 + i * .085, a = i * 2.4, r = Math.sqrt(1 - h * h * .8) * .72; p.ball(cos(a) * r, .98 + h * .62, -.1 + sin(a) * r * 1.1, .3, i % 2 ? '#ffffff' : '#efeaf6', { seg: 7 }); }
      if (k === 'pig') for (let i = 0; i < 5; i++) p.ball(sin(i * 1.5) * .12, 1.05 + i * .04, -.92 - i * .08, .08, '#f56f9c', { seg: 6 });
    }
    p.at(0, k === 'duck' ? 1.72 : 1.95, .22, 0, q => { HEAD[k](q); if (wig) q.at(0, .52, -.02, 0, wigOf); });
  };

  // ---------- rơm
  const straw = (p, x, y, z, a, tilt, h, c) => p.cone(x, y, z, .1, h, c, { seg: 4, rz: -cos(a) * tilt, rx: sin(a) * tilt });
  const mound = (p, r, h) => {                                         // cây rơm: thân loe, chóp tròn, cọng rơm phủ từng lớp rủ xuống
    p.cyl(0, 0, 0, r, h * .66, HAY2, { seg: 18, r2: r * .84, top: HAY }); p.ball(0, h * .62, 0, r * .85, HAY, { seg: 16, ry2: h * .36, top: HAY3 });
    const C4 = ['#d99a2b', HAY3, HAY, '#c98a24', '#ffd968'];
    for (let j = 0; j < 4; j++) for (let i = 0, n = 17 - j * 2; i < n; i++) { const a = (i + j * .5) * 2 * PI / n, y = h * [.42, .66, .84, .98][j], q = r * [.93, .87, .68, .36][j], t = [.14, .3, .75, 1.15][j]; p.cone(cos(a) * q, y, sin(a) * q, .17, h * .36, C4[(i * 2 + j) % 5], { seg: 4, rz: PI + cos(a) * t, rx: -sin(a) * t }); }
    for (let i = 0, n = 18; i < n; i++) { const a = i * 2 * PI / n; straw(p, cos(a) * r * .92, .02, sin(a) * r * .92, a, 1.1, .5, C4[i % 5]); } for (let i = 0; i < 6; i++) straw(p, cos(i) * .12, h * .93, sin(i) * .12, i * 1.05, .5, h * .2 + .15, C4[i % 5]);
  };
  const wigOf = p => { p.ball(0, 0, -.06, .7, HAY, { seg: 12, sy: .5 }); for (let j = 0; j < 3; j++) for (let i = 0, n = [12, 9, 5][j]; i < n; i++) { const a = i * 2 * PI / n + j * .5; straw(p, cos(a) * [.55, .38, .12][j], [.02, .2, .3][j], sin(a) * [.5, .36, .12][j], a, [1.35, .8, .3][j], .6, [HAY2, HAY3, HAY][(i + j) % 3]); } };
  const whisk = p => { for (let i = 0; i < 5; i++) straw(p, 0, 0, 0, i * 1.3, .9, .75, [HAY, HAY2, HAY3][i % 3]); };
  const ears = p => { p.ring(0, -.12, 0, .56, .08, '#ff6fa3', { rx: PI / 2, seg: 18 }); for (const s of [-1, 1]) { p.ball(s * .36, .85, 0, .3, '#ffffff', { seg: 12, sy: 3, sz: .6, rz: -s * .16 }); p.ball(s * .36, .85, .11, .18, '#ff9cc0', { seg: 10, sy: 3.7, sz: .6, rz: -s * .16 }); } };
  const hat = p => { p.cyl(0, 0, 0, 1.3, .1, '#ffe9a8', { seg: 20 }); p.ball(0, .1, 0, .72, '#ffe9a8', { seg: 14, sy: .95 }); p.cyl(0, .1, 0, .75, .24, '#e8413a', { seg: 16 }); };
  const boot = p => { p.soft(0, 0, .15, .62, .42, 1.1, '#3f9a45', { b: .18 }); p.cyl(0, .2, -.2, .3, .75, '#3f9a45', { seg: 10 }); p.cyl(0, .86, -.2, .34, .14, '#e8413a', { seg: 10 }); };

  // ---------- tiếng kêu tự tạo
  const n1 = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, later = (ms, ...a) => setTimeout(() => n1(...a), ms);
  const SND = {
    cow: () => { n1(150, .9, 'sawtooth', .14, 112); n1(226, .85, 'triangle', .1, 168); }, duck: () => { for (const t of [0, 210]) later(t, 640, .15, 'square', .07, 360); },
    sheep: () => { for (let i = 0; i < 8; i++) later(i * 85, i % 2 ? 400 : 450, .1, 'sawtooth', .09, 370); }, pig: () => { for (const t of [0, 260]) { later(t, 210, .11, 'sawtooth', .13, 390); later(t + 110, 390, .1, 'sawtooth', .1, 180); } },
  };
  const NOT = { cat: EN('A cat.'), dog: EN('A dog.'), frog: EN('A frog.') };
  const T = {
    moo2: EN('Moo! Moo!'), whoM: EN('Who says moo?'), cow: EN('The cow says moo!'), quack2: EN('Quack! Quack!'), ducks: EN('Find the ducks!'), quack: EN('Quack!'),
    go: 'Ơ, ai kêu ở sân trường kìa? Mình tới xem nhé!', baa2: EN('Baa! Baa!'), whoB: EN('Who says baa?'), sheep: EN('The sheep says baa!'), top: 'Úi! Cừu nhảy lên đầu con rồi! Mình về nông trại nhé!',
    oink2: EN('Oink! Oink!'), pigs: EN('Find the pigs!'), oink: EN('Oink!'), lost: 'Ơ, bác Bò Rơm trốn đâu mất rồi?', wig: 'Hắt xì! Ha ha, ai cũng có tóc rơm rồi!', all: EN('Moo! Quack! Baa! Oink!'),
  };

  C.mission({ id: 'btiengkeu', kid: 'bean', area: 'en', skill: 'en.be_convat', title: 'Đôi tai thám tử', icon: '👂', giver: 'nfarm', levels: 1, total: 4,
    story: h => [`${h} ơi, các bạn thú trốn tìm hết rồi!`, 'Con đội tai thỏ, nghe tiếng kêu rồi tìm nhé?'], end: 'Thám tử nghe giỏi quá! Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, F = C.blocks.farm, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z }), put = (f, x, z, o, y = 0) => { const q = at(x, z); return m.prop(f, q.x, y, q.z, o); };
      const bot = () => C.auto && C.auto !== 'walk', stand = async (x, z) => { const q = at(x, z); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; };
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, cam = (x, z, dist, y = 2, pitch = .42) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch });
      const boss = C.who('nfarm'), home = { x: boss.x, z: boss.z, yaw: boss.yaw }; let face = false; m.clean(() => { bum(null); boss.hidden = false; Object.assign(boss, home); });
      // bạn nào tìm được thì nhún nhảy; tai và chồng thú trên đầu lắc lư; đang nghe thì tai vẫy
      const pals = []; let hear = 0, tall = 0;
      const tick = t => { if (face) boss.yaw = 0; pals.forEach((r, i) => { if (r.busy) return; const u = r.hop > t ? 1.3 : .28; r.g.position.y = .14 + Math.abs(sin(t * (r.hop > t ? 9 : 3.2) + i)) * u; r.g.rotation.y = sin(t * 1.6 + i) * .25; }); if (P.held) P.held.rotation.z = hear > t ? sin(t * 22) * .16 : sin(t * 3.4) * .035 * tall; };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const call = async (k, s) => { SND[k](); hear = C.now + 1.3; await m.nap(650); await m.say(s, 'ai'); };
      const burst = (x, z, n = 9, R = 3.2) => { G.sfx('pop'); for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, r = m.prop(whisk, x, 1, z, { shadow: false }); r.move(x + cos(a) * R, 0, z + sin(a) * R * .8, 750, 2.6).then(() => r.remove()).catch(() => {}); } };
      const tower = (n, sheep) => { tall = n + (sheep ? 2 : 0); m.carry({ build: p => { ears(p); for (let i = 0; i < n; i++) p.at(0, .12 + i * .95, 0, (i % 2 ? -1 : 1) * .25, q => beast(q, 'duck'), .5); if (sheep) p.at(0, .12 + n * .95, 0, 0, q => beast(q, 'sheep'), .68); } }); };

      // chỗ trốn: bạn thú nhấp nhô sau đống rơm; chọn xong thì rơm tung, bạn thú nhảy ra
      const hide = (k, ok) => {
        const o = { ok, k, y: 2 }, e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = '165px'; o.dom = e; const ph = Math.random() * 3; let up = 0, s = 1, h = 1;
        o.build = p => {
          p.part(0, 0, -3.3, q => q.at(0, 0, 0, 0, w => beast(w, k), 1.2), (g, t) => { up += ((o.pop ? 1 : 0) - up) * .2; s += ((o.out ? 0 : 1) - s) * .2; g.scale.setScalar(Math.max(.001, o.fly ? .001 : s)); g.position.y = (1 - up) * (.38 + sin(t * 2.3 + ph) * .24) + up * (.15 + Math.abs(sin(t * 6)) * .8); g.position.z = -3.3 + up * .9; g.rotation.z = (1 - up) * sin(t * 1.7 + ph) * .12; });
          p.part(0, 0, -1.75, q => mound(q, 1.75, 2.1), (g, t) => { h += ((o.pop ? 0 : 1) - h) * .3; g.scale.setScalar(Math.max(.001, h)); g.rotation.z = sin(t * 9 + ph) * .025; });
        }; return o;
      };
      const reveal = (o, c = P) => { o.pop = true; burst(c.x, c.z - 1.8); };
      // bước sang bên để không che bạn thú vừa nhảy ra; trả về giữa bệ
      const aside = async b => { const sd = P.x < b.x ? 1 : -1, c = { x: b.x - sd * 3.7, z: b.z + 4.5 }, x = c.x + sd * 2.5, z = c.z + .5; bum({ x: c.x - sd * 3, z: c.z + .3 }); if (bot()) C.tp(x, z); else await m.walk(x, z); P.yaw = 0; return c; };
      const who = (k, key, label, say, o) => m.choose({ key, label, gap: 7.4, ...o, shot: { dist: 16, pitch: .44, y: 2.5 }, options: [hide(k, true), hide(o.no, false)], ask: () => call(k, say), explain: async x => { reveal(x); await m.say(NOT[x.k], 'ai'); x.out = true; } });
      const [x1, x2, x3] = G.shuffle(Object.keys(NOT));

      // 0. đội đôi tai thỏ
      const stump = put(p => { p.soft(0, 0, 0, 1.9, 1, 1.2, HAY, { b: .15, top: HAY3 }); for (const s of [-1, 1]) p.box(s * .5, -.01, 0, .12, 1.04, 1.24, '#e8413a'); p.part(0, 1.25, 0, q => q.at(0, 0, 0, 0, ears, 1.15), (g, t) => { g.rotation.y = sin(t * 2) * .5; g.position.y = 1.35 + Math.abs(sin(t * 3)) * .3; }); }, 3.5, 7);
      await m.go({ x: stump.x, z: stump.z }, { icon: '👂', r: 2.6 }); stump.remove(); tower(0); hear = C.now + 1; G.sfx('star');

      // 1. moo: ai trốn sau đống rơm?
      await who('cow', 'who-moo', 'Who says moo?', [T.moo2, T.whoM], { no: x1, after: async x => { lock(); const c = await aside(F); m.shot({ x: c.x, z: c.z - 1, y: 1.9, yaw: 0, dist: 13, pitch: .36 }); reveal(x, c); SND.cow(); await m.nap(500); await m.say(T.cow, 'ai'); } });
      pals.push(put(p => beast(p, 'cow'), -7, -.3, { s: 1.15 }));

      // 2. quack: nhặt vịt, vịt xếp chồng trên đầu con
      const nest = k => ({ k, build: p => { p.part(0, .3, -.1, q => q.at(0, 0, 0, 0, w => beast(w, k), .95), (g, t) => { g.position.y = .25 + Math.abs(sin(t * 2.6 + g.id)) * .45; g.rotation.y = sin(t * 1.7 + g.id) * .3; }); p.at(0, 0, .35, 0, q => mound(q, 1.15, 1.1)); } });
      let n = 0;
      await m.collect({ key: 'find-ducks', label: 'Find the ducks', items: [0, 1, 2].map(() => ({ ok: true, ...nest('duck') })).concat({ ok: false, ...nest(x2) }), ask: () => call('duck', [T.quack2, T.ducks]), explain: o => m.say(NOT[o.k], 'ai'), found: async () => { burst(P.x, P.z, 6, 2.2); tower(++n); P.anim = 'cheer'; SND.duck(); await m.say(T.quack, 'ai'); P.anim = 'idle'; } });

      // 3. baa ở sân trường: cừu nhảy lên đỉnh chồng vịt
      await m.go('school', { say: T.go, icon: '👂' });
      await who('sheep', 'who-baa', 'Who says baa?', [T.baa2, T.whoB], { at: 'school', no: x3, after: async x => {
        lock(); const c = await aside(C.blocks.school); m.shot({ x: c.x, z: c.z - .6, y: 3.1, yaw: 0, dist: 16, pitch: .28 }); reveal(x, c); SND.sheep(); await m.nap(500); await m.say(T.sheep, 'ai');
        x.fly = true; const s = m.prop(p => beast(p, 'sheep'), c.x, .2, c.z - 2.4, { s: 1.2, shadow: false }); await Promise.all([s.move(P.x, 5.3, P.z, 800, 2.2), m.tween(800, u => s.g.scale.setScalar(1.2 - .52 * u))]); s.remove(); tower(3, true); SND.sheep(); await m.say(T.top);
      } });

      // 4. về nông trại, cả chồng nhảy xuống; oink: tìm heo
      await m.go('farm', { icon: '🐷' }); lock(); bum(at(4, 12)); cam(0, 3, 20); tower(0);
      const row = [['duck', -4.4, -.5, .72, 2.6], ['duck', -3.1, .1, .72, 3.5], ['duck', -1.8, -.5, .72, 4.4], ['sheep', 1.6, -.3, 1.1, 5.4]].map(([k, x, z, s, y]) => { const r = m.prop(p => beast(p, k), P.x, y, P.z, { s }), q = at(x, z); r.busy = true; pals.push(r); return r.move(q.x, 0, q.z, 900, 2).then(() => { r.busy = false; }); }); await Promise.all(row); G.sfx('pop');
      let g = 0;
      await m.collect({ key: 'find-pigs', label: 'Find the pigs', items: [0, 1].map(() => ({ ok: true, ...nest('pig') })).concat({ ok: false, ...nest(pick([x1, x3])) }), ask: () => call('pig', [T.oink2, T.pigs]), explain: o => m.say(NOT[o.k], 'ai'),
        found: async () => { burst(P.x, P.z, 6, 2.2); const q = at(4.4 + g++ * 2.5, -.3), r = m.prop(p => beast(p, 'pig'), P.x, .3, P.z - .8, { s: 1 }); r.busy = true; pals.push(r); SND.pig(); await Promise.all([m.say(T.oink, 'ai'), r.move(q.x, 0, q.z, 1000, 3.5)]); r.busy = false; } });

      // kết: bác Bò Rơm cũng trốn trong đống rơm to, hắt xì một cái, ai cũng có tóc rơm
      lock(); boss.hidden = true; const b = at(0, 3); boss.x = b.x; boss.z = b.z; const big = m.prop(p => { mound(p, 2.3, 3.4); p.at(0, 3.25, 0, 0, hat, 1.05); for (const s of [-1, 1]) p.at(s * .75, .05, 2.1, s * .35, boot); }, b.x, 0, b.z, { sr: 2 }); bum(at(4.4, 8.6)); cam(0, 3, 19, 2.2); await stand(-1.8, 9.4); P.yaw = PI; await m.say(T.lost, 'ai');
      let on = true; const wob = t => { if (on) { big.g.rotation.z = sin(t * 8) * .05; } }; C.W.ticks.add(wob); m.clean(() => C.W.ticks.delete(wob)); while (P.frozen) C.freeze(false); cam(0, 4.5, 19, 2.2); SND.cow(); await m.go({ x: b.x, z: b.z }, { say: T.moo2, r: 4.2, icon: '👂' });
      lock(); bum(at(4.4, 6.6)); await stand(-3.4, 6.2); P.yaw = .3; cam(0, 1.8, 17, 2.2, .34); on = false; await m.tween(900, u => { big.g.scale.set(1 + .22 * u, 1 - .25 * u, 1 + .22 * u); }); await m.tween(160, u => big.g.scale.set(1.22 - .3 * u, .75 + .6 * u, 1.22 - .3 * u));
      big.remove(); if (G.BK && G.BK.noise) G.BK.noise(.45, 1800, .3); burst(b.x, b.z, 16, 6); burst(b.x, b.z, 10, 3.5); boss.hidden = false; face = true; boss.anim = 'cheer'; P.anim = 'cheer';
      const KS = ['cow', 'duck', 'duck', 'duck', 'sheep', 'pig', 'pig'], old = pals.splice(0); old.forEach((r, i) => { pals.push(m.prop(p => beast(p, KS[i], true), r.x, 0, r.z, { s: r.g.scale.x })); r.remove(); }); tall = 0; m.carry({ build: p => p.at(0, -.2, 0, 0, wigOf, 1.15) }); m.prop(p => p.at(0, 0, 0, 0, wigOf, 1.05), b.x, 3.05, b.z, { shadow: false });
      G.sfx('win'); await m.say(T.wig); boss.anim = 'idle'; P.anim = 'idle'; cam(0, 1.4, 17.5, 2.2, .32);
      const sing = m.say(T.all, 'ai'); sing.catch(() => {}); for (const [k, a, z] of [['cow', 0, 1], ['duck', 1, 4], ['sheep', 4, 5], ['pig', 5, 7]]) { SND[k](); pals.slice(a, z).forEach(r => { r.hop = C.now + .7; }); await m.nap(650); } await sing; pals.forEach(r => { r.hop = C.now + 9; }); G.burst(innerWidth / 2, innerHeight * .4);
    },
    lines: () => [...Object.values(T), ...Object.values(NOT)] });
})();


// Nhiệm vụ Bean: Y tá ru ngủ. Gấu to, gấu nhỏ tới giờ ngủ trưa: chọn giường to, giường nhỏ; tiếng ngáy bí ẩn thổi gối bay tới tận chợ,
// con đội chồng gối về thì hai bạn đã đổi giường cho nhau, và… hoá ra ai mới là người ngáy to nhất thế nhỉ?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', WHITE = '#ffffff', PINK = '#ff8fab', TILT = -1.05, BIG = 2.3, SMALL = 1.05, pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- hình vẽ. Gấu và giường cùng một kiểu, chỉ khác cỡ. Gấu gốc ở chân, mặt quay về nam, cao 2.9 tính cả mũ
  const bear = (p, st, top, trim) => {
    const F = '#b8743f', F2 = '#f5d3a4';
    for (const s of [-1, 1]) {
      p.ball(s * .33, .42, 0, .34, top, { seg: 12, sy: 1.2 }); p.ball(s * .35, .17, .16, .31, F, { seg: 12, sy: .7, sz: 1.25 }); p.ball(s * .35, .18, .5, .17, F2, { seg: 8, sz: .4 });
      p.ball(s * .72, 1.02, .16, .25, top, { seg: 10, sy: 1.6, rz: s * .55 }); p.ball(s * .92, .72, .28, .23, F, { seg: 10 });
    }
    p.part(0, .98, 0, q => { q.ball(0, 0, 0, .68, top, { seg: 18, sy: 1.02, sz: .92 }); for (const y of [.25, 0, -.25]) q.ball(0, y, .6 - Math.abs(y) * .16, .075, trim, { seg: 7 }); q.cyl(0, .46, 0, .5, .14, trim, { seg: 16, r2: .42 }); }, g => { const k = st.puff || 0; g.scale.set(1 + k * .35, 1 + k * .12, 1 + k * .75); });
    p.ball(0, 1.95, .02, .66, F, { seg: 20, sy: .93 }); for (const s of [-1, 1]) { p.ball(s * .53, 2.36, -.04, .25, F, { seg: 12, sz: .6 }); p.ball(s * .53, 2.36, .09, .15, F2, { seg: 9, sz: .5 }); p.ball(s * .43, 1.77, .48, .12, '#ff9b9b', { seg: 8, sz: .5 }); }
    p.ball(0, 1.76, .5, .29, F2, { seg: 14, sy: .78 }); p.ball(0, 1.87, .76, .1, INK, { seg: 9, sy: .75 });
    p.part(0, 1.98, .58, q => { for (const s of [-1, 1]) { q.ball(s * .24, .04, 0, .1, INK, { seg: 10 }); q.ball(s * .24 + .03, .08, .08, .036, WHITE, { seg: 6 }); } }, g => { g.visible = !st.sleep; });
    p.part(0, 1.98, .6, q => { for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) q.ball(s * .24 + i * .038, -.03 + i * i * .009, .02 - Math.abs(i) * .008, .032, INK, { seg: 6 }); }, g => { g.visible = !!st.sleep; });
    p.part(0, 1.62, .73, q => q.ball(0, 0, 0, .11, '#a8434f', { seg: 10, sz: .5 }), g => { const k = st.puff || 0; g.scale.set(.7 + k * .9, .35 + k * 1.5, 1); });
    p.cyl(0, 2.36, -.02, .5, .17, trim, { seg: 18, r2: .47 }); p.cyl(0, 2.5, -.02, .45, .42, top, { seg: 16, r2: .2, rz: -.25 }); p.cyl(.1, 2.82, -.02, .24, .4, top, { seg: 12, r2: .05, rz: -1.05 }); p.ball(.52, 3, -.02, .14, trim, { seg: 9 });
  };
  const heart = (p, x, y, z, s, c) => { for (const k of [-1, 1]) p.ball(x + k * .34 * s, y + .2 * s, z, .44 * s, c, { seg: 9, sz: .5 }); p.box(x, y - .55 * s, z, .76 * s, .76 * s, .4 * s, c, { rz: 0, flat: 1 }); };
  // giường: tâm ở gốc, đầu giường phía bắc; rộng 2.2, dài 2.8, mặt nệm cao .62
  const bed = p => {
    const W = '#f0a04b', D = '#d97f2c'; for (const s of [-1, 1]) { p.cyl(s * 1.02, 0, -1.33, .12, 1.75, D, { seg: 10 }); p.ball(s * 1.02, 1.8, -1.33, .17, '#ffd84d', { seg: 10 }); p.cyl(s * 1.02, 0, 1.33, .12, .72, D, { seg: 10 }); p.ball(s * 1.02, .76, 1.33, .16, '#ffd84d', { seg: 10 }); }
    p.soft(0, .5, -1.33, 2, 1.12, .16, W, { b: .07 }); p.soft(0, .16, 1.33, 2, .42, .16, W, { b: .07 }); p.box(0, .2, 0, 2.05, .2, 2.6, D); p.soft(0, .34, 0, 2.04, .3, 2.56, WHITE, { b: .12 }); p.soft(0, .37, .68, 2.12, .3, 1.24, '#ff6f8f', { b: .12 }); p.box(0, .665, .13, 2.06, .02, .2, '#ffd0dc', { flat: 1 });
    for (const [x, z] of [[-.6, .55], [.1, .85], [.65, .5], [-.4, 1.08], [.6, 1.05]]) p.cyl(x, .66, z, .12, .025, '#ffe27a', { seg: 10, flat: 1 });
  };
  const star = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; p.cone(x - sin(a) * r * .3, y + cos(a) * r * .3, z, r * .4, r * .8, c, { seg: 4, rz: a, flat: 1 }); } p.ball(x, y, z, r * .42, c, { seg: 8, sz: .8 }); };
  // gối dựng đứng, gốc ở mép dưới, rộng khoảng 1.5
  const pillow = p => { p.soft(0, 0, 0, 1.72, 1.16, .14, WHITE, { b: .07, flat: 1 }); p.soft(0, .07, 0, 1.54, 1, .44, '#8fd0ff', { b: .2 }); p.ball(0, .57, 0, .62, '#8fd0ff', { seg: 18, sy: .68, sz: .56 }); for (const [x, y, z] of [[-.5, .8, .22], [.5, .8, .22], [-.5, .3, .22], [.5, .3, .22], [0, .57, .33]]) star(p, x, y, z, .15, WHITE); };
  // thỏ bông cao khoảng 2
  const bunny = p => {
    const c = '#cdb4ff', w = '#fff4fb'; for (const s of [-1, 1]) { p.ball(s * .3, .2, .32, .23, c, { seg: 10, sz: 1.5 }); p.ball(s * .3, .22, .64, .13, PINK, { seg: 8, sz: .4 }); p.ball(s * .5, .72, .16, .17, c, { seg: 9, sy: 1.6, rz: s * .7 }); p.ball(s * .22, 1.92, 0, .17, c, { seg: 10, sy: 2.7, sz: .7, rz: -s * .16 }); p.ball(s * .22, 1.92, .08, .1, PINK, { seg: 8, sy: 3.2, sz: .6, rz: -s * .16 }); p.ball(s * .19, 1.3, .43, .075, INK, { seg: 8 }); p.ball(s * .33, 1.13, .36, .09, '#ff9fb2', { seg: 7, sz: .5 }); }
    p.ball(0, .58, 0, .5, c, { seg: 14 }); p.ball(0, .54, .2, .36, w, { seg: 12 }); p.ball(0, 1.22, .02, .48, c, { seg: 16, sy: .92 }); p.ball(0, 1.1, .36, .19, w, { seg: 10, sy: .75 }); p.ball(0, 1.17, .53, .065, PINK, { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .16, .86, .4, .13, '#ffd23f', { seg: 8, sy: .75, sz: .5 }); p.ball(0, .86, .45, .07, '#ff9f43', { seg: 7 });
  };
  const zed = p => { const c = '#6a5af0'; p.box(0, .8, 0, .95, .24, .2, c, { flat: 1 }); p.box(0, 0, 0, .95, .24, .2, c, { flat: 1 }); p.box(-.33, .06, 0, .24, 1.02, .19, c, { rz: -.66, flat: 1 }); };
  const moon = p => { p.ball(0, 0, 0, 2.1, '#ffe27a', { seg: 22, sz: .6 }); for (const s of [-1, 1]) { for (let i = -3; i <= 3; i++) p.ball(s * .75 + i * .11, .1 + i * i * .028, 1.22 - Math.abs(i) * .02, .085, INK, { seg: 6 }); p.ball(s * 1.2, -.45, 1.0, .28, '#ffb27a', { seg: 9, sz: .4 }); } for (let i = -3; i <= 3; i++) p.ball(i * .13, -.6 + i * i * .03, 1.26, .08, INK, { seg: 6 }); star(p, -3.6, .9, 0, .95, '#ffd23f'); star(p, 3.5, 1.3, 0, .8, '#ffd23f'); star(p, -2.7, -1.5, .3, .6, '#fff0a0'); star(p, 2.9, -1.2, .3, .7, '#fff0a0'); };
  const cap = p => { p.cyl(0, 0, 0, .72, .26, WHITE, { seg: 18 }); p.cyl(0, .22, 0, .66, .6, '#5a7bf0', { seg: 16, r2: .38, rz: -.18 }); p.cyl(.1, .74, 0, .42, .65, '#5a7bf0', { seg: 14, r2: .1, rz: -.95 }); p.ball(.8, 1.02, 0, .2, WHITE, { seg: 10 }); star(p, -.1, .52, .56, .34, '#ffd23f'); };

  const T = {
    meet: EN('Big bear! Small bear!'), bed: { big: EN('Find the big bed!'), small: EN('Find the small bed!') }, isBed: { big: EN('A big bed.'), small: EN('A small bed.') }, bb: EN('Big bear, big bed!'), ss: EN('Small bear, small bed!'),
    snore: 'Khò khò! Ai ngáy mà gối bay mất rồi?', car: 'Con lên xe cứu thương nhé.', drive: 'Gối bay tới chợ rồi. Mình đuổi theo nào!', find: EN('Find the big pillows!'), one: EN('A big pillow!'), no: EN('A small pillow.'), back: 'Con đội gối về cho gấu nhé.',
    swap: 'Ơ kìa! Hai bạn đổi giường cho nhau!', where: EN('Find the small bear!'), big: EN('The big bear.'), who: 'Khò! Ai ngáy to thế? Con lại xem nào.', aha: 'Ha ha! Bạn gấu nhỏ xíu ngáy to nhất!', hug: 'Bạn ôm thỏ bông thì ngủ êm ngay.',
    bun: EN('Find the small bunny!'), noBun: EN('A big bunny.'), yes: EN('Small bear, small bunny!'), cap: 'Suỵt! Hai bạn ngủ ngon rồi. Tặng con mũ ngủ!',
  };

  C.mission({ id: 'btolon', kid: 'bean', area: 'so', skill: 'toan.be_sosanh', title: 'Y tá ru ngủ', icon: '😴', giver: 'nhospital', levels: 1, total: 4,
    story: h => [`${h} ơi, tới giờ ngủ trưa rồi!`, 'Con làm y tá, ru hai bạn gấu ngủ nhé?'], end: 'Cám ơn y tá tí hon. Bác cũng buồn ngủ quá!',
    steps: async m => {
      const P = C.player, H = C.blocks.hospital, K = C.blocks.market, at = (x, z, b = H) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, pal = a => { C.pal.spot = a; }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); pal(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, y, dist, pitch) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch }), note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, boing = big => note(big ? 130 : 300, .35, 'sine', .22, big ? 330 : 700); m.clean(() => pal(null));

      // ---- hai giường, hai gấu, hai gối. Giường to bên phải (che bớt gấu bông khổng lồ của khu), giường nhỏ bên trái
      const BX = 5.2, SX = -5.4, mk = (f, x, z, s, o) => { const q = at(x, z); return m.prop(f, q.x, 0, q.z, { s, ...o }); };
      const beds = { big: mk(bed, BX, 0, BIG, { sr: 3 }), small: mk(bed, SX, .6, SMALL, { sr: 1.1 }) }, st = { big: {}, small: {} };
      const B = { big: mk(p => bear(p, st.big, '#3f8ff0', '#fff3c4'), -.4, -1.8, BIG, { sr: 2 }), small: mk(p => bear(p, st.small, '#ffcf3d', '#ff6f6f'), -3, .9, SMALL, { sr: .9 }) };
      // chỗ nằm: gấu cỡ s trên giường cỡ b
      const lie = (s, b) => ({ ...at(b === BIG ? BX : SX, b === BIG ? 1.08 * s : s === BIG ? 1.5 : .6 + 1.08 * s), y: .62 * b + .16 * s, rx: TILT }), rest = (q, s, k = 0) => ({ x: q.x + k * .35 * s, y: q.y + (1.55 * cos(TILT) + .62 * sin(TILT)) * s, z: q.z + (1.55 * sin(TILT) - .62 * cos(TILT)) * s, rx: TILT });
      const put = (r, q) => { r.b = { x: q.x, y: q.y + .14, z: q.z, rx: q.rx || 0 }; r.g.position.set(r.b.x, r.b.y, r.b.z); r.g.rotation.set(r.b.rx, 0, 0); }; for (const k of ['big', 'small']) put(B[k], { x: B[k].x, y: 0, z: B[k].z });
      const leap = async (r, q, ms, arc, spin = 0) => { const a = { ...r.b }; r.busy = true; await m.tween(ms, u => { r.g.position.set(a.x + (q.x - a.x) * u, a.y + (q.y + .14 - a.y) * u + sin(u * PI) * arc, a.z + (q.z - a.z) * u); r.g.rotation.set(a.rx + ((q.rx || 0) - a.rx) * u, 0, spin * 2 * PI * u); }); put(r, q); r.busy = false; };
      const squash = k => m.tween(420, u => { const e = sin(u * PI * 3) * (1 - u) * .22, s = k === 'big' ? BIG : SMALL; beds[k].g.scale.set(s * (1 + e * .4), s * (1 - e), s); });
      const cushion = (s, q) => { const r = mk(pillow, 0, 0, s, { shadow: false }); put(r, q); return r; }, pil = [cushion(BIG, rest(lie(BIG, BIG), BIG)), cushion(SMALL, rest(lie(SMALL, SMALL), SMALL))];

      // ---- tiếng ngáy: 'all' chưa biết ai, 'small' lộ ra gấu nhỏ, 'soft' ngủ êm
      let snore = null, beat = -1, hop = null, t0 = 0; const zs = [0, 1, 2].map(() => { const r = mk(zed, 0, 0, 1, { shadow: false }); r.g.visible = false; return r; }), near = () => Math.hypot(P.x - H.x, P.z - H.z) < 32;
      const tick = t => {
        const n = Math.floor((t - t0) / 1.9), u = (t - t0) / 1.9 - n, w = snore ? sin(u * PI) ** 2 : 0, loud = snore === 'all' || snore === 'small'; if (snore && n !== beat) { beat = n; if (loud && near()) note(75, .95, 'sawtooth', .13, 125); }
        st.small.puff = snore === 'small' ? w : snore === 'soft' ? w * .18 : 0; st.big.puff = snore === 'soft' ? w * .18 : 0;
        for (const k of ['big', 'small']) { const r = B[k]; if (r.busy || !r.b) continue; const up = snore === 'small' && k === 'big' ? w * 1.5 : 0, sh = loud ? sin(t * 45) * .05 * w : 0; r.g.position.set(r.b.x + sh, r.b.y + up + (hop === k || hop === 'both' ? Math.abs(sin(t * 5)) * .7 : 0), r.b.z); beds[k].g.position.x = beds[k].x + sh; }
        pil.forEach(r => { if (!r.busy) r.g.position.y = r.b.y; });
        const src = snore === 'small' ? B.small : B.big; zs.forEach((r, i) => { r.g.visible = snore === 'small' || snore === 'soft'; if (!r.g.visible) return; const v = ((t * .42 + i / 3) % 1), soft = snore === 'soft', o = soft ? (i % 2 ? B.small : B.big) : src, s = o === B.big ? BIG : SMALL; r.g.position.set(o.b.x + .7 * s + v * (soft ? 1 : 2.2), o.b.y + 1.5 * s + v * (soft ? 2 : 4), o.b.z - 1.2 * s); r.g.rotation.z = sin(t * 2 + i) * .25; r.g.scale.setScalar(sin(Math.min(1, v * 1.25) * PI * .5) * (v > .85 ? (1 - v) / .15 : 1) * (soft ? .7 : 1.7) + .001); });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const spots = (ok, x) => ['big', 'small'].map(k => ({ ok: k === ok, k, y: 1, at: at(x[k], 6) }));              // hai bệ, mỗi bệ trước một giường

      // 1. giường to hay giường nhỏ
      const first = pick(['big', 'small']); lock(); pal(at(4.4, 13)); cam(0, 5.7, 1.9, 22, .52); await stand(0, 12); P.yaw = PI; hop = 'both'; await m.say(T.meet); hop = first;
      await m.choose({ key: 'bed-' + first, label: `Find the ${first} bed`, options: spots(first, { big: BX, small: SX }), ask: T.bed[first], explain: async o => { boing(o.k === 'big'); await Promise.all([squash(o.k), m.say(T.isBed[o.k])]); }, after: async () => {
        hop = null; lock(); pal(at(4.4, 13)); cam(0, 2.6, 2, 20, .46); const say = m.say(T.bb); say.catch(() => {}); await leap(B.big, lie(BIG, BIG), 1000, 4.5); boing(true); const fly = leap(B.small, lie(SMALL, SMALL), 1500, 7.5, 2); fly.catch(() => {}); await squash('big'); await say; await fly; boing(false); st.big.sleep = st.small.sleep = 1; await Promise.all([squash('small'), m.say(T.ss)]);
      } });

      // 2. gối bay tới chợ
      lock(); pal(at(4.4, 13)); cam(0, 2.6, 2, 20, .46); await stand(0, 9.4); P.yaw = PI; t0 = C.now; snore = 'all'; const say2 = m.say(T.snore); say2.catch(() => {}); await m.nap(700); await Promise.all(pil.map(async (r, i) => { await m.nap(i * 250); await leap(r, { ...at(i ? -2.6 : .6, 3.6), y: 4 }, 900, 1.5, 1); G.sfx('pop'); await leap(r, { ...at(21, 3 + i), y: 8 }, 1500, 2, 2); r.g.visible = false; })); await say2;
      free(); await m.ride(C.cars.cuuthuong ? 'cuuthuong' : 'buggy', { say: T.car }); await m.go('market', { say: T.drive, icon: '💨' }); const car = P.car; m.unride(); if (car) { const a = car.x, b = car.z; await m.tween(700, u => { car.x = a + (K.x + 9.5 - a) * u; car.z = b + (K.z + 14 - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); }); }
      snore = null; put(B.big, lie(BIG, SMALL)); put(B.small, lie(SMALL, BIG)); let n = 0; const tower = (k, tip) => p => { for (let i = 0; i < k; i++) p.at((i % 2 ? .15 : -.1), i * 1.35, 0, i * .25, pillow, 1.6); if (tip) p.at(.1, k * 1.35, 0, 0, pillow, .7); };
      const item = (ok, s) => ({ ok, build: p => p.part(0, .1, 0, q => q.at(0, 0, 0, 0, pillow, s), (g, t) => { g.rotation.z = sin(t * 2 + s) * .07; g.position.y = .1 + Math.abs(sin(t * 2.4 + s)) * .2; }) });
      await m.collect({ key: 'big-pillows', label: 'Find the big pillows', at: 'market', items: [item(true, 2.5), item(true, 2.45), item(false, 1.05), item(false, 1)], spots: [[-7.6, 6.4], [-2.7, 3.6], [2.7, 3.6], [7.6, 6.4]].map(a => at(...a, K)), ask: T.find, found: () => { m.carry({ build: tower(++n) }); return m.say(T.one); }, explain: () => m.say(T.no) });
      m.carry({ build: tower(2, true) }); await m.go('hospital', { say: T.back, icon: '🛏️' });

      // 3. hai bạn đổi giường cho nhau
      lock(); pal(at(4.4, 13)); cam(0, 5.7, 1.9, 22, .52); await stand(0, 12); P.yaw = PI; m.carry(null); pil.push(cushion(BIG, { x: P.x, y: 3, z: P.z })); const pile = [[-.2, 0], [0, 4.45], [.1, 2.4]];
      const say3 = m.say(T.swap); say3.catch(() => {}); await Promise.all(pil.map(async (r, i) => { r.g.visible = true; put(r, { x: P.x, y: 3 + pile[i][1], z: P.z }); await leap(r, { ...at(pile[i][0], -1.6), y: pile[i][1] }, 900, 2.5); })); boing(true); await say3;
      await m.choose({ key: 'small-bear', label: 'Find the small bear', options: spots('small', { small: BX, big: SX }), ask: T.where, explain: async () => { boing(true); await Promise.all([squash('small'), m.say(T.big)]); }, after: async () => {
        lock(); pal(at(4.4, 13)); cam(0, 2.6, 2.4, 21, .44); const say = m.say(T.ss); say.catch(() => {}); const L = lie(BIG, BIG), l = lie(SMALL, SMALL), to = [rest(L, BIG), rest(l, SMALL)];
        await Promise.all([leap(B.small, l, 1300, 6.5, 1), leap(B.big, L, 1300, 3), leap(pil[0], to[0], 1100, 5), leap(pil[1], to[1], 1100, 5), leap(pil[2], { ...rest(L, BIG, .8), y: to[0].y + .35, z: to[0].z - .3 }, 1200, 6)]); boing(true); await Promise.all([squash('big'), squash('small')]); await say;
      } });

      // 4. ai ngáy to nhất? đi lại gần mới biết
      t0 = C.now; snore = 'small'; free(); cam(0, 4.4, 1.9, 21, .48); await m.go(at(SX + .6, 5), { say: T.who, r: 2.2, icon: '👂' }); lock(); pal(at(-9.4, 6.4)); cam(-2.6, 1.6, 2, 16, .42); await stand(SX + 2.8, 4.6); P.yaw = -2.4; await m.say(T.aha); await m.say(T.hug);
      let gone = false; const toy = (ok, s) => ({ ok, k: ok ? 'small' : 'big', build: p => p.part(0, .2, 0, q => q.at(0, 0, 0, 0, bunny, s), (g, t) => { g.visible = !gone; g.rotation.y = sin(t * 1.6) * .3; }) });
      await m.choose({ key: 'small-bunny', label: 'Find the small bunny', at: at(0, 10.2), gap: 5.8, shot: { ...at(0, 7), y: 1.9, dist: 20, pitch: .52 }, options: [toy(true, .75), toy(false, 1.95)], ask: T.bun, explain: () => m.say(T.noBun), after: async () => {
        gone = true; lock(); pal(at(-9.4, 6.4)); cam(-2.6, 1.6, 2, 16, .42); const q = B.small.b, r = mk(bunny, 0, 0, .6, { shadow: false }); put(r, { x: P.x, y: 2.6, z: P.z }); await leap(r, { x: q.x, y: q.y + .75, z: q.z + .1, rx: TILT }, 900, 3); G.sfx('star'); snore = 'soft'; await m.say(T.yes);
      } });

      // kết: trăng lên, cả nhà ngủ ngon
      lock(); pal(at(3, 8.2)); cam(0, 2, 3, 23, .36); const mo = m.prop(moon, H.x - .8, 17, H.z - 2.5, { shadow: false }); await Promise.all([stand(0, 7.6), mo.move(H.x - .8, 4.8, H.z - 2.5, 1500)]); P.yaw = 0; m.carry({ build: cap }); G.sfx('win'); [0, 1, 2].forEach(i => note([523, 659, 784][i], .8, 'sine', .08)); await m.say(T.cap);
    },
    lines: () => [...Object.values(T).flatMap(x => (typeof x === 'string' ? x : Object.values(x)))] });
})();


// Nhiệm vụ Bean: Vịt con lạc mẹ. Quả trứng lăn tới chân bé rồi nở, vịt con nhận bé là mẹ và theo sau khắp phố, bạn ếch đội trộm mũ, vịt mẹ… ấp nhầm quả dưa hấu.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', BEAK = '#ff8a2b', YEL = '#ffd84d', WING = '#ffbf2e', RED = '#f0382e', pick = a => a[Math.floor(Math.random() * a.length)];
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8, sy: 1.2 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); p.ball(s * dx * 1.7, y - r * 1.9, z - r * .9, r, '#ff9fb2', { seg: 6, sz: .5 }); } };
  const nod = st => (g, t) => { g.rotation.x = st.eat ? .35 + sin(t * 14) * .25 : sin(t * 1.9) * .05; g.rotation.z = sin(t * 1.2) * .07; };

  // ---------- nhân vật: mặt quay về +z, vẽ quanh gốc
  const chick = (p, st) => {                                             // vịt con, cao khoảng 1.7
    for (const s of [-1, 1]) { p.cyl(s * .22, .05, 0, .06, .3, BEAK, { seg: 5 }); p.ball(s * .22, .07, .14, .17, BEAK, { seg: 7, sy: .35, sz: 1.4 }); p.ball(s * .5, .62, -.05, .24, WING, { seg: 8, sx: 1, sy: .75, sz: 1.35, rz: s * .3 }); }
    p.ball(0, .62, 0, .5, YEL, { seg: 14, sy: .92, sz: 1.12 }); p.ball(0, .8, -.55, .17, YEL, { seg: 7, sy: 1.2 });
    p.part(0, 1.02, .16, q => { q.ball(0, .3, 0, .46, YEL, { seg: 16 }); q.ball(0, .2, .48, .19, BEAK, { seg: 9, sy: .42, sz: 1.15 }); for (const s of [-.4, 0, .4]) q.cone(s * .18, .7, -.02, .06, .24, WING, { seg: 5, rz: -s }); eyes(q, .36, .39, .19, .075); }, nod(st));
  };
  const redHat = (p, y = 0, c = RED) => { p.cyl(0, y, 0, .85, .09, c, { seg: 20 }); p.cyl(0, y + .05, 0, .52, .55, c, { r2: .44, seg: 16 }); p.cyl(0, y + .09, 0, .55, .15, '#fff3c4', { seg: 16 }); p.ball(.42, y + .24, .34, .16, '#fff3c4', { seg: 7 }); };
  const mum = (p, st, hat) => {                                          // vịt mẹ, cao khoảng 2.9
    const W = '#ffffff'; for (const s of [-1, 1]) { p.cyl(s * .34, .08, 0, .09, .4, BEAK, { seg: 6 }); p.ball(s * .34, .1, .22, .28, BEAK, { seg: 8, sy: .35, sz: 1.4 }); p.ball(s * .86, 1.02, -.1, .4, '#dfe8f7', { seg: 9, sy: .75, sz: 1.5, rz: s * .25 }); }
    p.ball(0, 1, 0, .88, W, { seg: 16, sy: .85, sz: 1.22 }); p.ball(0, 1.35, -1.05, .28, W, { seg: 8, sy: 1.3 }); p.cyl(0, 1.35, .42, .36, .7, W, { r2: .3, seg: 12 }); p.cyl(0, 1.62, .45, .42, .16, '#5fb8f3', { seg: 14 });
    p.part(0, 1.95, .5, q => { q.ball(0, .3, 0, .58, W, { seg: 16 }); q.ball(0, .16, .62, .27, BEAK, { seg: 10, sy: .4, sz: 1.2 }); eyes(q, .4, .5, .24, .09); if (hat) q.at(0, .76, -.04, 0, r => redHat(r)); }, nod(st));
  };
  const frog = p => { const c = '#6fd04f'; for (const s of [-1, 1]) { p.ball(s * .62, .3, -.05, .38, c, { seg: 9, sy: .8, sz: 1.2 }); p.ball(s * .55, .1, .42, .22, '#5bbd3e', { seg: 7, sy: .4, sz: 1.4 }); } p.ball(0, .65, 0, .68, c, { seg: 14 }); p.ball(0, .55, .3, .48, '#e4f9c4', { seg: 10 }); p.ball(0, 1.45, .1, .7, c, { seg: 14, sy: .75 }); for (const s of [-1, 1]) { p.ball(s * .36, 1.95, .2, .27, c, { seg: 9 }); p.ball(s * .36, 1.98, .36, .19, '#ffffff', { seg: 8 }); p.ball(s * .36, 1.98, .5, .1, INK, { seg: 7 }); p.ball(s * .5, 1.38, .62, .13, '#ff9fb2', { seg: 6, sz: .5 }); } p.box(0, 1.28, .74, .5, .06, .06, '#a8434f'); };
  const hen = p => { const W = '#c8783c'; p.ball(0, 1.1, 0, .85, W, { seg: 14, sy: .85, sz: 1.12 }); for (let i = -1; i < 2; i++) p.ball(i * .24, 1.7, -.88, .27, i ? '#8a4b1d' : W, { seg: 7, sy: 1.8, rx: -.5 }); for (const s of [-1, 1]) p.ball(s * .76, 1.1, -.05, .4, '#a85e2a', { seg: 9, sy: .75, sz: 1.2 }); p.ball(0, 2.05, .5, .5, W, { seg: 12, sy: 1.1 }); for (let i = -1; i < 2; i++) p.ball(0, 2.66 - Math.abs(i) * .07, .52 - i * .25, .2, RED, { seg: 7 }); p.cone(0, 2.02, .9, .16, .42, '#ffc53d', { seg: 6, rx: PI / 2 }); p.ball(0, 1.75, 1, .14, RED, { seg: 6, sy: 1.4 }); eyes(p, 2.18, .92, .22, .09); };
  const rabbit = p => { const W = '#cbb7e8'; p.ball(0, 1, 0, .72, W, { seg: 12, sy: 1.1 }); p.ball(0, .95, .32, .46, '#ffffff', { seg: 9 }); p.ball(0, 2, .1, .62, W, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .42, .42, .45, .24, W, { seg: 8, sy: .6, sz: 1.5 }); p.ball(s * .25, 3, 0, .19, W, { seg: 9, sy: 3.2, rz: -s * .14 }); p.ball(s * .25, 3, .13, .11, '#ffb3c4', { seg: 7, sy: 3.6, rz: -s * .14 }); } p.box(0, 1.64, .66, .16, .15, .05, '#ffffff'); p.ball(0, 1.95, .74, .08, '#ff7f9f', { seg: 6 }); eyes(p, 2.1, .62, .24, .1); };

  // ---------- đồ vật
  const egg = (p, c = '#fff3dc') => { p.ball(0, .62, 0, .5, c, { seg: 16, sy: 1.25 }); for (const [x, y, z] of [[-.2, .85, .4], [.25, .6, .42], [.05, .35, .42], [-.4, .5, .22]]) p.ball(x, y, z, .08, '#8fd0c4', { seg: 6, sz: .5 }); };
  const shell = p => { p.raw(new p.T.SphereGeometry(.5, 12, 6, 0, PI * 2, 0, PI / 2), 0, 0, 0, 1, 1.1, 1, '#fff3dc'); for (let i = 0; i < 9; i++) p.cone(cos(i * .7) * .46, -.02, sin(i * .7) * .46, .15, .2, '#fff3dc', { seg: 3, rx: PI }); };
  const melon = p => { p.ball(0, .85, 0, .95, '#5cc04f', { seg: 18, sy: .88 }); for (let i = 0; i < 6; i++) p.raw(new p.T.TorusGeometry(1, .09, 4, 24), 0, .85, 0, .9, .79, .9, '#1f7a3a', { ry: i * PI / 6 }); p.cyl(0, 1.62, 0, .07, .3, '#8a6a2f', { seg: 5, rz: .3 }); };
  const slice = p => { p.raw(new p.T.CylinderGeometry(1, 1, .4, 16, 1, false, 0, PI).rotateX(PI / 2).rotateZ(-PI / 2), 0, 1.05, 0, 1, 1, 1, '#2f9a48'); p.raw(new p.T.CylinderGeometry(.9, .9, .44, 16, 1, false, 0, PI).rotateX(PI / 2).rotateZ(-PI / 2), 0, 1.06, 0, 1, 1, 1, '#fff6e2'); p.raw(new p.T.CylinderGeometry(.8, .8, .48, 16, 1, false, 0, PI).rotateX(PI / 2).rotateZ(-PI / 2), 0, 1.07, 0, 1, 1, 1, '#ff4d5e'); for (const [x, y] of [[-.4, .8], [0, .65], [.4, .8], [-.15, .9], [.2, .92]]) for (const s of [-1, 1]) p.ball(x, y, s * .25, .07, INK, { seg: 5, sy: 1.5 }); };
  const nest = p => { for (let i = 0; i < 26; i++) { const a = i * 2 * PI / 13, k = i > 12; p.box(cos(a) * (k ? 1.75 : 2), k ? .3 : .05, sin(a) * (k ? 1.2 : 1.4), 1.25, .34, .32, i % 3 ? '#e2b04a' : '#c98f35', { ry: -a + PI / 2 + (i % 2 ? .25 : -.2), rz: i % 2 ? .1 : -.1 }); } p.cyl(0, .02, 0, 1.6, .2, '#f2cf74', { seg: 14 }); };
  const pea = p => { p.ball(0, .62, 0, .58, '#5cc93f', { seg: 14 }); p.ball(-.18, .85, .4, .13, '#d5f7a8', { seg: 7 }); p.ball(0, 1.18, 0, .2, '#3f9f35', { seg: 6, sy: .4 }); p.cyl(0, 1.18, 0, .04, .22, '#3f9f35', { seg: 5, rz: .4 }); };
  const PEA = '<svg viewBox="0 0 100 100" style="width:36px;height:36px"><circle cx="50" cy="54" r="38" fill="#5cc93f" stroke="#2f8a35" stroke-width="5"/><circle cx="38" cy="40" r="9" fill="#d5f7a8"/></svg>';
  const ball = p => { p.ball(0, .8, 0, .75, '#3fa9f5', { seg: 14 }); p.ball(0, .8, 0, .765, '#ffffff', { seg: 14, sy: .3 }); };
  const puddle = p => { for (const [x, z, r] of [[0, 0, 1.5], [1.1, .3, .9], [-1, -.35, .95]]) { p.cyl(x, .12, z, r, .08, '#4bb8ec', { seg: 18, flat: 1 }); p.cyl(x, .17, z, r * .7, .06, '#9be0fb', { seg: 16, flat: 1 }); } };
  // bụi cây có cái mũ thò lên
  const leafy = p => { for (const [x, y, z, r] of [[0, .9, 0, 1.15], [-.95, .65, .1, .8], [.95, .65, .1, .8], [0, .5, .7, .75]]) p.ball(x, y, z, r, '#4fae55', { seg: 10, top: '#8edb6a' }); for (const [x, y, z] of [[-.7, 1, .8], [.6, .8, .95], [0, 1.2, 1.05]]) p.ball(x, y, z, .14, '#ffffff', { seg: 6 }); };
  const hideout = c => p => p.at(0, 0, -2.3, 0, q => { leafy(q); q.at(0, 1.95, 0, 0, r => redHat(r, 0, c), 1.35); });
  // thẻ dấu chân nằm thấp để không che hình; chạm vào chính con vật cũng đi tới
  const paw = (y, top) => { const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; };

  const WHO = { hen: { t: EN('A hen.'), b: hen }, rabbit: { t: EN('A rabbit.'), b: rabbit } };
  const PEAS = ['', 'One pea.', 'Two peas.', 'Three peas.', 'Four peas.', 'Five peas.', 'Six peas.'];
  const T = {
    roll: 'Ơ kìa! Quả trứng tự lăn tới chỗ con!', hatch: 'Tách! Trứng nở ra một bạn vịt con!', mama: 'Vịt con thấy con đầu tiên, nên gọi con là mẹ!',
    pud: EN('Splash in the puddles!'),
    hungry: 'Tõm tõm! Vui quá! Vịt con đói bụng rồi.', peas: EN('Get three peas!'), yum: EN('Three peas! Yum!'),
    clue: 'Vịt mẹ có cái mũ màu đỏ đó con.', red: EN('Go to the red hat!'), blue: EN('A blue hat.'), yes: EN('The red hat!'), frog: 'Ộp ộp! Hoá ra bạn ếch đội mũ của vịt mẹ!', bring: 'Vịt mẹ ra chợ tìm trứng. Con mang mũ tới nhé.',
    find: EN('Find Mummy Duck!'), there: EN('Mummy Duck!'), melon: 'Ha ha! Vịt mẹ đang ấp quả dưa hấu!', hug: 'Cạp cạp! Chíp chíp! Hai mẹ con ôm nhau rồi.', keep: 'Vịt mẹ thương cả quả dưa. Mình về hồ nhé con!',
    lost: 'Ổ vịt còn ba quả trứng bị lạc nữa!', eggs: EN('Find the eggs!'), one: EN('An egg!'), ball: EN('A ball.'), three: EN('Three baby ducks!'),
    pop: 'Bụp! Dưa hấu nở ra… miếng dưa hấu!',
  };

  C.mission({ id: 'bvitcon', kid: 'bean', area: 'kn', skill: 'kn.nghe', title: 'Vịt con lạc mẹ', icon: '🐥', giver: 'npark', levels: 1, total: 4,
    story: h => [`${h} ơi, có quả trứng bị lạc mẹ!`, 'Hôm nay con làm người trông vịt giúp cô nhé?'], end: 'Tặng con mũ vịt vàng! Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, K = C.blocks.park, M = C.blocks.market, at = (x, z, b = K) => ({ x: b.x + x, z: b.z + z });
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, 0, q.z, o); }, bot = () => C.auto && C.auto !== 'walk';
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }; m.clean(() => bum(null));
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); };
      const cam = (x, z, dist, b, y = 1.6, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, chip = () => { note(1500, .08, 'sine', .1, 2000); setTimeout(() => note(1600, .1, 'sine', .1, 2200), 140); }, quack = () => { note(330, .16, 'sawtooth', .09, 220); setTimeout(() => note(330, .2, 'sawtooth', .09, 200), 220); };
      const both = async (say, f) => { const a = m.say(say), b = f(); a.catch(() => {}); b.catch(() => {}); await a; await b; };

      // ---- đàn vịt đi theo đúng đường bé vừa đi; con nào vui thì nhún nhảy, vật đang rung thì lắc
      const line = [], trail = [], dance = [], shake = []; let last = C.now;
      const tick = now => {
        const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || Math.hypot(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 140) trail.pop(); }
        line.forEach((r, i) => {
          let need = 2.5 + i * 1.9, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= Math.hypot(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (need > 0) a = null;
          const g = r.g.position, dx = a ? a.x - g.x : 0, dz = a ? a.z - g.z : 0, d = Math.hypot(dx, dz), go = d > .3; if (d > 25) { g.x = a.x; g.z = a.z; } else if (go) { const s = Math.min(d, Math.max(4, d * 4) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); }
          g.y = .14 + (go ? Math.abs(sin(now * 10 + i)) * .4 : 0); r.g.rotation.z = go ? sin(now * 14 + i) * .14 : 0; r.x = g.x; r.z = g.z; });
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(now * 4 + i * .8)) * .5; }); shake.forEach((r, i) => { r.g.rotation.z = sin(now * 26 + i) * .16; });
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const settle = r => { for (const l of [line, dance, shake]) { const i = l.indexOf(r); if (i >= 0) l.splice(i, 1); } r.x = r.g.position.x; r.z = r.g.position.z; r.g.position.y = r.y0 = .14; r.g.rotation.z = 0; return r; };
      const drops = (x, z, c, n = 9, k = 2.6) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, r = m.prop(p => p.ball(0, 0, 0, .2, c, { seg: 7 }), x, .3, z, { shadow: false }); r.move(x + cos(a) * k, -.4, z + sin(a) * k, 700, 2.4).then(() => r.remove()).catch(() => {}); } };
      const crack = async (r, y = .7) => { const { x, z } = settle(r); r.remove(); G.sfx('pop'); const a = m.prop(shell, x, y, z, { shadow: false }); drops(x, z, '#fff3dc', 6, 1.8); a.move(x + 1.2, 3.4, z - .6, 420).then(() => a.move(x + 2, .3, z - 1, 380)).then(() => a.remove()).catch(() => {}); };
      const face = (r, q) => { r.g.rotation.y = Math.atan2(q.x - r.g.position.x, q.z - r.g.position.z); };

      // 1. quả trứng lăn tới chân bé rồi nở
      lock(); bum(at(-6, 4.6)); cam(-.5, 3, 14); await stand(-3, 4.2); P.yaw = PI / 2; const e0 = put(p => egg(p), 10, 2.6), q0 = at(0, 4);
      await both(T.roll, () => m.tween(2200, u => { e0.g.position.set(K.x + 10 - 10 * u, .3 + Math.abs(sin(u * 14)) * .3, K.z + 2.6 + 1.4 * u); e0.g.rotation.z = u * PI * 4; }));
      e0.x = q0.x; e0.z = q0.z; e0.g.rotation.z = 0; e0.g.position.set(q0.x, .14, q0.z); shake.push(e0); cam(-1.2, 3.8, 9, K, 1.4); await m.nap(900); await crack(e0); const sd = {}, bim = m.prop(p => chick(p, sd), q0.x, 0, q0.z, { ry: -.5 });
      dance.push(bim); chip(); await m.say(T.hatch); chip(); await m.say(T.mama); settle(bim);
      const flap = m.prop(p => { for (const s of [-1, 0, 1]) p.ball(s * .45, Math.abs(s) * -.15, 0, .16, '#ff7aa2', { seg: 7 }); }, q0.x, 1.9, q0.z, { shadow: false }); flap.move(q0.x, 3.4, q0.z, 900).then(() => flap.remove()).catch(() => {}); line.push(bim); free();

      // 2. đạp nước cùng vịt con
      const pud = [[5.5, 7], [-4.6, 11.5], [-6.5, 5.5]].map(a => put(puddle, a[0], a[1], { shadow: false }));
      for (let i = 0; i < 3; i++) { const r = pud[i]; await m.go({ x: r.x, z: r.z }, { say: i ? undefined : T.pud, r: 1.8, icon: '💧' }); m.jump(); drops(r.x, r.z, '#6fd0f7', 11, 3); note(300, .25, 'sine', .14, 900); chip(); await m.nap(500); r.remove(); }

      // 3. ba hạt đậu cho vịt con
      await m.say(T.hungry); await m.count({ key: 'peas-3', label: 'Get three peas', n: 3, item: { icon: PEA, build: pea }, ask: T.peas, explain: g => EN(PEAS[g]) });
      lock(); settle(bim); bum(at(-6, 4.4)); cam(-.8, 3.6, 10); await stand(-3, 4.2); P.yaw = PI / 2; { const q = at(.4, 3.6); bim.g.position.set(q.x, .14, q.z); bim.x = q.x; bim.z = q.z; bim.g.rotation.y = -.6; }
      const ps = [0, 1, 2].map(i => m.prop(pea, P.x, 1.8, P.z, { s: .62, shadow: false })); await Promise.all(ps.map(async (r, i) => { await m.nap(i * 180); const q = at(-1.3 + i * .85, 5); await r.move(q.x, 0, q.z, 600, 1.8); }));
      await both(T.yum, async () => { for (let i = 0; i < 3; i++) { sd.eat = 1; await m.nap(420); G.sfx('pop'); ps[i].remove(); bim.g.scale.set(1.12 + i * .12, 1 + i * .03, 1.12 + i * .12); } sd.eat = 0; }); note(190, .4, 'sawtooth', .1, 120); await m.nap(700); m.tween(900, u => bim.g.scale.setScalar(1.36 - .3 * u)).catch(() => {}); line.push(bim);

      // 4. nghe tả rồi tìm cái mũ đỏ… bạn ếch chui ra
      free(); await m.say(T.clue); await m.choose({ key: 'red-hat', label: 'Go to the red hat', options: [{ ok: true, ...paw(2, 150), build: hideout(RED) }, { ok: false, ...paw(2, 150), build: hideout('#3f7fe8') }], ask: T.red, explain: T.blue, after: T.yes });
      lock(); settle(bim); const sx = P.x < K.x ? -1 : 1, bx = sx * 3.3, bh = put(leafy, bx, 2.2); { const q = at(bx - sx * 5, 5); bim.g.position.set(q.x, .14, q.z); bim.x = q.x; bim.z = q.z; bim.g.rotation.y = sx * .9; } bum(at(bx - sx * 7.2, 5)); await stand(bx - sx * 3, 5); P.yaw = sx * PI * .75; cam(bx - sx * 1.6, 3.4, 12);
      const fr = put(p => { frog(p); p.at(0, 2.05, .1, 0, q => redHat(q)); }, bx, 2.2, { s: 1.05 }); shake.push(bh); await m.nap(500); settle(bh); { const q = at(bx + sx * .4, 4.7); await fr.move(q.x, 0, q.z, 800, 3); } note(140, .25, 'square', .08, 90); dance.push(fr); await m.say(T.frog); settle(fr);
      { const f2 = m.prop(frog, fr.x, 0, fr.z, { s: 1.05 }); fr.remove(); const h2 = m.prop(p => redHat(p), fr.x, 2.2, fr.z, { shadow: false }); await h2.move(P.x, 2.4, P.z, 750, 1.8); h2.remove(); m.carry({ build: p => redHat(p) }); dance.push(f2); await m.say(T.bring); const q = at(12, -3); settle(f2).move(q.x, 0, q.z, 1500, 3).then(() => f2.remove()).catch(() => {}); }

      // 5. ra chợ tìm vịt mẹ… đang ấp quả dưa hấu
      line.push(bim); free(); await m.go('market', { icon: '🎩' }); bh.remove(); const ot = pick(['hen', 'rabbit']), st = {}, sit = f => p => p.at(0, 0, -2.2, 0, q => { nest(q); q.at(0, .25, 0, 0, f); });
      await m.choose({ key: 'mummy-duck', label: 'Find Mummy Duck', at: 'market', gap: 8.4, options: [{ ok: true, ...paw(2, 175), build: sit(q => mum(q, st)) }, { ok: false, k: ot, ...paw(2, 175), build: sit(WHO[ot].b) }], ask: T.find, explain: o => WHO[o.k].t, after: T.there });
      lock(); const s2 = P.x < M.x ? -1 : 1, mx = s2 * 4.2; put(nest, mx, 2.3, {}, M); const ml = put(p => melon(p), mx, 2.3, { shadow: false }, M), ma = put(p => mum(p, st), mx, 2.3, { shadow: false }, M); ml.g.position.y = .3; ma.g.position.y = .4;
      settle(bim); bum(at(mx - s2 * 7.6, 5.8, M)); await stand(mx - s2 * 3.6, 5.6, M); P.yaw = s2 * PI * .75; cam(mx - s2 * .8, 3.6, 12, M, 1.9); { const q = at(mx - s2 * 5.4, 6, M); bim.g.position.set(q.x, .14, q.z); bim.x = q.x; bim.z = q.z; face(bim, ma.g.position); }
      quack(); { const q = at(mx + s2 * 2.7, 3.6, M); await ma.move(q.x, 0, q.z, 900, 2); ma.g.rotation.y = -s2 * .4; } dance.push(ml); ml.y0 = .3; await m.say(T.melon); dance.length = 0; ml.g.position.y = .3;
      m.carry(null); { const h3 = m.prop(p => redHat(p), P.x, 2.5, P.z, { shadow: false }); await h3.move(ma.x, 2.6, ma.z + .5, 700, 2); h3.remove(); } const ry = ma.g.rotation.y, boss = m.prop(p => mum(p, st, true), ma.x, 0, ma.z, { ry }); ma.remove(); G.sfx('star');
      { const q = { x: ma.x - s2 * 1.3, z: ma.z + 1.3 }; await bim.move(q.x, 0, q.z, 700, 1); face(bim, boss.g.position); bim.g.rotation.y = s2 * 1; boss.g.rotation.y = -s2 * .7; } chip(); quack(); dance.push(bim, boss); bim.y0 = boss.y0 = .14; const love = m.prop(p => { for (const s of [-1, 1]) p.ball(s * .22, .3, 0, .3, '#ff5d86', { seg: 10 }); p.cone(0, .24, 0, .48, .62, '#ff5d86', { seg: 12, rx: PI }); }, ma.x - s2 * .7, 2.6, ma.z + .8, { shadow: false }); love.move(ma.x - s2 * .7, 4, ma.z + .8, 1800).catch(() => {}); await m.say(T.hug); love.remove(); settle(bim); settle(boss);
      await both(T.keep, async () => { await ml.move(P.x, 2.4, P.z, 800, 1.6); ml.remove(); m.carry({ build: melon }); }); line.push(bim, boss); free(); await m.go('park', { icon: '🦆' });

      // 6. nhặt trứng về ổ
      await m.say(T.lost); m.carry(null); settle(boss); { const q = at(-3.6, -.4); await boss.move(q.x, 0, q.z, 900, 1); boss.g.rotation.y = .3; } const NX = 3.2, NZ = 2, ne = put(nest, NX, NZ, { s: 1.15 }), m2 = put(p => melon(p), NX + 4.6, NZ + .8);
      let ng = 0; ne.g.visible = m2.g.visible = false; await m.collect({ key: 'find-eggs', label: 'Find the eggs', items: [0, 1, 2].map(() => ({ ok: true, build: p => egg(p) })).concat({ ok: false, build: ball }), ask: T.eggs, found: () => (ng++ ? m.nap(200) : m.say(T.one)), explain: T.ball }); ne.g.visible = m2.g.visible = true;
      lock(); settle(bim); settle(boss); bum(at(-6, 5)); await stand(-3.2, 5.2); P.yaw = PI * .7; cam(1.6, 3.2, 15, K, 1.7); { const a = at(NX - 3.4, NZ - .4), b = at(NX - 1.6, NZ + 3.6); boss.g.position.set(a.x, .14, a.z); boss.x = a.x; boss.z = a.z; boss.g.rotation.y = .7; bim.g.position.set(b.x, .14, b.z); bim.x = b.x; bim.z = b.z; face(bim, ne.g.position); }
      const es = [0, 1, 2].map(() => m.prop(p => egg(p), P.x, 2, P.z, { shadow: false })); await Promise.all(es.map(async (r, i) => { await m.nap(i * 200); const q = at(NX - 1 + i, NZ + .1); await r.move(q.x, .35, q.z, 700, 2.2); }));
      shake.push(...es); await m.nap(1300); const kids = []; for (const r of es) { const { x, z } = r; await crack(r, 1); const k = m.prop(p => chick(p, {}), x, .3, z, { s: .85, shadow: false }); chip(); dance.push(k); kids.push(k); await m.nap(420); } await m.say(T.three);
      // cả đàn nhảy xuống hồ
      cam(6.4, -3, 18, K, 1.6, .5); const pack = [bim, ...kids]; pack.forEach(r => { settle(r); }); await Promise.all(pack.map(async (r, i) => { await m.nap(i * 380); const a = PI * (.86 - i * .13), x = K.x + 10.9 + cos(a) * 4.15, z = K.z - 8.3 + sin(a) * 4.15; face(r, { x, z }); await r.move(x, .05, z, 900, 3.2); drops(x, z, '#8fdcf9', 8, 1.6); note(300, .22, 'sine', .12, 800); r.g.rotation.y = -.2 + i * .1; dance.push(r); })); await m.nap(900);

      // 7. quả dưa hấu nở ra… miếng dưa hấu
      const spot = i => at(-1.4 + i * 2, 5.6 + (i % 2) * .5); pack.forEach(settle); await Promise.all(pack.map((r, i) => { r.y0 = r.g.position.y; const q = spot(i); face(r, q); return r.move(q.x, 0, q.z, 900, 2.6); })); { const q = at(NX - 6.4, NZ + 1.2); boss.g.position.set(q.x, .14, q.z); boss.x = q.x; boss.z = q.z; }
      ne.remove(); const mc = at(NX - 1, 2.6); await m2.move(mc.x, 0, mc.z, 500, 1.2); bum(at(-8, 4.4)); await stand(-6, 5.2); P.yaw = PI * .6; [...pack, boss].forEach(r => face(r, mc)); cam(1.2, 3.6, 15); shake.push(m2); await m.nap(1600); settle(m2); m2.remove(); G.sfx('pop'); drops(mc.x, mc.z, '#ff4d5e', 12, 3.4); G.burst(innerWidth / 2, innerHeight * .45);
      const sl = [0, 1, 2, 3, 4].map(i => m.prop(slice, mc.x, .4, mc.z, { s: .8, ry: (i - 2) * .12 })); await both(T.pop, () => Promise.all(sl.map((r, i) => { const q = at(NX - 4 + i * 1.9, 2.5 + (i % 2) * .35); return r.move(q.x, 0, q.z, 800, 2.5); }))); dance.push(boss, ...pack); for (const r of sl) { await m.nap(420); G.sfx('pop'); drops(r.x, r.z, '#ff4d5e', 5, 1); r.remove(); }

      // kết: cả đàn xếp hàng sau lưng bé, mũ vịt vàng
      dance.length = 0; [...pack, boss].forEach(settle); cam(-.2, 5.6, 17, K, 1.7, .38); bum(at(-7.8, 8.4)); await stand(-5, 8.2); P.yaw = .5; const row = [...pack, boss]; await Promise.all(row.map((r, i) => { const q = at(-2.6 + i * 1.9 + (i === 4 ? .5 : 0), 8.2 - i * .15); face(r, q); return r.move(q.x, 0, q.z, 900, 1.2); })); row.forEach(r => { r.g.rotation.y = -.25; r.y0 = .14; dance.push(r); }); chip(); quack(); await m.nap(900);
      m.carry({ build: p => { p.cyl(0, 0, 0, .72, .16, '#ff7a6b', { seg: 18 }); p.ball(0, .5, 0, .62, YEL, { seg: 16, sy: .75, sz: 1.15 }); p.ball(0, .75, -.7, .2, YEL, { seg: 7 }); p.ball(0, 1.2, .38, .46, YEL, { seg: 14 }); p.ball(0, 1.1, .86, .2, BEAK, { seg: 9, sy: .42, sz: 1.2 }); for (const s of [-1, 1]) p.ball(s * .56, .5, -.05, .28, WING, { seg: 8, sy: .7, sz: 1.4 }); eyes(p, 1.28, .76, .18, .08); } }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...Object.values(WHO).map(x => x.t), ...PEAS.slice(1).map(EN)] });
})();


// Nhiệm vụ Bean: Người làm vườn nhí. Gieo hạt, tưới nước, đội mầm chạy theo ông mặt trời; hoa nở ra thì… ngứa mũi, hắt xì một cái, cả nông trại đầy hoa! Rồi chở hoa đi tặng bà
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', LEAF = '#4fb944', LEAF2 = '#7ed957', CLAY = '#e2773f', WATER = '#3aa6f5', SUN = '#ffd23f', pick = a => a[Math.floor(Math.random() * a.length)];
  const BLOOM = ['#ff6fa5', '#ff9f2e', '#b06cff', '#ff5a4d', '#ffffff', '#5b8cff'];
  const NUM = ['', 'One flower.', 'Two flowers.', 'Three flowers.', 'Four flowers.', 'Five flowers.', 'Six flowers.'];

  // ---------- hoa, chậu, hạt: vẽ quanh gốc, mặt quay về nam
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const leaf = (p, x, y, s, k = 1) => p.ball(x + s * .42 * k, y + .14 * k, 0, .2 * k, s > 0 ? LEAF2 : LEAF, { seg: 8, sy: 2.5, sz: .5, rz: -s * 1.1 });
  const head = (p, y, c, r = .5, face = false) => {                               // bông hoa tám cánh, nhìn về nam
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; p.ball(cos(a) * r * 1.28, y + sin(a) * r * 1.28, 0, r * .5, c, { seg: 9, sy: 1.45, sz: .45, rz: a - PI / 2 }); }
    p.ball(0, y, .06, r, c === '#ff9f2e' ? '#ffe36b' : SUN, { seg: 14, sz: .55 });
    if (face) { eyes(p, y + r * .16, r * .56, r * .4, r * .16); for (const s of [-1, 1]) p.ball(s * r * .68, y - r * .16, r * .42, r * .15, '#ff8a6b', { seg: 6, sz: .5 }); p.raw(new p.T.TorusGeometry(r * .24, r * .055, 5, 10, PI), 0, y - r * .12, r * .6, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 }); }
  };
  const flower = c => p => { p.cyl(0, 0, 0, .1, 1.35, LEAF, { seg: 7 }); for (const s of [-1, 1]) leaf(p, 0, .4, s, .9); head(p, 1.75, c, .46); };
  const pot = p => { p.cyl(0, 0, 0, .68, 1.05, CLAY, { seg: 18, r2: .95 }); p.cyl(0, .98, 0, 1.08, .32, '#f08d52', { seg: 20 }); p.cyl(0, 1.26, 0, .9, .08, '#6b4430', { seg: 18, flat: 1 }); for (let i = -1; i < 2; i++) p.ball(sin(i * .62) * .82, .58, cos(i * .62) * .82, .15, '#fff3d6', { seg: 8 }); };
  // cây trong chậu: 1 mầm hai lá, 2 cây có nụ, 3 hoa nở có mặt; gốc cây ở mặt đất trong chậu
  const PLANT = [null,
    p => { p.cyl(0, 0, 0, .12, .75, LEAF2, { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .5, 1.02, 0, .3, s > 0 ? LEAF2 : LEAF, { seg: 10, sy: 1.75, sz: .55, rz: -s * 1.05 }); p.ball(0, .86, 0, .26, LEAF2, { seg: 9 }); eyes(p, .9, .22, .1, .05); },
    p => { p.cyl(0, 0, 0, .13, 1.55, LEAF, { seg: 8 }); for (const s of [-1, 1]) { leaf(p, 0, .3, s, 1.25); leaf(p, 0, .85, s, .95); } p.ball(0, 1.95, 0, .42, '#ff6fa5', { seg: 10, sy: 1.35 }); for (let i = 0; i < 5; i++) p.ball(sin(i * 1.257) * .28, 1.65, cos(i * 1.257) * .28, .22, LEAF, { seg: 7, sy: 1.5 }); },
    p => { p.cyl(0, 0, 0, .14, 1.7, LEAF, { seg: 8 }); for (const s of [-1, 1]) { leaf(p, 0, .3, s, 1.35); leaf(p, 0, .85, s, 1); } head(p, 2.45, '#ff6fa5', .72, true); },
  ];
  const potted = (n, more = 0) => p => { pot(p); if (n) p.at(0, 1.3, 0, 0, PLANT[n]); for (let i = 0; i < more; i++) { const x = [-.62, .62, 0][i]; p.at(x, 1.3, [.25, .25, .6][i], 0, flower(BLOOM[i + 1]), [.72, .72, .5][i]); } };
  const seed = p => {                                                            // hạt hướng dương to, sọc trắng dọc thân, nhọn đầu
    const V = p.T.Vector2, prof = [[.001, 0], [.3, .04], [.55, .22], [.66, .52], [.62, .88], [.46, 1.28], [.26, 1.62], [.001, 1.95]].map(a => new V(...a));
    for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.raw(new p.T.LatheGeometry(prof, 5, a + .2, PI / 3 - .4), 0, .1, 0, 1, 1, .72, '#54382f', { flat: 1 }); p.raw(new p.T.LatheGeometry(prof, 3, a - .2, .4), 0, .1, 0, 1.03, 1, .75, '#fff1cf', { flat: 1 }); }
  };
  const drop = p => { p.ball(0, .2, 0, .2, WATER, { seg: 8 }); p.cone(0, .26, 0, .175, .34, WATER, { seg: 8 }); };
  const can = p => {                                                             // bình tưới đỏ, vòi về bên phải
    const c = '#ff5a5f'; p.cyl(0, 0, 0, .85, 1.25, c, { seg: 18, r2: .72 }); p.cyl(0, 1.2, 0, .76, .12, '#ffffff', { seg: 18 }); p.cyl(0, 1.28, 0, .64, .06, WATER, { seg: 16, flat: 1 }); p.cyl(0, .5, 0, .83, .2, '#ffffff', { seg: 18, r2: .8 });
    p.cyl(.6, .4, 0, .17, 1.35, c, { seg: 9, rz: -.95 }); p.cyl(1.6, 1.1, 0, .14, .3, '#ffffff', { seg: 12, r2: .38, rz: -.95 }); p.ring(-.85, .85, 0, .45, .11, '#ffffff', { seg: 14 });
  };
  const canPour = p => { p.at(-.75, .5, 0, 0, can); for (const [x, y, s] of [[1.25, 1.45, 1], [1.5, 1.05, 1.15], [1.65, .6, 1.3], [1.3, .75, .9], [1.75, .15, 1.2]]) p.at(x, y, 0, 0, drop, s); p.ball(1.5, .08, 0, .85, WATER, { seg: 14, sy: .12 }); p.ball(1.45, .14, .1, .5, '#8ad2ff', { seg: 12, sy: .12 }); };
  const sunny = p => {                                                           // ông mặt trời cười
    p.ball(0, 0, 0, 1.25, SUN, { seg: 18 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(cos(a) * 1.4, sin(a) * 1.4, 0, .3, i % 2 ? .6 : .9, '#ff9f2e', { seg: 6, rz: a - PI / 2 }); }
    eyes(p, .2, 1.13, .42, .16); for (const s of [-1, 1]) p.ball(s * .74, -.14, .96, .2, '#ff9b7a', { seg: 7, sz: .5 }); p.raw(new p.T.TorusGeometry(.36, .07, 5, 12, PI), 0, -.1, 1.2, 1, 1, 1, '#a8434f', { rz: PI, flat: 1 });
  };
  const patch = p => { p.cyl(0, 0, 0, 2.3, .05, '#ffe36b', { seg: 28, flat: 1 }); p.cyl(0, .03, 0, 1.7, .05, '#fff3a8', { seg: 28, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.box(cos(a) * 2.75, 0, sin(a) * 2.75, .7, .06, .22, SUN, { ry: -a, flat: 1 }); } };
  const THING = {
    shoe: { t: EN('A shoe.'), b: p => { p.soft(.15, 0, 0, 2.1, .26, .95, '#ffffff', { b: .1 }); p.soft(-.42, .2, 0, .95, 1.25, .86, '#8b6cf0', { b: .22 }); p.soft(.45, .2, 0, 1.35, .62, .86, '#8b6cf0', { b: .26 }); p.cyl(-.42, 1.42, 0, .33, .04, INK, { seg: 14 }); for (const x of [.05, .32, .59]) p.box(x, .82, 0, .1, .07, .66, '#ffffff'); } },
    ball: { t: EN('A ball.'), b: p => { p.ball(0, .95, 0, .9, '#ff9f2e', { seg: 16 }); p.ball(0, .95, 0, .915, '#ffffff', { seg: 16, sy: .28 }); } },
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1.1, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .64, .95, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .67, .24, SUN, { seg: 16 }); } },
  };
  // hai bạn thú đứng cạnh bà, cao khoảng 2.2
  const BEAST = {
    pig: { t: EN('A pig.'), b: p => { const c = '#ff9fbd', d = '#ff7fa6'; for (const s of [-1, 1]) for (const z of [-.3, .34]) p.cyl(s * .34, 0, z, .2, .5, d, { seg: 8 }); p.ball(0, .82, -.05, .68, c, { seg: 12, sz: 1.1 }); p.ball(0, 1.62, .2, .74, c, { seg: 14 }); for (const s of [-1, 1]) { p.cone(s * .42, 2.1, .2, .24, .42, d, { seg: 4, rz: -s * .35 }); p.ball(s * .1, 1.52, 1.18, .055, '#a83a60', { seg: 5 }); } p.cyl(0, 1.52, .8, .28, .34, d, { seg: 10, rx: PI / 2 }); eyes(p, 1.82, .84, .3, .12); } },
    duck: { t: EN('A duck.'), b: p => { const w = '#ffffff', o = '#ff9f2e'; for (const s of [-1, 1]) { p.ball(s * .3, .1, .3, .28, o, { seg: 7, sy: .4, sz: 1.4 }); p.cyl(s * .3, .1, .05, .08, .4, o, { seg: 6 }); p.ball(s * .72, .95, -.1, .32, '#e8f0fa', { seg: 9, sy: 1.1, sz: 1.7 }); } p.ball(0, .92, -.05, .74, w, { seg: 14, sy: .85, sz: 1.2 }); p.cone(0, 1.1, -.8, .3, .6, w, { seg: 7, rx: -.9 }); p.cyl(0, 1.3, .3, .34, .5, w, { seg: 10 }); p.ball(0, 2, .32, .56, w, { seg: 14 }); p.ball(0, 1.86, .95, .32, o, { seg: 9, sy: .38, sz: 1.1 }); eyes(p, 2.12, .8, .24, .11); } },
  };
  const paw = (y, top) => { const e = G.el('div', 'CT-c item', '👣'); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; };      // thẻ nằm thấp để không che đồ vật

  const T = {
    seeds: EN('Find the seeds!'), one: EN('A seed!'), sleep: 'Hạt ngủ trong đất rồi. Hạt khát nước quá!',
    water: EN('Where is the water?'), grow: 'Tí tách! Ơ kìa, mầm cây chui lên rồi!',
    sun: 'Mầm cây cần nắng. Con đội mầm tới chỗ nắng nhé.', again: EN('Follow the sun!'), sneeze: 'Hoa nở rồi! Hoa ngứa mũi quá. Hắt… xì!',
    three: EN('Get three flowers!'), got: EN('Three flowers!'), car: 'Con lên xe, chở hoa đi tặng bà nhé.', give: EN('Give the flowers to grandma!'),
    thanks: EN('Flowers! Thank you!'), oops: 'Ôi, lại hắt xì! Hoa mọc cả trên đầu con kìa!',
  };

  C.mission({ id: 'bvuon', kid: 'bean', area: 'kh', skill: 'kh.be_trongcay', title: 'Người làm vườn nhí', icon: '🌷', giver: 'nfarm', levels: 1, total: 4,
    story: h => `${h} ơi, mình trồng hoa tặng bà ngoại nhé?`, end: 'Có đất, có nước, có nắng là có hoa. Con giỏi quá!',
    steps: async m => {
      const P = C.player, F = C.blocks.farm, H = C.blocks.home, at = (x, z, b = F) => ({ x: b.x + x, z: b.z + z }), quick = () => C.auto && C.auto !== 'walk';
      const goTo = async (x, z, b) => { const q = at(x, z, b); if (quick()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = 0; };
      const bum = a => { C.pal.spot = a; }, lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, view = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const granny = C.who('nhome'); let facing = false; m.clean(() => { bum(null); if (granny && granny.home) { granny.x = granny.home.x; granny.z = granny.home.z; granny.yaw = granny.home.yaw; } });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, achoo = () => { if (G.BK && G.BK.noise) G.BK.noise(.45, 1800, .3); note(700, .35, 'triangle', .2, 220); };
      // vật vui thì nhún nhảy, mặt trời thì lắc lư
      const dance = [], tick = t => { dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * 3.6 + i * .8)) * (r.hop || .25); r.g.rotation.z = sin(t * 2.6 + i) * (r.sway || .06); }); if (facing) granny.yaw = 0; };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); const still = r => { const i = dance.indexOf(r); if (i >= 0) dance.splice(i, 1); r.g.rotation.z = 0; r.g.position.y = r.y0; };
      const hold = (b, s = .62) => m.carry({ build: p => p.at(0, -.1, 0, 0, b, s) });
      const swell = async (r, ms = 600, s = 1) => { await m.tween(ms, u => { const k = u < .7 ? u / .7 * 1.2 : 1.2 - (u - .7) / .3 * .2; r.g.scale.setScalar(Math.max(.001, s * k)); }); };
      const heldGrow = () => m.tween(700, u => { if (P.held) { const k = u < .7 ? .55 + u / .7 * .6 : 1.15 - (u - .7) / .3 * .15; P.held.scale.setScalar(k); } });
      // hắt xì: hoa văng ra từ một chỗ, rơi xuống khắp sân
      const spray = (from, list) => Promise.all(list.map(async (q, i) => { await m.nap(i * 45); const r = m.prop(flower(BLOOM[i % BLOOM.length]), from.x, from.y, from.z, { s: .3, sr: .5 }); await Promise.all([r.move(q.x, 0, q.z, 1000, 4), m.tween(1000, u => r.g.scale.setScalar(.3 + .75 * u))]); G.sfx('pop'); return r; }));

      // 1. tìm hạt, hạt bay vào chậu đất
      const X = 0, Z0 = .4, S = 1.3; let big = m.prop(pot, F.x + X, 0, F.z + Z0, { s: S, sr: 1.5 }), k = 0; const w1 = pick(['shoe', 'ball']), w2 = pick(['ball', 'hat', 'shoe'].filter(x => x !== w1));
      await m.collect({ key: 'find-seeds', label: 'Find the seeds', spots: [[-8, 4.4], [-3.4, 6.2], [3.6, 6], [8.2, 4.4]].map(a => at(...a)), items: [0, 1, 2].map(() => ({ ok: true, build: p => p.at(0, 0, 0, 0, seed, 1.2) })).concat({ ok: false, k: w1, build: THING[w1].b }), ask: T.seeds, explain: o => THING[o.k].t,
        found: async () => { const i = k++, r = m.prop(seed, P.x, 1.4, P.z, { s: .9, shadow: false }), say = m.say(T.one); say.catch(() => {}); await Promise.all([r.move(F.x + (i - 1) * .4, 1.7, F.z + Z0, 850, 3), m.tween(850, u => r.g.scale.setScalar(.9 - .5 * u))]); G.sfx('pop'); await r.move(r.x, .5, r.z, 300); r.remove(); await say; } });
      lock(); bum(at(5.4, 3.4)); view(0, .8, 1.8, 13, .42); await goTo(-3.8, 3.2); P.yaw = 2; dance.push(big); big.sway = .1; big.hop = .1; await m.say(T.sleep); still(big);

      // 2. nước ở đâu? bình tưới bay lên tưới, mầm chui lên (máy quay gần để ao vịt ở mép tây không lọt vào hình, kẻo thành đáp án thứ hai)
      await m.choose({ key: 'where-water', label: 'Where is the water?', gap: 10.5, shot: { z: F.z + 8.9, dist: 15 }, options: [{ ok: true, ...paw(2, 165), build: p => p.at(0, 0, -2.2, 0, canPour, 1.2) }, { ok: false, k: w2, ...paw(2, 165), build: p => p.at(0, 0, -2.2, 0, THING[w2].b, 1.25) }], ask: T.water, explain: o => THING[o.k].t });
      lock(); bum(at(5.4, 3.4)); view(0, .8, 2.2, 13, .36); const jug = m.prop(can, P.x, 1.2, P.z - 2, { s: 1.1, shadow: false }), jx = F.x - 2.7; await jug.move(jx, 3.6, F.z + Z0, 900, 1.5); goTo(-4.4, 4).catch(() => {}); await m.tween(350, u => { jug.g.rotation.z = -.5 * u; });
      const rain = Array.from({ length: 9 }, async (_, i) => { await m.nap(i * 130); const d = m.prop(drop, F.x - .55 + (i % 3) * .25, 3.6, F.z + Z0 + .1, { s: 1.1, shadow: false }); note(900 + (i % 3) * 160, .12, 'sine', .15); await d.move(F.x - .35 + (i % 4) * .28, 1.7, F.z + Z0 + .1, 420); d.remove(); }); await Promise.all(rain); jug.move(jx - 6, 9, F.z - 4, 800).then(() => jug.remove()).catch(() => {});
      const baby = m.prop(PLANT[1], F.x + X, 1.3 * S, F.z + Z0, { s: .001, shadow: false }); G.sfx('star'); note(300, .4, 'triangle', .25, 800); await swell(baby, 700, S * 1.25); dance.push(baby); baby.sway = .18; baby.hop = .12; await m.say(T.grow);

      // 3. đội mầm chạy theo ông mặt trời, tới mỗi chỗ nắng cây lại lớn thêm
      dance.length = 0; await goTo(-3, 3.4); baby.remove(); big.remove(); hold(potted(1)); G.sfx('pop'); bum(null);
      const RAY = [[7, 5.4], [-6.6, 6.4]], sun = m.prop(sunny, F.x + 13, 13, F.z - 3, { shadow: false }), lit = m.prop(patch, F.x + RAY[0][0], 0, F.z + RAY[0][1], { shadow: false }); sun.sway = .16; sun.hop = .3;
      for (let i = 0; i < 2; i++) {
        const [x, z] = RAY[i]; if (i) { still(sun); lit.g.visible = false; }
        view(0, 5, 2.4, 23, .5); bum(at(0, 11)); const fly = Promise.all([sun.move(F.x + x + (i ? 3.4 : -2.6), 6, F.z + z - 5, 1000, i ? 2 : 0), i ? lit.move(F.x + x, 0, F.z + z, 1000) : null]).then(() => { lit.g.visible = true; dance.push(sun); G.sfx('star'); }); if (i) await fly; else fly.catch(() => {});
        free(); await m.go(at(x, z), { say: i ? T.again : T.sun, icon: '☀️', r: 1.9 }); await fly;
        lock(); await goTo(x, z); view(x, z, 3.2, 14, .3); bum(at(x + (i ? 4.2 : -4.2), z + 1.4)); await m.nap(300); hold(potted(i + 2)); note(400, .5, 'triangle', .25, 1000); await heldGrow(); G.sfx('star'); if (!i) await m.nap(700);
      }

      // hoa ngứa mũi, hít vào… hắt xì! hoa văng khắp nông trại
      const talk = m.say(T.sneeze); talk.catch(() => {}); await m.tween(1500, u => { if (P.held) P.held.scale.set(1 + .18 * u, 1 + .3 * u, 1 + .18 * u); }); for (let i = 0; i < 4; i++) { if (P.held) P.held.scale.setScalar(i % 2 ? 1.12 : 1.24); await m.nap(170); } await talk;
      achoo(); lit.remove(); if (P.held) P.held.scale.set(1.35, .6, 1.35); m.jump(); view(0, 4.6, 2, 24, .5); m.tween(500, u => { if (P.held) P.held.scale.set(1.35 - .35 * u, .6 + .4 * u, 1.35 - .35 * u); }).catch(() => {});
      const field = await spray({ x: P.x, y: 4.4, z: P.z }, [[-9.5, 2.4], [-5, 1.8], [-.5, 2.2], [4.4, 1.8], [9.2, 2.6], [-2.6, 6], [2.8, 6.4], [7.6, 7.4], [-9.8, 10], [0, 10.4]].map(a => at(...a))); await m.nap(700);

      // 4. hái thêm ba bông cho đầy chậu
      const px = F.x, pz = F.z + .6; await goTo(-1, 5); m.carry(null); big = m.prop(potted(3), P.x, 2.4, P.z, { s: .62, sr: 1.4 }); await Promise.all([big.move(px, 0, pz, 700, 1.5), m.tween(700, u => big.g.scale.setScalar(.62 + .48 * u))]); dance.push(big); field.forEach(r => r.remove());
      let c = 0; await m.count({ key: 'flowers-3', label: 'Get three flowers', n: 3, spread: 5, item: { icon: '<svg viewBox="0 0 100 100" style="width:44px;height:44px"><g fill="#ff6fa5"><circle cx="50" cy="22" r="19"/><circle cx="77" cy="42" r="19"/><circle cx="67" cy="74" r="19"/><circle cx="33" cy="74" r="19"/><circle cx="23" cy="42" r="19"/></g><circle cx="50" cy="51" r="17" fill="#ffd23f"/></svg>', build: p => p.at(0, 0, 0, 0, flower(BLOOM[c++ % BLOOM.length]), 1.1) }, ask: T.three, explain: g => EN(NUM[Math.min(6, g)]), after: null });
      lock(); view(0, 1.6, 2.2, 13, .34); bum(at(4.8, 3.6)); await goTo(-3.6, 3.6); const three = [0, 1, 2].map(i => m.prop(flower(BLOOM[i + 1]), P.x, 2, P.z, { s: .8, shadow: false })); three.forEach((r, i) => { r.d = m.nap(i * 180).then(() => r.move(px + [-.68, .68, 0][i], 1.4, pz + .3, 700, 2)); r.d.catch(() => {}); });
      const s3 = m.say(T.got); s3.catch(() => {}); await Promise.all(three.map(r => r.d)); three.forEach(r => r.remove()); still(big); big.remove(); big = m.prop(potted(3, 3), px, 0, pz, { s: 1.1, sr: 1.4 }); G.sfx('star'); await swell(big, 450, 1.1); await s3; await m.nap(400);

      // 5. chở hoa sang nhà bà
      big.remove(); hold(potted(3, 3)); sun.remove(); m.shot(null); bum(null); free(); await m.ride('truck', { say: T.car });
      const side = pick([-1, 1]), who = pick(Object.keys(BEAST)), gp = at(side * 5.2, .6, H); granny.x = gp.x; granny.z = gp.z; facing = true; const pal = m.prop(BEAST[who].b, H.x - side * 5.2, 0, H.z + .6, { s: 1.15 }); pal.hop = .2; dance.push(pal);
      await m.go('home', { icon: '👵' }); const car = P.car; lock(); m.unride(); if (car) { const a = car.x, b = car.z, q = at(-9.4, 13.4, H); await m.tween(600, u => { car.x = a + (q.x - a) * u; car.z = b + (q.z - b) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.5, car.z); }); }

      // 6. bà ngoại đứng đâu nhỉ?
      view(0, 3.6, 2.2, 19, .44, H); bum(at(2.8, 10.6, H)); await goTo(0, 9, H);
      await m.choose({ key: 'give-grandma', label: 'Give the flowers to grandma', options: [{ ok: true, ...paw(3.4, 185), at: at(side * 5.2, 3.8, H) }, { ok: false, ...paw(3.4, 185), at: at(-side * 5.2, 3.8, H) }], ask: T.give, explain: () => BEAST[who].t });
      lock(); const gx = side * 5.2; bum(at(gx - side * 5.4, 3.4, H)); view(gx, 1.6, 2, 13, .32, H); await goTo(gx - side * 2.7, 2.6, H); P.yaw = side * PI / 2; m.carry(null); const gift = m.prop(potted(3, 3), P.x, 2.4, P.z, { s: .62, sr: 1 }), gq = at(gx + side * 2.3, 1.6, H); await gift.move(gq.x, 0, gq.z, 800, 1.6); granny.anim = 'cheer'; G.sfx('star'); await m.say(T.thanks, 'nhome');

      // kết: hắt xì lần nữa, sân nhà bà đầy hoa, trên đầu bé cũng mọc một bông
      granny.anim = 'idle'; await m.tween(900, u => gift.g.scale.set(.62 + .12 * u, .62 + .24 * u, .62 + .12 * u)); achoo(); gift.g.scale.setScalar(.62); P.yaw = 0; view(0, 2.4, 2.4, 22, .4, H);
      const burst = spray({ x: gq.x, y: 2.4, z: gq.z }, [[-10, 1.6], [-7.6, 5.4], [-3.2, 5.8], [-1, .4], [1, 4.6], [3.4, 6.4], [7.8, 5.2], [10, 2], [-9.8, 9], [9.8, 9]].filter(a => Math.hypot(a[0] - gx + side * 5.4, a[1] - 3.4) > 2.4 && Math.hypot(a[0] - (gx - side * 2.7), a[1] - 2.6) > 2.4 && Math.hypot(a[0] - gx - side * 2.3, a[1] - 1.6) > 1.8 && !(a[1] > 2.6 && a[1] < 8 && Math.abs(a[0] - gx + side * 2.7) < 2.4)).map(a => at(...a, H)));
      burst.catch(() => {}); await m.nap(900); m.carry({ build: p => p.at(0, -.25, 0, 0, q => { q.cyl(0, 0, 0, .1, .75, LEAF, { seg: 7 }); for (const s of [-1, 1]) leaf(q, 0, .15, s, .9); head(q, 1.25, '#ff9f2e', .55, true); }) }); await heldGrow(); G.sfx('win'); granny.anim = 'cheer'; await m.say(T.oops, 'nhome'); await burst; (await burst).forEach(r => { r.hop = .3; dance.push(r); });
      view(gx - side * 1.4, 2, 2.2, 14, .34, H); await m.nap(900); granny.anim = 'idle';
    },
    lines: () => [...Object.values(T), ...Object.values(THING).map(x => x.t), ...Object.values(BEAST).map(x => x.t), ...NUM.slice(1).map(EN)] });
})();


// Nhiệm vụ Bean: Bác tài nhí. Gara mở tiệc, con lái xe đi đón khách: đánh thức xe buýt ngủ nướng, tìm bánh xe lăn mất, chở vịt con, gọi xe tải cho bạn voi to quá cỡ, và… trong hộp quà có gì kêu brừm brừm?
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fffaf0', SUN = '#ffd23f', TYRE = '#39324f', RED = '#ff4d5e', pick = a => a[Math.floor(Math.random() * a.length)];
  // ---------- còi: xe buýt bíp bíp, xe tải trầm, xe con rồ máy
  const tone = (l) => { for (const [ms, f, d, k, v, to] of l) setTimeout(() => { if (C.on && !G.MUTE) G.BK.note(f, d, k, v, to); }, ms); };
  const HORN = { bus: () => tone([[0, 523, .2, 'square', .09], [260, 523, .28, 'square', .09]]), truck: () => tone([[0, 165, .4, 'sawtooth', .16], [520, 165, .6, 'sawtooth', .16]]), car: () => tone([[0, 90, .4, 'sawtooth', .16, 230], [450, 90, .7, 'sawtooth', .16, 300]]) };

  // ---------- xe có mặt cười, đầu xe hướng +z
  const wheelAt = (p, x, y, z, r = .5) => { p.cyl(x + .18, y, z, r, .36, TYRE, { rz: PI / 2, seg: 16 }); p.cyl(x + (x > 0 ? .2 : -.12), y, z, r * .55, .1, CREAM, { rz: PI / 2, seg: 10 }); p.cyl(x + (x > 0 ? .24 : -.2), y, z, r * .2, .06, SUN, { rz: PI / 2, seg: 6 }); };
  const smile = (p, y, z, k = 1) => { for (let i = -3; i <= 3; i++) p.box(i * .1 * k, y + i * i * .018 * k, z, .12 * k, .08 * k, .08, INK, { flat: 1, rz: i * .13 }); };
  const cheek = (p, y, z, dx) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .13, '#ff9fb2', { seg: 6, sz: .4 }); };
  const truck = (p, wheel) => {
    const O = '#ff8a3d', M = '#ffb066', K = '#5b6478', T = '#7a5cf0';
    p.box(0, .48, -.05, 1.9, .26, 4.5, K); p.soft(0, .36, 2.3, 2.3, .32, .3, CREAM, { b: .1 });
    p.soft(0, .6, 1.5, 2.24, 1.1, 1.62, O, { b: .2 }); for (const s of [-1, 1]) for (const z of [2.12, .82]) p.box(s * .98, 1.6, z, .16, 1.5, .16, M); p.box(0, 1.6, .8, 1.9, .55, .12, M); p.soft(0, 3.05, 1.46, 2.3, .3, 1.7, CREAM, { b: .13 }); for (const x of [-.5, 0, .5]) p.ball(x, 3.4, 1.9, .13, SUN, { seg: 6 });
    // thùng hở, chở được cả bạn voi
    p.box(0, .74, -.95, 2.4, .2, 2.95, '#c98a4b'); for (const s of [-1, 1]) { p.box(s * 1.16, .9, -.95, .14, .75, 2.95, T); p.box(s * 1.18, 1.52, -.95, .2, .14, 3, SUN); p.ball(s * .8, .8, -2.44, .13, RED, { seg: 6 }); } for (const z of [.48, -2.38]) { p.box(0, .9, z, 2.4, .75, .14, T); p.box(0, 1.52, z, 2.5, .14, .2, SUN); }
    for (const s of [-1, 1]) for (const z of [1.5, -1.45]) wheel(s * 1.08, z, .54, CREAM);
  };
  const car = (p, wheel, c = '#ff5463') => {
    p.soft(0, .4, 0, 2.2, .85, 4, c, { b: .3 }); p.soft(0, 1.1, -.3, 1.9, .95, 2.1, c, { b: .35 }); p.box(0, 1.25, .72, 1.5, .58, .12, '#c9f0ff', { rx: -.2, flat: 1 }); for (const s of [-1, 1]) for (const z of [.2, -.78]) p.box(s * .94, 1.25, z, .08, .52, .78, '#c9f0ff', { flat: 1 });
    p.box(0, .5, 2.02, 1.7, .16, .1, CREAM); for (const s of [-1, 1]) for (const z of [1.25, -1.25]) wheel(s * 1.02, z, .5, CREAM);
  };
  const KIND = { bus: { b: (p, w) => C.cars.bus.build(p, w), f: [1.12, 2.5, .62, 3.45], lid: '#25b8b0' }, truck: { b: truck, f: [1.22, 2.32, .62, 3.35], lid: '#ff8a3d' }, car: { b: car, f: [.98, 2, .6, 2.05], lid: '#ff5463' } };
  const eyes = (p, k) => { const [y, z, dx] = KIND[k].f; for (const s of [-1, 1]) { p.ball(s * dx, y, z, .32, '#ffffff', { seg: 12, sz: .6 }); p.ball(s * dx * .94, y, z + .15, .18, INK, { seg: 9, sz: .6 }); p.ball(s * dx * .94 + .06, y + .08, z + .25, .06, '#ffffff', { seg: 5 }); } };
  // st: { up: đã thức, n: số bánh đã lắp }. ry quay cả xe
  const ride = (k, st = { up: true }, o = {}) => p => {
    let q0 = null; const [y, z, dx, top] = KIND[k].f;
    p.part(o.x || 0, 0, o.z || 0, q => {
      q0 = q; let i = 0; KIND[k].b(q, (x, wz, r) => { if (st.w == null || i++ < st.w) wheelAt(q, x, r, wz, r); }, o.c); eyes(q, k); smile(q, y - .5, z + .06); cheek(q, y - .32, z + .02, dx + .24);
      if (!st.up) { q.part(0, 0, 0, a => { for (const s of [-1, 1]) { a.ball(s * dx, y, z + .03, .345, KIND[k].lid, { seg: 12, sz: .75 }); for (let j = -2; j <= 2; j++) a.box(s * dx + j * .1, y - .1 + j * j * .02, z + .27, .12, .06, .06, INK, { flat: 1, rz: j * .2 }); } }, g => { g.visible = !st.up; });
        q.part(0, top, .9, a => { a.cyl(0, -.12, 0, .8, .3, CREAM, { seg: 14 }); a.cone(0, .1, 0, .7, 1.5, '#5b7cf0', { seg: 12, rz: -.35 }); a.ball(.55, 1.5, 0, .28, SUN, { seg: 9 }); }, (g, t) => { if (st.up) { st.t0 = st.t0 || t; const u = t - st.t0; g.position.y = top + u * 9; g.rotation.z = u * 7; g.visible = u < 1.2; } }); }
    }, (g, t) => { g.rotation.y = o.ry || 0; const s = o.s || 1; g.scale.set(s, s * (st.up ? 1 : 1 + sin(t * 2.6) * .045), s); g.position.y = st.up && st.dance ? Math.abs(sin(t * 6 + (o.x || 0))) * .35 : 0; if (q0) q0.parts.forEach(a => a.tick && a.tick(a.g, t)); });
  };
  const toy = (k, c) => p => { let q0; p.part(0, 0, 0, q => { q0 = q; KIND[k].b(q, (x, z, r) => wheelAt(q, x, r, z, r), c); eyes(q, k); smile(q, KIND[k].f[0] - .5, KIND[k].f[1] + .06); }, (g, t) => { g.scale.setScalar(k === 'bus' ? .52 : .62); g.rotation.y = .75 + sin(t * 3) * .2; g.position.y = Math.abs(sin(t * 5)) * .22; void q0; }); };
  const wheelProp = p => { p.cyl(0, 1, -.3, 1, .6, TYRE, { rx: PI / 2, seg: 20 }); p.cyl(0, 1, .28, .58, .08, CREAM, { rx: PI / 2, seg: 16 }); p.cyl(0, 1, .34, .2, .08, SUN, { rx: PI / 2, seg: 10 }); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; p.ball(cos(a) * .39, 1 + sin(a) * .39, .37, .08, INK, { seg: 5 }); } };
  const ODD = {
    hat: { t: EN('A hat.'), b: p => { p.cyl(0, .1, 0, 1, .12, '#8b6cf0', { seg: 18 }); p.cyl(0, .2, 0, .6, .95, '#8b6cf0', { seg: 16 }); p.cyl(0, .3, 0, .63, .22, SUN, { seg: 16 }); } },
    banana: { t: EN('A banana.'), b: p => { for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a), 1.4 - cos(a) * .9, 0, .36 - Math.abs(i - 4) * .045, i === 0 ? '#8a6a2f' : i === 8 ? '#a8c34a' : '#ffdc35', { seg: 9 }); } } },
    fish: { t: EN('A fish.'), b: p => { p.ball(0, .95, 0, .75, '#ff8a3d', { seg: 14, sy: .72, sz: .5 }); p.cone(1.15, .95, 0, .5, .75, '#ffb066', { seg: 4, rz: PI / 2 }); p.cone(0, 1.35, 0, .3, .5, '#ffb066', { seg: 5 }); p.ball(-.4, 1.08, .32, .13, '#ffffff', { seg: 8 }); p.ball(-.42, 1.08, .42, .07, INK, { seg: 6 }); } },
  };
  const NAME = { bus: EN('A bus.'), truck: EN('A truck.'), car: EN('A car.') }, tag = (h, y, top) => { const e = G.el('div', 'CT-c item', h); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; };

  const T = {
    sleep: 'Suỵt! Xe buýt đang ngủ. Mình gọi bạn dậy đón khách nhé!', askBus: EN('Where is the bus?'), lost: 'Ối! Bánh xe lăn đi mất rồi!', askWheel: EN('Find the wheels!'), wheel: EN('A wheel!'), fixed: 'Lắp xong rồi! Xe buýt chạy được rồi!',
    on: 'Bác tài lái xe buýt tới công viên đón khách nào!', duck: 'Quạc quạc! Cho các bé vịt đi với!', ele: 'Chờ voi với! Voi cũng đi dự tiệc!', flat: 'Bẹp! Bạn voi to quá. Mình gọi xe tải nhé!',
    askTruck: EN('Where is the truck?'), on2: 'Voi ngồi vừa rồi! Con lái xe tải về gara nhé.', box: 'Ơ, hộp quà to đang rung kìa!', askCar: EN('Find the cars!'), car: EN('A car!'),
    prize: 'Tặng con vô lăng vàng của bác tài nhí!',
  };

  // xe tải thùng hở cho bé lái (không nằm trong gara, không chạy ngoài phố)
  C.car({ id: 'bxe_truck', name: 'Xe tải của bác tài nhí', icon: '🚚', speed: 13, seat: [-.45, .82, 1.4], seat2: [.45, .82, 1.4], build(p, wheel) { truck(p, wheel); eyes(p, 'truck'); smile(p, .72, 2.38); cheek(p, .9, 2.34, .86); } });

  C.mission({ id: 'bxe', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Bác tài nhí', icon: '🚌', giver: 'ngarage', levels: 1, total: 4,
    story: h => [`${h} ơi, hôm nay gara mở tiệc!`, 'Con làm bác tài, đi đón khách nhé?'], end: 'Bác tài nhí giỏi quá! Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, W = C.W, A = C.blocks.garage, K = C.blocks.park, ga = (x, z) => ({ x: A.x + x, z: A.z + z }), pk = (x, z) => ({ x: K.x + x, z: K.z + z }), put = async a => { if (C.auto && C.auto !== 'walk') C.tp(a.x, a.z); else await m.walk(a.x, a.z); P.yaw = 0; };
      m.clean(() => { C.pal.spot = null; }); const pal = a => { C.pal.spot = a; };
      // xe của bé đang đậu ở gara: chạm vào thì không lên xe giữa lúc làm việc; tới câu "Find the cars!" thì cất hẳn cho khỏi nhầm
      const mine = (W.garage || []).filter(c => c.mine).map(c => ({ c, x: c.x })); mine.forEach(a => { a.c.x = 9999; }); m.clean(() => mine.forEach(a => { a.c.x = a.x; a.c.g.visible = true; }));
      const hush = c => { m.unride(); W.garage = W.garage.filter(x => x !== c); C.scene.remove(c.g); };      // bé xuống xe, xe thật nhường chỗ cho xe trong cảnh
      // bạn thú: vịt con và voi
      const actor = (look, x, z, s) => {
        const v = C.villager(look), g = new window.THREE.Group(), a = { g, x, z, y: 0, anim: 'idle', ph: x }; g.add(v.g); g.scale.setScalar(s); g.position.set(x, .14, z); C.scene.add(g); C.shadow(g, s); const tick = t => v.pose(a.anim, t + a.ph); W.ticks.add(tick);
        a.move = (tx, ty, tz, ms, arc = 0) => { const x0 = a.x, y0 = a.y, z0 = a.z; return m.tween(ms, u => { g.position.set(x0 + (tx - x0) * u, .14 + y0 + (ty - y0) * u + sin(u * PI) * arc, z0 + (tz - z0) * u); }).then(() => { a.x = tx; a.y = ty; a.z = tz; }); };
        a.on = (host, lx, ly, lz) => { host.add(g); g.position.set(lx, ly, lz); };
        m.clean(() => { W.ticks.delete(tick); g.removeFromParent(); g.traverse(k => k.geometry && k.geometry.dispose()); }); return a;
      };
      const SEAT = [1.35, 0, -1.35], DUCK = ['#ff7aa2', '#5fc9f3', '#7ed957'];

      // 1. đánh thức xe buýt
      const o1 = pick(['car', 'truck']), nap1 = { up: false }, st1 = { bus: { up: false }, [o1]: nap1 }, opt = (k, st, ok, h) => ({ ok, k, ...tag(h, 2, 185), build: ride(k, st, { z: -3, ry: .55 }) });
      await m.say(T.sleep);
      await m.choose({ key: 'bus', label: 'Where is the bus?', gap: 8.4, options: [opt('bus', st1.bus, true, '💤'), opt(o1, nap1, false, '💤')], ask: T.askBus, explain: o => NAME[o.k], after: async () => { st1.bus.up = true; HORN.bus(); await m.say(NAME.bus); } });

      // 2. xe buýt mừng quá nhảy tưng tưng, bánh xe lăn mất
      C.freeze(true); const bp = ga(2, -1), slot = (x, z) => (x > 0 ? (z > 0 ? 0 : 3) : z > 0 ? 1 : 2);        // bánh số 0 không rơi, các bánh sau lắp dần
      let bus = null; const setBus = n => { if (bus) bus.remove(); bus = m.prop(q => q.at(0, 0, 0, PI / 2, r => { KIND.bus.b(r, (x, z, rr) => { if (slot(x, z) <= n) wheelAt(r, x, rr, z, rr); }); eyes(r, 'bus'); smile(r, .62, 2.56); }), bp.x, 0, bp.z, { sr: 2.4 }); };
      setBus(3); m.shot({ x: bp.x, z: bp.z + 2, y: 1.8, yaw: 0, dist: 15, pitch: .36 }); const s0 = ga(-4, 4); pal(ga(-6, 4.4)); await put(s0); for (const h of [1.6, 2.4]) await bus.move(bp.x, 0, bp.z, 520, h);
      setBus(0); bus.g.rotation.x = .05; G.sfx('pop'); const lostSay = m.say(T.lost); await Promise.all([[-7, 5], [1, 7.5], [9, 5]].map(async ([x, z], i) => { const w = m.prop(wheelProp, bp.x - 1.5 + i * 1.5, 0, bp.z + 1.8), t = ga(x, z); w.g.scale.setScalar(.7); await w.move(t.x, 0, t.z, 1000 + i * 150, 1.4); w.remove(); })); await lostSay; pal(null);
      const od = pick(Object.keys(ODD)); let got = 0; const SP = [[1.45, 1.2], [-1.45, 1.2], [-1.45, -1.2]].map(([x, z]) => ({ x: bp.x + x, z: bp.z + z }));
      await m.collect({ key: 'wheel', label: 'Find the wheels', items: [0, 1, 2].map(() => ({ ok: true, y: 2.4, build: wheelProp })).concat({ ok: false, k: od, build: ODD[od].b }), ask: T.askWheel, explain: o => ODD[o.k].t,
        found: async () => { const w = m.prop(wheelProp, P.x, 2.2, P.z), t = SP[got++]; const v = m.say(T.wheel); await Promise.all([w.move(t.x, 0, t.z, 650, 2), m.tween(650, u => w.g.scale.setScalar(1 - u * .48))]); w.remove(); setBus(got); G.sfx('correct'); await v; } });
      C.freeze(true); m.shot({ x: bp.x, z: bp.z + 2, y: 1.8, yaw: 0, dist: 15, pitch: .36 }); HORN.bus(); const fx = m.say(T.fixed); await bus.move(bp.x, 0, bp.z, 600, 1.6); await fx;

      // 3. lái xe buýt tới công viên đón khách
      const E = pk(12.8, 9), ele = actor({ kind: 'elephant', top: '#ff7aa2', hat: 'bow', hatColor: SUN }, E.x, E.z, 1.5), ducks = DUCK.map((c, i) => { const a = pk(-8.6 + i * 1.7, 5.2 + (i % 2) * .7); return actor({ kind: 'duck', top: c, hat: i === 1 ? 'cap' : 'bow', hatColor: DUCK[(i + 1) % 3] }, a.x, a.z, .8); }); ducks.forEach(d => { d.anim = 'wave'; });
      const drive = async (id, at, yaw, say) => { const r = m.ride(id, { at, say }), c = W.garage[W.garage.length - 1]; c.yaw = yaw; c.g.rotation.y = yaw; if (id === 'bus') { const f = new C.Paint(); eyes(f, 'bus'); smile(f, .62, 2.56); c.g.add(f.mesh()); } await r; return c; };
      bus.remove(); m.shot(null); C.freeze(false); const c1 = await drive('bus', bp, PI / 2, T.on), corner = { x: C.road(2), z: C.road(4) }; HORN.bus(); await m.rings([corner], { ry: PI / 2 }); await m.go('park', { icon: '🦆' });
      C.freeze(true); const pb = pk(1.5, 4); m.shot({ ...pk(0, 6), y: 2.6, yaw: 0, dist: 20, pitch: .4 }); const px = c1.g.position.x, pz = c1.g.position.z; hush(c1); const bus2 = m.prop(ride('bus', { up: true }, { ry: PI / 2 }), px, 0, pz, { sr: 2.4 }); const mv = bus2.move(pb.x, 0, pb.z, 900); pal(pk(-6.8, 10.4)); await put(pk(-4.6, 10.2)); await mv;
      await m.say(T.duck, C.who('npark') ? 'npark' : undefined); for (let i = 0; i < 3; i++) { const d = ducks[i]; d.anim = 'cheer'; await d.move(pb.x + SEAT[i], 3.25, pb.z, 650, 2.2); G.sfx('pop'); await m.tween(180, u => { bus2.g.scale.y = 1 - sin(u * PI) * .12; }); d.anim = 'idle'; }
      // voi xin đi cùng, nhảy lên và… bẹp
      ele.anim = 'walk'; const ev = m.say(T.ele); await ele.move(pk(7.6, 0).x, 0, pk(0, 6).z, 1500); ele.anim = 'cheer'; await ev; ele.anim = 'idle';
      const squash = async (a, b, ms) => { await m.tween(ms, u => { const k = a + (b - a) * u; bus2.g.scale.set(1 + (1 - k) * .35, k, 1 + (1 - k) * .35); ducks.forEach(d => { d.g.position.y = .14 + 3.25 * k; }); if (ele.up) ele.g.position.y = .14 + 3.25 * k; }); };
      await ele.move(pb.x, 3.25, pb.z + .5, 900, 3); ele.up = true; G.sfx('pop'); await squash(1, .38, 260); await m.say(T.flat); ele.up = false; ele.y = 3.25 * .38; await ele.move(pk(7.6, 0).x, 0, pk(0, 6).z, 800, 2); await squash(.38, 1.2, 260); await squash(1.2, 1, 200);
      // xe buýt chở vịt về trước
      HORN.bus(); const away = pk(27, 0).x - pb.x; await Promise.all([ele.move(pk(10.2, 0).x, 0, pk(0, 9).z, 900), m.tween(1500, u => { bus2.g.position.x = pb.x + away * u; ducks.forEach((d, i) => { d.g.position.x = pb.x + SEAT[i] + away * u; }); })]); bus2.g.visible = false; ducks.forEach(d => { d.g.visible = false; }); pal(null);

      // 4. gọi xe tải cho voi, chở voi về gara
      const o2 = pick(['car', 'bus']), st2 = { up: true }, wake2 = { up: true };
      await m.choose({ key: 'truck', label: 'Where is the truck?', at: 'park', gap: 8.4, options: [opt('truck', st2, true, '🔑'), opt(o2, wake2, false, '🔑')], ask: T.askTruck, explain: o => NAME[o.k], after: async () => { st2.dance = true; HORN.truck(); await m.say(NAME.truck); st2.at = { x: P.x, z: P.z }; } });
      C.freeze(true); const tp = pk(st2.at.x < K.x ? -4.2 : 4.2, 1.5), tr = m.prop(ride('truck', { up: true }, { ry: .55 }), tp.x, 0, tp.z, { sr: 2.4 }); m.shot({ x: tp.x, z: tp.z + 1, y: 2.4, yaw: 0, dist: 16, pitch: .42 }); const bed = { x: tp.x - sin(.55) * .95, z: tp.z - cos(.55) * .95 };
      await ele.move(bed.x, .95, bed.z, 1100, 3.4); G.sfx('pop'); await m.tween(250, u => { tr.g.scale.y = 1 - sin(u * PI) * .2; }); ele.anim = 'cheer'; await m.nap(700); ele.anim = 'idle';
      tr.remove(); m.shot(null); C.freeze(false); const back = drive('bxe_truck', tp, .55, T.on2), c2 = W.garage[W.garage.length - 1]; ele.on(c2.g, 0, .95, -.95); await back; HORN.truck();
      // gara đã bày tiệc: xe buýt với vịt con, hộp quà to
      const B = ga(5.6, -1.2), R = ga(-5, -1.2), X = ga(.3, -.9), dance = { up: true }; bus2.remove(); m.prop(ride('bus', dance, { ry: PI / 2 - .35 }), B.x, 0, B.z, { sr: 2.4 }); ducks.forEach((d, i) => { const a = PI / 2 - .35; d.g.visible = true; d.x = B.x + sin(a) * SEAT[i]; d.z = B.z + cos(a) * SEAT[i]; d.y = 3.25; d.g.position.set(d.x, 3.39, d.z); });
      const lid = m.prop(p => { p.soft(0, 0, 0, 3, .5, 3, '#ff7aa2', { b: .12 }); p.box(0, .02, 0, .5, .52, 3.05, SUN); for (const s of [-1, 1]) p.ball(s * .42, .8, 0, .42, SUN, { seg: 9, sz: .5, sy: .75 }); p.ball(0, .7, 0, .2, '#ff9f43', { seg: 7 }); }, X.x, 2.3, X.z, { shadow: false }), box = m.prop(p => { p.soft(0, 0, 0, 2.7, 2.35, 2.7, '#8fd3ff', { b: .12 }); p.box(0, .02, 0, .5, 2.3, 2.75, SUN); for (const [x, y] of [[-.85, .6], [.85, 1.5], [-.8, 1.7], [.9, .5]]) p.ball(x, y, 1.33, .16, '#ffffff', { seg: 7, sz: .3 }); }, X.x, 0, X.z);
      mine.forEach(a => { a.c.g.visible = false; });
      await m.rings([corner], { ry: PI / 2 }); await m.go('garage', { icon: '🎉' });
      C.freeze(true); hush(c2); ele.on(C.scene, 0, 0, 0); const RY = -PI / 2 + .45; m.prop(ride('truck', dance, { ry: RY }), R.x, 0, R.z, { sr: 2.4 }); ele.x = R.x - sin(RY) * .95; ele.z = R.z - cos(RY) * .95; ele.y = .95; ele.g.position.set(ele.x, 1.09, ele.z);

      // 5. hộp quà kêu brừm brừm
      m.shot({ ...ga(0, 1.5), y: 2.2, yaw: 0, dist: 18, pitch: .38 }); pal(ga(-3, 7.4)); await put(ga(-.8, 7)); const shake = n => m.tween(n, u => { const k = sin(u * 40) * .09; box.g.rotation.z = k; lid.g.rotation.z = k; lid.g.position.x = X.x - k * 2.3; box.g.position.y = .14 + Math.abs(sin(u * 20)) * .25; lid.g.position.y = 2.44 + Math.abs(sin(u * 20)) * .3; });
      await Promise.all([m.say(T.box), shake(1500)]); HORN.car(); await shake(1300); G.sfx('star'); const SPOT = [[-7.6, 5.2], [-2.6, 4], [2.9, 4.4], [7.8, 5.6]].map(a => ga(...a));
      await Promise.all([lid.move(X.x + 1, 0, X.z - 2.6, 900, 5), ...SPOT.map(async (a, i) => { const b = m.prop(p => p.ball(0, .5, 0, .55, ['#ff5d6e', SUN, '#b48cff', '#5fc9f3'][i], { seg: 10 }), X.x, 2, X.z); await b.move(a.x, 0, a.z, 900, 4); b.remove(); })]); pal(null);
      const cols = ['#ff5463', '#ffc62e', '#b48cff']; let n3 = 0;
      await m.collect({ key: 'car', label: 'Find the cars', items: cols.map(c => ({ ok: true, c, build: toy('car', c) })).concat({ ok: false, k: 'bus', build: toy('bus') }), spots: SPOT, ask: T.askCar, explain: o => NAME[o.k],
        found: async o => { const t = ga([-3.2, .3, 3.6][n3++], 1.6), r = m.prop(toy('car', o.c), P.x, 2.4, P.z), v = m.say(T.car); HORN.car(); await r.move(t.x, 0, t.z, 700, 2.4); await v; } });

      // tiệc: cả dàn xe nhún nhảy, voi thổi kèn, cổng bóng bay, vô lăng vàng
      C.freeze(true); pal(ga(3.4, 7)); await put(ga(0, 6.8)); m.shot({ ...ga(0, 1.5), y: 4, yaw: 0, dist: 24, pitch: .3 });
      const col = ['#ff5d6e', SUN, '#5fc9f3', '#7ed957', '#b48cff', '#ff9f43'], arch = m.prop(p => { for (let i = 0; i < 17; i++) { const a = PI * i / 16; p.ball(cos(a) * 10, sin(a) * 7.4 + .6, 0, .72, col[i % 6], { seg: 9, sy: 1.15 }); } }, A.x, -9, A.z + .6, { shadow: false }); await arch.move(A.x, 0, A.z + .6, 900);
      dance.dance = true; ducks.forEach(d => { d.anim = 'cheer'; }); HORN.bus(); await m.nap(900); HORN.truck(); await m.nap(1300); HORN.car(); await m.nap(1300); ele.anim = 'cheer'; tone([[0, 440, .25, 'sawtooth', .12, 620], [300, 440, .25, 'sawtooth', .12, 620], [600, 440, .7, 'sawtooth', .12, 760]]); await m.nap(1500);
      m.carry({ build: p => { const g = '#ffcf33'; p.ring(0, 1, 0, .85, .17, g, { seg: 24 }); p.cyl(0, 1, -.12, .3, .26, '#fff0a0', { rx: PI / 2, seg: 14 }); for (const a of [0, 2.1, -2.1]) p.box(sin(a) * .5, 1 + cos(a) * .5 - .12, 0, a ? .5 : .16, a ? .16 : .5, .12, g, { rz: a ? (a > 0 ? -.55 : .55) : 0 }); } }); G.sfx('win'); m.shot({ ...ga(0, 4), y: 3, yaw: 0, dist: 15, pitch: .32 }); await m.say(T.prize);
    },
    lines: () => [...Object.values(T), ...Object.values(NAME), ...Object.values(ODD).map(x => x.t)] });
})();


// Nhiệm vụ Bean: Người gác đèn. Xe buýt Cún chạy vòng vòng đuổi theo cái đuôi: đèn đỏ thì dừng, đèn xanh thì đi, dọc đường đón rùa và ếch, rồi… hươu cao cổ liếm đèn, đèn hoá màu tím, cả xe nhảy múa!
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fff6e2', SUN = '#ffd23f', RED = '#f5222d', GREEN = '#19c23c', PURPLE = '#a23cf0', BLUE = '#3f9cf5', DEEP = '#2468c8';
  const tone = l => { for (const [ms, f, d, k, v, to] of l) setTimeout(() => { if (C.on && !G.MUTE && G.BK) G.BK.note(f, d, k, v, to); }, ms); };
  const woof = () => tone([[0, 330, .13, 'square', .09, 190], [210, 350, .16, 'square', .09, 180]]), screech = () => tone([[0, 1100, .45, 'sawtooth', .05, 380]]), boing = () => tone([[0, 220, .22, 'triangle', .25, 620]]);
  const JIG = [392, 494, 587, 494, 659, 587, 494, 440], jig = () => tone(JIG.concat(JIG).map((f, i) => [i * 190, f, .16, 'square', .06]));

  // ---------- mặt đèn tròn: vui (xanh) hoặc phụng phịu (đỏ), quay về nam, tâm ở gốc
  const lampFace = (p, x, y, r, c, happy) => {
    p.cyl(x, y, -.2, r * 1.2, .34, INK, { rx: PI / 2, seg: 24, flat: 1 }); p.cyl(x, y, .12, r, .16, c, { rx: PI / 2, seg: 24, flat: 1 }); p.ball(x - r * .45, y + r * .5, .28, r * .16, '#ffffff', { seg: 7, sz: .3 });
    for (const s of [-1, 1]) { p.ball(x + s * r * .34, y + r * .12, .3, r * .15, INK, { seg: 8, sz: .4 }); p.ball(x + s * r * .34 + r * .05, y + r * .18, .36, r * .05, '#ffffff', { seg: 5 }); }
    for (let i = -3; i <= 3; i++) p.box(x + i * r * .11, y - r * .42 + (happy ? i * i * r * .022 : 0), .28, r * .13, r * .1, .06, INK, { flat: 1, rz: happy ? i * .16 : 0 });
  };
  const lamp = (c, happy) => p => p.part(0, 1.35, 0, q => { lampFace(q, 0, 0, 1.05, c, happy); for (const s of [-1, 1]) { q.cyl(s * .4, -1.38, 0, .1, .3, INK, { seg: 6 }); q.ball(s * .4, -1.34, .12, .2, INK, { seg: 7, sy: .6, sz: 1.4 }); } }, (g, t) => { g.rotation.y = sin(t * 2) * .22; g.position.y = 1.35 + Math.abs(sin(t * 3)) * .18; });
  // nút đèn to để bé đạp vào: đèn tròn trên cột
  const button = (c, happy) => p => { p.cyl(0, 0, 0, .2, 1.4, INK, { seg: 8 }); p.part(0, 2.55, 0, q => lampFace(q, 0, 0, 1.3, c, happy), (g, t) => { g.scale.setScalar(1 + sin(t * 4) * .04); }); };

  // ---------- cột đèn giao thông có mắt, hai bóng thật to. st: { on: 'red'|'green'|'purple'|null, hole: chưa có bóng xanh }
  const signal = st => p => {
    p.cyl(0, 0, 0, .95, .3, '#6b7690', { seg: 16, r2: .8 }); p.cyl(0, .25, 0, .22, 2.2, '#6b7690', { seg: 10 }); for (const y of [.8, 1.5]) p.cyl(0, y, 0, .235, .3, SUN, { seg: 10 });
    p.soft(0, 2.15, -.12, 2.5, 4.3, .95, SUN, { b: .3 }); p.soft(0, 2.35, .06, 2.1, 3.9, .95, '#2f3350', { b: .25 });
    for (const y of [5.3, 3.35]) { p.cyl(0, y, .5, .88, .1, '#171a2e', { rx: PI / 2, seg: 22, flat: 1 }); for (let i = -4; i <= 4; i++) p.box(sin(i * .3) * .93, y + cos(i * .3) * .93 - .05, .8, .32, .09, .6, '#171a2e', { rz: -i * .3, flat: 1 }); }
    for (const s of [-1, 1]) { p.ball(s * .5, 6.65, .15, .4, '#ffffff', { seg: 12 }); p.ball(s * .5, 6.68, .48, .2, INK, { seg: 9, sz: .5 }); p.ball(s * .5 + .07, 6.77, .57, .07, '#ffffff', { seg: 5 }); }
    const bulb = (y, dim, lit, name) => {
      p.part(0, y, .6, q => q.cyl(0, 0, 0, .8, .1, dim, { rx: PI / 2, seg: 22, flat: 1 }), g => { g.visible = st.on !== name && st.on !== 'purple' && !(name === 'green' && st.hole); });
      p.part(0, y, .62, q => { q.cyl(0, 0, 0, .86, .16, lit, { rx: PI / 2, seg: 24, flat: 1 }); q.ball(-.3, .36, .18, .14, '#ffffff', { seg: 7, sz: .3 }); q.raw(new q.T.RingGeometry(.92, 1.12, 26), 0, 0, .3, 1, 1, 1, lit, { flat: 1 }); }, (g, t) => { g.visible = st.on === name; g.scale.setScalar(1 + sin(t * 7) * .05); });
      p.part(0, y, .62, q => { q.cyl(0, 0, 0, .86, .16, PURPLE, { rx: PI / 2, seg: 24, flat: 1 }); for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * .5, sin(i * 1.257) * .5, .2, .13, '#ffffff', { seg: 6, sz: .3 }); }, (g, t) => { g.visible = st.on === 'purple'; g.rotation.z = t * 5; g.scale.setScalar(1.05 + sin(t * 15) * .1); });
    }; bulb(5.3, '#5a2030', RED, 'red'); bulb(3.35, '#174a2b', GREEN, 'green');
  };

  // ---------- xe buýt Cún hai tầng, nóc hở: đầu xe hướng +z, mặt cún, tai cụp, đuôi vẫy
  const tail = { fast: 0 };
  const bus = (p, wheel) => {
    p.soft(0, .42, -.1, 2.4, 1.8, 4.3, BLUE, { b: .3 }); p.box(0, 2.16, -.1, 2.42, .12, 4.2, CREAM);
    for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.box(s * 1.2, 1.18, -1.5 + i * 1.02, .06, .66, .82, '#cdeeff', { flat: 1 }); p.box(s * 1.2, .86, -.2, .08, .14, 3.7, SUN); p.box(s * 1.16, 2.2, -.25, .12, .62, 3.9, SUN); p.sign(s * 1.24, 2.26, -.35, 'BUS', { w: 1.5, h: .5, bg: CREAM, fg: DEEP, board: false, ry: s * PI / 2 }); wheel(s * 1.1, 1.3, .52, CREAM); wheel(s * 1.1, -1.45, .52, CREAM); }
    p.box(0, 2.2, -2.18, 2.4, .62, .12, SUN); p.box(0, 2.2, 1.72, 2.4, .4, .12, SUN);
    // mặt cún
    for (const s of [-1, 1]) { p.ball(s * .55, 1.72, 2, .42, '#ffffff', { seg: 12, sz: .55 }); p.ball(s * .5, 1.7, 2.2, .22, INK, { seg: 9, sz: .5 }); p.ball(s * .5 + .08, 1.8, 2.3, .08, '#ffffff', { seg: 5 }); p.ball(s * .32, .98, 2.2, .46, CREAM, { seg: 10, sy: .8, sz: .7 }); }
    p.ball(0, 1.28, 2.48, .27, INK, { seg: 10, sy: .75, sz: .7 }); p.ball(.05, .55, 2.3, .27, '#ff7f9f', { seg: 9, sy: 1.3, sz: .5 });
    for (const s of [-1, 1]) p.part(s * 1.18, 2.2, 1.6, q => q.ball(s * .12, -.5, 0, .36, DEEP, { seg: 9, sy: 1.8, sz: .9 }), (g, t) => { g.rotation.z = s * (.25 + Math.abs(sin(t * (tail.fast ? 11 : 3))) * (tail.fast ? .7 : .2)); });
    p.part(0, 1.6, -2.15, q => { q.cyl(0, 0, 0, .15, .8, DEEP, { seg: 7, rx: -.5 }); q.ball(0, .8, -.42, .24, CREAM, { seg: 7 }); }, (g, t) => { g.rotation.z = sin(t * (tail.fast ? 24 : 9)) * .7; });
  };
  C.car({ id: 'bxebuyt_cun', name: 'Xe buýt Cún', icon: '🚌', speed: 13, seat: [-.5, 1.62, 1], seat2: [.55, 1.62, 1], build: bus });

  // ---------- các bạn: mặt quay về +z, vẽ quanh gốc
  const eyes = (p, y, z, dx, r = .13) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const turtle = p => {
    for (const s of [-1, 1]) for (const z of [-.5, .5]) p.ball(s * .62, .25, z, .28, '#8fd45f', { seg: 8 });
    p.ball(0, .55, 0, 1, '#2f9e6b', { seg: 16, sy: .85, sz: 1.1 }); p.cyl(0, .38, 0, 1.06, .2, '#f3d98b', { seg: 18 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .62, .98, sin(i * 1.047) * .68, .26, '#62c98d', { seg: 7, sy: .6 }); p.ball(0, 1.36, 0, .3, '#62c98d', { seg: 7, sy: .4 });
    p.part(0, .75, 1, q => { q.ball(0, 0, 0, .3, '#8fd45f', { seg: 8 }); q.ball(0, .42, .2, .5, '#8fd45f', { seg: 12 }); eyes(q, .52, .62, .22); q.box(0, .24, .68, .28, .06, .06, '#a8434f'); for (const s of [-1, 1]) q.ball(s * .38, .32, .52, .11, '#ff9fb2', { seg: 6, sz: .5 }); q.cyl(0, .8, .15, .38, .1, RED, { seg: 12 }); q.cyl(0, .86, .15, .26, .26, RED, { seg: 12 }); }, (g, t) => { g.rotation.x = sin(t * 1.6) * .08; });
  };
  const frog = c => p => { for (const s of [-1, 1]) { p.ball(s * .42, .2, .05, .28, c, { seg: 8, sy: .75, sz: 1.4 }); p.ball(s * .3, 1.28, .12, .22, c, { seg: 8 }); p.ball(s * .3, 1.32, .26, .17, '#ffffff', { seg: 8 }); p.ball(s * .3, 1.33, .39, .09, INK, { seg: 6 }); p.ball(s * .4, .84, .42, .1, '#ff9fb2', { seg: 5, sz: .5 }); } p.ball(0, .42, 0, .42, c, { seg: 10 }); p.ball(0, .4, .18, .32, '#f4ffd9', { seg: 8 }); p.ball(0, .95, .05, .52, c, { seg: 12, sy: .75 }); p.box(0, .82, .53, .42, .06, .06, '#a8434f'); };
  // hươu: gs.lick = 1 thì cúi cổ thè lưỡi, gs.a là góc cổ
  const giraffe = gs => p => {
    const Y = '#ffc94a', B = '#b9692e'; for (const s of [-1, 1]) for (const z of [-.6, .6]) { p.cyl(s * .36, .2, z, .17, 1.3, Y, { seg: 8 }); p.cyl(s * .36, 0, z, .2, .26, '#6b4a35', { seg: 8 }); }
    p.ball(0, 1.75, 0, .72, Y, { seg: 14, sz: 1.45 }); for (const [x, y, z, r] of [[.6, 1.9, .3, .24], [.62, 1.7, -.4, .27], [-.6, 1.9, .2, .27], [-.62, 1.7, -.5, .24], [0, 2.42, -.45, .27]]) p.ball(x, y, z, r, B, { seg: 7, sx: .5 }); p.cyl(0, 1.2, -1.02, .06, .8, Y, { seg: 5 }); p.ball(0, 1.15, -1.02, .16, B, { seg: 6 });
    let q0; p.part(0, 1.9, .65, q => {
      q0 = q; q.cyl(0, 0, 0, .36, 2.6, Y, { seg: 10, r2: .26 }); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) q.ball(s * .24, .6 + i * .5 + (s > 0 ? .2 : 0), .05, .16, B, { seg: 6 }); for (let i = 0; i < 5; i++) q.ball(0, .4 + i * .5, -.32, .16, B, { seg: 5, sy: 1.6 });
      q.ball(0, 2.85, .1, .5, Y, { seg: 14 }); q.ball(0, 2.68, .55, .38, '#ffe3a6', { seg: 10, sy: .8 }); eyes(q, 3, .5, .27, .13); for (const s of [-1, 1]) { q.cyl(s * .2, 3.2, 0, .06, .4, B, { seg: 6 }); q.ball(s * .2, 3.65, 0, .13, B, { seg: 7 }); q.ball(s * .58, 3.05, -.05, .22, Y, { seg: 7, sy: .5, sz: .6 }); q.ball(s * .14, 2.78, .88, .05, B, { seg: 5 }); }
      q.part(0, 2.55, .8, k => { k.ball(0, 0, .3, .2, '#ff5f8a', { seg: 9, sy: .4, sz: 2.4 }); }, () => {});
    }, (g, t) => { const k = q0.parts[0].g; k.visible = !!gs.lick; k.rotation.x = gs.lick ? sin(t * 11) * .7 : 0; if (gs.hold) { g.rotation.set(.1, 0, .5); return; } g.rotation.x = gs.lick ? .34 + sin(t * 11) * .05 : gs.dance ? .1 : sin(t * 1.5) * .04; g.rotation.z = gs.dance ? sin(t * 7) * .5 : 0; });
  };
  const pad = p => { p.cyl(0, 0, 0, 1.75, .3, INK, { seg: 26 }); p.cyl(0, .28, 0, 1.5, .12, '#ffffff', { seg: 26 }); p.part(0, .4, 0, q => { q.ball(0, 0, 0, 1.25, RED, { seg: 20, sy: .55 }); q.ball(-.4, .5, .35, .2, '#ff9a9a', { seg: 7, sy: .5 }); }, (g, t) => { g.scale.setScalar(1 + sin(t * 6) * .07); }); };
  // mũ của người gác đèn: mũ vàng, trên chóp có hai bóng đèn
  const hat = p => { p.cyl(0, 0, 0, 1, .1, SUN, { seg: 20 }); p.ball(0, .1, 0, .7, SUN, { seg: 14, sy: .8 }); p.cyl(0, .1, 0, .73, .2, BLUE, { seg: 16 }); p.soft(0, .6, .05, .75, 1.35, .45, '#2f3350', { b: .1 }); for (const [y, c] of [[1.55, RED], [.98, GREEN]]) p.cyl(0, y, .26, .26, .1, c, { rx: PI / 2, seg: 14, flat: 1 }); };

  const T = {
    stop: EN('Make the bus stop!'), red: EN('Red! Stop!'), lost: 'Xe dừng rồi! Mà bóng đèn xanh rơi đâu hết rồi?', find: EN('Find the green lights!'), one: EN('A green light!'), green: EN('Green! Go!'),
    ride: 'Con lái xe buýt Cún đi đón các bạn nhé!', turtle: 'Bạn rùa qua đường… chậm… ơi là chậm!', frogs: 'Ộp ộp! Ba chú ếch nhảy tót lên xe!', lick: 'Ơ, hươu tưởng đèn là kẹo, liếm một cái!',
    dance: EN('Purple! Dance!'), press: EN('Press the red button!'), go: EN('Make the bus go!'), redL: EN('A red light.'),
  };

  C.mission({ id: 'bxebuyt', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Người gác đèn', icon: '🚦', giver: 'ngarage', levels: 1, total: 3,
    story: h => [`${h} ơi, xe buýt Cún chạy hoài không chịu dừng!`, 'Con làm người gác đèn giúp Thỏ nhé?'], end: 'Tặng con mũ người gác đèn. Cám ơn con nhiều lắm!',
    steps: async m => {
      const P = C.player, W = C.W, A = C.blocks.garage, ga = (x, z) => ({ x: A.x + x, z: A.z + z }), RZ = C.road(4), bot = C.auto && C.auto !== 'walk';
      const put = async a => { if (bot) C.tp(a.x, a.z); else await m.walk(a.x, a.z); P.yaw = 0; }, pal = a => { C.pal.spot = a; }, cam = (x, z, y, dist, pitch, yaw = 0) => m.shot({ x, z, y, yaw, dist, pitch });
      const cut = (...a) => { cam(...a); Object.assign(C.view, C.view.shot); }, chase = () => { m.shot({ yaw: 0, y: 2.6, dist: 24, pitch: 1.2 }); Object.assign(C.view, { x: P.x, z: P.z, y: 2.6, yaw: 0, dist: 24, pitch: 1.2 }); };      // cắt cảnh thẳng, máy quay khỏi bay xuyên nhà
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, also = async (say, ...jobs) => { await Promise.all([m.say(say), ...jobs]); };
      m.unride(); tail.fast = 0; m.clean(() => { pal(null); tail.fast = 0; });
      // xe của bé đang đậu ở gara thì cất tạm, khỏi lên nhầm
      const mine = (W.garage || []).filter(c => c.mine || c.home).map(c => ({ c, x: c.x })); mine.forEach(a => { a.c.x = 9999; a.c.g.visible = false; }); m.clean(() => mine.forEach(a => { a.c.x = a.x; a.c.g.visible = true; }));
      (W.locks || []).forEach(l => { l.hide = true; }); m.clean(() => (W.locks || []).forEach(l => { l.hide = false; }));      // nhãn xe chưa mở che mất cột đèn
      const wreck = c => { W.garage = W.garage.filter(x => x !== c); C.scene.remove(c.g); C.unshadow(c.g); };

      // ---- ba cột đèn đứng sau sân
      const S = [-5.6, 0, 5.6].map((x, i) => { const st = { on: null, hole: true }, a = ga(x, -3); return { st, r: m.prop(signal(st), a.x, 0, a.z, { ry: -x * .02, sr: 1.3 }), i }; }), all = v => S.forEach(s => { s.st.on = v; });

      // ---- xe chạy vòng vòng đuổi theo cái đuôi
      const O = ga(0, 1.6), run = { a: -PI / 2, w: 2.3, on: true }; let car = C.spawnCar('bxebuyt_cun', O.x, O.z - 2.2, 0); m.clean(() => wreck(car));
      const at = a => { car.x = O.x + 4.6 * cos(a); car.z = O.z + 2.1 * sin(a); car.yaw = Math.atan2(-4.6 * sin(a), 2.1 * cos(a)); car.g.position.set(car.x, .14 + Math.abs(sin(a * 5)) * .16, car.z); car.g.rotation.y = car.yaw; };
      // xe chạy ngoài phố thì đứng đợi khi mình diễn ở ngã tư
      let hold = null, drive = false, boogie = null; const friends = [];
      const tick = (t, dt) => {
        if (run.on) { run.a += run.w * dt; at(run.a); car.roll(run.w * 4 * dt); }
        if (drive) for (const c of W.traffic) if (Math.abs(c.x - A.x) < 36 && Math.abs(c.z - RZ) < 14) c.g.visible = false;      // bé lái giữa đường: xe khác tạm khuất, khỏi đâm vào nhau
        if (hold) for (const c of W.traffic) { const d = Math.hypot(c.x - hold.x, c.z - hold.z); if (d < 26) c.v = 0; if (d < 13) c.g.visible = false; }
        if (boogie) { const u = t - boogie.t0; car.g.position.y = .14 + Math.abs(sin(u * 7)) * .55; car.g.rotation.z = sin(u * 7) * .13; friends.forEach((f, i) => { f.g.position.y = f.y + Math.abs(sin(u * 8 + i)) * (f.k === 'turtle' ? .5 : 1.1); f.g.rotation.y = f.k === 'turtle' ? u * 7 : sin(u * 6 + i) * .8; }); }
      };
      W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); tail.fast = 1; woof();

      // 1. đèn đỏ: xe dừng
      const N = ga(0, 9.5), shot = { x: A.x, z: A.z + 4.4, y: 2.9, dist: 25, pitch: .5 };
      const pick2 = (key, label, ok, ask, wrong, after) => m.choose({ key, label, at: N, gap: 9, shot, options: [{ ok: ok === 'red', k: 'red', color: '#ffffff', y: 3, build: button(RED, false) }, { ok: ok === 'green', k: 'green', color: '#ffffff', y: 3, build: button(GREEN, true) }], ask, explain: wrong, after });
      cut(shot.x, shot.z, shot.y, shot.dist, shot.pitch);      // thấy đủ hai nút ngay từ đầu câu hỏi
      await pick2('red-stop', 'Red means stop', 'red', T.stop, async () => { all('green'); run.w = 5.5; woof(); await m.say(T.green); await m.nap(700); run.w = 2.3; all(null); }, async () => {
        all('red'); screech(); run.on = false; const a0 = run.a % (2 * PI), end = PI / 2 + Math.ceil((a0 + .5 - PI / 2) / (2 * PI)) * 2 * PI; await also(T.red, (async () => { await m.tween(900, u => at(a0 + (end - a0) * u)); await m.tween(260, u => { car.g.rotation.x = sin(u * PI) * .12; }); car.g.rotation.x = 0; car.g.position.y = .14; tail.fast = 0; const y0 = car.yaw; await m.tween(300, u => { car.yaw = y0 + .6 * u; car.g.rotation.y = car.yaw; }); })());
      });

      // 2. nhặt bóng đèn xanh lắp vào cột
      lock(); await m.say(T.lost); let got = 0;
      await m.collect({ key: 'green-lights', label: 'Find the green lights', items: [0, 1, 2].map(() => ({ ok: true, build: lamp(GREEN, true) })).concat({ ok: false, build: lamp(RED, false) }), spots: G.shuffle([[-8.6, 5.4], [-4.4, 8.4], [4.4, 8.4], [8.6, 5.4]]).map(a => ga(...a)), ask: T.find, explain: T.redL, shot: { x: A.x, z: A.z + 7.4, y: 2.8, yaw: 0, dist: 24, pitch: .6 },
        found: async () => { const s = S[got++], f = m.prop(p => lampFace(p, 0, 0, 1.05, GREEN, true), P.x, 2.6, P.z, { shadow: false }); await also(T.one, (async () => { await f.move(s.r.x, 3.1, s.r.z + .9, 850, 2.4); f.remove(); s.st.hole = false; s.st.on = 'green'; G.sfx('correct'); })()); } });
      // hai cột đèn nhún nhảy ra đứng ngoài ngã tư
      lock(); cam(A.x, A.z + 3, 2.4, 22, .46); tail.fast = 1; woof(); const Q = [{ x: -12.9, z: 64.9 }, { x: 12.9, z: 64.9 }];
      await also(T.green, ...[S[0], S[2]].map(async (s, i) => { for (const [x, z] of [[(i ? 1 : -1) * 9.4, 53], [Q[i].x, Q[i].z]]) { await s.r.move(x, 0, z, 560, 2.2); boing(); } s.st.on = 'red'; }));

      // 3. lái xe đi đón bạn: gặp đèn đỏ thì dừng, đèn xanh thì đi
      const mk = (k, build, x, z, ry, s) => { const r = m.prop(build, x, 0, z, { ry, s, sr: .9 }); m.clean(() => r.g.removeFromParent()); return Object.assign(r, { k }); };
      const seatXZ = (lx, lz) => ({ x: car.x + sin(car.yaw) * lz + cos(car.yaw) * lx, z: car.z + cos(car.yaw) * lz - sin(car.yaw) * lx });
      const board = async (f, lx, lz) => { const q = seatXZ(lx, lz); f.g.rotation.y = car.yaw; await f.move(q.x, 2.16, q.z, 620, 2.6); boing(); C.scene.remove(f.g); C.unshadow(f.g); car.g.add(f.g); f.g.position.set(lx, 2.24, lz); f.g.rotation.y = 0; f.y = 2.24; friends.push(f); await m.tween(180, u => { car.g.scale.y = 1 - sin(u * PI) * .14; }); };
      const turt = mk('turtle', turtle, -16.4, 65.4, 0, .95), frogs = ['#6fd04f', '#ffb52e', '#59c7f0'].map((c, i) => mk('frog', frog(c), 15 + i * 1.5, 65 + (i % 2) * .6, 0, .85));
      const old = car, yaw0 = old.yaw; m.shot(null); free(); drive = true; const rd = m.ride('bxebuyt_cun', { at: { x: old.x, z: old.z }, say: T.ride }); car = W.garage[W.garage.length - 1]; car.yaw = yaw0; car.g.rotation.y = yaw0; wreck(old); await rd; woof(); chase();
      const stopAt = async (x, z, yaw) => { lock(); screech(); const x0 = P.x, z0 = P.z, dy = Math.atan2(sin(yaw - P.yaw), cos(yaw - P.yaw)), y0 = P.yaw; await m.tween(800, u => { P.v = 0; P.x = x0 + (x - x0) * u; P.z = z0 + (z - z0) * u; P.yaw = y0 + dy * u; }); };
      const light = async (i, sd, job) => {                                // sd: -1 ngã tư bên trái, 1 bên phải
        const s = S[i], c = { x: sd * 11, z: RZ }; await m.go(c, { icon: '🚦', r: 6 }); hold = { x: sd * 14, z: RZ }; cut(sd * 13.4, RZ - .8, 2.9, 17, .38, sd * .7); await stopAt(c.x, c.z, sd * PI / 2); await m.say(T.red); await job(); s.st.on = 'green'; G.sfx('correct'); woof(); await m.say(T.green); hold = null; chase(); free();
      };
      await light(0, -1, async () => { await also(T.turtle, turt.move(-16.4, 0, RZ, 3000)); await board(turt, 0, -.35); });
      await light(2, 1, async () => { await also(T.frogs, ...frogs.map(async (f, i) => { await m.nap(i * 420); await board(f, (i - 1) * .74, -1.55); })); });

      // 4. về gara: hươu liếm đèn, đèn hoá tím, cả xe nhảy múa
      const gs = {}, gq = ga(3.5, -1.5), gir = mk('giraffe', giraffe(gs), gq.x, gq.z, -PI / 2 - .25, 1.12), sg = S[1]; sg.st.on = 'red';
      await m.go('garage', { icon: '🦒' }); lock(); const bs = ga(-2.2, 1.2); cut(A.x, A.z + 1.4, 3.2, 20, .36); await stopAt(bs.x, bs.z, PI / 2 - .5); drive = false; m.unride(); car.x = bs.x; car.z = bs.z; car.yaw = PI / 2 - .5; car.g.position.set(bs.x, .14, bs.z); car.g.rotation.y = car.yaw; pal(ga(-6.4, 8)); await put(ga(-3.4, 7.6));
      gs.lick = 1; cut(A.x + .6, A.z - 1.4, 4, 13.5, .2); await m.say(T.lick); gs.lick = 0; sg.st.on = 'purple'; G.sfx('star');
      const rab = C.who('ngarage'); boogie = { t0: C.now }; gs.dance = 1; tail.fast = 1; P.anim = C.pal.anim = 'cheer'; if (rab) rab.anim = 'cheer'; jig(); cam(A.x - .5, A.z + 3.4, 2.6, 22, .46);
      const confetti = m.prop(p => { for (let i = 0; i < 46; i++) p.ball(((i * 37) % 23) - 11, ((i * 17) % 13) * .8, ((i * 29) % 11) - 5, .17, [PURPLE, SUN, '#ff7aa2', '#59c7f0', GREEN][i % 5], { seg: 5, sz: .5, flat: 1 }); }, A.x, 9, A.z, { shadow: false }); confetti.move(A.x, -10, A.z, 5200).catch(() => {});
      await m.say(T.dance); await m.nap(1500); P.anim = 'idle'; C.pal.anim = 'cheer';
      const bt = ga(3.4, 8.2), big = m.prop(pad, bt.x, 7, bt.z, { sr: 1.8 }); await big.move(bt.x, 0, bt.z, 500); boing(); free(); await m.go(bt, { say: T.press, r: 1.9, icon: '👇' });
      // đỏ: đứng im như tượng, ếch lơ lửng, hươu nghiêng cổ
      lock(); big.g.scale.y = .6; G.sfx('correct'); screech(); boogie = null; gs.hold = 1; tail.fast = 0; C.pal.anim = null; if (rab) rab.anim = 'idle'; sg.st.on = 'red'; car.g.rotation.z = .16; car.g.position.y = .3; friends.forEach((f, i) => { f.g.position.y = f.y + (f.k === 'turtle' ? .35 : .3 + i * .45); f.g.rotation.y = i * .8; }); confetti.remove(); await m.say(T.red); big.remove(); pal(null);

      // 5. đèn xanh: xe đi
      await pick2('green-go', 'Green means go', 'green', T.go, T.red, async () => {
        sg.st.on = 'green'; gs.hold = gs.dance = 0; tail.fast = 1; car.g.rotation.z = 0; car.g.position.y = .14; friends.forEach(f => { f.g.position.y = f.y; f.g.rotation.y = 0; }); woof(); boing(); P.anim = 'cheer';
        gs.dance = 1; const x0 = car.x, z0 = car.z, e = ga(-1.2, 2.2);      // xe chạy tới, hươu nhảy cẫng bên cạnh (không lên xe, khỏi đè lên rùa và che đèn)
        await also(T.green, m.tween(900, u => { car.g.position.x = x0 + (e.x - x0) * u; car.g.position.z = z0 + (e.z - z0) * u; car.g.position.y = .14 + Math.abs(sin(u * 9)) * .3; }), gir.move(gq.x, 0, gq.z, 700, 1.5)); car.g.position.y = .14;
      });
      // kết: xe Cún mừng rỡ xoay vòng, bé đội mũ người gác đèn
      lock(); pal(ga(3, 9)); await put(ga(0, 8.6)); cam(A.x, A.z + 3.4, 3.2, 21, .36); m.carry({ build: hat }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); jig();
      m.tween(2600, u => { car.g.rotation.y = PI / 2 - .5 + u * 4 * PI; car.g.position.y = .14 + Math.abs(sin(u * 22)) * .4; }).catch(() => {}); await m.nap(900); P.anim = 'idle';
    },
    lines: () => Object.values(T) });
})();

