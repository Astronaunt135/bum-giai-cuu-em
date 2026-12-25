// Truyện "Trạm vũ trụ gọi Trái Đất", chặng 3 "Trưởng kho hàng vũ trụ" (tramvutru3): Bum giải mật mã ba âm, dán nhãn, đếm bánh, chất hàng cho tên lửa bay lên trạm.
// Mức 1 món khác hẳn nhau, số trong 10; mức 2 món gần giống âm, số qua 10; mức 3 tự đọc chữ, đổi một âm, toán hai bước tới 20.
(function () {
  const C = G.CITY, K = C.TVT, EN = C.EN, S = K.S, N = G.NUM, PI = Math.PI, INK = '#2b2140', NAVY = '#26336b', CREAM = '#fff8ec', RED = '#ff6b5e', BLUE = '#3f86e0', GOLD = '#ffd23f', WOOD = '#d99a55', TEAL = '#3fc1c0';
  const one = l => l[Math.floor(Math.random() * l.length)], cap = s => s[0].toUpperCase() + s.slice(1), uniq = l => [...new Set(l)], sumOf = l => l.reduce((a, b) => a + b, 0), quiet = p => { p.catch(() => {}); };

  // ---------- kho câu. Mỗi bộ thùng (load) chỉ có đúng một cách cộng ra đích; w là cách đó
  const FAR = [['jam', 'ham'], ['nut', 'net'], ['bed', 'bun'], ['mug'], ['pen']], TWIN = [['jam', 'ham'], ['nut', 'net']], ALL = ['jam', 'bun', 'ham', 'mug', 'bed', 'pen', 'nut', 'net'];
  const NOISE = { jam: 'e', bun: 'm', ham: 't', mug: 'n', bed: 'u', pen: 'a', nut: 'g', net: 'h' };
  const SWAP = [['ham', 'jam', 'jen'], ['jam', 'ham', 'hut'], ['net', 'nut', 'uam'], ['nut', 'net', 'ejd']];        // nhãn cũ, món thật, ba chữ để chọn (chữ đầu là đúng)
  const POOL = {
    1: { bun: [[5, 3], [6, 4], [7, 5], [6, 3], [8, 5], [9, 6], [7, 4]], load: [[10, [7, 3], [5, 1]], [10, [6, 4], [2, 5]], [10, [8, 2], [5, 4]], [10, [5, 5], [3, 1]], [10, [9, 1], [4, 3]]] },
    2: { bun: [[12, 8], [11, 7], [13, 9], [12, 9], [14, 10], [13, 8], [15, 11]], ten: [13, 14, 15, 16, 17], load: [[14, [8, 6], [9, 3]], [13, [9, 4], [7, 5]], [15, [8, 7], [9, 4]], [12, [7, 5], [8, 2]], [16, [9, 7], [8, 4]]] },
    3: { bun: [[15, 6, 4], [16, 8, 4], [14, 5, 5], [13, 4, 6], [17, 8, 5], [12, 5, 4]], ten: [[17, 4, 3], [18, 5, 3], [16, 4, 2], [19, 4, 5], [15, 3, 2]], load: [[20, [9, 6, 5], [8, 4]], [20, [8, 7, 5], [9, 2]], [20, [9, 7, 4], [6, 2]], [20, [10, 6, 4], [7, 1]], [20, [9, 8, 3], [6, 4]]] },
  };
  const SEE = { z: -1.6, y: 2.2, dist: 22, pitch: .5 };
  const alt = u => (u > 5 ? u - 2 : u + 2);                     // số quả lẻ của khay sai
  const F = {
    sum: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}.`, why: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`, cmp: (a, b) => (a > 20 ? `Nhiều hơn ${N[b]} rồi con ạ.` : `${cap(N[a])} ${a > b ? 'nhiều hơn' : 'ít hơn'} ${N[b]}.`),
    need: n => `Đơn hàng cần ${N[n]} cái bánh.`, have: n => `Khay đã có ${N[n]} cái.`, two: (a, b) => `Khay đỏ có ${N[a]} cái, khay xanh có ${N[b]} cái.`,
    ten: n => `Tô Tô đặt ${N[n]} quả táo.`, load: n => `Bụng tên lửa chở đúng ${N[n]} món.`, pick: n => `Con chọn thùng cộng lại bằng ${N[n]} nhé.`, got: (t, g) => (t > 20 ? `Con xếp nhiều hơn ${N[g]} món rồi.` : `${cap(N[t])} món thì ${t > g ? 'nhiều' : 'ít'} hơn ${N[g]}.`),
  };
  const P = {
    hungry: 'Alo alo! Bụng tớ kêu to hơn còi tàu!', code: 'Đơn hàng đọc từ nào cũng đứt ba âm con ạ.',
    c1: 'Tớ cần món này.', c2: 'Với món này nữa.', c3: 'Con ghép ba âm, rồi nhặt đúng hai món nhé.', c3r: 'Con ghép ba âm, tự đọc chữ, rồi nhặt hai thùng nhé.', c4: 'Còn món này nữa.', d0: 'Âm đầu Tô Tô gọi là', d1: 'Âm giữa Tô Tô gọi là', d2: 'Âm cuối Tô Tô gọi là', is: 'Ghép lại là',
    lean: 'Ối ối! Tên lửa nghiêng như say sóng kìa!',
    t1: 'Con dán nhãn cho thùng này nhé.', t2: 'Con đi vào từng chữ, theo thứ tự ba âm.', t3: 'Con đi vào ba chữ, bỏ một chữ thừa nhé.', tfew: 'Nhãn chưa đủ ba chữ.', o0: 'Ô đầu đang là', o1: 'Ô giữa đang là', o2: 'Ô cuối đang là', n0: 'Âm đầu phải là', n1: 'Âm giữa phải là', n2: 'Âm cuối phải là', slow: 'Con nghe thật chậm nhé.',
    w1: 'Nhãn thùng này ghi', w2: 'Nhưng trong thùng là', w3: 'Con nhặt một chữ, thay vào đúng ô nhé.', wnone: 'Con chưa đổi chữ nào.', whold: 'Con nhặt một chữ trước nhé.',
    ride1: 'Hết bánh rồi! Mình lái xe tới Tiệm Bánh nhé.', ride2: 'Giờ mình lái xe tới Chợ Trái Cây nhé.', ride3: 'Mình chở hàng về bến cảng thôi!', b1: 'Con lấy thêm cho đủ nhé.', none: 'Con chưa lấy thêm cái nào.',
    m1: 'Mỗi khay đầy có mười quả.', m2: 'Con chọn chỗ có đúng số táo nhé.', m3: 'Cô có sẵn một khay mười quả rồi.', m4: 'Thêm giỏ nào thì vừa đúng hả con?',
    k1: 'Sóng biển làm nhoè nhãn, chỉ còn một chữ.', k2: 'Con nhặt hai món có âm đầu là', k3: 'Con nhặt hai món có âm giữa là', k4: 'Con nhặt hai món có âm cuối là', a0: 'Âm đầu của nó là', a1: 'Âm giữa của nó là', a2: 'Âm cuối của nó là',
    l3: 'Con chọn ba thùng cộng lại vừa đúng nhé.', lnone: 'Con chưa chọn thùng nào.', gull: 'Ơ, chim hải âu đòi đi ké kìa!', btn: 'Đủ hàng rồi! Con ra bấm nút đỏ nhé.', ready: 'Sẵn sàng!', fly: 'Bay lên!',
    e1: 'Hàng tới rồi! Nhoàm nhoàm!', e2: 'Ơ, tớ cắn nhầm cái thùng rồi.', e3: 'Ai cười khúc khích ngoài cửa sổ vậy?', e4: 'Tròn vo, có chỏm lông! Quả dừa biết bay hả?', e5: 'Máy bắt được âm bí mật rồi!',
  };
  const help = h => `${h} ơi, bay lên xem ai gõ cửa giúp tớ với!`;

  // ---------- tranh nhỏ của từng món, và hình khối (mặt quay về +z, cao chừng 1,7)
  const svg = s => `<svg viewBox="0 0 100 100"><g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
  const PIC = {
    jam: svg('<rect x="20" y="28" width="60" height="64" rx="13" fill="#e8323f"/><rect x="16" y="9" width="68" height="20" rx="6" fill="#ffd23f"/><rect x="27" y="45" width="46" height="34" rx="5" fill="#fff8ec"/><path d="M50 76Q36 64 39 56Q50 49 61 56Q64 64 50 76Z" fill="#ff5d6c" stroke-width="3"/><path d="M42 54L50 49L58 54" fill="none" stroke="#3fa552" stroke-width="5"/>'),
    ham: svg('<path d="M66 66L82 82" stroke-width="20"/><circle cx="84" cy="78" r="8" fill="#fff"/><circle cx="78" cy="86" r="8" fill="#fff"/><path d="M66 66L80 80" stroke="#fff" stroke-width="10"/><ellipse cx="42" cy="42" rx="35" ry="30" fill="#ff9aa8" transform="rotate(42 42 42)"/><ellipse cx="34" cy="35" rx="20" ry="17" fill="#ffd0d6" stroke="#fff" transform="rotate(42 34 35)"/><circle cx="33" cy="34" r="5" fill="#fff" stroke-width="3"/>'),
    bun: svg('<path d="M8 66Q8 22 50 22T92 66Q92 82 78 82H22Q8 82 8 66Z" fill="#e9a24a"/><path d="M12 68Q50 78 88 68" fill="none" stroke="#fbd79a" stroke-width="7"/><path d="M50 24V56M24 42Q50 54 76 42" fill="none" stroke="#fff3d8" stroke-width="8"/>'),
    mug: svg('<path d="M68 44H80Q92 44 92 57T80 72H68" fill="none" stroke-width="15"/><path d="M68 44H80Q92 44 92 57T80 72H68" fill="none" stroke="#5fb8f3" stroke-width="6"/><path d="M14 34H70V80Q70 92 58 92H26Q14 92 14 80Z" fill="#5fb8f3"/><path d="M30 56h24" stroke="#fff" stroke-width="8"/><path d="M32 24Q26 16 32 8M50 24Q44 16 50 8" fill="none" stroke="#9aa6c0"/>'),
    bed: svg('<path d="M8 22V86M92 48V86" stroke-width="10"/><rect x="8" y="52" width="84" height="22" rx="4" fill="#5b9bf0"/><rect x="13" y="38" width="28" height="16" rx="6" fill="#fff"/><path d="M42 52Q44 40 58 40H78Q90 40 90 54V60H42Z" fill="#8fd3ff"/>'),
    pen: svg('<path d="M16 84L22 62L70 14L86 30L38 78Z" fill="#3f6fd8"/><path d="M16 84L22 62L38 78Z" fill="#ffe9c9"/><path d="M62 22L78 38" stroke="#ffd23f" stroke-width="7"/><path d="M16 84L22 77" stroke-width="8"/>'),
    nut: svg('<path d="M20 44Q20 80 50 93Q80 80 80 44Z" fill="#c9803f"/><path d="M12 44Q12 20 50 20T88 44Q88 50 80 50H20Q12 50 12 44Z" fill="#7a4a2b"/><path d="M50 20Q50 10 58 7" fill="none" stroke-width="7"/><path d="M34 60Q36 74 44 80" fill="none" stroke="#f0b87c" stroke-width="6"/><path d="M28 34L38 44M46 28L58 42M64 30L72 42" stroke-width="3"/>'),
    net: svg('<path d="M60 58L92 92" stroke-width="13"/><path d="M61 59L91 91" stroke="#d99a55" stroke-width="6"/><circle cx="38" cy="38" r="31" fill="#eafaff"/><path d="M26 10V66M38 7V69M50 10V66M10 26H66M7 38H69M10 50H66" stroke="#6b86b8" stroke-width="3"/><circle cx="38" cy="38" r="31" fill="none" stroke="#ff6b5e" stroke-width="8"/>'),
    apple: svg('<path d="M50 32Q24 16 13 42Q6 78 36 92Q50 96 64 92Q94 78 87 42Q76 16 50 32Z" fill="#ff4d4d"/><path d="M50 32Q50 16 56 9" fill="none" stroke-width="6"/><path d="M56 20Q70 6 82 14Q74 28 56 20Z" fill="#5cc54a" stroke-width="4"/>'),
    all: svg('<path d="M12 36H88V90H12Z" fill="#d99a55"/><path d="M12 54H88" stroke-width="4"/><circle cx="30" cy="24" r="14" fill="#ff4d4d"/><circle cx="56" cy="20" r="14" fill="#e9a24a"/><circle cx="76" cy="27" r="11" fill="#5fb8f3"/><path d="M38 72L47 80L64 62" fill="none" stroke="#fff" stroke-width="8"/>'),
  };
  const bunny = (p, x, y, z, s) => { p.ball(x, y + .3 * s, z, .5 * s, '#e9a24a', { seg: 10, sy: .72, top: '#f2b765' }); p.ball(x, y + .2 * s, z, .47 * s, '#fbd79a', { seg: 9, sy: .42 }); for (const r of [0, PI / 2]) p.box(x, y + .61 * s, z, .56 * s, .06 * s, .11 * s, '#fff3d8', { ry: r + .5, flat: 1 }); };
  const appleAt = (p, x, y, z, s) => { p.ball(x, y + .4 * s, z, .42 * s, '#ff4d4d', { seg: 8, sy: .92 }); p.cyl(x, y + .74 * s, z, .05 * s, .22 * s, '#6b4a35', { seg: 4 }); p.ball(x + .15 * s, y + .88 * s, z, .15 * s, '#5cc54a', { sy: .4, seg: 5 }); };
  const W = {
    jam: p => { p.cyl(0, .05, 0, .62, 1.15, '#e8323f', { seg: 18, top: '#ff5d6c' }); p.cyl(0, 1.2, 0, .5, .12, '#ff8f98', { seg: 16 }); p.cyl(0, 1.3, 0, .66, .3, GOLD, { seg: 18 }); for (let i = 0; i < 9; i++) p.box(Math.sin(i * .7) * .66, 1.32, Math.cos(i * .7) * .66, .12, .26, .06, CREAM, { ry: i * .7, flat: 1 }); p.box(0, .28, .56, .86, .76, .22, CREAM, { flat: 1 }); p.ball(0, .62, .68, .24, '#ff3f5e', { seg: 10, sz: .4, sy: 1.15 }); for (const s of [-1, 0, 1]) p.ball(s * .13, .87, .72, .1, '#3fa552', { seg: 5, sy: .5 }); },
    ham: p => { p.ball(-.15, .85, 0, .8, '#ff8fa0', { seg: 16, sy: .85, sz: .75, rz: -.5 }); p.ball(-.5, 1.02, .1, .56, '#ffffff', { seg: 14, sz: .95, sy: .95 }); p.ball(-.56, 1.04, .24, .48, '#ffb9c4', { seg: 14, sz: .96, sy: .95 }); p.ball(-.6, 1.06, .7, .12, '#ffffff', { seg: 7, sz: .5 }); p.cyl(.4, .55, 0, .14, .75, '#fffaf0', { seg: 8, rz: -2 }); for (const y of [.12, .4]) p.ball(1.12, y, 0, .19, '#fffaf0', { seg: 8 }); for (let i = 0; i < 3; i++) p.box(.02 + i * .2, .72 - i * .08, .56 - i * .06, .06, .5, .06, '#d9606f', { rz: -.5, flat: 1 }); },
    bun: p => bunny(p, 0, 0, 0, 1.75),
    mug: p => { p.cyl(0, .08, 0, .66, 1.25, '#5fb8f3', { r2: .74, seg: 18 }); p.cyl(0, 1.3, 0, .64, .05, '#7a4a2b', { flat: 1, seg: 16 }); p.ring(.86, .72, 0, .36, .1, '#5fb8f3', { seg: 14 }); p.box(0, .6, .66, .7, .16, .1, CREAM, { flat: 1 }); for (const x of [-.2, .2]) p.ball(x, 1.75, 0, .09, '#ffffff', { seg: 6, sy: 2.4 }); },
    bed: p => { p.box(0, .28, 0, 2.2, .28, 1.2, '#a8683c'); p.soft(0, .5, 0, 2.1, .35, 1.15, '#ffffff', { b: .12 }); p.soft(.35, .57, 0, 1.4, .36, 1.22, '#6cb8ff', { b: .12 }); for (const x of [0, .4, .8]) p.box(x, .92, .2, .16, .03, .16, GOLD, { ry: .7, flat: 1 }); p.soft(-.75, .82, 0, .5, .26, .8, '#ffe08a', { b: .1 }); p.box(-1.1, 0, 0, .15, 1.5, 1.25, '#8a5a34'); p.box(1.1, 0, 0, .15, .95, 1.25, '#8a5a34'); },
    pen: p => { p.cyl(-.45, .35, 0, .19, 1.45, '#3f6fd8', { seg: 10, rz: -.6 }); p.cone(-.45, .37, 0, .19, .42, '#ffe9c9', { seg: 10, rz: PI - .6 }); p.ball(-.66, .06, 0, .06, INK, { seg: 6 }); p.cyl(.38, 1.55, 0, .2, .35, GOLD, { seg: 10, rz: -.6 }); p.box(.1, .98, .2, .08, .6, .07, GOLD, { rz: -.6 }); },
    nut: p => { p.ball(0, .72, 0, .6, '#c9803f', { seg: 14, sy: 1.12 }); p.cone(0, .16, 0, .13, .2, '#8a5a34', { seg: 7, rx: PI }); p.ball(0, 1.08, 0, .7, '#7a4a2b', { seg: 14, sy: .55 }); for (let i = 0; i < 10; i++) p.ball(Math.sin(i * .63) * .64, 1.1 + (i % 2) * .12, Math.cos(i * .63) * .64, .1, '#9a6238', { seg: 5 }); p.cyl(0, 1.4, 0, .08, .32, '#5a3a22', { seg: 6, rz: -.25 }); p.ball(-.2, .75, .5, .13, '#f0b87c', { seg: 6, sy: 1.8, sz: .4 }); },
    net: p => { p.cyl(.95, 0, 0, .09, 1.05, WOOD, { seg: 7, rz: .75 }); p.ring(-.2, 1.2, 0, .62, .09, RED, { seg: 20 }); for (let i = -2; i <= 2; i++) { const l = Math.sqrt(.38 - (i * .22) ** 2) * 2; p.box(-.2 + i * .22, 1.2 - l / 2, 0, .035, l, .035, '#ffffff', { flat: 1 }); p.box(-.2, 1.2 + i * .22, 0, l, .035, .035, '#ffffff', { flat: 1 }); } p.cyl(-.2, 1.2, -.7, .3, .7, '#dff4ff', { r2: .58, seg: 10, rx: PI / 2, open: 1 }); },
  };
  const crate = (p, what, c = WOOD, s = 1) => p.at(0, 0, 0, 0, q => { q.box(0, 0, 0, 1.5, 1.25, 1.3, c); for (const y of [0, 1.05]) for (const z of [-.62, .62]) q.box(0, y, z, 1.6, .22, .12, '#a8683c'); for (const x of [-.72, .72]) q.box(x, 0, .63, .16, 1.27, .1, '#a8683c'); if (what) { q.box(0, .2, .64, .98, .84, .06, CREAM, { flat: 1 }); q.sign(0, .22, .69, what, { w: .8, h: .8, bg: 'none', board: false }); } }, s);
  const bin = (p, l) => { p.box(0, 0, 0, 2.6, .16, 1.7, '#a8683c'); for (const z of [-.8, .8]) p.box(0, 0, z, 2.6, 1.3, .14, WOOD); for (const x of [-1.25, 1.25]) p.box(x, 0, 0, .14, 1.3, 1.7, WOOD); p.box(0, .2, .89, 2, .92, .05, '#d7ecf7', { flat: 1 }); for (let i = 0; i < 3; i++) p.sign((i - 1) * .62, .26, .94, l[i] || '~', { w: .56, h: .76, board: false, bg: l[i] ? '#ffffff' : '#bcdcee', fg: l[i] ? '#e0457b' : '#7fb0cc' }); };
  // thùng to có ba ô nhãn, chữ nào đã dán thì hiện
  const tagBox = (p, w, l) => { p.at(0, 0, 0, 0, q => crate(q, PIC[w], WOOD), 1.7); p.box(0, 2.3, .2, 4.4, 1.55, .16, NAVY); for (let i = 0; i < 3; i++) p.sign((i - 1) * 1.4, 2.45, .32, l[i] || ' ', { w: 1.2, h: 1.24, board: false, bg: l[i] ? '#ffffff' : '#8fa0cf', fg: '#e0457b' }); };
  const tray = (p, c, n, slots) => { const t = slots || Math.max(n, 5), rows = Math.ceil(t / 5); p.soft(0, 0, 0, 5, .22, rows * .95 + .3, c, { b: .08 }); p.box(0, .2, 0, 4.6, .04, rows * .95 - .05, slots ? CREAM : c, { flat: 1 }); for (let i = 0; i < t; i++) { const x = (i % 5 - 2) * .92, z = (Math.floor(i / 5) - (rows - 1) / 2) * .95; if (i < n) bunny(p, x, .22, z, .82); else if (slots) p.cyl(x, .22, z, .34, .03, '#d9cbb6', { seg: 12, flat: 1 }); } };
  const ten = (p, x, z) => { p.box(x, 0, z, 2.8, .24, 1.25, '#a8683c'); p.box(x, .2, z, 2.6, .06, 1.1, '#f3c587', { flat: 1 }); for (let i = 0; i < 10; i++) appleAt(p, x - 1.04 + (i % 5) * .52, .24, z + (i < 5 ? -.27 : .27), .58); };
  // đèn báo hàng: mỗi món một đèn; thừa thì đèn đỏ ở hàng trên
  const lamps = (p, n, on) => { const c = 5, r = Math.ceil(n / c), over = Math.max(0, Math.min(5, on - n)); p.box(0, 0, -.1, 4.7, r * .82 + .35, .3, NAVY); for (const s of [-1, 1]) p.cyl(s * 1.9, -1.2, -.1, .1, 1.3, '#8d9bb8', { seg: 6 }); for (let i = 0; i < n; i++) p.ball((i % c - 2) * .85, .52 + (r - 1 - Math.floor(i / c)) * .82, .12, .3, i < on ? (on > n ? '#ff8f6b' : '#7ed957') : '#56639a', { seg: 9, flat: i < on ? 1 : 0 }); for (let i = 0; i < over; i++) p.ball((i - (over - 1) / 2) * .85, r * .82 + .72, .1, .3, '#ff4055', { seg: 9, flat: 1 }); };
  const gull = p => { p.ball(0, .34, 0, .32, '#ffffff', { seg: 9, sz: 1.5, sy: .85 }); p.ball(0, .72, .34, .23, '#ffffff', { seg: 9 }); p.cone(0, .68, .52, .08, .3, '#ff9440', { seg: 6, rx: PI / 2 }); for (const e of [-1, 1]) { p.ball(e * .13, .79, .5, .05, INK, { seg: 5 }); p.ball(e * .3, .4, -.1, .13, '#a9b8cc', { seg: 6, sz: 3.2, sy: 1.3 }); p.cyl(e * .1, -.04, 0, .035, .14, '#ff9440', { seg: 4 }); } };
  const big = (s, z = 84) => `<span style="font-size:${z}px;letter-spacing:3px">${s}</span>`;
  const BUN = PIC.bun.replace('<svg', '<svg style="width:34px;height:34px"');

  async function steps(m, lv) {
    const B = C.blocks.port, X = B.x, Z = B.z, D = POOL[lv], T = window.THREE, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const tick = f => { let l = 0; const k = t => { const dt = Math.min(.05, l ? t - l : .016); l = t; f(t, dt); }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2.4, dist: 15, pitch: .22, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const spots = () => G.shuffle([[-8, 5.4], [-2.9, 4.8], [2.9, 4.8], [8, 5.4], [-7.2, 10.2], [7.2, 10.2]]).map(([a, b]) => ({ x: X + a, z: Z + b }));      // chỗ đặt đồ, tránh tên lửa
    const used = new Set(), fresh = l => { const f = l.filter(x => !used.has(x)), r = one(f.length ? f : l); used.add(r); return r; };

    // ---------- bến phóng: tên lửa có hai giá hàng hai bên, màn hình Tô Tô, bảng đơn hàng
    const RX = X - 6.6, RZ = Z - .7, home = { a: 0, v: 0, to: 0 }, n = { l: 0, r: 0 };
    m.prop(p => { p.cyl(0, 0, 0, 3.1, .22, '#8d9bb8', { seg: 26 }); p.cyl(0, .2, 0, 2.7, .06, '#e6ebf3', { seg: 26, flat: 1 }); for (let i = 0; i < 12; i++) p.box(Math.sin(i * PI / 6) * 2.88, .2, Math.cos(i * PI / 6) * 2.88, .5, .07, .3, i % 2 ? GOLD : INK, { ry: i * PI / 6, flat: 1 }); }, RX, 0, RZ, { shadow: false });
    const rk = m.prop(p => { K.rocket(p); for (const s of [-1, 1]) { const c = s < 0 ? RED : BLUE; p.box(s * 1.75, 1.35, 0, 1.5, .14, 1.4, c); for (const z of [-.66, .66]) p.box(s * 1.75, 1.75, z, 1.5, .08, .07, GOLD); p.box(s * 2.48, 1.35, 0, .08, .5, 1.4, GOLD); p.box(s * 1.25, .75, 0, .9, .12, .2, '#8d9bb8', { rz: s * .7 }); } p.box(0, 1.35, 1.0, .9, .1, .14, INK); p.ball(-.3, 1.7, .97, .09, '#ff9fb2', { seg: 6 }); p.ball(.3, 1.7, .97, .09, '#ff9fb2', { seg: 6 }); }, RX, .15, RZ, { s: 1.12 });
    const bird = mesh(gull); bird.position.set(0, 5.18, 0); bird.scale.setScalar(.85); rk.g.add(bird);
    tick((t, dt) => { home.v += ((home.to - home.a) * 42 - home.v * 2.4) * dt; home.a += home.v * dt; rk.g.rotation.z = home.a + home.shake * Math.sin(t * 60); bird.rotation.z = -home.a * 1.6; bird.rotation.y = Math.sin(t * .9) * .5; }); home.shake = 0;
    const call = K.call(m, X + 7.3, Z - .9, { s: .84, ry: -.14 }), count = [5, 6, 6][lv - 1], got = [];
    const draw = p => { const w = count * 1.12 + .3; p.box(0, 1.1, 0, w, 2.05, .18, '#a8683c'); p.box(0, 1.2, .06, w - .22, 1.84, .1, CREAM, { flat: 1 }); for (const s of [-1, 1]) p.cyl(s * (w / 2 - .5), 0, -.02, .1, 1.2, '#7a5236', { seg: 7 }); p.sign(0, 2.35, .16, 'ĐƠN HÀNG', { w: 2.7, h: .58, bg: 'none', board: false, fg: '#c9503f' }); for (let i = 0; i < count; i++) { const x = (i - (count - 1) / 2) * 1.12; p.box(x, 1.36, .12, 1, .94, .05, got[i] ? '#d9ffc9' : '#e6dcc8', { flat: 1 }); p.sign(x, got[i] ? 1.4 : 1.42, .17, got[i] ? PIC[got[i]] : '?', { w: got[i] ? .84 : .7, h: got[i] ? .84 : .8, bg: 'none', fg: '#b5a78c', board: false }); } };
    let board = m.prop(draw, X + .4, 0, Z - 1.5, { shadow: false }); const tickOff = w => { got.push(w); board.remove(); board = m.prop(draw, X + .4, 0, Z - 1.5, { shadow: false }); };
    // chất một thùng lên giá: bay vòng cung, tên lửa nghiêng về bên nặng rồi lắc lư
    const lean = d => { home.to = d * .11; home.v += (d || (home.a > 0 ? -1 : 1)) * .5; };
    const load = async w => {
      const s = n.l <= n.r ? -1 : 1, k = s < 0 ? n.l++ : n.r++, from = C.player, a = m.prop(p => crate(p, PIC[w], s < 0 ? '#e58b6b' : '#7fb0e8', .82), from.x, 2.4, from.z - 1); G.sfx('pop'); await a.move(RX + s * 1.96, 1.8 + k * 1.16, RZ, 1000, 4); a.remove();
      const g = mesh(p => crate(p, PIC[w], s < 0 ? '#e58b6b' : '#7fb0e8', .73)); g.position.set(s * 1.75, 1.49 + k * .93, 0); rk.g.add(g); G.sfx('star'); tickOff(w); lean(n.r - n.l ? (n.r > n.l ? -1 : 1) : 0); await m.nap(900);
    };
    const loads = (ws, line) => scene({ x: X - 3.6, z: Z + 2, dist: 17 }, async () => { for (const w of ws) await load(w); if (line) await m.say(line); });
    // Tô Tô đọc một từ đứt ba âm, màn hình nhiễu
    const spell = async w => { call.v.anim = 'talk'; call.bug(true); try { await K.broken(m, w); } finally { call.bug(false); call.v.anim = 'idle'; } }, sound = l => m.say(S(l)), diff = (a, b) => [0, 1, 2].find(i => a[i] !== b[i]);

    await scene({ x: X, z: Z + 2, dist: 21, y: 2.8 }, async () => { K.beep(m).catch(() => {}); lean(1); call.anim('wave'); await m.nap(400); lean(0); await call.talk(P.hungry); await m.say(P.code); });

    // ---------- 1. nghe mật mã, nhặt đúng hai món trạm gọi
    {
      let set, goal; if (lv === 1) { set = G.shuffle(FAR.map(one)).slice(0, 4); goal = set.slice(0, 2); } else { goal = G.shuffle(TWIN.map(one)); set = [...TWIN.flat(), ...G.shuffle(['mug', 'pen', 'bed', 'bun']).slice(0, lv - 1)]; }
      goal.forEach(w => used.add(w)); const left = [...goal], near = w => left.find(g => [0, 1, 2].filter(i => g[i] !== w[i]).length === 1) || left[0];
      await m.collect({ spots: spots(), key: 'goi-' + goal.join('-'), label: `Ghép âm, nhặt ${goal.join(', ')}`, items: set.map(w => (lv === 3 ? { ok: goal.includes(w), w, html: big(w, 62), y: 1.9, build: p => crate(p, '', one(['#e58b6b', '#7fb0e8', WOOD]), .95) } : { ok: goal.includes(w), w, build: p => p.at(0, .1, 0, 0, W[w], 1.25) })),
        ask: async again => { if (left.length === 2) { await call.talk(P.c1); await spell(left[0]); await call.talk(P.c2); await spell(left[1]); } else await spell(left[0]); if (!again) await m.say(lv === 3 ? P.c3r : P.c3); },
        explain: async o => { const g = near(o.w), i = diff(o.w, g); await m.say([EN(o.w), P['d' + i], S(g[i])]); }, brief: async o => { const g = near(o.w); await m.say([P.is, EN(g)]); }, found: async o => { left.splice(left.indexOf(o.w), 1); await m.say(EN(o.w)); if (left.length) { await call.talk(P.c4); await spell(left[0]); } } });
      await loads([goal[0]], P.lean);
    }

    // ---------- 2. dán nhãn thùng: mức 1, 2 xếp ba âm; mức 3 thay một chữ để ra từ khác
    if (lv < 3) {
      const w = fresh(ALL.filter(x => x !== 'bun')), ls = [...w, ...(lv === 2 ? [NOISE[w]] : [])], mix = G.shuffle(ls.map((l, i) => i)), cur = [], pads = {}; for (let k = 0; k < 9 && mix.slice(0, 3).every((v, i) => v === i); k++) mix.sort(() => Math.random() - .5);
      let box = null; const show = () => { if (box) box.remove(); box = m.prop(p => tagBox(p, w, cur.map(i => ls[i])), X + .2, 0, Z + 1.3, { shadow: false }); mix.forEach(i => pads[i] && pads[i].cls('gone', cur.includes(i))); }, word = () => cur.map(i => ls[i]).join('');
      board.g.visible = false;
      await m.make({ key: 'nhan-' + w, skill: 'ph.xep', label: `Xếp chữ thành ${w}`, shot: SEE, okAt: [8.8, 3.2], build: a => { mix.forEach((i, k) => { pads[i] = a.pad((k - (ls.length - 1) / 2) * (ls.length > 3 ? 4 : 4.4), .2, ls[i], () => { const at = cur.indexOf(i); if (at >= 0) { cur.splice(at, 1); show(); return null; } if (cur.length > 2) { G.sfx('wrong'); return null; } cur.push(i); show(); return sound(ls[i]); }, { y: 1.1 }); }); show(); },
        check: () => word() === w || word(), reset: () => { cur.length = 0; show(); }, wrong: () => { cur.splice(0, 9, ...(lv === 2 ? [3, 1, 2] : [2, 1, 0])); show(); }, solve: async fast => { cur.length = 0; for (const i of [0, 1, 2]) { cur.push(i); show(); if (!fast) { G.sfx('pop'); await m.nap(700); } } },
        ask: async again => { if (!again) await m.say(P.t1); await m.say(EN(w)); if (lv === 1) await spell(w); if (!again) await m.say(lv === 1 ? P.t2 : P.t3); }, explain: async r => { if (r.length < 3) return m.say(P.tfew); const i = diff(r, w); await m.say([P['o' + i], S(r[i]), P['n' + i], S(w[i])]); }, brief: async () => { await m.say(P.slow); await spell(w); }, after: () => m.say(EN(w)) });
      box.remove(); board.g.visible = true; await loads([w]);
    } else {
      const [old, w, opt] = one(SWAP.filter(x => !used.has(x[1]))), at = diff(old, w), cur = [...old], slots = []; let hold = null, box = null; used.add(w);
      const show = () => { slots.forEach((s, i) => { s.card.innerHTML = cur[i]; }); }, take = l => { hold = l; m.carry(l ? { html: l } : null); };
      board.g.visible = false; box = m.prop(p => { for (const x of [-.9, .9]) p.cyl(x, 0, 0, .14, 1.5, '#8d9bb8', { seg: 7 }); p.box(0, 1.4, 0, 3.3, .18, 2.6, GOLD); p.at(0, 1.55, 0, 0, q => crate(q, PIC[w]), 1.9); }, X + .2, 0, Z - .6);
      await m.make({ key: `doi-${old}-${w}`, skill: 'ph.xep', label: `Đổi một chữ: ${old} thành ${w}`, shot: { z: -.6, y: 2, dist: 23, pitch: .62 },
        build: a => { for (let i = 0; i < 3; i++) slots[i] = a.pad((i - 1) * 4.2, -4.4, old[i], () => { if (!hold) return m.say(P.whold); cur[i] = hold; take(null); show(); return sound(cur[i]); }, { y: 1, color: '#8fa0cf' }); G.shuffle([...opt]).forEach((l, i) => a.pad((i - 1) * 4.6, .9, l, () => { take(l); return sound(l); }, { y: .9, color: GOLD, r: 1.4 })); show(); },
        check: () => cur.join('') === w || cur.join(''), reset: () => { cur.splice(0, 3, ...old); take(null); show(); }, wrong: () => { cur.splice(0, 3, ...old); cur[at] = opt[1]; show(); }, solve: async fast => { cur.splice(0, 3, ...old); show(); if (!fast) { take(w[at]); await m.nap(900); } take(null); cur[at] = w[at]; show(); if (!fast) G.sfx('star'); },
        ask: again => m.say([P.w1, EN(old), P.w2, EN(w), ...(again ? [] : [P.w3])]), explain: r => { if (r === old) return m.say(P.wnone); const i = diff(r, w); return m.say([P['o' + i], S(r[i]), P['n' + i], S(w[i])]); }, brief: () => m.say([P['n' + at], S(w[at])]), after: () => m.say(EN(w)) });
      take(null); box.remove(); board.g.visible = true; await loads([w]);
    }

    // ---------- 3. Tiệm Bánh: lấy thêm cho đủ đơn
    let old = null;      // đi tiếp bằng đúng chiếc xe đã đậu lúc nãy, trong phố chỉ có một xe
    const go = async (to, line) => { const at = old && { x: old.x, z: old.z }; if (old) { C.scene.remove(old.g); C.W.garage = C.W.garage.filter(x => x !== old); } await m.ride('buggy', { say: line, at }); const b = C.blocks[to]; await m.go({ x: b.x, z: b.z + 20 }, { icon: b.icon }); const c = old = C.player.car; m.unride(); if (c && Math.abs(c.x - b.x) < 15.5) { const x0 = c.x, z0 = c.z, x1 = b.x + (x0 < b.x ? -15.5 : 15.5), z1 = Math.max(z0, b.z + 19); quiet(m.tween(900, u => { c.x = x0 + (x1 - x0) * u; c.z = z0 + (z1 - z0) * u; c.g.position.x = c.x; c.g.position.z = c.z; })); } };      // xe tự ra mép đường, không che sân
    await go('bakery', P.ride1);
    {
      const K2 = C.blocks.bakery, d = one(D.bun), need = d[0], have = sumOf(d.slice(1)), more = need - have, tr = []; let brief = false;      // vừa giảng xong thì đề nhắc lại chỉ còn một câu
      const put = add => { tr.splice(0).forEach(r => r.remove()); if (lv < 3) tr.push(m.prop(p => tray(p, RED, have + add, lv === 1 || add ? need : 0), K2.x, .5, K2.z + .3, { s: 1.25 })); else [[-3, RED, d[1]], [3, BLUE, d[2]]].forEach(([x, c, k]) => tr.push(m.prop(p => tray(p, c, k), K2.x + x, .5, K2.z + .3))); if (lv === 3 && add) tr.push(m.prop(p => tray(p, GOLD, add), K2.x, .5, K2.z + 2.6)); }; put(0);
      await m.count({ key: 'banh-' + d.join('-'), skill: 'toan.cong', label: lv === 3 ? `${d[1]} + ${d[2]} thêm mấy bằng ${need}` : `${have} thêm mấy bằng ${need}`, at: 'bakery', n: more, item: { icon: BUN, build: p => bunny(p, 0, 0, 0, 1.6) },
        ask: again => { const l = again && brief; brief = false; return m.say(l ? F.need(need) : [F.need(need), lv === 3 ? F.two(d[1], d[2]) : F.have(have), ...(again ? [] : [P.b1])]); }, explain: g => { brief = true; return lv === 3 ? [F.sum(d[1], d[2]), F.sum(have, g)] : [F.sum(have, g), F.cmp(have + g, need)]; }, brief: () => { brief = true; return m.say(lv === 3 ? [F.sum(d[1], d[2]), F.sum(have, more)] : F.sum(have, more)); }, after: async () => { put(more); G.sfx('star'); await m.say(F.why(have, more)); } });
    }

    // ---------- 4. Chợ Trái Cây (mức 2, 3): khay mười và quả lẻ
    if (lv > 1) {
      await go('market', P.ride2); const M = C.blocks.market; let opts, askL, key, label, ex, br, af, pre = null;
      if (lv === 2) { const t = one(D.ten), u = t - 10; opts = [[10, u], [10, alt(u)], [1, u]]; key = 'khay-' + t; label = `${t} là 10 và mấy`; askL = [F.ten(t), P.m1, P.m2]; ex = o => [F.sum(...o.v), F.cmp(sumOf(o.v), t)]; br = F.sum(10, u); af = F.why(10, u); }
      else { const [t, a, b] = one(D.ten), u = a + b; opts = [[a, b], [a, b + 1], [a - 1, b]]; key = `gio-${t}-${a}-${b}`; label = `10 + ${a} + ${b} = ${t}`; askL = [F.ten(t), P.m3, P.m4]; ex = o => [F.sum(...o.v), F.sum(10, sumOf(o.v))]; br = [F.sum(a, b), F.sum(10, u)]; af = F.why(10, u); pre = m.prop(p => p.at(0, 0, 0, 0, q => { ten(q, 0, 0); q.sign(0, -.02, .66, '10', { w: .9, h: .42, bg: '#ffd23f', board: false }); }, 1.5), M.x - 7.6, .1, M.z + 8.6); }
      const heap = (q, k, x, z) => { if (k === 10) return ten(q, x, z); for (let i = 0; i < k; i++) appleAt(q, x + (i % 3 - (Math.min(k, 3) - 1) / 2) * .56, .2, z + Math.floor(i / 3) * .5 - .3, .62); };
      await m.choose({ key, skill: lv === 2 ? 'so.chuc' : 'toan.cong', label, at: 'market', gap: 7, options: opts.map((v, i) => ({ ok: !i, v, html: big(v.join(' + '), 56), y: 2.7, build: p => { if (v[0] === 10) { heap(p, 10, 0, -.75); heap(p, v[1], 0, .55); } else { heap(p, v[0], -.85, 0); heap(p, v[1], .85, 0); } } })), ask: again => m.say(again ? [askL[0], askL[2]] : askL, 'nmarket'), explain: ex, brief: br, after: af });
      if (pre) pre.remove();
    }
    await go('port', P.ride3); await loads(lv > 1 ? ['bun', 'apple'] : ['bun']);

    // ---------- 5. nhãn nhoè còn một chữ: nhặt hai món hợp với âm đó
    {
      const i = lv === 1 ? 0 : lv === 2 ? 1 : 2, l = one([['b', 'n'], ['a', 'e', 'u'], ['m', 'n', 't']][i]), ok = G.shuffle(ALL.filter(w => w[i] === l)).slice(0, 2), no = []; for (const w of G.shuffle([...ALL])) if (w[i] !== l && no.length < (lv === 3 ? 3 : 2) && !(lv === 1 && w.includes(l))) no.push(w);
      const put = [], lab = [0, 0, 0].map((_, k) => (k === i ? l : '')); board.g.visible = false; const b = m.prop(p => p.at(0, 0, 0, 0, q => bin(q, lab), 1.35), X + .3, 0, Z + .4);
      await m.collect({ spots: spots(), key: 'am-' + i + l, skill: i === 1 ? 'ph.ghep' : 'ph.dau', label: `Tìm món có âm ${['đầu', 'giữa', 'cuối'][i]} ${l}`, items: G.shuffle([...ok, ...no]).map(w => ({ ok: ok.includes(w), w, build: p => p.at(0, .1, 0, 0, W[w], 1.25) })), ask: again => m.say([...(again ? [] : [P.k1]), P['k' + (i + 2)], S(l)]),
        explain: o => m.say([EN(o.w), P['a' + i], S(o.w[i])]), brief: o => m.say([EN(o.w), S(o.w[i])]), found: async o => { const a = m.prop(p => W[o.w](p), C.player.x, 2.4, C.player.z, { s: .8, shadow: false }); put.push(a); quiet(a.move(b.x + (ok.indexOf(o.w) - .5) * 1.4, .5, b.z, 900, 3)); await m.say(EN(o.w)); } });
      b.remove(); put.forEach(a => a.remove()); board.g.visible = true; for (const w of ok) used.add(w); await loads([ok.find(w => !got.includes(w)) || ok[0]]);
    }

    // ---------- 6. chọn thùng cộng lại vừa đúng sức chở của tên lửa
    {
      const [goal, win, no] = one(D.load), l = G.shuffle([...win, ...no].map((v, i) => ({ v, ok: i < win.length }))), on = new Set(), pads = [], gone = []; let fr = null; const total = () => sumOf([...on].map(i => l[i].v));
      board.g.visible = false; const show = () => { const t = total(); if (fr) fr.remove(); fr = m.prop(p => { if (lv < 3) lamps(p, goal, t); else { p.box(0, 0, -.1, 5.4, 2, .3, NAVY); for (const s of [-1, 1]) p.cyl(s * 1.9, -1.2, -.1, .1, 1.3, '#8d9bb8', { seg: 6 }); p.sign(0, .25, .1, [...on].map(i => l[i].v).join(' + ') || '0', { w: 5, h: 1.4, board: false, bg: '#eaf4ff', fg: NAVY }); } }, X + .4, 1.5, Z + .6, { shadow: false }); pads.forEach((s, i) => s.cls('ok', on.has(i))); };
      const flip = i => { const go = !on.has(i); go ? on.add(i) : on.delete(i); show(); lean(go ? (i % 2 ? -1 : 1) * .5 : 0); if (pads[i]) { pads[i].pad.g.visible = true; const a = m.prop(p => crate(p, PIC.all, WOOD, .7), go ? pads[i].x : RX, go ? 1 : 2, go ? pads[i].z : RZ, { shadow: false }); gone.push(a); quiet((go ? a.move(RX, 2, RZ + .9, 700, 3) : a.move(pads[i].x, .3, pads[i].z, 700, 3)).then(() => a.remove())); } };
      await m.make({ key: 'chat-' + goal + '-' + win.join('-'), skill: lv === 3 ? 'toan.cong' : 'so.tach', label: `${win.join(' + ')} = ${goal}`, shot: SEE, okAt: lv === 3 ? [9.6, 4] : [9.2, 3.2],
        build: a => { l.forEach((o, i) => { pads[i] = a.pad((i - (l.length - 1) / 2) * (l.length > 4 ? 4 : 4.6), .2, big(o.v, 56), () => { flip(i); }, { y: 1.9, build: p => p.at(0, .15, -.1, 0, q => crate(q, ''), 1.05) }); }); show(); }, check: () => total() === goal || total(), reset: () => { on.clear(); show(); lean(0); }, wrong: () => { on.clear(); on.add(l.findIndex(o => o.ok)); on.add(l.findIndex(o => !o.ok)); show(); lean(1.6); },
        solve: async fast => { on.clear(); for (let i = 0; i < l.length; i++) if (l[i].ok) { if (fast) on.add(i); else { flip(i); await m.nap(900); } } show(); lean(0); }, ask: () => m.say([F.load(goal), lv === 3 ? P.l3 : F.pick(goal)]), explain: t => (t ? F.got(t, goal) : P.lnone), brief: win.length > 2 ? [F.sum(win[0], win[1]), F.sum(win[0] + win[1], win[2])] : F.sum(...win), after: win.length > 2 ? F.why(win[0] + win[1], win[2]) : F.why(...win) });
      fr.remove(); board.g.visible = true; lean(0); tickOff('all');
    }

    // ---------- cao trào: bấm nút đỏ, tên lửa bay lên
    const bx = X + 2.6, bz = Z + 7.4; m.prop(p => { p.cyl(0, 0, 0, 1.25, .3, INK, { seg: 20 }); for (let i = 0; i < 10; i++) p.box(Math.sin(i * PI / 5) * 1.24, .02, Math.cos(i * PI / 5) * 1.24, .4, .27, .06, i % 2 ? GOLD : INK, { ry: i * PI / 5, flat: 1 }); }, bx, 0, bz, { shadow: false }); const btn = m.prop(p => { p.cyl(0, 0, 0, .92, .35, '#ff3b46', { seg: 20, r2: .86 }); p.ball(-.25, .34, .1, .22, '#ffb0b0', { seg: 7, sy: .2, flat: 1 }); }, bx, .28, bz, { shadow: false });
    await m.go({ x: bx, z: bz }, { say: P.btn, icon: '🚀', r: 1.9 }); m.freeze(true); quiet(btn.move(bx, .06, bz, 200)); G.sfx('tap'); const eye = { x: RX + 1.5, z: RZ, y: 3.4, yaw: .12, dist: 17, pitch: .16 }; m.shot(eye); quiet(m.walk(X + 1, Z + 6));
    await m.nap(900); await m.say(P.gull); await m.say(P.ready);
    const fire = mesh(p => { p.cone(0, 0, 0, .8, 2.6, '#ff7a2e', { seg: 12, rx: PI, flat: 1 }); p.cone(0, .02, 0, .5, 1.7, '#ffd23f', { seg: 10, rx: PI, flat: 1 }); p.cone(0, .04, 0, .26, .9, '#ffffff', { seg: 8, rx: PI, flat: 1 }); }); fire.position.y = .45; rk.g.add(fire); let burn = 1; tick(t => { fire.scale.set(1 + Math.sin(t * 41) * .12, burn * (.9 + Math.sin(t * 33) * .18), 1 + Math.sin(t * 37) * .12); });
    const puff = (k, far) => { const a = k * 2.4, s = m.prop(p => { p.ball(0, .6, 0, .9, '#ffffff', { seg: 9, flat: 1 }); p.ball(.7, .4, .2, .6, '#eef3fa', { seg: 8, flat: 1 }); }, RX, 0, RZ, { shadow: false, s: .6 }); quiet(s.move(RX + Math.sin(a) * far, .1 + (k % 3) * .4, RZ + Math.abs(Math.cos(a)) * far * .7, 1500).then(() => m.tween(700, u => s.g.scale.setScalar(.6 * (1 - u) + .001))).then(() => s.remove())); };
    home.shake = .025; for (let k = 0; k < 8; k++) puff(k, 3.4); K.note(90, 1.4, 'sawtooth', .16, 60); await m.nap(900); m.clean(() => { C.player.anim = 'idle'; }); m.play('cheer', 4200).catch(() => {}); burn = 1.7; for (let k = 0; k < 9; k++) puff(k + 3, 5);
    const cheer = m.say(P.fly); quiet(cheer); G.sfx('win'); K.note(140, 2.6, 'sawtooth', .14, 620); home.shake = .012; const y0 = rk.g.position.y;
    const sky = [[-6, 17], [6, 23], [-5, 31], [7, 38], [-7, 46]].map(([a, y]) => m.prop(p => { for (const [x, u, q] of [[0, 0, 1.6], [1.7, -.2, 1.1], [-1.7, -.2, 1.2]]) p.ball(x, u, 0, q, '#ffffff', { seg: 10, sy: .65, flat: 1 }); }, RX + a, y, RZ - 3, { shadow: false }));      // mây trôi xuống khi tên lửa lên
    let was = C.now, h0 = 0, lead = 0;       // máy quay đi trước một chút để tên lửa luôn ở giữa hình, tới đoạn cuối mới vọt khỏi màn hình
    await m.tween(5000, u => { const k = u * u, h = k * 64, dt = C.now - was; if (dt > 0) lead += ((h - h0) / dt / 3.2 - lead) * .5; was = C.now; h0 = h; rk.g.position.y = y0 + h; eye.y = 3.4 + Math.min(h + lead, 50); eye.pitch = .16 - Math.min(.22, k * .8); }); await cheer; rk.g.visible = false; sky.forEach(a => a.remove());

    // ---------- trên trạm: Tô Tô nhận hàng, cái bóng ngoài cửa sổ, âm n
    board.remove(); const box = call.box.g, win = mesh(p => { p.cyl(0, 0, 0, .86, .08, GOLD, { seg: 22, rx: PI / 2 }); p.cyl(0, 0, .06, .72, .05, '#9fdcff', { seg: 22, rx: PI / 2, flat: 1 }); }); win.position.set(1.32, 3.05, -.14); box.add(win);
    const sh = mesh(p => { p.ball(0, 0, 0, .4, '#3a4380', { seg: 14, sz: .12, flat: 1 }); for (const x of [-1, 0, 1]) p.ball(x * .12, .42 + (x ? 0 : .06), 0, .085, '#3a4380', { seg: 7, sy: 1.7, sz: .3, rz: -x * .4, flat: 1 }); }); sh.position.set(1.32, 2.95, .02); sh.scale.setScalar(.001); box.add(sh);
    const goods = got.slice(0, 4).map((w, i) => { const g = mesh(p => crate(p, PIC[w], i % 2 ? '#7fb0e8' : '#e58b6b', .5)); g.position.set([.4, 1.15, .78, 1.92][i], [.42, .42, 1.06, .42][i], .55); g.scale.setScalar(.001); box.add(g); return g; }), pet = mesh(p => { gull(p); p.ring(0, .74, .3, .42, .04, '#ffffff', { seg: 14 }); }); pet.position.set(1.92, 1.06, .5); pet.scale.setScalar(.001); box.add(pet);
    let code = m.prop(p => K.board(p, 2), X + .9, 0, Z - .4, { s: .86, ry: .06 }); const view = { x: X + 5.9, z: Z - .5, y: 2.4, yaw: 0, dist: 12.5, pitch: .14 }; m.shot(view); call.v.x -= .8; C.pal.spot = { x: X + 11.7, z: Z + .5 }; quiet(m.walk(X + 10.4, Z + 1.4)); await K.beep(m);
    for (const g of goods) { G.sfx('pop'); await m.tween(260, u => g.scale.setScalar(u + .001)); } await m.tween(260, u => pet.scale.setScalar(u * .8 + .001)); call.anim('cheer'); await m.nap(500); await call.talk([P.e1, P.e2]);
    await K.knock(m); const wob = { on: 0 }; tick(t => { if (wob.on) { sh.position.x = 1.32 + Math.sin(t * 3) * .14; sh.position.y = 2.95 + Math.abs(Math.sin(t * 6)) * .1; sh.rotation.z = Math.sin(t * 5) * .16; } }); await m.tween(500, u => sh.scale.setScalar(u + .001)); wob.on = 1;
    for (const f of [1320, 1560, 1320, 1700, 1480]) { K.note(f, .08, 'sine', .16, f * 1.12); await m.nap(110); } await call.talk([P.e3, P.e4]); await K.knock(m); await sound('n'); await m.tween(400, u => sh.scale.setScalar(1.001 - u)); wob.on = 0;
    await m.say(P.e5); code.remove(); code = m.prop(p => K.board(p, 3), X + .9, 0, Z - .4, { s: .86, ry: .06 }); G.sfx('star'); quiet(m.tween(500, u => code.g.scale.setScalar(.86 * (1 + Math.sin(u * PI) * .18)))); await m.nap(700); call.anim('wave'); await call.talk(help(m.h));
  }

  const lines = h => {
    const o = [...Object.values(P), help(h), ...K.enLines(ALL), ...'abeghjmnptudu'.split('').map(S)], add = (...l) => o.push(...l);
    for (const lv of [1, 2, 3]) { const D = POOL[lv];
      for (const [need, a, b] of D.bun) { const have = a + (b || 0), n = need - have; add(F.need(need), b ? F.two(a, b) : F.have(a), F.why(have, n)); if (b) add(F.sum(a, b)); for (let g = 1; g <= n + 3; g++) add(F.sum(have, g), F.cmp(have + g, need)); }
      for (const t of D.ten || []) { if (lv === 2) { const u = t - 10; for (const v of [[10, u], [10, alt(u)], [1, u]]) add(F.sum(...v), F.cmp(sumOf(v), t)); add(F.ten(t), F.why(10, u)); } else { const [n, a, b] = t; for (const v of [[a, b], [a, b + 1], [a - 1, b]]) add(F.sum(...v), F.sum(10, sumOf(v))); add(F.ten(n), F.why(10, a + b)); } }
      for (const [g, w, x] of D.load) { add(F.load(g), F.pick(g), F.sum(w[0], w[1]), w[2] ? F.sum(w[0] + w[1], w[2]) : '', w[2] ? F.why(w[0] + w[1], w[2]) : F.why(...w)); const all = [...w, ...x]; for (let b = 1; b < 1 << all.length; b++) { const t = sumOf(all.filter((_, i) => b >> i & 1)); if (t !== g) add(F.got(t, g)); } } }
    return uniq(o.filter(Boolean));
  };

  C.mission({ id: 'tramvutru3', after: 'tramvutru2', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Trưởng kho hàng vũ trụ', icon: '📦', giver: 'nport', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, tên lửa hàng đậu ở bến rồi, mà bụng nó rỗng tuếch!`, 'Con làm trưởng kho, chất hàng giúp bác nhé?'], end: 'Cạp cạp! Con là trưởng kho giỏi nhất bến cảng!', steps, lines });
})();


// Truyện "Trạm vũ trụ gọi Trái Đất", chặng 4 (kết): Bum lái tên lửa Cá Voi từ bãi biển lên sân đậu trạm Sao Mai, tìm đúng cửa, ghép f-u-n,
// gỡ cái đuôi sao chổi khỏi ăng ten, chơi với Xẹt, rồi đáp xuống mặt biển. Xẹt vẽ vệt sáng ba màu ngang trời thành phố.
(function () {
  const C = G.CITY, K = C.TVT, EN = C.EN, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, one = l => l[Math.floor(Math.random() * l.length)], cap = s => s[0].toUpperCase() + s.slice(1), rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const INK = '#2b2140', NAVY = '#26336b', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffd23f', TEAL = '#3fc1c0', BLUE = '#3fa9f5', GREY = '#8d9bb8', NIGHT = '#101638', TRI = ['#7fe3ff', '#c7a6ff', '#ffd76e'];

  // ---------- kho đề
  const FUEL = { 1: [[4, 4], [5, 3], [3, 5], [5, 4], [4, 5], [5, 5]], 2: [[6, 6], [8, 6], [7, 7], [9, 7], [8, 8], [9, 6], [6, 8], [7, 6], [5, 7]], 3: [[6, 3, 1], [7, 1, 3], [8, 2, 3], [9, 3, 2], [7, 3, 2], [8, 1, 2], [9, 1, 3], [6, 2, 1]] };   // mức 3: mỗi bên cần h, bên đỏ thiếu a, bên xanh thiếu b
  const DOOR = { 1: [[5, 2], [4, 3], [6, 2], [5, 4], [6, 3], [7, 2], [7, 3]], 2: [[8, 3], [9, 3], [7, 5], [9, 4], [8, 6], [9, 5], [8, 7], [9, 7]], 3: [11, 12, 13, 14, 15, 16] };                 // mức 3: năm cửa liền nhau từ số này
  const TAIL = { 1: [[6, 2], [7, 3], [8, 4], [7, 2], [8, 3], [6, 3]], 2: [[12, 5], [11, 4], [13, 6], [12, 6], [11, 5], [14, 7]], 3: [[12, 3, 4], [13, 4, 3], [14, 5, 3], [15, 5, 4], [12, 4, 2], [13, 5, 3], [14, 4, 5]] };
  const PIC = { bat: '🦇', hot: '🥵', run: 'run', hop: 'hop', hug: 'hug', big: 'big' };
  const LOCK = { 1: [['bat', 'hop', 'big'], ['run', 'hug', 'bat'], ['hot', 'bat', 'run'], ['big', 'hug', 'hot'], ['hop', 'run', 'bat']], 2: [['hop', 'hot', 'hug'], ['big', 'bug', 'bat'], ['hug', 'hut', 'hot'], ['bat', 'big', 'hug'], ['hot', 'hop', 'hug']],
    3: [['hop', 2, 't', 'hot', 'hut'], ['hot', 2, 'p', 'hop', 'hug'], ['bug', 0, 'h', 'hug', 'big'], ['bug', 1, 'i', 'big', 'bat'], ['hut', 2, 'g', 'hug', 'hot'], ['hut', 1, 'o', 'hot', 'hug']] };   // từ hôm qua, đổi âm thứ mấy, âm mới, từ đúng, nhiễu
  const POS = ['đầu', 'giữa', 'cuối'], GAMES = ['hop', 'run', 'hug'], LIKE = [['run', 'fun', 2], ['hop', 'hot', 1], ['hug', 'big', 2]];

  // ---------- lời
  const L = {
    call: 'Phi công ơi! Lại có ai gõ vách trạm nè!', guess: 'Tớ đoán là một cái bánh mì biết bay!', up: 'Cô gọi Cá Voi ra đây. Mình lên xem nhé!',
    f1: 'Con nạp thêm vào bên xanh nhé.', f2: 'Hai bên phải bằng nhau.', fne: 'Hai bên chưa bằng nhau.', fOk: 'Cá Voi no bụng rồi!',
    car: 'Mũ kính ở Thủy Cung. Con lên xe nhé.', a1: 'Con tìm tủ mũ có từ này nhé.', a2: 'Con đi tới đúng tủ nhé.', a3: 'Từ hôm qua là', this: 'Tủ này là', need: 'Từ mình cần là', bowl: 'Ộp ộp! Mũ này hôm qua còn là bể cá đó!', back: 'Con về bãi biển lên tàu nhé.',
    go: 'Sẵn sàng! Bay lên!', float: 'Trong vũ trụ, đồ vật trôi lơ lửng.', shoe: 'Ơ, dép của cô Na Na cũng trôi kìa!', mag: 'Giày nam châm giữ chân con trên sàn.',
    d1: 'Bạn đẩy cầu tới đúng cửa nhé.', dq: 'Tớ ở sau cửa bí mật này.', dn: 'Bạn chọn một cửa trước nhé.', dOk: 'Đúng cửa nhà tớ rồi! Chào phi công!',
    k1: 'Đó, nghe chưa? Có ai đang gõ!', o1: 'Ối, ba chữ mình bắt được rơi khỏi bảng rồi!', o2: 'Bạn xếp ba âm thành một từ nhé.', o3: 'Chữ này đọc là', o4: 'Mình cần âm', fun: 'Nghĩa là vui! Có bạn muốn chơi vui!',
    x1: 'Tớ là Xẹt, sao chổi con! Tớ gõ cửa rủ chơi đó!', x2: 'Ra vậy! Không phải bánh mì bay!', x3: 'Mà đuôi tớ mắc vào ăng ten rồi!',
    g1: 'Bạn đọc chữ này xem tớ thích trò gì.', g2: 'Bạn tìm trò tớ thích nhé.', g3: 'Hình này là',
    t1: 'Úi, tớ làm đổ bọt che mất đuôi rồi!', t2: 'Mỗi vòng còn lại cần một bánh xà phòng.', t3: 'Bạn lấy đủ bánh xà phòng nhé.', tOk: 'Trơn tuột! Đuôi tớ ra rồi!',
    w1: 'Ơ, lời tớ hết đứt rồi! Nghe nè:', w2: 'Đuôi Xẹt quấn ăng ten, nên sóng bị đứt làm ba.', w3: 'Đuôi ra rồi, sóng lại liền một mạch!',
    p1: 'Con đuổi theo Xẹt nhé!', p2: 'Cởi giày nam châm ra, mình trôi thôi!', p3: 'Ôm một cái nào! Ha ha, tớ dính đầy sao!',
    bye: 'Lần sau gõ cửa, tớ mở liền!', sea: 'Ùm! Cá Voi về tới biển rồi!', sky: 'Xẹt tặng thành phố vệt sáng ba màu kìa!',
  };
  const S = {
    need: t => `Cá Voi cần ${N[t]} bình nhiên liệu.`, has: a => `Bên đỏ có ${N[a]} bình rồi.`, sum: s => `Hai bên có ${N[s]} bình.`, miss: d => `Còn thiếu ${N[d]} bình.`, over: d => `Thừa mất ${N[d]} bình.`, add: (a, b) => `Từ ${N[a]}, đếm thêm ${N[b]} là ${N[a + b]}.`, plus: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`, dbl: h => `${cap(N[h])} cộng ${N[h]} là ${N[2 * h]}.`,
    swap: i => `Hôm nay đổi âm ${POS[i]} thành`, door: (a, b) => `Số cửa là ${N[a]} cộng ${N[b]}.`, mine: n => `Bạn chọn cửa ${N[n]}.`, gt: n => `Số cửa lớn hơn ${N[n]}.`, lt: n => `Số cửa nhỏ hơn ${N[n]}.`, ne: n => `Không phải ${N[n]}.`, only: n => `Chỉ còn số ${N[n]} đúng cả ba điều.`,
    wrap: n => `Đuôi Xẹt quấn ${N[n]} vòng.`, off: k => `Mình đã gỡ ${N[k]} vòng.`, offT: k => `Tô Tô gỡ ${N[k]} vòng.`, offX: k => `Xẹt tự gỡ ${N[k]} vòng.`, took: g => `Bạn lấy ${N[g]} bánh.`, sub: (a, b) => `${cap(N[a])} trừ ${N[b]} là ${N[a - b]}.`, know: (a, b) => `Con biết vì ${N[a]} trừ ${N[b]} là ${N[a - b]}.`,
    like: i => `Tên trò này có âm ${POS[i]} giống từ`, same: i => `Hai từ này giống nhau ở âm ${POS[i]}.`,
  };

  // ---------- hình phẳng: một bạn nhỏ làm động tác (hop, run, hug), voi to cạnh chuột nhỏ (big)
  const pal = (x, y, c, legs, arms) => `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none">${legs}${arms}<ellipse cx="0" cy="6" rx="13" ry="16" fill="${c}"/><circle cx="0" cy="-20" r="16" fill="#ffdcb8"/><g fill="${INK}" stroke="none"><circle cx="-5" cy="-21" r="2.400"/><circle cx="6" cy="-21" r="2.400"/></g><path d="M-5 -13q5 5 10 0" stroke-width="3"/></g>`;
  const SV = {
    hop: `<path d="M10 100Q30 40 50 100M50 100" stroke="#ff9f43" stroke-width="5" stroke-dasharray="7 7" fill="none"/>${pal(78, 48, '#6ed36a', '<path d="M-7 20q-9 8 0 14M7 20q9 8 0 14"/>', '<path d="M-10 0L-24 -16M10 0L24 -16"/>')}<path d="M58 104h40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M66 94v-7M78 96v-8M90 94v-7" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/>`,
    run: `<path d="M6 40h24M2 58h22M8 76h20" stroke="#3fa9f5" stroke-width="5" stroke-linecap="round"/>${pal(66, 54, '#ff7aa2', '<path d="M-4 20L-20 32L-30 24M5 20L20 28L18 44"/>', '<path d="M-10 0L-22 10L-28 2M10 0L22 6L28 -6"/>')}<path d="M20 106h84" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    hug: `${pal(40, 62, '#ff9f43', '<path d="M-5 20v18M5 20v18"/>', '')}${pal(72, 62, '#8f7bff', '<path d="M-5 20v18M5 20v18"/>', '')}<path d="M33 58Q56 74 84 62M79 70Q56 84 28 72" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M56 26c-9-13-22 0 0 13c22-13 9-26 0-13z" fill="#ff4f6d" stroke="${INK}" stroke-width="3"/>`,
    big: `<text x="42" y="88" font-size="88" text-anchor="middle">🐘</text><text x="97" y="104" font-size="26" text-anchor="middle">🐭</text>`,
  };
  const pic = w => (SV[w] ? `<svg viewBox="0 0 112 112">${SV[w]}</svg>` : `<span style="font-size:96px">${PIC[w]}</span>`);

  // ---------- hình khối
  // tên lửa Cá Voi: mũi hướng +x, dài chừng 8, hai bé ngồi trên lưng ở SEAT
  const SEAT = [[1.15, 2.55, 0], [-.75, 2.55, 0]];
  const whale = p => {
    p.ball(0, 2, 0, 3.2, '#4a8fe8', { seg: 24, sy: .52, sz: .5, top: '#7cc0ff' }); p.ball(.25, 1.62, 0, 2.95, '#eaf6ff', { seg: 20, sy: .43, sz: .485 });
    for (const s of [-1, 1]) { p.ball(2.05, 2.25, s * 1.2, .24, INK, { seg: 9, sz: .5 }); p.ball(2.13, 2.34, s * 1.31, .08, '#ffffff', { seg: 6 }); p.ball(1.62, 1.86, s * 1.36, .2, '#ff9fc4', { seg: 7, sz: .3 }); for (let i = 0; i < 3; i++) p.ball(2.25 + i * .2, 1.56 + i * .07, s * (1.13 - i * .12), .05, INK, { seg: 5 }); p.cyl(-.55, 2.12, s * 1.5, .42, .12, GOLD, { rx: s * PI / 2, seg: 14 }); p.sign(-.55, 1.8, s * 1.67, '⭐', { w: .6, h: .6, bg: 'none', board: false, ry: s > 0 ? 0 : PI });
      p.ball(.7, 1.15, s * 1.75, .95, RED, { seg: 9, sy: .2, sz: .55, ry: s * .5, rx: s * .45 }); p.cyl(-1.5, .3, s * 1.05, .3, 3.1, GOLD, { rz: -PI / 2, seg: 10 }); p.ball(1.6, .3, s * 1.05, .3, RED, { seg: 8, sy: 1, ry2: .3 }); for (const x of [-.9, .9]) p.cyl(x, .4, s * 1.05, .08, .7, GREY, { seg: 6 });
      p.ball(-3.55, 3.25, s * .75, .85, '#4a8fe8', { seg: 9, sy: .3, sz: .62, ry: s * .6, rz: -.35 }); }
    p.ball(-2.9, 2.6, 0, .95, '#4a8fe8', { seg: 10, sy: .55, sz: .5, rz: -.6 }); p.cyl(-3.2, 1.75, 0, .5, .75, GREY, { rz: PI / 2, r2: .72, seg: 14 }); p.ring(-3.95, 1.75, 0, .7, .1, RED, { ry: PI / 2, seg: 16 });
    p.ball(.2, 3.08, 0, 1.95, CREAM, { seg: 20, sy: .16, sz: .58 }); p.ball(.2, 3.13, 0, 1.75, NAVY, { seg: 18, sy: .15, sz: .54 }); p.box(1.95, 3.2, 0, .12, .5, .9, NAVY, { rz: -.4 }); for (let i = 0; i < 3; i++) p.ball(1.88, 3.45, (i - 1) * .26, .08, [RED, GOLD, '#6ed36a'][i], { seg: 6 });
    p.cyl(-1.9, 3.1, 0, .05, 1.1, GREY, { seg: 5 }); p.ball(-1.9, 4.25, 0, .17, RED, { seg: 7 });
  };
  const cell = c => p => { p.cyl(0, 0, 0, .34, .54, c, { seg: 12, flat: 1 }); p.cyl(0, .54, 0, .2, .09, '#ffffff', { seg: 8, flat: 1 }); p.box(-.14, .1, .3, .09, .34, .08, '#ffffff', { flat: 1 }); };
  const rack = c => p => p.at(0, 0, 0, 0, () => { p.soft(0, 0, 0, 2.3, .4, 1.3, NAVY, { b: .12 }); p.box(0, .3, -.4, 2, 4, .12, '#dfeafc'); for (const s of [-1, 0, 1]) p.box(s * 1, .3, 0, .1, 4, .7, c); for (let i = 0; i <= 5; i++) p.box(0, .3 + i * .78, 0, 2.05, .08, .7, c); p.soft(0, 4.3, 0, 2.3, .3, 1.1, c, { b: .1 }); p.cyl(0, 4.55, 0, .3, .5, GREY, { seg: 10 }); }, 1.25);
  const locker = c => p => p.at(0, 0, -2.15, 0, q => { q.soft(0, 0, 0, 2.5, 3.1, 1.3, c, { b: .16 }); q.box(0, .3, .6, 1.95, 2.5, .1, CREAM); q.cyl(0, 1.75, .68, .62, .08, '#a9e6ff', { rx: PI / 2, seg: 18, flat: 1 }); q.ring(0, 1.75, .72, .62, .09, GOLD, { seg: 18 }); q.ball(.7, 1, .72, .11, GOLD, { seg: 7 }); for (let i = 0; i < 3; i++) q.ball(-.2 + i * .2, 1.6 + i * .16, .74, .06, '#ffffff', { seg: 5 }); });
  const soap = p => { p.soft(0, .55, 0, 1.15, .5, .75, '#ff9fd0', { b: .2 }); p.box(0, 1.03, 0, .55, .04, .3, '#ffd6ea'); for (const [x, y, z, r] of [[.5, 1.15, .2, .2], [-.42, 1.2, .1, .15], [.1, 1.35, -.1, .12]]) p.ball(x, y, z, r, '#eafaff', { seg: 8 }); };
  const slipper = p => { p.soft(0, 0, 0, .55, .14, 1.3, '#ff7aa2', { b: .06 }); for (const s of [-1, 1]) p.cyl(s * .12, .12, .15, .06, .5, GOLD, { seg: 6, rz: s * .6 }); };
  const ball3 = p => { p.ball(0, 0, 0, .55, '#ffffff', { seg: 14 }); for (let i = 0; i < 3; i++) p.ring(0, 0, 0, .54, .05, [RED, GOLD, BLUE][i], { ry: i * PI / 3, seg: 18 }); };
  const loaf = p => { p.ball(0, 0, 0, .75, '#d9914b', { seg: 12, sy: .42, sz: .45 }); for (let i = -1; i < 2; i++) p.box(i * .3, .24, 0, .08, .08, .4, '#f3cf94', { ry: .5 }); };
  const earth = (p, R) => { p.ball(0, 0, 0, R, '#3d9bea', { seg: 26 }); for (const [th, az, r] of [[1.1, .2, .42], [1.45, .55, .34], [.8, 1.1, .3], [1.75, -.7, .4], [1.2, -1.2, .3], [2, .3, .3], [1.05, 3.2, .45], [1.6, 3.8, .38]]) p.at(0, 0, 0, az, q => q.ball(0, cos(th) * R * .95, sin(th) * R * .95, r * R, '#6fce5b', { sy: .18, rx: th, seg: 10 })); p.ball(0, R * .93, 0, R * .4, '#ffffff', { sy: .25, seg: 12 }); };
  // sân đậu: sàn tím có vạch, lan can, đèn; vách cửa phía bắc; trạm nổi phía sau; cột ăng ten bên phải
  const MX = 10.6, MZ = -7.2, DZ = -8.3, DX = i => (i - 2) * 3.55, RY = i => 2.1 + i * .43;
  const deck = p => {
    p.soft(0, -.95, -.6, 27.6, .95, 18.6, '#5563a8', { b: .3, top: '#8d9be0' }); p.slab(0, -.6, 26.4, 17.4, '#aab6ee', .03); p.slab(0, .4, 20.5, 12.4, '#c9d2fb', .05); for (let i = 0; i < 9; i++) p.slab(-12 + i * 3, 7.6, 1.5, .5, i % 2 ? GOLD : NAVY, .07);
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.cyl(-9 + i * 3, .02, s > 0 ? 6.2 : -5.4, .1, .06, '#fff6c9', { seg: 8, flat: 1 });
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) { p.cyl(s * 13.4, 0, -4.4 + i * 2.9, .11, 1.1, CREAM, { seg: 7 }); p.ball(s * 13.4, 1.2, -4.4 + i * 2.9, .2, i % 2 ? GOLD : TEAL, { seg: 8 }); } p.box(s * 13.4, .72, 1.4, .1, .12, 11.6, CREAM); p.cyl(s * 8, -3, -.6, 1.7, 2.1, GREY, { seg: 14, r2: 1.2 }); p.cyl(s * 8, -4.4, -.6, .8, 1.5, '#5cd6ff', { seg: 12, r2: 1.5, flat: 1 }); }
    p.box(0, 0, DZ - .8, 20.6, 4.3, 1, '#e9ecfb'); p.box(0, 4.3, DZ - .8, 21, .35, 1.3, TEAL); for (let i = 0; i < 6; i++) p.cyl(-9.25 + i * 3.7, .2, DZ - .28, .09, 3.8, GREY, { seg: 6 });
  };
  const doorFrame = (n, lit) => p => { p.soft(0, 0, .02, 2.5, 3.1, .5, GOLD, { b: .2 }); p.box(0, .05, .12, 1.8, 2.65, .35, lit ? '#fff2b0' : '#3a4680', { flat: 1 }); p.sign(0, 3.2, .32, String(n), { w: 1.5, h: 1.05, bg: '#ffffff', board: false }); };
  const doorLeaf = p => { p.soft(0, .08, .34, 1.7, 2.6, .2, '#8fa2e8', { b: .08 }); p.cyl(0, 1.85, .46, .42, .06, '#cfeeff', { rx: PI / 2, seg: 14, flat: 1 }); p.ring(0, 1.85, .48, .42, .07, NAVY, { seg: 14 }); p.box(0, .75, .46, .8, .12, .1, NAVY); };
  const bridge = p => { for (let i = 0; i < 4; i++) { p.ring(0, 1.45, -1.5 + i * .75, 1.55, .2, i % 2 ? CREAM : '#ff9f43', { seg: 20 }); } p.box(0, .04, -.3, 2, .12, 2.6, '#7f8fe0'); for (const s of [-1, 1]) p.cyl(s * 1.15, 0, .5, .24, .2, INK, { rz: PI / 2, seg: 10 }); };
  const mast = p => { p.cyl(0, 0, 0, .8, .5, NAVY, { seg: 14 }); p.cyl(0, .4, 0, .24, 9, GREY, { seg: 9, r2: .16 }); p.cyl(0, 9.3, 0, .2, .7, CREAM, { seg: 16, r2: 1.25, rx: .5 }); p.ball(0, 10.2, .4, .2, RED, { seg: 8 }); for (const s of [-1, 1]) p.box(s * .5, .9, 0, 1, .12, .12, GREY, { rz: s * .7 }); };
  const coil = i => p => { p.ring(0, 0, 0, .78, .19, TRI[i % 3], { rx: PI / 2 + .12, seg: 20 }); for (let k = 0; k < 3; k++) p.ball(cos(k * 2.1 + i) * .8, .1, sin(k * 2.1 + i) * .8, .1, '#ffffff', { seg: 5, flat: 1 }); };

  async function steps(m, lv) {
    const B = C.blocks.beach, X = B.x, Z = B.z + 8, T3 = window.THREE, sc = C.scene, P = C.player, W = C.W, V = C.view, hero = C.hero.a.root, sib = C.pal.a.root, map = C.ui.map.style, toto = l => m.say(l, 'toto'), xet = l => m.say(l, 'xet'), snd = w => [...w].map(K.S);
    const ticker = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, busyBg = p => { p.catch(() => { }); return p; };
    const prop = (f, x, y, z, o) => m.prop(f, X + x, y, Z + z, { shadow: false, ...o }), glass = (R, o = .24, c = '#c9f1ff') => new T3.Mesh(new T3.SphereGeometry(R, 22, 14), new T3.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }));
    const both = a => { P.anim = a || 'idle'; C.pal.anim = a || null; }, stand = async (x, z) => { C.pal.spot = { x: X + x + 2.1, z: Z + z + .5 }; await m.walk(X + x, Z + z); };

    // ---- hai bé lên tàu, bay theo Xẹt hay trôi lơ lửng: đặt chỗ sau khi khung đã đặt
    const fly = { how: '', y: 0, cam: null, a: 0 }, q0 = new T3.Quaternion(), v0 = new T3.Vector3(), up = new T3.Vector3(0, 1, 0); let rk = null, star = null, space = false;
    ticker((t, dt) => {
      if (fly.how === 'ship' && rk) {
        const g = rk.g; g.updateMatrixWorld(); [[hero, 0], [sib, 1]].forEach(([r, i]) => { r.position.copy(g.localToWorld(v0.set(...SEAT[i]))); r.quaternion.copy(g.quaternion).multiply(q0.setFromAxisAngle(up, PI / 2)); });
        P.x = g.position.x; P.z = g.position.z; C.pal.x = P.x; C.pal.z = P.z; if (fly.cam) C.shot({ ...fly.cam, x: P.x, z: P.z, y: g.position.y + (fly.cam.dy || 2) });
      } else if (fly.how === 'float') { const up2 = k => fly.y * (1 + sin(t * 1.7 + k) * .16); hero.position.y += up2(0); sib.position.y += up2(2); hero.rotation.z = sin(t * 1.3) * .22 * Math.min(1, fly.y); sib.rotation.z = -sin(t * 1.5) * .25 * Math.min(1, fly.y); }
      else if (fly.how === 'tail' && star) [[hero, .3], [sib, .47]].forEach(([r, k]) => { const a = fly.a - k; r.position.set(X + cos(a) * 15, 5.6 + sin(a * 3) * 1.1, Z - 4 + sin(a) * 9.5); r.rotation.set(0, Math.atan2(-sin(a) * 15, cos(a) * 9.5), sin(t * 2 + k * 9) * .15); });
      if (space && fly.how !== 'ship') for (const o of [P, C.pal]) { o.x = Math.max(X - 12.2, Math.min(X + 12.2, o.x)); o.z = Math.max(Z - 6.9, Math.min(Z + 7.3, o.z)); }   // không bước ra khỏi sân đậu
    });
    const land = (x, z) => { fly.how = ''; fly.cam = null; for (const r of [hero, sib]) r.rotation.set(0, r.rotation.y, 0); both(); if (x != null) C.tp(X + x, Z + z); };
    // mũ kính hình bể cá, gắn vào đầu hai bé
    const hats = [], hat = r => { const g = new T3.Group(), p = new C.Paint(); p.ring(0, -.62, 0, .52, .11, '#ff9f43', { rx: PI / 2, seg: 18 }); p.ball(.5, .25, .62, .15, '#ff8a3d', { seg: 8, sz: .5, sy: .7 }); p.cone(.68, .25, .55, .1, .18, '#ff8a3d', { seg: 5, rz: PI / 2 + PI, sz: .4 }); p.ball(.44, .29, .71, .03, INK, { seg: 5 }); g.add(p.mesh(), glass(.86)); r.updateMatrixWorld(true); const h = new T3.Box3().setFromObject(r).max.y - r.position.y; g.position.y = Math.min(2.2, Math.max(1.2, h * .74)); r.add(g); hats.push([r, g]); };
    const unhat = () => hats.splice(0).forEach(([r, g]) => r.remove(g));

    // ---- đổi cảnh: cất thành phố sang lớp khác. Màu trời, đèn được giữ tối trong lúc vẽ; về nhà thì C.sky({}) trả đúng màu hiện tại
    const hid = [], away = [], before = sc.onBeforeRender;
    const city = on => {
      if (on) { if (!space) return; space = false; hid.splice(0).forEach(k => k.layers.set(0)); away.splice(0).forEach(f => f()); sc.onBeforeRender = before; C.sky({}); map.visibility = ''; return; }
      space = true; const keep = new Set([hero, sib, rk.g]); for (const c of sc.children) { if (c.isLight || keep.has(c) || (c.isInstancedMesh && [80, 26].includes(c.instanceMatrix.count))) continue; c.traverse(k => { if (k.layers.mask === 1) { k.layers.set(1); hid.push(k); } }); }
      for (const n of W.npcs) if (!n.hidden) { n.hidden = true; away.push(() => { n.hidden = false; }); } for (const c of [...(W.garage || []), ...(W.traffic || [])]) if (c.g && c.g.visible) { c.g.visible = false; away.push(() => { c.g.visible = true; }); }
      C.unshadow(rk.g); sc.onBeforeRender = () => { sc.background.set(NIGHT); sc.fog.color.set(NIGHT); sc.fog.near = 90; sc.fog.far = 400; const { sun, hemi } = C.lights; sun.color.set('#fff1d6'); sun.intensity = 1.9; hemi.color.set('#e6e6ff'); hemi.intensity = 2.2; }; map.visibility = 'hidden';
    };
    m.clean(() => { const was = space || fly.how; land(); unhat(); city(true); if (was) { P.v = C.pal.v = 0; C.tp(X, Z + 4); Object.assign(V, { x: X, y: 2, z: Z + 4, dist: 14 }); } });
    const veil = G.el('div'); veil.style.cssText = `position:absolute;inset:0;background:${NIGHT};opacity:0;transition:opacity .4s;pointer-events:none;z-index:24`; C.el.appendChild(veil); m.clean(() => veil.remove());
    const fade = async f => { veil.style.opacity = 1; await m.nap(460); await f(); await m.nap(120); veil.style.opacity = 0; await m.nap(300); };

    // ---- mở màn: Tô Tô gọi, cốc cốc cốc; Cá Voi nhảy từ biển lên
    m.freeze(true); const tv = K.call(m, X - 2.4, Z - 5); m.shot({ x: X, z: Z - 2, y: 2.8, yaw: 0, dist: 17, pitch: .24 }); await stand(.6, 1.4); P.yaw = PI;
    await tv.talk(L.call); tv.bug(true); await K.knock(m); tv.bug(false); await tv.talk(L.guess); await m.say(L.up); tv.remove(); G.sfx('pop');
    rk = prop(whale, -2, -4, -21, { sr: 3 }); C.shadow(rk.g, 3); m.clean(() => C.unshadow(rk.g)); const dome = glass(1); dome.scale.set(2, 1.75, 1.15); dome.position.set(.2, 3.5, 0); rk.g.add(dome);
    const fire = (() => { const p = new C.Paint(); p.cone(0, 0, 0, .62, 2.6, '#4fd8ff', { rz: PI / 2, seg: 10, flat: 1 }); p.cone(0, 0, 0, .36, 1.7, '#ffffff', { rz: PI / 2, seg: 8, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(-1.6 - i * .5, sin(i * 2) * .45, cos(i * 3) * .4, .3 - i * .02, i % 2 ? '#d8f6ff' : '#8fe6ff', { seg: 7, flat: 1 }); const g = p.mesh(); g.position.set(-3.9, 1.75, 0); g.visible = false; rk.g.add(g); return g; })(); ticker(t => { fire.scale.set(1 + sin(t * 37) * .2, 1, 1); });
    m.shot({ x: X, z: Z - 5, y: 3, yaw: 0, dist: 20, pitch: .34 }); await Promise.all([rk.move(X, 0, Z - 7.4, 1500, 9), m.tween(1500, u => { rk.g.rotation.z = sin(u * PI * 2) * .35; })]); rk.g.rotation.z = 0; G.sfx('pop');

    // ---- 1. nạp nhiên liệu: hai bình đỏ, xanh
    const f = one(FUEL[lv]), h = f[0], T = lv === 3 ? 2 * h : f[0] + f[1], st0 = lv === 3 ? [h - f[1], h - f[2]] : [f[0], 0], goal = lv === 3 ? [h, h] : [f[0], f[1]], now = [...st0], can = [[], []], undo = [], RX = [-7, 7];
    const racks = [RED, BLUE].map((c, s) => prop(rack(c), RX[s], 0, -6.6, { sr: 1.4 })), lab = [0, 1].map(s => m.label('<div class="CT-c item" style="font-size:44px;padding:0 14px"></div>', { x: X + RX[s], y: 7.6, z: Z - 6.6 }, { far: 300, ref: 22, min: .7, max: 1 })), aim = m.label(`<div class="CT-c item" style="font-size:52px;padding:0 18px;white-space:nowrap">🐳 ${T}</div>`, { x: X, y: 5.6, z: Z - 7.4 }, { far: 300, ref: 22, min: .8, max: 1 });
    const slot = (s, i) => [RX[s] + (i % 2 ? .62 : -.62), .5 + Math.floor(i / 2) * .975, -6.35];
    const show = () => { [0, 1].forEach(s => { while (can[s].length > now[s]) can[s].pop().remove(); while (can[s].length < now[s]) { const i = can[s].length, [x, y, z] = slot(s, i); can[s].push(prop(cell(['#f0392b', '#1677e0'][s]), x, y, z, { s: 1.25 })); } lab[s].el.firstChild.textContent = now[s]; }); rk.g.rotation.z = lv === 3 ? (now[0] - now[1]) * .035 : 0; };
    const pour = (s, k) => { if (now[s] + k > 10) return G.sfx('wrong'); now[s] += k; undo.push([s, k]); show(); can[s].slice(-k).forEach((r, i) => { r.g.position.y += 1.6 + i * .3; r.y0 = r.g.position.y; const [x, y, z] = slot(s, can[s].indexOf(r)); r.move(X + x, y, Z + z, 420).catch(() => { }); }); }, zero = () => { [now[0], now[1]] = st0; undo.length = 0; show(); };
    show(); const chip = (k, c) => `<span style="color:${c}">+${k}</span>`;
    await m.make({ key: `nhienlieu-${lv}-${T}-${st0.join('-')}`, skill: 'so.tach', label: lv === 3 ? `${T} chia đều hai bình` : `${T} là ${f[0]} và mấy`, shot: { x: 0, z: -2, y: 2.8, dist: 22, pitch: .44 },
      build: a => { const L1 = lv === 3 ? [[-8.2, 0, 1], [-4, 0, 2], [4, 1, 1], [8.2, 1, 2]] : lv === 2 ? [[-5.6, 1, 1], [0, 1, 2], [5.6, 1, 5]] : [[-5.6, 1, 1], [0, 1, 2], [5.6, 1, 3]]; L1.forEach(([x, s, k]) => a.pad(x, x ? 1.3 : -.5, chip(k, ['#e0382b', '#1c7fd6'][s]), () => pour(s, k), { color: ['#ffc2ba', '#b5dcff'][s], y: 2.1 })); a.pad(-10, 4.6, '↩️', () => { const u = undo.pop(); if (u) { now[u[0]] -= u[1]; show(); } }, { color: '#ffb98a' }); },
      okAt: [10, 4.6], check: () => (now[0] === goal[0] && now[1] === goal[1] ? true : { a: now[0], b: now[1] }), reset: zero, wrong: () => { zero(); pour(1, lv === 3 ? goal[1] - now[1] : goal[1] - 1); },
      solve: async fast => { zero(); for (const s of [0, 1]) for (let d = goal[s] - now[s]; d > 0;) { const k = lv === 2 && d >= 5 ? 5 : lv === 1 && d >= 3 ? 3 : d >= 2 ? 2 : 1; pour(s, k); d -= k; if (!fast) { G.sfx('pop'); await m.nap(800); } } },
      ask: lv === 3 ? [S.need(T), L.f2] : [S.need(T), S.has(f[0]), L.f1], explain: r => (lv === 3 && r.a !== r.b ? [L.fne, S.sum(r.a + r.b)] : [S.sum(r.a + r.b), r.a + r.b < T ? S.miss(T - r.a - r.b) : S.over(r.a + r.b - T)]), brief: lv === 3 ? S.dbl(h) : S.add(f[0], f[1]), after: [lv === 3 ? S.plus(h, h) : S.plus(f[0], f[1]), L.fOk] });
    m.freeze(true); lab.forEach(l => l.remove()); aim.remove(); for (const s of [0, 1]) can[s].forEach((r, i) => { m.nap(i * 70).then(() => r.move(X, 2, Z - 7.4, 420, 3)).then(() => r.remove()).catch(() => { }); }); await m.nap(1100); await m.tween(700, u => { rk.g.scale.set(1 + sin(u * PI) * .12, 1 + sin(u * PI) * .16, 1 + sin(u * PI) * .2); }); racks.forEach(r => r.remove()); G.sfx('star'); m.freeze(false);

    // ---- 2. sang Thủy Cung lấy mũ kính: tủ mở bằng một từ
    await m.ride('buggy', { say: L.car }); await m.go({ x: C.blocks.aqua.x + 9, z: C.blocks.aqua.z + 17.4 }, { icon: '🐠' }); m.unride();
    let told = false; const lk = one(LOCK[lv]), ws = lv === 3 ? [lk[3], lk[0], lk[4]] : G.shuffle([...lk]), key = ws[0], AQ = C.blocks.aqua, cols = ['#5cc8f2', '#ffb347', '#b48cff'];
    await m.choose({ key: `tumu-${lv}-${lv === 3 ? lk[0] + '-' : ''}${key}`, skill: 'ph.ghep', label: lv === 3 ? `Đổi một âm: ${lk[0]} thành ${key}` : `Nghe ba âm, tìm từ ${key}`, at: 'aqua', shot: { x: AQ.x, z: AQ.z + 6.6, y: 2.4, yaw: 0, dist: 19, pitch: .4 },
      options: ws.map((w, i) => ({ ok: w === key, w, y: 3.4, html: lv === 1 ? pic(w) : w, build: locker(cols[i]) })), ask: async () => { if (lv === 3) { await m.say(L.a3, 'naqua'); await toto(EN(lk[0])); await m.say(S.swap(lk[1]), 'naqua'); await toto(K.S(lk[2])); await m.say(L.a2, 'naqua'); } else { await m.say(L.a1, 'naqua'); await toto(snd(key)); } },
      explain: async o => { await m.say(L.this, 'naqua'); await toto(EN(o.w)); if (lv === 3) { await m.say(S.swap(lk[1]), 'naqua'); await toto(K.S(lk[2])); } else await toto(snd(key)); }, brief: async () => { told = true; await m.say(L.need, 'naqua'); await toto(EN(key)); },
      after: async () => { if (!told) await toto(EN(key)); G.sfx('star'); const hs = [0, 1].map(i => { const r = m.prop(p => { p.ring(0, .2, 0, .5, .11, '#ff9f43', { rx: PI / 2, seg: 16 }); }, P.x + (i ? .7 : -.7), 1.2, P.z - 2, { shadow: false }); const b = glass(.8, .4); b.position.y = .8; r.g.add(b); return r; }); await Promise.all(hs.map((r, i) => r.move(i ? C.pal.x : P.x, 1.6, i ? C.pal.z : P.z, 800, 2.4))); hs.forEach(r => r.remove()); hat(hero); hat(sib); G.sfx('pop'); await m.say(L.bowl, 'naqua'); } });
    await m.ride('buggy', { say: L.back }); await m.go({ x: X + 9, z: Z + 9.4 }, { icon: '🐳' }); m.unride(); await m.go({ x: X, z: Z - 3 }, { r: 2.8, icon: '🐳' });

    // ---- bay lên
    m.freeze(true); C.noCar = true; G.sfx('pop'); both('sit'); fly.how = 'ship'; fly.cam = { yaw: .45, dist: 15, pitch: .16, dy: 2.6 }; await m.nap(900); await m.say(L.go); fire.visible = true; G.sfx('win');
    const puff = prop(p => { for (let i = 0; i < 12; i++) p.ball(-4 - (i % 4) * .7, .5 + (i % 3) * .4, cos(i * 2) * 1.6, .7 + (i % 3) * .2, i % 2 ? '#ffffff' : '#d8f6ff', { seg: 7, flat: 1 }); }, 0, 0, -7.4); m.tween(2600, u => { puff.g.scale.set(1 + u * 1.5, 1 + u, 1 + u * 1.6); puff.g.position.y = .14 - u * u * 6; }).then(() => puff.remove()).catch(() => { });
    busyBg(m.tween(1100, u => { rk.g.rotation.z = u * .6; })); busyBg(m.tween(3300, u => { if (fly.cam) fly.cam.dy = 2.6 + sin(u * PI) * 7; })); await rk.move(X + 24, 44, Z - 7.4, 3300);

    // ---- ngoài không gian: dép, bóng, bánh mì trôi lơ lửng quanh tàu
    const sky = [], put = r => { sky.push(r); return r; }, stars = () => { const g = put(prop(() => { }, 0, 0, 0)).g; for (const [n, size, col] of [[650, 2.2, '#fff6d0'], [130, 4, '#bfe3ff']]) { const a = []; for (let i = 0; i < n; i++) { const t = i * 2.39996 + size, y = -.95 + 1.9 * (i + .5) / n, r = Math.sqrt(1 - y * y), R = 200 + (i * 37) % 60; a.push(cos(t) * r * R, y * R, sin(t) * r * R); } const geo = new T3.BufferGeometry(); geo.setAttribute('position', new T3.Float32BufferAttribute(a, 3)); g.add(new T3.Points(geo, new T3.PointsMaterial({ color: col, size, sizeAttenuation: false, fog: false }))); } };
    const drift = (b, x, y, z, k) => { const r = put(prop(b, x, y, z)); ticker(t => { if (!r.g.parent) return; r.g.position.set(X + x + sin(t * .5 + k) * .9, y + sin(t * .9 + k * 2) * .6, Z + z + cos(t * .4 + k) * .5); r.g.rotation.set(t * .5 + k, t * .35, sin(t * .6 + k)); }); return r; };
    let glb = null; const junk = [];
    await fade(async () => {
      city(false); stars(); rk.g.rotation.z = .08; rk.x = X - 9; rk.z = Z - 7.4; rk.y0 = 50; rk.g.position.set(X - 9, 50, Z - 7.4); glb = put(prop(p => earth(p, 15), -26, 30, -62)); ticker(t => { if (glb.g.parent) glb.g.rotation.y = t * .06; });
      junk.push(drift(slipper, -3.5, 55.4, -4.6, 1), drift(slipper, 1.5, 51.2, -3.6, 3), drift(ball3, -8, 56.6, -8, 2), drift(loaf, 3.6, 54.4, -7, 4)); fly.cam = { yaw: .35, dist: 15.5, pitch: .1, dy: 2.8 }; Object.assign(V, { x: X - 9, z: Z - 7.4, y: 52.8, dist: 15.5, pitch: .1, yaw: .35 });
    });
    await Promise.all([rk.move(X + 5, 51, Z - 7.4, 6200), (async () => { await m.say(L.float); await m.say(L.shoe); })()]);

    // ---- lên sân đậu của trạm Sao Mai
    const dq = one(DOOR[lv]), sum = lv === 3 ? 0 : dq[0] + dq[1], side = Math.random() < .5, off = 1 + Math.floor(Math.random() * 3), nums = lv === 3 ? rng(dq, dq + 4) : rng(sum - off, sum - off + 4), ans = lv === 3 ? dq + (side ? 3 : 1) : sum;
    const clue = lv === 3 ? (side ? [S.gt(dq + 1), S.lt(dq + 4), S.ne(dq + 2)] : [S.gt(dq), S.lt(dq + 3), S.ne(dq + 2)]) : [S.door(...dq)], chalk = lv === 3 ? (side ? `&gt;${dq + 1} &nbsp; &lt;${dq + 4} &nbsp; <s>${dq + 2}</s>` : `&gt;${dq} &nbsp; &lt;${dq + 3} &nbsp; <s>${dq + 2}</s>`) : `${dq[0]} + ${dq[1]} = ?`;
    const tl = one(TAIL[lv]), rest = tl[0] - tl[1] - (tl[2] || 0), coils = [], leaf = []; let cur = 2, br = null, boss = null;
    await fade(async () => {
      junk.forEach(r => r.remove()); glb.g.position.set(X - 34, -10, Z - 70); put(prop(deck, 0, 0, 0)); put(prop(p => K.station(p), 0, 2.6, -15.4, { s: 1.75 })); put(prop(mast, MX, 0, MZ)); for (let i = 0; i < tl[0]; i++) coils.push(put(prop(coil(i), MX, RY(i), MZ)));
      nums.forEach((n, i) => { put(prop(doorFrame(n, 1), DX(i), 0, DZ)); leaf.push(put(prop(doorLeaf, DX(i), 0, DZ))); }); br = put(prop(bridge, DX(2), 0, DZ + 2.4)); for (const [b, x, y, z, k] of [[loaf, -15, 6, -10, 1], [ball3, 15.5, 7, 0, 2], [slipper, -16, 3, 6, 5]]) drift(b, x, y, z, k);
      rk.x = X - 30; rk.z = Z + 2; rk.y0 = 9; rk.g.position.set(X - 30, 9, Z + 2); rk.g.rotation.z = -.1; fly.cam = null; m.shot({ x: X - 5, z: Z - 2, y: 3.4, yaw: .12, dist: 30, pitch: .22 }); Object.assign(V, { x: X - 9, z: Z - 2, y: 5, dist: 30, pitch: .22, yaw: .12 });
    });
    await rk.move(X - 18.2, .2, Z + 2, 2600); rk.g.rotation.z = 0; fire.visible = false; G.sfx('pop'); land(-9.6, 3); await stand(0, 2.6); await m.say(L.mag);

    // ---- 3. đẩy cầu tới đúng cửa
    const sumL = m.label(`<div class="CT-c item" style="font-size:58px;padding:2px 26px;white-space:nowrap"><span>${chalk}</span></div>`, { x: X, y: 5.4, z: Z + DZ }, { far: 300, ref: 26, min: .85, max: 1.1 }), roll = i => { cur = i; br.move(X + DX(i), 0, Z + DZ + 2.4, 520).catch(() => { }); }; let hit = false;
    told = false; m.freeze(false); await m.make({ key: `cua-${lv}-${lv === 3 ? nums[0] + '-' + ans : dq.join('-')}`, skill: lv === 3 ? 'so.sosanh' : 'toan.cong', label: lv === 3 ? `Tìm cửa số ${ans} từ ba gợi ý` : `Cửa số ${dq[0]} + ${dq[1]}`, at: { x: X, z: Z }, shot: { x: 0, z: -2.6, y: 2.6, dist: 22, pitch: .42 },
      build: a => { nums.forEach((n, i) => a.pad(DX(i), -1.9, String(n), () => { hit = true; roll(i); }, { r: 1.25, y: .5, pad: false, build: p => { p.cyl(0, 0, 0, 1.3, .1, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.15, .12, '#8fd3ff', { seg: 24, flat: 1 }); } })); }, okAt: [10, 4.6],
      check: () => (!hit ? 'none' : nums[cur] === ans ? true : nums[cur]), reset: () => { hit = false; roll(2); }, wrong: () => { hit = true; roll(nums.indexOf(ans) ? nums.indexOf(ans) - 1 : 1); }, solve: async fast => { hit = true; roll(nums.indexOf(ans)); if (!fast) await m.nap(900); },
      ask: () => toto([L.dq, ...clue, L.d1]), explain: r => (r === 'none' ? toto(L.dn) : toto([S.mine(r), lv === 3 ? clue[side ? (r <= dq + 1 ? 0 : r >= dq + 4 ? 1 : 2) : r <= dq ? 0 : r >= dq + 3 ? 1 : 2] : S.add(...dq)])), brief: () => { told = lv === 3; return toto(lv === 3 ? S.only(ans) : S.add(...dq)); }, after: () => (told ? null : m.say(lv === 3 ? S.only(ans) : S.plus(...dq))) });
    m.freeze(true); sumL.remove(); const di = nums.indexOf(ans); roll(di); m.shot({ x: X + DX(di) * .6, z: Z - 3, y: 2.6, yaw: 0, dist: 15, pitch: .26 }); await stand(DX(di) * .6 - 2.4, 1.2); P.yaw = PI; G.sfx('star'); leaf[di].move(X + DX(di), 0, Z + DZ - 1, 500).catch(() => { }); await m.tween(450, u => { leaf[di].g.scale.y = Math.max(.01, 1 - u); }); leaf[di].remove(); boss = K.actor(m, K.TOTO, X + DX(di), 0, Z + DZ + .3, { s: 1.15 }); put(boss); const bub = glass(.95, .2); bub.position.y = 2.1; boss.g.add(bub);
    boss.anim = 'walk'; await Promise.all([boss.move(X + 4, 0, Z - 1.4, 1500), br.move(X + DX(di < 3 ? 4 : 0), 0, Z + DZ + 2.4, 1000)]); boss.anim = 'cheer'; await toto(L.dOk); boss.anim = 'idle';
    const talk = async l => { boss.anim = 'talk'; try { await toto(l); } finally { boss.anim = 'idle'; } };

    // ---- 4. cốc cốc cốc: xếp ba âm thành fun
    const BRD = [-5.2, 4.5, DZ - .8, { s: 1.25 }]; br.remove(); let brd = put(prop(p => K.board(p, 0), ...BRD)); m.shot({ x: X, z: Z - 3, y: 3, yaw: 0, dist: 18, pitch: .24 }); await K.knock(m); await talk(L.k1); await boss.move(X + 11.9, 0, Z - 2.6, 900);
    const extra = lv === 1 ? [] : lv === 2 ? [one(['a', 's', 'm'])] : one([['a', 's'], ['i', 'v'], ['o', 'm'], ['a', 'v']]), CODE = K.CODE; let e1 = false, e2 = false; told = false; m.freeze(false);
    await m.order({ key: `fun-${lv}-${extra.join('')}`, skill: 'ph.xep', label: 'Ghép ba âm f, u, n thành fun', at: { x: X, z: Z }, gap: lv === 3 ? 4.4 : 5, shot: { x: X, z: Z - 1.6, y: 3, dist: 21, pitch: .38 }, items: [...CODE.map((c, i) => ({ html: c, c, pos: i })), ...extra.map(c => ({ html: c, c }))],
      ask: async () => { await toto(L.o1); await xet(snd('fun')); await toto(L.o2); }, explain: async o => { if (!e1) await toto(L.o3); e1 = true; await toto(K.S(o.c)); }, brief: async (o, i) => { told = true; if (!e2) await toto(L.o4); e2 = true; await xet(K.S(CODE[i])); },
      placed: async (o, i) => { brd.remove(); brd = put(prop(p => K.board(p, i + 1), ...BRD)); G.sfx('star'); if (!told) await toto(K.S(o.c)); told = false; }, after: async () => { await toto([EN('fun'), L.fun]); } });

    // Xẹt ló ra: đuôi kéo tới cột ăng ten
    m.freeze(true); const XP = [6.2, 5, -5.4], link = p => { for (let i = 0; i < 11; i++) { const u = i / 10, x = .6 + u * (MX - XP[0] - .6), y = 1.4 + u * 2 + sin(u * PI) * .9, z = -.7 - u * 1; for (let k = 0; k < 3; k++) p.ball(x, y + (k - 1) * .26, z, .3 - u * .06, TRI[k], { seg: 7 }); } };
    star = put(prop(p => { K.xet(p, { tail: false }); link(p); }, 6.2, -6, -14)); m.shot({ x: X + 3.6, z: Z - 4, y: 3.6, yaw: 0, dist: 18, pitch: .12 }); await stand(-1, -1); P.yaw = PI * .75; await K.knock(m); await star.move(X + XP[0], XP[1], Z + XP[2], 1100, 3); G.sfx('win'); const bob = ticker(t => { star.g.rotation.z = sin(t * 2.4) * .07; });
    await xet(L.x1); await boss.move(X + 4, 0, Z - 1.4, 700); await talk(L.x2); await xet(L.x3);

    // ---- 5. (mức 2, 3) Xẹt thích trò gì?
    if (lv > 1) {
      const lk3 = one(LIKE), want = lv === 3 ? lk3[0] : one(GAMES), card = m.label(`<div class="CT-c item" style="font-size:66px;padding:2px 26px">${lv === 3 ? `⭐ ${lk3[1]}` : want}</div>`, { x: X + 5.6, y: 7.6, z: Z - 5.4 }, { cls: 'pt', far: 300, ref: 24, min: .85, max: 1.1 }); await boss.move(X + 11.9, 0, Z - 2.6, 600); m.freeze(false);
      await m.choose({ key: `trochoi-${lv}-${want}`, skill: lv === 3 ? 'ph.dau' : 'ph.xep', label: lv === 3 ? `Từ có âm ${POS[lk3[2]]} giống ${lk3[1]}: ${want}` : `Đọc chữ ${want}, tìm hình`, at: { x: X, z: Z }, gap: 6, shot: { x: X, z: Z - 1.6, y: 3.2, yaw: 0, dist: 21, pitch: .36 }, options: GAMES.map(w => ({ ok: w === want, w, y: 1.7, html: pic(w) })),
        ask: () => xet(lv === 3 ? [S.like(lk3[2]), EN(lk3[1]), L.g2] : L.g1), explain: o => xet([L.g3, EN(o.w)]), brief: () => { told = lv === 3; return xet(lv === 3 ? [S.same(lk3[2]), EN(want), EN(lk3[1])] : snd(want)); }, after: () => (told ? null : xet(EN(want))) });
      card.remove(); told = false; m.freeze(true);
    }

    // ---- 6. gỡ đuôi khỏi ăng ten: phép trừ
    m.shot({ x: X + 6, z: Z - 4, y: 4.4, yaw: 0, dist: 17, pitch: .14 }); await Promise.all([stand(3, -2.4), boss.move(X + 7.3, 0, Z - 3.6, 800)]); C.pal.spot = { x: X + .6, z: Z - 1.8 }; await toto(S.wrap(tl[0]));
    const pull = async k => { for (let i = 0; i < k; i++) { const r = coils.pop(); G.sfx('pop'); r.move(X + MX + (i % 2 ? 3 : -3), RY(coils.length) + 2, Z + MZ + 5, 600, 1.5).then(() => r.remove()).catch(() => { }); await m.nap(230); } };
    const said = lv === 3 ? [S.offT(tl[1]), S.offX(tl[2])] : [S.off(tl[1])]; for (let i = 0; i < said.length; i++) { both('cheer'); boss.anim = 'cheer'; await Promise.all([toto(said[i]), pull(tl[1 + i])]); } both(); boss.anim = 'idle'; let foam = null;
    if (lv > 1) { foam = put(prop(p => { for (let i = 0; i < 46; i++) p.ball(cos(i * 2.4) * (.75 + (i % 4) * .2), .9 + i * .165, sin(i * 2.4) * (.75 + (i % 3) * .2), .5 + (i % 3) * .14, i % 5 ? '#f4fbff' : '#d5eeff', { seg: 8 }); }, MX, 0, MZ)); foam.g.scale.y = .01; await Promise.all([m.tween(700, u => { foam.g.scale.y = Math.max(.01, u); }), talk(L.t1)]); }
    boss.move(X + 11, 0, Z - 3.6, 500).catch(() => { }); m.freeze(false);
    await m.count({ key: `duoi-${tl.join('-')}`, skill: 'toan.tru', label: `Còn mấy vòng: ${tl.join(' trừ ')}`, at: { x: X, z: Z }, n: rest, spread: rest + 3, item: { icon: '🧼', build: soap }, ask: again => { const l = again && !told ? [S.wrap(tl[0]), ...said, L.t2, L.t3] : told ? L.t3 : [L.t2, L.t3]; told = false; return toto(l); },
      explain: g => { told = true; return toto([S.took(g), S.sub(tl[0], tl[1]), ...(tl[2] ? [S.sub(tl[0] - tl[1], tl[2])] : [])]); }, brief: () => { told = true; return toto(tl[2] ? S.sub(tl[0] - tl[1], tl[2]) : S.sub(tl[0], tl[1])); }, after: () => m.say(tl[2] ? S.know(tl[0] - tl[1], tl[2]) : S.know(tl[0], tl[1])) });
    m.freeze(true); m.shot({ x: X + 6, z: Z - 4, y: 4.6, yaw: 0, dist: 17, pitch: .14 }); await stand(4.6, -1); P.yaw = PI * .8; if (foam) foam.remove();
    for (let i = coils.length; i--;) { const s = prop(soap, 4.6, 2, -1); s.move(X + MX, RY(i) - .5, Z + MZ, 260, 1.5).then(() => s.remove()).catch(() => { }); await m.nap(180); await pull(1); }
    bob(); star.remove(); star = put(prop(p => K.xet(p), ...XP)); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); busyBg(m.tween(1500, u => { star.g.rotation.y = u * PI * 4; star.g.position.y = XP[1] + .14 + sin(u * PI) * 3; })); await xet(L.tOk);
    await talk([L.w1, EN('fun')]); await talk([L.w2, L.w3]);

    // ---- 7. chơi với Xẹt: đuổi nhau, trôi lơ lửng, bay một vòng quanh trạm, ôm
    const fl = (x, y, z, ms, arc) => { const a = Math.atan2(X + x - star.x, Z + z - star.z); star.g.rotation.y = a; return star.move(X + x, y, Z + z, ms, arc); };
    brd.remove(); await xet(EN('run')); m.freeze(false); m.shot({ x: X, z: Z - 1, y: 2.4, yaw: 0, dist: 21, pitch: .4 }); let first = true; for (const [x, z] of [[-7.5, -1.5], [6.8, 4], [-2, 5.4]]) { await fl(x, .9, z, 650, 2); await m.go({ x: X + x, z: Z + z }, { r: 2.6, icon: '⭐', say: first ? L.p1 : null }); first = false; G.sfx('star'); }
    m.freeze(true); await stand(-2.6, 1); await fl(1.2, 1, -1.6, 600, 1); star.g.rotation.y = 0; await xet(EN('hop')); m.shot({ x: X, z: Z - 1, y: 4, yaw: 0, dist: 18, pitch: .2 }); fly.how = 'float'; both('cheer'); busyBg(boss.move(X + 4.4, 4.2, Z - 1.5, 2600)); boss.anim = 'cheer';
    await Promise.all([toto(L.p2), (async () => { for (let i = 0; i < 2; i++) { G.sfx('pop'); await m.tween(1100, u => { fly.y = sin(u * PI) * 2.6; star.g.position.y = 1.1 + sin(u * PI) * 2.4; }); } await m.tween(900, u => { fly.y = u * 4; star.g.position.y = 1.1 + u * 3.5; }); await m.nap(900); })()]);
    m.shot({ x: X, z: Z - 4, y: 4.4, yaw: 0, dist: 32, pitch: .16 }); fly.a = PI * .45; fly.how = 'tail'; both('sit'); G.sfx('star'); await m.tween(6000, u => { const a = (fly.a = PI * .45 + u * PI * 2.1); star.g.position.set(X + cos(a) * 15, 4.8 + sin(a * 3) * 1.1, Z - 4 + sin(a) * 9.5); star.g.rotation.y = Math.atan2(-sin(a) * 15, cos(a) * 9.5); });
    star.x = star.g.position.x; star.z = star.g.position.z; star.y0 = star.g.position.y; land(-2.6, 2.4); await boss.move(X + 1.2, 0, Z - .4, 500); m.shot({ x: X, z: Z - .4, y: 2.2, yaw: 0, dist: 12, pitch: .2 }); await fl(2.5, .3, 0, 800, 1); star.g.rotation.y = -1; await xet(EN('hug'));
    for (let i = 0; i < 9; i++) put(prop(p => p.ball(0, 0, 0, .13, TRI[i % 3], { seg: 6, flat: 1 }), 1.2 + cos(i * 1.9) * .62, .8 + (i % 4) * .45, -.4 + Math.abs(sin(i * 1.9)) * .62)); G.sfx('pop'); boss.anim = 'cheer'; both('cheer'); await fl(3.8, .6, -.8, 500, 1); star.g.rotation.y = -.3; await talk([L.p3, L.bye]);

    // ---- về nhà: đáp xuống biển ngoài bãi
    await fade(async () => { both('sit'); fly.how = 'ship'; sky.forEach(r => r.remove()); star = null; city(true); unhat(); rk.x = X - 6; rk.z = Z - 21.4; rk.y0 = 24; rk.g.position.set(X - 6, 24, Z - 21.4); rk.g.rotation.z = -.35; fire.visible = true; fly.cam = { yaw: PI - .25, dist: 15, pitch: .48, dy: 2 }; Object.assign(V, { x: X - 6, z: Z - 21.4, y: 24, dist: 15, pitch: .48, yaw: PI - .25 }); });
    await rk.move(X + 12, .1, Z - 21.4, 3000); rk.g.rotation.z = 0; fire.visible = false; G.sfx('pop'); const spl = prop(p => { for (let i = 0; i < 16; i++) { const a = i * PI / 8; p.cone(cos(a) * 3.8, 0, sin(a) * 1.9, .5, .9 + (i % 3) * .3, i % 2 ? '#ffffff' : '#a9e6fb', { seg: 6, rz: -cos(a) * .4, flat: 1 }); p.ball(cos(a) * 4.3, 1.1 + (i % 4) * .4, sin(a) * 2.3, .28, '#d8f5ff', { seg: 6, flat: 1 }); } }, 12, 0, -21.4); busyBg(m.tween(1300, u => { spl.g.scale.set(1 + u * .3, Math.max(.01, sin(u * PI) * 1.5), 1 + u * .3); }).then(() => spl.remove()));
    await Promise.all([m.say(L.sea), m.tween(1600, u => { rk.g.position.y = .24 + sin(u * PI * 3) * .3 * (1 - u); })]);

    // ---- Xẹt vẽ vệt sáng ba màu ngang trời, có một vòng lộn; vệt ở lại trên trời thêm hai phút
    const d = Math.SQRT1_2, pt = (l, y, f2 = 62) => new T3.Vector3(X + (f2 + l) * d, y, Z + (f2 - l) * d), way = new T3.CatmullRomCurve3([pt(-52, 9, 46), pt(-34, 21), pt(-12, 21), pt(10, 24), pt(15, 31), pt(4, 36), pt(-8, 31), pt(-3, 24), pt(20, 20), pt(40, 25), pt(62, 40, 70)]), trail = new T3.Group(), tubes = TRI.map((c, i) => { const g = new T3.TubeGeometry(way, 150, .62, 5, false), k = new T3.Mesh(g, new T3.MeshBasicMaterial({ color: ['#43cfff', '#a878ff', '#ffc933'][i], transparent: true, opacity: .92, fog: false })); k.position.y = (1 - i) * 1.15; g.setDrawRange(0, 0); k.frustumCulled = false; trail.add(k); return k; });
    sc.add(trail); let stay = false; const gone = () => { sc.remove(trail); tubes.forEach(k => { k.geometry.dispose(); k.material.dispose(); }); }; m.clean(() => { if (!stay) gone(); });
    rk.x = X + 12; rk.z = Z - 21.4; land(1.2, 5.4); C.pal.spot = { x: X + 3.6, z: Z + 4 }; P.yaw = PI / 4; const na = m.npc('nbeach'); if (na) na.anim = 'cheer'; m.shot({ x: X + 2, z: Z + 5, y: 7.4, yaw: -PI * .75, dist: 21, pitch: .03 }); await m.nap(700);
    star = m.prop(p => K.xet(p), X, -30, Z, { s: 3.4, shadow: false }); const draw = m.tween(6500, u => { const v = way.getPointAt(u), w = way.getTangentAt(u); star.g.position.set(v.x, v.y - 2.6, v.z); star.g.rotation.y = Math.atan2(w.x, w.z) * .55 - PI * .33; const n = Math.floor(u * 150) * 30; tubes.forEach(k => k.geometry.setDrawRange(0, n)); }); G.sfx('win'); both('cheer'); await Promise.all([draw, m.say(L.sky)]); G.burst(innerWidth / 2, innerHeight * .3);
    stay = true; const t1 = C.now, fadeOut = t => { const u = t - t1 - 120; if (u > 0) tubes.forEach(k => { k.material.opacity = Math.max(0, .92 - u / 6); }); if (u > 6 || !C.on) { W.ticks.delete(fadeOut); gone(); } }; W.ticks.add(fadeOut); both(); if (na) na.anim = 'idle';
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.flat().forEach(x => o.add(x)), sums = (T, lo) => rng(lo, 20).forEach(s => { add(S.sum(s)); });
    for (const lv of [1, 2]) for (const [a, b] of FUEL[lv]) add(S.need(a + b), S.has(a), S.add(a, b), S.plus(a, b)); for (const [h] of FUEL[3]) add(S.need(2 * h), S.dbl(h), S.plus(h, h)); sums(0, 3); add(rng(1, 17).flatMap(d => [S.miss(d), S.over(d)]));
    for (const lv of [1, 2]) for (const [a, b] of DOOR[lv]) add(S.door(a, b), S.add(a, b), S.plus(a, b), rng(a + b - 3, a + b + 3).map(S.mine)); for (const n of DOOR[3]) add(S.gt(n), S.gt(n + 1), S.lt(n + 3), S.lt(n + 4), S.ne(n + 2), S.only(n + 1), S.only(n + 3), rng(n, n + 4).map(S.mine));
    for (const lv of [1, 2, 3]) for (const [a, b, c] of TAIL[lv]) { add(S.wrap(a), S.sub(a, b)); add(rng(1, a - b - (c || 0) + 3).map(S.took)); if (c) add(S.offT(b), S.offX(c), S.sub(a - b, c), S.know(a - b, c)); else add(S.off(b), S.know(a, b)); }
    add([0, 1, 2].flatMap(i => [S.swap(i), S.like(i), S.same(i)])); add(K.enLines([...new Set(['fun', ...GAMES, ...LOCK[1].flat(), ...LOCK[2].flat(), ...LOCK[3].flatMap(l => [l[0], l[3], l[4]])])]), [...'fuasnmivotpg'].map(K.S)); return [...o];
  };

  C.mission({ id: 'tramvutru4', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Ai gõ cửa trạm Sao Mai?', icon: '🚀', giver: 'nbeach', after: 'tramvutru3', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, bãi biển hôm nay là sân phóng tàu!`, 'Con làm phi công bay lên trạm Sao Mai nhé?'], end: h => `Cảm ơn phi công ${h}! Cốc cốc cốc, hoá ra là có bạn rủ chơi vui.`, steps, lines });
})();


// Nhiệm vụ "Bác sĩ cây và cái mầm biết chạy": chọn hạt thật, tưới đúng lượng, đoán cây lớn từng bước, chữa cây ốm, làm thí nghiệm, rồi gặp Chuột Chũi dưới cái mầm
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- câu nói
  const S = {
    tuoi: n => `Con tưới đúng ${N[n]} gáo nước nhé.`, daTuoi: n => n ? `Con tưới ${N[n]} gáo.` : 'Con chưa tưới gáo nào.', can: n => `Hạt này cần ${N[n]} gáo nước.`,
    hd: n => `Hạt to cần ${N[n]} gáo nước.`, xr: n => `Xương rồng chỉ cần ${N[n]} gáo nước.`, hon: d => `Hạt to cần nhiều hơn xương rồng ${N[d]} gáo.`, honVi: (a, d) => `${cap(N[a])} thêm ${N[d]} là ${N[a + d]}.`,
    hdCo: n => n ? `Hạt to đang có ${N[n]} gáo.` : 'Hạt to chưa có gáo nào.', xrCo: n => n ? `Xương rồng đang có ${N[n]} gáo.` : 'Xương rồng chưa có gáo nào.',
    day: k => `Đây là lúc ${GD[k].ten}.`, toi: k => `Bây giờ tới lúc ${GD[k].ten}.`,
    homQua: a => `Hôm qua cây cao bằng ${N[a]} khúc tre.`, them: b => `Hôm nay cây cao thêm ${N[b]} khúc nữa.`, cao: t => `Cây cao bằng ${N[t]} khúc tre.`, coc: a => `Cái cọc mới có ${N[a]} khúc.`,
    lay: g => `Con lấy ${N[g]} khúc tre.`, vi: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`,
  };
  const T = {
    viec: 'Con sẽ gieo hạt, tưới nước và chữa cây ốm.', tat: 'Bác trồng tất, trồng cả kẹo, mà chẳng mọc ra cây nào!',
    hat: 'Chỉ có hạt mới mọc thành cây. Con nhặt hết hạt nhé.', hat3: 'Có những thứ giấu hạt ở bên trong. Con nhặt hết nhé.', tim: 'Mình tìm thứ khác nhé.',
    la: 'Còn hạt này to ơi là to! Chẳng biết của ai đánh rơi.', gieo: 'Mình gieo xuống đất xem nó mọc ra gì nhé.',
    o: 'Rồi con cất cái ô đi cho có nắng.', oCon: 'Cái ô vẫn đang che mất nắng.', oDu: 'Nước đủ rồi, con cất cái ô đi nhé.', nhieu: 'Nhiều nước quá thì rễ bị hỏng.', it: 'Ít nước quá thì cây bị khát.', hai: 'Mỗi loại cây cần lượng nước khác nhau.',
    nay: 'Con nhìn kìa, hạt nảy mầm rồi!', doan: 'Cây lớn lên thế nào? Con đi từ lúc đầu đến lúc cuối nhé.', som: 'Vẫn còn một lúc sớm hơn.',
    chay: 'Ơ, thêm một cái mầm nữa? Trời ơi, nó biết chạy!', xe: 'Con lên xe đuổi theo cái mầm nhé!', mat: 'Nó chui tọt xuống đất mất rồi!',
    ba: 'Con là bác sĩ cây à? Cây của bà ốm rồi, giúp bà nhé!',
    kham: 'Con xem từng cây, rồi mang tới thứ cây cần.', kHai: 'Cây khát thì tới giọt nước. Thiếu nắng thì tới mặt trời.', kKhoe: 'Cây khoẻ thì tới trái tim.', kThua: 'Cây thừa nước thì tới cái chậu đổ nước.',
    c_dry: 'Đất khô nứt. Lá rủ xuống.', c_dark: 'Cây đứng trong góc tối. Lá vàng nhạt.', c_ok: 'Đất hơi ẩm. Lá xanh và đứng thẳng.', c3_dry: 'Lá cây này rủ xuống. Con nhìn đất nhé.', c3_dark: 'Lá cây này vàng nhạt. Vì sao nhỉ?',
    d_dry: 'Đất khô nứt, nên cây đang khát nước.', d_dark: 'Chỗ này tối quá, nên cây cần nắng.', d_ok: 'Lá xanh, đất ẩm. Cây này khoẻ rồi.', d_flood: 'Nước ngập cả đất, nên cây thừa nước.',
    coNang: 'Cây này đã có nắng rồi.', datAm: 'Đất của cây này vẫn còn ẩm.', chuaKhoe: 'Lá thế này là cây chưa khoẻ đâu.', dayNuoc: 'Chậu này đã đầy nước rồi.', khongThua: 'Cây này không bị thừa nước.',
    khamOk: 'Cây nào cũng tươi lại rồi. Bác sĩ cây giỏi quá!',
    dat: 'Bà có một cây mới, nó rất cần nắng.', datB: 'Con đặt chậu cây ở đâu?', tu: 'Trong tủ kín thì tối lắm.', giuong: 'Dưới gầm giường thì tối lắm.', datOk: 'Đúng rồi! Ở cửa sổ có nắng chiếu vào.', datW: 'Cây cần chỗ có nắng chiếu vào.',
    uong: 'Cây mới của bà đang khát nước.', uongB: 'Con cho cây uống gì?', ngot: 'Nước ngọt làm rễ cây bị hỏng.', sua: 'Sữa là để con uống, không phải cho cây.', uongOk: 'Đúng rồi! Cây chỉ thích nước sạch.', uongW: 'Con tìm thứ trong veo, không có vị gì.',
    dd_all: 'Ba cây giống nhau. Chậu nào sẽ lớn khoẻ nhất?', dd_water: 'Ba cây giống nhau. Chậu nào sẽ bị khô vì khát?', dd_sun: 'Ba cây giống nhau. Chậu nào sẽ yếu vì thiếu nắng?', x_all: 'Chậu này có cả nước và nắng.', x_water: 'Chậu này có nắng, nhưng không có nước.', x_sun: 'Chậu này có nước, nhưng không có nắng.',
    e_all: 'Có đủ nước và nắng thì cây khoẻ nhất.', e_water: 'Không có nước thì cây sẽ khô.', e_sun: 'Không có nắng thì cây sẽ yếu.',
    tn_sun: 'Bà muốn biết cây có cần nắng không.', tn_water: 'Bà muốn biết cây có cần nước không.', tn: 'Mình phải trồng hai chậu nào để biết?', tnLuat: 'Hai chậu chỉ được khác nhau một thứ thôi.',
    tn_same: 'Hai chậu này giống hệt nhau, nên không so được.', tn_both: 'Hai chậu này khác cả nước lẫn nắng.', tn_bothB: 'Mình sẽ không biết cây yếu vì thứ nào.', tnK_sun: 'Hai chậu này chỉ khác nhau ở nắng.', tnK_water: 'Hai chậu này chỉ khác nhau ở nước.', tnC_sun: 'Mình cần hai chậu chỉ khác nhau ở nắng.', tnC_water: 'Mình cần hai chậu chỉ khác nhau ở nước.', tnOk: 'Con nghĩ như nhà khoa học vậy!',
    ve: 'Hạt lạ lớn nhanh lắm rồi! Con lái xe về nông trại nhé.', toi: 'Ôi, cây cao quá! Chắc là cây hướng dương đó con.',
    nghieng: 'Ôi, cây cao quá nên bị nghiêng! Mình làm cọc đỡ nhé.', layTre: 'Con lấy đủ khúc tre cho cọc cao bằng cây nhé.', layThem: 'Con lấy thêm tre cho cọc cao bằng cây.', cocOk: 'Có cọc đỡ, cây đứng thẳng rồi!', thap: 'Như vậy cọc thấp hơn cây.', qua: 'Như vậy cọc cao hơn cây.',
    mam: 'Kìa, cái mầm biết chạy về đây! Con lại gần xem nhé.', xi: 'Hắt xì!', chui1: 'Chào cậu! Tớ là Chuột Chũi. Cái mầm là mũ của tớ!', chui2: 'Hạt to ấy là của tớ đánh rơi đó.', chui3: 'Nhà tớ tối lắm. Tớ ước có một mặt trời nhỏ.',
    no: 'Nụ hoa sắp nở rồi! Con tới tưới cho hoa nhé.', oa: 'Oa! Đúng là mặt trời nhỏ của tớ rồi!', moi: 'Hoa cho nhiều hạt mới, hạt lại mọc thành cây mới.', that: 'Đây là hạt kỳ diệu. Cây thật phải lớn nhiều ngày cơ.',
  };
  const story = h => [`${h} ơi, hôm nay con làm bác sĩ cây với bác nhé!`, T.viec], end = 'Cám ơn bác sĩ cây! Bông hoa mặt trời đẹp nhất phố là nhờ con.';

  // ---------- hình trên nhãn (tự vẽ)
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, thin = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const leaf = (x, y, r, c, k = 1) => `<ellipse cx="${x + 15 * k}" cy="${y}" rx="${17 * k}" ry="${8.5 * k}" transform="rotate(${r} ${x} ${y})" fill="${c}" ${thin}/>`;
  const drop = (x, y, k = 1, c = '#4db8f5') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -34C14 -12 24 0 24 14A24 24 0 0 1 -24 14C-24 0 -14 -12 0 -34Z" fill="${c}" ${st}/><path transform="translate(${x} ${y}) scale(${k})" d="M-12 14A12 12 0 0 0 -2 25" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  const sun = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${range(0, 7).map(i => `<path d="M0 -29V-41" transform="rotate(${i * 45})" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 -29V-41" transform="rotate(${i * 45})" stroke="#ffb52e" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle r="23" fill="#ffd23f" ${st}/></g>`;
  const cross = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-30 30L30 -30" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path transform="translate(${x} ${y}) scale(${k})" d="M-30 30L30 -30" stroke="#f0344b" stroke-width="9" stroke-linecap="round"/>`;
  const POTS = ['#ff8f6b', '#6cb8ff', '#ffc94d', '#c79bff', '#ff9fc4'];
  // chậu cây của bà Thỏ. kind: dry (khô), dark (tối), flood (ngập nước), ok (khoẻ)
  const patient = (kind, c, px = 150) => {
    const G1 = { dry: '#b9b04a', dark: '#ece68c', flood: '#a9b850', ok: '#5cc54a' }[kind], bg = kind === 'dark' ? '#3a3560' : '#c9f0ff', soil = { dry: '#dcb888', dark: '#7c5034', flood: '#7c5034', ok: '#7c5034' }[kind];
    let s = `<rect x="3" y="3" width="154" height="154" rx="20" fill="${bg}" ${st}/>`;
    if (kind === 'dark') s += `<path d="M5 128H155" stroke="#28234a" stroke-width="5"/><path d="M118 20A15 15 0 1 0 134 38A12 12 0 0 1 118 20Z" fill="#ffe9a8" ${thin}/>`; else s += sun(130, 32, .5);
    if (kind === 'ok') s += `<path d="M76 96V38" ${st} stroke="#3f8f3a"/>` + leaf(76, 78, -28, G1, 1.35) + leaf(76, 78, 208, G1, 1.35) + leaf(76, 56, -36, G1, 1.1) + leaf(76, 56, 216, G1, 1.1) + leaf(76, 40, -90, G1, 1);
    else if (kind === 'dark') s += `<path d="M70 96C68 74 74 60 84 34" fill="none" stroke="#f3ee9a" stroke-width="8" stroke-linecap="round"/>` + leaf(70, 80, 205, G1, .85) + leaf(73, 62, -12, G1, .85) + leaf(80, 44, 200, G1, .75) + leaf(84, 34, -40, G1, .75);
    else s += `<path d="M76 96C74 66 74 44 92 42C104 42 108 52 108 62" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M76 96C74 66 74 44 92 42C104 42 108 52 108 62" fill="none" stroke="#8a8f3c" stroke-width="4" stroke-linecap="round"/>` + leaf(75, 74, 62, G1, 1.1) + leaf(75, 68, 122, G1, 1.1) + leaf(84, 46, 118, G1, 1) + leaf(108, 60, 88, G1, 1.1);
    s += `<path d="M42 100H112L104 148H50Z" fill="${c}" ${st}/>`;
    s += `<ellipse cx="77" cy="99" rx="40" ry="11" fill="${soil}" ${st}/>`;
    if (kind === 'dry') s += `<path d="M48 99l12 -4l8 7l12 -7l9 7l14 -4M68 102l-3 6M89 102l4 5" fill="none" stroke="${INK}" stroke-width="3"/>`;
    if (kind === 'flood') s += `<ellipse cx="77" cy="97" rx="40" ry="12" fill="#4db8f5" ${st}/><path d="M38 100C32 118 36 132 31 146M117 100C123 118 118 132 124 146" fill="none" stroke="#4db8f5" stroke-width="10" stroke-linecap="round"/><path d="M12 149H146" stroke="#4db8f5" stroke-width="11" stroke-linecap="round"/><path d="M56 97h14M84 100h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    return svg(160, 160, px, s);
  };
  const BIN = {
    dry: svg(130, 130, 128, drop(65, 68, 1.45)), dark: svg(130, 130, 128, sun(65, 65, 1.4)),
    ok: svg(130, 130, 128, `<path d="M65 114C10 74 10 30 38 24C54 21 62 32 65 42C68 32 76 21 92 24C120 30 120 74 65 114Z" fill="#ff6f8f" ${st}/>`),
    flood: svg(130, 130, 128, `<g transform="rotate(48 66 52)"><path d="M34 26H98L90 76H42Z" fill="#ff8f6b" ${st}/><path d="M29 24H103" ${st} stroke-width="10"/></g><path d="M32 62C16 84 26 100 22 114" fill="none" stroke="${INK}" stroke-width="21" stroke-linecap="round"/><path d="M32 62C16 84 26 100 22 114" fill="none" stroke="#4db8f5" stroke-width="13" stroke-linecap="round"/><path d="M10 118H60" stroke="#4db8f5" stroke-width="12" stroke-linecap="round"/>`),
  };
  // các bước lớn lên, vẽ cắt ngang mặt đất
  const GD = {
    seed: { ten: 'hạt nằm trong đất', loi: 'Đầu tiên là hạt nằm trong đất.' }, root: { ten: 'hạt mọc rễ', loi: 'Rễ mọc ra trước để hút nước.' }, sprout: { ten: 'mầm nhú lên', loi: 'Rồi mầm nhú lên khỏi mặt đất.' },
    leaves: { ten: 'cây có nhiều lá', loi: 'Cây ra nhiều lá để hứng nắng.' }, bud: { ten: 'cây có nụ hoa', loi: 'Cây có một nụ hoa xanh.' }, flower: { ten: 'hoa nở to', loi: 'Sau cùng, hoa nở thật to!' },
  };
  const stage = (k, px) => {
    const g = '#5cc54a', i = ['seed', 'root', 'sprout', 'leaves', 'bud', 'flower'].indexOf(k), top = [0, 0, 76, 48, 40, 44][i], stem = i > 1 ? `<path d="M75 128V${top}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M75 128V${top}" stroke="#4aa84e" stroke-width="6" stroke-linecap="round"/>` : '';
    let s = `<rect x="3" y="3" width="144" height="164" rx="18" fill="#d4f3ff" ${st}/><path d="M5 108H145V150Q145 165 130 165H20Q5 165 5 150Z" fill="#a06a42"/><path d="M5 108H145" stroke="#6cc95a" stroke-width="8"/>`;
    if (i > 0) s += `<path d="M75 134V158M75 142L58 156M75 142L92 156" fill="none" stroke="#fff3d6" stroke-width="${i > 2 ? 7 : 5}" stroke-linecap="round"/>`;
    s += stem; if (i < 3) s += `<path d="M75 116C87 124 88 138 75 146C62 138 63 124 75 116Z" fill="#fff3d6" ${thin}/><path d="M71 124V138M79 124V138" stroke="${INK}" stroke-width="3"/>`;
    if (k === 'sprout') s += leaf(75, 78, -35, g, 1.2) + leaf(75, 78, 215, g, 1.2);
    if (i > 2) s += leaf(75, 94, -18, g, 1.35) + leaf(75, 94, 198, g, 1.35) + leaf(75, 72, -26, g, 1.2) + leaf(75, 72, 206, g, 1.2);
    if (k === 'leaves') s += leaf(75, 50, -50, g, 1.05) + leaf(75, 50, 230, g, 1.05);
    if (k === 'bud') s += `<path d="M75 14C94 26 94 44 75 52C56 44 56 26 75 14Z" fill="#8fd96a" ${st}/><path d="M75 16V30" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>`;
    if (k === 'flower') s += range(0, 9).map(j => `<ellipse cx="75" cy="18" rx="8.5" ry="13" transform="rotate(${j * 36} 75 42)" fill="#ffd23f" ${thin}/>`).join('') + `<circle cx="75" cy="42" r="16" fill="#8a5a34" ${st}/>`;
    return svg(150, 170, px, s);
  };
  // hạt thật và đồ bác Bò trồng nhầm
  const SEED = {
    huongduong: ['Hạt hướng dương', '<path d="M50 8C76 34 80 72 50 92C20 72 24 34 50 8Z" fill="#3b3550" #/><path d="M50 20V82M38 34C33 48 34 64 40 76M62 34C67 48 66 64 60 76" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'],
    dau: ['Hạt đậu', '<path d="M22 30C40 8 82 18 84 48C86 80 48 98 30 80C18 68 40 58 34 48C30 42 14 42 22 30Z" fill="#c8553d" #/><path d="M35 46C41 52 39 58 34 62" stroke="#fff3df" stroke-width="7" fill="none" stroke-linecap="round"/>'],
    bi: ['Hạt bí ngô', '<path d="M50 8C62 24 82 46 76 68C70 92 30 92 24 68C18 46 38 24 50 8Z" fill="#fff6dc" #/><path d="M50 26C58 38 70 52 66 65C62 79 38 79 34 65C30 52 42 38 50 26Z" fill="none" stroke="#dcc48c" stroke-width="5"/>'],
    ngo: ['Hạt ngô', '<path d="M50 90C38 84 14 48 22 28C30 10 70 10 78 28C86 48 62 84 50 90Z" fill="#ffc933" #/><path d="M50 82C43 74 36 58 40 48C44 40 56 40 60 48C64 58 57 74 50 82Z" fill="#fff3c4"/>'],
    lac: ['Hạt lạc', '<path d="M34 12C56 4 70 22 62 40C58 50 64 54 72 62C84 78 66 98 46 90C30 84 28 68 34 56C38 48 34 44 28 38C20 28 24 16 34 12Z" fill="#e2b06a" #/><path d="M38 24L52 34M52 22L40 38M46 66L62 78M62 64L48 82" stroke="#a9763a" stroke-width="4" stroke-linecap="round"/>'],
  };
  const NOT = {
    tat: ['chiếc tất', 'Tất', '<path d="M34 8H70V50L84 70C92 84 74 98 60 88L34 62Z" fill="#6cb8ff" #/><path d="M34 22H70" stroke="#fff" stroke-width="9"/><path d="M36 38H70" stroke="#ff7aa2" stroke-width="7"/>'],
    keo: ['viên kẹo', 'Kẹo', '<path d="M28 50L6 32V68ZM72 50L94 32V68Z" fill="#ff9fc4" #/><circle cx="50" cy="50" r="25" fill="#ff5d86" #/><path d="M38 40C46 34 54 34 62 42" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'],
    cuc: ['chiếc cúc áo', 'Cúc áo', '<circle cx="50" cy="50" r="38" fill="#b48cff" #/><circle cx="50" cy="50" r="26" fill="none" stroke="#8b62dd" stroke-width="5"/><g fill="#2b2140"><circle cx="42" cy="42" r="5"/><circle cx="58" cy="42" r="5"/><circle cx="42" cy="58" r="5"/><circle cx="58" cy="58" r="5"/></g>'],
    soi: ['hòn sỏi', 'Sỏi', '<path d="M12 66C10 42 32 24 54 26C78 28 92 48 88 66C84 82 16 84 12 66Z" fill="#aab3c2" #/><path d="M32 46C40 38 50 36 58 38" stroke="#e6ebf2" stroke-width="7" fill="none" stroke-linecap="round"/>'],
    khoa: ['cái chìa khoá', 'Chìa khoá', '<path d="M46 44L86 84M72 70L82 60M62 60L70 52" stroke="#2b2140" stroke-width="17" stroke-linecap="round"/><path d="M46 44L86 84M72 70L82 60M62 60L70 52" stroke="#ffc933" stroke-width="8" stroke-linecap="round"/><circle cx="33" cy="32" r="21" fill="#ffc933" #/><circle cx="33" cy="32" r="8" fill="#fff" #/>'],
  };
  const FRUIT = { tao: ['quả táo', '🍎'], dua: ['quả dưa hấu', '🍉'], cachua: ['quả cà chua', '🍅'], le: ['quả lê', '🍐'], cam: ['quả cam', '🍊'], bi: ['quả bí ngô', svg(100, 100, 84, `<path d="M50 24C48 14 52 8 58 6" ${st} stroke-width="11" fill="none"/><ellipse cx="28" cy="58" rx="22" ry="30" fill="#ff9838" ${st}/><ellipse cx="72" cy="58" rx="22" ry="30" fill="#ff9838" ${st}/><ellipse cx="50" cy="58" rx="19" ry="33" fill="#ffab52" ${st}/>`)] };
  const FAKE = { trung: ['quả trứng', '🥚', 'Trứng nở ra gà con, không mọc thành cây.'], phomai: ['miếng phô mai', '🧀', 'Phô mai làm từ sữa, không có hạt.'], banh: ['cái bánh ngọt', '🧁', 'Bánh ngọt không có hạt để trồng.'], keo: ['viên kẹo', '🍬', 'Trong kẹo không có hạt nào.'], tat: ['chiếc tất', '🧦', 'Trong tất không có hạt nào.'] };
  const FF = { seedOk: k => `${SEED[k][0]} đây rồi!`, notA: k => `Đây là ${NOT[k][0]}.`, notB: k => `${NOT[k][1]} không mọc thành cây.`, frOk: k => `Đúng rồi, trong ${FRUIT[k][0]} có hạt.`, fake: k => `Đây là ${FAKE[k][0]}.` };
  const pic = (s, px = 88) => svg(100, 100, px, s.replace(/#\//g, st + '/'));

  // sân thư viện có tấm thảm tròn dày, nên bệ ở đó cần cao hơn một chút mới nhìn rõ
  const high = c => p => { p.cyl(0, 0, 0, 1.75, .24, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.58, .28, c, { seg: 24, flat: 1 }); }, HC = ['#ff9fc4', '#8fd3ff', '#ffd97a'], up = l => G.shuffle(HC).map((c, i) => l[i] && { ...l[i], build: high(c) }).filter(Boolean);

  const chip = (x, y, what, has) => (what === 'water' ? drop(x, y + 2, .62) : sun(x, y, .62)) + (has ? '' : cross(x, y, .72));
  const mini = (x, w, s) => `<rect x="${x}" y="4" width="104" height="142" rx="16" fill="#f3fbff" ${st}/>${chip(x + 28, 36, 'water', w)}${chip(x + 76, 36, 'sun', s)}<path d="M${x + 52} 108V84" stroke="#3f8f3a" stroke-width="6" stroke-linecap="round"/>${leaf(x + 52, 86, -35, '#6cc95a', .95)}${leaf(x + 52, 86, 215, '#6cc95a', .95)}<path d="M${x + 28} 104H${x + 76}L${x + 70} 136H${x + 34}Z" fill="#ff8f6b" ${st}/>`;
  const one = (w, s) => svg(112, 150, 128, mini(4, w, s)), two = (a, b) => svg(224, 150, 214, mini(4, ...a) + mini(116, ...b));
  const place = { window: svg(140, 120, 150, `<rect x="4" y="4" width="132" height="112" rx="14" fill="#ffe9c7" ${st}/><rect x="26" y="16" width="88" height="66" fill="#aee6ff" ${st}/>${sun(88, 42, .5)}<path d="M18 88H122" ${st} stroke-width="11"/><path d="M52 66V50" stroke="#3f8f3a" stroke-width="5"/>${leaf(52, 52, -35, '#5cc54a', .8)}${leaf(52, 52, 215, '#5cc54a', .8)}<path d="M38 64H66L62 86H42Z" fill="#ff8f6b" ${st}/>`),
    tu: svg(140, 120, 150, `<rect x="24" y="4" width="92" height="106" rx="8" fill="#a8693c" ${st}/><rect x="34" y="14" width="72" height="86" fill="#7f4a2a" ${st}/><path d="M70 14V100" ${st}/><circle cx="60" cy="58" r="5" fill="#ffd23f" ${thin}/><circle cx="80" cy="58" r="5" fill="#ffd23f" ${thin}/><path d="M32 112V118M108 112V118" ${st}/>`),
    giuong: svg(140, 120, 150, `<rect x="14" y="66" width="112" height="46" fill="#332d57" ${st}/><path d="M66 100V88" stroke="#cfc95e" stroke-width="5"/>${leaf(66, 88, -20, '#ece68c', .7)}${leaf(66, 88, 200, '#ece68c', .7)}<path d="M54 98H78L75 111H57Z" fill="#b86a55" ${thin}/><rect x="6" y="44" width="128" height="24" rx="8" fill="#6cb8ff" ${st}/><rect x="12" y="26" width="40" height="20" rx="9" fill="#fff" ${st}/><path d="M6 20V116M134 40V116" ${st} stroke-width="8"/>`) };
  const glass = (c, extra) => svg(110, 120, 120, `<path d="M22 14H88L80 108H30Z" fill="#f3fbff" ${st}/><path d="M26 38H84L78 104H32Z" fill="${c}"/>${extra}<path d="M22 14H88L80 108H30Z" fill="none" ${st}/>`);
  const DRINK = { nuoc: glass('#a8e2ff', drop(55, 70, .55)), ngot: glass('#ff7f3f', '<g fill="#fff"><circle cx="44" cy="60" r="6"/><circle cx="64" cy="76" r="7"/><circle cx="48" cy="88" r="5"/></g><path d="M62 40L78 -2" stroke="#f0344b" stroke-width="8"/>'), sua: glass('#ffffff', '<g fill="#6b5a4a"><ellipse cx="46" cy="62" rx="9" ry="7"/><ellipse cx="66" cy="82" rx="10" ry="8"/></g>') };
  const drops = (n, of = 0) => { const k = Math.max(n, of, 1); return `<div style="display:grid;grid-template-columns:repeat(${Math.min(k, 4)},auto);gap:2px">${range(0, k - 1).map(i => svg(60, 74, 40, drop(30, 38, .95, i < n ? '#4db8f5' : '#eee6d8'))).join('')}</div>`; };
  const TRE = svg(40, 60, 24, `<rect x="10" y="3" width="20" height="54" rx="6" fill="#8fce5a" ${st}/>`);

  // ---------- vật trong cảnh
  const flat = (p, x, y, z, r, rz, c = '#5cc54a', ry = 0) => p.ball(x, y, z, r, c, { seg: 8, sy: .22, sz: .5, rz, ry });
  const bed = p => { p.cyl(0, 0, 0, 1.45, .3, '#7c5034', { seg: 18, r2: 1.2 }); for (let i = 0; i < 12; i++) p.ball(Math.cos(i * PI / 6) * 1.5, .14, Math.sin(i * PI / 6) * 1.5, .27, i % 2 ? '#e9e2d4' : '#cfc6b8', { seg: 7 }); };
  const bigSeed = p => { p.ball(0, .7, 0, .5, '#3b3550', { seg: 12, sy: 1.45, sz: .6 }); for (const s of [-1, 0, 1]) p.ball(s * .22, .7, .2, .06, '#ffffff', { seg: 6, sy: s ? 6.5 : 9, sz: 1.6 }); };
  const sprout = p => { p.cyl(0, 0, 0, .09, .8, '#4aa84e', { seg: 7 }); for (const s of [-1, 1]) flat(p, s * .36, .92, 0, .46, s * .5, s < 0 ? '#6cc95a' : '#5cc54a'); };
  const runner = p => { p.ball(0, .02, 0, .85, '#8f5f3e', { seg: 12, sy: .55 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .8, .06, Math.sin(i * 1.257) * .8, .22, '#a87650', { seg: 6 }); p.at(0, .38, 0, 0, sprout, 1.15); };
  const stalk = (p, h) => { p.cyl(0, 0, 0, .2, h, '#4aa84e', { seg: 9, r2: .13 }); const n = Math.max(2, Math.floor(h / 1.15)); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; flat(p, s * .75, .8 + i * (h - 1.6) / n, .08, .85 - i * .04, s * .42, i % 3 ? '#5cc54a' : '#6cc95a'); } };
  const budPlant = h => p => { stalk(p, h); p.ball(0, h + .25, 0, .55, '#7ed060', { seg: 10, sy: 1.15 }); p.cone(0, h + .6, 0, .3, .55, '#ffd23f', { seg: 8 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .4, h + .05, Math.sin(i * 1.047) * .4, .28, '#5cc54a', { seg: 6, sy: 1.5 }); };
  const bloom = h => p => { stalk(p, h); p.part(0, h + .4, .15, q => {
    for (let i = 0; i < 16; i++) { const a = i * PI / 8; q.ball(Math.cos(a) * 1.85, Math.sin(a) * 1.85, i % 2 ? 0 : .08, .85, i % 2 ? '#ffb92e' : '#ffd93f', { seg: 8, sy: .42, sz: .2, rz: a }); }
    q.cyl(0, 0, -.12, 1.3, .42, '#8a5a34', { rx: PI / 2, seg: 24 }); q.cyl(0, 0, .2, 1.05, .16, '#a8703f', { rx: PI / 2, seg: 22 });
    for (const s of [-1, 1]) { q.ball(s * .36, .2, .42, .14, INK, { seg: 9 }); q.ball(s * .32, .26, .54, .05, '#fff', { seg: 6 }); q.ball(s * .62, -.14, .38, .17, '#ff9fb2', { seg: 8, sz: .4 }); } for (let i = -2; i <= 2; i++) q.ball(i * .13, -.32 + i * i * .035, .42, .07, INK, { seg: 6 });
  }, (g, t) => { g.rotation.z = Math.sin(t * 1.5) * .09; }); };
  const cactus = p => { p.cyl(0, 0, 0, .95, .85, '#6cb8ff', { seg: 14, r2: 1.15 }); p.cyl(0, .78, 0, 1.02, .1, '#e8c88a', { seg: 14 }); p.ball(0, 1.75, 0, .62, '#4aa84e', { seg: 12, sy: 1.7 }); for (const s of [-1, 1]) { p.ball(s * .7, 1.7 + s * .15, 0, .28, '#4aa84e', { seg: 8, sx: 1 }); p.ball(s * .88, 2.05 + s * .15, 0, .25, '#57b84a', { seg: 8, sy: 1.6 }); } for (let i = 0; i < 12; i++) p.cone(Math.sin(i * 1.9) * .5, 1.05 + i * .13, .42, .035, .2, '#fffaf0', { seg: 4, rx: PI / 2 }); p.ball(0, 2.85, 0, .24, '#ff7aa2', { seg: 8, sy: .7 }); };
  const umbrella = p => { p.cyl(0, 0, 0, .1, 3.7, '#fffaf0', { seg: 7 }); for (let i = 0; i < 8; i++) p.at(0, 3.1, 0, i * PI / 4, q => q.ball(1.05, 0, 0, 1.15, i % 2 ? '#fffaf0' : '#ff7a6b', { seg: 8, sy: .32, sz: .72, rz: -.32 })); p.ball(0, 3.78, 0, .2, '#ffd23f', { seg: 7 }); };
  const bamboo = p => { p.cyl(0, 0, 0, .2, .7, '#8fce5a', { seg: 9 }); for (const y of [0, .62]) p.cyl(0, y, 0, .25, .09, '#5fa53a', { seg: 9 }); };
  const potPlant = (ok, c) => p => { p.cyl(0, 0, 0, .45, .7, c, { seg: 12, r2: .62 }); p.cyl(0, .64, 0, .55, .08, '#7c5034', { seg: 12 }); const g = ok ? '#5cc54a' : '#c4bb5c'; p.cyl(0, .7, 0, .07, ok ? 1 : .7, ok ? '#4aa84e' : '#9a9440', { seg: 6 }); for (const s of [-1, 1]) { flat(p, s * .42, ok ? 1.3 : 1.05, 0, .5, s * (ok ? .5 : -.95), g); flat(p, s * .32, ok ? 1.72 : 1.38, .05, .4, s * (ok ? .7 : -.9), g); } if (ok) { for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .2, 2.05 + Math.sin(i * 1.257) * .2, .05, .16, '#ff8fb0', { seg: 6 }); p.ball(0, 2.05, .15, .13, '#ffd23f', { seg: 6 }); } };
  const mole = p => {
    p.ball(0, .62, 0, .66, '#5b4a5e', { seg: 14, sy: 1.12 }); p.ball(0, .56, .32, .42, '#8d7a8e', { seg: 10, sz: .8 }); p.ball(0, 1.42, .04, .56, '#5b4a5e', { seg: 14 }); p.ball(0, 1.28, .5, .27, '#cbb6c2', { seg: 10, sz: 1.1 }); p.ball(0, 1.36, .8, .15, '#ff7f9f', { seg: 9 });
    for (const s of [-1, 1]) { p.ring(s * .23, 1.56, .55, .18, .035, '#ffd23f', { seg: 14 }); p.ball(s * .23, 1.56, .5, .13, '#ffffff', { seg: 8 }); p.ball(s * .22, 1.55, .61, .065, INK, { seg: 7 }); p.ball(s * .68, .85, .36, .27, '#ffb3c4', { seg: 8, sz: .6 }); for (let i = -1; i <= 1; i++) p.cone(s * .68 + i * .14, 1.02, .42, .05, .22, '#fff6ea', { seg: 5 }); p.ball(s * .3, .1, .28, .24, '#ffb3c4', { seg: 7, sy: .5, sz: 1.4 }); p.box(s * .1 - .045, 1.05, .74, .09, .13, .04, '#ffffff'); }
    p.cyl(0, 1.88, 0, .34, .14, '#8f5f3e', { seg: 10 }); p.at(0, 1.95, 0, 0, sprout, .95);
  };

  async function steps(m, lv) {
    const F = C.blocks.farm, fx = F.x, fz = F.z, L = C.blocks.library, lx = L.x, lz = L.z, L1 = lv === 1, X = fx - 4.2, Z = fz + 1, P = C.player;
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); };
    const grow = async (build, x, y, z, ms = 900, o) => { const p = m.prop(build, x, y, z, o); await m.tween(ms, u => p.g.scale.setScalar(.08 + .92 * u)); return p; };

    const spots = () => G.shuffle([[-10, 4], [-.3, 3.6], [4.9, 3.4], [10.2, 4.2], [-8.4, 10], [-3.2, 8.2], [3, 8.2], [8.2, 10]].map(([x, z]) => ({ x: fx + x + Math.random() * .8 - .4, z: fz + z + Math.random() * .5 })));

    // 1. HẠT THẬT: bác Bò trồng cả tất lẫn kẹo
    hold(); m.shot({ x: X, z: Z, y: 1, yaw: 0, dist: 10, pitch: .42 }); const base = m.prop(bed, X, 0, Z, { sr: 1.6 });
    const sock = m.prop(p => { p.soft(-.1, 0, 0, .5, 1, .4, '#6cb8ff', { b: .15 }); p.soft(.15, 0, 0, .95, .42, .42, '#6cb8ff', { b: .15 }); p.box(-.1, .82, 0, .56, .2, .46, '#fffaf0'); }, X - .55, .25, Z + .3, { shadow: false }), candy = m.prop(p => { p.ball(0, .4, 0, .36, '#ff5d86', { seg: 10 }); for (const s of [-1, 1]) p.cone(s * .72, .4, 0, .26, .42, '#ff9fc4', { seg: 7, rz: s * PI / 2 }); }, X + .6, .25, Z + .3, { shadow: false });
    await m.say(T.tat); free(); sock.remove(); candy.remove();
    if (lv < 3) await m.collect({ key: 'hat-that', label: 'Nhặt hạt trồng được', spots: spots(), items: [...some(Object.keys(SEED), L1 ? 3 : 4).map(k => ({ ok: true, k, html: pic(SEED[k][1]) })), ...some(Object.keys(NOT), L1 ? 3 : 4).map(k => ({ ok: false, k, html: pic(NOT[k][2]) }))], ask: T.hat, explain: o => [FF.notA(o.k), FF.notB(o.k)], brief: o => [FF.notB(o.k), T.tim], found: o => m.say(FF.seedOk(o.k)) });
    else await m.collect({ key: 'hat-trong-qua', label: 'Thứ nào có hạt ở trong', spots: spots(), items: [...some(Object.keys(FRUIT), 4).map(k => ({ ok: true, k, html: FRUIT[k][1] })), ...some(Object.keys(FAKE), 3).map(k => ({ ok: false, k, html: FAKE[k][1] }))], ask: T.hat3, explain: o => [FF.fake(o.k), FAKE[o.k][2]], brief: o => [FAKE[o.k][2], T.tim], found: o => m.say(FF.frOk(o.k)) });

    // hạt lạ rơi vào luống
    hold(); m.shot({ x: X, z: Z + .5, y: 1.2, yaw: 0, dist: 10, pitch: .38 }); const seed = m.prop(bigSeed, X + 2.6, 0, Z + 1.4, { shadow: false });
    await m.say(T.la); await Promise.all([seed.move(X, -.35, Z, 1100, 2.6), m.say(T.gieo)]); G.sfx('pop'); free();

    // 2. TƯỚI: đúng lượng nước, có nắng (mức 2, 3: hai cây cần nước khác nhau)
    {
      const ca = pick([1, 2]), d = pick([2, 3, 4]), need = L1 ? [pick([2, 3, 4])] : lv === 2 ? [pick([3, 4, 5]), ca] : [ca + d, ca], bx = [X, fx + 4.2], w = need.map(() => 0); let shade = L1, um = null, lab = [], pot = null, api0;
      if (L1) um = m.prop(umbrella, X + .3, 0, Z - .5); else pot = m.prop(cactus, bx[1], 0, Z);
      const draw = () => lab.forEach((l, i) => { l.el.firstChild.innerHTML = drops(w[i], L1 ? need[0] : 0); });
      const set = async (i, v) => { const up = v > w[i]; w[i] = Math.max(0, Math.min(7, v)); draw(); if (up && !C.auto) { const t = m.prop(p => { p.ball(0, 0, 0, .3, '#4db8f5', { seg: 8 }); p.cone(0, .2, 0, .22, .4, '#4db8f5', { seg: 8 }); }, P.x, 2.4, P.z, { shadow: false }); await t.move(bx[i], .5, Z, 420, 1.6); t.remove(); } };
      const um1 = async on => { shade = on; if (um) await um.move(on ? X + .3 : X - 5.2, 0, on ? Z - .5 : Z - .8, 450, .8); };
      const reset = () => { w.fill(0); draw(); if (L1) um1(true).catch(() => {}); };
      const exp = r => {
        if (L1) return m.say(r.w[0] !== need[0] ? [S.daTuoi(r.w[0]), S.can(need[0]), r.w[0] > need[0] ? T.nhieu : T.it] : [T.oDu, T.oCon]);
        const o = []; if (r.w[1] !== need[1]) o.push(S.xrCo(r.w[1]), S.xr(need[1])); if (r.w[0] !== need[0]) { o.push(S.hdCo(r.w[0])); if (lv === 2) o.push(S.hd(need[0])); else o.push(S.hon(d), S.honVi(ca, d)); } return m.say(o);
      };
      await m.make({ key: L1 ? 'tuoi-' + need[0] : lv === 2 ? `tuoi-${need[0]}-${ca}` : `tuoi-hon-${ca}-${d}`, label: L1 ? `Tưới ${need[0]} gáo, cho cây có nắng` : lv === 2 ? `Hạt to ${need[0]} gáo, xương rồng ${ca} gáo` : `Xương rồng ${ca} gáo, hạt to nhiều hơn ${d}`, okAt: [8.6, 4.2], shot: { x: L1 ? .4 : .6, z: -.6, y: 1.4, dist: 23.5, pitch: .6 },
        build: api => {
          api0 = api; lab = need.map((_, i) => m.label('<div class="CT-c item"></div>', { x: bx[i], y: i ? 4.1 : L1 ? 4.6 : 2.2, z: Z }, { far: 300, ref: 20, max: 1 })); draw();
          need.forEach((_, i) => { const x = bx[i] - fx; api.pad(x - 1.95, -2.7, svg(70, 84, 62, drop(35, 42, 1)), () => set(i, w[i] + 1), { color: '#8fd3ff', y: 1.5 }); api.pad(x + 1.95, -2.7, '➖', () => set(i, w[i] - 1), { color: '#ffb98a', y: 1.5 }); });
          if (L1) api.pad(3.6, -3.4, '⛱️', () => um1(!shade), { color: '#ffd97a', y: 1.5 });
        },
        check: () => (w.every((v, i) => v === need[i]) && !shade) || { w: w.slice() }, reset, wrong: () => { need.forEach((v, i) => { w[i] = i ? v : Math.max(1, v - 1); }); draw(); if (L1) um1(false).catch(() => {}); },
        solve: async fast => { reset(); for (let i = 0; i < need.length; i++) while (w[i] < need[i]) { await set(i, w[i] + 1); if (!fast) await m.nap(350); } if (L1) await um1(false); },
        ask: L1 ? [S.tuoi(need[0]), T.o] : lv === 2 ? [T.hai, S.hd(need[0]), S.xr(ca)] : [T.hai, S.xr(ca), S.hon(d)], explain: exp, after: lv === 3 ? () => m.say(S.honVi(ca, d)) : undefined });
      lab.forEach(l => l.remove()); if (um) um.remove(); void pot; void api0;
    }
    hold(); m.shot({ x: X, z: Z, y: 1, yaw: 0, dist: 8.5, pitch: .4 }); seed.remove(); G.sfx('star'); const [mam] = await Promise.all([grow(sprout, X, .28, Z, 1100, { s: 1.2 }), m.say(T.nay)]); free();

    // 3. THỨ TỰ: đoán cây lớn từng bước
    {
      const ks = L1 ? ['seed', pick(['sprout', 'leaves']), 'flower'] : lv === 2 ? ['seed', ...pick([['sprout', 'leaves'], ['sprout', 'bud'], ['leaves', 'bud']]), 'flower'] : ['seed', 'root', 'sprout', pick(['leaves', 'bud']), 'flower'];
      await m.order({ key: 'lon-' + ks.join('-'), label: 'Cây lớn lên: ' + ks.map(k => GD[k].ten).join(', '), items: ks.map((k, i) => ({ html: stage(k, L1 ? 140 : lv === 2 ? 126 : 108), k, pos: i })), ask: T.doan, explain: o => [S.day(o.k), T.som], brief: (o, p) => [S.day(o.k), S.toi(ks[p])], placed: o => m.say(GD[o.k].loi) });
    }

    // ---------- bất ngờ 1: cái mầm biết chạy
    hold(); await m.walk(X - 1.8, Z + 4.4); m.shot({ x: X + 1.4, z: Z + .8, y: 1, yaw: 0, dist: 10.5, pitch: .4 }); const run = await grow(runner, X + 3.2, 0, Z + .6, 700);
    const look = m.say(T.chay); look.catch(() => {}); await m.tween(1100, u => { run.g.rotation.z = Math.sin(u * 30) * .22; run.g.position.y = .14 + Math.abs(Math.sin(u * 19)) * .35; }); run.g.rotation.z = 0; await run.move(fx + 3, 0, fz + 13, 1200, .6); await look; free();
    await m.ride('buggy', { say: T.xe, at: { x: fx + 2, z: fz + 11 } });
    for (const [x, z] of [[fx + 3, fz + 23], [C.road(3), C.road(1) + 2], [C.road(3), C.road(2) - 3]]) { const mv = run.move(x, 0, z, 1500, .5); mv.catch(() => {}); await m.go({ x, z }, { icon: '🌱', r: 5.5 }); await mv; G.sfx('pop'); }
    const mv = run.move(lx - 8, 0, lz + 10, 1500, .5); mv.catch(() => {}); await m.go({ x: lx - 4, z: lz + 20.5 }, { icon: '🌱', r: 5.5 }); await mv; m.unride(); await m.go({ x: lx - 4.5, z: lz + 12 }, { icon: '🌱' }); hold(); m.shot({ x: lx - 7, z: lz + 8, y: 1.4, yaw: 0, dist: 14, pitch: .36 }); await run.move(lx - 8, -1.9, lz + 10, 600); run.remove(); await m.say(T.mat); await m.say(T.ba, 'nlibrary'); free();

    // 4. KHÁM CÂY: nhìn lá, đất, ánh sáng để biết cây thiếu gì
    {
      const ids = L1 ? ['dry', 'dark'] : lv === 2 ? ['dry', 'dark', 'ok'] : ['dry', 'dark', 'flood'], less = pick(lv === 3 ? ['dry', 'dark'] : ids), list = ids.flatMap(id => (L1 || id !== less ? [id, id] : [id])), cs = G.shuffle(POTS), told = {}, items = list.map((id, i) => ({ bin: id, c: cs[i % 5], html: patient(id, cs[i % 5]) }));
      const row = items.map((it, i) => ({ x: lx + (i - (items.length - 1) / 2) * 3.1, it, p: null })); row.forEach(r => { r.p = m.prop(potPlant(r.it.bin === 'ok', r.it.c), r.x, 0, lz + .9, { sr: .7 }); });
      const why = (it, b) => { const k = it.bin, a = b.id === 'ok' ? T.chuaKhoe : b.id === 'flood' ? T.khongThua : b.id === 'dark' ? T.coNang : k === 'flood' ? T.dayNuoc : T.datAm; return k === 'ok' ? [T.d_ok] : [a, T['d_' + k]]; };
      await m.sort({ key: 'kham-' + ids.join('-'), label: 'Khám cây: ' + { dry: 'thiếu nước', dark: 'thiếu nắng', ok: 'khoẻ', flood: 'thừa nước' }[ids[0]] + ', thiếu nắng' + (L1 ? '' : lv === 2 ? ', khoẻ' : ', thừa nước'), at: 'library', bins: ids.map(id => ({ id, html: BIN[id], build: high({ dry: '#8fd3ff', dark: '#ffd97a', ok: '#ff9fc4', flood: '#ffb98a' }[id]) })), items, ask: [T.kham, T.kHai, ...(L1 ? [] : [lv === 2 ? T.kKhoe : T.kThua])], show: it => m.say(lv < 3 ? T['c_' + it.bin] : it.bin === 'dark' ? T.c3_dark : T.c3_dry), explain: why, brief: it => T['d_' + it.bin],
        placed: async it => { const r = row.find(q => q.it === it); r.p.remove(); await Promise.all([grow(potPlant(true, it.c), r.x, 0, lz + .9, 600, { sr: .7 }), told[it.bin] ? null : m.say(T['d_' + it.bin])]); told[it.bin] = 1; }, after: () => m.say(T.khamOk, 'nlibrary') });
    }

    // 5. mức 1: chỗ đặt hoặc nước uống; mức 2: đoán trước; mức 3: thí nghiệm công bằng
    if (L1) {
      const v = pick(['dat', 'uong']);
      if (v === 'dat') await m.choose({ key: 'dat-cho-nang', label: 'Đặt cây ở chỗ có nắng', at: 'library', options: up(['window', 'tu', 'giuong'].map(k => ({ ok: k === 'window', k, html: place[k] }))), ask: [T.dat, T.datB], explain: o => T[o.k], brief: o => [T[o.k], T.datW], after: T.datOk });
      else await m.choose({ key: 'uong-nuoc-sach', label: 'Cây uống nước sạch', at: 'library', options: up(['nuoc', 'ngot', 'sua'].map(k => ({ ok: k === 'nuoc', k, html: DRINK[k] }))), ask: [T.uong, T.uongB], explain: o => T[o.k], brief: o => [T[o.k], T.uongW], after: T.uongOk });
    } else if (lv === 2) {
      const v = pick(['all', 'water', 'sun']);
      await m.choose({ key: 'doan-' + v, label: { all: 'Chậu nào khoẻ nhất', water: 'Chậu nào khô vì khát', sun: 'Chậu nào yếu vì thiếu nắng' }[v], at: 'library', options: up(['all', 'water', 'sun'].map(k => ({ ok: k === v, k, html: one(k !== 'water', k !== 'sun') }))), ask: T['dd_' + v], explain: o => [T['x_' + o.k], T['e_' + o.k]], after: () => m.say(T['e_' + v]) });
    } else {
      const v = pick(['sun', 'water']), A = [true, true], lack = v === 'sun' ? [true, false] : [false, true];
      await m.choose({ key: 'thinghiem-' + v, label: `Thí nghiệm: cây có cần ${v === 'sun' ? 'nắng' : 'nước'} không`, at: 'library', gap: 7.6, options: up([{ ok: true, k: 'ok', html: two(A, lack) }, { k: 'same', html: two(A, A) }, { k: 'both', html: two(A, [false, false]) }]), ask: [T['tn_' + v], T.tn, T.tnLuat], explain: o => (o.k === 'same' ? T.tn_same : [T.tn_both, T.tn_bothB]), brief: o => [o.k === 'same' ? T.tn_same : T.tn_both, T['tnC_' + v]], after: () => m.say([T['tnK_' + v], T.tnOk]) });
    }

    // ---------- về nông trại: hạt lạ đã cao vút
    const a = lv === 3 ? pick([5, 6, 7]) : pick([3, 4, 5]), b = lv === 3 ? pick([3, 4]) : pick([2, 3]), tall = L1 ? 7 : a + b, H = tall * .7; mam.remove();
    const plant = m.prop(budPlant(H), X, .28, Z); if (!L1) plant.g.rotation.z = -.2; const hill = m.prop(runner, X + 3.2, 0, Z + .6);
    await m.ride('buggy', { say: T.ve, at: { x: lx + 6, z: lz + 20.8 } }); await m.go({ x: fx + 1, z: fz + 20.5 }, { icon: '🌻', r: 5.5 }); m.unride(); await m.go({ x: fx + 1, z: fz + 9 }, { icon: '🌻' }); hold(); m.shot({ x: X + 1, z: Z, y: 3.4, yaw: 0, dist: 15, pitch: .2 }); await m.say(L1 ? T.toi : T.nghieng); free();

    // 6. CỌC ĐỠ (mức 2, 3): cọc tre cao bằng cây
    if (!L1) {
      const pole = [], px = X - .75, put = async i => { const t = m.prop(bamboo, P.x, 2.4, P.z, { shadow: false }); pole.push(t); await t.move(px, .15 + i * .7, Z + .25, 500, 1.5); }; if (lv === 3) for (let i = 0; i < a; i++) pole.push(m.prop(bamboo, px, .15 + i * .7, Z + .25, { shadow: false }));
      const n = lv === 3 ? b : a + b;
      await m.count({ key: `coc-${a}-${b}`, label: lv === 3 ? `${a} + ? = ${a + b}` : `${a} + ${b}`, n, item: { icon: TRE, build: p => p.at(0, .2, 0, 0, bamboo, 1.5) }, ask: lv === 3 ? [S.cao(a + b), S.coc(a), T.layThem] : [S.homQua(a), S.them(b), T.layTre],
        explain: g => (lv === 3 ? [S.honVi(a, g), S.cao(a + b), g < n ? T.thap : T.qua] : [S.lay(g), g < n ? T.thap : T.qua, S.honVi(a, b)]), brief: () => S.honVi(a, b), after: async () => { for (let i = 0; i < n; i++) await put(pole.length); await m.tween(900, u => { plant.g.rotation.z = -.2 * (1 - u); }); await m.say([S.vi(a, b), T.cocOk]); } });
    }

    // ---------- bất ngờ 2: Chuột Chũi dưới cái mầm, rồi hoa nở
    const mx = X + 3.2, mz = Z + .6; await m.go({ x: X + 6, z: Z + 3.6 }, { say: T.mam, icon: '🌱', r: 1.6 }); hold(); await m.walk(X + 6, Z + 3.6); P.yaw = -2.2; m.shot({ x: mx, z: mz + .6, y: 1.2, yaw: 0, dist: 9, pitch: .3 });
    const xi = m.say(T.xi, 'chui'); xi.catch(() => {}); await m.tween(700, u => { hill.g.rotation.z = Math.sin(u * 40) * .2; }); hill.g.rotation.z = 0; await xi;
    hill.remove(); const ch = m.prop(mole, mx, -2.4, mz, { s: 1.15 }); G.sfx('star'); await ch.move(mx, .25, mz + .2, 600, 1.2); m.play('cheer', 900).catch(() => {}); await m.say([T.chui1, T.chui2, T.chui3], 'chui'); free();
    // bé tưới gáo nước cuối cùng thì nụ mới nở
    await m.go({ x: X + 1.8, z: Z + 2.8 }, { say: T.no, icon: '💧', r: 1.6 }); hold(); const nuoc = m.prop(p => { p.ball(0, 0, 0, .34, '#4db8f5', { seg: 8 }); p.cone(0, .22, 0, .25, .45, '#4db8f5', { seg: 8 }); }, P.x, 2.4, P.z, { shadow: false }); await nuoc.move(X, .5, Z + .2, 600, 1.6); nuoc.remove(); G.sfx('pop'); await m.walk(X + 6, Z + 3.6); P.yaw = -2.2;
    const top = Math.max(H, 5.2); m.shot({ x: X + 1.6, z: Z, y: top * .62, yaw: 0, dist: 15.5, pitch: .14 }); await m.nap(900); plant.remove(); G.sfx('win'); const fl = m.prop(bloom(top), X, .28, Z); await m.tween(1600, u => fl.g.scale.setScalar(.7 + .3 * u));
    m.play('cheer', 1500).catch(() => {}); await Promise.all([ch.move(mx, .25, mz + .2, 900, 1.6), m.say(T.oa, 'chui')]);
    const fall = range(0, 6).map(i => [X - 4.6 + i * 1.55 + (i > 4 ? 1.7 : 0), Z + 2 + (i % 2) * 1.1]), seeds = fall.map(() => m.prop(p => p.at(0, 0, 0, 0, bigSeed, .4), X, top + .4, Z + .4, { shadow: false }));
    await Promise.all([m.say(T.moi), ...seeds.map((s, i) => s.move(fall[i][0], 0, fall[i][1], 900 + i * 110, 1.6))]); seeds.forEach(s => s.remove()); G.sfx('star');
    await Promise.all([...fall.map(([x, z], i) => grow(sprout, x, 0, z, 700 + i * 90))]); await m.say(T.that); void base;
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)]; for (const k in GD) o.push(GD[k].loi, S.day(k), S.toi(k)); for (const k in SEED) o.push(FF.seedOk(k)); for (const k in NOT) o.push(FF.notA(k), FF.notB(k)); for (const k in FRUIT) o.push(FF.frOk(k)); for (const k in FAKE) o.push(FF.fake(k), FAKE[k][2]);
    for (const n of range(0, 7)) o.push(S.daTuoi(n), S.hdCo(n), S.xrCo(n)); for (const n of [2, 3, 4]) o.push(S.tuoi(n), S.can(n), S.hon(n)); for (const n of range(3, 6)) o.push(S.hd(n)); for (const n of [1, 2]) { o.push(S.xr(n)); for (const d of [2, 3, 4]) o.push(S.honVi(n, d)); }
    for (const a of [3, 4, 5]) { o.push(S.homQua(a)); for (const b of [2, 3]) o.push(S.them(b), S.honVi(a, b), S.vi(a, b)); } for (const g of range(1, 11)) o.push(S.lay(g));
    for (const a of [5, 6, 7]) { o.push(S.coc(a)); for (const g of range(1, 7)) o.push(S.honVi(a, g)); for (const b of [3, 4]) o.push(S.cao(a + b), S.vi(a, b)); }
    return [...new Set(o)];
  };

  C.mission({ id: 'trongcay', kid: 'bum', area: 'kh', skill: 'kh.cay', title: 'Bác sĩ cây và cái mầm biết chạy', icon: '🌱', giver: 'nfarm', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Quyển sách háu ăn": con làm phù thủy ghép chữ. Cho sách ăn âm đầu, vần, dấu thì sách nhả ra đồ thật. Mọt Mập ăn vụng dấu nên phép ra sai, con đuổi theo và nấu cho Mọt món ngon hơn chữ
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', BLUE = '#2f7fd0', RED = '#e23b4e', GOLD = '#ffcf45', PUR = '#7a5fd6', CREAM = '#fff4d8';
  Object.assign(G.learn.SKILLS, { 'tv.van': G.learn.SKILLS['tv.van'] || 'Ghép âm, vần thành tiếng' });
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1);

  // ---------- chữ: mỗi tiếng là [âm đầu, vần, dấu]
  const H = 'huyền', S = 'sắc', R = 'hỏi', NG = 'ngã', Z = 'nặng', TONES = [H, S, R, NG, Z], MARK = { [H]: '\u0300', [S]: '\u0301', [R]: '\u0309', [NG]: '\u0303', [Z]: '\u0323' };
  const SND = { b: 'bờ', c: 'cờ', ch: 'chờ', d: 'dờ', đ: 'đờ', g: 'gờ', h: 'hờ', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', ph: 'phờ', s: 'sờ', t: 'tờ', th: 'thờ', v: 'vờ', x: 'xờ' };
  const put = (on, rime, tone) => on + (tone ? rime.replace(/[aăâeêioôơuư]/, v => (v + MARK[tone]).normalize('NFC')) : rime);
  const W = {}; [['n', 'ơ'], ['l', 'ê'], ['h', 'oa'], ['s', 'ao'], ['k', 'em'], ['x', 'e'], ['b', 'ong', S], ['m', 'u', NG], ['d', 'u', H], ['c', 'ơ', H], ['đ', 'en', H], ['ph', 'ơ', R], ['k', 'eo', Z], ['d', 'ưa'], ['d', 'ưa', H], ['d', 'ưa', S], ['c', 'a', S], ['c', 'a', H], ['c', 'a', R], ['b', 'o', H], ['b', 'o', S], ['b', 'o', R],
    ['m', 'eo', H], ['v', 'oi'], ['th', 'o', R], ['g', 'âu', S], ['ch', 'o', S], ['h', 'eo'], ['c', 'ao', S]].forEach(([on, rime, tone = '']) => { const w = put(on, rime, tone); W[w] = { w, on, rime, tone }; });

  // ---------- kho câu
  const CAST = {          // [tiếng, các âm đầu, các vần, các dấu]. Đã xem mọi cách ghép, không ra tiếng xấu
    1: [['nơ', ['n', 'b'], ['ơ', 'a']], ['lê', ['l', 'm'], ['ê', 'e']], ['hoa', ['h', 'l'], ['oa', 'eo']], ['sao', ['s', 'b'], ['ao', 'oi']]],
    2: [['bóng', ['b', 'v'], ['ong', 'an'], [S, H, R]], ['mũ', ['m', 't'], ['u', 'e'], [NG, H, Z]], ['dù', ['d', 't'], ['u', 'ê'], [H, R, Z]], ['cờ', ['c', 'h'], ['ơ', 'a'], [H, S, Z]]],
    3: [['bóng', ['b', 'v', 't'], ['ong', 'an', 'en'], [S, H, R]], ['mũ', ['m', 't', 'b'], ['u', 'e', 'o'], [NG, H, Z]], ['cờ', ['c', 'h', 'l'], ['ơ', 'a', 'o'], [H, S, Z]], ['đèn', ['đ', 'b', 'l'], ['en', 'an', 'ay'], [H, S, R]]],
  };
  const FOOD = { 1: [['kem', ['k', 'x'], ['em', 'e']], ['lê', ['l', 'm'], ['ê', 'e']]], 2: [['phở', ['ph', 'm'], ['ơ', 'eo'], [R, H, S]], ['kẹo', ['k', 'm'], ['eo', 'em'], [Z, H, S]]], 3: [['phở', ['ph', 'm', 'b'], ['ơ', 'eo', 'a'], [R, H, S]], ['kẹo', ['k', 'm', 'b'], ['eo', 'em', 'e'], [Z, H, S]]] };
  const XE = { 2: ['xe', ['x', 'l', 'm'], ['e', 'a', 'o']], 3: ['xe', ['x', 'l'], ['e', 'a'], ['', H], { on: 'b', rime: 'e', tone: S }] };   // mức 3: sách đang ngậm sẵn "bé", phải đổi hai chỗ
  const GAG = [{ w: 'dừa', got: 'dưa', no: 'dứa', who: 'khi' }, { w: 'cá', got: 'cà', no: 'cả', who: 'meo' }, { w: 'bò', got: 'bó', no: 'bỏ', who: 'gau' }];
  const LOST = { 1: [['bò', 'mèo', 'voi'], ['thỏ', 'gấu', 'cá'], ['chó', 'voi', 'mèo'], ['mũ', 'gấu', 'voi']], 2: [['mèo', 'voi', 'gấu'], ['bò', 'cá', 'heo'], ['thỏ', 'mũ', 'bóng'], ['cáo', 'cá', 'gấu']], 3: [['bò', 'cá', 'mũ', 'thỏ'], ['mèo', 'gấu', 'kẹo', 'thỏ'], ['cờ', 'bóng', 'mũ', 'kẹo']] };
  const LURE = {
    1: [{ r: 'o', ok: ['bò', 'thỏ', 'chó'], no: ['cá', 'gấu', 'mũ'] }, { r: 'eo', ok: ['mèo', 'heo', 'kẹo'], no: ['cá', 'gấu', 'dù'] }],
    2: [{ r: 'o', ok: ['bò', 'thỏ', 'chó'], no: ['mèo', 'voi', 'cáo', 'bóng'] }, { r: 'eo', ok: ['mèo', 'heo', 'kẹo'], no: ['bò', 'xe', 'cáo', 'voi'] }, { r: 'ơ', ok: ['nơ', 'cờ', 'phở'], no: ['bò', 'dừa', 'cá', 'thỏ'] }],
    3: [{ t: H, ok: ['bò', 'mèo', 'cờ', 'đèn'], no: ['cá', 'thỏ', 'mũ', 'kẹo', 'voi'] }, { t: S, ok: ['cá', 'gấu', 'chó', 'bóng', 'cáo'], no: ['bò', 'thỏ', 'mũ', 'kẹo', 'heo'] }],
  };

  // ---------- câu nói
  const WISH = { nơ: 'Cho mình một cái nơ thật xinh!', lê: 'Cho mình một quả lê thật to!', hoa: 'Cho mình một bông hoa thật đẹp!', sao: 'Cho mình một ngôi sao sáng!', bóng: 'Cho mình một quả bóng!', mũ: 'Cho mình một cái mũ!', dù: 'Cho mình một cái dù che mưa!', cờ: 'Cho mình một lá cờ!', dừa: 'Mình muốn uống nước dừa!', cá: 'Mình muốn một con cá thật to!', bò: 'Bác tìm con bò của bác!', kem: 'Tớ thèm kem quá!', phở: 'Tớ thèm phở quá!', kẹo: 'Tớ thèm kẹo quá!' };
  // mức 3 không dùng dù: ở nhà bé gọi là cái ô, tự đoán thì sẽ ra tiếng khác
  const RID = { bóng: 'Cái gì tròn vo, đá một cái là lăn?', mũ: 'Cái gì đội trên đầu cho khỏi nắng?', cờ: 'Cái gì treo trên cột, bay phấp phới?', đèn: 'Cái gì bật lên thì sáng cả phòng?', phở: 'Tớ thèm món có sợi dài, nước nóng, thơm phức!', kẹo: 'Tớ thèm món ngọt, bọc giấy, ngậm trong miệng!' };
  const OOPS = { dưa: 'Ơ, sao lại ra quả dưa hấu?', cà: 'Ơ, sao lại ra quả cà tím?', bó: 'Ơ, sao lại ra bó hoa?' };
  const F = {
    spell: w => { const p = W[w]; return cap([SND[p.on], p.rime, ...(p.tone ? [p.on + p.rime, p.tone] : []), w].join(', ')) + '!'; },
    feed: w => `Con cho sách ăn ${SND[W[w].on]}, rồi ăn ${W[w].rime}.`, cast: w => `Con ghép tiếng ${w} cho sách ăn nhé.`,
    onIs: o => `Con cho sách ăn âm ${SND[o]}.`, rimeIs: r => `Con cho sách ăn vần ${r}.`, toneIs: t => t ? `Con cho sách ăn dấu ${t}.` : 'Con cho sách bỏ dấu đi.',
    onNeed: w => `Tiếng ${w} cần âm ${SND[W[w].on]}.`, rimeNeed: w => `Tiếng ${w} cần vần ${W[w].rime}.`, toneNeed: w => W[w].tone ? `Tiếng ${w} cần dấu ${W[w].tone}.` : `Tiếng ${w} không có dấu.`,
    find: w => `Chữ nào là ${w}? Con tìm nhé.`, reads: w => `Chữ này đọc là ${w}.`, plus: (b, w) => `Tiếng ${b} thêm dấu gì thì thành ${w}?`, makes: (w, t) => `Thêm dấu ${t} thì thành ${put(W[w].on, W[w].rime, t)}.`,
    holdOn: w => `Âm ${SND[W[w].on]}.`, holdRime: w => `Vần ${W[w].rime}.`, holdTone: w => `Dấu ${W[w].tone}.`,
    inHand: (lv, w) => `Con đang cầm ${lv === 1 ? 'âm ' + SND[W[w].on] : lv === 2 ? 'vần ' + W[w].rime : 'dấu ' + W[w].tone}.`,
    lureR: r => `Mọt mê nhất vần ${r}. Con nhặt hết nhé.`, lureT: t => `Mọt mê nhất dấu ${t}. Con nhặt hết nhé.`, hasR: w => `Tiếng ${w} có vần ${W[w].rime}.`, needR: r => `Mình cần vần ${r}.`, hasT: w => W[w].tone ? `Tiếng ${w} có dấu ${W[w].tone}.` : `Tiếng ${w} không có dấu.`, needT: t => `Mình cần dấu ${t}.`, yum: w => cap(w) + '!',
  };
  const T = {
    knock: 'Con lại gần đánh thức quyển sách phép nhé.', wake: 'Ngoàm! Cho tớ ăn chữ, tớ nhả ra đồ thật!', guess: 'Con đoán xem là gì, rồi ghép tiếng đó nhé.',
    noOn: 'Sách chưa được ăn âm đầu.', noRime: 'Sách chưa được ăn vần.', noTone: 'Sách chưa được ăn dấu.',
    burp: 'Ợ!', ate: 'Tớ là Mọt Mập. Tớ lỡ ăn mất cái dấu rồi!', run: 'Mọt chạy mất rồi! Mình phải có xe để đuổi theo.', xe3: 'Sách đang ngậm tiếng bé. Con đổi thành tiếng xe nhé.', ride: 'Xe thật kìa! Con lên xe đuổi theo Mọt nhé.', chase: 'Mọt bò lối này này!',
    stone1: 'Ôi! Mọt ăn mất âm đầu, các bạn hóa đá rồi!', stone2: 'Ôi! Mọt ăn mất vần, các bạn hóa đá rồi!', stone3: 'Ôi! Mọt ăn mất dấu, các bạn hóa đá rồi!', back: 'Con mang chữ trả lại cho đúng bạn nhé.',
    hide: 'Mọt chui xuống đất trốn rồi.', up: 'Mọt chui lên kìa! Con lại gần hỏi xem.', hungry: 'Hu hu, tớ đói quá nên mới ăn chữ.', sorry: 'Tớ xin lỗi cả phố nhé!', yum: 'Ngon quá! Ngon hơn chữ nhiều!', free: 'Chữ bay về hết rồi! Cả phố lại đọc được!',
  };
  const story = h => [`${h} ơi, tiệm sách ma thuật của bà mở cửa rồi!`, 'Con làm phù thủy ghép chữ giúp bà nhé?'], end = 'Cám ơn phù thủy ghép chữ! Từ nay Mọt không ăn chữ nữa.';

  // ---------- hình trên nhãn
  const PATH = { [H]: 'M26 34L66 62', [S]: 'M74 34L34 62', [R]: 'M34 34Q58 12 66 32Q68 46 50 52V68', [NG]: 'M16 58Q32 26 50 46T84 36', [Z]: 'M50 50v.1' };
  const tone = (t, px = 84, c = INK) => t ? `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px"><path d="${PATH[t]}" fill="none" stroke="${c}" stroke-width="${t === Z ? 30 : 17}" stroke-linecap="round" stroke-linejoin="round"/></svg>` : `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px"><path d="M20 80L80 20" stroke="${RED}" stroke-width="13" stroke-linecap="round"/><circle cx="50" cy="50" r="38" fill="none" stroke="${RED}" stroke-width="11"/></svg>`;
  const ink = (s, c) => `<b style="color:${c}">${s}</b>`, word = (w, px = 70) => `<span style="font-size:${px}px">${ink(W[w].on, BLUE)}${ink(put('', W[w].rime, W[w].tone), RED)}</span>`;
  const COLK = { on: ['#bfe0ff', BLUE], rime: ['#ffc6ce', RED], tone: ['#ffe58f', INK] }, KS = ['on', 'rime', 'tone'];
  const cell = (k, v, w) => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:${w || 84}px;height:88px;padding:0 8px;box-sizing:border-box;border-radius:18px;border:5px ${v == null ? 'dashed' : 'solid'} ${COLK[k][1]};background:${v == null ? '#fff' : COLK[k][0]};color:${COLK[k][1]};font-size:64px">${v == null ? '' : k === 'tone' ? tone(v, 66) : v}</span>`;
  const gapBox = t => `<span style="display:inline-block;position:relative;width:58px;height:56px;border:5px dashed ${RED};border-radius:12px;background:#fff;box-sizing:border-box;margin:${t ? 30 : 0}px 3px 0">${t ? `<span style="position:absolute;left:4px;${t === Z ? 'bottom:-34px' : 'top:-46px'}">${tone(t, 42)}</span>` : ''}</span>`;
  const lack = (w, lv) => { const p = W[w]; return `<span style="display:flex;align-items:center;font-size:66px">${lv === 1 ? gapBox('') + ink(put('', p.rime, p.tone), RED) : lv === 2 ? ink(p.on, BLUE) + gapBox(p.tone) : ink(p.on, BLUE) + ink(p.rime, RED) + `<span style="display:inline-block;width:46px;height:46px;border:5px dashed ${INK};border-radius:12px;background:#fff3c0;margin-left:8px;box-sizing:border-box"></span>`}</span>`; };

  // ---------- vật 3D (to, nhìn là biết ngay)
  const glyph = (p, y, what, s, c = '#ffffff', z = 0) => p.sign(0, y, z, what, { w: s, h: s, bg: 'none', fg: c, board: false });
  const CUBE = { on: '#3f9bf0', rime: '#ff5d6e', tone: '#ffb82e' };
  const cube = (k, v, s = 1.5) => p => { p.soft(0, 0, 0, s, s, s, CUBE[k], { b: .2 }); const g = k === 'tone' && v ? `<svg viewBox="0 0 100 100"><path d="${PATH[v]}" fill="none" stroke="#fff" stroke-width="${v === Z ? 30 : 17}" stroke-linecap="round" stroke-linejoin="round"/></svg>` : v; if (g) for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * PI / 2, q => glyph(q, s * .06, g, s * .86, '#ffffff', s / 2 + .03)); };
  const flower = (p, x, y, z, c, s = 1) => { for (let i = 0; i < 6; i++) p.ball(x + cos(i * 1.047) * .42 * s, y + sin(i * 1.047) * .42 * s, z, .3 * s, c, { seg: 8, sz: .5 }); p.ball(x, y, z + .12 * s, .27 * s, '#ffd23f', { seg: 9, sz: .7 }); };
  const starPts = (p, z, r, d, c, y) => { const T3 = p.T, sh = new T3.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, q = i % 2 ? r * .5 : r; sh[i ? 'lineTo' : 'moveTo'](sin(a) * q, cos(a) * q); } p.raw(new T3.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 2 }), 0, y, z, 1, 1, 1, c); };
  const ART = {
    nơ: p => { for (const s of [-1, 1]) { p.ball(s * .85, 1.5, 0, .82, '#ff5d8f', { seg: 14, sy: .8, sz: .5 }); p.ball(s * .85, 1.5, .28, .42, '#ff8fb3', { seg: 10, sy: .75, sz: .5 }); p.box(s * .42, .1, 0, .5, 1.3, .16, '#f03d78', { rz: s * .32 }); } p.ball(0, 1.5, .1, .42, '#d92a63', { seg: 12 }); },
    lê: p => { p.ball(0, .95, 0, .95, '#c6de3f', { seg: 16 }); p.ball(0, 1.75, 0, .62, '#cfe654', { seg: 14, sy: 1.1 }); p.cyl(0, 2.3, 0, .08, .5, '#7a4e2a', { seg: 6, rz: -.15 }); p.ball(.42, 2.55, 0, .4, '#4fae45', { seg: 9, sy: .3, sz: .55, rz: .3 }); for (const [x, y] of [[-.4, .8], [.3, .6], [.1, 1.2]]) p.ball(x, y, .82, .05, '#94a828', { seg: 5 }); },
    hoa: p => { p.cyl(0, 0, 0, .1, 1.6, '#4aa84e', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .45, .6, 0, .45, '#5cc54a', { seg: 9, sy: .3, sz: .5, rz: s * .5 }); flower(p, 0, 2, 0, '#ff6fa0', 1.75); },
    sao: p => { starPts(p, -.2, 1.35, .35, '#ffcf2e', 1.35); for (const s of [-1, 1]) { p.ball(s * .3, 1.5, .32, .12, INK, { seg: 8 }); p.ball(s * .52, 1.25, .28, .13, '#ff9f7a', { seg: 7, sz: .4 }); } p.box(0, 1.15, .3, .28, .07, .06, '#a8434f'); },
    kem: p => { p.cyl(0, .05, 0, .06, 1.75, '#dd9a4e', { r2: .82, seg: 14 }); for (let i = 0; i < 3; i++) p.ring(0, .7 + i * .38, 0, .32 + i * .19, .035, '#b87430', { rx: PI / 2, seg: 14 }); p.ball(0, 2.1, 0, .88, '#ff8fb5', { seg: 14 }); p.ball(0, 2.95, 0, .68, '#fff0c2', { seg: 14 }); p.ball(0, 3.65, 0, .24, '#e8283f', { seg: 9 }); },
    bóng: p => { p.ball(0, 1.1, 0, 1.1, '#ffffff', { seg: 20 }); for (let i = 0; i < 6; i++) p.raw(new p.T.SphereGeometry(1, 4, 10, i * PI / 3, PI / 6), 0, 1.1, 0, 1.12, 1.12, 1.12, ['#ff5d6e', '#3f9bf0', '#ffc933'][i % 3], { rx: .5, rz: .3 }); },
    mũ: p => { p.cyl(0, .5, 0, 1.6, .14, '#f3c95e', { seg: 24 }); p.ball(0, .6, 0, .95, '#f8d778', { seg: 16, sy: .95 }); p.cyl(0, .62, 0, .98, .3, '#ff5d6e', { seg: 18 }); flower(p, .55, .85, .85, '#ffffff', .5); },
    dù: p => { for (let i = 0; i < 8; i++) p.raw(new p.T.SphereGeometry(1, 4, 5, i * PI / 4, PI / 4, 0, PI / 2), 0, 1.75, 0, 1.7, 1.15, 1.7, i % 2 ? '#fff0c2' : '#ff5d6e', { flat: 1 }); p.ball(0, 2.95, 0, .13, '#ffcf2e', { seg: 7 }); p.cyl(0, .3, 0, .07, 1.7, '#7a4e2a', { seg: 7 }); p.ring(.22, .3, 0, .22, .07, '#7a4e2a', { seg: 12 }); },
    cờ: p => { p.cyl(-.9, 0, 0, .09, 3.2, '#c98a4b', { seg: 8 }); p.ball(-.9, 3.25, 0, .18, GOLD, { seg: 8 }); for (let i = 0; i < 6; i++) p.box(-.65 + i * .36, 1.7, sin(i * 1.1) * .14, .38, 1.35, .1, i % 2 ? '#3fb56a' : '#4fc97c', { ry: -cos(i * 1.1) * .3 }); p.at(.3, 2.35, .15, 0, q => flower(q, 0, 0, 0, '#ffffff', .75)); },
    đèn: p => { p.cyl(0, 0, 0, .8, .2, '#3f9bf0', { seg: 16 }); p.cyl(0, .15, 0, .1, 1.5, '#3f9bf0', { seg: 8 }); p.cyl(0, 1.35, 0, 1.15, 1.1, '#ffd34d', { r2: .6, seg: 18, top: '#fff3b8' }); p.cyl(0, 1.32, 0, 1.18, .12, '#ff8a3d', { seg: 18 }); for (let i = 0; i < 5; i++) { const a = -1 + i * .5; p.box(sin(a) * 1.75, 1.95 + cos(a) * 1.05, 0, .1, .42, .1, '#ffc21f', { rz: -a, flat: 1 }); } },
    phở: p => { p.cyl(0, 0, 0, .6, .2, '#ffffff', { seg: 16 }); p.cyl(0, .15, 0, .75, 1, '#ffffff', { r2: 1.55, seg: 22 }); p.cyl(0, .72, 0, 1.25, .16, '#3f7fd6', { r2: 1.34, seg: 22 }); p.disc(0, 0, 1.42, '#e8a850', 1.12, { seg: 22 }); for (let i = 0; i < 7; i++) p.ring(sin(i * 2.1) * .5, 1.16, cos(i * 2.1) * .5, .5, .07, '#fffaf0', { rx: PI / 2, seg: 14 }); for (const [x, z] of [[-.65, .4], [.1, .65], [.65, .1]]) p.ball(x, 1.27, z, .34, '#a85c44', { seg: 9, sy: .3 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.7) * .8, 1.3, sin(i * 1.7) * .7, .13, '#4fae45', { seg: 6, sy: .4 }); for (const s of [0, 1]) p.cyl(.5 + s * .22, 1.1, -.3, .06, 1.9, '#c0532f', { seg: 6, rz: -.75, rx: -.2 }); },
    kẹo: p => { p.ball(0, 1.1, 0, .92, '#ff5d8f', { seg: 16 }); for (let i = 0; i < 3; i++) p.ring(-.42 + i * .42, 1.1, 0, i === 1 ? .9 : .8, .1, '#ffffff', { ry: PI / 2, seg: 18 }); for (const s of [-1, 1]) { p.cone(s * 1.55, 1.1, 0, .62, .85, '#ffcf2e', { rz: s * PI / 2, seg: 8 }); p.ball(s * .98, 1.1, 0, .2, '#ff9f2e', { seg: 7 }); } },
    dừa: p => { p.ball(0, 1.05, 0, 1.08, '#5cb84c', { seg: 16 }); p.cyl(0, 1.75, 0, .82, .26, '#fff8e6', { seg: 16, r2: .62 }); p.disc(0, 0, .48, '#cdeffa', 2.04, { seg: 14 }); p.cyl(.15, 1.9, 0, .08, 1.2, '#ff5d6e', { seg: 7, rz: -.25 }); p.cyl(-.45, 1.9, -.2, .04, 1, '#c98a4b', { seg: 5 }); p.cone(-.45, 2.7, -.2, .6, .35, '#ffb82e', { seg: 10 }); },
    dưa: p => { p.ball(0, 1.1, 0, 1.1, '#3f9e45', { seg: 20, sz: 1, sy: .95 }); for (let i = 0; i < 9; i++) p.raw(new p.T.SphereGeometry(1, 3, 10, i * PI / 4.5, PI / 11), 0, 1.1, 0, 1.12, 1.07, 1.12, '#1f6a30'); p.cyl(0, 2.08, 0, .07, .4, '#7a9a3a', { seg: 6, rz: .4 }); p.raw(new p.T.CircleGeometry(.62, 18, PI, PI), 0, 1.35, 1.13, 1, 1, 1, '#ff5566', { flat: 1 }); for (const [x, y] of [[-.25, 1.15], [.05, 1], [.28, 1.17]]) p.ball(x, y, 1.15, .055, INK, { seg: 5 }); },
    cá: p => { p.ball(0, 1.15, 0, 1.1, '#ff9a3d', { seg: 18, sy: .72, sz: .5 }); p.ball(-.1, .95, .12, .8, '#ffd08a', { seg: 14, sy: .55, sz: .5 }); for (const s of [-1, 1]) p.cone(1.05, 1.15, 0, .5, 1, '#ff6f3d', { rz: -PI / 2 + s * .5, seg: 4 }); p.ball(.05, 1.85, 0, .5, '#ff6f3d', { seg: 9, sy: .5, sz: .2 }); p.ball(.15, 1.05, .52, .32, '#ff6f3d', { seg: 8, sy: .6, sz: .25 }); p.ball(-.62, 1.35, .42, .2, '#ffffff', { seg: 9 }); p.ball(-.64, 1.35, .58, .11, INK, { seg: 8 }); p.ball(-1.08, 1.05, 0, .16, '#ff6f7f', { seg: 8 }); },
    cà: p => { p.ball(0, .95, 0, .95, '#6b3fa0', { seg: 16 }); p.ball(.12, 1.75, 0, .62, '#7548ad', { seg: 14, sy: 1.15 }); p.ball(-.35, 1.2, .78, .16, '#b99be0', { seg: 7, sy: 2 }); p.cone(.16, 2.2, 0, .6, .4, '#4fae45', { seg: 6 }); p.cyl(.18, 2.45, 0, .1, .5, '#4fae45', { seg: 6, rz: -.2 }); },
    bó: p => { p.cone(0, 1.55, 0, .95, 1.6, '#ffd3e0', { rx: PI, seg: 14 }); p.ring(0, .75, 0, .5, .1, '#ff5d8f', { rx: PI / 2, seg: 14 }); [[0, 2.1, .4, '#ff5d6e'], [-.65, 1.85, .3, '#ffffff'], [.65, 1.85, .3, '#b48cff'], [-.35, 2.5, 0, '#ff9f43'], [.4, 2.5, 0, '#ff8fb5']].forEach(([x, y, z, c]) => flower(p, x, y, z, c, .85)); },
    xe: p => { p.soft(0, .4, 0, 2.6, .8, 1.3, '#ff5d6e', { b: .2 }); p.soft(-.1, 1.05, 0, 1.4, .75, 1.15, '#bfe8ff', { b: .2 }); p.box(-.1, 1.75, 0, 1.45, .12, 1.2, '#ff5d6e'); for (const x of [-.8, .8]) for (const s of [-1, 1]) { p.cyl(x, .42, s * .62 - .12, .42, .24, INK, { rx: PI / 2, seg: 14 }); p.ball(x, .42, s * .78, .18, '#ffffff', { seg: 7, sz: .3 }); } p.ball(1.28, .8, .4, .15, '#fff3a0', { seg: 7 }); },
  };
  const BEAST = { bò: ['cow', '#ffffff', p => { for (const [x, y, z] of [[-.3, 1.2, .3], [.3, .85, .36], [.1, 1.2, -.4]]) p.ball(x, y, z, .2, '#5a4034', { seg: 7, sz: .6 }); }, p => { for (const s of [-1, 1]) p.cone(s * .32, 1.02, 0, .12, .36, '#f0d9a8', { seg: 7, rz: -s * .35 }); p.ball(-.28, .82, .42, .2, '#5a4034', { seg: 8, sz: .5 }); }], mèo: ['cat', '#ffdc7a'], voi: ['elephant', '#a9b8cc'], thỏ: ['rabbit', '#f4ece6'], gấu: ['bear', '#a8744a'], chó: ['dog', '#d9a066'], heo: ['pig', '#ffb3c4'], cáo: ['fox', '#ff8a3d'] };
  const tall = (w, y, s) => y + (w === 'thỏ' ? 1.2 : BEAST[w] ? .4 : 0) * s;      // nhãn cao hơn tai, sừng, để bé nhận ra con gì
  const LOOK = { khi: { kind: 'monkey', top: '#57bf62', bottom: '#ff9f43' }, meo: { kind: 'cat', top: '#3fa9f5', bottom: '#ffd23f', hat: 'bow', hatColor: '#ff5d8f' }, gau: { kind: 'bear', top: '#5a8fd8', bottom: '#5a8fd8', hat: 'straw', hatColor: '#ff5d5d' }, vit: { kind: 'duck', top: '#ff7a6b', bottom: '#ffffff' }, ech: { kind: 'frog', top: '#ffd23f', bottom: '#ff7a6b' }, truc: { kind: 'panda', top: '#b48cff', bottom: '#5b6ad0' } };

  // quyển sách phép: bìa dưới và ruột sách; nắp là bìa trên, mở ra như cái miệng
  const bookLow = p => {
    p.box(0, 0, 0, 6.6, .5, 4.4, '#b9774a'); p.box(0, .08, 2.21, 6.2, .32, .05, '#e2a65a'); p.box(0, .5, 0, 6.2, .24, 4.1, PUR); p.box(0, .74, -.05, 5.8, .95, 3.8, CREAM); for (let i = 1; i < 5; i++) p.box(0, .74 + i * .19, -.03, 5.84, .04, 3.84, '#e3cf9f'); p.box(0, .5, -2, 6.2, 1.6, .3, '#5f46b8');
    p.slab(0, 0, 5.2, 3.3, '#ffb0c0', 1.73); p.ball(0, 1.74, .9, 1.05, '#ff6f86', { seg: 14, sy: .2, sz: 1.35 }); p.box(0, 1.25, 1.88, .9, .55, .12, '#ff6f86'); for (const s of [-1, 1]) p.ball(s * 3.1, .62, 2.05, .22, GOLD, { seg: 8 });
  };
  const PAGE = `<svg viewBox="0 0 160 100"><rect width="160" height="100" rx="6" fill="#fff4d8"/><path d="M30 78A50 50 0 0 1 130 78" fill="none" stroke="#ff8fa3" stroke-width="11"/><path d="M41 78A39 39 0 0 1 119 78" fill="none" stroke="#ffcf45" stroke-width="11"/><path d="M52 78A28 28 0 0 1 108 78" fill="none" stroke="#6cc4f5" stroke-width="11"/></svg>`;
  const bookLid = p => {
    p.sign(0, -.04, .2, PAGE, { w: 5.5, h: 3.5, rx: PI / 2 });
    p.box(0, 0, 1.95, 5.8, .75, 3.8, CREAM); for (let i = 1; i < 4; i++) p.box(0, i * .18, 1.97, 5.84, .04, 3.84, '#e3cf9f'); p.box(0, .75, 2, 6.2, .26, 4.1, PUR); for (const s of [-1, 1]) for (const z of [.35, 3.6]) p.box(s * 2.75, .78, z, .7, .27, .75, GOLD);
    for (const s of [-1, 1]) { p.ball(s * 1.05, 1.55, 3.2, .82, '#ffffff', { seg: 16 }); p.ball(s * .95, 1.55, 3.86, .36, INK, { seg: 12 }); p.ball(s * .84, 1.72, 4.16, .12, '#ffffff', { seg: 7, flat: 1 }); p.box(s * 1.1, 2.42, 3.4, 1.05, .16, .3, '#4a358f', { rz: -s * .2 }); p.ball(s * 2.35, .4, 3.8, .32, '#ff9fb2', { seg: 9, sz: .4 }); }
    p.at(0, 1.02, 1.3, 0, q => { q.raw(new q.T.CylinderGeometry(.95, .95, .06, 5), 0, 0, 0, 1, 1, 1, GOLD, { ry: PI }); });
  };
  const worm = p => {
    const g = ['#8fd957', '#75c545'];
    for (let i = 3; i > 0; i--) p.part(0, .75 - i * .06, -i * .95, q => { q.ball(0, 0, 0, .82 - i * .06, g[i % 2], { seg: 12 }); for (const s of [-1, 1]) q.ball(s * .5, -.6, .1, .2, '#ff9f43', { seg: 6 }); if (i === 3) q.cone(0, .1, -.6, .2, .5, g[1], { rx: -1.2, seg: 7 }); }, (a, t) => { a.position.y = .75 - i * .06 + Math.abs(sin(t * 5 + i * .9)) * .28; });
    p.part(0, 1.2, .1, q => {
      q.ball(0, 0, 0, 1.12, g[0], { seg: 18 }); q.ball(0, -.45, .55, .72, '#d3f5a8', { seg: 12, sz: .8 });
      for (const s of [-1, 1]) { q.ball(s * .4, .38, .86, .33, '#ffffff', { seg: 11 }); q.ball(s * .37, .38, 1.13, .17, INK, { seg: 9 }); q.ball(s * .31, .46, 1.27, .055, '#ffffff', { seg: 5 }); q.ring(s * .43, .38, 1.12, .42, .06, '#ff4d5e', { seg: 16 }); q.ball(s * .8, -.08, .78, .19, '#ff9fb2', { seg: 8, sz: .5 }); q.cyl(s * .35, .9, 0, .05, .75, '#4f9e30', { seg: 6, rz: -s * .35 }); q.ball(s * .62, 1.65, 0, .19, GOLD, { seg: 8 }); }
      q.box(0, .36, 1.18, .12, .08, .06, '#ff4d5e'); q.ball(0, -.32, 1.1, .3, '#a8434f', { seg: 10, sy: .6, sz: .4 }); q.ball(0, -.4, 1.17, .17, '#ff8fa0', { seg: 7, sy: .5, sz: .4 });
    }, (a, t) => { a.position.y = 1.2 + sin(t * 3) * .08; a.rotation.z = sin(t * 2.2) * .07; });
  };
  const wizHat = p => { p.cyl(0, 0, 0, 1.02, .1, PUR, { seg: 20 }); p.cyl(0, .08, 0, .64, .26, GOLD, { r2: .6, seg: 16 }); p.cyl(0, .3, 0, .6, .85, PUR, { r2: .32, seg: 16 }); p.cone(.08, 1.1, 0, .33, .75, '#8f74ea', { seg: 12, rz: -.28 }); p.ball(.3, 1.82, 0, .15, GOLD, { seg: 8 }); for (const [a, y] of [[0, .5], [.9, .75], [-.9, .7]]) p.ball(sin(a) * .5, y, cos(a) * .5, .1, '#fff3a0', { seg: 6, flat: 1 }); };

  async function steps(m, lv) {
    const B = C.blocks.library, bx = B.x, bz = B.z, quiet = p => { p.catch(() => {}); return p; }, thaw = () => { while (C.player.frozen) C.freeze(false); };
    const hat = () => m.carry({ build: wizHat }), burpAt = (x, y, z) => { const l = m.label('<div class="CT-c" style="background:#d9ffc9;font-size:88px">Ợ!</div>', { x, y, z }, { far: 300, ref: 22, max: 1.1 }); quiet(m.nap(2200).then(() => l.remove())); };

    // ---- một vật thật: đồ vẽ hoặc con thú biết cử động. stone: hoá đá xám; at: đi theo bệ của câu hỏi
    const thing = (w, x, z, o = {}) => {
      const be = BEAST[w], look = o.look || (be && { kind: be[0], color: be[1], top: be[1], bottom: be[1], sleeve: be[1], extraBody: be[2], extraHead: be[3] }), r = m.prop(look ? () => {} : ART[w], x, o.y || 0, z, { s: o.s || (look ? 1.1 : 1), sr: 1.1 }), v = look && C.villager(look); r.w = w; r.anim = 'idle'; r.seed = Math.random() * 6; if (v) r.g.add(v.g);
      const k = t => { if (r.at) { r.g.visible = !!r.at.parent; r.g.position.x += (r.at.position.x - r.g.position.x) * .2; r.g.position.z += (r.at.position.z - (r.dz || 0) - r.g.position.z) * .2; } if (r.still) return; if (v) v.pose(r.anim, t + r.seed); else if (r.float) { r.g.rotation.y = sin(t * 1.4 + r.seed) * .35; r.g.position.y = r.y0 + Math.abs(sin(t * 2.4 + r.seed)) * .22; } }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); const kill = r.remove; r.remove = () => { C.W.ticks.delete(k); kill(); };
      const cols = []; r.g.traverse(q => { const c = q.geometry && q.geometry.attributes.color; if (c) cols.push([c, c.array.slice()]); });
      r.stone = on => { r.still = on; for (const [c, was] of cols) { for (let i = 0; i < was.length; i += 3) { const L = (was[i] * .3 + was[i + 1] * .55 + was[i + 2] * .15) * .55 + .16; for (let j = 0; j < 3; j++) c.array[i + j] = on ? L * [.95, 1, 1.12][j] * .7 + was[i + j] * .3 : was[i + j]; } c.needsUpdate = true; } };
      r.go = async (tx, tz, ms = 1200) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = 0; r.anim = 'idle'; };
      return r;
    };
    const tell = async (g, l) => { g.anim = 'talk'; try { await m.say(l, 'khach'); } finally { g.anim = 'idle'; } };

    // ---- quyển sách phép
    const mkBook = (x, y, z) => {
      const b = m.prop(bookLow, x, y, z, { sr: 3.6 }), lid = m.prop(bookLid, 0, 0, 0, { shadow: false }); b.g.add(lid.g); lid.g.position.set(0, 1.76, -2); b.open = .06; b.now = .06; b.flap = false;
      const k = t => { b.now += ((b.flap ? .55 + sin(t * 16) * .45 : b.open + (b.open > .3 ? sin(t * 3) * .04 : 0)) - b.now) * .25; lid.g.rotation.x = -b.now; }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k));
      b.shake = ms => m.tween(ms, u => { b.g.rotation.z = sin(u * 40) * .05 * (1 - u); b.g.position.y = b.y0 + Math.abs(sin(u * 22)) * .25 * (1 - u); }).then(() => { b.g.rotation.z = 0; b.g.position.y = b.y0; });
      b.eat = async (kd, v, from = C.player) => { b.open = .75; const c = m.prop(cube(kd, v), from.x, from.y || 1.2, from.z, { shadow: false }); await c.move(b.x, 1.9, b.z + .6, 520, 2.4); c.remove(); G.sfx('pop'); b.open = .02; await m.nap(170); b.open = .3; };
      b.spit = async (w, tx, tz, o = {}) => {                                       // nhai, rung, há to rồi nhả ra vật thật
        b.open = 0; await b.shake(700); b.open = 1.05; G.sfx('star'); const s = o.s || (BEAST[w] ? 1.1 : 1.15), r = thing(w, b.x, b.z + .8, { y: 1.8, s });
        for (let i = 0; i < 6; i++) { const a = i * 1.05, st = m.prop(p => p.ball(0, 0, 0, .28, [GOLD, '#ff8fb5', '#8fd3ff'][i % 3], { seg: 7, flat: 1 }), b.x, 2.6, b.z + .8, { shadow: false }); quiet(st.move(b.x + cos(a) * 4, 4.2 + sin(a) * 2, b.z + 1, 650).then(() => st.remove())); }
        quiet(m.tween(500, u => r.g.scale.setScalar(s * Math.max(.1, u)))); await r.move(tx, 0, tz, 850, o.arc || 3.4); G.sfx('pop'); r.float = !BEAST[w]; b.open = .3; return r;
      };
      return b;
    };

    // ---- PHÉP GHÉP TIẾNG: đi qua các ô chữ, chữ bay vào miệng sách. o: { at, book, ask, dest }
    const cast = async ([w, ons, rs, ts, pre], o) => {
      const p = W[w], ks = ts ? KS : KS.slice(0, 2), sets = { on: ons, rime: rs, tone: ts }, b = o.book, at = o.at; let st = {}, out = null; const start = () => { st = { ...(pre || {}) }; draw(); };
      const lab = m.label('<div class="CT-c" style="padding:6px 14px"></div>', { x: at.x, y: 5.7, z: b.z }, { far: 300, ref: 24, min: .7, max: 1.05 }), draw = () => { lab.el.firstChild.innerHTML = `<span style="display:flex;gap:10px">${ks.map(k => cell(k, st[k])).join('')}</span>`; };
      const cx = ks.length === 3 ? [-7, 0, 7] : [-4, 4], right = k => (st[k] == null ? null : st[k]) === p[k], fail = () => ks.find(k => !right(k));
      const zones = ks.map((k, i) => m.prop(q => { q.soft(0, -.12, 0, 6.3, .2, 1.4 + sets[k].length * 3.3, INK, { b: .06 }); q.soft(0, -.1, 0, 6, .2, 1.1 + sets[k].length * 3.3, COLK[k][0], { b: .06 }); }, at.x + cx[i], 0, at.z - 4.4 + (sets[k].length - 1) * 1.65, { shadow: false }));
      const set = (k, v) => { st[k] = v; draw(); return quiet(b.eat(k, v)); };
      await m.make({ key: `${o.key || 'ghep'}-${w}`, label: pre ? `Đổi tiếng ${put(pre.on, pre.rime, pre.tone)} thành ${w}` : `Ghép tiếng ${w}`, at, shot: { x: 0, z: -3.6, y: 2.6, dist: 24, pitch: .6 }, okAt: [ks.length === 3 ? 9.8 : 9, 4.6],
        build(api) { ks.forEach((k, i) => G.shuffle(sets[k]).forEach((v, j) => api.pad(cx[i] + (j % 2 ? 1.05 : -1.05), -4.4 + j * 3.3, k === 'tone' ? tone(v, 74) : `<span style="color:${COLK[k][1]};font-size:66px">${v}</span>`, () => { set(k, v); }, { color: CUBE[k], y: 1.1, r: 1.6 }))); start(); },
        check: () => { const k = fail(); return k ? { k, v: st[k] } : true; }, reset: () => { start(); for (let i = 0; i < 4; i++) { const f = m.prop(q => q.ball(0, 0, 0, .5, '#c9c4d6', { seg: 8 }), b.x + (i - 1.5) * .9, 2.4, b.z + 1, { shadow: false }); quiet(f.move(f.x, 5 + i % 2, f.z, 800).then(() => f.remove())); } }, wrong: () => { start(); ks.forEach(k => { st[k] = p[k]; }); const k = pick(ks); st[k] = sets[k].find(v => v !== p[k]); draw(); },
        solve: async fast => { start(); for (const k of ks) if (!right(k)) { if (fast) { st[k] = p[k]; draw(); } else { await set(k, p[k]); await m.nap(350); } } },
        ask: o.ask, explain: r => pre && r.v === pre[r.k] ? [F[r.k + 'Need'](w)] : [r.v == null ? T[{ on: 'noOn', rime: 'noRime', tone: 'noTone' }[r.k]] : F[r.k + 'Is'](r.v), F[r.k + 'Need'](w)], brief: () => m.say(F.spell(w)),
        after: async () => { zones.forEach(z => z.remove()); lab.el.firstChild.innerHTML = word(w, 84); const say = quiet(m.say(F.spell(w))); if (o.dest) out = await b.spit(w, o.dest[0], o.dest[1], o); else { b.open = 0; await b.shake(700); b.open = 1.05; } await say; } });
      lab.remove(); return out;
    };

    // ===== mở tiệm: đánh thức quyển sách phép
    const book = mkBook(bx, 0, bz - .7), at = { x: bx, z: bz + 8 }; hat();
    await m.go({ x: bx, z: bz + 4.4 }, { say: T.knock, icon: '📖', r: 2.6 });
    C.freeze(true); m.shot({ x: bx, z: bz + .4, y: 2.4, yaw: 0, dist: 13, pitch: .3 }); G.sfx('pop'); C.player.yaw = PI; quiet(book.shake(900)); book.open = .85; const g1 = thing('', bx - 14, bz + 3, { look: LOOK[pick(['vit', 'ech', 'truc'])] }); quiet(g1.go(bx - 6.6, bz - .2, 1600)); await m.say(T.wake, 'sach'); book.open = .3;

    // ===== 1. phép đầu tiên cho vị khách
    const q1 = pick(CAST[lv]), w1 = q1[0], t1 = await cast(q1, { at, book, dest: [bx - 4.6, bz + 2.4], ask: async () => { await tell(g1, lv === 3 ? RID[w1] : WISH[w1]); await m.say(lv === 1 ? F.feed(w1) : lv === 2 ? F.cast(w1) : T.guess); } });
    g1.anim = 'cheer'; await m.nap(900); quiet(Promise.all([g1.go(bx - 15, bz + 12, 1900), t1.move(bx - 14, 0, bz + 13, 1900)]).then(() => { g1.remove(); t1.remove(); }));

    // ===== 2. Mọt Mập ăn vụng dấu: phép ra đồ sai
    const gg = pick(GAG), base = W[gg.w].on + W[gg.w].rime, g2 = thing('', bx - 14, bz + 2, { look: LOOK[gg.who] }), gx = bx - 6.4, gz = bz + .6; const wm = m.prop(worm, bx + 6.5, -4, bz - .6, { s: 1.15, ry: -.35, sr: 1.8 }); wm.g.visible = false;
    C.freeze(true); m.shot({ x: bx - .4, z: bz + .6, y: 2.6, yaw: 0, dist: 16.5, pitch: .3 }); quiet(m.walk(bx + 1.8, bz + 5.6)); await g2.go(gx, gz, 1400); await tell(g2, WISH[gg.w]);
    await book.eat('on', W[gg.w].on, { x: bx - 1, y: 6, z: bz + 3 }); await book.eat('rime', W[gg.w].rime, { x: bx, y: 6, z: bz + 3 });
    { const c = m.prop(cube('tone', W[gg.w].tone), bx + 1, 6, bz + 2, { shadow: false }); wm.g.visible = true; quiet(wm.move(bx + 6.2, 0, bz - .6, 500, 1)); await c.move(bx + 5.9, 1.4, bz + .8, 750, 1.4); c.remove(); G.sfx('pop'); }        // dấu bay lạc vào miệng Mọt
    const big = await book.spit(gg.got, gx, gz + .1, { s: 1.75, arc: 5 }); big.float = false; quiet(g2.move(gx, 3.5, gz - .2, 380, 1.8)); quiet(big.move(gx, 0, gz + .1, 300, .3)); G.sfx('pop'); await m.say(OOPS[gg.got]);
    burpAt(bx + 6.2, 4.6, bz + .4); quiet(m.tween(700, u => { wm.g.scale.setScalar(1.15 * (1 + sin(u * PI) * .3)); })); await m.say(T.burp, 'mot'); await m.say(T.ate, 'mot');
    quiet(Promise.all([wm.move(bx + 10.4, 0, bz + .4, 600), big.move(bx - 9.8, 0, bz + 1.4, 600), g2.move(bx - 9.8, 3.5, bz + 1.1, 600)]));
    const words = lv === 3 ? some([H, S, R, Z].filter(t => t !== W[gg.w].tone), 2).concat(W[gg.w].tone).map(t => ({ ok: t === W[gg.w].tone, t, html: tone(t, 110) })) : [gg.w, gg.got, ...(lv === 2 ? [gg.no] : [])].map(w => ({ ok: w === gg.w, w, html: word(w, 88) }));
    let real = null; await m.choose({ key: `dau-${gg.w}`, label: lv === 3 ? `${base} thêm dấu gì thành ${gg.w}` : `Tìm chữ ${gg.w}`, options: words, ask: () => m.say(lv === 3 ? F.plus(base, gg.w) : F.find(gg.w)), explain: o => [lv === 3 ? F.makes(gg.w, o.t) : F.reads(o.w), F.toneNeed(gg.w)],
      after: async () => { const say = quiet(m.say(F.spell(gg.w))); quiet(big.move(bx - 16, 0, bz + 7, 1300, 2).then(() => big.remove())); quiet(g2.move(bx - 7.4, 0, gz, 600)); real = await book.spit(gg.w, bx - 3.9, bz + 3, { s: 1.4 }); g2.anim = 'cheer'; await say; } });

    // ===== 3. Mọt bỏ chạy. Ghép tiếng xe để có xe thật
    C.freeze(true); m.shot({ x: bx + 3, z: bz + 3, y: 2, yaw: 0, dist: 18, pitch: .34 }); quiet(wm.move(bx + 9, 0, bz + 4, 600).then(() => { wm.g.rotation.y = 1.2; return wm.move(bx + 19, 0, bz + 8, 1700); }).then(() => { wm.g.visible = false; })); await m.say(T.run);
    quiet(Promise.all([g2.go(bx - 15, bz + 11, 1700), real.move(bx - 14, 0, bz + 12, 1700)]).then(() => { g2.remove(); real.remove(); }));
    if (lv > 1) await cast(XE[lv], { at, book, key: 'xe', ask: () => m.say(lv === 2 ? F.cast('xe') : T.xe3) }); else { quiet(book.shake(700)); book.open = 1.05; G.sfx('star'); }
    m.shot(null); thaw(); quiet(m.nap(2500).then(() => { book.open = .1; }));
    const to = pick(['school', 'home', 'farm']), D = C.blocks[to], dx = D.x, dz = D.z; await m.ride('buggy', { say: T.ride, at: { x: bx + 1, z: bz + 7 } });
    await m.go({ x: dx + 12.5, z: dz + 20.6 }, { say: T.chase, icon: '🐛', r: 5.5 }); m.unride(); await m.go({ x: dx, z: dz + 11.5 });

    // ===== 4. các bạn hoá đá: trả đúng âm đầu, vần hoặc dấu
    const set = G.shuffle(pick(LOST[lv])), n = set.length, gap = n > 3 ? 5.4 : 6.6, stones = set.map((w, i) => { const r = thing(w, dx + (i - (n - 1) / 2) * gap, dz + 1.9, { s: 1.35 }); r.dz = 2.3; r.float = true; return r; });
    C.freeze(true); m.shot({ x: dx, z: dz + 2, y: 2, yaw: 0, dist: 17, pitch: .3 }); wm.x = dx - 13; wm.z = dz + 3.4; wm.g.visible = true; wm.g.rotation.y = PI / 2; const say4 = quiet(m.say(T['stone' + lv])); let done = 0;
    const eatUp = t => { stones.forEach(s => { if (!s.still && wm.g.position.x > s.x - .5) { s.stone(true); G.sfx('pop'); done++; } }); }; C.W.ticks.add(eatUp); m.clean(() => C.W.ticks.delete(eatUp)); await wm.move(dx + 13, 0, dz + 3.8, 2300); C.W.ticks.delete(eatUp); stones.forEach(s => s.still || s.stone(true)); wm.g.visible = false; await say4;
    const piece = w => lv === 1 ? ['on', W[w].on] : lv === 2 ? ['rime', W[w].rime] : ['tone', W[w].tone], hold = w => F[['', 'holdOn', 'holdRime', 'holdTone'][lv]](w), need = w => F[['', 'onNeed', 'rimeNeed', 'toneNeed'][lv]](w);
    await m.sort({ key: 'tra-' + set.slice().sort().join('-'), label: `Trả ${['', 'âm đầu', 'vần', 'dấu'][lv]}: ${set.join(', ')}`, at: { x: dx, z: dz + 8 }, gap, shot: { x: dx, z: dz + 5.6, y: set.includes('thỏ') ? 3 : 2.4, dist: n > 3 || set.includes('thỏ') ? 23 : 20, pitch: .42 },
      bins: set.map((w, i) => ({ id: w, y: tall(w, 5, 1.35), html: lack(w, lv), build: p => p.part(0, 0, 0, () => {}, g => { stones[i].at = g.parent; }) })), items: set.map(w => ({ bin: w, build: cube(...piece(w), 1.5) })),
      ask: T.back, show: it => m.say(hold(it.bin)), explain: (it, o) => [F.inHand(lv, it.bin), need(o.id)], brief: it => [need(it.bin)], placed: async (it, api) => { api.bins[set.indexOf(it.bin)].innerHTML = word(it.bin, 74); const s = stones[set.indexOf(it.bin)]; s.stone(false); s.anim = 'cheer'; G.sfx('star'); await m.say(F.spell(it.bin)); s.anim = 'idle'; } });
    stones.forEach((s, i) => { s.at = null; s.g.visible = true; s.x = s.g.position.x; s.z = s.g.position.z; s.home = [dx + (i % 2 ? 1 : -1) * (i > 1 ? 11 : 7.4), dz + (i > 1 ? 3 : 1)]; quiet(s.move(dx + (i % 2 ? 1 : -1) * 24, 0, dz + 6 + i, 1600).then(() => { s.g.visible = false; })); });

    // ===== 5. dụ Mọt: nhặt mọi thứ có vần (mức 3: dấu) nó thích
    hat(); const L = pick(LURE[lv]), spots = [[-9.6, 3.4], [-3.1, 3.2], [3.1, 3.2], [9.6, 3.4], [-6, 9.4], [0, 8.8], [6, 9.4]].map(([x, z]) => ({ x: dx + x, z: dz + z })), good = some(L.ok, 3), its = [...good.map(w => [w, true]), ...some(L.no, lv === 1 ? 2 : lv + 1).map(w => [w, false])].map(([w, ok]) => { const r = thing(w, dx, dz + 5, { s: BEAST[w] ? .95 : .85 }); r.float = true; r.g.visible = false; return { ok, w, r, y: tall(w, 2.9, .8), html: lv === 3 ? `<span>${ink(W[w].on, BLUE)}${ink(W[w].rime, RED)}</span>` : word(w, 56), build: p => p.part(0, 0, 0, () => {}, g => { r.at = g.parent; }) }; });
    const sp = its.length > 5 ? spots : [spots[0], spots[1], spots[2], spots[3], spots[5]];
    await m.collect({ key: lv === 3 ? 'dau-' + TONES.indexOf(L.t) : 'van-' + L.r, label: lv === 3 ? `Nhặt tiếng có dấu ${L.t}` : `Nhặt tiếng có vần ${L.r}`, at: { x: dx, z: dz + 8 }, spots: G.shuffle(sp).slice(0, its.length), items: its, shot: { x: dx, z: dz + 7, y: 1.6, yaw: 0, dist: 22, pitch: .56 },
      ask: again => m.say([...(again ? [] : [T.hide]), lv === 3 ? F.lureT(L.t) : F.lureR(L.r)]), explain: o => lv === 3 ? [F.hasT(o.w), F.needT(L.t)] : [F.hasR(o.w), F.needR(L.r)], found: o => m.say(F.yum(o.w)) });
    its.forEach(i => i.r.remove());

    // ===== 6. Mọt đói bụng: sách bay tới, con ghép món ngon cho Mọt
    const at2 = { x: dx, z: dz + 10.5 }, mx = dx + 6.8, mz = dz + 2.6, soil = m.prop(p => { p.ball(0, 0, 0, 2.1, '#a06a42', { seg: 14, sy: .3 }); p.disc(0, 0, 1.1, '#5a3a26', .5, { seg: 16 }); }, mx, 0, mz, { shadow: false });
    wm.g.visible = true; wm.g.rotation.y = -.35; wm.g.position.set(mx, -4, mz); wm.x = mx; wm.z = mz; wm.y0 = -3.86; thaw(); quiet(wm.move(mx, .1, mz, 800, 1.6)); G.sfx('pop');
    await m.go({ x: mx - 4.4, z: mz + 3.2 }, { say: T.up, icon: '❓', r: 2.2 }); soil.remove();
    C.freeze(true); m.shot({ x: dx + 3.4, z: mz + .6, y: 2.2, yaw: 0, dist: 15, pitch: .28 }); C.player.yaw = 2.4; await m.say([T.hungry, T.sorry], 'mot');
    const gran = C.who('nlibrary'); if (gran) { const h = gran.home; m.clean(() => { if (h) { gran.x = h.x; gran.z = h.z; gran.yaw = h.yaw; } gran.anim = 'idle'; }); }
    book.g.position.set(dx - 16, 9, dz - 1); book.x = dx - 16; book.z = dz - 1; book.y0 = 9.14; book.flap = true; m.shot({ x: dx, z: dz + 2, y: 3.6, yaw: 0, dist: 20, pitch: .26 }); await book.move(dx, 0, at2.z - 8.7, 1900, 1.5); book.flap = false; G.sfx('pop'); if (gran) { gran.x = dx - 13; gran.z = dz + 4.5; quiet(m.npcTo('nlibrary', dx - 11.6, dz + 5)); }
    const qf = pick(FOOD[lv].filter(q => q[0] !== w1)), wf = qf[0], fz = mz + 2.5; await wm.move(dx + 5.8, 0, mz - 1.6, 400);
    const food = await cast(qf, { at: at2, book, key: 'mon', dest: [dx + 4.7, fz + .5], s: 1.2, ask: async again => { await m.say(lv === 3 ? RID[wf] : WISH[wf], 'mot'); await m.say(lv === 1 ? F.feed(wf) : lv === 2 ? F.cast(wf) : T.guess); } });

    // ===== Mọt ăn no, ợ một cái thật to: chữ bay ra thành cầu vồng
    C.freeze(true); food.float = false; m.shot({ x: dx + 4.4, z: fz - 1, y: 2.2, yaw: 0, dist: 13, pitch: .34 }); quiet(wm.move(dx + 5.6, 1.1, mz - .4, 400)); quiet(m.walk(dx + .6, fz + 1.4)); const say6 = quiet(m.say(T.yum, 'mot'));
    if (wf === 'phở') { const nd = m.prop(p => { for (const s of [-1, 0, 1]) p.cyl(s * .12, 0, 0, .055, 1, '#fffaf0', { seg: 6 }); }, food.x + .3, 1.6, food.z - .4, { shadow: false }); await m.tween(1900, u => { nd.g.scale.set(1, Math.max(.05, 1.1 * (1 - u) + sin(u * 30) * .12), 1); nd.g.rotation.x = -.5; nd.g.rotation.z = sin(u * 34) * .25; }); nd.remove(); } else await m.tween(1700, u => { food.g.scale.setScalar(1.2 * (1 - u * .75)); food.g.rotation.z = sin(u * 30) * .15; });
    quiet(m.tween(900, u => { wm.g.scale.setScalar(1.15 + u * .5); })); await say6; food.remove();
    m.shot({ x: dx, z: dz + 3, y: 5, yaw: 0, dist: 25, pitch: .2 }); await m.nap(500); burpAt(dx + 5.6, 5.4, mz); G.sfx('win'); quiet(wm.move(dx + 5.8, 0, mz - 1, 500)); quiet(m.tween(500, u => { wm.g.scale.setScalar(1.65 - u * .5); }));
    const arc = m.prop(p => { ['#ff5d6e', '#ff9f43', '#ffd23f', '#5fcf6a', '#4aa8f5', '#9a7bea'].forEach((c, i) => p.raw(new p.T.TorusGeometry(9.6 - i * .62, .33, 6, 30, PI), 0, 0, 0, 1, 1, 1, c, { flat: 1 })); }, dx, .2, dz - .6, { shadow: false }); quiet(m.tween(1300, u => { arc.g.scale.set(u, Math.max(.01, u), 1); }));
    const fly = [['on', 'b'], ['rime', 'eo'], ['tone', S], ['on', 'm'], ['rime', 'ong'], ['tone', H], ['on', 'ph'], ['rime', 'ơ'], ['tone', R]].map(([k, v], i) => { const a = PI - (i + .5) * PI / 9, c = m.prop(cube(k, v, 1.35), dx + 5.8, 1.6, mz + 1, { shadow: false }); return c.move(dx + cos(a) * 11.2, sin(a) * 10.6 - .3, dz + .2, 1000 + i * 110, 2); }); quiet(Promise.all(fly));
    stones.forEach(s => { s.g.visible = true; s.anim = 'cheer'; quiet(s.move(s.home[0], 0, s.home[1], 1500)); }); if (gran) gran.anim = 'cheer'; await m.say(T.burp, 'mot'); quiet(m.walk(dx, dz + 7.5).then(() => { C.player.yaw = 0; })); m.play('cheer', 1600).catch(() => {}); await m.say(T.free);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(WISH), ...Object.values(RID), ...Object.values(OOPS)];
    for (const w in W) o.push(F.spell(w), F.feed(w), F.cast(w), F.onNeed(w), F.rimeNeed(w), F.toneNeed(w), F.holdOn(w), F.holdRime(w), F.inHand(1, w), F.inHand(2, w), ...(W[w].tone ? [F.holdTone(w), F.inHand(3, w)] : []), F.hasR(w), F.hasT(w), F.yum(w));
    for (const k in SND) o.push(F.onIs(k)); for (const [, , rs] of [...Object.values(CAST).flat(), ...Object.values(FOOD).flat(), ...Object.values(XE)]) rs.forEach(r => o.push(F.rimeIs(r))); for (const t of ['', ...TONES]) o.push(F.toneIs(t));
    for (const g of GAG) { const b = W[g.w].on + W[g.w].rime; o.push(F.find(g.w), F.plus(b, g.w)); [g.w, g.got, g.no].forEach(w => o.push(F.reads(w))); TONES.forEach(t => o.push(F.makes(g.w, t))); }
    for (const l of Object.values(LURE).flat()) o.push(...(l.r ? [F.lureR(l.r), F.needR(l.r)] : [F.lureT(l.t), F.needT(l.t)])); return [...new Set(o)];
  };

  C.mission({ id: 'vandau2', kid: 'bum', area: 'tv', skill: 'tv.van', title: 'Quyển sách háu ăn', icon: '🪄', giver: 'nlibrary', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Ngôi nhà của khách bí mật": thử vật liệu, xây tường chịu gió, đi ga lấy đồ trong suốt, lợp mái, thử mưa, rồi phát hiện vị khách chính là một đám mây con
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (a, n) => G.shuffle(a).slice(0, n), range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ---------- vật liệu và đồ vật: t tên, m chất liệu, c cứng, w thấm nước, s nhìn xuyên qua được, g gập lại được (mềm mà không gập thì bóp bẹp)
  const O = {
    khan: { t: 'khăn bông', w: 1, g: 1 }, giay: { t: 'tờ giấy', w: 1, g: 1 }, botbien: { t: 'miếng bọt biển', w: 1 }, tat: { t: 'chiếc tất', w: 1, g: 1 },
    aomua: { t: 'áo mưa', w: 0, g: 1 }, bat: { t: 'tấm bạt nhựa', w: 0, g: 1 }, nilong: { t: 'túi ni lông trong', w: 0, g: 1, s: 1 }, bong: { t: 'quả bóng bay', w: 0 },
    kinh: { t: 'tấm kính', w: 0, c: 1, s: 1 }, ton: { t: 'tấm tôn', w: 0, c: 1 }, ngoi: { t: 'viên ngói', w: 0, c: 1 }, gach: { t: 'viên gạch', c: 1 }, go: { t: 'tấm gỗ', c: 1 },
    xo: { t: 'cái xô nhựa', w: 0, c: 1 }, chau: { t: 'cái chậu nhựa', w: 0, c: 1 }, xosat: { t: 'cái xô sắt', w: 0, c: 1 },
    ly: { t: 'cái cốc', m: 'tt', w: 0, c: 1, s: 1 }, lo: { t: 'cái lọ', m: 'tt', w: 0, c: 1, s: 1 }, chai: { t: 'cái chai', m: 'tt', w: 0, c: 1, s: 1 },
    noi: { t: 'cái nồi', m: 'kl', w: 0, c: 1 }, thia: { t: 'cái thìa', m: 'kl', w: 0, c: 1 }, khoa: { t: 'chìa khóa', m: 'kl', w: 0, c: 1 }, oc: { t: 'con ốc', m: 'kl', w: 0, c: 1 },
    ghe: { t: 'cái ghế', m: 'go', c: 1 }, thang: { t: 'cái thang', m: 'go', c: 1 }, thot: { t: 'cái thớt', m: 'go', c: 1 },
    luoi: { t: 'tấm lưới' }, ro: { t: 'cái rổ' }, tuigiay: { t: 'túi giấy' },
  };
  const MAT = { go: ['gỗ', 'Gỗ có màu nâu và có vân.'], kl: ['kim loại', 'Kim loại cứng và sáng bóng.'], tt: ['thủy tinh', 'Thủy tinh trong suốt và dễ vỡ.'] };
  const ten = id => cap(O[id].t), S = {
    day: id => `Đây là ${O[id].t}.`,
    nuoc: id => (id === 'luoi' ? 'Tấm lưới có lỗ, nước chảy qua hết.' : O[id].w ? `${ten(id)} hút nước nên ướt sũng.` : `${ten(id)} không thấm nước.`),
    cung: id => (O[id].c ? `${ten(id)} cứng, không gập lại được.` : O[id].g ? `${ten(id)} mềm, gập lại được.` : `${ten(id)} mềm, bóp vào là bẹp.`),
    trong: id => (O[id].s ? `Nhìn xuyên qua ${O[id].t} được.` : `Không nhìn xuyên qua ${O[id].t} được.`),
    hoi: id => `${ten(id)} này làm bằng gì?`, bang: id => `${ten(id)} này làm bằng ${MAT[O[id].m][0]}.`,
    dung: id => ({ ro: 'Cái rổ có lỗ, nước chảy ra hết.', luoi: 'Tấm lưới có lỗ, nước chảy ra hết.', khan: 'Khăn bông hút nước, rồi nước nhỏ giọt ra.', tuigiay: 'Túi giấy gặp nước thì mềm và rách.', giay: 'Tờ giấy gặp nước thì mềm và rách.', kinh: 'Tấm kính phẳng, không đựng được nước.' }[id] || `${ten(id)} đựng được nước.`),
    vo: id => `${ten(id)} làm bằng thủy tinh, rơi là vỡ.`,
    coc: id => `Cốc che bằng ${O[id].t} có nhiều nước hơn.`, coc0: id => `Che bằng ${O[id].t}, cốc vẫn khô.`,
    bay: id => `${ten(id)} mềm và nhẹ, gió thổi bay mất.`,
    lay: id => `Con chọn ${O[id].t} nhé.`,
    lop: (n, i, id) => `${POS[n][i]} cần thứ ${NEED[n][id]}.`,
    thieu: n => `Tường mới có ${G.NUM[n]} lớp.`, du: n => `Tường cần đủ ${G.NUM[n]} lớp.`,
    mai: id => ({ ngoi: 'Mái ngói đẹp quá!', ton: 'Mái tôn chắc chắn quá!', kinh: 'Mái kính đẹp quá! Tối nay ngắm sao nhé.', bat: 'Mái bạt gập lại được, tiện quá!' }[id]),
  };
  const POS = { 3: ['Lớp dưới cùng', 'Lớp ở giữa', 'Lớp trên cùng'], 4: ['Lớp một', 'Lớp hai', 'Lớp ba', 'Lớp bốn'] };
  const NEED = { 3: { gach: 'cứng, không nhìn xuyên qua được', kinh: 'cứng, nhìn xuyên qua được', khan: 'mềm và ấm' }, 4: { gach: 'cứng, không nhìn xuyên qua được', kinh: 'cứng, nhìn xuyên qua được', khan: 'mềm, không nhìn xuyên qua được', nilong: 'mềm, nhìn xuyên qua được' } };
  const T = {
    thu: 'Trước khi xây, kỹ sư phải thử vật liệu đã.', s1a: 'Đồ thấm nước để chỗ giọt nước, đồ không thấm để chỗ cái ô.', s1c: 'Thứ nào thấm nước thì nó bị ướt đó con.', s1d: 'Con để vào chỗ cái ô nhé.', s1e: 'Con để vào chỗ giọt nước nhé.',
    s2: 'Con xếp đồ theo chất liệu nhé. Gỗ, kim loại, hay thủy tinh?',
    s3a: 'Cái búa là cứng, chiếc lông là mềm.', s3b: 'Cái ô là không thấm nước, giọt nước là thấm.', s3c: 'Con tìm chỗ đúng cả hai điều nhé.', sx: 'Con giỏi quá! Mình hiểu vật liệu rồi.',
    c1: 'Chị che mỗi cốc bằng một thứ, rồi cho mưa rơi.', c2: 'Con đi từ cốc ít nước nhất đến cốc nhiều nước nhất.', c3: 'Con đi từ tấm che tốt nhất đến tấm che kém nhất.', c4: 'Vẫn còn cốc ít nước hơn. Con tìm nhé.', c5: 'Cốc khô nhất là tấm che tốt nhất đó con.', c6: 'Con so mực nước trong các cốc nhé.',
    t1: 'Gió ở đây thổi mạnh lắm!', t2: 'Con xây tường ba lớp bằng thứ cứng và nặng nhé.', t3: 'Con tìm thứ cứng và nặng nhé.', tsoc: 'Khách muốn nhà có sọc. Mình xây từ dưới lên nhé.', txinh: 'Nhà sọc xinh quá! Đúng ý khách rồi.', tdu: 'Đủ lớp rồi! Con đi vào ô dấu tích nhé.', tgio: 'Vù vù! Gió thổi mà tường vẫn đứng vững!',
    xe: 'Bác Voi ở nhà ga có hàng. Con lên xe tải nhé.', ga: 'Con lái tới nhà ga nhé.', ga2: 'Tới nơi rồi! Con xuống xe nhé.', voi: 'Xình xịch! Tàu vừa chở đồ làm cửa sổ tới.',
    g1: 'Gà con trốn sau các món đồ.', g2: 'Con nhặt thứ nào nhìn qua vẫn thấy gà con.', g3: 'Con nhặt mọi thứ trong suốt nhé.', g4: 'Trong suốt là nhìn xuyên qua được.', g5: 'Con nhặt mọi thứ vừa cứng, vừa trong suốt nhé.', g6: 'Mình cần thứ nhìn xuyên qua được.', g7: 'Mình cần thứ cứng, không gập lại được.',
    ve: 'Con mang tấm kính về công trường nhé.', cua: 'Có cửa sổ rồi! Nắng vào nhà đẹp quá.',
    m1: 'Con chọn mái để mưa không lọt vào nhà.', m2: 'Con chọn mái vừa cứng, vừa không thấm nước.', m3: 'Khách muốn nằm trong nhà ngắm sao, mà không bị ướt.', m3b: 'Khách muốn mái gập lại được, mà không bị ướt.', m4: 'Con chọn mái nào?', mw: 'Mái cần giữ cho nhà khô ráo.', mg: 'Mái cần cứng để gió không thổi bay.', ms: 'Mái cần trong suốt để thấy sao.', mf: 'Khách muốn mái gập lại được cơ.',
    r1: 'Xong rồi! Mình thử mưa nhé. Mưa ơi, rơi đi!', r3: 'Mái không dột. Sao nước lại chảy từ trong nhà ra?', r4: 'Có ai ở trong nhà! Con tới gõ cửa nhé!',
    k1: 'Hi hi! Tớ là Mây Con, khách bí mật đây.', k2: 'Nhà đẹp quá, tớ vui quá nên tớ mưa mất rồi!', k3: 'Hứng nước mưa giúp tớ nhé, để dành tưới hoa!',
    h1: 'Con nhặt mọi thứ đựng được nước nhé.', h2: 'Mây Con hay làm rơi đồ. Con nhặt đồ đựng nước không dễ vỡ.', h3: 'Mây Con thích ngắm nước. Con nhặt đồ trong suốt đựng được nước.', hv: 'Mây Con cần đồ rơi không vỡ.', hs: 'Mây Con muốn nhìn thấy nước ở trong.', hn: 'Mình cần thứ giữ được nước.',
    e1: 'Nước đầy rồi! Mây Con ơi, tưới hoa thôi!', e2: 'Oa, hoa nở rồi! Có cả cầu vồng nữa!', e3: 'Cám ơn kỹ sư nhí! Nhà của tớ đẹp nhất phố!',
  };
  const story = h => [`${h} ơi, hôm nay con làm kỹ sư xây nhà với chị nhé!`, 'Một vị khách bí mật nhờ mình xây ngôi nhà nhỏ.'], end = 'Con là kỹ sư tài giỏi. Chị cám ơn con!';

  // ---------- hình trên nhãn (khung 100x100). Đồ trong suốt tô mờ nên vật đặt sau vẫn nhìn thấy
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, ln = (d, c = INK, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`, sh = (d, f, x = '') => `<path d="${d}" fill="${f}" ${st} ${x}/>`, rc = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${st} ${e}/>`;
  const GL = 'fill-opacity=".5"', AQ = '#a6e4ff', shine = d => ln(d, '#ffffff', 6), WD = '#c98a4b', grain = d => ln(d, '#94602c', 3);
  const bucket = (a, b, metal) => ln('M20 34C20 -4 80 -4 80 34', metal ? '#77859a' : INK, 5) + sh('M14 32H86L76 92H24Z', a) + ln('M30 44L35 80', b, 7) + rc(10, 26, 80, 13, 6, b) + (metal ? ln('M21 62H79', '#8492a8', 4) : '');
  const ART = {
    khan: () => rc(14, 16, 72, 62, 8, '#ff9fc0') + ln('M16 32H84M16 62H84', '#ffffff', 7) + ln('M22 80V91M35 80V91M50 80V91M65 80V91M78 80V91', '#e06c95', 5),
    giay: () => sh('M20 8H64L82 26V92H20Z', '#ffffff') + sh('M64 8V26H82Z', '#d9e2f0') + ln('M32 42H70M32 56H70M32 70H58', '#a9b8d4', 4),
    botbien: () => rc(10, 26, 80, 50, 14, '#ffd84d') + [[28, 42, 6], [50, 38, 4], [70, 46, 7], [38, 60, 7], [60, 63, 5], [80, 62, 3], [22, 60, 3]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="#dfa521"/>`).join(''),
    tat: () => sh('M36 8H66V50L74 66C84 82 66 98 50 86L28 68C22 60 36 56 36 46Z', '#7fd0ff') + ln('M37 22H65', '#ffffff', 7) + ln('M37 36H65', '#ff7a6b', 6) + ln('M58 86C66 86 72 80 71 73', '#ff7a6b', 6),
    aomua: () => sh('M35 26L10 48L22 62L30 56V92H70V56L78 62L90 48L65 26Z', '#ffd23f') + sh('M32 28C32 2 68 2 68 28C60 38 40 38 32 28Z', '#ffe27a') + `<ellipse cx="50" cy="24" rx="10" ry="9" fill="${INK}"/>` + ln('M50 40V90') + `<circle cx="57" cy="54" r="3" fill="${INK}"/><circle cx="57" cy="70" r="3" fill="${INK}"/>`,
    bat: () => sh('M8 24H92V70Q82 82 71 70Q60 82 50 70Q40 82 29 70Q18 82 8 70Z', '#3f8fe0') + ln('M29 26V68M71 26V68', '#bfe0ff', 7) + [[16, 32], [84, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f" ${st}/>`).join(''),
    nilong: () => sh('M24 32Q50 24 76 32L88 84Q50 100 12 84Z', '#e3f6ff', GL) + sh('M24 32L18 8L36 24H64L82 8L76 32Q50 24 24 32Z', '#e3f6ff', GL) + ln('M30 44L24 76M68 42L74 60', '#ffffff', 5) + ln('M44 40L40 52M58 78L70 74', '#8ab6cf', 3),
    bong: () => sh('M50 6C84 6 82 50 50 70C18 50 16 6 50 6Z', '#ff6b6b') + sh('M44 76L50 68L56 76Z', '#ff6b6b') + ln('M50 78Q42 86 50 96', INK, 3) + ln('M33 22Q36 16 42 15', '#ffffff', 6),
    kinh: () => rc(12, 12, 76, 76, 5, AQ, GL) + shine('M24 46L46 24M24 64L36 52') + shine('M66 76L76 66'),
    ton: () => rc(8, 16, 84, 68, 4, '#a9b9cc') + ln('M22 20V80M36 20V80M50 20V80M64 20V80M78 20V80', '#7587a0', 5) + ln('M29 24V50M57 24V50', '#eaf1f8', 4),
    ngoi: () => sh('M18 12H82V66Q82 92 50 92Q18 92 18 66Z', '#ef6b4a') + ln('M36 16V72M64 16V72', '#b8432a', 5) + ln('M26 24V56', '#ffb199', 5),
    gach: () => sh('M8 42L26 24H94L78 42Z', '#ee8f73') + rc(8, 42, 70, 38, 2, '#d9583c') + sh('M78 42L94 24V62L78 80Z', '#b34129') + [24, 43, 62].map(x => `<ellipse cx="${x + 8}" cy="33" rx="6" ry="4" fill="#8f3422"/>`).join(''),
    go: () => rc(8, 18, 84, 64, 4, WD) + grain('M10 39H90M10 61H90M20 28Q40 22 60 29M36 50Q58 44 82 51M16 72Q36 66 58 73') + `<ellipse cx="72" cy="29" rx="6" ry="4" fill="#94602c"/>`,
    xo: () => bucket('#ff6b5c', '#ff9d8f'), xosat: () => bucket('#b3c0d1', '#dfe7f0', 1), chau: () => sh('M8 40H92L78 82H22Z', '#4cc48b') + rc(4, 32, 92, 13, 6, '#86e3b5') + ln('M24 54L30 72', '#b6f3d3', 6),
    ly: () => sh('M22 10H78L70 92H30Z', AQ, GL) + shine('M33 24L38 74') + ln('M31 82H69', INK, 3),
    lo: () => sh('M32 10H68V26Q86 34 86 54V80Q86 92 74 92H26Q14 92 14 80V54Q14 34 32 26Z', AQ, GL) + ln('M28 10H72', INK, 7) + shine('M26 50V74'),
    chai: () => sh('M42 6H58V34Q72 42 72 58V92H28V58Q28 42 42 34Z', '#a8efd0', GL) + ln('M39 12H61', INK, 6) + shine('M38 58V82'),
    noi: () => rc(4, 44, 92, 12, 6, '#5b6478') + rc(16, 34, 68, 52, 9, '#b3c0d1') + sh('M14 36Q50 10 86 36Z', '#dfe7f0') + `<circle cx="50" cy="17" r="7" fill="#5b6478" ${st}/>` + ln('M28 48V74', '#ffffff', 6),
    thia: () => sh('M46 48H54L57 92Q50 98 43 92Z', '#b3c0d1') + `<ellipse cx="50" cy="28" rx="18" ry="23" fill="#c9d4e2" ${st}/>` + ln('M42 18Q38 28 42 38', '#ffffff', 5),
    khoa: () => sh('M45 46H55V92H45ZM55 70H70V79H55ZM55 83H66V92H55Z', '#b3c0d1') + `<circle cx="50" cy="28" r="21" fill="#c9d4e2" ${st}/><circle cx="50" cy="24" r="8" fill="#fffaf0" ${st}/>` + ln('M35 28Q36 40 45 43', '#ffffff', 4),
    oc: () => sh('M40 38H60V88L50 96L40 88Z', '#b3c0d1') + ln('M40 52L60 46M40 64L60 58M40 76L60 70', '#6d7d94', 5) + sh('M22 12H78L84 26L78 40H22L16 26Z', '#d5dee9') + ln('M40 14V38M62 14V38', '#8492a8', 3) + ln('M28 20V30', '#ffffff', 5),
    ghe: () => rc(24, 6, 12, 86, 3, WD) + rc(66, 6, 12, 86, 3, WD) + rc(26, 12, 50, 24, 4, '#dba363') + grain('M34 20Q48 16 68 21M34 28Q52 25 68 29') + rc(16, 50, 70, 15, 4, '#dba363') + grain('M26 57Q46 53 76 58'),
    thang: () => [22, 38, 54, 70].map(y => rc(24, y, 52, 9, 2, '#dba363')).join('') + rc(18, 6, 12, 88, 3, WD) + rc(70, 6, 12, 88, 3, WD) + grain('M24 16V34M24 50V78M76 14V44M76 58V84'),
    thot: () => rc(42, 4, 16, 26, 7, WD) + rc(16, 24, 68, 68, 12, '#dba363') + `<circle cx="50" cy="13" r="3.5" fill="${INK}"/>` + grain('M26 42Q50 34 74 43M26 58Q46 50 74 59M26 75Q54 67 74 76'),
    luoi: () => ln('M12 14L86 88M36 12L88 64M62 12L88 38M12 38L62 88M12 62L38 88M88 14L14 88M64 12L12 64M38 12L12 38M88 38L38 88M88 62L62 88', '#3f9a78', 4) + rc(10, 10, 80, 80, 6, 'none'),
    ro: () => sh('M8 34H92L78 88H22Z', '#ffb74d') + rc(4, 27, 92, 12, 6, '#ffd08a') + [[24, 50], [41, 50], [59, 50], [76, 50], [32, 65], [50, 65], [68, 65], [36, 79], [50, 79], [64, 79]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`).join(''),
    tuigiay: () => ln('M38 24C38 2 62 2 62 24', '#8a6238', 5) + sh('M18 22H82V92H18Z', '#d9b07c') + ln('M30 24V90', '#b98d58', 4) + sh('M18 22L24 15L32 22L40 15L50 22L60 15L68 22L76 15L82 22Z', '#e8c795'),
  };
  const svg = (px, s, vb = '0 0 100 100', ph = px) => `<svg viewBox="${vb}" style="width:${px}px;height:${ph}px;display:block">${s}</svg>`;
  const chick = `<circle cx="50" cy="60" r="19" fill="#ffd23f" ${st}/><circle cx="50" cy="42" r="14" fill="#ffd23f" ${st}/><circle cx="45" cy="40" r="2.8" fill="${INK}"/><circle cx="55" cy="40" r="2.8" fill="${INK}"/><path d="M46 46H54L50 52Z" fill="#ff8a3d"/>`;
  const card = (id, px = 104) => svg(px, ART[id]()), peek = (id, px = 112) => svg(px, chick + ART[id]().replaceAll(GL, 'fill-opacity=".22"'));
  const drop = (x, y, k = 1, f = '#4aa8ff') => `<path d="M${x} ${y}C${x + 13 * k} ${y + 18 * k} ${x + 10 * k} ${y + 30 * k} ${x} ${y + 30 * k}C${x - 10 * k} ${y + 30 * k} ${x - 13 * k} ${y + 18 * k} ${x} ${y}Z" fill="${f}" stroke="${INK}" stroke-width="3.5"/>`;
  const umb = sh('M8 54C8 10 92 10 92 54Q78 44 64 54Q50 44 36 54Q22 44 8 54Z', '#ff7aa2') + ln('M50 12V6M50 52V84Q50 94 40 92Q34 90 35 84', INK, 5), drops = drop(50, 8, 1.7) + drop(22, 46, 1.2) + drop(78, 46, 1.2);
  const hammer = rc(44, 34, 13, 60, 4, WD) + sh('M20 12H72L84 22V38H20Z', '#8b98ac'), feather = sh('M22 92C16 50 40 12 84 8C88 50 62 78 30 78Z', '#cdeaff') + ln('M20 94Q44 54 72 22M40 64L36 46M52 48L50 30M46 58L66 56M58 42L74 38', '#5a8fd8', 4);
  const eye = no => sh('M6 50Q50 6 94 50Q50 94 6 50Z', '#ffffff') + `<circle cx="50" cy="50" r="18" fill="#4aa8ff" ${st}/><circle cx="50" cy="50" r="8" fill="${INK}"/>` + (no ? ln('M14 86L86 14', '#ffffff', 14) + ln('M14 86L86 14', '#e8453c', 8) : '');
  const two = (a, b, px = 84) => `<div style="display:flex;gap:8px">${svg(px, a)}${svg(px, b)}</div>`;
  const BIN = { w: svg(116, drops), d: svg(116, umb), cd: two(hammer, umb), md: two(feather, umb), mw: two(feather, drops) };
  const MATB = { go: card('go', 118), kl: svg(118, rc(8, 14, 84, 72, 6, '#b3c0d1') + ln('M22 70L70 22M46 76L82 40', '#ffffff', 8) + [[18, 24], [82, 24], [18, 76], [82, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#6d7d94"/>`).join('')), tt: card('kinh', 118) };
  // cốc thử mưa: tấm che nằm trên miệng, mực nước h từ 0 đến 1
  const cup = (id, h, px) => { const y = 176 - 74 * h, k = 24 * (y - 92) / 84; return svg(px, `<g transform="translate(27 14) scale(.66)">${ART[id]()}</g>` + drop(12, 14, .7) + drop(108, 24, .7) + (h ? `<path d="M${20 + k * .55} ${y}H${100 - k * .55}L90 176H30Z" fill="#4aa8ff"/>` : '') + sh('M18 92H102L90 178H30Z', '#e6f7ff', 'fill-opacity=".35"') + ln('M32 106L38 160', '#ffffff', 5), '0 0 120 184', Math.round(px * 184 / 120)); };

  // ---------- cảnh 3D
  const glassy = (r, op = .55) => { r.g.traverse(o => { if (o.isMesh && o.material === C.mat()) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; o.material.depthWrite = false; } }); return r; };
  const YB = .8, WW = 4.6, WD3 = 2.8, YT = 3.2;                                // bệ nhà, tường rộng, sâu, đỉnh tường
  const base = p => { p.soft(0, 0, .1, 6, .8, 4.2, '#d9cdbb', { b: .12, top: '#efe6d6' }); p.box(-1.15, 0, 2.5, 1.7, .4, .8, '#c8bba6'); for (let i = 0; i < 6; i++) p.box(-2.5 + i, .12, 2.18, .8, .42, .06, i % 2 ? '#c3b59f' : '#cfc2ae'); };
  const WALL = {
    gach: (p, h) => { p.box(0, 0, 0, WW, h, WD3, '#f6dcc8', { flat: 1 }); const n = 2, b = h / n; for (let j = 0; j < n; j++) for (let i = 0; i < 5; i++) { const w = WW / 5, x = -WW / 2 + w * (i + .5), c = (i + j) % 2 ? '#e2664a' : '#d9583c'; p.box(x, j * b + .03, 0, w - .07, b - .06, WD3 + .1, c, { flat: 1 }); } for (let j = 0; j < n; j++) for (let i = 0; i < 3; i++) p.box(0, j * b + .03, (i - 1) * .92, WW + .1, b - .06, .84, '#d9583c'); },
    kinh: (p, h) => { p.box(0, 0, 0, WW, h, WD3, '#9fe0ff'); for (let i = 0; i < 4; i++) p.box(-1.7 + i * 1.15, .1, WD3 / 2 + .03, .12, h - .2, .03, '#ffffff', { rz: -.5, flat: 1 }); },
    nilong: (p, h) => { p.box(0, 0, 0, WW, h, WD3, '#dff3ff'); for (let i = 0; i < 10; i++) p.cyl(-WW / 2 + (i + .5) * WW / 10, 0, WD3 / 2, .2, h, i % 2 ? '#f4fbff' : '#c4e2f2', { seg: 7 }); },
    khan: (p, h) => { p.box(0, 0, 0, WW, h, WD3, '#ff9fc0'); for (let i = 0; i < 12; i++) p.cyl(-WW / 2 + (i + .5) * WW / 12, 0, WD3 / 2, .21, h, i % 2 ? '#ff9fc0' : '#ffc4d9', { seg: 7 }); p.box(0, h * .42, WD3 / 2 + .18, WW, h * .16, .06, '#ffffff', { flat: 1 }); },
    giay: (p, h) => { p.box(0, 0, 0, WW, h, WD3, '#ffffff'); for (let i = 0; i < 3; i++) p.box(0, h * (.25 + i * .25), WD3 / 2 + .02, WW - .6, .05, .03, '#a9b8d4', { flat: 1 }); },
  };
  // mái chữ A, sống mái chạy ngang, hai dốc trước sau
  const ROOF = (p, id, w = 5.6, d = 1.95, h = 1.55) => {
    const a = Math.atan2(h, d), L = Math.hypot(h, d), on = (u, x, ww, len, th, c, o = {}) => { for (const s of [1, -1]) p.box(x, h - h * u, s * d * u, ww, th, len, c, { rx: s * a, flat: 1, ...o }); };
    const solid = c => p.roof(0, 0, 0, d * 2, h, w, c, { ry: PI / 2 });
    if (id === 'ngoi') { solid('#c94f34'); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) on((r + .55) / 4, -w / 2 + (i + .5) * w / 9, w / 9 - .06, L / 4 + .06, .13, (i + r) % 2 ? '#ef6b4a' : '#ff8a68'); p.cyl(-w / 2 - .1, h + .04, 0, .16, w + .2, '#c94f34', { rz: -PI / 2, seg: 8 }); }
    else if (id === 'ton') { solid('#8fa1b8'); for (let i = 0; i < 12; i++) on(.52, -w / 2 + (i + .5) * w / 12, w / 24, L + .1, .14, '#c6d3e2'); p.box(0, h - .04, 0, w + .1, .14, .4, '#dfe8f2'); }
    else if (id === 'giay') { solid('#ffffff'); for (let i = 0; i < 4; i++) on(.25 + i * .19, 0, w - .8, .05, .05, '#a9b8d4'); on(.9, -w / 2 + .5, .9, .7, .1, '#d9e2f0', { rz: .2 }); }
    else if (id === 'khan') { solid('#ff9fc0'); on(.3, 0, w + .02, .22, .06, '#ffffff'); on(.72, 0, w + .02, .22, .06, '#ffffff'); for (let i = 0; i < 14; i++) for (const s of [1, -1]) p.box(-w / 2 + (i + .5) * w / 14, -.3, s * d, .12, .34, .06, '#e06c95'); }
    else if (id === 'botbien') { solid('#ffd84d'); for (let i = 0; i < 16; i++) on(.18 + (i * 37 % 70) / 100, -w / 2 + .3 + (i * 53 % 100) / 100 * (w - .6), .28, .24, .05, '#dfa521'); }
    else if (id === 'bat') { solid('#3f8fe0'); for (let i = 0; i < 4; i++) on(.5, -w / 2 + (i + .5) * w / 4, .3, L, .06, '#bfe0ff'); for (let i = 0; i < 7; i++) for (const s of [1, -1]) p.ball(-w / 2 + (i + .5) * w / 7, 0, s * d, .3, '#3f8fe0', { seg: 7, sz: .2 }); }
    else if (id === 'luoi') { for (let i = 0; i < 10; i++) on(.5, -w / 2 + i * w / 9, .07, L, .07, '#3f9a78'); for (let i = 0; i < 6; i++) on(i / 5, 0, w, .07, .07, '#3f9a78'); }
    else if (id === 'kinh') { solid('#9fe0ff'); for (let i = 0; i < 3; i++) on(.4, -w / 3 + i * w / 3, .12, L * .5, .05, '#ffffff', { ry: .5 }); }
  };
  const FRAME = p => { const w = 5.6, d = 1.95, h = 1.55, a = Math.atan2(h, d), L = Math.hypot(h, d); for (let i = 0; i < 4; i++) for (const s of [1, -1]) p.box(-w / 2 + i * w / 3, h / 2, s * d / 2, .14, .14, L, '#ffffff', { rx: s * a }); p.box(0, h - .05, 0, w + .1, .16, .16, '#ffffff'); for (const s of [1, -1]) p.box(0, -.05, s * d, w + .1, .16, .16, '#ffffff'); };
  const rain = (w, d, H, n = 40) => p => p.part(0, 0, 0, q => { for (let i = 0; i < n; i++) for (const k of [0, H]) q.box(((i * 37 % n) / n - .5) * w, (i * 61 % n) / n * H + k, ((i * 23 % n) / n - .5) * d, .06, .5, .06, '#4aa8ff', { flat: 1 }); }, (g, t) => { g.position.y = -(t * 8 % H); });
  const cloud = p => {
    for (const [x, y, z, r, c] of [[0, .1, 0, .95, '#ffffff'], [-.85, -.1, 0, .68, '#f2f8ff'], [.85, -.1, 0, .7, '#f2f8ff'], [-.4, .55, -.1, .65, '#ffffff'], [.45, .5, -.1, .62, '#ffffff'], [0, -.3, .1, .75, '#dcecff']]) p.ball(x, y, z, r, c, { seg: 12 });
    for (const s of [-1, 1]) { p.ball(s * .32, .22, .88, .12, INK, { seg: 8 }); p.ball(s * .29, .27, .98, .045, '#ffffff', { seg: 5 }); p.ball(s * .6, -.02, .78, .15, '#ff9fc4', { seg: 7, sz: .4 }); } for (let i = -2; i <= 2; i++) p.box(i * .09, -.06 + i * i * .025, .94, .1, .06, .05, INK, { rz: i * .28, flat: 1 });
    p.ball(0, .95, 0, .52, '#ffcb45', { seg: 12, sy: .75 }); p.cyl(0, .9, .06, .66, .08, '#ffcb45', { seg: 14 });
    p.part(0, -.7, 0, q => rainDrops(q), (g, t) => { g.position.y = -.7 - (t * 2.4 % .8); });
  };
  const rainDrops = q => { for (let i = 0; i < 10; i++) q.box(((i * 7 % 10) / 10 - .45) * 1.7, -(i * 3 % 10) / 10 * .8, ((i * 3 % 7) / 7 - .4) * .8, .07, .24, .07, '#4aa8ff', { flat: 1 }); };
  const pail = c => p => { p.cyl(0, 0, 0, .42, .75, c, { r2: .56, seg: 14 }); p.cyl(0, .72, 0, .6, .1, '#ffffff', { seg: 14 }); p.cyl(0, .76, 0, .5, .09, '#4aa8ff', { seg: 14 }); };

  // các món xếp thành vòng cung quanh bé: đi thẳng tới món nào cũng không giẫm nhầm món khác
  const arc = (n, c) => G.shuffle(range(0, n - 1).map(i => { const a = (-14 + 208 * i / (n - 1)) * PI / 180; return { x: c.x + Math.cos(a) * 9.3, z: c.z + 10.8 - Math.sin(a) * 9.3 }; }));

  async function steps(m, lv) {
    const B = C.blocks.build, bx = B.x, bz = B.z, hz = bz - .7, L1 = lv === 1, L3 = lv === 3;
    m.prop(base, bx, 0, hz, { sr: 3 }); m.npcTo('nbuild', bx - 12.4, bz + 4).catch(() => {});

    // 1. THỬ VẬT LIỆU: thấm hay không thấm; gỗ, kim loại, thủy tinh; hai tính chất cùng lúc
    {
      let bins, items, ask, show, exp, label;
      const it = (id, bin) => ({ id, bin, html: card(id, 112) });
      if (L1) { bins = ['w', 'd']; items = [...some(['khan', 'giay', 'botbien', 'tat'], 2).map(i => it(i, 'w')), ...some(['aomua', 'bat', 'ton', 'kinh', 'xo'], 2).map(i => it(i, 'd'))]; ask = [T.thu, T.s1a]; show = o => S.day(o.id); exp = o => [S.nuoc(o.id), o.bin === 'w' ? T.s1e : T.s1d]; label = 'Thấm nước hay không thấm'; }
      else if (lv === 2) { bins = ['go', 'kl', 'tt']; const P = { go: ['ghe', 'thang', 'thot'], kl: ['noi', 'thia', 'khoa', 'oc'], tt: ['ly', 'lo', 'chai'] }, x = pick(bins); items = bins.flatMap(b => some(P[b], b === x ? 1 : 2).map(i => it(i, b))); ask = [T.thu, T.s2]; show = o => S.hoi(o.id); exp = o => [MAT[o.bin][1], S.bang(o.id)]; label = 'Đồ làm bằng gỗ, kim loại, thủy tinh'; }
      else { bins = ['cd', 'md', 'mw']; const P = { cd: ['ly', 'khoa', 'noi', 'ngoi', 'ton', 'thia'], md: ['aomua', 'bat', 'nilong', 'bong'], mw: ['khan', 'tat', 'botbien', 'giay'] }, x = pick(bins); items = bins.flatMap(b => some(P[b], b === x ? 1 : 2).map(i => it(i, b))); ask = [T.s3a, T.s3b, T.s3c]; show = o => S.day(o.id); exp = o => [S.cung(o.id), S.nuoc(o.id)]; label = 'Xếp theo hai tính chất: cứng mềm, thấm nước'; }
      await m.sort({ key: 'vatlieu-' + lv, label, items, bins: bins.map(id => ({ id, html: lv === 2 ? MATB[id] : BIN[id] })), ask: again => m.say(again && !L3 ? ask.slice(1) : ask), show, explain: exp, placed: o => m.say(lv === 2 ? S.bang(o.id) : S.nuoc(o.id)), after: T.sx });
    }

    // 2. ĐỌC KẾT QUẢ THÍ NGHIỆM (mức 2, 3): cốc nào ít nước thì tấm che tốt
    if (!L1) {
      const ids = [pick(['bat', 'ton', 'ngoi']), ...(L3 ? G.shuffle(['khan', 'giay']) : [pick(['khan', 'giay'])]), 'luoi'], h = L3 ? [0, .28, .58, .92] : [0, .42, .9];
      await m.order({ key: 'coc-' + lv, label: L3 ? 'Xếp tấm che từ tốt đến kém theo mực nước' : 'Xếp cốc từ ít nước đến nhiều nước', items: ids.map((id, pos) => ({ id, pos, html: cup(id, h[pos], L3 ? 112 : 88) })), ask: again => m.say([...(again ? [] : [T.c1]), L3 ? T.c3 : T.c2]),
        explain: (o, p) => [S.coc(o.id), p === 0 && L3 ? T.c5 : T.c4], brief: o => [S.coc(o.id), T.c6], placed: (o, p) => (p === 0 ? m.say(S.coc0(o.id)) : m.nap(300)), after: T.c5 });
    }

    // 3. XÂY TƯỜNG rồi thử gió
    {
      const spec = L1 ? ['gach', 'gach', 'gach'] : G.shuffle(lv === 2 ? ['gach', 'kinh', 'khan'] : ['gach', 'kinh', 'khan', 'nilong']), n = spec.length, h = (YT - YB) / n; let ids = [], ps = [], plan = null;
      const add = id => { if (ids.length >= n) return null; const i = ids.length; ids.push(id); const r = m.prop(p => WALL[id](p, h), bx, YB + i * h + 3, hz, { shadow: false }); if (id === 'kinh' || id === 'nilong') glassy(r, id === 'kinh' ? .55 : .72); ps.push(r); G.sfx('pop'); draw(); return r.move(bx, YB + i * h, hz, 380); };
      const pop = () => { if (!ids.length) return; ids.pop(); ps.pop().remove(); draw(); }, clear = () => { while (ids.length) pop(); };
      const ic = id => two(O[id].c ? hammer : feather, eye(!O[id].s), L3 ? 44 : 54), draw = () => { if (plan) plan.el.innerHTML = '<div class="CT-c item" style="gap:5px">' + range(0, n - 1).reverse().map(i => `<div style="padding:4px 8px;border-radius:12px;background:${i < ids.length ? '#c9f2b4' : i === ids.length ? '#ffe27a' : '#eee6d8'}">${ic(spec[i])}</div>`).join('') + '</div>'; };
      const now = () => (ids.length < n ? S.lop(n, ids.length, spec[ids.length]) : T.tdu);
      const wind = async () => { const f = ps.map((r, i) => [r, ids[i]]).filter(([, id]) => id === 'giay' || id === 'khan').map(([r]) => r); await Promise.all(f.map((r, i) => m.tween(900, u => { r.g.position.x = bx + u * 13; r.g.position.y = 2 + i + Math.sin(u * 9) * .8 + u * 2; r.g.rotation.z = u * 2; }))); };
      await m.make({ key: 'tuong-' + lv, label: L1 ? 'Xây tường cứng, nặng để chịu gió' : `Xây tường ${n} lớp theo tính chất`, shot: { z: -2.4, y: 2, dist: 23, pitch: .52 }, okAt: [8.6, 2.4],
        build: api => {
          const mats = L1 ? G.shuffle(['gach', 'giay', 'khan']) : lv === 2 ? G.shuffle(['gach', 'kinh', 'khan']) : G.shuffle(['gach', 'kinh', 'khan', 'nilong']), g = mats.length === 4 ? 4.6 : 5.2;
          mats.forEach((id, i) => api.pad((i - (mats.length - 1) / 2) * g, -2.2, card(id, 84), async () => { const w = add(id); if (w) await w; if (!L1) await m.say(now()); else if (ids.length === n) await m.say(T.tdu); }, { y: 1.5 }));
          api.pad(-8.6, 2.4, '↩️', async () => { if (!ids.length) return; pop(); if (!L1) await m.say(now()); }, { color: '#ffb98a', y: 1.5 });
          if (!L1) { plan = m.label('', { x: bx + 8.2, y: L3 ? 1.35 : 1.1, z: hz }, { far: 300, ref: 26, max: 1.05 }); draw(); }
        },
        check: () => { const i = ids.findIndex((id, k) => id !== spec[k]); return i >= 0 ? { i, id: ids[i] } : ids.length < n ? { few: ids.length } : true; },
        reset: clear, wrong: () => { clear(); if (L1) ['gach', 'giay', 'khan'].forEach(add); else [...spec.slice(1), spec[0]].forEach(add); }, solve: async fast => { clear(); for (const id of spec) { await add(id); if (!fast) await m.nap(500); } },
        ask: again => m.say(L1 ? [T.t1, T.t2] : again ? now() : [T.tsoc, now()]),
        explain: async r => { if (r.few != null) return m.say([...(r.few ? [S.thieu(r.few)] : []), S.du(n)]); if (L1) { await Promise.all([wind(), m.say(S.bay(r.id))]); return m.say(T.t3); } const t = spec[r.i]; return m.say([S.lop(n, r.i, t), !O[t].c !== !O[r.id].c ? S.cung(r.id) : S.trong(r.id)]); },
        brief: r => (r.few != null ? [S.du(n)] : L1 ? [S.bay(r.id), S.lay('gach')] : [S.lop(n, r.i, spec[r.i]), S.lay(spec[r.i])]),
        after: async () => { if (plan) plan.remove(); m.shot({ x: bx, z: bz + 1, y: 2.2, yaw: 0, dist: 13, pitch: .3 }); if (!L1) { G.sfx('star'); return m.say(T.txinh); } const w = m.prop(p => { for (let i = 0; i < 9; i++) p.ball((i * 37 % 9) * .8 - 3, .6 + i * .38, (i % 3) * .7, .16, i % 2 ? '#8fd46a' : '#ffb04d', { seg: 6, sy: .35, sz: .7 }); }, bx - 12, 0, bz + 2.4, { shadow: false }); await Promise.all([w.move(bx + 14, .8, bz + 2.4, 2000, 1), m.say(T.tgio)]); w.remove(); } });
    }
    m.prop(p => { p.box(.55, 0, 0, 1.3, 1.75, .14, '#fffaf0'); p.box(.55, 0, .03, 1, 1.6, .12, '#4b3b63'); }, bx - 1.7, YB, hz + 1.55, { shadow: false }); const door = m.prop(p => { p.box(.5, 0, 0, 1, 1.6, .12, '#8a5a34'); p.box(.5, .25, .05, .66, .45, .06, '#a8744a'); p.box(.5, .9, .05, .66, .45, .06, '#a8744a'); p.ball(.86, .76, .12, .08, '#ffd23f', { seg: 7 }); }, bx - 1.65, YB, hz + 1.66, { shadow: false });
    m.prop(p => { p.box(0, 0, 0, 1.7, 1.4, .12, '#fffaf0'); p.box(0, .14, .04, 1.42, 1.12, .1, '#4b3b63'); }, bx + 1.15, YB + .6, hz + 1.55, { shadow: false });

    // 4. LÁI XE TẢI RA GA, nhặt đồ trong suốt
    const D = C.blocks.train; while (C.player.frozen) C.freeze(false);
    await m.ride('truck', { say: T.xe }); await m.go({ x: D.x + 12.5, z: D.z + 20.6 }, { say: T.ga, icon: '🚂', r: 5.5 }); await m.say(T.ga2); m.unride(); await m.go({ x: D.x, z: D.z + 10 }, { icon: '📦' }); await m.say(T.voi, 'ntrain');
    {
      const ok = L1 ? some(['kinh', 'ly', 'lo', 'chai'], 3) : lv === 2 ? some(['kinh', 'ly', 'lo', 'chai', 'nilong'], 4) : some(['kinh', 'ly', 'lo', 'chai'], 3), no = L1 ? some(['go', 'gach', 'ngoi', 'ton', 'giay'], 3) : lv === 2 ? some(['go', 'gach', 'ngoi', 'ton', 'xo', 'noi'], 3) : ['nilong', ...some(['go', 'gach', 'ton', 'ngoi'], 2), pick(['khan', 'bat'])];
      if (!ok.includes('kinh')) ok[0] = 'kinh';
      await m.collect({ key: 'trongsuot-' + lv, label: L3 ? 'Nhặt đồ vừa cứng vừa trong suốt' : 'Nhặt đồ nhìn xuyên qua được', at: 'train', spots: arc(ok.length + no.length, D), items: [...ok.map(id => [id, true]), ...no.map(id => [id, false])].map(([id, o]) => ({ id, ok: o, html: L1 ? peek(id) : card(id, 100) })),
        ask: L1 ? [T.g1, T.g2] : lv === 2 ? [T.g3, T.g4] : [T.g5, T.g4], explain: o => (L3 && O[o.id].s ? [S.trong(o.id), S.cung(o.id), T.g7] : [S.trong(o.id), T.g6]), brief: o => (L3 && O[o.id].s ? [S.cung(o.id)] : [S.trong(o.id)]), found: o => m.say(S.trong(o.id)) });
    }
    m.carry({ html: card('kinh', 104) }); await m.go('build', { say: T.ve, icon: '🏗️' }); m.carry(null); C.freeze(true); m.shot({ x: bx, z: bz + 1, y: 2.4, yaw: 0, dist: 13, pitch: .3 });
    const pane = glassy(m.prop(p => { p.box(0, 0, 0, 1.42, 1.12, .06, '#a6e4ff', { flat: 1 }); }, C.player.x, 2.6, C.player.z, { shadow: false }), .8); await pane.move(bx + 1.15, YB + .74, hz + 1.68, 1000, 1.5);
    m.prop(p => { for (const s of [-1, 1]) p.box(s * .28, .3, .02, .1, .55, .02, '#ffffff', { rz: -.5, flat: 1 }); p.box(0, .52, 0, 1.42, .07, .05, '#fffaf0'); p.box(0, 0, 0, .07, 1.12, .05, '#fffaf0'); p.box(0, -.24, .16, 1.7, .22, .36, '#c98a4b'); for (let i = 0; i < 4; i++) p.ball(-.6 + i * .4, .06, .2, .14, ['#ff7aa2', '#ffd23f', '#b48cff', '#ff9f43'][i], { seg: 6 }); }, bx + 1.15, YB + .74, hz + 1.72, { shadow: false }); G.sfx('star'); await m.say(T.cua); m.shot(null); while (C.player.frozen) C.freeze(false);

    // 5. LỢP MÁI
    {
      let ok, no, ask, need;
      if (L1) { ok = pick(['ngoi', 'ton']); no = some(['giay', 'khan', 'botbien'], 2); ask = T.m1; need = o => [S.nuoc(o.id), T.mw]; }
      else if (lv === 2) { ok = pick(['ngoi', 'ton']); no = ['bat', pick(['giay', 'khan', 'botbien'])]; ask = T.m2; need = o => (o.id === 'bat' ? [S.nuoc(o.id), S.cung(o.id), T.mg] : [S.nuoc(o.id), T.mw]); }
      else if (rnd(2)) { ok = 'kinh'; no = [pick(['ngoi', 'ton']), 'luoi']; ask = [T.m3, T.m4]; need = o => (o.id === 'luoi' ? [S.nuoc(o.id), T.mw] : [S.trong(o.id), T.ms]); }
      else { ok = 'bat'; no = [pick(['ngoi', 'ton']), pick(['khan', 'giay'])]; ask = [T.m3b, T.m4]; need = o => (O[o.id].c ? [S.cung(o.id), T.mf] : [S.nuoc(o.id), T.mw]); }
      const wet = async f => { const r = m.prop(rain(3.4, 2.4, 5, 26), C.player.x, 0, C.player.z, { shadow: false }); try { await f(); } finally { r.remove(); } };
      await m.choose({ key: `mai-${lv}-${ok}`, label: L1 ? 'Chọn mái không thấm nước' : lv === 2 ? 'Chọn mái cứng, không thấm nước' : ok === 'kinh' ? 'Chọn mái trong suốt, không lọt nước' : 'Chọn mái gập được, không thấm nước', gap: 6.8, shot: { y: 3.1, dist: 20 },
        options: [ok, ...no].map(id => ({ id, ok: id === ok, y: 4.1, html: card(id, 104), build: p => { p.at(0, 2.15, 0, 0, q => { ROOF(q, id); if (id === 'kinh') FRAME(q); }, .55); for (const s of [-1, 1]) for (const z of [-.8, .8]) p.box(s * 1.35, .1, z, .13, 2.15, .13, '#c98a4b'); } })),
        ask, explain: o => wet(() => m.say(need(o))), brief: need, after: o => m.say([S.nuoc(o.id), S.mai(o.id)]) });
      C.freeze(true); await m.walk(bx - 4.6, bz + 6.4); C.player.yaw = 2.6; m.shot({ x: bx, z: bz + 1.5, y: 2.6, yaw: 0, dist: 14.5, pitch: .3 });
      if (ok === 'kinh') { m.prop(p => { p.soft(0, 0, 0, 2.2, .35, 1.3, '#ffd23f', { b: .1 }); p.soft(-.8, .3, 0, .5, .2, .9, '#ffffff', { b: .08 }); }, bx, YT, hz, { shadow: false }); m.prop(FRAME, bx, YT + 6, hz, { shadow: false }).move(bx, YT, hz, 1100).catch(() => {}); }
      const roof = m.prop(p => ROOF(p, ok), bx, YT + 6, hz, { shadow: false }); if (ok === 'kinh') glassy(roof, .5); await roof.move(bx, YT, hz, 1100); G.sfx('star');
    }

    // ---------- THỬ MƯA, rồi chuyện lạ
    const wetAll = m.prop(rain(15, 7, 9, 90), bx, 0, bz + 1.6, { shadow: false }); await m.say(T.r1);
    const pud = m.prop(p => { p.ball(0, 0, 0, 1.25, '#6cc4ff', { seg: 14, sy: .05, sz: .7 }); p.ball(1.1, 0, .35, .7, '#6cc4ff', { seg: 12, sy: .06, sz: .7 }); p.ball(-.2, .03, 0, .7, '#b5e4ff', { seg: 12, sy: .05, sz: .6 }); }, bx - 1.2, -.02, bz + 3, { shadow: false }); pud.g.scale.setScalar(.01);
    wetAll.remove(); await Promise.all([m.tween(1500, u => pud.g.scale.set(.01 + u * 1.3, 1, .01 + u * 1.3)), m.say(T.r3)]); m.shot(null); while (C.player.frozen) C.freeze(false); await m.go({ x: bx - 2.6, z: bz + 3 }, { say: T.r4, icon: '🚪', r: 1.7 }); C.freeze(true); await m.walk(bx - 2.9, bz + 3.6); C.player.yaw = 2.5; m.shot({ x: bx - .4, z: bz + 1.6, y: 2.4, yaw: 0, dist: 10.5, pitch: .24 }); await m.nap(700); for (let i = 0; i < 3; i++) { G.sfx('tap'); await m.nap(330); }
    const may = m.prop(cloud, bx - 1.15, 1.5, hz + .6, { shadow: false }); may.g.scale.setScalar(.01); G.sfx('pop'); await m.tween(600, u => { door.g.rotation.y = -u * 2.1; });
    G.sfx('star'); await Promise.all([m.tween(1100, u => may.g.scale.setScalar(.35 + u * .65)), may.move(bx + 1.5, 3.1, bz + 3.6, 1100, .8)]); m.play('cheer', 900).catch(() => {});
    await m.say([T.k1, T.k2, T.k3], 'may'); m.shot(null); await may.move(bx + 6.4, 3.2, bz - .4, 700, .8); while (C.player.frozen) C.freeze(false);

    // 6. HỨNG NƯỚC: nhặt đồ đựng được nước (mức 2: không dễ vỡ; mức 3: trong suốt)
    let k = 0;
    {
      const ok = L1 ? some(['xo', 'noi', 'chau', 'ly', 'xosat'], 3) : lv === 2 ? some(['xo', 'noi', 'chau', 'xosat'], 3) : some(['ly', 'lo', 'chai', 'nilong'], 3), no = L1 ? some(['ro', 'khan', 'tuigiay', 'luoi', 'giay'], 3) : lv === 2 ? [...some(['ly', 'lo', 'chai'], 2), ...some(['ro', 'luoi', 'tuigiay'], 2)] : [...some(['xo', 'noi', 'chau', 'xosat'], 2), 'kinh', pick(['ro', 'luoi'])];
      const why = o => (lv === 2 && O[o.id].m === 'tt' ? [S.dung(o.id), S.vo(o.id), T.hv] : L3 && O[o.id].c && !O[o.id].s ? [S.dung(o.id), S.trong(o.id), T.hs] : [S.dung(o.id), T.hn]);
      await m.collect({ key: 'dungnuoc-' + lv, label: L1 ? 'Nhặt đồ đựng được nước' : lv === 2 ? 'Nhặt đồ đựng được nước, không dễ vỡ' : 'Nhặt đồ đựng được nước, trong suốt', spots: arc(ok.length + no.length, B), items: [...ok.map(id => [id, true]), ...no.map(id => [id, false])].map(([id, o]) => ({ id, ok: o, html: card(id, 100) })), ask: L1 ? T.h1 : lv === 2 ? T.h2 : T.h3, explain: why, brief: o => why(o).slice(0, 2),
        found: async o => { const i = k++, c = L3 ? '#cdeeff' : ['#ff6b5c', '#4cc48b', '#8b98ac', '#ffb74d'][i % 4], r = m.prop(pail(c), C.player.x, 2.4, C.player.z, { s: 1.1 }); await Promise.all([r.move(bx + 3.9 + i * 1.5, 0, bz + 1.1, 650, 1.8), m.say(S.dung(o.id))]); } });
    }

    // ---------- KẾT: Mây Con tưới hoa, cầu vồng hiện sau nhà
    C.freeze(true); await m.walk(bx - 1.4, bz + 7.2); C.player.yaw = PI; m.shot({ x: bx, z: bz + 1.2, y: 3.2, yaw: 0, dist: 17, pitch: .24 });
    const beds = [-7.6, -5.2, -3.4, .9, 3, 5.4, 7.6].map((x, i) => { const r = m.prop(p => { p.flowers(0, 0, 9, 2, 1.3); p.cyl(0, 0, 0, .09, 1.2, '#4aa84e', { seg: 6 }); for (let j = 0; j < 6; j++) p.ball(Math.cos(j * 1.047) * .32, 1.35 + Math.sin(j * 1.047) * .32, .05, .22, ['#ff7aa2', '#ffd23f', '#b48cff', '#ff9f43'][i % 4], { seg: 7, sz: .5 }); p.ball(0, 1.35, .14, .2, '#fff3a0', { seg: 7 }); }, bx + x, 0, bz + 3.1 + (i % 2) * .7, { shadow: false }); r.g.scale.setScalar(.01); return r; });
    await Promise.all([may.move(bx - 7, 4.2, bz + 3.2, 900, .8), m.say(T.e1)]); G.sfx('win');
    const flow = m.tween(2600, u => beds.forEach((r, i) => { r.g.scale.setScalar(Math.max(.01, Math.min(1, u * 7 - i * .85))); })); await Promise.all([flow, may.move(bx + 7, 4.2, bz + 3.2, 2600)]);
    const bow = m.prop(p => ['#ff6b6b', '#ff9f43', '#ffd23f', '#7ed957', '#4aa8ff', '#a98bf0'].forEach((c, i) => p.ring(0, 0, 0, 8.4 - i * .42, .24, c, { seg: 40, flat: 1 })), bx, -9, bz - 2.9, { shadow: false }); m.play('cheer', 1500).catch(() => {}); const w = C.who('nbuild'); if (w) w.anim = 'cheer';
    await Promise.all([bow.move(bx, -.2, bz - 2.9, 1500), m.say(T.e2)]); await Promise.all([may.move(bx + 2.6, 3, bz + 4.6, 900, .6), m.say(T.e3, 'may')]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], all = Object.keys(O);
    for (const id of all) { o.push(S.trong(id), S.dung(id), S.cung(id), S.day(id)); if (O[id].w != null || id === 'luoi') o.push(S.nuoc(id)); if (O[id].m) o.push(S.hoi(id), S.bang(id)); }
    for (const k in MAT) o.push(MAT[k][1]); for (const id of ['ly', 'lo', 'chai']) o.push(S.vo(id));
    for (const id of ['khan', 'giay', 'luoi']) o.push(S.coc(id)); for (const id of ['bat', 'ton', 'ngoi']) o.push(S.coc0(id)); for (const id of ['khan', 'giay']) o.push(S.bay(id)); for (const id of ['gach', 'kinh', 'khan', 'nilong']) o.push(S.lay(id));
    for (const n of [3, 4]) { for (const id in NEED[n]) range(0, n - 1).forEach(i => o.push(S.lop(n, i, id))); o.push(S.du(n)); } for (const n of [1, 2, 3]) o.push(S.thieu(n)); for (const id of ['ngoi', 'ton', 'kinh', 'bat']) o.push(S.mai(id));
    return [...new Set(o)];
  };

  C.mission({ id: 'vatlieu', kid: 'bum', area: 'kh', skill: 'kh.vatlieu', title: 'Ngôi nhà của khách bí mật', icon: '🏠', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Hoạ sĩ bản đồ và cây dừa biết đi": quan sát sân trường, vẽ lại thành bản đồ, sửa bản đồ khi cây dừa đổi chỗ,
// cắm cờ đúng dấu X, lái xe theo bản đồ thành phố, đi theo đường chấm tới kho báu của thầy Voi
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#f0344b', cap = s => s[0].toUpperCase() + s.slice(1), hyp = Math.hypot;
  const pick = a => a[Math.floor(Math.random() * a.length)], range = n => Array.from({ length: n }, (_, i) => i), some = (l, n) => G.shuffle(l).slice(0, n);
  if (!G.learn.SKILLS['ve.quansat']) Object.assign(G.learn.SKILLS, { 've.quansat': 'Quan sát, vẽ bản đồ' });

  // ---------- đồ vật: tên, hai màu (trong sân, và bản khác màu để thử mắt), hình nhãn, hình khối (cao chừng 2.6)
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const leafy = (p, y, s = 1) => { for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; p.at(0, y, 0, a, q => { q.ball(.62 * s, .12 * s, 0, .66 * s, i % 2 ? '#4aa84e' : '#5fc455', { seg: 8, sy: .2, sz: .42, rz: .18 }); q.ball(1.3 * s, -.1 * s, 0, .46 * s, i % 2 ? '#4aa84e' : '#5fc455', { seg: 8, sy: .2, sz: .5, rz: -.75 }); }); } for (const [x, z] of [[.24, .2], [-.24, .2], [0, -.25]]) p.ball(x * s, y - .12 * s, z * s, .2 * s, '#8a5a34', { seg: 7 }); };
  const THING = {
    gieng: { ten: 'cái giếng', c: '#ff5d6c', d: '#3fa9f5', mc: 'mái đỏ', md: 'mái xanh',
      svg: c => `<path d="M22 60V34M78 60V34" ${st} stroke-width="9"/><path d="M8 36L50 6L92 36Z" fill="${c}" ${st}/><path d="M50 36V52" ${st}/><path d="M42 50H58L55 62H45Z" fill="#ffd23f" ${st}/><path d="M14 60H86L80 94H20Z" fill="#c9d0dc" ${st}/><path d="M17 77H83M40 60V77M62 60V77M50 77V94" stroke="${INK}" stroke-width="3.5"/>`,
      build: (p, c) => { p.cyl(0, 0, 0, 1.15, .95, '#b9c2d0', { seg: 14 }); p.cyl(0, .55, 0, 1.22, .2, '#d8deea', { seg: 14 }); p.cyl(0, .86, 0, 1.28, .2, '#e6ebf2', { seg: 14 }); p.cyl(0, 1.03, 0, .95, .05, '#3fa9f5', { seg: 14 }); for (const s of [-1, 1]) p.box(s * 1.05, .9, 0, .18, 1.35, .18, '#a8653a'); p.cyl(-1, 1.85, 0, .07, 2, '#7a4a2c', { seg: 6, rz: -PI / 2 }); p.cyl(0, 1.25, 0, .22, .36, '#ffd23f', { seg: 9, r2: .28 }); p.roof(0, 2.15, 0, 2, 1, 3, c, { ry: PI / 2 }); } },
    tao: { ten: 'cây táo', c: '#ff4d4d', d: '#ffd23f', mc: 'quả đỏ', md: 'quả vàng',
      svg: c => `<path d="M42 94L45 58H55L58 94Z" fill="#a8653a" ${st}/><circle cx="28" cy="46" r="21" fill="#5cc54a" ${st}/><circle cx="72" cy="46" r="21" fill="#5cc54a" ${st}/><circle cx="50" cy="32" r="27" fill="#5cc54a" ${st}/><path d="M26 46H74V58H26Z" fill="#5cc54a"/>${[[50, 20], [30, 42], [52, 48], [72, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${c}" stroke="${INK}" stroke-width="3.5"/>`).join('')}`,
      build: (p, c) => { p.cyl(0, 0, 0, .34, 1.3, '#8a5a34', { seg: 8, r2: .24 }); p.ball(0, 1.95, 0, 1, '#57b84a', { seg: 11 }); p.ball(.75, 1.6, .1, .7, '#6cc95a', { seg: 9 }); p.ball(-.75, 1.6, .1, .7, '#6cc95a', { seg: 9 }); for (const [x, y, z] of [[0, 2.35, .88], [-.45, 1.85, .93], [.45, 1.75, .95], [-1.1, 1.65, .65], [1.1, 1.6, .65], [0, 1.4, .82], [.62, 2.45, .5], [-.6, 2.5, .45]]) p.ball(x, y, z, .23, c, { seg: 8 }); } },
    nam: { ten: 'cây nấm', c: '#ff5d6c', d: '#a477e8', mc: 'mũ đỏ', md: 'mũ tím',
      svg: c => `<path d="M38 50C40 70 32 84 34 94H66C68 84 60 70 62 50Z" fill="#fff3df" ${st}/><path d="M6 54C6 22 28 6 50 6S94 22 94 54Q50 66 6 54Z" fill="${c}" ${st}/><g fill="#fff"><circle cx="50" cy="24" r="9"/><circle cx="26" cy="40" r="7"/><circle cx="74" cy="40" r="7"/><circle cx="50" cy="48" r="6"/></g>`,
      build: (p, c) => { p.cyl(0, 0, 0, .62, 1.3, '#fff3df', { seg: 12, r2: .48 }); p.ball(0, 1.3, 0, 1.4, c, { seg: 16, sy: .82 }); p.cyl(0, 1.02, 0, 1.36, .22, '#ffe3c4', { seg: 16 }); for (const [x, y, z, r] of [[0, 2.32, .5, .28], [-.8, 1.9, .75, .24], [.8, 1.9, .75, .24], [0, 1.72, 1.24, .22], [-1.2, 1.5, .4, .17], [1.2, 1.5, .4, .17]]) p.ball(x, y, z, r, '#ffffff', { seg: 8, sz: .7 }); for (const s of [-1, 1]) p.ball(s * .2, .62, .56, .08, INK, { seg: 6 }); } },
    leu: { ten: 'cái lều', c: '#ff9f43', d: '#57c46a', mc: 'màu cam', md: 'màu xanh lá',
      svg: c => `<path d="M50 14L94 90H6Z" fill="${c}" ${st}/><path d="M50 14L68 90H32Z" fill="#fffaf0" ${st}/><path d="M50 36L61 90H39Z" fill="${INK}"/><path d="M50 14V3L66 8L50 13" fill="#ffd23f" ${st} stroke-width="4"/>`,
      build: (p, c) => { p.cyl(0, 0, 0, 1.75, 2.5, c, { seg: 8, r2: .06, ry: PI / 8 }); for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * PI / 2 + PI / 4, q => q.box(0, .02, .87, .5, 2.55, .06, '#fffaf0', { rx: -.61 })); p.at(0, 0, 0, 0, q => { q.box(0, .02, 1.5, 1.1, .02, .4, '#ffe1a0'); for (let i = 0; i < 6; i++) q.box(0, i * .24, 1.69 - i * .165, 1.05 - i * .17, .25, .1, INK, { flat: 1 }); }); p.cyl(0, 2.4, 0, .05, .7, '#8a5a34', { seg: 5 }); p.box(.3, 2.75, 0, .55, .32, .05, '#ffd23f', { flat: 1 }); } },
    thuyen: { ten: 'chiếc thuyền', c: '#ffd23f', d: '#ff8fc0', mc: 'buồm vàng', md: 'buồm hồng',
      svg: c => `<path d="M50 70V6" ${st} stroke-width="7"/><path d="M56 10L90 58H56Z" fill="${c}" ${st}/><path d="M44 20L16 58H44Z" fill="#fffaf0" ${st}/><path d="M6 66H94L80 92H22Z" fill="#c9703a" ${st}/><path d="M14 78H87" stroke="#ffe1a0" stroke-width="5"/>`,
      build: (p, c) => { p.disc(0, 0, 1.75, '#7fd3f7', .06); p.at(0, .05, 0, 0, q => { for (const [y, w, d, k] of [[0, 2.1, .9, '#a8542c'], [.26, 2.6, 1.1, '#c9703a'], [.52, 3, 1.25, '#e08a4c']]) q.soft(0, y, 0, w, .32, d, k, { b: .12 }); q.box(0, .8, 0, 2.5, .05, .85, '#ffe1a0'); q.cyl(0, .8, 0, .08, 2, '#8a5a34', { seg: 7 }); for (let i = 0; i < 7; i++) { q.box(.17 + (1.25 - i * .17) / 2, 1.05 + i * .235, 0, 1.25 - i * .17, .245, .08, c, { flat: 1 }); if (i < 6) q.box(-.17 - (.85 - i * .13) / 2, 1.05 + i * .235, 0, .85 - i * .13, .245, .08, '#fffaf0', { flat: 1 }); } q.ball(0, 2.85, 0, .13, RED, { seg: 7 }); }); } },
    coi: { ten: 'cối xay gió', c: '#ff5d6c', d: '#3fa9f5', mc: 'cánh đỏ', md: 'cánh xanh',
      svg: c => `<path d="M36 40H64L74 94H26Z" fill="#fff3df" ${st}/><path d="M43 94V76H57V94" fill="#a8653a" ${st} stroke-width="4"/>${[45, 135, 225, 315].map(a => `<rect x="43" y="-8" width="14" height="40" rx="3" transform="rotate(${a} 50 38)" fill="${c}" ${st} stroke-width="4"/>`).join('')}<circle cx="50" cy="38" r="8" fill="#ffd23f" ${st}/>`,
      build: (p, c) => { p.cyl(0, 0, 0, 1, 2.1, '#fff3df', { seg: 10, r2: .66 }); p.cone(0, 2.1, 0, .82, .75, '#8a5a34', { seg: 10 }); p.box(0, 0, .93, .5, .85, .14, '#a8653a'); p.at(0, 1.85, .82, 0, q => { for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; q.box(Math.cos(a) * .25, Math.sin(a) * .25, 0, .46, 1.15, .07, c, { rz: a - PI / 2, flat: 1 }); q.box(Math.cos(a) * .25, Math.sin(a) * .25, .05, .08, 1.15, .05, '#fffaf0', { rz: a - PI / 2, flat: 1 }); } q.ball(0, 0, .08, .2, '#ffd23f', { seg: 8 }); }); } },
    truot: { ten: 'cầu trượt', c: '#ffd23f', d: '#a477e8', mc: 'màu vàng', md: 'màu tím',
      svg: c => `<path d="M14 94V26M36 94V26M14 44H36M14 60H36M14 76H36" fill="none" ${st} stroke-width="6"/><path d="M10 26H40C54 30 58 78 94 82V94C48 92 46 44 36 38H10Z" fill="${c}" ${st}/><path d="M12 26V10H34V26" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>`,
      build: (p, c) => { p.at(-.95, 0, 0, 0, q => { for (const s of [-1, 1]) { for (const z of [-1, 1]) q.cyl(s * .35, 0, z * .5, .08, 2.5, RED, { seg: 6 }); } for (let i = 0; i < 4; i++) q.box(-.35, .35 + i * .38, 0, .1, .1, 1, '#fffaf0'); q.box(0, 1.65, 0, .9, .14, 1.15, '#3fa9f5'); for (const z of [-1, 1]) q.box(0, 2.35, z * .5, .8, .12, .1, RED); }); const pt = [[-.55, 1.72], [.1, 1.3], [.75, .72], [1.3, .34], [2, .22]]; for (let i = 0; i < 4; i++) { const [a, b] = pt[i], [x, y] = pt[i + 1], l = hyp(x - a, y - b) + .08, r = Math.atan2(y - b, x - a); p.box((a + x) / 2, (b + y) / 2, 0, l, .1, .95, c, { rz: r, flat: 1 }); for (const z of [-1, 1]) p.box((a + x) / 2, (b + y) / 2 + .02, z * .5, l, .26, .1, c, { rz: r }); } } },
    dua: { ten: 'cây dừa',
      svg: () => `<path d="M46 94C44 70 44 50 52 34" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M46 94C44 70 44 50 52 34" fill="none" stroke="#ffc94d" stroke-width="9" stroke-linecap="round"/><g fill="#5cc54a" ${st} stroke-width="4"><path d="M52 32C38 14 18 16 6 34C24 28 38 32 52 32Z"/><path d="M52 32C66 14 86 16 96 34C80 28 66 32 52 32Z"/><path d="M52 32C36 32 22 44 20 62C32 48 44 42 52 32Z"/><path d="M52 32C68 32 82 44 84 62C72 48 60 42 52 32Z"/><path d="M52 32C42 20 44 8 54 2C64 10 62 22 52 32Z"/></g><circle cx="46" cy="40" r="6" fill="#8a5a34"/><circle cx="59" cy="40" r="6" fill="#8a5a34"/>`,
      build: p => { p.cyl(0, 0, 0, .3, 2.6, '#ffc94d', { seg: 9, r2: .22 }); for (const [x, y, r] of [[.1, .4, .15], [-.12, .85, .13], [.08, 1.35, .14], [-.08, 1.8, .12], [.07, 2.2, .1]]) p.ball(x, y, .26 - y * .03, r, '#b8743a', { seg: 7, sz: .45 }); leafy(p, 2.65); p.ball(-.55, .02, .3, .3, '#5cc54a', { seg: 7, sy: .7 }); p.ball(.5, .02, .25, .34, '#4aa84e', { seg: 7, sy: .7 }); } },
    huou: { ten: 'Hươu Nghêu',
      svg: () => `<path d="M22 94V66M36 94V68M54 94V68M66 94V66" ${st} stroke-width="11"/><path d="M22 92V66M36 92V68M54 92V68M66 92V66" stroke="#ffc94d" stroke-width="4"/><path d="M16 54C16 46 40 46 52 48L60 22H74L72 60C70 74 18 74 16 54Z" fill="#ffc94d" ${st}/><path d="M58 24C56 10 74 8 80 14L94 22C96 32 84 34 74 30Z" fill="#ffc94d" ${st}/><g fill="#b8743a"><circle cx="30" cy="58" r="5"/><circle cx="46" cy="60" r="5"/><circle cx="62" cy="52" r="5"/><circle cx="66" cy="38" r="4"/></g><circle cx="74" cy="19" r="3.5" fill="${INK}"/><path d="M62 10C50 -2 40 2 36 12M64 9C64 -4 74 -6 80 2" fill="none" stroke="#4aa84e" stroke-width="8" stroke-linecap="round"/>`,
      build: p => giraffe(p) },
  };
  // Hươu Nghêu: chân dài, cổ dài, đội chùm lá dừa. leg: chân đạp khi bay
  const giraffe = (p, leg = 0) => {
    const Y = '#ffc94d', B = '#b8743a'; for (const [x, z, k] of [[-.36, .34, 1], [.36, .34, -1], [-.36, -.42, -1], [.36, -.42, 1]]) { p.cyl(x, leg ? .1 : 0, z, .13, 1.15, Y, { seg: 7, rx: leg * k }); p.ball(x, leg ? .1 : .1, z, .17, B, { seg: 7, sy: .8 }); }
    p.ball(0, 1.4, -.05, .66, Y, { seg: 12, sy: .78, sz: 1.2 }); p.cyl(0, 1.5, .42, .28, 1.4, Y, { seg: 9, r2: .2, rx: .1 }); for (const [x, y, z, r] of [[.5, 1.55, .2, .2], [-.5, 1.5, .25, .2], [.42, 1.35, -.45, .19], [-.45, 1.4, -.4, .2], [.12, 1.85, .7, .12], [-.12, 2.15, .7, .11], [.12, 2.45, .68, .1], [0, 1.3, .7, .15]]) p.ball(x, y, z, r, B, { seg: 7, sz: .6 });
    p.ball(0, 3.05, .62, .42, Y, { seg: 12 }); p.ball(0, 2.9, .98, .3, '#ffe3a8', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .2, 3.2, .94, .13, '#ffffff', { seg: 8 }); p.ball(s * .2, 3.2, 1.04, .075, INK, { seg: 7 }); p.ball(s * .1, 2.94, 1.26, .04, B, { seg: 5 }); p.ball(s * .55, 3.15, .5, .2, Y, { seg: 8, sy: .5, sz: .5 }); p.ball(s * .3, 2.95, .92, .09, '#ff9fb2', { seg: 6 }); } p.box(0, 2.73, 1.22, .24, .05, .05, '#a8434f');
    p.at(0, 3.45, .5, 0, q => leafy(q, 0, .72)); p.cyl(0, 1.35, -.82, .05, .5, Y, { seg: 5, rx: -.8 }); p.ball(0, 1.72, -1.22, .12, B, { seg: 6 });
  };
  const K7 = ['gieng', 'tao', 'nam', 'leu', 'thuyen', 'coi', 'truot'], ten = k => THING[k].ten, solid = (k, c) => p => THING[k].build(p, c || THING[k].c);
  const inner = (k, c) => THING[k].svg(c || THING[k].c), icon = (k, c, px = 104) => `<svg viewBox="-4 -8 108 108" style="width:${px}px;height:${px}px;display:block">${inner(k, c)}</svg>`;

  // ---------- câu nói
  const PH = r => (r ? 'gần' : 'xa'), COT = ['bên trái', 'chính giữa', 'bên phải'], cho = ([c, r]) => `phía ${PH(r)}, ${COT[c + 1]}`;      // ô [cột -1 0 1, hàng 0 xa 1 gần]
  const S = {
    khong: k => `Trong sân không có ${ten(k)}.`, nay: k => `${cap(ten(k))} này ${THING[k].md}.`, that: k => `${cap(ten(k))} trong sân ${THING[k].mc}.`,
    dat: (k, a) => `Con đặt ${ten(k)} ở ${cho(a)}.`, san: (k, a) => `Ngoài sân, ${ten(k)} ở ${cho(a)}.`, chua: k => `Con chưa đặt ${ten(k)} lên bản đồ.`, ve: (k, a) => `Bản đồ này vẽ ${ten(k)} ở ${cho(a)}.`,
    co: k => `Con cắm cờ cạnh ${ten(k)}.`, x: k => `Trên bản đồ, dấu X ở cạnh ${ten(k)}.`, hang: r => `Kho báu ở cạnh một thứ nằm phía ${PH(r)}.`, cot: c => `Thứ đó nằm ${COT[c + 1]}.`, la: k => `Đó là ${ten(k)}.`,
    khu: b => `Con tới ${b.name}.`, huong: d => `Trên bản đồ, dấu X ở ${d} trường.`,
    toi: k => `Tới ${ten(k)} rồi!`, chuaToi: k => `Đường chấm chưa tới ${ten(k)}.`, ngoai: k => `Đường chấm không đi qua ${ten(k)}.`, ke: k => `Tiếp theo là ${ten(k)}.`,
  };
  const DIR = { '0,-1': 'phía trên', '-1,0': 'bên trái', '1,0': 'bên phải', '-1,-1': 'phía trên, bên trái', '1,-1': 'phía trên, bên phải' };
  const T = {
    ra: 'Con ra giữa sân xem có những gì nhé.', nhin: 'Con nhìn kỹ đồ vật trong sân.', nhat: 'Con nhặt những hình giống hệt đồ trong sân nhé.', nhat3: 'Coi chừng, có hình bị tô sai màu đó!', timKhac: 'Con so với đồ trong sân nhé.',
    dat: 'Con đặt từng hình vào đúng chỗ trên bản đồ.', xa: 'Thứ ở xa thì nằm phía trên bản đồ.', thu: 'Thầy đặt thử hai hình, mà có hình sai chỗ.', sua: 'Con sửa lại, rồi đặt nốt nhé.', datOk: 'Bản đồ giống hệt cái sân rồi!',
    lac: 'Khoan đã! Cây dừa vừa nhúc nhích!', h1: 'Suỵt! Tớ là Hươu Nghêu, đang chơi trốn tìm mà!', doi: 'Hươu Nghêu đổi chỗ rồi.', nao: 'Bản đồ nào đúng với cái sân bây giờ?', naoOk: 'Đúng rồi! Sân đổi thì bản đồ cũng đổi.',
    nho: 'Thầy nhớ ra rồi! Dấu X ở trên bản đồ kìa.', cam: 'Con cắm cờ vào đúng chỗ đó ngoài sân nhé.', camChua: 'Con chưa cắm cờ vào chỗ nào.',
    ruong: 'Ơ, trong rương chỉ có thêm một tấm bản đồ!', hai: 'À, thầy sợ mất nên giấu tới hai lần!',
    xe: 'Con lên xe, mình đi tới dấu X nhé.', tp: 'Đây là bản đồ thành phố. Trường Vui ở giữa.', lai: 'Con lái xe tới khu có dấu X nhé.', khongX: 'Chỗ đó không có dấu X.', laiOk: 'Tới đúng khu rồi! Con đọc bản đồ giỏi quá.',
    duong: 'Kho báu ở cuối đường chấm đỏ.', duong2: 'Con đi từ lá cờ, gặp gì trước thì tới đó trước.', lan: 'Con lần theo từng chấm đỏ nhé.', duongOk: 'Con theo đúng đường rồi! Dấu X kia kìa!', x: 'Dấu X kia kìa! Con chạy tới nhé!',
    quen: 'Ơ, cây dừa này trông quen quá!', h3: 'Ôi, trốn ở đây mà vẫn bị tìm ra!', dieu: 'Kho báu đây rồi: con diều voi hồi thầy còn bé!', mo: 'Con lại gần mở rương nhé.', h4: 'Để tớ giữ dây cho! Ối, ối! Tớ bay rồi!',
  };
  const story = h => [`${h} ơi, thầy giấu kho báu, rồi quên mất chỗ!`, 'Con làm hoạ sĩ bản đồ giúp thầy nhé?'], end = 'Ha ha, có hươu bay kìa! Cám ơn hoạ sĩ bản đồ tí hon!';

  // ---------- hình trên nhãn: bản đồ sân, bản đồ thành phố
  const paper = (w, h) => `<path d="M6 10Q${w * .25} 2 ${w * .5} 8T${w - 6} 8Q${w - 1} ${h * .5} ${w - 7} ${h - 7}Q${w * .7} ${h - 1} ${w * .5} ${h - 7}T7 ${h - 7}Q1 ${h * .5} 6 10Z" fill="#ffe7b3" ${st}/>`;
  const yardMap = (L, n) => { const w = n === 2 ? 170 : 236, h = 168, X = c => w / 2 + c * (n === 2 ? 40 : 74), Y = r => 46 + r * 76; let s = paper(w, h); for (const c of n === 2 ? [-1, 1] : [-1, 0, 1]) for (const r of [0, 1]) s += `<circle cx="${X(c)}" cy="${Y(r)}" r="33" fill="#f7d38c"/>`; for (const k in L) s += `<g transform="translate(${X(L[k][0]) - 32} ${Y(L[k][1]) - 32}) scale(.64)">${inner(k)}</g>`; return `<svg viewBox="0 0 ${w} ${h}" style="width:${w * .86}px;height:${h * .86}px;display:block">${s}</svg>`; };
  const cross = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-14 -14L14 14M14 -14L-14 14" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path transform="translate(${x} ${y}) scale(${k})" d="M-14 -14L14 14M14 -14L-14 14" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`;
  const cityMap = (b, lv, px) => {                                                // 3 x 3 khu quanh trường, đường đi màu đỏ (mức 3 không vẽ hình khu và đường)
    const S0 = C.blocks.school, W = 246, Q = v => 41 + v * 82; let s = `<rect x="3" y="3" width="240" height="240" rx="18" fill="#fffaf0" ${st}/>`;
    for (const o of Object.values(C.blocks)) { const i = o.at[0] - S0.at[0] + 1, j = o.at[1] - S0.at[1] + 1; if (i < 0 || j < 0 || i > 2 || j > 2) continue; const me = o === S0; s += `<rect x="${Q(i) - 33}" y="${Q(j) - 33}" width="66" height="66" rx="12" fill="${me ? '#ffd97a' : '#c5ebae'}" stroke="${INK}" stroke-width="${me ? 5 : 3}"/>`; if (me || lv < 3) s += `<text x="${Q(i)}" y="${Q(j) + 15}" text-anchor="middle" font-size="42">${o.icon}</text>`; }
    const dx = b.at[0] - S0.at[0], dy = b.at[1] - S0.at[1]; if (lv < 3) s += `<path d="M${Q(1)} ${Q(1) + 41}${dy ? `H${Q(1) + (dx || 1) * 41}V${Q(1 + dy) + 41}` : ''}H${Q(1 + dx)}" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="1 11" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 ${W} ${W}" style="width:${px}px;height:${px}px;display:block">${s}${cross(Q(1 + dx) + 19, Q(1 + dy) + 19, .95)}</svg>`;
  };

  // ---------- vật trong cảnh
  const sheet = (w, d) => p => { p.slab(0, 0, w + .3, d + .3, '#8a5a34', .05); p.slab(0, 0, w, d, '#ffe7b3', .09); for (const s of [-1, 1]) { p.cyl(s * w / 2, .22, -d / 2, .22, d, '#e8bf78', { seg: 9, rx: PI / 2 }); for (const z of [-1, 1]) p.ball(s * w / 2, .22, z * d / 2, .3, '#c98a4b', { seg: 8 }); } };
  const redX = p => { for (const r of [-1, 1]) { p.box(0, 0, 0, 2, .06, .56, '#ffffff', { ry: r * PI / 4, flat: 1 }); p.box(0, .05, 0, 1.8, .08, .36, RED, { ry: r * PI / 4, flat: 1 }); } };
  const flag = p => { p.cyl(0, 0, 0, .09, 2.7, '#fffaf0', { seg: 7 }); p.ball(0, 2.75, 0, .15, '#ffd23f', { seg: 7 }); p.part(.05, 1.75, 0, q => { for (let i = 0; i < 5; i++) q.box(.14 + i * .24, .05 + i * .05, 0, .26, .84 - i * .1, .07, RED, { flat: 1 }); }, (g, t) => { g.rotation.y = Math.sin(t * 3) * .3; }); };
  const dirt = p => { p.ball(0, 0, 0, .95, '#8f5f3e', { seg: 12, sy: .38 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .85, .05, Math.sin(i * 1.047) * .85, .24, '#a87650', { seg: 6 }); };
  const chest = p => { p.soft(0, 0, 0, 2.6, 1.15, 1.6, '#a8653a', { b: .1 }); p.box(0, 1.02, 0, 2.3, .14, 1.3, '#5a3420'); for (const s of [-1, 0, 1]) p.box(s * 1.05, .02, .02, .22, 1.14, 1.66, '#ffd23f'); p.box(0, .62, .84, .5, .5, .1, '#ffb52e'); p.ball(0, .86, .9, .09, INK, { seg: 7 }); };
  const lid = p => { p.cyl(-1.3, 0, .8, .8, 2.6, '#b8743a', { seg: 14, rz: -PI / 2 }); for (const s of [-1, 0, 1]) p.cyl(s * 1.05 - .11, 0, .8, .84, .22, '#ffd23f', { seg: 14, rz: -PI / 2 }); };   // bản lề ở mép sau
  const scroll = p => { p.box(0, .1, 0, 1.6, 1.15, .08, '#ffe7b3', { flat: 1 }); for (const y of [0, 1.2]) p.cyl(-.95, y + .04, 0, .13, 1.9, '#c98a4b', { seg: 8, rz: -PI / 2 }); for (const r of [-1, 1]) p.box(.35, .3, .07, .12, .5, .04, RED, { rz: r * .75, flat: 1 }); for (let i = 0; i < 3; i++) p.ball(-.6 + i * .25, .9 - i * .12, .07, .06, RED, { seg: 5 }); };
  // diều hình voi: tai là cánh, vòi và đuôi ruy băng
  const kite = p => {
    const V = '#6cb8ff', R = [RED, '#ff9f43', '#ffd23f', '#57c46a', '#a477e8']; for (const s of [-1, 1]) { p.ball(s * 1.75, .35, -.1, 1.45, '#4f9ff0', { seg: 16, sz: .08, sy: 1.12, rz: s * .25 }); p.ball(s * 1.8, .32, .04, 1.05, '#ffb3c9', { seg: 14, sz: .08, sy: 1.12, rz: s * .25 }); }
    p.ball(0, .2, .05, 1.3, V, { seg: 18, sz: .18, sy: 1.05 }); for (const s of [-1, 1]) { p.ball(s * .48, .55, .26, .24, '#ffffff', { seg: 10, sz: .4 }); p.ball(s * .45, .52, .36, .13, INK, { seg: 8, sz: .5 }); p.ball(s * .8, .02, .24, .2, '#ff8fb0', { seg: 8, sz: .3 }); p.cone(s * .5, -.35, .26, .13, .55, '#fffaf0', { seg: 7, rx: PI }); }
    for (let i = 0; i < 6; i++) p.ball(Math.sin(i * .6) * .22, .05 - i * .32, .34 + i * .03, .34 - i * .028, i % 2 ? '#8ccaff' : V, { seg: 9, sz: .7 }); p.cyl(0, 1.35, 0, .5, .12, '#5b4d8f', { seg: 12 }); p.box(0, 1.45, 0, 1.3, .1, .5, '#5b4d8f');
    for (const s of [-1, 0, 1]) p.part(s * .8, -1, -.05, q => { for (let i = 0; i < 7; i++) q.ball(Math.sin(i * .9 + s) * .2, -i * .4, 0, .2, R[(i + s + 5) % 5], { seg: 7, sz: .3 }); }, (g, t) => { g.rotation.z = Math.sin(t * 2.4 + s) * .22; });
  };

  async function steps(m, lv) {
    const B = C.blocks.school, bx = B.x, bz = B.z, P = C.player, L1 = lv === 1, n = L1 ? 2 : 3, cols = L1 ? [-1, 1] : [-1, 0, 1], teacher = C.who('nschool');
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    const YX = c => bx - .7 + c * (L1 ? 4.8 : 7.1), YZ = r => bz - .5 + r * 4.3, MX = c => bx + c * (L1 ? 2.9 : 5), MZ = r => bz + 7.5 + r * 3.5;       // chỗ thật ngoài sân, chỗ trên bản đồ
    const VIEW = { z: -2.6, y: 1, dist: 24.5, pitch: .84 }, view = { x: bx, z: bz + 5.4, y: 1, yaw: 0, dist: 24.5, pitch: .84 };
    m.clean(() => { if (teacher) Object.assign(teacher, { to: null, x: teacher.home.x, z: teacher.home.z, yaw: teacher.home.yaw }); });

    // xếp sân: cây dừa luôn ở hàng xa, cạnh nó còn một ô trống ở hàng xa để lát nữa đi sang
    const back = G.shuffle(cols), at = { dua: [back[0], 0] }, hole = [back[1], 0], things = some(K7, lv + 1), cells = G.shuffle([...back.slice(2).map(c => [c, 0]), ...cols.map(c => [c, 1])]); things.forEach((k, i) => { at[k] = cells[i]; });
    const all = [...things, 'dua'], yard = {}, other = K7.filter(k => !things.includes(k));
    for (const k of all) yard[k] = m.prop(solid(k), YX(at[k][0]), 9, YZ(at[k][1]), { sr: 1.2, s: .92 });
    const drop = Promise.all(all.map((k, i) => yard[k].move(yard[k].x, 0, yard[k].z, 700 + i * 260))); drop.then(() => G.sfx('pop')).catch(() => {});
    await m.go({ x: bx, z: bz + 9.5 }, { say: T.ra, icon: '👀' }); await drop;

    // 1. QUAN SÁT: nhặt hình những thứ có trong sân
    {
      const bad = L1 ? some(other, 2).map(k => [k, 0]) : lv === 2 ? [...some(other, 1).map(k => [k, 0]), ...some(things, 2).map(k => [k, 1])] : [...some(other, 1).map(k => [k, 0]), ...some(things, 3).map(k => [k, 1])];
      const spots = G.shuffle([[-8.6, 9.2], [-4.3, 8.9], [0, 9.2], [4.3, 8.9], [8.6, 9.2], [-9.4, 12.8], [-5, 13], [5.6, 13], [9.8, 12.8]]).map(([x, z]) => ({ x: bx + x, z: bz + z }));
      await m.collect({ key: 'nhin-' + [...things].sort().join('-'), label: 'Tìm hình có trong sân: ' + all.map(ten).join(', '), shot: view, spots, items: [...all.map(k => ({ ok: true, k, html: icon(k), y: .9 })), ...bad.map(([k, sai]) => ({ ok: false, k, sai, html: icon(k, sai ? THING[k].d : null), y: .9 }))],
        ask: again => m.say(lv < 3 ? [T.nhin, T.nhat] : again ? [T.nhat] : [T.nhat, T.nhat3]), explain: o => (o.sai ? [S.nay(o.k), S.that(o.k)] : [S.khong(o.k), T.timKhac]) });
    }

    // tấm bản đồ khổng lồ trải trên sân
    let map = []; const lay = L => { map = [m.prop(sheet(L1 ? 10.6 : 16, 7.2), bx, 0, bz + 9.3, { shadow: false })]; for (const k in L) map.push(put(k, L[k])); }, put = (k, a) => m.prop(solid(k), MX(a[0]), .3, MZ(a[1]) - .1, { s: k === 'huou' || k === 'dua' ? .46 : .55, shadow: false }), roll = () => map.splice(0).forEach(x => x.remove());

    // 2. ĐẶT LÊN BẢN ĐỒ: bước vào ô thì thả hình đang đội; bước lên hình đã đặt thì nhấc lên lại
    {
      lay({}); const cell = [0, 1].flatMap(r => cols.map(c => [c, r])), same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1], on = {}, mini = {}; let hand = [];
      const show = () => { m.carry(null); if (hand.length) m.carry({ build: p => p.at(0, .1, 0, 0, solid(hand[0]), .62) }); }, off = k => { delete on[k]; if (mini[k]) { mini[k].remove(); delete mini[k]; } }, set = (k, a) => { off(k); on[k] = a; mini[k] = put(k, a); hand = hand.filter(x => x !== k); };
      const pre = {}; if (lv === 3) { const [a, b] = some(things, 2), used = [at[a]]; pre[a] = at[a]; pre[b] = pick(cell.filter(c => !same(c, at[b]) && !used.some(u => same(u, c)))); }
      const start = () => { all.forEach(off); hand = G.shuffle(all.filter(k => !pre[k])); for (const k in pre) set(k, pre[k]); show(); };
      const err = () => { const w = all.find(k => on[k] && !same(on[k], at[k])) || all.find(k => !on[k]); return w ? { k: w, a: on[w] } : true; };
      await m.make({ key: 'dat-' + all.map(k => k + at[k].join('')).join('-'), label: `Đặt ${all.length} đồ vật lên bản đồ` + (lv === 3 ? ', sửa chỗ sai' : ''), shot: VIEW, okAt: [L1 ? 8 : 10.3, 4],
        build: api => {
          for (const a of cell) api.pad(MX(a[0]) - bx, MZ(a[1]) - bz - 8, '', async s => {
            if (!C.auto) { await m.nap(280); if (hyp(P.x - s.x, P.z - s.z) > 1.75) return; }                                     // chỉ đi ngang qua thì không thả
            const old = Object.keys(on).find(k => same(on[k], a)), k = hand[0]; if (!old && !k) return; if (old) { off(old); if (k) set(k, a); hand.unshift(old); } else { set(k, a); G.sfx('star'); } show();
          }, { color: '#f7c873', r: 1.5 }); start();
        },
        check: err, reset: () => { all.filter(k => on[k] && !same(on[k], at[k])).forEach(k => { off(k); hand.unshift(k); }); show(); },
        wrong: () => { all.forEach(k => set(k, at[k])); const [a, b] = things; set(a, at[b]); set(b, at[a]); show(); },
        solve: async fast => { for (const k of all.filter(x => !same(on[x], at[x]))) { set(k, at[k]); show(); if (!fast) { G.sfx('star'); await m.nap(700); } } },
        ask: lv < 3 ? [T.dat, T.xa] : [T.thu, T.sua], explain: r => (r.a ? [S.dat(r.k, r.a), S.san(r.k, at[r.k])] : [S.chua(r.k), S.san(r.k, at[r.k])]), after: T.datOk });
      m.carry(null); Object.values(mini).forEach(x => x.remove());
    }

    // ---------- bất ngờ: cây dừa là Hươu Nghêu đang chơi trốn tìm
    let shake = true; const jig = t => { if (shake) yard.dua.g.rotation.z = Math.sin(t * 17) * .09 * (Math.sin(t * 2.2) > -.3 ? 1 : 0); }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig)); roll();
    const dx0 = YX(at.dua[0]), dz0 = YZ(0), hx = YX(hole[0]); await m.go({ x: dx0, z: bz + 8.4 }, { say: T.lac, icon: '❓', r: 2.8 }); shake = false; C.W.ticks.delete(jig); hold(); await m.walk(dx0 + 3, bz + 9.6); P.yaw = PI + .8; m.shot({ x: dx0 + .6, z: bz + 6.4, y: 2, yaw: 0, dist: 12.5, pitch: .34 });
    yard.dua.remove(); G.sfx('star'); const gi = yard.huou = m.prop(giraffe, dx0, 0, dz0, { sr: 1.3 }); await gi.move(dx0, 0, bz + 7, 1000, 3.6); G.sfx('pop');
    await m.say(T.h1, 'huou'); m.shot({ x: (dx0 + hx) / 2, z: bz + 3, y: 1.4, yaw: 0, dist: 21, pitch: .55 }); gi.g.rotation.y = Math.atan2(hx - dx0, dz0 - bz - 7); const hop = t => { gi.g.rotation.z = Math.sin(t * 13) * .12; }; C.W.ticks.add(hop); m.clean(() => C.W.ticks.delete(hop)); await gi.move(hx, 0, dz0, 1700, 3.2); C.W.ticks.delete(hop); gi.g.rotation.set(0, 0, 0);
    delete at.dua; at.huou = hole; const old = { ...at, huou: [back[0], 0] }; free();

    // 3. SÂN ĐỔI, BẢN ĐỒ ĐỔI: chọn bản đồ đúng với sân bây giờ
    {
      const [a, b] = things, swap = { ...at, [a]: at[b], [b]: at[a] }, opts = [{ ok: true, L: at }, { L: old, k: 'huou' }, ...(L1 ? [] : [{ L: swap, k: a }])];
      await m.choose({ key: 'doi-' + back[0] + back[1] + '-' + things.join('-'), label: 'Hươu đổi chỗ: chọn bản đồ đúng', at: { x: bx, z: bz + 14.4 }, gap: L1 ? 8 : 7, shot: { x: bx, z: bz + 5.9, y: 1, yaw: 0, dist: 25.5, pitch: .84 }, options: opts.map(o => ({ ...o, y: .2, html: yardMap(o.L, n) })),
        ask: [T.doi, T.nao], explain: o => [S.ve(o.k, o.L[o.k]), S.san(o.k, at[o.k])], after: lv < 3 ? T.naoOk : undefined });
    }

    // 4. TỪ BẢN ĐỒ RA SÂN: cắm cờ cạnh đúng đồ vật có dấu X (mức 3: suy ra từ hai lời nhớ)
    const goal = pick(things), F = k => [YX(at[k][0]) + 2.35, YZ(at[k][1]) + .5]; lay(at); let fl = null, pole = null, X = null; const mark = () => { X = m.prop(redX, MX(at[goal][0]) + 1.75, .2, MZ(at[goal][1]), { s: .8, shadow: false }); map.push(X); }; if (lv < 3) mark();
    const plant = k => { fl = k; const [x, z] = F(k); if (!pole) pole = m.prop(flag, x, 0, z); else { pole.x = x; pole.z = z; pole.g.position.set(x, .14, z); } pole.g.visible = true; };
    await m.make({ key: 'cam-' + goal + at[goal].join(''), label: lv < 3 ? `Dấu X ở cạnh ${ten(goal)}` : `Suy ra chỗ giấu: ${cho(at[goal])}`, shot: VIEW, okAt: [L1 ? 8 : 10.3, 4],
      build: api => { for (const k of [...things, 'huou']) { const [x, z] = F(k); api.pad(x - bx, z - bz - 8, '', async s => { if (!C.auto) { await m.nap(220); if (hyp(P.x - s.x, P.z - s.z) > 1.6) return; } plant(k); G.sfx('star'); }, { pad: false, build: dirt, r: 1.4 }); } },
      check: () => fl === goal || { k: fl }, reset: () => { fl = null; if (pole) pole.g.visible = false; }, wrong: () => plant(things.find(k => k !== goal)), solve: async fast => { if (!fast) await m.nap(500); plant(goal); },
      ask: lv < 3 ? [T.nho, T.cam] : [S.hang(at[goal][1]), S.cot(at[goal][0]), T.cam], explain: r => [r.k ? S.co(r.k) : T.camChua, ...(lv < 3 ? [S.x(goal)] : [S.hang(at[goal][1]), S.cot(at[goal][0])])], brief: () => (lv < 3 ? [S.x(goal)] : [S.hang(at[goal][1]), S.cot(at[goal][0]), S.la(goal)]) });

    // ---------- đào lên: trong rương chỉ có một tấm bản đồ nữa
    roll(); const [gx, gz] = F(goal); hold(); await m.walk(gx + (gx > bx + 6 ? -2.2 : 2), gz + 3); P.yaw = PI; m.shot({ x: gx, z: gz + 1, y: 1.3, yaw: 0, dist: 11, pitch: .42 }); if (pole) pole.remove(); G.sfx('pop');
    const open = async (x, z, s) => { const c = m.prop(chest, x, -1.7, z, { s, shadow: false }), l = m.prop(lid, x, -1.7 + 1.12 * s, z - .8 * s, { s, shadow: false }); await Promise.all([c.move(x, 0, z, 800), l.move(x, 1.12 * s, z - .8 * s, 800)]); await m.tween(300, u => { c.g.rotation.z = l.g.rotation.z = Math.sin(u * PI * 4) * .06; }); G.sfx('star'); await m.tween(600, u => { l.g.rotation.x = -1.45 * u; }); return [c, l]; };
    const box1 = await open(gx, gz + .6, .72), sc = m.prop(scroll, gx, .3, gz + .6, { shadow: false }); await sc.move(gx, 1.7, gz + .9, 700, .8); m.play('cheer', 700).catch(() => {}); await m.say([T.ruong, T.hai]); free();

    // 5. BẢN ĐỒ THÀNH PHỐ: lái xe tới khu có dấu X
    const near = Object.values(C.blocks).filter(b => b !== B && Math.abs(b.at[0] - B.at[0]) < 2 && b.at[1] <= B.at[1] && b.at[1] > B.at[1] - 2), D = pick(near), dx = D.x, dz = D.z, dir = DIR[[D.at[0] - B.at[0], D.at[1] - B.at[1]]];
    await m.ride('buggy', { say: T.xe, at: { x: bx + 5, z: bz + 20.8 } }); box1.forEach(x => x.remove()); sc.remove(); roll(); all.concat('huou').forEach(k => yard[k] && yard[k].remove());
    const hud = m.label(`<div class="CT-c item" style="padding:6px">${cityMap(D, lv, 210)}</div>`, () => (C.view.dist > 50 ? { x: bx - 1, y: 0, z: bz + 17 } : { x: P.x - Math.cos(C.view.yaw) * 6.2, y: .6, z: P.z + Math.sin(C.view.yaw) * 6.2 }), { far: 400, ref: 20, min: .95, max: 1 });
    {
      const no = some(near.filter(b => b !== D), L1 ? 1 : 2), gate = b => ({ x: b.x, z: b.z + 20.6 }), tell = async (b, l, giu) => { m.shot({ x: b.x, z: b.z + 17.5, y: 1, yaw: 0, dist: 22, pitch: 1.08 }); await m.say(l); if (!giu) m.shot(null); };          // tới nơi thì nhìn từ trên cao, không vướng mái nhà
      await m.choose({ key: 'khu-' + D.id, label: `Bản đồ thành phố: tới ${D.name}`, options: [D, ...no].map(b => ({ ok: b === D, b, at: gate(b), html: `<span style="font-size:70px">${b.icon}</span>` })), shot: { x: bx, z: bz - 1, y: 0, yaw: 0, dist: 106, pitch: 1.16 },
        ask: [T.tp, T.lai], explain: o => tell(o.b, [S.khu(o.b), T.khongX, S.huong(dir)]), brief: o => tell(o.b, [S.khu(o.b), S.huong(dir)]), after: o => tell(o.b, T.laiOk, 1) });
    }
    hud.remove(); while (P.frozen) C.freeze(false); m.unride(); P.yaw = PI; m.shot(null); if (teacher) Object.assign(teacher, { to: null, x: dx - 10.4, z: dz + 11.6, yaw: PI / 2 });

    // 6. (mức 2, 3) ĐI THEO ĐƯỜNG CHẤM: đồ vật nằm trên đường, gặp gì trước thì tới đó trước; đường không gấp dưới 40 độ và không sượt qua vật khác
    if (!L1) {
      const len = lv + 1, ks = some(K7, len + 1), spot = [-1, 0, 1].flatMap(c => [0, 1].map(r => [c * 4.3, r * 2.9 - 1.45])), S0 = [-7.1, 1.3], E0 = [7.1, -1.2]; let way = null, pos = null;
      const seg = (p, a, b) => { const ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ux + (p[1] - a[1]) * uz) / (ux * ux + uz * uz))); return hyp(p[0] - a[0] - ux * t, p[1] - a[1] - uz * t); }, gap = (a, b, c) => ((a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1])) / hyp(a[0] - b[0], a[1] - b[1]) / hyp(c[0] - b[0], c[1] - b[1]), side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), hit = (a, b, c, d) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
      for (let t = 0; t < 4000 && !way; t++) { const q = some(spot, len + 1), w = [S0, ...q.slice(0, len), E0]; let ok = true; for (let i = 0; i < w.length - 1 && ok; i++) { for (const p of [...q, S0, E0]) if (p !== w[i] && p !== w[i + 1] && seg(p, w[i], w[i + 1]) < 1.7) ok = false; if (i && gap(w[i - 1], w[i], w[i + 1]) > .766) ok = false; for (let j = i + 2; j < w.length - 1; j++) if (hit(w[i], w[i + 1], w[j], w[j + 1])) ok = false; } if (ok) { way = w; pos = q; } }
      const cz = dz + 9, dots = p => { for (let i = 0; i < way.length - 1; i++) { const a = way[i], b = way[i + 1], l = hyp(b[0] - a[0], b[1] - a[1]), k = Math.round(l / .52); for (let j = 1; j < k; j++) { const d = j / k * l; if (d < .85 && i || l - d < .85) continue; p.disc(a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k, .17, RED, .16, { seg: 10 }); } } };
      const big = [m.prop(sheet(16.6, 6), dx, .1, cz, { shadow: false }), m.prop(dots, dx, .1, cz, { shadow: false }), m.prop(flag, dx + S0[0], .16, cz + S0[1], { s: .5, shadow: false }), m.prop(redX, dx + E0[0], .18, cz + E0[1], { s: .75, shadow: false }), ...ks.map((k, i) => m.prop(solid(k), dx + pos[i][0], .16, cz + pos[i][1], { s: .5, shadow: false }))];
      await m.go({ x: dx, z: dz + 12.6 }, { icon: '🗺️' });
      await m.order({ key: 'duong-' + ks.slice(0, len).join('-'), label: 'Theo đường chấm: ' + ks.slice(0, len).map(ten).join(', '), at: { x: dx, z: dz + 7 }, gap: lv === 3 ? 4.7 : 5.4, items: ks.map((k, i) => ({ k, ...(i < len ? { pos: i } : {}), build: p => p.at(0, .1, -.6, 0, solid(k), .8) })), shot: { x: dx, z: dz + 5.2, y: 1, yaw: 0, dist: 23.5, pitch: .8 }, lift: false,
        ask: [T.duong, T.duong2], explain: o => [o.pos == null ? S.ngoai(o.k) : S.chuaToi(o.k), T.lan], brief: (o, p) => [o.pos == null ? S.ngoai(o.k) : S.chuaToi(o.k), S.ke(ks[p])], placed: o => m.say(S.toi(o.k)) });
      big.forEach(x => x.remove());
    }

    // ---------- kho báu: con diều voi, và chú hươu bay
    const cx = dx + 1, cz = dz + 5, xx = m.prop(redX, cx, .05, cz, { s: 1.3, shadow: false }), palm = m.prop(solid('dua'), cx + 4, 0, cz - .4, { sr: 1.2, s: 1.1 });
    await m.go({ x: cx, z: cz + 2.4 }, { say: L1 ? T.x : T.duongOk, icon: '❌', r: 2.6 }); hold(); if (teacher) m.npcTo('nschool', cx - 5.2, cz + 1.4, 7).then(() => { teacher.yaw = PI / 4; }).catch(() => {}); await m.walk(cx - 2.4, cz + 3.4); P.yaw = PI - .6; m.shot({ x: cx + 1, z: cz + .5, y: 2, yaw: 0, dist: 13, pitch: .3 });
    const wob = m.say(T.quen); wob.catch(() => {}); await m.tween(1300, u => { palm.g.rotation.z = Math.sin(u * 30) * .1; }); await wob; palm.remove(); G.sfx('star'); const g2 = m.prop(giraffe, cx + 4, 0, cz - .4, { s: 1.1 }); await m.tween(500, u => { g2.g.position.y = .14 + Math.sin(u * PI) * 1.2; }); await m.say(T.h3, 'huou');
    free(); await m.go({ x: cx, z: cz + 2.2 }, { say: T.mo, icon: '🎁', r: 2.2 }); hold(); m.shot({ x: cx + 1, z: cz + .5, y: 2.6, yaw: 0, dist: 14, pitch: .28 }); m.walk(cx - 2.4, cz + 3.4).then(() => { P.yaw = PI - .6; }).catch(() => {}); xx.remove(); await open(cx, cz, 1); const kt = m.prop(kite, cx, .6, cz, { s: .5, shadow: false }); G.sfx('win'); m.shot({ x: cx + 1, z: cz + .5, y: 5.2, yaw: 0, dist: 19, pitch: .14 }); await Promise.all([m.say(T.dieu), kt.move(cx + .4, 6.4, cz + .2, 1600), m.tween(1500, u => kt.g.scale.setScalar(.5 + .55 * u))]);
    // hươu ngậm dây, bị diều kéo bay lên: gộp hươu, dây, diều thành một vật cho dây luôn dính
    kt.remove(); g2.remove(); const wx = cx + 3.6, fly = m.prop(p => { p.at(0, 0, 0, 0, q => giraffe(q, .5), 1.1); const a = [0, 3.1, 1.3], b = [-3.1, 5.9, .4], v = [b[0] - a[0], b[1] - a[1]], l = hyp(...v); p.cyl(a[0], a[1], a[2] - .35, .045, l, '#ffffff', { seg: 5, rz: Math.atan2(-v[0], v[1]), flat: 1 }); }, wx, 0, cz - .2), k2 = m.prop(kite, wx - 3.1, 6.2, cz + .2, { s: 1.05, shadow: false });
    const t0 = C.now, sway = t => { fly.g.rotation.z = Math.sin((t - t0) * 3) * .07; k2.g.rotation.z = Math.sin((t - t0) * 2) * .1; }; C.W.ticks.add(sway); m.clean(() => C.W.ticks.delete(sway)); m.shot({ x: cx + 1, z: cz + .5, y: 6.9, yaw: 0, dist: 22.5, pitch: .08 });
    await Promise.all([m.say(T.h4, 'huou'), fly.move(wx, 2.3, cz - .2, 1900), k2.move(wx - 3.1, 8.5, cz + .2, 1900)]);
    G.sfx('win'); if (teacher) teacher.anim = 'cheer'; m.play('cheer', 2200).catch(() => {}); const col = [RED, '#ffd23f', '#57c46a', '#3fa9f5', '#a477e8', '#ff9f43'];
    range(10).forEach(i => { const x = cx - 7 + i * 1.75, t = m.prop(p => { p.ball(0, 0, 0, .36, col[i % 6], { seg: 9, sy: 1.2 }); p.cyl(0, -1.2, 0, .02, .85, '#ffffff', { seg: 4 }); }, x, .6, cz - 1.6, { shadow: false }); t.move(x, 5 + (i * 7 % 5) * 1.1, cz - 2.2, 1900 + i * 110).catch(() => {}); });
    await Promise.all([m.nap(1400), fly.move(wx, 3.1, cz - .2, 1400), k2.move(wx - 3.1, 9.3, cz + .2, 1400)]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = Object.values(T), ô = [0, 1].flatMap(r => [-1, 0, 1].map(c => [c, r]));
    for (const k of K7) { o.push(S.khong(k), S.nay(k), S.that(k), S.co(k), S.x(k), S.la(k), S.toi(k), S.chuaToi(k), S.ngoai(k), S.ke(k)); }
    for (const k of [...K7, 'dua']) { o.push(S.chua(k)); for (const a of ô) o.push(S.dat(k, a), S.san(k, a)); } for (const k of [...K7, 'huou']) for (const a of ô) o.push(S.ve(k, a), S.san(k, a)); o.push(S.co('huou'));
    for (const r of [0, 1]) o.push(S.hang(r)); for (const c of [-1, 0, 1]) o.push(S.cot(c));
    const B = C.blocks.school; for (const b of Object.values(C.blocks)) if (b !== B && Math.abs(b.at[0] - B.at[0]) < 2 && b.at[1] <= B.at[1] && b.at[1] > B.at[1] - 2) o.push(S.khu(b)); for (const d of Object.values(DIR)) o.push(S.huong(d));
    return [...new Set(o)];
  };

  C.mission({ id: 'vebando', kid: 'bum', area: 've', skill: 've.quansat', title: 'Hoạ sĩ bản đồ và cây dừa biết đi', icon: '🗺️', giver: 'nschool', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

