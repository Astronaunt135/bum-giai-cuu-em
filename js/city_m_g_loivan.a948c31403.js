// Nhiệm vụ "Đội trưởng mùa gặt và mưa bắp rang": phát bắp cho đàn gà chạy ra chạy vào (loivan), đạo diễn cho vịt diễn phép tính, tự đặt đề (datde),
// xếp hai tháp rơm làm cổng hội (honkem), ghi cá cua ốc ếch thành bảng cột (bieudo). Nắng to quá, kho bắp nổ tung thành bắp rang!
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = n => Array.from({ length: Math.max(0, n) }, (_, i) => i), some = (l, n) => G.shuffle([...l]).slice(0, n), quiet = p => { if (p && p.catch) p.catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'toan.datde': 'Từ tranh ra phép tính, tự đặt đề toán', 'toan.honkem': 'Nhiều hơn, ít hơn bao nhiêu' });

  // ---------- kho số của bốn trò cũ (chọn các cặp mà lời giảng đã có giọng)
  const VAO = { 1: [[4, 2], [3, 3], [5, 2], [4, 3]], 2: [[8, 4], [9, 3], [8, 5], [9, 4]], 3: [[8, 1, 4, 3], [7, 1, 5, 4], [9, 1, 3, 4], [10, -1, 4, 3]] };
  const DIEN = { 1: [[6, -1, 2], [7, -1, 2], [6, -1, 3], [7, -1, 3], [8, -1, 2]], 2: [[7, -1, 3], [8, -1, 3], [9, -1, 4], [5, 1, 4], [6, 1, 3], [3, 1, 5]], 3: [[6, 8], [5, 7], [7, 5], [6, 4]] };      // mức 3: [lúc đầu, cuối cùng]
  const THAP = { 1: [[5, 3], [6, 4], [6, 3], [4, 3], [5, 2]], 2: [[8, 5], [9, 6], [7, 3], [10, 7], [9, 5], [8, 6], [10, 6]], 3: [[8, 3, -1], [9, 4, -1], [10, 5, -1], [7, 2, -1], [4, 2, 1], [5, 2, 1]] };      // mức 3: [tháp có sẵn, dư, tháp kia hơn hay kém]
  const TRON = { 2: [[12, 5], [11, 4], [11, 5], [10, 4]], 3: [[4, 11], [3, 12], [5, 13], [4, 10]] };                        // mức 3: [mới vào, bây giờ]
  const A = { ca: ['🐟', '#9fdcff', 'cá', 'Cá'], cua: ['🦀', '#ffb3b8', 'cua', 'Cua'], ech: ['🐸', '#b9ef9c', 'ếch', 'Ếch'], oc: ['🐌', '#ffe08a', 'ốc', 'Ốc'] }, KS = Object.keys(A);
  const CAP = [['cua', 'ca'], ['ech', 'oc'], ['ca', 'oc'], ['ech', 'cua']], CLUES = [['cua', 1, 'Cua nhiều hơn cá một con.'], ['cua', 2, 'Cua nhiều hơn cá hai con.'], ['oc', -1, 'Ốc ít hơn cá một con.'], ['oc', -2, 'Ốc ít hơn cá hai con.'], ['ech', 0, 'Ếch nhiều bằng cá.']];

  // ---------- câu của trò cũ, giữ nguyên văn (đã có giọng)
  const P = {
    motBap: 'Mỗi bạn một bắp ngô. Con nhặt cho vừa đủ nhé.', anBap: 'Cục cục! Mời cả nhà gà ăn bắp nào!', qTat: 'Có tất cả mấy chú?', qCuoi: 'Cuối cùng trong chuồng có mấy chú?', tiep: 'Mình đếm tiếp từ',
    quenDen: 'Đó là số lúc đầu. Mình còn mấy chú mới đến nữa.', maTru: 'Con bớt đi rồi. Các chú đến thêm thì phải nhiều hơn.', nhieu: 'Số đó hơi nhiều. Mình đếm lại thật chậm nhé.', it: 'Số đó hơi ít. Mình đếm lại thật chậm nhé.',
    b1ra: 'Con mới làm bước một. Sau đó có mấy chú chạy ra nữa.', b1vao: 'Con mới làm bước một. Sau đó có mấy chú chạy vào nữa.', b1: 'Mình làm từng bước nhé. Bước một.', b2: 'Bây giờ đến bước hai.', dauIt: 'Lúc đầu chưa có mấy chú mới vào, nên phải ít hơn bây giờ.', raLai: 'Mình cho mấy chú mới vào đi ra lại nhé.',
    ghep: 'Con ghép phép tính cho cảnh này nhé.', thu: 'Số lúc đầu đứng trước, rồi đến dấu, rồi đến số chú đi.', dauTru: 'Các chú đi bớt, nên mình dùng dấu trừ.', kq: 'Số cuối là số chú sau khi diễn xong.',
    dung: 'Con dựng cảnh cho phép tính này nhé.', dir: 'Các chú đến hay đi?', may: 'Mấy chú vậy con?', dien: 'Diễn thôi!', cong: 'cộng', tru: 'trừ', bang: 'bằng', dCong: 'Dấu cộng là có thêm, nên các chú đến.', dTru: 'Dấu trừ là bớt đi, nên các chú đi.', dSau: 'Số đứng sau là số chú đến hoặc đi.', viCong: 'Con biết vì có thêm, nên mình cộng.', viTru: 'Con biết vì có bớt, nên mình trừ.',
    dua: 'Con đưa được', chuaDu: 'chú. Như vậy chưa đủ.', qua: 'chú. Như vậy nhiều quá.', san: 'Trên sân có', vit: 'chú vịt con.',
    add: 'Con thêm khối cho hai tháp bằng nhau nhé.', low: 'Tháp này còn thấp quá.', high: 'Tháp này cao quá rồi.', even: 'Khối nào cũng có bạn. Hai tháp bằng nhau!', whole: 'Đó là cả một tháp.', only: 'Mình chỉ đếm phần dư thôi.', join: 'Mình nối từng đôi xem nhé.', count: 'Con đếm các khối đang sáng nhé.', truot: 'Vèo vèo, trượt vui quá!',
    build: 'Con xếp từng con vào đúng cột nhé.', lost: 'Con này đứng nhầm cột rồi.', built: 'Mỗi loài một cột. Nhìn là biết ngay!', most: 'Con nào nhiều nhất? Con chạm vào cột đó nhé.', col: 'Cột này có', con: 'con.', higher: 'Nhưng có cột khác cao hơn.', mostA: 'Cột cao nhất là nhiều nhất.', least: 'Con nào ít nhất? Con chạm vào cột đó nhé.', lower: 'Nhưng có cột khác thấp hơn.', leastA: 'Cột thấp nhất là ít nhất.', riddle: 'Con nghe manh mối, rồi xếp các cột nhé.',
    chose: 'Con chọn', pair: 'Mình ghép từng đôi, một đổi một.', extra: 'Phần không có đôi là phần nhiều hơn.', wholeC: 'Đó là cả một cột. Mình chỉ lấy phần thừa thôi.', know: 'Con biết vì phần thừa có', board: 'Trên bảng có', net: 'Trong lưới có', fit: 'Mọi cột đều khớp với lưới.', none: 'Cột này chưa có con nào.', start: 'Mình xếp bằng cá trước, rồi thêm hoặc bớt nhé.',
    bad: 'Có một cột bị xếp sai. Con đếm lại rồi chạm vào cột sai nhé.', okCol: 'Cột này khớp rồi, không sai đâu.', badA: 'Đúng là cột này sai rồi.',
  };
  const TEN = { X: 'xanh', C: 'cam' }, kia = t => (t === 'X' ? 'C' : 'X');
  const F = {
    lay: n => `Con lấy ${N[n]} bắp ngô.`, has: (t, n) => `Tháp ${TEN[t]} có ${N[n]} khối.`, fact: (t, more, d) => `Tháp ${TEN[t]} ${more ? 'nhiều' : 'ít'} hơn tháp ${TEN[kia(t)]} ${N[d]} khối.`, quest: t => `Tháp ${TEN[t]} ít hơn tháp ${TEN[kia(t)]} mấy khối?`,
    know: d => `Con biết vì dư ${N[d]} khối.`, fix: d => `Thêm ${N[d]} khối là bằng nhau.`, build: t => `Con xếp tháp ${TEN[t]} nhé.`, must: (t, more) => `Tháp ${TEN[t]} phải ${more ? 'cao' : 'thấp'} hơn.`,
    con: k => `con ${A[k][2]}.`, home: k => `${A[k][3]} thì về cột ${A[k][2]}.`, more: (a, b) => `${A[a][3]} nhiều hơn ${A[b][2]} mấy con?`, less: (a, b) => `${A[b][3]} ít hơn ${A[a][2]} mấy con?`,
    eq: (a, op, b) => `${cap(N[a])} ${op > 0 ? 'cộng' : 'trừ'} ${N[b]} là ${N[a + op * b]}.`, vi: (a, op, b) => `Con biết vì ${N[a]} ${op > 0 ? 'cộng' : 'trừ'} ${N[b]} là ${N[a + op * b]}.`,
  };
  // ---------- câu mới
  const M = {
    viec: 'Con làm đội trưởng mùa gặt giúp bác nhé!', chuong: 'Con ra rung chuông gọi đàn gà nhé.', thung: 'Con chọn thùng có đủ bắp cho cả đàn nhé.', keu: 'Lộp bộp! Kho bắp kêu gì thế nhỉ?',
    kich: 'Vịt con đang tập diễn kịch. Con làm đạo diễn nhé!', cham: 'Chạm vịt trắng thì vịt đi. Chạm vịt cam thì vịt đến.', hay: 'Đề của con hay quá!',
    cong: 'Mình xếp hai tháp rơm làm cổng hội nhé.', doc: 'Mình xếp hai tháp rơm làm cầu trượt nhé.', ruong: 'Gặt xong, ruộng đầy cá, cua, ếch, ốc!',
    nang: 'Nắng to quá! Kho bắp phồng lên kìa!', bum: 'Bùm! Bắp nổ thành bắp rang hết rồi!', rau: 'Ha ha! Bác có râu bắp rang này!', di: 'Mình chở bắp rang ra Quảng Trường mở hội nhé.',
    luoi: 'Con so từng cột với lưới ở dưới nhé.', bi: 'Trong lều có một số chú, mà chưa ai đếm.', thuong: 'Lúc đầu có mấy chú? Con lấy bấy nhiêu túi nhé.', phun: 'Con đổ bắp rang vào đài phun nước nào!', mua: 'Mưa bắp rang! Cả phố cùng nhảy múa nào!',
  };
  const Q = {
    sanGa: n => `Trên sân có ${N[n]} chú gà con.`, chGa: n => `Trong chuồng có ${N[n]} chú gà con.`, den: n => `Rồi thêm ${N[n]} chú nữa chạy đến.`, vao: n => `Rồi thêm ${N[n]} chú nữa chạy vào.`, ra: n => `Rồi ${N[n]} chú chạy ra ngoài.`,
    dat: n => `Con tự đặt đề, để cuối cùng có ${N[n]} chú nhé.`, leu: n => `Trong lều có ${N[n]} chú heo con.`, gio: n => `Bây giờ trong lều có ${N[n]} chú.`,
  };
  const story = h => [`${h} ơi, lúa chín rồi! Tối nay phố mình có hội mùa.`, M.viec], end = 'Hội mùa vui nhất từ trước tới nay! Cám ơn đội trưởng!';

  // ---------- vật 3D
  const eyes = (p, x, y, z, r = .08) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 7 }); p.ball(s * x + r * .3, y + r * .4, z + r * .75, r * .35, '#ffffff', { seg: 4 }); } };
  const chick = p => { p.ball(0, .55, 0, .48, '#ffdb3a', { seg: 11 }); p.ball(0, 1.12, .06, .37, '#ffe04d', { seg: 11 }); p.cone(0, 1.08, .4, .11, .24, '#ff8a2b', { seg: 6, rx: PI / 2 }); eyes(p, .16, 1.2, .37, .065); for (const s of [-1, 1]) { p.ball(s * .44, .58, 0, .24, '#ffc420', { seg: 7, sy: 1.1, sz: 1.3 }); p.ball(s * .18, .06, .12, .13, '#ff8a2b', { seg: 6, sy: .5, sz: 1.5 }); } for (const s of [-1, 0, 1]) p.ball(s * .08, 1.5, .04, .07, '#ffb92e', { seg: 5, sy: 1.7 }); };
  const duck = c => p => { p.ball(0, .5, -.05, .5, c, { seg: 11, sy: .82, sz: 1.25 }); p.ball(0, .72, -.66, .2, c, { seg: 7, sz: 1.3 }); p.ball(0, 1.15, .32, .36, c, { seg: 11 }); p.ball(0, 1.05, .7, .2, '#ffb21e', { seg: 8, sy: .4, sz: 1.2 }); eyes(p, .16, 1.24, .62, .06); for (const s of [-1, 1]) { p.ball(s * .45, .56, -.08, .26, c === '#ffffff' ? '#dbeeff' : '#ff7a1a', { seg: 7, sy: .8, sz: 1.5 }); p.ball(s * .2, .06, .15, .14, '#ff8a2b', { seg: 6, sy: .45, sz: 1.6 }); } if (c === '#ffffff') p.ring(0, .86, .2, .26, .06, '#4fa8ff', { rx: PI / 2 - .2, seg: 12 }); };
  const pig = p => { p.ball(0, .62, 0, .56, '#ffb0c8', { seg: 12, sz: 1.25 }); p.ball(0, 1.12, .55, .45, '#ffbfd3', { seg: 12 }); p.cyl(0, 1.04, .92, .2, .14, '#ff86ab', { rx: PI / 2, seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .07, 1.04, 1.07, .04, '#a84a6b', { seg: 5 }); p.cone(s * .28, 1.42, .5, .15, .3, '#ff86ab', { seg: 5, rz: -s * .3 }); for (const z of [-.35, .35]) p.cyl(s * .3, 0, z, .13, .35, '#ff9dbb', { seg: 7 }); } eyes(p, .18, 1.24, .93, .06); p.ring(0, .75, -.75, .11, .035, '#ff86ab', { seg: 8 }); };
  const cob = (p, s = 1) => { p.ball(0, .85 * s, 0, .32 * s, '#ffd02e', { seg: 9, sy: 2.1 }); for (let i = 0; i < 9; i++) p.ball(Math.sin(i * 2.1) * .26 * s, (.62 + (i % 3) * .28) * s, Math.abs(Math.cos(i * 2.1)) * .28 * s, .08 * s, '#ffe98a', { seg: 4 }); for (const k of [-1, 1]) p.ball(k * .24 * s, .48 * s, 0, .2 * s, '#5cb84a', { seg: 7, sy: 2.4, sz: .8, rz: -k * .28 }); };
  const minicob = (p, x, y, z) => { p.ball(x, y, z, .15, '#ffd02e', { seg: 6, sy: 2 }); p.ball(x, y - .2, z, .15, '#5cb84a', { seg: 5 }); };
  const crate = n => p => { p.box(0, 0, 0, 2.9, .75, 1.7, '#c98a4b'); for (const y of [.08, .44]) p.box(0, y, .87, 3, .26, .07, '#f0c080', { flat: 1 }); range(n).forEach(i => minicob(p, ((i % 5) - 2) * .52, 1 + Math.floor(i / 5) * .2, .5 - Math.floor(i / 5) * .5)); };
  const popOne = (p, x, y, z, s = 1) => { const q = [[0, 0, 0], [.17, .1, .05], [-.16, .08, .04], [.02, .2, -.06]]; q.forEach(([a, b, c], i) => p.ball(x + a * s, y + b * s, z + c * s, (.17 - i * .012) * s, i === 1 ? '#fff0b8' : '#fffdf4', { seg: 5 })); };
  const popMany = (n, w, h, d, s = 1) => p => { for (let i = 0; i < n; i++) popOne(p, (((i * 61) % 100) / 100 - .5) * w, (((i * 37) % 100) / 100) * h, (((i * 83) % 100) / 100 - .5) * d, s); };
  const popBag = p => { p.cyl(0, 0, 0, .42, 1.05, '#ffffff', { r2: .58, seg: 10 }); for (let i = 0; i < 5; i++) p.at(0, 0, 0, i * PI * .4, q => q.box(0, .02, .5, .24, 1, .06, '#ff5f5f', { rx: .14, flat: 1 })); for (let i = 0; i < 7; i++) popOne(p, Math.cos(i * .9) * (i ? .34 : 0), 1.1 + (i ? 0 : .22), Math.sin(i * .9) * (i ? .34 : 0), 1.25); };
  const popBox = p => { p.box(0, 0, 0, 2, 1, 1.4, '#ff5f5f'); for (const x of [-.7, 0, .7]) p.box(x, .01, .71, .3, .98, .04, '#ffffff', { flat: 1 }); p.at(0, 1, 0, 0, popMany(22, 1.8, .45, 1.2, 1.3)); };
  const bell = p => { for (const s of [-1, 1]) p.cyl(s * .9, 0, 0, .12, 3, '#8a5a34', { seg: 7 }); p.box(0, 2.9, 0, 2.3, .22, .3, '#a86f38'); p.part(0, 2.85, 0, q => { q.cyl(0, -1.05, 0, .62, .95, '#ffc72e', { r2: .3, seg: 14 }); q.cyl(0, -1.15, 0, .7, .14, '#ffdd6b', { seg: 14 }); q.ball(0, -1.2, 0, .16, '#c47a1c', { seg: 7 }); }, (g, t) => { g.rotation.z = Math.sin(t * 7) * (p.ring_ ? .5 : .08); }); };
  // kho bắp: thùng tròn có khe nhìn thấy bắp, nắp là phần rời để bật lên
  const crib = p => { p.cyl(0, 0, 0, 1.75, .3, '#8a5a34', { seg: 16 }); p.cyl(0, .3, 0, 1.45, 2.7, '#ffcf3a', { seg: 16 }); for (let i = 0; i < 26; i++) { const a = i * 2.4; p.ball(Math.sin(a) * 1.45, .6 + (i % 7) * .36, Math.cos(a) * 1.45, .17, i % 3 ? '#ffe37a' : '#ffb92e', { seg: 5, sy: 1.5 }); } for (let i = 0; i < 12; i++) p.box(Math.sin(i * PI / 6) * 1.6, .25, Math.cos(i * PI / 6) * 1.6, .2, 2.85, .2, '#c4803f'); for (const y of [.5, 1.6, 2.75]) p.ring(0, y, 0, 1.68, .09, '#8a5a34', { rx: PI / 2, seg: 20 }); eyes(p, .5, 2, 1.72, .22); };
  const lid = p => { p.cyl(0, 0, 0, 2.15, .18, '#b5382f', { seg: 18 }); p.cone(0, .16, 0, 2.1, 1.25, '#e8554d', { seg: 18 }); p.ball(0, 1.45, 0, .24, '#ffd23f', { seg: 8 }); };
  // khối rơm quấn vải màu
  const BH = .52, bale = t => p => { p.soft(0, 0, 0, 2.3, BH - .03, 1.5, '#f2cf66', { b: .09 }); p.soft(0, -.01, 0, 1.75, BH, 1.56, t === 'X' ? '#3f9bff' : '#ff8f2e', { b: .08 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.box(s * 1.18, .06 + i * .1, (i - 1.5) * .3, .2, .04, .05, '#d9a83c', { flat: 1 }); };
  const glow = p => { p.soft(0, -.02, .03, 2.5, BH + .03, 1.7, '#fff04a', { b: .08 }); };
  const beam = p => { p.box(0, 0, 0, 9.4, .3, 1.5, '#a86f38'); p.box(0, .3, 0, 9.4, .06, 1.3, '#d99a55', { flat: 1 }); };
  const pumpkin = p => { for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .698) * .5, .85, Math.sin(i * .698) * .5, .72, i % 2 ? '#ff9838' : '#ff7f1c', { seg: 9, sy: 1.15 }); p.cyl(0, 1.55, 0, .14, .5, '#4aa84e', { seg: 6, rz: .25 }); eyes(p, .3, 1.05, 1.18, .13); p.ball(0, .72, 1.2, .16, '#a8434f', { seg: 8, sy: .6, sz: .4 }); };
  // cá, cua, ếch, ốc nhìn thẳng, cao chừng 1
  const CON = {
    ca: p => { p.ball(-.05, .55, 0, .52, '#38a3f5', { seg: 12, sy: .72, sz: .6 }); p.ball(.55, .72, 0, .28, '#1f7fd6', { seg: 7, sy: .75, sz: .3, rz: .6 }); p.ball(.55, .4, 0, .28, '#1f7fd6', { seg: 7, sy: .75, sz: .3, rz: -.6 }); p.ball(-.02, .92, 0, .2, '#1f7fd6', { seg: 7, sz: .3 }); p.ball(-.28, .62, .27, .13, '#ffffff', { seg: 8 }); p.ball(-.31, .62, .37, .07, INK, { seg: 6 }); p.ball(.08, .52, .3, .13, '#bfe6ff', { seg: 7, sz: .3 }); },
    cua: p => { p.ball(0, .45, 0, .48, '#ff4f45', { seg: 12, sy: .62, sz: .75 }); for (const s of [-1, 1]) { p.ball(s * .66, .78, .08, .22, '#ff4f45', { seg: 8 }); p.cone(s * .74, .9, .08, .09, .3, '#ff4f45', { seg: 5, rz: -s * .3 }); p.cone(s * .56, .9, .08, .08, .28, '#ff4f45', { seg: 5, rz: s * .3 }); p.cyl(s * .15, .65, .14, .04, .25, '#ff4f45', { seg: 5 }); p.ball(s * .15, .95, .16, .12, '#ffffff', { seg: 7 }); p.ball(s * .15, .95, .27, .06, INK, { seg: 6 }); for (let i = 0; i < 3; i++) p.ball(s * (.36 + i * .13), .14, .22 - i * .14, .1, '#d9342b', { seg: 5, sy: 1.6 }); } },
    ech: p => { p.ball(0, .42, 0, .48, '#5ecb46', { seg: 12, sy: .82, sz: .85 }); p.ball(0, .34, .26, .32, '#e4ffc7', { seg: 9, sy: .75, sz: .5 }); for (const s of [-1, 1]) { p.ball(s * .24, .86, .06, .19, '#5ecb46', { seg: 8 }); p.ball(s * .24, .89, .2, .11, '#ffffff', { seg: 7 }); p.ball(s * .24, .89, .29, .06, INK, { seg: 6 }); p.ball(s * .46, .16, .1, .22, '#46b030', { seg: 7, sy: .6, sz: 1.4 }); } p.box(0, .54, .4, .34, .04, .05, '#2e7d1f', { flat: 1 }); },
    oc: p => { p.ball(0, .16, .02, .6, '#ffd9a0', { seg: 10, sy: .28, sz: .5 }); p.ball(.12, .6, 0, .44, '#d9823a', { seg: 12, sz: .6 }); p.ring(.12, .6, .24, .27, .06, '#8a4a1c', { seg: 14 }); p.ring(.12, .6, .28, .12, .05, '#8a4a1c', { seg: 10 }); p.ball(-.48, .42, .04, .2, '#ffd9a0', { seg: 8, sy: 1.2 }); for (const s of [-1, 1]) { p.cyl(-.5 + s * .09, .58, .04, .03, .28, '#ffd9a0', { seg: 4 }); p.ball(-.5 + s * .09, .9, .06, .08, INK, { seg: 6 }); } },
  };
  const CH = 1.02, cell = k => p => { const c = A[k][1]; p.box(0, 0, -.42, 2.1, CH, .12, c, { flat: 1 }); p.box(0, 0, 0, 2.2, .1, 1.05, '#8a5a34'); for (const s of [-1, 1]) p.box(s * 1.05, 0, 0, .1, CH, 1, '#c98a4b'); p.at(0, .1, .08, 0, CON[k], .82); };
  const foot = p => p.box(0, 0, 0, 2.5, .3, 1.4, '#7a4a2c');
  const tent = p => { for (let i = 0; i < 10; i++) p.at(0, 0, 0, i * PI / 5, q => q.box(0, 0, 2.35, 1.58, 2.6, .1, i % 2 ? '#fff6e6' : '#ff7a6b', { flat: 1 })); p.cyl(0, 2.6, 0, 2.95, 1.9, '#ff7a6b', { r2: .1, seg: 10 }); for (let i = 0; i < 10; i++) p.ball(Math.cos(i * PI / 5) * 2.75, 2.6, Math.sin(i * PI / 5) * 2.75, .22, '#ffd23f', { seg: 6 }); p.box(0, 0, 2.5, 1.5, 2, .12, '#5a2f3c', { flat: 1 }); p.cyl(0, 4.4, 0, .06, .9, '#8a5a34', { seg: 5 }); p.cone(.35, 4.95, 0, .22, .7, '#ffd23f', { seg: 4, rz: -PI / 2 }); };
  const curtain = p => { for (const s of [-1, 1]) { p.cyl(s * 6.2, 0, 0, .16, 3.4, '#8a5a34', { seg: 7 }); for (let i = 0; i < 4; i++) p.cyl(s * (5.9 - i * .42), 0, 0, .27, 3.2 - i * .1, i % 2 ? '#e2485c' : '#c93449', { seg: 8 }); } p.box(0, 3.3, 0, 12.8, .22, .3, '#8a5a34'); for (let i = 0; i < 9; i++) p.ball((i - 4) * 1.36, 3.2, .1, .7, i % 2 ? '#e2485c' : '#c93449', { seg: 8, sy: .6, sz: .3 }); };

  async function steps(m, lv) {
    const B = C.blocks.farm, fx = B.x, fz = B.z, Z = C.blocks.plaza, L1 = lv === 1, me = C.player;
    const free = () => { m.shot(null); while (me.frozen) C.freeze(false); }, hold = s => { if (!me.frozen) C.freeze(true); if (s) m.shot({ yaw: 0, y: 1.5, dist: 14, pitch: .4, ...s }); };
    const tag = (html, x, y, z) => m.label(`<div class="CT-c item" style="white-space:nowrap">${html}</div>`, { x, y, z }, { far: 300, ref: 20, max: 1 });
    // thú con: nhảy lon ton tới chỗ mới; đứng yên thì nhún nhẹ
    const herd = new Set(), bob = t => { let i = 0; for (const r of herd) { i++; if (!r.go) r.g.scale.y = r.s * (1 + Math.sin(t * 5 + i) * .05); } }; C.W.ticks.add(bob); m.clean(() => C.W.ticks.delete(bob));
    const pet = (build, x, z, s = 1) => { const r = m.prop(build, x, 0, z, { s, shadow: false }); r.s = s; herd.add(r); const rm = r.remove; r.remove = () => { herd.delete(r); rm(); }; return r; };
    const hop = async (r, x, z, ms = 900, face = 0) => { const x0 = r.x, z0 = r.z, n = Math.max(1, Math.round(Math.hypot(x - x0, z - z0) / 1.3)), my = r.go = {}; r.x = x; r.z = z; r.g.rotation.y = Math.atan2(x - x0, z - z0); await m.tween(ms, u => { if (r.go === my) r.g.position.set(x0 + (x - x0) * u, .14 + Math.abs(Math.sin(u * PI * n)) * .5, z0 + (z - z0) * u); }); if (r.go === my) { r.go = null; r.g.rotation.y = face; } };
    const all = (l, f) => Promise.all(l.map(f)), wipe = l => l.splice(0).forEach(r => r.remove()), cheerHop = l => all(l, (r, i) => hop(r, r.x, r.z, 700 + (i % 4) * 130));

    const bay = n => some(range(10), n).map(i => ({ x: fx + ((i % 5) - 2) * 3.1 + Math.random() * .7 - .35, z: fz + 5.6 + Math.floor(i / 5) * 3.3 + Math.random() * .4 - .2 }));   // chỗ bày đồ nhặt, chừa hai ô ↩ ✔
    // kho bắp đứng cạnh sân từ đầu, thỉnh thoảng rung lên
    const kx = fx + 8.6, kz = fz - .3, kho = m.prop(crib, kx, 0, kz, { sr: 1.6 }), nap = m.prop(lid, kx, 3, kz, { shadow: false });
    const rung = async (ms, k) => { await m.tween(ms, u => { const w = Math.sin(u * 50) * k; kho.g.rotation.z = w; nap.g.rotation.z = w * 1.6; nap.g.position.y = 3.14 + Math.abs(Math.sin(u * 25)) * k * 5; }); kho.g.rotation.z = nap.g.rotation.z = 0; nap.g.position.y = 3.14; };
    const kinh = async () => { hold({ x: kx - .8, z: kz, y: 2, dist: 11, pitch: .3 }); const s = quiet(m.say(M.keu)); await rung(1100, .06); const pc = m.prop(p => popOne(p, 0, 0, 0, 3), kx, 3.4, kz, { shadow: false }); G.sfx('pop'); await pc.move(kx - 2.8, .1, kz + 2.6, 900, 3); await s; pc.remove(); free(); };

    // ================= HỒI 1: đàn gà chạy ra chạy vào, mỗi chú một bắp (trò Nông Trại Toán)
    {
      const v = pick(VAO[lv]), a = v[0], op = L1 || lv === 2 ? 1 : v[1], b = lv === 3 ? v[2] : v[1], d = lv === 3 ? v[3] : 0, mid = a + op * b, r = mid - op * d, dx = fx - 3.5, dz = fz - 5.6, ga = [];
      const seat = i => [fx - 7 + (i % 5) * 1.75, fz - .9 + Math.floor(i / 5) * 1.6], show = n => { wipe(ga); range(n).forEach(i => ga.push(pet(chick, ...seat(i)))); };
      const chuong = m.prop(bell, fx - 9, 0, fz + 3.2); let bang = null; const cam = { x: dx + .6, z: fz - 1, y: 2.5, dist: 16.5, pitch: .4 };
      await m.go({ x: fx - 7.6, z: fz + 5 }, { say: M.chuong, icon: '🔔', r: 1.8 }); hold(cam); G.sfx('star'); const sw = m.tween(900, u => { chuong.g.rotation.z = Math.sin(u * 28) * .09 * (1 - u); });
      const chay = async (n, k) => { const l = range(n).map(() => pet(chick, fx + 6 + Math.random(), fz - 2.5 - Math.random() * 2)); await all(l, (g, i) => new Promise((ok, no) => m.nap(i * 130).then(() => hop(g, k == null ? dx : seat(k + i)[0], k == null ? dz : seat(k + i)[1], 1200)).then(ok, no))); if (k == null) { l.forEach(g => g.remove()); G.sfx('pop'); } else ga.push(...l); };
      const ra = async n => { const l = range(n).map(i => pet(chick, dx + (i % 2 ? .5 : -.5), dz)); await all(l, (g, i) => hop(g, fx + 7 + i * .7, fz - 1.5 + (i % 2), 1300 + i * 120)); l.forEach(g => g.remove()); };
      const buoc = async (o, n) => { const t = quiet(m.say(o > 0 ? (L1 ? Q.den(n) : Q.vao(n)) : Q.ra(n))); await (o > 0 ? chay(n, L1 ? a : null) : ra(n)); await t; };
      await sw; { const t = quiet(m.say((L1 ? Q.sanGa : Q.chGa)(a))); if (L1) await chay(a, 0); else { await chay(a, null); bang = tag(`🐥 ${a}`, dx, 3.3, dz + 1.6); } await t; }
      await buoc(op, b); if (bang) { bang.remove(); bang = tag(`🐥 ${a} ${op > 0 ? '+' : '−'} ${b}`, dx, 3.3, dz + 1.6); } if (d) { await buoc(-op, d); bang.remove(); bang = tag(`🐥 ${a} ${op > 0 ? '+' : '−'} ${b} ${op > 0 ? '−' : '+'} ${d}`, dx, 3.3, dz + 1.6); } chuong.remove(); free();
      const S0 = { x: fx, z: fz + 6.4, y: 1.8, yaw: 0, dist: 23, pitch: .58 }, hoi = L1 ? [P.motBap] : lv === 2 ? [P.qTat, M.thung] : [P.qCuoi, P.motBap];
      const keBu = again => (again ? [(L1 ? Q.sanGa : Q.chGa)(a), op > 0 ? (L1 ? Q.den(b) : Q.vao(b)) : Q.ra(b), ...(d ? [op > 0 ? Q.ra(d) : Q.vao(d)] : [])] : []);
      // giảng: đàn gà chạy ra đứng hàng, đếm tiếp từ số lúc đầu
      const dem = async (g, chon) => {
        const why = g === a && (op > 0 || !d) ? (d ? null : P.quenDen) : d && g === mid ? (op > 0 ? P.b1ra : P.b1vao) : !d && g === a - b ? P.maTru : null;
        m.shot({ ...cam, dist: 17 }); show(mid > a ? mid : a); await m.say(chon ? F.lay(g) : [P.chose, N[g]]); await m.say(why || (g < r ? P.it : P.nhieu));
        if (d) { await m.say([P.b1, F.eq(a, op, b)]); } else { const t = quiet(m.say([P.tiep, N[a]])); for (const c of ga.slice(a)) { G.sfx('pop'); await hop(c, c.x, c.z, 380); } await t; }
        if (!L1) wipe(ga); m.shot(S0);
      };
      const ngan = () => m.say(d ? [F.eq(a, op, b), P.b2, F.eq(mid, -op, d)] : F.eq(a, op, b));
      const xong = async () => { m.shot({ ...cam, dist: 16 }); show(r); const bap = range(r).map(i => m.prop(p => cob(p, .62), me.x, 2.4, me.z, { shadow: false })); await all(bap, (c, i) => c.move(seat(i)[0] + .55, 0, seat(i)[1] + .75, 500 + i * 60, 2)); quiet(cheerHop(ga)); await m.say(d ? [F.eq(a, op, b), F.eq(mid, -op, d)] : F.vi(a, op, b)); quiet(cheerHop(ga)); await m.say(P.anBap); wipe(bap); };
      const key = d ? `hai-${a}-${op > 0 ? 'cong' : 'tru'}-${b}-${d}` : `cong-${a}-${b}`, label = d ? `Hai bước: ${a} ${op > 0 ? `+ ${b} − ${d}` : `− ${b} + ${d}`}` : `Đàn gà: ${a} + ${b}`;
      if (lv === 2) await m.choose({ key, label, shot: S0, options: [r, pick([a, a - b]), pick([r + 1, r - 1])].map(x => ({ ok: x === r, x, build: p => p.at(0, 0, -1.6, 0, q => { crate(x)(q); q.sign(0, .06, 1, String(x), { w: 2.1, h: 1.25, bg: '#ffffff', fg: INK }); }, 1.25) })), ask: again => m.say([...keBu(again), ...hoi]), explain: o => dem(o.x), brief: ngan, after: xong });
      else await m.count({ key, label, n: r, item: { icon: '🌽', build: p => cob(p, 1.05) }, ask: again => { m.shot(S0); return m.say([...keBu(again), ...hoi]); }, explain: g => dem(g, true), brief: ngan, after: xong });
      if (bang) bang.remove(); quiet(all(ga, (g, i) => hop(g, fx - 12 - i * .3, fz - 1, 1500 + i * 60)).then(() => wipe(ga)));
    }
    await kinh();

    // ================= HỒI 2: đạo diễn cho vịt diễn phép tính, mức 3 tự đặt đề (trò Đạo Diễn Toán Học)
    {
      const v = pick(DIEN[lv]), a = v[0], op = lv < 3 ? v[1] : 0, b = lv < 3 ? v[2] : 0, t = lv < 3 ? a + op * b : v[1], cho = lv < 3 ? (op > 0 ? b + 1 : 3) : 4;
      const man = m.prop(p => { p.slab(0, 0, 11.6, 7, '#e8b06c', .07); p.slab(0, 0, 11, 6.4, '#ffd9a0', .09); }, fx, 0, fz + 4.7, { shadow: false }), re = m.prop(curtain, fx, 0, fz + .9, { shadow: false });
      await m.go({ x: fx, z: fz + 11 }, { say: M.kich, icon: '🎬', r: 2.4 });
      const ghe = i => [-4.4 + (i % 5) * 2.2, -5.4 + Math.floor(i / 5) * 2.2], D = []; let bang = null, live = null;
      const di = () => D.filter(s => s.trang && !s.tren).length, den = () => D.filter(s => !s.trang && s.tren).length, co = () => D.filter(s => s.tren).length;
      const ve = () => { if (live) live.el.firstChild.innerHTML = `${a}${den() ? ` + ${den()}` : ''}${di() ? ` − ${di()}` : ''}${lv === 3 ? ` = ${co()}` : ''}`; };
      const dat = async (s, tren, ms = 650) => { if (s.tren === tren) return; s.tren = tren; let to = s.nha; if (s.trang ? !tren : tren) { if (s.trang) { const used = D.filter(q => q !== s && q.trang && !q.tren).map(q => q.cho); s.cho = range(12).find(i => !used.includes(i)); to = [-7.7 - (s.cho % 2) * 1.9, -5.4 + Math.floor(s.cho / 2) * 1.9]; } else { const used = D.filter(q => q !== s && !q.trang && q.tren).map(q => q.cho); s.cho = range(12).find(i => !used.includes(i)); to = ghe(a + s.cho); } } s.x = fx + to[0]; s.z = fz + 8 + to[1]; ve(); const g = { g: s.pad.g, x: s.pad.x, z: s.pad.z }; s.pad.x = s.x; s.pad.z = s.z; G.sfx('pop'); await hop(g, s.x, s.z, ms); };
      const ve0 = async ms => { await all(D, s => dat(s, s.trang, ms)); }, lam = async (den_, di_, ms, cham) => { const l = [...D.filter(s => !s.trang).slice(0, den_).map(s => [s, true]), ...D.filter(s => s.trang).slice(a - di_).map(s => [s, false])]; for (const [s, k] of l) { if (cham) { await dat(s, k, 600); await m.nap(200); } else quiet(dat(s, k, ms)); } };
      const uocs = lv < 3 ? [op > 0 ? b : 0, op < 0 ? b : 0] : t > a ? [t - a, 0] : [0, a - t], eq3 = () => [N[a], ...(den() ? [P.cong, N[den()]] : []), ...(di() ? [P.tru, N[di()]] : []), P.bang, N[co()]];
      await m.make({ key: lv < 3 ? `dung-${a}-${op > 0 ? 'cong' : 'tru'}-${b}` : `tudat-${a}-${t}`, label: lv < 3 ? `Dựng cảnh cho ${a} ${op > 0 ? '+' : '−'} ${b}` : `Tự đặt đề từ ${a} thành ${t}`, skill: 'toan.datde', shot: { x: 0, z: -1.6, y: 1.6, dist: 23, pitch: .56 },
        build(api) {
          range(a).forEach(i => { const s = api.pad(...ghe(i), '', q => dat(q, !q.tren), { build: duck('#ffffff'), pad: false, r: 1.15 }); s.trang = s.tren = true; s.nha = ghe(i); D.push(s); });
          range(cho).forEach(i => { const n = [7.7 + (i % 2) * 1.9, -5.4 + Math.floor(i / 2) * 1.9], s = api.pad(...n, '', q => dat(q, !q.tren), { build: duck('#ff9a3d'), pad: false, r: 1.15 }); s.trang = s.tren = false; s.nha = n; D.push(s); });
          bang = tag(lv < 3 ? `<b style="font-size:74px">${a} ${op > 0 ? '+' : '−'} ${b}</b>` : `<b style="font-size:66px">? = ${t}</b>`, fx - (lv === 2 ? 0 : 2.7), 4.7, fz + .9); if (lv !== 2) live = tag('', fx + 2.9, 4.7, fz + .9); ve();
        },
        check: () => (lv === 3 ? co() === t || { n: co() } : op > 0 ? (!di() && den() === b) || { sai: di() > 0, n: den() } : (!den() && di() === b) || { sai: den() > 0, n: di() }), reset: () => { quiet(ve0(400)); }, wrong: () => { quiet(lam(...(lv === 3 ? [t > a ? 1 : 0, t > a ? 0 : 1] : op > 0 ? [b - 1, 0] : [0, b - 1]), 60)); }, solve: async fast => { await ve0(fast ? 60 : 400); await lam(...uocs, 60, !fast); },
        ask: () => m.say(lv < 3 ? [P.dung, N[a], op > 0 ? P.cong : P.tru, N[b], M.cham] : [P.san, N[a], P.vit, Q.dat(t), M.cham]),
        explain: e => m.say(lv === 3 ? [P.san, N[e.n], e.n < t ? P.chuaDu : P.qua, Q.dat(t)] : e.sai ? [op > 0 ? P.dCong : P.dTru, P.dir] : [P.dua, N[e.n], e.n < b ? P.chuaDu : P.qua, P.dSau]), brief: () => m.say(lv === 3 ? Q.dat(t) : [op > 0 ? P.dCong : P.dTru, P.dSau]),
        after: async () => {
          const x = den(), y = di(), dz = eq3(); await ve0(350); m.shot({ x: fx, z: fz + 4, y: 1.8, yaw: 0, dist: 17, pitch: .42 }); await m.say(P.dien);
          const s = quiet(m.say(lv === 3 ? dz : F.vi(a, op, b))); await lam(x, y, 900); await m.nap(900); await s; quiet(all(D.filter(q => q.tren), (q, i) => hop({ g: q.pad.g, x: q.x, z: q.z }, q.x, q.z, 800 + i * 40))); await m.say(lv === 3 ? M.hay : op > 0 ? P.viCong : P.viTru);
        } });
      bang.remove(); if (live) live.remove(); man.remove(); re.remove();
    }

    // ================= HỒI 3: hai tháp rơm (trò Hai Tháp Khối). Mức 1, 2: cổng hội phải thăng bằng, mức 3: cầu trượt
    {
      const g0 = pick(['X', 'C']), v = pick(THAP[lv]), tx = { [g0]: fx - 3.3, [kia(g0)]: fx + 3.3 }, tz = fz + .9, T = { X: [], C: [] }, cao = g0, thap = kia(g0), a = v[0], b = lv < 3 ? v[1] : a + v[2] * v[1], d = lv < 3 ? a - b : v[1], more = v[2] > 0;
      const dinh = t => T[t].length * BH, len = (t, i) => [tx[t], i * BH, tz]; let xa = null, bi = null, tam = [];
      const them = async (t, from, ms = 480) => { const i = T[t].length, q = m.prop(bale(t), ...(from || len(t, i + 3)), { shadow: false }); T[t].push(q); await q.move(...len(t, i), ms, from ? 2.4 : 0); G.sfx('pop'); }, bot = t => { const q = T[t].pop(); if (q) q.remove(); };
      // xà ngang nghiêng theo hai tháp, bí ngô trượt về bên thấp
      const canh = async (ms = 450) => { const hl = dinh(cao), hr = dinh(thap), an = Math.atan2(hr - hl, 6.6), y1 = (hl + hr) / 2, z0 = xa.g.rotation.z, y0 = xa.g.position.y, p0 = xa.p || 0, p1 = lv === 3 || Math.abs(hr - hl) < .1 ? 0 : (hr < hl ? 1 : -1) * 3.2; await m.tween(ms, u => { const r = z0 + (an - z0) * u, k = p0 + (p1 - p0) * u, y = y0 + (y1 + .14 - y0) * u; xa.g.rotation.z = r; xa.g.position.y = y; bi.g.position.set(fx + Math.cos(r) * k - Math.sin(r) * .32, y + Math.sin(r) * k + Math.cos(r) * .32, tz); bi.g.rotation.z = r - (k - p0) * .9; }); xa.p = p1; bi.g.rotation.z = an; };
      const noi = async (cham = true) => { const n = Math.min(T.X.length, T.C.length); wipe(tam); for (let i = 0; i < n; i++) { tam.push(m.prop(p => p.box(0, .15, 0, 4.3, .2, .2, '#58c43a', { flat: 1 }), fx, i * BH, tz + .7, { shadow: false })); if (cham) { G.sfx('pop'); await m.nap(170); } } for (const t of ['X', 'C']) T[t].slice(n).forEach((q, i) => tam.push(m.prop(glow, tx[t], (n + i) * BH, tz + .06, { shadow: false }))); await m.nap(400); };
      const cam = { x: fx, z: fz + 2, y: 3.2, yaw: 0, dist: 17, pitch: .3 }, S0 = { x: fx, z: fz + 5.6, y: 2.4, yaw: 0, dist: 24, pitch: .5 };
      await m.go({ x: fx, z: fz + 10.6 }, { say: lv === 3 ? M.doc : M.cong, icon: '🌾', r: 2.4 }); hold(cam); for (let i = 0; i < a; i++) await them(cao, null, 130); if (lv < 3) for (let i = 0; i < b; i++) await them(thap, null, 130);
      xa = m.prop(beam, fx, lv === 3 ? 0 : 6, tz, { shadow: false }); bi = m.prop(lv === 3 ? pig : pumpkin, fx, 6.4, tz, { shadow: false, s: lv === 3 ? 1 : .85 }); if (lv === 3) { xa.g.visible = bi.g.visible = false; } else await canh(700); free();
      const nha = []; let last = [];
      const lay = async s => { s.off = true; s.pad.g.visible = false; last.push(s); await them(thap, [s.x, .3, s.z]); if (lv === 1) await canh(300); }, traLai = async () => { const s = last.pop(); if (!s) return; bot(thap); s.off = false; s.pad.g.visible = true; s.armed = true; G.sfx('pop'); if (lv === 1) await canh(300); }, lai = () => { wipe(tam); while (last.length) quiet(traLai()); };
      const rai = async (k, cham) => { while (last.length < k) { const x = quiet(lay(nha.find(s => !s.off))); if (cham) await x; } };
      const xep = (goal, o) => m.make({ ...o, skill: 'toan.honkem', shot: { x: 0, z: -2.4, y: 2.4, dist: 24, pitch: .5 }, build(api) { bay(goal - b0 + 2).forEach(q => nha.push(api.pad(q.x - api.at.x, q.z - api.at.z, '', lay, { build: bale(thap), pad: false, r: 1.45 }))); api.pad(-10, 4, '↩️', traLai, { color: '#ffb98a' }); }, reset: lai, solve: async fast => { lai(); await rai(goal - b0, !fast); } }), b0 = lv < 3 ? b : 0;
      if (L1) await xep(a, { key: `them-${a}-${b}`, label: `Thêm cho bằng nhau: ${a} và ${b}`, check: () => T[thap].length === a || (T[thap].length < a ? 'low' : 'high'), wrong: () => { quiet(rai(d + 1)); }, ask: P.add, explain: async e => { m.shot(cam); await m.say(P[e]); quiet(noi()); await m.say(P.join); m.shot(S0); }, brief: () => m.say(F.fix(d)), after: async () => { m.shot(cam); await noi(); await m.say([P.even, F.fix(d)]); } });
      else if (lv === 2) await m.count({ key: `kem-${b}-${a}`, label: `${b} ít hơn ${a} mấy`, skill: 'toan.honkem', n: d, spread: d + 3, item: { icon: thap === 'X' ? '🟦' : '🟧', build: bale(thap) }, ask: () => { m.shot(S0); return m.say([F.quest(thap), P.add]); },
        explain: async g => { m.shot(cam); const k = Math.min(g, 7); for (let i = 0; i < k; i++) await them(thap, [me.x, 2.4, me.z], 260); await canh(500); await m.say(g === a || g === b ? [P.whole, P.only] : g < d ? P.low : P.high); for (let i = 0; i < k; i++) bot(thap); await canh(300); quiet(noi()); await m.say([P.join, P.count]); wipe(tam); m.shot(S0); }, brief: () => m.say(F.fact(thap, false, d)),
        after: async () => { m.shot(cam); quiet(m.walk(fx, fz + 7)); await noi(false); for (let i = 0; i < d; i++) await them(thap, [me.x, 2.4, me.z], 380); wipe(tam); await canh(600); await m.say([F.fact(thap, false, d), F.know(d)]); } });
      else await xep(b, { key: `xay-nguoc-${a}-${b}`, label: `Có ${a}, ${more ? 'ít' : 'nhiều'} hơn tháp kia ${d}`, check: () => T[thap].length === b || { n: T[thap].length }, wrong: () => { quiet(rai(b - 1)); }, ask: () => m.say([F.has(cao, a), F.fact(cao, !more, d), F.build(thap)]),
        explain: async e => { m.shot(cam); quiet(noi()); await m.say(e.n === a || e.n > a !== more ? F.must(thap, more) : [P.join, P.count]); await m.say(F.fact(cao, !more, d)); m.shot(S0); }, brief: () => m.say(F.must(thap, more)), after: async () => { m.shot(cam); await noi(); await m.say([F.fact(thap, more, d), F.know(d)]); } });
      wipe(tam); hold(cam);
      if (lv === 3) {                                                  // heo con trượt thử
        xa.g.visible = true; xa.g.position.y = 6; await canh(600); bi.g.visible = true; const an = xa.g.rotation.z, tren = an > 0 ? 1 : -1, y = xa.g.position.y, o = k => [fx + Math.cos(an) * k - Math.sin(an) * .35, y + Math.sin(an) * k + Math.cos(an) * .35]; bi.g.rotation.set(0, -tren * PI / 2, 0); bi.g.rotation.z = 0; G.sfx('star'); const s = quiet(m.say(P.truot));
        await m.tween(1100, u => { const [x, yy] = o(tren * (3.3 - 7.4 * u)); bi.g.position.set(x, yy, tz); }); const [x0, y0] = o(-tren * 4.1); await m.tween(700, u => { bi.g.position.set(x0 - tren * 2.6 * u, y0 * (1 - u) + .14 + Math.sin(u * PI) * 1.4, tz + u); }); await s;
      } else { const co = m.prop(p => { for (let i = 0; i < 9; i++) p.cone((i - 4) * .95, -.1, .75, .34, .7, ['#ff5f5f', '#ffd23f', '#57bf62', '#5fb8f3'][i % 4], { seg: 3, rx: PI, flat: 1 }); }, fx, dinh(cao) + .1, tz + .1, { shadow: false }); tam.push(co); G.sfx('star'); await m.tween(700, u => { bi.g.position.y = dinh(cao) + .46 + Math.abs(Math.sin(u * PI * 2)) * .6; }); }
      free(); wipe(T.X); wipe(T.C); wipe(tam); xa.remove(); bi.remove();
    }

    // ================= HỒI 4: cá, cua, ếch, ốc xếp thành bảng cột (trò Bảng Chiến Lợi Phẩm)
    {
      const cot = {}, tick = () => { for (const k in cot) { const c = cot[k], s = C.W.pads.find(q => !q.off && q.o.cot === k); if (s && !c.im) { c.x += (s.x - c.x) * .25; c.all.forEach(q => { if (!q.bay) q.g.position.x = c.x; }); } } }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const mo = (k, x, z) => { const c = cot[k] = { k, x, z, o: [], all: [m.prop(foot, x, 0, z, { shadow: false })] }; c.nen = tag(A[k][0], 0, 0, 0); c.nen.remove(); return c; };
      const len = async (k, from, ms = 420) => { const c = cot[k], y = .3 + c.o.length * CH, q = m.prop(cell(k), ...(from || [c.x, y, c.z]), { shadow: false }); c.o.push(q); c.all.push(q); if (from) { q.bay = true; await q.move(c.x, y, c.z, ms, 2); q.bay = false; } }, xuong = k => { const c = cot[k], q = c.o.pop(); if (q) { c.all.splice(c.all.indexOf(q), 1); q.remove(); } }, dep = () => { for (const k in cot) { wipe(cot[k].all); delete cot[k]; } };
      const nhay = async l => { for (const q of l) { G.sfx('pop'); await m.tween(260, u => { q.g.scale.setScalar(1 + Math.sin(u * PI) * .22); }); } }, dem = k => (cot[k].o.length ? [P.col, N[cot[k].o.length], P.con] : [P.none]);
      const moi = k => p => p.at(0, .1, .3, 0, CON[k], 1.35), cz = fz + 1.1, X3 = [-6.6, 0, 6.6], cam = { x: fx, z: fz + 5.6, y: 2.6, yaw: 0, dist: 22, pitch: .44 };
      const luoi = l => { const g = G.shuffle(l), n = Math.ceil(g.length / 2); return [m.prop(p => { p.box(0, 0, 0, n * 1.65 + 1, .07, 3.6, '#9a6a3c', { flat: 1 }); p.box(0, .02, 0, n * 1.65 + .6, .08, 3.2, '#fff0cc', { flat: 1 }); for (let i = 0; i <= n * 2; i++) p.box((i - n) * .82, .06, 0, .05, .06, 3.2, '#d9b071', { flat: 1 }); for (let i = -2; i <= 2; i++) p.box(0, .06, i * .65, n * 1.65 + .6, .06, .05, '#d9b071', { flat: 1 }); }, fx, 0, fz + 8.2, { shadow: false }), ...g.map((k, i) => Object.assign(m.prop(CON[k], fx + ((i % n) - (n - 1) / 2) * 1.65, .12, fz + 7.5 + Math.floor(i / n) * 1.6, { shadow: false, s: .95 }), { k }))]; };
      const go4 = m.go({ x: fx, z: fz + 11 }, { say: M.ruong, icon: '🦀', r: 2.4 }); await go4;
      if (lv < 3) {
        const cp = pick(CAP), z = pick(KS.filter(k => !cp.includes(k))), [x, y] = L1 ? [3, 2] : pick([[5, 3], [5, 2], [4, 3], [4, 2]]), w = L1 ? 1 : pick([1, 2]), want = { [cp[0]]: x, [cp[1]]: y, [z]: w }, ks = G.shuffle(Object.keys(want)), items = [];
        ks.forEach((k, i) => { mo(k, fx + X3[i], cz); }); for (const k of ks) { const co = L1 ? 0 : Math.max(0, want[k] - (k === cp[0] ? 2 : k === cp[1] ? 2 : 1)); for (let i = 0; i < co; i++) await len(k); for (let i = co; i < want[k]; i++) items.push({ bin: k, build: q => CON[k](q) }); }
        await m.sort({ key: 'xep-cot-' + (x + y + w), label: 'Xếp vật vào biểu đồ cột', skill: 'toan.bieudo', at: { x: fx, z: fz + 9 }, bins: ks.map(k => ({ id: k, cot: k, build: moi(k), color: A[k][1] })), items, ask: P.build, explain: it => [P.lost, F.home(it.bin)], placed: async it => { await len(it.bin, [me.x, 2.4, me.z]); }, after: P.built });
        const lon = Math.random() < .5, dich = lon ? cp[0] : z;
        if (L1) await m.choose({ key: lon ? 'nhieu-nhat' : 'it-nhat', label: `Đọc biểu đồ: ${lon ? 'nhiều' : 'ít'} nhất`, skill: 'toan.bieudo', at: { x: fx, z: fz + 9 }, shot: cam, options: ks.map(k => ({ ok: k === dich, k, cot: k, build: moi(k), color: A[k][1] })), ask: lon ? P.most : P.least, explain: async o => { quiet(nhay(cot[o.k].o)); await m.say([...dem(o.k), lon ? P.higher : P.lower]); }, brief: () => m.say(lon ? P.mostA : P.leastA), after: async o => { quiet(nhay(cot[o.k].o)); await m.say(lon ? P.mostA : P.leastA); } });
        else {
          const [p, q] = cp, df = x - y, less = Math.random() < .5, bad = G.shuffle([...new Set([x, y, df + 1])].filter(n => n !== df)).slice(0, 2);
          await m.choose({ key: `hon-${x}-${y}`, label: `${x} hơn ${y} mấy`, skill: 'toan.bieudo', at: { x: fx, z: fz + 12.2 }, gap: 5, shot: { x: fx, z: fz + 7.6, y: 2.4, yaw: 0, dist: 23, pitch: .6 }, options: [df, ...bad].map(n => ({ ok: n === df, n, html: String(n), y: .15 })), ask: () => m.say((less ? F.less : F.more)(p, q)),
            explain: async o => { await m.say([P.chose, N[o.n]]); if (o.n === x || o.n === y) await m.say(P.wholeC); const s = quiet(m.say(P.pair)); for (let i = 0; i < y; i++) await all([cot[p].o[i], cot[q].o[i]], r => nhay([r])); await s; quiet(nhay(cot[p].o.slice(y))); await m.say(P.extra); }, brief: async () => { quiet(nhay(cot[p].o.slice(y))); await m.say(P.extra); }, after: async () => { quiet(nhay(cot[p].o.slice(y))); await m.say([P.know, N[df], P.con]); } });
        }
      } else {
        // nghe manh mối, nhặt từng con lên cột
        const n = 3, c1 = pick(CLUES), c2 = pick(CLUES.filter(q => q[0] !== c1[0])), want = { [c1[0]]: n + c1[1], [c2[0]]: n + c2[1] }, ks = [c1[0], c2[0]], con = [], cu = []; [ks[0], 'ca', ks[1]].forEach((k, i) => mo(k, fx + X3[i] * .8, fz + .9)); for (let i = 0; i < n; i++) await len('ca'); const nhan = [ks[0], 'ca', ks[1]].map((k, i) => tag(A[k][0], fx + X3[i] * .8, .05, fz + 2.7));
        const lay = async s => { s.off = true; s.pad.g.visible = false; cu.push(s); await len(s.k, [s.x, .3, s.z]); }, tra = () => { const s = cu.pop(); if (!s) return; xuong(s.k); s.off = false; s.pad.g.visible = true; s.armed = true; G.sfx('pop'); }, lai = () => { while (cu.length) tra(); }, rai = async (w, cham) => { lai(); for (const k of ks) for (let i = 0; i < w[k]; i++) { const x = quiet(lay(con.find(s => s.k === k && !s.off))); if (cham) await x; } };
        await m.make({ key: `manh-moi-${ks.map((k, i) => k + [c1, c2][i][1]).sort().join('-')}`, label: 'Dựng biểu đồ theo manh mối', skill: 'toan.bieudo', shot: { x: 0, z: -2, y: 2, dist: 24, pitch: .52 },
          build(api) { const l = G.shuffle(ks.flatMap(k => range(want[k] + 1).map(() => k))), sp = bay(l.length); l.forEach((k, i) => { const s = api.pad(sp[i].x - api.at.x, sp[i].z - api.at.z, '', lay, { build: p => CON[k](p), pad: false, r: 1.3 }); s.pad.g.scale.setScalar(1.35); s.k = k; con.push(s); }); api.pad(-10, 4, '↩️', tra, { color: '#ffb98a' }); },
          check: () => { const k = ks.find(q => cot[q].o.length !== want[q]); return k ? { k } : true; }, reset: lai, wrong: () => { quiet(rai({ ...want, [ks[0]]: want[ks[0]] + 1 })); }, solve: async fast => rai(want, !fast), ask: () => m.say([P.riddle, P.board, N[n], F.con('ca'), c1[2], c2[2]]),
          explain: async e => { quiet(nhay(cot[e.k].o)); await m.say([...dem(e.k), e.k === c1[0] ? c1[2] : c2[2], P.start]); }, brief: e => m.say(e.k === c1[0] ? c1[2] : c2[2]), after: async () => { quiet(nhay(cot[c1[0]].o)); await m.say(c1[2]); quiet(nhay(cot[c2[0]].o)); await m.say(c2[2]); } });
        nhan.forEach(q => q.remove()); dep();
        // một cột xếp sai so với lưới
        const nums = G.shuffle(pick([[5, 3, 4], [4, 2, 5], [3, 5, 2], [4, 5, 3]])), k3 = some(KS, 3), i0 = rnd(3), sai = k3[i0], v = nums[i0] + (nums[i0] < 5 ? pick([1, -1]) : -1), net = luoi(k3.flatMap((k, i) => Array(nums[i]).fill(k))); k3.forEach((k, i) => mo(k, fx + X3[i], cz - 1)); for (const k of k3) for (let i = 0; i < (k === sai ? v : nums[k3.indexOf(k)]); i++) await len(k);
        const trong = async k => { quiet(nhay(net.filter(q => q.k === k))); await m.say([P.net, N[nums[k3.indexOf(k)]], F.con(k)]); };
        await m.choose({ key: 'cot-sai', label: 'Tìm cột sai trong biểu đồ', skill: 'toan.bieudo', shot: { x: fx, z: fz + 6.4, y: 1.8, yaw: 0, dist: 23, pitch: .6 }, options: k3.map(k => ({ ok: k === sai, k, cot: k, build: moi(k), color: A[k][1] })), ask: [P.bad, M.luoi], explain: async o => { await trong(o.k); quiet(nhay(cot[o.k].o)); await m.say([...dem(o.k), P.okCol]); }, brief: () => m.say(P.okCol),
          after: async () => { quiet(nhay(cot[sai].o)); await m.say([P.badA, ...dem(sai)]); await trong(sai); if (v < nums[i0]) await len(sai, [me.x, 2.4, me.z]); else xuong(sai); await m.say(P.fit); } }); wipe(net);
      }
      dep(); C.W.ticks.delete(tick);
    }

    // ================= BẤT NGỜ: nắng to quá, kho bắp nổ tung
    {
      const bo = m.npc('nfarm'), l = []; hold({ x: kx - .5, z: kz + 1, y: 3, dist: 14, pitch: .26 }); const s = quiet(m.say(M.nang)); await m.tween(1900, u => { const k = 1 + u * .3 + Math.sin(u * 45) * .03; kho.g.scale.set(k, 1 + u * .12, k); nap.g.position.y = 3.14 + u * .5 + Math.abs(Math.sin(u * 22)) * .35; nap.g.rotation.z = Math.sin(u * 40) * .12; }); await s;
      G.sfx('win'); kho.g.scale.set(1, 1, 1); m.shot({ x: fx + 5.5, z: fz + 3, y: 3, yaw: 0, dist: 21, pitch: .36 }); quiet(nap.move(kx - 6, 0, kz + 5.4, 1500, 9));
      const bay = range(12).map(i => { const q = m.prop(popMany(10, 2.9, .55, 2.9, 1.9), kx, 3, kz, { shadow: false }); l.push(q); const x = fx - 6 + (i % 4) * 4.6 + Math.random(), z = fz + 1 + Math.floor(i / 4) * 3.4; return q.move(x, 0, z, 1100 + i * 110, 6 + (i % 3) * 1.5); }); quiet(Promise.all(bay)); m.play('cheer', 1400).catch(() => {}); await m.say(M.bum); await Promise.all(bay);
      const bx = bo ? bo.x : fx + 12, bz = bo ? bo.z : fz + 2.6, y = bo ? bo.yaw || 0 : 0, mx = bx + Math.sin(y) * .75, mz = bz + Math.cos(y) * .75, rau = m.prop(p => { for (let i = 0; i < 11; i++) popOne(p, (i % 5 - 2) * .2, -Math.floor(i / 5) * .22 - Math.abs(i % 5 - 2) * -.06, 0, 1.15); }, mx, 1.75, mz, { ry: y, shadow: false }); m.prop(popMany(9, 1.3, .3, 1.1, 1.5), bx, 3.05, bz, { shadow: false });
      m.shot({ x: bx - .6, z: bz + .4, y: 2.1, yaw: y * .6, dist: 8, pitch: .2 }); await m.tween(900, u => { rau.g.position.y = 1.75 + (1 - u) * 5; }); G.sfx('pop'); const cuoi = quiet(m.say(M.rau)); await m.tween(1500, u => { rau.g.rotation.z = Math.sin(u * 22) * .16 * (1 - u); rau.g.position.y = 1.75 + Math.abs(Math.sin(u * 16)) * .1 * (1 - u); }); await cuoi; free(); kho.remove();
    }

    // ================= HỒI 5: chở bắp rang ra Quảng Trường, phát túi cho heo con
    const qx = Z.x, qz = Z.z; await m.ride('buggy', { say: M.di, at: { x: fx + 2, z: fz + 12 } }); m.carry({ build: popBox }); await m.go({ x: qx + 21, z: qz + 9 }, { icon: '🍿', r: 5.5 }); m.unride(); await m.go({ x: qx + 6, z: qz + 9 }, { icon: '🍿', r: 3 }); m.carry(null);
    const heo = [], ux = qx - 7.4, uz = qz + 1.2, leu = m.prop(tent, ux, 0, uz, { sr: 2.6 }), cho = i => [qx - 3.6 + (i % 7) * 1.75, qz + .6 + Math.floor(i / 7) * 2], hien = n => { wipe(heo); range(n).forEach(i => heo.push(pet(pig, ...cho(i), 1.08))); };
    if (lv === 2) {                                                    // xem heo chạy ra, rồi đi qua các bảng số, dấu để ghép phép tính cho cảnh
      const [now, b] = pick(TRON[2]), r = now - b, lac = pick([r + 1, r - 1].filter(x => x !== b)), ngoai = [], xong = [], cam = { x: qx - 1, z: qz + 2, y: 2, yaw: 0, dist: 18, pitch: .38 };
      const S0 = { x: qx, z: qz + 8, y: 2, yaw: 0, dist: 22.5, pitch: .5 }, o4 = () => `<span>${range(4).map(i => `${i === 3 ? '= ' : ''}${xong[i] == null ? '<span style="opacity:.35">▢</span>' : xong[i]}`).join(' ')}</span>`, ra = async () => { range(b).forEach(i => ngoai.push(pet(pig, ux, uz + 2.8, .95))); await all(ngoai, (h, i) => hop(h, qx + 1.4 + i * 1.9, qz + .3 + (i % 2) * 1.1, 1500 + i * 130)); };
      hold(cam); await m.nap(700); let bang = tag(`🐷 ${now}`, ux, 5.4, uz + 1); await m.say(Q.leu(now)); { const t = quiet(m.say(Q.ra(b))); await ra(); await t; } bang.remove(); bang = tag(o4(), qx + 4, 4.1, qz); free();
      await m.order({ key: `ghep-${now}-tru-${b}`, label: `Xem cảnh, ghép ${now} − ${b} = ${r}`, skill: 'toan.datde', at: { x: qx, z: qz + 10.4 }, gap: 3.8, shot: S0, lift: false,
        items: [now, '−', b, r].map((x, pos) => ({ x, pos })).concat({ x: '+' }, { x: lac }).map(o => ({ ...o, html: String(o.x), cls: 'item', y: 1.3, color: o.x === '−' || o.x === '+' ? '#ffb98a' : '#8fd3ff' })), ask: again => m.say([...(again ? [Q.leu(now), Q.ra(b)] : []), P.ghep]),
        explain: async (o, pos) => { if (pos < 3) return m.say(pos === 0 ? [P.thu, Q.leu(now)] : pos === 1 ? (o.x === '+' ? P.dauTru : P.thu) : [P.thu, Q.ra(b)]); m.shot(cam); leu.g.visible = false; ngoai.forEach(h => { h.g.visible = false; }); range(r).forEach(i => heo.push(pet(pig, ...cho(i), 1.08))); await m.say(P.kq); await cheerHop(heo); wipe(heo); leu.g.visible = true; ngoai.forEach(h => { h.g.visible = true; }); m.shot(S0); },
        brief: (o, pos) => m.say(pos === 0 ? Q.leu(now) : pos === 1 ? P.dauTru : pos === 2 ? Q.ra(b) : F.eq(now, -1, b)), placed: async (o, pos) => { xong[pos] = o.x; bang.el.firstChild.innerHTML = o4(); await m.nap(250); },
        after: async () => { m.shot({ ...cam, dist: 17 }); wipe(ngoai); range(r).forEach(i => heo.push(pet(pig, ...cho(i), 1.08))); const tui = heo.map(() => m.prop(popBag, me.x, 2.4, me.z, { shadow: false, s: .6 })); quiet(all(tui, (q, i) => q.move(heo[i].x + .75, 0, heo[i].z + .8, 600 + i * 90, 2.5)).then(() => cheerHop(heo))); await m.say(F.vi(now, -1, b)); await m.nap(500); wipe(tui); } }); bang.remove(); wipe(heo);
    }
    if (lv === 3) {
      const [b, now] = pick(TRON[3]), r = now - b, cam = { x: qx - 3, z: qz + 2, y: 2, dist: 16, pitch: .38 }, S0 = { x: qx, z: qz + 7, y: 1.8, yaw: 0, dist: 23, pitch: .6 };
      hold(cam); await m.nap(700); let bang = tag('🐷 ?', ux, 5.4, uz + 1); await m.say(M.bi); { const t = quiet(m.say(Q.vao(b))), l = range(b).map(i => pet(pig, qx + 6 + i * .8, qz + 1 + (i % 2) * 1.4, .85)); await all(l, (h, i) => hop(h, ux, uz + 2.8, 1500 + i * 130)); wipe(l); await t; }
      bang.remove(); bang = tag(`🐷 ? + ${b} = ${now}`, ux + 1.6, 5.4, uz + 1); await m.say(Q.gio(now)); free();
      await m.count({ key: `dau-cong-${b}-${now}`, label: `? + ${b} = ${now}`, at: 'plaza', n: r, item: { icon: '🍿', build: popBag }, ask: again => { m.shot(S0); return m.say([...(again ? [Q.vao(b), Q.gio(now)] : []), M.thuong]); },
        explain: async g => { m.shot({ ...cam, yaw: 0, dist: 18 }); hien(now); await m.say([P.chose, N[g]]); await m.say(g >= now ? P.dauIt : g < r ? P.it : P.nhieu); const t = quiet(m.say(P.raLai)); await all(heo.slice(r), (h, i) => hop(h, qx + 11, h.z, 1200 + i * 100)); heo.splice(r).forEach(h => h.remove()); await t; wipe(heo); m.shot(S0); }, brief: () => m.say(F.eq(now, -1, b)),
        after: async () => { m.shot({ ...cam, yaw: 0, dist: 18 }); hien(r); quiet(cheerHop(heo)); await m.say([F.eq(now, -1, b), P.dauIt]); } }); bang.remove(); wipe(heo);
    }

    // ---------- hội mùa: đài phun nước phun bắp rang
    hold({ x: qx, z: qz - 1, y: 3, dist: 21, pitch: .36 }); const doan = [...range(5).map(i => pet(pig, qx - 9 + i * 1.7, qz + 3.4 + (i % 2) * 1.2, .9)), ...range(5).map(i => pet(i % 2 ? chick : duck('#ffffff'), qx + 3 + i * 1.6, qz + 3.4 + (i % 2) * 1.2, .95))];
    leu.remove(); await Promise.all([m.walk(qx, qz + 1.6), m.say(M.phun)]); const thung = m.prop(popBox, me.x, 2.4, me.z, { shadow: false }); await thung.move(qx, 3, qz - 6, 900, 3); thung.remove(); G.sfx('win');
    const hat = range(14).map(i => m.prop(popMany(7, 1.1, .8, 1.1, 2.3), qx, 3, qz - 7, { shadow: false })), t0 = C.now, phun = t => hat.forEach((q, i) => { const u = ((t - t0) * .55 + i / 14) % 1, g = i * 2.4, R = u * (3.5 + (i % 4) * 1.5); q.g.position.set(qx + Math.cos(g) * R, 4.2 + Math.sin(u * PI) * 4.6 - u * 3.6, qz - 7 + Math.sin(g) * R * .9); q.g.rotation.y = t * 2 + i; }); C.W.ticks.add(phun); m.clean(() => C.W.ticks.delete(phun));
    m.prop(p => { for (let i = 0; i < 46; i++) popOne(p, Math.cos(i * 2.4) * (5.4 + (i % 6) * .55), .05, Math.sin(i * 2.4) * (5.4 + (i % 6) * .55), 1.5); }, qx, 0, qz - 7, { shadow: false }); let nhay = true; m.clean(() => { nhay = false; });
    m.play('cheer', 2200).catch(() => {}); quiet((async () => { for (let i = 0; i < 6 && nhay; i++) await cheerHop(doan); })()); await m.say(M.mua); await m.nap(1400);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = new Set([...Object.values(P), ...Object.values(M), ...N.slice(0, 16)]), add = (...l) => l.forEach(x => o.add(x)), eq = (a, op, b) => add(F.eq(a, op, b));
    for (let n = 1; n < 16; n++) add(F.lay(n));
    for (const [a, b] of VAO[1]) { add(Q.sanGa(a), Q.den(b), F.vi(a, 1, b)); eq(a, 1, b); } for (const [a, b] of VAO[2]) { add(Q.chGa(a), Q.vao(b), F.vi(a, 1, b)); eq(a, 1, b); }
    for (const [a, op, b, d] of VAO[3]) { add(Q.chGa(a), op > 0 ? Q.vao(b) : Q.ra(b), op > 0 ? Q.ra(d) : Q.vao(d)); eq(a, op, b); eq(a + op * b, -op, d); }
    for (const lv of [1, 2]) for (const [a, op, b] of DIEN[lv]) add(F.vi(a, op, b)); for (const [, t] of DIEN[3]) add(Q.dat(t));
    for (const t of ['X', 'C']) { add(F.quest(t), F.build(t), F.must(t, true), F.must(t, false)); for (const d of [2, 3, 4, 5]) add(F.fact(t, true, d), F.fact(t, false, d)); for (const [a] of THAP[3]) add(F.has(t, a)); }
    for (const [a, b] of THAP[1]) add(F.fix(a - b)); for (const d of [2, 3, 4, 5]) add(F.know(d)); for (const k of KS) add(F.con(k), F.home(k)); for (const [a, b] of CAP) add(F.more(a, b), F.less(a, b)); CLUES.forEach(c => add(c[2]));
    for (const [n, b] of TRON[2]) { add(Q.leu(n), Q.ra(b), F.vi(n, -1, b)); eq(n, -1, b); } for (const [b, n] of TRON[3]) { add(Q.vao(b), Q.gio(n)); eq(n, -1, b); }
    return [...o];
  };

  C.mission({ id: 'g_loivan', kid: 'bum', thay: ['q_loivan', 'q_datde', 'q_honkem', 'q_bieudo'], area: 'toan', skill: 'toan.loivan', title: 'Đội trưởng mùa gặt và mưa bắp rang', icon: '🌽', giver: 'nfarm', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Nhà phát minh nhí và cỗ máy mang ủng": đẩy cục đá có đầu máy bên trong ra nắng, tìm món tan trong nước cho máy uống,
// chọn vật liệu làm ủng, kéo máy ra công viên, nhặt đồ sắt, quay toa cho nam châm hút nhau, rồi máy mang ủng cho chị Rết.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#ff4d5e', BLUE = '#3f86f0', cap = s => s[0].toUpperCase() + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'kh.tan': 'Tan hay không tan, chảy và đông', 'kh.luc': 'Lực đẩy và lực kéo', 'kh.namcham': 'Nam châm hút gì' });
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- kho đồ. Tên và lời giảng lấy nguyên từ các trò cũ
  const TAN = { muoi: ['muối', 1, '#ffffff'], duong: ['đường', 1, '#fff1cf'], mau: ['màu nước', 1, '#ff4d6d'], mat: ['mật ong', 1, '#ffae1f'], cat: ['cát', 0, '#dba552'], soi: ['sỏi', 0, '#8d93a3'], dau: ['hạt đậu', 0, '#5fae3c'], dauan: ['dầu ăn', 0, '#ffd93b'] };
  const VL = { giay: ['giấy', 1, 1, 0], vai: ['vải', 1, 1, 0], nilon: ['ni lông', 0, 1, 1], kinh: ['kính', 0, 0, 1], kimloai: ['kim loại', 0, 0, 0], caosu: ['cao su', 0, 1, 0], bot: ['bọt biển', 1, 1, 0] };     // thấm nước, uốn được, nhìn xuyên qua
  const NC = { sat: 'Nam châm hút sắt.', go: 'Nam châm không hút gỗ.', nhua: 'Nam châm không hút nhựa.', giay: 'Nam châm không hút giấy.', vai: 'Nam châm không hút vải.', caosu: 'Nam châm không hút cao su.', nhom: 'Nam châm không hút nhôm.', vang: 'Nam châm không hút vàng.', dong: 'Nam châm không hút đồng.' };
  const CHAY = { kem: [1, 'Kem gặp nóng thì chảy ra.'], socola: [1, 'Sô cô la gặp nóng thì mềm và chảy ra.'], da: [1, 'Đá lạnh gặp nóng thì chảy thành nước.'], hon: [0, 'Hòn đá phơi nắng vẫn cứng.'], thia: [0, 'Cái thìa phơi nắng chỉ ấm lên thôi.'], go: [0, 'Khúc gỗ phơi nắng vẫn là khúc gỗ.'] };

  const S = { day: t => `Đây là ${t}.`, tan: k => `${cap(TAN[k][0])} ${TAN[k][1] ? 'tan' : 'không tan'} trong nước.` };
  const T = {
    ret1: 'Chị mới mang được một chiếc thôi!', ret2: 'Chị ra công viên đợi em nhé!',
    dong: 'Đầu máy bị đóng băng trong cục đá rồi!', nang: 'Con đưa nó tới lá cờ, chỗ có nắng nhé.', chon: 'Con chọn đẩy hay kéo?', hai: 'Con chỉ được làm hai lần thôi nhé.', o2: 'Mạnh đi hai ô, nhẹ đi một ô.',
    day: 'Đẩy là làm vật đi ra xa mình.', keo: 'Kéo là làm vật đi về phía mình.', nguoc: 'Lá cờ lại ở phía bên kia.', xa: 'Lực mạnh quá, xe đi qua cờ rồi.', gan: 'Lực nhẹ quá, xe chưa tới cờ.', xa1: 'Nhiều lần quá, xe đi qua cờ rồi.', gan1: 'Một lần chưa đủ, xe chưa tới cờ.', toi: 'Xe tới đúng cờ rồi!',
    D1: 'Đẩy nhẹ', D2: 'Đẩy mạnh', K1: 'Kéo nhẹ', K2: 'Kéo mạnh', mau: 'Xe dừng ở lá cờ màu nào?', sau1: 'Sau lần một, xe mới ở đây.', thu: 'Mình chạy thử nhé!',
    chay: 'Đá lạnh chảy ra thành nước.', hat: 'Hắt xì! Cám ơn cậu, tớ hết lạnh rồi!',
    gio: 'Chú để quên giỏ đồ ngoài nắng!', nong: 'Trời nắng nóng. Món nào sẽ chảy ra?', tu: 'Con cất món đó vào tủ lạnh nhé.', thung: 'Món không chảy thì để vào thùng gỗ.', ngan: 'Cho nước vào ngăn đá thì thành gì?', dongda: 'Nước đông lại thành đá.',
    khat: 'Đầu máy khát nước rồi!', tim: 'Con tìm món tan hết cho nó uống nhé.', khuay: 'Con đổ vào cốc, rồi khuấy lên nhé.', chuaK: 'Con chưa khuấy. Con vào ô cái thìa nhé.', het: 'Hạt biến mất trong nước. Vậy là tan.', con: 'Mình vẫn nhìn thấy nó trong cốc. Vậy là không tan.', conLo: 'Nó vẫn còn trong lọ. Vậy là không tan.', noi: 'Dầu nổi lên trên. Vậy là không tan.', nhanh: 'Khuấy lên thì đường tan nhanh hơn.',
    nhan: 'Chú dán nhãn lộn xộn mất rồi!', nhan1: 'Dấu tích là tan, dấu chéo là không tan.', nhan2: 'Con nhặt hết các lọ dán nhãn sai nhé.', nhanOk: 'Nhãn này đúng rồi con.',
    ung: 'Bây giờ mình làm ủng cho chị Rết.', ung1: 'Con chọn vật liệu nước không thấm qua nhé.', ung2: 'Ủng phải uốn được và chặn được nước.', du: 'Con nhớ phải đủ cả hai điều nhé.', nghe: 'Con nghe rồi chọn vật liệu nhé.',
    tham: 'Nước thấm qua mất rồi.', kin: 'Nước không thấm qua.', uon: 'Vật liệu này uốn cong được.', cung: 'Cứng quá, không uốn được.', xuyen: 'Mình nhìn xuyên qua được.', duc: 'Đục quá, không nhìn xuyên qua được.',
    xe: 'Con lên xe, kéo cỗ máy ra công viên nhé.',
    ba: 'Ba xe được đẩy mạnh như nhau.', nhat: 'Con đoán xem xe nào đi xa nhất?', som: 'Con đoán xem xe nào dừng sớm nhất?', san: 'Sàn trơn nên bánh xe lăn dễ.', tham2: 'Thảm xù xì, giữ bánh xe lại một chút.', cat: 'Cát mềm, bánh xe bị lún nên đi khó.',
    roi: 'Đường xóc quá, phụ tùng rơi hết ra cỏ rồi!', sat: 'Con tìm hết đồ bằng sắt nhé.', kl: 'Không phải kim loại nào cũng dính nam châm.', satOk: 'Con câu được toàn đồ bằng sắt!',
    toa: 'Các toa rời nhau ra mất rồi!', quay: 'Con đứng vào ô tròn để quay toa nhé.', hut: 'Làm cho các toa hút nhau nhé.', dayN: 'Chỗ này hai đầu đang đẩy nhau.', cung2: 'Hai đầu cùng màu thì đẩy nhau.', khac: 'Hai đầu khác màu thì hút nhau.',
    may: 'Máy chạy rồi! Mười chiếc ủng bay ra kìa!', dau: 'Ơ kìa! Máy mang ủng lên cả đầu con rồi!', nhay: 'Ha ha! Chị nhảy được rồi! Cám ơn em!',
  };
  const E = { cs: C.EN('It bends. It is waterproof.'), nl: C.EN('It bends. You can see through it.') };
  const story = h => [`${h} ơi, xưởng phát minh cần con giúp!`, 'Chị Rết có mười cái chân, mang ủng mãi chưa xong!', 'Con cùng chú chế một cỗ máy mang ủng nhé?'], end = 'Xưởng có nhiều phát minh hay quá! Con là nhà phát minh nhí!';

  // ---------- hình trên nhãn
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  // bàn tay bên trái, xe bên phải: đẩy thì mũi tên ra xa tay, kéo thì mũi tên về phía tay. n mũi tên: nhẹ một, mạnh hai
  const force = (d, n, px = 128) => svg(150, 86, px, `<circle cx="20" cy="42" r="15" fill="#ffd2a6" ${st}/><rect x="104" y="20" width="40" height="38" rx="7" fill="#9fe0ff" ${st}/><circle cx="114" cy="66" r="8" fill="${INK}"/><circle cx="135" cy="66" r="8" fill="${INK}"/>` + range(0, n - 1).map(i => { const y = n === 1 ? 42 : 28 + i * 30; return `<path d="M${d > 0 ? 44 : 94} ${y}H${d > 0 ? 88 : 50}" ${st} stroke-width="8"/><path d="M${d > 0 ? 80 : 58} ${y - 11}L${d > 0 ? 94 : 44} ${y}L${d > 0 ? 80 : 58} ${y + 11}Z" fill="${d > 0 ? '#ff9f43' : '#7ed957'}" ${st}/>`; }).join(''));
  const mark = ok => svg(70, 70, 66, ok ? '<path d="M12 38L28 54L58 16" fill="none" stroke="#31a83c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M16 16L54 54M54 16L16 54" stroke="#f0344b" stroke-width="14" stroke-linecap="round"/>');
  const rainPic = no => `<path d="M16 34a14 14 0 0 1 8-26 20 20 0 0 1 36 4 13 13 0 0 1 2 22Z" fill="#cfe6ff" ${st}/><path d="M24 44l-4 12M40 44l-4 12M56 44l-4 12" stroke="#2f8bea" stroke-width="7" stroke-linecap="round"/>` + (no ? '<path d="M8 66H74" stroke="#31a83c" stroke-width="10" stroke-linecap="round"/>' : '');
  const need = two => `<div class="CT-c item" style="flex-direction:row;gap:14px;display:flex">${svg(82, 76, 82, rainPic(1))}${two ? svg(80, 76, 80, `<path d="M12 64C14 22 62 14 66 50" fill="none" ${st} stroke-width="20"/><path d="M12 64C14 22 62 14 66 50" fill="none" stroke="#ff7a6b" stroke-width="11"/><path d="M52 46L68 64L78 42Z" fill="${INK}"/>`) : ''}</div>`;
  const spoonPic = svg(80, 80, 74, `<path d="M22 58L52 28" ${st} stroke-width="13"/><path d="M22 58L52 28" stroke="#c9d3e2" stroke-width="6"/><ellipse cx="58" cy="22" rx="13" ry="16" transform="rotate(45 58 22)" fill="#c9d3e2" ${st}/><path d="M10 40A34 34 0 0 0 40 74" fill="none" stroke="#ff9f43" stroke-width="7" stroke-linecap="round"/>`), turnPic = svg(80, 70, 80, `<path d="M14 40A27 22 0 1 1 40 60" fill="none" ${st} stroke-width="12"/><path d="M14 40A27 22 0 1 1 40 60" fill="none" stroke="#ffd23f" stroke-width="5"/><path d="M46 46V68L24 58Z" fill="#ffd23f" ${st}/>`);

  // ---------- đồ vật
  const eyes = (p, x, y, z, s = 1, gap = .3) => { for (const k of [-1, 1]) { p.ball(x + k * gap * s, y, z, .2 * s, '#ffffff', { seg: 10, sz: .5 }); p.ball(x + k * gap * s + .02, y, z + .09 * s, .11 * s, INK, { seg: 8, sz: .5 }); p.ball(x + k * gap * s + .06 * s, y + .05 * s, z + .15 * s, .035 * s, '#ffffff', { seg: 5 }); p.ball(x + k * gap * 2 * s, y - .24 * s, z - .02, .1 * s, '#ff9fb2', { seg: 7, sz: .3 }); } for (let i = -2; i <= 2; i++) p.box(x + i * .075 * s, y - .36 * s + i * i * .02 * s, z + .05, .11 * s, .05 * s, .05, INK, { flat: 1, rz: i * .42 }); };
  const wheels = (p, xs, r = .42) => { for (const x of xs) for (const s of [-1, 1]) { p.cyl(x, r, s * .82 - .1, r, .2, INK, { rx: PI / 2, seg: 16 }); p.cyl(x, r, s * .82 + (s > 0 ? .11 : -.13), r * .5, .04, '#ffd23f', { rx: PI / 2, seg: 10, flat: 1 }); } };
  const pole = (p, x, c) => { if (!c) return; p.box(x, .5, 0, .62, .72, 1.15, c === 'r' ? RED : BLUE, { flat: 1 }); p.box(x, .66, .58, .3, .4, .02, '#ffffff', { flat: 1 }); };       // đầu nam châm đỏ hoặc xanh
  const engine = f => p => {
    p.box(0, .45, 0, 3.4, .34, 1.4, INK); wheels(p, [-1.1, 0, 1.1]); p.cyl(.45, 1.45, 0, .74, 1.95, '#ff7a6b', { rz: PI / 2, seg: 18 }); for (const x of [-.95, -.2]) p.cyl(x + .2, 1.45, 0, .78, .16, '#ffd23f', { rz: PI / 2, seg: 18 }); p.cyl(-1.45, 1.45, 0, .6, .14, '#ffb52e', { rz: PI / 2, seg: 16 });
    p.box(1.05, .75, 0, 1.2, 2.1, 1.5, '#5fc7ee'); p.box(1.05, 1.75, .76, .72, .66, .03, '#fffbe0', { flat: 1 }); p.soft(1.05, 2.8, 0, 1.6, .24, 1.8, '#ffd23f', { b: .1 }); p.cyl(-.95, 2.1, 0, .2, .62, INK, { seg: 12, r2: .34 }); p.ball(-.25, 2.24, 0, .26, '#ffd23f', { seg: 10 }); eyes(p, -.42, 1.62, .74, 1.15); pole(p, 2, f);
  };
  const flat = (p, l, r) => { p.box(0, .45, 0, 3.2, .34, 1.5, INK); wheels(p, [-.95, .95]); pole(p, -1.86, l); pole(p, 1.86, r); };
  const tankCar = (l, r) => p => { flat(p, l, r); p.cyl(0, .79, 0, 1.08, .2, '#ffd23f', { seg: 20 }); p.cyl(0, .98, 0, .98, 1.15, '#4fbdf2', { seg: 20, top: '#a9e6ff' }); p.cyl(0, 2.1, 0, 1.04, .1, '#ffffff', { seg: 20 }); p.ball(0, 2.18, 0, .72, '#dff5ff', { seg: 14, sy: .5 }); p.box(-.62, 1.15, .74, .13, .75, .05, '#ffffff', { flat: 1, ry: -.7 }); p.ring(.1, 1.5, 1, .16, .05, '#ffffff', { seg: 10 }); };
  const boot = (p, c = '#ff5d5d', d = -1) => { p.cyl(0, .12, 0, .2, .62, c, { seg: 10, r2: .24 }); p.cyl(0, .7, 0, .27, .1, '#ffffff', { seg: 10 }); p.soft(d * .16, .05, 0, .62, .32, .42, c, { b: .13 }); p.box(d * .16, 0, 0, .66, .09, .46, INK); };
  const bootCar = (l, r, c) => p => {
    flat(p, l, r); p.soft(0, .78, 0, 2.6, .8, 1.5, '#8ee07a', { b: .14 }); p.cyl(0, 1.5, 0, .5, .75, '#5fb94d', { r2: 1.2, seg: 16 }); p.cyl(0, 2.24, 0, 1.28, .14, '#ffffff', { seg: 18 });
    [[-.6, .1, -.4], [.1, .25, .3], [.65, -.1, -.3], [-.1, -.5, .5]].forEach(([x, z, r2], i) => p.at(x, 2.05, z, r2, q => boot(q, i % 2 ? c || '#ffd23f' : '#ff5d5d'), 1.15)); for (const a of [0, PI]) p.at(0, 0, 0, a, q => eyes(q, 0, 1.25, .78, .75)); p.ring(1.42, 1.35, 0, .3, .1, '#ffb52e', { seg: 12 });
  };
  const hornCar = (l, r) => p => { flat(p, l, r); p.soft(0, .78, 0, 1.9, .9, 1.4, '#c39bff', { b: .16 }); p.cyl(.1, 1.6, 0, .13, .6, '#ffb52e', { seg: 8 }); p.cyl(.1, 2.55, -.6, .16, 1.1, '#ffd23f', { r2: .92, rx: PI / 2, seg: 18 }); p.ring(.1, 2.55, .5, .9, .1, '#ffb52e', { seg: 22 }); p.cyl(.1, 2.55, .48, .62, .05, '#ff9f43', { rx: PI / 2, seg: 18, flat: 1 }); p.cyl(.1, 2.55, .5, .28, .06, '#a8501a', { rx: PI / 2, seg: 14, flat: 1 }); for (const a of [0, PI]) p.at(0, 0, 0, a, q => eyes(q, 0, 1.35, .72, .65)); };
  const CAR = { bon: tankCar, ung: bootCar, loa: hornCar };
  const uMag = p => { p.raw(new p.T.TorusGeometry(.62, .28, 8, 16, PI), 0, 1, 0, 1, 1, 1, RED); for (const x of [-1, 1]) { p.cyl(x * .62, .4, 0, .28, .62, RED, { seg: 12 }); p.cyl(x * .62, 0, 0, .29, .42, '#f3f6fb', { seg: 12 }); } };

  // chị Rết: năm đốt, mười chân; đầu bên trái. s.n: số chân đã có ủng
  const LX = i => -1.7 + Math.floor(i / 2) * .92, LZ = i => (i % 2 ? -.62 : .62);
  const rettle = s => p => {
    const col = ['#ffb03a', '#ff8f6b', '#ffb03a', '#ff8f6b', '#ffb03a'];
    for (let i = 0; i < 5; i++) { p.ball(-1.7 + i * .92, 1.35 + (i % 2) * .06, 0, .62, col[i], { seg: 14 }); p.ball(-1.7 + i * .92, 1.2, .3, .4, '#fff0cc', { seg: 9, sz: .8 }); }
    for (let i = 0; i < 10; i++) { p.cyl(LX(i), .12, LZ(i) * .8, .09, .95, '#c9663f', { seg: 7 }); p.ball(LX(i) - .06, .12, LZ(i) * .8, .15, '#c9663f', { seg: 7, sy: .7 }); }
    p.ball(-2.75, 2.2, .1, .86, '#ffc45c', { seg: 18 }); eyes(p, -2.75, 2.3, .9, 1.45); for (const k of [-1, 1]) { p.cyl(-2.75 + k * .3, 2.95, 0, .05, .75, '#c9663f', { seg: 6, rz: -k * .3 }); p.ball(-2.75 + k * .54, 3.72, 0, .16, '#ff5d86', { seg: 8 }); }
    for (const k of [-1, 1]) p.cone(-2.1 + k * .12, 2.98, .25, .26, .5, '#ff5d86', { rz: k * 1.45, seg: 8 }); p.ball(-2.1, 2.98, .28, .14, '#ffd23f', { seg: 8 }); p.cone(2.3, 1.35, 0, .3, .6, '#ff8f6b', { rz: -1.3, seg: 8 });
    for (let i = 0; i < 10; i++) p.part(LX(i), 0, LZ(i), q => boot(q, i % 4 < 2 ? '#ff4d6d' : '#38a7f0'), (g, t) => { g.visible = i < s.n; g.position.y = s.go ? Math.max(0, Math.sin(t * 9 + i * 1.3)) * .32 : 0; });
  };

  // đồ nhặt ở công viên: [tên như trò cũ, chất liệu, vẽ]
  const F = '#8391aa', L = '#cbd5e4', WD = '#c98a4b';
  const nail = c => p => { p.at(0, 0, 0, .5, q => { q.cyl(0, 0, 0, .03, .35, c, { r2: .17, seg: 9 }); q.cyl(0, .33, 0, .17, 1.15, c, { seg: 9 }); q.cyl(0, 1.46, 0, .46, .17, L, { seg: 14 }); }); };
  const spoon = (a, b) => p => { p.cyl(0, 0, 0, .15, .95, a, { seg: 8, r2: .11 }); p.ball(0, 1.25, 0, .45, a, { seg: 12, sy: 1.15, sz: .4 }); p.ball(0, 1.27, .12, .32, b, { seg: 10, sy: 1.15, sz: .3 }); };
  const key = (a, b) => p => { p.box(0, 0, 0, .22, 1, .18, a); p.ring(0, 1.28, 0, .36, .13, b, { seg: 16 }); p.box(.26, .05, 0, .36, .17, .17, b); p.box(.22, .35, 0, .28, .17, .17, b); };
  const DO = {
    dinh: ['Đinh sắt.', 'sat', nail(F)], thia: ['Thìa sắt.', 'sat', spoon(F, L)], khoa: ['Chìa khoá sắt.', 'sat', key(F, L)],
    oc: ['Ốc vít sắt.', 'sat', p => { p.cyl(0, 0, 0, .28, 1.1, F, { seg: 12 }); for (let i = 0; i < 6; i++) p.ring(0, .12 + i * .13, 0, .3, .05, L, { rx: PI / 2 + .12, seg: 12 }); p.cyl(0, 1.05, 0, .62, .42, F, { seg: 6, top: L }); p.box(0, 1.46, 0, .78, .04, .15, INK, { flat: 1 }); }],
    chao: ['Chảo sắt.', 'sat', p => { p.cyl(0, .85, -.1, .72, .22, F, { rx: PI / 2, seg: 20 }); p.cyl(0, .85, .13, .6, .04, '#4b5370', { rx: PI / 2, seg: 18, flat: 1 }); p.box(0, 1.5, 0, .2, .85, .16, INK); }],
    go: ['Khúc gỗ.', 'go', p => { p.cyl(0, .62, -.6, .6, 1.2, '#8a5a34', { rx: PI / 2, seg: 14 }); p.cyl(0, .62, .6, .53, .05, '#f0c890', { rx: PI / 2, seg: 16, flat: 1 }); for (const r of [.38, .19]) p.ring(0, .62, .66, r, .03, '#b57b42', { seg: 16 }); }],
    thiago: ['Thìa gỗ.', 'go', spoon(WD, '#9c6231')], khoanhua: ['Chìa khoá nhựa.', 'nhua', key('#ff6fa5', '#ffb0cd')],
    vit: ['Con vịt nhựa.', 'nhua', p => { p.ball(0, .45, 0, .58, '#ffd92e', { seg: 14, sy: .78 }); p.cone(-.5, .45, 0, .22, .5, '#ffd92e', { rz: .8, seg: 7 }); p.ball(.22, 1.05, .1, .4, '#ffd92e', { seg: 14 }); p.ball(.42, .98, .48, .2, '#ff8a3d', { seg: 8, sy: .45 }); for (const [x, z] of [[.1, .47], [.52, .32]]) p.ball(x, 1.17, z, .075, INK, { seg: 7 }); }],
    tat: ['Chiếc tất vải.', 'vai', p => { p.soft(-.15, .15, 0, .56, 1.1, .4, '#6cb8ff', { b: .16 }); p.soft(.16, 0, 0, 1.15, .5, .46, '#6cb8ff', { b: .2 }); p.box(-.15, 1.08, 0, .64, .26, .48, '#fffaf0'); p.box(-.15, .72, 0, .6, .14, .44, '#ff7aa2', { flat: 1 }); }],
    lon: ['Lon nhôm.', 'nhom', p => { p.cyl(0, 0, 0, .42, .1, '#eef3f9', { r2: .5, seg: 16 }); p.cyl(0, .1, 0, .5, 1.05, '#4cc3a5', { seg: 16, flat: 1 }); p.cyl(0, .45, 0, .51, .32, '#ffffff', { seg: 16, flat: 1 }); p.cyl(0, 1.15, 0, .5, .12, '#eef3f9', { r2: .42, seg: 16 }); p.ring(.1, 1.29, .08, .11, .035, '#b9c4d4', { rx: PI / 2, seg: 10 }); }],
    nhan: ['Nhẫn vàng.', 'vang', p => { p.ring(0, .58, 0, .46, .13, '#ffc42e', { seg: 22 }); p.cyl(0, 1.08, 0, .14, .14, '#ffc42e', { r2: .3, seg: 8 }); p.cyl(0, 1.2, 0, .3, .14, '#7fe0ff', { r2: .36, seg: 8, flat: 1 }); p.cone(0, 1.34, 0, .36, .24, '#c6f3ff', { seg: 8 }); }],
    chuong: ['Chuông đồng.', 'dong', p => { p.ball(0, .14, 0, .17, '#9c4f1f', { seg: 8 }); p.cyl(0, .16, 0, .7, .28, '#e07b3a', { r2: .52, seg: 16 }); p.cyl(0, .42, 0, .52, .5, '#e07b3a', { r2: .4, seg: 16 }); p.ball(0, .9, 0, .4, '#f09455', { seg: 14, sy: .7 }); p.ring(0, 1.28, 0, .15, .06, '#e07b3a', { seg: 10 }); }],
  };
  // món ngoài nắng
  const MON = {
    kem: p => { p.cone(0, 0, 0, .5, 1.1, '#e2a457', { rx: PI, seg: 12 }); p.cyl(0, .02, 0, .08, 1.05, '#e2a457', { r2: .5, seg: 12 }); p.ball(0, 1.3, 0, .55, '#ff9ec4', { seg: 14 }); p.ball(0, 1.85, 0, .42, '#fff3d6', { seg: 12 }); p.ball(0, 2.28, 0, .13, '#f2384f', { seg: 8 }); },
    socola: p => { p.soft(0, .1, 0, 1.25, 1.5, 1.25, '#6b3d22', { b: .1 }); for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * PI / 2, q => { for (const x of [-.29, .29]) for (const y of [.78, 1.18]) q.box(x, y, .62, .46, .32, .08, '#8a5230'); }); p.box(0, 0, 0, 1.4, .72, 1.4, '#ffd23f'); p.box(0, .22, 0, 1.44, .22, 1.44, '#ff5d86', { flat: 1 }); },
    da: p => { p.soft(-.3, 0, 0, .85, .85, .85, '#a9e4ff', { b: .1, top: '#eefaff' }); p.at(.5, 0, .2, .5, q => q.soft(0, 0, 0, .7, .7, .7, '#bdebff', { b: .1, top: '#ffffff' })); p.at(0, .84, 0, .3, q => q.soft(0, 0, 0, .7, .7, .7, '#cdf1ff', { b: .1, top: '#ffffff' })); },
    hon: p => { p.ball(0, .55, 0, .85, '#8d93a3', { seg: 8, sy: .7 }); p.ball(.55, .3, .3, .42, '#a5abba', { seg: 7, sy: .75 }); }, thia: spoon(F, L), go: DO.go[2],
  };
  const fridge = p => { p.at(0, 0, -2.2, 0, q => { q.soft(0, 0, 0, 2.4, 3.4, 1.5, '#dff4ff', { b: .2 }); q.box(0, 2.2, .76, 2.2, 1, .06, '#ffffff'); q.box(0, .2, .76, 2.2, 1.9, .06, '#ffffff'); for (const [y, h] of [[2.4, .55], [.9, .8]]) q.box(-.85, y, .84, .13, h, .12, '#7f8ea3'); for (let i = 0; i < 3; i++) q.box(.35 + Math.sin(i * PI / 3) * .5, 1.17 - Math.cos(i * PI / 3) * .5, .83, .13, 1, .04, '#4db8ff', { rz: i * PI / 3, flat: 1 }); eyes(q, .35, 2.75, .8, .7); }); };
  const crate = p => { p.at(0, 0, -2.2, 0, q => { q.box(0, 0, 0, 2.7, .2, 1.8, '#8a5a34'); for (let i = 0; i < 3; i++) { for (const s of [-1, 1]) { q.box(0, .15 + i * .58, s * .85, 2.7, .48, .14, i % 2 ? '#d79a58' : WD); q.box(s * 1.3, .15 + i * .58, 0, .14, .48, 1.8, i % 2 ? '#d79a58' : WD); } } for (const s of [-1, 1]) q.box(s * 1.2, 0, .95, .22, 1.9, .1, '#8a5a34'); }); };

  // chiếc ủng to đang chế: bàn chân và ống ủng, vẽ theo vật liệu
  const VC = { giay: '#fffdf2', vai: '#ff9ec4', nilon: '#d9c4ff', kinh: '#7fd4ff', kimloai: '#aab6c8', caosu: '#ff4d4d', bot: '#ffd84a' };
  const deco = (p, k, w, h, d, y) => {
    const z = d / 2 + .02; if (k === 'giay') for (let i = 0; i < 3; i++) p.box(0, y + h * (.25 + i * .22), z, w * .8, .05, .03, '#8fb6e0', { flat: 1 }); if (k === 'vai') for (let i = 0; i < 6; i++) p.box((i % 3 - 1) * w * .3, y + h * (i < 3 ? .3 : .65), z, .2, .2, .03, i % 2 ? '#ffffff' : '#ff5d86', { flat: 1 });
    if (k === 'kinh' || k === 'nilon') p.box(w * .2, y + h * .2, z, .12, h * .6, .03, '#ffffff', { rz: k === 'kinh' ? -.35 : 0, flat: 1 }); if (k === 'kimloai') for (const [x, v] of [[-.38, .15], [.38, .15], [-.38, .82], [.38, .82]]) p.ball(x * w, y + h * v, z, .1, '#6c7a90', { seg: 8, sz: .5 }); if (k === 'caosu') p.box(0, y + h * .45, z, w * .9, .16, .03, '#ffffff', { flat: 1 }); if (k === 'bot') for (let i = 0; i < 7; i++) p.ball(((i * 37) % 10 / 10 - .45) * w * .85, y + h * [.2, .7, .42, .82, .12, .6, .32][i], z - .03, .09 + (i % 3) * .03, '#d9a526', { seg: 7, sz: .4 });
  };
  const footB = k => p => { p.soft(-.45, 0, 0, 2.6, 1.15, 1.35, VC[k], { b: .4 }); deco(p, k, 2, .9, 1.35, .1); if (k !== 'nilon' && k !== 'kinh') p.box(-.45, -.02, 0, 2.55, .16, 1.42, INK); }, shaftB = k => p => { p.soft(0, 0, 0, 1.3, 2.2, 1.3, VC[k], { b: .28 }); deco(p, k, 1.2, 1.9, 1.3, .1); p.soft(0, 2.05, 0, 1.5, .26, 1.5, k === 'kinh' ? '#d5f4ff' : '#ffffff', { b: .1 }); };
  // tấm vật liệu dựng sau mỗi ô
  const sheet = k => p => { p.box(0, 0, -1.75, 2, .18, .8, INK); p.soft(0, .15, -1.75, 1.7, 1.5, k === 'bot' ? .7 : .22, VC[k], { b: .09 }); p.at(0, 0, -1.75 + (k === 'bot' ? .24 : 0), 0, q => deco(q, k, 1.6, 1.4, .24, .2)); if (k === 'kinh') { for (const x of [-.85, .85]) p.box(x, .12, -1.75, .16, 1.65, .34, '#ffffff'); p.box(0, 1.62, -1.75, 1.86, .16, .34, '#ffffff'); } if (k === 'nilon') for (const x of [-.4, .4]) p.raw(new p.T.TorusGeometry(.26, .07, 6, 12, PI), x, 1.75, -1.75, 1, 1.3, 1, '#b795f5'); if (k === 'vai' || k === 'giay' || k === 'caosu') p.cyl(-.85, 1.6, -1.75, .2, 1.7, VC[k], { rz: -PI / 2, seg: 12, flat: 1 }); };
  const glassy = (r, op) => { r.g.traverse(o => { if (o.isMesh && o.material === C.mat()) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; o.material.depthWrite = false; } }); return r; };
  const seeds = (k, R) => p => { const c = TAN[k][2], n = k === 'soi' ? 9 : k === 'dau' ? 14 : 22; if (k === 'dauan') { p.cyl(0, 0, 0, R, .3, c, { seg: 20 }); return; } if (k === 'mau' || k === 'mat') { p.ball(0, .3, 0, R * .75, c, { seg: 14, sy: .4 }); return; } p.cyl(0, 0, 0, R * .92, .16, c, { seg: 18 }); for (let i = 0; i < n; i++) { const a = i * 2.4, r = R * .8 * Math.sqrt(i / n); p.ball(Math.cos(a) * r, .2 + (i % 3) * .05, Math.sin(a) * r, k === 'soi' ? .3 : k === 'dau' ? .22 : .13, c, { seg: 7, sy: .8 }); } };
  const sack = k => p => p.at(0, 0, -1.7, 0, q => { const c = TAN[k][2]; if (k === 'mat' || k === 'dauan' || k === 'mau') { q.cyl(0, 0, 0, .7, 1.25, c, { seg: 16 }); q.cyl(0, 1.25, 0, .5, .2, c, { seg: 14 }); q.cyl(0, 1.42, 0, .56, .24, INK, { seg: 14 }); q.box(0, .35, .69, .8, .55, .05, '#ffffff', { flat: 1 }); q.ball(0, .6, .72, .19, c, { seg: 8, sz: .4 }); } else { q.cyl(0, 0, 0, .82, .95, '#d9b27c', { seg: 14, r2: .68 }); q.cyl(0, .9, 0, .68, .2, '#eccb97', { seg: 14, r2: .84 }); q.ball(0, 1.08, 0, .72, c, { seg: 12, sy: .55 }); for (let i = 0; i < 9; i++) q.ball(Math.cos(i * 2.4) * .45, 1.38 - (i % 3) * .06, Math.sin(i * 2.4) * .4, k === 'soi' ? .22 : k === 'dau' ? .17 : .08, c, { seg: 6 }); } });
  // lọ mẫu ở mức 3: tan thì nước trong đều, không tan thì thấy nằm ở đáy hoặc nổi lên trên
  const jar = k => p => { const ok = TAN[k][1], c = TAN[k][2], w = k === 'mau' ? '#ff8fa3' : k === 'mat' ? '#ffcf73' : '#a5dfff'; p.cyl(0, 0, 0, .8, 1.6, w, { seg: 18, flat: 1 }); p.box(-.35, .25, .72, .12, .9, .04, '#ffffff', { flat: 1 }); p.cyl(0, 1.6, 0, .86, .12, '#ffffff', { seg: 18 }); p.cyl(0, 1.7, 0, .62, .22, '#ff9f43', { seg: 14 }); if (k === 'dauan') p.cyl(0, 1.05, 0, .84, .54, c, { seg: 18, flat: 1 }); else if (!ok) { p.cyl(0, 0, 0, .84, .6, c, { seg: 18, flat: 1 }); for (let i = 0; i < 12; i++) p.ball(Math.cos(i * .52) * .8, .6, Math.sin(i * .52) * .8, k === 'soi' ? .19 : k === 'dau' ? .15 : .09, c, { seg: 6 }); } };

  async function steps(m, lv) {
    const P = C.player, L1 = lv === 1, L3 = lv === 3, B = C.blocks.robot, bx = B.x, bz = B.z, K = C.blocks.park, px = K.x, pz = K.z;
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, both = async (t, who, f) => { const s = m.say(t, who); s.catch(() => {}); await f(); await s; };
    const drive = (r, x, ms, z = r.z) => m.tween(ms, u => { r.g.position.x = r.x + (x - r.x) * u; r.g.position.z = r.z + (z - r.z) * u; }).then(() => { r.x = x; r.z = z; });

    // bé tự chạy tới chỗ kế tiếp, vừa chạy vừa nghe một câu
    const runTo = (x, z, icon, t) => { free(); return m.go({ x, z }, { icon, r: 2, say: t }); };

    // ---------- chị Rết loay hoay với đống ủng, rồi lạch bạch ra công viên
    hold(); const rs = { n: 1, go: false }, r0 = m.prop(rettle(rs), bx + 1.2, 0, bz + 4.2, { sr: 1.2 }), pile = m.prop(p => { for (let i = 0; i < 9; i++) p.at((i % 5 - 2) * .75 + (i > 4 ? .4 : 0), i > 4 ? .5 : 0, (i % 2) * .35, i * 1.1, q => boot(q, i % 2 ? '#38a7f0' : '#ff4d6d'), 1.05); }, bx + 5.4, 0, bz + 5);
    await m.walk(bx - 4.6, bz + 7); P.yaw = 2; m.shot({ x: bx + .6, z: bz + 4.6, y: 1.7, yaw: 0, dist: 11.5, pitch: .3 }); await both(T.ret1, '🐛', () => m.tween(1500, u => { r0.g.rotation.z = Math.sin(u * 26) * .07; }));
    rs.go = true; await both(T.ret2, '🐛', () => drive(r0, bx + 12, 2300)); r0.remove(); pile.remove();

    // ---------- HỒI 1: đẩy hay kéo cục đá có đầu máy bên trong ra chỗ nắng
    const W = 2.8, RZ = bz + (L3 ? 1.2 : 2.6), X = i => bx + (i - 3) * W, mach = [];
    {
      let start, dir, goal, moves = null; const COLS = ['#ff4d5e', '#ffd23f', '#3f86f0', '#3dbb4f'], flags = [];
      if (L1) { dir = pick([1, -1]); start = 3; goal = start + 2 * dir; } else if (!L3) { dir = pick([1, -1]); start = dir > 0 ? pick([1, 2]) : pick([4, 5]); goal = start + 3 * dir; }
      else { do { start = pick([2, 3, 4]); moves = [pick([1, 2, -1, -2]), pick([1, 2, -1, -2])]; goal = start + moves[0] + moves[1]; } while ([start + moves[0], goal].some(v => v < 0 || v > 6) || goal === start || Math.sign(moves[0]) === Math.sign(moves[1]) && Math.random() < .6); }
      const rail = m.prop(p => { for (const z of [-.55, .55]) p.box(0, .02, z, 6 * W + 3, .1, .16, '#6c7a90'); for (let i = 0; i < 7; i++) { p.cyl((i - 3) * W, 0, 0, .95, .05, '#ffffff', { seg: 20, flat: 1 }); p.cyl((i - 3) * W, .02, 0, .78, .05, i % 2 ? '#ffd9a0' : '#ffe9c4', { seg: 20, flat: 1 }); } for (let i = 0; i < 15; i++) p.box((i - 7) * 1.35, 0, 0, .22, .04, 1.7, '#a8744a', { flat: 1 }); }, bx, 0, RZ, { shadow: false });
      const flag = (i, c) => m.prop(p => { p.cyl(0, 0, 0, .1, 3.5, '#8a5a34', { seg: 8 }); p.cyl(0, 0, 0, .35, .16, INK, { seg: 12 }); p.raw(new p.T.CylinderGeometry(.62, .62, .07, 3).rotateX(PI / 2).rotateZ(-PI / 2), .62, 2.95, 0, 1.15, 1, 1, c); }, X(i), 0, RZ - 1.35);
      const sun = i => m.prop(p => { p.disc(0, 0, 1.35, '#ffe45e', .09); for (let j = 0; j < 10; j++) p.at(0, .05, 0, j * PI / 5, q => q.box(1.62, 0, 0, .4, .05, .16, '#ffc21f', { flat: 1 })); }, X(i), 0, RZ, { shadow: false });
      let list = []; if (L3) { const mid = start + moves[0], other = G.shuffle(range(0, 6).filter(v => v !== goal && v !== mid && v !== start)); list = [goal, mid, other[0]]; const c = some(COLS, 3); list = list.map((v, i) => ({ v, c: c[i] })); list.forEach(o => flags.push(flag(o.v, o.c))); } else flags.push(flag(goal, RED), sun(goal));
      // xe chở cục đá: tay nắm luôn ở bên trái, bé đứng bên trái xe
      const cart = m.prop(p => { p.box(0, .42, 0, 2.5, .22, 1.7, '#ff9f43'); wheels(p, [-.8, .8], .34); p.box(-1.5, .5, 0, .8, .12, .12, INK); p.box(-1.85, .5, 0, .12, .95, .12, INK); p.cyl(-1.85, 1.45, -.55, .1, 1.1, '#ffd23f', { rx: PI / 2, seg: 8 }); }, X(start), 0, RZ), eng = m.prop(engine(null), X(start), .66, RZ, { s: .56 }), ice = glassy(m.prop(p => { p.soft(0, 0, 0, 2.35, 2.1, 1.6, '#8fd8ff', { b: .22, top: '#e6f8ff' }); p.box(-.6, .7, .82, .14, .9, .02, '#ffffff', { rz: -.5, flat: 1 }); p.box(-.3, .85, .82, .08, .5, .02, '#ffffff', { rz: -.5, flat: 1 }); }, X(start), .64, RZ, { shadow: false }), .55);
      let pos = start, n = 0; const all = [cart, eng, ice], put = x => { for (const r of all) { r.x = x; r.g.position.x = x; } }, handle = x => x - 2.75;
      const back = async (i, ms) => { const a = cart.x; await m.tween(ms, u => put(a + (X(i) - a) * u)); pos = i; };
      // một lần đẩy hoặc kéo: bé tới tay nắm, rồi xe và bé cùng đi
      const move = async (d, fast) => {
        if (!L1 && !L3 && n >= 2) { n = 0; await back(start, 500); } n++; const to = Math.max(0, Math.min(6, pos + d)), a = cart.x, b = X(to), lock = !P.frozen; if (lock) C.freeze(true);
        if (!fast && !C.auto) await m.walk(handle(a), RZ); P.x = handle(a); P.z = RZ; P.yaw = PI / 2; P.anim = 'walk'; await m.tween(Math.abs(d) > 1 ? 900 : 1000, u => { put(a + (b - a) * u); P.x = handle(cart.x); P.z = RZ; P.yaw = PI / 2; }); P.anim = 'idle'; G.sfx('pop'); pos = to; if (lock) C.freeze(false);
      };
      const reset = () => { n = 0; pos = start; put(X(start)); }, say = t => { m.say(t).catch(() => {}); }, D = [[1, 1], [1, 2], [-1, 1], [-1, 2]];
      await runTo(X(start), RZ + 2.2, '🧊', T.dong); hold();
      if (!L3) {
        const heard = {}; await m.make({ key: `keo-${lv}-${dir}`, skill: 'kh.luc', label: L1 ? 'Đẩy hay kéo cho xe tới cờ' : 'Hai lần đẩy, kéo mạnh hoặc nhẹ', shot: { z: -1.6, y: 1.6, dist: 19.5, pitch: .52 }, okAt: [9, 4.4],
          build: api => { if (L1) for (const d of [1, -1]) api.pad(d * -2.6, .8, force(d, 1), async () => { if (!heard[d]) { heard[d] = 1; say(d > 0 ? T.day : T.keo); } await move(d); }, { color: d > 0 ? '#ffb98a' : '#b7ec9c', y: 1.2 }); else D.forEach(([d, k], i) => api.pad([-2.1, -6.3, 2.1, 6.3][i], .8, force(d, k, 118), async () => { say(T[(d > 0 ? 'D' : 'K') + k]); await move(d * k); }, { color: d > 0 ? '#ffb98a' : '#b7ec9c', y: 1.2 })); },
          check: () => (pos === goal ? true : (pos - start) * dir <= 0 ? 'nguoc' : (pos - goal) * dir > 0 ? 'xa' : 'gan'), reset, wrong: () => { n = 1; pos = start - dir; put(X(pos)); },
          solve: async fast => { reset(); for (const d of L1 ? [dir, dir] : [2 * dir, dir]) await move(d, fast); }, ask: again => (again ? m.say(L1 ? [T.nang, T.chon] : [T.nang, T.hai, T.o2]) : m.say(L1 ? [T.nang, T.chon] : [T.nang, T.hai, T.o2])),
          explain: r => (r === 'nguoc' ? [T.nguoc, dir > 0 ? T.day : T.keo] : L1 ? [T[r + 1]] : [T[r], T.o2]), after: T.toi });
      } else {
        const tip = m.label(`<div class="CT-c item" style="flex-direction:row;display:flex;gap:18px">${moves.map((d, i) => `<span style="font-size:44px">${i + 1}</span>${force(Math.sign(d), Math.abs(d), 120)}`).join('')}</div>`, () => ({ x: cart.x, y: 4.7, z: RZ }), { far: 300, ref: 20, max: 1 }), nm = d => T[(d > 0 ? 'D' : 'K') + Math.abs(d)];
        const show = async one => { const w = [P.x, P.z]; reset(); await move(moves[0]); if (!one) { await m.nap(300); await move(moves[1]); } else { await m.nap(500); } if (one) { reset(); } [P.x, P.z] = one ? w : [P.x, P.z]; };
        await m.choose({ key: 'doan-xe', skill: 'kh.luc', label: `Đoán chỗ xe dừng sau hai lần ${moves.join(', ')}`, gap: 6, shot: { x: bx, z: bz + 5.4, dist: 20, y: 2, pitch: .46 }, options: list.map(o => ({ ok: o.v === goal, v: o.v, color: o.c, build: p => { p.cyl(-1.15, 0, .9, .09, 1.9, '#8a5a34', { seg: 8 }); p.raw(new p.T.CylinderGeometry(.5, .5, .07, 3).rotateX(PI / 2).rotateZ(-PI / 2), -.75, 1.5, .9, 1.15, 1, 1, o.c); } })), ask: [T.o2, nm(moves[0]), nm(moves[1]), T.mau],
          explain: async o => { const s = m.say(o.v === start + moves[0] ? [T.sau1, T.o2] : [moves[0] > 0 ? T.day : T.keo, T.o2]); s.catch(() => {}); await show(true); await s; }, brief: () => [T.sau1, moves[1] > 0 ? T.day : T.keo], after: () => both(T.thu, null, () => show(false)) }); tip.remove(); flags.push(sun(goal));
      }
      // nắng làm cục đá chảy, đầu máy thức dậy và hắt xì một viên đá
      hold(); m.shot({ x: X(goal), z: RZ + .4, y: 1.6, yaw: 0, dist: 9.5, pitch: .3 }); const wet = m.prop(p => { p.disc(0, 0, 1, '#7fd0f7', .12, { seg: 24 }); p.disc(.9, .35, .5, '#7fd0f7', .11); p.disc(-.8, .4, .4, '#7fd0f7', .11); }, X(goal), 0, RZ + 1.1, { s: .1, shadow: false });
      await both(T.chay, null, () => m.tween(2400, u => { ice.g.scale.set(1 - u * .9, Math.max(.03, 1 - u), 1 - u * .9); wet.g.scale.setScalar(.1 + u * 1.7); })); ice.remove();
      const cube = m.prop(p => p.soft(0, 0, 0, .6, .6, .6, '#bdebff', { b: .1, top: '#ffffff' }), X(goal) - .4, 1.5, RZ + .6, { shadow: false }); G.sfx('pop'); await both(T.hat, '🚂', async () => { await m.tween(700, u => { eng.g.rotation.z = Math.sin(u * PI) * -.22; eng.g.position.y = .8 + Math.sin(u * PI) * .35; }); eng.g.rotation.z = 0; await cube.move(X(goal) + 1.6, 0, RZ + 2.6, 600, 2.2); });
      const e2 = m.prop(engine(null), X(goal), .6, RZ, { s: .6 }); eng.remove(); await Promise.all([e2.move(bx - 7, 0, bz - .7, 900, 2), m.tween(900, u => e2.g.scale.setScalar(.6 + .4 * u))]); mach.push(e2);
      const gx0 = P.x > bx ? bx - 6 : bx + 6, bag = m.prop(L3 ? jar('duong') : p => { p.cyl(0, 0, 0, 1, .9, '#d9a35c', { seg: 16, r2: 1.2 }); p.cyl(0, .8, 0, 1.24, .16, '#b97f3c', { seg: 16 }); p.at(-.4, .8, 0, 0, q => MON.kem(q), .75); p.at(.45, .8, 0, .4, q => MON.go(q), .55); }, gx0, 0, bz + 7);
      await runTo(gx0, bz + 7, L3 ? '🏷️' : '🧺', L3 ? T.nhan : T.gio); [bag, rail, cart, cube, wet, ...flags].forEach(r => r.remove());
    }
    const addCar = async (kind, x0, z0, c) => { const i = mach.length, r = m.prop(CAR[kind](null, null, c), x0, 2.4, z0, { s: .5 }); await Promise.all([r.move(bx - 7 + i * 4.2, 0, bz - .7, 800, 2), m.tween(800, u => r.g.scale.setScalar(.5 + .5 * u))]); G.sfx('star'); mach.push(r); };

    // ---------- HỒI 2a: món nào ngoài nắng sẽ chảy?
    if (!L3) {
      const ids = L1 ? [...some(['kem', 'socola', 'da'], 2), ...some(['hon', 'thia', 'go'], 2)] : [...some(['kem', 'socola', 'da'], pick([2, 3])), ...some(['hon', 'thia', 'go'], 2)]; let k = 0;
      await m.sort({ key: 'chay', skill: 'kh.tan', label: 'Món nào gặp nóng thì chảy', gap: 9, bins: [{ id: 'c', build: fridge, color: '#8fd3ff' }, { id: 'k', build: crate, color: '#ffd97a' }], items: ids.map(id => ({ id, build: MON[id], bin: CHAY[id][0] ? 'c' : 'k' })),
        ask: again => m.say(again ? [T.nong, T.tu, T.thung] : [T.nong, T.tu]), explain: it => (CHAY[it.id][0] ? [CHAY[it.id][1], T.tu] : [CHAY[it.id][1], T.thung]), placed: it => (k++ < (L1 ? 3 : 2) ? CHAY[it.id][1] : m.nap(250)) });
      // chiều ngược lại: khay nước vào ngăn đá thì đông thành đá
      hold(); const tx = bx + .4, tz = bz + 4.2, tu = m.prop(p => { p.disc(0, -2, 1.7, '#e2c08c', .06, { seg: 24 }); fridge(p); }, tx, 0, tz, { shadow: false }), khay = m.prop(p => { p.cyl(0, 0, 0, .75, .5, '#ff9f43', { seg: 18, r2: .95 }); p.cyl(0, .44, 0, .84, .1, '#4fb8f5', { seg: 18, flat: 1 }); p.ball(-.3, .52, .25, .12, '#dff5ff', { seg: 6, sy: .3 }); }, tx + 2.4, 0, tz + .4, { shadow: false });
      m.shot({ x: tx + .6, z: tz - .6, y: 1.7, yaw: 0, dist: 11, pitch: .3 }); await both(T.ngan, null, async () => { await m.nap(500); await khay.move(tx + .35, 2.3, tz - 1.2, 900, .8); khay.g.visible = false; G.sfx('pop'); await m.tween(700, u => { tu.g.rotation.z = Math.sin(u * PI * 6) * .03; }); tu.g.rotation.z = 0; });
      khay.remove(); const da = m.prop(MON.da, tx + .35, 2.3, tz - 1.1, { shadow: false }); G.sfx('star'); await both(T.dongda, null, () => da.move(tx + 2.4, 0, tz + .4, 800, .8)); await m.nap(400); [tu, da].forEach(r => r.remove()); free();
    }

    // ---------- HỒI 2b: đổ vào cốc, khuấy lên, xem món nào tan
    const cx = bx, cz = bz + 2.7;
    if (!L3) {
      const good = pick(L1 ? ['muoi', 'duong'] : ['muoi', 'duong', 'mau', 'mat']), ks = G.shuffle([good, ...(L1 ? [pick(['cat', 'soi', 'dau'])] : [pick(['cat', 'soi', 'dau']), 'dauan'])]); let cur = null, mixed = false, load = null, water = null; const keep = [];
      const fill = c => { if (water) water.remove(); water = glassy(m.prop(p => p.cyl(0, 0, 0, 1.42, 2.1, c, { seg: 26, flat: 1 }), cx, .3, cz, { shadow: false }), .34); };
      const empty = () => { if (load) load.remove(); load = null; cur = null; mixed = false; fill('#8fd8ff'); }, spoon3 = m.prop(p => { p.cyl(0, .2, 0, .13, 3.2, F, { seg: 9 }); p.ball(0, .3, 0, .42, L, { seg: 10, sz: .5 }); }, cx + .5, .7, cz, { shadow: false }); spoon3.g.rotation.z = -.22;
      const pour = async (k, fast) => { empty(); const i = ks.indexOf(k), oil = k === 'dauan', r = m.prop(seeds(k, 1.25), cx + xs[i], 1.6, bz + 6.6, { shadow: false }); load = r; cur = k; const ps = r.move(cx, oil ? 1.98 : .34, cz, fast ? 60 : 750, 2.6); if (!fast) m.say(S.day(TAN[k][0])).catch(() => {}); await ps; G.sfx('pop'); };
      const stir = async fast => {
        if (!cur) return; const k = cur, ok = TAN[k][1], r = load; await m.tween(fast ? 60 : 1700, u => { const a = u * PI * 6; spoon3.g.position.x = cx + Math.cos(a) * .6; spoon3.g.position.z = cz + Math.sin(a) * .5; r.g.rotation.y = a * .8; if (ok) r.g.scale.set(1 - u * .3, 1 - u * .96, 1 - u * .3); else if (k !== 'dauan') r.g.position.y = .48 + Math.sin(u * PI) * .8; });
        if (cur !== k) return; mixed = true; if (ok) { r.g.visible = false; if (k === 'mau') fill('#ff5d7a'); if (k === 'mat') fill('#ffb84a'); G.sfx('star'); } if (!fast) await m.say(ok ? (k === 'muoi' || k === 'duong' ? T.het : S.tan(k)) : k === 'dauan' ? T.noi : T.con);
      };
      const n = ks.length, xs = n === 2 ? [-5, 0] : [-7.2, -2.4, 2.4], sx = n === 2 ? 5 : 7.2;
      await m.make({ key: 'tan-' + good, skill: 'kh.tan', label: 'Món nào tan trong nước', okAt: [8.4, 4.9], shot: { z: -1, y: 1.8, dist: 21, pitch: .5 },
        build: api => {
          keep.push(glassy(m.prop(p => { p.cyl(0, 0, 0, 1.62, 2.95, '#e6f7ff', { seg: 28, open: true, flat: 1 }); p.box(-.95, .5, 1.25, .16, 1.7, .03, '#ffffff', { ry: -.6, flat: 1 }); }, cx, .1, cz, { shadow: false }), .22), m.prop(p => { p.cyl(0, 0, 0, 1.7, .22, '#ffffff', { seg: 28 }); p.ring(0, 3, 0, 1.6, .09, '#ffffff', { rx: PI / 2, seg: 30 }); p.ring(2, 1.6, 0, .62, .17, '#ffffff', { seg: 18 }); }, cx, 0, cz)); empty();
          ks.forEach((k, i) => api.pad(xs[i], .3, '', () => pour(k), { build: sack(k), color: ['#ff9fc4', '#b7ec9c', '#ffd97a'][i] })); api.pad(sx, .3, spoonPic, () => stir(false), { color: '#8fd3ff', y: 1.2 });
        },
        check: () => (TAN[cur] && mixed && TAN[cur][1] ? true : cur && !mixed ? 'chua' : cur || 'chua'), reset: empty, wrong: () => { const k = ks.find(x => !TAN[x][1]); pour(k, true).catch(() => {}); mixed = true; }, solve: async fast => { await pour(good, fast); await stir(fast); },
        ask: again => m.say(again ? [T.tim, T.khuay] : [T.khat, T.tim, T.khuay]), explain: r => (r === 'chua' ? T.chuaK : [S.tan(r), r === 'dauan' ? T.noi : T.con]), after: good === 'duong' ? [S.tan(good), T.nhanh] : S.tan(good) });
      hold(); [...keep, spoon3, load, water].forEach(r => r && r.remove()); m.shot({ x: bx - 3.4, z: bz + .4, y: 1.8, yaw: 0, dist: 11.5, pitch: .3 }); await addCar('bon', cx, cz); await burp(); free();
    } else {
      const g = some(['muoi', 'duong', 'mau', 'mat'], 3), b = some(['cat', 'soi', 'dau', 'dauan'], 3), bad = [...g.slice(0, 1 + rnd(2))]; for (const k of b) if (bad.length < 3) bad.push(k); const sp = G.shuffle([[-9, 3.6], [-3, 3.8], [3, 3.6], [9, 3.7], [-5.4, 10.4], [5.4, 10.4]]).map(([x, z]) => ({ x: bx + x, z: bz + z }));
      await m.collect({ key: 'nhan-sai', skill: 'kh.tan', label: 'Tìm lọ dán nhãn tan, không tan bị sai', spots: sp, shot: { x: bx, z: bz + 7, y: 1.4, yaw: 0, dist: 20, pitch: .56 }, items: [...g, ...b].map(k => ({ ok: bad.includes(k), k, build: jar(k), html: mark(TAN[k][1] ^ bad.includes(k)), y: 2.2 })), ask: again => m.say(again ? [T.nhan1, T.nhan2] : [T.nhan1, T.nhan2]),
        explain: o => [S.tan(o.k), T.nhanOk], brief: o => [TAN[o.k][1] ? S.tan(o.k) : o.k === 'dauan' ? T.noi : T.conLo, T.nhanOk], found: o => S.tan(o.k) });
      hold(); m.shot({ x: bx - 3.4, z: bz + .4, y: 1.8, yaw: 0, dist: 11.5, pitch: .3 }); await addCar('bon', cx, cz); await burp(); free();
    }
    // đầu máy uống xong thì ợ ra bong bóng
    async function burp() { const e = mach[0], bb = range(0, 5).map(i => m.prop(p => p.ball(0, 0, 0, .3 + (i % 3) * .13, ['#bfefff', '#ffd0e4', '#fff3b0'][i % 3], { seg: 10 }), e.x - .95, 2.6, bz - .7, { shadow: false })); await Promise.all([m.tween(900, u => { e.g.scale.set(1 + Math.sin(u * PI * 3) * .08, 1 - Math.sin(u * PI * 3) * .08, 1); }), ...bb.map((r, i) => r.move(e.x - 1.6 + i * .8, 4.4 + (i % 3) * .5, bz - .3, 700 + i * 130, .4))]); e.g.scale.setScalar(1); bb.forEach(r => r.remove()); G.sfx('pop'); }

    // ---------- HỒI 3: chọn vật liệu làm ủng, thử dưới mưa, thử uốn
    let mat;
    {
      const nl = L3 && Math.random() < .5; mat = nl ? 'nilon' : 'caosu';
      const ks = G.shuffle([mat, ...(L1 ? [pick(['giay', 'vai', 'bot'])] : lv === 2 ? ['kimloai', pick(['giay', 'vai', 'bot'])] : nl ? ['kinh', 'caosu', pick(['giay', 'vai'])] : ['kinh', pick(['giay', 'vai', 'bot']), 'kimloai'])]), n = ks.length, xs = range(0, n - 1).map(i => (i - (n - 1) / 2) * (n === 2 ? 6.4 : 5)), bxx = bx, by = bz + 2.2, st0 = { rain: false }; let cur = null, a = null, b = null, sock = null, tip = null;
      const cloud = m.prop(p => { for (const [x, y, r] of [[-1, 0, .75], [0, .3, 1], [1, 0, .8], [.4, -.2, .7], [-.5, -.2, .7]]) p.ball(x, y, 0, r, '#e9f3ff', { seg: 12, sy: .75 }); eyes(p, 0, .15, .85, .9); for (let i = 0; i < 9; i++) p.part(-1.1 + (i % 5) * .5, -.8, (i % 3 - 1) * .4, q => q.ball(0, 0, 0, .13, '#2f8bea', { seg: 7, sy: 1.7 }), (g, t) => { g.visible = st0.rain; g.position.y = -.7 - ((t * 5 + i * .77) % 2.1); }); }, bxx + .1, 6, by, { shadow: false }), pud = m.prop(p => { p.disc(0, 0, 1.5, '#5fbcf2', .1, { seg: 24 }); p.disc(1.3, .3, .8, '#5fbcf2', .09); p.disc(-1.4, .25, .7, '#5fbcf2', .09); }, bxx - .3, 0, by + 1.1, { s: .01, shadow: false });
      const drop = () => { [a, b, sock].forEach(r => r && r.remove()); a = b = sock = null; cur = null; pud.g.scale.setScalar(.01); }, make = k => { drop(); cur = k; a = m.prop(footB(k), bxx, .1, by, { sr: 1.2 }); b = m.prop(shaftB(k), bxx + .45, 1.05, by, { shadow: false }); if (VL[k][3]) { glassy(a, .55); glassy(b, .5); sock = m.prop(p => { p.soft(-.3, .2, 0, 1.7, .65, .7, '#ff8f3d', { b: .25 }); for (let i = 0; i < 5; i++) p.cyl(.45, .55 + i * .42, 0, .42, .43, i % 2 ? '#ffffff' : '#ff8f3d', { seg: 14 }); }, bxx, .1, by, { shadow: false }); } G.sfx('pop'); };
      const wet = async (k, fast) => { st0.rain = true; await m.tween(fast ? 60 : 1300, u => { if (VL[k][1]) { pud.g.scale.setScalar(Math.max(.01, u)); if (b) { b.g.scale.y = 1 - u * .3; b.g.rotation.z = u * .12; } } }); st0.rain = false; }, bend = async (k, fast) => { await m.tween(fast ? 60 : 1100, u => { if (b) { b.g.rotation.z = VL[k][2] ? Math.sin(u * PI * 2) * .6 : Math.sin(u * 40) * .025; if (sock) sock.g.visible = u >= 1 || !VL[k][2]; } }); if (!VL[k][2]) G.sfx('wrong'); };
      const okM = k => k === mat, tell = L1 ? [T.ung, T.ung1] : lv === 2 ? [T.ung, T.ung2] : [T.ung, T.nghe, nl ? E.nl : E.cs];
      const f1 = k => (L1 || VL[k][1] && !nl ? (VL[k][1] ? T.tham : T.kin) : !VL[k][2] ? T.cung : nl && !VL[k][3] ? T.duc : T.uon);
      await m.make({ key: 'ung-' + lv + mat, skill: 'kh.vatlieu', label: L1 ? 'Vật liệu nước không thấm qua' : nl ? 'Vật liệu uốn được, nhìn xuyên qua' : 'Vật liệu uốn được, không thấm nước', okAt: [8.4, 4.9], shot: { z: -1.2, y: 2.4, dist: 20.5, pitch: .44 },
        build: api => { if (!L3) tip = m.label(need(!L1), { x: bx + 5, y: 3.4, z: by - .4 }, { far: 300, ref: 20, max: 1 }); ks.forEach((k, i) => api.pad(xs[i], .5, '', async () => { make(k); if (L3) return m.say(S.day(VL[k][0])); C.freeze(true); try { await m.say(S.day(VL[k][0])); if (L1) await both(VL[k][1] ? T.tham : T.kin, null, () => wet(k)); else { await both(VL[k][1] ? T.tham : T.kin, null, () => wet(k)); await both(VL[k][2] ? T.uon : T.cung, null, () => bend(k)); } if (b) { b.g.rotation.z = 0; } } finally { if (P.frozen) C.freeze(false); } }, { build: sheet(k), color: ['#ff9fc4', '#8fd3ff', '#b7ec9c', '#cdb4ff'][i] })); },
        check: () => (okM(cur) ? true : cur || 'chua'), reset: drop, wrong: () => make(ks.find(k => !okM(k))), solve: async fast => { make(mat); await m.nap(fast ? 20 : 900); }, ask: again => m.say(again ? tell.slice(1) : tell),
        explain: async k => { if (!VL[k]) return m.say(T.nghe); if (cur !== k) make(k); const f = f1(k); await both([S.day(VL[k][0]), f], null, () => (f === T.tham ? wet(k) : f === T.cung ? bend(k) : m.nap(400))); }, brief: async k => { await m.say([f1(k), ...(L1 ? [T.ung1] : [T.du])]); },
        after: async () => { if (L1) return; if (L3) { await both(T.uon, null, () => bend(mat)); await both(nl ? T.xuyen : T.kin, null, () => (nl ? m.nap(500) : wet(mat))); } } });
      hold(); if (tip) tip.remove(); m.shot({ x: bx + (L3 ? 2 : 0), z: bz + .4, y: 1.8, yaw: 0, dist: 13, pitch: .3 }); cloud.remove(); drop(); pud.remove(); await addCar('ung', bxx, by, mat === 'nilon' ? '#d9c4ff' : '#ff5d5d'); if (L3) await addCar('loa', bx + 9, bz + 4); m.play('cheer', 700).catch(() => {}); await m.nap(700); free();
    }

    // ---------- kéo cỗ máy ra công viên: máy lăn theo sau xe
    await m.ride('buggy', { say: T.xe }); const trail = [{ x: P.x, z: P.z + 16, y: PI }, { x: P.x, z: P.z, y: PI }], gap = [5.6, 9.8, 14, 18.2];
    const follow = () => { const a = trail[trail.length - 1]; if (Math.hypot(P.x - a.x, P.z - a.z) > .4) trail.push({ x: P.x, z: P.z }); if (trail.length > 400) trail.shift(); mach.forEach((r, i) => { let d = gap[i], q = { x: P.x, z: P.z }; for (let j = trail.length - 1; j >= 0; j--) { const t = trail[j], l = Math.hypot(t.x - q.x, t.z - q.z); if (l >= d) { const k = d / l; r.g.position.set(q.x + (t.x - q.x) * k, .14 + Math.abs(Math.sin(C.now * 9 + i)) * .1, q.z + (t.z - q.z) * k); r.g.rotation.y = Math.atan2(q.x - t.x, q.z - t.z) + PI / 2; return; } d -= l; q = t; } }); };
    C.W.ticks.add(follow); m.clean(() => C.W.ticks.delete(follow)); await m.go({ x: px + 12.5, z: pz + 20.6 }, { icon: '🎡', r: 5.5 }); m.unride(); C.W.ticks.delete(follow); mach.forEach(r => r.remove());

    // ---------- công viên: chị Rết đang đợi, cỗ máy đỗ phía sau
    const at = 'park', TZ = pz - .8, r1 = m.prop(rettle(rs), px + .6, 0, pz + 1.7, { sr: 1.2 }); rs.go = false; const kinds = L3 ? ['bon', 'ung', 'loa'] : ['bon', 'ung'], shoe = mat === 'nilon' ? '#d9c4ff' : '#ff5d5d', tx = i => px + (i - kinds.length / 2) * 4.3;
    let cars = [m.prop(engine(null), tx(0), 0, TZ), ...kinds.map((k, i) => m.prop(CAR[k](null, null, shoe), tx(i + 1), 0, TZ))];

    // mức 3: đường nào xe đi dễ, đường nào khó
    if (L3) {
      const far = Math.random() < .5, R = { san: ['#dfeaf5', 4.6, T.san], tham: ['#c46bb5', 2.6, T.tham2], cat: ['#e8c06a', 1.2, T.cat] }, go = {}, want = far ? 'san' : 'cat'; r1.g.visible = false; cars.forEach(r => { r.g.visible = false; });
      const road = k => o => o.at(0, .14, 0, 0, p => { p.box(0, -.14, -4.4, 3, .28, 5.6, R[k][0], { flat: 1 }); if (k === 'san') for (let i = 0; i < 4; i++) p.box(-.8 + i * .5, .14, -3 - i * .9, .09, .02, .9, '#ffffff', { flat: 1, ry: -.5 }); if (k === 'tham') for (let i = 0; i < 40; i++) p.cone(-1.25 + (i % 6) * .5, .12, -1.9 - Math.floor(i / 6) * .8, .13, .3, i % 2 ? '#d98acb' : '#a94f9b', { seg: 5 }); if (k === 'cat') for (let i = 0; i < 12; i++) p.ball(-1.1 + (i * 37 % 10) / 4.4, .1, -2 - (i * 53 % 12) / 2.6, .42, '#f3d48c', { seg: 8, sy: .4 });
        p.part(0, 0, 0, q => q.at(0, .12, -1.95, 0, () => { q.box(0, .28, 0, 1, .3, 1.3, '#ff7a6b'); q.box(0, .56, .2, .8, .45, .7, '#ffd23f'); for (const x of [-.55, .55]) for (const z of [-.42, .42]) q.cyl(x - .08, .24, z, .24, .16, INK, { rz: -PI / 2, seg: 12 }); }, 1.35), (g, t) => { const u = go[k] ? Math.min(1, (t - go[k]) / (C.auto ? .2 : 1.5)) : 0; g.position.z = -R[k][1] * (1 - (1 - u) ** 2); g.position.y = .28 - (k === 'cat' ? u * .2 : 0); }); });
      const run = k => { go[k] = C.now; return m.nap(1500); }, dv = C.who('npark'), dx = dv.x, back = () => { dv.x = dx; }; m.clean(back); dv.x = px - 11.5; // cô vịt đứng dẹp sang bên, không che làn đường
      await m.choose({ key: 'duong-' + want, skill: 'kh.luc', label: far ? 'Xe đi xa nhất trên mặt đường nào' : 'Xe dừng sớm nhất trên mặt đường nào', at, gap: 6, shot: { x: px, z: pz + 4.6, dist: 19, y: 1.2, pitch: .6 }, options: ['san', 'tham', 'cat'].map(k => ({ ok: k === want, k, build: road(k) })), ask: [T.ba, far ? T.nhat : T.som],
        explain: async o => { await both(R[o.k][2], null, () => run(o.k)); go[o.k] = 0; }, after: () => both(R[want][2], null, () => Promise.all(Object.keys(R).map(run))) }); back(); r1.g.visible = true; cars.forEach(r => { r.g.visible = true; });
    }

    // ---------- HỒI 4a: nam châm to trên tay, nhặt hết phụ tùng bằng sắt
    {
      const fe = ['dinh', 'thia', 'khoa', 'oc', 'chao']; let good, bad; if (L1) { good = some(fe, 3); bad = some(['vit', 'go', 'tat', 'khoanhua'], 3); } else if (lv === 2) { good = ['thia', 'khoa', ...some(['dinh', 'oc', 'chao'], 2)]; bad = ['thiago', 'khoanhua', pick(['vit', 'tat', 'go'])]; } else { good = some(fe, 4); bad = ['lon', 'nhan', 'chuong']; }
      const got = [], arm = () => m.carry({ build: p => { p.at(0, .25, 0, 0, uMag, 1.25); got.forEach((k, i) => p.at((i % 2 ? .8 : -.8) + (i > 1 ? .25 : -.05), -.55 + (i > 1 ? -.3 : 0), i > 1 ? .3 : 0, i, DO[k][2], .6)); } }); const sp = G.shuffle([[-8.2, 5.2], [-4, 6.1], [0, 5.4], [4.2, 6], [8.4, 5.4], [-6.6, 10.2], [6.4, 10.2]]).map(([x, z]) => ({ x: px + x, z: pz + z })); arm();
      await m.collect({ key: 'sat-' + lv, skill: 'kh.namcham', label: L3 ? 'Kim loại nào dính nam châm' : 'Nhặt đồ bằng sắt', at, spots: sp, shot: { x: px, z: pz + 6.2, y: 1.2, yaw: 0, dist: 20.5, pitch: .54 }, items: [...good, ...bad].map(k => ({ ok: good.includes(k), k, build: DO[k][2] })), ask: again => m.say(again ? [T.sat] : L3 ? [T.sat, T.kl] : [T.roi, T.sat]),
        explain: o => [DO[o.k][0], NC[DO[o.k][1]]], brief: o => [NC[DO[o.k][1]], NC.sat], found: async o => { const f = m.prop(DO[o.k][2], P.x, 0, P.z, { shadow: false }); await f.move(P.x, 2.5, P.z, 260); f.remove(); got.push(o.k); arm(); G.sfx('pop'); }, after: L1 ? T.satOk : null }); m.carry(null);
    }

    // ---------- HỒI 4b: quay toa cho hai đầu khác màu gặp nhau thì hút dính lại
    if (!L1) {
      const n = kinds.length, D = 5, gx = i => px + (i - n / 2) * D, GZ = pz + 4.4, f = pick(['r', 'b']), op = c => (c === 'r' ? 'b' : 'r'), left = []; r1.g.position.z = pz + .4; cars.forEach(r => r.remove());
      let ini; do { ini = range(1, n).map(() => pick(['r', 'b'])); } while (ini.every(c => c === op(f)) || (n > 2 && ini.filter(c => c !== op(f)).length < 2)); ini.forEach((c, i) => { left[i] = c; }); let wag = []; const at0 = i => gx(i + 1), ry = i => (left[i] === 'r' ? 0 : PI);
      const eg = m.prop(engine(f), gx(0), 0, GZ); wag = kinds.map((k, i) => m.prop(CAR[k]('r', 'b', shoe), at0(i), 0, GZ, { ry: ry(i) }));
      const badAt = () => range(0, n - 1).find(i => left[i] === (i ? op(left[i - 1]) : f)), turn = async (i, ms) => { left[i] = op(left[i]); const a = wag[i].g.rotation.y, b = ry(i); await m.tween(ms, u => { wag[i].g.rotation.y = a + (b - a) * u; wag[i].g.position.y = .14 + Math.sin(u * PI) * .5; }); }, reset = () => { ini.forEach((c, i) => { left[i] = c; wag[i].g.rotation.y = ry(i); }); };
      await m.make({ key: 'toa-' + n, skill: 'kh.namcham', label: `Quay ${n} toa cho các đầu nam châm hút nhau`, at, okAt: [8.4, 4.9], shot: { z: -1.4, y: 1.5, dist: 19.5, pitch: .46 }, build: api => { wag.forEach((_, i) => api.pad(at0(i) - px, 1.1, turnPic, () => turn(i, 520), { y: .9, color: ['#8fd3ff', '#b7ec9c', '#cdb4ff'][i] })); },
        check: () => { const i = badAt(); return i == null ? true : { i }; }, reset, wrong: reset, solve: async fast => { for (let i = 0; i < n; i++) if (left[i] === (i ? op(left[i - 1]) : f)) { await turn(i, fast ? 60 : 700); if (!fast) await m.nap(300); } }, ask: again => m.say(again ? [T.quay, T.hut] : [T.toa, T.quay, T.hut]),
        explain: async r => { const w = wag[r.i], x0 = w.x; await both([T.dayN, T.cung2], null, () => m.tween(1500, u => { w.g.position.x = x0 - Math.abs(Math.sin(u * PI * 3)) * .5 + Math.sin(u * PI) * .5; })); w.g.position.x = x0; }, brief: async () => { await m.say([T.cung2, T.khac]); },
        after: () => both(T.khac, null, async () => { await Promise.all(wag.map((w, i) => drive(w, gx(0) + (i + 1) * 4.28, 700))); G.sfx('star'); }) });
      cars = [eg, ...wag]; hold(); await Promise.all(cars.map((r, i) => drive(r, tx(i), 900, TZ)));
    }

    // ---------- máy chạy: ủng bay ra, mang vào mười cái chân, rồi mang nhầm lên đầu mọi người
    r1.g.position.set(px + .6, .14, pz + 2.2); await runTo(px + 5.7, pz + 4.9, '🥾'); hold(); m.npcTo('npark', px - 6.4, pz + 3.4).catch(() => {}); C.pal.spot = { x: px + 8.4, z: pz + 4.4 }; await m.walk(px + 5.7, pz + 4.9); P.yaw = -2.2; m.shot({ x: px + 1, z: pz + 1.8, y: 2.1, yaw: 0, dist: 15.5, pitch: .3 });
    const hop = cars[2], shoot = (i, tx2, ty, tz, ms, s = 1) => { const b = m.prop(p => boot(p, i % 4 < 2 ? '#ff4d6d' : '#38a7f0'), hop.x, 2.6, TZ, { shadow: false, s }); return b.move(tx2, ty, tz, ms, 2.6).then(() => b); };
    let wob = true; const shake = t => { if (wob) cars.forEach((r, i) => { r.g.rotation.z = Math.sin(t * 22 + i) * .035; }); }; C.W.ticks.add(shake); m.clean(() => C.W.ticks.delete(shake));
    await both(T.may, null, async () => { for (let i = 1; i < 10; i++) { const b = await shoot(i, px + .6 + LX(i), 0, pz + 2.2 + LZ(i), 340); b.remove(); rs.n = i + 1; G.sfx('pop'); } });
    const pal = C.pal, duck = C.who('npark'), hats = await Promise.all([shoot(1, P.x, 2.05, P.z, 800, 1.5), shoot(2, pal.x, 1.9, pal.z, 900, 1.4), shoot(3, duck.x, 3.15, duck.z, 1000, 1.7)]), stick = () => { [[P.x, P.z, 2.05], [pal.x, pal.z, 1.9], [duck.x, duck.z, 3.15]].forEach(([x, z, y], i) => hats[i].g.position.set(x, y + .14 + (i ? 0 : P.anim === 'cheer' ? .2 : 0), z)); }; C.W.ticks.add(stick); m.clean(() => C.W.ticks.delete(stick)); G.sfx('star'); wob = false; await m.say(T.dau);
    rs.go = true; const col = [RED, '#ffd23f', '#7ed957', BLUE, '#ff9ec4', '#b48cff']; range(0, 11).forEach(i => { const t = m.prop(p => p.ball(0, 0, 0, .34, col[i % 6], { seg: 10, sy: 1.2 }), hop.x, 2.6, TZ, { shadow: false }); t.move(px - 7 + i * 1.3, 4 + (i % 4) * .7, pz - .5 + (i % 3) * .5, 900 + i * 90, 1).catch(() => {}); });
    G.sfx('win'); duck.anim = 'cheer'; m.play('cheer', 2600).catch(() => {}); await both(T.nhay, '🐛', () => m.tween(2800, u => { r1.g.position.y = .14 + Math.abs(Math.sin(u * PI * 6)) * .5; r1.g.rotation.y = Math.sin(u * PI * 4) * .35; r1.g.rotation.z = Math.sin(u * PI * 8) * .07; }));
  }

  const lines = () => [...new Set([...Object.values(T), ...Object.values(E), ...Object.values(NC), ...Object.values(CHAY).map(a => a[1]), ...Object.values(DO).map(a => a[0]), ...Object.keys(TAN).flatMap(k => [S.day(TAN[k][0]), S.tan(k)]), ...Object.values(VL).map(v => S.day(v[0]))])];
  C.mission({ id: 'g_nghiem', kid: 'bum', area: 'kh', skill: 'kh.tan', title: 'Nhà phát minh nhí và cỗ máy mang ủng', icon: '🥾', giver: 'nrobot', levels: 3, total: [5, 6, 6], thay: ['q_thinghiem', 'q_phatminh', 'q_daykeo', 'q_namcham'], story, end, steps, lines });
})();


// Nhiệm vụ "Khách sạn biết ngáy" (thay q_nhacua, q_phong, q_macdo, q_picnic): bé làm giám đốc khách sạn tí hon, khách là Quái Con chỉ nói tiếng Anh.
// Hồi 1 chuyển đồ vào đúng phòng, hồi 2 cất đồ chơi trên, dưới, trong, hồi 3 mặc đồ cho khách, rồi… khách sạn ngáp dài, đứng dậy: nó nằm trên lưng bạn Rùa! Hồi 4 cưỡi Rùa đi dã ngoại.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', EN = C.EN, sin = Math.sin, cos = Math.cos;
  Object.assign(G.learn.SKILLS, { 'en.nhacua': 'Phòng và đồ đạc trong nhà (tiếng Anh)', 'en.quanao': 'Quần áo, màu sắc (tiếng Anh)', 'en.doan': 'Đồ ăn, số lượng (tiếng Anh)' });
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);

  // ================= KHO CÂU CỦA BỐN TRÒ CŨ (giữ nguyên văn)
  // --- phòng, đồ đạc
  const ROOM = { bedroom: ['phòng ngủ', 'I sleep here.'], bathroom: ['phòng tắm', 'I wash here.'], kitchen: ['nhà bếp', 'I cook here.'], 'living room': ['phòng khách', 'I watch TV here.'], garden: ['khu vườn', 'I plant flowers here.'] }, R = Object.keys(ROOM);
  const VI = { sofa: 'ghế sofa', fridge: 'cái tủ lạnh', toilet: 'bồn cầu', cooker: 'cái bếp' }, HOME = { toilet: 'bathroom', fridge: 'kitchen', cooker: 'kitchen', sofa: 'living room' }, MOVE = ['lamp', 'table', 'chair', 'cupboard'];
  const thisR = r => EN(`This is the ${r}.`), whereR = r => EN(`Where is the ${r}?`), viR = r => `Đây là ${ROOM[r][0]}.`, viT = t => `Đây là ${VI[t]}.`, act = r => EN(ROOM[r][1]);
  const isIn = w => EN(w.n > 1 ? `There are two ${w.o}s in the ${w.r}.` : `The ${w.o} is in the ${w.r}.`);
  // --- chỗ đặt đồ
  const COL = { red: ['#f0453a', 'đỏ'], blue: ['#3f8cff', 'xanh dương'], yellow: ['#ffc928', 'vàng'], green: ['#35b552', 'xanh lá'] }, VN = { ball: 'quả bóng', car: 'chiếc xe', hat: 'chiếc mũ', teddy: 'gấu bông', cat: 'bạn mèo', duck: 'bạn vịt' };
  const PRE = { in: ['in', 'trong'], on: ['on', 'trên'], under: ['under', 'dưới'], next: ['next to', 'bên cạnh'], behind: ['behind', 'phía sau'] };
  const parse = o => { const a = o.split(' '); return { c: a.length > 1 ? a[0] : null, n: a[a.length - 1] }; }, wh = k => { const [p, f] = k.split(' '); return `${PRE[p][0]} the ${f}`; }, whVn = k => `ở ${PRE[k.split(' ')[0]][1]}`;
  const put = w => `Put the ${w.o} ${wh(w.at)}.`, is = w => `The ${w.o} is ${wh(w.at)}.`, mean = s => `nghĩa là ${s}.`, pairS = ([a, b]) => `${put(a).slice(0, -1)} and the ${b.o} ${wh(b.at)}.`;
  const ONE = [['ball', 'in'], ['duck', 'in'], ['car', 'on'], ['cat', 'on'], ['teddy', 'under'], ['cat', 'under']].map(([o, p]) => ({ o, at: p + ' box' }));
  const TWO = [['red ball', 'under bed'], ['blue ball', 'on bed'], ['yellow car', 'in box'], ['red hat', 'under table'], ['blue car', 'on table']].map(([o, at]) => ({ o, at }));
  const PAIR = [['cat', 'behind box', 'red ball', 'under bed'], ['duck', 'next box', 'blue ball', 'on bed'], ['red hat', 'next box', 'teddy', 'behind box'], ['yellow car', 'in box', 'duck', 'next box'], ['red ball', 'under bed', 'teddy', 'on box']].map(([a, x, b, y]) => [{ o: a, at: x }, { o: b, at: y }]);
  const TOYS = ['red ball', 'blue ball', 'red hat', 'blue hat', 'yellow hat', 'blue car', 'yellow car'];
  const others = o => { const p = parse(o); return [one(TOYS.filter(x => x !== o && parse(x).n === p.n)), one(TOYS.filter(x => parse(x).c === p.c && parse(x).n !== p.n))]; };
  // --- quần áo
  const WVI = { hat: 'cái mũ', 'T-shirt': 'áo phông', trousers: 'quần dài', socks: 'đôi tất', shoes: 'đôi giày', scarf: 'khăn quàng cổ', jacket: 'áo khoác', dress: 'váy liền thân', skirt: 'chân váy' }, ITEMS = Object.keys(WVI), WEARS = ITEMS.filter(i => i !== 'dress' && i !== 'skirt'), CK = Object.keys(COL), pl = i => /s$/.test(i) && i !== 'dress';
  const np = ([c, i]) => (pl(i) ? '' : 'a ') + `${c} ${i}`, dress = x => EN(`Put on the ${x[0]} ${x[1]}.`), wear = x => EN(`He is wearing ${np(x)}.`), not = i => EN(`He is not wearing ${pl(i) ? '' : 'a '}${i}.`), mi = i => `Nghĩa là ${WVI[i]}.`, mc = c => `Nghĩa là màu ${COL[c][1]}.`;
  const DUOW = ['red hat+blue shoes', 'green scarf+yellow T-shirt', 'yellow hat+green socks', 'red scarf+blue hat', 'green T-shirt+red shoes', 'blue trousers+yellow scarf', 'red socks+blue T-shirt', 'green trousers+yellow shoes', 'yellow trousers+blue T-shirt', 'green shoes+red scarf', 'blue socks+yellow hat', 'blue jacket+red trousers', 'yellow jacket+green hat', 'blue scarf+red jacket'].map(s => s.split('+').map(x => x.split(' ')));
  const dress2 = p => EN(`Put on the ${p[0].join(' ')} and the ${p[1].join(' ')}.`), wear2 = p => EN(`He is wearing ${np(p[0])} and ${np(p[1])}.`), same = (a, b) => a[0] === b[0] && a[1] === b[1];
  // vùng trên người: hai món cùng vùng thì mặc món này phải cởi món kia
  const VUNG = { hat: 'h', scarf: 'n', 'T-shirt': 't', jacket: 't', dress: 'tb', skirt: 'b', trousers: 'b', socks: 'f', shoes: 'f' }, share = (a, b) => [...VUNG[a]].some(x => VUNG[b].includes(x)), clash = (a, b) => share(a, b) || [a, b].sort().join() === 'socks,trousers';
  // --- đồ ăn
  const FOOD = { apple: ['apple', 'apples', 'quả táo', '🍎'], banana: ['banana', 'bananas', 'quả chuối', '🍌'], egg: ['egg', 'eggs', 'quả trứng', '🥚'], carrot: ['carrot', 'carrots', 'củ cà rốt', '🥕'], cake: ['cake', 'cakes', 'cái bánh ngọt', '🍰'], fish: ['fish', 'fish', 'con cá', '🐟'], bread: ['', 'bread', 'bánh mì', '🍞'], cheese: ['', 'cheese', 'phô mai', '🧀'], milk: ['', 'milk', 'sữa', '🥛'], juice: ['', 'juice', 'nước ép', '🧃'] };
  const ALLF = Object.keys(FOOD), CNT = ALLF.slice(0, 6), NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'], many = f => FOOD[f][1], nq = (n, f) => (n === 1 ? FOOD[f][0] : FOOD[f][1]);
  const like = f => EN(`I like ${many(f)}.`), nope = f => EN(`I don't like ${many(f)}.`), order1 = (n, f) => EN(`Can I have ${NUM[n]} ${nq(n, f)}, please?`), order2 = o => EN(`Can I have ${NUM[o[0]]} ${nq(o[0], o[1])} and ${NUM[o[2]]} ${nq(o[2], o[3])}, please?`), isF = f => `Đó là ${FOOD[f][2]}.`, isN = n => `Nghĩa là số ${N[n]}.`;
  const DUO = [[2, 'apple', 3, 'egg'], [3, 'banana', 1, 'cake'], [3, 'cake', 2, 'banana'], [1, 'egg', 2, 'apple'], [3, 'apple', 1, 'banana'], [2, 'egg', 3, 'cake'], [4, 'banana', 2, 'egg'], [2, 'cake', 4, 'carrot'], [1, 'apple', 4, 'egg'], [4, 'carrot', 1, 'cake'], [1, 'fish', 3, 'carrot'], [2, 'carrot', 1, 'fish'], [2, 'fish', 4, 'apple'], [3, 'egg', 2, 'fish']];
  const BUT = [['cheese', 'egg'], ['apple', 'fish'], ['milk', 'juice'], ['cake', 'carrot'], ['bread', 'cheese'], ['banana', 'milk'], ['fish', 'cake'], ['egg', 'bread'], ['juice', 'banana'], ['carrot', 'apple'], ['cheese', 'fish'], ['juice', 'milk']], but = (a, b) => EN(`I like ${many(a)} but I don't like ${many(b)}.`);

  const P0 = {   // câu cũ, đã có giọng
    move: 'Con nghe, rồi đưa đồ vào đúng phòng nhé.', chose: 'Con chọn', put: 'Con đặt vào', again: 'Con nghe lại câu này nhé.', messy: 'Ôi, có hai món ở nhầm phòng! Con chuyển về nhé.', still: 'Món này vẫn ở nhầm phòng.',
    toy: 'Con nghe, rồi đặt đồ vào đúng chỗ nhé.', need: 'Mình cần', miss: 'Con còn thiếu một món.', furn: 'Con nghe kỹ xem là hộp, giường hay bàn nhé.', extra: 'Món này không có trong câu.',
    dress: 'Con nghe rồi mặc đồ cho quái nhé.', two: 'Lần này có hai món.', missW: 'Quái còn thiếu món này.', extraW: 'Món này quái không cần.', find: 'Con nghe rồi tìm đúng bạn quái nhé.', here: 'Bạn này thế này:', every: 'Con tìm hết các bạn quái đúng lời nhé.', no: 'Mình tìm bạn không mặc món đó.',
    pack: 'Con nghe rồi xếp giỏ nhé.', extraF: 'Bạn ấy không gọi món này.', noneF: 'Trong giỏ còn thiếu món này.', inb: 'Con đã bỏ vào giỏ:', needF: 'Bạn ấy gọi:', yes1: 'Câu này nói là thích.', no1: 'Câu này nói là không thích.',
    lunch: 'Đĩa nào hợp với bạn ấy?', bad: 'Đĩa này có món bạn ấy không thích.', missL: 'Đĩa này thiếu món bạn ấy thích.', both: 'Con nhớ cả món thích và món không thích.',
  };
  const T = {    // câu mới
    vai: 'Con làm giám đốc khách sạn giúp bà nhé?', toi: 'Khách sạn của con đây! Mình sửa soạn đón khách nào.', walk: 'Con nghe, rồi đi vào đúng phòng nhé.', act: 'Quái làm việc này ở phòng nào?', khach: 'Khách tới rồi! Mình vào phòng của Quái nhé.',
    ngay: 'Ơ, sàn nhà biết ngáy! Con lại gần nghe thử nhé.', ra: 'Quái đẹp quá! Mình ra sân, đi dã ngoại thôi!', rung: 'Ôi! Khách sạn đứng dậy kìa!', oap: 'Oáp! Ai xây nhà trên lưng tớ thế?', nho: 'Tớ thu nhỏ lại, chở các bạn đi chơi nhé!', len: 'Con leo lên lưng Rùa nhé.', park: 'Mình cưỡi Rùa tới công viên nhé.',
    feed: 'Món thích thì đút cho Quái, không thích thì cất vào giỏ.', sao: 'Con nhìn ngôi sao cùng màu để biết chỗ nhé.', cho: 'Rùa há miệng chờ kìa!',
  };
  const story = h => [`${h} ơi, hôm nay có khách Quái Con, chỉ nói tiếng Anh thôi!`, T.vai], end = 'Khách sạn biết đi của con vui nhất phố!';
  const QUAI = '👾', RUA = '🐢', YUM = EN('Yum! Thank you!');

  // ================= VẬT 3D
  const star = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; p.cone(x + sin(a) * r * .28, y + cos(a) * r * .28, z, r * .36, r * .78, c, { rz: -a, seg: 4, flat: 1 }); } return p.ball(x, y, z, r * .42, c, { seg: 7, sz: .7, flat: 1 }); };
  const wood = '#d9934f', wood2 = '#a9643a';
  const ART = {
    bed: p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * 1.2, 0, e * 1.5, .22, .7, .22, wood2); p.box(0, 0, -1.6, 2.7, 1.9, .2, wood2); p.box(0, .4, 0, 2.6, .3, 3.2, '#c98a5a'); p.soft(0, .65, 0, 2.5, .4, 3.1, '#ffffff', { b: .14 }); p.soft(0, .75, .5, 2.6, .42, 2.2, '#5fa8ff', { b: .14 }); p.soft(0, 1.02, -1, 1.7, .32, .7, '#ffd9ea', { b: .14 }); },
    bath: p => { p.soft(0, .2, 0, 3, 1.15, 1.7, '#8fdcff', { b: .4 }); p.soft(0, 1.2, 0, 3.2, .2, 1.9, '#ffffff', { b: .09 }); for (const [x, y, z, r] of [[-.7, 1.5, .1, .42], [0, 1.6, -.2, .5], [.7, 1.5, .15, .4], [.2, 1.5, .4, .34], [-.3, 1.95, 0, .3]]) p.ball(x, y, z, r, '#ffffff', { seg: 8 }); p.cyl(-1.3, 1.2, -.7, .08, 1.3, '#9fb0c4', { seg: 6 }); p.box(-1.1, 2.4, -.7, .5, .14, .14, '#9fb0c4'); p.ball(-.8, 2.35, -.7, .2, '#9fb0c4', { seg: 8, sy: .6 }); },
    toilet: p => { p.soft(0, 1, -.6, 1.2, 1.1, .5, '#ffffff', { b: .1 }); p.box(0, 2.08, -.6, 1.3, .14, .6, '#ffc2d4'); p.cyl(0, 0, 0, .42, .7, '#f3f3fa', { r2: .62, seg: 12 }); p.cyl(0, .7, .1, .74, .2, '#ffffff', { seg: 14 }); p.cyl(0, .9, .1, .78, .1, '#ffc2d4', { seg: 14 }); p.cyl(0, .96, .12, .44, .06, '#7fd0ff', { seg: 12, flat: 1 }); p.ball(.35, 1.85, -.32, .1, '#ffd23f', { seg: 6 }); },
    fridge: p => { p.soft(0, 0, 0, 1.6, 3, 1.3, '#bfe9ff', { b: .16 }); p.box(0, 1.85, .66, 1.5, .07, .04, INK); for (const [y, h] of [[2.15, .5], [1, .6]]) p.box(-.5, y, .72, .12, h, .12, '#6b7c98'); star(p, .3, 1.35, .7, .22, '#ff5d7a'); star(p, .35, 2.4, .7, .18, '#ffd23f'); },
    cooker: p => { p.soft(0, 0, 0, 1.8, 1.5, 1.4, '#f2eefb', { b: .1 }); p.box(0, .3, .7, 1.3, .7, .06, '#5c5578'); p.box(0, .42, .74, 1, .42, .03, '#ffb347', { flat: 1 }); for (const x of [-.6, -.2, .2, .6]) p.ball(x, 1.2, .72, .09, '#ff5d5d', { seg: 6 }); p.box(0, 1.5, 0, 1.7, .06, 1.2, '#4a4460'); p.cyl(0, 1.55, 0, .52, .55, '#ff6b7d', { seg: 12 }); p.cyl(0, 2.1, 0, .56, .1, '#ffffff', { seg: 12 }); p.ball(0, 2.25, 0, .12, INK, { seg: 6 }); for (const s of [-1, 1]) p.box(s * .66, 1.8, 0, .3, .12, .16, INK); },
    sofa: p => { p.soft(0, .15, 0, 3, .75, 1.4, '#ffab8c', { b: .2 }); p.soft(0, .5, -.55, 3, 1.4, .5, '#ff8f6b', { b: .2 }); for (const s of [-1, 1]) { p.soft(s * 1.45, .1, .05, .5, 1.25, 1.5, '#ff8f6b', { b: .2 }); p.soft(s * .62, .75, .1, 1.1, .3, 1, '#ffc4ab', { b: .12 }); } p.soft(.8, 1, -.1, .6, .6, .25, '#ffd23f', { b: .1, rz: .3 }); },
    lamp: p => { p.cyl(0, 0, 0, .55, .14, '#8d80ab', { seg: 14 }); p.cyl(0, .1, 0, .08, 1.5, INK, { seg: 6 }); p.cyl(0, 1.35, 0, .85, .95, '#ffd23f', { r2: .45, seg: 14 }); p.ball(0, 1.35, 0, .28, '#fffbe0', { seg: 8 }); },
    table: p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .85, 0, e * .45, .2, 1.15, .2, wood2); p.soft(0, 1.1, 0, 2.3, .24, 1.4, wood, { b: .08 }); },
    chair: p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * .45, 0, e * .42, .16, .8, .16, INK); p.soft(0, .75, 0, 1.2, .22, 1.1, '#7fdc62', { b: .08 }); for (const s of [-1, 1]) p.box(s * .48, .9, -.46, .16, 1.2, .14, '#5cc244'); p.soft(0, 1.45, -.46, 1.2, .6, .16, '#5cc244', { b: .06 }); },
    cupboard: p => { p.box(0, .1, 0, 1.9, 2.4, .95, '#e0a05a'); p.box(0, 2.45, 0, 2.1, .16, 1.1, wood2); p.box(0, .8, .49, .07, 1.65, .04, wood2); p.box(0, .75, .49, 1.8, .07, .04, wood2); for (const s of [-1, 1]) p.ball(s * .2, 1.6, .55, .09, INK, { seg: 6 }); p.ball(0, .45, .55, .1, INK, { seg: 6 }); },
    ball: (p, c = '#ff8a3d') => { p.ball(0, .62, 0, .62, c, { seg: 14 }); p.ring(0, .62, 0, .61, .07, '#ffffff', { seg: 16, ry: .6 }); p.ring(0, .62, 0, .61, .07, '#ffffff', { seg: 16, ry: .6 + PI / 2 }); },
    car: (p, c = '#45b86b') => { p.soft(0, .25, 0, 1.7, .55, .9, c, { b: .14 }); p.soft(-.08, .72, 0, .95, .5, .76, '#d9f3ff', { b: .12 }); for (const x of [-.5, .5]) for (const s of [-1, 1]) { p.cyl(x, .28, s * .38 - (s < 0 ? .16 : 0), .28, .16, '#4a4460', { rx: PI / 2, seg: 10 }); p.cyl(x, .28, s * .38 + (s > 0 ? .14 : -.18), .12, .05, '#ffffff', { rx: PI / 2, seg: 8 }); } p.ball(.84, .5, .25, .1, '#fff6b0', { seg: 6 }); },
    hat: (p, c = '#a06bff') => { p.cyl(0, .02, 0, .86, .2, '#ffffff', { seg: 16 }); p.ball(0, .2, 0, .7, c, { seg: 14, sy: 1.05 }); p.ball(0, 1.02, 0, .2, '#ffffff', { seg: 8 }); },
    teddy: p => { const c = '#c98a55'; p.ball(0, .5, 0, .5, c, { seg: 10 }); p.ball(0, .5, .22, .32, '#fff0d4', { seg: 8, sz: .8 }); p.ball(0, 1.2, 0, .44, c, { seg: 12 }); p.ball(0, 1.1, .36, .18, '#fff0d4', { seg: 8 }); p.ball(0, 1.16, .53, .07, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .33, 1.55, 0, .17, c, { seg: 7 }); p.ball(s * .16, 1.3, .39, .06, INK, { seg: 6 }); p.ball(s * .5, .66, .12, .19, c, { seg: 7 }); p.ball(s * .3, .16, .4, .23, c, { seg: 7 }); } },
    cat: p => { const c = '#ffb04d'; p.ball(0, .5, 0, .48, c, { seg: 10, sy: 1.05 }); p.ball(0, .45, .24, .3, '#fff3df', { seg: 8, sz: .7 }); p.ball(0, 1.18, .05, .46, c, { seg: 12 }); for (const s of [-1, 1]) { p.cone(s * .28, 1.46, .02, .19, .42, c, { seg: 4, rz: -s * .2 }); p.ball(s * .17, 1.24, .46, .075, INK, { seg: 6 }); p.ball(s * .22, .1, .42, .17, '#fff3df', { seg: 7 }); for (const e of [0, 1]) p.box(s * .42, 1.04 + e * .1, .4, .34, .03, .03, INK, { rz: s * (e * .3 - .1) }); } p.ball(0, 1.1, .51, .07, '#ff6f91', { seg: 6 }); p.ball(.45, .55, -.35, .12, c, { seg: 7, sy: 4, rz: -.4 }); },
    duck: p => { const c = '#ffd84d'; p.ball(0, .5, 0, .58, c, { seg: 12, sy: .8, sz: 1.05 }); p.ball(0, 1.15, .28, .4, c, { seg: 12 }); p.ball(0, 1.08, .7, .2, '#ff9f43', { seg: 8, sy: .45 }); for (const s of [-1, 1]) { p.ball(s * .16, 1.26, .6, .07, INK, { seg: 6 }); p.ball(s * .52, .55, -.05, .3, '#ffc533', { seg: 8, sz: 1.4, sy: .8 }); p.ball(s * .22, .06, .25, .17, '#ff9f43', { seg: 6, sy: .4, sz: 1.4 }); } p.cone(0, .55, -.5, .22, .5, c, { seg: 6, rx: -.9 }); },
  };
  const toy = o => { const { c, n } = parse(o); return p => ART[n](p, c ? COL[c][0] : undefined); };
  const EAT = {
    apple: p => { p.ball(0, .55, 0, .55, '#f0454f', { seg: 12, sy: .92 }); p.cyl(0, 1, 0, .05, .3, '#7a5a2c', { seg: 5 }); p.ball(.2, 1.18, 0, .2, '#4fb558', { seg: 7, sy: .35 }); },
    banana: p => { for (let i = 0; i < 7; i++) { const a = -1.15 + i * .38; p.ball(sin(a) * .75, .95 - cos(a) * .62, 0, .25 - Math.abs(i - 3) * .03, i === 0 || i === 6 ? '#7a5a2c' : '#ffd93b', { seg: 8 }); } },
    egg: p => { p.ball(0, .58, 0, .46, '#ffe0bd', { seg: 12, sy: 1.28 }); for (const [x, y, z] of [[.2, .7, .4], [-.2, .5, .42], [0, .95, .33]]) p.ball(x, y, z, .05, '#d99a68', { seg: 5 }); },
    carrot: p => { p.cone(0, 1.15, 0, .36, 1.15, '#ff8b2e', { seg: 10, rx: PI }); p.ball(0, 1.12, 0, .35, '#ff8b2e', { seg: 10, sy: .5 }); for (const s of [-1, 0, 1]) p.cone(s * .12, 1.2, 0, .1, .55, '#4fb558', { seg: 5, rz: -s * .45 }); },
    cake: p => { p.cyl(0, 0, 0, .4, .5, '#5cb8f0', { r2: .54, seg: 12 }); p.ball(0, .62, 0, .56, '#ff9fc4', { seg: 12, sy: .65 }); p.ball(0, .95, 0, .34, '#ffc2da', { seg: 10, sy: .7 }); p.ball(0, 1.24, 0, .15, '#e2303a', { seg: 8 }); },
    fish: p => { p.ball(0, .55, 0, .7, '#6cc4f5', { seg: 12, sy: .65, sz: .45 }); p.cone(1.05, .55, 0, .42, .6, '#4aa8e8', { seg: 4, rz: PI / 2 }); p.ball(-.42, .66, .26, .08, INK, { seg: 6 }); p.ball(.05, .95, 0, .24, '#4aa8e8', { seg: 7, sz: .4 }); },
    cheese: p => { p.box(0, 0, 0, 1.3, .8, .9, '#ffc933'); p.box(0, .8, 0, 1.3, .06, .9, '#ffe680'); for (const [x, y, r] of [[-.35, .5, .16], [.1, .3, .13], [.4, .55, .11]]) p.ball(x, y, .45, r, '#e89f12', { seg: 8, sz: .3, flat: 1 }); },
    bread: p => { p.soft(0, 0, 0, 1.35, .62, .8, '#d98f45', { b: .2 }); p.ball(0, .56, 0, .68, '#e8a75c', { seg: 12, sy: .5, sz: .6 }); for (const x of [-.32, 0, .32]) p.box(x, .82 - Math.abs(x) * .14, .02, .09, .07, .5, '#fff0d0', { ry: .45 }); },
    juice: p => { p.cyl(0, 0, 0, .36, .86, '#ff9d2e', { r2: .46, seg: 12 }); p.cyl(0, .86, 0, .47, .16, '#e6f6ff', { r2: .5, seg: 12 }); p.cyl(.12, .7, 0, .05, .8, '#ff5d7a', { seg: 6, rz: -.2 }); p.cyl(-.36, .82, .1, .27, .08, '#ffc34d', { seg: 12, rx: PI / 2 }); },
    milk: p => { p.box(0, 0, 0, .8, 1, .8, '#ffffff'); p.box(0, .25, 0, .82, .45, .82, '#8fc1ff'); p.roof(0, 1, 0, .82, .4, .82, '#ffffff'); p.box(0, 1.32, 0, .3, .16, .84, '#4a90f0'); },
  };
  const basket = p => { p.cyl(0, 0, 0, 1.2, 1, '#d99a4e', { r2: 1.5, seg: 16 }); p.cyl(0, .95, 0, 1.6, .16, '#a9682c', { seg: 18 }); p.cyl(0, 1.02, 0, 1.4, .1, '#ff8f9f', { seg: 16, flat: 1 }); for (const y of [.25, .6]) p.cyl(0, y, 0, 1.28 + y * .27, .09, '#c4843a', { seg: 16 }); };

  // ---------- quái con và quần áo: cùng một hệ toạ độ thân nên món nào cũng mặc vừa
  const CLO = {
    socks: (p, c) => { for (const s of [-1, 1]) { p.cyl(s * .3, .06, 0, .215, .62, c, { seg: 10 }); p.cyl(s * .3, .56, 0, .245, .13, '#ffffff', { seg: 10 }); p.ball(s * .3, .14, .22, .24, c, { seg: 9, sy: .72, sz: 1.75 }); p.ball(s * .3, .14, .46, .19, '#ffffff', { seg: 8, sy: .72 }); } },
    shoes: (p, c) => { for (const s of [-1, 1]) { p.soft(s * .32, .02, .12, .52, .16, .86, '#ffffff', { b: .06 }); p.soft(s * .32, .12, .1, .48, .32, .78, c, { b: .13 }); p.ball(s * .32, .42, -.12, .17, INK, { seg: 8, sy: .25 }); for (const e of [0, 1]) p.box(s * .32, .4 - e * .06, .12 + e * .16, .32, .05, .06, '#ffffff'); } },
    trousers: (p, c) => { p.cyl(0, .55, 0, .63, .36, c, { seg: 14 }); p.cyl(0, .84, 0, .65, .1, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .3, .12, 0, .27, .55, c, { seg: 10, r2: .29 }); },
    'T-shirt': (p, c) => { p.cyl(0, .78, 0, .67, .76, c, { r2: .57, seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .5, 1.4, 0, .24, .48, c, { rz: s * (PI + .75) * 1, seg: 9, r2: .28 }); star(p, 0, 1.14, .63, .24, '#ffffff'); },
    scarf: (p, c) => { p.ring(0, 1.5, .02, .52, .17, c, { rx: PI / 2, seg: 16 }); p.soft(.28, .72, .6, .3, .8, .14, c, { b: .05 }); for (const y of [.8, 1]) p.box(.28, y, .62, .32, .07, .16, '#ffffff'); },
    hat: (p, c) => { p.cyl(0, 2.62, 0, .86, .12, c, { seg: 18 }); p.cyl(0, 2.68, 0, .54, .6, c, { r2: .48, seg: 14 }); p.cyl(0, 2.74, 0, .56, .18, '#ffffff', { seg: 14 }); },
    jacket: (p, c) => { p.cyl(0, .7, 0, .72, .84, c, { r2: .6, seg: 14 }); p.box(0, .74, .62, .2, .76, .14, '#fffaf0', { rx: -.1 }); for (const y of [.9, 1.12, 1.34]) p.ball(.02, y, .73 - (y - .9) * .16, .055, INK, { seg: 6 }); for (const s of [-1, 1]) { p.cyl(s * .5, 1.42, 0, .23, .78, c, { rz: s * (PI + .68), seg: 9, r2: .27 }); p.soft(s * .36, .8, .56, .28, .24, .12, '#fffaf0', { b: .04, ry: s * .55 }); p.soft(s * .24, 1.4, .46, .34, .2, .2, '#fffaf0', { b: .06, rz: s * .5 }); } },
    dress: (p, c) => { p.cyl(0, .34, 0, 1.02, .62, c, { r2: .6, seg: 18 }); p.cyl(0, .92, 0, .62, .62, c, { r2: .52, seg: 14 }); p.cyl(0, .34, 0, 1.04, .1, '#ffffff', { seg: 18 }); p.cyl(0, .9, 0, .65, .12, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .54, 1.32, 0, .27, c, { seg: 9 }); for (let i = 0; i < 7; i++) p.ball(sin(i * .5 - 1.5) * .86, .64, cos(i * .5 - 1.5) * .86, .08, '#ffffff', { seg: 6 }); },
    skirt: (p, c) => { p.cyl(0, .34, 0, .98, .52, c, { r2: .62, seg: 18 }); p.cyl(0, .82, 0, .66, .12, '#ffffff', { seg: 14 }); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; p.box(sin(a) * .83, .36, cos(a) * .83, .05, .46, .04, '#ffffff', { ry: a, rx: 0 }); } },
  };
  const MID = { jacket: 1.1, dress: .92, skirt: .65, socks: .25, shoes: .2, trousers: .5, 'T-shirt': 1.1, scarf: 1.2, hat: 2.85 };
  const monster = (fur, w = [], o = {}) => p => {
    const face = o.face || 'smile';
    for (const s of [-1, 1]) { p.cyl(s * .3, .05, 0, .19, .6, fur, { seg: 8 }); p.ball(s * .3, .12, .14, .23, fur, { seg: 8, sy: .55, sz: 1.35 }); }
    p.cyl(0, .55, 0, .58, .95, fur, { r2: .48, seg: 14 }); p.ball(0, 1, .36, .36, '#f2e9ff', { seg: 10, sz: .6 });
    p.ball(0, 2.05, 0, .8, fur, { seg: 16, sy: .84 }); for (const s of [-1, 1]) { p.cone(s * .62, 2.42, 0, .2, .52, '#ffe08a', { seg: 7, rz: -s * .6 }); p.ball(s * .3, 2.2, .66, .2, '#ffffff', { seg: 10, sz: .6 }); p.ball(s * .28, 2.2, .78, .1, INK, { seg: 8, sz: .6 }); p.ball(s * .54, 1.92, .56, .11, '#ff7a9c', { seg: 7, sz: .5 }); p.box(s * .14, 1.74, .74, .1, .1, .05, '#ffffff'); }
    if (face === 'yum') p.ball(0, 1.8, .7, .26, '#b8324a', { seg: 10, sy: .8, sz: .4 }); else p.box(0, 1.8, .73, .46, .07, .06, '#7a2440');
    for (const i of ['socks', 'trousers', 'skirt', 'T-shirt', 'dress', 'jacket', 'shoes', 'scarf', 'hat']) { const x = w.find(x => x[1] === i); if (x) CLO[i](p, COL[x[0]][0]); }
    for (const s of [-1, 1]) p.part(s * .55, 1.38, 0, q => { q.cyl(0, -.62, 0, .13, .62, fur, { seg: 8, r2: .15 }); q.ball(0, -.68, 0, .18, fur, { seg: 8 }); }, (g, t) => { g.rotation.z = s * (.62 + sin(t * 3 + s + (o.k || 0)) * .22); });
  };
  const RACK = { trousers: (p, c) => { p.cyl(0, .62, 0, .4, .34, c, { seg: 14 }); p.cyl(0, .9, 0, .42, .1, '#ffffff', { seg: 14 }); for (const s of [-1, 1]) p.cyl(s * .27, -.28, .05, .2, 1.02, c, { rz: s * .12, seg: 10, r2: .22 }); } };
  const FUR = ['#a987ff', '#ff9fcf', '#7ed0c0', '#ffb05c', '#8fc3ff', '#d9b98f'];
  const rack = p => { p.cyl(0, 0, -.35, .5, .14, wood2, { seg: 12 }); p.cyl(0, .1, -.35, .08, 2.5, wood, { seg: 6 }); p.box(0, 2.5, -.35, 1.1, .1, .12, wood); }, cloth = ([c, i]) => p => { const s = i === 'hat' ? 1.35 : i === 'dress' ? 1.2 : 1.5; p.at(0, 1.45 - MID[i] * s, .15, i === 'socks' || i === 'shoes' ? .8 : 0, q => (RACK[i] || CLO[i])(q, COL[c][0]), s); };

  // ---------- khách sạn: các phòng để ngỏ như nhà búp bê, đặt trên một "gò cỏ" tròn
  const POS = { bedroom: [-7, 3], bathroom: [0, 3], kitchen: [7, 3], 'living room': [-7.4, 10], garden: [7.4, 10] }, RX = r => POS[r][0], STZ = r => POS[r][1] + 1.4;
  const FLOOR = { bedroom: ['#d8ccff', '#a98be0'], bathroom: ['#c9f3ef', '#5fbfb6'], kitchen: ['#ffd9c2', '#e0926d'], 'living room': ['#ffeeb0', '#d9a35c'], garden: ['', '#8fdf66'] };
  const FIX = { toilet: [1.9, 1.6], sofa: [-.7, 1.55], cooker: [.9, 1.5], fridge: [-1.7, 1.4] }, zOf = { toilet: 0, sofa: 7, cooker: 0, fridge: 0 };
  const hotel = (rooms, hide) => p => {
    const L3 = rooms.length > 3;
    for (const r of rooms) p.at(RX(r), 0, POS[r][1], 0, q => {
      const [w, f] = FLOOR[r], hi = L3 && r === 'living room' ? 1.7 : 2.6; q.slab(0, 0, 6.6, 5, f, .13);
      if (r === 'garden') { for (const x of [-3, -1.8, -.6, .6, 1.8, 3]) q.box(x, .1, -2.4, .3, 1.1, .14, '#fffaf0'); q.box(0, .5, -2.4, 6.4, .16, .1, '#fffaf0'); q.at(1.9, 0, -1.3, 0, t => { t.cyl(0, 0, 0, .22, 1.3, '#a9643a', { seg: 7 }); t.ball(0, 2, 0, 1, '#4fb84a', { seg: 10 }); for (const [x, y] of [[-.4, 2.2], [.35, 1.7], [.3, 2.5]]) t.ball(x, y, .82, .16, '#ff5c6c', { seg: 6 }); }); for (const [x, z, c] of [[-2.6, -1.5, '#ff8fc0'], [-1.7, -1.7, '#ffd23f'], [-.8, -1.4, '#ffffff'], [.1, -1.7, '#ff8fc0'], [-2.7, 1.9, '#ffd23f'], [2.8, 1.9, '#ff8fc0']]) { q.cyl(x, .1, z, .06, .7, '#2f8f3a', { seg: 5 }); q.ball(x, .9, z, .28, c, { seg: 8, sz: .6 }); q.ball(x, .9, z + .16, .11, '#ff9f43', { seg: 6 }); } q.box(-1.2, .1, -1.55, 3.4, .2, .7, '#8a5a34'); return; }
      q.box(0, .1, -2.45, 6.6, hi, .16, w); q.box(0, .1 + hi, -2.45, 6.8, .14, .3, '#fffaf0'); for (const s of [-1, 1]) q.box(s * 3.27, .1, -1.3, .12, .6, 2.4, w);
      if (r === 'bedroom') { q.at(-1.5, .1, -.75, 0, ART.bed); q.box(1.4, 1, -2.35, 1.3, 1.2, .08, '#33357e'); q.ball(1.55, 1.65, -2.3, .3, '#ffe27a', { seg: 10, sz: .2, flat: 1 }); }
      if (r === 'bathroom') { q.at(-1.2, .1, -1.2, 0, ART.bath); q.cyl(1.9, 1.95, -2.37, .5, .06, '#ffffff', { rx: PI / 2, seg: 14 }); q.cyl(1.9, 1.95, -2.3, .4, .03, '#bfeaff', { rx: PI / 2, seg: 14, flat: 1 }); }
      if (r === 'kitchen') { q.box(1.2, 2.05, -2.2, 1.8, .1, .45, wood2); for (const [x, c] of [[.7, '#ff6b7d'], [1.2, '#ffd23f'], [1.7, '#5fa8ff']]) q.cyl(x, 2.15, -2.2, .17, .35, c, { seg: 8 }); }
      if (r === 'living room') { q.box(2, .1, -1.8, 1.9, .55, .8, wood2); q.box(2, .65, -1.8, 1.9, 1.25, .16, INK); q.box(2, .76, -1.7, 1.65, 1, .03, '#7fd0ff', { flat: 1 }); q.box(2, .76, -1.68, 1.65, .35, .03, '#5cc244', { flat: 1 }); q.ball(2.4, 1.5, -1.68, .16, '#ffd23f', { seg: 7, sz: .2, flat: 1 }); }
    });
    for (const o of ['toilet', 'cooker', 'fridge', 'sofa']) if (rooms.includes(HOME[o]) && !hide.includes(o)) p.at(RX(HOME[o]) + FIX[o][0], .1, zOf[o] + FIX[o][1], 0, ART[o]);
    p.sign(0, 3.2, .7, 'HOTEL', { w: 4.4, h: 1.2, bg: '#ff5d7a', fg: '#ffffff', frame: '#fffaf0' }); for (const s of [-1, 1]) { p.cyl(s * 1.8, 2.7, .55, .09, .6, '#fffaf0', { seg: 6 }); star(p, s * 2.75, 3.8, .7, .45, '#ffd23f'); }
  };
  // gò cỏ = mai rùa; lúc đầu mọi thứ chìm dưới đất, chỉ thấy mặt trên và cái đầu như hòn đá xanh
  const SHELL = '#7fcf8a', SKIN = '#62b56a', RISE = 4;
  const shell = p => {
    const g = new window.THREE.CylinderGeometry(1, .78, 1, 30).translate(0, .5, 0); p.raw(g, 0, -2.3, 7.4, 12, 2.385, 8.2, '#4f9f63', { top: SHELL });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; p.ball(cos(a) * 11.7, -.35, 7.4 + sin(a) * 7.95, .75, i % 2 ? '#ffd97a' : '#a9e58f', { seg: 8, sy: .5 }); }
    for (const [x, z] of [[-7.6, 3], [7.6, 3], [-7.6, 11.8], [7.6, 11.8]]) { p.cyl(x, -4, z, 1.75, 2.4, SKIN, { r2: 1.5, seg: 14 }); for (const s of [-1, 0, 1]) p.ball(x + s * .85, -3.8, z + 1.5, .38, '#e9ffd9', { seg: 7 }); }
    p.cone(0, -2.2, -1.6, .8, 2, SKIN, { seg: 8, rx: -1.7 });
  };
  const head = open => p => {
    p.ball(0, .2, 0, 1.75, SKIN, { seg: 18, sy: .92 }); p.ball(0, -.15, .85, 1.25, '#7cc983', { seg: 14, sy: .75 }); p.cyl(0, -1.2, -2.4, 1, 3.2, SKIN, { rx: 1.25, seg: 12 });
    for (const s of [-1, 1]) { if (open) { p.ball(s * .72, 1.05, 1.02, .5, '#ffffff', { seg: 12 }); p.ball(s * .68, 1.08, 1.42, .24, INK, { seg: 9 }); p.ball(s * .6, 1.2, 1.62, .07, '#ffffff', { seg: 5 }); } else for (const e of [-1, 0, 1]) p.box(s * .72 + e * .2, .74 - Math.abs(e) * -.08, 1.52, .24, .1, .1, INK, { rz: e * .45 }); p.ball(s * 1.15, .05, 1.15, .24, '#ff9fb2', { seg: 8, sz: .5 }); p.ball(s * .2, .25, 2.02, .07, INK, { seg: 6 }); }
    if (open === 2) p.ball(0, -.35, 1.85, .62, '#b8324a', { seg: 12, sy: .85, sz: .5 }); else p.box(0, -.25, 2.06, .9, .09, .08, '#2f6b3a'); p.cyl(0, 1.75, -.3, .06, .8, '#2f8f3a', { seg: 5 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .28, 2.65 + sin(i * 1.257) * .28, -.3, .2, '#ff8fc0', { seg: 6 }); p.ball(0, 2.65, -.18, .17, '#ffd23f', { seg: 6 });
  };
  // Rùa thu nhỏ: bé cưỡi thật như lái xe
  C.car({ id: 'ruanha', name: 'Rùa Khách Sạn', icon: '🐢', speed: 17, seat: [-.5, 1.42, .75], seat2: [.5, 1.42, .75], build(p) {
    p.ball(0, .95, -.2, 1.55, '#4f9f63', { seg: 14, sy: .36, sz: 1.35 }); p.ball(0, 1.05, -.2, 1.45, SHELL, { seg: 14, sy: .34, sz: 1.35 }); p.soft(0, 1.35, .72, 2, .16, .9, '#ffd97a', { b: .07 });
    p.box(0, 1.35, -1, 2.3, .14, 1.7, '#fffaf0'); [['#d8ccff', '#a98be0', -.57, -1.4], ['#c9f3ef', '#5fbfb6', .57, -1.4]].forEach(([w, f, x, z]) => { p.box(x, 1.48, z + .3, 1.08, .06, 1.2, f); p.box(x, 1.5, z - .32, 1.08, 1, .08, w); }); p.box(-.7, 1.54, -1.2, .55, .22, .8, '#5fa8ff'); p.box(-.7, 1.7, -1.5, .4, .12, .2, '#ffffff'); p.soft(.6, 1.54, -1.3, .75, .32, .45, '#8fdcff', { b: .08 }); for (const x of [.4, .6, .8]) p.ball(x, 1.92, -1.3, .13, '#ffffff', { seg: 6 });
    p.roof(0, 2.5, -1.7, 1, .5, 2.4, '#ff6b5c', { ry: PI / 2 });
    p.at(0, 1.25, 2.15, 0, q => { q.ball(0, 0, 0, .55, SKIN, { seg: 12, sy: .92 }); q.ball(0, -.1, .25, .4, '#7cc983', { seg: 10, sy: .75 }); q.cyl(0, -.5, -.7, .32, .9, SKIN, { rx: 1, seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .24, .3, .3, .17, '#ffffff', { seg: 8 }); q.ball(s * .23, .31, .43, .08, INK, { seg: 6 }); } q.box(0, -.12, .62, .3, .04, .04, '#2f6b3a'); });
    for (const [x, z, k] of [[-1, 1, 0], [1, 1, PI], [-1, -1.3, PI], [1, -1.3, 0]]) p.part(x, .75, z, q => { q.cyl(0, -.75, 0, .38, .8, SKIN, { r2: .32, seg: 9 }); for (const s of [-1, 0, 1]) q.ball(s * .2, -.66, .34, .1, '#e9ffd9', { seg: 5 }); }, (g, t) => { g.rotation.x = sin(t * 9 + k) * .45; });
  } });

  // ---------- phòng của Quái: phóng to, có giường, bàn, hộp to để đi quanh
  const SUITE = p => {
    p.slab(0, 7.6, 23, 13.6, '#cdb4ff', .13); for (const [x, z, w, d] of [[0, 1, 23, .2]]) p.box(x, .1, z, w, 4.2, d, '#e6dcff'); for (let i = 0; i < 12; i++) p.box(-10.6 + i * 1.93, .1, 1.12, .5, 4.2, .04, '#d8ccff'); p.box(0, 4.3, 1, 23.3, .25, .5, '#fffaf0'); for (const s of [-1, 1]) p.box(s * 11.5, .1, 4, .2, 1, 6, '#e6dcff');
    p.box(0, 1.6, 1.15, 2.8, 2, .1, '#ffffff'); p.box(0, 1.75, 1.2, 2.5, 1.7, .08, '#33357e'); p.ball(.4, 2.75, 1.27, .45, '#ffe27a', { seg: 12, sz: .15, flat: 1 }); for (const [x, y] of [[-.8, 3.1], [-.5, 2.2], [.9, 2.1]]) p.ball(x, y, 1.27, .08, '#ffffff', { seg: 5, flat: 1 });
    for (let i = 0; i < 14; i++) p.cone(-9.8 + i * 1.5, 3.85 - (i % 2) * .15, 1.3, .3, .6, ['#ff7aa2', '#ffd23f', '#5fc9f3', '#8fe07a'][i % 4], { rx: PI, seg: 3 }); p.disc(0, 9, 3.4, '#ffc6dd', .16); p.disc(0, 9, 2.8, '#ffe3ef', .18);
  };
  const BIG = {   // [vẽ quanh (cx, cz); chỗ: { tên: [ô đứng x, z, chỗ đồ x, y, z] }]
    bed: [p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * 2.3, 0, e * 1.2, .35, 2.7, .35, wood2); p.box(2.4, 0, 0, .3, 4.2, 2.9, wood2); p.box(-2.4, 2.2, 0, .3, .9, 2.9, wood2); p.box(0, 2.3, 0, 4.8, .3, 2.8, '#c98a5a'); p.soft(0, 2.55, 0, 4.7, .45, 2.7, '#ffffff', { b: .15 }); p.soft(-.6, 2.65, 0, 3.4, .5, 2.8, '#7ec8ff', { b: .15 }); p.soft(1.65, 2.95, 0, .9, .35, 1.8, '#ffd9ea', { b: .15 }); steps(p, -3.4, 2.4); }, { on: [-4.1, .9, -.8, 3.1, .2], under: [0, .3, 0, .1, -.1] }],
    table: [p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * 2, 0, e * 1, .35, 2.4, .35, wood2); p.soft(0, 2.35, 0, 5, .35, 2.8, '#f0a35e', { b: .12 }); steps(p, -3.4, 2.1); }, { on: [-4.1, .9, 0, 2.72, .2], under: [0, .3, 0, .1, -.1] }],
    stilt: [p => { for (const s of [-1, 1]) for (const e of [-1, 1]) p.box(s * 2.1, 0, e * 1, .35, 2.5, .35, wood2); p.at(0, 2.45, 0, 0, crate(4.8, 2, 2.6)); steps(p, -3.5, 4); }, { on: [-4.4, .9, 0, 4.5, 0], in: [0, 4.2, 0, 2.62, .3], under: [0, .3, 0, .1, -.1] }],
    box: [p => crate(3.4, 1.9, 2)(p), { on: [-3, .3, 0, 1.92, 0], in: [0, 2.9, 0, .15, .3] }],
    boxL3: [p => crate(3.2, 1.35, 1.8)(p), { on: [-3.1, .4, 0, 1.37, 0], in: [0, 2.5, 0, .15, .3], next: [3, .6, 2.7, .15, -.6], behind: [0, -3.4, 0, .15, -2.8] }],
  };
  const crate = (w, h, d) => p => { const c = '#e2ab68', k = '#a9743c'; p.box(0, 0, 0, w, .15, d, c); p.box(0, h - .15, 0, w, .15, d, c); p.box(0, 0, -d / 2, w, h, .12, k); for (const s of [-1, 1]) p.box(s * w / 2, 0, 0, .15, h, d, c); for (const s of [-1, 1]) p.box(s * (w / 2 - .12), 0, d / 2, .24, h, .1, '#fff3cf'); p.box(0, h - .22, d / 2, w, .22, .1, '#fff3cf'); p.box(0, 0, d / 2, w, .16, .1, '#fff3cf'); };
  const steps = (p, x, h) => { const n = Math.round(h / .45); for (const s of [-1, 1]) p.box(x + .35, 0, s * .55, .14, h + .3, .14, '#ff8a5c', { rz: -.22 }); for (let i = 1; i <= n; i++) p.box(x + .33 + i * h / n * .22 - .1, i * h / n - .1, 0, .3, .12, 1.1, '#ffd23f'); };
  const ZC = ['#ff7aa2', '#4aa8ff', '#ffb52e', '#58c25a', '#b07bff', '#16c5bd'];

  // ================= TRUYỆN
  async function steps_(m, lv) {
    const B = C.blocks.home, bx = B.x, bz = B.z, K = C.blocks.park, H = C.player, L1 = lv === 1, L2 = lv === 2, L3 = lv === 3, rooms = L1 ? R.slice(0, 3) : R;
    const at = (x, z) => ({ x: bx + x, z: bz + z }), hush = p => { p.catch(() => {}); return p; }, un = () => { while (H.frozen) C.freeze(false); }, lock = () => { if (!H.frozen) C.freeze(true); };
    // một nhóm vật cùng lên, xuống, phóng to, thu nhỏ quanh tâm (cx, cz)
    const group = (cx, cz) => { const L = []; return { L, add(b, x, y, z, o = {}) { const r = m.prop(b, x, y, z, { shadow: false, ...o }); r._s = o.s || 1; L.push(r); return r; }, set(s, y = 0, nx = cx, nz = cz) { for (const r of L) { r.g.position.set(nx + (r.x - cx) * s, .14 + (r.y0 - .14) * s + y, nz + (r.z - cz) * s); r.g.scale.setScalar(Math.max(.001, r._s * s)); } }, show(v) { L.forEach(r => { r.g.visible = v; }); }, remove() { L.splice(0).forEach(r => r.remove()); } }; };
    const hop = (r, h = .8, ms = 500) => hush(m.tween(ms, u => { r.g.position.y = r.y0 + sin(u * PI) * h; }));

    const sanH = at(0, 8), giu = () => { if (!C.san) C.san = sanH; }; C.W.ticks.add(giu); m.clean(() => { C.W.ticks.delete(giu); if (C.san === sanH) C.san = null; });      // người dạo phố nhường sân suốt ba hồi đầu
    // ---------- khách sạn mọc lên trên gò cỏ
    const Hx = group(bx, bz + 7.4); let mess = []; if (L3) mess = G.shuffle(['toilet', one(['cooker', 'fridge']), 'sofa']).slice(0, 2);
    Hx.add(shell, bx, 0, bz); const hs = Hx.add(hotel(rooms, mess), bx, 0, bz), dau = Hx.add(head(0), bx, 0, bz + 17.2), dau1 = Hx.add(head(1), bx, 0, bz + 17.2); dau1.g.visible = false; void hs;
    const camH = { x: bx, z: bz + (L1 ? 5.4 : 7), y: 1.4, yaw: 0, dist: L1 ? 20 : 23.5, pitch: .64 }, wrongAt = {}, spotOf = (r, k = 0) => [bx + RX(r) + (r === 'garden' ? -1 : 2.3) - k * 1.5, .1, bz + POS[r][1] + (r === 'garden' ? -.2 : 1.2)];
    if (L3) { const pool = { toilet: ['garden', 'living room'], sofa: ['garden', 'bathroom'], cooker: ['bedroom', 'garden'], fridge: ['bedroom', 'living room'] }; for (const o of mess) { const r = one(pool[o].filter(r => !Object.values(wrongAt).some(w => w.r === r))); const [x, y, z] = spotOf(r); wrongAt[o] = { r, p: Hx.add(ART[o], r === 'bedroom' ? x - .3 : x, y, z) }; } }
    await m.go(at(0, 13), { say: T.toi, icon: '🏨' });
    const hall = async () => { await m.stage({ at: { x: bx, z: bz + 8 }, shot: camH }, { n: 5 }); await m.walk(bx, bz + (L1 ? 10.6 : 12.4)); };
    const mat = r => ({ at: at(RX(r), STZ(r)), pad: false, build: p => { p.disc(0, 0, 1.15, '#ffffff', .17); p.disc(0, 0, .95, '#ffd97a', .19); } });
    const roomQ = async doing => {
      const r = one(rooms), q = doing ? act(r) : whereR(r); await hall();
      await m.choose({ key: (doing ? 'viec-' : 'phong-') + r.replace(' ', '-'), label: doing ? `${ROOM[r][1]} (${r})` : `Nghe: Where is the ${r}?`, skill: 'en.nhacua', options: rooms.map(x => ({ x, ok: x === r, ...mat(x) })), ask: () => m.say([doing ? T.act : T.walk, q]),
        explain: async o => { await m.say([P0.chose, thisR(o.x), viR(o.x)]); await m.say(doing ? [act(o.x), q] : q); }, brief: () => m.say([q, viR(r)]), after: () => m.say(thisR(r), QUAI) }); return r;
    };
    // chuyển đồ: đội trên đầu, đi vào phòng
    const moveQ = async W => {
      await hall(); await m.sort({ key: 'chuyen-' + W.map(w => `${w.n > 1 ? 2 : ''}${w.o}-${w.r.replace(' ', '')}`).join('-'), label: W.map(w => isIn(w).slice(4)).join(' '), skill: 'en.nhacua', bins: rooms.map(r => ({ id: r, ...mat(r) })), items: W.map(w => ({ ...w, bin: w.r, build: w.n > 1 ? p => { for (const s of [-1, 1]) p.at(s * .7, 0, 0, 0, ART[w.o]); } : ART[w.o] })),
        ask: again => (again ? null : m.say(P0.move)), show: w => m.say(isIn(w)), explain: async (w, b) => { await m.say([P0.put, thisR(b.id)]); await m.say([P0.again, isIn(w), viR(w.r)]); }, brief: w => m.say([isIn(w), viR(w.r)]),
        placed: async w => { m.carry(null); for (const k of range(w.n || 1)) { const [x, y, z] = spotOf(w.r, k), t = Hx.add(ART[w.o], H.x, 2.4, H.z); hush(t.move(x, y, z, 650, 1)); } await m.nap(800); } });
    };
    // mức 3: món ở nhầm phòng, bé tự nghĩ phòng đúng
    const tidyQ = async () => {
      await hall(); const first = wrongAt[mess[0]]; let k = 0; void first;
      await m.sort({ key: 'don-' + mess.join('-'), label: `Dọn đồ nhầm phòng: ${mess.join(', ')}`, skill: 'en.nhacua', keep: true, bins: rooms.map(r => ({ id: r, ...mat(r) })), items: mess.map(o => ({ o, bin: HOME[o], build: ART[o] })),
        ask: again => (again ? null : m.say(P0.messy)), show: async w => { const a = wrongAt[w.o]; if (a.p) { hush(hop(a.p, 1.2)); } await m.say(isIn({ o: w.o, r: a.r })); if (a.p) { Hx.L.splice(Hx.L.indexOf(a.p), 1); a.p.remove(); a.p = null; } },
        explain: async (w, b) => { await m.say([thisR(b.id), P0.still, viT(w.o)]); await m.say([thisR(w.bin), viR(w.bin)]); }, brief: w => m.say([viT(w.o), viR(w.bin)]),
        placed: async w => { m.carry(null); const t = Hx.add(ART[w.o], H.x, 2.4, H.z); hush(t.move(bx + RX(w.bin) + FIX[w.o][0], .1, bz + zOf[w.o] + FIX[w.o][1], 650, 1)); k++; await m.say(isIn({ o: w.o, r: w.bin })); } });
    };

    // HỒI 1: các phòng
    if (L1) { const r = await roomQ(false), [a, b] = some(MOVE, 2), [x, y] = G.shuffle(rooms.filter(q => q !== r)); await moveQ([{ o: a, r: x }, { o: b, r: y }]); }
    if (L2) { const rs = some(R, 3), d = one(['chair', 'lamp']), [a, b] = some(MOVE.filter(o => o !== d), 2); await moveQ([{ o: a, r: rs[0] }, { o: b, r: rs[1] }, { o: d, n: 2, r: rs[2] }]); }
    if (L3) { await tidyQ(); await roomQ(true); }

    // ---------- khách tới, vào phòng của Quái
    const fur = FUR[0]; let on = [], qp = [bx + 8.6, bz + 5], qk = null; const S = group(bx, bz + 7.4);
    const quai = (o = {}) => { if (qk) qk.remove(); qk = m.prop(monster(fur, on, o), qp[0], qp[2] || .05, qp[1], { s: 1.2, sr: .9, ry: o.ry || 0 }); return qk; };
    lock(); m.shot(camH); quai(); qk.x = qp[0]; const w0 = m.say(T.khach); hush(w0); await Promise.all([qk.move(bx - 2.6, .05, bz + 11.4, 900, 1.2), m.walk(bx, bz + 12.8)]); await w0;
    S.add(SUITE, bx, 0, bz);
    // giường, bàn hay hộp nào tuỳ câu
    let want, tray, set; if (L1) { want = [one(ONE)]; tray = [want[0].o]; set = [['stilt', 0, 3.6, 'box']]; }
    if (L2) { want = [one(TWO)]; const f = want[0].at.split(' ')[1]; tray = [want[0].o, ...others(want[0].o)]; set = [[f === 'table' ? 'table' : 'bed', -4.6, 4.2, f === 'table' ? 'table' : 'bed'], ['box', 6, 4.6, 'box']]; }
    if (L3) { want = one(PAIR); const col = want.map(w => w.o).find(o => parse(o).c); tray = [...want.map(w => w.o), others(col)[0]]; set = [['bed', -4.6, 4.2, 'bed'], ['boxL3', 5.4, 6.7, 'box']]; }
    for (const [k, x, z] of set) S.add(BIG[k][0], bx + x, .05, bz + z);
    await m.tween(420, u => { Hx.set(1 - u); S.set(u); }); Hx.show(false); S.set(1); G.sfx('pop'); qp = [bx + (L1 ? 7 : -9.6), bz + (L1 ? 6 : 9.4)]; hush(qk.move(qp[0], .05, qp[1], 700, .6));

    // HỒI 2: cất đồ chơi trên, dưới, trong, bên cạnh, phía sau
    {
      const text = EN(L3 ? pairS(want) : put(want[0])), Z = {}, Y = {}, all = []; let hand = null;
      set.forEach(([k, x, z, f]) => Object.entries(BIG[k][1]).forEach(([p, [px, pz, tx, ty, tz]]) => { const i = Object.keys(Z).length; Z[p + ' ' + f] = { k: p + ' ' + f, px: x + px, pz: z + pz, t: [bx + x + tx, .05 + ty, bz + z + tz], c: ZC[i], o: null }; }));
      const drop = async (o, z, ms = 480) => { m.carry(null); hand = null; if (z.o) back(z.o); z.o = o; z.s.g.visible = false; const y = Y[o]; if (y.p) y.p.g.visible = false; if (y.q) y.q.remove(); y.q = m.prop(toy(o), H.x, 2.5, H.z, { shadow: false, s: 1.15 }); y.z = z; await y.q.move(...z.t, ms, 1); };
      const back = o => { const y = Y[o]; if (y.z) { y.z.o = null; y.z.s.g.visible = true; y.z = null; } if (y.q) { y.q.remove(); y.q = null; } if (y.p) y.p.g.visible = true; }, take = o => { if (hand) back(hand); const y = Y[o]; back(o); if (y.p) y.p.g.visible = false; hand = o; m.carry({ build: toy(o) }); };
      const reset = () => { m.carry(null); hand = null; tray.forEach(back); if (L1) take(tray[0]); };
      const n0 = o => EN('the ' + o), kind = (g, w) => parse(g).n === parse(w).n;
      await m.make({ key: (L3 ? 'hai-' : 'dat-') + want.map(w => (w.o + ' ' + w.at).replace(/ /g, '-')).join('-'), label: L3 ? pairS(want) : put(want[0]), skill: 'en.vitri', shot: { x: 0, z: -.9, y: 1.7, dist: 23, pitch: .56 }, okAt: [9.4, 4.4],
        build: api => {
          for (const z of Object.values(Z)) { z.s = m.prop(p => star(p, 0, .75, 0, .55, z.c), ...z.t, { shadow: false }); all.push(z.s); const low = z.s.g; const tk = t => { low.rotation.y = sin(t * 2) * .5; }; C.W.ticks.add(tk); m.clean(() => C.W.ticks.delete(tk)); z.tk = tk;
            const s = api.pad(z.px, z.pz - 8, '', async () => { if (hand) { const o = hand; await drop(o, z); if (L1) await m.say(EN(wh(z.k))); } else if (z.o) take(z.o); }, { color: z.c, r: 1.35 }); s.pad.g.scale.setScalar(.75); }
          const xs = L1 ? [] : (L3 ? [-5.4, -2.4, .6] : [-4, 0, 4]); tray.forEach(o => { Y[o] = {}; }); G.shuffle(tray).forEach((o, i) => { if (L1) return; const X = xs[i] - .6; Y[o].p = m.prop(toy(o), bx + X, .1, bz + 10.2, { s: 1.15 }); all.push(Y[o].p); const s = api.pad(X, 2.2, '', async () => { if (Y[o].z) { if (hand !== o) take(o); } else if (hand === o) reset1(); else take(o); }, { pad: false, r: 1.25 }); void s; });
          reset();
        },
        check: () => { const L = tray.filter(o => Y[o].z), bad = L.find(o => !want.some(w => w.o === o)); if (bad) return { t: 'item', o: bad }; const off = L.find(o => Y[o].z.k !== want.find(w => w.o === o).at); if (off) return { t: 'at', o: off, k: Y[off].z.k }; const w = want.find(w => !Y[w.o].z); return w ? { t: 'miss', w } : true; },
        reset, solve: async fast => { reset(); for (const w of want) { if (!fast) { take(w.o); await m.nap(500); } await drop(w.o, Z[w.at], fast ? 60 : 800); if (!fast) await m.say(EN(is(w))); } },
        wrong: () => { reset(); const x = tray.find(o => !want.some(w => w.o === o)), w = want[0]; if (x && Math.random() < .5) hush(drop(x, Z[w.at], 60)); else hush(drop(w.o, Z[one(Object.keys(Z).filter(k => k !== w.at))], 60)); },
        ask: again => m.say(again ? text : [P0.toy, T.sao, text]),
        explain: async r => {
          if (r.t === 'miss') await m.say([P0.miss, n0(r.w.o)]);
          else if (r.t === 'item') { const w = want.find(w => kind(w.o, r.o)) || want[0], g = kind(r.o, w.o); await m.say([P0.chose, n0(r.o), P0.need, n0(w.o), mean(g ? 'màu ' + COL[parse(w.o).c][1] : VN[parse(w.o).n])]); }
          else { const w = want.find(w => w.o === r.o), f = r.k.split(' ')[0] === w.at.split(' ')[0]; await m.say([P0.chose, EN(wh(r.k)), P0.need, EN(wh(w.at)), f ? P0.furn : mean(whVn(w.at))]); } await m.say(text);
        }, brief: () => m.say([text, T.sao]), after: async () => { hop(qk); await m.say(EN(is(want[want.length - 1])), QUAI); } });
      function reset1() { const o = hand; hand = null; m.carry(null); back(o); }
      m.carry(null); for (const z of Object.values(Z)) { C.W.ticks.delete(z.tk); z.s.g.visible = false; } tray.forEach(o => { const y = Y[o]; if (y.q) S.L.push(Object.assign(y.q, { _s: 1.15 })); if (y.p && !y.q) y.p.g.visible = false; });
    }

    // ---------- sàn nhà biết ngáy
    m.shot({ x: bx, z: bz + 7, y: 1.7, yaw: 0, dist: 22, pitch: .56 });
    const zz = m.label('<div class="CT-c item bare" style="font-size:80px">💤</div>', { x: bx, y: 1.7, z: bz + 8.6 }, { far: 300, ref: 22 }), base = S.L.map(r => r.g.position.y), rung = t => { const u = sin(t * 3.2); S.L.forEach((r, i) => { r.g.position.y = base[i] + u * .16; r.g.rotation.z = Math.sin(t * 3.2 + 1) * .012; }); }; C.W.ticks.add(rung); m.clean(() => C.W.ticks.delete(rung));
    await m.go(at(0, 9.4), { say: T.ngay, icon: '👂', r: 1.8 }); C.freeze(true); C.jump(); G.sfx('pop'); hop(qk, 1.6, 700); await m.nap(900); C.W.ticks.delete(rung); zz.remove(); S.L.forEach((r, i) => { r.g.position.y = base[i]; r.g.rotation.z = 0; });

    // HỒI 3: mặc đồ cho khách
    {
      while (S.L.length > 1) S.L.pop().remove(); qp = [bx, bz + 3.4, .8]; hush(qk.move(qp[0], .8, qp[1], 600, .8));
      let W, closet, ask; const col = (...no) => one(CK.filter(c => !no.includes(c)));
      if (L1) { const t = [col(), one(ITEMS)]; W = [t]; closet = [t, [col(t[0]), t[1]], [t[0], one(ITEMS.filter(i => !clash(i, t[1])))]]; ask = [P0.dress, dress(t)]; }
      if (L2) { const a = [col(), one(ITEMS)], b = [col(a[0]), one(ITEMS.filter(i => !clash(i, a[1])))]; W = [a, b]; closet = [a, b, [col(a[0]), a[1]], [col(b[0]), b[1]], ...some(ITEMS.filter(i => i !== a[1] && i !== b[1]), 2).map(i => [col(), i])]; ask = [P0.two, dress(a), dress(b)]; }
      if (L3) { const p = one(DUOW), [a, b] = p, z = col(a[0], b[0]); W = p; closet = [a, b, [b[0], a[1]], [a[0], b[1]], [z, a[1]], [z, b[1]]]; ask = [P0.dress, dress2(p)]; }
      const pos = L1 ? [[-7.8, -2.6], [-3.8, .6], [4.4, .2]] : [[-8.8, -3.8], [-6.2, .3], [-2.2, 1.1], [2.2, 1.1], [6.2, .3], [8.8, -3.8]], cl = [], extra = [];
      const show = jump => { quai({ face: on.length ? 'yum' : 'smile' }); qk.x = qp[0]; cl.forEach(c => { c.p.g.visible = !on.some(x => same(x, c.x)); }); if (jump) hop(qk, .7, 420); }, wearIt = x => { on = [...on.filter(y => !share(y[1], x[1])), x]; show(true); };
      const tell = async (t, x) => { if (!x || x[1] !== t[1]) await m.say([EN(t[1]), mi(t[1])]); if (!x || x[0] !== t[0]) await m.say([EN(t[0]), mc(t[0])]); };
      const say2 = L3 ? dress2(W) : null;
      await m.make({ key: 'mac-' + W.map(x => x.join('-')).join('-'), label: 'Mặc đồ: ' + W.map(x => x.join(' ')).join(' + '), skill: 'en.quanao', shot: { x: 0, z: -.9, y: 1.7, dist: 22.5, pitch: .52 }, okAt: [9.6, 4.4],
        build: api => { extra.push(m.prop(p => { p.cyl(0, 0, 0, 1.9, .8, '#ff9fc4', { seg: 22 }); p.cyl(0, .72, 0, 1.65, .14, '#fff1f7', { seg: 22 }); for (let i = 0; i < 9; i++) p.ball(sin(i * .35 - 1.4) * 1.9, .4, cos(i * .35 - 1.4) * 1.9, .14, '#ffd23f', { seg: 6 }); }, qp[0], .05, qp[1], { shadow: false })); G.shuffle(closet).forEach((x, i) => { const [a, b] = pos[i]; extra.push(m.prop(rack, bx + a, .25, bz + 8 + b, { shadow: false })); const c = { x, p: m.prop(cloth(x), bx + a, .25, bz + 8 + b, { shadow: false }) }; cl.push(c); api.pad(a, b, '', async () => { if (on.some(y => same(x, y))) { on = on.filter(y => !same(x, y)); show(true); } else wearIt(x); await m.nap(250); }, { color: '#fff3d6' }); }); on = []; show(); },
        check: () => { for (const t of W) if (!on.some(x => same(x, t))) return { t, x: on.find(y => y[1] === t[1]) || on.find(y => !W.some(z => same(y, z))) }; const x = on.find(y => !W.some(t => same(y, t))); return x ? { x } : true; },
        reset: () => { on = []; show(); }, wrong: () => { on = []; wearIt(closet.find(x => !W.some(t => same(t, x)))); }, solve: async fast => { on = []; for (const t of W) { if (!fast) await m.say(dress(t)); wearIt(t); if (!fast) await m.nap(500); } },
        ask: again => m.say(again ? ask.slice(1) : ask),
        explain: async r => { if (r.x) await m.say([P0.chose, EN(r.x[0]), EN(r.x[1])]); if (r.t) { if (!r.x) await m.say(P0.missW); await tell(r.t, r.x); await m.say(say2 || dress(r.t)); } else await m.say(P0.extraW); }, brief: r => (r.t ? tell(r.t, r.x) : m.say(P0.extraW)),
        after: async () => { if (L3) await m.say(wear2(W)); const s = m.say(EN("Let's dance!"), QUAI); hush(s); await m.tween(1500, u => { qk.g.position.y = qk.y0 + Math.abs(sin(u * PI * 4)) * .8; qk.g.rotation.y = u * PI * 4; }); qk.g.rotation.y = 0; await s; } });
      [...extra, ...cl.map(c => c.p)].forEach(x => x.remove());
    }

    // ---------- BẤT NGỜ: khách sạn đứng dậy!
    lock(); Hx.show(true); dau1.g.visible = false; await m.tween(420, u => { S.set(1 - u); Hx.set(u); }); S.remove(); Hx.set(1); un(); qp = [bx + 14, bz + 16.6]; const cam2 = { x: bx, z: bz + 12, y: 2.6, yaw: -.7, dist: 24.5, pitch: .46 }; m.shot(cam2);
    hush(qk.move(qp[0], .05, qp[1], 1500, .8)); await m.go(at(11, 15), { say: T.ra, icon: '🧺', r: 3 }); C.freeze(true); hush(m.walk(bx + 11.6, bz + 16).then(() => { H.yaw = -2.2; })); C.pal.spot = at(12.8, 15.4);
    m.shot({ x: bx + 1.6, z: bz + 10.4, y: 3.6, yaw: -.72, dist: 25.5, pitch: .36 }); G.sfx('pop'); await m.tween(700, u => Hx.set(1, Math.abs(sin(u * PI * 3)) * .4));
    const w1 = m.say(T.rung); hush(w1); const hd = u => { for (const d of [dau, dau1]) { d.g.position.y += u * 1.3; d.g.position.z += u * 1.2; } }; await m.tween(2200, u => { Hx.set(1, RISE * u); hd(u); }); G.sfx('star'); dau.g.visible = false; dau1.g.visible = true; await w1; hop(qk, 1.4);
    const w2 = m.say(T.oap, RUA); hush(w2); await m.tween(1500, u => { Hx.set(1, RISE + sin(u * PI * 4) * .25); hd(1); dau1.g.rotation.z = sin(u * PI * 4) * .16; }); dau1.g.rotation.z = 0; await w2;
    const w3 = m.say(T.nho, RUA); hush(w3); await m.nap(500); m.shot({ x: bx + 3, z: bz + 15.6, y: 1.8, yaw: -.8, dist: 15, pitch: .38 }); await m.tween(1500, u => { const s = 1 - u * .8; Hx.set(s, RISE * s, bx, bz + 7.4 + u * 6.6); hd(s); }); await w3; Hx.remove(); G.sfx('win');
    un(); C.W.ticks.delete(giu); C.san = null; C.pal.spot = null; hush(m.nap(600).then(() => m.shot(null))); await m.ride('ruanha', { at: at(0, 14), say: T.len }); qk.remove();
    const rua = H.car, seat = m.prop(monster(fur, on), bx, 1.9, bz, { s: .55, shadow: false }), sit = () => { const c = Math.cos(H.yaw), s = Math.sin(H.yaw); seat.g.position.set(rua.x - s * .75, 1.72, rua.z - c * .75); seat.g.rotation.y = rua.g.rotation.y; void s; }; C.W.ticks.add(sit); m.clean(() => C.W.ticks.delete(sit));
    await m.go({ x: K.x + 2, z: K.z + 20 }, { say: T.park, icon: '🧺', r: 5.5 }); m.unride(); C.W.ticks.delete(sit); seat.remove();

    let tidyUp = () => {};
    // ================= HỒI 4: dã ngoại trong công viên
    const kat = (x, z) => ({ x: K.x + x, z: K.z + z }), rug = m.prop(p => { for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) p.slab((i - 3.5) * 1.3, (j - 1) * 1.3, 1.3, 1.3, (i + j) % 2 ? '#ffffff' : '#ff7a7a', .1); }, K.x - .5, 0, K.z + 1.2, { shadow: false }); void rug;
    if (rua) { Object.assign(rua, { x: K.x + 9.8, z: K.z + 1.6, yaw: -.45 }); rua.g.position.set(rua.x, .14, rua.z); rua.g.rotation.y = rua.yaw; }
    const seats = [[-4.9, 1], [-3, .4], [2.4, .4], [4.4, 1]], guests = []; const sitDown = (w, f, x, z) => { const [a, b] = seats[guests.length]; const g = m.prop(monster(f, w, { k: guests.length, face: 'yum' }), x, .05, z, { sr: .8 }); guests.push(g); return g.move(K.x + a, .05, K.z + b, 800, 1.5); };
    hush(sitDown(on, fur, K.x + 6, K.z + 6)); const bk = m.prop(basket, K.x - .4, 0, K.z + 1.2, { s: .8 }); m.at = 'park'; await m.go('park', { icon: '🧺' });
    const tell = async (t, x) => { if (x[1] !== t[1]) await m.say([EN(t[1]), mi(t[1])]); if (x[0] !== t[0]) await m.say([EN(t[0]), mc(t[0])]); };

    // xếp giỏ một món
    const countQ = async (n, f) => { bk.g.visible = false; await m.count({ key: `xep-${n}${f}`, label: `Xếp giỏ: ${NUM[n]} ${nq(n, f)}`, skill: 'en.doan', n, spread: Math.min(8, n + 3), item: { icon: FOOD[f][3], build: p => p.at(0, .1, 0, 0, EAT[f], 1.15) }, ask: async again => { if (!again) await m.say(P0.pack); await m.say(order1(n, f), QUAI); },
      explain: g => m.say([P0.inb, EN(NUM[g]), P0.needF, EN(NUM[n]), isN(n)]), brief: () => m.say([order1(n, f), isN(n)]), after: async () => { bk.g.visible = true; for (const i of range(n)) hush(m.prop(EAT[f], H.x, 2.6, H.z, { shadow: false, s: .7 }).move(K.x - .4 + cos(i * 1.4) * .55, .8, K.z + 1.2 + sin(i * 1.4) * .5, 500 + i * 120, 1.4)); hop(guests[0]); await m.say(YUM, QUAI); } }); };      // cất giỏ nhỏ lúc bé đếm, kẻo món nằm trước giỏ trông như đã bỏ vào

    if (L1) await countQ(one([2, 3]), one(CNT));

    if (L2) {
      const c = some(CK, 2), i = some(WEARS.filter(x => x !== 'socks'), 2), t = [c[0], i[0]], F2 = one([FUR[1], FUR[5]]);      // lông hồng hoặc nâu nhạt, để đồ xanh lá, xanh dương nổi rõ
      await m.choose({ key: 'ta-' + t.join('-'), label: `Tìm bạn: wearing ${t.join(' ')}`, skill: 'en.quanao', options: [t, [c[1], i[0]], [c[0], i[1]]].map((x, k) => ({ x, ok: !k, build: p => p.at(0, .15, -1.5, 0, monster(F2, [x], { k })) })), ask: again => m.say(again ? wear(t) : [P0.find, wear(t)]),
        explain: async o => { await m.say([P0.here, wear(o.x)]); await tell(t, o.x); await m.say(wear(t)); }, brief: o => tell(t, o.x), after: async () => { hush(sitDown([t], F2, H.x, H.z)); await m.nap(700); } });
      await countQ(one([4, 5, 6]), one(CNT));
      guests[0].g.visible = false; const fs = some(ALLF, 4), yes = fs.slice(0, 2);
      await m.sort({ key: 'chia', label: "Phân loại: I like, I don't like", skill: 'en.doan', gap: 9, bins: [{ id: 1, html: '😋', y: 4.3, build: p => p.at(0, .15, -1.7, 0, monster(fur, on, { face: 'yum' })) }, { id: 0, html: '🧺', y: 2.7, build: p => p.at(0, .15, -2, 0, basket, .9) }], items: fs.map(f => ({ f, bin: yes.includes(f) ? 1 : 0, build: p => EAT[f](p) })),
        ask: again => (again ? null : m.say(T.feed)), show: it => m.say((it.bin ? like : nope)(it.f), QUAI), explain: it => m.say([(it.bin ? like : nope)(it.f), it.bin ? P0.yes1 : P0.no1]), placed: it => m.say(EN(it.bin ? 'Yum!' : 'No, thank you.'), QUAI) }); guests[0].g.visible = true;
    }

    if (L3) {
      const i = one(['hat', 'scarf', 'T-shirt', 'trousers']), pool = WEARS.filter(x => x !== i && x !== 'socks' && x !== 'jacket'), spots = G.shuffle([[-8.4, 6], [-5, 9.4], [-3.2, 5.6], [3.2, 5.6], [5, 9.4], [8.4, 6]]).map(([x, z]) => kat(x, z));
      const list = range(6).map(k => { const own = some(pool, k < 3 ? 2 : 1).map(x => [one(CK), x]); return { ok: k < 3, w: k < 3 ? own : [[one(CK), i], ...own], fur: FUR[k % 3 + 1], k }; });
      await m.collect({ key: 'khong-' + i, label: `Tìm hết bạn: not wearing ${i}`, skill: 'en.quanao', spots, items: list.map(o => ({ ...o, build: monster(o.fur, o.w, { k: o.k }) })), shot: { x: K.x, z: K.z + 6.6, y: 1.6, yaw: 0, dist: 21, pitch: .55 }, ask: again => m.say(again ? not(i) : [P0.every, not(i)]),
        explain: o => m.say([P0.here, wear(o.w[0]), P0.no, not(i)]), brief: () => m.say([P0.no, not(i)]), found: async o => { hush(sitDown(o.w, o.fur, H.x, H.z)); await m.nap(500); } });
      // câu cuối: một trong hai việc khó nhất, mỗi lần chơi một khác
      if (one([true, false])) {      // thích món này nhưng không thích món kia: bưng đúng đĩa
        const [a, b] = one(BUT), [y, z] = some(ALLF.filter(x => x !== a && x !== b), 2), dish = L => p => p.at(0, .15, -2, 0, q => { q.cyl(0, 0, 0, .6, .5, wood2, { seg: 12 }); q.cyl(0, .47, 0, 2.25, .16, wood, { seg: 24 }); q.cyl(0, .61, 0, 2.05, .1, '#ffffff', { seg: 24 }); L.forEach((f, i) => q.at(i ? 1 : -1, .7, 0, 0, EAT[f], 1.4)); });
        bk.g.visible = false; await m.choose({ key: `dia-${a}-${b}`, shot: { x: K.x, z: K.z + 6.6, y: 1.6, dist: 17.5, pitch: .68 }, label: `Nghe: I like ${many(a)} but I don't like ${many(b)}`, skill: 'en.doan', options: [[a, y], [a, b], [z, y]].map((L, k) => ({ L, ok: !k, build: dish(G.shuffle([...L])) })), ask: async again => { hop(guests[0]); if (!again) await m.say(P0.lunch); await m.say(but(a, b), QUAI); },
          explain: async d => { await m.say(d.L.includes(b) ? [P0.bad, nope(b)] : [P0.missL, like(a)]); await m.say(P0.both); await m.say(but(a, b), QUAI); }, brief: () => m.say([like(a), nope(b)], QUAI), after: async () => { bk.g.visible = true; [a, y].forEach((f, i) => hush(m.prop(EAT[f], H.x, 2.6, H.z, { shadow: false, s: .7 }).move(K.x - .4 + (i ? .5 : -.5), .8, K.z + 1.2, 600 + i * 150, 1.4))); guests.forEach((g, i) => hush(m.nap(i * 120).then(() => hop(g)))); await m.say(YUM, QUAI); } });
      } else {      // xếp giỏ hai món một câu
      const o = one(DUO), need = { [o[1]]: o[0], [o[3]]: o[2] }, menu = G.shuffle([o[1], o[3], ...some(CNT.filter(f => f !== o[1] && f !== o[3]), 2)]); let got = [], ps = [], shelf = []; const big = m.prop(basket, K.x, 0, K.z + 5, { s: 1.75, sr: 2 }), n = f => got.filter(x => x === f).length; bk.g.visible = false;
      const spot = i => [K.x + ((i % 4) - 1.5) * 1.02, 1.9, K.z + 5 + (i < 4 ? -.55 : .65)], add = f => { if (got.length >= 8) return; const k = got.length; got.push(f); const t = m.prop(EAT[f], H.x, 2.4, H.z, { shadow: false, s: .82 }); ps.push(t); hush(t.move(...spot(k), 420, 1.3)); }, clear = () => { got = [];  ps.splice(0).forEach(p => p.remove()); };
      await m.make({ key: `xep-${o[0]}${o[1]}-${o[2]}${o[3]}`, label: `Xếp giỏ: ${NUM[o[0]]} ${nq(o[0], o[1])} and ${NUM[o[2]]} ${nq(o[2], o[3])}`, skill: 'en.doan', shot: { x: 0, z: -1, y: 1.6, dist: 21, pitch: .58 }, okAt: [9.2, 4],
        build: api => { menu.forEach((f, i) => { const [x, z] = [[-8, -3.4], [-5.4, 1.4], [5.4, 1.4], [8, -3.4]][i]; api.pad(x, z, '', async () => { add(f); await m.nap(200); }, { color: '#fffaf0', build: p => p.at(0, .15, 0, 0, EAT[f], 1.5) }); }); api.pad(-9.2, 4, '↩️', async () => { if (ps.length) { got.pop(); ps.pop().remove(); } }, { color: '#ffb98a' }); },
        check: () => { const x = got.find(f => !need[f]); if (x) return { t: 'extra', f: x }; const f = Object.keys(need).find(f => n(f) !== need[f]); return f ? { t: n(f) ? 'num' : 'none', f, have: n(f) } : true; }, reset: clear,
        wrong: () => { clear(); if (Math.random() < .5) add(menu.find(f => !need[f])); else for (const _ of range(need[o[1]] + 1)) add(o[1]); }, solve: async fast => { clear(); for (const f of [o[1], o[3]]) for (const i of range(need[f])) { add(f); if (!fast) await m.say(EN(NUM[i + 1])); } },
        ask: async again => { if (!again) await m.say(P0.pack); await m.say(order2(o), QUAI); }, explain: async r => { if (r.t === 'num') await m.say([P0.inb, EN(NUM[r.have]), EN(nq(r.have, r.f)), P0.needF, EN(NUM[need[r.f]])]); else await m.say([r.t === 'extra' ? P0.extraF : P0.noneF, EN(many(r.f)), isF(r.f)]); await m.say(order2(o), QUAI); }, brief: () => m.say(order2(o), QUAI),
        after: async () => { tidyUp = () => { big.remove(); bk.g.visible = true; ps.forEach((t, i) => { t.g.scale.setScalar(.45); t.g.position.set(K.x - .4 + ((i % 4) - 1.5) * .42, 1, K.z + 1.2 + (i < 4 ? -.25 : .35)); }); }; guests.forEach((g, i) => hush(m.nap(i * 120).then(() => hop(g)))); await m.say(YUM, QUAI); } });
      }
    }

    // ---------- kết: Rùa cũng xin một cái bánh
    lock(); tidyUp(); C.san = kat(0, 8); const rx = K.x + 8, rz = K.z + 1.6; if (rua) rua.g.visible = false; const rb = k => m.prop(p => { p.at(0, 0, -1.6, 0, q => C.cars.ruanha.build(q, () => {}), 1.5); p.at(0, 2.5, 2, 0, head(k), .62); }, rx, 0, rz, { ry: -.55, sr: 3, shadow: k === 1 }), big1 = rb(1), big2 = rb(2); big2.g.visible = false;
    m.shot({ x: K.x + 3.4, z: K.z + 3.4, y: 2, yaw: 0, dist: 14.5, pitch: .3 }); C.pal.spot = kat(-2.6, 7.6); await m.walk(K.x + .4, K.z + 8.2); H.yaw = 2.2; await m.say(order1(1, 'cake'), RUA);
    m.carry({ build: EAT.cake }); big1.g.visible = false; big2.g.visible = true; un(); await m.go(kat(4.2, 6.6), { say: T.cho, icon: '🍰', r: 1.6 }); lock(); H.yaw = 2.6; m.carry(null);
    const ck = m.prop(EAT.cake, H.x, 2.4, H.z, { shadow: false }); H.anim = 'cheer'; await ck.move(rx - 1.6, 1.9, rz + 2.6, 900, 2.6); ck.remove(); big2.g.visible = false; big1.g.visible = true; H.anim = 'idle'; G.sfx('star'); hush(m.tween(1200, u => { big1.g.scale.set(1 + sin(u * PI * 3) * .06, 1 - sin(u * PI * 3) * .06, 1); })); guests.forEach((g, i) => hush(m.nap(i * 150).then(() => hop(g, 1.1)))); await m.say(YUM, RUA);
    const cs = ['#ff7aa2', '#ffd23f', '#5fc9f3', '#8fe07a', '#b07bff']; range(10).forEach(i => { const x = K.x - 5 + i * 1.7, t = m.prop(p => { p.ball(0, 0, 0, .4, cs[i % 5], { seg: 9, sy: 1.2 }); p.cyl(0, -1.3, 0, .02, .9, '#ffffff', { seg: 4 }); }, x, .5, K.z - .6, { shadow: false }); hush(t.move(x + sin(i) * .6, 3.6 + (i % 3) * .9, K.z - .6, 1300 + i * 80)); }); G.sfx('win'); m.play('cheer', 1400).catch(() => {}); await m.nap(1300);
  }

  // ================= mọi câu có thể đọc
  const lines = () => [...new Set([...Object.values(P0), ...Object.values(T), ...R.flatMap(r => [thisR(r), whereR(r), viR(r), act(r)]), ...Object.keys(VI).flatMap(t => [viT(t), ...R.map(r => isIn({ o: t, r }))]), ...MOVE.flatMap(o => R.map(r => isIn({ o, r }))), ...['chair', 'lamp'].flatMap(o => R.map(r => isIn({ o, r, n: 2 }))),
    ...[...ONE, ...TWO].map(w => EN(put(w))), ...[...ONE, ...TWO, ...PAIR.flat()].map(w => EN(is(w))), ...PAIR.map(p => EN(pairS(p))), ...['in box', 'on box', 'under box', 'next box', 'behind box', 'on bed', 'under bed', 'on table', 'under table'].map(k => EN(wh(k))), ...[...TOYS, ...Object.keys(VN)].map(o => EN('the ' + o)), ...Object.keys(PRE).map(k => mean(whVn(k))), ...Object.values(VN).map(mean), ...['red', 'blue', 'yellow'].map(c => mean('màu ' + COL[c][1])),
    ...ITEMS.flatMap(i => [EN(i), mi(i), ...CK.map(c => dress([c, i]))]), ...WEARS.flatMap(i => [not(i), ...CK.map(c => wear([c, i]))]), ...CK.flatMap(c => [EN(c), mc(c)]), ...DUOW.flatMap(p => [dress2(p), wear2(p)]), ...BUT.map(p => but(...p)), EN("Let's dance!"),
    ...ALLF.flatMap(f => [like(f), nope(f), EN(many(f)), isF(f)]), ...CNT.flatMap(f => [EN(FOOD[f][0]), ...[1, 2, 3, 4, 5, 6].map(n => order1(n, f))]), ...DUO.map(order2), ...[1, 2, 3, 4, 5, 6].map(isN), ...NUM.slice(1).map(EN), EN('Yum!'), YUM, EN('No, thank you.')])];

  C.mission({ id: 'g_nhaanh', kid: 'bum', area: 'en', skill: 'en.nhacua', title: 'Khách sạn biết ngáy', icon: '🏨', giver: 'nhome', levels: 3, total: [5, 6, 6], thay: ['q_nhacua', 'q_phong', 'q_macdo', 'q_picnic'], story, end, steps: steps_, lines });
})();


// Nhiệm vụ "Hoạ sĩ bầu trời" (thay trò q_noiso và q_phamau): sao trời rơi xuống sân, mỗi ngôi mang một số.
// Bum ôm cuộn len sáng đi từ sao này sang sao kia theo thứ tự số, sợi len căng ra thành hình khổng lồ. Hình đứng dậy, có mắt có miệng, nhưng chưa có màu:
// bé mang lọ màu cho cá voi bay uống, cá voi trộn trong bụng rồi phun mưa màu tô hình. Ở Nhà Khủng Long, cá voi con lỡ nuốt mất một ngôi sao trong hàng số.
// Mức 1: đếm tới từ một, đoán màu, pha hai màu. Mức 2: nhiều số hơn, bắt đầu từ sáu, tìm màu còn thiếu, xếp nhạt tới đậm. Mức 3: đếm lùi, đếm cách hai, năm lọ màu.
(function () {
  const C = G.CITY, PI = Math.PI, hyp = Math.hypot, N = G.NUM, any = (a, n) => G.shuffle(a).slice(0, n), pick = a => a[Math.floor(Math.random() * a.length)], cap = s => s[0].toUpperCase() + s.slice(1);
  const INK = '#2b2140', GOLD = '#ffd23f', EMPTY = '#dfe3f6';

  // ---------- kho hình, giữ nguyên của trò cũ: khung 100 x 100, đỉnh theo thứ tự nối. eye: chỗ đặt mặt
  const HINH = {
    nha: { t: 'ngôi nhà', eye: [50, 62], v: [[50, 8], [92, 46], [78, 46], [78, 92], [22, 92], [22, 46], [8, 46]] },
    thuyen: { t: 'chiếc thuyền', eye: [44, 78], v: [[44, 8], [86, 52], [60, 54], [60, 68], [94, 68], [78, 92], [24, 92], [8, 68], [44, 68]] },
    vuong: { t: 'vương miện', eye: [50, 70], v: [[50, 14], [68, 52], [92, 28], [86, 88], [62, 88], [38, 88], [14, 88], [8, 28], [32, 52]] },
    sao: { t: 'ngôi sao', eye: [50, 50], v: Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 22 : 45; return [50 + Math.cos(a) * r, 52 + Math.sin(a) * r]; }) },
    tenlua: { t: 'tên lửa', eye: [50, 44], v: [[50, 5], [66, 22], [68, 44], [68, 62], [88, 76], [88, 94], [62, 84], [38, 84], [12, 94], [12, 76], [32, 62], [32, 44], [34, 22]] },
    ca: { t: 'con cá', eye: [32, 46], v: [[6, 50], [20, 32], [42, 22], [60, 28], [74, 42], [94, 24], [90, 50], [94, 76], [74, 58], [60, 72], [42, 78], [20, 68]] },
    thong: { t: 'cây thông', eye: [50, 74], v: [[50, 6], [74, 34], [60, 37], [84, 63], [64, 65], [92, 92], [64, 92], [36, 92], [8, 92], [36, 65], [16, 63], [40, 37], [26, 34]] },
    long: { t: 'chú khủng long', eye: [27, 22], v: [[6, 22], [18, 7], [35, 14], [37, 32], [42, 49], [57, 42], [72, 43], [84, 55], [96, 42], [93, 67], [78, 74], [80, 93], [64, 93], [61, 76], [46, 76], [44, 93], [28, 93], [28, 74], [22, 55], [21, 36]] },
    robot: { t: 'con robot', eye: [50, 19], v: [[50, 5], [67, 5], [67, 23], [92, 32], [92, 50], [74, 50], [74, 72], [84, 93], [59, 93], [50, 77], [41, 93], [16, 93], [26, 72], [26, 50], [8, 50], [8, 32], [33, 23], [33, 5]] },
  };
  // ---------- kho màu, giữ nguyên của trò cũ
  const M = () => G.XK.COL, MIX = { cam: ['do', 'vang'], la: ['vang', 'duong'], tim: ['do', 'duong'], hong: ['do', 'trang'], nhat: ['duong', 'trang'], xam: ['den', 'trang'], nau: ['do', 'la'] }, KEYS = Object.keys(MIX), LO = ['do', 'vang', 'duong', 'la', 'trang', 'den'];
  const made = (a, b) => KEYS.find(k => MIX[k].includes(a) && MIX[k].includes(b) && a !== b), blend = (a, b) => { const k = made(a, b); return k ? M()[k].h : [a, b].sort().join() === 'trang,vang' ? '#fff0a0' : '#8a7a6a'; };
  const TO = [['nha', 'cam'], ['nha', 'nau'], ['thuyen', 'tim'], ['thuyen', 'xam'], ['vuong', 'hong'], ['sao', 'cam'], ['tenlua', 'nhat'], ['ca', 'cam'], ['thong', 'la']];

  // ---------- câu nói: phần lớn lấy nguyên của hai trò cũ
  const st = n => `Bắt đầu từ số ${N[n]}.`, la = n => `Đây là số ${N[n]}.`, sau = (a, b) => (b === a + 1 ? `Sau số ${N[a]} là số ${N[b]}.` : b < a ? `Đếm lùi, sau ${N[a]} là ${N[b]}.` : `Đếm cách hai, sau ${N[a]} là ${N[b]}.`), ra = id => `A, ra ${HINH[id].t} rồi!`;
  const and = (a, b) => `${cap(M()[a].t)} và ${M()[b].t}.`, mix = k => `${cap(M()[MIX[k][0]].t)} trộn ${M()[MIX[k][1]].t} ra ${M()[k].t}.`, chose = k => `Con chọn ${M()[k].t}.`, day1 = k => `Đây là ${M()[k].t}.`, en = k => '[en]' + M()[k].en, doi = (a, b) => { const k = made(a, b); return k ? mix(k) : and(...[a, b].sort((x, y) => LO.indexOf(x) - LO.indexOf(y))); };
  const to = (id, k) => `Mình tô ${HINH[id].t} ${M()[k].t} nhé.`;
  const T = {
    goal: ['Mình nối từ số một nhé.', 'Hình lớn hơn, nhiều số hơn nhé.', 'Thử thách đây! Mình đếm lùi và đếm cách hai nhé.'], up: 'Con nối các số theo thứ tự nhé.', down: 'Lần này mình đếm lùi.', two: 'Lần này mình đếm cách hai.', next: 'Số nào đến tiếp theo?', lost: 'Số nào bị rơi mất?',
    guess: 'Trộn lại thì ra màu gì?', jars: 'Con chọn hai lọ màu để trộn nhé.', have: 'Mình có một màu rồi.', miss: 'Con thêm màu nào nữa?', dark: 'Con xếp từ nhạt đến đậm nhé.', white: 'Càng nhiều màu trắng thì càng nhạt.', lighter: 'Bây giờ mình cần màu nhạt hơn.',
    roi: 'Ôi! Sao trên trời rơi hết xuống sân rồi!', len: 'Con ôm cuộn len sáng, đi tới từng ngôi sao nhé.', song: 'Mình biết đứng rồi! Ơ, mà mình chưa có màu!', uong: 'Mình là cá voi bay. Mình uống màu rồi phun mưa!', lo: 'Con mang lọ màu cho cá voi uống nhé.', o: 'Con lấy chiếc ô cùng màu với mưa nhé.', mat: 'Ha ha, mưa màu mát quá!',
    xe: 'Nhà Khủng Long cũng có sao rơi. Con lái xe tới đó nhé.', nuot: 'Cá voi con đói bụng, nuốt mất một ngôi sao rồi!', bung: 'Con tìm bụng cá voi có số đó nhé.', phut: 'Phụt! Ngôi sao này cứng quá!', treo: 'Con mang ngôi sao về chỗ trống nhé.', thang: 'Mình làm bậc thang cho hình lên trời nhé.', mua: 'Con nhìn lên trời xem, hình của con đang nhảy múa!',
  };
  const story = h => [`${h} ơi, các ngôi sao đang giấu hình. Con nối lại giúp mình nhé!`, 'Con làm hoạ sĩ bầu trời cùng mình nhé?'], end = 'Bầu trời đầy hình đẹp rồi! Con đếm giỏi lắm!';

  // ---------- hình khối
  const TH = () => window.THREE, memo = {}, glow = () => memo.g || (memo.g = new (TH().MeshBasicMaterial)({ vertexColors: true })), light = r => { r.g.traverse(o => { if (o.isMesh) o.material = glow(); }); return r; };
  const shape = v => { const s = new (TH().Shape)(); v.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; }, ext = (v, d) => new (TH().ExtrudeGeometry)(shape(v), { depth: d, bevelEnabled: false });
  const S5 = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .52 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; }), sao5 = (p, x, y, z, r, c, rx = 0) => { p.raw(ext(S5, .3), x, y, z, r * 1.22, r * 1.22, 1, INK, { rx, flat: 1 }); p.raw(ext(S5, .3), x, y + Math.sin(-rx) * .16, z + Math.cos(rx) * .16, r, r, 1, c, { rx, flat: 1 }); };
  const eyes = (p, x, y, z, r, g) => { for (const s of [-1, 1]) { p.ball(x + s * g, y, z, r, '#ffffff', { seg: 10, flat: 1 }); p.ball(x + s * g, y - r * .05, z + r * .7, r * .6, INK, { seg: 8, flat: 1 }); p.ball(x + s * g + r * .2, y + r * .25, z + r * 1.22, r * .2, '#ffffff', { seg: 6, flat: 1 }); } };
  const smile = (p, x, y, z, r) => p.raw(new (TH().TorusGeometry)(r, r * .2, 6, 12, PI), x, y, z, 1, 1, 1, INK, { rz: PI, flat: 1 });
  const starB = c => p => sao5(p, 0, .75, .1, .92, c, -.95), ballB = p => { p.ball(0, 0, 0, .75, '#ff9fe0', { seg: 14, flat: 1 }); for (const [rx, ry, c] of [[0, 0, '#fff6b0'], [.9, .3, '#ffffff'], [-.8, .5, '#ffd23f'], [PI / 2, 0, '#fff6b0']]) p.ring(0, 0, 0, .74, .09, c, { rx, ry, flat: 1 }); };
  const jarB = c => p => { p.cyl(0, 0, 0, .98, 1.75, INK, { seg: 18, flat: 1 }); p.cyl(0, .1, .14, .92, 1.45, c, { seg: 18, flat: 1 }); p.cyl(0, 1.5, 0, 1.06, .34, c === '#ffffff' ? '#bcc6e0' : '#ffffff', { seg: 18, flat: 1 }); p.cyl(0, 1.84, 0, .8, .06, c, { seg: 18, flat: 1 }); p.box(-.42, .35, .98, .2, .85, .08, '#ffffff', { flat: 1 }); };
  const oB = c => p => { p.cyl(0, 0, 0, .1, 2.7, '#ffffff', { seg: 8, flat: 1 }); p.ring(.25, .05, 0, .25, .09, '#ffffff', { flat: 1 }); for (let i = 0; i < 8; i++) p.raw(new (TH().SphereGeometry)(1, 4, 6, i * PI / 4, PI / 4, 0, PI / 2), 0, 2.1, 0, 1.75, 1.15, 1.75, i % 2 ? c : '#' + new (TH().Color)(c).lerp(new (TH().Color)('#ffffff'), .22).getHexString(), { flat: 1 }); p.ball(0, 3.3, 0, .16, '#ffffff', { seg: 8, flat: 1 }); };
  const spotB = c => p => { p.cyl(0, 0, 0, 1.75, .06, '#ffffff', { seg: 26, flat: 1 }); p.cyl(0, .04, 0, 1.5, .06, c, { seg: 26, flat: 1 }); };
  const bacB = c => p => { p.cyl(0, 0, 0, 1.6, .62, INK, { seg: 24, flat: 1 }); p.cyl(0, .08, 0, 1.52, .66, c, { seg: 24, flat: 1 }); p.cyl(0, .72, 0, 1.3, .06, '#ffffff', { seg: 24, flat: 1 }); p.cyl(0, .74, 0, 1.18, .07, c, { seg: 24, flat: 1 }); };
  const num = n => `<b style="font-size:40px;color:#2b2140;-webkit-text-stroke:9px #fff;paint-order:stroke fill;line-height:1">${n}</b>`;

  async function steps(m, lv) {
    const P = C.player, W = C.W, tele = C.auto && C.auto !== 'walk', t3 = TH(); let B = C.blocks.art, live = true, muc = {};
    m.clean(() => { live = false; }); const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, chay = p => { p.catch(() => {}); return p; }, loose = () => { while (P.frozen) C.freeze(false); }, lock = () => { if (!P.frozen) C.freeze(true); };
    const at = (x, z) => ({ x: B.x + x, z: B.z + z }), go = (x, z) => (tele ? (C.tp(B.x + x, B.z + z), m.nap(20)) : m.walk(B.x + x, B.z + z)), cam = s => ({ yaw: 0, ...s, x: B.x + (s.x || 0), z: B.z + s.z });
    const nghe = f => { const e = C.el.querySelector('.CT-ear'); if (!e) return; e.hidden = !f; const h = e.onclick = f ? async () => { if (P.frozen) return; try { C.freeze(true); await f(); if (e.onclick === h) loose(); } catch (err) { } } : null; }; m.clean(() => nghe(null));
    const h0 = C.time ? C.time() : 12; let xong = false; m.clean(() => { if (C.setTime && !xong) C.setTime(h0); }); const toi = ms => { if (!C.setTime || h0 >= 19.8 || h0 < 5) return Promise.resolve(); return m.tween(ms, u => { if (live) C.setTime(h0 + (20.3 - h0) * u); }); };

    const tran = s => { s.lab.el.classList.remove('pt'); s.card.style.setProperty('background', 'none', 'important'); s.card.style.setProperty('box-shadow', 'none', 'important'); };      // số viết thẳng lên vật, không có thẻ nền

    // ---------- hình ngôi sao có mặt, thân đổi màu được, tự bay êm tới chỗ `to`
    const figs = [];
    function Hinh(id) {
      const q = .075, V = HINH[id].v.map(([x, y]) => [(x - 50) * q, (50 - y) * q]), [ex, ey] = HINH[id].eye, X = (ex - 50) * q, Y = (50 - ey) * q;
      const f = m.prop(p => { V.forEach((a, i) => { const b = V[(i + 1) % V.length], l = hyp(b[0] - a[0], b[1] - a[1]); p.raw(new t3.CylinderGeometry(.15, .15, l, 8), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .25, 1, 1, 1, '#fff3a0', { rz: Math.atan2(b[1] - a[1], b[0] - a[0]) - PI / 2, flat: 1 }); p.ball(a[0], a[1], .25, .3, GOLD, { seg: 9, flat: 1 }); }); eyes(p, X, Y, .42, .42, .5); smile(p, X, Y - .5, .5, .34); }, 0, 0, 0, { shadow: false }); light(f);
      const b = m.prop(p => p.raw(ext(V, .5), 0, 0, -.25, 1, 1, 1, '#ffffff', { flat: 1 }), 0, 0, 0, { shadow: false }), mat = new t3.MeshBasicMaterial({ color: EMPTY }); b.g.traverse(o => { if (o.isMesh) o.material = mat; }); f.g.add(b.g); b.g.position.set(0, 0, 0); m.clean(() => mat.dispose());
      f.id = id; f.mat = mat; f.seed = figs.length * 2; f.to = null; f.wig = .05; f.paint = (c, ms) => { const a = mat.color.clone(), z = new t3.Color(c); return m.tween(ms, u => mat.color.copy(a).lerp(z, u)); }; figs.push(f); return f;
    }
    tick((t, dt) => { const k = 1 - Math.exp(-dt * (tele ? 30 : 3.4)); for (const f of figs) if (f.to) { const g = f.g.position, a = typeof f.to === 'function' ? f.to(t) : f.to; g.x += (a.x - g.x) * k; g.y += (a.y + Math.sin(t * 2 + f.seed) * .16 - g.y) * k; g.z += (a.z - g.z) * k; f.g.scale.setScalar(f.g.scale.x + ((a.s || 1) - f.g.scale.x) * k); f.g.rotation.y = P.car ? C.view.yaw : 0; f.g.rotation.z = Math.sin(t * (f.wig > .1 ? 5 : 2.2) + f.seed) * f.wig; } });

    // ---------- cá voi bay: thân đổi màu theo màu đã uống
    function CaVoi(s, small) {
      const base = '#cfc6ee', f = light(m.prop(p => {
        p.ball(0, -.35, .5, 1.3, '#ffffff', { seg: 16, sy: .72, sz: .95, flat: 1 }); eyes(p, 0, .4, 1.36, .32, .72); for (const k of [-1, 1]) p.ball(k * 1.18, .02, 1.12, .2, '#ff9fc8', { seg: 8, sz: .5, flat: 1 });
        p.ball(0, -.06, 1.62, .3, '#ff6f91', { seg: 10, sy: .8, sz: .45, flat: 1 }); p.cyl(0, 1.32, -.1, .24, .14, INK, { seg: 10, flat: 1 });
      }, 0, 0, 0, { shadow: false })), body = m.prop(p => { p.ball(0, 0, 0, 1.62, '#ffffff', { seg: 20, sy: .86, sz: 1.05 }); for (const k of [-1, 1]) { p.ball(k * 1.75, -.25, .15, .62, '#ffffff', { seg: 10, sy: .35, sz: .7, rz: k * -.45 }); p.ball(k * .62, 1.35, -2.1, .68, '#ffffff', { seg: 10, sy: .35, sz: .62, rz: k * .45 }); } p.cyl(0, .1, -1.75, .42, 1.25, '#ffffff', { seg: 10, r2: .24 }); }, 0, 0, 0, { shadow: false });
      const mat = new t3.MeshLambertMaterial({ vertexColors: true, color: base, emissive: base, emissiveIntensity: .55 }); body.g.traverse(o => { if (o.isMesh) o.material = mat; }); f.g.add(body.g); body.g.position.set(0, 0, 0); m.clean(() => mat.dispose());
      f.s = s; f.phinh = 1; f.to = null; f.seed = Math.random() * 6; f.spin = 0; f.tint = (c, ms = 500) => { const a = mat.color.clone(), z = new t3.Color(c || base); return m.tween(ms, u => { mat.color.copy(a).lerp(z, u); mat.emissive.copy(mat.color); }); };
      f.nuot = () => m.tween(420, u => { f.phinh = 1 + Math.sin(u * PI) * .32; });
      tick((t, dt) => { if (!f.to) return; const k = 1 - Math.exp(-dt * (tele ? 30 : 4)), g = f.g.position, a = typeof f.to === 'function' ? f.to(t) : f.to; g.x += (a.x - g.x) * k; g.y += (a.y + Math.sin(t * 2.6 + f.seed) * .14 - g.y) * k; g.z += (a.z - g.z) * k; f.g.scale.set(f.s * f.phinh, f.s * (2 - f.phinh * 1) * (f.phinh > 1 ? f.phinh : 1), f.s * f.phinh); f.g.rotation.set(0, (a.ry || 0) + (P.car ? C.view.yaw : 0), f.spin); });
      f.dat = (x, y, z, ry) => { f.to = { ...at(x, z), y, ry }; f.g.position.set(f.to.x, y, f.to.z); }; f.bay = (x, y, z, ry) => { f.to = { ...at(x, z), y, ry }; }; return f;
    }
    // vòi màu: giọt bay vòng cung từ `a` tới quanh `b`
    function phun(a, b, col, ms, rong = 2.4) {
      const n = 90, g = new t3.InstancedMesh(new t3.SphereGeometry(.2, 7, 6), new t3.MeshBasicMaterial({ color: col }), n), R = Array.from({ length: n }, () => [Math.random(), Math.random() * 2 - 1, Math.random() * 2 - 1]), M4 = new t3.Matrix4(); g.frustumCulled = false; C.scene.add(g); let on = true;
      const off = tick(t => { const A = a(), Z = b(); R.forEach(([r, x, y], i) => { const u = (r + t * .9) % 1, s = .6 + u * .9; M4.makeScale(s, s * 1.25, s).setPosition(A.x + (Z.x + x * rong - A.x) * u, A.y + (Z.y + y * .8 - A.y) * u + Math.sin(u * PI) * 3.4, A.z + (Z.z - A.z) * u + (1 - Math.abs(u - .5) * 2) * y * .3); g.setMatrixAt(i, M4); }); g.instanceMatrix.needsUpdate = true; });
      const het = () => { if (!on) return; on = false; off(); C.scene.remove(g); g.geometry.dispose(); g.material.dispose(); g.dispose(); }; m.clean(het); g.het = het; if (ms) chay(m.nap(ms).then(het)); return g;
    }
    const lo = f => () => ({ x: f.g.position.x, y: f.g.position.y + 1.3 * f.s, z: f.g.position.z });

    // ---------- đi tới một trạm đúng; o { ok(s), ask(), why(s) -> câu, bad: máy thử có được đi sai không, sua(): dọn lại sau khi sai }
    async function toiDung(S, o) {
      let tries = 0; const all = () => S, dung = () => S.find(s => !s.off && o.ok(s)); S.forEach(s => { s.armed = !s.off && hyp(P.x - s.x, P.z - s.z) < s.r; }); loose(); nghe(o.ask);
      for (;;) {
        const s = await m.step(all, { bot: () => (C.auto === 'wrong' && o.bad && tries < 2 && S.find(x => !x.off && !o.ok(x) && !x.armed)) || dung(), nag: () => o.ask().catch(() => {}) });
        if (o.ok(s)) { nghe(null); C.trailTo(null); s.cls('glow', false); return { s, tries }; }
        s.armed = true; s.shake(); if (tries > 1) { G.sfx('wrong'); continue; }
        tries++; nghe(null); lock(); await m.oops(); await m.say(o.why(s, tries)); s.cls('bad', false); if (tries > 1) { const r = dung(); r.cls('glow', true); C.trailTo(r); await m.say(m.T.glow); } else await m.say(m.T.reask); s.armed = true; loose(); nghe(o.ask);
      }
    }

    // ===== NỐI SAO: seq là các số theo thứ tự nối
    async function noi(id, seq, intro) {
      const KX = .185, KZ = .152, V = HINH[id].v.map(([x, y]) => [(x - 50) * KX, (y - 50) * KZ + 8.2]); m.track({ key: `noi-${id}-${seq[0]}-${seq[1]}`, label: `Nối ${HINH[id].t} từ ${seq[0]} tới ${seq[seq.length - 1]}` });
      await m.stage({ at: B.id, shot: cam({ z: 8.6, y: 0, dist: 22.5, pitch: .98 }) }, { n: 5 }); C.pal.spot = at(10.4, 14.6);
      let home = [0, 8], best = -1; for (let x = -7; x <= 7; x += 1) for (let z = 2; z <= 14; z += 1) { const d = Math.min(...V.map(v => hyp(v[0] - x, v[1] - z))) - hyp(x, z - 9) * .06; if (d > best) { best = d; home = [x, z]; } }
      const S = V.map((v, i) => { const s = m.station({ pad: false, cls: 'bare', html: num(seq[i]), y: .3, ref: 25, build: starB('#fff0a8'), n: seq[i] }, B.x + v[0], B.z + v[1], i); tran(s); s.lab.at = () => ({ x: s.x, y: .3, z: s.z + 1.05 }); s.r = 1.6; light(s.pad); return s; });
      // sao rơi lộp bộp xuống sân
      const roi = chay(Promise.all(S.map((s, i) => { s.lab.hide = true; s.pad.g.position.y = 16; return m.nap(i * 90).then(() => m.tween(650, u => { const v = u < .75 ? 1 - (u / .75) ** 2 : Math.sin((u - .75) * 4 * PI) * .07; s.pad.g.position.y = .14 + v * 16; })).then(() => { s.lab.hide = false; if (i % 3 === 0) G.sfx('pop'); }); })));
      const cau = intro.slice(-2), ask = () => m.say(cau); await Promise.all([go(...home), roi, m.say(intro)]); m.carry({ build: ballB });
      const day = [], len = (a, b, r) => { const o = light(m.prop(p => p.box(0, -.5, .5, 1, 1, 1, '#ffffff', { flat: 1 }), a.x, .7, a.z, { shadow: false })); o.g.scale.set(r, r, .01); o.noi = z => { const l = hyp(z.x - a.x, z.z - a.z); o.g.rotation.y = Math.atan2(z.x - a.x, z.z - a.z); o.g.scale.z = Math.max(.01, l); }; if (b) o.noi(b); return o; };
      let i = 0, sai = 0, keo = null, bong = null; tick(() => { if (keo) keo.noi(P); });
      for (; i < S.length; i++) {
        const r = await toiDung(S, { ok: s => s.o.n === seq[i], bad: i === 0 || i === 3, ask: i ? () => m.say(T.next) : ask, why: s => [la(s.o.n), i ? sau(seq[i - 1], seq[i]) : st(seq[0])] }), s = r.s; sai += r.tries;
        if (keo) { keo.remove(); keo = null; } if (i) day.push(len(S[i - 1], s, .38)); const x = s.x, z = s.z; s.kill(); bong = light(m.prop(starB(GOLD), x, .05, z, { shadow: false })); day.push(bong); { const b = bong; chay(m.tween(380, u => b.g.scale.setScalar(1 + Math.sin(u * PI) * .5))); } G.sfx('star'); if (!C.auto) { const d = chay(G.say(N[seq[i]])); if (i === S.length - 1) await m.guard(d); }
        if (i < S.length - 1) keo = len(s, null, .24);
      }
      lock(); m.carry(null); day.push(len(S[S.length - 1], S[0], .38)); G.sfx('win'); await m.good(); m.score(sai === 0);
      // cả hình đứng dậy
      const f = Hinh(id), s0 = KX / .075; f.g.position.set(B.x, .7, B.z + 8); f.g.rotation.x = -PI / 2; f.g.scale.set(s0, KZ / .075, 1); day.forEach(d => d.remove()); C.shot(cam({ z: 4, y: 3.8, dist: 21, pitch: .3 })); chay(go(3.8, 9.4).then(() => { P.yaw = PI; }));
      await Promise.all([m.tween(1300, u => { f.g.rotation.x = -PI / 2 * (1 - u); f.g.scale.set(s0 + (1 - s0) * u, KZ / .075 * (1 - u) + u, 1); f.g.position.y = .7 + 4 * u; f.g.position.z = B.z + 8 - 8.6 * u; }), m.say(ra(id))]); f.g.rotation.x = 0; f.to = { ...at(0, -.6), y: 4.5 }; return f;
    }

    // ===== sân pha màu: hình bên trái, cá voi bên phải
    const voi = CaVoi(1.35); voi.g.position.set(B.x + 6, 40, B.z);
    async function sanMau(f, key, label, len) {
      m.track({ key, label, skill: 've.mau' }); await m.stage({ at: B.id, shot: cam({ x: 0, z: 4.6, y: 2.9, dist: 22, pitch: .4 }) }, { n: 5 }); C.pal.spot = at(9.8, 11.5); f.to = { ...at(-5.6, -.8), y: 4.4 }; if (voi.g.position.y > 20) voi.dat(5.6, 8, -.4, -.25); voi.bay(5.6, 3.1, -.2, -.25); return len;
    }
    const uongLo = async (col, x, z) => { const j = light(m.prop(jarB(M()[col].h), B.x + x, 1.2, B.z + z, { shadow: false })), a = voi.g.position; const x0 = j.g.position.x, z0 = j.g.position.z; await m.tween(520, u => { j.g.position.set(x0 + (a.x - x0) * u, 1.3 + 2 * u + Math.sin(u * PI) * 2, z0 + (a.z + 2 - z0) * u); j.g.rotation.x = -u * 1.6; j.g.scale.setScalar(1 - .75 * u); }); j.remove(); G.sfx('pop'); await voi.nuot(); };
    const toMau = async (f, k, noiGi) => { const v = phun(lo(voi), () => f.g.position, M()[k].h, 0, 2.8); G.sfx('star'); await Promise.all([f.paint(M()[k].h, 1700), noiGi ? m.say(noiGi, '🐳') : null]); await m.nap(350); v.het(); await voi.tint(null); f.mau = k; await m.say(en(k)); };

    // ===== ĐOÁN MÀU (mức 1): cá voi uống hai lọ, bé lấy chiếc ô cùng màu với mưa sắp rơi
    async function doan(f, k) {
      const [a, b] = MIX[k], bad = any(KEYS.filter(x => x !== k && !['nau', 'xam', 'nhat'].includes(x) && !(k === 'cam' && x === 'hong') && !(k === 'hong' && x === 'cam')), 2); await sanMau(f, 'doan-' + k, `Trộn ${M()[a].t.slice(4)} với ${M()[b].t.slice(4)}`);
      await Promise.all([go(0, 11.5), m.say(T.uong, '🐳')]); const nho = [], uong = (async () => { for (const [i, c] of [a, b].entries()) { await uongLo(c, 1.5, 5); nho.push(light(m.prop(jarB(M()[c].h), B.x + 4.5 + i * 2.6, 6.2, B.z - .4, { shadow: false, s: .95 }))); } })(); chay(uong); await Promise.all([uong, m.say([and(a, b), T.guess])]);
      const S = G.shuffle([k, ...bad]).map((x, i) => { const s = m.station({ pad: false, k: x, build: oB(M()[x].h) }, B.x - 6 + i * 6, B.z + 6.2, i); light(s.pad); s.r = 1.6; return s; }); const ask = () => m.say([T.guess, T.o]); await m.say(T.o);
      const r = await toiDung(S, { ok: s => s.o.k === k, bad: true, ask, why: s => [chose(s.o.k), mix(k)] }); lock(); r.s.kill(); nho.forEach(j => j.remove()); m.carry({ build: oB(M()[k].h) }); await Promise.all([go(0, 8.6), voi.tint(M()[k].h, 700)]); P.yaw = PI; const v = phun(lo(voi), () => ({ x: P.x, y: 3.6, z: P.z }), M()[k].h, 0, 1.6); await m.good(); m.score(r.tries === 0); await m.say(T.mat, '🐳'); v.het(); S.forEach(s => s.off || s.kill()); m.carry(null); await toMau(f, k, mix(k)); m.unstage();
    }

    // ===== PHA MÀU: ôm từng lọ tới cho cá voi uống. co: màu cá voi đã uống sẵn (câu tìm màu còn thiếu)
    async function pha(f, k, jars, co, moDau) {
      const can = MIX[k], thieu = co && can.find(x => x !== co); await sanMau(f, (co ? 'thieu-' : 'pha-') + k, `${co ? 'Tìm màu còn thiếu cho' : 'Pha'} ${M()[k].t}`);
      const list = G.shuffle(jars.filter(x => x !== co)), w = list.length > 4 ? 4 : 4.7, cho = list.map((_, i) => [(i - (list.length - 1) / 2) * w, 7.6]); let S = [], sai = 0, bung = co || null;
      const bay = () => { S.forEach(s => s.off || s.kill()); S = list.map((x, i) => { const s = m.station({ pad: false, k: x, build: jarB(M()[x].h) }, B.x + cho[i][0], B.z + cho[i][1], i); light(s.pad); s.r = 1.45; return s; }); }; bay(); if (co) voi.tint(M()[co].h);
      const cau = co ? [to(f.id, k), T.have, day1(co), T.miss] : [to(f.id, k), T.jars], ask = () => m.say(cau); await Promise.all([go(0, 12.6), (async () => { if (moDau.length) await m.say(moDau, '🐳'); await m.say(cau); })()]);
      const mieng = m.station({ pad: false, build: spotB('#ff9fc4') }, B.x + 5.4, B.z + 3.4, 0); light(mieng.pad); mieng.r = 1.9; mieng.off = true; mieng.pad.g.visible = false; let nhac = !muc.lo; muc.lo = 1;
      for (;;) {
        const chi = sai > 1, dung = x => can.includes(x) && x !== bung, r = S.filter(s => !s.off); if (chi) { const g = r.find(s => dung(s.o.k)); g.cls('glow', true); C.trailTo(g); }
        S.forEach(s => { s.armed = false; }); loose(); nghe(ask);
        const s = await m.step(() => S, { bot: l => (C.auto === 'wrong' && sai < 2 && l.find(x => !dung(x.o.k))) || l.find(x => dung(x.o.k)), nag: () => ask().catch(() => {}) }); if (chi && !dung(s.o.k)) { s.shake(); s.armed = true; G.sfx('wrong'); continue; }
        const c = s.o.k; s.cls('glow', false); s.kill(); G.sfx('pop'); m.carry({ build: jarB(M()[c].h) }); mieng.off = false; mieng.pad.g.visible = true; mieng.armed = false; mieng.cls('glow', true); C.trailTo(mieng); if (nhac) { nhac = false; chay(m.say(T.lo)); }
        await m.step(() => [mieng], { quick: true, bot: () => mieng, nag: () => m.say(T.lo).catch(() => {}) }); nghe(null); lock(); C.trailTo(null); mieng.cls('glow', false); mieng.off = true; mieng.pad.g.visible = false; m.carry(null); P.yaw = PI; await uongLo(c, 5.4, 3.4);
        if (!bung) { bung = c; await voi.tint(M()[c].h); continue; }
        const x = bung; await voi.tint(blend(x, c), 700); if (made(x, c) === k) break;
        // sai: cá voi phun phì phì lên chính mình, bé thấy ra màu gì rồi thử lại
        sai++; const v = phun(lo(voi), () => ({ x: voi.g.position.x + 1.5, y: voi.g.position.y + 1, z: voi.g.position.z + .5 }), blend(x, c), 0, 1.6); await m.oops(); await m.say([...(co ? [chose(c)] : []), doi(x, c), mix(k)]); v.het(); bung = co || null; await voi.tint(co ? M()[co].h : null); bay(); chay(go(0, 12.6)); await m.say(sai > 1 ? m.T.glow : m.T.reask);
      }
      S.forEach(s => s.off || s.kill()); mieng.kill(); await m.good(); m.score(sai === 0); await toMau(f, k, mix(k)); m.unstage();
    }

    // ===== NGÔI SAO BỊ NUỐT: hàng năm sao treo trên dây, thiếu một; tìm cá voi con có số ấy trong bụng rồi mang sao về
    async function nuot(row, gap) {
      const b = row[gap], d = row[1] - row[0]; m.track({ key: `mat-${row[0]}-${d}-${gap}`, label: gap === 4 ? 'Số đến tiếp theo' : 'Số bị thiếu' }); await m.stage({ at: B.id, shot: cam({ z: 4.4, y: 3.3, dist: 23, pitch: .42 }) }, { n: 5 }); C.pal.spot = at(9.8, 11.5);
      const X = i => (i - 2) * 3.7, H = 6.5, day = light(m.prop(p => { p.box(0, H + 1.1, -1.2, 18.4, .16, .16, '#ffffff', { flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * 9.2, 0, -1.2, .22, H + 1.6, '#ff9fc4', { seg: 10, flat: 1 }); p.ball(s * 9.2, H + 1.8, -1.2, .45, GOLD, { seg: 10, flat: 1 }); } }, B.x, 0, B.z, { shadow: false }));
      const sao = i => light(m.prop(p => sao5(p, 0, 0, 0, 1.3, i === gap ? GOLD : '#fff0a8'), B.x + X(i), H, B.z - 1.1, { shadow: false })), nhan = i => m.label(`<div class="CT-c bare">${num(row[i])}</div>`, () => ({ x: B.x + X(i), y: H - 1.05, z: B.z - .6 }), { far: 300, ref: 26, max: 1.1 }), D = row.map((_, i) => (i === gap ? null : [sao(i), nhan(i)]));
      const trong = light(m.prop(p => p.ring(0, 0, 0, 1.05, .12, '#ffffff', { flat: 1 }), B.x + X(gap), H, B.z - 1.1, { shadow: false })), hoi = m.label('<div class="CT-c bare"><b style="font-size:64px;color:#ffd23f;-webkit-text-stroke:9px #2b2140;paint-order:stroke fill;line-height:1">?</b></div>', () => ({ x: B.x + X(gap), y: H - 1.05, z: B.z - .6 }), { far: 300, ref: 26 });
      const lo2 = Math.min(...row), hi = Math.max(...row), ds = [b, ...any((d === 2 ? [b - 1, b + 1] : [lo2 - 1, lo2 - 2, hi + 1, hi + 2]).filter(n => n > 0 && n <= 20 && !row.includes(n)), 2)];
      const S = G.shuffle(ds).map((n, i) => { const s = m.station({ pad: false, cls: 'bare', html: num(n).replace('40px', '58px'), y: 1.75, ref: 26, n, build: spotB('#8fd3ff') }, B.x - 6.4 + i * 6.4, B.z + 7.4, i); light(s.pad); tran(s); s.r = 1.75; s.voi = CaVoi(1.05); s.voi.dat(-6.4 + i * 6.4, 2.95, 3.4); s.lab.at = () => ({ x: s.x, y: .5, z: B.z + 5.1 }); return s; }), q = gap === 4 ? T.next : T.lost, ask = () => m.say([q, T.bung]);
      await Promise.all([go(0, 12.8), m.say([T.nuot, q, T.bung])]); const prev = gap ? row[gap - 1] : null, r = await toiDung(S, { ok: s => s.o.n === b, bad: true, ask, why: s => [la(s.o.n), sau(prev, b)] }), v = r.s.voi; lock();
      // sao bắn vọt ra, cá voi xì hơi quay tít như quả bóng
      const sx = r.s.x, sz = r.s.z; r.s.kill(); const bay = light(m.prop(p => { sao5(p, 0, 0, 0, 1, GOLD); eyes(p, 0, .1, .5, .2, .24); }, sx, 3, sz, { shadow: false })); P.yaw = PI; G.sfx('pop'); chay(m.tween(1500, u => { v.spin = u * PI * 4; v.to = { x: sx + Math.sin(u * 9) * 2.4 * (1 - u), y: 2.95 + Math.sin(u * PI) * 4.5, z: B.z + 3.4 }; })); await Promise.all([m.tween(1100, u => { bay.g.position.set(sx + (P.x - sx) * u, 3 + Math.sin(u * PI) * 4 + u * .6, sz + (P.z - sz) * u); bay.g.rotation.z = u * PI * 2; }), m.say(T.phut, '🐳')]); bay.remove(); v.spin = 0;
      m.carry({ build: p => { p.raw(ext(S5, .3), 0, .3, -.1, 1.15, 1.15, 1, '#ffb300', { flat: 1 }); p.raw(ext(S5, .5), 0, .3, -.2, .92, .92, 1, '#ffe680', { flat: 1 }); }, html: `${b}`, cls: 'item' }); S.forEach(s => { if (!s.off) { s.off = true; s.lab.hide = true; s.pad.g.visible = false; } }); [[-12.6, 2.6], [12.6, 2.6], [12.8, 7.4]].forEach(([x, z], i) => S[i].voi.bay(x, 2.4, z, i ? -.5 : .5));      // cá voi dạt ra hai bên, nhường đường
      const G0 = m.station({ pad: false, build: spotB(GOLD) }, B.x + X(gap), B.z + 1.4, 0); light(G0.pad); G0.r = 1.9; G0.cls('glow', true); C.trailTo(G0); const noi2 = chay(m.say(T.treo)); loose(); await m.step(() => [G0], { quick: true, bot: () => G0, nag: () => m.say(T.treo).catch(() => {}) }); lock(); await noi2; C.trailTo(null); G0.kill(); m.carry(null);
      const s = sao(gap); s.g.position.y = 3; await m.tween(500, u => { s.g.position.y = 3 + (H + .14 - 3) * u; }); trong.remove(); hoi.remove(); D[gap] = [s, nhan(gap)]; G.sfx('win'); for (const [g] of D) { chay(m.tween(420, u => g.g.scale.setScalar(1 + Math.sin(u * PI) * .4))); await m.nap(130); }
      await m.good(); m.score(r.tries === 0); if (prev != null) await m.say(sau(prev, b)); S.forEach(x => { x.voi.bay(x.voi.to.x - B.x, 26, -10); if (x !== r.s) x.kill(); }); D.forEach(([g, l]) => { l.remove(); g.move(g.x, 24, g.z - 4, 900).catch(() => {}); }); await m.nap(500); day.remove(); D.forEach(([g]) => g.remove()); m.unstage();
    }

    // ===== BẬC THANG NHẠT TỚI ĐẬM: bé giẫm lên từng bậc theo thứ tự, bậc bay lên xếp thành cầu thang, hình nhảy lên trời
    async function thang(f, n) {
      const k = pick(['duong', 'do', 'tim'].filter(x => x !== f.mau)), W0 = new t3.Color('#ffffff'), sh = (n === 3 ? [.74, .4, 0] : [.8, .53, .26, 0]).map(w => '#' + new t3.Color(M()[k].h).lerp(W0, w).getHexString()); m.track({ key: 'dam-' + k + n, label: 'Xếp màu từ nhạt đến đậm', skill: 've.mau' });
      await m.stage({ at: B.id, shot: cam({ z: 4.8, y: 3.2, dist: 23, pitch: .44 }) }, { n: 5 }); C.pal.spot = at(9.8, 12); f.to = { ...at(-6.2, -.8), y: 4.4 }; voi.bay(8.4, 7.6, -2.5, -.4);
      let o = G.shuffle(sh.map((c, i) => ({ c, i }))); while (o.every((x, i) => x.i === i)) o = G.shuffle(o); const w = n === 3 ? 6 : 4.8, S = o.map((x, i) => { const s = m.station({ pad: false, pos: x.i, c: x.c, build: bacB(x.c) }, B.x + (i - (n - 1) / 2) * w, B.z + 7, i); light(s.pad); s.r = 1.75; return s; }), ask = () => m.say(T.dark); await Promise.all([go(0, 12), m.say([T.thang, T.dark])]);
      let sai = 0; const bac = []; for (let i = 0; i < n; i++) { const r = await toiDung(S, { ok: s => s.o.pos === i, bad: i === 0, ask, why: () => [T.white, T.lighter] }), s = r.s, x = s.x, z = s.z; sai += r.tries; s.kill(); G.sfx('star'); C.jump && C.jump(); const b = light(m.prop(bacB(s.o.c), x, .1, z, { shadow: false })); bac.push(b); chay(b.move(B.x - 1 + i * 3, 1 + i * 1.7, B.z - 1.2, 800, 2)); }
      lock(); await m.good(); m.score(sai === 0); await m.say(T.white); f.to = null; for (const b of bac) { const a = f.g.position.clone(), g = b.g.position; G.sfx('pop'); await m.tween(520, u => { f.g.position.set(a.x + (g.x - a.x) * u, a.y + (g.y + 3.2 - a.y) * u + Math.sin(u * PI) * 1.4, a.z + (g.z - a.z) * u); f.g.scale.setScalar(Math.max(.72, f.g.scale.x - .1 * u)); }); } f.to = { x: B.x + 9, y: 24, z: B.z - 8, s: .8 }; await m.nap(700); bac.forEach(b => b.remove()); m.unstage();
    }

    // ===== nội dung từng mức
    const mauCua = id => pick(TO.filter(x => x[0] === id && (lv === 3 || !['nau', 'xam'].includes(x[1]))))[1], up = (a, n, d = 1) => Array.from({ length: n }, (_, i) => a + i * d); let A, kA, Z, kZ, sA, sZ, iA, iZ, row, gap;
    if (lv === 1) { [A, Z] = any(['nha', 'thuyen', 'vuong', 'sao'], 2); kA = mauCua(A); kZ = mauCua(Z); if (kA === kZ) { Z = pick(['thuyen', 'vuong']); kZ = mauCua(Z); } sA = up(1, HINH[A].v.length); sZ = up(1, HINH[Z].v.length); iA = [T.roi, T.len, T.goal[0]]; iZ = [T.up, st(1)]; row = up(1 + Math.floor(Math.random() * 6), 5); gap = pick([1, 2, 3, 4]); }
    else if (lv === 2) { A = pick(['tenlua', 'ca', 'thong']); Z = pick(['thuyen', 'vuong', 'nha']); kA = mauCua(A); kZ = mauCua(Z); if (kA === kZ) { Z = 'vuong'; kZ = 'hong'; } sA = up(1, HINH[A].v.length); sZ = up(6, HINH[Z].v.length); iA = [T.goal[1], T.len, T.up, st(1)]; iZ = [T.up, st(6)]; row = up(9 + Math.floor(Math.random() * 7), 5); gap = pick([1, 2, 3, 4]); }
    else { A = pick(['sao', 'tenlua', 'nha']); kA = A === 'nha' ? 'nau' : mauCua(A); Z = pick(['thuyen', 'vuong']); kZ = Z === 'thuyen' ? pick(['tim', 'xam']) : 'hong'; const a = A === 'tenlua' ? 20 : 10; sA = up(a, HINH[A].v.length, -1); sZ = up(2, HINH[Z].v.length, 2); iA = [T.goal[2], T.len, T.down, st(a)]; iZ = [T.two, st(2)]; row = Math.random() < .5 ? up(14 + Math.floor(Math.random() * 7), 5, -1) : up(2 + 2 * Math.floor(Math.random() * 5), 5, 2); gap = pick([1, 2, 3, 4]); }
    const chum = lv === 1 ? k => [...MIX[k], pick(['do', 'vang', 'duong', 'trang'].filter(x => !MIX[k].includes(x)))] : lv === 2 ? () => ['do', 'vang', 'duong', 'trang'] : k => (k === 'nau' ? ['do', 'vang', 'la', 'trang', 'den'] : ['do', 'vang', 'duong', 'trang', 'den']);

    // hồi 1: sân Xưởng Vẽ, trời tối, sao rơi
    chay(toi(2600)); if (!tele) await m.nap(300); const f1 = await noi(A, sA, iA); await m.say(T.song, '⭐'); m.unstage();
    if (lv === 1) await doan(f1, kA); else await pha(f1, kA, chum(kA), lv === 3 ? pick(MIX[kA]) : null, lv === 3 ? [] : [T.uong]);

    // hồi 2: lái xe tới Nhà Khủng Long, hình và cá voi bay theo hai bên
    const canh = (l, y, s, d = 7) => () => ({ x: P.x + Math.sin(P.yaw) * d + Math.cos(P.yaw) * l, y, z: P.z + Math.cos(P.yaw) * d - Math.sin(P.yaw) * l, s }); f1.to = canh(-9, 8.5, .62); voi.to = canh(9, 8, 1);
    await m.ride('buggy', { say: T.xe }); await m.go('museum', { icon: '⭐' }); const xe = P.car; m.unride(); B = C.blocks.museum; if (xe) { lock(); const a = xe.x, b = xe.z, q = at(13.5, 21), y = xe.yaw; await m.tween(800, u => { xe.x = a + (q.x - a) * u; xe.z = b + (q.z - b) * u; xe.yaw = y + (PI / 2 - y) * u; xe.g.position.set(xe.x, .14 + Math.sin(u * PI) * 1.2, xe.z); xe.g.rotation.y = xe.yaw; }); loose(); }      // cất xe ra lề, trả sân trống
    f1.to = { x: B.x - 9, y: 24, z: B.z - 8, s: .8 }; voi.to = { x: B.x + 9, y: 30, z: B.z - 6 };
    const na = C.who(m.d.giver), cu = na && { x: na.x, z: na.z, yaw: na.yaw }; if (na) { Object.assign(na, at(-9.8, 11.6)); m.clean(() => Object.assign(na, cu)); }
    tick(() => { for (const n of W.npcs) if (n !== na && !n.hidden && Math.abs(n.x - B.x) < 11.5 && n.z > B.z - 4 && n.z < B.z + 17) { n.hidden = true; m.clean(() => { n.hidden = false; }); } });      // người qua đường tạm tránh khỏi sân
    await nuot(row, gap); const f2 = await noi(Z, sZ, iZ); m.unstage();
    await pha(f2, kZ, chum(kZ), lv === 2 ? pick(MIX[kZ]) : null, []);
    if (lv > 1) await thang(f2, lv + 1); else { f2.to = { x: B.x + 9, y: 24, z: B.z - 8, s: .8 }; }

    // kết: cả bầu trời sáng hình, cá voi nhào lộn
    lock(); C.pal.spot = at(2.2, 9.4); C.shot(cam({ z: 5, y: 7.4, dist: 23, pitch: -.02 })); f1.to = { ...at(-6, -.5), y: 11.2, s: 1.05 }; f2.to = { ...at(6, -.5), y: 11.2, s: 1.05 }; f1.wig = f2.wig = .16;
    [['long', -17, 14.5, '#8fd46a'], ['robot', 17, 14.5, '#a9d6ff']].forEach(([id, x, y, c]) => { const f = Hinh(id); f.mat.color.set(c); f.g.position.set(B.x + x, 34, B.z - 14); f.to = { ...at(x, -14), y, s: 1 }; f.wig = .12; });
    voi.to = t => ({ ...at(Math.sin(t * .9) * 1.6, 1), y: 5.6 + Math.sin(t * 1.8) * .8, ry: Math.cos(t * .9) * .6 }); phun(lo(voi), () => ({ x: voi.g.position.x, y: 5, z: voi.g.position.z + 1.6 }), '#fff3a0', 0, 3.4); G.sfx('win'); await Promise.all([go(0, 9), m.nap(3000)]); P.yaw = PI; await m.say(T.mua); await m.nap(900); xong = true;
  }

  const lines = () => {
    const r = n => Array.from({ length: n }, (_, i) => i), P2 = LO.flatMap((a, i) => LO.slice(i + 1).map(b => and(a, b)));
    return [...Object.values(T).flat(), ...r(21).slice(1).flatMap(n => [N[n], la(n)]), ...[1, 2, 6, 10, 20].map(st), ...r(20).slice(1).flatMap(n => [sau(n, n + 1), sau(n + 1, n)]), ...r(9).map(i => sau(2 * i + 2, 2 * i + 4)), ...Object.keys(HINH).map(ra), ...TO.map(x => to(...x)), ...KEYS.flatMap(k => [mix(k), chose(k), en(k), and(...MIX[k])]), ...LO.map(chose), ...LO.map(day1), ...P2];
  };
  C.mission({ id: 'g_noiso', thay: ['q_noiso', 'q_phamau'], kid: 'bum', area: 've', skill: 've.noi', title: 'Hoạ sĩ bầu trời', icon: '🌟', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

