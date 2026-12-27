// Nhiệm vụ "Đội trưởng múa rồng" (g_quyluat), thay q_denday, q_thutu và q_traiphai. Bum dẫn con rồng đèn đi diễu hành:
// Hồi 1 (denday, Quảng Trường): mắc bóng đèn theo quy luật lên lưng rồng thì rồng thức dậy, nhưng rồng chưa có chân.
// Hồi 2 (thutu): các bạn thú xếp hàng, thứ nhất, thứ hai…, rồi chui vào làm chân cho rồng. Rồng nối đuôi Bum đi sang Chợ Trái Cây.
// Hồi 3 (traiphai): đầu rồng sang trái, đuôi rồng sang phải, vì Mèo Mun ở đuôi nhầm bên. Bum dạy mèo trái phải, trước sau, rồi cưỡi rồng bay.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, N = G.NUM, PI = Math.PI, INK = '#2b2140', GOLD = '#ffd23f', hyp = Math.hypot, sin = Math.sin, cos = Math.cos;
  const mix = l => G.shuffle([...l]), some = (l, n) => mix(l).slice(0, n), one = l => mix(l)[0], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), cap = s => s[0].toUpperCase() + s.slice(1), bg = p => { p.catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'toan.thutu': 'Số thứ tự: thứ nhất, thứ hai…', 'toan.vitri': 'Vị trí: trái, phải, trên, dưới, ở giữa' });

  // ---------- câu của ba trò cũ, giữ nguyên từng chữ
  const D = {      // Dây Đèn Quy Luật
    fill: 'Con mắc tiếp đèn cho đúng quy luật nhé.', off: 'Bóng này chưa đúng quy luật.', group: 'Mình đọc từng nhóm nhé.', again: 'Hết một nhóm thì lặp lại từ đầu.', know: 'Con biết vì nhóm này lặp lại.', bright: 'Cả dây đèn sáng đều rồi!',
    road2: 'Trên phố, cứ hai đèn thì đèn thứ hai sáng. Con thắp tiếp nhé.', road5: 'Trên phố, cứ năm đèn thì đèn thứ năm sáng. Con thắp tiếp nhé.', lamp: 'Con chạm đèn số', count: 'Đèn này không sáng. Mình đếm giữa hai đèn sáng nhé.', cont: 'Con đếm tiếp như thế nhé.',
    bug: 'Có một bóng mắc sai quy luật. Con tìm bóng đó nhé.', fine: 'Bóng này đúng chỗ rồi.', cmp: 'Con so từng nhóm với nhóm đầu nhé.', fixed: 'Mình thay bóng đúng vào. Dây đèn lại đều rồi!',
    own: 'Con tự nghĩ một nhóm ba bóng, rồi lặp lại cho hết dây nhé.', one: 'Dây này chỉ có một màu. Con dùng từ hai màu trở lên nhé.', mine: 'Bóng này chưa giống nhóm đầu. Nhóm đầu của con là', wow: 'Con tự nghĩ ra quy luật rồi! Nhóm của con là', end: 'Cả phố sáng rực rồi! Con giỏi tìm quy luật lắm!',
  };
  const Q = {      // Đoàn Tàu Thú
    head: 'Bảng đỏ là đầu hàng. Mình đếm từ đó nhé.', tail: 'Lần này mình đếm từ cuối hàng, chỗ bảng xanh.', why: 'Con biết vì con đếm từ đầu hàng.', whyT: 'Con biết vì con đếm từ cuối hàng.', other: 'Chỗ đó là bạn khác rồi.', near: 'Con tìm bạn đứng sát bên nhé.',
    one: 'Bạn thứ mấy thì chỉ là một bạn thôi.', grp: 'Mấy bạn là đếm cả nhóm. Con đếm lại số vé nhé.', grpA: 'Con biết vì con đếm cả nhóm.', then: 'Sau đó bạn đội mũ đứng thứ mấy?', old: 'Đó là chỗ của bạn đội mũ lúc này.', side: 'Bạn ấy ở trước hay ở sau bạn đội mũ?',
    mid: 'Ai đứng giữa hai bạn đội mũ?', midW: 'Ở giữa thì mỗi bên có một bạn đội mũ.',
    inF: 'Con biết vì phía trước thêm một bạn.', inB: 'Con biết vì phía trước không thêm bạn nào.', outF: 'Con biết vì phía trước bớt một bạn.', outB: 'Con biết vì phía trước không bớt bạn nào.',
  };
  const V = {      // Mèo Mun Chuyển Nhà
    left: 'Phía này là bên trái.', right: 'Phía này là bên phải.', it: 'Món này', again: 'Con nghe lại nhé.', hands: 'Con nhìn hai bàn tay nhé.', step: 'Mèo đi nhầm từ chỗ này.', short: 'Mèo chưa đi hết lời dặn.',
    clue: 'Con xếp ba món theo lời tả nhé.', clueX: 'Câu này chưa đúng với kệ.', clueY: 'Kệ còn chỗ trống.', whyClue: 'Con biết vì cả hai câu đều đúng.', back: 'Con dắt mèo về chỗ lúc đầu nhé.', from: 'Lúc nãy mèo đi hai bước.', rev: 'Lúc về thì mèo đi ngược lại.',
  };
  const REV = { R: 'Sang phải thì về bằng cách sang trái.', L: 'Sang trái thì về bằng cách sang phải.', U: 'Lên trên thì về bằng cách xuống dưới.', D: 'Xuống dưới thì về bằng cách lên trên.' };
  const WHY = { L: 'Con biết vì đây là phía tay trái.', R: 'Con biết vì đây là phía tay phải.', in: 'Con biết vì cái hộp bao quanh món này.', front: 'Con biết vì món này che cái hộp.', back: 'Con biết vì cái hộp che món này.' };
  const BOX = { in: 'ở trong cái hộp.', front: 'ở phía trước cái hộp.', back: 'ở phía sau cái hộp.' };
  const ORD = ['', 'nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám'], PET = { meo: 'mèo', tho: 'thỏ', gau: 'gấu', cho: 'chó', ga: 'gà', ech: 'ếch', bo: 'bò', ho: 'hổ', khi: 'khỉ', lon: 'lợn' }, PETS = Object.keys(PET), SEAT = PETS.slice(0, 4), MOVE = ['bo', 'ho', 'khi'];
  const other = l => { const no = l.includes('gau') ? 'khi' : l.includes('khi') ? 'gau' : one(['gau', 'khi']); return PETS.filter(k => k !== no && !l.includes(k)); };      // gấu và khỉ cùng màu nâu: không đứng chung một hàng
  const ord = k => `Thứ ${ORD[k]}.`, find = k => `Con tìm bạn đứng thứ ${ORD[k]} nhé.`, before = a => `Ai đứng ngay trước bạn ${PET[a]}?`, behind = a => `Ai đứng ngay sau bạn ${PET[a]}?`, nhom = k => `Con phát vé cho ${N[k]} bạn.`, kth = k => `Con chỉ phát vé cho bạn thứ ${ORD[k]}.`, enter = a => `Bạn ${PET[a]} sắp chen vào hàng.`, leave = a => `Bạn ${PET[a]} sắp rời hàng.`;
  const TOY = { bong: 'quả bóng', gau: 'gấu bông', xe: 'ô tô', chuoi: 'quả chuối', sach: 'quyển sách', mu: 'cái mũ', ken: 'cái kèn' }, MARK = { cay: 'cái cây', meo: 'con mèo', den: 'cái đèn' }, TS = Object.keys(TOY), MS = Object.keys(MARK), nameOf = o => TOY[o] || MARK[o];
  const DIR = { L: { v: [-1, 0], near: 'bên trái', go: 'sang trái' }, R: { v: [1, 0], near: 'bên phải', go: 'sang phải' }, U: { v: [0, -1], go: 'lên trên' }, D: { v: [0, 1], go: 'xuống dưới' } };
  const put = o => `Con đặt ${nameOf(o)}`, who = o => cap(nameOf(o)), near = (d, m) => `ở ngay ${DIR[d].near} ${nameOf(m)}.`, side = (d, m) => `ở ${DIR[d].near} ${nameOf(m)}.`, go = d => `Mèo đi ${DIR[d].go}.`, then = d => `Rồi mèo đi ${DIR[d].go}.`;
  const COL = { do: ['đỏ', '#ff3b48'], vang: ['vàng', '#ffd21f'], xanh: ['xanh', '#2f9bff'], tim: ['tím', '#a45cff'] }, CS = Object.keys(COL), chose = x => `Con chọn bóng ${COL[x][0]}.`;
  const by = k => `Mỗi lần thêm ${N[k]}.`, why = k => `Con biết vì mỗi lần thêm ${N[k]}.`;

  // ---------- câu mới
  const T = {
    vai: 'Con làm đội trưởng múa rồng giúp bác nhé?', ngu: 'Rồng đèn đang ngủ khì. Đèn đúng hết thì rồng mới dậy!', how: 'Con ôm giỏ đèn, rồi tới ô trống để mắc lên lưng rồng.', trong: 'Vẫn còn chỗ chưa có đèn, con ạ.',
    day: 'Rồng dậy rồi! Ơ, mà rồng chưa có chân!', hang: 'Các bạn xếp hàng xin làm chân cho rồng kìa.', fr: 'Phía trước là phía đầu hàng.', bk: 'Phía sau là phía cuối hàng.', di: 'Rồng có chân rồi! Con dẫn rồng sang Chợ Trái Cây nhé.', toi: 'Phố tối quá, rồng không thấy đường!',
    keo: 'Ơ kìa! Đầu rồng sang trái, mà đuôi rồng sang phải!', meo: 'Meo! Tớ là Mèo Mun. Tớ cứ nhầm trái với phải!', mau: 'Con bày đồ làm mẫu cho mèo xem nhé.', dem: 'Đèn này không sáng. Mình đếm từ đèn số một nhé.', ke: 'Con lấy từng món, rồi đặt lên kệ nhé.', dat: 'Con dắt mèo tập đi từng ô nhé.', nho: 'Meo! Tớ nhớ trái phải rồi. Cảm ơn cậu!', moi: 'Rồng muốn mặc áo đèn thật đẹp để bay.',
    treo: 'Rồng mời con lên lưng đó. Con lại gần nhé!', bay: 'Oa! Rồng đèn biết bay thật kìa!', lai: 'Meo! Rẽ trái nào! Đúng bên trái luôn!',
  };
  const story = h => [`${h} ơi, tối nay phố mình có diễu hành múa rồng!`, T.vai], end = 'Tặng con chiếc mũ rồng vàng. Cảm ơn đội trưởng tí hon!';

  // ---------- bóng đèn: mỗi màu một dáng. Gốc ở đui đèn
  const bulb = (p, x, s = 1) => p.at(0, 0, 0, 0, q => {
    q.cyl(0, -.12, 0, .26, .3, '#6b6685', { seg: 8 }); const c = x && COL[x][1];
    if (!x) { q.ball(0, .7, 0, .56, '#f4f1ff', { seg: 12, flat: 1 }); q.sign(0, .3, .6, '?', { w: .8, h: .8, bg: 'none', fg: '#6b6685', board: false }); }
    else if (x === 'do') q.ball(0, .74, 0, .66, c, { seg: 14, flat: 1 });
    else if (x === 'vang') { for (let i = 0; i < 5; i++) { const a = i * PI * .4; q.cone(sin(a) * .3, .85 + cos(a) * .3, 0, .33, .68, c, { seg: 4, rz: -a, flat: 1 }); } q.ball(0, .85, 0, .42, c, { seg: 10, flat: 1 }); }
    else if (x === 'xanh') { q.ball(0, .56, 0, .55, c, { seg: 12, flat: 1 }); q.cone(0, .78, 0, .5, .95, c, { seg: 12, flat: 1 }); }
    else { q.box(0, .15, 0, .95, 1.05, .95, c, { flat: 1 }); for (const y of [.12, 1.12]) q.box(0, y, 0, 1.1, .14, 1.1, GOLD, { flat: 1 }); }
    if (x) q.ball(-.24, .95, x === 'tim' ? .5 : .46, .1, '#ffffff', { seg: 6, flat: 1 });
  }, s);
  const basket = (x, high = 0) => p => { p.cyl(0, high, 0, .8, .75, '#d99a55', { r2: 1.02, seg: 14 }); p.ring(0, high + .75, 0, 1, .1, '#b9783a', { rx: PI / 2, seg: 16 }); for (const [a, b] of [[-.42, .2], [.42, .2], [0, -.35]]) p.at(a, high + .55, b, 0, q => bulb(q, x, .72)); };

  // ---------- rồng: thân dài theo trục z, đầu về phía +z
  const RED = ['#ff5a4d', '#ff8a34'], FEET = ['#ffb04d', '#ffffff', '#a8744a', '#6fd052', '#ffa3b8', '#e0b27a'];
  const segP = (i, legs) => p => {
    p.cyl(0, 1, -.95, .95, 1.9, RED[i % 2], { rx: PI / 2, seg: 16 }); p.ring(0, 1, .85, .97, .13, GOLD, { seg: 18 }); for (const s of [-1, 1]) { for (const z of [-.5, .25]) p.ball(s * .8, 1.25, z, .25, '#ffc24a', { seg: 7 }); p.cone(s * .45, 1.8, -.4, .2, .45, '#2fb58a', { seg: 5, rz: -s * .4 }); }
    p.cyl(0, 1.85, 0, .3, .2, '#6b6685', { seg: 8 });
    if (legs) for (const s of [-1, 1]) { p.cyl(s * .42, -.55, 0, .19, .75, FEET[i % 6], { seg: 7 }); p.soft(s * .42, -.66, .12, .42, .28, .68, ['#3f7fe8', '#ffd23f', '#57bf62', '#b05fc9'][i % 4], { b: .1 }); }
  };
  const headP = (wake, legs) => p => {
    p.ball(0, 1.55, -.1, 1.25, RED[0], { seg: 18 }); p.soft(0, .75, .75, 1.9, .95, 1.5, '#ff7a4a', { b: .3 }); p.soft(0, .42, .7, 1.7, .4, 1.35, '#c9303f', { b: .12 });
    for (const s of [-1, 1]) {
      p.ball(s * .45, 1.72, 1.3, .24, '#ffb03a', { seg: 9 }); p.ball(s * .45, 1.74, 1.5, .1, INK, { seg: 6 });
      p.ball(s * .6, 2.3, .62, .5, '#ffffff', { seg: 12 }); if (wake) { p.ball(s * .56, 2.32, 1.02, .24, INK, { seg: 10 }); p.ball(s * .5, 2.42, 1.22, .08, '#ffffff', { seg: 6 }); } else { p.ball(s * .6, 2.33, .64, .53, RED[0], { seg: 12 }); p.box(s * .6, 2.05, 1.12, .62, .08, .06, INK, { rz: s * .15 }); }
      p.cone(s * .62, 2.6, -.25, .24, 1.25, GOLD, { seg: 7, rz: -s * .35, rx: -.35 }); p.cone(s * 1.2, 1.7, -.3, .34, .9, '#2fb58a', { seg: 6, rz: -s * 1.2 }); p.cone(s * .55, .98, 1.42, .11, .28, '#ffffff', { seg: 5, rx: PI }); p.box(s * 1.15, 1.35, 1.25, 1, .08, .08, GOLD, { rz: s * .35 }); p.ball(s * .95, 1.35, .8, .2, '#ff9fb2', { seg: 7, sz: .6 });
    }
    for (let i = 0; i < 5; i++) p.cone((i - 2) * .32, .35, .95, .18, .55, '#2fb58a', { seg: 5, rx: PI * .9 }); for (let i = 0; i < 4; i++) p.cone(0, 2.55 - i * .3, -.45 - i * .28, .28, .7, '#2fb58a', { seg: 5, rx: -.6 });
    if (legs) for (const s of [-1, 1]) { p.cyl(s * .45, -.55, 0, .19, .95, '#ffffff', { seg: 7 }); p.soft(s * .45, -.66, .12, .42, .28, .68, '#b05fc9', { b: .1 }); }
  };
  const tailP = legs => p => { p.cone(0, 1, .95, .92, 2.5, RED[1], { rx: -PI / 2, seg: 14 }); for (const [x, y, z, r] of [[0, 1.05, -1.5, .5], [.36, 1.35, -1.8, .36], [-.36, 1.35, -1.8, .36], [0, 1.6, -2, .32]]) p.ball(x, y, z, r, '#2fb58a', { seg: 8 }); if (legs) for (const s of [-1, 1]) { p.cyl(s * .38, -.55, .35, .17, .8, '#5b5480', { seg: 7 }); p.soft(s * .38, -.66, .22, .36, .26, .6, '#5b5480', { b: .1 }); } };

  // ---------- các bạn thú, chân ở gốc, mặt về +z, cao chừng 2
  const FUR = { meo: ['#ffa53d', '#fff0d8'], tho: ['#fdf6f2', '#ffd3de'], gau: ['#96613a', '#e6bd8d'], cho: ['#ecc48e', '#fff6e6'], ga: ['#fff9ea', '#ffe9a8'], ech: ['#5fca4c', '#d8f5b4'], bo: ['#ffffff', '#ffb9c6'], ho: ['#ff8420', '#fff3df'], khi: ['#7d4d2c', '#f2cba2'], lon: ['#ff9db4', '#ffc9d6'], mun: ['#5b5480', '#8d86b5'] };
  const pet = (k, o = {}) => p => {
    const [c, l] = FUR[k]; p.ball(0, .62, 0, .58, c, { seg: 11, sy: 1.02 }); p.ball(0, .58, .26, .4, l, { seg: 9, sz: .85 }); p.ball(0, 1.45, .04, .64, c, { seg: 14, sy: .92 });
    for (const s of [-1, 1]) {
      p.ball(s * .28, .12, .22, .2, k === 'ga' ? '#ff9a2e' : c, { seg: 7, sy: .6, sz: 1.3 }); p.ball(s * .55, .75, .12, .16, k === 'bo' ? INK : c, { seg: 7, sy: 1.5, rz: s * .4 });
      if (k !== 'ech') { p.ball(s * .24, 1.54, .56, .115, k === 'mun' ? '#ffe14d' : INK, { seg: 8 }); p.ball(s * .24 + .03, 1.58, .66, .045, k === 'mun' ? INK : '#ffffff', { seg: 5 }); } p.ball(s * .44, 1.32, .45, .1, '#ff8fa8', { seg: 6, sz: .4 });
      if (k === 'meo' || k === 'mun') { p.cone(s * .38, 1.84, 0, .26, .52, c, { seg: 4, rz: -s * .22 }); p.cone(s * .37, 1.88, .09, .14, .3, '#ff9fb8', { seg: 4, rz: -s * .22 }); for (const j of [0, 1]) p.box(s * .56, 1.3 - j * .11, .5, .44, .035, .035, k === 'mun' ? '#ffffff' : INK, { rz: s * (.12 - j * .22) }); }
      if (k === 'tho') { p.ball(s * .22, 2.42, 0, .17, c, { seg: 8, sy: 3.3, rz: -s * .14 }); p.ball(s * .22, 2.42, .1, .09, '#ff9fb8', { seg: 7, sy: 4.4, rz: -s * .14 }); p.box(s * .07, 1.12, .62, .12, .17, .04, '#ffffff'); }
      if (k === 'gau') { p.ball(s * .46, 1.98, 0, .24, c, { seg: 9, sz: .6 }); p.ball(s * .46, 1.98, .1, .14, l, { seg: 7, sz: .6 }); }
      if (k === 'cho') p.ball(s * .64, 1.4, .04, .22, '#6d4426', { seg: 8, sy: 2, sz: .8, rz: s * .2 });
      if (k === 'ga') p.ball(s * .6, .7, -.05, .28, '#f0dfb8', { seg: 8, sy: 1.1, sz: 1.5 });
      if (k === 'ech') { p.ball(s * .36, 1.98, .15, .27, c, { seg: 9 }); p.ball(s * .36, 2, .32, .18, '#ffffff', { seg: 8 }); p.ball(s * .36, 2, .46, .1, INK, { seg: 7 }); }
      if (k === 'bo') { p.cone(s * .34, 1.95, 0, .12, .42, '#e8c88a', { seg: 6, rz: -s * .5 }); p.ball(s * .7, 1.6, 0, .24, INK, { seg: 7, sz: .5, sy: .6 }); }
      if (k === 'ho') { p.ball(s * .46, 1.96, 0, .22, c, { seg: 8, sz: .6 }); for (const j of [0, 1]) p.box(s * .56, 1.42 + j * .2, .3, .26, .08, .1, INK, { ry: s * .7 }); p.box(s * .5, .7 + 0, .28, .2, .08, .1, INK, { ry: s * .7 }); }
      if (k === 'khi') { p.ball(s * .68, 1.46, 0, .28, c, { seg: 9, sz: .5 }); p.ball(s * .7, 1.46, .1, .18, l, { seg: 7, sz: .5 }); }
      if (k === 'lon') { p.cone(s * .38, 1.88, .1, .21, .36, '#ff7a9e', { seg: 4, rz: -s * .45, rx: .3 }); p.ball(s * .09, 1.32, .8, .05, '#a5405d', { seg: 5 }); }
    }
    if (k === 'khi') p.ball(0, 1.42, .2, .5, l, { seg: 11, sy: .8 }), [-1, 1].forEach(s => p.ball(s * .22, 1.54, .66, .1, INK, { seg: 7 }));
    if (k === 'ga') { p.cone(0, 1.4, .58, .15, .4, '#ff9a2e', { seg: 5, rx: PI / 2 }); for (const [y, z, r] of [[2.04, .28, .17], [2.14, .06, .2], [2.04, -.16, .17]]) p.ball(0, y, z, r, '#ef3340', { seg: 7, sz: .8 }); p.ball(0, 1.16, .6, .13, '#ef3340', { seg: 6, sy: 1.4 }); }
    else if (k === 'lon') p.cyl(0, 1.32, .52, .23, .24, '#ff7a9e', { seg: 10, rx: PI / 2 }); else if (k === 'ech') p.box(0, 1.28, .6, .62, .06, .08, '#2c7a2a');
    else { p.ball(0, 1.28, .52, k === 'bo' ? .34 : .25, k === 'mun' ? '#cfc9ea' : k === 'bo' ? '#ffb9c6' : l, { seg: 9, sy: .74 }); if (k !== 'bo') p.ball(0, 1.38, .76, .09, k === 'meo' || k === 'mun' || k === 'tho' ? '#ff7f9f' : INK, { seg: 6 }); else for (const s of [-1, 1]) p.ball(s * .12, 1.32, .84, .05, INK, { seg: 5 }); }
    if (k === 'ho') for (const x of [-.18, 0, .18]) p.box(x, 1.9 - Math.abs(x) * .3, .32, .07, .22, .1, INK, { rx: -.5 }); if (k === 'bo') { p.ball(.3, .8, .38, .2, INK, { seg: 7 }); p.ball(-.3, 1.75, .36, .24, INK, { seg: 7 }); }
    if (k === 'meo' || k === 'mun' || k === 'ho' || k === 'khi') p.ball(-.5, .6, -.5, .13, c, { seg: 6, sy: 3.4, rz: .7 });
    if (o.hat) { const y = k === 'ech' ? 2.12 : 1.95; p.cyl(0, y, 0, .72, .1, '#2b2140', { seg: 14 }); p.cyl(0, y, 0, .44, .7, '#3b3560', { seg: 12 }); p.cyl(0, y + .1, 0, .46, .18, '#ff4d5e', { seg: 12 }); }
  };

  // ---------- đồ chơi, cây, đèn (rộng chừng 1,6)
  const TREE = p => { p.cyl(0, 0, 0, .45, .65, '#ff8f6b', { r2: .62, seg: 12 }); p.cyl(0, .5, 0, .12, .8, '#8a5a34', { seg: 7 }); p.ball(0, 1.6, 0, .72, '#4fb545', { seg: 10 }); p.ball(.42, 1.35, .15, .42, '#6cc95a', { seg: 8 }); p.ball(-.42, 1.4, .15, .42, '#6cc95a', { seg: 8 }); };
  const LAMP = p => { p.cyl(0, 0, 0, .6, .16, '#ff8a5c', { seg: 14 }); p.cyl(0, .1, 0, .1, 1.4, '#ffb347', { seg: 8 }); p.cyl(0, 1.2, 0, .8, .85, '#ffe14d', { r2: .42, seg: 14, flat: 1 }); };
  const THING = {
    cay: TREE, den: LAMP, meo: pet('mun'),
    bong: p => { p.ball(0, .75, 0, .75, '#ffffff', { seg: 14 }); for (const [x, y, z] of [[0, .75, .7], [.55, 1.2, .35], [-.55, 1.2, .35], [.5, .3, .42], [-.5, .3, .42], [0, 1.45, 0]]) p.ball(x, y, z, .22, INK, { seg: 7 }); },
    gau: p => p.at(0, 0, 0, 0, q => { q.ball(0, .55, 0, .5, '#c98a4b', { seg: 10 }); q.ball(0, 1.3, 0, .46, '#c98a4b', { seg: 11 }); for (const s of [-1, 1]) { q.ball(s * .36, 1.66, 0, .18, '#c98a4b', { seg: 7 }); q.ball(s * .48, .62, .15, .18, '#c98a4b', { seg: 7, sy: 1.4, rz: s * .5 }); q.ball(s * .32, .16, .4, .21, '#e8bd88', { seg: 7 }); q.ball(s * .16, 1.38, .41, .06, INK, { seg: 6 }); q.cone(s * .16, .92, .42, .14, .3, '#ff4d5e', { seg: 6, rz: s * PI / 2 }); } q.ball(0, 1.2, .38, .18, '#fff0d8', { seg: 8 }); q.ball(0, 1.25, .54, .06, INK, { seg: 6 }); }),
    xe: p => { p.soft(0, .3, 0, 2, .6, 1.1, '#ff4d5e', { b: .18 }); p.soft(-.05, .8, 0, 1.1, .55, 1, '#aee6ff', { b: .18 }); p.box(-.05, 1.32, 0, .95, .1, .9, '#ff4d5e'); for (const x of [-.6, .6]) for (const z of [-.52, .52]) p.cyl(x, .32, z - .08, .32, .16, INK, { rx: PI / 2, seg: 12 }), z > 0 && p.cyl(x, .32, z + .06, .14, .06, '#ffffff', { rx: PI / 2, seg: 8 }); p.ball(1, .6, .3, .12, GOLD, { seg: 6 }); },
    chuoi: p => { for (let i = 0; i < 7; i++) { const a = PI * (1.12 + i * .127), r = i === 0 || i === 6 ? .13 : .27 - Math.abs(i - 3) * .022; p.ball(cos(a) * .82, 1.15 + sin(a) * .82, 0, r, i === 0 || i === 6 ? '#8a5a34' : '#ffd92e', { seg: 8, sz: .95 }); } },
    sach: p => { p.at(0, .1, 0, 0, q => { q.box(0, 0, 0, 1.3, 1.5, .36, '#e0394a', { rx: -.25 }); q.box(.06, .06, .02, 1.2, 1.38, .3, '#ffffff', { rx: -.25 }); q.box(0, 0, .2, 1.3, 1.5, .06, '#e0394a', { rx: -.25 }); q.sign(0, .4, .22, '⭐', { w: .8, h: .8, bg: 'none', board: false, rx: -.25 }); }); },
    mu: p => { p.cyl(0, 0, 0, 1, .12, '#3b3560', { seg: 18 }); p.cyl(0, .1, 0, .6, 1, '#3b3560', { seg: 16, r2: .66 }); p.cyl(0, .14, 0, .64, .24, '#ff4d5e', { seg: 16 }); },
    ken: p => { p.cyl(-.9, .8, 0, .1, 1.3, '#ffc62e', { rz: -PI / 2, seg: 8 }); p.cone(1.15, .8, 0, .55, .95, '#ffc62e', { rz: PI / 2, seg: 14 }); p.ring(-.1, .62, 0, .34, .08, '#e8a51c', { seg: 14 }); for (const x of [-.3, -.1, .1]) p.cyl(x, .85, 0, .06, .32, '#ffffff', { seg: 6 }); p.cyl(0, 0, 0, .4, .22, '#b9783a', { seg: 10 }); },
  };
  const CRATE = p => { const w = 4.6, d = 3.4, a = '#d99a55', b = '#f0bd7c'; p.box(0, .1, 0, w, .14, d, '#c98540'); p.box(0, 0, -d / 2, w, 1.2, .18, a); for (const s of [-1, 1]) p.box(s * w / 2, 0, 0, .18, 1.2, d, a); for (const y of [.3, .75]) p.box(0, y, -d / 2 + .1, w, .3, .06, b); p.box(0, 0, d / 2, w, .5, .18, b); p.sign(0, .06, d / 2 + .12, '⭐', { w: .5, h: .4, bg: 'none', board: false }); };
  const SHELF = p => { const a = '#d99a55'; p.box(0, 0, 0, 14.6, .1, 3.8, '#c98540'); p.box(0, 0, -1.95, 14.8, 1.7, .2, a); p.box(0, 1.62, -1.85, 15.1, .16, .5, '#f0bd7c'); for (const x of [-7.35, 7.35]) p.box(x, 0, 0, .2, 1.1, 3.9, a); for (const x of [-2.3, 2.3]) p.box(x, 0, 0, .16, .4, 3.8, '#f0bd7c'); };
  const DISC = (c, r = 1.5) => p => { p.cyl(0, .1, 0, r, .14, INK, { seg: 24 }); p.cyl(0, .15, 0, r * .88, .14, c, { seg: 24, flat: 1 }); };
  const hand = d => `<svg viewBox="0 0 100 100"><g ${d === 'R' ? 'transform="translate(100 0) scale(-1 1)"' : ''}><path d="M22 56V30q0-7 7-7t7 7V18q0-7 7-7t7 7v-4q0-7 7-7t7 7v16-6q0-6 6-6t6 6v32l8-9q6-5 10 0t0 11L78 82q-6 12-24 12-32 0-32-38z" transform="translate(-4 0)" fill="${d === 'L' ? '#5fb4ff' : '#ff9a3d'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g></svg>`;

  const KIND = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2] }, rep = (u, n) => range(0, n - 1).map(i => u[i % u.length]);
  let shine = null; const glow = r => { shine = shine || new window.THREE.MeshBasicMaterial({ vertexColors: true }); r.g.traverse(o => { if (o.isMesh && o.material === C.mat()) o.material = shine; }); return r; };

  async function steps(m, lv) {
    const Z0 = C.blocks.plaza, K0 = C.blocks.market, giver = m.npc('thitruong'), M = 9, SP = 1.8;
    const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }, ear = C.el.querySelector('.CT-ear'), MEO = '🐈‍⬛';
    m.clean(() => { C.sky(C.DAY); if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
    const tranh = W.npcs.filter(n => /^nplaza[123]$/.test(n.id)), an = v => tranh.forEach(n => { n.hidden = v; }); m.clean(() => an(false)); an(true); const cho = W.npcs.filter(n => /^nmarket[123]$/.test(n.id)); m.clean(() => cho.forEach(n => { n.hidden = false; }));      // ba cư dân đứng ngay chỗ rồng nằm và chỗ xếp hàng: tạm lánh cho bé nhìn rõ
    const jump = (r, h = .8, ms = 320) => m.tween(ms, u => { r.g.position.y = r.y0 + sin(u * PI) * h; });

    // ================= con rồng: E[0] là đầu, E[1..9] là thân, E[10] là đuôi
    const E = range(0, M + 1).map(i => ({ i, x: 0, z: 0, y: 0, yaw: 0, off: i ? 2 + (i - 1) * SP : 0 })), bulbs = Array(M).fill(null); let legs = false, wake = false, walk = false, trail = null, ext = 0, fly = null;
    const draw = e => { if (e.r) e.r.remove(); e.r = m.prop(e.i === 0 ? headP(wake, legs) : e.i > M ? tailP(legs) : segP(e.i - 1, legs), e.x, 0, e.z, { sr: 1.2 }); };
    const light = (i, x) => { if (bulbs[i]) bulbs[i].remove(); const b = bulbs[i] = m.prop(p => bulb(p, x), 0, -9, 0, { shadow: false }); b.c = x; glow(b); b.t0 = C.now; };
    // vị trí nằm dài: đầu ở phía dir (1: phải, -1: trái)
    const lie = (cx, cz, dir, k = 1) => E.map(e => ({ x: cx + dir * (9 - e.off * k), z: cz, yaw: dir * (e.i ? PI / 2 : .75), y: 0 }));
    const set = l => E.forEach((e, i) => Object.assign(e, l[i])), move = async (l, ms, arc = 0) => { const a = E.map(e => ({ ...e })); await m.tween(ms, u => E.forEach((e, i) => { e.x = a[i].x + (l[i].x - a[i].x) * u; e.z = a[i].z + (l[i].z - a[i].z) * u; e.yaw = a[i].yaw + Math.atan2(sin(l[i].yaw - a[i].yaw), cos(l[i].yaw - a[i].yaw)) * u; e.y = a[i].y + (l[i].y - a[i].y) * u + sin(u * PI) * arc; })); };
    const back = off => { let ax = P.x, az = P.z; for (let i = trail.length - 1; i >= 0; i--) { const b = trail[i], d = hyp(b.x - ax, b.z - az); if (d > .001) { if (off <= d) return { x: ax + (b.x - ax) * off / d, z: az + (b.z - az) * off / d, yaw: Math.atan2(ax - b.x, az - b.z) }; off -= d; } ax = b.x; az = b.z; } return { x: ax, z: az }; };
    tick((t, dt) => {
      if (trail) { const l = trail[trail.length - 1]; if (hyp(P.x - l.x, P.z - l.z) > .3) trail.push({ x: P.x, z: P.z }); ext = Math.max(0, ext - dt * 5); E.forEach((e, i) => { const a = back(2.6 + e.off + ext * (1 - i / 40)); e.x = a.x; e.z = a.z; if (a.yaw != null) e.yaw += Math.atan2(sin(a.yaw - e.yaw), cos(a.yaw - e.yaw)) * Math.min(1, dt * 9); }); }
      if (fly) E.forEach(e => { const a = fly.a0 - (t - fly.t0) * .55 + e.off / 8.2, f = q => [fly.x + cos(q) * 8.4, 3 + sin(q * 2 + .6) * .9, fly.z + sin(q) * 4.6], [x, y, z] = f(a), [x2, , z2] = f(a - .05); e.x = x; e.y = y; e.z = z; e.yaw = Math.atan2(x2 - x, z2 - z); });
      const go = walk && (P.v > .6 || !trail), up = legs ? .66 : 0;
      E.forEach(e => { if (!e.r) return; const s = go ? sin(t * 11 + e.i * 1.3) : 0, br = !wake ? sin(t * 1.8 + e.i * .35) * .05 : 0; e.r.g.position.set(e.x, .14 + up + e.y + Math.abs(s) * .16 + (e.jy || 0), e.z); e.r.g.rotation.set(0, e.yaw, s * .09 + (e.rz || 0)); if (!e.i && !wake) e.r.g.rotation.x = .08 + br; const b = e.i && e.i <= M && bulbs[e.i - 1]; if (b) { const q = e.r.g.position, k = Math.min(1, (t - b.t0) * 4); b.g.position.set(q.x, q.y + 2.02 + br + (b.hop || 0), q.z); b.g.scale.setScalar((.3 + .7 * k) * (b.big || 1)); } });
    });
    const blink = async (i, t) => { const b = bulbs[i], k = bg(m.tween(420, u => { b.hop = sin(u * PI) * .6; b.big = 1 + sin(u * PI) * .3; })); if (t) await m.say(t); await k; b.hop = 0; b.big = 1; };
    const chant = async (a, b) => { for (let i = a; i < b; i++) if (bulbs[i] && bulbs[i].c) await blink(i, COL[bulbs[i].c][0]); };
    const wave = async () => { for (let i = 0; i < M; i++) { G.sfx('pop'); bg(blink(i)); await m.nap(110); } await m.nap(350); };

    // ================= hỏi bằng cách tới đúng chỗ, chỗ đứng cố định (hàng, dây đèn). q: { key, label, at, pads: [{ x, z, ok, … }], color, ask, explain, brief, found, shuffle, after }
    const tap = async q => {
      m.track(q); const st = await m.stage(q, { n: 5 }), S = q.pads.map((o, i) => { const s = m.station({ ...o, pad: false, build: DISC(q.color || '#8fd3ff', o.r || 1.15) }, o.x, o.z, i); s.r = o.r || 1.25; return s; }); let tries = 0, here = 0, guided = false; const ok = s => q.ok ? q.ok(s.o) : s.o.ok, live = () => S.filter(s => !s.off && ok(s)), ask = () => m.speak(q.ask);
      const release = () => { S.forEach(s => { s.armed = hyp(P.x - s.x, P.z - s.z) < s.r; }); free(); ear.hidden = false; ear.onclick = async () => { if (P.frozen) return; hold(); try { await ask(); } catch (e) { return; } release(); }; };
      if (q.pal) C.pal.spot = q.pal; hold(); await Promise.all([st.back(), ask()]); release();
      while (live().length) {
        const s = await m.step(() => S, { bot: l => (C.auto === 'wrong' && here < 2 && tries < 4 && l.find(x => !ok(x) && !x.armed)) || l.find(ok), nag: () => bg(ask()) }); hold(); ear.hidden = true; ear.onclick = null;
        if (ok(s)) { s.cls('glow', false); C.trailTo(null); G.sfx('star'); here = 0; guided = false; if (q.multi) s.kill(); if (q.found) await q.found(s.o); if (!q.multi || !live().length) break; release(); continue; }
        if (guided) { s.shake(); G.sfx('wrong'); release(); continue; }
        tries++; here++; s.shake(); await m.oops(); await m.speak(here === 1 ? q.explain : q.brief || q.explain, s.o); if (here === 1 && q.shuffle) await q.shuffle(); await st.back();
        if (here > 1) { guided = true; const r = live()[0]; r.cls('glow', true); C.trailTo(r); await m.say(m.T.glow); } else await m.say(m.T.reask); release();
      }
      await m.good(); if (q.after) await q.after(); S.forEach(s => s.off || s.kill()); m.unstage(); return m.score(tries === 0);
    };

    // ================= mắc đèn: ôm giỏ một màu, tới ô trống trước lưng rồng thì bóng bay lên. want: dãy đúng, null là bé tự nghĩ
    const hang = async o => {
      const [cx, cz] = o.at, dir = o.dir, X = i => cx + dir * (9 - E[i + 1].off), pal = o.pal; let bin = null; const now = i => bulbs[i].c;
      const reset = () => { bin = null; m.carry(null); o.holes.forEach(i => light(i, null)); }, bad = () => { if (o.want) return range(0, M - 1).find(i => now(i) !== o.want[i]); const u = [0, 1, 2].map(now), i = o.holes.find(i => !now(i) || now(i) !== u[i % 3]); return i != null ? i : new Set(u).size < 2 ? 0 : undefined; };
      const good = () => { if (o.want) return o.want; const u = [0, 1, 2].map(now); return rep(u.every(Boolean) && new Set(u).size > 1 ? u : [pal[0], pal[1], pal[1]], M); };
      await m.make({ key: o.key, label: o.label, at: { x: cx, z: cz + 7.4 }, shot: { z: -2, y: 1.8, dist: 22, pitch: .5 },
        build: api => {
          pal.forEach((c, k) => api.pad((k - (pal.length - 1) / 2) * 5, 1.6, '', () => { bin = c; m.carry({ build: basket(c) }); }, { build: q => { DISC('#fff3cf', 1.5)(q); basket(c, .1)(q); }, pad: false, r: 1.5 }));
          o.holes.forEach(i => api.pad(X(i) - cx, -5, '', async s => { if (!bin) { s.shake(); G.sfx('wrong'); return; } light(i, bin); G.sfx('star'); }, { build: DISC('#ffffff', .82), pad: false, r: .95 }));
        },
        reset, check: () => { const i = bad(); return i == null ? true : { i }; }, wrong: () => { reset(); const g = good(); o.holes.forEach((i, k) => light(i, k === o.holes.length - 1 ? pal.find(c => c !== g[i]) : g[i])); },
        solve: async fast => { const g = good(); reset(); for (const i of o.holes) { light(i, g[i]); if (!fast) { G.sfx('pop'); await m.nap(550); } } },
        ask: o.ask, explain: o.explain, after: async () => { m.carry(null); await o.after(); } });
    };
    const fixExplain = u => async ({ i }) => { const x = bulbs[i].c; if (!x) { await m.say([T.trong, D.group]); } else { bg(blink(i)); await m.say([chose(x), D.off, D.group]); } await chant(0, u.length); await m.say(D.again); };

    // ================= HỒI 1: Quảng Trường, rồng đang ngủ
    const ax = Z0.x, az = Z0.z, dir = lv === 1 ? -1 : one([1, -1]); set(lie(ax, az + .6, dir)); E.forEach(draw);
    const cols = mix(CS), kind = lv === 1 ? one(['AB', 'AB', 'AAB']) : lv === 2 ? one(['ABC', 'ABB', 'ABC']) : one(['AAB', 'ABB', 'AB']), u = KIND[kind].map(i => cols[i]), full = rep(u, M), holes = lv === 1 ? [6, 7, 8] : lv === 2 ? [4, 6, 7, 8] : [];
    const at3 = kind === 'AB' ? 4 : one([3, 4, 5]); full.forEach((c, i) => light(i, holes.includes(i) ? null : lv === 3 && i === at3 ? u.find(x => x !== c) : c));
    await m.go({ x: ax, z: az + 10 }, { say: T.ngu, icon: '🐉', r: 2.6 });
    if (lv < 3) await hang({ key: 'mac-' + kind.toLowerCase(), label: `Mắc tiếp đèn theo quy luật ${kind}`, at: [ax, az + .6], dir, want: full, holes, pal: mix(lv === 1 ? cols.slice(0, 2) : cols.slice(0, 3)), ask: async again => { if (lv === 1 && !again) await chant(0, u.length * 2); await m.say(again ? D.fill : [D.fill, T.how]); }, explain: fixExplain(u), after: async () => { await m.say(D.know); await chant(0, u.length); } });
    else await tap({ key: 'loi-' + kind.toLowerCase(), label: `Quy luật ${kind}: tìm bóng mắc sai`, at: { x: ax, z: az + 8 }, shot: { x: ax, z: az + 5.4, y: 1.8, dist: 21, pitch: .5 }, color: '#ffffff', pads: full.map((c, i) => ({ i, ok: i === at3, x: ax + dir * (9 - E[i + 1].off), z: az + 3, r: .85 })), ask: () => m.say(D.bug), explain: async o => { bg(blink(o.i)); await m.say([chose(bulbs[o.i].c), D.fine, D.group]); await chant(0, u.length); await m.say(D.cmp); }, after: async () => { light(at3, full[at3]); G.sfx('star'); await m.say(D.fixed); await m.say(D.know); await chant(0, u.length); } });
    hold(); m.shot({ x: ax, z: az + 2.5, y: 1.8, yaw: 0, dist: 18, pitch: .38 }); wake = true; draw(E[0]); G.sfx('win'); bg(wave()); bg(m.tween(900, k => { E[0].jy = Math.abs(sin(k * PI * 2)) * .7; }).then(() => { E[0].jy = 0; })); await m.say(T.day);

    // ================= HỒI 2: hàng thú, đầu hàng ở phía đầu rồng
    const Lz = az + 4.1; let line = null;
    const Line = (order, n = order.length) => {
      const s = Math.min(3.1, 17 / (n - 1)), L = { order: [...order], F: {}, n, s, hat: null, nums: [], X: i => ax + dir * ((n - 1) / 2 - i) * s };
      L.add = (k, x, z = Lz) => { const f = L.F[k] = m.prop(pet(k, { hat: L.hat === k || (L.hats || []).includes(k) }), x, .02, z, { ry: dir * .55, sr: .7 }); return f; };
      L.sync = (ms = 450, arc = .7) => Promise.all(L.order.map((k, i) => L.F[k].move(L.X(i), .02, Lz, ms, arc)));
      L.clear = () => L.nums.splice(0).forEach(x => x.remove()); L.num = (i, j) => { const f = L.F[L.order[i]]; L.nums.push(m.label(`<div class="CT-c item">${j}</div>`, () => ({ x: f.g.position.x, y: 3.1, z: f.g.position.z }), { far: 300, ref: 17, max: .9 })); };
      L.count = async (k, tail) => { L.clear(); for (let j = 1; j <= k; j++) { const i = tail ? L.order.length - j : j - 1; L.num(i, j); G.sfx('pop'); bg(jump(L.F[L.order[i]])); await m.say(ord(j)); } };
      L.show = async (k, tail) => { L.clear(); for (let j = 1; j <= k; j++) { const i = tail ? L.order.length - j : j - 1; L.num(i, j); G.sfx('pop'); bg(jump(L.F[L.order[i]])); await m.nap(150); } await m.say(ord(k)); };
      L.pads = () => range(0, L.order.length - 1).map(i => ({ i, x: L.X(i), z: Lz + 1.75, r: 1.1 })); L.at = o => L.F[L.order[o.i]];
      L.remove = () => { L.clear(); Object.values(L.F).forEach(f => f.remove()); }; return L;
    };
    const board = (x, t, c) => m.prop(p => { p.cyl(0, 0, 0, .1, 1.5, '#7a5236', { seg: 7 }); p.sign(0, 1.2, .1, t, { w: 2, h: .95, bg: c, fg: '#ffffff', frame: '#fffaf0' }); }, x, 0, Lz + .3), tray = [];
    const view = { x: ax, z: az + 6, y: 1.5, dist: 21, pitch: .46 }, at2 = { x: ax, z: az + 8.4 };
    const newLine = async (n, must = []) => { if (line) line.remove(); line = Line(mix([...must, ...some(other(must), n - must.length)])); };
    const enterLine = async () => { m.shot({ ...view, yaw: 0 }); line.order.forEach((k, i) => { const f = line.add(k, line.X(i) - dir * 15); bg(f.move(line.X(i), .02, Lz, 1300, .3)); }); free(); await m.go({ x: ax, z: az + 11.4 }, { say: T.hang, icon: '🐾', r: 2.4 }); hold(); };
    const reorder = async () => { const was = line.order.join(); do line.order = mix(line.order); while (line.order.join() === was || (line.fit && !line.fit())); line.clear(); G.sfx('pop'); await line.sync(); };
    // tìm bạn thứ k
    const tim = (k, tail, help) => tap({ key: `tim-${k}${tail ? '-cuoi' : ''}`, label: `Tìm bạn thứ ${k} từ ${tail ? 'cuối' : 'đầu'} hàng (${line.n} bạn)`, skill: 'toan.thutu', at: at2, shot: view, pads: line.pads().map(o => ({ ...o, ok: o.i === (tail ? line.n - k : k - 1) })), ask: () => m.say([tail ? Q.tail : Q.head, find(k)]),
      explain: async o => { await line.count(tail ? line.n - o.i : o.i + 1, tail); await m.say(Q.other); line.clear(); if (help) help(); }, brief: () => line.count(k, tail), shuffle: async () => { await reorder(); if (help) help(); }, after: async () => { await line.show(k, tail); await m.say(tail ? Q.whyT : Q.why); line.clear(); } });
    // ai đứng ngay trước, ngay sau
    const canh = a => { const s = one([1, -1]), q = s < 0 ? before(a) : behind(a), sd = s < 0 ? T.fr : T.bk, ia = () => line.order.indexOf(a); return tap({ key: `${s < 0 ? 'truoc' : 'sau'}-${a}`, label: `Bạn đứng ngay ${s < 0 ? 'trước' : 'sau'} bạn ${PET[a]}`, skill: 'toan.thutu', at: at2, shot: view, pads: line.pads(), ok: o => o.i === ia() + s, ask: () => { bg(jump(line.F[a], 1.2, 700)); return m.say(q); },
      explain: async o => { const d = (o.i - ia()) * s; bg(jump(line.at(o))); await m.say(d > 0 ? Q.near : [sd, Q.near]); }, brief: () => m.say([sd, Q.near]), shuffle: reorder, after: () => { bg(jump(line.F[line.order[ia() + s]], 1.2, 700)); return m.say(sd); } }); };
    // ai đứng giữa hai bạn đội mũ
    const giua = () => { const hop = () => line.hats.forEach(a => bg(jump(line.F[a], 1.1, 700))), gap = () => { const [x, y] = line.hats.map(a => line.order.indexOf(a)); return (x + y) / 2; }; return tap({ key: 'giua', label: 'Bạn đứng giữa hai bạn đội mũ', skill: 'toan.thutu', at: at2, shot: view, pads: line.pads(), ok: o => o.i === gap(), ask: () => { hop(); return m.say(Q.mid); },
      explain: async o => { bg(jump(line.at(o))); await m.say(Q.other); hop(); await m.say(Q.midW); }, brief: () => { hop(); return m.say(Q.midW); }, shuffle: reorder, after: () => { hop(); return m.say(Q.midW); } }); };
    // phát vé: "ba bạn" là cả nhóm, "bạn thứ ba" là một bạn
    const ve = (k, nh) => {
      const on = new Set(), tk = {}, tog = (i, v) => { if (v === on.has(i)) return; if (v) { on.add(i); const f = line.F[line.order[i]]; tk[i] = m.prop(p => { p.box(0, 0, 0, 1.5, .95, .1, '#ffffff', { flat: 1 }); p.box(0, .09, .03, 1.32, .77, .1, '#ff4f8b', { flat: 1 }); p.sign(0, .12, .1, '⭐', { w: .72, h: .72, bg: 'none', board: false }); }, f.x, .28, f.z + .95, { shadow: false, ry: dir * .12 }); glow(tk[i]); bg(jump(f, .5)); } else { on.delete(i); tk[i].remove(); } }, clear = () => { [...on].forEach(i => tog(i, false)); line.clear(); }, goal = nh ? range(0, k - 1) : [k - 1];
      return m.make({ key: (nh ? 'nhom-' : 'ban-thu-') + k, label: nh ? `Phát vé cho ${k} bạn` : `Phát vé cho bạn thứ ${k}`, skill: 'toan.thutu', at: at2, shot: { z: -2.4, y: 1.5, dist: 21, pitch: .46 }, okAt: [9.6, 3.6],
        build: api => line.pads().forEach(o => api.pad(o.x - at2.x, o.z - at2.z, '', () => tog(o.i, !on.has(o.i)), { build: DISC('#ffd97a', 1.1), pad: false, r: 1.15 })), reset: clear, wrong: () => { clear(); (nh ? [k - 1] : range(0, k - 1)).forEach(i => tog(i, true)); }, check: () => (nh ? on.size === k : on.size === 1 && on.has(k - 1)) || { l: [...on] },
        solve: async fast => { clear(); for (const i of goal) { tog(i, true); if (!fast) { G.sfx('pop'); await m.nap(450); } } }, ask: () => m.say(nh ? nhom(k) : lv === 2 ? [Q.head, kth(k)] : kth(k)),
        explain: async r => { if (nh) await m.say(Q.grp); else if (r.l.length !== 1) await m.say(Q.one); else { await line.count(r.l[0] + 1); await m.say(Q.other); line.clear(); } }, brief: () => m.say(nh ? Q.grp : Q.one), after: async () => { if (nh) await m.say(Q.grpA); else { await line.show(k); await m.say(Q.one); } clear(); } });
    };
    // có bạn chen vào hoặc rời hàng: đoán trước, rồi xem hàng đổi chỗ
    const doi = async () => {
      const vao = one([true, false]), truoc = Math.random() < .65, k = one(MOVE), len = vao ? 5 : 6, h = one(vao ? [2, 3] : [2, 3, 4]), pos = truoc ? one(range(0, h - (vao ? 0 : 1))) : one(range(h + 1, len - 1)), o = some(other([k]), 5); if (!vao) o.splice(pos, 0, k);
      tray.splice(1).forEach(b => b.remove());      // câu trước đếm từ cuối: cất bảng CUỐI, nhắc lại là đếm từ đầu. Số trên bảng thấp để không che hàng, và bé đứng trong sân, không lùi ra đường
      line.remove(); line = Line(o, 6); const hk = o[h], a = h + 1, b = truoc ? (vao ? a + 1 : a - 1) : a; line.hat = hk; o.forEach((x, i) => line.add(x, line.X(i))); const fx = vao ? line.X(pos) + dir * line.s / 2 : line.X(pos), f = vao ? line.add(k, fx, Lz + 1.5) : line.F[k]; if (!vao) await f.move(fx, .02, Lz + .5, 400);
      const mk = m.label(`<div style="font-size:52px">${vao ? '👆' : '👋'}</div>`, () => ({ x: f.g.position.x, y: vao ? 2.5 : 2.6, z: f.g.position.z }), { far: 300, min: .5 }), why = Q[(vao ? 'in' : 'out') + (truoc ? 'F' : 'B')], op = [b, ...some([a, a + 1, a - 1, a + 2, a - 2].filter(x => x !== b && x > 0 && x < 7), 2)]; if (b !== a && !op.includes(a)) op[1] = a;
      await m.choose({ key: `${vao ? 'chen' : 'roi'}-${truoc ? 'truoc' : 'sau'}`, label: `Có bạn ${vao ? 'chen vào' : 'rời hàng'} phía ${truoc ? 'trước' : 'sau'}: thứ ${a} thành thứ ${b}`, skill: 'toan.thutu', at: { x: ax, z: az + 10.8 }, shot: { x: ax, z: az + 7.6, y: 1.2, dist: 22, pitch: .6 }, gap: 6, options: op.map(x => ({ ok: x === b, x, build: q => q.sign(0, .22, -.5, String(x), { w: 2.1, h: 1.6, bg: '#fffaf0', fg: INK, frame: INK }) })),
        ask: async () => { await m.say(Q.head); bg(jump(f, 1, 600)); await m.say(vao ? enter(k) : leave(k)); bg(jump(line.F[hk], 1, 600)); await m.say(Q.then); }, explain: async x => { bg(jump(line.F[hk], 1, 600)); await m.say(x.x === a ? [Q.old, Q.side] : Q.side); }, brief: () => m.say(why),
        after: async () => { mk.remove(); if (vao) { line.order.splice(pos, 0, k); await line.sync(600, 0); } else { line.order.splice(pos, 1); await f.move(fx, .02, Lz + 3.4, 500, .8); await line.sync(600, 0); } await line.count(b); await m.say(why); line.clear(); } });
      if (!line.order.includes(k)) line.order.push(k);
    };

    tray.push(board(ax + dir * 10.7, 'ĐẦU', '#e2403a'), board(ax - dir * 10.7, 'CUỐI', '#2f9a4a'));
    if (lv === 1) {
      await newLine(5); await enterLine(); const help = () => { line.clear(); range(1, 5).forEach(j => line.num(j - 1, j)); }; help(); await tim(one([2, 3, 4]), false, help); const nh = Math.random() < .5; await ve(one([3, 4]), nh);
    } else if (lv === 2) {
      const a = one(SEAT), giuaQ = Math.random() < .4; await newLine(6, [a]); if (giuaQ) line.hats = line.order.slice(0, 2); line.fit = giuaQ ? () => Math.abs(line.order.indexOf(line.hats[0]) - line.order.indexOf(line.hats[1])) === 2 : () => ![0, 5].includes(line.order.indexOf(a)); while (!line.fit()) line.order = mix(line.order); await enterLine(); await (giuaQ ? giua() : canh(a)); await ve(one([3, 4, 5]), Math.random() < .3);
    } else { await newLine(8); await enterLine(); await tim(one([3, 4, 5, 6]), true); await doi(); }

    // ---------- cả hàng chui vào làm chân rồng
    hold(); m.shot({ x: ax, z: az + 3, y: 1.8, yaw: 0, dist: 18, pitch: .38 }); await Promise.all(line.order.map(async (k, i) => { await m.nap(i * 120); await line.F[k].move(E[1 + Math.min(8, i + 1)].x, 0, az + .6, 520, 2.4); line.F[k].remove(); G.sfx('pop'); })); line.clear(); tray.forEach(r => r.remove());
    legs = true; E.forEach(draw); walk = true; G.sfx('win'); await m.tween(700, k => E.forEach(e => { e.jy = -.66 * (1 - k) + Math.abs(sin(k * PI * 2 + e.i * .5)) * .5 * (1 - k); })); E.forEach(e => { e.jy = 0; });
    C.sky({ bg: '#a59be6', fog: '#a59be6', sun: '#ffd9b0', sunI: 1.35, hemi: '#e2dcff', hemiI: 1.75 });

    // ---------- rồng nối đuôi bé đi khắp phố
    { const h = E[0], g0 = hyp(P.x - h.x, P.z - h.z); trail = [...E].reverse().map(e => ({ x: e.x, z: e.z })); trail.push({ x: P.x, z: P.z }); ext = Math.max(0, g0 - 2.6); }
    const bx = K0.x, bz = K0.z; m.shot(null); C.pal.spot = null; free(); await m.go({ x: C.road(2) + 9, z: az + 9 }, { say: T.di, icon: '🐉' }); an(false); if (C.phaohoa && C.phaohoa.ban) C.phaohoa.ban(P.x - 3, P.z - 3, 3, 60); await m.go({ x: bx + 7, z: bz + 8 }, { icon: '🎉' });
    if (giver) { giver.to = null; giver.x = bx + 13; giver.z = bz + 9; giver.yaw = -PI / 2; }
    hold(); cho.forEach(n => { n.hidden = true; });      // xe kéo, giỏ rau của cư dân chợ hay đứng chắn ô đáp án
    trail = null; m.shot({ x: bx, z: bz + 4, y: 1.8, yaw: 0, dist: 21, pitch: .42 }); bg(m.walk(bx + 1, bz + 11)); await move(lie(bx, bz + 1.4, -1), 1300, 0); walk = false;

    // ---------- đèn phố (mức 2): thắp tiếp các đèn cách đều
    if (lv === 2) {
      const k = one([2, 2, 5]), n = k === 2 ? 12 : 15, w = k === 2 ? 6 : 5, lit = k === 2 ? 3 : 1, L = range(1, n).map(v => { const r = Math.floor((v - 1) / w), c = (v - 1) % w; return { v, x: bx + (c - (w - 1) / 2) * (w === 6 ? 3.3 : 3.8), z: bz + 4.8 + r * (k === 2 ? 4 : 3.4), on: v % k === 0 && v <= k * lit, ok: v % k === 0 }; });
      const post = (o, on) => { if (o.r) o.r.remove(); o.r = m.prop(p => { p.cyl(0, 0, 0, .34, .14, '#6b4a35', { seg: 9 }); p.cyl(0, .1, 0, .1, .8, '#6b4a35', { seg: 6 }); p.soft(0, .85, 0, 1.15, 1.05, .8, on ? '#ffd23f' : '#9aa0cc', { b: .2 }); p.cone(0, 1.85, 0, .72, .45, on ? '#ff6a4d' : '#5d5f8a', { seg: 4, ry: PI / 4 }); p.sign(0, .95, .43, String(o.v), { w: .9, h: .8, bg: 'none', board: false }); }, o.x, 0, o.z, { sr: .5 }); if (on) glow(o.r); };
      L.forEach(o => post(o, o.on)); await m.say(T.toi); const P0 = L.filter(o => !o.on);
      await tap({ key: 'pho-' + k, label: `Thắp đèn cách ${k}, từ 1 đến ${n}`, skill: 'so.tia', multi: true, at: { x: bx, z: bz + 10.6 }, pal: { x: bx + 10, z: bz + 14.4 }, shot: { x: bx, z: bz + 7, y: 1, dist: 22, pitch: .62 }, color: '#cdd3ff', pads: P0.map(o => ({ o, ok: o.ok, x: o.x, z: o.z + 1.25, r: .85 })), ask: () => m.say(k === 2 ? D.road2 : D.road5),
        found: async s => { post(s.o, true); await m.say(N[s.o.v]); }, explain: async s => { await m.say([D.lamp, N[s.o.v], lit > 1 ? D.count : T.dem]); const a = k * (lit - 1); for (let i = a + 1; i <= a + k; i++) { if (i > 0) { bg(jump(L[i - 1].r, .6)); await m.say(N[i]); } } await m.say([by(k), D.cont]); }, brief: () => m.say([by(k), D.cont]), after: () => m.say(why(k)) });
      L.forEach(o => o.r.remove());
    }

    // ================= bất ngờ: đầu kéo một đằng, đuôi kéo một nẻo
    hold(); C.pal.spot = { x: bx + 7, z: bz + 11.5 }; await m.walk(bx + 1, bz + 11.4); m.shot({ x: bx, z: bz + 3, y: 1.8, yaw: 0, dist: 20.5, pitch: .36 }); walk = true; const l0 = lie(bx, bz + 1.4, -1), long = l0.map((q, i) => ({ ...q, x: bx + (q.x - bx) * 1.22, yaw: i > M ? PI / 2 : q.yaw }));
    { const k = bg(m.say(T.keo)); await move(long, 1500); await m.tween(700, q => E.forEach(e => { e.jy = Math.abs(sin(q * 30 + e.i)) * .16; })); await k; }
    G.sfx('pop'); walk = false; await move(l0.map((q, i) => ({ ...q, x: bx + (i - 5) * .95, z: bz + 1.4 + (i % 3 - 1) * .7, yaw: i * 2.1 })), 420, 1.6); G.sfx('wrong'); E.forEach(e => { e.rz = (e.i % 2 ? 1 : -1) * .35; }); await m.nap(500);
    const mun = m.prop(pet('mun'), bx + 5, 0, bz + 1.6, { s: 1.15 }); G.sfx('pop'); await mun.move(bx + 4, 0, bz + 5, 600, 2.4); await m.say(T.meo, MEO); E.forEach(e => { e.rz = 0; }); bg(move(l0.map(q => ({ ...q, z: bz + .6 })), 900, .5)); await m.nap(700);

    // ================= HỒI 3: dạy mèo trái phải, trước sau
    const hands = []; const showHands = on => { hands.splice(0).forEach(x => x.remove()); if (on) for (const d of ['L', 'R']) hands.push(m.label(`<div class="CT-c item">${hand(d)}<small>${d === 'L' ? 'Trái' : 'Phải'}</small></div>`, { x: bx + (d === 'L' ? -9.6 : 9.6), y: .8, z: bz + 5.4 }, { far: 300, ref: 20, max: .95 })); }, tay = async (l, t) => { l.forEach(i => hands[i] && hands[i].el.firstElementChild.animate([{ transform: 'none' }, { transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 650, iterations: 3 })); await m.say(t); };
    const lai = async t => { free(); await m.go({ x: bx - 3, z: bz + 10.6 }, { say: t, icon: '🐾', r: 1.7 }); hold(); }, at4 = { x: bx, z: bz + 8 }; showHands(lv === 1); const toys = [];
    if (lv < 3) {
      const cx = lv === 1 ? bx : bx - 3.4, cz = lv === 1 ? bz + 5.6 : bz + 6.4, bins = lv === 1 ? { L: [cx - 4.4, cz], R: [cx + 4.4, cz] } : { in: [cx, cz + .3], front: [cx, cz + 5], back: [cx, cz - 4.2] }, ids = lv === 1 ? mix(['L', 'R', one(['L', 'R'])]) : mix(['in', 'front', 'back']), ts = some(TS, 3), cnt = {}, told = {}, text = it => [put(it.o), lv === 1 ? near(it.bin, 'meo') : BOX[it.bin]];
      const crate = lv === 2 && m.prop(CRATE, cx, 0, cz, { sr: 2.4 }); await mun.move(lv === 1 ? cx : bx + 5, 0, cz, 500, .5); mun.g.rotation.y = lv === 1 ? PI : -.5; await lai(T.mau); if (lv === 1) { await tay([0], V.left); await tay([1], V.right); }
      const st = await m.stage({ at: { x: bx + (lv === 2 ? 2.4 : 0), z: bz + 9.6 } }, { n: 5 }), shot = { x: bx, z: bz + 7, y: 1.4, yaw: 0, dist: 21, pitch: lv === 1 ? .52 : .6 }; m.shot(shot); await st.back();
      await m.sort({ key: lv === 1 ? 'ben-meo' : 'hop-truocsau', label: lv === 1 ? 'Đặt đồ bên trái, bên phải con mèo' : 'Đặt đồ trong, trước, sau cái hộp', skill: 'toan.vitri', bins: Object.entries(bins).map(([id, [x, z]]) => ({ id, at: { x, z }, pad: false, build: q => (id === 'in' ? q.at(0, .1, 0, 0, DISC('#fff3cf', 1.35)) : DISC(id === 'L' ? '#8fc8ff' : id === 'R' ? '#ffbd80' : id === 'front' ? '#ffb3cf' : '#b7ec9c', 1.5)(q)) })),
        items: ids.map((bin, i) => ({ bin, o: ts[i], build: THING[ts[i]] })), show: it => { W.pads.forEach(s => { if (s.far) s.r = 1.9; }); return m.say(text(it)); }, explain: async (it, b) => { showHands(lv === 1); await m.say([V.it, lv === 1 ? near(b.id, 'meo') : BOX[b.id]]); if (lv === 1) await tay([0, 1], V.hands); await m.say([V.again, ...text(it)]); }, brief: it => m.say([V.again, ...text(it)]),
        placed: async it => { const [x, z] = bins[it.bin], k = cnt[it.bin] = (cnt[it.bin] || 0) + 1, t = m.prop(THING[it.o], P.x, 2.4, P.z); toys.push(t); m.carry(null); bg(t.move(x + (lv === 1 ? (it.bin === 'L' ? -1 : 1) * (k - 1) * 1.9 : (k - 1) * 1.7), it.bin === 'in' ? .2 : .15, z + (it.bin === 'front' ? 0 : -.7), 450, 1.2)); if (!told[it.bin]) { told[it.bin] = 1; await m.say(WHY[it.bin]); } else await m.nap(500); if (toys.length < ids.length) await st.back(); } });
      toys.forEach(t => t.remove()); if (crate) crate.remove();
    } else {
      // hai câu tả, xếp ba món (có cả chú mèo): bê món này, đặt vào ô kia
      await lai(T.mau); const gen = () => { for (;;) { const [a, b] = ['meo', one(['cay', 'den'])], t = one(TS), trio = [t, a, b], row = mix(trio), d = (r, x, y) => (r.indexOf(x) < r.indexOf(y) ? 'L' : 'R'), cl = some([[t, a], [t, b], one([[a, b], [b, a]])], 2).map(([x, y]) => [x, d(row, x, y), y]), all = trio.flatMap(x => trio.filter(y => y !== x).map(y => [x, y, trio.find(z => z !== x && z !== y)])); if (all.filter(r => cl.every(([x, e, y]) => d(r, x, y) === e)).length === 1) return { trio, row, cl }; } };
      const g = gen(), text = g.cl.flatMap(([x, d, y]) => [who(x), side(d, y)]), its = mix(g.trio).map((o, i) => ({ o, i, at: 'home' })), slot = i => [bx + (i - 1) * 4.6, bz + 4.4], home = i => [bx + (i - 1) * 4.6, bz + 10.4]; mun.remove(); const ke = m.prop(SHELF, bx, 0, bz + 4.4, { shadow: false }); let inHand = null;
      const goTo = (it, w) => { it.at = w; if (w === 'hand') { inHand = it; return; } if (inHand === it) inHand = null; const [x, z] = w === 'home' ? home(it.i) : slot(w); bg(it.r.move(x, .16, z - .3, 350, 1)); }, on = i => its.find(it => it.at === i), reset = () => its.forEach(it => goTo(it, 'home'));
      its.forEach(it => { const [x, z] = home(it.i); it.r = m.prop(THING[it.o], x, .16, z - .3); }); const off = tick(() => { if (inHand) { inHand.r.g.position.set(P.x, 2.75, P.z); inHand.r.x = P.x; inHand.r.z = P.z; inHand.r.y0 = 2.75; } });
      const at = o => its.find(it => it.o === o).at;
      await m.make({ key: `manhmoi-${g.cl.map(x => x[1]).join('')}`, label: 'Xếp ba món theo hai câu tả', skill: 'toan.vitri', at: at4, shot: { z: -1, y: 1.4, dist: 21, pitch: .55 },
        build: api => { range(0, 2).forEach(i => { const [x, z] = slot(i); api.pad(x - at4.x, z - at4.z, '', () => { const was = on(i), h = inHand; if (h) { if (was) goTo(was, 'home'); goTo(h, i); } else if (was) goTo(was, 'hand'); }, { build: DISC('#ffe08a', 1.55), pad: false, r: 1.6 }); }); its.forEach(it => { const [x, z] = home(it.i); api.pad(x - at4.x, z - at4.z, '', () => { if (inHand) { const h = inHand; goTo(h, 'home'); if (h === it) return; } if (it.at === 'home') goTo(it, 'hand'); }, { build: DISC('#cdb4ff', 1.4), pad: false, r: 1.5 }); }); },
        reset, check: () => (its.some(it => typeof it.at !== 'number') ? { left: 1 } : g.cl.find(([x, d, y]) => (at(x) < at(y) ? 'L' : 'R') !== d) || true), wrong: () => { reset(); [...g.row].reverse().forEach((o, i) => goTo(its.find(it => it.o === o), i)); }, solve: async fast => { reset(); for (let i = 0; i < 3; i++) { goTo(its.find(it => it.o === g.row[i]), i); if (!fast) { G.sfx('pop'); await m.nap(700); } } },
        ask: again => m.say(again ? text : [V.clue, T.ke, ...text]), explain: async r => { if (r.left) return m.say([V.clueY, V.again, ...text]); showHands(true); bg(jump(its.find(it => it.o === r[0]).r)); await tay([0, 1], V.hands); await m.say([who(r[0]), side(r[1], r[2]), V.clueX, V.again, ...text]); }, brief: () => m.say(text), after: () => m.say(V.whyClue) });
      off(); ke.remove(); its.forEach(it => it.r.remove());
    }

    // ---------- dắt mèo đi trên chín ô
    {
      const cat = lv < 3 ? mun : m.prop(pet('mun'), bx, 0, bz + 8, { s: 1.15 }), G0 = 4.3, xy = i => [bx + (i % 3 - 1) * G0, bz + 8.1 + (Math.floor(i / 3) - 1) * G0], stp = (p, d) => { const x = p % 3 + DIR[d].v[0], y = Math.floor(p / 3) + DIR[d].v[1]; return x < 0 || y < 0 || x > 2 || y > 2 ? -1 : y * 3 + x; }, A = 7;
      const ds = lv === 1 ? one([['L', 'U'], ['R', 'U'], ['U', 'L'], ['U', 'R']]) : lv === 2 ? one([['L', 'U', 'R'], ['R', 'U', 'L'], ['U', 'L', 'U'], ['U', 'R', 'U'], ['L', 'U', 'U'], ['R', 'U', 'U'], ['U', 'U', 'L'], ['U', 'U', 'R']]) : one([['R', 'D'], ['D', 'R'], ['L', 'D'], ['D', 'L']]), from = lv < 3 ? A : ({ RD: 3, DR: 3, LD: 5, DL: 5 })[ds.join('')];
      const way = [from]; ds.forEach(d => way.push(stp(way[way.length - 1], d))); const want = lv < 3 ? way : [...way].reverse(), text = lv < 3 ? [go(ds[0]), ...ds.slice(1).map(then)] : [V.from, go(ds[0]), then(ds[1]), V.back]; let path = [A]; const paw = []; let S = [];
      const show = async ms => { const [x, z] = xy(path[path.length - 1]), g = cat.g; if (hyp(x - 1 - cat.x, z - .3 - cat.z) > .5) g.rotation.y = Math.atan2(x - 1 - cat.x, z - .3 - cat.z); paw.splice(0).forEach(r => r.remove()); path.slice(0, -1).forEach(i => { const [a, b] = xy(i); paw.push(m.prop(p => { p.cyl(0, .16, .1, .42, .08, '#5b5480', { seg: 12 }); for (const s of [-1, 0, 1]) p.cyl(s * .38, .16, -.45 + Math.abs(s) * .15, .17, .08, '#5b5480', { seg: 8 }); }, a, 0, b, { shadow: false })); }); await cat.move(x - 1, .12, z - .3, ms, .8); g.rotation.y = 0; };
      cat.g.rotation.y = 0; hold(); await m.say(T.dat); showHands(lv === 1);
      await m.make({ key: `${lv < 3 ? 'di' : 've'}-${ds.join('')}`, label: `${lv < 3 ? 'Dắt mèo đi' : 'Dắt mèo về, lúc đi'} ${ds.map(d => DIR[d].go).join(', ')}`, skill: 'toan.vitri', at: { x: bx, z: bz + 8 }, shot: { z: -.6, y: 1, dist: 22, pitch: .66 },
        build: api => { S = range(0, 8).map(i => { const [x, z] = xy(i); return api.pad(x - bx, z - bz - 8, '', async s => { const now = path[path.length - 1]; if (i === now) return; if (i === path[path.length - 2]) path.pop(); else if ('LRUD'.split('').some(d => stp(now, d) === i) && !path.includes(i)) path.push(i); else { s.shake(); G.sfx('wrong'); return; } await show(380); }, { color: i === A ? '#ffd97a' : '#fff6dc' }); }); bg(show(300)); },
        reset: () => { path = [A]; bg(show(300)); }, check: () => { const ok = lv < 3 ? path.join() === want.join() : path[path.length - 1] === want[2]; if (ok) return true; const k = path.findIndex((p, i) => p !== want[i]); return k < 0 ? { short: 1 } : { p: path[k] }; }, wrong: () => { const d = 'LRU'.split('').find(d => stp(A, d) >= 0 && stp(A, d) !== want[1]); path = [A, stp(A, d)]; bg(show(100)); },
        solve: async fast => { path = [A]; await show(fast ? 60 : 300); for (const p of want.slice(1)) { path.push(p); await show(fast ? 60 : 600); if (!fast) G.sfx('pop'); } }, ask: () => { C.pal.spot = { x: bx + 7.8, z: bz + 14.4 }; return m.say(text); },
        explain: async r => { showHands(true); if (lv === 3) await m.say([V.rev, REV[ds[1]], REV[ds[0]]]); else if (r.short) await m.say([V.short, V.again, ...text]); else { S[r.p].shake(); await m.say(V.step); await tay([0, 1], V.hands); await m.say([V.again, ...text]); } }, brief: () => m.say(lv === 3 ? [REV[ds[1]], REV[ds[0]]] : text), after: async () => { bg(jump(cat, 1.2, 600)); await m.say(lv === 3 ? V.rev : text); await m.say(T.nho, MEO); } });
      paw.forEach(r => r.remove()); showHands(false);

      // ---------- mức 3: tự nghĩ quy luật làm áo đèn cho rồng
      if (lv === 3) {
        hold(); bg(cat.move(bx - 11.6, 0, bz + 5.6, 700, .5)); await move(lie(bx, bz + .8, -1), 300); range(0, M - 1).forEach(i => light(i, null)); await m.say(T.moi); const pal = some(CS, 3), first = () => [0, 1, 2].map(i => bulbs[i].c);
        const rest = [6, 7, 8]; await hang({ key: 'tu-nghi', label: 'Tự nghĩ một quy luật', at: [bx, bz + .8], dir: -1, want: null, holes: range(0, 5), pal, ask: again => m.say(again ? D.own : [D.own, T.how]), explain: async ({ i }) => { if (!bulbs[i].c) return m.say(T.trong); bg(blink(i)); if (new Set(first()).size < 2) return m.say(D.one); await m.say(D.mine); await chant(0, 3); await m.say(D.again); }, after: async () => { const u3 = first(); for (const i of rest) { light(i, u3[i % 3]); G.sfx('pop'); await m.nap(220); } await m.say(D.wow); await chant(0, 3); } });
      }

      // ================= cưỡi rồng bay trên phố
      if (giver) { giver.x = bx + 13; giver.z = bz + 9; } bg(cat.move(bx - 8.6, 2.75, bz + 1.6, 800, 1.5)); free(); await m.go({ x: bx - 4.6, z: bz + 4.6 }, { say: T.treo, icon: '🐉', r: 2 }); hold();
      C.sky({ bg: '#6f6bc4', fog: '#6f6bc4', sun: '#ffd0b0', sunI: 1.1, hemi: '#cfc8ff', hemiI: 1.6 }); m.shot({ x: bx, z: bz + 6, y: 3.4, yaw: 0, dist: 25, pitch: .24 }); C.pal.spot = { x: bx + 3, z: bz + 12 }; G.sfx('win');
      fly = { x: bx, z: bz + 5.5, a0: PI * .42, t0: C.now }; walk = true; const seat = (o, e, h) => { o.position.set(e.x, e.y + .66 + h, e.z); o.rotation.set(0, e.yaw, 0); };
      const ride = tick(t => { if (!fly) return; seat(C.hero.a.root, E[1], 2.05); C.hero.a.pose('sit', t); if (C.pal.a) { seat(C.pal.a.root, E[3], 2.05); C.pal.a.pose('sit', t); } const h = E[0]; cat.g.position.set(h.x - sin(h.yaw) * .3, h.y + 3.45, h.z - cos(h.yaw) * .3); cat.g.rotation.set(0, h.yaw, 0); }); [0, 2].forEach(i => { bulbs[i].g.visible = false; });
      const boom = i => { if (C.phaohoa && C.phaohoa.ban) C.phaohoa.ban(bx + (i - 1) * 6, bz + 3, 6, 70); }; boom(0); await m.say(T.bay); boom(1); await m.nap(1500); await m.say(T.lai, MEO); boom(2); await m.nap(1500); await m.say(D.end); await m.nap(900);
      ride(); fly = null; walk = false; [0, 2].forEach(i => { bulbs[i].g.visible = true; }); set(lie(bx, bz + 1, -1)); C.tp(bx + .6, bz + 8); P.yaw = 0; C.pal.x = bx + 3; C.pal.z = bz + 8.4; C.pal.spot = { x: bx + 3, z: bz + 8.4 }; if (C.pal.a) C.pal.a.root.position.y = .14;
      Object.assign(cat, { x: bx - 2, z: bz + 8, y0: .14 }); cat.g.position.set(bx - 2, .14, bz + 8); cat.g.rotation.y = .5; bg(wave());
      m.carry({ build: p => { p.cyl(0, -.28, 0, .6, .3, GOLD, { seg: 14 }); p.ball(0, .1, 0, .5, RED[0], { seg: 12 }); for (const s of [-1, 1]) { p.cone(s * .4, .3, 0, .15, .75, GOLD, { seg: 7, rz: -s * .4 }); p.ball(s * .22, .25, .42, .15, '#ffffff', { seg: 8 }); p.ball(s * .22, .25, .55, .07, INK, { seg: 6 }); } p.soft(0, -.1, .5, .6, .25, .4, '#ff8a34', { b: .08 }); } }); G.sfx('star');
      m.shot({ x: bx, z: bz + 6, y: 1.9, yaw: 0, dist: 15, pitch: .28 });
    }
  }

  // ---------- mọi câu có thể đọc
  const lines = () => [...new Set([...Object.values(D), ...Object.values(Q), ...Object.values(V), ...Object.values(REV), ...Object.values(WHY), ...Object.values(BOX), ...Object.values(T), ...CS.flatMap(x => [COL[x][0], chose(x)]), ...[2, 5].flatMap(k => [by(k), why(k)]), ...range(1, 15).map(n => N[n]),
    ...range(1, 8).flatMap(k => [ord(k), find(k)]), ...SEAT.flatMap(a => [before(a), behind(a)]), ...[3, 4, 5].flatMap(k => [nhom(k), kth(k)]), ...MOVE.flatMap(a => [enter(a), leave(a)]), ...TS.flatMap(o => [put(o), who(o)]), ...MS.flatMap(o => [who(o), side('L', o), side('R', o)]), near('L', 'meo'), near('R', 'meo'), ...Object.keys(DIR).flatMap(d => [go(d), then(d)])])];

  C.mission({ id: 'g_quyluat', kid: 'bum', area: 'toan', skill: 'toan.quyluat', thay: ['q_denday', 'q_thutu', 'q_traiphai'], title: 'Đội trưởng múa rồng', icon: '🐉', giver: 'thitruong', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Robot ăn bánh mì chữ" (thay q_ghepcau, q_tamtrang): Ting Ting là robot máy nướng bánh mì, ăn lát bánh có chữ tiếng Anh rồi nướng ra đúng thứ nó vừa nói.
// Bé làm thầy giáo: đi tới từng lát bánh cho robot ăn thành câu. Ăn sai thì robot nướng nhầm, con vật phồng to, chui gầm giường. Ăn "a red bus" thì xe buýt bật ra, robot bay vèo sang Công Viên,
// rơi xuống lẫn lộn hết vui buồn giận sợ; bé cho ăn bánh mặt, tìm và chăm đàn bánh mì con. Kho từ, câu tả cảm xúc, lời giảng lấy nguyên từ quest_ghepcau.js và quest_tamtrang.js.
(function () {
  const C = G.CITY, W = C.W, P = C.player, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, INK = '#2b2140', CREAM = '#fff6e2', SUN = '#ffd23f', BLUE = '#3f9df5', RB = '🤖';
  if (!G.learn.SKILLS['en.cau']) G.learn.SKILLS['en.cau'] = 'Ghép từ thành câu tiếng Anh';
  if (!G.learn.SKILLS['en.camxuc']) G.learn.SKILLS['en.camxuc'] = 'Cảm xúc (tiếng Anh)';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), both = f => { f(-1); f(1); };

  // ---------- kho từ, câu (nguyên văn trò cũ)
  const COL = { red: '#ff5c6c', blue: '#3f8fff', green: '#4fc46a', yellow: '#ffd23f' }, KS = Object.keys(COL), OBJ = ['hat', 'cup', 'bag', 'box'], ANI = ['cat', 'dog', 'pig', 'hen', 'fox'];
  const PL = { on: 'on the bed', in: 'in the box', under: 'under the bed' }, OPP = { big: 'small', small: 'big', hot: 'cold', cold: 'hot', wet: 'dry', dry: 'wet' }, VW = { big: 'to', small: 'nhỏ', wet: 'ướt', dry: 'khô', hot: 'nóng', cold: 'lạnh', on: 'ở trên', in: 'ở trong', under: 'ở dưới' };
  const np = (k, o) => `a ${k} ${o}`, isS = (a, w) => `The ${a} is ${w}.`, plS = (a, p) => `The ${a} is ${PL[p]}.`, mean = w => `Từ này nghĩa là ${VW[w]}.`;
  const MOOD = ['happy', 'sad', 'angry', 'scared', 'tired', 'surprised'], ALL = [...MOOD, 'hungry', 'thirsty'], NEED = { hungry: 'food', thirsty: 'water', tired: 'a bed', sad: 'a hug' }, NK = Object.keys(NEED);
  const NOT = { sad: ['tired', 'scared', 'thirsty'], scared: ['surprised', 'sad', 'thirsty'], surprised: ['scared', 'happy', 'tired'], happy: ['surprised'], tired: ['sad', 'surprised'], hungry: ['thirsty'], thirsty: ['hungry', 'sad', 'scared'], angry: [] };      // hai cảm xúc dễ lẫn thì không đứng cạnh nhau
  const apart = (t, n, pool = MOOD) => { for (;;) { const r = []; some(pool, 9).forEach(d => { if (r.length < n && ![t, ...r].some(x => x === d || NOT[x].includes(d) || NOT[d].includes(x))) r.push(d); }); if (r.length === n) return r; } };
  const I = f => EN(`I am ${f}.`), He = (g, f) => EN(`${g === 'he' ? 'He' : 'She'} is ${f}.`), WasHe = f => EN(`He was ${f}.`), NowHe = f => EN(`Now he is ${f}.`), Who = f => EN(`Who is ${f}?`), HOW = EN('How are you?'), NHAP = EN('Who is not happy?'), TY = EN('Thank you!');
  const VI = { happy: 'Bạn này đang vui.', sad: 'Bạn này đang buồn.', angry: 'Bạn này đang tức giận.', scared: 'Bạn này đang sợ.', tired: 'Bạn này đang mệt.', hungry: 'Bạn này đang đói.', thirsty: 'Bạn này đang khát.', surprised: 'Bạn này đang ngạc nhiên.' };
  const TIP = { happy: 'Vui thì miệng cười thật tươi.', sad: 'Buồn thì miệng mếu, có nước mắt.', angry: 'Tức giận thì lông mày chau lại.', scared: 'Sợ thì mắt mở to, miệng run run.', tired: 'Mệt thì mắt lim dim, miệng ngáp.', hungry: 'Đói thì liếm môi, đĩa trống trơn.', thirsty: 'Khát thì thè lưỡi, cốc cạn khô.', surprised: 'Ngạc nhiên thì miệng tròn xoe.' };
  const HELP = { hungry: 'Đói thì cần ăn.', thirsty: 'Khát thì cần uống nước.', tired: 'Mệt thì cần đi ngủ.', sad: 'Buồn thì cần một cái ôm.' };
  const SIT = [
    { id: 'kem', f: 'sad', no: ['happy', 'scared'], t: 'Kem của bạn rơi mất rồi.' }, { id: 'qua', f: 'happy', no: ['sad', 'angry', 'scared'], t: 'Bạn được tặng một món quà to.' },
    { id: 'nhen', f: 'scared', no: ['happy', 'angry', 'tired'], t: 'Một con nhện to bò tới gần bạn.' }, { id: 'tho', f: 'surprised', no: ['sad', 'angry'], t: 'Ồ, có con thỏ chui ra từ cái mũ!' },
    { id: 'khuya', f: 'tired', no: ['happy', 'angry'], t: 'Khuya lắm rồi mà bạn chưa ngủ.' }, { id: 'nang', f: 'thirsty', no: ['happy', 'angry'], t: 'Trời nắng to mà bình nước cạn khô.' },
  ];
  const O = {   // lời trò cũ
    show: 'Robot muốn tìm món này. Con nghe nhé.', isThis: 'Hình này là', feel: 'Theo con, bạn thấy thế nào?', make: 'Con nghe rồi ghép từ theo thứ tự nhé.', self: 'Con nhìn hình rồi tự ghép câu nhé.', color: 'Tiếng Anh nói màu trước, tên đồ vật sau.', first: 'Con nghe xem từ nào đứng trước nhé.', ear: 'Con nghe lại cả câu nhé.', look: 'Con nhìn lại hình nhé.', where: 'Câu bắt đầu bằng bạn nào, rồi mới nói ở đâu.', chose: 'Con chọn', say: 'Con nói to cùng robot nhé.',
    again: 'Con nghe lại nhé.', tap: 'Con tìm hết nhé.', noth: 'Mình tìm bạn không vui cơ.', was: 'Con sửa mặt cho đúng với bây giờ nhé.', old: 'Đây là lúc trước. Bây giờ bạn khác rồi.', ph: 'Con đưa đúng thứ cho từng bạn nhé.', one: 'Con nghe lại câu về bạn này nhé.', lie: 'Có một bạn nói nhầm. Đó là bạn nào?', yes: 'Bạn này nói đúng rồi.',
  };
  const N = {   // câu mới
    an: 'Mình là Ting Ting. Mình ăn bánh mì chữ!', sai: 'Ối! Ting Ting nướng nhầm rồi.', dau: 'Ối! Rơi trúng đầu thầy rồi!', nghe: 'Con nghe, rồi chọn bánh mì cho đúng câu nhé.', chua: 'Ting Ting chưa ăn miếng nào.', truoc: 'Mình nói từ này trước nhé.', gai: 'Bạn trai đội mũ, bạn gái cài nơ.',
    bay: 'Xe buýt to quá, Ting Ting bay mất rồi!', xe: 'Con lái xe buýt đi tìm Ting Ting nhé.', 
    lan: 'Ting Ting chóng mặt, lẫn hết vui với buồn rồi!', mat: 'Con cho Ting Ting ăn đúng bánh mặt nhé.', be: 'Con nghe, rồi bế bánh mì con tới thứ bạn cần nhé.',
  };
  const story = h => `${h} ơi, hôm nay con làm thầy giáo của robot nhé!`, chao = h => `${h} ơi, mình là robot. Mình muốn học nói tiếng Anh!`, end = 'Robot nói được tiếng Anh rồi! Con là thầy giáo giỏi!';

  // ---------- khuôn mặt phẳng, quay về hướng nam, tâm (0,0,0), rộng chừng 1.7
  const face = (p, k, x = 0, y = 0, z = 0, s = 1) => p.at(x, y, z, 0, q => {
    const dot = (a, b, r, c, o = {}) => q.ball(a, b, o.z || 0, r, c, { seg: o.seg || 8, sy: o.sy, sz: .35, rz: o.rz }), line = (f, r, c = INK, n = 9) => { for (let i = 0; i < n; i++) { const [a, b] = f(i / (n - 1) * 2 - 1); q.ball(a, b, .02, r, c, { seg: 6, sz: .5 }); } };
    const eye = (r, pu, dy = 0) => both(e => { dot(e * .42, .22, r, '#ffffff', { seg: 12 }); dot(e * .4, .22 + dy, pu, INK, { z: r * .28 }); dot(e * .4 + pu * .4, .22 + dy + pu * .4, pu * .34, '#ffffff', { z: r * .28 + pu * .35, seg: 5 }); }), brow = (tilt, h, w = .38) => both(e => q.box(e * .42, h, .06, w, .1, .08, INK, { rz: e * tilt, flat: 1 })), drop = (a, b, r) => { q.ball(a, b, .1, r, '#3fb4ff', { seg: 8, sz: .5 }); q.cone(a, b + r * .4, .1, r * .85, r * 1.5, '#3fb4ff', { seg: 8 }); };
    const open = (w, h, yy) => { dot(0, yy, w, '#8e2140', { seg: 14, sy: h / w }); dot(0, yy - h * .45, w * .55, '#ff7f9a', { sy: .5, z: .06 }); };
    if (k === 'happy') { both(e => line(u => [e * .42 + u * .2, .12 + (1 - u * u) * .2], .055)); for (const [b, w] of [[-.26, .78], [-.36, .66], [-.46, .46]]) q.box(0, b, .01, w, .12, .05, '#8e2140', { flat: 1 }); q.box(0, -.2, .04, .62, .08, .05, '#ffffff', { flat: 1 }); dot(0, -.42, .14, '#ff7f9a', { sy: .6, z: .05 }); }
    else if (k === 'sad') { eye(.19, .1, -.04); brow(-.5, .5); line(u => [u * .27, -.52 + (1 - u * u) * .2], .055); both(e => drop(e * .5, -.16, .1)); }
    else if (k === 'angry') { eye(.17, .09); brow(.55, .38, .46); q.box(0, -.52, 0, .74, .3, .07, INK, { flat: 1 }); q.box(0, -.48, .03, .64, .22, .06, '#ffffff', { flat: 1 }); for (const a of [-.16, 0, .16]) q.box(a, -.48, .06, .035, .22, .04, INK, { flat: 1 }); }
    else if (k === 'scared') { eye(.27, .075); brow(-.42, .6); line(u => [u * .34, -.4 + sin(u * 9.4) * .075], .05, INK, 17); drop(.78, .44, .1); }
    else if (k === 'tired') { both(e => { dot(e * .42, .2, .2, '#b9a4e6', { seg: 12 }); line(u => [e * .42 + u * .2, .14 - (1 - u * u) * .06], .05, INK, 7); }); open(.24, .17, -.4); }
    else if (k === 'surprised') { eye(.25, .1); brow(-.12, .62); dot(0, -.4, .17, '#8e2140', { seg: 12, sy: 1.35 }); }
    else if (k === 'hungry') { eye(.2, .12); line(u => [u * .32, -.3 - (1 - u * u) * .14], .05); q.ball(.26, -.42, .08, .17, '#ff7f9a', { seg: 8, sy: 1.25, sz: .5 }); drop(-.26, -.56, .08); }
    else if (k === 'thirsty') { eye(.18, .1); brow(-.4, .52); open(.27, .16, -.32); q.soft(0, -.8, .1, .28, .46, .1, '#ff7f9a', { b: .04 }); both(e => drop(e * .8, .4, .09)); }
    else { eye(.18, .1); line(u => [u * .2, -.36], .05, INK, 6); }
    if (k !== 'scared' && k !== 'angry') both(e => dot(e * .72, -.16, .12, '#ff9fb2', { sy: .75 })); if (k === 'angry') both(e => dot(e * .74, -.12, .15, '#ff4b4b'));
  }, s);

  // ---------- lát bánh mì. o: { word, jam, mood, icon }
  const CR = '#c8813c', slice = (p, o = {}) => {
    p.soft(0, 0, 0, 2.36, 1.7, .5, CR, { b: .2 }); p.soft(0, 1.2, 0, 2.6, 1.15, .5, CR, { b: .24 }); p.soft(0, .18, .09, 2, 1.5, .46, '#ffe9c0', { b: .2 }); p.soft(0, 1.36, .09, 2.22, .83, .46, '#ffe9c0', { b: .2 });
    if (o.jam) { p.ball(0, 1.2, .3, 1, o.jam, { seg: 16, sy: .74, sz: .1 }); p.ball(.5, .5, .3, .2, o.jam, { seg: 8, sy: 1.4, sz: .4 }); }
    const ww = o.word && !o.mood && o.word.split(' '); if (ww && ww.length > 1) ww.forEach((w, i) => p.sign(0, i ? .3 : 1.12, .43, w, { w: 2, h: 1, bg: 'none', fg: INK, board: false })); else if (o.word) p.sign(0, o.mood ? .33 : o.icon ? 1.12 : .72, .43, o.word, { w: o.mood ? 1.7 : 1.92, h: o.mood ? .58 : 1.05, bg: 'none', fg: INK, board: false }); if (o.icon) p.sign(0, -.02, .43, o.icon, { w: 1.9, h: 1.5, bg: 'none', board: false });
    if (o.mood) face(p, o.mood, 0, 1.58, .36, .9);
  };
  const stand = (o, s = 1) => p => p.at(0, .4, -.75, 0, q => slice(q, o), s);
  // bánh mì con: lát bánh có chân tay, mặt biểu cảm. g: 'he' đội mũ, 'she' cài nơ
  const baby = (k, g, s = 1) => p => p.at(0, 0, 0, 0, q => {
    both(e => { q.cyl(e * .4, .1, 0, .1, .45, CR, { seg: 6 }); q.ball(e * .42, .12, .12, .2, '#ff7a6b', { seg: 8, sy: .6, sz: 1.4 }); q.ball(e * 1.02, k === 'happy' ? 1.6 : 1, .1, .17, CR, { seg: 7, sy: 1.7, rz: e * (k === 'happy' ? -.8 : .5) }); });
    q.at(0, .45, 0, 0, r => { slice(r); face(r, k, 0, 1.18, .36, 1.08); }, .86);
    if (g === 'he') { q.ball(0, 2.42, 0, .72, BLUE, { seg: 14, sy: .55 }); q.soft(0, 2.36, .62, .95, .1, .6, '#2c6fd0', { b: .04 }); } if (g === 'she') { both(e => q.cone(e * .1, 2.72, .1, .34, .62, '#ff4f9b', { seg: 8, rz: e * -PI / 2 })); q.ball(0, 2.72, .1, .2, SUN, { seg: 8 }); }
  }, s);

  // ---------- đồ robot nướng ra
  const THING = {
    hat: c => p => { p.cyl(0, 0, 0, 1.75, .16, c, { seg: 24 }); p.cyl(0, .1, 0, 1.05, 1, c, { r2: .85, seg: 18 }); p.ball(0, 1.05, 0, .86, c, { seg: 16, sy: .4 }); p.cyl(0, .16, 0, 1.08, .3, CREAM, { r2: 1.03, seg: 18 }); p.ball(.75, .4, .75, .28, '#ffffff', { seg: 8 }); p.ball(.8, .4, .92, .13, SUN, { seg: 6 }); },
    cup: c => p => { p.cyl(0, 0, 0, .85, 1.75, c, { r2: 1.05, seg: 20 }); p.cyl(0, 1.7, 0, 1.12, .12, CREAM, { seg: 20 }); p.cyl(0, 1.76, 0, .92, .08, '#7a4a2c', { seg: 18, flat: 1 }); p.ring(1.1, .9, 0, .5, .15, c, { seg: 14 }); for (const [a, b] of [[-.3, .2], [.3, .1], [0, -.3]]) p.ball(a, 1.88, b, .22, '#ffffff', { seg: 7 }); },
    bag: c => p => { p.soft(0, 0, 0, 2, 1.8, 1.1, c, { b: .3 }); p.soft(0, 1.05, .12, 2.12, .85, 1.12, c, { b: .3 }); p.box(0, .95, .66, 1.7, .08, .08, CREAM); p.soft(0, .75, .62, .4, .45, .16, SUN, { b: .06 }); p.ring(0, 1.95, 0, .48, .12, INK, { seg: 14 }); p.soft(0, .15, .5, 1.3, .55, .3, CREAM, { b: .1 }); },
    box: c => p => { p.box(0, 0, 0, 1.9, .1, 1.7, c); both(e => { p.box(e * .9, 0, 0, .12, 1.45, 1.7, c); p.box(0, 0, e * .8, 1.9, 1.45, .12, c); p.box(e * 1.22, 1.38, 0, .75, .1, 1.7, c, { rz: e * -.45 }); }); p.box(0, .55, .88, 1.94, .28, .04, CREAM); p.box(0, .1, 0, 1.6, .9, 1.4, INK); },
  };
  const busBody = p => { p.soft(0, .4, 0, 2.4, 1.25, 4.8, COL.red, { b: .26 }); p.soft(0, 2.85, 0, 2.42, .42, 4.7, COL.red, { b: .18 }); both(e => { for (const z of [2.1, .75, -.7, -2.1]) p.box(e * 1.08, 1.6, z, .16, 1.3, .18, COL.red); p.box(e * 1.2, 1.2, 0, .06, .18, 4.2, CREAM); p.cyl(e * .82, 1, 2.38, .25, .08, '#fffbe0', { seg: 12, rx: PI / 2 }); }); p.box(0, .72, 2.4, 1, .16, .06, INK); p.at(0, 3.2, -.3, 0, q => slice(q), .8); p.sign(0, 2.78, 2.42, 'BUS', { w: 1.5, h: .5, bg: INK, fg: '#ffd95e', board: false }); };
  C.car({ id: 'xebanhmi', name: 'Xe buýt đỏ', icon: '🚌', speed: 19, seat: [-.5, .85, .3], seat2: [.5, .85, .3], build(p, wheel) { busBody(p); both(e => { wheel(e * 1.12, 1.45, .52, CREAM); wheel(e * 1.12, -1.45, .52, CREAM); }); } });
  const bus = p => { busBody(p); both(e => { for (const z of [-1.45, 1.45]) p.cyl(e * 1.14 - .15, .52, z, .52, .3, '#39324f', { seg: 14, rz: -PI / 2 }); }); };

  // con vật tròn. tint: đổi màu khi nóng, lạnh
  const FUR = { cat: '#ffb04d', dog: '#c98d55', pig: '#ffa3ba', hen: '#fffdf6', fox: '#ff7a2f' };
  const animal = (a, tint) => p => {
    const c = tint || FUR[a]; p.ball(0, .72, -.15, .72, c, { seg: 14, sz: 1.15 });
    if (a === 'hen') { p.ball(0, 1.45, .3, .5, c, { seg: 12 }); for (const x of [-.18, 0, .18]) p.ball(0, 2 - abs(x) * .3, .3 + x, .16, '#ff3d4d', { seg: 7 }); p.cone(0, 1.4, .75, .15, .38, '#ff9f2e', { seg: 7, rx: PI / 2 }); p.ball(0, 1.18, .74, .13, '#ff3d4d', { seg: 7, sy: 1.4 }); both(e => { p.ball(e * .2, 1.56, .72, .08, INK, { seg: 7 }); p.ball(e * .72, .8, -.2, .36, '#eadfc8', { seg: 8, sz: 1.5, sy: .9 }); p.cyl(e * .25, 0, 0, .07, .3, '#ff9f2e', { seg: 5 }); p.ball(e * .25, .06, .12, .17, '#ff9f2e', { seg: 6, sy: .4, sz: 1.5 }); }); for (const x of [-.25, 0, .25]) p.ball(x, 1.15, -.95, .24, x ? c : '#eadfc8', { seg: 7, sy: 1.7 }); return; }
    both(e => { for (const z of [.35, -.6]) p.cyl(e * .38, 0, z, .17, .4, c, { seg: 7 }); p.ball(e * .24, 1.52, .86, .095, INK, { seg: 8 }); p.ball(e * .22, 1.56, .94, .035, '#ffffff', { seg: 5 }); p.ball(e * .42, 1.28, .78, .11, '#ff9fb2', { seg: 6, sz: .5 });
      if (a === 'cat' || a === 'fox') { p.cone(e * .38, 1.78, .3, .26, a === 'fox' ? .7 : .5, c, { seg: 4, rz: -e * .25 }); p.cone(e * .38, 1.8, .4, .14, .32, a === 'fox' ? INK : '#ff9fb2', { seg: 4, rz: -e * .25 }); } if (a === 'dog') p.ball(e * .62, 1.35, .28, .22, '#7c4d2a', { seg: 8, sy: 2, rz: e * .25 }); if (a === 'pig') p.cone(e * .36, 1.85, .4, .24, .34, '#ff7f9f', { seg: 5, rz: -e * .5, rx: .4 }); });
    p.ball(0, 1.42, .35, .62, c, { seg: 14 });
    if (a === 'pig') { p.cyl(0, 1.3, .85, .24, .2, '#ff7f9f', { seg: 12, rx: PI / 2 }); both(e => p.ball(e * .09, 1.3, 1.06, .05, '#a83a5c', { seg: 5 })); p.ring(0, .95, -1, .16, .06, '#ff7f9f', { seg: 10 }); }
    else { p.ball(0, 1.24, .85, .25, a === 'cat' ? '#fff3df' : '#ffffff', { seg: 9, sy: .75 }); p.ball(0, 1.34, 1.05, .09, a === 'cat' ? '#ff7f9f' : INK, { seg: 7 }); p.ball(0, 1.05, -1.05, a === 'fox' ? .32 : .15, c, { seg: 8, sy: a === 'dog' ? 2 : 2.4, rx: -.5 }); if (a === 'fox') p.ball(0, 1.65, -1.38, .22, '#ffffff', { seg: 7 }); }
  };
  const bed = p => { both(e => { for (const z of [-1.2, 1.2]) p.box(e * 2.35, 0, z, .26, 1.4, .26, '#a8693c'); }); p.box(0, 1.25, 0, 5, .25, 2.7, '#c98a4b'); p.soft(0, 1.45, 0, 4.8, .5, 2.6, '#ffffff', { b: .18 }); p.soft(.75, 1.5, 0, 3.3, .53, 2.7, '#6cb8ff', { b: .18 }); p.soft(-1.75, 1.9, 0, 1.05, .35, 1.7, '#ffd9e6', { b: .15 }); p.soft(-2.5, 0, 0, .3, 3, 2.8, '#a8693c', { b: .12 }); };
  const carton = p => { p.box(0, 0, 0, 2.4, .1, 2, '#e0a868'); both(e => { p.box(e * 1.15, 0, 0, .12, 1.15, 2, '#d99a55'); p.box(0, 0, e * .95, 2.4, 1.15, .12, '#e8b377'); p.box(e * 1.5, 1.1, 0, .8, .08, 2, '#e8b377', { rz: e * -.5 }); }); };
  const cloud = p => { for (const [x, y, r] of [[-.9, 0, .6], [0, .25, .85], [.9, 0, .6]]) p.ball(x, y, 0, r, '#8fa3c4', { seg: 10 }); p.part(0, -.6, 0, q => { for (let i = 0; i < 12; i++) q.ball(((i * 5) % 12) / 6 - .95, -(i % 4) * .8, ((i * 7) % 5) / 4 - .5, .11, '#3fb4ff', { seg: 6, sy: 2 }); }, (g, t) => { g.position.y = -.6 - (t * 2.2 % .8); }); };
  // khô: trời mưa mà bạn đứng dưới ô, không ướt giọt nào
  const umbrella = p => { for (const [x, y, r] of [[-.9, 0, .6], [0, .25, .85], [.9, 0, .6]]) p.ball(x, y + 5, 0, r, '#8fa3c4', { seg: 10 }); p.cyl(1.35, 0, .2, .09, 3.3, '#a8693c', { seg: 6 }); p.cone(.1, 3.2, 0, 2.3, 1, '#ff5d86', { seg: 10 }); p.ball(.1, 4.2, 0, .14, SUN, { seg: 6 }); for (const [x, y] of [[-2.5, 1], [-2.6, 2.6], [2.7, .8], [2.6, 2.4], [-1.2, 4.2], [1.3, 4.3]]) p.ball(x, y, .3, .12, '#3fb4ff', { seg: 6, sy: 2 }); };
  const hotSun = p => p.part(0, 0, 0, q => { q.ball(0, 0, 0, .85, SUN, { seg: 14, sz: .5 }); for (let i = 0; i < 10; i++) q.cone(cos(i * PI / 5) * .95, sin(i * PI / 5) * .95, 0, .2, .55, '#ff9f2e', { seg: 5, rz: i * PI / 5 - PI / 2 }); }, (g, t) => { g.rotation.z = t * .8; });
  const ice = p => { p.at(0, 1.85, .35, 0, q => { q.ball(0, 0, 0, .62, '#ff5d86', { seg: 12, sy: .7 }); q.cyl(0, -.12, 0, .64, .22, '#ffffff', { seg: 12 }); q.ball(0, .5, 0, .22, '#ffffff', { seg: 7 }); }); for (let i = 0; i < 9; i++) { const a = i * .7; p.raw(new window.THREE.OctahedronGeometry(1, 0), cos(a) * 1.5, .2 + (i % 3) * .15, sin(a) * 1.3, .28, .6, .28, i % 2 ? '#dff6ff' : '#9fdcff', { flat: 1 }); } for (let i = 0; i < 10; i++) p.ball(sin(i * 2.4) * 1.7, 1 + (i % 5) * .5, cos(i * 2.4) * 1.1, .1, '#ffffff', { seg: 5 }); };
  // tình huống cho robot
  const SCENE = {
    kem: p => { p.ball(0, .08, 0, 1.15, '#ff9fc4', { seg: 14, sy: .14 }); p.ball(.1, .55, 0, .75, '#ff9fc4', { seg: 12, sy: .8 }); p.cone(.25, .85, 0, .62, 1.6, '#e6a55c', { seg: 12, rz: -.3 }); both(e => p.ball(e * .9, .1, .5, .22, '#ff9fc4', { seg: 7, sy: .5 })); },
    qua: p => { p.soft(0, 0, 0, 2.2, 1.9, 2.2, '#b48cff', { b: .14 }); p.box(0, 0, 0, .4, 1.94, 2.26, SUN); p.box(0, 0, 0, 2.26, 1.94, .4, SUN); both(e => p.ball(e * .5, 2.25, 0, .48, '#ff5d86', { seg: 10, sy: .7, sz: .5, rz: e * .4 })); p.ball(0, 2.1, 0, .25, '#ff8fb0', { seg: 8 }); },
    nhen: p => { p.cyl(0, 2, 0, .035, 9, '#ffffff', { seg: 4 }); p.ball(0, 1.45, -.2, .9, '#5b4a7a', { seg: 14 }); p.ball(0, 1.2, .6, .52, '#6f5c94', { seg: 12 }); both(e => { p.ball(e * .19, 1.35, 1.02, .17, '#ffffff', { seg: 9 }); p.ball(e * .17, 1.35, 1.17, .08, INK, { seg: 7 }); for (let i = 0; i < 4; i++) { const z = .5 - i * .4; p.cyl(e * .6, 1.4, z, .08, 1.05, INK, { seg: 5, rz: -e * 1.05 }); p.cyl(e * 1.5, .5, z, .07, 1.45, INK, { seg: 5, rz: e * .06 }); p.ball(e * 1.5, .5, z, .13, '#ff7aa2', { seg: 6 }); } }); for (let i = -2; i <= 2; i++) p.ball(i * .08, .98 + i * i * .014, 1.08, .035, INK, { seg: 5 }); },
    tho: p => { p.cyl(0, 0, 0, .95, 1.5, '#33304a', { r2: 1.1, seg: 18 }); p.cyl(0, .9, 0, 1.06, .28, '#f0525c', { seg: 18 }); p.cyl(0, 1.45, 0, 1.6, .12, '#33304a', { seg: 22 }); p.part(0, 1.4, 0, q => { q.ball(0, .75, 0, .66, '#ffffff', { seg: 14 }); both(e => { q.ball(e * .27, 1.75, -.05, .17, '#ffffff', { seg: 8, sy: 3.6, rz: -e * .12 }); q.ball(e * .27, 1.75, .06, .09, '#ff9fc4', { seg: 7, sy: 4.4, rz: -e * .12 }); q.ball(e * .24, .85, .6, .09, INK, { seg: 7 }); q.ball(e * .75, .25, .55, .2, '#ffffff', { seg: 8 }); }); q.ball(0, .68, .66, .09, '#ff7f9f', { seg: 6 }); q.box(0, .42, .62, .18, .16, .05, '#ffffff'); }, (g, t) => { g.position.y = 1.15 + abs(sin(t * 2.4)) * .5; }); },
    khuya: p => { p.soft(0, 0, 0, 3.8, 4.1, .3, '#3a3a78', { b: .12 }); p.ball(-1, 3.1, .2, .6, '#ffe89a', { seg: 14, sz: .3 }); p.ball(-.72, 3.24, .34, .5, '#3a3a78', { seg: 12, sz: .3 }); for (const [x, y] of [[.3, 3.6], [1.3, 3.3], [-1.4, 1.9], [1.5, .7], [-.3, 2.6]]) p.ball(x, y, .2, .1, SUN, { seg: 5 }); p.cyl(.45, 1.75, .2, 1.12, .14, INK, { seg: 22, rx: PI / 2 }); p.cyl(.45, 1.75, .26, 1, .14, '#ffffff', { seg: 22, rx: PI / 2 }); for (let i = 0; i < 12; i++) p.ball(.45 + sin(i * PI / 6) * .84, 1.75 + cos(i * PI / 6) * .84, .42, .06, INK, { seg: 5 }); for (let i = 0; i < 8; i++) p.ball(.45, 1.75 + i * .09, .44, .07, INK, { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(.45 - sin(PI / 6) * i * .09, 1.75 + cos(PI / 6) * i * .09, .44, .09, '#ff5d5d', { seg: 5 }); },
    nang: p => { p.disc(0, 0, 2, '#f3dc9a', .08); p.at(-1.3, 3.9, -.3, 0, hotSun); p.soft(.6, 0, 0, 2, 1.2, 1.6, '#c98a4b', { b: .15 }); p.at(.6, 1.2, 0, 0, p => { p.cyl(0, .05, 0, .72, 1.75, '#eefaff', { seg: 18 }); p.cyl(0, .05, .02, .74, .1, '#3fb4ff', { seg: 18 }); p.cyl(0, 1.8, 0, .72, .4, '#eefaff', { r2: .36, seg: 18 }); p.cyl(0, 2.2, 0, .4, .35, '#3f8fff', { seg: 14 }); for (const y of [.6, 1, 1.4]) p.box(0, y, .7, .5, .05, .06, '#9fc4d8'); }); },
  };
  const HEART = () => HEART.g || (HEART.g = (T => { const s = new T.Shape(); s.moveTo(0, -.95); s.bezierCurveTo(-.35, -.55, -1, -.2, -1, .32); s.bezierCurveTo(-1, .95, -.2, 1, 0, .48); s.bezierCurveTo(.2, 1, 1, .95, 1, .32); s.bezierCurveTo(1, -.2, .35, -.55, 0, -.95); return new T.ExtrudeGeometry(s, { depth: .3, curveSegments: 6, bevelEnabled: true, bevelThickness: .16, bevelSize: .12, bevelSegments: 2 }).translate(0, 0, -.15); })(window.THREE));
  // thứ các bạn cần
  const THG = {
    hungry: p => { p.cyl(0, .05, 0, 1.5, .14, '#ffffff', { seg: 22 }); p.at(0, 1.5, -.25, 0, q => { q.cyl(0, 0, 0, 1.4, .2, '#d9933f', { rx: PI / 2 - .25, seg: 22 }); q.cyl(0, .03, .12, 1.2, .14, '#ffd35c', { rx: PI / 2 - .25, seg: 22, flat: 1 }); for (const [a, b] of [[-.5, .45], [.5, .5], [0, -.1], [-.55, -.45], [.55, -.4], [0, .85]]) q.ball(a, b, .32 - b * .26, .23, '#f0403c', { seg: 9, sz: .4 }); for (const [a, b] of [[-.1, .4], [.3, .05], [-.4, 0]]) q.ball(a, b, .32 - b * .26, .1, '#4aa84e', { seg: 6 }); }); },
    thirsty: p => { p.cyl(0, 0, 0, .85, 2.3, '#4fb4ff', { r2: 1.08, seg: 20, top: '#a5deff' }); p.cyl(0, 2.3, 0, 1.13, .5, '#eefaff', { r2: 1.2, seg: 20, open: true }); p.cyl(0, 2.26, 0, 1.05, .1, '#d5f1ff', { seg: 20, flat: 1 }); p.cyl(.35, 1.6, 0, .1, 2.2, '#ff5d86', { seg: 8, rz: -.25 }); for (let i = 0; i < 5; i++) p.ball(sin(i * 2) * .45, .5 + i * .35, .85, .11, '#ffffff', { seg: 6 }); },
    tired: p => p.at(0, 0, 0, 0, bed, .62), sad: p => { p.raw(HEART(), 0, 1.35, 0, 1.25, 1.25, 1.1, '#ff5d86'); both(e => { p.ball(e * .4, 1.62, .42, .12, INK, { seg: 8 }); p.ball(e * 1.35, 1.15, .35, .24, '#ff8fb0', { seg: 8, sy: 2.6, rz: e * .9 }); p.ball(e * 1.85, 1.6, .55, .28, '#ff8fb0', { seg: 8 }); }); for (let i = -3; i <= 3; i++) p.ball(i * .1, 1.15 + i * i * .017, .46, .055, INK, { seg: 5 }); },
  };
  const books = p => { [['#ff6f7d', 5, 3.2, .1], ['#57c46a', 4.6, 3, -.08], ['#ffb52e', 4.2, 2.8, .05]].forEach(([c, w, d, r], i) => { p.box(0, i * .46, 0, w, .46, d, c, { ry: r }); p.box(0, i * .46 + .08, .06, w - .2, .3, d, '#fffaf0', { ry: r }); }); };
  const board = p => { both(e => p.box(e * 1.7, 0, 0, .24, 4.6, .3, '#a8693c')); p.soft(0, 1, 0, 4.6, 3.6, .3, '#a8693c', { b: .1 }); p.box(0, 1.2, .1, 4.2, 3.2, .16, '#3b8f72'); p.box(0, .95, .3, 4.2, .14, .4, '#a8693c'); };

  // ---------- robot máy nướng Ting Ting
  function robot(m, x, y, z) {
    const T = window.THREE, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const r = m.prop(p => {
      p.soft(0, .7, 0, 3.2, 2.5, 2.1, BLUE, { b: .42 }); p.soft(0, .62, 0, 3.3, .4, 2.2, '#2c6fd0', { b: .15 }); p.soft(0, 3.02, 0, 2.9, .28, 1.85, '#dfe7f0', { b: .1 }); for (const e of [-.42, .42]) p.box(0, 3.22, e, 2.3, .1, .46, INK);
      p.soft(0, 1.12, 1, 2.5, 1.75, .16, CREAM, { b: .07 }); both(e => { p.cyl(e * .8, .2, 0, .2, .6, '#7f8ea3', { seg: 8 }); p.soft(e * .8, -.02, .25, .95, .42, 1.4, SUN, { b: .16 }); }); p.box(1.6, 1.1, 0, .08, 1.6, .34, INK); p.cyl(-1.62, 1.6, 0, .3, .14, SUN, { rz: PI / 2, seg: 12 });
      for (let i = 0; i < 6; i++) p.ball(.3 + sin(i) * .3, .9 - i * .14, -1.2 - i * .22, .13, INK, { seg: 6 }); p.soft(.1, .05, -2.6, .5, .35, .5, '#ff7a6b', { b: .1 });
    }, x, y, z, { sr: 1.7 });
    const box = new T.Group(); [...r.g.children].forEach(c => box.add(c)); r.g.add(box);
    const arm = e => { const g = mesh(p => { p.cyl(0, -.95, 0, .17, .95, '#7f8ea3', { seg: 8 }); p.ball(0, -1.05, 0, .34, SUN, { seg: 10 }); }); g.position.set(e * 1.62, 1.95, .2); box.add(g); return g; }, aL = arm(1), aR = arm(-1), lev = mesh(p => { p.soft(0, 0, 0, .5, .3, .62, '#ff5d5d', { b: .1 }); }); lev.position.set(1.82, 2.3, 0); box.add(lev);
    let mood = 'calm', fc = null, fx = [], t0 = 0, gulp = 0; const drop = g => { box.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); };
    const bit = { sad: p => p.ball(0, 0, 0, .2, '#3fb4ff', { seg: 8, sy: 1.3 }), angry: p => p.ball(0, 0, 0, .34, '#ffffff', { seg: 8 }), happy: p => p.raw(HEART(), 0, 0, 0, .28, .28, .28, '#ff5d86', { flat: 1 }), scared: p => p.ball(0, 0, 0, .13, '#3fb4ff', { seg: 7, sy: 1.6 }), tired: p => p.sign(0, 0, 0, 'Z', { w: .8, h: .8, bg: 'none', fg: '#5a4bd0', board: false }), surprised: p => p.raw(new T.OctahedronGeometry(1, 0), 0, 0, 0, .2, .32, .2, SUN, { flat: 1 }) };
    const api = { r, box, get mood() { return mood; }, get x() { return r.x; }, get z() { return r.z; }, get y() { return r.y0; },
      act(k) { mood = k; t0 = C.now; if (fc) drop(fc); fc = mesh(p => face(p, k, 0, 2, 1.17, 1.14)); box.add(fc); fx.forEach(drop); fx = bit[k] ? range(k === 'tired' ? 3 : 10).map(() => { const g = mesh(bit[k]); box.add(g); return g; }) : []; },
      gulp() { gulp = C.now; }, hop: (nx, nz, ny = 0, ms = 600, arc = 1.6) => r.move(nx, ny, nz, ms, arc) };
    const tick = now => {
      const t = now - t0, k = mood, s = sin; let rx = 0, rz = 0, ry = 0, hy = 0, sy = 1, sx = 1, a = .25, b = .25; const q = now - gulp;
      if (k === 'happy') { hy = abs(s(t * 6)) * .7; rz = s(t * 6) * .12; a = b = 2.6 + s(t * 12) * .3; } else if (k === 'sad') { rx = .2; hy = -abs(s(t * 5)) * .06; sy = .96 + s(t * 10) * .03; a = b = .1; } else if (k === 'angry') { rz = s(t * 38) * .035; ry = s(t * 5) * .16; hy = abs(s(t * 9)) * .22; a = 1.3 + s(t * 30) * .2; b = 1.3 - s(t * 30) * .2; }
      else if (k === 'scared') { rz = s(t * 42) * .05; sy = .86; sx = 1.05; a = b = 2.2 + s(t * 40) * .08; } else if (k === 'tired') { rz = .2 + s(t * 1.4) * .1; sy = .95 + s(t * 1.4) * .04; a = b = .05; } else if (k === 'surprised') { sy = 1 + Math.max(0, .22 - t * .1) + s(t * 7) * .03; hy = Math.max(0, s(Math.min(t * 5, PI))) * 1.3; a = b = 2; } else { sy = 1 + s(now * 2.4) * .015; a = .3 + s(now * 2) * .1; b = .3 - s(now * 2) * .1; }
      if (q < .5) { const u = s(q * 2 * PI); sy *= 1 - u * .2; sx *= 1 + u * .1; } lev.position.y = q < .5 ? 1.3 : 2.3;
      box.rotation.set(rx, ry, rz); box.position.y = hy; box.scale.set(sx, sy, sx); aL.rotation.z = a; aR.rotation.z = -b;
      fx.forEach((g, i) => {
        const n = fx.length, u = (t * (k === 'tired' ? .35 : .9) + i / n) % 1, e = i % 2 ? 1 : -1;
        if (k === 'sad') g.position.set(e * (.6 + u * 2.3), 2.2 + 5 * u * (1 - u) * 1.3 - u * 2, 1.35 + u * .5); else if (k === 'angry') { g.position.set(e * (.6 + u * .7), 3.3 + u * 2.2, 0); g.scale.setScalar(.4 + u); } else if (k === 'happy') g.position.set(s(i * 2.4) * 2.3, 2.4 + u * 2.6, .6 + cos(i * 2.4) * .8);
        else if (k === 'scared') g.position.set(e * (1.7 + u * .9), 2.8 + u * .8 - u * u * 1.6, .7); else if (k === 'tired') { g.position.set(1.2 + u * 1.2, 3.2 + u * 1.8, .8); g.scale.setScalar(.6 + u * .8); } else { const v = Math.min(1, t * 1.6); g.position.set(cos(i * .63) * (1.4 + v * 1.2), 2.2 + sin(i * .63) * (1.2 + v), 1); g.rotation.z = now * 3; }
      });
    }; W.ticks.add(tick); m.clean(() => W.ticks.delete(tick)); api.act('calm'); return api;
  }

  async function steps(m, lv) {
    const S = C.blocks.school, sx = S.x, sz = S.z + 8, K = C.blocks.park, kx = K.x, kz = K.z + 8, L1 = lv === 1, L3 = lv === 3, voi = m.npc('nschool');
    const bg = p => { p.catch(() => {}); return p; }, talk = (t, w) => bg(m.say(t, w)), hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    m.clean(() => { if (voi && voi.home) { voi.x = voi.home.x; voi.z = voi.home.z; voi.yaw = voi.home.yaw; } });
    const every = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); };
    const R = robot(m, sx + 11, 0, sz - 6); let desk = m.prop(books, sx, 0, sz - 7.6, { shadow: false }); const RY = 1.4;
    // cho ăn: lát bánh bay vào khe nướng
    const feed = async (o, from = P, ms = 620) => { const t = m.prop(p => p.at(0, -.9, 0, 0, q => slice(q, o), .8), from.x, 2.2, from.z - .6, { shadow: false }); await t.move(R.x, R.y + 3.6, R.z, ms, 2); G.sfx('pop'); await t.move(R.x, R.y + 1.4, R.z, 160); t.remove(); R.gulp(); };
    // nướng ra: vật bật khỏi khe rồi rơi xuống
    const pop = async (draw, x, y, z, o = {}) => { R.gulp(); await m.nap(200); G.sfx('star'); const t = m.prop(draw, R.x, R.y + 2.8, R.z, { sr: 1.2, ry: o.ry }), s = o.s || 1; bg(m.tween(o.ms || 900, u => t.g.scale.setScalar(s * (.15 + .85 * u)))); await t.move(x, y, z, o.ms || 900, o.arc || 4.5); G.sfx('pop'); return t; };
    const puff = (x, y, z, c = '#ffffff') => { for (let i = 0; i < 7; i++) { const a = i * .9, t = m.prop(p => p.ball(0, 0, 0, .45, c, { seg: 8 }), x, y, z, { shadow: false }); bg(t.move(x + cos(a) * 1.8, y + .4 + (i % 3) * .4, z + sin(a) * 1.2, 550)).then(() => t.remove()); } };

    // ---------- mở truyện
    hold(); m.shot({ x: sx + 3, z: sz - 3, y: 2.6, yaw: 0, dist: 17, pitch: .3 }); const hi = talk(chao(m.h), RB); for (const a of [7.4, 3.8]) await R.hop(sx + a, sz - 6.6, 0, 480, 1.4); await R.hop(sx, sz - 7.6, RY, 600, 2.4); await hi; free(); await m.go({ x: sx, z: sz - .5 }, { icon: '🍞', r: 3 }); hold(); await m.say(N.an, RB);

    // 0. (mức 1) nghe "a red hat", tìm đúng món cho robot
    let seen = []; if (L1) {
      const [k, k2] = some(KS, 2), [o, o2] = some(OBJ, 2), text = np(k, o); seen = [k, o];
      await m.choose({ at: 'school', key: `nghe-${k}-${o}`, label: `Nghe: ${text}`, shot: { x: sx, z: sz - 1.4, y: 2.6, dist: 19, pitch: .44 }, options: [[k, o], [k2, o], [k, o2]].map(([x, y], i) => ({ x, y, ok: !i, build: p => p.at(0, .2, -.5, 0, THING[y](COL[x]), .95) })),
        ask: again => m.say(again ? EN(text) : [O.show, EN(text)]), explain: i => [O.isThis, EN(np(i.x, i.y)), O.again, EN(text)], brief: () => [EN(k), EN(o), EN(text)], after: async () => { R.act('happy'); await m.say(EN(text), RB); R.act('calm'); } });
    }

    // 1. a red hat: cho robot ăn từng từ
    let gift; {
      const k = one(KS.filter(x => !seen.includes(x))), o = one(OBJ.filter(x => !seen.includes(x))), k2 = one(KS.filter(x => x !== k)), text = np(k, o), words = ['a', k, o], extra = L1 ? [] : [k2], n = words.length + extra.length;
      const look = w => ({ word: w, icon: L1 ? { hat: '🎩', cup: '☕', bag: '👜', box: '📦' }[w] : null, jam: COL[w] && (L1 ? COL[w] : null) }), show = L3 ? [m.prop(board, sx - 7.2, 0, sz - 7.6), m.prop(THING[o](COL[k]), sx - 7.2, 1.75, sz - 6.9, { shadow: false, s: 1.05 })] : [];
      await m.order({ at: 'school', key: `mau-${k}-${o}`, label: `Ghép câu: ${text}`, shot: { x: sx - (L3 ? 1.2 : 0), z: sz - 1.4, y: 2.6, dist: n > 3 ? 21.5 : 19, pitch: .44 }, items: [...words.map((w, pos) => ({ w, pos })), ...extra.map(w => ({ w }))].map(i => ({ ...i, build: stand(look(i.w), 1.12) })),
        ask: L3 ? O.self : [O.make, EN(text)], placed: async i => { const s = W.pads.find(q => q.o === i); if (s) s.pad.g.visible = false; await Promise.all([feed(look(i.w), P), m.say(EN(i.w), RB)]); },
        explain: async (i, pos) => { R.act('surprised'); const t = await pop(THING[o](i.w === k2 ? COL[k2] : '#9aa3b2'), R.x, RY + 2.6, R.z + .3, { ms: 500, arc: 2, s: 1.15 }); R.act('angry'); await m.say(N.sai); bg(t.move(R.x + 13, 0, R.z - 1, 600, 3)).then(() => t.remove()); R.act('calm'); await m.say([O.chose, EN(i.w), ...(!pos ? (L3 ? [N.truoc, EN('a')] : [O.first]) : i.w === k2 && pos === 1 ? [L3 ? O.look : O.ear] : [O.color])]); if (!L3) await m.say(EN(text)); }, brief: async (i, pos) => { await m.say([i.w === k2 && pos === 1 ? (L3 ? O.look : O.ear) : pos ? O.color : O.first, EN(text)]); },
        after: async () => {
          await m.say(O.say); talk(EN(text), RB); R.act('happy'); const vx = voi.x, vz = voi.z, H = 3.05; m.shot({ x: sx - 5, z: sz - 4, y: 3, yaw: 0, dist: 19, pitch: .32 }); gift = await pop(THING[o](COL[k]), vx, H, vz, { ms: 1300, arc: 4 }); puff(vx, H, vz);
          every(() => { if (gift) { gift.g.position.set(voi.x, H + .14 + (voi.anim === 'cheer' ? abs(sin(C.now * 6)) * .45 : 0), voi.z); gift.g.rotation.y = voi.yaw || 0; } }); await m.say(N.dau); R.act('calm');
        } });
      show.forEach(t => t.remove());
    }

    // con vật trên sân: đổi theo chữ robot vừa ăn
    const cast = (a, x, y, z, s0 = 1) => {
      let b = m.prop(animal(a), x, y, z, { s: s0 }), ex = [], st = null; const off = every(t => { if (st === 'cold') b.g.rotation.z = sin(t * 45) * .05; else if (st === 'big') b.g.rotation.z = sin(t * 3) * .05; else b.g.rotation.z = 0; });
      const redo = (tint, s) => { const c = { x: b.x, y: b.y0 - .14, z: b.z }; b.remove(); b = m.prop(animal(a, tint), c.x, c.y, c.z, { s }); };
      return { get p() { return b; }, get st() { return st; }, async set(w) {
        if (w === st) return; ex.forEach(e => e.remove()); ex = []; st = w; const s = w === 'big' ? 2.3 : w === 'small' ? .45 : s0; puff(x, y + 1, z); redo(w === 'hot' ? '#ff5a3c' : w === 'cold' ? '#8fd0ff' : null, s0);
        if (w === 'wet') ex = [m.prop(cloud, x, y + 4.1, z, { shadow: false }), m.prop(p => p.disc(0, 0, 1.9, '#5fbdf5', .1), x, y, z, { shadow: false })]; if (w === 'dry') ex = [m.prop(umbrella, x, y, z, { shadow: false })]; if (w === 'hot') ex = [m.prop(hotSun, x + 1.7, y + 3.6, z - .4, { shadow: false })]; if (w === 'cold') ex = [m.prop(ice, x, y, z, { s: s0, shadow: false })];
        const g = b.g; if (s !== s0) await m.tween(500, u => g.scale.setScalar(s0 + (s - s0) * u)); else await m.tween(300, u => g.scale.setScalar(s0 * (1 + sin(u * PI) * .15))); },
        kill() { off(); ex.forEach(e => e.remove()); b.remove(); } };
    };
    const seat = { on: [0, 2, .1, .85], under: [.2, 0, .55, .66], in: [-4.4, .3, 0, .85] };        // chỗ của con vật quanh cái giường: x, y, z, cỡ

    // 2. The pig is big: bánh mì chữ làm con vật đổi thật (mức 1, 2)
    if (!L3) {
      const a = one(ANI), w = one(L1 ? ['big', 'small', 'hot', 'cold'] : ['big', 'small', 'wet', 'hot', 'cold']), op = OPP[w], ws = [w, op]; if (!L1) for (const x of G.shuffle(['big', 'small', 'wet', 'hot', 'cold'])) if (ws.length < 4 && !ws.includes(x)) ws.push(x);
      const text = isS(a, w), IC = { big: '🐘', small: '🐜', hot: '☀️', cold: '❄️' }, A = cast(a, sx + 2.8, 0, sz - 5, 1.35); desk.remove(); desk = m.prop(books, sx - 6.6, 0, sz - 5.8, { shadow: false }); await R.hop(sx - 6.6, sz - 5.8, RY); let cur = null;
      const put = async (x, fast) => { cur = x; const j = [A.set(x)]; if (!fast) { bg(feed({ word: x }, P, 350)); talk(EN(isS(a, x)), RB); } await Promise.all(j); };
      await m.make({ at: 'school', key: 'dien-' + w, label: `Nghe câu, chọn từ: ${text}`, shot: { x: 0, z: -2, y: 2.7, dist: 21.5, pitch: .46 }, okAt: [10, 3.4],
        build: api => G.shuffle(ws).forEach((x, i, l) => { const g = l.length > 2 ? 5 : 8; api.pad((i - (l.length - 1) / 2) * g, .9, '', () => put(x), { build: stand({ word: x, icon: L1 ? IC[x] : null }, 1) }); }),
        check: () => cur === w || { cur }, reset: () => { cur = null; bg(A.set(null)); }, wrong: () => { bg(put(op, true)); }, solve: fast => put(w, fast), ask: [N.nghe, EN(text)], explain: r => r.cur ? [O.chose, EN(r.cur), mean(r.cur), O.ear, EN(text)] : [N.chua, O.ear, EN(text)], brief: () => [EN(w), mean(w), EN(text)], after: async () => { R.act('happy'); await m.say(mean(w)); R.act('calm'); } });
      A.kill();
    }

    // 3. The cat is under the bed: con vật chạy tới đúng chỗ robot nói (mức 2), nhìn cảnh rồi tự ghép cả câu (mức 3)
    if (lv === 2) {
      const a = one(ANI), w = one(Object.keys(PL)), text = plS(a, w), bx = sx + 5.4, bz = sz - 5.2, B = m.prop(bed, bx, 0, bz, { shadow: false }), X = m.prop(carton, bx - 4.4, 0, bz, { shadow: false }), b = m.prop(animal(a), bx - 7.2, 0, bz + 1, { s: .85 }); let cur = null, busy = null;
      const go = async (x, fast) => { cur = x; const [u, v, q, s] = seat[x], g = b.g, s1 = g.scale.x; if (!fast) { bg(feed({ word: x }, P, 350)); talk(EN(plS(a, x)), RB); } bg(m.tween(500, k => g.scale.setScalar(s1 + (s - s1) * k))); await b.move(bx + u, v, bz + q, 620, x === 'under' ? .4 : 3); const h = x === 'in' ? X : B; bg(m.tween(600, k => { h.g.position.y = h.y0 + abs(sin(k * PI * 2)) * .35 * (1 - k); if (cur === x) g.position.y = b.y0 + abs(sin(k * PI * 2)) * (x === 'on' ? 1.1 : .35) * (1 - k); })); };
      await m.make({ at: 'school', key: 'noi-' + w, label: `Nghe câu, đặt đúng chỗ: ${text}`, shot: { x: 0, z: -2, y: 2.7, dist: 21.5, pitch: .52 }, okAt: [10, 3.4],
        build: api => G.shuffle(Object.keys(PL)).forEach((x, i) => { api.pad((i - 1) * 6.2, 2.4, '', () => go(x), { build: stand({ word: x }, .95) }); }), check: () => cur === w || { cur }, reset: () => { cur = null; bg(b.move(bx - 7.2, 0, bz + 1, 500, 1)); }, wrong: () => { busy = bg(go(one(Object.keys(PL).filter(x => x !== w)), true)); }, solve: fast => go(w, fast),
        ask: [N.nghe, EN(text)], explain: r => r.cur ? [O.chose, EN(r.cur), mean(r.cur), O.ear, EN(text)] : [N.chua, O.ear, EN(text)], brief: () => [EN(w), mean(w), EN(text)], after: async () => { R.act('happy'); await m.say(mean(w)); R.act('calm'); } });
      [B, X, b].forEach(t => t.remove()); void busy;
    }
    if (L3) {
      const a = one(ANI), w = one(Object.keys(PL)), text = plS(a, w), th = w === 'in' ? 'the box' : 'the bed', words = [`The ${a}`, 'is', w, th], ex = w === 'on' ? 'under' : 'on', bx = sx + 4.6, bz = sz - 8, Y = 1.5, [u, v, q, s] = seat[w];
      desk.remove(); desk = m.prop(books, sx - 7, 0, sz - 6.4, { shadow: false }); const set = [m.prop(p => { p.soft(-1, 0, 0, 10.6, 1.5, 3.8, '#ffb98a', { b: .15 }); for (let i = 0; i < 9; i++) p.ball(-5.4 + i * 1.1, 1.1, 1.95, .16, i % 2 ? SUN : '#ffffff', { seg: 6 }); }, bx, 0, bz, { shadow: false }), m.prop(bed, bx, Y, bz, { shadow: false }), m.prop(carton, bx - 4.4, Y, bz, { shadow: false }), m.prop(animal(a), bx + u, Y + v, bz + q, { s, shadow: false })]; await R.hop(sx - 7, sz - 6.4, RY);
      const an = set[3]; let jig = true; every(t => { if (jig) an.g.position.y = an.y0 + abs(sin(t * 3)) * .14; });
      await m.order({ at: 'school', key: `noi3-${a}-${w}`, label: `Tự ghép câu: ${text}`, shot: { x: sx, z: sz - 2, y: 2.7, dist: 23, pitch: .42 }, items: [...words.map((x, pos) => ({ x, pos })), { x: ex }].map(i => ({ ...i, build: stand({ word: i.x }, .95) })), ask: O.self,
        placed: async i => { const k = W.pads.find(z => z.o === i); if (k) k.pad.g.visible = false; await Promise.all([feed({ word: i.x }, P), m.say(EN(i.x), RB)]); }, explain: async (i, pos) => { R.act('surprised'); puff(R.x, RY + 3.4, R.z, '#8f8aa0'); await m.say([N.sai, O.chose, EN(i.x)]); R.act('calm'); await m.say(i.pos == null ? [mean(i.x), O.look] : pos < 2 ? O.where : O.look); }, brief: () => EN(text), after: async () => { R.act('happy'); await m.say(EN(text), RB); R.act('calm'); } });
      jig = false; set.forEach(t => t.remove());
    }

    // ---------- bất ngờ: robot tham ăn, nướng ra cả xe buýt, bật bay lên trời
    hold(); m.shot({ x: sx, z: sz - 3, y: 3.4, yaw: 0, dist: 19, pitch: .3 }); bg(m.walk(sx - 1.5, sz + 1.5)); R.act('hungry'); await m.nap(700);
    { const eat = talk(EN(np('red', 'bus')), RB); for (const [i, w] of ['a', 'red', 'bus'].entries()) await feed({ word: w, jam: w === 'red' ? COL.red : null }, { x: R.x + 6 - i, z: sz + 1 }, 420); await eat; }
    R.act('surprised'); await m.tween(900, u => { R.r.g.scale.setScalar(1 + abs(sin(u * PI * 3)) * .22 * u + u * .12); }); R.r.g.scale.setScalar(1);
    const px = sx + 5, pz = sz - .4; puff(R.x, RY + 3, R.z); const up = bg(R.r.move(R.x + 6, 46, R.z - 6, 1700)); let spin = every(t => { R.r.g.rotation.z = t * 5; }); bg(m.tween(1500, u => m.shot({ x: sx, z: sz - 3, y: 3.4 + u * 6, yaw: 0, dist: 19 + u * 5, pitch: .3 - u * .1 }))); const B = await pop(bus, px, 0, pz, { ms: 1000, arc: 5, ry: .5 }); puff(px, .5, pz); await up; await m.say(N.bay); spin(); R.r.g.rotation.z = 0; R.r.g.visible = false; m.shot(null);
    desk.remove(); B.remove(); free(); await m.ride('xebanhmi', { say: N.xe, at: { x: px, z: pz } }); await m.go({ x: kx + 22, z: kz + 1 }, { icon: '🎡', r: 5.5 }); m.unride(); await m.go({ x: kx + 2, z: kz + 2 }, { icon: '🍞', r: 3.4 });

    // robot rơi xuống bằng dù bánh mì
    hold(); const rx = kx - 3.4, rz = kz - 5.4, dep = p => { p.cyl(0, 0, 0, 2.6, .5, '#ffe1a0', { r2: 2.3, seg: 22 }); p.cyl(0, .45, 0, 2.3, .12, '#ff9fc4', { seg: 22 }); }; const nem = m.prop(dep, rx, 0, rz, { shadow: false }); m.shot({ x: kx - 1, z: kz - 4, y: 4.2, yaw: 0, dist: 19, pitch: .22 });
    { const du = m.prop(p => { p.at(0, 6, 0, 0, q => slice(q), 2); both(e => { p.cyl(e * .9, 3.2, 0, .04, 3, '#ffffff', { seg: 4, rz: -e * .25 }); }); }, rx, 15, rz, { shadow: false }); R.r.g.visible = true; Object.assign(R.r, { x: rx, z: rz, y0: 15.14 }); R.act('scared'); const sway = every(t => { du.g.rotation.z = R.r.g.rotation.z = sin(t * 2.4) * .16; }); await Promise.all([du.move(rx, .5, rz, 2600), R.r.move(rx, .5, rz, 2600)]); sway(); R.r.g.rotation.z = 0; puff(rx, .6, rz); G.sfx('pop'); await du.move(rx - 12, 9, rz - 6, 700, 2); du.remove(); }
    { let i = 0; const mix = async () => { for (const k of ['happy', 'sad', 'angry']) { R.act(k); await m.nap(700); i++; } }; await Promise.all([m.say(N.lan), mix()]); }

    let moodOld = null;
    // 4. BÁNH MẶT: có chuyện xảy ra, robot diễn sai tới khi ăn đúng cảm xúc
    {
      const s = L3 ? null : one(SIT), from = L3 ? one(MOOD.filter(x => x !== 'surprised')) : null, f = L3 ? one(apart(from, 1)) : s.f, no = L3 ? [from, ...some(MOOD.filter(x => x !== f && x !== from && !NOT[f].includes(x) && !NOT[x].includes(f)), 2)] : some(s.no, L1 ? 1 : 2), qx = kx + 3.6, qz = kz - 5.2; let cur = null, sc = null; moodOld = f; const start = L3 ? from : no[0];
      R.act(start); if (s) { sc = m.prop(SCENE[s.id], qx, 12, qz); await sc.move(qx, 0, qz, 900); G.sfx('pop'); }
      const line = L3 ? [WasHe(from), NowHe(f)] : null, put = async (k, fast) => { cur = k; if (!fast) { await feed({ mood: k }, P, 380); talk(I(k), RB); } R.act(k); };
      await m.make({ at: 'park', key: L3 ? `doi-${from}-${f}` : 'tranh-' + s.id, label: L3 ? `Cảm xúc đổi: ${from} thành ${f}` : `Chuyện: ${s.t} (${f})`, skill: 'en.camxuc', shot: { x: 0, z: -1.8, y: 2.7, dist: 21, pitch: .44 }, okAt: [10, 3.4],
        build: api => { const l = G.shuffle([f, ...no]), g = l.length > 3 ? 4.6 : 6.4; l.forEach((k, i) => api.pad((i - (l.length - 1) / 2) * g, 1.3, '', () => put(k), { build: stand({ mood: k, word: k }, 1) })); },
        check: () => cur === f || { cur: cur || start }, reset: () => { cur = null; R.act(start); }, wrong: () => { bg(put(no[0], true)); }, solve: fast => put(f, fast),
        ask: again => m.say(L3 ? (again ? line : [O.was, ...line]) : [s.t, again ? O.feel : N.mat]), explain: r => L3 ? [r.cur === from ? O.old : VI[r.cur], ...line] : [EN(r.cur), VI[r.cur], s.t], brief: () => [L3 ? line[1] : s.t, TIP[f]], after: async () => { await m.say(L3 ? line[1] : I(f), RB); await m.say(VI[f]); } });
      if (sc) sc.remove(); R.act('happy');
    }

    // bánh mì con bật ra
    hold(); m.shot({ x: kx - 1, z: kz - 3, y: 3, yaw: 0, dist: 19, pitch: .36 }); { const fly = range(6).map(i => bg(pop(baby(MOOD[i]), kx - 8 + i * 3.2, 0, kz - 1 + (i % 2) * 2, { ms: 700 + i * 90, arc: 5, s: .8 }))); const con = await Promise.all(fly); await m.nap(900); con.forEach(b => b && b.remove()); }
    const row = [], line = k => { const i = row.length; if (i > 6) return; const b = m.prop(baby('happy', i % 2 ? 'she' : 'he', .72), P.x, 0, P.z - 1.5); row.push(b); void k; bg(b.move(kx + [-5.4, -3.2, -1, 1.2, 3.4, 5.6, 7.8][i], 0, kz - 8.4, 800, 3)); };
    every(t => row.forEach((b, i) => { b.g.rotation.z = sin(t * 5 + i) * .12; }));

    // robot nhảy sang bên để nhường chỗ
    nem.remove(); m.prop(dep, kx - 9.2, 0, kz - 7.4, { shadow: false }); bg(R.hop(kx - 9.2, kz - 7.4, .5, 700, 3));

    // 5a. (mức 3) ai nói nhầm?
    if (L3) {
      const t = one(ALL), no = apart(t, 3, ALL), told = (f, bad) => I(bad ? no[0] : f), opts = [t, no[1], no[2]].map((f, i) => ({ ok: !i, f, build: p => p.at(0, .1, -.6, 0, baby(f, null)) }));
      const speak = async () => { for (const s of W.pads.filter(s => opts.includes(s.o)).sort((a, b) => a.x - b.x)) { const y = s.pad.g.position.y; bg(m.tween(700, u => { s.pad.g.position.y = y + abs(sin(u * PI * 2)) * .8; })); await m.say(told(s.o.f, s.o.ok), '🍞'); await m.nap(250); } };
      await m.choose({ at: 'park', key: 'nham-' + t, label: `Ai nói nhầm? (mặt ${t}, nói ${no[0]})`, skill: 'en.camxuc', shot: { y: 2.2, z: kz - 1, dist: 18, pitch: .42 }, options: opts, ask: async () => { await m.say(O.lie); await speak(); }, explain: async o => { await m.say([VI[o.f], O.yes]); }, brief: () => O.yes, after: [VI[t], I(t)] });
    }

    // 5b. Who is sad? đi tìm khắp công viên
    {
      const t = L3 ? null : one((L1 ? MOOD : ALL).filter(x => x !== moodOld)), n = L1 ? 2 : 3, no = t ? apart(t, 2, ALL) : [], fs = t ? [...range(n).map(() => t), no[0], no[0], no[1], ...(L1 ? [] : [no[1]])] : ['happy', 'happy', 'happy', ...some(['sad', 'angry', 'scared', 'tired'], 3)], q = t ? Who(t) : NHAP;
      const at = { x: kx, z: kz }, bad = l => l.some(s => Math.hypot(s.x - kx + 9.2, s.z - kz + 7.4) < 4.3 || (abs(s.x - kx - 3.2) < 2.3 && s.z - kz > .4)); let sp; for (let i = 0; i < 60 && (!i || bad(sp)); i++) sp = m.scatter(fs.length, at);
      await m.collect({ at: 'park', spots: sp, key: 'tim-' + (t || 'khong-vui'), label: q.slice(4), skill: 'en.camxuc', items: fs.map(f => ({ f, ok: t ? f === t : f !== 'happy', build: f === 'scared' ? p => p.part(0, 0, 0, baby(f, null, .92), (g, u) => { g.rotation.z = sin(u * 34) * .05; }) : baby(f, null, .92) })), ask: [q, O.tap], explain: o => [VI[o.f], t ? O.again : O.noth, q], brief: o => [VI[o.f], t ? TIP[t] : O.noth], found: async o => { line(); await m.say(I(o.f), '🍞'); } });
    }

    // 6. I am hungry: bế bánh mì con tới thứ bạn cần
    if (!L3) {
      const ks = L1 ? one([['hungry', 'thirsty'], ['hungry', 'tired'], ['thirsty', 'tired'], ['sad', 'thirsty']]) : some(NK, 3), its = [...ks, one(ks)].map((k, i) => ({ bin: k, build: baby('calm', i % 2 ? 'she' : 'he', .66) }));
      await m.sort({ at: 'park', key: 'dua-' + [...ks].sort().join('-'), label: 'Nghe bạn nói, đưa tới thứ bạn cần: ' + ks.map(k => NEED[k]).join(', '), skill: 'en.camxuc', shot: { y: 2.4, z: kz - .6, dist: 19.5, pitch: .46 }, bins: ks.map(k => ({ id: k, build: p => p.at(0, .1, -.9, 0, THG[k]) })), items: its,
        ask: N.be, show: it => m.say(I(it.bin), '🍞'), explain: (it, b) => [HELP[b.id], VI[it.bin], I(it.bin)], brief: it => [HELP[it.bin], I(it.bin)], placed: async it => { line(it.bin); await m.say([EN(NEED[it.bin]), TY], '🍞'); } });
    } else {
      const two = G.shuffle([G.shuffle(['sad', 'thirsty']), G.shuffle(['hungry', 'tired'])]), its = two.flatMap(([a, b]) => G.shuffle([{ bin: 'he', k: a }, { bin: 'she', k: b }]).map(i => ({ ...i, ab: [a, b], build: p => p.at(0, 0, 0, 0, THG[i.k], .72) })));
      await m.sort({ at: 'park', keep: true, key: 'giup-' + two.map(t => t.join('-')).join('-'), label: 'Hai bạn cần gì: He is…, She is…', skill: 'en.camxuc', shot: { y: 2.4, z: kz - .6, dist: 19.5, pitch: .46 }, bins: ['he', 'she'].map(g => ({ id: g, build: p => p.at(0, .1, -.9, 0, baby('calm', g, 1.15)) })), items: its,
        ask: [N.gai, O.ph], show: it => m.say([He('he', it.ab[0]), He('she', it.ab[1])]), explain: (it, b) => [O.one, He(b.id, it.ab[b.id === 'he' ? 0 : 1]), HELP[it.k]], brief: it => [HELP[it.k], He(it.bin, it.k)], placed: async it => { line(it.k); await m.say([EN(NEED[it.k]), TY], '🍞'); } });
    }

    // ---------- kết: thầy Voi tới, Ting Ting tự nói, nướng ra trái tim bánh mì khổng lồ
    hold(); if (voi) { voi.x = kx + 12; voi.z = kz + .5; } bg(m.npcTo('nschool', kx + 7, kz - 2, 6)); bg(m.walk(kx + 1.2, kz + .4)); m.shot({ x: kx - 1, z: kz - 3, y: 3.4, yaw: 0, dist: 21, pitch: .28 }); R.act('happy'); await m.nap(900); await m.say(HOW); await m.say(I('happy'), RB);
    const big = await pop(p => { p.raw(HEART(), 0, 2.3, 0, 2.4, 2.4, 1.6, CR); p.raw(HEART(), 0, 2.36, .22, 2.05, 2.05, 1.6, '#ffe9c0'); face(p, 'happy', 0, 2.75, .75, 1.35); }, kx + 1.4, 1.6, kz - 6.6, { ms: 1100, arc: 4 }); every(t => { big.g.rotation.z = sin(t * 3) * .07; });
    range(10).forEach(i => { const t = m.prop(p => p.at(0, 0, 0, 0, q => slice(q, { jam: Object.values(COL)[i % 4] }), .42), R.x, 3, R.z, { shadow: false }), a = i / 10 * 2 * PI; bg(t.move(R.x + cos(a) * (4 + i % 3 * 1.5), 6 + sin(a) * 2.4, R.z - 1, 900 + i * 60, 2)); }); G.sfx('win'); bg(m.play('cheer', 1500)); if (voi) voi.anim = 'cheer'; await m.say(TY, RB);
  }

  const lines = h => [...new Set([chao(h), ...Object.values(O), ...Object.values(N), ...Object.keys(VW).map(mean), ...Object.values(VI), ...Object.values(TIP), ...Object.values(HELP), ...SIT.map(s => s.t), HOW, NHAP, TY, EN(np('red', 'bus')),
    ...[...KS, ...OBJ, ...Object.keys(VW), 'a', 'is', 'the box', 'the bed', ...ANI.map(a => 'The ' + a), ...MOOD, ...KS.flatMap(k => OBJ.map(o => np(k, o))), ...ANI.flatMap(a => [...['big', 'small', 'wet', 'dry', 'hot', 'cold'].map(w => isS(a, w)), ...Object.keys(PL).map(p => plS(a, p))])].map(EN), ...Object.values(NEED).map(EN), ...ALL.flatMap(f => [I(f), Who(f)]), ...NK.flatMap(f => [He('he', f), He('she', f)]), ...MOOD.flatMap(f => [WasHe(f), NowHe(f)])])];

  C.mission({ id: 'g_robotnoi', thay: ['q_ghepcau', 'q_tamtrang'], kid: 'bum', area: 'en', skill: 'en.cau', title: 'Robot ăn bánh mì chữ', icon: '🍞', giver: 'nschool', levels: 3, total: [6, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Cô Đom Đóm Hắt Xì" (thay q_demnhanh, q_demmuoi, q_bomuoi, q_quamuoi).
// Bum làm người thắp đèn rừng. Cô Đom Đóm hắt xì một cái, mọi ngọn đèn tắt. Hồi 1: nhìn đốm sáng theo nhóm rồi bắt lại cho đủ (demnhanh).
// Hồi 2: đủ mười con thì lọ thành đèn, cộng trừ qua mười bằng cách làm đầy lọ (quamuoi), một lọ mười và con lẻ (bomuoi). Hồi 3: lái xe thắp đèn dọc đường,
// lọ mười con nhấc giỏ của Thỏ đi mười tầng, một con nhấc một tầng (demmuoi).
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, P = C.player, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), pick = l => l[Math.floor(Math.random() * l.length)], sh = l => G.shuffle(l);
  Object.assign(G.learn.SKILLS, { 'so.nhomdem': 'Nhìn nhanh, đếm theo nhóm, ước lượng', 'so.demmuoi': 'Thêm mười, bớt mười', 'toan.quamuoi': 'Cộng, trừ qua mười' });

  // ---------- lời. O: nguyên văn bốn trò cũ và khung; T: câu mới
  const parts = n => (n === 6 ? [3, 3] : n < 5 ? [2, n - 2] : n === 5 ? [4, 1] : n <= 10 ? [5, n - 5] : [10, n - 10]);
  const O = {
    look: 'Con nhìn nhanh nhé!', more: 'Có nhiều hơn thế.', less: 'Có ít hơn thế.', grp: 'Con nhìn từng nhóm nhỏ rồi gộp lại.', relight: 'Con thắp lại cho đủ đom đóm nhé.',
    five: 'Lọ này đúng năm con rồi.', no5: 'Lọ này không phải năm con.', each10: 'Mỗi lọ mười con nhé.', few10: 'Lọ này chưa đủ mười con.', many10: 'Lọ này nhiều hơn mười con.',
    bad: 'Có một lọ sai. Con tìm lọ đó nhé.', okNum: 'Số này đúng rồi.', by5: 'Con đếm cách năm nhé.', ones: 'Rồi con đếm thêm từng con lẻ.', rows: 'Đom đóm xếp thành từng nhóm năm con.', fix: 'Mình sửa lại số cho đúng.', how: 'Có mấy con đom đóm?', ref: 'Lọ bên cạnh có năm con.', guess: 'Trên trời khoảng mấy con? Con đoán nhé.', far: 'Đoán thế thì nhiều quá.', near: 'Đoán thế thì ít quá.', check: 'Mình đếm lại xem nhé.',
    from10: 'Con đếm tiếp từ mười nhé.', tag: 'Con nhặt hết các nhãn sai nhé.', tagNo: 'Nhãn này viết đúng rồi con.', tagOk: 'Con tinh mắt quá, nhãn này sai thật.',
    at: 'Thỏ đang ở tầng', to: 'Thỏ muốn tới tầng', low: 'Chỗ này còn thấp quá.', high: 'Chỗ này cao quá rồi.', try10: 'Con thử đi một chuyến mười tầng trước nhé.', over: 'Đi quá một chút thì mình lùi lại được mà.', same: 'Con biết vì chữ số bên phải giữ nguyên.',
    up10: 'Thỏ vừa đi lên mười tầng.', dn10: 'Thỏ vừa đi xuống mười tầng.', now: 'Bây giờ Thỏ ở tầng', was: 'Lúc đầu Thỏ ở tầng mấy?', back1: 'Muốn về chỗ cũ, Thỏ phải đi xuống mười tầng.', back2: 'Muốn về chỗ cũ, Thỏ phải đi lên mười tầng.',
    u1: 'Rồi Thỏ lên thêm một tầng.', u2: 'Rồi Thỏ lên thêm hai tầng.', d1: 'Rồi Thỏ xuống một tầng.', d2: 'Rồi Thỏ xuống hai tầng.', thanks: 'Đếm theo nhóm nhanh thật! Đom đóm cảm ơn con!', car: 'Con lên xe nhé.', carry: 'Con mang tới đúng chỗ nhé.',
  };
  const say1 = n => `${cap(N[n])}.`, total = n => `Có ${N[n]} con đom đóm.`, why = n => `Con biết vì ${N[parts(n)[0]]} thêm ${N[parts(n)[1]]} là ${N[n]}.`, unit = n => (n === 20 ? 'Hai mươi gồm hai chục.' : `${cap(N[n])} gồm một chục và ${N[n - 10]} đơn vị.`),
    fact = (a, d) => (d > 0 ? `${cap(N[a])} thêm mười là ${N[a + 10]}.` : `${cap(N[a])} bớt mười còn ${N[a - 10]}.`), fill = a => `Con biết vì ${N[a]} thêm ${N[10 - a]} là mười.`, then = r => `Mười thêm ${N[r]} là ${N[10 + r]}.`, take = b => `Con biết vì mười bớt ${N[b]} còn ${N[10 - b]}.`,
    plus = (a, b) => [`${cap(N[a])} cộng`, `${N[b]} bằng mấy?`], minus = (t, b) => [`${cap(N[t])} trừ`, `${N[b]} bằng mấy?`], make = n => `Con làm số ${N[n]} nhé.`;
  const gop = (t, b) => [`${cap(N[10 - b])} cộng`, `${N[t - 10]} bằng`, N[t - b]], about = n => `Vậy là khoảng ${N[n]} con.`;      // trừ xong thì gộp con còn trong lọ với con ngoài lọ
  const T = {
    role: 'Con làm người thắp đèn rừng với cô nhé.', achoo: 'Ơ... ơ... Hắt xì!', dark: 'Ối! Đèn trong rừng tắt hết rồi!', tick: 'Đủ mười con thì lọ sẽ thành đèn.', open: 'Con thêm vào cho đủ mười con nhé.', dial: 'Con cho đom đóm vào lọ, rồi vặn bảng số nhé.',
    five: 'Con nhặt hết lọ có đúng năm con nhé.', hang: 'Con treo đèn vào đúng số nhé.', glow: s => `Ha ha! ${s} thành cái đèn rồi!`, road: 'Con lái xe đi thắp đèn dọc đường nhé.', bunny: 'Giỏ của tớ cần đom đóm nhấc lên!', lift: 'Lọ đầy đi mười tầng, một con đi một tầng.',
    sleep: 'Con cho đom đóm bay về, rồi vặn bảng số nhé.', top: 'Tớ treo đèn lên ngọn cây nhé!', two: 'Cô lại... Hắt xì!', end: 'Đèn sáng khắp nơi rồi! Người thắp đèn giỏi quá!',
  };
  const story = h => [`${h} ơi, đêm nay đom đóm bay đầy trời!`, T.role];

  // ---------- kho câu
  const D = {
    cap10: [[9, 1], [8, 2], [7, 3], [6, 4]], cong: [[9, 3], [9, 4], [9, 5], [8, 3], [8, 4], [8, 5], [8, 6], [7, 4], [7, 5], [7, 6]], tru: [[12, 5], [13, 5], [14, 5], [11, 6], [12, 6], [13, 6], [11, 7], [12, 7], [13, 7], [11, 8], [12, 8], [12, 9], [13, 9]],
    up2: [[3, 14], [5, 16], [6, 17], [2, 13], [4, 15]], down2: [[17, 6], [15, 4], [18, 7], [14, 3], [19, 8]], trick: [[4, 13], [7, 16], [9, 18], [6, 15], [13, 4], [16, 7], [18, 9], [8, 16], [5, 13], [14, 6], [12, 4]],
    back: [[3, 10, 1], [4, 10, 1], [5, 10, 2], [2, 10, 2], [6, 10, 1], [17, -10, -1], [16, -10, -2], [15, -10, -1], [18, -10, -2]],      // lúc đầu, chuyến mười, rồi thêm bớt
  };

  // ---------- vật 3D
  const YEL = '#ffe93b', bugSvg = px => `<svg viewBox="0 0 60 60" style="width:${px}px;height:${px}px;display:block"><ellipse cx="13" cy="24" rx="12" ry="8" fill="#dff4ff" stroke="${INK}" stroke-width="2.5" transform="rotate(24 13 24)"/><ellipse cx="47" cy="24" rx="12" ry="8" fill="#dff4ff" stroke="${INK}" stroke-width="2.5" transform="rotate(-24 47 24)"/><ellipse cx="30" cy="40" rx="15" ry="17" fill="${YEL}" stroke="${INK}" stroke-width="3"/><circle cx="30" cy="17" r="12" fill="#7a55a8" stroke="${INK}" stroke-width="3"/><circle cx="25" cy="16" r="3.4" fill="#fff"/><circle cx="35" cy="16" r="3.4" fill="#fff"/></svg>`;
  // đom đóm to: bụng tròn phát sáng, đầu tím, mắt to, hai cánh
  const fly = (p, on = true) => {
    p.ball(0, .42, 0, .43, on ? YEL : '#8b86ad', { seg: 12, sy: 1.05, flat: 1 }); p.ball(0, .5, .3, .19, on ? '#fffbd0' : '#a9a5c4', { seg: 8, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .47, .82, -.14, .4, '#e2f5ff', { seg: 8, sy: .55, sz: .22, rz: s * .5, flat: 1 });
    p.ball(0, 1.03, .06, .32, '#7a55a8', { seg: 11 }); for (const s of [-1, 1]) { p.ball(s * .13, 1.07, .32, .11, '#ffffff', { seg: 7, flat: 1 }); p.ball(s * .13, 1.07, .42, .055, INK, { seg: 5 }); p.cyl(s * .1, 1.28, .04, .03, .3, INK, { seg: 4, rz: -s * .45 }); p.ball(s * .24, 1.58, .04, .07, YEL, { seg: 5, flat: 1 }); }
  };
  const dot = (p, x, y, z, s = 1) => { p.ball(x, y, z, .19 * s, YEL, { seg: 8, flat: 1 }); p.ball(x, y + .21 * s, z + .03, .11 * s, '#7a55a8', { seg: 6 }); for (const e of [-1, 1]) p.ball(x + e * .17 * s, y + .14 * s, z - .05, .13 * s, '#e2f5ff', { seg: 5, sy: .5, sz: .3, flat: 1 }); };
  // lọ nhỏ: mỗi hàng năm con; ô trống là chấm tối. slots: số ô
  const jar = (p, n, o = {}) => {
    const slots = o.slots || Math.max(5, Math.ceil(n / 5) * 5), R = slots / 5, h = R * .56 + .2, on = o.on;
    p.soft(0, 0, -.1, 2.7, .2, .9, '#8a5a34', { b: .07 }); p.soft(0, .18, -.24, 2.5, h, .3, on ? '#ff9d2e' : '#33407f', { b: .1, flat: 1 }); for (const s of [-1, 1]) p.soft(s * 1.25, .18, -.1, .14, h, .6, '#c4ecff', { b: .05, flat: 1 });
    p.soft(0, .18 + h, -.1, 2.7, .26, .8, on ? '#e8503a' : '#4f8fd0', { b: .09 }); p.ring(0, .5 + h, -.1, .34, .07, '#ffd23f', { seg: 12 });
    const at = o.map || range(0, slots - 1); for (let i = 0; i < slots; i++) { const k = at[i], x = (k % 5 - 2) * .46, y = .36 + (R - 1 - Math.floor(k / 5)) * .56; if (i < n) dot(p, x, y, .12, 1); else p.ball(x, y, -.06, .12, on ? '#ffbe5c' : '#5a68b4', { seg: 6, sz: .3, flat: 1 }); }
  };
  // t lọ mười và k con lẻ
  const pile = (t, k, o = {}) => p => { if (o.two) { p.at(0, 0, .3, 0, pile(t, k)); return p.at(0, 0, -.4, PI, q => pile(t, k, { flip: true })(q)); }
    const f = Math.min(5, k), W = t * 2.8 + (k ? f * .52 + .2 : 0); let x = -W / 2; const L0 = x; if (o.flip && k) x += f * .52 + .2; for (let i = 0; i < t; i++) { p.at(x + 1.35, 0, 0, 0, q => jar(q, 10, { slots: 10, on: o.on !== false })); x += 2.8; } if (!k) return; if (o.flip) x = L0;
    p.soft(x + f * .26 + .1, 0, 0, f * .52 + .2, .2, .9, '#8a5a34', { b: .07 }); if (k > 5) p.box(x + f * .26 + .1, .2, -.24, f * .52 + .1, .55, .3, '#a06a3e'); for (let i = 0; i < k; i++) dot(p, x + .36 + (i % 5) * .52, i < 5 ? .42 : .98, i < 5 ? .2 : -.2, 1.15);
  };
  // lọ khổng lồ mười ngăn: con nào vào ngăn nấy
  const slot = i => ({ x: (i % 5 - 2) * 1.14, y: i < 5 ? 1.98 : .5, z: .32 });
  const big = on => p => {
    p.soft(0, 0, 0, 7, .42, 2, '#8a5a34', { b: .12 }); p.soft(0, .36, -.42, 6.2, 3.3, .5, on ? '#ff9d2e' : '#33407f', { b: .16, flat: 1 }); for (const s of [-1, 1]) p.soft(s * 3.1, .36, 0, .3, 3.3, 1.3, '#c4ecff', { b: .1, flat: 1 }); p.box(0, 1.84, -.05, 5.9, .12, .8, '#c4ecff', { flat: 1 });
    for (let i = 0; i < 10; i++) { const s = slot(i); p.ball(s.x, s.y + .55, -.16, .4, on ? '#ffc56a' : '#5a68b4', { seg: 10, sz: .15, flat: 1 }); } p.soft(0, 3.62, 0, 6.7, .5, 1.7, on ? '#e8503a' : '#4f8fd0', { b: .18 }); p.ring(0, 4.5, 0, .62, .13, '#ffd23f', { seg: 16 });
    if (on) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.box(s * 3.9, .9 + i * 1.05, 0, .75, .16, .16, YEL, { rz: s * (i - 1) * .5, flat: 1 });
  };
  const DY = 2.1, stand = w => p => { p.soft(0, DY - .3, 0, w, .3, 2.2, '#a06a3e', { b: .1 }); for (const s of [-1, 1]) { p.box(s * (w / 2 - .6), 0, 0, .5, DY - .3, 1.7, '#7a5236'); p.ball(s * (w / 2 - .6), .3, .9, .5, '#57b84a', { seg: 8, sy: .8 }); } };
  const log = p => { p.cyl(-3, .5, 0, .5, 6, '#8a5a34', { rz: -PI / 2, seg: 10 }); for (const s of [-1, 1]) p.cyl(s * 3 - .02, .5, 0, .42, .06, '#e9c08f', { rz: -PI / 2, seg: 10 }); };
  const seat = i => ({ x: (i % 5 - 2) * 1.12, y: i < 5 ? .95 : 2.35, z: 0 });
  // cọc đèn: đèn tắt thì xám, sáng thì vàng cam có tia
  const post = on => p => {
    p.cyl(0, 0, 0, .16, 3.7, '#6b4a34', { seg: 7 }); p.box(.55, 3.45, 0, 1.3, .16, .16, '#6b4a34'); p.cyl(1.05, 3.1, 0, .03, .4, INK, { seg: 4 }); p.soft(1.05, 1.95, 0, 1.15, 1.05, 1.05, on ? '#ffe24a' : '#6f76a8', { b: .3, flat: on ? 1 : 0 }); p.cyl(1.05, 2.98, 0, .62, .3, on ? '#e8503a' : '#565d8c', { r2: .2, seg: 10 }); p.cyl(1.05, 1.78, 0, .45, .18, on ? '#e8503a' : '#565d8c', { seg: 10 });
    if (on) for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .5; p.box(1.05 + Math.cos(a) * .98, 2.42 + Math.sin(a) * .98, 0, .42, .11, .11, '#fff6a8', { rz: a, flat: 1 }); }
  };
  // màn lá đen treo trên hai cọc: đom đóm đậu thành nhóm
  const board = p => { for (const s of [-1, 1]) p.cyl(s * 4.5, 0, -.3, .2, 6.4, '#6b4a34', { seg: 7 }); p.soft(0, 2.2, -.2, 8.8, 4, .3, '#232b63', { b: .14, flat: 1 }); p.box(0, 6.1, -.2, 9.4, .24, .4, '#57b84a'); for (let i = 0; i < 9; i++) p.ball(-4.2 + i * 1.05, 6.2, 0, .46, i % 2 ? '#57b84a' : '#6cc95a', { seg: 7, sy: .5, sz: .5 }); };
  const DICE = { 1: [[0, 0]], 2: [[-.7, .6], [.7, -.6]], 3: [[-.85, .75], [0, 0], [.85, -.75]], 4: [[-.75, .7], [.75, .7], [-.75, -.7], [.75, -.7]], 5: [[-.95, .8], [.95, .8], [0, 0], [-.95, -.8], [.95, -.8]] };
  const groups = n => { const [a, b] = parts(n), f = (k, cx) => DICE[k].map(([x, y]) => ({ x: cx + x, y: 3.75 + y })); return [...f(a, -2.1), ...f(b, 2.1)]; };

  // Thỏ trong giỏ
  const bunny = p => {
    const W = '#fff6ee', K = '#ffb3c6'; p.cyl(0, 0, 0, .52, .6, '#c98a4b', { r2: .68, seg: 12 }); p.ring(0, .6, 0, .66, .09, '#e9b36d', { rx: PI / 2, seg: 14 }); p.ball(0, .78, 0, .42, W, { seg: 10 }); p.ball(0, 1.28, .04, .42, W, { seg: 12, sy: .92 });
    for (const s of [-1, 1]) { p.ball(s * .18, 1.9, 0, .13, W, { seg: 8, sy: 2.6, rz: -s * .12 }); p.ball(s * .18, 1.9, .09, .07, K, { seg: 6, sy: 2.6, rz: -s * .12 }); p.ball(s * .16, 1.34, .4, .07, INK, { seg: 6 }); p.ball(s * .27, 1.18, .34, .09, K, { seg: 6 }); p.ball(s * .4, .76, .32, .15, W, { seg: 7 }); } p.ball(0, 1.22, .45, .06, '#ff7aa2', { seg: 6 });
  };
  // cây hai mươi tầng: tầng lẻ bên trái, tầng chẵn bên phải; 11 tới 20 sơn màu khác
  const FY = f => .55 + (f - 1) * .68, FX = f => (f % 2 ? -1 : 1);
  const tree = p => {
    p.cyl(0, 0, -.9, 1.15, 14.6, '#7a5236', { r2: .7, seg: 11 }); for (const s of [-1, 1]) p.cyl(s * .9, 0, -.6, .55, 1.1, '#7a5236', { r2: .1, seg: 7, rz: -s * .4 });
    for (const [x, y, r] of [[0, 15.6, 2.3], [-2, 15, 1.7], [2, 15, 1.7]]) p.ball(x, y, -1.2, r, '#4aa84e', { seg: 10 });
    for (let f = 1; f <= 20; f++) { const s = FX(f), y = FY(f), hi = f > 10; p.soft(s * 2.3, y - .2, -.1, 3.7, .2, 1.5, hi ? '#5fb4f0' : '#ffb14d', { b: .07 }); p.sign(s * 1.2, y + .04, .5, String(f), { w: 1.6, h: 1, bg: hi ? '#dff1ff' : '#fff0d0', board: false }); }
  };

  const steps = async (m, lv) => {
    const X = window.THREE, W = C.W, camp = C.place('camp'), farm = C.place('farm'), co = () => C.who('ncamp2'), lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); };
    let gone = false; const DAY = C.DAY, NIGHT = { bg: '#2c3580', fog: '#2c3580', sun: '#c9d2ff', sunI: 1.5, hemi: '#d0d6ff', hemiI: 2.6 }, mix = (a, b, u) => '#' + new X.Color(a).lerp(new X.Color(b), u).getHexString();
    const sky = u => { if (gone) return; const o = {}; for (const k in NIGHT) o[k] = typeof NIGHT[k] === 'number' ? DAY[k] + (NIGHT[k] - DAY[k]) * u : mix(DAY[k], NIGHT[k], u); C.sky(o); }; m.clean(() => { gone = true; C.sky(DAY); });
    // đom đóm lơ lửng: nhấp nhô quanh chỗ của mình
    const air = new Set(), float = t => { for (const a of air) a.g.position.y = a.y0 + Math.sin(t * 2.2 + a.x * 1.7) * .16; }; W.ticks.add(float); m.clean(() => W.ticks.delete(float));
    const F = (x, y, z, s = 1, on = true) => m.prop(p => fly(p, on), x, y, z, { s, shadow: false }), hush = l => l.splice(0).forEach(r => { air.delete(r); r.remove(); });
    const sneeze = async line => { const n = co(); lock(); m.shot({ x: n.x, z: n.z, y: 1.8, yaw: 0, dist: 10.5, pitch: .25 }); await m.nap(500); const s = m.say(line, 'ncamp2'); s.catch(() => {}); await m.nap(1500); G.sfx('wrong'); await m.tween(380, u => { n.y = Math.sin(u * PI) * .7; }); n.y = 0; await s; };
    m.clean(() => { co().y = 0; }); const crowd = W.npcs.filter(n => ['ncamp1', 'ncamp3'].includes(n.id) && !n.hidden); crowd.forEach(n => { n.hidden = true; }); m.clean(() => crowd.forEach(n => { n.hidden = false; }));      // hai bạn hay đứng chắn máy quay thì tạm đi ngủ

    // ---------- mở màn: tối dần, cọc đèn sáng, cô hắt xì, đèn tắt
    const SPOT = [[-9.6, -6.6], [7.4, -8.4], [-5.6, -9.2], [11.2, -5.4]], lamps = SPOT.map(([x, z]) => m.prop(post(true), camp.x + x, 0, camp.z + z)), relamp = i => { const [x, z] = SPOT[i]; lamps[i].remove(); lamps[i] = m.prop(post(true), camp.x + x, 0, camp.z + z); G.sfx('star'); };
    const cx = camp.x - 12.6, cz = camp.z + .4; lock(); { const n = co(); n.x = cx + 3; n.z = cz; n.duong = null; } m.npcTo('ncamp2', cx, cz).catch(() => {}); m.shot({ x: camp.x - 3, z: camp.z - 3, y: 2.6, yaw: 0, dist: 21, pitch: .36 }); await m.tween(1800, sky);
    await sneeze(T.achoo); m.shot({ x: camp.x - 2, z: camp.z - 5, y: 2.6, yaw: 0, dist: 20, pitch: .34 }); const run = []; lamps.forEach((l, i) => { l.remove(); const [x, z] = SPOT[i]; lamps[i] = m.prop(post(false), camp.x + x, 0, camp.z + z); for (let k = 0; k < 3; k++) run.push(F(camp.x + x + 1, 2, camp.z + z + .8, .8)); });
    G.sfx('star'); const d0 = m.say(T.dark, 'ncamp2'); d0.catch(() => {}); await Promise.all(run.map((r, i) => r.move(camp.x - 9 + i * 2.3, 6 + (i % 3) * 1.3, camp.z - 8, 1500, 1.5))); run.forEach(r => air.add(r)); await d0; free();
    const lampOn = async i => { lock(); m.shot({ x: camp.x + SPOT[i][0] * .6, z: camp.z - 5, y: 2.4, yaw: 0, dist: 17, pitch: .34 }); const l = run.splice(0, 3); l.forEach(r => air.delete(r)); await Promise.all(l.map(r => r.move(camp.x + SPOT[i][0] + 1, 2, camp.z + SPOT[i][1] + .8, 900, .8))); l.forEach(r => r.remove()); relamp(i); await m.nap(800); free(); };

    // ---------- Hồi 1: nhìn nhóm đốm sáng rồi bắt lại cho đủ
    const peek = async n => {
      const bd = m.prop(board, camp.x, 0, camp.z - 6.2, { shadow: false }), on = []; let first = true; const base = { x: camp.x, z: camp.z, y: 1.6, yaw: 0, dist: 23, pitch: .66 };
      const show = async (ms, says) => { m.shot({ x: camp.x, z: camp.z - 6, y: 4.3, yaw: 0, dist: 10.2, pitch: .08 }); await m.nap(first ? 900 : 500); G.sfx('star'); groups(n).forEach(a => on.push(F(camp.x + a.x, a.y - .5, camp.z - 5.75, .92))); await says(); await m.nap(ms); };
      const hide = async back => { hush(on); G.sfx('pop'); await m.nap(400); if (back) m.shot(base); };
      const r = await m.count({
        key: `nhin${n}`, label: `Nhìn nhanh ${n} đốm sáng, bắt lại đủ`, skill: 'so.nhomdem', n, item: { icon: bugSvg(40), build: p => p.at(0, .25, 0, 0, fly, 1.05) }, spread: n + 2, at: 'camp',
        ask: async () => { await show(2200, () => m.say(O.look)); await hide(true); first = false; await m.say(O.relight); },
        explain: async got => { await show(500, () => m.say([got < n ? O.more : O.less, O.grp])); await hide(true); }, brief: async got => { await show(600, () => m.say([got < n ? O.more : O.less, why(n)])); await hide(true); },
        after: async () => { m.shot({ x: camp.x, z: camp.z - 6, y: 4.3, yaw: 0, dist: 10.2, pitch: .08 }); groups(n).forEach(a => on.push(F(camp.x + a.x, a.y - .5, camp.z - 5.75, .92))); await m.say(why(n)); },
      }); hush(on); bd.remove(); return r;
    };

    // ---------- Hồi 2: lọ khổng lồ mười ngăn
    const tenFill = async (a, b) => {
      const l = [], tb = m.prop(stand(8), camp.x, 0, camp.z - 6, { sr: 3 }); let jr = null, k = a; const at = i => (i < 10 ? slot(i) : { x: (i - 11) * 1.6, y: 4.1, z: .5 }), paint = on => { if (jr) jr.remove(); jr = m.prop(big(on), camp.x, DY, camp.z - 6, { sr: 3 }); };
      const add = async (quick, side = 1) => { const s = at(k), r = F(camp.x + side * 8, 3, camp.z - 1, .92); l.push(r); k++; await r.move(camp.x + s.x, s.y + DY, camp.z - 6 + s.z, quick ? 60 : 520, 1); if (k === 10) { paint(true); G.sfx('star'); } if (k === 11) paint(false); };
      const pop = () => { if (k <= a) return; const r = l.pop(); k--; r.remove(); G.sfx('pop'); paint(k === 10); }, init = () => { hush(l); k = a; paint(false); for (let i = 0; i < a; i++) { const s = slot(i); l.push(F(camp.x + s.x, s.y + DY, camp.z - 6 + s.z, .92)); } };
      const r = await m.make({
        key: `du${a}`, label: `${a} thêm mấy là 10 (lọ mười ngăn)`, at: 'camp', shot: { y: 3.3, dist: 21.5, pitch: .38 }, okAt: [9.6, 4],
        build(api) { init(); api.pad(-7, 1.6, `<span style="display:flex;align-items:center">+${bugSvg(80)}</span>`, () => (k < 13 ? add(false, -1) : G.sfx('wrong')), { color: '#ffe27a' }); api.pad(3.4, 1.6, `<span style="display:flex;align-items:center">−${bugSvg(80)}</span>`, pop, { color: '#cdb4ff' }); },
        check: () => (k === 10 ? true : k), reset: init, wrong: () => { while (k < a + b - 1 + (b < 2 ? 2 : 0)) add(true); }, solve: async f => { while (k < 10) { await add(f); if (!f) await m.nap(400); } },
        ask: again => m.say(again ? T.open : [T.tick, T.open]), explain: c => m.say([c < 10 ? O.few10 : O.many10, O.each10]), brief: c => m.say([c < 10 ? O.few10 : O.many10, fill(a)]), after: fill(a),
      }); hush(l); jr.remove(); tb.remove(); return r;
    };
    // cộng, trừ qua mười: làm đầy lọ (hoặc lấy từ lọ), rồi vặn bảng số. a + b, hoặc t - b
    const cross = async (a, b, sub) => {
      const ans = sub ? a - b : a + b, jx = camp.x - 3.7, lx = camp.x + 4.2, z = camp.z - 6; let J = [], L = [], jr = null, sent = 0, v = 10; const lg = m.prop(p => { p.at(.3, 0, 0, 0, stand(15.6)); p.at(4.2, DY, 0, 0, log); }, camp.x, 0, z, { sr: 4 });
      const paint = on => { if (jr) jr.remove(); jr = m.prop(big(on), jx, DY, z, { sr: 3 }); }, card = () => `${a} ${sub ? '−' : '+'} ${b} = <b style="color:#d6336c">${v}</b>`; let lab = null; const show = () => { if (lab) lab.el.firstChild.firstChild.innerHTML = card(); };
      const init = () => { hush(J); hush(L); sent = 0; v = 10; const j = sub ? 10 : a, o = sub ? a - 10 : b; paint(j === 10); for (let i = 0; i < j; i++) { const s = slot(i); J.push(F(jx + s.x, s.y + DY, z + s.z, .92)); } for (let i = 0; i < o; i++) { const s = seat(i); L.push(F(lx + s.x, s.y + DY, z + s.z, .92)); } show(); };
      const send = async ms => {
        if (sub) { if (sent >= b) return G.sfx('wrong'); sent++; const r = J.pop(); if (sent === 1) paint(false); await r.move(jx - 6 + sent, 11, z - 5, ms, 1); r.remove(); return; }
        if (J.length >= 10) return G.sfx('wrong'); const r = L.pop(), s = slot(J.length); J.push(r); await r.move(jx + s.x, s.y + DY, z + s.z, ms, 1.2); if (J.length === 10) { paint(true); G.sfx('star'); }
      };
      const all = async ms => { while (sub ? sent < b : J.length < 10) await send(ms); }, set = d => { v = Math.max(1, Math.min(20, v + d)); show(); };
      const teach = async second => { m.shot({ x: camp.x, z: z + 1, y: 3.8, yaw: 0, dist: 18, pitch: .22 }); await all(420); if (sub) await m.say(second ? [take(b), ...gop(a, b)] : [take(b), O.how]); else await m.say(second ? [fill(a), then(ans - 10)] : [fill(a), O.from10]); m.shot(S); };
      const S = { x: camp.x, z: camp.z, y: 3.5, yaw: 0, dist: 23, pitch: .36 };
      const r = await m.make({
        key: `${sub ? 'tru' : 'cong'}${a}_${b}`, label: `${a} ${sub ? '−' : '+'} ${b} (${sub ? 'lấy từ' : 'làm đầy'} lọ mười)`, skill: 'toan.quamuoi', at: 'camp', shot: { y: 3.5, dist: 23, pitch: .36 }, okAt: [10.6, 5.2],
        build(api) { init(); lab = m.label(`<div class="CT-c" style="font-size:66px"><span>${card()}</span></div>`, { x: camp.x + 4.4, y: DY + 3.9, z }, { far: 300, ref: 22, max: 1 }); api.pad(-7.5, 1.6, `<span style="display:flex;align-items:center">${bugSvg(80)}${sub ? '🏠' : '➜'}</span>`, () => send(480), { color: '#ffe27a' }); api.pad(1.4, 1.6, '−1', () => set(-1), { color: '#cdb4ff' }); api.pad(6.2, 1.6, '+1', () => set(1), { color: '#8fd3ff' }); },
        check: () => (v === ans ? true : v), reset: init, wrong: () => set(ans - 10 + (Math.random() < .5 ? 1 : -1)), solve: async f => { await all(f ? 60 : 420); while (v !== ans) { set(v < ans ? 1 : -1); G.sfx('pop'); if (!f) await m.nap(420); } },
        ask: again => m.say([...(sub ? minus(a, b) : plus(a, b)), ...(again ? [] : [sub ? T.sleep : T.dial])]), explain: async c => { await m.say(c < ans ? O.more : O.less); await teach(false); }, brief: async c => { await m.say(c < ans ? O.more : O.less); await teach(true); },
        after: async () => { await all(300); await m.say(sub ? [take(b), ...gop(a, b)] : [fill(a), then(ans - 10)]); },
      }); hush(J); hush(L); jr.remove(); lg.remove(); lab.remove(); return r;
    };
    const fives = () => {
      const V = [[0, 1, 2, 3, 4], [0, 2, 4, 6, 8], [0, 1, 3, 5, 6], [0, 4, 5, 7, 9]], M = q => [...q, ...range(0, 9).filter(i => !q.includes(i))], it = (n, map) => ({ ok: n === 5, n, build: p => p.at(0, 0, 0, 0, q => jar(q, n, { slots: 10, map }), 1.12) });
      return m.collect({ key: 'lo5', label: 'Tìm mọi lọ có đúng 5 con', skill: 'so.nhomdem', at: 'camp', spots: [[-7.4, -5.8], [0, -5.8], [7.4, -5.8], [-4, .4], [4, .4]].map(([x, z]) => ({ x: camp.x + x, z: camp.z + z })), items: [...sh(V).slice(0, 3).map(q => it(5, M(q))), it(4, M(sh(range(0, 5)))), it(pick([6, 7]), M(range(0, 7)))], ask: T.five, found: O.five, explain: o => [O.no5, o.n === 7 ? say1(7) : total(o.n)], after: why(5) });
    };
    const teenSort = () => {
      const l = sh(range(11, 19)).slice(0, 3).sort((a, b) => a - b); return m.sort({
        key: `treo${l.join('_')}`, label: `Treo đèn đúng số ${l.join(', ')}`, at: 'camp', bins: l.map(n => ({ id: n, html: String(n), y: 4.1, build: p => p.at(0, 0, -1.9, 0, q => { for (const s of [-1, 1]) q.cyl(s * 1.7, 0, 0, .15, 3, '#6b4a34', { seg: 7 }); q.box(0, 2.9, 0, 3.8, .2, .2, '#6b4a34'); }) })), items: l.map(n => ({ bin: n, n, build: p => p.at(0, .15, 0, 0, pile(1, n - 10, { two: true }), .85) })),
        ask: T.hang, explain: (it, b) => unit(b.id), brief: it => unit(it.n), after: O.each10 });
    };
    const wrongTags = () => {
      const l = sh(range(11, 19)), bad = [[l[0], l[0] < 15 ? l[0] + 1 : l[0] - 1], pick([[20, 12], [12, 20], [l[1], l[1] > 14 ? l[1] - 2 : l[1] + 2]])], used = new Set(bad.map(b => b[0])), ok = l.filter(n => !used.has(n)).slice(0, 3);
      const it = (n, tag) => ({ ok: n !== tag, n, y: 2.4, html: `<span style="font-size:60px">${tag}</span>`, build: p => p.at(0, 0, 0, 0, pile(n === 20 ? 2 : 1, n % 10), .95) }), z = camp.z, x = camp.x, sp = [[-8.2, -6], [0, -6], [8.2, -6], [-5.4, 2.3], [5.4, 2.3]].map(([a, b]) => ({ x: x + a, z: z + b }));
      return m.collect({ key: 'nhansai', label: 'Tìm nhãn sai của lọ mười và con lẻ', at: 'camp', spots: sp, items: [...bad.map(b => it(...b)), ...ok.map(n => it(n, n))], shot: { x, z: z - .5, y: 1.6, yaw: 0, dist: 20.5, pitch: .64 }, ask: O.tag, found: o => m.say([O.tagOk, unit(o.n)]), explain: o => [O.tagNo, unit(o.n)] });
    };
    const wrongJar = () => {
      const ks = sh([5, 10, 15, 20]).slice(0, 3), i = Math.floor(Math.random() * 3), n0 = ks[i], tag = [5, 10, 15, 20].find(k => !ks.includes(k)); return m.choose({
        key: `losai${n0}`, label: `Tìm lọ ghi sai số (đếm cách 5), lọ ${n0} ghi ${tag}`, skill: 'so.nhomdem', at: 'camp', shot: { y: 2.6, dist: 19, pitch: .36 }, options: ks.map((n, j) => ({ ok: j === i, n, y: 4.7, html: String(j === i ? tag : n), build: p => p.at(0, .15, -.3, 0, q => jar(q, n, {}), 1.2) })),
        ask: [O.rows, O.bad], explain: o => [O.okNum, total5(o.n)], brief: o => [O.okNum, O.by5], after: (o, card) => { card.textContent = n0; return m.say([O.fix, total5(n0)]); } });
    };
    const total5 = n => (n === 5 ? why(5) : total(n));
    const countRows = async at => {
      const n = pick([12, 13, 14, 16, 17, 18]), st = { x: at.x, z: at.z + 3.4 }, big5 = m.prop(p => { p.cyl(0, 0, -.2, 2.6, 3.6, '#8a5a34', { seg: 14 }); p.at(0, 3.6, 0, 0, q => jar(q, n, {}), 1.9); }, st.x, 0, st.z - 9, { sr: 2.6 }), wr = sh([n + 1, n - 1, n > 15 ? n - 5 : n + 5]).slice(0, 2);
      const r = await m.choose({ key: `hang${n}`, label: `Đếm cách 5 rồi thêm con lẻ: ${n}`, skill: 'so.nhomdem', at: st, shot: { x: st.x, y: 3.7, z: st.z - 3, dist: 21, pitch: .26 }, options: [n, ...wr].map(v => ({ ok: v === n, v, html: String(v), cls: 'item', y: 1.9 })), ask: [O.rows, O.how], explain: o => [o.v < n ? O.more : O.less, O.by5, O.ones], brief: o => [o.v < n ? O.more : O.less, why(n)], after: total(n) }); big5.remove(); return r;
    };
    // ước lượng: đom đóm bay lộn xộn, so với lọ năm con rồi đoán khoảng mấy; đoán xong thì xếp thành nhóm năm để kiểm lại
    const guess = async opts => {
      const a = pick(opts), n = a === 20 ? (opts.includes(15) ? 19 : pick([18, 19])) : pick([a - 1, a + 1]), st = { x: camp.x, z: camp.z + 2.4 }, bd = m.prop(board, camp.x, 0, camp.z - 6.2, { shadow: false }), ref = m.prop(p => p.at(0, 0, 0, 0, q => jar(q, 5, {}), 1.25), camp.x - 6.9, 1.2, camp.z - 6, { shadow: false }), leg = m.prop(p => p.cyl(0, 0, 0, 1.2, 1.2, '#8a5a34', { seg: 12 }), camp.x - 6.9, 0, camp.z - 6, { sr: 1.2 });
      const on = [], base = { x: st.x, z: st.z - 3, y: 3.7, yaw: 0, dist: 21, pitch: .26 }, near = () => m.shot({ x: camp.x - 1, z: camp.z - 6, y: 3.9, yaw: 0, dist: 14, pitch: .08 }), Z = camp.z - 5.75, cell = sh(range(0, 20)).slice(0, n).map(i => ({ x: (i % 7 - 3) * 1.14 + (Math.floor(i / 7) % 2 ? .3 : -.3) + (Math.random() - .5) * .36, y: 2.45 + Math.floor(i / 7) * 1.15 + (Math.random() - .5) * .4 })), row = i => { const g = Math.floor(i / 5); return { x: (g % 2 ? 2.25 : -2.25) + (i % 5 - 2) * .74, y: g < 2 ? 4.4 : 2.7 }; };
      let sorted = false; const fill = () => { hush(on); cell.forEach(c => on.push(F(camp.x + c.x, c.y, Z, .44))); }, sort = async () => { near(); if (sorted) return m.nap(500); sorted = true; if (!on.length) fill(); await m.nap(600); G.sfx('star'); await Promise.all(on.map((r, i) => { const c = row(i); return r.move(camp.x + c.x, c.y, Z, 800, 0); })); };
      const r = await m.choose({
        key: `doan${n}`, label: `Đoán khoảng mấy: ${n} con`, skill: 'so.nhomdem', at: st, shot: base, options: opts.map(v => ({ ok: v === a, v, html: String(v), cls: 'item', y: 1.9 })),
        ask: async again => { if (!sorted) { near(); await m.nap(500); fill(); G.sfx('star'); await m.say(O.ref); await m.nap(again ? 1200 : 2000); hush(on); G.sfx('pop'); await m.nap(300); m.shot(base); } await m.say(O.guess); },
        explain: async o => { await m.say(o.v > a ? O.far : O.near); await sort(); await m.say(O.rows); m.shot(base); }, brief: async o => { await m.say(o.v > a ? O.far : O.near); await sort(); await m.say([total(n), about(a)]); m.shot(base); },
        after: async () => { await sort(); await m.say([O.check, O.by5, ...range(1, Math.floor(n / 5)).map(i => say1(i * 5)), total(n), about(a)]); },
      }); hush(on); bd.remove(); ref.remove(); leg.remove(); return r;
    };
    const build = async (n, A) => {
      let t = 0, o = 0, u = [], show = null; const draw = () => { if (show) show.remove(); show = m.prop(p => { stand(10)(p); if (t || o) p.at(0, DY, .1, 0, pile(t, o), 1.5); }, A.x, 0, A.z - 6, { sr: 3 }); }, add = d => { if (d === 10 ? t > 0 : o > 8) return G.sfx('wrong'); if (d === 10) t++; else o++; u.push(d); draw(); }, pop = () => { const d = u.pop(); if (!d) return; if (d === 10) t--; else o--; draw(); }, init = () => { t = o = 0; u = []; draw(); };
      const lab = m.label(`<div class="CT-c" style="font-size:86px">${n}</div>`, { x: A.x, y: DY + 3.5, z: A.z - 6 }, { far: 300, ref: 22, max: 1 });
      const r = await m.make({ key: `lam${n}`, label: `Làm số ${n} bằng lọ mười và con lẻ`, at: A, shot: { y: 3.3, dist: 21.5, pitch: .38 }, okAt: [9.8, 4.6],
        build(api) { init(); api.pad(-8, 1.4, '<span style="font-size:52px">🏮 10</span>', () => add(10), { color: '#ffb98a' }); api.pad(-3, 1.4, `<span style="display:flex;align-items:center">${bugSvg(64)} 1</span>`, () => add(1), { color: '#ffe27a' }); api.pad(4.4, 1.4, '↩️', pop, { color: '#cdb4ff' }); },
        check: () => (t * 10 + o === n ? true : t * 10 + o), reset: init, wrong: () => { add(10); for (let i = 0; i < (n < 15 ? n - 9 : n - 11); i++) add(1); }, solve: async f => { const go = async d => { add(d); G.sfx('pop'); if (!f) await m.nap(480); }; await go(10); for (let i = 0; i < n - 10; i++) await go(1); },
        ask: again => m.say(again ? make(n) : [O.each10, make(n)]), explain: c => m.say([c < n ? O.more : O.less, unit(n)]), brief: () => m.say(unit(n)), after: unit(n) }); show.remove(); lab.remove(); return r;
    };

    // ---------- Hồi 3: giỏ của Thỏ
    let tr = null, bun = null, fl = 1; const TX = farm.x, TZ = farm.z - 4.6, spotOf = f => [TX + FX(f) * 3.05, FY(f), TZ + 1.3];
    const setF = f => { fl = f; const [x, y, z] = spotOf(f); bun.g.position.set(x, y + .14, z); bun.x = x; bun.z = z; bun.y0 = y + .14; };
    const hop = async (d, quick) => {
      const f = fl + d; if (f < 1 || f > 20) { G.sfx('wrong'); await m.tween(260, u => { bun.g.rotation.z = Math.sin(u * PI * 4) * .2; }); bun.g.rotation.z = 0; return; }
      const a = spotOf(fl), b = spotOf(f), ten = Math.abs(d) === 10, up = quick ? null : m.prop(p => (ten ? p.at(0, 0, 0, 0, q => jar(q, 10, { slots: 10, on: true }), .8) : fly(p)), a[0], a[1] + 2.7, a[2], { shadow: false, s: ten ? 1 : .9 }); G.sfx(ten ? 'star' : 'pop');
      await m.tween(quick ? 60 : ten ? 1500 : 480, u => { const y = a[1] + (b[1] - a[1]) * u, x = a[0] + (b[0] - a[0]) * u, z = a[2] + Math.sin(u * PI) * (ten ? 1.5 : .9); bun.g.position.set(x, y + .14, z); if (up) up.g.position.set(x, y + 2.8, z); }); if (up) up.remove(); setF(f); G.sfx('pop');
    };
    const lift = async (from, to, q) => {
      setF(from); let car = null; if (q.mark) { const [x, y, z] = spotOf(to); car = m.prop(p => { p.cone(0, .75, 0, .24, .75, '#ff8a3d', { rx: PI, seg: 9 }); for (const s of [-1, 0, 1]) p.ball(s * .12, .9, 0, .1, '#57b84a', { seg: 6, sy: 2 }); }, x + FX(to) * 1.25, y, z - .7, { shadow: false, s: 1.15 }); }
      const d = to - from > 5 ? 10 : -10, rest = to - from - d; const r = await m.make({ key: q.key, label: q.label, skill: 'so.demmuoi', at: 'farm', shot: { y: 7.4, dist: 26, pitch: .28, z: -1 }, okAt: [10.4, 5.4],
        build(api) { const L = (t, n) => `<span style="font-size:34px;display:flex;align-items:center">${t}</span><span style="font-size:54px">${n}</span>`; api.pad(-10.4, -2, L('🏮⬆️', '+10'), () => hop(10), { color: '#ffb98a' }); api.pad(-5.4, 3, L('🏮⬇️', '−10'), () => hop(-10), { color: '#cdb4ff' }); api.pad(5.4, 3, L(bugSvg(40) + '⬇️', '−1'), () => hop(-1), { color: '#8fd3ff' }); api.pad(10.4, -2, L(bugSvg(40) + '⬆️', '+1'), () => hop(1), { color: '#ffe27a' }); },
        check: () => (fl === to ? true : fl), reset: () => setF(from), wrong: () => setF(rest ? from + d : Math.min(20, Math.max(1, to + (to > 18 ? -1 : 1)))), solve: async f => { await hop(d, f); if (!f) await m.nap(500); for (let i = 0; i < Math.abs(rest); i++) { await hop(Math.sign(rest), f); if (!f) await m.nap(350); } },
        ask: q.ask, explain: q.explain, brief: q.brief, after: q.after }); if (car) car.remove(); return r;
    };
    const rideTo = (from, to, o = {}) => { const d = to - from > 5 ? 10 : -10, rest = to - from - d; return lift(from, to, { key: `tang${from}_${to}`, label: `Tầng ${from} tới tầng ${to}: chuyến mười rồi lẻ`, mark: o.mark, ask: again => m.say([...(again || !o.how ? [] : [T.lift]), O.at, N[from], O.to, N[to]]), explain: f => m.say([f < to ? O.low : O.high, o.trick && Math.abs(f - from) > 4 ? O.over : O.try10]), brief: f => m.say([f < to ? O.low : O.high, fact(from, d)]), after: () => m.say(rest ? fact(from, d) : [fact(from, d), O.same]) }); };
    const rideBack = (from, d, e, how) => { const now = from + d + e, EX = { 1: O.u1, 2: O.u2, '-1': O.d1, '-2': O.d2 }, ex = EX[e], un = EX[-e]; return lift(now, from, { key: `ve${now}_${from}`, label: `Đi ${d > 0 ? 'lên' : 'xuống'} 10 rồi ${Math.abs(e)} tầng thì tới ${now}, lúc đầu ở ${from}`, ask: again => m.say([...(again || !how ? [] : [T.lift]), d > 0 ? O.up10 : O.dn10, ex, O.now, N[now], O.was]), explain: f => m.say([f < from ? O.low : O.high, d > 0 ? O.back1 : O.back2]), brief: f => m.say([f < from ? O.low : O.high, d > 0 ? O.back1 : O.back2, un]), after: () => m.say(fact(from, d)) }); };

    // ---------- ở rừng
    const acts = lv === 1 ? [() => peek(pick([3, 4, 5, 6])), () => tenFill(...pick(D.cap10)), pick([fives, () => guess([5, 20])]), () => build(pick(range(11, 18)), camp)]
      : lv === 2 ? [() => peek(pick([7, 8, 9])), () => cross(...pick(D.cong)), teenSort, pick([() => countRows(camp), () => guess([5, 10, 20])])] : [pick([wrongJar, () => guess([10, 15, 20])]), () => cross(...pick(D.cong)), wrongTags, () => cross(...pick(D.tru), true)];
    for (let i = 0; i < 4; i++) { await acts[i](); await lampOn(i); }

    // ---------- bất ngờ: cô hắt xì, cả đàn bay sang đậu kín người anh (em)
    const pal = C.pal; lock(); P.path = null; C.pal.spot = { x: camp.x + 3, z: camp.z + 3.4 }; await m.walk(camp.x - 1.4, camp.z + 4.6); await sneeze(T.two); m.shot({ x: camp.x + 2, z: camp.z + 2.4, y: 1.9, yaw: 0, dist: 9.5, pitch: .22 }); await m.nap(700);
    const RING = range(0, 6).map(i => ({ r: F(cx, 2, cz, .62), a: i * PI * 2 / 7, h: .5 + (i % 3) * .85 })); await Promise.all(RING.map(k => k.r.move(pal.x + Math.cos(k.a) * 1.1, k.h, pal.z + Math.sin(k.a) * 1.1, 800, 1)));
    const orbit = t => { for (const k of RING) k.r.g.position.set(pal.x + Math.cos(k.a + t * 1.1) * 1.15, k.h + .14 + Math.sin(t * 3 + k.a) * .1 + (P.car ? .8 : 0), pal.z + Math.sin(k.a + t * 1.1) * 1.15); }; W.ticks.add(orbit); m.clean(() => W.ticks.delete(orbit)); pal.anim = 'cheer'; await m.say(T.glow(m.s), 'ncamp2'); await m.nap(600); pal.anim = null; C.pal.spot = null; m.shot(null); free();

    // ---------- đi đường: mỗi vòng qua là một cọc đèn sáng
    const RD = C.road(1), way = [[40, 0], [30, 1], [14, 0], [3, 1]].map(([x, s]) => { const z = RD + (s ? 7.4 : -7.4); return { x, z, r: m.prop(post(false), x, 0, z) }; });
    await m.ride('buggy', { say: O.car }); const tw = m.say(T.road, 'ncamp2'); tw.catch(() => {}); for (let i = 0; i < 2; i++) { await m.rings([{ x: i ? 6 : 34, z: RD }], { ry: PI / 2 }); for (const w of way.slice(i * 2, i * 2 + 2)) { w.r.remove(); w.r = m.prop(post(true), w.x, 0, w.z); } }
    await tw; m.unride(); tr = m.prop(tree, TX, 0, TZ, { sr: 4 }); bun = m.prop(p => p.at(0, 0, 0, 0, bunny, 1.1), TX, 0, TZ, { shadow: false }); setF(1); await m.go('farm', { icon: '🐰' });
    lock(); m.shot({ x: TX, z: TZ + 1, y: 2.2, yaw: 0, dist: 13, pitch: .2 }); await m.say(T.bunny, '🐰'); m.shot(null); free();

    if (lv === 1) { const a = pick(range(1, 9)), up = pick([true, false]); await rideTo(up ? a : a + 10, up ? a + 10 : a, { mark: true, how: true }); }
    else if (lv === 2) { await rideTo(...pick(D.up2), { how: true }); await rideTo(...pick(D.down2)); }
    else { await rideTo(...pick(D.trick), { how: true, trick: true }); await rideBack(...pick(D.back)); }

    // ---------- kết: Thỏ lên ngọn, từng tầng sáng, cả cây thành cây đèn
    lock(); C.pal.spot = { x: TX + 5.2, z: TZ + 7 }; m.walk(TX - 4.6, TZ + 7.4).catch(() => {}); m.shot({ x: TX, z: TZ + 2, y: 8.6, yaw: 0, dist: 26.5, pitch: .2 }); const ts = m.say(T.top, '🐰'); ts.catch(() => {}); { const [x, y, z] = spotOf(20); await bun.move(x, y, z, 2200, 0); setF(20); } await ts;
    const L = []; for (let f = 1; f <= 20; f++) { L.push(F(TX + FX(f) * 4.1, FY(f) - .1, TZ + .3, .7)); G.sfx(f % 5 ? 'pop' : 'star'); await m.nap(110); } L.forEach(r => air.add(r)); const star = m.prop(p => { for (let i = 0; i < 5; i++) { const a = i * PI * .4 + PI / 2; p.cone(Math.cos(a) * .45, Math.sin(a) * .45, 0, .52, 1.25, '#ffe93b', { seg: 5, rz: a - PI / 2, flat: 1 }); } p.ball(0, 0, 0, .75, '#ffe24a', { sz: .5, flat: 1 }); }, TX, 15.4, TZ + 1.4, { shadow: false }); G.sfx('win'); P.anim = C.pal.anim = 'cheer'; await m.say(O.thanks, 'ncamp2'); await m.nap(700); void star; P.anim = 'idle';
  };

  const lines = (h, s) => {
    const o = new Set([...story(h), ...Object.values(O), ...Object.values(T).map(x => (typeof x === 'function' ? x(s) : x)), ...N.slice(1, 21)]), add = (...l) => l.forEach(x => o.add(x));
    range(3, 9).forEach(n => add(why(n))); [4, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].forEach(n => add(total(n))); [5, 10, 15, 20].forEach(n => add(about(n))); [5, 10, 15].forEach(n => add(say1(n))); [12, 13, 14, 16, 17, 18].forEach(n => add(why(n))); add(say1(7)); range(11, 20).forEach(n => add(unit(n))); range(11, 18).forEach(n => add(make(n)));
    D.cap10.forEach(([a]) => add(fill(a))); D.cong.forEach(([a, b]) => add(...plus(a, b), fill(a), then(a + b - 10))); D.tru.forEach(([a, b]) => add(...minus(a, b), take(b), ...gop(a, b)));
    range(1, 10).forEach(a => add(fact(a, 10))); range(11, 20).forEach(a => add(fact(a, -10))); return [...o];
  };
  C.mission({ id: 'g_soam', kid: 'bum', thay: ['q_demnhanh', 'q_demmuoi', 'q_bomuoi', 'q_quamuoi'], area: 'so', skill: 'so.chuc', title: 'Cô Đom Đóm Hắt Xì', icon: '🏮', giver: 'ncamp2', levels: 3, total: [5, 6, 6], story, end: T.end, steps, lines });
})();


// Nhiệm vụ "Chiếc cân biết cười" (thay Cân Kẹo, Ảo Thuật Gia Số Không, Vũ Hội Có Đôi).
// Hồi 1: tách gộp số trên cân khổng lồ. Hồi 2: thỏ trốn trong mũ, làm trái cây biến mất tới số không. Hồi 3: các bạn kẹo dẻo có đôi (chẵn, lẻ), rồi chiếc cân cũng đi nhảy.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1), SK = G.learn.SKILLS;
  if (!SK['so.khong']) SK['so.khong'] = 'Số không: không có gì'; if (!SK['so.chanle']) SK['so.chanle'] = 'Chẵn lẻ, gấp đôi';
  const pick = l => l[Math.floor(Math.random() * l.length)], some = (l, n) => G.shuffle([...l]).slice(0, n), range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), even = n => n % 2 === 0;

  // ---------- kho số (của ba trò cũ)
  const FILL1 = [[5, 1], [5, 2], [5, 3], [5, 4], [10, 7], [10, 8], [10, 9]], TEN = [[8, 2], [7, 3], [6, 4], [5, 5], [4, 6]], GAP = [[8, 5], [9, 6], [9, 7], [7, 4], [9, 5]];
  const GOOD = [[9, 1], [8, 2], [7, 3], [6, 4], [5, 5], [4, 6], [3, 7]], OFF = [[7, 2], [5, 4], [8, 3], [7, 5]], EQM = [[8, 5, 9, 4], [7, 5, 8, 4], [9, 3, 8, 4], [8, 3, 9, 2], [9, 4, 8, 5]], OWN = [[7, 3], [6, 4], [5, 5]], TAKE = [[9, 3], [8, 3], [10, 4], [7, 2], [9, 4]];
  const A = [3, 4, 5, 6], JOIN = [[3, 5], [5, 7], [3, 7], [4, 5], [6, 3], [4, 7], [4, 6]], PICK = [[3, 5, 6], [5, 7, 4], [4, 6, 7], [4, 8, 5], [3, 7, 8], [6, 8, 3]];

  // ---------- câu nói. P: nguyên văn trong ba trò cũ, O: câu mới
  const P = {
    left: 'Số kẹo bên trái là', right: 'Số kẹo bên phải là', leftX: 'Bên trái là', rightX: 'Bên phải là', less: 'Số viên còn thiếu là', more: 'Số viên bị thừa là',
    heavyL: 'Bên trái nhiều kẹo hơn nên nặng hơn.', heavyR: 'Bên phải nhiều kẹo hơn nên nặng hơn.', even: 'Hai bên bằng nhau nên cân thăng bằng.', see: 'Mình đặt lên cân xem nhé.', add: 'Con thêm kẹo vào bên phải cho hai bên bằng nhau nhé.',
    bot: 'Bên phải bớt mấy viên thì cân thăng bằng?', sort: 'Đặt đĩa này lên cân thì cân thăng bằng hay nghiêng?', ways: 'Có nhiều cách để được cùng một số.', own: 'Con xếp mười viên theo cách khác, có cả đỏ và xanh nhé.', zeroC: 'Phải có cả kẹo đỏ và kẹo xanh nhé.', same: 'Cách này giống hệt bên trái. Con đổi số kẹo mỗi màu nhé.',
    down: 'Kẹo đỏ bớt một viên thì kẹo xanh thêm một viên.', up: 'Kẹo đỏ thêm một viên thì kẹo xanh bớt một viên.',
    wave: 'Con vẫy đũa để trái cây biến mất nhé.', till: 'Vẫy tới khi không còn quả nào.', still: 'Trên đĩa vẫn còn quả.', gone: 'Không còn quả nào. Đó là số không.', zero: 'Số không nghĩa là không có quả nào.', plates: 'Con đưa mỗi đĩa về đúng số quả nhé.', empty: 'Đĩa này không có quả nào.',
    zeroLeft: 'Làm sao để trên đĩa còn số không?', take: 'Con chạm từng quả để cất vào mũ.', allWhy: 'Con biết vì lấy hết thì chẳng còn gì.', line: 'Số không đứng ở đâu trên tia số?', before: 'Số không đứng ngay trước số một.', lineWhy: 'Con biết vì không có gì thì ít hơn một.',
    fix: 'Con chỉnh số quả ở đĩa bên phải nhé.', addWhy: 'Con biết vì mình chẳng thêm quả nào.', order: 'Con xếp ba số từ bé đến lớn nhé.', big: 'Số mười lớn nhất ở đây.', least: 'Số không bé nhất ở đây.', ten: 'Số không đứng sau số một thì thành mười.', alone: 'Số không đứng một mình là không có gì.',
    pair: 'Con ghép từng hai bạn thành một đôi nhé. Chạm một bạn, rồi chạm bạn kia.', sign: 'Ai cũng có đôi là số chẵn. Dư một bạn là số lẻ. Con chọn biển nhé.', stillTwo: 'Vẫn còn hai bạn chưa có đôi. Con ghép tiếp nhé.', none: 'Con nhìn xem, không còn ai đứng một mình.', lone: 'Con nhìn xem, còn một bạn đứng một mình.',
    par: 'Số bạn ở đây là số chẵn hay số lẻ?', try2: 'Mình ghép từng đôi để xem nhé.', kE: 'Con biết vì ai cũng có đôi.', kO: 'Con biết vì dư một bạn.', need: 'Số bạn vũ hội cần là', guests: 'Mỗi lần con chạm là một đôi bước vào.', byTwo: 'Mình đếm theo đôi nhé.', need2: 'Số bạn mình cần là', few: 'Vẫn còn thiếu bạn.', many: 'Đông quá rồi. Con mời bớt đôi ra nhé.',
    join: 'Hai nhóm này nhập lại làm một. Lúc đó là số chẵn hay số lẻ?', oo: 'Mỗi nhóm đều dư một bạn.', ooQ: 'Hai bạn dư có ghép với nhau được không?', ooA: 'Hai bạn dư nắm tay nhau, thế là đủ đôi.', eo: 'Một nhóm đủ đôi, còn một nhóm dư một bạn.', eoQ: 'Bạn dư có tìm được ai để ghép không?', eoA: 'Bạn dư vẫn đứng một mình.', ee: 'Cả hai nhóm đều đủ đôi rồi.', eeQ: 'Nhập lại thì có ai bị dư không?', eeA: 'Nhập lại vẫn không ai bị dư.',
    pickQ: 'Con chọn hai nhóm, để khi nhập lại thì ai cũng có đôi.', end: 'Nhạc lên rồi! Ai cũng được nhảy vui. Con giỏi tìm đôi lắm!',
  };
  const O = {
    vai: 'Con làm thợ cân kẹo giúp chú nhé?', la: 'Ơ, hết kẹo rồi mà sao cân vẫn nghiêng?', mu: 'Con lại gần xem cái mũ nhé.', hoa: 'Úm ba la! Trái cây hoá thành kẹo dẻo biết nhảy!', dau: 'Ơ, sao có bạn kẹo ngồi trên đầu chú thế này?',
    di: 'Vũ hội sắp mở rồi. Con dẫn các bạn kẹo ra Công Viên nhé!', khoan: 'Khoan đã! Còn một bạn kẹo trên đầu chú này!', can: 'Để tớ nhảy cùng! Tớ lắc lư giỏi lắm!', them: 'Bên phải có thêm quả nên nặng hơn.',
  };
  const plus = (a, b) => `${N[a]} cộng ${N[b]}`, minus = (a, b) => `${N[a]} trừ ${N[b]}`, is = n => `bằng ${N[n]}.`, fact = (a, b) => [plus(a, b), is(a + b)], dish = n => (n ? `Đĩa này có ${N[n]} quả.` : P.empty), spotOf = n => `Chỗ này là của số ${N[n]}.`, addA = a => `${cap(N[a])} cộng số không bằng ${N[a]}.`, allA = a => `${cap(N[a])} trừ ${N[a]} bằng số không.`, keepQ = a => `${cap(N[a])} cộng mấy thì vẫn bằng ${N[a]}?`;
  const parity = n => `${cap(N[n])} là số ${even(n) ? 'chẵn' : 'lẻ'}.`, know = n => (even(n) ? P.kE : P.kO), sumOf = (a, b) => `${cap(N[a])} và ${N[b]} là ${N[a + b]}.`, hiTho = h => `${h} ơi, thỏ ảo thuật cần con phụ diễn!`;
  const story = h => [`${h} ơi, cái cân kẹo khổng lồ cứ nghiêng hoài, chẳng chịu cười!`, O.vai];

  // ---------- vật nhỏ
  const candy = (a, b) => p => { for (const s of [-1, 1]) p.cone(s * .56, .33, 0, .22, .26, b, { seg: 6, rz: s * PI / 2 }); p.ball(0, .33, 0, .33, a, { seg: 10 }); p.ball(-.1, .45, .2, .12, '#ffffff', { seg: 6, sy: .6 }); };
  const fruit = {
    tao: p => { p.ball(0, .33, 0, .34, '#ff4040', { seg: 10, sy: .92 }); p.cyl(0, .6, 0, .035, .2, '#6b4a35', { seg: 5 }); p.ball(.14, .72, 0, .13, '#5cc54a', { seg: 6, sy: .4 }); },
    cam: p => { p.ball(0, .33, 0, .34, '#ff9a2e', { seg: 10 }); p.ball(.1, .68, 0, .14, '#5cc54a', { seg: 6, sy: .35 }); },
    dau: p => { p.ball(0, .4, 0, .31, '#ff3f6e', { seg: 9, sy: .8 }); p.cyl(0, .02, 0, .06, .36, '#ff3f6e', { seg: 9, r2: .3 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .14, .64, Math.sin(i * 1.257) * .14, .13, '#57bf62', { seg: 5, sy: .35 }); },
  };
  const KIND = { do: candy('#ff4667', '#ffb3bf'), xanh: candy('#2f8df0', '#b5dcff'), vang: candy('#ff9d2e', '#ffe2a8'), ...fruit }, FR = Object.keys(fruit);
  const plate = (n, f, s = 1) => p => { p.cyl(0, 0, 0, .75 * s, .14, '#ffffff', { r2: 1.25 * s, seg: 20 }); p.disc(0, 0, .95 * s, '#bfe0ff', .19, { seg: 18 }); for (let i = 0; i < n; i++) p.at((i - (n - 1) / 2) * .78 * s, .17, 0, 0, KIND[f], s); };
  // các bạn kẹo dẻo
  const F = { gau: ['#ff6b81', 'r'], tho: ['#ffd23f', 'l'], meo: ['#ff9d3c', 't'], ech: ['#66cc4e', 'e'], heo: ['#ff8fc0', 't'], chuot: ['#58b6ff', 'b'] }, FK = Object.keys(F), kinds = n => { const l = G.shuffle([...FK]); return range(0, n - 1).map(i => l[i % 6]); };
  const friend = k => p => {
    const [c, e] = F[k]; p.ball(0, .52, 0, .46, c, { seg: 9 }); p.ball(0, .52, .22, .29, '#fff6e6', { seg: 7, sz: .7 }); p.ball(0, 1.22, 0, .46, c, { seg: 10, sy: .92 });
    for (const s of [-1, 1]) {
      p.ball(s * .22, .1, .12, .18, c, { seg: 6, sz: 1.3 }); p.ball(s * .47, .68, .06, .16, c, { seg: 6, sy: .85, rz: s * .4 }); p.ball(s * .17, 1.28, .4, .075, INK, { seg: 6 }); p.ball(s * .3, 1.12, .36, .08, '#ff5d7a', { seg: 5, sz: .4 });
      if (e === 'l') p.ball(s * .18, 1.85, 0, .13, c, { seg: 6, sy: 2.6, rz: -s * .15 }); else if (e === 't') p.cone(s * .28, 1.5, 0, .18, .38, c, { seg: 5, rz: -s * .3 }); else p.ball(s * (e === 'b' ? .42 : .3), e === 'e' ? 1.64 : 1.58, 0, e === 'b' ? .27 : .18, c, { seg: 7, sz: .6 });
    }
    p.ball(0, 1.14, .44, .07, '#ffffff', { seg: 5, sx: 1.4 });
  };
  const heart = p => { for (const s of [-1, 1]) p.ball(s * .15, .42, 0, .2, '#ff3f6e', { seg: 7, sz: .5 }); p.cyl(0, 0, 0, .02, .38, '#ff3f6e', { seg: 7, r2: .3 }); };
  const hat = (p, s = 1) => { p.cyl(0, 0, 0, 1.15 * s, .12 * s, '#3a2a66', { seg: 18 }); p.cyl(0, .1 * s, 0, .72 * s, 1.15 * s, '#4b3785', { seg: 16, r2: .82 * s }); p.cyl(0, .14 * s, 0, .76 * s, .28 * s, '#e2403a', { seg: 16 }); };
  const zeroMan = p => { p.ring(0, 1.25, 0, .8, .32, '#ff5d86', { seg: 22 }); for (const s of [-1, 1]) { p.ball(s * .27, 1.98, .3, .13, '#ffffff', { seg: 7 }); p.ball(s * .27, 1.98, .41, .07, INK, { seg: 6 }); p.ball(s * .32, .16, .1, .2, '#c93f63', { seg: 6, sz: 1.3 }); } };
  const RAB = { kind: 'rabbit', top: '#7a4fd0', bottom: '#3a2a66', hat: 'top', hatColor: '#3a2a66', tie: '#e2403a', s: 1.1, extraBody(p) { p.ball(0, .95, -.32, .62, '#e2403a', { seg: 10, sz: .35, sy: 1.3 }); p.cyl(.72, .9, .35, .06, 1.1, '#ffffff', { seg: 6, rx: .3 }); p.ball(.72, 2, .66, .17, '#ffd23f', { seg: 6 }); } };

  // hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5"`, dot = (x, c) => `<circle cx="${x}" cy="30" r="20" fill="${c}" ${st}/><circle cx="${x - 7}" cy="27" r="3" fill="${INK}"/><circle cx="${x + 7}" cy="27" r="3" fill="${INK}"/><path d="M${x - 6} 36q6 6 12 0" fill="none" stroke="${INK}" stroke-width="3"/>`;
  const sgn = e => `<svg viewBox="0 0 ${e ? 92 : 148} 60" style="width:${e ? 92 : 148}px;height:60px">${dot(27, '#ffd23f')}${dot(65, '#ff8fc0')}${e ? '' : dot(122, '#7ed957') + `<path d="M93 8v44" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/>`}</svg><span style="font-size:46px">${e ? 'chẵn' : 'lẻ'}</span>`;
  const num = (n, s = 54) => `<span style="font-size:${s}px">${n}</span>`, pairIcon = s => `<span style="font-size:44px;display:flex;align-items:center">${s}<svg viewBox="4 5 85 50" style="width:76px;height:46px">${dot(27, '#ffd23f')}${dot(65, '#ff8fc0')}</svg></span>`;
  // cổng chẵn, cổng lẻ: các bạn đứng trên nóc cho thấy có đôi hay dư một
  const gate = e => p => p.at(0, 0, -1.3, 0, q => { const c = e ? '#58c98c' : '#ff9d5c'; for (const s of [-1, 1]) { q.cyl(s * 1.55, 0, 0, .24, 3, c, { seg: 10 }); q.ball(s * 1.55, .15, 0, .4, '#fffaf0', { seg: 8 }); } q.soft(0, 2.85, 0, 3.9, .5, .9, c, { b: .15 }); q.at(e ? -.5 : -1.2, 3.3, 0, 0, friend('tho'), .8); q.at(e ? .5 : -.35, 3.3, 0, 0, friend('heo'), .8); if (!e) q.at(1.25, 3.3, 0, 0, friend('ech'), .8); });
  const miniScale = t => p => p.at(0, 0, -1.5, 0, q => { q.cone(0, 0, 0, .8, 1.7, '#8e6bd6', { seg: 12 }); q.box(0, 1.6, 0, 3.4, .2, .3, '#ff9d5c', { rz: -t * .28 }); for (const s of [-1, 1]) q.cyl(s * 1.5, 1.72 - s * t * .42, 0, .3, .32, '#ffd23f', { seg: 12, r2: .72 }); q.ball(0, 1.8, .1, .42, t ? '#ffffff' : '#b6f08a', { seg: 10 }); for (const s of [-1, 1]) q.ball(s * .14, 1.88, .48, .06, INK, { seg: 5 }); });

  // ---------- chiếc cân khổng lồ có mặt: set(bên, [{ k, n }]) đặt đồ lên đĩa, cân nghiêng thật theo số món
  const ARM = 4.9, PY = 2.3, NG = [0, 4, 6, 8, 10];
  function makeScale(m, x, z, sc = 1.12) {
    const tpl = {}, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, get = k => (tpl[k] = tpl[k] || mesh(KIND[k])).clone(); m.clean(() => Object.values(tpl).forEach(g => g.traverse(o => o.geometry && o.geometry.dispose())));
    const root = m.prop(p => { p.cyl(0, 0, 0, 2.1, .3, '#a9643a', { seg: 20 }); p.cyl(0, .3, 0, 1.6, 1.9, '#8e6bd6', { seg: 18, r2: .7 }); for (const s of [-1, 1]) p.ball(s * .75, .2, 1.5, .42, '#ff7a6b', { seg: 8, sz: 1.3, sy: .6 }); }, x, 0, z, { s: sc, sr: 3 });
    const beam = mesh(p => { p.soft(0, -.2, -.2, ARM * 2 + .7, .4, .45, '#ff9d5c', { b: .12 }); }); beam.position.y = PY; root.g.add(beam);
    const head = mesh(p => { p.ball(0, 0, .1, 1.12, '#ffffff', { seg: 20 }); for (const s of [-1, 1]) { p.ball(s * .38, .22, 1.08, .15, INK, { seg: 9 }); p.ball(s * .41, .29, 1.2, .05, '#fff', { seg: 5 }); p.ball(s * .68, -.1, .98, .17, '#ff9fb2', { seg: 7, sz: .4 }); } p.cone(-.2, 1.02, .1, .18, .4, '#ff5d86', { seg: 7, rz: .3 }); p.cone(.2, 1.02, .1, .18, .4, '#ff5d86', { seg: 7, rz: -.3 }); }); head.position.y = PY; root.g.add(head);
    const mouth = v => mesh(p => { for (let i = -3; i <= 3; i++) p.ball(i * .11, -.28 + v * i * i * .026, 1.17 - Math.abs(i) * .02, .07, v > 0 ? '#e2403a' : INK, { seg: 6 }); }), smile = mouth(1), sad = mouth(-1); head.add(smile, sad);
    const pan = [-1, 1].map(() => { const g = mesh(p => { p.cyl(0, -.1, 0, .16, .5, '#ff9d5c', { seg: 8 }); p.soft(0, .3, 0, 4.9, .42, 2, '#ffd23f', { b: .18 }); p.soft(0, .62, 0, 4.5, .14, 1.6, '#fff3b8', { b: .05 }); }); root.g.add(g); return g; });
    const wood = mesh(p => { for (const s of [-1, 1]) { p.box(s * ARM, 0, 0, 1.7, PY - .2, 1.3, '#c98a5a'); for (const y of [.5, 1.2]) p.box(s * ARM, y, .66, 1.7, .08, .04, '#9c6238'); } }); root.g.add(wood); wood.visible = false;
    const lab = [[], []], TOP = .72; let ang = 0, v = 0, last = 0;
    const S = { root, pan, g: [[], []], extra: [0, 0], held: false, rock: false, total: s => S.g[s].reduce((n, a) => n + a.n, 0) + S.extra[s],
      place: (gr, i, lone) => { const c = lone ? 5 : 3; return [gr.off + (i % c - (c - 1) / 2) * (lone ? .88 : .74), TOP + Math.floor(i / c) * .66, 0]; },
      set(side, list, from) {
        const old = S.g[side]; if (old.length !== list.length || old.some((o, i) => o.k !== list[i].k)) { old.forEach(o => o.it.forEach(t => t.g.removeFromParent())); lab[side].splice(0).forEach(l => l.remove()); S.g[side] = list.map((l, i) => { const gr = { k: l.k, n: 0, it: [], off: list.length > 1 ? (i ? 1.2 : -1.2) : 0 }; lab[side].push(m.label('<div class="CT-c item" style="padding:0 10px"></div>', () => { const w = root.g; return S.quiet ? null : { x: w.position.x + sc * ((side ? 1 : -1) * ARM + gr.off), y: w.position.y + sc * (pan[side].position.y + TOP + .25 + Math.max(1, Math.ceil(gr.n / (list.length > 1 ? 3 : 5))) * .66), z: w.position.z }; }, { far: 300, ref: 25, max: 1, min: .5 })); return gr; }); }
        list.forEach((l, i) => { const gr = S.g[side][i]; gr.n = l.n; lab[side][i].el.firstChild.innerHTML = num(l.n || (l.hoi ? '?' : 0), 46); lab[side][i].el.firstChild.style.color = { do: '#d92e48', xanh: '#1c6fc0' }[l.k] || INK;
          let live = gr.it.filter(t => !t.out); while (live.length > l.n) live.pop().out = C.now; while (live.length < l.n) { const g = get(l.k), t = { g, to: S.place(gr, live.length, list.length < 2), at: C.now + (from ? 0 : live.length * .05) }; t.fr = from ? [(from.x - root.x) / sc - pan[side].position.x, from.y / sc - pan[side].position.y, (from.z - root.z) / sc] : [t.to[0], t.to[1] + 3, 0]; pan[side].add(g); g.position.set(...t.fr); live.push(t); gr.it.push(t); } });
      },
      hold(on) { S.held = on; wood.visible = on; }, clear() { S.set(0, []); S.set(1, []); },
      hop: async (tx, tz, k = 1) => { const x0 = root.x, z0 = root.z; for (let i = 1; i <= k; i++) { await root.move(x0 + (tx - x0) * i / k, 0, z0 + (tz - z0) * i / k, 420, 1.5); G.sfx('pop'); } },
      seat: s => ({ x: root.g.position.x + sc * (s ? ARM : -ARM), y: root.g.position.y + sc * (pan[s].position.y + TOP), z: root.g.position.z }) };
    const tick = t => {
      const dt = Math.min(.05, t - (last || t)); last = t; const d = S.total(1) - S.total(0), aim = S.rock ? Math.sin(t * 2.6) * 10 : S.held ? 0 : Math.sign(d) * NG[Math.min(4, Math.abs(d))]; v += ((aim - ang) * 70 - v * 7) * dt; ang += v * dt;
      const a = ang * PI / 180, y = ARM * Math.sin(a); beam.rotation.z = -a; pan.forEach((g, i) => { g.position.set((i ? 1 : -1) * ARM * Math.cos(a), PY + (i ? -y : y), 0); }); const ok = !S.held && (S.rock || !d); smile.visible = ok; sad.visible = !ok; head.rotation.z = -a * .6; head.position.y = PY + (ok ? Math.abs(Math.sin(t * 5)) * .1 : 0);
      for (const l of S.g) for (const gr of l) for (let i = gr.it.length; i--;) { const q = gr.it[i]; if (q.out) { const u = (t - q.out) / .45; if (u >= 1) { q.g.removeFromParent(); gr.it.splice(i, 1); } else { q.g.position.y = q.to[1] + u * 2.6; q.g.rotation.y = u * 9; q.g.scale.setScalar(1.001 - u); } continue; } const u = Math.max(0, Math.min(1, (t - q.at) / .45)); q.g.position.set(q.fr[0] + (q.to[0] - q.fr[0]) * u, q.fr[1] + (q.to[1] - q.fr[1]) * u + Math.sin(u * PI) * 1.4, q.fr[2] * (1 - u)); }
    };
    C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); S.off = () => { C.W.ticks.delete(tick); lab.flat().forEach(l => l.remove()); root.remove(); }; return S;
  }

  async function steps(m, lv) {
    const B = C.blocks.icecream, K = C.blocks.park, pl = C.player, giver = m.npc('nicecream'), sx = B.x, sz = B.z - .6, say = (l, w) => m.say(l, w), TIK = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    m.clean(() => { if (giver) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; giver.anim = 'idle'; } });
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2.4, dist: 15, pitch: .32, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const guest = (look, x, z) => { const r = m.prop(() => { }, x, 0, z), v = C.villager(look); r.g.add(v.g); r.anim = 'idle'; TIK(t => v.pose(r.anim, t)); return r; };
    const from = () => ({ x: pl.x, y: 2.4, z: pl.z }), jit = k => (Math.random() - .5) * k, SHOT = { x: 0, z: -2.6, y: 2.4, dist: 23.5, pitch: .52 }, WS = o => { const q = { ...SHOT, ...o }; return { ...q, x: B.x, z: B.z + 8 + q.z, yaw: 0 }; };
    // chỗ đặt đồ trên sân, tránh chỗ bé đứng và hai ô lệnh
    const cells = n => { const l = []; for (const z of [-3.6, -.9, 1.7]) for (let i = 0; i < 7; i++) l.push([-8.1 + i * 2.7 + jit(.5) + (z === -.9 ? .5 : 0), z + jit(.4)]); return some(l, n); };

    // ==================== HỒI 1: CÂN KẸO (tách, gộp số)
    let S = makeScale(m, sx, sz);
    const talk = async (gap = true) => { const d = S.total(1) - S.total(0); await m.nap(900); if (!d) return say(P.even); await say(d > 0 ? P.heavyR : P.heavyL); if (gap) await say([d > 0 ? P.more : P.less, N[Math.abs(d)]]); };
    const side = (L, s) => (L.length > 1 ? [s ? P.rightX : P.leftX, plus(L[0], L[1])] : [s ? P.right : P.left, N[L[0]]]), GR = (L, lone = 'vang') => (L.length > 1 ? [{ k: 'do', n: L[0] }, { k: 'xanh', n: L[1] }] : [{ k: lone, n: L[0] }]);
    // kẹo rơi quanh sân: chạm viên nào thì viên đó bay lên đĩa phải; ô ↩️ trả viên vừa lấy
    const floor = (api, list, put, undo) => {
      const sp = cells(list.length), bag = [], S2 = list.map((k, i) => { const s = api.pad(sp[i][0], sp[i][1], '', () => { s.off = true; s.pad.g.visible = false; bag.push(s); put(k, from()); }, { build: p => p.at(0, 0, 0, 0, KIND[k], 1.75), pad: false, r: 1.3 }); return s; });
      const back = s => { s.off = false; s.pad.g.visible = true; s.armed = true; }; api.pad(-10, 4, '↩️', () => { if (bag.length) { back(bag.pop()); undo(); } }, { color: '#ffb98a' });
      return { reset: () => bag.splice(0).forEach(back), use: n => { S2.filter(s => !s.off).slice(0, n).forEach(s => { s.off = true; s.pad.g.visible = false; bag.push(s); }); } };
    };
    const fillQ = async (L, a) => {
      const live = lv === 1, b = L.reduce((x, y) => x + y) - a; let n = 0, fl = null; const put = (k, f) => { n = k; S.set(1, [{ k: 'do', n: a }, { k: 'xanh', n, hoi: 1 }], f); };
      S.set(0, GR(L)); put(0); S.hold(!live);
      await m.make({ key: `them-${L.join('-')}-${a}`, label: `Thêm kẹo: ${L.join('+')} = ${a} + ?`, skill: L.length > 1 ? 'toan.cong' : 'so.tach', shot: SHOT,
        build: api => { fl = floor(api, Array(Math.min(10, b + 3)).fill('xanh'), (_, f) => put(n + 1, f), () => put(n - 1)); },
        check: () => n === b || (n < b ? 'less' : 'more'), reset: () => { fl.reset(); put(0); S.hold(!live); }, wrong: () => put(b > 1 ? b - 1 : b + 1),
        solve: async fast => { fl.reset(); put(0); for (let i = 1; i <= b; i++) { fl.use(1); put(i); if (!fast) { G.sfx('pop'); await m.nap(420); } } if (!fast) await say(fact(a, b)); },
        ask: () => say([...side(L, 0), ...side([a], 1), P.add]), explain: async () => { S.hold(false); await talk(); if (L.length > 1) await say(a < L[0] ? P.down : P.up); }, brief: async () => { S.hold(false); await talk(); },
        after: async () => { S.hold(false); await m.nap(800); await say([...fact(a, b), P.even]); } });
    };
    // bên phải nhiều hơn: bớt kẹo ở đĩa phải cho hai bên bằng nhau
    const takeQ = async ([a, b]) => {
      let n = a; const put = k => { n = Math.max(0, Math.min(a, k)); S.set(1, GR([n])); }; S.set(0, GR([a - b])); put(a); S.hold(true);
      await m.make({ key: `bot-${a}-${b}`, label: `${a} bớt mấy còn ${a - b}`, skill: 'toan.tru', shot: SHOT, build: api => { for (const x of [-5.4, 0]) api.pad(x, .5, '➖', () => put(n - 1), { color: '#cdb4ff' }); api.pad(5.4, .5, '➕', () => put(n + 1), { color: '#ffd97a' }); },
        check: () => n === a - b || (n < a - b ? 'less' : 'more'), reset: () => { put(a); S.hold(true); }, wrong: () => put(a - b + 1), solve: async fast => { put(a); while (n > a - b) { put(n - 1); if (!fast) { G.sfx('pop'); await m.nap(500); } } },
        ask: () => say([...side([a - b], 0), ...side([a], 1), P.bot]), explain: async () => { S.hold(false); await talk(); }, brief: async () => { S.hold(false); await talk(); }, after: async () => { S.hold(false); await m.nap(800); await say([minus(a, b), is(a - b), P.even]); } });
    };
    // đĩa kẹo nào làm cân thăng bằng
    const sortQ = async () => {
      const k = pick([1, 2]), its = [...some(GOOD, k), ...some(OFF, 3 - k)]; S.hold(false); S.set(0, GR([10])); S.set(1, []);
      const two = (a, b) => pp => pp.at(0, .6, 0, 0, p => { p.soft(0, 0, 0, 4, .25, 1.4, '#ffd23f', { b: .1 }); [[a, -1, 'do'], [b, 1, 'xanh']].forEach(([n, s, c]) => { for (let i = 0; i < n; i++) p.at(s * .98 + (i % 3 - 1) * .6, .22 + Math.floor(i / 3) * .5, 0, 0, KIND[c], .78); }); });
      await m.sort({ key: 'xep-10', label: 'Đĩa nào bằng 10', skill: 'so.tach', gap: 18.5, shot: WS({ dist: 23 }), bins: [{ id: 1, html: num('Thăng bằng', 34), build: miniScale(0), y: 4.3 }, { id: 0, html: num('Nghiêng', 34), build: miniScale(1), y: 4.3 }], items: its.map(([a, b]) => ({ a, b, bin: +(a + b === 10), html: `<span style="font-size:46px"><b style="color:#d92e48">${a}</b> + <b style="color:#1c6fc0">${b}</b></span>`, build: two(a, b) })),
        ask: () => say([P.left, N[10], P.sort]), show: it => say(plus(it.a, it.b)), explain: async it => { await say(P.see); S.set(1, GR([it.a, it.b]), from()); await talk(false); await say(fact(it.a, it.b)); S.set(1, []); }, brief: it => say(fact(it.a, it.b)),
        placed: async it => { m.carry(null); S.set(1, GR([it.a, it.b]), from()); G.sfx('pop'); await m.nap(1700); S.set(1, []); }, after: P.ways });
    };
    // tự xếp mười theo cách khác
    const ownQ = async L => {
      let r = 0, b = 0, fl = null, hist = []; const put = (x, y, f) => { r = x; b = y; S.set(1, [{ k: 'do', n: r, hoi: 1 }, { k: 'xanh', n: b, hoi: 1 }], f); }; S.set(0, GR(L)); put(0, 0); S.hold(true);
      await m.make({ key: `tach-10-khac-${L.join('-')}`, label: `Tách 10 khác cách ${L.join(' + ')}`, skill: 'so.tach', shot: SHOT,
        build: api => { fl = floor(api, [...Array(8).fill('do'), ...Array(7).fill('xanh')], (k, f) => { hist.push(k); put(r + (k === 'do'), b + (k !== 'do'), f); }, () => { const k = hist.pop(); put(r - (k === 'do'), b - (k !== 'do')); }); },
        check: () => (r + b !== 10 ? 'tilt' : !r || !b ? 'zeroC' : r === L[0] ? 'same' : true), reset: () => { fl.reset(); hist = []; put(0, 0); S.hold(true); }, wrong: () => put(L[0], L[1] - 1),
        solve: async fast => { const x = L[0] - 1; fl.reset(); for (let i = 1; i <= 10; i++) { put(Math.min(i, x), Math.max(0, i - x)); if (!fast) { G.sfx('pop'); await m.nap(300); } } if (!fast) await say(fact(r, b)); },
        ask: () => say([P.leftX, ...fact(...L), P.own]), explain: async e => { S.hold(false); if (e === 'tilt') await talk(); else { await m.nap(700); await say(P[e]); } }, after: async () => { S.hold(false); await m.nap(800); await say([...fact(r, b), P.ways]); } });
    };
    await scene({ x: sx, z: sz, dist: 17 }, async () => { S.extra[0] = 2; await m.nap(900); S.extra[0] = 0; S.extra[1] = 2; await m.nap(700); }); S.extra[1] = 0;
    if (lv === 1) await fillQ(...(q => [[q[0]], q[1]])(pick(FILL1)));
    else if (lv === 2) { if (Math.random() < .5) await takeQ(pick(TAKE)); else { const [t, a] = pick([...TEN.map(q => [10, q[0]]), ...GAP]); await fillQ([t], a); } await sortQ(); }
    else { const e = pick(EQM); await fillQ(e.slice(0, 2), e[2]); await ownQ(pick(OWN)); }

    // ---------- bất ngờ: hết kẹo rồi mà cân vẫn nghiêng, vì có Thỏ trốn trong mũ
    S.clear(); S.hold(false); const hp = new C.Paint(); hat(hp, 1.05); const hm = hp.mesh(); hm.position.y = .72; S.pan[1].add(hm); S.extra[1] = 3;
    await scene({ x: sx + 1.5, z: sz, dist: 15.5 }, () => say(O.la)); await m.go({ x: sx + 5.4, z: sz + 4.4 }, { say: O.mu, icon: '🎩', r: 2 }); const rx = B.x + 11.3, rz = B.z + 3.2; let tho = null;
    await scene({ x: sx + 5, z: sz + 1, dist: 13, y: 3 }, async () => {
      pl.yaw = PI; await m.tween(1100, u => { hm.rotation.z = Math.sin(u * 40) * .16; hm.position.y = .72 + Math.abs(Math.sin(u * 20)) * .3; }); hm.removeFromParent(); const a = S.seat(1); tho = guest(RAB, a.x, a.z); tho.g.position.y = a.y; tho.y0 = a.y; S.extra[1] = 0; G.sfx('star'); await tho.move(rx, 0, rz, 900, 3.4); tho.anim = 'talk'; await say(hiTho(m.h), '🐰'); tho.anim = 'idle';
    });

    // ==================== HỒI 2: SỐ KHÔNG
    const um = async () => { tho.anim = 'cheer'; G.sfx('star'); await m.nap(350); tho.anim = 'idle'; }, f0 = pick(FR);
    if (lv === 1) {
      const a = pick([3, 4]); let n = a; const show = () => S.set(0, [{ k: f0, n }]); show();
      await m.make({ key: `vay-${a}`, label: `Bớt dần từ ${a} tới 0`, skill: 'so.khong', shot: SHOT, build: api => { [-5.4, 0, 5.4].forEach(x => api.pad(x, .5, '🪄', async () => { if (n) { n--; show(); await um(); } }, { color: '#cdb4ff' })); },
        check: () => n === 0 || 'con', reset: () => { n = a; show(); }, wrong: () => { n = 1; show(); }, solve: async fast => { while (n) { n--; show(); if (!fast) { await um(); await m.nap(400); } } }, ask: [P.wave, P.till], explain: [P.still, P.till], brief: P.still, after: [P.gone, P.even] });
      S.clear(); let k = 0; const fs = G.shuffle([...FR]), x = pick([1, 2]);
      await m.sort({ key: `xep-${x}`, label: 'Xếp đĩa về số 0, 1, 2', skill: 'so.khong', gap: 6.4, shot: WS({ z: -1.4, dist: 21 }), bins: [0, 1, 2].map(n => ({ id: n, html: num(n, 78) })), items: [0, 1, 2, 0].map((n, i) => ({ n, bin: n, build: p => p.at(0, .6, 0, 0, plate(n, fs[i % 3], 1.15)) })), ask: P.plates, explain: it => dish(it.n), brief: it => dish(it.n),
        placed: async it => { m.carry(null); const t = m.prop(plate(0, f0, 1.15), pl.x, 2.4, pl.z, { shadow: false }), h = k++; if (it.n) { tho.anim = 'cheer'; } await t.move(B.x - 9.6, h * .24, B.z + 3.4, 650, 2); tho.anim = 'idle'; }, after: P.zero });
    } else if (lv === 2) {
      const a = pick(A), gone = new Set(), R = []; const hx = 7.4, hz = -2, hh = m.prop(p => hat(p, 1.35), B.x + hx, 0, B.z + 8 + hz); const lb = m.label(`<div class="CT-c item">${num(`${a} − ? = 0`, 50)}</div>`, { x: B.x - 8, y: 2.4, z: B.z + 6.4 }, { far: 300, ref: 22, max: 1 });
      const big = m.prop(p => { p.cyl(0, 0, 0, 4.7, .12, '#dfe9f5', { seg: 36 }); p.cyl(0, .04, 0, 4.4, .12, '#ffffff', { seg: 36 }); p.disc(0, 0, 3.3, '#d5ebff', .2, { seg: 32 }); }, B.x, 0, B.z + 6.2, { shadow: false });
      const take = (s, fly) => { s.off = true; gone.add(s); const g = s.pad.g; if (fly) s.pad.move(B.x + hx, .8, B.z + 8 + hz, 520, 2.6).then(() => { g.visible = !gone.has(s); G.sfx('pop'); }).catch(() => { }); else g.visible = false; }, back = () => { for (const s of gone) { s.off = false; s.pad.g.visible = true; s.pad.y0 = .28; s.pad.g.position.y = .28; s.to(s.hx, s.hz); s.armed = true; } gone.clear(); };
      await m.make({ key: `cat-${a}`, label: `${a} − mấy = 0`, skill: 'so.khong', shot: { ...SHOT, z: -1, dist: 21, pitch: .6 }, build: api => { for (let i = 0; i < a; i++) { const t = i / a * 2 * PI + .4, s = api.pad(Math.sin(t) * 2.7, -1.8 + Math.cos(t) * 2.3, '', () => take(s, true), { build: p => p.at(0, .14, 0, 0, KIND[f0], 1.9), pad: false, r: 1.35 }); s.hx = s.x; s.hz = s.z; R.push(s); } },
        check: () => gone.size === a || 'con', reset: back, wrong: () => { back(); R.slice(1).forEach(s => take(s)); }, solve: async fast => { for (const s of R) if (!gone.has(s)) { take(s, !fast); if (!fast) await m.nap(500); } }, ask: [P.zeroLeft, P.take], explain: [P.still, P.zero], brief: P.still, after: async () => { lb.el.firstChild.innerHTML = num(`${a} − ${a} = 0`, 50); await say([allA(a), P.allWhy]); } });
      R.forEach(s => s.pad.remove()); lb.remove(); big.remove(); hh.remove();
      // tia số to trên sân: con đưa bạn số 0 về đúng chỗ
      const mid = pick([2, 3, 4]), X = i => (i - 3) * 2.75, z0 = B.z + 6; let at = -1; const them = [], COL = ['#ff8fb0', '#ffb347', '#ffd23f', '#8fdc6a', '#6cc4f5', '#9d8bf0', '#e58be8'], hold = i => i === 0 || i === mid || i === 6;
      const road = m.prop(p => { p.box(0, 0, 0, 20.4, .16, .5, INK); for (let i = 0; i < 7; i++) { if (hold(i)) continue; p.soft(X(i), 0, 0, 2, .5, 1.9, COL[i], { b: .15 }); p.sign(X(i), .62, .1, String(i), { w: 1.5, h: 1.5, bg: '#fffaf0', fg: INK, frame: COL[i] }); } }, B.x, 0, z0, { shadow: false });
      const home = [B.x, B.z + 10.2], Z = m.prop(zeroMan, ...[home].flatMap(([x, z]) => [x - 4.6, 0, z])), go = async (i, ms) => { at = i; await (i < 0 ? Z.move(home[0] - 4.6, 0, home[1], ms, 1) : Z.move(B.x + X(i), .3, z0 - .1, ms, 2)); };
      await m.make({ key: `tia-${mid}`, label: 'Chỗ của số 0 trên tia số', skill: 'so.tia', shot: { ...SHOT, z: -1.2, dist: 22 }, build: api => { [0, mid, 6].forEach(i => api.pad(X(i), -2, '?', () => go(i, 500), { color: COL[i], y: 2.3 })); }, check: () => at === 0 || at, reset: () => { go(-1, 300).catch(() => { }); }, wrong: () => { go(mid, 60).catch(() => { }); }, solve: fast => go(0, fast ? 60 : 900),
        ask: P.line, explain: r => [r < 0 ? P.line : spotOf(r), P.before], after: async () => { [mid, 6].forEach(i => { them.push(m.prop(p => p.sign(0, .62, 0, String(i), { w: 1.5, h: 1.5, bg: '#fffaf0', fg: INK, frame: COL[i] }), B.x + X(i), 0, z0, { shadow: false })); }); await say([P.before, P.lineWhy]); } }); [road, Z, ...them].forEach(o => o.remove());
    } else {
      const v = pick([1, 2, 5, 8]);
      await m.order({ key: `thutu-${v}`, label: `Xếp 0, ${v}, 10`, skill: 'so.khong', shot: WS({ z: -1.4, dist: 21 }), items: [0, v, 10].map((n, pos) => ({ n, pos, html: num(n, 76), y: 3.5, build: p => p.at(0, 0, -1.9, 0, q => { plate(0, f0, 1.3)(q); for (let i = 0; i < n; i++) q.at((i % 4 - (Math.min(4, n) - 1) / 2) * .62, .2 + Math.floor(i / 4) * .52, 0, 0, KIND[f0], .8); }) })), ask: P.order, explain: (o, p) => (p ? P.big : P.least), placed: undefined, after: [P.alone, P.ten] });
      const a = pick(A), s0 = pick([2, 3]), f1 = pick(FR.filter(f => f !== f0)); let n = s0; const show = () => S.set(1, [{ k: f0, n: a }, { k: f1, n, hoi: 0 }]); S.set(0, [{ k: f0, n: a }]); show(); S.hold(true);
      await m.make({ key: `van-${a}`, label: `${a} + mấy = ${a}`, skill: 'so.khong', shot: SHOT, build: api => { for (const x of [-6, 6]) api.pad(x, .5, '➖', () => { if (n) { n--; show(); } }, { color: '#cdb4ff' }); api.pad(0, .5, '➕', () => { if (n < 5) { n++; show(); } }, { color: '#ffd97a' }); },
        check: () => n === 0 || 'du', reset: () => { n = s0; show(); S.hold(true); }, wrong: () => { n = 1; show(); }, solve: async fast => { while (n) { n--; show(); if (!fast) { G.sfx('pop'); await m.nap(550); } } }, ask: [keepQ(a), P.fix], explain: async () => { S.hold(false); await m.nap(800); await say(O.them); }, brief: addA(a), after: async () => { S.hold(false); await m.nap(700); await say([addA(a), P.addWhy]); } });
    }

    // ---------- trái cây hoá thành kẹo dẻo, một bạn rơi trúng đầu chú Gấu
    S.clear(); const row = []; let top = null, up = null;
    await scene({ x: B.x - 1, z: B.z + 4.5, dist: 19, y: 2.6, pitch: .38 }, async () => {
      if (giver) { giver.to = null; giver.x = B.x - 8.4; giver.z = B.z + 5.2; giver.yaw = .5; } await m.walk(B.x + 5.4, B.z + 7); tho.anim = 'cheer'; const ks = kinds(5), t = say(O.hoa, '🐰'); t.catch(() => { });
      await Promise.all(ks.map(async (k, i) => { const x = B.x - 4.6 + i * 1.9, z = B.z + 4 + (i % 2) * 1.4, r = m.prop(friend(k), x, 10, z, { s: 1.05 }); row.push(r); await m.nap(i * 160); await r.move(x, 0, z, 620); G.sfx('pop'); await r.move(x, 0, z, 380, 1.1); })); await t; tho.anim = 'idle';
      top = m.prop(friend('ech'), B.x - 8.4, 11, B.z + 5.2, { shadow: false }); await top.move(B.x - 8.4, 3.35, B.z + 5.2, 650); G.sfx('star'); up = TIK(t => { if (giver) top.g.position.set(giver.x, 3.5 + Math.abs(Math.sin(t * 5)) * .12, giver.z); top.g.rotation.z = Math.sin(t * 6) * .16; }); await say(O.dau);
    });
    // các bạn nối đuôi theo con ra Công Viên
    const path = []; const tail = TIK(t => { const e = path[path.length - 1]; if (!e || Math.hypot(e.x - pl.x, e.z - pl.z) > .3) path.push({ x: pl.x, z: pl.z }); if (path.length > 80) path.shift(); row.forEach((r, i) => { const q = path[path.length - 1 - (i + 1) * 6 - 5] || r, d = Math.hypot(q.x - r.x, q.z - r.z), k = d > 25 ? 1 : .14; if (d > .1) r.g.rotation.y = Math.atan2(q.x - r.x, q.z - r.z); r.x += (q.x - r.x) * k; r.z += (q.z - r.z) * k; r.g.position.set(r.x, .14 + Math.abs(Math.sin(t * 7 + i)) * (d > .4 ? .6 : .08), r.z); }); });
    await m.go('park', { say: O.di, icon: '🕺' }); tail(); row.forEach(r => r.remove()); S.off(); tho.x = K.x + 11.9; tho.z = K.z + 5; tho.g.position.set(tho.x, .14, tho.z);

    // ==================== HỒI 3: VŨ HỘI CÓ ĐÔI (chẵn, lẻ)
    const kx = K.x, kz = K.z + 8, VU = { x: 0, z: -2.4, y: 2.2, dist: 23, pitch: .5 };
    m.prop(p => { for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) p.slab((i - 4) * 1.6, -5.9 + (j - 1.5) * 1.4, 1.6, 1.4, (i + j) % 2 ? '#ffd0e4' : '#fff6e6', .12); }, kx, 0, kz, { shadow: false });
    m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 9.5, 0, 0, .15, 6.4, '#fffaf0', { seg: 8 }); for (let i = 0; i < 17; i++) { const u = i / 16 * 2 - 1; p.ball(u * 9.4, 6.2 - (1 - u * u) * 1.2, 0, .27, ['#ff5f7f', '#ffd23f', '#66cc4e', '#58b6ff'][i % 4], { seg: 7 }); } }, kx, 0, kz - 8.6, { shadow: false });
    const at = (x, z) => [kx + x, kz + z], mk = (k, x, z, s = 1) => m.prop(friend(k), kx + x, 0, kz + z, { s }), hearts = [];
    const clearH = () => hearts.splice(0).forEach(h => h.remove()), spots = n => { const c = Math.ceil(n / 2); return range(0, n - 1).map(i => [((i >> 1) - (c - 1) / 2) * 2.75 + (i === n - 1 && !even(n) ? 0 : i % 2 ? .52 : -.52), -5.6]); };
    // ghép cả đám thành từng đôi trên sàn nhảy; ai dư thì đứng một mình
    const lineUp = async (l, slow) => { clearH(); const sp = spots(l.length); for (let i = 0; i < l.length; i += 2) { const go = [i, i + 1].filter(j => l[j]).map(j => l[j].move(...((q) => [q[0], 0, q[1]])(at(...sp[j])), slow ? 520 : 380, .8)); if (slow) { await Promise.all(go); G.sfx('pop'); } else if (i + 2 >= l.length) await Promise.all(go); if (l[i + 1]) hearts.push(m.prop(heart, kx + (sp[i][0] + sp[i + 1][0]) / 2, 2.05, kz + sp[i][1], { shadow: false })); } };
    const signs = ok => [true, false].map(e => ({ ok: e === ok, e, html: sgn(e), build: gate(e), y: 5.3, color: e ? '#b7ec9c' : '#ffb98a' }));
    const parQ = async (n, l, done) => {
      await m.choose({ key: 'chanle-' + n, label: `${n} là chẵn hay lẻ`, skill: 'so.chanle', at: 'park', gap: 16.4, shot: { ...VU, x: kx, z: kz + VU.z, yaw: 0 }, options: signs(even(n)), ask: done ? [P.par, P.sign] : P.par, explain: async () => { if (!done) { await say(P.try2); await lineUp(l, true); } await say([even(n) ? P.none : P.lone, P.sign]); }, brief: even(n) ? P.none : P.lone, after: async () => { if (!done) await lineUp(l); await say([parity(n), know(n)]); } });
    };
    let crowd = [];
    if (lv === 1) {
      const n = pick([5, 6, 7, 8]), ks = kinds(n), D = []; let sel = null, pr = [], sp = spots(n);
      const free = () => D.filter(s => !pr.flat().includes(s)), fol = TIK(t => { if (!sel) return; const p = sel.pad, tx = pl.x - Math.sin(pl.yaw) * 1.5, tz = pl.z - Math.cos(pl.yaw) * 1.5; p.x += (tx - p.x) * .2; p.z += (tz - p.z) * .2; p.g.position.set(p.x, .14 + Math.abs(Math.sin(t * 8)) * .5, p.z); });
      const join = async (a, b, ms) => { const i = pr.length * 2; pr.push([a, b]); a.off = b.off = true; sel = null; await Promise.all([a, b].map((s, j) => s.pad.move(...(q => [q[0], 0, q[1]])(at(...sp[i + j])), ms, .9))); hearts.push(m.prop(heart, kx + (sp[i][0] + sp[i + 1][0]) / 2, 2.05, kz + sp[i][1], { shadow: false })); G.sfx('star'); };
      const reset = () => { sel = null; pr = []; clearH(); D.forEach(s => { s.off = false; s.pad.y0 = .14; s.pad.g.position.y = .14; s.to(s.hx, s.hz); s.armed = true; }); };
      await m.make({ key: 'ghep-' + n, label: `Ghép đôi ${n} bạn`, skill: 'so.chanle', at: 'park', shot: VU,
        build: api => { const c = some([[-8, -2.6], [-4.6, -1.2], [-1.2, -2.4], [2.4, -1.4], [5.8, -2.6], [8.6, -.8], [-7, 1.2], [-3.2, 1.8], [3.4, 1.9], [6.6, 1.6]], n); ks.forEach((k, i) => { const s = api.pad(c[i][0], c[i][1], '', async () => { if (!sel) { sel = s; s.off = true; G.sfx('pop'); } else await join(sel, s, 420); }, { build: p => friend(k)(p), pad: false, r: 1.3 }); s.hx = s.x; s.hz = s.z; D.push(s); }); },
        check: () => free().length < 2 || 'more', reset, wrong: () => { reset(); join(D[0], D[1], 60).catch(() => { }); }, solve: async fast => { reset(); for (let l; (l = free()).length > 1;) await join(l[0], l[1], fast ? 60 : 600); }, ask: P.pair, explain: P.stillTwo, brief: P.stillTwo, after: async () => { for (const s of free()) { s.off = true; await s.pad.move(...(q => [q[0], 0, q[1]])(at(...sp[n - 1])), 500, .8); } } }); fol();
      crowd = [...pr.flat(), ...free()].map(s => s.pad); await parQ(n, crowd, true);
    } else if (lv === 2) {
      const t = pick([8, 10, 12, 14]), cp = []; let k = 0; const pos = i => [((i % 4) - 1.5) * 2.9, i < 4 ? -7 : -4.6], ks = kinds(16);
      const card = m.label(`<div class="CT-c item">${num('💌 ' + t, 58)}</div>`, { x: kx, y: 5, z: kz - 8 }, { far: 300, ref: 26, max: 1 });
      const set = async (v, ms) => { while (k > v) { const c = cp.pop(); k--; c.forEach(r => r.remove()); } const w = []; while (k < v) { const i = k++, [x, z] = pos(i), c = [-1, 1].map(s => mk(ks[i * 2 + (s > 0)], 12 + s * .5, z)); cp.push(c); w.push(...c.map((r, j) => r.move(kx + x + (j ? .5 : -.5), 0, kz + z, ms, 1))); } await Promise.all(w); };
      await m.make({ key: 'moi-' + t, label: `Mời từng đôi cho đủ ${t} bạn`, skill: 'so.chanle', at: 'park', shot: { ...VU, z: -2.8 }, build: api => { for (const x of [-6, 1.4]) api.pad(x, 1, pairIcon('+'), () => set(Math.min(8, k + 1), 480), { color: '#b7ec9c', y: 1.7 }); api.pad(6.6, .6, pairIcon('−'), () => set(Math.max(0, k - 1), 300), { color: '#ffb98a', y: 1.7 }); },
        check: () => k * 2 === t || (k * 2 < t ? 'few' : 'many'), reset: () => { set(0, 60).catch(() => { }); }, wrong: () => { set(t / 2 - 1, 60).catch(() => { }); }, solve: async fast => { await set(0, 60); for (let i = 1; i <= t / 2; i++) { await set(i, fast ? 60 : 420); if (!fast) await say(N[2 * i]); } },
        ask: () => say([P.need, N[t], P.guests]), explain: async r => { await say(P.byTwo); for (let i = 0; i < cp.length; i++) { cp[i].forEach(q => q.move(q.x, 0, q.z, 400, 1).catch(() => { })); await say(N[2 * i + 2]); } await say([P.need2, N[t], P[r]]); }, brief: r => P[r], after: () => say([sumOf(t / 2, t / 2), parity(t)]) });
      card.remove(); cp.flat().forEach(r => r.remove()); const n = pick([5, 7, 7, 9, 9, 6, 8, 10].filter(x => x !== t)), kn = kinds(n), c = Math.ceil(n / 2); crowd = kn.map((q, i) => mk(q, ((i % c) - (c - 1) / 2) * 2.1 + (i < c ? 0 : .9) + jit(.4), i < c ? -6.8 + jit(.4) : -4.6 + jit(.4))); await parQ(n, crowd, false);
    } else {
      const RUG = ['#ffb3cf', '#a9dcff', '#ffe08a'], team = (n, x, c, z = -5.4) => { const w = Math.ceil(n / 2), rug = m.prop(p => { p.soft(0, 0, 0, 6, .16, 3.8, RUG[c], { b: .06 }); }, kx + x, 0, kz + z, { shadow: false }), l = kinds(n).map((k, i) => mk(k, x + ((i >> 1) - (w - 1) / 2) * 1.4, z + (i % 2 ? .95 : -.75), .84)); return { n, x, l, rug, kill() { rug.remove(); l.forEach(r => r.remove()); } }; }, kd = (a, b) => (even(a) && even(b) ? 'ee' : even(a + b) ? 'oo' : 'eo');
      const [a, b] = pick(JOIN), k = kd(a, b), T = [team(a, -3.3, 0), team(b, 3.3, 1)], tl = T.map((t, i) => m.label(`<div class="CT-c item">${num(t.n, 50)}</div>`, { x: kx + t.x, y: 2.6, z: kz - 6.6 }, { far: 300, ref: 24, max: 1 })), du = T.filter(t => !even(t.n)).map(t => t.l[t.n - 1]);
      let gop = false; const merge = async () => { if (!gop) { gop = true; await Promise.all(du.map((r, i) => r.move(kx + (du.length > 1 ? (i ? .5 : -.5) : 0), 0, kz - 2.3, 700, 1.2))); if (du.length > 1) hearts.push(m.prop(heart, kx, 1.9, kz - 2.3, { shadow: false })); } await say(P[k + 'A']); };
      await m.choose({ key: `nhap-${a}-${b}`, label: `${a} + ${b} là chẵn hay lẻ`, skill: 'so.chanle', at: 'park', gap: 17, shot: { ...VU, x: kx, z: kz + VU.z, yaw: 0 }, options: signs(even(a + b)), ask: P.join, explain: async () => { du.forEach(r => r.move(r.x, 0, r.z, 600, 1.2).catch(() => { })); await say([P[k], P[k + 'Q']]); }, brief: merge, after: async () => { await merge(); await say(parity(a + b)); } });
      clearH(); tl.forEach(l => l.remove()); T.forEach(t => t.kill());
      const ns = pick(PICK), Q = G.shuffle([...ns]).map((n, i) => team(n, (i - 1) * 7, i)); let sel = [], pads = []; const set = l => { sel = l; pads.forEach((s, i) => { const on = sel.includes(i); s.cls('ok', on); }); Q.forEach((t, i) => { t.on = sel.includes(i); }); };
      const nhay = TIK(t => Q.forEach(q => q.l.forEach((r, i) => { r.g.position.y = r.y0 + (q.on ? Math.abs(Math.sin(t * 7 + i)) * .5 : 0); }))); const e2 = [0, 1, 2].filter(i => even(Q[i].n)), o2 = [0, 1, 2].filter(i => !even(Q[i].n)), good = e2.length === 2 ? e2 : o2;
      await m.make({ key: 'chonnhom-' + ns.join('-'), label: `Chọn hai nhóm gộp lại thành số chẵn (${ns.join(', ')})`, skill: 'so.chanle', at: 'park', shot: { ...VU, z: -2 }, build: api => { pads = Q.map((q, i) => api.pad(q.x, .7, num(q.n, 64), () => set(sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i].slice(-2)), { color: RUG[i], y: 1.4 })); },
        check: () => (sel.length === 2 && even(Q[sel[0]].n + Q[sel[1]].n)) || 'eo', reset: () => set([]), wrong: () => set([e2[0], o2[0]]), solve: async fast => { set([]); for (const i of good) { set([...sel, i]); if (!fast) { G.sfx('pop'); await m.nap(500); } } },
        ask: P.pickQ, explain: () => (sel.length === 2 ? [P.eo, P.eoA] : P.pickQ), brief: () => (sel.length === 2 ? P.eoA : P.pickQ), after: () => { const [x, y] = sel.map(i => Q[i].n); return say([P[kd(x, y) + 'A'], parity(x + y)]); } }); nhay(); Q.forEach(t => t.kill());
    }

    // ==================== KẾT: còn một bạn trên đầu chú Gấu, chiếc cân nhảy tới làm bạn nhảy
    crowd.forEach(r => r.remove()); clearH(); const cp = [[-8.6, -.6], [-5.4, 1], [5.4, 1], [8.6, -.6]].map(([x, z], i) => { const ks = kinds(2); return [-.52, .52].map(d => mk(ks[+(d > 0)], x + d, z)).concat(m.prop(heart, kx + x, 2.05, kz + z, { shadow: false })); });
    TIK(t => cp.forEach((c, i) => c.forEach((r, j) => { if (j < 2) r.g.rotation.z = Math.sin(t * 5 + i) * .22; r.g.position.y = r.y0 + Math.abs(Math.sin(t * 5 + i)) * .35; })));
    m.freeze(true); m.shot({ x: kx, z: kz - 2.4, y: 2.8, yaw: 0, dist: 21, pitch: .36 }); if (giver) { giver.to = null; giver.x = kx - 9; giver.z = kz + 4; } tho.anim = 'cheer'; const mv = m.walk(kx + .2, kz + 2.8); mv.catch(() => { });
    if (giver) await m.npcTo('nicecream', kx - 3, kz - .4, 6); if (giver) giver.yaw = 0; await mv; await say(O.khoan); if (up) up(); top.x = giver ? giver.x : kx; top.z = giver ? giver.z : kz; top.y0 = 3.4; top.g.rotation.z = 0; await top.move(kx + 2.7, 0, kz - .9, 600, 1);
    S = makeScale(m, kx + 24, kz - 6, 1.12); S.quiet = true; const t1 = say(O.can, '⚖️'); t1.catch(() => { }); await S.hop(kx, kz - 5.6, 5); await t1; if (giver) { giver.yaw = .2; giver.anim = 'cheer'; }
    // con và bạn kẹo mỗi bên một đĩa, hai bên bằng nhau
    const a1 = S.seat(1); await top.move(a1.x, a1.y - .14, a1.z, 700, 2); S.extra[1] = 1; await m.nap(500); let u0 = C.now; const fx = pl.x, fz = pl.z; TIK(t => { const b = S.seat(1); top.g.position.set(b.x, b.y, b.z); const s = S.seat(0), u = Math.min(1, (t - u0) / .8), r = C.hero.a && C.hero.a.root; if (r) { r.position.set(fx + (s.x - fx) * u, .14 + (s.y - .14) * u + Math.sin(u * PI) * 2.4, fz + (s.z - fz) * u); r.rotation.set(0, 0, 0); } });
    m.jump(); await m.nap(850); S.extra[0] = 1; G.sfx('win'); await m.nap(500); await say(P.even); S.rock = true; pl.anim = 'cheer'; C.pal.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .35);
    const col = ['#ff5f7f', '#ffd23f', '#66cc4e', '#58b6ff', '#b48cff']; range(0, 23).forEach(i => { const x = kx - 10 + (i * 37 % 200) / 10, z = kz - 7 + (i * 53 % 80) / 10; m.prop(candy(col[i % 5], '#ffffff'), x, 11 + i % 4, z, { shadow: false }).move(x, 0, z, 1500 + i * 70).catch(() => { }); }); await m.nap(1800);
  }

  // ---------- mọi câu có thể đọc
  const lines = h => {
    const o = new Set([...Object.values(P), ...Object.values(O), hiTho(h)]), add = l => l.forEach(x => o.add(x)), two = (a, b) => add([plus(a, b), ...fact(a, b)]);
    for (const [t, a] of [...FILL1, ...GAP, ...TEN.map(q => [10, q[0]])]) two(a, t - a); for (const q of [...GOOD, ...OFF]) two(...q); for (const [a, b, c, d] of EQM) { two(a, b); two(c, d); } for (const a of range(1, 9)) two(a, 10 - a); for (const [a, b] of TAKE) add([minus(a, b), is(a - b)]);
    add(range(1, 20).map(n => N[n])); add([0, 1, 2].map(dish)); add([2, 3, 4, 6].map(spotOf)); for (const a of A) add([addA(a), allA(a), keepQ(a)]); add(range(4, 16).map(parity)); add([4, 5, 6, 7].map(n => sumOf(n, n))); return [...o];
  };

  C.mission({ id: 'g_tachso', thay: ['q_cankeo', 'q_chanle', 'q_sokhong'], kid: 'bum', area: 'so', skill: 'so.tach', title: 'Chiếc cân biết cười', icon: '⚖️', giver: 'nicecream', levels: 3, total: [5, 6, 6], story, end: P.end, steps, lines });
})();


// Nhiệm vụ "Taxi Ốc Sên": giao quà cho cả nhà, nạp sao cho taxi, lái theo lời chỉ đường tiếng Anh, tìm nhà Cánh Cụt, rồi phát hiện… tới sớm hẳn một ngày!
// Thay bốn trò cũ: Taxi Thành Phố Tí Hon (chỉ đường), Ốc Sên Giao Quà (with, for), Phi Thuyền Đếm Số (số tới 20, thứ tự), Sổ Tuần Của Cánh Cụt (ngày trong tuần)
(function () {
  const C = G.CITY, EN = C.EN, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle([...l]).slice(0, n), one = l => l[Math.floor(Math.random() * l.length)];
  Object.assign(G.learn.SKILLS, { 'en.chiduong': 'Nơi chốn, chỉ đường (tiếng Anh)', 'en.voicho': 'Cùng với, dành cho (tiếng Anh)', 'en.so': 'Số đếm, số thứ tự (tiếng Anh)' });

  // ---------- kho câu của bốn trò cũ, giữ nguyên văn
  const W = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  const ORD = ['first', 'second', 'third', 'fourth'], D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], AB = D.map(d => d.slice(0, 3)), COL = ['#ff9d94', '#ffc06b', '#ffe566', '#a5e07f', '#7fd4ff', '#b3b8ff', '#efb0ff'];
  const CM = { s: ['Go straight.', 'Nghĩa là đi thẳng.', '#58c43a', 0], l: ['Turn left.', 'Nghĩa là rẽ trái.', '#3f8fff', 3], r: ['Turn right.', 'Nghĩa là rẽ phải.', '#ff9f3f', 1] };
  const FAM = { mum: 'mẹ', dad: 'bố', grandma: 'bà', grandpa: 'ông', brother: 'em trai' }, FS = Object.keys(FAM), GS = ['cake', 'ball', 'book', 'hat', 'flower'], GO = ['park', 'zoo'], PETS = ['cat', 'dog', 'pig', 'fox', 'frog', 'rabbit'];
  const PLACE = { school: 'trường học', park: 'công viên', hospital: 'bệnh viện', zoo: 'sở thú', library: 'thư viện', farm: 'nông trại', shop: 'cửa hàng' }, MARK = { school: ['🏫', '#ffd23f', '#ff6b5e'], hospital: ['🏥', '#ffffff', '#ff7a8a'], shop: ['🛒', '#ffc9dd', '#8b6cf0'], library: ['📚', '#cfe6ff', '#4a78d8'], farm: ['🐄', '#e2604c', '#8a5a3b'], zoo: ['🦁', '#c9ecae', '#d98a3d'] };
  const TOOL = { key: ['a key', 'key'], spoon: ['a spoon', 'spoon'], scissors: ['scissors', 'scissors'], crayon: ['a crayon', 'crayon'], tooth: ['a toothbrush', 'tooth'] }, WORK = { door: ['I open the door', 'key'], teeth: ['I brush my teeth', 'tooth'], soup: ['I eat soup', 'spoon'] };
  const S = {
    give: (g, f) => EN(`This ${g} is for my ${f}.`), my: f => EN(`my ${f}`), isF: f => `Từ này là ${FAM[f]}.`, go: (p, f) => EN(`I go to the ${p} with my ${f}.`),
    w: n => EN(W[n]), mean: n => `Mười và ${N[n - 10]} là ${N[n]}.`, stars: n => EN(`${cap(W[n])} stars, please.`), there: n => EN(`There are ${W[n]} stars.`), isO: (a, i) => EN(`The ${a} is ${ORD[i]}.`),
    cmd: k => EN(CM[k][0]), take: n => EN(`Take me to the ${n}, please.`), work: t => EN(WORK[t][0]), use: t => EN(`${WORK[t][0]} with ${TOOL[WORK[t][1]][0]}.`), here: n => EN(`This is the ${n}.`), hereVi: n => `Đây là ${PLACE[n]}.`, itIs: (r, n) => EN(`It is ${r} the ${n}.`), day: d => EN(D[d]), today: d => EN(`Today is ${D[d]}.`), dayVi: d => `Từ này là ${['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'][d]}.`,
  };
  const O = {
    give: 'Con nghe, rồi giao quà đúng người nhé.', gave: 'Con giao cho', chose: 'Con chọn', for: 'Từ này là dành cho ai đó.', wP: 'Từ này là cùng với ai đó.', tool: 'Con chọn đồ để làm việc này nhé.', cant: 'Món này không làm được việc đó.',
    need: 'Số mình cần là', next: 'Số nào đến ngay sau số này?', step: 'Đếm tiếp thêm một nhé.', turn: 'Bây giờ mình cần',
    you: 'Con vừa chọn', hear: 'Khách nói là', rot: 'Xe quay rồi thì trái phải cũng quay theo.', nextTo: 'Nghĩa là ngay bên cạnh, cùng phía đường.', opp: 'Nghĩa là đối diện, ở bên kia đường.', isNext: 'Nhà con chọn ở ngay bên cạnh.', isOpp: 'Nhà con chọn ở bên kia đường.', isFar: 'Nhà con chọn ở xa hơn.',
    order: 'Con nghe các ngày, rồi xếp nhé.', from: 'Con xếp các ngày, bắt đầu từ ngày này.', this: 'Tấm này là', day: 'Ngày cần tìm là', stop: 'Nghĩa là dừng lại.', dem: 'Từ này là ban đêm.', sang: 'Từ này là buổi sáng.', wrap: 'Hết Chủ nhật lại tới thứ Hai.', tmr2: 'Ngày mai là ngày ngay sau hôm nay.', end: 'Khách nào cũng tới nơi rồi! Con lái taxi giỏi quá!',
  };
  const E = { thanks: EN('Thank you!'), for: EN('for'), with: EN('with'), ten: EN('ten'), stop: EN('Stop.'), where: EN('Where is the house?'), next: EN('next to'), opp: EN('opposite'), tmr: EN('tomorrow'), night: EN('at night'), morning: EN('in the morning') };
  // ---------- câu mới
  const T = {
    khach: 'Khách đầu tiên là Ốc Sên. Tiệc nào bạn ấy cũng tới trễ!', chao: 'Chào bác tài! Mình tặng quà cả nhà rồi mới đi nhé.', ai: 'Ai đi taxi cùng Ốc Sên? Con nghe thật kĩ nhé.',
    sao: 'Taxi này chạy bằng sao. Con nạp đúng số sao nhé.', sao3: 'Con nạp số sao đó cho taxi nhé.', less: 'Taxi còn thiếu sao.', more: 'Taxi bị thừa sao rồi.', xe: 'Taxi no sao rồi! Con lên xe nhé.',
    lai: 'Con nghe khách, rồi lái xe qua đúng cổng nhé.', nho: 'Con nhớ lệnh tiếp theo không?', cong: 'Ốc Sên bò chậm lắm. Con cõng bạn vào nhà Cánh Cụt nhé!',
    so: 'Con nghe số nhà, rồi tới đúng nhà nhé.', tim: 'Con nghe, rồi tìm nhà Cánh Cụt nhé.', go: 'Nhà Cánh Cụt đây rồi! Con tới gõ cửa nhé.',
    som: 'Oáp! Sao các bạn tới sớm thế? Ngày mai mới có tiệc mà!', som2: 'Hả? Lần đầu tiên trong đời mình tới sớm!', co: 'Gió thổi bay cờ ngày của mình rồi. Con giúp mình nhé.', mai: 'Tiệc là ngày mai. Con tới đúng cờ của ngày đó nhé.',
    sang: 'Trời sáng rồi! Hôm nay có tiệc!', hang: 'Con nghe, rồi mời các bạn vào theo thứ tự nhé.', taxi: 'Giờ mình là taxi Ốc Sên! Tránh ra nào, brừm brừm!',
  };
  const story = h => [`${h} ơi, taxi vàng cần một bác tài! Con lái giúp nhé!`, T.khach];

  // ---------- hình vẽ
  const wheelIn = p => (x, z, r = .5, c) => { p.cyl(x - .18, r, z, r, .36, '#39324f', { rz: -PI / 2, seg: 14 }); p.cyl(x + (x > 0 ? .1 : -.2), r, z, r * .5, .1, c || '#e8edf5', { rz: -PI / 2, seg: 8 }); };
  // ốc sên quay mặt về nam; who: self mum dad grandma grandpa brother; taxi: đeo biển và bánh xe
  const SH = { self: '#ff7f50', mum: '#ff6fa3', dad: '#3f8fff', grandma: '#a782ea', grandpa: '#5cb866', brother: '#ffb52e' };
  const snail = (p, who = 'self', o = {}) => {
    const sk = '#ffe39a', c = SH[who];
    p.ball(0, .3, -.1, .55, sk, { seg: 12, sy: .55, sz: 2.5 }); p.cyl(0, .3, .85, .38, 1, sk, { seg: 10, r2: .33 }); p.ball(0, 1.45, .92, .5, sk, { seg: 14 });
    for (const s of [-1, 1]) { p.cyl(s * .24, 1.75, .92, .07, .6, sk, { seg: 6, rz: -s * .22 }); p.ball(s * .38, 2.42, .92, .22, '#ffffff', { seg: 10 }); p.ball(s * .38, 2.42, 1.09, .11, INK, { seg: 8 }); p.ball(s * .33, 1.32, 1.28, .11, '#ff9fb2', { seg: 7, sz: .5 }); }
    if (who !== 'grandpa') for (let i = -2; i <= 2; i++) p.box(i * .09, 1.24 + i * i * .02, 1.41, .11, .06, .05, '#a8434f', { flat: 1 });
    // vỏ xoắn, tròn hai bên
    p.raw(new p.T.SphereGeometry(1, 16, 12), 0, 1.2, -.45, .68, 1.05, 1.05, c); for (const s of [-1, 1]) { p.ring(s * .55, 1.2, -.45, .6, .1, '#fff6e0', { ry: PI / 2, seg: 18 }); p.ring(s * .66, 1.2, -.45, .28, .09, '#fff6e0', { ry: PI / 2, seg: 14 }); }
    if (who === 'mum') { for (const s of [-1, 1]) { p.ball(s * .28, 1.92, 1.08, .25, '#ff3f7f', { seg: 8, sy: .75, sz: .6 }); p.ball(s * .53, 2.58, .98, .09, INK, { seg: 5 }); } p.ball(0, 1.92, 1.16, .12, '#ffd23f', { seg: 7 }); p.ring(0, .98, .9, .37, .08, '#fffaf0', { rx: PI / 2, seg: 12 }); }
    if (who === 'dad') { p.cyl(0, 1.78, .85, .58, .08, '#2f2a3d', { seg: 14 }); p.cyl(0, 1.82, .85, .36, .5, '#2f2a3d', { seg: 12 }); p.cyl(0, 1.86, .85, .375, .13, '#ff5c6c', { seg: 12 }); for (const s of [-1, 1]) p.ball(s * .17, 1.35, 1.42, .18, '#2f2a3d', { seg: 7, sy: .5 }); }
    if (who === 'grandma' || who === 'grandpa') { for (const s of [-1, 1]) p.ring(s * .38, 2.42, 1.12, .25, .05, INK, { seg: 12 }); p.box(0, 2.4, 1.12, .3, .05, .05, INK); }
    if (who === 'grandma') { p.ball(0, 1.98, .72, .34, '#f1eef8', { seg: 10 }); for (const s of [-1, 1]) p.ball(s * .42, 1.65, .74, .22, '#f1eef8', { seg: 8 }); p.ball(0, .92, .95, .43, '#ffb3d0', { seg: 10, sy: .4 }); }
    if (who === 'grandpa') { p.ball(0, 1.05, 1.24, .4, '#f1eef8', { seg: 10, sy: 1.15, sz: .55 }); p.cyl(.75, 0, 1.2, .06, 1.5, '#8a5a34', { seg: 6 }); p.ball(.75, 1.5, 1.2, .13, '#8a5a34', { seg: 7 }); }
    if (who === 'brother') { p.ball(0, 1.72, .88, .47, '#e2403a', { seg: 12, sy: .55 }); p.soft(0, 1.68, 1.4, .6, .08, .45, '#e2403a', { b: .03 }); }
    if (o.taxi) { for (const s of [-1, 1]) for (const z of [-1, .7]) { p.cyl(s * .6 - .1, .38, z, .38, .2, '#39324f', { rz: -PI / 2, seg: 12 }); p.cyl(s * .72 - .03, .38, z, .18, .06, '#fff', { rz: -PI / 2, seg: 8 }); } p.sign(0, 2.3, -.35, 'TAXI', { w: 1.7, h: .65, bg: '#ffd23f', fg: INK, frame: INK }); }
  };
  const fam = (f, z = 0) => p => p.at(0, 0, z, f === 'brother' ? -.5 : .5, q => snail(q, f), f === 'brother' ? .95 : 1.3);
  const penguin = hat => p => {
    p.ball(0, 1.1, 0, .85, '#3d5fb8', { seg: 16, sy: 1.25, sz: .9 }); p.ball(0, .95, .26, .64, '#ffffff', { seg: 14, sy: 1.25, sz: .9 }); p.ball(0, 2, .06, .6, '#3d5fb8', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .2, 1.98, .36, .3, '#ffffff', { seg: 10, sz: .8 }); p.ball(s * .22, 2.06, .58, .1, INK, { seg: 8 }); p.ball(s * .42, 1.84, .48, .1, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .9, 1.15, .05, .2, '#3d5fb8', { seg: 8, sy: 2.9, rz: s * .4 }); p.ball(s * .34, .1, .3, .3, '#ffab2e', { seg: 8, sy: .4, sz: 1.4 }); }
    p.cone(0, 1.86, .55, .16, .42, '#ffab2e', { seg: 8, rx: PI / 2 }); p.ring(0, 1.55, .04, .56, .13, '#ff5c6c', { rx: PI / 2, seg: 14 });
    if (hat === 'ngu') { p.ring(0, 2.4, 0, .5, .13, '#ffffff', { rx: PI / 2, seg: 14 }); p.cone(-.12, 2.4, 0, .5, .95, '#8b6cf0', { seg: 12, rz: .35 }); p.ball(-.62, 3.1, 0, .2, '#ffffff', { seg: 8 }); } else { p.cone(0, 2.45, 0, .45, 1.1, '#ffd23f', { seg: 12 }); p.ball(0, 3.55, 0, .18, '#ff5c8a', { seg: 8 }); }
  };
  // lều tuyết của Cánh Cụt, cửa quay về nam (gốc ở giữa lều)
  const igloo = (c, n, door = true) => p => {
    p.ball(0, 0, 0, 2.4, '#f4fbff', { seg: 20, sy: 1.1 }); for (const y of [.75, 1.5, 2.1]) { const r = 2.4 * Math.sqrt(1 - (y / 2.64) ** 2); p.ring(0, y, 0, r + .01, .035, '#a9cfe6', { rx: PI / 2, seg: 26 }); } for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const a = (i + j % 2 * .5) * 2 * PI / 9, y = .38 + j * .72, r = 2.4 * Math.sqrt(1 - (y / 2.64) ** 2); p.box(Math.sin(a) * r, y - .32, Math.cos(a) * r, .06, .62, .07, '#a9cfe6', { ry: a, rx: -.18 * j, flat: 1 }); }
    p.cyl(0, .1, 1.7, 1.12, 1.2, '#dff2fc', { seg: 18, rx: PI / 2, sz: 1 }); p.cyl(0, .1, 2.82, .84, .12, door ? c : '#3a3560', { seg: 16, rx: PI / 2, flat: 1 }); if (door) p.ball(.4, .5, 2.98, .1, '#ffd23f', { seg: 6 }); p.disc(0, 3.4, .95, c, .08, { seg: 18 });
    if (n) p.sign(0, 1.35, 2.5, String(n), { w: 2.3, h: 1.6, bg: '#fffaf0', fg: INK, frame: c });
  };
  const mark = k => p => { const [e, w, r] = MARK[k]; p.box(0, 0, 0, 3.8, 3, 3, w); p.box(0, 0, 0, 4, .3, 3.2, '#b9b0c4'); p.roof(0, 3, 0, 3.6, 1.6, 4.4, r, { ry: PI / 2 }); p.door(0, .1, 1.52, 1, 1.5, r); p.sign(0, 2.45, 2.3, e, { w: 2.5, h: 2, bg: '#fffaf0', frame: r }); for (const s of [-1, 1]) p.window(s * 1.3, .6, 1.52, .7, .8); };
  const gift = { cake: p => { p.cyl(0, 0, 0, .8, .7, '#ffb3c9', { seg: 18 }); p.cyl(0, .62, 0, .84, .16, '#fffaf0', { seg: 18 }); p.ball(0, .95, 0, .22, '#ff3f5e', { seg: 8 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .6, .86, Math.sin(i * 1.047) * .6, .13, '#fffaf0', { seg: 6 }); }, ball: p => { p.ball(0, .7, 0, .7, '#ffffff', { seg: 16 }); for (const [x, y, z] of [[0, .72, .62], [.52, 1.05, .25], [-.52, 1.05, .25], [.35, .25, .42], [-.35, .25, .42], [0, 1.36, 0]]) p.ball(x, y, z, .19, INK, { seg: 7 }); }, book: p => { p.at(0, .2, 0, 0, q => { q.box(0, 0, 0, 1.3, 1.5, .4, '#fffaf0', { rx: -.25 }); q.box(0, -.04, .2, 1.4, 1.6, .1, '#e2403a', { rx: -.25 }); q.box(0, .75, .1, .8, .35, .12, '#ffd23f', { rx: -.25, flat: 1 }); }); }, hat: p => { p.cyl(0, .1, 0, 1.05, .1, '#f0cf7a', { seg: 18 }); p.ball(0, .2, 0, .62, '#f0cf7a', { seg: 14, sy: .9 }); p.ring(0, .3, 0, .62, .1, '#ff5c8a', { rx: PI / 2, seg: 16 }); }, flower: p => { p.cyl(0, 0, 0, .4, .6, '#ff8f6b', { seg: 10, r2: .5 }); p.cyl(0, .5, 0, .07, .7, '#4aa84e', { seg: 6 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .38, 1.45 + Math.sin(i * 1.047) * .38, 0, .27, '#ff6fa3', { seg: 8, sz: .5 }); p.ball(0, 1.45, .1, .25, '#ffd23f', { seg: 8 }); } };
  const tool = { key: p => { p.ring(0, 2.25, 0, .45, .17, '#ffc933', { seg: 16 }); p.box(0, .4, 0, .24, 1.45, .22, '#ffc933'); for (const y of [.45, .85]) p.box(.32, y, 0, .5, .22, .2, '#ffc933'); }, spoon: p => { p.ball(0, 2.1, 0, .5, '#c3cede', { seg: 12, sy: 1.3, sz: .35 }); p.cyl(0, .3, 0, .1, 1.4, '#c3cede', { seg: 8 }); }, crayon: p => { p.cyl(0, .3, 0, .3, 1.7, '#3f8fff', { seg: 12 }); p.cone(0, 2, 0, .3, .55, '#8fc3ff', { seg: 12 }); p.cyl(0, .7, 0, .32, .15, INK, { seg: 12 }); p.cyl(0, 1.5, 0, .32, .15, INK, { seg: 12 }); }, tooth: p => { p.box(0, .3, 0, .24, 2.2, .18, '#ff7aa8'); for (let i = 0; i < 4; i++) p.box(0, 1.65 + i * .2, .28, .3, .15, .4, i % 2 ? '#8fdcff' : '#ffffff'); }, scissors: p => { for (const s of [-1, 1]) { p.box(0, 1.1, s * .05, .2, 1.5, .08, '#c3cede', { rz: s * .28 }); p.ring(s * .4, .72, 0, .32, .12, '#ff5c6c', { seg: 14 }); } p.ball(0, 1.25, .1, .1, INK, { seg: 6 }); } };
  // thú xếp hàng đi tiệc
  const FUR = { cat: '#ffb566', dog: '#d9a066', pig: '#ffb3c4', fox: '#ff7f3a', frog: '#7ed957', rabbit: '#f4ece6' };
  const pet = (k, z = 0) => p => p.at(0, 0, z, 0, q => {
    const c = FUR[k], y = 1.65; q.cyl(0, .1, 0, .6, .95, ['#5fb8f3', '#ff7a6b', '#ffd23f', '#8b6cf0'][PETS.indexOf(k) % 4], { r2: .4, seg: 12 }); q.ball(0, y, 0, .72, c, { seg: 16 });
    for (const s of [-1, 1]) {
      const e = k === 'frog'; q.ball(s * (e ? .36 : .26), y + (e ? .66 : .1), e ? .22 : .64, e ? .13 : .1, INK, { seg: 8 }); if (e) q.ball(s * .36, y + .62, .05, .24, c, { seg: 9 }); q.ball(s * .46, y - .15, .52, .11, '#ff9fb2', { seg: 6, sz: .5 }); q.ball(s * .28, .08, .2, .24, c, { seg: 7, sy: .5, sz: 1.3 }); q.ball(s * .58, .8, .1, .17, c, { seg: 7 });
      if (k === 'cat' || k === 'fox') q.cone(s * .42, y + .45, 0, .27, .55, c, { seg: 4, rz: -s * .25 }); if (k === 'pig') q.cone(s * .4, y + .5, .1, .24, .34, '#ff8fab', { seg: 5, rz: -s * .4 }); if (k === 'dog') q.ball(s * .7, y, 0, .22, '#8a5a34', { seg: 8, sy: 2, rz: s * .2 }); if (k === 'rabbit') { q.ball(s * .24, y + 1.05, 0, .18, c, { seg: 8, sy: 3, rz: -s * .15 }); q.ball(s * .25, y + 1.05, .12, .09, '#ffb3c0', { seg: 7, sy: 3.6, rz: -s * .15 }); }
      if (k === 'cat') for (const j of [0, 1]) q.box(s * .5, y - .2 - j * .1, .62, .4, .025, .025, INK, { rz: s * (.12 - j * .24) });
    }
    if (k === 'pig') { q.cyl(0, y - .12, .62, .25, .16, '#ff8fab', { seg: 12, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .09, y - .12, .79, .05, '#c94f75', { seg: 5 }); } else if (k !== 'frog') { q.ball(0, y - .16, .55, .27, '#fff6ea', { seg: 10, sy: .75 }); q.ball(0, y - .06, .8, .09, INK, { seg: 7 }); } else for (let i = -3; i <= 3; i++) q.box(i * .1, y - .22 + i * i * .015, .7 - i * i * .012, .11, .06, .05, '#3d7a2a', { flat: 1 });
  });
  const starG = {}; const star = (p, x, y, z, r, c) => { const T3 = p.T, g = starG.g || (starG.g = (() => { const s = new T3.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, q = i % 2 ? .48 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } return new T3.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }).translate(0, 0, -.17); })()); p.raw(g, x, y, z, r, r, r, c, { flat: 1 }); };
  const flagpole = d => p => { p.cyl(1.05, 0, -1.5, .1, 3, '#fffaf0', { seg: 7 }); p.ball(1.05, 3.05, -1.5, .2, '#ffd23f', { seg: 8 }); p.sign(0, 1.75, -1.5, AB[d], { w: 1.9, h: 1.15, bg: COL[d], board: false }); };
  // taxi mui trần cho bé tự lái, biển TAXI ở đuôi xe
  C.car({ id: 'taxi_oc', name: 'Taxi mui trần', icon: '🚕', speed: 12.5, seat: [-.5, .62, -.15], seat2: [.5, .62, -.75],
    build(p, wheel) {
      const Y = '#ffc62e', Y2 = '#ffd95e'; p.soft(0, .42, 0, 2.3, .78, 4.6, Y, { b: .28 }); p.soft(0, 1, 1.5, 2.1, .36, 1.4, Y2, { b: .15 }); p.box(0, 1.14, .7, 1.9, .55, .1, '#bfefff', { rx: -.3 }); p.soft(0, .98, -.45, 1.9, .24, 1.9, '#7a4b2f', { b: .1 }); p.soft(0, 1.1, -1.62, 2, .62, .4, '#ff7a6b', { b: .12 });
      for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) p.box(s * 1.155, .82 + (i % 2) * .15, -1.2 + i * .22, .05, .15, .22, i % 2 ? INK : '#fffaf0'); p.ball(s * .74, 1, 2.2, .25, '#fffbe0', { seg: 9 }); p.box(s * .9, .62, -2.31, .3, .24, .08, '#ff4d5e'); wheel(s * 1.12, 1.42, .52, '#fffaf0'); wheel(s * 1.12, -1.42, .52, '#fffaf0'); }
      p.box(0, .5, 2.28, 1.2, .16, .08, INK); p.sign(0, .92, -2.4, 'TAXI', { w: 1.5, h: .62, bg: '#fffbe0', fg: INK, frame: INK, ry: PI }); p.ring(-.5, 1.42, .42, .27, .06, INK, { rx: -.5, seg: 12 });
    } });

  // ---------- đường phố: nút là ngã tư, hướng 0 bắc, 1 đông, 2 nam, 3 tây
  const DX = [0, 1, 0, -1], DZ = [-1, 0, 1, 0], yawOf = h => Math.atan2(DX[h], DZ[h]), inCity = n => Math.abs(n.x) <= 121 && Math.abs(n.z) <= 121, plus = (n, h, k) => ({ x: n.x + DX[h] * k, z: n.z + DZ[h] * k });
  const travel = (h, q) => { const L = []; let n = { x: DX[h] * 24, z: 72 }; for (const k of q) { const opts = ['l', 's', 'r'].filter(j => inCity(plus(n, (h + CM[j][3]) % 4, 48))); if (!opts.includes(k)) return null; L.push({ n, h, k, opts }); h = (h + CM[k][3]) % 4; n = plus(n, h, 48); } return { L, h, mid: plus(n, h, -24) }; };
  const near = mid => Object.values(C.blocks).filter(b => Math.abs(Math.hypot(b.x - mid.x, b.z - mid.z) - 24) < 1 && b.id !== 'garage');
  const trips = (len, ok) => { const out = [], go = q => { if (q.length === len) { for (const h of [1, 3]) { const t = travel(h, q); if (t) for (const b of near(t.mid)) if (ok(b, q, t)) out.push({ ...t, q, b }); } } else for (const k of 'slr') go(q + k); }; go(''); return out; };
  const bend = '<path d="M66 82V50Q66 38 54 38H40" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M44 16V60L16 38Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>';
  const arrow = k => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="${CM[k][2]}"/>${k === 's' ? '<path d="M50 84V46" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M26 48H74L50 16Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' : k === 'l' ? bend : `<g transform="matrix(-1 0 0 1 100 0)">${bend}</g>`}</svg>`;
  const gate = (h, c) => p => p.at(0, 0, 0, yawOf(h), q => { for (const s of [-1, 1]) { q.cyl(s * 3.4, 0, 0, .3, 4.2, '#fffaf0', { seg: 9 }); for (let i = 0; i < 3; i++) q.cyl(s * 3.4, .5 + i * 1.3, 0, .33, .55, c, { seg: 9 }); q.ball(s * 3.4, 4.4, 0, .45, '#ffd23f', { seg: 9 }); } q.soft(0, 3.7, 0, 6.6, .7, .5, c, { b: .15 }); });

  async function steps(m, lv) {
    const g = C.blocks.garage, bx = g.x, bz = g.z, P = C.player, say = l => m.say(l, '🐌'), pen = l => m.say(l, '🐧');
    // câu nhiều chặng tính chung một điểm
    const group = async f => { const a = m.asked, b = m.first, ok = await f(() => { m.asked = a; m.first = b; m.dot(a); }); m.asked = a; m.first = b; return m.score(ok); };
    const hop = (r, h = .8) => r.move(r.x, 0, r.z, 420, h).catch(() => { });
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); };
    const giver = m.npc('ngarage'); if (giver) m.npcTo('ngarage', bx + 13, bz + 3).catch(() => { });

    // ---------- 1. quà cho cả nhà ("for"), mức 3: ai đi cùng ("with")
    const trip = one(lv === 3 ? trips(3, (b, q, t) => GO.includes(b.id) && t.L.filter(x => x.opts.length === 3).length > 1) : trips(2, (b, q, t) => q[0] !== q[1] && t.L.every(x => x.opts.length === 3)));
    const me = m.prop(p => p.at(0, 0, 0, .6, q => snail(q), 1.15), bx - 10, 0, bz + 9); await Promise.all([say(T.chao), hop(me).then(() => m.go({ x: bx - 6, z: bz + 10.4 }, { icon: '🐌', r: 2.6 }))]);
    let rider = null;
    if (lv < 3) {
      const fs = some(FS, lv === 1 ? 3 : 4), gs = some(GS, lv === 1 ? 2 : 3), put = [];
      await m.sort({ key: 'giao-' + gs.map((x, i) => x + '-' + fs[i]).join('-'), label: gs.map((x, i) => `This ${x} is for my ${fs[i]}.`).join(' '), skill: 'en.voicho', bins: fs.map(f => ({ id: f, f, build: fam(f, -2.5) })), items: gs.map((x, i) => ({ x, bin: fs[i], build: gift[x] })),
        ask: O.give, show: it => say(S.give(it.x, it.bin)), explain: (it, o) => [O.gave, S.my(o.f), O.hear, S.my(it.bin), S.isF(it.bin)], brief: it => [S.give(it.x, it.bin), S.isF(it.bin)],
        placed: async it => { const r = m.prop(gift[it.x], m._last.x - 1.5, 0, m._last.z - .9, { s: .9 }); put.push(r); hop(r); await m.say(E.thanks, '🐌'); } });
      put.forEach(r => r.remove());
    } else {
      const fs = some(FS, 4), [a, b] = fs, x = one(GS); rider = b;
      await m.choose({ key: `di-${trip.b.id}-${b}`, label: `This ${x} is for my ${a}. I go to the ${trip.b.id} with my ${b}. Ai đi cùng?`, skill: 'en.voicho', options: fs.map(f => ({ ok: f === b, f, build: fam(f, -2.5) })), ask: () => m.say([T.ai, S.give(x, a), S.go(trip.b.id, b)], '🐌'),
        explain: o => o.f === a ? [O.chose, S.my(a), E.for, O.for, E.with, O.wP] : [O.chose, S.my(o.f), S.go(trip.b.id, b)], brief: () => [E.with, O.wP, S.my(b), S.isF(b)], after: () => say(E.thanks) });
    }

    // ---------- 2. nạp sao cho taxi: một chục và mấy
    {
      const n = one(lv === 1 ? [11, 12, 13] : lv === 2 ? range(13, 19) : range(14, 19)), Z = bz + 8, tx = bx - 9.2, tz = Z + .4; let v = 0; me.remove();
      const real = m.prop(p => { C.cars.taxi_oc.build(p, wheelIn(p)); p.at(0, 1.3, 1.55, 0, q => snail(q), .62); }, tx, 0, tz, { sr: 2.4 });
      const board = m.prop(p => { for (const f of [0, 1]) { p.soft(-2.85 + f * 5.7, .5, 0, 5.4, 2.5, .3, f ? '#7fc4ff' : '#b08cf5', { b: .12 }); for (let i = 0; i < 10; i++) p.box(-2.85 + f * 5.7 + (i % 5 - 2) * 1.02, i < 5 ? 1.83 : .68, .16, .94, 1.06, .06, '#fffaf0', { flat: 1 }); } for (const x of [-5, 0, 5]) p.cyl(x, -1.7, -.15, .16, 4.8, INK, { seg: 8 }); }, bx + 1.2, 1.7, Z - 5.2);
      const ST = range(0, 19).map(i => { const f = i > 9 ? 1 : 0, k = i % 10, r = m.prop(p => star(p, 0, 0, 0, .44, f ? '#3fa9f5' : '#ffc21f'), bx + 1.2 - 2.85 + f * 5.7 + (k % 5 - 2) * 1.02, k < 5 ? 3.95 : 2.8, Z - 4.8, { shadow: false }); r.g.visible = false; return r; });
      const set = x => { v = Math.max(0, Math.min(20, x)); ST.forEach((r, i) => { r.g.visible = i < v; }); };
      const box = p => { p.box(0, 0, -1.9, 2.4, .9, 1.1, '#c98a4b'); p.box(0, .1, -1.33, 2.4, .3, .06, '#f3c587'); for (let i = 0; i < 10; i++) star(p, (i % 5 - 2) * .44, i < 5 ? 1.5 : 1, i < 5 ? -2.1 : -1.6, .34, '#ffc21f'); };
      const need = lv === 3 ? [O.need, S.w(n - 1), O.step, S.w(n)].slice(1) : [O.need, S.w(n), S.mean(n)], ask = () => m.say(lv === 3 ? [O.next, S.w(n - 1), T.sao3] : [T.sao, S.stars(n)]);
      await m.make({ key: (lv === 3 ? 'sau-' : 'nap-') + n, label: lv === 3 ? `Nạp số sao ngay sau ${W[n - 1]}` : `Nạp ${W[n]} ngôi sao`, skill: 'en.so',
        build: api => { api.pad(-3.4, .2, '10', () => set(v + 10), { build: box, y: 2.3, color: '#cdb4ff' }); api.pad(1.2, .2, '1', () => set(v + 1), { build: p => star(p, 0, .85, -1.7, .8, '#ffc21f'), y: 2.3, color: '#8fd3ff' }); api.pad(5.6, .2, '↩️', () => set(v - 1), { y: 2, color: '#ffb98a' }); },
        check: () => v === n || (v < n ? 'less' : 'more'), reset: () => set(0), wrong: () => set(n > 15 ? n - 2 : n + 2), solve: async fast => { if (fast) return set(n); set(10); await m.say(E.ten); for (let i = 11; i <= n; i++) { set(i); await m.say(S.w(i)); } },
        ask, explain: r => [T[r], ...need], brief: r => [T[r], ...need],
        after: async () => { await m.say(lv === 3 ? [S.w(n), S.there(n)] : S.there(n)); await Promise.all(ST.slice(0, v).map((r, i) => r.move(tx, 1.2, tz, 500 + i * 45, 2).then(() => { r.g.visible = false; if (i % 4 === 0) G.sfx('pop'); }))); await hop(real, 1.1); } });
      [board, ...ST].forEach(r => r.remove()); real.remove();
      while (P.frozen) C.freeze(false); await m.ride('taxi_oc', { at: { x: tx, z: tz }, say: T.xe });
      const car = P.car, extra = new C.Paint(); extra.at(0, 1.3, 1.55, 0, q => snail(q), .62); if (rider) extra.at(0, 1.18, -1.72, 0, q => snail(q, rider), .62); if (car) car.g.add(extra.mesh());
    }

    // ---------- 3. lái theo lời khách
    {
      const { L, q, b, mid } = trip, back = async (x, z, yaw, ms) => { const a = { x: P.x, z: P.z }, dy = Math.atan2(Math.sin(yaw - P.yaw), Math.cos(yaw - P.yaw)), y = P.yaw; P.v = 0; await m.tween(ms, u => { P.x = a.x + (x - a.x) * u; P.z = a.z + (z - a.z) * u; P.yaw = y + dy * u; }); };
      const path = () => [...q].map(S.cmd), xe = C.W.traffic, nha0 = (C.W.garage || []).filter(c => c.home && c !== P.car), road = v => { C.W.traffic = v ? xe : []; if (!v) xe.forEach(c => { c.g.visible = false; }); const l = C.W.garage || []; nha0.forEach(c => { c.g.visible = v; }); C.W.garage = l.filter(c => !nha0.includes(c)).concat(v ? nha0 : []); }; let good = true; m.clean(() => road(true)); road(false);
      const drive = async i => {
        const { n, h, k, opts } = L[i], s = plus(n, h, -13); await m.go(s, { r: 4.5, icon: '🚕' }); hold(); C.shot({ x: n.x + DX[h] * 2.4, z: n.z + DZ[h] * 2.4, y: 1, yaw: yawOf(h) + PI, dist: 36, pitch: .95 }); await back(s.x, s.z, yawOf(h), 900);
        const call = lv === 1 ? [S.cmd(k)] : path();
        return m.choose({ key: `${lv === 1 ? 'lenh' : 'lai-' + q + '-' + i}-${k}`, label: lv === 1 ? 'Nghe lệnh: ' + CM[k][0] : `Lái theo lời: ${[...q].map(j => CM[j][0]).join(' ')} (lệnh ${i + 1})`, skill: 'en.chiduong',
          options: opts.map(j => { const d = (h + CM[j][3]) % 4; return { ok: j === k, k: j, at: plus(n, d, 10.5), color: lv === 3 ? '#ffd97a' : CM[j][2], y: j === 's' ? 2.6 : 5.6, build: gate(d, lv === 3 ? '#8b6cf0' : CM[j][2]), html: lv === 3 ? '' : arrow(j) }; }),
          ask: again => (again ? say(lv === 1 ? call : call.slice(i)) : i ? (lv === 1 ? say(call) : m.say(T.nho)) : (GO.includes(b.id) ? say(S.take(b.id)) : Promise.resolve()).then(() => m.say(T.lai)).then(() => say(call))),
          explain: async o => { await m.say([O.you, S.cmd(o.k), CM[o.k][1]]); if (i && lv === 3) await m.say(O.rot); await m.say([O.hear, S.cmd(k)], '🐌'); await back(s.x, s.z, yawOf(h), 900); }, brief: async () => { await m.say([S.cmd(k), CM[k][1]]); await back(s.x, s.z, yawOf(h), 900); },
          after: () => say(lv === 1 ? CM[k][1] : S.cmd(k)) });
      };
      if (lv === 1) for (let i = 0; i < 2; i++) await drive(i);
      else await group(async keep => { for (let i = 0; i < L.length; i++) { good = await drive(i) && good; keep(); } return good; });
      await m.go(mid, { r: 4.5, icon: '🏁' }); hold(); P.v = 0; await say([E.stop, O.stop]); free(); road(true);
      m.unride(); m.carry({ build: p => p.at(0, -.1, 0, 0, a => snail(a), .8) }); await m.go(b.id, { say: [...(GO.includes(b.id) ? [S.here(b.id), S.hereVi(b.id)] : []), T.cong], icon: '🐧', r: 5 });
    }

    // ---------- 4. tìm đúng nhà
    const B = trip.b, cx = B.x, cz = B.z, cs = G.shuffle(['#ff7a6b', '#3f8fff', '#5cb866']), col = cs[0]; let num = '';
    const work = lv === 2 ? one(Object.keys(WORK)) : '', lam = async (t, who) => {
      const [, k] = WORK[t], o3 = [k, ...some(Object.keys(TOOL).filter(x => x !== k), 2)];
      await m.choose({ key: 'do-' + t, label: `${WORK[t][0]} with ${TOOL[k][0]}.`, skill: 'en.voicho', at: B.id, options: o3.map(x => ({ ok: x === k, t: x, build: p => p.at(0, .15, 0, 0, tool[x]) })), ask: () => m.say([O.tool, S.work(t)], who), explain: o => [EN(TOOL[o.t][0]), O.cant, S.work(t)], brief: () => S.use(t), after: () => m.say(S.use(t), who) });
    };
    if (lv === 1 || (lv === 2 && one([0, 1]))) {       // mỗi cặp nhà đứng chung một sân, xa hẳn cặp khác; nhà nằm cạnh nơi nào: nghe tên nơi chốn
      const ks = some(Object.keys(MARK).filter(x => x !== B.id && !(x === 'shop' && B.id === 'market')), lv + 1), k = ks[0], z = lv === 1 ? 1 : .78;
      await m.choose({ key: 'noi-' + k, label: `The house is next to the ${k}`, skill: 'en.chiduong', at: B.id, gap: lv === 1 ? 11 : 8.4, options: ks.map((x, i) => ({ ok: !i, x, build: p => { p.slab(0, -3.6, 8.2 * z, 5 * z, '#fff0c2', .05); p.at(-1.95 * z, 0, -4.2, 0, mark(x), z); p.at(1.95 * z, 0, -4, 0, igloo(cs[i], ''), z * .78); } })),
        ask: a => (a ? say([E.where, S.itIs('next to', k)]) : m.say(T.tim).then(() => say([E.where, S.itIs('next to', k)]))), explain: o => [S.here(o.x), S.hereVi(o.x), O.hear, S.itIs('next to', k)], brief: () => [S.here(k), S.hereVi(k), E.next, O.nextTo] });
    } else if (lv === 2) {
      const n = one(range(11, 20)), ns = [n, ...some(range(11, 20).filter(x => x !== n && Math.abs(x - n) <= 4), 2)]; num = n;
      await m.choose({ key: 'nghe-' + n, label: 'Nghe số nhà: ' + W[n], skill: 'en.so', at: B.id, gap: 7, options: ns.map((x, i) => ({ ok: x === n, x, build: p => p.at(0, 0, -4, 0, igloo(cs[i], x)) })), ask: () => m.say(T.so).then(() => say(S.w(n))), explain: o => [O.chose, S.w(o.x), O.need, S.w(n), S.mean(n)], brief: () => [S.w(n), S.mean(n)] });
    } else if (lv === 3) {
      const r = one(['next to', 'opposite']), k = one(Object.keys(MARK).filter(x => x !== B.id)), X = 7.6, up = cz + 2.6, dn = cz + 9.2, side = one([-1, 1]), top = one([0, 1]), z1 = top ? up : dn, z2 = top ? dn : up, keep = [m.prop(p => { p.slab(0, 0, 5.2, 14.5, '#7d8597', .22); for (let i = 0; i < 5; i++) p.slab(0, -5.6 + i * 2.8, .35, 1.4, '#ffffff', .26); }, cx, 0, cz + 7.2, { shadow: false }), m.prop(mark(k), cx + side * 8.2, 0, z1 - .6, { ry: -side * .4 })];
      const it = [['next to', side, z2], ['opposite', -side, z1], ['far', -side, z2]], mean = r === 'opposite' ? [E.opp, O.opp] : [E.next, O.nextTo], call = [E.where, S.itIs(r, k)];
      const ve = () => m.walk(cx, cz + 7); hold(); C.shot({ x: cx, z: cz + 6, y: 1.4, yaw: 0, dist: 24, pitch: .74 }); C.pal.spot = { x: cx + 1.6, z: cz + 13.4 }; await ve();
      await m.choose({ key: `canh-${r.split(' ')[0]}-${k}`, label: `The house is ${r} the ${k}`, skill: 'en.chiduong', options: it.map(([w, s, z], i) => ({ ok: w === r, w, at: { x: cx + s * 4.9, z: z + 1 }, build: p => p.at(s * (X - 4.4), 0, -1.6, -s * .4, igloo(cs[(i + (r === 'opposite' ? 2 : 0)) % 3])) })),
        ask: a => (a ? say(call) : m.say(T.tim).then(() => say(call))), explain: async o => { await m.say([{ 'next to': O.isNext, opposite: O.isOpp, far: O.isFar }[o.w], ...mean, S.itIs(r, k)]); await ve(); }, brief: async () => { await m.say([...mean, S.itIs(r, k)]); await ve(); } });
      keep.forEach(x => x.remove());
    }
    const nha = m.prop(igloo(col, '', false), cx, 0, cz + .2, { sr: 2.4 }), cua = m.prop(p => { p.cyl(0, 0, 0, .86, .14, col, { seg: 16, rx: PI / 2, flat: 1 }); p.ball(.45, .1, .2, .11, '#ffd23f', { seg: 6 }); if (num) p.sign(0, .05, .24, String(num), { w: .95, h: .62, bg: '#fffaf0', fg: INK, frame: col }); }, cx, .1, cz + 3.05, { shadow: false });
    if (work === 'door') await lam('door', '🐌');
    else await m.go({ x: cx, z: cz + 6 }, { say: T.go, icon: '🚪', r: 2.4 });

    // ---------- bất ngờ: tới sớm hẳn một ngày!
    m.carry(null); hold(); C.pal.spot = { x: cx + 5, z: cz + 8 }; C.shot({ x: cx, z: cz + 4, y: 1.8, yaw: 0, dist: 12.5, pitch: .3 }); m.walk(cx + 3, cz + 6.6).catch(() => { });
    const oc = m.prop(p => p.at(0, 0, 0, .5, q => snail(q), 1.1), cx - 3.1, 0, cz + 5.6); G.sfx('pop'); await cua.move(cx + 1.9, .3, cz + 2.9, 500); const ngu = m.prop(penguin('ngu'), cx, 0, cz + 1.4); await ngu.move(cx + .3, 0, cz + 4.4, 800, .5);
    await pen(T.som); await Promise.all([say(T.som2), oc.move(oc.x, 0, oc.z, 900, 2.6)]);

    // ---------- 5. cờ các ngày
    await pen(T.co); C.pal.spot = null; C.shot(null); free(); ngu.move(cx - 10.4, 0, cz + 10, 700, .5).catch(() => { }); oc.move(cx + 10, 0, cz + 10, 700).catch(() => { });
    await m.go({ x: cx - 4.4, z: cz + 10 }, { icon: '🚩', r: 2.4 });
    const days = lv === 1 ? [0, 1, 2, 3] : lv === 2 ? (s => range(s, s + 4))(one([1, 2, 3])).map(d => d % 7) : null, tmr = lv === 3 ? one(range(0, 6)) : (days[days.length - 1] + 1) % 7, now = (tmr + 6) % 7, all = days || [now, tmr];
    const w = Math.min(2.5, 13 / all.length), line = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 7.4, 0, 0, .16, 5.6, '#fffaf0', { seg: 8 }); p.ball(s * 7.4, 5.7, 0, .3, '#ffd23f', { seg: 8 }); } p.box(0, 5.35, 0, 14.8, .07, .07, INK); }, cx, 0, cz - .6, { shadow: false }), flags = [];
    const hang = async (d, i, n) => { const x = cx + (i - (n - 1) / 2) * w, f = m.prop(p => p.sign(0, 0, 0, AB[d], { w: 2.1, h: 1.25, bg: COL[d], board: false }), x, 1.5, cz + 1.5, { shadow: false }); flags.push(f); G.sfx('pop'); await f.move(x, 3.95, cz - .45, 700); };
    if (days) await m.order({ key: `xep-${AB[days[0]]}-${days.length}`, label: 'Xếp ngày: ' + days.map(d => AB[d]).join(', '), skill: 'en.ngay', at: B.id, items: days.map((d, pos) => ({ d, pos, build: flagpole(d) })), ask: async a => {
        if (lv === 2 && !a) return pen([O.from, S.day(days[0])]);
        await pen(O.order); for (const d of days) { const c = lv === 1 && C.W.pads.find(x => x.o.d === d && !x.off && !x.lab.el.classList.contains('glow')); if (c) c.cls('glow', true); try { await pen(S.day(d)); } finally { if (c) c.cls('glow', false); } }
      },
      explain: (o, pos) => [O.this, S.day(o.d), O.day, S.day(days[pos]), ...(pos && days[pos] === 0 ? [O.wrap] : [])], brief: (o, pos) => [O.day, S.day(days[pos]), S.dayVi(days[pos])], placed: (o, pos) => Promise.all([hang(o.d, pos, days.length), m.say(S.day(o.d), '🐧')]) });
    else {
      const ex = one(range(0, 6).filter(d => d !== tmr && d !== now)); await m.choose({ key: 'mai-' + AB[tmr], label: `Today is ${D[now]}. What day is tomorrow?`, skill: 'en.ngay', at: B.id, options: [tmr, now, ex].map(d => ({ ok: d === tmr, d, build: flagpole(d) })), ask: () => pen([S.today(now), T.mai]),
        explain: o => [O.this, S.day(o.d), S.today(now), O.tmr2, ...(tmr === 0 ? [O.wrap] : [])], brief: () => [E.tmr, S.day(tmr), S.dayVi(tmr)], after: async () => { await hang(now, 0, 2); await Promise.all([hang(tmr, 1, 2), pen(S.day(tmr))]); } });
    }
    // một đêm trôi qua
    hold(); C.pal.spot = { x: cx + 4.6, z: cz + 9 }; m.walk(cx + 2.4, cz + 8.6).catch(() => { }); C.shot({ x: cx, z: cz + 3, y: 2.6, yaw: 0, dist: 17, pitch: .3 }); m.clean(() => C.sky(C.DAY)); if (days) await pen([S.today(now), O.tmr2]);
    C.sky({ bg: '#27306b', fog: '#27306b', sun: '#8fa0ff', sunI: .5, hemi: '#a9b4ff', hemiI: 1.5 }); const moon = m.prop(p => { p.ball(0, 0, 0, 1, '#ffeaa0', { seg: 18 }); for (const [x, y] of [[-3, .6], [3.4, -.3], [-5.6, -.6], [6.4, .8], [1.9, 1.2]]) star(p, x, y, 0, .3, '#fff6b0'); }, cx - 1, 6.4, cz - 3, { shadow: false }); await pen([E.night, O.dem]); await moon.move(cx + 1, 6.9, cz - 3, 1300, .4); moon.remove();
    C.sky(C.DAY); ngu.remove(); const pg = m.prop(penguin('tiec'), cx - 10.4, 0, cz + 10); G.sfx('star'); hop(pg, 1.2); if (days) hang(tmr, days.length, days.length).catch(() => { }); await m.nap(1100); await pen([E.morning, O.sang, T.sang, S.today(tmr)]); C.shot(null); C.pal.spot = null; free(); if (work && work !== 'door') await lam(work, '🐧');

    // ---------- 6. mức 3: mời khách vào theo thứ tự
    let guests = some(PETS, 4);
    if (lv === 3) {
      const tell = G.shuffle(range(0, 3)); oc.g.visible = false;
      await m.order({ key: 'hang-4', label: 'Mời khách: ' + guests.map((a, i) => `The ${a} is ${ORD[i]}.`).join(' '), skill: 'en.so', at: B.id, items: guests.map((a, pos) => ({ a, pos, build: pet(a, -1.3) })), ask: () => m.say(T.hang).then(() => pen(tell.map(i => S.isO(guests[i], i)))),
        explain: (o, pos) => [S.isO(o.a, o.pos), O.turn, EN(ORD[pos])], brief: (o, pos) => S.isO(guests[pos], pos), placed: (o, pos) => m.say(S.isO(o.a, pos), '🐧') }); oc.g.visible = true;
    } else await m.go({ x: cx - 3.6, z: cz + 11 }, { icon: '🎂', r: 2.4 });

    // ---------- tiệc: Ốc Sên thành taxi
    hold(); nha.remove(); cua.remove(); oc.remove(); C.pal.spot = { x: cx + 2.2, z: cz + 12.8 };
    m.prop(p => { p.cyl(0, 0, 0, 1.9, .9, '#fffaf0', { seg: 22 }); p.cyl(0, .88, 0, 2.05, .14, '#ff9fc4', { seg: 22 }); p.cyl(0, 1, 0, 1.35, .85, '#ffd9a0', { seg: 20 }); p.cyl(0, 1.8, 0, 1.42, .18, '#fff6ee', { seg: 20 }); p.cyl(0, 1.95, 0, .85, .7, '#ffb3c9', { seg: 18 }); p.cyl(0, 2.6, 0, .92, .16, '#fff6ee', { seg: 18 }); star(p, 0, 3.2, 0, .5, '#ffc21f'); }, cx, 0, cz + 3.4, { sr: 2 });
    const cong = guests, dan = cong.map((a, i) => m.prop(pet(a), cx + [-6.4, -3.3, 3.3, 6.4][i], 0, cz + 1.2)), ba = some(FS, 2).map((f, i) => m.prop(fam(f), cx + (i ? 9.6 : -9.6), 0, cz + 2.4)); pg.move(cx - 4.8, 0, cz + 3.4, 600, .8).catch(() => { });
    range(0, 9).forEach(i => { const x = cx - 8 + i * 1.8, t = m.prop(p => { p.ball(0, 0, 0, .5, COL[i % 7], { seg: 10, sy: 1.2 }); p.cyl(0, -1.6, 0, .025, 1.1, '#fff', { seg: 4 }); }, x, .8, cz - 1.4, { shadow: false }); t.move(x, 5.6 + (i % 3) * .7, cz - 1.4, 1500 + i * 80).catch(() => { }); });
    C.shot({ x: cx, z: cz + 6.6, y: 1.8, yaw: 0, dist: 20, pitch: .45 }); m.walk(cx, cz + 12.6).catch(() => { });
    const tx = m.prop(p => snail(p, 'self', { taxi: 1 }), cx - 6.3, 0, cz + 8, { s: 1.15 }), t0 = C.now, chay = t => { const a = -PI / 2 + Math.max(0, t - t0 - .3) * 2.1, x = cx + Math.sin(a) * 6.3, z = cz + 8 + Math.cos(a) * 2; tx.g.rotation.y = Math.atan2(Math.cos(a) * 6.3, -Math.sin(a) * 2); tx.g.position.set(x, .14 + Math.abs(Math.sin(t * 13)) * .12, z); }; C.W.ticks.add(chay); m.clean(() => C.W.ticks.delete(chay));
    G.sfx('win'); P.anim = 'cheer'; const nhay = Promise.all([...dan, ...ba].map((r, i) => m.nap(i * 120).then(() => hop(r, 1.1)).then(() => hop(r, .9)))); await say(T.taxi); await nhay; await m.nap(1600); P.anim = 'idle';
  }

  const lines = () => {
    const o = [...Object.values(O), ...Object.values(E), ...Object.values(T), ...ORD.map(x => EN(x)), ...Object.values(TOOL).map(x => EN(x[0])), ...Object.keys(WORK).flatMap(t => [S.work(t), S.use(t)]), ...GO.map(S.take), ...Object.values(CM).flatMap(x => [EN(x[0]), x[1]])];
    for (const f of FS) { o.push(S.my(f), S.isF(f), ...GS.map(x => S.give(x, f)), ...GO.map(p => S.go(p, f))); } for (const n of range(10, 20)) { o.push(S.w(n)); if (n > 10) o.push(S.mean(n), S.stars(n), S.there(n)); }
    for (const a of PETS) ORD.forEach((_, i) => o.push(S.isO(a, i))); for (const n of Object.keys(PLACE)) o.push(S.here(n), S.hereVi(n)); for (const n of Object.keys(MARK)) o.push(S.itIs('next to', n), S.itIs('opposite', n)); for (const d of range(0, 6)) o.push(S.day(d), S.today(d), S.dayVi(d));
    return [...new Set(o)];
  };
  C.mission({ id: 'g_taxi', kid: 'bum', thay: ['q_thanhpho', 'q_voicho', 'q_so20', 'q_lichtuan'], area: 'en', skill: 'en.chiduong', title: 'Taxi chở Ốc Sên', icon: '🚕', giver: 'ngarage', levels: 3, total: [6, 6, 6], story, end: O.end, steps, lines });
})();


// Nhiệm vụ "Viên ngọc dính nước miếng" (g_thamtuhinh): viên ngọc xanh của bảo tàng biến mất. Bé làm thám tử: tìm hình thật, hình trong tranh, in thử khối lên cát (hồi 1),
// xếp lại tủ đồ hoá trang theo hàng và cột để biết món nào bị mượn (hồi 2), loại trừ dần để tìm ra bạn Gấu Mèo tưởng ngọc là kẹo (hồi 3), lấp đầy khung mười và nói vì sao để mở kệ ngọc (hồi 4).
// Thay bốn trò cũ: Thám Tử Hình (q_hinh), Tủ Đồ Ngăn Nắp (q_phanloai), Tủ Bánh Bí Mật (q_loaitru), Thám Tử Vì Sao (q_visao). Câu hỏi, câu giảng giữ nguyên văn để dùng giọng đã thu.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', GOLD = '#ffcf45', CREAM = '#fff8e6', RED = '#f0344b', COON = '🦝';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), cap = s => s[0].toUpperCase() + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'toan.phanloai': 'Phân loại theo hai điều kiện', 'toan.suyluan': 'Suy luận: loại trừ, chắc chắn hay có thể', 'toan.visao': 'Giải thích "Con biết vì…"' });

  // ---------- hồi 1: Thám Tử Hình
  const NAME = { tron: 'hình tròn', tam: 'hình tam giác', vuong: 'hình vuông', nhat: 'hình chữ nhật' };
  const FACT = { tron: 'Hình tròn cong đều, không có góc nào.', tam: 'Hình tam giác có ba cạnh thẳng và ba góc.', vuong: 'Hình vuông có bốn góc vuông, bốn cạnh bằng nhau.', nhat: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.' };
  const findL = s => s === 'nhat' ? 'Con tìm hết hình chữ nhật, hai cạnh dài, hai cạnh ngắn nhé.' : `Con tìm hết ${NAME[s]} trong bức tranh nhé.`, isL = s => `Đây là ${NAME[s]}.`, footL = s => `Trên cát có dấu ${NAME[s]}.`;
  const WHY = { ho: 'Hình này bị hở một chỗ. Các cạnh phải nối kín nhau.', cong: 'Hình này có cạnh bị cong. Cạnh phải thẳng cơ.', bon: 'Con đếm xem, hình này có tới bốn cạnh.', dai: 'Hình này có cạnh dài, cạnh ngắn. Chưa bằng nhau.', bep: 'Hình này bị nghiêng bẹp đi. Góc của nó không vuông.' };
  const STILL = { tam: 'Dẹt hay xoay ngược, ba cạnh thẳng vẫn là tam giác.', vuong: 'To, nhỏ hay xoay nghiêng, hình vuông vẫn là hình vuông.' };
  const REAL = { tam: ['50,12 92,84 8,84', '8,16 92,16 50,88', '4,72 96,72 60,34', '40,6 66,6 52,96', '14,10 14,88 88,88', '10,18 92,50 22,90', '90,10 90,86 12,54'], vuong: ['14,14 86,14 86,86 14,86', '50,4 96,50 50,96 4,50', '32,8 92,32 68,92 8,68', '24,24 76,24 76,76 24,76'] };
  // hình giả: [lỗi, các điểm, hở?]; chữ Q là cạnh cong, đi kèm điểm kéo
  const FAKE = {
    tam: [['ho', '40,26 10,86 90,86 60,26', 1], ['ho', '34,88 8,88 50,12 92,88 70,88', 1], ['cong', '50,10 92,72 Q50,112 8,72'], ['cong', '50,8 Q56,60 96,88 6,88 Q44,60 50,8'], ['bon', '34,16 66,16 94,86 6,86'], ['bon', '50,6 84,46 50,96 16,46'], ['bon', '10,24 90,12 80,86 22,72']],
    vuong: [['ho', '52,14 14,14 14,86 86,86 86,14 80,14', 1], ['ho', '86,36 86,14 14,14 14,86 86,86 86,68', 1], ['dai', '4,30 96,30 96,72 4,72'], ['dai', '32,2 68,2 68,98 32,98'], ['bep', '50,22 98,50 50,78 2,50'], ['bep', '32,22 100,22 68,80 0,80'], ['cong', '14,14 86,14 86,86 Q50,50 14,86']],
  };
  const FOOT = { lap: 'Khối lập phương in ra dấu hình vuông.', tru: 'Khối trụ đứng thì in ra dấu hình tròn.', non: 'Khối nón đứng thì in ra dấu hình tròn.', hop: 'Khối hộp này in ra dấu hình chữ nhật.' };
  const PRINT = [['vuong', 'lap', ['tru', 'non']], ['tron', 'tru', ['lap', 'hop']], ['tron', 'non', ['lap', 'hop']], ['nhat', 'hop', ['lap', 'tru']]], MARK = { lap: 'vuong', tru: 'tron', non: 'tron', hop: 'nhat' };
  // tranh ghép khổng lồ trên sân: [hình, x, z, rộng, sâu, màu], tính từ giữa sân
  const ART = {
    nha: [['tron', 6.9, -5.2, 2.7, 2.7, '#ffd23f'], ['tam', 0, -5.3, 7, 2.9, '#ff7a6b'], ['vuong', -1.75, -2, 3.3, 3.3, '#ffe3b0'], ['vuong', 1.75, -2, 3.3, 3.3, '#8fd8ff'], ['nhat', 0, 1, 6.8, 2, '#c98a5a'], ['tam', -6.6, -4.6, 3.6, 3.4, '#58b84a'], ['nhat', -6.6, -1.3, 1.5, 2.8, '#a9643a'], ['tron', -6.6, 2, 2.4, 2.4, '#ff8fc0'], ['tron', 6.7, -1.6, 2.6, 2.6, '#7ed957'], ['vuong', 6.7, 1.9, 2.4, 2.4, '#c7a5ff']],
    robot: [['tam', 0, -6.3, 3.4, 2, '#ff7a6b'], ['vuong', 0, -3.7, 2.9, 2.9, '#b9e4ff'], ['vuong', 0, -.1, 3.9, 3.9, '#8fb6ff'], ['nhat', -3.9, -.6, 3.4, 1.7, '#c7b5ff'], ['nhat', 3.9, -.6, 3.4, 1.7, '#c7b5ff'], ['tron', -7.2, -.6, 2.4, 2.4, '#ff9f6b'], ['tron', 7.2, -.6, 2.4, 2.4, '#ff9f6b'], ['tam', -6, -4.8, 3, 2.8, '#8fdc7a'], ['tam', 6, -4.8, 3, 2.8, '#8fdc7a'], ['tron', -3.6, 2.6, 2.3, 2.3, '#8d80ab'], ['tron', 3.6, 2.6, 2.3, 2.3, '#8d80ab']],
    tau: [['tam', -5.8, -5.2, 4.4, 2.2, '#ff7a6b'], ['vuong', -5.8, -2, 3.6, 3.6, '#ffb35c'], ['nhat', -1.6, -1.3, 4.4, 2.3, '#6ec6ff'], ['nhat', -.6, -4.4, 1.5, 3, '#8d80ab'], ['tron', 2.4, -5.6, 2.4, 2.4, '#ffffff'], ['vuong', 5.4, -2, 3.6, 3.6, '#8fdc7a'], ['tam', 5.8, -5.2, 4, 2.2, '#ffd23f'], ['tron', -5.8, 1.7, 2.4, 2.4, '#6b5a8c'], ['tron', -2.2, 1.9, 2.4, 2.4, '#6b5a8c'], ['tron', 5.4, 1.7, 2.4, 2.4, '#6b5a8c']],
  };

  // ---------- hồi 2: Tủ Đồ Ngăn Nắp
  const TT = { ao: 'áo', quan: 'quần', mu: 'mũ' }, CO = { do: ['màu đỏ', '#ff4d4d'], vang: ['màu vàng', '#ffcf33'], duong: ['màu xanh dương', '#3f8ff0'] }, ZT = { to: 'to', nho: 'nhỏ' }, TS = Object.keys(TT), CS = Object.keys(CO), ZS = Object.keys(ZT);
  const rowS = (d, v) => d === 't' ? `Hàng này để ${TT[v]}.` : `Hàng này để đồ ${ZT[v]}.`, colS = v => `Cột này để đồ ${CO[v][0]}.`, nameT = i => `Đây là ${TT[i.t]} ${CO[i.k][0]}.`, nameZ = i => `Đây là đồ ${ZT[i.z]}, ${CO[i.k][0]}.`;

  // ---------- hồi 3: loại trừ
  const TR = { mu: 'đội mũ', kinh: 'đeo kính', bong: 'cầm bóng' }, clueS = (t, y) => `Bạn bí mật ${y ? 'có' : 'không'} ${TR[t]}.`, isS = (t, y) => `Bạn này ${y ? 'có' : 'không'} ${TR[t]}.`;
  const HN = { tron: 'hộp tròn', vuong: 'hộp vuông', tam: 'hộp tam giác', tim: 'hộp trái tim' }, HC = { tron: '#ff7a8a', vuong: '#5aa9ff', tam: '#ffd23f', tim: '#b98cff' }, notH = h => `Quà không ở ${HN[h]}.`;
  const PET = { meo: 'Mèo', tho: 'Thỏ', gau: 'Gấu' }, BN = { dau: 'bánh dâu', vong: 'bánh vòng', quy: 'bánh quy' }, petS = (p, b) => `${PET[p]} không ăn ${BN[b]}.`;
  const bagS = { sure: b => `Túi này chỉ có ${BN[b]}.`, never: b => `Túi này không có ${BN[b]}.`, may: b => `Túi này có ${BN[b]}, và có cả bánh khác.` }, whichS = { sure: b => `Túi nào chắc chắn lấy được ${BN[b]}?`, never: b => `Túi nào không thể lấy được ${BN[b]}?` };

  // ---------- hồi 4: Thám Tử Vì Sao
  const LAP = { 1: [[8, 3], [8, 4]], 2: [[8, 4], [8, 5], [8, 6], [7, 4], [7, 5]], 3: [[7, 4], [7, 5], [7, 6]] }, SUB = [[11, 8], [12, 8], [13, 8], [14, 8], [12, 9], [13, 9], [11, 7], [12, 7], [13, 7]];
  const ask = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng mấy?`, ten = a => `Con biết vì ${N[a]} thêm ${N[10 - a]} là mười.`, more = (a, b) => `Mười thêm ${N[a + b - 10]} là ${N[a + b]}.`, need = a => `${cap(N[a])} cần thêm ${N[10 - a]} mới đủ mười.`, eq = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, sub = (t, a) => `${cap(N[t])} trừ ${N[a]} bằng ${N[t - a]}.`, inv = (t, a) => `Con biết vì ${N[t - a]} cộng ${N[a]} bằng ${N[t]}.`;

  // câu của bốn trò cũ
  const P = {
    fake_tam: 'Có hình giả trà trộn! Con tìm hết các tam giác thật nhé.', fake_vuong: 'Có hình giả trà trộn! Con tìm hết các hình vuông thật nhé.', found: 'Tìm được hết rồi! Mắt thám tử tinh quá!', foot: 'Khối nào đã đứng ở đây và để lại dấu này?', cau: 'Khối cầu tròn như quả bóng, lăn về mọi phía.',
    put: 'Con xếp đồ vào đúng ô nhé.', two: 'Mỗi ô phải đúng cả hàng, đúng cả cột.', why: 'Con biết vì nó đúng cả hàng, đúng cả cột.', gap: 'Ô trống cần món nào?', no: 'Món này không vào ô đó được.', rav: 'Tủ này mất nhãn. Ô trống cần món nào?', row: 'Con xem hàng ngang này.', colu: 'Con xem cột dọc này.', bug: 'Có một món nằm sai ô. Con tìm nhé.', fine: 'Món này nằm đúng ô rồi.', home: 'Món này phải về ô kia.',
    cross: 'Bạn nào không đúng thì con chạm để gạch.', lost: 'Bạn này đúng hết gợi ý, con đừng gạch nhé.', left: 'Con biết vì các bạn kia bị gạch hết rồi.', gift: 'Quà ở hộp nào?', open: 'Con biết vì các hộp kia bị loại hết rồi.', each: 'Mỗi bạn ăn một loại bánh khác nhau.', known: 'Con biết vì mình loại dần từng bánh.',
    sure: 'Chắc chắn: lần nào cũng được.', never: 'Không thể: không bao giờ được.', seen: 'Con biết vì con đã xem hết bánh trong túi.',
    fill: 'Con chạm chấm cam để lấp đầy khung mười.', full: 'Khung mười chưa đầy. Con nhìn ô còn trống nhé.', invQ: 'Phép cộng nào giúp con biết điều này?', invW: 'Con tìm phép cộng có đủ ba số giống phép trừ.', talk: 'Con nói theo mình nhé.',
  };
  // câu mới của câu chuyện
  const T = {
    toi: 'Con tới kệ ngọc tìm manh mối nhé.', mieng: 'Eo ơi, trên kệ có một vũng nước miếng!', thu: 'Con cho từng khối in thử lên cát nhé.', chi: 'Có sợi chỉ đỏ! Nó dẫn tới tủ đồ hoá trang.',
    nha: 'Cả nhà Gấu Mèo giống nhau quá! Ai mới đúng nhỉ?', doi: 'Ba nhân chứng đói quá, chưa kể được.', banh: 'Con mang bánh tới cho từng bạn nhé.', hoi: 'Con tới gần nghe bạn ấy kể nhé.', ke: 'No rồi! Bọn mình thấy bạn Gấu Mèo đội mũ ở kia!',
    k1: 'Tớ tưởng viên ngọc là viên kẹo khổng lồ!', k2: 'Tớ liếm mãi, lưỡi xanh lè rồi này!', k3: 'Tớ gói ngọc thành quà để xin lỗi cô rồi.', di: 'Con chạy tới Xưởng Robot lấy quà nhé.',
    lan: 'Ối, viên ngọc lăn mất rồi! Con đuổi theo nhé!', chop: 'Bịch! Cả nhà Gấu Mèo chộp được rồi!', ve: 'Con mang ngọc về bảo tàng nhé.', khung: 'Khung mười đầy thì kệ ngọc mới mở.', dat: 'Kệ mở rồi! Con đặt ngọc lên nhé.',
    keo: 'Kẹo thật đây! Lần sau nhớ hỏi trước nhé.', cam: 'Kẹo này mới ngọt chứ! Cám ơn thám tử!',
  };
  const story = h => [`${h} ơi, viên ngọc của bảo tàng biến mất rồi!`, 'Con làm thám tử, phá vụ án này giúp cô nhé?'], end = 'Con giải thích hay quá! Thám tử nào cũng cần biết vì sao!';

  // ---------- hình vẽ
  // một mảnh tranh nằm trên sân: viền đậm ở dưới, màu ở trên
  const tile = (k, w, d, c) => p => { for (const [e, y, h, col] of [[.22, 0, .12, INK], [0, .02, .18, c]]) { if (k === 'tron') p.cyl(0, y, 0, (w + e) / 2, h, col, { seg: 26, flat: 1 }); else if (k === 'tam') p.roof(0, y + h / 2, d / 2 + e / 2, w + e * 2, d + e * 1.6, h, col, { rx: -PI / 2, flat: 1 }); else p.box(0, y, 0, w + e, h, d + e, col, { flat: 1 }); } };
  // hình dựng đứng, ngả về phía sau cho dễ nhìn: các điểm trong khung 100x100
  const plaque = (pts, open) => {
    const L = [], raw = pts.split(' '); let ctl = null; for (const s of raw) { const q = s[0] === 'Q', [x, y] = s.replace('Q', '').split(',').map(Number); if (q) { ctl = [x, y]; continue; } if (ctl) { const [a, b] = L[L.length - 1]; for (let i = 1; i <= 9; i++) { const t = i / 9; L.push([(1 - t) ** 2 * a + 2 * t * (1 - t) * ctl[0] + t * t * x, (1 - t) ** 2 * b + 2 * t * (1 - t) * ctl[1] + t * t * y]); } ctl = null; } else L.push([x, y]); }
    const V = L.map(([x, y]) => [(x - 50) * .029, (100 - y) * .029]);
    return p => {
      const e = [-.42]; p.cyl(0, 0, .25, 1.15, .12, '#8a5a34', { seg: 18 }); p.cyl(0, .1, .25, 1, .08, '#c98a4b', { seg: 18 });
      const cs = Math.cos(e[0]), sn = Math.sin(e[0]), at = (x, y, z) => [x, .22 + y * cs - z * sn, .35 + y * sn + z * cs];
      if (!open) { const s = new p.T.Shape(V.map(a => new p.T.Vector2(...a))), g = new p.T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: false }); p.raw(g, ...at(0, 0, -.11), 1, 1, 1, '#ffb93f', { rx: e[0], flat: 1 }); }
      const n = V.length, m = open ? n - 1 : n; for (let i = 0; i < m; i++) { const [a, b] = V[i], [c, d] = V[(i + 1) % n], w = Math.hypot(c - a, d - b), r = Math.atan2(d - b, c - a), T3 = p.T, bx = new T3.BoxGeometry(w + .12, open ? .26 : .13, open ? .26 : .3).rotateZ(r).translate((a + c) / 2, (b + d) / 2, 0); p.raw(bx, ...at(0, 0, 0), 1, 1, 1, open ? '#e8891c' : INK, { rx: e[0], flat: 1 }); }
    };
  };
  const block = { lap: p => { p.soft(0, 0, 0, 1.7, 1.7, 1.7, '#6ec6ff', { b: .06 }); }, tru: p => p.cyl(0, 0, 0, .9, 2, '#8fdc7a', { seg: 24, top: '#c8f5b8' }), non: p => p.cone(0, 0, 0, 1, 2.2, '#ffc93f', { seg: 24 }), hop: p => p.soft(0, 0, 0, 2.7, 1.2, 1.3, '#c7a5ff', { b: .06 }) };
  const print = (k, c) => p => (k === 'tron' ? p.disc(0, 0, .95, c, .08) : p.slab(0, 0, k === 'vuong' ? 1.75 : 2.75, k === 'vuong' ? 1.75 : 1.35, c, .08));
  const cloth = i => p => p.at(0, 0, 0, 0, q => {
    const c = i.white ? '#ffffff' : CO[i.k][1], d = i.white ? '#cfc6dc' : '#ffffff';
    if (i.t === 'ao') { q.soft(0, .1, 0, 1.15, 1.45, .55, c, { b: .16 }); for (const s of [-1, 1]) { q.soft(s * .78, .82, 0, .62, .62, .5, c, { b: .14, rz: s * .5 }); } q.ball(0, 1.54, .06, .27, INK, { seg: 10, sy: .35 }); for (const y of [.45, .8, 1.15]) q.ball(0, y, .29, .08, d, { seg: 7 }); }
    else if (i.t === 'quan') { q.soft(0, .95, 0, 1.15, .62, .6, c, { b: .12 }); for (const s of [-1, 1]) q.soft(s * .33, 0, 0, .5, 1.15, .56, c, { b: .1 }); q.box(0, 1.4, 0, 1.18, .17, .64, d); q.ball(0, 1.48, .34, .1, GOLD, { seg: 7 }); }
    else { q.ball(0, .28, 0, .86, c, { seg: 16, sy: .88 }); q.soft(0, .16, .82, 1.25, .13, .95, c, { b: .05 }); q.ball(0, 1.06, 0, .14, d, { seg: 8 }); q.box(0, .3, .8, .5, .36, .12, d); q.cyl(0, .12, 0, .89, .15, d, { seg: 18 }); }
  }, i.z === 'nho' ? .62 : 1.12);
  const paint = k => p => { p.cyl(0, 0, 0, .62, .95, '#b9c2cf', { seg: 16, r2: .72 }); p.cyl(0, .9, 0, .64, .1, CO[k][1], { seg: 16, flat: 1 }); p.ball(.5, .72, .45, .2, CO[k][1], { seg: 8, sy: 1.7 }); p.ball(-.15, .82, .66, .17, CO[k][1], { seg: 8, sy: 2 }); p.ring(0, .98, 0, .7, .05, '#7f8ea3', { seg: 14 }); };
  const giay = (big) => p => { const k = big ? 1 : .5; p.soft(0, 0, 0, 1.7 * k, 1.7 * k, .5, '#ffffff', { b: .12 }); for (const s of [-1, 1]) p.ball(s * .3 * k, 1.05 * k, .27, .13 * k, INK, { seg: 8 }); p.ball(0, .6 * k, .26, .2 * k, '#ff7aa2', { seg: 8, sy: .5, sz: .4 }); };      // khối mặt cười to, nhỏ: nhãn của hàng đồ to, đồ nhỏ
  const gem = p => { p.ball(0, .95, 0, .95, '#2f9bf5', { seg: 18, top: '#8fe0ff' }); p.ball(-.36, 1.42, .62, .2, '#ffffff', { seg: 8, sy: .7, sz: .5 }); p.ball(-.02, 1.6, .6, .09, '#ffffff', { seg: 6 }); for (let i = 0; i < 3; i++) p.ring(0, .95, 0, .94, .035, '#d4f4ff', { ry: i * PI / 3, seg: 24 }); p.ring(0, .95, 0, .94, .035, '#d4f4ff', { rx: PI / 2, seg: 24 }); };
  const stand = p => { p.cyl(0, 0, 0, 1.7, .3, '#17766b', { seg: 22 }); p.cyl(0, .3, 0, .85, .95, '#fffaf0', { seg: 18, r2: .7 }); p.cyl(0, 1.2, 0, 1.15, .22, GOLD, { seg: 22 }); p.cyl(0, 1.4, 0, .95, .07, '#7a4fd0', { seg: 20 }); }, drool = p => { p.disc(0, 0, .62, '#a9ecff', .06, { seg: 14 }); p.ball(.5, .02, .55, .3, '#a9ecff', { seg: 9, sy: .25 }); p.ball(.72, -.35, .85, .16, '#a9ecff', { seg: 8, sy: 2.3 }); p.ball(-.45, -.3, 1.02, .13, '#a9ecff', { seg: 8, sy: 2 }); };
  const CAKE = {
    dau: p => { p.roof(0, 0, 0, 1.7, 1.3, .9, '#ffe3b0', {}); p.box(0, 0, 0, 1.75, .26, .95, '#ff8fb1'); p.ball(0, 1.32, 0, .3, '#e8323f', { seg: 10, sy: 1.15 }); p.ball(0, 1.62, 0, .17, '#5cc54a', { seg: 6, sy: .4 }); for (const [x, y] of [[-.3, .55], [.3, .55], [0, .85]]) p.ball(x, y, .46, .09, '#e8323f', { seg: 6 }); },
    vong: p => { p.ring(0, .82, 0, .55, .3, '#d99a55', { seg: 18 }); p.ring(0, .82, .09, .55, .27, '#ff8fb8', { seg: 18 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(Math.cos(a) * .55, .82 + Math.sin(a) * .55, .36, .07, ['#ffe680', '#ffffff', '#6cd0ff'][i % 3], { seg: 5 }); } },
    quy: p => { p.cyl(0, .85, -.16, .84, .32, '#e2a64c', { rx: PI / 2, seg: 22 }); p.ring(0, .85, 0, .76, .1, '#c98a35', { seg: 22 }); for (const [x, y] of [[-.38, .55], [.36, .5], [0, .9], [-.42, 1.08], [.4, 1.12], [.02, 1.42]]) p.ball(x, y, .17, .13, '#4a2a1c', { seg: 7, sz: .6 }); },
  };
  const bag = l => p => { p.soft(0, 0, 0, 3.5, 3.5, .9, '#fff0d2', { b: .3 }); p.box(0, 3.3, 0, 2.5, .24, .8, RED); p.soft(0, 3.5, 0, 3, .55, .8, '#d8b98a', { b: .14 }); l.forEach((b, i) => p.at(i % 2 ? .78 : -.78, i < 2 ? 1.75 : .2, .62, 0, CAKE[b], .78)); };
  const THING = { mu: p => p.at(0, -.55, 0, 0, cloth({ t: 'mu', k: 'do', z: 'to', white: 1 }), .8), kinh: p => { for (const s of [-1, 1]) { p.ring(s * .37, 0, 0, .3, .075, INK, { seg: 16 }); p.cyl(s * .37, 0, -.03, .27, .04, '#8fd9ff', { rx: PI / 2, seg: 14 }); } p.box(0, -.04, 0, .16, .09, .08, INK); }, bong: p => ball(p, 0, 0, 0, .56) };
  const ball = (p, x, y, z, r) => { p.ball(x, y, z, r, '#ff8a2e', { seg: 14 }); p.ring(x, y, z, r * .98, r * .07, '#fffaf0', { seg: 16 }); p.ring(x, y, z, r * .98, r * .07, '#fffaf0', { seg: 16, ry: PI / 2 }); };
  // biển tròn trên cọc: vòng xanh là "có", vòng đỏ gạch chéo là "không"
  const sign = (draw, yes, h = 3.5, s = 1) => p => { p.cyl(0, 0, 0, .09, h, '#8a5a34', { seg: 7 }); p.at(0, h + .5, 0, 0, q => { q.cyl(0, 0, -.12, 1.12, .12, yes ? '#36b04a' : RED, { rx: PI / 2, seg: 26 }); q.cyl(0, 0, -.02, .92, .1, '#ffffff', { rx: PI / 2, seg: 26 }); q.at(0, 0, .28, 0, draw); if (yes) { q.box(.68, -.98, .5, .2, .5, .16, '#36b04a', { rz: .7 }); q.box(1.0, -1, .5, .2, 1, .16, '#36b04a', { rz: -.6 }); } else q.raw(new q.T.BoxGeometry(2, .19, .14).rotateZ(PI / 4), 0, 0, .78, 1, 1, 1, RED, { flat: 1 }); }, s); };
  const HOP = {
    tron: p => { const c = HC.tron; p.cyl(0, 0, 0, 1.1, 1.3, c, { seg: 24 }); p.cyl(0, 1.3, 0, 1.2, .3, '#ffd0d6', { seg: 24 }); bow(p, 1.6); }, vuong: p => { p.soft(0, 0, 0, 2, 1.4, 2, HC.vuong, { b: .06 }); p.soft(0, 1.35, 0, 2.2, .32, 2.2, '#c3e0ff', { b: .06 }); p.box(0, 0, 0, .34, 1.7, 2.24, '#ffffff'); bow(p, 1.68); },
    tam: p => { p.roof(0, 0, 0, 2.7, 2.2, 1.6, HC.tam); p.roof(0, .18, 0, 2.05, 1.66, 1.68, '#fff0a8'); bow(p, 2.1); }, tim: p => { const c = HC.tim; for (const s of [-1, 1]) p.cyl(s * .56, 1.5, -.65, .72, 1.3, c, { rx: PI / 2, seg: 20 }); p.raw(new p.T.BoxGeometry(1.5, 1.5, 1.3).rotateZ(PI / 4), 0, 1.06, 0, 1, 1, 1, c); p.at(0, .12, .72, 0, q => bow(q, 1.2), .95); },
  };
  const bow = (p, y) => { for (const s of [-1, 1]) p.ball(s * .36, y + .16, 0, .34, '#ffffff', { seg: 9, sy: .7, sz: .6, rz: s * .4 }); p.ball(0, y + .12, 0, .17, GOLD, { seg: 8 }); };
  const lolly = p => { p.cyl(0, 0, 0, .07, 1.3, '#ffffff', { seg: 6 }); p.cyl(0, 1.75, -.1, .62, .2, '#ff8fc0', { rx: PI / 2, seg: 20 }); for (const [r, c] of [[.5, '#ffffff'], [.31, '#6cd0ff'], [.12, '#ffd23f']]) p.ring(0, 1.75, .11, r, .06, c, { seg: 18 }); };
  // Gấu Mèo: mặt nạ đen, đuôi vằn; giống hệt nhau, chỉ khác mũ, kính, bóng. o: { hat: màu, big, kinh, bong, luoi, keo }
  const coon = (o = {}) => ({
    kind: 'fox', color: '#a3a7b8', top: '#7fd3b2', bottom: '#4b8f78', belly: '#fff3df', tail: false,
    extraHead(p) {
      for (const s of [-1, 1]) { p.ball(s * .25, .62, .42, .23, '#3d3752', { seg: 10, sz: .7, sy: .8, rz: s * .3 }); p.ball(s * .23, .63, .57, .125, '#ffffff', { seg: 9 }); p.ball(s * .21, .63, .67, .07, INK, { seg: 7 }); p.ball(s * .36, 1.02, .08, .13, '#ffb3c4', { seg: 6 }); p.ball(s * .27, .85, .47, .1, '#ffffff', { seg: 7, sy: .5 }); }
      if (o.hat) { const k = o.nho ? .58 : 1; p.ball(0, .98, 0, .62 * k, CO[o.hat][1], { seg: 14, sy: .75 }); p.soft(0, .98, .6 * k, .85 * k, .1, .62 * k, CO[o.hat][1], { b: .04 }); p.cyl(0, .97, 0, .64 * k, .11, '#ffffff', { seg: 14 }); p.ball(0, .98 + .48 * k, 0, .11, '#ffffff', { seg: 7 }); }
      if (o.kinh) { for (const s of [-1, 1]) p.ring(s * .25, .63, .76, .23, .055, '#ff4fa0', { seg: 14 }); p.box(0, .61, .78, .1, .06, .05, '#ff4fa0'); }
      if (o.luoi) { p.soft(0, -.12, .72, .26, .46, .1, '#2f8ff5', { b: .05 }); p.ball(0, -.1, .74, .14, '#2f8ff5', { seg: 8, sz: .6 }); }
    },
    extraBody(p) { for (let i = 0; i < 6; i++) p.ball(.16 * i, .62 + i * .13, -.5 - i * .12, .27 - Math.abs(i - 2) * .025, i % 2 ? '#3d3752' : '#a3a7b8', { seg: 8 }); if (o.bong) ball(p, 0, .84, .74, .44); if (o.keo) p.at(.62, .35, .45, 0, lolly, .8); },
  });
  const WIT = { meo: { kind: 'cat', top: '#ff9fc4', bottom: '#b05fc9' }, tho: { kind: 'rabbit', top: '#6cb8ff', bottom: '#3f6fd8' }, gau: { kind: 'bear', top: '#ffd23f', bottom: '#c98a2e' } };

  async function steps(m, lv) {
    const B = C.blocks.museum, R = C.blocks.robot, X = B.x, Z = B.z + 8, Pl = C.player, W = C.W, L1 = lv === 1, cu = m.npc('nmuseum');      // X, Z: giữa sân chơi
    const an = W.npcs.filter(n => ['nmuseum1', 'nmuseum2', 'nmuseum3'].includes(n.id)); an.forEach(n => { n.hidden = true; }); m.clean(() => an.forEach(n => { n.hidden = false; }));      // tránh che nhãn và biển
    const hold = () => { if (!Pl.frozen) C.freeze(true); }, free = () => { m.shot(null); while (Pl.frozen) C.freeze(false); };
    m.clean(() => { if (cu) { cu.x = cu.home.x; cu.z = cu.home.z; cu.yaw = cu.home.yaw; } });
    const guest = (look, x, z, face = 0) => { const r = m.prop(() => { }, x, 0, z), v = C.villager(look), k = t => v.pose(r.anim, t); r.g.add(v.g); r.anim = 'idle'; r.g.rotation.y = face; W.ticks.add(k); const rm = r.remove; r.remove = () => { W.ticks.delete(k); rm(); }; m.clean(() => W.ticks.delete(k)); r.go = async (tx, tz, ms = 1200, arc = 0) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms, arc); r.g.rotation.y = 0; r.anim = 'idle'; }; return r; };
    const hop = r => m.tween(520, u => { r.g.position.y = r.y0 + Math.abs(Math.sin(u * PI * 2)) * .7; });

    // đọc từng câu, câu nào nói về vật nào thì vật đó nhún lên: [câu | [câu, vật | [vật…]]]
    const doc = async l => { for (const x of l) { const [c, v] = [].concat(x).length > 1 ? x : [[].concat(x)[0]]; [].concat(v || []).forEach(r => hop(r).catch(() => { })); await m.say(c); } };

    // ---------- cầm từng món, mang tới chỗ khác. slots: [{ x, z, build?, fix?, r? }], items: [{ build, at: chỗ bắt đầu, ok: chỗ đúng }]; x, z tính từ giữa sân
    const mang = q => {
      const { slots, items } = q; let held = null; items.forEach(i => { i.p = m.prop(i.build, X + slots[i.at].x, slots[i.at].home ? .1 : .24, Z + slots[i.at].z, { shadow: false }); i.s = i.at; });
      const inn = s => items.find(i => i.s === s && i !== held), put = (i, s, ms = 420, arc = 1.6) => { i.s = s; i.p.g.visible = true; return i.p.move(X + slots[s].x, slots[s].home ? .1 : .24, Z + slots[s].z, ms, arc); };
      const down = i => { i.p.x = Pl.x; i.p.z = Pl.z; i.p.y0 = 2.4; }, take = i => { held = i; i.p.g.visible = false; m.carry({ build: i.build }); }, drop = () => { const i = held; held = null; m.carry(null); return i; };
      const act = async s => { const c = inn(s); if (c && slots[s].fix) { G.sfx('wrong'); await hop(c.p); return; } if (!held) { if (c) take(c); return; } const h = drop(); if (c) take(c); down(h); await put(h, s); };
      const bad = () => items.find(i => i.s !== i.ok && i.ok != null);
      const reset = () => { if (held) drop(); items.forEach(i => { if (i.s !== i.ok || q.ca || !i.p.g.visible) put(i, i.at, 300).catch(() => { }); }); };
      return m.make({
        key: q.key, label: q.label, skill: q.skill, okAt: q.okAt, shot: q.shot, ask: q.ask, brief: typeof q.brief === 'function' ? e => q.brief(e.i) : q.brief, after: q.after,
        build(api) { slots.forEach((s, n) => api.pad(s.x, s.z, '', () => act(n), { pad: false, r: s.r || (s.home ? 1.3 : 2), build: s.build || (p => { p.cyl(0, -.08, 0, 1.15, .14, '#fffaf0', { seg: 18 }); p.cyl(0, 0, 0, .95, .1, '#ffb98a', { seg: 18, flat: 1 }); }) })); },
        check() { if (held) { const h = drop(); down(h); put(h, h.s).catch(() => { }); } const b = bad(); return !b || { i: b, un: slots[b.s].home }; }, reset, wrong() { items.forEach(i => put(i, i.ok == null ? i.at : i.ok, 60, 0).catch(() => { })); q.wrong((i, s) => put(items[i], s, 60, 0).catch(() => { })); },
        async solve(fast) { for (const i of items) if (i.ok != null && i.s !== i.ok) { if (!fast) G.sfx('pop'); await put(i, i.ok, fast ? 60 : 800); } }, explain: async e => { hop(e.i.p).catch(() => { }); await doc(q.explain(e.i, e.un)); },
      }).then(r => ({ r, items, clear() { items.forEach(i => i.p.remove()); } }));
    };

    // ---------- mở đầu: kệ ngọc trống trơn, còn vũng nước miếng
    let kx = X + 9.7, kz = B.z - .4; const ke = m.prop(stand, kx, 0, kz), mieng = m.prop(drool, kx, 1.45, kz, { shadow: false });
    await m.go({ x: kx - 1.6, z: kz + 3 }, { say: T.toi, icon: '🔍', r: 1.8 }); hold(); m.shot({ x: kx, z: kz, y: 1.5, yaw: 0, dist: 7.5, pitch: .42 }); G.sfx('pop'); await m.say(T.mieng); free();

    // ---------- HỒI 1: hình
    if (L1) {
      const id = one(Object.keys(ART)), kinds = Object.keys(NAME), s = one(kinds.filter(k => ART[id].filter(a => a[0] === k).length > 1)), nen = m.prop(p => { p.slab(0, -1.7, 18.6, 11.8, '#8a5a34', .05); p.slab(0, -1.7, 18, 11.2, '#eaf7ff', .09); }, X, 0, Z, { shadow: false }), xong = [], laid = [];
      const items = ART[id].map(([k, x, z, w, d, c]) => ({ ok: k === s, k, px: X + x, pz: Z + z, w, d, y: 2, build: tile(k, w, d, c) }));
      const ghep = () => { W.pads.forEach(t => { if (t.o && t.o.px != null) { t.to(t.o.px, t.o.pz); t.pad.y0 = .16; t.pad.g.position.y = .16; } }); };      // các mảnh nằm đúng chỗ trong tranh
      await m.collect({ key: `tranh-${s}`, label: `Tìm ${NAME[s]} trong tranh`, skill: 'toan.hinh', spots: items.map(i => ({ x: i.px, z: i.pz })), items, shot: { x: X, z: Z - .4, y: 1, yaw: 0, dist: 21, pitch: .86 }, ask: () => { ghep(); return m.say(findL(s)); },
        explain: t => [isL(t.k), FACT[s]], brief: t => isL(t.k), found: t => { xong.push(m.prop(tile(t.k, t.w, t.d, GOLD), t.px, .04, t.pz, { shadow: false })); return hop(xong[xong.length - 1]); }, after: P.found }); laid.push(nen, ...xong); laid.forEach(r => r.remove());
    } else if (lv === 2) {
      const s = one(['tam', 'vuong']), ws = s === 'tam' ? ['ho', 'cong', 'bon'] : ['ho', 'cong', 'dai', 'bep'], one1 = ws.map(w => one(FAKE[s].filter(f => f[0] === w))), rest = some(FAKE[s].filter(f => !one1.includes(f)), 5 - ws.length);
      await m.collect({ key: 'gia-' + s, label: `Tìm ${NAME[s]} thật, loại hình giả`, skill: 'toan.hinh', items: [...some(REAL[s], 3).map(a => ({ ok: true, build: plaque(a) })), ...[...one1, ...rest].map(([w, a, o]) => ({ ok: false, w, build: plaque(a, o) }))].map(i => ({ ...i, y: 3 })), spots: G.shuffle([[-8.4, -4.8], [-3.9, -4.8], [.6, -4.8], [5.1, -4.8], [-7, 1], [-2.4, 1], [2.3, 1], [7, 1]]).map(([x, z]) => ({ x: X + x, z: Z + z })),
        shot: { x: X, z: Z - .6, y: 1.6, yaw: 0, dist: 21, pitch: .56 }, ask: P['fake_' + s], explain: t => [WHY[t.w], FACT[s]], brief: t => WHY[t.w], after: STILL[s] });
    } else {
      const [f, s, no] = one(PRINT), ks = G.shuffle([s, ...no]), sand = m.prop(p => { p.slab(0, 0, 15.4, 5, '#c9985a', .06); p.slab(0, 0, 14.6, 4.2, '#f6d79a', .1); }, X, 0, Z - 5, { shadow: false }), la = m.prop(print(f, '#a8733a'), X - 4, .06, Z - 5, { shadow: false }), bl = {}; let last = null, dau = null;
      const hoi = m.label('<div class="CT-c item">❓</div>', { x: X - 4, y: 1.6, z: Z - 6.4 }, { far: 300, ref: 20, max: 1 });
      const inn = async (k, ms = 620) => { last = k; if (dau) dau.remove(); dau = null; const b = bl[k]; await b.move(X + 4, .1, Z - 5, ms, 2.6); G.sfx('pop'); dau = m.prop(print(MARK[k], '#a8733a'), X + 4, .06, Z - 5, { shadow: false }); await m.nap(ms / 2); await b.move(X + b.hx, .05, Z - .6, ms, 2.6); };
      ks.forEach((k, i) => { bl[k] = m.prop(block[k], X + (i - 1) * 5.4, .05, Z - .6); bl[k].hx = (i - 1) * 5.4; });
      await m.make({ key: `dau-${f}-${s}`, label: `Dấu ${NAME[f]} do khối nào in ra`, skill: 'toan.hinh', build(api) { ks.forEach((k, i) => api.pad((i - 1) * 5.4, 1.7, '', () => inn(k), { r: 1.6 })); },
        check: () => last === s || { k: last }, reset: () => { last = null; if (dau) { dau.remove(); dau = null; } }, wrong: () => { inn(no[0], 60).catch(() => { }); }, solve: fast => inn(s, fast ? 60 : 900), ask: [footL(f), P.foot, T.thu], explain: e => (e.k ? [FOOT[e.k], footL(f)] : [T.thu]), after: () => m.say(FOOT[s]) });
      [sand, la, hoi, dau, ...Object.values(bl)].forEach(r => r && r.remove());
    }

    // ---------- HỒI 2: tủ đồ hoá trang theo hàng, theo cột; món còn thiếu chính là món bạn bí mật đang mang
    const rd = lv === 3 ? 'z' : 't', rows = lv === 3 ? ZS : [one(['ao', 'quan']), 'mu'], cols = some(CS, L1 ? 2 : 3), nc = cols.length, mk = one(cols), mr = lv === 3 ? one([0, 1]) : rows.indexOf('mu'), mc = cols.indexOf(mk);
    const cx = c => (c - (nc - 1) / 2) * 4.1 + (L1 ? .6 : .9), cz = r => -7 + r * 3.7, item = (r, c) => (rd === 't' ? { t: rows[r], k: cols[c], z: 'to' } : { t: 'mu', k: cols[c], z: rows[r] }), nm = i => (rd === 't' ? nameT(i) : nameZ(i)), all = rows.flatMap((_, r) => cols.map((_, c) => [r, c])), miss = item(mr, mc);
    const tu = m.prop(p => { const w = nc * 4.1 + .7, x = L1 ? .6 : .9; p.soft(x, 0, -5.15, w, .1, 8.1, '#8a5a34', { b: .06 }); p.box(x, .1, -9.1, w, 1, .3, '#a86d38'); for (const s of [-1, 1]) p.box(x + s * w / 2, .1, -5.15, .3, .45, 8.1, '#a86d38'); }, X, 0, Z, { shadow: false });
    const nhan = [...cols.map((k, c) => m.prop(paint(k), X + cx(c), .9, Z - 9.15, { shadow: false, s: 1.15 })), ...rows.map((v, r) => m.prop(rd === 't' ? p => { p.cyl(0, 0, 0, .8, .25, '#a86d38', { seg: 16 }); p.at(0, .25, 0, 0, cloth({ t: v, z: 'to', white: 1 }), 1.05); } : p => { p.cyl(0, 0, 0, .95, .25, '#a86d38', { seg: 16 }); p.at(0, .25, 0, 0, giay(v === 'to')); }, X + cx(0) - 3.7, 0, Z + cz(r)))];
    const o1 = p => { p.box(0, .12, 0, 3.7, .06, 3.35, '#fff3dc', { flat: 1 }); p.box(0, .16, 0, 3.3, .06, 2.95, '#ffe0b0', { flat: 1 }); }, cell = ([r, c]) => ({ x: cx(c), z: cz(r), r: 1.85, build: o1, rc: [r, c] }), idx = (r, c) => r * nc + c;
    const chi = m.prop(p => { for (let i = 0; i < 26; i++) p.ball(9.2 - i * .72, .08, -7.4 + Math.sin(i * .5) * .5 + i * .52, .13, RED, { seg: 5 }); }, X, 0, Z, { shadow: false });
    await m.go({ x: X - 8.8, z: Z + 5.4 }, { say: T.chi, icon: '🧵', r: 1.8 }); chi.remove(); let do1;
    const hang = r => [rowS(rd, rows[r]), nhan[nc + r]], cot = c => [colS(cols[c]), nhan[c]];
    const sai = i => { const [r, c] = i.rc, [a, b] = [Math.floor(i.s / nc), i.s % nc]; return r !== a ? hang(a) : cot(b); };
    if (lv < 3) {
      const rest = G.shuffle(all.filter(([r, c]) => r !== mr || c !== mc)), fix = L1 ? 0 : 1, homes = [-7.6, 7.6, -4, 4], slots = [...all.map(cell), ...homes.slice(0, rest.length - fix).map(x => ({ x, z: 3.9, home: 1 }))];
      const items = rest.map(([r, c], i) => { const ok = idx(r, c), it = item(r, c); if (i >= rest.length - fix) slots[ok].fix = 1; return { ...it, rc: [r, c], build: cloth(it), at: i >= rest.length - fix ? ok : nc * 2 + i, ok }; });
      do1 = await mang({ key: `xep-t-2x${nc}`, label: `Xếp ${rest.length} món vào tủ: loại và màu`, skill: 'toan.phanloai', slots, items, okAt: [10, 1], wrong: put => put(0, idx(mr, mc)), ask: r => doc(L1 && !r ? [hang(0), cot(0), P.put] : [P.two, P.put]), explain: (i, un) => (un ? [P.put] : [nm(i), sai(i), P.no]), brief: P.two, after: P.why });
    } else {
      // một món nằm sai ô: ô đúng của nó đang trống, và món bị mượn vốn ở ô ấy
      const [wr, wc] = one(all.filter(([r, c]) => (r === mr) !== (c === mc))), items = all.filter(([r, c]) => r !== mr || c !== mc).map(([r, c]) => { const w = r === wr && c === wc, it = item(r, c); return { ...it, rc: [r, c], build: cloth(it), at: w ? idx(mr, mc) : idx(r, c), ok: idx(r, c) }; });
      const wi = items.findIndex(i => i.at !== i.ok), ghi = items[wi].at;
      do1 = await mang({ key: 'sai-z', label: 'Tìm món sai ô: cỡ và màu', skill: 'toan.phanloai', slots: all.map(cell), items, ca: 1, okAt: [10, 1], wrong: put => { put(wi, ghi); }, ask: [P.bug, P.two, P.put], explain: i => [nm(i), sai(i), [P.home, [nhan[i.rc[1]], nhan[nc + i.rc[0]]]]], brief: e => doc([nm(e), [P.home, [nhan[e.rc[1]], nhan[nc + e.rc[0]]]]]), after: P.why });
      nhan.forEach((r, i) => { r.move(r.x + (i % 2 ? 14 : -14), 5, r.z - 6, 900, 2).then(() => r.remove()).catch(() => { }); }); G.sfx('pop');
    }
    // ô còn trống: món nào đang vắng mặt?
    const other = 1 - mr, hoi = m.label('<div class="CT-c item">❓</div>', { x: X + cx(mc), y: .1, z: Z + cz(mr) + .5 }, { far: 300, ref: 20, max: 1 }), opts = [[mr, mc], [mr, one(cols.map((_, i) => i).filter(i => i !== mc))], [other, mc]].map(([r, c], i) => ({ ok: !i, i: item(r, c), row: r === mr, y: 3, build: p => p.at(0, .22, -.25, 0, cloth(item(r, c)), 1.05) }));
    const all0 = m.prop(p => { for (const [r, c] of all) p.at(cx(c), 0, cz(r), 0, o1); }, X, 0, Z, { shadow: false }), con1 = f => do1.items.filter(f).map(i => i.p), goi = lv === 3 ? [[P.row, con1(i => i.rc[0] === mr)], [P.colu, con1(i => i.rc[1] === mc)]] : [hang(mr), cot(mc)];
    await m.choose({ key: `trong-${miss.t}-${miss.k}-${miss.z}`, label: `Ô trống: ${nm(miss).slice(7, -1)}`, skill: 'toan.phanloai', at: { x: X, z: Z + 4 }, gap: 6, shot: { x: X, z: Z + .8, y: 1.2, dist: 22.5, pitch: .78 }, options: opts, ask: r => doc(lv === 3 ? [P.rav] : L1 && !r ? [goi[0], P.gap] : [P.gap]), explain: o => doc([nm(o.i), goi[o.row ? 1 : 0], P.no]), brief: () => doc(goi),
      after: async () => { hoi.remove(); const g = m.prop(cloth(miss), X + cx(mc), 4, Z + cz(mr), { shadow: false }); await g.move(g.x, .2, g.z, 500); G.sfx('star'); await m.say([nm(miss), clueS('mu', true)]); await g.move(g.x, 7, g.z, 300); g.remove(); } });
    [tu, all0, ...nhan].forEach(r => r.remove()); do1.clear();

    // ---------- HỒI 3: loại trừ dần
    const hat = { hat: miss.k, nho: miss.z === 'nho' }; let bi;
    if (lv < 3) {
      const [u, v] = G.shuffle(['kinh', 'bong']), ok = L1 ? ['mu'] : ['mu', v], oth = L1 ? [['mu', u], [v]] : [['mu', u, v], ['mu'], [v], [u]], clues = L1 ? [['mu', true], [u, false]] : [['mu', true], [u, false], [v, true]], list = G.shuffle([ok, ...oth]), n = list.length, w = n > 3 ? 4.1 : 6, px = i => (i - (n - 1) / 2) * w - (n > 3 ? 1.2 : 0), k = list.indexOf(ok), off = list.map(() => false), X3 = [];
      const row = list.map((a, i) => guest(coon({ ...(a.includes('mu') ? hat : {}), kinh: a.includes('kinh'), bong: a.includes('bong') }), X + px(i), Z - 4.4)), bien = clues.map(([t, y], i) => m.prop(sign(THING[t], y, 4.2, 1.35), X + (i - (clues.length - 1) / 2) * 4.6, 0, Z - 7.4));
      const set = (i, on) => { off[i] = on; if (X3[i]) { X3[i].remove(); X3[i] = null; } if (on) X3[i] = m.prop(p => { for (const s of [-1, 1]) p.raw(new p.T.BoxGeometry(2.1, .34, .2).rotateZ(s * PI / 4), 0, 1.35, 0, 1, 1, 1, RED, { flat: 1 }); }, X + px(i), 0, Z - 3.45, { shadow: false }); row[i].anim = on ? 'wave' : 'idle'; };
      const tell = i => { if (i === k) return [P.lost]; const j = clues.findIndex(([t, y]) => list[i].includes(t) !== y), [t, y] = clues[j]; return [[clueS(t, y), bien[j]], isS(t, !y)]; };
      await m.go({ x: X, z: Z + 4.4 }, { say: T.nha, icon: '🦝', r: 1.8 });
      await m.make({ key: `ban-${clues.map(([t, y]) => (y ? '' : 'k') + t).join('-')}`, label: `Tìm bạn bí mật theo ${clues.length} gợi ý`, skill: 'toan.suyluan', okAt: [10, 2], shot: { z: -1.4, y: 2.4, dist: 21, pitch: .42 }, build(api) { row.forEach((r, i) => api.pad(px(i), -2, '', () => set(i, !off[i]), { r: 1.5, color: '#ffd97a' })); },
        check() { if (off[k]) return { i: k }; const i = off.findIndex((v, j) => !v && j !== k); return i < 0 || { i }; }, reset() { off.forEach((v, i) => { if (i === k) set(i, false); }); }, wrong() { off.forEach((_, i) => set(i, i === (k ? 0 : 1) ? false : i !== k)); }, async solve(fast) { for (let i = 0; i < n; i++) if (off[i] !== (i !== k)) { set(i, i !== k); if (!fast) { G.sfx('pop'); await m.nap(500); } } },
        ask: r => { const g = clues.map((c, j) => [clueS(...c), bien[j]]); return doc([...(r ? g : g.slice(1)), P.cross]); }, explain: async r => { hop(row[r.i]).catch(() => { }); await doc(tell(r.i)); }, after: () => { hop(row[k]).catch(() => { }); return m.say(P.left); } });
      X3.forEach(r => r && r.remove()); bien.forEach(r => r.remove()); row.forEach((r, i) => { if (i !== k) r.go(X + (px(i) < px(k) ? -20 : 20), Z - 3, 1500).then(() => r.remove()).catch(() => { }); }); bi = row[k];
    } else if (Math.random() < .5) {
      // túi bánh: chắc chắn hay không thể. Bốn cái bánh trong túi nhìn thấy hết
      const ps = G.shuffle(Object.keys(PET)), want = one(['sure', 'never']), [b, o1, o2] = G.shuffle(Object.keys(BN)), who = ps.map((k, i) => guest(WIT[k], X + [-3.1, 3.1, 9.3][i], Z - 5));
      const TUI = { sure: [b, b, b, b], never: one([[o1, o1, o1, o1], [o1, o2, o1, o2]]), may: one([[b, o1, b, o1], [b, o1, o2, b], [o1, b, o2, o1]]) };
      await m.go({ x: X, z: Z + 4.4 }, { say: T.doi, icon: '🍰', r: 1.8 });
      await m.choose({ key: `chontui-${want}-${b}`, label: `Chọn túi ${want === 'sure' ? 'chắc chắn' : 'không thể'} lấy được ${BN[b]}`, skill: 'toan.suyluan', at: { x: X, z: Z + 2 }, gap: 6.2, shot: { x: X, z: Z - 1.6, y: 2.4, dist: 20, pitch: .4 }, options: ['sure', 'never', 'may'].map(k => ({ ok: k === want, k, y: 4.4, build: g => g.at(0, .1, -1.6, 0, bag(TUI[k])) })),
        ask: () => m.say(want === 'sure' ? [P.sure, whichS.sure(b)] : [petS(ps[1], b), P.never, whichS.never(b)]), explain: o => [bagS[o.k](b), P[want]], after: () => m.say([bagS[want](b), P.seen]) });
      who.forEach(w => { w.anim = 'cheer'; }); G.sfx('star'); bi = guest(coon(hat), X + 19, Z - 1); bi.go(X + 7.6, Z + 1.4, 1500).catch(() => { }); await m.say(T.ke, '🐱'); who.forEach(w => w.go(w.x - 22, w.z, 1800).then(() => w.remove()).catch(() => { }));
    } else {
      const [p, q, r] = G.shuffle(Object.keys(PET)), [a, b, d] = G.shuffle(Object.keys(BN)), clues = [[p, a], [p, b], [q, a]], sol = { [p]: d, [q]: b, [r]: a }, ps = G.shuffle([p, q, r]), px = i => (i - 1) * 6.2, bs = G.shuffle([a, b, d]);
      const who = ps.map((k, i) => guest(WIT[k], X + px(i), Z - 5.4)), bien = clues.map(([k, c], j) => { const i = ps.indexOf(k), two = k === p; return m.prop(sign(g => g.at(0, -.62, 0, 0, CAKE[c], .78), false, 3.4, 1.05), X + px(i) + (two ? (j ? 1.35 : -1.35) : 0), 0, Z - 6.3); });
      const slots = [...ps.map((k, i) => ({ x: px(i), z: -2.6, r: 1.8, build: g => { g.cyl(0, -.08, 0, 1.6, .16, INK, { seg: 22 }); g.cyl(0, 0, 0, 1.45, .14, '#ffffff', { seg: 22, flat: 1 }); g.cyl(0, .06, 0, 1.05, .1, '#cfe9ff', { seg: 22, flat: 1 }); } })), ...bs.map((_, i) => ({ x: [-6, 0, 6][i], z: [1.4, .9, 1.4][i], home: 1 }))];
      await m.go({ x: X, z: Z + 4.4 }, { say: [T.doi, P.each], icon: '🍰', r: 1.8 }); const items = bs.map((c, i) => ({ c, build: CAKE[c], at: 3 + i, ok: ps.findIndex(k => sol[k] === c) }));
      const lam = await mang({ key: `an-${ps.map(k => k + sol[k]).join('-')}`, label: 'Ba bạn, ba bánh: loại trừ theo gợi ý', skill: 'toan.suyluan', slots, items, okAt: [10, 3.4], shot: { z: -1.6, y: 2.4, dist: 21.5, pitch: .5 }, wrong: put => { const i = items.findIndex(t => t.c === d), j = items.findIndex(t => t.c === a), si = items[i].ok, sj = items[j].ok; put(i, sj); put(j, si); },
        ask: () => doc([...clues.map((c, j) => [petS(...c), bien[j]]), T.banh]), explain: () => { const j = clues.findIndex(([k, c]) => items.find(t => t.c === c).s === ps.indexOf(k)); return j < 0 ? [P.each, T.banh] : [[petS(...clues[j]), bien[j]], P.each]; }, after: P.known });
      who.forEach(w => { w.anim = 'cheer'; }); lam.clear(); G.sfx('star'); bien.forEach(r => r.remove()); bi = guest(coon(hat), X + 19, Z - 1); bi.go(X + 7.6, Z + 1.4, 1500).catch(() => { }); await m.say(T.ke, '🐱'); who.forEach(w => w.go(w.x - 22, w.z, 1800).then(() => w.remove()).catch(() => { }));
    }
    // ---- Gấu Mèo lè cái lưỡi xanh
    await m.go({ x: bi.x + (bi.x > X ? -3.3 : 3.3), z: bi.z + 2.2 }, { say: T.hoi, icon: '❗', r: 1.6 }); hold(); m.shot({ x: bi.x, z: bi.z, y: 1.9, yaw: 0, dist: 7.6, pitch: .22 }); bi.anim = 'talk'; await m.say(T.k1, COON);
    const { x: bx, z: bz } = bi; bi.remove(); bi = guest(coon({ ...hat, luoi: 1 }), bx, bz); G.sfx('pop'); hop(bi).catch(() => { }); m.shot({ x: bx, z: bz, y: 2, yaw: 0, dist: 5.4, pitch: .12 }); await m.say(T.k2, COON); m.shot({ x: bx, z: bz, y: 1.9, yaw: 0, dist: 7.6, pitch: .22 }); await m.say(T.k3, COON); bi.go(bx, bz + 26, 2200).catch(() => { }); free();
    await m.go('robot', { say: T.di, icon: '🎁' }); bi.remove();

    // ---------- hộp quà ở Xưởng Robot
    const rx = R.x, rz = R.z + 8; let hk = one(Object.keys(HN)), ox = rx; bi = guest(coon({ ...hat, luoi: 1 }), rx + 9.4, rz - 1.5, -.7); const lay = { after: async () => { const s = W.pads.find(p => p.o && p.o.ok && p.o.h); if (s) ox = s.x; } };
    if (lv === 2) {
      const hs = some(Object.keys(HN), 3), no = hs.slice(1), bien = no.map((h, i) => m.prop(sign(g => g.at(0, -.6, 0, 0, HOP[h], .56), false, 3.6, 1.15), rx + (i ? 2.4 : -2.4), 0, rz - 7)); hk = hs[0];
      await m.choose({ key: 'hop-' + hk, label: `Tìm quà: hai gợi ý, quà ở ${HN[hk]}`, skill: 'toan.suyluan', at: 'robot', gap: 6, shot: { x: rx, z: rz - .4, y: 2.4, dist: 19.5, pitch: .42 }, options: hs.map((h, i) => ({ ok: !i, h, y: 3.6, build: g => g.at(0, .2, -.3, 0, HOP[h]) })), ask: () => doc([...no.map((h, i) => [notH(h), bien[i]]), P.gift]), explain: o => doc([[notH(o.h), bien[no.indexOf(o.h)]]]), after: async () => { await lay.after(); await m.say(P.open); } }); bien.forEach(r => r.remove());
    } else if (lv === 3) {
      const [t, a] = one(SUB), d = t - a, hs = some(Object.keys(HN), 3), bang = m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 2.6, 0, -.25, .15, 5.6, '#8a5a34', { seg: 7 }); p.sign(0, 5, .1, `${t} − ${a} = ${d}`, { w: 6.4, h: 1.7, bg: '#fffaf0', frame: '#ff8fab' }); }, rx, 0, rz - 7); hk = hs[0];
      await m.choose({ key: `nguoc-${t}-${a}`, label: `Phép cộng giúp biết ${t} − ${a}`, skill: 'toan.visao', at: 'robot', gap: 6.4, shot: { x: rx, z: rz - .4, y: 2.6, dist: 20, pitch: .4 }, options: [[d, a], [10, a], [d + 1, a]].map(([x, y], i) => ({ ok: !i, a: x, b: y, h: hs[i], y: 3.2, html: `<span style="font-size:52px">${x} + ${y}</span>`, cls: 'item', build: g => g.at(0, .2, -.3, 0, HOP[hs[i]]) })), ask: () => m.say([sub(t, a), P.invQ]), explain: o => [eq(o.a, o.b), P.invW], brief: () => inv(t, a), after: async () => { await lay.after(); await m.say(inv(t, a)); } }); bang.remove();
    }
    // hộp bật mở, viên ngọc tròn lăn đi mất
    const hz = rz - 3.5, bx2 = m.prop(HOP[hk], ox, .1, hz); if (L1) { await m.go({ x: ox + 1.8, z: hz + 2.6 }, { icon: '🎁', r: 1.7 }); }
    hold(); if (!L1) await m.walk(ox + 2.6, hz + 2.6); m.shot({ x: ox, z: hz + .6, y: 1.6, yaw: 0, dist: 10.5, pitch: .34 }); await m.tween(700, u => { bx2.g.rotation.z = Math.sin(u * 36) * .14; }); bx2.remove(); G.sfx('star'); const ng = m.prop(gem, ox, .3, hz, { sr: .9 }); let roll = 0; const quay = () => { if (roll) { ng.g.children[0].rotation.z -= roll; } }; W.ticks.add(quay); m.clean(() => W.ticks.delete(quay));
    if (ng.g.children[0]) { ng.g.children[0].geometry.translate(0, -.95, 0); ng.g.children[0].position.y = .95; }      // lăn quanh tâm quả cầu
    await ng.move(ox, 0, hz + 1, 500, 1.8); const noi = m.say(P.cau); noi.catch(() => { }); await m.tween(900, u => { ng.g.children[0].rotation.z = Math.sin(u * 14) * .35; }); await noi; const side = ox > rx ? -1 : 1; roll = .14 * side; m.shot(null); ng.move(rx + side * 7.4, 0, rz + 1.4, 1500, .3).then(() => { roll = 0; }).catch(() => { }); free(); await m.go({ x: rx + side * 6.4, z: rz + 3.2 }, { say: T.lan, icon: '💎', r: 2.2 }); hold();
    // cả nhà Gấu Mèo nhào tới, chồng lên nhau
    const gx = rx - side * 1.5, gz = rz + 1.2; m.shot({ x: gx, z: gz, y: 1.8, yaw: 0, dist: 13.5, pitch: .34 }); roll = -.12 * side; await m.walk(gx + side * 6, gz + 3.4); bi.remove(); const nhao = range(5).map(i => guest(coon(i ? { kinh: i === 1, bong: 0 } : { ...hat, luoi: 1 }), gx + (i % 2 ? 1 : -1) * 13, gz - 1 + (i % 3) * .6)); await ng.move(gx, 0, gz, 1100, .4); roll = 0;
    await Promise.all(nhao.map((r, i) => r.move(gx + [-1.9, 1.9, -1, 1, 0][i], [0, 0, 1.5, 1.5, 2.8][i], gz - .7 - (i > 3 ? .1 : 0), 900, 3.2))); G.sfx('win'); nhao.forEach((r, i) => { r.anim = 'cheer'; r.g.rotation.z = [-.25, .25, .3, -.3, 0][i]; }); await m.say(T.chop, COON); nhao.forEach(r => r.remove()); ng.g.visible = false; free();
    m.carry({ build: gem }); ke.remove(); mieng.remove(); kx = X; kz = Z - 8; let ke2 = m.prop(p => { stand(p); p.cyl(0, 1.45, 0, 1.12, 2.1, '#bfeaff', { seg: 20, r2: 1 }); p.ball(0, 3.5, 0, 1, '#d8f4ff', { seg: 16, sy: .5 }); p.box(0, 2.1, 1.1, .5, .5, .16, GOLD); p.ring(0, 2.7, 1.1, .2, .06, '#7f8ea3', { seg: 12 }); }, kx, 0, kz); await m.go('museum', { say: [T.ve, T.khung], icon: '🏛️' });
    m.carry(null); ng.g.visible = true; ng.x = X + 4.6; ng.z = Z - 7.2; ng.y0 = .14; ng.g.position.set(ng.x, .14, ng.z);

    // ---------- HỒI 4: lấp đầy khung mười, nói vì sao
    const [a, b] = one(LAP[lv]), k = 10 - a, hx = i => (i % 5 - 2) * 2.25, hz4 = i => (i < 5 ? -5 : -2.85), khung = m.prop(p => { p.soft(0, 0, -3.92, 11.9, .14, 5, INK, { b: .05 }); for (let i = 0; i < 10; i++) { p.box(hx(i), .1, hz4(i), 2.05, .08, 1.95, '#ffffff', { flat: 1 }); p.cyl(hx(i), .16, hz4(i), .78, .03, '#e4def0', { seg: 18, flat: 1 }); } }, X, 0, Z, { shadow: false });
    const cham = c => p => { p.cyl(0, 0, 0, .78, .26, INK, { seg: 20 }); p.cyl(0, .06, 0, .7, .3, c, { seg: 20, flat: 1 }); p.ball(-.22, .37, -.2, .14, '#ffffff', { seg: 7, sy: .3 }); }, xanh = range(a).map(i => m.prop(cham('#3f8fff'), X + hx(i), .12, Z + hz4(i), { shadow: false })), bay = []; let nn = 0, orbs = [];
    const bien = t => m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 1.7, 0, 0, .1, 1.3, '#8a5a34', { seg: 6 }); p.sign(0, 1.2, .1, t, { w: 4.6, h: 1.4, bg: '#fffaf0', frame: '#17766b' }); }, X - 6.6, 0, Z - 7.6); let bg = bien(`${a} + ${b} = ?`);
    const them = async (o, ms = 520) => { if (nn >= k) { G.sfx('wrong'); await m.tween(420, u => { o.pad.g.position.y = o.pad.y0 + Math.sin(u * PI) * 1.2; }); return; } const i = a + nn++; o.off = true; o.pad.g.visible = false; const c = m.prop(cham('#ff9a3d'), o.x, .2, o.z, { shadow: false }); c.o = o; bay.push(c); await c.move(X + hx(i), .12, Z + hz4(i), ms, 2.2); }, lai = () => { nn = 0; bay.splice(0).forEach(c => { c.o.off = false; c.o.pad.g.visible = true; c.remove(); }); };
    const con = () => orbs.filter(o => !o.off);
    await m.make({ key: `lap-${a}-${b}`, label: `Gộp đủ mười: ${a} + ${b}`, skill: 'toan.visao', okAt: [10, .4], shot: { z: -.8, y: 1.6, dist: 21.5, pitch: .62 }, build(api) { const S = [[-8, 1], [8, 4.4], [-3.6, .9], [3.6, .9], [-5.6, 4.2], [5, 4.2]]; orbs = range(b).map(i => { const o = api.pad(S[i][0], S[i][1], '', s => them(s), { pad: false, r: 1.3, build: cham('#ff9a3d') }); return o; }); },
      check: () => nn === k || 'full', reset: lai, wrong: () => { lai(); for (let i = 0; i < k - 1; i++) them(con()[0], 60).catch(() => { }); }, async solve(fast) { while (nn < k) { if (!fast) G.sfx('pop'); await them(con()[0], fast ? 60 : 700); } }, ask: r => m.say(r ? P.fill : [ask(a, b), P.fill]), explain: () => [P.full, need(a)], brief: () => need(a),
      after: async () => { bg.remove(); bg = bien(`${a} + ${b} = ${a + b}`); G.sfx('star'); await m.say([P.talk, ten(a), more(a, b)]); await m.nap(1500); } });

    // ---------- kệ mở, ngọc về chỗ, Gấu Mèo được kẹo thật
    [khung, ...xanh, ...bay, bg].forEach(r => r.remove()); ke2.remove(); ke2 = m.prop(stand, kx, 0, kz); G.sfx('win'); await m.go({ x: X + 2.9, z: Z - 4.4 }, { say: T.dat, icon: '💎', r: 1.7 }); hold(); m.shot({ x: X, z: Z - 6, y: 2.2, yaw: 0, dist: 14, pitch: .24 });
    if (cu) { cu.to = null; cu.x = X - 5.6; cu.z = Z - 5; cu.yaw = .3; } await Promise.all([m.walk(X + 3.4, Z - 4), ng.move(kx, 1.35, kz, 900, 2.4)]);
    m.prop(p => p.part(0, 0, 0, q => { for (let i = 0; i < 10; i++) { const t = i * PI / 5; q.raw(new q.T.ConeGeometry(.34, 2.6, 3).translate(0, 2.7, 0).rotateZ(t), 0, 0, 0, 1, 1, .3, ['#ffe680', '#8fe0ff'][i % 2], { flat: 1 }); } }, (g, t) => { g.rotation.z = t * .4; }), kx, 2.2, kz - 1.3, { shadow: false }); G.sfx('star');
    const be = [guest(coon({ ...hat, luoi: 1 }), X - 3, Z + 5)]; await be[0].go(X - 2.6, Z - 4.4, 1000); if (cu) cu.anim = 'cheer'; await m.say(T.keo); be[0].remove(); be[0] = guest(coon({ ...hat, keo: 1 }), X - 2.6, Z - 4.4); G.sfx('pop');
    [[-8.2, 1, 0], [-10.2, 0, 1], [6.6, 1, 0], [8.8, 0, 1]].forEach(([x, kinh, bong]) => { const r = guest(coon({ kinh, bong, keo: !bong }), X + x * 1.9, Z - 6); r.go(X + x, Z - 5.6, 1100).then(() => { r.anim = 'cheer'; }).catch(() => { }); be.push(r); }); be[0].anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4); m.play('cheer', 1500).catch(() => { }); await m.say(T.cam, COON);
    hold(); m.shot({ x: X, z: Z - 6, y: 2.4, yaw: 0, dist: 16, pitch: .24 });
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [P, T, FACT, WHY, STILL, FOOT].flatMap(Object.values); for (const k in NAME) o.push(findL(k), isL(k), footL(k)); for (const t of TS) o.push(rowS('t', t)); for (const z of ZS) o.push(rowS('z', z));
    for (const k of CS) { o.push(colS(k)); for (const t of TS) o.push(nameT({ t, k })); for (const z of ZS) o.push(nameZ({ z, k })); } for (const t in TR) for (const y of [true, false]) o.push(clueS(t, y), isS(t, y)); for (const h in HN) o.push(notH(h)); for (const p in PET) for (const b in BN) o.push(petS(p, b)); for (const b in BN) o.push(...Object.values(bagS).map(f => f(b)), ...Object.values(whichS).map(f => f(b)));
    for (const [a, b] of [1, 2, 3].flatMap(l => LAP[l])) o.push(ask(a, b), ten(a), more(a, b), need(a)); for (const [t, a] of SUB) o.push(sub(t, a), inv(t, a), eq(10, a), eq(t - a + 1, a)); return [...new Set(o)];
  };

  C.mission({ id: 'g_thamtuhinh', thay: ['q_hinh', 'q_phanloai', 'q_loaitru', 'q_visao'], kid: 'bum', area: 'toan', skill: 'toan.hinh', title: 'Viên ngọc dính nước miếng', icon: '💎', giver: 'nmuseum', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

