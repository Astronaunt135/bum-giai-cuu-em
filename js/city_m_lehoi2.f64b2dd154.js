// Truyện "Lễ hội Ngàn Đèn", chặng 2 "Đạo diễn sân khấu": quạt thổi bay chương trình, bé xem giờ để xếp lại, đi đón bạn Robot, tổng duyệt; có đốm sáng nháy đúng nhịp trống sau cánh gà
(function () {
  const C = G.CITY, K = C.LEHOI, N = G.NUM, PI = Math.PI, { INK, RED, BLUE, GOLD } = K, { cap, rnd, pick, range, soft } = K;
  const LILA = '#8a63d2', CREAM = '#fff6e6', OFF = '#8f88a6';
  const NM = { chuot: 'bạn Chuột', voi: 'bạn Voi', ech: 'bạn Ếch', robot: 'bạn Robot' }, SHORT = { chuot: 'Chuột', voi: 'Voi', ech: 'Ếch' }, TRIO = ['chuot', 'voi', 'ech'];
  const PERM = TRIO.flatMap(a => TRIO.filter(b => b !== a).map(b => [a, b, TRIO.find(c => c !== a && c !== b)])), tt = h => `${N[h]} giờ`;
  const note = (f, d = .3, k = 'triangle', v = .16, to) => { if (G.BK && G.BK.note && C.on && !G.isSpeaking()) G.BK.note(f, d, k, v, to); };
  const drumNote = (i = 0) => { if (G.BK && G.BK.note && C.on) G.BK.note([150, 190, 235][i % 3], .28, 'sine', .4, 60); };

  // ---------- câu nói
  const S = {
    kim: h => `Kim ngắn chỉ số ${N[h]}, là ${tt(h)}.`, dang: h => `Kim ngắn đang chỉ số ${N[h]}.`, phai: h => `Kim ngắn phải chỉ số ${N[h]}.`, ve: (w, h) => `Vé của ${NM[w]} là ${tt(h)}.`, bay: h => `Bây giờ là ${tt(h)}.`,
    nua: k => `${cap(N[k])} giờ nữa bạn nào diễn?`, dem: (a, k) => `Con đếm từ ${N[a]}, thêm ${N[k]} số nữa.`, them: (a, k) => `Con biết vì ${N[a]} thêm ${N[k]} là ${N[a + k]}.`,
    la: (a, k) => `${cap(N[a])} thêm ${N[k]} là ${N[a + k]}.`, o: (w, h) => `Con để ${NM[w]} ở ô ${tt(h)}.`, chua: w => `${cap(NM[w])} chưa có ô diễn.`, nho: ([a, b, c]) => `${cap(NM[b])} diễn sau ${NM[a]}, trước ${NM[c]}.`, thu: l => `${SHORT[l[0]]} trước, rồi ${SHORT[l[1]]}, rồi ${SHORT[l[2]]}.`,
    hen: h => `Bạn Robot hẹn gặp lúc ${tt(h)}.`, henNua: k => `${cap(N[k])} giờ nữa bạn Robot tới chỗ hẹn.`, nay: h => `Đồng hồ này chỉ ${tt(h)}.`, dien: (w, h) => `${cap(NM[w])} diễn lúc ${tt(h)}.`, toi: h => `Mình cần bạn diễn lúc ${tt(h)}.`,
    go: n => `Con gõ ${N[n]} tiếng trống.`, biet: h => `Con biết vì kim ngắn chỉ số ${N[h]}.`, tap: (a, b) => (b === 9 ? 'Lễ hội từ năm giờ tới chín giờ.' : `Các bạn tập từ ${tt(a)} tới ${tt(b)}.`), qua: (a, b) => `Từ ${N[a]} tới ${N[b]}, kim ngắn đi ${N[b - a]} số.`,
    so: h => `Con so số ${N[h]} với số năm nhé.`, lucNao: h => `${cap(tt(h))} là ${h < 5 ? 'trước giờ mở màn' : h > 9 ? 'sau lễ hội' : 'đang lễ hội'}.`,
  };
  const T = {
    bay: 'Vù! Quạt thổi bay tờ chương trình rồi!', gianh1: 'Tớ diễn trước!', gianh2: 'Không, tớ trước chứ!', ve: 'May quá, mỗi bạn còn một tấm vé.',
    kim: 'Con xem kim ngắn chỉ số mấy.', ai: 'Bạn nào diễn lúc này?', nhinDo: 'Con nhìn lại kim ngắn màu đỏ nhé.',
    bayVe: 'Ối, quạt thổi bay cả vé luôn!', bang: 'Con xếp các bạn lên bảng chương trình nhé.', vao: 'Con đi vào một bạn, rồi đi vào ô giờ.', giong: 'Đồng hồ trên vé giống đồng hồ trên bảng.', ghi: 'Vé ghi giờ nào, con tìm đồng hồ ấy.', baO: 'Ba bạn diễn lúc năm, sáu, bảy giờ.', xong: 'Bảng chương trình đẹp quá!',
    thieu: 'Ơ, còn thiếu bạn Robot!', diTim: 'Con tới nơi có đồng hồ chỉ giờ ấy.', rob: 'Bíp bốp! Tớ mải chùi ốc nên quên giờ!', dan: 'Con dẫn bạn Robot về Nhà Hát nhé.',
    duyet: 'Con gọi các bạn lên sân khấu nhé.', som: 'Ai diễn sớm nhất thì lên trước.', nguoc: 'Lần này mình tập ngược!', muon: 'Ai diễn muộn nhất thì lên trước.', conSom: 'Vẫn còn bạn diễn sớm hơn.', conMuon: 'Vẫn còn bạn diễn muộn hơn.',
    chuot: 'Toe toe! Kèn to hơn cả bạn Chuột!', voi: 'Bạn Voi múa nhẹ như bông!', ech: 'Ộp! Bạn Ếch nhảy cao quá!', robot: 'Tùng tùng! Bạn Robot gõ trống!',
    dom: 'Kìa, đốm sáng nháy đúng nhịp trống!', tron: 'Ơ, quay lại thì trốn mất rồi!', ngai: 'Chắc bạn ấy thích lắm mà còn ngại.', cho: 'Cô để dành ô cuối cho bạn bí mật.',
    trong: 'Đồng hồ chỉ mấy, con gõ bấy nhiêu tiếng.', moi: 'Kim ngắn đi mấy số, con gõ bấy nhiêu tiếng.', demSo: 'Kim ngắn đi một số là một giờ.', it: 'Con chưa gõ tiếng nào.',
    viec: 'Năm giờ lễ hội mở màn.', viec3: 'Năm giờ mở màn, chín giờ là tiết mục cuối.', mang: 'Con mang mỗi việc tới đúng chỗ nhé.', vi5: 'Con biết vì năm giờ mới mở màn.',
    den: 'Bật đèn lên! Tổng duyệt nào!', lap: 'Ơ, ô chấm hỏi lấp lánh kìa!', xem: 'Bạn bí mật tới xem chỗ của mình đấy!',
  };
  const story = (h, s) => [`${h} ơi, cô rối tung cả ria rồi!`, 'Lễ hội Ngàn Đèn từ năm giờ tới chín giờ tối.', `Con làm đạo diễn, ${s} làm phó nhé.`];
  const end = () => ['Mình để dành cả bánh cho bạn ấy nhé.', 'Ai sẽ diễn ở ô ấy nhỉ?'];
  // việc trong ngày hội: giờ, hình, câu
  const JOB = [[1, '🎈', 'thổi bóng bay'], [2, '👗', 'ủi váy múa'], [3, '🏮', 'treo đèn lồng'], [4, '🧹', 'quét sân khấu'], [6, '👏', 'vỗ tay thật to'], [7, '🍿', 'ăn bỏng ngô'], [8, '📸', 'chụp ảnh với bạn Voi'], [10, '🪥', 'đánh răng đi ngủ'], [11, '😴', 'cả phố ngủ khò']].map(([h, i, s]) => ({ h, i, s, bin: h < 5 ? 'pre' : h > 9 ? 'post' : 'in' }));
  const jobSay = (j, lv) => (lv === 1 ? `${cap(tt(j.h))}, ${j.s}.` : `${cap(j.s)}.`);
  const RUN = [[1, 3], [1, 4], [2, 4], [2, 5], [3, 5], [1, 5], [5, 9]];

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`, eyes = (y, d = 17) => `<circle cx="${50 - d}" cy="${y}" r="5.5" fill="${INK}"/><circle cx="${50 + d}" cy="${y}" r="5.5" fill="${INK}"/><circle cx="${50 - d - 13}" cy="${y + 12}" r="6" fill="#ff9fb2"/><circle cx="${50 + d + 13}" cy="${y + 12}" r="6" fill="#ff9fb2"/>`;
  const FACE = {
    chuot: `<circle cx="20" cy="32" r="17" fill="#b9b4c4" ${st}/><circle cx="80" cy="32" r="17" fill="#b9b4c4" ${st}/><circle cx="50" cy="57" r="35" fill="#b9b4c4" ${st}/>${eyes(56)}<ellipse cx="50" cy="71" rx="14" ry="11" fill="#fff3df"/><circle cx="50" cy="65" r="5" fill="${INK}"/><path d="M43 76Q50 82 57 76" fill="none" stroke="#a8434f" stroke-width="4" stroke-linecap="round"/><path d="M20 40Q26 14 52 16Q78 18 80 40Z" fill="#ff6b6b" ${st}/><path d="M46 40H92" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
    voi: `<ellipse cx="15" cy="50" rx="15" ry="25" fill="#a9b8cc" ${st}/><ellipse cx="85" cy="50" rx="15" ry="25" fill="#a9b8cc" ${st}/><circle cx="50" cy="51" r="33" fill="#a9b8cc" ${st}/>${eyes(48, 16)}<path d="M41 57Q40 80 44 91Q50 97 57 91Q60 80 59 57Z" fill="#a9b8cc" ${st}/><path d="M42 72H58M43 81H58" stroke="${INK}" stroke-width="2.5"/><path d="M50 17L30 6V28ZM50 17L70 6V28Z" fill="${GOLD}" ${st}/>`,
    ech: `<circle cx="29" cy="37" r="14" fill="#7ed957" ${st}/><circle cx="71" cy="37" r="14" fill="#7ed957" ${st}/><ellipse cx="50" cy="63" rx="39" ry="30" fill="#7ed957" ${st}/><circle cx="29" cy="39" r="6" fill="${INK}"/><circle cx="71" cy="39" r="6" fill="${INK}"/><circle cx="23" cy="63" r="6" fill="#ff9fb2"/><circle cx="77" cy="63" r="6" fill="#ff9fb2"/><path d="M30 70Q50 86 70 70" fill="none" stroke="#a8434f" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="26" rx="45" ry="8" fill="#f0cf7a" ${st}/><path d="M28 24Q30 5 50 5Q70 5 72 24Z" fill="#f0cf7a" ${st}/><path d="M28 21H72" stroke="#4fb3e8" stroke-width="7"/>`,
    robot: `<path d="M50 20V8" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="8" r="7" fill="#ff5d5d" ${st}/><rect x="13" y="20" width="74" height="68" rx="16" fill="#b8c7d9" ${st}/><rect x="22" y="34" width="56" height="38" rx="9" fill="#26335f"/><circle cx="37" cy="49" r="7" fill="#7ae0ff"/><circle cx="63" cy="49" r="7" fill="#7ae0ff"/><path d="M40 62H60" stroke="#7ae0ff" stroke-width="5" stroke-linecap="round"/>`,
  };
  const face = (w, px = 92) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block">${FACE[w]}</svg>`;
  const row = (...a) => `<span style="display:flex;align-items:center;gap:8px">${a.join('')}</span>`, big = s => `<span style="font-size:50px">${s}</span>`;
  const drapes = open => `<svg viewBox="0 0 120 100" style="width:138px;height:112px;display:block"><rect x="6" y="8" width="108" height="86" rx="8" fill="${open ? '#fff3b0' : '#7a4fd0'}" ${st}/>${open ? `<path d="M60 26L66 43H84L70 54L75 71L60 61L45 71L50 54L36 43H54Z" fill="#ff9f43" ${st}/>` : ''}${(open ? [[8, 18], [94, 18]] : range(0, 4).map(i => [8 + i * 21, 21])).map(([x, w], i) => `<rect x="${x}" y="14" width="${w}" height="74" rx="7" fill="${i % 2 && !open ? '#c42c49' : '#e8405a'}" stroke="${INK}" stroke-width="3"/>`).join('')}<path d="M6 10H114V22Q105 32 96 22Q87 32 78 22Q69 32 60 22Q51 32 42 22Q33 32 24 22Q15 32 6 22Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></svg>`;
  const moon = `<svg viewBox="0 0 100 100" style="width:112px;height:112px;display:block"><circle cx="50" cy="50" r="46" fill="#3b3a86"/><path d="M62 16A35 35 0 1 0 84 64A29 29 0 1 1 62 16Z" fill="#ffe89a" stroke="${INK}" stroke-width="3"/><circle cx="72" cy="36" r="4" fill="#fff"/><circle cx="84" cy="50" r="3" fill="#fff"/></svg>`;

  // ---------- vật trong cảnh
  const fan = p => { p.cyl(0, 0, 0, .75, .22, INK, { seg: 14 }); p.cyl(0, .2, 0, .13, 1.7, '#cbd2e0', { seg: 8 }); p.ring(0, 2.6, .12, 1.12, .07, '#ff7a6b', { seg: 22 }); p.ring(0, 2.6, .12, .72, .035, '#ff7a6b', { seg: 18 }); p.cyl(0, 2.6, -.5, .34, .5, '#ff7a6b', { rx: PI / 2, seg: 12 });
    for (let i = 0; i < 6; i++) p.box(0, 2.6, .14, .035, 1.12, .035, '#ff7a6b', { rz: i * PI / 3 }); p.part(0, 2.6, .02, q => { for (let i = 0; i < 4; i++) q.ball(Math.cos(i * PI / 2) * .52, Math.sin(i * PI / 2) * .52, 0, .44, '#8fd3ff', { seg: 8, sy: .55, sz: .12, rz: i * PI / 2 }); q.ball(0, 0, .12, .17, GOLD, { seg: 8 }); }, (g, t) => { g.rotation.z = -t * 9; }); };
  const sheet = p => { p.box(0, 0, 0, 1.7, 2.2, .06, '#fffdf4', { flat: 1 }); for (let i = 0; i < 4; i++) { p.box(.18, .3 + i * .4, .05, .95, .13, .02, K.COL[i], { flat: 1 }); p.ball(-.56, .37 + i * .4, .05, .13, INK, { seg: 7, sz: .2 }); } p.box(0, 1.88, .05, 1.2, .18, .02, RED, { flat: 1 }); };
  const ticket = p => { p.box(0, 0, 0, .9, .55, .05, GOLD, { flat: 1 }); p.ball(-.2, .28, .03, .17, '#fffdf4', { seg: 9, sz: .2, flat: 1 }); p.box(.18, .22, .04, .3, .1, .02, INK, { flat: 1 }); };
  const clockStand = p => { p.cyl(0, 0, 0, .8, .25, INK, { seg: 14 }); p.cyl(0, .2, 0, .15, 3.9, LILA, { seg: 8 }); p.ball(0, 4.15, 0, .27, GOLD, { seg: 9 }); };
  const hourPost = h => p => { p.cyl(0, 0, 0, .7, .25, INK, { seg: 12 }); p.cyl(0, .2, 0, .14, 3.1, LILA, { seg: 8 }); p.cyl(0, 4.25, -.14, 1.42, .24, LILA, { rx: PI / 2, seg: 24 }); p.sign(0, 2.95, .13, K.clock(h), { w: 2.6, h: 2.6, svg: 1, board: false, bg: 'none' }); p.box(0, 5.62, 0, .5, .3, .3, GOLD); };
  const COLX = 2.75;
  const board = lv => p => {
    p.box(0, .75, -.12, 14.3, 5.15, .24, LILA); p.box(0, .95, .02, 13.9, 4.75, .06, '#fff3df', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * 5.6, .25, -.12, .35, .7, .3, INK); p.cyl(s * 5.6 - .15, .3, .05, .32, .3, INK, { rz: -PI / 2, seg: 12 }); p.cyl(s * 5.6 - .19, .3, .05, .14, .38, GOLD, { rz: -PI / 2, seg: 8 }); }
    for (let i = 0; i < 13; i++) p.ball(-6.6 + i * 1.1, 5.98, 0, .17, i % 2 ? GOLD : '#fffbe0', { seg: 7, flat: 1 });
    range(5, 9).forEach((h, i) => { const x = (i - 2) * COLX, c = K.COL[i]; p.box(x, 1.02, .07, 2.55, 4.6, .04, c, { flat: 1 }); p.box(x, 1.2, .1, 2.2, 2, .04, '#fffdf4', { flat: 1 }); p.sign(x, lv === 1 ? 3.92 : 3.45, .17, K.clock(h), { w: lv === 1 ? 1.7 : 2.05, h: lv === 1 ? 1.7 : 2.05, svg: 1, board: false, bg: 'none' }); if (lv === 1) p.sign(x, 3.24, .17, `${h} giờ`, { w: 1.9, h: .68, board: false, bg: 'none' }); });
  };
  const trumpet = p => { p.cyl(0, 0, .1, .07, .7, GOLD, { rx: PI / 2, seg: 8 }); p.cyl(0, 0, .75, .08, .42, GOLD, { r2: .34, rx: PI / 2, seg: 12 }); for (const z of [.25, .42]) p.cyl(0, .02, z, .05, .22, '#fff0b8', { seg: 6 }); };
  const tutu = p => { for (let i = 0; i < 14; i++) { const a = i * PI / 7; p.ball(Math.sin(a) * .82, .72, Math.cos(a) * .82, .3, i % 2 ? '#ffd6e8' : '#ff8fc7', { seg: 7, sy: .4 }); } };
  const belly = p => { p.cyl(0, .75, .35, .52, .55, RED, { rx: PI / 2, seg: 16 }); p.cyl(0, .75, .88, .5, .05, CREAM, { rx: PI / 2, seg: 16, flat: 1 }); p.ring(0, .75, .9, .5, .05, GOLD, { seg: 16 }); for (const s of [-1, 1]) p.cyl(s * .42, .9, .98, .04, .7, '#c98a4b', { seg: 5, rz: s * .7, rx: .4 }); };
  const drum = c => p => { p.cyl(0, 0, 0, 1.15, 1.25, c, { seg: 18 }); for (const y of [0, 1.12]) p.cyl(0, y, 0, 1.22, .17, GOLD, { seg: 18 }); p.cyl(0, 1.25, 0, 1.1, .06, CREAM, { seg: 18, flat: 1 }); for (let i = 0; i < 8; i++) p.ball(Math.sin(i * PI / 4) * 1.16, .64, Math.cos(i * PI / 4) * 1.16, .13, '#fffbe0', { seg: 6, flat: 1 }); };
  const tune = c => p => { p.ball(0, 0, 0, .24, c, { seg: 8, sy: .78, flat: 1 }); p.box(.2, 0, 0, .07, .85, .07, c, { flat: 1 }); p.box(.34, .68, 0, .32, .16, .07, c, { rz: -.5, flat: 1 }); };
  const star0 = c => p => { p.cyl(0, 0, 0, .95, .07, GOLD, { seg: 20, flat: 1 }); p.cyl(0, .03, 0, .78, .07, c, { seg: 20, flat: 1 }); for (let i = 0; i < 5; i++) p.box(Math.sin(i * PI * .4) * .22, .11, Math.cos(i * PI * .4) * .22, .2, .03, .5, GOLD, { ry: i * PI * .4, flat: 1 }); };
  const balloons = p => { [[0, 4.1, 0, 0], [.7, 3.6, .2, 1], [-.7, 3.5, .1, 2], [.1, 3.2, .5, 3]].forEach(([x, y, z, i]) => { p.ball(x, y, z, .55, K.COL[(i * 2 + 1) % 6], { seg: 10, sy: 1.15 }); p.cyl(x / 2, .4, z / 2, .02, y - .8, '#fffaf0', { seg: 4, rz: -x / 6 }); }); p.box(0, 0, 0, .7, .5, .7, LILA); p.box(0, .1, .36, .16, .4, .02, GOLD); };
  const paperRain = p => { for (let k = 0; k < 4; k++) p.part(0, 0, 0, q => { for (let i = 0; i < 15; i++) q.box((((i * 37 + k * 13) % 30) / 30 - .5) * 15, ((i * 53) % 17) / 17 * 2.6, (((i * 29 + k * 7) % 20) / 20 - .5) * 4, .22, .3, .03, K.COL[(i + k) % 6], { rz: i, rx: i * .7, flat: 1 }); }, (g, t) => { const u = (t * .23 + k / 4) % 1; g.position.y = 9.5 - u * 9.6; g.position.x = Math.sin(t * 1.3 + k * 2) * .5; g.scale.y = Math.cos(t * 3 + k) * .5 + .6; }); };

  async function steps(m, lv) {
    const B = C.blocks.music, X = B.x, Z = B.z, P = C.player, L1 = lv === 1, SX = X - 4, FLOOR = 1.2, HR = [5, 6, 7], TOTAL = L1 ? 5 : 6;
    const YARD = { x: X, z: Z + 9.4, y: 2.2, yaw: 0, dist: 21, pitch: .5 }, STAGE = { x: SX, z: Z - 3.6, y: 3.6, yaw: 0, dist: 15.5, pitch: .2 }, BOARD = { x: X, z: Z + 1.2, y: 3.4, yaw: 0, dist: 15.5, pitch: .22 };
    const prog = G.shuffle(TRIO), hourOf = w => (w === 'robot' ? 8 : HR[prog.indexOf(w)]), hide = v => { C.ui.labels.style.opacity = v ? 0 : ''; }; m.clean(() => hide(false));
    const scene = (shot, f) => K.scene(m, shot, f), look = async (o, y, ms = 220) => { const a = o.g.rotation.y; await m.tween(ms, u => { o.g.rotation.y = a + (y - a) * u; }); };
    const puff = (x, y, z, c = pick(K.COL)) => { const o = K.lit(m.prop(tune(c), x, y, z, { shadow: false })), dx = (Math.random() - .5) * 2; soft(o.move(x + dx, y + 2.1, z + .4, 1100).then(() => o.remove())); };

    // ---------- bày sân: quạt, dây treo đèn lồng, cô Đô Rê đứng gần sân khấu
    const cat = m.npc('nmusic'), home = { x: cat.home.x, z: cat.home.z, yaw: cat.home.yaw }; m.clean(() => { cat.x = home.x; cat.z = home.z; cat.yaw = home.yaw; });
    m.prop(fan, X - 10.8, 0, Z - 1.7, { ry: .7 }); for (const s of [-1, 1]) m.prop(K.pole(7.3), X + s * 12.7, 0, Z + .1);
    m.prop(K.string([-12.7, 7.5, 0], [12.7, 7.5, 0], 0, { sag: .8 }), X, 0, Z + .1, { shadow: false });
    const hang = i => { const u = (i + .5) / TOTAL; return [X - 12.7 + 25.4 * u, 7.5 - Math.sin(u * PI) * .8 - 1.15, Z + .1]; }, dim = range(0, TOTAL - 1).map(i => m.prop(K.lantern(OFF), ...hang(i), { shadow: false })); let lit = 0;
    // mỗi câu làm xong, một chiếc đèn lồng bay lên và sáng
    const lamp = async () => { const i = lit++, q = hang(i), o = K.lit(m.prop(K.lantern(K.COL[i % 6]), P.x, 2.6, P.z, { shadow: false })); await o.move(...q, 850, 1.6); dim[i].remove(); G.sfx('star'); soft(m.tween(700, u => { o.g.rotation.z = Math.sin(u * PI * 4) * .3 * (1 - u); })); };

    // ---------- diễn viên
    const WAIT = { chuot: [12.2, 1.9], voi: [12.7, 4.5], ech: [12.2, 7.1], robot: [12.5, 9.7] }, SPOT = { voi: [-3.5, -4.7], chuot: [-1.75, -6], robot: [1.75, -6], ech: [3.5, -4.7] }, who = {}, side = (w, ms = 1300) => who[w].go(X + WAIT[w][0], Z + WAIT[w][1], ms, -.6);
    TRIO.forEach((w, i) => { who[w] = K.guest(m, w, X + [-3.6, 0, 3.6][i], Z + 5.2); });
    const wear = (w, draw, x = 0, y = 0, z = 0) => { const p = new C.Paint(); draw(p); const g = p.mesh(); g.position.set(x, y, z); who[w].g.add(g); return g; };
    const bob = (r, n, h, ms, f) => (async () => { const y = r.g.position.y; for (let i = 0; i < n; i++) { if (f) f(i); await m.tween(ms, u => { r.g.position.y = y + Math.sin(u * PI) * h; }); } r.g.position.y = y; })();
    const up = async w => { const r = who[w], [dx, dz] = SPOT[w], v = r.g.getObjectByName('ve'); if (v) r.g.remove(v); await r.go(SX + dx, Z + .2, 1100); r.g.rotation.y = PI; await r.move(SX + dx, .75, Z - 2.9, 380, 1); note(392); await r.move(SX + dx, FLOOR, Z + dz, 420, 1.1); note(523); await look(r, 0); };
    const act = async w => {
      const r = who[w], x = r.x, z = r.z;
      if (w === 'chuot') { wear(w, trumpet, 0, 1.75, .75); await bob(r, 4, .25, 330, i => { note([523, 659, 784, 1047][i], .3, 'square', .08); puff(x, 4.1, z + 1.5); }); }
      if (w === 'voi') { wear(w, tutu); r.anim = 'cheer'; const t = m.tween(1700, u => { r.g.rotation.y = u * PI * 4; }); [659, 784, 988, 784].forEach((f, i) => soft(m.nap(i * 400).then(() => { note(f, .4, 'sine'); puff(x, 3.8, z + .8, '#ff8fc7'); }))); await t; r.g.rotation.y = 0; r.anim = 'idle'; }
      if (w === 'ech') { r.anim = 'cheer'; await bob(r, 3, 1.9, 560, i => note(300 + i * 90, .4, 'sine', .22, 760)); r.anim = 'idle'; }
      if (w === 'robot') { wear(w, belly); r.anim = 'wave'; await bob(r, 5, .3, 300, i => { drumNote(i); puff(x, 3.7, z + 1.2, GOLD); }); r.anim = 'idle'; }
    };

    // ---------- tấm bảng chương trình có bánh xe; bạn nào có ô thì mặt bạn ấy hiện trên bảng
    const PARK = { x: X + 7.5, z: Z - 1.75, s: .6 }, bd = m.prop(board(lv), X + 34, 0, Z + 1.2, { sr: .1 }); bd.g.visible = false; let bp = { x: X + 34, z: Z + 1.2, s: 1 };
    const roll = async (t, ms = 1100) => { const a = bp; bp = { s: 1, ...t }; bd.g.visible = true; G.sfx('pop'); await m.tween(ms, u => { bd.g.position.set(a.x + (bp.x - a.x) * u, .14 + Math.abs(Math.sin(u * PI * 5)) * .1, a.z + (bp.z - a.z) * u); bd.g.scale.setScalar(a.s + (bp.s - a.s) * u); }); };
    const card = w => { const p = new C.Paint(); p.box(0, 0, 0, 1.95, 1.75, .1, INK, { flat: 1 }); p.box(0, .07, .04, 1.81, 1.61, .1, w === '?' ? '#5b3fa8' : { chuot: '#ffe9a8', voi: '#ffd6e8', ech: '#c9ecff', robot: '#ffd9a0' }[w], { flat: 1 }); if (w === '?') p.sign(0, .1, .12, '?', { w: 1.5, h: 1.5, board: false, bg: 'none', fg: '#ffe36b' }); const g = p.mesh(); if (w !== '?') { const v = C.villager(K.LOOK[w]), h = v.J.head; h.position.set(0, .12, .42); h.scale.setScalar(w === 'voi' ? .92 : 1); g.add(h); } return g; };
    const pins = {}; const unpin = w => { if (pins[w]) { bd.g.remove(pins[w].g); delete pins[w]; } };
    const pin = (w, h, quiet) => { unpin(w); const g = card(w); g.position.set((h - 7) * COLX, 1.32, .16); bd.g.add(g); pins[w] = { g, h }; if (!quiet) { G.sfx('pop'); soft(m.tween(420, u => g.scale.setScalar(.3 + .7 * u + Math.sin(u * PI) * .25))); } return g; };

    // ---------- MỞ: quạt thổi bay chương trình, ai cũng đòi diễn trước
    soft(m.npcTo('nmusic', X - 9.4, Z + 1.2, 6)); const paper = m.prop(sheet, X - 9, 2.4, Z + .4, { shadow: false });
    await scene({ x: X - 5, z: Z + 2, y: 3, dist: 15, pitch: .22 }, async () => { TRIO.forEach(w => { who[w].anim = 'cheer'; }); const fly = m.tween(3800, u => { paper.g.position.set(X - 9 + u * 26, 2.4 + u * 7 + Math.sin(u * 11) * 1.1, Z + .4 - u * 3); paper.g.rotation.set(Math.sin(u * 14) * .5, u * 9, Math.sin(u * 9) * .7); }); await Promise.all([m.say(T.bay), fly]); paper.remove(); });
    await scene({ x: X, z: Z + 5.4, y: 2, dist: 11, pitch: .2 }, async () => { soft(bob(who.ech, 3, .9, 330)); await m.say(T.gianh1); soft(bob(who.voi, 3, .5, 330)); await m.say(T.gianh2); TRIO.forEach(w => { who[w].anim = 'wave'; wear(w, ticket, .62, 2.25, .3).name = 've'; }); await m.say(T.ve); TRIO.forEach(w => { who[w].anim = 'idle'; }); });
    await Promise.all(TRIO.map(w => side(w)));

    // 1. ĐỌC ĐỒNG HỒ: tiết mục của bạn nào
    {
      const stand = m.prop(clockStand, X, 0, Z + .8), k = lv === 3 ? pick([2, 3]) : 0, h = pick(HR), w = prog[h - 5], a = h - k, ck = m.label(`<div class="CT-c item bare">${K.clock(k ? a : h, 165)}</div>`, { x: X, y: 3.9, z: Z + .9 }, { far: 300, ref: 22, max: 1 });
      const ops = [w, ...G.shuffle(prog.filter(x => x !== w)).slice(0, L1 ? 1 : 2)].map((x, i) => ({ ok: !i, w: x, y: 2.1, h: hourOf(x), html: row(face(x), lv === 3 ? K.clock(hourOf(x), 116) : big(hourOf(x) + ' giờ')) }));
      await m.choose({ key: k ? `ai-${a}+${k}` : `ai-${h}`, label: k ? `${a} giờ, ${k} giờ nữa ai diễn` : `Ai diễn lúc ${h} giờ`, options: ops, shot: { dist: 20, y: 4.1 }, ask: r => m.say(k ? [S.bay(a), S.nua(k)] : [L1 ? S.dang(h) : T.kim, T.ai]),
        explain: o => [S.ve(o.w, o.h), k ? S.dem(a, k) : T.nhinDo], brief: () => (k ? S.la(a, k) : S.kim(h)), after: () => m.say(k ? S.them(a, k) : S.kim(h)) });
      ck.remove(); await scene({ x: X, z: Z + 1, y: 4, dist: 17, pitch: .24 }, async () => { stand.remove(); soft(bob(who[w], 3, .7, 320)); await Promise.all([lamp(), roll({ x: X, z: Z + 1.2 })]); if (L1) pin(w, h); await m.nap(700); });
      if (L1) prog.first = w;
    }

    // 2. LẬP BẢNG: đi vào một bạn rồi đi vào ô giờ
    {
      const team = TRIO.filter(w => w !== prog.first), at = [[-8.3, -10.3], [3.3, 5.3], [8.3, 10.3]], put = {}; let hand = null, held = null; const spin = () => { if (held) held.rotation.y = -P.yaw; }; C.W.ticks.add(spin); m.clean(() => C.W.ticks.delete(spin));
      if (lv === 3) await scene({ x: X + 9.5, z: Z + 4.4, y: 2.6, dist: 13, pitch: .24 }, async () => { const fl = TRIO.map(w => { const o = who[w].g.getObjectByName('ve'); if (o) who[w].g.remove(o); return m.prop(ticket, who[w].x + .6, 2.3, who[w].z + .3, { shadow: false }); }); G.sfx('pop'); soft(Promise.all(fl.map((o, i) => m.tween(2300, u => { o.g.position.set(who[TRIO[i]].x + u * 9, 2.3 + u * 6 + Math.sin(u * 9 + i), who[TRIO[i]].z - u * 4); o.g.rotation.z = u * 9; }))).then(() => fl.forEach(o => o.remove()))); await m.say(T.bayVe); });
      await Promise.all(team.map((w, i) => who[w].go(X + at[i][1], Z + 8.4, 1200)));
      const take = w => { hand = w; if (w) { const g = card(w), h = new window.THREE.Group(); g.scale.setScalar(.8); held = g; h.add(g); C.hold(h); } else { held = null; C.hold(null); } }, clear = () => { take(null); for (const w of team) { delete put[w]; unpin(w); } };
      const set = (w, h) => { for (const x of team) if (put[x] === h) { delete put[x]; unpin(x); } put[w] = h; pin(w, h); soft(bob(who[w], 2, .6, 260)); };
      // bé chỉ chạy ngang qua (đang lái cần) thì không bốc nhầm bạn đã xếp
      const stay = async () => { const x = P.x, z = P.z; while (P.v > 1) { if (Math.hypot(P.x - x, P.z - z) > 1.2) return false; await m.nap(30); } return true; };
      const slot = async h => { const cur = team.find(x => put[x] === h); if (cur && !await stay()) return; if (hand) { const w = hand; take(null); set(w, h); } else if (cur) { delete put[cur]; unpin(cur); take(cur); } };
      const lead = async w => { if ((put[w] || hand) && !await stay()) return; if (put[w]) { delete put[w]; unpin(w); } take(w); soft(bob(who[w], 1, .7, 300)); };
      const free = HR.filter(h => !prog.first || h !== hourOf(prog.first)), clue = S.nho(prog), bad = () => { const w = team.find(x => put[x] !== hourOf(x)); return w ? { w, h: put[w] || 0 } : true; }, saw = o => (o.h ? S.o(o.w, o.h) : S.chua(o.w));
      await m.make({ key: lv === 3 ? 'bang-' + prog.join('-') : `bang-${team.map(w => w + hourOf(w)).join('-')}`, label: lv === 3 ? 'Xếp lịch: ' + S.thu(prog) : 'Xếp tiết mục vào ô giờ', okAt: [10, 4.4], shot: { y: 2.6, z: -1.4, dist: 23, pitch: .52 },
        build: a => { team.forEach((w, i) => a.pad(at[i][0], .6, lv === 3 ? face(w, 84) : row(face(w, L1 ? 72 : 64), L1 ? K.clock(hourOf(w), 104) : `<span style="font-size:40px">${hourOf(w)} giờ</span>`), () => lead(w), { color: K.COL[TRIO.indexOf(w)], y: 2.5, r: 1.4 })); free.forEach(h => a.pad((h - 7) * COLX, -3.3, '', () => slot(h), { pad: false, r: 1.15, build: p => { p.cyl(0, 0, 0, 1.15, .1, INK, { seg: 20 }); p.cyl(0, .02, 0, 1.02, .12, K.COL[h - 5], { seg: 20, flat: 1 }); p.ring(0, .16, 0, .66, .08, '#fffdf4', { rx: PI / 2, seg: 18, flat: 1 }); } })); },
        check: () => { take(null); return bad(); }, reset: clear, wrong: () => { const hs = team.map(hourOf); team.forEach((w, i) => { put[w] = hs[(i + 1) % hs.length]; pin(w, put[w], true); }); },
        solve: async fast => { clear(); for (const w of G.shuffle(team).sort((a, b) => hourOf(a) - hourOf(b))) { put[w] = hourOf(w); pin(w, put[w], fast); if (!fast) await m.nap(850); } },
        ask: r => m.say(lv === 3 ? (r ? clue : [T.vao, T.baO, clue]) : r ? T.vao : [T.bang, T.vao, L1 ? T.giong : T.ghi]), explain: o => (lv === 3 ? [saw(o), clue] : [saw(o), S.ve(o.w, hourOf(o.w))]), brief: o => (lv === 3 ? S.thu(prog) : S.phai(hourOf(o.w))), after: () => m.say(T.xong) });
      take(null); await scene(BOARD, async () => { await lamp(); }); await Promise.all([roll(PARK), ...team.map(w => side(w))]);
    }

    // 3. ĐI ĐÓN BẠN ROBOT: nơi treo đồng hồ đúng giờ hẹn
    {
      let h, a, k, bad; if (L1) { h = pick([1, 2, 3, 4]); bad = G.shuffle([7, 8, 9, 10]).slice(0, 2); } else if (lv === 2) { h = pick([2, 3, 4]); bad = [h - 1, h + 1]; } else { [a, k] = pick([[1, 2], [2, 2], [1, 3]]); h = a + k; bad = [a, h + 1]; }
      const place = G.shuffle(['robot', 'post', 'home']).map(id => ({ x: C.blocks[id].x, z: C.blocks[id].z + 8 })), ops = [h, ...bad].map((t, i) => ({ ok: !i, t, at: place[i], y: 3.9, html: K.clock(t, 124) })); ops.forEach(o => m.prop(hourPost(o.t), o.at.x + 4.6, 0, o.at.z - 2.6));
      await scene({ x: X + 7.5, z: Z - 1.4, y: 2.6, dist: 13, pitch: .2 }, async () => { await m.say(T.thieu); });
      const tour = async () => { for (const o of G.shuffle(ops)) { const q = { x: o.at.x + 1.5, z: o.at.z - 1, y: 3.4, yaw: 0, dist: 17, pitch: .32 }; Object.assign(C.view, q); m.shot(q); await m.nap(1500); } Object.assign(C.view, { x: P.x, z: P.z }); m.shot(null); };
      m.carry({ html: row(face('robot', 60), big(lv === 3 ? `${a} giờ + ${k}` : `${h} giờ`)) });
      await m.choose({ key: lv === 3 ? `hen-${a}+${k}` : `hen-${h}`, label: lv === 3 ? `${a} giờ, ${k} giờ nữa` : `Tìm đồng hồ ${h} giờ`, options: ops, ask: async r => { const say = m.say([...(lv === 3 ? [S.bay(a), S.henNua(k)] : [S.hen(h)]), T.diTim]); if (!r) await Promise.all([say, tour()]); else await say; },
        explain: o => [S.nay(o.t), lv === 3 ? S.dem(a, k) : T.nhinDo], brief: () => (lv === 3 ? S.la(a, k) : S.phai(h)),
        after: async (o) => { m.carry(null); const r = (who.robot = K.guest(m, 'robot', o.at.x + 4.4, o.at.z - 3.8)); m.shot({ x: o.at.x + 1.4, z: o.at.z, y: 2.2, yaw: 0, dist: 11, pitch: .24 }); soft(m.walk(o.at.x - .4, o.at.z + .6)); G.sfx('pop'); await bob(r, 1, 1.4, 420); await r.go(o.at.x + 2.4, o.at.z + .2, 700, -.5); r.anim = 'wave'; soft(bob(r, 3, .35, 300)); await m.say(T.rob); r.anim = 'idle'; } });
      // bạn Robot lon ton theo đúng dấu chân bé nên không đâm vào nhà
      const r = who.robot, tr = [{ x: r.x, z: r.z }]; let last = C.now; const f = t => { const dt = Math.min(.1, t - last); last = t; const e = tr[tr.length - 1] || r; if (Math.hypot(P.x - e.x, P.z - e.z) > .8) tr.push({ x: P.x, z: P.z }); const d = Math.hypot(P.x - r.g.position.x, P.z - r.g.position.z); let left = d > 40 ? 1e3 : d > 2.6 ? Math.min(22, 3 + d * 1.6) * dt : 0; r.anim = left ? 'walk' : 'idle';
        while (left > 0 && tr.length) { const q = tr[0], g = r.g.position, ex = q.x - g.x, ez = q.z - g.z, l = Math.hypot(ex, ez); if (l > .05) r.g.rotation.y = Math.atan2(ex, ez); if (l <= left) { g.x = q.x; g.z = q.z; tr.shift(); left -= l; } else { g.x += ex / l * left; g.z += ez / l * left; left = 0; } } r.x = r.g.position.x; r.z = r.g.position.z; };
      C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); await m.go({ x: X, z: Z + 9 }, { say: T.dan, icon: '🎭', r: 4 }); C.W.ticks.delete(f); r.anim = 'idle';
      await scene({ x: X + 7.5, z: Z - 1.4, y: 3, dist: 13.5, pitch: .22 }, async () => { soft(side('robot', 1300)); pin('robot', 8); await m.say(S.dien('robot', 8)); await lamp(); });
    }

    // 4. TỔNG DUYỆT: gọi các bạn theo giờ, bạn nào được gọi thì lên diễn một mẩu
    const seat = m.prop(star0('#7a4fd0'), SX, 1.2, Z - 5.2, { shadow: false }); void seat;
    {
      const list = L1 ? [...prog] : [...prog, 'robot'], back = lv === 3, n = list.length;
      await m.order({ key: `goi-${list.map(w => w + hourOf(w)).join('-')}${back ? '-nguoc' : ''}`, label: back ? 'Xếp giờ từ muộn tới sớm' : 'Xếp giờ từ sớm tới muộn', shot: YARD, gap: n > 3 ? 5.8 : 7, lift: false, items: list.map((w, i) => ({ w, pos: back ? n - 1 - i : i, html: row(face(w, 82), L1 ? `<span style="display:flex;flex-direction:column;align-items:center">${K.clock(hourOf(w), 112)}<small>${hourOf(w)} giờ</small></span>` : K.clock(hourOf(w), 112)) })),
        ask: r => m.say([...(r ? [] : [back ? T.nguoc : T.duyet]), back ? T.muon : T.som]), explain: o => [S.dien(o.w, hourOf(o.w)), back ? T.conMuon : T.conSom], brief: (o, p) => S.toi(hourOf(list[back ? n - 1 - p : p])),
        placed: async o => { hide(true); m.shot(STAGE); await up(o.w); soft(m.say(T[o.w])); await act(o.w); await m.nap(900); while (!C.auto && G.isSpeaking()) await m.nap(120); hide(false); m.shot(YARD); } });
      await scene(STAGE, async () => { await lamp(); if (L1) { await up('robot'); soft(m.say(T.robot)); await act('robot'); await m.nap(700); while (!C.auto && G.isSpeaking()) await m.nap(120); } });
    }

    // ---------- HÉ BÍ ẨN: đốm sáng nháy đúng nhịp trống sau cánh gà, ai quay lại thì trốn
    const ALL = [...TRIO, 'robot'], PEEK = [SX + 4.15, 4, Z - 4.6], HIDE = [SX + 5.6, 3.3, Z - 7.2], sp = K.fly(m, K.spark, ...HIDE, { wob: .04, s: 1.25 }), blink = u => { sp.g.scale.setScalar(1.25 * (.55 + .75 * Math.sin(Math.min(1, u * 1.6) * PI))); };
    const beat = async n => { for (let i = 0; i < n; i++) { drumNote(i); puff(who.robot.x, 3.8, who.robot.z + 1.2, GOLD); const y = FLOOR + .14; await m.tween(430, u => { blink(u); who.robot.g.position.y = y + Math.sin(u * PI) * .25; }); } };
    const turn = v => Promise.all(ALL.map(w => look(who[w], v ? Math.atan2(PEEK[0] - who[w].x, PEEK[2] - who[w].z) : 0, 260)));
    await scene({ x: SX + 1.8, z: Z - 5, y: 3.3, dist: 11.5, pitch: .13 }, async () => {
      await sp.to(...PEEK, 700, .4); const s1 = m.say(T.dom); soft(s1); await beat(5); await s1; await Promise.all([turn(true), (async () => { await m.nap(150); G.sfx('pop'); await sp.to(...HIDE, 260, 0); })()]); await m.say(T.tron); await turn(false); await sp.to(...PEEK, 500, .2); await beat(3); soft(sp.to(...HIDE, 260, 0)); await turn(true); await m.nap(500); await turn(false);
    });
    await scene({ x: X - 8.2, z: Z + 1.4, y: 2.2, dist: 8.5, pitch: .16 }, async () => { await m.say(T.ngai); });
    await scene({ x: X + 7.5, z: Z - 1.4, y: 3, dist: 11.5, pitch: .18 }, async () => { const g = pin('?', 9), tick = t => { g.rotation.z = Math.sin(t * 3) * .06; }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); await m.say(T.cho); await m.nap(300); });

    // 5 (mức 2, 3). GÕ TRỐNG: mức 2 số tiếng bằng số giờ, mức 3 buổi tập dài mấy giờ
    if (!L1) {
      const [a, b] = lv === 3 ? pick(RUN) : [0, pick([3, 4, 6, 7, 8])], n = b - a; let hit = 0; const DX = [-5, 0, 5], ds = DX.map((x, i) => m.prop(drum(K.COL[[0, 3, 4][i]]), X + x, 0, Z + 1.6 - (i % 2) * .5));
      const qs = m.label(`<div class="CT-c item">${lv === 3 ? row(K.clock(a, 128), '<span style="font-size:44px">➜</span>', K.clock(b, 128)) : K.clock(b, 160)}</div>`, { x: X - 9.4, y: 3.9, z: Z + 1.2 }, { far: 300, ref: 23, max: 1 }), tally = m.label('<div class="CT-c item"></div>', { x: X + 8.8, y: 3.4, z: Z + 2.6 }, { far: 300, ref: 23, max: 1 });
      const draw = () => { tally.el.firstChild.innerHTML = `<span style="display:grid;grid-template-columns:repeat(${Math.max(1, Math.min(5, hit))},auto);gap:4px;font-size:38px;min-width:52px;min-height:46px">${'<span>🥁</span>'.repeat(hit)}</span>`; }; draw();
      const strike = async i => { if (hit >= 12) return; hit++; draw(); drumNote(i); puff(X + DX[i], 2, Z + 2.2); soft(Promise.all([m.tween(260, u => { ds[i].g.scale.set(1 + Math.sin(u * PI) * .14, 1 - Math.sin(u * PI) * .22, 1 + Math.sin(u * PI) * .14); }), bob(who[ALL[hit % 4]], 1, .8, 300)])); };
      await m.make({ key: lv === 3 ? `dai-${a}-${b}` : `trong-${n}`, label: lv === 3 ? `Từ ${a} giờ tới ${b} giờ là mấy giờ` : `Gõ trống lúc ${n} giờ`, okAt: [9.8, 4], shot: { y: 3, z: -1, dist: 22, pitch: .46 },
        build: q => { DX.forEach((x, i) => q.pad(x, -3.1 - (i % 2) * .5, '', () => strike(i), { pad: false, r: 1.5, build: p => { p.cyl(0, 0, 0, 1.45, .1, INK, { seg: 22 }); p.cyl(0, .02, 0, 1.3, .12, K.COL[[0, 3, 4][i]], { seg: 22, flat: 1 }); p.ring(0, .16, 0, .8, .07, '#fffdf4', { rx: PI / 2, seg: 18, flat: 1 }); p.ring(0, .16, 0, .35, .07, '#fffdf4', { rx: PI / 2, seg: 14, flat: 1 }); } })); q.pad(-9.6, 4, '↩️', () => { hit = Math.max(0, hit - 1); draw(); }, { color: '#ffb98a' }); },
        check: () => hit === n || { n: hit }, reset: () => { hit = 0; draw(); }, wrong: () => { hit = n + (hit ? 1 : -1) || 1; if (hit === n) hit++; draw(); }, solve: async fast => { hit = 0; draw(); if (fast) { hit = n; draw(); } else for (let i = 0; i < n; i++) { await strike(i % 3); await m.nap(480); } },
        ask: r => m.say(lv === 3 ? [S.tap(a, b), T.moi] : T.trong), explain: o => [o.n ? S.go(o.n) : T.it, lv === 3 ? T.demSo : T.kim], brief: () => (lv === 3 ? S.qua(a, b) : S.dang(n)), after: () => m.say(lv === 3 ? S.them(a, n) : S.biet(n)) });
      qs.remove(); tally.remove(); await scene({ x: X, z: Z + 1, y: 4, dist: 18, pitch: .24 }, async () => { ds.forEach((o, i) => soft(o.move(X + [-14.4, 13.4, -12.4][i], 0, Z + [5.4, 12.4, 12.4][i], 700, 1.2))); await lamp(); });
    }

    // CUỐI. XẾP VIỆC trước giờ mở màn, trong lễ hội (mức 3 thêm: sau lễ hội)
    {
      const of = (b, n) => G.shuffle(JOB.filter(j => j.bin === b)).slice(0, n), its = lv === 3 ? [...of('pre', 1), ...of('in', 1), ...of('post', 1)] : lv === 2 ? G.shuffle([...of('pre', 2), ...of('in', 2)]).slice(0, 3) : [...of('pre', 2), ...of('in', 2)];
      const bins = [{ id: 'pre', html: drapes(false) + '<small>trước 5 giờ</small>' }, { id: 'in', html: drapes(true) + (lv === 3 ? '<small>5 tới 9 giờ</small>' : '<small>từ 5 giờ</small>') }, ...(lv === 3 ? [{ id: 'post', html: moon + '<small>sau 9 giờ</small>' }] : [])];
      // lúc giảng, nhãn món đang đội hạ xuống cạnh bé để không nằm lẫn với thẻ rổ
      const beside = async (api, t) => { const e = api.el; e.style.transform = 'translate(-30px,95px)'; try { await m.say(t); } finally { e.style.transform = ''; } };
      await m.sort({ key: `viec-${lv}-${its.map(j => j.h).sort((a, b) => a - b).join('-')}`, label: 'Việc trước giờ mở màn, trong lễ hội', bins, items: its.map(j => ({ j, bin: j.bin, html: row(`<span>${j.i}</span>`, L1 ? big(j.h + ' giờ') : K.clock(j.h, 108)) })), ask: [lv === 3 ? T.viec3 : T.viec, T.mang], show: it => m.say(jobSay(it.j, lv)), explain: (it, b, api) => beside(api, L1 ? S.so(it.j.h) : S.dang(it.j.h)), brief: (it, b, api) => beside(api, S.lucNao(it.j.h)), after: T.vi5 });
      await scene({ x: X, z: Z + 1, y: 4, dist: 18, pitch: .24 }, async () => { for (const s of [-1, 1]) { const o = m.prop(balloons, X + s * 12.1, 0, Z + (s < 0 ? 3 : 4.2)); soft(m.tween(600, u => o.g.scale.setScalar(.05 + u * .95))); } G.sfx('pop'); await lamp(); await m.nap(400); });
    }

    // ---------- KẾT: đèn sân khấu rực sáng, cả đoàn cùng diễn, ô "?" lấp lánh
    m.freeze(true); m.shot({ ...STAGE, x: SX + 1, dist: 17.5, y: 4 }); C.pal.spot = { x: SX + 1.4, z: Z + 2.2 }; soft(m.walk(SX - 1.4, Z + 2.2)); soft(K.night(m, 1500, .8)); soft(m.npcTo('nmusic', X - 9.4, Z + 1.2, 6)); await m.say(T.den);
    ALL.forEach((w, i) => { const [dx, dz] = SPOT[w], b = m.prop(p => p.cyl(dx * .35 + dx * .33, 1.35, 0, 1.25, 6.4, [GOLD, '#ff8fc7', '#8fd3ff', '#b7ec9c'][i], { r2: .16, open: true, seg: 18, rz: dx * .05, flat: 1 }), SX + dx * .32, 0, Z + dz + .2, { shadow: false }), M = new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .17, depthWrite: false, side: window.THREE.DoubleSide }); b.g.traverse(o => { if (o.isMesh) o.material = M; }); m.clean(() => M.dispose()); });
    K.lit(m.prop(K.string([-6.6, 7.6, 0], [6.6, 7.6, 0], 13, { kind: 'bulb', sag: 1.5 }), SX, 0, Z - 3.6, { shadow: false })); K.lit(m.prop(paperRain, SX, 0, Z - 3.6, { shadow: false })); G.sfx('win'); cat.anim = 'cheer'; ALL.forEach(w => K.lit(who[w]));
    const song = [523, 523, 659, 784, 784, 659, 523, 587, 659, 523]; soft((async () => { for (const f of song) { note(f, .34, 'triangle', .2); await m.nap(300); } })()); await Promise.all([...ALL.map(w => act(w)), beat(4)]); soft(Promise.all(ALL.map(w => act(w).then(() => { who[w].anim = 'cheer'; }))));
    await m.nap(500); m.shot({ x: X + 7.5, z: Z - 1.4, y: 3, yaw: 0, dist: 11.5, pitch: .18 }); const tw = range(0, 5).map(i => K.lit(m.prop(p => { for (const a of [0, PI / 2]) p.box(a ? .3 : 0, a ? 0 : -.3, 0, .1, .6, .05, '#fff27a', { rz: a, flat: 1 }); }, PARK.x + 3.3 + Math.cos(i * PI / 3) * .85, 1.5 + Math.sin(i * PI / 3) * .85, PARK.z + .35, { shadow: false }))), tk = t => tw.forEach((o, i) => o.g.scale.setScalar(.4 + .6 * Math.abs(Math.sin(t * 3 + i * 1.1)))); C.W.ticks.add(tk); m.clean(() => C.W.ticks.delete(tk)); await m.say(T.lap); await m.nap(400);
    m.shot({ ...STAGE, dist: 13.5, y: 3.5 }); sp.g.scale.setScalar(1.25); sp.blink = true; sp.wob = .12; await sp.to(...PEEK, 700, .2); await sp.to(SX, 2.1, Z - 5, 1500, 1); ALL.forEach(w => { who[w].anim = 'wave'; }); await m.say(T.xem); soft(sp.to(SX, 2.1, Z - 5, 400, .5));
  }

  const lines = () => {
    const o = [...Object.values(T), ...JOB.flatMap(j => [jobSay(j, 1), jobSay(j, 2), S.lucNao(j.h), S.dang(j.h)]), ...JOB.filter(j => j.bin !== 'post').map(j => S.so(j.h))];
    for (const h of [5, 6, 7]) { o.push(S.kim(h), S.dang(h), S.phai(h), S.biet(h)); for (const w of TRIO) o.push(S.ve(w, h), S.o(w, h), S.dien(w, h)); } for (const w of TRIO) o.push(S.chua(w)); for (const l of PERM) o.push(S.nho(l), S.thu(l));
    for (const h of [1, 2, 3, 4]) o.push(S.hen(h), S.phai(h)); for (const h of [1, 2, 3, 4, 5, 7, 8, 9, 10]) o.push(S.nay(h)); for (const h of [5, 6, 7, 8]) o.push(S.toi(h)); for (const h of [3, 4, 6, 7, 8]) o.push(S.dang(h), S.biet(h));
    for (const a of [1, 2, 3, 4, 5]) o.push(S.bay(a)); for (const k of [2, 3]) o.push(S.nua(k), S.henNua(k)); for (const [a, k] of [[3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [4, 3], [1, 2], [2, 2], [1, 3]]) o.push(S.dem(a, k), S.la(a, k), S.them(a, k));
    for (const [a, b] of RUN) o.push(S.tap(a, b), S.qua(a, b), S.them(a, b - a)); for (const n of range(1, 12)) o.push(S.go(n)); o.push(S.dien('robot', 8)); return [...new Set(o)];
  };
  C.mission({ id: 'lehoi2', kid: 'bum', area: 'toan', skill: 'toan.gio', title: 'Đạo diễn sân khấu', icon: '🎭', giver: 'nmusic', after: 'lehoi1', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Lễ hội Ngàn Đèn, chặng 3 "Bàn tiệc chia đều": bé làm bếp trưởng, chia bánh cho ai cũng bằng nhau, để dành một phần cho bạn bí mật
(function () {
  const C = G.CITY, K = C.LEHOI, N = G.NUM, PI = Math.PI, INK = K.INK, { cap, pick, range, soft } = K;
  Object.assign(G.learn.SKILLS, { 'toan.chiadeu': 'Chia đều' });
  const uniq = (l, n) => G.shuffle([...new Set(l)]).slice(0, n), times = (n, f) => range(0, n - 1).map(f);

  // ---------- kho câu hỏi (lines cũng đọc từ đây)
  const CHIA = { 1: [[4, 2], [6, 2]], 2: [[9, 3], [12, 3]], 3: [[7, 3], [8, 3], [10, 3], [11, 3], [9, 4], [10, 4], [11, 4]] };                      // [số bánh, số bạn]
  const NHIEU = [[[8, 2], [9, 3], [8, 4]], [[10, 2], [12, 3], [12, 4]], [[12, 3], [12, 4], [10, 5]], [[6, 2], [8, 4], [5, 5]], [[8, 2], [12, 4], [6, 3]], [[12, 2], [12, 3], [12, 4]]];   // bàn đầu là bàn mỗi bạn được nhiều nhất
  const COC = { 1: [[2, 2], [2, 3]], 2: [[3, 2], [3, 3], [3, 4]], 3: [[3, 4], [3, 5], [4, 3], [4, 4], [4, 5]] };                             // [số bạn, mỗi bạn mấy cốc]
  const THEM = [2, 3, 4, 5], LAI = [[6, 2], [12, 2], [12, 3], [18, 2], [20, 4]];                                                                    // thêm bạn bí mật: mức 2 lấy thêm, mức 3 [số bánh, số bạn lúc đầu] chia lại
  const CHO = { 1: [[2, 3, 1], [3, 2, 1], [2, 4, 1], [1, 2, 2], [2, 1, 2]], 2: [[2, 3, 2], [3, 2, 2], [1, 3, 2], [3, 1, 2], [1, 4, 2], [1, 2, 3], [2, 1, 3]], 3: [[2, 3, 2], [3, 2, 2], [1, 3, 2], [1, 4, 2], [2, 4, 2], [1, 2, 3], [2, 1, 3], [1, 3, 3]] };   // [bàn vàng, bàn xanh, mỗi bạn]

  // ---------- câu nói
  const S = {
    co: (n, k) => `Có ${N[n]} bánh cho ${N[k]} bạn.`, moi: e => `Mỗi bạn được ${N[e]} bánh.`, thua: r => `Còn thừa ${N[r]} bánh.`,
    vi: (k, e) => k > 4 ? 'Con biết vì ai cũng bằng nhau, vừa hết bánh.' : `Con biết vì ${times(k, () => N[e]).join(' cộng ')} là ${N[k * e]}.`,
    lech: (a, b) => (b ? `Có đĩa ${N[a]} bánh, nhưng có đĩa ít hơn.` : 'Có bạn chưa được bánh nào.'),
    ban: (n, k) => `Bàn này ${N[n]} bánh cho ${N[k]} bạn.`,
    coc: (k, e) => `${cap(N[k])} bạn, mỗi bạn ${N[e]} cốc nước cam.`, san: n => `Trên bàn có sẵn ${N[n]} cốc rồi.`, lay: g => `Con vừa lấy ${N[g]} cốc.`, thieu: (t, h) => `Có ${N[h]}, thêm ${N[t - h]} là ${N[t]}.`,
    khay: n => `Khay này có ${N[n]} bánh.`, thu: k => `Con chia thử mỗi khay cho ${N[k]} bạn.`, ra: (e, r) => (r ? `Mỗi bạn ${N[e]} bánh, thừa ${N[r]} bánh.` : `Mỗi bạn ${N[e]} bánh, vừa hết.`),
    quy: (k, e) => `${cap(N[k])} bạn, mỗi bạn có ${N[e]} bánh quy.`, chon: x => `Con chọn ${N[x]} bánh.`, cung: e => `Bạn bí mật cũng cần ${N[e]} bánh như các bạn.`,
    fit: (e, it) => (it ? `Mỗi bạn ${N[e]} bánh thì không đủ bánh.` : `Mỗi bạn ${N[e]} bánh thì vẫn còn thừa.`),
    hai: (a, b) => `Bàn vàng ${N[a]} bạn, bàn xanh ${N[b]} bạn.`, phat: e => `Con đặt cho mỗi bạn ${N[e]} bánh nhé.`, mang: n => `Con đang có ${N[n]} bánh.`,
    can: (a, b) => `Bàn vàng cần ${N[a]} bánh, bàn xanh cần ${N[b]}.`,
  };
  const T = {
    me: 'Ủn ỉn! Mẻ bánh này to nhất đời cô!', ti: 'Ơ! Sao bạn Voi nhiều bánh hơn tớ?', voi: 'Tại vì bụng tớ to hơn mà!', deu: 'Chia đều là ai cũng có phần bằng nhau.',
    buoc: 'Con bước vào ô nào, bánh bay tới đĩa đó.', chia: 'Con chia cho ai cũng bằng nhau nhé.', du: 'Bánh thừa thì con để vào đĩa cuối.', con: 'Trên khay vẫn còn bánh chưa chia.', vang: 'Bàn vàng đang nhiều quá, bàn xanh lại thiếu.', xanh: 'Bàn xanh đang nhiều quá, bàn vàng lại thiếu.', tiep: 'Con chia tiếp cho hết khay nhé.', bang: 'Ai cũng phải có phần bằng nhau.', nua: 'Đĩa bánh thừa vẫn còn đủ chia thêm một vòng.', xong1: 'Bằng nhau rồi! Tớ hết tị rồi nhé!',
    q2: 'Bàn nào đã chia đều?', q2b: 'Con nhìn số bánh trên từng đĩa nhé.', q2d: 'Chia đều thì đĩa nào cũng bằng nhau.', q2ok: 'Đĩa nào cũng bằng nhau. Con tinh mắt quá!', q3: 'Bàn nào mỗi bạn được nhiều bánh nhất?', q3b: 'Con chia thử từng bàn rồi so nhé.', q3c: 'Vẫn có bàn được nhiều hơn con ạ.',
    layDu: 'Con lấy cho đủ nhé.', layThem: 'Con lấy thêm cho đủ nhé.', it: 'Vẫn còn bạn chưa đủ cốc.', nhieu: 'Như thế là nhiều hơn số cần rồi.', cong: 'Con cộng phần của từng bạn lại nhé.',
    het: 'Chia vừa hết thì mang tới ô mặt cười.', le1: 'Thừa một cái thì mang tới ô một bánh.', le2: 'Còn thừa thì mang tới ô đúng số bánh thừa.', o0: 'Ô này để khay chia vừa hết.', o1: 'Ô này để khay thừa một bánh.', o2: 'Ô này để khay thừa hai bánh.', lan: 'Con chia lần lượt, mỗi bạn một cái nhé.', xong4: 'Khay nào ra khay nấy, gọn quá!',
    themBan: 'Bạn bí mật cũng được phần bằng như thế.', mayThem: 'Mình cần lấy thêm mấy bánh quy?', chiaLai: 'Có thêm bạn bí mật, mình chia lại cho đều.', mayBanh: 'Bây giờ mỗi bạn được mấy bánh?', phanBang: 'Phần của bạn bí mật phải bằng các bạn.',
    danh: 'Mình để dành một phần cho bạn bí mật nhé.', ngai: 'Bạn ấy còn ngại, nên mình để ở đây thôi.', cho: 'Các bạn nhỏ ở chợ cũng đang chờ bánh.', dat: 'Con đứng ở ô nào, bánh bay tới bàn đó.', datDeu: 'Ai ở hai bàn cũng phải bằng nhau.', dem: 'Con nhìn xem mỗi bàn có mấy bạn nhé.', xongCho: 'Oa, tớ với cậu bằng nhau này! Cám ơn nhé!',
    ve: 'Mình về xem đĩa để dành nhé.', mat: 'Ơ kìa! Bánh trên đĩa biến mất rồi!', vet: 'Còn lại một vệt chấm sáng lấp lánh.', camOn: 'Cám ơn nhé! Bánh ngon quá!', canh: 'Nhìn kìa! Bóng một đôi cánh bé xíu!',
    tiec: 'Bàn tiệc xong rồi! Ai cũng có phần bằng nhau!', no: 'Ợ! Bụng tớ tròn như quả bóng rồi!',
  };
  const story = (h, s) => [`${h} ơi, tối nay cả phố ăn tiệc đấy!`, `Con làm bếp trưởng, ${s} làm phụ bếp nhé.`], end = ['Đôi cánh bé xíu bay về phía Khu Cắm Trại.', 'Tối nay mình cùng đi tìm nhé!'];

  // ---------- hình trên nhãn
  const PINK = '#ff8fb0', MINT = '#8fdcc4', CREAM = '#fff6e6', YEL = '#ffd23f', SKY = '#6cc4f5', VIO = '#b48cff', st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const cake = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 -1H12L9 13H-9Z" fill="#f2b95e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-14 0Q-14 -12 0 -13Q14 -12 14 0Z" fill="#ff9dbb" stroke="${INK}" stroke-width="3"/><circle cy="-13" r="4.5" fill="#f2384f" stroke="${INK}" stroke-width="2"/></g>`;
  const SPOT = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[-1, .8], [1, .8], [0, -.9]], 4: [[-1, -.9], [1, -.9], [-1, .9], [1, .9]], 5: [[-1.35, -1.05], [1.35, -1.05], [0, 0], [-1.35, 1.05], [1.35, 1.05]] };
  const plates = (l, px) => svg(l.length * 104, 104, px, l.map((n, i) => `<circle cx="${52 + i * 104}" cy="52" r="47" fill="#ffffff" ${st}/><circle cx="${52 + i * 104}" cy="52" r="38" fill="#eaf6ff"/>` + SPOT[n].map(([a, b]) => cake(52 + i * 104 + a * 17, 54 + b * 17, .95)).join('')).join(''));
  const tray = (n, two, px = 190) => { const c = two ? Math.ceil(n / 2) : Math.min(5, n), r = Math.ceil(n / c), w = c * 34 + 26, h = r * 36 + 22; return svg(w, h, Math.min(px, w * 1.25), `<rect x="3" y="3" width="${w - 6}" height="${h - 6}" rx="14" fill="#cfe6f5" ${st}/>` + times(n, i => cake(30 + (i % c) * 34, 32 + Math.floor(i / c) * 36, 1)).join('')); };
  const FACE = ['🐘', '🐭', '🐸', '🐼', '🐰'], q = s => `<span style="display:inline-block;width:${s}px;height:${s}px;line-height:${s}px;border-radius:50%;background:${VIO};color:#fff;text-align:center;font-size:${s * .8}px">?</span>`;
  const less = k => (k === 0 ? '<span style="font-size:80px">😊</span>' : svg(k * 60 + 20, 74, k * 60 + 30, times(k, i => cake(40 + i * 60, 42, 1.8)).join('')));

  // ---------- vật trong cảnh
  const bun = (p, s = 1) => { p.cyl(0, 0, 0, .3 * s, .3 * s, '#f2b95e', { r2: .4 * s, seg: 9 }); p.ball(0, .34 * s, 0, .43 * s, '#ff9dbb', { seg: 9, sy: .6 }); p.ball(0, .57 * s, 0, .22 * s, '#fffaf0', { seg: 7, sy: .5 }); p.ball(0, .7 * s, 0, .11 * s, '#f2384f', { seg: 6 }); };
  const plate = (c = '#ffffff', r = .95) => p => { p.cyl(0, 0, 0, r * .6, .08, c, { r2: r, seg: 18 }); p.cyl(0, .07, 0, r * .98, .03, '#eaf6ff', { seg: 18, flat: 1 }); };
  const cup = p => { p.cyl(0, 0, 0, .15, .42, '#ffa62e', { r2: .2, seg: 9 }); p.cyl(0, .4, 0, .21, .05, '#fffaf0', { seg: 9 }); p.cyl(.06, .3, 0, .03, .42, '#ff5d86', { seg: 5, rz: -.25 }); };
  const heap = i => { const l = Math.floor(i / 5), [a, b] = SPOT[5][[0, 1, 3, 4, 2][i % 5]]; return [a * .33 * (l ? .8 : 1), .1 + l * .46, b * .36 * (l ? .8 : 1)]; };        // chỗ của bánh thứ i trên đĩa, đầy thì chồng lên
  const longTable = w => p => {
    p.box(0, 0, 0, w - .5, .85, 1.9, '#fffaf0'); const n = Math.round(w / .9); for (let i = 0; i < n; i++) p.box(-w / 2 + w * (i + .5) / n, .06, 1.02, w / n - .06, .74, .05, [PINK, CREAM][i % 2], { flat: 1 });
    p.soft(0, .84, 0, w, .18, 2.4, '#fffaf0', { b: .07 }); for (let i = 0; i < n; i++) p.ball(-w / 2 + w * (i + .5) / n, .86, 1.2, w / n / 2, i % 2 ? YEL : MINT, { seg: 8, sz: .12, sy: .8, flat: 1 });
  };
  const cart = p => { p.soft(0, .8, 0, 2, .16, 4.9, '#8fd3ff', { b: .06 }); p.box(0, .35, 0, 1.6, .1, 4.4, '#d79a58'); for (const x of [-.85, .85]) for (const z of [-2.2, 2.2]) { p.cyl(x, .2, z, .07, 1.8 - (z > 0 ? 1.1 : 0), '#fffaf0', { seg: 6 }); p.ring(x, .22, z, .16, .08, INK, { ry: PI / 2, seg: 10 }); } p.cyl(-.95, 1.95, -2.2, .08, 1.9, PINK, { seg: 7, rz: -PI / 2 }); p.box(0, .95, 0, 1.75, .05, 4.6, '#eaf6ff', { flat: 1 }); };
  const smallTray = n => p => { p.soft(0, 0, 0, 2.5, .12, 1.25, '#8fd3ff', { b: .05 }); times(n, i => { const c = Math.ceil(n / 2); p.at(((i % c) - (c - 1) / 2) * Math.min(.55, 2.2 / c), .1, n > 1 ? (i < c ? .28 : -.28) : 0, 0, k => bun(k, .56)); }); };
  const roundTable = (c, w = 3.4) => p => { p.cyl(0, 0, 0, .55, .75, '#d79a58', { r2: .3, seg: 9 }); p.soft(0, .72, 0, w, .16, 1.5, c, { b: .07 }); for (let i = 0; i < 7; i++) p.ball((i - 3) * w / 7, .74, .76, w / 14, i % 2 ? '#ffffff' : c, { seg: 7, sz: .15, flat: 1 }); };
  const TIER = ['#ff9dbb', '#fff3d6', '#8fdcc4', '#ffd97a', '#b9a2ff', '#8fd3ff'];
  const tier = i => p => {
    const r = 1.75 - i * .23, c = TIER[i], t = i % 2 ? PINK : '#ffffff'; p.cyl(0, 0, 0, r, .78, c, { seg: 22 }); p.cyl(0, .64, 0, r + .06, .18, t, { seg: 22 });
    const n = 14 - i; for (let j = 0; j < n; j++) { const a = j * 2 * PI / n; p.ball(Math.sin(a) * (r + .02), .62, Math.cos(a) * (r + .02), .15, t, { seg: 6, sy: 1.2 + (j % 3) * .5 }); if (j % 2) p.ball(Math.sin(a) * (r + .03), .22, Math.cos(a) * (r + .03), .09, K.COL[j % 6], { seg: 6 }); }
    for (let j = 0; j < 6; j++) { const a = j * PI / 3 + i; p.ball(Math.sin(a) * (r - .1), .88, Math.cos(a) * (r - .1), .12, '#f2384f', { seg: 6 }); }
  };
  // chỉ thấy bóng đôi cánh, không thấy bạn ấy
  const wings = p => { for (const s of [-1, 1]) p.part(0, 0, 0, k => { k.ball(s * .5, .25, 0, .48, '#6673c9', { seg: 10, sy: .55, sz: .08, rz: s * .5, flat: 1 }); k.ball(s * .38, -.12, 0, .3, '#8791dd', { seg: 9, sy: .6, sz: .08, rz: -s * .35, flat: 1 }); }, (g, t) => { g.rotation.y = s * Math.sin(t * 13) * .75; }); };
  const KID = [K.LOOK.tho, { kind: 'duck', top: '#4fb3e8', hat: 'cap', hatColor: '#ff6b6b' }, K.LOOK.robot, { kind: 'dog', top: '#57bf62', bottom: '#2f8a4a' }, { kind: 'monkey', top: '#ff8fc7', bottom: '#8a63d2' }, { kind: 'fox', top: '#fff3d6', bottom: '#4fb3e8', hat: 'bow', hatColor: YEL }];

  async function steps(m, lv) {
    const B = C.blocks.bakery, bx = B.x, bz = B.z, M = C.blocks.market, L1 = lv === 1, heo = m.npc('nbakery'), P = C.player;
    m.clean(() => { if (heo) { heo.x = heo.home.x; heo.z = heo.home.z; heo.yaw = heo.home.yaw; } });
    const [n, k] = lv === 3 ? pick(CHIA[3].filter((g => a => a[1] === g)(pick([3, 4])))) : pick(CHIA[lv]), e = Math.floor(n / k), rem = n - k * e, seats = k + (lv === 3 ? 1 : 0), step = L1 ? 5.4 : 3.9, X = i => (i - (seats - 1) / 2) * step, W = (seats - 1) * step + 3.6;
    const tell = async (v, l) => { v.anim = 'talk'; try { await m.say(l, 'khach'); } finally { v.anim = 'idle'; } };
    const look = (x, z) => { P.yaw = Math.atan2(x - P.x, z - P.z); };

    // ô thả bánh: không đợi bánh bay xong (đợi thì chạm nhanh bị hiểu là đi trên đất, rơi nhầm ô giữa đường). Chạm lại ô đang đứng thì thêm một cái; có ms thì đứng yên cũng thả đều đều
    const touch = pads => { const k = () => { for (const h of C.W.taps || []) if (!h.own) { h.own = true; const s = pads().find(s => s && s.x === h.x && s.z === h.z), f = h.fn; if (s) h.fn = () => { if (Math.hypot(P.x - s.x, P.z - s.z) < s.r * .82) s.armed = false; f(); }; } }; C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); return off; };
    const drop = (f, ms) => s => { const r = f(), my = s.turn = (s.turn || 0) + 1; if (!r) return; soft(r); if (ms) soft(m.tween(ms, () => { }).then(() => { if (s.turn === my) s.armed = false; })); };

    // ---------- dựng sân: bàn dài, xe đẩy bánh, bệ tháp bánh
    m.prop(longTable(W), bx, 0, bz + 1.2, { shadow: false }); const TY = 1.02;
    const guests = times(k, i => K.guest(m, ['voi', 'chuot', 'ech', 'gautruc'][i], bx + X(i), bz - .9)), [voi, chuot] = guests, dish = times(seats, i => m.prop(plate(i < k ? '#ffffff' : '#d9c8ff'), bx + X(i), TY, bz + .95, { shadow: false }));
    const wagon = m.prop(cart, bx - 10.6, 0, bz + 4.6); m.prop(p => { p.cyl(0, 0, 0, 1.5, .95, PINK, { seg: 20 }); p.cyl(0, .9, 0, 2, .14, '#ffffff', { r2: 2.1, seg: 24 }); }, bx, 0, bz - 3.2, { sr: 1.8 });
    let floor = 0; const grow = async ms => { const i = floor++; if (i > 5) return; const t = m.prop(tier(i), bx, 9, bz - 3.2, { shadow: false }); await t.move(bx, 1.04 + i * .78, bz - 3.2, ms || 750); G.sfx('pop'); };

    // chỗ của bánh trên xe đẩy, trên đĩa
    const home = i => [bx - 10.6 + (i % 2 ? .45 : -.45), 1, bz + 2.75 + Math.floor(i / 2) * .74], on = (s, i) => { const [a, b, c] = heap(i); return [bx + X(s) + a, TY + b, bz + .95 + c]; };
    const buns = times(n, i => m.prop(p => bun(p, .76), ...home(i), { shadow: false }));

    // ---------- mở: ai cũng tị nhau
    await K.scene(m, { x: bx - 11.4, z: bz + 3.9, y: 1.6, dist: 10.5, pitch: .3 }, async () => {
      await m.walk(bx - 10.6, bz + 8.7); await m.walk(bx - 7.4, bz + 7); look(bx - 12, bz + 3); await m.say(T.me); const mine = times(n > 6 ? 6 : n, i => i), give = i => (i === 1 ? [1, 0] : [0, i > 1 ? i - 1 : i]); m.shot({ x: bx + (X(0) + X(1)) / 2, z: bz + .4, y: 1.7, yaw: 0, dist: 10, pitch: .3 });
      await Promise.all(mine.map(i => buns[i].move(...on(...give(i)), 700, 2))); G.sfx('pop'); await tell(chuot, T.ti); await tell(voi, T.voi); await Promise.all([m.say(T.deu), ...mine.map(i => buns[i].move(...home(i), 800, 2))]);
    });

    // ---------- 1. CHIA BÁNH vào đĩa
    {
      const got = times(seats, () => []), rest = buns.slice().reverse(), log = []; let pads = [], undo; const off = touch(() => [...pads, undo]);
      const show = () => pads.forEach((s, i) => { s.card.innerHTML = `${i < k ? FACE[i] : '🍽️'}${lv < 3 ? `<small style="font-size:40px;margin-left:8px">${got[i].length}</small>` : ''}`; });
      const put = (s, ms = 480) => { const b = rest.pop(); if (!b) return null; got[s].push(b); log.push(s); show(); return b.move(...on(s, got[s].length - 1), ms, 2.2); };
      const back = (ms = 380) => { const s = log.pop(); if (s == null) return null; const b = got[s].pop(); rest.push(b); show(); return b.move(...home(buns.indexOf(b)), ms, 2); };
      const clear = () => { while (log.length) soft(back(250)); }, deal = a => a.forEach((c, s) => times(c, () => { const b = rest.pop(); if (b) { got[s].push(b); log.push(s); soft(b.move(...on(s, got[s].length - 1), 200, 1)); } }));
      const want = times(seats, i => (i < k ? e : rem));
      await m.make({ key: `chia-${n}-${k}`, label: `Chia ${n} bánh cho ${k} bạn`, okAt: [8.4, 4], shot: { z: -.6, y: 1.5, dist: 20.5, pitch: .62 },
        build: api => { pads = times(seats, i => api.pad(X(i), -3.5, '🍰', drop(() => put(i)), { y: -1.5, r: 1.45, color: ['#c9d3e2', '#ffe08a', '#b7ec9c', '#ffc4dc', VIO][i < k ? i : 4], cls: 'item' })); pads.forEach(s => { s.card.style.flexDirection = 'row'; s.lab.el.classList.remove('pt'); }); undo = api.pad(-8.4, 4, '↩️', drop(back, 1100), { color: '#ffb98a', y: 1.4 }); show(); },
        check: () => { const c = got.slice(0, k).map(x => x.length), hi = Math.max(...c), lo = Math.min(...c); return rest.length ? { rest: rest.length } : hi !== lo ? { hi, lo } : lo === e || { more: 1 }; },
        reset: clear, wrong: () => { const w = want.slice(); w[0]++; w[1]--; clear(); deal(w); show(); },
        solve: async fast => { clear(); if (fast) { deal(want); show(); return; } await m.nap(350); for (let r = 0; r < e; r++) for (let i = 0; i < k; i++) { G.sfx('pop'); await put(i, 260); } for (let i = 0; i < rem; i++) await put(k, 300); },
        ask: () => m.say([S.co(n, k), T.chia, lv === 3 ? T.du : T.buoc]),
        explain: r => m.say(r.rest ? [T.con, T.tiep] : r.more ? [T.nua] : [S.lech(r.hi, r.lo), T.bang]), brief: () => m.say(rem ? [S.moi(e), S.thua(rem)] : S.moi(e)),
        after: async () => { off(); soft(grow()); guests.forEach(g => { g.anim = 'cheer'; }); await m.say(S.vi(k, e)); await tell(chuot, T.xong1); guests.forEach(g => { g.anim = 'idle'; }); } });
    }
    soft(wagon.move(bx - 11.6, 0, bz - 1, 900));

    // ---------- 2. CHỌN bàn đã chia đều; mức 3: bàn nào mỗi bạn được nhiều nhất
    {
      const at = { x: bx, z: bz + 10.2 }, CL = G.shuffle([PINK, SKY, YEL, MINT]);
      if (lv < 3) {
        const a = L1 ? pick([2, 3, 4]) : pick([2, 3, 4]), bad = L1 ? [[a + 1, a - 1], pick([[a, a - 1], [a, a + 1]])] : [G.shuffle([a, a, a + 1]), G.shuffle([a + 1, a, a - 1])], all = [times(L1 ? 2 : 3, () => a), ...bad.map(l => G.shuffle(l))];
        await m.choose({ key: `deu-${a}-${all[0].length}`, label: `Nhìn đĩa nào cũng ${a} bánh`, at, gap: 7, options: all.map((l, i) => ({ ok: !i, l, y: 3.5, html: plates(l, L1 ? 190 : 214), build: p => p.at(0, 0, -2.7, 0, c => { roundTable(CL[i], L1 ? 3 : 4.4)(c); l.forEach((v, j) => c.at((j - (l.length - 1) / 2) * 1.42, .88, 0, 0, d => { plate('#ffffff', .66)(d); times(v, x => { const [u, y, w] = heap(x); d.at(u * .72, y, w * .72, 0, f => bun(f, .5)); }); })); }) })),
          ask: [T.q2, T.q2b], explain: o => S.lech(Math.max(...o.l), Math.min(...o.l)), brief: o => [S.lech(Math.max(...o.l), Math.min(...o.l)), T.q2d], after: async () => { soft(grow()); await m.say(T.q2ok); } });
      } else {
        const set = pick(NHIEU); await m.choose({ key: 'nhieu-' + set.map(a => a.join(':')).join('-'), label: `Chia đều rồi so: ${set.map(([a, b]) => `${a} chia ${b}`).join(', ')}`, at, gap: 7, options: set.map(([a, b], i) => ({ ok: !i, a, b, y: 3.1, html: `${tray(a, false, 150)}<div style="font-size:36px;letter-spacing:1px;margin-top:4px">${FACE.slice(0, b).join('')}</div>`, build: p => p.at(0, 0, -2.7, 0, c => { roundTable(CL[i], 4)(c); c.at(0, .88, 0, 0, d => { d.soft(0, 0, 0, 3.4, .1, 1.3, '#eaf6ff', { b: .04 }); const w = Math.ceil(a / 2); times(a, x => d.at(((x % w) - (w - 1) / 2) * .54, .08, x < w ? .3 : -.3, 0, f => bun(f, .52))); }); }) })),
          ask: [T.q3, T.q3b], explain: o => [S.ban(o.a, o.b), S.moi(o.a / o.b)], brief: o => [S.moi(o.a / o.b), T.q3c], after: async o => { soft(grow()); await m.say(S.vi(o.b, o.a / o.b)); } });
      }
    }

    // ---------- 3. LẤY ĐỦ nước cam: mỗi bạn bằng nhau thì cần tất cả bao nhiêu
    {
      const [, c] = pick(COC[lv].filter(a => a[0] === k)), all = k * c, need = lv === 3 ? pick([3, 4, 5]) : all, have = all - need, cups = [];
      const spot = i => { const w = Math.floor(i / k); return [bx + X(i % k) + (w - (c - 1) / 2) * .46, TY, bz + 2.02]; }; for (let i = 0; i < have; i++) cups.push(m.prop(cup, ...spot(i), { shadow: false }));
      await m.count({ key: `coc-${k}-${c}${have ? '-co-' + have : ''}`, label: have ? `${times(k, () => c).join(' + ')} = ${have} + ?` : times(k, () => c).join(' + '), n: need, item: { icon: svg(34, 48, 30, `<path d="M22 14L27 2" stroke="#ff5d86" stroke-width="5" stroke-linecap="round"/><path d="M4 13H30L26 45H8Z" fill="#ffa62e" ${st}/>`), build: p => p.at(0, .1, 0, 0, cup, 2.5) },
        ask: again => [S.coc(k, c), ...(have ? [S.san(have)] : []), ...(again ? [] : [have ? T.layThem : T.layDu])], explain: (g, w) => [S.lay(g), g < w ? T.it : T.nhieu, T.cong], brief: () => (have ? [S.vi(k, c), S.thieu(all, have)] : S.vi(k, c)),
        after: async () => { soft(grow()); const w = times(need, i => { const t = m.prop(cup, P.x, 2.4, P.z, { shadow: false }); return t.move(...spot(have + i), 600 + i * 60, 2.4); }); await Promise.all([...w, m.say(have ? [S.vi(k, c), S.thieu(all, have)] : S.vi(k, c))]); } });
    }

    // ---------- 4. PHÂN KHAY: chia vừa hết hay còn thừa mấy
    {
      const d = lv === 3 ? 3 : 2, pool = L1 ? range(2, 7) : lv === 2 ? range(4, 11) : range(4, 14), by = r => pool.filter(x => x % d === r), ns = lv === 3 ? [...uniq(by(0), 2), ...uniq(by(1), 1), ...uniq(by(2), 1)] : [...uniq(by(0), 2), ...uniq(by(1), 2)]; let t = 0, slip = 0;
      await m.sort({ key: `thua-${d}-` + ns.slice().sort((a, b) => a - b).join('-'), label: `Khay nào chia đều được cho ${d} bạn: ${ns.join(', ')}`, bins: range(0, d - 1).map(r => ({ id: 'r' + r, r, y: 4, html: less(r), color: ['#b7ec9c', '#ffd97a', '#ffb98a'][r] })), items: ns.map(x => ({ n: x, bin: 'r' + x % d, html: tray(x, L1, 170) })),
        ask: [S.thu(d), T.het, lv === 3 ? T.le2 : T.le1], show: lv < 3 ? it => m.say(S.khay(it.n)) : null, explain: (it, b) => (slip++ ? T['o' + b.r] : [T['o' + b.r], T.lan]), brief: it => S.ra(Math.floor(it.n / d), it.n % d),
        placed: async it => { const y = 1 + t++ * .62, s = m.prop(smallTray(it.n), P.x, 2.4, P.z, { shadow: false, ry: PI / 2 }); await s.move(bx - 11.6, y, bz - .2, 600, 2.4); }, after: async () => { soft(grow()); await m.say(T.xong4); } });
    }

    // ---------- 5. (mức 2, 3) CÓ THÊM BẠN BÍ MẬT thì chia thế nào
    if (lv > 1) {
      const board = html => m.label(`<div class="CT-c item" style="flex-direction:row;gap:14px;font-size:44px;padding:6px 16px">${html}</div>`, { x: bx, y: -.2, z: bz + 8.6 }, { far: 300, ref: 22, max: 1 }); let bd;
      const card = x => ({ v: x, html: `${x}<small>🍪</small>` });
      if (lv === 2) {
        const c = pick(THEM), no = uniq([c - 1, c + 1, c + 2, k].filter(x => x > 0 && x !== c && (k * c + x) % (k + 1)), 2); bd = board(FACE.slice(0, k).map(f => `<span>${f}<small>${c}🍪</small></span>`).join('') + `<span>${q(48)}<small> ?</small></span>`);
        await m.choose({ key: `them-${k}-${c}`, label: `${k} bạn mỗi bạn ${c}, thêm một bạn cần thêm mấy`, options: [c, ...no].map(x => ({ ok: x === c, ...card(x) })), ask: [S.quy(k, c), T.themBan, T.mayThem], explain: o => [S.chon(o.v), T.phanBang], brief: () => S.cung(c), after: async () => { soft(grow()); await m.say(S.cung(c)); } });
      } else {
        const [t, a] = pick(LAI), b = a + 1, old = t / a, c = t / b, no = uniq([old, c - 1, c + 1].filter(x => x > 0 && x !== c), 2); bd = board(`<span>${t}🍪</span><span>${FACE.slice(0, a).join('')}</span><span>+ ${q(48)}</span>`);
        await m.choose({ key: `lai-${t}-${a}`, label: `${t} bánh chia ${a} bạn, thêm một bạn thì mỗi bạn mấy`, options: [c, ...no].map(x => ({ ok: x === c, ...card(x) })), ask: [S.co(t, a), T.chiaLai, T.mayBanh], explain: o => S.fit(o.v, o.v > c), brief: () => S.moi(c), after: async () => { soft(grow()); await m.say(S.vi(b, c)); } });
      }
      bd.remove();
    }

    // ---------- để dành một phần trên đĩa nhỏ có dấu hỏi
    const sx = bx - 9.6, sz = bz + 4.2; m.prop(p => { p.cyl(0, 0, 0, .75, .9, '#d79a58', { r2: .6, seg: 12 }); p.cyl(0, .86, 0, 1.15, .12, VIO, { seg: 18 }); for (let i = 0; i < 12; i++) p.ball(Math.sin(i * PI / 6) * 1.12, .86, Math.cos(i * PI / 6) * 1.12, .16, '#e2d5ff', { seg: 6, sy: 1.3 }); p.cyl(1.05, 0, -.75, .06, 2.3, '#fffaf0', { seg: 6 }); p.sign(1.05, 2.1, -.7, '?', { w: 1, h: 1, bg: VIO, fg: '#ffffff', frame: '#fffaf0' }); }, sx, 0, sz);
    m.prop(plate('#ffffff', .8), sx, .98, sz, { shadow: false }); const share = [];
    await K.scene(m, { x: sx + .6, z: sz, y: 1.5, dist: 8.5, pitch: .36 }, async () => {
      await m.walk(sx + 2.5, sz + .9); look(sx, sz); const say = m.say([T.danh, T.ngai]); soft(say); for (let i = 0; i < e; i++) { const b = m.prop(p => bun(p, .76), P.x, 2.3, P.z, { shadow: false }), [u, y, w] = heap(e > 3 ? i : [0, 1, 4][i]); share.push(b); await b.move(sx + u * .75, 1.08 + y - .1, sz + w * .7, 480, 1.4); G.sfx('pop'); } await say;
    });

    // ---------- 6. MANG BÁNH RA CHỢ: hai bàn, số bạn khác nhau, mỗi bạn vẫn phải bằng nhau
    {
      const mx = M.x, mz = M.z, [a, b, c] = pick(CHO[lv]), T2 = (a + b) * c, seat = [a, b], cx = [-4.7, 4.7], col = [YEL, SKY], sp = Math.min(1.9, 6.6 / 4), kids = [], looks = G.shuffle(KID);
      const px = (t, j) => mx + cx[t] + (j - (seat[t] - 1) / 2) * sp, held = r => m.carry({ build: smallTray(r) });
      seat.forEach((s, t) => { m.prop(p => { roundTable(col[t], s * sp + .9)(p); for (const x of [-1, 1]) if (s > 2) p.cyl(x * (s * sp / 2 - .2), 0, 0, .12, .8, '#d79a58', { seg: 7 }); }, mx + cx[t], 0, mz + 1.1); times(s, j => { kids.push(K.guest(m, looks[kids.length], px(t, j), mz - .5)); m.prop(plate('#ffffff', .62), px(t, j), .88, mz + 1.15, { shadow: false }); }); });
      held(T2); await m.go('market', { say: T.cho, icon: '🧁' });
      const got = [[], []], log = []; let rest = T2, pads = [], undo; const off = touch(() => [...pads, undo]); const spot = (t, i) => { const j = i % seat[t], [u, y, w] = heap(Math.floor(i / seat[t])); return [px(t, j) + u * .68, .88 + y, mz + 1.15 + w * .68]; };
      const show = () => { held(rest); pads.forEach((s, t) => { s.card.innerHTML = lv < 3 ? `🧁 ${got[t].length}` : '🧁'; }); };
      const put = (t, ms = 480, quiet) => { if (!rest) return null; rest--; const x = m.prop(p => bun(p, .6), P.x, 2.6, P.z, { shadow: false }); got[t].push(x); log.push(t); if (!quiet) show(); return x.move(...spot(t, got[t].length - 1), ms, 1.8); };
      const back = () => { const t = log.pop(); if (t == null) return null; got[t].pop().remove(); rest++; show(); return Promise.resolve(); }, clear = () => { while (log.length) got[log.pop()].pop().remove(); rest = T2; show(); }, fill = w => { clear(); w.forEach((v, t) => times(v, () => soft(put(t, 200, true)))); show(); };
      await m.make({ key: `cho-${a}-${b}-${c}`, label: lv < 3 ? `${a} bạn và ${b} bạn, mỗi bạn ${c} bánh` : `${T2} bánh, hai bàn ${a} bạn và ${b} bạn, chia đều`, at: 'market', okAt: [8.4, 4], shot: { z: -.6, y: 1.5, dist: 20.5, pitch: .62 },
        build: api => { pads = [0, 1].map(t => api.pad(cx[t], -3.6, '🧁', drop(() => put(t), 1000), { y: -1.5, color: col[t], r: 1.6 })); pads.forEach(s => s.lab.el.classList.remove('pt')); undo = api.pad(-8.4, 4, '↩️', drop(back, 1100), { color: '#ffb98a', y: 1.4 }); show(); },
        check: () => (rest ? { rest } : got[0].length === a * c || { x: got[0].length, y: got[1].length }), reset: clear, wrong: () => fill([a * c + 1, b * c - 1]),
        solve: async fast => { if (fast) return fill([a * c, b * c]); clear(); await m.nap(300); for (const t of [0, 1]) for (let i = 0; i < seat[t] * c; i++) { G.sfx('pop'); await put(t, 330); } },
        ask: () => m.say(lv === 3 ? [S.mang(T2), S.hai(a, b), T.datDeu] : [S.hai(a, b), S.phat(c), T.dat]), explain: r => m.say(r.rest ? [T.con, T.tiep] : [r.x > a * c ? T.vang : T.xanh, T.dem]), brief: () => m.say([S.moi(c), S.can(a * c, b * c)]),
        after: async () => { off(); m.carry(null); floor++; kids.forEach(v => { v.anim = 'cheer'; }); await m.say(lv === 3 ? S.vi(a + b, c) : S.moi(c)); await m.say(T.xongCho, 'khach'); } });
      m.carry(null);
    }

    // ---------- hé bí ẩn: đĩa để dành trống trơn
    share.splice(0).forEach(b => b.remove()); const crumbs = m.prop(p => times(7, i => p.ball(Math.sin(i * 2.4) * .12 * (i % 4 + 1), 0, Math.cos(i * 2.4) * .11 * (i % 4 + 1), .05, '#e2a457', { seg: 5 })), sx, 1.1, sz, { shadow: false });
    floor--; const last = floor; floor = 9; const dots = times(9, i => { const u = i / 8; return K.lit(m.prop(K.spark, sx + .3 + u * 3.4, .95 + u * u * 3.9 + Math.sin(u * 9) * .15, sz - .2 - u * 2.4, { shadow: false, s: .75 - u * .3 })); });
    await m.go({ x: bx - 7, z: bz + 6.4 }, { say: T.ve, icon: '❓' });
    await K.scene(m, { x: sx + 1, z: sz, y: 1.7, dist: 9, pitch: .3 }, async () => {
      C.pal.spot = { x: sx + 4.4, z: sz + 2.2 }; await m.walk(sx + 2.7, sz + 1.1); look(sx, sz); await m.say(T.mat); const tw = t => dots.forEach((d, i) => d.g.scale.setScalar((.75 - i * .035) * (1 + Math.sin(t * 6 - i) * .22))); C.W.ticks.add(tw); m.clean(() => C.W.ticks.delete(tw)); await m.say(T.vet);
      const w = K.fly(m, wings, sx + 3.7, 5, sz - 2.4, { s: 1.05 }), sp = K.fly(m, K.spark, sx + 3.7, 4.8, sz - 2.3, { s: .5 }); w.wob = sp.wob = .15; m.shot({ x: sx + 3, z: sz, y: 2.8, yaw: 0, dist: 11, pitch: .16 }); G.sfx('star'); await m.say(T.camOn, 'khach');
      soft(m.say(T.canh)); look(bx, bz - 4); await Promise.all([w.to(bx + 2, 8.5, bz - 5, 2600, 1), sp.to(bx + 2, 8.4, bz - 4.9, 2600, 1), m.nap(2600)]); soft(w.to(bx + 16, 13, bz - 20, 1800).then(() => w.remove())); soft(sp.to(bx + 16, 13, bz - 20, 1800).then(() => sp.remove())); await m.nap(900); C.pal.spot = null;
    });

    // ---------- kết: bàn tiệc dài, tháp bánh nhiều tầng, khách mới cùng vào bàn
    m.freeze(true); const f = W / 2 + 1; crumbs.remove(); floor = last; m.shot({ x: bx, z: bz + .6, y: 3, yaw: 0, dist: Math.max(16.5, f * 1.9), pitch: .2 }); C.pal.spot = { x: bx + 3.4, z: bz + 5 };
    for (const s of [-1, 1]) m.prop(K.pole(7.5, s < 0 ? VIO : PINK), bx + s * f, 0, bz - 1.4); K.lit(m.prop(K.string([-f, 7.6, 0], [f, 7.6, 0], 15, { kind: 'bulb', sag: .7 }), bx, 0, bz - 1.4, { shadow: false })); const lan = times(4, i => m.prop(K.lantern(K.COL[i], .8), bx + [-.42, -.24, .24, .42][i] * 2 * f, 9, bz + 2.2, { shadow: false })); lan.forEach((r, i) => soft(r.move(r.x, i % 3 ? 5.9 : 6.2, bz - 1.4, 900 + i * 150)));
    const heoIn = m.npcTo('nbakery', bx - 5.4, bz + 4.6).then(() => { heo.yaw = .25; }); soft(heoIn); const come = [K.guest(m, 'tho', bx + f + 7, bz + 3), K.guest(m, 'robot', bx + f + 9, bz + 3)]; soft(come[0].go(bx + f + .3, bz + 1.6, 1500, -.3)); soft(come[1].go(bx + f + 2.2, bz + 2.4, 1700, -.4));
    await m.walk(bx - 1.6, bz + 5.2); P.yaw = 0; const total = L1 ? 5 : 6; while (floor < total) await grow(480);
    const topY = 1.04 + total * .78; await m.prop(p => { p.cyl(0, 0, 0, .09, .6, SKY, { seg: 7 }); for (let i = 0; i < 5; i++) p.box(0, .95, 0, .24, .62, .1, YEL, { rz: i * PI * .4, flat: 1 }); p.ball(0, .95, 0, .3, '#fff27a', { seg: 9, sz: .4, flat: 1 }); }, bx, 10, bz - 3.2, { shadow: false, s: 1.15 }).move(bx, topY, bz - 3.2, 600); G.sfx('win');
    const all = [...guests, ...come]; all.forEach(g => { g.anim = 'cheer'; }); soft(m.play('cheer', 1600)); times(16, i => { const t = m.prop(p => p.box(0, 0, 0, .3, .3, .05, K.COL[i % 6], { rz: i, flat: 1 }), bx + (i - 7.5) * f / 8, 8 + (i % 4) * .8, bz + (i % 3) - .5, { shadow: false }); soft(t.move(t.x + Math.sin(i * 3), .02, t.z + 1.6, 1900 + (i % 5) * 260)); });
    await heoIn; await m.say(T.tiec); all.forEach(g => { g.anim = 'idle'; }); await tell(voi, T.no); voi.anim = 'wave'; chuot.anim = 'cheer';
  }

  // ---------- mọi câu có thể đọc
  const lines = (h, s) => {
    const o = [...story(h, s), ...end, ...Object.values(T)], vi = (k, e) => o.push(S.vi(k, e));
    for (const [n, k] of Object.values(CHIA).flat()) { const e = Math.floor(n / k); o.push(S.co(n, k), S.moi(e)); vi(k, e); if (n % k) o.push(S.thua(n % k)); }
    o.push(S.lech(1, 0)); for (const a of range(2, 11)) o.push(S.lech(a, 1));
    for (const [a, b] of NHIEU.flat()) { o.push(S.ban(a, b), S.moi(a / b)); vi(b, a / b); }
    for (const [k, c] of Object.values(COC).flat()) { o.push(S.coc(k, c)); vi(k, c); } for (const [k, c] of COC[3]) for (const r of [3, 4, 5]) o.push(S.san(k * c - r), S.thieu(k * c, k * c - r)); for (const g of range(1, 14)) o.push(S.lay(g));
    for (const n of range(2, 14)) o.push(S.khay(n)); o.push(S.thu(2), S.thu(3)); for (const n of range(2, 11)) o.push(S.ra(Math.floor(n / 2), n % 2)); for (const n of range(4, 14)) o.push(S.ra(Math.floor(n / 3), n % 3));
    for (const c of THEM) o.push(S.quy(3, c), S.cung(c)); for (const x of range(1, 7)) o.push(S.chon(x));
    for (const [t, a] of LAI) { const c = t / (a + 1); o.push(S.co(t, a), S.moi(c)); vi(a + 1, c); for (const x of [t / a, c - 1, c + 1]) if (x > 0 && x !== c) o.push(S.fit(x, x > c)); }
    for (const [a, b, c] of Object.values(CHO).flat()) { o.push(S.hai(a, b), S.phat(c), S.moi(c), S.can(a * c, b * c)); } for (const [a, b, c] of CHO[3]) { o.push(S.mang((a + b) * c)); vi(a + b, c); }
    return [...new Set(o)];
  };

  C.mission({ id: 'lehoi3', kid: 'bum', area: 'toan', skill: 'toan.chiadeu', title: 'Bàn tiệc chia đều', icon: '🍰', giver: 'nbakery', after: 'lehoi2', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Lễ hội Ngàn Đèn, chặng 4 (chặng cuối): "Đêm hội Ngàn Đèn". Ngôi sao đèn khổng lồ không chịu sáng, bé đi tìm bạn bí mật, gặp đom đóm Lập Lòe và thắp sáng cả phố
(function () {
  const C = G.CITY, K = C.LEHOI, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, { INK, GOLD, COL, cap, rnd, pick, range, soft } = K;
  Object.assign(G.learn.SKILLS, { 'toan.chiadeu': 'Chia đều' });

  // ---------- kho số
  const D = {
    gio: { 1: [6, 7, 8], 2: [[5, 2], [4, 3], [5, 1], [4, 2], [5, 3]], 3: [[4, 2, 1], [4, 1, 2], [5, 1, 1], [5, 2, 1]] },               // giờ thắp sao; [bây giờ, còn mấy giờ]; [bây giờ, treo đèn, ăn tối]
    den: { 1: [[2, 3], [2, 4], [2, 2]], 2: [[3, 3], [3, 4], [2, 5]], 3: [[3, 4, 2], [3, 3, 2], [2, 5, 1], [3, 3, 1]] },                 // [số dây, đèn mỗi dây, để dành]
    goi: { 1: [[2, 5], [3, 5], [2, 4], [3, 6]], 2: [[6, 10], [7, 10], [5, 10]], 3: [[5, 3, 12], [4, 4, 12], [6, 2, 12], [5, 4, 12]] },       // [đã có, cần]; [đã có, tới thêm, cần]
    nhom: [[[7, 5], [8, 4], [6, 6]], [[6, 2], [5, 4], [3, 5]]],                                                                                  // nhóm nhiều hơn mười, nhóm ít hơn mười
    van: { 2: [2, 3, 4], 3: [[2, 5], [3, 4], [2, 6]] },                                                                                         // bay đi mấy; [tới thêm, bay đi]
    sao: { 1: [2, 3, 4], 2: [2, 4], 3: [18, 20] },
  };
  const STEP = { 1: 1, 2: 2, 3: -2 };

  // ---------- câu nói
  const S = {
    khai: h => `Ngôi sao phải sáng lúc ${N[h]} giờ.`, nay: h => `Bây giờ là ${N[h]} giờ.`, dh: h => `Đồng hồ này chỉ ${N[h]} giờ.`, kim: h => `Kim ngắn phải chỉ số ${N[h]}.`, viKim: h => `Con biết vì kim ngắn chỉ số ${N[h]}.`,
    dem: (a, b) => `Con giữ số ${N[a]}, rồi đếm tiếp tới ${N[b]}.`, lau: (a, b) => `Treo đèn hết ${N[a]} giờ, ăn tối hết ${N[b]} giờ.`, them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`, bot: (a, b) => `${cap(N[a])} bớt ${N[b]} là ${N[a - b]}.`, viThem: (a, b) => `Con biết vì ${N[a]} thêm ${N[b]} là ${N[a + b]}.`, viBot: (a, b) => `Con biết vì ${N[a]} bớt ${N[b]} là ${N[a - b]}.`,
    den: (n, r) => `Con treo hết ${N[n]} chiếc đèn lên ${N[r]} dây.`, den3: (n, a) => `Có ${N[n]} chiếc đèn, để dành ${N[a]} chiếc.`, day: r => `Còn lại con chia đều lên ${N[r]} dây.`, treo: n => `Con đã treo ${N[n]} chiếc đèn.`, viDen: (r, k) => `Con biết vì ${N[r]} dây ${N[k]} đèn là ${N[r * k]} đèn.`,
    can: (a, n) => `Cần ${N[n]} bạn, mới có ${N[a]} bạn.`, can3: n => `Ngôi sao cần ${N[n]} bạn đom đóm.`, toi: (a, b) => `Có ${N[a]} bạn, rồi ${N[b]} bạn nữa bay tới.`, goi: g => `Con gọi thêm ${N[g]} bạn.`,
    to: t => `Nhóm nhiều hơn ${N[t]} bạn đi đèn to.`, nho: t => `Nhóm ít hơn ${N[t]} bạn đi đèn nhỏ.`, nhom: (n, t) => `Nhóm này có ${N[n]} bạn, con so với ${N[t]} nhé.`, hon: (n, t) => `${cap(N[n])} ${n > t ? 'nhiều' : 'ít'} hơn ${N[t]}.`, tinh: (a, b) => `Con tính ${N[a]} cộng ${N[b]} rồi so với mười.`, cong: (a, b) => `${cap(N[a])} cộng ${N[b]} là ${N[a + b]}, ${a + b > 10 ? 'nhiều' : 'ít'} hơn mười.`,
    dau: a => `Có ${N[a]} bạn đom đóm đậu trên sao.`, di: b => `${cap(N[b])} bạn bay đi uống sương.`, bayToi: (b, c) => `${cap(N[b])} bạn nữa tới, rồi ${N[c]} bạn bay đi.`,
    mau: n => `Cánh số ${N[n]} sáng mẫu rồi.`, chonSo: n => `Con chọn số ${N[n]}.`, truoc: n => `Cánh vừa sáng là số ${N[n]}.`, tiep: (a, b) => `Đếm ${N[a]}, rồi tới ${N[b]}.`,
  };
  const T = {
    mo1: 'Cạp cạp! Cô bật mãi mà sao chẳng sáng!', mo2: 'Cô hát cho sao nghe, sao cũng không chịu!',
    gio1: 'Con tìm đồng hồ chỉ đúng giờ ấy nhé.', gio2: 'Còn mấy giờ nữa hả con?', gio3: 'Xong là thắp sao. Lúc ấy mấy giờ?', kim: 'Con nhìn kim ngắn màu đỏ nhé.', xong: 'Con tính giờ treo đèn xong trước nhé.',
    deu: 'Dây nào cũng phải có số đèn bằng nhau.', cong: 'Mỗi lần vào dấu cộng, dây nào cũng thêm một đèn.', du: 'Thế là nhiều hơn số đèn mình có.', thieu: 'Vẫn còn đèn chưa được treo.', danh: 'Con bớt số đèn để dành trước nhé.',
    be: 'Ổ đèn của sao bé tí, không bóng nào vừa!', dom: 'Ơ, đốm sáng bí mật! Bay về Khu Cắm Trại kìa!', xe: 'Con lên xe đi theo vệt sáng nhé.', cao: 'Suỵt! Có ai trốn trong đám lá kia kìa!',
    l1: 'Ơ, các bạn đi tìm tớ thật à?', l2: 'Tớ là Lập Lòe. Đèn của tớ bé xíu.', l3: 'Tớ ngại lắm, tớ sợ chẳng ai cần.', b1: 'Đèn bé xíu mà dẫn đường giỏi thế!', b2: 'Cả phố để dành chỗ cho cậu đấy.', l4: 'Thật á? Vậy tớ sáng hết cỡ đây!', l5: 'Tớ gọi cả nhà đom đóm cùng đi nhé!',
    goi: 'Con gọi thêm cho đủ nhé.', trong: 'Con đếm chỗ trống trên bảng nhé.', nhom: 'Con cộng số bạn trong nhóm trước nhé.', bay: 'Bám chắc nhé! Cả nhà bay về Công Viên!', vit: 'Cạp! Con chở cả trời sao về à?',
    con: 'Còn lại mấy bạn hả con?', gio: 'Bây giờ có mấy bạn hả con?', bot: 'Bay đi thì mình bớt con nhé.', haiBuoc: 'Con thêm trước, rồi mới bớt nhé.',
    thap1: 'Con thắp tiếp theo thứ tự đếm nhé.', thap2: 'Mỗi cánh sau thêm hai. Con thắp tiếp nhé.', thap3: 'Mỗi cánh sau bớt hai. Con thắp tiếp nhé.',
    k1: 'Còn một ổ đèn bé tí, ai chui vừa bây giờ?', k2: 'Bé tí à? Vừa khít với tớ!', k3: 'Sáng rồi! Cả phố sáng bừng rồi!', k4: 'Lập Lòe ơi, cậu là ngôi sao của lễ hội!', k5: 'Tớ bé xíu mà làm được việc to đùng!',
  };
  const story = (h, s) => [`${h} ơi, ngôi sao đèn khổng lồ hỏng rồi!`, `${h} làm trưởng ban, ${s} làm phó ban nhé.`], end = 'Ánh sáng bé xíu cũng quý lắm con ạ.';

  // ---------- hình trên nhãn
  const bugSvg = (px, off) => `<svg viewBox="0 0 60 60" style="width:${px}px;height:${px}px;display:block">${off ? `<circle cx="30" cy="32" r="21" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/>` : `<ellipse cx="13" cy="27" rx="12" ry="7" fill="#cfeeff" stroke="${INK}" stroke-width="2.5" transform="rotate(24 13 27)"/><ellipse cx="47" cy="27" rx="12" ry="7" fill="#cfeeff" stroke="${INK}" stroke-width="2.5" transform="rotate(-24 47 27)"/><ellipse cx="30" cy="42" rx="14" ry="15" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><path d="M17 42H43M19 49H41" stroke="#ff9f2e" stroke-width="3.5"/><circle cx="30" cy="20" r="12" fill="#9a6a44" stroke="${INK}" stroke-width="3"/><circle cx="26" cy="20" r="2.4" fill="#fff"/><circle cx="34" cy="20" r="2.4" fill="#fff"/><path d="M25 9L20 2M35 9L40 2" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`}</svg>`;
  const grid = (n, px, total = n) => `<span style="display:grid;grid-template-columns:repeat(${Math.min(5, total)},auto);gap:3px">${range(1, total).map(i => bugSvg(px, i > n)).join('')}</span>`;
  const bin = (t, up) => `<span style="display:flex;align-items:center;gap:10px"><span style="font-size:58px">${t}</span><svg viewBox="0 0 60 60" style="width:58px;height:58px;display:block"><path d="${up ? 'M30 4L56 32H41V56H19V32H4Z' : 'M30 56L56 28H41V4H19V28H4Z'}" fill="${up ? '#57bf62' : '#4fb3e8'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg></span><small style="font-size:26px">${up ? 'nhiều hơn' : 'ít hơn'}</small>`;

  // ---------- ngôi sao đèn khổng lồ: 5 cánh, mặt tròn, ổ đèn bé tí ở giữa. Mọi mảnh vẽ quanh tâm sao
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const wing = () => mem('wing', t => { const s = new t.Shape(); s.moveTo(0, .3); s.lineTo(1.12, 1.55); s.lineTo(.42, 3.2); s.quadraticCurveTo(0, 4.1, -.42, 3.2); s.lineTo(-1.12, 1.55); s.lineTo(0, .3); return new t.ExtrudeGeometry(s, { depth: .4, bevelEnabled: true, bevelSize: .14, bevelThickness: .2, bevelSegments: 2, curveSegments: 5 }); });
  const wingAt = (i, r) => [sin(i * PI * .4) * r, cos(i * PI * .4) * r];
  const drawWing = (i, on) => p => {
    const a = -i * PI * .4; p.raw(wing(), 0, 0, -.3, 1.1, 1.06, .8, on ? '#ff8a3f' : '#6d678e', { rz: a, flat: 1 }); p.raw(wing(), 0, 0, 0, 1, 1, 1, on ? '#ffb52e' : '#9690b2', { rz: a, top: on ? '#fff48f' : '#bdb8d2', flat: on ? 1 : 0 });
    for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const x = s * (1.02 - j * .27), y = 1.7 + j * .66, b = i * PI * .4; p.ball(x * cos(b) + y * sin(b), y * cos(b) - x * sin(b), .66, .13, on ? (j % 2 ? '#ffffff' : COL[(i + j) % 6]) : '#7f7a9c', { seg: 7, flat: 1 }); }
  };
  const drawFace = on => q0 => q0.at(0, 0, .2, 0, p => {
    const skin = on ? '#ffe45c' : '#aaa5c2', line = on ? '#8a4a1c' : '#4d4768'; p.cyl(0, 0, .3, 1.98, .3, on ? '#ff9f43' : '#7c769b', { rx: PI / 2, seg: 30, flat: 1 }); p.cyl(0, 0, .45, 1.82, .34, skin, { rx: PI / 2, seg: 30, r2: 1.7, flat: 1 });
    p.ring(0, 0, .82, .56, .12, on ? '#ff8a3f' : '#7c769b', { seg: 22 }); p.cyl(0, 0, .74, .5, .08, on ? '#fff6c0' : '#2f2a48', { rx: PI / 2, seg: 18, flat: 1 });
    for (const s of [-1, 1]) {
      if (on) { p.ball(s * .78, .72, .8, .25, INK, { seg: 12, sy: 1.25, sz: .4 }); p.ball(s * .78 + .08, .86, .9, .09, '#ffffff', { seg: 7 }); p.ball(s * 1.22, -.02, .78, .25, '#ff9f8f', { seg: 9, sy: .7, sz: .3, flat: 1 }); }
      else { p.ball(s * .78, .64, .8, .2, INK, { seg: 10, sz: .4 }); p.box(s * .78, .84, .84, .56, .1, .1, line, { rz: -s * .38 }); }
    }
    if (on) { p.ball(0, -.98, .76, .42, '#a8434f', { seg: 14, sy: .75, sz: .3 }); p.ball(0, -1.16, .84, .25, '#ff8f9c', { seg: 10, sy: .6, sz: .3 }); p.box(0, -.86, .72, 1, .2, .25, skin, { flat: 1 }); }
    for (let i = 0; i < 9; i++) { const u = (i - 4) / 4, y = on ? -.86 + u * u * .28 : -1.02 - u * u * .22; p.ball(u * (on ? .72 : .5), y, .84, .075, line, { seg: 6 }); }
    if (!on) p.ball(1.02, .28, .84, .13, '#8fd3ff', { seg: 8, sy: 1.5, sz: .5 });                                                  // giọt nước mắt
  });
  const drawFrame = p => {
    for (const s of [-1, 1]) { p.cyl(s * 5.7, 0, 0, .62, .4, INK, { seg: 14 }); p.cyl(s * 5.7, .3, 0, .24, 12, '#8a63d2', { seg: 10 }); for (let i = 0; i < 9; i++) p.cyl(s * 5.7, .7 + i * 1.3, 0, .26, .4, '#fff6e2', { seg: 10 }); p.ball(s * 5.7, 12.6, 0, .42, GOLD, { seg: 12 }); p.box(s * 1.9, 11, -.1, .06, 1.3, .06, '#fff6e2', { rz: -s * .22 }); }
    p.cyl(-5.7, 12, 0, .2, 11.4, '#8a63d2', { rz: -PI / 2, seg: 10 }); for (let i = 0; i < 12; i++) p.ball(-4.95 + i * .9, 11.68, .1, .17, COL[i % 6], { seg: 8, flat: 1 });
  };
  const rays = p => { for (let i = 0; i < 20; i++) p.raw(mem('ray', t => { const g = new t.BufferGeometry(); g.setAttribute('position', new t.Float32BufferAttribute([0, 0, 0, .75, 10, 0, -.75, 10, 0], 3)); g.setAttribute('normal', new t.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; }), 0, 0, 0, i % 2 ? .8 : 1, i % 2 ? .75 : 1, 1, i % 2 ? '#ffe36b' : '#fff6c0', { rz: i * PI / 10, flat: 1 }); };

  // ---------- hình khác
  const HAT = ['#ff6b6b', '#4fb3e8', '#57bf62', '#b48cff', '#ff8fc7'];
  const bug = (i = 0, s = 1) => p => p.at(0, 0, 0, 0, q => {                                                                      // đom đóm nhỏ, mỗi bạn một màu mũ
    q.ball(0, .34, 0, .34, '#fff27a', { seg: 10, flat: 1 }); q.ring(0, .3, 0, .33, .035, '#ffb52e', { rx: PI / 2, seg: 12 }); q.ball(0, .84, .06, .28, '#9a6a44', { seg: 10 }); q.ball(0, .97, .02, .29, HAT[i % 5], { seg: 10, sy: .6 }); q.ball(0, 1.17, .02, .08, '#ffffff', { seg: 6 });
    for (const k of [-1, 1]) { q.ball(k * .11, .85, .31, .06, '#ffffff', { seg: 6 }); q.ball(k * .11, .85, .355, .035, INK, { seg: 5 }); q.ball(k * .38, .62, -.12, .3, '#d8f1ff', { seg: 8, sy: .5, sz: .25, rz: k * .5 }); }
  }, s);
  const airship = (c, s = 1) => p => p.at(0, 0, 0, 0, q => {                                                                      // đèn lồng bay có giỏ chở đom đóm
    q.cyl(0, .1, 0, .62, .62, '#c98a4b', { r2: .8, seg: 12 }); q.cyl(0, .66, 0, .86, .14, '#8a5a34', { seg: 12 }); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.box(a * .52, .7, b * .52, .06, 1.1, .06, '#fff6e2'); q.cyl(0, 1.7, 0, .5, .2, GOLD, { seg: 12 });
    q.ball(0, 2.95, 0, 1.3, c, { seg: 16, sy: .94, flat: 1 }); for (const y of [2.4, 2.95, 3.5]) q.ring(0, y, 0, y === 2.95 ? 1.32 : 1.16, .05, '#fff0b8', { rx: PI / 2, seg: 20 }); for (let i = 0; i < 6; i++) q.ball(sin(i * PI / 3) * 1.24, 2.95, cos(i * PI / 3) * 1.24, .16, '#fff27a', { seg: 7, flat: 1 }); q.cyl(0, 4.1, 0, .5, .2, GOLD, { seg: 12 });
  }, s);
  const clockPost = (h, w) => p => { p.cyl(0, 0, 0, .7, .35, INK, { seg: 14 }); p.cyl(0, .3, 0, .2, 2.4, '#8a63d2', { seg: 8 }); p.cyl(0, 3.6, -.14, 1.5, .3, '#ff8fc7', { rx: PI / 2, seg: 26 }); p.sign(0, 2.25, .22, K.clock(h), { w: 2.7, h: 2.7 }); p.sign(0, 1.2, .3, w, { w: 2.6, h: .72, bg: '#ff5f6d', fg: '#ffffff', frame: '#fffaf0' }); p.ball(0, 5.2, -.1, .24, GOLD, { seg: 9 }); };
  const leaves = p => { for (const [x, y, z, r, c] of [[-1.5, .5, .1, .85, '#3f9a4a'], [1.5, .5, .1, .85, '#3f9a4a'], [0, .5, .35, .92, '#57b84a'], [-.8, .75, 0, .75, '#4aa84e'], [.8, .75, 0, .75, '#4aa84e'], [-2.1, .3, .4, .5, '#6cc95a'], [2.1, .3, .4, .5, '#6cc95a']]) p.ball(x, y, z, r, c, { seg: 11, top: '#93dc6b' }); for (let i = 0; i < 11; i++) p.ball((i - 5) * .4, 1 + (i % 3) * .2, .7 - Math.abs(i - 5) * .06, .3, i % 2 ? '#7fd06a' : '#5bbf50', { seg: 7, sy: .35, rz: i * .9, rx: .6 }); for (const [x, y, c] of [[-1.2, .8, '#ff9ec4'], [1.35, .65, '#ffffff'], [.35, .45, '#ffd23f']]) p.ball(x, y, 1.05, .16, c, { seg: 7 }); };
  const rope = (n, c) => p => { const w = n * 1.9 + .6; p.cyl(-w / 2, .42, 0, .06, w, '#fff6e2', { rz: -PI / 2, seg: 6 }); for (const s of [-1, 1]) { p.cyl(s * w / 2, 0, 0, .16, .95, c, { seg: 8 }); p.ball(s * w / 2, 1, 0, .22, GOLD, { seg: 8 }); } };
  const sky = p => { p.ball(17, 24, 0, 2.5, '#fff3b0', { seg: 20, flat: 1 }); for (const [x, y, r] of [[16.2, 24.6, .45], [17.8, 23.4, .6], [17.9, 25, .3]]) p.ball(x, y, 2.3, r, '#f2dd8c', { seg: 8, sz: .3, flat: 1 }); for (let i = 0; i < 34; i++) { const x = (i * 37 % 83) - 41, y = 15 + (i * 29 % 17), s = .28 + (i % 4) * .09; if (Math.hypot(x - 17, y - 24) < 4) continue; for (const a of [0, PI / 2]) p.raw(mem('star', t => new t.OctahedronGeometry(1, 0)), x, y, 0, s * .32, s, s * .2, i % 5 ? '#ffffff' : '#ffe99a', { rz: a, flat: 1 }); } };
  const sash = p => { p.box(0, .72, .53, .2, 1.02, .1, '#ff5f8f', { rz: .72, rx: -.08, flat: 1 }); p.ball(.02, .7, .68, .2, GOLD, { seg: 10, sz: .3, flat: 1 }); for (let i = 0; i < 5; i++) p.cone(.02 + sin(i * PI * .4) * .14, .7 + cos(i * PI * .4) * .14, .7, .1, .2, GOLD, { seg: 4, rz: -i * PI * .4, flat: 1 }); };

  async function steps(m, lv) {
    const B = C.blocks.park, X = B.x, Z = B.z, A = C.blocks.camp, AX = A.x, AZ = A.z, P = C.player, W = C.W, L1 = lv === 1, SY = 7.2, SZ = Z - 1.5;
    const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, shine = () => W.pads.forEach(s => s.off || K.lit(s.pad)), lap = l => m.say(l, 'laploe');
    m.clean(() => { const f = () => { W.ticks.delete(f); C.sky({}); }; W.ticks.add(f); });                                                 // thoát đúng lúc trời đang tối dần: nhịp cuối của K.night còn tô tối thêm một lần, nên khung sau trả lại trời sáng
    const vit = m.npc('npark'), moved = [], seat = (id, x, z) => { const n = C.who(id); if (!n) return null; moved.push([n, n.x, n.z, n.walk]); n.walk = null; n.x = x; n.z = z; return n; }; m.clean(() => moved.reverse().forEach(([n, x, z, w]) => { n.x = x; n.z = z; n.walk = w; n.yaw = n.home.yaw; }));
    m.clean(() => ['npark', 'ncamp'].map(C.who).forEach(n => { if (n) { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; } }));              // xong việc hoặc thoát giữa chừng thì ai về chỗ nấy

    // ---------- ngôi sao treo trên khung
    const piece = (f, o = {}) => m.prop(f, X, SY, SZ, { shadow: false, ...o }), STAR = []; m.prop(drawFrame, X, 0, SZ, { shadow: false });
    const wOff = range(0, 4).map(i => piece(drawWing(i, false))), wOn = range(0, 4).map(i => K.lit(piece(drawWing(i, true)))), fOff = piece(drawFace(false)), fOn = K.lit(piece(drawFace(true))); STAR.push(...wOff, ...wOn, fOff, fOn); [...wOn, fOn].forEach(o => { o.g.visible = false; });
    let sway = .035; tick(t => { for (const o of STAR) o.g.rotation.z = sin(t * .9) * sway; }); const pop = o => m.tween(520, u => { o.g.scale.setScalar(1 + sin(u * PI) * .16); });
    const light = async i => { wOff[i].g.visible = false; wOn[i].g.visible = true; G.sfx('star'); await pop(wOn[i]); };

    // ---------- đàn đom đóm: mỗi bạn tự bay về chỗ goal(i, n, t)
    const flock = []; let goal = () => [X, 9, Z], rate = 3.2; tick((t, dt) => { const k = 1 - Math.exp(-dt * rate); flock.forEach((b, i) => { const g = goal(i, flock.length, t), p = b.g.position; p.x += (g[0] - p.x) * k; p.y += (g[1] + sin(t * 3 + i * 1.7) * .16 - p.y) * k; p.z += (g[2] - p.z) * k; }); });
    const join = (n, x, y, z) => { for (let i = 0; i < n; i++) { const a = i * 2.4; flock.push(K.lit(m.prop(bug(flock.length, .8), x + sin(a) * 4, y + 2 + (i % 3), z + cos(a) * 3, { shadow: false }))); } };
    let ll = null; const chat = async (l, who) => { const off = who ? tick(t => who.g.scale.setScalar(1 + Math.abs(sin(t * 9)) * .05)) : null; try { await lap(l); } finally { if (off) { off(); who.g.scale.setScalar(1); } } };

    // ---------- MỞ: chiều muộn, sao xám buồn
    soft(K.night(m, 1800, .35)); soft(m.npcTo('npark', X - 3.4, Z + 2.2, 7));
    await K.scene(m, { x: X, z: Z + .5, y: 5, dist: 17, pitch: .16 }, async () => { C.pal.spot = { x: X + 4.4, z: Z + 2.6 }; soft(m.walk(X + 2.2, Z + 2.4)); await m.nap(900); soft(m.tween(900, u => { sway = .035 + sin(u * PI) * .2; })); await m.say(T.mo1); await m.say(T.mo2); });
    soft(m.npcTo('npark', X - 13.4, Z + 3.4, 7));

    // 1. GIỜ THẮP SAO
    {
      const q = pick(D.gio[lv]), h = L1 ? q : lv === 2 ? q[0] + q[1] : q[0] + q[1] + q[2], a = q[0], post = L1 ? null : m.prop(clockPost(a, 'BÂY GIỜ'), X - 10.9, 0, Z + 6.2), k = q[1], face = t => ({ ok: t === h, t, html: K.clock(t, 150) });
      if (L1) await m.choose({ key: `khai-${h}`, label: `Đồng hồ nào chỉ ${h} giờ`, skill: 'toan.gio', options: [h, ...G.shuffle([3, 9, 10, 11]).slice(0, 2)].map(face), ask: () => { shine(); return m.say([S.khai(h), T.gio1]); }, explain: o => [S.dh(o.t), T.kim], brief: o => [S.dh(o.t), S.kim(h)], after: () => m.say(S.viKim(h)) });
      else if (lv === 2) await m.choose({ key: `con-${a}-${k}`, label: `Bây giờ ${a} giờ, thắp sao ${h} giờ, còn mấy giờ`, skill: 'toan.gio', options: G.shuffle([1, 2, 3, 4].filter(v => v !== k)).slice(0, 2).concat(k).map(v => ({ ok: v === k, v, html: `${v}<small>giờ nữa</small>` })), ask: () => { shine(); return m.say([S.nay(a), S.khai(h), T.gio2]); }, explain: o => [S.chonSo(o.v), S.dem(a, h)], brief: () => S.viThem(a, k), after: () => m.say(S.viThem(a, k)) });
      else await m.choose({ key: `haiviec-${q.join('-')}`, label: `${a} giờ, treo đèn ${k} giờ, ăn tối ${q[2]} giờ, thắp sao lúc nào`, skill: 'toan.gio', options: [h, h - q[2], h + 1].map(face), ask: () => { shine(); return m.say([S.nay(a), S.lau(k, q[2]), T.gio3]); }, explain: o => [S.dh(o.t), T.xong], brief: () => [S.them(a, k), S.viThem(a + k, q[2])], after: () => m.say(S.viThem(a + k, q[2])) });
      if (post) post.remove(); G.sfx('pop'); m.prop(clockPost(h, 'THẮP SAO'), X - 8.6, 0, Z - .3);
    }

    // 2. CHIA ĐỀU ĐÈN LỒNG LÊN CÁC DÂY: mỗi lần vào dấu cộng, dây nào cũng thêm một chiếc
    {
      const [r, k, keep = 0] = pick(D.den[lv]), n = r * k, all = n + keep, gap = 2.5, z0 = -4.7, lamps = [], MAX = 5; let cur = 1, no = 0;
      const pos = (i, j) => [X + (j - (MAX - 1) / 2) * 1.9, 0, Z + 8 + z0 + i * gap], ropes = range(0, r - 1).map(i => m.prop(rope(MAX, COL[i]), X, 0, Z + 8 + z0 + i * gap, { shadow: false }));
      for (let i = 0; i < r; i++) lamps.push(range(0, MAX - 1).map(j => { const [x, y, z] = pos(i, j), o = K.lit(m.prop(K.lantern(COL[i], .95), x, y, z, { shadow: false })); o.g.visible = j < 1; return o; }));
      const set = async (v, ms = 420) => { v = Math.max(1, Math.min(MAX, v)); if (v === cur) return; const me = ++no, up = v > cur; cur = v; lamps.forEach(l => l.forEach((o, j) => { o.g.visible = j < v; o.g.scale.setScalar(1); o.g.position.y = .14; })); if (up) await m.tween(ms, u => { if (me === no) lamps.forEach(l => { l[v - 1].g.scale.setScalar(.3 + u * .7); l[v - 1].g.position.y = .14 + (1 - u) * 2.4; }); }); };
      range(1, keep).forEach(i => m.prop(K.lantern('#c9b2ff', .95), X - 14.4 + i * 1.5, 0, Z + 13.6 + (i % 2) * .9)); const tag = m.label(`<div class="CT-c item" style="font-size:${L1 ? 34 : 48}px">${L1 ? `<span style="display:grid;grid-template-columns:repeat(4,auto);gap:4px">${'<span>🏮</span>'.repeat(all)}</span>` : `🏮 ${all}${keep ? `<span style="font-size:36px">🎁 ${keep}</span>` : ''}`}</div>`, { x: X, y: 1.5, z: Z + .8 }, { far: 300, ref: 24, max: 1 });
      await m.make({ key: `chia-${all}-${keep}-${r}`, label: keep ? `${all} đèn, để dành ${keep}, chia đều ${r} dây` : `Chia ${all} đèn cho ${r} dây`, skill: 'toan.chiadeu', shot: { y: 2, dist: 24, pitch: .62, z: -.6 },
        build: a => { a.pad(-9.4, 1, '➖', () => set(cur - 1), { color: '#ffb98a', y: 2 }); a.pad(9.4, -1.6, '➕', () => set(cur + 1), { color: '#8fd3ff', y: 2 }); shine(); }, check: () => cur === k || { t: cur * r }, reset: () => { soft(set(1, 200)); }, wrong: () => { soft(set(k < MAX ? k + 1 : k - 1, 60)); },
        solve: async fast => { while (cur !== k) { await set(cur + Math.sign(k - cur), fast ? 40 : 600); if (!fast) await m.nap(300); } }, ask: g => m.say(keep ? [S.den3(all, keep), S.day(r), T.cong] : [S.den(n, r), ...(g ? [] : [T.deu]), T.cong]),
        explain: o => [S.treo(o.t), keep ? T.danh : o.t > n ? T.du : T.thieu], brief: () => [...(keep ? [S.bot(all, keep)] : []), S.viDen(r, k)], after: () => m.say(S.viDen(r, k)) });
      tag.remove(); ropes.forEach(o => o.remove());
      // đèn bay lên, treo thành hai dây dài hai bên ngôi sao
      const ends = s => [[X + s * 5.7, 12, SZ], [X + s * 12.6, 6.9, Z + 8.6]], at = (s, u) => { const [a, b] = ends(s); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sin(u * PI) * .9, a[2] + (b[2] - a[2]) * u]; };
      for (const s of [-1, 1]) { const [a, b] = ends(s), [cx, cz] = [b[0], b[2]]; m.prop(K.pole(6.6), cx, 0, cz); m.prop(K.string(a.map((v, i) => v - [X, 0, Z][i]), b.map((v, i) => v - [X, 0, Z][i]), 0), X, 0, Z, { shadow: false }); }
      soft(K.night(m, 1800, .55)); K.lit(m.prop(sky, X, 0, Z - 32, { shadow: false }));
      await K.scene(m, { x: X, z: Z + 1.5, y: 5.4, dist: 25, pitch: .2 }, async () => {
        const on = lamps.flatMap(l => l.slice(0, k)); lamps.flat().forEach(o => on.includes(o) || o.remove()); const c = Math.ceil(on.length / 2); soft(m.npcTo('npark', X - 4.2, Z + 2.6, 7));
        await Promise.all(on.map((o, i) => { const s = i % 2 ? 1 : -1, [x, y, z] = at(s, ((i >> 1) + .6) / (c + .2)); return m.tween(200 + i * 70, () => { }).then(() => o.move(x, y - 1.05, z, 1300, 2)); })); G.sfx('correct'); await m.nap(500);
        m.shot({ x: X, z: Z, y: 6.4, yaw: 0, dist: 14.5, pitch: .1 }); await m.say(T.be);
        // đốm sáng bí mật bay ngang ngôi sao rồi vụt đi về phía Khu Cắm Trại
        const sp = K.fly(m, K.spark, X - 9, 8, Z + 3, { s: 1.5 }); sp.blink = true; soft((async () => { await sp.to(X + 2.8, 6, Z + 3.4, 1300); await sp.to(X + 3.4, 7.4, Z + 3, 900, .6); await sp.to(X + 26, 12, Z - 16, 1600); sp.remove(); })()); await m.say(T.dom); await m.nap(700);
      });
    }

    // ---------- LÁI XE theo vệt đốm sáng tới Khu Cắm Trại
    const way = [[X + 24, Z + 12], [X + 24, 24], [24, 24], [24, -72], [AX - 4, -72]], runway = (a, b) => K.lit(m.prop(p => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 6), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L; for (let i = 1; i < n; i++) for (const s of [-1, 1]) { const u = i / n * L, x = dx * u - dz * s * 4.6, z = dz * u + dx * s * 4.6, y = 1.1 + (i % 2) * .5; p.ball(x, y, z, .26, '#fff27a', { seg: 7, flat: 1 }); for (const q of [0, PI / 2]) p.box(x, y - .05, z, 1.05, .09, .06, '#ffe36b', { rz: q + .4, flat: 1 }); } }, a[0], 0, a[1], { shadow: false }));
    const glow = way.slice(1).map((b, i) => runway(way[i], b)); soft(m.npcTo('npark', X - 13.4, Z + 3.4, 7)); soft(K.night(m, 2500, .82));
    const sp2 = K.fly(m, K.spark, X + 24, 3, Z - 4, { s: 1.6 }); let leg = 0; const lead = tick((t, dt) => { const a = way[leg]; if (!a) return; const d = Math.hypot(P.x - sp2.pos.x, P.z - sp2.pos.z); if (d > 20) return; const ex = a[0] - sp2.pos.x, ez = a[1] - sp2.pos.z, l = Math.hypot(ex, ez); if (l < 1.5) { leg++; return; } sp2.pos.x += ex / l * Math.min(l, 24 * dt); sp2.pos.z += ez / l * Math.min(l, 24 * dt); }); leg = 1;
    await m.ride('buggy', { at: { x: X + 21, z: Z + 9 }, say: T.xe }); await m.rings([{ x: X + 24, z: 34 }]); await m.rings([{ x: 0, z: 24 }], { ry: PI / 2 }); await m.rings([{ x: 24, z: -12 }, { x: 24, z: -52 }]); await m.go({ x: AX - 5, z: -72 }, { icon: '🏕️', r: 4 });
    const jeep = P.car; m.unride(); C.refresh(); lead(); sp2.remove(); glow.forEach(o => o.remove()); K.lit(m.prop(sky, AX, 0, AZ - 30, { shadow: false }));

    // ---------- GẶP LẬP LÒE trong đám lá
    const LX = AX - 3.4, LZ = AZ + .2, bush = m.prop(leaves, LX, 0, LZ, { sr: 2.2 }), shy = m.prop(K.firefly(false), LX, 0, LZ - 1.05, { shadow: false }), peep = tick(t => { shy.g.position.y = .14 + Math.max(-.75, sin(t * 1.4) * .5 - .25); });
    soft(m.npcTo('ncamp', AX + 6.4, AZ + 4.6, 7)); await m.go({ x: AX, z: AZ + 6 }, { icon: '🏕️' });
    soft(m.walk(LX + 3.4, LZ + 4.2)); await K.scene(m, { x: AX + 1, z: AZ + 2, y: 2.2, dist: 13.5, pitch: .26 }, async () => {
      C.pal.spot = { x: LX + 5.2, z: LZ + 4.8 }; soft(m.walk(LX + 3.2, LZ + 3.9)); await m.nap(700); await m.say(T.cao, 'ncamp'); m.shot({ x: LX, z: LZ, y: 1.5, yaw: 0, dist: 7.2, pitch: .16 }); await m.nap(900); await chat(T.l1); peep(); G.sfx('pop'); shy.y0 = shy.g.position.y;
      await shy.move(LX, 0, LZ + 2.5, 800, 2); m.shot({ x: LX + .5, z: LZ + 2.4, y: 1.35, yaw: .12, dist: 6, pitch: .12 }); await m.nap(500); await chat(T.l2, shy); await chat(T.l3, shy); m.shot({ x: LX + 1.6, z: LZ + 3, y: 1.6, yaw: -.35, dist: 8, pitch: .16 }); await lap(T.b1); await lap(T.b2);
      m.shot({ x: LX, z: LZ + 2.4, y: 1.45, yaw: 0, dist: 6, pitch: .12 }); await m.nap(500); G.sfx('star'); ll = K.fly(m, K.firefly(true), LX, .14, LZ + 2.5, { wob: 0 }); shy.remove(); const halo = K.lit(m.prop(rays, LX, .8, LZ + 1.7, { shadow: false, s: .3 })); soft(m.tween(1500, u => { ll.g.scale.setScalar(1 + sin(u * PI) * .22); halo.g.scale.setScalar(.05 + u * .3); halo.g.rotation.z = u * .7; }).then(() => halo.remove()));
      await chat(T.l4, null); G.burst(innerWidth / 2, innerHeight * .4); ll.wob = .12; soft(ll.to(LX, 1.6, LZ + 2.2, 900, .5)); await chat(T.l5, null); m.shot({ x: AX, z: AZ + 5, y: 2, yaw: 0, dist: 15, pitch: .62 }); await m.nap(800);          // máy quay lên cao trước rồi mới lùi, khỏi chui qua mái nhà phía nam
    }); soft(m.npcTo('ncamp', AX + 13.4, AZ + 3.4, 7)); bush.remove(); soft(ll.to(AX, 4.6, AZ - .6, 1400));

    // 3. GỌI ĐOM ĐÓM cho đủ số
    let total;
    {
      const q = pick(D.goi[lv]), a = q[0], b = lv === 3 ? q[1] : 0, n = q[q.length - 1], need = n - a - b; total = n; join(a + b, AX, 4, AZ); goal = (i, c, t) => { const w = Math.ceil(c / 2), row = i < w ? 0 : 1, m2 = row ? c - w : w, j = row ? i - w : i; return [AX + (j - (m2 - 1) / 2) * 1.5, 3.1 - row * 1.35, AZ + .9 + row * .3]; };
      const tag = m.label(`<div class="CT-c item">${L1 ? grid(a, 44, n) : `<span style="display:flex;align-items:center;gap:8px;font-size:52px">${bugSvg(54)}${lv === 2 ? a : `${a}<span style="font-size:36px">+</span>${b}`}<span style="font-size:34px">➜</span>${n}</span>`}</div>`, { x: AX - 8.4, y: 3.6, z: AZ + 1.4 }, { far: 300, ref: 24, max: 1 });
      await m.count({ key: `goi-${q.join('-')}`, label: lv === 3 ? `${a} + ${b} + mấy = ${n}` : `${a} + mấy = ${n}`, skill: lv === 3 ? 'toan.loivan' : 'so.tach', at: 'camp', n: need, spread: need + 2, item: { icon: bugSvg(34), build: p => bug(rnd(5), 1.05)(p) }, ask: g => { shine(); return m.say([...(lv === 3 ? [S.can3(n), S.toi(a, b)] : [S.can(a, n)]), ...(g ? [] : [T.goi])]); },
        explain: g => [S.goi(g), L1 ? T.trong : lv === 2 ? S.dem(a, n) : S.them(a, b)], brief: () => S.viThem(a + b, need), after: () => { join(need, P.x, 2, P.z); return m.say(S.viThem(a + b, need)); } }); tag.remove();
    }

    // 4. XẾP CÁC NHÓM LÊN ĐÈN BAY: nhiều hơn hay ít hơn
    const ships = []; const orbit = (cx, cy, cz, r) => (i, c, t) => [cx + sin(i * 2 * PI / c + t * .7) * r, cy + sin(i * 2.1 + t) * .5, cz + cos(i * 2 * PI / c + t * .7) * r * .45]; goal = orbit(AX, 6.2, AZ - 1, 5);
    {
      const t = L1 ? 5 : 10, mk = v => (lv === 3 ? { v: v[0] + v[1], e: v, html: `<span style="font-size:52px;display:flex;align-items:center;gap:8px">${bugSvg(48)}${v[0]} + ${v[1]}</span>` } : { v, html: L1 ? grid(v, 42) : `<span style="font-size:58px;display:flex;align-items:center;gap:8px">${bugSvg(52)}${v}</span>` });
      const hi = lv === 3 ? D.nhom[0] : L1 ? [6, 7, 8] : [11, 12, 13], lo = lv === 3 ? D.nhom[1] : L1 ? [2, 3, 4] : [7, 8, 9], nh = 1 + rnd(2), its = [...G.shuffle(hi).slice(0, nh), ...G.shuffle(lo).slice(0, 3 - nh)].map(v => { const o = mk(v); return { ...o, bin: o.v > t ? 'to' : 'nho' }; });
      await m.sort({ key: `nhom-${lv}-${its.map(o => o.v).sort((x, y) => x - y).join('-')}`, label: `Nhóm nhiều hơn hay ít hơn ${t}`, skill: 'so.sosanh', at: 'camp', gap: 9.5, shot: { x: AX, z: AZ + 7.6, y: 2.8, dist: 20, pitch: .44 }, bins: [{ id: 'to', y: 5.6, html: bin(t, true), build: p => p.at(0, 0, -2.4, 0, airship('#ff8f3f', 1.12)) }, { id: 'nho', y: 4.5, html: bin(t, false), build: p => p.at(0, 0, -2.1, 0, airship('#6cc4f5', .74)) }], items: its,
        ask: g => { shine(); return m.say([S.to(t), S.nho(t), ...(lv === 3 && !g ? [T.nhom] : [])]); }, explain: it => (lv === 3 ? S.tinh(...it.e) : S.nhom(it.v, t)), brief: it => (lv === 3 ? S.cong(...it.e) : S.hon(it.v, t)) });
      ships.push(K.lit(m.prop(airship('#ff8f3f', 1.12), AX - 6, 0, AZ + 2, { shadow: false })), K.lit(m.prop(airship('#6cc4f5', .8), AX + 6, 0, AZ + 2.4, { shadow: false })));
    }

    // ---------- BAY VỀ: đàn đom đóm nhấc cả xe bay qua thành phố đêm
    {
      const from = { x: jeep.x, z: jeep.z }, to = { x: X + 7, z: Z + 21.5 }, H = { y: 0 }, heroG = C.hero && C.hero.a, seatY = tick(() => { if (!P.car) return; P.car.g.position.y += H.y; if (heroG) heroG.root.position.y += H.y; if (C.pal.a) C.pal.a.root.position.y += H.y; });
      m.freeze(true); C.noCar = false; C.noLeave = true; C.enter(jeep); P.yaw = PI; const cam = { x: from.x, z: from.z, y: 3, yaw: -.55, dist: 15, pitch: .22 }; m.shot(cam); rate = 11; const swing = tick(t => { P.yaw = Math.atan2(to.x - from.x, to.z - from.z) + sin(t * 1.3) * .08; });
      goal = (i, c, t) => { const a = i * 2 * PI / c + t * .5; return [P.x + sin(a) * 3.1, H.y + 4.6 + (i % 2) * .7, P.z + cos(a) * 2.6]; }; ll.wob = .1; const old = { x: from.x, y: 0, z: from.z, vx: 0, vy: 0, vz: 0 }; const follow = tick((t, dt) => { const f = 1 - Math.exp(-dt * 8); for (const [k, v] of [['x', P.x], ['y', H.y], ['z', P.z]]) { old['v' + k] += ((v - old[k]) / Math.max(dt, .001) - old['v' + k]) * f; old[k] = v; } ll.pos.x = P.x + sin(P.yaw) * 2; ll.pos.z = P.z + cos(P.yaw) * 2; ll.pos.y = H.y + 1.5; ships.forEach((o, i) => { const s = i ? 1 : -1, g = o.g.position; g.x = P.x + s * 7; g.z = P.z - 4.5 + i * 2; g.y = H.y + .4 + sin(t * 1.6 + i) * .4; }); cam.x = P.x + old.vx * .22; cam.z = P.z + old.vz * .22; cam.y = 3 + H.y + old.vy * .3; });
      soft(K.night(m, 3000, 1)); const talk = lap(T.bay); soft(talk); await m.tween(1800, u => { H.y = u * 9; }); await Promise.all([talk, m.tween(8200, u => { if (!P.car) return; P.x = from.x + (to.x - from.x) * u; P.z = from.z + (to.z - from.z) * u; H.y = 9 + sin(u * PI) * 9; cam.yaw = -.55 * (1 - u); })]); await m.tween(1800, u => { H.y = 9 * (1 - u); }); G.sfx('pop');
      swing(); seatY(); follow(); m.unride(); rate = 3.2; m.shot(null); while (P.frozen) m.freeze(false);
    }
    const [big, small] = ships; tick(t => { [big, small].forEach((o, i) => { const g = o.g.position, k = .12; g.x += (X + (i ? 12.4 : -12.2) - g.x) * k; g.y += (9.6 - i * .8 + sin(t * 1.2 + i * 2) * .3 - g.y) * k; g.z += (Z - 5 - g.z) * k; }); });
    let away = 0; const tips = (i, c, t) => { const w = i % 5, j = Math.floor(i / 5), a = w * PI * .4 + (j % 2 ? 1 : -1) * (j ? .16 : 0), r = 4.75 + Math.floor(j / 2) * .8; if (i < away) return [X + 19 + i, 13 + i, Z + 4]; return [X + sin(a) * r, SY - .45 + cos(a) * r, SZ + .9]; }; goal = tips; ll.wob = .22; soft(ll.to(X + 4.4, 3.2, Z + 1.6, 1500));
    soft(m.npcTo('npark', X - 4.6, Z + 2.2, 7)); await K.scene(m, { x: X, z: Z + 2, y: 5.4, dist: 23, pitch: .18 }, async () => { C.pal.spot = { x: X + 5, z: Z + 5.2 }; soft(m.walk(X + 2.8, Z + 4.8)); await m.nap(900); await m.say(T.vit); }); soft(m.npcTo('npark', X - 13.4, Z + 3.4, 7));

    // 5. (mức 2, 3) TOÁN CÓ LỜI: đàn đom đóm đậu trên sao, bạn bay đi, bạn bay tới
    const seeStar = { z: Z + 5.4, y: 4.4, dist: 25, pitch: .34 };
    if (!L1) {
      const q = pick(D.van[lv]), b = lv === 3 ? q[0] : 0, c = lv === 3 ? q[1] : q, a = total, r = a + b - c, bad = lv === 3 ? [a + b, r + 1] : [r + 1, r - 1];
      await m.choose({ key: `van-${a}-${b}-${c}`, label: lv === 3 ? `${a} + ${b} − ${c}` : `${a} − ${c}`, skill: 'toan.loivan', shot: { x: X, ...seeStar }, options: [r, ...bad].map(v => ({ ok: v === r, v, html: `<span style="display:flex;align-items:center;gap:8px">${v}${bugSvg(58)}</span>` })), ask: () => { shine(); return m.say(lv === 3 ? [S.dau(a), S.bayToi(b, c), T.gio] : [S.dau(a), S.di(c), T.con]); },
        explain: o => [S.chonSo(o.v), lv === 3 ? T.haiBuoc : T.bot], brief: () => (lv === 3 ? [S.them(a, b), S.viBot(a + b, c)] : S.viBot(a, c)), after: async () => { if (b) join(b, X + 14, 10, Z + 4); m.shot({ x: X, z: Z + 2, y: 5.4, yaw: 0, dist: 23, pitch: .18 }); await m.nap(900); away = c; await m.say(S.viBot(a + b, c)); await m.nap(700); } });
      away = 0;
    }

    // 6. THẮP TỪNG CÁNH SAO theo số: đếm tiếp, thêm hai, bớt hai
    {
      const s0 = pick(D.sao[lv]), d = STEP[lv], seq = range(0, 4).map(i => s0 + d * i), nums = seq.map((v, i) => { const [x, y] = wingAt(i, 2.45); const o = piece(p => p.sign(x, y - .62, .82, String(v), { w: 1.5, h: 1.24, bg: 'none', fg: INK, board: false })); o.g.visible = !i; STAR.push(o); return o; }); let k = 0; soft(light(0));
      const it = v => ({ v, y: 2.6, html: `<span style="font-size:74px">${v}</span>`, build: p => { p.at(0, .3, -1.5, 0, q => { for (let j = 0; j < 5; j++) q.cone(sin(j * PI * .4) * .34, .7 + cos(j * PI * .4) * .34, 0, .3, .62, GOLD, { seg: 4, rz: -j * PI * .4, flat: 1 }); q.ball(0, .7, 0, .42, '#fff27a', { seg: 10, sz: .5, flat: 1 }); }); } }), items = seq.slice(1).map((v, i) => ({ ...it(v), pos: i }));
      await m.order({ key: `thap-${lv}-${s0}`, label: 'Thắp cánh sao: ' + seq.join(', '), skill: 'so.tia', gap: 5.4, shot: { x: X, ...seeStar }, items, ask: () => { shine(); return m.say([S.mau(s0), L1 ? T.thap1 : lv === 2 ? T.thap2 : T.thap3]); },
        explain: o => [S.chonSo(o.v), S.truoc(seq[k])], brief: () => (L1 ? S.tiep(seq[k], seq[k + 1]) : lv === 2 ? S.them(seq[k], 2) : S.bot(seq[k], 2)), placed: async () => { k++; nums[k].g.visible = true; await light(k); } });
    }

    // ---------- KẾT: Lập Lòe chui vừa ổ đèn bé tí, cả bầu trời bừng sáng
    soft(m.npcTo('npark', X - 4.6, Z + 3, 8)); ll.wob = .1; const FAR = { x: X, z: Z + 3.4, y: 6.2, yaw: 0, dist: 27, pitch: .17 };
    await K.scene(m, { x: X, z: Z + 1, y: 4.6, dist: 18, pitch: .14 }, async () => {
      C.pal.spot = { x: X + 7.4, z: Z + 4.6 }; soft(m.walk(X + 5.2, Z + 4.4)); await m.say(T.k1); C.pal.spot = { x: X + 1.4, z: Z + 10.3 }; soft(m.walk(X - 1, Z + 10.2)); m.shot({ x: X, z: SZ, y: SY, yaw: 0, dist: 9.5, pitch: .04 }); soft(ll.to(X + 2.1, SY - .8, SZ + 2.6, 1100, .4)); await m.nap(700); await chat(T.k2, null);
      ll.wob = 0; const a = { ...ll.pos }; await m.tween(1300, u => { ll.g.scale.setScalar(1 - u * .56); ll.pos.x = a.x + (X - a.x) * u; ll.pos.y = a.y + (SY - .5 - a.y) * u + sin(u * PI) * .7; ll.pos.z = a.z + (SZ + 1.15 - a.z) * u; }); G.sfx('correct'); await m.nap(500);
      // sáng!
      fOff.g.visible = false; fOn.g.visible = true; G.sfx('win'); const halo = K.lit(piece(rays)); halo.g.position.z = SZ - 1.1; const hm = new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .3, depthWrite: false, blending: window.THREE.AdditiveBlending, side: window.THREE.DoubleSide }); halo.g.traverse(o => { if (o.isMesh) o.material = hm; }); m.clean(() => hm.dispose()); tick(t => { halo.g.rotation.z = t * .12; });
      soft(m.tween(900, u => { halo.g.scale.setScalar(.05 + u * .95); })); soft(Promise.all([...wOn, fOn].map(pop))); sway = .07; goal = orbit(X, 8.2, Z + 1.5, 8.6); soft(K.night(m, 1200, .92)); m.shot(FAR);

      // khách cả bốn chặng ùa vào nhảy múa thành vòng
      const who = Object.keys(K.LOOK), ring = who.map((g, i) => { const s = i % 2 ? 1 : -1, o = K.guest(m, g, X + s * 17, Z + 9 + i); o.anim = 'walk'; return o; }); let spin = 0, near = 0, open = 0; soft(m.tween(2200, u => { near = u; }).then(() => { ring.forEach((o, i) => { o.anim = i % 2 ? 'cheer' : 'wave'; }); }));
      tick((t, dt) => { spin += dt * .32; ring.forEach((o, i) => { const s = i % 2 ? 1 : -1, a = i * PI / 3 + spin, x0 = X + sin(a) * 7.2, z0 = Z + 6.2 + cos(a) * 2.7, x = x0 + (X + (i - 2.5) * 2.7 - x0) * open, z = z0 + (Z + 2 + Math.abs(i - 2.5) * .9 - z0) * open, p = o.g.position; p.x = X + s * 17 + (x - X - s * 17) * near; p.z = Z + 9 + i + (z - Z - 9 - i) * near; p.y = .14 + Math.abs(sin(t * 5 + i)) * .3 * near; o.g.rotation.y = sin(t * 2.4 + i) * .5; }); });
      [['thitruong', -10.4, 1.6], ['nmusic', 7.4, 1.2], ['nbakery', 10.2, 2.6], ['ncamp', -13, .8]].forEach(([id, x, z]) => { const n = seat(id, X + x, Z + z); if (n) n.anim = 'cheer'; });
      // đèn lồng thả lên trời
      const up = range(0, 13).map(i => K.lit(m.prop(K.lantern(COL[i % 6], .9 + (i % 3) * .2), X, -30, Z, { shadow: false }))); tick(t => up.forEach((o, i) => { const q = (t * .055 + i / 14) % 1; o.g.position.set(X + ((i * 53 % 34) - 17) + sin(t * .8 + i) * .6, 1 + q * 26, Z - 7 - (i * 7 % 10)); o.g.scale.setScalar(Math.min(1, q * 9, (1 - q) * 6)); }));
      let party = true; m.clean(() => { party = false; }); const boom = async (x, y, z, w) => { await m.tween(w, () => { }); while (party) { await K.firework(m, X + x + rnd(4), y + rnd(3), Z + z); await m.tween(500 + rnd(700), () => { }); } }; soft(boom(-12, 16, -9, 100)); soft(boom(9, 17, -10, 600)); soft(boom(-3, 18.5, -13, 1300));
      P.anim = C.pal.anim = 'cheer'; if (vit) vit.anim = 'cheer'; m.clean(() => { P.anim = 'idle'; C.pal.anim = null; }); await m.say(T.k3); await m.nap(2600);

      // Lập Lòe nhận băng "ngôi sao của lễ hội", ngôi sao vẫn sáng
      const bz = Z + 5.4, b = { ...ll.pos }; m.shot({ x: X - 1.2, z: bz, y: 2.3, yaw: 0, dist: 9.5, pitch: .14 }); soft(m.walk(X + 2.3, bz + .3).then(() => { P.yaw = -.5; C.pal.yaw = -.4; })); C.pal.spot = { x: X + 4.1, z: bz + .2 }; near = 1; soft(m.tween(1600, u => { open = u; })); if (vit) soft(m.npcTo('npark', X - 3.6, bz, 9)); await m.tween(1500, u => { ll.g.scale.setScalar(.44 + u * .56); ll.pos.x = b.x + (X - .4 - b.x) * u; ll.pos.y = b.y + (.7 - b.y) * u; ll.pos.z = b.z + (bz + .6 - b.z) * u; });
      C.pal.yaw = -.4; await m.say(T.k4); C.pal.yaw = -.4; const s = ll.pos; ll.remove(); ll = K.fly(m, p => { K.firefly(true)(p); sash(p); }, s.x, s.y, s.z, { wob: .08 }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .45); soft(m.tween(700, u => { ll.g.scale.setScalar(1 + sin(u * PI) * .3); })); await chat(T.k5, null); await m.nap(500);
    });
    m.freeze(true); m.shot(FAR);
  }

  const lines = (h, s) => {
    const o = new Set([...Object.values(T), ...story(h, s), end]), add = (...l) => l.forEach(x => o.add(x)), G1 = D.gio;
    G1[1].forEach(x => add(S.khai(x), S.kim(x), S.viKim(x))); [3, 5, 6, 7, 8, 9, 10, 11].forEach(x => add(S.dh(x))); for (const [a, k] of G1[2]) add(S.nay(a), S.khai(a + k), S.dem(a, a + k), S.viThem(a, k)); range(1, 4).forEach(k => add(S.chonSo(k))); for (const [a, k, j] of G1[3]) add(S.nay(a), S.lau(k, j), S.them(a, k), S.viThem(a + k, j));
    for (const lv of [1, 2, 3]) for (const [r, k, e] of D.den[lv]) { add(S.viDen(r, k)); for (let i = 1; i <= 5; i++) add(S.treo(r * i)); if (e) add(S.den3(r * k + e, e), S.day(r), S.bot(r * k + e, e)); else add(S.den(r * k, r)); }
    for (const lv of [1, 2]) for (const [a, n] of D.goi[lv]) { add(S.can(a, n), S.viThem(a, n - a)); if (lv > 1) add(S.dem(a, n)); } for (const [a, b, n] of D.goi[3]) add(S.can3(n), S.toi(a, b), S.them(a, b), S.viThem(a + b, n - a - b)); range(1, 7).forEach(g => add(S.goi(g)));
    for (const t of [5, 10]) add(S.to(t), S.nho(t)); for (const v of [2, 3, 4, 6, 7, 8]) add(S.nhom(v, 5), S.hon(v, 5)); for (const v of [7, 8, 9, 11, 12, 13]) add(S.nhom(v, 10), S.hon(v, 10)); for (const v of D.nhom.flat()) add(S.tinh(...v), S.cong(...v));
    for (const a of new Set(D.goi[2].map(q => q[1]))) for (const c of D.van[2]) { add(S.dau(a), S.di(c), S.viBot(a, c)); for (const e of [-1, 1]) add(S.chonSo(a - c + e)); } for (const a of new Set(D.goi[3].map(q => q[2]))) for (const [b, c] of D.van[3]) add(S.dau(a), S.bayToi(b, c), S.them(a, b), S.viBot(a + b, c), S.chonSo(a + b), S.chonSo(a + b - c + 1));
    for (const lv of [1, 2, 3]) for (const x of D.sao[lv]) { const d = STEP[lv]; add(S.mau(x)); for (let i = 0; i < 4; i++) { const v = x + d * i; add(S.truoc(v), S.chonSo(v + d), lv === 1 ? S.tiep(v, v + 1) : lv === 2 ? S.them(v, 2) : S.bot(v, 2)); } }
    return [...o];
  };
  C.mission({ id: 'lehoi4', kid: 'bum', area: 'toan', skill: 'toan.loivan', title: 'Đêm hội Ngàn Đèn', icon: '🌟', giver: 'npark', after: 'lehoi3', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Thợ bánh và vị khách tí hon": tách, gộp số bánh vào hai khay, tìm bánh bị thiếu, giao đúng nhà, rồi gặp Chuột Nhắt trong hộp bánh
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', PINK = '#ff8fb0', BLUE = '#6cc4f5', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const pairs = t => range(1, t - 1).map(a => [a, t - a]).filter(([a, b]) => a < 10 && b < 10);      // mọi cách tách t thành hai phần, mỗi phần 1 đến 9

  // ---------- câu nói
  const S = {
    gom: (a, b) => `${cap(N[a])} và ${N[b]} gộp lại là ${N[a + b]}.`,
    tach: (a, b) => `${cap(N[a + b])} gồm ${N[a]} và ${N[b]}.`,
    khay: (a, b) => `Khay hồng ${N[a]}, khay xanh ${N[b]}.`,
    them: (a, b) => `${cap(N[a])} thêm ${N[b]} là ${N[a + b]}.`,
    vi: (a, b) => `Con biết vì ${N[a]} đếm thêm ${N[b]} là ${N[a + b]}.`,
    vi10: a => `Con biết vì ${N[a]} thêm ${N[10 - a]} là mười.`,
    co: n => `Cả ${N[n]} cái bánh đang ở khay hồng.`,
    canXanh: b => `Khay xanh cần ${N[b]} cái bánh. Con chuyển sang nhé.`,
    canHong: a => `Khách muốn khay hồng còn đúng ${N[a]} cái bánh.`,
    dangXanh: b => `Khay xanh đang có ${N[b]} cái bánh.`, dangHong: a => `Khay hồng đang có ${N[a]} cái bánh.`,
    hon: d => (d ? `Khay hồng phải nhiều hơn khay xanh ${N[d]} cái.` : 'Hai khay phải có số bánh bằng nhau.'),
    hop: n => `Hộp này phải có đủ ${N[n]} cái bánh.`, con: a => `Bây giờ chỉ còn ${N[a]} cái bánh.`, dauDua: (a, b) => `Còn ${N[a]} cái bánh dâu và ${N[b]} cái bánh dừa.`, dung: n => `Mình cần có đúng ${N[n]} cái bánh.`,
    ke: n => `Kệ này để hộp có ${N[n]} cái bánh.`, nha: n => `Nhà này đặt ${N[n]} cái bánh.`, nha10: k => `Nhà này đặt mười và ${N[k]}, là ${N[10 + k]} cái bánh.`,
    thuTu: a => `Bây giờ mình cần khay hồng có ${N[a]} cái bánh.`, vanLa: n => `Mà gộp lại vẫn luôn là ${N[n]}.`,
    tang: n => `Tầng nào gộp hai màu lại đủ ${N[n]}? Con nhặt hết nhé.`,
  };
  const T = {
    viec: 'Việc của con là tách và gộp bánh cho đúng đơn.', chuyen: 'Con chuyển từng cái sang khay xanh nhé.', nhieu: 'Lần này con chuyển nhiều hơn nhé.', it: 'Lần này con chuyển ít hơn nhé.', so: 'Con chuyển từng cái, rồi so hai khay nhé.',
    mat: 'Ơ kìa! Bánh trong hộp bị thiếu!', chan: 'Có dấu chân nhỏ xíu trên sàn. Của ai thế nhỉ?', lay: 'Con lấy thêm cho vừa đủ nhé.', du: 'Hộp đầy rồi! Mình đi tiếp nhé.',
    xep: 'Con gộp hai khay, rồi để hộp lên đúng kệ số.', xep1: 'Hộp chưa đủ mười thì để kệ còn chỗ trống.', xep2: 'Hộp vừa đủ mười thì để kệ đầy.', xep3: 'Hộp hơn mười thì để kệ bánh tràn ra ngoài.',
    ke_lt: 'Kệ này để hộp chưa đủ mười.', ke_eq: 'Kệ này để hộp vừa đủ mười.', ke_gt: 'Kệ này để hộp hơn mười.', lt: 'Vậy là chưa đủ mười.', eq: 'Vậy là vừa đủ mười.', gt: 'Vậy là hơn mười.', xong3: 'Kệ bánh gọn gàng quá!',
    ord2: 'Con đi từ khay hồng ít bánh đến khay hồng nhiều bánh.', ord2b: 'Khay hồng thêm một, thì khay xanh bớt một.', ord3: 'Con gộp từng hộp, rồi đi từ ít bánh đến nhiều bánh.', ord3b: 'Vẫn còn hộp ít bánh hơn. Con tìm nhé.', ord3c: 'Đúng thứ tự rồi! Con gộp giỏi quá.',
    xe: 'Con lên xe chở bánh đi giao nhé.', chit: 'Lạ quá! Hộp bánh vừa kêu chít chít.', gan: 'Tới nơi rồi! Con xuống xe đi bộ vào nhé.',
    nha: 'Con giao hộp này cho nhà nào?', nha3: 'Con tìm nhà đặt đúng số bánh ấy nhé.', giao: 'Giao đúng nhà rồi! Cám ơn thợ bánh nhé!',
    dong: 'Khoan đã! Chiếc hộp cuối cùng đang động đậy!', chuot1: 'Chít chít! Tớ là Chuột Nhắt đây.', chuot2: 'Tớ lấy bánh mà chưa hỏi. Tớ xin lỗi nhé!', chuot3: 'Cậu giúp tớ xếp tháp bánh sinh nhật tặng bà nhé!',
    can: 'Mình cần tầng khác con ạ.', sai: 'Chuột Nhắt dán nhãn cho tháp, nhưng vài nhãn bị sai.', sai2: 'Số to phải bằng hai số nhỏ gộp lại.', sai3: 'Con nhặt hết các nhãn sai nhé.', saiOk: 'Con tinh mắt quá, nhãn này sai thật.', saiNo: 'Nhãn này viết đúng rồi con.', chuotCam: 'Oa, tháp bánh đẹp quá! Tớ cám ơn cậu!', tiec: 'Chúc mừng sinh nhật bà Chuột!',
  };
  const DEST = { market: 'Đơn này giao tới Chợ Trái Cây.', school: 'Đơn này giao tới Trường Vui.', port: 'Đơn này giao tới Bến Cảng.' };
  const story = h => [`${h} ơi, hôm nay con làm thợ bánh với cô nhé!`, T.viec], end = 'Con là thợ bánh giỏi nhất phố. Cô cám ơn con!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, num = (x, y, s, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${INK}">${t}</text>`;
  const svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const SPOT = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[-1, -.8], [1, -.8], [0, .9]], 4: [[-1, -.9], [1, -.9], [-1, .9], [1, .9]], 5: [[-1.2, -1], [1.2, -1], [0, 0], [-1.2, 1], [1.2, 1]], 6: [[-1.4, -.9], [0, -.9], [1.4, -.9], [-1.4, .9], [0, .9], [1.4, .9]] };
  const dots = (x, y, n, k = 17) => SPOT[n].map(([a, b]) => `<circle cx="${x + a * k}" cy="${y + b * k}" r="11" fill="#fff3d6" stroke="${INK}" stroke-width="4"/>`).join('');
  // hai khay: chấm bánh (mức 1) hoặc chữ số
  const tray = (a, b, pic, px = 190) => svg(200, 92, px, `<rect x="4" y="6" width="92" height="80" rx="18" fill="${PINK}" ${st}/><rect x="104" y="6" width="92" height="80" rx="18" fill="${BLUE}" ${st}/>${pic ? dots(50, 46, a) + dots(150, 46, b) : num(50, 68, 62, a) + num(150, 68, 62, b)}`);
  // sơ đồ tách gộp: số cả ở trên, các phần ở dưới
  const bond = (w, ps, px = 190) => { const L = ps.length, xs = L === 2 ? [48, 152] : [36, 100, 164], c = [PINK, L === 2 ? BLUE : '#fff3d6', '#ffffff'], r = L === 2 ? 34 : 29; return svg(200, 172, px, xs.map(x => `<path d="M100 44L${x} 130" ${st}/>`).join('') + `<circle cx="100" cy="42" r="37" fill="#ffd23f" ${st}/>${num(100, 60, 50, w)}` + xs.map((x, i) => `<circle cx="${x}" cy="130" r="${r}" fill="${ps[i] === '?' ? '#ffffff' : c[i]}" ${st}/>${num(x, 146, 46, ps[i])}`).join('')); };
  // kệ chưa đầy, đầy, tràn (so với 10)
  const shelf = k => { let s = ''; const row = (y, n, x0 = 34) => { for (let i = 0; i < n; i++) s += `<circle cx="${x0 + i * 33}" cy="${y}" r="14" fill="${k === 'eq' ? '#7ed957' : k === 'gt' ? '#ff9f43' : '#ffd97a'}" stroke="${INK}" stroke-width="4"/>`; }; row(128, 5); if (k === 'lt') row(94, 2); else row(94, 5); if (k === 'gt') { row(58, 4, 50); row(26, 2, 84); } return svg(200, 160, 170, `<path d="M12 72V150H188V72" fill="#fff6e6" ${st}/>` + s); };
  const order = (n, pic) => svg(150, pic ? 128 : 92, 140, num(75, 74, 84, n) + (pic ? range(0, n - 1).map(i => `<circle cx="${75 + (i - (n - 1) / 2) * 21}" cy="108" r="9" fill="${PINK}" stroke="${INK}" stroke-width="3"/>`).join('') : ''));

  // ---------- vật trong cảnh
  const bun = (p, y = 0, s = 1, c = PINK) => { p.cyl(0, y, 0, .28 * s, .3 * s, '#e2a457', { r2: .4 * s, seg: 9 }); p.ball(0, y + .38 * s, 0, .43 * s, c, { seg: 9, sy: .62 }); p.ball(0, y + .68 * s, 0, .12 * s, '#f2384f', { seg: 6 }); };
  const table = c => p => { p.box(0, 0, 0, 4.6, .75, 2.2, '#fff6e6'); p.box(0, .1, 1.11, 4.2, .45, .04, c); p.soft(0, .72, 0, 5, .2, 2.5, c, { b: .08 }); p.box(0, .9, 1.15, 5, .16, .14, '#ffffff'); p.box(0, .9, -1.15, 5, .16, .14, '#ffffff'); };
  const box = (n, w = 3.4) => p => { const c = '#f3c48e', d = 2.1; p.box(0, 0, 0, w, .3, d, c); p.box(0, 0, d / 2, w, .55, .1, '#e8b074'); p.box(0, 0, -d / 2, w, 1, .1, c); for (const s of [-1, 1]) p.box(s * w / 2, 0, 0, .1, .75, d, c); p.box(0, .1, d / 2 + .06, .7, .35, .02, PINK); for (let i = 0; i < n; i++) p.disc(...slot(i, n), .3, '#c98a5a', .34, { seg: 12 }); };
  const slot = (i, n) => { const k = Math.ceil(n / 2); return [((i % k) - (k - 1) / 2) * (3 / k), i < k ? .45 : -.45]; };
  const giftBox = p => { p.soft(0, 0, 0, 1.5, .9, 1.5, '#ffe1a0', { b: .08 }); p.box(0, 0, 0, .26, .92, 1.54, PINK); p.box(0, 0, 0, 1.54, .92, .26, PINK); }, lid = p => { p.soft(0, 0, 0, 1.7, .28, 1.7, PINK, { b: .08 }); for (const s of [-1, 1]) p.ball(s * .28, .42, 0, .26, '#ff5d86', { seg: 8, sy: .7 }); };
  const mouse = p => {
    p.ball(0, .45, 0, .42, '#b9b4c4', { seg: 12, sy: 1.1 }); p.ball(0, .45, .2, .28, '#fff3ea', { seg: 9, sz: .8 }); p.cone(0, .62, 0, .5, .35, '#ff7a6b', { seg: 12 }); p.ball(0, 1.1, 0, .44, '#b9b4c4', { seg: 14 });
    for (const s of [-1, 1]) { p.ball(s * .4, 1.5, -.05, .3, '#b9b4c4', { seg: 10, sz: .4 }); p.ball(s * .4, 1.5, .05, .2, '#ffb3c4', { seg: 9, sz: .4 }); p.ball(s * .16, 1.18, .38, .075, INK, { seg: 7 }); p.ball(s * .2, 1.21, .44, .025, '#ffffff', { seg: 5 }); p.ball(s * .27, 1.03, .34, .08, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .38, .62, .18, .13, '#b9b4c4', { seg: 7 }); p.ball(s * .2, .06, .15, .16, '#ffb3c4', { seg: 7, sy: .5, sz: 1.4 }); }
    p.ball(0, 1.06, .46, .08, '#ff6f91', { seg: 7 }); p.box(0, .87, .4, .11, .12, .04, '#ffffff'); p.cyl(0, .25, -.36, .05, .8, '#ffb3c4', { seg: 6, rx: -.9 });
  };
  const HOUSE = [['#ffe2b0', '#e8604c'], ['#d8f3ff', '#5a8fd8'], ['#e6f7d0', '#57a84a']];
  const house = i => p => { const [w, r] = HOUSE[i], z = -3.1; p.box(0, 0, z, 3.5, .2, 2.2, '#cfc6b8'); p.box(0, 0, z, 3.2, 2.3, 2, w); p.roof(0, 2.3, z, 2.6, 1.3, 3.8, r, { ry: PI / 2 }); p.box(0, .1, z + 1.02, 1, 1.6, .1, '#fffaf0'); p.box(0, .1, z + 1.08, .8, 1.45, .08, '#c9603f'); p.ball(.26, .8, z + 1.16, .07, '#ffd23f', { seg: 6 }); for (const s of [-1, 1]) { p.box(s * 1.1, .95, z + 1.02, .72, .8, .08, '#ffffff'); p.box(s * 1.1, 1.05, z + 1.07, .54, .6, .06, '#8fd9ff'); p.ball(s * 1.1, .95, z + 1.12, .16, '#ff7aa2', { seg: 6, sy: .7 }); } };
  const TIER = [PINK, '#fff3d6', BLUE, '#ffd23f'];

  async function steps(m, lv) {
    const B = C.blocks.bakery, bx = B.x, bz = B.z, L1 = lv === 1, uniq = (l, n) => G.shuffle(l).slice(0, n), key = (a, b) => a + '-' + b;

    // 1. TÁCH: chuyển bánh giữa hai khay (tổng số bánh giữ nguyên)
    {
      let n, a; if (L1) { n = pick([4, 5, 6]); a = n - pick([1, 2, 3]); } else if (lv === 2) { n = pick([7, 8, 9, 10]); a = n - pick([2, 3, 4]); }
      const d = lv === 3 ? pick([0, 1, 2]) : 0; if (lv === 3) { n = d === 1 ? pick([7, 9]) : pick([6, 8, 10]); a = (n + d) / 2; }
      const b = n - a; let right = 0, lab = [], buns = [];
      const pos = (i, r) => { const s = r ? 1 : -1, k = r ? n - 1 - i : i; return [bx + s * 4.2 + ((k % 5) - 2) * .88, .95, bz + 2.4 + (k < 5 ? .5 : -.5)]; };
      const show = () => { lab[0].el.firstChild.textContent = n - right; lab[1].el.firstChild.textContent = right; };
      const set = async (v, ms) => { const w = []; while (right < v) { const i = n - 1 - right; right++; w.push(buns[i].move(...pos(i, true), ms, 1.8)); } while (right > v) { right--; const i = n - 1 - right; w.push(buns[i].move(...pos(i, false), ms, 1.8)); } show(); await Promise.all(w); };
      const keep = [];
      await m.make({ key: `tach-${n}-${a}`, label: `Tách ${n} thành ${a} và ${b}`,
        build: api => {
          keep.push(m.prop(table(PINK), bx - 4.2, 0, bz + 2.4), m.prop(table(BLUE), bx + 4.2, 0, bz + 2.4)); buns = range(0, n - 1).map(i => m.prop(p => bun(p, 0, .92, '#fff3d6'), ...pos(i, false), { shadow: false }));
          lab = [-1, 1].map(s => m.label(`<div class="CT-c item" style="background:${s < 0 ? '#ffd3e0' : '#cdeaff'};min-width:70px"></div>`, { x: bx + s * 4.2, y: 2.7, z: bz + 1.6 }, { far: 300, ref: 20, max: 1 })); show();
          api.pad(4.2, .6, '➡️', () => set(Math.min(n, right + 1), 420), { color: BLUE, y: .7 }); api.pad(-4.2, .6, '⬅️', () => set(Math.max(0, right - 1), 420), { color: PINK, y: .7 });
        },
        check: () => right === b || { r: right }, reset: () => { set(0, 300).catch(() => {}); }, wrong: () => { set(b === 1 ? 2 : b - 1, 100).catch(() => {}); }, solve: async fast => { while (right < b) { await set(right + 1, fast ? 60 : 700); if (!fast) await m.nap(250); } },
        ask: () => m.say(L1 ? [S.co(n), S.canXanh(b)] : lv === 2 ? [S.co(n), S.canHong(a), T.chuyen] : [S.co(n), S.hon(d), T.chuyen]),
        explain: o => { const r = o.r; return m.say(L1 ? [S.dangXanh(r), S.canXanh(b), r < b ? T.nhieu : T.it] : lv === 2 ? [S.dangHong(n - r), S.canHong(a), r < b ? T.nhieu : T.it] : [S.khay(n - r, r), S.hon(d), T.so]); },
        after: () => m.say(S.tach(a, b)) });
      [...keep, ...buns, ...lab].forEach(x => x.remove());
    }

    // 2. PHẦN CÒN THIẾU: bánh trong hộp bị mất, lấy thêm cho vừa đủ
    {
      let n, a, a2 = 0; if (L1) { n = pick([4, 5, 6]); a = n - pick([2, 3].filter(k => n - k >= 2)); } else if (lv === 2) { n = pick([8, 9, 10]); a = n - pick([2, 3, 4]); } else { n = pick([9, 10]); const k = pick([2, 3, 4]); a = 2 + rnd(n - k - 3); a2 = n - k - a; }
      const have = a + a2, k = n - have, y0 = 0, X = bx, Z = bz + .3;
      const crate = m.prop(box(L1 ? n : 0), X, y0, Z), put = i => { const [x, z] = slot(i, n); return [X + x, .3, Z + z]; }, inside = range(0, have - 1).map(i => m.prop(p => bun(p, 0, .8, a2 && i >= a ? '#fff3d6' : PINK), ...put(i), { shadow: false }));
      const lb = m.label(`<div class="CT-c item">${bond(n, a2 ? [a, a2, '?'] : [a, '?'], 150)}</div>`, { x: X, y: 2.6, z: Z - 1 }, { far: 300, ref: 20, max: 1 });
      const paws = range(0, 6).map(i => m.prop(p => { p.disc(0, 0, .2, '#a8744a', .06, { seg: 9 }); for (const s of [-1, 0, 1]) p.disc(s * .17, .25, .08, '#a8744a', .06, { seg: 6 }); }, X + 2.4 + i * .95, 0, Z + .3 + (i % 2) * .5, { ry: PI / 2, shadow: false }));
      C.freeze(true); m.shot({ x: X + 1.5, z: Z, y: 1, yaw: 0, dist: 11, pitch: .5 }); await m.say([T.mat, T.chan]); m.shot(null);
      await m.count({ key: `thieu-${n}-${have}`, label: a2 ? `${a} + ${a2} + ? = ${n}` : `${have} + ? = ${n}`, n: k, item: { icon: '🧁', build: p => bun(p, .1, 1.25) },
        ask: a2 ? [S.hop(n), S.dauDua(a, a2), T.lay] : [S.hop(n), S.con(a), T.lay],
        explain: g => [...(a2 ? [S.gom(a, a2)] : []), S.them(have, g), S.dung(n)], brief: () => [...(a2 ? [S.gom(a, a2)] : []), S.them(have, k)],
        after: async () => { const w = range(0, k - 1).map(i => { const t = m.prop(p => bun(p, 0, .8), C.player.x, 2.4, C.player.z, { shadow: false }); inside.push(t); return t.move(...put(have + i), 800, 2); }); lb.el.innerHTML = `<div class="CT-c item">${bond(n, a2 ? [a, a2, k] : [a, k], 150)}</div>`; await Promise.all(w); await m.say([S.them(have, k), T.du]); } });
      [crate, lb, ...inside, ...paws].forEach(x => x.remove());
    }

    // 3. GỘP: để từng hộp lên đúng kệ
    {
      let bins, items, ask, exp; const card = ([a, b], bin) => ({ html: tray(a, b, L1, 200), a, b, bin });
      if (lv < 3) {
        const ts = L1 ? pick([[4, 5], [5, 6], [4, 6]]) : [8, 9, 10]; bins = ts.map(t => ({ id: 'k' + t, t, html: order(t, L1) }));
        items = L1 ? ts.flatMap(t => uniq(pairs(t), 2).map(p => card(p, 'k' + t))) : (x => ts.flatMap((t, i) => uniq(pairs(t), i === x ? 1 : 2).map(p => card(p, 'k' + t))))(rnd(3));
        ask = T.xep; exp = (it, s) => [S.ke(s.t), S.gom(it.a, it.b), S.vi(Math.max(it.a, it.b), Math.min(it.a, it.b))];
      } else {
        bins = ['lt', 'eq', 'gt'].map(id => ({ id, html: shelf(id) })); const P = { lt: [...pairs(8), ...pairs(9)], eq: pairs(10), gt: [...pairs(11), ...pairs(12)] }, x = pick(['lt', 'eq', 'gt']);
        items = Object.keys(P).flatMap(id => uniq(P[id], id === x ? 1 : 2).map(p => card(p, id))); ask = [T.xep1, T.xep2, T.xep3]; exp = (it, s) => [T['ke_' + s.id], S.gom(it.a, it.b), T[it.bin]];
      }
      let k = 0; await m.sort({ key: lv < 3 ? 'gop-' + bins.map(b => b.t).join('-') : 'gop-so-10', label: lv < 3 ? 'Gộp hai khay: ' + bins.map(b => b.t).join(', ') : 'Gộp hai khay, so với 10', bins, items, ask: again => m.say(ask), show: it => m.say(S.khay(it.a, it.b)), explain: exp, after: T.xong3,
        placed: async it => { const i = k++, t = m.prop(p => { giftBox(p); p.at(0, .85, 0, 0, lid); }, C.player.x, 2.4, C.player.z, { s: .9 }); await Promise.all([t.move(bx - 3.6 + i * 1.8, 0, bz + .2, 600, 2), m.say(S.gom(it.a, it.b))]); } });
    }

    // 4. THỨ TỰ (mức 2: quy luật tách một số; mức 3: gộp rồi so)
    if (lv === 2) {
      const n = pick([5, 6, 7, 8]); await m.order({ key: 'quyluat-' + n, label: `Các cách tách ${n}`, items: range(1, 4).map(a => ({ html: tray(a, n - a, false, 158), a, pos: a - 1 })), ask: T.ord2,
        explain: (o, p) => [S.dangHong(o.a).replace('đang có', 'này có'), S.thuTu(p + 1)], placed: o => m.say(S.gom(o.a, n - o.a)), after: [T.ord2b, S.vanLa(n)] });
    } else if (lv === 3) {
      const t0 = pick([5, 6, 7, 8]), its = range(0, 3).map(i => { const t = t0 + i, l = pairs(t).filter(([a, b]) => Math.abs(a - b) < 6); return { p: pick(l), pos: i }; });
      await m.order({ key: 'gopso-' + t0, label: `Gộp rồi xếp từ ${t0} đến ${t0 + 3}`, items: its.map(({ p: [a, b], pos }) => ({ html: tray(a, b, false, 158), a, b, pos })), ask: T.ord3, explain: o => [S.gom(o.a, o.b), T.ord3b], placed: o => m.say(S.gom(o.a, o.b)), after: T.ord3c });
    }

    // ---------- lái xe đi giao. Hộp bánh trên đầu kêu chít chít
    const to = pick(Object.keys(DEST)), D = C.blocks[to], dx = D.x, dz = D.z, who = 'n' + to; let a, b;
    if (L1) [a, b] = pick([...pairs(4), ...pairs(5), ...pairs(6)]); else if (lv === 2) [a, b] = pick([...pairs(7), ...pairs(8), ...pairs(9), ...pairs(10)].filter(([x, y]) => x > 1 && y > 1)); else [a, b] = pick(range(12, 16).flatMap(pairs));
    const sum = a + b, load = { build: p => { giftBox(p); p.at(0, .85, 0, 0, lid); } };
    while (C.player.frozen) C.freeze(false); await m.ride('buggy', { say: T.xe }); m.carry(load); await m.go({ x: dx + 12.5, z: dz + 20.6 }, { say: [DEST[to], T.chit], icon: '🎁', r: 5.5 }); await m.say(T.gan); m.unride();

    // 5. GIAO ĐÚNG NHÀ: gộp hai khay, tìm nhà đặt đúng số ấy
    {
      let ns; if (L1) ns = [sum, ...uniq([sum - 1, sum + 1], 1).filter(x => x > 0), sum + 2]; else if (lv === 2) ns = [sum, sum - 1, pick([sum + 1, Math.max(a, b)])]; else ns = [sum, ...uniq([sum - 2, sum - 1, sum + 1, sum + 2].filter(x => x > 10 && x < 19), 2)];
      ns = [...new Set(ns)]; m.carry({ ...load, html: tray(a, b, L1, 200) }); const hs = G.shuffle([0, 1, 2]);
      await m.choose({ key: `giao-${a}-${b}`, label: `${a} + ${b}`, at: to, gap: 6.6, options: ns.map((n, i) => ({ ok: n === sum, n, build: house(hs[i]), y: 4.5, html: lv === 3 ? tray(10, n - 10, false, 200) : order(n, L1) })),
        ask: [S.khay(a, b), lv === 3 ? T.nha3 : T.nha], explain: o => [lv === 3 ? S.nha10(o.n - 10) : S.nha(o.n), S.gom(a, b)], brief: () => (sum > 10 ? [S.vi10(Math.max(a, b)), S.them(10, sum - 10)] : [S.vi(Math.max(a, b), Math.min(a, b))]),
        after: async o => { m.carry(null); if (sum > 10) await m.say([S.vi10(Math.max(a, b)), S.them(10, sum - 10)]); else await m.say(S.vi(Math.max(a, b), Math.min(a, b))); await m.say(T.giao, who); } });
    }

    // ---------- bất ngờ: Chuột Nhắt trong hộp
    const mx = dx, mz = dz + 6.2; C.freeze(true); await m.walk(mx - 2.6, mz + 2.4); m.shot({ x: mx, z: mz, y: 1.3, yaw: 0, dist: 9, pitch: .34 });
    const gb = m.prop(giftBox, mx, 0, mz, { s: 1.15 }), top = m.prop(lid, mx, 1, mz, { s: 1.15, shadow: false }); C.player.yaw = 2.2;
    const talk = m.say(T.dong); talk.catch(() => {}); await m.tween(1500, u => { const w = Math.sin(u * 38) * .13 * (1 - u * .3); gb.g.rotation.z = w; top.g.rotation.z = w; top.g.position.y = 1.14 + Math.abs(Math.sin(u * 19)) * .22; }); await talk; gb.g.rotation.z = top.g.rotation.z = 0;
    const ms = m.prop(mouse, mx, .1, mz, { s: 1.1 }); G.sfx('star'); await Promise.all([top.move(mx + 2.6, 0, mz - .6, 700, 2.4), ms.move(mx, .98, mz, 700, 1.4)]);
    m.play('cheer', 900).catch(() => {}); await m.say([T.chuot1, T.chuot2], 'chuot'); await Promise.all([ms.move(mx + 1.7, 0, mz + .4, 700, 1), m.say(T.chuot3, 'chuot')]); gb.remove(); top.remove();

    // 6. XẾP THÁP BÁNH: nhặt mọi cách tách của một số (mức 3: tìm nhãn sai)
    const tx = dx, tz = dz + .5, plate = m.prop(p => { p.cyl(0, 0, 0, .5, .55, '#ffffff', { seg: 14 }); p.cyl(0, .5, 0, 2.2, .16, '#ffffff', { r2: 2.35, seg: 24 }); }, tx, 0, tz, { sr: 2 }); let tier = 0; const spots = () => G.shuffle([[-8, 4.4], [-3, 4.6], [3, 4.6], [8, 4.4], [-6, 9.5], [0, 9.2], [6, 9.5]].map(([x, z]) => ({ x: dx + x + Math.random() - .5, z: dz + z + Math.random() * .6 }))); ms.move(tx + 3.1, 0, tz + .3, 500).catch(() => {});
    const grow = async () => { const i = tier++, r = 1.95 - i * .36, c = TIER[i % 4], t = m.prop(p => { p.cyl(0, 0, 0, r, .85, c, { seg: 24 }); p.cyl(0, .7, 0, r + .07, .2, i % 2 ? PINK : '#ffffff', { seg: 24 }); for (let j = 0; j < 9; j++) p.ball(Math.cos(j * .698) * r, .66, Math.sin(j * .698) * r, .15, i % 2 ? PINK : '#ffffff', { seg: 6, sy: 1.5 }); }, tx, 5, tz, { shadow: false }); await t.move(tx, .66 + i * .86, tz, 600); G.sfx('pop'); };
    if (lv < 3) {
      const n = L1 ? pick([5, 6]) : pick([9, 10]), good = uniq(pairs(n), L1 ? 3 : 4), bad = uniq([n - 1, n + 1, ...(L1 ? [] : [n - 2])].flatMap(pairs).filter(([x, y]) => !L1 || (x < 6 && y < 6)), 3);
      await m.collect({ key: 'thap-' + n, label: `Các cách tách ${n}`, at: to, spots: spots(), items: [...good.map(p => [p, true]), ...bad.map(p => [p, false])].map(([[x, y], ok]) => ({ ok, a: x, b: y, html: tray(x, y, L1, 136) })), ask: S.tang(n), explain: o => [S.gom(o.a, o.b), S.dung(n).replace('Mình cần có', 'Mỗi tầng cần')], brief: o => [S.gom(o.a, o.b), T.can], found: async o => { await Promise.all([grow(), m.say(S.gom(o.a, o.b))]); } });
    } else {
      const all = uniq(range(7, 12).flatMap(pairs).filter(([x, y]) => x > 1 && y > 1), 7);
      await m.collect({ key: 'nhansai', label: 'Tìm nhãn tách số bị sai', at: to, spots: spots(), items: all.map(([x, y], i) => ({ ok: i < 3, a: x, b: y, html: bond(x + y + (i < 3 ? pick([-1, 1]) : 0), [x, y], 116) })), ask: again => m.say(again ? [T.sai2, T.sai3] : [T.sai, T.sai2, T.sai3]), explain: o => [S.gom(o.a, o.b), T.saiNo], found: async o => { await Promise.all([grow(), m.say([T.saiOk, S.gom(o.a, o.b)])]); } });
    }

    // ---------- tiệc sinh nhật bà Chuột
    C.freeze(true); const h = .66 + tier * .86; m.shot({ x: tx, z: tz + 1, y: 2.6, yaw: 0, dist: 12.5, pitch: .24 });
    m.prop(p => { p.cyl(0, 0, 0, .1, .75, '#7ec8ff', { seg: 8 }); p.ball(0, .92, 0, .15, '#ff9f43', { seg: 8, sy: 1.6 }); p.ball(0, .88, 0, .09, '#fff3a0', { seg: 6, sy: 1.6, sz: 1.8 }); }, tx, h, tz, { shadow: false });
    const gran = m.prop(p => { mouse(p); p.ball(0, 1.5, -.12, .3, '#ffffff', { seg: 10 }); for (const s of [-1, 1]) p.ring(s * .16, 1.18, .45, .13, .025, '#6b4a35', { seg: 12 }); p.cyl(0, .02, 0, .52, .3, '#b48cff', { r2: .4, seg: 12 }); }, tx - 7, 0, tz + 1.2, { s: 1.2 });
    const say = m.say(T.chuotCam, 'chuot'); say.catch(() => {}); await Promise.all([m.walk(tx - 1.2, tz + 4.2), gran.move(tx - 3.1, 0, tz + .5, 1300, .3)]); C.player.yaw = 0; await say;
    const col = [PINK, BLUE, '#ffd23f', '#7ed957', '#b48cff', '#ff9f43']; range(0, 11).forEach(i => { const an = i / 12 * 2 * PI, x = tx + Math.cos(an) * (3.4 + i % 3), z = tz - 1.2 + Math.sin(an) * 1.6, t = m.prop(p => { p.ball(0, 0, 0, .42, col[i % 6], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .02, 1, '#ffffff', { seg: 4 }); }, x, .8, z, { shadow: false }); t.move(x, 3.6 + (i % 4) * .8, z, 1400 + i * 90).catch(() => {}); });
    G.sfx('win'); m.play('cheer', 1500).catch(() => {}); const w = C.who(who); if (w) w.anim = 'cheer'; await Promise.all([ms.move(tx + 3.1, 0, tz + .3, 900, 1.6), m.say(T.tiec)]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(DEST)], ab = range(1, 9).flatMap(a => range(1, 9).map(b => [a, b]));
    for (const [a, b] of ab) { if (a + b <= 16) o.push(S.gom(a, b)); if (a + b <= 10) { o.push(S.tach(a, b), S.khay(a, b)); if (a >= b) o.push(S.vi(a, b)); } if (a + b <= 16) o.push(S.khay(a, b)); if (a + b <= 10 && a > 1 && b > 1) o.push(S.dauDua(a, b)); }
    for (const a of range(2, 9)) for (const g of range(1, 7)) o.push(S.them(a, g));
    for (const n of range(4, 10)) o.push(S.co(n), S.hop(n), S.dung(n), S.khay(n, 0), S.khay(0, n), S.tang(n), S.vanLa(n), S.dung(n).replace('Mình cần có', 'Mỗi tầng cần'));
    for (const n of range(0, 10)) o.push(S.canXanh(n), S.canHong(n), S.dangXanh(n), S.dangHong(n), S.dangHong(n).replace('đang có', 'này có'), S.con(n), S.ke(n), S.thuTu(n));
    for (const n of range(1, 12)) o.push(S.nha(n)); for (const k of range(1, 8)) o.push(S.nha10(k), S.them(10, k)); for (const a of range(5, 9)) o.push(S.vi10(a)); for (const d of [0, 1, 2]) o.push(S.hon(d));
    return [...new Set(o)];
  };

  C.mission({ id: 'lobanh', kid: 'bum', area: 'so', skill: 'so.tach', title: 'Thợ bánh và vị khách tí hon', icon: '🧁', giver: 'nbakery', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ mẫu: dùng thử mọi cách chơi
(function () {
  const C = G.CITY, N = G.NUM;
  const P = { ask: 'Bác cần ba quả táo. Con nhặt đủ ba quả nhé.', a: 'Đủ ba quả rồi, cám ơn con!', plus: 'Hai quả thêm một quả là mấy quả?', why: 'Hai, rồi đếm thêm một là ba.', sort: 'Con mang quả tới đúng rổ cùng màu nhé.', col: 'Con nhìn màu của quả nhé.', ord: 'Con đi qua các số từ nhỏ đến lớn nhé.', o2: 'Mình đếm một, hai, ba nhé.', go: 'Con đi vòng ra sau đài phun nước nhé.', make: 'Con xếp tháp cao ba khối nhé.', mk: 'Con đếm lại số khối của tháp nhé.' };
  C.mission({ id: 'mau', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Giỏ táo của bác Gấu', icon: '🍎', giver: 'thitruong', levels: 1, total: 6,
    story: h => `${h} ơi, bác đang chuẩn bị bữa tiệc. Con giúp bác nhé?`, end: 'Bữa tiệc xong rồi. Cám ơn con nhiều lắm!',
    steps: async m => {
      await m.count({ key: 'tao-3', label: 'Lấy 3 quả táo', n: 3, item: { icon: '🍎', build: p => { p.ball(0, .75, 0, .55, '#ff4d4d'); p.cyl(0, 1.2, 0, .05, .3, '#6b4a35', { seg: 5 }); p.ball(.2, 1.42, 0, .18, '#5cc54a', { sy: .4 }); } }, ask: P.ask, explain: (g, n) => [`Con lấy ${N[g]} quả.`, `Bác cần ${N[n]} quả.`], after: P.a });
      await m.choose({ key: '2-1', label: '2 + 1', options: [3, 4, 2].map(n => ({ ok: n === 3, html: String(n), n })), ask: P.plus, explain: o => [`Con chọn ${N[o.n]}.`, P.why] });
      await m.sort({ key: 'mau', label: 'Xếp quả theo màu', bins: [{ id: 'r', html: '🟥' }, { id: 'y', html: '🟨' }], items: [{ html: '🍎', bin: 'r' }, { html: '🍌', bin: 'y' }], ask: P.sort, explain: P.col });
      await m.order({ key: '123', label: 'Xếp 1 2 3', items: [1, 2, 3].map((n, i) => ({ html: String(n), pos: i })), ask: P.ord, explain: P.o2 });
      await m.collect({ key: 'qua', label: 'Nhặt quả', items: ['🍎', '🍊', '🍇', '🚗', '⚽'].map((e, i) => ({ html: e, ok: i < 3 })), ask: 'Con nhặt mọi thứ ăn được nhé.', explain: 'Cái này không ăn được đâu con.' });
      let n = 0, draw = () => {}; const tower = []; await m.make({ key: 'thap', label: 'Tháp 3 khối', build: a => { draw = () => { while (tower.length > n) tower.pop().remove(); while (tower.length < n) tower.push(a.prop(p => p.soft(0, 0, 0, 1.6, 1.2, 1.6, ['#ff7a6b', '#ffd23f', '#7ed957', '#6cb8ff'][tower.length % 4]), 0, tower.length * 1.2, -3)); }; a.pad(-4, 0, '➕', () => { n = Math.min(6, n + 1); draw(); }); a.pad(4, 0, '➖', () => { n = Math.max(0, n - 1); draw(); }); }, check: () => n === 3 || n, reset: () => { n = 0; draw(); }, wrong: () => { n = 2; draw(); }, solve: async () => { n = 3; draw(); }, ask: P.make, explain: P.mk });
      await m.go({ x: 0, z: -14 }, { say: P.go });
    },
    lines: () => [...Object.values(P), 'Con nhặt mọi thứ ăn được nhé.', 'Cái này không ăn được đâu con.', ...N.slice(0, 7).flatMap(x => [`Con lấy ${x} quả.`, `Con chọn ${x}.`]), 'Bác cần ba quả.'] });
})();


// Nhiệm vụ "Thợ cẩu và chú Thỏ biết bay": đoán rồi thả cần cẩu nam châm thử, tự lái cẩu dọn bãi, cứu Thỏ bị hút lên trời, gom đồ ở Công Trường, rồi lắp chú chó sắt
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);
  const IRON = '#8391aa', LITE = '#c9d3e2', WOOD = '#c98a4b', COPPER = '#e07b3a', GOLD = '#ffc42e';

  // ---------- đồ vật: t tên, m chất liệu, h cao, b vẽ (gốc ở chân, mặt quay về nam)
  const spoon = (a, b) => p => { p.cyl(0, 0, 0, .15, .95, a, { seg: 8, r2: .1 }); p.ball(0, 1.2, 0, .4, a, { seg: 12, sy: 1.15, sz: .4 }); p.ball(0, 1.22, .11, .28, b, { seg: 10, sy: 1.15, sz: .3 }); };
  const pot = (a, b) => p => { p.cyl(0, .02, 0, .66, .75, a, { seg: 18, r2: .72 }); p.cyl(0, .74, 0, .8, .1, b, { seg: 18 }); p.cyl(0, .8, 0, .62, .05, '#4b5370', { seg: 16, flat: 1 }); for (const s of [-1, 1]) p.ring(s * .82, .55, 0, .2, .07, b, { seg: 10 }); p.box(-.3, .15, .68, .12, .45, .05, '#ffffff', { flat: 1 }); };
  const O = {
    cole: { t: 'cờ lê sắt', m: 'sat', h: 1.75, b: p => { p.box(0, .3, 0, .32, 1, .2, IRON); p.box(0, .45, .11, .12, .65, .03, LITE, { flat: 1 }); p.ring(0, .3, 0, .25, .13, LITE, { seg: 14 }); p.raw(new p.T.TorusGeometry(.32, .15, 6, 12, 4.3).rotateZ(2.562), 0, 1.45, 0, 1, 1, 1, LITE); } },
    oc: { t: 'ốc vít sắt', m: 'sat', h: 1.5, b: p => { p.cyl(0, 0, 0, .27, 1.1, IRON, { seg: 12 }); for (let i = 0; i < 6; i++) p.ring(0, .12 + i * .13, 0, .28, .045, LITE, { rx: PI / 2 + .12, seg: 12 }); p.cyl(0, 1.05, 0, .6, .42, IRON, { seg: 6, top: LITE }); p.box(0, 1.46, 0, .75, .04, .14, INK, { flat: 1 }); } },
    khoa: { t: 'chìa khoá sắt', m: 'sat', h: 1.65, b: p => { p.box(0, 0, 0, .2, 1, .16, IRON); p.ring(0, 1.25, 0, .33, .12, LITE, { seg: 16 }); p.box(.24, .05, 0, .34, .16, .16, LITE); p.box(.2, .33, 0, .26, .16, .16, LITE); } },
    thia: { t: 'thìa sắt', m: 'sat', h: 1.65, b: spoon(IRON, LITE) },
    noi: { t: 'nồi sắt', m: 'sat', h: .95, b: pot(IRON, LITE) },
    loxo: { t: 'lò xo sắt', m: 'sat', h: 1.5, b: p => { for (let i = 0; i < 7; i++) p.ring(0, .12 + i * .21, 0, .44, .075, i % 2 ? LITE : IRON, { rx: PI / 2 + .2, seg: 16 }); } },
    dinh: { t: 'đinh sắt', m: 'sat', h: 1.55, b: p => { for (const [x, z, k] of [[-.25, 0, 1], [.32, .1, .8]]) p.at(x, 0, z, 0, q => { q.cyl(0, 0, 0, .02, .3, LITE, { r2: .13, seg: 8 }); q.cyl(0, .28, 0, .13, 1.1, IRON, { seg: 8 }); q.cyl(0, 1.36, 0, .34, .13, LITE, { seg: 12 }); }, k); } },
    rang: { t: 'bánh răng sắt', m: 'sat', h: 1.65, b: p => { p.cyl(0, .8, -.15, .62, .3, IRON, { rx: PI / 2, seg: 20, flat: 1 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.box(Math.cos(a) * .7, .8 + Math.sin(a) * .7 - .13, 0, .26, .26, .28, IRON, { flat: 1 }); } p.cyl(0, .8, .14, .42, .06, LITE, { rx: PI / 2, seg: 16, flat: 1 }); p.cyl(0, .8, .2, .18, .04, INK, { rx: PI / 2, seg: 12, flat: 1 }); } },
    lon: { t: 'lon nhôm', m: 'nhom', h: 1.35, b: p => { p.cyl(0, 0, 0, .42, .1, '#eef3f9', { r2: .5, seg: 16 }); p.cyl(0, .1, 0, .5, 1.05, '#4cc3a5', { seg: 16, flat: 1 }); p.cyl(0, .45, 0, .51, .32, '#ffffff', { seg: 16, flat: 1 }); p.ball(0, .61, .48, .13, '#ff7a6b', { seg: 8, sz: .3 }); p.cyl(0, 1.15, 0, .5, .12, '#eef3f9', { r2: .42, seg: 16 }); p.ring(.1, 1.29, .08, .11, .035, '#b9c4d4', { rx: PI / 2, seg: 10 }); } },
    ong: { t: 'ống đồng', m: 'dong', h: 1.5, b: p => { p.cyl(-.3, .05, 0, .2, 1, COPPER, { seg: 12 }); p.ball(-.3, 1.1, 0, .23, COPPER, { seg: 10 }); p.cyl(-.3, 1.1, 0, .2, .85, COPPER, { rz: -PI / 2, seg: 12 }); p.cyl(-.3, 0, 0, .32, .16, '#ffab6e', { seg: 12 }); p.cyl(.5, 1.1, 0, .32, .16, '#ffab6e', { rz: -PI / 2, seg: 12 }); } },
    nhan: { t: 'nhẫn vàng', m: 'vang', h: 1.6, b: p => { p.ring(0, .58, 0, .46, .12, GOLD, { seg: 22 }); p.cyl(0, 1.08, 0, .14, .14, GOLD, { r2: .3, seg: 8 }); p.cyl(0, 1.2, 0, .3, .14, '#7fe0ff', { r2: .34, seg: 8, flat: 1 }); p.cone(0, 1.34, 0, .34, .22, '#c6f3ff', { seg: 8 }); } },
    chuong: { t: 'chuông đồng', m: 'dong', h: 1.5, b: p => { p.ball(0, .14, 0, .17, '#9c4f1f', { seg: 8 }); p.cyl(0, .16, 0, .68, .28, COPPER, { r2: .5, seg: 16 }); p.cyl(0, .42, 0, .5, .5, COPPER, { r2: .4, seg: 16 }); p.ball(0, .9, 0, .4, '#f09455', { seg: 14, sy: .7 }); p.cyl(0, .4, 0, .52, .08, '#ffc08e', { seg: 16 }); p.ring(0, 1.28, 0, .15, .06, COPPER, { seg: 10 }); } },
    noid: { t: 'nồi đồng', m: 'dong', h: .95, b: pot(COPPER, '#ffab6e') },
    go: { t: 'khúc gỗ', m: 'go', h: 1.3, b: p => { p.cyl(0, .65, -.7, .64, 1.3, '#8a5a34', { rx: PI / 2, seg: 14 }); p.cyl(0, .65, .58, .56, .06, '#f0c890', { rx: PI / 2, seg: 16, flat: 1 }); for (const r of [.4, .2]) p.ring(0, .65, .65, r, .025, '#b57b42', { seg: 16 }); p.cyl(.35, 1.1, -.1, .1, .35, '#8a5a34', { seg: 6, rz: -.5 }); p.ball(.62, 1.42, -.1, .2, '#5cc54a', { seg: 7, sy: .5 }); } },
    thiago: { t: 'thìa gỗ', m: 'go', h: 1.65, b: spoon(WOOD, '#9c6231') },
    ung: { t: 'ủng cao su', m: 'caosu', h: 1.45, b: p => { p.cyl(-.1, .2, 0, .34, 1.1, '#ff5d5d', { r2: .4, seg: 12 }); p.cyl(-.1, 1.22, 0, .44, .16, '#ffffff', { seg: 12 }); p.soft(.18, .1, .05, 1.05, .5, .68, '#ff5d5d', { b: .22 }); p.box(.16, 0, .05, 1.12, .14, .74, INK); } },
    bong: { t: 'bóng cao su', m: 'caosu', h: 1.3, b: p => { p.ball(0, .66, 0, .66, '#ff6f91', { seg: 18 }); p.ring(0, .66, 0, .62, .09, '#ffffff', { rx: PI / 2 + .35, seg: 24 }); p.ball(-.22, .98, .48, .1, '#ffe3ea', { seg: 7 }); } },
    xo: { t: 'xô nhựa', m: 'nhua', h: 1.1, b: p => { p.cyl(0, 0, 0, .48, .95, '#3fa9f5', { r2: .68, seg: 16 }); p.cyl(0, .9, 0, .74, .14, '#8fd3ff', { seg: 16 }); p.cyl(0, 1, 0, .6, .05, '#2574b8', { seg: 14, flat: 1 }); p.raw(new p.T.TorusGeometry(.68, .05, 5, 14, PI), 0, .95, 0, 1, .6, 1, '#fffaf0'); p.ball(0, .5, .57, .16, '#ffd23f', { seg: 8, sz: .4 }); } },
    vit: { t: 'vịt nhựa', m: 'nhua', h: 1.45, b: p => { p.ball(0, .45, 0, .58, '#ffd92e', { seg: 14, sy: .78 }); p.cone(-.5, .45, 0, .22, .5, '#ffd92e', { rz: .8, seg: 7 }); p.ball(.22, 1.05, .1, .4, '#ffd92e', { seg: 14 }); p.ball(.42, .98, .48, .2, '#ff8a3d', { seg: 8, sy: .45 }); for (const [x, z] of [[.1, .47], [.52, .32]]) p.ball(x, 1.17, z, .075, INK, { seg: 7 }); p.ball(-.12, .5, .46, .28, '#ffb91a', { seg: 8, sz: .4, sy: .7 }); } },
    hop: { t: 'hộp giấy', m: 'giay', h: 1.2, b: p => { p.box(0, 0, 0, 1.25, .95, 1, '#d9a566'); p.box(0, 0, .51, .26, .95, .02, '#f3dcae', { flat: 1 }); p.box(0, .95, 0, .26, .02, 1, '#f3dcae', { flat: 1 }); for (const s of [-1, 1]) p.box(s * .75, .86, 0, .55, .05, 1, '#edc48a', { rz: s * .45 }); } },
    tat: { t: 'chiếc tất vải', m: 'vai', h: 1.4, b: p => { p.soft(-.15, .15, 0, .56, 1.1, .4, '#6cb8ff', { b: .16 }); p.soft(.16, 0, 0, 1.15, .5, .46, '#6cb8ff', { b: .2 }); p.box(-.15, 1.08, 0, .64, .26, .48, '#fffaf0'); p.box(-.15, .72, 0, .6, .14, .44, '#ff7aa2', { flat: 1 }); p.box(-.15, .48, 0, .6, .12, .44, '#ffd23f', { flat: 1 }); } },
    carot: { t: 'củ cà rốt', m: 'carot', h: 1.6, b: p => { p.cyl(0, 0, 0, .05, 1.15, '#ff8a3d', { r2: .42, seg: 12 }); p.ball(0, 1.15, 0, .42, '#ff8a3d', { seg: 12, sy: .35 }); for (const y of [.5, .8]) p.box(.05, y, .05 + y * .33, .3, .04, .03, '#d9661f', { flat: 1 }); for (const a of [-.5, 0, .5]) p.cone(a * .3, 1.2, 0, .13, .6, '#57b84a', { rz: -a, seg: 6 }); } },
  };
  const MAT = { sat: 'Nam châm hút sắt.', nhom: 'Nam châm không hút nhôm.', dong: 'Nam châm không hút đồng.', vang: 'Nam châm không hút vàng.', go: 'Nam châm không hút gỗ.', caosu: 'Nam châm không hút cao su.', nhua: 'Nam châm không hút nhựa.', giay: 'Nam châm không hút giấy.', vai: 'Nam châm không hút vải.', carot: 'Nam châm không hút cà rốt.' };
  const FE = ['cole', 'oc', 'khoa', 'thia', 'noi', 'loxo', 'dinh', 'rang'], KL = ['lon', 'ong', 'nhan', 'chuong', 'noid'], MEM = ['go', 'thiago', 'ung', 'bong', 'xo', 'vit', 'hop', 'tat'], fe = k => O[k].m === 'sat';

  // ---------- câu nói
  const S = {
    day: k => `Đây là ${O[k].t}.`, kq: k => `${cap(O[k].t)} ${fe(k) ? 'dính rồi!' : 'không dính.'}`, sot: k => `Ngoài bãi vẫn còn ${O[k].t}.`,
    phi: k => `${cap(O[k].t)} không phải kim loại.`, roi: k => `Ơ, ${O[k].t} rơi mất rồi!`, giu: n => `Nam châm này giữ được ${N[n]} con ốc.`,
  };
  const T = {
    bat: 'Con chạy tới bật cần cẩu lên nhé.',
    doan: 'Con đoán trước, rồi cẩu thử cho con xem.', doan2: 'Món này có dính nam châm không?', doan3: 'Sắt, nhôm, đồng, vàng đều là kim loại. Con đoán kỹ nhé.',
    lai: 'Con giẫm vào ô để lái cẩu, gom hết đồ sắt nhé.', pin: 'Mỗi lần thả là tốn một cục pin.', pin3: 'Pin chỉ vừa đủ. Con đoán trước rồi hãy thả nhé.', het: 'Hết pin rồi!', sach: 'Gom hết đồ sắt rồi!',
    lau: 'Bãi sạch quá! Để Thỏ lau nam châm nhé.', bay: 'Ối ối! Thỏ bay lên trời rồi! Cứu Thỏ với!', ai: 'Vật nào của Thỏ bị nam châm hút?', tui: 'Ngoài cờ lê, trong túi Thỏ còn vật nào bị hút?', bich: 'Bịch! Hú hồn! Cám ơn con cứu Thỏ!',
    xe: 'Gió thổi mấy món sang Công Trường. Con lên xe tải nhé.', nhat: 'Con cầm nam châm, nhặt hết đồ sắt nhé.', nhat3: 'Ở đây có đồ kim loại mà nam châm không hút.', nhat3b: 'Con nhặt hết những món đó nhé.', tay: 'Món này dính nam châm, để cẩu làm.',
    ve: 'Đủ đồ rồi! Mình về lắp chú chó sắt nhé.',
    yeu: 'Nam châm khoẻ hơn thì giữ được nhiều ốc hơn.', yeuB: 'Con đi từ nam châm yếu nhất đến khoẻ nhất nhé.', khoe: 'Con đi từ nam châm khoẻ nhất đến yếu nhất nhé.', con1: 'Vẫn còn nam châm giữ ít ốc hơn.', con2: 'Vẫn còn nam châm giữ nhiều ốc hơn.', okYeu: 'Mình gắn nam châm khoẻ nhất lên chó sắt nhé.', okKhoe: 'Nam châm to chưa chắc đã khoẻ hơn đâu.',
    lap: 'Trên mình chó sắt có nam châm.', lapB: 'Con giẫm vào ô để đổi món, món nào cũng phải dính nhé.',
    gau: 'Gâu gâu! Gâu gâu!', hut: 'Ối! Chó sắt dính vào cờ lê của Thỏ rồi!',
  };
  const story = h => [`${h} ơi, gió thổi phụ tùng bay khắp bãi rồi!`, 'Con làm thợ lái cần cẩu nam châm giúp Thỏ nhé?'], end = 'Chó sắt thích con lắm. Cám ơn thợ cẩu nhí!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const uMag = (x, y, k = 1, ry = 0) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(${ry})"><path d="M-40 34V-2A40 40 0 0 1 40 -2V34H16V-2A16 16 0 0 0 -16 -2V34Z" fill="#ff4d5e" ${st}/><path d="M-40 16H-16V34H-40ZM16 16H40V34H16Z" fill="#eef3f9" ${st}/></g>`;
  const nut = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-20 0L-10 -17H10L20 0L10 17H-10Z" fill="#9fb0c8" ${st}/><circle r="7" fill="#fffaf0" ${st}/></g>`;
  const YES = svg(130, 150, 128, uMag(65, 48) + nut(37, 100) + nut(93, 100) + '<path d="M44 132L60 146L90 122" fill="none" stroke="#3cb043" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>');
  const NO = svg(130, 150, 128, uMag(65, 48) + '<path d="M24 142H106" stroke="#2b2140" stroke-width="5" stroke-linecap="round"/><path d="M52 100L78 126M78 100L52 126" stroke="#f0344b" stroke-width="12" stroke-linecap="round"/>');
  const strong = (n, k, px, max) => svg(130, 104 + Math.ceil(max / 2) * 32, px, uMag(65, 52, k) + range(0, n - 1).map(i => nut(n === 1 ? 65 : (i % 2 ? 93 : 37), 52 + 34 * k + 17 + Math.floor(i / 2) * 32, .92)).join(''));
  const battery = (n, max) => svg(34 * max + 26, 60, 34 * max + 26, `<rect x="4" y="6" width="${34 * max + 8}" height="48" rx="10" fill="#fffaf0" ${st}/><path d="M${34 * max + 19} 22V38" ${st} stroke-width="9"/>` + range(0, max - 1).map(i => `<rect x="${12 + i * 34}" y="14" width="26" height="32" rx="5" fill="${i < n ? '#7ed957' : '#e4dccb'}"/>`).join(''));
  // hình chó nhỏ, tô đỏ chỗ cần lắp
  const dogPic = w => svg(120, 90, 104, `<path d="M20 44C6 40 4 26 10 16" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M20 44C6 40 4 26 10 16" fill="none" stroke="${w === 'duoi' ? '#ff4d5e' : '#dfe6f0'}" stroke-width="8" stroke-linecap="round"/><path d="M24 56V82M62 56V82" ${st} stroke-width="13"/><rect x="16" y="38" width="58" height="28" rx="12" fill="#c3cede" ${st}/><rect x="62" y="22" width="48" height="40" rx="12" fill="#c3cede" ${st}/><g fill="${w === 'tai' ? '#ff4d5e' : '#dfe6f0'}" ${st}><path d="M60 40V14H72V28Z"/><path d="M112 40V14H100V28Z"/></g><path d="M72 22V4H100V22Z" fill="${w === 'mu' ? '#ff4d5e' : '#dfe6f0'}" ${st}/><circle cx="78" cy="38" r="4" fill="${INK}"/><circle cx="96" cy="38" r="4" fill="${INK}"/><circle cx="87" cy="48" r="5" fill="${INK}"/>`);

  // ---------- vật lớn trong cảnh
  const JIB = 7.4;
  const mast = p => {
    p.box(0, 0, 0, 2.4, .5, 2.2, INK); for (const x of [-1, 1]) for (const z of [-1, 1]) p.box(x * .45, .4, z * .45, .18, 7.4, .18, '#ffcb45'); for (let i = 0; i < 6; i++) p.box(0, .9 + i * 1.05, .45, 1.15, .13, .1, '#ff9f2e', { rz: i % 2 ? .72 : -.72 });
    p.box(-9.6, JIB, .4, 19.2, .16, .16, '#ffcb45'); p.box(-9.6, JIB, -.4, 19.2, .16, .16, '#ffcb45'); p.box(-9.6, JIB + .75, 0, 19.2, .16, .16, '#ffcb45'); for (let i = 0; i < 16; i++) p.box(-.7 - i * 1.18, JIB + .02, .25, .11, .95, .11, '#ff9f2e', { rz: i % 2 ? .6 : -.6 });
    p.box(1.1, JIB - .2, 0, 1.9, .9, 1.3, '#5b6478'); p.cone(0, JIB + .7, 0, .5, 1.3, '#ff6f61', { seg: 8 });
    // buồng lái có mặt cười
    p.soft(0, 4.7, .55, 2.3, 2, 1.7, '#ff6f61', { b: .3 }); p.soft(0, 5.45, 1.32, 1.8, .95, .2, '#e2f7ff', { b: .08 }); for (const s of [-1, 1]) { p.ball(s * .4, 5.92, 1.44, .2, INK, { seg: 9 }); p.ball(s * .4 + .06, 6, 1.6, .07, '#ffffff', { seg: 6 }); } for (let i = -2; i <= 2; i++) p.box(i * .17, 4.98 + i * i * .035, 1.42, .2, .09, .07, INK, { flat: 1, rz: i * .25 });
  };
  const magnet = (p, s = 1) => p.at(0, 0, 0, 0, q => { q.raw(new q.T.TorusGeometry(.78, .34, 10, 18, PI), 0, 1, 0, 1, 1, 1, '#ff3b50'); for (const x of [-1, 1]) { q.cyl(x * .78, .42, 0, .34, .6, '#ff3b50', { seg: 12 }); q.cyl(x * .78, 0, 0, .35, .44, '#f3f6fb', { seg: 12 }); } }, s);
  const hook = p => { magnet(p); p.ring(0, 2.2, 0, .2, .08, INK, { seg: 10 }); };
  const crate = (c, c2, pic) => p => { p.box(0, 0, 0, 2.7, .2, 2, INK); for (const s of [-1, 1]) { p.box(s * 1.3, .1, 0, .14, 1.1, 2, c); p.box(0, .1, s * .95, 2.7, 1.1, .14, c); } p.box(0, 1.05, .97, 2.8, .16, .2, c2); p.box(0, 1.05, -.97, 2.8, .16, .2, c2); for (const s of [-1, 1]) p.box(s * 1.32, 1.05, 0, .2, .16, 2.1, c2); p.sign(0, .16, 1.06, svg(100, 90, 100, pic), { w: 1, h: .9, bg: 'none', board: false }); };
  // chó sắt: thân nhìn nghiêng, đầu quay ra trước, chỗ nào có nam châm thì có cục đỏ
  const knob = (p, x, y, z) => { p.ball(x, y, z, .2, '#ff3b50', { seg: 9 }); };
  const dogBody = p => {
    p.cyl(-1.6, 1.75, 0, .78, 2.9, '#6f8fbf', { rz: -PI / 2, seg: 18 }); for (const x of [-1.62, -.35, 1]) p.cyl(x, 1.75, 0, .86, .2, '#e6edf6', { rz: -PI / 2, seg: 18 });
    for (const x of [-1.1, .8]) for (const z of [-.45, .45]) { p.cyl(x, .2, z, .2, 1.1, '#9fb0c8', { seg: 10 }); for (const y of [.5, .8]) p.cyl(x, y, z, .26, .1, '#e6edf6', { seg: 10 }); p.soft(x + .08, 0, z + .08, .62, .32, .66, '#ff8a3d', { b: .12 }); }
    p.cyl(1.25, 2, .1, .36, .8, '#9fb0c8', { seg: 12, rz: -.35 }); p.cyl(1.4, 2.35, .25, .52, .2, '#ff4d5e', { seg: 14 }); p.ball(1.4, 2.25, .85, .2, GOLD, { seg: 9 });
    p.soft(1.55, 2.55, .45, 1.9, 1.5, 1.4, '#a9bbd6', { b: .3 }); p.soft(1.55, 2.65, 1.25, 1.05, .68, .65, '#e6edf6', { b: .2 }); p.ball(1.55, 3.27, 1.62, .2, INK, { seg: 10, sy: .8 }); p.box(1.55, 2.85, 1.58, .5, .07, .05, INK, { flat: 1 }); p.soft(1.68, 2.62, 1.52, .3, .26, .1, '#ff8fab', { b: .04 });
    for (const s of [-1, 1]) { p.cyl(1.55 + s * .48, 3.5, 1.08, .3, .14, INK, { rx: PI / 2, seg: 14 }); p.cyl(1.55 + s * .48, 3.5, 1.2, .22, .06, '#7f8da6', { rx: PI / 2, seg: 12, flat: 1 }); knob(p, 1.55 + s * .95, 3.75, .3); }
    knob(p, 1.55, 4.08, .35); knob(p, -1.75, 2.05, 0); p.sign(-.3, 1.4, .9, '⭐', { w: .8, h: .8, bg: 'none', board: false });
  };
  const eyes = p => { for (const s of [-1, 1]) { p.cyl(1.55 + s * .48, 3.5, 1.26, .23, .05, '#ffe14d', { rx: PI / 2, seg: 14, flat: 1 }); p.ball(1.55 + s * .48, 3.5, 1.33, .11, INK, { seg: 8 }); p.ball(1.6 + s * .48, 3.57, 1.43, .045, '#ffffff', { seg: 5 }); } };
  const cloth = p => { for (let i = 0; i < 6; i++) p.box(0, i * .22, Math.sin(i * 1.1) * .1, .75, .24, .12, i % 2 ? '#ffffff' : '#ff8fb0', { flat: 1 }); for (let i = 0; i < 4; i++) p.box(-.27 + i * .18, 1.32, 0, .09, .22, .08, '#ff5d86', { flat: 1 }); };
  // chỗ lắp: vẽ quanh cục nam châm, gốc ở đó
  const SLOT = { tai: { at: [1.55, 3.7, .3] }, duoi: { at: [-1.75, 1.95, 0], rz: .65 }, mu: { at: [1.55, 4.02, .35], rz: PI } };
  const fit = (s, k) => p => { const b = k === 'khan' ? cloth : O[k].b; if (s === 'tai') { for (const x of [-1, 1]) p.at(x * (k === 'tat' ? 1.25 : 1.12), 0, 0, x < 0 && k === 'tat' ? PI : 0, b, .82); } else if (s === 'mu') p.at(0, 0, 0, 0, b, .95); else b(p); };
  O.khan = { t: 'khăn vải', m: 'vai', h: 1.5, b: cloth };

  async function steps(m, lv) {
    const L1 = lv === 1, L3 = lv === 3, g = C.blocks.garage, gx = g.x, gz = g.z, Z = gz + 1.5, P = C.player, tho = m.npc('ngarage'), RED = gx + 8.2, BLUE = gx - 8.8;
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    m.clean(() => { if (tho) { tho.y = 0; tho.x = tho.home.x; tho.z = tho.home.z; tho.yaw = tho.home.yaw; } });

    // ---------- cần cẩu: xe con chạy trên tay cẩu, dây, nam châm, vật đang dính
    m.prop(mast, gx + 11, 0, Z, { sr: 1.6 }); m.prop(crate('#ff5d5d', '#ffc9c9', uMag(50, 40, .9) + nut(28, 78, .5) + nut(72, 78, .5)), RED, 0, Z, { sr: 1.6 }); m.prop(crate('#4a94ea', '#cfe6ff', uMag(50, 34, .7) + '<path d="M36 68L64 88M64 68L36 88" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'), BLUE, 0, Z, { sr: 1.6 });
    const cab = m.prop(p => { p.soft(0, 0, 0, 1.2, .5, 1.2, INK, { b: .1 }); for (const s of [-1, 1]) p.cyl(s * .35, .38, .62, .2, .1, '#ffcb45', { rx: PI / 2, seg: 10 }); }, RED, JIB - .5, Z, { shadow: false }), mag = m.prop(hook, RED, 4.6, Z, { sr: 1 }), rope = m.prop(p => p.cyl(0, 0, 0, .07, 1, INK, { seg: 6 }), RED, 5, Z, { shadow: false });
    const cr = { x: RED, y: 5, it: null, sway: 0 }, UP = 4.7;
    const put = (x, y) => { cr.x = x; cr.y = y; cab.g.position.x = x; mag.g.position.set(x, y + .14, Z); mag.g.rotation.z = cr.sway; rope.g.position.set(x, y + 2.45, Z); rope.g.scale.y = Math.max(.1, JIB - .4 - y - 2.3); if (cr.it) { cr.it.g.position.set(x, y + .14 - cr.it.h, Z); cr.it.g.rotation.z = cr.sway; } };
    const to = async (x, y, ms) => { const a = cr.x, b = cr.y; await m.tween(ms, u => { cr.sway = Math.sin(u * PI) * Math.max(-.16, Math.min(.16, (a - x) * .05)); put(a + (x - a) * u, b + (y - b) * u); }); }; put(RED, UP);
    const things = []; const thing = (k, x, z = Z, y = 0, s = 1.12) => { const r = m.prop(O[k].b, x, y, z, { s, sr: .7 }); r.k = k; r.h = O[k].h * s; things.push(r); return r; };
    const heap = { r: 0, b: 0 };
    // bỏ vào thùng: đỏ là đồ sắt, xanh là đồ không dính
    const slot = red => { const i = heap[red ? 'r' : 'b']++; return [(red ? RED : BLUE) + ((i % 3) - 1) * .75, .45 + Math.floor(i / 3) * .6, Z - .25 + (i % 2) * .4]; };
    const store = async (r, red, ms = 600) => { const [x, y, z] = slot(red); r.x = r.g.position.x; r.y0 = r.g.position.y; r.z = r.g.position.z; r.g.scale.setScalar(.82); r.g.rotation.z = (Math.random() - .5) * .7; await r.move(x, y, z, ms, 1.6); };
    // thả nam châm xuống vật r; trả lời có dính hay không
    const drop = async r => {
      const x = r ? r.g.position.x : cr.x; await to(x, (r ? r.g.position.y - .14 + r.h : 1.2) + .05, 480); if (!r) { await to(x, UP, 380); return false; }
      if (fe(r.k)) { cr.it = r; G.sfx('star'); await to(x, UP, 520); return true; }
      G.sfx('wrong'); await m.tween(420, u => { r.g.rotation.z = Math.sin(u * PI * 4) * .13; }); r.g.rotation.z = 0; await to(x, UP, 380); return false;
    };
    const deliver = async () => { const r = cr.it; await to(RED, UP, 700); cr.it = null; G.sfx('pop'); await store(r, true, 380); };

    // ---------- bật cẩu
    await m.go({ x: gx + 7, z: gz + 6.4 }, { say: T.bat, icon: '🧲', r: 2.8 }); hold(); m.shot({ x: gx + 4, z: Z, y: 3.4, yaw: 0, dist: 15, pitch: .3 }); G.sfx('star'); await to(gx + 2, 2, 700); await to(gx + 3, UP, 500); await to(gx, UP, 400); free();

    // 1. ĐOÁN RỒI THỬ
    {
      const ks = L1 ? [...some(FE, 2), ...some(MEM, 2)] : lv === 2 ? (x => [...some(FE, x), ...some(MEM, 5 - x)])(pick([2, 3])) : [...some(FE, 2), ...some(KL, 2), pick(MEM)]; let r = null;
      const table = m.prop(p => { p.cyl(0, 0, 0, 1.2, .5, '#ffffff', { seg: 20, r2: 1.05 }); p.cyl(0, .5, 0, 1.25, .12, '#ffd23f', { seg: 20 }); }, gx, 0, Z), item = k => ({ k, bin: fe(k) ? 'co' : 'ko', build: q => q.at(0, .1, 0, 0, O[k].b, 1.05) });
      const test = async k => { m.carry(null); r = thing(k, gx, Z, .62); const x = await drop(r); return x; };
      await m.sort({ key: 'doan-thu-' + lv, label: L3 ? 'Đoán: kim loại nào nam châm hút' : 'Đoán vật nam châm hút hay không', gap: 9, shot: { y: 2.6, dist: 19, pitch: .42, z: gz + 5 }, keep: true, bins: [{ id: 'co', html: YES, color: '#b7ec9c' }, { id: 'ko', html: NO, color: '#ffb98a' }], items: G.shuffle(ks).map(item),
        ask: L3 ? [T.doan3, T.doan2] : [T.doan, T.doan2], show: it => m.say(S.day(it.k)),
        explain: async it => { const t = m.say([S.kq(it.k), MAT[O[it.k].m]]); t.catch(() => {}); await test(it.k); await t; cr.it = null; r.remove(); await to(gx, UP, 200); m.carry(item(it.k)); },
        placed: async it => { const t = m.say(S.kq(it.k)); t.catch(() => {}); if (await test(it.k)) await deliver(); else { await store(r, false); } await t; to(gx, UP, 400).catch(() => {}); } });
      table.remove();
    }

    // 2. TỰ LÁI CẨU: mức 1 thử thoải mái, mức 2 dư một pin, mức 3 vừa đủ pin và có kim loại không dính
    {
      const nf = L1 ? 3 : pick([3, 4]), n = L1 ? 5 : 6, no = n - nf, ks = G.shuffle([...some(FE, nf), ...(L3 ? [...some(KL, Math.min(2, no)), ...some(MEM, no - Math.min(2, no))] : some(MEM, no))]), xs = range(0, n - 1).map(i => gx - (L1 ? 5.4 : 5.7) + i * (L1 ? 2.75 : 2.28));
      const max = L1 ? 0 : lv === 2 ? nf + 1 : nf; let pin = max, c = Math.floor(n / 2), row = ks.map((k, i) => ({ k, x: xs[i], r: thing(k, xs[i], Z, 0, 1.3), in: false })), h0 = heap.r, lab = null, busy = false;
      const draw = () => { if (lab) lab.el.firstChild.innerHTML = battery(pin, max); }, left = () => row.filter(o => fe(o.k) && !o.in), lay = o => { o.in = false; o.r.g.position.set(o.x, .14, Z); o.r.g.scale.setScalar(1.3); o.r.g.rotation.z = 0; o.r.x = o.x; o.r.z = Z; o.r.y0 = .14; };
      const quick = o => { const [x, y, z] = slot(true); o.in = true; o.r.g.position.set(x, y + .14, z); o.r.g.scale.setScalar(.82); }, reset = () => { cr.it = null; heap.r = h0; row.forEach(lay); pin = max; draw(); c = Math.floor(n / 2); put(xs[c], UP); };
      const step = d => async () => { if (busy) return; busy = true; try { c = Math.max(0, Math.min(n - 1, c + d)); await to(xs[c], UP, 300); } finally { busy = false; } };
      const grab = async talk => {
        const o = row[c]; if (o.in) { await drop(null); return; }
        if (max && !pin) { G.sfx('wrong'); m.say([T.het, m.T.tick]).catch(() => {}); return; } if (max) { pin--; draw(); }
        if (talk) m.say(S.kq(o.k)).catch(() => {}); if (await drop(o.r)) { await deliver(); o.in = true; await to(xs[c], UP, 450); }
        if (talk && !left().length) m.say([T.sach, m.T.tick]).catch(() => {}); else if (talk && max && !pin) m.say([T.het, m.T.tick]).catch(() => {});
      };
      if (max) { lab = m.label('<div class="CT-c item"></div>', { x: gx - 7.4, y: 5.6, z: Z }, { far: 300, ref: 20, max: 1 }); draw(); } to(xs[c], UP, 300).catch(() => {});
      await m.make({ key: 'lai-cau-' + lv, label: `Gom ${nf} món sắt trong ${n} món`, shot: { z: -3.6, y: 3, dist: 19, pitch: .44 }, okAt: [7.8, 3.7],
        build: api => { api.pad(-3.8, .1, '⬅️', step(-1), { color: '#8fd3ff', y: 1 }); api.pad(0, .1, svg(130, 118, 84, uMag(65, 42) + '<path d="M65 74V108M50 94L65 110L80 94" fill="none" stroke="#2b2140" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'), async () => { if (busy) return; busy = true; try { await grab(true); } finally { busy = false; } }, { color: '#ff9fb2', y: 1 }); api.pad(3.8, .1, '➡️', step(1), { color: '#8fd3ff', y: 1 }); },
        check: () => !left().length || { k: left()[0].k }, reset, wrong: () => { reset(); left().slice(1).forEach(quick); pin = 0; draw(); },
        solve: async fast => { reset(); for (const o of row.filter(o => fe(o.k))) { const i = row.indexOf(o); while (c !== i) await step(Math.sign(i - c))(); await grab(fast); } },
        ask: L1 ? T.lai : [T.lai, L3 ? T.pin3 : T.pin], explain: e => [S.sot(e.k), MAT.sat] });
      if (lab) lab.remove(); hold(); G.sfx('pop'); await Promise.all(row.filter(o => !o.in).map((o, i) => store(o.r, false, 500 + i * 130)));
    }

    // ---------- bất ngờ: Thỏ đeo cờ lê sắt nên bị hút lên trời
    hold(); m.shot({ x: gx, z: Z + .6, y: 2.8, yaw: 0, dist: 12.5, pitch: .24 }); C.pal.spot = { x: gx + 6, z: gz + 6 }; const wk = m.walk(gx - 4.4, gz + 5.6); wk.catch(() => {}); to(gx, UP, 500).catch(() => {});
    { const t = m.say(T.lau); t.catch(() => {}); const w = m.npcTo('ngarage', gx, Z + .75, 7); w.catch(() => {}); await Promise.race([w, m.nap(3500)]); await t; await wk; }
    if (tho) { tho.to = null; tho.x = gx; tho.z = Z + .75; } P.yaw = 2.3; await to(gx, 1.25, 420); G.sfx('star'); tho.anim = 'cheer'; { const t = m.say(T.bay); t.catch(() => {}); await m.tween(900, u => { tho.y = u * 2.5; put(gx, 1.25 + u * 2.5); }); await t; }
    let fly = true; const sway = t => { if (!fly) return; tho.anim = 'cheer'; const d = Math.sin(t * 2.6) * .55; tho.x = gx + d; tho.y = 2.5; tho.yaw = 0; cr.sway = -Math.sin(t * 2.6) * .09; put(gx + d, 3.75); }; C.W.ticks.add(sway); m.clean(() => C.W.ticks.delete(sway));

    // 3. SUY LUẬN: vật nào của Thỏ bị hút
    {
      const good = L1 ? 'cole' : lv === 2 ? pick(['cole', 'khoa', 'oc']) : pick(['khoa', 'oc', 'dinh']), bad = L1 ? ['carot', pick(['bong', 'hop'])] : lv === 2 ? ['carot', pick(['tat', 'ung', 'thiago'])] : some(['lon', 'nhan', 'chuong', 'ong'], 2);
      await m.choose({ key: 'cuu-tho-' + good, label: `Vật bị hút: ${O[good].t}`, gap: 5.4, shot: { y: 3, dist: 17, pitch: .32, z: gz + 5 }, options: [good, ...bad].map(k => ({ ok: k === good, k, y: 2.9, build: q => q.at(0, .22, 0, 0, O[k].b, 1.4) })), ask: () => m.say(L3 ? T.tui : T.ai),
        explain: o => [S.day(o.k), MAT[O[o.k].m]], after: async () => { fly = false; m.shot({ x: gx, z: Z + .6, y: 2.4, yaw: 0, dist: 12.5, pitch: .26 }); G.sfx('pop'); await m.tween(380, u => { tho.y = 2.5 * (1 - u * u); }); await m.tween(300, u => { tho.y = Math.sin(u * PI) * .6; }); tho.y = 0; tho.anim = 'idle'; to(RED - 2.4, UP, 800).catch(() => {}); await m.say(T.bich); } });
      cr.sway = 0;
    }

    // ---------- lái xe tải sang Công Trường
    const B = C.blocks.build, bx = B.x, bz = B.z; free(); await m.ride('truck', { say: T.xe }); const xe = P.car; m.npcTo('ngarage', gx - 9.6, gz - 1.2, 6).catch(() => {}); await m.go({ x: bx - 21, z: bz + 7 }, { icon: '🧲', r: 5.5 }); m.unride();

    // 4. NHẶT: đội nam châm chạy tới đồ sắt. Mức 3: nhặt kim loại không dính
    {
      const got = [], arm = () => m.carry({ build: p => { p.at(0, .1, 0, 0, q => { q.raw(new q.T.TorusGeometry(.62, .27, 9, 16, PI).rotateZ(PI), 0, .85, 0, 1, 1, 1, '#ff3b50'); for (const s of [-1, 1]) { q.cyl(s * .62, .8, 0, .27, .4, '#ff3b50', { seg: 12 }); q.cyl(s * .62, 1.2, 0, .28, .3, '#f3f6fb', { seg: 12 }); } got.forEach((k, i) => q.at([-.62, .62, 0, 0][i], [1.5, 1.5, 1.75, 2.4][i], 0, 0, O[k].b, .62)); }); } }); if (!L3) arm();
      const item = (k, ok) => ({ ok, k, build: q => q.at(0, .05, 0, 0, O[k].b, 1.4) }), items = L3 ? [...some(KL, 3).map(k => item(k, true)), ...some(FE, 2).map(k => item(k, false)), ...some(MEM, 2).map(k => item(k, false))] : [...some(FE, L1 ? 3 : 4).map(k => item(k, true)), ...some(MEM, 3).map(k => item(k, false))];
      await m.collect({ key: L3 ? 'kim-loai-khong-dinh' : 'nhat-do-sat', label: L3 ? 'Kim loại nam châm không hút' : 'Nhặt đồ bằng sắt', at: 'build', items, ask: L3 ? [T.nhat3, T.nhat3b] : T.nhat,
        explain: o => (L3 ? (fe(o.k) ? [S.day(o.k), T.tay] : [S.day(o.k), S.phi(o.k)]) : [S.kq(o.k), MAT[O[o.k].m]]), found: o => { if (!L3) { got.push(o.k); arm(); } return m.say(S.kq(o.k)); } });
      m.carry(null);
    }

    // ---------- chở đồ về gara
    const at = xe ? { x: xe.x, z: xe.z } : { x: bx - 21, z: bz + 7 }; if (xe) { C.W.garage = C.W.garage.filter(c => c !== xe); C.scene.remove(xe.g); } free(); await m.ride('truck', { say: T.ve, at }); await m.go({ x: gx + 21, z: gz + 7 }, { icon: '🔧', r: 5.5 }); const xe2 = P.car; m.unride(); await m.go({ x: gx + 1, z: gz + 11 }, { icon: '🔧' }); if (xe2) { C.W.garage = C.W.garage.filter(c => c !== xe2); C.scene.remove(xe2.g); }

    // 5. (mức 2, 3) nam châm nào khoẻ hơn: đếm số ốc nó giữ được. Mức 3: to nhỏ đánh lừa
    if (!L1) {
      const ns = lv === 2 ? pick([[1, 3, 5], [2, 4, 6], [1, 4, 6], [2, 5, 7]]) : pick([[2, 4, 6, 8], [1, 3, 5, 7], [2, 3, 5, 6], [3, 4, 6, 8]]), ord = L3 ? ns.slice().reverse() : ns, big = L3 ? [.72, .86, 1.02, 1.18] : [1, 1, 1];
      await m.order({ key: 'khoe-' + ord.join('-'), label: `Nam châm giữ ${ord.join(', ')} con ốc`, shot: { y: 5, dist: L3 ? 21 : 19.5, pitch: .4 }, items: ord.map((n, i) => ({ n, pos: i, y: 2.6, html: strong(n, big[i], L3 ? 118 : 128, ns[ns.length - 1]) })), ask: [T.yeu, L3 ? T.khoe : T.yeuB], explain: o => [S.giu(o.n), L3 ? T.con2 : T.con1], brief: (o, p) => [S.giu(o.n), S.giu(ord[p])], after: L3 ? T.okKhoe : T.okYeu });
    }

    // 6. LẮP CHÓ SẮT: chọn tai, đuôi, mũ dính được nam châm
    const dx = gx + .2, dz = gz + 2.6, dog = m.prop(dogBody, dx, 0, dz, { sr: 2.2, s: 1.12 }), sl = L1 ? ['duoi', 'tai'] : ['duoi', 'mu', 'tai'], part = {}, now = {};
    const OPT = L1 ? { duoi: ['khan', 'loxo'], tai: ['thiago', 'thia'] } : lv === 2 ? { duoi: ['khan', 'thiago', 'loxo'], mu: ['hop', 'xo', 'noi'], tai: ['tat', 'thiago', 'thia'] } : { duoi: ['khan', 'ong', 'loxo'], mu: ['xo', 'noid', 'noi'], tai: ['lon', 'thiago', 'thia'] };
    {
      const wear = (s, k) => { if (part[s]) { part[s].g.removeFromParent(); part[s].remove(); } const a = SLOT[s], r = (part[s] = m.prop(fit(s, k), 0, 0, 0, { shadow: false })); r.g.position.set(...a.at); if (s === 'mu') r.g.position.y += O[k].h * .95; r.g.rotation.z = a.rz || 0; dog.g.add(r.g); now[s] = k; };
      const seq = {}; for (const s of sl) seq[s] = L1 ? OPT[s] : [...G.shuffle(OPT[s].slice(0, 2)), OPT[s][2]]; const reset = () => sl.forEach(s => wear(s, seq[s][0])), next = s => async () => { const l = seq[s], k = l[(l.indexOf(now[s]) + 1) % l.length]; wear(s, k); m.say(S.day(k)).catch(() => {}); await m.tween(260, u => { part[s].g.scale.setScalar(.4 + .6 * u); }); };
      reset(); to(RED, UP, 500).catch(() => {});
      await m.make({ key: 'lap-cho-' + lv, label: 'Lắp chó sắt bằng đồ dính nam châm', shot: { z: -2.6, y: 2.6, dist: 18, pitch: .38 }, okAt: [7.4, 4],
        build: api => sl.forEach((s, i) => api.pad(L1 ? (i ? 3.4 : -3.4) : (i - 1) * 4.2, .4, dogPic(s), next(s), { color: ['#8fd3ff', '#ffd97a', '#b7ec9c'][i], y: .8 })),
        check: () => { const s = sl.find(s => !fe(now[s])); return !s || { s, k: now[s] }; }, reset, wrong: () => { sl.forEach(s => wear(s, seq[s][seq[s].length - 1])); wear(sl[1], seq[sl[1]][0]); }, solve: async fast => { for (const s of sl) { while (!fe(now[s])) { await next(s)(); if (!fast) await m.nap(900); } } },
        ask: [T.lap, T.lapB], explain: async e => { const t = m.say([S.roi(e.k), MAT[O[e.k].m]]); t.catch(() => {}); const q = part[e.s].g, x = q.position.x, y = q.position.y, z = q.position.z; await m.tween(260, u => { dog.g.rotation.z = Math.sin(u * PI * 4) * .06; }); dog.g.rotation.z = 0; await m.tween(600, u => { q.position.set(x, y + (.2 - y) * u * u, z + 1.5 * u); q.rotation.z += .08; }); G.sfx('pop'); await t; } });
    }

    // ---------- chó sống dậy, chạy tới Thỏ và dính luôn vào cờ lê
    hold(); m.shot({ x: dx, z: dz + .5, y: 2.6, yaw: 0, dist: 12.5, pitch: .24 }); C.pal.spot = { x: gx + 5.4, z: gz + 6 }; const e = m.prop(eyes, 0, 0, 0, { shadow: false }); e.g.position.set(0, 0, 0); dog.g.add(e.g); G.sfx('star');
    const wag = t => { if (part.duoi) part.duoi.g.rotation.z = .65 + Math.sin(t * 16) * .35; }; C.W.ticks.add(wag); m.clean(() => C.W.ticks.delete(wag)); m.walk(gx + 3.6, gz + 6.6).catch(() => {});
    { const t = m.say(T.gau, 'cho'); t.catch(() => {}); await m.tween(1300, u => { dog.g.rotation.z = Math.sin(u * PI * 10) * .09; dog.g.position.y = .14 + Math.abs(Math.sin(u * PI * 5)) * .3; }); dog.g.rotation.z = 0; await t; }
    if (tho) { tho.to = null; tho.x = gx - 7.6; tho.z = gz + 3.4; tho.yaw = 1.1; } m.shot({ x: gx - 3.6, z: gz + 3, y: 2.5, yaw: 0, dist: 14.5, pitch: .26 }); await dog.move(dx + 1.2, 0, dz, 350, .8); await dog.move(gx - 4.2, 0, gz + 3, 900, 1);
    G.sfx('star'); tho.anim = 'cheer'; { const t = m.say(T.hut); t.catch(() => {}); await m.tween(500, u => { tho.x = gx - 7.6 + u * .9; }); await dog.move(gx - 4.2, 0, gz + 3, 700, .7); await t; } G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => { const ks = Object.keys(O); return [...new Set([...Object.values(T), ...Object.values(MAT), ...ks.flatMap(k => [S.day(k), S.kq(k), S.sot(k), S.phi(k), S.roi(k)]), ...range(1, 8).map(S.giu)])]; };

  C.mission({ id: 'namcham2', kid: 'bum', area: 'kh', skill: 'kh.vatlieu', title: 'Thợ cẩu và chú Thỏ biết bay', icon: '🧲', giver: 'ngarage', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

