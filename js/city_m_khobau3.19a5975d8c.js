// Truyện "Bản đồ kho báu", chặng 3: Bản đồ của khủng long. Con làm nhà khảo cổ, nghe lời chỉ đường (trái, phải, thẳng, quay lại, trước, sau, đi qua) rồi làm đúng.
// Bí mật: cái thùng gỗ ôm mảnh bản đồ chạy đi. Hoá ra nó đang giúp mình.
(function () {
  const C = G.CITY, W = C.W, P = C.player, KB = C.KB, N = G.NUM, PI = Math.PI, INK = '#2b2140', BONE = '#fff6df', SHADE = '#e3d3a8', ORANGE = '#ff9f55';
  const rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)], cap = s => s[0].toUpperCase() + s.slice(1), same = (a, b) => a[0] === b[0] && a[1] === b[1];

  // ---------- hướng đi: ô [cột, hàng], hàng tăng là đi thẳng lên phía trên màn hình. Trái phải tính theo tay của bé
  const D = {
    U: { v: [0, 1], t: 'đi thẳng lên', yaw: PI, r: 0, c: '#58b947', op: 'D' }, L: { v: [-1, 0], t: 'sang trái', yaw: -PI / 2, r: 270, c: '#3f9ff0', op: 'R' }, R: { v: [1, 0], t: 'sang phải', yaw: PI / 2, r: 90, c: '#ff8a3d', op: 'L' },
    B: { v: [0, -1], t: 'quay lại', yaw: 0, r: 180, c: '#a77bf0', op: 'U' }, D: { v: [0, -1], t: 'đi xuống', yaw: 0, r: 180, c: '#a77bf0', op: 'U' },
  }, SIDE = { L: 'trái', R: 'phải' };
  const leg = ([d, n]) => `${D[d].t} ${N[n]} bước`, way = l => l.length < 2 ? [cap(leg(l[0])) + '.'] : [`${cap(leg(l[0]))}, rồi ${leg(l[1])}.`, ...(l[2] ? [`Cuối cùng, ${leg(l[2])}.`] : [])];
  const go = (c, d, n = 1) => [c[0] + D[d].v[0] * n, c[1] + D[d].v[1] * n], stops = l => l.reduce((a, [d, n]) => [...a, go(a[a.length - 1], d, n)], [[0, 0]]), steps = l => l.flatMap(([d, n]) => Array(n).fill(d));

  // ---------- kho đề. fit: mọi điểm dừng nằm trong sân, điểm cuối không thẳng hàng với tổ
  const fit = (l, w, h) => { const s = stops(l), e = s[s.length - 1]; return s.every(([c, r]) => Math.abs(c) <= w && r >= 0 && r <= h) && e[0] !== 0 && e[1] > 0; };
  const SD = ['L', 'R'], all = f => { const o = []; for (const s of SD) for (let a = 1; a < 5; a++) for (let b = 1; b < 4; b++) for (let c = 1; c < 3; c++) o.push(f(s, a, b, c)); return [...new Map(o.filter(Boolean).map(l => [JSON.stringify(l), l])).values()]; };
  const WALK = [
    all((s, a, b) => (b === 1 ? [['U', a], [s, 1]] : null)).filter(l => fit(l, 1, 3)),
    [...all((s, a, b, c) => [['U', a], [s, b], ['U', c]]), ...all((s, a, b, c) => [[s, b], ['U', a], [D[s].op, c]])].filter(l => fit(l, 2, 3)),
    all((s, a, b, c) => (b < a ? [[s, c], ['U', a], ['B', b]] : null)).filter(l => fit(l, 2, 4)),   // quay lại luôn là đoạn cuối: quay lại rồi mới rẽ thì trái phải dễ hiểu ngược
  ];
  const DIG = [[...all((s, a, b) => [['U', a], [s, b]]), ...all((s, a, b) => [[s, b], ['U', a]])].filter(l => fit(l, 2, 3)), WALK[1]];
  // đường trên giấy: các đoạn khác hẳn nhau để mỗi thẻ chỉ có một chỗ
  const MAPS = [...all((s, a, b, c) => (a !== c ? [['U', a], [s, b], ['U', c]] : null)), ...all((s, a, b, c) => [[s, b], ['U', a], [s, c]]).filter(l => l[0][1] !== l[2][1])].filter(l => fit(l, 3, 3) && Math.abs(stops(l)[3][0]) <= 3);
  const back = l => l.slice().reverse().map(([d, n]) => [D[d].op, n]);

  const EAT = { la: 'đống lá', nuoc: 'bát nước', tao: 'quả táo', goi: 'cái gối' }, EK = Object.keys(EAT);
  const BIN = { L: 'bên trái', R: 'bên phải', F: 'phía trước', K: 'phía sau' }, BK = Object.keys(BIN);
  const put = (k, b) => `Đặt ${EAT[k]} ở ${BIN[b]} Su Su.`;
  const hard = (k, b) => b === 'F' ? [`Đặt ${EAT[k]} ở phía Su Su đang nhìn.`] : b === 'K' ? [`Đặt ${EAT[k]} ở phía có cái đuôi.`] : [`Đặt ${EAT[k]} ở bên cạnh Su Su.`, `Nhưng đừng đặt ở ${BIN[b === 'L' ? 'R' : 'L']} nhé.`];
  const LAND = { cay: 'cái cây', da: 'hòn đá' }, near = (s, k) => `Thùng trốn ngay ${BIN[s]} ${LAND[k]}.`, here = (s, k) => `Chỗ này ở ${BIN[s]} ${LAND[k]}.`, by = k => `Thùng trốn ngay cạnh ${LAND[k]}.`, nor = (a, b) => `Không ở ${BIN[a]}, cũng không ở ${BIN[b]}.`, notAt = a => `Lời dặn là không ở ${BIN[a]}.`;
  const THING = { hoa: 'bông hoa', da: 'hòn đá', nam: 'cây nấm', trung: 'quả trứng', trong: 'cái trống' }, TK = Object.keys(THING), pass = (a, b) => `Đi qua ${THING[a]}, rồi đi qua ${THING[b]}.`;

  const T = {
    who: 'Ơ, thùng gỗ của ai để đây nhỉ?', step: 'Mỗi dấu chân là một bước.', start: 'Con đi từ tổ trứng nhé.', leg: 'A, dưới cát có xương khủng long!',
    moved: 'Ủa, lúc nãy cái thùng ở bên kia mà?', dig: 'Con lái xe đào nhé. Bước vào mũi tên là xe chạy.', rib: 'Xe đào trúng rồi! Thêm khúc xương nữa!', gate: 'Xe đi qua cổng đỏ trước đã.', noGate: 'Xe chưa đi qua cổng đỏ.', bump: 'Có hòn đá, xe phải đi vòng nhé.',
    su: 'Trứng nở rồi! Đây là em bé Su Su.', feed: 'Con đặt đồ quanh Su Su đúng lời cô nhé.', yum: 'Su Su thích quá! Bé tìm được khúc xương đuôi.', tail: 'Phía sau là phía có cái đuôi.', look: 'Phía trước là phía Su Su đang nhìn.', side: 'Bên cạnh là bên trái hoặc bên phải.',
    run: 'Kìa, cái thùng mọc chân chạy mất rồi!', took: 'Nó ôm theo mảnh bản đồ của mình!', car: 'Con lên xe khủng long đuổi theo nào!', cross: 'Con lái theo dấu vàng tới gần ngã tư nhé.', roof: 'Cô đang đứng trên mái, cô thấy nó rồi!',
    early: 'Con rẽ sớm quá.', first: 'Đây mới là ngã tư thứ nhất.', again: 'Mình quay về chỗ cũ nhé.', good: 'Đúng đường rồi! Dấu chân của nó đây.', later: 'Tới ngã tư thứ hai, con mới rẽ.',
    hush: 'Suỵt! Nó đang đứng im giả vờ kìa.', cloth: 'Nó chui dưới một tấm vải rồi.', peek: 'Hai con mắt! Trong thùng có ai vậy?', flee: 'Nó chạy về nhà khủng long rồi!', neck: 'Nó để lại cho mình khúc xương cổ này.', home: 'Mình lái xe về nhà khủng long nhé.',
    call: 'Nó đứng ở kia. Con chỉ đường cho nó nhé.', paper: 'Con nhìn đường trên giấy, từ cái thùng tới dấu đỏ.', cards: 'Con xếp các thẻ thành lời chỉ đường.', came: 'Thùng đã đi từ tổ trứng theo đường này.', ret: 'Con xếp đường về tổ trứng cho nó nhé.', rev: 'Đường về phải đi ngược lại.', obey: 'Cái thùng nghe lời con kìa!',
    push: 'Ơ, nó đẩy mảnh bản đồ ra cho mình!', help: 'Thì ra cái thùng đang giúp mình!', three: 'Mảnh thứ ba đây rồi! Chỉ còn một mảnh thôi.', sea: 'Đường đỏ dẫn ra biển, tới ngọn hải đăng.', dark: 'Hải đăng kia rồi. Sao nó lại tắt đèn nhỉ?', bye: 'Thùng chạy về phía biển rồi! Nhà nó gần biển à?', whole: 'Bộ xương đủ rồi! Nó nhảy múa mừng con đó!',
    soon: 'Con dừng sớm quá.', countU: 'Con đếm lại số bước đi lên nhé.', countP: 'Con đếm lại dấu chân trên giấy nhé.', noB: 'Con quên quay lại rồi.', hintL: 'Bên trái là phía hố xương.', hintR: 'Bên phải là phía bạn cổ dài.', ready: 'Con chưa cho xe chạy bước nào.',
  };
  const SEG = ['đoạn đầu tiên', 'đoạn thứ hai', 'đoạn cuối'];
  const L = { count: s => `Con đếm lại số bước sang ${SIDE[s]} nhé.`, notBy: s => `Chỗ này chưa ở bên ${SIDE[s]} hòn đá.`, view: i => `Con nhìn lại ${SEG[i]} trên giấy nhé.`, miss: s => `Con chưa sang bên ${SIDE[s]}.`, still: l => `Con còn phải ${leg(l)}.`, turn: s => `Tới ngã tư, con rẽ ${SIDE[s]} nhé.`, turn2: s => `Đi thẳng qua một ngã tư, rồi rẽ ${SIDE[s]}.`, no: s => `Con đừng rẽ ${SIDE[s]} nhé.`, did: s => `Con rẽ ${SIDE[s]} rồi.`,
    dig: s => `Rồi đào ngay bên ${SIDE[s]} hòn đá.`, isBin: b => `Con đặt ở ${BIN[b]} rồi.`, is: k => `Đây là ${THING[k]}.`, first: k => `Con đi qua ${THING[k]} trước.`, next: k => `Bây giờ đến ${THING[k]}.`, card: l => `Thẻ này là ${leg(l)}.`, seg: (i, l) => `${cap(SEG[i])} là ${leg(l)}.` };
  // vì sao ô này chưa đúng: nói đúng chỗ bé đang đứng
  const why = (e, l) => {
    const s = stops(l), t = s[s.length - 1], i = s.slice(0, -1).findIndex(x => same(x, e)), side = c => (c < 0 ? 'L' : 'R');
    if (l.some(x => x[0] === 'B') && e[0] === t[0] && e[1] > t[1]) return T.noB; if (i >= 0) return i ? L.still(l[i]) : T.soon;
    if (!e[0]) return L.miss(side(t[0])); if (side(e[0]) !== side(t[0])) return t[0] < 0 ? T.hintL : T.hintR; return e[0] !== t[0] ? L.count(side(t[0])) : T.countU;
  };

  // ---------- hình phẳng: mũi tên, thẻ, bản đồ đường đi
  const arrow = (d, w = 100) => `<svg viewBox="0 0 100 100" style="width:${w}px;height:${w}px"><g transform="rotate(${D[d].r} 50 50)"><path d="M50 8L90 50H67V90H33V50H10Z" fill="${D[d].c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g></svg>`;
  const card = ([d, n]) => `<div style="display:flex;align-items:center;gap:6px;height:104px">${arrow(d, 88)}<b style="font-size:78px;line-height:1">${n}</b></div>`, row = l => `<div style="display:flex;gap:22px;align-items:center">${l.map(([d, n]) => `<span style="display:flex;gap:3px">${arrow(d, 62).repeat(n)}</span>`).join('')}</div>`;
  const print2 = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})" fill="${c}"><ellipse cy="5" rx="8" ry="7"/><ellipse cx="-8" cy="-6" rx="3.6" ry="7" transform="rotate(-24 -8 -6)"/><ellipse cy="-9" rx="3.6" ry="8"/><ellipse cx="8" cy="-6" rx="3.6" ry="7" transform="rotate(24 8 -6)"/></g>`;
  // homeward: thùng đứng ở cuối đường, tổ trứng ở đầu đường
  const sheet = (l, homeward, lit = -1) => {
    const s = stops(l), xs = s.map(a => a[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...s.map(a => a[1])), U = 46, X = c => 34 + (c - x0) * U, Y = r => 34 + (y1 - r) * U, w = 68 + (x1 - x0) * U, h = 68 + y1 * U; let out = '', c = [0, 0];
    for (let i = x0; i <= x1; i++) for (let j = 0; j <= y1; j++) out += `<rect x="${X(i) - 21}" y="${Y(j) - 21}" width="42" height="42" rx="9" fill="#ead09a"/>`;
    l.forEach(([d, n], k) => { for (let i = 0; i < n; i++) { const e = go(c, d), done = homeward ? l.length - 1 - k <= lit : k <= lit; out += print2((X(c[0]) + X(e[0])) / 2, (Y(c[1]) + Y(e[1])) / 2, D[d].r, done ? '#3f9d3a' : '#8a5a34'); c = e; } });
    const tub = ([a, b]) => `<g transform="translate(${X(a)} ${Y(b)}) scale(.7)" stroke="${INK}" stroke-width="3"><path d="M-13 -15q13 -5 26 0q6 15 0 31q-13 5 -26 0q-6 -16 0 -31Z" fill="#c98a4b"/><path d="M-15 -7q15 5 30 0M-15 9q15 5 30 0" fill="none" stroke="#5b6478" stroke-width="4"/></g>`, nest = `<g transform="translate(${X(0)} ${Y(0)}) scale(.75)" stroke="${INK}" stroke-width="3"><ellipse cy="9" rx="19" ry="9" fill="#a86d38"/><ellipse cy="-3" rx="10" ry="13" fill="#fff6df"/></g>`, e = s[s.length - 1], H = Math.min(196, 300 * h / w);
    return `<svg viewBox="0 0 ${w} ${h}" style="height:${H}px;width:${H * w / h}px;display:block">${out}${homeward ? nest + tub(e) : tub([0, 0]) + `<path d="M${X(e[0]) - 9} ${Y(e[1]) - 9}l18 18m0 -18l-18 18" stroke="#ee4350" stroke-width="8" stroke-linecap="round"/>`}</svg>`;
  };

  // ---------- hình khối
  const PR = '#b98a4c', foot = (p, s = 1, c = PR, y = .02) => { p.cyl(0, y, .2 * s, .44 * s, .04, c, { seg: 12, flat: 1 }); for (const a of [-.5, 0, .5]) p.ball(Math.sin(a) * .82 * s, y + .02, .2 * s - Math.cos(a) * .82 * s, .2 * s, c, { seg: 7, sy: .12, sz: 2.1, ry: -a, flat: 1 }); };
  const tile = (p, x, z, s, a, b) => { p.soft(x, 0, z, s, .16, s, a, { b: .07 }); p.slab(x, z, s * .8, s * .8, b, .18); };
  const nest = p => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.ball(Math.cos(a) * 1.05, .22, Math.sin(a) * 1.05, .36, i % 2 ? '#c98a4b' : '#a86d38', { seg: 6, sy: .7, ry: i }); } p.disc(0, 0, 1, '#f0cf8a', .22, { seg: 16 }); };
  const bone = p => { p.cyl(0, 0, 0, .17, 1.5, BONE, { seg: 8, rz: -PI / 2 }); for (const x of [0, 1.5]) for (const s of [-1, 1]) p.ball(x, s * .17, 0, .26, BONE, { seg: 8 }); };
  const tube = (p, pts, r, c, n = 10, s = 6) => p.raw(new p.T.TubeGeometry(new p.T.CatmullRomCurve3(pts.map(a => new p.T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, c);
  const vert = (p, pts, r, k) => { const cv = new p.T.CatmullRomCurve3(pts.map(a => new p.T.Vector3(...a))); tube(p, pts, r * .55, SHADE); for (let i = 0; i <= k; i++) { const v = cv.getPoint(i / k), q = r * (1.25 - .5 * i / k); p.ball(v.x, v.y, v.z, q, BONE, { seg: 8, sx: 1 }); p.cone(v.x, v.y + q * .6, v.z, q * .45, q * 1.1, BONE, { seg: 5 }); } };
  // bộ xương: năm phần vẽ quanh cùng một gốc (giữa bệ), đầu quay về bên trái
  const SKEL = {
    leg: p => { for (const s of [-1, 1]) { const z = s * .62; tube(p, [[.45, 2.75, z * .7], [-.15, 2, z], [.35, 1.25, z], [.05, .78, z]], .16, BONE, 8, 7); for (const [x, y] of [[.45, 2.75], [-.15, 2], [.35, 1.25]]) p.ball(x, y, z * (y > 2.5 ? .7 : 1), .25, BONE, { seg: 8 }); for (const a of [-.35, 0, .35]) p.cyl(.1, .72, z + a * .3, .1, .75, BONE, { seg: 6, rz: 1.35, ry: a }); } p.ball(.5, 2.75, 0, .42, BONE, { seg: 10, sz: 1.3 }); },
    rib: p => { vert(p, [[.6, 2.95, 0], [-.3, 3.15, 0], [-1.25, 3.2, 0]], .24, 4); for (let i = 0; i < 4; i++) { const x = .15 - i * .4, h = .95 - Math.abs(i - 1.6) * .14; for (const s of [-1, 1]) tube(p, [[x, 3.1, 0], [x - .02, 2.95, s * .62], [x - .08, 3.1 - h * .75, s * .66], [x - .16, 3.1 - h * 1.25, s * .2]], .085, BONE, 7, 5); } for (const s of [-1, 1]) { tube(p, [[-1.1, 2.75, s * .5], [-1.55, 2.35, s * .6], [-1.95, 2.5, s * .5]], .09, BONE, 5, 5); for (const a of [-.1, .1]) p.cone(-1.95, 2.45 + a, s * .5, .06, .28, BONE, { seg: 5, rz: 1.3 }); } },
    tail: p => vert(p, [[.9, 2.85, 0], [1.7, 2.5, 0], [2.6, 2.45, 0], [3.5, 2.95, 0]], .23, 8),
    neck: p => vert(p, [[-1.3, 3.3, 0], [-1.65, 3.7, 0], [-1.7, 4.2, 0], [-1.85, 4.55, 0]], .21, 4),
    head: p => p.at(-2.15, 4.55, 0, -PI / 2 + .35, q => { q.ball(0, .5, 0, .66, BONE, { seg: 12, sy: .85 }); q.ball(0, .36, .75, .52, BONE, { seg: 11, sy: .72, sz: 1.35 }); q.soft(0, -.3, .55, .78, .22, 1.35, SHADE, { b: .1 }); for (const s of [-1, 1]) { q.ball(s * .38, .62, .42, .22, INK, { seg: 9, sz: .7 }); q.ball(s * .4, .67, .56, .07, '#ffffff', { seg: 6 }); q.ball(s * .16, .56, 1.36, .07, INK, { seg: 6 }); for (let i = 0; i < 4; i++) { q.cone(s * .33, .08, .35 + i * .26, .07, .2, '#ffffff', { seg: 5, rx: PI }); q.cone(s * .31, -.1, .45 + i * .24, .06, .17, '#ffffff', { seg: 5 }); } } }),
  }, SK = ['leg', 'rib', 'tail', 'neck', 'head'];
  const stand = p => { p.soft(.4, 0, 0, 6.6, .5, 2.6, '#17766b', { b: .12 }); p.soft(.4, .45, 0, 6, .14, 2.1, '#fff1d2', { b: .06 }); p.cyl(.5, .5, 0, .07, 2.3, '#8d9bb8', { seg: 6 }); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.ball(.4 + s * (2.6 - i * .35), .62, .95 - i * .1, .1, '#ffd23f', { seg: 6 }); };
  // xe đào: mũi hướng +z
  const digger = st => p => {
    for (const s of [-1, 1]) { p.soft(s * .72, 0, 0, .46, .55, 2, '#3d3a52', { b: .2 }); for (const z of [-.6, 0, .6]) p.cyl(s * .72 + (s > 0 ? .2 : -.26), .28, z, .19, .06, '#ffd23f', { rz: -PI / 2, seg: 9 }); }
    p.soft(0, .5, -.15, 1.55, .62, 1.6, '#ffc52e', { b: .16 }); p.soft(.3, 1.05, -.2, .85, .95, 1, '#ffd95e', { b: .12 }); p.box(.3, 1.3, .29, .66, .55, .06, '#8fe0ff'); for (const s of [-1, 1]) p.box(.3 + s * .43, 1.3, -.15, .04, .5, .6, '#8fe0ff'); p.box(.3, 1.98, -.2, 1, .1, 1.15, '#ff8a3d'); p.soft(-.42, 1.05, -.6, .5, .4, .6, '#ff8a3d', { b: .1 }); p.cyl(-.45, 1.4, -.6, .07, .45, '#5b6478', { seg: 6 });
    for (const s of [-1, 1]) p.ball(s * .5, .82, .68, .12, '#fff7c4', { seg: 7 });
    p.part(-.42, 1.05, .25, q => { q.box(0, 0, .75, .26, .26, 1.7, '#ffb020', { rx: -.62 }); q.box(0, .15, 1.72, .22, 1, .22, '#ffc52e', { rx: -.25 }); q.ball(0, 1.08, 1.5, .2, '#5b6478', { seg: 7 }); q.soft(0, -.32, 1.92, .62, .5, .5, '#5b6478', { b: .1 }); for (const x of [-.2, 0, .2]) q.cone(x, -.2, 2.14, .07, .24, '#e8edf5', { seg: 4, rx: PI - .4 }); }, (g, t) => { g.rotation.x = st.dig ? .25 + Math.sin(t * 14) * .3 : Math.sin(t * 2) * .03; });
  };
  const archGate = p => { for (const s of [-1, 1]) { p.cyl(s * 1.08, 0, 0, .15, 1.9, '#ee4350', { seg: 8 }); p.ball(s * 1.08, .1, 0, .24, '#b92c38', { seg: 7 }); } p.raw(new p.T.TorusGeometry(1.08, .16, 7, 14, PI), 0, 1.9, 0, 1, 1, 1, '#ee4350'); p.ball(0, 3.1, 0, .22, '#ffd23f', { seg: 7 }); };
  const rock = p => { p.ball(0, .55, 0, .95, '#9aa3b5', { seg: 7, sy: .85 }); p.ball(.55, .32, .35, .52, '#b4bccb', { seg: 6 }); p.ball(-.55, .3, .3, .45, '#858ea3', { seg: 6 }); p.ball(-.1, 1.22, .1, .42, '#7ccb5c', { seg: 7, sy: .3 }); };
  const tree = p => { p.cyl(0, 0, 0, .36, 2.3, '#8a5a34', { seg: 8, r2: .24 }); for (const [x, y, z, r, c] of [[0, 3.2, 0, 1.35, '#57b84a'], [.85, 2.7, .25, .85, '#6cc95a'], [-.8, 2.8, .1, .9, '#4aa84e']]) p.ball(x, y, z, r, c, { seg: 10 }); for (let i = 0; i < 4; i++) p.ball(-.7 + i * .5, 2.8 + (i % 2) * .6, 1.05, .16, '#ff5d5d', { seg: 6 }); };
  const cloth = p => { p.cyl(0, .2, 0, 1.28, 2, '#8d6bd6', { r2: .88, seg: 16, top: '#a98bf0' }); p.ball(0, 2.18, 0, .9, '#a98bf0', { seg: 14, sy: .3 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.cos(a) * 1.24, .22, Math.sin(a) * 1.24, .33, i % 2 ? '#8d6bd6' : '#ffd23f', { seg: 7, sy: .8 }); } for (const [a, y] of [[-.6, 1], [.5, 1.5], [0, .7], [1.1, .9], [-1.2, 1.5]]) p.ball(Math.sin(a) * (1.26 - y * .16), y, Math.cos(a) * (1.26 - y * .16), .2, '#ffe9a8', { seg: 8, sz: .4, ry: a }); };
  // em bé Su Su: quay lưng về phía con (nhìn về +z rồi xoay cả hình), đuôi ở phía sau
  const susu = st => p => {
    for (const s of [-1, 1]) { p.cyl(s * .48, 0, .05, .3, .6, ORANGE, { seg: 9, r2: .34 }); for (const k of [-1, 0, 1]) p.ball(s * .48 + k * .16, .08, .38, .1, '#fff1a8', { seg: 5 }); p.ball(s * .74, 1.2, .5, .16, ORANGE, { seg: 7, sy: 1.6, rx: -.7 }); }
    p.ball(0, 1.12, 0, .86, ORANGE, { seg: 14, sy: 1.02 }); p.ball(0, 1, .32, .66, '#ffe2b5', { seg: 11 }); tube(p, [[0, .75, -.55], [0, .5, -1.25], [0, .45, -1.95], [0, .8, -2.5]], .3, ORANGE, 8, 8); p.ball(0, .85, -2.55, .24, ORANGE, { seg: 8 }); p.ball(0, .52, -1.85, .32, ORANGE, { seg: 8 });
    for (const [y, z, r] of [[1.85, -.42, .2], [1.5, -.8, .22], [1.05, -1, .2], [.88, -1.5, .17], [.85, -2, .15], [1.1, -2.5, .13]]) p.cone(0, y - .1, z, r, r * 2.1, '#ff6b4a', { seg: 5, rx: -.6 }); for (const [x, y, z] of [[.5, 1.55, -.5], [-.55, 1.35, -.52], [.35, .95, -.78], [-.25, 1.75, -.52]]) p.ball(x, y, z, .14, '#ffd98a', { seg: 7, sz: .5 });
    p.part(0, 1.75, .25, q => { q.ball(0, .62, 0, .78, ORANGE, { seg: 14, sy: .95 }); q.ball(0, .42, .52, .56, '#ffe2b5', { seg: 11, sy: .75 }); for (const s of [-1, 1]) { q.ball(s * .34, .85, .56, .24, '#ffffff', { seg: 9 }); q.ball(s * .35, .87, .76, .13, INK, { seg: 7 }); q.ball(s * .39, .93, .87, .045, '#ffffff', { seg: 5 }); q.ball(s * .52, .46, .62, .14, '#ff8fa3', { seg: 7, sz: .5 }); q.ball(s * .13, .56, 1.03, .045, INK, { seg: 5 }); } q.box(0, .28, 1.02, .34, .05, .05, '#a8434f'); q.cone(0, 1.22, -.3, .16, .36, '#ff6b4a', { seg: 5, rx: -.6 }); q.cyl(0, 1.2, .02, .58, .22, '#d6f0ff', { r2: .4, seg: 10 }); q.ball(0, 1.42, .02, .4, '#d6f0ff', { seg: 10, sy: .5 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.cone(Math.cos(a) * .52, 1.02, .02 + Math.sin(a) * .52, .15, .2, '#d6f0ff', { seg: 3, rx: PI }); } }, (g, t) => { g.rotation.y = st.look ? PI * .82 : Math.sin(t * .9) * .22; g.rotation.x = st.eat ? Math.abs(Math.sin(t * 9)) * .3 : 0; });
  };
  const EB = {
    la: p => { for (let i = 0; i < 9; i++) p.ball(Math.cos(i * 2.4) * .55, .16 + (i % 3) * .2, Math.sin(i * 2.4) * .45, .42, ['#58bd3c', '#7ed957', '#46a838'][i % 3], { seg: 7, sy: .3, sz: .6, ry: i, rz: (i % 3 - 1) * .35 }); },
    nuoc: p => { p.cyl(0, 0, 0, .62, .5, '#4d9de0', { r2: .9, seg: 16 }); p.cyl(0, .42, 0, .8, .1, '#a9e6ff', { seg: 16, flat: 1 }); for (let i = 0; i < 5; i++) p.ball(Math.sin(i * 1.3 - 2.6) * .76, .25, Math.cos(i * 1.3 - 2.6) * .76, .1, '#ffffff', { seg: 6 }); },
    tao: p => { p.ball(0, .62, 0, .68, '#ee4350', { seg: 13, sy: .92 }); p.ball(-.24, .85, .5, .13, '#ffb3ba', { seg: 6 }); p.cyl(0, 1.12, 0, .06, .4, '#7a4a28', { seg: 5, rz: -.2 }); p.ball(.28, 1.36, 0, .24, '#58bd3c', { seg: 7, sy: .35, rz: .4 }); },
    goi: p => { p.ball(0, .4, 0, 1, '#ff8fbd', { seg: 13, sy: .38, sz: .75 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.ball(a * .82, .4, b * .56, .17, '#ff5f9c', { seg: 6 }); p.ball(0, .75, 0, .11, '#fffaf0', { seg: 6 }); },
  };
  const TB = {
    hoa: p => { p.cyl(0, 0, 0, .1, 1.5, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .4, .7, 0, .36, '#5bbf50', { seg: 7, sy: .4, rz: s * .5 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .52, 1.95 + Math.sin(i * 1.047) * .52, 0, .36, '#ff7aa2', { seg: 8, sz: .5 }); p.ball(0, 1.95, .12, .34, '#ffd23f', { seg: 9 }); },
    da: rock, nam: p => { p.cyl(0, 0, 0, .42, 1.15, '#fff3df', { seg: 11, r2: .34 }); p.ball(0, 1.25, 0, 1, '#ff5d5d', { seg: 14, sy: .68 }); for (const [a, b] of [[-.5, .75], [.45, .8], [0, .3], [1.3, .7], [-1.4, .7]]) p.ball(Math.sin(a) * b * .92, 1.25 + (1 - b) * .7 + .12, Math.cos(a) * b * .92, .17, '#ffffff', { seg: 7 }); },
    trung: p => { p.at(0, 0, 0, 0, nest, .75); p.ball(0, 1.05, 0, .72, '#fff6df', { seg: 13, sy: 1.3 }); for (const [x, y, z] of [[-.3, 1.3, .6], [.32, .95, .64], [.1, 1.62, .45], [-.45, .8, .5]]) p.ball(x, y, z, .15, '#ff8a5c', { seg: 7, sz: .5 }); },
    trong: p => { p.cyl(0, 0, 0, .78, 1.15, '#ee4350', { seg: 16 }); for (const y of [0, 1]) p.cyl(0, y, 0, .85, .18, '#ffd23f', { seg: 16 }); p.cyl(0, 1.16, 0, .74, .06, '#fffaf0', { seg: 16, flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * .1, 1.3, .1, .05, 1, '#8a5a34', { seg: 5, rz: -PI / 2 * s, ry: .5 }); p.ball(s * .95, 1.3, s * -.4 + .1, .12, '#fff3df', { seg: 6 }); } },
  };
  const helmet = p => { p.cyl(0, 0, -.05, .84, .08, '#d8a24e', { seg: 18 }); p.ball(0, .05, -.04, .62, '#f0c97c', { seg: 14, sy: .82 }); p.cyl(0, .04, -.04, .64, .15, '#8a5a34', { seg: 16 }); p.ball(0, .22, .56, .14, '#fff7c4', { seg: 8, sz: .6 }); p.ring(0, .22, .58, .15, .04, '#5b6478', { seg: 12 }); };
  const signpost = d => p => { p.cyl(0, 0, 0, .12, 2.1, '#8a5a34', { seg: 7 }); p.sign(0, 1.5, .1, `<svg viewBox="0 0 160 100"><path d="${d === 'L' ? 'M4 50L52 6V24H154V76H52V94Z' : 'M156 50L108 6V24H6V76H108V94Z'}" fill="${D[d].c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><text x="${d === 'L' ? 92 : 68}" y="64" font-size="40" font-weight="900" font-family="Arial" text-anchor="middle" fill="#fff">${SIDE[d]}</text></svg>`, { w: 2.6, h: 1.62, svg: 1, bg: 'none', board: false }); };

  // bước đi ngắn nhất trong ruộng cát, tránh đá
  const route = (a, b, bad, w, h) => { const q = [[a, []]], seen = new Set([a + '']); while (q.length) { const [c, l] = q.shift(); if (same(c, b)) return l; for (const d of ['U', 'L', 'R', 'B']) { const n = go(c, d); if (Math.abs(n[0]) > w || n[1] < 0 || n[1] > h || seen.has(n + '') || (bad || []).some(x => same(x, n))) continue; seen.add(n + ''); q.push([n, [...l, d]]); } } return null; };
  const FIELD = (() => { const o = []; for (const k of [-1, 0, 1]) for (const r of [2, 3]) for (const s of SD) { const t = [k + D[s].v[0], r]; for (let c = -2; c < 3; c++) for (const q of [1, 2]) { const g = [c, q]; if (same(g, t) || same(g, [k, r]) || g[0] === 0 || g[0] === k) continue; const direct = route([0, 0], t, [[k, r], g], 2, 3), a = route([0, 0], g, [[k, r]], 2, 3), b = route(g, t, [[k, r]], 2, 3); if (direct && a && b && a.length + b.length <= 7 && !(t[0] * g[0] > 0 && a.length + b.length === direct.length)) o.push({ rock: [k, r], gate: g, s, t, sol: [...a, ...b], direct }); } } return o; })();

  C.mission({ id: 'khobau3', kid: 'bum', area: 'kn', skill: 'kn.nghe', title: 'Bản đồ của khủng long', icon: '🦕', giver: 'nmuseum', levels: 3, total: [5, 6, 6], after: 'khobau2',
    story: h => [`${h} ơi, cô là Đào Đào, nhà khảo cổ.`, 'Con đang tìm bản đồ kho báu phải không?', 'Mảnh thứ ba ở ngay nhà khủng long này đó!'],
    end: 'Cám ơn nhà khảo cổ của cô. Con nghe giỏi quá!',
    steps: async (m, lv) => {
      const M = C.blocks.museum, X = M.x, Z = M.z, YZ = Z + 8, SX = X + 9.2, SZ = Z + .2, near1 = (px, h) => { const k = () => { for (const t of W.taps || []) if (!t.kb) { t.kb = 1; t.px = px; t.h = h; } }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return () => W.ticks.delete(k); };   // các ô sát nhau: vùng chạm nhỏ lại để không chạm nhầm ô bên cạnh
      const flee = C.who('nmuseum'); if (flee) m.clean(() => { flee.x = flee.home.x; flee.z = flee.home.z; flee.yaw = flee.home.yaw; flee.y = 0; });
      let note = null; const hang = (html, at, o) => { if (note) note.remove(); note = html ? KB.note(m, html, { x: X, z: Z + .5, y: 6.7, ...at }, o) : null; };

      // ----- cả hai bé đội mũ khảo cổ suốt chuyến đi
      { const hs = [P, C.pal].map(() => m.prop(helmet, P.x, 1.9, P.z, { shadow: false })), set = (h, o, [sx, sy, sz], yaw, lift) => { h.g.position.set(o.x + Math.sin(yaw) * sz + Math.cos(yaw) * sx, sy + .14 + 1.95 + lift, o.z + Math.cos(yaw) * sz - Math.sin(yaw) * sx); h.g.rotation.y = yaw; };
        const k = () => { const d = P.car && P.car.def, hop = P.hop > 0 ? Math.sin((1 - P.hop) * PI) * 1.3 : 0; set(hs[0], P, d ? d.seat : [0, 0, 0], P.yaw, d ? 0 : (P.lift || 0) + hop); set(hs[1], C.pal, d ? d.seat2 : [0, 0, 0], d ? P.yaw : C.pal.yaw, 0); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); G.sfx('star'); }

      // ----- bệ xương: mỗi việc xong thêm một phần
      m.prop(stand, SX, 0, SZ, { sr: 2.6 }); const bones = []; let nb = 0;
      const addBone = async (x, y, z) => { const b = m.prop(bone, x, y, z, { s: .9 }); G.sfx('star'); await m.tween(500, u => { b.g.position.y = y + .14 + u * 1.6; b.g.rotation.y = u * PI * 2; }); b.y0 = b.g.position.y; await b.move(SX, 3, SZ, 800, 2.4); b.remove(); const k = m.prop(SKEL[SK[nb++]], SX, .58, SZ, { shadow: false }); bones.push(k); G.sfx('pop'); await m.tween(450, u => k.g.scale.setScalar(.3 + u * .7)); };

      // ----- cái thùng gỗ, có mảnh bản đồ thò ra
      const tub = KB.barrel(m, X - 7.4, Z + 1.4), stay = (x, z, yaw = 0) => { tub.x = tub.r.x = x; tub.z = tub.r.z = z; tub.g.position.set(x, .14, z); tub.face(yaw); }; let slip = null; const laid = [];
      const hold = v => { if (slip) { tub.g.remove(slip); slip = null; } if (v) { const p = new C.Paint(); p.at(0, 0, 0, 0, KB.piece(3), .62); slip = p.mesh(); slip.position.set(.1, 2.05, -.28); slip.rotation.z = -.18; tub.g.add(slip); } };

      // ===== mở đầu
      m.freeze(true); m.shot({ x: X - 5.5, z: Z + 5.4, y: 1.9, yaw: 0, dist: 13, pitch: .3 }); if (!C.auto || C.auto === 'walk') await m.walk(X - 6, Z + 7.5); tub.hic(); tub.wiggle = true; await m.nap(500); tub.wiggle = false; await m.say(T.who); m.shot(null); m.freeze(false);

      // ===== 1. đi theo lời chỉ trên dấu chân khủng long
      // tổ trứng phải ở đúng chỗ khung đặt bé đứng (giữa sân), không thì bé đứng sẵn trong ô bên cạnh và bị tính sai ngay
      const S = lv === 3 ? 2.5 : 3, GX = X, sand = (w, h) => { const cs = []; for (let c = -w; c <= w; c++) for (let r = 0; r <= h; r++) cs.push([c, r]); return cs; };
      { const l = one(WALK[lv - 1]), w = lv === 1 ? 1 : 2, h = [3, 3, 4][lv - 1], s = stops(l), t = s[s.length - 1], pos = ([c, r]) => ({ x: GX + c * S, z: YZ + 4.4 - r * S }), cs = sand(w, h).filter(c => c[0] || c[1]), text = way(l);
        const ground = m.prop(p => { for (const [c, r] of sand(w, h)) tile(p, c * S, -r * S, S - .14, (c + r + 9) % 2 ? '#e2ba78' : '#d9ad68', (c + r + 9) % 2 ? '#f3d9a6' : '#edcf96'); nest(p); }, GX, 0, YZ + 4.4, { shadow: false });
        const guide = lv === 1 ? SD.map(d => m.prop(signpost(d), X + D[d].v[0] * 6.6, 0, YZ + 1.6)) : []; hang(lv === 1 ? row(l) : lv === 2 ? text.map(x => x.replace('.', '')).join('<br>') : '👂🏻 🦶 🦶', { x: X - 1, z: Z - 1, y: lv === 1 ? 2.2 : 1.7 }, { size: lv === 2 ? 34 : 48, max: .85 }); stay(X - (lv === 3 ? 10.8 : 9.8), YZ + 3.6, .3);
        const off = near1(lv === 3 ? 28 : 36, .3), seat1 = () => W.pads.forEach(k => { if (k.o.cell) { const q = pos(k.o.cell); k.to(q.x, q.z); } });
        await m.collect({ key: `di-${lv}-${l.map(a => a.join('')).join('')}`, label: `Đi theo lời: ${text.join(' ')}`, items: cs.map(c => ({ ok: same(c, t), cell: c, y: .1, build: p => foot(p, 1, PR, .2) })), spots: cs.map(pos),
          shot: { x: X, z: YZ - 1.2, y: 1.2, yaw: 0, dist: h > 3 ? 23.5 : 22, pitch: .78 }, ask: again => { seat1(); C.pal.spot = { x: X + 9.6, z: YZ + 4.2 }; return m.say(again ? text : [lv === 1 ? T.step : T.start, ...text]); }, explain: o => m.say([why(o.cell, l), ...text]), brief: () => m.say(text),
          after: async () => { const q = pos(t); await Promise.all([m.say(T.leg), addBone(q.x, .2, q.z)]); } });
        off(); hang(null); ground.remove(); guide.forEach(g => g.remove()); }

      // cái thùng rón rén đổi chỗ khi cô quay đi
      m.freeze(true); m.shot({ x: X - 4.5, z: Z + 4.4, y: 1.7, yaw: 0, dist: 15, pitch: .3 }); stay(X - 9, Z + 6); hold(false); await m.nap(500); await tub.walk(X - 1.5, Z + 4.4, 4.2); tub.hic(); await m.nap(350); if (flee) flee.anim = 'talk'; await m.say(T.moved); if (flee) flee.anim = 'idle'; m.shot(null); m.freeze(false); stay(X - 9.8, Z + 1.6, .4);

      // ===== 2. lái xe đào theo lời: mỗi mũi tên là xe chạy một bước ngay
      { const f = lv === 3 ? one(FIELD) : null, l = f ? null : one(DIG[lv - 1]), text = f ? [T.gate, L.dig(f.s)] : way(l), S2 = 2.6, z0 = -1.2, st = { c: [0, 0], seen: [], dig: false, n: 0 }, t = f ? f.t : stops(l)[l.length], sol = f ? f.sol : steps(l), X2 = c => X + c[0] * S2, Z2 = c => YZ + z0 - c[1] * S2;
        const props = [m.prop(p => { for (const [c, r] of sand(2, 3)) tile(p, c * S2, -r * S2, S2 - .1, (c + r + 9) % 2 ? '#c98d52' : '#bf8248', (c + r + 9) % 2 ? '#dba86b' : '#d29d5f'); p.box(0, 0, 1.55, 13.4, .3, .22, '#8a5a34'); for (const s of [-1, 1]) p.box(s * 6.65, 0, -3.9, .22, .3, 11, '#8a5a34'); }, X, 0, YZ + z0, { shadow: false })];
        if (f) props.push(m.prop(rock, X2(f.rock), .16, Z2(f.rock)), m.prop(archGate, X2(f.gate), .16, Z2(f.gate), { shadow: false }));
        const car = m.prop(digger(st), X, .16, YZ + z0, { ry: PI, sr: 1.2 }); props.push(car); let trail = [];
        const place = () => { car.g.position.set(X2(st.c), .3, Z2(st.c)); car.x = X2(st.c); car.z = Z2(st.c); }, reset = () => { st.c = [0, 0]; st.seen = []; st.n = 0; trail.splice(0).forEach(k => k.remove()); place(); car.g.rotation.y = PI; };
        const drive = async (d, fast) => {
          const n = go(st.c, d), hit = f && same(n, f.rock); car.g.rotation.y = D[d].yaw; if (Math.abs(n[0]) > 2 || n[1] < 0 || n[1] > 3 || hit) { G.sfx('wrong'); if (!fast) { const [a, b] = [car.g.position.x, car.g.position.z]; await m.tween(260, u => { const k = Math.sin(u * PI) * .35; car.g.position.x = a + D[d].v[0] * k; car.g.position.z = b - D[d].v[1] * k; }); if (hit) m.say(T.bump).catch(() => { }); } return; }
          trail.push(m.prop(p => { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) p.slab(s * .72, -1.1 + i * .5, .5, .24, '#9c6535', .2); }, X2(st.c) + D[d].v[0] * S2 / 2, .03, Z2(st.c) - D[d].v[1] * S2 / 2, { ry: D[d].v[0] ? PI / 2 : 0, shadow: false }));
          st.c = n; st.seen.push(n); st.n++; if (fast) return place(); await car.move(X2(n), .16, Z2(n), 330);
        };
        const err = () => !st.n ? T.ready : f ? (!st.seen.some(c => same(c, f.gate)) ? T.noGate : same(st.c, [f.rock[0] * 2 - t[0], t[1]]) ? (f.s === 'R' ? T.hintR : T.hintL) : L.notBy(f.s)) : why(st.c, l);
        hang(lv === 1 ? row(l) : lv === 2 ? text.map(x => x.replace('.', '')).join('<br>') : '👂🏻 🚜', { x: X, z: Z - 1.5, y: 1.3 }, { size: lv === 2 ? 34 : 48, max: .85 });
        // đang đứng trong ô mà chạm lại ô đó: nhảy một cái và xe chạy thêm bước nữa
        const twice = () => { for (const h of W.taps || []) if (!h.kb) { h.kb = 1; const s = W.pads.find(k => k.x === h.x && k.z === h.z), g = h.fn; if (!s || !s.fn) continue; h.px = 80; h.h = .8; h.fn = () => { if (s && s.armed && Math.hypot(P.x - s.x, P.z - s.z) < s.r * .8) { G.sfx('tap'); C.jump(); s.armed = false; } else g(); }; } }; W.ticks.add(twice); m.clean(() => W.ticks.delete(twice));
        await m.make({ key: `dao-${lv}-${f ? [f.rock, f.gate, f.s].join('-') : l.map(a => a.join('')).join('')}`, label: `Lái xe đào: ${text.join(' ')}`, okAt: [9.2, -.4], shot: { x: 0, z: f ? .5 : -.4, y: .6, dist: f ? 25.5 : 24, pitch: .8 },
          build: api => { C.pal.spot = { x: X - 9.4, z: YZ + 3.6 }; for (const [d, x, z] of [['L', -3.7, 4.5], ['U', 0, 2.1], ['R', 3.7, 4.5], ...(f ? [['B', 0, 6.7]] : [])]) api.pad(x, z, arrow(d, 74), () => drive(d), { r: 1.6, y: .7, color: { U: '#c9efb8', L: '#bfe0ff', R: '#ffd3b0', B: '#dfd0ff' }[d] }); api.pad(-9.2, -.4, '↩️', () => reset(), { color: '#ffb98a', y: .9 }); },
          check: () => (same(st.c, t) && (!f || st.seen.some(c => same(c, f.gate))) ? true : err()), reset, wrong: () => { reset(); (f ? f.direct : sol.slice(0, -1)).forEach(d => drive(d, true)); }, solve: async fast => { reset(); for (const d of sol) { if (fast) drive(d, true); else { await drive(d); await m.nap(280); } } },
          ask: again => m.say(again ? text : [T.dig, ...text]), explain: r => m.say(r), brief: () => m.say(text), reask: text, after: async () => { st.dig = true; const h = m.prop(p => { p.disc(0, 0, 1.05, '#6b4425', .2, { seg: 14 }); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * 1.15, .25, Math.sin(i * .9) * 1.1, .34, i % 2 ? '#a86d38' : '#c98a4b', { seg: 6, sy: .7 }); }, X2(t), 0, Z2(t) + 1.1, { shadow: false }); await m.nap(700); st.dig = false; await Promise.all([m.say(T.rib), addBone(X2(t), .3, Z2(t) + 1.1)]); h.remove(); } });
        W.ticks.delete(twice); trail.forEach(k => k.remove()); props.forEach(k => k.remove()); hang(null); }

      // ===== 3. dọn chỗ cho em bé Su Su: bốn phía quanh em
      stay(X - 10.5, YZ + 4.6, .6);
      { const st = { look: false, eat: false }, sx = X, sz = YZ - 1, at = { L: [-6.6, 0], R: [6.6, 0], F: [0, -5.6], K: [0, 5.7] }, bk = lv === 1 ? SD : BK, foods = G.shuffle(EK), bs = lv === 1 ? (s => [s, D[s].op, s])(one(SD)) : G.shuffle(BK).slice(0, 3);
        const mat = m.prop(p => { p.disc(0, 0, 3.1, '#f7c977', .1, { seg: 28 }); p.disc(0, 0, 2.7, '#fbe6bd', .13, { seg: 28 }); if (lv < 3) for (const b of bk) { const [a, c] = at[b], r = Math.hypot(a, c); for (const u of [.52, .6]) p.ball(a * u * 6.6 / r * .98, .1, c * u * 6.6 / r * .98, .17, '#e0a458', { seg: 6, sy: .4 }); } }, sx, 0, sz, { shadow: false });
        const egg = m.prop(p => { nest(p); p.ball(0, 1.5, 0, 1.15, '#fff6df', { seg: 16, sy: 1.3 }); for (const [a, y] of [[0, 1.9], [.7, 1.2], [-.8, 1.5], [.4, 2.4], [-.3, .8]]) p.ball(Math.sin(a) * 1.05, y, Math.cos(a) * 1.05, .2, '#ff8a5c', { seg: 8, sz: .4, ry: a }); }, sx, 0, sz);
        m.freeze(true); m.shot({ x: sx, z: sz, y: 1.8, yaw: 0, dist: 13, pitch: .38 }); if (!C.auto || C.auto === 'walk') await m.walk(sx - 3.6, sz + 3.4); else C.tp(sx - 3.6, sz + 3.4); await m.tween(800, u => { egg.g.rotation.z = Math.sin(u * 22) * .14; }); egg.remove(); G.sfx('star'); const su = m.prop(susu(st), sx, .1, sz, { ry: PI, sr: 1.3 }); st.look = true; await m.say(T.su); st.look = false; m.freeze(false);
        const shot = { x: sx, z: sz + .2, y: 1.2, yaw: 0, dist: 22.5, pitch: .72 }, tell = it => (lv === 3 ? hard(it.k, it.bin) : [put(it.k, it.bin)]); let first = true;
        await m.sort({ key: `susu-${lv}-${bs.join('')}`, label: ['Đặt đồ bên trái, bên phải', 'Đặt đồ trái, phải, trước, sau', 'Đặt đồ theo lời tả vị trí'][lv - 1], keep: true, bins: bk.map(b => ({ id: b, at: { x: sx + at[b][0], z: sz + at[b][1] }, y: 1.2, color: { L: '#bfe0ff', R: '#ffd3b0', F: '#c9efb8', K: '#dfd0ff' }[b], html: lv === 1 ? `${arrow(b, 62)}<small>${SIDE[b]}</small>` : '' })),
          items: bs.map((b, i) => ({ build: EB[foods[i]], bin: b, k: foods[i] })), ask: async () => { C.shot(shot); if (first) { first = false; await m.say(T.feed); } }, show: it => m.say(tell(it)),
          explain: (it, b) => m.say([L.isBin(b.id), lv === 3 && SIDE[it.bin] ? (SIDE[b.id] ? notAt(b.id) : T.side) : { L: T.hintL, R: T.hintR, F: T.look, K: T.tail }[it.bin]]), brief: it => m.say(tell(it)),
          placed: async it => { const [a, c] = at[it.bin], q = m.prop(EB[it.k], sx + a, .26, sz + c, { s: 1.2 }); void q; bk; st.eat = true; laid.push(q); await m.nap(500); st.eat = false; }, after: async () => { st.look = true; await Promise.all([m.say(T.yum), addBone(sx + 2, .2, sz + 1.6)]); } });
        mat.remove(); laid.forEach(q => q.remove()); await su.move(X + 9, 0, Z + 9.6, 600, 1.2); su.g.rotation.y = -PI / 2 - .3; }

      // ===== cái thùng mọc chân chạy mất
      m.freeze(true); C.shot({ x: X - 6.8, z: YZ + 3.4, y: 1.5, yaw: 0, dist: 11.5, pitch: .26 }); stay(X - 8, YZ + 2, .4); hold(true); if (!C.auto || C.auto === 'walk') await m.walk(X - 3.6, YZ + 4.4); tub.wiggle = true; await m.nap(500); tub.wiggle = false; tub.hic(); await m.nap(300); { const w = tub.walk(X - 13.5, YZ + 9.4, 3); await m.say([T.run, T.took]); await w; } m.shot(null); m.freeze(false); stay(-400, -400);

      // ===== 4. lái xe tới ngã tư, rẽ theo lời cô
      const d = one(SD), DEST = C.blocks[d === 'L' ? 'camp' : 'space'], dx = DEST.x, dz = DEST.z, local = d === 'L' ? 'ncamp' : 'nspace', RX = 72, A = -24, B = -72, from = lv === 1 ? -47 : -9;
      const park = () => { const c = P.car; m.unride(); if (c) { C.scene.remove(c.g); W.garage = W.garage.filter(x => x !== c); C.unshadow(c.g); } };
      await m.ride('dinocar', { at: { x: X - 8, z: Z + 20.6 }, say: T.car }); await m.go({ x: RX, z: from }, { say: T.cross, icon: '🚦', r: 4 });
      const line = () => { P.x = RX; P.z = from; P.yaw = PI; P.v = 0; P.path = null; if (P.car) { P.car.x = P.x; P.car.z = P.z; P.car.yaw = PI; } }; line();
      { const spot = (z, s) => ({ x: RX + D[s].v[0] * 14, z }), o = D[d].op, opts = lv === 1 ? [[B, 'L'], [B, 'R']] : lv === 2 ? [[B, d], [B, o], [A, d]] : [[B, d], [B, o], [A, d], [A, o]], text = lv === 1 ? [L.turn(d)] : lv === 2 ? [L.turn2(d)] : [T.later, L.no(o)], ICON = G.shuffle(['🦴', '🥚', '🍃', '🌋']);
        const arch = opts.map(([z, s], i) => { const q = spot(z, s), c = lv === 1 ? D[s].c : ['#ffd23f', '#ff8fab', '#7ed957', '#8fd3ff'][i]; return m.prop(p => { for (const k of [-1, 1]) { p.cyl(0, 0, k * 4.6, .4, 4.2, c, { seg: 9 }); p.ball(0, .3, k * 4.6, .7, '#fffaf0', { seg: 8 }); p.ball(0, 5, k * 4.6, .55, '#ffd23f', { seg: 8 }); } p.box(0, 4, 0, .5, .9, 9.4, c); for (let j = -3; j < 4; j++) p.box(.03, 3.3, j * 1.2, .3, .8, .7, j % 2 ? '#fffaf0' : c, { rx: 0 }); }, q.x, 0, q.z, { shadow: false }); });
        // máy quay luôn nhìn về bắc nên trái phải không đổi. Mức 1 chạy theo xe; mức 2, 3 đứng yên trên cao để bé thấy đủ cả hai ngã tư và chạm được mọi cổng
        const ride = lv === 1 ? { x: RX, z: from - 14, y: 1, yaw: 0, dist: 42, pitch: .98 } : { x: RX, z: -42, y: 0, yaw: 0, dist: 98, pitch: 1.05 }, look = () => { if (lv > 1) return; ride.x = (P.x + RX) / 2; ride.z = P.z - 13; }; W.ticks.add(look); m.clean(() => W.ticks.delete(look));
        if (flee) { flee.x = X + 1.6; flee.z = Z - 8.6; flee.y = 5.95; flee.anim = 'wave'; }
        const fog = C.scene.fog, fg = [fog.near, fog.far]; m.clean(() => { [fog.near, fog.far] = fg; });
        await m.choose({ key: `ngatu-${lv}-${d}`, label: `Nghe lời, rẽ ở ngã tư: ${text.join(' ')}`, options: opts.map(([z, s], i) => ({ ok: z === B && s === d, at: spot(z, s), z, s, y: 6, color: lv === 1 ? D[s].c : ['#ffd23f', '#ff8fab', '#7ed957', '#8fd3ff'][i], html: lv === 1 ? arrow(s, 96) : ICON[i] })),
          ask: async again => { fog.near = 150; fog.far = 320; C.shot(lv === 1 ? { x: RX, z: -60, y: 0, yaw: 0, dist: 62, pitch: 1.12 } : ride); if (!again) await m.nap(900); await m.say(again ? text : [T.roof, ...text]); if (lv === 1) [fog.near, fog.far] = fg; C.shot(ride); },
          explain: async o => { await m.say(o.z === A ? (lv === 3 ? T.first : T.early) : L.did(o.s)); line(); }, reask: text, brief: async () => { await m.say(text); line(); }, after: T.good });
        arch.forEach(k => k.remove()); W.ticks.delete(look); [fog.near, fog.far] = fg; if (flee) { flee.anim = 'idle'; flee.y = 0; flee.x = flee.home.x; flee.z = flee.home.z; } }
      const prints = m.prop(p => { for (let i = 0; i < 6; i++) p.at((i % 2 ? .8 : -.8), .05, i * -2.4, PI, KB.foot, 2.2); }, dx, 0, dz + 21, { shadow: false }); await m.go({ x: dx, z: dz + 19 }, { icon: '👣', r: 5 }); C.freeze(true); park(); await m.walk(dx, dz + 13.6); C.freeze(false); m.at = d === 'L' ? 'camp' : 'space';

      // ===== 5. trốn tìm ở khu khác (mức 2, 3), rồi thấy hai con mắt
      let hx = dx + 1.6, hz = dz + 4.6;
      if (lv > 1) {
        const [a, b] = G.shuffle(['cay', 'da']), lx = { [a]: -5.6, [b]: 5.6 }, z1 = 4.4, key = one(['cay', 'da']), other = key === 'cay' ? 'da' : 'cay', G3 = 2.85, off3 = { L: [-G3, 0], R: [G3, 0], F: [0, 3.1] };
        const ks = lv === 2 ? [...SD.map(s => [s, key]), ...SD.map(s => [s, other])] : [...['L', 'R', 'F'].map(s => [s, key]), ...SD.map(s => [s, other])], t = one(ks.filter(x => x[1] === key)), no = G.shuffle(['L', 'R', 'F'].filter(s => s !== t[0])), text = lv === 2 ? [near(...t)] : [by(key), nor(...no)], pos = ([s, k]) => ({ x: dx + lx[k] + off3[s][0], z: dz + z1 + off3[s][1] });
        const marks = [m.prop(tree, dx + lx.cay, 0, dz + z1, { sr: 1.4 }), m.prop(rock, dx + lx.da, 0, dz + z1, { s: 1.45, sr: 1.3 })], off = near1(70, 1.4);
        await m.collect({ key: `tron-${lv}-${t.join('')}`, label: `Tìm thùng: ${text.join(' ')}`, items: ks.map(k => ({ ok: k === t, k, y: .1, build: cloth })), spots: ks.map(pos), shot: { x: dx, z: dz + z1 + 1.6, y: 1.4, yaw: 0, dist: 21, pitch: .55 },
          ask: again => { W.pads.forEach(k => { if (k.o.k) { const q = pos(k.o.k); k.to(q.x, q.z); } }); return m.say(again ? text : [T.cloth, ...text]); }, explain: o => m.say(lv === 3 && o.k[1] === key ? [here(...o.k), notAt(o.k[0])] : [here(...o.k), text[0]]), brief: () => m.say(text),
          found: async () => { const q = pos(t); stay(hx = q.x, hz = q.z); tub.peek = true; tub.hic(); await m.nap(200); } });
        off(); marks.forEach(k => k.remove());
      } else { stay(hx, hz, .1); await m.go({ x: hx, z: hz + 3.4 }, { say: T.hush, icon: '👣', r: 2.6 }); }
      m.freeze(true); C.pal.spot = { x: hx + 3.2, z: hz + 1.8 }; m.shot({ x: hx, z: hz + .8, y: 1.6, yaw: 0, dist: 9.5, pitch: .24 }); if (!C.auto || C.auto === 'walk') await m.walk(hx - 2.7, hz + 2.4); tub.face(.1); tub.peek = true; await m.nap(400); await m.say(T.peek, local);
      { const b = m.prop(bone, hx + 1.4, .3, hz + 1.2, { s: .9 }); G.sfx('pop'); tub.peek = false; m.shot({ x: hx + 1, z: hz + 3, y: 1.6, yaw: 0, dist: 14, pitch: .34 }); const w = tub.walk(hx + 11, hz + 6.5, 4.6); await m.say(T.flee, local); await w; stay(-400, -400); await m.say(T.neck); b.remove(); m.carry({ build: p => p.at(-.7, .3, 0, 0, bone) }); m.shot(null); m.freeze(false); prints.remove(); C.pal.spot = null; }

      // ===== lái xe về
      m.carry(null); await m.ride('dinocar', { say: T.home }); await m.rings([{ x: dx + (d === 'L' ? 20 : -20), z: dz + 24 }]); await m.go({ x: X - 2, z: Z + 20 }, { icon: '🦕', r: 5 }); C.freeze(true); park(); m.at = 'museum'; C.freeze(false);
      stay(X - 9.4, YZ - 3.5, .5); hold(true); await m.go({ x: X, z: YZ + 4.4 }, { icon: '🦕' }); m.freeze(true); m.shot({ x: X + 2, z: YZ - 1, y: 2.6, yaw: 0, dist: 20, pitch: .34 }); await addBone(X + 1, 1, YZ + 3); m.freeze(false);

      // ===== 6. chỉ đường cho cái thùng
      let ex = X, ez = YZ - 3.2; m.freeze(true); m.shot({ x: X - 6, z: YZ - 2.4, y: 1.8, yaw: 0, dist: 13, pitch: .3 }); tub.wiggle = true; await m.say(T.call); tub.wiggle = false; stay(X - 10.8, YZ + .8, .5); m.shot(null); m.freeze(false);
      if (lv === 1) {
        const [a, b, c] = G.shuffle(TK), text = [pass(a, b)], xs = {};
        await m.order({ key: `qua-${a}-${b}`, label: text[0], items: [a, b, c].map((k, i) => ({ k, y: 3.2, build: p => p.at(0, .16, 0, 0, TB[k]), ...(i < 2 ? { pos: i } : {}) })), lift: false, shot: { y: 2, dist: 20, pitch: .5 }, ask: () => { W.pads.forEach(s => { if (s.o.k) xs[s.o.k] = s; }); return m.say(text); }, explain: (o, i) => m.say([L.is(o.k), i ? L.next(b) : L.first(a)]), brief: () => m.say(text),
          placed: async (o, i) => { ex = xs[o.k].x; ez = xs[o.k].z; await tub.walk(ex, ez + (i ? 2.3 : -2.6), 9); tub.hic(); }, after: T.obey }); ez += 2.3;
      } else {
        const l = one(MAPS), home = lv === 3, legs = home ? back(l) : l, extra = home ? (x => [D[x[0]].op, x[1]])(legs[1]) : [D[legs[1][0]].op, legs[1][1]], pool = [...legs, extra], uniq = new Set(pool.map(String)).size === 4; if (!uniq) throw new Error('thẻ trùng ' + JSON.stringify(l));
        const brd = KB.note(m, sheet(l, home), { x: X - (Math.abs(stops(l)[3][0]) > 2 ? 9.7 : 9), z: Z - 1, y: 6.1 }, { max: .85 });
        await m.order({ key: `the-${lv}-${l.map(a => a.join('')).join('')}`, label: `${home ? 'Xếp đường về' : 'Xếp lời chỉ đường'}: ${way(legs).join(' ')}`, items: [...legs.map((x, i) => ({ html: card(x), pos: i, l: x })), { html: card(extra), l: extra }], panel: true, shot: { y: 3.9, dist: 22, pitch: .42 }, gap: 5.3,
          ask: again => m.say(home ? (again ? [T.ret, T.rev] : [T.came, T.ret]) : again ? T.cards : [T.paper, T.cards]), explain: (o, i) => m.say([L.card(o.l), o.l[0] === legs[i][0] ? T.countP : home ? T.rev : L.view(i)]), brief: (o, i) => m.say(L.seg(i, legs[i])), placed: async (o, i) => { brd.set(sheet(l, home, i)); await m.say(cap(leg(o.l)) + '.'); } });
        brd.remove();
        // cái thùng đi thật theo các thẻ
        const S4 = 2.4, s = stops(l), xs = s.map(q => q[0]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, pt = ([c, r]) => ({ x: X - 1 + (c - mx) * S4, z: YZ + 2.6 - r * S4 }), road = home ? s.slice().reverse() : s, cells = [[0, 0]]; steps(l).forEach(q => cells.push(go(cells[cells.length - 1], q)));
        m.freeze(true); const path = m.prop(p => { cells.forEach((c, i) => { const q = pt(c); p.at(q.x - X, 0, q.z - YZ, 0, z => { z.soft(0, 0, 0, S4 - .1, .14, S4 - .1, '#e2ba78', { b: .06 }); z.slab(0, 0, S4 * .8, S4 * .8, i % 2 ? '#edcf96' : '#f3d9a6', .16); if (i && i < cells.length - 1) z.at(0, .16, 0, D[steps(l)[i]].yaw + PI, w => foot(w, .7, PR, .02)); }); }); }, X, 0, YZ, { shadow: false }), e = pt(road[3]);
        if (home) m.prop(nest, e.x, .1, e.z); else m.prop(p => { for (const a of [-1, 1]) p.box(0, .16, 0, 2, .1, .42, '#ee4350', { ry: a * PI / 4, flat: 1 }); }, e.x, 0, e.z, { shadow: false }); void path;
        const q0 = pt(road[0]); stay(q0.x, q0.z); m.shot({ x: X - 1, z: YZ - .4, y: 1.4, yaw: 0, dist: 18, pitch: .56 }); if (!C.auto || C.auto === 'walk') await m.walk(X + 6, YZ + 3.4); const w = m.say(T.obey); for (const q of road.slice(1)) { const a = pt(q); await tub.walk(a.x, a.z, 4.4); G.sfx('pop'); } await w; ex = e.x; ez = e.z; m.freeze(false);
      }

      // ===== kết: cái thùng tự đẩy mảnh bản đồ ra
      m.freeze(true); C.el.querySelector('.CT-top').hidden = true; tub.face(.15); m.shot({ x: ex + .8, z: ez + 1.2, y: 1.6, yaw: 0, dist: 9.5, pitch: .28 }); if (!C.auto || C.auto === 'walk') await m.walk(ex + 3.4, ez + 2.8); tub.peek = true; await m.nap(600); hold(false);
      const px = ex + 1.2, pz = ez + 2.6, pc = m.prop(KB.piece(3), ex, 2.2, ez + .4, { shadow: false, s: .8 }); G.sfx('pop'); await pc.move(px, .5, pz, 800, 1.6); tub.hic(); await m.say(T.push); tub.peek = false; await m.say(T.help); pc.remove();
      const b3 = await KB.gotPiece(m, 3, { x: px, y: .5, z: pz }, { say: T.three, keep: true }); { const e = G.el('div', '', `<svg viewBox="0 0 300 218" width="380" height="276"><rect x="176" y="128" width="96" height="66" rx="20" fill="#fffaf0"/><path d="M112 172Q136 150 172 164" fill="none" stroke="#ee4350" stroke-width="7" stroke-dasharray="10 9" stroke-linecap="round"/><path d="M210 184l5-42h18l5 42Z" fill="#fff" stroke="#2b2140" stroke-width="3"/><path d="M213 160h22l1 11h-24ZM214 142h20" fill="#ee4350" stroke="#2b2140" stroke-width="2"/><path d="M213 142v-9h22v9Z" fill="#5b6478" stroke="#2b2140" stroke-width="3"/><path d="M210 133l14-11 14 11Z" fill="#ee4350" stroke="#2b2140" stroke-width="3"/><path d="M182 188q10-7 20 0t20 0 20 0 20 0" fill="none" stroke="#58b7dd" stroke-width="6" stroke-linecap="round"/></svg>`); e.style.cssText = 'position:absolute;left:14px;top:12px'; b3.el.style.position = 'relative'; b3.el.appendChild(e); G.sfx('star'); } await m.say(T.sea); b3.remove();
      { const b = C.blocks.beach, beam = b.parts.find(a => Math.abs(a.x + 9) < .1 && a.y > 12); if (beam) { beam.g.visible = false; m.clean(() => { beam.g.visible = true; }); } m.prop(p => { p.cyl(0, 0, 0, 1.16, 1.72, '#4b5a82', { seg: 14 }); for (let i = 0; i < 6; i++) p.cyl(Math.cos(i * 1.047 + .5) * 1.17, 0, Math.sin(i * 1.047 + .5) * 1.17, .08, 1.72, '#2f3a5c', { seg: 5 }); }, b.x - 9, 11.7, b.z - 8.4, { shadow: false }); C.shot({ x: b.x - 9, z: b.z - 7, y: 7, yaw: .12, dist: 30, pitch: .22 }); await m.nap(500); await m.say(T.dark); }

      // bộ xương đủ đầu, nhảy múa; thùng rón rén chuồn mất
      stay(X - 3.4, YZ - .4, .3); P.x = X - .4; P.z = YZ + 3.6; P.yaw = 0; C.pal.spot = { x: X + 1.6, z: YZ + 3.8 }; m.shot({ x: X + 3.4, z: YZ - 2, y: 2.8, yaw: 0, dist: 17.5, pitch: .27 }); await m.nap(400); await addBone(X + 1, .3, YZ + 1);
      { const k = t => bones.forEach(b => { b.g.position.y = .72 + Math.abs(Math.sin(t * 5)) * .35; b.g.rotation.z = Math.sin(t * 5) * .07; }); W.ticks.add(k); m.clean(() => W.ticks.delete(k)); }
      m.prop(p => { const c = ['#ff7aa2', '#ffd23f', '#6cc4ee', '#7ed957', '#ff9f43']; for (let i = 0; i < 13; i++) p.box(-9 + i * 1.5, 7.2 - Math.sin(i / 12 * PI) * 1, 0, .8, .8, .07, c[i % 5]); for (let i = 0; i < 12; i++) p.box(-8.25 + i * 1.5, 7.9 - Math.sin((i + .5) / 12 * PI) * 1, 0, 1.6, .07, .07, '#ffffff'); for (const s of [-1, 1]) { p.cyl(s * 9.6, 0, 0, .14, 8, '#ffffff', { seg: 7 }); p.ball(s * 9.6, 8.1, 0, .32, '#ffd23f', { seg: 8 }); } }, X + 2.4, 0, Z - 1, { shadow: false });
      if (flee) { flee.x = X - 4.6; flee.z = YZ + 2.4; flee.anim = 'cheer'; } P.anim = 'cheer'; C.pal.anim = 'cheer'; G.sfx('win'); await m.say(T.whole); P.anim = 'idle'; C.pal.anim = null; if (flee) flee.anim = 'idle';
      if (flee) { flee.x = X - 8.6; flee.z = YZ - 4.4; }
      { const w = tub.walk(X - 13, YZ + 2, 3.2); m.shot({ x: X - 5, z: YZ, y: 1.8, yaw: 0, dist: 14, pitch: .28 }); await m.say(T.bye); await w; } if (flee) { flee.x = X - 4.6; flee.z = YZ + 2.4; } m.shot({ x: X + 3, z: YZ - 1, y: 2.6, yaw: 0, dist: 16, pitch: .28 });
    },
    // mọi lời đều sinh từ chính kho đề ở trên
    lines: () => {
      const o = [...Object.values(T)], legs = new Map(), addL = l => { o.push(...way(l)); l.forEach(x => legs.set(String(x), x)); };
      [...WALK, ...DIG].flat().forEach(addL); MAPS.forEach(l => { addL(l); addL(back(l)); }); for (const x of [...legs.values()]) for (const y of [x, [D[x[0]].op, x[1]]]) { o.push(cap(leg(y)) + '.', L.still(y), L.card(y)); for (const i of [0, 1, 2]) o.push(L.seg(i, y)); }
      SD.forEach(s => o.push(L.miss(s), L.turn(s), L.turn2(s), L.no(s), L.did(s), L.dig(s), L.count(s), L.notBy(s))); SEG.forEach((x, i) => o.push(L.view(i)));
      EK.forEach(k => BK.forEach(b => o.push(put(k, b), ...hard(k, b)))); BK.forEach(b => o.push(L.isBin(b)));
      const Q = ['L', 'R', 'F']; Q.forEach(s => { o.push(notAt(s)); Object.keys(LAND).forEach(k => o.push(near(s, k), here(s, k), by(k))); Q.forEach(r => r !== s && o.push(nor(s, r))); });
      TK.forEach(a => { o.push(L.is(a), L.first(a), L.next(a)); TK.forEach(b => a !== b && o.push(pass(a, b))); });
      return [...new Set(o)];
    },
    kho: { WALK, DIG, MAPS, FIELD, stops, way, back, steps, go, why, route, D } });
})();


// Chặng 4, chặng kết của "Bản đồ kho báu": Ngọn đèn sao. Con đọc từng câu trong thư, mở rương, và biết ai trốn trong thùng gỗ.
// Đọc câu ngắn CHÍNH LÀ việc phải làm: xếp câu mật khẩu, tìm câu nói đúng, làm chìa theo câu, giao thiệp theo câu, suy ra ai trong thùng, xếp lá thư.
(function () {
  const G = window.G, C = G.CITY, KB = C.KB, PI = Math.PI, INK = '#2b2140', RED = '#ee4350', GOLD = '#ffd23f', WHITE = '#fffaf0', WOOD = '#b9774a';
  const one = l => l[Math.floor(Math.random() * l.length)], pick = (l, n) => G.shuffle([...l]).slice(0, n), low = s => s[0].toLowerCase() + s.slice(1);

  // ---------- kho câu (steps và lines dùng chung nên không lệch nhau)
  // 1. mật khẩu. Tiếng đầu viết hoa, tiếng cuối có dấu chấm, nên mỗi câu chỉ xếp được một cách
  const PASS1 = [['🚢🏠', 'Thuyền', 'về', 'nhà'], ['💡✨', 'Đèn', 'rất', 'sáng'], ['🌊💙', 'Biển', 'rất', 'xanh'], ['🦀👣', 'Cua', 'bò', 'ngang'], ['🐟💨', 'Cá', 'bơi', 'nhanh']].map(([e, ...w]) => ({ e, w }));
  const PASS2 = [['Đèn', 'gọi', 'thuyền', 'về'], ['Sóng', 'vỗ', 'vào', 'bờ'], ['Cá', 'bơi', 'dưới', 'nước'], ['Chim', 'bay', 'trên', 'biển'], ['Bạn', 'bè', 'giúp', 'nhau']].map(w => ({ w }));
  const PASS3 = [[['Đèn', 'gọi', 'thuyền', 'về'], 'Đèn hải đăng làm gì?', 'nhưng'], [['Cá', 'bơi', 'dưới', 'nước'], 'Cá bơi ở đâu?', 'nếu'], [['Chim', 'bay', 'trên', 'biển'], 'Chim bay ở đâu?', 'vì'], [['Bạn', 'bè', 'giúp', 'nhau'], 'Bạn bè tốt sẽ làm gì?', 'nếu'], [['Cua', 'bò', 'trên', 'cát'], 'Cua bò ở đâu?', 'nhưng']].map(([w, q, no]) => ({ w, q, no }));
  const full = w => w.join(' ') + '.', ORD = ['đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'], chose = t => `Con chọn tiếng: ${t.toLowerCase()}.`, tiengLa = (w, i) => `Tiếng ${ORD[i]} là: ${w[i].toLowerCase()}.`, extra = t => `Tiếng "${t}" bị thừa, câu này không cần.`, sent = w => `Mật khẩu là: ${low(full(w))}`;

  // 2. bạn cua gác dấu X
  const ACC = [['mu', '👒', 'đội mũ'], ['co', '🚩', 'cầm cờ'], ['o', '☂️', 'cầm ô'], ['kinh', '🕶️', 'đeo kính']].map(([k, e, v]) => ({ k, e, v }));
  const is = a => `Cua ${a.v}.`, isnt = a => `Cua không ${a.v}.`, both = (a, b) => `Cua ${a.v} và ${b.v}.`, but = (a, b) => `Cua ${a.v} nhưng không ${b.v}.`;
  const says = a => `Câu này ghi: cua ${a.v}.`, saysNo = a => `Câu này ghi: cua không ${a.v}.`, seeNo = a => `Con nhìn xem, cua không ${a.v} mà.`, seeYes = a => `Con nhìn xem, cua có ${a.v} mà.`;
  const COL = [['do', 'đỏ', '#f0424f', '🔴'], ['vang', 'vàng', '#ffcf2e', '🟡'], ['xanh', 'xanh', '#2f8fe8', '🔵']].map(([k, n, c, e]) => ({ k, n, c, e }));
  const hatC = c => `Cua đội mũ ${c.n}.`, flagC = c => `Cua cầm cờ ${c.n}.`, SEAT = ['Cua ngồi trên đá.', 'Cua ngồi cạnh đá.'];
  const badC = (w, c, r) => [`Câu này ghi ${w} ${c.n}.`, `${w === 'mũ' ? 'Mũ' : 'Cờ'} của cua màu ${r.n} mà.`], badS = s => [`Câu này ghi: ${low(SEAT[s])}`, `Con nhìn xem, ${low(SEAT[1 - s])}`];

  // 3. chìa khoá
  const HEAD = [['sao', 'hình sao', '⭐', 'Đầu chìa có năm cánh'], ['tim', 'hình tim', '❤️', 'Đầu chìa là hình yêu thương'], ['tron', 'hình tròn', '⚪', 'Đầu chìa giống quả bóng']].map(([k, n, e, rid]) => ({ k, n, e, rid })), N3 = ['', 'một', 'hai', 'ba'];
  const key1 = (c, h) => `Chìa màu ${c.n}, đầu ${h.n}.`, teeth2 = n => `Chìa có ${N3[n]} răng.`, not2 = c => (r => `Chìa không ${r[0].n}, cũng không ${r[1].n}.`)(COL.filter(x => x !== c)), rid3 = (h, n) => `${h.rid}, chìa có ${n === 3 ? 'nhiều' : 'ít'} hơn hai răng.`;
  const myC = c => `Chìa của con đang màu ${c.n}.`, myH = h => `Đầu chìa của con đang là ${h.n}.`, myT = n => `Chìa của con đang có ${N3[n]} răng.`;

  // 4. mời bạn
  const F = {
    port: { npc: 'nport', e: '🦆', n: 'Bến Cảng', here: 'Đây là bến cảng, có con tàu.', yes: 'Cạp cạp! Bác tới ngay!', t: ['Mời bác vịt ở bến cảng.', 'Bạn này ở gần con tàu.', 'Nơi này có nước, nhưng không có lều.'] },
    camp: { npc: 'ncamp', e: '🦊', n: 'Khu Cắm Trại', here: 'Đây là khu cắm trại, có cái lều.', yes: 'Rương nặng à? Mình tới giúp ngay!', t: ['Mời bạn cáo ở khu cắm trại.', 'Bạn này ở cạnh cái lều.', 'Nơi này không có tàu, không có khủng long.'] },
    museum: { npc: 'nmuseum', e: '🐵', n: 'Nhà Khủng Long', here: 'Đây là nhà khủng long, có xương to.', yes: 'Khẹc khẹc! Cô tới giúp ngay đây!', t: ['', 'Bạn này ở nhà khủng long.', 'Nơi này không có lều, cũng không có tàu.'] } };

  // 5. ai trong thùng. bad: vì sao không phải
  const WHO = {
    gull: { n: 'mòng biển' }, cat: { n: 'mèo trắng', bad: 'Mèo có lông trắng, nhưng chân không có màng.' }, crab: { n: 'cua', bad: 'Cua có vỏ cứng, không có lông.' },
    duck: { n: 'vịt vàng', bad: 'Vịt này lông vàng, không phải lông trắng.' }, hen: { n: 'gà trắng', bad: 'Gà có lông trắng, nhưng chân không có màng.' }, goose: { n: 'ngỗng trắng', bad: 'Ngỗng này sống ở nông trại, không gần biển.' } };

  // 6. lá thư. t: câu trong thư, v: việc của câu đó, để giảng việc nào phải làm trước
  const LET2 = [[['Đầu tiên, mở nắp rương.', 'mở nắp rương'], ['Rồi lấy đèn sao ra.', 'lấy đèn ra'], ['Cuối cùng, thắp sáng hải đăng.', 'thắp sáng hải đăng']], [['Đầu tiên, đẩy cái nắp nặng.', 'đẩy nắp rương'], ['Rồi ôm ngọn đèn sao.', 'ôm đèn ra'], ['Cuối cùng, đèn gọi thuyền về.', 'gọi thuyền về']], [['Đầu tiên, gọi bạn bè tới.', 'gọi bạn bè tới'], ['Rồi cùng mở nắp rương.', 'mở nắp rương'], ['Cuối cùng, đèn sao bay lên.', 'đưa đèn lên tháp']]];
  const LET3 = [[['Mở nắp rương ra.', 'mở nắp rương'], ['Ôm đèn sao trong rương.', 'lấy đèn ra'], ['Đặt đèn lên hải đăng.', 'đặt đèn lên hải đăng'], ['Thuyền thấy đèn, quay về.', 'thuyền quay về']], [['Bạn bè cùng tới bên rương.', 'gọi bạn bè tới'], ['Cùng đẩy nắp rương lên.', 'đẩy nắp rương'], ['Lấy đèn sao ra ngoài.', 'lấy đèn ra'], ['Đèn sáng trên hải đăng.', 'thắp sáng hải đăng']], [['Đẩy nắp rương thật mạnh.', 'đẩy nắp rương'], ['Nắp mở, đèn sao hiện ra.', 'thấy đèn sao'], ['Đèn sao bay lên tháp.', 'đưa đèn lên tháp'], ['Tháp sáng, thuyền về bờ.', 'thuyền về bờ']]];
  const pre = (to, v) => `Muốn ${to}, mình phải ${v} trước.`;

  const P = {
    door: 'Cửa hải đăng khoá rồi. Phải xếp đúng mật khẩu!', hear: 'Con nghe rồi đi qua từng tiếng nhé.', ans: 'Con xếp câu trả lời nhé.', cap: 'Đầu câu viết hoa, cuối câu có dấu chấm.', four: 'Đủ bốn mảnh rồi! Dấu X ở ngay bãi biển này.',
    crab: 'Bạn cua gác dấu X. Con tìm mọi tấm biển nói đúng nhé.', self: 'Con tự đọc nhé. Muốn nghe thì chạm loa.', pass: 'Đúng hết rồi! Cua đào rương lên cho con này.',
    key: 'Rương bị khoá. Con vào ô tròn, làm chìa đúng như thư.', paper: 'Mình đọc lại thư nhé.', turned: 'Chìa vừa khít! Nhưng nắp rương nặng quá.',
    ride: 'Mình đi nhờ bạn bè giúp nhé!', card: 'Con đọc thiệp, rồi mang tới đúng nơi.', back: 'Các bạn sẽ tới ngay. Mình về bãi biển thôi!',
    moved: 'Ơ, cái thùng gỗ vừa ở đằng kia mà?', who: 'Ai trốn trong thùng thế nhỉ?', clue1: 'Bạn ấy có lông trắng, và chân có màng.', clue2: 'Lông trắng, chân có màng, và sống gần biển.', gull: 'Đúng rồi, là chim mòng biển!',
    c1: 'Hức! Ông đây, thuyền trưởng Mòng Biển!', c2: 'Mắt ông kém rồi, không đọc được bản đồ của mình nữa.', c3: 'Ông ngượng quá, nên cứ đi theo con.', warm: 'Ai cũng có lúc cần nhờ bạn mà ông!', next: 'Lần sau cần giúp, ông cứ gọi cả nhà nhé!', c4: 'Vậy con đọc thư giúp ông nhé?',
    let2: 'Thư bị rời ra rồi. Con xếp lại cho đúng nhé.', let3: 'Việc nào phải làm trước? Con xếp lại thư nhé.', let1: 'Lấy đèn sao, thắp sáng hải đăng.', letOk: 'Con đọc hay quá! Ông nhớ ra rồi!',
    push: 'Nào, mình cùng đẩy nắp rương!', lamp: 'Kho báu là ngọn đèn sao!', carry: 'Con mang đèn tới hải đăng giúp ông nhé.', light: 'Hải đăng sáng rồi! Thuyền thấy đường về rồi!', thanks: 'Cảm ơn con đã đọc giúp ông.', hat: 'Mũ thuyền trưởng này là của con!' };

  // ---------- hình nhỏ trên thẻ
  const WEB = (x, y) => `<path d="M${x} ${y - 14}V${y}l-9 6 5 1 4 1 4-1 5-1-9-6" fill="#ff9f43" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`, TOE = (x, y) => `<path d="M${x} ${y - 14}V${y + 5}M${x} ${y}l-7 6M${x} ${y}l7 6" fill="none" stroke="#e8a12e" stroke-width="3" stroke-linecap="round"/>`;
  const bird = o => `<rect width="100" height="100" rx="16" fill="${o.sky}"/>${o.back || ''}${o.web ? WEB(44, 86) + WEB(58, 86) : TOE(44, 86) + TOE(58, 86)}<g stroke="${INK}" stroke-width="3" stroke-linejoin="round">${o.tail || ''}<ellipse cx="50" cy="58" rx="${o.fat || 24}" ry="19" fill="${o.c}"/>${o.neck ? `<path d="M60 56Q74 48 66 26h12q10 24-6 40Z" fill="${o.c}"/>` : ''}<circle cx="${o.neck ? 72 : 68}" cy="${o.neck ? 24 : 36}" r="${o.neck ? 11 : 15}" fill="${o.c}"/>${o.comb || ''}<path d="M${o.neck ? '81 20l15 6-15 5' : o.beak || '81 32l15 6-15 5'}Z" fill="#ff9f43"/><path d="M30 52q18-10 30 2-6 16-24 12Z" fill="${o.wing}"/></g><circle cx="${o.neck ? 75 : 73}" cy="${o.neck ? 21 : 33}" r="3" fill="${INK}"/>`;
  const SEA = '<path d="M0 74q12-9 25 0t25 0 25 0 25 0V84q0 16-16 16H16Q0 100 0 84Z" fill="#46bdea"/><path d="M0 86q12-7 25 0t25 0 25 0 25 0" fill="none" stroke="#fff" stroke-width="3"/>', BARN = `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M6 80V36L25 20 44 36V80Z" fill="#e2574c"/><path d="M17 80V54H33V80Z" fill="#fffaf0"/></g><rect y="80" width="100" height="20" fill="#8fd676"/>`;
  const ART = {
    gull: bird({ sky: '#c9efff', back: SEA, web: 1, c: '#ffffff', wing: '#aeb9c9', tail: '<path d="M30 56L6 48l4 16 22 4Z" fill="#5b6478"/>' }), hen: bird({ sky: '#fff0c4', back: '<rect y="82" width="100" height="18" fill="#e9c46a"/>', c: '#ffffff', wing: '#f1e9dc', beak: '81 33l11 5-11 4', tail: '<path d="M32 54Q12 48 10 26q18 6 28 22Z" fill="#fff"/>', comb: '<path d="M58 24q-1-12 6-8 3-8 8-1 8-2 7 9Z" fill="#ee4350"/><ellipse cx="80" cy="50" rx="4" ry="6" fill="#ee4350"/>' }),
    duck: bird({ sky: '#d5f2df', back: '<ellipse cx="50" cy="92" rx="46" ry="9" fill="#6fcaf0"/>', web: 1, c: '#ffd84d', wing: '#ffc02e', tail: '<path d="M32 54L10 42l6 20 18 4Z" fill="#ffd84d"/>' }), goose: bird({ sky: '#dff4ff', back: BARN, web: 1, neck: 1, c: '#ffffff', wing: '#eceff5', tail: '<path d="M32 54L12 46l6 18 16 4Z" fill="#fff"/>' }),
    cat: `<rect width="100" height="100" rx="16" fill="#ffe3ea"/><g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M72 76q20-4 14-26" fill="none" stroke-width="9"/><path d="M72 76q20-4 14-26" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="50" cy="72" rx="24" ry="19" fill="#fff"/><path d="M27 38L25 12 42 24H58L75 12 73 38Z" fill="#fff"/><circle cx="50" cy="40" r="24" fill="#fff"/><ellipse cx="38" cy="89" rx="9" ry="6" fill="#fff"/><ellipse cx="62" cy="89" rx="9" ry="6" fill="#fff"/></g><circle cx="41" cy="38" r="3.5" fill="${INK}"/><circle cx="59" cy="38" r="3.5" fill="${INK}"/><path d="M47 46h6l-3 4Z" fill="#ff7aa2"/><path d="M34 47l-14-3M34 50l-14 3M66 47l14-3M66 50l14 3" stroke="${INK}" stroke-width="2"/>`,
    crab: `<rect width="100" height="100" rx="16" fill="#fbe6b4"/><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M26 66L10 76M28 74L16 88M74 66l16 10M72 74l12 14" stroke-width="6"/><path d="M40 44V28M60 44V28"/><ellipse cx="50" cy="62" rx="28" ry="20" fill="#ff7046"/><path d="M24 54Q6 48 10 26q6 2 9 10 4-8 10-7 2 18-5 25ZM76 54q18-6 14-28-6 2-9 10-4-8-10-7-2 18 5 25Z" fill="#ff8a5c"/><circle cx="40" cy="26" r="7" fill="#fff"/><circle cx="60" cy="26" r="7" fill="#fff"/><path d="M42 68q8 7 16 0" fill="none"/></g><circle cx="41" cy="27" r="3" fill="${INK}"/><circle cx="59" cy="27" r="3" fill="${INK}"/>` };
  const art = (k, w) => `<svg viewBox="0 0 100 100" style="width:${w}px;height:${w}px">${ART[k]}</svg>`;
  const FEATHER = '<svg viewBox="0 0 60 60" width="58" height="58" style="vertical-align:middle"><path d="M10 52Q8 20 50 8 54 42 18 46Z" fill="#fff" stroke="#2b2140" stroke-width="3.5" stroke-linejoin="round"/><path d="M8 55L40 20M22 40l14-2M28 32l13-3" stroke="#8b93a8" stroke-width="3" stroke-linecap="round"/></svg>', FOOT = '<svg viewBox="0 0 60 60" width="58" height="58" style="vertical-align:middle"><path d="M30 6V24L8 48l12-3 10 9 10-9 12 3L30 24" fill="#ff9f43" stroke="#2b2140" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 26V50M28 28L12 45M32 28L48 45" stroke="#c96f1c" stroke-width="2.5"/></svg>', WAVE = '<svg viewBox="0 0 60 60" width="58" height="58" style="vertical-align:middle"><path d="M4 30q9-14 18 0t18 0 16-2M4 46q9-14 18 0t18 0 16-2" fill="none" stroke="#2f8fe8" stroke-width="7" stroke-linecap="round"/></svg>';

  // thẻ có câu chữ: chữ vừa đủ to để đọc, tự xuống dòng
  const card = (html, size = 36, item) => G.el('div', 'CT-c' + (item ? ' item' : ''), `<span style="font-size:${size}px;text-align:center;line-height:1.16;display:block">${html}</span>`);
  const br = t => { const w = t.split(' '), c = t.indexOf(', '); if (w.length < 4) return t; if (c > 3 && c < t.length - 8) return t.replace(', ', ',<br>'); let best = 1, d = 99; for (let i = 1; i < w.length; i++) { const k = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (k < d) { d = k; best = i; } } return w.slice(0, best).join(' ') + '<br>' + w.slice(best).join(' '); };
  // mẩu giấy có chữ, gắn cố định ngay dưới hàng chấm để không bị che, không trôi khi máy quay đi
  const paper = (m, html, size) => { const e = G.el('div', '', html); e.style.cssText = `position:absolute;left:50%;top:92px;transform:translateX(-50%);z-index:1200;background:#f6dfae;border:6px solid ${INK};border-radius:16px;box-shadow:0 8px 0 rgba(43,33,64,.55);padding:6px 26px 8px;font-size:${size}px;font-weight:900;line-height:1.2;color:${INK};text-align:center;white-space:nowrap`; C.ui.labels.appendChild(e); m.clean(() => e.remove()); return { el: e, set(h) { e.innerHTML = h; }, remove() { e.remove(); } }; };
  const readAll = async (m, list) => { for (const o of list) { o.dom.style.outline = '10px solid ' + GOLD; try { await m.say(o.t); } finally { o.dom.style.outline = ''; } } };

  // ---------- vật dựng bằng cọ
  const flatMat = (g, o = {}) => { g.traverse(k => { if (k.isMesh && k.material === C.mat()) k.material = new window.THREE.MeshBasicMaterial({ vertexColors: true, ...o }); }); return g; };       // vật tự phát sáng, trời tối vẫn rực
  const starGeo = (r, k, d) => { const T = window.THREE, s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: d * .5, bevelSize: r * .1, bevelSegments: 2 }).translate(0, 0, -d / 2); };
  const starLamp = p => { p.raw(starGeo(.95, .5, .3), 0, 1.25, 0, 1, 1, 1, '#ffc21f', { top: '#fff2a0' }); p.raw(starGeo(.5, .5, .5), 0, 1.25, 0, 1, 1, 1, '#fffbe0', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .22, 1.3, .36, .08, INK, { seg: 7 }); p.box(0, 1.04, .33, .22, .06, .05, '#c9603f'); p.cyl(0, 0, 0, .42, .16, '#e8a12e', { seg: 12 }); p.cyl(0, .14, 0, .12, .34, '#e8a12e', { seg: 8 }); };
  const crab = o => p => p.at(0, o.up || 0, 0, 0, q => {
    if (o.rock) { const y = o.seat ? 0 : -1.5; q.ball(o.seat ? 2.6 : 0, y + .5, o.seat ? -.1 : -.1, 1.5, '#8f97ad', { seg: 8, sy: .72, sz: .9 }); q.ball(o.seat ? 3.6 : 1.2, y + .2, .3, .7, '#a7aec0', { seg: 7, sy: .8 }); }
    q.ball(0, 1.05, 0, 1.2, '#ff7046', { seg: 14, sy: .7, sz: .82 }); q.ball(0, .85, .3, .95, '#ff9a72', { seg: 12, sy: .55, sz: .85 }); q.raw(new q.T.TorusGeometry(.3, .055, 6, 12, PI).rotateZ(PI), 0, 1.12, 1.12, 1, 1, 1, '#a8342b', { flat: 1, rx: -.35 });
    for (const s of [-1, 1]) {
      q.cyl(s * .4, 1.6, .3, .09, .62, '#ff7046', { seg: 7 }); q.ball(s * .4, 2.4, .34, .33, '#ffffff', { seg: 11 }); q.ball(s * .38, 2.42, .6, .16, INK, { seg: 9 }); q.ball(s * .33, 2.5, .73, .05, '#ffffff', { seg: 5 }); q.ball(s * .8, 1.05, .74, .14, '#ffb3a0', { seg: 7, sz: .5 });
      q.cyl(s * 1.05, 1.1, .25, .17, .85, '#ff7046', { seg: 7, rz: -s * .85 }); q.ball(s * 1.85, 1.85, .3, .52, '#ff8a5c', { seg: 10, sz: .7, sy: .95 }); q.cone(s * 1.66, 2.15, .3, .22, .62, '#ff8a5c', { seg: 6, rz: s * .28 }); q.cone(s * 2.08, 2.15, .3, .22, .62, '#ff8a5c', { seg: 6, rz: -s * .28 });
      for (let i = 0; i < 3; i++) { q.cyl(s * .95, .62, -.35 + i * .36, .1, .8, '#e85a36', { seg: 6, rz: -s * 1.25 }); q.cyl(s * 1.72, 0, -.35 + i * .36, .06, .9, '#e85a36', { seg: 6, r2: .1, rz: s * .15 }); }
    }
    if (o.hat) { q.cyl(0, 2.68, .2, 1.05, .1, o.hat, { seg: 20 }); q.ball(0, 2.74, .2, .62, o.hat, { seg: 14, sy: .95 }); q.ring(0, 2.84, .2, .62, .07, '#ffffff', { rx: PI / 2, seg: 18 }); }
    if (o.flag) { q.cyl(-1.87, 1.5, .55, .06, 3.1, WHITE, { seg: 7 }); q.ball(-1.87, 4.65, .55, .12, GOLD, { seg: 7 }); q.box(-2.62, 3.5, .55, 1.45, 1, .07, o.flag, { flat: 1 }); }
    if (o.umb) { q.cyl(1.87, 1.5, .5, .06, 2.5, WHITE, { seg: 7 }); for (let i = 0; i < 8; i++) q.raw(new q.T.SphereGeometry(1, 2, 4, i * PI / 4, PI / 4, 0, PI / 2), 1.87, 3.6, .5, 1.35, .85, 1.35, i % 2 ? '#ffffff' : '#9b6bff', { flat: 1 }); q.ball(1.87, 4.5, .5, .1, GOLD, { seg: 6 }); }
    if (o.glass) { for (const s of [-1, 1]) q.cyl(s * .42, 2.4, .68, .36, .1, '#1d2036', { rx: PI / 2, seg: 14, flat: 1 }); q.box(0, 2.42, .72, .3, .09, .07, '#1d2036'); for (const s of [-1, 1]) q.box(s * .36, 2.52, .79, .22, .06, .02, '#8fb6ff', { rz: .5, flat: 1 }); }
  });
  const signPost = p => { p.cyl(0, 0, 0, .12, 2.1, WOOD, { seg: 7 }); p.ball(0, 0, 0, .7, '#eec07a', { seg: 9, sy: .4 }); p.ball(.5, .05, .4, .2, '#ff9fb2', { seg: 7, sy: .6 }); };
  const lantern = c => p => { p.cyl(0, 0, 0, .3, .12, INK, { seg: 9 }); p.cyl(0, .12, 0, .26, .55, c, { seg: 9, flat: 1 }); p.cone(0, .67, 0, .36, .3, INK, { seg: 9 }); p.ball(0, 1, 0, .09, GOLD, { seg: 6 }); };
  const HEADS = { sao: q => q.raw(starGeo(1, .5, .26), -2.1, 0, 0, 1, 1, 1, q._c2, { top: q._c3 }), tron: q => { q.raw(new q.T.TorusGeometry(.72, .27, 8, 24), -2, 0, 0, 1, 1, 1, q._c2); }, tim: q => { const s = new q.T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-1.5, .05, -.85, 1.15, 0, .5); s.bezierCurveTo(.85, 1.15, 1.5, .05, 0, -.95); q.raw(new q.T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .06, bevelThickness: .08, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -.15), -2.05, .05, 0, 1.05, 1.05, 1, q._c2); } };
  const keyDraw = (c, h, n) => p => { const k = c.c; p._c2 = k; p._c3 = '#ffffff'; HEADS[h.k](p); p.cyl(-1.35, 0, 0, .19, 3.9, k, { rz: -PI / 2, seg: 12 }); p.ring(-1.12, 0, 0, .28, .1, '#ffffff', { ry: PI / 2, seg: 14 }); p.ball(2.55, 0, 0, .24, k, { seg: 10 }); for (let i = 0; i < n; i++) p.soft(2.15 - i * .72, -.95, 0, .4, .9, .3, k, { b: .08 }); };
  const padlock = p => { p.ring(0, .98, 0, .34, .1, '#8b93a8', { seg: 16 }); p.soft(0, 0, 0, 1.1, .98, .34, GOLD, { b: .14 }); p.ball(0, .56, .18, .15, INK, { seg: 8, sz: .4 }); p.box(0, .22, .18, .13, .3, .05, INK); };
  const capHat = p => { p.cyl(0, 0, 0, .56, .24, '#27406f', { seg: 18, r2: .6 }); p.ball(0, .28, -.03, .86, '#ffffff', { seg: 16, sy: .27 }); p.ring(0, .06, 0, .575, .045, GOLD, { rx: PI / 2, seg: 20 }); p.ball(0, .03, .42, .46, INK, { seg: 12, sy: .14, sz: .85 }); p.raw(starGeo(.2, .5, .06), 0, .2, .66, 1, 1, 1, GOLD, { flat: 1 }); };
  const boat = (c, sail, pal) => p => { p.soft(0, -.1, 0, 3.2, .85, 1.4, c, { b: .32 }); p.cone(1.5, .32, 0, .5, 1, c, { seg: 8, rz: -PI / 2 }); p.box(0, .68, 0, 3, .16, 1.46, WHITE); p.cyl(.15, .7, 0, .08, 3.9, '#a86c3a', { seg: 6 }); for (let i = 0; i < 4; i++) p.box(-.02 - (1.7 - i * .4) / 2, 1.3 + i * .72, 0, 1.7 - i * .4, .72, .07, i % 2 ? '#ffffff' : sail, { flat: 1 }); p.box(.45, 4.4, 0, .6, .32, .05, GOLD, { flat: 1 }); p.ball(.95, 1.15, .1, .42, pal, { seg: 9 }); p.ball(.95, 1.72, .14, .36, pal, { seg: 9 }); for (const s of [-1, 1]) { p.ball(.95 + s * .13, 1.78, .46, .05, INK, { seg: 5 }); p.ball(.95 + s * .25, 2.03, .1, .13, pal, { seg: 6 }); } p.ball(1.95, 1.05, 0, .2, '#fff6b0', { seg: 7, flat: 1 }); };

  // ---------- hào quang, luồng sáng, cầu vồng, pháo hoa sao (mỗi thứ một lượt vẽ, tự dọn)
  const HUE = ['#ff4d5e', '#ff9a3d', '#ffe14a', '#5fdc6a', '#4fd0ff', '#5b7bff', '#b46bff'];
  const put = (m, g, tick) => { C.scene.add(g); const k = tick && (t => tick(g, t)); if (k) C.W.ticks.add(k); let on = true; const off = () => { if (!on) return; on = false; if (k) C.W.ticks.delete(k); C.scene.remove(g); g.traverse(x => { if (x.geometry && !x.isSprite) x.geometry.dispose(); if (x.material) { const l = x.material; if (l !== C.mat()) l.dispose(); } }); }; m.clean(off); g.off = off; return g; };
  let haloTex = null; const halo = (m, at, s, color = '#ffe58a') => {
    const T = window.THREE; if (!haloTex) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); haloTex = new T.CanvasTexture(c); }
    const h = new T.Sprite(new T.SpriteMaterial({ map: haloTex, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); h.position.set(at.x, at.y, at.z); h.k = s; return put(m, h, (g, t) => { g.scale.setScalar(g.k * (1 + Math.sin(t * 3) * .07)); });
  };
  const beam = (m, x, y, z) => {
    const T = window.THREE, V = [], K = [], I = [], c = new T.Color(); for (const s of [1, -1]) for (const up of [1, 0]) for (let k = 0; k < 7; k++) { const p = V.length / 3; c.set(HUE[k]); for (const [d, w, a] of [[1, .13, up ? .95 : .5], [14, .42, up ? .7 : .35], [32, .85, 0]]) for (const e of [k - 3.5, k - 2.5]) { V.push(up ? 0 : e * w * s, (up ? -e * w : 0) - d * .02, d * s); K.push(c.r, c.g, c.b, a); } for (const q of [0, 2]) I.push(p + q, p + q + 1, p + q + 3, p + q, p + q + 3, p + q + 2); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 4)); g.setIndex(I); const e = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, fog: false })); e.frustumCulled = false; e.position.set(x, y, z); e.u = 1; return put(m, e, (o, t) => { o.rotation.y = 1.2 + Math.sin(t * .5) * .75; o.scale.setScalar(o.u); });
  };
  // sao đêm lấp lánh sau hải đăng
  const stars = m => { const T = window.THREE, V = [], B = C.blocks.beach; for (let i = 0; i < 90; i++) { const a = Math.random() * 2 * PI, h = 14 + Math.random() * 60; V.push(B.x + Math.sin(a) * 95, h, B.z + Math.cos(a) * 95); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); halo(m, { x: 0, y: -99, z: 0 }, 0).off(); const e = new T.Points(g, new T.PointsMaterial({ size: 2.6, map: haloTex, color: '#fffbe0', transparent: true, opacity: 0, depthWrite: false, fog: false })); e.frustumCulled = false; e.u = 0; return put(m, e, (o, t) => { o.material.opacity = o.u * (.8 + Math.sin(t * 2) * .2); }); };
  // cầu vồng chảy ra từ hải đăng, uốn qua biển. grow: 0..1
  const rainbow = (m, a, b, high) => {
    const T = window.THREE, n = 70, V = [], K = [], I = [], c = new T.Color(); for (let i = 0; i <= n; i++) { const u = i / n, x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u + Math.sin(u * PI) * high, z = a.z + (b.z - a.z) * u, dx = b.x - a.x, dy = b.y - a.y + Math.cos(u * PI) * PI * high, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, w = .1 + .5 * Math.min(1, u * 3.2); for (let k = 0; k <= 7; k++) for (const e of k === 0 ? [0] : k === 7 ? [6] : [k - 1, k]) { const d = (3.5 - k) * w; V.push(x + nx * d, y + ny * d, z); c.set(HUE[e]); K.push(c.r, c.g, c.b); } }
    for (let i = 0; i < n; i++) for (let k = 0; k < 7; k++) { const p = i * 14 + k * 2, q = p + 14; I.push(p, p + 1, q + 1, p, q + 1, q); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I);
    const e = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .78, side: T.DoubleSide, depthWrite: false, fog: false })); e.frustumCulled = false; e.grow = u => g.setDrawRange(0, Math.round(n * u) * 42); e.grow(0); return put(m, e, (o, t) => { o.material.opacity = .74 + Math.sin(t * 2.4) * .08; });
  };
  const sparks = (m, x, y, z, big = 1) => {
    const T = window.THREE, n = 70, V = new Float32Array(n * 3), K = new Float32Array(n * 3), S = [], c = new T.Color(); for (let i = 0; i < n; i++) { const a = Math.random() * 2 * PI, b = Math.acos(Math.random() * 2 - 1), v = (3 + Math.random() * 4) * big; S.push([Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v + 2, Math.sin(b) * Math.sin(a) * v]); c.set(one([...HUE, '#ffffff', GOLD])); K.set([c.r, c.g, c.b], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(V, 3)); g.setAttribute('color', new T.BufferAttribute(K, 3));
    halo(m, { x: 0, y: -99, z: 0 }, 0).off(); const e = new T.Points(g, new T.PointsMaterial({ size: .75 * big, map: haloTex, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); e.frustumCulled = false; const t0 = C.now; G.sfx('star');
    put(m, e, (o, t) => { const u = t - t0; if (u > 1.9) return o.off(); const k = 1 - Math.exp(-u * 2.2); S.forEach((s, i) => { V[i * 3] = x + s[0] * k; V[i * 3 + 1] = y + s[1] * k - u * u * 1.1; V[i * 3 + 2] = z + s[2] * k; }); g.attributes.position.needsUpdate = true; o.material.opacity = Math.min(1, 2.2 - u * 1.15); });
  };
  // trời ngả tối tím dịu rồi sáng lại. u: 0 ngày, 1 chạng vạng
  const DUSK = { bg: '#4a5bb0', fog: '#5a68b8', sun: '#ffb98a', sunI: .75, hemi: '#aab4ff', hemiI: 1.85 }; let dusk = 0;
  const sky = u => { dusk = u; const T = window.THREE, D = C.DAY, mix = (a, b) => '#' + new T.Color(a).lerp(new T.Color(b), u).getHexString(), o = {}; for (const k in DUSK) o[k] = typeof D[k] === 'number' ? D[k] + (DUSK[k] - D[k]) * u : mix(D[k], DUSK[k]); C.sky(o); };
  const dawn = () => { if (!dusk) return; const u0 = dusk; let t0 = 0; const k = t => { t0 = t0 || t; const u = Math.max(0, u0 * (1 - (t - t0) / 2.5)); sky(u); if (!u) C.W.ticks.delete(k); }; C.W.ticks.add(k); };
  const cut = s => { Object.assign(C.view, { x: s.x, y: s.y, z: s.z, yaw: s.yaw || 0, dist: s.dist, pitch: s.pitch }); C.shot(s); };
  const theBeam = () => { const a = (C.blocks.beach.parts || []).find(k => Math.abs(k.y - 12.55) < .01); return a && a.g; };          // luồng đèn quay có sẵn của khu

  // ---------- dựng bối cảnh: hải đăng tắt, thùng gỗ, đèn dọc thân tháp
  const free = () => { while (C.player.frozen) C.freeze(false); };      // các cảnh dựng khoá chồng lên nhau, mở là mở hẳn
  const setup = m => {
    const B = C.blocks.beach, X = B.x, Z = B.z, S = { X, Z, lx: X - 9, lz: Z - 8.4, cx: X - 3.4, cz: Z - .7 }, old = theBeam();
    if (old) { old.visible = false; m.clean(() => { old.visible = true; }); } m.clean(dawn);
    S.dark = m.prop(p => p.cyl(0, 0, 0, 1.24, 1.68, '#4a5478', { seg: 14 }), S.lx, 11.6, S.lz, { shadow: false }); S.bulbs = 0;
    S.bulb = () => { const i = S.bulbs++, y = 4.6 + i * 1.62, r = 2.42 - .95 * (y - 1.1) / 10.15, b = m.prop(p => { p.ball(0, 0, 0, .46, HUE[(i * 2 + 1) % 7], { seg: 11, flat: 1 }); p.ball(-.13, .15, .36, .13, '#ffffff', { seg: 6, flat: 1 }); }, S.lx + 1.12 * (r / 2.4), y, S.lz + r * .9, { shadow: false }); flatMat(b.g); const h = halo(m, { x: b.g.position.x, y: b.g.position.y, z: b.g.position.z + .4 }, 2.6, HUE[(i * 2 + 1) % 7]); h.material.opacity = .7; G.sfx('star'); };
    S.B = KB.barrel(m, X + 10.4, Z - .4); S.home = [];
    S.keep = id => { const n = C.who(id); if (n && !S.home.includes(n)) { S.home.push(n); m.clean(() => { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; n.anim = 'idle'; }); } return n; };
    // thùng lén đi: máy quay thấy, hai bé thì đang nhìn chỗ khác
    S.sneak = async (x, z, say) => { m.freeze(true); C.player.yaw = 0; m.shot({ x: (S.B.x + x) / 2, z: S.B.z + 1, y: 1.6, yaw: 0, dist: 13, pitch: .26 }); await m.nap(650); S.B.peek = true; await m.nap(550); await S.B.walk(x, z, 4.6); S.B.face(0); S.B.hic(); S.B.peek = false; await m.nap(500); if (say) await m.say(say); m.shot(null); free(); };
    S.toss = async () => { const b = S.B, x0 = b.x, z0 = b.z, x1 = X + 13, z1 = Z + 5.2; S.cap.look(b); S.cap.anim = 'cheer'; G.sfx('pop'); await m.tween(1000, u => { b.g.position.set(x0 + (x1 - x0) * u, .14 + Math.sin(u * PI) * 5.5, z0 + (z1 - z0) * u); b.g.rotation.x = u * PI * 2; }); b.g.rotation.x = 0; b.x = b.r.x = x1; b.z = b.r.z = z1; S.cap.anim = 'idle'; };
    return S;
  };
  const drawX = p => { for (const s of [-1, 1]) p.box(0, .02, 0, 4.4, .06, .8, RED, { ry: s * PI / 4, flat: 1 }); };

  // ---------- 5b. ai chui ra khỏi thùng
  const reveal = async (m, S) => {
    const b = S.B; m.freeze(true); C.pal.spot = { x: S.cx - 3.9, z: S.cz + 2.7 }; m.walk(S.cx - 2, S.cz + 3).then(() => { C.player.yaw = PI * .75; }, () => {}); m.shot({ x: b.x + .6, z: b.z + .4, y: 2.1, yaw: 0, dist: 11, pitch: .2 }); b.peek = false; b.wiggle = true; await m.nap(700); b.hic(); await m.nap(550); b.hic(); await m.nap(600); b.wiggle = false;
    b.g.children[1].visible = false; const lid = m.prop(p => { p.cyl(0, 0, 0, .84, .16, '#c98a4b', { seg: 14 }); p.cyl(0, .12, 0, .15, .14, '#8a5a34', { seg: 8 }); }, b.x, 1.9, b.z, { shadow: false }); G.sfx('pop'); sparks(m, b.x, 2.6, b.z + .3, .55);
    const cap = S.cap = KB.captain(m, b.x, b.z, { y: -1.9 }); cap.anim = 'cheer'; const fly = m.tween(800, u => { lid.g.position.set(b.x + u * 3.4, 2.04 + Math.sin(u * PI) * 2.6 - u * 1.85, b.z - u * .6); lid.g.rotation.x = u * PI * 4; }), base = cap.g.position.y;
    await Promise.all([fly, m.tween(750, u => { cap.g.position.y = base + u * 2.75; })]); cap.anim = 'wave'; await cap.say(P.c1); cap.anim = 'idle';
    const y0 = cap.g.position.y, x0 = b.x, z0 = b.z; b.peek = false; await m.tween(650, u => { cap.x = cap.r.x = x0 + 2.3 * u; cap.z = cap.r.z = z0 + 1.7 * u; cap.g.position.set(cap.x, y0 + (.14 - y0) * u + Math.sin(u * PI) * 1.5, cap.z); }); G.sfx('pop');
    cap.look(C.player); await cap.say([P.c2, P.c3]);
  };

  // ---------- 7. rương mở, đèn sao bay lên, cả bãi biển sáng bừng
  const treasure = async (m, lv, S) => {
    const { X, Z, lx, lz, cx, cz, cap } = S, ids = ['nport', 'ncamp', 'nmuseum'], fr = ids.map(S.keep).filter(Boolean), na = S.keep('nbeach'), auto = C.auto && C.auto !== 'walk';
    m.freeze(true); m.shot({ x: cx + .3, z: cz + .6, y: 1.9, yaw: 0, dist: 13, pitch: .3 });
    C.pal.spot = { x: cx - 3.8, z: cz + 2.6 }; const by = [[cx - 2.9, cz - .2], [cx + 4.1, cz - .6], [cx + 6.1, cz + .4]]; await Promise.all([m.walk(cx - 1.8, cz + 3), cap.walk(cx + 2, cz + 2.3, 5), ...fr.map((n, i) => m.npcTo(n.id, ...by[i], 6))]); const c0 = { x: cx, z: cz }; cap.look(c0); C.player.yaw = PI; fr.forEach(n => { n.anim = 'cheer'; });
    await m.say(P.push, 'nport'); for (let i = 0; i < 2; i++) { G.sfx('pop'); await m.tween(420, u => { S.chest.g.rotation.z = Math.sin(u * PI * 4) * .05; S.chest.g.position.y = .14 + Math.sin(u * PI) * .18; }); await m.nap(180); }
    S.chest.remove(); if (S.lock) S.lock.remove(); m.prop(KB.chest({ open: 1 }), cx, 0, cz, { sr: 1.6 }); const lid = m.prop(p => p.at(0, 0, .85, 0, q => KB.lid(q, 0)), cx, 1.1, cz - .85, { shadow: false }), gl = halo(m, { x: cx, y: 1.6, z: cz + .2 }, 1); gl.material.opacity = .55;
    await m.tween(900, u => { lid.g.rotation.x = -1.75 * u; gl.k = 1 + 8 * u; }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .45); sparks(m, cx, 2.4, cz, .8);
    const star = m.prop(starLamp, cx, .3, cz, { shadow: false, s: .7 }); flatMat(star.g); await m.tween(1100, u => { star.g.position.y = .4 + 3 * u; star.g.scale.setScalar(.7 + .75 * u); star.g.rotation.y = u * PI * 2; gl.position.y = 1.6 + 3.4 * u; }); await cap.say(P.lamp); await m.nap(400);
    await cap.say(P.carry); fr.forEach(n => { n.anim = 'idle'; }); star.remove(); gl.off(); m.carry({ build: starLamp }); flatMat(C.player.held); const g2 = put(m, halo(m, { x: 0, y: -9, z: 0 }, 4), g => { if (C.player.held) { g.material.opacity = .5; g.position.copy(C.player.held.position).add({ x: 0, y: 1.6, z: 0 }); } });
    C.pal.spot = null; m.shot(null); free(); await m.go({ x: lx + 1, z: Z - 3 }, { icon: '⭐', r: 3 });

    // đèn bay vòng quanh tháp, trời ngả tối dần
    m.freeze(true); C.player.yaw = PI; const h0 = C.player.held ? C.player.held.position : { x: lx, y: 3, z: Z - 3 }, a0 = Math.atan2(h0.x - lx, h0.z - lz), r0 = Math.hypot(h0.x - lx, h0.z - lz), y0 = h0.y; m.carry(null); g2.off();
    const f = m.prop(starLamp, h0.x, y0, h0.z, { shadow: false, s: 1.35 }), fh = halo(m, { x: 0, y: -9, z: 0 }, 7), S1 = { x: lx + 2.5, z: lz + 3, y: 4.6, yaw: .16, dist: 17, pitch: .1 }; flatMat(f.g); m.shot(S1); G.sfx('star');
    cap.walk(lx + 3, Z + .2, 5).catch(() => {}); fr.forEach((n, i) => m.npcTo(n.id, lx + 5.2 + i * 2.2, Z + 2 + (i % 2) * .7, 6).catch(() => {})); await m.nap(500);
    const st = stars(m); let tick = 0; await m.tween(3600, u => { const a = a0 + u * PI * 4, r = r0 + (0 - r0) * Math.max(0, (u - .8) / .2) - (r0 - 3.6) * Math.min(1, u * 3) * (u < .8 ? 1 : 1 - (u - .8) / .2), y = y0 + (12.1 - y0) * Math.min(1, u * 1.18); f.g.position.set(lx + Math.sin(a) * Math.max(0, r), y - .7, lz + Math.cos(a) * Math.max(0, r)); f.g.rotation.y = u * 14; fh.position.set(f.g.position.x, y + 1, f.g.position.z); sky(u); st.u = u; fh.material.opacity = .45 + .55 * u; S1.y = 4.6 + 5.6 * u; S1.dist = 17 + 7 * u; if (u - tick > .12) { tick = u; G.sfx('pop'); } });
    // bừng sáng
    S.dark.remove(); f.g.position.set(lx, 10.9, lz + 1.5); f.g.rotation.y = .1; f.g.scale.setScalar(1.5); fh.position.set(lx, 13.4, lz + 1.4); G.sfx('win'); G.burst(innerWidth * .42, innerHeight * .3); sparks(m, lx, 13.4, lz, 1.5); const bm = beam(m, lx, 12.9, lz); bm.u = .01;
    const glass = m.prop(p => { p.window(0, 6 - 11.6, 1.98, .75, .95); }, lx, 11.6, lz, { shadow: false }); glass.remove(); const w1 = [[6.45, 2.15], [9.5, 1.8]].map(([y, z]) => halo(m, { x: lx, y, z: lz + z }, 2.4, '#ffd98a')); w1.forEach(w => { w.material.opacity = .8; });
    await m.tween(1100, u => { bm.u = .01 + .99 * u; fh.k = 7 + 7 * u; S1.dist = 24 + 9 * u; S1.y = 10.2 - 1.2 * u; S1.x = lx + 2.5 + 3 * u; });
    const bow = rainbow(m, { x: lx, y: 12.9, z: lz - .4 }, { x: X + 21, y: .4, z: Z - 15.5 }, 8); await m.tween(1700, u => bow.grow(u)); await m.nap(500);

    // nhìn từ ngoài khơi: thuyền bạn bè về theo luồng sáng
    const boats = [['#ff7a6b', '#ffd23f', '#ffffff'], ['#3fc1c9', '#ff9fc4', '#c98a55'], ['#9b7bff', '#7ed957', '#ffb566'], ['#ffb84d', '#4fb0f0', '#b9b4c4']].map(([a, b, c], i) => { const o = m.prop(boat(a, b, c), X + 24 + i * 5.4, .1, Z - 12.9 - (i % 2) * 2.3, { shadow: false, s: 1 }); o.g.rotation.y = PI; const l = halo(m, { x: 0, y: -9, z: 0 }, 2.6), to = X + [-2.8, 1.8, 7, 11.6][i], from = o.g.position.x; return { o, l, to, from }; });
    const bob = t => boats.forEach(({ o, l }, i) => { o.g.position.y = .24 + Math.sin(t * 1.8 + i) * .12; o.g.rotation.z = Math.sin(t * 1.4 + i * 2) * .06; l.position.set(o.g.position.x - 2, o.g.position.y + 1.2, o.g.position.z); }); C.W.ticks.add(bob); m.clean(() => C.W.ticks.delete(bob));
    boats.forEach(b => flatMat(b.o.g)); const S2 = { x: X - .5, z: Z - 12, y: 5.2, yaw: PI - .35, dist: 20, pitch: .2 }; cut(S2); if (!auto) { C.player.x = X - 2; C.player.z = Z + 2; } if (na) { na.x = X + 5; na.z = Z + 2.5; } const sail = m.tween(4200, u => { boats.forEach(b => { b.o.g.position.x = b.from + (b.to - b.from) * u; }); S2.yaw = PI - .35 + .5 * u; }); await Promise.all([sail, m.say(P.light, 'nport')]); sparks(m, X - 4, 11, Z - 13, 1.2); sparks(m, X + 9, 9, Z - 13, 1.2); await m.nap(700);

    // cả nhà quây quần, trao mũ
    const px = X - 1.2, pz = Z + 5.4, seat = [[4.4, -1.1], [6.9, -1.5], [-4.3, -1.2]]; C.player.x = px; C.player.z = pz; C.player.yaw = 0; C.pal.spot = { x: px - 1.9, z: pz + .3 }; C.pal.x = px - 1.9; C.pal.z = pz + .3; C.pal.yaw = 0; cap.x = cap.r.x = px + 2.1; cap.z = cap.r.z = pz; cap.g.position.set(cap.x, .14, cap.z); cap.face(-.75);
    fr.forEach((n, i) => { n.to = null; n.x = px + seat[i][0]; n.z = pz + seat[i][1]; n.yaw = 0; n.anim = 'cheer'; }); if (na) { na.to = null; na.x = px - 6.5; na.z = pz - 1.7; na.anim = 'cheer'; } S.B.x = px + 9; S.B.g.position.set(px + 9, .14, pz - .8); if (S.B.g.children[1]) S.B.g.children[1].visible = true;
    const S3 = { x: px + 1, z: pz - .6, y: 2.2, yaw: 0, dist: 10.5, pitch: .12 }; cut(S3); await m.nap(300); await cap.say(P.thanks); await m.say(P.next, 'nbeach');
    const rig = C.hero.a.rig && C.hero.a.rig.head, hat = m.prop(capHat, cap.x, 3.6, cap.z, { shadow: false, s: 1.1 }), hx = cap.x, hz = cap.z; flatMat(hat.g, {}); cap.anim = 'wave'; G.sfx('star');
    await m.tween(1100, u => { hat.g.position.set(hx + (C.player.x - hx) * u, 3.7 + (2.2 - 3.7) * u + Math.sin(u * PI) * 1.5, hz + (C.player.z - hz) * u); hat.g.rotation.y = u * PI * 2; });
    hat.remove(); if (rig) { const p = new C.Paint(); capHat(p); const g = p.mesh(); g.position.set(0, .42, 0); g.scale.setScalar(1.06); rig.add(g); m.clean(() => { rig.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); } C.player.anim = 'cheer'; C.pal.anim = 'cheer'; m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; }); G.sfx('win'); G.burst(innerWidth * .42, innerHeight * .4); sparks(m, C.player.x, 4.2, C.player.z - .5, .8);
    await cap.say(P.hat); cap.anim = 'cheer'; Object.assign(S3, { x: X - 1.5, z: Z + 1, y: 6.4, dist: 25, pitch: .08 }); for (const [a, b] of [[-3, 12], [8, 13], [2, 16]]) { sparks(m, X + a, b, Z - 9, 1.6); await m.nap(650); }
  };

  const mission = {
    id: 'khobau4', after: 'khobau3', kid: 'bum', area: 'tv', skill: 'tv.cau', title: 'Ngọn đèn sao', icon: '🌟', giver: 'nbeach', total: [5, 6, 6],
    story: h => [`${h} ơi, hải đăng tắt đèn, thuyền không thấy đường về!`, 'Bản đồ kho báu của con chỉ còn thiếu một mảnh.', 'Hôm nay con làm thuyền trưởng nhé!'],
    end: h => `${h} là thuyền trưởng nhỏ của cả thành phố!`,
    steps: async (m, lv) => {
      const S = setup(m), { X, Z, lx, lz, cx, cz } = S; let slip = null; const note = (html, o = {}) => { if (slip) slip.remove(); slip = html ? paper(m, html, o.size || 46) : null; };
      const LOOK = { y: 3.2, dist: 21.5, pitch: .42 };

      // ===== mở đầu: tháp tắt đèn, rồi thấy cái thùng quen quen
      m.freeze(true); m.shot({ x: lx + 1, z: lz, y: 9.6, yaw: .3, dist: 17, pitch: .1 }); await m.nap(1500); m.shot({ x: lx + 1.4, z: lz + 3, y: 3, yaw: .12, dist: 13, pitch: .2 }); await m.say(P.door); m.shot({ x: X + 9.4, z: Z + .2, y: 1.6, yaw: -.1, dist: 11, pitch: .24 }); await m.nap(900); S.B.hic(); await m.nap(900); m.shot(null); free();

      // ===== 1. mật khẩu: xếp tiếng thành câu
      {
        const q = one([PASS1, PASS2, PASS3][lv - 1]), w = q.w, n = w.length, got = [], face = i => w[i] + (i === n - 1 ? '.' : ''), row = () => note((q.e ? `<span style="font-size:40px">${q.e}</span>&nbsp; ` : '🗝️ ') + w.map((x, i) => (got[i] ? `<span style="color:#1f7a3d">${face(i)}</span>` : '<span style="display:inline-block;width:92px;border-bottom:7px solid #b9a96a">&nbsp;</span>')).join('&nbsp; ')); row();
        const items = w.map((x, i) => ({ html: `<span style="font-size:58px">${face(i)}</span>`, pos: i, x })); if (q.no) items.push({ html: `<span style="font-size:58px">${q.no}</span>`, x: q.no });
        const drop = it => { const s = C.W.pads.find(k => k.o === it); if (s) { s.off = true; s.cls('gone', true); } return [extra(it.x), P.cap]; };      // tiếng thừa: giảng xong thì mờ đi
        await m.order({ key: `mk${lv}-` + [PASS1, PASS2, PASS3][lv - 1].indexOf(q), label: 'Xếp câu: ' + full(w), items, shot: LOOK, gap: n + (q.no ? 1 : 0) > 4 ? 5 : n > 3 ? 5.4 : 6.6, ask: lv === 3 ? [q.q, P.ans] : lv === 1 ? sent(w) : [sent(w), P.hear],
          explain: (it, i) => (it.pos == null ? drop(it) : lv === 3 ? [chose(it.x), i === 0 || it.pos === n - 1 ? P.cap : tiengLa(w, i)] : [chose(it.x), tiengLa(w, i)]), brief: (it, i) => tiengLa(w, i), placed: async (it, i) => { got[i] = 1; row(); S.bulb(); await m.say(w[i].toLowerCase()); }, after: lv === 3 ? sent(w) : null });
        // cửa tháp mở, mảnh bốn bay ra
        note(null); m.freeze(true); m.shot({ x: lx + .8, z: lz + 3, y: 3, yaw: .1, dist: 11, pitch: .2 }); await m.nap(500); const gl = m.prop(p => { p.box(0, 0, 0, 1.25, 2.1, .1, '#fff0a0', { flat: 1 }); }, lx, 1, lz + 2.42, { shadow: false }); flatMat(gl.g); const leaf = m.prop(p => { p.box(.62, 0, 0, 1.25, 2.1, .12, '#3f8fd6'); p.ball(1.05, .95, .12, .1, GOLD, { seg: 7 }); }, lx - .62, 1, lz + 2.52, { shadow: false }); G.sfx('correct'); await m.tween(700, u => { leaf.g.rotation.y = -1.9 * u; }); const dh = halo(m, { x: lx, y: 2.2, z: lz + 3 }, 4.5); await m.nap(500);
        const gp = KB.gotPiece(m, 4, { x: lx + 1.4, y: 1.3, z: Z - 3.4 }, { say: P.four }); m.shot({ x: lx + 1.8, z: Z - 3.4, y: 5.6, yaw: 0, dist: 14, pitch: .16 }); await gp; dh.k = 3;
      }

      // ===== 2. bạn cua gác dấu X: tìm mọi câu nói đúng
      const mark = m.prop(drawX, cx, 0, cz, { shadow: false }), lamps = [];
      {
        let look, items; const mk = (t, ok, bad, e) => ({ t, ok, bad, dom: card((e ? e + '<br>' : '') + br(t), lv === 3 ? 32 : 36, 1), build: signPost, y: 2 });
        if (lv === 1) { const a = G.shuffle([...ACC]), on = a.slice(0, 2), off = a.slice(2); look = { on }; items = [...on.map(x => mk(is(x), true, null, x.e)), ...off.map(x => mk(is(x), false, [says(x), seeNo(x)], x.e))]; }
        else if (lv === 2) { const h = one(COL), f = one(COL), s = one([0, 1]), h2 = one(COL.filter(x => x !== h)), f2 = one(COL.filter(x => x !== f)); look = { hat: h, flag: f, seat: s, rock: 1 }; const no = pick([mk(hatC(h2), false, badC('mũ', h2, h)), mk(flagC(f2), false, badC('cờ', f2, f)), mk(SEAT[1 - s], false, badS(1 - s))], 2); items = [mk(hatC(h), true), mk(flagC(f), true), mk(SEAT[s], true), ...no]; }
        else { const [a, b, c, d] = G.shuffle([...ACC]); look = { on: [a, b] }; items = [mk(both(a, b), true), mk(but(a, c), true), mk(isnt(d), true), mk(but(b, a), false, [saysNo(a), seeYes(a)]), one([mk(both(a, d), false, [says(d), seeNo(d)]), mk(isnt(b), false, [saysNo(b), seeYes(b)])])]; }
        const has = k => look.on && look.on.some(x => x.k === k), body = lv === 2 ? { hat: look.hat.c, flag: look.flag.c, rock: 1, seat: look.seat, up: look.seat ? 0 : 1.5 } : { hat: has('mu') && '#f0424f', flag: has('co') && '#ffcf2e', umb: has('o'), glass: has('kinh') };
        const cr = m.prop(p => p.part(0, 0, 0, crab(body), (g, t) => { g.position.y = Math.abs(Math.sin(t * 2.6)) * .1; g.rotation.z = Math.sin(t * 2.6) * .025; }), cx, 0, cz, { s: 1.3, sr: 1.7 }), all = G.shuffle([...items]);
        await m.collect({ key: `cua-${lv}`, label: ['Tìm câu nói đúng về bạn cua', 'Tìm câu đúng: màu mũ, màu cờ, chỗ ngồi', 'Tìm câu đúng, có chữ "không", "nhưng"'][lv - 1], items, spots: (lv === 1 ? [[-9, 4.2], [4.6, 2], [-5.6, 9.6], [7, 8.6]] : [[-9.6, 4.6], [2.5, 1.2], [10.4, 4], [-6, 9.8], [6.4, 9.6]]).map(([a, b]) => ({ x: X + a, z: Z + b })), shot: { x: X, z: Z + 5.4, y: 2.2, yaw: 0, dist: 20.5, pitch: .5 },
          ask: async again => { if (lv === 1 || again) { if (!again || lv === 1) await m.say(P.crab); await readAll(m, all.filter(o => o.dom.isConnected)); } else await m.say([P.crab, P.self]); }, explain: o => m.say(o.bad), brief: o => m.say(o.bad[1]),
          found: async () => { const i = lamps.length, l = m.prop(lantern(HUE[(i * 2) % 7]), cx + 4 + i * 1.5, 0, cz - 1.3, { s: 1.3 }); flatMat(l.g); lamps.push(l); await m.nap(250); }, after: null });
        // cua đào, rương trồi lên
        m.freeze(true); m.shot({ x: cx, z: cz + .5, y: 1.8, yaw: 0, dist: 13, pitch: .3 }); await m.nap(400); await cr.move(X - 12.6, 0, Z + 1.5, 900, 2.4); const sand = m.prop(p => { for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .7) * 1.7, .1, Math.sin(i * .7) * 1.2, .55 + (i % 3) * .12, i % 2 ? '#eebf74' : '#e3ae60', { seg: 7, sy: .7 }); }, cx, 0, cz, { shadow: false }); mark.remove();
        S.chest = m.prop(p => { KB.chest()(p); }, cx, -2.4, cz, { sr: 1.6 }); S.lock = m.prop(padlock, cx, -1.6, cz + 1.12, { shadow: false }); G.sfx('pop'); sparks(m, cx, 1, cz, .5); await Promise.all([S.chest.move(cx, 0, cz, 800, .8), S.lock.move(cx, .25, cz + 1.12, 800, .8)]); await m.say(P.pass); void sand; m.shot(null); free(); await S.sneak(X + 6, Z - .9);
      }

      // ===== 3. làm chìa đúng như thư
      const key = async () => {
        const c = one(COL), h = one(lv === 1 ? HEAD.slice(0, 2) : HEAD), n = lv === 1 ? 2 : lv === 2 ? one([1, 2, 3]) : one([1, 3]), t = lv === 1 ? [key1(c, h)] : lv === 2 ? [key1(c, h), teeth2(n)] : [not2(c), rid3(h, n)];
        const HD = lv === 1 ? HEAD.slice(0, 2) : HEAD, st0 = { c: COL[(COL.indexOf(c) + 1) % 3], h: HD[(HD.indexOf(h) + 1) % HD.length], n: lv === 1 ? 2 : n % 3 + 1 }; let st = { ...st0 }, g = null, api = null, pads = []; note((lv === 1 ? `${c.e} ${h.e}&nbsp; ` : '') + t.map(x => (lv === 3 ? x.replace(', chìa', ',<br>chìa') : x)).join('<br>'), { size: lv === 1 ? 46 : lv === 2 ? 42 : 34 });
        const base = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 1.7, 0, 0, .14, 3.3, WOOD, { seg: 7 }); p.ball(s * 1.7, 3.35, 0, .2, '#8a5a34', { seg: 7 }); } p.slab(0, 0, 6, 1.7, '#e3ae60', .06); }, X, 0, Z + 3.4, { shadow: false });
        const draw = pop => { if (g) g.remove(); g = m.prop(keyDraw(st.c, st.h, st.n), X, 3.9, Z + 3.4, { s: 1.35, sr: 2.2 }); if (pop) { const e = g; m.tween(220, u => e.g.scale.setScalar(1.35 + Math.sin(u * PI) * .18)).catch(() => {}); } if (pads.length) { pads[0].card.innerHTML = `${st.c.e}<small>màu</small>`; pads[1].card.innerHTML = `${st.h.e}<small>đầu</small>`; if (pads[2]) pads[2].card.innerHTML = `${st.n}<small>răng</small>`; } };
        const next = (l, x) => l[(l.indexOf(x) + 1) % l.length], bad = () => (st.c !== c ? myC(st.c) : st.h !== h ? myH(st.h) : st.n !== n ? myT(st.n) : null), pos = lv === 1 ? [-5, 5] : [-7, 0, 7];
        await m.make({ key: `chia-${lv}`, label: `Làm chìa: ${t.join(' ')}`, build(a) { api = a; pads.push(a.pad(pos[0], 1.5, '?', () => { st.c = next(COL, st.c); draw(1); }, { y: 1.4 }), a.pad(pos[1], 1.5, '?', () => { st.h = next(HD, st.h); draw(1); }, { y: 1.4 })); if (lv > 1) pads.push(a.pad(pos[2], 1.5, '?', () => { st.n = st.n % 3 + 1; draw(1); }, { y: 1.4 })); draw(); },
          check: () => bad() || true, reset() { st = { ...st0 }; draw(); }, wrong() { st = { ...st0, c }; if (HD.length === 2 || Math.random() < .5) st.h = st0.h; else st.h = h; if (lv === 3 && st.h === h) st.n = 2; draw(); }, async solve(fast) { for (const [k, l, to] of [['c', COL, c], ['h', HD, h], ['n', [1, 2, 3], n]]) while (st[k] !== to) { st[k] = next(l, st[k]); draw(1); if (!fast) await m.nap(750); } },
          ask: async again => { if (!again) await m.say(P.key); await m.say(t); }, explain: r => [r, ...t], brief: r => [r, P.paper], shot: { y: 2.8, z: -1, dist: 23, pitch: .46 }, okAt: [8.6, 5.4], after: null }); void api;
        // chìa bay vào ổ khoá
        note(null); base.remove(); m.freeze(true); m.shot({ x: cx + .4, z: cz + .8, y: 1.9, yaw: 0, dist: 12, pitch: .28 }); const e = g; await m.tween(1000, u => { e.g.position.set(X + (cx - X) * u, 4.04 + (1 - 4.04) * u + Math.sin(u * PI) * 1.4, Z + 3.4 + (cz + 1.9 - Z - 3.4) * u); e.g.scale.setScalar(1.35 - 1 * u); e.g.rotation.y = PI / 2 * u; }); G.sfx('correct'); await m.tween(500, u => { e.g.rotation.x = u * PI / 2; }); await S.lock.move(cx + 1.9, 0, cz + 1.9, 500, 1); e.remove(); G.sfx('star');
        for (let i = 0; i < 2; i++) await m.tween(350, u => { S.chest.g.rotation.z = Math.sin(u * PI * 4) * .035; }); await m.say(P.turned); m.shot(null); free();
      };
      await key();

      // ===== 4. lái xe đi mời bạn: đọc thiệp, tới đúng nơi
      const trip = async () => {
        const ids = lv === 1 ? ['port', 'camp'] : ['port', 'camp', 'museum'], to = lv === 1 ? ids : pick(ids, 2), T = k => F[k].t[lv - 1]; let seen = {}, cur = null; const spy = {};
        await m.ride('buggy', { say: P.ride, at: { x: X + 2, z: Z + 13.4 } }); ids.forEach(k => { const b = C.blocks[k], s = k === 'museum' ? 1 : -1; spy[k] = KB.barrel(m, b.x + s * 8.6, b.z + 5.4); });
        await m.sort({ key: `moi${lv}-` + to.slice().sort().join('-'), label: 'Giao thiệp: ' + to.map(T).join(' '), bins: G.shuffle([...ids]).map(k => ({ id: k, at: k, y: 6.4, html: lv === 3 ? `<span style="font-size:84px">${C.blocks[k].icon}</span>` : lv === 2 ? `<span style="font-size:84px">${C.blocks[k].icon}</span>` : `${F[k].e}<small>${F[k].n}</small>` })),
          items: to.map(k => ({ bin: k, k, t: T(k), html: `<div style="font-size:${lv === 1 ? 34 : 32}px;line-height:1.16;text-align:center;padding:4px 6px">💌 ${lv === 1 ? F[k].e : ''}<br>${br(T(k))}</div>` })),
          ask: async again => { if (!again) { for (const k of ids) { const b = C.blocks[k]; m.shot({ x: b.x, z: b.z + 1, y: 4, yaw: 0, dist: 33, pitch: .42 }); await m.nap(1500); } m.shot(null); } if (!again) await m.say(P.card); }, show: async it => { cur = it; if (lv === 2 && !seen[it.k]) { seen[it.k] = 1; await m.say(P.self); } else await m.say(it.t); }, explain: (it, b) => [F[b.id].here, it.t], brief: (it, b) => F[b.id].here,
          placed: async it => { const f = F[it.k], b = C.blocks[it.k], n = S.keep(f.npc), s = spy[it.k], lb = m._last.lab; lb.hide = true; m.shot({ x: b.x - (it.k === 'museum' ? -3.4 : 3.4), z: b.z + 7, y: 1.9, yaw: 0, dist: 14, pitch: .26 }); if (n) { await m.npcTo(n.id, b.x + (it.k === 'museum' ? 4 : -4), b.z + 8, 10); n.anim = 'cheer'; } s.peek = true; await m.say(f.yes, f.npc); if (n) n.anim = 'idle'; s.hic(); await s.walk(s.x + (it.k === 'museum' ? 3.2 : -3.2), s.z - 1, 5); await m.nap(300); lb.hide = false; m.shot(null); } }); void cur;
        await m.go({ x: X + 8.6, z: Z + 17 }, { say: P.back, icon: '🏖️', r: 4.4 }); m.unride(); Object.values(spy).forEach(s => s.remove());
        const at = [[X + 6.4, Z - .8], [X - 8, Z + .6], [X + 9.2, Z + .4]]; ['nport', 'ncamp', 'nmuseum'].forEach((id, i) => { const n = S.keep(id); if (n) { n.to = null; n.x = at[i][0]; n.z = at[i][1]; n.yaw = 0; } });
      };
      await trip();

      // ===== 5. ai trốn trong thùng: suy ra từ manh mối
      {
        // thùng đang hì hục đẩy nắp rương giúp bé
        const b = S.B; b.x = b.r.x = cx + 5.8; b.z = b.r.z = cz + .5; b.g.position.set(b.x, .14, b.z); b.face(-PI / 2); await m.go({ x: X + 2, z: Z + 9.4 }, { icon: '🧰', r: 3 }); m.freeze(true); C.player.yaw = PI; m.shot({ x: cx + 2.4, z: cz + .8, y: 1.7, yaw: .1, dist: 11.5, pitch: .24 }); await m.nap(500); b.anim = 'walk'; await m.nap(700); await b.walk(cx + 2.7, cz + .4, 3); b.wiggle = true; await m.nap(700); b.wiggle = false; b.face(0); b.hic();
        const fe = m.prop(KB.feather, b.x + 1.2, 3.2, b.z + 1, { shadow: false, s: 1.15 }); [[.6, 1.8], [1.4, 2.5], [2.4, 2.2], [3.2, 2.9]].forEach(([p, q], i) => m.prop(KB.foot, b.x + p, 0, b.z + q, { ry: -1.1 + i * .1, s: 1.25, shadow: false })); await Promise.all([m.say(P.moved), m.tween(1500, u => { fe.g.position.set(b.x + 1.2 + Math.sin(u * 9) * .5, 3.3 - 3.1 * u, b.z + 1.3); fe.g.rotation.y = u * 4; })]); m.shot(null); free();
        const ks = [['gull', 'cat', 'crab'], ['gull', 'duck', 'cat'], ['gull', 'hen', 'duck', 'goose']][lv - 1], clue = lv === 1 ? P.clue1 : P.clue2; note(`${FEATHER} lông trắng &nbsp;${FOOT} chân màng${lv > 1 ? ` &nbsp;${WAVE} gần biển` : ''}`, { size: 36 });
        await m.choose({ key: `ai-${lv}`, label: 'Suy ra ai trốn trong thùng', gap: lv === 3 ? 5.6 : 6.8, shot: { x: X, dist: lv === 3 ? 22 : 20, pitch: .46 }, options: ks.map(k => ({ ok: k === 'gull', k, y: 1.5, html: `${art(k, 112)}<small>${WHO[k].n}</small>` })), ask: [P.who, clue], explain: o => [WHO[o.k].bad, clue], brief: o => WHO[o.k].bad, after: P.gull }); note(null);
      }
      await reveal(m, S); const na = C.who('nbeach'); if (na) { S.keep('nbeach'); m.npcTo('nbeach', X + 5.4, Z + 1.6, 7).catch(() => {}); } await m.say(P.warm, 'nbeach'); await S.cap.say(P.c4); await S.toss(); m.shot(null); free(); await S.cap.walk(X + 5, Z - 1.4, 6);

      // ===== 6. đọc trọn lá thư cho ông nghe
      if (lv === 1) {
        m.freeze(true); await m.walk(X - 1, Z + 7); m.shot({ x: X + 1, z: Z + 4, y: 3.2, yaw: 0, dist: 15, pitch: .22 }); S.cap.look(C.player); const w = P.let1.split(' '), e = paper(m, '', 56), html = k => w.map((x, i) => `<span style="${i <= k ? 'color:' + RED : ''}">${x}</span>`).join(' ').replace(', ', ',<br>').replace('sao,</span> ', 'sao,</span><br>'); e.set(html(-1)); let on = true, i = 0; const k = async () => { while (on && i < w.length) { e.set(html(i++)); await m.nap(330); } }; await Promise.all([m.say(P.let1), k().catch(() => {})]); on = false; e.set(html(9)); await S.cap.say(P.letOk); e.remove(); m.shot(null); free();
      } else {
        const V = one(lv === 2 ? LET2 : LET3).map(([t, v], i) => ({ t, v, pos: i, dom: card(br(t), lv === 3 ? 31 : 34) })), show = G.shuffle([...V]); let k = 0; const line = () => note(k ? V.slice(0, k).map((o, i) => (i ? (lv === 3 && i % 2 ? ' ' : '<br>') : '') + o.t).join('') : '💌 …', { size: 31 }); line();
        await m.order({ key: `thu${lv}-` + (lv === 2 ? LET2 : LET3).findIndex(l => l[0][0] === V[0].t), label: 'Xếp thư: ' + V.map(o => o.t).join(' '), items: V, gap: lv === 2 ? 7.4 : 6.4, shot: { ...LOOK, dist: lv === 2 ? 21.5 : 23 }, ask: async again => { await m.say(lv === 2 ? P.let2 : P.let3); await readAll(m, again ? show.filter(o => o.pos >= k) : show); },
          explain: (o, i) => pre(o.v, V[i].v), placed: async () => { k++; line(); await m.nap(300); }, after: () => S.cap.say(P.letOk) }); note(null);
      }
      await treasure(m, lv, S);
    },
    lines: () => {
      const L = [...Object.values(P)], ps = l => l.forEach(q => { L.push(sent(q.w), ...q.w.map(x => x.toLowerCase()), ...q.w.flatMap((x, i) => [chose(x), tiengLa(q.w, i)])); if (q.q) L.push(q.q, extra(q.no)); }); [PASS1, PASS2, PASS3].forEach(ps);
      ACC.forEach(a => { L.push(is(a), isnt(a), says(a), saysNo(a), seeNo(a), seeYes(a)); ACC.forEach(b => { if (a !== b) L.push(both(a, b), but(a, b)); }); }); COL.forEach(c => { L.push(hatC(c), flagC(c)); COL.forEach(r => { if (r !== c) L.push(...badC('mũ', c, r), ...badC('cờ', c, r)); }); }); L.push(...SEAT, ...badS(0), ...badS(1));
      COL.forEach(c => { L.push(myC(c), not2(c)); HEAD.forEach(h => L.push(key1(c, h))); }); HEAD.forEach(h => L.push(myH(h), rid3(h, 1), rid3(h, 3))); [1, 2, 3].forEach(n => L.push(teeth2(n), myT(n)));
      Object.values(F).forEach(f => L.push(f.here, f.yes, ...f.t.filter(Boolean))); Object.values(WHO).forEach(w => w.bad && L.push(w.bad)); [...LET2, ...LET3].forEach(l => l.forEach(([t, v], j) => { L.push(t); for (let i = 0; i < j; i++) L.push(pre(v, l[i][1])); }));
      return [...new Set(L)];
    } };
  // phần thưởng ở lại trong phố: xong truyện thì đèn hải đăng quay ra ánh sáng bảy màu
  // chỉ bé đã làm xong mới thấy: đổi sang bé khác thì trả lại màu cũ
  const paint = () => {
    const g = theBeam(), h = g && g.children[0] && g.children[0].geometry, b = C.book && C.book(), on = !!(b && b.last && b.last.khobau4); if (!h || !!g._bow === on) return;
    const P0 = h.attributes.position, K = h.attributes.color, c = new window.THREE.Color(); g._old = g._old || K.array.slice(); g._bow = on;
    if (on) for (let i = 0; i < P0.count; i++) { const a = Math.atan2(P0.getY(i) + Math.abs(P0.getZ(i)) * .07, P0.getX(i)); c.set(HUE[Math.min(6, Math.floor((a + PI) / (2 * PI) * 7))]); K.setXYZ(i, c.r, c.g, c.b); } else K.array.set(g._old);
    K.needsUpdate = true;
  };
  C.sys({ id: 'khobau4', open: paint, init() { document.addEventListener('city:done', paint); } });
  mission.canh = { setup, reveal, treasure, crab, starLamp, keyDraw, boat, COL, HEAD, lantern, bank: { PASS1, PASS2, PASS3, F, LET2, LET3, WHO } };          // để máy thử dựng riêng từng cảnh
  C.mission(mission);
})();


// Nhiệm vụ "Tàu mới nằm trong thùng" (khobaukey): Bum làm thợ mở khoá ở Bến Cảng. Ba vỏ sò trên thùng kêu ba âm rời, ghép đúng từ thì thùng bật ra đồ thật.
// Mức 1 từ khác hẳn nhau, có hình; mức 2 từ chỉ khác một âm; mức 3 tự đọc chữ, tìm âm bị thiếu. Kết: chiếc tàu mới hoá ra là bồn tắm (hoặc giường, hoặc cái nồi).
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', CREAM = '#fff8ea', YEL = '#ffc93d', RED = '#f0584c', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', v: 'vvv', x: 'ks' }, S = l => EN(SND[l]);
  const HUE = ['#ff8fb4', '#86d96f', '#6cc6f5'], GOLD = '#ffc21f';
  Object.assign(G.learn.SKILLS, { 'ph.ghep': G.learn.SKILLS['ph.ghep'] || 'Nghe âm, ghép thành từ' });

  // ---------- đồ thật trong thùng, mặt quay về phía máy quay, cao chừng 1.8
  const svg = s => `<svg viewBox="0 0 100 100" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
  const wheels = (p, x, z, r = .32) => { for (const a of [-x, x]) { p.cyl(a, r, z - .1, r, .22, INK, { rx: PI / 2, seg: 14 }); p.cyl(a, r, z + .13, r * .45, .03, '#dfe6f0', { rx: PI / 2, seg: 8 }); } };
  const eyes = (p, y, z, d, r) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, '#ffffff', { seg: 10, sz: .5 }); p.ball(s * d, y, z + r * .42, r * .5, INK, { seg: 8, sz: .5 }); } };
  const W = {
    hat: ['🎩', p => { p.cyl(0, .1, 0, 1.15, .14, '#4b3a78', { seg: 24 }); p.cyl(0, .2, 0, .7, 1.4, '#5d4a92', { seg: 22, r2: .82 }); p.cyl(0, .24, 0, .74, .36, RED, { seg: 22 }); p.ball(.5, .44, .55, .2, YEL, { seg: 9, sz: .6 }); }],
    cap: ['🧢', p => { p.ball(0, .45, -.1, .85, '#3f8fff', { seg: 18, sy: .95 }); p.cyl(0, .36, .7, .74, .1, '#2a6ad6', { seg: 18 }); p.ball(0, 1.27, -.1, .12, '#ffffff', { seg: 8 }); for (const s of [-1, 1]) p.box(s * .42, .7, .56, .07, .6, .05, '#8fc1ff', { rx: -.5 }); p.ball(0, .85, .65, .22, YEL, { seg: 10, sz: .4 }); }],
    cup: ['☕', p => { p.cyl(0, .05, 0, 1.1, .12, '#ffffff', { seg: 24, r2: 1.2 }); p.cyl(0, .16, 0, .52, 1.05, '#ffffff', { seg: 22, r2: .82 }); p.cyl(0, .55, 0, .68, .2, '#ff7a9c', { seg: 22, r2: .73 }); p.cyl(0, 1.18, 0, .74, .06, '#7a4a2b', { flat: 1, seg: 20 }); p.ring(.95, .75, 0, .3, .1, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .22, 1.62 + s * .12, 0, .13, '#e8f4ff', { seg: 7, sy: 1.8, flat: 1 }); }],
    can: ['🥫', p => { p.cyl(0, .1, 0, .68, 1.6, '#e8323f', { seg: 20 }); for (const y of [.03, 1.62]) p.cyl(0, y, 0, .72, .14, '#cfd6e2', { seg: 20 }); p.cyl(0, .5, 0, .7, .75, CREAM, { seg: 20 }); p.ball(0, .85, .66, .27, '#ff5d3c', { sz: .3, seg: 12 }); p.ball(0, 1.12, .68, .13, '#4aa84e', { sz: .3, sy: .5, seg: 8 }); }],
    pan: [svg(`<path d="M62 44L93 22" stroke-width="17"/><path d="M63 44L92 23" stroke="${RED}" stroke-width="8"/><ellipse cx="38" cy="58" rx="34" ry="27" fill="#4b5d78"/><ellipse cx="38" cy="55" rx="25" ry="18" fill="#8fa0b8"/>`), p => { p.cyl(-.3, .95, -.12, .92, .28, '#4b5d78', { seg: 24, rx: 1.15 }); p.cyl(-.3, 1.02, .1, .74, .1, '#a9bad2', { seg: 24, rx: 1.15, flat: 1 }); p.box(.55, .95, .02, .24, 1.3, .16, RED, { rz: -1.25 }); p.ball(1.86, 1.38, .02, .15, RED, { seg: 8 }); }],
    pot: [svg(`<path d="M20 44H80V74Q80 88 66 88H34Q20 88 20 74Z" fill="${RED}"/><path d="M20 54H8V64H20M80 54H92V64H80"/><path d="M14 42Q50 14 86 42Z" fill="#ff9a8a"/><circle cx="50" cy="20" r="6" fill="${YEL}"/>`), p => { p.cyl(0, .05, 0, 1, 1.15, RED, { seg: 24, r2: 1.05 }); p.cyl(0, 1.12, 0, 1.12, .14, '#ffb3a6', { seg: 24 }); p.cyl(0, 1.25, 0, .98, .04, '#8fdcff', { seg: 22, flat: 1 }); for (const s of [-1, 1]) p.ring(s * 1.12, .8, 0, .26, .09, '#7a3340', { seg: 12 }); for (const x of [-.4, 0, .4]) p.ball(x, .55, .98, .1, '#ffd9d2', { seg: 7, sz: .4 }); }],
    map: ['🗺️', p => { for (let i = 0; i < 3; i++) p.box(-.8 + i * .8, .2, i === 1 ? .1 : 0, .84, 1.5, .06, ['#ffe9b8', '#fff6dc', '#ffe9b8'][i], { ry: (i - 1) * .35 || .02 }); p.ball(-.75, 1.2, .08, .33, '#7ed957', { sz: .2 }); p.ball(.1, .6, .14, .32, '#5fc9f3', { sz: .2 }); p.ball(.75, .55, .08, .24, '#7ed957', { sz: .2 }); for (let i = 0; i < 4; i++) p.ball(-.45 + i * .28, .95 + (i % 2) * .13, .17, .055, RED, { seg: 6 }); for (const r of [.8, -.8]) p.box(.72, 1.15, .16, .1, .42, .05, RED, { rz: r }); }],
    mop: [svg(`<path d="M50 8V56" stroke-width="15"/><path d="M50 9V56" stroke="#c98a4b" stroke-width="6"/><path d="M30 54H70L82 90Q74 84 68 92Q60 84 50 92Q42 84 34 92Q26 84 18 90Z" fill="#bfe8ff"/><path d="M42 62L36 82M58 62L64 82M50 62V82" stroke-width="3"/>`), p => { p.cyl(0, .8, 0, .09, 1.7, '#c98a4b', { seg: 8 }); p.box(0, .72, 0, .95, .2, .35, '#3f8fff'); for (let i = 0; i < 9; i++) p.ball(-.56 + i * .14, .4, (i % 2) * .16, .16, i % 2 ? '#ffffff' : '#bfe8ff', { seg: 7, sy: 2.5, rz: (i - 4) * .07 }); p.ball(0, 2.5, 0, .13, RED, { seg: 8 }); }],
    bag: ['👜', p => { p.soft(0, .1, 0, 1.9, 1.25, .8, '#c2558f', { b: .22 }); p.ring(0, 1.35, 0, .5, .09, '#8f3767', { seg: 16 }); p.box(0, .9, .41, 1.8, .12, .06, '#8f3767'); p.soft(0, .72, .42, .42, .42, .12, YEL, { b: .05 }); }],
    bug: ['🐞', p => { p.ball(0, .6, 0, .95, '#e8323f', { seg: 18, sy: .8 }); p.box(0, 1.28, .05, .07, .09, 1.1, INK); for (const [x, y, z] of [[.45, 1.12, .5], [-.45, 1.12, .5], [.68, .88, -.1], [-.68, .88, -.1], [.35, 1.22, -.22], [-.35, 1.22, -.22]]) p.ball(x, y, z, .17, INK, { seg: 8 }); p.ball(0, .7, .85, .45, INK, { seg: 12 }); eyes(p, .84, 1.24, .19, .15); for (const s of [-1, 1]) { p.cyl(s * .17, 1.02, .98, .035, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .37, 1.5, .98, .1, INK, { seg: 6 }); } }],
    bus: ['🚌', p => { p.soft(0, .3, 0, 2.7, 1.5, 1.15, '#ffc52e', { b: .2 }); for (let i = 0; i < 4; i++) p.box(-.95 + i * .62, 1.02, .56, .48, .48, .06, '#bfeaff'); p.box(0, .68, .58, 2.6, .11, .05, RED); p.box(1.34, .95, 0, .05, .55, .85, '#bfeaff'); wheels(p, .78, .48); }],
    van: ['🚐', p => { p.soft(-.2, .3, 0, 2.1, 1.5, 1.15, '#ffffff', { b: .25 }); p.soft(.85, .3, 0, 1, .95, 1.1, '#ffffff', { b: .2 }); p.box(-.1, .6, .58, 2.5, .2, .05, '#37b3a6'); for (const x of [-.75, -.05]) p.box(x, 1.05, .56, .55, .45, .06, '#8fd9ff'); p.box(.66, 1.02, .5, .42, .45, .14, '#8fd9ff', { rz: .25 }); p.ball(1.33, .65, .35, .12, YEL, { seg: 8 }); wheels(p, .75, .48); }],
    fan: [svg(`<path d="M50 74V88M30 92H70" stroke-width="8"/><circle cx="50" cy="42" r="35" fill="#e8f7ff"/>${[0, 120, 240].map(a => `<ellipse cx="50" cy="25" rx="10" ry="16" fill="#6cc6f5" transform="rotate(${a} 50 42)" stroke-width="4"/>`).join('')}<circle cx="50" cy="42" r="7" fill="${YEL}"/>`), p => { p.cyl(0, 0, 0, .62, .16, '#37b3a6', { seg: 18 }); p.cyl(0, .1, 0, .1, .8, '#37b3a6', { seg: 8 }); p.ring(0, 1.35, .1, .8, .06, '#37b3a6', { seg: 26 }); p.part(0, 1.35, .1, q => { for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; q.ball(Math.sin(a) * .38, Math.cos(a) * .38, 0, .2, '#6cc6f5', { seg: 9, sy: 1.8, sz: .25, rz: -a }); } q.ball(0, 0, .05, .16, YEL, { seg: 10 }); }, (g, t) => { g.rotation.z = -t * 7; }); }],
    pen: ['🖊️', p => { p.cyl(-.55, .35, 0, .19, 1.55, '#3f6fd8', { seg: 12, rz: -.6 }); p.cone(-.55, .36, 0, .19, .42, '#e8edf5', { seg: 12, rz: PI - .6 }); p.cyl(.32, 1.63, 0, .21, .34, INK, { seg: 12, rz: -.6 }); p.box(.1, 1, .2, .08, .75, .07, YEL, { rz: -.6 }); }],
    pin: ['📌', p => { p.cyl(0, .02, 0, .05, .8, '#aab3c2', { seg: 7 }); p.cyl(0, .75, 0, .6, .16, '#e8323f', { seg: 18 }); p.cyl(0, .88, 0, .27, .6, '#ff5d5d', { seg: 14 }); p.cyl(0, 1.44, 0, .42, .18, '#e8323f', { seg: 16 }); }],
    tub: ['🛁', p => { p.soft(0, .25, 0, 2.6, 1, 1.5, '#ffffff', { b: .4 }); p.soft(0, 1.08, 0, 2.85, .2, 1.75, '#e8f7ff', { b: .09 }); p.soft(0, 1.12, 0, 2.4, .2, 1.3, '#8fe0ff', { b: .09 }); for (const x of [-.85, .85]) for (const z of [-.45, .45]) p.ball(x, .16, z, .2, GOLD, { seg: 8 }); p.cyl(1.2, 1.2, 0, .08, .6, GOLD, { seg: 8 }); p.box(1.02, 1.74, 0, .45, .14, .14, GOLD); for (let i = 0; i < 9; i++) p.ball(-1.05 + i * .24, 1.3 + (i % 3) * .07, .45 - (i % 2) * .18, .2 - (i % 3) * .03, '#ffffff', { seg: 8, flat: 1 }); eyes(p, .78, .76, .32, .16); p.box(0, .48, .76, .34, .06, .04, INK); }],
    bed: ['🛏️', p => { p.box(0, .28, 0, 2.7, .32, 1.5, '#a8683c'); for (const x of [-1.2, 1.2]) for (const z of [-.6, .6]) p.box(x, 0, z, .2, .35, .2, '#8a5a34'); p.soft(0, .55, 0, 2.55, .36, 1.42, '#ffffff', { b: .14 }); p.soft(.4, .64, 0, 1.75, .36, 1.5, '#6cb8ff', { b: .14 }); for (const x of [0, .5, 1]) p.ball(x, .86, .76, .13, YEL, { seg: 7, sz: .3 }); p.soft(-.95, .88, 0, .6, .28, 1.05, '#ffe08a', { b: .12 }); p.box(-1.36, 0, 0, .17, 1.7, 1.55, '#8a5a34'); p.box(1.36, 0, 0, .17, 1.05, 1.55, '#8a5a34'); }],
  };
  const sv = (w, z) => W[w][0].replace('<svg ', `<svg style="width:${z}px;height:${z}px" `), pic = w => (W[w][0][0] === '<' ? sv(w, 106) : `<span style="font-size:96px;line-height:1.1">${W[w][0]}</span>`), small = w => (W[w][0][0] === '<' ? sv(w, 79) : `<span style="font-size:72px;line-height:1.1">${W[w][0]}</span>`), txt = (w, z = 80) => `<span style="font-size:${z}px;letter-spacing:4px">${w}</span>`;

  // ---------- vỏ sò (quạt nan, có mặt), thùng khoá, vịt cao su
  const shell = (p, c, r = 1, face = true) => {
    p.ball(0, .5 * r, -.06 * r, .56 * r, c, { seg: 18, sy: 1.02, sz: .3 }); for (const e of [-1, 1]) p.ball(e * .3 * r, .02 * r, 0, .17 * r, c, { seg: 7, sy: .7, sz: .8 });
    for (let i = -3; i <= 3; i++) { const a = i * .43, l = .54 - Math.abs(i) * .035; p.ball(Math.sin(a) * l * r, (.1 + Math.cos(a) * l * .98) * r, .02 * r, .155 * r, i % 2 ? c : '#fff3e6', { seg: 8, sy: 3, sz: .95, rz: -a }); }
    p.soft(0, -.12 * r, 0, .62 * r, .28 * r, .3 * r, c, { b: .1 * r }); if (face) { for (const s of [-1, 1]) p.ball(s * .2 * r, .5 * r, .17 * r, .1 * r, INK, { seg: 8, sz: .5 }); p.ball(0, .24 * r, .18 * r, .1 * r, '#d9446a', { seg: 8, sz: .5 }); }
  };
  const CW = ['#d99a55', '#e07a5f', '#5fae9e', '#8f7bd6', '#e8b04a'];
  const crateBox = c => p => { p.box(0, 0, 0, 3.2, 2.3, 2, c); for (let i = 0; i < 4; i++) p.box(0, .06 + i * .57, 1.01, 3.1, .48, .05, c, { flat: 1 }); for (const y of [0, 2.08]) p.box(0, y, 0, 3.36, .24, 2.16, '#7a5236'); for (const s of [-1, 1]) p.box(s * 1.55, 0, 0, .26, 2.3, 2.16, '#7a5236'); p.soft(0, .55, 1.06, 2.75, 1.25, .14, CREAM, { b: .06 }); };
  const parcel = p => { crateBox('#d99a55')(p); for (const s of [0, PI]) p.at(0, 0, 0, s, () => { p.soft(0, .55, 1.06, 2.75, 1.25, .14, CREAM, { b: .06 }); HUE.forEach((c, i) => p.at((i - 1) * .88, .84, 1.24, 0, () => shell(p, c, .78))); }); };
  const duck = p => { p.ball(0, .3, 0, .4, '#ffd92e', { seg: 11, sz: 1.25, sy: .8 }); p.ball(0, .8, .2, .3, '#ffd92e', { seg: 11 }); p.ball(0, .74, .5, .14, '#ff8a2e', { seg: 8, sy: .5, sz: 1.2 }); for (const s of [-1, 1]) { p.ball(s * .13, .9, .43, .05, INK, { seg: 6 }); p.ball(s * .36, .36, -.05, .16, '#ffc21f', { seg: 7, sz: 1.5 }); } p.cone(0, .35, -.4, .15, .35, '#ffd92e', { seg: 6, rx: -.9 }); };
  const HEN = { kind: 'duck', color: '#ffffff', top: '#ffffff', bottom: '#ffe08a', shoes: '#ff9a2e', extraHead(p) { for (let i = 0; i < 3; i++) p.ball(0, 1.2 - Math.abs(i - 1) * .07, -.18 + i * .2, .17, '#e8323f', { seg: 8 }); p.cone(0, .46, .55, .17, .42, '#ff9a2e', { seg: 8, rx: PI / 2 }); p.ball(0, .24, .6, .13, '#e8323f', { seg: 8, sy: 1.4 }); }, extraBody(p) { p.ball(0, 1, -.55, .32, '#f0e6d6', { seg: 8, sy: 1.5 }); } };
  const PAL = { cat: { kind: 'cat', top: '#ff8fb4', bottom: '#8f7bd6' }, dog: { kind: 'dog', top: '#5fb8f3', bottom: '#ffd23f' }, pig: { kind: 'pig', top: '#7ed0a0', bottom: '#ff8fab' }, fox: { kind: 'fox', top: '#ffd23f', bottom: '#5b3322' }, rat: { kind: 'mouse', top: '#e07a5f', bottom: '#5a8fd8' }, hen: HEN };
  const tent = c => p => { for (let i = 0; i < 6; i++) p.roof(0, 0, -1.25 + i * .5, 3.6, 3.1, .5, i % 2 ? CREAM : c); p.roof(0, 0, 1.52, 1.7, 2.1, .06, '#5a4668', { flat: 1 }); p.cyl(0, 2.9, 1.3, .06, .9, '#8a5a34', { seg: 6 }); p.ball(0, 3.85, 1.3, .16, YEL, { seg: 8 }); };

  // ---------- kho từ
  const EASY = ['cup', 'hat', 'map', 'bus', 'pen', 'van', 'can', 'bag', 'pin', 'mop'];
  const TRIO = [['cap', 'cup', 'can'], ['pan', 'pen', 'pin'], ['bus', 'bug', 'bag'], ['van', 'fan', 'can'], ['map', 'mop', 'cap'], ['hat', 'map', 'bag'], ['cup', 'bus', 'bug'], ['pan', 'fan', 'van']];
  const PALS = [[['cat', 'dog', 'pig'], ['hen', 'cat', 'dog'], ['pig', 'fox', 'hen'], ['fox', 'hen', 'pig'], ['dog', 'hen', 'pig']], [['cat', 'rat', 'pig'], ['dog', 'fox', 'pig'], ['rat', 'cat', 'hen'], ['fox', 'dog', 'rat']]];
  const MISS = { 2: [['cup', 1, 'uao'], ['bus', 1, 'uai'], ['map', 1, 'aou'], ['bag', 1, 'aui'], ['pen', 1, 'eou'], ['van', 1, 'aou']], 3: [['cup', 2, 'pnt'], ['bus', 2, 'sgn'], ['map', 0, 'mct'], ['hat', 0, 'hbm'], ['pen', 2, 'ntg'], ['van', 0, 'vmc'], ['bag', 2, 'gtn']] };
  const LAST = { tub: { 1: ['bed', 'map', 'pen'], 2: ['cup', 'bus', 'bug'] }, bed: { 1: ['tub', 'map', 'pin'], 2: ['pen', 'bag', 'bug'] }, pot: { 1: ['bed', 'bus', 'can'], 2: ['mop', 'pin', 'pen'] } };

  const T = {
    q1: 'Vỏ sò đọc mật mã đó! Con ghép lại, tới đúng hình nhé.', q1r: 'Vỏ sò đọc mật mã đó! Con ghép lại, tới đúng chữ nhé.', joke: 'Ơ, bác lỡ khoá tờ mật mã trong thùng nào rồi!',
    q2: 'Con đứng trước thùng nào, cẩu chạy tới thùng đó.', q2b: 'Vỏ sò gọi thùng nào, con cẩu thùng đó nhé.', at: 'Cẩu đang ở thùng', ducks: 'Quạc quạc! Sao toàn vịt cao su thế này?', q3: 'Thùng nhỏ trên đầu con cũng biết kêu. Con mang tới đúng hình nhé.', q3r: 'Thùng nhỏ trên đầu con cũng biết kêu. Con mang tới đúng chữ nhé.',
    miss: 'Thùng to nhất bị rơi mất một vỏ sò rồi!', go: 'Con giao thùng nhỏ ra Bãi Biển, rồi xin vỏ sò nhé.', q4: 'Vỏ sò đọc tên bạn nhận hàng. Con tới chỗ bạn ấy nhé.', q4r: 'Vỏ sò đọc tên bạn nhận hàng. Con tìm lều ghi tên đó nhé.', wear: 'Ha ha! Bạn ấy đội luôn lên đầu kìa!', give: 'Bạn tặng con vỏ sò vàng! Mình mang về bến nhé.',
    q5: 'Vỏ sò vàng chưa biết kêu. Nó thiếu âm nào nhỉ?', q5r: 'Con nhìn hình trên thùng, rồi tìm âm còn thiếu nhé.', word: 'Từ này là', nest: 'Ủa, trong thùng lại có một cái thùng nữa!', q6: 'Thùng cuối cùng! Con giẫm lên từng vỏ sò để nghe nhé.', q6b: 'Rồi con chọn hình đúng, và đi vào ô dấu tích.', q6r: 'Rồi con chọn chữ đúng, và đi vào ô dấu tích.', none: 'Con chưa chọn gì cả.',
    paper: 'A, tờ mật mã đây rồi! Mở hết thùng mới thấy, hì hì!', tub: 'Còn tàu mới của bác là một cái bồn tắm!', bed: 'Còn tàu mới của bác là một cái giường!', pot: 'Còn tàu mới của bác là một cái nồi!', sail: 'Tu tu! Tàu mới ra khơi rồi!',
    your: 'Hình con chọn là', yourW: 'Chữ con chọn đọc là', pal: 'Bạn này là', tent: 'Lều này ghi là', dif0: 'Âm đầu của nó là', dif1: 'Âm giữa của nó là', dif2: 'Âm cuối của nó là', but: 'Còn vỏ sò kêu âm', slow: 'Mình ghép thật chậm nhé.', is: 'Ghép lại là', let: 'Con chọn âm', need: 'Vỏ sò vàng cần âm',
  };

  async function steps(m, lv) {
    const B = C.blocks.port, E = C.blocks.beach, X = B.x, Z = B.z, P = C.player, L1 = lv === 1, read = lv === 3, cap = m.npc('nport'), quiet = p => { p.catch(() => { }); };
    m.clean(() => { if (cap) cap.hidden = false; });
    const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2, dist: 13, pitch: .3, ...s }); try { return await f(); } finally { m.freeze(false); m.shot(null); } };

    // ---- chọn sẵn từ cho cả nhiệm vụ, để không thùng nào trùng đồ
    const used = new Set(), ves = one(Object.keys(LAST));
    const far = n => { for (let k = 0; k < 400; k++) { const l = any(EASY, n); if (!used.has(l[0]) && new Set(l.map(x => x[0])).size === n && new Set(l.map(x => x[1])).size === n) return l; } return any(EASY, n); };
    const near = () => { const l = G.shuffle(TRIO.flatMap(t => t.map(w => [w, ...t.filter(x => x !== w)]))); return l.find(t => !used.has(t[0])) || l[0]; };
    const take = l => { used.add(l[0]); return l; }, setC = L1 ? far(3) : one(TRIO); setC.forEach(w => used.add(w));
    const setA = take(L1 ? far(3) : near()), setB = take(L1 ? far(3) : near()); if (read) setB.push(...any(EASY.filter(w => !setB.includes(w)), 2));
    const wear = one(['pan', 'cup', 'can', 'bag'].filter(w => !used.has(w))) || 'pan'; used.add(wear); const lack = L1 ? null : one(MISS[lv].filter(x => !used.has(x[0]))) || one(MISS[lv]); if (lack) used.add(lack[0]);

    // ---- thùng khoá: ba vỏ sò trên mặt thùng, vỏ nào kêu thì vỏ đó phồng lên
    const locker = (x, y, z, s, c, o = {}) => {
      const r = m.prop(crateBox(c), x, y, z, { s, sr: 1.7 * s, shadow: o.shadow }); r.s = s;
      r.sh = HUE.map((h, i) => { const g = mesh(p => shell(p, o.gold === i ? GOLD : h, .8)); g.position.set((i - 1) * .9, .84, 1.24); if (o.gone === i) g.visible = false; r.g.add(g); return g; }); return r;
    };
    const beat = (g, k = .55, ms = 420) => { const s0 = g.userData.s0 || (g.userData.s0 = g.scale.x); quiet(m.tween(ms, u => { g.scale.setScalar(s0 * (1 + Math.sin(u * PI) * k)); })); };
    // đọc mật mã; skip: vỏ sò chưa biết kêu
    const code = async (w, r, o = {}) => { for (let i = 0; i < 3; i++) { if (r) beat(r.sh[i]); else if (P.held) beat(P.held, .16); if (o.skip === i) { G.sfx('pop'); await m.nap(500); } else await m.say(S(w[i]), 'so'); await m.nap(o.gap == null ? 200 : o.gap); } };
    const diff = (a, b) => [0, 1, 2].find(i => a[i] !== b[i]);
    const why = async (got, w, lead) => { const i = diff(got, w); await m.say([lead, EN(got)]); await m.say([T['dif' + i], S(got[i]), T.but, S(w[i])]); };
    const slow = async (w, r) => { await m.say(T.slow); await code(w, r, { gap: 60 }); await m.say([T.is, EN(w)]); };

    // ---- mở thùng: bốn vách bung ra, đồ thật nhảy lên giữa sao
    const stash = [], SLOT = [-9.4, -7, -4.6, 9.4, 7, 4.6], store = it => { const x = X + SLOT[stash.length % 6]; stash.push(it); return it.move(x, 0, Z - 1, 700, 2.5); };
    const burst = (x, y, z, c, s) => { const V = [[-2.6, 0, .4], [2.6, 0, .4], [0, 3.4, -2]].map(([dx, dy, dz], i) => { const q = m.prop(p => p.box(0, 0, 0, i < 2 ? .2 : 3.2, i < 2 ? 2.1 : .2, 2, i < 2 ? c : '#7a5236'), x + (i < 2 ? Math.sign(dx) * 1.5 * s : 0), y + (i < 2 ? 0 : 2 * s), z, { s, shadow: false }), g = q.g; quiet(m.tween(620, u => { g.rotation.z = i < 2 ? -Math.sign(dx) * u * 1.4 : 0; g.rotation.x = i === 2 ? -u * 2.4 : 0; })); quiet(q.move(x + dx * s, i < 2 ? 0 : dy, z + dz * s, 650, 1).then(() => m.nap(350)).then(() => q.remove())); return q; });
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, q = m.prop(p => p.ball(0, 0, 0, .17, [YEL, '#ff8fb4', '#6cc6f5'][i % 3], { seg: 6, flat: 1 }), x, y + 1.2, z + .5, { shadow: false }); quiet(q.move(x + Math.cos(a) * 3 * s, y + .8 + Math.sin(a) * 2.2 * s, z + .8, 700, .8).then(() => q.remove())); } return V; };
    const open = async (r, w, c, o = {}) => {
      const x = r.g.position.x, z = r.g.position.z, y = Math.max(0, r.g.position.y - .14), s = r.s; r.remove(); G.sfx('star'); burst(x, y, z, c, s); const k = o.s || 1.25;
      const it = m.prop(p => W[w][1](p), x, y, z, { sr: 1.1 }), l = m.label(`<div class="CT-c item">${txt(w, 64)}</div>`, () => ({ x: it.g.position.x, y: it.g.position.y + (o.top || 2.2) * k + .3, z }), { far: 300, ref: 19, max: 1.1 });
      quiet(m.tween(800, u => { it.g.scale.setScalar(.15 + u * (k - .15)); it.g.rotation.y = (1 - u) * -5; })); await it.move(x, 0, z + (o.dz == null ? .9 : o.dz), 800, 1.8); await m.say(EN(w), 'so'); it.word = l; return it;
    };

    // ---- giàn cẩu của bác: móc chạy theo chỗ con đứng
    const RZ = Z + .4, rig = m.prop(p => { for (const s of [-1, 1]) { p.box(s * 11.6, 0, 0, .5, 9.3, .5, YEL); p.box(s * 11.6, 0, 0, 1.3, .3, 1.6, '#5b6b86'); for (const y of [1.4, 3, 4.6]) p.box(s * 11.6, y, 0, .54, .5, .54, INK); } p.box(0, 9, 0, 24, .5, .6, YEL); for (let i = 0; i < 12; i++) p.box(-10.6 + i * 1.93, 9.02, .32, .8, .4, .03, INK, { flat: 1, rz: 0 }); }, X, 0, RZ, { shadow: false });
    const trol = m.prop(p => { p.soft(0, -.4, 0, 1.5, .5, 1.1, RED, { b: .12 }); }, X, 9, RZ, { shadow: false }), rope = m.prop(p => p.box(0, 0, 0, .1, 1, .1, INK), X, 0, RZ, { shadow: false }), hook = m.prop(p => { p.soft(0, .1, 0, 2, .3, .7, '#5b6b86', { b: .08 }); p.ring(0, .55, 0, .3, .1, YEL, { seg: 12 }); }, X, 0, RZ, { shadow: false });
    const H = { x: X, y: 6, tx: null, load: null }, hookOff = tick(t => { if (H.tx != null) H.x += (H.tx - H.x) * .16; trol.g.position.x = rope.g.position.x = hook.g.position.x = H.x; hook.g.position.y = H.y; rope.g.position.y = H.y + .8; rope.g.scale.y = Math.max(.1, 8.6 - H.y - .8); if (H.load) { const g = H.load.g; g.position.set(H.x, H.y - 2.25 * H.load.s, RZ); g.rotation.z = Math.sin(t * 1.7) * .035; } });
    const hookTo = (x, y, ms = 800) => { H.tx = null; const a = H.x, b = H.y; return m.tween(ms, u => { H.x = a + (x - a) * u; H.y = b + (y - b) * u; }); };

    // ================= 1. thùng treo trên cẩu: ba vỏ sò kêu, chọn đúng hình (mức 3: đúng chữ)
    const c1 = one(CW), K1 = locker(X, 5.55, RZ, 1.1, c1, { shadow: false }); H.load = K1; H.y = 8;
    {
      const w = setA[0]; await m.choose({ key: 'mo-' + w, label: `Nghe ${[...w].join('-')}, tìm ${w}`, panel: true, options: setA.map(x => ({ ok: x === w, w: x, y: 2.5, html: read ? txt(x) : pic(x) })), ask: async again => { await code(w, K1); await m.say(read ? T.q1r : T.q1); }, explain: async o => { await why(o.w, w, read ? T.yourW : T.your); await code(w, K1); }, brief: () => slow(w, K1) });
      await scene({ x: X, z: RZ + 1, y: 2.3, dist: 12.5 }, async () => { quiet(m.walk(X - 6, Z + 7)); await hookTo(X, 2.9); H.load = null; quiet(hookTo(X, 7.2, 500)); const it = await open(K1, w, c1); await m.say(T.joke); it.word.remove(); await store(it); });
    }

    // ================= 2. lái cẩu: ba thùng in hình (mức 3: năm thùng in chữ), nhấc đúng thùng vỏ sò gọi
    {
      const w = setB[0], row = G.shuffle(setB), n = row.length, gap = n > 4 ? 4.3 : 5, xs = row.map((_, i) => (i - (n - 1) / 2) * gap), cs = G.shuffle(CW), BH = 2.4, bench = m.prop(p => { p.box(0, 0, 0, n * gap, BH - .2, 1.9, '#5b6b86'); p.box(0, BH - .2, 0, n * gap + .3, .2, 2.2, YEL); for (let i = 0; i < n * 3; i++) p.box((i - (n * 3 - 1) / 2) * gap / 3, .7, .96, .5, .8, .04, YEL, { flat: 1 }); }, X, 0, RZ, { shadow: false }), cr = row.map((_, i) => locker(X + xs[i], BH, RZ, .85, cs[i])); let sel = null, pads = [];
      const pick = i => { sel = i; if (i == null) H.tx = X; else { H.tx = X + xs[i]; } H.y = 5.7; pads.forEach((s, k) => { s.card.style.background = k === i ? '#fff2a8' : ''; }); };
      await m.make({ key: 'cau-' + w, label: `Nghe ${[...w].join('-')}, cẩu thùng ${w}`, okAt: [8.7, 3], shot: { z: -2.2, y: 2, dist: 23.5, pitch: .58 },
        build: api => { pads = row.map((x, i) => api.pad(xs[i], -2.3, read ? txt(x, 60) : small(x), () => { pick(i); }, { y: 2, r: 1.6 })); },
        check: () => (sel != null && row[sel] === w) || { got: sel == null ? null : row[sel] }, reset: () => pick(null), wrong: () => pick(row.findIndex(x => x !== w)), solve: async fast => { pick(row.indexOf(w)); if (!fast) { await code(w, cr[sel]); await m.say(EN(w), 'so'); } },
        ask: async again => { if (!again) await m.say(T.q2); await m.say(T.q2b); await code(w, { sh: [0, 1, 2].map(i => ({ userData: { s0: 1 }, scale: { x: 1, setScalar: v => cr.forEach(c => c.sh[i].scale.setScalar(v)) } })) }); },
        explain: async r => { if (!r.got) return m.say(T.none); await why(r.got, w, T.at); await code(w); }, brief: async r => { if (r.got) await m.say([T.at, EN(r.got)]); await slow(w); } });
      const i = row.indexOf(w), K = cr[i], cx = X + xs[i];
      await scene({ x: X + xs[i] * .6, z: RZ + 1.8, y: 2.8, dist: 14.5 }, async () => {
        await hookTo(cx, 2.05 + BH, 400); H.load = K; await hookTo(cx, 6, 800); G.sfx('pop'); H.load = null; K.g.rotation.z = 0; const pour = Array.from({ length: 10 }, (_, k) => m.prop(duck, cx, 3, RZ + .4, { s: .75, sr: .4, ry: (k * 1.3) % 2 - 1 }));
        cr.forEach((c, k) => { if (k !== i && Math.abs(k - i) < 2) quiet(c.move(c.x + Math.sign(k - i) * .3, BH, c.z, 500, .5)); }); quiet(Promise.all(pour.map((d, k) => m.nap(k * 70).then(() => d.move(cx + ((k % 5) - 2) * 1.35 + (k > 4 ? .6 : 0), 0, RZ + (k > 4 ? 5 : 3.9), 650, 1.5 + k % 3)))));
        const it = await open(K, w, cs[i], { dz: 1.9 }); await m.say(T.ducks); it.word.remove(); stash.ducks = pour; cr.forEach(c => c !== K && c.remove()); bench.remove(); quiet(hookTo(X, 7.2, 500)); await Promise.all([store(it), ...pour.map((d, k) => d.move(X + (k % 2 ? 1 : -1) * (3.7 + (k >> 1) * 1.35), 0, Z + 1.2, 600, .8))]);
      });
    }
    hookOff(); [rig, trol, rope, hook].forEach(r => r.remove());

    // ================= 3. thùng nhỏ đội trên đầu biết kêu: mang tới đúng hình
    await m.sort({ key: (read ? 'chu-' : 'hinh-') + setC.join('-'), label: `Nghe âm, mang tới ${setC.join(', ')}`, bins: setC.map(w => ({ id: w, html: read ? txt(w) : pic(w) })), items: setC.map(w => ({ bin: w, build: q => q.at(0, .1, 0, 0, parcel, .62) })), ask: read ? T.q3r : T.q3, show: it => code(it.bin),
      explain: async (it, b) => { await why(b.id, it.bin, read ? T.yourW : T.your); await code(it.bin); }, brief: it => slow(it.bin), placed: async it => { m.carry(null); G.sfx('star'); const q = m.prop(p => W[it.bin][1](p), P.x, 2.6, P.z, { sr: 1 }); quiet(m.tween(700, u => { q.g.rotation.y = u * PI * 2; })); await Promise.all([store(q), m.say(EN(it.bin), 'so')]); } });

    // ================= thùng to nhất thiếu vỏ sò: đi giao hàng để xin
    const gi = lack ? lack[1] : 1, bc = '#e07a5f', BX = X, BZ = Z - .9, BY = 2.6, pod = m.prop(p => { p.box(0, 0, 0, 5.2, BY - .25, 3.2, '#5b6b86'); p.box(0, BY - .25, 0, 5.6, .25, 3.5, YEL); for (let i = 0; i < 5; i++) p.box(-2 + i, .5, 1.61, .45, .7, .04, YEL, { flat: 1 }); }, BX, 0, BZ, { shadow: false }); let big = locker(BX, 8, BZ, 1.55, bc, { gone: gi });
    await scene({ x: BX, z: BZ + 1, y: 3, dist: 15 }, async () => { await big.move(BX, BY, BZ, 500); G.sfx('pop'); await m.say(T.miss); });
    m.carry({ build: q => q.at(0, .1, 0, 0, parcel, .62) });

    // ================= 4. ra Bãi Biển: vỏ sò đọc tên bạn nhận hàng
    const ps = one(PALS[L1 ? 0 : 1]), who = L1 ? one(ps) : one(ps.slice(0, 2)), spot = [[-7.4, 5], [0, 3], [7.4, 5]].map(([x, z]) => ({ x: E.x + x, z: E.z + z })), folk = G.shuffle(ps).map((k, i) => {
      const s = spot[i], r = m.prop(() => { }, s.x, 0, s.z - 1.7, { sr: 1.2 }), v = C.villager(PAL[k]); r.g.add(v.g); r.g.scale.setScalar(1.3); r.k = k; r.anim = 'idle'; r.at = s; const f = t => v.pose(r.anim, t + i); C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); if (read) { r.g.visible = false; r.tent = m.prop(tent(['#ff8fb4', '#6cc6f5', '#ffb04d'][i]), s.x, 0, s.z - 2, { shadow: false }); } return r;
    });
    await m.go({ x: E.x + 3.6, z: E.z + 10.4 }, { say: T.go, icon: '🏖️' });
    const F = folk.find(r => r.k === who), view = { x: E.x, z: E.z + 3.6, y: 2, yaw: 0, dist: 20.5, pitch: .4 };
    await m.choose({ key: (read ? 'leu-' : 'ban-') + who, label: `Nghe ${[...who].join('-')}, giao cho ${who}`, options: folk.map((r, i) => ({ ok: r.k === who, k: r.k, at: r.at, y: 2.5, html: read ? txt(r.k, 70) : '', color: HUE[i] })), ask: async again => { m.shot(view); await m.say(read ? T.q4r : T.q4); await code(who); },
      explain: async o => { await why(o.k, who, read ? T.tent : T.pal); await code(who); }, brief: () => slow(who) });
    await scene({ x: F.at.x, z: F.at.z, y: 2.6, dist: 12 }, async () => {
      m.carry(null); if (F.tent) { quiet(F.tent.move(F.at.x, 0, F.at.z - 4.6, 500)); F.g.visible = true; await F.move(F.at.x, 0, F.at.z - 1.2, 500, 1.4); } quiet(m.walk(F.at.x + 3.2, F.at.z + 1.8));
      F.anim = 'cheer'; await m.say(EN(who), 'so'); F.anim = 'idle'; G.sfx('star'); const it = m.prop(p => W[wear][1](p), P.x, 2.6, P.z, { shadow: false }), top = 3.35 + (who === 'hen' ? .25 : 0);
      if (wear === 'pan') quiet(m.tween(800, u => { it.g.rotation.x = u * -.9; })); await it.move(F.g.position.x, top - (wear === 'pan' ? .7 : .1), F.g.position.z + (wear === 'pan' ? .7 : 0), 800, 1.6);
      G.sfx('pop'); F.anim = 'cheer'; const sway = tick(t => { it.g.position.y = it.y0 + (F.anim === 'cheer' ? Math.abs(Math.sin((t + folk.indexOf(F)) * 6)) * .58 : 0); }); void sway; await m.say(T.wear);
      const g = m.prop(p => shell(p, GOLD, 1.5), F.g.position.x + 1.4, 1, F.g.position.z + .6, { shadow: false }); quiet(m.tween(900, u => { g.g.rotation.y = u * PI * 2; })); await g.move(P.x, 2.8, P.z, 900, 1.6); g.remove(); m.carry({ build: p => shell(p, GOLD, 1.3) });
    });
    await m.go('port', { say: T.give, icon: '⚓' }); while (P.frozen) m.freeze(false);

    // ---- gắn vỏ sò vàng lên thùng
    const fit = async (r, i) => { await m.walk(X + 4.6, Z + 7); m.carry(null); const g = m.prop(p => shell(p, GOLD, .8 * 1.55), P.x, 2.6, P.z, { shadow: false }); await g.move(BX + (i - 1) * .9 * 1.55, BY + .84 * 1.55, BZ + 1.24 * 1.55, 800, 2); g.remove(); r.remove(); G.sfx('correct'); return locker(BX, BY, BZ, 1.55, bc, { gold: i }); };
    await scene({ x: BX, z: BZ + 2, y: 3, dist: 15 }, async () => { big = await fit(big, gi); beat(big.sh[gi], .9, 600); await m.nap(500); });

    // ================= 5. (mức 2, 3) vỏ sò vàng chưa biết kêu: tìm âm còn thiếu
    if (lack) {
      const [w, i, ls] = lack, tag = m.label(`<div class="CT-c item">${small(w)}</div>`, { x: BX, y: BY + 3.9, z: BZ }, { far: 300, ref: 22, max: 1 });
      await m.choose({ key: `thieu-${w}-${i}`, label: `Tìm âm thiếu: ${[...w].map((c, k) => (k === i ? '?' : c)).join('-')} (${w})`, panel: true, gap: 6.8, shot: { y: 3.4, z: Z + 5.2, pitch: .6, dist: 25 }, options: [...ls].map(l => ({ ok: l === w[i], l, y: 2, html: l })), ask: async again => { await m.say(read ? T.q5r : T.q5); await code(w, big, { skip: i }); if (!read) await m.say([T.word, EN(w)]); },
        explain: async o => { await m.say([T.let, S(o.l), T.word, EN(w)]); await code(w, big, { skip: i }); }, brief: async () => { await slow(w, big); await m.say([T.need, S(w[i])]); } }); tag.remove();
      await scene({ x: BX, z: BZ + 1.6, y: 3, dist: 15 }, async () => { const it = await open(big, w, bc, { dz: 3.4, s: 1.35 }); it.word.remove(); await store(it); big = locker(BX, BY, BZ, .5, '#8f7bd6', { gold: 1 }); G.sfx('pop'); quiet(big.move(BX, BY, BZ + .1, 700, 2)); await m.tween(700, u => { big.s = .5 + u * .75; big.g.scale.setScalar(big.s); }); await m.say(T.nest); });
    }

    // ================= 6. thùng cuối: tự giẫm lên vỏ sò để nghe, rồi chọn hình
    {
      const w = ves, opt = G.shuffle([w, ...any(LAST[w][L1 ? 1 : 2], 2)]); let sel = null, pads = []; const pick = i => { sel = i; pads.forEach((s, k) => { s.card.style.background = k === i ? '#d9ffc9' : ''; s.card.style.transform = k === i ? 'scale(1.12)' : ''; }); };
      await m.make({ key: 'cuoi-' + w, label: `Tự nghe ${[...w].join('-')}, chọn ${w}`, okAt: [9, 2.8], shot: { z: -1.4, y: 1.4, dist: 23.5, pitch: .6 },
        build: api => { [0, 1, 2].forEach(i => { let s; s = api.pad((i - 1) * 4.8, -4.7, '', async () => { beat(big.sh[i]); beat(s.pad.g, .2); await m.say(S(w[i]), 'so'); }, { r: 1.6, color: ['#ffd3e0', '#fff0b8', '#cdeaff'][i], build: p => p.at(0, .3, -.1, 0, () => shell(p, i === 1 ? GOLD : HUE[i], 1.25)) }); }); pads = opt.map((x, i) => api.pad((i - 1) * 5.2, 2.1, read ? txt(x, 60) : small(x), () => pick(i), { y: .4, r: 1.6 })); },
        check: () => (sel != null && opt[sel] === w) || { got: sel == null ? null : opt[sel] }, reset: () => pick(null), wrong: () => pick(opt.findIndex(x => x !== w)), solve: async fast => { if (!fast) { await code(w, big); await m.say([T.is, EN(w)]); } pick(opt.indexOf(w)); },
        ask: [T.q6, read ? T.q6r : T.q6b], explain: async r => { if (!r.got) return m.say(T.none); await why(r.got, w, read ? T.yourW : T.your); await code(w, big); }, brief: async r => { if (!r.got) await m.say(T.none); await slow(w, big); } });
    }

    // ================= kết: tàu mới hoá ra là…
    m.freeze(true); quiet(m.walk(X + 6.6, Z + 9.6)); C.pal.spot = { x: X - 6.6, z: Z + 9.6 }; const vz = Z + 4.6, fin = { x: X, z: vz, y: 2.2, yaw: 0, dist: 17.5, pitch: .33 }; m.shot({ ...fin, z: Z + 2, dist: 14 });
    const g0 = big.g; await m.tween(900, u => { g0.rotation.z = Math.sin(u * 34) * .07; }); g0.rotation.z = 0; quiet(pod.move(BX, -2.6, BZ, 500)); const ship = await open(big, ves, '#8f7bd6', { s: 2.1, top: ves === 'pot' ? 1.3 : 1.8, dz: 1.4 });
    const paper = m.prop(p => { p.box(0, 0, 0, 1.1, 1.4, .05, '#ffffff'); for (let i = 0; i < 3; i++) p.at((i - 1) * .32, .85, .05, 0, () => shell(p, HUE[i], .28, false)); for (const y of [.25, .5]) p.box(0, y, .04, .75, .08, .03, '#9aa3b5', { flat: 1 }); }, X, 3, Z + 2.4, { s: 1.2, shadow: false }); quiet(m.tween(1000, u => { paper.g.rotation.z = Math.sin(u * 9) * .35; })); await paper.move(X - 4.2, .9, Z + 5.4, 1000, 2.2); await m.say(T.paper); ship.word.remove(); await m.say(T[ves]);
    // nước tràn vào sân, bác Vịt nhảy lên tàu, vịt cao su và đồ đạc bơi theo
    if (cap) cap.hidden = true; const pool = m.prop(p => { p.ball(0, .02, 0, 9.6, '#f3e2bd', { sy: .005, sz: .4, seg: 30, flat: 1 }); p.ball(0, .05, 0, 9.1, '#46bdea', { sy: .005, sz: .38, seg: 30, flat: 1 }); for (let i = 0; i < 9; i++) p.box(-7 + i * 1.75, .1, (i * 37 % 10 / 10 - .5) * 5, 1.1, .02, .12, '#c9f0ff', { flat: 1 }); }, X, 0, vz, { shadow: false });
    m.shot(fin); paper.remove(); G.sfx('star'); const deck = { tub: [.85, 0], bed: [.98, .2], pot: [.82, 0] }[ves], sit = { anim: 'cheer' }, v = C.villager(cap ? cap.def.look : { kind: 'duck' }), hold = m.prop(() => { }, cap ? cap.x : X + 13, 0, cap ? cap.z : Z + 4, { shadow: false }); hold.g.add(v.g);
    const flag = m.prop(p => { p.cyl(0, 0, 0, .09, 4.2, CREAM, { seg: 8 }); p.part(.08, 3, 0, q => { q.roof(.62, 0, 0, 1.1, 1.3, .06, RED, { rz: -PI / 2 }); }, (g, t) => { g.rotation.y = Math.sin(t * 4) * .3; }); }, X - 2.1, 6, vz - .6, { shadow: false }), foam = m.prop(p => { for (let k = 0; k < 6; k++) p.part(-2.2 + k * .9, 2.6, .4, q => { q.ball(0, 0, 0, .22 + (k % 3) * .07, '#ffffff', { seg: 9, flat: 1 }); q.ball(-.06, .08, .16, .06, '#8fe0ff', { seg: 6, flat: 1 }); }, (g, t) => { const u = (t * .35 + k * .17) % 1; g.position.y = 2.6 + u * 3.6; g.position.x = -2.2 + k * .9 + Math.sin(t * 2 + k) * .3; g.scale.setScalar(Math.sin(u * PI)); }); }, X, 0, vz, { shadow: false });
    const seats = [[-6.8, .9], [6.7, .9], [-5, -1.7], [5, -1.7], [-3.4, 2.4], [3.4, 2.4]], swim = [], ds = stash.ducks || []; await Promise.all([m.tween(900, u => pool.g.scale.setScalar(.05 + .95 * u)), ship.move(X, .1, vz, 900, 1.5), hold.move(X + deck[1] * 2, deck[0] * 2.1, vz, 1100, 3), flag.move(X - 2.1, .9, vz - .6, 1000),
      ...stash.map((it, i) => ((a => m.tween(700, u => it.g.scale.setScalar(a + (.85 - a) * u)))(it.g.scale.x)).then(() => it.move(X + seats[i % 6][0], .1, vz + seats[i % 6][1], 800, 2)).then(() => swim.push(it))), ...ds.map((d, i) => { const a = i / ds.length * PI * 2 + .3; return m.nap(200 + i * 60).then(() => d.move(X + Math.cos(a) * (i % 2 ? 7.9 : 5.4), .1, vz + Math.sin(a) * (i % 2 ? 2.5 : 2.2), 800, 2.2)).then(() => swim.push(d)); })]);
    G.sfx('win'); tick(t => { v.pose(sit.anim, t); const b = Math.sin(t * 1.9), r = Math.sin(t * 1.5) * .05; ship.g.position.y = .24 + b * .1; ship.g.rotation.z = r; flag.g.position.y = 1.04 + b * .1; hold.g.position.y = deck[0] * 2.1 + .14 + b * .1; swim.forEach((s, i) => { s.g.position.y = .2 + Math.sin(t * 2.2 + i) * .1; s.g.rotation.z = Math.sin(t * 1.8 + i) * .1; }); });
    G.burst(innerWidth / 2, innerHeight * .4); quiet(m.play('cheer', 1800)); await m.say(T.sail); await m.nap(900);
  }

  const lines = () => [...new Set([...Object.values(T), ...Object.values(SND).map(EN), ...Object.keys(W).map(EN), ...Object.keys(PAL).map(EN)])];
  C.mission({ id: 'khobaukey', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Con tàu nằm trong thùng', icon: '📦', giver: 'nport', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, tàu mới của bác tới rồi, mà nằm trong mấy cái thùng!`, 'Thùng nào cũng khoá. Con làm thợ mở khoá giúp bác nhé?'], end: 'Cám ơn thợ mở khoá! Đây là con tàu vui nhất của bác!', steps, lines });
})();

