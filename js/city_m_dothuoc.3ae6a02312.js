// Nhiệm vụ của Bum "Thợ đo và sợi dây biết vẫy": đo ván bằng khối, đọc dây trên thước, so cột với tường, chọn ván bắc cầu, xây nhà vừa cho Cún Dài.
// Bất ngờ: một sợi dây tự vẫy (là cái đuôi!), rồi hai bạn cún hai đầu bụi cây hoá ra chỉ là MỘT bạn, dài ơi là dài.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', U = .9, cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- kho số
  const VAN = { 1: [3, 4, 5], 2: [6, 7, 8, 9], 3: [[5, 3], [6, 4], [7, 4], [7, 5], [8, 5], [9, 6]] };        // mức 3: [dài mấy khối ngắn, dùng đúng mấy khối]
  const DAY = { 1: [3, 4, 5], 2: [5, 6, 7], 3: [3, 4, 5] }, TUONG = { 1: [4, 5], 2: [5, 6, 7], 3: [6, 7, 8] }, MUONG = { 1: [3, 4], 2: [4, 5], 3: [5, 6] };
  const EM = { 2: [[2, 4, 6], [3, 4, 6], [2, 3, 5], [3, 5, 6]], 3: [[2, 4, 5], [3, 4, 6], [2, 3, 5], [3, 5, 6]] }, NHA = { 1: [5, 6], 2: [8, 9], 3: [7, 8] };

  // ---------- câu nói
  const S = {
    dat: n => (n ? `Con đặt ${N[n]} khối.` : 'Con chưa đặt khối nào.'), dung: k => `Con đo ván bằng đúng ${N[k]} khối nhé.`, dai2: b => `Con dùng ${N[b]} khối dài trước nhé.`, van: n => `Tấm ván dài ${N[n]} khối.`,
    nhat1: n => `Con nhặt hết các dây dài ${N[n]} khối nhé.`, nhat2: n => `Con nhặt hết các dây dài ${N[n]} ô nhé.`, day1: n => `Dây này dài ${N[n]} khối.`, day2: n => `Dây này dài ${N[n]} ô.`, tu: (a, b) => `Từ số ${N[a]} tới số ${N[b]} là ${N[b - a]} ô.`,
    tuong: n => `Bức tường cao ${N[n]} khối.`, cot: n => `Cột này cao ${N[n]} khối.`, cot3: (a, b) => `Cột này có ${N[a]} khối, chồng thêm ${N[b]} khối.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`,
    muong: n => `Con mương rộng ${N[n]} khối.`, vm: (a, w) => `Ván dài ${N[a]} khối, mà mương rộng ${N[w]} khối.`, viDai: (a, w) => `Con biết vì ${N[a]} khối dài hơn ${N[w]} khối.`, gac: w => `${cap(N[w])} khối mương thêm hai khối gác là ${N[w + 2]}.`,
    em: n => `Em này dài ${N[n]} ô.`, cun: n => `Bạn Cún dài ${N[n]} khối.`, cunNha: (n, h) => `Cún dài ${N[n]} khối, mà nhà mới có ${N[h]} khối.`, lay: n => `Con lấy ${N[n]} khối.`, nha: n => `Nhà phải dài đúng ${N[n]} khối.`,
  };
  const T = {
    viec: 'Hôm nay con làm thợ đo với chị nhé!', xep: 'Con xếp khối cho dài bằng tấm ván nhé.', thua: 'Đầu ván vẫn còn thừa ra kìa con.', qua: 'Khối dài quá, lòi ra khỏi ván rồi.', sokhoi: 'Dài vừa rồi, mà chưa đúng số khối.', haiMot: 'Một khối dài bằng hai khối ngắn.',
    haiDau: 'Con nhớ nhìn cả hai đầu dây nhé.', vay: 'Ơ kìa! Sợi dây biết vẫy! Là cái đuôi!', aiThe: 'Đuôi của ai thế nhỉ? Con ra xem nhé.',
    so1: 'Con xem mỗi cột thấp hơn hay cao hơn tường nhé.', so: 'Con xem mỗi cột thấp hơn, cao bằng hay cao hơn nhé.', lt: 'Vậy là cột thấp hơn tường.', eq: 'Vậy là cột cao bằng tường.', gt: 'Vậy là cột cao hơn tường.', tuongOk: 'Con đo khéo quá! Mình chở ván đi thôi.',
    xe: 'Con lên xe tải nhé.', di: 'Có bạn ở công viên đang cần một cây cầu.', gau: 'Gâu gâu! Mình muốn qua mương mà không có cầu!', hai: 'Ơ, có hai bạn cún à? Con tới gần xem nào.',
    bac: 'Con chọn tấm ván bắc qua được mương nhé.', gacQ: 'Mỗi đầu ván phải gác lên bờ một khối.', bac2: 'Con chọn ván dài vừa đúng nhé.', bac3: 'Con chọn hai ván nối lại vừa đúng nhé.', tom: 'Ván ngắn quá, rơi tõm xuống nước rồi!', dai: 'Con chọn ván dài hơn mương nhé.',
    khongGac: 'Không còn chỗ nào để gác lên bờ.', motBen: 'Ván chỉ gác được một bên bờ thôi.', vuong: 'Ván thừa ra một khối, vướng mất lối đi.',
    motBan: 'Ha ha! Chỉ có một bạn thôi! Dài ơi là dài!', em: 'Em ngắn nhất leo lên lưng trước, dài nhất sau cùng nhé.', con: 'Vẫn còn một em ngắn hơn.',
    sang: 'Con đi qua cầu, sang nhà Cún chơi nhé.', chuaNha: 'Gâu! Mình chưa có nhà để ngủ.', mong: 'Gâu! Nhà ngắn quá, mông mình lòi ra ngoài rồi!', lay1: 'Con lấy số khối dài bằng Cún để xây nhà nhé.', lay2: 'Con lấy thêm khối cho nhà dài bằng Cún nhé.', lay3: 'Con xây nhà dài hơn Cún hai khối để vẫy đuôi nhé.',
    ngan: 'Nhà vẫn còn ngắn quá.', nhaDai: 'Nhà dài quá mất rồi.', vua: 'Vừa khít! Mình thích nhà mới lắm!', len: 'Bây giờ mình làm xe buýt! Con leo lên lưng nhé!', buyt: 'Bíp bíp, gâu gâu! Xe buýt dài nhất phố đây!',
  };
  const story = h => [`${h} ơi, chị cần một người đo thật giỏi.`, T.viec], end = 'Cám ơn thợ đo tí hon! Cầu vừa, nhà vừa, ai cũng vui.';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const txt = (x, y, s, t, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${c}">${t}</text>`;
  const ROPE = ['#ff7a6b', '#4db8f5', '#8b62dd', '#3fae6a', '#ff9f43', '#e85a9b', '#2f8fa8'];
  const rope = (x1, x2, y, c) => `<path d="M${x1} ${y}H${x2}" stroke="${INK}" stroke-width="19" stroke-linecap="butt"/><path d="M${x1 + 3} ${y}H${x2 - 3}" stroke="${c}" stroke-width="12"/><path d="M${x1 + 9} ${y}H${x2 - 5}" stroke="#ffffff" stroke-opacity=".55" stroke-width="12" stroke-dasharray="4 9"/>`;
  // dây nằm trên thước, từ vạch a tới vạch b; hai đầu có nét gióng xuống vạch
  const ruler = (max, a, b, c, px) => { const k = 28, x = i => 18 + i * k, w = 36 + max * k; return svg(w, 96, px, `<rect x="3" y="36" width="${w - 6}" height="57" rx="8" fill="#ffe27a" ${st}/>` + range(0, max).map(i => `<path d="M${x(i)} 38V${i === a || i === b ? 56 : 50}" ${st}/>${txt(x(i), 85, 31, i, i === a || i === b ? '#d0362b' : INK)}`).join('') + [a, b].map(i => `<path d="M${x(i)} 12V38" stroke="${INK}" stroke-width="3" stroke-dasharray="4 5"/>`).join('') + rope(x(a), x(b), 18, c)); };
  // dây nằm trên một hàng khối vuông (mức 1)
  const cubes = (max, n, c, px) => { const k = 34, w = 12 + max * k; return svg(w, 74, px, range(0, max - 1).map(i => `<rect x="${6 + i * k}" y="35" width="${k}" height="34" rx="5" fill="${i < n ? (i % 2 ? '#ffd97a' : '#8fd3ff') : '#f1ebe0'}" ${st}/>`).join('') + rope(6, 6 + n * k, 18, c)); };
  // cột đứng: chồng khối; seg = [số khối, màu…]
  const pole = (list, px = 74, nums = false) => { const k = 24, n = list.reduce((a, b) => a + b, 0), H = 10 + n * k; let y = H - 5, s = ''; list.forEach((c, j) => { const y1 = y; for (let i = 0; i < c; i++) { y -= k; s += `<rect x="6" y="${y}" width="46" height="${k}" rx="4" fill="${j ? (i % 2 ? '#ffb2a6' : '#ff8f7d') : (i % 2 ? '#ffe08a' : '#ffc94d')}" ${st}/>`; } if (nums) s += txt(74, (y1 + y) / 2 + 12, 34, c); }); const w = nums ? 94 : 58; return svg(w, H, Math.round(w * Math.min(1, 150 / H)), s); };
  const wallPic = k => { const h = { lt: 48, eq: 84, gt: 118 }[k], c = { lt: '#8fd3ff', eq: '#b7ec9c', gt: '#ffb98a' }[k]; return svg(130, 132, 124, `<path d="M4 128H126" ${st}/>` + range(0, 3).map(i => `<rect x="10" y="${44 + i * 21}" width="62" height="21" fill="#e98b6d" ${st}/><path d="M${i % 2 ? 31 : 45} ${44 + i * 21}v21" ${st}/>`).join('') + `<path d="M8 44H122" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/><rect x="86" y="${128 - h}" width="26" height="${h}" rx="4" fill="${c}" ${st}/>`); };
  const kb = (n, c) => svg(16 + n * 36, 46, 16 + n * 36, `<rect x="5" y="6" width="${n * 36 + 6}" height="34" rx="8" fill="${c}" ${st}/>`), num = (n, s = 72) => `<span style="font-size:${s}px">${n}</span>`;

  // ---------- vật trong cảnh
  const FUR = '#dc8b45', EAR = '#8f5128', CRM = '#fff0d2', WOOL = [['#ff6f61', '#ffe2a8'], ['#5fb8f3', '#fff6df'], ['#ff9ec4', '#fff6df'], ['#7bcf6a', '#fff6df']];
  const lieX = { rz: PI / 2, seg: 14 };
  // Cún Dài nhìn về phía tây (-x). Mỗi khúc áo len dài đúng một khối U
  const dHead = p => {
    p.ball(0, 0, 0, .56, FUR, { seg: 14, sy: .95 }); p.ball(-.5, -.14, 0, .32, CRM, { seg: 10, sx: 1, sy: .8, sz: .95 }); p.ball(-.72, -.13, 0, .27, CRM, { seg: 10, sy: .8 }); p.ball(-.94, -.02, 0, .15, INK, { seg: 8 }); p.box(-.72, -.33, 0, .3, .05, .3, '#a8434f');
    for (const s of [-1, 1]) { p.ball(-.42, .18, s * .26, .13, INK, { seg: 8 }); p.ball(-.52, .23, s * .3, .05, '#ffffff', { seg: 5 }); p.ball(.08, -.12, s * .56, .26, EAR, { seg: 9, sy: 1.9, sz: .45, rx: -s * .16 }); p.ball(-.36, -.1, s * .44, .1, '#ff9f8f', { seg: 6, sz: .5 }); }
    p.ball(-.1, .54, 0, .42, '#ffcb45', { seg: 12, sy: .62 }); p.cyl(-.1, .46, 0, .5, .07, '#ffcb45', { seg: 14 }); p.ball(-.46, .62, 0, .1, '#ffffff', { seg: 6 });
  };
  const dSeg = (c, r = .46) => p => { p.cyl(U / 2, 0, 0, r, U, c, lieX); p.cyl(U / 2, 0, 0, r + .035, .1, '#ffffff', lieX); };
  const dLegs = p => { for (const s of [-1, 1]) { p.cyl(0, -.62, s * .26, .15, .5, FUR, { seg: 8 }); p.ball(-.07, -.6, s * .27, .19, CRM, { seg: 8, sy: .65, sz: .9 }); } };
  const dTail = p => { for (let i = 0; i < 7; i++) p.ball(.1 + i * .17, .08 + i * i * .035, 0, .17 - i * .008, i > 4 ? CRM : FUR, { seg: 8 }); };
  const dogStill = (p, L, w, k = 1) => p.at(0, 0, 0, 0, q => { q.at(.7, 1.42, 0, .5, dHead); for (let i = 0; i < L; i++) { const c = WOOL[w][i % 2]; q.at((i + .5) * U, .78, 0, 0, dSeg(i ? c : FUR)); } q.ball(.12, .84, 0, .45, FUR, { seg: 10 }); q.ball(L * U - .06, .78, 0, .45, FUR, { seg: 10 }); q.at(.75, .7, 0, 0, dLegs); q.at(L * U - .45, .7, 0, 0, dLegs); q.at(L * U + .2, 1, 0, 0, dTail); }, k);
  const curl = w => p => { for (let i = 0; i < 9; i++) { const a = .5 + i * .6; p.ball(Math.cos(a) * .72, .55, Math.sin(a) * .72, .44, i === 8 ? FUR : WOOL[w][i % 2], { seg: 9 }); } p.at(.55, 1.05, .85, 1.2, dHead, .9); };
  const plank = (n, o = {}) => p => { const w = o.u || U, a = o.a || n; for (let i = 0; i < n; i++) p.soft((i - (n - 1) / 2) * w, 0, 0, w * .97, o.h || .22, o.d || 1.5, i < a ? (i % 2 ? '#e9b476' : '#c98a4b') : (i % 2 ? '#ffb2a6' : '#f0806e'), { b: .05 }); for (const s of [-1, 1]) p.box(0, -.04, s * (o.d || 1.5) * .3, n * w - .1, .06, .18, '#8a5a34'); };
  const cubeP = (c, w = 1.2, wide = 1) => p => { p.soft(0, 0, 0, w * wide * .95, .85, 1, c, { b: .12 }); for (let i = 0; i < wide; i++) p.cyl((i - (wide - 1) / 2) * w, .83, 0, .28, .13, c, { seg: 10 }); };
  const crates = p => { [[-.9, 0, 0, '#6db8f5'], [.9, 0, .1, '#7bcf6a'], [0, 1.5, 0, '#a98bf0']].forEach(([x, y, z, c]) => { p.soft(x, y, z, 1.7, 1.5, 1.5, c, { b: .06 }); for (const e of [.12, 1.14]) p.box(x, y + e, z + .77, 1.7, .2, .06, '#fff3dc', { flat: 1 }); p.box(x, y + .3, z + .76, .2, 1.1, .05, '#fff3dc', { rz: .55, flat: 1 }); }); };
  const post3 = (list, k = .62) => p => { let y = 0; list.forEach((c, j) => { for (let i = 0; i < c; i++) { p.soft(0, y, 0, .8, k * .97, .8, j ? (i % 2 ? '#ffb2a6' : '#ff8f7d') : (i % 2 ? '#ffe08a' : '#ffc94d'), { b: .06 }); y += k; } }); };
  const wall3 = (n, k = .62) => p => { for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const e = i % 2, w = e && (j === 0 || j === 3) ? .5 : 1; if (e || j < 3) p.box(e ? [-1.25, -.5, .5, 1.25][j] : -1 + j, i * k, 0, w * .96, k * .93, 1, (i + j) % 3 ? '#e98b6d' : '#f2a084'); } p.box(0, 0, 0, 2.94, n * k - .05, .9, '#fff3dc'); };
  const ditch = w => p => {
    const L = 6.6, z = 1.8, W = w * U; p.box(0, .1, z, W + .5, .14, L + .5, '#9a6a42', { flat: 1 }); p.box(0, .1, z, W, .19, L, '#48bdea', { flat: 1 }); p.box(0, .1, z, W - .5, .2, L - .5, '#7ad6f6', { flat: 1 });
    for (let i = 0; i < 6; i++) p.box(-W * .3 + (i * .37 % 1) * W * .6, .2, z - 2 + i * .95, .6, .115, .08, '#ffffff', { flat: 1 });
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) p.ball(s * (W / 2 + .2), .18, z - L / 2 + i * L / 8, .3 + (i % 3) * .05, i % 2 ? '#c3c9d8' : '#e3e6ee', { seg: 7, sy: .7 }); for (const s of [-1, 1]) for (let i = 1; i < w * 2; i++) p.ball(-W / 2 + i * U / 2, .18, z + s * (L / 2 + .18), .28, i % 2 ? '#e3e6ee' : '#c3c9d8', { seg: 7, sy: .7 });
    for (let i = 0; i < w; i++) p.soft((i - (w - 1) / 2) * U, .28, z + 2.5, U * .95, .3, .8, i % 2 ? '#ffffff' : '#ff5d5d', { b: .08 });                            // phao: mỗi phao đúng một khối
  };
  const hedge = L => p => { const n = Math.max(3, Math.round(L / .8)); for (let i = 0; i <= n; i++) { const x = L * i / n; p.ball(x, .75, 0, .85, i % 2 ? '#57b84a' : '#6cc95a', { seg: 10, sy: 1.15 }); p.ball(x + .3, 1.35, .1, .5, '#7bd468', { seg: 8 }); if (i % 2) p.ball(x, 1, .82, .16, ['#ff7aa2', '#ffd23f', '#ffffff'][i % 3], { seg: 6 }); } };
  // một khúc nhà cho cún, rộng đúng một khối: phía trước mở nên nhìn thấy cún bên trong
  const room = i => p => { const c = ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff'][i % 5]; p.box(0, 0, 0, U, .12, 2.3, '#f3d9ae'); p.box(0, .1, -1.05, U, 2.35, .16, c); p.box(0, .1, 1.05, U * .96, .4, .14, c); p.box(0, .5, 1.05, U, .08, .2, '#fffaf0'); for (const z of [-1.05, 1.05]) p.box(-U / 2 + .06, .1, z, .12, 2.35, .14, '#fffaf0'); p.roof(0, 2.42, 0, 2.9, 1.05, U * .97, i % 2 ? '#ff7a6b' : '#ff9a83', { ry: PI / 2 }); };
  const paw = p => { p.disc(0, 0, .22, '#a8744a', .12, { seg: 9 }); for (const s of [-1, 0, 1]) p.disc(s * .2, -.3, .1, '#a8744a', .12, { seg: 6 }); };

  async function steps(m, lv) {
    const B = C.blocks.build, bx = B.x, bz = B.z, K = C.blocks.park, kx = K.x, kz = K.z, L1 = lv === 1, P = C.player, giver = m.npc('nbuild'), cun = l => m.say(l, 'cun');
    m.clean(() => { if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const scene = async (s, f) => { C.freeze(true); m.shot({ yaw: 0, y: 1.6, dist: 13, pitch: .36, ...s }); try { await f(); } finally { m.shot(null); while (P.frozen) C.freeze(false); } };
    const tag = (html, x, y, z) => m.label(`<div class="CT-c item">${html}</div>`, { x, y, z }, { far: 300, ref: 22, max: 1 });

    // 1. ĐO VÁN: xếp khối sát nhau từ đầu này tới đầu kia (mức 3: khối dài bằng hai khối ngắn, chỉ được dùng đúng k khối)
    {
      const v = pick(VAN[lv]), n = lv === 3 ? v[0] : v, k = lv === 3 ? v[1] : n, u = 1.35, X0 = bx - n * u / 2, zb = bz + 6.1, big = n - k, COL = ['#8fd3ff', '#ffd23f']; let seq = [], got = [], keep = [];
      const sum = () => seq.reduce((a, b) => a + b, 0), add = async w => { if (sum() + w > n + 2) return; const x = X0 + (sum() + w / 2) * u, t = m.prop(cubeP(w > 1 ? '#ff9f43' : COL[seq.length % 2], u, w), x, 2.6, zb, { shadow: false }); seq.push(w); got.push(t); await t.move(x, 0, zb, 260); }, pop = () => { if (seq.length) { seq.pop(); got.pop().remove(); } };
      const clear = () => { while (seq.length) pop(); }, put = l => { clear(); l.forEach(w => { add(w).catch(() => {}); }); }, best = lv === 3 ? [...Array(big).fill(2), ...Array(k - big).fill(1)] : Array(n).fill(1);
      await m.make({ key: lv === 3 ? `van-${n}-${k}` : 'van-' + n, label: lv === 3 ? `Ván dài ${n}, đo bằng ${k} khối dài và ngắn` : `Đo ván dài ${n} khối`, shot: { z: -.9, y: 1, dist: 19.5, pitch: .66 }, okAt: [9, 3.4],
        build: api => {
          keep.push(m.prop(p => { for (const s of [-1, 1]) { p.box(s * (n * u / 2 - 1), 0, 0, .3, .8, 1.3, '#5b8def'); p.box(s * (n * u / 2 - 1), .7, 0, .5, .14, 1.6, '#5b8def'); } p.at(0, .84, 0, 0, plank(1, { u: n * u, h: .4, d: 1.5 })); for (const z of [-.45, 0, .45]) p.box(0, 1.23, z, n * u - .5, .03, .06, '#a8703f', { flat: 1 }); for (const s of [-1, 1]) p.slab(s * n * u / 2, 1.7, .14, 4, '#ff5d5d', .15); }, bx, 0, bz + 4, { shadow: false }));
          if (lv === 3) { api.pad(-6.6, 2.5, kb(2, '#ff9f43'), () => add(2), { color: '#ff9f43', y: .9 }); api.pad(-2.6, 2.5, kb(1, '#8fd3ff'), () => add(1), { color: '#8fd3ff', y: .9 }); api.pad(3.6, 2.5, '↩️', pop, { color: '#ffb98a', y: .9 }); }
          else { api.pad(-4.2, 2.5, '➕', () => add(1), { color: '#8fd3ff', y: .9 }); api.pad(4.2, 2.5, '➖', pop, { color: '#ffb98a', y: .9 }); }
        },
        check: () => (sum() === n && seq.length === k) || { s: sum(), c: seq.length }, reset: clear, wrong: () => put(lv === 3 ? Array(n).fill(1) : Array(n - 1).fill(1)), solve: async fast => { if (fast) return put(best); clear(); for (const w of best) { G.sfx('pop'); await add(w); await m.nap(300); } },
        ask: lv === 3 ? S.dung(k) : T.xep, explain: r => [S.dat(r.c), r.s < n ? T.thua : r.s > n ? T.qua : T.sokhoi], brief: r => (lv === 3 ? [T.haiMot, S.dai2(big)] : [S.dat(r.c), r.s < n ? T.thua : T.qua]), after: S.van(n) });
      clear(); keep.forEach(x => x.remove());
    }

    // 2. ĐỌC THƯỚC: nhặt mọi sợi dây có đúng độ dài
    {
      const n = pick(DAY[lv]), cs = G.shuffle(ROPE), max = L1 ? 7 : 9; let l;
      if (lv < 3) l = [n, n, n, ...some([n - 2, n - 1, n + 1, n + 2], 3)].map(x => [0, x]);
      else { const at = some(range(1, 9 - n), 3); l = [...at.map(a => [a, a + n]), ...some([[1, n], [2, n], [0, n + 1], [1, n + 2], [2, n + 1], [3, n + 2]].filter(([a, b]) => b - a !== n && b - a > 0 && b < 10), 3)]; }
      const spots = G.shuffle([[-7.6, 3], [0, 3], [7.6, 3], [-7.6, 9], [0, 9], [7.6, 9]]).map(([x, z]) => ({ x: bx + x, z: bz + z }));
      const coil = c => p => { for (let i = 0; i < 3; i++) p.ring(0, .16 + i * .2, 0, .72 - i * .06, .15, i % 2 ? '#fff6df' : c, { rx: PI / 2, seg: 16 }); p.cyl(.7, .1, .3, .13, .9, c, { rz: -PI / 2, seg: 8 }); };
      // cái đuôi giả làm dây, nằm thò ra từ sau đống thùng
      const wag = { on: 0 }, hide = m.prop(crates, bx + 11.4, 0, bz + .3), tail = m.prop(p => { for (let i = 0; i < 9; i++) p.part(-i * .72, .38, 0, q => { q.cyl(.42, 0, 0, .32, .84, i > 6 ? CRM : FUR, { rz: PI / 2, seg: 10 }); if (i === 8) q.ball(-.4, 0, 0, .33, CRM, { seg: 9 }); }, (g, t) => { const e = wag.on * i / 8; g.position.z = Math.sin(t * 13 - i * .55) * e * .9; g.position.y = .38 + Math.abs(Math.cos(t * 13 - i * .55)) * e * .6; }); }, bx + 10.2, 0, bz + .4, { shadow: false });
      await m.collect({ key: `day-${n}`, label: lv === 3 ? `Dây dài ${n} ô, không bắt đầu từ số 0` : `Dây dài ${n}`, spots, shot: { x: bx, z: bz + 7.2, y: 1.6, yaw: 0, dist: 19.5, pitch: .68 }, items: l.map(([a, b], i) => ({ ok: b - a === n, a, b, build: coil(cs[i]), y: 1.7, html: L1 ? cubes(max, b, cs[i], 178) : ruler(max, a, b, cs[i], 214) })), ask: lv === 3 ? [S.nhat2(n), T.haiDau] : L1 ? S.nhat1(n) : S.nhat2(n),
        explain: o => (lv === 3 ? [S.tu(o.a, o.b), S.nhat2(n)] : L1 ? [S.day1(o.b), S.nhat1(n)] : [S.day2(o.b), S.nhat2(n)]) });
      await scene({ x: bx + 7, z: bz + 1, y: 1, dist: 11 }, async () => { G.sfx('pop'); await Promise.all([m.tween(700, x => { wag.on = x; }), m.say(T.vay)]); G.sfx('star'); await tail.move(bx + 17, 0, bz + .4, 500); tail.remove(); });
      range(0, 4).forEach(i => m.prop(paw, bx + 13.2 - i * .3 + (i % 2) * .5, 0, bz + 2.4 + i * 1.1, { shadow: false, ry: i % 2 ? .2 : -.2 }));
      await m.go({ x: bx + 10.4, z: bz + 3.4 }, { say: T.aiThe, icon: '🐾', r: 1.8 }); G.sfx('pop'); hide.move(bx + 11.4, 0, bz + .3, 400, .5).catch(() => {});
    }

    // 3. SO VỚI TƯỜNG: thấp hơn, cao bằng, cao hơn
    {
      const H = pick(TUONG[lv]), ks = L1 ? ['lt', 'gt'] : ['lt', 'eq', 'gt'], twice = pick(ks), hs = L1 ? [H - 1, H - 2, H + 1, H + 2] : ks.flatMap(k => { const l = k === 'lt' ? [H - 1, H - 2] : k === 'eq' ? [H, H] : [H + 1, H + 2]; return k === twice ? l : [pick(l)]; });
      const wx = bx - (L1 ? 1.9 : 4.2), px = bx + (L1 ? .4 : 2.5), wz = bz + 1.4, wall = m.prop(wall3(H), wx, 0, wz, { sr: 1.6 }), wt = tag(num(H, 52), wx, H * .62 + .2, wz), done = []; let i = 0, seen = {};
      const items = hs.map(h => { let l = [h]; if (lv === 3) { let a; do a = 2 + rnd(h - 3); while (seen[a + '-' + h] || h - a > 6 || a > 6); seen[a + '-' + h] = 1; l = [a, h - a]; } return { h, l, bin: h < H ? 'lt' : h > H ? 'gt' : 'eq', html: pole(l, 74, lv === 3) }; });
      await m.sort({ key: `tuong-${H}-${lv}`, label: `So cột với tường cao ${H}` + (lv === 3 ? ' (cột gồm hai phần)' : ''), gap: L1 ? 10 : 8.4, shot: { z: bz + 6.6, y: 2, dist: 18.5, pitch: .48 }, bins: ks.map(id => ({ id, html: wallPic(id) })), items, ask: () => m.say([S.tuong(H), L1 ? T.so1 : T.so]), show: it => m.say(lv === 3 ? S.cot3(...it.l) : S.cot(it.h)), explain: it => [lv === 3 ? S.them(...it.l) : S.cot(it.h), S.tuong(H), T[it.bin]],
        placed: async it => { const t = m.prop(post3(it.l), P.x, 2.4, P.z, { sr: .6 }); done.push(t); await t.move(px + i++ * .92, 0, wz, 420, 2); }, after: T.tuongOk });
      [wall, wt, ...done].forEach(x => x.remove());
    }

    // ---------- chở ván sang Công Viên. Hai đầu bụi cây có một cái đầu và một cái đuôi
    const w = pick(MUONG[lv]), L = pick(NHA[lv]), TX = kx - 5, Z = kz + 1.5, east = TX + w * U / 2, X0 = east + 1.9; let walk = 0;
    m.prop(ditch(w), TX, 0, kz, { shadow: false }); const wtag = tag(`<div style="display:flex;align-items:center;gap:8px">${svg(60, 40, 54, `<path d="M6 20H54M16 9L6 20L16 31M44 9L54 20L44 31" fill="none" stroke="#2f7fd0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`)}${num(w, 50)}</div>`, TX, .3, kz - 1.7);
    const dog = m.prop(p => {
      const y = i => (walk ? Math.sin(C.now * 11 - i * .8) * .1 : Math.sin(C.now * 2.4 - i * .3) * .02);
      p.part(.7, 1.42, 0, dHead, (g, t) => { g.rotation.set(0, .55 + Math.sin(t * 1.2) * .15, Math.sin(t * 2) * .05); g.position.y = 1.42 + y(0); });
      for (let i = 0; i < L; i++) p.part((i + .5) * U, .78, 0, q => { dSeg(i ? WOOL[0][i % 2] : FUR)(q); if (!i) q.ball(-U / 2 + .12, .06, 0, .45, FUR, { seg: 10 }); if (i === L - 1) q.ball(U / 2 - .06, 0, 0, .45, FUR, { seg: 10 }); }, g => { g.position.y = .78 + y(i); });
      for (const x of [.75, L * U - .45]) p.part(x, .7, 0, dLegs, (g, t) => { g.rotation.z = walk ? Math.sin(t * 14 + x) * .35 : 0; });
      p.part(L * U + .1, 1, 0, dTail, (g, t) => { g.rotation.y = Math.sin(t * 11) * .6; });
    }, X0, 0, Z, { shadow: false });
    const step = async (x, y, z, ms) => { walk = 1; try { await dog.move(x, y, z, ms); } finally { walk = 0; } };
    const bush = m.prop(hedge(L * U - 2.7), X0 + 1.9, 0, Z + 1.3, { shadow: false });
    await m.ride('truck', { say: T.xe }); m.carry({ build: p => { for (let i = 0; i < 3; i++) p.at(0, i * .26, 0, PI / 2, plank(4)); } }); await m.go({ x: kx - 2, z: kz + 20.6 }, { say: T.di, icon: '🌉', r: 5.5 }); m.carry(null); m.unride();
    if (giver) { giver.to = null; giver.x = kx - 12.6; giver.z = kz + 7.5; }
    await scene({ x: X0 + L * U / 2 - 1.4, z: kz + 2.4, y: 1.2, dist: 13.5, pitch: .3 }, async () => { await cun(T.gau); await m.say(T.hai); });
    await m.go({ x: kx, z: kz + 11.5 }, { icon: '🐶', r: 2.6 });

    // 4. CHỌN VÁN BẮC CẦU: nhìn mương rộng mấy khối, cộng thêm chỗ gác hai bên
    const at = { x: kx, z: kz + 11 }, need = w + 2, view = { x: kx - .6, z: kz + 6, y: 1.2, dist: 19, pitch: .74 }; let sol;
    {
      const split = t => { const l = range(2, t - 2).filter(a => a < 7 && t - a < 7).map(a => [a, t - a]); return pick(l); }, ns = L1 ? [need, w - 1, w - 2].map(x => [x]) : lv === 2 ? [need, w + 1, w].map(x => [x]) : [need, ...some([w, w + 1, w + 3], 2)].map(split);
      const opt = ns.map((l, i) => ({ ok: !i, l, n: l.reduce((a, b) => a + b, 0), html: num(l.join(' + '), l.length > 1 ? 54 : 68), y: 1.9, build: p => { p.cyl(0, -.05, 0, 1.75, .2, INK, { seg: 24 }); if (l.length > 1) { p.at(0, .3, -.6, 0, plank(l[0], { d: .95 })); p.at(0, .3, .6, 0, q => plank(l[1], { d: .95, a: -1 })(q)); } else p.at(0, .3, 0, 0, plank(l[0])); } })); sol = opt[0].l;
      const fall = async o => { const t = m.prop(plank(o.n, { a: o.l[0] }), TX + (o.n === w + 1 ? -.45 : 0), 4, Z, { shadow: false }); await t.move(t.x, .34, Z, 450); G.sfx('pop'); if (o.n > need) { await m.tween(500, x => { t.g.rotation.y = Math.sin(x * 12) * .06; }); await t.move(t.x, 6, Z, 600); } else { await m.tween(500, x => { t.g.rotation.z = -x * .3; t.g.position.y = .48 - x * .3; }); const sp = range(0, 9).map(i => m.prop(p => p.ball(0, 0, 0, .2, i % 2 ? '#7fd0ff' : '#e6f8ff', { seg: 6 }), TX, .2, Z, { shadow: false })); t.g.visible = false; await Promise.all(sp.map((s, i) => s.move(TX + Math.cos(i * .7) * 2, .1, Z + Math.sin(i * .7) * 1.4, 650, 2.4))); sp.forEach(s => s.remove()); } t.remove(); };
      const why = o => (L1 ? T.tom : o.n === w ? T.khongGac : o.n < need ? T.motBen : T.vuong);
      await m.choose({ key: lv === 3 ? `cau-${w}-${sol.join('-')}` : `cau-${w}`, label: L1 ? `Ván dài hơn mương ${w} khối` : lv === 2 ? `Mương ${w}, gác hai bên: ${w} + 2` : `Mương ${w}, gác hai bên, nối ván ${sol.join(' + ')}`, at, gap: 7.4, shot: view, options: opt, ask: L1 ? [S.muong(w), T.bac] : [S.muong(w), T.gacQ, lv === 2 ? T.bac2 : T.bac3],
        explain: async o => { await Promise.all([fall(o), m.say([lv === 3 ? S.them(...o.l) : S.vm(o.n, w), why(o)])]); }, brief: () => (L1 ? [S.muong(w), T.dai] : [S.gac(w)]), after: L1 ? S.viDai(need, w) : lv === 2 ? S.vi(w, 2) : S.vi(...sol) });
    }
    wtag.remove(); const by = .34, bridge = m.prop(plank(need, { a: sol[0] }), TX, 4, Z, { shadow: false }); void bridge;
    const onB = q => Math.abs(q.x - TX) < need * U / 2 + .2 && Math.abs(q.z - Z) < 1, lift = () => { if (P.car) return; if (onB(P)) C.hero.a.root.position.y += .5; if (C.pal.a && onB(C.pal)) C.pal.a.root.position.y += .5; }; C.W.ticks.add(lift); m.clean(() => C.W.ticks.delete(lift));
    await scene({ x: TX + 2, z: kz + 2.6, y: 1.2, dist: 13.5, pitch: .3 }, async () => {
      await bridge.move(TX, by, Z, 600); G.sfx('star'); await m.tween(500, x => { bush.g.position.z = kz - 1.4 * x + (Z + 1.3 - kz) * (1 - x); }); await step(TX - L * U / 2, .5, Z, 2300); G.sfx('win'); await m.say(T.motBan); });

    // 5. (mức 2, 3) các em cún leo lên lưng: ngắn trước, dài sau
    const pups = [];
    if (lv > 1) {
      const lens = pick(EM[lv]), a0 = lens.map(() => 0); if (lv === 3) { a0[0] = pick([3, 4]); a0[1] = pick([1, 2]); }
      const items = lens.map((n, i) => ({ pos: i, n, a: a0[i], html: ruler(9, a0[i], a0[i] + n, WOOL[1 + i][0], 210), y: 2.1 })), k = .62;
      const mk = (it, still) => m.prop(p => (still ? p.at(-it.n * U * .4, 0, 0, 0, q => dogStill(q, it.n, 1 + it.pos, .8)) : p.at(0, 0, 0, 0, curl(1 + it.pos), .95)), it.pos * 5, 0, at.z - 3.5, { shadow: false }); items.forEach(it => { it.pr = mk(it, lv === 2); });
      const foll = () => items.forEach(it => { if (it.up) return; const s = C.W.pads.find(x => x.o === it); if (s) { it.pr.x = s.x; it.pr.z = s.z; it.pr.g.position.set(s.x, .5, s.z); } }); C.W.ticks.add(foll); m.clean(() => C.W.ticks.delete(foll));
      const tot = lens.reduce((a, b) => a + b, 0) * U * .8 * k; let run = 1.45;
      await m.order({ key: `em-${lens.join('-')}-${a0.join('')}`, label: lv === 3 ? 'Xếp em cún ngắn tới dài, thước không bắt đầu từ 0' : 'Xếp em cún ngắn tới dài: ' + lens.join(', '), at, gap: 7.2, shot: view, lift: false, items, ask: T.em, explain: o => [lv === 3 ? S.tu(o.a, o.a + o.n) : S.em(o.n), T.con],
        placed: async (o, i) => { o.up = 1; if (lv === 3) { o.pr.remove(); const x = o.pr.x; o.pr = mk(o, true); o.pr.x = x; o.pr.g.position.x = x; } const wide = o.n * U * .8 * k, room2 = Math.min(1, (L * U - 1.7) / (tot + .5)), dx = run + wide * room2 / 2; run += (wide + .25) * room2; o.pr.y0 = .5; o.pr.g.scale.setScalar(k); const hop = o.pr.move(dog.x + dx, 1.62, Z, 650, 2.6); pups.push({ r: o.pr, dx }); if (i < 2) await Promise.all([hop, m.say(lv === 3 ? S.tu(o.a, o.a + o.n) : S.em(o.n))]); else await hop; G.sfx('star'); } });
      items.forEach(it => { it.up = 1; });
    }
    const carry = () => pups.forEach((q, i) => { q.r.g.position.set(dog.g.position.x + q.dx, dog.g.position.y + 1.12 + (walk ? Math.abs(Math.sin(C.now * 11 - i)) * .1 : 0), dog.g.position.z); }); C.W.ticks.add(carry); m.clean(() => C.W.ticks.delete(carry));

    // ---------- qua cầu sang nhà Cún
    const goal = L1 ? L : lv === 2 ? L : L + 2, have = L1 ? 0 : lv === 2 ? L - pick([3, 4]) : pick([4, 5]), miss = goal - have, rooms = [], HX = X0 - .1, build = i => m.prop(room(i), HX + (i + .5) * U, 0, Z, { shadow: false });
    bush.remove(); range(0, have - 1).forEach(i => rooms.push(build(i))); const back = step(X0, 0, Z, 1900); back.catch(() => {});
    await m.go({ x: TX - need * U / 2 - .8, z: Z + .2 }, { say: T.sang, icon: '🌉', r: 1.7 }); await back; await m.go({ x: east + 1.1, z: Z + .5 }, { icon: '🏠', r: 1.6 });
    await scene({ x: X0 + L * U / 2 - .3, z: kz + 2.4, y: 1.4, dist: 13, pitch: .32 }, () => cun(L1 ? T.chuaNha : T.mong));

    // 6. XÂY NHÀ VỪA VỚI CÚN: lấy đủ số khối
    const ht = tag(`<div style="display:flex;align-items:center;gap:10px">🐶${num(L, 50)}${L1 ? '' : `<i style="width:14px"></i>🏠${num(have, 50)}`}</div>`, HX + goal * U / 2, .1, Z + 4.4), many = g => (g > miss ? T.nhaDai : T.ngan);
    await m.count({ key: L1 ? 'nha-' + L : `nha-${L}-${have}-${lv}`, label: L1 ? `Nhà dài bằng Cún: ${L} khối` : lv === 2 ? `${have} + ? = ${L}` : `Dài hơn Cún 2 khối: ${have} + ? = ${L} + 2`, at: { x: kx, z: kz + 11.6 }, n: miss, item: { icon: svg(40, 40, 30, `<rect x="4" y="4" width="32" height="32" rx="6" fill="#ff9f43" ${st}/>`), build: p => cubeP('#ff9f43', 1.25)(p) },
      ask: L1 ? [S.cun(L), T.lay1] : [S.cunNha(L, have), lv === 2 ? T.lay2 : T.lay3], explain: g => (L1 ? [S.lay(g), many(g), S.cun(L)] : [S.them(have, g), many(g), lv === 3 ? S.them(L, 2) : S.cun(L)]), brief: g => (L1 ? [S.lay(g), S.nha(goal)] : [S.nha(goal), S.them(have, miss)]) });
    ht.remove();
    await scene({ x: X0 + goal * U / 2 - .5, z: kz + 2.4, y: 1.6, dist: 14, pitch: .3 }, async () => {
      for (let i = have; i < goal; i++) { const r = build(i); rooms.push(r); G.sfx('pop'); await m.tween(260, x => { r.g.position.y = .14 + (1 - x) * 3; }); } G.sfx('win'); m.jump(); await Promise.all([m.tween(700, x => { rooms.forEach((r, i) => { r.g.position.y = .14 + Math.max(0, Math.sin(x * 7 - i * .5)) * .3 * (1 - x); }); }), m.say(L1 ? S.nha(goal).replace('Nhà phải', 'Con biết vì cún và nhà cùng').replace('đúng ', '') : S.vi(have, miss))]); await cun(T.vua); });

    // ---------- kết: cả nhà cưỡi xe buýt Cún Dài
    const RZ = kz + 6.4; walk = 1; dog.move(X0, 0, RZ, 900).then(() => { walk = 0; }).catch(() => {}); await m.go({ x: X0 + L * U / 2, z: RZ + 2 }, { say: T.len, icon: '🐶', r: 2.4 });
    C.freeze(true); m.shot({ x: kx - 1.4, z: RZ - 1, y: 1.8, yaw: 0, dist: 14, pitch: .27 }); let on = 0;
    const seat = L * U * .5, ride = t => { if (!on) return; const hop = Math.abs(Math.sin(t * 11)) * .12 * walk, y = dog.g.position.y + 1.02 + hop, h = C.hero.a.root, q = C.pal.a && C.pal.a.root; P.x = dog.g.position.x + seat; P.z = dog.g.position.z + .9; h.position.set(P.x - .3, y + (P.anim === 'cheer' ? .1 : 0), dog.g.position.z + .05); h.rotation.y = -PI / 2 + .5; if (q) { q.position.set(P.x + .95, y, dog.g.position.z + .05); q.rotation.y = -PI / 2 + .5; C.pal.x = P.x + .95; C.pal.z = P.z; C.pal.v = 0; } };
    pups.forEach((q, i) => { q.gone = 1; q.r.move(X0 + L * U + 1.8 + i * 1.1, 0, RZ + (i - 1) * 1.2, 500, 1).catch(() => {}); }); C.W.ticks.delete(carry); C.W.ticks.add(ride); m.clean(() => { C.W.ticks.delete(ride); C.pal.anim = null; P.anim = 'idle'; P.x = dog.g.position.x + 1.5; P.z = kz + 9; });
    m.jump(); await m.nap(350); on = 1; P.anim = 'sit'; C.pal.anim = 'sit'; if (giver) giver.anim = 'cheer'; G.sfx('star');
    const col = ['#ff9fc4', '#8fd3ff', '#ffd23f', '#7ed957', '#b48cff']; range(0, 11).forEach(i => { const x = kx - 10 + i * 1.8, t = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 5], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .02, 1, '#ffffff', { seg: 4 }); }, x, .8, kz + .2 - (i % 2), { shadow: false }); t.move(x, 4 + (i % 3) * .8, kz + .2 - (i % 2), 1400 + i * 90).catch(() => {}); });
    const end1 = dog.x - 6; walk = 1; await Promise.all([dog.move(end1, 0, RZ, 3400), ...pups.map((q, i) => q.r.move(end1 + L * U + 1.6 + i * 1.1, 0, RZ + (i - 1) * 1.2, 3400)), cun(T.buyt)]); walk = 0; G.sfx('win');
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], add = (...l) => o.push(...l);
    for (const n of range(0, 11)) add(S.dat(n), S.lay(n)); for (const [n, k] of VAN[3]) add(S.dung(k), S.dai2(n - k)); for (const n of range(3, 9)) add(S.van(n));
    for (const n of range(3, 7)) add(S.nhat1(n), S.nhat2(n)); for (const n of range(1, 9)) add(S.day1(n), S.day2(n), S.em(n)); for (const a of range(0, 8)) for (const b of range(a + 1, 9)) add(S.tu(a, b));
    for (const n of range(4, 8)) add(S.tuong(n)); for (const n of range(2, 10)) add(S.cot(n)); for (const a of range(1, 9)) for (const b of range(1, 9)) if (a + b <= 17) { add(S.them(a, b)); if (a < 9 && b < 9) add(S.cot3(a, b)); if (a + b <= 11) add(S.vi(a, b)); }
    for (const w of range(3, 6)) { add(S.muong(w), S.viDai(w + 2, w), S.gac(w)); for (const a of range(1, 9)) add(S.vm(a, w)); }
    for (const n of range(5, 9)) { add(S.cun(n)); for (const h of range(3, 6)) add(S.cunNha(n, h)); } for (const n of range(5, 10)) add(S.nha(n), S.nha(n).replace('Nhà phải', 'Con biết vì cún và nhà cùng').replace('đúng ', ''));
    return [...new Set(o)];
  };

  C.mission({ id: 'dothuoc', kid: 'bum', area: 'toan', skill: 'toan.do', title: 'Thợ đo và sợi dây biết vẫy', icon: '📏', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Đoàn tàu chạy bằng tiếng ợ" (g_abc), thay ba trò cũ: Đường Đua ABC (abc), Quái Ăn Âm (amdau), Mật Khẩu Ninja (tumat).
// Bum là bác lái tàu. Quái Măm lỡ ăn hết than nên ngồi luôn trong nồi hơi: nối nhịp đường ray theo thứ tự chữ cái, đút món đúng âm để Quái ợ cho tàu chạy,
// xếp vali và khách lên toa, đọc mật khẩu để ninja mở cổng ga, rồi biết ninja chính là bà của Quái Măm.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], bg = p => { p.catch(() => {}); return p; }, low = x => x.toLowerCase(), up = x => x.toUpperCase();
  const range = n => Array.from({ length: n }, (_, i) => i), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), uniq = a => [...new Set(a)], coin = () => Math.random() < .5;
  const NAVY = '#3a3170', GOLD = '#ffcf3f', CREAM = '#fff6e2', LIME = '#8fdc4f', LILA = '#c79cf2', RED = '#ff5a5f', MINT = '#7fe0c3', COL = ['#ff8f70', '#5cb8f5', '#ffc93c', '#b48cff', '#6fd08c', '#ff8fb8'];

  // ---------- kho của trò cũ "Đường Đua ABC"
  const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], L = x => EN('letter ' + up(x));
  const SAME = [['C', 'K', 'X'], ['S', 'P', 'Z'], ['O', 'K', 'W'], ['X', 'P', 'V'], ['U', 'S', 'K'], ['Z', 'C', 'W'], ['P', 'O', 'X']], DIFF = [['B', 'D', 'Q'], ['D', 'B', 'G'], ['A', 'E', 'R'], ['H', 'N', 'M'], ['F', 'T', 'E'], ['Q', 'G', 'A'], ['N', 'R', 'H']];
  const flip = (a, b) => ('adgq'.includes(a) && 'bp'.includes(b)) || ('bp'.includes(a) && 'adgq'.includes(b));
  const PLATE = { cat: 'E', car: 'I', pig: 'J', pen: 'A', pan: 'E', bed: 'I', bag: 'E', bus: 'C' };
  // ---------- kho của trò cũ "Quái Ăn Âm": âm đầu, âm giữa, âm cuối
  const SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh', b: 'buh', d: 'duh', f: 'ffff', g: 'guh', h: 'huh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', s: 'ssss', t: 'tuh' }, S = x => EN(SND[x]), show = x => (x === 'k' ? 'c k' : x);
  const W = {}; 'sun sun|sock sok|sandwich s-c|soap s-p|map map|moon m-n|milk m-k|mango m-v|bus bus|bed bed|bell bel|ball b-l|book b-k|bag bag|pig pig|pen pen|pan pan|pizza p-v|dog dog|cat kat|cup kup|car k-v|key k-v|hat hat|hen hen|house h-s|mouse m-s'.split('|').forEach(r => { const [w, p] = r.split(' '); W[w] = p; });
  const NEAR = [['bp', 'td', 'kg', 'mn', 'sfz', 'lr', 'nl'], ['ae', 'ei', 'ao', 'au', 'ou'], ['ptkgdbc', 'mnq', 'szf']], far = (pos, a, b) => a !== b && !NEAR[pos].some(g => g.includes(a) && g.includes(b));
  const FOOD = ['sun', 'sock', 'sandwich', 'map', 'moon', 'milk', 'mango', 'bus', 'bell', 'ball', 'book', 'bag', 'pen', 'pan', 'pizza', 'cup', 'car', 'key', 'hat', 'house'];      // Quái chỉ ăn đồ vật, không ăn bạn thú
  const RIDE = { t: ['hat', 'cat'], n: ['sun', 'pen', 'hen'], g: ['dog', 'pig', 'bag'], s: ['bus', 'mouse', 'house'], k: ['sock', 'book', 'milk'], p: ['map', 'cup'] };
  // ---------- kho của trò cũ "Mật Khẩu Ninja"
  const FARW = { the: ['no', 'my', 'go'], to: ['she', 'my', 'he'], I: ['the', 'go', 'she'], no: ['he', 'the', 'my'], go: ['she', 'the', 'my'], he: ['to', 'no', 'go'], she: ['to', 'no', 'my'], my: ['he', 'go', 'to'] };
  const NEARW = { the: ['he', 'they', 'to', 'she'], to: ['the', 'no', 'go'], no: ['go', 'to', 'me'], go: ['no', 'to', 'he'], he: ['she', 'we', 'me', 'be', 'the'], she: ['he', 'the', 'we'], we: ['he', 'me', 'was', 'be'], me: ['my', 'we', 'he', 'be'], be: ['he', 'we', 'me'], was: ['we', 'are', 'you'], my: ['me', 'we', 'be'], you: ['to', 'they', 'my'], they: ['the', 'you', 'he', 'my'], are: ['was', 'we', 'be'] };
  const ONE = x => (x === 'I' ? x : x.toLowerCase());                      // từ rời trong câu, đọc như chữ thường
  const WORDS = ['I', ...Object.keys(NEARW)], MEMO = ['they', 'was', 'you', 'are', 'she'];
  const VI = { the: 'Từ này đứng trước tên một vật.', to: 'Từ này nghĩa là tới.', no: 'Từ này nghĩa là không.', go: 'Từ này nghĩa là đi.', he: 'Từ này chỉ một bạn trai.', she: 'Từ này chỉ một bạn gái.', we: 'Từ này nghĩa là chúng mình.', me: 'Từ này là mình, nhưng không đứng đầu câu.', be: 'Từ này nghĩa là trở thành.', was: 'Từ này kể chuyện đã qua.', my: 'Từ này nghĩa là của mình.', they: 'Từ này nghĩa là các bạn ấy.', are: 'Từ này đi với nhiều bạn.' };
  const SEN = [['I go', 'to', 'the bus', 'I go to the bus.', 'no', 'me'], ['I go to', 'the', 'bus', 'I go to the bus.', 'he', 'she'], ['I', 'go', 'to bed', 'I go to bed.', 'no', 'he'], ['The dogs', 'are', 'wet', 'The dogs are wet.', 'she', 'my'], ['It', 'was', 'an egg', 'It was an egg.', 'we', 'they'], ['I can', 'be', 'a cat', 'I can be a cat.', 'he', 'me'], ['It is', 'my', 'hat', 'It is my hat.', 'me', 'he']];

  const P = {                                                              // câu của ba trò cũ, giữ nguyên từng chữ
    start: 'Bắt đầu từ chữ:', isThis: 'Biển này là:', pass: 'Xe vừa đi qua:', then: 'Tiếp theo là:', sing: 'Con đọc bảng chữ cái, tìm chữ tiếp theo nhé.', chose: 'Con chọn chữ này:', need: 'Mình cần chữ này:', carIs: 'Xe này là chữ:', belly: 'Con nhìn xem bụng chữ quay về bên nào.', shape: 'Chữ hoa và chữ thường phải cùng một tên.', same: 'Hoa và thường, cùng một tên!',
    bug: 'Có một biển đặt sai thứ tự. Con tìm nhé.', fine: 'Biển này đúng chỗ rồi.', read: 'Mình đọc lần lượt từ đầu nhé.', must: 'Chỗ này phải là:', before: 'Chữ nào đứng ngay trước chữ này?', next: 'Chữ nào đứng ngay sau chữ này?', isB: 'Chữ này đứng ngay trước.', isA: 'Chữ này đứng ngay sau.', two: 'Chữ này cách xa hai bước.', plate: 'Con nghe tên chữ rồi ghép biển số nhé.', again: 'Biển số đọc là:', word: 'Ghép lại thành từ:',
    s0: 'Quái này chỉ ăn món bắt đầu bằng âm', likes: 'Quái này thích âm', you: 'Con chọn', p0: 'Từ này bắt đầu bằng âm', p1: 'Ở giữa từ này là âm', p2: 'Từ này kết thúc bằng âm', swap0: 'Âm đó ở cuối từ. Mình cần âm ở đầu từ.', yum: 'Măm măm! Ngon quá!',
    sick: 'Quái đau bụng rồi! Có một món khác âm đầu với các món kia.', sick1: 'Quái đau bụng rồi! Có một món khác âm giữa với các món kia.', out: 'Con tìm và lấy món đó ra nhé.', sameS: 'Món này cũng có âm đó:', odd: 'Con tìm món có âm khác nhé.', well: 'Quái hết đau bụng rồi!', inw: 'Trong từ này:', find: 'âm này nằm ở đâu?', part: 'Chỗ con chọn là âm', seek: 'Mình đang tìm âm',
    mk: 'Mật khẩu là', open1: 'Con tìm chữ đó để mở cổng nhé.', first: 'Chữ cần tìm bắt đầu bằng', last: 'Chữ cần tìm kết thúc bằng', opened: 'Cổng mở rồi!', trick: 'Từ này mình nhìn là đọc ngay.', dart: 'Con bắt hết phi tiêu có chữ', dartX: 'Phi tiêu này ghi chữ',
    gap: 'Con nghe câu, rồi tìm từ còn thiếu nhé.', noFit: 'Từ này chưa hợp với câu.', see: 'Con nhìn kỹ mật khẩu nhé.', hide: 'Bùm! Khói che mất rồi. Con xếp lại nhé.', look: 'Con nhìn lại mật khẩu nhé.',
  };
  const T = {                                                              // câu mới
    job: 'Con làm bác lái tàu rồi tìm xem tại sao nhé!', knock: 'Rột rột! Tiếng gì trong nồi than thế? Con lại gần xem.', me: 'Tớ là Quái Măm! Tớ lỡ ăn hết than rồi.', lay: 'Gió thổi tung đường ray chữ cái. Con nối lại nhé.', burp: 'Tớ no thì tớ ợ, tớ ợ thì tàu chạy!',
    near: 'Con lại gần từng món để nghe tên nhé.', foam: 'Ợ! Ơ, sao toàn bong bóng thế này?', bags: 'Con mang vali chữ thường tới toa chữ hoa cùng tên nhé.', endS: 'Tên khách kết thúc bằng âm nào thì lên toa đó.', wagS: 'Toa này đón âm', worm: 'Một từ giống đoàn tàu: có đầu, giữa và cuối.',
    drive: 'Con lên lái tàu nhé.', ninja: 'Khoan đã! Muốn qua cổng phải đọc mật khẩu!', home: 'Ga cuối đây rồi! Nhà ai giống cái nồi thế?', gran: 'Hô hô! Ninja chính là bà của Quái Măm đây!', why: 'Bà khoá cổng để cháu chịu tập đọc đó.',
  };
  const TIP = { s: 'Âm này xì dài như con rắn.', m: 'Âm này mình ngậm hai môi lại.', b: 'Hai môi chạm nhau rồi bật ra, cổ rung lên.', p: 'Hai môi chạm nhau rồi bật hơi ra.', k: 'Âm này bật hơi ra từ phía trong họng.', g: 'Âm này ở phía trong họng, cổ rung lên.', t: 'Đầu lưỡi chạm phía trên rồi bật hơi ra.', n: 'Đầu lưỡi chạm phía trên, tiếng đi ra đằng mũi.' };
  const story = h => [`${h} ơi, đoàn tàu của bác không chịu chạy!`, T.job], end = 'Cám ơn bác lái tàu tí hon! Quái Măm về tới nhà rồi.';

  // ---------- đồ vật và bạn thú, cao chừng 1,7, mặt nhìn về phía nam
  const eyes = (p, y, z, d = .2, r = .1) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .8, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const whl = (p, x, y, z, r, c = CREAM) => { p.cyl(x, y, z - .1, r, .2, INK, { rx: PI / 2, seg: 14 }); p.cyl(x, y, z + .08, r * .55, .06, c, { rx: PI / 2, seg: 9 }); };
  const pet = (p, c, belly) => { for (const s of [-1, 1]) { p.ball(s * .3, .13, .22, .22, c, { seg: 8, sy: .65, sz: 1.3 }); p.ball(s * .52, .72, .28, .15, c, { seg: 7, sy: 1.5 }); } p.ball(0, .62, 0, .56, c, { seg: 12, sy: 1.05 }); p.ball(0, .58, .28, .38, belly, { seg: 10, sz: .8 }); p.ball(0, 1.4, .08, .58, c, { seg: 14, sy: .92 }); eyes(p, 1.48, .6); for (const s of [-1, 1]) p.ball(s * .38, 1.27, .5, .1, '#ff9fb2', { seg: 6, sz: .4 }); };
  const D = {
    sun: p => { p.ball(0, 1, 0, .66, '#ffd02e', { seg: 15 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.sin(a) * .74, 1 + Math.cos(a) * .74, 0, .2, .42, '#ff9320', { seg: 5, rz: -a }); } eyes(p, 1.14, .58); p.ball(0, .86, .6, .12, '#a8434f', { seg: 7, sy: .6 }); },
    sock: p => { p.soft(-.18, .55, 0, .66, 1.3, .5, '#5cb8f5', { b: .2 }); p.soft(.16, .08, 0, 1.35, .66, .52, '#5cb8f5', { b: .24 }); p.box(-.18, 1.5, 0, .76, .32, .6, '#ffffff'); p.box(-.18, 1.1, 0, .7, .15, .54, RED); p.box(-.18, .84, 0, .7, .13, .54, GOLD); p.ball(.68, .38, 0, .28, RED, { seg: 8, sy: .9 }); },
    sandwich: p => { const t = (y, c, w, h) => p.cyl(0, y, 0, w, h, c, { seg: 3, ry: PI }); t(.2, '#c98a4b', 1.1, .28); t(.24, '#ffe9bd', 1.02, .28); t(.52, '#6cc95a', 1.16, .12); t(.64, '#ff5a4d', 1.05, .16); t(.8, '#ffd23f', 1.12, .1); t(.9, '#ffe9bd', 1.02, .28); t(1.17, '#c98a4b', 1.08, .1); p.cyl(0, 1.2, 0, .04, .6, '#a8693c', { seg: 5 }); p.ball(0, 1.82, 0, .16, '#6cc95a', { seg: 7 }); },
    soap: p => { p.soft(0, .4, 0, 1.6, .7, 1, '#ff9fd0', { b: .28 }); p.soft(0, 1.05, .02, 1.1, .1, .6, '#ffc4e4', { b: .04 }); for (const [x, y, r] of [[-.7, 1.2, .26], [.2, 1.45, .32], [.75, 1.1, .2], [-.25, 1.75, .17]]) p.ball(x, y, .15, r, '#dff5ff', { seg: 9 }); },
    map: p => { for (let i = 0; i < 4; i++) { p.box(-.99 + i * .66, .22, 0, .8, 1.55, .06, i % 2 ? '#fffbe8' : '#ffe2a0', { ry: i % 2 ? .35 : -.35 }); } p.ball(-.9, 1.35, .14, .27, '#66c95a', { sz: .18, seg: 8 }); p.ball(.3, .7, .14, .3, '#4db8f0', { sz: .18, seg: 8 }); for (let i = 0; i < 5; i++) p.box(-.9 + i * .3, .65 + (i % 2) * .16, .22, .18, .09, .05, RED, { rz: .4 }); for (const r of [.8, -.8]) p.box(.88, 1.15, .24, .5, .13, .06, RED, { rz: r }); },
    moon: p => { for (let i = 0; i < 11; i++) { const a = -PI * .78 + i * PI * .156, r = .4 - Math.abs(i - 5) * .062; p.ball(-Math.cos(a) * .72 + .2, 1 + Math.sin(a) * .8, 0, r, '#ffe27a', { seg: 9, sz: .8 }); } p.ball(-.42, 1.16, .32, .07, INK, { seg: 6 }); p.ball(-.36, .84, .3, .08, '#e0874a', { seg: 6, sy: .6 }); p.ball(.62, 1.35, 0, .13, '#fff6c8', { seg: 5 }); },
    milk: p => { p.box(0, .1, 0, 1, 1.25, .9, '#ffffff'); p.box(0, .4, 0, 1.04, .5, .94, '#5cb8f5'); p.roof(0, 1.35, 0, 1, .42, .9, '#e8f1fb', { ry: 0 }); p.box(0, 1.68, 0, .2, .24, .92, '#5cb8f5'); p.ball(-.2, .66, .47, .15, '#ffffff', { seg: 7, sz: .3 }); p.ball(.18, .6, .47, .2, '#ffffff', { seg: 7, sz: .3 }); },
    mango: p => { p.ball(0, .85, 0, .72, '#ffb52e', { seg: 13, sy: .95, sz: .85 }); p.ball(.32, .72, .1, .55, '#ff8f3d', { seg: 11, sz: .85 }); p.cyl(0, 1.45, 0, .07, .28, '#6b4a35', { seg: 5 }); p.ball(.34, 1.68, 0, .34, '#57b84a', { seg: 8, sy: .3, sz: .5, rz: .3 }); },
    bus: p => { p.soft(0, .32, 0, 2.3, 1.35, 1, '#ffc21f', { b: .2 }); for (let i = 0; i < 4; i++) p.box(-.8 + i * .5, .98, .48, .38, .44, .07, '#a9e4ff'); p.box(0, .68, .5, 2.2, .12, .05, INK); whl(p, -.65, .34, .45, .34); whl(p, .65, .34, .45, .34); p.box(0, 1.62, 0, 1.9, .12, .8, '#e59e00'); },
    bed: p => { p.box(0, .28, 0, 2.2, .28, 1.2, '#a8683c'); p.soft(0, .52, 0, 2.1, .3, 1.14, '#ffffff', { b: .1 }); p.soft(.35, .62, .02, 1.4, .34, 1.24, '#ff7f9f', { b: .12 }); p.soft(-.7, .8, 0, .48, .26, .84, '#cfeaff', { b: .1 }); p.box(-1.12, 0, 0, .16, 1.6, 1.3, '#8a5a34'); p.box(1.12, 0, 0, .16, 1, 1.3, '#8a5a34'); },
    bell: p => { p.cyl(0, .35, 0, .78, .3, GOLD, { r2: .62, seg: 16 }); p.cyl(0, .6, 0, .64, .7, GOLD, { r2: .42, seg: 16 }); p.ball(0, 1.28, 0, .43, GOLD, { seg: 12, sy: .7 }); p.ring(0, 1.68, 0, .16, .06, '#c98a1b', { seg: 10 }); p.ball(0, .3, 0, .2, '#a8693c', { seg: 8 }); },
    ball: p => { p.ball(0, .8, 0, .78, '#ffffff', { seg: 14 }); for (let i = 0; i < 3; i++) p.ring(0, .8, 0, .765, .1, [RED, '#4d9dff', '#57c26a'][i], { ry: i * PI / 3 + .4, seg: 18 }); p.ball(0, 1.56, 0, .2, GOLD, { seg: 8, sy: .5 }); },
    book: p => { p.at(0, .15, 0, .35, q => { q.box(0, 0, 0, 1.25, 1.55, .42, '#e8434f'); q.box(.06, .06, 0, 1.22, 1.43, .34, '#fffaf0'); q.box(-.6, 0, 0, .12, 1.57, .46, '#a92a38'); q.box(.02, .95, .22, .75, .3, .03, GOLD); q.box(.02, .4, .22, .75, .1, .03, '#ffffff'); }); },
    bag: p => { p.soft(0, .1, 0, 1.35, 1.35, .8, '#8a6be0', { b: .28 }); p.soft(0, .2, .42, .95, .6, .28, '#b9a2f5', { b: .1 }); p.ring(0, 1.45, 0, .26, .08, '#5b3fb0', { seg: 12 }); p.box(0, .92, .42, 1.1, .1, .06, GOLD); p.ball(0, .52, .58, .09, GOLD, { seg: 6 }); },
    pig: p => { pet(p, '#ffa3ba', '#ffc9d6'); p.cyl(0, 1.32, .58, .22, .16, '#ff7f9f', { rx: PI / 2, seg: 11 }); for (const s of [-1, 1]) { p.ball(s * .08, 1.33, .75, .05, '#9c3850', { seg: 5 }); p.cone(s * .36, 1.78, .1, .2, .34, '#ff7f9f', { seg: 4, rz: -s * .4 }); } },
    pen: p => p.at(-.1, .1, 0, 0, q => { const a = -.5, at = u => [Math.sin(-a) * -u + .55, Math.cos(a) * u], c = (u, r, h, k, o = {}) => { const [x, y] = at(u); q.cyl(-x + .9, y, 0, r, h, k, { rz: a, seg: 12, ...o }); }; c(0, .04, .42, '#ffe2b0', { r2: .25 }); c(0, .05, .13, INK, { r2: .08 }); c(.4, .27, 1.05, '#3f8fff'); c(1.42, .3, .12, GOLD); c(1.52, .29, .42, '#1f5fd0'); }),
    pan: p => { p.cyl(-.3, .5, 0, .8, .25, '#4a4666', { r2: .9, seg: 20 }); p.cyl(-.3, .7, 0, .78, .07, '#7c7896', { seg: 20, flat: 1 }); p.cyl(.45, .66, 0, .12, .95, '#a9643a', { rz: -PI / 2 + .2, seg: 8 }); p.ball(-.3, .8, 0, .45, '#ffffff', { seg: 11, sy: .15 }); p.ball(-.3, .88, .02, .2, '#ffb52e', { seg: 9, sy: .7 }); },
    pizza: p => p.at(0, .15, 0, 0, q => { q.raw(new q.T.CylinderGeometry(.98, .98, .16, 3), 0, .62, 0, 1, 1, 1, '#ffd45c', { rx: PI / 2 - .25, rz: 0 }); q.cyl(-.88, 1.2, -.14, .17, 1.76, '#d08a3f', { rz: -PI / 2, seg: 8 }); for (const [x, y] of [[-.35, .95], [.3, .98], [0, .52]]) q.ball(x, y, .12 - (y - .62) * .2, .17, '#e8433a', { seg: 8, sz: .5 }); q.ball(.02, .82, .12, .1, '#57b84a', { seg: 6 }); }),
    dog: p => { pet(p, '#c98a4b', '#fff0d8'); for (const s of [-1, 1]) p.ball(s * .6, 1.38, .1, .2, '#6f4326', { sy: 2, seg: 8 }); p.ball(0, 1.24, .58, .2, '#fff0d8', { seg: 9 }); p.ball(0, 1.32, .77, .09, INK, { seg: 6 }); p.box(0, 1, .74, .15, .2, .06, '#ff6f8a'); },
    cat: p => { pet(p, '#ffa63d', '#fff3df'); for (const s of [-1, 1]) { p.cone(s * .36, 1.76, .06, .22, .5, '#ffa63d', { seg: 4, rz: -s * .2 }); for (const k of [0, 1]) p.box(s * .46, 1.18 + k * .12, .62, .42, .03, .03, INK, { rz: s * (k ? .14 : -.08) }); } p.ball(0, 1.32, .64, .08, '#ff6f8a', { seg: 6 }); for (let i = 0; i < 6; i++) p.ball(.6 + Math.sin(i * .9) * .14, .35 + i * .2, -.3, .12, i > 4 ? '#fff3df' : '#ffa63d', { seg: 6 }); },
    cup: p => { p.cyl(0, .15, 0, .5, 1.2, '#ff7f6b', { r2: .7, seg: 18 }); p.cyl(0, .55, 0, .6, .24, '#ffffff', { r2: .64, seg: 18 }); p.cyl(0, 1.32, 0, .6, .06, '#7a4a2b', { flat: 1, seg: 16 }); p.ring(.82, .78, 0, .34, .11, '#ff7f6b', { seg: 12 }); },
    car: p => { p.soft(0, .3, 0, 2.2, .7, 1, '#ff4f5e', { b: .24 }); p.soft(-.1, .85, 0, 1.2, .65, .88, '#ff4f5e', { b: .22 }); p.box(-.1, .98, .42, .98, .4, .06, '#bdeaff'); whl(p, -.62, .32, .46, .34); whl(p, .62, .32, .46, .34); p.ball(1.05, .66, .28, .14, '#fff6b0', { seg: 7 }); },
    key: p => { p.ring(-.55, .95, 0, .4, .15, GOLD, { seg: 16 }); p.cyl(-.15, .95, 0, .12, 1.35, GOLD, { rz: -PI / 2, seg: 8 }); for (const x of [.72, 1.02]) p.box(x, .48, 0, .18, .46, .2, GOLD); },
    hat: p => { p.cyl(0, .3, 0, 1.05, .12, '#6a4ad0', { seg: 20 }); p.cyl(0, .38, 0, .62, 1.05, '#6a4ad0', { r2: .68, seg: 18 }); p.cyl(0, .4, 0, .66, .25, GOLD, { seg: 18 }); },
    hen: p => { for (const s of [-1, 1]) { p.cyl(s * .2, 0, 0, .06, .42, '#ff9a2e', { seg: 6 }); p.box(s * .2, 0, .12, .26, .06, .34, '#ff9a2e'); p.ball(s * .58, .85, -.02, .3, '#efe4d0', { sz: 1.3, seg: 8 }); } p.ball(0, .85, 0, .62, '#ffffff', { seg: 12 }); p.ball(0, 1.5, .2, .4, '#ffffff', { seg: 11 }); p.cone(0, 1.46, .52, .13, .32, '#ff9a2e', { seg: 6, rx: PI / 2 }); eyes(p, 1.6, .52, .17, .08); for (let i = 0; i < 3; i++) p.ball(0, 1.95 - Math.abs(i - 1) * .06, .02 + i * .18, .15, '#e8323f', { seg: 6 }); },
    house: p => { p.box(0, .05, 0, 1.4, .95, 1.1, '#ffe2b0'); p.roof(0, 1, 0, 1.5, .8, 1.7, RED, { ry: PI / 2 }); p.box(0, .05, .56, .4, .65, .06, '#8a5a34'); for (const s of [-1, 1]) p.box(s * .46, .45, .56, .28, .3, .06, '#8fd9ff'); p.box(.42, 1.35, 0, .22, .5, .22, '#b86a4a'); },
    mouse: p => { pet(p, '#b9b4c4', '#fff3ea'); for (const s of [-1, 1]) { p.ball(s * .52, 1.85, 0, .34, '#b9b4c4', { seg: 10, sz: .4 }); p.ball(s * .52, 1.85, .1, .22, '#ffb3c4', { seg: 8, sz: .4 }); } p.ball(0, 1.3, .66, .1, '#ff6f91', { seg: 7 }); },
  };

  // ---------- Quái Măm (nửa người trên, gốc ở miệng nồi) và bà (cả người); bà trùm khăn là ninja
  const face = (p, c, o = {}) => {
    for (const s of [-1, 1]) { p.cyl(s * .42, 1.35, -.05, .07, .55, c, { seg: 6, rz: -s * .3 }); p.ball(s * .6, 1.95, -.05, .17, GOLD, { seg: 8 }); }
    p.ball(0, .6, 0, 1, c, { seg: 16, sy: 1.05 }); p.ball(0, .1, .3, .78, '#fffbe0', { seg: 11, sy: .7 });
    for (const s of [-1, 1]) { p.ball(s * .36, 1.18, .68, .31, '#ffffff', { seg: 11 }); if (o.sick) for (const r of [.7, -.7]) p.box(s * .36, 1.13, .98, .36, .08, .05, INK, { rz: r }); else { p.ball(s * .32, 1.17, .93, .14, INK, { seg: 8 }); p.ball(s * .32 + .05, 1.23, 1.04, .05, '#ffffff', { seg: 5 }); } p.ball(s * .72, .72, .62, .15, '#ff9fb2', { seg: 7, sz: .5 }); p.ball(s * .98, .3, .42, .23, c, { seg: 8, sy: 1.2 }); }
    if (o.sick) p.ball(0, .56, .95, .2, '#7a1f3d', { seg: 8, sy: .35 }); else { p.ball(0, .56, .74, .44, '#7a1f3d', { seg: 12, sy: .62, sz: .65 }); p.ball(0, .42, .88, .26, '#ff7f9f', { seg: 9, sy: .5, sz: .6 }); for (const s of [-1, 1]) p.cone(s * .2, .56, 1.0, .09, .22, '#ffffff', { seg: 5, rx: PI, }); }
  };
  const mam = (sick = false) => p => face(p, sick ? '#c5cf7a' : LIME, { sick });
  const mamFull = p => { for (const s of [-1, 1]) p.ball(s * .42, .16, .18, .28, LIME, { seg: 8, sy: .6, sz: 1.4 }); p.at(0, .65, 0, 0, mam()); };
  const gran = p => { for (const s of [-1, 1]) p.ball(s * .45, .16, .2, .3, '#8f63c9', { seg: 8, sy: .6, sz: 1.4 }); p.at(0, .65, 0, 0, q => { face(q, LILA); q.ball(0, 1.72, -.1, .42, '#ffffff', { seg: 10 }); for (const s of [-1, 1]) q.ring(s * .36, 1.18, .99, .33, .045, '#e0478a', { seg: 14 }); q.ball(0, .02, .42, .74, '#ff9fc4', { seg: 11, sy: .7 }); for (const s of [-1, 1]) q.ball(s * .25, .05, 1.08, .09, '#ffffff', { seg: 6 }); }); };
  const ninja = p => { for (const s of [-1, 1]) { p.ball(s * .45, .16, .2, .3, '#262050', { seg: 8, sy: .6, sz: 1.4 }); p.cyl(s * .42, 2, -.05, .07, .5, LILA, { seg: 6, rz: -s * .3 }); p.ball(s * .58, 2.55, -.05, .17, GOLD, { seg: 8 }); p.ball(s * 1.05, 1, .35, .25, '#3d3580', { seg: 8, sy: 1.2 }); }
    p.ball(0, 1.22, 0, 1.08, '#3d3580', { seg: 16, sy: 1.08 }); p.ball(0, 1.72, .36, .76, LILA, { seg: 12, sy: .42 }); for (const s of [-1, 1]) { p.ball(s * .33, 1.78, .98, .23, '#ffffff', { seg: 9 }); p.ball(s * .3, 1.77, 1.16, .11, INK, { seg: 7 }); } p.cyl(0, 2, 0, .86, .2, RED, { r2: .78, seg: 16 }); p.box(.95, 1.75, -.35, .8, .2, .06, RED, { rz: -.4 }); p.box(.9, 1.5, -.35, .7, .2, .06, RED, { rz: -.9 }); p.box(0, .62, .98, 1.3, .18, .12, RED); };
  const lively = f => p => p.part(0, 0, 0, f, (g, t) => { g.scale.set(1 + Math.sin(t * 3) * .02, 1 + Math.sin(t * 3 + PI) * .035, 1); g.rotation.z = Math.sin(t * 1.6) * .05; });

  // ---------- đầu tàu nồi súp (hướng +z), toa thùng gỗ (dọc trục x), nhịp ray mang chữ
  const loco = (p, wheel) => {
    p.box(0, .5, 0, 1.8, .3, 4.6, NAVY); p.box(0, .28, 2.35, 1.8, .4, .3, GOLD); for (const s of [-1, 1]) p.ball(s * .6, .98, 2.3, .22, '#fff9c4', { seg: 8 });
    p.cyl(0, .8, .55, .98, 1.15, '#ff8a3d', { r2: 1.24, seg: 20 }); p.ring(0, 1.95, .55, 1.24, .13, GOLD, { rx: PI / 2, seg: 20 }); p.disc(0, .55, 1.14, '#4a3a3a', 1.86, { seg: 18 }); for (const s of [-1, 1]) p.ring(s * 1.28, 1.5, .55, .24, .08, GOLD, { ry: PI / 2, seg: 10 }); p.cyl(0, 1.12, .55, 1.1, .16, CREAM, { r2: 1.14, seg: 20 });
    p.cyl(0, .8, 1.95, .24, 1.7, NAVY, { seg: 9 }); p.cyl(0, 2.35, 1.95, .27, .5, RED, { r2: .55, seg: 12 }); p.cyl(0, 2.82, 1.95, .6, .1, GOLD, { seg: 12 });
    p.box(0, .8, -1.45, 1.9, .2, 1.8, RED); for (const s of [-1, 1]) p.box(s * .92, .8, -1.45, .12, .85, 1.8, RED); p.box(0, .8, -2.32, 1.9, .85, .12, RED); for (const s of [-1, 1]) p.box(s * .92, 1.62, -1.45, .2, .1, 1.9, GOLD); p.box(0, .42, -2.55, .22, .16, .4, NAVY);
    for (const s of [-1, 1]) for (const z of [1.5, .1, -1.5]) wheel(s * .96, z, .5, MINT);
  };
  const locoP = p => loco(p, (x, z, r, c) => { p.cyl(x - .13, r, z, r, .26, NAVY, { rz: -PI / 2, seg: 14 }); p.cyl(x + (x > 0 ? .1 : -.2), r, z, r * .6, .1, c, { rz: -PI / 2, seg: 9 }); });
  C.car({ id: 'tauquaimam', name: 'Tàu Quái Măm', icon: '🚂', speed: 15, seat: [0, .55, -1.15], seat2: [0, .55, -1.95], build: (p, w) => { loco(p, w); p.at(0, 1.7, .55, PI, mam()); } });
  const wagon = (l, c, load) => p => {
    p.box(0, .42, 0, 3.4, .24, 1.6, NAVY); for (const s of [-1, 1]) for (const k of [-1, 1]) whl(p, s * 1.05, .4, k * .8, .4, MINT); p.cyl(-1.6, 1.38, 0, .92, 3.2, c, { rz: -PI / 2, seg: 18 }); for (const x of [-1.62, 1.42]) p.cyl(x, 1.38, 0, .98, .22, GOLD, { rz: -PI / 2, seg: 18 });
    p.box(0, 2.2, 0, 2.5, .16, 1.15, '#8a5a34'); if (l) p.sign(0, .66, 1.02, l, { w: l.length > 1 ? 2.1 : 1.6, h: 1.44, bg: '#fffaf0', fg: INK, frame: GOLD }); if (load) load(p);
  };
  const span = (l, c, y = 0) => p => { p.box(0, y, 0, 3.04, 1.5, 1.6, c); p.box(0, y + 1.42, 0, 3.08, .16, 1.9, '#8a5a34'); for (const s of [-1, 1]) { p.box(0, y + 1.58, s * .6, 3.1, .1, .14, '#c3ccd9'); p.box(s * 1.42, y, .82, .16, 1.42, .08, CREAM); } if (l) p.sign(0, y + .02, .97, l, { w: 2.3, h: 1.5, bg: '#fffaf0', fg: INK, frame: CREAM }); };
  const pier = p => { p.box(0, 0, 0, 4.7, 1.5, 1.6, '#b9a9d8'); p.box(0, 1.42, 0, 4.7, .16, 1.9, '#8a5a34'); for (const s of [-1, 1]) { p.box(0, 1.58, s * .6, 4.7, .1, .14, '#c3ccd9'); p.cyl(s * 1.1, 0, .72, .62, .2, '#6b5a94', { rx: PI / 2, seg: 14, flat: 1 }); } };
  const suitcase = p => { p.soft(0, 0, 0, 1.5, 1.05, .6, '#ff8f70', { b: .14 }); for (const s of [-1, 1]) p.box(s * .45, 0, 0, .13, 1.08, .64, '#7a4a2c'); p.ring(0, 1.1, 0, .2, .07, '#7a4a2c', { seg: 9 }); };
  const tile = (l, w = 1.5) => p => { p.soft(0, 0, 0, w, 1.6, .3, GOLD, { b: .1 }); p.sign(0, .14, .18, l, { w: w - .24, h: 1.32, bg: '#fffaf0', fg: INK, board: false }); };
  const cloud = p => { for (const [x, y, r] of [[0, 0, .6], [.5, -.1, .42], [-.5, -.05, .45], [.1, .4, .4]]) p.ball(x, y, 0, r, '#ece6ff', { seg: 8, flat: 1 }); };
  const bubble = (c, l) => p => { p.ball(0, 0, 0, .55, c, { seg: 11 }); p.ball(-.2, .24, .44, .12, '#ffffff', { seg: 6, flat: 1 }); if (l) p.sign(0, -.42, .58, l, { w: .84, h: .84, bg: 'none', fg: INK, board: false }); };
  const BUB = ['#bfeaff', '#ffd3ea', '#d9f7c4', '#fff0b0', '#ddd0ff'];
  const dart = c => p => p.part(0, 1.25, 0, q => { for (let i = 0; i < 4; i++) q.raw(new q.T.ConeGeometry(.42, 1.25, 4).translate(0, .62, 0), 0, 0, 0, 1, 1, .3, i % 2 ? c : '#dfe6f2', { rz: i * PI / 2, flat: 1 }); q.ball(0, 0, 0, .3, c, { seg: 8, sz: .5 }); }, (g, t) => { g.rotation.z = t * 1.8; });
  // ngôi nhà cái nồi của bà
  const potHouse = p => { p.cyl(0, 0, 0, 2.3, 3.1, '#ff7a5c', { r2: 2.7, seg: 26 }); p.cyl(0, 1.4, 0, 2.5, .3, '#ffe08a', { r2: 2.54, seg: 26 }); p.ring(0, 3.1, 0, 2.7, .2, GOLD, { rx: PI / 2, seg: 26 }); p.ball(0, 3.2, 0, 2.6, '#ffb74d', { seg: 20, sy: .42 }); p.ball(0, 4.5, 0, .42, RED, { seg: 10 }); for (const s of [-1, 1]) { p.ring(s * 2.75, 2.1, 0, .55, .17, GOLD, { ry: 0, seg: 14 }); p.cyl(s * 1.45, 1.95, 1.92, .5, .16, CREAM, { rx: PI / 2, ry: 0, seg: 14 }); p.cyl(s * 1.45, 1.95, 2.0, .36, .16, '#8fd9ff', { rx: PI / 2, seg: 14 }); } p.box(0, 0, 2.3, 1.7, 2.3, .4, CREAM); p.box(0, 0, 2.38, 1.3, 2.05, .4, '#8a5a34'); p.ball(.4, 1, 2.62, .1, GOLD, { seg: 6 }); };
  // cổng ga: hai cột tre, biển mật khẩu, hai cánh trượt sang bên khi mở
  const gate = (w, st) => p => { for (const s of [-1, 1]) { p.cyl(s * 2.7, 0, -2.4, .34, 4.7, '#58b368', { seg: 9 }); for (const y of [1.2, 2.5, 3.8]) p.cyl(s * 2.7, y, -2.4, .39, .12, '#3f8f4e', { seg: 9 }); } p.box(0, 4.5, -2.4, 6.8, .4, .7, RED); p.box(0, 4.85, -2.4, 7.4, .28, .9, NAVY); p.sign(0, 2.75, -1.86, w, { w: 3.8, h: 1.75, bg: '#fffaf0', fg: INK, frame: GOLD }); for (const s of [-1, 1]) p.part(s * 1.18, .1, -2.4, q => { q.box(0, 0, 0, 2.3, 2.5, .2, '#c98a4b'); for (const y of [.4, 1.2, 2]) q.box(0, y, .12, 2.3, .16, .08, '#8a5a34'); q.ball(-s * .85, 1.2, .2, .13, GOLD, { seg: 6 }); }, g => { if (st.on) { st.u = Math.min(1, st.u + .02); g.position.x = s * (1.18 + st.u * 2.6); } }); };

  async function steps(m, lv) {
    const TR = C.blocks.train, GA = C.blocks.build, HO = C.blocks.art, L1 = lv === 1, me = C.player, W0 = C.W, hold = () => { if (!me.frozen) C.freeze(true); }, free = () => { m.shot(null); while (me.frozen) C.freeze(false); };
    const tick = f => { W0.ticks.add(f); const off = () => W0.ticks.delete(f); m.clean(off); return off; };
    tick(() => { if (me.held) me.held.rotation.y = 0; });                        // món đội trên đầu luôn quay mặt về phía máy quay
    let cx = TR.x, bz = TR.z; const set = b => { cx = b.x; bz = b.z; m.at = { x: cx, z: bz + 9.6 }; }, VIEW = () => ({ x: cx, z: bz + 5, y: 1.7, yaw: 0, dist: 23, pitch: .56 });
    const hop = (r, h = .6) => { const y0 = r.y0; bg(m.tween(340, u => { r.g.position.y = y0 + Math.sin(u * PI) * h; })); };
    const poof = (x, h, z, s = 1, b = cloud, ms = 800) => { const c = m.prop(b, x, h, z, { shadow: false }); bg(m.tween(ms, u => { c.g.position.y = h + u * 2.2; c.g.scale.setScalar(Math.max(.01, s * (.35 + u) * (1 - u * u * .92))); }).then(() => c.remove())); };
    const ago = async (b, x, h, z, tx, ty, tz, ms, arc, s = 1) => { const r = m.prop(b, x, h, z, { shadow: false, s }); await r.move(tx, ty, tz, ms, arc); r.remove(); };
    const lastAt = () => { const s = m._last; return s ? { x: s.x, z: s.z, s } : { x: me.x, z: me.z }; };
    set(TR); const TZ = bz + .9, X0 = cx - 9.2, sx = i => cx - 5.25 + i * 3.1, H = 1.55;      // đường ray trên cầu thấp, đầu tàu đợi ở bệ bên trái

    // đi ngang qua món nào thì nghe tên món ấy
    let near = null; const names = () => { let last = null; near = null; return tick(() => { if (me.frozen || G.isSpeaking()) return; const s = W0.pads.filter(q => q.o.w && !q.off).map(q => ({ q, d: hyp(q.x - me.x, q.z - me.z) })).sort((a, b) => a.d - b.d)[0]; if (!s || s.d > 3) { last = null; return; } if (s.q === last || s.d < 1.3) return; last = s.q; near = s.q.o.w; hop(s.q.pad, .4); if (C.log) C.log([EN(s.q.o.w)], m.d); G.say(EN(s.q.o.w)); }); };
    const spots = () => G.shuffle([[-8.6, 6.4], [-3, 6], [3, 6], [8.6, 6.4], [-6.6, 10.6], [6.6, 10.6], [0, 9.4]]).map(([x, z]) => ({ x: cx + x + Math.random() * .6 - .3, z: bz + z }));

    // ========== MỞ: tiếng rột rột trong nồi than
    const head = m.prop(locoP, X0, H, TZ, { ry: PI / 2, sr: 1.6 }), cap = m.prop(p => { p.ball(0, .1, 0, 1.2, '#4a4666', { seg: 14, sy: .35 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i) * .7, .4, Math.sin(i) * .6, .32, i % 2 ? '#625c80' : '#4a4666', { seg: 6 }); }, X0 + .55, H + 1.8, TZ, { shadow: false }), pr = m.prop(pier, X0, 0, TZ, { shadow: false });
    let q = null; const Q = (b, x = X0 + .55) => { if (q) q.remove(); q = m.prop(lively(b), x, H + 1.68, TZ, { shadow: false }); };
    let shake = true; const off = tick(t => { if (shake) { cap.g.rotation.z = Math.sin(t * 17) * .09; cap.g.position.y = H + 1.94 + Math.abs(Math.sin(t * 11)) * .2; } });
    await m.go({ x: X0 + 2.6, z: bz + 5.2 }, { say: T.knock, icon: '❓', r: 2.4 }); hold(); m.shot({ x: X0 + 1.6, z: TZ + 1, y: 2.6, yaw: 0, dist: 11, pitch: .26 }); shake = false; off(); me.yaw = -2.4;
    bg(cap.move(X0 + 5, 0, TZ + 5, 700, 3).then(() => cap.remove())); Q(mam()); q.y0 -= 1.6; G.sfx('pop'); bg(q.move(X0 + .55, H + 1.68, TZ, 450, 1)); await m.say(T.me, '👾'); free();

    // Quái nhai một món bay từ chỗ bé tới miệng
    const eat = async (w, x, z, s = 1) => { await ago(D[w], x, .4, z, q.x, H + 2.1, TZ + .9, 620, 2.6, s); G.sfx('pop'); bg(m.tween(700, u => { q.g.scale.set(1 + Math.sin(u * 19) * .1, 1 - Math.sin(u * 19) * .12, 1); })); };
    const rails = []; const lay = (i, l, x, z) => { const r = m.prop(span(l, COL[i % 6]), x == null ? sx(i) : x, 0, z == null ? TZ : z, { shadow: false }); rails[i] = r; return r; };

    // ========== HỒI 1: đường ray chữ cái
    if (lv < 3) {
      const f = L1 ? rnd(0, 3) : rnd(4, 18), seq = AZ.slice(f, f + 5), extra = L1 ? [] : [AZ[f + (Math.random() < .5 ? -1 : 6)]]; lay(0, seq[0]);
      await m.order({ key: `ray-${low(seq[0])}-${low(seq[4])}`, label: `Nối đường ray ${seq[0]} đến ${seq[4]}`, at: { x: cx, z: bz + 11.2 }, shot: { ...VIEW(), z: bz + 5.8 }, gap: L1 ? 5 : 4.5, lift: false, items: [...seq.slice(1).map((x, pos) => ({ x, pos })), ...extra.map(x => ({ x }))].map((o, i) => ({ ...o, color: '#fff0b0', build: p => p.at(0, .1, -1.6, 0, span(o.x, o.pos == null ? COL[0] : COL[(o.pos + 1) % 6]), 1.15) })),
        ask: again => m.say(again ? [P.start, L(seq[0])] : [T.lay, P.start, L(seq[0])]), explain: (o, k) => m.say([P.isThis, L(o.x), P.pass, L(seq[k]), P.sing]), brief: (o, k) => [P.pass, L(seq[k]), P.then, L(seq[k + 1])],
        placed: async (o, k) => { const a = lastAt(); if (a.s) a.s.pad.g.visible = false; const r = lay(k + 1, o.x, a.x, a.z - 1.5); await Promise.all([r.move(sx(k + 1), 0, TZ, 600, 2.4), m.say(L(o.x))]); } });
    } else if (coin()) {
      const i = rnd(3, 22), d = one([1, -1]), x = AZ[i]; lay(2, x); lay(2 + d, '?');
      await m.choose({ key: `${d < 0 ? 'truoc' : 'sau'}-${low(x)}`, label: `Chữ đứng ngay ${d < 0 ? 'trước' : 'sau'} ${x}`, at: { x: cx, z: bz + 11.2 }, shot: { ...VIEW(), z: bz + 5.8 }, gap: 6, options: [d, -d, 2 * d].map((z, j) => ({ z, ok: z === d, color: '#fff0b0', build: p => p.at(0, .1, -1.6, 0, span(AZ[i + z], COL[j * 2]), 1.15) })),
        ask: () => m.say([d < 0 ? P.before : P.next, L(x)]), explain: o => [P.chose, L(AZ[i + o.z]), Math.abs(o.z) === 2 ? P.two : o.z < 0 ? P.isB : P.isA], brief: () => (d < 0 ? [L(AZ[i - 1]), P.then, L(x)] : [L(x), P.then, L(AZ[i + 1])]),
        after: async () => { const a = lastAt(); if (a.s) a.s.pad.g.visible = false; rails[2 + d].remove(); const r = lay(2 + d, AZ[i + d], a.x, a.z - 1.5); await r.move(sx(2 + d), 0, TZ, 600, 2.4); G.sfx('pop'); [0, 1, 3, 4].forEach(k => { if (k !== 2 + d) lay(k, AZ[i - 2 + k]); }); for (const k of [1, 2, 3]) { hop(rails[k], .4); await m.say(L(AZ[i - 2 + k])); } } });
    } else {
      const f = rnd(3, 18), n = 5, seq = AZ.slice(f, f + n), bad = rnd(1, 3), wrong = AZ[one([f - 2, f + n + 1])], put = i => (i === bad ? wrong : seq[i]), z = TZ + 2.4; let cur = 0;
      await m.collect({ key: `loi-${low(seq[0])}-${bad}`, label: 'Tìm biển sai: ' + seq.map((_, i) => put(i)).join(' '), shot: VIEW(), spots: seq.map(() => ({ get x() { return sx(cur); }, z })), items: seq.map((_, i) => ({ i, ok: i === bad, get build() { cur = i; return p => p.at(0, 0, -2.4, 0, span(put(i), COL[i])); } })),      // khung xáo món rồi mới hỏi chỗ: mỗi nhịp phải về đúng chỗ của nó
        ask: P.bug, explain: o => [...(o.i && o.i - 1 !== bad ? [L(put(o.i - 1))] : []), L(put(o.i)), P.fine, P.read], brief: () => [P.read, ...seq.slice(0, bad).map(L), P.then, L(seq[bad])],
        found: async () => { await ago(span(wrong, COL[bad]), sx(bad), 0, TZ, sx(bad) + 3, 12, TZ - 3, 700, 2); G.sfx('pop'); const r = lay(bad, seq[bad], sx(bad), TZ - 1); r.y0 = 7; bg(r.move(sx(bad), 0, TZ, 600)); await m.say([P.must, L(seq[bad])]); }, after: () => { seq.forEach((l, i) => { if (i !== bad) lay(i, l); }); } });
    }

    // ========== HỒI 2: đút món đúng âm vào nồi, Quái ợ thì tàu chạy
    {
      const mid = lv === 3 && coin() ? 1 : 0, foods = mid ? [...FOOD, 'bed'] : FOOD, t = one(mid ? ['u', 'e'] : L1 ? ['s', 'm', 'b'] : lv === 2 ? ['s', 'p', 'k'] : ['s', 'm', 'b', 'p', 'k']), good = any(foods.filter(w => W[w][mid] === t), 3), pool = foods.filter(w => SND[W[w][mid]] && far(mid, W[w][mid], t)), trap = lv === 2 ? any(pool.filter(w => W[w][2] === t), 1) : [], stop = names();
      if (lv < 3) await m.collect({ key: 'dut-' + t, label: `Đút món có âm đầu /${t}/`, skill: 'ph.dau', shot: VIEW(), spots: spots(), items: [...good.map(w => ({ w, ok: true, build: D[w] })), ...[...trap, ...any(pool.filter(w => !trap.includes(w) && W[w][2] !== t), 3 - trap.length)].map(w => ({ w, ok: false, build: D[w] }))],
        ask: again => m.say(again ? [P.s0, S(t)] : [T.burp, P.s0, S(t), T.near], '👾'), explain: o => [P.you, EN(o.w), P.p0, S(W[o.w][0]), ...(W[o.w][2] === t ? [P.swap0] : [P.likes, S(t)])], brief: () => [P.likes, S(t), TIP[t]],
        found: async o => { const a = lastAt(); await Promise.all([eat(o.w, a.x, a.z), near === o.w ? null : m.say(EN(o.w))]); }, after: () => m.say(P.yum, '👾') });
      else {
        const bad = one(pool), sick = mid ? P.sick1 : P.sick, is = mid ? P.p1 : P.p0; Q(mam(true)); const list = [...good, bad];
        await m.collect({ key: `dau${mid}-${t}-${bad}`, label: `Món khác âm ${mid ? 'giữa' : 'đầu'}: ${good.join(', ')} / ${bad}`, skill: 'ph.dau', shot: VIEW(), spots: spots(), items: list.map(w => ({ w, ok: w === bad, build: D[w] })),
          ask: again => m.say(again ? [sick, P.out] : [sick, P.out, T.near]), explain: o => [P.you, EN(o.w), is, S(t), P.sameS, EN(good.find(w => w !== o.w)), P.odd], brief: () => list.flatMap(w => [EN(w), S(W[w][mid])]),
          found: async o => { const a = lastAt(); await Promise.all([ago(D[o.w], a.x, .4, a.z, a.x + 9, 9, a.z - 8, 800, 2), m.say([EN(o.w), is, S(W[o.w][mid])])]); }, after: async () => { Q(mam()); await m.say(P.well); } });
      }
      stop();
      // xà bông! Quái ợ ra bong bóng, tàu lăn qua từng chữ
      hold(); m.shot({ x: cx - 4, z: TZ + 1, y: 2.4, yaw: 0, dist: 15, pitch: .28 }); bg(m.walk(cx + 1, bz + 8)); await Promise.all([ago(D.soap, cx, 6, TZ + 5, q.x, H + 2.1, TZ + .9, 900, 1.5), m.say(EN('soap'))]); G.sfx('pop');
      bg(m.tween(1000, u => { const k = Math.sin(u * PI); q.g.scale.set(1 + k * .4, 1 + k * .22, 1 + k * .3); })); for (let i = 0; i < 9; i++) { poof(q.x + 1.4 + (i % 3) * .5, H + 3.2 + (i % 4) * .4, TZ + .6, 1.1 + (i % 3) * .35, bubble(BUB[i % 5]), 1500 + i * 170); }
      const talk = bg(m.say(T.foam, '👾')); await m.nap(700); m.shot({ x: cx, z: TZ + 2, y: 2.4, yaw: 0, dist: 20, pitch: .34 }); let k = -1; const x1 = sx(4), d = x1 - X0;
      await m.tween(3400, u => { const x = X0 + d * u; head.g.position.x = x; q.g.position.x = x + .55; const i = Math.floor((x + 1.5 - sx(0)) / 3.1); if (i > k && i < 5) { k = i; hop(rails[i], .22); G.sfx('star'); poof(x + 1.9, H + 3, TZ, .9, bubble(BUB[i % 5]), 1300); } }); head.x = x1; q.x = x1 + .55; await talk; free();
    }

    // ========== HỒI 3: xếp vali, đón khách
    rails.forEach((x, i) => { x.remove(); rails[i] = m.prop(span('', COL[i % 6]), sx(i), 0, TZ, { shadow: false }); });      // đường ray xong việc thì cất biển, khỏi lẫn với chữ trên toa
    const load = [], into = (b, s = 1) => { const a = lastAt(); return ago(b, me.x, 2.6, me.z, a.x, 1.6, a.z - 1.6, 520, 1.6, s); };
    if (lv < 3) {
      const set3 = one(L1 ? SAME : DIFF), cs = any(COL, 3);
      await m.sort({ key: 'vali-' + set3.join('').toLowerCase(), label: `Chữ hoa, chữ thường: ${set3.join(', ')}`, shot: VIEW(), gap: 7, bins: set3.map((x, i) => ({ id: x, color: '#fff0b0', build: p => p.at(0, .1, -1.9, 0, wagon(x, cs[i])) })), items: set3.map(x => ({ bin: x, html: low(x), build: suitcase })),
        ask: T.bags, explain: (it, b) => [P.carIs, L(b.id), P.need, L(it.bin), flip(low(it.bin), low(b.id)) ? P.belly : P.shape], brief: it => [P.need, L(it.bin), P.shape], placed: async it => { await Promise.all([into(suitcase), m.say(L(it.bin))]); }, after: L1 ? P.same : undefined });
      load.push(p => p.at(-.7, 2.36, 0, .2, suitcase), p => p.at(.7, 2.36, 0, -.2, suitcase));
    }
    if (lv === 2) {
      const two = one([['t', 'n'], ['g', 's'], ['k', 'n'], ['p', 's']]), items = two.flatMap(t => any(RIDE[t], 2).map(w => ({ w, bin: t, build: D[w] }))), cs = any(COL, 2); let S0 = [];
      await m.sort({ key: 'cuoi-' + two.join(''), label: `Chia theo âm cuối: /${two[0]}/ /${two[1]}/`, skill: 'ph.dau', shot: VIEW(), gap: 9, bins: two.map((t, i) => ({ id: t, color: '#fff0b0', build: p => p.at(0, .1, -1.9, 0, wagon(show(t), cs[i])) })), items,
        ask: async again => { if (!again) await m.say(T.endS); S0 = W0.pads.filter(s => two.includes(s.o.id)).sort((a, b) => a.x - b.x); for (const s of S0) { hop(s.pad, .5); await m.say(S(s.o.id)); } }, show: it => m.say(EN(it.w)),
        explain: (it, b) => [T.wagS, S(b.id), EN(it.w), P.p2, S(it.bin)], brief: it => [EN(it.w), P.p2, S(it.bin), TIP[it.bin]], placed: async it => { await Promise.all([into(D[it.w]), m.say(S(it.bin))]); } });
      const w = any(items, 2).map(i => i.w); load.splice(0, 1, p => { p.at(-.72, 2.36, 0, 0, D[w[0]], .85); p.at(.72, 2.36, 0, 0, D[w[1]], .85); });
    }
    if (lv === 3) {
      // biển số: ghép tên chữ, khách bí mật hiện ra
      const w = one(Object.keys(PLATE)), bx = cx - 2.5, frame = m.prop(p => { p.soft(0, 0, 0, 5.6, 2.1, .3, NAVY, { b: .12 }); for (const s of [-1, 1]) p.cyl(s * 2.3, -3.4, 0, .16, 3.5, '#8a5a34', { seg: 7 }); for (let i = 0; i < 3; i++) p.box((i - 1) * 1.7, .25, .16, 1.5, 1.6, .06, '#8f84c4', { flat: 1 }); }, bx, 3.6, TZ + 1.5, { shadow: false }), ts = [];
      await m.order({ key: 'bienso-' + w, label: `Nghe tên chữ, ghép biển số ${up(w)}`, shot: { ...VIEW(), y: 2.4 }, gap: 5.2, lift: false, items: [...[...w].map((x, pos) => ({ x: up(x), pos })), { x: PLATE[w] }].map(o => ({ ...o, build: p => p.at(0, .2, -.9, 0, tile(o.x), 1.4) })),
        ask: again => m.say([again ? P.again : P.plate, ...[...w].map(L)]), explain: o => [P.chose, L(o.x), P.again, ...[...w].map(L)], brief: (o, k) => [P.need, L(w[k])], placed: async (o, k) => { const a = lastAt(); if (a.s) a.s.pad.g.visible = false; const r = m.prop(tile(o.x), a.x, .4, a.z - .9, { shadow: false }); ts.push(r); await Promise.all([r.move(bx + (k - 1) * 1.7, 3.85, TZ + 1.78, 520, 1.5), m.say(L(o.x))]); },
        after: async () => { m.shot({ x: cx, z: bz + 4, y: 2, yaw: 0, dist: 14, pitch: .34 }); poof(cx + 3.4, 1, bz + 3.4, 2); G.sfx('star'); const r = m.prop(D[w], cx + 3.4, 0, bz + 3.4, { s: 1.35 }); hop(r, 1); await m.say([P.word, EN(w)]); r.remove(); } }); frame.remove(); ts.forEach(r => r.remove());
      // một từ giống đoàn tàu: âm nằm ở toa đầu, toa giữa hay toa cuối
      const ps = G.shuffle([0, 1, 2]), its = any(['sun', 'cup', 'pig', 'bed', 'dog', 'map', 'hen', 'bus', 'cat', 'sock'], 3).map((x, i) => ({ w: x, pos: ps[i], bin: 't' + ps[i], build: D[x] })), SP = [-7.4, 0, 7.4], dots = i => `<div style="display:flex;gap:9px;align-items:center;padding:4px 2px">${[0, 1, 2].map(k => `<i style="width:${k === i ? 40 : 24}px;height:${k === i ? 40 : 24}px;border-radius:50%;box-sizing:border-box;border:5px solid ${INK};background:${k === i ? '#ff4f7b' : '#fff'}"></i>`).join('')}</div>`;
      const home = () => { C.pal.spot = { x: cx + 3.2, z: bz + 14.8 }; return C.auto && C.auto !== 'walk' ? (C.tp(cx, bz + 14), m.nap(20)) : m.walk(cx, bz + 14); }; hold(); m.shot(VIEW()); C.san = m.at; bg(m.tween(1500, u => { const x = head.x + (X0 - head.x) * u; head.g.position.x = x; head.g.rotation.y = -PI / 2; q.g.position.x = x - .55; })); await home();      // tàu lùi về bên trái: toa đầu ở bên trái
      await m.sort({ key: 'cho-' + its.map(i => i.w + i.pos).join('-'), label: 'Âm ở đầu, giữa hay cuối từ: ' + its.map(i => `/${W[i.w][i.pos]}/ trong ${i.w}`).join(', '), skill: 'ph.dau', bins: [0, 1, 2].map(i => ({ id: 't' + i, i, at: { x: cx + SP[i], z: bz + 6 }, color: '#fff0b0', y: 4.1, html: dots(i), cls: 'item', build: p => p.at(0, .1, -2, 0, wagon('', COL[i * 2])) })), items: its,
        ask: again => (again ? null : m.say(T.worm)), show: it => m.say([P.inw, EN(it.w), P.find, S(W[it.w][it.pos])]), explain: async (it, b) => { await m.say([P.part, S(W[it.w][b.i]), P.seek, S(W[it.w][it.pos])]); await home(); }, brief: async it => { for (const i of [0, 1, 2]) { const s = W0.pads.find(s => s.o.id === 't' + i); if (s) hop(s.pad, .5); await m.say(S(W[it.w][i])); } await m.say(EN(it.w)); await home(); },
        placed: async it => { await Promise.all([into(D[it.w]), m.say(S(W[it.w][it.pos]))]); await home(); } });
      load.push(p => p.at(0, 2.36, 0, 0, D[w], .95), p => { p.at(-.72, 2.36, 0, 0, D[its[0].w], .85); p.at(.72, 2.36, 0, 0, D[its[1].w], .85); });
    }

    // ========== HỒI 4: lái tàu tới cổng ga
    [head, q, pr, ...rails].forEach(r => r && r.remove()); hold(); m.shot({ x: cx, z: bz + 7, y: 1.8, yaw: 0, dist: 17, pitch: .42 }); C.pal.spot = null; if (!C.auto) await m.walk(cx + 4.5, bz + 12);
    free(); const go = m.ride('tauquaimam', { at: { x: cx, z: bz + 10 }, say: T.drive }), eng = W0.garage[W0.garage.length - 1], tail = [0, 1].map(i => Object.assign(m.prop(wagon('', COL[i * 2 + 1], load[i % load.length]), cx, 0, bz + 5.6 - i * 4.1, { sr: 1.5 }), { tx: cx, tz: bz + 5.6 - i * 4.1 })), foam = range(7).map(i => m.prop(bubble(BUB[i % 5]), cx, -3, bz, { shadow: false }));
    tick(now => {
      let a = { x: eng.x - Math.sin(eng.yaw) * .3, z: eng.z - Math.cos(eng.yaw) * .3 }; tail.forEach((r, i) => { let dx = a.x - r.tx, dz = a.z - r.tz, d = hyp(dx, dz) || 1; const len = i ? 4 : 4.4; if (d > 14) { r.tx = a.x - Math.sin(eng.yaw) * len; r.tz = a.z - Math.cos(eng.yaw) * len; dx = a.x - r.tx; dz = a.z - r.tz; d = len; } const k = (d - len) / d; r.tx += dx * k; r.tz += dz * k; r.g.position.set(r.tx, .14, r.tz); r.g.rotation.y = Math.atan2(-dz, dx); a = { x: r.tx, z: r.tz }; });
      foam.forEach((b, i) => { const n = now * .55 + i / 7, u = n % 1; if (b.n !== Math.floor(n)) { b.n = Math.floor(n); b.bx = eng.x + Math.sin(eng.yaw) * 1.95; b.bz = eng.z + Math.cos(eng.yaw) * 1.95; } b.g.position.set(b.bx + Math.sin(u * 7 + i) * .5, 3.2 + u * 3.6, b.bz); b.g.scale.setScalar(Math.max(.01, Math.sin(u * PI) * (.7 + (i % 3) * .3))); });
    });
    await go; set(GA); m.at = { x: cx, z: bz + 8 }; const nj = m.prop(lively(ninja), cx, 0, bz + 1.6, { s: 1.15 });
    await m.go({ x: cx - 1, z: bz + 13 }, { icon: '⛩️', r: 4 }); const words = L1 ? FARW : NEARW, w1 = one(Object.keys(words).filter(w => !MEMO.includes(w) || lv < 3)), clue = (w, x) => (low(w[0]) !== low(x[0]) ? [P.first, L(w[0])] : [P.last, L(w[w.length - 1])]);
    let used = ''; const gates = l => l.map(([w, ok]) => { const st = { u: 0, on: false }; return { w0: w, ok, st, build: gate(w, st) }; }), openUp = o => { o.st.on = true; hop(nj, 1.2); };
    if (lv < 3) await m.choose({ key: 'nghe-' + w1, label: `Nghe "${w1}", chọn cổng`, skill: 'ph.tumat', options: gates([[w1, true], ...any(words[w1], 2).map(x => [x, false])]), ask: again => m.say(again ? [P.mk, EN(w1)] : [T.ninja, P.mk, EN(w1)], '🥷'), explain: o => [P.you, EN(o.w0), ...clue(w1, o.w0), P.mk, EN(w1)], after: async o => { openUp(o); await m.say([P.opened, EN(w1)]); } });
    else {
      const [pre, k, post, full, ...x] = one(SEN); used = full; const sen = m.label(`<div class="CT-c item" style="font-size:52px;display:block">${pre} <span style="display:inline-block;min-width:110px;border-bottom:8px solid #ff8a2b">&nbsp;</span> ${post}.</div>`, { x: cx, y: .2, z: bz + 10.4 }, { far: 300, ref: 26, max: 1 }), parts = async () => { await m.say(EN(pre)); G.sfx('pop'); await m.nap(600); await m.say(EN(post)); };
      await m.choose({ key: `dien-${k}-${low(pre).replace(/ /g, '-')}`, label: `Điền từ "${k}": ${full}`, skill: 'ph.tumat', options: gates([[k, true], ...x.map(v => [v, false])]), ask: async again => { if (!again) await m.say(P.gap, '🥷'); await parts(); }, explain: o => [P.you, EN(o.w0), VI[o.w0], P.noFit], brief: () => [EN(full), VI[k]], after: async o => { openUp(o); sen.el.innerHTML = `<div class="CT-c item" style="font-size:52px;background:#d9ffc9">${full}</div>`; await m.say([P.opened, EN(full)]); } }); sen.remove();
    }

    // ========== HỒI 5: ga cuối, ngôi nhà cái nồi
    set(HO); m.at = { x: cx, z: bz + 8.6 }; m.prop(potHouse, cx, 0, bz + .9, { sr: 2.8 }); nj.remove(); const n2 = m.prop(lively(ninja), cx + 6, 0, bz + 2.6, { s: 1.15 });
    await m.go({ x: cx - 9.5, z: bz + 15.5 }, { icon: '🏁', r: 4 }); m.unride(); foam.forEach(b => { b.g.visible = false; }); await m.go({ x: cx, z: bz + 12 }, { say: T.home, icon: '🍲', r: 3 });
    if (lv < 3) {
      const w = one(Object.keys(words).filter(x => x !== w1 && !words[w1].includes(x)).concat(L1 ? ['my', 'go'].filter(x => x !== w1) : [])), l = words[w], n = L1 ? 3 : 4;
      await m.collect({ key: 'phi-' + w, label: `Tìm mọi chữ "${w}"`, skill: 'ph.tumat', shot: { x: cx, z: bz + 6, y: 1.6, yaw: 0, dist: 22, pitch: .56 }, spots: spots(), items: [...Array(3).fill([w, true]), ...range(n).map(i => [l[i % l.length], false])].map(([v, ok], i) => ({ v, ok, y: 2.5, html: `<span style="font-size:50px">${v}</span>`, build: dart(COL[i % 6]) })),
        ask: () => { hop(n2, 1); return m.say([P.dart, EN(w)], '🥷'); }, explain: o => [P.dartX, EN(o.v), ...clue(w, o.v)], found: () => m.say(EN(w)), after: P.trick });
    } else {
      // khói che bảng rồi bé xếp lại: khi thì từng chữ cái của một từ, khi thì từng từ của một câu bốn từ
      const cau = coin(), sen = cau ? one(SEN.filter(o => o[3] !== used && o[3].split(' ').length === 4)) : null, w = cau ? sen[3] : one(MEMO), toks = cau ? w.slice(0, -1).split(' ') : [...w], n = toks.length, tw = cau ? 2.75 : 1.75, big = cau ? 2.5 : 1.5, dec = cau ? [sen[4]] : any([...'aehmnostuwy'].filter(x => !w.includes(x)), 2);
      const mieng = (x, k) => tile(cau && k === n - 1 ? x + '.' : x, big), read = x => (cau ? EN(ONE(x)) : L(x)), y = 4.9, X = i => cx + (i - (n - 1) / 2) * tw, zz = bz + 3.9, frame = m.prop(p => { p.soft(0, 0, 0, n * tw + .6, 2.1, .3, NAVY, { b: .12 }); for (const s of [-1, 1]) p.cyl(s * n * tw * .457, -4.9, 0, .16, 5, '#8a5a34', { seg: 7 }); }, cx, y, zz, { shadow: false }); let ts = [], done = 0;
      const wipe = k => { ts.slice(k).forEach(r => r.remove()); ts = ts.slice(0, k); }, peek = async t => { const k = done; wipe(k); toks.slice(k).forEach((x, i) => ts.push(m.prop(mieng(x, k + i), X(k + i), y + .24, zz + .28, { shadow: false }))); await m.say([t, EN(w)], '🥷'); await m.nap(cau ? 2500 : 1500); G.sfx('pop'); for (let i = 0; i < 5; i++) poof(cx + (i - 2) * n * tw / 5, y + .6, zz + .8, 2); wipe(k); };
      await m.order({ key: cau ? 'xep-' + low(w.slice(0, -1)).replace(/ /g, '-') : 'nho-' + w, label: cau ? `Nhớ và xếp lại câu: ${w}` : `Nhớ và xếp lại chữ "${w}"`, skill: 'ph.tumat', shot: { x: cx, z: bz + 6, y: 2.6, yaw: 0, dist: 23, pitch: .5 }, gap: cau ? 4.6 : n > 3 ? 4 : 4.6, lift: false, items: [...toks.map((x, pos) => ({ x, pos })), ...dec.map(x => ({ x }))].map(o => ({ ...o, build: p => p.at(0, .2, -.9, 0, mieng(o.x, o.pos), 1.4) })),
        ask: async again => { await peek(again ? P.look : P.see); if (!again) await m.say(P.hide); }, explain: async o => { await m.say([cau ? P.you : P.chose, read(o.x)]); await peek(P.look); }, brief: () => peek(P.look), placed: async (o, k) => { done = k + 1; const a = lastAt(); if (a.s) a.s.pad.g.visible = false; const r = m.prop(mieng(o.x, k), a.x, .4, a.z - .9, { shadow: false }); ts.push(r); await Promise.all([r.move(X(k), y + .24, zz + .28, 520, 1.4), m.say(read(o.x))]); }, after: () => m.say([P.opened, EN(w)]) }); frame.remove(); wipe(0);
    }

    // ========== KẾT: ninja bỏ khăn ra là bà; bong bóng chữ bay khắp sân
    hold(); await m.walk(cx - 3, bz + 9.2); me.yaw = PI * .75; C.pal.spot = { x: cx - 5, z: bz + 8.6 }; m.shot({ x: cx + 1, z: bz + 4.6, y: 2.3, yaw: 0, dist: 14, pitch: .27 });
    await n2.move(cx + 3.6, 0, bz + 4.8, 800, 1.6); for (let i = 0; i < 4; i++) poof(n2.x + (i - 1.5) * .7, .8 + (i % 2), n2.z + .8, 2); G.sfx('star'); n2.remove(); const ba = m.prop(lively(gran), cx + 3.6, 0, bz + 4.8, { s: 1.25 }); hop(ba, 1); await m.say(T.gran, '👵');
    W0.garage = W0.garage.filter(c => c !== eng); C.unshadow(eng.g); C.scene.remove(eng.g); m.prop(locoP, eng.x, 0, eng.z, { ry: eng.yaw, sr: 2.2 }); const be = m.prop(lively(mamFull), eng.x, 1.6, eng.z, { s: .95 });      // Quái nhảy ra khỏi nồi
    await Promise.all([be.move(cx + 1, 0, bz + 5, 1300, 2.6), m.say(T.why, '👵')]); hop(be, 1); hop(ba, .8);
    m.shot({ x: cx + .5, z: bz + 4.6, y: 3.6, yaw: 0, dist: 18, pitch: .22 }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); me.anim = 'cheer'; C.pal.anim = 'cheer'; bg(m.tween(900, u => { const k = Math.sin(u * PI); be.g.scale.set(.95 + k * .4, .95 + k * .25, .95 + k * .3); }));
    range(14).forEach(i => { const x = cx - 7 + i * 1.1, z = bz + 4 + (i % 3) * 1.3, b = m.prop(bubble(BUB[i % 5], AZ[i]), cx + 1.2, 1.8, bz + 6, { shadow: false, s: 1.15 }); bg(b.move(x, 1.6 + (i * 7 % 5) * 1.05, z, 900 + i * 70, 1.2).then(() => b.move(x + 1, 5.6 + (i % 4), z, 3600)).then(() => b.remove())); }); await m.nap(3200);
  }

  const lines = () => uniq([...Object.values(P), ...Object.values(T), ...Object.values(TIP), ...Object.values(VI), ...AZ.map(L), ...[...Object.keys(SND).map(k => SND[k]), ...Object.keys(W), ...WORDS, ...SEN.flatMap(s => [s[0], s[2], s[3], ...s[3].slice(0, -1).split(' ').map(ONE)])].map(EN)]);
  C.mission({ id: 'g_abc', kid: 'bum', thay: ['q_abc', 'q_amdau', 'q_tumat'], area: 'phonics', skill: 'ph.tenchu', title: 'Đoàn tàu chạy bằng tiếng ợ', icon: '🫧', giver: 'ntrain', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ Bean: Nông trại dã ngoại (thay be_moo, be_animals, be_hide, be_food, be_home). Con nghe điện thoại xem bạn thú nào gọi, chở bạn đi dã ngoại,
// tìm bạn đang nhún bạt, tìm mèo con quanh bàn, bưng món bạn xin… mà ai trốn dưới bàn tiệc, thò vòi ăn vụng thế kia? Rồi đưa em bé thú về đúng nhà.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', ORANGE = '#ff9a2e', RED = '#e8413a', WOOD = '#c98a4b', WOOD2 = '#8a5a34', pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle(a).slice(0, n);
  const an = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

  // ---------- kho câu của các trò cũ, giữ nguyên văn
  const Z = { dog: ['Con chó', '🐶', 'Woof, woof!'], cow: ['Con bò', '🐮', 'Moo, moo!'], duck: ['Con vịt', '🦆', 'Quack, quack!'], pig: ['Con heo', '🐷', 'Oink, oink!'], sheep: ['Con cừu', '🐑', 'Baa, baa!'], frog: ['Con ếch', '🐸', 'Ribbit, ribbit!'], bee: ['Con ong', '🐝', 'Buzz, buzz!'], cat: ['Con mèo', '🐱', 'Meow, meow!'], bird: ['Con chim', '🐦', 'Tweet, tweet!'], rabbit: ['Con thỏ', '🐰'], lion: ['Con sư tử', '🦁', 'Roar!'], elephant: ['Con voi', '🐘'] };
  const F = { apple: ['an apple', 'Quả táo'], banana: ['a banana', 'Quả chuối'], milk: ['some milk', 'Sữa'], cake: ['some cake', 'Bánh kem'], egg: ['an egg', 'Quả trứng'], orange: ['an orange', 'Quả cam'], bread: ['some bread', 'Bánh mì'], water: ['some water', 'Nước'] };
  const POS = { on: ['on the table', 'Mèo ở trên bàn.'], under: ['under the table', 'Mèo ở dưới bàn.'], in: ['in the box', 'Mèo ở trong hộp.'], next: ['next to the box', 'Mèo ở bên cạnh hộp.'] };
  const H = { pond: ['fish', 'Cá sống ở đâu?', 'Cá sống dưới nước.', 'Đây là ao nước.'], nest: ['bird', 'Chim sống ở đâu?', 'Chim sống trong tổ trên cây.', 'Đây là tổ chim.'], hive: ['bee', 'Ong sống ở đâu?', 'Ong sống trong tổ ong.', 'Đây là tổ ong.'], kennel: ['dog', 'Chó con ngủ ở đâu?', 'Chó con ngủ trong nhà của chó.', 'Đây là nhà của chó.'] };
  const says = k => [EN(`The ${k} says`), EN(Z[k][2])], its = k => [EN(`It's ${an(k)}!`), Z[k][0] + '!'], thats = k => [EN(`That's ${an(k)}.`), Z[k][0] + '.'];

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
    rabbit(p) {
      const W = '#e9dccf'; p.ball(0, 0, 0, .72, W, { seg: 16, sy: .94 }); for (const s of [-1, 1]) { p.ball(s * .3, 1.05, -.05, .21, W, { seg: 10, sy: 3.3, sz: .7, rz: -s * .16 }); p.ball(s * .3, 1.05, .07, .12, '#ff9cb8', { seg: 8, sy: 3.7, sz: .7, rz: -s * .16 }); p.ball(s * .15, -.22, .62, .21, '#ffffff', { seg: 9 }); p.box(s * .07, -.5, .74, .12, .2, .05, '#ffffff'); }
      p.ball(0, -.08, .8, .1, '#ff7f9f', { seg: 7 }); eyes(p, .14, .62, .28); cheeks(p, -.18, .58, .48);
    },
    lion(p) {
      const Y = '#ffc94d'; for (let i = 0; i < 13; i++) { const a = i * 2 * PI / 13; p.ball(cos(a) * .84, sin(a) * .82, -.12, .36, i % 2 ? '#c9601f' : '#e8802c', { seg: 8 }); } p.ball(0, 0, -.3, .84, '#c9601f', { seg: 12 }); p.ball(0, 0, .05, .74, Y, { seg: 16 });
      for (const s of [-1, 1]) { p.ball(s * .56, .72, .16, .22, Y, { seg: 9 }); p.ball(s * .15, -.22, .7, .21, '#fff3df', { seg: 9, sy: .8 }); } p.ball(0, -.06, .86, .13, '#7a3b1d', { seg: 8, sy: .75 }); eyes(p, .16, .7, .28); cheeks(p, -.12, .64, .52); p.box(0, -.42, .78, .26, .05, .05, '#a8434f');
    },
    elephant(p) {
      const E = '#8fabd8'; p.ball(0, 0, 0, .78, E, { seg: 16 }); for (const s of [-1, 1]) { p.ball(s * 1.05, .08, -.1, .7, E, { seg: 12, sz: .2, ry: -s * .3 }); p.ball(s * 1.07, .06, .04, .48, '#ffb9c9', { seg: 10, sz: .14, ry: -s * .3 }); }
      [[-.1, .76, .27], [-.36, .92, .25], [-.62, 1.04, .23], [-.86, 1.16, .21], [-1, 1.36, .2]].forEach(([y, z, r]) => p.ball(0, y, z, r, E, { seg: 9 })); eyes(p, .22, .68, .34); cheeks(p, -.08, .64, .54);
    },
    bird(p) {
      const B = '#3fa9f5'; p.ball(0, 0, 0, .72, B, { seg: 16 }); for (let i = -1; i < 2; i++) p.ball(i * .14, .78, -.05, .12, '#2f86d0', { seg: 7, sy: 2.2, rz: -i * .5 }); p.cone(0, -.08, .6, .2, .5, ORANGE, { seg: 8, rx: PI / 2 }); eyes(p, .16, .62, .29); cheeks(p, -.18, .56, .46);
    },
    bee(p) {
      p.ball(0, 0, 0, .7, '#ffcf2e', { seg: 16 }); for (const s of [-1, 1]) { p.cyl(s * .22, .55, .1, .04, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .44, 1.05, .1, .13, INK, { seg: 7 }); } eyes(p, .1, .62, .28); cheeks(p, -.18, .55, .44); p.box(0, -.32, .6, .26, .05, .05, '#a8434f');
    },
  };
  const COAT = { cow: ['#ffffff', '#ffe3ea', '#6b4a35'], sheep: ['#ffffff', '#ffffff', '#4a4358'], pig: ['#ff9dbd', '#ffd0df', '#f56f9c'], cat: ['#9aa0b5', '#ffffff', '#ffffff'], dog: ['#c98a4b', '#fff3df', '#fff3df'], frog: ['#5cc83c', '#dff7b8', '#4aae2e'], rabbit: ['#e9dccf', '#ffffff', '#ffffff'], lion: ['#ffc94d', '#fff3df', '#e8a92f'], elephant: ['#8fabd8', '#cfdcf2', '#6d8abb'] };
  const beast = (p, k) => {
    if (k === 'duck') { const Y = '#ffd72e'; for (const s of [-1, 1]) { p.ball(s * .3, .1, .22, .28, ORANGE, { seg: 8, sy: .4, sz: 1.35 }); p.ball(s * .72, .85, -.05, .4, '#ffc400', { seg: 9, sx: .5, sy: .7, sz: 1.1, rz: s * .3 }); } p.ball(0, .78, -.05, .72, Y, { seg: 14, sy: .88, sz: 1.12 }); p.cone(0, .9, -.75, .3, .55, Y, { seg: 7, rx: -.9 }); p.ball(0, .74, .3, .48, '#fff0a0', { seg: 10 }); }
    else if (k === 'bird') { for (const s of [-1, 1]) { p.cyl(s * .24, 0, .1, .07, .4, ORANGE, { seg: 6 }); p.ball(s * .24, .06, .22, .18, ORANGE, { seg: 7, sy: .4, sz: 1.4 }); p.ball(s * .68, .9, -.05, .36, '#2f86d0', { seg: 9, sx: .5, sy: 1, sz: 1.2, rz: s * .4 }); } p.ball(0, .9, 0, .66, '#3fa9f5', { seg: 14 }); p.ball(0, .82, .3, .44, '#ffffff', { seg: 10 }); p.box(0, .9, -.9, .4, .1, .7, '#2f86d0', { rx: .4 }); }
    else if (k === 'bee') { p.ball(0, .85, -.15, .66, '#ffcf2e', { seg: 14, sz: 1.25 }); for (const z of [-.55, -.1]) p.cyl(0, .85, z - .1, .68 - (z < -.3 ? .08 : 0), .2, INK, { seg: 16, rx: PI / 2, open: true }); for (const s of [-1, 1]) p.ball(s * .75, 1.45, -.35, .55, '#e2f6ff', { seg: 10, sy: .9, sz: .2, rz: -s * .5 }); p.cone(0, .85, -.9, .14, .4, INK, { seg: 6, rx: -PI / 2 }); }
    else {
      body(p, ...COAT[k]);
      if (k === 'cow') { p.ball(-.5, 1.15, -.25, .38, '#4d3a3a', { seg: 8 }); p.ball(.52, .85, -.4, .32, '#4d3a3a', { seg: 8 }); p.ball(0, 1.05, .8, .17, '#ffb800', { seg: 9 }); }
      if (k === 'sheep') for (let i = 0; i < 18; i++) { const h = -.7 + i * .085, a = i * 2.4, r = Math.sqrt(1 - h * h * .8) * .72; p.ball(cos(a) * r, .98 + h * .62, -.1 + sin(a) * r * 1.1, .3, i % 2 ? '#ffffff' : '#efeaf6', { seg: 7 }); }
      if (k === 'pig') for (let i = 0; i < 5; i++) p.ball(sin(i * 1.5) * .12, 1.05 + i * .04, -.92 - i * .08, .08, '#f56f9c', { seg: 6 });
    }
    p.at(0, k === 'duck' || k === 'bird' || k === 'bee' ? 1.72 : 1.95, .22, 0, q => { HEAD[k](q); });
  };


  // khăn dã ngoại quàng cổ
  const guest = (p, k, c = '#ff5d8f') => { beast(p, k); if (k === 'bee') return; const y = k === 'duck' || k === 'bird' ? 1.22 : 1.34; p.ring(0, y, .1, .52, .12, c, { rx: PI / 2, seg: 14 }); p.cone(0, y - .5, .62, .3, .5, c, { seg: 4, rx: PI + .2 }); };

  // ---------- điện thoại đỏ
  const handset = p => { p.soft(0, 0, 0, 1.5, .26, .34, RED, { b: .1 }); for (const s of [-1, 1]) p.cyl(s * .62, -.2, 0, .27, .3, RED, { seg: 12 }); };
  const phone = p => { p.cyl(0, 0, 0, .95, .85, RED, { seg: 18, r2: .55 }); p.cyl(0, .38, .62, .42, .12, '#ffffff', { seg: 16, rx: 1.05 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(cos(a) * .28, .5 + sin(a) * .24, .84 - sin(a) * .13, .06, INK, { seg: 5 }); } p.at(0, 1.05, 0, 0, handset, 1.15); };

  // ---------- món ăn to
  const FOOD = {
    apple: p => { for (const s of [-1, 1]) p.ball(s * .2, .75, 0, .64, '#f0382e', { seg: 14 }); p.cyl(0, 1.25, 0, .07, .45, '#6b4a35', { seg: 5 }); p.ball(.28, 1.58, 0, .28, '#5cc54a', { seg: 8, sy: .4 }); },
    banana: p => { for (const [z, y] of [[-.24, .22], [.24, 0]]) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * 1.05, 1.25 + y - cos(a) * .95, z, .36 - Math.abs(i - 4) * .05, i % 8 ? '#ffd21a' : '#7a5a2f', { seg: 8 }); } },
    milk: p => { p.box(0, 0, 0, 1.1, 1.35, 1.1, '#ffffff'); p.box(0, .25, 0, 1.13, .55, 1.13, '#4aa8f0'); p.roof(0, 1.35, 0, 1.1, .5, 1.1, '#e8f3ff', { ry: PI / 2 }); p.box(0, 1.8, 0, 1.1, .22, .14, '#4aa8f0'); p.ball(0, .54, .52, .24, '#ffffff', { seg: 8, sz: .4 }); },
    cake: p => { p.cyl(0, 0, 0, .95, .62, '#ff9ecb', { seg: 18 }); p.cyl(0, .6, 0, .98, .16, '#ffffff', { seg: 18 }); p.cyl(0, .74, 0, .58, .46, '#ff9ecb', { seg: 16 }); p.cyl(0, 1.16, 0, .61, .14, '#ffffff', { seg: 16 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .7) * .93, .56, sin(i * .7) * .93, .16, '#ffffff', { seg: 6 }); p.ball(0, 1.48, 0, .24, RED, { seg: 10 }); },
    egg: p => { p.ball(0, .85, 0, .62, '#fff1da', { seg: 16, sy: 1.3 }); p.cyl(0, 0, 0, .4, .42, '#4aa8f0', { seg: 14, r2: .62 }); },
    orange: p => { p.ball(0, .78, 0, .76, '#ff8f1f', { seg: 16 }); p.cyl(0, 1.48, 0, .07, .2, '#6b4a35', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .26, 1.6, 0, .24, '#4aa84e', { seg: 7, sy: .35 }); },
    bread: p => { p.soft(0, 0, 0, 1.9, .95, .95, '#d98f45', { b: .35, top: '#efb36a' }); for (let i = -1; i < 2; i++) p.box(i * .5, .9, 0, .12, .1, .7, '#fff0cf', { ry: .4 }); },
    water: p => { p.cyl(0, 0, 0, .55, 1.6, '#dff4ff', { seg: 16, r2: .72 }); p.cyl(0, .12, 0, .6, 1.15, '#39a9f2', { seg: 16, r2: .73 }); p.ring(0, 1.6, 0, .7, .05, '#ffffff', { rx: PI / 2, seg: 16 }); p.cyl(.2, .5, 0, .06, 1.8, '#ff5d6e', { seg: 6, rz: -.25 }); },
  };
  const ICON = { apple: '🍎', banana: '🍌', milk: '🥛', cake: '🍰', egg: '🥚', orange: '🍊', bread: '🍞', water: '🥤' };

  // ---------- bàn nhỏ, hộp và mèo con (cam sọc)
  const kitten = p => { const O = '#ff9f43', D = '#d9731a'; p.ball(0, .48, -.05, .5, O, { seg: 12, sz: 1.15 }); for (const s of [-1, 1]) p.ball(s * .26, .14, .4, .18, '#ffffff', { seg: 8 }); p.cyl(.45, .3, -.5, .09, .9, O, { seg: 6, rz: -.5 }); p.at(0, 1.12, .16, 0, q => { q.ball(0, 0, 0, .6, O, { seg: 14, sy: .92 }); for (const s of [-1, 1]) { q.cone(s * .36, .32, 0, .24, .5, O, { seg: 4, rz: -s * .25 }); q.cone(s * .36, .36, .08, .13, .32, '#ffb3c4', { seg: 4, rz: -s * .25 }); q.ball(s * .12, -.18, .5, .17, '#ffffff', { seg: 8 }); for (const k of [0, 1]) q.box(s * .54, -.16 + k * .11, .46, .4, .035, .035, INK, { rz: s * (k * .3 - .1) }); } for (let i = -1; i < 2; i++) q.box(i * .14, .4, .36, .06, .2, .08, D, { rx: -.7 }); q.ball(0, -.07, .64, .08, '#ff5f86', { seg: 6 }); eyes(q, .12, .5, .23, .11); }); };
  const desk = p => { p.soft(0, 1.95, 0, 3.5, .28, 2, WOOD, { b: .1, top: '#e3ad6c' }); for (const s of [-1, 1]) for (const z of [-.75, .75]) p.cyl(s * 1.5, 0, z, .15, 1.98, WOOD2, { seg: 7 }); };
  const crate = p => { for (const s of [-1, 1]) { p.box(s * 1, 0, 0, .14, 1.15, 1.8, '#4aa8f0'); p.box(0, 0, s * .85, 2.14, 1.15, .14, '#6cbcf7'); } p.box(0, .05, 0, 2, .1, 1.7, '#2f86d0'); p.ball(0, .58, .93, .26, '#ffd23f', { seg: 8, sz: .3 }); };
  const PLACE = { on: [desk, 0, 2.23, 0], under: [desk, 0, .05, .35], in: [crate, 0, .45, 0], next: [crate, 1.9, 0, .3] };

  // ---------- nhà của con vật
  const HOUSE = {
    pond: p => { p.cyl(0, 0, 0, 2.3, .16, '#e2cf9a', { seg: 20 }); p.cyl(0, .1, 0, 1.95, .12, '#39a9f2', { seg: 20, flat: 1 }); p.cyl(-.3, .16, .2, 1.2, .08, '#7fd2ff', { seg: 16, flat: 1 }); for (let i = 0; i < 11; i++) { const a = i * 2 * PI / 11; p.ball(cos(a) * 2.15, .16, sin(a) * 2.15, .32, i % 2 ? '#b9c0cc' : '#d3d9e2', { seg: 7, sy: .7 }); } for (const [x, z] of [[.9, -.5], [-1, .7]]) p.cyl(x, .22, z, .42, .06, '#4fb944', { seg: 10 }); p.ball(.9, .4, -.5, .2, '#ff9ecb', { seg: 7 }); for (let i = 0; i < 4; i++) { p.cyl(-1.5 + i * .3, 0, -1.3 - (i % 2) * .3, .05, 1.7 + (i % 2) * .4, '#4aa84e', { seg: 5 }); p.cyl(-1.5 + i * .3, 1.5 + (i % 2) * .4, -1.3 - (i % 2) * .3, .13, .5, '#9b5f35', { seg: 7 }); } },
    nest: p => { p.cyl(0, 0, 0, .55, 2.5, WOOD2, { seg: 10, r2: .4 }); for (const s of [-1, 1]) { p.cyl(0, 1.7, 0, .2, 1.7, WOOD2, { seg: 7, rz: -s * .85 }); p.ball(s * 1.6, 2.9, -.3, .85, s > 0 ? '#57b84a' : '#6cc95a', { seg: 10 }); } p.ball(0, 3.2, -1, 1.1, '#4aa84e', { seg: 10 }); p.cyl(0, 2.35, .1, .75, .75, '#a8743c', { seg: 14, r2: 1.2 }); for (let j = 0; j < 3; j++) p.ring(0, 2.5 + j * .25, .1, .9 + j * .15, .12, j % 2 ? '#c99350' : '#8a5a2c', { rx: PI / 2, seg: 14 }); for (const [x, z] of [[-.35, .4], [.35, .45], [0, 0]]) p.ball(x, 3.2, z, .3, '#d8f1ff', { seg: 9, sy: 1.25 }); },
    hive: p => { p.cyl(0, 0, 0, .95, .8, WOOD2, { seg: 12 }); p.cyl(0, .76, 0, 1, .1, '#e3ad6c', { seg: 12 }); [[1.15, 1.15], [1.65, 1.32], [2.15, 1.22], [2.62, .95], [3, .6]].forEach(([y, r], i) => p.ball(0, y, 0, r, i % 2 ? '#ffb921' : '#ffd152', { seg: 16, sy: .34 })); p.ball(0, 1.5, 1.2, .38, '#5b3413', { seg: 12, sz: .4 }); p.ball(.75, 1.1, .95, .2, '#ff9a1f', { seg: 8, sy: 1.8 }); p.ball(-.8, 1.9, .95, .17, '#ff9a1f', { seg: 8, sy: 1.9 }); },
    kennel: p => { p.box(0, 0, 0, 2.7, 1.8, 2.2, '#ffcf6b'); p.roof(0, 1.8, 0, 3.3, 1.35, 2.7, RED); p.box(0, 0, 1.1, 1.15, 1, .08, '#5b3a22'); p.cyl(0, 1, 1.06, .575, .08, '#5b3a22', { seg: 16, rx: PI / 2 }); p.box(0, 2.15, 1.38, .75, .2, .1, '#ffffff'); for (const s of [-1, 1]) for (const k of [-1, 1]) p.ball(s * .4, 2.25 + k * .11, 1.38, .16, '#ffffff', { seg: 7 }); p.cyl(1.9, 0, .9, .42, .3, '#4aa8f0', { seg: 12, r2: .55 }); },
  };
  const BABY = {
    fish: p => { p.cyl(0, 0, 0, .55, .18, '#ffffff', { seg: 14 }); p.ball(0, .85, 0, .85, '#a9e2ff', { seg: 16, sy: .85 }); for (const r of [0, PI]) p.at(0, 0, 0, r, () => { p.ball(-.1, .95, .5, .55, '#ff8420', { seg: 12, sy: .72, sz: .75 }); for (const s of [-1, 1]) p.ball(.55, .95 + s * .2, .52, .28, '#ffb347', { seg: 8, sy: .6, sz: .4, rz: s * .7 }); p.ball(-.32, 1.06, .88, .12, '#ffffff', { seg: 8 }); p.ball(-.33, 1.06, .97, .07, INK, { seg: 6 }); }); p.ring(0, 1.5, 0, .55, .09, '#ffffff', { rx: PI / 2, seg: 16 }); },
    bird: p => p.at(0, 0, 0, 0, q => beast(q, 'bird'), .72), bee: p => p.at(0, 0, 0, 0, q => beast(q, 'bee'), .72), dog: p => p.at(0, 0, 0, 0, q => beast(q, 'dog'), .66),
  };

  // ---------- bàn tiệc phủ khăn; ai đó trốn bên dưới, thò chân, thò vòi (lưỡi, tay)
  const cloth = (p, h) => { for (let i = 0; i < 8; i++) { p.box(-2.45 + i * .7, 2.1 - h, 1.32, .7, h, .1, i % 2 ? '#ffffff' : RED); p.box(-2.45 + i * .7, 2.1, 0, .7, .1, 2.74, i % 2 ? '#ffffff' : RED); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.box(s * 2.8, 2.1 - h, -1 + i * .67, .1, h, .67, i % 2 ? '#ffffff' : RED); };
  const dishes = p => { p.cyl(.9, 2.2, .2, .8, .08, '#ffffff', { seg: 16 }); p.at(-1.7, 2.2, -.3, 0, q => { q.cyl(0, 0, 0, .55, .7, WOOD, { seg: 12, r2: .75 }); q.ring(0, .7, 0, .62, .08, WOOD2, { seg: 14 }); for (let i = 0; i < 5; i++) q.ball(cos(i * 1.26) * .36, .8, sin(i * 1.26) * .36, .27, i % 2 ? '#8a3fd1' : '#7ed957', { seg: 7 }); }); };
  const BIG = {
    elephant: { c: '#8fabd8', foot: '#6d8abb', arm: p => { for (let i = 0; i < 14; i++) { const u = i / 13; p.ball(sin(u * 3) * .25, u * 3.4, 0, .4 - u * .13, '#8fabd8', { seg: 10 }); } for (let i = 0; i < 4; i++) p.ball(0, 3.4 + i * .1, -.25 - i * .22, .27, '#8fabd8', { seg: 9 }); p.ball(0, 3.62, -1.1, .2, '#ffb9c9', { seg: 8 }); } },
    frog: { c: '#5cc83c', foot: '#4aae2e', arm: p => { for (let i = 0; i < 14; i++) { const u = i / 13; p.ball(sin(u * 4) * .2, u * 3.4, 0, .28, '#ff6f9c', { seg: 9 }); } for (let i = 0; i < 4; i++) p.ball(0, 3.4 + i * .06, -.22 - i * .24, .3 + i * .05, '#ff6f9c', { seg: 9 }); } },
    lion: { c: '#ffc94d', foot: '#e8a92f', arm: p => { for (let i = 0; i < 14; i++) { const u = i / 13; p.ball(0, u * 3.3, 0, .34, '#ffc94d', { seg: 9 }); } p.ball(0, 3.4, -.45, .5, '#ffc94d', { seg: 12 }); for (let i = -1; i < 2; i++) p.ball(i * .3, 3.35, -.88, .2, '#ffe2a0', { seg: 8 }); } },
  };
  const feast = k => p => { cloth(p, 1.75); dishes(p); for (const s of [-1, 1]) { p.ball(s * 1.05, .22, 1.55, .5, BIG[k].foot, { seg: 10, sy: .55, sz: 1.1 }); for (let i = -1; i < 2; i++) p.ball(s * 1.05 + i * .27, .17, 2.02, .14, '#fff3df', { seg: 6 }); } };
  const tableHat = p => p.at(0, -1.75, 0, 0, q => { cloth(q, .55); dishes(q); for (const s of [-1, 1]) for (const z of [-1, 1]) q.cyl(s * 2.3, 1.1, z, .13, 1, WOOD2, { seg: 6 }); }, .82);
  const tramp = (p, c) => { p.ring(0, .75, 0, 1.55, .2, c, { rx: PI / 2, seg: 20 }); p.cyl(0, .68, 0, 1.5, .08, '#3a3550', { seg: 20 }); for (let i = 0; i < 6; i++) p.cyl(cos(i * 1.047 + .5) * 1.5, 0, sin(i * 1.047 + .5) * 1.5, .1, .75, '#ffffff', { seg: 6 }); };

  // ---------- ba mức: ba nơi dã ngoại, khách khác nhau, ai trốn dưới bàn cũng khác
  const LV = {
    1: { to: 'camp', where: 'ở khu cắm trại', n: 2, call: ['cow', 'duck', 'dog', 'cat'], other: [], seek: ['duck', 'dog'], decoy: ['cow', 'rabbit', 'pig'], food: ['apple', 'banana', 'milk', 'cake'], nf: 2, pos: ['on', 'under', 'in'], big: 'elephant' },
    2: { to: 'beach', where: 'ở bãi biển', n: 3, call: ['pig', 'sheep', 'bird'], other: ['cow', 'duck', 'dog'], seek: ['rabbit', 'pig', 'sheep'], decoy: ['rabbit', 'pig', 'sheep', 'cow'], food: ['egg', 'orange', 'bread', 'apple', 'milk'], nf: 3, pos: ['on', 'under', 'in', 'next'], big: 'frog' },
    3: { to: 'port', where: 'ở bến cảng', n: 3, call: ['frog', 'bee'], other: ['pig', 'sheep', 'duck'], seek: ['elephant', 'frog', 'rabbit', 'sheep'], food: ['water', 'milk', 'bread', 'egg', 'orange', 'cake'], nf: 4, pos: ['in', 'next', 'under'], big: 'lion' },
  };
  const T = { ride: 'Con lên xe, chở bạn tới bữa tiệc nhé.', who: 'Ơ kìa! Ai trốn dưới bàn thế?' };

  C.mission({ id: 'g_banimals', kid: 'bean', area: 'en', skill: 'en.be_convat', title: 'Nông trại dã ngoại', icon: '🧺', giver: 'nfarm', levels: 3, total: 5, thay: ['be_animals', 'be_moo', 'be_hide', 'be_home', 'be_food'],
    story: (h, s, lv) => [`${h} ơi, nông trại mở tiệc ${LV[lv || 1].where}!`, 'Con đón khách giúp bác nhé?'], end: 'Bean nhớ tên các bạn thú giỏi quá!',
    steps: async (m, lv) => {
      const L = LV[lv], P = C.player, A = C.blocks.farm, V = C.blocks[L.to], TH = window.THREE, at = (x, z, b = V) => ({ x: b.x + x, z: b.z + z }), boss = C.who('nfarm');
      const put = (f, x, z, o, b) => { const q = at(x, z, b); return m.prop(f, q.x, (o && o.y) || 0, q.z, o); }, bot = () => C.auto && C.auto !== 'walk';
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = PI; }, bum = a => { C.pal.spot = a; };
      m.clean(() => { bum(null); if (boss && boss.home) { boss.x = boss.home.x; boss.z = boss.home.z; boss.yaw = boss.home.yaw; } });
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); bum(null); while (P.frozen) C.freeze(false); }, cam = (x, z, dist, y = 2, pitch = .4, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), view = (dist, pitch, y, b) => ({ ...at(0, 6.6, b), y, yaw: 0, dist, pitch });
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, ring = () => { for (let i = 0; i < 6; i++) setTimeout(() => note(i % 2 ? 880 : 1100, .09, 'square', .06), i * 90); }, slurp = () => note(260, .5, 'sine', .16, 1100);
      // một nhịp chung: khách nhún nhảy, bạn đi theo sau, khách ngồi nóc xe
      const dance = [], tail = [], seat = [], v = new TH.Vector3(); let last = C.now, high = null;
      const tick = t => {
        const dt = Math.min(.1, t - last); last = t;
        dance.forEach((r, i) => { r.g.position.y = r.y0 + Math.abs(sin(t * (r.big ? 3 : 4.2) + i * .9)) * (r.big ? .25 : .5); r.g.rotation.y = (r.ry || 0) + sin(t * 2 + i) * .2; if (r.hat) r.hat.g.position.y = r.g.position.y + r.top; });
        tail.forEach(r => { const g = r.g.position, dx = P.x - g.x, dz = P.z - g.z, d = Math.hypot(dx, dz), go = d > 2.8; if (go) { const s = Math.min(d - 2.6, Math.max(5, (d - 2) * 3) * dt); g.x += dx / d * s; g.z += dz / d * s; r.g.rotation.y = Math.atan2(dx, dz); } g.y = .14 + (go ? Math.abs(sin(t * 10)) * .5 : 0); });
        seat.forEach(r => { if (!r.car) return; v.set(0, 2.95, -.8); r.car.g.localToWorld(v); r.g.position.copy(v); r.g.rotation.y = r.car.g.rotation.y; r.g.rotation.z = sin(t * 6) * .06; });
        if (high && C.hero.a) { const h = C.hero.a.root.position; h.set(high.g.position.x, high.g.position.y + high.top + .42, high.g.position.z); }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const settle = r => { r.x = r.g.position.x; r.z = r.g.position.z; r.y0 = r.g.position.y; r.g.rotation.z = 0; };
      const land = async (r, x, z, arc = 2) => { settle(r); const q = at(x, z); r.g.rotation.y = 0; await r.move(q.x, 0, q.z, 800, arc); G.sfx('pop'); r.ry = x > 0 ? -.3 : .3; r.g.rotation.y = r.ry; };

      // 1. reng reng! nghe tiếng kêu trong điện thoại, đoán ai gọi
      const bell = put(p => { p.cyl(0, 0, 0, 1.15, .8, WOOD, { seg: 14 }); p.cyl(0, .78, 0, 1.2, .1, '#e3ad6c', { seg: 14 }); p.part(0, .9, 0, phone, (g, t) => { const on = t % 1.6 < .9; g.rotation.z = on ? sin(t * 45) * .09 : 0; g.position.y = .9 + (on ? Math.abs(sin(t * 22)) * .22 : 0); }); }, 0, 6.2, {}, A);
      ring(); const iv = setInterval(ring, 1700); m.clean(() => clearInterval(iv)); await m.go(at(0, 6.2, A), { icon: '📞', r: 2.7 }); clearInterval(iv); bell.remove(); m.carry({ build: p => p.at(0, -.05, 0, 0, phone, L.n > 2 ? .6 : .85) }); G.sfx('star');
      const caller = pick(L.call), rest = some(L.call.concat(L.other).filter(k => k !== caller && (lv < 3 || k !== 'bee' || caller !== 'frog')), L.n - 1);
      const calling = (k, ok) => { const o = { ok, k, y: 3 }; o.build = p => p.part(0, .15, -2.3, q => { guest(q, k); q.at(1.12, 1.9, .55, 0, w => { w.at(0, 0, 0, PI / 2, handset, .62); }); }, (g, t) => { const j = o.hop ? Math.abs(sin(t * 8)) * .8 : Math.abs(sin(t * 2.2)) * .1; g.position.y = .15 + j; g.visible = !o.fly; }); return o; };
      await m.choose({ key: 'call-' + caller, skill: 'ph.be_nghe', label: `Who says ${Z[caller][2]}`, gap: L.n > 2 ? 7 : 8.4, shot: { y: 2.3, dist: 19, pitch: L.n > 2 ? .52 : .44 }, options: [calling(caller, true), ...rest.map(k => calling(k, false))], ask: () => m.say([EN(Z[caller][2]), EN('Who is it?')], '📞'), explain: o => { o.hop = 1; return m.say(says(o.k), Z[o.k][1]); },
        after: async o => { o.hop = 1; await m.say(says(caller), Z[caller][1]); o.fly = 1; } });
      const one = m.prop(p => guest(p, caller, '#ffd23f'), P.x, 0, P.z - 2.4, { s: .9 });

      // 2. chở khách tới chỗ dã ngoại
      m.carry(null); await m.ride('truck', { say: T.ride }); { const c = P.car; settle(one); await one.move(c.x, 3, c.z, 700, 2.5); one.car = c; seat.push(one); }
      m.at = L.to; await m.go(L.to, { icon: '🧺' }); const truck = P.car; m.unride(); lock(); if (truck) { const a = truck.x, b = truck.z, q = at(12.4, 13.4); await m.tween(700, u => { truck.x = a + (q.x - a) * u; truck.z = b + (q.z - b) * u; truck.g.position.set(truck.x, .14 + sin(u * PI) * 1.4, truck.z); }); }
      if (boss) { const q = at(-11.6, .6); boss.x = q.x; boss.z = q.z; boss.yaw = .4; } bum(at(3.4, 12)); cam(0, 4, 21); seat.length = 0; await Promise.all([land(one, -3.9, -.5, 3), stand(0, 11)]); dance.push(one);

      // 3. các bạn đang nhún bạt: bạn nào là khách của mình?
      const lost = pick(L.seek.filter(k => k !== caller)), off = some((L.decoy || L.seek).filter(k => k !== caller && k !== lost), lv < 2 ? 1 : 2), row = n => (n === 2 ? [-4.6, 4.6] : n === 3 ? [-7, 0, 7] : [-8.4, -2.9, 2.9, 8.4]), CL = ['#ff5d8f', '#4aa8f0', '#7ed957'];
      const jump = (k, ok, i) => ({ ok, k, y: 2.4, build: p => { p.at(0, 0, -2.2, 0, q => tramp(q, CL[i])); p.part(0, .8, -2.2, q => guest(q, k, CL[i]), (g, t) => { const u = Math.abs(sin(t * 2.4 + i * 1.1)); g.position.y = .8 + u * 1.5; g.rotation.y = sin(t * 1.3 + i) * .3; g.scale.set(1 + (u < .15 ? .12 : 0), 1 - (u < .15 ? .15 : 0), 1); }); } });
      let two = null; const line = (n, z) => row(n).map(x => at(x, z));
      await m.collect({ key: 'where-' + lost, label: `Where is the ${lost}?`, items: [jump(lost, true, 0), ...off.map((k, i) => jump(k, false, i + 1))], spots: line(off.length + 1, 4.8), shot: view(20, .42, 2.6), ask: EN(`Where is the ${lost}?`), explain: async o => { await m.say(thats(o.k), Z[o.k][1]); await m.say(EN(`Where is the ${lost}?`)); },
        found: async () => { const sd = P.x > V.x ? -1 : 1; two = m.prop(p => guest(p, lost), P.x, 1.5, P.z - 2.2, { s: 1 }); m.shot({ x: P.x + sd, z: P.z - 1, y: 2, yaw: 0, dist: 11, pitch: .34 }); two.move(P.x + sd * 2.4, 0, P.z - .3, 700, 2).catch(() => {}); await m.say(its(lost), Z[lost][1]); } });
      settle(two); tail.push(two); const rug = put(p => { for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) p.slab(-3.75 + i * 1.5, -2.25 + j * 1.5, 1.5, 1.5, (i + j) % 2 ? '#fff6e0' : '#ff8f8f', .1); }, 0, .9, { shadow: false }); await m.go(at(0, 1.6), { icon: '🧺', r: 2.6 }); tail.length = 0; lock(); await land(two, 3.9, -.5, 1); dance.push(two);

      // 4. mèo con sinh ba chơi trốn tìm quanh bàn và hộp
      const spot = pick(L.pos), set = [spot, ...(lv === 3 ? L.pos.filter(k => k !== spot) : some(L.pos.filter(k => k !== spot), lv))], where = (k, cat) => p => { const [f, x, y, z] = PLACE[k]; f(p); if (cat) p.at(x, y, z, 0, kitten, .98); };
      let left = null; const hide = k => ({ ok: k === spot, k, y: 3, build: p => p.at(0, 0, -2.1, 0, where(k, true), 1.12) }); rug.g.visible = false; one.g.visible = caller !== 'cat';   // khách là mèo thì lánh đi, khỏi lẫn với mèo con
      await m.collect({ key: 'cat-' + spot, skill: 'en.be_vitri', label: `The cat is ${POS[spot][0]}`, items: set.map(hide), spots: line(set.length, 5), shot: view(19, .36, 2), ask: [EN(`The cat is ${POS[spot][0]}.`), EN(`Find the cat ${POS[spot][0]}!`)], explain: async o => { await m.say([EN(`This cat is ${POS[o.k][0]}.`), POS[o.k][1]], '🐱'); await m.say(EN(`Find the cat ${POS[spot][0]}!`)); },
        found: async o => { const x = P.x, z = P.z - 2.1; left = m.prop(p => where(o.k, true)(p), x, 0, z, { s: 1.12 }); m.shot({ x, z: z + 1, y: 1.8, yaw: 0, dist: 11, pitch: .3 }); const w = at(0, 0), sd = x > w.x ? -1 : 1; bum({ x: x + sd * 5.2, z: z + 1.2 }); if (bot()) C.tp(x + sd * 3.2, z + 2); else await m.walk(x + sd * 3.2, z + 2); P.yaw = 0; await m.say([EN(`The cat is ${POS[o.k][0]}!`), POS[o.k][1]], '🐱');
          const empty = m.prop(where(o.k, false), x, 0, z, { s: 1.12 }), c = m.prop(kitten, x, 1, z, { shadow: false }); left.remove(); left = empty; await c.move(P.x, 2.5, P.z, 700, 2); c.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, kitten, .85) }); G.sfx('pop'); } });

      // 5. bàn tiệc: bạn xin món, con bưng tới… một cái vòi thò lên ăn vụng!
      lock(); bum(at(4, 12)); cam(0, 3.5, 21); if (left) left.remove(); rug.g.visible = one.g.visible = true; m.carry(null); const puss = m.prop(kitten, P.x, 2.4, P.z), tb = put(feast(L.big), 0, 1.2, { y: 9, sr: 2 }), tp = at(0, 1.2);
      await Promise.all([tb.move(tp.x, 0, tp.z, 800), stand(0, 11), land(puss, 7, 1.4, 3)]); G.sfx('pop'); dance.push(puss);
      let shake = .02; const wob = t => { tb.g.rotation.z = sin(t * (shake > .03 ? 30 : 3)) * shake; }; C.W.ticks.add(wob); m.clean(() => C.W.ticks.delete(wob));
      const want = pick(L.food), junk = some(L.food.filter(k => k !== want), L.nf - 1), dish = (k, i) => ({ ok: k === want, k, y: 2, build: p => { p.cyl(0, 0, 0, 1.25, .12, '#ffffff', { seg: 18 }); p.cyl(0, .1, 0, 1.05, .05, '#8fd3ff', { seg: 18 }); p.part(0, .2, 0, q => q.at(0, 0, 0, 0, FOOD[k], 1.15), (g, t) => { g.position.y = .2 + Math.abs(sin(t * 2.3 + i)) * .2; g.rotation.y = sin(t * 1.4 + i) * .4; }); } });
      await m.collect({ key: 'food-' + want, skill: 'en.be_doan', label: `I want ${F[want][0]}`, items: [want, ...junk].map(dish), spots: line(L.nf, 7), shot: view(20, .46, 2), ask: () => m.say(EN(`I want ${F[want][0]}, please!`), Z[lost][1]), explain: async o => { await m.say([EN(`That's ${F[o.k][0]}.`), F[o.k][1] + '.']); await m.say(EN(`I want ${F[want][0]}, please!`), Z[lost][1]); },
        found: async () => { m.carry({ build: FOOD[want] }); await m.say([EN(F[want][0] + '!'), F[want][1] + '!'], Z[lost][1]); } });
      await m.go(at(0, 4.6), { icon: ICON[want], r: 2.2 }); lock(); bum(at(-6.2, 3.4)); cam(.2, 2, 14, 2.4, .3); await stand(-3.7, 5.2); P.yaw = 2.2; m.carry(null);
      const pl = at(.74, 1.36), meal = m.prop(FOOD[want], P.x, 2.6, P.z, { shadow: false, s: .8 }); await meal.move(pl.x, 2.3, pl.z, 700, 1.6); G.sfx('star'); await m.nap(600);
      const ar = at(.74, 2.95), arm = m.prop(BIG[L.big].arm, ar.x, 0, ar.z, { shadow: false }); arm.g.scale.set(1, .01, 1); shake = .035; await m.tween(900, u => arm.g.scale.set(1, .01 + .99 * u, 1)); await m.nap(450); slurp(); await Promise.all([meal.move(ar.x, .2, ar.z - .3, 800, .8), m.tween(800, u => { arm.g.scale.set(1, 1 - .99 * u, 1); meal.g.scale.setScalar(.8 - .6 * u); })]); meal.remove(); arm.remove(); G.sfx('pop');
      await m.say(EN('Yum, yum!'), '❓'); shake = .02; const ask = m.say(T.who); ask.catch(() => {}); await stand(0, 11); await ask; cam(0, 4, 19); while (P.frozen) C.freeze(false); await m.go(at(0, 4.4), { icon: '❓', r: 2.4 });

      // cái bàn đứng dậy: hoá ra bạn khổng lồ đội cả bàn tiệc!
      lock(); bum(at(6.5, 9)); await stand(-4.2, 7); P.yaw = 2.6; cam(0, 2, 20, 3.4, .24); const S = 1.75, big = m.prop(p => guest(p, L.big, '#ffd23f'), tp.x, 0, tp.z, { s: .5, sr: 2 }), cap = m.prop(tableHat, tp.x, 1.2, tp.z, { shadow: false }); big.big = 1; big.top = 2.85 * S; big.hat = cap; C.W.ticks.delete(wob); tb.remove(); note(120, .7, 'sawtooth', .12, 330);
      await m.tween(800, u => { big.g.scale.setScalar(.5 + (S - .5) * u); cap.g.position.y = 1.2 + (big.top + .14 - 1.2) * u; }); G.sfx('win'); dance.push(big); P.anim = 'cheer'; await m.say(L.big === 'lion' ? [...its('lion'), EN(Z.lion[2])] : its(L.big), Z[L.big][1]);
      // mưa đồ ăn cho cả nhà, rồi một em bé rơi đúng xuống đầu con
      const all = Object.keys(FOOD), drops = Array.from({ length: 12 }, (_, i) => { const q = at(-9 + i * 1.65, 3 + (i * 37 % 5) * 1.2), r = m.prop(FOOD[all[i % 8]], tp.x, big.top, tp.z, { s: .62, shadow: false }); return m.nap(i * 90).then(() => r.move(q.x, 0, q.z, 900, 4)).then(() => { G.sfx('pop'); return r; }); }), fallen = await Promise.all(drops); await m.nap(700); P.anim = 'idle'; fallen.forEach(r => r.remove());
      dance.splice(dance.indexOf(big), 1); const side = at(-10.6, -.4); cap.x = tp.x; cap.z = tp.z; cap.y0 = cap.g.position.y; settle(big); await Promise.all([big.move(side.x, 0, side.z, 900, 2), cap.move(side.x, big.top, side.z, 900, 2)]); big.y0 = .14; big.ry = .35; dance.push(big); if (boss) { const q = at(12.2, .2); boss.x = q.x; boss.z = q.z; boss.yaw = -.4; }

      // 6. đưa em bé về đúng nhà
      const home = pick(Object.keys(H).filter(k => (H[k][0] !== caller && H[k][0] !== lost))), baby = H[home][0], others = Object.keys(H).filter(k => k !== home), homes = lv === 1 ? some(others, 1) : lv === 3 ? G.shuffle(others).sort((a, b) => /nest|hive/.test(b) - /nest|hive/.test(a)).slice(0, 2) : some(others, 2);
      { const q = at(0, 12.4); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); const b = m.prop(BABY[baby], side.x, big.top + 1, side.z, { shadow: false }); await b.move(P.x, 2.5, P.z, 900, 3); b.remove(); m.carry({ build: BABY[baby] }); G.sfx('pop'); } rug.remove(); one.g.visible = two.g.visible = puss.g.visible = false;
      const build = (k, ok) => ({ ok, k, y: 3, build: p => p.at(0, 0, -2.9, 0, HOUSE[k], 1.12) }); let H0 = null;
      await m.choose({ key: 'home-' + baby, skill: 'kh.be_nha', label: H[home][2].replace('.', ''), gap: homes.length > 1 ? 7 : 8.4, shot: { y: 2.3, dist: 20, pitch: .42 }, options: [build(home, true), ...homes.map(k => build(k, false))], ask: H[home][1], explain: o => H[o.k][3],
        after: async () => {
          const x = P.x, z = P.z - 2.9 - (P.z - at(0, 4.5).z), sd = x > V.x ? -1 : 1; H0 = { x, z }; m.carry(null); const b = m.prop(BABY[baby], x, 2.4, P.z, { shadow: false }); bum({ x: x + sd * 5.4, z: z + 3.4 }); m.shot({ x: x + sd, z: z + 1, y: 2.2, yaw: 0, dist: 13, pitch: .34 });
          const to = { pond: [.1, 0, .6], nest: [3.2, 0, .55], hive: [1.3, 0, 1.75], kennel: [.05, 0, 1.75] }[home]; await Promise.all([b.move(x, to[0], z + to[2], 900, 2.2), stand(x + sd * 3.4 - V.x, z + 3.2 - V.z)]); P.yaw = 0; G.sfx('star'); b.ry = 0; dance.push(b); await m.say([H[home][2], EN(`Bye bye, ${baby}!`)]);
        } });
      m.prop(p => p.at(0, 0, 0, 0, HOUSE[home], 1.12), H0.x, 0, H0.z);

      // kết: con ngồi trên bàn tiệc, trên đầu bạn khổng lồ, cả nhà nhảy múa
      lock(); one.g.visible = two.g.visible = puss.g.visible = true; bum(at(5.6, 8.4)); dance.length = 0; const mid = at(0, 2.2), pos = [[one, -5.6, 5.2], [two, 5.6, 5.2], [puss, -2.8, 7]]; settle(big); cap.x = side.x; cap.z = side.z; cap.y0 = cap.g.position.y;
      if (H0.x > V.x - 4 && H0.x < V.x + 4) { mid.x += 6.2; pos[1][1] = 2.4; pos[1][2] = 7.6; }
      else { const d = H0.x - V.x; pos[d > 0 ? 1 : 0][1] = Math.sign(d) * (Math.abs(d) > 6 ? 10.4 : 8.2); }   // đứng bên ngoài, đừng chắn ngôi nhà
      cam(0, 3, 21.5, 4.2, .27); await Promise.all([big.move(mid.x, 0, mid.z, 900, 2), cap.move(mid.x, big.top, mid.z, 900, 2), ...pos.map(([r, x, z]) => land(r, x, z, 2))]);
      big.y0 = .14; big.ry = 0; big.g.rotation.y = 0; if (bot()) C.tp(mid.x, mid.z + 3); else await m.walk(mid.x, mid.z + 3); P.yaw = 0; high = big; dance.push(big, one, two, puss); P.anim = 'cheer'; note(523, .15, 'triangle', .1); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(1500);
    },
    lines: () => [...Object.values(T), EN('Who is it?'), EN('Yum, yum!'), ...[...new Set(Object.values(LV).flatMap(l => [...l.call, ...l.other]))].flatMap(k => [EN(Z[k][2]), ...says(k)]), ...[...new Set(Object.values(LV).flatMap(l => [...l.seek, ...(l.decoy || [])]))].flatMap(k => [EN(`Where is the ${k}?`), ...its(k), ...thats(k)]), ...its('lion'), EN(Z.lion[2]),
      ...Object.values(F).flatMap(f => [EN(`I want ${f[0]}, please!`), EN(f[0] + '!'), f[1] + '!', EN(`That's ${f[0]}.`), f[1] + '.']), ...Object.values(POS).flatMap(([e, t]) => [EN(`The cat is ${e}.`), EN(`Find the cat ${e}!`), EN(`This cat is ${e}.`), EN(`The cat is ${e}!`), t]), ...Object.values(H).flatMap(h => [h[1], h[2], h[3], EN(`Bye bye, ${h[0]}!`)])] });
})();


// Nhiệm vụ "Cái va li tí hon" (g_banmoi), thay bốn trò cũ: Công Viên Kết Bạn (chaoban), Hội Câu Lạc Bộ (thichlam), Đài Phát Thanh Tí Hon (hoidap), Ống Nhòm Bí Mật (danglam).
// Bum làm phiên dịch viên. Từ một cái va li bé xíu chui ra bạn Leo, rồi ba bạn nữa, rồi một con cá to bằng ô tô, và cuối cùng là... chính cô Vịt.
// Hồi 1: đáp lời chào, hỏi bạn rồi treo cờ, thắp nến. Hồi 2: mang quà tới bạn thích nó. Hồi 3: tìm mèo hoặc bóng, cho cá ăn. Hồi 4: chở cá ra biển, đưa kem cho bạn đang làm việc được nói tới.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', CREAM = '#fff6e2', SUN = '#ffd23f', RED = '#ff5a5f', sin = Math.sin, cos = Math.cos;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), bg = p => { p.catch(() => {}); return p; };
  for (const [k, v] of [['en.trochuyen', 'Hỏi đáp khi gặp bạn mới (tiếng Anh)'], ['en.thichlam', 'Thích làm gì (tiếng Anh)'], ['en.dangla', 'Ai đang làm gì (tiếng Anh)']]) if (!G.learn.SKILLS[k]) G.learn.SKILLS[k] = v;

  // ---------- kho của "Công Viên Kết Bạn"
  const AGE = { 4: 'four', 5: 'five', 6: 'six', 7: 'seven' }, LAND = ['Japan', 'France', 'Italy'], FLAGS = ['Vietnam', ...LAND], PETS = ['cat', 'dog', 'rabbit'];
  const V = {
    name: { q: "What's your name?", v: ['Leo'], a: n => `My name is ${n}.`, w: 'Câu này hỏi tên.' },
    age: { q: 'How old are you?', v: Object.keys(AGE), a: n => `I'm ${AGE[n]} years old.`, w: 'Câu này hỏi mấy tuổi.' },
    how: { q: 'How are you?', v: ['fine'], a: () => "I'm fine, thank you.", w: 'Câu này hỏi thăm con có khoẻ không.' },
    can: { q: 'Can you swim?', v: ['yes', 'no'], a: x => (x === 'yes' ? 'Yes, I can.' : "No, I can't."), w: 'Câu này hỏi có biết bơi không.' },
    pet: { q: 'Do you have a pet?', v: PETS, a: x => `Yes, I have a ${x}.`, w: 'Câu này hỏi có nuôi con vật nào không.' },
    from: { q: 'Where are you from?', v: FLAGS, a: x => `I'm from ${x}.`, w: 'Câu này hỏi bạn đến từ nước nào.' },
  }, qE = t => EN(V[t].q), aE = (t, v) => EN(V[t].a(v));
  // ---------- kho của "Hội Câu Lạc Bộ"
  const LIKE = { swimming: ['🏊', 'bơi'], running: ['🏃', 'chạy'], reading: ['📖', 'đọc sách'], dancing: ['💃', 'nhảy múa'], singing: ['🎤', 'hát'], drawing: ['🎨', 'vẽ'], cooking: ['🍳', 'nấu ăn'], cycling: ['🚲', 'đạp xe'] }, ACT = Object.keys(LIKE);
  const PAIR = [[0, 2], [1, 4], [3, 5], [6, 7], [2, 1], [4, 3], [5, 0], [7, 6]].map(p => p.map(i => ACT[i])), both = ([a, b]) => EN(`Who likes ${a} and ${b}?`), but = ([a, b]) => EN(`Who likes ${a}, but doesn't like ${b}?`);
  const like = (w, a, y = 1) => EN(w === 'I' ? `I ${y ? '' : "don't "}like ${a}.` : `${w} ${y ? 'likes' : "doesn't like"} ${a}.`), whoQ = a => EN(`Who likes ${a}?`), mean = a => [EN(a), `Từ này là ${LIKE[a][1]}.`];   // đọc từ trước rồi mới nói nghĩa, kẻo bé tưởng là nghĩa của câu vừa nghe
  // ---------- kho của "Đài Phát Thanh Tí Hon"
  const HUE = { red: '#f0525c', blue: '#4a90f0', green: '#5cc244', yellow: '#ffd23f' }, WHERE = ['in the box', 'on the box', 'next to the box'], FOODS = ['apples', 'milk', 'carrots', 'eggs'];
  const at = w => EN(`It is ${w}.`), theyAre = c => EN(`They are ${c}.`), are = n => EN(`There are ${['', '', 'two', 'three', 'four'][n]}.`), MANY = EN('How many are there?'), COLS = EN('What colour are they?'), CATQ = EN('Where is the cat?'), doQ = f => EN(`Do you like ${f}?`), NO = EN("No, I don't."), YES = EN('Yes, I do.'), CANQ = EN('Can it swim?'), CAN = EN('Yes, it can.');
  // ---------- kho của "Ống Nhòm Bí Mật"
  const ING = { ...Object.fromEntries('running sleeping eating reading swimming drawing singing'.split(' ').map(x => [x, x])), ball: 'kicking a ball', bike: 'riding a bike', kite: 'flying a kite' }, VI = { running: 'chạy', sleeping: 'ngủ', eating: 'ăn', reading: 'đọc sách', swimming: 'bơi', drawing: 'vẽ', singing: 'hát', ball: 'đá bóng', bike: 'đạp xe', kite: 'thả diều' };
  const DOING = Object.keys(ING), DUO = DOING.slice(0, 7), be = p => (p === 'They' ? 'are' : 'is'), is = (p, a) => EN(`${p} ${be(p)} ${ING[a]}.`), isnt = (p, a) => EN(`${p} ${be(p)}n't ${ING[a]}.`), doing = a => `Từ này nghĩa là đang ${VI[a]}.`, what = p => EN(`What ${be(p)} ${p.toLowerCase()} doing?`), ask1 = (p, a) => EN(`Is ${p.toLowerCase()} ${ING[a]}?`), nope1 = p => EN(`No, ${p.toLowerCase()} isn't.`);
  const acts = (n, from) => { let a; do a = some(from, n); while (a.includes('ball') && a.includes('running')); return a; };

  const P = {                                                              // câu của bốn trò cũ, giữ nguyên từng chữ
    ans: 'Bạn mới hỏi con. Con chọn câu đáp nhé.', chose: 'Con chọn', forq: 'Đó là câu đáp cho câu hỏi', again: 'Còn bạn đang hỏi', askit: 'Bạn mới trả lời thế này.', which: 'Vậy câu hỏi là câu nào?', said: 'Nhưng bạn ấy nói',
    here: 'Bạn này thì', two: 'Bạn phải hợp cả hai điều nhé.', He: 'Từ này chỉ một bạn trai.', She: 'Từ này chỉ một bạn gái.', They: 'Từ này chỉ nhiều bạn.', no: 'Từ này nghĩa là không.',
    hear: 'Mình nghe lại câu này nhé.', many: 'Câu này hỏi có bao nhiêu.', col: 'Câu này hỏi màu gì.', nope: 'Câu này nghĩa là khách không thích món này.', yum: 'Măm măm! Ngon quá!',
    gift: 'Món này gửi cho ai? Con nghe nhé.', end: 'Con có thêm nhiều bạn mới rồi! Con chào hỏi giỏi quá!',
  };
  const T = {                                                              // câu mới
    job: 'Khách nói tiếng Anh. Con làm phiên dịch viên giúp cô nhé?', knock: 'Cộc cộc! Con lại gần mở va li xem nhé.', flag: 'Con treo cờ và thắp nến mừng bạn mới nhé.', petp: 'Con tìm cả thú cưng của bạn nữa nhé.', askp: 'Con đi vào ô dấu hỏi để hỏi bạn.', mem: 'Con nghe kĩ, rồi treo cờ và thắp nến nhé.',
    more: 'Ơ, va li bé tí mà sao chui ra nhiều bạn thế?', bring: 'Con mang quà tới đúng bạn nhé.', cats: 'Ba bạn mèo giống hệt nhau! Con tìm đúng bạn mèo nhé.', balls: 'Bóng của bạn lăn khắp nơi! Con nhặt đúng bóng nhé.',
    big: 'Ôi, cá to quá! Con cho cá ăn món cá thích nhé.', sea: 'Cá to thế này phải ra biển thôi. Con lên xe nhé!', duck: 'Cạp cạp! Cô đi ké va li phép thuật đấy!', safe: 'Va li thật thì con đừng chui vào nhé.',
  };
  const HELLO = EN('Hello!'), NICE = EN('Nice to meet you!'), SWIM = EN('It is swimming.'), BYE = EN('Goodbye!');

  // ---------- đồ vật
  const eyes = (p, y, z, d, r) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + r * .3, y + r * .4, z + r * .8, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const note = (p, x, y, z, c, s = 1) => { p.ball(x, y, z, .17 * s, c, { seg: 7, sy: .8 }); p.box(x + .14 * s, y, z, .06 * s, .55 * s, .06, c, { flat: 1 }); p.box(x + .25 * s, y + .42 * s, z, .26 * s, .13 * s, .06, c, { rz: -.4, flat: 1 }); };
  const caseBase = p => { p.soft(0, .12, 0, 1.5, .5, 1.05, '#e8505b', { b: .12 }); p.box(0, .56, 0, 1.3, .07, .86, '#5a2338'); for (const s of [-1, 1]) { p.box(s * .5, .14, .5, .13, .46, .07, SUN); for (const z of [-.35, .35]) p.ball(s * .55, .1, z, .11, INK, { seg: 7 }); } p.box(0, .3, .53, .32, .14, .08, '#8a2d3c'); };
  const caseLid = p => { p.soft(0, 0, .52, 1.5, .3, 1.05, '#ff6b74', { b: .12 }); for (const s of [-1, 1]) p.box(s * .5, .02, 1, .13, .26, .1, SUN); p.disc(-.15, .55, .24, '#6cc7ff', .33, { seg: 12 }); p.disc(.2, .35, .15, '#8fe07a', .33, { seg: 10 }); };
  const wheel = (p, x, y, z, r) => { p.ring(x, y, z, r, .07, INK, { seg: 18 }); for (let i = 0; i < 3; i++) p.box(x + sin(i * 1.047) * r * -1, y - cos(i * 1.047) * r, z, .04, r * 2, .04, '#c9d2e0', { rz: -i * 1.047 }); p.ball(x, y, z, .09, SUN, { seg: 6 }); };
  const bike = p => { const c = '#ff5a5f'; wheel(p, -.75, .48, 0, .45); wheel(p, .75, .48, 0, .45); for (const [x1, y1, x2, y2] of [[-.75, .48, -.3, 1.05], [-.3, 1.05, .5, 1.1], [.5, 1.1, .75, .48], [-.3, 1.05, 0, .45], [0, .45, .5, 1.1], [-.75, .48, 0, .45]]) p.box(x1, y1, 0, .1, Math.hypot(x2 - x1, y2 - y1), .1, c, { rz: -Math.atan2(x2 - x1, y2 - y1) }); p.soft(-.34, 1.1, 0, .5, .13, .3, INK, { b: .05 }); p.box(.46, 1.05, 0, .08, .42, .08, '#8a93a7'); p.box(.5, 1.42, 0, .09, .09, .85, INK); };
  const book = p => { for (const s of [-1, 1]) { p.box(s * .43, 0, 0, .86, 1.05, .1, '#e8434f', { ry: s * -.28 }); p.box(s * .43, .06, -.1, .78, .93, .08, '#ffffff', { ry: s * -.28 }); } p.ball(-.42, .52, .16, .2, SUN, { seg: 8, sz: .3 }); p.box(.42, .4, .2, .5, .12, .05, '#ffffff', { ry: -.28 }); p.box(.42, .64, .2, .5, .12, .05, '#ffffff', { ry: -.28 }); };
  const mic = (p, h = 0) => { p.cyl(0, h, 0, .1, .75, '#4a4566', { r2: .16, seg: 9 }); p.ball(0, h + .9, 0, .27, '#c9d2e0', { seg: 10 }); p.ring(0, h + .8, 0, .24, .05, SUN, { rx: PI / 2, seg: 12 }); };
  const swimRing = (p, y = .3, r = .75) => { for (let i = 0; i < 12; i++) p.ball(cos(i * PI / 6) * r, y, sin(i * PI / 6) * r, .28, i % 4 < 2 ? RED : '#ffffff', { seg: 8 }); };
  const pan = (p, y = 0) => { p.cyl(0, y, 0, .62, .16, '#4a4566', { r2: .74, seg: 16 }); p.disc(0, 0, .62, '#2f2b45', y + .19, { seg: 16 }); p.box(1.15, y + .08, 0, .95, .11, .18, '#a8693c'); p.ball(.02, y + .2, .02, .4, '#ffffff', { seg: 10, sy: .22 }); p.ball(.05, y + .3, .05, .18, '#ffb52e', { seg: 8, sy: .6 }); };
  const canvas = p => { for (const s of [-1, 1]) p.box(s * .55, 0, -.1, .1, 2.1, .1, '#a8693c', { rz: s * .1 }); p.box(0, .8, 0, 1.7, 1.35, .08, '#ffffff', { flat: 1 }); p.box(0, .72, .02, 1.8, .1, .18, '#a8693c'); p.ball(.5, 1.82, .06, .2, SUN, { seg: 9, sz: .3 }); p.box(-.2, .95, .06, .6, .5, .04, '#ff8a5c', { flat: 1 }); p.cone(-.2, 1.45, .06, .46, .36, RED, { seg: 4, sz: .1, flat: 1, ry: PI / 4 }); p.box(0, .86, .06, 1.5, .12, .03, '#6cc95a', { flat: 1 }); };
  // quà trong va li, cầm trên đầu
  const GIFT = {
    swimming: p => swimRing(p, .35, .85), running: p => { for (const s of [-1, 1]) { p.soft(s * .42, 0, .1, .55, .3, 1.35, '#ffffff', { b: .1 }); p.soft(s * .42, .18, .15, .52, .4, 1.15, RED, { b: .16 }); p.soft(s * .42, .42, -.22, .5, .4, .5, RED, { b: .14 }); for (let i = 0; i < 2; i++) p.box(s * .42, .54 - i * .03, .2 + i * .22, .4, .07, .09, '#ffffff'); } },
    reading: p => p.at(0, .1, 0, 0, book, 1.25), singing: p => mic(p, .1), dancing: p => { p.soft(0, .05, 0, 1.75, .95, .6, '#8a6be0', { b: .12 }); for (const s of [-1, 1]) { p.cyl(s * .5, .52, .28, .34, .08, INK, { rx: PI / 2, seg: 14 }); p.cyl(s * .5, .52, .34, .17, .06, SUN, { rx: PI / 2, seg: 10 }); } p.box(0, .62, .31, .22, .2, .05, '#8fe9ff'); p.ring(0, 1, 0, .5, .06, '#c9b6ff', { seg: 14 }); note(p, .85, 1.35, 0, RED, 1.1); },
    drawing: p => { p.cyl(0, .55, 0, .82, .13, '#e8bd84', { rx: 1.1, seg: 18, sz: .8 }); [['#ff5a5f', -.42, .62], ['#ffd23f', -.1, .82], ['#4a90f0', .32, .78], ['#5cc244', .46, .5]].forEach(([c, x, y]) => p.ball(x, y - .02, .28 + (.8 - y) * .5, .17, c, { seg: 8, sy: .7 })); p.cyl(.75, .3, .3, .06, 1.1, '#8a5a34', { rz: -.5, seg: 6 }); p.ball(1.3, 1.3, .3, .15, '#b48cff', { seg: 7, sy: 1.5, rz: -.5 }); },
    cooking: p => p.at(-.3, .1, 0, 0, pan), cycling: bike,
  };

  // cách mỗi bạn chơi: g vẽ dưới đất, h vẽ gắn theo người, t cử động
  const lap = (r, t, sp, w) => { const u = t * sp, x = sin(u) * w, d = cos(u) > 0 ? 1 : -1; r.inn.position.x = x; r.inn.rotation.y = d * PI / 2 * .82; };
  const DO = {
    running: { g: p => { for (const s of [-1, 1]) { p.cone(s * 2, .05, .2, .28, .7, '#ff9f43', { seg: 9 }); p.cyl(s * 2, .28, .2, .2, .12, '#ffffff', { seg: 9 }); } }, t: (r, t, J) => { r.v.pose('walk', t * 1.7); lap(r, t, 1.7, 1.5); J.armL.rotation.x *= 1.6; J.armR.rotation.x *= 1.6; J.body.rotation.x = .16; } },
    reading: { h: p => p.at(0, 1.12, .92, 0, book, .92), t: (r, t, J) => { J.armL.rotation.x = J.armR.rotation.x = -1.2; J.armL.rotation.z = .12; J.armR.rotation.z = -.12; J.head.rotation.x = .22; J.head.rotation.y = sin(t * 1.6) * .3; } },
    singing: { h: p => { p.at(-.3, 1.42, .82, 0, q => { q.raw(new q.T.CylinderGeometry(.11, .07, .6, 8), -.1, -.12, .05, 1, 1, 1, '#4a4566', { rz: -.5 }); q.ball(.08, .2, .05, .2, '#c9d2e0', { seg: 9 }); }); p.ball(0, 1.76, .6, .12, '#a8434f', { seg: 8, sy: 1.2, sz: .5 }); p.part(0, 0, 0, q => { note(q, -1.1, 2.1, .3, RED, 1.5); note(q, 1, 2.5, .3, '#8a6be0', 1.6); note(q, .9, 1.5, .4, '#ffb52e', 1.2); }, (g, t) => { g.position.y = Math.abs(sin(t * 3)) * .4; }); }, t: (r, t, J) => { J.armR.rotation.x = -1.7; J.armR.rotation.z = .1; J.armL.rotation.z = 1.5 + sin(t * 4) * .5; J.head.rotation.x = -.12; J.head.rotation.z = sin(t * 3) * .16; } },
    dancing: { g: p => p.at(1.5, .05, -.4, 0, GIFT.dancing, .85), t: (r, t, J) => { r.v.pose('cheer', t * .8); r.inn.rotation.y = sin(t * 3) * .9; J.legL.rotation.z = Math.max(0, sin(t * 6)) * .5; J.legR.rotation.z = -Math.max(0, -sin(t * 6)) * .5; J.body.rotation.z = sin(t * 6) * .14; } },
    drawing: { g: p => p.at(.95, .05, -.1, -.22, canvas), h: p => p.part(.42, 1.2, .55, q => { q.box(0, 0, 0, .07, .7, .07, '#8a5a34', { rz: -.7 }); q.ball(.5, .56, 0, .11, '#b48cff', { seg: 7 }); }, (g, t) => { g.position.y = 1.2 + sin(t * 5) * .14; }), t: (r, t, J) => { r.inn.position.x = -.75; r.inn.rotation.y = .75; J.armL.rotation.x = -1.35 + sin(t * 5) * .22; J.armL.rotation.z = .1; } },
    cooking: { g: p => { p.soft(0, 0, .95, 1.7, .95, .8, '#ffffff', { b: .1 }); p.box(0, .25, 1.36, 1.1, .45, .04, '#5b6880'); p.disc(0, .95, .55, INK, 1, { seg: 14 }); }, h: p => p.part(0, 1.02, .95, q => pan(q), (g, t) => { const u = (t * .7) % 1; g.position.y = 1.02 + (u < .4 ? sin(u / .4 * PI) * .5 : 0); g.rotation.z = u < .4 ? sin(u / .4 * PI) * .3 : 0; }), t: (r, t, J) => { J.armL.rotation.x = J.armR.rotation.x = -1; } },
    bike: { h: p => p.at(0, .08, 0, -PI / 2, bike, 1.12), t: (r, t, J) => { lap(r, t, 1.4, 1.5); r.v.g.position.y = .52; r.v.g.position.z = -.35; J.legL.rotation.x = -.7 + sin(t * 8) * .5; J.legR.rotation.x = -.7 - sin(t * 8) * .5; J.armL.rotation.x = J.armR.rotation.x = -1; J.body.rotation.x = .14; } },
    swimming: { g: p => { p.cyl(0, .02, 0, 1.75, .42, '#ff9fc4', { seg: 24 }); p.disc(0, 0, 1.58, '#5fd0ff', .48, { seg: 24 }); for (let i = 0; i < 10; i++) p.ball(cos(i * .628) * 1.7, .42, sin(i * .628) * 1.7, .2, i % 2 ? '#ffffff' : RED, { seg: 7 }); p.part(0, .55, 0, q => { for (let i = 0; i < 5; i++) q.ball(cos(i * 1.257) * 1.15, 0, sin(i * 1.257) * 1.15, .13, '#ffffff', { seg: 6 }); }, (g, t) => { g.position.y = .5 + Math.abs(sin(t * 7)) * .35; }); }, h: p => swimRing(p, .72, .62), t: (r, t, J) => { r.v.g.position.y = -.35; r.inn.rotation.z = sin(t * 2.5) * .08; J.armL.rotation.x = t * 6; J.armR.rotation.x = t * 6 + PI; J.body.rotation.x = .12; } },
    sleeping: { g: p => { p.soft(.1, .05, 0, 3.3, .3, 1.5, '#a8693c', { b: .1 }); p.soft(.1, .3, 0, 3.2, .3, 1.4, '#ffffff', { b: .12 }); p.soft(-1.15, .55, 0, .75, .26, 1.1, '#bfe6ff', { b: .1 }); p.soft(.75, .5, .02, 1.9, .95, 1.5, '#8a7bff', { b: .3 }); for (const x of [.4, 1.1]) p.box(x, .52, .02, .18, .97, 1.53, '#b9afff'); p.part(-.7, 1.9, 0, q => { [[0, 0, .5], [.55, .55, .7], [1.25, 1.2, .95]].forEach(([x, y, s]) => { q.box(x, y, 0, .6 * s, .13 * s, .1, '#ffffff', { flat: 1 }); q.box(x, y + .55 * s, 0, .6 * s, .13 * s, .1, '#ffffff', { flat: 1 }); q.box(x - .23 * s, y + .06 * s, 0, .13 * s, .7 * s, .09, '#ffffff', { rz: -.72, flat: 1 }); }); }, (g, t) => { g.position.y = 1.7 + sin(t * 1.6) * .2; }); }, head: p => { p.soft(0, .44, .53, .95, .34, .2, '#4a5fd0', { b: .08 }); for (const s of [-1, 1]) p.ring(s * .22, .64, .64, .1, .025, '#ffffff', { seg: 10 }); }, t: (r, t, J) => { r.v.g.position.set(.75, 1.02 + sin(t * 1.6) * .03, 0); r.v.g.rotation.z = PI / 2; J.armL.rotation.z = J.armR.rotation.z = 0; } },
    eating: { g: p => { p.cyl(0, 0, 1, .15, .8, '#a8693c', { seg: 8 }); p.cyl(0, .78, 1, 1.05, .12, '#e6a35c', { seg: 18 }); p.cyl(0, .9, 1, .55, .05, '#ffffff', { seg: 14 }); p.ball(.18, 1.05, 1, .2, RED, { seg: 8 }); p.ball(-.2, 1.05, 1.08, .2, '#8fdc4f', { seg: 8 }); p.ball(0, 1.05, .8, .2, '#ffb52e', { seg: 8 }); }, h: p => p.part(.3, 1.5, .8, q => { q.ball(0, 0, 0, .3, RED, { seg: 10 }); q.ball(.1, .32, 0, .12, '#5cc54a', { seg: 6, sy: .4 }); }, (g, t) => { g.position.y = 1.5 + sin(t * 4) * .2; }), t: (r, t, J) => { J.armL.rotation.x = -1.65 - sin(t * 4) * .25; J.armL.rotation.z = -.12; J.head.rotation.x = sin(t * 4) * .1; } },
    ball: { g: p => p.part(0, .5, 0, q => { q.ball(0, 0, 0, .48, '#ffffff', { seg: 12 }); for (let i = 0; i < 8; i++) q.ball(cos(i * 2.4) * .4, sin(i * 1.7) * .34, sin(i * 2.4) * .4, .13, INK, { seg: 5 }); }, (g, t) => { const u = (t * .75) % 1, k = sin(u * PI); g.position.set(.1 + k * 1.7, .5 + k * 1.2, .75 + k * .5); g.rotation.z = -t * 5; }), t: (r, t, J) => { const u = (t * .75) % 1; r.inn.position.x = -.8; r.inn.rotation.y = .95; J.legL.rotation.x = u < .3 ? -1.25 * sin(u / .3 * PI) : 0; J.armL.rotation.z = .8; J.armR.rotation.z = -.8; } },
    kite: { g: p => p.part(1.1, 3.9, 0, q => { q.box(0, -.75, 0, 1.05, 1.05, .08, RED, { rz: PI / 4, flat: 1 }); q.box(.37, -.74, .05, .08, 1.45, .05, '#ffffff', { rz: 0, flat: 1 }); for (let i = 0; i < 4; i++) q.ball(.45 + (i % 2) * .16, -1 - i * .3, 0, .13, [SUN, '#6cc7ff', '#8fe07a', SUN][i], { seg: 6 }); }, (g, t) => { g.position.x = 1.1 + sin(t * 1.5) * .35; g.position.y = 3.9 + sin(t * 2.2) * .2; g.rotation.z = sin(t * 1.5) * .2; }), h: p => { for (let i = 0; i < 9; i++) p.ball(.35 + i * .11, 1.95 + i * .17, .35 - i * .03, .045, '#ffffff', { seg: 4, flat: 1 }); }, t: (r, t, J) => { J.armL.rotation.x = -2 + sin(t * 1.5) * .15; J.armL.rotation.z = .1; J.armR.rotation.x = -1.6; J.head.rotation.x = -.25; } },
  }; DO.cycling = DO.bike;

  // ---------- các bạn (tên bịa, tóc áo theo trò cũ)
  const skirt = c => p => p.cyl(0, .4, 0, .74, .5, c, { r2: .46, seg: 14 });
  const KID = {
    Leo: { p: 'He', e: '👦', look: { color: '#ffd9b8', hair: '#d9823f', top: '#5fc8ff', bottom: '#3b5bb5', s: 1, extraHead(p) { for (let i = 0; i < 5; i++) p.cone((i - 2) * .17, 1.02 - Math.abs(i - 2) * .05, .12, .17, .36, '#d9823f', { seg: 6, rz: -(i - 2) * .25, rx: .3 }); } } },
    Nina: { p: 'She', e: '👧', look: { color: '#f2b98a', hair: '#3b2a55', top: '#ffd23f', s: 1, extraBody: skirt('#ffd23f'), extraHead(p) { for (const s of [-1, 1]) p.ball(s * .56, .2, -.12, .24, '#3b2a55', { seg: 9, sy: 2.1 }); for (const s of [-1, 1]) p.cone(s * .18, 1.12, .25, .17, .32, RED, { seg: 7, rz: s * PI / 2 }); } } },
    Omar: { p: 'He', e: '🧒', look: { color: '#b87848', hair: '#2b2140', top: '#7ed957', bottom: '#ff8f3d', s: 1, extraHead(p) { for (let i = 0; i < 7; i++) p.ball(cos(i * .9) * .4, 1.02 + (i % 2) * .08, sin(i * .9) * .32 - .1, .22, '#2b2140', { seg: 7 }); } } },
    Zoe: { p: 'She', e: '👧', look: { color: '#ffe0c4', hair: '#e85d75', top: '#b48cf2', s: 1, extraBody: skirt('#b48cf2'), extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .5, 1.05, -.05, .29, '#e85d75', { seg: 9 }); p.ring(s * .4, .9, 0, .18, .05, '#ffffff', { rx: PI / 2, rz: s * .6, seg: 9 }); } } } },
  }, NAMES = Object.keys(KID);

  // ---------- đồ mừng khách
  const cake = n => p => { p.cyl(0, 0, 0, 1.3, .12, '#ffffff', { seg: 20 }); p.cyl(0, .12, 0, 1.12, .85, '#ff9fc4', { seg: 20 }); p.cyl(0, .9, 0, 1.18, .2, '#fffaf0', { seg: 20 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .698) * 1.12, .84, sin(i * .698) * 1.12, .16, '#fffaf0', { seg: 6, sy: 1.4 }); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .33, z = i % 2 ? -.3 : .28; p.cyl(x, 1.08, z, .08, .62, ['#4a90f0', '#ff5a5f', '#5cc244'][i % 3], { seg: 7 }); p.ball(x, 1.84, z, .12, '#ffb52e', { seg: 7, sy: 1.6 }); } };
  const flag = c => p => {
    p.cyl(0, 0, 0, .5, .2, '#cfc6b8', { seg: 12 }); p.cyl(0, .15, 0, .09, 4.1, '#ffffff', { seg: 8 }); p.ball(0, 4.3, 0, .18, SUN, { seg: 8 }); if (!c) return; const X = 1.18, Y = 2.65;
    if (c === 'Vietnam') { p.box(X, Y, 0, 2.2, 1.45, .07, '#e8313a', { flat: 1 }); for (const z of [.05, -.05]) for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.raw(new p.T.CircleGeometry(1, 3).rotateZ(PI / 2), X + sin(a) * .2, Y + .72 + cos(a) * .2, z, .12, .3, 1, '#ffe03a', { flat: 1, rz: -a, ry: z < 0 ? PI : 0 }); p.cyl(X, Y + .72, z, .15, .01, '#ffe03a', { rx: PI / 2, seg: 10, flat: 1 }); } }
    else if (c === 'Japan') { p.box(X, Y, 0, 2.2, 1.45, .07, '#ffffff', { flat: 1 }); p.cyl(X, Y + .72, -.06, .43, .12, '#e8313a', { rx: PI / 2, seg: 20, flat: 1 }); }
    else [c === 'France' ? '#2f55c9' : '#2f9e4f', '#ffffff', '#e8313a'].forEach((k, i) => p.box(X + (i - 1) * .733, Y, 0, .733, 1.45, .07, k, { flat: 1 }));
  };
  const smile = p => { p.cyl(0, 0, 0, .12, .9, '#8a5a34', { seg: 7 }); p.ball(0, 1.75, 0, 1, SUN, { seg: 18 }); eyes(p, 1.98, .9, .34, .14); for (const s of [-1, 1]) p.ball(s * .62, 1.62, .74, .15, '#ff9f7a', { seg: 7, sz: .4 }); for (let i = 0; i < 7; i++) { const a = PI * (1.15 + i * .1167); p.ball(cos(a) * .45, 1.78 + sin(a) * .42, .94 - Math.abs(i - 3) * .03, .08, '#a8434f', { seg: 6 }); } };
  const beast = (p, k) => {
    const c = { cat: '#ff9f43', dog: '#c98a52', rabbit: '#ffffff' }[k]; p.ball(0, .5, 0, .48, c, { seg: 11, sy: 1.05 }); p.ball(0, .46, .26, .3, CREAM, { seg: 9, sz: .7 }); p.ball(0, 1.22, .08, .5, c, { seg: 13, sy: .92 }); eyes(p, 1.3, .53, .19, .085); p.ball(0, 1.08, .5, .2, CREAM, { seg: 8, sy: .7, sz: .6 }); p.ball(0, 1.15, .63, .07, k === 'dog' ? INK : '#ff7f9f', { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .22, .1, .32, .17, c, { seg: 7, sy: .7 }); if (k === 'cat') { p.cone(s * .3, 1.52, .05, .2, .42, c, { seg: 5, rz: -s * .2 }); for (const y of [1.02, 1.12]) p.box(s * .42, y, .5, .36, .03, .03, INK, { rz: s * (y - 1.07) * 3 }); } if (k === 'dog') p.ball(s * .5, 1.16, .02, .17, '#7a4a2a', { seg: 8, sy: 2 }); if (k === 'rabbit') { p.ball(s * .18, 2, 0, .15, c, { seg: 8, sy: 3.2 }); p.ball(s * .18, 2, .08, .08, '#ffb3c4', { seg: 7, sy: 4 }); } }
    if (k === 'cat') for (let i = 0; i < 5; i++) p.ball(.5 + sin(i * .5) * .3, .25 + i * .2, -.25, .12, i % 2 ? '#ffffff' : c, { seg: 7 });
  };
  const cushion = k => p => { p.soft(0, 0, 0, 2, .42, 1.7, '#8a7bff', { b: .18 }); for (const x of [-1, 1]) for (const z of [-1, 1]) p.ball(x * .95, .22, z * .8, .14, SUN, { seg: 7 }); if (k) p.at(0, .38, 0, 0, q => beast(q, k), 1.05); };
  const crate = open => p => { const c = '#d99a55', d = '#a86a35'; if (open) { p.box(0, 0, 0, 1.9, .12, 1.5, d); p.box(0, 0, -.72, 1.9, 1.1, .1, c); for (const s of [-1, 1]) p.box(s * .92, 0, 0, .1, 1.1, 1.5, c); p.box(0, 0, .72, 1.9, .85, .1, c); } else p.box(0, 0, 0, 1.9, 1.15, 1.5, c); for (const y of open ? [.1, .5] : [.12, .48, .84]) p.box(0, y, .79, 1.9, .22, .05, '#f0c088', { flat: 1 }); };
  const catAt = w => p => { p.at(w === 'next to the box' ? -.6 : 0, 0, -1.9, 0, q => { crate(w === 'in the box')(q); if (w === 'in the box') q.at(0, .22, .1, 0, k => beast(k, 'cat')); if (w === 'on the box') q.at(0, 1.13, 0, 0, k => beast(k, 'cat')); if (w === 'next to the box') q.at(1.85, 0, .15, 0, k => beast(k, 'cat'), 1.05); }); };
  const FOOD = {
    apples: p => { p.ball(0, .75, 0, .7, '#ff4d4d', { seg: 12, sy: .92 }); p.cyl(0, 1.28, 0, .06, .35, '#6b4a35', { seg: 5 }); p.ball(.25, 1.55, 0, .24, '#5cc54a', { sy: .4, seg: 7 }); },
    milk: p => { p.box(0, .05, 0, 1, 1.25, .9, '#ffffff'); p.box(0, .35, 0, 1.04, .5, .94, '#5cb8f5'); p.roof(0, 1.3, 0, 1, .42, .9, '#e8f1fb'); p.box(0, 1.62, 0, .2, .24, .92, '#5cb8f5'); p.ball(0, .6, .48, .2, '#ffffff', { seg: 7, sz: .3, sy: 1.2 }); },
    carrots: p => { p.raw(new p.T.ConeGeometry(.42, 1.5, 10).rotateX(PI), 0, .82, 0, 1, 1, 1, '#ff8a2b', { rz: .25 }); for (let i = -1; i < 2; i++) p.ball(.2 + i * .2 - .4, 1.75, 0, .17, '#57b84a', { seg: 7, sy: 2.1, rz: -i * .4 }); },
    eggs: p => { p.ball(0, .75, 0, .6, '#fff3e0', { seg: 13, sy: 1.25 }); p.cyl(0, 0, 0, .5, .35, '#6cc7ff', { r2: .62, seg: 12 }); for (const [x, y] of [[-.25, .9], [.25, 1.05], [0, .65]]) p.ball(x, y, .5, .08, '#f0c9a0', { seg: 6 }); },
  };
  const fish = p => {                                                      // đầu quay về -x, đáy ở y = 0, dài chừng 6,6
    const c = '#36b5e8', y = 1.95; p.ball(0, y, 0, 2.35, c, { seg: 22, sy: .82, sz: .64, top: '#7fdcff' }); p.ball(.25, y - .52, 0, 1.75, '#fff3cf', { seg: 20, sy: .82, sz: .7 }); for (const s of [-1, 1]) p.ball(2.85, y + s * .62, 0, .95, '#ffb52e', { seg: 12, sy: .6, sz: .22, rz: s * .75 });
    for (let i = 0; i < 5; i++) p.ball(-.7 + i * .5, y + 1.95 - Math.abs(i - 2) * .17, 0, .5, '#ffb52e', { seg: 9, sz: .3, sy: 1.1, rz: -.4 }); for (const s of [-1, 1]) p.ball(-2.2, y - .28 + s * .2, 0, .42, '#ff7f9f', { seg: 10, sy: .55, sz: 1.1 });
    for (const s of [-1, 1]) { p.ball(-1.2, y + .6, s * 1.12, .56, '#ffffff', { seg: 13, sz: .55 }); p.ball(-1.28, y + .58, s * 1.38, .28, INK, { seg: 10, sz: .5 }); p.ball(-1.36, y + .7, s * 1.52, .09, '#ffffff', { seg: 6 }); p.ball(-1.3, y - .22, s * 1.28, .24, '#ff9fb2', { seg: 8, sz: .3 }); for (const [x, h, r] of [[.6, .55, .24], [1.15, .1, .2], [.25, 1.05, .17], [1.3, .75, .15]]) p.ball(x, y + h, s * 1.3 * Math.sqrt(Math.max(.1, 1 - x * x / 5.5 - h * h / 3.7)) + s * .1, r, '#ffe27a', { seg: 7, sz: .35 }); p.ball(.15, y - .35, s * 1.5, .6, '#ffb52e', { seg: 9, sy: .5, sz: .25, rz: -.4 }); }
  };
  const cone = p => { p.raw(new p.T.ConeGeometry(.36, .95, 9).rotateX(PI), 0, .55, 0, 1, 1, 1, '#e8a95a'); p.ball(0, 1.12, 0, .43, '#ff9fc4', { seg: 11 }); p.ball(0, 1.6, 0, .34, CREAM, { seg: 10 }); p.ball(0, 1.98, 0, .14, RED, { seg: 7 }); };
  const ask3d = {                                                          // mức 3: vật nào ứng với câu hỏi nào
    name: p => { p.cyl(0, 0, -1.7, .1, 1, '#8a5a34', { seg: 6 }); p.box(0, .9, -1.7, 2.1, 1.35, .14, '#4a90f0'); p.box(0, 1, -1.6, 1.9, .8, .06, '#ffffff', { flat: 1 }); for (let i = 0; i < 5; i++) p.box(-.64 + i * .32, 1.18, -1.56, .2, .08, .03, INK, { flat: 1 }); }, age: p => p.at(0, 0, -1.7, 0, cake(3)), how: p => p.at(0, 0, -1.7, 0, smile), can: p => p.at(0, 0, -1.7, 0, q => q.raw(new q.T.TorusGeometry(.8, .3, 8, 18), 0, 1.15, 0, 1, 1, 1, RED)),
    pet: p => p.at(0, 0, -1.7, 0, cushion('dog')), from: p => { const z = -1.7; p.cyl(0, 0, z, .6, .18, '#8a5a34', { seg: 14 }); p.cyl(0, .1, z, .1, .4, '#8a5a34', { seg: 7 }); p.ball(0, 1.35, z, .95, '#4db8f0', { seg: 18 }); for (const [x, y, r] of [[-.35, 1.6, .42], [.4, 1.15, .4], [.25, 1.95, .28], [-.45, .95, .25]]) p.ball(x, y, z + Math.sqrt(Math.max(.05, .9 - x * x - (y - 1.35) ** 2)) - .12, r, '#66c95a', { seg: 8, sz: .5 }); },
  };
  const ANS3D = { age: cake(5), from: flag('Vietnam'), how: smile };       // Bum năm tuổi, ở Việt Nam, khoẻ mạnh

  const pic = (l, s) => `<div style="display:flex;gap:6px">${l.map(([a, y]) => `<div style="position:relative;font-size:${s}px;line-height:1.1">${LIKE[a][0]}<span style="position:absolute;right:-9px;bottom:-8px;font-size:${Math.round(s * .5)}px;${y ? '' : 'color:#e2403a;font-weight:900'}">${y ? '❤️' : '✖'}</span></div>`).join('')}</div>`;

  async function steps(m, lv) {
    const B = C.blocks.park, D = C.blocks.beach, bx = B.x, bz = B.z, dx = D.x, dz = D.z, giver = m.npc('npark'), Pl = C.player;
    const away = ['nbeach1', 'nbeach2', 'nbeach3'].map(i => m.npc(i)).filter(Boolean); m.clean(() => away.forEach(n => { n.hidden = false; }));   // nhường chỗ trên bãi cát cho các bạn chơi
    const hold = () => { if (!Pl.frozen) C.freeze(true); }, free = () => { m.shot(null); while (Pl.frozen) C.freeze(false); };
    m.clean(() => { if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; giver.y = 0; giver.g.scale.setScalar(1); } });
    const tick = f => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };

    // ---- một bạn: vật tạm biết đi, biết nói, biết chơi
    const mk = f => { const p = new C.Paint(); f(p); const g = p.mesh(); g.userData.tk = p.parts; return g; };
    const kids = {}, kid = (n, x, z) => {
      const r = m.prop(() => {}, x, 0, z), v = C.villager(KID[n].look), T3 = window.THREE; r.v = v; r.n = n; r.p = KID[n].p; r.inn = new T3.Group(); r.inn.add(v.g); r.g.add(r.inn); r.anim = 'idle'; r.act = null; let L = [];
      r.set = a => { L.forEach(g => { g.parent && g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); L = []; r.act = a; if (!a) return; const d = DO[a]; if (d.g) { const g = mk(d.g); r.g.add(g); L.push(g); } if (d.h) { const g = mk(d.h); r.inn.add(g); L.push(g); } if (d.head) { const g = mk(d.head); v.J.head.add(g); L.push(g); } };
      const off = tick(t => { r.inn.position.set(0, 0, 0); r.inn.rotation.set(0, 0, 0); v.g.position.set(0, 0, 0); v.g.rotation.set(0, 0, 0); v.J.legL.rotation.z = v.J.legR.rotation.z = 0; v.pose(r.anim, t); if (r.act && r.anim === 'idle') { DO[r.act].t(r, t, v.J); } L.forEach(g => g.userData.tk.forEach(a => a.tick && a.tick(a.g, t))); });
      r.go = async (tx, tz, ms = 900) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = 0; r.anim = 'idle'; };
      r.end = () => { off(); r.remove(); }; return (kids[n] = r);
    };
    const tell = async (r, l) => { const was = r.anim; r.anim = 'talk'; try { await m.say(l, KID[r.n].e); } finally { r.anim = was === 'talk' ? 'idle' : was; } };

    // ---- cái va li
    const bag = (x, z, y = 0, s = 1) => {
      const b = m.prop(caseBase, x, y, z, { s }), l = m.prop(caseLid, x, y + .58 * s, z - .52 * s, { s, shadow: false }), all = [b, l]; let a = 0;
      return { b, l, x, z, lid: v => m.tween(260, u => { l.g.rotation.x = a + (v - a) * u; }).then(() => { a = v; }), shake: async ms => { await m.tween(ms, u => { const w = sin(u * ms / 26) * .12 * (u < 1 ? 1 : 0); b.g.rotation.z = l.g.rotation.z = w; }); }, move: (tx, ty, tz, ms, arc) => Promise.all([b.move(tx, ty, tz, ms, arc), l.move(tx, ty + .58 * s, tz - .52 * s, ms, arc)]), remove: () => all.forEach(q => q.remove()) };
    };
    // chui ra: từ bé tí phình to, bay vòng cung tới chỗ đứng
    const pop = async (r, x, z, ms = 650) => { G.sfx('pop'); r.g.scale.setScalar(.12); r.anim = 'cheer'; await Promise.all([r.move(x, 0, z, ms, 3), m.tween(ms, u => r.g.scale.setScalar(.12 + .88 * u))]); r.anim = 'idle'; };
    const dive = async (r, x, z, ms = 450) => { r.set(null); r.anim = 'cheer'; await Promise.all([r.move(x, .4, z, ms, 2.6), m.tween(ms, u => r.g.scale.setScalar(1 - .9 * u))]); G.sfx('pop'); r.end(); delete kids[r.n]; };

    // ================= MỞ ĐẦU: va li kêu cộc cộc
    let bagP = bag(bx, bz + 1.6); const stopKnock = tick(t => { const u = t % 1.6, w = u < .5 ? sin(u * 38) * .12 : 0; bagP.b.g.rotation.z = bagP.l.g.rotation.z = w; });
    await m.go({ x: bx, z: bz + 4.4 }, { say: T.knock, icon: '🧳', r: 1.9 }); stopKnock(); hold(); m.shot({ x: bx - .8, z: bz + 2.4, y: 1.5, yaw: 0, dist: 10.5, pitch: .3 }); bg(m.walk(bx + 2.2, bz + 5)); await bagP.lid(-1.9);
    const leo = kid('Leo', bx, bz + 1.6); await pop(leo, bx - 2.6, bz + 2.4); leo.anim = 'wave'; await tell(leo, HELLO); leo.anim = 'idle'; if (lv < 3) { await m.say([HELLO, qE('name')], '🙋'); await tell(leo, aE('name', 'Leo')); } bg(leo.go(bx - 10, bz + 3.6, 800)); free();
    bg(m.say(lv < 3 ? NICE : HELLO, '🙋')); await m.go({ x: bx - 7.4, z: bz + 6 }, { icon: '👋', r: 2 });   // chạy tới chào lại bạn

    // ================= HỒI 1: chào hỏi
    if (lv < 3) {
      const t = one(Object.keys(ANS3D)), v = { age: 5, from: 'Vietnam', how: 'fine' }, O = [t, ...some(Object.keys(ANS3D).filter(x => x !== t), lv)];
      await m.choose({ key: 'dap-' + t, label: `Đáp câu: ${V[t].q}`, options: O.map(x => ({ x, ok: x === t, build: p => p.at(x === 'from' ? -.6 : 0, 0, -1.7, 0, ANS3D[x]) })),
        ask: async () => { await m.say(P.ans); await tell(leo, qE(t)); }, explain: o => [P.chose, aE(o.x, v[o.x]), P.forq, qE(o.x), P.again, qE(t)], brief: () => [P.again, qE(t), V[t].w], after: () => m.say(aE(t, v[t]), '🙋') });
    } else {
      const t = one(Object.keys(V)), v = t === 'from' ? one(LAND) : one(V[t].v), O = [t, ...some(Object.keys(V).filter(x => x !== t), 2)];
      await m.choose({ key: 'hoi-' + t, label: `Tìm câu hỏi cho: ${V[t].a(v)}`, options: O.map(x => ({ x, ok: x === t, html: '❓', cls: 'item', y: 3.7, build: ask3d[x] })),
        ask: async () => { await m.say(P.askit); await tell(leo, aE(t, v)); await m.say(P.which); }, explain: o => [P.chose, qE(o.x), V[o.x].w, P.said, aE(t, v)], brief: o => [P.chose, qE(o.x), V[o.x].w, P.said, aE(t, v)], after: () => m.say(qE(t), '🙋') });
    }

    // treo cờ, thắp nến, đón thú cưng theo đúng lời bạn
    {
      const ts = lv === 1 ? ['from', 'age'] : ['from', 'age', 'pet'], want = { from: one(LAND), age: +one(Object.keys(AGE)), pet: one(PETS) }, got = {}, col = lv === 1 ? [-5, 5] : [-7.4, 7.4, 0], obj = {}, X = Object.fromEntries(ts.map((t, i) => [t, col[i]]));
      const draw = (t, bounce) => { if (obj[t]) obj[t].remove(); const f = { from: flag, age: n => p => { p.cyl(0, 0, 0, .8, .14, '#8a5a34', { seg: 14 }); p.cyl(0, .1, 0, .22, 1.3, '#a8693c', { seg: 9 }); p.at(0, 1.35, 0, 0, cake(n || 0)); }, pet: cushion }[t](got[t]); obj[t] = m.prop(f, bx + X[t] - (t === 'from' ? .6 : 0), 0, bz + 4.6, { s: t === 'age' ? 1.25 : 1.1 }); if (bounce) { const o = obj[t], s0 = o.g.scale.x; bg(m.tween(240, u => { if (obj[t] === o) o.g.scale.setScalar(s0 * (1 + sin(u * PI) * .14)); })); } };
      const put = (t, v, b) => { got[t] = v; draw(t, b); }, reset = () => ts.forEach(t => put(t, null)), next = t => { const l = { from: FLAGS, pet: PETS }[t]; put(t, t === 'age' ? ((got.age || 0) + 1) % 8 : l[(l.indexOf(got[t]) + 1) % l.length], true); return t === 'from' ? m.say(aE(t, got[t]), '🚩') : null; }, say3 = () => tell(leo, ts.map(t => aE(t, want[t])));
      const saidE = (t, x) => (x == null || (t === 'age' && !AGE[x]) ? [] : [P.chose, aE(t, x)]);
      bg(leo.go(bx + (lv === 1 ? 0 : 3.7), bz + 3.4, 900));
      if (lv === 3) await m.go({ x: bx + 3.7, z: bz + 6.6 }, { say: [T.mem, T.petp], icon: '👂', r: 2 });
      await m.make({ key: `don-ban-${want.from}-${want.age}${lv > 1 ? '-' + want.pet : ''}`.toLowerCase(), label: `Hỏi rồi đón bạn: ${ts.map(t => V[t].a(want[t])).join(' ')}`, shot: { x: 0, z: -.6, y: 2.4, dist: 23, pitch: .5 },
        build: api => {
          reset(); const I = { from: '🌍', age: '🎂', pet: '🐾' }, N = { from: '🚩', age: '🕯️', pet: '🔄' };
          for (const t of ts) { if (lv < 3) api.pad(X[t] - 1.95, .4, `<span style="font-size:42px">${I[t]}❓</span>`, () => tell(leo, [qE(t), aE(t, want[t])]), { color: '#ffd97a', y: 1.3 }); api.pad(X[t] + (lv < 3 ? 1.95 : 0), .4, `<span style="font-size:42px">${N[t]}</span>`, () => next(t), { color: '#8fd3ff', y: 1.3 }); }
          if (lv === 3) api.pad(-10, 4, '👂', say3, { color: '#ffd97a', y: 1.3 });
        },
        check: () => { const t = ts.find(k => got[k] !== want[k]); return t ? { t, x: got[t] } : true; }, reset, wrong: () => { ts.forEach(t => put(t, want[t])); put(ts[0], FLAGS.find(x => x !== want.from)); },
        solve: async fast => { for (const t of ts) { if (!fast) await tell(leo, aE(t, want[t])); if (t === 'age' && !fast) for (let i = 1; i <= want.age; i++) { put('age', i, true); G.sfx('pop'); await m.nap(260); } else put(t, want[t], true); } },
        ask: again => (lv === 3 ? say3() : m.say(lv === 2 ? [T.flag, T.petp, T.askp] : [T.flag, T.askp])), explain: r => [...saidE(r.t, r.x), P.said, aE(r.t, want[r.t])], after: async () => { leo.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4); await m.nap(500); await tell(leo, NICE); leo.anim = 'idle'; } });
      Object.values(obj).forEach(o => o.remove());
    }

    // ================= HỒI 2: cả đám chui ra, mang quà tới bạn thích món đó
    const four = lv > 1, crew = four ? NAMES : one([['Leo', 'Nina', 'Zoe'], ['Leo', 'Nina', 'Omar']]);
    hold(); m.shot({ x: bx, z: bz + 2.6, y: 1.8, yaw: 0, dist: 13, pitch: .32 }); bg(m.walk(bx + 5, bz + 7)); bg(leo.go(bx - 4.8, bz + 3, 700)); await bagP.shake(500);
    { const talk = bg(m.say(T.more)); const px = [-2.4, 2.4, 4.8]; let i = 0; for (const n of crew.slice(1)) { await pop(kid(n, bx, bz + 1.6), bx + px[i], bz + 3 - (i === 2 ? .3 : 0), 600); i++; } await talk; } free(); await m.go({ x: bx, z: bz + 6.2 }, { say: T.bring, icon: '🎁', r: 2 });
    {
      const who = crew.map(n => kids[n]); let info, items;
      if (lv === 1) { const a = some(ACT, 3); info = who.map((r, i) => [[a[i], 1]]); items = who.map((r, i) => ({ a: a[i], bin: r.n, s: whoQ(a[i]) })); }
      else if (lv === 2) { const [a, b] = some(ACT, 2), tw = { Leo: a, Nina: a, Omar: b, Zoe: b }; info = who.map(r => [[tw[r.n], 1]]); items = some(who, 3).map(r => ({ a: tw[r.n], bin: r.n, s: like(r.p, tw[r.n]) })); }
      else { const pr = one(PAIR), [a, b] = pr, o = G.shuffle(who); const h = new Map([[o[0], [1, 1]], [o[1], [1, 0]], [o[2], [0, 1]], [o[3], [0, 0]]]); info = who.map(r => [[a, h.get(r)[0]], [b, h.get(r)[1]]]); items = [{ a, bin: o[0].n, s: both(pr) }, { a, bin: o[1].n, s: but(pr) }]; }
      const bins = who.map((r, i) => ({ id: r.n, r, l: info[i], html: pic(info[i], lv === 3 ? 48 : 62), cls: 'item', y: 4.7 }));
      const whyNot = (it, b) => { if (lv === 3) { const [k, y] = it.s === both([b.l[0][0], b.l[1][0]]) ? b.l.find(q => !q[1]) : b.l[0][1] ? b.l[1] : b.l[0]; return [P.here, like(b.r.p, k, y), P.two]; } const k = b.l[0][0]; return k === it.a ? [EN(kids[it.bin].p), P[kids[it.bin].p]] : [P.here, like(b.r.p, k), ...mean(it.a)]; };
      const stay = tick(() => { for (const b of bins) { const s = C.W.pads.find(q => q.o === b); if (!s || b.r.anim === 'walk') continue; const x = s.x, z = s.z - 2.6; if (Math.hypot(b.r.x - x, b.r.z - z) > .3) bg(b.r.go(x, z, 600)); } });
      await m.sort({ key: `qua-${lv}-${items.map(i => i.a).join('-')}`, label: 'Mang quà: ' + items.map(i => i.s.slice(4)).join(' '), skill: 'en.thichlam', shot: { x: bx, z: bz + 5.4, y: 2.2, yaw: 0, dist: 22.5, pitch: .5 }, bins, items: items.map(i => ({ ...i, build: GIFT[i.a] })), ask: () => (lv === 3 ? m.say(P.two) : null), show: it => m.say(it.s),
        explain: async (it, b) => { if (lv === 1) { await m.say(P.here); await tell(b.r, like('I', b.l[0][0])); return m.say(mean(it.a)); } return m.say(whyNot(it, b)); },
        brief: it => [...mean(it.a), ...(lv > 1 ? [EN(kids[it.bin].p), P[kids[it.bin].p]] : [])],
        placed: async it => { const r = kids[it.bin]; m.carry(null); r.set(it.a); G.sfx('pop'); if (lv === 1) await m.say(like('I', it.a), KID[r.n].e); else if (lv === 2) { await m.say(doQ(it.a), '🙋'); await m.say(YES, KID[r.n].e); } else await m.nap(900); } }); stay();
      const spot = four ? [-9.8, -5.4, 5.4, 9.8] : [-9.4, -5.2, 7]; await Promise.all(who.map((r, i) => { const a = r.act; r.set(null); return r.go(bx + spot[i], bz + .6, 700).then(() => r.set(a)); }));
    }

    // ================= HỒI 3: mèo trốn (mức 2), bóng lăn (mức 3)
    if (lv === 2) {
      const w = one(WHERE); hold(); await bagP.shake(400); G.sfx('pop'); free();
      await m.choose({ key: 'meo-' + w.split(' ')[0], label: `Where is the cat? (${w})`, at: { x: bx, z: bz + 10.8 }, skill: 'en.hoidap', options: WHERE.map(x => ({ x, ok: x === w, build: catAt(x) })), ask: again => m.say(again ? [CATQ, at(w)] : [T.cats, CATQ, at(w)]), explain: o => [P.chose, at(o.x), P.hear, at(w)] });
    } else if (lv === 3) {
      const n = one([2, 3, 4]), cs = some(Object.keys(HUE), 3), c = cs[0], bag3 = [], S = [];
      const lay = () => bag3.forEach((s, i) => bg(s.pad.move(bx + (i - 3) * .95, .1, bz + 3.2, 350, 1.4))), take = s => { s.off = true; bag3.push(s); s.pad.g.scale.setScalar(.72); lay(); }, empty = () => { for (const s of bag3.splice(0)) { s.off = false; s.pad.g.scale.setScalar(1); s.to(s.hx, s.hz); s.pad.y0 = .14; s.pad.g.position.y = .14; s.armed = true; } };
      const fill = (k, q) => { empty(); S.filter(s => s.c === k).slice(0, q).forEach(take); }, Z = kids.Zoe;
      await m.make({ key: `bong-${n}-${c}`, label: `Nhặt ${n} quả bóng ${c}`, skill: 'en.hoidap', shot: { x: 0, z: -.8, y: 2, dist: 23, pitch: .6 },
        build: api => { const cells = G.shuffle(range(12).map(i => [(i % 6 - 2.5) * 3.3, i < 6 ? -2.6 : .2])); cs.forEach((k, i) => { for (let j = 0; j < 4; j++) { const [x, z] = cells[i * 4 + j], s = api.pad(x, z, '', take, { pad: false, r: 1.3, build: p => { p.ball(0, .72, 0, .72, HUE[k], { seg: 14 }); p.ring(0, .72, 0, .71, .07, '#ffffff', { rx: PI / 2, seg: 18 }); p.ball(0, 1.42, 0, .16, '#ffffff', { seg: 7, sy: .5 }); } }); s.c = k; s.hx = s.x; s.hz = s.z; S.push(s); } });
          api.pad(-4, 3.6, '<span style="font-size:42px">🔢❓</span>', () => tell(Z, [MANY, are(n)]), { color: '#ffd97a', y: 1.3 }); api.pad(4, 3.6, '<span style="font-size:42px">🎨❓</span>', () => tell(Z, [COLS, theyAre(c)]), { color: '#ffd97a', y: 1.3 }); api.pad(-10, 4, '↩️', empty, { color: '#ffb98a' }); },
        check: () => { const o = bag3.find(s => s.c !== c); return o ? { c: o.c } : bag3.length === n || { n: bag3.length }; }, reset: empty, wrong: () => fill(Math.random() < .5 ? cs[1] : c, n + 1 > 4 ? 3 : n + 1), solve: async fast => { empty(); for (const s of S.filter(q => q.c === c).slice(0, n)) { take(s); G.sfx('pop'); if (!fast) await m.nap(500); } },
        ask: [T.balls, T.askp], explain: r => (r.c ? [P.chose, theyAre(r.c), P.said, theyAre(c)] : [...(r.n > 1 && r.n < 5 ? [P.chose, are(r.n)] : []), P.said, are(n)]), brief: r => (r.c ? [COLS, P.col, theyAre(c)] : [MANY, P.many, are(n)]), after: async () => { await Promise.all(bag3.map((s, i) => s.pad.move(bx, .6, bz + 1.6, 380 + i * 90, 2))); bag3.forEach(s => s.kill()); G.sfx('star'); } });
    }

    // con cá to hơn cả va li
    await m.say(EN(V.pet.q), '🙋'); await tell(kids.Nina, EN('Yes, I have a fish.'));
    const stop2 = tick(t => { bagP.b.g.rotation.z = bagP.l.g.rotation.z = sin(t * 34) * .1; bagP.b.g.position.y = .14 + Math.abs(sin(t * 9)) * .22; bagP.l.g.position.y = bagP.b.g.position.y + .58; });
    await m.go({ x: bx, z: bz + 5.4 }, { say: T.knock, icon: '🧳', r: 1.9 }); stop2(); hold(); m.shot({ x: bx, z: bz + 2.6, y: 2.2, yaw: 0, dist: 15.5, pitch: .3 }); await m.walk(bx + 3.4, bz + 8.2); Pl.yaw = -2.6;
    const big = m.prop(fish, bx, .3, bz + 1.6, { sr: 2.6 }); big.g.scale.setScalar(.08); G.sfx('star'); await Promise.all([big.move(bx, 0, bz + 1.2, 900, 3.6), m.tween(900, u => { big.g.scale.setScalar(.08 + .92 * u); big.g.rotation.z = sin(u * PI * 2) * .5; }), bagP.move(bx - .4, 3.98, bz + 1.2, 900, 3.2)]); big.g.rotation.z = 0; G.sfx('pop');
    let gulp = 0; const swim = tick(t => { big.g.rotation.y = sin(t * 2.1) * .13; gulp *= .93; big.g.scale.set(1 + gulp * .1, 1 - gulp * .12, 1 + gulp * .1); });
    free(); await m.go({ x: bx, z: bz + 7.6 }, { say: T.big, icon: '🐟', r: 2 });
    {
      const f = some(FOODS, lv === 2 ? 3 : 2), good = lv === 2 ? [f[0], f[1]] : [f[0]], bad = f[good.length], yes = x => EN(`I like ${x}.`), hate = x => EN(`I don't like ${x}.`), line = lv === 1 ? [yes(f[0]), hate(bad)] : lv === 2 ? G.shuffle([yes(f[0]), hate(bad), yes(f[1])]) : [doQ(bad), NO, yes(f[0])];
      const spots = G.shuffle([[-8.6, 5.2], [-4.4, 6], [4.4, 6], [8.6, 5.2], [-6.6, 9.8], [6.6, 9.8]].map(([x, z]) => ({ x: bx + x, z: bz + z }))), items = [...(good.length > 1 ? [...good, ...good] : [f[0], f[0], f[0]]).map(k => ({ ok: true, k })), ...range(2).map(() => ({ ok: false, k: bad }))];
      await m.collect({ key: `ca-an-${good.join('-')}-khong-${bad}`, label: `Cho cá ăn: ${line.map(s => s.slice(4)).join(' ')}`, skill: 'en.hoidap', spots, items: items.map(i => ({ ...i, build: FOOD[i.k] })), ask: async () => { if (lv === 3) await m.say(line[0], '🙋'); await m.say(lv === 3 ? line.slice(1) : line, '🐟'); },
        explain: async o => { bg(m.tween(700, u => { big.g.rotation.x = sin(u * PI * 6) * .12; })); await m.say(hate(o.k), '🐟'); await m.say(P.nope); },
        found: async o => { const q = m.prop(FOOD[o.k], Pl.x, 2.4, Pl.z, { shadow: false }); await Promise.all([q.move(bx - 2.3, 1.2, bz + 1.4, 520, 2.4), m.tween(520, u => q.g.scale.setScalar(1 - .6 * u))]); q.remove(); gulp = 1; G.sfx('pop'); }, after: () => m.say(P.yum, '🐟') });
    }

    // ================= HỒI 4: chở cá ra biển
    hold(); m.shot({ x: bx, z: bz + 2.6, y: 2.4, yaw: 0, dist: 17, pitch: .34 }); for (const r of Object.values(kids)) bg(dive(r, bx - .4, bz + 1.2, 700)); await m.nap(900); await bagP.lid(0); swim(); big.g.visible = false; bagP.b.g.visible = bagP.l.g.visible = false;
    const load = { build: p => { p.at(0, 0, 0, PI / 2, q => { fish(q); q.at(-.4, 3.98, 0, 0, k => { caseBase(k); k.at(0, .58, -.52, 0, caseLid); }); }, .6); } };
    G.sfx('pop'); m.carry(load); free(); await m.ride('buggy', { say: T.sea, at: { x: bx + 1, z: bz + 12 } }); big.remove(); bagP.remove(); await m.go({ x: dx + 12.5, z: dz + 20.6 }, { icon: '🏖️', r: 5.5 }); m.unride(); away.forEach(n => { n.hidden = true; }); await m.go({ x: dx, z: dz + 9.5 }, { icon: '🌊', r: 2.4 });
    hold(); m.shot({ x: dx - 1, z: dz - 1, y: 3, yaw: 0, dist: 23, pitch: .34 }); await m.nap(700); m.carry(null); const sea = m.prop(fish, Pl.x, 2.6, Pl.z, { shadow: false }); G.sfx('star'); await sea.move(dx - 4.4, -1, dz - 12.6, 1300, 7);
    const splash = m.prop(p => { for (let i = 0; i < 16; i++) p.ball(cos(i * .4) * (1.4 + i % 3 * .7), .4 + (i % 4) * .55, sin(i * .4) * 1.2, .28 + (i % 3) * .1, i % 2 ? '#ffffff' : '#9fe6ff', { seg: 7 }); }, dx - 4.4, 0, dz - 12, { shadow: false }), wet = x => { splash.x = x; splash.at = C.now; };
    wet(dx - 4.4); G.sfx('pop');                                          // cá cứ nhảy qua nhảy lại sau chòi, mỗi lần một đám bọt nước
    tick(t => {
      const k = (t % 5) / 1.7, d = Math.floor(t / 5) % 2 ? 1 : -1; if (k < 1) { const x = -d * 5.4 + d * 10.6 * k; sea.g.visible = true; sea.g.position.set(dx + x, -2.4 + sin(k * PI) * 7.6, dz - 13); sea.g.rotation.y = d > 0 ? PI : 0; sea.g.rotation.z = (d > 0 ? 1 : 1) * cos(k * PI) * -.6; sea.w = 1; } else { sea.g.visible = false; if (sea.w) { sea.w = 0; wet(dx + d * 5.2); } }
      const u = (C.now - splash.at) / .9; splash.g.visible = u < 1; if (u < 1) { splash.g.position.set(splash.x, .2 + sin(u * PI) * 1.6, dz - 12); splash.g.scale.setScalar(.5 + u); }
    });
    if (lv === 2) { await m.say(CANQ, '🙋'); await m.say(CAN); } else await m.say(SWIM);

    // các bạn chui ra bãi biển, mỗi bạn một việc; bé mang kem tới đúng người
    const bagB = bag(dx, dz + 8.4, 0, 1.1); await bagB.lid(-1.9); let teams, items, giveTo;
    if (lv === 1) { const a = acts(3, DOING); teams = crew.map((n, i) => ({ ns: [n], a: a[i], p: KID[n].p })); items = teams.map((t, i) => ({ bin: i, s: is(t.p, t.a), a: t.a, p: t.p })); }
    else if (lv === 2) {                                                  // mỗi câu chỉ một chỗ đúng: hai chỗ cùng việc thì khác hẳn He, She, They
      const [a, b] = some(DUO, 2), G2 = { He: some(['Leo', 'Omar'], 2), She: some(['Nina', 'Zoe'], 2) }, [p, q] = some(['He', 'She'], 2);
      teams = Math.random() < .5 ? [{ ns: [G2.He[0]], a, p: 'He' }, { ns: [G2.She[0]], a, p: 'She' }, { ns: [G2.He[1], G2.She[1]], a: b, p: 'They' }] : [{ ns: [G2[p][0]], a, p }, { ns: [G2[p][1]], a: b, p }, { ns: G2[q], a, p: 'They' }];
      items = teams.map((t, i) => ({ bin: i, s: is(t.p, t.a), a: t.a, p: t.p }));
    }
    else { const [a, b, c] = acts(3, DOING), boys = some(['Leo', 'Omar'], 2), girls = some(['Nina', 'Zoe'], 2); teams = [{ ns: [boys[0]], a, p: 'He' }, { ns: [boys[1]], a: b, p: 'He' }, { ns: [girls[0]], a, p: 'She' }, { ns: [girls[1]], a: c, p: 'She' }]; items = [{ bin: 1, s: isnt('He', a), a, p: 'He', no: 1 }, { bin: 2, s: is('She', a), a, p: 'She' }, { bin: 3, s: isnt('She', a), l: [ask1('She', a), nope1('She')], a, p: 'She', no: 1 }]; }
    const xs = teams.length === 4 ? G.shuffle([[-9, 4.2], [-3.1, 2.6], [3.1, 2.6], [9, 4.2]]) : G.shuffle([[-8, 4.4], [0, 2.8], [8, 4.4]]); teams.forEach((t, i) => { t.at = { x: dx + xs[i][0], z: dz + xs[i][1] }; });
    m.shot({ x: dx, z: dz + 5, y: 2, yaw: 0, dist: 21, pitch: .45 }); bg(m.walk(dx + 2.4, dz + 12));
    for (const t of teams) await Promise.all(t.ns.map(async (n, j) => { const r = kid(n, dx, dz + 8.4), two = t.ns.length > 1; await pop(r, t.at.x + (two ? (j ? 1.75 : -1.75) : 0), t.at.z - .9, 520); r.set(t.a); }));
    giveTo = (t, i) => t.ns.forEach((n, j) => { const r = kids[n]; m.prop(cone, r.x + (t.ns.length > 1 ? (j ? 1.1 : -1.1) : 2.1), .1, t.at.z + 1.5, { s: .95, shadow: false }); void i; });
    m.shot({ x: dx, z: dz + 6, y: 1.8, yaw: 0, dist: 23.5, pitch: .5 });
    await m.sort({ key: `kem-${items.map(i => (i.no ? 'khong-' : '') + i.p + '-' + i.a).join('_')}`.toLowerCase(), label: 'Đưa kem: ' + items.map(i => i.s.slice(4)).join(' '), skill: 'en.dangla', bins: teams.map((t, i) => ({ id: i, t, at: t.at })), items: items.map(i => ({ ...i, build: cone })), ask: P.gift, show: it => m.say(it.l || (lv === 1 ? [what(it.p), it.s] : it.s)),
      explain: (it, b) => { if (b.t.p !== it.p) return [EN(it.p), P[it.p]]; return [P.here, is(b.t.p, b.t.a), ...(it.no ? [EN("isn't"), P.no] : [EN(ING[it.a]), doing(it.a)])]; }, brief: it => [EN(it.p), P[it.p], ...(it.no ? [EN("isn't"), P.no] : [EN(ING[it.a]), doing(it.a)])],
      placed: async it => { m.carry(null); const t = teams[it.bin]; giveTo(t, it.bin); G.sfx('pop'); t.ns.forEach(n => { kids[n].anim = 'cheer'; }); await m.nap(900); t.ns.forEach(n => { kids[n].anim = 'idle'; }); } });

    // ---------- bất ngờ cuối: cô Vịt cũng ở trong va li
    hold(); await m.walk(dx + 3.2, dz + 11); Pl.yaw = -2.2; m.shot({ x: dx, z: dz + 8, y: 1.7, yaw: 0, dist: 11, pitch: .3 }); await bagB.shake(900);
    if (giver) { const g = giver; g.to = null; g.x = dx; g.z = dz + 8.2; g.yaw = 0; g.anim = 'cheer'; G.sfx('star'); await m.tween(900, u => { g.x = dx - 2.6 * u; g.z = dz + 8.2 + .9 * u; g.y = sin(u * PI) * 3.2; g.g.scale.setScalar(.12 + .88 * u); }); g.y = 0; g.anim = 'talk'; await m.say([T.duck, T.safe], 'npark'); g.anim = 'cheer'; }
    // cả bọn cắm cờ bốn nước trên cát, cá nhảy qua chòi
    m.shot({ x: dx, z: dz + 4.6, y: 2.6, yaw: 0, dist: 21, pitch: .36 }); FLAGS.forEach((c, i) => { const f = m.prop(flag(c), dx - 6.6 + i * 4.1, -4, dz - .6, { s: 1.05 }); bg(f.move(f.x, 0, f.z, 500 + i * 220)); }); Object.values(kids).forEach(r => { r.set(null); r.anim = 'cheer'; }); G.sfx('win'); bg(m.play('cheer', 1500)); G.burst(innerWidth / 2, innerHeight * .4); await m.say(BYE, '👋'); await m.nap(900);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => [...new Set([
    ...Object.values(P), ...Object.values(T), HELLO, NICE, SWIM, BYE, CANQ, CAN, YES, ...Object.keys(V).flatMap(t => [V[t].w, qE(t), ...V[t].v.map(v => aE(t, v))]), EN('Yes, I have a fish.'),
    ...ACT.flatMap(a => [...mean(a), doQ(a), whoQ(a), like('I', a), ...['He', 'She'].flatMap(w => [like(w, a), like(w, a, 0)])]), ...PAIR.flatMap(p => [both(p), but(p)]), ...['He', 'She', 'They', "isn't"].map(EN),
    CATQ, ...WHERE.map(at), MANY, COLS, ...[2, 3, 4].map(are), ...Object.keys(HUE).map(theyAre), NO, ...FOODS.flatMap(f => [doQ(f), EN(`I like ${f}.`), EN(`I don't like ${f}.`)]),
    ...DOING.flatMap(a => [EN(ING[a]), doing(a), ...['He', 'She'].flatMap(p => [is(p, a), isnt(p, a)])]), ...DUO.map(a => is('They', a)), ...['He', 'She'].map(what), ...DOING.map(a => ask1('She', a)), nope1('She'),
  ])];

  C.mission({ id: 'g_banmoi', kid: 'bum', area: 'en', skill: 'en.trochuyen', title: 'Cái va li tí hon', icon: '🧳', giver: 'npark', levels: 3, total: [5, 6, 6], thay: ['q_chaoban', 'q_thichlam', 'q_hoidap', 'q_danglam'],
    story: h => [`${h} ơi, có cái va li bé xíu biết gõ cửa!`, T.job], end: P.end, steps, lines });
})();

