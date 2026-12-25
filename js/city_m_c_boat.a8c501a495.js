// Nhiệm vụ "Bến Thuyền Chữ" (c_boat, thay bài boat): Bum làm HOA TIÊU. Chú mực mê mũ và râu, gỡ mất mũ nhọn, trăng khuyết, râu, gạch ngang của chữ trên cánh buồm.
// Bé nghe tên chữ rồi dẫn đúng thuyền ra khơi, gắn dấu khổng lồ lên thân chữ (o ô ơ, a ă â, e ê, u ư, d đ), đưa khách lên đúng thuyền, chở thuyền sang khu khác, nhặt thuyền con.
// Mức 1 dấu màu hồng, hai ba thuyền; mức 2 họ ba chữ, bốn món dấu; mức 3 nghe hai việc, nghe tả mà đoán chữ, suy ra chữ còn thiếu. Kết: đủ mười hai chữ ra khơi, mực có mũ riêng.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', PINK = '#ff3d7f', CREAM = '#fffaf0', WOOD = '#a0652e', GOLD = '#ffd23f', some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], quiet = p => { p.catch(() => {}); return p; };

  // ---------- kho chữ và câu của bài cũ (nguyên văn)
  const FAM = { e: ['e', 'ê'], u: ['u', 'ư'], d: ['d', 'đ'], o: ['o', 'ô', 'ơ'], a: ['a', 'ă', 'â'] }, ALL = Object.values(FAM).flat(), famOf = x => Object.keys(FAM).find(k => FAM[k].includes(x));
  const NAME = { o: 'o', 'ô': 'ô', 'ơ': 'ơ', a: 'a', 'ă': 'á', 'â': 'ớ', e: 'e', 'ê': 'ê', u: 'u', 'ư': 'ư', d: 'dờ', 'đ': 'đờ' }, ASC = { 'ô': 'o-mu', 'ơ': 'o-rau', 'ă': 'a-trang', 'â': 'a-mu', 'ê': 'e-mu', 'ư': 'u-rau', 'đ': 'd-gach' }, K = x => ASC[x] || x;
  const MARK = { 'ô': 'hat', 'â': 'hat', 'ê': 'hat', 'ă': 'moon', 'ơ': 'horn', 'ư': 'horn', 'đ': 'bar' }, KIND = ['hat', 'moon', 'horn', 'bar'], MARKED = Object.keys(MARK), join = (b, k) => (k ? MARKED.find(x => famOf(x) === b && MARK[x] === k) || null : b);
  const ODD = { e: 'o', 'ê': 'ô', u: 'ơ', 'ư': 'ơ', d: 'a', 'đ': 'a' };
  const FEAT = { o: 'Chữ o tròn xoe, không có mũ, không có râu.', 'ô': 'Chữ ô là chữ o đội mũ nhọn.', 'ơ': 'Chữ ơ là chữ o có râu.', a: 'Chữ a không đội mũ.', 'ă': 'Chữ á là chữ a đội mũ trăng khuyết.', 'â': 'Chữ ớ là chữ a đội mũ nhọn.', e: 'Chữ e không đội mũ.', 'ê': 'Chữ ê là chữ e đội mũ nhọn.', u: 'Chữ u không có râu.', 'ư': 'Chữ ư là chữ u có râu.', d: 'Chữ dờ không có gạch ngang.', 'đ': 'Chữ đờ có gạch ngang trên thân.' };
  const T = { intro: 'Bến Thuyền Chữ! Mỗi chiếc thuyền mang một chữ trên cánh buồm.', q: x => `Chữ ${NAME[x]} ở thuyền nào?`, thisB: y => `Thuyền này là chữ ${NAME[y]}.`, need: x => `Con cần tìm chữ ${NAME[x]}.`, go: x => `Thuyền chữ ${NAME[x]} ra khơi!`, look: 'Con nhìn kỹ cái mũ, cái râu nhé.', end: 'Tất cả thuyền đã ra khơi! Con giỏi quá!' };
  const now = x => `Bây giờ mình cần chữ ${NAME[x]}.`;      // đã có giọng trong phố
  // ---------- câu mới
  const DO = { 'ô': 'chữ o đội mũ nhọn', 'ơ': 'chữ o có râu', 'ă': 'chữ a đội mũ trăng khuyết', 'â': 'chữ a đội mũ nhọn', 'ê': 'chữ e đội mũ nhọn', 'ư': 'chữ u có râu' }, rid = x => `Thuyền của tớ là ${DO[x]}.`;
  const P = {
    m1: 'Hi hi! Tớ mê mũ và râu lắm! Tớ lấy nhé!', m2: 'Ối! Chú mực gỡ mất mũ và râu của chữ rồi!', m3: 'Con làm hoa tiêu, đưa các thuyền ra khơi nhé!',
    fix: 'Con gắn mũ, râu hoặc gạch cho đúng nhé.', no: 'Tiếng Việt không có chữ này con ạ.', body: 'Con mang tới đúng thân chữ nhé.', pass: 'Con đưa từng bạn lên đúng thuyền nhé.',
    col: 'Con nhặt hết thuyền con có chữ này nhé.', col2: 'Con nhặt hết thuyền con có hai chữ này nhé.', ord: 'Bác gọi thuyền nào trước, con dẫn đi trước nhé.', later: 'Thuyền này đi sau con ạ.',
    two: 'Con nhặt một món, rồi mang tới thuyền cần nó.', miss: 'Ba thuyền anh em phải khác chữ nhau.', last: 'Con gắn cho thuyền ở giữa nhé.', back: 'Mình về bến cảng nhé.', got: 'Thuyền chữ đẹp quá! Cám ơn hoa tiêu!',
    f1: 'Tớ trả hết mũ và râu rồi. Tớ xin lỗi nhé!', f2: 'Bác tặng Mực một chiếc mũ riêng đây!', f3: 'Mũ của tớ! Mình làm bạn nhé!',
  };
  const TO = { beach: { n: 'nbeach', s: 'Con mang thuyền này tới Bãi Biển nhé.', x: 10.4, z: -.4 }, aqua: { n: 'naqua', s: 'Con mang thuyền này tới Thủy Cung nhé.', x: 10.8, z: -.8 } };

  // ---------- chữ khổng lồ: thân chữ là biển chữ, dấu là khối 3D nên gỡ ra gắn vào được. Đơn vị: em (cỡ chữ)
  let box = null; const glyph = b => { if (!box) { const c = document.createElement('canvas').getContext('2d'); c.font = '700 100px "Baloo 2","Nunito",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; box = {}; for (const k of 'oaeud') { const a = c.measureText(k); box[k] = { l: -a.actualBoundingBoxLeft / 100, r: a.actualBoundingBoxRight / 100, t: a.actualBoundingBoxAscent / 100, b: -a.actualBoundingBoxDescent / 100 }; } } return box[b]; };
  const PTS = { hat: [[-.2, -.06], [0, .09], [.2, -.06]], moon: [[-.19, .08], [-.15, -.01], [-.06, -.06], [.06, -.06], [.15, -.01], [.19, .08]], horn: [[-.03, 0], [.08, .01], [.15, .06], [.17, .14], [.14, .22]], bar: [[-.12, 0], [.12, 0]] };
  const mark = (p, k, em, color, x = 0, y = 0, z = 0) => { const L = PTS[k], r = .052 * em; for (let i = 0; i < L.length; i++) { const [a, b] = L[i]; p.ball(x + a * em, y + b * em, z, r, color, { seg: 8, sz: .7, flat: 1 }); if (i) { const [c, d] = L[i - 1], dx = (a - c) * em, dy = (b - d) * em; p.cyl(x + c * em, y + d * em, z, r, Math.hypot(dx, dy), color, { seg: 8, rz: Math.atan2(-dx, dy), flat: 1 }); } } };
  // chỗ gắn dấu, tính từ chân chữ (đường kẻ) và giữa chữ
  const spot = (b, k) => { const g = glyph(b), y = v => v - g.b; return k === 'hat' ? [(g.l + g.r) / 2, y(g.t) + .15] : k === 'moon' ? [(g.l + g.r) / 2, y(g.t) + .13] : k === 'horn' ? [g.r - (b === 'o' ? .06 : .05), y(g.t) - (b === 'o' ? .08 : .05)] : b === 'd' ? [g.r - .1, y(g.t) - .11] : [0, y(g.t) / 2]; };
  // vẽ chữ x (hoặc thân b với dấu k), (0, y, z) là chân chữ. pulse: dấu nhún nhảy để bé nhìn
  const letter = (p, x, y, z, em, o = {}) => {
    const b = o.b || famOf(x), k = o.k !== undefined ? o.k : MARK[x], h = em / .72, w = em * 1.02; p.sign(0, y - glyph(b).b * em - .4 * h, z, b, { w, h, bg: 'none', fg: INK, board: false });
    if (k) { const [a, c] = spot(b, k); if (o.pulse) p.part(a * em, y + c * em, z + .06, q => mark(q, k, em, PINK), (g, t) => g.scale.setScalar(1.12 + Math.sin(t * 9) * .2)); else mark(p, k, em, o.color || PINK, a * em, y + c * em, z + .04); }
  };

  // ---------- thuyền buồm: gốc ở mặt nước, mặt buồm quay nam
  const kho = {}, geo = (k, f) => kho[k] || (kho[k] = f(window.THREE)), HULL = ['#ff7aa2', '#ffc93d', '#5cc8ff', '#7ed957', '#b48cff', '#ff9f43'], EM = 3, SB = 1.72, SZ = .16;
  const shape = (T, pts, d) => new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
  const hullGeo = () => geo('hull', T => { const s = new T.Shape(); s.moveTo(-2.05, 1); s.quadraticCurveTo(-1.75, -.3, -.9, -.35); s.lineTo(.9, -.35); s.quadraticCurveTo(1.75, -.3, 2.05, 1); s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelThickness: .2, bevelSize: .12, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -.5); });
  const sailGeo = (n, k) => geo('sail' + n, T => shape(T, [[-1.66 - k, -k], [1.66 + k, -k], [1.66 + k, 2.72 + k], [.1, 3.42 + k * 1.2], [-.1, 3.42 + k * 1.2], [-1.66 - k, 2.72 + k]], .1));
  // tên bé trên buồm: phông Roboto cho rõ dấu (Baloo 2 vẽ "ế" dính dấu)
  const tenSvg = t => { const w = t.replace(/[<>&"]/g, '').trim().split(/\s+/), k = w.length > 1 ? [w.slice(0, -1).join(' '), w[w.length - 1]] : w, n = Math.min(k.length > 1 ? 44 : 72, 186 / (.72 * Math.max(...k.map(x => x.length)))); return `<svg viewBox="0 0 200 100">${k.map((x, i) => `<text x="100" y="${k.length > 1 ? 43 + i * 52 : 54 + n * .36}" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="${n}" fill="#e8343f">${x}</text>`).join('')}</svg>`; };
  const boat = (p, o) => {
    const c = o.hull || HULL[0]; p.raw(hullGeo(), 0, 0, 0, 1, 1, 1, c); p.soft(0, .98, 0, 4.3, .2, 1.5, CREAM, { b: .08 });
    p.cyl(0, 1, -.12, .1, 4.4, WOOD, { seg: 7 }); p.raw(sailGeo('i', .1), 0, 1.36, 0, 1, 1, .8, INK, { flat: 1 }); p.raw(sailGeo('o', 0), 0, 1.36, .06, 1, 1, 1, '#ffffff', { flat: 1 }); p.raw(geo('co', T => shape(T, [[0, 0], [.85, .26], [0, .52]], .06)), .05, 4.86, -.12, 1, 1, 1, o.flag || c, { flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * .42, .52, .72, .17, '#ffffff', { seg: 9, sz: .5, flat: 1 }); p.ball(s * .42, .52, .79, .09, INK, { seg: 7, sz: .5 }); p.ball(s * .85, .34, .7, .13, '#ff9fb2', { seg: 7, sz: .3, flat: 1 }); }
    for (let i = 0; i < 5; i++) { const a = PI * (1.15 + i * .175); p.ball(Math.cos(a) * .18, .42 + Math.sin(a) * .14, .74, .04, INK, { seg: 5 }); }
    for (let i = 0; i < 6; i++) p.ball(-2 + i * .8, .04, .78 + (i % 2) * .08, .2, '#ffffff', { seg: 6, sy: .3, flat: 1 });
    if (o.name) p.sign(0, 1.9, SZ, tenSvg(o.name), { w: 3, h: 1.5, board: false }); else if (o.x) letter(p, o.x, SB, SZ, EM, { color: o.ink ? INK : PINK, ...o.L });
  };
  const small = (o, s) => (p, back) => p.at(0, 0, 0, back === true ? PI : 0, q => boat(q, o), s);
  const held = (o, s) => p => small(o, s)(p, true);      // đội trên đầu: quay mặt buồm về phía máy quay đi sau lưng bé
  // ---------- khách đi thuyền
  const PET = [['#f4ece6', 'long'], ['#ffb566', 'tri'], ['#a8744a', 'round'], ['#8bd66a', 'eyes'], ['#ff9f7a', 'tri']], pet = (p, i) => {
    const [c, e] = PET[i % 5]; p.cyl(0, 0, 0, .42, .7, ['#5cc8ff', '#ff7aa2', '#ffc93d', '#b48cff', '#5fd0b0'][i % 5], { seg: 10, r2: .3 }); p.ball(0, 1.05, 0, .5, c, { seg: 12, sy: .92 });
    for (const s of [-1, 1]) { p.ball(s * .18, e === 'eyes' ? 1.5 : 1.1, e === 'eyes' ? .14 : .46, .075, INK, { seg: 7 }); p.ball(s * .3, .95, .4, .08, '#ff9fb2', { seg: 6, sz: .4 }); if (e === 'long') p.ball(s * .18, 1.75, 0, .13, c, { seg: 7, sy: 2.7 }); if (e === 'tri') p.cone(s * .3, 1.4, 0, .18, .36, c, { seg: 4 }); if (e === 'round') p.ball(s * .36, 1.42, 0, .17, c, { seg: 7 }); if (e === 'eyes') p.ball(s * .18, 1.46, .02, .16, c, { seg: 8 }); }
    p.ball(0, .96, .48, .06, INK, { seg: 6 }); p.box(0, .84, .47, .16, .04, .04, '#a8434f');
  };
  // ---------- chú mực: mình tím, vây hai bên, mắt to, tám xúc tu
  const SQ = '#9b7bf0', SQ2 = '#c9b4ff', squid = p => {
    p.ball(0, 2.1, 0, 1, SQ, { seg: 18, sy: 1.25 }); p.cone(0, 2.9, 0, .72, 1, SQ, { seg: 16 }); for (const s of [-1, 1]) { p.ball(s * .85, 2.85, -.1, .55, SQ2, { seg: 10, sy: .75, sz: .3, rz: -s * .5 }); p.ball(s * .4, 1.85, .82, .32, '#ffffff', { seg: 12, sz: .6, flat: 1 }); p.ball(s * .37, 1.83, 1, .17, INK, { seg: 9, sz: .5 }); p.ball(s * .31, 1.91, 1.08, .06, '#ffffff', { seg: 6, flat: 1 }); p.ball(s * .7, 1.45, .72, .17, '#ff9fc4', { seg: 8, sz: .4, flat: 1 }); }
    for (let i = 0; i < 7; i++) { const a = PI * (1.12 + i * .127); p.ball(Math.cos(a) * .3, 1.42 + Math.sin(a) * .2, .93, .05, INK, { seg: 5 }); }
    for (const [x, y] of [[-.35, 2.65], [.3, 2.8], [.05, 2.45]]) p.ball(x, y, .72 - (y - 2.4) * .35, .12, SQ2, { seg: 7, sz: .4, flat: 1 });
    p.part(0, .9, 0, q => { for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .2, cx = Math.cos(a), cz = Math.sin(a); for (let j = 0; j < 5; j++) q.ball(cx * (.45 + j * .27), -.05 - j * .16 + (j > 2 ? (j - 2) * .24 : 0), cz * (.45 + j * .27) * .8, .27 - j * .035, j % 2 ? SQ2 : SQ, { seg: 7 }); } }, (g, t) => { g.rotation.y = Math.sin(t * 1.6) * .16; g.scale.set(1 + Math.sin(t * 2.4) * .05, 1 - Math.sin(t * 2.4) * .1, 1); });
    p.disc(0, 0, 1.9, '#9fe3ff', .13, { seg: 20 });
  };
  // bản nhẹ của chú mực cho khung (đứng cạnh sân ở mỗi câu hỏi): dưới 900 tam giác, đội một cái mũ nhọn sưu tầm được
  const quai = p => {
    const up = PI / 2; p.ball(0, 1.22, 0, .62, SQ, { seg: 12, sy: 1.2 }); p.cone(0, 1.62, 0, .46, .6, SQ, { seg: 10 }); p.box(-.14, 2.2, .1, .34, .1, .1, PINK, { rz: .7, flat: 1 }); p.box(.14, 2.2, .1, .34, .1, .1, PINK, { rz: -.7, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * .52, 1.78, -.06, .34, SQ2, { seg: 5, sy: .7, sz: .35, rz: -s * .5 }); p.ball(s * .25, 1.3, .52, .21, '#ffffff', { seg: 7, sz: .6, flat: 1 }); p.cyl(s * .23, 1.28, .63, .11, .03, INK, { seg: 8, rx: up, flat: 1 }); p.cyl(s * .45, 1.03, .5, .1, .03, '#ff9fc4', { seg: 7, rx: up, ry: s * .5, flat: 1 }); }
    for (let i = 0; i < 4; i++) { const a = PI * (1.2 + i * .2); p.box(Math.cos(a) * .17, .98 + Math.sin(a) * .11, .6, .11, .05, .06, INK, { rz: a - PI * 1.5, flat: 1 }); }
    for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6, x = Math.cos(a), z = Math.sin(a) * .8, q = i % 2 ? SQ2 : SQ; p.cyl(x * .72, .06, z * .72, .13, .75, SQ, { seg: 5, rx: -z * .7, rz: x * .7, r2: .2 }); p.cyl(x * .7, .1, z * .7, .13, .42, q, { seg: 5, rx: z * 1.45, rz: -x * 1.45, r2: .06 }); }
  };
  const LOOT = [['horn', 0, 1.12, 1.12, 2.4], ['hat', 0, 4.05, .1, 3.4], ['moon', -1.2, 3.35, .05, 3], ['bar', 0, 2.5, 1.02, 3.2]];
  const cap = p => { p.cyl(0, 0, 0, .62, .3, '#2f62b5', { seg: 16 }); p.cyl(0, .28, 0, .62, .32, '#ffffff', { seg: 16, r2: .86 }); p.ball(0, .6, 0, .86, '#ffffff', { seg: 16, sy: .25 }); p.ball(0, .06, .5, .5, INK, { seg: 10, sy: .14, sz: .7 }); p.ring(0, .3, .78, .15, .05, GOLD, { seg: 10 }); p.ball(0, .95, 0, .17, '#ff5d5d', { seg: 8 }); };
  const wearCap = [0, 3.35, .12];

  async function steps(m, lv) {
    const B = C.blocks.port, X = B.x, Z = B.z, CZ = Z + .7, hero = C.player, ink = lv > 1, W = C.W;
    m.clean(() => { const n = C.who('nport'); if (n) { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; } });
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, padOf = f => W.pads.find(f), tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); };
    // chạm vào cánh buồm cũng là chọn thuyền đó, như chạm vào bệ
    let seen = null; tick(() => { const l = W.taps; if (!l || l === seen) return; seen = l; for (const s of W.pads) { if (!s.o.sail || s.off) continue; const e = l.find(e => e.x === s.x && e.z === s.z); if (e) l.push({ get x() { return s.x; }, get z() { return s.z - 3.8; }, h: 3.2, px: 100, fn: e.fn }); } });
    // ---- con kênh trong sân: nước dâng, thuyền vào đậu trước mặt bé
    m.prop(p => { p.slab(0, .7, 33, 4.2, '#46bdea', .05); for (const z of [-1.45, 2.85]) p.box(0, 0, z, 33, .2, .3, '#d8cfc0'); for (let i = 0; i < 22; i++) p.box(-15.5 + (i * 61 % 31), .05, -.9 + (i * 37 % 34) / 10, 1.2, .015, .1, '#c9f0ff', { flat: 1 }); }, X, .02, Z, { shadow: false });
    // ---- chú mực đội đồ gỡ được, mỗi việc xong lại trả một món
    const sq = m.prop(squid, X - 11.6, 0, CZ + .1, { shadow: false }), S = { x: X - 11.6, z: CZ + .1, up: 0, hop: 0, talk: false }; const loot = LOOT.map(([k, x, y, z, em]) => { const g = mesh(p => mark(p, k, em, PINK)); g.position.set(x, y, z); g.visible = false; sq.g.add(g); return g; });
    tick(t => { S.hop = Math.max(0, S.hop - .03); sq.g.visible = S.up > .02; sq.g.position.set(S.x, .1 - 4.6 * (1 - S.up) + Math.sin(t * 2) * .1 + Math.abs(Math.sin(t * 7)) * .7 * Math.min(1, S.hop), S.z); sq.g.rotation.z = Math.sin(t * 1.5) * .05 + (S.talk ? Math.sin(t * 11) * .06 : 0); });
    const muc = async t => { S.talk = true; S.hop = 1; try { await m.say(t, 'muc'); } finally { S.talk = false; } }, joy = () => { S.hop = 1.6; };
    const pop = v => m.tween(450, u => { S.up = v ? u : 1 - u; });
    // xong một câu (bệ đã dọn): mực trồi lên, cười, trả một món cho người đứng đó rồi lặn. Đang hỏi thì mực không đứng trong sân
    const give = async (to = 'nport') => { const i = loot.findIndex(g => g.visible); if (i < 0) return; m.freeze(true); m.shot({ x: S.x + 3, z: S.z + 1.5, y: 2.6, yaw: 0, dist: 14, pitch: .24 }); G.sfx('pop'); await pop(true); joy(); await m.nap(500); loot[i].visible = false; const n = C.who(to), r = m.prop(p => mark(p, LOOT[i][0], 3, PINK), S.x, 3.4, S.z, { shadow: false }); await r.move(n.x, 3, n.z, 1100, 4); r.remove(); G.sfx('star'); await pop(false); m.shot(null); m.freeze(false); };

    // ---- thuyền chạy ra khơi: lui ra sau các thuyền khác rồi lướt về phía đông
    let going = []; const gone = async () => { await Promise.all(going); going = []; }, sail = (...a) => { const p = sail1(...a); going.push(quiet(p)); return p; }, sail1 = async (o, x0, wait = 0, z0 = CZ, pal) => { const r = m.prop(p => boat(p, o), x0, 0, z0, { shadow: false }); if (pal != null) r.g.add(seat(pal)); await m.nap(wait); await m.tween(350, u => { r.g.position.z = z0 + (Z - .75 - z0) * u; }); const d = X + 18.5 - x0; await m.tween(900 + d * 45, u => { r.g.position.x = x0 + d * u; r.g.position.y = .14 + Math.abs(Math.sin(u * 12)) * .16; r.g.rotation.z = Math.sin(u * 14) * .05; }); r.remove(); };
    const launch = s => { s.pad.g.visible = false; G.sfx('star'); quiet(sail(s.o.boat, s.x, 0, CZ, s.pet)); joy(); };
    const seat = i => { const g = mesh(p => pet(p, i)); g.position.set(1.72, 1.12, .3); g.scale.setScalar(.95); return g; };
    // ---- bệ đáp án có thuyền thật ở kênh phía sau
    const dock = (x, i, o = {}) => { const b = { x, hull: HULL[i % 6], ink, ...o }; return { x, boat: b, sail: true, y: 1, build: p => p.at(0, 0, -3.8, 0, q => boat(q, b)) }; };
    const cam = (n, o) => ({ x: X, z: Z + (n > 3 ? 5.4 : 5.8), y: 2.2, yaw: 0, dist: n > 3 ? 22 : 19.5, pitch: .36, ...o }), hues = n => some([0, 1, 2, 3, 4, 5], n);
    // ---- giảng: kéo hai cánh buồm lớn lên, dấu phân biệt nhún nhảy
    const teach = async (y, x, at, back, first) => {
      const l = (y && y !== x ? [y, x] : [x]), px = l.length > 1 ? [-2.35, 2.35] : [0], r = l.map((c, i) => m.prop(p => { p.cyl(0, 0, -.1, .1, 4.4, WOOD, { seg: 7 }); p.raw(sailGeo('i', .1), 0, .45, 0, 1.16, 1.16, .8, INK, { flat: 1 }); p.raw(sailGeo('o', 0), 0, .45, .06, 1.16, 1.16, 1, '#ffffff', { flat: 1 }); letter(p, c, .85, .16, 3.4, { pulse: true }); }, at.x + px[i], 0, at.z - .4, { shadow: false }));
      const hid = W.pads.filter(s => s.pad.g.visible && (at !== PORT || !s.o.sail)); hid.forEach(s => { s.pad.g.visible = false; }); const lit = k => r.forEach((a, i) => a.g.scale.setScalar(l.length < 2 || i === k ? 1 : .78)); m.shot({ x: at.x, z: at.z - .4, y: 2.5, yaw: 0, dist: 11.5, pitch: .2 }); G.sfx('pop');
      try { if (l.length > 1) { lit(0); await m.say([T.thisB(y), FEAT[y]]); } lit(l.length - 1); await m.say([first || T.need(x), FEAT[x]]); } finally { r.forEach(a => a.remove()); hid.forEach(s => { s.pad.g.visible = true; }); if (back) m.shot(back); } if (back) await m.tween(900, () => {});      // đợi máy quay về chỗ cũ rồi mới cho chạm
    };
    const PORT = { x: X, z: Z + 8 };

    // ---------- CÁC VIỆC
    // 1. nghe tên chữ, dẫn đúng thuyền
    const pick = (x, list) => { const h = hues(list.length), sh = cam(list.length); return m.choose({ key: 'nghe-' + K(x), label: `Nghe tên, tìm chữ ${x} (${list.join(', ')})`, options: list.map((c, i) => ({ ...dock(c, h[i]), ok: c === x })), gap: list.length > 3 ? 4.9 : list.length > 2 ? 5.6 : 6.4, shot: sh, ask: T.q(x), explain: o => teach(o.x, x, PORT, sh), brief: () => teach(null, x, PORT, sh), reask: T.q(x), after: async o => { launch(padOf(s => s.o === o)); await m.say(T.go(x)); await gone(); } }); };
    // 2. gắn dấu khổng lồ lên thân chữ. sib: hai thuyền anh em đậu hai bên (mức 3, suy ra chữ còn thiếu)
    const fix = (x, kinds, o = {}) => {
      const b = famOf(x), h = hues(3), sh = { x: 0, z: -2.8, y: 2.2, dist: 20.5, pitch: .42 }, back = { x: X, z: Z + 5.2, y: 2.2, yaw: 0, dist: 20.5, pitch: .42 }, [bx, em] = [0, EM]; let k = null, g = null, tm = []; const hull = HULL[h[0]];
      const put = v => { if (g) { g.remove(); g = null; } k = v; if (v) { const [a, c] = spot(b, v); g = m.prop(p => mark(p, v, em, PINK), X + bx + a * em, SB + c * em, CZ + SZ + .1, { shadow: false }); } };
      return m.make({ key: (o.sib ? 'thieu-' : 'gan-') + K(x), label: o.sib ? `Suy ra chữ còn thiếu: ${x}` : `Gắn dấu cho chữ ${b} thành ${x}`, shot: sh, okAt: [8, 2.6], next: () => (k === MARK[x] ? null : MARK[x]),
        build: a => {
          tm.push(m.prop(p => boat(p, { x: b, hull }), X + bx, 0, CZ, { shadow: false })); (o.sib || []).forEach((c, i) => tm.push(m.prop(p => boat(p, { x: c, hull: HULL[h[i + 1]] }), X + (i ? 5.4 : -5.4), 0, CZ, { shadow: false })));
          kinds.forEach((v, i) => a.pad((i - (kinds.length - 1) / 2) * 4.7, -2.2, '', async () => { const [ax, c] = spot(b, v), px = X + (i - (kinds.length - 1) / 2) * 4.7, f = m.prop(p => mark(p, v, em, PINK), px, 1.7, Z + 5.8, { shadow: false }); put(v); const mine = g; mine.g.visible = false; quiet(f.move(X + bx + ax * em, SB + c * em, CZ + SZ + .1, 480, 1.4).then(() => { f.remove(); mine.g.visible = true; G.sfx('star'); })); }, { id: v, y: .5, build: p => { p.cyl(0, .1, 0, .7, .5, CREAM, { seg: 14, r2: .5 }); mark(p, v, 4, PINK, 0, v === 'hat' || v === 'moon' ? 1.05 : .82, 0); } }));
        },
        check: () => k === MARK[x] || { k }, reset: () => put(null), wrong: () => put(kinds.find(v => v !== MARK[x])), solve: async fast => { put(MARK[x]); if (!fast) { G.sfx('star'); await m.nap(900); } },
        ask: o.sib ? [P.miss, P.last] : [P.fix, now(x)], explain: async r => { const y = join(b, r.k); if (y) { if (o.sib) await m.say(P.miss); await teach(y, x, PORT, back, now(x)); } else { await m.say(P.no); await teach(null, x, PORT, back, now(x)); } }, brief: () => teach(null, x, PORT, back, now(x)),
        after: async () => { G.sfx('star'); if (o.keep) { await m.say(FEAT[x]); tm.forEach(r => r.remove()); put(null); return; } const all = [{ x, hull }, ...(o.sib || []).map((c, i) => ({ x: c, hull: HULL[h[i + 1]] }))], xs = [0, -5.4, 5.4]; tm.forEach(r => r.remove()); put(null); all.forEach((b2, i) => quiet(sail(b2, X + xs[i], [350, 700, 0][i]))); joy(); await m.say(T.go(x)); await gone(); } });
    };
    // 3. mức 3: hai thuyền, nghe hai việc. Nhặt dấu, đội lên đầu, mang tới thuyền cần nó
    const fix2 = xs => {
      const bs = xs.map(famOf), h = hues(2), sh = { x: 0, z: -2.8, y: 2.2, dist: 20.5, pitch: .42 }, back = { x: X, z: Z + 5.2, y: 2.2, yaw: 0, dist: 20.5, pitch: .42 }, bx = [-4.8, 4.8]; let on = [null, null], g = [null, null], hand = null, tm = [];
      const put = (i, v) => { if (g[i]) { g[i].remove(); g[i] = null; } on[i] = v; if (v) { const [a, c] = spot(bs[i], v); g[i] = m.prop(p => mark(p, v, EM, PINK), X + bx[i] + a * EM, SB + c * EM, CZ + SZ + .1, { shadow: false }); } }, take = v => { hand = v; m.carry(v ? { build: p => mark(p, v, 4, PINK, 0, .4, 0) } : null); }, bad = () => xs.findIndex((x, i) => on[i] !== MARK[x]);
      return m.make({ key: 'hai-' + xs.map(K).join('-'), label: `Nghe hai việc: gắn dấu thành ${xs.join(' và ')}`, shot: sh, okAt: [10.4, -3], next: () => { const i = bad(); return i < 0 ? null : hand === MARK[xs[i]] ? 't' + i : MARK[xs[i]]; },
        build: a => {
          bs.forEach((b, i) => { tm.push(m.prop(p => boat(p, { x: b, hull: HULL[h[i]] }), X + bx[i], 0, CZ, { shadow: false })); a.pad(bx[i], -3.4, '', async () => { if (!hand) return; const v = hand, [ax, c] = spot(b, v), f = m.prop(p => mark(p, v, EM, PINK), hero.x, 3.2, hero.z, { shadow: false }); take(null); put(i, v); const mine = g[i]; mine.g.visible = false; quiet(f.move(X + bx[i] + ax * EM, SB + c * EM, CZ + SZ + .1, 450, 1).then(() => { f.remove(); mine.g.visible = true; G.sfx('star'); })); }, { id: 't' + i, sail: true, y: 1 }); });
          KIND.forEach((v, i) => a.pad(-7.2 + i * 4.8, .6, '', () => take(v), { id: v, y: .5, build: p => { p.cyl(0, .1, 0, .7, .5, CREAM, { seg: 14, r2: .5 }); mark(p, v, 4, PINK, 0, v === 'hat' || v === 'moon' ? 1.05 : .82, 0); } }));
        },
        check: () => { const i = bad(); return i < 0 || { i, k: on[i] }; }, reset: () => { take(null); put(0, null); put(1, null); }, wrong: () => { take(null); put(0, KIND.find(v => v !== MARK[xs[0]])); put(1, MARK[xs[1]]); }, solve: async fast => { take(null); for (const i of [0, 1]) { put(i, MARK[xs[i]]); if (!fast) { G.sfx('star'); await m.nap(900); } } },
        ask: [P.two, now(xs[0]), now(xs[1])], explain: async r => { const y = join(bs[r.i], r.k), x = xs[r.i]; if (!y) await m.say(P.no); await teach(y, x, PORT, back, now(x)); }, brief: async () => { await teach(null, xs[0], PORT, null, now(xs[0])); await teach(null, xs[1], PORT, back, now(xs[1])); },
        after: async () => { take(null); await m.say([FEAT[xs[0]], FEAT[xs[1]]]); tm.forEach(r => r.remove()); put(0, null); put(1, null); quiet(sail({ x: xs[1], hull: HULL[h[1]] }, X + bx[1])); await gone(); } });
    };
    // 4. mang dấu tới đúng thân chữ, chữ đổi ngay trên buồm
    const bring = (xs, bodies) => {
      const h = hues(bodies.length), sh = cam(bodies.length), done = {}; let cur = null, ask = [P.body];
      return m.sort({ key: 'mang-' + xs.map(K).join('-'), label: `Mang dấu về thân chữ: ${xs.join(', ')}`, bins: bodies.map((b, i) => ({ ...dock(b, h[i]), id: b })), items: xs.map(x => ({ x, bin: famOf(x), build: p => mark(p, MARK[x], 4, PINK, 0, .5, 0) })), gap: 5.6, shot: sh, ask: again => (again ? null : m.say(ask)), show: it => { cur = it; return m.say(now(it.x)); },
        explain: (it, b) => teach(done[b.id] || b.id, it.x, PORT, sh, now(it.x)), brief: it => teach(null, it.x, PORT, sh, now(it.x)), get reask() { return now(cur.x); },
        placed: async it => { const s = padOf(q => q.o.id === it.bin), k = MARK[it.x], [a, c] = spot(it.bin, k), f = m.prop(p => mark(p, k, EM, PINK), hero.x, 3.4, hero.z, { shadow: false }); m.carry(null); await f.move(s.x + a * EM, SB + c * EM, CZ + SZ + .1, 500, 1.2); f.remove(); const g = mesh(p => mark(p, k, EM, PINK)); g.position.set(a * EM, SB + c * EM, -3.8 + SZ + .1); s.pad.g.add(g); s.o.boat.x = it.x; s.o.boat.ink = false; done[it.bin] = it.x; G.sfx('star'); await m.say(FEAT[it.x]); },
        after: async () => { convoy(); await gone(); } });
    };
    const convoy = () => { W.pads.filter(s => s.o.boat && !s.off).sort((a, b) => b.x - a.x).forEach((s, i) => { s.pad.g.visible = false; quiet(sail(s.o.boat, s.x, i * 350, CZ, s.pet)); }); G.sfx('star'); joy(); };
    // 5. đưa khách lên đúng thuyền: nghe tên chữ, mức 3 nghe tả rồi tự đoán
    const board = (xs, list, riddle) => {
      const h = hues(list.length), sh = cam(list.length), who = some([0, 1, 2, 3, 4], xs.length); let cur = null; const q = it => (riddle ? rid(it.x) : T.q(it.x));
      return m.sort({ key: (riddle ? 'doan-' : 'khach-') + xs.map(K).join('-'), label: `${riddle ? 'Nghe tả, đoán' : 'Đưa khách lên'} thuyền chữ ${xs.join(', ')}`, bins: list.map((c, i) => ({ ...dock(c, h[i]), id: c })), items: xs.map((x, i) => ({ x, bin: x, i: who[i], build: p => pet(p, who[i]) })), gap: list.length > 3 ? 4.9 : 5.6, shot: sh, ask: again => (again ? null : m.say(P.pass)), show: it => { cur = it; return m.say(q(it)); },
        explain: (it, b) => teach(b.id, it.x, PORT, sh), brief: it => teach(null, it.x, PORT, sh), get reask() { return q(cur); },
        placed: async it => { const s = padOf(p => p.o.id === it.bin), g = seat(it.i); m.carry(null); s.pet = it.i; g.position.z -= 3.8; s.pad.g.add(g); if (riddle) await m.say(FEAT[it.x]); else await m.nap(500); }, after: async () => { convoy(); await gone(); } });
    };
    // 6. mức 3: bác gọi hai thuyền, dẫn đi đúng thứ tự
    const call = (xs, list) => { const h = hues(list.length), sh = cam(list.length), ask = [P.ord, T.go(xs[0]), T.go(xs[1])]; let k0 = 0; return m.order({ key: 'goi-' + xs.map(K).join('-'), label: `Nghe hai chữ, dẫn thuyền theo thứ tự: ${xs.join(', ')}`, items: list.map((c, i) => ({ ...dock(c, h[i]), ...(xs.includes(c) ? { pos: xs.indexOf(c) } : {}) })), gap: 4.9, lift: false, shot: sh, ask: () => m.say(k0 ? [now(xs[1])] : ask), get reask() { return k0 ? now(xs[1]) : ask; }, explain: async (o, k) => { if (o.pos === 1 && k === 0) { await m.say(P.later); await teach(null, xs[0], PORT, sh); } else await teach(o.x, xs[k], PORT, sh); }, brief: (o, k) => teach(null, xs[k], PORT, sh), placed: async o => { k0 = 1; launch(padOf(s => s.o === o)); await m.nap(500); }, after: async () => { await gone(); } }); };
    // ---------- chuyến đi: chở thuyền vừa sửa sang khu khác, rồi nhặt thuyền con trôi dạt
    const trip = async (id, x, want, others) => {
      const D = C.blocks[id], t = TO[id], at = { x: D.x, z: D.z + 8 }; m.carry({ build: held({ x, hull: HULL[2] }, .42) }); await m.go(t.n, { say: t.s, icon: '⛵' });
      m.freeze(true); m.carry(null); m.prop(p => { p.disc(0, 0, 2.9, '#f3e2bd', .04, { seg: 26 }); p.disc(0, 0, 2.6, '#46bdea', .07, { seg: 26 }); }, D.x + t.x, 0, D.z + t.z, { shadow: false }); const nb = m.prop(p => boat(p, { x, hull: HULL[2] }), D.x + t.x, 0, D.z + t.z, { shadow: false, s: .62 }); m.shot({ x: D.x + t.x, z: D.z + t.z + 2, y: 2.4, yaw: 0, dist: 13, pitch: .26 }); G.sfx('star'); quiet(m.tween(900, u => { nb.g.position.y = .14 + Math.abs(Math.sin(u * PI * 2)) * .5; }));
      S.x = D.x - 9.6; S.z = D.z + .6; await m.say(P.got, t.n); m.shot(null); m.freeze(false);
      const its = G.shuffle([...want.flatMap(w => Array(want.length > 1 ? 2 : 3).fill(w)), ...others]), xs = [[-6.8, -6], [-2.3, -6], [2.2, -6], [6.7, -6], [-4.8, 1.4], [0, 1.4], [4.8, 1.4]].slice(0, its.length), sh = { x: at.x, z: at.z - 1.6, y: 1.2, yaw: 0, dist: 21.5, pitch: .64 }, h = its.map((_, i) => i);
      await m.collect({ key: 'thuyen-con-' + want.map(K).join('-'), label: `Nhặt thuyền con có chữ ${want.join(', ')}`, at: id, spots: xs.map(([a, b]) => ({ x: at.x + a, z: at.z + b })), shot: sh, items: its.map((c, i) => ({ x: c, ok: want.includes(c), y: 1.7, build: p => { p.disc(0, .1, 1.75, '#46bdea', .06, { seg: 22 }); p.at(0, .05, 0, 0, q => boat(q, { x: c, hull: HULL[h[i] % 6], ink }), .66); } })), ask: [want.length > 1 ? P.col2 : P.col, ...want.map(now)],
        explain: o => teach(o.x, want.find(w => famOf(w) === famOf(o.x)) || want[0], at, sh), brief: o => teach(null, want.find(w => famOf(w) === famOf(o.x)) || want[0], at, sh) });
      await give(t.n); m.carry({ build: held({ x: want[0], hull: HULL[1] }, .42) }); await m.go('port', { say: P.back, icon: '⚓' }); m.carry(null); S.x = X - 11.6; S.z = CZ + .1;
    };

    // ---------- MỞ: mực thò tay gỡ dấu
    m.freeze(true); S.up = 0; const X0 = ['ă', 'ô', 'ư', 'đ'], bx = [-5.4, -.9, 3.6, 8.1], base = X0.map((x, i) => m.prop(p => boat(p, { x: famOf(x), hull: HULL[i] }), X + bx[i], 0, CZ, { shadow: false })), mk = X0.map((x, i) => { const [a, c] = spot(famOf(x), MARK[x]); return m.prop(p => mark(p, MARK[x], EM, PINK), X + bx[i] + a * EM, SB + c * EM, CZ + SZ + .1, { shadow: false }); });
    m.shot({ x: X - .8, z: Z + 2.4, y: 2.8, yaw: 0, dist: 19, pitch: .24 }); await Promise.all([m.walk(X + 5, Z + 6.5), m.say(T.intro)]); G.sfx('pop'); await m.tween(600, u => { S.up = u; });
    const s1 = quiet(muc(P.m1)), li = X0.map(x => LOOT.findIndex(l => l[0] === MARK[x])); await Promise.all(mk.map((r, i) => m.nap(500 + i * 260).then(async () => { const L = LOOT[li[i]]; await r.move(S.x + L[1], L[2], S.z + L[3], 700, 2.5); r.remove(); loot[li[i]].visible = true; G.sfx('pop'); }))); await s1;
    await Promise.all([m.say([P.m2, P.m3]), m.nap(1500).then(() => pop(false))]); await Promise.all(base.map((r, i) => m.tween(700 + i * 80, u => { r.g.position.y = .14 - u * 7; }).then(() => r.remove()))); m.shot(null); m.freeze(false);

    // ---------- ba mức
    const f2 = G.shuffle(['e', 'u', 'd']), f3 = G.shuffle(['o', 'a']), mk1 = f => one(FAM[f].filter(x => MARK[x])), any = f => one(FAM[f]), id = lv === 1 ? 'beach' : one(['beach', 'aqua']);
    if (lv === 1) {
      const a = f2[0], b = mk1(f2[1]), c = mk1(f3[0]), e = some(FAM[f3[1]], 2);
      await pick(any(a), FAM[a]); await give();
      await fix(b, G.shuffle(['hat', 'horn', 'bar']), { keep: true }); await give();
      await trip(id, b, [c], [...FAM[f3[0]].filter(x => x !== c), ODD[MARK[c] === 'horn' ? 'ê' : 'ư']]);
      await bring(G.shuffle([mk1(f2[2]), mk1(f3[0])]), G.shuffle([f2[2], f3[0], a])); await give();
      await board(e, G.shuffle(FAM[f3[1]])); await give();
    } else if (lv === 2) {
      const x1 = any(f3[0]), b = mk1(f3[1]), c = one(FAM[f3[1]].filter(x => x !== b)), y = any(f2[0]);
      await pick(x1, FAM[f3[0]]); await give();
      await fix(b, G.shuffle(KIND), { keep: true }); await give();
      await trip(id, b, [c], [...FAM[f3[1]].filter(x => x !== c), ...FAM[f3[1]].filter(x => x !== c)]);
      await bring(G.shuffle([mk1(f3[0]), mk1(f2[1]), mk1(f2[2])]), G.shuffle([f3[0], f2[1], f2[2]])); await give();
      await board(G.shuffle(FAM[f3[1]]), G.shuffle(FAM[f3[1]])); await give();
      await pick(y, [...FAM[f2[0]], ODD[y]]); await give();
    } else {
      const l1 = [...FAM[f3[0]], one(FAM[f2[0]])], two = G.shuffle([mk1(f2[0]), mk1(f3[1])]), w = [mk1(f3[0]), mk1(f2[1])], M3 = FAM[f3[1]].filter(x => MARK[x]), extra = f3[1] === 'o' ? 'ư' : 'ê', miss = mk1(f3[0]), y = one(FAM[f2[2]]), z = one(FAM[f3[0]]);
      await call(some(l1.slice(0, 3), 2), l1); await give();
      await fix2(two); await give();
      await trip(id, two[0], w, [famOf(w[0]), FAM[famOf(w[0])].find(x => MARK[x] && x !== w[0]), famOf(w[1])]);
      await board(G.shuffle([...M3, extra]), G.shuffle([...FAM[f3[1]], extra]), true); await give();
      await fix(miss, G.shuffle(KIND), { sib: G.shuffle(FAM[f3[0]].filter(x => x !== miss)) }); await give();
      const t = one([y, z]); await pick(t, t === y ? [...FAM[famOf(y)], ODD[y], one(['ô', 'â', 'ă'].filter(x => x !== ODD[y]))] : [...FAM[famOf(z)], one(famOf(z) === 'o' ? ['ư', 'â'] : ['ê', 'ô'])]); await give();
    }

    // ---------- KẾT: mực có mũ riêng, đủ mười hai chữ ra khơi, thuyền đầu mang tên con
    m.freeze(true); loot.forEach(g => { g.visible = false; }); C.pal.spot = { x: X - 1.6, z: Z + 6.4 }; await Promise.all([pop(true), m.npcTo('nport', X - 7, Z + 5.2, 7), m.walk(X - 4.2, Z + 6)]); const cap0 = C.who('nport'); m.shot({ x: X - 8, z: Z + 2.6, y: 2.4, yaw: 0, dist: 11.5, pitch: .16 });
    cap0.yaw = -PI * .6; await muc(P.f1); const s2 = quiet(m.say(P.f2)); const h0 = m.prop(cap, cap0.x, 3.2, cap0.z, { shadow: false }); await m.nap(500); await h0.move(S.x + wearCap[0], wearCap[1], S.z + wearCap[2], 1000, 2); h0.remove(); const own = mesh(cap); own.position.set(...wearCap); sq.g.add(own); G.sfx('win'); await s2; await muc(P.f3);
    m.shot({ x: X - .8, z: Z + 2.4, y: 2.8, yaw: 0, dist: 18, pitch: .34 }); hero.anim = 'cheer'; C.pal.anim = 'cheer'; cap0.anim = 'cheer'; const fleet = [{ name: m.h.toLocaleUpperCase('vi'), flag: GOLD }, ...ALL.map(x => ({ x }))]; S.hop = 9;
    // đoàn thuyền nối đuôi nhau, đi từ tây sang đông qua trước mặt bé
    const rows = fleet.map((o, i) => m.prop(small({ hull: HULL[i % 6], ...o }, .8), X - 18, 0, Z - .5, { shadow: false })), GAP = 3.6, run = (rows.length - 1) * GAP + 36; rows.forEach(r => { r.g.visible = false; });
    await m.tween(9500, u => { rows.forEach((r, i) => { const x = -18 + u * run - i * GAP; r.g.visible = x > -17.5 && x < 17.5; r.g.position.set(X + x, .14 + Math.sin(u * 40 + i) * .1, Z - .5); r.g.rotation.z = Math.sin(u * 30 + i * 2) * .05; }); }); hero.anim = 'idle'; C.pal.anim = null;
  }

  C.mission({ id: 'c_boat', thay: 'ch_boat', kid: 'bum', area: 'tv', skill: 'tv.chu', title: 'Bến Thuyền Chữ', icon: '⛵', giver: 'nport', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, bến thuyền của bác có chuyện lạ!`, end: T.end, steps,
    quai,
    lines: () => [...Object.values(P), T.intro, T.end, ...ALL.flatMap(x => [T.q(x), T.thisB(x), T.need(x), T.go(x), FEAT[x], now(x)]), ...MARKED.filter(x => x !== 'đ').map(rid), ...Object.values(TO).map(t => t.s)] });
})();


// Nhiệm vụ "Thợ cầu và Quái Mây" (thay bài Cầu Tách Số): kẹo xếp trên mặt cầu mười ô, Quái Mây úp chén giấu bớt. Ô trống trên mặt cầu cho biết trong chén có mấy viên.
// Bé lát ván vào ô trống, đuổi theo Quái Mây, tìm chén, tự giấu kẹo, mang ván tới nhịp vừa số; mỗi việc xong thì cây cầu thật dài thêm một nhịp.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', PINK = '#ff7aa2', BLUE = '#3aa0e0', WOOD = '#d59a5b', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- câu nói: phần lớn lấy nguyên văn từ bài cũ
  const S = {
    have: t => `Con có ${N[t]} viên kẹo.`, qA: (t, v) => `${cap(N[t])} gồm ${N[v]} và mấy?`, qB: (t, v) => `Mấy với ${N[v]} là ${N[t]}?`, vi: (a, b) => `Con biết vì ${N[a]} với ${N[b]} là ${N[a + b]}.`,
    slots: t => `Có ${N[t]} ô cho ${N[t]} viên kẹo.`, empty: h => `Còn ${N[h]} ô trống.`, gom: (t, v) => `${cap(N[t])} gồm ${N[v]} và ${N[t - v]}.`, ngoai: v => `Ở ngoài còn ${N[v]} viên kẹo.`,
    chon: n => `Con chọn ${N[n]}.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`,
    // câu mới
    deLai: v => `Ở ngoài chỉ để lại ${N[v]} viên nhé.`, tim: h => `Con tìm hết chén giấu ${N[h]} viên kẹo nhé.`, moi: t => `Chỗ nào cũng có ${N[t]} viên kẹo.`,
  };
  const T = {
    nghich: 'Quái Mây nghịch ngợm giấu kẹo dưới chén.', doan: 'Con đoán xem dưới chén có mấy viên kẹo nhé.', hide: 'Quái Mây giấu kẹo dưới chén!', lift: 'Mở chén ra nào!', ten: 'Một khung đầy là mười.', dem: 'Đếm ô trống nào.',
    thieu: 'Vậy là còn thiếu con ạ.', nhieu: 'Như vậy nhiều quá rồi.', duoi: 'Con đuổi theo nhanh nhé!', so: 'Số to phải bằng hai số nhỏ gộp lại.',
    // câu mới
    lat: 'Mỗi viên kẹo bị giấu, con đặt một tấm ván nhé.', chay: 'Kìa, Quái Mây ôm chén bay đi rồi!', ve: 'Mình về xây cầu tiếp nhé!',
    luot: 'Tới lượt con giấu kẹo cho Quái Mây đoán!', cach: 'Con đi vào viên nào, viên đó chui vào chén.', van: 'Con mang ván tới nhịp cầu có đúng số ô trống ấy.',
    hai: 'Hai chén giấu số kẹo bằng nhau.', haiHoi: 'Mỗi chén giấu mấy viên kẹo?', ban: 'Tớ giấu kẹo vì muốn có bạn chơi cùng.', qua: 'Cầu xong rồi! Mình cùng qua cầu nhé!',
  };
  const story = h => [`${h} ơi, hôm nay con làm thợ cầu với chị nhé!`, T.nghich, T.doan], end = 'Con qua hết Cầu Tách Số rồi! Giỏi quá!';

  // ---------- kho câu của bài cũ: t viên, ở ngoài v viên, trong chén h viên
  const P1 = range(5, 10).flatMap(t => range(1, t - 1).map(h => ({ t, v: t - h, h }))), P2 = range(11, 20).flatMap(t => range(1, Math.min(9, t - 10)).map(h => ({ t, v: t - h, h })));
  const lvOf = p => (p.t <= 7 || (p.t <= 10 && p.h === 1) ? 1 : p.t <= 10 || p.v === 10 || p.h === 1 ? 2 : 3), ALL = [...P1, ...P2];
  // nhiễu như bài cũ: đếm lệch một, lấy luôn số ở ngoài, hoặc lấy số lẻ của t
  const wrongs = p => { const near = (p.t + p.v) % 2 && p.h > 1 ? [p.h - 1, p.h + 1] : [p.h + 1, p.h - 1], bait = p.t > 10 ? p.t - 10 : p.v; if (p.h >= 3 && (p.t * 2 + p.v) % 3 === 0) return [p.h - 1, bait < p.h - 1 ? bait : p.h - 2]; return [...new Set([near[0], bait, near[1], p.h + 2])].filter(x => x >= 1 && x !== p.h).slice(0, 2); };

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, CANDY = ['#ff7aa2', '#ffd23f', '#5cc8ff', '#7ed957', '#c58bff', '#ff9f43'];
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const num = (x, y, s, t, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${c}">${t}</text>`;
  // khung ô: full là danh sách ô có kẹo, ô trống là nước xanh
  const frame = (full, n, px) => { const rows = Math.ceil(n / 5); return svg(210, rows * 40 + 10, px, `<rect x="2.5" y="2.5" width="205" height="${rows * 40 + 5}" rx="10" fill="#b8743a" ${st}/>` + range(0, n - 1).map(i => { const x = 7 + (i % 5) * 40, y = 7 + Math.floor(i / 5) * 40, on = full.includes(i); return `<rect x="${x}" y="${y}" width="36" height="36" rx="6" fill="${on ? '#fff3d6' : '#4a90d9'}"/>` + (on ? `<path d="M${x + 3} ${y + 9}L${x + 14} ${y + 18}L${x + 3} ${y + 27}ZM${x + 33} ${y + 9}L${x + 22} ${y + 18}L${x + 33} ${y + 27}Z" fill="${CANDY[i % 6]}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x + 18}" cy="${y + 18}" r="9.5" fill="${CANDY[i % 6]}" stroke="${INK}" stroke-width="3"/>` : ''); }).join('')); };
  const bond = (t, v, px) => svg(190, 150, px, `<path d="M95 40L45 112M95 40L145 112" ${st}/><circle cx="95" cy="38" r="35" fill="#ffd23f" ${st}/>${num(95, 54, 44, t)}<circle cx="45" cy="112" r="33" fill="#fffaf0" ${st}/>${num(45, 127, 42, v)}<circle cx="145" cy="112" r="33" fill="#4a90d9" ${st}/>${num(145, 128, 44, '?', '#fff')}`);

  // ---------- vật trong cảnh
  const candy = (c, s = 1) => p => p.at(0, 0, 0, 0, q => { q.ball(0, .32, 0, .48, c, { seg: 10, sy: .66 }); for (const e of [-1, 1]) q.cyl(e * .42, .32, 0, .08, .4, c, { r2: .34, seg: 7, rz: -e * PI / 2 }); q.ring(0, .32, 0, .44, .055, '#ffffff', { seg: 12, ry: PI / 2 + .35 }); }, s);
  const plank = (w, c = WOOD) => p => { p.soft(0, 0, 0, w, .16, w, c, { b: .05, top: '#f0bd80' }); for (const s of [-1, 1]) p.box(s * w / 6, .155, 0, .05, .02, w * .92, '#a8713c', { flat: 1 }); };
  // khung cầu: mười lỗ nhìn xuống nước, viền gỗ
  const deck = (c, frames, pool = true) => p => {
    const W5 = c * 5, wide = frames > 1 ? 22.4 : W5 + 1.6;
    if (pool) { p.slab(0, 0, wide - 2, c * 2 + 1.7, '#7cc7f2', .13); for (const s of [-1, 1]) for (const e of [-1, 1]) p.disc(s * (wide / 2 - 1.2), e * (c - .5), 1.35, '#7cc7f2', .13, { seg: 16 }); p.slab(0, 0, wide, c * 2 - 1, '#7cc7f2', .13); }
    range(0, frames - 1).forEach(f => p.at(frames > 1 ? (f ? 5.6 : -5.6) : 0, 0, 0, 0, q => {
      q.slab(0, 0, W5, c * 2, '#3f86cf', .15);
      for (const z of [-1, 0, 1]) q.box(0, 0, z * c, W5 + .3, .24, z ? .3 : .18, '#9a5f30'); for (let i = 0; i <= 5; i++) q.box(-W5 / 2 + i * c, 0, 0, i % 5 ? .18 : .3, .24, c * 2 + .3, '#9a5f30');
      for (const x of [-1, 1]) for (const z of [-1, 1]) { q.cyl(x * W5 / 2, 0, z * c, .2, .8, '#fff3d6', { seg: 8 }); q.ball(x * W5 / 2, .92, z * c, .24, PINK, { seg: 8 }); }
    }));
  };
  const plate = p => { p.cyl(0, 0, 0, 1.5, .1, '#cfe9ff', { r2: 2, seg: 24 }); p.cyl(0, .09, 0, 1.55, .03, '#ffffff', { seg: 24 }); };
  // chén úp: miệng ở dưới, đáy ở trên
  const cup = p => { p.cyl(0, 0, 0, 1.72, .2, '#cfe9ff', { seg: 22 }); p.cyl(0, .18, 0, 1.6, .75, '#fffaf0', { r2: 1.42, seg: 22 }); p.cyl(0, .9, 0, 1.42, .55, '#fffaf0', { r2: .95, seg: 22 }); p.cyl(0, .42, 0, 1.6, .2, BLUE, { r2: 1.55, seg: 22 }); p.cyl(0, 1.42, 0, .62, .2, '#cfe9ff', { seg: 16 }); p.cyl(0, 1, 0, 1.37, .09, BLUE, { r2: 1.29, seg: 22 }); p.ring(1.62, .72, 0, .4, .13, '#cfe9ff', { seg: 14 }); };
  const giay = q => { for (const s of [-1, 1]) { q.box(s * .5, -1.2, .1, .22, .4, .22, '#6f5bb5'); q.box(s * .52, -1.36, .22, .46, .24, .7, s > 0 ? PINK : '#ffd23f'); } };
  // Quái Mây bản nhẹ cho khung đặt cạnh sân: chân ở gốc, cao 2,4, mặt hướng nam, dưới 900 tam giác
  const quai = p => p.at(0, .94, 0, 0, q => {
    const c = '#d9d3f5', V = '#6f5bb5', mat = (x, y, z, r, m, o) => q.cyl(x, y, z, r, .08, m, { rx: PI / 2, seg: 7, flat: 1, ...o });
    q.ball(0, .1, 0, 1.12, c, { seg: 10, sy: .92 }); for (const s of [-1, 1]) { q.ball(s, -.1, 0, .78, c, { seg: 8, sy: .9 }); q.ball(s * .55, .8, -.1, .74, c, { seg: 7, sy: .9 }); }
    q.ring(.1, 1.62, 0, .32, .13, c, { seg: 7 }); giay(q);
    // một mắt to, một mắt bé, lông mày lệch, cười toe hở một răng
    q.ball(-.42, .42, .92, .34, '#ffffff', { seg: 7, sz: .55 }); q.ball(.42, .4, .94, .25, '#ffffff', { seg: 7, sz: .55 }); mat(-.35, .4, 1.07, .16, INK); mat(.38, .39, 1.05, .12, INK);
    q.box(-.44, .84, .86, .56, .11, .1, V, { rz: -.18 }); q.box(.44, .68, .92, .5, .11, .1, V, { rz: .42 });
    q.box(0, -.16, 1.1, .5, .1, .08, INK); q.box(-.31, -.13, 1.07, .24, .1, .08, INK, { rz: -.6 }); q.box(.31, -.13, 1.07, .24, .1, .08, INK, { rz: .6 }); q.box(.1, -.27, 1.12, .15, .15, .08, '#ffffff', { flat: 1 });
    for (const s of [-1, 1]) mat(s * .8, .04, .82, .17, '#ff9fc0', { seg: 5, ry: s * .5 });
    for (let i = 0; i < 7; i++) { const a = -1.2 + i * .4; q.box(Math.sin(a) * 1.02, -.62, Math.cos(a) * .98, .42, .26, .16, i % 2 ? '#ffffff' : PINK, { ry: a }); }
  }, .69);
  // Quái Mây: đám mây tím nhạt, xoáy tóc, khăn kẹo sọc. vui: đã thành bạn
  const cloud = vui => p => p.part(0, 0, 0, q => {
    const c = vui ? '#ffffff' : '#d9d3f5', d = vui ? '#dff1ff' : '#b9aee6';
    for (const [x, y, z, r] of [[0, .1, 0, 1.15], [-1, -.1, 0, .8], [1, -.1, 0, .8], [-.55, .75, -.1, .72], [.55, .8, -.1, .78]]) q.ball(x, y, z, r, c, { seg: 12, sy: .9 }); for (const [x, r] of [[-.95, .5], [-.3, .6], [.4, .58], [1, .48]]) q.ball(x, -.62, 0, r, d, { seg: 9, sy: .75 });
    q.ring(.15, 1.72, 0, .3, .12, c, { seg: 12 }); q.ball(.42, 1.6, 0, .17, d, { seg: 7 });
    for (const s of [-1, 1]) { q.ball(s * .4, .42, .98, .27, '#ffffff', { seg: 10, sz: .5 }); q.ball(s * .36, .4, 1.1, .14, INK, { seg: 8, sz: .5 }); q.ball(s * .33, .46, 1.17, .05, '#ffffff', { seg: 5 }); q.ball(s * .78, .02, .92, .19, '#ff9fc0', { seg: 7, sz: .4, sy: .7 }); q.box(s * .42, .74, 1.02, .5, .1, .08, '#6f5bb5', { rz: vui ? -s * .25 : s * .38 }); q.ball(s * 1.75, vui ? .5 : -.05, .35, .28, c, { seg: 8 }); }
    for (let i = -3; i <= 3; i++) q.ball(i * .12, -.08 + i * i * .022, 1.14, .075, INK, { seg: 6 }); if (!vui) q.box(.14, -.14, 1.18, .12, .12, .04, '#ffffff');
    for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3; q.ball(Math.sin(a) * 1.05, -.52, Math.cos(a) * .95, .17, i % 2 ? '#ffffff' : PINK, { seg: 6 }); }
    giay(q);
  }, (g, t) => { g.position.y = Math.sin(t * 2.1) * .16; g.rotation.z = Math.sin(t * 1.4) * .06; });
  const stack = n => p => range(0, n - 1).forEach(i => p.at(0, i * .2, 0, i % 2 ? .12 : -.1, q => q.soft(0, 0, 0, 1.7, .17, .8, CANDY[i % 6], { b: .04 })));

  // cây cầu thật: K nhịp nối nhau, vồng lên ở giữa
  const L0 = -8, L1 = 5.4, BZ = -1.1, HI = 1.5, high = x => (x <= L0 || x >= L1 ? 0 : HI * Math.sin((x - L0) / (L1 - L0) * PI));
  const span = (i, k) => p => {
    const w = (L1 - L0) / k, a = -w / 2, mid = L0 + (i + .5) * w, n = 5, c = CANDY[i % 6];
    for (let j = 0; j < n; j++) { const x0 = a + j * w / n, x1 = x0 + w / n, y0 = high(mid + x0), y1 = high(mid + x1); p.box((x0 + x1) / 2, (y0 + y1) / 2 - .02, 0, Math.hypot(x1 - x0, y1 - y0) + .03, .18, 2, j % 2 ? '#f0bd80' : WOOD, { rz: Math.atan2(y1 - y0, x1 - x0) }); }
    for (const z of [-1, 1]) { for (const e of [-1, 1]) { const y = high(mid + e * (w / 2 - .12)); p.cyl(e * (w / 2 - .12), 0, z * .98, .1, y + .8, c, { seg: 7 }); p.ball(e * (w / 2 - .12), y + .9, z * .98, .19, '#fff3d6', { seg: 7 }); }
      const ya = high(mid - w / 2) + .62, yb = high(mid + w / 2) + .62; p.box(0, (ya + yb) / 2, z * .98, Math.hypot(w, yb - ya), .1, .1, c, { rz: Math.atan2(yb - ya, w) }); }
  };
  const water = p => { p.slab(-1.3, 0, 10.6, 3, '#7cc7f2', .04); for (const x of [-6.6, 4]) p.disc(x, 0, 1.5, '#7cc7f2', .04, { seg: 18 }); for (let i = 0; i < 5; i++) p.slab(-5.5 + i * 2.1, i % 2 ? .6 : -.5, .9, .1, '#d6f1ff', .06); };

  async function steps(m, lv) {
    const B = C.blocks.build, bx = B.x, bz = B.z, P = C.player, W = C.W, DZ = bz + 2.9, KN = lv === 1 ? 5 : 6, hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    const quiet = pr => { pr.catch(() => {}); return pr; }, near = (a, b) => Math.hypot(P.x - a, P.z - b);

    // ---- Quái Mây lơ lửng: bay dần tới chỗ `to`, có thể ôm theo cái chén
    const Q = { p: null, to: { x: bx - 12.7, y: 2.2, z: bz + 8.6 }, x: bx - 13, y: 9, z: bz + 2, sp: 9, cup: null };
    const home = () => { Q.to = { x: bx - 12.7, y: 2.2, z: bz + 8.6 }; Q.sp = 9; }, face = vui => { if (Q.p) Q.p.remove(); Q.p = m.prop(cloud(vui), Q.x, Q.y, Q.z, { s: .95 }); }; face(false);
    // lúc đang hỏi, khung đặt sẵn một Quái Mây cạnh sân: con của truyện trốn đi, xong câu mới hiện lại
    const hoiBe = async (kieu, q) => { Q.an = true; const r = await m[kieu](q); Q.an = false; return r; };
    let last = C.now; const fly = t => { const dt = Math.min(.2, t - last); last = t; const d = Math.hypot(Q.to.x - Q.x, Q.to.y - Q.y, Q.to.z - Q.z), k = d < .01 ? 1 : Math.min(1, Q.sp * dt / d); for (const a of ['x', 'y', 'z']) Q[a] += (Q.to[a] - Q[a]) * k; Q.p.g.visible = !Q.an; Q.p.g.position.set(Q.x, Q.y, Q.z); if (Q.cup) Q.cup.g.position.set(Q.x, Q.y - 2.7, Q.z + .2); };
    W.ticks.add(fly); m.clean(() => W.ticks.delete(fly));
    m.prop(water, bx, 0, bz + BZ, { shadow: false });

    // ---- cây cầu thật dài thêm một nhịp
    let built = 0;
    const grow = async () => { const i = built++, w = (L1 - L0) / KN, x = bx + L0 + (i + .5) * w; hold(); m.shot({ x: bx + (L0 + L1) / 2, z: bz + BZ, y: 1.4, yaw: 0, dist: 15, pitch: .32 }); const s = m.prop(span(i, KN), x, 6, bz + BZ, { shadow: false }); await m.nap(450); await s.move(x, 0, bz + BZ, 650); G.sfx('star'); await m.nap(700); free(); };

    // ---- một mặt cầu có t ô kẹo, đĩa và chén. two: hai chén
    const stageOf = (p, o = {}) => {
      const teen = p.t > 10, c = teen ? 2.1 : 2.5, all = [], add = x => (all.push(x), x), n = teen ? 20 : 10;
      const at = i => { const f = Math.floor(i / 10), k = i % 10; return [bx + (teen ? (f ? 5.6 : -5.6) : 0) + ((k % 5) - 2) * c, DZ + (k < 5 ? -.5 : .5) * c]; };
      add(m.prop(deck(c, teen ? 2 : 1), bx, 0, DZ, { shadow: false }));
      const R = { p, c, n, at, planks: {}, sweets: {}, tags: [], marks: [], cups: [] }, col = i => CANDY[i % 6];
      R.lay = (i, drop) => { if (R.planks[i]) return; const [x, z] = at(i), q = add(m.prop(plank(c * .9), x, drop ? 1.6 : .1, z, { shadow: false })); R.planks[i] = q; if (drop) quiet(q.move(x, .1, z, 220)); };
      R.lift = i => { if (R.planks[i]) { R.planks[i].remove(); delete R.planks[i]; } };
      R.sweet = i => { const [x, z] = at(i); R.sweets[i] = add(m.prop(candy(col(i), c / 2.3), x, .22, z, { shadow: false })); };
      const cupAt = o.two ? [[bx - 9.6, bz + 10.4], [bx + 9.6, bz + 10.4]] : [[bx - 9.6, bz + 10.4]], per = p.h / cupAt.length;
      const under = k => { const j = Math.floor(k / per), i = k % per, [x, z] = cupAt[j], row = Math.floor(i / 3), inRow = Math.min(3, per - row * 3); return [x + (i % 3 - (inRow - 1) / 2) * .95, z + (row - (Math.ceil(per / 3) - 1) / 2) * .75]; };
      cupAt.forEach(([x, z]) => { add(m.prop(plate, x, 0, z)); const q = add(m.prop(cup, x - .3, 1.7, z - 3.2)); q.tag = null; R.cups.push(q); });
      R.tag = (j, html, y) => { const q = R.cups[j]; if (q.tag) q.tag.remove(); q.tag = html ? add(m.label(`<div class="CT-c item" style="min-width:58px">${html}</div>`, { x: cupAt[j][0], y, z: cupAt[j][1] }, { far: 300, ref: 20, max: 1 })) : null; };
      // chén úp kín rồi thì giấu hẳn kẹo bên trong, kẻo tai kẹo thò ra ngoài lộ số
      R.kin = v => Object.values(R.sweets).forEach(q => { if (cupAt.some(([x, z]) => Math.hypot(q.g.position.x - x, q.g.position.z - z) < 2.3)) q.g.visible = v; });
      R.down = async (html = '?') => { await Promise.all(R.cups.map((q, j) => q.move(cupAt[j][0], .1, cupAt[j][1], 420))); R.kin(false); G.sfx('pop'); R.cups.forEach((q, j) => R.tag(j, html, 2.9)); };
      // kẹo cuối hàng bay vào chén, tấm ván dưới nó cũng biến mất, để lại ô trống
      R.hide = async () => { const w = []; for (let k = 0; k < p.h; k++) { const i = p.v + k, [x, z] = under(k); R.lift(i); w.push(quiet(R.sweets[i].move(x, .1, z, 620, 2.4))); G.sfx('tap'); await m.nap(130); } await Promise.all(w); await R.down(); };
      // mở chén: đếm được đúng h viên, rồi từng viên nhảy về ô của nó
      R.open = async (back = true, to) => { R.kin(true); await Promise.all(R.cups.map((q, j) => { const [x, z] = cupAt[j]; R.tag(j, String(per), 3.2); return Promise.all([q.move(x + (j ? 1.6 : -1.6), 1.5, z - 1.9, 600, .6), m.tween(600, u => { q.g.rotation.z = (j ? -1 : 1) * u * .9; })]); })); G.sfx('star'); await m.nap(700); if (!back) return; const w = []; for (let k = 0; k < p.h; k++) { const i = p.v + k, c2 = to ? to[k] : i, [x, z] = at(c2); R.lay(c2); w.push(quiet(R.sweets[i].move(x, .22, z, 600, 2.2))); G.sfx('tap'); await m.nap(170); } await Promise.all(w); };
      R.untag = () => { R.tags.splice(0).forEach(l => l.remove()); };
      R.mark = () => { if (R.marks.length) return; for (let i = p.v; i < p.t; i++) { const [x, z] = at(i); R.marks.push(add(m.prop(q => q.slab(0, 0, c * .84, c * .84, '#ff9fc4', .06), x, .12, z, { shadow: false }))); } };
      R.nums = async talk => { for (let k = 0; k < p.h; k++) { const [x, z] = at(p.v + k); R.tags.push(add(m.label(`<div class="CT-c item" style="padding:0 14px;font-size:44px;background:#fff3a0">${k + 1}</div>`, { x, y: .5, z }, { far: 300, ref: 20, max: 1 }))); G.sfx('pop'); if (talk) await m.say(N[k + 1]); } };
      // giảng như bài cũ: t ô cho t viên, đếm ô trống, tách ra hai phần
      R.teach = async brief => { R.untag(); R.mark(); if (!brief) { if (teen) await m.say(T.ten); await m.say([S.slots(p.t), T.dem]); await R.nums(true); await m.say(S.empty(p.h)); } else await R.nums(false); await m.say(S.gom(p.t, p.v)); await m.nap(500); R.untag(); };
      R.clear = () => all.forEach(x => x.remove());
      for (let i = 0; i < p.t; i++) { R.lay(i); R.sweet(i); }
      return R;
    };
    const top = { x: bx, z: bz + 7.7, y: 1, yaw: 0, dist: 25, pitch: .86 }, shotIn = at => ({ x: 0, z: bz + 6.9 - at.z, y: 1, dist: 24, pitch: .86 });
    const Ck = { x: bx, z: bz + 8 }, Cq = { x: bx, z: bz + 11.6 };
    // đi ngang qua ô bằng cần điều khiển thì chưa tính; đứng lại trong ô mới tính
    const stay = async s => { const t0 = C.now; while (P.v > 2 && C.now - t0 < 1.6 && near(s.x, s.z) < s.r) await m.nap(50); return near(s.x, s.z) < s.r; };
    const cells = (api, R, list, fn) => list.forEach(i => { const [x, z] = R.at(i); api.pad(x - api.at.x, z - api.at.z, '', async s => { if (await stay(s)) await fn(i); }, { pad: false, y: -.4, r: R.c / 2, build: p => p.slab(0, 0, .02, .02, '#3f86cf', .01) }); });

    // 1. LÁT VÁN: mỗi viên kẹo bị giấu cần một tấm ván
    const lap = async (p, first, B2) => {
      const R = stageOf(p), mine = new Set(), free0 = range(p.v, R.n - 1), put = (i, on) => { if (on) { R.lay(i, true); mine.add(i); } else { R.lift(i); mine.delete(i); } }, wipe = () => { [...mine].forEach(i => put(i, false)); R.untag(); }, to = n => { for (const i of free0) { if (mine.size >= n) break; if (!mine.has(i)) put(i, true); } };
      const hoi = B2 ? S.qB(p.t, p.v) : S.qA(p.t, p.v);
      await hoiBe('make', { key: `bond-${p.t}-${p.v}`, label: `${p.t} gồm ${p.v} và ${p.h}`, at: Ck, shot: shotIn(Ck), okAt: [10, 4.2],
        build: api => cells(api, R, free0, i => { put(i, !mine.has(i)); G.sfx('tap'); }),
        ask: async again => { if (!again) { await m.say(S.have(p.t)); await Promise.all([first ? m.say(T.hide) : null, R.hide()]); } await m.say([hoi, T.lat]); },
        check: () => mine.size === p.h || { r: mine.size }, reset: wipe, wrong: () => { wipe(); to(p.h > 1 ? p.h - 1 : 2); }, solve: async fast => { while (mine.size < p.h) { to(mine.size + 1); if (!fast) { G.sfx('tap'); await m.say(N[mine.size]); } } },
        explain: async o => { if (o.r) await m.say(S.them(p.v, o.r)); await m.say(o.r < p.h ? T.thieu : T.nhieu); wipe(); await R.teach(false); }, brief: async o => { if (o.r) await m.say(S.them(p.v, o.r)); wipe(); await R.teach(true); },
        after: async () => { const k = [...mine].sort((a, b) => a - b); await Promise.all([m.say(T.lift), R.open(true, k)]); await m.say(B2 ? S.vi(p.h, p.v) : S.vi(p.v, p.h)); } });
      R.clear(); await grow();
    };

    // 2. ĐOÁN SỐ: mặt cầu còn ô trống, đi vào con số trong chén
    const doan = async (p, B2) => {
      const R = stageOf(p), hoi = B2 ? S.qB(p.t, p.v) : S.qA(p.t, p.v);
      await hoiBe('choose', { key: `bond-${p.t}-${p.v}`, label: `${p.t} gồm ${p.v} và ${p.h}`, at: Cq, shot: top, options: [p.h, ...wrongs(p)].map(n => ({ ok: n === p.h, n, html: String(n), cls: 'item', y: .3 })), gap: 6.2,
        ask: async again => { if (!again) { await m.say(S.have(p.t)); await R.hide(); } await m.say(hoi); }, explain: async o => { await m.say(S.chon(o.n)); await R.teach(false); }, brief: () => R.teach(true),
        after: async () => { await Promise.all([m.say(T.lift), R.open()]); await m.say(B2 ? S.vi(p.h, p.v) : S.vi(p.v, p.h)); } });
      R.clear(); await grow();
    };

    // 3. ĐUỔI THEO QUÁI MÂY sang khu bên cạnh, tìm những chén giấu đúng số viên
    const tim = async () => {
      const id = pick(['post', 'art', 'train']), D = C.blocks[id], dx = D.x, dz = D.z, h = lv === 1 ? pick([2, 3]) : pick([2, 3, 4]), t0 = lv === 1 ? 5 : 10;
      hold(); m.shot({ x: bx - 11, z: bz + 9, y: 2.4, yaw: 0, dist: 14, pitch: .3 }); Q.cup = m.prop(cup, Q.x, Q.y - 2.7, Q.z, { s: .8 }); await m.say(T.chay); Q.sp = 13; Q.to = { x: dx, y: 4.6, z: dz + 1.5 }; await m.nap(700); free();
      await m.go({ x: dx, z: dz + 12 }, { say: T.duoi, icon: '☁️' }); Q.cup.remove(); Q.cup = null; Q.x = dx; Q.y = 5; Q.z = dz + 1;
      const other = lv === 1 ? [1, 2, 3, 4].filter(x => x !== h) : some([1, 2, 3, 4, 5, 6].filter(x => x !== h), 3), ts = lv === 3 ? new Set() : null;
      const toOf = x => { const l = ALL.filter(p => p.h === x && p.t >= 6 && p.t <= 13).map(p => p.t), t = pick(l.filter(a => !ts.has(a)).length ? l.filter(a => !ts.has(a)) : l); ts.add(t); return t; };
      const item = (x, ok) => { const t = ts ? toOf(x) : t0, v = t - x; return { ok, t, v, x, y: 2.5, build: q => q.at(0, 0, 0, 0, cup, .82), html: ts ? bond(t, v, 118) : frame(lv === 1 ? some(range(0, 4), v) : some(range(0, 9), v), t0, lv === 1 ? 172 : 150) }; };
      const oks = range(1, lv === 1 ? 2 : 3).map(() => item(h, true)), bads = other.map(x => item(x, false)), sp = lv === 1 ? [[-8, 5], [-2.8, 3.6], [2.8, 3.6], [8, 5], [-4.8, 10], [4.8, 10]] : [[-8.8, 3.6], [0, 2.8], [8.8, 3.6], [-9.4, 10.2], [-3.6, 9.6], [3.6, 9.6]];
      await hoiBe('collect', { key: `bond-chen-${h}`, label: `Chén nào giấu ${h} viên`, at: { x: dx, z: dz + 8 }, spots: G.shuffle(sp).slice(0, oks.length + bads.length).map(([x, z]) => ({ x: dx + x, z: dz + z })), items: [...oks, ...bads], ask: () => m.say([lv === 3 ? T.so : S.moi(t0), S.tim(h)]),
        explain: o => m.say(ts ? [T.so, S.gom(o.t, o.v)] : [S.empty(o.x), S.gom(o.t, o.v)]), brief: o => m.say(S.gom(o.t, o.v)),
        found: async o => { const x = P.x, z = P.z - 1.6, u = m.prop(cup, x, 0, z, { s: .82 }), k = range(0, h - 1).map(i => m.prop(candy(CANDY[i]), x + (i - (h - 1) / 2) * 1.05, 0, z, { shadow: false })); await Promise.all([u.move(x, 4.2, z - 1.5, 700), m.say(S.gom(o.t, o.v))]); await m.nap(250); u.remove(); k.forEach(a => a.remove()); } });
      home(); Q.sp = 13; await m.go({ x: bx, z: bz + 12 }, { say: T.ve, icon: '🌉' }); Q.x = bx - 12; await grow();
    };

    // 4. ĐỔI VAI: bé giấu kẹo, chừa lại đúng số viên ở ngoài
    const giau = async p => {
      const R = stageOf(p), base = p.t > 10 ? 10 : 0, inn = [], [px, pz] = [bx - 9.6, bz + 10.4], where = k => [px + (k % 3 - 1) * .95, pz + (Math.floor(k / 3) - 1) * .75];
      const tog = i => { const j = inn.indexOf(i), s = R.sweets[i]; if (j < 0) { inn.push(i); quiet(s.move(...((a) => [a[0], .1, a[1]])(where(inn.length - 1)), 480, 2.2)); } else { inn.splice(j, 1); const [x, z] = R.at(i); quiet(s.move(x, .22, z, 380, 2)); inn.forEach((n, k) => { const [a, b] = where(k); if (k >= j) quiet(R.sweets[n].move(a, .1, b, 300)); }); } }, wipe = () => [...inn].forEach(tog), to = n => { while (inn.length < n) tog(range(base, p.t - 1).reverse().find(i => !inn.includes(i))); };
      hold(); m.shot(top); await m.say(T.luot);
      await hoiBe('make', { key: `bond-giau-${p.t}-${p.v}`, label: `Giấu bớt, chừa ${p.v} trong ${p.t}`, at: Ck, shot: shotIn(Ck), okAt: [10, 4.2], build: api => cells(api, R, range(base, p.t - 1), i => { tog(i); G.sfx('tap'); }), ask: () => m.say([T.cach, S.deLai(p.v)]),
        check: () => inn.length === p.h || { r: p.t - inn.length }, reset: wipe, wrong: () => { wipe(); to(p.h > 1 ? p.h - 1 : 2); }, solve: async fast => { while (inn.length < p.h) { to(inn.length + 1); if (!fast) { G.sfx('tap'); await m.nap(550); } } },
        explain: o => m.say([...(o.r ? [S.ngoai(o.r)] : []), o.r > p.v ? T.nhieu : T.thieu, S.deLai(p.v)]), brief: o => m.say([...(o.r ? [S.ngoai(o.r)] : []), S.gom(p.t, p.v)]),
        after: () => R.down() });
      hold(); m.shot(top); Q.to = { x: px + .4, y: 5, z: pz - 1 }; await m.nap(500); await Promise.all([m.say(S.gom(p.t, p.v), 'quaimay'), R.open(false)]); home(); free();
      R.clear(); await grow();
    };

    // 5. LẮP NHỊP: mang bó ván tới nhịp có đúng số ô trống
    const nhip = async () => {
      const hs = lv === 1 ? [1, 2, 3] : some(lv === 2 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6], 4), tt = lv === 3 ? some(range(13, 18), 4) : null, list = hs.map((h, i) => { const t = lv === 1 ? 5 : lv === 2 ? 10 : Math.max(tt[i], 10 + h); return { t, h, v: t - h }; });
      const c = .86, n = lv === 1 ? 5 : 10, loc = i => [((i % 5) - 2) * c, -2.9 + (n > 5 ? (i < 5 ? -.5 : .5) * c : 0)];
      // mức 3: nhịp to chỉ thấy chỗ trống phủ bạt, bé dựa vào hai con số
      const mini = b => p => { p.at(0, 0, n > 5 ? -2.9 : -2.9, 0, q => { q.box(0, 0, 0, c * 5 + .3, .14, c * (n / 5) + .3, '#9a5f30'); if (lv === 3) { q.box(-c, .1, 0, c * 3, .12, c * 2, WOOD); q.slab(c * 1.5, 0, c * 2, c * 2, '#3f86cf', .17); } else for (let i = 0; i < n; i++) { const x = ((i % 5) - 2) * c, z = n > 5 ? (i < 5 ? -.5 : .5) * c : 0; if (i < b.v) q.at(x, .1, z, 0, k => { k.box(0, 0, 0, c * .88, .1, c * .88, '#f0bd80'); k.at(0, .08, 0, 0, candy(CANDY[i % 6]), .62); }); else q.slab(x, z, c * .86, c * .86, '#3f86cf', .17); } }); };
      await hoiBe('sort', { key: `bond-nhip-${list.map(b => b.t).join('-')}`, label: 'Lắp ván vào nhịp: ' + list.map(b => `${b.t}=${b.v}+${b.h}`).join(', '), at: { x: bx, z: bz + 9 }, bins: list.map(b => ({ id: 'n' + b.h, ...b, build: mini(b), html: lv === 3 ? bond(b.t, b.v, 128) : frame(range(0, b.v - 1), n, n > 5 ? 150 : 180) })), items: hs.map(h => ({ bin: 'n' + h, h, html: String(h), build: stack(h) })),
        ask: T.van, explain: (it, b) => [...(lv === 3 ? [] : [S.empty(b.h)]), S.gom(b.t, b.v)], brief: it => { const b = list.find(x => x.h === it.h); return S.gom(b.t, b.v); },
        placed: async it => { const b = list.find(x => x.h === it.h), s = W.pads.find(x => x.o.id === it.bin); range(0, it.h - 1).forEach(k => { const q = m.prop(p => p.box(0, 0, 0, c * .84, .16, c * .84, CANDY[k % 6]), 0, 0, 0, { shadow: false }), [x, z] = lv === 3 ? [c * (.6 + (k % 3) * .62), -2.9 + (k < 3 ? -.45 : .45) * c] : loc(b.v + k); if (lv === 3) q.g.scale.setScalar(.7); s.pad.g.add(q.g); q.g.position.set(x, .18, z); }); s.card.innerHTML = lv === 3 ? bond(b.t, b.v, 128).replace('>?<', `>${b.h}<`) : frame(range(0, b.t - 1), n, n > 5 ? 150 : 180); await m.say(S.vi(b.v, b.h)); } });
      await grow();
    };

    // 6. HAI CHÉN giấu bằng nhau: tìm phần bị giấu, rồi tách đôi
    const hai = async () => {
      const h = pick([4, 6]), t = pick(range(h + 2, 10)), p = { t, h, v: t - h }, half = h / 2, R = stageOf(p, { two: true });
      await hoiBe('choose', { key: `bond-hai-${t}-${h}`, label: `${t} bớt ${p.v}, chia đều hai chén`, at: Cq, shot: top, options: [half, h, half + (half === 2 ? 1 : pick([-1, 1]))].map(n => ({ ok: n === half, n, html: String(n), cls: 'item', y: .3 })), gap: 6.2,
        ask: async again => { if (!again) { await m.say(S.have(t)); await R.hide(); } await m.say([T.hai, T.haiHoi]); }, explain: async o => { await m.say(S.chon(o.n)); R.mark(); await m.say(S.slots(t)); await R.nums(false); await m.say([S.empty(h), T.hai]); R.untag(); }, brief: () => m.say([S.empty(h), S.gom(h, half)]),
        after: async () => { await R.open(false); await m.say(S.gom(h, half)); } });
      R.clear(); await grow();
    };

    // ---------- ba mức
    const used = new Set(), get = f => { const l = ALL.filter(p => !used.has(p.t + '-' + p.v) && f(p)), p = pick(l); used.add(p.t + '-' + p.v); return p; };
    if (lv === 1) {
      await lap(get(p => p.t <= 7 && p.h <= 3 && p.h > 1), true, false); await doan(get(p => lvOf(p) === 1), true); await tim(); await giau(get(p => p.t <= 7 && p.v >= 2 && p.v <= 4 && p.h >= 2)); await nhip();
    } else if (lv === 2) {
      await lap(get(p => p.t >= 8 && p.t <= 9 && p.h >= 2 && p.h <= 4), true, true); await doan(get(p => p.t >= 8 && p.t <= 10), false); await tim(); await giau(get(p => p.t === 10 && p.v >= 5 && p.v <= 7)); await nhip(); await doan(get(p => p.t > 10 && lvOf(p) === 2), false);
    } else {
      await lap(get(p => lvOf(p) === 3 && p.v <= 16 && p.h >= 2 && p.h <= 5 && p.t < 20), true, true); await doan(get(p => lvOf(p) === 3), false); await tim(); await giau(get(p => p.t >= 14 && p.t <= 18 && p.v >= 11 && p.v <= 13 && p.h >= 2)); await nhip(); await hai();
    }

    // ---------- cầu xong: Quái Mây thành bạn, cả nhóm qua cầu
    hold(); const mx = bx + (L0 + L1) / 2, z = bz + BZ; face(true); Q.sp = 12; Q.to = { x: mx, y: 4.6, z: z + .3 }; m.shot({ x: mx, z, y: 1.8, yaw: 0, dist: 14.5, pitch: .26 });
    await m.walk(bx + L0 - 1.3, z + .1); C.pal.spot = { x: bx + L0 - 2.6, z: z + .2 }; P.yaw = PI / 2; await m.say([T.ban, T.qua], 'quaimay');
    const up = () => { const f = (o, a) => { if (Math.abs(o.z - z) < 1.4) a.root.position.y += high(o.x - bx) + .1; }; f(P, C.hero.a); f(C.pal, C.pal.a); }; W.ticks.add(up); m.clean(() => W.ticks.delete(up));
    Q.sp = 5; Q.to = { x: bx + L1 - 3.6, y: 5.1, z: z + .2 }; const rain = async () => { for (let i = 0; i < 14; i++) { const c = m.prop(candy(CANDY[i % 6], .8), Q.x + (i % 5 - 2) * .5, Q.y - 1.4, z + 1.7, { shadow: false }); quiet(c.move(bx + L0 + .5 + i, 0, z + 1.9 + (i % 3) * .7, 800, .8)); G.sfx('pop'); await m.nap(170); } };
    C.pal.spot = { x: bx + L1 - 2.6, z: z - .1 }; await Promise.all([m.walk(bx + L1 - 1.2, z + .1), rain()]); P.yaw = 0; G.sfx('win'); await m.play('cheer', 1400);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)]; for (const p of ALL) { o.push(S.have(p.t), S.qA(p.t, p.v), S.qB(p.t, p.v), S.vi(p.v, p.h), S.vi(p.h, p.v), S.slots(p.t), S.empty(p.h), S.gom(p.t, p.v), S.ngoai(p.v)); }
    for (const n of range(1, 10)) o.push(N[n], S.chon(n)); for (const a of range(1, 18)) for (const b of range(1, 9)) if (a + b <= 20) o.push(S.them(a, b)); for (const t of [4, 6]) o.push(S.gom(t, t / 2));
    for (const v of [2, 3, 4, 5, 6, 7, 11, 12, 13]) o.push(S.deLai(v)); for (const h of [2, 3, 4]) o.push(S.tim(h)); for (const t of [5, 10]) o.push(S.moi(t));
    return [...new Set(o)];
  };

  C.mission({ id: 'c_bond', thay: 'ch_bond', quai, kid: 'bum', area: 'so', skill: 'so.tach', title: 'Thợ cầu và Quái Mây', icon: '🌉', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Cần cẩu gọi chữ" (thay bài Làng Ghép Chữ): con lái cần cẩu, ghép khối chữ đầu đen với khối vần hồng, ghép tiếng nào thì thứ đó hiện ra thật.
// Tí Tráo hay tráo khối; con ghép đúng thì Tí Tráo cười, trả khối, cuối cùng xin con ghép cho một món và thành bạn.
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', PINK = '#e8457a', CREAM = '#fffaf0', SUN = '#ffcb45', CORAL = '#ff7a6b', TEAL = '#35b8a8', STEEL = '#8b98ac';
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n), quiet = p => { p.catch(() => {}); return p; };

  // ---------- chữ: âm đầu là một khối đen, vần kèm dấu là một khối hồng (đúng như bài cũ)
  const SND = { b: 'bờ', m: 'mờ', c: 'cờ' }, on = w => w[0], van = w => w.slice(1);
  const goc = v => v.normalize('NFD').replace(/[\u0300\u0301\u0323]/g, '').normalize('NFC');                                                                     // vần bỏ dấu thanh: á, à -> a
  const TONE = { a: 'ngang', e: 'ngang', o: 'ngang', ơ: 'ngang', á: 'sac', é: 'sac', à: 'huyen', ò: 'huyen', ờ: 'huyen', ẹ: 'nang' }, tone = w => TONE[van(w)];
  const DICT = 'ba bà bá bé bò bơ bờ me mẹ má mà mò mơ mờ ca cá cà co cò cơ cờ'.split(' ');              // các tiếng có thật của bài cũ

  // ---------- kho câu
  const RIME = { a: ['ò', 'ẹ', 'ờ'], á: ['ò', 'ẹ', 'ờ'], à: ['é', 'ò', 'ơ'], ò: ['á', 'ẹ', 'ơ'], ờ: ['á', 'é', 'ò'], ơ: ['á', 'ẹ', 'ò'] };                               // mức 1: vần nhiễu khác hẳn
  const NEAR = { a: ['á', 'à'], á: ['a', 'à'], à: ['a', 'á'], ò: ['o', 'ờ'], ờ: ['ơ', 'ò'], ơ: ['ờ', 'o'], é: ['e', 'ẹ'], ẹ: ['e', 'é'] };                               // mức 2, 3: vần nhiễu chỉ khác dấu
  const SET1 = [['bò', 'cá', 'cờ', 'farm'], ['cò', 'bơ', 'cá', 'farm'], ['bò', 'cờ', 'mơ', 'farm'], ['cá', 'mơ', 'bò', 'farm'], ['cờ', 'bơ', 'cà', 'market'], ['cá', 'bơ', 'cà', 'market'], ['cà', 'mơ', 'cờ', 'market'], ['bơ', 'cà', 'cò', 'market']];
  const SET2 = [['cá', 'cà', 'ca', 'market'], ['bơ', 'mơ', 'bò', 'market'], ['cờ', 'cò', 'ca', 'market'], ['bò', 'cò', 'bơ', 'farm'], ['cò', 'cờ', 'cá', 'farm'], ['cá', 'cò', 'cà', 'farm']];
  // mức 3: bốn món, tiếng bị tráo (sửa dấu), rồi đổi một khối để ra món thứ hai
  const SET3 = [{ s: ['bò', 'cò', 'bơ', 'cờ'], bad: 'bo', to: 'farm' }, { s: ['cá', 'cà', 'ca', 'cò'], bad: 'ca', to: 'market' }, { s: ['cờ', 'cò', 'bơ', 'bò'], bad: 'cơ', to: 'farm' }, { s: ['bơ', 'mơ', 'cò', 'cờ'], bad: 'bờ', to: 'market' }, { s: ['cà', 'cá', 'bơ', 'mơ'], bad: 'ca', to: 'market' }, { s: ['bò', 'bơ', 'cò', 'cá'], bad: 'bo', to: 'farm' }];
  const ONS = { b: ['bò', 'bé', 'bà', 'ba', 'bơ'], m: ['mẹ', 'mơ', 'má', 'mò'], c: ['cá', 'cờ', 'cò', 'cà'] };                                                              // nhặt khối theo chữ đầu
  const TON = { sac: ['cá', 'bé', 'má', 'bá'], huyen: ['bò', 'cờ', 'cà', 'bà', 'mò'] }, TON0 = ['ba', 'mẹ', 'bơ', 'ca', 'me', 'co'];                                          // nhặt khối theo dấu
  const CHAIN = [['mẹ', 'má', 'cá', 'cờ'], ['bơ', 'mơ', 'má', 'cá'], ['bà', 'cà', 'cờ', 'mờ'], ['ba', 'ca', 'cò', 'mò'], ['cá', 'bá', 'bò', 'mò'], ['bò', 'cò', 'cá', 'má']];   // cầu khối: bậc sau chỉ khác bậc trước một khối
  const DECODE3 = [['cò', 'cờ', 'cá'], ['bơ', 'bò', 'mơ'], ['cà', 'cá', 'ca'], ['cờ', 'cò', 'bơ'], ['bò', 'bơ', 'cò'], ['mơ', 'bơ', 'cờ']];
  const FOLK = { 2: ['bà', 'bé', 'ba', 'mẹ'] }, WISH = { 1: ['bơ', 'cờ', 'cá', 'mơ'], 2: ['cờ', 'cá', 'bơ', 'mơ'], 3: ['cờ', 'cá', 'bơ'] };
  const RID = { cờ: 'Cái gì treo trên cột, bay phấp phới?', bơ: 'Quả gì vỏ xanh, bên trong có một hạt to?', cá: 'Con này bơi dưới nước.' };

  // ---------- câu nói (phần lớn lấy nguyên văn các bài trước)
  const S = { build: w => `Con ghép chữ ${w} nhé.`, read: w => `Con đọc to theo nhé: ${w}.`, first: w => `Chữ đầu là ${SND[on(w)]}.`, second: v => `Chữ sau là ${v}.`, pickOn: c => `Con nhặt mọi món bắt đầu bằng âm ${SND[c]}.`, got: w => `Con ghép được chữ ${w}!` };
  const WHY = { ngang: 'Con biết vì giọng đọc đều đều, nên không có dấu.', sac: 'Con biết vì giọng đi lên, nên có dấu sắc.', huyen: 'Con biết vì giọng đi xuống, nên có dấu huyền.', nang: 'Con biết vì giọng rơi xuống rồi dừng ngay, nên có dấu nặng.' }, TEN = { sac: 'dấu sắc', huyen: 'dấu huyền' };
  const T = {
    how: 'Con bước tới khối nào, cần cẩu gắp khối đó.', swap: 'Chữ màu đen phải đứng trước, chữ màu hồng đứng sau nhé.', two: 'Con đặt đủ hai ô nhé.', you: 'Con chọn', reads: 'Chữ này đọc là', real: 'Kìa, hiện ra thật rồi!',
    hi: 'Hí hí! Tớ là Tí Tráo. Khối bay tứ tung rồi!', give: 'Hí hí, cậu giỏi thật! Tớ trả khối nè.', tones: 'Con nhặt hết các tiếng có dấu này nhé.', what: 'Hai khối này ghép lại thì cái gì sẽ hiện ra?',
    fix: 'Hí hí! Tớ là Tí Tráo. Tớ đổi mất một khối rồi!', change: 'Đổi một khối là ra vật khác. Mình thử nhé.', item: 'Món này là', stuck: 'Ối, tớ kẹt trên cao rồi! Cậu bắc cầu cho tớ nhé!', chain: 'Mỗi lần chỉ đổi một chữ thôi.', from: 'Cầu bắt đầu từ chữ', both: 'Khối này đổi cả hai chữ rồi.', down: 'Tớ xuống được rồi! Tớ cám ơn cậu!',
    truck: 'Con lên xe tải nhé.', farm: 'Con lái xe về nông trại nhé.', market: 'Giờ mình lái xe tới Chợ Trái Cây nhé.', sort: 'Con mang từng món tới đúng biển tên nhé.', self: 'Con tự gọi tên từng món nhé.', sortOk: 'Đúng biển rồi!',
    sad: 'Tớ tráo khối vì tớ chưa biết ghép chữ.', please: 'Cậu ghép cho tớ một món nhé!', guess: 'Con đoán xem là gì, rồi ghép tiếng đó nhé.', thanks: 'Oa, của tớ thật hả? Tớ thích lắm!', friend: 'Từ nay tớ lái cần cẩu cùng cậu nhé!',
    free: 'Bây giờ con tự ghép từ mới nhé!', free2: 'Con chọn một khối đen và một khối hồng nhé.', strange: 'Chữ này lạ quá, con thử chữ khác nhé.', more: 'Con ghép thêm chữ nữa nào.',
  };
  const story = h => [`${h} ơi, cần cẩu của chị biết ghép chữ đó!`, 'Ghép chữ nào thì thứ đó hiện ra thật. Con lái nhé?'], end = 'Cám ơn bác tài cần cẩu! Con gọi được cả phố ra chơi!';

  // ---------- chữ trên nhãn
  const ink = (s, c, px) => `<b style="color:${c};font-size:${px}px;line-height:1.1">${s}</b>`, word = (w, px = 66) => `<span style="white-space:nowrap">${ink(on(w), INK, px)}${ink(van(w), PINK, px)}</span>`;

  const tag = w => `<div class="CT-c" style="min-height:0;padding:0 24px">${word(w, 84)}</div>`;

  // ---------- vật 3D
  const cube = (k, v, s = 1.8) => p => { const c = k === 'on' ? '#3a2f55' : '#ff6f9c'; p.soft(0, 0, 0, s, s, s, c, { b: .18 * s / 2 }); for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * PI / 2, q => { q.box(0, s * .11, s / 2 - .02, s * .8, s * .78, .06, CREAM, { flat: 1 }); q.sign(0, s * .07, s / 2 + .06, v, { w: s * .84, h: s * .84, bg: 'none', fg: k === 'on' ? INK : PINK, board: false }); }); };
  const pair = w => p => { p.at(-.62, 0, 0, 0, cube('on', on(w), 1.2)); p.at(.62, 0, 0, 0, cube('van', van(w), 1.2)); };
  const eye = (p, x, y, z, r = .1) => { p.ball(x, y, z, r, INK, { seg: 8 }); p.ball(x + r * .3, y + r * .35, z + r * .75, r * .35, '#ffffff', { seg: 5 }); };
  const ART = {
    bò(p) {                                                                          // bò sữa bốn chân, quay mặt ra trước, lệch một chút cho thấy thân
      p.at(0, 0, 0, .55, q => {
        for (const x of [-.42, .42]) for (const z of [-.75, .55]) { q.cyl(x, .15, z, .19, .7, '#ffffff', { seg: 8 }); q.cyl(x, 0, z, .21, .2, '#6b4a35', { seg: 8 }); }
        q.ball(0, 1.25, -.1, .8, '#ffffff', { seg: 16, sy: .9, sz: 1.42 }); for (const [x, y, z, r] of [[.62, 1.45, -.3, .4], [-.66, 1.3, .2, .38], [.1, 1.86, -.55, .42], [-.5, 1.5, -.8, .32]]) q.ball(x, y, z, r, '#5a4034', { seg: 9, sy: .75 }); q.ball(0, .72, -.35, .3, '#ffb3c4', { seg: 8, sy: .7 });
        q.cyl(0, .9, -1.2, .05, .85, '#ffffff', { seg: 5, rx: -.3 }); q.ball(0, .85, -1.2, .14, '#5a4034', { seg: 6 });
        q.ball(0, 1.95, 1.05, .56, '#ffffff', { seg: 14, sy: 1.02 }); q.ball(.26, 2.18, 1.32, .27, '#5a4034', { seg: 9, sz: .7 }); q.ball(0, 1.68, 1.42, .4, '#ffb3c4', { seg: 12, sy: .68, sz: .75 }); for (const s of [-1, 1]) { q.ball(s * .15, 1.74, 1.72, .06, '#c94f75', { seg: 5 }); eye(q, s * .25, 2.1, 1.55, .1); q.ball(s * .68, 2.1, .95, .24, '#5a4034', { seg: 8, sy: .55, sz: .5 }); q.cone(s * .32, 2.36, .95, .12, .42, '#f0d9a8', { seg: 7, rz: -s * .4 }); }
        q.ring(0, 1.5, .92, .42, .06, '#ff5d6e', { rx: 1.2, seg: 14 }); q.ball(0, 1.2, 1.32, .16, SUN, { seg: 8 });
      });
    },
    cò(p) { p.at(0, 0, 0, .7, q => { for (const s of [-1, 1]) { q.cyl(s * .2, 0, 0, .05, 1.15, '#ff9f43', { seg: 6 }); q.box(s * .2, 0, .15, .2, .06, .45, '#ff9f43'); q.ball(s * .48, 1.55, -.2, .5, '#e8eef8', { seg: 10, sx: .4, sy: .62, sz: 1.35 }); } q.ball(0, 1.55, -.1, .6, '#ffffff', { seg: 14, sy: .82, sz: 1.35 }); q.cone(0, 1.5, -.75, .28, .75, '#4b5d78', { seg: 7, rx: -1.8 }); q.cyl(0, 1.75, .5, .15, 1.15, '#ffffff', { seg: 9, rx: .16, r2: .12 }); q.ball(0, 2.98, .72, .34, '#ffffff', { seg: 12 }); q.cone(0, 2.92, .95, .13, 1.1, '#ff8a3d', { seg: 8, rx: PI / 2 + .12 }); for (const s of [-1, 1]) eye(q, s * .2, 3.06, .96, .08); q.cone(0, 3.2, .5, .1, .5, '#ff5d6e', { seg: 6, rx: -.9 }); }); },
    cá(p) { p.ball(0, 1.05, 0, 1.05, '#ff9a3d', { seg: 18, sy: .74, sz: .55 }); p.ball(-.1, .85, .14, .78, '#ffd08a', { seg: 14, sy: .55, sz: .55 }); for (const s of [-1, 1]) p.cone(1, 1.05, 0, .46, 1, '#ff6f3d', { rz: -PI / 2 + s * .5, seg: 4 }); p.ball(.05, 1.75, 0, .48, '#ff6f3d', { seg: 9, sy: .5, sz: .2 }); for (const x of [.1, .42]) p.box(x, .55, .53, .1, .9, .06, '#ffffff', { rz: -.08 }); p.ball(-.55, 1.25, .46, .22, '#ffffff', { seg: 9 }); eye(p, -.57, 1.25, .62, .13); p.ball(-1.03, .95, .05, .15, '#ff6f7f', { seg: 8 }); },
    cờ(p) { p.cyl(-.9, 0, 0, .55, .22, STEEL, { seg: 12 }); p.cyl(-.9, 0, 0, .09, 3.3, '#c98a4b', { seg: 8 }); p.ball(-.9, 3.4, 0, .18, SUN, { seg: 8 }); for (let i = 0; i < 7; i++) p.box(-.66 + i * .32, 1.95, sin(i * 1.05) * .15, .35, 1.25, .1, i % 2 ? '#f04a5d' : '#ff6474', { ry: -cos(i * 1.05) * .35 }); p.ball(.3, 2.58, .17, .33, SUN, { seg: 12, sz: .3 }); },
    bơ(p) { p.ball(0, .95, 0, .98, '#3f7d3a', { seg: 18, sz: .7 }); p.ball(0, 1.85, 0, .62, '#3f7d3a', { seg: 16, sy: 1.15, sz: .75 }); p.ball(0, .97, .26, .84, '#d9ea7c', { seg: 18, sz: .62 }); p.ball(0, 1.83, .22, .49, '#d9ea7c', { seg: 16, sy: 1.15, sz: .58 }); p.ball(0, .85, .6, .45, '#9a5b30', { seg: 14, sz: .75, top: '#b87340' }); p.cyl(0, 2.5, 0, .07, .32, '#7a4e2a', { seg: 6, rz: -.2 }); },
    cà(p) { p.at(0, 0, 0, 0, q => { q.ball(-.1, .88, 0, .9, '#6b3fa0', { seg: 18, top: '#8a5cc4' }); q.ball(.14, 1.75, 0, .58, '#7548ad', { seg: 16, sy: 1.25, rz: -.15 }); q.ball(-.42, 1.15, .72, .15, '#c9aee8', { seg: 7, sy: 2 }); for (let i = 0; i < 5; i++) q.ball(.24 + cos(i * 1.257) * .32, 2.3, sin(i * 1.257) * .32, .26, '#4fae45', { seg: 7, sy: .4 }); q.cyl(.26, 2.3, 0, .1, .55, '#3f9a3a', { seg: 6, rz: -.3 }); }); },
    mơ(p) { for (const [x, y, z, r] of [[-.55, .72, 0, .74], [.62, .66, .12, .68]]) { p.ball(x, y, z, r, '#ffb02e', { seg: 16, top: '#ffd05c' }); p.ball(x - r * .3, y - r * .1, z + r * .68, r * .4, '#ff8a5c', { seg: 9, sz: .4 }); } p.cyl(-.5, 1.4, 0, .05, .85, '#7a4e2a', { seg: 6, rz: -.5 }); p.cyl(.6, 1.3, .1, .05, .9, '#7a4e2a', { seg: 6, rz: .55 }); for (const s of [-1, 1]) p.ball(.1 + s * .42, 2.22, 0, .45, '#4fae45', { seg: 9, sy: .28, sz: .55, rz: s * .35 }); },
    ca(p) { p.cyl(0, 0, 0, .8, 1.55, '#4fa8ef', { seg: 20, r2: .88 }); p.cyl(0, 1.5, 0, .93, .12, '#ffffff', { seg: 20 }); p.cyl(0, .05, 0, .84, .12, '#ffffff', { seg: 20 }); p.disc(0, 0, .8, '#9ad9ff', 1.66, { seg: 18 }); p.ring(1.02, .85, 0, .42, .12, '#4fa8ef', { seg: 14 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .24, .82 + sin(i * 1.257) * .24, .84, .17, '#ffffff', { seg: 7, sz: .3 }); p.ball(0, .82, .88, .15, SUN, { seg: 7, sz: .4 }); },
  };
  const NGUOI = { ba: { kind: 'man', top: '#3f8fd8', bottom: '#3d4a6b', hair: '#2b2140', tie: '#ffcb45' }, bà: { kind: 'grandma', top: '#a77bd8', hair: '#f1eef5' }, mẹ: { kind: 'woman', top: '#ff7a9c', hair: '#4a2c20', apron: '#fff3dc' }, má: { kind: 'woman', top: '#ff7a9c', hair: '#4a2c20', apron: '#fff3dc' }, bé: { kind: 'kid', top: '#7ed957', bottom: '#ff9f43', hair: '#5a3a22', s: .72 } };
  const tub = p => { p.cyl(0, 0, 0, 1.35, .85, '#4fa8ef', { seg: 20, r2: 1.6 }); p.cyl(0, .78, 0, 1.68, .14, '#ffffff', { seg: 20 }); p.disc(0, 0, 1.5, '#8fe0ff', .9, { seg: 20 }); };
  const plate = p => { p.cyl(0, 0, 0, 1.5, .3, '#c98a4b', { seg: 18 }); p.cyl(0, .26, 0, 1.4, .1, '#ffe2b0', { seg: 18 }); };
  const hardHat = p => { p.ball(0, 0, 0, .66, '#ff8a3d', { seg: 14, sy: .8 }); p.cyl(0, -.03, .05, .82, .1, '#ff8a3d', { seg: 18 }); p.box(0, .05, 0, .16, .52, 1.1, CREAM); };
  // Tí Tráo: cục lông xanh, một sừng đen một sừng hồng, răng thỏ, đuôi vằn (dưới 900 tam giác, dùng cả trong truyện lẫn cho khung)
  const imp = p => {
    p.ball(0, 1.05, 0, .92, TEAL, { seg: 13, sy: 1.02, top: '#5fd6c4' }); p.ball(0, .8, .42, .6, '#e2fbd9', { seg: 8, sz: .75 }); for (const s of [-1, 1]) p.cone(s * .42, 1.8, 0, .22, .78, s < 0 ? '#3a2f55' : '#ff6f9c', { seg: 6, rz: -s * .35 }); for (let i = 0; i < 3; i++) p.cone((i - 1) * .17, 1.95, .05, .11, .42, '#2a9a8c', { seg: 4, rz: (1 - i) * .4 });
    for (const s of [-1, 1]) { p.ball(s * .33, 1.38, .72, .28, '#ffffff', { seg: 8 }); p.ball(s * .29, 1.38, .93, .15, INK, { seg: 5 }); p.box(s * .24, 1.42, 1.05, .08, .08, .06, '#ffffff', { flat: 1 }); p.cyl(s * .62, 1.02, .66, .14, .08, '#ff9fb2', { seg: 5, rx: PI / 2, rz: -s * .6 }); p.ball(s * .38, .13, .2, .28, '#ff9f43', { seg: 5, sy: .5, sz: 1.35 }); }
    p.ball(0, 1, .84, .27, '#8c3148', { seg: 6, sy: .6, sz: .5 }); p.box(0, 1.01, .95, .22, .15, .06, '#ffffff'); for (let i = 0; i < 3; i++) p.cone(-.3 - i * .15, .35 + i * .3, -.92 - i * .12, .26 - i * .04, .5, i % 2 ? CREAM : '#2a9a8c', { seg: 5, rz: .4 });
    for (const s of [-1, 1]) p.part(s * .8, 1.05, .1, q => q.cyl(0, 0, 0, .11, .62, TEAL, { seg: 5, r2: .19, rz: -s * .9 }), (a, t) => { a.rotation.z = s * (.25 + sin(t * 7 + s) * .35); });
  };

  async function steps(m, lv) {
    const P = C.player, B = C.blocks.build, tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; }, thaw = () => { while (P.frozen) C.freeze(false); }, home = { x: B.x, z: B.z + 8 };
    const hat = () => m.carry({ build: hardHat });

    // ---- một thứ hiện ra thật: cử động theo mood ('idle' | 'walk' | 'cheer')
    const things = [];
    const thing = (w, x, y, z, o = {}) => {
      const man = NGUOI[w], v = man && C.villager(man), r = m.prop(o.draw || ART[w] || (() => {}), x, y, z, { s: o.s || 1, sr: 1.1 }), inn = new window.THREE.Group(); r.g.add(inn); [...r.g.children].forEach(c => c !== inn && inn.add(c)); if (v) inn.add(v.g);
      r.w = w; r.mood = 'idle'; r.inn = inn; const sd = Math.random() * 6; const off = tick(t => { const u = t + sd; if (v) return v.pose(r.mood, u); const k = r.mood; inn.position.y = k === 'cheer' ? Math.abs(sin(u * 6)) * .55 : k === 'walk' ? Math.abs(sin(u * 9)) * .22 : r.swim ? Math.max(0, sin(u * 2.4)) * 1.5 : 0; inn.rotation.z = k === 'walk' ? sin(u * 9) * .07 : r.swim ? cos(u * 2.4) * .5 : k === 'cheer' ? sin(u * 6) * .08 : 0; inn.scale.y = 1 + sin(u * 2.6) * .02; });
      const kill = r.remove; r.remove = () => { off(); kill(); if (r.sub) r.sub.remove(); };
      r.go = async (tx, tz, ms = 1000, arc = 0) => { r.unseat(); r.mood = 'walk'; if (!o.front) inn.rotation.y = Math.max(-1.1, Math.min(1.1, Math.atan2(tx - r.x, Math.abs(tz - r.z) + .5))); await r.move(tx, 0, tz, ms, arc); inn.rotation.y = 0; r.mood = 'idle'; };
      r.seat = () => { if (w === 'cá' && !r.sub) { r.sub = m.prop(tub, r.x, 0, r.z, { sr: 1.4 }); r.g.position.y = .5; r.swim = true; r.g.scale.setScalar(.72); } }; r.unseat = () => { if (r.sub) { r.sub.remove(); r.sub = null; r.swim = false; r.g.scale.setScalar(1); } };
      return r;
    };
    const sparkle = (x, y, z) => { for (let i = 0; i < 7; i++) { const a = i * .9, s = m.prop(p => p.ball(0, 0, 0, .24, [SUN, '#ff8fb5', '#8fd3ff'][i % 3], { seg: 7, flat: 1 }), x, y, z, { shadow: false }); quiet(s.move(x + cos(a) * 3.4, y + 1.6 + sin(a) * 1.8, z + .6, 650).then(() => s.remove())); } };
    // Tí Tráo chỉ hiện ở hoạt cảnh giữa hai câu; vào câu hỏi là chạy đi nấp (khung tự đặt con quái cạnh sân)
    const hien = (x, z) => { ti = ti || thing('ti', x, 0, z, { draw: imp, front: 1, s: 1.15 }); ti.x = x; ti.z = z; ti.y0 = .14; ti.g.position.set(x, .14, z); ti.g.visible = true; return ti; }, nap = at => quiet(ti.go(at.x + 16, at.z + 5, 700, .5).then(() => { ti.g.visible = false; }));

    // ---- cần cẩu nhỏ và giàn hai ô (ô đen trước, ô hồng sau)
    const VIEW = { y: 2.2, z: -1.6, dist: 24.5, pitch: .56 }, SP = [[3.4, -1.8], [6.9, -1.8], [10.4, -1.8]];      // góc nhìn và chỗ ba khối mỗi bên
    const crane = at => {
      const X = at.x, Z = at.z, bx = X - 4.6, bz = Z - 8.4, H = 6.4, fz = Z - 6.6, FY = .75, no = { shadow: false };
      const parts = [
        m.prop(p => { p.soft(0, 0, 0, 3, .7, 2.4, '#4b5d78', { b: .2 }); for (const s of [-1, 1]) p.soft(0, 0, s * 1.15, 3.3, .85, .6, INK, { b: .28 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * .42, .6, b * .42, .16, H - .6, .16, SUN); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { p.box(0, 1.4 + i * 1.2, s * .42, 1, .12, .12, SUN); p.box(s * .42, 1.4 + i * 1.2, 0, .12, .12, 1, SUN); } }, bx, 0, bz, { sr: 1.6 }),
        m.prop(p => { for (const [s, c] of [[-1, '#3a2f55'], [1, '#ff6f9c']]) { p.box(s * 1.2, 0, 0, 2.36, FY, 2.5, c); p.box(s * 1.2, FY - .04, 0, 2, .08, 2.1, CREAM); } p.box(0, 0, -1.4, 5.4, 1.1, .3, SUN); for (const s of [-1, 1]) { p.cyl(s * 2.75, 0, -1.2, .16, 3.4, SUN, { seg: 8 }); p.ball(s * 2.75, 3.5, -1.2, .26, s < 0 ? '#3a2f55' : '#ff6f9c', { seg: 8 }); } }, X, 0, fz, { sr: 2.4 }),
      ];
      const top = m.prop(p => { p.cyl(0, -.15, 0, .85, .25, INK, { seg: 14 }); p.soft(0, 0, 0, 1.8, 1.5, 1.6, SUN, { b: .3 }); for (const s of [-1, 1]) { p.ball(.86, .95, s * .36, .27, '#ffffff', { seg: 9 }); p.ball(1.06, .94, s * .34, .14, INK, { seg: 7 }); } p.box(.88, .32, 0, .1, .1, .5, INK); p.ball(0, 1.5, 0, .78, CORAL, { seg: 12, sy: .6 }); p.cyl(.1, 1.45, 0, .95, .1, CORAL, { seg: 14 }); p.soft(-1.7, .2, 0, 1.2, .9, 1.3, CORAL, { b: .15 }); }, bx, H, bz, no);
      const arm = m.prop(p => { for (const s of [-1, 1]) p.box(.5, 0, s * .28, 1, .16, .14, CORAL); for (let i = 0; i < 12; i++) p.box((i + .5) / 12, .02, 0, .012, .12, .6, CREAM); }, bx, H + .2, bz, no), rope = m.prop(p => p.cyl(0, -1, 0, .06, 1, INK, { seg: 6 }), bx, H, bz, no), hook = m.prop(p => { p.soft(0, .3, 0, .8, .4, .6, SUN, { b: .1 }); p.ring(0, .1, 0, .24, .08, INK, { seg: 12 }); }, bx, H, bz, no);
      const st = { x: X, z: fz, h: 4.6 }; let load = null;
      const draw = () => { const dx = st.x - bx, dz = st.z - bz, a = Math.atan2(-dz, dx), r = Math.hypot(dx, dz); top.g.rotation.y = arm.g.rotation.y = a; arm.g.scale.set(r + .4, 1, 1); rope.g.position.set(st.x, H + .3, st.z); rope.g.scale.y = Math.max(.05, H + .3 - st.h - .4); hook.g.position.set(st.x, st.h, st.z); if (load) { load.g.position.set(st.x, st.h - 2.05, st.z); load.x = st.x; load.z = st.z; load.y0 = st.h - 2.05; } }; draw();
      const to = (x, z, h, ms) => { const a = { ...st }; return m.tween(ms, u => { st.x = a.x + (x - a.x) * u; st.z = a.z + (z - a.z) * u; st.h = a.h + (h - a.h) * u; draw(); }); };
      const slot = k => ({ x: X + (k === 'on' ? -1.2 : 1.2), y: FY, z: fz });
      const r = { slot, X, fz, FY, on: null, van: null, rest: () => to(X, fz, 4.9, 400),
        // cẩu một khối thật từ chỗ nó đứng vào ô
        async lift(b) { const s = slot(b.k); await to(b.x, b.z, 2.5, 420); load = b; G.sfx('tap'); await to(b.x, b.z, 4.9, 200); await to(s.x, s.z, 4.9, 420); await to(s.x, s.z, FY + 2.15, 200); load = null; b.g.position.set(s.x, FY + .14, s.z); b.x = s.x; b.z = s.z; b.y0 = FY + .14; G.sfx('pop'); quiet(m.tween(220, u => { b.g.scale.set(1 + sin(u * PI) * .1, 1 - sin(u * PI) * .16, 1 + sin(u * PI) * .1); })); quiet(to(s.x, s.z, 4.9, 250)); },
        put(b) { const s = slot(b.k); b.g.position.set(s.x, FY + .14, s.z); b.x = s.x; b.z = s.z; b.y0 = FY + .14; },
        block: (k, v, x, z) => { const b = m.prop(cube(k, v), x, 0, z, { sr: 1.1 }); b.k = k; b.v = v; b.hx = x; b.hz = z; return b; },
        remove() { [...parts, top, arm, rope, hook].forEach(q => q.remove()); } };
      return r;
    };
    // hai khối nhảy lên, chụm lại, rồi thứ đó hiện ra và đi về chỗ (x, z)
    const born = async (rig, bs, w, x, z) => {
      await m.tween(420, u => bs.forEach((b, i) => { b.g.position.y = rig.FY + .14 + sin(u * PI) * 1.1; b.g.rotation.z = (i ? 1 : -1) * sin(u * PI) * .18; })); G.sfx('star'); sparkle(rig.X, 3, rig.fz + 1);
      if (!NGUOI[w] && !ART[w]) return null; const r = thing(w, rig.X, w === 'cờ' ? .4 : 1.4, rig.fz + 2.6); things.push(r); await m.tween(450, u => r.g.scale.setScalar(Math.max(.05, u))); await m.nap(500); await r.go(x, z, 900, 1.4); r.seat(); r.mood = 'cheer'; quiet(m.nap(1500).then(() => { if (r.mood === 'cheer') r.mood = 'idle'; })); return r;
    };

    // ---- GHÉP: bước tới khối nào thì cần cẩu gắp khối đó. o: { ons, vans, start: tiếng đang có sẵn, pic, ask, after, spot }
    const ghep = async (rig, w, o) => {
      const B0 = []; let st = {}, out = null, giup = false; const need = { on: on(w), van: van(w) }, ok = k => st[k] && st[k].v === need[k];
      const lab = o.pic ? m.label(`<div class="CT-c" style="background:#2f6fd0;border-color:#fffaf0;min-width:0;min-height:0;padding:6px 16px;font-size:74px">${o.pic}</div>`, { x: rig.X + 5.8, y: 3.4, z: rig.fz }, { far: 300, ref: 21, max: 1 }) : null;
      const back = b => { b.g.scale.setScalar(1); return b.move(b.hx, 0, b.hz, 420, 2.2); };
      const load = async b => { const old = st[b.k]; if (old === b) return; st[b.k] = b; if (old) quiet(back(old)); await rig.lift(b); };
      const reset = fast => { for (const k of ['on', 'van']) { const s = o.start ? B0.find(b => b.k === k && b.v === (k === 'on' ? on : van)(o.start)) : null; if (st[k] && st[k] !== s) quiet(back(st[k])); st[k] = s; if (s) rig.put(s); } void fast; };
      await m.make({ key: (o.key || 'ghep') + '-' + w, label: o.start ? `Đổi ${o.start} thành ${w}` : 'Ghép chữ: ' + w, skill: o.skill || (lv > 1 && tone(w) !== 'ngang' && !o.start ? 'tv.dau' : 'tv.van'), shot: VIEW, okAt: [8.8, 5.2],
        build(api) {
          [['on', o.ons, -1], ['van', o.vans, 1]].forEach(([k, l, s]) => { const sp = l.length === 2 ? [[4.3, -1.8], [8.9, -1.8]] : SP; G.shuffle(l).forEach((v, i) => { const x = s * sp[i][0], z = sp[i][1], b = rig.block(k, v, api.at.x + x, api.at.z + z - 2); B0.push(b); api.pad(x, z, `<span style="color:${k === 'on' ? INK : PINK}">${v}</span>`, () => load(b), { color: k === 'on' ? '#b9aede' : '#ffb3cf', y: 2.7, r: 1.7 }); }); }); reset();
        },
        check: () => (ok('on') && ok('van') ? true : { on: st.on && st.on.v, van: st.van && st.van.v }), reset,
        wrong: () => { reset(); for (const b of B0) if (!st[b.k] || !o.start) if (b.v === need[b.k]) { st[b.k] = b; } const k = o.start ? null : pick(['on', 'van']); if (k) st[k] = B0.find(b => b.k === k && b.v !== need[k]); for (const q of ['on', 'van']) if (st[q]) rig.put(st[q]); },
        solve: async fast => { reset(); for (const k of ['on', 'van']) { if (ok(k)) continue; const b = B0.find(q => q.k === k && q.v === need[k]); if (fast) { if (st[k]) quiet(back(st[k])); st[k] = b; rig.put(b); } else { await load(b); await m.nap(300); } } },
        ask: o.ask, explain: r => m.say(!r.on || !r.van ? [T.two, T.swap] : r.on !== need.on ? [T.you, SND[r.on], S.first(w), w] : [T.you, r.van, S.second(need.van), ...(goc(r.van) === goc(need.van) ? [WHY[tone(w)]] : [])]), brief: () => { giup = true; return m.say([SND[need.on], need.van]); },
        after: async () => { if (lab) lab.remove(); const bs = [st.on, st.van]; const l = m.label(tag(w), { x: rig.X, y: 5, z: rig.fz }, { far: 300, ref: 22, max: 1.1 }); const say = quiet(m.say(giup ? w : o.after || [SND[need.on], need.van, w])); out = await born(rig, bs, w, ...o.spot); await say; l.remove(); } });
      B0.forEach(b => b.remove()); quiet(rig.rest()); return out;
    };
    const opts = w => lv === 1 ? { ons: [on(w), pick(['b', 'm', 'c'].filter(c => c !== on(w)))], vans: [van(w), pick(RIME[van(w)])] } : { ons: ['b', 'm', 'c'], vans: [van(w), ...NEAR[van(w)]] };
    const hoi = (w, again) => [S.build(w), ...(lv === 1 ? [SND[on(w)], van(w)] : []), ...(again ? [w] : [])];                            // mức 1 đánh vần cho nghe, mức 2 tự tách tiếng
    const MO = `<svg viewBox="0 0 100 100" style="width:84px;height:84px"><path d="M50 34Q50 14 62 8" fill="none" stroke="#7a4e2a" stroke-width="6"/><path d="M52 26Q74 4 94 20Q76 40 52 26Z" fill="#5cc54a"/><circle cx="50" cy="62" r="33" fill="#ffb02e"/><circle cx="38" cy="70" r="13" fill="#ff8a5c" opacity=".7"/></svg>`;
    const PIC = { bò: '🐄', cá: '🐟', cờ: '🚩', bơ: '🥑', cà: '🍆', cò: '🦩', mơ: MO };
    // chỗ đứng ở hai bên sân cho những thứ đã hiện ra: trống, không đè lên nhân vật của khu
    const sides = at => { const l = []; for (const z of [-7.4, -4.4, -1.4, 1.6]) for (const x of [-13.4, 13.4]) if (C.free(at.x + x, at.z + z, .9) && C.W.npcs.every(n => Math.hypot(n.x - at.x - x, n.z - at.z - z) > 2.6)) l.push([at.x + x, at.z + z]); for (const x of [-12.8, 12.8, -12.8]) l.push([at.x + x, at.z + 4.6]); return l; };
    const S1 = sides(home), spotAt = i => S1[i];

    let rig = crane(home), set, to, ti; hat();
    const xem = (x, z) => { C.freeze(true); C.pal.spot = { x: x - 1.9, z: z + .6 }; return m.walk(x, z); };                    // hai bé đứng bên trái xem chuyện, không che ai
    const impIn = async (x, z, l) => { hien(x + 9, z); await xem(x - 3, z + .6); m.shot({ x: x - 1, z: z + .6, y: 1.8, yaw: 0, dist: 11.5, pitch: .32 }); G.sfx('pop'); await ti.go(x, z, 900, .4); ti.mood = 'cheer'; await m.say(l, 'ti'); ti.mood = 'idle'; m.shot(null); C.pal.spot = null; };

    // ===== phần 1, ở công trường
    if (lv < 3) {
      const q = pick(lv === 1 ? SET1 : SET2); set = q.slice(0, 3); to = q[3];
      await ghep(rig, set[0], { ...opts(set[0]), pic: lv === 1 && PIC[set[0]], spot: spotAt(0), ask: again => m.say([...(again ? [] : [T.how]), ...hoi(set[0], again)]), after: [SND[on(set[0])], van(set[0]), set[0], T.real] });
    }
    // nghe hai khối, đoán thứ sắp hiện ra
    const decode = async (l, spot) => {
      const [w] = l, bs = [rig.block('on', on(w), rig.X - 9, rig.fz + 2), rig.block('van', van(w), rig.X + 9, rig.fz + 2)], lab = m.label(tag(w), { x: rig.X, y: 5, z: rig.fz }, { far: 300, ref: 22, max: 1.1 }); lab.hide = true; let shown = false, giup = false;
      await m.choose({ key: 'doan-' + w, label: `Ghép ${on(w)} với ${van(w)} ra gì`, options: l.map(x => ({ ok: x === w, w: x, build: p => p.at(0, .15, 0, 0, ART[x], .92) })), gap: 6.8, shot: { y: 2.6, dist: 21, pitch: .5, z: rig.fz + 5 },
        ask: async again => { if (!shown) { shown = true; await rig.lift(bs[0]); await rig.lift(bs[1]); lab.hide = false; } await m.say([T.what, ...(lv < 3 || again ? [SND[on(w)], van(w)] : [])]); },
        explain: o => m.say([T.you, o.w, on(o.w) !== on(w) ? S.first(w) : S.second(van(w))]), brief: () => { giup = true; return m.say([T.reads, w]); }, after: () => (giup ? null : m.say(w)) });
      lab.remove(); await born(rig, bs, w, ...spot); bs.forEach(b => b.remove());
    };
    if (lv === 1) await ghep(rig, set[1], { ...opts(set[1]), pic: PIC[set[1]], spot: spotAt(1), ask: again => m.say(hoi(set[1], again)) });
    if (lv === 2) { const w = set[1], l = Object.keys(ART).filter(x => x !== w && x !== set[0]), gan = l.filter(x => on(x) === on(w) || van(x) === van(w)); await decode([w, ...[...some(gan, 2), ...some(l.filter(x => !gan.includes(x)), 2)].slice(0, 2)], spotAt(1)); }

    if (lv < 3) {
      // Tí Tráo ném khối tung toé: nhặt lại theo chữ đầu (mức 1), theo dấu (mức 2)
      await impIn(home.x + 3, home.z + 1, T.hi); const key = pick(lv === 1 ? ['b', 'm', 'c'] : ['sac', 'huyen']), good = some(lv === 1 ? ONS[key] : TON[key], 3), bad = lv === 1 ? some(Object.keys(ONS).filter(c => c !== key).flatMap(c => ONS[c]), 3) : [...some(TON0, 2), pick(TON[key === 'sac' ? 'huyen' : 'sac'])];
      nap(home);
      await m.collect({ key: 'nhat-' + key, skill: lv === 2 ? 'tv.dau' : 'tv.van', label: lv === 1 ? `Khối có chữ đầu ${key}` : `Khối có ${TEN[key]}`, items: [...good, ...bad].map((w, i) => ({ ok: i < 3, w, html: word(w, 62), build: pair(w), y: 2.5 })), spots: G.shuffle([[-8.7, -3.6], [-2.9, -3.9], [2.9, -3.9], [8.7, -3.6], [-5.8, 1.8], [5.8, 1.8]]).map(([x, z]) => ({ x: home.x + x, z: home.z + z })),
        ask: () => m.say(lv === 1 ? S.pickOn(key) : [T.tones, TEN[key]]), explain: o => m.say(lv === 1 ? [o.w, S.first(o.w), S.pickOn(key)] : [o.w, WHY[tone(o.w)]]), brief: o => m.say(lv === 1 ? [o.w, S.first(o.w)] : WHY[tone(o.w)]), found: o => m.say(o.w) });
      await impIn(home.x + 3, home.z + 1, T.give); const s = spotAt(2), bs = [rig.block('on', on(set[2]), rig.X, rig.fz), rig.block('van', van(set[2]), rig.X, rig.fz)]; bs.forEach(rig.put); await born(rig, bs, set[2], ...s); bs.forEach(b => b.remove());
    } else {
      const q = pick(SET3); set = q.s; to = q.to;
      // 1. tiếng bị tráo mất dấu
      await impIn(home.x + 3, home.z + 1, T.fix); nap(home);
      await ghep(rig, set[0], { key: 'sua', start: q.bad, skill: 'tv.dau', ons: ['b', 'm', 'c'], vans: [van(set[0]), ...NEAR[van(set[0])]].includes(van(q.bad)) ? [van(set[0]), ...NEAR[van(set[0])]] : [van(set[0]), van(q.bad), NEAR[van(set[0])][0]], spot: spotAt(0), ask: () => m.say([T.reads, q.bad, S.build(set[0])]), after: [set[0], WHY[tone(set[0])]] });
      // 2. đổi một khối để ra vật khác
      const a = set[0], b = set[1], v3 = [...new Set([van(a), van(b), ...NEAR[van(b)]])].slice(0, 3); await ghep(rig, b, { key: 'doi', start: a, ons: ['b', 'm', 'c'], vans: v3, spot: spotAt(1), ask: () => m.say([T.change, S.build(b)]), after: [on(a) !== on(b) ? S.first(b) : S.second(van(b)), b] });
      // 3. món vừa ghép nhảy tót lên tháp rồi kẹt, bắc cầu cho xuống: mỗi bậc chỉ khác bậc trước một khối
      const ch = pick(CHAIN), kx = home.x - 4.6, kz = home.z - 7.6; rig.remove(); const tower = m.prop(p => { for (let i = 0; i < 3; i++) p.soft(0, i * 1.5, 0, 2.4 - i * .1, 1.48, 2.4 - i * .1, [CORAL, SUN, '#a98bf0'][i], { b: .16 }); }, kx - 6.6, 0, kz, { sr: 1.6 }), steps3 = [], ket = things.find(t => t.w === b); let bao = null;
      const L0 = m.label(`<div class="CT-c item">${word(ch[0], 62)}</div>`, { x: kx - 6.6, y: 2.6, z: kz + 1.4 }, { far: 300, ref: 20, max: 1 }); C.freeze(true); await xem(kx - 1, kz + 3.6); m.shot({ x: kx - 4, z: kz + 2, y: 3, yaw: 0, dist: 13, pitch: .3 }); ket.unseat(); await ket.move(kx - 6.6, 4.5, kz, 900, 3); ket.mood = 'cheer'; await m.say(T.stuck, 'ban'); m.shot(null); C.pal.spot = null;
      await m.order({ key: 'cau-' + ch.join('-'), label: 'Cầu khối: ' + ch.join(', '), items: ch.slice(1).map((w, i) => ({ pos: i, w, y: 2.6, html: word(w, 66), build: p => p.at(0, .1, -.2, 0, pair(w), .9) })), gap: 5.5, lift: false, shot: { y: 2.8, dist: 22, pitch: .5, z: home.z - 1.6 }, ask: () => m.say([T.from, ch[0], T.chain]),
        explain: o => m.say([o.w, T.both]), brief: (o, i) => { bao = o; return m.say(ch[i + 1]); }, placed: async (o, i) => { const h = 3.4 - i * 1.15, s = m.prop(p => { p.soft(0, 0, 0, 2.3, h, 2.2, [SUN, CORAL, '#6db8f5'][i], { b: .16 }); p.at(0, h, 0, 0, pair(o.w), .8); }, kx - 4 + i * 2.6, -h - 1.4, kz, { sr: 1.4 }); steps3.push(s); await Promise.all([s.move(s.x, 0, kz, 500), bao ? null : m.say(o.w)]); bao = null; } });
      C.freeze(true); m.shot({ x: kx - 1, z: kz + 2, y: 2.4, yaw: 0, dist: 14, pitch: .3 }); for (let i = 0; i < 3; i++) await ket.move(kx - 4 + i * 2.6, 4.5 - i * 1.15, kz, 380, .8); await ket.move(kx + 4.4, 0, kz + 1.6, 420, .8); await m.say(T.down, 'ban'); ket.mood = 'idle'; m.shot(null); [tower, L0, ...steps3].forEach(x => x.remove());
    }

    // ===== phần 2: lên xe tải chở mọi thứ đi. Bò, cò lon ton chạy theo; đồ và cá thì nằm trên nóc xe
    const D = C.blocks[to], dst = { x: D.x, z: D.z + 8 }; if (lv < 3) rig.remove(); for (const w of set) if (!things.some(t => t.w === w)) things.push(thing(w, ...((s) => [s[0], 0, s[1]])(spotAt(3)))); things.forEach(t => t.unseat()); if (!ti.g.visible) hien(P.x + 3, P.z - 1); thaw();
    const run = [...things, ti]; let li = 0, ro = 0; run.forEach(t => { t.walks = t === ti || t.w === 'bò' || t.w === 'cò' || !!NGUOI[t.w]; t.i = t.walks ? li++ : ro++; });
    const off = tick(() => { const s = sin(P.yaw), c = cos(P.yaw), car = !!P.car; for (const t of run) { let x, y = .14, z, k = .12; if (car && !t.walks) { const a = -.1 - t.i * .95; x = P.x + s * a; z = P.z + c * a; y = 3.05; k = 1; t.g.scale.setScalar(.6); t.mood = 'idle'; } else { const d = (car ? 4.6 : 3) + t.i * 3.1; x = P.x - s * d; z = P.z - c * d; t.g.scale.setScalar(t === ti ? 1.15 : 1); t.mood = Math.hypot(x - t.x, z - t.z) > 1 ? 'walk' : 'idle'; } t.x += (x - t.x) * k; t.z += (z - t.z) * k; t.y0 = y; t.g.position.set(t.x, y, t.z); t.g.rotation.y = P.yaw; } });
    await m.ride('truck', { say: T.truck }); await m.go({ x: D.x + 12.5, z: D.z + 20.6 }, { say: T[to], icon: '🚚', r: 5.5 }); m.unride(); await m.go({ x: D.x + 5, z: D.z + 12.5 }, { r: 3.5 }); off(); m.at = to;

    // ---- mang từng món tới đúng biển tên. Các món đứng đợi hai bên sân
    const S2 = sides(dst), side = i => S2[i]; run.forEach(t => { t.g.rotation.y = 0; t.g.scale.setScalar(t === ti ? 1.15 : 1); t.mood = 'idle'; }); things.forEach((t, i) => { quiet(t.go(...side(i), 700, .8)); }); nap(dst);
    const offs = []; let dau = 0, nhac = null; await m.sort({ key: 'bien-' + set.join('-'), label: 'Đọc biển tên: ' + set.join(', '), gap: lv === 3 ? 5.3 : 6.8, shot: { y: 2.8, dist: 21.5 }, bins: G.shuffle(set).map(w => ({ id: w, y: 4.3, html: word(w, 66), build: p => { p.cyl(-1.35, 0, -.9, .1, 1.3, '#c98a4b', { seg: 6 }); p.cyl(1.35, 0, -.9, .1, 1.3, '#c98a4b', { seg: 6 }); p.box(0, 1.1, -.9, 3, .22, .16, SUN); } })), items: set.map(w => ({ bin: w, build: p => p.at(0, 0, 0, 0, ART[w], .8) })),
      ask: () => m.say(lv === 3 ? [T.sort, T.self] : T.sort), show: async it => { hide(it.bin); if (lv < 3) await m.say(lv === 1 && !dau++ ? [SND[on(it.bin)], van(it.bin), it.bin] : it.bin); }, explain: (it, b) => m.say([T.reads, b.id, T.item, it.bin]), brief: it => { nhac = it; return m.say(lv === 3 ? it.bin : [SND[on(it.bin)], van(it.bin)]); },
      placed: async it => { const s = C.W.pads.find(q => q.o.id === it.bin && !q.off), t = things.find(q => q.w === it.bin); m.carry(null); t.g.visible = true; t.g.scale.setScalar(.82); t.x = P.x; t.z = P.z; t.y0 = 2.4; await t.move(s.x, 0, s.z - 1.7, 500, 1); G.sfx('pop'); offs.push(tick(() => { if (C.W.pads.includes(s)) { t.x += (s.x - t.x) * .2; t.g.position.x = t.x; } })); t.mood = 'cheer'; if (lv === 3 && nhac !== it) await m.say(it.bin); }, after: T.sortOk });
    function hide(w) { const t = things.find(q => q.w === w); t.g.visible = false; }
    offs.forEach(f => f()); hat();

    // ===== phần 3: cần cẩu tới nơi, ghép tiếp ở đây. Các món vừa giao đứng xem ở hai bên sân
    set.forEach((w, i) => { const t = things.find(q => q.w === w); t.mood = 'idle'; t.g.scale.setScalar(1); quiet(t.go(...side(i), 700, .6).then(() => t.seat())); }); rig = crane(dst); await m.nap(500);
    if (lv === 2) { const w = pick(FOLK[2]); await ghep(rig, w, { ...opts(w), spot: side(3), ask: again => m.say(hoi(w, again)) }); }
    if (lv === 3) { const l = pick(DECODE3); await decode([l[0], l[1], l[2]], [dst.x - 8.6, dst.z - 7.2]); }
    // món của Tí Tráo
    const gift = pick(WISH[lv].filter(w => !set.includes(w))) || pick(WISH[lv]); await xem(dst.x - 3, dst.z - 1.6); m.shot({ x: dst.x, z: dst.z - 1, y: 1.6, yaw: 0, dist: 11, pitch: .32 }); hien(dst.x + 9, dst.z - 2); await ti.go(dst.x, dst.z - 2, 900, .5); await m.say([T.sad, T.please], 'ti'); m.shot(null); nap(dst);
    const box = await ghep(rig, gift, { key: 'qua', ...opts(gift), ...(lv === 3 && gift === 'bơ' ? { ons: ['b', 'c'] } : {}), pic: lv === 1 && PIC[gift], spot: [dst.x - 1.3, dst.z - 2.2], ask: again => m.say(lv === 3 ? [RID[gift], T.guess] : hoi(gift, again)), after: [SND[on(gift)], van(gift), gift] });
    await xem(dst.x - 4.2, dst.z - .6); m.shot({ x: dst.x, z: dst.z - 1.6, y: 1.6, yaw: 0, dist: 11, pitch: .32 }); hien(dst.x + 8, dst.z - 2); await ti.go(dst.x + 1.6, dst.z - 2, 600, .5); ti.mood = 'cheer'; const cap = m.prop(hardHat, dst.x + 1.6, 6, dst.z - 2, { shadow: false, s: 1.1 }); await m.say(T.thanks, 'ti'); ti.mood = 'idle'; await cap.move(ti.x, 2.15, ti.z, 500); G.sfx('pop'); ti.inn.add(cap.g); cap.g.position.set(0, 1.85, 0); cap.g.scale.setScalar(.95); await m.say(T.friend, 'ti'); m.shot(null); C.pal.spot = null; quiet(ti.go(dst.x + 6.4, dst.z - 7.4, 800, .5)); if (box) quiet(box.go(dst.x + 9, dst.z - 7.2, 800, .8));

    // ===== tự ghép tự do, hai lần, không tính điểm
    await freeBuild();
    C.freeze(true); m.shot({ x: dst.x, z: dst.z - 2, y: 2.6, yaw: 0, dist: 19, pitch: .36 }); [...things, ti].forEach(t => { t.mood = 'cheer'; }); G.sfx('win'); quiet(m.play('cheer', 1500)); for (let i = 0; i < 4; i++) sparkle(dst.x - 6 + i * 4, 3.4, dst.z - 4); await m.nap(1300);

    async function freeBuild() {
      const vs = G.shuffle([pick(['a', 'à', 'á']), pick(['ò', 'o']), pick(['ơ', 'ờ']), pick(['é', 'ẹ', 'à', 'á'].filter(Boolean))]).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3), st = await m.stage({}, { n: 5 }), Sx = []; let got = null;
      C.shot({ ...VIEW, yaw: 0, x: dst.x, z: dst.z + VIEW.z }); [['on', ['b', 'm', 'c'], -1], ['van', vs, 1]].forEach(([k, l, s]) => l.forEach((v, i) => { const [x, z] = SP[i], b = rig.block(k, v, dst.x + s * x, dst.z + z - 2), q = m.station({ html: `<span style="color:${k === 'on' ? INK : PINK}">${v}</span>`, cls: 'item', color: k === 'on' ? '#b9aede' : '#ffb3cf', y: 2.7 }, dst.x + s * x, dst.z + z, i); q.b = b; Sx.push(q); }));
      await Promise.all([st.back(), m.say([T.free, T.free2])]);
      for (let n = 0; n < 2; n++) {
        const cur = {}; thaw(); while (!cur.on || !cur.van) { const s = await m.step(() => Sx, { quick: true, stop: true, bot: l => l.find(q => !cur[q.b.k] && !q.armed) }); s.armed = true; if (cur[s.b.k] === s.b) continue; C.halt(); const old = cur[s.b.k]; cur[s.b.k] = s.b; if (old) quiet(old.move(old.hx, 0, old.hz, 400, 2)); await rig.lift(s.b); }
        C.freeze(true); const w = cur.on.v + cur.van.v, real = DICT.includes(w); if (real) { const l = m.label(tag(w), { x: rig.X, y: 5, z: rig.fz }, { far: 300, ref: 22, max: 1.1 }), say = quiet(m.say([w, S.got(w)])); got = await born(rig, [cur.on, cur.van], w, dst.x - 9.4 + n * 2.6, dst.z - 7); await say; l.remove(); } else await m.say(lv === 3 ? T.strange : [SND[cur.on.v], cur.van.v, T.strange]);
        await Promise.all(['on', 'van'].map(k => cur[k].move(cur[k].hx, 0, cur[k].hz, 400, 2))); if (!n && real) await m.say(T.more);
      }
      void got; Sx.forEach(s => { s.b.remove(); s.kill(); }); m.unstage();
    }
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const made = [...new Set([...SET1, ...SET2].flatMap(l => l.slice(0, 3)).concat(SET3.flatMap(q => q.s.slice(0, 2)), FOLK[2], WISH[1], WISH[2]))];
    return [...new Set([...Object.values(T), ...Object.values(WHY), ...Object.values(TEN), ...Object.values(RID), ...Object.values(SND), ...Object.keys(TONE), ...DICT, ...DICT.map(S.got), ...made.flatMap(w => [S.build(w), S.second(van(w))]), ...['ba', 'ma', 'ca'].map(S.first), ...DECODE3.map(l => S.second(van(l[0]))), ...Object.keys(ONS).map(S.pickOn), ...SET3.map(q => q.bad)])];
  };

  C.mission({ id: 'c_build', kid: 'bum', area: 'tv', skill: 'tv.van', thay: 'ch_build', title: 'Cần cẩu gọi chữ', icon: '🧩', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines, quai: imp });
})();


// Nhiệm vụ "Giờ tan học ở Nhà Trẻ Chữ" (c_caps, thay bài Chữ Hoa Chữ Thường): Bum làm người giữ trẻ. Mẹ là chữ hoa cao to, con là chữ thường bé xíu.
// Dắt từng bé về đúng mẹ, trả mũ, râu mà bạn quái Tò Te lấy nghịch, cùng mẹ Đ đi khu khác đón con (Tò Te trốn trong đám bé, giả làm chữ d),
// ghép tên riêng lên băng rôn, rồi cả đàn chữ con nối đuôi nhau đi trên phím đàn là nét chữ hoa khổng lồ đầu tên bé.
(function () {
  const C = G.CITY, PI = Math.PI, hyp = Math.hypot, INK = '#2b2140', up = s => s.toLocaleUpperCase('vi'), low = s => s.toLocaleLowerCase('vi');
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- kho chữ và lời giảng, lấy nguyên văn của bài cũ
  const LOW = ['a', 'ă', 'â', 'b', 'đ', 'e', 'ê', 'm', 'o', 'ô', 'ơ', 'u', 'ư'], POOL = [...LOW, 'd'];
  const NAME = { a: 'a', 'ă': 'á', 'â': 'ớ', b: 'bờ', d: 'dờ', 'đ': 'đờ', e: 'e', 'ê': 'ê', m: 'mờ', o: 'o', 'ô': 'ô', 'ơ': 'ơ', u: 'u', 'ư': 'ư' };
  const BASE = { 'ă': 'a', 'â': 'a', 'ê': 'e', 'ô': 'o', 'ơ': 'o', 'ư': 'u', 'đ': 'd' }, KIND = { 'ă': 'trang', 'â': 'nhon', 'ê': 'nhon', 'ô': 'nhon', 'ơ': 'rau', 'ư': 'rau', 'đ': 'gach' };
  const MK = { 'ă': 'mũ trăng khuyết', 'â': 'mũ nhọn', 'ê': 'mũ nhọn', 'ô': 'mũ nhọn', 'ơ': 'râu', 'ư': 'râu', 'đ': 'gạch ngang' };
  const FEAT = {
    a: 'Chữ a không đội mũ.', 'ă': 'Chữ á đội mũ trăng khuyết.', 'â': 'Chữ ớ đội mũ nhọn.',
    b: 'Chữ bờ có nét thẳng và cái bụng tròn.', d: 'Chữ dờ không có gạch ngang.', 'đ': 'Chữ đờ có gạch ngang.',
    e: 'Chữ e không đội mũ.', 'ê': 'Chữ ê đội mũ nhọn.', m: 'Chữ mờ có hai cái cầu nhỏ.',
    o: 'Chữ o tròn xoe, không có mũ, không có râu.', 'ô': 'Chữ ô đội mũ nhọn.', 'ơ': 'Chữ ơ có râu.',
    u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.',
  };
  const S = {
    q: x => `Chữ ${NAME[x]} hoa đi với chữ thường nào?`, hoa: x => `Đây là chữ ${NAME[x]} hoa.`, thuong: x => `Đây là chữ ${NAME[x]} thường.`, chon: y => `Con chọn chữ ${NAME[y]}.`, can: x => `Bây giờ mình cần chữ ${NAME[x]}.`,
    doi: x => MK[x] ? `Chữ ${NAME[x]} hoa có ${MK[x]}, nên chữ thường cũng có ${MK[x]}.` : `Chữ ${NAME[x]} hoa và chữ ${NAME[x]} thường cùng một tên.`,
    qBan: f => `Tên bạn ${f} viết thế nào cho đúng?`, ghepBan: f => `Con ghép tên bạn ${f} lên băng rôn nhé.`,
  };
  const DO = { trang: 'Đây là cái mũ trăng khuyết.', nhon: 'Đây là cái mũ nhọn.', rau: 'Đây là cái râu.', gach: 'Đây là nét gạch ngang.' };
  const T = {
    intro: 'Chữ Hoa Chữ Thường! Mỗi chữ có một bạn chữ hoa to, và một bạn chữ thường nhỏ.', dua: 'Con đưa từng bé về với mẹ nhé.', du: 'Nhà nào cũng đủ mẹ, đủ con rồi!',
    te: 'Hi hi! Tớ là Tò Te. Tớ lấy hết mũ, râu rồi!', tra: 'Con nhìn mẹ, rồi trả đồ cho đúng bé nhé.', vui: 'Ha ha! Trò này vui quá!',
    mat: 'Các bé nhà cô chạy đi chơi mất rồi!', don: 'Con đón hết các bé giống mẹ nhé.', gia: 'Hi hi! Chữ dờ này là tớ giả đó!', veTruong: 'Mình dắt cả nhà về trường nhé.',
    nham: 'Có bé đang đứng nhầm mẹ.', tim: 'Con tìm hết các bé đứng nhầm nhé.', dungMe: 'Nhà này đúng mẹ đúng con, mình tìm chỗ khác.', saiMe: 'Đúng rồi, bé này đứng nhầm mẹ!',
    nan: 'Con nặn một bé giống cô này nhé.', nan2: 'Con chọn thân chữ, rồi thêm mũ, râu hoặc gạch ngang.', day: 'Ô! Chữ mở mắt, đứng dậy kìa!',
    ten: 'Tên riêng của người phải viết hoa chữ cái đầu.', ghep: 'Con ghép tên con lên băng rôn nhé.', qMinh: 'Tên của con viết thế nào cho đúng?', luat: 'Tên riêng viết hoa chữ cái đầu.', dau: 'Chữ đầu tiên phải là chữ hoa.', chi: 'Chỉ chữ đầu tiên viết hoa thôi.', hai: 'Tiếng nào trong tên cũng viết hoa chữ đầu.', trai: 'Con xếp từng chữ từ trái sang phải nhé.', dep: 'Chữ đầu tiên viết hoa, đẹp lắm!',
    net: 'Con dắt các bé đi theo nét chữ hoa đầu tên con nhé.', cham: 'Con đứng vào chấm bắt đầu nhé.', sao: 'Con đi theo ngôi sao nhé.', tiep: 'Nét tiếp theo bắt đầu ở đâu?', xong: 'Con viết chữ hoa đẹp quá!',
  };
  const DI = { library: 'Mình tới Thư Viện đón bạn nhé.', museum: 'Mình tới Nhà Khủng Long đón bạn nhé.' };
  const HINT = {
    luat: 'Nét đi từ trên xuống, từ trái sang phải.', doc: 'Nét thẳng đi từ trên xuống dưới.', ngang: 'Nét ngang đi từ trái sang phải.', ngangTren: 'Nét ngang trên cùng viết trước.', trai: 'Con viết từ phía trên, bên trái trước.', dinh: 'Nét cong tròn bắt đầu từ trên đỉnh.', cong: 'Nét cong này bắt đầu từ phía trên.',
    nhon: 'Cái mũ đi từ trái, lên đỉnh, rồi sang phải.', rau: 'Cái râu nằm phía trên, bên phải.', nang: 'Dấu nặng nằm ở dưới chữ.', huyen: 'Dấu huyền đi từ trái, xuống bên phải.', hoi: 'Dấu hỏi bắt đầu từ phía trên.',
  };
  const WHY = { cuoi: 'Chấm này là chỗ kết thúc của nét.', duoi: 'Chấm này ở tận phía dưới.', sau: 'Nét ở chấm này viết sau con ạ.', dauSau: 'Viết xong thân chữ rồi mới thêm dấu.', than: 'Chỗ này là thân chữ, con viết xong rồi.' };

  // ---------- nét chữ, khung 100 x 100, y đi xuống; mỗi nét là dãy điểm đúng chiều viết
  const arc = (cx, cy, rx, ry, a, b) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / 15)); return range(n + 1).map(i => { const t = (a + (b - a) * i / n) * PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; }); };
  const st = (p, h, m) => ({ p, h, m }), O1 = () => arc(50, 50, 43, 50, -90, -450);
  const HOA = {
    A: () => [st([[50, 0], [8, 100]], 'luat'), st([[50, 0], [92, 100]], 'luat'), st([[24, 63], [76, 63]], 'ngang')],
    B: () => [st([[14, 0], [14, 100]], 'doc'), st([[14, 0], [48, 0], ...arc(50, 24, 27, 24, -75, 90), [14, 48], [52, 48], ...arc(54, 74, 33, 26, -75, 90), [14, 100]], 'cong')],
    C: () => [st(arc(52, 50, 45, 50, -38, -322), 'cong')], D: () => [st([[14, 0], [14, 100]], 'doc'), st([[14, 0], [42, 0], ...arc(42, 50, 46, 50, -75, 90), [14, 100]], 'cong')],
    E: () => [st([[14, 0], [14, 100]], 'doc'), st([[14, 0], [86, 0]], 'ngangTren'), st([[14, 50], [76, 50]], 'ngang'), st([[14, 100], [86, 100]], 'ngang')],
    F: () => [st([[16, 0], [16, 100]], 'doc'), st([[16, 0], [86, 0]], 'ngangTren'), st([[16, 50], [74, 50]], 'ngang')],
    G: () => [st(arc(50, 50, 43, 50, -40, -328), 'cong'), st([[54, 56], [90, 56], [90, 82]], 'ngang')],
    H: () => [st([[10, 0], [10, 100]], 'trai'), st([[90, 0], [90, 100]], 'doc'), st([[10, 50], [90, 50]], 'ngang')], I: () => [st([[50, 0], [50, 100]], 'doc')], J: () => [st([[68, 0], [68, 70], ...arc(42, 70, 26, 30, 0, 170)], 'doc')],
    K: () => [st([[14, 0], [14, 100]], 'doc'), st([[84, 0], [14, 57]], 'luat'), st([[37, 39], [88, 100]], 'luat')], L: () => [st([[16, 0], [16, 100], [84, 100]], 'luat')],
    M: () => [st([[8, 0], [8, 100]], 'trai'), st([[8, 0], [50, 70], [92, 0], [92, 100]], 'trai')], N: () => [st([[12, 0], [12, 100]], 'trai'), st([[12, 0], [88, 100], [88, 0]], 'trai')],
    O: () => [st(O1(), 'dinh')], P: () => [st([[16, 0], [16, 100]], 'doc'), st([[16, 0], [54, 0], ...arc(56, 28, 28, 28, -75, 90), [16, 56]], 'cong')], Q: () => [st(O1(), 'dinh'), st([[60, 72], [94, 104]], 'luat')],
    R: () => [st([[16, 0], [16, 100]], 'doc'), st([[16, 0], [54, 0], ...arc(56, 26, 28, 26, -75, 90), [16, 52]], 'cong'), st([[46, 52], [86, 100]], 'luat')],
    S: () => [st([...arc(50, 26, 33, 26, -35, -270), ...arc(50, 76, 35, 24, -90, 145)], 'cong')], T: () => [st([[50, 0], [50, 100]], 'doc'), st([[10, 0], [90, 0]], 'ngang')],
    U: () => [st([[14, 0], [14, 62], ...arc(50, 62, 36, 38, 180, 0), [86, 0]], 'trai')], V: () => [st([[8, 0], [50, 100], [92, 0]], 'trai')], W: () => [st([[2, 0], [26, 100], [50, 20], [74, 100], [98, 0]], 'trai')],
    X: () => [st([[12, 0], [88, 100]], 'trai'), st([[88, 0], [12, 100]], 'luat')], Y: () => [st([[10, 0], [50, 50]], 'trai'), st([[90, 0], [50, 50], [50, 100]], 'luat')], Z: () => [st([[12, 0], [88, 0], [12, 100], [88, 100]], 'trai')],
  };
  const bow = (x, y, k) => [...arc(x, y, 12 * k, 10 * k, -165, 60), [x, y + 20 * k]], wavy = (x, y) => [[x - 24, y + 5], [x - 14, y - 6], [x - 3, y - 2], [x + 6, y + 5], [x + 16, y + 6], [x + 25, y - 6]];
  // chữ hoa bất kỳ trong bảng chữ cái tiếng Việt, kể cả có dấu thanh (Á, Ế, Ỷ): thân trước, mũ hoặc râu, rồi dấu thanh
  const SIGN = { '\u0301': 'sac', '\u0300': 'huyen', '\u0309': 'hoi', '\u0303': 'nga', '\u0323': 'nang' };
  const net = ch => {
    if (ch === 'Đ') return [...HOA.D(), st([[-6, 50], [40, 50]], 'ngang', 'gach')]; const d = [...ch.normalize('NFD')], f = HOA[d[0]]; if (!f) return null; const r = f(), top = d.includes('\u0302') || d.includes('\u0306') ? -40 : 0;
    if (d.includes('\u0306')) r.push(st(arc(50, -26, 23, 14, 180, 0), 'luat', 'trang')); if (d.includes('\u0302')) r.push(st([[22, -13], [50, -38], [78, -13]], 'nhon', 'nhon'));
    if (d.includes('\u031b')) r.push(st(d[0] === 'O' ? [[98, -20], [108, -9], [103, 5], [82, 16]] : [[103, -22], [113, -11], [107, 2], [88, 10]], 'rau', 'rau'));
    for (const s of d) { const k = SIGN[s]; if (k === 'sac') r.push(st([[66, top - 38], [44, top - 14]], 'luat', k)); if (k === 'huyen') r.push(st([[34, top - 38], [58, top - 14]], 'huyen', k)); if (k === 'hoi') r.push(st(bow(50, top - 32, 1), 'hoi', k)); if (k === 'nga') r.push(st(wavy(50, top - 24), 'luat', k)); if (k === 'nang') r.push({ ...st([[50, 122], [50.5, 122]], 'nang', k), cham: 1 }); }
    return r;
  };
  const bung = () => arc(46, 70, 28, 29, -30, -390), THAN = {
    a: () => [bung(), [[76, 42], [76, 100]]], d: () => [bung(), [[76, 0], [76, 100]]], b: () => [[[24, 0], [24, 100]], arc(54, 70, 28, 29, 210, -150)], e: () => [[[22, 71], [80, 71], ...arc(51, 70, 29, 29, -8, -312)]], o: () => [arc(50, 70, 31, 29, -90, -450)],
    m: () => [[[8, 42], [8, 100]], [[8, 64], ...arc(29, 62, 21, 20, 180, 360), [50, 100]], [[50, 64], ...arc(71, 62, 21, 20, 180, 360), [92, 100]]], u: () => [[[22, 42], [22, 74], ...arc(49, 74, 27, 25, 180, 0)], [[76, 42], [76, 100]]],
  };
  const DAU = { trang: () => arc(49, 14, 23, 14, 180, 0), nhon: () => [[24, 28], [49, 6], [74, 28]], rau: b => (b === 'u' ? [[92, 18], [101, 29], [96, 41], [78, 48]] : [[90, 22], [100, 32], [95, 44], [74, 51]]), gach: b => (b === 'd' ? [[52, 18], [98, 18]] : [[26, 18], [72, 18]]) };
  const MAT = { A: [[31, 45], [69, 45]], B: [[22, 0], [48, 0]], D: [[22, 0], [48, 0]], E: [[28, 0], [58, 0]], M: [[8, 8], [92, 8]], O: [[35, 3], [65, 3]], U: [[14, 12], [86, 12]], a: [[33, 45], [57, 44]], d: [[33, 45], [57, 44]], b: [[44, 44], [67, 46]], e: [[38, 44], [64, 44]], m: [[29, 43], [71, 43]], o: [[38, 42], [62, 42]], u: [[22, 50], [76, 50]] };
  const CHAN = { A: [8, 92], M: [8, 92], m: [8, 92], a: [38, 76], d: [38, 76], b: [24, 60], e: [38, 64], u: [38, 76], E: [22, 72], B: [20, 58], D: [20, 52] };

  // ---------- hình khối: ống tròn chạy theo nét
  const ong = (p, ps, R, c, X, Y) => {
    const T3 = window.THREE, K = 8, cut = [[ps[0]]]; for (let i = 1; i < ps.length; i++) { if (hyp(ps[i][0] - ps[i - 1][0], ps[i][1] - ps[i - 1][1]) < .01) continue; cut[cut.length - 1].push(ps[i]); if (i < ps.length - 1) { const a = Math.atan2(ps[i][1] - ps[i - 1][1], ps[i][0] - ps[i - 1][0]), b = Math.atan2(ps[i + 1][1] - ps[i][1], ps[i + 1][0] - ps[i][0]); if (Math.abs(((b - a + PI * 3) % (2 * PI)) - PI) > .7) cut.push([ps[i]]); } }
    for (const s of cut) {
      const pt = s.map(([x, y]) => [X(x), Y(y)]), P = [], N = [], I = []; for (const e of [pt[0], pt[pt.length - 1]]) p.ball(e[0], e[1], 0, R, c, { seg: 8, flat: 1 }); if (pt.length < 2) continue;
      pt.forEach(([x, y], i) => { const a = pt[Math.max(0, i - 1)], b = pt[Math.min(pt.length - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; for (let k = 0; k < K; k++) { const t = k / K * 2 * PI, u = Math.cos(t), v = Math.sin(t); P.push(x + nx * u * R, y + ny * u * R, v * R); N.push(nx * u, ny * u, v); if (i) { const o = (i - 1) * K, k2 = (k + 1) % K; I.push(o + k, o + k2, o + K + k, o + k2, o + K + k2, o + K + k); } } });
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 });
    }
  };
  // một chữ biết đi. ch: chữ; h: cao của 100 đơn vị; o.bo: thiếu mũ, râu; o.dau: thay bằng dấu khác; o.dat: chữ đất nặn, chưa có mắt
  const chu = (ch, h, c, o = {}) => p => {
    const q = h / 100, hoa = ch !== low(ch), leg = o.dat ? .1 : h * (hoa ? .13 : .16), X = x => (x - 50) * q, Y = y => (100 - y) * q + leg + h * .06, b = hoa ? up(BASE[low(ch)] || low(ch)) : BASE[ch] || ch, R = h * (hoa ? .092 : .1), mc = o.mc || '#ffd23f';
    const body = hoa ? net(ch).filter(s => !s.m).map(s => s.p) : THAN[b](), k = o.dau === undefined ? (o.bo ? null : KIND[low(ch)]) : o.dau;
    body.forEach(s => ong(p, s, R, c, X, Y)); if (k) { const s = hoa ? net(ch).find(s => s.m).p : DAU[k](b); p.at(0, 0, k === 'gach' ? R * .75 : 0, 0, () => ong(p, s, R * .92, mc, X, Y)); }
    if (o.dat) return; const e = h * (hoa ? .062 : .075); for (const [x, y] of MAT[b]) { p.ball(X(x), Y(y), R * .75, e, '#ffffff', { seg: 9, flat: 1 }); p.ball(X(x), Y(y) - e * .08, R * .75 + e * .66, e * .55, INK, { seg: 8, flat: 1 }); p.ball(X(x) + e * .2, Y(y) + e * .2, R * .75 + e * 1.12, e * .17, '#ffffff', { seg: 5, flat: 1 }); }
    for (const x of CHAN[b] || [38, 62]) p.part(X(x), leg + R * .3, 0, g => { g.cyl(0, -leg - R * .3, 0, h * .03, leg + R * .3, INK, { seg: 6, flat: 1 }); g.soft(0, -leg - R * .3, h * .035, h * .1, h * .065, h * .17, hoa ? '#e8343f' : '#3a7bd5', { b: h * .025 }); });
  };
  const doVat = (k, s = 1.9) => p => { const f = { trang: DAU.trang(), nhon: DAU.nhon(), rau: DAU.rau('o'), gach: DAU.gach('d') }[k], xs = f.map(a => a[0]), ys = f.map(a => a[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, by = Math.max(...ys); ong(p, f, s * .12, '#ffd23f', x => (x - cx) * s / 60, y => (by - y) * s / 60 + s * .12); };
  // bạn quái Tò Te: bụng tròn và cái đuôi dựng đứng nên trông y hệt chữ d
  const TIM = '#8d5fe0', tote = p => {
    p.ball(-.2, 1.1, 0, .92, TIM, { seg: 14, sz: .85 }); p.ball(-.2, .92, .42, .58, '#cdb4ff', { seg: 10, sz: .7 }); for (let i = 0; i < 9; i++) { const a = i * .7; p.cone(-.2 + Math.cos(a) * .8, 1.1 + Math.sin(a) * .8, -.1, .2, .38, TIM, { seg: 5, rz: a - PI / 2 }); }
    for (const s of [-1, 1]) { p.cone(-.2 + s * .42, 1.78, 0, .16, .5, '#ffd23f', { seg: 7, rz: -s * .35 }); p.ball(-.2 + s * .32, 1.45, .66, .25, '#ffffff', { seg: 10 }); p.ball(-.2 + s * .3, 1.42, .86, .13, INK, { seg: 8 }); p.ball(-.2 + s * .62, 1.12, .62, .12, '#ff9fb2', { seg: 7, sz: .5 }); }
    p.ball(-.2, 1.02, .76, .26, '#7a2b4a', { seg: 9, sy: .6, sz: .4 }); p.box(-.3, 1.04, .84, .12, .12, .06, '#ffffff'); p.box(-.12, 1.04, .84, .12, .12, .06, '#ffffff');
    ong(p, [[62, 100], [84, 96], [90, 70], [90, 10], [96, 0]], .17, TIM, x => (x - 50) * .026, y => (100 - y) * .026 + .3); p.ball(1.24, 2.95, 0, .28, '#ffd23f', { seg: 8 });
    for (const s of [-1, 1]) p.part(-.2 + s * .4, .4, 0, g => { g.cyl(0, -.4, 0, .1, .4, '#6b43b8', { seg: 6 }); g.soft(0, -.4, .12, .42, .22, .56, '#6b43b8', { b: .09 }); });
  };
  // hình Tò Te gọn cho khung đặt cạnh sân (chân ở gốc, dưới 900 tam giác)
  const quai = p => {
    p.at(-.2, 0, 0, 0, () => {
      p.ball(0, 1.05, 0, .84, TIM, { seg: 10, sz: .85 }); p.ball(0, .86, .4, .5, '#cdb4ff', { seg: 7, sz: .7 }); for (let i = 0; i < 7; i++) { const a = -.35 + i * .64; p.cone(Math.cos(a) * .76, 1.05 + Math.sin(a) * .76, -.1, .19, .36, TIM, { seg: 4, rz: a - PI / 2 }); }
      for (const s of [-1, 1]) { p.cone(s * .36, 1.64, .1, .13, .42, '#ffd23f', { seg: 5, rz: -s * .35 }); p.ball(s * .28, 1.36, .6, .23, '#ffffff', { seg: 7 }); p.ball(s * .25, 1.33, .79, .11, INK, { seg: 5 }); p.cyl(s * .36, 0, 0, .1, .45, '#6b43b8', { seg: 5 }); p.box(s * .36, 0, .1, .4, .2, .54, '#6b43b8'); }
      p.ball(0, .95, .72, .24, '#7a2b4a', { seg: 7, sy: .6, sz: .4 }); p.box(-.08, .97, .8, .11, .11, .05, '#ffffff'); p.box(.08, .97, .8, .11, .11, .05, '#ffffff');
      const D = [[.35, .42], [.98, .5], [1.16, 1], [1.16, 1.98]]; D.slice(1).forEach(([x, y], i) => { const [a, b] = D[i], l = hyp(x - a, y - b); p.cyl(a, b, 0, .15, l, TIM, { seg: 6, rz: -Math.atan2(x - a, y - b) }); p.ball(x, y, 0, .15, TIM, { seg: 5 }); }); p.ball(1.16, 2.14, 0, .24, '#ffd23f', { seg: 7 });
    });
  };
  const saoB = p => { p.ball(0, .8, 0, .5, '#ffd23f', { seg: 10 }); for (let i = 0; i < 5; i++) { const a = PI / 2 + i * PI * .4; p.cone(Math.cos(a) * .36, .8 + Math.sin(a) * .36, 0, .3, .62, '#ffd23f', { seg: 5, rz: a - PI / 2 }); } for (const s of [-1, 1]) { p.ball(s * .17, .88, .42, .12, INK, { seg: 7 }); } };
  const chan = p => { p.disc(0, 0, 1.35, INK, .22, { seg: 20 }); p.disc(0, 0, 1.18, '#ff8fab', .25, { seg: 20 }); for (const s of [-1, 1]) { p.ball(s * .36, .27, .05, .27, '#ffffff', { seg: 9, sy: .15, sz: 1.7, flat: 1 }); p.ball(s * .38, .27, -.6, .15, '#ffffff', { seg: 7, sy: .2, flat: 1 }); } };

  // ---------- tên riêng: tiếng nào cũng viết hoa chữ đầu
  const coHoa = s => up(s) !== low(s), chuan = n => { const t = String(n || '').trim().replace(/\s+/g, ' '); return t && coHoa(t[0]) ? t : ''; }, cap = s => up(s[0]) + low(s.slice(1)), viet = n => n.split(' ').map(cap).join(' ');
  // mảnh ghép: chữ đầu và phần còn lại của từng tiếng (tối đa hai tiếng rời, tiếng sau nữa gắn sẵn)
  const manh = n => {
    const w = viet(n).split(' '), out = []; w.slice(0, 2).forEach((s, i) => { out.push({ t: s[0], dau: 1, i }); const r = s.slice(1) + (i === 1 && w.length > 2 ? ' ' + w.slice(2).join(' ') : ''); if (r) out.push({ t: r, i }); });
    let ps = out; if (new Set(ps.map(a => a.t)).size < ps.length || ps.length < 2) { const s = viet(n); ps = [{ t: s[0], dau: 1, i: 0 }]; if (s.length > 1) ps.push({ t: s.slice(1), i: 0 }); } ps.forEach((a, k) => { a.pos = k; a.cach = k > 0 && a.dau; }); return ps;
  };
  const saiTen = n => { const r = viet(n), l = low(n), hai = r.includes(' '), x = hai ? [l, cap(n), up(n)] : [l, l.length > 1 ? l.slice(0, -1) + up(l.slice(-1)) : '', l.length > 2 ? up(n) : '', l.length > 2 ? up(l.slice(0, 2)) + l.slice(2) : '']; return [...new Set(x)].filter(s => s && s !== r); };

  // chữ bé phải đọc: phông Roboto, dấu tiếng Việt vẽ rõ
  const PHONG = 'font-family:Roboto,Arial,sans-serif;font-weight:700', bien = s => `<svg viewBox="0 0 740 128"><text x="370" y="95" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" fill="#e8343f" font-size="${Math.min(92, Math.round(1050 / Math.max(1, s.length)))}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
  const MAU = ['#f0584a', '#2f8fe0', '#2f9e4a', '#c558c9', '#159e94', '#e0457b', '#7a5fd8'], BE = ['#ff7f6b', '#4aa9ee', '#5dbb4c', '#f58ab8', '#c97ad6', '#33b3a6'], CV = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#a57bf0'];

  async function steps(m, lv) {
    const P = C.player, W = C.W, B = C.blocks.school, ax = B.x, az = B.z + 8, tele = C.auto && C.auto !== 'walk', h = chuan(m.h) || 'Bum', f = chuan(G.state.friendName) || 'Miu'; let uid = 0;
    const loose = () => { while (P.frozen) C.freeze(false); };

    // ===== diễn viên chữ: tự chạy lon ton, luôn quay mặt về máy quay (để d không thành b)
    const A = [], fam = []; let line = [], trail = [], cam = 0, t0 = C.now;
    const dung = a => { if (a.p) a.p.remove(); a.p = m.prop(a.ve || chu(a.ch, a.h, a.c, a), a.x, 0, a.z, { sr: a.h * .32 }); a.legs = a.p.g.children.slice(-2); return a; };
    const nguoi = (ch, o) => { const a = { ch, h: 2.5, c: one(BE), x: ax, z: az, tx: null, ph: Math.random() * 6, joy: 0, no: 0, ...o }; A.push(a); return dung(a); };
    const me = (x, o) => nguoi(up(x), { h: 3.4, me: 1, c: MAU[uid++ % MAU.length], ...o }), con = (x, o) => nguoi(x, { c: BE[uid++ % BE.length], ...o });
    const bo = a => { const i = A.indexOf(a); if (i >= 0) A.splice(i, 1); line = line.filter(b => b !== a); a.p.remove(); }, toi = (a, x, z) => { line = line.filter(b => b !== a); a.ref = null; a.tx = x; a.tz = z; return a; }, dat = (a, x, z) => { toi(a, x, z); a.x = x; a.z = z; return a; };
    const theo = (a, ref, dx, dz) => { line = line.filter(b => b !== a); a.ref = ref; a.dx = dx; a.dz = dz; return a; }, mung = (a, s = 1.6) => { a.joy = C.now + s; }, lac = a => { a.no = C.now + .8; };
    const vao = async l => {            // cả nhà vào trường nghỉ; đợi vào hết rồi mới sang câu sau, để không ai đi ngang sân
      l.forEach((a, i) => { setTimeout(() => { if (A.includes(a)) { toi(a, B.x + (i % 3 - 1) * .8, B.z - 4.4); a.ve_nha = 1; } }, i * 110); }); for (let k = 0; k < 40 && l.some(a => A.includes(a)); k++) await m.nap(100);
    };
    const kf = now => {
      const dt = Math.min(.1, Math.max(0, now - t0)); t0 = now; const L = trail[trail.length - 1]; if (!L || hyp(L.x - P.x, L.z - P.z) > .3) { if (L && hyp(L.x - P.x, L.z - P.z) > 7) trail = []; if (!trail.length) for (let i = 30; i > 0; i--) trail.push({ x: P.x - Math.sin(P.yaw) * i * .6, z: P.z - Math.cos(P.yaw) * i * .6 }); trail.push({ x: P.x, z: P.z }); if (trail.length > 160) trail.shift(); }
      let d = P.car ? 3.4 : 1.1, ti = trail.length - 1, seen = 0; for (const a of line) { d += a.me ? 1.9 : 1; while (ti > 0 && seen < d) { seen += hyp(trail[ti].x - trail[ti - 1].x, trail[ti].z - trail[ti - 1].z); ti--; } a.tx = trail[ti].x - (a.lech && P.v < 1 ? 1.7 : 0); a.tz = trail[ti].z; d += a.me ? 1.7 : .9; }
      if (cam && P.held && P.held.children[0]) P.held.children[0].rotation.y = Math.atan2(C.cam.position.x - P.x, C.cam.position.z - P.z) - P.yaw;            // đồ đang đội luôn quay mặt ra cho bé thấy hình
      for (const a of [...A]) {
        if (a.ref) { const s = W.pads.find(s => s.o.uid === a.ref); if (s) { a.tx = s.x + a.dx; a.tz = s.z + a.dz; } }
        const ex = a.tx == null ? 0 : a.tx - a.x, ez = a.tx == null ? 0 : a.tz - a.z, e = hyp(ex, ez), go = e > .12, v = tele ? 90 : Math.min(16, Math.max(a.ve_nha ? 10 : 3, e * 3.2)); if (go) { const u = Math.min(1, v * dt / e); a.x += ex * u; a.z += ez * u; if (e > 40 && line.includes(a)) { a.x = a.tx; a.z = a.tz; } } else if (a.ve_nha) { bo(a); continue; }
        const g = a.p.g, w = now * (a.me ? 9 : 13) + a.ph, joy = a.joy > now; g.position.set(a.x, .14 + (a.y || 0) + (joy ? Math.abs(Math.sin(now * 8 + a.ph)) * .7 : go ? Math.abs(Math.sin(w)) * (a.me ? .12 : .22) : 0), a.z);
        const cx = C.cam.position.x - a.x, cz2 = C.cam.position.z - a.z; g.rotation.order = 'YXZ'; g.rotation.set(-Math.max(0, Math.atan2(C.cam.position.y - 2, hyp(cx, cz2)) - .42) * .9, Math.atan2(cx, cz2), a.no > now ? Math.sin(now * 32) * .16 : go ? Math.sin(w) * .07 : Math.sin(now * 2 + a.ph) * .025); const q = 1 + (go || joy ? 0 : Math.sin(now * 3.2 + a.ph) * .018); g.scale.set(1 / q, q, 1); a.legs.forEach((l, i) => { l.rotation.x = go ? Math.sin(w) * (i ? .8 : -.8) : 0; });
      }
    };
    W.ticks.add(kf); m.clean(() => { W.ticks.delete(kf); A.length = 0; line = []; });
    // xếp hàng bé theo sau thay cho đội trên đầu
    const c0 = m.carry; m.carry = o => { cam = o && o.do ? 1 : 0; if (o && o.kid) { c0(o); C.hold(null); line = [o.kid]; o.kid.ref = null; o.kid.lech = 1; mung(o.kid, .8); G.sfx('pop'); return null; } if (o && o.do) { const r = c0({ ...o, build: doVat(o.do) }); return r; } return c0(o); };
    const tim = (ref, y = 1) => { const a = A.find(a => a.ref === ref && a.me); return a && { x: a.x, z: a.z, y }; }, sao = (x, y, z) => range(6).forEach(i => { const t = m.prop(p => p.ball(0, 0, 0, .2, CV[i], { seg: 7, flat: 1 }), x, y, z, { shadow: false }), a = i * 1.05; t.move(x + Math.cos(a) * 1.9, y + 1 + Math.sin(a) * 1.2, z + .3, 520).then(() => t.remove()).catch(() => {}); });

    // ===== cổng nhà trẻ: tấm băng rôn đổi chữ được
    m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 8.8, 0, 0, .22, 8.6, '#ff8fab', { seg: 9 }); for (let i = 0; i < 4; i++) p.cyl(s * 8.8, 1 + i * 2, 0, .235, .7, '#ffffff', { seg: 9 }); p.ball(s * 8.8, 8.8, 0, .42, '#ffd23f', { seg: 9 }); } p.box(0, 8.1, 0, 17.6, .16, .16, '#ff8fab'); for (let i = 0; i < 17; i++) p.cone(-8 + i, 8.1, .05, .3, .6, CV[i % 6], { seg: 3, rx: PI }); }, ax, 0, B.z + .5, { shadow: false });
    let bang = null; const rong = s => { if (bang) bang.remove(); bang = m.prop(p => { p.box(0, -.12, -.12, 11.3, 2.14, .1, '#ff8fab'); p.box(0, 0, -.07, 11, 1.9, .1, '#fff6d6', { flat: 1 }); if (s.trim()) p.sign(0, 0, 0, bien(s), { w: 11, h: 1.9 }); }, ax, 5.55, B.z + .5, { shadow: false }); }; rong('NHÀ TRẺ CHỮ');
    const SH = { y: 3.1, dist: 21, pitch: .42 };

    // ===== A. dắt từng bé về với mẹ
    async function donCon(xs, them) {
      const bins = xs.map(x => ({ id: x, uid: 'm' + ++uid, y: 1.7 })), wt = [[-9.8, -.2], [9.6, 0], [-9.4, 4.8], [9.8, 4.6]], all = [...xs, ...them], ms = xs.map((x, i) => theo(me(x, { x: ax + (i - 1) * 6.6, z: az - 4.8 }), bins[i].uid, 0, -1.5)), dem = {};
      const items = all.map((x, i) => ({ bin: x, kid: toi(con(x, { x: ax + (i % 2 ? 9 : -9), z: az + 1 }), ax + wt[i][0], az + wt[i][1]) }));
      await m.sort({ key: 'don-' + xs.map(x => KEY[x]).join(''), label: `Dắt con ${all.join(', ')} về với mẹ ${xs.map(up).join(', ')}`, at: 'school', gap: 6.8, shot: SH, bins, items, ask: again => m.say(lv === 1 && !again ? [T.intro, T.dua] : T.dua), show: lv === 1 ? it => S.thuong(it.bin) : null,
        explain: (it, b) => { lac(ms[xs.indexOf(b.id)]); return [S.hoa(b.id), FEAT[it.bin], S.doi(it.bin)]; }, brief: it => S.doi(it.bin),
        placed: async it => { const i = xs.indexOf(it.bin), n = dem[it.bin] = (dem[it.bin] || 0) + 1, k = it.kid; theo(k, bins[i].uid, n > 1 ? -2.4 : 2.4, -.9); await m.nap(450); k.c = ms[i].c; dung(k); mung(k); mung(ms[i]); sao(k.x, 2.4, k.z); await m.nap(500); }, after: () => { A.forEach(a => mung(a, 2)); return T.du; } });
      fam.push(...xs); await vao([...ms, ...items.map(i => i.kid)]);
    }

    // ===== B. Tò Te lấy mũ, râu: mẹ đội gì thì con đội nấy
    async function traDo(xs) {
      const bins = xs.map(x => ({ id: x, uid: 'n' + ++uid, y: 1.7 })), ms = xs.map((x, i) => theo(me(x, { x: ax + (i - 1) * 7, z: az - 4.8 }), bins[i].uid, -1.15, -1.5)), ks = xs.map((x, i) => theo(con(x, { bo: 1, x: ax + (i - 1) * 7 + 2, z: az - 4 }), bins[i].uid, 1.75, -1));
      const dien = async (loi, s) => { const te = nguoi('d', { ve: tote, h: 2.6, x: ax + 13, z: az + 2 }); C.freeze(true); C.shot({ x: ax + 5, z: az, y: 1.9, yaw: 0, dist: 13, pitch: .3 }); toi(te, ax + 5, az + .6); await m.nap(700); mung(te, s); await m.say(loi, 'tote'); toi(te, ax + 16, az + 5).ve_nha = 1; await m.nap(500); C.shot(null); loose(); };            // Tò Te chỉ ra sân lúc chuyển đoạn, đang hỏi thì chạy đi
      await dien(T.te, 2);
      await m.sort({ key: 'do-' + xs.map(x => KEY[x]).join(''), label: `Trả mũ, râu, gạch ngang: ${xs.map(up).join(', ')}`, at: 'school', gap: 7, shot: SH, bins, items: xs.map(x => ({ bin: x, do: KIND[x] })), ask: T.tra, show: lv === 1 ? it => DO[it.do] : null,
        explain: (it, b) => { lac(ks[xs.indexOf(b.id)]); return [S.doi(b.id), DO[it.do]]; }, brief: it => S.doi(it.bin),
        placed: async it => { const i = xs.indexOf(it.bin), k = ks[i]; k.bo = 0; k.c = ms[i].c; dung(k); mung(k); mung(ms[i]); sao(k.x, 2.6, k.z); await m.nap(700); }, after: () => { A.forEach(a => mung(a, 4)); } });
      await dien(T.vui, 2.5); fam.push(...xs); await vao([...ms, ...ks]);
    }

    // ===== C. cùng mẹ Đ sang khu khác đón con; Tò Te giả làm chữ d
    async function diDon(id) {
      const Z = C.blocks[id], zx = Z.x, zz = Z.z + 8, L = lv === 1 ? ['đ', 'đ', 'd', 'o', 'm'] : lv === 2 ? ['đ', 'đ', 'd', 'b', 'a'] : ['đ', 'đ', 'đ', 'd', 'd', 'b', 'a'], sp = some([[-9, -3.6], [-4.5, -1.4], [0, -2.6], [4.5, -1.4], [9, -3.6], [-7.5, 2.7], [7.5, 2.7]], L.length).map(([x, z]) => ({ x: zx + x, z: zz + z })), mau = some(BE, L.length > 6 ? 6 : L.length);
      const md = me('đ', { x: ax + 13, z: az - 2 }); C.freeze(true); C.shot({ x: ax, z: az - 3, y: 2.6, yaw: 0, dist: 14, pitch: .3 }); toi(md, ax + 1.5, az - 3.4); if (hyp(P.x - ax, P.z - az) > 5) C.tp(ax - 2, az - .5); await m.nap(600); await m.say([S.hoa('đ'), T.mat], 'me'); C.shot(null); loose(); line = [md];
      const its = L.map((x, i) => ({ x, ok: x === 'đ', uid: 'k' + ++uid, y: 1.2 })); its.forEach((it, i) => { it.a = theo(con(x_(it), { x: zx + (i - 3) * 2, z: zz - 1, c: mau[i % mau.length] }), it.uid, 0, 0); }); const dq = its.find(i => i.x === 'd');
      await m.go(id, { say: DI[id], icon: '🧒' }); toi(md, zx, zz - 7.4); let n = 0;
      await m.collect({ key: 'dd-d', label: 'Đ hoa đi với đ, không phải d', at: id, spots: sp, shot: { x: zx, z: zz - 1.4, y: 1.8, yaw: 0, dist: 23, pitch: .55 }, items: its, ask: again => m.say([S.q('đ'), ...(again ? [] : [T.don])], 'me'),
        explain: it => { lac(it.a); return m.say([S.chon(it.x), FEAT[it.x], S.doi('đ')], 'me'); }, brief: () => m.say(S.doi('đ'), 'me'), found: async it => { n++; toi(it.a, zx + (n % 2 ? 2.7 : -2.7) * (n > 2 ? 1.8 : 1), zz - 6.6); it.a.c = md.c; dung(it.a); mung(it.a); mung(md); G.sfx('star'); await m.nap(250); } });
      // chữ d nhấp nháy rồi hiện nguyên hình
      C.freeze(true); const d = dq.a; toi(d, d.x, d.z); C.shot({ x: d.x, z: d.z, y: 1.7, yaw: 0, dist: 11, pitch: .3 }); lac(d); await m.nap(900); d.ve = tote; d.h = 2.6; dung(d); sao(d.x, 1.8, d.z); mung(d, 3); G.sfx('pop'); await m.say(T.gia, 'tote'); C.shot(null); loose();
      line = [md, ...its.filter(i => i.ok).map(i => i.a), d, ...its.filter(i => !i.ok && i !== dq).map(i => i.a)]; await m.go('school', { say: T.veTruong, icon: '🏫' }); fam.push('đ'); await vao([...line]);
    }
    const x_ = it => it.x;

    // ===== D. ghép tên riêng lên băng rôn
    async function ghepTen(n, minh) {
      const ps = manh(n), co = new Set(ps.map(a => a.t)), nh = [{ t: low(ps[0].t), nho: 1 }]; if (lv > 1) { const r = ps.find(a => !a.dau); if (r) nh.push({ t: up(r.t), to: 1 }); } const items = [...ps, ...nh.filter(a => !co.has(a.t))].map(a => ({ ...a, html: `<span style="${PHONG};font-size:${a.t.length > 3 ? 50 : 66}px">${a.t.replace(/</g, '&lt;')}</span>` })), k = items.length;
      rong(' '); let s = '';
      await m.order({ key: minh ? 'ten-minh' : 'ten-ban', label: minh ? 'Ghép tên của con, viết hoa chữ đầu' : 'Ghép tên bạn, viết hoa chữ đầu', at: 'school', gap: k > 5 ? 4.4 : 5, shot: { ...SH, y: 3.3, dist: k > 5 ? 25 : 21 }, items, ask: again => m.say(again ? (minh ? T.ghep : S.ghepBan(n)) : [T.ten, minh ? T.ghep : S.ghepBan(n)]),
        explain: (o, i) => (o.to ? [T.chi, T.luat] : o.nho || (i === 0 && !o.dau) ? [T.dau, T.luat] : T.trai), placed: async (o, i) => { s += (o.cach ? ' ' : '') + o.t; rong(s); sao(ax, 6.4, B.z + 1); await m.nap(350); }, after: T.dep });
    }
    async function chonTen(n, minh) {
      const r = viet(n), sz = r.length > 6 ? 44 : 60, X = saiTen(n), t = [low(n), ...some(X.filter(s => s !== low(n)), 1)]; rong(' ');
      let v = null, kv = null; if (!minh) { v = C.villager({ kind: 'kid', top: '#ffd23f', bottom: '#3a7bd5', hat: 'cap', hatColor: '#3fb557', seed: 1, s: 1.15 }); v.g.position.set(ax, .14, az - 6.4); C.scene.add(v.g); kv = t => v.pose('wave', t); W.ticks.add(kv); m.clean(() => { W.ticks.delete(kv); C.scene.remove(v.g); }); }
      await m.choose({ key: minh ? 'ten-minh' : 'ten-ban', label: minh ? 'Viết hoa chữ đầu tên của con' : 'Viết hoa chữ đầu tên bạn', at: 'school', gap: r.length > 6 ? 8 : 7, shot: SH, options: [{ t: r, ok: true }, ...t.map(t => ({ t }))].map(o => ({ ...o, html: `<span style="${PHONG};font-size:${sz}px">${o.t.replace(/</g, '&lt;')}</span>` })), ask: again => m.say([...(again ? [] : [T.ten]), minh ? T.qMinh : S.qBan(n)]),
        explain: o => [o.t[0] !== r[0] ? T.dau : r.includes(' ') && o.t !== up(r) ? T.hai : T.chi, T.luat], brief: T.luat, after: async () => { rong(r); sao(ax, 6.4, B.z + 1); await m.nap(700); } }); if (v) { W.ticks.delete(kv); C.scene.remove(v.g); }
    }

    // ===== E (mức 3). tìm bé đứng nhầm mẹ
    async function timNham() {
      const g3 = one([['a', 'ă', 'â'], ['o', 'ô', 'ơ'], ['đ', 'd', 'b']]), dung2 = some([['e', 'ê'], ['u', 'ư'], ['m'], g3.includes('b') ? ['a'] : ['b'], g3.includes('o') ? ['a'] : ['ô']].map(one), 2), sai = G.shuffle(g3), xs = G.shuffle([...sai.map((x, i) => ({ x, be: sai[(i + 1) % 3] })), ...dung2.map(x => ({ x, be: x }))]), sp = [[-8.9, -5.2], [-.2, -5.2], [8.3, -5.2], [-4.4, 2.8], [4, 2.8]].map(([x, z]) => ({ x: ax + x, z: az + z }));
      const its = xs.map((o, i) => { const u = 'p' + ++uid; return { ...o, ok: o.x !== o.be, uid: u, y: 1.4, m: theo(me(o.x, { h: 2.7, x: sp[i].x, z: sp[i].z }), u, -.95, -.5), k: theo(con(o.be, { h: 2.1, x: sp[i].x, z: sp[i].z }), u, 1.35, 0) }; });
      await m.collect({ key: 'nham-' + g3.map(x => KEY[x]).join(''), label: `Tìm bé đứng nhầm mẹ: ${sai.map(up).join(', ')}`, at: 'school', spots: sp, shot: { x: ax, z: az - .6, y: 1.8, yaw: 0, dist: 23, pitch: .58 }, items: its, ask: [T.nham, T.tim], explain: it => { mung(it.m, 1); mung(it.k, 1); return [T.dungMe, S.doi(it.x)]; }, found: async it => { lac(it.k); lac(it.m); if (!it.n) await m.say(T.saiMe); } });
      C.freeze(true); C.shot({ x: ax, z: az - .6, y: 1.8, yaw: 0, dist: 23, pitch: .58 }); for (const it of its.filter(i => i.ok)) { const q = its.find(i => i.x === it.be); toi(it.k, q.m.x + 2.3, q.m.z + .5); it.k.c = q.m.c; dung(it.k); } await m.nap(900); its.forEach(i => { mung(i.k, 2); mung(i.m, 2); }); await m.say(T.du); C.shot(null); loose(); fam.push(...LOW.filter(x => xs.some(o => o.x === x))); await vao(its.flatMap(i => [i.m, i.k]));
    }

    // ===== F (mức 3). nặn một bé bằng đất: chọn thân, rồi chọn mũ, râu, gạch
    async function nanBe() {
      const x = one(['ă', 'â', 'ê', 'ô', 'ơ', 'ư', 'đ'].filter(y => !fam.includes(y))), th = G.shuffle([BASE[x], ...some({ a: ['o', 'd', 'u'], e: ['o', 'a'], o: ['a', 'e', 'u'], u: ['a', 'o'], d: ['b', 'a'] }[BASE[x]], 2)]), ds = G.shuffle([KIND[x], ...some(['trang', 'nhon', 'rau', 'gach'].filter(k => k !== KIND[x]), 2)]), D = '#d08a5a';
      const mm = me(x, { x: ax, z: az - 6.6 }); let t = null, d = null, be = null, nha = []; const ban = m.prop(p => { p.cyl(0, 0, 0, 1.5, .5, '#8a5a34', { seg: 18 }); p.cyl(0, .5, 0, 1.7, .14, '#c98a4b', { seg: 18 }); }, ax, 0, az - 2.4);
      const ve = () => { if (be) be.remove(); be = null; if (!t && !d) return; be = m.prop(t ? chu(t, 2.3, D, { dau: d, mc: '#fff1dc', dat: 1 }) : doVat(d, 1.5), ax, .62, az - 2.3, { shadow: false }); be.g.rotation.x = -.12; };
      let pT = [], pD = []; const L = [[-5.4, -2.8], [-10, -2.8], [-7.7, 1.8]], R = [[5.4, -2.8], [10, -2.8], [7.7, 1.8]];
      await m.make({ key: 'nan-' + KEY[x], label: `Nặn chữ ${x} cho mẹ ${up(x)}`, at: 'school', okAt: [9.8, 6.2], shot: { z: -.8, y: 2, dist: 23, pitch: .5 },
        build: a => { pT = th.map((b, i) => Object.assign(a.pad(...L[i], '', () => { t = b; ve(); }, { y: 1.2, color: '#ffe9a8', build: p => p.at(0, .2, -.2, 0, () => chu(b, 1.9, D, { dat: 1, dau: null })(p)) }), { b })); pD = ds.map((k, i) => Object.assign(a.pad(...R[i], '', () => { d = k; ve(); }, { y: 1.2, color: '#cdb4ff', build: p => p.at(0, .55, -.2, 0, () => doVat(k, 1.7)(p)) }), { k })); },
        next: () => (t !== BASE[x] ? pT.find(p => p.b === BASE[x]) : d !== KIND[x] ? pD.find(p => p.k === KIND[x]) : null), check: () => (!t || !d ? 'thieu' : t !== BASE[x] ? 'than' : d !== KIND[x] ? 'dau' : true), reset: () => { t = d = null; ve(); }, wrong: () => { t = th.find(b => b !== BASE[x]); d = KIND[x]; ve(); }, solve: async fast => { t = BASE[x]; ve(); if (!fast) await m.nap(900); d = KIND[x]; ve(); if (!fast) await m.nap(600); },
        ask: again => m.say(again ? T.nan2 : [T.nan, T.nan2]), explain: r => { lac(mm); return r === 'than' ? [S.thuong(t), S.can(x)] : r === 'dau' ? S.doi(x) : [S.hoa(x), T.nan2]; }, brief: () => S.doi(x),
        after: async () => { be.remove(); be = null; const k = con(x, { x: ax, z: az - 2.3, c: mm.c }); k.y = .5; mung(k, 2.5); mung(mm, 2.5); sao(ax, 2.4, az - 2); G.sfx('star'); await m.say(T.day); k.y = 0; toi(k, ax + 2.4, az - 5.6); ban.remove(); nha = [mm, k]; fam.push(x); } });
      await vao(nha);
    }

    // ===== G. cả đàn nối đuôi đi trên phím đàn hình chữ hoa đầu tên bé
    async function diNet() {
      const ch = net(up(h[0])) ? up(h[0]) : 'B', ss = net(ch), all = ss.flatMap(s => s.p), x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1])), K = .1 * Math.min(1, 108 / (y1 - y0), 112 / (x1 - x0 || 1)), cz = az - .9, wx = x => ax + (x - (x0 + x1) / 2) * K, wz = y => cz + 5 + (y - y1) * K;
      m.track({ key: 'net-' + (KEY[low(ch)] || 'chu'), label: `Đi đúng nét chữ hoa ${ch}` }); const shot = { x: ax, z: cz + .8, y: 0, yaw: 0, dist: 21.5, pitch: 1.02 }; await m.stage({ at: 'school', shot }, { n: 3 }); C.pal.spot = { x: ax + 9.6, z: az + 4 }; const home = { x: ax, z: cz + 7.2 }, back = () => (tele ? (C.tp(home.x, home.z), m.nap(20)) : m.walk(home.x, home.z));
      const doan = some([...new Set(fam)].filter(x => x !== 'đ'), 3).concat('đ').map((x, i) => con(x, { h: 1.9, x: ax - 9 + i * 1.6, z: az + 6 })); const xep = () => { doan.forEach(a => { a.ref = null; }); line = [...doan]; }, doi = () => doan.forEach((a, i) => toi(a, ax - 9.6, cz + 2.4 + i * 1.8)); doi();            // đang hỏi thì đàn chữ con đứng đợi bên trái, không che chấm
      const dense = (ps, d) => { const r = [ps[0]]; for (let i = 1; i < ps.length; i++) { const [a, b] = ps[i - 1], [x, y] = ps[i], n = Math.max(1, Math.ceil(hyp(x - a, y - b) / d)); for (let j = 1; j <= n; j++) r.push([a + (x - a) * j / n, b + (y - b) * j / n]); } return r; }, world = ps => dense(ps, .4 / K).map(([x, y]) => ({ x: wx(x), z: wz(y) }));
      const bo2 = [], phim = (w, on) => { const g = m.prop(p => w.forEach((a, i) => { const b = w[Math.min(w.length - 1, i + 1)], c = w[Math.max(0, i - 1)]; p.box(a.x - ax, .12, a.z - cz, on ? 1.62 : 1.5, on ? .2 : .1, .3, on ? CV[Math.floor(i / 2) % 6] : i % 2 ? '#ffffff' : '#ece6f7', { ry: Math.atan2(b.x - c.x, b.z - c.z), flat: 1 }); }), ax, 0, cz, { shadow: false }); bo2.push(g); return { ...g, set: n => { const o = g.g.children[0]; if (o) o.geometry.setDrawRange(0, n * 36); } }; };
      const nen = w => bo2.push(m.prop(p => w.forEach((a, i) => { if (i % 2 === 0 || i === w.length - 1) p.disc(a.x - ax, a.z - cz, 1.02, '#4a3f73', .12, { seg: 12 }); }), ax, 0, cz, { shadow: false })), cham = w => bo2.push(m.prop(p => w.forEach((a, i) => { if (i % 4 === 0) p.disc(a.x - ax, a.z - cz, .17, '#8a6fd1', .16, { seg: 8 }); }), ax, 0, cz, { shadow: false }));
      const WS = ss.map(s => (s.cham ? [{ x: wx(s.p[0][0]), z: wz(s.p[0][1]) }] : world(s.p))); WS.forEach(w => { if (lv < 3) { nen(w); phim(w); } else cham(w); }); bo2.push(m.label(`<div class="CT-c item"><span style="${PHONG};font-size:104px;line-height:1.1">${ch}</span></div>`, { x: ax - 9.4, y: .5, z: cz + .2 }, { far: 300, ref: 21, max: 1.1 }));
      let wrong = 0, first = true, nt = 0; const lacO = t => { const g = t.pad.g, x = t.x; m.tween(500, u => { g.position.x = x + Math.sin(u * 22) * .35 * (1 - u); }).catch(() => {}); };
      for (let j = 0; j < ss.length; j++) {
        const s = ss[j], w = WS[j], a0 = w[0], e = w[w.length - 1], xa = (x, z) => hyp(x - a0.x, z - a0.z), kin = xa(e.x, e.z) < 2, cand = []; if (s.cham) cand.push({ ...WS[0][WS[0].length - 1], why: 'than' }); else if (!kin) cand.push({ ...e, why: 'cuoi' }); else cand.push({ ...w[Math.floor(w.length / 2)], why: 'duoi' });
        ss.slice(j + 1).forEach((q, i) => cand.push({ ...WS[j + 1 + i][0], why: q.m ? 'dauSau' : 'sau' })); if (s.m) cand.push({ ...WS[0][WS[0].length - 1], why: 'than' }); const bad = []; for (const q of cand) if (xa(q.x, q.z) >= 4.4 && bad.every(b => hyp(b.x - q.x, b.z - q.z) >= 4.4) && bad.length < (lv === 1 ? 1 : 2)) bad.push(q);
        const D = G.shuffle([{ ...a0, ok: true }, ...bad]).map((q, i) => { const t = m.station({ pad: false, build: chan, ok: !!q.ok, why: q.why, y: .5 }, q.x, q.z, i); t.r = 1.5; return t; }), live = () => D, right = D.find(t => t.o.ok); D.forEach(t => { t.armed = hyp(P.x - t.x, P.z - t.z) < t.r; });
        const ask = () => m.say(first ? [T.net, T.cham] : T.tiep), tai = v => { const b = C.el.querySelector('.CT-ear'); if (!b) return; b.hidden = !v; b.onclick = v ? async () => { if (P.frozen) return; try { C.freeze(true); await ask(); loose(); } catch (x) { } } : null; };
        doi(); const chay = async (ms, cao = .5) => { const sh = m.prop(saoB, a0.x, 0, a0.z, { shadow: false }); await m.tween(ms, u => { const a = w[Math.min(w.length - 1, Math.floor(u * w.length))]; sh.g.position.set(a.x, cao, a.z); }); sh.remove(); };            // ngôi sao chạy mẫu cả nét
        if (first) { await Promise.all([back(), ask()]); D.forEach(t => { t.armed = false; }); } else if (j === 1) { C.freeze(true); await ask(); } if (lv === 1 && !s.cham) { if (!P.frozen) C.freeze(true); await chay(1900); } loose(); tai(true); let tries = 0, guided = false;
        for (;;) {
          const t = await m.step(live, { bot: l => (C.auto === 'wrong' && tries < 2 && j === 0 && l.find(q => !q.o.ok && !q.armed)) || right, nag: () => ask().catch(() => {}) });
          if (t === right) break; t.armed = true; t.tried = true; if (guided) { lacO(t); G.sfx('wrong'); continue; } tries++; wrong++; tai(false); C.freeze(true); lacO(t); await m.oops();
          await m.say(WHY[t.o.why]); const run = chay(2600); run.catch(() => {}); await m.say(HINT[s.h]); await run; await back(); D.forEach(q => { q.armed = false; });
          if (tries > 1) { guided = true; right.cls('glow', true); C.trailTo(right); await m.say(m.T.glow); } else await m.say(m.T.reask); loose(); tai(true);
        }
        C.trailTo(null); tai(false); G.sfx('star'); D.forEach(t => t.kill()); if (lv === 3 && !s.cham) { nen(w); phim(w); }
        if (s.cham) bo2.push(m.prop(p => p.disc(0, 0, 1.1, CV[0], .3, { seg: 20 }), a0.x, 0, a0.z, { shadow: false })); else { xep(); const on = phim(w, 1); on.set(1); const loi = first ? m.say(T.sao) : null; if (loi) loi.catch(() => {}); nt = await diTheo(w, on, nt); if (loi) await loi; } first = false; G.sfx('pop');
      }
      C.freeze(true); doan.forEach(a => mung(a, 2)); await m.good(); m.score(wrong === 0); bo2.forEach(b => b.remove()); return { ch, doan };
    }
    const NOTE = [262, 294, 330, 392, 440, 523, 587, 659];
    function diTheo(w, on, nt) {
      const way = [], last = w.length - 1; let acc = 0; for (let i = 1; i < last; i++) { const a = Math.atan2(w[i].x - w[i - 1].x, w[i].z - w[i - 1].z), b = Math.atan2(w[i + 1].x - w[i].x, w[i + 1].z - w[i].z); acc += Math.abs(((b - a + PI * 3) % (2 * PI)) - PI); if (acc > .8) { way.push(i); acc = 0; } } way.push(last);
      const sb = m.prop(saoB, w[0].x, 0, w[0].z, { sr: .5 }); let i = 0, wi = 0, di = 0, t1 = C.now, idle = C.now, nag = 0; let ve = false; const lac2 = () => hyp(P.x - w[i].x, P.z - w[i].z) > 2, goal = () => (lac2() ? w[i] : w[way[wi]]), go = () => { ve = lac2(); C.walkTo(goal().x, goal().z, { near: .3 }); };            // bé đi lạc khỏi nét: ngôi sao quay lại chỗ đang dở, về tới nơi thì đi tiếp
      W.taps = [{ get x() { return goal().x; }, get z() { return goal().z; }, h: .8, px: 110, fn: () => { G.sfx('tap'); go(); } }]; C.trailTo(null);
      return m.guard(new Promise(res => {
        const stop = () => { W.ticks.delete(k); res(); }, k = now => {
          const dt = Math.min(.1, Math.max(0, now - t1)); t1 = now; if (tele) { const a = w[Math.min(last, i + 2)]; P.x = a.x; P.z = a.z; } else if (C.auto && !P.path) go();
          const was = i; while (i < last && hyp(P.x - w[i + 1].x, P.z - w[i + 1].z) < 1.35) i++; if (i !== was) { on.set(i + 1); idle = now; if ((i >> 1) !== (was >> 1)) { nt++; if (G.BK && G.BK.note && !G.MUTE) G.BK.note(NOTE[[0, 2, 4, 5, 4, 2, 1, 3, 5, 7, 5, 3][nt % 12]], .3, 'triangle', .16); } }
          const w0 = wi; while (wi < way.length - 1 && i >= way[wi] - 2) wi++; if (wi !== w0 && nag) C.trailTo(goal()); const xa2 = lac2(); if (ve && !xa2) { ve = false; go(); } di = xa2 ? i : Math.min(way[wi], di + dt * 26); const a = w[Math.floor(di)]; sb.g.position.set(a.x, .4 + Math.abs(Math.sin(now * 6)) * .5, a.z); sb.g.rotation.y = Math.sin(now * 3) * .5;
          if (i >= last) return stop(); if (now - idle > 7 && nag < 3 && !G.isSpeaking()) { nag++; idle = now; C.trailTo(goal()); m.say(T.sao).catch(() => {}); }
        }; W.ticks.add(k); m.clean(stop);
      })).then(() => { W.taps = null; C.trailTo(null); sb.remove(); C.halt(); return nt; });
    }

    // ===== kết: chữ hoa đứng dậy dưới băng rôn, mẹ con ra mừng, bóng bay
    async function ket({ ch, doan }) {
      line = []; const xs = doan.map(a => a.ch), px = [-9.4, -5.6, 5.6, 9.4]; rong(viet(h)); C.shot({ x: ax, z: az - 3.4, y: 3.5, yaw: 0, dist: 19, pitch: .24 }); C.pal.spot = { x: ax + 3, z: az + .8 }; await (tele ? C.tp(ax, az + 1) : m.walk(ax, az + 1)); P.yaw = 0;
      const mm = xs.map((x, i) => me(x, { h: 2.9, x: ax + px[i], z: az - 5 })); doan.forEach((a, i) => toi(a, ax + [-7.6, -3.8, 3.8, 7.6][i], az - 2.8)); const te = nguoi('d', { ve: tote, h: 2.6, x: ax - 11, z: az - 1 }); toi(te, ax - 3.8, az + .6);
      const ss = net(ch), ys = ss.flatMap(s => s.p.map(p => p[1])), xs2 = ss.flatMap(s => s.p.map(p => p[0])), H = 4.4 / Math.max(100, Math.max(...ys) - Math.min(...ys)), yb = Math.max(...ys), xc = (Math.min(...xs2) + Math.max(...xs2)) / 2, big = m.prop(p => { p.cyl(0, 0, 0, 2.5, .34, '#ffd23f', { seg: 24 }); p.cyl(0, .34, 0, 2.2, .12, '#fffaf0', { seg: 24 }); ss.forEach((s, i) => (s.cham ? p.ball(0, .46 + H * 9, 0, H * 11, CV[0], { seg: 10 }) : ong(p, s.p, H * 9.5, CV[[0, 4, 3, 5, 1][i % 5]], x => (x - xc) * H, y => (yb - y) * H + .46 + H * 9.5))); }, ax, 0, az - 5.4);
      G.sfx('win'); const loi = m.say(T.xong); loi.catch(() => {}); await m.tween(1100, u => { big.g.scale.setScalar(Math.max(.05, u)); big.g.rotation.y = (1 - u) * 7; }); big.g.rotation.y = 0; A.forEach(a => mung(a, 9)); P.anim = 'cheer';
      range(12).forEach(i => { const x = ax - 10 + i * 1.82, b = m.prop(p => { p.ball(0, 1.2, 0, .55, CV[i % 6], { seg: 10, sy: 1.15 }); p.cone(0, .45, 0, .14, .2, CV[i % 6], { seg: 6 }); p.cyl(0, -.5, 0, .02, 1, '#ffffff', { seg: 4 }); }, x, .6, az - 6.6 + (i % 3), { shadow: false }); b.move(x + (i % 2 ? 1 : -1), 13 + (i % 4), az - 7, 4200 + i * 160).catch(() => {}); });
      await loi; await m.nap(1200); P.anim = 'idle';
    }

    // ---------- các mức
    const noi = one(['library', 'museum']); let r;
    if (lv === 1) {
      const doi = [one(['ă', 'â', 'ê', 'ô']), one(['ơ', 'ư'])]; await donCon(some(['a', 'b', 'e', 'm', 'o', 'u'], 3), []); await traDo(G.shuffle([...doi, 'đ'])); await diDon(noi); await ghepTen(h, true);
    } else if (lv === 2) {
      const [ho, doi] = one([[['a', 'ă', 'â'], ['ô', 'ư', 'đ']], [['o', 'ô', 'ơ'], ['ă', 'â', 'ư']], [['e', 'ê', 'ô'], ['ă', 'â', 'ơ']], [['u', 'ư', 'ơ'], ['ă', 'ê', 'đ']]]); await donCon(G.shuffle(ho), [one(ho)]); await traDo(G.shuffle(doi)); await diDon(noi); await chonTen(f, false); await ghepTen(h, true);
    } else { await timNham(); await nanBe(); await diDon(noi); await ghepTen(f, false); await chonTen(h, true); }
    r = await diNet(); await ket(r);
  }
  const KEY = { a: 'a', 'ă': 'aw', 'â': 'aa', b: 'b', d: 'd', 'đ': 'dd', e: 'e', 'ê': 'ee', m: 'm', o: 'o', 'ô': 'oo', 'ơ': 'ow', u: 'u', 'ư': 'uw' };

  C.mission({
    id: 'c_caps', thay: 'ch_caps', kid: 'bum', area: 'tv', skill: 'tv.hoa', title: 'Giờ tan học ở Nhà Trẻ Chữ', icon: '🔠', giver: 'nschool', levels: 3, total: [5, 6, 6], net, quai,
    story: h => [`${h} ơi, tan học rồi! Các mẹ chữ hoa tới đón con.`, 'Con làm người giữ trẻ giúp thầy nhé?'], end: 'Con biết chữ hoa, chữ thường rồi! Giỏi quá!', steps,
    lines: () => { const f = chuan(G.state.friendName) || 'Miu'; return [...new Set([...Object.values(T), ...Object.values(DO), ...Object.values(DI), ...Object.values(HINT), ...Object.values(WHY), S.q('đ'), S.qBan(f), S.ghepBan(f), ...POOL.flatMap(x => [S.hoa(x), S.thuong(x), S.chon(x), FEAT[x]]), ...LOW.map(S.doi), ...Object.keys(MK).map(S.can)])]; },
  });
})();


// Nhiệm vụ "Tiệm mũ cho chữ" (thay bài Rừng Thẻ Chữ): Mây Nghịch thổi bay mũ nhọn, mũ trăng khuyết và cái râu của các bạn chữ.
// Bé nghe tiếng rồi đội đúng món cho đúng bạn, mang đồ về nhà của chữ, lái xe đi nhặt mũ, dẫn đoàn chữ diễu hành, cuối cùng tặng Mây một chiếc mũ
(function () {
  const C = G.CITY, P = C.player, PI = Math.PI, INK = '#2b2140', one = l => l[Math.floor(Math.random() * l.length)];

  // ---------- kho tiếng và cách giảng của trò cũ
  const WORDS = {
    e: 'bé mèo mẹ chè xe kẹo kéo kem đèn tre', 'ê': 'bê dế ghế lê dê nến đêm bếp lều khế', 'ă': 'khăn trăng mắt bắp cặp tắm răng rắn chăn bắt',
    'â': 'cân sâu gấu mây cây chân nấm dâu cầu sấm', 'ư': 'cưa sữa mưa dừa ngựa cửa lửa trứng rừng gừng',
  };
  const VOW = Object.keys(WORDS), TEN = { e: 'e', 'ê': 'ê', 'ă': 'á', 'â': 'ớ', 'ư': 'ư' }, PAIRS = { ee: ['e', 'ê'], aa: ['ă', 'â'], au: ['â', 'ư'] };
  for (const v of VOW) WORDS[v] = WORDS[v].split(' ');
  const CLUE = { e: 'Chữ e không có mũ.', 'ê': 'Chữ ê có cái mũ nhọn.', 'ă': 'Chữ á có mũ hình trăng khuyết.', 'â': 'Chữ ớ có mũ nhọn.', 'ư': 'Chữ ư có cái râu.' };
  const ONS = ['tr', 'ch', 'kh', 'gh', 'ng', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'r', 's', 't', 'x'];
  const ON = { tr: 'trờ', ch: 'chờ', kh: 'khờ', gh: 'gờ', ng: 'ngờ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', g: 'gờ', h: 'hờ', k: 'cờ', l: 'lờ', m: 'mờ', n: 'nờ', r: 'rờ', s: 'sờ', t: 'tờ', x: 'xờ' };
  const tach = w => { const o = ONS.find(x => w.startsWith(x)); return [ON[o], w.slice(o.length)]; };                       // "bê" -> bờ, ê
  const bo = ch => ch.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');                 // bỏ dấu thanh, giữ mũ và râu
  const thanh = w => bo(w) !== w, kho2 = (v, w) => v === 'â' && /[uy]$/.test(w);                                             // âu, ây khó nghe ra chữ ớ
  const S = {
    tieng: w => `Tiếng ${w}.`, co: (w, v) => `Tiếng ${w} có chữ ${TEN[v]}.`, dung: (w, v) => `Đúng rồi, tiếng ${w} có chữ ${TEN[v]}.`,
    hoi: (p, w) => `Tiếng ${w}. Tiếng ${w} có chữ ${TEN[PAIRS[p][0]]} hay chữ ${TEN[PAIRS[p][1]]}?`, can: v => `Con nhặt hết những thứ chữ ${TEN[v]} cần nhé.`,
  };
  const T = {
    may1: 'Hi hi! Tớ là Mây Nghịch. Tớ thổi mũ bay này!', viec: 'Con đội mũ cho bạn chữ, hoặc để đầu trần nhé.',
    gi: 'Bạn chữ này cần gì?', hai: 'Con chọn bạn chữ, rồi chọn mũ hoặc đầu trần nhé.', nhamBan: 'Tiếng này là của bạn chữ khác.', chuaBan: 'Con chưa chọn bạn chữ nào.',
    thanh: 'Dấu thanh không phải là mũ đâu con.', la: 'Không có chữ nào đội như thế đâu.',
    nha: 'Con mang đồ về đúng nhà của bạn chữ nhé.', xe: 'Mây Nghịch bay sang trường rồi! Con lên xe đuổi theo nhé!',
    nao: 'Tiếng này có chữ nào?', nham: 'Một bạn chữ đội nhầm mũ. Con tìm bạn đó nhé.', dungMu: 'Bạn này đội đúng rồi.', doi: 'Con đổi mũ cho bạn ấy nhé.',
    loi: 'Ôi, cậu giỏi quá! Tớ xin lỗi, tớ chỉ muốn có bạn chơi cùng thôi.', doan: 'Các bạn chữ diễu hành theo con về thư viện nào!',
    xin: 'Tớ tên là Mây. Tớ cũng muốn có mũ!', mayNao: 'Con chọn mũ cho chữ có trong tên Mây nhé.', cam: 'Oa, mũ nhọn đẹp quá! Mình làm bạn nhé!',
  };
  // món đội đầu; sac, hoi là dấu thanh, chỉ để thử mắt
  const MU = {
    nhon: { col: '#ff3d7f', nhat: 'Con nhặt hết mũ nhọn nhé.', la: 'Đây là mũ nhọn.' }, trang: { col: '#ff9500', nhat: 'Con nhặt hết mũ trăng khuyết nhé.', la: 'Đây là mũ trăng khuyết.' },
    rau: { col: '#12a56b', nhat: 'Con nhặt hết cái râu nhé.', la: 'Đây là cái râu.' }, sac: { col: '#7a7390', la: 'Dấu sắc.' }, hoi: { col: '#7a7390', la: 'Dấu hỏi.' },
  };
  const CHU = { e: ['e', null], 'ê': ['e', 'nhon'], 'ă': ['a', 'trang'], 'â': ['a', 'nhon'], 'ư': ['u', 'rau'] };          // chữ = thân + món đội đầu
  const thanhChu = (than, mu) => VOW.find(v => CHU[v][0] === than && CHU[v][1] === mu);
  const giang = (w, v) => [...tach(w), S.co(w, v), CLUE[v]];
  const story = h => [`${h} ơi, mũ của các bạn chữ bay mất rồi!`, 'Con làm thợ mũ giúp bà nhé?'], end = 'Cám ơn thợ mũ! Bạn chữ nào cũng xinh rồi.';

  // ---------- nét chữ 3D: ống tròn có viền mực, đứng quanh gốc, mặt quay về nam
  const ong = {}, tube = (id, pts, r) => ong[id + r] || (ong[id + r] = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(a[0], a[1], 0)), false, 'catmullrom', .5), Math.min(26, pts.length * 3), r, 8, false));
  const net = (p, id, pts, r, col, x = 0, y = 0, z = 0, s = 1) => {
    for (const [k, c, dz] of [[r + .1, INK, -.16], [r, col, 0]]) { p.raw(tube(id, pts, k), x, y, z + dz * s, s, s, s, c, { flat: 1 }); for (const a of [pts[0], pts[pts.length - 1]]) p.ball(x + a[0] * s, y + a[1] * s, z + dz * s, k * s, c, { seg: 8 }); }
  };
  const cung = (a, b, n = 12, r = 1) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * PI / 180; return [Math.cos(t) * r, Math.sin(t) * r]; });
  const THAN = {
    e: { col: '#ff8a3d', nets: [[[-.9, 0], [0, 0], [1, 0]], cung(0, 312, 14)] },
    a: { col: '#3d9bf0', nets: [cung(0, 360, 14), [[1, 1.05], [1, 0], [1, -1]]] },
    u: { col: '#9a6cf0', nets: [[[-.95, 1.05], [-.95, .2], ...cung(200, 340, 8, .95), [.95, .2], [.95, 1.05]], [[.95, .4], [.95, -.4], [.95, -1]]] },
  };
  const MUNET = { nhon: [[-.72, 0], [-.36, .34], [0, .68], [.36, .34], [.72, 0]], trang: cung(200, 340, 8, .75).map(([x, y]) => [x, y + .75]), rau: [[-.1, -.1], [.28, .02], [.46, .3], [.42, .62]], sac: [[-.3, 0], [0, .35], [.3, .7]], hoi: [[-.28, .72], [0, .92], [.28, .7], [.05, .42], [0, .12]] };
  const mu = (p, k, x = 0, y = 0, z = 0, s = 1, col) => { net(p, 'mu' + k, k === 'nhon' ? MUNET.nhon.filter((_, i) => i % 2 === 0).flatMap((a, i, l) => (i ? [[(a[0] + l[i - 1][0]) / 2, (a[1] + l[i - 1][1]) / 2], a] : [a])) : MUNET[k], .17, col || MU[k].col, x, y, z, s); };
  const CHO = { nhon: [0, 2.98], trang: [0, 2.95], rau: [1.12, 2.42] };                                                      // chỗ đội trên thân chữ
  const than = (p, k, x = 0, y = 0, z = 0, s = 1) => {
    for (const e of [-1, 1]) { p.cyl(x + e * .42 * s, y, z, .12 * s, .5 * s, INK, { seg: 7 }); p.soft(x + e * .42 * s, y, z + .1 * s, .42 * s, .2 * s, .6 * s, '#ff6b57', { b: .09 * s }); }
    THAN[k].nets.forEach((a, i) => net(p, k + i, a, .27, THAN[k].col, x, y + 1.55 * s, z, s));
    const ey = k === 'u' ? 2.38 : 2.62, ex = k === 'u' ? .95 : .3;                                                          // mắt nằm trên nét, không che dáng chữ
    for (const e of [-1, 1]) { p.ball(x + e * ex * s, y + ey * s, z + .24 * s, .17 * s, '#fff', { seg: 8 }); p.ball(x + e * ex * s, y + ey * s, z + .37 * s, .09 * s, INK, { seg: 7 }); }
  };
  const chu = (p, v, x = 0, y = 0, z = 0, s = 1, m = CHU[v][1]) => { than(p, CHU[v][0], x, y, z, s); if (m) mu(p, m, x + CHO[m][0] * s, y + CHO[m][1] * s, z, s); };
  const tran = p => { p.cyl(0, .1, 0, .6, .16, '#8a5a34', { seg: 12 }); p.cyl(0, .2, 0, .14, .5, '#8a5a34', { seg: 7 }); p.ball(0, 1.2, 0, .66, '#d9a566', { seg: 14, sy: 1.12 }); for (const e of [-1, 1]) p.ball(e * .24, 1.3, .6, .09, INK, { seg: 7 }); p.ball(0, 1, .6, .17, '#8a3d2e', { seg: 8, sy: .5, sz: .4 }); };   // cái đầu gỗ để mũ, đang trống: để đầu trần
  // Mây Nghịch: cục mây phồng má thổi phù phù, chân ngắn đi ủng lệch màu; chân ở gốc, cao 2.4
  const quai = p => {
    for (const [x, y, r, g] of [[0, 1.2, .82, 10], [-.72, 1.02, .52, 8], [.72, 1.02, .52, 8], [-.34, 1.72, .5, 8], [.4, 1.8, .55, 8]]) p.ball(x, y, 0, r, '#a99cf0', { seg: g, top: '#f6f3ff' });
    for (const s of [-1, 1]) {
      p.ball(s * .27, 1.5, .68, .23, '#fff', { seg: 7 }); p.ball(s * .27 + .06, 1.52, .86, .11, INK, { seg: 6 }); p.box(s * .29, 1.79 + s * .06, .8, .36, .09, .08, INK, { rz: s < 0 ? -.3 : -.08 });
      p.ball(s * .5, 1.04, .62, .22, '#ff9fc4', { seg: 6, sz: .6 }); p.box(s * .32, .2, 0, .16, .4, .16, INK); p.box(s * .34, 0, .1, .4, .24, .56, s < 0 ? '#ff5d7a' : '#ffc21a');
    }
    p.ball(0, 1.02, .82, .16, '#c7385f', { seg: 6 }); p.cone(.42, 2.2, 0, .16, .32, '#fff', { seg: 5, rz: -.6 });
  };
  const may = p => p.part(0, 0, 0, q => q.at(0, -1.7, 0, 0, quai, 1.4), (g, t) => { g.position.y = Math.sin(t * 2.2) * .18; g.rotation.z = Math.sin(t * 1.4) * .06; });

  // ---------- đồ vật thật, cao chừng 1.6, đứng trên gốc
  const dau = (p, c, tai, mom = '#fff3df') => { p.ball(0, .8, 0, .72, c, { seg: 12 }); for (const s of [-1, 1]) { tai(s); p.ball(s * .27, .92, .64, .09, INK, { seg: 7 }); } p.ball(0, .62, .6, .28, mom, { seg: 9, sy: .75, sz: .6 }); p.ball(0, .72, .78, .09, '#5a3a3a', { seg: 7 }); };
  const DO = {
    'bé': p => { p.ball(0, .8, 0, .72, '#ffdcb8', { seg: 12 }); p.ball(0, 1.5, .2, .14, '#5a3a22', { seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .26, .9, .64, .09, INK, { seg: 7 }); p.ball(s * .45, .65, .55, .13, '#ff9fb2', { seg: 7, sz: .4 }); } p.ball(0, .55, .7, .17, '#6cb8ff', { seg: 8 }); p.ring(0, .5, .86, .13, .04, '#fff', { seg: 10 }); },
    'mèo': p => { dau(p, '#ffb04d', s => p.cone(s * .44, 1.25, .1, .28, .6, '#ffb04d', { seg: 4 })); for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .58, .62 + e * .08, .62, .5, .04, .04, INK, { rz: s * e * .15 }); },
    xe: p => { p.soft(0, .3, 0, 2, .6, 1.1, '#ff4d5e', { b: .15 }); p.soft(-.1, .85, 0, 1.1, .55, .95, '#bfeaff', { b: .15 }); for (const s of [-1, 1]) p.cyl(s * .6, .3, .45, .3, .2, INK, { seg: 12, rx: PI / 2 }); },
    'kẹo': p => { p.ball(0, .8, 0, .55, '#ff4f87', { seg: 12 }); p.ring(0, .8, .3, .33, .07, '#fff', { seg: 14 }); for (const s of [-1, 1]) p.cone(s * 1.05, .8, 0, .42, .6, '#ffa3c4', { seg: 7, rz: s * PI / 2 }); },
    kem: p => { p.cone(0, 1, 0, .48, 1, '#e0a050', { seg: 10, rx: PI }); p.ball(0, 1.15, 0, .52, '#ff9fc4', { seg: 11 }); p.ball(0, 1.65, 0, .4, '#fff3c4', { seg: 10 }); p.ball(0, 2.05, 0, .14, '#f0344b', { seg: 7 }); },
    'kéo': p => { for (const s of [-1, 1]) { p.box(s * .42, .25, s * .06, .22, 1.7, .1, '#b8c4d6', { rz: s * .45 }); p.ring(s * .5, .3, s * .06, .3, .11, '#ff4d5e', { seg: 14 }); } p.ball(0, 1.12, .12, .1, INK, { seg: 7 }); },
    'đèn': p => { p.cyl(0, 0, 0, .5, .15, '#6b5bd2', { seg: 12 }); p.cyl(0, .1, 0, .08, .9, '#6b5bd2', { seg: 7 }); p.cyl(0, .9, 0, .75, .7, '#ffd23f', { r2: .4, seg: 14 }); p.ball(0, .88, 0, .3, '#fff6b8', { seg: 8 }); },
    'bê': p => { dau(p, '#ffffff', s => { p.ball(s * .8, .95, 0, .25, '#7a5236', { seg: 8, sy: .6, sz: .5 }); p.cone(s * .3, 1.4, 0, .1, .28, '#f0cf7a', { seg: 6 }); }, '#ffb3c4'); p.ball(-.34, 1.08, .4, .32, '#7a5236', { seg: 8, sz: .7 }); },
    'lê': p => { p.ball(0, .6, 0, .62, '#c5dc4a', { seg: 12 }); p.ball(0, 1.15, 0, .38, '#c5dc4a', { seg: 10, sy: 1.2 }); p.cyl(0, 1.5, 0, .06, .35, '#6b4a35', { seg: 5 }); p.ball(.28, 1.7, 0, .25, '#4aa84e', { seg: 7, sy: .4 }); },
    'ghế': p => { p.box(0, .65, 0, 1.1, .16, 1, '#e8803d'); p.box(0, .8, -.42, 1.1, 1, .14, '#e8803d'); for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .45, 0, e * .4, .14, .65, .14, '#a8562a'); },
    'nến': p => { p.cyl(0, 0, 0, .55, .15, '#6cb8ff', { seg: 12 }); p.cyl(0, .12, 0, .28, 1, '#fff', { seg: 12 }); p.cyl(0, 1.1, 0, .04, .2, INK, { seg: 5 }); p.ball(0, 1.45, 0, .2, '#ff9500', { seg: 8, sy: 1.6 }); p.ball(0, 1.4, .1, .12, '#ffe45c', { seg: 7, sy: 1.5 }); },
    'lều': p => { p.roof(0, 0, 0, 2, 1.5, 1.4, '#ff8a3d'); p.roof(0, .01, .06, .8, 1, 1.4, '#5a3a22'); },
    'khế': p => { for (let i = 0; i < 5; i++) { const a = PI / 2 + i * PI * .4; p.cone(Math.cos(a) * .22, .9 + Math.sin(a) * .22, 0, .36, .78, '#e8d83a', { seg: 6, rz: a - PI / 2, top: '#9cc93a' }); p.ball(Math.cos(a) * .26, .9 + Math.sin(a) * .26, .34, .06, '#7a5236', { seg: 5 }); } p.ball(0, .9, .06, .36, '#f7ee8c', { seg: 9, sz: .8 }); },
    'trăng': p => { cung(75, 285, 24, .75).forEach(([x, y], i) => p.ball(x + .3, .95 + y, 0, .05 + Math.sin(i / 24 * PI) * .32, '#ffe066', { seg: 9, flat: 1 })); p.ball(-.42, 1.05, .33, .08, INK, { seg: 6 }); p.box(-.3, .72, .33, .2, .06, .05, '#c7385f'); },
    'bắp': p => { p.ball(0, .95, 0, .38, '#ffd23f', { seg: 10, sy: 2.2 }); for (let i = 0; i < 10; i++) p.ball((i % 2 ? .15 : -.15), .4 + i * .12, .33, .09, '#ffb400', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .35, .5, .05, .24, '#5cc54a', { seg: 8, sy: 2.3, rz: -s * .3 }); },
    'răng': p => { p.soft(0, .7, 0, 1.2, .85, .7, '#ffffff', { b: .3 }); for (const s of [-1, 1]) { p.ball(s * .32, .55, 0, .26, '#ffffff', { seg: 8, sy: 2 }); p.ball(s * .22, 1.15, .36, .07, INK, { seg: 6 }); } p.box(0, .92, .36, .26, .06, .05, '#c7385f'); },
    'khăn': p => { p.ring(0, 1.35, 0, .48, .22, '#ff4d5e', { rx: -.55, seg: 16 }); for (const e of [-1, 1]) for (let i = 0; i < 4; i++) p.box(e * (.16 + i * .07), .68 - i * .22, .3, .34, .23, .13, i % 2 ? '#fff' : '#ff4d5e', { rz: e * .28 }); },
    'rắn': p => { for (let i = 0; i < 9; i++) p.ball(-1 + i * .22, .28 + (i > 6 ? (i - 6) * .3 : 0), Math.sin(i * 1.2) * .35, .27, i % 2 ? '#7ed957' : '#2f9e44', { seg: 8 }); p.ball(.85, 1.35, .1, .36, '#2f9e44', { seg: 9 }); for (const s of [-1, 1]) p.ball(.85 + s * .15, 1.45, .4, .08, '#fff', { seg: 6 }); p.box(.85, 1.2, .5, .06, .04, .4, '#f0344b'); },
    'cặp': p => { p.soft(0, 0, 0, 1.3, 1.4, .7, '#3d7be0', { b: .2 }); p.soft(0, .15, .35, .95, .55, .25, '#ffc21a', { b: .1 }); p.box(0, .95, .36, 1.1, .1, .05, '#fff'); p.ring(0, 1.4, 0, .22, .07, INK, { seg: 10 }); },
    'nấm': p => { p.cyl(0, 0, 0, .32, .8, '#fff3df', { seg: 10, r2: .26 }); p.ball(0, .85, 0, .85, '#f0344b', { seg: 12, sy: .65 }); for (const [x, y, z] of [[0, 1.2, .5], [-.5, 1, .5], [.5, 1, .45]]) p.ball(x, y, z, .14, '#fff', { seg: 7 }); },
    'cân': p => { p.soft(0, 0, 0, 1.4, .5, .8, '#12a56b', { b: .12 }); p.cyl(0, .8, .1, .5, .2, '#fff', { seg: 16, rx: PI / 2 }); p.box(.08, .8, .33, .07, .4, .04, '#f0344b', { rz: -.4 }); p.cyl(0, 1.3, 0, .8, .14, '#ffc21a', { seg: 16 }); },
    'sấm': p => { for (const [x, y, r] of [[0, 1.45, .55], [-.55, 1.3, .42], [.55, 1.3, .42]]) p.ball(x, y, 0, r, '#7c86a8', { seg: 9 }); p.box(.12, .72, .1, .3, .62, .16, '#ffd23f', { rz: -.45 }); p.box(-.02, .6, .1, .6, .2, .16, '#ffd23f'); p.box(-.1, .02, .1, .24, .68, .16, '#ffd23f', { rz: -.4 }); },
    'cây': p => { p.cyl(0, 0, 0, .2, .9, '#8a5a34', { seg: 7 }); p.ball(0, 1.35, 0, .7, '#4aa84e', { seg: 9 }); p.ball(.45, 1.1, .1, .42, '#6cc95a', { seg: 8 }); p.ball(-.45, 1.1, .1, .42, '#6cc95a', { seg: 8 }); },
    'dâu': p => { p.cone(0, 1.25, 0, .68, 1.2, '#f0344b', { seg: 12, rx: PI }); p.ball(0, 1.22, 0, .68, '#f0344b', { seg: 12, sy: .4 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .32, 1.5, Math.sin(i * 1.257) * .32, .28, '#4aa84e', { seg: 6, sy: .3 }); for (const [x, y] of [[-.25, 1], [.22, 1.05], [0, .7]]) p.ball(x, y, .5, .05, '#ffe45c', { seg: 5 }); },
    'sâu': p => { for (let i = 0; i < 5; i++) p.ball(-.9 + i * .42, .35 + (i % 2) * .16, 0, .34, i % 2 ? '#9be15d' : '#5cc54a', { seg: 9 }); p.ball(.95, .75, 0, .46, '#9be15d', { seg: 10 }); for (const s of [-1, 1]) { p.ball(.95 + s * .17, .85, .4, .08, INK, { seg: 6 }); p.cyl(.95 + s * .18, 1.1, 0, .04, .35, INK, { seg: 5 }); p.ball(.95 + s * .18, 1.5, 0, .09, '#ff4f87', { seg: 6 }); } },
    'gấu': p => dau(p, '#a8744a', s => p.ball(s * .52, 1.35, 0, .24, '#a8744a', { seg: 8 }), '#f0d3ae'),
    'trứng': p => { p.ball(0, .85, 0, .62, '#fff6e4', { seg: 12, sy: 1.3 }); for (const [x, y] of [[-.25, 1.1], [.28, .85], [-.1, .5]]) p.ball(x, y, .5, .1, '#f0b27a', { seg: 6 }); },
    'sữa': p => { p.cyl(0, 0, 0, .42, 1.35, '#ffffff', { seg: 12, r2: .5 }); p.cyl(0, .45, 0, .48, .45, '#6cb8ff', { seg: 12, r2: .5 }); p.cyl(.15, 1.2, 0, .06, .8, '#f0344b', { seg: 6, rz: -.2 }); },
    'lửa': p => { p.ball(0, .65, 0, .6, '#ff4d2e', { seg: 10 }); p.cone(0, .8, 0, .55, 1.2, '#ff4d2e', { seg: 9 }); p.ball(0, .5, .3, .38, '#ffc21a', { seg: 9 }); p.cone(0, .6, .32, .33, .7, '#ffc21a', { seg: 8 }); for (const s of [-1, 1]) p.cone(s * .42, .7, 0, .28, .7, '#ff7a2e', { seg: 7 }); },
    'cửa': p => { p.box(0, 0, 0, 1.4, 1.9, .16, '#fff'); p.box(0, 0, .06, 1.1, 1.72, .14, '#c9603f'); p.box(0, 1, .12, .7, .5, .06, '#8fd9ff'); p.ball(.38, .8, .18, .09, '#ffd23f', { seg: 7 }); },
    'cưa': p => { p.box(.3, .55, 0, 1.6, .55, .1, '#b8c4d6'); for (let i = 0; i < 7; i++) p.cone(-.38 + i * .22, .55, 0, .13, .22, '#b8c4d6', { seg: 4, rx: PI }); p.ring(-.75, .85, 0, .32, .13, '#c9603f', { seg: 12 }); },
    'mưa': p => { for (const [x, y, r] of [[0, 1.5, .5], [-.5, 1.4, .38], [.5, 1.4, .38]]) p.ball(x, y, 0, r, '#9fb2cc', { seg: 9 }); for (const [x, y] of [[-.5, .7], [0, .5], [.5, .75], [-.25, .15], [.3, .2]]) p.ball(x, y, 0, .1, '#2f8de8', { seg: 6, sy: 2 }); },
  };
  const nha = v => p => { p.at(0, 0, -2.3, 0, q => { q.box(0, 0, 0, 3, 1.5, 1.7, '#fff4d8'); q.box(0, 1.5, 0, 3.4, .28, 2.1, THAN[CHU[v][0]].col); q.box(0, 0, .86, .9, 1.15, .08, '#c9603f'); q.ball(.28, .55, .94, .07, '#ffd23f', { seg: 6 }); for (const s of [-1, 1]) q.box(s * 1, .5, .86, .5, .55, .06, '#8fd9ff'); chu(q, v, 0, 1.78, .2, .9); }); };
  const tieng = (w, v) => `<div style="font-size:84px;line-height:1.1;padding:0 24px 8px;border-radius:30px;background:#fffaf0;border:5px solid #2b2140">${[...w].map(c => (bo(c) === v ? `<span style="color:#e8457a">${c}</span>` : c)).join('')}</div>`;

  async function steps(m, lv) {
    const L = C.blocks.library, H = C.blocks.school, W = C.W, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = s => { if (!P.frozen) C.freeze(true); if (s) m.shot(s); };
    const st = G.state, co2 = !!(st.pairFix && PAIRS[st.pair]), p0 = co2 ? st.pair : one(Object.keys(PAIRS)), cap = co2 ? PAIRS[p0] : null, bag = {};       // cap: cặp chữ bố mẹ chọn cố định, mức nào cũng phải có
    for (const v of VOW) bag[v] = G.shuffle(WORDS[v].filter(w => w !== 'mây' && (lv > 1 || !kho2(v, w))));
    const lay = (v, ve, loc = () => true) => { const i = bag[v].findIndex(w => (!ve || DO[w]) && loc(w)); return bag[v].splice(i, 1)[0]; };                 // lấy một tiếng chưa dùng; ve: phải có vật thật
    const motChu = w => [...bo(w)].filter(c => 'aăâeêuư'.includes(c)).length === 1;                                         // "cưa" có cả ư và a, "sâu" có cả â và u: để thân a, u đầu trần thì cũng đúng, nên tránh
    let vatHien = null; const hien = async (w, v, x, z, co) => { if (DO[w] && !co) vatHien = m.prop(DO[w], x, 0, z); const l = m.label(tieng(w, v), { x: x - 1.6, y: 5, z }); G.sfx('star'); return l; };
    const nhay = o => o.move(o.x, 0, o.z, 500, 1.1);

    // (trạm không có nhãn: y chỉ là chỗ bắt ngón tay, đặt ngang tầm món đồ để chạm vào món đồ là đi đúng)
    // Đội mũ cho chữ. ban: các bạn chữ đứng chờ (một bạn, hoặc ba bạn thì phải chọn bạn trước), mon: các món trên bệ, dau: món đang đội nhầm
    const doiMu = async ({ w, v, ban = [CHU[v][0]], mon, ask, dau = null }) => {
      const [t0, can] = CHU[v], ba = ban.length > 1, K = ba ? 1.1 : 1.35; let ai = ba ? -1 : 0, co = dau, vat = null, nao = null, A = null, nen = null, don = [];
      const chay = () => { ve().catch(() => {}); };                                                                       // không đợi mũ bay xong, để bé chạm ô kế tiếp được ngay
      const X = i => A.at.x + (ba ? (i - 1) * 6 : 0), Z = () => A.at.z - 5.6, sua = o => { don.push(o); return o; };
      const ve = async nhanh => {                                                                                         // vẽ lại món đang chọn
        const o = nao; nao = null; if (o) o.remove(); if (nen) { nen.remove(); nen = null; } if (ba && ai >= 0) nen = sua(A.prop(p => p.ring(0, .06, 0, 1.6, .14, '#ffd23f', { rx: PI / 2 }), X(ai) - A.at.x, 0, -5.6, { shadow: false }));
        if (!co || ai < 0) return; const [dx, dy] = CHO[co], me = nao = sua(m.prop(p => mu(p, co, 0, 0, 0, K), nhanh ? X(ai) + dx * K : P.x, nhanh ? dy * K : 2.6, nhanh ? Z() : P.z, { shadow: false })); if (!nhanh) await me.move(X(ai) + dx * K, dy * K, Z(), 480, 1);
      };
      await m.make({
        key: `mu-${bo(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('đ', 'd')}-${VOW.indexOf(v)}`, label: `Nghe tiếng “${w}”, đội mũ cho chữ ${v}`,
        build: a => {
          A = a; vat = ban.map((k, i) => sua(m.prop(p => than(p, k, 0, 0, 0, K), X(i), 0, Z(), { sr: 1.4 })));
          if (lv < 3 && DO[w] && !ba) sua(m.prop(DO[w], A.at.x + 4, 0, Z() + .3));
          if (ba) ban.forEach((k, i) => a.pad((i - 1) * 6, -2.6, '', () => { ai = i; chay(); }, { id: k, y: 1.4, color: '#fff3c4' }));
          mon.forEach((k, i) => a.pad((i - (mon.length - 1) / 2) * (mon.length > 3 ? 4.6 : 5.4), 1.3, '', () => { co = k === 'tran' ? null : k; chay(); }, { id: k, y: .5, build: p => (k === 'tran' ? tran(p) : mu(p, k, k === 'rau' ? -.2 : 0, .75, 0, 1.25)) }));
          if (dau) ve(true);
        },
        check: () => (ai < 0 ? 'chua' : ban[ai] !== t0 ? 'ban' : co === can || 'mu'), reset: () => { ai = ba ? -1 : 0; co = dau; ve(true); },
        wrong: () => { ai = ban.indexOf(t0); co = mon.find(k => k !== 'tran' && k !== can); ve(true); }, solve: async nhanh => { ai = ban.indexOf(t0); co = can; await ve(nhanh); if (!nhanh) await nhay(vat[ai]); },
        ask, explain: r => {
          if (r === 'chua') return T.chuaBan; if (r === 'ban') return [T.nhamBan, ...giang(w, v)];
          const ra = thanhChu(t0, co); return [...(v === 'e' && thanh(w) && co ? [T.thanh] : !ra && co ? [T.la] : ra ? [CLUE[ra]] : []), ...giang(w, v)];
        }, brief: r => (r === 'chua' ? T.chuaBan : S.co(w, v)), okAt: [9.2, 4.4], shot: { y: 1.8, z: -.9, dist: 21, pitch: .46 },
        after: async () => { const y = nao && CHO[can][1] * K, i = ban.indexOf(t0), l = await hien(w, v, X(i) + (i > 1 ? -3.2 : 4), Z() + .3, lv < 3 && !ba); await Promise.all([m.say([S.dung(w, v), ...(lv === 1 ? [CLUE[v]] : [])]), nhay(vat[i]), nao && nao.move(X(i) + CHO[can][0] * K, y, Z(), 500, 1.1)]); l.remove(); if (vatHien) { vatHien.remove(); vatHien = null; } },
      });
      don.forEach(o => o.remove());
    };
    // Mang đồ về nhà của chữ
    const veNha = (nhaChu, list) => m.sort({ key: 'nha-' + nhaChu.map(v => VOW.indexOf(v)).join(''), label: `Nghe tiếng, xếp về nhà chữ ${nhaChu.join(', ')}`, bins: nhaChu.map(v => ({ id: v, y: 1.4, build: nha(v) })), items: list.map(([w, v]) => ({ w, bin: v, build: DO[w] })), gap: nhaChu.length > 3 ? 5.4 : 6.6,
      shot: { z: L.z + 4.6, dist: nhaChu.length > 3 ? 23 : 20, pitch: .46, y: 2.4 }, ask: T.nha, show: it => m.say(S.tieng(it.w)), explain: (it, b) => [...giang(it.w, it.bin), CLUE[b.id]].filter((s, i, a) => a.indexOf(s) === i), brief: it => S.co(it.w, it.bin),
      placed: async it => { const s = W.pads.find(x => x.o.id === it.bin), n = s.do = (s.do || 0) + 1, p = new C.Paint(); DO[it.w](p); const g = p.mesh(); g.scale.setScalar(.6); g.position.set(n % 2 ? 1.2 : -1.2, .3, -.7 + (n > 2 ? .8 : 0)); s.pad.g.add(g); const l = m.label(tieng(it.w, it.bin), { x: s.x, y: 6.2, z: s.z }); await m.nap(900); l.remove(); } });

    const xoay = () => { if (!P.held) return; const d = m._aside ? 2 : 0; P.held.children.forEach(o => { o.rotation.y = -P.yaw; o.position.set(Math.cos(P.yaw) * d, d * -.7, Math.sin(P.yaw) * d); }); }; W.ticks.add(xoay); m.clean(() => W.ticks.delete(xoay));      // đồ đội trên đầu quay mặt về máy quay; lúc giảng thì dạt sang bên cho thấy chữ trên nóc nhà

    // MỞ: ba bạn chữ khoe mũ, Mây Nghịch thổi bay hết
    {
      const x = L.x, z = L.z + 4, ds = ['ê', 'ă', 'ư'].map((v, i) => ({ v, b: m.prop(p => than(p, CHU[v][0]), x - 4.4 + i * 4.4, 0, z, { sr: 1.2 }) }));
      hold({ x: x + .8, z, y: 2.4, yaw: 0, dist: 14, pitch: .28 });
      const hs = ds.map(({ v, b }) => { const k = CHU[v][1]; return m.prop(p => mu(p, k), b.x + CHO[k][0], CHO[k][1], z, { shadow: false }); }), c = m.prop(may, x + 14, 4, z - 1, { shadow: false });
      await c.move(x + 7.6, 3.4, z, 900); await Promise.all([m.say(T.may1), ...hs.map((h, i) => m.nap(500).then(() => h.move(x - 14 - i * 2, 9 + i, z - 4, 1300, 2)))]); hs.forEach(h => h.remove());
      c.move(x - 20, 9, z - 6, 1200).then(() => c.remove()).catch(() => {}); ds.forEach(d => d.b.remove()); free();
    }

    // PHẦN 1, sân thư viện: đội mũ theo tiếng nghe được, rồi đưa đồ về nhà
    if (lv === 1) {
      const mon = { ee: ['nhon', 'tran'], aa: ['nhon', 'trang'], au: ['nhon', 'rau'] }[p0], hai = G.shuffle(PAIRS[p0]);
      for (let i = 0; i < 2; i++) { const w = lay(hai[i], true); await doiMu({ w, v: hai[i], mon, ask: () => m.say([S.hoi(p0, w), ...(i ? [] : [p0 === 'ee' ? T.viec : T.gi])]) }); }
      await veNha(PAIRS[p0], PAIRS[p0].flatMap(v => [[lay(v, true), v], [lay(v, true), v]]));
    } else if (lv === 2) {
      let dau = T.viec; for (const v of G.shuffle(cap || [one(PAIRS.ee), one(PAIRS.aa)])) { const w = lay(v, true), hoi = dau; dau = T.gi; await doiMu({ w, v, mon: ['nhon', 'trang', 'rau', 'tran'], ask: () => m.say([S.tieng(w), hoi]) }); }
      const ba = p0 === 'ee' && cap ? ['e', 'ê', 'ư'] : ['ă', 'â', 'ư']; await veNha(ba, [...ba, one(cap || ba)].map(v => [lay(v, true), v]));
    } else {
      const v = one(cap || VOW), w = lay(v, false, motChu); await doiMu({ w, v, ban: G.shuffle(['e', 'a', 'u']), mon: ['nhon', 'trang', 'rau', 'tran'], ask: () => m.say([S.tieng(w), T.hai]) });
      const bon = G.shuffle([...(cap || []), ...G.shuffle(VOW.filter(u => !cap || !cap.includes(u)))].slice(0, 4)); await veNha(bon, bon.map(u => [lay(u, true), u]));
    }

    // PHẦN 2, lái xe sang trường nhặt mũ rơi. Mức 2, 3 có lẫn dấu thanh; mức 3 phải tự nghĩ chữ ấy cần gì, và mọi món cùng một màu
    await m.ride('buggy', { say: T.xe }); await m.go({ x: H.x, z: H.z + 17 }, { icon: '🎩', r: 6 }); { const c = P.car, x0 = c.x, z0 = c.z; m.unride(); await m.tween(600, u => { c.x = x0 + (H.x + 12.6 - x0) * u; c.z = z0 + (H.z + 17.4 - z0) * u; c.g.position.set(c.x, c.g.position.y, c.z); }); } m.at = 'school';   // cất xe ra mép sân
    const v2 = one((lv === 1 ? PAIRS[p0] : cap || VOW).filter(v => v !== 'e')), k2 = CHU[v2][1], khac = ['nhon', 'trang', 'rau'].filter(k => k !== k2), col = lv === 3 ? '#ff3d7f' : null;
    await m.collect({ key: 'nhat-' + k2, label: `Nhặt ${MU[k2].la.slice(7, -1)} cho chữ ${v2}`, items: [k2, k2, k2, ...khac, ...(lv > 1 ? ['sac', 'hoi'] : [])].map(k => ({ ok: k === k2, k, y: .5, build: p => { p.cyl(0, 0, 0, .75, .22, '#fffaf0', { seg: 16 }); mu(p, k, 0, .6, 0, 1.4, col); } })),
      ask: lv === 3 ? S.can(v2) : [CLUE[v2], MU[k2].nhat], explain: o => [MU[o.k].la, MU[o.k].nhat ? CLUE[v2] : T.thanh], brief: () => CLUE[v2] });

    // PHẦN 3, sân trường: mức 2 gọi bạn đi đầu đoàn, mức 3 tìm bạn đội nhầm rồi sửa
    if (lv === 2) {
      const v = one((cap || VOW).filter(u => u !== 'e')), w = lay(v), nhieu = G.shuffle(VOW.filter(u => u !== v && u !== { 'ê': 'e' }[v])).slice(0, 1), gan = { 'ê': 'e', 'â': 'ă', 'ă': 'â', 'ư': 'â' }[v], ba = [v, gan, ...nhieu.filter(u => u !== gan)]; if (ba.length < 3) ba.push(VOW.find(u => !ba.includes(u)));
      await m.choose({ key: 'goi-' + VOW.indexOf(v), label: `Nghe tiếng “${w}”, tìm bạn chữ ${v}`, options: ba.map(u => ({ ok: u === v, u, y: 1, build: p => chu(p, u, 0, .2, -.9, 1) })), ask: () => m.say([S.tieng(w), T.nao]), explain: o => [...giang(w, v).slice(0, 3), CLUE[o.u], CLUE[v]], brief: () => [S.co(w, v), CLUE[v]], after: S.dung(w, v) });
    } else if (lv === 3) {
      const sai = one((cap || VOW).filter(u => 'eăâ'.includes(u))), ba = [sai, ...G.shuffle(VOW.filter(u => u !== sai)).slice(0, 2)].map(v => ({ v, w: lay(v, true), nham: v === sai })), x = ba[0], muSai = { e: 'nhon', 'ă': 'nhon', 'â': 'trang' }[sai];
      await m.choose({ key: 'nham-' + VOW.indexOf(sai), label: `Tìm bạn đội nhầm mũ (tiếng “${x.w}”)`, shot: { dist: 19 }, options: ba.map(o => ({ ...o, ok: o.nham, y: 1, build: p => { chu(p, o.v, -.7, .2, -1, 1, o.nham ? muSai : CHU[o.v][1]); p.at(1.55, .2, 0, 0, DO[o.w], 1.05); } })),
        ask: async () => { await m.say(T.nham); for (const s of W.pads.filter(s => s.o.w).sort((a, b) => a.x - b.x)) await m.say(S.tieng(s.o.w)); }, explain: o => [S.co(o.w, o.v), CLUE[o.v], T.dungMu], brief: () => [S.co(x.w, x.v), CLUE[x.v]] });
      await doiMu({ w: x.w, v: x.v, dau: muSai, mon: ['nhon', 'trang', 'rau', 'tran'], ask: () => m.say([T.doi, S.tieng(x.w)]) });
    }

    // DIỄU HÀNH: Mây Nghịch xin lỗi, cả đoàn chữ đội mũ mới nối đuôi bé về thư viện
    if (!P.frozen) C.freeze(true); if (!C.auto) await m.walk(H.x, H.z + 9);                                                // nhường chỗ cho đoàn chữ xếp hàng
    hold({ x: H.x + 1, z: H.z + 5, y: 2.6, yaw: 0, dist: 16, pitch: .28 });
    const doan = VOW.map((v, i) => m.prop(p => chu(p, v), H.x - 8 + i * 2.9, 0, H.z + 4.5, { sr: 1 })), cloud = m.prop(may, H.x + 15, 6, H.z + 3, { shadow: false });
    await cloud.move(H.x + 7.4, 3.2, H.z + 4.5, 900); await m.say(T.loi); await Promise.all([m.say(T.doan), ...doan.map(nhay)]);
    {
      // mỗi bạn đi theo vết chân bé, lùi lại một quãng và dạt sang hai bên để không che bé; mặt luôn quay về máy quay
      const vet = [{ x: P.x, z: P.z }], dat = (o, lui, ben, dt, y) => {
        let con = lui, a = vet[vet.length - 1]; for (let i = vet.length - 2; i >= 0 && con > 0; i--) { const b = vet[i], k = Math.hypot(a.x - b.x, a.z - b.z), u = k > con ? con / k : 1; a = { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u }; con -= k; }
        const w = C.view.yaw, u = Math.min(1, dt * 5); o.x += (a.x + Math.cos(w) * ben - o.x) * u; o.z += (a.z - Math.sin(w) * ben - o.z) * u; o.g.position.set(o.x, y, o.z); o.g.rotation.y = w;
      };
      let t0 = C.now; doan.forEach(o => o.g.scale.setScalar(.72)); const di = t => {
        const dt = Math.min(.1, t - t0), q = vet[vet.length - 1], chay = P.v > 1; t0 = t; if (Math.hypot(P.x - q.x, P.z - q.z) > .4) vet.push({ x: P.x, z: P.z }); if (vet.length > 60) vet.shift();
        doan.forEach((o, i) => { dat(o, i > 1 ? .8 : 0, [-2.1, 2.1, -4.2, 4.2, -6.2][i], dt, .14 + (chay ? Math.abs(Math.sin(t * 7 + i)) * .35 : 0)); o.g.rotation.z = chay ? Math.sin(t * 7 + i) * .1 : 0; }); dat(cloud, 0, 5.4, dt, 4.2);
      };
      W.ticks.add(di); m.clean(() => W.ticks.delete(di)); free(); m.at = null; await m.go({ x: L.x, z: L.z + 13 }, { icon: '📚', r: 4 }); W.ticks.delete(di);
    }

    // KẾT: Mây xin một chiếc mũ. Tiếng "mây" có chữ ớ, nên là mũ nhọn
    const sau = { x: L.x, z: L.z + .6 }; hold({ x: L.x, z: L.z + 3, y: 2.6, yaw: 0, dist: 17, pitch: .3 });
    doan.forEach((o, i) => { o.x = L.x + [-9.4, -6.4, 5.8, 8.6, 11.4][i]; o.z = L.z - .3; o.y0 = .14; o.g.rotation.set(0, 0, 0); o.g.scale.setScalar(1); o.g.position.set(o.x, .14, o.z); }); cloud.g.rotation.y = 0; cloud.x = L.x; cloud.z = L.z + 10; cloud.y0 = 5; await cloud.move(sau.x, 3, sau.z, 800); await m.say(T.xin);
    cloud.g.visible = false;                                                                                               // lúc hỏi, khung tự đặt Mây cạnh sân chơi
    await m.choose({ key: 'may', label: 'Tiếng “mây” cần mũ nào', options: ['nhon', 'trang', 'rau', 'hoi'].slice(0, lv + 1).map(k => ({ ok: k === 'nhon', k, y: .5, build: p => mu(p, k, 0, .7, 0, 1.4) })), ask: () => m.say([T.mayNao, S.tieng('mây')]), explain: o => [...(MU[o.k].nhat ? [MU[o.k].la] : [T.thanh]), ...giang('mây', 'â')], brief: () => S.co('mây', 'â'), shot: { z: L.z + 4.6, dist: 19, pitch: .48, y: 2.6 } });
    cloud.g.visible = true; hold({ x: L.x, z: L.z + 2.4, y: 3, yaw: 0, dist: 17, pitch: .24 });
    const h = m.prop(p => mu(p, 'nhon', 0, 0, 0, 1.5), P.x, 2.4, P.z, { shadow: false }); await h.move(sau.x, 4.35, sau.z + .2, 700, 1.4); G.sfx('win');
    const cv = m.prop(p => ['#ff5d5d', '#ff9f43', '#ffd23f', '#5cc54a', '#4aa8ff', '#9a6cf0'].forEach((c, i) => p.ring(0, 0, -i * .05, 8.6 - i * .5, .26, c, { seg: 40 })), L.x, 0, L.z - 1.2, { shadow: false }); m.tween(1200, u => cv.g.scale.setScalar(.05 + .95 * u)).catch(() => {});
    await Promise.all([m.say(T.cam), ...doan.map(nhay)]); await Promise.all(doan.map(nhay));
  }

  const lines = () => [...Object.values(T), ...Object.values(CLUE), ...Object.values(MU).flatMap(k => [k.la, k.nhat || T.thanh]), ...['ê', 'ă', 'â', 'ư'].map(S.can),
    ...VOW.flatMap(v => WORDS[v].flatMap(w => [S.tieng(w), S.co(w, v), S.dung(w, v), ...tach(w)])), ...Object.entries(PAIRS).flatMap(([p, vs]) => vs.flatMap(v => WORDS[v].map(w => S.hoi(p, w))))];
  C.mission({ id: 'c_cards', kid: 'bum', area: 'tv', skill: 'tv.chu', thay: 'ch_cards', title: 'Tiệm mũ cho chữ và Mây Nghịch', icon: '🎩', giver: 'nlibrary', levels: 3, total: [5, 6, 6], story, end, steps, lines, quai });
})();

