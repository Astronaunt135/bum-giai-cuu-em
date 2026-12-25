// Nhiệm vụ "Bức tranh biết chạy": Bum làm hoạ sĩ tranh tường. Nhặt khuôn hình, đặt đúng chỗ, tô màu mình thích.
// Tô xong thì bạn trong tranh chớp mắt, nhảy xuống đất chạy đi tìm nhà. Bé đuổi theo vệt sơn, đón bạn về, rồi vẽ nhà cho bạn.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, K = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (a, n) => G.shuffle(a).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);
  const RED = '#ff5d6c', SUN = '#ffd23f', LEAF = '#63c95a', SKY = '#3fb4f0', GRAPE = '#a57bf0', ORANGE = '#ff9f43', PINK = '#ff8fc0', CREAM = '#fff6e2', HOLE = '#7fa9c9';

  // ---------- hình cơ bản: vẽ khối (tường, khuôn) và vẽ nhãn
  const HINH = { tron: 'hình tròn', tam: 'hình tam giác', vuong: 'hình vuông', cn: 'hình chữ nhật', bau: 'hình bầu dục', ngu: 'hình năm cạnh' }, SC = { tron: SUN, tam: RED, vuong: SKY, cn: LEAF, bau: ORANGE, ngu: GRAPE };
  const PTS = { tron: range(28).map(i => [Math.cos(i * PI / 14) / 2, Math.sin(i * PI / 14) / 2]), tam: [[-.5, -.5], [.5, -.5], [0, .5]], vuong: [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], ngu: range(5).map(i => [Math.sin(-i * PI * .4) * .52, Math.cos(i * PI * .4) * .52]) };
  PTS.cn = PTS.vuong; PTS.bau = PTS.tron; const geo = {};
  const g3 = s => geo[s] || (geo[s] = (T => new T.ExtrudeGeometry(new T.Shape(PTS[s].map(a => new T.Vector2(...a))), { depth: 1, bevelEnabled: false }))(window.THREE));
  // (x, y) là tâm hình; line: viền mực quanh hình
  const shape = (p, s, x, y, z, w, h, color, { rz = 0, d = .16, line = .1 } = {}) => { if (line) p.raw(g3(s), x, y + (s === 'tam' && !rz ? line * .35 : 0), z, w + line * (s === 'tam' ? 3.4 : 2), h + line * (s === 'tam' ? 3 : 2), d * .7, K, { rz, flat: 1 }); p.raw(g3(s), x, y, z, w, h, d, color, { rz, flat: 1 }); };
  const svg = (s, w = 100) => `<svg viewBox="0 0 ${w} 100"${w > 100 ? ` style="width:${w}px;height:100px"` : ''}>${s}</svg>`, st = `stroke="${K}" stroke-width="5" stroke-linejoin="round"`;
  const FLAT = { tron: '<circle cx="50" cy="50" r="42"', tam: '<path d="M50 8L94 90H6z"', vuong: '<rect x="11" y="11" width="78" height="78"', cn: '<rect x="4" y="27" width="92" height="46"', bau: '<ellipse cx="50" cy="50" rx="46" ry="25"', ngu: '<path d="M50 6L94 39L77 91H23L6 39z"' };
  const draw = (s, c) => `${FLAT[s]} fill="${c || SC[s]}" ${st}/>`, icon = s => svg(draw(s)), duo = (a, b) => svg(draw(a) + `<g transform="translate(110 0)">${draw(b)}</g>`, 210);
  // khuôn hình đứng ngả ra sau, nhìn thẳng máy quay
  const lean = (p, y, a, f) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(0, y, 0), new T.Quaternion().setFromEuler(new T.Euler(a, 0, 0)), new T.Vector3(1, 1, 1))); f(p); p.M = old; };
  const mould = (s, c, rz = 0, k = 1) => p => { const [w, h] = s === 'cn' ? [2.5, 1.2] : s === 'bau' ? [2.5, 1.25] : [1.95, 1.95]; lean(p, 1.35, -.6, q => shape(q, s, 0, 0, 0, w * k, h * k, c, { rz, d: .34, line: .13 })); };

  // ---------- các bạn trong tranh. phần: [hình, x, y, rộng, cao, màu (M: màu bé chọn), góc xoay, thiếu?]
  const PAL = {
    meo: { ten: 'Mèo Sơn', need: 'tam', eye: [.55, 3.3, .3], mouth: [0, 2.35], hi: 'Meo meo! Tớ sống rồi!', parts: [['cn', 1.65, 1.35, .45, 2, 'M', -.6], ['vuong', 0, 1.1, 2.1, 2.1, 'M'], ['tron', 0, 1, 1.15, 1.25, CREAM], ['tam', -.98, 4.3, 1.2, 1.25, 'M', .3, 1], ['tam', .98, 4.3, 1.2, 1.25, 'M', -.3, 1], ['tron', 0, 3.1, 2.95, 2.7, 'M'], ['tam', 0, 2.78, .62, .46, PINK, PI, 1]] },
    sau: { ten: 'Sâu Sơn', need: 'tron', eye: [.45, 2.75, .27], mouth: [0, 2.05], fx: 1.7, hi: 'Ha ha! Tớ sống rồi!', parts: [['tron', -2.35, 1, 1.8, 1.8, 'M', 0, 1], ['tron', -1.05, 1.3, 1.9, 1.9, 'M', 0, 1], ['tron', .35, 1.05, 1.9, 1.9, 'M', 0, 1], ['cn', 1.2, 4, .16, 1, K, .25], ['cn', 2.2, 4, .16, 1, K, -.25], ['tron', 1.05, 4.5, .5, .5, SUN], ['tron', 2.35, 4.5, .5, .5, SUN], ['tron', 1.7, 2.5, 2.7, 2.6, 'M']] },
    robot: { ten: 'Rô-bốt Sơn', need: 'vuong', eye: [.42, 4.05, .25], mouth: [0, 3.5], hi: 'Bíp bíp! Tớ sống rồi!', parts: [['cn', -1.6, 2.1, .5, 1.7, HOLE, -.15], ['cn', 1.6, 2.1, .5, 1.7, HOLE, .15], ['vuong', -.65, .45, .9, .9, 'M', 0, 1], ['vuong', .65, .45, .9, .9, 'M', 0, 1], ['vuong', 0, 1.95, 2.25, 2.25, 'M', 0, 1], ['tron', 0, 1.95, 1, 1, SUN], ['cn', 0, 4.95, .16, .6, K], ['tron', 0, 5.3, .5, .5, RED], ['vuong', 0, 3.85, 1.9, 1.9, 'M']] },
  };
  const part = (p, k, i, main, hole) => { const [s, x, y, w, h, c, rz = 0] = PAL[k].parts[i]; shape(p, s, x, y, .04 + i * .05, w, h, hole ? HOLE : c === 'M' ? main : c, { rz, line: hole ? 0 : .09 }); };
  const face = (p, k) => { const d = PAL[k], x = d.fx || 0, z = .3 + d.parts.length * .05, [ex, ey, er] = d.eye; for (const s of [-1, 1]) { p.raw(g3('tron'), x + s * ex, ey, z - .1, er * 1.7, er * 2, .12, K, { flat: 1 }); p.raw(g3('tron'), x + s * ex + er * .25, ey + er * .4, z, er * .6, er * .6, .05, '#ffffff', { flat: 1 }); } p.raw(new p.T.TorusGeometry(.3, .06, 5, 10, PI), x, d.mouth[1] + .1, z, 1, .8, 1, K, { rz: PI, flat: 1 }); };
  const buddy = (k, main, s = 1) => p => p.at(0, 0, 0, 0, q => { PAL[k].parts.forEach((_, i) => part(q, k, i, main)); face(q, k); }, s);

  // ---------- nhà cho bạn ấy: [tên phần, hình, x, y, rộng, cao, màu]
  const HOME = {
    nha: { ten: 'ngôi nhà', parts: [['tường nhà', 'vuong', 0, 1.55, 3, 3, 'M'], ['mái nhà', 'tam', 0, 4, 4.2, 1.8, RED], ['cánh cửa', 'cn', -.7, .9, .95, 1.7, '#a8653a'], ['cửa sổ', 'tron', .75, 2.05, .95, .95, '#d6f4ff']] },
    tenlua: { ten: 'tên lửa', parts: [['thân tên lửa', 'cn', 0, 2.75, 1.9, 3.5, 'M'], ['mũi tên lửa', 'tam', 0, 5.25, 1.9, 1.4, RED], ['bệ phóng', 'vuong', 0, .55, 1.15, 1.15, ORANGE], ['cửa sổ', 'tron', 0, 3.2, 1.05, 1.05, '#d6f4ff']] },
    thuyen: { ten: 'con thuyền', parts: [['thân thuyền', 'cn', 0, .85, 5, 1.25, 'M'], ['cánh buồm', 'tam', 1.05, 3.25, 2.2, 3.2, RED], ['phòng lái', 'vuong', -1.2, 2.3, 1.5, 1.5, CREAM], ['cửa sổ', 'tron', -1.2, 2.35, .75, .75, '#8fd9ff']] },
  };
  const room = (k, i, main) => p => { const [, s, x, y, w, h, c] = HOME[k].parts[i]; shape(p, s, x, y, .05 + i * .06, w, h, c === 'M' ? main : c); };

  // ---------- vật trang trí trên trời, tâm ở gốc
  const THING = {
    'mặt trời': p => { for (const i of range(10)) { const a = i * PI / 5; shape(p, 'tam', Math.cos(a) * 1, Math.sin(a) * 1, .05, .42, .5, ORANGE, { rz: a - PI / 2, line: 0 }); } shape(p, 'tron', 0, 0, .06, 1.5, 1.5, SUN); },
    'đám mây': p => { for (const [x, y, r] of [[-.75, -.15, 1.1], [.75, -.15, 1.1], [0, .15, 1.5]]) shape(p, 'tron', x, y, .05, r, r, '#ffffff', { line: 0 }); shape(p, 'cn', 0, -.45, .06, 2, .5, '#ffffff', { line: 0 }); },
    'quả bóng bay': p => { shape(p, 'cn', 0, -.75, .04, .07, .8, K, { line: 0 }); shape(p, 'tam', 0, -.42, .05, .4, .3, PINK); shape(p, 'tron', 0, .3, .08, 1.35, 1.5, PINK); },
    'con diều': p => { shape(p, 'cn', .35, -.75, .04, .08, .8, K, { rz: .5, line: 0 }); shape(p, 'vuong', 0, .2, .05, 1.2, 1.2, GRAPE, { rz: PI / 4 }); shape(p, 'cn', 0, .2, .2, .08, 1.6, SUN, { line: 0 }); shape(p, 'cn', 0, .2, .2, 1.6, .08, SUN, { line: 0 }); },
    'con chim': p => { for (const x of [-.25, .1]) shape(p, 'cn', x, -.8, .03, .08, .45, ORANGE, { line: 0 }); shape(p, 'tam', -.95, .1, .04, .6, .8, SKY, { rz: 1.1 }); shape(p, 'tron', -.1, -.12, .05, 1.35, 1.15, SKY); shape(p, 'tam', 1.02, .5, .05, .36, .42, ORANGE, { rz: -PI / 2 }); shape(p, 'tron', .52, .5, .1, .85, .85, SKY); shape(p, 'tam', -.25, -.15, .24, .65, .6, '#d6f4ff', { rz: PI, line: 0 }); shape(p, 'tron', .64, .58, .28, .17, .2, K, { line: 0 }); },
  }, TK = Object.keys(THING);

  // ---------- món đồ quen thuộc. Mức 1, 2: một hình; mức 3: hai hình
  const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`, TOY = {
    tron: { 'đồng hồ': `<circle cx="50" cy="50" r="42" fill="#fff" ${st}/><path d="M50 50V24M50 50L68 60" ${st} stroke-linecap="round"/>${eye(50, 14, 3)}${eye(86, 50, 3)}${eye(50, 86, 3)}${eye(14, 50, 3)}`, 'quả bóng': `<circle cx="50" cy="50" r="42" fill="#ff8f6b" ${st}/><path d="M8 50H92M50 8V92M20 20Q48 50 20 80M80 20Q52 50 80 80" fill="none" ${st}/>`, 'bánh quy': `<circle cx="50" cy="50" r="42" fill="#e9b06a" ${st}/>${[[35, 32], [62, 28], [72, 55], [48, 54], [30, 64], [58, 76]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="7" fill="#7a4a2a"/>`).join('')}` },
    tam: { 'miếng pizza': `<path d="M50 94L8 14H92z" fill="#ffd97a" ${st}/><path d="M8 14H92" stroke="#c98a4b" stroke-width="13" stroke-linecap="round"/>${[[38, 36], [62, 38], [50, 62]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="8" fill="#ff5d6c"/>`).join('')}`, 'cái lều': `<path d="M50 8L96 90H4z" fill="#ff9f43" ${st}/><path d="M50 40L68 90H32z" fill="#7a4a2a" ${st}/>`, 'biển báo': `<path d="M50 8L95 88H5z" fill="#fff" stroke="#ff4d4d" stroke-width="10" stroke-linejoin="round"/><path d="M50 38V60" stroke="${K}" stroke-width="9" stroke-linecap="round"/>${eye(50, 75, 5.5)}` },
    vuong: { 'hộp quà': `<rect x="11" y="11" width="78" height="78" fill="#ff8fc0" ${st}/><path d="M50 11V89M11 50H89" stroke="#ffd23f" stroke-width="13"/><circle cx="50" cy="50" r="13" fill="#ffd23f" ${st}/>`, 'xúc xắc': `<rect x="11" y="11" width="78" height="78" fill="#fff" ${st}/>${[[31, 31], [69, 31], [50, 50], [31, 69], [69, 69]].map(a => eye(a[0], a[1], 8)).join('')}`, 'khung tranh': `<rect x="11" y="11" width="78" height="78" fill="#c98a4b" ${st}/><rect x="25" y="25" width="50" height="50" fill="#bfe8ff" ${st}/><path d="M27 73Q50 42 73 73z" fill="#63c95a"/>` },
    cn: { 'cánh cửa': `<rect x="27" y="4" width="46" height="92" fill="#c9603f" ${st}/><circle cx="62" cy="52" r="5" fill="#ffd23f"/>`, 'cây thước': `<rect x="3" y="33" width="94" height="34" fill="#ffd97a" ${st}/><path d="M18 33v14M34 33v9M50 33v14M66 33v9M82 33v14" stroke="${K}" stroke-width="4"/>`, 'điện thoại': `<rect x="25" y="4" width="50" height="92" fill="#4b5d78" ${st}/><rect x="33" y="16" width="34" height="62" fill="#8fd9ff"/>${[[42, 28], [58, 28], [42, 46], [58, 46]].map((a, i) => `<rect x="${a[0] - 5}" y="${a[1] - 5}" width="10" height="10" fill="${[RED, SUN, LEAF, GRAPE][i]}"/>`).join('')}<path d="M44 87h12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
  };
  const DUO = {
    'tron-tam': { 'cây kem': [`<path d="M50 96L24 46H76z" fill="#e9b06a" ${st}/><circle cx="50" cy="32" r="27" fill="#ff8fc0" ${st}/>`, 'Viên kem tròn, ốc quế tam giác.'], 'con cá': [`<path d="M58 50L96 20V80z" fill="#ff9f43" ${st}/><circle cx="38" cy="50" r="33" fill="#ffd23f" ${st}/>${eye(26, 42)}`, 'Mình cá tròn, đuôi cá tam giác.'], 'con mèo': [`<path d="M14 46L16 6L46 24zM86 46L84 6L54 24z" fill="#ff9f43" ${st}/><circle cx="50" cy="56" r="37" fill="#ff9f43" ${st}/>${eye(37, 50)}${eye(63, 50)}<path d="M42 68q8 8 16 0" fill="none" ${st}/>`, 'Đầu mèo tròn, tai mèo tam giác.'] },
    'tron-cn': { 'kẹo mút': [`<rect x="45" y="50" width="10" height="46" fill="#fff" ${st}/><circle cx="50" cy="34" r="29" fill="#ff5d6c" ${st}/><circle cx="50" cy="34" r="17" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="34" r="6" fill="#fff"/>`, 'Viên kẹo tròn, que kẹo chữ nhật.'], 'đèn giao thông': [`<rect x="29" y="4" width="42" height="92" fill="#4b5d78" ${st}/><circle cx="50" cy="22" r="11" fill="#ff5d6c"/><circle cx="50" cy="50" r="11" fill="#ffd23f"/><circle cx="50" cy="78" r="11" fill="#63c95a"/>`, 'Hộp đèn chữ nhật, bóng đèn tròn.'], 'xe buýt': [`<rect x="4" y="20" width="92" height="52" fill="#ffd23f" ${st}/><rect x="14" y="30" width="72" height="17" fill="#bfe8ff" ${st}/><circle cx="27" cy="74" r="14" fill="#4b5d78" ${st}/><circle cx="73" cy="74" r="14" fill="#4b5d78" ${st}/>`, 'Thân xe chữ nhật, bánh xe tròn.'] },
    'tam-cn': { 'bút chì': [`<rect x="33" y="38" width="34" height="58" fill="#3fb4f0" ${st}/><path d="M50 4L67 38H33z" fill="#ffd9a8" ${st}/>`, 'Thân bút chữ nhật, đầu bút tam giác.'], 'cây thông': [`<rect x="41" y="66" width="18" height="30" fill="#a8653a" ${st}/><path d="M50 4L88 68H12z" fill="#63c95a" ${st}/>`, 'Tán cây tam giác, thân cây chữ nhật.'], 'mũi tên': [`<rect x="4" y="38" width="54" height="24" fill="#a57bf0" ${st}/><path d="M56 14L96 50L56 86z" fill="#a57bf0" ${st}/>`, 'Đầu mũi tên tam giác, thân chữ nhật.'] },
  };

  // ---------- câu nói
  const HANG = ['hàng trên', 'hàng giữa', 'hàng dưới'], COT = ['cột trái', 'cột giữa', 'cột phải'], TD = ['phía trên', '', 'phía dưới'], TP = ['bên trái', '', 'bên phải'];
  const COL = { 'đỏ': RED, 'vàng': SUN, 'cam': ORANGE, 'xanh lá': LEAF, 'xanh dương': SKY, 'tím': GRAPE, 'hồng': PINK }, SHORT = { tron: 'tròn', tam: 'tam giác', vuong: 'vuông' };
  const FACT = { tron: 'Hình tròn không có góc nào.', tam: 'Hình tam giác có ba cạnh, ba góc.', vuong: 'Hình vuông có bốn cạnh dài bằng nhau.', cn: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.', bau: 'Đây là hình bầu dục, nó dẹt hơn hình tròn.', ngu: 'Hình này có tới năm cạnh.' };
  const HAS = { tron: 'không có góc nào', tam: 'có ba cạnh, ba góc', vuong: 'có bốn cạnh dài bằng nhau', cn: 'có hai cạnh dài, hai cạnh ngắn' };
  const HIDE = { tron: ['Hình của tớ lăn được.', 'Nó không có góc nào.'], tam: ['Hình của tớ có góc.', 'Nhưng nó không có bốn góc.'], vuong: ['Hình của tớ có bốn góc.', 'Bốn cạnh của nó dài bằng nhau.'], cn: ['Hình của tớ có bốn góc.', 'Nhưng bốn cạnh không dài bằng nhau.'] };
  const S = {
    gan: k => `${PAL[k].ten} vẽ gần xong rồi, còn thiếu vài hình.`, nhat: s => `Con nhặt mọi ${HINH[s]} để vẽ tiếp nhé.`, canCo: s => `Mình cần khuôn ${HAS[s]}.`, timCo: s => `Mình tìm hình ${HAS[s]} con nhé.`, can: s => `Mình đang cần ${HINH[s]}.`,
    o1: (t, r, c) => `Con vẽ ${t} ở ${TD[r]}, ${TP[c]} nhé.`, o2: (t, r, c) => `Con vẽ ${t} ở ${HANG[r]}, ${COT[c]} nhé.`, o3: (t, x) => `Con vẽ ${t} cùng hàng ngang với ${x}.`, o3b: (len, y) => `Và nằm thẳng ${len ? 'phía trên' : 'phía dưới'} ${y} nhé.`,
    dang1: (r, c) => `Khung đang ở ${TD[r]}, ${TP[c]}.`, dang2: (r, c) => `Khung đang ở ${HANG[r]}, ${COT[c]}.`, vat: (x, w) => `${cap(x)} ở ${w}.`, sang: w => `Con đưa khung sang ${w} nhé.`, len: w => `Con đưa khung tới ${w} nhé.`,
    to: t => `Con muốn tô ${t} màu gì?`, mau: c => `Màu ${c} đẹp quá!`,
    toi: b => `Vệt sơn dẫn tới ${b}. Mình lên xe đuổi theo nhé!`, tron: s => `Tớ trốn sau ${HINH[s]} đó!`, tron2: s => `Tớ trốn sau hình ${HAS[s]}.`,
    nhaCho: (h, k) => `Mình vẽ ${h} cho ${k} ở nhé.`, buoc: (p, s) => `${cap(p)} là ${HINH[s]}.`, buoc2: (p, s) => `${cap(p)} ${HAS[s]}.`, it: (p, f) => `${cap(p)} ít hơn ${f} một cạnh.`,
    mon: t => `Đây là ${t}.`, monLa: (t, s) => `${cap(t)} ${HAS[s]}.`, tu: (t, s) => `${cap(t)} vẽ từ ${HINH[s]}.`, chon2: (a, b) => `Con chọn ${HINH[a]} và ${HINH[b]}.`,
    nhom: u => `Nhóm lặp lại là ${u.map(s => SHORT[s]).join(', ')}.`, saiCo: s => `Có lá cờ ${SHORT[s]} chưa đúng chỗ.`,
  };
  const T = {
    do: 'Khuôn màu đỏ bị hỏng, mình không lấy nhé.', laDo: 'Khuôn này màu đỏ, bị hỏng rồi con.', du: 'Đủ hình rồi! Con giỏi quá!', ghep: 'Con bước vào mũi tên để đưa khung đi nhé.', dungHang: 'Hàng thì đúng rồi.', dungCot: 'Bên trái, bên phải thì đúng rồi.', oRoi: 'Đúng chỗ rồi! Bầu trời đẹp hẳn lên.',
    thich: 'Con thích màu nào cũng được.', chop: 'Ơ kìa! Bức tranh vừa chớp mắt!', nha: 'Nhưng tớ chưa có nhà. Tớ đi tìm nhà đây!', denNoi: 'Tới nơi rồi! Mình xuống xe tìm bạn ấy nhé.', dau: 'Đố cậu tìm được tớ!', thay: 'Hì hì! Cậu tìm ra tớ rồi!', buon: 'Tớ tìm mãi mà chưa có nhà nào vừa.', ve: 'Mình lên xe đón bạn ấy về, rồi vẽ nhà nhé.',
    nghe: 'Con nghe từng phần, rồi chọn đúng hình nhé.', dep: 'Oa! Nhà của tớ đây rồi!', them: 'Nhà mới cần thêm đồ. Món này vẽ từ hình nào?', them2: 'Nhà mới cần thêm đồ. Món này vẽ từ hai hình nào?', nhieu: 'Nhiều đồ quá! Tớ thích lắm!', bonba: 'Bốn bớt một là ba, nên nó có ba cạnh.',
    co: 'Dây cờ này lặp lại theo từng nhóm.', co2: 'Con vẽ tiếp ba lá cờ còn thiếu nhé.', thieu: 'Dây cờ vẫn còn thiếu con ạ.', docLai: 'Con đọc cả dây, rồi vẽ tiếp nhé.', coXong: 'Dây cờ đẹp quá! Sẵn sàng khai hội!',
    nhay: 'Tớ về nhà đây! Một cú nhảy thật cao nào!', ten: 'Hoạ sĩ phải ký tên lên tranh chứ!', hoi: 'Đèn sáng rồi! Hội tranh bắt đầu!',
  };
  const DEST = { build: 'Công Trường Khối Màu', post: 'Bưu Điện', music: 'Nhà Hát' };
  const story = h => [`${h} ơi, tối nay phố mình có hội tranh!`, 'Con làm hoạ sĩ, vẽ bức tường khổng lồ với chú nhé!'], end = 'Bức tranh biết chạy đẹp nhất hội! Chú cám ơn hoạ sĩ nhí!';

  // ---------- bức tường: khung tranh cao trên bệ, mặt tranh nhìn về nam
  const W = 14.8, Y0 = 3, H = 7.3, CX = [-4.95, 0, 4.95], CY = [9.1, 6.65, 4.2];
  const wall = p => {
    p.box(0, 0, -.45, W + 1, .4, 1.5, '#c98a5a'); p.box(0, .3, -.5, W + .4, Y0 - .3, .8, CREAM); p.box(0, Y0 - .3, -.4, W + .8, .3, 1.1, '#e9b06a'); p.box(0, Y0, -.5, W, H, .5, '#bfe9ff', { top: '#8fd6fa' }); p.box(0, Y0 + H, -.45, W + .8, .35, .8, '#e9b06a');
    for (const s of [-1, 1]) { p.box(s * (W / 2 + .2), 0, -.45, .5, Y0 + H + 1.9, .8, '#e9b06a'); p.ball(s * (W / 2 + .2), Y0 + H + 2.1, -.45, .45, s < 0 ? RED : SUN, { seg: 10 }); }
    p.box(0, Y0, -.24, W, .75, .04, '#6cc95a', { flat: 1 }); for (const [x, w] of [[-5, 5.4], [0, 6.4], [5, 5.6]]) p.raw(g3('tron'), x, Y0 + .55, -.23, w, 1, .02, '#7ed36c', { flat: 1 });
  };
  const bucket = c => p => { p.cyl(0, .15, -.9, .72, 1.25, '#d5dfeb', { r2: .85, seg: 14 }); p.cyl(0, 1.36, -.9, .8, .08, c, { seg: 14, flat: 1 }); p.box(0, .5, -.12, .9, .6, .06, c, { flat: 1 }); p.cyl(.3, 1.2, -.9, .07, 1.3, '#e9b06a', { seg: 6, rz: -.25 }); };
  const flag = (s, c, y = 0) => p => shape(p, s, 0, y, 0, .95, .95, c, { line: .07, d: .14 });

  let gm = null; const glow = () => gm || (gm = new window.THREE.MeshBasicMaterial({ vertexColors: true }));      // màu tranh luôn tươi, không bị tối vì khuất nắng

  async function steps(m, lv) {
    const B = C.blocks.art, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, wz = bz + .9, AT = { x: bx, z: bz + 10.3 }, SHOT = { x: bx, z: bz + 7, y: 4.2, dist: 26, pitch: .42 }, MSHOT = { x: 0, z: -3.3, y: 4.2, dist: 26, pitch: .44 };
    const k = pick(Object.keys(PAL)), pal = PAL[k], who = 'tranh', lit = o => { o.g.traverse(q => { if (q.isMesh && q.material === C.mat()) q.material = glow(); }); return o; }, on = (f, x = 0, y = Y0 + .5, z = .02, o = {}) => lit(m.prop(f, bx + x, y - .14, wz - .25 + z, { shadow: false, ...o }));
    lit(m.prop(wall, bx, -.14, wz, { shadow: false })); const LOW = { y: 1.6 }, free = () => { while (P.frozen) C.freeze(false); };

    // chọn màu theo ý mình: màu nào cũng đúng, không tính điểm
    const paint = async (t, done, first) => {
      const st = await m.stage({ at: AT, shot: SHOT }, { n: 3 }), cs = some(Object.keys(COL), 3), ask = () => m.say(first ? [S.to(t), T.thich] : S.to(t)); await Promise.all([st.back(), ask()]);
      const S3 = m.lay(3, st.at, {}).map((a, i) => m.station({ html: svg(`<path d="M50 6C64 34 84 46 84 66A34 30 0 0 1 16 66C16 46 36 34 50 6z" fill="${COL[cs[i]]}" ${st0}/>`), color: COL[cs[i]], build: bucket(COL[cs[i]]), c: cs[i], y: 1.9 }, a.x, a.z, i));
      free(); const s = await m.step(() => S3, { bot: l => l[0], nag: () => ask().catch(() => {}) }); C.freeze(true); G.sfx('star'); const c = COL[s.o.c];
      const drops = range(5).map(i => m.prop(p => p.ball(0, 0, 0, .28 + (i % 3) * .1, c, { seg: 8 }), s.x, 1.4, s.z, { shadow: false })); await Promise.all(drops.map((d, i) => d.move(bx - 1.6 + i * .8, Y0 + 1.2 + (i % 3) * 1.3, wz, 650 + i * 60, 2.5))); drops.forEach(d => d.remove());
      done(c); G.sfx('pop'); await m.say(S.mau(s.o.c)); S3.forEach(x => x.kill()); m.unstage(); return c;
    }, st0 = st;

    // 1. NHẶT KHUÔN HÌNH còn thiếu cho bạn trong tranh
    const miss = pal.parts.map((a, i) => (a[7] ? i : -1)).filter(i => i >= 0), bits = [on(p => { pal.parts.forEach((a, i) => part(p, k, i, CREAM, a[7])); face(p, k); })];
    {
      const s = pal.need, oth = { tron: ['tam', 'vuong', 'cn'], tam: ['tron', 'vuong', 'cn'], vuong: ['tron', 'tam', 'tron'] }[s], near = { tron: ['bau', 'bau', 'vuong', 'ngu'], tam: ['ngu', 'ngu', 'vuong', 'cn'], vuong: ['cn', 'cn', 'ngu', 'tam'] }[s], cols = [SUN, LEAF, SKY, GRAPE, ORANGE], turn = () => (L1 ? 0 : pick([-.3, -.2, .2, .3]));
      const mk = (x, ok, c = pick(cols)) => ({ ok, s: x, red: c === RED, y: 2.2, build: mould(x, c, turn(), L1 ? 1 : pick([.8, 1])) });
      const items = [...miss.map(() => mk(s, true)), ...(lv === 3 ? [mk(s, false, RED), mk(s, false, RED), ...some([...new Set(near)].filter(x => x !== 'bau'), 2).map(x => mk(x, false))] : (L1 ? oth : near).map(x => mk(x, false)))]; let i = 0;
      await m.collect({ key: `khuon-${s}`, label: `Nhặt khuôn ${HINH[s]}`, at: AT, shot: { x: bx, z: bz + 7, y: 4, yaw: 0, dist: 26, pitch: .42 }, items, ask: again => m.say([...(again ? [] : [S.gan(k)]), ...(lv === 3 ? [S.canCo(s), T.do] : [S.nhat(s)])]),
        explain: o => (o.s === s ? [T.laDo, T.do] : [FACT[o.s], lv === 3 ? S.canCo(s) : S.can(s)]),
        found: async () => { const j = miss[i++], a = pal.parts[j], t = lit(m.prop(p => part(p, k, j, CREAM), P.x - a[1], 2 - a[2], P.z, { shadow: false })); bits.push(t); await t.move(bx, Y0 + .36, wz - .2, 750, 2); G.sfx('pop'); }, after: T.du });
    }

    // 2. ĐẶT ĐÚNG CHỖ: trên dưới, trái phải; mức 3 suy từ hai vật đã vẽ
    const deco = []; let side = 1;
    {
      const [t, X, Y] = some(TK, 3), c = pick([0, 2]), r = L1 ? pick([0, 2]) : rnd(3), y3 = lv === 3 ? pick([0, 1, 2].filter(v => v !== r)) : 0, cells = L1 ? [0, 2].flatMap(a => [0, 2].map(b => [a, b])) : [0, 1, 2].flatMap(a => [0, 1, 2].map(b => [a, b]));
      if (lv === 3) deco.push(on(THING[X], CX[2 - c], CY[r]), on(THING[Y], CX[c], CY[y3]));
      if ([[c, r], ...(lv === 3 ? [[2 - c, r], [c, y3]] : [])].some(q => q[0] === 2 && q[1] === 2)) side = -1; const s0 = L1 ? pick(cells.filter(([a, b]) => a !== r || b !== c)) : [1, 1]; let cur = [...s0], fr = null, lines = null; const step = L1 ? 2 : 1, place = (ms = 350) => fr.move(bx + CX[cur[1]], CY[cur[0]] - .14, wz + .3, ms), mv = (dr, dc) => async () => { cur = [Math.max(0, Math.min(2, cur[0] + dr * step)), Math.max(0, Math.min(2, cur[1] + dc * step))]; await place(); };
      await m.make({ key: `cho-${lv}-${r}-${c}`, label: `Đặt ${t} ở ${HANG[r]}, ${COT[c]}`, at: AT, shot: MSHOT, okAt: [8.4, 2.6],
        build: api => {
          lines = on(p => { for (const x of L1 ? [0] : [-2.47, 2.47]) for (const i of range(9)) p.box(x, Y0 + .15 + i * .8, 0, .1, .45, .04, '#ffffff', { flat: 1 }); for (const y of L1 ? [6.65] : [5.43, 7.87]) for (const i of range(18)) p.box(-6.95 + i * .82, y, 0, .45, .1, .04, '#ffffff', { flat: 1 }); }, 0, .14);
          fr = lit(m.prop(p => { THING[t](p); for (const s of [-1, 1]) { p.box(s * 2.25, -1.12, 0, .2, 2.24, .2, SUN, { flat: 1 }); p.box(0, s * 1.12 - .1, 0, 4.7, .2, .2, SUN, { flat: 1 }); } }, bx + CX[cur[1]], CY[cur[0]] - .14, wz + .3, { shadow: false }));
          api.pad(0, -4.6, '⬆️', mv(-1, 0), LOW); api.pad(0, 1.5, '⬇️', mv(1, 0), LOW); api.pad(-4.2, -1.6, '⬅️', mv(0, -1), LOW); api.pad(4.2, -1.6, '➡️', mv(0, 1), LOW);
        },
        check: () => (cur[0] === r && cur[1] === c) || { r: cur[0], c: cur[1] }, reset: () => { cur = [...s0]; place().catch(() => {}); }, wrong: () => { cur = L1 ? [r, 2 - c] : [(r + 1) % 3, c]; place(60).catch(() => {}); },
        solve: async fast => { while (cur[1] !== c) { cur[1] += Math.sign(c - cur[1]) * step; await place(fast ? 60 : 700); } while (cur[0] !== r) { cur[0] += Math.sign(r - cur[0]) * step; await place(fast ? 60 : 700); } },
        ask: again => m.say([...(lv === 3 ? [S.o3(t, X), S.o3b(r < y3, Y)] : [L1 ? S.o1(t, r, c) : S.o2(t, r, c)]), ...(again ? [] : [T.ghep])]),
        explain: e => m.say([(L1 ? S.dang1 : S.dang2)(e.r, e.c), ...(lv === 3 ? [e.r === r ? T.dungHang : S.vat(X, HANG[r]), e.c === c ? T.dungCot : S.vat(Y, COT[c])] : [e.r === r ? T.dungHang : S.len(L1 ? TD[r] : HANG[r]), e.c === c ? T.dungCot : S.sang(L1 ? TP[c] : COT[c])])]),
        after: async () => { lines.remove(); fr.remove(); deco.push(on(THING[t], CX[c], CY[r])); await m.say(T.oRoi); } });
    }

    // tô màu theo ý mình, rồi bất ngờ: tranh chớp mắt và nhảy xuống
    let live = null; const color = await paint(pal.ten, c => { bits.splice(0).forEach(b => b.remove()); live = on(buddy(k, c)); }, true);
    C.freeze(true); m.shot({ x: bx, z: bz + 4, y: 4.8, yaw: 0, dist: 17, pitch: .2 }); await m.walk(bx - 3.4, bz + 8); P.yaw = 2.7; const s1 = m.say(T.chop); s1.catch(() => {});
    await m.tween(1500, u => { live.g.rotation.z = Math.sin(u * 30) * .06; live.g.scale.y = 1 + Math.abs(Math.sin(u * 12)) * .06; }); await s1; live.g.rotation.z = 0; live.g.scale.y = 1;
    const ghost = on(p => pal.parts.forEach((a, i) => { if (a[3] > .6) shape(p, a[0], a[1], a[2], .005, a[3], a[4], '#d9f2ff', { rz: a[6] || 0, line: 0, d: .02 }); }));
    G.sfx('star'); await Promise.all([live.move(bx + 1.5, 0, bz + 6, 900, 2.5), m.tween(900, u => live.g.scale.setScalar(1 - u * .5))]); C.shadow(live.g, 1.2);
    const splat = (x, z, r = .6) => m.prop(p => { p.disc(0, 0, r, color, .06, { seg: 14 }); for (const i of [0, 1, 2]) p.disc(Math.cos(i * 2.1 + x) * r * 1.35, Math.sin(i * 2.1 + x) * r * 1.35, r * .3, color, .06, { seg: 8 }); }, x, 0, z, { shadow: false }); splat(bx + 1.5, bz + 6);
    m.play('cheer', 900).catch(() => {}); await m.say([pal.hi, T.nha], who);
    for (const i of [1, 2, 3, 4]) { await live.move(bx + 1.5 + i * 3.4, 0, bz + 6 + i * 1.3, 330, 1.6); splat(live.x, live.z, .5); } live.g.visible = false;

    // ---------- lái xe theo vệt sơn
    const to = pick(Object.keys(DEST)), D = C.blocks[to], stop = { x: D.x + 12.5, z: D.z + 20.6 }; m.shot(null); free(); ghost.remove();
    { const pts = C.path(bx + 12.5, bz + 20.6, stop.x, stop.z, true); let left = 5, n = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.z - a.z); let d = left; for (; d < L && n < 14; d += 8, n++) splat(a.x + (b.x - a.x) * d / L, a.z + (b.z - a.z) * d / L, .75); left = d - L; } }
    await m.ride('buggy', { say: S.toi(DEST[to]) }); await m.go(stop, { icon: '🎨', r: 5.5 }); await m.say(T.denNoi); m.unride();

    // 3. TÌM CHỖ TRỐN: nghe lời đố về hình
    {
      const all = ['tron', 'tam', 'vuong', 'cn'], s = pick(all), list = lv === 3 ? all : [s, ...some(all.filter(x => x !== s && !(L1 && s === 'vuong' && x === 'cn') && !(L1 && s === 'cn' && x === 'vuong')), 2)];
      const stand = x => p => { const [w, h] = x === 'cn' ? [4, 2.1] : [2.9, 2.9]; shape(p, x, 0, h / 2 + .35, -1.75, w, h, SC[x], { d: .4, line: .14 }); p.box(0, .1, -1.7, 1.6, .3, .8, '#c98a5a'); };
      const ask = () => m.say([T.dau, ...(L1 ? [S.tron(s)] : lv === 2 ? [S.tron2(s)] : HIDE[s])], who);
      await m.choose({ key: `tron-${lv}-${s}`, label: `Tìm ${HINH[s]}`, at: to, options: list.map(x => ({ ok: x === s, s: x, html: icon(x), build: stand(x), y: 3.9 })), ask, explain: o => [FACT[o.s], S.timCo(s)],
        after: async () => { const e = P.x > D.x ? -1 : 1; live.x = P.x; live.z = P.z - 2.6; live.y0 = .14; live.g.position.set(P.x, .14, P.z - 2.6); live.g.visible = true; G.sfx('star'); await Promise.all([live.move(P.x + e * 2.9, 0, P.z + 1.4, 900, 4.6), m.say(T.thay, who)]); } });
      C.freeze(true); m.shot({ x: (P.x + live.x) / 2, z: P.z, y: 1.7, yaw: 0, dist: 10, pitch: .3 }); await m.say(T.buon, who); live.g.visible = false; m.shot(null); free();
    }
    await m.ride('buggy', { say: T.ve }); m.carry({ build: buddy(k, color, .4) }); await m.go({ x: bx + 12.5, z: bz + 20.6 }, { icon: '🏠', r: 5.5 }); m.unride(); m.carry(null);
    const seat = { x: bx + 9.6, z: bz + 3.4 }; live.x = P.x; live.z = P.z; live.g.position.set(P.x, 2, P.z); live.g.visible = true; live.move(seat.x, 0, seat.z, 900, 3).catch(() => {});
    const joy = () => live.move(seat.x, 0, seat.z, 500, 1.3).catch(() => {});

    // 4. VẼ NHÀ: nghe từng phần, chọn hình, theo thứ tự từ phần to nhất
    const hk = pick(Object.keys(HOME)), hm = HOME[hk], n4 = L1 ? 3 : 4, PS = hm.parts.slice(0, n4), rooms = [];
    if (hk === 'thuyen') deco.push(on(p => { p.box(0, 0, 0, 6.6, .75, .03, '#4bb8f0', { flat: 1 }); for (const i of range(7)) p.raw(g3('tron'), -2.85 + i * .95, .72, 0, .95, .5, .03, '#4bb8f0', { flat: 1 }); }, 0, Y0));
    {
      let pos = 0; const clue = i => { const [n, s] = PS[i]; return L1 ? S.buoc(n, s) : lv === 3 && s === 'tam' ? S.it(n, PS[0][0]) : S.buoc2(n, s); }, items = PS.map(([, s], i) => ({ s, pos: i, html: icon(s), ...LOW })); if (lv === 3) items.push({ s: 'ngu', html: icon('ngu'), ...LOW });
      await m.order({ key: `nha-${hk}-${lv}`, label: `Vẽ ${hm.ten} từ ${n4} hình`, at: AT, shot: SHOT, items, ask: again => m.say(again ? clue(pos) : [S.nhaCho(hm.ten, pal.ten), T.nghe, clue(0)]),
        explain: (o, i) => [FACT[o.s], clue(i), ...(lv === 3 && PS[i][1] === 'tam' ? [T.bonba] : [])],
        placed: async (o, i) => { const a = PS[i], t = lit(m.prop(room(hk, i, CREAM), P.x - a[2], 2 - a[3], P.z, { shadow: false })); rooms.push(t); joy(); await t.move(bx, Y0 + .16, wz - .23, 750, 2.5); pos = i + 1; if (pos < n4) await m.say(clue(pos)); }, after: () => m.say(T.dep, who) });
      await paint(hm.ten, c => { rooms.splice(0).forEach(x => x.remove()); hm.parts.forEach((_, i) => rooms.push(on(room(hk, i, c), 0, Y0 + .3))); });
    }

    // 5. VẼ THÊM ĐỒ: mỗi món vẽ từ hình nào (mức 3: hai hình nào)
    {
      let bins, items, i = 0;
      if (lv < 3) { const bs = L1 ? some(['tron', 'tam', 'vuong'], 2) : ['tron', 'tam', pick(['vuong', 'cn'])], x = rnd(3); bins = bs.map(s => ({ id: s, html: icon(s), ...LOW })); items = bs.flatMap((s, j) => some(Object.keys(TOY[s]), L1 || j !== x ? 2 : 1).map(t => ({ bin: s, t, pic: svg(TOY[s][t]) }))); }
      else { const x = rnd(3); bins = Object.keys(DUO).map(id => ({ id, html: duo(...id.split('-')), ...LOW })); items = Object.keys(DUO).flatMap((id, j) => some(Object.keys(DUO[id]), j === x ? 1 : 2).map(t => ({ bin: id, t, pic: svg(DUO[id][t][0]) }))); }
      items.forEach(o => { o.html = o.pic; }); const n = items.length;
      await m.sort({ key: `do-${lv}-${bins.map(b => b.id).join('-')}`, label: lv < 3 ? 'Món đồ vẽ từ hình nào' : 'Món đồ vẽ từ hai hình nào', at: AT, shot: SHOT, gap: lv === 3 ? 7 : 6.6, bins, items, ask: lv < 3 ? T.them : T.them2, show: o => m.say(S.mon(o.t)),
        explain: (o, b) => (lv < 3 ? [FACT[b.id], S.monLa(o.t, o.bin)] : [S.chon2(...b.id.split('-')), DUO[o.bin][o.t][1]]),
        placed: async o => { const x = -1.5 + (i++ - (n - 1) / 2) * 2.3, t = m.prop(p => p.sign(0, 0, 0, o.pic, { w: 2.1, h: 2.1, board: false }), P.x, 3, P.z, { shadow: false }); joy(); await Promise.all([t.move(bx + x, .4, wz - .02, 700, 2), m.say(lv < 3 ? S.tu(o.t, o.bin) : DUO[o.bin][o.t][1])]); }, after: () => m.say(T.nhieu, who) });
    }

    // 6. DÂY CỜ LẶP LẠI (mức 2, 3): đọc nhóm hình rồi vẽ tiếp
    const FY = Y0 + H + 1.35, flags = []; let total = 9;
    const rope = () => lit(m.prop(p => { p.box(0, -.72, -.25, W + .2, 1.45, .06, CREAM, { flat: 1 }); p.box(0, .58, -.12, W + .4, .09, .09, K); }, bx, FY - .14, wz - .3, { shadow: false }));
    if (L1) { rope(); for (const i of range(9)) flags.push(on(flag(['tron', 'tam', 'vuong'][i % 3], SC[['tron', 'tam', 'vuong'][i % 3]]), (i - 4) * 1.5, FY)); }
    else {
      const [a, b, c] = some(['tron', 'tam', 'vuong'], 3), u = lv === 2 ? pick([[a, b], [a, b, b], [a, a, b]]) : pick([[a, b, c], [a, a, b, c], [a, b, a, c]]), shown = u.length * 2 + (lv === 3 ? rnd(2) : 0), at = i => (i - (total - 1) / 2) * Math.min(1.5, 13.6 / total), want = i => u[i % u.length]; total = shown + 3; let mine = [], mp = [];
      rope(); for (const i of range(shown)) flags.push(on(flag(want(i), SC[want(i)]), at(i), FY)); const holes = range(3).map(i => on(p => { p.raw(g3('tron'), 0, 0, 0, .9, .9, .08, K, { flat: 1 }); p.raw(g3('tron'), 0, 0, .02, .76, .76, .08, '#ffffff', { flat: 1 }); }, at(shown + i), FY));
      const redo = () => { while (mp.length > mine.length) mp.pop().remove(); while (mp.length < mine.length) { const i = mp.length; mp.push(on(flag(mine[i], SC[mine[i]]), at(shown + i), FY, .16)); } holes.forEach((h, i) => { h.g.visible = i >= mine.length; }); }, add = s => () => { if (mine.length < 3) { mine.push(s); redo(); } };
      await m.make({ key: `co-${u.join('-')}`, label: `Vẽ tiếp dây cờ ${u.map(s => SHORT[s]).join(', ')}`, at: AT, shot: { ...MSHOT, y: 5.8, dist: 23, pitch: .38 }, okAt: [8, .6], build: api => { ['tron', 'tam', 'vuong'].forEach((s, i) => api.pad((i - 1) * 4.6, -2.6, icon(s), add(s), LOW)); api.pad(-8, .6, '↩️', () => { mine.pop(); redo(); }); },
        check: () => { const bad = mine.findIndex((s, i) => s !== want(shown + i)); return bad >= 0 ? { s: mine[bad] } : mine.length === 3 || { s: null }; }, reset: () => { mine = []; redo(); }, wrong: () => { mine = [want(shown), want(shown + 1), ['tron', 'tam', 'vuong'].find(s => s !== want(shown + 2))]; redo(); },
        solve: async fast => { mine = []; redo(); for (const i of [0, 1, 2]) { mine.push(want(shown + i)); redo(); if (!fast) { G.sfx('pop'); await m.nap(700); } } }, ask: [T.co, T.co2], explain: e => m.say([e.s ? S.saiCo(e.s) : T.thieu, S.nhom(u), T.docLai]), after: () => m.say([S.nhom(u), T.coXong]) });
      flags.push(...mp);
    }

    // ---------- khai hội: bạn ấy nhảy về tranh, bé ký tên, đèn và cờ sáng lên
    C.freeze(true); m.shot({ x: bx, z: bz + 3, y: 6, yaw: 0, dist: 22, pitch: .16 }); await m.walk(bx - 5.4, bz + 6.5); P.yaw = 2.6; await m.say(T.nhay, who); G.sfx('star');
    await Promise.all([live.move(bx + side * 2.9, Y0 + .2, wz + .45, 1100, 4), m.tween(1100, u => { live.g.scale.setScalar(.5 - u * .06); live.g.rotation.y = u * 2 * PI; })]); live.g.rotation.y = 0;
    on(p => p.sign(0, 0, 0, m.h, { w: 2.5, h: .9, bg: '#fffaf0', fg: '#e8485f', frame: '#e9b06a' }), 5.95, 1.1, .32); G.sfx('pop'); await m.say(T.ten);
    const col = Object.values(COL), bulbs = range(15).map(i => on(p => p.ball(0, 0, 0, .24, i % 2 ? '#fff3a0' : col[i % 7], { seg: 8 }), -7 + i, Y0 + H + .55, .3)); let t0 = C.now;
    const dance = t => { deco.forEach((d, i) => { d.g.rotation.z = Math.sin((t - t0) * 2.4 + i) * .16; }); flags.forEach((f, i) => { f.g.position.y = FY + Math.sin((t - t0) * 5 + i * .8) * .16; }); bulbs.forEach((b, i) => b.g.scale.setScalar(1 + Math.sin((t - t0) * 7 + i * 2) * .35)); live.g.rotation.z = Math.sin((t - t0) * 6) * .09; };
    C.W.ticks.add(dance); m.clean(() => C.W.ticks.delete(dance));
    range(12).forEach(i => { const x = bx - 8.5 + i * 1.55, b = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 7], { seg: 10, sy: 1.2 }); p.cyl(0, -1.3, 0, .02, .9, '#ffffff', { seg: 4 }); }, x, .8, bz + 3, { shadow: false }); b.move(x + (i % 3) - 1, 12.5 + (i % 4), bz + 1.8, 2600 + i * 160).catch(() => {}); });
    G.sfx('win'); m.play('cheer', 1800).catch(() => {}); await m.say(T.hoi); await m.nap(700);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(FACT), ...Object.values(HIDE).flat(), ...Object.keys(COL).map(S.mau), ...Object.values(DEST).map(S.toi)], sh = ['tron', 'tam', 'vuong', 'cn'], hs = Object.values(HOME), ps = Object.values(PAL);
    for (const k of Object.keys(PAL)) o.push(S.gan(k), PAL[k].hi, S.to(PAL[k].ten)); for (const s of sh) o.push(S.nhat(s), S.canCo(s), S.timCo(s), S.can(s), S.tron(s), S.tron2(s));
    for (const t of TK) { for (const x of TK) if (x !== t) o.push(S.o3(t, x)); for (const w of [...HANG, ...COT]) o.push(S.vat(t, w)); o.push(S.o3b(true, t), S.o3b(false, t)); for (const r of [0, 1, 2]) for (const c of [0, 2]) { o.push(S.o2(t, r, c)); if (r !== 1) o.push(S.o1(t, r, c)); } }
    for (const r of [0, 1, 2]) for (const c of [0, 1, 2]) { o.push(S.dang2(r, c)); if (r !== 1 && c !== 1) o.push(S.dang1(r, c)); } for (const w of [TD[0], TD[2], ...HANG]) o.push(S.len(w)); for (const w of [TP[0], TP[2], ...COT]) o.push(S.sang(w));
    for (const h of hs) { o.push(S.to(h.ten)); for (const p of ps) o.push(S.nhaCho(h.ten, p.ten)); for (const [n, s] of h.parts) { o.push(S.buoc(n, s), S.buoc2(n, s)); if (s === 'tam') o.push(S.it(n, h.parts[0][0])); } }
    for (const s in TOY) for (const t in TOY[s]) o.push(S.mon(t), S.monLa(t, s), S.tu(t, s)); for (const id in DUO) { o.push(S.chon2(...id.split('-'))); for (const t in DUO[id]) o.push(S.mon(t), DUO[id][t][1]); }
    const F = ['tron', 'tam', 'vuong']; for (const a of F) { o.push(S.saiCo(a)); for (const b of F) if (b !== a) { const c = F.find(x => x !== a && x !== b); for (const u of [[a, b], [a, b, b], [a, a, b], [a, b, c], [a, a, b, c], [a, b, a, c]]) o.push(S.nhom(u)); } }
    return [...new Set(o)];
  };

  C.mission({ id: 'vetranh', kid: 'bum', area: 've', skill: 've.hinh', title: 'Bức tranh biết chạy', icon: '🎨', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Hoạ sĩ chữ": Bum mang giày sơn, đi theo nét chữ khổng lồ trên giấy để viết tên một bạn (đúng chấm bắt đầu, đúng thứ tự nét).
// Viết xong chữ nào thì chữ đó mở mắt đứng dậy. Chữ o lăn đi mất, bé đuổi theo tới Nhà Hát. Đủ tên thì bạn ấy hiện ra thật.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);
  const RED = '#ff5d6c', SKY = '#3fb4f0', LEAF = '#63c95a', SUN = '#ffd23f', GRAPE = '#a57bf0', ORANGE = '#ff9f43', INKS = [RED, SKY, LEAF], RB = [RED, ORANGE, SUN, LEAF, SKY, GRAPE];

  // ---------- nét chữ, trong khung 100 x 100, y đi xuống. Mỗi nét là một dãy điểm theo đúng chiều viết
  const arc = (cx, cy, rx, ry, a, b) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / 15)); return range(n + 1).map(i => { const t = (a + (b - a) * i / n) * PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; }); };
  const o = (y0, y1, rx = 43, cx = 50) => arc(cx, (y0 + y1) / 2, rx, (y1 - y0) / 2, -90, -450);
  const hook = (x, y, k) => [...arc(x, y, 14 * k, 12 * k, -165, 60), [x, y + 24 * k]];
  // nét: { p: điểm, h: lời nhắc chiều viết, d: chấm sai [x, y, vì sao] }
  const GL = {
    V: [{ p: [[8, 0], [50, 100], [92, 0]], h: 'traiTruoc', d: [[92, 0, 'cuoi'], [50, 100, 'giua']] }],
    I: [{ p: [[50, 0], [50, 100]], h: 'doc', d: [[50, 100, 'cuoi']] }],
    O: [{ p: o(0, 100), h: 'dinh', d: [[50, 100, 'duoi'], [93, 50, 'giua']] }],
    C: [{ p: arc(52, 50, 45, 50, -38, -322), h: 'congTren', d: [[87, 81, 'cuoi'], [7, 50, 'giua']] }],
    H: [{ p: [[10, 0], [10, 100]], h: 'traiTruoc', d: [[90, 0, 'sau'], [10, 100, 'cuoi']] }, { p: [[90, 0], [90, 100]], h: 'doc', d: [[90, 100, 'cuoi'], [10, 50, 'sau']] }, { p: [[10, 50], [90, 50]], h: 'ngang', d: [[90, 50, 'cuoi']] }],
    E: [{ p: [[12, 0], [12, 100]], h: 'doc', d: [[12, 100, 'cuoi'], [88, 0, 'sau']] }, { p: [[12, 0], [88, 0]], h: 'ngangTren', d: [[88, 0, 'cuoi'], [12, 50, 'sau']] }, { p: [[12, 50], [78, 50]], h: 'ngang', d: [[78, 50, 'cuoi'], [12, 100, 'sau']] }, { p: [[12, 100], [88, 100]], h: 'ngang', d: [[88, 100, 'cuoi']] }],
    P: [{ p: [[16, 0], [16, 100]], h: 'doc', d: [[16, 100, 'cuoi'], [84, 28, 'sau']] }, { p: [[16, 0], [56, 0], ...arc(56, 28, 28, 28, -75, 90), [16, 56]], h: 'congTren', d: [[16, 56, 'cuoi']] }],
    D: [{ p: [[14, 0], [14, 100]], h: 'doc', d: [[14, 100, 'cuoi'], [88, 50, 'sau']] }, { p: [[14, 0], [42, 0], ...arc(42, 50, 46, 50, -75, 90), [14, 100]], h: 'congTren', d: [[14, 100, 'cuoi'], [88, 50, 'giua']] }],
    'Ô': [{ p: o(36, 100, 37), h: 'dinh', d: [[50, 100, 'duoi'], [18, 25, 'dauSau']] }, { p: [[18, 25], [50, 0], [82, 25]], h: 'mu', d: [[82, 25, 'cuoi'], [50, 100, 'than']] }],
    'Ơ': [{ p: o(16, 100, 38, 44), h: 'dinh', d: [[44, 100, 'duoi'], [86, 0, 'dauSau']] }, { p: [[86, 0], [97, 7], [98, 18], [90, 28], [76, 34]], h: 'rau', d: [[4, 8, 'raiTrai'], [44, 100, 'than']] }],
    'Ọ': [{ p: o(8, 72, 38), h: 'dinh', d: [[50, 72, 'duoi']] }, { p: [[50, 94], [50.5, 94]], h: 'nang', d: [[92, 8, 'nangTren']], cham: 1 }],
    huyen: [{ p: [[14, 0], [80, 24]], h: 'huyen', d: [[80, 24, 'cuoi']] }],
    hoi: [{ p: hook(50, 13, 1.2), h: 'hoi', d: [[50, 41.8, 'cuoi'], [20, 86, 'than']] }],
    // chỉ để vẽ, không đi
    L: [{ p: [[16, 0], [16, 100], [84, 100]] }], A: [{ p: [[50, 0], [8, 100]] }, { p: [[50, 0], [92, 100]] }, { p: [[24, 64], [76, 64]] }], X: [{ p: [[12, 0], [88, 100]] }, { p: [[88, 0], [12, 100]] }],
    K: [{ p: [[14, 0], [14, 100]] }, { p: [[84, 0], [14, 56]] }, { p: [[36, 40], [88, 100]] }], N: [{ p: [[12, 100], [12, 0], [88, 100], [88, 0]] }],
    S: [{ p: [...arc(50, 26, 33, 26, -35, -270), ...arc(50, 76, 35, 24, -90, 145)] }], B: [{ p: [[14, 0], [14, 100]] }, { p: [[14, 0], [50, 0], ...arc(50, 24, 26, 24, -75, 90), [14, 48]] }, { p: [[14, 48], [54, 48], ...arc(54, 74, 32, 26, -75, 90), [14, 100]] }],
    'Ò': [{ p: o(34, 100, 38) }, { p: [[24, 2], [66, 20]] }], 'Ổ': [{ p: o(54, 100, 36) }, { p: [[22, 46], [50, 28], [78, 46]] }, { p: hook(50, 8, .7) }],
  };
  const PRE = { huyen: [o(38, 100, 36)], hoi: [o(72, 100, 30), [[26, 64], [50, 52], [74, 64]]] };      // phần chữ đã viết sẵn, bé chỉ thêm dấu
  const TEN = { V: 'chữ vờ', I: 'chữ i', O: 'chữ o', C: 'chữ cờ', H: 'chữ hờ', E: 'chữ e', P: 'chữ pờ', D: 'chữ dờ', 'Ô': 'chữ ô', 'Ơ': 'chữ ơ', 'Ọ': 'chữ o có dấu nặng', huyen: 'dấu huyền', hoi: 'dấu hỏi', L: 'chữ lờ', A: 'chữ a', X: 'chữ xờ', K: 'chữ ca', N: 'chữ nờ', S: 'chữ sờ', B: 'chữ bờ' };
  const NET = { O: 'Chữ này viết một mạch là xong.', C: 'Chữ này viết một mạch là xong.', S: 'Chữ này viết một mạch là xong.', D: 'Một nét thẳng, rồi một nét cong.', P: 'Một nét thẳng, rồi một nét cong.', X: 'Hai nét thẳng bắt chéo nhau.', 'Ô': 'Một nét cong tròn, thêm một cái mũ.', 'Ơ': 'Một nét cong tròn, thêm một cái râu.', H: 'Hai nét thẳng, rồi một nét ngang.', A: 'Hai nét xiên, rồi một nét ngang.', E: 'Một nét thẳng, rồi ba nét ngang.' };
  const WORDS = {
    1: [{ w: 'voi', l: ['V', 'O', 'I'], hi: 'Chào cậu! Vòi tớ đựng toàn sơn đây!' }, { w: 'cò', l: ['C', 'O', 'huyen'], st: ['C', 'Ò'], hi: 'Chào cậu! Chân tớ dài như chữ i đấy!' }],
    2: [{ w: 'heo', l: ['H', 'E', 'O'], hi: 'Ụt ịt! Cho tớ nhảy vào vũng sơn nhé!' }, { w: 'cọp', l: ['C', 'Ọ', 'P'], hi: 'Gừm! Tớ dữ lắm, mà tớ hay nhột!' }],
    3: [{ w: 'dơi', l: ['D', 'Ơ', 'I'], xtra: 'O', hi: 'Chào cậu! Sao ai cũng đứng lộn ngược thế?' }, { w: 'hổ', l: ['H', 'Ô', 'hoi'], st: ['H', 'Ổ'], xtra: 'Ơ', hi: 'Gừm! Sọc của tớ toàn nét thẳng đấy!' }],
  };

  // kho chữ để xếp theo nét, đếm nét, tìm chữ viết đúng, tìm chữ thiếu nét
  const DE = { thang: ['I', 'V', 'H', 'E', 'L', 'A', 'X', 'K', 'N'], cong: ['O', 'C', 'S'], hai: ['D', 'P', 'B'] },
    DEM = { 1: ['O', 'C', 'S'], 2: ['D', 'P', 'X', 'Ô', 'Ơ'], 3: ['H', 'A'] }, VIETTHU = ['E', 'P', 'D', 'K', 'B'], BANET = ['H', 'A', 'E'];

  // ---------- câu nói
  const S = {
    moi: w => `Mình mời bạn ${w} tới chơi nhé.`, viet: k => `Con viết ${TEN[k]} thật to nhé.`, lan: k => `Ơ kìa! ${cap(TEN[k])} lăn mất rồi!`, thang: k => `${cap(TEN[k])} toàn nét thẳng.`, cong: k => `${cap(TEN[k])} toàn nét cong.`, hai: k => `${cap(TEN[k])} có cả nét thẳng và nét cong.`,
    may: (k, n) => `${cap(TEN[k])} có ${N[n]} nét.`, thu: k => `Chú viết ${TEN[k]} bằng đuôi. Chỉ một chữ đúng thôi.`, du: k => `${cap(TEN[k])} này đủ nét rồi.`, ten: w => `Con đi qua từng chữ để ghép tên bạn ${w}.`, danh: l => `Theo thứ tự ${l.map(k => TEN[k].replace('chữ ', '')).join(', ')} nhé.`, la: k => `Đây là ${TEN[k]}.`, can: k => `Bây giờ mình cần ${TEN[k]}.`, ra: w => `Bạn ${w} hiện ra thật rồi!`,
  };
  const HINT = {
    doc: 'Nét thẳng đi từ trên xuống dưới.', ngang: 'Nét ngang đi từ trái sang phải.', ngangTren: 'Nét ngang trên cùng viết trước.', traiTruoc: 'Con viết từ phía trên, bên trái trước.', dinh: 'Nét cong tròn bắt đầu từ trên đỉnh.', congTren: 'Nét cong này bắt đầu từ phía trên.',
    mu: 'Cái mũ đi từ trái, lên đỉnh, rồi sang phải.', rau: 'Cái râu nằm phía trên, bên phải.', nang: 'Dấu nặng nằm ở dưới chữ.', huyen: 'Dấu huyền đi từ trái, xuống bên phải.', hoi: 'Dấu hỏi bắt đầu từ phía trên.',
  };
  const WHY = { cuoi: 'Chấm này là chỗ kết thúc của nét.', giua: 'Chấm này ở giữa nét mất rồi.', duoi: 'Chấm này ở tận phía dưới.', sau: 'Nét ở chấm này viết sau con ạ.', dauSau: 'Viết xong thân chữ rồi mới thêm dấu.', than: 'Chỗ này là thân chữ, con viết xong rồi.', raiTrai: 'Chỗ này là bên trái của chữ.', nangTren: 'Chỗ này ở phía trên chữ.' };
  const THIEU = { E: 'Chữ này thiếu nét ngang ở giữa.', K: 'Chữ này thiếu nét xiên ở dưới.', P: 'Chữ này thiếu nét thẳng đứng.' }; THIEU.D = THIEU.B = THIEU.P;
  const T = {
    giay: 'Con giẫm vào vũng sơn để có giày sơn nhé.', luat: 'Nét đi từ trên xuống, từ trái sang phải.', cham: 'Con đứng vào chấm bắt đầu nhé.', giot: 'Con đi theo giọt sơn nhé.', tiep: 'Nét tiếp theo bắt đầu ở đâu?', day: 'Ô! Chữ mở mắt, đứng dậy kìa!',
    duoi: 'Con đi theo chữ nhé. Qua đường nhớ nhìn xe!', eo: 'Ôi, cô tưởng đây là vòng lắc eo!', x1: 'Con xếp chữ giúp cô nhé. Nét thẳng hay nét cong?', x2: 'Con xếp chữ giúp cô nhé. Nét thẳng, nét cong, hay cả hai?', x3: 'Con đếm xem mỗi chữ viết bằng mấy nét nhé.', veNha: 'Con đội chữ về Xưởng Vẽ nhé.',
    tim: 'Con tìm chữ viết đúng nhé.', guong: 'Chữ này bị quay ngược, như soi gương.', nho: 'Nét thẳng đứng phải ở bên trái cơ.', thieu3: 'Chú viết bằng đuôi nên có một chữ thiếu nét.', tim3: 'Con tìm chữ bị thiếu nét nhé.', bat: 'Con tinh mắt quá! Đuôi chú vụng thật.', nhay: 'Các chữ vui quá, nhảy lung tung rồi!', lem: 'Ha ha! Chú Khỉ Lem lem hết cả người rồi!',
  };
  const story = h => [`${h} ơi, hôm nay con làm hoạ sĩ chữ nhé!`, 'Con viết tên ai, bạn ấy sẽ hiện ra.'], end = 'Chữ của con sống động quá! Cám ơn hoạ sĩ chữ nhé!';

  // ---------- hình trên nhãn
  const line = (ps, w, c) => `<polyline points="${ps.map(a => a.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const glyph = (k, px = 120, c = RED, x = {}) => { const all = GL[k].map(s => s.p).filter((_, i) => i !== x.bo), pre = PRE[k] || [], g = pre.map(p => line(p, 13, '#d9cfbd')).join('') + all.map(p => line(p, 25, INK)).join('') + all.map(p => line(p, 15, c)).join(''); return `<svg viewBox="-14 -14 128 128" style="width:${px}px;height:${px}px;display:block">${x.lat ? `<g transform="translate(100 0) scale(-1 1)">${g}</g>` : g}</svg>`; };
  const pic = s => `<svg viewBox="0 0 130 120" style="width:130px;height:120px;display:block">${s}</svg>`, both = (d, c) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>`;
  const BIN = { thang: pic(both('M65 16V104', SKY)), cong: pic(both('M18 92A47 60 0 0 1 112 92', ORANGE)), hai: pic(both('M28 16V104', SKY) + both('M66 20A40 40 0 0 1 66 100', ORANGE)) };
  const netBin = n => pic(range(n).map(i => both(`M${65 + (i - (n - 1) / 2) * 36} 20V100`, INKS[i])).join(''));

  // ---------- hình khối
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE)), circ = () => own('c', t => new t.CircleGeometry(1, 16).rotateX(-PI / 2)), chev = () => own('v', t => { const s = new t.Shape([[-.55, -.4], [0, .1], [.55, -.4], [.55, 0], [0, .55], [-.55, 0]].map(a => new t.Vector2(...a))); return new t.ShapeGeometry(s).rotateX(-PI / 2).rotateY(PI); });
  // chia nhỏ một nét, giữ nguyên các góc
  const dense = (ps, d) => { const r = [ps[0]]; for (let i = 1; i < ps.length; i++) { const [a, b] = ps[i - 1], [x, y] = ps[i], n = Math.max(1, Math.ceil(hyp(x - a, y - b) / d)); for (let j = 1; j <= n; j++) r.push([a + (x - a) * j / n, b + (y - b) * j / n]); } return r; };
  // chữ đứng có mắt: gốc ở giữa chữ. nam: chữ nằm ngang
  const letter = (k, c, h = 3.6, nam = false) => p => {
    const q = h / 100, R = h * .095, top = GL[k][0].p; for (const s of GL[k]) for (const [x, y] of dense(s.p, 6)) { const a = (x - 50) * q, b = (50 - y) * q; if (nam) p.ball(a, 0, -b, R, c, { seg: 9 }); else p.ball(a, b, 0, s.cham ? R * 1.5 : R, c, { seg: 9 }); }
    if (nam) return; const m = top[0], e = h * .075, ex = (m[0] - 50) * q, ey = (50 - m[1]) * q;
    for (const s of [-1, 1]) { p.ball(ex + s * e * 1.05, ey + e * .3, R * .8, e, '#ffffff', { seg: 9 }); p.ball(ex + s * e * 1.05 + .02, ey + e * .25, R * .8 + e * .72, e * .52, INK, { seg: 8 }); }
  };
  const dropB = p => { p.ball(0, .75, 0, .62, SKY, { seg: 12 }); p.cone(0, 1.02, 0, .52, .95, SKY, { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .22, .92, .5, .17, '#ffffff', { seg: 8 }); p.ball(s * .22, .92, .64, .09, INK, { seg: 7 }); } p.ball(0, .62, .6, .1, '#ff9fb2', { seg: 6, sy: .6 }); };
  const dotB = p => { p.raw(circ(), 0, .2, 0, 1.3, 1, 1.3, INK, { flat: 1 }); p.raw(circ(), 0, .22, 0, 1.12, 1, 1.12, SUN, { flat: 1 }); p.raw(circ(), 0, .24, 0, .6, 1, .6, '#ffffff', { flat: 1 }); p.raw(circ(), 0, .26, 0, .3, 1, .3, ORANGE, { flat: 1 }); };
  const splat = (c, r = 1, y = .12) => p => { p.raw(circ(), 0, y, 0, r, 1, r, c, { flat: 1 }); for (let i = 0; i < 7; i++) { const a = i * .9 + r, d = r * (1.05 + (i % 3) * .22), q = r * (.36 - (i % 3) * .08); p.raw(circ(), Math.cos(a) * d, y, Math.sin(a) * d, q, 1, q, c, { flat: 1 }); } };

  // ---------- khách mời
  const stripes = (p, head) => { if (head) { for (const x of [-.2, 0, .2]) p.box(x, .98 - Math.abs(x) * .3, .42, .07, .2, .08, INK, { rx: -.5 }); for (const s of [-1, 1]) for (const y of [.42, .6]) p.box(s * .6, y, .14, .06, .07, .26, INK); } else for (const y of [.72, .95, 1.18]) for (const s of [-1, 1]) p.ball(s * (.47 - (y - .7) * .22), y, .06, .1, INK, { seg: 6, sy: .5, sz: 2.4 }); };
  const TIGER = { kind: 'cat', color: '#ff9a3c', top: '#ff9a3c', bottom: '#ff9a3c', belly: '#fff3df', s: 1.5, extraHead: p => stripes(p, 1), extraBody: p => stripes(p) };
  const LOOK = {
    voi: { kind: 'elephant', top: '#ffd23f', s: 1.6 }, heo: { kind: 'pig', top: '#6cc4f5', s: 1.5 }, 'cọp': TIGER, 'hổ': TIGER,
    'cò': { kind: 'duck', color: '#ffffff', top: '#ffffff', bottom: '#ffffff', shoes: '#ff7a4d', s: 1.25, extraHead: p => { p.cone(0, .46, .6, .17, 1.7, '#ff7a4d', { seg: 8, rx: PI / 2 + .12 }); }, extraBody: p => { for (const s of [-1, 1]) { p.cyl(s * .24, -1.7, 0, .09, 2, '#ff7a4d', { seg: 7 }); p.ball(s * .24, -1.65, .16, .2, '#ff7a4d', { seg: 7, sy: .4, sz: 1.6 }); } p.ball(0, .8, -.55, .34, INK, { seg: 8, sy: .6, sz: 1.3 }); } },
    'dơi': { kind: 'mouse', color: '#8a6fd0', top: '#6f54b8', bottom: '#6f54b8', belly: '#cdbbf5', tail: false, s: 1.4, extraBody: p => { for (const s of [-1, 1]) for (const [x, y, r] of [[.75, 1.2, .5], [1.25, 1.35, .46], [1.7, 1.55, .34]]) { p.ball(s * x, y, -.12, r, '#5a3f9e', { seg: 9, sz: .16 }); p.cone(s * x, y - r * 1.2, -.12, r * .5, r, '#5a3f9e', { seg: 5, rx: PI }); } } },
  };

  async function steps(m, lv) {
    const P = C.player, W = C.W, B = C.blocks.art, ax = B.x, az = B.z + 8, cz = az - 1, K = .098, seen = G.LS.get('city_vietchu', {}), WD = pick(WORDS[lv].filter(x => x.w !== seen[lv])), tele = C.auto && C.auto !== 'walk', stand = {}; let nth = 0; G.LS.set('city_vietchu', { ...seen, [lv]: WD.w });
    const loose = () => { while (P.frozen) C.freeze(false); }, wx = x => ax + (x - 50) * K, wz = y => cz + (y - 50) * K, tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
    const slots = (WD.st || WD.l), slotX = i => ax + (i - (slots.length - 1) / 2) * 4.6, SZ = az - 8.7;
    const put = (i, from, du) => { const k = du ? slots[i] : WD.l[i], r = m.prop(letter(k, INKS[i % 3]), from ? from.x : slotX(i), from ? from.y : 1.9, from ? from.z : SZ, { shadow: false }); stand[i] = r; return r; };
    const earOn = f => { const e = C.el.querySelector('.CT-ear'); if (!e) return; e.hidden = !f; e.onclick = f ? async () => { if (P.frozen) return; try { C.freeze(true); await f(); loose(); } catch (err) { } } : null; };

    // dải sơn: vẽ dần theo số điểm
    const ribbon = (w, r, c, y) => { const g = m.prop(p => w.forEach(a => p.raw(circ(), a.x - ax, y, a.z - cz, r, 1, r, c, { flat: 1 })), ax, 0, cz, { shadow: false }); return { ...g, remove: g.remove, set: n => { g.g.children[0].geometry.setDrawRange(0, n * 48); } }; };
    const world = ps => dense(ps, 4).map(([x, y]) => ({ x: wx(x), z: wz(y) }));

    // ===== VIẾT CHỮ: chọn chấm bắt đầu cho từng nét, rồi đi theo nét
    async function write(k) {
      const idx = nth++, col = INKS[idx % 3], ss = GL[k], n3 = lv === 1 ? 1 : 2; m.track({ key: 'viet-' + ({ 'Ô': 'oo', 'Ơ': 'ow', 'Ọ': 'onang' }[k] || k.toLowerCase()), label: 'Viết ' + TEN[k].replace('chữ ', '') });
      const shot = { x: ax, z: cz + 1, y: 0, yaw: 0, dist: 21, pitch: 1 }; await m.stage({ at: 'art', shot }, { n: 3 }); C.pal.spot = { x: ax + 8.4, z: az + 3.4 }; const home = { x: ax, z: cz + 7 }, back = () => (tele ? (C.tp(home.x, home.z), m.nap(20)) : m.walk(home.x, home.z));
      const keep = [m.prop(p => { p.box(0, -.05, 0, 12.4, .12, 12.6, INK); p.box(0, -.04, 0, 12, .13, 12.2, '#fffdf4', { flat: 1 }); }, ax, 0, cz, { shadow: false })];
      const trough = ps => { const w = world(ps); keep.push(ribbon(w, .86, '#cfc2a8', .1), ribbon(w, .72, '#efe6d2', .115)); }, paint = (ps, c) => { const w = world(ps), t = k === 'hoi' ? .52 : .9; keep.push(ribbon(w, t, INK, .14), ribbon(w, t - .16, c, .16)); };
      (PRE[k] || []).forEach(ps => paint(ps, INKS[(idx + 2) % 3])); if (lv < 3) ss.forEach(s => trough(s.p));
      keep.push(m.label(`<div class="CT-c item">${glyph(k, 120, col)}</div>`, { x: ax - 9.2, y: .5, z: cz + .6 }, { far: 300, ref: 21, max: 1.1 }));
      let wrong = 0, first = true; const wig = t => { const g = t.pad.g, x = t.x; m.tween(500, u => { g.position.x = x + Math.sin(u * 22) * .35 * (1 - u); }).catch(() => {}); };
      for (let j = 0; j < ss.length; j++) {
        const s = ss[j], w = world(s.p), a0 = s.p[0], opts = G.shuffle([{ ok: true, x: a0[0], y: a0[1] }, ...s.d.slice(0, n3).map(([x, y, why]) => ({ x, y, why }))]);
        const D = opts.map((q, i) => { const t = m.station({ pad: false, build: dotB, ok: q.ok, why: q.why }, wx(q.x), wz(q.y), i); t.r = 1.5; return t; }), all = () => D, right = D.find(t => t.o.ok); D.forEach(t => { t.armed = hyp(P.x - t.x, P.z - t.z) < t.r; });
        const ask = () => m.say(first ? [S.viet(k), ...(idx ? [] : [T.luat]), T.cham] : T.tiep);
        if (first) { await Promise.all([back(), ask()]); D.forEach(t => { t.armed = false; }); } else if (j === 1 && idx < 2) await ask(); loose(); earOn(ask); let tries = 0, guided = false;
        for (;;) {
          const t = await m.step(all, { bot: l => (C.auto === 'wrong' && tries < 2 && j === 0 && l.find(q => !q.o.ok && !q.armed)) || right, nag: () => ask().catch(() => {}) });
          if (t === right) break; t.armed = true; if (guided) { wig(t); G.sfx('wrong'); continue; }
          tries++; wrong++; earOn(null); C.freeze(true); wig(t); await m.oops();
          // giọt sơn chạy thử cho bé xem chiều của nét
          const sh = m.prop(dropB, w[0].x, 0, w[0].z, { shadow: false }), run = m.tween(2600, u => { const a = w[Math.min(w.length - 1, Math.floor(u * w.length))]; sh.g.position.set(a.x, .3, a.z); }); run.catch(() => {}); await m.say([WHY[t.o.why], HINT[s.h]]); await run; sh.remove(); await back();
          if (tries > 1) { guided = true; right.cls('glow', true); C.trailTo(right); await m.say(m.T.glow); } else await m.say(m.T.reask); loose(); earOn(ask);
        }
        C.trailTo(null); G.sfx('star'); D.forEach(t => t.kill()); if (lv === 3) trough(s.p);
        const inks = [ribbon(w, .9, INK, .14), ribbon(w, .72, col, .16)]; keep.push(...inks); inks.forEach(r => r.set(1));
        if (!s.cham) { const talk = first && !idx ? m.say(T.giot) : null; if (talk) talk.catch(() => {}); await follow(w, inks); if (talk) await talk; } first = false; G.sfx('pop');
      }
      earOn(null); C.freeze(true); await m.good(); m.score(wrong === 0);
      // chữ đứng dậy, mở mắt, nhảy lên hàng
      const mark = k === 'huyen' || k === 'hoi', at = mark ? 1 : idx; if (mark && stand[1]) stand[1].remove(); keep.forEach(x => x.remove()); C.shot({ x: ax, z: az - 5, y: 1.8, yaw: 0, dist: 17, pitch: .4 });
      const L = put(at, { x: ax, y: 1.2, z: cz }, mark); G.sfx('pop'); const pop = m.tween(900, u => { L.g.scale.setScalar(.3 + u * .9); L.g.rotation.x = -PI / 2 * (1 - u); }); if (!idx) await Promise.all([pop, m.say(T.day)]); else await pop; L.g.scale.setScalar(1); await L.move(slotX(at), 1.9, SZ, 700, 2.4); m.unstage(); return L;
    }

    // đi theo nét: sơn hiện tới đâu bé đi tới đó, giọt sơn nhảy phía trước
    function follow(w, inks) {
      const way = []; let acc = 0; for (let i = 1; i < w.length - 1; i++) { const a = Math.atan2(w[i].x - w[i - 1].x, w[i].z - w[i - 1].z), b = Math.atan2(w[i + 1].x - w[i].x, w[i + 1].z - w[i].z); acc += Math.abs(((b - a + PI * 3) % (2 * PI)) - PI); if (acc > .85) { way.push(i); acc = 0; } } way.push(w.length - 1);
      const ar = m.prop(p => { for (let i = 4; i < w.length - 1; i += 5) p.raw(chev(), w[i].x - ax, .13, w[i].z - cz, .9, 1, .9, '#ff9f43', { flat: 1, ry: Math.atan2(w[i + 1].x - w[i - 1].x, w[i + 1].z - w[i - 1].z) }); }, ax, 0, cz, { shadow: false });
      const drop = m.prop(dropB, w[0].x, 0, w[0].z, { sr: .6 }), last = w.length - 1; let i = 0, wi = 0, di = 0, t0 = C.now, idle = C.now, nag = 0;
      const goal = () => w[way[wi]], go = () => C.walkTo(goal().x, goal().z, { near: .3 });
      W.taps = [{ get x() { return goal().x; }, get z() { return goal().z; }, h: .7, px: 110, fn: () => { G.sfx('tap'); go(); } }];
      return m.guard(new Promise(res => {
        const stop = () => { W.ticks.delete(f); res(); }, f = now => {
          const dt = Math.min(.1, now - t0); t0 = now; if (tele) { const a = w[Math.min(last, i + 2)]; P.x = a.x; P.z = a.z; } else if (C.auto && !P.path) go();
          const was = i; while (i < last && hyp(P.x - w[i + 1].x, P.z - w[i + 1].z) < 1.1) i++; if (i !== was) { inks.forEach(r => r.set(i + 1)); idle = now; }
          while (wi < way.length - 1 && i >= way[wi] - 3) wi++; di = Math.min(way[wi], di + dt * 26); const a = w[Math.floor(di)]; drop.g.position.set(a.x, .3 + Math.abs(Math.sin(now * 6)) * .45, a.z);
          if (i >= last) return stop(); if (now - idle > 9 && nag < 3 && !G.isSpeaking()) { nag++; idle = now; C.trailTo(goal()); m.say(T.giot).catch(() => {}); }
        }; W.ticks.add(f); m.clean(stop);
      })).then(() => { W.taps = null; C.trailTo(null); ar.remove(); drop.remove(); C.halt(); });
    }

    // ===== CHỮ O LĂN MẤT: đuổi theo tới Nhà Hát, xếp chữ, đội chữ về
    async function chase(L, k, i) {
      const M = C.blocks.music, cat = C.who('nmusic'), mx = M.x - 8.6, mz = M.z + 5.5; C.freeze(true); C.shot({ x: ax + 3, z: az - 3, y: 1.8, yaw: 0, dist: 20, pitch: .42 }); const say = m.say(S.lan(k)); say.catch(() => {}); let sx = L.x;
      const roll = (x, z) => { const d = hyp(x - L.g.position.x, z - L.g.position.z); L.g.rotation.z -= d / 1.8 * (x >= L.g.position.x ? 1 : -1); L.g.position.x = x; L.g.position.z = z; };
      await m.tween(1500, u => { const a = u * PI * 1.5; roll(sx + Math.sin(a) * 4 * (1 - u * .3) + u * 9, SZ + 6 * Math.sin(u * PI)); }); await say; C.shot(null); m.unstage();
      const pts = C.path(L.g.position.x, L.g.position.z, mx, mz); let q = 1; const off = tick(() => { const g = L.g.position; if (q >= pts.length || hyp(g.x - P.x, g.z - P.z) > 9) return; const a = pts[q], d = hyp(a.x - g.x, a.z - g.z); if (d < .5) { q++; return; } const v = Math.min(d, .55); L.g.rotation.y = Math.atan2(-(a.z - g.z), a.x - g.x); L.g.rotation.z -= v / 1.8; g.x += (a.x - g.x) / d * v; g.z += (a.z - g.z) / d * v; });
      await m.go({ x: mx, z: mz }, { say: T.duoi, icon: '⭕', r: 4 }); off(); L.remove();
      // cô mèo lắc vòng bằng chữ
      C.freeze(true); C.shot({ x: cat.x + 1.5, z: cat.z + .6, y: 1.7, yaw: .35, dist: 9.5, pitch: .3 }); const ho = m.prop(letter(k, INKS[i % 3], 3.6, true), cat.x, 1.35, cat.z, { shadow: false }), o1 = tick(t => { ho.g.position.set(cat.x + Math.sin(t * 7) * .35, 1.55 + Math.sin(t * 3.5) * .12, cat.z + Math.cos(t * 7) * .35); ho.g.rotation.set(Math.cos(t * 7) * .16, t * 5, Math.sin(t * 7) * .16); });
      await m.say(T.eo, 'nmusic'); await m.nap(700); C.shot(null);
      const c = () => pick(RB); let bins, items;
      if (lv < 3) { const ids = lv === 1 ? ['thang', 'cong'] : ['thang', 'cong', 'hai']; bins = ids.map(id => ({ id, html: BIN[id] })); items = ids.flatMap((id, z) => some(DE[id], lv === 1 ? 2 : z ? 1 + (z === 2) : 2).map(l => ({ l, bin: id, html: glyph(l, 104, c()) }))); }
      else { bins = [1, 2, 3].map(n => ({ id: 'n' + n, html: netBin(n) })); items = [1, 2, 3].flatMap(n => some(DEM[n], n === 1 ? 1 : 2).map(l => ({ l, n, bin: 'n' + n, html: glyph(l, 104, c()) }))); }
      await m.sort({ key: 'xepnet-' + lv, label: lv < 3 ? 'Chữ nét thẳng, chữ nét cong' : 'Đếm số nét của chữ', at: 'music', bins, items, ask: again => m.say(T['x' + lv], 'nmusic'), explain: it => (lv < 3 ? S[it.bin](it.l) : [S.may(it.l, it.n), NET[it.l]]) });
      o1(); ho.remove(); m.carry({ build: letter(k, INKS[i % 3], 3.4, true) }); await m.go({ x: ax, z: az + 1 }, { say: T.veNha, icon: '🎨', r: 4 }); m.carry(null); const R = put(i, { x: P.x, y: 3, z: P.z }); await R.move(slotX(i), 1.9, SZ, 700, 2);
    }

    // ---------- vũng sơn
    C.freeze(false); const pud = m.prop(p => { splat(SKY, 1.9)(p); splat(RED, .9, .14)(p); }, ax, 0, az + 2, { shadow: false }); await m.go({ x: ax, z: az + 2 }, { say: [S.moi(WD.w), T.giay], icon: '👟', r: 1.8 }); C.jump(); G.sfx('star');
    range(9).forEach(i => { const a = i * .7, t = m.prop(p => p.ball(0, 0, 0, .28, RB[i % 6], { seg: 8 }), P.x, .4, P.z, { shadow: false }); t.move(P.x + Math.cos(a) * 3.2, 0, P.z + Math.sin(a) * 2.6, 700, 2.2).then(() => t.remove()).catch(() => {}); }); await m.nap(750); pud.remove();

    // ---------- viết từng chữ; chữ o lăn mất một lần; chú Khỉ Lem viết thử bằng đuôi
    for (let i = 0; i < WD.l.length; i++) {
      const k = WD.l[i], L = await write(k); if ('OÔƠỌ'.includes(k)) {
        await chase(L, k, i);
        if (lv === 2) { const g = pick(VIETTHU), miss = { E: 2, P: 0, D: 0, K: 2, B: 0 }[g], col = pick(RB), O = [{ ok: true, html: glyph(g, 128, col) }, { why: 'guong', html: glyph(g, 128, col, { lat: 1 }) }]; O.push({ why: 'thieu', html: glyph(g, 128, col, { bo: miss }) }); await m.choose({ key: 'dung-' + g.toLowerCase(), label: 'Chữ viết đúng: ' + g, options: O, ask: [S.thu(g), T.tim], explain: q => (q.why === 'guong' ? [T.guong, T.nho] : THIEU[g]), after: T.bat }); }
        if (lv === 3) { const [a, b, d] = G.shuffle(BANET), bo = 2; await m.choose({ key: 'thieu-' + a.toLowerCase(), label: 'Tìm chữ thiếu nét: ' + a, options: [{ ok: true, html: glyph(a, 128, pick(RB), { bo }) }, ...[b, d].map(g => ({ g, html: glyph(g, 128, pick(RB)) }))], ask: [T.thieu3, T.tim3], explain: q => [S.du(q.g), NET[q.g]], after: T.bat }); }
      }
    }

    // ---------- chữ nhảy lung tung, ghép lại tên
    C.freeze(true); C.shot({ x: ax, z: az - 6, y: 1.8, yaw: 0, dist: 17, pitch: .35 }); const dance = m.say(T.nhay); dance.catch(() => {}); const SL = slots.map((_, i) => stand[i]); await m.tween(1900, u => SL.forEach((r, i) => { r.g.position.y = 2.04 + Math.abs(Math.sin(u * 14 + i)) * 1.6; r.g.position.x = slotX(i) + Math.sin(u * 9 + i * 2) * 1.6; r.g.rotation.z = Math.sin(u * 16 + i) * .5; })); await dance; SL.forEach(r => r.remove()); m.unstage();
    const its = WD.l.map((k, pos) => ({ k, pos, html: glyph(k, 116, INKS[pos % 3]) })); if (WD.xtra) its.push({ k: WD.xtra, html: glyph(WD.xtra, 116, GRAPE) });
    await m.order({ key: 'ghep-' + { voi: 'voi', 'cò': 'co', heo: 'heo', 'cọp': 'cop', 'dơi': 'doi', 'hổ': 'ho' }[WD.w], label: 'Ghép tên: ' + WD.w, items: its, ask: again => m.say([S.ten(WD.w), ...(lv === 1 ? [S.danh(WD.l)] : [])]), explain: (q, p) => [S.la(q.k), S.can(WD.l[p])] });

    // ---------- bạn ấy hiện ra, sơn bắn tung toé
    C.freeze(true); while (P.frozen > 1) C.freeze(false); const chu = C.who('nart'), hm = chu.home; m.clean(() => { chu.x = hm.x; chu.z = hm.z; chu.yaw = hm.yaw; }); C.shot({ x: ax, z: az - 4.4, y: 3.1, yaw: 0, dist: 20, pitch: .26 }); C.pal.spot = { x: ax + 6.4, z: az - 1.5 }; slots.forEach((_, i) => { put(i, null, true); stand[i].move(slotX(i), 5.9, SZ, 900).catch(() => {}); }); const den = m.npcTo('nart', ax - 5.6, az - 3.4, 7); den.catch(() => {}); await m.walk(ax + 3.8, az - .4); P.yaw = PI;
    const bat = WD.w === 'dơi', stork = WD.w === 'cò', gx = ax - .4, gz = az - 3.4, y0 = stork ? 2 : 0, gu = m.prop(bat ? p => { for (const s of [-1, 1]) p.cyl(s * 2.6, 0, 0, .16, 5.2, '#a8653a', { seg: 8 }); p.cyl(-2.8, 5.1, 0, .16, 5.6, '#c98a4b', { seg: 8, rz: -PI / 2 }); } : () => {}, gx, 0, gz), v = C.villager(LOOK[WD.w]), hold = new window.THREE.Group(); hold.add(v.g); gu.g.add(hold); let anim = 'wave';
    if (bat) { hold.rotation.z = PI; hold.position.y = 5.1; } else hold.position.y = y0; tick(t => v.pose(anim, t));
    const pd = m.prop(splat(GRAPE, 2.4, .1), gx, 0, gz, { shadow: false }); G.sfx('win'); const ra = m.say(S.ra(WD.w)); ra.catch(() => {}); await m.tween(1000, u => { gu.g.scale.setScalar(Math.max(.05, u)); gu.g.rotation.y = (1 - u) * 9; pd.g.scale.setScalar(.2 + u * .8); }); gu.g.rotation.y = 0; await ra; await Promise.all([den, m.say(WD.hi)]); anim = 'cheer';
    const LEM = [[-.35, 2.5], [.3, 1.5], [-.3, 1.7], [.35, 2.75]], spot = []; for (let k = 0; k < 400 && spot.length < 13; k++) { const a = { x: ax + (Math.random() * 2 - 1) * 9, z: az - 2 + Math.random() * 7 }; if (spot.every(q => hyp(q.x - a.x, q.z - a.z) > 2.6 - k * .003)) spot.push(a); }
    const to = [...LEM.map(([x, y]) => ({ x: chu.x + x, y, z: chu.z + .6, hit: 1 })), ...spot.map(a => ({ ...a, y: 0 }))];
    const fly = Promise.all(to.map(async (a, i) => {
      await m.nap(i * 70); const c = RB[i % 6], b = m.prop(p => p.ball(0, 0, 0, .34, c, { seg: 9 }), gx, stork ? 4.6 : bat ? 2.6 : 2.4, gz + .8, { shadow: false }); await b.move(a.x, a.y, a.z, 800, 2.6); b.remove(); G.sfx('pop');
      if (!a.hit) { m.prop(splat(c, .7 + (i % 3) * .2, .11 + i * .004), a.x, 0, a.z, { shadow: false }); return; }
      const v = m.prop(p => { p.ball(0, 0, 0, .3, c, { seg: 9, sz: .5 }); p.ball(.2, -.24, 0, .13, c, { seg: 7, sz: .5 }); }, a.x, a.y, a.z, { shadow: false }); v.g.updateMatrixWorld(true); chu.g.updateMatrixWorld(true); chu.v.g.attach(v.g); m.clean(() => v.g.removeFromParent());
    })); fly.catch(() => {});
    m.play('cheer', 1500).catch(() => {}); await fly; await m.say(T.lem); await m.nap(500);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const r = [...Object.values(T), ...Object.values(HINT), ...Object.values(WHY), ...Object.values(NET), ...Object.values(THIEU)], ws = Object.values(WORDS).flat();
    for (const w of ws) { r.push(S.moi(w.w), S.ten(w.w), S.danh(w.l), S.ra(w.w), w.hi); for (const k of w.l) r.push(S.viet(k), S.la(k), S.can(k), ...('OÔƠỌ'.includes(k) ? [S.lan(k)] : [])); if (w.xtra) r.push(S.la(w.xtra)); }
    for (const b in DE) DE[b].forEach(k => r.push(S[b](k))); for (const n in DEM) DEM[n].forEach(k => r.push(S.may(k, n))); VIETTHU.forEach(k => r.push(S.thu(k))); BANET.forEach(k => r.push(S.du(k)));
    return [...new Set(r)];
  };
  C.mission({ id: 'vietchu', kid: 'bum', area: 'tv', skill: 'tv.chu', title: 'Hoạ sĩ chữ và chữ o biết lăn', icon: '🖌️', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Truyện "Vịt con tìm mẹ" (4 chặng, city_m_vitcon1..4.js): hình nhân vật và đạo cụ sân khấu dùng chung, C.VIT
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const INK = '#2b2140', BEAK = '#ff8a2b', YEL = '#ffdf57', WING = '#ffc531', SCARF = '#ff5d7a', DOT = '#fff6e2', SHELL = '#fff3dc';
  const eyes = (p, y, z, dx, r, cheek = 1) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8, sy: 1.2 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); if (cheek) p.ball(s * dx * 1.75, y - r * 1.9, z - r * 1.1, r * 1.05, '#ff9fb2', { seg: 6, sz: .5 }); } };
  // đầu cử động: st.talk = 1 gật gật khi kêu, st.eat = 1 cúi ăn, st.look = góc quay sang bên, st.sad = 1 cúi đầu
  const nod = st => (g, t) => { g.rotation.x = st.eat ? .35 + sin(t * 14) * .25 : st.talk ? sin(t * 16) * .16 - .1 : st.sad ? .3 : sin(t * 1.9) * .05; g.rotation.z = sin(t * 1.2) * .06; g.rotation.y += ((st.look || 0) - g.rotation.y) * .12; };

  // ---------- nhân vật: mặt quay về +z, vẽ quanh gốc, chân chạm đất. st là hộp trạng thái riêng của từng con
  const A = {
    // Chíp: vịt con vàng, đội nửa vỏ trứng, khăn hồng chấm bi; cao khoảng 1.9
    chip(p, st = {}) {
      for (const s of [-1, 1]) { p.cyl(s * .22, .05, 0, .06, .3, BEAK, { seg: 5 }); p.ball(s * .22, .07, .14, .17, BEAK, { seg: 7, sy: .35, sz: 1.4 }); p.ball(s * .5, .62, -.05, .24, WING, { seg: 8, sy: .75, sz: 1.35, rz: s * .3 }); }
      p.ball(0, .62, 0, .5, YEL, { seg: 14, sy: .92, sz: 1.12 }); p.ball(0, .84, -.55, .17, YEL, { seg: 7, sy: 1.2 });
      p.cyl(0, .96, .12, .4, .16, SCARF, { seg: 14, r2: .36 }); p.box(.2, .66, .44, .17, .36, .07, SCARF, { rx: -.2, rz: .15 }); for (const [x, y, z] of [[-.2, 1.04, .47], [.02, 1.04, .5], [.22, .78, .5]]) p.ball(x, y, z, .04, DOT, { seg: 5 });
      p.part(0, 1.06, .14, q => { q.ball(0, .32, 0, .47, YEL, { seg: 16 }); q.ball(0, .22, .49, .19, BEAK, { seg: 9, sy: .4, sz: 1.15 }); q.ball(0, .15, .45, .14, '#e8701c', { seg: 8, sy: .4 }); eyes(q, .38, .4, .2, .08); eggCap(q, .5, -.04, .5); }, nod(st));
    },
    // Vịt mẹ: trắng, to, khăn hồng chấm bi giống hệt Chíp, giỏ mây; cao khoảng 3.3. hat(p): vẽ thêm trên đầu
    mum(p, st = {}, o = {}) {
      const W = '#ffffff'; for (const s of [-1, 1]) { p.cyl(s * .36, .08, 0, .1, .45, BEAK, { seg: 6 }); p.ball(s * .36, .1, .24, .32, BEAK, { seg: 8, sy: .35, sz: 1.4 }); p.ball(s * .92, 1.1, -.1, .44, '#e3ebf8', { seg: 9, sy: .75, sz: 1.5, rz: s * .25 }); }
      p.ball(0, 1.08, 0, .95, W, { seg: 16, sy: .86, sz: 1.22 }); tail(p, 1.45, -1.1); p.cyl(0, 1.45, .45, .4, .8, W, { r2: .32, seg: 12 });
      p.cyl(0, 1.75, .48, .52, .22, SCARF, { seg: 16, r2: .46 }); p.box(.28, 1.2, .98, .26, .62, .1, SCARF, { rx: -.16, rz: .14 }); for (const [x, y, z] of [[-.3, 1.86, .93], [0, 1.86, 1], [.27, 1.68, 1.02], [.3, 1.4, 1.05]]) p.ball(x, y, z, .06, DOT, { seg: 5 });
      p.part(0, 2.14, .52, q => { q.ball(0, .34, 0, .64, W, { seg: 16 }); q.ball(0, .2, .68, .29, BEAK, { seg: 10, sy: .38, sz: 1.2 }); q.ball(0, .1, .62, .22, '#e8701c', { seg: 8, sy: .38 }); eyes(q, .44, .55, .26, .1); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) q.box(s * (.37 + i * .035), .5 - i * .07, .5 - i * .02, .15, .035, .035, INK, { rz: s * (.55 - i * .4) }); if (o.hat) q.at(0, .86, -.04, 0, o.hat); else for (const [x, h] of [[-.1, .2], [0, .28], [.1, .2]]) q.ball(x, .96, -.04, .08, W, { seg: 6, sy: h / .08, rz: -x * 4 }); }, nod(st));
    },
    // chỉ cái đuôi mẹ thò ra (để trốn sau vật khác); đuôi hướng +x, st.wag = 1 thì ngoáy
    mumTail(p, st = { wag: 1 }) { p.part(0, 1.1, 0, q => { q.at(-.3, 0, 0, -PI / 2, r => { r.ball(0, 0, .2, .8, '#ffffff', { seg: 14, sy: .86 }); tail(r, .35, -.62, 1.25); }); }, (g, t) => { g.rotation.y = st.wag ? sin(t * 11) * .22 : 0; g.rotation.z = sin(t * 2.2) * .06; }); },
    // thú to đứng bốn chân: 'cow' 'pig' 'sheep' 'horse'
    cow(p, st = {}) { beast(p, st, { body: '#ffffff', leg: '#ffffff', hoof: '#6b4a35', spot: '#4a3a3a', snout: '#ffb3c4', horn: '#f3dca6', bell: 1, ear: '#4a3a3a' }); },
    pig(p, st = {}) { beast(p, st, { s: .82, body: '#ffb0c4', leg: '#ff9db6', hoof: '#c9688a', snout: '#ff86a6', disc: 1, ear: '#ff8fae', tri: 1, curl: 1 }); },
    sheep(p, st = {}) { beast(p, st, { s: .88, body: '#fff8ee', leg: '#5a4a58', hoof: '#3f3342', wool: 1, face: '#5a4a58', snout: '#76647a', ear: '#5a4a58' }); },
    horse(p, st = {}) { beast(p, st, { s: 1.02, body: '#c98446', leg: '#b5723a', hoof: '#5a3a22', snout: '#f0c79a', mane: '#5a3424', ear: '#c98446', tri: 1 }); },
    frog(p, st = {}) {
      const c = '#6fd04f'; for (const s of [-1, 1]) { p.ball(s * .62, .3, -.05, .38, c, { seg: 9, sy: .8, sz: 1.2 }); p.ball(s * .55, .1, .42, .22, '#5bbd3e', { seg: 7, sy: .4, sz: 1.4 }); } p.ball(0, .62, 0, .66, c, { seg: 14 }); p.ball(0, .52, .3, .47, '#e4f9c4', { seg: 10 });
      p.part(0, 1, .05, q => { q.ball(0, .38, .05, .7, c, { seg: 14, sy: .75 }); for (const s of [-1, 1]) { q.ball(s * .36, .9, .15, .27, c, { seg: 9 }); q.ball(s * .36, .93, .31, .19, '#ffffff', { seg: 8 }); q.ball(s * .36, .93, .45, .1, INK, { seg: 7 }); q.ball(s * .5, .3, .57, .13, '#ff9fb2', { seg: 6, sz: .5 }); } smile(q, .24, .72, .3, '#a8434f'); }, nod(st));
    },
    owl(p, st = {}) {
      const B = '#a97c50', D = '#7d5835'; for (const s of [-1, 1]) { p.ball(s * .28, .1, .25, .2, '#ffb03a', { seg: 7, sy: .4, sz: 1.3 }); p.ball(s * .74, .95, -.02, .34, D, { seg: 9, sx: .6, sy: 1.6, sz: 1.1, rz: s * .15 }); }
      p.ball(0, .95, 0, .8, B, { seg: 14, sy: 1.08 }); p.ball(0, .85, .28, .62, '#f3dfbd', { seg: 12, sy: 1.05 }); for (const [x, y] of [[-.25, 1], [.05, 1.05], [.3, .95], [-.1, .75], [.2, .7]]) p.ball(x, y, .84 - Math.abs(x) * .2, .07, '#c99a63', { seg: 5, sy: 1.3, sz: .5 });
      p.part(0, 1.6, .05, q => { q.ball(0, .4, 0, .74, B, { seg: 16, sy: .88 }); for (const s of [-1, 1]) { q.ball(s * .32, .46, .46, .34, '#fff3da', { seg: 12, sz: .55 }); q.ball(s * .3, .46, .64, .17, INK, { seg: 9, sz: .6 }); q.ball(s * .3 + .05, .53, .73, .06, '#ffffff', { seg: 5 }); q.cone(s * .46, .82, 0, .18, .5, D, { seg: 5, rz: -s * .4 }); } q.cone(0, .36, .66, .13, .32, '#ffb03a', { seg: 5, rx: PI * .8 }); }, nod(st));
    },
    crab(p, st = {}) {
      const R = '#ff6a4d'; p.ball(0, .6, 0, .78, R, { seg: 14, sy: .62, sz: .8 }); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.cyl(s * .55, .42, -.25 + i * .28, .08, .62, '#e8512f', { seg: 5, rz: s * (2.2 - i * .1) }); p.cyl(s * .3, .95, .3, .05, .35, R, { seg: 5 }); p.ball(s * .3, 1.38, .32, .19, '#ffffff', { seg: 9 }); p.ball(s * .3, 1.4, .46, .1, INK, { seg: 7 }); p.ball(s * .5, .62, .5, .11, '#ff9fb2', { seg: 6, sz: .5 }); } smile(p, .56, .6, .18, '#8a2a22');
      p.part(0, .75, .1, q => { for (const s of [-1, 1]) { q.cyl(s * .75, 0, .1, .1, .5, R, { seg: 6, rz: -s * .8 }); q.ball(s * 1.18, .5, .15, .3, R, { seg: 9, sy: 1.1, sz: .7 }); q.cone(s * 1.06, .66, .15, .14, .42, R, { seg: 6, rz: s * .25 }); q.cone(s * 1.34, .64, .15, .12, .38, '#e8512f', { seg: 6, rz: -s * .35 }); } }, (g, t) => { g.rotation.z = sin(t * (st.talk ? 14 : 3)) * .1; g.position.y = .75 + Math.abs(sin(t * (st.talk ? 14 : 3))) * .12; });
    },
  };
  function smile(p, y, z, r, c) { p.raw(new p.T.TorusGeometry(1, .13, 5, 12, PI * .8).rotateZ(PI * 1.1), 0, y + r * .5, z, r, r * .6, r * .5, c); }
  function tail(p, y, z, k = 1) { for (const [a, b, r] of [[0, 0, .34], [.24, -.2, .25], [.5, -.26, .17], [.68, -.16, .1]]) p.ball(0, y + a * k, z + b * k, r * k, '#ffffff', { seg: 8 }); }
  // nửa vỏ trứng úp trên đầu, mép răng cưa
  function eggCap(p, y, z, r, c = SHELL) { p.raw(new p.T.SphereGeometry(r, 14, 6, 0, PI * 2, 0, PI / 2), 0, y, z, .98, 1.02, .98, c); for (let i = 0; i < 9; i++) p.cone(cos(i * .698) * r * .9, y + .03, z + sin(i * .698) * r * .9, .16, .17, c, { seg: 3, rx: PI }); for (const [a, h] of [[.5, .3], [2, .22], [3.6, .32], [5, .2]]) p.ball(cos(a) * r * .8, y + h, z + sin(a) * r * .8, .07, '#8fd0c4', { seg: 6 }); }
  function beast(p, st, o) {
    p.at(0, 0, 0, 0, () => {
      for (const s of [-1, 1]) for (const z of [-.8, .72]) { p.cyl(s * .46, 0, z, .23, .26, o.hoof, { seg: 8 }); p.cyl(s * .46, .24, z, .2, .85, o.leg, { seg: 8 }); }
      if (o.wool) { p.ball(0, 1.4, 0, .95, o.body, { seg: 12, sy: .85, sz: 1.3 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, u = -1 + i / 7.5; p.ball(cos(a) * .72, 1.45 + sin(a) * .58, u * .95, .42, i % 2 ? '#ffffff' : o.body, { seg: 7 }); } } else p.ball(0, 1.42, 0, .95, o.body, { seg: 14, sy: .86, sz: 1.36 });
      if (o.spot) for (const [x, y, z, r] of [[-.55, 1.75, -.35, .5], [.58, 1.6, .15, .46], [.35, 1.88, -.8, .42]]) p.ball(x, y, z, r, o.spot, { seg: 9 });
      if (o.curl) { p.ring(0, 1.6, -1.34, .16, .06, o.leg, { seg: 10, ry: .9 }); p.ring(.06, 1.74, -1.42, .12, .05, o.leg, { seg: 10, ry: 1.2 }); } else if (o.mane) for (let i = 0; i < 4; i++) p.ball(0, 1.75 - i * .3, -1.32 - sin(i) * .16, .22, o.mane, { seg: 7, sy: 1.3 }); else if (!o.wool) { p.cyl(0, .95, -1.38, .06, .85, o.body, { seg: 5, rx: -.25 }); p.ball(0, .9, -1.36, .17, o.spot || o.leg, { seg: 6, sy: 1.4 }); }
      if (o.mane) p.cyl(0, 1.55, .85, .42, 1, o.body, { seg: 10, r2: .34, rx: .45 });
      const hy = o.mane ? 2.45 : 2.1, f = o.face || o.body;
      p.part(0, hy, 1.12, q => { q.at(0, 0, 0, 0, () => {
        q.ball(0, .1, .15, .66, f, { seg: 14 }); if (o.spot) q.ball(.32, .36, .42, .36, o.spot, { seg: 8 });
        for (const s of [-1, 1]) { if (o.tri) q.cone(s * .4, .56, .12, .2, .42, o.ear, { seg: 5, rz: -s * .35 }); else q.ball(s * .8, .28, .1, .28, o.ear, { seg: 8, sy: .55, sz: .5, rz: -s * .3 }); if (o.horn) q.cone(s * .34, .64, .1, .12, .4, o.horn, { seg: 6, rz: -s * .3 }); if (f !== '#ffffff') { q.ball(s * .26, .28, .68, .2, '#ffffff', { seg: 9, sz: .55 }); } }
        if (o.disc) { q.cyl(0, -.08, .72, .32, .24, o.snout, { seg: 14, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .12, -.08, .97, .065, '#b8446a', { seg: 6 }); } else { q.ball(0, -.18, o.mane ? .74 : .64, .45, o.snout, { seg: 11, sy: .72, sz: o.mane ? 1.15 : 1 }); for (const s of [-1, 1]) q.ball(s * .16, -.12, o.mane ? 1.2 : 1.04, .06, '#8a4358', { seg: 5 }); }
        if (o.wool) for (let i = 0; i < 6; i++) q.ball(cos(i * 1.05) * .32, .66 + (i % 2) * .08, sin(i * 1.05) * .26, .3, '#ffffff', { seg: 7 });
        if (o.mane) for (let i = 0; i < 5; i++) q.ball(0, .75 - i * .22, .1 - i * .2, .24, o.mane, { seg: 7 });
        eyes(q, .28, .8, .26, .115, !o.face); if (o.bell) q.ball(0, -.66, .35, .2, '#ffd23f', { seg: 8 });
      }, o.s || 1); }, nod(st));
    }, o.s || 1);
  }

  // ---------- đồ vật dùng chung
  const O = {
    feather(p) { p.cyl(0, .1, 0, .035, 1.5, '#cfd9ea', { seg: 5, rz: -.35 }); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.ball(.2 + i * .06 + s * .13, .5 + i * .15, 0, .17 - Math.abs(i - 2) * .015, i % 2 ? '#ffffff' : '#eef3fc', { seg: 7, sy: 1.5, sz: .35, rz: s * -.8 }); },   // lông vịt trắng, to
    heart(p) { for (const s of [-1, 1]) p.ball(s * .22, .3, 0, .3, '#ff5d86', { seg: 10 }); p.cone(0, .24, 0, .48, .62, '#ff5d86', { seg: 12, rx: PI }); },
    // dấu chân vịt in trên đất, mũi hướng +z; to thì s lớn. Đặt sát đất
    foot(p, c = '#c98f45') { for (const a of [-.5, 0, .5]) p.at(0, 0, 0, a, q => { q.raw(new q.T.CylinderGeometry(1, 1, 1, 12), 0, .06, .42, .13, .07, .46, c, { flat: 1 }); q.raw(new q.T.CylinderGeometry(1, 1, 1, 8), 0, .06, .86, .1, .08, .1, c, { flat: 1 }); }); p.raw(new p.T.CylinderGeometry(1, 1, 1, 14), 0, .05, .3, .34, .06, .36, c, { flat: 1 }); },
  };

  // ---------- tiếng kêu tự tạo (ngắn, vui, không giật mình)
  const N = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, later = (ms, ...a) => setTimeout(() => N(...a), ms);
  const S = {
    chip() { N(1500, .08, 'sine', .1, 2000); later(140, 1600, .1, 'sine', .1, 2200); }, quack() { N(330, .16, 'sawtooth', .09, 220); later(220, 330, .2, 'sawtooth', .09, 200); }, farQuack() { N(330, .16, 'sawtooth', .03, 220); later(240, 330, .2, 'sawtooth', .03, 200); },
    moo() { N(150, .9, 'sawtooth', .08, 110); }, oink() { N(210, .12, 'square', .06, 320); later(190, 210, .14, 'square', .06, 300); }, baa() { for (let i = 0; i < 5; i++) later(i * 90, 420, .09, 'sawtooth', .06, 360); }, neigh() { N(900, .5, 'sawtooth', .05, 380); },
    ribbit() { N(140, .12, 'square', .07, 230); later(170, 160, .16, 'square', .07, 260); }, hoo() { N(390, .28, 'sine', .16, 350); later(380, 390, .5, 'sine', .16, 330); }, splash() { N(300, .25, 'sine', .14, 900); }, pop() { G.sfx('pop'); },
  };

  // ---------- đạo diễn: V.dir(m) trả các lệnh dựng cảnh. Mọi toạ độ (x, z) tính từ TÂM khu b (mặc định khu của nhiệm vụ)
  function dir(m) {
    const P = C.player, home = C.blocks[m.block], line = [], trail = [], dance = [], shake = []; let last = C.now;
    const at = (x, z, b = home) => ({ x: (typeof b === 'string' ? C.blocks[b] : b).x + x, z: (typeof b === 'string' ? C.blocks[b] : b).z + z });
    const d = {
      at, line, dance, shake, bot: () => !!C.auto && C.auto !== 'walk',
      put: (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, (o && o.y) || 0, q.z, o); },
      // con vật có trạng thái: r.st.talk = 1…; o như m.prop
      cast: (k, x, z, o = {}, b) => { const st = {}, r = d.put(p => A[k](p, st, o), x, z, o, b); r.st = st; r.g.position.y = r.y0; return r; },
      stand: async (x, z, yaw, b) => { const q = at(x, z, b); if (d.bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); if (yaw != null) P.yaw = yaw; },                 // bé tới chỗ này và quay mặt (0 = nam, PI/2 = đông)
      sib: (x, z, b) => { C.pal.spot = x == null ? null : at(x, z, b); },                                                                                              // anh Bum đứng chỗ này; sib() là lại đi theo bé
      cam: (x, z, dist, o = {}) => m.shot({ ...at(x, z, o.b), y: o.y || 1.6, yaw: o.yaw || 0, dist, pitch: o.pitch || .42 }),
      lock: () => { if (!P.frozen) C.freeze(true); }, free: () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); },
      both: async (say, f) => { const a = m.say(say), b = f(); a.catch(() => {}); b.catch(() => {}); await a; await b; },                                              // vừa nói vừa diễn
      face: (r, q) => { r.g.rotation.y = Math.atan2(q.x - r.g.position.x, q.z - r.g.position.z); },
      // cho đi lạch bạch tới (x, z), mặt quay theo hướng đi, tự nhún từng bước
      walk: async (r, x, z, ms = 1200, b) => { d.settle(r); const q = at(x, z, b), x0 = r.g.position.x, z0 = r.g.position.z, y0 = r.g.position.y, n = Math.max(2, Math.round(hyp(q.x - x0, q.z - z0) / .9)); if (hyp(q.x - x0, q.z - z0) > .1) d.face(r, q); await m.tween(ms, u => { r.g.position.set(x0 + (q.x - x0) * u, y0 + (.14 - y0) * u + Math.abs(sin(u * n * PI)) * .28, z0 + (q.z - z0) * u); r.g.rotation.z = sin(u * n * PI) * .1; }); return d.settle(r); },
      hop: async (r, x, z, h = 2, ms = 700, b) => { d.settle(r); const q = at(x, z, b); if (hyp(q.x - r.x, q.z - r.z) > .1) d.face(r, q); await r.move(q.x, 0, q.z, ms, h); return d.settle(r); },
      // rút con vật khỏi mọi trạng thái (đi theo, nhún, lắc), đặt chân xuống đất tại chỗ
      settle: r => { let was = 0; for (const l of [line, dance, shake]) { const i = l.indexOf(r); if (i >= 0) { l.splice(i, 1); was = 1; } } r.x = r.g.position.x; r.z = r.g.position.z; if (was) r.g.position.y = r._y || .14; r.y0 = r.g.position.y; r._y = 0; r.g.rotation.z = 0; return r; },
      follow: (...rs) => { rs.forEach(r => { d.settle(r); line.push(r); }); },                                                                                       // xếp hàng đi theo bé
      party: (...rs) => rs.forEach(r => { d.settle(r); r._y = r.y0; dance.push(r); }), wobble: r => { d.settle(r); r._y = r.y0; shake.push(r); },                     // nhún nhảy vui; rung rinh
      drops: (x, z, c, n = 9, k = 2.6) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, r = m.prop(p => p.ball(0, 0, 0, .2, c, { seg: 7 }), x, .3, z, { shadow: false }); r.move(x + cos(a) * k, -.4, z + sin(a) * k, 700, 2.4).then(() => r.remove()).catch(() => {}); } },   // x, z là toạ độ THÀNH PHỐ
      love: (r, y = 2.6) => { const h = m.prop(O.heart, r.g.position.x, y, r.g.position.z, { shadow: false }); h.move(h.x, y + 1.6, h.z, 1500).then(() => h.remove()).catch(() => {}); },
      talk: async (r, f, say, who) => { r.st.talk = 1; if (f) f(); try { await m.say(say, who); } finally { r.st.talk = 0; } },                                         // con vật kêu và nói, đầu gật gật
      fly: async (f, a, b, ms = 700, h = 2, o = {}) => { const r = m.prop(f, a.x, a.y || 2, a.z, { shadow: false, ...o }); await r.move(b.x, b.y || 0, b.z, ms, h); return r; },   // ném một vật từ a tới b (toạ độ thành phố)
      npcAway: v => { const n = C.who(m.d.giver); n.hidden = v; m.clean(() => { n.hidden = false; }); },
      rand: a => a[Math.floor(Math.random() * a.length)],
    };
    const tick = now => {
      const dt = Math.min(.1, now - last), t0 = trail[0]; last = now; if (!t0 || hyp(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 160) trail.pop(); }
      line.forEach((r, i) => {
        let need = 2.5 + i * 2, a = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= hyp(trail[j].x - a.x, trail[j].z - a.z); a = trail[j]; } if (need > 0) a = null;
        const g = r.g.position, dx = a ? a.x - g.x : 0, dz = a ? a.z - g.z : 0, l = hyp(dx, dz), go = l > .3; if (l > 25) { g.x = a.x; g.z = a.z; } else if (go) { const s = Math.min(l, Math.max(4, l * 4) * dt); g.x += dx / l * s; g.z += dz / l * s; r.g.rotation.y = Math.atan2(dx, dz); }
        g.y = .14 + (go ? Math.abs(sin(now * 10 + i)) * .35 : 0); r.g.rotation.z = go ? sin(now * 14 + i) * .13 : 0; r.x = g.x; r.z = g.z; });
      dance.forEach((r, i) => { r.g.position.y = r._y + Math.abs(sin(now * 4 + i * .8)) * .5; }); shake.forEach((r, i) => { r.g.rotation.z = sin(now * 26 + i) * .13; });
    };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); C.pal.spot = C.pal.anim = null; P.anim = 'idle'; }); return d;
  }

  // nhãn dấu chân thấp để không che hình; chạm vào chính con vật cũng đi tới. options: { ok, ...V.paw(cao, px xuống), build }
  const paw = (y = 2, top = 150) => { const e = G.el('div', 'CT-c item', '🐾'); e.style.position = 'relative'; e.style.top = top + 'px'; return { dom: e, y }; };
  const behind = (f, z = -2.3, s = 1) => p => p.at(0, 0, z, 0, f, s);                                          // đặt hình lùi sau bệ cho bé khỏi che
  C.VIT = { A, O, S, dir, paw, behind, eyes, smile, eggCap, nod, SCARF, SHELL, YEL, BEAK, INK };
})();
// Truyện "Vịt con tìm mẹ", chặng 1: Chíp trong đống rơm. Đống rơm có chân chạy trốn, bò Bống liếm vịt xoay tít, ba chú heo hoá trang trốn tìm, ngựa hắt hơi ra lông vịt, lái xe ngựa đi tìm mẹ… mà mẹ trốn ngay trong xe rơm.
(function () {
  const C = G.CITY, EN = C.EN, V = C.VIT, A = V.A, S = V.S, PI = Math.PI, sin = Math.sin, cos = Math.cos, HAY = '#f5cf62', HAY2 = '#e0b144', HAY3 = '#ffe08a', WOOD = '#b9773f', WOOD2 = '#8a5a34';

  // ---------- rơm: vòm rơm tua tủa, r bán kính, h cao
  const straw = (p, x, z, a, l, c) => p.cone(x, 0, z, .07, l, c, { seg: 4, rz: -cos(a) * .95, rx: sin(a) * .95 });
  const hayTop = (p, r = 1.45, h = 2, y = 0) => {
    p.ball(0, y + h * .22, 0, r, HAY2, { seg: 14, sy: h * .34 / r, top: HAY }); p.ball(0, y + h * .46, 0, r * .8, HAY, { seg: 13, sy: h * .34 / (r * .8), top: HAY3 }); p.ball(0, y + h * .74, 0, r * .47, HAY, { seg: 11, sy: h * .27 / (r * .47), top: '#fff0b0' });
    const f = r / 1.45, T3 = p.T, up = new T3.Vector3(0, 1, 0), dir = new T3.Vector3(), q = new T3.Quaternion(), e = new T3.Euler();
    for (let j = 0; j < 5; j++) for (let i = 0, n = [18, 16, 13, 9, 6][j]; i < n; i++) {                       // cọng rơm rủ xuôi theo sườn đống, lác đác vài cọng chĩa ra
      const a = i * 2 * PI / n + j * .55, w = ((i * 7 + j * 3) % 5 - 2) * .16, k = [.98, .9, .76, .52, .28][j] * r, out = (i + j) % 6 ? .55 : 1.6, c = [HAY3, HAY2, '#ffeba0', HAY, '#d9a63c'][(i * 2 + j) % 5];
      dir.set(cos(a + w) * out, -1, sin(a + w) * out).normalize(); e.setFromQuaternion(q.setFromUnitVectors(up, dir)); p.cone(cos(a) * k, y + [.3, .5, .7, .9, 1.02][j] * h, sin(a) * k, .075 * f + .015, [.72, .8, .8, .75, .6][j] * f, c, { seg: 4, flat: 1, rx: e.x, ry: e.y, rz: e.z });
    }
  };
  // lông vịt trắng, to: một phiến cong có khía, sống lông vàng nhạt, gốc bông tơ
  let feaGeo = null; const feather = p => {
    if (!feaGeo) { const h = new p.T.Shape(); h.moveTo(0, .35); h.bezierCurveTo(-.62, .75, -.5, 1.6, .22, 2.1); h.bezierCurveTo(.62, 1.7, .62, 1.35, .5, 1.12); h.lineTo(.3, 1.12); h.lineTo(.47, .92); h.bezierCurveTo(.4, .62, .22, .42, 0, .35); feaGeo = new p.T.ExtrudeGeometry(h, { depth: .1, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 1, curveSegments: 9 }).translate(0, 0, -.05); }
    p.raw(feaGeo, 0, 0, 0, 1, 1, 1, '#f1f5ff', { flat: 1, top: '#ffffff' }); for (const s of [-1, 1]) { for (const [x, y, l, rz] of [[0, 0, .75, .02], [-.015, .7, .6, -.06], [.03, 1.25, .55, -.22]]) p.cyl(x, y, s * .1, .032, l, '#e9c98a', { seg: 5, rz, flat: 1 }); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) p.box(k * .16, .72 + i * .26, s * .1, .26, .025, .02, '#bccbe6', { rz: k * .75, flat: 1 }); }
    for (const [x, y] of [[-.14, .36], [.13, .34], [-.02, .28]]) p.ball(x, y, 0, .15, '#ffffff', { seg: 7, flat: 1 });
  };
  // đống rơm biết đi: st.up = 1 thì đứng dậy, thò hai cái chân cam ra bước; st.up = 0 thì ngồi bẹp giả vờ
  const walker = (p, st) => {
    let up = 0; for (const s of [-1, 1]) p.part(s * .5, .95, .1, q => { q.cyl(0, -.9, 0, .11, 1, V.BEAK, { seg: 7 }); for (const a of [-.45, 0, .45]) q.ball(sin(a) * .3, -.86, .2 + cos(a) * .16, .17, V.BEAK, { seg: 7, sy: .45, sz: 1.7, ry: a }); }, (g, t) => { g.visible = up > .15; g.rotation.x = st.up ? sin(t * 17 + (s > 0 ? PI : 0)) * .75 : 0; });
    p.part(0, 0, 0, q => { hayTop(q); q.ball(.35, 1.75, .75, .16, '#ff7aa2', { seg: 7 }); q.ball(.35, 1.78, .88, .08, '#ffd23f', { seg: 5 }); }, (g, t) => { up += ((st.up || 0) - up) * .25; g.position.y = up * .85 + (st.up ? Math.abs(sin(t * 17)) * .12 : 0); g.rotation.z = st.up ? sin(t * 17) * .09 : 0; });
  };
  // Chíp của chặng này: như A.chip nhưng vỏ trứng là phần rời, st.spin là góc xoay của vỏ
  const chip = (p, st) => {
    const E = V.BEAK, W = '#ffc531';
    for (const s of [-1, 1]) { p.cyl(s * .22, .05, 0, .06, .3, E, { seg: 5 }); p.ball(s * .22, .07, .14, .17, E, { seg: 7, sy: .35, sz: 1.4 }); p.ball(s * .5, .62, -.05, .24, W, { seg: 8, sy: .75, sz: 1.35, rz: s * .3 }); }
    p.ball(0, .62, 0, .5, V.YEL, { seg: 14, sy: .92, sz: 1.12 }); p.ball(0, .84, -.55, .17, V.YEL, { seg: 7, sy: 1.2 }); p.cyl(0, .96, .12, .4, .16, V.SCARF, { seg: 14, r2: .36 }); p.box(.2, .66, .44, .17, .36, .07, V.SCARF, { rx: -.2, rz: .15 }); for (const [x, y, z] of [[-.2, 1.04, .47], [.02, 1.04, .5], [.22, .78, .5]]) p.ball(x, y, z, .04, '#fff6e2', { seg: 5 });
    let cap = null; const nod = V.nod(st); p.part(0, 1.06, .14, q => { q.ball(0, .32, 0, .47, V.YEL, { seg: 16 }); q.ball(0, .22, .49, .19, E, { seg: 9, sy: .4, sz: 1.15 }); q.ball(0, .15, .45, .14, '#e8701c', { seg: 8, sy: .4 }); V.eyes(q, .38, .4, .2, .08); q.part(0, .5, -.04, r => V.eggCap(r, 0, 0, .5)); cap = q.parts[0]; }, (g, t) => { nod(g, t); cap.g.rotation.y = st.spin || 0; cap.g.position.y = .5 + (st.lift || 0); });
  };

  // ---------- đồ hoá trang của ba chú heo; cừu thì chỉ cài hoa
  const PIG = [
    p => { A.pig(p); p.at(0, 1.45, -.45, 0, q => hayTop(q, 1.02, 1.25)); p.at(0, 2.2, .85, 0, q => hayTop(q, .5, .6)); },                                                                    // đội rơm
    p => { A.pig(p); p.cyl(0, 2.12, .9, .62, .75, '#4f9be8', { r2: .46, seg: 14, rx: -.12 }); p.cyl(0, 2.1, .9, .67, .1, '#2f78c4', { seg: 14, rx: -.12 }); p.ring(0, 2.2, .98, .62, .04, '#dfe8f5', { seg: 14, rx: .5 }); p.ball(.2, 2.96, .9, .15, '#ff7aa2', { seg: 7 }); },   // úp cái xô lên đầu
    p => { A.pig(p); for (const [x, y, z, r] of [[0, 1.9, -.5, .8], [-.55, 1.6, -.4, .6], [.55, 1.6, -.4, .6], [0, 2.4, .8, .45]]) p.ball(x, y, z, r, '#4fae55', { seg: 9, top: '#8edb6a' }); for (const [x, y, z, c] of [[-.5, 2, .1, '#ffffff'], [.45, 2.2, 0, '#ff7aa2'], [0, 2.7, .3, '#ffd23f'], [.2, 2.72, 1.05, '#ff7aa2'], [-.25, 2.6, 1.1, '#ffffff']]) p.ball(x, y, z, .17, c, { seg: 7 }); },   // giả làm bụi hoa
  ];
  const sheep = p => { A.sheep(p); p.ball(.42, 2.75, 1, .2, '#ff7aa2', { seg: 7 }); p.ball(.42, 2.8, 1.14, .1, '#ffd23f', { seg: 5 }); };

  // ---------- xe rơm: đầu hướng +z. Vẽ chung cho lúc đỗ và lúc bé lái (lúc lái thì khung gắn bánh quay)
  const cart = (p, wheel) => {
    p.box(0, .95, -1.35, 2.3, .18, 3.5, WOOD); for (const s of [-1, 1]) { for (const y of [1.2, 1.6]) p.box(s * 1.2, y, -1.45, .12, .28, 3.3, y > 1.3 ? '#d1925a' : WOOD); for (const z of [-3, -1.45, .1]) p.box(s * 1.22, .95, z, .18, 1.05, .18, WOOD2); p.box(s * .72, 1, 2, .12, .12, 3.6, WOOD2); }
    for (const y of [1.2, 1.6]) p.box(0, y, -3.05, 2.3, .28, .12, '#d1925a'); p.box(0, 1.35, .12, 2.2, .14, .75, '#ff7a6b'); p.box(0, .95, .12, 1.8, .4, .5, WOOD2); p.box(0, 1, 2.1, 1.5, .1, .12, WOOD2);
    p.at(0, 1.05, -1.85, 0, q => { q.box(0, 0, 0, 2.1, .7, 2.3, HAY, { top: HAY3 }); hayTop(q, 1.15, 1.55, .35); for (let i = 0; i < 12; i++) straw(q, (i % 2 ? 1 : -1) * 1.05, -1.1 + i * .2, i % 2 ? 0 : PI, .55, i % 3 ? HAY3 : HAY2); });
    p.sign(1.29, 1.18, -1.45, '🌾', { w: .7, h: .7, ry: PI / 2, bg: '#fff3cf', board: false }); p.sign(-1.29, 1.18, -1.45, '🌾', { w: .7, h: .7, ry: -PI / 2, bg: '#fff3cf', board: false });
    for (const s of [-1, 1]) for (const z of [-2.35, -.35]) if (wheel) wheel(s * 1.4, z, .68, '#ffe08a'); else { p.cyl(s * 1.4 + .18, .68, z, .68, .36, '#39324f', { rz: PI / 2, seg: 14 }); p.cyl(s * 1.4 + (s > 0 ? .2 : -.12), .68, z, .34, .1, '#ffe08a', { rz: PI / 2, seg: 8 }); }
  };
  C.car({ id: 'xerom', name: 'Xe ngựa chở rơm', icon: '🐴', speed: 15, seat: [-.5, 1.42, .1], seat2: [.55, 1.42, .1], build: cart });         // không khai báo need nên không nằm ở gara

  // ---------- đồ nhỏ
  const FEA = '<svg viewBox="0 0 100 100" style="width:40px;height:40px"><path d="M20 90Q26 40 78 10q16 34-14 56-16 12-34 10Z" fill="#fff" stroke="#8fa3c4" stroke-width="5" stroke-linejoin="round"/><path d="M14 96Q34 56 70 24" fill="none" stroke="#8fa3c4" stroke-width="5" stroke-linecap="round"/></svg>';
  const bigFea = feather, midFea = p => p.at(0, 0, 0, 0, feather, .7), tongue = p => { p.ball(0, 0, .5, .5, '#ff6f91', { seg: 10, sy: .22, sz: 1.2, }); p.ball(0, .02, .95, .3, '#ff8fab', { seg: 8, sy: .3 }); };
  const stars = p => { for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .85, 0, sin(i * 1.257) * .85, .15, i % 2 ? '#ffd23f' : '#ffffff', { seg: 6 }); };
  const cloud = p => { for (const [x, y, r] of [[0, 0, 1.75], [-1.45, -.2, 1.15], [1.45, -.2, 1.15], [-.8, .75, 1.15], [.85, .8, 1.1], [0, -.7, 1.3]]) p.ball(x, y, 0, r, '#ffffff', { seg: 12, sz: .22, flat: 1 }); p.ball(-1.7, -1.75, .05, .3, '#ffffff', { seg: 8, sz: .4, flat: 1 }); p.ball(-2.05, -2.3, .05, .18, '#ffffff', { seg: 7, sz: .4, flat: 1 }); };
  const hat = p => { p.cyl(0, 0, 0, 1.2, .1, '#f0cf7a', { seg: 20 }); p.ball(0, .08, 0, .66, '#f0cf7a', { seg: 14, sy: .95 }); p.cyl(0, .1, 0, .7, .24, V.SCARF, { seg: 16 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .7) * .69, .22, sin(i * .7) * .69, .06, '#fff6e2', { seg: 5 }); p.at(.45, .1, .35, .2, bigFea); };

  const NUM = ['', 'One feather.', 'Two feathers.', 'Three feathers.', 'Four feathers.', 'Five feathers.', 'Six feathers.'];
  const T = {
    odd: 'Ơ kìa! Đống rơm rung rinh, chíp chíp!', hay: EN('Go to the hay!'), legs: 'Ối! Đống rơm có hai cái chân cam!', where: 'Đống rơm nào đang rung thế nhỉ?', pop: 'Bụp! Có bạn vịt con trong đống rơm!', hello: EN('Hello, baby duck!'), lost: 'Chíp ngủ quên trong xe rơm, lạc mẹ rồi.',
    askCow: 'Chíp muốn hỏi bạn bò: mẹ Chíp đâu rồi?', cow: EN('Where is the cow?'), pigNo: EN('A pig.'), moo: EN('Moo! I am a cow!'), lick: 'Bò Bống liếm một cái, Chíp xoay tít!',
    hide: 'Ba chú heo rủ Chíp chơi trốn tìm kìa!', pigs: EN('Find the pigs!'), pig: EN('Oink! A pig!'), sheep: EN('A sheep.'),
    who: 'Hắt xì! Ai hắt hơi sau xe rơm thế?', horse: EN('Where is the horse?'), tick: 'Mũi ngựa dính cái lông trắng, nhột quá!', achoo: 'Hắt xì! Chíp bay lên lưng cừu!', three: EN('Get three feathers!'),
    big: 'Lông trắng to thế này là của vịt mẹ!', scarf: 'Vịt mẹ quàng khăn hồng, giống hệt Chíp.', ride: 'Con lái xe ngựa đi tìm vịt mẹ nhé!', ring: 'Con đi qua vòng vàng nào. Mẹ ơi!',
    tail: 'Suỵt! Con có thấy cái đuôi trắng không?', gone: 'Chíp quay lại. Ơ, đuôi biến mất rồi!', party: 'Cả nông trại nhảy theo Chíp kìa!', hat: 'Tặng con mũ rơm cắm lông vịt!', wind: 'Vù! Gió thổi chiếc lông bay về phía rừng.',
  };

  C.mission({ id: 'vitcon1', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Chíp trong đống rơm', icon: '🐥', giver: 'nfarm', levels: 1, total: 4,
    story: h => [`${h} ơi, đống rơm nhà bác biết kêu chíp chíp!`, 'Con làm bạn chăn thú nhí, xem giúp bác nhé?'], end: 'Hay là vịt mẹ ở trong rừng? Mình đi tìm tiếp nhé!',
    steps: async m => {
      const D = V.dir(m), P = C.player, F = C.blocks.farm, bg = p => { p.catch(() => {}); return p; }, rel = q => [q.x - F.x, q.z - F.z];
      const set = (r, x, z, ry) => { D.settle(r); const q = D.at(x, z); r.g.position.set(q.x, .14, q.z); r.x = q.x; r.z = q.z; r.y0 = .14; r.g.visible = true; if (ry != null) r.g.rotation.y = ry; return r; };
      const note = (...a) => G.BK && G.BK.note && G.BK.note(...a), puff = (...a) => G.BK && G.BK.noise && G.BK.noise(...a);
      // rơm bay tung toé từ (x, y, z) của thành phố
      const wisps = (x, y, z, n = 12, k = 3.2) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + .3, r = m.prop(p => { p.cone(0, -.4, 0, .1, .9, HAY3, { seg: 4 }); p.cone(.2, -.4, 0, .1, .8, HAY2, { seg: 4, rz: .6 }); }, x, y, z, { shadow: false, ry: a }); r.g.rotation.z = a; const d = k * (.7 + (i % 3) * .2); bg(r.move(x + cos(a) * d, -.6, z + sin(a) * d, 900 + (i % 3) * 150, 2.6)).then(() => r.remove()).catch(() => {}); } };

      // xe ngựa: khi hitch bật, ngựa chạy phía trước, Chíp ngồi trên rơm, đuôi mẹ thò phía sau; tất cả bám theo xe
      let car = null, chipOn = false, horseOn = false, tail = null, tailUp = 0, tailWant = 0; const CX = -.4, CZ = -1.9;
      const ride = now => {
        if (!car) return; const x = car.g.position.x, z = car.g.position.z, y = car.g.rotation.y, fx = sin(y), fz = cos(y), go = P.car && P.v > .8, on = (r, d, h) => { r.g.position.set(x + fx * d, h, z + fz * d); r.x = r.g.position.x; r.z = r.g.position.z; r.y0 = h; };
        if (horseOn) { on(horse, 2.55, .14 + (go ? Math.abs(sin(now * 9)) * .28 : 0)); horse.g.rotation.order = 'YXZ'; horse.g.rotation.set(go ? sin(now * 18) * .06 : 0, y, 0); }
        if (chipOn) { on(kid, -1.7, 2.62 + (go ? Math.abs(sin(now * 9 + .8)) * .22 : 0)); kid.g.rotation.y = y + (kid.st.turn || 0); }
        if (tail) { tailUp += (tailWant - tailUp) * .14; on(tail, -2.95, .1 + tailUp * .95); tail.g.rotation.y = y + PI / 2; tail.g.visible = tailUp > .05; }
      };
      C.W.ticks.add(ride); const boss = C.who(m.d.giver), b0 = { x: boss.x, z: boss.z, yaw: boss.yaw }; m.clean(() => { C.W.ticks.delete(ride); Object.assign(boss, b0); });
      let wagon = D.put(p => cart(p), CX, CZ, { ry: PI / 2, sr: 2.4 }), horse = null;

      // ---- 1. đống rơm rung rinh, có chân, chạy đi trốn giữa hai đống rơm khác
      D.lock(); D.sib(-6.4, 5.4); D.cam(-.6, 3.6, 12.5); const st1 = {}, pile = D.put(p => walker(p, st1), 1.2, 3.4, { sr: 1.5 }); pile.y0 = .14;
      const hays = [pile], wall = () => { for (const r of hays) { const a = P.x - r.g.position.x, b = P.z - r.g.position.z, l = Math.hypot(a, b); if (l < 2 && l > .01) { P.x += a / l * (2 - l); P.z += b / l * (2 - l); } } }; C.W.ticks.add(wall); m.clean(() => C.W.ticks.delete(wall));   // bé không đi xuyên vào đống rơm
      await D.stand(-3.6, 5.4, PI * .62); D.wobble(pile); S.chip(); await m.say(T.odd); D.free();
      await m.go({ x: pile.x, z: pile.z }, { say: T.hay, r: 3.1, icon: '🌾' });
      const fake = [4.4, 10].map(x => D.put(p => hayTop(p), x, 1.6, { sr: 1.5 })); hays.push(...fake); D.lock(); D.sib(-4, 5.8); D.cam(3.4, 3.8, 15); await D.stand(-1.8, 5.4, PI * .55); D.settle(pile); st1.up = 1; note(300, .25, 'sine', .14, 900); await m.nap(500); S.chip();
      await D.both(T.legs, async () => { await D.walk(pile, 5, 6, 1000); await D.walk(pile, 9.4, 5.6, 700); await D.walk(pile, 7.2, 3.6, 700); }); st1.up = 0; pile.g.rotation.y = 0; G.sfx('pop'); wisps(pile.x, .4, pile.z, 6, 2); await m.nap(500); D.wobble(pile); S.chip(); D.free();
      await m.go({ x: pile.x, z: pile.z }, { say: T.where, r: 2.9, icon: '❓' });
      // bung rơm, Chíp nhảy ra
      D.lock(); D.sib(.8, 5.6); D.cam(5.6, 4, 10, { y: 1.5 }); await D.stand(3.1, 5.4, PI * .6); D.settle(pile); await m.tween(450, u => pile.g.scale.set(1 + u * .25, 1 - u * .45, 1 + u * .25)); hays.shift(); pile.remove(); puff(.35, 1400, .16); G.sfx('pop'); wisps(pile.x, .9, pile.z, 18, 3.6);
      const sc = {}, kid = D.put(p => chip(p, sc), 7.2, 3.6, { ry: -.5 }); kid.st = sc; await D.hop(kid, 6.6, 5.2, 3, 800); kid.g.rotation.y = -.75; S.chip(); const tuft = m.prop(p => hayTop(p, .42, .45), kid.x, 2.0, kid.z, { shadow: false }); D.party(kid); bg(m.tween(2600, () => { tuft.g.position.y = kid.g.position.y + 1.92; })); await m.say(T.pop); await m.say(T.hello);
      D.settle(kid); { const x = tuft.x + 1.4, z = tuft.z + .7; bg(tuft.move(x, .1, z, 500, 1)); } D.love(kid, 2.4); S.chip(); await D.both(T.lost, async () => { for (const a of [.8, -.8, .8, 0]) { sc.look = a; await m.nap(420); } });
      hays.length = 0; fake.forEach(r => { wisps(r.x, .5, r.z, 6, 2); r.remove(); }); tuft.remove(); D.follow(kid); D.free();

      // ---- 2. hỏi bạn bò
      await m.say(T.askCow); const paw = () => V.paw(2, 150);
      await m.choose({ key: 'cow', label: 'Where is the cow?', gap: 8, options: [{ ok: true, ...paw(), build: V.behind(p => A.cow(p)) }, { ok: false, ...paw(), build: V.behind(p => A.pig(p)) }], ask: T.cow, explain: () => { S.oink(); return m.say(T.pigNo); } });
      D.lock(); const sx = P.x < F.x ? -1 : 1, bx = sx * 3.6, cow = D.cast('cow', bx, 2.4, { sr: 1.6 }); set(kid, bx - sx * 3.1, 3.9); D.sib(bx - sx * 7.8, 5.2); D.cam(bx - sx * 2.2, 3.4, 11.5); D.face(cow, kid.g.position); D.face(kid, cow.g.position); await D.stand(bx - sx * 5.4, 5.6, sx * PI * .65);
      sc.talk = 1; S.chip(); await m.nap(600); sc.talk = 0; S.moo(); await D.both(T.moo, async () => { for (let i = 0; i < 5; i++) { cow.st.look = i % 2 ? -.8 : .8; await m.nap(300); } cow.st.look = 0; });
      // cái lưỡi thật to: liếm một cái, vịt và vỏ trứng xoay hai chiều ngược nhau
      const ang = cow.g.rotation.y, tg = m.prop(tongue, cow.x + sin(ang) * 1.75, 1.26, cow.z + cos(ang) * 1.75, { ry: ang, s: .1, shadow: false }); const y1 = kid.g.rotation.y;
      await D.both(T.lick, async () => { cow.st.eat = 0; await m.tween(600, u => { tg.g.scale.set(1.25, 1.25, .1 + u * 1.4); }); await m.nap(250); note(260, .5, 'sine', .12, 900); D.drops(kid.x, kid.z, '#8fdcf9', 9, 2); await m.tween(450, u => { tg.g.position.y = 1.4 + u * 1; tg.g.rotation.x = 0; }); bg(m.tween(350, u => { tg.g.scale.set(1.25, 1.25, 1.5 - u * 1.4); }).then(() => tg.remove()));
        await m.tween(1900, u => { kid.g.rotation.y = y1 + u * PI * 8; sc.spin = -u * PI * 14; sc.lift = sin(u * PI) * .75; }); sc.spin = sc.lift = 0; D.wobble(kid); const s5 = m.prop(stars, kid.x, 2.25, kid.z, { shadow: false }); await m.tween(1500, u => { s5.g.rotation.y = u * 9; }); s5.remove(); D.settle(kid); });
      D.love(cow, 3.2); S.moo(); D.cam(0, 3, 16);
      // ba chú heo chạy ngang sân đi trốn
      const run = [0, 1, 2].map(i => D.cast('pig', -sx * (10 + i * 2.6), .7)); S.oink(); await D.both(T.hide, () => Promise.all([m.nap(900).then(S.oink), ...run.map((r, i) => D.walk(r, sx * (17 - i * 2.4), .4, 2900))])); run.forEach(r => r.remove()); set(cow, -9.9, .3, .7); D.follow(kid); D.free();

      // ---- 3. tìm ba chú heo hoá trang; tìm thấy là nhập hàng
      const pigs = [], spots = G.shuffle([[-8.6, 4.8], [-4.4, 3], [3.4, 4.4], [8.4, 3.4]]).map(a => D.at(a[0], a[1] + Math.random() * 1.2));
      await m.collect({ key: 'pigs', label: 'Find the pigs', spots, items: [...PIG.map(b => ({ ok: true, build: b })), { ok: false, build: sheep }], ask: T.pigs, explain: () => { S.baa(); return m.say(T.sheep); },
        found: async () => { const [x, z] = rel(m._last), r = D.cast('pig', x, z, { ry: 0 }); wisps(m._last.x, 1.6, m._last.z, 7, 2); S.oink(); D.party(r); await m.say(T.pig); pigs.push(r); D.follow(r); } });

      // ---- 4. hắt xì! sau xe rơm
      D.lock(); D.sib(CX - 2.6, 4.2); D.cam(CX + .6, .4, 13.5, { y: 1.8 }); pigs.forEach((r, i) => set(r, 4 + i * 2.2, 2.6 - (i % 2) * 1.1, -2.2)); set(kid, CX - 5, 4.6, 2.2); await D.stand(CX + .4, 4.2, PI);
      const peek = [D.cast('horse', CX - 4, CZ - 1.9, { ry: .35 }), D.cast('sheep', CX + 2.2, CZ - 2.2, { ry: -.1 })]; peek.forEach(r => { r.g.position.y = r.y0 = -3.6; });
      const boom = () => { puff(.45, 900, .22); note(620, .3, 'sawtooth', .06, 160); wisps(D.at(CX - 1.6, 0).x, 2.6, D.at(0, CZ).z, 12, 3.4); }; note(330, .5, 'sine', .1, 700); await D.both(T.who, async () => { await m.nap(300); boom(); await m.tween(260, u => { wagon.g.position.y = .14 + sin(u * PI) * .5; wagon.g.rotation.z = sin(u * PI * 2) * .06; }); }); wagon.g.rotation.z = 0; D.follow(kid); D.free();
      await m.go(D.at(CX, 1.6), { r: 2.6, icon: '🤧' }); D.lock(); D.sib(CX - 2.6, 3.6); set(kid, CX - 5, 4.6, 2.2); await D.stand(CX + .2, 2.8, PI); D.cam(CX, .2, 12.5, { y: 2 }); S.neigh(); await Promise.all(peek.map(async (r, i) => { await m.nap(i * 250); if (i) S.baa(); await r.move(r.x, 0, r.z, 550, 1.4); D.party(r); })); await m.nap(1100);
      pigs.forEach((r, i) => set(r, -8.8 - (i % 2) * 1.6, 3.6 + i * 1.9, 1.4)); peek.forEach(r => { D.settle(r); r.remove(); }); D.follow(kid); await m.choose({ key: 'horse', label: 'Where is the horse?', gap: 8, options: [{ ok: true, ...paw(), build: V.behind(p => A.horse(p)) }, { ok: false, ...paw(), build: V.behind(p => A.sheep(p)) }], ask: T.horse, explain: () => { S.baa(); return m.say(T.sheep); } });
      const s2 = P.x < F.x ? -1 : 1, hx = s2 * 3.8; D.lock(); horse = D.cast('horse', hx, 2.2, { ry: -s2 * .75 }); const wool = D.cast('sheep', hx - s2 * 8.2, 1.5, { ry: s2 * .5 }); set(kid, hx - s2 * 2.7, 4.3); D.face(kid, horse.g.position); pigs.forEach((r, i) => set(r, hx - s2 * (10.4 + i * 1.8), 3 + (i % 2) * 1.2, s2 * 1.1)); D.sib(hx - s2 * 7.2, 6.2); D.cam(hx - s2 * 3.2, 3.4, 13, { y: 2 }); await D.stand(hx - s2 * 4.8, 6, s2 * PI * .7);
      const ha = horse.g.rotation.y, nose = { x: horse.x + sin(ha) * 2.3, z: horse.z + cos(ha) * 2.3 }, stick = m.prop(midFea, nose.x, 2, nose.z, { shadow: false }); stick.g.rotation.z = s2 * 1.15; D.wobble(horse); note(420, .6, 'sine', .1, 760);
      await D.both(T.tick, () => m.tween(1500, u => { stick.g.rotation.z = -s2 * -1.15 + sin(u * 40) * .3; })); D.settle(horse); horse.g.rotation.order = 'YXZ'; note(330, .7, 'sine', .12, 880); await m.tween(700, u => { horse.g.rotation.x = -.24 * u; stick.g.position.y = 2.14 + u * .6; });
      const back = D.at(hx - s2 * 8.2, 1.5); stick.remove();
      await D.both(T.achoo, async () => { puff(.5, 800, .26); note(700, .35, 'sawtooth', .07, 140); bg(m.tween(160, u => { horse.g.rotation.x = -.24 + .5 * u; })); for (let i = 0; i < 3; i++) bg(D.fly(midFea, { ...nose, y: 2 }, D.at([-7, 1, 7.5][i], 8.5 + i), 1300, 5).then(r => r.remove()));
        pigs.forEach(r => { const x = r.x - s2 * 1.6; bg(m.tween(800, u => { r.g.rotation.z = u * PI * 2 * s2; r.g.position.y = .14 + sin(u * PI) * 1.4; r.g.position.x = r.x + (x - r.x) * u; }).then(() => D.settle(r))); }); P.anim = 'cheer';
        const a0 = kid.g.rotation.y; await Promise.all([kid.move(back.x, 1.8, back.z - .2, 1000, 3.4), m.tween(1000, u => { kid.g.rotation.x = -u * PI * 2; kid.g.rotation.y = a0; })]); kid.g.rotation.x = 0; kid.g.rotation.y = s2 * .5; S.baa(); G.sfx('pop'); for (const h of [1.3, .6]) await kid.move(back.x, 1.8, back.z - .2, 420, h); });
      P.anim = 'idle'; horse.g.rotation.x = 0; S.chip(); await m.nap(500);
      // dọn chỗ: ngựa đứng trước xe, cừu và bò đứng mép sân
      set(horse, CX + 2.55, CZ, PI / 2); set(wool, 9.6, .2, -.6); D.follow(kid, ...pigs); D.free();
      await m.count({ key: 'feathers-3', label: 'Get three feathers', n: 3, item: { icon: FEA, build: bigFea }, ask: T.three, explain: g => EN(NUM[g]) });

      // ---- Bác Bò đoán ra dấu vết: hình vịt mẹ hiện trong bong bóng nghĩ
      D.lock(); D.cam(.6, 4.2, 12.5, { y: 2.5 }); D.sib(-5.2, 5.6); pigs.forEach((r, i) => set(r, 6.4 + i * 2, 1.2 + i * .8, -.5)); set(wool, -7.4, 2.4, .5); set(kid, -.4, 5.1, .4); Object.assign(boss, D.at(6.4, 4.8)); await D.stand(-2.6, 5.6, PI * .5); bg(m.npcTo('nfarm', F.x + 3.4, F.z + 4.6));
      const fs = [0, 1, 2].map(i => m.prop(bigFea, P.x, 1.6, P.z, { shadow: false })); await Promise.all(fs.map(async (r, i) => { await m.nap(i * 160); const q = D.at(1.4 + (i - 1) * .55, 4.6); await r.move(q.x, 1.1, q.z, 650, 1.6); r.g.rotation.z = (1 - i) * .4; }));
      await D.both(T.big, () => m.tween(1600, u => fs.forEach((r, i) => { r.g.position.y = 1.24 + sin(u * 9 + i) * .15; }))); const cl = D.put(cloud, 1.4, 2.9, { y: 4.5, s: .01, shadow: false }), dream = D.cast('mum', 1.4, 3.7, { y: 3.35, s: .01, shadow: false }); G.sfx('star');
      await D.both(T.scarf, async () => { await m.tween(450, u => { cl.g.scale.setScalar(.01 + u * .99); dream.g.scale.setScalar(.01 + u * .67); }); D.drops(kid.x, kid.z, V.SCARF, 7, 1.8); D.party(kid); S.quack(); dream.st.talk = 1; await m.nap(1300); }); D.settle(kid); [cl, dream, ...fs].forEach(r => r.remove());

      // ---- 5. lái xe ngựa đi tìm mẹ. Chíp ngồi trên rơm, cả đàn chạy theo; cái đuôi trắng mọc ra sau xe lúc nào không ai hay
      D.cam(-1, 1.4, 14); { const q = D.at(CX - 1.7, CZ); await kid.move(q.x, 2.48, q.z, 800, 2.4); } D.free(); bg(m.npcTo('nfarm', F.x - 9, F.z + 6)); wagon.g.visible = false; const w0 = D.at(CX, CZ), go = m.ride('xerom', { at: w0, say: T.ride }); bg(go); bg((async () => { for (let t = C.now, n = 0; n < 3 && !P.car;) { await m.nap(500); if (!P.car && !G.isSpeaking() && C.now - t > 14) { n++; await m.say(T.ride); t = C.now; } } })());   // bé đứng yên lâu thì mời lại
      car = C.W.garage[C.W.garage.length - 1]; car.yaw = PI / 2; car.g.rotation.y = PI / 2; wagon.remove(); chipOn = horseOn = true; S.neigh(); await go;
      const gap = [0, 1].map(() => { const g = new window.THREE.Group(); return { g, x: P.x, z: P.z, y0: .14 }; }); D.line.length = 0; D.line.push(...gap); D.follow(...pigs, cow, wool); tail = D.cast('mumTail', CX, CZ, { shadow: false }); tail.g.visible = false; tail.st.wag = 1;
      C.shot({ yaw: 0, dist: 18, pitch: .88 }); const R = (x, z) => ({ x: F.x + x, z: F.z + z }); bg((async () => { for (let i = 0; i < 30 && G.isSpeaking(); i++) await m.nap(120); await m.say(T.ring); })()); await m.rings([R(8, 24)], { ry: PI / 2 });   // đợi đọc xong câu mời lên xe rồi mới nhắc vòng vàng S.farQuack(); tailWant = 1; await m.rings([R(24, 12)]); C.shot({ yaw: 0, dist: 15.5, pitch: .56 }); await m.rings([R(24, -5)]); S.chip(); await m.go('farm', { icon: '🏡' });

      // ---- kết: chỉ có bé thấy cái đuôi
      D.lock(); const cr = car; m.unride(); Object.assign(boss, b0); const q0 = D.at(1.2, 2.6); cr.x = q0.x; cr.z = q0.z; cr.yaw = PI / 2; cr.g.position.set(q0.x, .14, q0.z); cr.g.rotation.y = PI / 2; tailUp = tailWant = 1; sc.look = 0;
      pigs.forEach((r, i) => set(r, 8.2 + i * 1.7, 5.4 - i * 1.3, -1)); set(cow, -9.6, .4, .8); set(wool, 9.4, -.2, -.5); D.sib(-6.6, 6); D.cam(-1.9, 3, 11.5, { y: 2 }); await D.stand(-4.4, 5.8, PI * .8); S.farQuack(); await D.both(T.tail, () => m.nap(1800)); sc.look = .9; await m.nap(300); tailWant = 0; note(700, .2, 'sine', .1, 300);
      const drop = m.prop(bigFea, D.at(-1.6, 0).x, 2.4, D.at(0, 2.6).z, { shadow: false }); await D.both(T.gone, async () => { await m.tween(350, u => { sc.turn = u * PI; }); S.chip(); sc.look = 0; const e = D.at(-3, 4); await drop.move(e.x, .1, e.z, 1300, .8); });
      tail.remove(); tail = null; chipOn = false; sc.turn = 0;

      // cả nông trại nhảy theo Chíp
      horseOn = false; car = null; C.scene.remove(cr.g); C.unshadow(cr.g); wagon = D.put(p => cart(p), -5.2, CZ, { ry: PI / 2, sr: 2.4 }); horse.g.rotation.set(0, 0, 0); drop.remove(); D.cam(0, 4, 18, { y: 2.2, pitch: .4 }); D.sib(4.2, 8.8); Object.assign(boss, D.at(9.4, 4.6)); boss.anim = 'cheer';
      const crew = [[cow, -5.2, 2.3, .4], [pigs[0], -2, 3.2, .2], [pigs[1], .3, 2.4, 0], [pigs[2], 2.6, 3.2, -.2], [wool, 5.1, 2.5, -.35], [horse, 7.8, 1.6, -.5]]; crew.forEach(([r, x, z, ry]) => set(r, x, z, ry)); set(kid, -.4, 6.2, 0); await D.stand(-2.6, 8.4, PI * .1);
      const all = crew.map(a => a[0]); D.party(kid, ...all); S.moo(); S.chip(); P.anim = 'cheer'; await D.both(T.party, async () => { for (let k = 0; k < 2; k++) { await m.tween(700, u => { [kid, ...all].forEach((r, i) => { const ry = i ? crew[i - 1][3] : 0; r.g.rotation.y = ry + u * PI * 2 * (i % 2 ? 1 : -1); }); }); k ? S.oink() : S.baa(); await m.nap(350); } });
      P.anim = 'idle'; { const h = m.prop(hat, boss.x, 3, boss.z, { shadow: false }); await h.move(P.x, 2.5, P.z, 900, 2.4); h.remove(); } m.carry({ build: hat }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(T.hat);
      // gió thổi một chiếc lông về phía rừng (khu cắm trại ở phía đông)
      const fl = m.prop(bigFea, P.x + .8, 3, P.z, { shadow: false }); puff(1.4, 500, .1); D.cam(4, 4, 18, { y: 3.6, pitch: .34 }); [kid, ...all].forEach(r => { D.settle(r); r.g.rotation.y = 1.2; }); boss.anim = 'idle'; P.yaw = PI * .6;
      await D.both(T.wind, () => m.tween(3600, u => { fl.g.position.set(P.x + .8 + u * 20, 3.1 + u * 4 + sin(u * 12) * .8, P.z - u * 7); fl.g.rotation.set(sin(u * 9) * .5, u * 7, sin(u * 14) * .7); }));
    },
    lines: () => [...Object.values(T), ...NUM.slice(1).map(EN)] });
})();


// Truyện "Vịt con tìm mẹ", chặng 2: Tiếng kêu trong rừng. Bé đội đèn lồng đi thám hiểm lúc chiều tím, nghe tiếng kêu rồi mới tìm con kêu: ribbit, buzz, hoo hoo, và một tiếng "Quack!" từ rất xa.
// Trò đùa: Chíp bắt chước tiếng của mọi bạn mà toàn sai, tới khi nghe tiếng mẹ thì kêu đúng ngay lần đầu.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, V = C.VIT, A = V.A, O = V.O, S = V.S, INK = V.INK, WOOD = '#8a5a34', GOLD = '#ffd23f';
  const N = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, later = (ms, ...a) => setTimeout(() => N(...a), ms), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- đồ vật
  const lantern = p => { p.cyl(0, 0, 0, .5, .14, '#d9483b', { seg: 10 }); p.cyl(0, .14, 0, .4, .8, '#fff2a0', { seg: 10, flat: 1 }); for (let i = 0; i < 5; i++) p.cyl(cos(i * 1.257) * .42, .12, sin(i * 1.257) * .42, .045, .84, '#d9483b', { seg: 5 }); p.cone(0, .94, 0, .62, .42, '#d9483b', { seg: 10 }); p.ring(0, 1.45, 0, .17, .045, INK, { seg: 10 }); };
  const bush = p => {
    for (const [x, y, z, r] of [[0, 1, 0, 1.2], [-1.05, .7, .1, .85], [1.05, .7, .1, .85], [-.45, .55, .75, .75], [.5, .55, .75, .75]]) p.ball(x, y, z, r, '#4fae55', { seg: 10, top: '#96e070' });
    for (const [x, y, z, c] of [[-.8, 1.1, .82, '#ff9ec4'], [.75, 1, .9, '#ffffff'], [.05, 1.5, 1, GOLD], [-.15, .7, 1.45, '#ffffff'], [1.5, 1, .6, '#ff9ec4'], [-1.55, .9, .65, GOLD]]) p.ball(x, y, z, .16, c, { seg: 6 });
  };
  // gốc cây cổ thụ rỗng ruột, cú đậu trên đỉnh, mẹ vịt nấp vừa phía sau
  const trunk = p => {
    p.cyl(0, 0, 0, 1.55, 3.3, WOOD, { seg: 14, r2: 1.25, top: '#b07a48' }); p.cyl(0, 3.3, 0, 1.32, .14, '#7a4d2b', { seg: 14 }); p.cyl(0, 3.42, 0, 1.14, .05, '#f0cf98', { seg: 14, flat: 1 }); for (const r of [.8, .45]) p.ring(0, 3.47, 0, r, .035, '#c98f57', { rx: PI / 2, seg: 16 });
    for (const a of [-1.1, -.35, .45, 1.2, 2.6, 3.8]) p.ball(sin(a) * 1.5, .18, cos(a) * 1.5, .55, WOOD, { seg: 7, sy: .6, sz: 1.3, ry: a });
    p.ball(0, 1.75, 1.22, .62, '#4a2f1d', { seg: 12, sy: 1.15, sz: .32 }); p.ring(0, 1.75, 1.32, .68, .1, '#c98f57', { seg: 16 }); p.cyl(1.25, 2.2, .2, .2, 1.1, WOOD, { seg: 7, rz: -1 }); p.ball(2.2, 2.85, .25, .5, '#6cc95a', { seg: 8, sy: .7 }); p.ball(-1.2, .55, .95, .35, '#6cc95a', { seg: 7, sy: .5 }); p.ball(.95, 2.75, .85, .3, '#6cc95a', { seg: 7, sy: .5 });
    for (const [x, y, c] of [[-1.05, 1.15, '#ff7a6b'], [-1.2, 1.55, '#ffb347']]) { p.cyl(x, y - .1, .95, .3, .12, c, { seg: 8, r2: .2 }); }
  };
  const daisy = (p, h = .75) => { p.cyl(0, 0, 0, .09, h, '#4aa84e', { seg: 6 }); for (let i = 0; i < 7; i++) p.ball(cos(i * .898) * .55, h, sin(i * .898) * .55, .32, i % 2 ? '#ffffff' : '#ffe3ef', { seg: 7, sy: .3 }); p.ball(0, h + .04, 0, .34, GOLD, { seg: 9, sy: .45 }); for (const s of [-1, 1]) p.ball(s * .35, .2, 0, .3, '#5bbf50', { seg: 6, sy: .3 }); };
  // ong: tâm thân ở gốc, mặt quay về +z
  const bee = (p, s = 1) => p.at(0, 0, 0, 0, q => {
    q.ball(0, 0, 0, .55, GOLD, { seg: 14, sz: 1.3 }); for (const [z, r] of [[-.05, .53], [-.38, .45]]) q.ring(0, 0, z, r, .1, INK, { seg: 14 }); q.cone(0, 0, -.68, .1, .28, INK, { seg: 5, rx: -PI / 2 }); V.eyes(q, .14, .6, .22, .085); V.smile(q, -.08, .66, .13, '#a8434f');
    for (const k of [-1, 1]) { q.cyl(k * .14, .42, .42, .03, .36, INK, { seg: 4, rz: -k * .35 }); q.ball(k * .27, .8, .42, .08, INK, { seg: 5 }); q.part(k * .22, .42, -.08, w => { w.ball(k * .42, .14, 0, .46, '#eaf8ff', { seg: 9, sy: .14, sz: .62, rz: k * .3, flat: 1 }); }, (g, t) => { g.rotation.z = sin(t * 34) * .45 * k; }); }
  }, s);
  const beeOn = p => { daisy(p); p.at(0, 1.42, 0, .25, q => bee(q)); };
  const snail = p => { p.ball(0, .28, .1, .38, '#ffd7a8', { seg: 9, sy: .6, sz: 2.6 }); p.ball(0, .95, -.2, .82, '#ff9ec4', { seg: 14, sx: .7 }); for (const s of [-1, 1]) { p.ring(s * .62, .95, -.2, .42, .09, '#e0588f', { seg: 14, ry: PI / 2 }); p.ball(s * .72, .95, -.2, .17, '#e0588f', { seg: 7 }); p.cyl(s * .17, .5, 1, .05, .65, '#ffd7a8', { seg: 5, rz: -s * .2 }); p.ball(s * .3, 1.2, 1, .17, '#ffffff', { seg: 8 }); p.ball(s * .3, 1.21, 1.13, .09, INK, { seg: 6 }); } p.ball(0, .55, .98, .34, '#ffd7a8', { seg: 9 }); V.smile(p, .42, 1.3, .13, '#a8434f'); };
  const hive = p => { p.cyl(0, 0, 0, 1.25, .8, WOOD, { seg: 12 }); p.cyl(0, .8, 0, 1.4, .14, '#f0cf98', { seg: 12, flat: 1 }); for (let i = 0; i < 6; i++) p.raw(new p.T.TorusGeometry(1, .3, 7, 18).rotateX(PI / 2), 0, 1.12 + i * .38, 0, [.92, .98, .92, .78, .56, .26][i], .8, [.92, .98, .92, .78, .56, .26][i], i % 2 ? '#eeb84a' : '#ffd06a'); p.ball(0, 1.55, 1.12, .36, '#5a3a1f', { seg: 10, sz: .35 }); p.at(.95, 2.5, .5, .6, q => daisy(q, .1), .5); };
  const jar = p => { p.cyl(0, .02, 0, .95, 1.5, '#ffb42e', { seg: 16, top: '#ffd76a' }); p.ball(0, .3, 0, .98, '#ffb42e', { seg: 14, sy: .32 }); p.cyl(0, 1.5, 0, .8, .22, '#fff3d6', { seg: 16 }); p.cyl(0, 1.72, 0, .66, .03, '#8a4f10', { seg: 14, flat: 1 }); for (const [x, h] of [[-.45, .5], [.1, .75], [.55, .4]]) p.ball(x, 1.45 - h * .4, .86 - Math.abs(x) * .4, .17, '#ff9a1f', { seg: 7, sy: 2.2 * h + .6, sz: .5 }); p.at(0, .28, .98, 0, q => O.heart(q), .62); };
  const drip = p => { p.ball(0, 0, 0, .52, '#ffb42e', { seg: 12, sy: .45 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.05) * .42, -.14 - (i % 2) * .12, sin(i * 1.05) * .42, .13, '#ffb42e', { seg: 6, sy: 1.7 }); };
  // ếch con; nap: đang ngủ, đắp chăn lá; kit: 'drum' 'uke' 'horn' nhạc cụ của ban nhạc
  const froglet = (p, st = {}, o = {}) => {
    const c = '#86db5c', d = '#69c244'; for (const s of [-1, 1]) { p.ball(s * .45, .2, 0, .28, c, { seg: 8, sy: .8, sz: 1.2 }); p.ball(s * .4, .08, .34, .17, d, { seg: 6, sy: .4, sz: 1.4 }); } p.ball(0, .45, 0, .48, c, { seg: 12 }); p.ball(0, .4, .2, .36, '#eefbd2', { seg: 9 });
    if (o.nap) { p.ball(0, .52, .1, .72, '#ff9f43', { seg: 10, sy: .5, sz: 1.05 }); p.box(0, .84, .1, .07, .05, 1.35, '#e87430'); p.cyl(0, .8, -.62, .05, .45, '#e87430', { seg: 5, rx: -.9 }); }
    if (o.kit === 'drum') { p.cyl(0, .02, 1.02, .52, .62, '#ff5d7a', { seg: 14 }); p.cyl(0, .64, 1.02, .55, .08, '#fff6e2', { seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .5, .55, .5, .04, .75, WOOD, { seg: 5, rx: .9, rz: s * .25 }); }
    if (o.kit === 'uke') p.at(.05, .55, .58, 0, q => { q.ball(-.2, 0, 0, .32, '#ffb347', { seg: 10, sz: .35 }); q.ball(.12, .1, 0, .24, '#ffb347', { seg: 9, sz: .4 }); q.ball(-.12, .03, .1, .1, '#7a4a28', { seg: 7, sz: .3 }); q.box(.5, .2, 0, .11, .75, .07, WOOD, { rz: -1.25 }); });
    if (o.kit === 'horn') { p.cone(0, .75, 1.2, .34, .75, GOLD, { seg: 12, rx: -PI / 2 + .3 }); p.cyl(0, .82, .55, .06, .4, GOLD, { seg: 6, rx: PI / 2 }); }
    if (o.kit) for (const s of [-1, 1]) p.cone(0, .74, .42, .13, .3, '#8b6cf0', { seg: 6, rz: s * PI / 2 });
    p.part(0, .8, .03, q => { q.ball(0, .24, .04, .54, c, { seg: 13, sy: .76 }); for (const s of [-1, 1]) { q.ball(s * .28, .62, .12, .21, c, { seg: 8 }); if (o.nap) q.box(s * .28, .6, .33, .26, .045, .04, INK, { rz: s * .15 }); else { q.ball(s * .28, .64, .24, .15, '#ffffff', { seg: 8 }); q.ball(s * .28, .64, .35, .08, INK, { seg: 6 }); } q.ball(s * .38, .18, .43, .1, '#ff9fb2', { seg: 6, sz: .5 }); } if (o.nap) q.ball(0, .12, .56, .08, '#a8434f', { seg: 6 }); else V.smile(q, .13, .54, .2, '#a8434f'); }, V.nod(st));
  };
  const hat = p => { p.cyl(0, 0, 0, .98, .1, '#cfa066', { seg: 20 }); p.cyl(0, .06, 0, .62, .5, '#e0b478', { seg: 16, r2: .54 }); p.ball(0, .54, 0, .55, '#e0b478', { seg: 14, sy: .4 }); p.cyl(0, .09, 0, .65, .18, '#ff5d7a', { seg: 16 }); p.ball(0, .42, .56, .2, '#fff6b8', { seg: 9 }); p.ring(0, .42, .58, .22, .05, '#8a5a34', { seg: 12 }); p.at(.52, .2, .1, .6, q => O.feather(q), .7); };
  const FROG = '<svg viewBox="0 0 100 100" style="width:42px;height:42px"><circle cx="30" cy="30" r="17" fill="#86db5c" stroke="#2f7a35" stroke-width="5"/><circle cx="70" cy="30" r="17" fill="#86db5c" stroke="#2f7a35" stroke-width="5"/><ellipse cx="50" cy="60" rx="43" ry="32" fill="#86db5c" stroke="#2f7a35" stroke-width="5"/><circle cx="30" cy="30" r="8" fill="#2b2140"/><circle cx="70" cy="30" r="8" fill="#2b2140"/><path d="M28 64q22 18 44 0" fill="none" stroke="#a8434f" stroke-width="6" stroke-linecap="round"/></svg>';

  const T = {
    feather: 'Lông vịt của mẹ Chíp bay vào rừng rồi!', lamp: 'Con đội đèn lên là đom đóm sáng theo!',
    bush: 'Ơ, bụi cây biết kêu! Con lại gần nghe nhé.', rib: EN('Ribbit, ribbit!'), rib2: EN('Who says ribbit?'), frog: EN('A frog!'), owl0: EN('An owl.'), up: 'Phốc! Bạn ếch cho Chíp ngồi lên đầu!', try1: 'Chíp bắt chước ếch: Chíp ộp! Chíp ộp!',
    buzz: EN('Buzz, buzz!'), bees: EN('Find the bees!'), snail: EN('A snail.'), lead: EN('Follow the bees!'), hive: 'Tổ ong sáng đèn! Cả nhà ong hát tặng con.', snore: 'Suỵt! Hũ mật này biết ngáy khò khò.', pop: 'Bụp! Ếch con ngủ quên trong hũ mật!',
    miss: 'Ban nhạc ếch còn thiếu ba bạn ngủ quên.', get: EN('Get three frogs!'), three: EN('Three frogs!'), band: 'Ban nhạc ếch chơi nhạc đây! Ộp, ộp, ộp!',
    tree: 'Có ai gọi ở gốc cây to kìa con.', hoo: EN('Hoo, hoo!'), hoo2: EN('Who says hoo hoo?'), frog0: EN('A frog.'), owl: EN('An owl!'), try2: 'Chíp bắt chước cú: Chíp hù! Chíp hù!',
    far: 'Suỵt! Cú nghe thấy tiếng gì xa lắm.', quack: EN('Quack, quack!'), wow: 'Ha ha! Lần đầu tiên Chíp kêu đúng tiếng vịt!', go: EN('Follow the quack!'),
    tent: 'Lều sáng đèn rồi! Cả khu rừng mở tiệc.', hat: 'Tặng con chiếc mũ thám hiểm!', foot: 'Ơ, dấu chân ai to thế? Đi về phía biển kìa!',
  };
  const NUM = ['', 'One frog.', 'Two frogs.', 'Three frogs.', 'Four frogs.', 'Five frogs.', 'Six frogs.', 'Seven frogs.'].map(EN);

  C.mission({ id: 'vitcon2', kid: 'bean', area: 'en', skill: 'en.tu', after: 'vitcon1', title: 'Tiếng kêu trong rừng', icon: '🏮', giver: 'ncamp', levels: 1, total: 4,
    story: h => [`${h} ơi, chiều rồi, rừng nhiều tiếng kêu lạ lắm!`, 'Con cầm đèn đi thám hiểm với mình nhé?'], end: 'Nhà thám hiểm giỏi quá! Mai mình ra biển tìm tiếp nhé.',
    steps: async m => {
      const TH = window.THREE, D = V.dir(m), P = C.player, K = C.blocks.camp, fx = C.who('ncamp'), bot = D.bot, at = D.at, W = C.W; let lit = .12;
      const loop = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); };
      const put = (r, x, z, yaw) => { D.settle(r); const q = at(x, z); r.g.position.set(q.x, .14, q.z); r.x = q.x; r.z = q.z; r.y0 = .14; if (yaw != null) r.g.rotation.y = yaw; return r; };
      // Cáo là người lớn đi cùng: lúc bé đi thì đi theo, lúc dựng cảnh thì đứng chỗ (x, z)
      const fox = (x, z) => { fx.lead = false; if (x == null) { fx.lead = true; return; } const q = at(x, z); if (bot()) { fx.x = q.x; fx.z = q.z; } else C.npcTo('ncamp', q.x, q.z, 7).catch(() => {}); };
      m.clean(() => { fx.lead = false; fx.x = fx.home.x; fx.z = fx.home.z; fx.yaw = fx.home.yaw; });
      const wear = (r, f, x, y, z, s = 1, ry = 0) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = ry; r.g.children[r.g.children.length - 1].add(g); return g; };   // gắn vào phần đầu biết gật

      // ---------- ánh sáng chiều tím, đèn lồng, đom đóm
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; { const c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 1, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
      const soft = new TH.CanvasTexture(cv), mats = []; m.clean(() => { mats.forEach(x => x.dispose()); soft.dispose(); });
      const glow = (par, x, y, z, size, color, op = .8) => { const mt = new TH.SpriteMaterial({ map: soft, color, transparent: true, opacity: op, blending: TH.AdditiveBlending, depthWrite: false, fog: false }), s = new TH.Sprite(mt); mats.push(mt); s.position.set(x, y, z); s.scale.setScalar(size); par.add(s); if (par === C.scene) m.clean(() => C.scene.remove(s)); return s; };
      const NIGHT = { bg: '#8a83d6', fog: '#8f88d8', sun: '#ffc9a0', hemi: '#cfc8ff', near: 48, far: 150, sunI: 1.25, hemiI: 1.6 }, mix = (a, b, u) => '#' + new TH.Color(a).lerp(new TH.Color(b), u).getHexString(), DAY = C.DAY; let gone = false;
      const dusk = u => { if (gone) return; const o = {}; for (const k in NIGHT) o[k] = typeof NIGHT[k] === 'string' ? mix(DAY[k], NIGHT[k], u) : DAY[k] + (NIGHT[k] - DAY[k]) * u; C.sky(o); }; m.clean(() => { gone = true; C.sky(DAY); });   // thoát giữa lúc trời đang tối dần: tween còn chạy thêm một nhịp
      const FF = 46, fp = new Float32Array(FF * 3), fc = new Float32Array(FF * 3), fg = new TH.BufferGeometry(), fd = Array.from({ length: FF }, (_, i) => ({ x: K.x - 15 + (i * 7.3) % 30, z: K.z - 1 + (i * 11.7) % 17, y: .9 + (i * 1.9) % 3.6, k: i })); fg.setAttribute('position', new TH.BufferAttribute(fp, 3)); fg.setAttribute('color', new TH.BufferAttribute(fc, 3));
      const fm = new TH.PointsMaterial({ map: soft, size: 1.15, vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, fog: false }), flies = new TH.Points(fg, fm); mats.push(fm); flies.frustumCulled = false; C.scene.add(flies); m.clean(() => { C.scene.remove(flies); fg.dispose(); });
      const pg = new TH.PlaneGeometry(9, 9).rotateX(-PI / 2), pm = new TH.MeshBasicMaterial({ map: soft, color: '#ffc04a', transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, fog: false }), pool = new TH.Mesh(pg, pm); mats.push(pm); C.scene.add(pool); m.clean(() => { C.scene.remove(pool); pg.dispose(); }); let lamp = 0, on = 0;
      loop((t, dt) => {
        on += (lit - on) * Math.min(1, (dt || .016) * 1.5); fd.forEach((f, i) => { const v = clamp((on - i / FF) * 6, 0, 1) * (.45 + .55 * sin(t * 2.2 + i * 1.7) ** 2); fp[i * 3] = f.x + sin(t * .5 + i) * 1.3; fp[i * 3 + 1] = f.y + sin(t * .9 + i * 2) * .5; fp[i * 3 + 2] = f.z + cos(t * .4 + i * 1.3) * 1.2; fc[i * 3] = .95 * v; fc[i * 3 + 1] = v; fc[i * 3 + 2] = .35 * v; }); fg.attributes.position.needsUpdate = fg.attributes.color.needsUpdate = true;
        pool.position.set(P.x, .3, P.z); pm.opacity += (lamp * (.62 + sin(t * 5) * .05) - pm.opacity) * .1;
      });
      const holdLamp = () => { m.carry({ build: lantern }); glow(P.held, 0, .55, 0, 4.2, '#ffcf5a', .75); lamp = 1; };

      // ---------- tiếng kêu phát ra từ một chỗ: càng tới gần càng to, kèm vòng sóng trên đất
      const wave = (x, z, c = '#fff6b8') => { const r = m.prop(p => p.ring(0, 0, 0, 1, .07, c, { rx: PI / 2, seg: 24 }), x, .12, z, { shadow: false }); m.tween(1100, u => { r.g.scale.set(.6 + u * 3.4, 1 - u * .9, .6 + u * 3.4); }).then(() => r.remove()).catch(() => {}); };
      const call = (f, x, z, c) => { const q = at(x, z); let nx = 0; return loop(t => { if (t < nx || (G.isSpeaking && G.isSpeaking())) return; nx = t + 2.1; f(clamp(1.15 - hyp(P.x - q.x, P.z - q.z) / 20, .25, 1)); wave(q.x, q.z, c); }); };
      const CRY = { rib: v => { N(140, .12, 'square', .07 * v, 230); later(170, 160, .16, 'square', .07 * v, 260); }, hoo: v => { N(390, .28, 'sine', .16 * v, 350); later(380, 390, .5, 'sine', .16 * v, 330); }, quack: v => { N(330, .16, 'sawtooth', .06 * v, 220); later(230, 330, .2, 'sawtooth', .06 * v, 200); } };
      const buzz = (v = 1) => { N(185, .4, 'sawtooth', .045 * v, 225); later(430, 185, .5, 'sawtooth', .045 * v, 240); };
      const laugh = () => { [660, 780, 700, 880, 990].forEach((f, i) => later(i * 90, f, .08, 'triangle', .12, f * 1.2)); };
      const beads = (a, b, sag, n) => { const c = ['#ffd23f', '#ff7a9a', '#7ae0ff', '#c79bff', '#9cf07a']; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1), q = at(a[0] + (b[0] - a[0]) * u, a[2] + (b[2] - a[2]) * u); return { x: q.x, y: a[1] + (b[1] - a[1]) * u - sin(u * PI) * sag, z: q.z, c: c[i % 5] }; }); };

      // ---------- cảnh có sẵn từ đầu: bụi cây rung, gốc cây to, tổ ong tối đèn, hũ mật
      const bu = D.put(bush, -4.5, 1.2, { sr: 1.6 }), tr = D.put(trunk, 4.5, .7, { sr: 1.9 }), hv = D.put(hive, -11.3, 5.2, { sr: 1.5 }), jr = D.put(jar, -11, 8.3, { sr: 1.1 }), chip = D.cast('chip', 14.5, 12, { ry: -1 }); void tr;
      const L1 = at(-12.8, 10.8), L2 = at(13.6, 9), posts = [L1, L2].map(q => glow(C.scene, q.x, 2, q.z, 3.4, '#ffd76a', 0));

      // 1. mở: trời ngả tím, lông vịt bay xuống cắm lên mũ trứng của Chíp, Cáo đưa đèn lồng
      D.lock(); fox(11.6, 6.4); D.sib(5.2, 7.2); D.cam(8.6, 7.6, 13, { y: 1.8 }); await D.stand(7.2, 8.6, .7);
      const fe = D.put(O.feather, 5, 6, { y: 9, shadow: false }), top = at(9.4, 8.8);
      await D.both(T.feather, () => Promise.all([D.walk(chip, 9.4, 8.8, 1700), m.tween(3000, u => { dusk(u); posts.forEach(s => { s.material.opacity = u * .8; }); fe.g.position.set(top.x - 4 * (1 - u) + sin(u * 11) * 1.5 * (1 - u), 2.5 + 6.5 * (1 - u), top.z - 2 * (1 - u)); fe.g.rotation.z = sin(u * 11) * .6; })]));
      fe.remove(); const plume = wear(chip, O.feather, .1, .86, -.12, .72); chip.g.rotation.y = .1; S.chip(); D.party(chip); G.sfx('star'); { const q = await D.fly(lantern, { x: fx.x, y: 2, z: fx.z }, { x: P.x, y: 2.5, z: P.z }, 700, 1.8); q.remove(); } holdLamp(); lit = .35; await m.say(T.lamp);

      // 2. nghe bụi cây, rồi hỏi ai kêu ribbit
      D.follow(chip); fox(); D.free(); D.wobble(bu); let hush = call(CRY.rib, -4.5, 1.2, '#d9ffb0'); await m.go(at(-4.5, 5), { say: T.bush, r: 2.4, icon: '👂' }); hush(); D.settle(bu); fox(2.6, 6.6);
      const pair = (ok, cry, l1, l2, x) => { let wrong = false; const F = p => A.frog(p, {}), Q = p => A.owl(p, {}); return m.choose({ key: 'who-' + ok, label: ok === 'frog' ? 'Who says ribbit' : 'Who says hoo hoo', at: at(x, 8), options: [{ ok: ok === 'frog', k: 'frog', ...V.paw(2, 150), build: V.behind(F, -2.3, 1.1) }, { ok: ok === 'owl', k: 'owl', ...V.paw(2, 150), build: V.behind(Q, -2.3, 1.1) }], ask: again => { cry(1); return m.say(again ? l2 : [l1, l2]); }, explain: o => { wrong = true; CRY[o.k === 'owl' ? 'hoo' : 'rib'](1); return o.k === 'owl' ? T.owl0 : T.frog0; }, after: ok === 'frog' ? T.frog : T.owl }).then(() => wrong); };
      let wrong = await pair('frog', CRY.rib, T.rib, T.rib2, -4.5);
      // ếch nhảy ra đỡ Chíp lên đầu, cú vỗ cánh bay về gốc cây
      D.lock(); lit = .5; const s1 = P.x < K.x - 4.5 ? -1 : 1, fr = D.cast('frog', -4.5 + s1 * 3.3, 2.2, { s: 1.1 });
      if (!wrong) { const ow = D.cast('owl', -4.5 - s1 * 3.3, 2.2, { s: 1.1 }), q = at(6, -9); ow.move(q.x, 13, q.z, 1900, 1).then(() => ow.remove()).catch(() => {}); }
      D.cam(-3, 5.4, 11, { y: 1.8 }); fox(2.8, 5); D.sib(.9, 5.4); put(chip, -3, 7.4, -.6); await D.stand(-.9, 6.8, -1); CRY.rib(1); await D.hop(fr, -5, 6.6, 2.6, 700); fr.g.rotation.y = .5;
      let ride = null; const mount = async () => { D.settle(chip); const f = fr.g.position; await chip.move(f.x, 2.05, f.z, 550, 1.8); ride = loop(() => { const g = fr.g.position, a = fr.g.rotation.y; chip.g.position.set(g.x - sin(a) * .1, g.y + 2.02, g.z - cos(a) * .1); chip.g.rotation.y = a; }); }, down = (x, z, yaw) => { if (ride) ride(); ride = null; return put(chip, x, z, yaw); };
      await D.both(T.up, mount); S.pop(); D.party(fr); P.anim = 'cheer'; await D.talk(chip, () => { S.chip(); later(330, 140, .16, 'square', .07, 230); later(760, 1500, .08, 'sine', .1, 2000); later(980, 140, .16, 'square', .07, 230); }, T.try1); laugh(); P.anim = 'idle';

      // 3. ong: nghe buzz rồi nhặt ong; mỗi bạn ong tìm được bay vòng quanh đèn lồng
      const bees = [], buds = []; let mode = 'orbit', aim = null;
      const newBee = (x, y, z) => { const r = m.prop(p => bee(p), x, y, z, { shadow: false, s: .85 }); glow(r.g, 0, 0, 0, 2.6, '#ffe06a', .4); bees.push(r); return r; };
      loop((t, dt) => bees.forEach((r, i) => {
        const g = r.g.position, a = t * 2.3 + i * 2.09, q = mode === 'orbit' || !aim ? { x: P.x + cos(a) * 1.9, y: 3.3 + sin(t * 3 + i) * .3, z: P.z + sin(a) * 1.9 } : { x: aim.x + cos(a) * (aim.r || 1.1), y: (aim.y || 2.4) + sin(t * 4 + i * 2) * .4, z: aim.z + sin(a) * (aim.r || 1.1) };
        const dx = q.x - g.x, dz = q.z - g.z, k = Math.min(1, (dt || .016) * 3.4); if (hyp(dx, dz) > .05) r.g.rotation.y = Math.atan2(dx, dz); g.x += dx * k; g.y += (q.y - g.y) * k; g.z += dz * k; }));
      D.follow(fr); D.free(); fox(11, 4.4); bu.remove();
      await m.collect({ key: 'find-bees', label: 'Find the bees', items: [0, 1, 2].map(() => ({ ok: true, build: beeOn })).concat({ ok: false, build: p => p.at(0, 0, 0, -.7, snail) }), ask: again => { buzz(); return m.say(again ? T.bees : [T.buzz, T.bees]); }, found: () => { buzz(); newBee(P.x, 1.5, P.z); buds.push(m.prop(p => daisy(p), P.x, 0, P.z - .9, { sr: .6 })); }, explain: T.snail });
      // cả đàn dẫn đường, bay trước bé một vòng rừng tới tổ
      lit = .62; fox(); mode = 'lead'; const way = [[7, 11.5], [-1.5, 13.4], [-7.5, 11]]; for (let i = 0; i < 3; i++) { const q = at(...way[i]); aim = { ...q, y: 2.4 }; buzz(.7); await m.rings([q], { say: i ? undefined : T.lead, r: 2.6, ry: [.9, 1.4, -1][i] }); }
      const H = at(-11.3, 5.2); aim = { ...H, y: 3.6, r: 1.9 }; D.lock(); buds.forEach(x => x.remove()); fox(-5.6, 5); D.sib(-4, 6.8); D.cam(-9, 7, 11.5, { y: 1.7 }); await D.stand(-6.9, 8, -1); D.settle(fr); down(-5, 9.5, -.9); put(fr, -8.5, 4.9, -.5);
      const hl = glow(hv.g, 0, 1.7, .4, 5.5, '#ffb52e', 0); await D.both(T.hive, async () => { G.sfx('star'); await m.tween(700, u => { hl.material.opacity = u * .8; }); for (let i = 0; i < 6; i++) { N([262, 330, 392, 330, 392, 523][i], .3, 'sawtooth', .04, [270, 338, 400, 338, 400, 535][i]); await m.nap(260); } });
      // hũ mật biết ngáy
      const J = { x: jr.x, z: jr.z }; D.cam(-9.6, 8, 8.5, { y: 1.4 }); D.wobble(jr); N(90, .7, 'sawtooth', .06, 60); later(900, 90, .7, 'sawtooth', .06, 60); await m.say(T.snore); await m.nap(300); D.settle(jr); const st0 = {}, tot = D.put(p => froglet(p, st0), -11, 8.3, { shadow: true }); wear(tot, drip, 0, .74, .05, 1); tot.g.position.y = 1.3; G.sfx('pop'); D.drops(J.x, J.z, '#ffb42e', 9, 2.2); tot.y0 = 1.3;
      { const q = at(-8.8, 9.7); await D.both(T.pop, async () => { await tot.move(q.x, 0, q.z, 800, 2.6); tot.g.rotation.y = .5; CRY.rib(1); D.party(tot); }); } laugh();

      // 4. gom ba bạn ếch ngủ quên dưới chăn lá, rồi cả ban nhạc chơi
      put(fr, -3.6, .1, .3); put(tot, -1.4, .3, 0); D.party(fr, tot); D.follow(chip); D.free(); aim = { ...H, y: 3.5, r: 1.7 }; await m.say(T.miss); fox(11, 3.6);
      await m.count({ key: 'frogs-3', label: 'Get three frogs', n: 3, spread: 5, item: { icon: FROG, build: p => p.at(0, 0, 0, 0, q => froglet(q, {}, { nap: 1 }), 1.25) }, ask: T.get, explain: g => NUM[g] || NUM[7], tick: g => N(140 * (1 + g * .2), .16, 'square', .07, 230 * (1 + g * .2)), after: T.three });
      D.lock(); lit = .78; D.cam(-.6, 4.6, 13.5, { y: 1.5 }); fox(8, 4.8); D.sib(6.4, 7.2); await D.stand(4.9, 6.4, -.7); put(chip, -5.3, 7.2, .5); put(tot, -7.4, 5.2, .5); put(fr, -2.1, 1.7, 0);
      const kits = ['drum', 'uke', 'horn'], spot = [[-3.6, 4.2], [-.6, 5.4], [2.4, 4.2]], bs = spot.map(([x, z]) => D.put(p => { p.cyl(0, .02, 0, 1.25, .16, '#4fae55', { seg: 16, flat: 1 }); p.ring(0, .18, 0, 1.05, .05, '#8edb6a', { rx: PI / 2, seg: 16 }); }, x, z, { shadow: false }));
      const fs = kits.map((k, i) => m.prop(p => froglet(p, {}, { kit: k }), P.x, 1.6, P.z, { s: 1.25 })); await Promise.all(fs.map(async (r, i) => { await m.nap(i * 160); const q = at(...spot[i]); await r.move(q.x, .16, q.z, 650, 2.4); r.g.rotation.y = 0; }));
      const all = [fs[0], fs[1], fs[2], fr], beat = async n => { for (let i = 0; i < n; i++) { const r = all[i % 4], f = [262, 330, 392, 523][i % 4] / 2, y = r.g.position.y; N(f, .14, 'square', .07, f * 1.6); if (i % 2 === 0) N(110, .1, 'sine', .2, 60); await m.tween(270, u => { r.g.position.y = y + sin(u * PI) * .9; }); r.g.position.y = y; } };
      P.anim = 'cheer'; D.party(chip, tot); await D.both(T.band, () => beat(16)); P.anim = 'idle';

      // 5. tiếng hoo hoo ở gốc cây to
      D.settle(chip); D.settle(tot); D.settle(fr); D.follow(chip); D.free(); fox(); hush = call(CRY.hoo, 4.5, .9, '#ffe9b0'); await m.go(at(4.5, 5), { say: T.tree, r: 2.4, icon: '👂' }); hush(); fox(-4, 7.6); fs.forEach((r, i) => { put(r, -9 + i * 2, 3.4 - i % 2, .5); }); bs.forEach(r => r.remove()); put(tot, -8.6, 5.6, .6); put(fr, -5.9, 5.2, .6);
      await pair('owl', CRY.hoo, T.hoo, T.hoo2, 4.5); lit = .9;
      D.lock(); const s2 = P.x < K.x + 4.5 ? -1 : 1, owl = D.cast('owl', 4.5 + s2 * 3.3, 2.2, { s: 1.1 }), perch = at(4.5, .7); D.cam(5, 4, 12, { y: 2.3, pitch: .3 }); fox(.2, 4.4); D.sib(1.6, 7); await D.stand(3.4, 6.2, .5); put(chip, 6, 6, .1); put(fr, 8.6, 4.8, -.4);
      await owl.move(perch.x, 3.35, perch.z, 900, 2.2); owl.g.rotation.y = 0; CRY.hoo(1); await D.talk(chip, () => { S.chip(); later(330, 390, .3, 'sine', .14, 340); later(800, 1500, .08, 'sine', .1, 2000); later(1050, 390, .4, 'sine', .14, 330); }, T.try2);
      // tiếng quack từ rất xa: ai cũng nín thở quay lại nghe
      owl.st.look = .9; const far = at(9, -3.6), ears = () => { CRY.quack(.45); wave(far.x, far.z, '#ffffff'); }; await m.say(T.far); ears(); P.yaw = PI * .75; chip.g.rotation.y = 2.4; fr.g.rotation.y = 2.8; await m.nap(1100); ears(); await m.nap(1100);
      // Chíp quay phắt lại, há mỏ: tiếng quack đầu tiên trong đời, bật cả lông vịt trên mũ
      D.cam(6, 5.6, 7, { y: 1.5, pitch: .24 }); P.yaw = .9; chip.g.rotation.y = 0; fr.g.rotation.y = -1; owl.st.look = 0; await m.nap(500); chip.st.talk = 1; S.quack(); const pc = chip.g.position; D.drops(pc.x, pc.z, '#ffdf57', 10, 2.4);
      await D.both(T.quack, () => m.tween(1300, u => { const k = sin(u * PI); plume.position.y = .86 + k * 2; plume.rotation.y = u * PI * 6; chip.g.scale.set(1 + k * .22, 1 + k * .3, 1 + k * .22); })); chip.st.talk = 0; plume.position.y = .86; plume.rotation.y = 0; chip.g.scale.setScalar(1);
      D.cam(5, 4.6, 12, { y: 2, pitch: .32 }); fr.g.rotation.y = -.4; P.anim = C.pal.anim = fx.anim = 'cheer'; D.party(chip, fr); laugh(); later(600, 660, .08, 'triangle', .12, 800); await D.both(T.wow, () => m.tween(1200, u => { owl.g.rotation.y = u * PI * 2; })); P.anim = 'idle'; C.pal.anim = null; fx.anim = 'idle'; owl.g.rotation.y = 0;

      // 6. theo tiếng quack tới lều: đèn dây sáng lên từng bóng, cả rừng mở tiệc
      D.follow(chip, fr); D.free(); fox(); hush = call(CRY.quack, 9, -3.2, '#ffffff'); await m.go(at(9, 1.4), { say: T.go, r: 2.4, icon: '🦆' }); hush();
      D.lock(); lit = 1; D.cam(7.2, .6, 17, { y: 2.3, pitch: .5 }); fox(12.6, 1.6); D.sib(11.2, 4.4); await D.stand(8.8, 4, 0); put(chip, 6.6, 4, .1); put(fr, 10.8, .6, -.2); fs.forEach((r, i) => put(r, 6.6 + i * 1.9 - (i === 1 ? .1 : 0), 1.2 - (i % 2) * .7, 0)); put(tot, 12.8, 4.4, -.3); [...fs, chip].forEach(r => { r.y0 = .14; });
      const inn = at(8, -7.4), warm = glow(C.scene, inn.x, 2.4, inn.z, 11, '#ffb347', 0), G1 = [[8, 6.3, -5.2], [5.4, 4.2, .4], .9, 8], G2 = [[8, 6.3, -5.2], [13.4, 4, -.6], 1, 8], SK = [[3, 6.4, -9.6], [8, 6.4, -5.3], 1.3, 9], bulbs = [...beads(...G1), ...beads(...G2)]; m.prop(p => bulbs.forEach(b => p.ball(b.x - K.x, b.y, b.z - K.z, .17, b.c, { seg: 7, flat: 1 })), K.x, 0, K.z, { shadow: false }); { const q = at(13.4, -.6); m.prop(p => { p.cyl(0, 0, 0, .13, 4, WOOD, { seg: 7 }); p.ball(0, 4.05, 0, .22, GOLD, { seg: 8 }); }, q.x, 0, q.z); }
      await D.both(T.tent, async () => { m.tween(900, u => { warm.material.opacity = u * .75; }).catch(() => {}); for (const [i, b] of [...bulbs, ...beads(...SK)].entries()) { glow(C.scene, b.x, b.y, b.z, 1.9, b.c, .85); if (i % 3 === 0) { N([523, 587, 659, 784, 880, 1047][i / 3 % 6], .12, 'triangle', .1); await m.nap(130); } } });
      mode = 'lead'; { const q = at(8, -1.4); aim = { ...q, y: 5, r: 2.4 }; } D.party(chip, fr, tot, ...fs); lamp = 0; m.carry({ build: hat }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); P.anim = 'cheer'; await D.both(T.hat, () => beatAll()); P.anim = 'idle';
      async function beatAll() { for (let i = 0; i < 8; i++) { const f = [262, 330, 392, 330, 349, 440, 392, 523][i]; N(f / 2, .14, 'square', .06, f * .8); N(f, .2, 'triangle', .1); await m.nap(240); } }

      // 7. chỉ mình bé thấy: đuôi trắng ngoáy sau gốc cây; quay lại thì chỉ còn dấu chân to
      const tail = D.cast('mumTail', 2.85, .2, { ry: PI, s: 1.05 }); tail.st.wag = 1; [chip, fr, tot].forEach(r => { D.settle(r); r.g.rotation.y = .7; D.party(r); }); D.cam(3.4, 1.8, 11, { y: 1.8, pitch: .36, yaw: -.45 }); [0, 260, 520].forEach(t => later(t, 700, .06, 'sine', .08, 900)); await m.nap(3200); { const q = at(5, -.6); await tail.move(q.x, 0, q.z, 350); } tail.remove(); G.sfx('pop'); await m.nap(500);
      fox(6.4, 5.8); D.sib(3.7, 6.4); [chip, fr].forEach(r => D.settle(r)); put(fr, 4.4, 3.4, -.9); D.cam(-1.6, 3.6, 14, { y: 1.2, pitch: .5 }); await D.stand(1.2, 5, -1.1);
      for (let i = 0; i < 9; i++) { D.put(p => O.foot(p, '#5b8a3f'), 1.6 - i * 1.75, 1.8 + (i % 2 ? 1 : 0) + i * .06, { ry: -PI / 2, s: 1.35, shadow: false }); N(200 + i * 14, .09, 'sine', .14, 120); await m.nap(170); }
      put(chip, 3, 3.4, -1.4); await D.both(T.foot, async () => { await D.hop(chip, -1.9, 2.1, 1.2, 600); chip.g.rotation.y = -.5; }); S.quack(); await m.nap(900);
    },
    lines: () => [...Object.values(T), ...NUM.slice(1)] });
})();

