// Nhiệm vụ "Đoàn diễu hành của Quái Con" (thay bài Quái Tập Thể Dục): nghe lệnh tiếng Anh rồi cho Quái Con LÀM động tác thật.
// Quái Con ôm cái trống của anh Bờm Xù, tập xong mới trả. Bé là huấn luyện viên: kéo tay Quái Con tới đúng chỗ trên người, bước lên trống để cả hai cùng làm,
// tìm bạn quái làm đúng, xếp chuỗi First, Next, Last, dẫn đoàn diễu hành qua phố tới Tiệm Kem. Trong trống hoá ra có em bé quái đang ngủ!
(function () {
  const C = G.CITY, W = C.W, P = C.player, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', QUAI = 'quai';
  if (!G.learn.SKILLS['en.lenh']) Object.assign(G.learn.SKILLS, { 'en.lenh': 'Làm theo câu tiếng Anh' });
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], low = s => s[0].toLowerCase() + s.slice(1), FNL = ['First', 'Next', 'Last'];

  // ---------- kiến thức và lời của trò cũ, giữ nguyên văn: [câu lệnh, từ cần nghe, nghĩa, câu tả]
  const M = {
    head: ['Touch your head.', 'head', 'Nghĩa là đầu.', 'Quái đang chạm vào đầu.'], nose: ['Touch your nose.', 'nose', 'Nghĩa là mũi.', 'Quái đang chạm vào mũi.'],
    ears: ['Touch your ears.', 'ears', 'Nghĩa là tai.', 'Quái đang chạm vào tai.'], knees: ['Touch your knees.', 'knees', 'Nghĩa là đầu gối.', 'Quái đang chạm vào đầu gối.'],
    clap: ['Clap your hands.', 'clap', 'Nghĩa là vỗ tay.', 'Quái đang vỗ tay.'], stomp: ['Stomp your feet.', 'stomp', 'Nghĩa là giậm chân.', 'Quái đang giậm chân.'],
    jump: ['Jump up high.', 'jump', 'Nghĩa là nhảy lên.', 'Quái đang nhảy lên cao.'], sit: ['Sit down.', 'sit', 'Nghĩa là ngồi.', 'Quái đang ngồi xuống.'],
    wave: ['Wave your hand.', 'wave', 'Nghĩa là vẫy tay.', 'Quái đang vẫy tay.'], turn: ['Turn around.', 'turn around', 'Nghĩa là quay một vòng.', 'Quái đang quay một vòng.'],
  };
  const BODY = ['knees', 'nose', 'ears', 'head'], ACT = ['clap', 'stomp', 'jump', 'sit', 'wave', 'turn'], ALL = [...BODY, ...ACT];
  const cmd = k => EN(M[k][0]), word = k => [EN(M[k][1]), M[k][2]], see = k => M[k][3], step = (i, k) => EN(`${FNL[i]}, ${low(M[k][0])}`);
  // động tác nào được đứng ở First, Next, Last (đúng các câu trò cũ đã thu giọng)
  const SLOT = [['head', 'nose', 'wave', 'stomp'], ['clap', 'jump', 'turn', 'ears'], ['stomp', 'sit', 'knees', 'clap']];
  const chain = is => { for (;;) { const c = is.map(i => pick(SLOT[i])); if (new Set(c).size === c.length) return c; } };
  const O = {                                                                 // câu trò cũ
    lead: 'Quái phải làm động tác nào? Con nghe rồi chọn nhé.', again: 'Mình nghe lại từ này nhé.', need: 'Bây giờ mình cần', done: 'Đúng thứ tự rồi.', ord: 'Con nghe ba động tác, rồi xếp đúng thứ tự nhé.',
    bad0: 'Động tác này không phải động tác đầu tiên.', end: 'Quái Con tập giỏi quá, nhờ con nghe tiếng Anh giỏi đó!',
    hush: 'Suỵt! Có tiếng gì kìa. Con lắng nghe nhé.', party: 'Hay quá, cả nhà cùng nhảy nào!',
  };
  const T = {                                                                 // câu mới
    trong: 'Quái Con ôm cái trống của anh, tập xong mới chịu trả.', vai: 'Con làm huấn luyện viên cho Quái Con nhé!',
    tay: 'Con nghe, rồi đưa tay Quái Con tới đúng chỗ nhé.', tay2: 'Con bước lên mũi tên để đưa tay lên hay xuống.', tim: 'Bạn tím làm câu này.', vang: 'Bạn vàng làm câu này.', nghi: 'Quái chưa chạm vào đâu cả.',
    trong1: 'Mỗi cái trống là một động tác. Con bước lên thử nhé.', trong2: 'Con tìm cái trống có động tác này nhé.', chua: 'Con chưa bước lên cái trống nào.',
    day: 'Bước lên một cái trống là dạy được một bạn.', hai: 'Con nghe hai động tác, rồi dạy từng bạn nhé.', haiDi: 'Con nghe hai động tác, rồi đi theo thứ tự nhé.', thieu: 'Vẫn còn bạn chưa học động tác nào.',
    nhat: 'Con tìm hết các bạn đang làm động tác này nhé.', nhat2: 'Lần này có hai động tác. Con tìm hết nhé.',
    quen: 'Bạn ở giữa quên mất động tác của mình rồi.', quen2: 'Con chọn động tác cho bạn ở giữa nhé.',
    nham: 'Ba bạn cùng tập, mà có một bạn làm nhầm.', nham2: 'Con tìm bạn làm nhầm nhé.', dung: 'Bạn này làm đúng rồi con.',
    diu: 'Con dẫn đoàn diễu hành tới Tiệm Kem nhé!', bimat: 'Tới Tiệm Kem tớ mới nói cho cậu biết!', kem: 'Tới nơi rồi! Mình tập tiếp cho khách xem nhé.',
    tra: 'Tớ trả trống nè. Tại em tớ ngủ trong đó!', be: 'Em bé dậy rồi, còn vẫy tay với con kìa!', moi: 'Chú mời cả đoàn ăn kem!',
  };
  const story = h => [`Chào ${h}! Quái Con muốn tập thể dục bằng tiếng Anh.`, T.trong, T.vai];

  // ---------- Quái: thân, hai chân, và MỘT tấm lưới tay dẻo tự uốn từ vai tới bàn tay nên chạm đúng đầu, mũi, tai, đầu gối
  const LOOK = { quai: ['#a97bff', '#dcc6ff', '#ffd23f'], vang: ['#ffc93c', '#fff0b8', '#ff7f8f'], la: ['#6fd36a', '#d8f7c8', '#ff9f43'], bien: ['#58b8f5', '#d3efff', '#ffd23f'], cam: ['#ff9a4d', '#ffe0c2', '#7fe0d0'], hong: ['#ff8fc0', '#ffdcea', '#8f7bff'] }, FRIENDS = ['vang', 'la', 'bien', 'cam', 'hong'];
  const SH = [.6, 1.42, .1], HIP = .66;
  // bàn tay phải của từng dáng (tay kia đối xứng, trừ dáng chỉ dùng một tay): [bàn tay, khuỷu]
  const REST = [[.95, .82, .2], [.98, 1.15, .1]], ONE = { nose: 1, wave: 1 };
  const HAND = { stand: REST, head: [[.24, 2.5, .22], [1.45, 2.3, .1]], nose: [[.06, 1.88, 1], [1.25, 1.35, .9]], ears: [[.95, 2.2, .22], [1.5, 1.6, .2]], knees: [[.36, .5, .66], [1.15, .85, .6]], clap: [[.1, 1.25, 1.05], [1.15, 1.15, .7]], stomp: [[1.08, 1.05, .3], [1, 1.25, .3]], jump: [[1.15, 2.3, .15], [1.05, 1.75, .1]], sit: [[.75, .72, .55], [1, 1.05, .35]], wave: [[1.2, 2.35, .25], [1.2, 1.6, .2]], turn: [[1.4, 1.5, .1], [1, 1.45, .1]] };
  const RING = 7, SIDE = 5;
  function monster(look, s = 1, baby = false) {
    const X = window.THREE, [c, belly, horn] = LOOK[look], g = new X.Group(), J = {}, part = (n, x, y, z, f) => { const p = new C.Paint(); f(p); const k = p.mesh(); k.position.set(x, y, z); g.add(k); J[n] = k; };
    const min = n => (s >= 1.6 ? n : n - (n > 8 ? 2 : 1));                      // con đứng xa, con nhỏ thì ít cạnh hơn cho máy bảng đỡ nặng
    part('body', 0, .55, 0, p => {
      p.ball(0, .95, 0, .72, c, { seg: min(13), sy: 1.32, sz: .92 }); p.ball(0, .55, .22, .5, belly, { seg: min(9), sy: 1.02, sz: .98 });
      p.cone(0, 1.82, 0, .2, .5, horn, { seg: 7 });
      for (const e of [-1, 1]) {
        p.ball(e * .72, 1.52, 0, .3, c, { seg: min(7), sz: .55 }); p.ball(e * .73, 1.52, .1, .19, '#ff9fc0', { seg: min(6), sz: .5 });
        p.ball(e * .27, 1.42, .55, .2, '#ffffff', { seg: min(8), sz: .6 }); p.ball(e * .25, 1.42, .67, .1, INK, { seg: min(6), sz: .6 }); p.ball(e * .25 + .04, 1.47, .73, .035, '#ffffff', { seg: 3 }); p.ball(e * .48, 1.12, .5, .1, '#ff9fb2', { seg: min(5), sz: .5 });
      }
      p.ball(0, 1.17, .72, .13, '#ff4d5e', { seg: min(7) }); p.raw(new X.TorusGeometry(.2, .035, 3, 7, PI), 0, 1.02, .66, 1, 1, 1, INK, { rz: PI, flat: 1 }); p.box(.07, .82, .7, .1, .1, .04, '#ffffff', { flat: 1 });
      if (baby) p.ball(0, .92, .74, .13, '#7fe0d0', { seg: 7, sz: .5 });
    });
    for (const e of [-1, 1]) part(e < 0 ? 'legR' : 'legL', e * .32, HIP, 0, p => { p.cyl(0, -.55, 0, .17, .55, c, { seg: 6, open: 1 }); p.ball(0, -.26, .1, .17, horn, { seg: min(6), sz: .8 }); p.ball(0, -.53, .1, .24, '#ff7f8f', { seg: min(7), sy: .55, sz: 1.35 }); });
    // tay: mỗi bên một ống 7 vòng và một bàn tay tròn, tính lại vị trí từng đỉnh mỗi hình
    const ball = new X.SphereGeometry(.17, 6, 4), nb = ball.attributes.position.count, one = RING * SIDE + nb, pos = new Float32Array(one * 6), nor = new Float32Array(one * 6), col = new Float32Array(one * 6), idx = [], cc = new X.Color(c), hc = new X.Color('#ffd23f');
    for (const h of [0, 1]) { const b = h * one; for (let i = 0; i < one; i++) { const q = i < RING * SIDE ? cc : hc; col.set([q.r, q.g, q.b], (b + i) * 3); } for (let r = 0; r < RING - 1; r++) for (let k = 0; k < SIDE; k++) { const a = b + r * SIDE + k, d = b + r * SIDE + (k + 1) % SIDE; idx.push(a, d, a + SIDE, d, d + SIDE, a + SIDE); } for (let i = 0; i < ball.index.count; i++) idx.push(b + RING * SIDE + ball.index.getX(i)); }
    const ag = new X.BufferGeometry(); ag.setAttribute('position', new X.BufferAttribute(pos, 3)); ag.setAttribute('normal', new X.BufferAttribute(nor, 3)); ag.setAttribute('color', new X.BufferAttribute(col, 3)); ag.setIndex(idx); const arm = new X.Mesh(ag, C.mat()); arm.frustumCulled = false; g.add(arm);
    const a = new X.Vector3(), e = new X.Vector3(), z = new X.Vector3(), t = new X.Vector3(), u = new X.Vector3(), v = new X.Vector3(), up = new X.Vector3(0, .3, 1).normalize(), o = new X.Vector3(), n = new X.Vector3();
    const now = [0, 1].map(() => REST.map(q => q.slice())), want = [[0, 0, 0], [0, 0, 0]];
    const bend = h => {
      const sg = h ? 1 : -1, b = h * one; a.set(SH[0] * sg, SH[1], SH[2]); z.set(now[h][0][0] * sg, now[h][0][1], now[h][0][2]); e.set(now[h][1][0] * sg, now[h][1][1], now[h][1][2]);
      for (let r = 0; r < RING; r++) { const w = r / (RING - 1), i1 = 1 - w; o.set(0, 0, 0).addScaledVector(a, i1 * i1).addScaledVector(e, 2 * w * i1).addScaledVector(z, w * w); t.set(0, 0, 0).addScaledVector(a, -i1).addScaledVector(e, i1 - w).addScaledVector(z, w).normalize(); u.crossVectors(t, up).normalize(); v.crossVectors(t, u); for (let k = 0; k < SIDE; k++) { const an = -k / SIDE * 2 * PI, i = (b + r * SIDE + k) * 3; n.set(0, 0, 0).addScaledVector(u, cos(an)).addScaledVector(v, sin(an)); nor[i] = n.x; nor[i + 1] = n.y; nor[i + 2] = n.z; pos[i] = o.x + n.x * .11; pos[i + 1] = o.y + n.y * .11; pos[i + 2] = o.z + n.z * .11; } }
      for (let j = 0; j < nb; j++) { const i = (b + RING * SIDE + j) * 3; pos[i] = z.x + ball.attributes.position.getX(j); pos[i + 1] = z.y + ball.attributes.position.getY(j); pos[i + 2] = z.z + ball.attributes.position.getZ(j); nor[i] = ball.attributes.normal.getX(j); nor[i + 1] = ball.attributes.normal.getY(j); nor[i + 2] = ball.attributes.normal.getZ(j); }
    };
    const my = { g, look, s, k: 'stand', x: 0, y: 0, z: 0, yaw: 0, walk: 0, seed: Math.random() * 6, on: true,
      set(k) { if (k !== my.k) { my.k = k; my.t0 = C.now; } return my; },
      put(x, zz, y = 0) { my.x = x; my.z = zz; my.y = y; return my; },
      tick(ts, dt) {
        g.visible = my.on; if (!my.on) return; const k = my.walk ? 'walk' : my.k, th = ts * 1 + my.seed, f = 1 - Math.exp(-dt * 12), H = HAND[k] || REST; let y = 0, yaw = 0, lean = 0, tilt = sin(th * 1.6) * .04, L = 0, R = 0, sq = 1;
        for (const h of [0, 1]) { const q = ONE[k] && h === 0 ? REST : H; for (const i of [0, 1]) { const w = want[i]; w[0] = q[i][0]; w[1] = q[i][1]; w[2] = q[i][2]; }
          if (k === 'clap') want[0][0] = .1 + .5 * abs(sin(th * 6)); if (k === 'wave' && h) want[0][0] += sin(th * 9) * .42; if (k === 'jump') want[0][1] += sin(th * 5.4) * .1; if (k === 'walk') want[0][2] += sin(th * 11) * (h ? .5 : -.5);
          if (BODY.includes(k) && !(ONE[k] && !h)) { const tap = abs(sin(th * 3)) * .09; if (k === 'ears') want[0][0] += tap; else if (k === 'head') want[0][1] += tap; else want[0][2] += tap; }
          for (const i of [0, 1]) for (let j = 0; j < 3; j++) now[h][i][j] += (want[i][j] - now[h][i][j]) * (k === 'clap' ? 1 - Math.exp(-dt * 30) : f); bend(h); }
        if (k === 'jump') { const j = abs(sin(th * 3.4)); y = j * .95; sq = j < .2 ? .88 : 1.04; L = R = j > .2 ? .5 : 0; }
        if (k === 'stomp') { const w = sin(th * 6); L = w > 0 ? -1.25 * w : 0; R = w < 0 ? 1.25 * w : 0; tilt = w * .16; y = .04; }
        if (k === 'sit') { y = -.5; L = R = -1.5; }
        if (k === 'turn') yaw = th * 4.2; if (k === 'knees') { lean = .3; } if (k === 'walk') { L = sin(th * 11) * .7; R = -L; y = abs(cos(th * 11)) * .1; }
        if (k === 'clap' || k === 'wave') y = abs(sin(th * 6)) * .06;
        J.body.rotation.set(lean, 0, tilt); J.legL.rotation.x += (L - J.legL.rotation.x) * f; J.legR.rotation.x += (R - J.legR.rotation.x) * f; my.dy = (my.dy || 0) + (y - (my.dy || 0)) * (k === 'jump' ? 1 : f);
        g.position.set(my.x, .14 + my.y + my.dy * s, my.z); g.rotation.y = my.yaw + yaw; g.scale.set(s, s * sq, s); ag.attributes.position.needsUpdate = ag.attributes.normal.needsUpdate = true;
      },
      free() { C.scene.remove(g); C.unshadow(g); g.traverse(q => q.geometry && q.geometry.dispose()); },
    };
    C.scene.add(g); C.shadow(g, .9 * s); return my;
  }

  // ---------- đồ vật
  const drum = p => { p.cyl(0, .12, 0, 1, 1.3, '#ff5d6e', { seg: 18 }); for (const y of [.1, 1.32]) p.cyl(0, y, 0, 1.08, .16, '#ffd23f', { seg: 18 }); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.box(cos(a) * 1.01, .24, sin(a) * 1.01, .07, 1.1, .07, '#ffffff', { ry: -a, rz: i % 2 ? .3 : -.3 }); } };
  const lid = p => { p.cyl(0, 0, 0, 1, .1, '#fffaf0', { seg: 18, flat: 1 }); p.cyl(0, .1, 0, .3, .02, '#ffe2b0', { seg: 10, flat: 1 }); };
  const cart = p => { p.box(0, .55, 0, 2.8, .22, 2.5, '#4fc9ab'); p.box(0, .7, 1.22, 2.8, .35, .1, '#ffd23f'); p.box(0, .7, -1.22, 2.8, .35, .1, '#ffd23f'); for (const x of [-1.42, 1.42]) for (const z of [-.8, .8]) { p.cyl(x, .45, z, .45, .16, '#7a4a2b', { seg: 12, rz: PI / 2 }); p.cyl(x + (x < 0 ? -.08 : .08), .45, z, .16, .18, '#ffd23f', { seg: 7, rz: PI / 2 }); } p.box(0, .5, 1.9, .14, .12, 1.4, '#7a4a2b'); };
  const BC = ['#ff7aa2', '#ffd23f', '#6cc4f5', '#7ed957', '#b48cff', '#ff9f43'], balloon = c => p => { p.ball(0, 0, 0, .52, c, { seg: 8, sy: 1.18 }); p.cone(0, -.72, 0, .12, .16, c, { seg: 5 }); p.cyl(0, -2.3, 0, .025, 1.7, '#ffffff', { seg: 3 }); };
  const ring = c => p => { p.disc(0, 0, 1.15, INK, .06, { seg: 18 }); p.disc(0, 0, 1.03, c, .08, { seg: 18 }); };
  const cream = c => p => { p.cone(0, .75, 0, .26, .75, '#e8ae5f', { seg: 8, rx: PI }); p.ball(0, .95, 0, .34, c, { seg: 8 }); p.ball(0, 1.28, 0, .1, '#f2384f', { seg: 5 }); };
  // mũi tên dựng đứng sau ô, và mặt trống có hai dùi: không treo nhãn để thấy rõ bé đang làm động tác
  const arrow = (d, c) => p => { const z = -1.75; for (const [k, q, dz] of [[1, '#ffffff', -.06], [.8, c, .04]]) { p.box(0, 1.15 - d * .38 - .5 * k, z + dz, .62 * k, 1 * k, .2, q, { flat: 1 }); p.roof(0, 1.15 + d * .02 - d * .06 * (1 - k), z + dz, 1.7 * k, .95 * k, .2, q, { flat: 1, rz: d > 0 ? 0 : PI }); } };
  const skin = c => p => { p.cyl(0, .02, 0, 1.68, .17, '#ffd23f', { seg: 22 }); p.cyl(0, .16, 0, 1.45, .05, '#fffaf0', { seg: 22, flat: 1 }); p.cyl(0, .19, 0, .62, .035, c, { seg: 16, flat: 1 }); for (const e of [-1, 1]) { p.cyl(-e * .75, .1, -1.75, .09, 1.9, '#d79a58', { seg: 6, rz: -e * .75 }); p.ball(e * .6, 1.55, -1.75, .22, c, { seg: 8 }); } };
  const stage3 = p => { p.box(0, 0, 0, 11, 1.9, 2.6, '#b58cff'); p.box(0, 1.9, 0, 11.3, .16, 2.9, '#ffd23f'); for (let i = 0; i < 10; i++) p.ball(-4.95 + i * 1.1, 1.4, 1.32, .18, i % 2 ? '#fff3a8' : '#ff8fc0', { seg: 5 }); };

  async function steps(m, lv) {
    const L1 = lv === 1, L3 = lv === 3, all = new Set(), bg = p => { p.catch(() => {}); return p; }, X = window.THREE;
    let at = C.place('zoo'); const make = (look, s, baby) => { const q = monster(look, s, baby); all.add(q); return q; }, drop = q => { if (all.delete(q)) q.free(); };
    const quai = make('quai', 1), hero = { k: null }, line = [], trail = []; let marching = false, party = 0, ride = true;
    // xe trống và chùm bóng: mỗi câu xong thêm một quả bóng
    const K = { x: 0, z: 0, yaw: 0 }, wagon = m.prop(cart, 0, 0, 0), dr = m.prop(drum, 0, 0, 0, { shadow: false }), top = m.prop(lid, 0, 0, 0, { shadow: false }), bals = []; let knock = 0, lidUp = 0;
    const kids = [C.hero.a, C.pal.a];
    const kidPose = (a, k, t) => {                                             // bé làm động tác bằng chính tay chân của mình
      const r = a && a.rig; if (!r || !r.armL) return; let L = .2, R = .2, Lx = 0, Rx = 0, l = 0, q = 0, y = 0;
      if (k === 'clap') { const c = abs(sin(t * 6)) * .5; Lx = Rx = -1.5; L = R = -.45 + c; } if (k === 'stomp') { const w = sin(t * 6); l = w > 0 ? -1.2 * w : 0; q = w < 0 ? 1.2 * w : 0; L = R = .9; }
      if (k === 'jump') { y = abs(sin(t * 3.4)) * 1.1; L = R = 2.5; } if (k === 'sit') { y = -.2; l = q = -1.45; Lx = Rx = -.7; } if (k === 'head') L = R = 2.85 + sin(t * 6) * .08; if (k === 'ears') L = R = 2.3 + sin(t * 6) * .08; if (k === 'nose') { Rx = -2.15 + sin(t * 6) * .08; R = -.4; } if (k === 'knees') { Lx = Rx = -.75; L = R = -.05; l = q = -.35; y = -.05; } if (k === 'wave') L = 2.5 + sin(t * 9) * .4; if (k === 'turn') { L = R = 1.4; a.root.rotation.y += t * 4.2; }
      r.root.position.y = y; r.armL.rotation.set(Lx, r.armL.rotation.y, L); r.armR.rotation.set(Rx, r.armR.rotation.y, -R); r.legL.rotation.x = l; r.legR.rotation.x = q;
    };
    const tick = (t, dt) => {
      if (marching) { C.shot({ x: P.x - 1.5, z: P.z, y: 1.8, yaw: 0, dist: 19, pitch: .52 }); const e = trail[0];   // nhìn ngang đoàn diễu hành, xe trống không che bé
 if (!e || Math.hypot(P.x - e.x, P.z - e.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 90) trail.pop(); }
        const back = (d, o) => { let s = 0; for (let i = 1; i < trail.length; i++) { const a = trail[i - 1], b = trail[i], q = Math.hypot(a.x - b.x, a.z - b.z); if (s + q >= d) { const vx = b.x - o.x, vz = b.z - o.z, far = Math.hypot(vx, vz); if (far > .04) o.yaw = Math.atan2(vx, vz); o.x += vx * Math.min(1, dt * 9); o.z += vz * Math.min(1, dt * 9); return far > .12; } s += q; } return false; };
        back(4.8, K); line.forEach((q, i) => { q.walk = back(7.8 + i * 1.9, q); }); }
      if (hero.k && P.v < .7 && !P.car && P.anim === 'idle') { P.yaw += Math.atan2(sin(-P.yaw), cos(P.yaw)) * Math.min(1, dt * 8); kidPose(C.hero.a, hero.k, t); } if (party && C.pal.a) { C.pal.yaw = 0; kidPose(C.pal.a, 'jump', t + 1); }
      const sh = knock ? abs(sin(t * 13)) * .16 * knock : 0; if (ride) quai.put(K.x, K.z, 2.28 + sh * 1.6).yaw = K.yaw;
      for (const q of all) { if (q.opt) { const s = W.pads.find(s => s.o.mon === q); if (s) { if (q.slot && (s.x !== q.slot.x || s.z !== q.slot.z)) s.to(q.slot.x, q.slot.z); const v = q.nep += ((Math.hypot(P.x - s.x, P.z - s.z) < 1.5 ? 1 : 0) - q.nep) * Math.min(1, dt * 9); q.x = s.x + 1.95 * v; q.z = s.z - q.back * (1 - v * .6); q.y = (q.high + (s.pad.g.position.y - .14)) * (1 - v); } } q.tick(t, dt); }
      wagon.g.position.set(K.x, .14, K.z); wagon.g.rotation.y = K.yaw; dr.g.position.set(K.x, .9 + sh, K.z); dr.g.rotation.z = knock ? sin(t * 21) * .07 * knock : 0; top.g.position.set(K.x + lidUp * 2.2, 2.32 + sh * 1.6 + sin(lidUp * PI) * 2.4 - lidUp * 2.1, K.z + lidUp * .8);
      bals.forEach((b, i) => { const e = i % 2 ? 1 : -1, j = i >> 1; b.g.position.set(K.x + e * (1.35 + j * .3 + b.out * 2.4), 3.7 + j * .95 + sin(t * 1.5 + i) * .12 + b.out * .8, K.z - .5 - j * .3); });
    };
    W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); all.forEach(q => q.free()); all.clear(); for (const a of kids) if (a && a.rig) a.rig.root.position.y = 0; });
    const park = () => { K.x = at.x - 10.3; K.z = at.z - 6.6; K.yaw = 0; quai.set('stand'); };
    const gift = async () => { const b = m.prop(balloon(BC[bals.length % 6]), K.x, 9, K.z, { shadow: false }); b.out = 0; bals.push(b); G.sfx('star'); };
    const join = async (q, k) => { quai.set(k); hero.k = k; };                  // cả Quái Con lẫn bé cùng làm động tác đúng
    const settle = () => { hero.k = null; quai.set('stand'); };
    const opt = (k, look, o = {}) => { const q = make(look, o.s || 1.12).set(k); q.opt = true; q.nep = 0; q.back = o.back == null ? 1.25 : o.back; q.high = o.high == null ? .24 : o.high; return q; };
    const looks = n => G.shuffle(FRIENDS).slice(0, n), others = (k, n, pool) => G.shuffle((pool || (BODY.includes(k) ? BODY : ACT)).filter(x => x !== k)).slice(0, n);

    // A. ĐƯA TAY: bước lên mũi tên, tay Quái Con leo lên, tụt xuống: đầu gối, mũi, tai, đầu
    const hands = async ks => {
      const two = ks.length > 1, cur = ks.map(() => -1), actor = two ? [quai, make('vang', 1.75)] : [quai], xs = two ? [-4.6, 4.6] : [0];
      const big = actor.map((q, i) => (i ? q : make('quai', two ? 1.75 : 2))); quai.on = false; big.forEach((q, i) => q.put(at.x + xs[i], at.z - 3.9));
      const show = i => big[i].set(cur[i] < 0 ? 'stand' : BODY[cur[i]]), go = (i, d) => { cur[i] = cur[i] < 0 ? (d > 0 ? 0 : 0) : Math.max(0, Math.min(3, cur[i] + d)); show(i); }, bad = () => cur.findIndex((c, i) => BODY[c] !== ks[i]);
      const say = i => [...(two ? [i ? T.vang : T.tim] : []), cmd(ks[i])];
      await m.make({ key: 'tay-' + ks.join('-'), ...(two ? { reask: ['Con làm lại nhé.', ...ks.flatMap((_, i) => say(i))] } : {}),   // làm lại từ đầu nên đọc lại cả đề
        label: 'Nghe: ' + ks.map(k => M[k][0]).join(' '), shot: { y: 2.6, dist: 19.5, pitch: .42, z: -.6 },
        build: api => big.forEach((q, i) => { for (const d of [-1, 1]) api.pad(xs[i] + d * 2.1, .7, '', () => go(i, d), { d, build: arrow(d, i ? '#ff9f2e' : '#7d4fe0'), color: i ? '#ffd97a' : '#cdb4ff', y: 1.3 }); }), okAt: [7.4, 5],
        check: () => { const i = bad(); return i < 0 || { i, k: cur[i] < 0 ? null : BODY[cur[i]] }; }, reset: () => { cur.fill(-1); big.forEach((_, i) => show(i)); }, wrong: () => { cur.forEach((_, i) => { cur[i] = (BODY.indexOf(ks[i]) + 1 + rnd(3)) % 4; show(i); }); },
        solve: async fast => { for (let i = 0; i < ks.length; i++) { const t = BODY.indexOf(ks[i]); while (cur[i] !== t) { go(i, cur[i] < t ? 1 : -1); await m.nap(fast ? 30 : 700); } } },
        ask: a => m.say([...(a ? [] : [T.tay, T.tay2]), ...ks.flatMap((_, i) => say(i))]), explain: r => m.say([r.k ? see(r.k) : T.nghi, O.again, ...word(ks[r.i]), ...say(r.i)]), brief: r => m.say([...word(ks[r.i]), ...say(r.i)]),
        after: async () => { hero.k = ks[0]; bg(gift()); await m.say(ks.length > 1 ? ks.map(k => M[k][2]) : M[ks[0]][2]); await m.nap(500); } });
      big.forEach(drop); quai.on = true; settle();
    };

    // B. BƯỚC LÊN TRỐNG: bé và Quái Con cùng làm động tác của cái trống đó. Hai hoặc ba câu: mỗi lần bước là dạy một bạn
    const drums = async (ks, is) => {
      const n = ks.length, row = n > 1, pool = G.shuffle([...ks, ...G.shuffle((row ? ALL : ACT).filter(k => !ks.includes(k))).slice(0, (L1 ? 3 : 4) - n)]), lk = looks(3), crew = row ? ks.map((_, i) => make(lk[i], 1.35).put(at.x + (i - (n - 1) / 2) * 4.4, at.z - 4.2)) : [make('quai', 1.9).put(at.x, at.z - 4)]; if (!row) quai.on = false; let got = [];
      const mk = row ? crew.map((q, i) => m.label(`<div class="CT-c item">${i + 1}</div>`, { x: q.x, y: 4.1, z: q.z }, { far: 300, ref: 20, max: .8 })) : [], show = () => crew.forEach((q, i) => q.set(got[i] || 'stand')), hit = k => { if (got.length >= n) got = []; got.push(k); hero.k = k; show(); G.sfx('star'); };
      const say = row ? ks.map((k, j) => step(is[j], k)) : [cmd(ks[0])];
      await m.make({ key: 'trong-' + ks.join('-'), ...(row ? { reask: ['Con làm lại nhé.', ...say] } : {}), label: (row ? 'Xếp: ' : 'Nghe: ') + ks.map(k => M[k][0]).join(' '), okAt: [7.6, 5.4], shot: { y: 2.3, dist: 20.5, pitch: .46, z: -.4 },
        build: api => pool.forEach((k, i) => api.pad((i - (pool.length - 1) / 2) * 4.7, .9, '', () => hit(k), { k, build: skin(BC[i]), color: BC[i], y: 1.2 })),
        check: () => { for (let i = 0; i < n; i++) if (got[i] !== ks[i]) return { i, k: got[i] || null, none: !got.length }; return true; }, reset: () => { got = []; hero.k = null; show(); }, wrong: () => { got = [...pool.filter(k => k !== ks[0]).slice(0, n)]; show(); },
        solve: async fast => { got = []; for (const k of ks) { hit(k); await m.nap(fast ? 40 : 1100); } },
        ask: a => m.say(row ? [...(a ? [] : [n > 2 ? O.ord : T.hai, T.day]), ...say] : [...(a ? [] : [T.trong1, T.trong2]), ...say]),
        explain: r => m.say(r.none ? [T.chua, say[0]] : !r.k ? [T.thieu, O.need, say[r.i]] : row ? [see(r.k), ...(r.i ? [] : [O.bad0]), O.need, say[r.i]] : [see(r.k), O.again, ...word(ks[0]), say[0]]), brief: r => m.say([...word(ks[r.i]), say[r.i]]),
        after: async () => { bg(gift()); await m.say(row ? O.done : M[ks[0]][2]); } });
      mk.forEach(l => l.remove()); crew.forEach(drop); quai.on = true; settle();
    };

    // C. CHỌN bạn đang làm đúng (mỗi bệ là một bạn quái đang cử động thật)
    const who = async (k, pool) => {
      const ks = [k, ...others(k, 2, pool)], lk = looks(3), qs = ks.map((a, i) => opt(a, lk[i]));
      await m.choose({ key: 'nghe-' + k, label: 'Nghe: ' + M[k][0], shot: { y: 2 }, options: ks.map((a, i) => ({ ok: !i, k: a, mon: qs[i], y: 1.2 })), ask: a => m.say([...(a ? [] : [O.lead]), cmd(k)]), explain: o => m.say([see(o.k), O.again, ...word(k), cmd(k)]), brief: () => m.say([cmd(k), ...word(k)]),
        after: async () => { join(null, k); bg(gift()); await m.say(M[k][2]); await m.nap(700); } });
      qs.forEach(drop); settle();
    };

    // D. TÌM HẾT các bạn làm đúng, bạn nào được tìm ra thì nhập đoàn
    const catchAll = async (ks, n, bad) => {
      const same = ks.every(k => BODY.includes(k)) ? BODY : ACT, mix = G.shuffle((L1 ? ACT : ALL).filter(k => !ks.includes(k))), first = same.filter(k => !ks.includes(k)), list = [...Array.from({ length: n }, (_, i) => ks[i % ks.length]), ...[...new Set([...G.shuffle(first).slice(0, 1), ...mix])].slice(0, bad)];
      const base = G.shuffle([[-7.4, -2.4], [-2.5, -4.2], [2.5, -4.2], [8.4, -3.6], [-4.3, 2], [4.3, 2]]).slice(0, list.length), sp = base.map(([x, z]) => ({ x: at.x + x + Math.random() * .5 - .25, z: at.z + z })), qs = list.map((k, i) => opt(k, FRIENDS[i % 5], { back: .3, high: 0, s: 1.05 })), gone = [];
      await m.collect({ key: 'tim-' + ks.join('-'), label: 'Tìm: ' + ks.map(k => M[k][0]).join(' '), spots: sp, shot: { x: at.x, z: at.z - .8, y: 1.8, yaw: 0, dist: 21, pitch: .56 }, items: list.map((k, i) => ({ ok: ks.includes(k), k, mon: qs[i], y: 1.3, build: ring(BC[i % 6]) })),
        ask: a => { C.pal.spot = { x: at.x + 1.7, z: at.z + 6.6 }; return m.say([...(a ? [] : [ks.length > 1 ? T.nhat2 : T.nhat]), ...ks.map(cmd)]); }, explain: o => m.say(ks.length > 1 ? [see(o.k), O.need, ...ks.map(cmd)] : [see(o.k), O.again, ...word(ks[0]), cmd(ks[0])]), brief: () => m.say(ks.flatMap(k => [cmd(k), ...word(k)])),
        found: o => { const q = o.mon; q.opt = false; const i = gone.push(q) - 1, x0 = q.x, z0 = q.z, x1 = at.x - 6.4 + i * 2.3, z1 = at.z - 8; q.set('jump'); return m.tween(500, u => { q.x = x0 + (x1 - x0) * u; q.z = z0 + (z1 - z0) * u; q.y = sin(u * PI) * 2; }).then(() => { q.set(o.k); }); },
        after: async () => { hero.k = ks[0]; quai.set(ks[0]); bg(gift()); await m.say(ks.map(k => M[k][2])); await m.nap(400); } });
      qs.forEach(drop); settle();
    };

    // E. ĐI THEO THỨ TỰ First, Next, Last
    const order = async (ks, is, extra) => {
      const bad = G.shuffle(ALL.filter(k => !ks.includes(k))).slice(0, extra), list = [...ks, ...bad], qs = list.map((k, i) => opt(k, FRIENDS[(i + 1) % 5])), say = ks.map((k, j) => step(is[j], k));
      await m.order({ key: 'thutu-' + ks.join('-'), label: 'Xếp: ' + ks.map(k => M[k][0]).join(' '), shot: { y: 2 }, items: list.map((k, i) => ({ k, mon: qs[i], y: 1.2, ...(i < ks.length ? { pos: i } : {}) })), ask: a => m.say([...(a ? [] : [ks.length > 2 ? O.ord : T.haiDi]), ...say]),
        explain: (o, p) => m.say([see(o.k), ...(p ? [] : [O.bad0]), O.need, say[p]]), brief: (o, p) => m.say([O.need, say[p], ...word(ks[p])]), after: async () => { bg(gift()); await m.say(O.done); } });
      qs.forEach(drop); settle();
    };

    // F. BẠN Ở GIỮA QUÊN: nghe cả chuỗi, tìm đúng động tác Next
    const missing = async () => {
      const ks = chain([0, 1, 2]), k = ks[1], say = ks.map((q, i) => step(i, q)), st = m.prop(stage3, at.x + .6, 0, at.z - 8.6), lk = G.shuffle(FRIENDS.slice(0, 4)), trio = ks.map((q, i) => make(i === 1 ? 'hong' : lk[i], 1).put(at.x + .6 + (i - 1) * 3.6, at.z - 8.6, 2.06).set(i === 1 ? 'stand' : q)), l = m.label('<div class="CT-c item">❓</div>', { x: at.x + .6, y: 5.1, z: at.z - 8.4 }, { far: 300, ref: 20, max: .7 });
      const kho = BODY.includes(k) ? BODY : ACT, op = [k, ...G.shuffle(kho.filter(q => !ks.includes(q))).slice(0, 2)], qs = op.map(q => opt(q, 'hong', { s: 1.05 }));   // nhiễu là động tác không nghe thấy, nhìn sân khấu không đoán được
      await m.choose({ key: 'giua-' + ks.join('-'), label: 'Next: ' + M[k][0], shot: { z: at.z - 1.4, y: 3.1, dist: 20.5, pitch: .44 }, options: op.map((q, i) => ({ ok: !i, k: q, mon: qs[i], y: 1.2 })), ask: a => m.say([...(a ? [] : [T.quen]), ...say, T.quen2]), explain: o => m.say([see(o.k), O.need, say[1]]), brief: () => m.say([say[1], ...word(k)]),
        after: async () => { l.remove(); trio[1].set(k); join(null, k); bg(gift()); await m.say(M[k][2]); await m.nap(500); } });
      st.remove(); [...qs, ...trio].forEach(drop); settle();
    };

    // G. MỘT BẠN LÀM NHẦM: so ba câu với ba bạn
    const wrongOne = async () => {
      const ks = chain([0, 1, 2]), w = rnd(3), did = ks.slice(); did[w] = pick((BODY.includes(ks[w]) ? BODY : ACT).filter(k => !ks.includes(k))); const say = ks.map((q, i) => step(i, q)), lk = looks(3), qs = did.map((k, i) => opt(k, lk[i])); qs.forEach((q, i) => { q.slot = { x: at.x + (i - 1) * 6.6, z: at.z - 3.5 }; });   // số 1, 2, 3 luôn từ trái sang phải
      await m.choose({ key: 'nham-' + ks.join('-') + '-' + did[w], label: `Tìm bạn làm nhầm: ${M[ks[w]][0]}`, shot: { y: 2.9, dist: 19 }, options: did.map((k, i) => ({ ok: i === w, k, i, mon: qs[i], y: 4.3, cls: 'item', html: String(i + 1) + `<small>${FNL[i]}</small>` })), ask: a => m.say([...(a ? [] : [T.nham]), ...say, T.nham2]), explain: o => m.say([say[o.i], see(o.k), T.dung]), brief: () => m.say([say[w], see(did[w])]),
        after: async () => { await m.say([see(did[w]), O.need, say[w]]); qs[w].set(ks[w]); bg(gift()); await m.nap(900); } });
      qs.forEach(drop); settle();
    };

    const march = async () => {
      settle(); C.freeze(true); m.shot({ x: K.x + 2, z: K.z + 1, y: 1.9, yaw: 0, dist: 10.5, pitch: .3 }); knock = 1; await m.say(O.hush); quai.set('jump'); await m.say(T.bimat, QUAI); quai.set('stand'); knock = 0; m.shot(null);
      const f = ['la', 'cam', 'bien'].map((l, i) => { const q = make(l, .95).put(K.x + 1 + i * 1.6, K.z - 1.8); line.push(q); return q; }); trail.length = 0; for (let i = 0; i < 40; i++) trail.push({ x: P.x + (K.x - P.x) * i / 39, z: P.z + (K.z - P.z) * i / 39 }); marching = true;
      while (P.frozen) C.freeze(false); await m.go('icecream', { say: T.diu, icon: '🍦' }); marching = false; m.shot(null); line.length = 0; f.forEach(drop); at = C.place('icecream'); m.at = 'icecream'; park(); bg(m.say(T.kem)); await m.nap(300);
    };

    park(); const a = G.shuffle(ACT), b = G.shuffle(BODY);
    if (L1) { await hands([b[0]]); await who(a[0], ACT); await drums([a[1]]); await march(); const c = chain([0, 2]); await catchAll([a[2]], 2, 2); await order(c, [0, 2], 1); }
    else if (!L3) { await hands([b[0]]); await drums([a[0]]); await who(pick([a[1], b[1]])); await march(); await catchAll([a[2]], 2, 3); await drums(chain2(), [0, 2]); await order(chain([0, 1, 2]), [0, 1, 2], 0); }
    else { await hands([b[0], b[1]]); await missing(); await drums(chainAct(), [0, 1, 2]); await march(); await wrongOne(); await catchAll([b[2], a[0]], 4, 2); await order(chain([0, 1, 2]), [0, 1, 2], 1); }

    // ---------- kết: trong trống có em bé quái
    C.freeze(true); settle(); const bx = at.x, bz = at.z - .5; knock = 1; const k0 = { x: K.x, z: K.z }; m.shot({ x: bx, z: bz + .6, y: 2, yaw: 0, dist: 12.5, pitch: .3 }); C.pal.spot = { x: bx + 4.6, z: bz + 3.2 };
    await Promise.all([m.walk(bx + 2.6, bz + 3), m.tween(1300, u => { K.x = k0.x + (bx - k0.x) * u; K.z = k0.z + (bz - k0.z) * u; })]); ride = false; await m.tween(500, u => { quai.x = bx - 2.9 * u; quai.z = bz + .7 * u; quai.y = 2.28 * (1 - u) + sin(u * PI) * 1.2; }); quai.yaw = .4; P.yaw = -2.4; await m.say(T.tra, QUAI);
    const baby = make('hong', .72, true); baby.put(bx, bz, .7); knock = 0; G.sfx('win'); bg(m.tween(700, u => { lidUp = u; })); await m.tween(600, u => { baby.y = .7 + 1.55 * u; }); baby.set('wave'); hero.k = 'wave'; P.yaw = 0; await m.say(T.be, QUAI);
    const nic = C.who('nicecream'), mates = ['la', 'cam', 'bien', 'vang'].map((l, i) => make(l, .95).put(bx + [-6.4, -4.6, 5.2, 7][i], bz - 1.6 + (i % 3) * .3)), cs = [quai, baby, ...mates].map((q, i) => { const c = m.prop(cream(BC[i % 6]), 0, 0, 0, { shadow: false, s: q === baby ? .7 : 1 }); c.g.visible = false; c.q = q; return c; }); hero.k = 'jump'; party = 1; [quai, baby, ...mates].forEach(q => q.set('jump')); bals.forEach(b => { b.out = .5; });
    m.shot({ x: bx, z: bz + .4, y: 2.6, yaw: 0, dist: 16, pitch: .3 }); G.sfx('win'); await m.say(O.party, QUAI);
    hero.k = null; party = 0; const eat = () => cs.forEach(c => { const g = c.q.g.position, s = c.q.s; c.g.visible = true; c.g.position.set(g.x + .95 * s, g.y + .75 * s, g.z + .55 * s); }); W.ticks.add(eat); m.clean(() => W.ticks.delete(eat)); [quai, baby, ...mates].forEach(q => q.set('stand')); m.carry({ build: cream('#ff7aa2') }); if (nic) nic.anim = 'cheer'; await m.say(T.moi, 'nicecream'); await m.nap(500);
    [quai, ...mates].forEach(q => q.set('jump')); baby.set('clap');
  }
  const chain2 = () => { for (;;) { const c = chain([0, 2]); if (c.some(k => ACT.includes(k))) return c; } }, chainAct = () => { for (;;) { const c = chain([0, 1, 2]); if (c.filter(k => ACT.includes(k)).length > 1) return c; } };

  // anh Bờm Xù (chủ cái trống): lùn, vuông, bờm xù, một mắt to, cầm hai dùi trống. Khung đặt cạnh sân lúc hỏi
  const bomXu = p => {
    const c = '#d9455f', mane = '#fff0d0', gold = '#ffd23f';
    for (const e of [-1, 1]) { p.cyl(e * .4, .1, 0, .2, .45, c, { seg: 5, open: 1 }); p.ball(e * .42, .13, .12, .27, '#5a3b8c', { seg: 4, ry: .78, sy: .5, sz: 1.3 }); }
    p.ball(0, 1, 0, .86, c, { seg: 8, sy: .8, sz: .8 }); p.ball(0, .8, .3, .56, '#ffb3a8', { seg: 7, sy: .8, sz: .95 });
    for (let i = 0; i < 6; i++) { const a = -.35 + i / 5 * (PI + .7); p.ball(cos(a) * .78, 1.42 + sin(a) * .62, -.08, .42, i % 2 ? mane : '#ffd9a0', { seg: 4, sz: .8 }); }
    p.ball(0, 1.45, .12, .72, c, { seg: 8, sy: .85, sz: .75 });
    p.ball(0, 1.6, .56, .3, '#ffffff', { seg: 7, sz: .6 }); p.ball(.02, 1.58, .73, .15, INK, { seg: 5, sz: .5 }); p.box(.08, 1.62, .8, .08, .08, .04, '#ffffff', { flat: 1 }); p.box(0, 1.88, .6, .5, .09, .2, '#a82f49', { flat: 1 });
    p.ball(0, 1.17, .62, .26, INK, { seg: 5, sy: .55, sz: .35 }); for (const e of [-1, 1]) { p.box(e * .1, 1.18, .69, .1, .1, .05, '#ffffff', { flat: 1 }); p.box(e * .47, 1.24, .53, .17, .13, .08, '#ff9fb2', { flat: 1 }); }
    for (const e of [-1, 1]) { p.ball(e * .92, 1, .16, .3, c, { seg: 4, sy: .75 }); p.ball(e * 1.02, 1.08, .4, .2, gold, { seg: 4 }); p.cyl(e * 1.02, .95, .42, .05, .95, '#d79a58', { seg: 3, rz: -e * .3 }); p.cyl(e * 1.27, 1.78, .42, .13, .22, gold, { seg: 5, rz: -e * .3 }); }
  };

  const lines = () => [...Object.values(O), ...Object.values(T), ...ALL.flatMap(k => [cmd(k), ...word(k), see(k)]), ...SLOT.flatMap((l, i) => l.map(k => step(i, k)))];
  C.mission({ id: 'c_moves', kid: 'bum', area: 'en', skill: 'en.lenh', thay: 'ch_moves', title: 'Đoàn diễu hành của Quái Con', icon: '🤸', giver: 'nzoo', quai: bomXu, levels: 3, total: [5, 6, 6], story, end: O.end, steps, lines });
})();


// Nhiệm vụ "Máy chữ khổng lồ" (thay trò cũ ngheviet): Bum nhảy lên phím chữ, phím dấu to như nắp thùng để viết thư cho bà; giấy hiện chữ to, vật trong từ nhảy ra thật.
// Phím dấu bị giẫm nên nhột, mọc chân chạy trốn; bé đưa từng dấu về đúng từ, rồi lái xe mang thư tới hòm thư nhà bà.
// Mức 1 điền chữ thiếu; mức 2 nghe rồi gõ cả từ; mức 3 sửa chữ sai, gõ hai tiếng, viết hoa đầu câu và tên riêng.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#e2403a', TEAL = '#35b6a6', CREAM = '#fffaf0', hyp = Math.hypot, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  if (!G.learn.SKILLS['tv.ngheviet']) Object.assign(G.learn.SKILLS, { 'tv.ngheviet': 'Nghe rồi viết từ ngắn' });

  // ---------- kho từ của trò cũ. Tiếng = [chữ, chỗ đặt dấu, dấu]
  const T = { s: { c: '\u0301', n: 'dấu sắc', d: 'M34 68L66 32' }, h: { c: '\u0300', n: 'dấu huyền', d: 'M34 32L66 68' }, r: { c: '\u0309', n: 'dấu hỏi', d: 'M36 34C40 18 68 18 68 38C68 54 50 52 50 74' }, z: { c: '\u0323', n: 'dấu nặng', d: 'M50 50v.1' } }, TK = Object.keys(T);
  const DUDU = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100"><ellipse cx="50" cy="52" rx="42" ry="30" fill="#ff9a3c" stroke="${INK}" stroke-width="4" transform="rotate(-18 50 52)"/><ellipse cx="50" cy="52" rx="26" ry="13" fill="#d95f1c" transform="rotate(-18 50 52)"/><g fill="${INK}"><circle cx="36" cy="57" r="4"/><circle cx="46" cy="50" r="4"/><circle cx="50" cy="58" r="4"/><circle cx="58" cy="48" r="4"/><circle cx="65" cy="50" r="4"/></g><path d="M90 38l9-6" stroke="#4fa64a" stroke-width="7" stroke-linecap="round"/></svg>`;
  const glyph = (l, t) => (l + (t ? T[t].c : '')).normalize('NFC'), tile = ([ls, v, t]) => [...ls].map((l, i) => (i === v ? glyph(l, t) : l)).join('');
  const W = [
    ['ba', [['ba', 1, '']], '👨', 'ba của bé'], ['me', [['me', 1, 'z']], '👩', 'mẹ của bé'], ['ba2', [['ba', 1, 'h']], '👵', 'bà ngoại'], ['ca', [['ca', 1, 's']], '🐟', 'con cá'],
    ['be', [['be', 1, 's']], '👶', 'em bé'], ['bo', [['bo', 1, 'h']], '🐄', 'con bò'], ['ho', [['hô', 1, 'r']], '🐯', 'con hổ'], ['la', [['la', 1, 's']], '🍃', 'chiếc lá'],
    ['co', [['co', 1, 'r']], '🌱', 'bụi cỏ'], ['co2', [['cơ', 1, 'h']], '🚩', 'lá cờ'], ['bo2', [['bơ', 1, '']], '🥑', 'quả bơ'], ['le', [['lê', 1, '']], '🍐', 'quả lê'],
    ['keo', [['keo', 1, 'z']], '🍬', 'viên kẹo'], ['meo', [['meo', 1, 'h']], '🐱', 'con mèo'], ['tao', [['tao', 1, 's']], '🍎', 'quả táo'], ['hoa', [['hoa', 1, '']], '🌸', 'bông hoa'],
    ['dudu', [['đu', 1, ''], ['đu', 1, 'r']], DUDU], ['laco', [['la', 1, 's'], ['cơ', 1, 'h']], '🚩'], ['bome', [['bo', 1, 'h'], ['me', 1, 'z']], '🐄'],
  ].map(([id, sy, art, ph]) => { const t = sy.map(tile).join(' '); return { id, sy, art, t, say: ph ? `${t}, ${ph}.` : `${t}.` }; });
  const by = id => W.find(w => w.id === id), BA = by('ba2'), ONE = W.filter(w => w.sy.length === 1), TWO = [by('dudu'), by('laco'), by('bome')], len = n => ONE.filter(w => w.sy[0][0].length === n);
  // chữ dễ nhầm; mức 1 dùng chữ khác hẳn
  const NEAR = { a: ['ă', 'â'], o: ['ô', 'ơ'], 'ô': ['o', 'ơ'], 'ơ': ['o', 'ô'], e: ['ê'], 'ê': ['e'], u: ['ư'], b: ['d'], 'đ': ['d', 'b'] };
  const CONS = ['b', 'c', 'm', 'h'], FARV = { a: ['e', 'u'], o: ['e', 'u'], 'ô': ['a', 'e'], 'ơ': ['a', 'e'], e: ['a', 'u'], 'ê': ['a', 'o'], u: ['a', 'e'] };
  const far = (l, nx) => FARV[l] || any(CONS.filter(x => x !== l && !(x === 'c' && 'eê'.includes(nx))), 2);      // c không đứng trước e, ê
  const NAME = { 'ă': 'á', 'â': 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', h: 'hờ', k: 'ca', l: 'lờ', m: 'mờ', t: 'tờ' }, nm = l => NAME[l] || l, HATS = { 'ă': ', có mũ cong', 'â': ', có mũ nhọn' };
  const ALL = ['a', 'ă', 'â', 'o', 'ô', 'ơ', 'e', 'ê', 'u', 'ư', 'b', 'c', 'd', 'đ', 'h', 'k', 'l', 'm', 't'], NEED = ALL.filter(l => !['ă', 'â', 'ư', 'd'].includes(l));
  const got = l => `Đó là chữ ${nm(l)}${HATS[l] || ''}.`, need = l => `Chỗ này cần chữ ${nm(l)}.`, gotT = t => (t ? `Đó là ${T[t].n}.` : 'Từ này còn thiếu dấu.'), needT = t => (t ? `Chỗ này cần ${T[t].n}.` : 'Chỗ này không có dấu.');
  const SEN = [{ id: 'na-ca', w: ['bé', 'Na', 'có', 'cá'], art: '🐟', see: 'ca' }, { id: 'ti-ba', w: ['bà', 'bế', 'bé', 'Tí'], art: '👵', see: 'be' }, { id: 'na-ga', w: ['mẹ', 'cho', 'Na', 'lê'], art: '🍐', see: 'le' }, { id: 'ti-keo', w: ['ba', 'cho', 'Tí', 'kẹo'], art: '🍬', see: 'keo' }].map(s => ({ ...s, t: s.w.map((x, i) => (i ? x : x[0].toUpperCase() + x.slice(1))).join(' ') + '.' }));
  // hòm thư nhà bà: mỗi hòm sai khác chữ "bà" đúng một chỗ
  const BOX = { 1: [[{ i: 1, x: 'o' }, { i: 1, x: 'e' }], [{ i: 0, x: 'c' }, { i: 0, x: 'h' }]], 2: [[{ tone: '' }, { tone: 's' }], [{ i: 1, x: 'o' }, { i: 1, x: 'ơ' }]], 3: [[{ i: 0, x: 'd' }, { i: 0, x: 'đ' }], [{ tone: 's' }, { tone: 'r' }, { tone: 'z' }]] };
  const bent = (w, b) => { const [ls, v, t] = w.sy[0]; return b.tone != null ? tile([ls, v, b.tone]) : tile([[...ls].map((l, i) => (i === b.i ? b.x : l)).join(''), v, t]); };

  const P = {      // câu của trò cũ
    miss: 'Chữ nào còn thiếu?', write: 'Con nghe rồi viết từ này nhé.', pick: 'Thư nào viết đúng từ này?', fix: 'Có một chỗ viết sai. Con sửa nhé.', tone: 'Con nhớ chọn dấu nhé.', first: 'Chữ đầu câu phải viết hoa.', name: 'Tên riêng phải viết hoa.', low: 'Chữ này không cần viết hoa.', end: 'Bà nhận được thư rồi! Bà vui lắm!',
    // câu đã có giọng ở các trò khác
    cap: 'Con bước vào những từ cần viết hoa nhé.', tick: 'Hi hi! Nhột quá!', run: 'Kìa, dấu nặng chạy mất rồi! Mình đuổi theo nào!', heavy: 'Nặng quá, nặng quá!', car: 'Thư xếp xong rồi. Con lên xe đưa thư nhé!', wait: 'Bà Bông đang đợi. Mình về nhà bà nhé!', off: 'Tới nơi rồi! Con xuống xe đi bộ vào nhé.', achoo: 'Hắt xì!',
    // câu mới
    may: 'Đây là máy chữ khổng lồ. Con nhảy lên phím để gõ nhé!', undo: 'Con nhảy vào chữ sai để bỏ nó ra.', joke: 'Tớ là dấu nặng, mà con còn nặng hơn tớ!', sort: 'Con đưa từng phím dấu về đúng từ nhé.', back: 'Dấu nào cũng có chỗ rồi. Mình gõ tiếp nhé!', box: 'Con bỏ thư vào hòm có chữ này nhé.', stow: 'Tớ trốn trong thư để đi thăm bà đó!', read: 'Để bà đọc thư nhé.',
  };

  // ---------- chữ viết tay của trò cũ, nét theo thứ tự viết; [mép vào, mép ra, giữa chữ để đặt dấu, ...nét]
  const OV = 'M69 60A20 22 0 1 0 70 70', MOC = 'M71 50V84Q71 94 80 94Q88 92 92 82', EE = 'M22 80Q46 78 60 62Q66 50 54 49Q36 50 35 74Q36 94 54 94Q68 93 78 80', OO = 'M54 50A20 22 0 1 0 56 50Q66 66 84 60', HAT = 'M38 40L52 27L66 40', CU = ['M20 66L34 50V82Q34 94 46 94Q60 92 66 76', 'M66 50V84Q66 94 76 94Q84 92 88 82'];
  const H = {
    a: [30, 92, 52, OV, MOC], e: [22, 78, 50, EE], 'ê': [22, 78, 50, EE, 'M36 40L50 27L64 40'], o: [32, 84, 54, OO], 'ô': [32, 84, 54, OO, HAT], 'ơ': [32, 84, 50, OO, 'M70 58Q84 52 78 40'], u: [20, 88, 52, ...CU],
    b: [24, 84, 0, 'M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 52 94Q70 92 70 70Q70 56 62 53Q66 64 84 60'], c: [31, 74, 0, 'M66 60Q56 46 42 52Q30 60 31 74Q34 94 52 94Q64 93 74 80'], 'đ': [30, 92, 0, OV, 'M71 18V84Q71 94 80 94Q88 92 92 82', 'M58 31H86'],
    h: [20, 86, 0, 'M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 68Q50 42 60 58V84Q62 94 71 93Q80 91 86 82'], k: [20, 80, 0, 'M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 70Q50 42 59 54Q60 68 38 70Q54 72 57 85Q61 95 70 93Q76 91 80 82'],
    l: [24, 68, 0, 'M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 50 94Q62 93 68 80'], m: [10, 92, 0, 'M10 62Q22 44 28 58V94', 'M28 66Q44 40 50 58V94', 'M50 66Q66 40 72 58V84Q74 94 82 93Q88 91 92 82'], t: [20, 60, 0, 'M20 78L38 52', 'M38 26V84Q39 94 46 94Q55 92 60 80', 'M27 50H51'],
  };
  const strokes = w => {
    let x = 16; const out = [], el = document.createElementNS('http://www.w3.org/2000/svg', 'path'), add = (d, tx, ty) => { el.setAttribute('d', d); out.push({ p: new Path2D(d), n: el.getTotalLength(), tx, ty }); };
    w.sy.forEach(([ls, v, t]) => { [...ls].forEach((l, i) => { const [a, b, m, ...ds] = H[l], dx = x - a, up = l === 'ô' || l === 'ê'; ds.forEach(d => add(d, dx, 0)); if (t && i === v) { if (t === 'z') out.push({ dot: 1, tx: dx + m, ty: 108 }); else add({ s: 'M-7 38L7 24', h: 'M-8 24L6 38', r: 'M-6 20Q-2 12 6 18Q10 26 1 30V37' }[t], dx + m + (up ? 14 : 0), up ? -8 : 0); } x = b + dx; }); x += 34; });
    return { out, wd: x - 18 };
  };

  // ---------- vật 3D của từng từ, cao chừng 1.8, mặt quay về phía máy quay
  const eyes = (p, y, z, d = .2, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .75, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const pet = (p, c, o = {}) => { for (const x of [-.32, .32]) for (const z of [-.5, .3]) p.cyl(x, 0, z, .16, .5, o.leg || c, { seg: 7 }); p.ball(0, .8, -.1, .6, c, { sz: 1.25 }); p.ball(0, 1.45, .42, .55, c); p.ball(0, 1.27, .84, .26, o.muz || '#fff3df', { sz: .7, sy: .75, seg: 9 }); if (o.nose) p.ball(0, 1.36, 1.03, .08, o.nose, { seg: 6 }); eyes(p, 1.55, .9); };
  const cow = p => { pet(p, '#ffffff', { muz: '#ffb3c4', leg: '#6b4a35' }); for (const s of [-1, 1]) { p.ball(s * .08, 1.28, 1.02, .04, '#a8434f', { seg: 5 }); p.ball(s * .62, 1.55, .35, .17, '#6b4a35', { sy: .6, seg: 7 }); p.cone(s * .3, 1.88, .35, .1, .36, '#f0dcae', { seg: 6, rz: -s * .3 }); p.ball(s * .45, .95, -.2, .25, INK, { seg: 7, sz: 1.2 }); } p.ball(.3, 1.72, .72, .18, INK, { seg: 7, sz: .5 }); };
  const OBJ = {
    ca: p => { p.ball(-.15, .95, 0, .75, '#ff9f43', { sy: .8, sz: .55 }); p.cone(1.15, .95, 0, .55, .8, '#ff7a3c', { seg: 4, rz: PI / 2, ry: 0 }); p.cone(-.1, 1.4, 0, .3, .5, '#ff7a3c', { seg: 4 }); p.ball(-.5, 1.1, .36, .14, '#ffffff', { seg: 8 }); p.ball(-.53, 1.1, .48, .07, INK, { seg: 6 }); for (const x of [0, .25]) p.box(x, .7, .38, .08, .5, .06, '#fff3df', { rz: .1 }); },
    bo: cow, bome: p => { p.at(-.55, 0, -.2, .2, cow); p.at(.95, 0, .4, -.2, cow, .6); },
    ho: p => { pet(p, '#ff9a2e', { nose: INK }); for (const s of [-1, 1]) { p.ball(s * .42, 1.9, .3, .19, '#ff9a2e', { sz: .5, seg: 8 }); for (const k of [0, 1]) p.box(s * .5, 1.35 + k * .22, .62, .3, .08, .12, INK, { ry: s * .8 }); for (const z of [-.6, -.15]) p.box(s * .56, .75, z, .1, .5, .12, INK); } p.box(0, 1.88, .72, .08, .16, .14, INK); p.box(0, 1.3, 1.02, .02, .02, .02, INK); p.ball(.2, 1.25, -.95, .11, '#ff9a2e', { sy: 4, seg: 7 }); p.ball(.2, 1.65, -.95, .13, INK, { seg: 6 }); },
    meo: p => { pet(p, '#a9a4b8', { nose: '#ff6f8a', muz: '#ffffff' }); for (const s of [-1, 1]) { p.cone(s * .34, 1.8, .36, .2, .48, '#a9a4b8', { seg: 5, rz: -s * .2 }); p.cone(s * .34, 1.82, .44, .11, .32, '#ff9fb8', { seg: 5, rz: -s * .2 }); for (const k of [0, 1]) p.box(s * .45, 1.24 + k * .11, .86, .4, .025, .025, INK); } p.ball(.15, 1.2, -.95, .11, '#a9a4b8', { sy: 4, seg: 7 }); },
    la: p => { p.ball(0, 1.05, 0, .95, '#5cc54a', { sy: .62, sz: .14, rz: .5 }); p.cone(.72, 1.42, 0, .3, .6, '#5cc54a', { seg: 8, rz: -1.05 }); p.cyl(-1.05, .45, .04, .07, 2.1, '#3f8f3a', { seg: 6, rz: -1.07 }); for (const k of [-.35, .05, .4]) { p.box(k, 1.03 + k * .52, .14, .06, .42, .05, '#3f8f3a', { rz: .1 }); } },
    co: p => { p.ball(0, .05, 0, .8, '#8a5a34', { sy: .25 }); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = .12 + (i % 5) * .13; p.cone(Math.cos(a) * r, .1, Math.sin(a) * r, .13, 1 + (i % 4) * .22, ['#5cc54a', '#6fd65c', '#4aa84e'][i % 3], { seg: 4, rz: -Math.cos(a) * r * .9, rx: Math.sin(a) * r * .6 }); } },
    co2: p => { p.cyl(-.75, 0, 0, .08, 2.4, '#fffaf0', { seg: 8 }); p.ball(-.75, 2.45, 0, .14, '#ffd23f', { seg: 8 }); for (let i = 0; i < 4; i++) p.box(-.5 + i * .4, 1.2, Math.sin(i * 1.4) * .1, .42, 1.05, .08, i % 2 ? '#ff4d4d' : '#ee3a44', { ry: Math.cos(i * 1.4) * .3 }); },
    bo2: p => { p.ball(0, .7, 0, .7, '#3f8f3a', { sz: .75 }); p.ball(0, 1.35, 0, .42, '#3f8f3a', { sy: 1.2, sz: .8 }); p.ball(0, .7, .2, .58, '#e8f08c', { sz: .72 }); p.ball(0, 1.3, .14, .32, '#e8f08c', { sy: 1.2, sz: .8 }); p.ball(0, .65, .5, .3, '#8a5a34', { seg: 10 }); },
    le: p => { p.ball(0, .7, 0, .7, '#c5dc4a'); p.ball(0, 1.35, 0, .42, '#d3e660', { sy: 1.25 }); p.cyl(0, 1.75, 0, .06, .45, '#6b4a35', { seg: 6, rz: -.2 }); p.ball(.35, 2, 0, .28, '#5cc54a', { sy: .3, rz: .3, seg: 7 }); },
    keo: p => { p.ball(0, .9, 0, .58, '#ff5d86'); for (const s of [-1, 1]) p.cone(s * 1.15, .9, 0, .45, .65, '#ff9fc4', { seg: 7, rz: s * PI / 2 }); for (const s of [-.25, 0, .25]) p.ring(s, .9, 0, .57 - Math.abs(s) * .3, .05, '#ffffff', { ry: PI / 2, seg: 16 }); },
    tao: p => { p.ball(-.2, .75, 0, .66, '#ff4040'); p.ball(.2, .75, 0, .66, '#ff4040'); p.cyl(0, 1.3, 0, .06, .45, '#6b4a35', { seg: 6 }); p.ball(.3, 1.6, 0, .28, '#5cc54a', { sy: .3, rz: .4, seg: 7 }); p.ball(-.4, 1, .5, .13, '#ffb3b3', { seg: 7 }); },
    hoa: p => { p.cyl(0, 0, 0, .08, 1.2, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .35, .45, 0, .32, '#5cc54a', { sy: .3, rz: s * .5, seg: 7 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .48, 1.5 + Math.sin(i * 1.047) * .48, 0, .33, '#ff8fb0', { sz: .5, seg: 9 }); p.ball(0, 1.5, .12, .3, '#ffd23f', { sz: .6, seg: 9 }); },
    dudu: p => { p.ball(0, .8, 0, 1.05, '#ff9a3c', { sy: .66, sz: .62, rz: .3 }); p.ball(0, .8, .32, .68, '#e8641c', { sy: .5, sz: .6, rz: .3 }); for (let i = 0; i < 7; i++) p.ball(-.36 + (i % 4) * .24, .62 + (i % 2) * .2 + (i % 4) * .07, .72, .075, INK, { seg: 6 }); p.cyl(.98, 1.08, 0, .08, .35, '#4fa64a', { seg: 6, rz: -1.2 }); },
  };
  OBJ.laco = OBJ.co2;
  const FOLK = { ba: { kind: 'man', top: '#3fa9f5', bottom: '#4b5d8c' }, me: { kind: 'woman', top: '#ff8fb0', hair: '#5a3a22' }, ba2: { kind: 'grandma', top: '#8f6fd6' }, be: { kind: 'kid', top: '#ffd23f', bottom: '#7ed957', s: .78 } };
  const SV = t => `<svg viewBox="0 0 100 100"><path d="${T[t].d}" fill="none" stroke="${RED}" stroke-width="${t === 'z' ? 34 : 17}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // phím dấu mọc chân: mặt phím tròn mang dấu đỏ, hai mắt trên đầu
  const guy = t => p => { for (const s of [-1, 1]) { p.cyl(s * .32, 0, 0, .09, .5, INK, { seg: 6 }); p.soft(s * .32, 0, .12, .34, .2, .55, '#ff7a6b', { b: .08 }); p.ball(s * .3, 2.1, .12, .24, '#ffffff', { seg: 10 }); p.ball(s * .3, 2.1, .32, .11, INK, { seg: 7 }); p.cyl(s * .86, 1.15, 0, .07, .5, INK, { seg: 6, rz: -s * 2.1 }); } p.cyl(0, 1.25, -.22, .9, .44, INK, { rx: PI / 2, seg: 24 }); p.cyl(0, 1.25, -.2, .78, .48, '#fff1c9', { rx: PI / 2, seg: 24, flat: 1 }); p.sign(0, .6, .3, SV(t), { w: 1.3, h: 1.3, board: false }); };
  const envelope = p => { p.box(0, 0, 0, 1.9, 1.25, .16, CREAM); for (const s of [-1, 1]) p.box(s * .42, .62, .09, 1.05, .07, .04, '#d9b98a', { rz: -s * .52 }); p.ball(0, .62, .12, .2, RED, { sz: .5, seg: 9 }); };
  // máy chữ: thân, trục cuốn giấy, núm vặn, hàng nút nhỏ
  const machine = p => {
    p.soft(0, 0, 0, 13.6, 1.5, 2.5, TEAL, { b: .3 }); p.soft(0, 1.1, -.3, 12, 1, 1.7, '#2a9d90', { b: .25 }); p.cyl(-6.6, 2.25, -.5, .5, 13.2, '#4b4468', { rz: -PI / 2, seg: 16 });
    for (const s of [-1, 1]) { p.cyl(s * 6.75 - .3, 2.25, -.5, .8, .6, '#ffd23f', { rz: -PI / 2, seg: 14 }); p.box(s * 5.9, 1.6, -.5, .4, 1.1, 1.2, '#2a9d90'); }
    for (let i = 0; i < 9; i++) if (Math.abs(i - 4) > 1) { p.cyl(-5.6 + i * 1.4, .75, 1.15, .4, .22, INK, { rx: PI / 2, seg: 12 }); p.cyl(-5.6 + i * 1.4, .75, 1.2, .31, .22, CREAM, { rx: PI / 2, seg: 12, flat: 1 }); }
    p.sign(0, .4, 1.32, 'MÁY CHỮ', { w: 3.6, h: .85, bg: '#ff7a6b', fg: '#ffffff', frame: CREAM });
  };
  const SP = [[-8.8, .7], [8.8, .7], [-11.3, 1.4], [11.2, 1.4]];                                                     // chỗ đứng của vật vừa viết ra, hai bên máy

  async function steps(m, lv) {
    const B = C.blocks.school, bx = B.x, bz = B.z, D = C.blocks.home, hx = D.x, hz = D.z, L = C.player, L1 = lv === 1, used = [], TH = window.THREE;
    const hold = () => { if (!L.frozen) C.freeze(true); }, free = () => { m.shot(null); while (L.frozen) C.freeze(false); }, bg = q => { q.catch(() => {}); return q; };
    const pic = new Image(); pic.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(DUDU);
    const art = (c, a, x, y, s) => { if (a[0] === '<') { if (pic.complete && pic.naturalWidth) c.drawImage(pic, x - s * .55, y - s * .55, s * 1.1, s * 1.1); } else { c.fillStyle = INK; c.font = `${s}px "Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(a, x, y + s * .06); } };
    // tấm phẳng có chữ vẽ được nhiều lần (giấy, khối chữ, mặt phím)
    const plate = (w, h, px, draw) => {
      const cv = document.createElement('canvas'); cv.width = Math.round(w * px); cv.height = Math.round(h * px); const c = cv.getContext('2d'), tx = new TH.CanvasTexture(cv), mt = new TH.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: .05, side: TH.DoubleSide }), g = new TH.Mesh(new TH.PlaneGeometry(w, h).translate(0, h / 2, 0), mt);
      tx.colorSpace = TH.SRGBColorSpace; tx.anisotropy = 4; m.clean(() => { tx.dispose(); mt.dispose(); g.geometry.dispose(); }); const r = { g, W: cv.width, H: cv.height, draw(f) { c.clearRect(0, 0, cv.width, cv.height); f(c, cv.width, cv.height); tx.needsUpdate = true; } }; if (draw) r.draw(draw); return r;
    };
    const FONT = s => `700 ${s}px "Baloo 2","Nunito",Arial,sans-serif`, text = (c, t, x, y, s, col = INK) => { c.fillStyle = col; c.font = FONT(s); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; ink(c, t, x - c.measureText(t).width / 2, y, s); };
    // phông chữ dính dấu sắc, huyền, hỏi vào mũ (hổ nhìn như hô), nên với ă â ê ô thì dấu được vẽ riêng, tách khỏi mũ
    const ink = (c, t, x, y, s) => { const cs = [...t].map(ch => { const d = ch.normalize('NFD'), k = /[\u0302\u0306][\u0301\u0300\u0309]$/.test(d) && TK.find(k => T[k].c === d[2]); return k ? [d.slice(0, 2).normalize('NFC'), k] : [ch]; }), str = n => cs.slice(0, n).map(a => a[0]).join(''); c.fillText(str(cs.length), x, y); cs.forEach(([b, k], i) => { if (!k) return; c.save(); c.translate(x + c.measureText(str(i)).width + c.measureText(b).width * .5 + s * .24, y - s * .78); c.scale(s, s); c.strokeStyle = c.fillStyle; c.lineWidth = .1; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D({ s: 'M-.05 .08L.06 -.08', h: 'M-.06 -.08L.05 .08', r: 'M-.07 -.07Q0 -.15 .06 -.07Q.09 0 0 .04V.1' }[k])); c.restore(); }); };
    const mark = (c, t, x, y, s) => { c.save(); c.translate(x - s / 2, y - s / 2); c.scale(s / 100, s / 100); c.strokeStyle = RED; c.lineWidth = t === 'z' ? 34 : 17; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(T[t].d)); c.restore(); };
    const fill = (t, bgc = CREAM, col = INK) => (c, w, h) => { c.fillStyle = bgc; c.fillRect(0, 0, w, h); let s = h * .74; c.font = FONT(s); while (c.measureText(t).width > w * .9) { s *= .94; c.font = FONT(s); } text(c, t, w / 2, h * .72, s, col); };

    // ---------- dựng máy chữ giữa sân
    const mz = bz + .9, wall = { x0: bx - 6.9, x1: bx + 6.9, z0: mz - 1.2, z1: mz + 1.2 }; hold(); m.shot({ x: bx, z: bz + 4, y: 2.6, yaw: 0, dist: 22, pitch: .42 });
    C.addSolid(wall); C.unbake(); C.pushOut(L, .7); m.clean(() => { wall.off = true; for (const l of C.W.hash.values()) { const i = l.indexOf(wall); if (i >= 0) l.splice(i, 1); } const j = C.W.solids.indexOf(wall); if (j >= 0) C.W.solids.splice(j, 1); C.unbake(); });
    m.prop(p => { p.slab(0, 0, 21.8, 11.4, INK, .13); p.slab(0, 0, 21.3, 10.9, '#8fdccf', .16); }, bx, 0, bz + 8.6, { shadow: false }); const mac = m.prop(machine, bx, 0, mz, { shadow: false });
    const ham = m.prop(p => { p.cyl(0, 0, 0, .1, 2.5, '#d5dbe6', { seg: 7 }); p.soft(0, 2.2, 0, .8, .7, .35, '#8b95a8', { b: .1 }); }, bx, 2.1, mz + .5, { shadow: false }); ham.g.rotation.x = .9;
    const paper = plate(10.4, 5.2, 98), sheet = m.prop(() => {}, bx, 2.35, mz - .5, { shadow: false }); sheet.g.add(paper.g); sheet.g.rotation.x = -.12;
    const base = c => { const w = paper.W, h = paper.H; c.fillStyle = '#fff8e2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8d8ae'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); c.fillStyle = '#cfe0d8'; for (let i = 0; i < 7; i++) for (const x of [26, w - 26]) { c.beginPath(); c.arc(x, 40 + i * (h - 80) / 6, 11, 0, 7); c.fill(); } };
    const roll = v => { if (v) paper.draw(base); ham.g.visible = v; return m.tween(500, u => { sheet.g.scale.y = v ? .06 + .94 * u : 1 - .94 * u; }); };
    const typed = (w, st, o = {}) => paper.draw(c => {                                      // từ đang gõ: ô trống nét đứt, chữ nào sai thì tô hồng
      base(c); art(c, w.art, 190, paper.H / 2, 210); const n = w.sy.reduce((a, y) => a + y[0].length, 0), gap = 14, sp = w.sy.length > 1 ? 44 : 0, b = Math.min(170, (600 - gap * (n - 1) - sp) / n), h = b * 1.42; let x = 650 - (n * b + gap * (n - 1) + sp) / 2, y = paper.H / 2 - h / 2;
      w.sy.forEach(([ls, v], s) => { [...ls].forEach((_, i) => { const l = st[s].l[i], t = i === v ? st[s].t : '', bad = o.bad && o.bad.s === s && o.bad.i === i; c.beginPath(); c.roundRect(x, y, b, h, 22); c.fillStyle = bad ? '#ffc2cf' : l ? '#e7f4ff' : '#ffffff'; c.fill(); c.lineWidth = 7; c.strokeStyle = l ? INK : '#8d80ab'; c.setLineDash(l ? [] : [20, 14]); c.stroke(); c.setLineDash([]); if (l) text(c, glyph(l, t), x + b / 2, y + h * .7, b * 1.02); else if (t) mark(c, t, x + b / 2, t === 'z' ? y + h - b * .22 : y + b * .28, b * .5); x += b + gap; }); x += sp; });
    });
    const hand = async w => {                                                               // máy viết lại từ bằng nét chữ tay, đúng thứ tự nét
      const { out, wd } = strokes(w), k = Math.min(600 / wd, 3.3), n = out.length;
      const draw = u => paper.draw(c => { base(c); art(c, w.art, 190, paper.H / 2, 210); c.save(); c.translate(650 - wd * k / 2, paper.H / 2 - 62 * k); c.scale(k, k); c.strokeStyle = '#bcd9f5'; c.lineWidth = 1.5; for (const y of [50, 94]) { c.beginPath(); c.moveTo(0, y); c.lineTo(wd, y); c.stroke(); } c.strokeStyle = c.fillStyle = '#2f6fe0'; c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; out.forEach((s, i) => { const v = Math.max(0, Math.min(1, u * n - i)); if (!v) return; c.save(); c.translate(s.tx, s.ty); if (s.dot) { c.beginPath(); c.arc(0, 0, 5.5, 0, 7); c.fill(); } else { c.setLineDash([s.n * v, s.n + 9]); c.stroke(s.p); } c.restore(); }); c.restore(); });
      await m.tween(300 * n, draw); draw(1);
    };
    const folk = (g, id) => { if (!FOLK[id]) return; const v = C.villager(FOLK[id]), k = t => v.pose('wave', t); g.add(v.g); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); };
    const thing = (id, x, y, z, o) => { const r = m.prop(OBJ[id] || (() => {}), x, y, z, o); folk(r.g, id); return r; }, out = [];
    const pop = async id => { const [x, z] = SP[out.length % 4], t = thing(id, bx, 3.6, mz + .6, { s: 1.15 }); out.push(t); G.sfx('star'); await t.move(bx + x, 0, bz + z, 900, 2.6); };
    const finish = async w => { used.push(w); await hand(w); await Promise.all([pop(w.id), m.say(w.say)]); await m.nap(500); };

    // ---------- phím: đứng lại trên phím mới gõ, chạy ngang qua thì không tính
    const strike = s => { bg(m.tween(260, u => { s.pad.g.position.y = .14 - Math.sin(u * PI) * .16; })); bg(m.tween(300, u => { ham.g.rotation.x = .9 - Math.sin(u * PI) * .95; })); };
    const onKey = act => async s => { const inn = () => hyp(L.x - s.x, L.z - s.z) < s.r; for (let i = 0; i < 60 && inn() && L.v > 1.2; i++) await m.nap(40); if (!inn()) return; C.jump(); strike(s); act(); };
    const top = (s, w, draw) => { const q = plate(w, w, 72, draw); q.g.rotation.x = -PI / 2 + .2; q.g.position.set(0, .34, w / 2 + .12); s.pad.g.add(q.g); return q; };
    const key = (api, x, z, l, act, r = 1.6) => { const s = api.pad(x, z, '', onKey(act), { color: CREAM, r, y: .1, k: l }); top(s, r * 1.7, (c, w) => text(c, l, w / 2, w * .72, w * .74)); return s; };
    const keyT = (api, x, z, t, act) => { const s = api.pad(x, z, '', onKey(act), { color: '#ffd9d4', r: 1.6, y: .1, k: 't' + t }); top(s, 2.5, (c, w) => mark(c, t, w / 2, w / 2, w)); return s; };
    const row = (n, gap) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * gap);

    // ô dấu tích chỉ hiện khi đã làm đủ; ô được nhắc thì phập phồng một lúc
    const tick = on => { const s = C.W.pads.find(p => p.o.html === '✔'); if (!s || !s.off === on) return; s.off = !on; s.lab.hide = !on; s.pad.g.visible = on; if (on) G.sfx('star'); };
    const nudge = l => l.forEach(s => { s.cls('glow', true); bg(m.nap(1600).then(() => s.cls('glow', false))); });
    // đồ đang đội luôn quay mặt về máy quay; tới gần các bệ thì đứng sang bên cạnh, không che chữ
    const beside = (dx, dy, z0) => { const k = () => { if (!L.held) return; const a = L.held.rotation.y, u = Math.max(0, Math.min(1, (z0 - L.z) / 2)); L.held.children.forEach(q => { q.rotation.y = -a; q.position.set(Math.cos(a) * dx * u, dy * u, Math.sin(a) * dx * u); }); }; C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); return off; };

    // ---------- gõ chữ. o: { kind, gap: chỉ thiếu một ô, bad: từ viết sai sẵn {s, i, l} hoặc {s, t}, keys, tip }
    const typing = async (w, o) => {
      const Y = w.sy, st = {}, blocks = []; let hot = null, asked = false, touched = false, back = null, cur = 0; await roll(true);
      const reset0 = () => { hot = null; touched = false; cur = o.bad ? o.bad.s : 0; Y.forEach(([ls, , t], s) => { st[s] = { l: [...ls].map((l, i) => (o.gap != null ? (i === o.gap ? null : l) : o.bad ? l : null)), t: o.gap != null || o.bad ? t : '' }; }); if (o.bad) { const b = o.bad; if (b.l) st[b.s].l[b.i] = b.l; else st[b.s].t = b.t; } };
      const full = () => Y.every((_, s) => st[s].l.every(Boolean)) && (!o.bad || touched), draw = () => { if (asked) tick(full()); typed(w, st, { bad: hot }); blocks.forEach(b => { const l = st[b.s].l[b.i], t = b.i === Y[b.s][1] ? st[b.s].t : ''; b.q.draw((c, a, h) => { c.fillStyle = l ? CREAM : '#cfc4e6'; c.fillRect(0, 0, a, h); if (l) text(c, glyph(l, t), a / 2, h * .73, h * .86); else if (t) mark(c, t, a / 2, t === 'z' ? h * .8 : h * .26, h * .42); }); }); };
      const put = l => { let q = o.gap != null ? [0, o.gap] : null; for (let s = 0; s < Y.length && !q; s++) { const i = st[s].l.indexOf(null); if (i >= 0) q = [s, i]; } if (!q) { if (o.bad) { nudge(blocks.map(b => b.a)); if (!G.isSpeaking()) bg(m.say(P.undo)); } else nudge([back]); return; } hot = null; touched = true; cur = q[0]; st[q[0]].l[q[1]] = l; draw(); };
      const tone = t => { const lack = Y.findIndex(([, v, need], i) => need && !st[i].t && st[i].l[v]), s = lack >= 0 ? lack : o.bad && !o.bad.l ? o.bad.s : cur; hot = null; touched = true; st[s].t = t; draw(); };
      const clear = (s, i) => { hot = null; touched = true; cur = s; st[s].l[i] = null; if (i === Y[s][1] && !(o.bad && o.bad.l)) st[s].t = ''; draw(); };
      const undo = () => { for (let s = Y.length; s--;) { for (let i = Y[s][0].length; i--;) if (st[s].l[i]) return clear(s, i); if (st[s].t) { st[s].t = ''; return draw(); } } };
      const check = () => { for (let s = 0; s < Y.length; s++) { const [ls, v, t] = Y[s]; for (let i = 0; i < ls.length; i++) if (st[s].l[i] !== ls[i]) return { s, i, g: st[s].l[i], n: ls[i], miss: !st[s].l[i] }; if (st[s].t !== t) return { s, i: v, tone: true, g: st[s].t, n: t }; } return true; };
      const show = r => { hot = r; draw(); }; reset0(); draw();
      await m.make({
        key: `${o.kind}-${w.id}`, label: `${{ thieu: 'Điền chữ thiếu', viet: 'Nghe viết', sua: 'Sửa lỗi' }[o.kind]}: ${w.t}`, okAt: o.bad ? [9.8, 3.4] : [9.2, 1.6], shot: { x: 0, z: -2.4, y: 2.6, dist: 23, pitch: .62 },
        build(api) {
          const ks = G.shuffle(o.keys); C.pal.spot = { x: api.at.x - 9.4, z: api.at.z + 6 };
          if (o.gap != null) { row(3, 4.8).forEach((x, i) => key(api, x, -.6, ks[i], () => put(ks[i]), 1.95)); return; }
          if (o.bad) { const n = Y.reduce((a, y) => a + y[0].length, 0), xs = row(n + (Y.length > 1 ? .4 : 0), 3.7); let k = 0; Y.forEach(([ls], s) => { [...ls].forEach((_, i) => { const x = xs[k++] + (Y.length > 1 ? (s ? .9 : -.4) : 0), a = api.pad(x, -3.1, '', onKey(() => clear(s, i)), { color: '#cdb4ff', r: 1.35, y: .1, k: `o${s}${i}`, build: p => p.soft(0, .1, -1.35, 2.8, 2.6, .8, '#ff9f43', { b: .15 }) }), q = plate(2.4, 2.2, 72); q.g.position.set(0, .32, -.93); a.pad.g.add(q.g); blocks.push({ s, i, q, a }); }); }); draw(); }
          const z1 = o.bad ? 0 : -1.9, z2 = o.bad ? 3.1 : 1.6; row(ks.length, 3.5).forEach((x, i) => key(api, x, z1, ks[i], () => put(ks[i]))); (o.bad ? [-5.8, -2.3, 2.3, 5.8] : row(4, 3.5)).forEach((x, i) => keyT(api, x, z2, TK[i], () => tone(TK[i])));
          if (!o.bad) { const s = back = api.pad(-9.2, 1.6, '', onKey(undo), { color: '#ffb98a', r: 1.5, y: .1, k: 'xoa' }); top(s, 2.3, (c, w) => { c.fillStyle = INK; c.beginPath(); c.moveTo(w * .1, w * .5); c.lineTo(w * .42, w * .18); c.lineTo(w * .42, w * .38); c.lineTo(w * .9, w * .38); c.lineTo(w * .9, w * .62); c.lineTo(w * .42, w * .62); c.lineTo(w * .42, w * .82); c.fill(); }); }
        },
        check, reset: () => { reset0(); draw(); },
        async solve(fast) { touched = true; if (fast) { Y.forEach(([ls, , t], s) => { st[s] = { l: [...ls], t }; }); draw(); return; } for (let s = 0; s < Y.length; s++) { for (let i = 0; i < Y[s][0].length; i++) if (st[s].l[i] !== Y[s][0][i]) { st[s].l[i] = Y[s][0][i]; draw(); G.sfx('pop'); await m.nap(600); } if (st[s].t !== Y[s][2]) { st[s].t = Y[s][2]; draw(); G.sfx('pop'); await m.nap(600); } } },
        wrong() { if (o.bad) { reset0(); touched = true; } else { Y.forEach(([ls, , t], s) => { st[s] = { l: [...ls], t }; }); if (o.gap != null) st[0].l[o.gap] = o.keys.find(k => k !== Y[0][0][o.gap]); else if (Y[0][2] && Math.random() < .5) st[0].t = ''; else { const i = Math.max(0, [...Y[0][0]].findIndex(l => (NEAR[l] || []).some(k => o.keys.includes(k)))); st[0].l[i] = o.keys.find(k => k !== Y[0][0][i]); } } draw(); },
        ask: () => { asked = true; tick(full()); return m.say([o.kind === 'sua' ? P.fix : o.kind === 'thieu' ? P.miss : P.write, w.say, ...(o.tip ? [o.tip] : [])]); },
        explain: r => { show(r); return m.say([r.miss ? P.miss : r.tone ? gotT(r.g) : got(r.g), w.say]); }, brief: r => { show(r); return m.say([r.tone ? needT(r.n) : need(r.n), w.say]); },
        after: () => finish(w),
      });
    };
    const keysFor = (w, n) => { const ls = [...new Set(w.sy.flatMap(y => [...y[0]]))], ex = G.shuffle([...new Set(ls.flatMap(l => NEAR[l] || []))].filter(x => !ls.includes(x))), v = ex.filter(x => x !== 'd' && x !== 'b'); return [...new Set([...ls, ...v.slice(0, 1), ...ex])].slice(0, Math.min(5, ls.length + n)); };
    const gapped = (w, i) => typing(w, { kind: 'thieu', gap: i, keys: [w.sy[0][0][i], ...far(w.sy[0][0][i], w.sy[0][0][1])] }), write = (w, tip) => typing(w, { kind: 'viet', keys: keysFor(w, 2), tip });
    const fixing = (w, tip) => { const l = w.sy.flatMap(([ls, , t], s) => [...[...ls].flatMap((x, i) => (NEAR[x] || []).map(k => ({ s, i, l: k }))), ...(t ? TK.filter(x => x !== t && (ls !== 'đu' || x === 's')).map(x => ({ s, t: x })) : [])]), wt = Math.random() < .4, b = one(l.filter(x => !!x.t === wt)) || one(l); return typing(w, { kind: 'sua', bad: b, keys: [...new Set([...(b.l ? [b.l] : []), ...keysFor(w, 1)])].slice(0, 5), tip }); };

    // ---------- vật gắn vào bệ (bệ đổi chỗ thì vật đi theo)
    const padOf = o => C.W.pads.find(s => s.o === o), board = (c, y = 2.35) => p => { for (const s of [-1, 1]) p.box(s * 1.3, 0, -1.3, .16, y + .1, .16, '#a06a3c'); p.box(0, y - .12, -1.3, 3.3, 1.84, .14, c); };
    const word = (o, t, y = 2.35, bgc = CREAM, z = -1.2) => { const q = plate(3, 1.6, 80, fill(t, bgc)); q.g.position.set(0, y, z); padOf(o).pad.g.add(q.g); return q; };

    // ---------- dấu bị nhột, chạy trốn, rồi về đúng từ của nó
    const marks = async (n, pale, keep = []) => {      // keep: từ sắp viết, để dành
      const PO = { s: ['ca', 'la', 'be', 'tao'], h: ['bo', 'co2', 'meo'], r: ['ho', 'co'], z: ['me', 'keo'] }, left = t => PO[t].filter(i => ![...used, ...keep].some(u => u.id === i)), ts = ['z', ...any(['s', 'h', 'r'], 3).sort((a, b) => !left(a).length - !left(b).length).slice(0, n - 1)], ws = ts.map(t => by(one(left(t).length ? left(t) : PO[t])));
      hold(); bg(roll(false)); m.shot({ x: bx, z: bz + 5, y: 2.4, yaw: 0, dist: 20, pitch: .4 }); G.sfx('pop'); const gs = ts.map((t, i) => m.prop(guy(t), bx + row(n, 2.6)[i], 1.95, mz + .5, { shadow: false }));
      const w = m.say(P.tick, 'dau'); bg(w); await m.tween(1000, u => gs.forEach((g, i) => { g.g.rotation.z = Math.sin(u * 30 + i) * .22; })); await w;
      const run = m.say(P.run); bg(run); const E = [[-12.6, 9.4], [-12.3, 6.8], [-12.6, 12.2], [-10.6, 14]]; await Promise.all(gs.map(async (g, i) => { const x0 = g.x, end = [bx + E[i][0], bz + E[i][1]]; await m.nap(i * 160); await g.move(x0, 0, bz + 4.2, 420, 1.2); for (let k = 1; k <= 4; k++) await g.move(x0 + (end[0] - x0) * k / 4, 0, bz + 4.2 + (end[1] - bz - 4.2) * k / 4, 300, 1.1); })); await run; free();
      await m.go({ x: bx - 9, z: bz + 9.6 }, { icon: '👀', r: 2.6 }); hold(); L.yaw = -PI / 2; m.shot({ x: bx - 10.6, z: bz + 10, y: 1.6, yaw: 0, dist: 12, pitch: .36 }); const jk = m.say([P.heavy, P.joke], 'dau'); bg(jk); await m.tween(1200, u => { gs[0].g.scale.set(1 + Math.sin(u * PI) * .3, 1 - Math.sin(u * PI) * .35, 1); }); gs[0].g.scale.setScalar(1); await jk; gs.forEach(g => g.remove()); free();
      const face = (x, full) => (c, a, h) => { fill(full ? x.t : x.sy[0][0])(c, a, h); if (!full && pale) { c.globalAlpha = .5; const [ls, v, t] = x.sy[0], s = h * .74; c.font = FONT(s); const tw = c.measureText(ls).width, k = c.measureText(ls.slice(0, v)).width + c.measureText(ls[v]).width / 2; mark(c, t, a / 2 - tw / 2 + k, t === 'z' ? h * .9 : h * .2, h * .3); c.globalAlpha = 1; } };
      const bins = ws.map((x, i) => ({ id: ts[i], w: x, y: .1, build: p => { board('#7a5cc0')(p); if (OBJ[x.id]) p.at(0, .2, -.95, 0, OBJ[x.id], .92); } })); let q = null; const gap = n > 3 ? 5.3 : 6.4, off = beside(gap / 2, -2.4, bz + 9);
      const dress = () => { if (q) return; q = {}; bins.forEach(b => { q[b.id] = word(b, ' '); q[b.id].draw(face(b.w)); if (FOLK[b.w.id]) { const g = new TH.Group(); g.position.set(0, .2, -.95); g.scale.setScalar(.7); padOf(b).pad.g.add(g); folk(g, b.w.id); } }); };
      await m.sort({ key: `dau-${ts.join('')}`, label: 'Đưa dấu về đúng từ', skill: 'tv.dau', bins, items: ts.map(t => ({ bin: t, build: p => p.at(0, 0, 0, 0, guy(t), .8) })), gap, shot: { x: bx, z: bz + 7, y: 2.4, dist: n > 3 ? 21 : 19, pitch: .46 },
        ask: () => { dress(); return m.say([P.sort, ...ws.map(x => x.say)]); }, show: it => m.say(gotT(it.bin)), explain: (it, b) => [b.w.say, needT(b.id)], brief: it => [needT(it.bin), ws[ts.indexOf(it.bin)].say],
        placed: async it => { const b = bins.find(x => x.id === it.bin); m.carry(null); q[b.id].draw(face(b.w, true)); await m.say(b.w.say); }, after: P.back }); off();
    };

    // ---------- ba tờ giấy bay ra, tờ nào viết đúng thì vào thư
    const sheets = async w => {
      const [ls, v, t] = w.sy[0], bads = [...ls].flatMap((l, i) => (NEAR[l] || []).map(x => ({ i, x }))); let two = any(bads, 2); if (t) two = [two[0], { tone: one(TK.filter(x => x !== t)) }]; if (two.length < 2) two.push({ i: 0, x: far(ls[0], ls[1])[0] });
      bg(roll(false)); const opts = [{ ok: true, t: w.t }, ...two.map(b => ({ ok: false, b, t: bent(w, b) }))].map(o => ({ ...o, y: .1, build: board('#ffffff', 2.25) })); let on = false;
      await m.choose({ key: 'chon-' + w.id, label: `Chọn từ viết đúng: ${w.t}`, options: opts, gap: 5.6, shot: { dist: 15.5 }, ask: () => { if (!on) { on = true; G.sfx('star'); opts.forEach(o => word(o, o.t, 2.25, '#fff8e2')); } return m.say([P.pick, w.say]); }, reask: P.pick,
        explain: ({ b }) => [b.tone != null ? gotT(b.tone) : got(b.x), w.say], brief: ({ b }) => (b.tone != null ? needT(t) : need(ls[b.i])), after: async () => { m.shot({ x: bx, z: bz + 5.6, y: 2.6, yaw: 0, dist: 23, pitch: .55 }); await roll(true); await finish(w); } });
    };

    // ---------- viết hoa: nhảy vào từ nào thì chữ đầu của từ ấy cao lên
    const capital = async s => {
      const up = s.w.map(() => false), want = s.w.map((x, i) => !i || x[0] !== x[0].toLowerCase()), qs = [], txt = i => { const x = s.w[i], a = x[0].toLowerCase(); return (up[i] ? a.toUpperCase() : a) + x.slice(1) + (i === 3 ? '.' : ''); }; let hot = -1, asked = false; await roll(true);
      const draw = () => { if (asked) tick(up.some(Boolean)); paper.draw(c => { base(c); art(c, s.art, paper.W / 2, 150, 170); let z = 150; const t = s.w.map((_, i) => txt(i)).join(' '); c.font = FONT(z); while (c.measureText(t).width > 880) c.font = FONT(z -= 4); text(c, t, paper.W / 2, 390, z); }); qs.forEach((q, i) => q.draw(fill(txt(i), i === hot ? '#ffc2cf' : up[i] ? '#ffe27a' : CREAM))); };
      const why = r => { hot = r; draw(); return want[r] ? (r ? P.name : P.first) : P.low; };
      await m.make({ key: 'hoa-' + s.id, label: `Viết hoa: ${s.t}`, skill: 'tv.hoa', okAt: [9.4, 2.4], shot: { x: 0, z: -2.4, y: 2.6, dist: 23, pitch: .5 },
        build: api => { row(4, 4.8).forEach((x, i) => { const a = api.pad(x, -.6, '', onKey(() => { hot = -1; up[i] = !up[i]; draw(); }), { r: 1.6, y: .1, color: '#cdb4ff', build: p => p.soft(0, .1, -1.75, 3.9, 2.3, .8, '#7a5cc0', { b: .15 }) }), q = plate(3.5, 1.9, 72); q.g.position.set(0, .3, -1.32); a.pad.g.add(q.g); qs.push(q); }); draw(); },
        check: () => { const i = want.findIndex((x, k) => x !== up[k]); return i < 0 ? true : i + 1; }, reset: () => { hot = -1; up.fill(false); draw(); },
        async solve(fast) { for (let i = 0; i < 4; i++) if (up[i] !== want[i]) { up[i] = want[i]; draw(); if (!fast) { G.sfx('pop'); await m.nap(700); } } }, wrong() { want.forEach((x, i) => { up[i] = x; }); if (Math.random() < .5) up[want.lastIndexOf(true)] = false; else up[want.indexOf(false)] = true; draw(); },
        ask: () => { asked = true; tick(up.some(Boolean)); return m.say([P.cap, s.t]); }, explain: r => [why(r - 1), s.t], brief: r => why(r - 1), after: async () => { used.push({ id: s.see, t: s.t, art: s.art, say: s.t, sent: true }); await Promise.all([pop(s.see), m.say([P.first, P.name])]); } });
    };

    // ---------- viết thư
    { const w = m.say(P.may); bg(w); sheet.g.scale.y = .06; paper.draw(base); await mac.move(bx, 4, mz, 1, 0); mac.g.scale.setScalar(.5); bg(m.tween(700, u => mac.g.scale.setScalar(.5 + .5 * u))); await mac.move(bx, 0, mz, 700, 1); G.sfx('pop'); await roll(true); await w; free(); }
    if (L1) { const [a, b, c] = any(len(2), 3); await gapped(a, 0); await gapped(b, 1); await marks(3, true, [c]); await gapped(c, one([0, 1])); }
    else if (lv === 2) { const [a, b] = any(len(2).filter(w => w.sy[0][2]), 2), [c, d] = any(len(3), 2), e = one(len(2).filter(w => w !== a && w !== b)); await write(a, P.tone); await write(c); const f = one([b, d]); await marks(3, false, [e, f]); await write(f); await sheets(e); }
    else { const [p, q] = any(TWO, 2); const z = one([q, one(len(3))]); await fixing(one(len(2).filter(w => w.sy[0][2] && w.id !== 'co2')), P.undo); await write(p); await marks(4, false, [z]); await capital(one(SEN)); await fixing(z); }

    // ---------- gấp thư, lái xe tới nhà bà
    hold(); m.shot({ x: bx, z: bz + 5, y: 2.4, yaw: 0, dist: 18, pitch: .4 }); bg(roll(false)); const env = m.prop(envelope, bx, 3, mz, { shadow: false, s: 1.6 }); await env.move(L.x, 2.6, L.z, 900, 2.4); env.remove(); free();
    m.carry({ build: envelope }); await m.ride('buggy', { say: P.car }); await m.go({ x: hx - 12.5, z: hz + 20.6 }, { say: P.wait, icon: '✉️', r: 5.5 }); await m.say(P.off); m.unride();

    // ---------- hòm thư nào ghi đúng chữ
    const bc = G.shuffle(['#ff5d6c', '#4db8f0', '#ffb52e']), boxes = [{ ok: true, t: BA.t, c: bc[0] }, ...BOX[lv].map((l, i) => { const b = one(l); return { ok: false, b, t: bent(BA, b), c: bc[i + 1] }; })].map(o => ({ ...o, y: .1, build: p => { p.cyl(0, 0, -1.6, .22, 1.8, '#a06a3c', { seg: 8 }); p.box(0, 1.7, -1.6, 3.3, 1.85, 1.3, o.c); p.cyl(-1.65, 3.55, -1.6, .65, 3.3, o.c, { rz: -PI / 2, seg: 16 }); p.box(0, 3.62, -.93, 2, .2, .06, INK); p.box(1.8, 2.9, -1.6, .12, 1.3, .14, '#ffd23f'); p.box(1.8, 3.8, -1.35, .12, .5, .6, '#ffd23f'); } })); let on = false; const off = beside(2.9, -1.6, hz + 9);
    await m.choose({ key: 'hom-ba', label: 'Tìm hòm thư có chữ bà', at: 'home', gap: 5.8, shot: { dist: 15.5 }, options: boxes, ask: () => { if (!on) { on = true; boxes.forEach(o => word(o, o.t, 1.82, CREAM, -.9)); } return m.say([P.box, BA.say]); },
      explain: ({ b }) => [b.tone != null ? gotT(b.tone) : got(b.x), BA.say], brief: ({ b }) => (b.tone != null ? needT('h') : need(BA.sy[0][0][b.i])), after: async o => { m.carry(null); const s = padOf(o), e = m.prop(envelope, L.x, 2.4, L.z, { shadow: false }); await e.move(s.x, 3.3, s.z - 1.2, 700, 1.6); e.remove(); G.sfx('star'); } }); off();

    // ---------- bà mở thư: dấu nặng trốn trong đó, mọi thứ đã viết nhảy ra sân
    hold(); const nb = C.who('nhome'), zz = hz + 4.6; m.clean(() => { if (nb && nb.home) { nb.x = nb.home.x; nb.z = nb.home.z; nb.yaw = nb.home.yaw; } }); await m.walk(hx + 4.6, hz + 9.6); L.yaw = -.4; m.shot({ x: hx, z: hz + 6, y: 2.9, yaw: 0, dist: 16.5, pitch: .3 });
    const big = plate(8, 5, 100), stand = m.prop(p => { for (const s of [-1, 1]) p.box(s * 3.6, 0, 0, .3, 1.2, .3, '#a06a3c'); p.box(0, .75, -.12, 8.5, 5.5, .2, '#ff8fb0'); }, hx, 0, zz - 2.6, { shadow: false }); big.g.position.set(0, 1, .02); stand.g.add(big.g); stand.g.scale.setScalar(.05);
    let ln = 0, cl = 0; const spot = used.map(u => { if (u.sent && cl) { ln++; cl = 0; } const q = { x: 30 + cl * 385, y: 212 + ln * 126, w: u.sent ? 740 : 372 }; if (u.sent || cl) { ln++; cl = 0; } else cl = 1; return q; });      // hai từ một dòng, câu thì cả dòng
    const letter = k => big.draw((c, w, h) => { c.fillStyle = '#fff8e2'; c.fillRect(0, 0, w, h); c.fillStyle = '#cfe3f7'; for (let i = 0; i < 4; i++) c.fillRect(0, 108 + i * 126, w, 3); text(c, 'Bà ơi,', 150, 84, 76, '#2f6fe0'); used.forEach((u, i) => { const { x, y, w: a } = spot[i]; if (i === k) { c.fillStyle = '#ffe27a'; c.fillRect(x - 14, y - 78, a, 104); } art(c, u.art, x + 44, y - 26, 74); let s = 84; c.font = FONT(s); while (c.measureText(u.t).width > a - 112) c.font = FONT(s -= 3); c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; ink(c, u.t, x + 98, y, s); }); }); letter(-1);
    G.sfx('star'); await Promise.all([m.tween(700, u => stand.g.scale.setScalar(.05 + .95 * u)), nb ? m.npcTo('nhome', hx - 3.6, hz + 8.8) : null]); if (nb) nb.yaw = .5;
    const gz = m.prop(guy('z'), hx, 2, zz - 2.4, { shadow: false }); G.sfx('pop'); const ac = m.say([P.achoo, P.stow], 'dau'); bg(ac); await gz.move(hx + 1.2, 0, hz + 9.4, 900, 2.6); bg(gz.move(hx + 1.2, 0, hz + 9.4, 600, 1)); await ac;
    const say = t => m.say(t, 'nhome'); await say(P.read); const xs = [-6.4, 6.4, -8.8, 8.8, -11, 11];
    for (let i = 0; i < used.length; i++) { letter(i); const t = thing(used[i].id, hx, 3, zz - 2, { s: 1.15 }); G.sfx('star'); await Promise.all([t.move(hx + xs[i], 0, hz + 4.4 + (i >> 1) * .9, 800, 2.4), say(used[i].say)]); } letter(-1);
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { const a = m.prop(p => { for (const s of [-1, 1]) p.ball(s * .2, .3, 0, .27, '#ff5d7a', { seg: 8, sz: .6 }); p.cone(0, .22, 0, .42, .62, '#ff5d7a', { seg: 8, rx: PI, }); }, hx - 5.6 + (i % 3 - 1) * .8, 2.6, hz + 8.6, { shadow: false }); bg(a.move(hx - 8 + i * 2.3, 5.2 + (i % 3) * .8, hz + 5.5, 1500 + i * 120, 1.2)); });
    G.sfx('win'); if (nb) nb.anim = 'cheer'; bg(m.play('cheer', 1800)); bg(gz.move(hx + 1.2, 0, hz + 9.4, 900, 1.3)); await say(P.end);
  }

  C.mission({ id: 'c_ngheviet', thay: 'q_ngheviet', kid: 'bum', area: 'tv', skill: 'tv.ngheviet', title: 'Máy chữ khổng lồ', icon: '✉️', giver: 'nschool', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, mình cùng viết thư cho bà nhé!`, end: '', steps,
    lines: () => [...Object.values(P), ...W.map(w => w.say), ...SEN.map(s => s.t), ...ALL.map(got), ...NEED.map(need), ...['', ...TK].flatMap(t => [gotT(t), needT(t)])] });
})();


// Nhiệm vụ "Đoán Rồi Thả" ngoài bãi biển (thay trò cũ noichim): bé là nhà khoa học biển, có chậu kính khổng lồ trên cát. Mang món đồ tới phía Nổi hay phía Chìm để đoán, rồi món ấy rơi tõm thật.
// Bất ngờ: "viên đá" to tròn tự nhảy vào chậu rồi… nổi! Đá đặc phải chìm, nên đó là hải cẩu con cuộn tròn ngủ trưa. Kết: ghép bè (mức 3: nặn thuyền đất) chở bạn Vịt đi trên nước Bến Cảng, hải cẩu con kéo.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', sin = Math.sin, cos = Math.cos, P0 = C.player;
  const pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const noise = (...a) => { if (!G.MUTE && G.BK && G.BK.noise) G.BK.noise(...a); }, note = (...a) => { if (!G.MUTE && G.BK && G.BK.note) G.BK.note(...a); }, quiet = p => { Promise.resolve(p).catch(() => {}); };

  // ---------- món đồ. n tên, f nổi, mat làm bằng gì, w 1 nặng 0 nhẹ (như trò cũ); d phần chìm dưới mặt nước khi nổi; a vẽ quanh gốc, đáy ở y = 0
  const WD = '#dca468', WD2 = '#b9804a', MT = '#c3cbd9', MT2 = '#8b95ab';
  const spoon = (c, c2) => p => { p.ball(-.5, .16, 0, .36, c, { seg: 12, sy: .42, sz: .8 }); p.ball(-.5, .25, 0, .25, c2, { seg: 10, sy: .3, sz: .8, flat: 1 }); p.cyl(-.25, .18, 0, .085, 1.15, c, { seg: 8, rz: -PI / 2 }); p.ball(.9, .18, 0, .13, c, { seg: 8, sy: .7 }); };
  const leafy = (c, c2, n) => p => { p.ball(0, .1, 0, .8, c, { seg: 14, sy: .1, sz: .5 }); p.box(.05, .16, 0, 1.9, .05, .06, c2, { flat: 1 }); for (let i = 0; i < n; i++) for (const s of [-1, 1]) p.box(-.45 + i * .9 / (n - 1), .165, s * .17, .3, .035, .045, c2, { ry: s * .8, flat: 1 }); };
  const rock = (c, c2, r, sy) => p => { p.ball(0, r * sy * .95, 0, r, c, { seg: 8, sy, sz: .85 }); p.ball(r * .45, r * sy * .7, .1, r * .62, c, { seg: 7, sy: sy * 1.05 }); p.ball(-r * .5, r * sy * .6, -.05, r * .55, c, { seg: 7, sy }); for (const [x, y, z] of [[-.3, 1.25, .62], [.3, .8, .8], [.05, 1.6, .4]]) p.ball(x * r, y * r * sy, z * r, r * .15, c2, { seg: 6, sy: .6, flat: 1 }); };
  const I = {
    bong: { n: 'Quả bóng', f: 1, mat: 'air', d: .2, a: p => { ['#ff5d5d', '#ffffff', '#3fa7ff', '#ffffff', '#ffd23f', '#ffffff'].forEach((c, i) => p.raw(new p.T.SphereGeometry(1, 4, 9, i * PI / 3, PI / 3), 0, .62, 0, .62, .62, .62, c, { flat: 1, rx: .5, rz: .3 })); } },
    vit: { n: 'Con vịt đồ chơi', f: 1, mat: 'air', d: .22, a: p => { p.ball(0, .4, 0, .6, '#ffd23f', { seg: 12, sy: .66, sz: .75 }); p.cone(-.5, .45, 0, .2, .5, '#ffd23f', { seg: 7, rz: .9 }); p.ball(.38, .95, 0, .35, '#ffd23f', { seg: 12 }); p.ball(.75, .9, 0, .17, '#ff8a3c', { seg: 8, sy: .45 }); for (const s of [-1, 1]) { p.ball(.52, 1.04, s * .27, .065, INK, { seg: 6 }); p.ball(-.05, .5, s * .4, .28, '#ffb800', { seg: 8, sy: .6, sz: .3 }); } } },
    la: { n: 'Chiếc lá', f: 1, w: 0, d: .06, a: leafy('#5fc043', '#2f7d2b', 4) },
    long: { n: 'Chiếc lông vũ', f: 1, w: 0, d: .06, a: leafy('#bfe6ff', '#4a7fb5', 6) },
    tao: { n: 'Quả táo', f: 1, mat: 'fruit', d: .72, a: p => { p.ball(0, .5, 0, .55, '#e8403a', { seg: 14, sy: .9 }); p.ball(-.2, .72, .36, .1, '#ffb3a8', { seg: 6 }); p.cyl(0, .92, 0, .045, .32, '#6b4a35', { seg: 5, rz: -.2 }); p.ball(.26, 1.12, 0, .22, '#6cc644', { seg: 7, sy: .35, sz: .6 }); } },
    que: { n: 'Que gỗ', f: 1, mat: 'go', w: 0, d: .13, a: p => { p.cyl(-.85, .13, 0, .13, 1.7, '#e8b877', { seg: 8, rz: -PI / 2 }); for (const s of [-1, 1]) p.ball(s * .85, .13, 0, .13, WD, { seg: 8 }); for (const x of [-.4, .15, .5]) p.box(x, .25, .02, .3, .02, .04, WD2, { flat: 1 }); } },
    thiago: { n: 'Thìa gỗ', f: 1, mat: 'go', d: .16, a: spoon(WD, WD2) },
    khoi: { n: 'Khối gỗ', f: 1, mat: 'go', d: .55, a: p => { p.soft(0, 0, 0, 1.05, 1.05, 1.05, '#e9b975', { b: .07 }); for (const y of [.22, .5, .78]) p.box(0, y, .53, .8, .045, .02, WD2, { flat: 1, rz: y === .5 ? .06 : -.05 }); for (const z of [-.25, .1, .33]) p.box(0, 1.045, z, .8, .02, .045, WD2, { flat: 1 }); } },
    khuc: { n: 'Khúc gỗ to', f: 1, mat: 'go', w: 1, d: .6, a: p => { p.cyl(-1, .56, 0, .56, 2, '#a5683a', { seg: 12, rz: -PI / 2 }); for (const s of [-1, 1]) { p.cyl(s * 1.01 - .015, .56, 0, .47, .03, '#f0c283', { seg: 12, rz: -PI / 2, flat: 1 }); p.cyl(s * 1.03 - .015, .56, 0, .24, .03, WD2, { seg: 10, rz: -PI / 2, flat: 1 }); } for (const [x, a] of [[-.4, .5], [.3, .9], [.1, .1]]) p.box(x, .56 + sin(a) * .54, cos(a) * .54, .8, .04, .05, '#6f4122', { flat: 1 }); p.cyl(.35, .95, .1, .13, .3, '#a5683a', { seg: 7, top: '#f0c283' }); } },
    dua: { n: 'Quả dưa hấu', f: 1, mat: 'fruit', w: 1, d: 1.05, a: p => { for (let i = 0; i < 12; i++) p.raw(new p.T.SphereGeometry(1, 2, 9, i * PI / 6, PI / 6), 0, .74, 0, .74, 1, .74, i % 2 ? '#1f6b2c' : '#5cbf52', { rz: PI / 2 - .12, flat: 1 }); p.cyl(-1, .84, 0, .05, .25, '#6b8f3a', { seg: 5, rz: .9 }); } },
    bi: { n: 'Quả bí ngô', f: 1, mat: 'fruit', w: 1, d: .7, a: p => { for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * .42, .66, sin(i * PI / 4) * .42, .5, i % 2 ? '#ff9a3c' : '#ffae55', { seg: 8, sy: 1.25 }); p.cyl(0, 1.2, 0, .12, .38, '#4f9a3c', { seg: 6, rz: .2 }); } },
    nap: { n: 'Nắp chai nhựa', f: 1, mat: 'nhua', w: 0, d: .24, a: p => { p.cyl(0, 0, 0, .5, .36, '#2f8fe6', { seg: 14, top: '#7cc4ff' }); for (let i = 0; i < 14; i++) p.box(cos(i * PI / 7) * .5, .02, sin(i * PI / 7) * .5, .07, .3, .07, '#1c6fc0', { ry: -i * PI / 7 }); p.disc(0, 0, .36, '#b9e0ff', .39, { seg: 14 }); } },
    chai: { n: 'Chai nhựa rỗng', f: 1, mat: 'air', d: .22, a: p => { const o = { seg: 12, rz: -PI / 2 }; p.cyl(-.95, .36, 0, .36, 1.2, '#c9efff', o); p.cyl(.25, .36, 0, .36, .32, '#e4f8ff', { ...o, r2: .14 }); p.cyl(.57, .36, 0, .14, .18, '#c9efff', o); p.cyl(.72, .36, 0, .19, .2, '#ff5d5d', o); p.cyl(-.62, .36, 0, .375, .55, '#58c43a', o); p.box(-.35, .72, .06, .9, .03, .07, '#ffffff', { flat: 1 }); } },
    da: { n: 'Viên đá', mat: 'da', a: rock('#a7a9b8', '#d5d7e2', .62, .75) },
    tang: { n: 'Tảng đá to', mat: 'da', w: 1, a: rock('#8f92a6', '#b9bccb', 1.02, .9) },
    soi: { n: 'Viên sỏi nhỏ', mat: 'da', w: 0, a: p => { p.ball(0, .2, 0, .36, '#c9b9a6', { seg: 10, sy: .58, sz: .8 }); p.ball(-.1, .36, .1, .09, '#ffffff', { seg: 6, sy: .4, flat: 1 }); } },
    khoa: { n: 'Chìa khoá', mat: 'kl', a: p => { p.ring(-.55, .16, 0, .32, .12, MT, { seg: 14, rx: PI / 2 - .35 }); p.box(.3, .08, 0, 1.25, .16, .18, MT); for (const [x, l] of [[.55, .3], [.82, .4]]) p.box(x, .08, .22, .16, .16, l, MT2); } },
    xu: { n: 'Đồng xu', mat: 'kl', w: 0, a: p => { const o = { rx: .75, seg: 18 }; p.cyl(0, .3, -.03, .42, .1, '#f3bd3c', o); p.cyl(0, .36, .02, .3, .06, '#ffdc73', { ...o, flat: 1 }); p.box(0, .33, .1, .09, .05, .28, '#b97f12', { rx: .75, flat: 1 }); } },
    thia: { n: 'Thìa kim loại', mat: 'kl', a: spoon(MT, '#eef2f8') },
    kep: { n: 'Kẹp giấy', mat: 'kl', w: 0, a: p => { const b = (x, z, l) => p.cyl(x, .1, z, .055, l, MT2, { seg: 6, rz: -PI / 2 }); b(-.5, .3, 1); b(-.5, -.3, .95); b(-.3, .12, .75); for (let i = 0; i <= 8; i++) { const a = PI / 2 + i * PI / 8; p.ball(-.5 + cos(a) * .3, .1, sin(a) * .3, .06, MT2, { seg: 5 }); p.ball(.45 - cos(a) * .21, .1, -.09 + sin(a) * .21, .06, MT2, { seg: 5 }); } } },
    oc: { n: 'Con ốc sắt', mat: 'kl', w: 0, a: p => { const o = { rx: .6 }; p.cyl(0, .16, -.05, .46, .28, '#aab3c6', { ...o, seg: 6 }); p.cyl(0, .4, .11, .24, .03, '#4b5470', { ...o, seg: 12, flat: 1 }); } },
    ta: { n: 'Quả tạ sắt', mat: 'kl', w: 1, a: p => { p.cyl(0, 0, 0, .95, 1.05, '#5f6884', { r2: .62, seg: 14 }); p.cyl(0, 1.03, 0, .62, .1, '#7d86a0', { seg: 14 }); p.ring(0, 1.35, 0, .34, .11, '#7d86a0', { seg: 14 }); p.box(0, .35, .86, .7, .4, .05, '#aab3c6', { rx: -.3, flat: 1 }); } },
  };
  const NANG = ['dua', 'khuc', 'bi'], NHE = ['kep', 'xu', 'soi', 'oc'], TO = ['tang', 'ta'];             // nặng mà nổi, nhẹ mà chìm, nặng và chìm
  const KB = { shadow: false }, SZ = 1.35, ids = Object.keys(I), fl = k => (I[k].f ? 1 : 0), draw = (k, s = 1) => p => p.at(0, 0, 0, 0, () => I[k].a(p), s * SZ * (/^(xu|soi|kep|oc|nap)$/.test(k) ? 1.35 : 1));

  const tren = (p, k) => p.at(0, .16, 0, 0, () => draw(k)(p));                         // món đặt trên bệ

  // ---------- đất nặn: ball cục tròn, roll khúc dài, không thì tấm phẳng; l, r: dựng thành bên trái, bên phải
  const CL = '#ff8a5c', CL2 = '#ffa57f', clay = (o, s = 1) => p => p.at(0, 0, 0, 0, () => {
    if (o.ball) { p.ball(0, .95, 0, .98, CL, { seg: 16, sy: .96 }); p.ball(-.35, 1.45, .62, .2, '#ffc4a8', { seg: 8, sy: .6, flat: 1 }); return; }
    if (o.roll) { p.cyl(-1.2, .5, 0, .5, 2.4, CL, { seg: 14, rz: -PI / 2 }); for (const e of [-1, 1]) p.ball(e * 1.2, .5, 0, .5, CL, { seg: 12 }); return; }
    // tấm hình lá nhọn hai đầu; mỗi nửa thành là một nửa vỏ thuyền: mặt ngoài, mặt trong, vành
    const thon = g => { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const z = a.getZ(i); a.setZ(i, z * Math.sqrt(Math.abs(z))); } g.computeVertexNormals(); return g; }, nua = e => thon(new p.T.CylinderGeometry(1, .84, 1, 14, 1, true, e > 0 ? 0 : PI, PI).translate(0, .5, 0));
    p.raw(thon(new p.T.CylinderGeometry(1, 1, 1, 28).translate(0, .5, 0)), 0, 0, 0, 1.75, .34, 1.2, CL, { top: CL2 });
    for (const e of [o.l && -1, o.r && 1]) if (e) { p.raw(nua(e), 0, .06, 0, 1.98, 1.05, 1.38, CL); p.raw(nua(-e), 0, .06, 0, -1.8, 1.05, 1.2, CL2); const q = range(9).map(i => { const a = -PI / 2 + i * PI / 8, z = sin(a); return new p.T.Vector3(e * cos(a) * 1.9, 1.1, z * Math.sqrt(Math.abs(z)) * 1.3); }); p.raw(new p.T.TubeGeometry(new p.T.CatmullRomCurve3(q), 16, .14, 6), 0, 0, 0, 1, 1, 1, CL2, { flat: 1 }); }
  }, s);

  // ---------- câu đọc. P, MAT chép nguyên văn trò cũ; T là câu mới
  const P = {
    guess: 'Con đoán xem, thả vào nước thì nổi hay chìm?', free: 'Đoán thử thôi, đoán sao cũng được.', same: 'Đúng như con đoán!', diff: 'Ồ, khác với mình đoán! Thế là mình biết thêm một điều.',
    f: 'nổi trên mặt nước.', s: 'chìm xuống đáy.', now: 'đang nổi hay đã chìm?', isF: 'Nổi là ở trên mặt nước.', isS: 'Chìm là xuống tận đáy.', look: 'Con nhìn vào chậu nhé.', whoF: 'Món nào đang nổi trên mặt nước?',
    sort: 'Món nổi vào rổ Nổi, món chìm vào rổ Chìm nhé.', bath2: 'Món nào chìm thì con chạm để vớt ra.', sinkIn: 'Còn món chìm trong chậu. Mình phải vớt ra.', floatOut: 'Còn món nổi chưa được vào chậu.',
    blind: 'Lần này con chọn trước, rồi mới được thả. Con chọn hết những món sẽ nổi nhé.', sinkB: 'Có món con chọn sẽ bị chìm.', floatB: 'Còn món nổi mà con chưa chọn.', likeF: 'Món nào khác cũng sẽ nổi như thế?', likeS: 'Món nào khác cũng sẽ chìm như thế?',
    rec: 'Con thả từng món, rồi chạm ô bên dưới để ghi nổi hay chìm.', recBad: 'Có ô ghi chưa đúng với chậu nước.', tab: 'Vịt ghi bảng kết quả, nhưng nhầm hai ô. Con tìm giúp Vịt nhé.', tabOk: 'Ô này Vịt ghi đúng rồi.',
    sign: 'Hình voi là nặng, hình kiến là nhẹ.', hv: 'rất nặng.', lt: 'rất nhẹ.', hf: 'Món nào nặng mà vẫn nổi?', ls: 'Món nào nhẹ mà vẫn chìm?', weigh: 'Nặng hay nhẹ thôi thì chưa đủ. Mình phải thả thử mới biết.',
    sayH: 'Vịt nói: Món nào nặng cũng chìm!', sayL: 'Vịt nói: Món nào nhẹ cũng nổi!', counter: 'Món nào cho thấy Vịt nói sai?', agree: 'Như vậy là giống lời Vịt nói.', notH: 'Nhưng Vịt đang nói về món nặng cơ.', notL: 'Nhưng Vịt đang nói về món nhẹ cơ.',
    clay: 'Cục đất nặn', shape: 'Vẫn chỗ đất đó, nặn kiểu nào thì sẽ nổi?', ball: 'Cục đất đặc thì chìm.', roll: 'Khúc đất này vẫn đặc, nên chìm.', flat: 'Tấm đất phẳng bị nước tràn lên trên, nên chìm.', leak: 'Một bên chưa có thành, nước tràn vào nên chìm.', boat: 'Thuyền có thành cao, bên trong chứa không khí, nên nổi.',
    mold: 'Con nặn cục đất này thành thuyền nổi để chở Vịt nhé. Con chạm vào mũi tên để nặn.', ride: 'Vịt lên thuyền rồi! Đổi hình dạng, đất nặn nổi được.', end: 'Mình đoán, mình thả, mình xem. Con đúng là nhà khoa học nhí!',
    ben: 'Gần nước, con luôn đi cùng người lớn nhé!',                                       // câu chào có sẵn của cô Na Na
  };
  const MAT = { go: 'Đồ gỗ này nổi được, vì gỗ nhẹ hơn nước.', kl: 'Đồ này làm bằng kim loại đặc, nên chìm.', da: 'Đá đặc và nặng hơn nước, nên chìm.', nhua: 'Đồ nhựa này nhẹ hơn nước, nên nổi.', air: 'Bên trong có nhiều không khí, nên nổi.', fruit: 'Trong quả có chứa không khí, nên nổi.' };
  const T = {
    mo: 'Bạn Vịt muốn đi thuyền. Mình tìm xem món nào nổi được nhé.', hai: 'Có hai món. Con tìm đủ nhé.', thieu: 'Còn món chưa ghi. Con ghi đủ nhé.',
    da1: 'Vịt lăn tới một viên đá tròn, to ơi là to!', da2: 'Ơ, viên đá tự nhảy tõm vào chậu!', da3: 'Đá đặc thì phải chìm chứ. Sao viên này lại nổi?', da4: 'Hi hi, tớ là hải cẩu con mà! Tớ cuộn tròn ngủ trưa đấy.', da5: 'Nổi được thì đâu phải đá đặc. Mình tìm ra rồi!',
    hich: 'Ào! Hải cẩu con hích kệ, mọi món rơi xuống chậu.', be: 'Vịt cần món nổi để ghép bè. Con thả thử từng món vào chậu nhé.', be2: 'Toàn món nổi! Mình buộc lại thành bè cho Vịt.',
    xe: 'Mình chở ra Bến Cảng cho Vịt nhé. Con lên xe nào!', tha: 'Con đứng trên bờ, bước vào ô sáng để thả xuống nhé.', len: 'Vịt lên bè rồi! Bè nổi, chân Vịt khô ráo.', keo: 'Hải cẩu con bơi tới, kéo Vịt đi chơi kìa!', tau: 'Tàu sắt to thế kia cũng nổi, vì lòng tàu chứa không khí.',
  };
  const res = k => [I[k].n, I[k].f ? P.f : P.s], why = k => (I[k].mat ? [I[k].n, MAT[I[k].mat]] : res(k)), gon = k => (I[k].mat ? MAT[I[k].mat] : res(k)), wt = k => [I[k].n, I[k].w ? P.hv : P.lt];

  // ---------- hình trên nhãn: chấm vàng ở mặt nước hoặc dưới đáy (như trò cũ)
  const S0 = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const mini = f => `<svg viewBox="0 0 100 100" style="width:104px;height:104px"><path d="M6 40H94V82Q94 94 82 94H18Q6 94 6 82z" fill="#7fd0ff"/><path d="M6 40q11-9 22 0t22 0 22 0 22 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M6 18V82Q6 94 18 94H82Q94 94 94 82V18" fill="none" ${S0}/><circle cx="50" cy="${f ? 34 : 77}" r="14" fill="#ffd23f" ${S0}/><path d="${f ? 'M80 76V54M71 63l9-10 9 10' : 'M80 50V74M71 65l9 10 9-10'}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const animal = w => `<span style="font-size:58px;line-height:1.1">${w ? '🐘' : '🐜'}</span>`;

  // ---------- vật trong cảnh
  // ống báo: ống nước đứng, quả bóng vàng nằm trên mặt nước (1), dưới đáy (0), chưa ghi (-1)
  const tube = v => p => { p.cyl(0, 0, 0, .62, .16, '#c98a4b', { seg: 14 }); p.cyl(0, .16, -.12, .44, 1.25, '#7fd0ff', { seg: 14, top: '#c4ecff', flat: 1 }); p.cyl(0, 1.41, -.12, .47, .07, '#ffffff', { seg: 14 }); if (v === 1) p.ball(0, 1.72, -.08, .36, '#ffd23f', { seg: 12 }); if (v === 0) p.ball(0, .46, .24, .34, '#ffd23f', { seg: 12 }); };
  const side = v => ({ v, html: mini(v) + `<small style="font-size:34px">${v ? 'Nổi' : 'Chìm'}</small>`, build: p => p.at(0, .15, -.75, 0, () => tube(v)(p)), y: 3.1 });
  const plate = c => p => { p.cyl(0, -.02, 0, 1.36, .14, INK, { seg: 22 }); p.cyl(0, .02, 0, 1.22, .15, c, { seg: 22, flat: 1 }); };          // bệ nhỏ trước từng cột nước
  const PC = ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff'];
  const duck = p => {
    p.ball(0, .55, 0, .52, '#ffe169', { seg: 13, sy: .95 }); p.cone(0, .55, -.4, .2, .5, '#ffe169', { seg: 7, rx: -1 }); p.ball(0, 1.3, .04, .46, '#ffe169', { seg: 14 }); p.ball(0, 1.2, .5, .2, '#ff9440', { seg: 9, sy: .4 });
    for (const s of [-1, 1]) { p.ball(s * .18, 1.4, .43, .075, INK, { seg: 7 }); p.ball(s * .2, 1.43, .49, .027, '#ffffff', { seg: 5 }); p.ball(s * .33, 1.22, .35, .09, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .5, .6, .02, .27, '#ffc93d', { seg: 8, sz: .8, sy: 1.1 }); p.ball(s * .2, .06, .16, .18, '#ff9440', { seg: 7, sy: .4, sz: 1.4 }); }
    p.ring(0, .93, .02, .36, .09, '#3f86e0', { rx: PI / 2, seg: 14 }); p.cone(.12, .66, .42, .17, .32, '#3f86e0', { seg: 4 }); p.cyl(0, 1.64, 0, .3, .16, '#ffffff', { seg: 12, r2: .4 }); p.cyl(0, 1.62, 0, .41, .06, '#3f86e0', { seg: 14 }); p.ball(0, 1.86, 0, .09, '#ff5d5d', { seg: 6 });
  };
  const FUR = '#a9b0c0', FUR2 = '#c9cfdb', SPOT = '#7f8799';
  const fakeRock = p => { p.ball(0, .92, 0, 1.12, FUR, { seg: 14, sy: .8, sz: .92, top: FUR2 }); p.ball(.62, .55, .2, .6, FUR, { seg: 10, sy: .8 }); p.ball(-.6, .5, .1, .58, FUR, { seg: 10, sy: .8 }); for (const [x, y, z, r] of [[-.45, 1.35, .68, .16], [.35, 1.5, .55, .2], [.1, 1, .98, .13], [.75, 1.05, .6, .14], [-.8, .9, .6, .12]]) p.ball(x, y, z, r, SPOT, { seg: 7, sz: .5, flat: 1 }); };
  // hải cẩu con: nằm sấp, ngẩng đầu, vây xoè, đuôi vểnh; đầu hướng +z
  const pup = p => {
    p.ball(0, .6, -.25, .82, FUR, { seg: 14, sy: .72, sz: 1.3, top: FUR2 }); p.ball(0, .5, .35, .62, '#eef1f6', { seg: 11, sy: .75 }); p.ball(0, 1.32, .55, .68, FUR2, { seg: 16, sy: .92 });
    for (const s of [-1, 1]) { p.ball(s * .27, 1.42, 1.1, .15, INK, { seg: 9 }); p.ball(s * .27 + .05, 1.49, 1.22, .055, '#ffffff', { seg: 5, flat: 1 }); p.ball(s * .15, 1.13, 1.14, .18, '#ffffff', { seg: 9, sy: .8, sz: .7 }); p.ball(s * .46, 1.16, .98, .11, '#ff9fb2', { seg: 7, sz: .5 }); for (let i = 0; i < 2; i++) p.cyl(s * .28, 1.1 - i * .09, 1.22, .014, .42, INK, { seg: 4, rz: -s * (1.4 + i * .25) }); p.ball(s * .85, .34, .3, .42, FUR, { seg: 9, sy: .28, sz: .6, ry: s * .5, rz: -s * .3 }); p.ball(s * .25, .72, -1.38, .36, FUR, { seg: 8, sy: .25, sz: 1.1, ry: -s * .6, rx: .5 }); }
    p.ball(0, 1.24, 1.25, .1, INK, { seg: 7, sy: .75 }); for (const [x, y, z, r] of [[-.35, 1.1, -.5, .15], [.38, 1.12, -.35, .18], [.05, 1.15, -.85, .13], [.3, 1.85, .4, .1]]) p.ball(x, y, z, r, SPOT, { seg: 7, sy: .5, flat: 1 });
  };
  const splash = p => { for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; p.ball(cos(a) * .7, (i % 3) * .28, sin(a) * .5, .17 - (i % 3) * .03, i % 2 ? '#ffffff' : '#c8f0ff', { seg: 5, flat: 1 }); } p.ball(0, .3, 0, .26, '#ffffff', { seg: 6, sy: 1.9, flat: 1 }); }, bubbles = p => { for (let i = 0; i < 7; i++) p.ball(sin(i * 2.4) * .4, i * .22, cos(i * 1.7) * .3, .07 + (i % 3) * .035, '#ffffff', { seg: 6, flat: 1 }); };
  const flagOn = (p, x, y, z, c) => { p.cyl(x, y, z, .05, 1.7, '#ffffff', { seg: 6 }); p.roof(x + .42, y + 1.35, z, .6, .85, .06, c, { rz: -PI / 2, flat: 1 }); };
  // bè: ván đặt trên chính những món nổi bé đã tìm ra
  const raft = L => p => { L.forEach((k, i) => p.at((i - (L.length - 1) / 2) * (L.length > 2 ? 1.25 : 1.7), .02, .25, PI / 2, () => I[k].a(p), .85)); for (let i = 0; i < 5; i++) p.soft(0, .92, -.95 + i * .47, 3.7, .16, .43, i % 2 ? WD : '#e9b975', { b: .05 }); for (const x of [-1.3, 1.3]) p.box(x, .96, 0, .14, .16, 2.42, '#fff3d6'); flagOn(p, -1.55, 1.05, -.7, '#ff5d7c'); };
  const boat = p => { clay({ l: 1, r: 1 })(p); flagOn(p, -1.1, .3, -.55, '#3fa9f5'); };

  const WW = 16, WDP = 3.2, HH = 3.7, WL = 2.95, FLR = .42, TZ = 1.6, SHELF = [3.95, -.75], ZP = 6.2;                     // chậu kính: rộng, sâu, cao, mực nước, đáy; hàng ô bé bước ở z = ZP
  const see = (r, op, front) => { r.g.traverse(o => { if (o.isMesh && o.material === C.mat()) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; o.material.depthWrite = false; o.renderOrder = front || 1; } }); return r; };
  let vat = null;                                                                      // vật cản của chậu, chỉ bật khi đang làm nhiệm vụ

  async function steps(m, lv) {
    const B = C.blocks.beach, bx = B.x, bz = B.z, AT = { x: bx, z: bz + ZP + 3.5 }, SH = { x: bx, z: bz + 4.9, y: 1.8, yaw: 0, dist: 20.6, pitch: .52 }, SHM = { x: 0, z: 4.9 - ZP - 3.5, y: 1.8, dist: 20.6, pitch: .52 };
    const loop = f => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
    const col = (i, n) => (i - (n - 1) / 2) * 3;

    // ---------- dựng chậu
    m.prop(p => {
      p.box(0, 0, 0, WW + .5, .3, WDP + .5, '#c98a4b'); p.box(0, .3, 0, WW, .1, WDP, '#f4dc9c', { flat: 1 }); for (const [x, z, c, r] of [[-6.8, .9, '#ff8a5c', .2], [4.6, 1, '#ffffff', .17], [1.5, -.9, '#c9b9a6', .22], [-2.1, 1.1, '#ffffff', .15], [6.9, -.6, '#c9b9a6', .2]]) p.ball(x, .42, z, r, c, { seg: 7, sy: .5 });
      for (const x of [-1, 1]) for (const z of [-1, 1]) p.box(x * WW / 2, .3, z * WDP / 2, .2, HH - .3, .2, '#ffffff'); for (const z of [-1, 1]) p.box(0, HH, z * WDP / 2, WW + .3, .16, .22, '#ffffff'); for (const x of [-1, 1]) p.box(x * WW / 2, HH, 0, .22, .16, WDP, '#ffffff');
      p.box(0, .4, -WDP / 2, WW, HH - .4, .06, '#d3f1fc', { flat: 1 }); p.box(0, .4, -WDP / 2 + .04, WW, WL - .4, .06, '#7fd3f7', { flat: 1, top: '#a8e4fb' }); p.box(0, SHELF[0] - .16, SHELF[1], WW - .6, .16, 1.5, '#dca468'); for (const x of [-7.4, 0, 7.4]) p.box(x, 0, SHELF[1] - .3, .24, SHELF[0] - .1, .24, '#a86c3a');
    }, bx, 0, bz + TZ, KB);
    see(m.prop(p => { p.box(0, .38, 0, WW - .1, WL - .38, WDP - .1, '#3fb2f5', { flat: 1 }); }, bx, 0, bz + TZ, KB), .24, 2);
    see(m.prop(p => { p.box(0, WL, 0, WW - .1, .04, WDP - .1, '#e4faff', { flat: 1 }); for (const x of [-7.2, -6.7]) p.box(x, .8, WDP / 2 + .03, .16, 1.8, .02, '#ffffff', { flat: 1 }); }, bx, 0, bz + TZ, KB), .5, 3);
    if (!vat) { vat = { x0: bx - WW / 2 - .3, x1: bx + WW / 2 + .3, z0: bz - 1.6, z1: bz + TZ + WDP / 2 + .3 }; C.addSolid(vat); } vat.off = false; C.unbake(); m.clean(() => { vat.off = true; C.unbake(); });

    // ---------- bắn nước, bọt khí (dùng lại)
    const pool = (b, n) => range(n).map(() => { const r = m.prop(b, bx, -9, bz, KB); r.t = -9; return r; }), SPL = pool(splash, 5), BUB = pool(bubbles, 3); let si = 0, bi = 0;
    const wet = (x, y, z, s = 1) => { const r = SPL[si++ % 5]; r.t = C.now; r.s = s; r.p = [x, y, z]; G.sfx('pop'); noise(.35, 1500, .1); }, bub = (x, z) => { const r = BUB[bi++ % 3]; r.t = C.now; r.p = [x, z]; };
    loop(t => {
      for (const r of SPL) { const u = (t - r.t) / .8; r.g.visible = u >= 0 && u < 1; if (r.g.visible) { r.g.position.set(...r.p); r.g.scale.set(r.s * (.5 + u * 1.2), Math.max(.01, r.s * sin(u * PI) * 1.7), r.s * (.5 + u * .7)); } }
      for (const r of BUB) { const u = (t - r.t) / 1.5; r.g.visible = u >= 0 && u < 1; if (r.g.visible) r.g.position.set(r.p[0], lerp(FLR + .5, WL - 1.2, u), r.p[1]); }
    });

    // ---------- món đồ trong chậu: mode shelf (trên kệ), f (nổi), s (chìm). Vị trí tính theo đồng hồ phố nên đổi giữa chừng không bị nhảy
    let items = [];
    const spot = e => (e.mode === 'shelf' ? [bx + e.x, SHELF[0] + .02, bz + TZ + SHELF[1]] : [bx + e.x, e.mode === 'f' ? WL - e.d : FLR, bz + TZ + .1]);
    loop(t => {
      for (const e of items) {
        const g = e.p.g, [x, y, z] = spot(e), dt = t - e.t; let r = 0;
        if (e.mode === 'shelf') { const u = clamp(dt / .6); g.position.set(lerp(e.a[0], x, u), .14 + lerp(e.a[1], y, u) + sin(u * PI) * 1 + (e.sel ? .35 + Math.abs(sin(t * 5)) * .25 : 0), lerp(e.a[2], z, u)); }
        else {
          const u = clamp(dt / .6), top = WL + .3; if (u < 1) g.position.set(lerp(e.a[0], x, u), .14 + lerp(e.a[1], top, u) + sin(u * PI) * 1.4, lerp(e.a[2], z, u));
          else { if (!e.wet) { e.wet = 1; wet(x, WL, z, e.big ? 1.5 : 1.05); if (e.mode === 's') bub(x, z); }
            const v = dt - .6; if (e.mode === 'f') { g.position.set(x, .14 + y + .02 + sin(t * 2.2 + e.x) * .07 + (top - y) * Math.exp(-v * 3.2) * cos(v * 7), z); r = sin(t * 1.7 + e.x) * .06; } else { const w = clamp(v / 1.5), k = w * (.35 + .65 * w); g.position.set(x + sin(w * 9) * .14 * (1 - w), .14 + lerp(top, y, k), z); r = sin(w * 9) * .2 * (1 - w); } }
        }
        g.rotation.z = r;
      }
    });
    const add = (k, x, from, b) => { const f = k ? !!I[k].f : false, e = { k, x, f, mode: 'shelf', d: k ? (I[k].d || 0) * SZ : .3, big: !k || I[k].w === 1, t: -9, a: [0, 0, 0] }; e.p = m.prop(b || draw(k), bx + x, 0, bz, KB); e.a = from || spot(e); e.p.g.position.set(e.a[0], e.a[1] + .14, e.a[2]); items.push(e); return e; };
    const mode = (e, v) => { const q = e.p.g.position; if (e.mode === v) return; e.a = [q.x, q.y - .14, q.z]; e.mode = v; e.wet = 0; e.t = C.now; };
    const drop = async (e, ms = 1500) => { mode(e, e.f ? 'f' : 's'); await m.nap(ms); }, del = e => { items = items.filter(x => x !== e); e.p.remove(); }, clear = () => { items.forEach(e => e.p.remove()); items = []; };
    const hand = (k, x, b) => { const e = add(k, x, [P0.x, 2.6, P0.z], b); e.t = C.now; return e; };       // từ tay bé
    const demo = async (k, x, say, b, f) => { const e = add(k, x, [bx + x, SHELF[0], bz + TZ], b); if (b) e.f = !!f; quiet(m.shot({ ...SH, x: bx + x * .5, z: bz + 3.4, dist: 15 })); await drop(e, 1600); await m.say(say); m.shot(SH); del(e); };

    // ---------- bạn Vịt, hải cẩu con đứng hai bên chậu
    const vit = m.prop(duck, bx - 10, 0, bz + 2.6, { s: 1.15, ry: .5 }); let cau = null, hop = 0; loop(t => { vit.g.position.y = .14 + Math.max(0, sin(t * 3)) * .08 + (t < hop ? Math.abs(sin(t * 9)) * .5 : 0); if (cau && cau.nhun) { cau.g.position.y = .14 + (t < hop ? Math.abs(sin(t * 8)) * .4 : 0); cau.g.rotation.z = sin(t * 2) * .05; } });
    const vui = () => { hop = C.now + 1.6; }, mo = () => { while (P0.frozen) C.freeze(false); };

    // ---------- ĐOÁN (không chấm): đội món đồ, đi tới phía Nổi hoặc phía Chìm. Trả lời xong món mới rơi
    let doan = 0;
    async function guess(ask, load) {
      const st = await m.stage({ at: AT, shot: SH }, { n: 2 }), S = [1, 0].map(v => m.station({ ...side(v) }, bx + (v ? -9.4 : 9.4), bz + ZP, v ? 1 : 7)); S.forEach(s => s.cls('off', true)); if (load) m.carry({ build: load });
      const list = [...ask, P.guess, ...(doan++ ? [] : [P.free])]; await Promise.all([st.back(), m.say(list)]); S.forEach(s => s.cls('off', false)); mo();
      const s = await m.step(() => S, { bot: l => one(l), nag: () => quiet(m.say(P.guess)) }); C.freeze(true); s.cls('ok', true); G.sfx('star'); C.pal.spot = { x: AT.x + 3.2, z: AT.z + 5.6 };
      return { v: s.o.v, async end(truth) { await m.say(s.o.v === truth ? P.same : P.diff); this.kill(); }, kill() { S.forEach(x => x.off || x.kill()); } };
    }
    const guessK = async (k, x, pre) => { const g = await guess(pre || [I[k].n], draw(k)); m.carry(null); const e = hand(k, x); await drop(e, 2000); vui(); await g.end(fl(k)); return e; };

    // ---------- các câu
    // mức 1: vừa thả xong, món đang nổi hay đã chìm
    const seeQ = async k => {
      clear(); await guessK(k, 0);
      await m.choose({ key: 'thay-' + k, label: `${I[k].n}: ${I[k].f ? 'nổi' : 'chìm'}`, at: AT, shot: SH, gap: 18.8, options: [1, 0].map(v => ({ ...side(v), ok: v === fl(k) })), ask: [I[k].n, P.now],
        explain: async o => { await m.say(o.v ? P.isF : P.isS); m.shot({ ...SH, z: bz + 3, dist: 13 }); await m.say([P.look, ...res(k)]); m.shot(SH); }, brief: () => m.say(res(k)), after: () => m.say(why(k)) });
    };
    // thả rồi ghi: bước vào ô lần đầu thì món rơi, bước tiếp thì bóng vàng trong ống báo lên hoặc xuống
    const recQ = async L => {
      clear(); const n = L.length, v = L.map(() => -1), E = L.map((k, i) => add(k, col(i, n))), D = [], pads = [], down = i => { if (E[i].mode === 'shelf') return drop(E[i], 1000); };
      const show = i => { if (D[i]) D[i].remove(); D[i] = m.prop(tube(v[i]), bx + E[i].x, 0, bz + ZP - 1.95, { shadow: false, s: 1.1 }); }, bad = () => L.findIndex((k, i) => v[i] !== fl(k)), set = (i, x) => { v[i] = x; show(i); };
      await m.make({ key: 'ghi-bang', label: 'Thả thử và ghi bảng kết quả', at: AT, shot: SHM, okAt: [8.4, 1.4],
        build: api => L.forEach((k, i) => { show(i); pads.push(api.pad(E[i].x, -3.5, '', async () => { if (E[i].mode === 'shelf') return down(i); set(i, v[i] === 1 ? 0 : 1); }, { pad: false, build: plate(PC[i]), r: 1.45 })); }),
        di: () => L.flatMap((k, i) => [...(E[i].mode === 'shelf' ? [pads[i]] : []), ...(v[i] === fl(k) ? [] : fl(k) || v[i] === 1 ? [pads[i]] : [pads[i], pads[i]])]),
        check: () => (v.includes(-1) ? 'thieu' : bad() < 0 || 'bad'), reset: () => L.forEach((k, i) => { if (v[i] !== fl(k)) set(i, -1); }), wrong: () => L.forEach((k, i) => { quiet(down(i)); set(i, i ? fl(k) : 1 - fl(k)); }),
        solve: async fast => { for (let i = 0; i < n; i++) { if (v[i] === fl(L[i])) continue; if (fast) quiet(down(i)); else { await down(i); await m.nap(500); } set(i, fl(L[i])); G.sfx('pop'); } },
        ask: P.rec, explain: async r => { if (r === 'thieu') return m.say(T.thieu); const i = bad(); m.shot({ ...SH, x: bx + E[i].x * .6, z: bz + 4, dist: 14 }); await m.say([P.recBad, ...res(L[i])]); m.shot(SH); }, brief: r => m.say(r === 'thieu' ? T.thieu : res(L[bad()])) });
      vui(); D.forEach(d => d.remove()); clear();
    };
    // mang từng món tới phía Nổi hoặc phía Chìm, tới nơi thì món rơi vào chậu thật
    const sortQ = async L => {
      clear(); let i = 0; const n = L.length;
      await m.sort({ key: 'xep-' + lv, label: 'Xếp món nổi và món chìm', at: AT, shot: SH, gap: 18.8, bins: [1, 0].map(v => ({ ...side(v), id: v })), items: L.map(k => ({ k, bin: fl(k), build: draw(k) })),
        ask: P.sort, show: it => m.say(I[it.k].n), explain: it => demo(it.k, col(i, n), gon(it.k)), brief: it => demo(it.k, col(i, n), []), placed: async it => { m.carry(null); const e = hand(it.k, col(i++, n)); await drop(e, e.f ? 1300 : 1800); } });
      vui(); clear();
    };
    // cột nước nào cũng có một ô phía trước; khung xáo chỗ nên món được đặt lúc ô dựng xong
    const cols = (L, more) => { let i = 0; const n = L.length; return { at: AT, shot: SH, spots: range(n).map(j => ({ x: bx + col(j, n), z: bz + ZP })), items: L.map(it => ({ ...it, pad: false, build: p => { const j = i++; it.e = add(it.k, col(j, n)); plate(PC[j])(p); if (more) more(it, j, n); } })).map((o, j) => Object.assign(o, { it: L[j] })) }; };
    // món nào đang nổi (thả hết một lượt)
    const duoQ = async L => {
      clear(); const D = L.map(k => ({ k, ok: !!I[k].f }));
      await m.collect({ key: 'doi-' + L.filter(fl).sort().join('-'), label: 'Tìm hai món đang nổi', ...cols(D), ask: async again => { if (!again) { cau.g.rotation.z = -.3; G.sfx('pop'); const w = m.say(T.hich); quiet(w); D.forEach(it => mode(it.e, it.ok ? 'f' : 's')); await w; await m.nap(900); } await m.say([P.whoF, T.hai]); },
        explain: o => m.say([...res(o.k), P.isF]), brief: o => m.say(res(o.k)), found: async o => { await m.say(res(o.k)); mode(o.it.e, 'shelf'); } });
      vui(); clear();
    };
    // Vịt ghi bảng, hai ống báo sai
    const tabQ = async L => {
      clear(); const bad = [one(L.filter(k => fl(k))), one(L.filter(k => !fl(k)))], D = L.map(k => ({ k, ok: bad.includes(k) })), mark = (it, v) => { if (it.t) it.t.remove(); it.t = m.prop(tube(v), bx + it.e.x, 0, bz + ZP - 1.95, { shadow: false, s: 1.1 }); }, test = async it => { if (it.e.mode === 'shelf') await drop(it.e, it.e.f ? 1400 : 1900); };
      await m.collect({ key: 'bang-nham', label: 'Tìm ô ghi sai trong bảng kết quả', ...cols(D, it => mark(it, it.ok ? 1 - fl(it.k) : fl(it.k))), ask: P.tab, explain: async o => { await test(o.it); await m.say([...res(o.k), P.tabOk]); }, brief: P.tabOk, found: async o => { await test(o.it); mark(o.it, fl(o.k)); G.sfx('star'); await m.say(lv > 2 ? res(o.k) : why(o.k)); } });
      vui(); D.forEach(it => it.t.remove()); clear();
    };
    // đoán một món, rồi suy ra món khác cùng chất liệu
    const matQ = async (k, same, diff) => {
      clear(); await guessK(k, -3); const f = fl(k); await m.say(MAT[I[k].mat]);
      await m.choose({ key: 'giong-' + k, label: `Cùng ${f ? 'nổi' : 'chìm'} như ${I[k].n.toLowerCase()}`, skill: 'kh.vatlieu', at: AT, shot: SH, gap: 5.4, options: [same, ...diff].map(x => ({ k: x, ok: x === same, build: p => tren(p, x) })),
        ask: f ? P.likeF : P.likeS, explain: o => demo(o.k, 3, why(o.k)), brief: o => m.say(gon(o.k)), after: async () => { const e = hand(same, 3); await drop(e, 1700); vui(); await m.say(gon(same)); } });
    };
    // nặng mà nổi, nhẹ mà chìm
    const weightQ = async heavy => {
      clear(); const a = one(NANG), b = one(NHE), d = heavy ? one(TO) : one(['la', 'long', 'nap']), good = heavy ? a : b, first = one([a, b]), L = G.shuffle([a, b, d]), X = k => (L.indexOf(k) - 1) * 4, O = L.filter(k => k !== first), E = O.map(k => add(k, X(k)));
      await guessK(first, X(first), wt(first)); for (const e of E) { quiet(drop(e)); await m.say(wt(e.k)); await m.nap(900); }
      await m.choose({ key: (heavy ? 'nang-noi-' : 'nhe-chim-') + good, label: `${I[good].n}: ${heavy ? 'nặng mà nổi' : 'nhẹ mà chìm'}`, at: AT, shot: SH, gap: 5.4, options: L.map(k => ({ k, ok: k === good, build: p => tren(p, k), html: animal(I[k].w), cls: 'item', y: 2.5 })),
        ask: [P.sign, heavy ? P.hf : P.ls], explain: o => m.say([...wt(o.k), ...res(o.k)]), brief: o => m.say(res(o.k)), after: () => m.say([...res(good), P.weigh]) });
    };
    // Vịt nói một luật sai, bé tìm hai món cãi lại được
    const counterQ = async heavy => {
      clear(); const L = [...pick(heavy ? NANG : NHE, 2).map(k => ({ k, ok: true })), { k: heavy ? one(TO) : one(['la', 'long', 'que']), ag: 1 }, { k: heavy ? one(['la', 'long', 'que']) : one(TO) }]; let i = 0;
      C.freeze(true); m.shot({ x: bx - 9.4, z: bz + 3.4, y: 1.6, yaw: .1, dist: 9, pitch: .28 }); hop = C.now + 2; await m.say(heavy ? P.sayH : P.sayL, 'vit'); m.shot(null);
      await m.collect({ key: (heavy ? 'cai-nang-' : 'cai-nhe-') + L[0].k, label: heavy ? 'Tìm món nặng mà nổi để sửa lời Vịt' : 'Tìm món nhẹ mà chìm để sửa lời Vịt', at: AT, shot: SH, spots: range(4).map(j => ({ x: bx + (j - 1.5) * 5, z: bz + ZP })), items: L.map(o => ({ ...o, pad: true, html: animal(I[o.k].w), y: 2.5, build: p => { o.x = (i++ - 1.5) * 4; tren(p, o.k); }, o })),
        ask: again => m.say(again ? [heavy ? P.sayH : P.sayL, P.counter, T.hai] : [P.counter, T.hai]), explain: o => demo(o.k, o.o.x, [...wt(o.k), ...res(o.k), o.ag ? P.agree : heavy ? P.notH : P.notL]), brief: o => m.say(o.ag ? P.agree : heavy ? P.notH : P.notL),
        found: async o => { const e = hand(o.k, o.o.x); await drop(e, 1700); await m.say(res(o.k)); } });
      vui(); clear();
    };
    // chọn món nổi. blind: chọn trước, vào ô tích mới thả. Không blind: thả thử từng món, món chìm thì vớt ra, xong thì ghép bè
    const bathQ = async (L, blind) => {
      clear(); L = G.shuffle(L); const n = L.length, E = L.map((k, i) => add(k, col(i, n))), pads = [], inn = e => (blind ? !!e.sel : e.mode !== 'shelf'), glow = [];
      const put = (e, v) => { if (inn(e) === v) return; if (blind) { e.sel = v; glow[E.indexOf(e)].g.visible = v; } else mode(e, v ? (e.f ? 'f' : 's') : 'shelf'); };
      const giai = async (r, lai) => { const e = E.find(x => (r === 'sink' ? inn(x) && !x.f : !inn(x) && x.f)); if (!lai) await m.say(r === 'sink' ? (blind ? P.sinkB : P.sinkIn) : blind ? P.floatB : P.floatOut); m.shot({ ...SH, x: bx + e.x * .5, z: bz + 3.4, dist: 15 }); if (e.mode === 'shelf') await drop(e, 1600); await m.say(why(e.k)); m.shot(SH); if (blind || e.f) mode(e, 'shelf'); };
      await m.make({ key: (blind ? 'chon-' : 'be-') + lv, label: blind ? 'Chọn trước các món sẽ nổi' : 'Thử và giữ lại món nổi để ghép bè', at: AT, shot: SHM, okAt: [8.4, 1.4],
        build: api => E.forEach((e, i) => { glow.push(m.prop(p => { p.cyl(0, .1, 0, 1.22, .1, '#ffd23f', { seg: 22, flat: 1 }); p.ball(0, .75, -.95, .3, '#ffd23f', { seg: 10 }); p.cyl(0, .1, -.95, .07, .5, '#ffffff', { seg: 6 }); }, bx + e.x, 0, bz + ZP, KB)); glow[i].g.visible = false; pads.push(api.pad(e.x, -3.5, '', async () => { put(e, !inn(e)); if (!blind) await m.nap(900); }, { pad: false, build: plate(PC[i]), r: 1.45 })); }),
        di: () => E.flatMap((e, i) => (inn(e) !== e.f ? [pads[i]] : [])), check: () => (E.some(e => inn(e) && !e.f) ? 'sink' : E.some(e => !inn(e) && e.f) ? 'float' : true),
        reset: () => E.forEach(e => { if (inn(e) && !e.f) put(e, false); }), wrong: () => E.forEach(e => put(e, !e.f)), solve: async fast => { for (const e of E) { put(e, e.f); if (!fast && e.f) { G.sfx('pop'); await m.nap(900); } } },
        ask: blind ? P.blind : [T.be, P.bath2], brief: r => giai(r, 1), explain: r => giai(r),
        after: async () => { if (blind) { for (const e of E) if (e.sel) { e.sel = false; quiet(drop(e)); await m.nap(350); } await m.nap(1200); await m.say(P.weigh); } } });
      vui(); glow.forEach(g => g.remove()); const ok = L.filter(fl); if (blind) { clear(); return ok; }
      // các món nổi bay khỏi chậu, chụm lại thành bè trên cát
      C.freeze(true); m.shot({ x: bx, z: bz + 8, y: 1.4, yaw: 0, dist: 12, pitch: .4 }); quiet(m.walk(bx + 3.6, bz + 10.5)); const F = E.filter(e => e.f).map((e, i) => { const q = e.p.g.position, r = m.prop(draw(e.k), q.x, q.y - .14, q.z, KB); return [r, r.move(bx + (i - (ok.length - 1) / 2) * 1.2, .4, bz + 8, 900, 2.5)]; }); clear();
      await Promise.all(F.map(f => f[1])); F.forEach(f => f[0].remove()); const be = m.prop(raft(ok), bx, 0, bz + 8, { sr: 2 }); G.sfx('win'); wet(bx, .4, bz + 8, 1.6); await m.say(T.be2); be.remove(); return ok;
    };
    // đất nặn: kiểu nào thì nổi
    const clayQ = async () => {
      clear(); const g = await guess([P.clay], clay({ ball: 1 }, .8)); m.carry(null); let e = hand(null, 0, clay({ ball: 1 })); await drop(e, 2100); await g.end(0); await m.say(P.ball);
      const bad = pick([{ ball: 1, w: 'ball' }, { roll: 1, w: 'roll' }, { w: 'flat' }, { l: 1, w: 'leak' }], 2);
      await m.choose({ key: 'dat-hinh', label: 'Đất nặn hình nào thì nổi', skill: 'kh.vatlieu', at: AT, shot: SH, gap: 5.8, options: [{ l: 1, r: 1, ok: true }, ...bad].map(o => ({ ...o, o, build: p => p.at(0, .16, 0, .15, () => clay(o, .85)(p)) })), ask: P.shape,
        explain: async o => { del(e); await demo(null, 0, P[o.w], clay(o.o), false); e = add(null, 0, null, clay({ ball: 1 })); e.mode = 's'; e.wet = 1; }, brief: o => m.say(P[o.w]), after: async () => { del(e); e = hand(null, 0, clay({ l: 1, r: 1 })); e.f = true; await drop(e, 1700); vui(); await m.say(P.boat); } });
    };
    const moldQ = async () => {
      clear(); let o = { ball: 1 }, w = null, A = [], e = null; const X = bx, Z = bz + 4.6, ban = m.prop(p => { p.cyl(0, 0, 0, 1, .4, '#a86c3a', { seg: 12 }); p.cyl(0, .4, 0, 2.1, .16, '#e9b975', { seg: 22 }); }, X, 0, Z, { sr: 2 });
      const hien = (s, v) => { s.off = !v; s.pad.g.visible = v; s.lab.hide = !v; }, ve = () => { if (w) w.remove(); w = m.prop(clay(o), X, .56, Z, KB); if (A.length) { hien(A[1], !!o.ball); hien(A[0], !o.ball); hien(A[2], !o.ball); [0, 2].forEach(i => { A[i].card.textContent = o[i ? 'r' : 'l'] ? '⬇' : '⬆'; }); } }, to = n => { o = { ...n }; ve(); };
      await m.make({ key: 'dat-thuyen', label: 'Nặn đất thành thuyền nổi', skill: 'kh.vatlieu', at: AT, shot: SHM, okAt: [8.4, 1.4],
        build: api => { A = [-4.6, 0, 4.6].map((x, i) => api.pad(x, i === 1 ? -.7 : -4.4, '⬇', async () => { if (i === 1) o = {}; else { const k = i ? 'r' : 'l'; o[k] = !o[k]; } ve(); await m.tween(260, u => { if (w) w.g.scale.set(1 + sin(u * PI) * .16, 1 - sin(u * PI) * .22, 1 + sin(u * PI) * .16); }); }, { y: 2.2 })); ve(); },
        di: () => (o.ball ? [A[1], A[0], A[2]] : [...(o.l ? [] : [A[0]]), ...(o.r ? [] : [A[2]])]), check: () => (o.ball ? 'ball' : o.l && o.r ? true : o.l || o.r ? 'leak' : 'flat'), reset: () => { if (e) { del(e); e = null; } ve(); }, wrong: () => to({ l: 1 }),
        solve: async fast => { for (const s of fast ? [{ l: 1, r: 1 }] : [{}, { l: 1 }, { l: 1, r: 1 }]) { to(s); if (!fast) { G.sfx('pop'); await m.nap(800); } } if (!fast) await m.say(P.boat); }, ask: [P.mold],
        explain: async r => { if (w) { w.remove(); w = null; } e = add(null, 0, [X, .6, Z], clay(o)); e.f = false; await drop(e, 2100); await m.say(P[r]); },
        after: async () => { w.remove(); w = null; e = add(null, 0, [X, .6, Z], clay(o)); e.f = true; m.shot({ ...SH, z: bz + 3, dist: 14 }); await drop(e, 1700); vui(); await m.say(P.boat); } });
      A.forEach(s => s.kill()); ban.remove(); clear();
    };

    // ---------- bất ngờ: "viên đá" nổi được
    const surprise = async () => {
      clear(); C.freeze(true); const x = bx, z = bz + 9.6; let r = m.prop(fakeRock, bx - 8.4, 0, bz + 4.6, { sr: 1.4 }); m.shot({ x: bx - 3, z: bz + 7, y: 1.6, yaw: 0, dist: 14, pitch: .42 }); quiet(m.walk(bx + 3, bz + 14)); const w = m.say(T.da1); quiet(w);
      await Promise.all([m.tween(1700, u => { r.g.rotation.z = -u * 2 * PI; }), r.move(x, 0, z - 2, 1700, .3), vit.move(bx - 3, 0, bz + 7.6, 1700, .3)]); r.g.rotation.z = 0; await w; doan = 1;
      const g = await guess([], null); quiet(vit.move(bx - 10, 0, bz + 2.6, 1500, .3)); await m.tween(700, u => { r.g.rotation.z = sin(u * 26) * .12; }); const t = m.say(T.da2); quiet(t); m.shot({ x: bx, z: bz + 3.6, y: 2.4, yaw: 0, dist: 13.5, pitch: .4 });
      await r.move(x, WL + .2, bz + TZ, 900, 2.6); wet(x, WL, bz + TZ, 2.2); await r.move(x, WL - 1.2, bz + TZ, 260); await r.move(x, WL - .62, bz + TZ, 500); let noi = r; loop(k => { if (noi) { noi.g.position.y = .14 + WL - .62 + sin(k * 2.2) * .1; noi.g.rotation.z = sin(k * 1.6) * .07; } }); await t; g.kill(); await m.say(T.da3);
      wet(x, WL - .3, bz + TZ, .9); noi = null; r.remove(); r = m.prop(pup, x, WL - .62, bz + TZ, KB); noi = r; G.sfx('win'); m.shot({ x: bx, z: bz + 3, y: 3, yaw: 0, dist: 9.5, pitch: .34 }); note(520, .25, 'triangle', .2, 780); m.play('cheer', 1200).catch(() => {}); await m.say(T.da4, 'haicau'); await m.say(T.da5);
      noi = null; r.g.rotation.z = 0; await r.move(bx + 10.2, 0, bz + 2.6, 900, 2.4); r.g.rotation.y = -.5; r.nhun = 1; cau = r; G.sfx('pop'); m.shot(null);
    };

    // ---------- chặng cuối: chở ra Bến Cảng, thả xuống nước thật
    const voyage = async (thuyen, L) => {
      const Q = C.blocks.port, x0 = Q.x + 2.9, wz = Q.z - 5.8, Y = L ? -.2 : -.12, seat = L ? 1.12 : .36;
      // thả giữa hai trụ neo; thuyền thúng và đàn vịt bơi của phố nhường chỗ, xong việc thì trả lại
      const thung = ((C.toys.port2 || {}).parts || [])[0], dan = ((C.thuvat || {}).fam || []).find(f => Math.abs(f.x - Q.x) < 9 && Math.abs(f.z - Q.z) < 17), dx = dan && dan.x; if (thung) thung.g.visible = false; if (dan) dan.x = Q.x - 11; m.clean(() => { if (thung) thung.g.visible = true; if (dan) dan.x = dx; });
      m.shot(null); mo(); m.carry(null); await m.ride('buggy', { say: T.xe }); m.carry({ build: p => p.at(0, 0, 0, 0, () => thuyen(p), .62) }); await m.go({ x: Q.x - 4, z: Q.z + 20.6 }, { icon: '⛵', r: 5.5 }); m.unride();
      await m.go({ x: Q.x - 1.2, z: Q.z + 7 }, { icon: '⛵', r: 2.5 }); C.freeze(true); C.pal.spot = { x: x0 + 3, z: Q.z + 1 }; const V = m.prop(duck, x0 - 3.6, 0, Q.z - .2, { ry: .4 }), cam = { x: x0 - .8, z: Q.z - 3.4, y: 1.2, yaw: 0, dist: 14, pitch: .72 }; m.shot(cam); vit.g.visible = false; cau.g.visible = false;
      await m.say(P.ben, 'nport'); const s = m.station({ html: '⛵', color: '#ffd23f', cls: 'item', y: 2.6 }, x0, Q.z, 2); const w = m.say(T.tha); s.cls('glow', true); await w; mo(); await m.step(() => [s], { bot: l => l[0], nag: () => quiet(m.say(T.tha)) }); C.freeze(true); P0.yaw = PI; s.kill(); m.carry(null);
      const b = m.prop(thuyen, P0.x, 2.6, P0.z, KB); await b.move(x0, Y, wz, 1000, 2.2); wet(x0 - 1, .15, wz + .8, 1.4); wet(x0 + 1, .15, wz + .8, 1.4); const A = { x: x0, r: 0, rope: 0 }; m.shot({ x: x0 - 1, z: wz + 1.4, y: .9, yaw: 0, dist: 11.5, pitch: .8 });
      await V.move(x0 + .25, Y + seat, wz, 900, 2.4); G.sfx('star'); loop(t => { const y = Y + sin(t * 2) * .07, z = sin(t * 1.5) * .05; b.g.position.set(A.x, .14 + y, wz); b.g.rotation.z = z; V.g.position.set(A.x + .25, .14 + y + seat, wz); V.g.rotation.set(0, A.r, z); });
      await m.say(L ? T.len : P.ride);
      // hải cẩu con ngậm dây kéo, các món nổi nối đuôi thành đoàn
      const U = m.prop(pup, x0 - 3.5, -4, wz, { shadow: false, s: .85 }), rope = m.prop(p => p.cyl(0, 0, 0, .05, 1, '#fff3d6', { seg: 5, rz: -PI / 2 }), 0, -5, 0, KB); const S = { u: x0 - 3.5, y: -2.6 };
      loop(t => { U.g.position.set(S.u, S.y + sin(t * 3) * .07, wz); U.g.rotation.y = -1.1; const a = S.u + 1, c = A.x - 1.75; rope.g.visible = A.rope > 0; rope.g.position.set(a, .55, wz + .25); rope.g.scale.x = Math.max(.01, c - a); });
      G.sfx('pop'); const k = m.say(T.keo); quiet(k); wet(S.u, .2, wz, 1.4); await m.tween(1100, u => { S.y = lerp(-2.6, -.2, u); }); wet(S.u, .2, wz, 1.2); A.rope = 1; await k; note(98, 1.3, 'sawtooth', .1); note(147, 1.3, 'sawtooth', .07);                        // tàu Vui hú còi chào
      const n = C.who('nport'); if (n) n.anim = 'cheer'; C.pal.anim = 'cheer'; m.play('cheer', 3000).catch(() => {}); const go = m.tween(3400, u => { A.x = x0 - sin(u * 2 * PI) * .5; S.u = A.x - 3.5; A.r = sin(u * 2 * PI) * .4; }); quiet(go); if (!L) await m.say(T.tau); await go; C.pal.anim = null; G.sfx('win'); const bay = m.prop(p => range(9).forEach(i => p.ball(cos(i * 2.4) * (.5 + i * .16), (i % 3) * .7, sin(i * 2.4) * .8, .3, PC[i % 5], { seg: 9, sy: 1.2 })), A.x, 1, wz, KB); quiet(bay.move(A.x, 5.5, wz, 5000));
    };

    // ---------- lộ trình
    if (lv === 1) {
      const f = G.shuffle(['bong', 'vit', 'la', 'khoi']), s = G.shuffle(['da', 'khoa', 'thia', 'xu']), x = Math.random() < .5;
      await seeQ(x ? f[0] : s[0]); await recQ(G.shuffle([f[1], s[1], x ? s[0] : f[0]])); await sortQ([f[2], f[3], s[2], s[3]]); await surprise(); await duoQ([...pick(f, 2), ...pick(s, 2)]);
      const L = await bathQ([...pick(['khoi', 'bong', 'vit'], 2), ...pick(s, 2)]); await voyage(raft(L), L);
    } else if (lv === 2) {
      const wood = pick(['que', 'thiago', 'khoi'], 2), metal = pick(['khoa', 'thia', 'xu', 'oc'], 2), st = one(['da', 'soi']), pl = one(['nap', 'chai']);
      await matQ(wood[0], wood[1], [metal[0], st]); await matQ(metal[0], metal[1], [wood[1], pl]); await recQ(G.shuffle([one(['nap', 'chai']), one(['tao', 'khoi']), one(['da', 'soi']), one(['thia', 'khoa'])])); await surprise();
      await tabQ([...pick(['bong', 'vit', 'khoi', 'tao', 'chai'], 3), ...pick(['da', 'khoa', 'thia', 'ta'], 2)]); await sortQ([...pick(['que', 'thiago', 'nap', 'chai', 'tao'], 3), ...pick(['khoa', 'thia', 'soi', 'oc', 'da'], 2)]);
      const L = await bathQ([...pick(['khoi', 'thiago', 'chai', 'nap', 'tao', 'vit'], 3), ...pick(['khoa', 'oc', 'thia', 'da'], 2)]); await voyage(raft(L), L);
    } else {
      const h = Math.random() < .5; await weightQ(h); await counterQ(!h); await surprise();
      await tabQ([one(['dua', 'bi', 'khuc']), one(['nap', 'que', 'tao']), one(['kep', 'xu', 'oc']), one(TO), one(['thiago', 'chai'])]);
      await bathQ([...pick(NANG, 2), one(['long', 'nap']), one(['kep', 'xu', 'soi']), one(TO)], true); await clayQ(); await moldQ(); await voyage(boat, null);
    }
  }

  C.mission({ id: 'c_noichim', thay: 'q_noichim', kid: 'bum', area: 'kh', skill: 'kh.noichim', title: 'Đoán Rồi Thả', icon: '🛟', giver: 'nbeach', levels: 3, total: [5, 6, 6],
    story: (h, s) => [`${h} ơi, ${s} ơi! Chậu nước này có nhiều điều bất ngờ. Giúp mình thí nghiệm nhé!`, T.mo], end: P.end, steps,
    lines: () => [...Object.values(P), ...Object.values(MAT), ...Object.values(T), ...ids.map(k => I[k].n)] });
})();


// Nhiệm vụ của Bum: thợ xâu hạt và Sâu Hạt thích lắc mình (thay bài cũ "Chuỗi Hạt Quy Luật").
// Sâu có thân là chuỗi hạt. Cứ vui là lắc, lắc là rơi hạt: đội hạt về chỗ trống, đuổi hạt đang lăn, dẫn sâu ra phố nhặt hạt hình, xâu chuỗi số, rồi sâu cuộn thành bánh xe hạt chở bé lăn đi
(function () {
  const C = G.CITY, W = C.W, P = C.player, N = G.NUM, PI = Math.PI, hyp = Math.hypot, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CREAM = '#fff1d8', GOLD = '#f2b632', WOOD = '#c98a4b';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), uniq = a => [...new Set(a)];

  // ---------- kho câu của bài cũ
  const HEX = { 'đỏ': '#ee2f45', 'xanh': '#2f86f0', 'vàng': '#ffd11f', 'hồng': '#ff9ed0', 'tím': '#8a4fe8' }, COLORS = Object.keys(HEX), SHAPES = ['tròn', 'vuông', 'sao', 'tim'];
  const KINDS = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2] };
  const NUMQ = [[2, 2], [1, 2], [5, 5], [10, 2], [3, 1], [11, 1], [4, 2], [0, 5]];                    // [bắt đầu, bước]
  const mk = v => (typeof v === 'number' ? { t: 'num', v } : { t: SHAPES.includes(v) ? 'shape' : 'color', v }), same = (a, b) => !!a && !!b && a.v === b.v;
  // một quy luật bốc ngẫu nhiên: vs là các hạt khác nhau, thua là hạt không có trong quy luật
  const luat = (type, kind) => { const src = G.shuffle(type === 'color' ? COLORS : SHAPES), n = Math.max(...KINDS[kind]) + 1, vs = src.slice(0, n); return { kind, type, vs, thua: src.slice(n), unit: KINDS[kind].map(i => mk(vs[i])), id: `pattern:${kind}:${vs.join('-')}` }; };
  const chay = (u, n) => range(0, n - 1).map(i => u[i % u.length]);

  // ---------- lời. Phần T0 là nguyên văn bài cũ
  const nameOf = it => (it.t === 'num' ? N[it.v] : it.v), finalName = it => (it.t === 'num' ? 'số ' + N[it.v] : it.t === 'shape' ? 'hình ' + it.v : 'hạt ' + it.v);
  const S = {
    unit: u => 'Cứ ' + u.map(nameOf).join(', ') + ', rồi lặp lại.', so: it => 'Vậy tiếp theo là ' + finalName(it) + '.', step: k => 'Mỗi lần thêm ' + N[k] + '.', why: (a, k) => 'Con biết vì ' + N[a] + ' thêm ' + N[k] + ' là ' + N[a + k] + '.',
    chon: it => (it.t === 'num' ? `Con chọn số ${N[it.v]}.` : it.t === 'shape' ? `Con chọn hình ${it.v}.` : `Con chọn màu ${it.v === 'xanh' ? 'xanh dương' : it.v}.`), lay: n => `Con lấy ${N[n]} viên.`,
  };
  const T0 = { qBead: 'Hạt tiếp theo là hạt gì?', qShape: 'Hạt tiếp theo là hình gì?', qNum: 'Số tiếp theo là số mấy?', numIntro: 'Bây giờ là chuỗi số nhé!', chant: 'Mình cùng đọc chuỗi hạt nhé.', whyNew: 'Con biết vì nhóm cuối đủ rồi, mình quay lại hạt đầu tiên.', whyMore: 'Con biết vì nhóm cuối còn thiếu, mình xâu tiếp cho đủ.', whyRep: 'Con biết vì nhóm này lặp lại.', nhot: 'Hi hi! Nhột quá!' };
  const T = {
    lac1: 'Xem tớ lắc nè! Ối, hạt rơi rồi!', doi: 'Con đội hạt về đúng chỗ trống nhé.', lac2: 'Vui quá! Tớ lắc cái nữa nha!', duoi: 'Con đuổi bắt hạt đó, nối vào đuôi Sâu nhé.',
    ra: 'Ối! Hạt hình lăn ra phố rồi!', nhat: 'Con nhặt hạt cho đủ mọi chỗ trống nhé.', dem: 'Con nhặt đúng số hạt ấy nhé.', hang: 'Con đưa Sâu tới hang có số ấy nhé.', duoiSo: 'Con bắt số đó, rồi bắt số tiếp nữa nhé.',
    ve: 'Đủ số rồi! Con dẫn Sâu về Xưởng Vẽ nhé.', nhom: 'Nhóm hạt nào cứ lặp lại trên mình Sâu?', khay: 'Con xâu một nhóm đó vào khay nhé.', khan: 'Có hai hạt trốn dưới khăn kìa!', trong: 'Khay chưa có hạt nào.', chua: 'Nhóm của con lặp lại thì chưa giống Sâu.',
    vong: 'Đầu chạm đuôi rồi! Tớ thành bánh xe hạt!', vao: 'Con chui vào giữa, mình cùng lăn nhé!', tang: 'Cám ơn thợ xâu hạt! Tặng con vòng hạt này.',
  };
  const DEST = { music: 'Con dẫn Sâu tới Nhà Hát tìm hạt nhé.', post: 'Con dẫn Sâu tới Bưu Điện tìm hạt nhé.' };
  const story = h => [`${h} ơi, con làm thợ xâu hạt giúp chú nhé?`, 'Sâu Hạt nghịch lắm, cứ vui là lắc mình.'], end = 'Con là thợ xâu hạt giỏi nhất phố!';

  // ---------- vẽ hạt: dây xâu dọc theo trục z, mặt hạt quay sang hai bên (±x)
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE)), dun = (k, f) => own(k, T => { const g = new T.ExtrudeGeometry(f(T), { depth: .62, curveSegments: 6, bevelEnabled: true, bevelThickness: .13, bevelSize: .1, bevelSegments: 2 }); return g.translate(0, 0, -.31); });
  const SAO = T => { const s = new T.Shape(); range(0, 9).forEach(i => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .52 : 1.08; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r - .06); }); s.closePath(); return s; };
  const TIM = T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.5, -.5, -1.05, -.15, -1.02, .35); s.bezierCurveTo(-1, .95, -.2, 1.05, 0, .42); s.bezierCurveTo(.2, 1.05, 1, .95, 1.02, .35); s.bezierCurveTo(1.05, -.15, .5, -.5, 0, -.95); return s; };
  const HINH = '#ff9330';
  function hat(p, it, y = .95, k = 1) {
    if (it.t === 'color') { p.ball(0, y, 0, .92 * k, HEX[it.v], { seg: 18, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .62 * k, y + .48 * k, .2 * k, .17 * k, '#ffffff', { seg: 7, sz: 1.5, flat: 1 }); }
    else if (it.t === 'num') { p.cyl(.4 * k, y, 0, .98 * k, .8 * k, GOLD, { rz: PI / 2, seg: 22 }); p.cyl(.46 * k, y, 0, .84 * k, .92 * k, CREAM, { rz: PI / 2, seg: 22, flat: 1 }); for (const s of [-1, 1]) p.sign(s * .49 * k, y - .72 * k, 0, String(it.v), { w: 1.62 * k, h: 1.4 * k, ry: s * PI / 2, bg: 'none', board: false }); }
    else if (it.v === 'tròn') p.cyl(.42 * k, y, 0, .98 * k, .84 * k, HINH, { rz: PI / 2, seg: 26 });
    else if (it.v === 'vuông') p.soft(0, y - .82 * k, 0, .85 * k, 1.64 * k, 1.64 * k, HINH, { b: .14 });
    else p.raw(it.v === 'sao' ? dun('sao', SAO) : dun('tim', TIM), 0, y, 0, k, k, k, HINH, { ry: PI / 2 });
    p.cyl(0, y, -1.02 * k, .2 * k, 2.04 * k, it.t === 'color' ? GOLD : '#b5701c', { rx: PI / 2, seg: 9 });                      // ống xâu dây
  }
  const nam = (it, y, k) => p => p.at(0, 0, 0, -PI / 2, q => hat(q, it, y, k));                                                // hạt rời: mặt quay về phía bé
  const khuc = (it, o = {}) => p => { hat(p, it); for (const s of [-1, 1]) p.ball(s * .42, .12, .1, .2, '#8a5a34', { seg: 7, sy: .7, sz: 1.3 }); if (o.k) for (let i = 0; i < it.v; i++) p.ball(0, 2.06 + i * .32, 0, .24, i < it.v - o.k ? '#ffd11f' : '#ff5d9e', { seg: 8, sy: .72 }); };   // khúc số có tháp hạt con: phần mới thêm màu hồng đậm
  const lo = p => { p.ring(0, .95, 0, .8, .1, '#ff3d7f', { ry: PI / 2, seg: 18 }); p.cyl(.05, .95, 0, .76, .1, '#fff', { rz: PI / 2, seg: 20, flat: 1 }); p.sign(.12, .3, 0, '?', { w: 1.3, h: 1.3, ry: PI / 2, bg: 'none', fg: '#ff3d7f', board: false }); };
  const khan = p => { p.ball(0, .8, 0, 1, '#dfe6f5', { seg: 12, sy: 1.12 }); p.cyl(0, 0, 0, 1.12, .7, '#dfe6f5', { r2: .98, seg: 10 }); for (const s of [-1, 1]) p.sign(s * 1.04, .35, 0, '?', { w: 1.1, h: 1.1, ry: s * PI / 2, bg: 'none', fg: '#5b6b9a', board: false }); };
  // đầu sâu: mặt kem, má hồng, răng khểnh, đội mũ quả sồi, râu vàng
  const dau = p => {
    p.ball(0, 1.12, 0, 1.12, '#ffdca8', { seg: 20 }); p.ball(0, 1.95, -.12, .92, '#9a5f32', { seg: 14, sy: .55 }); p.ring(0, 1.72, -.08, .92, .12, '#7a4825', { rx: PI / 2 - .12, seg: 16 }); p.cyl(0, 2.35, -.15, .09, .32, '#7a4825', { seg: 6, rz: .3 });
    for (const s of [-1, 1]) { p.ball(s * .4, 1.3, .86, .33, '#ffffff', { seg: 12, sz: .6 }); p.ball(s * .36, 1.3, 1.06, .17, INK, { seg: 9, sz: .6 }); p.ball(s * .31, 1.38, 1.16, .06, '#ffffff', { seg: 5 }); p.ball(s * .72, .92, .76, .19, '#ff9fb2', { seg: 8, sz: .5 }); p.cyl(s * .55, 1.95, .1, .05, .95, '#9a5f32', { seg: 6, rz: -s * .5 }); p.ball(s * 1.02, 2.85, .1, .2, GOLD, { seg: 9 }); }
    p.raw(own('cuoi', T => new T.TorusGeometry(.34, .06, 5, 12, PI)), 0, .98, 1.02, 1, 1, 1, '#a8434f', { rz: PI }); p.box(.1, .56, 1.06, .2, .17, .08, '#ffffff'); for (const s of [-1, 1]) p.ball(s * .45, .12, .2, .24, '#8a5a34', { seg: 7, sy: .7, sz: 1.3 });
  };

  // ---------- Quái Rối Chỉ: cuộn len xù cứ thấy dây hạt là quấn cho rối. Khung đặt nó cạnh sân ở mỗi câu hỏi. Chân ở gốc, mặt hướng nam
  const cung = (k, r, day, n, goc) => own(k, T => new T.TorusGeometry(r, day, 3, n, goc));
  const quai = p => {
    const LEN = '#2fc4b2', DAM = '#128a80', NHAT = '#a5f3e6', CAM = '#ff8a3d';
    for (const s of [-1, 1]) p.cyl(s * .48, 0, .32, .36, .3, CAM, { seg: 6, r2: .24 });                       // giày len
    p.ball(0, 1.16, 0, 1, LEN, { seg: 12, sy: .96 });
    for (const [cao, ry, c] of [[1.05, .5, NHAT], [.8, -.4, DAM], [-.72, -.42, DAM], [-.95, .5, NHAT]]) p.raw(cung('len', .98, .085, 9, PI), 0, 1.16, 0, 1, 1, 1, c, { rx: PI / 2 - cao, ry });   // sợi len quấn quanh mình
    p.raw(cung('xu', .3, .07, 6, PI * 1.6), -.2, 2.24, 0, 1, 1, 1, DAM, { rz: -.6, ry: .4 }); p.raw(cung('xu', .3, .07, 6, PI * 1.6), .24, 2.2, .05, .8, .8, .8, NHAT, { rz: .5, ry: -.5 });      // hai vòng chỉ xù trên đầu
    for (const s of [-1, 1]) { p.cyl(s * .5, 1.7, -.35, .05, 1, '#f2b632', { seg: 4, rz: -s * .5 }); p.box(s * .98, 2.5, -.35, .2, .2, .2, '#ff5d9e'); }                                         // hai que đan cắm như râu
    p.ball(-.36, 1.52, .78, .36, '#ffffff', { seg: 7, sz: .7, flat: 1 }); p.ball(.38, 1.44, .82, .27, '#ffffff', { seg: 7, sz: .7, flat: 1 });                                                // mắt to mắt nhỏ, liếc vào nhau
    p.cyl(-.28, 1.48, 1, .15, .08, INK, { rx: PI / 2, seg: 6 }); p.cyl(.31, 1.46, .98, .12, .08, INK, { rx: PI / 2, seg: 6 });
    p.raw(cung('cuoiQ', .3, .06, 6, PI), .02, 1.06, .97, 1, 1, 1, INK, { rz: PI, rx: .1 }); p.box(.1, .84, 1, .17, .17, .07, '#ffffff');
    p.raw(cung('day', .72, .045, 8, PI), 0, .78, .72, 1, .5, 1, '#fff1d8', { rz: PI }); p.ball(-.5, .52, .86, .2, HEX['đỏ'], { seg: 5 }); p.ball(.46, .5, .86, .2, HEX['vàng'], { seg: 5 });   // sợi dây hạt nó vừa làm rối
  };

  // ---------- con sâu: nằm thành hàng (đầu bên trái, xâu dần sang phải), bò theo bé, bò theo đường định sẵn, hoặc cuộn thành vòng
  const GAP = 2.05;
  function Sau(m) {
    const s = { mode: 'hang', X: 0, Y: 0, Z: 0, segs: [], trail: [], rung: 0, talk: false, lead: null, vong: 0, cx: 0, cz: 0, goc: 0, size: 1 }, moi = (ve, x, y, z) => { const r = m.prop(ve, x, y, z); r.g.rotation.order = 'ZYX'; return { r, x, y, z, yaw: -PI / 2, roll: 0, b: -9 }; };
    s.cho = i => ({ x: s.X + (i + 1) * GAP, z: s.Z });                                                 // chỗ của khúc thứ i khi nằm hàng
    s.dau = null; s.vao = (x, z) => { s.dau = moi(dau, x, 0, z); s.dau.yaw = 0; };
    s.xoa = () => s.segs.splice(0).forEach(a => a.r.remove());
    s.ve = (it, o = {}) => (o.lo ? lo : o.khan ? khan : khuc(it, o));
    s.dat = (l, o = {}) => { s.xoa(); l.forEach((it, i) => { const a = s.cho(i), g = moi(s.ve(it, { ...o, lo: (o.trong || []).includes(i), khan: (o.che || []).includes(i) }), a.x, s.Y, a.z); g.b = C.now + i * .05; s.segs.push(g); }); };
    s.thay = (i, it, tu, o) => { const c = s.segs[i], a = s.cho(i); c.r.remove(); const g = moi(s.ve(it, o), tu ? tu.x : a.x, tu ? tu.y || 0 : s.Y, tu ? tu.z : a.z); s.segs[i] = g; };
    s.them = (it, tu, o) => { const a = s.cho(s.segs.length); s.segs.push(moi(s.ve(it, o), tu ? tu.x : a.x, tu ? tu.y || 0 : s.Y, tu ? tu.z : a.z)); };
    s.nay = i => { const a = i < 0 ? s.dau : s.segs[i]; if (a) a.b = C.now; };
    s.nam = (at, n, dz, y = 0) => { s.mode = 'hang'; s.lead = null; s.X = at.x - n * GAP / 2; s.Z = at.z + dz; s.Y = y; };
    s.theo = () => { s.lead = null; s.trail = [{ x: P.x, z: P.z }, { x: s.dau.x, z: s.dau.z }, ...s.segs.map(a => ({ x: a.x, z: a.z }))]; s.mode = 'bo'; };
    // bò qua các điểm rồi dừng
    s.bo = async (pts, v = 9) => { s.lead = { x: s.dau.x, z: s.dau.z }; s.trail = [{ ...s.lead }, ...s.segs.map(a => ({ x: a.x, z: a.z }))]; s.mode = 'bo'; for (const q of pts) { const a = { ...s.lead }, L = s.lead; await m.tween(hyp(q.x - a.x, q.z - a.z) / v * 1000, u => { L.x = a.x + (q.x - a.x) * u; L.z = a.z + (q.z - a.z) * u; }); } };
    const dich = { x: 0, y: 0, z: 0, yaw: 0, roll: 0 }, doc = d => { const t = s.trail; let i = 0; for (; i < t.length - 1; i++) { const L = hyp(t[i + 1].x - t[i].x, t[i + 1].z - t[i].z); if (d <= L && L > 0) { dich.x = t[i].x + (t[i + 1].x - t[i].x) * d / L; dich.z = t[i].z + (t[i + 1].z - t[i].z) * d / L; dich.yaw = Math.atan2(t[i].x - t[i + 1].x, t[i].z - t[i + 1].z); return; } d -= L; } const a = t[t.length - 1], b = t[t.length - 2] || a, L = hyp(a.x - b.x, a.z - b.z) || 1; dich.x = a.x + (a.x - b.x) / L * d; dich.z = a.z + (a.z - b.z) / L * d; dich.yaw = Math.atan2(b.x - a.x, b.z - a.z); };
    const tick = (now, dt) => {
      if (!s.dau) return; const bo = s.mode === 'bo', vong = s.mode === 'vong', n = s.segs.length + 1; s.size += ((bo ? .8 : vong ? .8 : 1) - s.size) * Math.min(1, dt * 4);
      if (bo) {
        const L = s.lead || P, t = s.trail, d = hyp(L.x - t[0].x, L.z - t[0].z);
        if (d > 7) { s.trail = range(0, 20).map(i => ({ x: L.x, z: L.z + i * 1.5 })); for (const [i, a] of [s.dau, ...s.segs].entries()) { a.x = L.x; a.z = L.z + 4 + i * 1.6; } }   // bé nhảy xa (máy thử) thì sâu hiện ngay phía sau
        else if (d > .25) { t.unshift({ x: L.x, z: L.z }); if (t.length > 260) t.pop(); }
      }
      for (let i = 0; i < n; i++) {
        const a = i ? s.segs[i - 1] : s.dau, xa = now > a.b ? (now - a.b) / .45 : 2; let y = 0, k = bo ? 14 : 7, rx = 0;
        if (vong) { const g = s.goc + PI / 2 + i * 2 * PI / n, R = s.vong - .76; dich.x = s.cx + cos(g) * R; y = s.vong + .82 + sin(g) * R; dich.z = s.cz; dich.yaw = i ? -PI / 2 : 0; dich.roll = g - PI / 2; k = s.lan ? 60 : 6; }
        else if (bo) { doc((s.lead ? 0 : 4.4) + i * GAP * .8); dich.roll = 0; y = Math.max(0, sin(now * 7 - i * .95)) * (s.lead || P.v > .8 ? .42 : .06); }
        else { const c = i ? s.cho(i - 1) : { x: s.X, z: s.Z }; dich.x = c.x; dich.z = c.z; dich.yaw = i ? -PI / 2 : .3; dich.roll = 0; y = s.Y + Math.max(0, sin(now * 2 - i * .6)) * .07; }
        const e = 1 - Math.exp(-dt * k), mx = vong ? 99 : dt * 30, dx = (dich.x - a.x) * e, dz = (dich.z - a.z) * e, dd = hyp(dx, dz), c = dd > mx ? mx / dd : 1; a.x += dx * c; a.z += dz * c; a.y += (y - a.y) * (bo ? Math.min(1, dt * 12) : e);
        let dy = (dich.yaw - a.yaw) % (2 * PI); if (dy > PI) dy -= 2 * PI; if (dy < -PI) dy += 2 * PI; a.yaw += dy * Math.min(1, dt * 9); a.roll += (dich.roll - a.roll) * (s.lan ? 1 : e);
        const nay = xa < 1 ? sin(xa * PI) * .8 : 0, r = s.rung; if (!i && s.talk) rx = sin(now * 11) * .12;
        a.r.g.position.set(a.x + sin(now * 37 + i * 1.7) * .3 * r, .14 + a.y + nay + Math.abs(sin(now * 29 + i)) * .5 * r, a.z + cos(now * 33 + i * 2.1) * .2 * r); a.r.g.rotation.set(rx, a.yaw, a.roll + sin(now * 31 + i) * .35 * r); a.r.g.scale.setScalar(s.size);
      }
    };
    W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); s.moi = moi; return s;
  }

  const BET = [[-10.3, -4.4], [-4.9, -4.6], [0, -4.4], [4.9, -4.6], [10.3, -4.4], [-6.9, .4], [-2.45, .3], [2.45, .3], [6.9, .4], [-9.9, 4.9], [-5.4, 5], [6, 5], [10.2, 4.9]];   // chỗ các hạt rời: kể cả lúc lăn vẫn cách nhau trên 95 px (đo bằng c3/pattern/soat_cach.py)
  const cho = (at, n) => G.shuffle(BET).slice(0, n).map(([x, z]) => ({ x: at.x + x, z: at.z + z }));

  async function steps(m, lv) {
    const L1 = lv === 1, L3 = lv === 3, sau = Sau(m), noi = async t => { sau.talk = true; try { await m.say(t, 'sauhat'); } finally { sau.talk = false; } };
    const san = async (q, shot) => { const st = await m.stage(q, { n: 5 }); m.shot({ x: st.at.x, z: st.at.z, y: 1.6, yaw: 0, dist: 23, pitch: .62, ...shot }); return st; };
    // hạt văng ra khỏi thân, bay vọt lên rồi lăn đi
    const vang = async (l, idx) => { await Promise.all(idx.map(async (i, k) => { const a = sau.cho(i), r = m.prop(nam(l[i], .95, .8), a.x, sau.Y, a.z, { shadow: false }); G.sfx('pop'); await r.move(a.x + (k % 2 ? 1 : -1) * (6 + 3 * k), 0, a.z + 11 + k, 900, 5); r.remove(); })); };
    // sâu lắc mình: thay áo hạt mới, và rơi vài hạt
    const lac = async (l, o = {}) => { G.sfx('pop'); await m.tween(700, u => { sau.rung = Math.min(1, u * 3); }); sau.dat(l, o); G.sfx('star'); await Promise.all([m.tween(600, u => { sau.rung = 1 - u; }), vang(l, o.trong || [])]); sau.rung = 0; };
    const doc = async (l, i0, i1) => { for (let i = i0; i <= i1; i++) { sau.nay(i); G.sfx('pop'); await m.say(nameOf(l[i])); } };                  // đọc từng hạt, hạt nào được đọc thì nảy lên
    const nhom = async (Q, l, trong) => { const L = Q.unit.length; for (let g = 0; g + L <= l.length; g += L) if (!range(g, g + L - 1).some(i => trong.includes(i))) { range(0, L - 1).forEach(i => { const a = sau.segs[g + i]; if (a) a.b = C.now + i * .35; }); break; } await m.say(S.unit(Q.unit)); };
    // giảng cho một chỗ trống i: đọc nhóm lặp lại, đọc lại từ đầu nhóm tới chỗ đó, rồi nói hạt cần tìm
    const giang = async (Q, l, i, trong, gon) => { const L = Q.unit.length, g = i - i % L; await nhom(Q, l, trong); if (!gon && i > g && !range(g, i - 1).some(k => trong.includes(k))) await doc(l, g, i - 1); await m.say(S.so(l[i])); };
    // hạt rời biết lăn vòng vòng (hạt màu) hoặc nhảy tưng tưng (hạt hình, hạt số)
    const chayNhay = (now, dt) => { for (const s of W.pads) { const o = s.o; if (!o.hat || s.off) continue; o.px = s.x; o.pz = s.z; const g = s.pad.g; if (o.lan) { if (!o.goc) o.goc = { x: s.x, z: s.z, a: o.pha }; if (!P.frozen) { const x = s.x, z = s.z; o.goc.a += dt * 1.5; s.to(o.goc.x + cos(o.goc.a) * .5 * o.lan, o.goc.z + sin(o.goc.a) * .45); const c = g.children[0]; c.rotation.x += (s.z - z) / .9; c.rotation.z -= (s.x - x) / .9; } g.children[0].position.y = .95; } else g.position.y = .14 + Math.abs(sin(now * 3.4 + o.pha)) * .3; } };
    W.ticks.add(chayNhay); m.clean(() => W.ticks.delete(chayNhay));
    const roi = (it, o) => { const lan = it.t === 'color' ? (rnd(2) ? 1 : -1) : 0; return { hat: 1, it, lan, pha: Math.random() * 6, y: .6, build: lan ? p => p.at(0, 0, 0, -PI / 2, q => hat(q, it, 0)) : nam(it), ...o }; };

    // ---------- 1. ĐỘI HẠT VỀ CHỖ TRỐNG
    const xepCho = async () => {
      const Q = L1 ? luat('color', 'AB') : L3 ? luat(pick(['color', 'shape']), 'ABC') : luat('color', 'ABC'), n = L1 ? 8 : 9, l = chay(Q.unit, n), at = C.place('art'), trong = pick(L1 ? [[3, 6], [4, 7], [2, 5]] : L3 ? [[0, 4, 8], [1, 3, 5], [0, 2, 4]] : [[3, 5, 7], [4, 6, 8]]);
      // mở màn: sâu bò ra khoe, rồi lắc một cái
      C.freeze(true); sau.nam(at, n, -4.6); sau.vao(at.x + 15, at.z - 4.6); sau.dat(l); sau.segs.forEach((a, i) => { a.x = at.x + 17 + i * 1.7; }); m.shot({ x: at.x, z: at.z - 2, y: 1.6, yaw: 0, dist: 20, pitch: .42 });
      await Promise.all([m.walk(at.x, at.z + 4.4), m.nap(1300)]); sau.nay(-1); await Promise.all([noi(T.lac1), m.nap(700).then(() => lac(l, { trong }))]);
      const st = await san({ at: 'art' }); await st.back(); let con = [...trong];
      await m.sort({ key: Q.id + ':doi', label: 'Đội hạt về chỗ trống: ' + S.unit(Q.unit), bins: trong.map(i => ({ id: 'j' + i, i, lo: 1, pad: false, y: .5, build: p => { p.cyl(0, 0, 0, 1.05, .08, '#ff8fb6', { seg: 20, flat: 1 }); p.cyl(0, .02, 0, .8, .08, '#fff1f6', { seg: 20, flat: 1 }); }, at: sau.cho(i) })), items: trong.map(i => ({ it: l[i], bin: 'j' + i, build: nam(l[i], .8, .85) })),
        ask: () => { W.pads.forEach(s => { if (s.o.lo) s.r = 1.9; }); return m.say(T.doi); }, explain: (it, b) => giang(Q, l, b.i, con), brief: (it, b) => giang(Q, l, b.i, con, true),
        placed: async it => { const i = +it.bin.slice(1); con = con.filter(k => k !== i); sau.thay(i, it.it, { x: P.x, y: 2.6, z: P.z }); G.sfx('pop'); await m.nap(550); W.pads.forEach(s => { if (s.o.i === i && s.o.lo) s.pad.g.visible = false; }); sau.nay(i); await m.walk(at.x + (P.x - at.x) * .7, at.z); }, after: async () => { await nhom(Q, l, []); await noi(T0.nhot); } });
    };

    // ---------- 2. ĐUỔI BẮT HẠT: bắt đúng hạt tiếp theo, đuôi dài thêm một khúc, rồi lại hạt tiếp theo. l: cả dãy khi xong, co: số khúc có sẵn
    const duoiBat = async (at, l, co, thua, q) => {
      let cur = co; const can = l.slice(co), them = uniq(can.map(x => x.v)).map(mk), items = [...can, ...them, ...thua].map(it => roi(it, { ok: same(it, l[co]) }));
      const xep = () => { if (cur >= l.length) { W.pads.forEach(s => { if (s.o.hat) s.o.ok = false; }); return; } const live = W.pads.filter(s => s.o.hat && !s.off); if (live.length && !live.some(s => same(s.o.it, l[cur]))) { const s = live.find(s => !can.slice(cur - co).some(c => same(c, s.o.it))) || live[0], p = new C.Paint(); s.o.it = l[cur]; roi(l[cur]).build(p); const g = p.mesh(); s.pad.g.clear(); s.pad.g.add(...g.children); } live.forEach(s => { s.o.ok = same(s.o.it, l[cur]); }); };   // luôn còn ít nhất một hạt đúng để bắt
      await m.collect({ ...q, spots: cho(C.place(at), items.length), at, items, shot: { x: C.place(at).x, z: C.place(at).z - .8, y: 1.6, yaw: 0, dist: 23.5, pitch: .66 }, explain: o => q.giai(o.it, cur, false), brief: o => q.giai(o.it, cur, true), found: async o => { sau.them(o.it, { x: o.px, y: .6, z: o.pz }, q.ve); sau.nay(-1); cur++; xep(); await m.nap(260); } });
    };
    const duoiMau = async () => {
      const Q = luat('color', L1 ? 'AB' : L3 ? pick(['AAB', 'ABB', 'ABC']) : pick(['AAB', 'ABB'])), co = L1 ? 4 : L3 ? 6 : pick([6, 7]), n = L1 ? 8 : L3 ? 11 : 10, l = chay(Q.unit, n), at = C.place('art'); C.freeze(true); m.shot({ x: at.x, z: at.z - .8, y: 1.6, yaw: 0, dist: 23.5, pitch: .62 }); await Promise.all([m.walk(at.x, at.z + 4.4), noi(T.lac2)]); sau.nam(at, n, -9); await lac(l.slice(0, co)); await vang(l, range(co, n - 1).slice(0, 3));
      const i0 = n - 1;
      await duoiBat('art', l, co, G.shuffle(Q.thua).slice(0, L1 ? 1 : 2).map(mk), { key: Q.id + ':duoi', label: 'Bắt hạt tiếp theo: ' + S.unit(Q.unit), ask: [T0.qBead, T.duoi],
        giai: async (it, i, gon) => { const L = Q.unit.length, g = i % L ? i - i % L : i - L; await m.say(S.chon(it)); if (!gon) await doc(l, g, i - 1); await nhom(Q, l.slice(0, i), []); await m.say(gon ? S.so(l[i]) : [i % L ? T0.whyMore : T0.whyNew, S.so(l[i])]); },
        after: async () => { range(0, i0).forEach(i => { sau.segs[i].b = C.now + i * .09; }); await nhom(Q, l, []); } });
    };

    // ---------- 3. RA PHỐ NHẶT HẠT HÌNH: thân có mấy chỗ trống, nhặt đủ hạt cho các chỗ đó
    const dest = pick(Object.keys(DEST)), D = C.place(dest);
    const nhatHinh = async () => {
      const Q = luat('shape', L1 ? 'AB' : L3 ? 'ABC' : pick(['AAB', 'ABB'])), n = L1 ? 8 : 9, l = chay(Q.unit, n), at = D; let trong;
      if (L1) trong = pick([[3, 5], [4, 6], [5, 7]]); else if (L3) trong = pick([[0, 4, 7], [3, 5, 8], [1, 3, 6], [2, 4, 8]]); else { const v = pick(Q.vs), h = range(3, 8).filter(i => l[i].v === v); trong = h.length > 3 ? h.slice(0, 3) : h; }
      const cua = trong.map(i => l[i]), khac = [...Q.vs, ...Q.thua].filter(v => !cua.some(c => c.v === v)); C.freeze(true); sau.nam(C.place('art'), n, -9); m.shot({ x: C.place('art').x, z: C.place('art').z - 1, y: 1.6, yaw: 0, dist: 23, pitch: .6 }); await noi(T.lac2); await Promise.all([lac(l, { trong }), noi(T.ra)]);
      m.shot(null); while (P.frozen) C.freeze(false); sau.theo(); await m.go(dest, { say: DEST[dest], icon: '📿' }); m.at = dest; sau.nam(at, n, -9);
      let con = [...trong]; const items = [...cua.map(it => roi(it, { ok: true })), ...khac.flatMap((v, k) => (k < 1 && !L1 ? [v, v] : [v])).map(v => roi(mk(v), { ok: false }))];
      await m.collect({ key: Q.id + ':nhat', label: 'Nhặt hạt hình cho các chỗ trống: ' + S.unit(Q.unit), at: dest, spots: cho(at, items.length), items, ask: [T0.qShape, T.nhat], shot: { x: at.x, z: at.z - .8, y: 1.6, yaw: 0, dist: 23.5, pitch: .66 },
        explain: async o => { await m.say(S.chon(o.it)); await giang(Q, l, con[0], con); }, brief: async o => { await m.say(S.chon(o.it)); await giang(Q, l, con[0], con, true); },
        found: async o => { const i = con.find(k => same(l[k], o.it)); con = con.filter(k => k !== i); sau.thay(i, o.it, { x: o.px, y: .6, z: o.pz }); await m.nap(350); sau.nay(i); }, after: () => nhom(Q, l, []) });
    };

    // ---------- 4, 5. CHUỖI SỐ
    const dayso = ([a, k], n) => range(0, n - 1).map(i => ({ t: 'num', v: a + i * k })), keSo = ([a, k]) => `Dãy số ${[a, a + k, a + 2 * k].join(', ')}, …`; let dau1 = true;
    const batDau = async (l, o) => { const at = D; C.freeze(true); sau.nam(at, 4, o.dz, o.y || 0); m.shot({ x: at.x, z: at.z - 1, y: 1.6, yaw: 0, dist: 21, pitch: .5 }); await m.nap(300); await lac(l.slice(0, 4), { trong: [3], k: o.k }); const r = dau1 ? [T0.numIntro, T0.qNum] : [T0.qNum]; dau1 = false; return r; };
    // nhặt đúng số hạt con để xếp thành khúc tiếp theo
    const demHat = async q => {
      const [a, k] = q, l = dayso(q, 4), ans = l[3].v, hoi = await batDau(l, { k, dz: -8.6 });
      await m.count({ key: `pattern:so:${a}+${k}:dem`, label: keSo(q), at: dest, n: ans, item: { icon: '<span style="color:#ff5d9e">●</span>', y: .3, build: p => { p.ball(0, .5, 0, .5, '#ff5d9e', { seg: 11, sy: .8, flat: 1 }); p.ball(.2, .72, .25, .1, '#ffffff', { seg: 5, flat: 1 }); p.cyl(0, .82, 0, .16, .12, GOLD, { seg: 8 }); } }, ask: lai => m.say(lai ? [T0.qNum, T.dem] : [...hoi, T.dem]),
        explain: g => [S.lay(g), S.step(k), S.so(l[3])], brief: g => [S.lay(g), S.step(k), S.why(l[2].v, k)], after: async () => { sau.thay(3, l[3], { x: P.x, y: 3, z: P.z }, { k }); G.sfx('star'); await m.nap(500); range(0, 3).forEach(i => { sau.segs[i].b = C.now + i * .2; }); await m.say([S.step(k), S.why(l[2].v, k)]); } });
    };
    // đưa sâu tới đúng cái hang có số tiếp theo, sâu chui tọt qua hang
    const chuiHang = async q => {
      const [a, k] = q, l = dayso(q, 4), ans = l[3].v, Z0 = -8.8, khucGo = m.prop(p => { p.cyl(-5.2, 1.75, 0, .5, 10.4, '#a8703c', { rz: -PI / 2, seg: 10 }); for (const s of [-1, 1]) { p.cyl(s * 5.22, 1.75, 0, .42, .06, '#e8bd84', { rz: -PI / 2, seg: 10 }); p.cyl(s * 4, 0, 0, .3, 1.8, '#8a5a34', { seg: 8 }); } }, D.x, 0, D.z + Z0, { shadow: false }), hoi = await batDau(l, { k: 0, dz: Z0, y: 2.25 });
      const lo1 = uniq([l[2].v + 1, ans - 1]).filter(v => v > l[2].v && v < ans), hi = [ans + 1, ans + k + (k === 1 ? 1 : 0)].filter(v => v <= 20), sai = G.shuffle([...lo1.slice(-1), ...hi.slice(0, 1), l[2].v]).slice(0, 2), ST = ['#a7b3c9', '#c9b2a0', '#b3c4a3'];
      await m.choose({ key: `pattern:so:${a}+${k}:hang`, label: keSo(q), at: dest, gap: 6.8, shot: { x: D.x, z: D.z - 1.6, y: 2.4, yaw: 0, dist: 22, pitch: .46 }, options: [ans, ...sai].map((v, i) => ({ ok: v === ans, v, y: 1.6, build: p => p.at(0, 0, -1.9, 0, h => { for (let j = 0; j <= 8; j++) { const g = j / 8 * PI; h.ball(cos(g) * 1.75, sin(g) * 1.85 + .1, 0, .56, ST[i], { seg: 8, sz: 1.5 }); } h.sign(0, 2.05, .95, String(v), { w: 1.9, h: 1.35, frame: WOOD }); h.flowers(-1.9, 1.1, 3, 1, .5); }) })),
        ask: lai => m.say(lai ? [T0.qNum, T.hang] : [...hoi, T.hang]), explain: o => [S.chon(mk(o.v)), S.step(k), S.so(l[3])], brief: [S.step(k), S.why(l[2].v, k)],
        after: async () => { const s = W.pads.find(s => s.o.ok), x = s ? s.x : D.x; sau.thay(3, l[3], { x: P.x, y: 2.6, z: P.z }); G.sfx('star'); await m.nap(400); const b = sau.bo([{ x, z: D.z - 7.4 }, { x, z: D.z - 1 }, { x: x + 3.4, z: D.z + 2.6 }, { x: x + (x > D.x ? -6 : 10), z: D.z + 5.4 }], 7); b.catch(() => {}); await m.say(S.why(l[2].v, k)); await b; } });
      khucGo.remove();
    };
    // bắt liền mấy số tiếp theo
    const duoiSo = async q => {
      const [a, k] = q, n = Math.min(6, Math.floor((20 - a) / k) + 1), l = dayso(q, n), xa = uniq(l.slice(3).flatMap(x => [x.v - 1, x.v + 1])).filter(v => v > l[2].v && v <= 20 && !l.some(x => x.v === v)), hoi = await batDau(l, { k: 0, dz: -9 });
      const phu = xa.length >= 2 ? G.shuffle(xa).slice(0, 3) : [...xa, l[1].v, l[0].v]; sau.nam(D, n, -9); sau.segs.pop().r.remove();
      await duoiBat(dest, l, 3, phu.map(mk), { key: `pattern:so:${a}+${k}:duoi`, label: keSo(q), ask: lai => m.say(lai ? [T0.qNum, T.duoiSo] : [...hoi, T.duoiSo]), giai: async (it, i) => { sau.nay(i - 1); await m.say([S.chon(it), S.step(k), S.why(l[i - 1].v, k)]); }, after: S.why(l[n - 2].v, k) });
    };

    // ---------- 6. TÌM NHÓM LẶP LẠI, xâu một nhóm vào khay; sâu lặp nhóm đó thành cả vòng
    let bo = null;
    const timNhom = async () => {
      const Q = luat(pick(['color', 'shape']), L1 ? 'AB' : L3 ? pick(['AAB', 'ABB', 'ABC']) : pick(['AAB', 'ABB', 'ABC'])), L = Q.unit.length, n = L === 2 ? 8 : 9, l = chay(Q.unit, n), at = C.place('art'), het = [...Q.vs, ...Q.thua.slice(0, 1)], rieng = t => range(0, n - 1).every(i => l[i].v === t[i % t.length]);
      // chỗ che (mức 3): phần còn thấy phải chỉ ra đúng một quy luật
      const moi = d => (d ? moi(d - 1).flatMap(a => het.map(v => [...a, v])) : [[]]), kho = [1, 2, 3, 4].flatMap(moi).filter(t => !rieng(t)); let che = [];
      if (L3) for (const c of G.shuffle(range(0, 8).flatMap(a => range(a + 1, 8).map(b => [a, b])).filter(([a, b]) => a % 3 !== b % 3 && Math.floor(a / 3) !== Math.floor(b / 3)))) if (!kho.some(t => range(0, 8).every(i => c.includes(i) || l[i].v === t[i % t.length]))) { che = c; break; }
      C.freeze(true); sau.nam(at, n, -9); m.shot({ x: at.x, z: at.z - .8, y: 1.6, yaw: 0, dist: 23.5, pitch: .64 }); await lac(l, { che });
      const TX = i => (i - 1.5) * 2, TZ = -4.9, khay = m.prop(p => { p.soft(0, 0, 0, 8.6, .3, 2.3, WOOD, { b: .12 }); for (const s of [-1, 1]) { p.box(0, .1, s * 1.1, 8.6, .4, .16, '#a86d36'); p.box(s * 4.25, .1, 0, .16, .4, 2.3, '#a86d36'); } for (let i = 0; i < 4; i++) p.disc(TX(i), 0, .7, '#8f5a2c', .36, { seg: 16 }); }, at.x, 0, at.z + TZ, { shadow: false });
      const t = []; let ods = [];                                                                  // t: các hạt đang nằm trong khay, theo thứ tự xâu
      const lay = s => { if (t.length > 3 || s.off) return G.sfx('wrong'); s.off = true; s.pad.g.visible = false; const i = t.length; t.push(s); s.rr = m.prop(nam(s.o.it, .95, .85), s.x, .3, s.z, { shadow: false }); s.rr.move(at.x + TX(i), .3, at.z + TZ, 420, 1.6).catch(() => {}); };
      const tra = () => { const s = t.pop(); if (!s) return; s.rr.remove(); s.off = false; s.pad.g.visible = true; s.armed = hyp(P.x - s.x, P.z - s.z) < s.r; }, sach = () => { while (t.length) tra(); };
      const cua = () => t.map(s => s.o.it.v), them = v => { const s = ods.find(s => !s.off && s.o.it.v === v); if (s) lay(s); };
      const O = [[-6.6, -.9], [-2.3, -1], [2.3, -1], [6.6, -.9], [-5, 3.3], [5, 3.3]], bay = G.shuffle(L1 ? [...Q.vs, ...Q.vs] : Q.vs.length === 3 ? [...Q.vs, ...Q.vs] : [...Q.vs, ...Q.vs, Q.thua[0], Q.thua[0]]);
      await m.make({ key: Q.id + ':nhom', label: 'Tìm nhóm lặp lại: ' + S.unit(Q.unit), at: 'art', shot: { z: -.8, y: 1.6, dist: 23.5, pitch: .64 },
        build: api => { ods = bay.map((v, i) => api.pad(O[i][0], O[i][1], '', lay, { pad: false, it: mk(v), y: .6, build: nam(mk(v), .95, .95), r: 1.35 })); api.pad(-10, 4, '↩️', tra, { color: '#ffb98a' }); },
        check: () => (t.length ? rieng(cua()) || 'sai' : 'trong'), reset: sach, wrong: () => { sach(); them(Q.vs[1]); them(Q.vs[0]); if (L < 3 || Q.kind !== 'ABC') them(Q.vs[1]); }, solve: async fast => { sach(); for (const it of Q.unit) { them(it.v); if (!fast) await m.nap(700); } },
        ask: lai => m.say([...(L3 && !lai ? [T.khan] : []), T.nhom, T.khay]), explain: async r => { if (r === 'trong') return m.say([T.trong, T.khay]); for (const s of t) { s.rr.move(s.rr.x, .3, s.rr.z, 350, .8).catch(() => {}); await m.say(nameOf(s.o.it)); } await m.say(T.chua); await nhom(Q, l, che); await m.say(T.khay); },
        after: async () => { che.forEach(i => { sau.thay(i, l[i]); sau.nay(i); }); await nhom(Q, l, []); await m.say(T0.whyRep); ods.forEach(s => { s.off = false; }); t.forEach(s => s.rr.remove()); } });
      khay.remove(); bo = Q;
    };

    // ---------- kết: sâu cuộn tròn, đầu chạm đuôi, chở bé lăn trên sân
    const ket = async () => {
      const at = C.place('art'), n = 12, l = chay(bo.unit, n); C.freeze(true); m.shot({ x: at.x, z: at.z - 1, y: 3.6, yaw: 0, dist: 22, pitch: .3 }); for (let i = sau.segs.length; i < n; i++) { sau.them(l[i], { x: at.x + 6, y: 6, z: at.z - 4 }); G.sfx('pop'); await m.nap(130); }
      sau.cx = at.x; sau.cz = at.z - 1; sau.vong = (n + 1) * GAP * .8 / (2 * PI); sau.goc = 0; sau.mode = 'vong'; C.pal.spot = { x: at.x - 7.5, z: at.z + 4.5 }; await m.nap(900); G.sfx('win'); await noi(T.vong); while (P.frozen) C.freeze(false);
      await m.go({ x: at.x, z: at.z - .6 }, { say: T.vao, icon: '📿', r: 1.7 }); C.freeze(true); await m.walk(at.x, at.z - 1); const R = sau.vong, x0 = at.x;
      const chan = () => { const r = C.hero.a.root; if (!sau.lan) return; sau.cx = P.x; sau.goc = -(P.x - x0) / R; sau.cz = P.z; r.position.y = .14 + 1.45; }; W.ticks.add(chan); m.clean(() => W.ticks.delete(chan)); sau.lan = true; G.sfx('star');   // bé chạy bên trong, bánh xe lăn theo chân bé
      for (const x of [6.4, -6.4, 0]) { await m.walk(at.x + x, at.z - 1); G.sfx('pop'); } sau.lan = false; sau.goc = 0; await m.walk(at.x, at.z + 3.6); P.yaw = 0; C.pal.spot = { x: at.x - 2.6, z: at.z + 3.4 };
      const co = m.prop(p => { const u = bo.unit; for (let i = 0; i < 12; i++) { const g = i / 12 * 2 * PI, c = u[i % u.length]; p.at(sin(g) * .56, 0, cos(g) * .5, g - PI / 2, q => hat(q, c, 0, .15)); } }, P.x, 5, P.z, { shadow: false }); await co.move(P.x, 1.35, P.z, 700);
      const deo = () => { const r = C.hero.a.root; co.g.position.set(r.position.x, r.position.y + 1.2, r.position.z); co.g.rotation.y = r.rotation.y; }; W.ticks.add(deo); m.clean(() => W.ticks.delete(deo));
      m.shot({ x: at.x, z: at.z + .6, y: 3, yaw: 0, dist: 15.5, pitch: .24 }); const g = C.who('nart'); if (g) g.anim = 'cheer'; range(0, 9).forEach(i => { const r = m.prop(nam(bo.unit[i % bo.unit.length], .5, .5), at.x + (i - 4.5) * 2, 9 + (i % 3), at.z - 2.6 + (i % 2) * 1.2, { shadow: false }); r.move(r.x, 0, r.z, 900 + i * 90).catch(() => {}); }); m.play('cheer', 1600).catch(() => {}); await noi(T.tang); await m.nap(400); if (g) g.anim = 'idle';
    };

    // ---------- thứ tự các việc
    const hai = (a, b) => (lv === 2 ? [pick(a), pick(b)] : null);
    await xepCho(); await duoiMau(); await nhatHinh();
    if (L1) { if (rnd(2)) await demHat([3, 1]); else await chuiHang(pick([[11, 1], [3, 1]])); }
    else if (!L3) { const [a, b] = hai([[2, 2], [1, 2], [3, 1]], [[5, 5], [0, 5], [4, 2], [10, 2]]); await demHat(a); await chuiHang(b); }
    else { const a = pick([[4, 2], [1, 2], [2, 2]]), b = pick([[10, 2], [1, 2], [0, 5], [4, 2], [11, 1]].filter(x => x[0] !== a[0])); await demHat(a); await duoiSo(b); }
    m.at = null; while (P.frozen) C.freeze(false); sau.theo(); await m.go('art', { say: T.ve, icon: '🎨' }); await timNhom(); await ket();
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T0), ...Object.values(T), ...Object.values(DEST)], pk = (src, n) => (n ? pk(src, n - 1).flatMap(a => src.filter(v => !a.includes(v)).map(v => [...a, v])) : [[]]);
    for (const src of [COLORS, SHAPES]) for (const pat of Object.values(KINDS)) for (const vs of pk(src, Math.max(...pat) + 1)) o.push(S.unit(pat.map(i => mk(vs[i]))));
    for (const it of [...COLORS, ...SHAPES].map(mk)) o.push(nameOf(it), S.so(it), S.chon(it));
    for (const [a, k] of NUMQ) { o.push(S.step(k)); for (let v = a + 2 * k; v + k <= 20 && v <= a + 4 * k; v += k) o.push(S.why(v, k)); o.push(S.so(mk(a + 3 * k))); }
    for (const v of range(0, 20)) o.push(S.chon(mk(v))); for (const n of range(1, 13)) o.push(S.lay(n));
    return uniq(o);
  };
  C.mission({ id: 'c_pattern', kid: 'bum', area: 'toan', skill: 'toan.quyluat', thay: 'ch_pattern', quai, title: 'Sâu Hạt thích lắc mình', icon: '🐛', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

