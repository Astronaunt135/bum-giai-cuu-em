// Nhiệm vụ "Trọng tài và Cá Sấu Bông": so nhiều hơn, ít hơn, bằng nhau. Miệng Cá Sấu Bông chính là dấu lớn hơn, bé hơn: luôn há về bên nhiều hơn
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', GR = '#5cc45a', GR2 = '#3f9f4d', CREAM = '#fff6dc', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n), range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), sgn = (a, b) => (a < b ? '<' : a > b ? '>' : '=');

  // ---------- kho số. Mọi câu đọc đều ghép từ các bảng này
  const SUM = { 9: [[5, 4], [6, 3]], 10: [[6, 4], [7, 3]], 11: [[7, 4], [6, 5], [8, 3]], 12: [[8, 4], [7, 5], [9, 3]], 13: [[8, 5], [7, 6], [9, 4]], 14: [[8, 6], [9, 5]], 15: [[9, 6], [8, 7]] };
  const POOL = {
    1: { turn: [[3, 6], [5, 2], [4, 7], [6, 3], [2, 5], [7, 4]], ref: [4, 5, 6], share: [[4, 2], [6, 2], [8, 2]], eat: [4, 5], bal: [4, 5, 6] },
    2: { turn: [[13, 17], [12, 9], [15, 15], [11, 14], [18, 16], [12, 12]], ref: [9, 10, 11, 12, 13], share: [[6, 3], [9, 3], [12, 3]], more: [[5, 2, 1], [6, 3, 1], [4, 3, 1], [7, 2, 1], [9, 3, -1], [8, 2, -1], [10, 3, -1]], eat: [10, 11, 12, 13, 14], bal: [10, 11, 12, 13] },
    3: { turn: [[[7, 5], [6, 4]], [[8, 3], [6, 5]], [[7, 4], [8, 5]], [[9, 3], [8, 4]], [[6, 3], [7, 5]], [[9, 5], [7, 6]]], ref: [11, 12, 13], share: [[4, [3, 1, 2]], [4, [2, 3, 3]], [5, [4, 2, 3]], [5, [5, 3, 2]], [4, [4, 1, 2]], [3, [1, 2, 1]]], more: [[5, 3, 2], [6, 2, 3], [4, 4, 3], [7, 2, 1], [5, 4, 3]], eat: [[8, 13], [10, 15], [7, 12]], bal: [10, 11, 12, 13] },
  };
  const S = {
    side: (a, b) => `Bên trái ${N[a]} quả, bên phải ${N[b]} quả.`, side3: (a, b) => `Trái ${N[a[0]]} cộng ${N[a[1]]}, phải ${N[b[0]]} cộng ${N[b[1]]}.`,
    cmp: (a, b) => (a === b ? `Hai bên đều có ${N[a]} quả, bằng nhau.` : `${cap(N[a])} ${a > b ? 'nhiều' : 'ít'} hơn ${N[b]}.`), read: (a, b) => `${cap(N[a])} ${a === b ? 'bằng' : a > b ? 'lớn hơn' : 'bé hơn'} ${N[b]}.`,
    sum: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}.`,
    ref: n => `Con so từng giỏ với ${N[n]}, rồi mang tới đúng cá sấu con.`, has: n => `Giỏ này có ${N[n]} quả.`, has2: (a, b) => `Giỏ này có ${N[a]} quả dưa và ${N[b]} quả cam.`,
    sign: (k, n) => `Cá sấu này nhận giỏ ${k === '<' ? 'ít hơn' : k === '>' ? 'nhiều hơn' : 'có đúng'} ${N[n]} quả.`,
    pile: (n, k) => `Có ${N[n]} quả dưa, chia cho ${N[k]} bạn.`, rest: n => `Các bạn có sẵn dưa rồi, còn ${N[n]} quả nữa.`, left: n => `Còn ${N[n]} quả chưa chia.`, own: (w, n) => (n ? `Bạn ${w} có ${N[n]} quả.` : `Bạn ${w} chưa có quả nào.`), each: n => `Mỗi bạn phải có ${N[n]} quả.`, why: n => `Con biết vì mỗi bạn đều có ${N[n]} quả.`,
    ask: (w, v, d, s) => `Con nhặt cho ${w} ${s > 0 ? 'nhiều' : 'ít'} hơn ${v} ${N[d]} quả nhé.`, hon: d => `Bạn Heo nhiều hơn Thỏ ${N[d]} quả.`, got: n => `Con nhặt ${N[n]} quả.`, on: (a, d) => `Con giữ số ${N[a]}, rồi đếm thêm ${N[d]}.`, off: (a, d) => `Con giữ số ${N[a]}, rồi bớt đi ${N[d]}.`, whyG: (a, d, s) => `Con biết vì ${N[a]} ${s > 0 ? 'thêm' : 'bớt'} ${N[d]} là ${N[a + s * d]}.`,
    eatM: n => `Con nhặt hết giỏ nhiều hơn ${N[n]} quả nhé.`, eatL: n => `Con nhặt hết giỏ ít hơn ${N[n]} quả nhé.`, eatB: (a, b) => `Nhặt hết giỏ nhiều hơn ${N[a]} mà ít hơn ${N[b]} nhé.`, noeq: (n, w) => `${cap(N[n])} bằng ${N[n]}, không ${w} hơn.`,
    bag: n => `Một tay Cá Sấu xách ${N[n]} quả nên bị nghiêng.`, bag2: (a, b) => `Một tay Cá Sấu xách ${N[a]} dưa, ${N[b]} cam.`, both: n => `Con biết vì hai giỏ đều có ${N[n]} quả.`,
  };
  const L = {
    hi: 'Đây là Cá Sấu Bông. Bạn ấy luôn há miệng về bên nhiều hơn!', turn: 'Con quay miệng Cá Sấu về bên nhiều hơn nhé.', shut: 'Nếu bằng nhau thì cho bạn ấy ngậm miệng.', none: 'Con chưa quay Cá Sấu. Con đi vào ô hình cá sấu nhé.', less: 'Mà miệng đang há về bên ít hơn.', noEq: 'Ngậm miệng là bằng nhau, mà hai bên chưa bằng.', isEq: 'Bằng nhau thì Cá Sấu ngậm miệng con ạ.',
    toBig: 'Miệng há về phía giỏ là giỏ nhiều hơn.', toSmall: 'Miệng há về phía số là giỏ ít hơn.',
    me: 'Mình muốn nhiều hơn! Không, mình cơ!', fair: 'Con chia cho các bạn bằng nhau nhé.', fair3: 'Con chia thêm cho ba bạn bằng nhau nhé.', all: 'Mình chia cho hết dưa nhé.', uneq: 'Hai bạn này chưa bằng nhau.',
    eat: 'Ọt ọt! Bụng mình réo rồi!', oops: 'Ngoàm! Ơ, mình nuốt nhầm quả bóng bay rồi!', fly: 'Ối ối! Mình bay mất rồi, cứu mình với!', chase: 'Cá Sấu bay ra Quảng Trường! Mình đuổi theo nào.',
    same: 'Con chọn giỏ nhiều bằng thế cho tay kia nhé.', burp: 'Ợ! Bóng bay không ăn được, mình nhớ rồi!', half: 'Hai nửa dưa bằng nhau, hai anh em mỗi người một nửa!',
  };
  const NAME = { tho: 'Thỏ', heo: 'Heo', gau: 'Gấu' };

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#3fa552" stroke="${INK}" stroke-width="4"/><path d="M${x - 5} ${y - 9}Q${x - 10} ${y} ${x - 5} ${y + 9}M${x + 5} ${y - 9}Q${x + 10} ${y} ${x + 5} ${y + 9}" stroke="#b5ec8c" stroke-width="3" fill="none"/>`;
  const dots = (n, k = 5, px = 26) => { const c = Math.min(n, k), r = Math.ceil(n / k); return svg(c * 34, r * 34, c * px, range(0, n - 1).map(i => dot(17 + (i % k) * 34, 17 + Math.floor(i / k) * 34)).join('')); };
  // đầu cá sấu nhìn nghiêng: dir 1 há sang phải (<), -1 há sang trái (>), 0 ngậm miệng (=)
  const face = (dir, px = 92) => svg(130, 96, px, `<g ${dir < 0 ? 'transform="translate(130 0) scale(-1 1)"' : ''}>${dir ? `<path d="M52 48L116 20L112 76Z" fill="#ff8a94"/><path d="M50 48L118 22Q126 14 116 8L46 10Q8 12 8 48Q8 84 46 86L116 88Q126 82 118 74Z" fill="${GR}" ${st}/><path d="M72 40l5 13 8-19zM92 32l5 13 8-19zM72 56l5-13 8 18zM92 64l5-13 8 19z" fill="#fff" stroke="${INK}" stroke-width="3"/>` : `<path d="M46 20L112 26Q124 28 124 48Q124 70 112 72L46 78Q8 78 8 48Q8 20 46 20Z" fill="${GR}" ${st}/><path d="M52 50H122" ${st}/>`}<circle cx="42" cy="18" r="14" fill="#fff" ${st}/><circle cx="46" cy="18" r="6" fill="${INK}"/></g>`);
  const big = (t, z = 62) => `<span style="font-size:${z}px">${t}</span>`, esc = s => (s === '<' ? '&lt;' : s === '>' ? '&gt;' : '='), signBox = (t, z = 84) => `<div class="CT-c item" style="background:#c9f5b4;font-size:${z}px;min-width:80px">${t}</div>`;

  // ---------- vật trong cảnh
  const melon = (p, x = 0, y = 0, z = 0, r = .4) => { p.ball(x, y + r, z, r, '#2f9a48', { seg: 9 }); for (let i = 0; i < 3; i++) p.ring(x, y + r, z, r * .97, r * .13, '#a9e67c', { seg: 9, ry: .5 + i * PI / 3 }); p.cyl(x, y + r * 1.95, z, r * .1, r * .4, '#7a5236', { seg: 4 }); };
  const orange = (p, x = 0, y = 0, z = 0, r = .4) => { p.ball(x, y + r, z, r, '#ff9a2e', { seg: 9 }); p.ball(x + r * .25, y + r * 2, z, r * .38, '#57b84a', { seg: 6, sy: .3, sz: .6 }); };
  const heap = (p, a, b = 0, w = 5, g = .88) => { const n = a + b, k = Math.min(n, w), r = Math.ceil(n / w); for (let i = 0; i < n; i++) (i < a ? melon : orange)(p, ((i % w) - (k - 1) / 2) * g, .16, (Math.floor(i / w) - (r - 1) / 2) * g); };
  const mat = (r, c) => p => { p.disc(0, 0, r, '#ffffff', .15, { seg: 30 }); p.disc(0, 0, r - .18, c, .18, { seg: 30 }); };
  // giỏ mây có quả thò lên. a dưa, b cam
  const crate = (a = 5, b = 0) => p => { p.cyl(0, 0, 0, .82, .8, '#c98a4b', { r2: 1.05, seg: 14 }); for (const y of [.18, .46]) p.cyl(0, y, 0, .92 + y * .22, .1, '#e8b06c', { seg: 14 }); p.cyl(0, .74, 0, 1.12, .14, '#f0c587', { seg: 14 }); const n = Math.min(7, a + b); for (let i = 0; i < n; i++) { const t = i * 2 * PI / Math.max(1, n - 1), k = i ? .62 : 0; ((i % 2 && b) || !a ? orange : melon)(p, Math.cos(t) * k, i ? .62 : .8, Math.sin(t) * k, .36); } };
  const balloon = p => { p.ball(0, 0, 0, .8, '#ff4f6e', { seg: 14, sy: 1.18 }); p.cone(0, -1.12, 0, .17, .24, '#ff4f6e', { seg: 7 }); p.ball(-.28, .38, .58, .15, '#ffd0d8', { seg: 7, sy: 1.5, sz: .4 }); p.cyl(0, -2.4, 0, .025, 1.3, '#ffffff', { seg: 4 }); };
  const halfMelon = p => { const T = p.T; p.raw(new T.SphereGeometry(1, 16, 10, 0, PI), 0, 1, 0, 1, 1, 1, '#2f9a48', { ry: PI }); [[1, '#2f9a48', 0], [.93, '#f4ffdc', .02], [.84, '#ff5a62', .04]].forEach(([r, c, z]) => p.raw(new T.CircleGeometry(r, 26), 0, 1, z, 1, 1, 1, c, { flat: 1 })); for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .5, 1 + Math.sin(i * PI / 4) * .5, .06, .07, INK, { seg: 5, sy: 1.5, sz: .4 }); };

  // ---- Cá Sấu Bông: từng phần, mặt hướng +z. Bản lề miệng ở gốc của hai hàm
  const skull = p => { p.ball(0, .1, -.1, .98, GR, { seg: 16, sy: .84 }); for (const s of [-1, 1]) { p.ball(s * .48, .85, .08, .38, GR, { seg: 10 }); p.ball(s * .56, .95, .28, .29, '#ffffff', { seg: 11 }); p.ball(s * .66, .98, .47, .14, INK, { seg: 8 }); p.ball(s * .68, 1.05, .58, .05, '#ffffff', { seg: 5 }); p.ball(s * .84, -.08, .36, .2, '#ff9fb2', { seg: 8, sz: .8 }); } for (let i = 0; i < 3; i++) p.cone(0, .84 - i * .3, -.42 - i * .3, .22, .5, '#ffd23f', { seg: 5, rx: -.5 - i * .35 }); };
  const jawU = p => { p.soft(0, .02, .95, 1.32, .5, 2.1, GR, { b: .22 }); p.soft(0, -.03, .95, 1.1, .1, 1.85, '#ff8a94', { b: .04 }); for (const s of [-1, 1]) { p.ball(s * .32, .55, 1.72, .2, GR2, { seg: 9, sy: .7 }); p.ball(s * .32, .62, 1.84, .07, INK, { seg: 6 }); for (let i = 0; i < 4; i++) p.cone(s * .56, .06, .6 + i * .4, .14, .32, '#ffffff', { seg: 6, rx: PI }); } for (const x of [-.24, .24]) p.cone(x, .06, 1.95, .14, .32, '#ffffff', { seg: 6, rx: PI }); };
  const jawL = p => { p.soft(0, -.42, .88, 1.24, .4, 1.96, GR2, { b: .18 }); p.soft(0, -.08, .85, 1.04, .1, 1.7, '#ff8a94', { b: .04 }); p.soft(0, -.03, .85, .66, .14, 1.4, '#ff5d7c', { b: .06 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.cone(s * .53, -.06, .4 + i * .4, .12, .26, '#ffffff', { seg: 6 }); };
  const trunk = p => { p.ball(0, 0, 0, 1.22, GR, { seg: 24, sy: 1.08, sz: .95 }); p.ball(0, -.06, .5, .84, CREAM, { seg: 24, sy: 1.06, sz: .9 }); for (let i = 0; i < 4; i++) p.box(0, -.56 + i * .3, .49 + .756 * Math.sqrt(1 - ((-.47 + i * .3) / .89) ** 2), .26, .055, .05, '#d98f5a', { flat: 1 }); };
  const base = p => { for (const s of [-1, 1]) { p.ball(s * .95, .42, .85, .5, GR, { seg: 10, sz: 1.3 }); p.ball(s * 1.02, .5, 1.42, .44, '#8fe07a', { seg: 10, sz: .45 }); p.ball(s * 1.02, .42, 1.6, .2, '#ff9fb2', { seg: 8, sz: .3 }); for (const k of [-1, 0, 1]) p.ball(s * 1.02 + k * .22, .74 - Math.abs(k) * .06, 1.58, .085, '#ff9fb2', { seg: 6, sz: .4 }); } for (let i = 0; i < 6; i++) { p.ball(.95 + i * .4, .46 - i * .035, -.75 + i * .03, .52 - i * .075, GR, { seg: 9 }); if (i) p.cone(.95 + i * .4, .85 - i * .1, -.75, .15, .34, '#ffd23f', { seg: 5 }); } };
  const arm = s => p => { p.ball(s * .55, 0, 0, .7, GR, { seg: 10, sy: .42, sz: .42 }); p.ball(s * 1.12, 0, .02, .33, '#8fe07a', { seg: 9 }); };
  const bow = p => { for (const s of [-1, 1]) p.cone(s * .52, 0, 0, .34, .5, '#ff4f6e', { seg: 9, rz: s * PI / 2 }); p.ball(0, 0, .02, .19, '#ffd23f', { seg: 8 }); };
  // đầu cá sấu con ngồi trên thùng (bệ của phần phân loại), vẽ tĩnh. k: '<' há sang phải, '>' há sang trái, '=' ngậm miệng
  const pup = (k, c) => p => p.at(0, 0, -2.3, 0, q => {
    q.soft(0, 0, 0, 2.5, 1.15, 1.8, c, { b: .15 }); q.box(0, 1.06, 0, 2.7, .16, 2, CREAM);
    q.at(k === '>' ? .7 : -.7, 2.1, .2, k === '>' ? -1.38 : 1.38, h => { skull(h); const part = (a, f) => { const old = h.M, T = h.T; h.M = old.clone().multiply(new T.Matrix4().makeTranslation(0, -.12, .4)).multiply(new T.Matrix4().makeRotationX(a)); f(h); h.M = old; }; part(k === '=' ? 0 : -.42, jawU); part(k === '=' ? 0 : .4, jawL); }, .98);
  });
  const LOOK = {
    tho: { kind: 'rabbit', color: '#fff4f0', top: '#ff8fb8', bottom: '#c9568c', hat: 'bow', hatColor: '#ff5d8f' },
    heo: { kind: 'pig', color: '#ffb3c4', top: '#5fb8f3', bottom: '#2f6fb8' },
    gau: { kind: 'panda', top: '#ffb52e', bottom: '#d9702e', color: '#ffffff', belly: '#fff3df' },
  };

  async function steps(m, lv) {
    const B = C.blocks.market, Q = C.blocks.plaza, bx = B.x, bz = B.z, D = POOL[lv], L1 = lv === 1, P = C.player, giver = m.npc('nmarket'), say = l => m.say(l, 'khach');
    m.clean(() => { if (giver) { giver.to = null; giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const tick = f => { let l = 0; const k = t => { const dt = Math.min(.05, l ? t - l : .016); l = t; f(t, dt); }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); return () => C.W.ticks.delete(k); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2.4, dist: 15, pitch: .32, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, tag = (html, x, y, z) => m.label(html, { x, y, z }, { far: 300, ref: 23, min: .6, max: 1.1 });
    const guest = (id, x, z) => { const r = m.prop(() => { }, x, 0, z, { s: 1.3 }), v = C.villager(LOOK[id]); r.id = id; r.anim = 'idle'; r.g.add(v.g); tick(t => v.pose(r.anim, t)); return r; };

    // ---- Cá Sấu Bông sống dậy
    const cr = m.prop(base, bx, 0, bz - .8, { s: 1.12, sr: 2 }), part = (f, y, z = 0, x = 0) => { const g = mesh(f); g.position.set(x, y, z); cr.g.add(g); return g; }, tr = part(trunk, 1.35), ar = [-1, 1].map(s => part(arm(s), 1.95, .2, s * .92)), bw = part(bow, 2.4, 1.05), hd = part(skull, 3.25, .1), ju = mesh(jawU), jl = mesh(jawL);
    for (const j of [ju, jl]) { j.position.set(0, -.12, .4); hd.add(j); }
    Object.assign(cr, { face: 0, open: .25, fat: 1, arms: 0, lean: 0, talk: false }); let f0 = 1, bite = 0;
    tick((t, dt) => {
      const k = Math.min(1, dt * (C.auto ? 30 : 7)), to = (v, w) => v + (w - v) * k; f0 = to(f0, cr.fat + Math.sin(t * 2) * .012); bite = Math.max(0, bite - dt * 1.6);
      hd.rotation.y = to(hd.rotation.y, cr.face * 1.42); hd.position.y = 3.25 + (f0 - 1) * 1.25; hd.rotation.z = Math.sin(t * 1.4) * .025; const o = bite ? Math.abs(Math.sin(bite * 9)) : cr.talk ? .3 + Math.abs(Math.sin(t * 9)) * .55 : cr.open;
      ju.rotation.x = to(ju.rotation.x, -o * .5); jl.rotation.x = to(jl.rotation.x, o * .46); tr.scale.setScalar(f0); tr.position.y = 1.35 * (.55 + f0 * .45); bw.position.set(0, 2.4 + (f0 - 1) * 1.45, 1.05 + (f0 - 1) * .55);
      ar.forEach((a, i) => { const s = i ? 1 : -1; a.position.set(s * (.92 + (f0 - 1) * 1.05), 1.95 + (f0 - 1) * .6, .2 + (f0 - 1) * .2); a.rotation.z = to(a.rotation.z, -s * (cr.arms ? .02 : .85)); }); cr.g.rotation.z = to(cr.g.rotation.z, cr.lean);
    });
    const croc = async l => { cr.talk = true; try { await say(l); } finally { cr.talk = false; } }, chomp = () => { bite = 1; G.sfx('pop'); };
    if (giver) m.npcTo('nmarket', bx + 12.9, bz + 6).catch(() => { });
    m.shot({ x: bx, z: bz + 2.6, y: 2.8, yaw: 0, dist: 15, pitch: .34 }); await m.go({ x: bx - .5, z: bz + 6 }, { say: L.hi, icon: '👣' }); m.shot(null);

    // ---- 1. quay miệng Cá Sấu về bên nhiều hơn
    {
      const v = pick(D.turn), [a, b] = lv === 3 ? v.map(x => x[0] + x[1]) : v, good = Math.sign(b - a), z = bz + 1.2, X = 7.4, keep = [-1, 1].flatMap((s, i) => [m.prop(mat(2.75, i ? '#ffd9e2' : '#d6efff'), bx + s * X, 0, z, { shadow: false }), m.prop(p => (lv === 3 ? heap(p, ...v[i]) : heap(p, v[i])), bx + s * X, 0, z, { shadow: false })]);
      let k = null, up = 0; const at = x => () => ({ x: bx + x * (1 - up * .35), y: 3 + up * 2.6, z: z - up }), html = i => `<div class="CT-c item">${big(lv === 3 ? v[i].join('+') : v[i], 66)}</div>`, lab = [m.label(html(0), at(-X), { far: 300, ref: 24, max: 1.1 }), m.label(html(1), at(X), { far: 300, ref: 24, max: 1.1 })], sg = m.label(signBox('?'), () => ({ x: bx, y: 5.7, z: z - 1 }), { far: 300, ref: 24, max: 1.1 });
      const set = d => { k = d; cr.face = d || 0; cr.open = d === null ? .25 : d ? 1 : 0; sg.el.firstChild.innerHTML = d === null ? '?' : esc(d > 0 ? '<' : d < 0 ? '>' : '='); G.sfx('pop'); };
      await m.make({ key: 'quay-' + v.map(x => [].concat(x).join('va')).join('-'), label: `${lv === 3 ? v.map(x => x.join(' + ')).join(' và ') : v.join(' và ')}: dấu lớn hơn, bé hơn, bằng`, okAt: [10, 3.6], shot: { z: -3, y: 3.2, dist: 24, pitch: .56 },
        build: q => { q.pad(L1 ? -2.6 : -3.9, .3, face(-1), () => set(-1), { color: '#8fd3ff', y: 1.5 }); if (!L1) q.pad(0, .3, face(0), () => set(0), { color: '#ffd97a', y: 1.5 }); q.pad(L1 ? 2.6 : 3.9, .3, face(1), () => set(1), { color: '#ff9fc4', y: 1.5 }); },
        check: () => k === good || { k }, reset: () => set(null), wrong: () => set(good ? -good : 1), solve: async fast => { if (!fast) await m.nap(400); set(good); if (!fast) await m.nap(900); },
        ask: [lv === 3 ? S.side3(...v) : S.side(...v), L.turn, ...(L1 ? [] : [L.shut])],
        explain: r => (r.k === null ? [L.none] : [...(lv === 3 ? [S.sum(...v[0]), S.sum(...v[1])] : [S.cmp(Math.max(a, b), Math.min(a, b))]), good ? (r.k ? L.less : L.noEq) : L.isEq]), brief: () => [...(lv === 3 ? [S.sum(...v[0]), S.sum(...v[1])] : []), good ? S.cmp(Math.max(a, b), Math.min(a, b)) : L.isEq],
        after: async () => { await Promise.all([m.tween(700, u => { up = u; }), m.say(S.read(a, b))]); if (good) chomp(); await m.nap(500); } });
      [...keep, ...lab, sg].forEach(x => x.remove()); cr.face = 0; cr.open = .25;
    }

    // ---- 2. đàn cá sấu con: mỗi giỏ về đúng dấu
    {
      const n = pick(D.ref); let vals;
      if (L1) vals = [...some(range(1, n - 2), 2), ...some(range(n + 2, n + 4), 2)]; else { const lo = lv === 2 ? [n - 1, n - 3] : [n - 1, n - 2], hi = lv === 2 ? [n + 1, n + 3] : [n + 1, n + 2]; vals = [n, pick(lo), pick(hi)]; vals.push(pick([...lo, ...hi].filter(x => !vals.includes(x)))); }
      cr.g.visible = false; const bins = (L1 ? ['<', '>'] : ['<', '=', '>']).map((k, i) => ({ id: k, y: 4.7, html: `<span style="font-size:60px;display:flex;align-items:center;gap:8px">🧺 <span style="color:#2f8f45">${esc(k)}</span> ${n}</span>${L1 ? dots(n) : ''}`, build: pup(k, ['#8fd3ff', '#ffd97a', '#ff9fc4'][L1 && i ? 2 : i]) }));
      await m.sort({ key: `giodau-${n}-${lv}`, label: `So từng giỏ với ${n}`, gap: L1 ? 9 : 7.4, shot: { y: 3, dist: 22.5, pitch: .6 }, bins, items: vals.map(t => { const s = lv === 3 ? pick(SUM[t]) : null; return { t, s, bin: sgn(t, n), build: crate(s ? s[0] : t, s ? s[1] : 0), html: L1 ? dots(t, 5, 36) : s ? big(`${s[0]}🍉 + ${s[1]}🍊`, 42) : big(`${t}🍉`, 50) }; }),
        ask: lv === 3 ? S.ref(n) : [S.ref(n), L.toBig, L.toSmall], show: it => m.say(it.s ? S.has2(...it.s) : S.has(it.t)), explain: (it, o) => [it.s ? S.sum(...it.s) : it.t === n ? S.read(n, n) : S.cmp(it.t, n), S.sign(o.id, n)], brief: it => [...(it.s ? [S.sum(...it.s)] : []), it.t === n ? S.read(n, n) : S.cmp(it.t, n)],
        placed: async it => { const s = bins.findIndex(b => b.id === it.bin), t = m.prop(crate(it.t), P.x, 2.4, P.z, { s: .8, shadow: false }); G.sfx('star'); await t.move(P.x + (s - (bins.length - 1) / 2) * .3, 2.6, P.z - 2.6, 420, 1.6); t.remove(); } });
      cr.g.visible = true;
    }

    // ---- 3. chia đều cho các bạn thú
    const ids = L1 ? ['tho', 'heo'] : ['tho', 'heo', 'gau'], xs = L1 ? [-3, 4.4] : [-4.6, 1, 6.6], pals = ids.map((id, i) => guest(id, bx + xs[i], bz + .9));
    {
      const v = pick(D.share), k = ids.length, each = lv === 3 ? v[0] : v[0] / v[1], have = lv === 3 ? G.shuffle(v[1]) : ids.map(() => 0), n = each * k - have.reduce((a, b) => a + b, 0), C2 = ['#ffd9e2', '#d6efff', '#fff0b8'], keep = xs.map((x, i) => m.prop(mat(1.75, C2[i]), bx + x, 0, bz + 8, { shadow: false }));
      const slot = (i, j) => [bx + xs[i] + (j % 3 - 1) * .9, .16, bz + 8 + (Math.floor(j / 3) - .5) * .92], home = i => [bx - 10 + (i % 2) * .95, .06, bz + 3 + Math.floor(i / 2) * .95], one = p => melon(p); keep.push(m.prop(p => { p.slab(0, 0, 2.3, Math.ceil(n / 2) * .95 + .5, '#ffffff', .07); p.slab(0, 0, 2, Math.ceil(n / 2) * .95 + .2, '#ffb98a', .1); }, bx - 9.52, 0, bz + 3 + (Math.ceil(n / 2) - 1) * .475, { shadow: false }));
      have.forEach((h, i) => { for (let j = 0; j < h; j++) keep.push(m.prop(one, ...slot(i, j), { shadow: false })); });
      const all = range(0, n - 1).map(i => m.prop(one, ...home(i), { shadow: false })), pile = all.slice(), log = [], cnt = i => have[i] + log.filter(q => q === i).length, lab = [];
      const give = async (i, ms = 420) => { if (!pile.length || cnt(i) > 5) { G.sfx('wrong'); return; } const r = pile.pop(), j = cnt(i); log.push(i); await r.move(...slot(i, j), ms, 2.2); }, back = async (ms = 300) => { if (!log.length) return; log.pop(); const r = all[pile.length]; pile.push(r); await r.move(...home(pile.length - 1), ms, 1.8); }, clear = () => { while (log.length) back(200).catch(() => { }); };
      cr.open = .8; if (!L1) cr.move(bx - 9.6, 0, bz - 1.2, 500).catch(() => { });
      await scene({ x: bx + .6, z: bz + 2.6, dist: 16.5 }, async () => { pals.forEach(p => { p.anim = 'cheer'; }); await say(L.me); pals.forEach(p => { p.anim = 'idle'; }); });
      await m.make({ key: `chia-${lv === 3 ? each + '-' + have.join('va') : v.join('-')}`, label: lv === 3 ? `Có ${have.join(', ')}, chia thêm ${n} cho bằng nhau` : `Chia đều ${n} quả cho ${k} bạn`, okAt: [9.8, 3.6], shot: { x: 0, z: -1.6, y: 1.6, dist: 24.5, pitch: .58 },
        build: q => { xs.forEach((x, i) => q.pad(x, -3, '➕', () => give(i), { color: ['#ff9fc4', '#8fd3ff', '#ffd97a'][i], y: .9, r: 1.5 })); q.pad(-9.5, 4, '↩️', () => back(), { color: '#ffb98a', y: 1.4 }); },
        check: () => (!pile.length && xs.every((_, i) => cnt(i) === each)) || { left: pile.length, c: xs.map((_, i) => cnt(i)) }, reset: clear, wrong: () => { clear(); const t = xs.map((_, i) => each - have[i]), i = t.findIndex(x => x > 0), j = t.findIndex((x, q) => q !== i && each < 6); t[i]--; t[j]++; t.forEach((c, q) => { for (let s = 0; s < c; s++) give(q, 100).catch(() => { }); }); },
        solve: async fast => { clear(); while (pile.length) { const i = xs.map((_, q) => q).sort((p, q) => cnt(p) - cnt(q))[0]; if (fast) give(i, 60).catch(() => { }); else { G.sfx('pop'); await give(i, 520); } } },
        ask: lv === 3 ? [S.rest(n), L.fair3] : [S.pile(n, k), L.fair], explain: r => { if (r.left) return [S.left(r.left), L.all]; const o = r.c.map((c, i) => [c, i]).sort((p, q) => q[0] - p[0]), h = o[0], l = o[o.length - 1]; return [S.own(NAME[ids[h[1]]], h[0]), S.own(NAME[ids[l[1]]], l[0]), L.uneq]; }, brief: () => S.each(each),
        after: async () => { cr.open = 0; xs.forEach((x, i) => { lab.push(tag(`<div class="CT-c item">${each}</div>`, bx + x, 5.1, bz + .9)); if (i) lab.push(tag(signBox('=', 60), bx + (x + xs[i - 1]) / 2, 5.1, bz + .9)); }); pals.forEach(p => { p.anim = 'cheer'; }); await m.say(S.why(each)); } });
      [...keep, ...all, ...lab].forEach(x => x.remove()); pals.forEach(p => { p.anim = 'idle'; }); cr.open = .25; if (!L1) cr.move(bx, 0, bz - .8, 500).catch(() => { });
    }

    // ---- 4. (mức 2, 3) nhiều hơn mấy, ít hơn mấy
    if (!L1) {
      const v = pick(D.more), [tho, heo, gau] = pals, a = v[0], pig = lv === 3 ? a + v[1] : 0, d = lv === 3 ? v[2] : v[1], s = lv === 3 ? -1 : v[2], from = lv === 3 ? pig : a, n = from + s * d, X = lv === 3 ? [-8.2, -4, 5.4] : [-5.4, 9.4, 5.4], Z = bz - 1.2;
      [tho, heo, gau].forEach((g, i) => g.move(bx + X[i], 0, Z, 500).catch(() => { })); heo.g.visible = lv === 3; const keep = [m.prop(p => { mat(1.75, '#ffd9e2')(p); heap(p, a, 0, 4, .78); }, bx + X[0], 0, Z + 2.3, { shadow: false }), m.prop(mat(1.75, '#fff0b8'), bx + X[2], 0, Z + 2.3, { shadow: false }), tag(`<div class="CT-c item">${a}</div>`, bx + X[0], 4.4, Z)]; if (lv === 3) keep.push(m.prop(mat(1.75, '#d6efff'), bx + X[1], 0, Z + 2.3, { shadow: false }), tag(`<div class="CT-c item">${big('+' + v[1], 50)}</div>`, bx + X[1], 4.4, Z)); const q = tag('<div class="CT-c item" style="background:#ffe98a">?</div>', bx + X[2], 4.4, Z);
      await m.count({ key: `hon-${a}-${lv === 3 ? v[1] + '-' : s > 0 ? 'nhieu-' : 'it-'}${d}`, label: lv === 3 ? `Hơn ${a} là ${v[1]}, rồi ít hơn ${d}` : `${s > 0 ? 'Nhiều' : 'Ít'} hơn ${a} là ${d} quả`, n, item: { icon: '🍉', build: p => melon(p, 0, 0, 0, .62) },
        ask: lv === 3 ? [S.own(NAME.tho, a), S.hon(v[1]), S.ask('Gấu', 'Heo', d, s)] : [S.own(NAME.tho, a), S.ask('Gấu', 'Thỏ', d, s)], explain: g => [S.got(g), ...(lv === 3 ? [S.on(a, v[1])] : []), (s > 0 ? S.on : S.off)(from, d)], brief: () => [...(lv === 3 ? [S.whyG(a, v[1], 1)] : []), S.whyG(from, d, s)],
        after: async () => { keep.push(m.prop(p => heap(p, n, 0, 4, .78), bx + X[2], 0, Z + 2.3, { shadow: false })); q.el.firstChild.textContent = n; gau.anim = 'cheer'; await m.say(S.whyG(from, d, s)); gau.anim = 'idle'; } });
      [...keep, q].forEach(x => x.remove()); heo.g.visible = true;
    }

    // ---- 5. Cá Sấu đói bụng: chỉ ăn giỏ đúng điều kiện, bụng to dần
    {
      pals.forEach((g, i) => g.move(bx + [-8.6, 5.6, 8.4][i], 0, bz - 1, 400).catch(() => { })); let ok, bad, ask, key, lb, ex; const n = pick(D.eat);
      if (L1) { ok = range(n + 1, n + 3); bad = some(range(1, n - 1), 3); ask = S.eatM(n); key = 'nhieu-hon-' + n; lb = `🧺 &gt; ${n}`; ex = x => [S.has(x), S.cmp(x, n)]; }
      else if (lv === 2) { ok = some([n - 1, n - 2, n - 4, n - 6], 3); bad = [n, n + 1, n + 3]; ask = S.eatL(n); key = 'it-hon-' + n; lb = `🧺 &lt; ${n}`; ex = x => [S.has(x), x === n ? S.noeq(n, 'ít') : S.cmp(x, n)]; }
      else { const [a, b] = n; ok = some(range(a + 1, b - 1), 3); bad = some([a, b, a - 2, b + 2], 3); ask = S.eatB(a, b); key = `giua-${a}-${b}`; lb = `${a} &lt; 🧺 &lt; ${b}`; ex = x => [S.has(x), x === a ? S.noeq(a, 'nhiều') : x === b ? S.noeq(b, 'ít') : S.cmp(x, x < a ? a : b)]; }
      const sg = m.label(signBox(lb, 52), () => ({ x: bx - 4.4, y: L1 ? 5.5 : 4, z: bz - .8 }), { far: 300, ref: 26, max: 1 }); cr.open = .9;
      await m.collect({ key: 'an-' + key, label: lv === 3 ? `Số ở giữa ${n[0]} và ${n[1]}` : `Số ${L1 ? 'nhiều' : 'ít'} hơn ${n}`, shot: { x: bx, z: bz + 5.4, y: 2.2, yaw: 0, dist: 24, pitch: .56 }, spots: [[-9, 2.8], [-3, 2.8], [3, 2.8], [9, 2.8], [-6, 9.6], [6, 9.6]].map(a => ({ x: bx + a[0], z: bz + a[1] })), items: [...ok, ...bad].map((x, i) => ({ ok: i < ok.length, x, build: crate(x), html: L1 ? dots(x, 3, 32) : big(x, 60) })),
        ask: again => (again ? croc(ask) : croc([L.eat, ask])), explain: o => ex(o.x), brief: o => ex(o.x),
        found: async o => { const t = m.prop(crate(o.x), P.x, 2.2, P.z, { shadow: false }); cr.open = 1; await t.move(bx, 3.3, bz + 1, 560, 2.4); t.remove(); chomp(); cr.fat += .11; await m.nap(420); } });
      sg.remove(); cr.open = .25;
    }

    // ---- bất ngờ: nuốt nhầm bóng bay, phồng tròn rồi bay mất
    const T = { x: Q.x, z: Q.z + 1.2 }; let stop;
    await scene({ x: bx, z: bz, y: 5.2, dist: 22, pitch: .2 }, async () => {
      if (Math.hypot(P.x - bx, P.z - bz - 5) > 1 || C.auto) await m.walk(bx - 4.4, bz + 4.2); P.yaw = 2.4; const b = m.prop(balloon, bx + 9, 5.2, bz + 1.2, { shadow: false }); cr.face = 1; cr.open = 1; await b.move(bx + 2.6, 4, bz - .5, 1700, .6); b.remove(); chomp(); cr.fat = 1.95; cr.arms = 1; G.sfx('wrong'); await m.nap(700); cr.face = 0; pals.forEach(p => { p.anim = 'cheer'; });
      await croc(L.oops); await Promise.all([croc(L.fly), m.tween(2400, u => { cr.g.position.y = .14 + u * 4.2; cr.g.rotation.y = Math.sin(u * 14) * .4; })]);
    });
    let yaw = 0; cr.fat = 1.6; const s0 = cr.g.scale.x; cr.g.scale.setScalar(s0 * .62); stop = tick((t, dt) => { const dx = T.x - P.x, dz = T.z - 4 - P.z, d = Math.hypot(dx, dz) || 1, a = Math.min(13, d), k = Math.min(1, dt * 5), g = cr.g; yaw += dt * 1.1; g.position.x += (P.x + dx / d * a - g.position.x) * k; g.position.z += (P.z + dz / d * a - g.position.z) * k; g.position.y += (3 + Math.sin(t * 2.4) * .5 - g.position.y) * k; g.rotation.y = yaw; cr.lean = Math.sin(t * 1.7) * .22; });
    if (giver) m.nap(3000).then(() => { giver.to = null; giver.x = Q.x - 12.8; giver.z = Q.z + 8.5; }).catch(() => { });
    await m.go('plaza', { say: L.chase, icon: '🐊', r: 4 }); stop(); m.freeze(true); m.shot({ x: Q.x, z: Q.z + 9.4, y: 4.6, yaw: 0, dist: 23.5, pitch: .36 }); cr.g.scale.setScalar(s0); pals.forEach((g, i) => { g.g.position.x = g.x = Q.x + [-10.6, 10.6, 12.6][i]; g.g.position.z = g.z = Q.z + 1; g.anim = 'idle'; });

    // ---- 6. hai tay hai giỏ bằng nhau thì hạ xuống
    const G0 = cr.g; G0.position.set(T.x, 4.7, T.z); G0.rotation.y = 0; cr.lean = .3; cr.fat = 1.8; cr.arms = 1; cr.open = .5; await m.nap(1100);
    const hang = (s, a, b) => { const h = mesh(p => { p.cyl(0, -1.15, 0, .05, 1.2, '#7a5236', { seg: 5 }); for (const k of [-1, 1]) p.cyl(k * .5, -1.62, 0, .035, .72, '#7a5236', { seg: 4, rz: k * .85 }); p.at(0, -2.4, 0, 0, crate(a, b), .92); }); h.position.set(s * 2.85, 2.4, .3); G0.add(h); tick(() => { h.rotation.z = -G0.rotation.z; }); return h; };
    {
      const n = pick(D.bal), own = lv === 3 ? G.shuffle(SUM[n]) : null; hang(-1, own ? own[0][0] : n, own ? own[0][1] : 0); let opts;
      if (L1) opts = [n, n + pick([-1, 1]), n + 2].map(t => ({ t, html: dots(t, 3, 40) })); else { const good = own ? own[1] : pick(SUM[n]), o = some([n - 1, n + 1, n + 2, n - 2].filter(t => SUM[t]), 2); opts = [good, ...o.map(t => pick(SUM[t]))].map(s => ({ t: s[0] + s[1], s, html: big(`${s[0]} + ${s[1]}`, 60) })); }
      const lb = m.label(`<div class="CT-c item">${L1 ? dots(n, 5, 36) : big(own ? own[0].join(' + ') : n, 56)}</div>`, () => ({ x: T.x - 6, y: 5.6, z: T.z }), { far: 300, ref: 25, max: 1 });
      await m.choose({ key: `bang-${lv === 3 ? own[0].join('va') : n}-${lv}`, label: lv === 3 ? `Tổng nào bằng ${own[0].join(' + ')}` : `Giỏ nào bằng ${n}`, at: 'plaza', gap: 6.8, shot: { y: 4.6, dist: 23.5, pitch: .36 }, options: opts.map(o => ({ ...o, ok: o.t === n, y: 2.3, build: p => p.at(0, .1, -.5, 0, crate(o.s ? o.s[0] : o.t, o.s ? o.s[1] : 0), .95) })),
        ask: [own ? S.bag2(...own[0]) : S.bag(n), L.same], explain: o => [...(o.s ? [S.sum(...o.s)] : [S.has(o.t)]), ...(own ? [S.sum(...own[0])] : [S.cmp(o.t, n)])], brief: o => [...(o.s ? [S.sum(...o.s)] : []), S.cmp(o.t, n)],
        after: async o => { const t = m.prop(crate(o.s ? o.s[0] : o.t, o.s ? o.s[1] : 0), P.x, 2, P.z, { shadow: false }); await t.move(T.x + 3.4, 4.6, T.z + .3, 700, 1.5); t.remove(); hang(1, o.s ? o.s[0] : o.t, o.s ? o.s[1] : 0); cr.lean = 0; G.sfx('star'); await m.say(S.both(n)); } });
      lb.remove();
    }

    // ---- kết: ợ một tiếng, bóng bay và mưa dưa; quả dưa khổng lồ chẻ đôi bằng nhau
    m.freeze(true); m.shot({ x: T.x, z: T.z + 3, y: 3.3, yaw: 0, dist: 17.5, pitch: .3 }); C.pal.spot = { x: T.x + 4.2, z: T.z + 4.8 }; await Promise.all([m.walk(T.x - 4.2, T.z + 4.8), m.tween(1500, u => { G0.position.y = 4.7 - u * 3.5; })]); P.yaw = 0; C.pal.yaw = 0;
    cr.open = 1; bite = 0; const b = m.prop(balloon, T.x, 5.6, T.z + 2, { shadow: false }); G.sfx('wrong'); b.move(T.x + 3, 13, T.z - 2, 3200).then(() => b.remove()).catch(() => { }); cr.fat = 1.15;
    range(0, 13).forEach(i => { const t = i * PI / 6.5, r = 6 + (i % 3) * 1.1, q = m.prop(p => (i % 3 ? melon : orange)(p, 0, 0, 0, .46), T.x, 4.6, T.z + 1.6, { shadow: false }); q.move(T.x + Math.cos(t) * r * 1.15, 0, T.z + 1.5 + Math.sin(t) * r * .55, 900 + i * 60, 3 + i % 3).catch(() => { }); });
    await Promise.all([croc(L.burp), m.tween(900, u => { G0.position.y = 1.2 * (1 - u) + .14; })]); cr.arms = 0; cr.open = .5; [...G0.children].slice(-2).forEach(h => { h.visible = false; });
    pals.forEach((g, i) => g.move(T.x + [-7.6, 7.4, 9.2][i], 0, T.z + 1.6, 500).catch(() => { }));
    const whole = m.prop(p => melon(p, 0, 0, 0, 1.25), T.x, 7, T.z + 4.4, { sr: 1.4 }); await whole.move(T.x, 0, T.z + 4.4, 600); G.sfx('pop'); await m.nap(350); whole.remove();
    const hs = [-1, 1].map(s => m.prop(halfMelon, T.x + s * .3, 0, T.z + 4.4, { s: 1.15 })); await Promise.all(hs.map((h, i) => h.move(T.x + (i ? 1 : -1) * 1.9, 0, T.z + 4.4, 600, .4))); tag(signBox('=', 76), T.x, 1.1, T.z + 4.7);
    pals.forEach(p => { p.anim = 'cheer'; }); if (giver) giver.anim = 'cheer'; G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); m.play('cheer', 1500).catch(() => { }); chomp(); await m.say(L.half);
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.forEach(x => o.add(x)), up = (a, b) => add(S.cmp(a, b), S.cmp(b, a));
    for (const lv of [1, 2]) for (const [a, b] of POOL[lv].turn) { add(S.side(a, b), S.read(a, b)); up(a, b); } for (const [a, b] of POOL[3].turn) { const [x, y] = [a[0] + a[1], b[0] + b[1]]; add(S.side3(a, b), S.read(x, y)); up(x, y); }
    for (const t in SUM) for (const s of SUM[t]) add(S.sum(...s), S.has2(...s), S.bag2(...s)); for (let n = 1; n <= 17; n++) add(S.has(n));
    for (const n of POOL[1].ref) { add(S.ref(n), S.sign('<', n), S.sign('>', n)); for (let x = 1; x <= n + 4; x++) if (x !== n) add(S.cmp(x, n)); } for (const lv of [2, 3]) for (const n of POOL[lv].ref) { add(S.ref(n), S.read(n, n), ...'<=>'.split('').map(k => S.sign(k, n))); for (let x = n - 3; x <= n + 3; x++) add(S.cmp(x, n)); }
    for (const lv of [1, 2]) for (const [n, k] of POOL[lv].share) add(S.pile(n, k), S.each(n / k), S.why(n / k)); for (const [e, h] of POOL[3].share) add(S.rest(e * 3 - h.reduce((a, b) => a + b, 0)), S.each(e), S.why(e)); for (let n = 1; n <= 12; n++) add(S.left(n)); for (const w of Object.values(NAME)) for (let n = 0; n <= 6; n++) add(S.own(w, n));
    for (const [a, d, s] of POOL[2].more) add(S.own('Thỏ', a), S.ask('Gấu', 'Thỏ', d, s), (s > 0 ? S.on : S.off)(a, d), S.whyG(a, d, s)); for (const [a, b, d] of POOL[3].more) add(S.own('Thỏ', a), S.hon(b), S.ask('Gấu', 'Heo', d, -1), S.on(a, b), S.off(a + b, d), S.whyG(a, b, 1), S.whyG(a + b, d, -1)); for (let n = 1; n <= 13; n++) add(S.got(n));
    for (const n of POOL[1].eat) { add(S.eatM(n)); for (let x = 1; x < n; x++) add(S.cmp(x, n)); } for (const n of POOL[2].eat) add(S.eatL(n), S.noeq(n, 'ít'), S.cmp(n + 1, n), S.cmp(n + 3, n)); for (const [a, b] of POOL[3].eat) add(S.eatB(a, b), S.noeq(a, 'nhiều'), S.noeq(b, 'ít'), S.cmp(a - 2, a), S.cmp(b + 2, b));
    for (const lv of [1, 2, 3]) for (const n of POOL[lv].bal) { add(S.bag(n), S.both(n)); for (const t of [n - 2, n - 1, n + 1, n + 2]) add(S.cmp(t, n)); }
    return [...o];
  };

  C.mission({ id: 'cansokem', kid: 'bum', area: 'so', skill: 'so.sosanh', title: 'Trọng tài và Cá Sấu Bông', icon: '🐊', giver: 'nmarket', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, hôm nay chợ mình có hội chia quà!`, 'Con làm trọng tài, chia cho thật công bằng nhé?'], end: 'Trọng tài công bằng quá! Cả hội chợ cám ơn con!', steps, lines });
})();


// Nhiệm vụ "Nhà hát Câu Ngắn": bé là nhà viết kịch. Ghép câu sao thì diễn viên thú diễn y như vậy, kể cả câu ngược "Chuối ăn Khỉ". Rồi đi tìm bạn Dấu Chấm để Ếch thôi nhảy
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)], some = (l, n) => G.shuffle(l).slice(0, n);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = u => (u = clamp(u), u * u * (3 - 2 * u)), sin = Math.sin, abs = Math.abs;
  if (!G.learn.SKILLS['tv.cau']) Object.assign(G.learn.SKILLS, { 'tv.cau': 'Ghép câu ngắn' });

  // ---------- hình trên thẻ
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = s => `<svg viewBox="0 0 100 100" style="width:78px;height:78px;display:block">${s}</svg>`;
  const man = (x, y, c = '#ffd97a', arm = 'M0 26L-14 38M0 26L14 38') => `<g transform="translate(${x} ${y})"><path d="M0 14V44M0 44L-10 62M0 44L10 62${arm}" ${st} fill="none"/><circle r="13" fill="${c}" ${st}/></g>`;
  const cube = (x, y, w, c = '#ff7a6b') => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="${c}" ${st}/>`;
  const HEX = { đỏ: '#f2384f', vàng: '#ffcf33', xanh: '#3f9cf0' };
  const capSvg = c => svg(`<path d="M22 62C22 22 78 22 78 62Z" fill="${c}" ${st}/><path d="M8 66C30 54 70 54 92 66C70 78 30 78 8 66Z" fill="${c}" ${st}/><circle cx="50" cy="28" r="7" fill="#fff" ${st}/>`);
  const carSvg = c => svg(`<path d="M10 40H78V66H10Z" fill="${c}" ${st}/><path d="M78 46L94 24" ${st}/><circle cx="28" cy="72" r="12" fill="#fff" ${st}/><circle cx="62" cy="72" r="12" fill="#fff" ${st}/>`);
  const ballSvg = c => svg(`<circle cx="50" cy="50" r="38" fill="${c}" ${st}/><path d="M16 36Q50 58 84 36M16 64Q50 42 84 64" fill="none" stroke="#fff" stroke-width="7"/><circle cx="50" cy="50" r="38" fill="none" ${st}/>`);
  const blot = c => svg(`<path d="M50 12C74 8 92 28 86 48C96 70 72 92 50 84C26 94 6 74 14 50C6 28 28 6 50 12Z" fill="${c}" ${st}/>`);
  // từ: [chữ, hình]
  const W = {
    khi: ['Khỉ', '🐵'], voi: ['Voi', '🐘'], gau: ['Gấu', '🐻'], tho: ['Thỏ', '🐰'], vit: ['Vịt', '🦆'], ech: ['Ếch', '🐸'], chuot: ['Chuột', '🐭'], meo: ['Mèo', '🐱'],
    chuoi: ['chuối', '🍌'], carot: ['cà rốt', '🥕'], phomai: ['phô mai', '🧀'], mu: ['mũ', capSvg('#b48cff')], xe: ['xe', carSvg('#b48cff')], bong: ['bóng', ballSvg('#b48cff')],
    an: ['ăn', '😋'], om: ['ôm', '🤗'], doi: ['đội', svg(man(50, 40, '#ffd97a', 'M0 26L-20 10M0 26L20 10') + cube(35, 3, 24))], cong: ['cõng', svg(man(58, 36) + `<g transform="translate(24 -4) scale(.72)">${man(10, 40, '#8fd3ff', 'M0 24L26 18')}</g>`)], day: ['đẩy', svg(man(24, 34, '#ffd97a', 'M0 24L24 22M0 30L24 32') + cube(52, 44, 40))],
    ngu: ['ngủ', '😴'], hat: ['hát', '🎶'], chay: ['chạy', '🏃'], mua: ['múa', '💃'], cuoi: ['cười', '😂'], nhay: ['nhảy', svg(man(38, 26, '#b7ec9c', 'M0 26L-16 8M0 26L16 8') + `<path d="M78 84V28M64 44L78 26L92 44" fill="none" ${st} stroke-width="8"/>`)], cao: ['rất cao', '⬆️'],
    ban: ['bàn', svg(`<path d="M8 34H92V48H8Z" fill="#e2a457" ${st}/><path d="M20 50V88M80 50V88" ${st} stroke-width="9"/>`)], hoa: ['hoa', '🌼'], nha: ['nhà', '🏠'], ghe: ['ghế', '🪑'],
    do: ['đỏ', blot(HEX.đỏ)], vang: ['vàng', blot(HEX.vàng)], xanh: ['xanh', blot(HEX.xanh)], hoi: ['?', ''],
  };
  const COLOR = { do: HEX.đỏ, vang: HEX.vàng, xanh: HEX.xanh }, FOOD = ['chuoi', 'carot', 'phomai'], isFood = k => FOOD.includes(k), BEAST = ['khi', 'voi', 'gau', 'tho', 'vit', 'ech', 'chuot', 'meo'], isBeast = k => BEAST.includes(k);
  const w = k => W[k][0], say = l => cap(l.map(w).join(' ')) + '.';
  const PAIR = [['khi', 'chuoi'], ['tho', 'carot'], ['chuot', 'phomai']], REEL = { khi: 'tho', tho: 'vit', chuot: 'khi' };
  const CLUE = { khi: 'Con đổi thẻ để gọi bạn thích leo cây.', tho: 'Con đổi thẻ để gọi bạn có đôi tai dài.', chuot: 'Con đổi thẻ để gọi bạn kêu chít chít.', chuoi: 'Bạn ấy ăn thứ màu vàng, phải bóc vỏ.', carot: 'Bạn ấy ăn thứ màu cam, mọc dưới đất.', phomai: 'Bạn ấy ăn thứ làm từ sữa.' };
  const ONE = { 1: [['voi', 'doi', 'mu'], ['gau', 'om', 'bong'], ['meo', 'day', 'xe'], ['vit', 'doi', 'mu'], ['voi', 'day', 'xe']], 2: ['voi', 'gau', 'meo', 'vit'].flatMap(s => [['doi', 'mu'], ['om', 'bong'], ['day', 'xe']].flatMap(([v, o]) => ['do', 'vang', 'xanh'].map(c => [s, v, o, c]))),
    3: [['chuot', 'voi'], ['tho', 'gau'], ['vit', 'khi']].flatMap(([a, b]) => ['cong', 'day', 'doi'].flatMap(v => [[a, v, b], [b, v, a]])) };
  // câu đủ và câu còn thiếu. k: full (đủ), ai (thiếu việc làm), lam (thiếu ai làm)
  const PART = {
    full: [['Gấu ngủ.', ['gau', 'ngu']], ['Vịt hát.', ['vit', 'hat']], ['Thỏ chạy.', ['tho', 'chay']], ['Mèo múa.', ['meo', 'mua']], ['Voi cười.', ['voi', 'cuoi']]],
    ai: [['Chiếc mũ của Voi.', ['mu', 'voi']], ['Quả bóng của Vịt.', ['bong', 'vit']], ['Chiếc xe của Khỉ.', ['xe', 'khi']], ['Cái ghế của Gấu.', ['ghe', 'gau']]],
    lam: [['Đang ăn chuối.', ['an', 'chuoi']], ['Đang đẩy xe.', ['day', 'xe']], ['Đang ôm bóng.', ['om', 'bong']], ['Đang đội mũ.', ['doi', 'mu']]],
  };
  const DO = ['ngu', 'hat', 'chay', 'mua', 'cuoi'], NOUN = ['mu', 'xe', 'ban', 'hoa', 'nha', 'ghe', 'bong'];
  const HIDE = { o: ['cái ô', 'dưới'], thung: ['cái thùng', 'trong'], ban: ['cái bàn', 'dưới'] }, TO = { art: 'Xưởng Vẽ', post: 'Bưu Điện' }, CN = Object.keys(HEX);

  const S = {
    the: k => `Thẻ này đọc là ${w(k)}.`, no: k => `Hai bạn đâu có ${w(k)} nhau.`, ten: k => `${cap(w(k))} là tên một thứ, không phải việc làm.`, o: (i, k) => `Ô ${['đầu', 'giữa', 'cuối'][i]} phải là ${w(k)}.`,
    di: b => `Con đi theo vết chân tròn tới ${TO[b]} nhé.`, tron: (n, c) => `Tớ trốn ${HIDE[n][1]} ${HIDE[n][0]}${c ? ' ' + c : ''}.`, day: (n, c) => `Đây là ${HIDE[n][0]}${c ? ' ' + c : ''}.`, giay: (n, c) => `Tờ giấy viết là ${HIDE[n][0]}${c ? ' ' + c : ''}.`, mau: c => `Chỗ tớ trốn có màu ${c}.`, gmau: c => `Tờ giấy viết là màu ${c}.`,
    ai: v => `Thẻ đầu là tên bạn đang ${w(v)}.`, lam: s => `Con tìm xem ${w(s)} làm gì.`, gi: (s, v, o) => `Con tìm xem ${w(s)} ${w(v)} ${isBeast(o) ? 'ai' : 'gì'}.`, nho: o => `Con nhớ xem ${{ mu: 'chiếc mũ', bong: 'quả bóng', xe: 'chiếc xe' }[o]} màu gì.`,
    vi: { full: (t, [s, v]) => `Ai ${w(v)}? ${w(s)} ${w(v)}. Thế là đủ rồi.`, ai: t => `${t.slice(0, -1)} làm sao? Câu chưa nói.`, lam: t => `Ai đ${t.slice(1, -1)}? Câu chưa nói.` },
  };
  const T = {
    toi: 'Con đi tới trước sân khấu nhé.', ghep: 'Con ghép các thẻ thành câu này nhé.', xem: 'Con xem hai bạn trên sân khấu làm gì.', xem2: 'Rồi con ghép câu kể đúng như vậy nhé.',
    h_cao: 'Con tìm xem Ếch nhảy thế nào.', h_dot: 'Câu hết rồi. Ai đứng cuối câu nhỉ?',
    lan: 'Ơ, có gì tròn tròn vừa lăn qua! Con chạy theo xem nào.', doi: 'Ối, thẻ bị đổi chỗ! Con bước vào ô để đổi từ nhé.', can: 'Cô cần câu này nhé.',
    f0: 'Ô đầu là tên bạn đang ăn. Con đổi ô đầu nhé.', f1: 'Ô giữa là việc bạn ấy làm. Con đổi ô giữa nhé.', f2: 'Ô cuối là món bạn ấy ăn. Con đổi ô cuối nhé.',
    du1: 'Câu có ai, có làm gì, thì diễn được.', du2: 'Câu còn thiếu thì con mang tới dấu hỏi.',
    viec: 'Con nhặt các từ chỉ việc làm cho Ếch diễn nhé.', viecB: 'Con tìm việc mà Ếch làm được.',
    hoai: 'Ơ kìa, Ếch nhảy hoài, không dừng được!', mat: 'Câu này mất dấu chấm rồi con ơi!',
    giay: 'Dấu Chấm để lại tờ giấy này.', kThung: 'Tớ không trốn trong cái thùng.', gThung: 'Tờ giấy viết là không trốn trong thùng.',
    c1: 'Hì hì! Tớ là Dấu Chấm. Tớ đổi chỗ thẻ từ đó!', c2: 'Vì ai viết câu cũng hay quên tớ.', c3: 'Ếch đang chờ hả? Mình về ngay thôi!',
    cuoi: 'Con ghép câu, nhớ mời cả Dấu Chấm nhé.', cuoi3: 'Con chọn đúng dấu cho câu kể nhé.', cham: 'Dấu chấm luôn đứng ở cuối câu.', hoi: 'Dấu hỏi dùng khi mình hỏi.', hoi2: 'Câu này kể chuyện, không hỏi gì cả.',
    phu: 'Phù! Có dấu chấm, Ếch mới dừng được.', chao: 'Cả đoàn kịch ra chào khán giả nào!',
  };
  const story = h => [`${h} ơi, con làm nhà viết kịch cho cô nhé?`, 'Câu con ghép sao, diễn viên diễn y như vậy!'], end = 'Vở kịch hay quá! Cám ơn nhà viết kịch tí hon!';

  // ---------- thẻ từ và bảng câu
  const card = (k, big, o = {}) => `<div style="display:flex;flex-direction:${o.row ? 'row' : 'column'};align-items:center;gap:${o.row ? 8 : 2}px">${o.plain || !W[k][1] ? '' : `<span style="font-size:${o.row ? 50 : 62}px;line-height:1.1${o.row ? ';zoom:.8' : ''}">${W[k][1]}</span>`}<span style="font-size:${big || 46}px">${o.cap ? cap(w(k)) : w(k)}</span></div>`;
  const chip = (t, c = '#fffaf0') => `<span style="display:inline-block;background:${c};border:5px solid ${INK};border-radius:18px;padding:2px 16px;margin:0 4px;min-width:44px;text-align:center">${t || '&nbsp;'}</span>`;
  const DOT = `<span style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${INK};margin:0 8px"></span>`, HOLE = `<svg viewBox="0 0 50 50" style="width:48px;height:48px;margin:0 8px"><circle cx="25" cy="25" r="19" fill="#fff" stroke="#f2384f" stroke-width="6" stroke-dasharray="11 8.9"/></svg>`;

  // ---------- vật vẽ
  const eyes = (p, y, z, d = .24, r = .15) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r * 1.35, '#ffffff', { seg: 9, sz: .5 }); p.ball(s * d * .95, y - .01, z + r * .55, r * .75, INK, { seg: 8, sz: .6 }); p.ball(s * d + .05, y + .06, z + r * .95, r * .24, '#ffffff', { seg: 5 }); } };
  const mouth = (p, y, z, r = .3) => { p.ball(0, y, z, r, '#7d2233', { seg: 12, sy: .75, sz: .35 }); p.ball(0, y - r * .35, z + .06, r * .6, '#ff7f93', { seg: 8, sy: .5, sz: .35 }); };
  const feet = (p, r = .4, c = '#ff7a6b') => { for (const s of [-1, 1]) { p.cyl(s * r, .1, 0, .1, .6, INK, { seg: 6 }); p.soft(s * r, 0, .12, .4, .24, .62, c, { b: .1 }); } };
  // quả chuối: ống trụ uốn cong, thon hai đầu
  const BG = {}, bananaAt = (p, r, k, y0) => {
    const pt = u => { const a = (u - .5) * 1.75; return [(Math.cos(a) - .83) * k * 1.05, y0 + (sin(a) / sin(.875) + 1) * k * .8, a]; };
    const g = BG[r] || (BG[r] = (() => { const q = new window.THREE.CylinderGeometry(1, 1, 1, 14, 16), v = q.attributes.position; for (let i = 0; i < v.count; i++) { const u = v.getY(i) + .5, [cx, cy, a] = pt(u), w0 = r * (.3 + .7 * Math.pow(sin(clamp(u, .02, .98) * PI), .6)), x = v.getX(i) * w0; v.setXYZ(i, cx + x * Math.cos(a), cy + x * sin(a), v.getZ(i) * w0); } q.computeVertexNormals(); return q; })());
    p.raw(g, 0, 0, 0, 1, 1, 1, '#ffc91f', { top: '#ffe04a' }); for (const u of [0, 1]) { const [x, y] = pt(u); p.ball(x, y, 0, r * .42, '#7a4f2c', { seg: 9, sy: 1.2 }); }
  };
  const holes = (p, l, z) => { for (const [x, y, r] of l) p.ball(x, y, z, r, '#eaa51c', { seg: 9, sz: .25 }); };
  const wedge = (p, y, s) => { p.roof(0, y, 0, 1.5 * s, 1.5 * s, .8 * s, '#ffcf3f'); p.box(0, y - .02, 0, 1.54 * s, .16 * s, .84 * s, '#f5a623'); };
  const THING = {
    chuoi: { h: 1.7, b: p => bananaAt(p, .34, 1, .15) },
    carot: { h: 1.9, b(p) { p.cyl(0, .05, 0, .06, 1.35, '#ff8a2e', { r2: .46, seg: 12 }); p.ball(0, 1.4, 0, .46, '#ff8a2e', { seg: 12, sy: .4 }); for (const s of [-1, 0, 1]) p.ball(s * .2, 1.8, 0, .16, '#4fb84f', { seg: 7, sy: 2.3, rz: -s * .4 }); } },
    phomai: { h: 1.4, b(p) { wedge(p, .02, 1); holes(p, [[-.2, .4, .17], [.26, .55, .13], [.02, .95, .12], [.45, .24, .1]], .41); } },
    mu: { h: .9, b(p, c) { p.ball(0, .12, 0, .62, c, { seg: 14, sy: .95 }); p.cyl(0, .06, 0, .98, .1, c, { seg: 18 }); p.cyl(0, .16, 0, .66, .16, '#fffaf0', { seg: 16, r2: .62 }); p.ball(0, .78, 0, .16, '#fffaf0', { seg: 8 }); } },
    xe: { h: 1.2, b(p, c) { p.soft(0, .35, 0, 1.9, .75, 1.15, c, { b: .12 }); p.box(0, .92, 0, 1.6, .2, .86, '#fff3df'); for (const x of [-.6, .6]) for (const s of [-1, 1]) { p.cyl(x, .34, s * .58, .34, .16, INK, { rx: s * PI / 2, seg: 14 }); p.cyl(x, .34, s * .7, .16, .08, '#ffd23f', { rx: s * PI / 2, seg: 10 }); } } },
    bong: { h: 1.5, b(p, c) { p.ball(0, .75, 0, .75, c, { seg: 16 }); p.ring(0, .75, 0, .75, .06, '#ffffff', { rx: PI / 2, seg: 20 }); p.ring(0, .75, 0, .75, .06, '#ffffff', { ry: PI / 2, seg: 20 }); p.ball(0, .75, .7, .14, '#ffd23f', { seg: 8, sz: .5 }); } },
  };
  // món ăn hoá thành diễn viên: có mặt, có chân
  const MON = {
    chuoi(p) { feet(p); bananaAt(p, .74, 1.65, .75); eyes(p, 2.35, 1.0, .3, .2); mouth(p, 1.65, .98, .42); for (const s of [-1, 1]) { p.cyl(s * .75 + .1, 1.75, .1, .09, .75, '#e8b90e', { seg: 6, rz: -s * 1.1 }); p.ball(s * 1.45 + .1, 2.1, .1, .2, '#ffffff', { seg: 8 }); } },
    carot(p) { feet(p, .34, '#57bf62'); p.cyl(0, .5, 0, .32, 2.2, '#ff8a2e', { r2: .9, seg: 16 }); p.ball(0, 2.7, 0, .9, '#ff8a2e', { seg: 14, sy: .35 }); eyes(p, 2.25, .85, .32, .2); mouth(p, 1.6, .7, .38); for (const s of [-1, 1]) { p.cyl(s * .65, 1.7, 0, .09, .75, '#e87217', { seg: 6, rz: -s * 1.1 }); p.ball(s * 1.35, 2.05, 0, .2, '#ffffff', { seg: 8 }); p.ball(s * .75, 3.1, -.15, .2, '#4fb84f', { seg: 7, sy: 2.5, rz: -s * .6 }); } },
    phomai(p) { feet(p, .5, '#6cb8ff'); wedge(p, .55, 1.85); holes(p, [[-.85, .95, .22], [.9, 1, .18], [.05, 2.7, .16]], .75); eyes(p, 2, .8, .3, .2); mouth(p, 1.35, .78, .4); for (const s of [-1, 1]) { p.cyl(s * .95, 1.4, 0, .09, .7, '#e39a1d', { seg: 6, rz: -s * 1.1 }); p.ball(s * 1.6, 1.72, 0, .2, '#ffffff', { seg: 8 }); } },
  };
  const LOOK = {
    khi: { kind: 'monkey', top: '#57bf62', extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .72, .64, 0, .25, '#a0673c', { seg: 9, sz: .5 }); p.ball(s * .73, .64, .09, .16, '#f0c8a0', { seg: 8, sz: .5 }); } for (let i = -1; i <= 1; i++) p.cone(i * .1, 1.08, 0, .08, .28, '#a0673c', { seg: 5, rz: -i * .5 }); } }, voi: { kind: 'elephant', top: '#ff9fc4' }, gau: { kind: 'bear', top: '#6cb8ff' }, tho: { kind: 'rabbit', top: '#b48cff' }, vit: { kind: 'duck', top: '#ff7a6b' }, ech: { kind: 'frog', top: '#ffd23f', belly: '#fff3df' }, chuot: { kind: 'mouse', top: '#ffd23f' }, meo: { kind: 'cat', top: '#3fc1b4' },
  };
  const SIZE = { khi: .95, voi: 1.15, gau: 1.12, tho: .9, vit: .88, ech: .95, chuot: .7, meo: .92 };
  const dotty = (p, s = 1) => p.at(0, 0, 0, 0, q => { for (const k of [-1, 1]) { q.cyl(k * .24, .08, 0, .07, .4, '#ff7a6b', { seg: 6 }); q.soft(k * .24, 0, .1, .28, .18, .44, '#ff7a6b', { b: .07 }); q.cyl(k * .62, .7, 0, .06, .42, '#ff7a6b', { seg: 6, rz: -k * .9 }); q.ball(k * .98, .98, 0, .13, '#ffffff', { seg: 8 }); q.cone(k * .14, .42, .66, .13, .24, '#ffd23f', { seg: 7, rz: k * PI / 2 }); q.ball(k * .42, .82, .6, .1, '#ff8fa8', { seg: 7, sz: .4 }); } q.ball(0, .95, 0, .74, INK, { seg: 18, top: '#5a4a86' }); eyes(q, 1.1, .64, .24, .17); q.ball(0, .8, .7, .16, '#ff7f93', { seg: 9, sy: .5, sz: .3 }); q.cyl(0, 1.62, 0, .34, .07, '#ffd23f', { seg: 14 }); q.cyl(0, 1.66, 0, .22, .3, '#ffd23f', { seg: 12 }); }, s);
  const PLACE = {
    o: (p, c) => { p.cyl(0, 0, 0, .1, 3.5, '#fffaf0', { seg: 7 }); for (let i = 0; i < 8; i++) p.at(0, 3, 0, i * PI / 4, q => q.ball(1, 0, 0, 1.15, i % 2 ? '#fffaf0' : c, { seg: 9, sy: .32, sz: .75, rz: -.32 })); p.ball(0, 3.62, 0, .2, c, { seg: 7 }); },
    thung: (p, c) => { p.box(0, 0, 0, 2.4, 1.9, 2, c); for (const s of [-1, 1]) { p.box(s * 1.1, 0, 1.02, .24, 1.95, .1, '#fffaf0'); p.box(s * 1.35, 1.75, 0, .6, .1, 2, c, { rz: s * .5 }); } p.box(0, .8, 1.03, 2.2, .24, .08, '#fffaf0'); p.box(0, 1.86, 0, 2.1, .06, 1.7, '#4b3a2e'); },
    ban: (p, c) => { p.soft(0, 1.75, 0, 3, .25, 2, c, { b: .1 }); for (const x of [-1.2, 1.2]) for (const z of [-.75, .75]) p.cyl(x, 0, z, .13, 1.8, '#a8693c', { seg: 7 }); for (let i = 0; i < 7; i++) p.ball(-1.35 + i * .45, 1.75, 1, .24, i % 2 ? c : '#fffaf0', { seg: 7, sz: .3 }); },
  };
  const WD = 5.3;                                                      // nửa bề rộng sân khấu
  const stageB = p => {
    p.box(0, 0, 0, 12, .6, 4.4, '#6a49b8'); p.box(0, .52, 0, 12.3, .14, 4.7, '#e7b072'); for (let i = 0; i < 6; i++) p.box(0, .655, -1.7 + i * .7, 12, .012, .06, '#c98a4b', { flat: 1 }); for (let i = 0; i < 13; i++) p.ball(-5.7 + i * .95, .3, 2.24, .15, i % 2 ? '#fff3b0' : '#ffcf40', { seg: 7, flat: 1 });
    p.box(0, .6, -2.05, 11.6, 5, .15, '#86d8ff', { top: '#d2f3ff', flat: 1 }); p.ball(3.4, 4.3, -1.95, .62, '#ffe066', { seg: 16, sz: .1, flat: 1 });
    for (const [x, r, c] of [[-4, 2.2, '#8fd977'], [3.6, 2.6, '#7fce6b'], [-.4, 2.7, '#a5e58c']]) p.ball(x, .6, -1.92, r, c, { seg: 20, sy: .62, sz: .04, flat: 1 });
    for (const [x, y] of [[-3.3, 4.4], [.6, 4.75]]) for (const [a, r] of [[-.5, .32], [0, .45], [.5, .32]]) p.ball(x + a, y, -1.93, r, '#ffffff', { seg: 10, sz: .1, flat: 1 });
    for (const s of [-1, 1]) { p.cyl(s * 5.95, 0, 1.75, .3, 6, '#ffcf40', { seg: 12 }); p.ball(s * 5.95, 6.15, 1.75, .42, '#ff7a6b', { seg: 10 }); p.box(s * 5.9, .6, -.1, .16, 5, 3.6, '#c42c49'); }
    p.box(0, 5.55, 1.75, 12, .4, .4, '#ffcf40'); for (let i = 0; i < 11; i++) p.ball(-5 + i, 5.5, 1.8, .55, i % 2 ? '#c42c49' : '#e8405a', { seg: 10, sy: .8, sz: .4 });
  };
  const drape = d => p => { for (let i = 0; i < 9; i++) p.cyl(d * (.3 + i * .62), 0, (i % 2) * .12, .38, 4.95, i % 2 ? '#c42c49' : '#e8405a', { seg: 8, r2: .34 }); p.box(d * 2.8, .12, .3, 5.5, .22, .14, '#ffcf40'); };

  async function steps(m, lv) {
    const B = C.blocks.music, X = B.x, Z = B.z + .7, Y = .66, P = C.player, Q = { x: X, z: B.z + 10.6 }, QS = { x: X, z: B.z + 4.8, y: 2.6, yaw: 0, dist: 23, pitch: .45 };
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    const cam = o => { hold(); P.yaw = PI; m.shot({ x: X, z: Z + .5, y: 3.5, yaw: 0, dist: 15.5, pitch: .2, ...o }); };

    // ---------- sân khấu, màn nhung, bảng câu
    m.prop(stageB, X, 0, Z, { shadow: false }); const D = [-1, 1].map(s => m.prop(drape(-s), X + s * WD, Y, Z + 1.35, { shadow: false }));
    let open = 0; const curtain = async v => { if (open === v) return; const a = open; open = v; G.sfx('pop'); await m.tween(520, u => { const k = a + (v - a) * u; D.forEach(d => d.g.scale.set(1 - k * .84, 1, 1)); }); };
    const bd = m.label('<div class="CT-c" style="flex-direction:row;font-size:50px;min-height:0;min-width:0;padding:10px 14px;background:#ffe9a8"></div>', { x: X, y: 6.35, z: Z + 1.6 }, { far: 300, ref: 22, min: .7, max: 1 }); bd.hide = true;
    const board = (l, mark = DOT) => { bd.hide = !l; if (l) bd.el.firstChild.innerHTML = l.map((k, i) => chip(k && (i ? w(k) : cap(w(k))))).join('') + mark; };

    // ---------- diễn viên: vị trí tính từ giữa sàn diễn; mỗi hành động là một hàm theo thời gian nên cảnh luôn sống
    let cast = [], live = null, fx = []; const put = (r, x, y, z = 0) => r.g.position.set(X + x, Y + .14 + y, Z + z);
    const clear = () => { if (live) C.W.ticks.delete(live); live = null; cast.forEach(r => { C.W.ticks.delete(r.k); r.remove(); }); fx.forEach(l => l.remove()); cast = []; fx = []; }; m.clean(() => { if (live) C.W.ticks.delete(live); cast.forEach(r => C.W.ticks.delete(r.k)); });
    const actor = (k, o = {}) => {
      const beast = isBeast(k), v = beast ? C.villager({ ...LOOK[k], s: 1 }) : null, r = m.prop(v ? () => { } : p => (o.mon ? MON[k](p) : THING[k].b(p, o.color || '#b48cff')), X, Y, Z, { shadow: false }); r.id = k; r.beast = beast; r.mon = !!o.mon; r.anim = 'idle';
      r.s = beast ? SIZE[k] : 1; r.h = beast ? 2.55 * r.s : o.mon ? 3.3 : THING[k].h; if (v) r.g.add(v.g); r.k = t => { if (v) v.pose(r.anim, t); }; if (v) C.W.ticks.add(r.k); r.size = (a, b = a) => r.g.scale.set(r.s * a, r.s * b, r.s * a); r.size(1); cast.push(r); return r;
    };
    const run = f => { const t0 = C.now; live = t => f(t - t0, t); C.W.ticks.add(live); f(0, t0); }, float = (e, x, y) => { const l = m.label(`<div style="font-size:64px">${e}</div>`, () => ({ x: X + x + sin(C.now * 2) * .25, y: Y + y + sin(C.now * 3) * .2, z: Z }), { far: 300, ref: 20 }); fx.push(l); return l; };
    // một câu [ai, làm gì, cái gì, màu]: diễn ĐÚNG như câu viết
    const act = ([s, v, o, c]) => {
      clear(); const A = actor(s, { mon: !isBeast(s) }), O = o && isBeast(o) || o && THING[o] ? actor(o, { color: COLOR[c] }) : null, side = d => { A.g.rotation.y = d * 1.15; };
      if (v === 'ngu') { A.anim = 'idle'; run(t => { const u = ease(t / .7); A.g.rotation.z = u * 1.5; put(A, u * A.h * .5, u * .6 * A.s, u * .8); A.size(1 + sin(t * 2.4) * .03); }); float('💤', 1, 3); }
      else if (v === 'hat') { run((t, now) => { A.anim = 'talk'; A.g.rotation.z = sin(now * 4) * .12; put(A, 0, abs(sin(now * 4)) * .12); }); float('🎵', 1.7, 3.2); float('🎶', -1.7, 2.8); }
      else if (v === 'chay') { A.anim = 'walk'; run(t => { const a = t * 2.6; put(A, sin(a) * 2.6, 0, Math.cos(a) * .7); A.g.rotation.y = a + PI / 2; }); }
      else if (v === 'mua') { A.anim = 'cheer'; run(t => { A.g.rotation.y = t * 4.5; put(A, sin(t * 1.5) * 1.6, 0); }); float('✨', 1.8, 3); }
      else if (v === 'cuoi') { run(t => { A.anim = 'talk'; A.g.rotation.z = sin(t * 16) * .1; A.size(1 + abs(sin(t * 8)) * .05, 1 - abs(sin(t * 8)) * .08); put(A, 0, 0); }); float('😂', 1.7, 3); }
      else if (v === 'nhay') { A.anim = 'cheer'; run(t => { const j = abs(sin(t * 3.6)), k = 1 - ease(j * 4); put(A, sin(t * .9) * 1.5, j * Math.min(2.4, 1.1 + t * .25)); A.size(1 + k * .22, 1 - k * .28); }); }
      else if (v === 'an' && A.mon && O && O.beast) {                    // món ăn nuốt bạn thú: chỉ còn cái đầu thò ra trên nóc
        const f = .84; O.anim = 'cheer'; A.size(f); run(t => { const u = ease(t / .8), j = clamp((t - .8) / .7), x = -2.6 + u * 2.4, b = t > 1.6 ? abs(sin(t * 5)) * .25 : 0; put(A, x, b, .5); A.g.rotation.z = sin(t * 9) * .06; put(O, 1.9 + (x - 1.9 - (s === 'chuoi' ? .3 : 0)) * j, f * (A.h - 1.63 * O.s) * ease(j) + sin(j * PI) * 1.1 + b, .5); O.size(f * (1 - .12 * j)); O.g.rotation.y = j * 2 * PI; });
      } else if (v === 'an' && O && !O.beast) {
        run(t => { const u = ease(t / .8), b = clamp(Math.floor((t - .8) / .45), 0, 3), done = b > 2; A.anim = u < 1 ? 'walk' : done ? 'cheer' : 'talk'; side(u < 1 ? 1 : done ? 0 : .8); put(A, -2.4 + u * 2 + (A.mon ? -.3 : 0), 0); A.size(1 + b * .05 + (u === 1 && !done ? abs(sin(t * 14)) * .04 : 0), 1); O.size(Math.max(.001, 1 - b / 3)); put(O, 1.1, .5); });
      } else if (v === 'an') { run(t => { const f = (t * .8) % 2, d = f < 1 ? 1 : -1, u = f % 1; A.anim = 'talk'; A.g.rotation.y = d * .9 * (u < .5 ? 1 : -1); put(A, sin(t) * .2, 0); O.anim = 'cheer'; put(O, d * (2 - 4 * u), sin(u * PI) * 3.1, .3); }); }
      else if (v === 'doi') { const sq = O.id === 'voi' || O.id === 'gau' ? .84 : 1, e = A.h * (O.beast || A.mon ? .98 : .87) * sq, o0 = O.beast ? .82 : 1.12, f = Math.min(1, 3.4 / (e + O.h * o0)); O.size(o0 * f); O.anim = 'cheer'; run(t => { const u = ease(t / .8), x = u >= 1 ? sin((t - .8) * 1.1) * 1.7 : 0; A.anim = u < 1 ? 'idle' : 'walk'; put(A, x, 0, .9); A.g.rotation.y = u < 1 ? 0 : Math.cos((t - .8) * 1.1) * .7; A.size(f / Math.sqrt(sq), f * sq); put(O, 2.2 + (x - 2.2) * u, e * f * u + sin(u * PI) * 1.4, .9); O.g.rotation.z = sin(t * 3) * .07; }); }
      else if (v === 'cong') { O.size(.9); O.anim = 'idle'; run(t => { const x = sin(t * .8) * 2.1, d = Math.cos(t * .8) >= 0 ? 1 : -1; A.anim = 'walk'; side(d); O.g.rotation.y = d * 1.15; const b = abs(sin(t * 8)) * .07; put(A, x, 0); put(O, x - d * (.42 * (A.s + O.s) + .1), A.h * .42 + b, .15); }); }
      else if (v === 'day') { run(t => { const f = t % 4.6, u = f < 3 ? ease(f / 3) : f < 3.6 ? 1 : 1 - ease(f - 3.6), x = -3.4 + u * 4.2, j = f > 3.6 ? sin((f - 3.6) * PI) * .9 : 0; A.anim = 'walk'; A.g.rotation.y = 1.3; put(A, x, j); if (A.beast) A.g.rotation.x = 0; A.g.rotation.z = -.16; const w2 = O.beast ? 1.35 * (O.s + A.s) / 2 + .1 : 1.65; put(O, x + w2, j + (O.beast ? abs(sin(t * 9)) * .06 : 0)); O.g.rotation.z = O.id === 'bong' ? -x * 1.3 : O.beast ? -.14 : 0; O.g.rotation.y = O.beast ? .3 : 0; }); }
      else if (v === 'om') { run(t => { const u = ease(t / .8), q = u === 1 ? abs(sin(t * 5)) * .06 : 0; A.anim = u < 1 ? 'walk' : 'talk'; side(u < 1 ? 1 : .75); put(A, -2.4 + u * 1.7, 0); A.size(1 - q, 1 + q); put(O, .55, .25, .25); O.size(1 - q, 1 + q); A.g.rotation.z = u === 1 ? sin(t * 3) * .1 : 0; O.g.rotation.z = A.g.rotation.z; }); float('💛', 0, 3.4); }
    };
    const perform = async (l, line = say(l), ms = 1500) => { act(l); await curtain(1); await Promise.all([m.say(line), m.nap(ms)]); };
    const drop = async () => { await curtain(0); clear(); };
    const fillers = n => Array(n).fill('');

    await m.go({ x: X, z: B.z + 7 }, { say: T.toi, icon: '🎭' });

    // ---- 1. ghép câu bằng cách đi qua các thẻ từ. Mức 3: nhìn cảnh diễn rồi tự nghĩ ra câu
    {
      const l = pick(ONE[lv]), n = l.length, got = fillers(n), hint = [S.ai(l[1]), S.lam(l[0]), S.gi(...l), l[3] && S.nho(l[2])], bad = lv === 3 ? pick(['om', 'day'].filter(v => v !== l[1])) : null; board(got);
      if (lv === 3) { cam(); act(l); await curtain(1); }
      const items = [...l.map((k, pos) => ({ k, pos })), ...(bad ? [{ k: bad }] : [])].map(o => ({ ...o, html: lv === 3 ? card(o.k, 42, { row: 1 }) : card(o.k), y: 1.1, cls: 'item' }));
      await m.order({ key: 'cau-' + l.join('-'), label: say(l), at: Q, shot: QS, gap: n > 3 || bad ? 5.2 : 6.2, items, lift: false,
        ask: again => m.say(lv === 3 ? [T.xem, T.xem2] : [T.ghep, say(l)]), explain: (o, p) => (o.k === bad ? [S.the(o.k), S.no(o.k)] : [S.the(o.k), hint[p]]),
        placed: async (o, p) => { got[p] = o.k; board(got); await m.say(cap(w(o.k)) + '.'); } });
      board(l); cam(); if (lv < 3) await perform(l, say(l), 2600); else { m.play('cheer', 900).catch(() => { }); await Promise.all([m.say(say(l)), m.nap(1500)]); } await drop();
    }

    // ---- 2. có ai đổi chỗ thẻ: món ăn thành diễn viên và nuốt luôn bạn thú. Bé đổi từ, sân khấu diễn ngay câu mới
    const [an, food] = pick(PAIR);
    {
      const want = [an, 'an', food], now = [food, 'an', an], third = REEL[an];
      board(want); cam(); const ball = m.prop(p => dotty(p, .75), X - 7.5, .1, Z + 3.6, { shadow: false });
const roll = m.tween(1700, u => { ball.g.position.x = X - 7.5 + u * 16; ball.g.rotation.z = -u * 16; ball.g.position.y = .9 + abs(sin(u * 12)) * .5; }); roll.catch(() => { }); await m.nap(700); free(); await m.go({ x: X + 6.4, z: B.z + 6.5 }, { say: T.lan, icon: '❓', r: 2.2 }); await roll; cam(); ball.remove();
      board(now); G.sfx('pop'); await perform(now, say(now), 2600);
      const R = lv === 1 ? [[food, an, third], null, [an, food, 'mu']] : [[food, an, third], ['day', 'an', 'doi'], lv === 2 ? [an, food, 'mu'] : [an, ...G.shuffle(FOOD)]]; if (lv > 1) now[1] = 'day';
      const pads = []; let tag = 0; const draw = () => { board(now); pads.forEach((s, i) => { if (s) s.card.innerHTML = card(now[i], 42, { cap: !i, row: 1 }) + '<span style="font-size:26px;line-height:1.1">🔄</span>'; }); act(now); };
      const set = l => { l.forEach((k, i) => { now[i] = k; }); draw(); }, bad0 = () => now.findIndex((k, i) => k !== want[i]);
      await m.make({ key: `doi-${an}-${food}-${lv}`, label: say(want), at: Q, shot: { x: 0, z: -5.8, y: 2.6, dist: 23, pitch: .45 }, okAt: [9.4, 1.6],
        build(api) { R.forEach((l, i) => { if (l) pads[i] = api.pad(lv === 1 ? (i ? 4.4 : -4.4) : (i - 1) * 6.2, -3.4, card(l[0], 44), () => { now[i] = l[(l.indexOf(now[i]) + 1) % l.length]; draw(); }, { y: 1.1 }); }); draw(); },
        check: () => bad0() < 0 || { i: bad0(), l: [...now] }, reset: () => { }, wrong: () => set([an, 'an', R[2].find(k => k !== food && k !== an)]),
        solve: async fast => { if (fast) return set(want); for (const i of [0, 1, 2]) if (now[i] !== want[i]) { now[i] = want[i]; G.sfx('pop'); draw(); await m.nap(1100); } },
        ask: () => m.say(lv === 3 ? [CLUE[an], CLUE[food]] : [tag++ ? T.can : T.doi, say(want)]),
        explain: async r => { act(r.l); await Promise.all([m.say(say(r.l)), m.nap(1200)]); await m.say(lv === 3 && r.i !== 1 ? CLUE[want[r.i]] : T['f' + r.i]); }, brief: r => m.say([say(r.l), S.o(r.i, want[r.i])]) });
      cam(); await perform(want, say(want), 2300); await drop(); board(null);
    }

    // ---- 3. (mức 2, 3) câu đủ thì diễn được, câu thiếu thì không ai biết diễn gì
    if (lv > 1) {
      const pic = l => `<div style="display:flex;gap:4px;font-size:40px;line-height:1.1">${l.map(k => `<span>${W[k][1]}</span>`).join('')}</div>`, mk = (g, n) => some(PART[g], n).map(([t, l]) => ({ t, l, g, bin: g === 'full' ? 'du' : 'thieu', html: `<div style="display:flex;align-items:center;gap:10px">${lv === 2 ? pic(l) : ''}<span style="font-size:40px">${t.slice(0, -1)}</span></div>` }));
      await m.sort({ key: 'du-thieu-' + lv, label: 'Câu đủ hay câu còn thiếu', at: Q, shot: QS, gap: 10, items: lv === 2 ? [...mk('full', 2), ...mk('ai', 1), ...mk('lam', 1)] : [...mk('full', 2), ...mk('lam', 1), ...mk('ai', 2)],
        bins: [{ id: 'du', html: '🎬<small>Diễn được</small>', y: 5 }, { id: 'thieu', html: '❓<small>Còn thiếu</small>', y: 5 }], ask: [T.du1, T.du2], show: it => m.say(it.t), explain: it => S.vi[it.g](it.t, it.l),
        placed: async it => { if (it.g !== 'full') return m.nap(450); act(it.l); await curtain(1); await m.nap(2100); await drop(); } });
    }

    // ---- 4. nhặt từ chỉ việc làm; nhặt từ nào Ếch diễn ngay từ đó
    clear(); { const E = actor('ech'); E.anim = 'wave'; put(E, 0, 0); } hold(); await curtain(1);
    {
      const good = some(DO, 3), bad = some(NOUN, lv === 3 ? 4 : 3), at = G.shuffle([[-8.6, 6.2], [-3, 6.4], [3, 6.4], [8.6, 6.2], [-5.8, 11.2], [5.8, 11.2], ...(lv === 3 ? [[0, 10]] : [])]).map(([x, z]) => ({ x: X + x + Math.random() * .4 - .2, z: B.z + z }));
      await m.collect({ key: 'vieclam-' + [...good].sort().join('-'), label: 'Từ chỉ việc làm: ' + good.map(w).join(', '), at: Q, spots: at, shot: QS, items: [...good.map(k => ({ k, ok: true })), ...bad.map(k => ({ k, ok: false }))].map(o => ({ ...o, y: 1, html: card(o.k, lv === 3 ? 60 : 44, { plain: lv === 3, row: 1 }) })),
        ask: T.viec, explain: o => [S.the(o.k), S.ten(o.k)], brief: o => [S.ten(o.k), T.viecB], found: async o => { const l = ['ech', o.k]; board(l); act(l); await Promise.all([m.say(say(l)), m.nap(1700)]); } });
    }

    // ---- Ếch nhảy hoài vì câu không có dấu chấm
    const hop = ['ech', 'nhay']; board(hop, HOLE); cam(); act(hop); await m.nap(900); await m.say([T.hoai, T.mat]);
    const to = pick(Object.keys(TO)), N = C.blocks[to], [nx, nz] = [N.x, N.z + 8]; for (let i = 0; i < 26; i++) { const u = .1 + i / 25 * .8, a = i % 2 ? .45 : -.45, x0 = X + (nx - X) * u, z0 = B.z + 9 + (nz - B.z - 9) * u, k = to === 'art'; m.prop(p => { p.disc(0, 0, .42, INK, .05, { seg: 12 }); p.disc(0, 0, .2, '#8f7fd0', .07, { seg: 8 }); }, x0 + (k ? a : 0), .02, z0 + (k ? 0 : a), { shadow: false }); }

    // ---- 5. đọc tờ giấy, tìm chỗ Dấu Chấm trốn
    board(null); free(); await m.go({ x: nx, z: nz }, { say: S.di(to), icon: '⚫' });
    {
      const ks = Object.keys(HIDE), c = pick(CN), c2 = pick(CN.filter(x => x !== c)); let k, opts, lines;
      if (lv === 1) { k = pick(ks); opts = ks.map((n, i) => ({ n, hex: ['#ff9f43', '#5fb8f3', '#ff8fb0'][i] })); lines = [S.tron(k)]; }
      else if (lv === 2) { const [a, b] = some(ks, 2); k = a; opts = [{ n: a, c }, { n: a, c: c2 }, { n: b, c }]; lines = [S.tron(a, c)]; }
      else { k = pick(['o', 'ban']); opts = [{ n: k, c }, { n: k, c: c2 }, { n: 'thung', c }]; lines = [T.kThung, S.mau(c)]; }
      const okOf = o => o.n === k && (lv === 1 || o.c === c), note = m.label(`<div class="CT-c" style="font-size:${lines.length > 1 ? 36 : 44}px;min-height:0;gap:4px;padding:12px 26px">${lines.map(t => `<div>${t}</div>`).join('')}</div>`, { x: nx, y: lines.length > 1 ? 5.7 : 6.6, z: nz - 5.5 }, { far: 300, ref: 22, max: 1 });
      let pop = null; await m.choose({ key: `tron-${lv}-${k}-${lv === 1 ? '' : c}`, label: lines.join(' '), at: { x: nx, z: nz }, gap: 7, shot: { x: nx, z: nz - 1, y: 2.4, dist: 20, pitch: .4 }, options: opts.map(o => ({ ...o, ok: okOf(o), build: p => p.at(0, 0, -2.2, 0, q => PLACE[o.n](q, o.hex || HEX[o.c])) })),
        ask: () => m.say([T.giay, ...lines]), explain: o => [S.day(o.n, o.c), lv === 3 ? (o.n === 'thung' ? T.gThung : S.gmau(c)) : S.giay(k, lv === 1 ? '' : c)],
        after: async () => { const s = C.W.pads.find(p => p.o.ok && !p.off) || { x: nx, z: nz - 3.5 }; note.remove(); hold(); m.shot({ x: s.x, z: s.z - .4, y: 1.7, yaw: 0, dist: 10.5, pitch: .24 }); m.walk(s.x - 2.6, s.z + 1.2).catch(() => { }); pop = m.prop(p => dotty(p, 1.15), s.x, k === 'thung' ? .8 : 0, s.z - 2.2, { sr: .8 }); G.sfx('star'); await pop.move(s.x + .6, .1, s.z + .5, 700, 2.6); P.yaw = 1.7; const hopK = t => { pop.g.position.y = .24 + abs(sin(t * 6)) * .22; }; C.W.ticks.add(hopK); m.clean(() => C.W.ticks.delete(hopK)); await m.say([T.c1, T.c2, T.c3], 'cham'); C.W.ticks.delete(hopK); } });
      note.remove(); if (pop) pop.remove();
    }
    board(hop, HOLE); bd.hide = true; m.carry({ build: p => dotty(p, .85) }); await m.go({ x: X, z: B.z + 9 }, { icon: '🐸' }); m.carry(null);

    // ---- 6. ghép câu cuối, có Dấu Chấm đứng cuối câu
    {
      const l = lv === 1 ? hop : [...hop, 'cao'], n = l.length, got = fillers(n), full = [...l, 'dot'], hint = [S.ai('nhay'), S.lam('ech'), T.h_cao]; board(got, HOLE);
      const items = [...l.map((k, pos) => ({ k, pos, html: card(k), y: 1.1, cls: 'item' })), { k: 'dot', pos: n, build: p => p.at(0, .1, 0, 0, q => dotty(q, 1.15)) }, ...(lv === 3 ? [{ k: 'hoi', html: '<span style="font-size:84px;padding:0 14px">?</span>', y: 1.1, cls: 'item' }] : [])];
      await m.order({ key: 'cham-' + full.join('-') + (lv === 3 ? '-hoi' : ''), label: say(l), at: Q, shot: QS, gap: items.length > 4 ? 4.6 : items.length > 3 ? 5.2 : 6.2, items, lift: false, ask: () => m.say([lv === 3 ? T.cuoi3 : T.cuoi, say(l)]),
        explain: (o, p) => (o.k === 'dot' ? [T.cham, hint[p]] : o.k === 'hoi' ? [T.hoi, p === n ? T.hoi2 : hint[p]] : [S.the(o.k), p === n ? T.h_dot : hint[p]]),
        placed: async (o, p) => { if (p < n) { got[p] = o.k; board(got, HOLE); G.sfx('star'); } else board(l); } });
      board(l); cam(); clear(); const E = actor('ech'); run(t => { const u = clamp(t / .5), q = t > .5 ? Math.exp(-(t - .5) * 4) * .4 : 0; put(E, 0, 2.4 * (1 - u * u), 0); E.size(1 + q, 1 - q); E.g.rotation.x = t > .5 ? -.12 : 0; }); await m.say(T.phu);
    }

    // ---- chào khán giả
    await drop(); board(null); const ks = [an, 'ech', 'voi', 'gau'].slice(0, 3), mon = actor(food, { mon: true }), men = ks.map(k => actor(k)), dt = m.prop(p => dotty(p, 1.15), X, .1, Z + 3.6, { sr: .8 });
    men.forEach(r => { r.anim = 'cheer'; }); run(t => { put(mon, .1, abs(sin(t * 5)) * .3, -.9); mon.g.rotation.z = sin(t * 5) * .1; men.forEach((r, i) => { const b = Math.max(0, sin(t * 1.6)) ** 4; put(r, [-3.3, -1.75, 3][i], 0, .35); r.g.rotation.x = b * .55; r.anim = b > .1 ? 'idle' : 'cheer'; }); dt.g.position.y = .24 + abs(sin(t * 6)) * .5; dt.g.rotation.y = sin(t * 2) * .5; });
    const sg = m.prop(p => { p.sign(0, 0, 0, 'VỞ KỊCH CỦA CON', { w: 8.4, h: 1.35, bg: '#ffd23f', fg: '#7a2fd0', frame: '#ff7a6b' }); for (let i = 0; i < 12; i++) for (const y of [-.1, 1.42]) p.ball(-4.2 + i * .76, y, .1, .14, i % 2 ? '#ffffff' : '#ff7aa2', { seg: 6, flat: 1 }); }, X, 9.5, Z + 1.9, { shadow: false });
    cam({ y: 3.9, dist: 16.5 }); m.walk(X - 3.4, B.z + 5.4).then(() => { P.yaw = 0; }).catch(() => { }); await Promise.all([curtain(1), sg.move(X, 5.75, Z + 1.9, 800)]); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35);
    const col = ['#ff7aa2', '#ffd23f', '#5fb8f3', '#7ed957', '#b48cff']; for (let i = 0; i < 14; i++) { const x = X + (i % 2 ? 1 : -1) * (6.7 + (i % 3) * .7), t = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 5], { seg: 10, sy: 1.2 }); p.cyl(0, -1.3, 0, .02, .9, '#ffffff', { seg: 4 }); }, x, 1, Z + 1.5 + (i % 4) * .6, { shadow: false }); t.move(x, 2 + (i % 7) * .85, t.z, 1200 + i * 90).catch(() => { }); }
    m.play('cheer', 1500).catch(() => { }); const g = C.who('nmusic'); if (g) g.anim = 'cheer'; await Promise.all([m.say(T.chao), m.nap(2400)]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = new Set(Object.values(T)), add = (...l) => l.forEach(x => o.add(x)); Object.values(CLUE).forEach(x => add(x)); Object.keys(W).forEach(k => { if (k !== 'hoi') add(S.the(k), cap(w(k)) + '.'); });
    [1, 2, 3].forEach(lv => ONE[lv].forEach(l => add(say(l)))); add(S.no('om'), S.no('day')); NOUN.forEach(k => add(S.ten(k))); [...DO, 'nhay'].forEach(k => add(say(['ech', k]))); add(say(['ech', 'nhay', 'cao'])); Object.values(PART).forEach(l => l.forEach(x => add(x[0])));
    for (const [a, f] of PAIR) { add(S.o(0, a), S.o(1, 'an'), S.o(2, f)); for (const s of [f, a, REEL[a]]) for (const v of ['day', 'an', 'doi']) for (const x of [a, 'mu', ...FOOD]) add(say([s, v, x])); }
    Object.keys(TO).forEach(b => add(S.di(b))); for (const lv in ONE) ONE[lv].forEach(l => { add(S.ai(l[1]), S.lam(l[0]), S.gi(...l)); if (l[3]) add(S.nho(l[2])); }); add(S.ai('nhay'), S.lam('ech')); for (const g in PART) PART[g].forEach(([x, l]) => add(S.vi[g](x, l)));
    for (const n in HIDE) for (const c of ['', ...CN]) add(S.tron(n, c), S.day(n, c), S.giay(n, c)); CN.forEach(c => add(S.mau(c), S.gmau(c)));
    return [...o];
  };

  C.mission({ id: 'cauchuyen2', kid: 'bum', area: 'tv', skill: 'tv.cau', title: 'Nhà hát Câu Ngắn', icon: '🎭', giver: 'nmusic', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Rương Biết Nói" (caumat): Bum là nhà thám hiểm giải mật khẩu. Xếp chữ thành từ ba âm thì rương hắt xì ra đúng thứ đó.
// Bất ngờ: kho báu trên bản đồ là rương con đi lạc. Bé đội rương con về với rương mẹ, cả trại thả đèn trời.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', l: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', w: 'wuh' }, S = c => EN(SND[c]);
  const E = { cat: '🐱', dog: '🐶', pig: '🐷', hen: '🐔', bug: '🐞', bat: '🦇', hat: '🎩', cap: '🧢', cup: '🥤', map: '🗺️', bed: '🛏️', sun: '☀️', bus: '🚌', bag: '🎒', nut: '🥜', pot: '🍲', pan: '🍳', pen: '🖊️', pin: '📌', lip: '👄', ten: '🔟', net: '🥅', web: '🕸️', tub: '🛁' };

  // ---------- kho câu
  const EASY = ['cat', 'dog', 'pig', 'sun', 'hat', 'bus', 'bed', 'hen', 'cup', 'bag'], MID = [...EASY, 'bug', 'pan', 'pen', 'nut', 'map', 'net', 'lip', 'tub'];
  // câu đố mức 3: [từ, câu đố, chữ nhiễu]. Chữ nhiễu đã chọn để không xếp được từ khác cùng nghĩa
  const RID = [['sun', 'Cái gì tròn, nóng và sáng trên trời ban ngày?', 'ma'], ['bed', 'Tối đến, con nằm ngủ trên cái gì?', 'ot'], ['bus', 'Xe gì to, chở được rất nhiều người?', 'ne'], ['cup', 'Con rót nước vào cái gì để uống?', 'di'], ['pen', 'Cái gì có mực để con viết chữ?', 'sa'], ['map', 'Cái gì chỉ đường cho nhà thám hiểm?', 'eg'], ['web', 'Con nhện giăng cái gì để bắt mồi?', 'da'], ['bag', 'Con đựng sách vở đi học trong cái gì?', 'ti'], ['pig', 'Con vật nào kêu ụt ịt?', 'eb'], ['dog', 'Con vật nào sủa gâu gâu để giữ nhà?', 'nu'], ['hen', 'Con vật nào đẻ trứng rồi kêu cục tác?', 'od']];
  const FAR1 = [['cat', 'sun', 'bed'], ['dog', 'hat', 'cup'], ['pig', 'cap', 'bus'], ['hen', 'bag', 'nut'], ['bug', 'net', 'sun']];
  const FAR2 = [['cat', 'hat', 'bat'], ['pig', 'big', 'dig'], ['hen', 'pen', 'ten'], ['bug', 'mug', 'rug'], ['map', 'cap', 'tap'], ['dog', 'log', 'fog'], ['sun', 'run', 'bun']];
  const FAR3 = [['cut', 'cat', 'cup'], ['pin', 'pan', 'pig'], ['hot', 'hat', 'hop'], ['bug', 'bag', 'bus'], ['pen', 'pin', 'pet'], ['map', 'mop', 'mat'], ['sit', 'sat', 'sip'], ['log', 'leg', 'lot']];   // [đúng, sai âm giữa, sai âm cuối]
  // ổ khoá xoay: [từ đích, các chữ trên ba vòng, từ ban đầu (mức 3)]
  const DIAL1 = [['cat', 'mcs'], ['dog', 'sdh'], ['pig', 'mps'], ['sun', 'bsm'], ['hat', 'bhs'], ['bus', 'sbm'], ['bed', 'mbs'], ['cup', 'mcs'], ['hen', 'shm']].map(([w, a]) => [w, [a, w[1], w[2]]]);
  const DIAL2 = [['pig', 'dpb', 'ngt'], ['sun', 'fsn', 'mnt'], ['bed', 'dbp', 'tdg'], ['cup', 'hcm', 'bpt'], ['hen', 'mht', 'tnm'], ['map', 'nml', 'dpt'], ['bus', 'dbg', 'nst'], ['dog', 'hdl', 'tgp'], ['net', 'pns', 'dtg']].map(([w, a, b]) => [w, [a, w[1], b]]);
  const DIAL3 = [['hot', ['hbs', 'aoi', 'tpn'], 'hat'], ['cut', ['chb', 'aui', 'tpn'], 'cat'], ['pin', ['pbd', 'eia', 'ngl'], 'pen'], ['pen', ['pmt', 'aeo', 'ndt'], 'pan'], ['bug', ['bhm', 'aui', 'gtd'], 'bag'], ['cup', ['clt', 'auo', 'pbn'], 'cap'], ['mop', ['mlc', 'aoi', 'pdt'], 'map'], ['hat', ['chp', 'aio', 'tnd'], 'cat'], ['run', ['srb', 'uae', 'ngt'], 'sun'], ['dig', ['dpl', 'oia', 'gtn'], 'dog']];
  const PAIR = [['cat', 'cap'], ['dog', 'dot'], ['pig', 'pin'], ['hen', 'ten'], ['bug', 'bus'], ['rat', 'rag']], PET = ['cat', 'dog', 'pig', 'hen', 'bug'], MEAN = { cap: 'cái mũ lưỡi trai', dot: 'dấu chấm', pin: 'cái ghim', ten: 'số mười', bus: 'xe buýt', rag: 'cái giẻ lau', bed: 'cái giường', cup: 'cái cốc', sun: 'mặt trời', hat: 'cái mũ', map: 'bản đồ' };
  const TAG2 = [['cat', 'cap', 'cup'], ['bug', 'bus', 'bag'], ['pan', 'pen', 'pin'], ['hen', 'ten', 'pen'], ['bat', 'bag', 'bed']];
  const VOW = { a: ['cat', 'hat', 'bat', 'map', 'bag'], e: ['hen', 'bed', 'ten', 'net'], i: ['pig', 'pin', 'lip'], o: ['dog', 'pot'], u: ['sun', 'bus', 'cup', 'bug', 'nut'] }, VSET = ['aoi', 'uia', 'euo', 'aou'];
  const DEST = { library: 'Bản đồ chỉ tới Thư Viện! Mình chạy theo con nhé.', farm: 'Bản đồ chỉ tới Nông Trại! Mình chạy theo con nhé.', space: 'Bản đồ chỉ tới Trạm Vũ Trụ! Mình chạy theo con nhé.' };

  // ---------- lời
  const T = {
    meet: 'Đây là Rương Biết Nói. Nó ngậm chặt bản đồ kho báu!', word: 'Xếp đúng mật khẩu này thì rương há miệng.', step: 'Con đi qua từng chữ, âm nào trước thì đi trước.', hear: 'Con nghe từng âm nhé.', extra: 'Con đi theo đúng thứ tự âm. Coi chừng có chữ thừa!', rid: 'Rương đố con một từ tiếng Anh.',
    no: 'Chữ con chọn đọc là', need: ['Mình cần âm đầu tiên.', 'Mình cần âm ở giữa.', 'Mình cần âm cuối cùng.'], is: 'Từ mật khẩu là', achoo: 'Hắt xì! Rương phun ra thứ này này!', head: 'Ơ, nó đậu trên đầu mình rồi!', map: 'Rương nhả bản đồ ra rồi, hay quá!',
    way: 'Có ba tấm biển chỉ đường.', way1: 'Bản đồ vẽ hình này. Con tìm biển có từ này.', way2: 'Con nghe từ này, rồi tìm đúng tấm biển.', way3: 'Biển đúng có âm giữa là', way3b: 'và âm cuối là', chose: 'Tấm biển con chọn đọc là', want: 'Mình cần tìm từ', badv: 'Âm giữa chưa đúng. Mình cần âm', badc: 'Âm cuối chưa đúng. Mình cần âm',
    crate: 'Dấu X đây rồi! Có một chiếc hòm bị khoá.', d1: 'Con xoay vòng chữ có mũi tên để được từ này.', d2: 'Hai vòng ngoài xoay được. Con xoay thành từ này.', d3: 'Ổ khoá đang là từ', d3b: 'Con đổi đúng một chữ để thành từ', turn: 'Mỗi lần đi vào ô chữ, chữ sẽ đổi.', cur: ['Vòng đầu đang có âm', 'Vòng giữa đang có âm', 'Vòng cuối đang có âm'], must: 'Vòng này cần âm',
    baby: ['Ủa? Không phải vàng. Là một bé rương con!', 'Nó đi lạc, nên rương mẹ buồn không nói gì.'], sneeze: 'Hắt xì! Thẻ chữ bay tung toé! Rương con đang đói.', pick: 'Nó chỉ ăn từ chỉ con vật. Con nhặt hết nhé.', card: 'Thẻ này đọc là', yum: 'Măm măm! Rương con no rồi.', home: 'Con đội rương con về với rương mẹ nhé.',
    meet2: ['Rương mẹ thấy con rồi! Nó nhảy tưng tưng kìa!', 'Mừng quá, nó làm rơi đồ cắm trại khắp nơi.'], tag: 'Con đọc thẻ tên, rồi mang tới đúng món đồ.', tag1: 'Con ghép ba âm lại, rồi mang tới đúng món đồ.', stand: 'Con đang đứng ở chỗ của', vow: 'Con mang mỗi món tới chữ có âm ở giữa.', mid: 'Âm ở giữa là', tidy: 'Trại gọn gàng rồi!',
    last: 'Rương mẹ muốn tặng quà. Đây là mật khẩu cuối cùng.', wow: ['Hai mẹ con rương cùng há miệng to thật to!', 'Đèn trời bay lên! Cả khu trại sáng rực.'], end: 'Kho báu của rương mẹ chính là rương con. Cám ơn nhà thám hiểm!',
  };

  // ---------- hình: cái rương biết nói. st.open 0..1 là độ há miệng
  const half = () => C._caumatHalf || (C._caumatHalf = new window.THREE.CylinderGeometry(1, 1, 1, 14, 1, false, 0, PI).rotateZ(PI / 2));
  function chest(p, st, o = {}) {
    const c = o.c || '#b5682f', d = o.d || '#8f4d20', gold = '#ffc93c';
    p.box(0, 0, 0, 3.6, 1.5, 2.2, c); for (const y of [.02, 1.32]) p.box(0, y, 0, 3.72, .2, 2.32, gold); for (const s of [-1, 1]) { p.box(s * 1.25, 0, 0, .34, 1.5, 2.34, gold); p.ball(s * 1.86, .8, 0, .3, gold, { seg: 8 }); }
    p.box(0, 1.5, 0, 3.4, .06, 2, '#5a1f2e', { flat: 1 }); for (let i = 0; i < 7; i++) p.ball(-1.35 + i * .45, 1.55, -.35 + (i % 2) * .35, .25, ['#ffd23f', '#ffb02e', '#7ae0ff'][i % 3], { seg: 7 });
    p.box(0, 1.5, .55, 1.3, .16, 1.15, '#ff7a9c'); p.ball(0, 1.42, 1.18, .6, '#ff7a9c', { seg: 10, sy: .62, sz: .35 });
    for (let i = 0; i < 6; i++) p.cone(-1.4 + i * .56, 1.52, .98, .17, .3, '#ffffff', { seg: 5 });
    p.part(0, 1.55, -1.1, q => {
      q.raw(half(), 0, .1, 1.1, 3.6, 1.05, 1.1, c, { top: '#d98a45' }); for (const s of [-1, 1]) q.raw(half(), s * 1.25, .1, 1.1, .34, 1.13, 1.18, gold); q.box(0, 0, 1.1, 3.66, .14, 2.26, d);
      for (let i = 0; i < 5; i++) q.cone(-1.12 + i * .56, .02, 2.1, .17, .3, '#ffffff', { seg: 5, rx: PI });
      for (const s of [-1, 1]) { q.ball(s * .62, .88, 1.95, .46, '#ffffff', { seg: 12 }); q.ball(s * .57, .9, 2.32, .2, '#2b2140', { seg: 9 }); q.ball(s * .5, .98, 2.5, .07, '#ffffff', { seg: 6 }); q.ball(s * 1.35, .42, 2.08, .2, '#ff9fb2', { seg: 8, sz: .5 }); }
      if (o.bow) { for (const s of [-1, 1]) q.cone(s * .1, 1.42, 1.1, .36, .8, '#ff5d9e', { seg: 7, rz: -s * PI / 2 }); q.ball(0, 1.42, 1.1, .24, '#ffd23f', { seg: 8 }); }
      if (o.cap) { q.ball(0, 1.16, 1.1, .7, '#3fa9f5', { seg: 12, sy: .55 }); q.ball(0, 1.6, 1.1, .2, '#ffd23f', { seg: 8 }); }
    }, (g, t) => { st.now = (st.now || 0) + (st.open - (st.now || 0)) * .16; g.rotation.x = -st.now * 1.05 - Math.max(0, Math.sin(t * 2.3)) * .05; });
  }
  const BABY = { c: '#4fb3e8', d: '#2f86bd', cap: true };
  function crate(p, st) {
    for (let i = 0; i < 4; i++) p.box(0, i * .55, 0, 3.8, .5, 2.6, i % 2 ? '#c98f57' : '#d9a066'); for (const s of [-1, 1]) p.box(s * 1.7, 0, 0, .35, 2.25, 2.76, '#8a5a34');
    p.ring(0, 1.25, 1.44, .42, .12, '#8f97ad', { seg: 12 }); p.soft(0, .4, 1.42, 1.1, .85, .3, '#ffc93c', { b: .1 }); p.ball(0, .86, 1.6, .13, '#2b2140', { seg: 7 });
    for (const r of [PI / 4, -PI / 4]) p.box(0, .22, 3.2, .5, .04, 2.6, '#ff4d5e', { ry: r, flat: 1 });
    p.part(0, 2.25, -1.3, q => { q.box(0, 0, 1.3, 4, .3, 2.8, '#8a5a34'); }, g => { st.now = (st.now || 0) + (st.open - (st.now || 0)) * .16; g.rotation.x = -st.now * 1.9; });
  }
  const big = (s, z = 60) => `<span style="font-size:${z}px;line-height:1">${s}</span>`;

  C.mission({ id: 'caumat', kid: 'bum', area: 'phonics', skill: 'ph.xep', title: 'Rương Biết Nói', icon: '🗝️', giver: 'ncamp', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, mình tìm được một chiếc rương kỳ lạ!`, 'Con làm nhà thám hiểm giải mật khẩu nhé?'], end: T.end,
    steps: async (m, lv) => {
      const home = C.place('camp'), fox = 'ncamp', dk = one(Object.keys(DEST)), dest = C.place(dk), quiet = x => x.catch(() => {}), used = [];
      const fresh = (a, f = x => x) => { const l = a.filter(x => !used.includes(f(x))), r = one(l.length ? l : a); used.push(f(r)); return r; };
      const side = (x, z) => quiet(m.npcTo(fox, x, z)), FH = [home.x + 13.4, home.z - 4.6];                   // Cáo đứng mép sân, không che bệ
      const mom = { open: 0 }, kid = { open: 0 }, box = { open: 0 }, M = m.prop(p => chest(p, mom, { bow: true }), home.x - 10.8, 0, home.z - 6.8, { sr: 2.4, ry: .42 });
      // bảng treo trên rương: hình gợi ý và ba ô chữ
      const board = (at, pic, n) => { const l = m.label(`<div class="CT-c" style="flex-direction:row;gap:12px;min-height:0;padding:8px 16px">${pic ? `<span class="pic">${pic}</span>` : ''}${'<i style="font-style:normal;min-width:62px;height:74px;line-height:74px;border-radius:16px;background:#e9e2ff;text-align:center"></i>'.repeat(n)}</div>`, { x: at.x, y: 6.1, z: at.z - 7.6 }, { far: 300, min: .8, max: 1 }); return { set(i, c) { const e = l.el.querySelectorAll('i')[i]; e.textContent = c; e.style.background = '#d9ffc9'; }, pic(h) { const e = l.el.querySelector('.pic'); if (e) e.innerHTML = h; }, remove: () => l.remove() }; };
      // rương hắt xì: món đồ bay ra, đậu lên đầu Cáo
      let hatOn = null; const spit = async (c, P0, pic) => {
        if (hatOn) hatOn.remove(); c.open = 1; G.sfx('pop'); const a = { x: P0.x, y: 2.4, z: P0.z }; hatOn = m.label(`<div class="CT-c bare" style="font-size:88px">${pic}</div>`, () => a, { far: 300, max: 1 }); const F = m.npc(fox);
        await m.tween(1100, u => { a.x = P0.x + (F.x - P0.x) * u; a.z = P0.z + (F.z - P0.z) * u; a.y = 2.4 + 1.1 * u + Math.sin(u * PI) * 3.4; }); hatOn.at = () => ({ x: F.x, y: 3.7, z: F.z }); c.open = .25;
      };

      // ---- xếp chữ thành mật khẩu
      const password = async (w, o) => {
        const B = board(home, o.pic ? E[w] : '❓', 3), items = [...w].map((c, i) => ({ html: c, c, pos: i })); for (const c of o.extra || '') items.push({ html: c, c });
        const ask = async again => { if (o.clue) await m.say(again ? o.clue : [T.rid, o.clue]); else await m.say([!again && o.intro ? o.intro : T.word, EN(w)]); if (o.slow) await m.say([T.hear, ...[...w].map(S)]); if (!again && !o.intro) await m.say(o.extra ? T.extra : T.step); };
        const bad = (it, p) => m.say([T.no, S(it.c), ...(o.clue ? [T.is, EN(w)] : []), T.need[p], S(w[p])]);
        await m.order({ key: `xep-${w}`, label: `Xếp chữ: ${w}`, panel: true, items, gap: items.length > 4 ? 3.9 : items.length > 3 ? 4.6 : 5, ask, explain: bad, placed: async (it, p) => { B.set(p, it.c); mom.open = .12 + p * .12; await m.say(S(it.c)); },
          after: async () => { B.pic(E[w]); await m.say(EN(w)); await Promise.all([spit(mom, M, E[w]), m.say(T.achoo)]); } }); B.remove();
      };

      // ================= 1. gặp rương mẹ
      m.freeze(true); side(...FH); m.shot({ x: M.x, z: M.z + 1, y: 2.2, yaw: .2, dist: 11, pitch: .3 }); mom.open = .3; await m.nap(700); mom.open = 0; await m.say(T.meet); m.shot(null); m.freeze(false);
      if (lv === 1) { const w = fresh(EASY); await password(w, { pic: 1, slow: 1 }); }
      if (lv === 2) { const w = fresh(MID); await password(w, { pic: 1, extra: one([...'bdghmnpst'].filter(c => !w.includes(c))) }); }
      if (lv === 3) { const [w, clue, extra] = fresh(RID, a => a[0]); await password(w, { clue, extra }); }
      await m.say([T.head, T.map]);

      // ================= 2. ba tấm biển: đọc từ để biết lối đi
      {
        const set = one([FAR1, FAR2, FAR3][lv - 1].filter(a => !used.includes(a[0]))), w = lv === 3 ? set[0] : one(set), B = board(home, '🗺️' + (lv === 1 ? E[w] : lv === 2 ? '👂' : '❓'), 0); used.push(w);
        const ask = () => m.say(lv === 3 ? [T.way, T.way3, S(w[1]), T.way3b, S(w[2])] : [T.way, lv === 1 ? T.way1 : T.way2, EN(w)]);
        const post = p => { p.cyl(0, 0, -2.1, .2, 3.5, '#8a5a34', { seg: 7 }); p.box(0, 2.3, -2, 2.7, .9, .2, '#ffd97a'); p.box(1.35, 2.43, -2, .64, .64, .2, '#ffd97a', { rz: PI / 4 }); p.ball(0, 3.6, -2.1, .26, '#ff5d5d', { seg: 8 }); };
        await m.choose({ key: `bien-${w}`, label: `Đọc biển: ${w}`, panel: true, options: set.map(x => ({ ok: x === w, html: x, w: x, build: post })), ask, after: () => m.say(EN(w)),
          explain: o => m.say([T.chose, EN(o.w), ...(lv < 3 ? [T.want, EN(w)] : o.w[1] !== w[1] ? [T.badv, S(w[1])] : [T.badc, S(w[2])])]) }); B.remove();
      }

      // ================= 3. theo bản đồ tới hòm khoá
      const K = m.prop(p => crate(p, box), dest.x - 9.8, 0, dest.z - 7.4, { sr: 2.6, ry: .35 }); if (hatOn) { hatOn.remove(); hatOn = null; }
      m.follow(fox); m.carry({ html: '🗺️' }); await m.go(dk, { say: DEST[dk], icon: '❌' }); m.carry(null); m.follow(fox, false); side(dest.x + 10.4, dest.z - 6.2); m.at = dest;
      m.freeze(true); m.shot({ x: K.x + 1.6, z: K.z + 1.4, y: 2, yaw: 0, dist: 12, pitch: .32 }); await m.say(T.crate); m.shot(null); m.freeze(false);
      {
        const [w, sets, from] = fresh([DIAL1, DIAL2, DIAL3][lv - 1], a => a[0]), start = () => [...sets].map((s, i) => (s.length > 1 ? (from ? from[i] : s[0]) : s)); let now = start(), pads = [], tags = [];
        const face = i => { if (pads[i]) pads[i].card.innerHTML = `<span>${now[i]}</span><small style="font-size:26px">🔄</small>`; }, all = () => [0, 1, 2].forEach(face);
        const pic = lv < 3 ? board(dest, E[w], 0) : null, X = i => (i - 1) * 5.4;
        await m.make({ key: `khoa-${from ? from + '-' : ''}${w}`, label: from ? `Đổi một chữ: ${from} thành ${w}` : `Xoay khoá: ${w}`, okAt: [10, 3], shot: { y: 4, z: -1, dist: 22, pitch: .4 },
          build: a => { [...sets].forEach((s, i) => { if (s.length > 1) pads[i] = a.pad(X(i), -3.4, now[i], async () => { now[i] = s[(s.indexOf(now[i]) + 1) % s.length]; face(i); quiet(Promise.resolve(G.say(S(now[i])))); }); else { tags.push(a.prop(p => { p.cyl(0, 0, 0, 1.75, .14, '#2b2140', { seg: 24 }); p.cyl(0, .02, 0, 1.57, .16, '#cfc9d8', { seg: 24, flat: 1 }); }, X(i), 0, -3.4, { shadow: false }), m.label(`<div class="CT-c item" style="background:#e9e4ee">${s}</div>`, { x: dest.x + X(i), y: 3, z: dest.z - 3.4 }, { cls: 'pt', far: 300, min: .62, max: 1.05, ref: 21 })); } }); all(); },
          check: () => { const i = [0, 1, 2].find(k => now[k] !== w[k]); return i == null ? true : { i, c: now[i] }; }, reset: () => { now = start(); all(); }, wrong: () => { now = start(); if (from) { const i = [0, 1, 2].find(k => from[k] === w[k]); now[i] = [...sets[i]].find(c => c !== w[i]); } all(); },
          solve: async fast => { for (let i = 0; i < 3; i++) if (now[i] !== w[i]) { if (!fast) await m.nap(500); now[i] = w[i]; face(i); if (!fast) await m.say(S(w[i])); } },
          ask: async again => { await m.say(from ? [T.d3, EN(from), T.d3b, EN(w)] : [lv === 1 ? T.d1 : T.d2, EN(w)]); if (!again) await m.say(T.turn); }, explain: r => m.say([T.cur[r.i], S(r.c), T.must, S(w[r.i])]), after: async () => { await m.say(EN(w)); } });
        tags.forEach(t => t.remove()); if (pic) pic.remove();
      }
      // bất ngờ: trong hòm là rương con
      m.freeze(true); m.shot({ x: K.x + 1.6, z: K.z + 1.4, y: 2, yaw: 0, dist: 12, pitch: .32 }); box.open = 1; G.sfx('star'); await m.nap(700);
      const Y = m.prop(p => p.at(0, 0, 0, 0, q => chest(q, kid, BABY)), K.x, 1, K.z, { s: .5, sr: 1.1, ry: .25 }); kid.open = .8; await Y.move(K.x + 3.7, 0, K.z + 1.2, 1100, 4); G.sfx('win'); kid.open = .2; await m.say(T.baby);

      // ================= 4. rương con đói: đọc thẻ, nhặt từ chỉ con vật (mức 2, 3)
      if (lv > 1) {
        kid.open = 1; await m.say(T.sneeze); kid.open = .3; m.shot(null); m.freeze(false);
        const its = lv === 2 ? [...any(PET, 3), ...any(['bed', 'cup', 'sun', 'hat', 'map'], 3)].map((w, i) => ({ html: w, w, ok: i < 3 })) : any(PAIR, 4).flatMap(([a, b]) => [{ html: a, w: a, ok: true }, { html: b, w: b, ok: false }]);
        await m.collect({ key: lv === 2 ? 'thu-6' : 'thu-8', label: 'Đọc từ, nhặt con vật: ' + its.filter(x => x.ok).map(x => x.w).join(', '), skill: 'ph.ghep', items: its, ask: T.pick, found: async o => { kid.open = 1; await m.say(EN(o.w)); kid.open = .2; }, explain: o => m.say([T.card, EN(o.w), `Đó là ${MEAN[o.w]}, không phải con vật.`]), after: T.yum });
      } else { m.shot(null); m.freeze(false); }

      // ================= 5. đội rương con về nhà
      await Y.move(C.player.x, 2.4, C.player.z, 700, 2); Y.remove(); m.carry({ build: p => p.at(0, .1, 0, 0, q => chest(q, { open: 0 }, BABY), .42) }); m.at = null; m.follow(fox); await m.go('camp', { say: T.home, icon: '🏕️' }); K.remove(); m.follow(fox, false);
      m.freeze(true); side(...FH); m.carry(null); const Z = m.prop(p => chest(p, kid, BABY), C.player.x, 2, C.player.z, { s: .5, sr: 1.1, ry: .3 }); m.shot({ x: M.x + 1.6, z: M.z + 1, y: 2.2, yaw: 0, dist: 13, pitch: .32 }); mom.open = 1; kid.open = 1;
      await Z.move(M.x + 3.5, 0, M.z + .8, 900, 3); for (let i = 0; i < 2; i++) { G.sfx('pop'); await Promise.all([M.move(M.x, 0, M.z, 420, 1.3), Z.move(Z.x, 0, Z.z, 420, 1.9)]); } await m.say(T.meet2); mom.open = kid.open = .15; m.shot(null); m.freeze(false);
      if (lv < 3) {
        const ws = one(lv === 1 ? FAR1 : TAG2), bad = (it, b) => m.say([T.card, EN(it.w), T.stand, EN(b.id)]);
        await m.sort({ key: `the-${ws.join('-')}`, label: `Gắn thẻ tên: ${ws.join(', ')}`, skill: 'ph.ghep', panel: true, bins: ws.map(w => ({ id: w, html: big(E[w], 92) })), items: ws.map(w => ({ html: w, w, bin: w })), ask: lv === 1 ? T.tag1 : T.tag, show: lv === 1 ? it => m.say([...it.w].map(S)) : null, explain: bad, placed: it => m.say(EN(it.w)), after: T.tidy });
      } else {
        const vs = [...one(VSET)], first = vs.map(v => one(VOW[v])), rest = any(vs.flatMap(v => VOW[v]).filter(w => !first.includes(w)), 2);
        await m.sort({ key: `giua-${vs.join('')}`, label: `Nghe âm giữa: ${vs.join(', ')}`, skill: 'ph.ghep', panel: true, bins: vs.map(v => ({ id: v, html: v })), items: [...first, ...rest].map(w => ({ html: E[w], w, bin: w[1] })), ask: T.vow, show: it => m.say(EN(it.w)), explain: (it, b) => m.say([T.no, S(b.id), EN(it.w), T.mid, S(it.w[1])]), after: T.tidy });
      }

      // ================= 6. mật khẩu cuối: hai mẹ con cùng há miệng, đèn trời bay lên
      {
        const w = fresh(lv === 1 ? EASY : MID), v = one([...'aeiou'].filter(c => !w.includes(c))), k = one([...'bdghmnpst'].filter(c => !w.includes(c)));
        await password(w, { pic: lv < 3, intro: T.last, extra: lv === 1 ? '' : lv === 2 ? k : v + k });
      }
      m.freeze(true); if (hatOn) { hatOn.remove(); hatOn = null; } m.shot({ x: home.x - 4.6, z: home.z - 7, y: 4.4, yaw: 0, dist: 20, pitch: .2 }); mom.open = kid.open = 1; G.sfx('win');
      const COL = ['#ff7a6b', '#ffd23f', '#ff9fc4', '#7ae0ff', '#b7ec9c', '#ffb347'], lamps = Array.from({ length: 12 }, (_, i) => m.prop(p => { p.cyl(0, 0, 0, .42, .95, COL[i % 6], { r2: .58, seg: 9, flat: 1, top: '#fff3b0' }); p.ball(0, .95, 0, .57, COL[i % 6], { seg: 9, sy: .4 }); p.cyl(0, -.12, 0, .3, .14, '#fff7b0', { seg: 8, flat: 1 }); }, i % 2 ? Z.x : M.x, 1.2, M.z, { s: 1, shadow: false }));
      const fly = Promise.all(lamps.map(async (l, i) => { await m.nap(i * 160); await l.move(home.x - 14 + i * 1.75, 4.4 + (i * 5 % 4) * 1.15, home.z - 6.6 - (i % 3), 2600); })), hop = (async () => { for (let i = 0; i < 4; i++) await Promise.all([M.move(M.x, 0, M.z, 480, 1.2), Z.move(Z.x, 0, Z.z, 480, 1.8)]); })(); quiet(fly); quiet(hop);
      await m.play('cheer', 900); await Promise.all([m.say(T.wow), fly, hop]);
    },
    lines: () => [...Object.values(T).flat(), ...Object.values(DEST), ...RID.map(a => a[1]), ...Object.values(SND).map(EN), ...Object.values(MEAN).map(x => `Đó là ${x}, không phải con vật.`),
      ...[...new Set([...MID, ...RID.map(a => a[0]), ...FAR1.flat(), ...FAR2.flat(), ...FAR3.flat(), ...[...DIAL1, ...DIAL2].map(a => a[0]), ...DIAL3.flatMap(a => [a[0], a[2]]), ...PAIR.flat(), ...PET, ...TAG2.flat(), ...Object.values(VOW).flat(), ...Object.keys(MEAN)])].map(EN)] });
})();

