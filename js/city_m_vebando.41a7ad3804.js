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

