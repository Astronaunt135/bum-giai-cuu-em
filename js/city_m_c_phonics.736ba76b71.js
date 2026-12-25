// Nhiệm vụ "Bé Khói tháo tung tàu chữ" (c_phonics): Bum làm trưởng ghép toa ở Nhà Ga. Mỗi toa mang một chữ và kêu một âm, khách chỉ lên tàu ghép đúng tên mình.
// Nối toa thật vào đầu tàu, đưa vé biết kêu cho khách, cẩu toa nhầm ra, lái cả đoàn đi ăn kem, rồi hiểu vì sao bé Khói phá: tàu chạy là Khói bị rớt lại phía sau.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', hyp = Math.hypot, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], bg = p => { p.catch(() => {}); return p; };
  const RED = '#ee4b40', NAVY = '#34406b', GOLD = '#ffcf3f', CREAM = '#fff6e2', TEAL = '#1fa59b', SKIN = ['#4db8f0', '#ff9f43', '#7ccf5a', '#b48cff', '#ff8fb0'];

  // ---------- kiến thức của bài cũ "Ghép Âm Tiếng Anh": 12 từ, cách đọc từng âm, đáp án nhiễu đã chọn kỹ
  const WORDS = ['cat', 'sun', 'dog', 'pig', 'hat', 'bus', 'cup', 'bed', 'fox', 'hen', 'map', 'pen'], HARD = ['bed', 'fox', 'hen', 'pen'], EASY = WORDS.filter(w => !HARD.includes(w)), VOW = 'aeiou';
  const SND = { c: 'kuh', a: 'aa', t: 'tuh', d: 'duh', o: 'aw', g: 'guh', s: 'ssss', u: 'uh', n: 'nnn', h: 'huh', p: 'puh', i: 'ih', b: 'buh', e: 'eh', f: 'ffff', x: 'ks', m: 'mmm' }, S = l => EN(SND[l]), snd = w => [...w].map(S);
  const NEAR = { cat: ['cup', 'hat'], sun: ['bus', 'hen'], dog: ['fox', 'pig'], pig: ['pen', 'dog'], hat: ['hen', 'cat'], bus: ['bed', 'sun'], cup: ['cat', 'map'], bed: ['bus', 'hen'], fox: ['dog', 'cup'], hen: ['hat', 'pen'], map: ['cat', 'cup'], pen: ['pig', 'hen'] };
  const MISS = { cat: ['cot', 'cop'], sun: ['san', 'sum'], dog: ['dig', 'dip'], pig: ['peg', 'big'], hat: ['hut', 'hug'], bus: ['bas', 'bug'], cup: ['cap', 'cat'], bed: ['bad', 'ded'], fox: ['fix', 'fog'], hen: ['hin', 'hit'], map: ['mop', 'mob'], pen: ['pin', 'pem'] };
  const diffs = (a, b) => [0, 1, 2].filter(i => a[i] !== b[i]), diff = (a, b) => diffs(a, b)[0];

  const P = {                                                              // câu của bài cũ, giữ nguyên từng chữ
    listen: 'Con nghe từng âm nè.', hearWord: 'Con nghe từ này.', slow: 'Mình ghép lại thật chậm nhé.', starts: 'bắt đầu bằng âm', need: 'Từ mình cần bắt đầu bằng âm', reask: 'Con nghe lại và chọn nhé.', youTap: 'Con chọn âm', eachSound: 'Mình nghe từng âm nhé.',
    first: 'Âm đầu tiên là', next: 'Âm tiếp theo là', last: 'Âm cuối cùng là', redo: 'Con ghép tiếp nhé.', askSpell: 'Con chọn cách viết đúng nhé.', whySpell: 'Con biết vì mỗi âm viết bằng một chữ.', end: 'Con giỏi quá! Con ghép âm tiếng Anh hay lắm!',
  };
  const Q = {                                                              // câu mới
    job: 'Con làm trưởng ghép toa giúp bác nhé!', boo: 'Phù! Tớ thổi bay hết toa rồi nè!', rule: 'Khách chỉ lên tàu ghép đúng tên mình.',
    who: 'Ghép ba âm lại là bạn nào?', here: 'Đây là', can: 'Mình cần âm', join: 'Con nối ba toa theo thứ tự nhé.', join1: 'Con nối ba toa nhé. Có toa thừa đó.',
    ride: 'Con lái tàu đưa khách đi ăn kem nhé.', home: 'Ăn kem xong rồi. Con lái tàu về ga nhé.', wait: 'Đợi tớ với!',
    tick: 'Mỗi tấm vé kêu ba âm.', tick2: 'Con mang vé tới đúng bạn nhé.', miss1: 'Tàu của bạn này thiếu một toa.', miss2: 'Tàu của bạn này thiếu hai toa.', add: 'Con tìm toa nối vào cho đủ nhé.', gap: 'Tàu vẫn còn thiếu toa.',
    bad: 'Khói nối nhầm một toa rồi.', swap: 'Con cẩu toa sai lên, rồi nối toa đúng nhé.', full: 'Con cẩu một toa lên trước nhé.',
    post: 'Con chạy tới từng cột còi để nghe nhé.', choke: 'Khói chui vào còi, nên mất âm ở giữa.', choke2: 'Con nghe âm đầu và âm cuối. Đó là bạn nào?',
    read: 'Mỗi tàu ghi tên một bạn.', read2: 'Con đọc chữ, rồi đưa bạn tới đúng tàu nhé.', rev: 'Đầu tàu quay sang bên phải rồi.', rev2: 'Con nối âm cuối cùng trước nhé.', fake: 'Khói nặn thêm hai tàu giả.',
    sad: 'Tàu chạy là tớ bị rớt lại phía sau.', sad2: 'Nên tớ mới tháo toa cho tàu đứng yên.', seat: 'Mình ghép toa này cho Khói ngồi nhé.', yes: 'Tớ có chỗ ngồi rồi! Cám ơn cậu!',
  };
  const LEAD = [P.first, P.next, P.last];

  // ---------- mười hai vị khách, mặt nhìn về phía nam (+z)
  const eyes = (p, y, z, d = .21, r = .1) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .035, y + .045, z + r * .75, r * .36, '#ffffff', { seg: 5, flat: 1 }); } };
  const beast = (p, c, o = {}) => {
    for (const x of [-.32, .32]) for (const z of [-.5, .32]) { p.cyl(x, 0, z, .17, .55, o.leg || c, { seg: 8 }); p.ball(x, .1, z + .06, .19, o.paw || o.leg || c, { seg: 7, sy: .6 }); }
    p.ball(0, .8, -.12, .57, c, { sz: 1.3, seg: 12 }); p.ball(0, .72, .3, .36, o.belly || '#fff3df', { seg: 9 }); p.ball(0, 1.5, .42, .6, c, { seg: 14 }); p.ball(0, 1.33, .88, .26, o.muz || '#fff3df', { sz: .75, sy: .75, seg: 10 }); if (o.nose !== 0) p.ball(0, 1.43, 1.07, .09, o.nose || INK, { seg: 7 }); eyes(p, 1.62, .94, .23, .105);
    for (const s of [-1, 1]) p.ball(s * .42, 1.38, .82, .1, '#ff9fb2', { seg: 6, sz: .4 });
  };
  const wheel3 = (p, x, y, z, r, c = CREAM) => { p.cyl(x, y, z - .1, r, .2, INK, { rx: PI / 2, seg: 14 }); p.cyl(x, y, z + .08, r * .55, .06, c, { rx: PI / 2, seg: 10 }); };
  const D = {
    cat: p => { beast(p, '#ffa63d', { nose: '#ff6f8a' }); for (const s of [-1, 1]) { p.cone(s * .36, 1.93, .36, .22, .5, '#ffa63d', { seg: 4, rz: -s * .2 }); p.cone(s * .36, 1.95, .44, .12, .34, '#ff9fb8', { seg: 4, rz: -s * .2 }); for (const k of [0, 1]) p.box(s * .5, 1.28 + k * .12, .92, .46, .03, .03, INK, { rz: s * (k ? .14 : -.08) }); } for (const x of [-.16, 0, .16]) p.box(x, 1.95, .72, .08, .2, .07, '#d9761a', { rx: -.8 }); for (let i = 0; i < 6; i++) p.ball(.62 + Math.sin(i * .9) * .16, .75 + i * .21, -.75, .13, i > 4 ? '#fff3df' : '#ffa63d', { seg: 7 }); },
    dog: p => { beast(p, '#c98a4b'); for (const s of [-1, 1]) p.ball(s * .66, 1.4, .4, .23, '#6f4326', { sy: 2.1, seg: 9 }); p.ball(.25, 1.66, .88, .2, '#6f4326', { seg: 8, sz: .35 }); eyes(p, 1.64, .98, .23, .105); p.box(0, 1.02, 1.03, .2, .27, .07, '#ff6f8a'); p.ring(0, 1.08, .3, .45, .08, '#2f7bf0', { rx: PI / 2, seg: 14 }); p.ball(0, .98, .76, .11, GOLD, { seg: 7 }); p.ball(.5, 1.2, -.85, .12, '#6f4326', { sy: 2.8, seg: 7, rz: -.6 }); },
    pig: p => { beast(p, '#ffa3ba', { muz: '#ff7f9f', nose: 0, belly: '#ffc4d2', paw: '#c8607d' }); p.cyl(0, 1.33, .98, .25, .16, '#ff7f9f', { rx: PI / 2, seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .09, 1.34, 1.15, .055, '#9c3850', { seg: 6 }); p.cone(s * .36, 1.92, .42, .22, .36, '#ff7f9f', { seg: 4, rz: -s * .45 }); } p.ring(.55, 1, -.75, .15, .055, '#ff7f9f', { seg: 10 }); },
    fox: p => { beast(p, '#ff7426', { muz: '#ffffff', leg: '#4d2c20', belly: '#ffffff' }); for (const s of [-1, 1]) { p.cone(s * .37, 1.9, .34, .26, .78, '#ff7426', { seg: 4, rz: -s * .16 }); p.cone(s * .4, 2.38, .34, .1, .3, '#4d2c20', { seg: 4, rz: -s * .16 }); p.ball(s * .36, 1.4, .76, .24, '#ffffff', { seg: 8, sz: .6 }); } p.cone(0, 1.28, .95, .2, .42, '#ffffff', { seg: 8, rx: PI / 2 }); p.ball(0, 1.32, 1.36, .1, INK, { seg: 7 }); p.ball(.8, .95, -.7, .34, '#ff7426', { sy: 1.8, seg: 10, rz: -.35 }); p.ball(1, 1.5, -.7, .25, '#ffffff', { sy: 1.3, seg: 9, rz: -.35 }); },
    hen: p => { for (const s of [-1, 1]) { p.cyl(s * .22, 0, 0, .07, .5, '#ff9a2e', { seg: 6 }); p.box(s * .22, 0, .14, .3, .07, .4, '#ff9a2e'); } p.ball(0, .95, 0, .7, '#ffffff', { sz: 1.15, seg: 13 }); p.ball(0, 1.72, .34, .43, '#ffffff', { seg: 12 }); p.cone(0, 1.68, .7, .15, .38, '#ff9a2e', { seg: 6, rx: PI / 2 }); eyes(p, 1.84, .68, .19, .085); for (let i = 0; i < 3; i++) p.ball(0, 2.2 - Math.abs(i - 1) * .07, .16 + i * .2, .17, '#e8323f', { seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .08, 1.44, .74, .1, '#e8323f', { seg: 6, sy: 1.5 }); p.ball(s * .66, 1, -.05, .34, '#ece2d0', { sz: 1.4, seg: 8 }); } for (let i = -1; i < 2; i++) p.ball(i * .2, 1.5, -.75, .2, '#ece2d0', { sy: 2, seg: 7, rz: -i * .3 }); },
    sun: p => { p.ball(0, 1.12, 0, .72, '#ffd02e', { seg: 16 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(Math.sin(a) * .82, 1.12 + Math.cos(a) * .82, 0, .18, i % 2 ? .34 : .48, '#ff9320', { seg: 5, rz: -a }); } eyes(p, 1.27, .64, .24, .1); for (const s of [-1, 1]) p.ball(s * .43, 1.02, .55, .12, '#ff9f6b', { seg: 7, sz: .4 }); for (let i = -2; i < 3; i++) p.ball(i * .11, .88 + i * i * .028, .67, .055, '#a8434f', { seg: 5 }); },
    bus: p => { p.soft(0, .32, 0, 2.7, 1.5, 1.1, '#ffc21f', { b: .2 }); p.box(0, 1.66, 0, 2.3, .14, .9, '#e59e00'); for (let i = 0; i < 4; i++) p.box(-1.02 + i * .5, 1.05, .53, .4, .48, .07, '#a9e4ff'); p.box(1, .5, .53, .42, 1.05, .07, '#7fd0f5'); p.box(0, .74, .55, 2.6, .12, .05, INK); wheel3(p, -.78, .34, .5, .36); wheel3(p, .5, .34, .5, .36); p.ball(-1.35, .75, .3, .14, '#fffbd6', { seg: 7 }); p.box(-1.3, .4, 0, .16, .2, 1, '#5b6478'); },
    cup: p => { p.cyl(0, .1, 0, .6, 1.35, '#2f9ff0', { r2: .84, seg: 20 }); p.cyl(0, .55, 0, .715, .26, '#ffffff', { r2: .765, seg: 20 }); p.cyl(0, 1.42, 0, .88, .1, '#ffffff', { seg: 20 }); p.cyl(0, 1.48, 0, .72, .07, '#7a4a2b', { flat: 1, seg: 18 }); p.ring(.98, .82, 0, .4, .12, '#2f9ff0', { seg: 14 }); p.cyl(0, .02, 0, 1.15, .1, '#ffffff', { seg: 20 }); },
    bed: p => { p.box(0, .3, 0, 2.6, .32, 1.4, '#a8683c'); p.soft(0, .58, 0, 2.45, .34, 1.32, '#ffffff', { b: .12 }); p.soft(.4, .68, .02, 1.65, .4, 1.42, '#4d9dff', { b: .14 }); for (let i = 0; i < 3; i++) p.ball(-.05 + i * .48, .9, .73, .1, GOLD, { seg: 6, sz: .4 }); p.soft(-.82, .9, 0, .55, .3, .95, '#ffe08a', { b: .12 }); p.box(-1.32, 0, 0, .18, 1.75, 1.5, '#8a5a34'); p.box(1.32, 0, 0, .18, 1.1, 1.5, '#8a5a34'); for (const s of [-1, 1]) p.ball(-1.32, 1.8, s * .66, .14, GOLD, { seg: 7 }); },
    map: p => { for (let i = 0; i < 4; i++) p.box(-1.02 + i * .68, .03, -.05, .82, 1.9, .06, '#b5622d', { ry: i % 2 ? .3 : -.3 }); for (let i = 0; i < 4; i++) p.box(-1.02 + i * .68, .15, 0, .74, 1.65, .06, i % 2 ? '#fffbe8' : '#ffe6a6', { ry: i % 2 ? .3 : -.3 }); p.ball(-.95, 1.35, .12, .3, '#66c95a', { sz: .18, seg: 9 }); p.ball(.35, .6, .12, .34, '#4db8f0', { sz: .18, seg: 9 }); p.ball(1, 1.35, .12, .24, '#66c95a', { sz: .18, seg: 8 }); for (let i = 0; i < 5; i++) p.box(-.95 + i * .32, .6 + Math.sin(i * 1.2) * .16 + i * .05, .2, .18, .08, .05, RED, { rz: .4 }); for (const r of [.8, -.8]) p.box(.95, .78, .2, .5, .13, .06, RED, { rz: r }); },
    hat: p => { p.cyl(0, .25, 0, 1.3, .12, '#f7cf62', { seg: 24 }); p.ring(0, .31, 0, 1.28, .07, '#e0ac3c', { rx: PI / 2, seg: 24 }); p.ball(0, .4, 0, .78, '#ffdc78', { sy: 1.15, seg: 16 }); p.cyl(0, .38, 0, .82, .28, '#ff4f86', { seg: 20 }); for (const s of [-1, 1]) p.ball(.4 + s * .2, .58, .74, .2, '#ff4f86', { seg: 8, sz: .5 }); p.ball(.4, .58, .82, .11, '#ffffff', { seg: 7 }); },
    pen: p => { // bút bi to đang viết trên tờ giấy
      const a = -.62, at = u => [Math.sin(-a) * u - .75, Math.cos(a) * u + .14], c = (u, r, h, k, o = {}) => { const [x, y] = at(u); p.cyl(x, y, .1, r, h, k, { rz: a, seg: 14, ...o }); };
      p.box(-.1, 0, .1, 2.3, .07, 1.5, '#ffffff'); p.box(-.1, -.02, .1, 2.42, .06, 1.62, '#9fb4d6'); for (let i = 0; i < 9; i++) p.ball(-1 + i * .13, .09, .45 + Math.sin(i * 1.5) * .12, .07, '#2f6bf0', { seg: 5, sy: .5 });
      c(0, .05, .5, '#c3ccd9', { r2: .27 }); c(0, .06, .14, INK, { r2: .09 }); c(.48, .29, .12, GOLD); c(.58, .3, 1.05, '#ff5a4d'); c(1.6, .33, .13, GOLD); c(1.7, .32, .62, '#c9302a'); c(2.3, .13, .22, INK); { const [x, y] = at(1.45); p.box(x, y, .42, .12, .8, .09, GOLD, { rz: a }); }
    },
  };
  const SEAT = { cup: [1.45, 0], bed: [1.02, 0], bus: [1.75, 0], hat: [0, 1.75] };      // [độ cao Khói ngồi, độ cao của vật]: riêng mũ thì Khói đội

  // ---------- bé Khói: cụm khói tím nhạt, mắt to, khăn đỏ, đuôi cong
  const khoi = p => {                                                       // dưới 900 tam giác: khung dùng luôn hình này làm quái
    for (const [x, y, z, r, q] of [[0, 1.25, 0, .72, 10], [-.56, 1.05, -.05, .48, 7], [.56, 1.05, -.05, .48, 7], [-.35, 1.7, -.05, .43, 7], [.32, 1.75, -.05, .46, 7], [0, .7, 0, .5, 7], [.24, .34, -.05, .33, 6], [.62, .24, -.05, .2, 6]]) p.ball(x, y, z, r, '#cfc2f7', { seg: q, top: '#efe9ff' });
    p.ball(.12, 2.24, 0, .24, '#e6deff', { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .27, 1.42, .6, .23, '#ffffff', { seg: 7, sz: .55 }); p.ball(s * .24, 1.4, .72, .12, INK, { seg: 5, sz: .5 }); p.cyl(s * .54, 1.12, .56, .13, .05, '#ff9fc4', { rx: PI / 2, seg: 6 }); } p.ball(0, 1.08, .69, .16, '#a8234f', { seg: 5, sy: .8, sz: .4 });
    p.cyl(0, .66, 0, .56, .2, RED, { r2: .62, seg: 10 }); p.box(.3, .36, .5, .2, .42, .08, RED, { rz: .2 });
  };
  const floaty = p => p.part(0, 0, 0, khoi, (g, t) => { g.position.y = .25 + Math.sin(t * 2.4) * .18; g.rotation.z = Math.sin(t * 1.7) * .09; });

  // ---------- tàu: đầu tàu hướng +z, toa chữ và toa khách nằm dọc trục x, đầu quay về -x
  const loco = (p, wheel) => {
    p.box(0, .5, 0, 1.9, .3, 4.2, NAVY); p.cyl(0, 1.42, -.1, .8, 2.05, TEAL, { rx: PI / 2, seg: 16 }); for (const z of [.4, 1.2]) p.cyl(0, 1.42, z, .83, .13, GOLD, { rx: PI / 2, seg: 16 }); p.cyl(0, 1.42, 1.85, .88, .25, RED, { rx: PI / 2, seg: 16 }); p.cyl(0, 1.42, 2.08, .74, .06, CREAM, { rx: PI / 2, seg: 16 });
    for (const s of [-1, 1]) { p.ball(s * .28, 1.62, 2.16, .17, INK, { seg: 8, sz: .5 }); p.ball(s * .46, 1.28, 2.14, .12, '#ff9fb2', { seg: 7, sz: .4 }); } for (let i = -2; i < 3; i++) p.ball(i * .12, 1.12 + i * i * .035, 2.16, .06, '#a8434f', { seg: 5 });
    p.cyl(0, 2.1, 1.3, .26, .5, NAVY, { seg: 10 }); p.cyl(0, 2.55, 1.3, .3, .5, RED, { r2: .58, seg: 12 }); p.cyl(0, 3.02, 1.3, .62, .1, GOLD, { seg: 12 }); p.ball(0, 2.25, .45, .3, GOLD, { seg: 9 });
    p.box(0, .8, -1.1, 1.9, .25, 1.9, RED); for (const s of [-1, 1]) p.box(s * .92, .8, -1.1, .12, .9, 1.9, RED); p.box(0, .8, -2.02, 1.9, .7, .12, RED); p.box(0, .8, -.18, 1.9, .95, .14, RED); p.box(0, 1.72, -.18, 2, .1, .24, GOLD);
    p.box(0, .28, 2.25, 1.8, .35, .3, GOLD); p.box(0, .42, -2.3, .22, .16, .5, NAVY); for (const s of [-1, 1]) for (const z of [1.3, .1, -1.3]) wheel(s * .98, z, .5, GOLD);
  };
  const locoP = p => loco(p, (x, z, r, c) => { p.cyl(x - .13, r, z, r, .26, NAVY, { rz: -PI / 2, seg: 14 }); p.cyl(x + (x > 0 ? .1 : -.2), r, z, r * .6, .1, c, { rz: -PI / 2, seg: 9 }); });
  C.car({ id: 'tauchu', name: 'Tàu chữ', icon: '🚂', speed: 15, seat: [0, .55, -.72], seat2: [0, .55, -1.6], build: loco });
  const base = (p, c) => { p.box(0, .42, 0, 3.2, .22, 1.7, NAVY); for (const s of [-1, 1]) { p.box(s * 1.72, .44, 0, .5, .14, .2, NAVY); for (const k of [-1, 1]) wheel3(p, s * 1, .38, k * .82, .38, c); } };
  const wagon = (l, c = SKIN[l.charCodeAt(0) % 5]) => p => {               // toa chữ: bảng chữ to quay về nam, hai mắt trên nóc
    base(p, GOLD); p.soft(0, .62, 0, 3.1, 1.75, 1.75, c, { b: .22 }); p.box(0, 2.3, 0, 3.2, .14, 1.85, GOLD); p.sign(0, .74, .95, l, { w: 1.9, h: 1.46, bg: '#fffaf0', fg: VOW.includes(l) ? '#e8457a' : INK, frame: GOLD });
    for (const s of [-1, 1]) { p.ball(s * .4, 2.56, .5, .25, '#ffffff', { seg: 9 }); p.ball(s * .38, 2.58, .71, .11, INK, { seg: 7 }); }
  };
  const flat = p => { base(p, CREAM); p.box(0, .64, 0, 3.2, .2, 1.8, '#c98a4b'); for (const s of [-1, 1]) { p.box(s * 1.55, .8, 0, .12, .34, 1.8, GOLD); } p.box(0, .8, -.85, 3.2, .34, .1, GOLD); };
  const hole = p => { p.box(0, .1, 0, 3.1, .1, 1.7, '#ffe48a', { flat: 1 }); for (const s of [-1, 1]) { p.box(s * 1.5, .1, .8, .14, 1.9, .14, GOLD); } p.box(0, 1.9, .8, 3.14, .14, .14, GOLD); p.sign(0, .45, .82, '?', { w: 1.5, h: 1.3, bg: 'none', fg: '#c98a1b', board: false }); };
  const rails = p => { for (let i = 0; i < 16; i++) p.slab(-11.2 + i * 1.5, 0, .5, 2.7, '#c08a5a', .05); for (const s of [-1, 1]) p.slab(0, s * .85, 23.4, .18, '#8f9bb3', .09); };
  const crane = p => { p.box(-.15, 0, -.1, 1.5, .32, 1.1, NAVY); p.soft(-.3, .3, -.1, 1, .7, .9, GOLD, { b: .1 }); p.box(-.3, .5, .36, .6, .34, .05, '#a9e4ff'); p.cyl(-.1, .85, -.1, .12, 1.35, RED, { seg: 8, rz: -.75 }); p.cyl(.82, 1, -.1, .035, .85, INK, { seg: 5 }); p.ring(.82, .84, -.1, .17, .06, INK, { seg: 9 }); };   // xe cẩu nhỏ, có móc
  const ticket = w => p => { p.soft(0, .1, 0, 2.3, 1.25, .16, GOLD, { b: .07 }); for (const k of [0, 1]) p.sign(0, .24, k ? -.1 : .1, w, { w: 2, h: .96, bg: '#fffaf0', fg: INK, board: false, ry: k * PI }); for (const s of [-1, 1]) p.ball(s * 1.12, .72, 0, .16, CREAM, { seg: 7 }); };
  const cot = p => { p.cyl(0, 0, 0, .55, .25, NAVY, { seg: 14 }); p.cyl(0, .2, 0, .13, 2.1, CREAM, { seg: 8 }); p.cyl(0, 2.4, -.5, .22, 1.1, GOLD, { r2: .85, rx: PI / 2 - .1, seg: 18 }); p.cyl(0, 2.29, .57, .66, .06, '#8a4b12', { rx: PI / 2 - .1, seg: 18, flat: 1 }); p.ball(0, 2.29, .6, .2, RED, { seg: 9 }); };
  const heart = p => { const c = '#ff5d8f'; for (const s of [-1, 1]) p.ball(s * .33, .3, 0, .42, c, { seg: 10, sz: .5 }); p.raw(new p.T.ConeGeometry(.7, .95, 12).rotateX(PI), 0, -.32, 0, 1, 1, .42, c); };
  const cloud = p => { for (const [x, y, r] of [[0, 0, .6], [.5, -.1, .42], [-.5, -.05, .45], [.1, .4, .4]]) p.ball(x, y, 0, r, '#e6deff', { seg: 8, flat: 1 }); };
  const spell = w => `<span style="font-size:76px;letter-spacing:4px">${[...w].map(l => VOW.includes(l) ? `<span style="color:#e8457a">${l}</span>` : l).join('')}</span>`;
  const mini = p => p.at(0, .1, 0, -PI / 2, locoP, .85), stand = w => p => p.at(0, .14, 0, 0, D[w], 1.12);

  async function steps(m, lv) {
    const TR = C.blocks.train, IC = C.blocks.icecream, L1 = lv === 1, me = C.player, hold = () => { if (!me.frozen) C.freeze(true); }, free = () => { m.shot(null); while (me.frozen) C.freeze(false); };
    let B, cx, bz, y, crew = [];
    const at = b => { B = b; cx = b.x; bz = b.z; m.at = { x: cx, z: bz + 9.6 }; }, VIEW = () => ({ x: cx, z: bz + 5, y: 1.5, yaw: 0, dist: 23, pitch: .62 });

    // ---------- chọn từ: không từ nào làm đáp án hai lần
    const apart = l => l.every((a, i) => l.every((b, j) => i === j || diffs(a, b).length === 3));
    let seat, trio, rest; for (let k = 0; k < 600; k++) { const pool = L1 ? EASY : WORDS, c = one(pool); seat = one(L1 ? ['cup', 'hat', 'bus'] : ['cup', 'hat', 'bus', 'bed']); trio = L1 ? any(pool, 3) : [c, ...NEAR[c]]; rest = any(pool.filter(w => w !== seat && !trio.includes(w)), 9); if (!trio.includes(seat) && (!L1 || apart(trio))) break; }
    trio = G.shuffle([...trio]); const word = () => rest.shift(), far3 = w => { let r; for (let k = 0; k < 500; k++) { r = [w, ...any(WORDS.filter(x => x !== w), 2)]; if (apart(r)) break; } return r; };
    // chữ nhiễu lấy từ bảng viết sai của bài cũ, thiếu thì thêm chữ khác hẳn
    const bads = (w, n, kind) => { const ok = l => !w.includes(l) && (!kind || VOW.includes(l) === (kind === 'v')), a = L1 ? [] : [...new Set(MISS[w].flatMap(x => diffs(x, w).map(i => x[i])))].filter(ok), GR = ['bpdt', 'mn', 'cg', 'sxf', 'aeiou'], near = l => [...w].some(q => GR.some(g => g.includes(q) && g.includes(l))), b = G.shuffle(Object.keys(SND)).filter(l => ok(l) && l !== 'x' && !a.includes(l) && (kind === 'v' || !near(l))); return [...any(a, a.length), ...b].slice(0, n); };

    // ---------- hiệu ứng
    const hop = (r, h = .7) => { if (!r) return; const y0 = r.y0; bg(m.tween(330, u => { r.g.position.y = y0 + Math.sin(u * PI) * h; })); };
    const poof = (x, h, z, s = 1) => { const c = m.prop(cloud, x, h, z, { shadow: false }); bg(m.tween(700, u => { c.g.position.y = h + u * 1.8; c.g.scale.setScalar(Math.max(.01, s * (.4 + u) * (1 - u * u * .9))); }).then(() => c.remove())); };
    const put = (r, x, h, z, ms, arc = 0) => { if (ms) return r.move(x, h, z, ms, arc); r.x = x; r.z = z; r.y0 = h + .14; r.g.position.set(x, r.y0, z); };

    // ---------- đoàn tàu trên sân. right: đầu tàu đứng bên phải
    const Train = right => {
      const t = { SL: (right ? [-4.2, -.2, 3.8] : [-3.8, .2, 4.2]).map(x => cx + x), px: cx + (right ? -8.4 : 8.4), z: bz + .9, cars: [null, null, null], pax: null }, all = [];
      const add = (...a) => { const r = m.prop(...a); all.push(r); return r; };
      add(rails, cx, 0, t.z, { shadow: false }); t.head = add(locoP, cx + (right ? 8.6 : -8.6), 0, t.z, { ry: right ? PI / 2 : -PI / 2, shadow: false }); t.flat = add(flat, t.px, 0, t.z, { shadow: false });
      t.car = (l, x, z, h = 0) => add(wagon(l), x, h, z, { shadow: false });
      t.set = w => { t.clear(); [...w].forEach((l, i) => { if (l !== '_') t.cars[i] = t.car(l, t.SL[i], t.z); }); };
      t.clear = () => { t.cars.forEach(c => c && c.remove()); t.cars = [null, null, null]; };
      t.guest = w => { if (t.pax) t.pax.remove(); t.pax = w ? add(D[w], t.px, .72, t.z, { shadow: false }) : null; };
      t.toot = () => { hop(t.head, .35); poof(t.head.x + (right ? 1.3 : -1.3), 3.3, t.z, .8); };
      t.kill = () => all.splice(0).forEach(r => r.remove());
      return t;
    };
    // còi kêu từng âm: toa thứ mấy nhún theo âm thứ mấy
    const blow = async (w, gap = 200, skip = -1) => { for (let i = 0; i < 3; i++) { if (i === skip) { poof(y.SL[1], 2.4, y.z + 1, 1.5); G.sfx('pop'); await m.nap(500); continue; } y.toot(); hop(y.cars[i]); await m.say(S(w[i])); await m.nap(gap); } };
    const tell = async (w, whole) => { await m.say(P.slow); await blow(w, 450); if (whole) await m.say(EN(w)); };
    const yay = async w => { y.toot(); y.cars.forEach(c => hop(c, .4)); hop(y.pax, 1.3); G.sfx('star'); await m.say(EN(w)); };
    // giảng: bạn con chọn khác ở âm nào, từ mình cần là âm nào
    const why = (x, w, k = diff(x, w)) => m.say(k === 0 ? [Q.here, EN(x), P.starts, S(x[0]), P.need, S(w[0])] : [Q.here, EN(x), LEAD[k], S(x[k]), Q.can, S(w[k])]);
    // khách chạy tới đứng đợi ở mép sân
    const SIDE = [[-11.7, 1.6], [11.7, 3.4], [11.7, 7]], ride = async w => { crew.push(w); y.guest(null); const s = m._last, r = m.prop(D[w], s.x, .2, s.z, { sr: .9 }); s.pad.g.visible = false; await r.move(y.px, .72, y.z, 900, 2.6); y.pax = r; };
    const aside = () => { if (!y.pax) return; const [a, b] = SIDE[(crew.length - 1) % 3], r = y.pax; y.pax = null; stood.push({ w: crew[crew.length - 1], r }); bg(r.move(cx + a, 0, bz + b, 700, 1.5)); };

    // ---------- NGHE ÂM, ĐI TỚI ĐÚNG KHÁCH. kind: '' còi tàu kêu; 'post' chạy tới từng cột còi; 'choke' còi mất âm giữa
    const call = async (w, kind) => {
      const opts = L1 ? far3(w) : [w, ...NEAR[w]], post = [];
      if (kind === 'post') { hold(); [-7, 0, 7].forEach(x => post.push(m.prop(cot, cx + x, 0, bz + 5.2, { sr: .7 }))); m.shot(VIEW()); await m.say(Q.post); C.freeze(false); for (let i = 0; i < 3; i++) { await m.go({ x: post[i].x, z: bz + 8 }, { r: 1.7, icon: '🔔' }); hold(); hop(post[i]); poof(post[i].x, 2.6, post[i].z + .6, .8); await m.say(S(w[i])); C.freeze(false); } post.forEach(p => p.remove()); }
      y.set(L1 ? w : '   ');
      stood.forEach(q => { if (q.r && opts.includes(q.w)) { poof(q.r.x, 1, q.r.z); q.r.remove(); q.r = null; } });      // không để hai bạn giống nhau trên sân
      await m.choose({ key: (kind || 'nghe') + '-' + w, label: kind === 'choke' ? `Nghe ${w[0]}-?-${w[2]}, tìm ${w}` : `Nghe ${[...w].join('-')}, tìm ${w}`, skill: 'ph.ghep', shot: VIEW(), options: opts.map(x => ({ ok: x === w, w: x, y: .7, build: stand(x) })), reask: P.reask,
        ask: async again => { if (kind === 'choke') { if (!again) await m.say(Q.choke); await blow(w, 300, 1); return m.say(Q.choke2); } if (kind !== 'post' && !again) await m.say(P.listen); await blow(w); await m.say(Q.who); },
        explain: async o => { if (kind === 'choke') { await why(o.w, w, o.w[0] === w[0] ? 2 : 0); return blow(w, 400, 1); } await why(o.w, w); await tell(w); }, brief: () => tell(w, true), after: async () => { y.set(w); await Promise.all([ride(w), yay(w)]); } });
      aside();
    };

    // ---------- NỐI TOA THEO THỨ TỰ: đi tới toa nào, toa đó lăn vào nối với đầu tàu. o: { bad: chữ thừa, rev: nối từ toa cuối, ask, label }
    const join = async (w, o = {}) => {
      const slot = i => (o.rev ? 2 - i : i), bad = o.bad || []; y.set('___'); y.guest(w); const spot = m.prop(hole, y.SL[slot(0)], 0, y.z, { shadow: false });
      const hear = () => m.say([P.eachSound, ...snd(w)]);
      await m.order({ key: (o.rev ? 'lui-' : 'noi-') + w, label: (o.rev ? 'Nối toa từ cuối: ' : 'Nối toa: ') + w, skill: 'ph.xep', shot: VIEW(), lift: false, reask: P.redo, items: [...[...w].map((l, i) => ({ l, pos: slot(i) })), ...bad.map(l => ({ l }))].map(x => ({ ...x, y: 1, build: p => p.at(0, .12, 0, 0, wagon(x.l), .92) })),
        ask: async again => (again ? m.say([P.hearWord, EN(w), ...(o.rev ? [Q.rev2] : [])]) : m.say(o.ask || [P.hearWord, EN(w), bad.length ? Q.join1 : Q.join])),
        explain: async (x, i) => { await m.say([P.youTap, S(x.l)]); await hear(); await m.say([LEAD[slot(i)], S(w[slot(i)])]); }, brief: (x, i) => m.say([LEAD[slot(i)], S(w[slot(i)])]),
        placed: async (x, i) => { const s = m._last, k = slot(i), c = y.car(x.l, s.x, s.z, .1); s.pad.g.visible = false; y.cars[k] = c; if (i < 2) spot.g.position.x = y.SL[slot(i + 1)]; else spot.g.visible = false; await Promise.all([c.move(y.SL[k], 0, y.z, 750, .9), m.say(S(x.l))]); G.sfx('pop'); hop(y.head, .2); }, after: () => yay(w) });
      spot.remove(); crew.push(w); if (!o.keep) aside();
    };

    // ---------- SỬA TÀU: start là chữ đang có ('_' là chỗ trống), spare là các toa rời. Cần cẩu nhấc toa ra được
    const repair = async (w, start, spare, o) => {
      const cur = [...start], fix = [...start].map((l, i) => l === '_'), open = o.swap ? [0, 1, 2] : [0, 1, 2].filter(i => fix[i]), org = [null, null, null], up = [false, false, false], sp = [], holes = []; y.clear(); y.guest(w);
      const n = spare.length, gx = n > 3 ? 5 : 6, rz = bz + 8.8, slotOf = s => sp.findIndex(q => q.at === s), paint = () => holes.forEach((h, i) => { if (h) h.g.visible = cur[i] === '_'; });
      const back = (q, ms) => { cur[q.at] = '_'; q.at = -1; return put(q.r, q.x, .1, rz, ms, .8); }, lift = (i, v, ms) => { up[i] = v; cur[i] = v ? '_' : start[i]; return put(org[i], y.SL[i], v ? 3 : 0, y.z, ms); }, place = (q, ms) => { const i = cur.indexOf('_'); q.at = i; cur[i] = q.l; const r = put(q.r, y.SL[i], 0, y.z, ms, .9); paint(); return r; };
      const reset = () => { sp.forEach(q => { if (q.at >= 0) back(q, 0); }); org.forEach((r, i) => { if (r && up[i]) lift(i, false, 0); }); paint(); };
      const lever = async i => { G.sfx('pop'); const k = slotOf(i); if (k >= 0) await back(sp[k], 500); else if (org[i] && up[i]) await lift(i, false, 450); else if (org[i]) { for (const j of open) if (j !== i && up[j]) { const q = slotOf(j); if (q >= 0) await back(sp[q], 350); await lift(j, false, 300); } await lift(i, true, 500); } else G.sfx('wrong'); paint(); };
      await m.make({ key: (o.swap ? 'nham-' + start + '-' : 'thieu-' + start.replace(/_/g, '0') + '-') + w, label: o.swap ? `Tàu ghi ${start}, sửa thành ${w}` : `Tàu ghi ${start.replace(/_/g, '?')}, nối cho đủ ${w}`, skill: 'ph.xep', okAt: [8.8, 3.4], shot: { x: 0, z: -4.2, y: 1.4, dist: 23.5, pitch: .72 },
        build: api => {
          cur.forEach((l, i) => { if (l !== '_') { org[i] = y.car(l, y.SL[i], y.z); } if (open.includes(i)) { holes[i] = api.prop(hole, y.SL[i] - api.at.x, 0, y.z - api.at.z, { shadow: false }); api.pad(y.SL[i] - api.at.x, bz + 4 - api.at.z, '', () => lever(i), { build: q => q.at(0, .1, 0, 0, crane), color: '#ffb98a', y: .4, cau: i }); } });
          G.shuffle([...spare]).forEach((l, i) => { const x = cx + (i - (n - 1) / 2) * gx, q = { l, x, at: -1, r: y.car(l, x, rz, .1) }; sp.push(q); api.pad(x - api.at.x, rz - api.at.z, '', async s => { if (q.at >= 0) return; if (!cur.includes('_')) { s.shake(); G.sfx('wrong'); return m.say(Q.full); } await Promise.all([place(q, 650), m.say(S(l))]); }, { y: 1, color: '#8fd3ff', l }); }); paint();
        },
        check: () => cur.join('') === w || cur.join(''), reset, wrong: () => { reset(); if (!o.swap) while (cur.includes('_')) place(sp.find(q => q.at < 0 && q.l !== w[cur.indexOf('_')]), 0); },
        solve: async fast => { reset(); for (const i of [0, 1, 2]) if (cur[i] !== w[i]) { if (org[i]) { await lift(i, true, fast ? 0 : 700); paint(); } await place(sp.find(q => q.l === w[i] && q.at < 0), fast ? 0 : 900); if (!fast) await m.say(S(w[i])); } },
        ask: again => m.say(again ? [P.hearWord, EN(w), P.eachSound, ...snd(w)] : [P.hearWord, EN(w), ...o.ask]), reask: P.redo,
        explain: async r => { const g = r.indexOf('_'), k = g >= 0 ? g : diff(r, w); await m.say(g >= 0 ? Q.gap : [P.youTap, S(r[k])]); await m.say([LEAD[k], S(w[k])]); }, brief: () => m.say([P.eachSound, ...snd(w), EN(w)]),
        after: async () => { y.cars = [0, 1, 2].map(i => { const k = slotOf(i); return k >= 0 ? sp[k].r : org[i]; }); await yay(w); sp.forEach(q => { if (q.at < 0) { poof(q.x, 1, rz); q.r.remove(); } }); org.forEach((r, i) => { if (r && up[i]) { poof(r.x, 3.4, r.z); r.remove(); } }); } });
      holes.forEach(h => h && h.remove()); crew.push(w); if (!o.keep) aside();
    };

    // ---------- VÉ BIẾT KÊU: mang vé tới đúng khách; mức 3 đưa khách tới tàu ghi đúng tên
    const tickets = async () => {
      y.set('   ');
      if (lv < 3) {
        const two = trio.slice(0, 2);
        await m.sort({ key: 've-' + two.join('-'), label: `Nghe vé ${two.join(', ')}, đưa đúng khách`, skill: 'ph.ghep', shot: VIEW(), bins: G.shuffle([...trio]).map(x => ({ id: x, y: .7, build: stand(x) })), items: two.map(x => ({ bin: x, build: ticket(L1 ? x : '🔔 🔔 🔔') })), ask: [Q.tick, Q.tick2], show: it => blow(it.bin), reask: P.reask,
          explain: async (it, b) => { await why(b.id, it.bin); await tell(it.bin); }, brief: it => tell(it.bin, true), placed: async it => { hop(m._last.pad, 1.2); await m.say(EN(it.bin)); } });
        crew.push(...two);
      } else {
        const got = [], stick = () => got.forEach(q => { if (q.on) { q.r.x = q.s.x + .9; q.r.z = q.s.z - .1; q.r.g.position.x = q.r.x; q.r.g.position.z = q.r.z; } }); C.W.ticks.add(stick); m.clean(() => C.W.ticks.delete(stick));      // các tàu đổi chỗ thì bạn đã lên tàu đi theo
        await m.sort({ key: 'doctau-' + trio.join('-'), label: `Đọc tên tàu ${trio.join(', ')}`, skill: 'ph.xep', shot: VIEW(), gap: 7, bins: G.shuffle([...trio]).map(x => ({ id: x, html: spell(x), y: 2.75, build: mini })), items: trio.map(x => ({ bin: x, build: D[x] })), after: async () => { C.W.ticks.delete(stick); const go = got.map(q => ({ ...q, t: m.prop(mini, q.s.x, .1, q.s.z, { shadow: false }) })); got.forEach(q => { q.s.pad.g.visible = false; q.s.lab.hide = true; }); y.toot(); G.sfx('star'); await Promise.all(go.flatMap(q => [q.t.move(q.s.x - 28, .1, q.s.z, 1700), q.r.move(q.r.x - 28, .9, q.r.z, 1700)])); go.forEach(q => { q.t.remove(); q.r.remove(); }); }, ask: [Q.read, Q.read2], show: it => m.say(EN(it.bin)), reask: P.reask,
          explain: async (it, b) => { const k = diff(b.id, it.bin); await m.say([P.youTap, S(b.id[k]), LEAD[k], S(it.bin[k]), P.whySpell]); }, brief: it => m.say([P.eachSound, ...snd(it.bin), EN(it.bin)]), placed: async it => { const s = m._last, r = m.prop(D[it.bin], me.x, 2.4, me.z, { shadow: false }), q = { s, r }; got.push(q); G.sfx('star'); await r.move(s.x + .9, .9, s.z - .1, 500, 1); q.on = true; hop(s.pad, .4); } });
        crew.push(...trio);
      }
    };
    // ---------- TÀU THẬT, TÀU GIẢ: ba cách viết, chọn cách đúng
    const real = async w => {
      y.set('   '); y.guest(w);
      await m.choose({ key: 'viet-' + w, label: `Chọn cách viết ${w} (${MISS[w].join(', ')})`, skill: 'ph.xep', shot: VIEW(), gap: 7, options: [w, ...MISS[w]].map(x => ({ ok: x === w, w: x, html: spell(x), y: 2.75, build: mini })), ask: again => m.say(again ? [P.hearWord, EN(w), P.eachSound, ...snd(w)] : [Q.fake, EN(w), P.askSpell]), reask: P.reask,
        explain: o => { const k = diff(o.w, w); return m.say([P.youTap, S(o.w[k]), LEAD[k], S(w[k]), P.whySpell]); }, brief: () => m.say([P.eachSound, ...snd(w), EN(w)]),
        after: async () => { for (const s of C.W.pads) if (s.o.w && !s.o.ok && !s.off) { poof(s.x, 1.4, s.z, 1.8); s.pad.g.visible = false; s.lab.hide = true; } G.sfx('pop'); y.set(w); await yay(w); } });
      crew.push(w); aside();
    };

    // ---------- lái tàu: ba toa chữ và các toa khách nối đuôi theo vết đầu tàu; Khói bay theo và rớt lại dần
    const snake = (w, ws, lag) => {
      let s = 2.5, hist = [{ x: cx, z: bz + 7 }, { x: cx, z: bz + 2.4 }, { x: cx + 1.5, z: bz + .9 }, { x: cx + 60, z: bz + .9 }]; const cars = [], add = b => { cars.push({ r: m.prop(b, cx, 0, bz + .9, { shadow: false }), s }); s += 3.7; };
      [...w].forEach(l => add(wagon(l))); ws.forEach(x => add(p => { flat(p); p.at(0, .78, 0, 0, D[x], .95); }));
      const kh = lag ? m.prop(floaty, cx, 3, bz, { shadow: false }) : null, t0 = C.now, puff = [0, 1, 2].map(i => ({ i, r: m.prop(cloud, cx, 3, bz, { shadow: false }) }));
      const on = d => { let a = { x: me.x, z: me.z }; for (const b of hist) { const L = hyp(b.x - a.x, b.z - a.z); if (L >= d && L > 0) return { x: a.x + (b.x - a.x) * d / L, z: a.z + (b.z - a.z) * d / L }; d -= L; a = b; } return a; };
      const tick = now => {
        if (me.car) { const h = hist[0], d = hyp(me.x - h.x, me.z - h.z); if (d > 9) hist = [{ x: me.x, z: me.z }, { x: me.x - Math.sin(me.yaw) * 80, z: me.z - Math.cos(me.yaw) * 80 }]; else if (d > .35) { hist.unshift({ x: me.x, z: me.z }); if (hist.length > 260) hist.length = 260; } }
        for (const f of puff) { const k = (now * .8 + f.i / 3) % 1; f.r.g.visible = !!me.car; f.r.g.position.set(me.x + Math.sin(me.yaw) * (1.3 - k * 3), 3.3 + k * 1.6, me.z + Math.cos(me.yaw) * (1.3 - k * 3)); f.r.g.scale.setScalar(.15 + .6 * k * (1.5 - k)); }
        for (const c of cars) { const a = on(c.s), b = on(c.s + 3.3), dx = a.x - b.x, dz = a.z - b.z; c.r.g.position.set((a.x + b.x) / 2, .14, (a.z + b.z) / 2); if (dx || dz) c.r.g.rotation.y = Math.atan2(dz, -dx); }
        if (kh) { const q = on(s + 1 + Math.min(34, (now - t0) * 1.6)); kh.g.position.set(q.x, 2, q.z); }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick)); return { remove() { C.W.ticks.delete(tick); cars.forEach(c => c.r.remove()); puff.forEach(f => f.r.remove()); if (kh) kh.remove(); } };
    };
    const drive = async (w, say, path, to, mid) => {
      free(); const ws = crew.slice(-3); stood.splice(0).forEach(q => q.r && q.r.remove()); if (y.pax) y.pax.remove(); y.kill(); side.splice(0).forEach(r => r.remove()); const tail = snake(w, ws, !!mid);
      await m.ride('tauchu', { at: { x: cx, z: bz + 7 }, say }); const eng = me.car; m.shot(null);
      for (let i = 0; i < path.length; i++) { await m.rings([path[i]], { ry: PI / 2, r: 5.5 }); if (mid && !i) bg(m.say(mid, 'khoi')); }
      at(to); await m.go({ x: cx, z: bz + 11.5 }, { icon: to.icon }); m.unride(); C.W.garage = C.W.garage.filter(c => c !== eng); hold(); C.scene.remove(eng.g); tail.remove(); crew = []; y = Train(); C.tp(cx, bz + 14);
      return ws;
    };
    const side = [], stood = [], R5 = C.road(5);

    // ========== MỞ: Khói thổi bay các toa
    at(TR); hold(); y = Train(); y.set(one(['fun', 'bug', 'hop'].filter(x => [...x].every(l => SND[l]))) || 'bug'); m.shot({ x: cx - 3, z: bz + 1.5, y: 2, yaw: 0, dist: 14, pitch: .3 }); C.pal.spot = { x: cx + 4, z: bz + 11 }; bg(m.walk(cx + 1, bz + 10));
    const kh = m.prop(floaty, y.head.x - 1.3, 1.2, y.z, { shadow: false }); await kh.move(cx - 5, 2.7, y.z + .4, 900, 2); G.sfx('pop');
    const fly = y.cars.map((c, i) => c.move(c.x + (i - 1) * 5, 5, y.z + 12 + i, 1300, 3)); fly.forEach(bg); await m.say(Q.boo, 'khoi'); await Promise.all(fly); y.clear(); await kh.move(cx + 14, 8, y.z, 700, 1); kh.g.visible = false; if (L1) await m.say(Q.rule); C.pal.spot = null; free();

    // ========== Ở GA
    let w;
    if (lv < 3) { await call(word()); w = word(); await join(w, { bad: L1 ? [] : bads(w, 1), keep: 1 }); }
    else { w = word(); const st = one(MISS[w].filter(x => diffs(x, w).length === 1)), k = diff(st, w); await repair(w, st, [w[k], ...bads(w, 3, k === 1 ? 'v' : 'c').filter(l => l !== st[k]).slice(0, 2)], { swap: 1, ask: [Q.bad, Q.swap] }); w = word(); await call(w, 'choke'); }

    // ========== ĐI ĂN KEM
    const came = await drive(w, Q.ride, [{ x: -12, z: R5 }, { x: -36, z: R5 }], IC);
    const cone = p => { p.cone(0, 0, 0, .3, .8, '#e0a45a', { seg: 8, rx: PI }); p.raw(new p.T.ConeGeometry(.32, .8, 9).rotateX(PI), 0, .4, 0, 1, 1, 1, '#e0a45a'); p.ball(0, .95, 0, .38, '#ff9fc4', { seg: 9 }); p.ball(0, 1.32, 0, .28, '#fff3df', { seg: 8 }); };
    came.slice(-2).forEach((x, i) => { side.push(m.prop(D[x], cx + (i ? 11.6 : -11.6), 0, bz + 2.4, { sr: .9 }), m.prop(cone, cx + (i ? 10.2 : -10.2), .2, bz + 3.4, { shadow: false })); }); free();
    await tickets();
    if (lv < 3) { w = trio[2]; const two = [...w]; if (L1) { const k = one([0, 2]); two[k] = '_'; await repair(w, two.join(''), [w[k], ...bads(w, 2, 'c')], { ask: [Q.miss1, Q.add], keep: 1 }); } else { two[0] = two[2] = '_'; await repair(w, two.join(''), [w[0], w[2], ...bads(w, 2, 'c')], { ask: [Q.miss2, Q.add], keep: 1 }); } }
    else { w = word(); y.kill(); y = Train(true); await join(w, { rev: 1, ask: [P.hearWord, EN(w), Q.rev, Q.rev2], keep: 1 }); }

    // ========== VỀ GA: Khói bị rớt lại
    const riders = await drive(w, Q.home, [{ x: -36, z: R5 }, { x: -12, z: R5 }], TR, Q.wait); free();
    if (lv === 2) { w = word(); await call(w, 'post'); riders.push(w); } if (lv === 3) { w = word(); await real(w); riders.push(w); }
    hold(); y.clear(); y.guest(null); await m.walk(cx + 2, bz + 9); me.yaw = -2.6; m.shot({ x: cx, z: bz + 5.5, y: 1.8, yaw: 0, dist: 12, pitch: .3 }); const k2 = m.prop(floaty, cx - 16, 5, bz + 9, { sr: .8 }); await k2.move(cx - 1.6, .1, bz + 5.6, 1500, .5); await m.say([Q.sad, Q.sad2], 'khoi'); bg(k2.move(cx - 16, 4, bz + 3, 900, 1).then(() => { k2.g.visible = false; })); free();
    await join(seat, { bad: L1 ? bads(seat, 1, 'c') : lv === 2 ? bads(seat, 1) : [bads(seat, 1, 'v')[0], bads(seat, 1, 'c')[0]], keep: 1, ask: [Q.seat, EN(seat)] });

    // ========== KẾT: cả đoàn tàu chạy vòng quanh sân, Khói có chỗ ngồi, thả tim và cầu vồng
    hold(); k2.g.visible = true; const [ky, sy] = SEAT[seat]; m.shot({ x: y.px - 3, z: bz + 2, y: 2, yaw: 0, dist: 12, pitch: .28 }); if (sy) bg(y.pax.move(y.px, .72 + sy, y.z, 700)); await k2.move(y.px, .55 + ky, y.z, 1300, 2.4); G.sfx('star'); await m.say(Q.yes, 'khoi');
    const RX = 9.4, RZ = 5.2, CZ = bz + 7.3, tab = [[0, 0]]; for (let i = 1; i <= 240; i++) { const a = i / 240 * 2 * PI, b = (i - 1) / 240 * 2 * PI; tab.push([tab[i - 1][0] + hyp(RX * (Math.cos(a) - Math.cos(b)), RZ * (Math.sin(a) - Math.sin(b))), a]); }
    const LEN = tab[240][0], spot = d => { d = ((d % LEN) + LEN) % LEN; let i = 1; while (tab[i][0] < d) i++; const u = (d - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]), a = tab[i - 1][1] + (tab[i][1] - tab[i - 1][1]) * u; return [cx + RX * Math.cos(a), CZ + RZ * Math.sin(a), a]; };
    m.shot({ x: cx, z: bz + 5.2, y: 3.2, yaw: 0, dist: 25, pitch: .42 }); y.kill(); k2.remove(); await Promise.all([m.walk(cx + 1, CZ + .6), m.nap(900)]); me.yaw = 0; C.pal.spot = { x: cx - 1.3, z: CZ + .6 };
    const long = [[locoP, 0, 1]]; [...seat].forEach((l, i) => long.push([wagon(l), 4.1 + i * 3.65])); long.push([p => { flat(p); p.at(0, .78 + sy, 0, 0, D[seat]); p.part(0, .6 + ky, 0, khoi, (g, t) => { g.position.y = .6 + ky + Math.sin(t * 3) * .12; g.rotation.z = Math.sin(t * 2.2) * .12; }); }, 4.1 + 3 * 3.65]); riders.slice(-3).forEach((x, i) => long.push([p => { flat(p); p.at(0, .78, 0, 0, D[x], .95); }, 4.1 + (4 + i) * 3.65]));
    const run = long.map(([b, d, e]) => ({ d, e, r: m.prop(b, cx, 0, CZ, { shadow: false }) })), T0 = C.now, bow = ['#ff5d5d', '#ff9f43', '#ffd93f', '#5ecb6b', '#4db8f0', '#8a6be0'], hearts = [0, 1, 2, 3].map(() => m.prop(heart, cx, 2, CZ, { shadow: false }));
    const arc = m.prop(p => bow.forEach((c, i) => p.ring(0, 0, 0, 10 - i * .62, .33, c, { seg: 40, flat: 1 })), cx, 0, bz - 1.3, { shadow: false }); arc.g.scale.setScalar(.01);
    const go = now => {
      const s = (now - T0) * 4.2 + LEN * .42; for (const c of run) { const [x, z, a] = spot(s - c.d), dx = -RX * Math.sin(a), dz = RZ * Math.cos(a); c.r.g.position.set(x, .14, z); c.r.g.rotation.y = c.e ? Math.atan2(dx, dz) : Math.atan2(dz, -dx); }
      const q = run[4].r.g.position; hearts.forEach((h, i) => { const u = ((now - T0) * .45 + i / 4) % 1, n = Math.floor((now - T0) * .45 + i / 4); if (h.n !== n) { h.n = n; h.bx = q.x; h.bz = q.z; } h.g.position.set(h.bx + Math.sin(u * 5 + i) * .5, 3.6 + u * 4, h.bz); h.g.scale.setScalar(Math.max(.01, Math.sin(u * PI) * .95)); });
      arc.g.scale.setScalar(Math.min(1, .01 + (now - T0) / 2));
    }; C.W.ticks.add(go); m.clean(() => C.W.ticks.delete(go)); go(C.now);
    G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); me.anim = 'cheer'; C.pal.anim = 'cheer'; await m.nap(6500);
  }

  C.mission({ id: 'c_phonics', thay: 'ch_phonics', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Bé Khói tháo tung tàu chữ', icon: '💨', quai: khoi, giver: 'ntrain', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, bé Khói tháo tung tàu chữ rồi!`, Q.job], end: P.end, steps, lines: () => [...Object.values(P), ...Object.values(Q), ...Object.keys(SND).map(S), ...WORDS.map(EN)] });
})();


// Nhiệm vụ "Ba chú heo và chú sói thổi phù phù": nghe tiếng Anh để gọi heo, dựng nhà, nhặt hình nộm sói, tìm chỗ sói trốn, kể lại chuyện, xây nhà cho sói; hoá ra sói chỉ tập thổi nến sinh nhật.
// Chuyển thể trò cũ lessons3_pigs.js (kho câu, lời giảng giữ nguyên văn). Truyện dân gian Anh, kể bằng câu riêng.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140';
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (a, n) => G.shuffle(a.slice()).slice(0, n);
  G.learn.SKILLS['en.truyen'] = G.learn.SKILLS['en.truyen'] || 'Nghe kể chuyện tiếng Anh';

  // ---------- kho câu của trò cũ: en, vi nói về thứ con chọn; q câu nghe; key từ cần nghe; mean nghĩa
  const D = {
    straw: { en: 'The straw house.', vi: 'Đây là nhà bằng rơm.', q: 'This house is made of straw.', key: 'straw', mean: 'Nghĩa là rơm.' },
    sticks: { en: 'The stick house.', vi: 'Đây là nhà bằng cành cây.', q: 'This house is made of sticks.', key: 'sticks', mean: 'Nghĩa là cành cây.' },
    bricks: { en: 'The brick house.', vi: 'Đây là nhà bằng gạch.', q: 'This house is made of bricks.', key: 'bricks', mean: 'Nghĩa là gạch.' },
    one: { en: 'One pig.', vi: 'Đây là một chú heo.', q: 'I see one pig.', key: 'one', mean: 'Nghĩa là một.', n: 1 },
    two: { en: 'Two pigs.', vi: 'Đây là hai chú heo.', q: 'I see two pigs.', key: 'two', mean: 'Nghĩa là hai.', n: 2 },
    three: { en: 'Three pigs.', vi: 'Đây là ba chú heo.', q: 'I see three pigs.', key: 'three', mean: 'Nghĩa là ba.', n: 3 },
    blow: { en: 'Blowing.', vi: 'Sói đang thổi thật mạnh.', q: 'The wolf is blowing.', key: 'blowing', mean: 'Nghĩa là đang thổi.' },
    run: { en: 'Running away.', vi: 'Sói đang chạy trốn.', q: 'The wolf is running away.', key: 'running away', mean: 'Nghĩa là đang chạy trốn.' },
    sleep: { en: 'Sleeping.', vi: 'Sói đang ngủ.', q: 'The wolf is sleeping.', key: 'sleeping', mean: 'Nghĩa là đang ngủ.' },
    roof: { en: 'On the roof.', vi: 'Sói đang ở trên mái nhà.', q: 'The wolf is on the roof.', key: 'on the roof', mean: 'Nghĩa là ở trên mái nhà.' },
    door: { en: 'At the door.', vi: 'Sói đang ở trước cửa.', q: 'The wolf is at the door.', key: 'at the door', mean: 'Nghĩa là ở trước cửa.' },
    pot: { en: 'In the pot.', vi: 'Sói đang ở trong nồi.', q: 'The wolf is in the pot.', key: 'in the pot', mean: 'Nghĩa là ở trong nồi.' },
    fall: { en: 'The house falls down.', vi: 'Nhà bị đổ rồi.' },
    safe: { en: 'The pig runs to the brick house.', vi: 'Heo chạy tới nhà gạch.' },
  };
  const HO = ['straw', 'sticks', 'bricks'], NU = ['one', 'two', 'three'], WO = ['blow', 'run', 'sleep'], AT = ['roof', 'door', 'pot'];
  const OR = {
    banha: { name: 'Ba ngôi nhà của heo', ask: 'Ba chú heo xây ba ngôi nhà. Con nghe rồi xếp theo thứ tự nhé.', it: HO, en: ['First, the straw house.', 'Next, the stick house.', 'Last, the brick house.'], bad: ['Nhà rơm nhẹ và dễ làm nhất, nên heo làm trước tiên.', 'Nhà gạch lâu nhất và chắc nhất, nên heo làm sau cùng.'] },
    cauchuyen: { name: 'Kể lại chuyện ba chú heo', ask: 'Con nghe câu chuyện rồi xếp hình theo thứ tự nhé.', it: ['blow', 'fall', 'safe'], en: ['First, the wolf blows.', 'Next, the house falls down.', 'Last, the pig runs to the brick house.'], bad: ['Sói phải thổi trước thì nhà mới đổ.', 'Nhà đổ rồi thì heo mới phải chạy đi.'] },
  };
  const P = { you: 'Con chọn', again: 'Mình nghe lại từ này nhé.', need: 'Bây giờ mình cần' };
  // câu có sẵn giọng ở trò khác, và câu mới
  const T = {
    heo: 'Heo trốn trong sân. Con nghe rồi gọi đúng số heo nhé.', vao: 'Con nghe rồi đưa các bạn vào đúng chỗ nhé.',
    p1: 'Sói tới thổi phù, nhà rơm bay mất.', p2: 'Sói thổi tiếp, nhà gỗ cũng đổ. Các chú heo chạy sang nhà gạch.', p3: 'Nhà gạch thật chắc. Sói thổi mệt quá, đành bỏ đi.', duoi: 'Con đuổi theo nhanh nhé!',
    nom: 'Sói bày hình nộm trêu mình. Con nghe rồi nhặt cho đúng nhé.', ve: 'Sói chạy về sân heo rồi. Mình về tìm nhé!',
    tron: 'Sói trốn ở đâu? Con nghe rồi đi tới đó nhé.', tron2: 'Sói trốn hai chỗ. Con đi theo đúng thứ tự vừa nghe nhé.', ra: 'Hì hì! Cậu tìm ra tớ rồi!',
    nen: 'Hôm nay sinh nhật tớ. Tớ chỉ tập thổi nến thôi!', loi: 'Tớ thổi mạnh quá, tớ xin lỗi các bạn heo nhé!', nha: 'Sói chưa có nhà. Con nghe rồi xây nhà cho sói nhé.', nha2: 'Nhà đầu cho sói, nhà sau cho gấu bông của sói.',
    lai: 'Con nghe lại nhé.', phu: 'Phù! Nến tắt hết, mà nhà nào cũng đứng vững!', hb: EN('Happy birthday!'),
  };
  const goi = n => `Con mời ${G.NUM[n]} bạn.`, story = h => [`Chào ${h}! Ba chú heo đang xây nhà.`, 'Có một con sói muốn thổi đổ nhà. Con nghe tiếng Anh rồi giúp heo nhé.'], end = 'Sói thành bạn của ba chú heo rồi. Cám ơn con nhé!';
  const chosen = k => [P.you, EN(D[k].en), D[k].vi], word = k => [EN(D[k].key), D[k].mean];

  // ---------- heo và sói: vẽ từng khúc để vừa làm nhân vật cử động, vừa làm hình nộm đứng yên
  const GR = '#8f9bb8', GR2 = '#737f9e', PALE = '#eef1f8', PINK = '#ffb9ca';
  const legs = (p, c, a = 0, w = .2, y = .5) => { for (const s of [-1, 1]) { p.cyl(s * w, y, 0, .13, .42, c, { seg: 6, rx: PI + s * a }); p.box(s * w, y - .5 * Math.cos(a), s * -a * .45 + .06, .24, .13, .36, c); } };
  const pigBody = (p, shirt) => {
    p.ball(0, .95, 0, .58, shirt, { seg: 10, sy: .95 }); p.ball(0, .72, .04, .53, '#4b6fb8', { seg: 9, sy: .62 }); p.ring(0, .95, -.6, .11, .045, '#ff9fb5', { seg: 8 });
    for (const s of [-1, 1]) { p.cyl(s * .5, 1.12, .08, .1, .45, shirt, { seg: 6, rz: s * -2.2 }); p.ball(s * .86, .86, .1, .12, PINK, { seg: 6 }); }
  };
  const pigHead = (p, hat = '#ffcb45') => {
    p.ball(0, .45, 0, .58, PINK, { seg: 12 }); p.cyl(0, .36, .48, .23, .2, '#ff8fab', { seg: 10, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .08, .36, .69, .04, '#a8435f', { seg: 5 }); p.ball(s * .24, .58, .5, .08, INK, { seg: 6 }); p.ball(s * .22, .62, .57, .028, '#ffffff', { seg: 4 }); p.ball(s * .4, .3, .42, .1, '#ff8fab', { seg: 6, sz: .4 }); p.cone(s * .46, .74, .05, .17, .34, '#ff9fb5', { seg: 4, rz: -s * .7 }); }
    p.box(0, .14, .52, .18, .04, .05, '#a8435f'); p.ball(0, .78, -.04, .48, hat, { seg: 10, sy: .72 }); p.cyl(0, .76, .02, .6, .07, hat, { seg: 12 });
  };
  const wolfBody = (p, arms = true) => {
    p.cyl(0, .5, 0, .5, 1.05, GR, { seg: 10, r2: .34 }); p.ball(0, .98, .2, .36, PALE, { seg: 8, sy: 1.25, sz: .75 }); p.ball(0, .75, -.72, .3, GR2, { seg: 8, sz: 1.9, rx: .55 }); p.ball(0, 1.08, -1.2, .19, PALE, { seg: 6, sz: 1.3, rx: .55 });
    p.cyl(0, 1.4, 0, .43, .2, '#ff6b6b', { seg: 10 }); p.box(.22, 1.02, .4, .2, .44, .08, '#ff6b6b', { rz: .15 });
    if (arms) for (const s of [-1, 1]) { p.cyl(s * .4, 1.3, .04, .11, .56, GR, { seg: 6, rz: s * -2.5 }); p.ball(s * .74, .84, .06, .15, PALE, { seg: 6 }); }
  };
  const wolfHead = (p, o = {}) => {
    p.ball(0, .5, 0, .6, GR, { seg: 12, sy: .94 }); for (const s of [-1, 1]) { p.cone(s * .36, .88, -.04, .24, .56, GR2, { seg: 4, rz: -s * .2 }); p.cone(s * .355, .9, .06, .14, .36, '#ffb9ca', { seg: 4, rz: -s * .2 }); p.cone(s * .55, .3, .1, .2, .42, PALE, { seg: 4, rz: -s * 1.9 }); }
    p.ball(0, .36, .5, .28, PALE, { seg: 9, sy: .78, sz: 1.35 }); p.ball(0, .48, .88, .12, INK, { seg: 7 });
    for (const s of [-1, 1]) { if (o.zz) { p.box(s * .26, .6, .56, .2, .045, .05, INK, { rz: s * -.25 }); } else { p.ball(s * .25, .66, .5, .13, '#ffffff', { seg: 7 }); p.ball(s * .24, .66, .59, .075, INK, { seg: 6 }); p.ball(s * .22, .7, .66, .025, '#ffffff', { seg: 4 }); p.box(s * .27, .84, .53, .22, .055, .05, GR2, { rz: s * -.22 }); }
      p.ball(s * .4, .36, .44, o.blow ? .24 : .11, '#ff9fb5', { seg: 7, sz: o.blow ? .9 : .4 }); }
    if (o.blow) { p.ring(0, .24, .86, .12, .05, '#c94f6d', { seg: 9 }); p.ball(0, .24, .84, .1, '#5b2a3c', { seg: 6, sz: .4 }); } else p.box(0, .15, .72, .26, .05, .06, '#a8434f', { rx: .3 });
    if (o.cap) { p.cone(.08, .92, -.05, .44, .8, '#6b7cff', { seg: 8, rz: -.45 }); p.ball(.45, 1.62, -.05, .14, '#ffffff', { seg: 6 }); p.cyl(0, .86, -.02, .5, .14, '#ffffff', { seg: 10 }); }
    if (o.party) { p.cone(0, 1.02, 0, .32, .75, '#ff7fc0', { seg: 9 }); p.ball(0, 1.78, 0, .12, '#ffd23f', { seg: 6 }); p.cyl(0, 1.2, 0, .27, .1, '#ffd23f', { seg: 9, r2: .23 }); }
  };
  const windy = (p, n = 1) => { for (const [y, x, l, c] of [[.42, 0, 7, '#4aa8e8'], [.06, .22, 6, '#ffffff'], [-.3, -.2, 7, '#7cc8f5']]) { const w = i => Math.sin(i * 1.15 + y * 4) * .13; for (let i = 0; i < l; i++) p.box(x, y + (w(i) + w(i + 1)) / 2, (i + .5) * .25 * n, .1, .1, .29 * n, c, { rx: -Math.atan2(w(i + 1) - w(i), .25 * n), flat: 1 }); p.ball(x, y + .08, l * .25 * n + .12, .17, c, { seg: 6 }); } };
  const zed = (p, x, y, z, s, c = '#6b7cff') => { p.box(x, y, z, .5 * s, .12 * s, .1, c, { flat: 1 }); p.box(x, y + .44 * s, z, .5 * s, .12 * s, .1, c, { flat: 1 }); p.box(x - .17 * s, y + .08 * s, z, .12 * s, .5 * s, .1, c, { flat: 1, rz: -.72 }); };
  // sói đứng yên theo dáng: blow, run, sleep. Mặt quay chếch để thấy rõ đang làm gì
  const wolfPose = (p, k) => {
    if (k === 'sleep') { p.soft(0, 0, .1, 2.9, .28, 1.5, '#8fd3ff', { b: .12 }); p.soft(-.85, .24, .2, .95, .3, 1, '#ffffff', { b: .13 }); p.ball(.42, .68, 0, .56, GR, { seg: 10, sy: .72, sz: .85, ry2: .42 }); p.ball(.95, .5, .3, .34, GR2, { seg: 7, sz: 1.3 }); p.soft(.55, .3, .12, 1.45, .72, 1.25, '#ff9fc4', { b: .26 }); p.at(-.75, .22, .28, -.25, q => wolfHead(q, { zz: 1, cap: 1 })); zed(p, .2, 1.65, .2, .8); zed(p, .75, 2.1, .2, 1.1); return; }
    p.at(k === 'blow' ? -.55 : 0, 0, 0, k === 'blow' ? 1.05 : 1.2, q => {
      if (k === 'blow') { legs(q, GR); wolfBody(q); q.at(0, 1.5, 0, 0, h => wolfHead(h, { blow: 1 })); q.at(0, 1.78, 1.12, 0, w => windy(w, 1)); return; }
      for (const s of [-1, 1]) { q.cyl(s * .2, .7, 0, .13, .62, GR, { seg: 6, rx: PI + s * 1.05 }); q.box(s * .2, .3, s * -.62, .24, .14, .38, GR, { rx: s * .5 }); q.cyl(s * .4, 1.28, .05, .11, .62, GR, { seg: 6, rx: PI - s * 1.3 }); }
      q.at(0, .12, 0, 0, b => wolfBody(b, false)); q.at(0, 1.6, .22, 0, h => wolfHead(h)); for (const [x, y, z, r] of [[.1, .25, -1.5, .26], [-.2, .2, -2, .2], [.15, .5, -2.2, .15]]) q.ball(x, y, z, r, '#fff6e2', { seg: 6 });
    });
  };
  // nhân vật cử động. o.anim: idle run blow sit cheer
  const actor = (m, kind, x, z, o = {}) => {
    const st = { anim: 'idle', y: 0, ph: Math.random() * 6 }; let inner = null;
    const r = m.prop(p => p.part(0, 0, 0, q => {
      inner = q; kind === 'wolf' ? wolfBody(q) : pigBody(q, o.shirt);
      for (const s of [-1, 1]) q.part(s * .2, .5, 0, l => { l.cyl(0, -.44, 0, .13, .44, kind === 'wolf' ? GR : PINK, { seg: 6 }); l.box(0, -.5, .06, .25, .13, .36, kind === 'wolf' ? GR2 : '#ff8fab'); }, (g, t) => { g.rotation.x = st.anim === 'run' ? Math.sin(t * 13) * s * .9 : 0; });
      q.part(0, kind === 'wolf' ? 1.5 : 1.35, 0, h => (kind === 'wolf' ? wolfHead(h, o) : pigHead(h)), (g, t) => { g.rotation.z = Math.sin(t * 2 + st.ph) * .06; g.rotation.x = st.anim === 'blow' ? -.25 + .4 * Math.max(0, Math.sin(t * 3)) : 0; });
    }, (g, t) => { inner.parts.forEach(a => a.tick(a.g, t)); const a = st.anim; g.position.y = a === 'run' ? Math.abs(Math.sin(t * 13)) * .12 : a === 'cheer' ? Math.abs(Math.sin(t * 6 + st.ph)) * .55 : 0; g.rotation.x = a === 'run' ? .16 : a === 'blow' ? .1 * Math.sin(t * 3) : 0; const k = a === 'blow' ? 1 + .06 * Math.sin(t * 3) : 1; g.scale.set(k, 1, k); }), x, o.y || 0, z, { s: o.s || 1, ry: o.ry || 0 });
    r.st = st; r.at = (nx, ny, nz) => { st.k = (st.k || 0) + 1; st.anim = 'idle'; r.g.position.set(nx, ny + .14, nz); r.x = nx; r.z = nz; r.y0 = ny + .14; }; r.show = v => { r.g.visible = v; };
    r.go = async (nx, nz, v = 7) => {                                    // chạy tới (nx, nz); gọi at() hay go() khác thì lượt chạy cũ tự bỏ
      const x0 = r.x, z0 = r.z, y0 = r.y0, d = Math.hypot(nx - x0, nz - z0), my = st.k = (st.k || 0) + 1; if (d < .1) return; r.g.rotation.y = Math.atan2(nx - x0, nz - z0); st.anim = 'run';
      await m.tween(Math.max(300, d / v * 1000), u => { if (st.k === my) r.g.position.set(x0 + (nx - x0) * u, y0 + (.14 - y0) * u, z0 + (nz - z0) * u); }); if (st.k !== my) return; r.x = nx; r.z = nz; r.y0 = .14; st.anim = 'idle';
    };
    return r;
  };

  // ---------- ba kiểu nhà. part: 'w' tường, 'r' mái. Nhà rơm tròn vàng, nhà cành cây nâu, nhà gạch đỏ có ống khói
  const HR = { straw: 2.15, sticks: 2.2, bricks: 2.5 };
  const wall = (p, k) => {
    if (k === 'straw') { p.cyl(0, 0, 0, 1.8, 2.2, '#f6cf5a', { seg: 12, r2: 1.65 }); for (let i = 0; i < 14; i++) { const a = i * PI / 7 + .22; p.box(Math.sin(a) * 1.78, .05, Math.cos(a) * 1.78, .1, 2.05, .08, i % 2 ? '#d9a62e' : '#ffe48a', { ry: a }); } for (const y of [.62, 1.55]) p.cyl(0, y, 0, 1.86, .14, '#c98f2a', { seg: 12 }); p.box(0, 0, 1.72, 1, 1.6, .2, '#8a5a34'); p.box(0, 0, 1.8, .78, 1.45, .12, '#5b3a22'); }
    else if (k === 'sticks') { p.box(0, 0, 0, 3.2, 2.2, 2.6, '#9a6636'); for (let i = 0; i < 6; i++) { const y = .18 + i * .37, c = i % 2 ? '#c98a4b' : '#b27538'; p.cyl(-1.85, y, 1.32, .17, 3.7, c, { seg: 6, rz: -PI / 2 }); for (const s of [-1, 1]) p.cyl(s * 1.62, y, -1.4, .17, 3, c, { seg: 6, rx: PI / 2 }); } p.box(0, 0, 1.46, 1.05, 1.65, .16, '#6b4423'); p.box(0, 0, 1.52, .8, 1.48, .14, '#3f2715'); p.cyl(1.75, 1.3, 1.45, .05, .7, '#8a5a34', { seg: 5, rz: -.8 }); p.ball(2.25, 1.8, 1.45, .17, '#6cc95a', { seg: 6 }); }
    else { p.box(0, 0, 0, 3.7, 2.5, 2.8, '#ffe2d0', { flat: 1 }); for (let j = 0; j < 5; j++) { for (let i = 0; i < 5; i++) { const w = j % 2 ? .74 : .74, x = -1.48 + i * .74; p.box(x, j * .5 + .03, 1.36, w - .07, .43, .14, (i + j) % 2 ? '#e2664a' : '#cf5136', { flat: 1 }); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.box(s * 1.82, j * .5 + .03, -.9 + i * .9, .14, .43, .82, (i + j) % 2 ? '#cf5136' : '#e2664a', { flat: 1 }); } p.box(0, 0, 1.44, 1.15, 1.75, .16, '#fffaf0'); p.box(0, 0, 1.5, .9, 1.6, .14, '#3f8f5a'); p.ball(.28, .78, 1.66, .07, '#ffd23f', { seg: 6 }); for (const s of [-1, 1]) { p.box(s * 1.22, .85, 1.42, .72, .82, .12, '#fffaf0'); p.box(s * 1.22, .93, 1.46, .54, .64, .12, '#8fd9ff', { top: '#d6f4ff' }); } }
  };
  const roof = (p, k) => {
    if (k === 'straw') { p.cone(0, -.25, 0, 2.5, 2.1, '#e9b83e', { seg: 12, top: '#ffe48a' }); p.cone(0, .45, 0, 1.75, 1.7, '#f6cf5a', { seg: 12, top: '#fff0b0' }); for (let i = 0; i < 14; i++) { const a = i * PI / 7; p.cone(Math.sin(a) * 2.35, -.5, Math.cos(a) * 2.35, .16, .5, i % 2 ? '#ffe48a' : '#d9a62e', { seg: 4 }); } p.ball(0, 2.05, 0, .22, '#c98f2a', { seg: 6 }); return; }
    const w = k === 'sticks' ? 3.8 : 4.4, d = k === 'sticks' ? 1.75 : 1.95, h = 1.4, a = Math.atan2(h, d), L = Math.hypot(h, d);
    p.roof(0, 0, 0, d * 2, h, w - .2, k === 'sticks' ? '#7d4f2a' : '#8f3826', { ry: PI / 2 });
    if (k === 'sticks') { for (let i = 0; i < 9; i++) for (const s of [1, -1]) p.box(-w / 2 + (i + .5) * w / 9, h / 2 - .02, s * d / 2, .3, .16, L + .15 + (i % 3) * .12, i % 2 ? '#a86d3a' : '#8a5a2e', { rx: s * a }); p.cyl(-w / 2 - .15, h + .05, 0, .16, w + .3, '#c98a4b', { seg: 6, rz: -PI / 2 }); }
    else { for (let r = 0; r < 3; r++) for (const s of [1, -1]) { const u = (r + .5) / 3; p.box(0, h - h * u, s * d * u, w, .15, L / 3 + .05, r % 2 ? '#c94f34' : '#a8412b', { rx: s * a }); } p.box(0, h - .05, 0, w + .1, .18, .34, '#7d2f20'); p.box(1.25, .5, -.5, .72, 1.6, .72, '#cf5136'); p.box(1.25, 2.05, -.5, .9, .18, .9, '#fffaf0'); }
  };
  const mini = (k, s = .62) => p => p.at(0, .14, -1.15, 0, q => { wall(q, k); q.at(0, HR[k], 0, 0, r => roof(r, k)); }, s);
  const rubble = p => { p.ball(0, .1, 0, 1.9, '#f0c84e', { seg: 10, sy: .42 }); for (let i = 0; i < 10; i++) { const a = i * 2.4, r = .6 + (i % 4) * .4; p.box(Math.cos(a) * r, .25 + (i % 3) * .22, Math.sin(a) * r, 1.1, .1, .12, i % 2 ? '#ffe48a' : '#c98f2a', { ry: a, rz: .5 - (i % 3) * .4 }); } };
  // đống vật liệu cho ô bấm
  const pile = k => p => {
    if (k === 'straw') { for (const [x, y] of [[-.55, 0], [.55, 0], [0, .72]]) { p.soft(x, .14 + y, 0, 1.02, .72, 1, '#f6cf5a', { b: .14 }); p.box(x, .14 + y, 0, .12, .745, 1.03, '#c98f2a'); } for (let i = 0; i < 7; i++) p.box(-.9 + i * .3, 1.35 - Math.abs(i - 3) * .2, .3, .05, .5, .05, '#ffe48a', { rz: (3 - i) * .2 }); }
    else if (k === 'sticks') { [[-.6, .3], [-.2, .3], [.2, .3], [.6, .3], [-.4, .65], [0, .65], [.4, .65], [-.2, 1], [.2, 1], [0, 1.32]].forEach(([x, y], i) => p.cyl(x, y, -.95 + (i % 3) * .1, .19, 1.85, i % 2 ? '#c98a4b' : '#9a6636', { seg: 6, rx: PI / 2 })); p.ball(.75, .62, .8, .2, '#6cc95a', { seg: 6 }); p.box(0, .16, .3, 1.75, .1, .12, '#e8604c'); }
    else for (let j = 0; j < 4; j++) for (let i = 0; i < 3 - (j > 2 ? 1 : 0); i++) p.box((i - (j > 2 ? .5 : 1)) * .72 + (j % 2 ? .1 : -.05), .14 + j * .36, 0, .66, .32, .95, (i + j) % 2 ? '#e2664a' : '#cf5136');
  };
  const pot = p => { p.cyl(0, .22, 0, 1.15, 1.15, '#4d5a80', { seg: 14, r2: 1.4 }); p.cyl(0, 1.3, 0, 1.52, .16, '#6d7ba6', { seg: 14 }); p.cyl(0, 1.33, 0, 1.3, .15, '#9fe0ff', { seg: 14 }); for (const s of [-1, 1]) { p.ring(s * 1.55, 1, 0, .25, .08, '#6d7ba6', { seg: 9 }); p.cyl(s * .7, 0, .5, .15, .3, '#4d5a80', { seg: 6 }); } for (let i = 0; i < 9; i++) { const a = i * .7; p.ball(Math.cos(a) * 1.05, 1.52 + (i % 3) * .08, Math.sin(a) * 1.05, .2 + (i % 3) * .06, i % 2 ? '#ffffff' : '#dff5ff', { seg: 6 }); } };
  const ladder = p => { for (const s of [-1, 1]) p.box(s * .4, 0, 0, .13, 3.7, .13, '#ffcb45', { rz: 0, rx: 0 }); for (let i = 0; i < 7; i++) p.box(0, .35 + i * .5, 0, .8, .1, .12, '#ffcb45'); };
  const chick = p => { p.ball(0, .45, 0, .42, '#ffd84d', { seg: 9 }); p.ball(0, 1, .05, .32, '#ffd84d', { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .13, 1.07, .32, .05, INK, { seg: 5 }); p.ball(s * .42, .5, 0, .2, '#ffc22e', { seg: 6, sz: 1.2, sy: .6 }); p.box(s * .15, 0, .08, .16, .08, .28, '#ff9f43'); } p.cone(0, .96, .33, .08, .2, '#ff9f43', { seg: 4, rx: PI / 2 }); };
  const teddy = p => { p.ball(0, .55, 0, .48, '#c98a4b', { seg: 9 }); p.ball(0, .52, .22, .3, '#f3d2a4', { seg: 7 }); p.ball(0, 1.25, 0, .42, '#c98a4b', { seg: 9 }); p.ball(0, 1.14, .34, .17, '#f3d2a4', { seg: 7 }); p.ball(0, 1.2, .5, .06, INK, { seg: 5 }); for (const s of [-1, 1]) { p.ball(s * .3, 1.6, 0, .16, '#c98a4b', { seg: 6 }); p.ball(s * .16, 1.34, .36, .055, INK, { seg: 5 }); p.ball(s * .46, .75, .1, .18, '#c98a4b', { seg: 6 }); p.ball(s * .28, .18, .26, .2, '#c98a4b', { seg: 6 }); } };
  // ba cảnh nhỏ để kể lại chuyện
  const SCENE = {
    blow: p => p.at(0, .14, 0, 0, q => { q.at(-.35, 0, 0, 0, w => wolfPose(w, 'blow')); }, 1),
    fall: p => p.at(0, .14, 0, 0, q => { rubble(q); q.at(.35, .55, -.1, .5, r => { r.cone(0, 0, 0, 1.7, 1.35, '#e9b83e', { seg: 10, rz: -.5, top: '#ffe48a' }); }); for (const [x, y] of [[-1.35, 1.6], [-.6, 2.15], [1.5, 1.9], [.5, 2.5]]) q.box(x, y, .2, .55, .09, .1, '#c98f2a', { rz: x, flat: 1 }); }, .85),
    safe: p => { p.at(.5, .14, -.55, 0, q => { wall(q, 'bricks'); q.at(0, HR.bricks, 0, 0, r => roof(r, 'bricks')); }, .44); p.at(-.95, .14, .75, 1.2, q => { for (const s of [-1, 1]) q.cyl(s * .2, .6, 0, .13, .5, PINK, { seg: 6, rx: PI + s * .95 }); pigBody(q, '#ffd23f'); q.at(0, 1.35, .1, 0, h => pigHead(h)); q.ball(0, .2, -1, .2, '#fff6e2', { seg: 6 }); q.ball(.1, .3, -1.35, .14, '#fff6e2', { seg: 6 }); }, .8); },
  };
  const cake = p => { p.cyl(0, 0, 0, .95, 1, '#c98a4b', { seg: 12, r2: 1.1 }); p.cyl(0, 1, 0, 1.35, .1, '#ffffff', { seg: 16 }); p.cyl(0, 1.1, 0, 1.05, .6, '#ff9fc4', { seg: 16 }); p.cyl(0, 1.62, 0, 1.08, .14, '#fffaf0', { seg: 16 }); p.cyl(0, 1.75, 0, .7, .5, '#ffe48a', { seg: 14 }); p.cyl(0, 2.2, 0, .73, .12, '#fffaf0', { seg: 14 }); for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .9, 1.82, Math.sin(i * PI / 4) * .9, .12, '#ff5d5d', { seg: 5 }); for (let i = -1; i <= 1; i++) p.cyl(i * .36, 2.3, 0, .07, .5, ['#6cb8ff', '#7ed957', '#b48cff'][i + 1], { seg: 6 }); };
  const flames = p => { for (let i = -1; i <= 1; i++) { p.ball(i * .36, .16, 0, .14, '#ffb52e', { seg: 6, sy: 1.5 }); p.ball(i * .36, .12, .06, .08, '#fff3b0', { seg: 5, sy: 1.4 }); } };
  const balloon = c => p => { p.ball(0, 1.5, 0, .55, c, { seg: 9, sy: 1.2 }); p.cone(0, .75, 0, .12, .16, c, { seg: 5 }); p.cyl(0, -.3, 0, .025, 1.1, '#ffffff', { seg: 4 }); };

  // con quái ở câu hỏi: bạn Nến Phồng Má. Không dùng sói, vì sói đang trốn hoặc đang có hình trong sân, đứng cạnh sẽ lộ và lẫn
  const quai = p => {
    p.cyl(0, .22, 0, .62, 1.25, '#35c4b5', { seg: 10, r2: .56 }); p.cyl(0, .5, 0, .64, .16, '#ffffff', { seg: 10 }); p.cyl(0, 1.42, 0, .62, .16, '#fff6df', { seg: 10 });
    for (const [a, l] of [[-1.25, .3], [1.2, .42], [2.4, .3], [3.6, .4]]) p.cyl(Math.sin(a) * .55, 1.45 - l, Math.cos(a) * .55, .1, l, '#fff6df', { seg: 5 });      // sáp chảy
    p.cyl(0, 1.55, 0, .05, .2, INK, { seg: 5 }); p.ball(0, 1.92, 0, .27, '#ff9a2e', { seg: 7 }); p.cone(.03, 2, 0, .22, .46, '#ff9a2e', { seg: 7, rz: -.15 }); p.ball(0, 1.87, .15, .17, '#ffe97a', { seg: 5 });      // tóc lửa
    p.ball(-.21, 1.17, .52, .17, '#ffffff', { seg: 7 }); p.ball(.22, 1.2, .52, .21, '#ffffff', { seg: 7 }); p.ball(-.17, 1.17, .66, .075, INK, { seg: 5 }); p.ball(.17, 1.18, .7, .085, INK, { seg: 5 });
    for (const s of [-1, 1]) { p.ball(s * .4, .87, .46, .17, '#ff9fc4', { seg: 5, sz: .7 }); p.cyl(s * .56, .85, 0, .08, .5, '#26a699', { seg: 5, rz: s * -(s > 0 ? .9 : 2.1) }); p.ball(s * .98, s > 0 ? 1.18 : .6, 0, .14, '#26a699', { seg: 5 }); p.ball(s * .28, .13, .12, .22, '#26a699', { seg: 5, sy: .6, sz: 1.4 }); }
    p.ball(0, .8, .58, .17, '#7a2648', { seg: 6, sz: .4 }); p.box(.05, .86, .64, .1, .09, .05, '#ffffff');
  };

  // ================= các chặng
  async function steps(m, lv) {
    const B = C.blocks.build, bx = B.x, bz = B.z, HZ = bz + .3, LX = { straw: -7.4, bricks: 0, sticks: 7.4 }, FRONT = { at: { x: bx, z: bz + 10.4 }, shot: { x: bx, z: bz + 7.5, y: 2, dist: 22, pitch: .5 } }, L3 = lv === 3, L1 = lv === 1;
    const free = () => { m.shot(null); while (C.player.frozen) C.freeze(false); }, bg = f => { f.catch(() => {}); return f; };
    // sói nói: khung lời hiện mặt sói (khung chỉ biết mặt người dân, không biết nhân vật tự vẽ)
    const soi = async t => { for (const s of [].concat(t)) { const w = m.say(s, 'soi'), b = C.el.querySelector('.CT-say b'); if (b) b.textContent = '🐺'; await w; } };
    const pigs = [], home = {}, SH = ['#5cc8ff', '#ffd23f', '#7ed957'];
    const pigsAt = (list) => list.forEach(([x, z], i) => { if (!pigs[i]) pigs[i] = actor(m, 'pig', bx + x, bz + z, { shirt: SH[i] }); else pigs[i].at(bx + x, 0, bz + z); pigs[i].show(true); });
    // dựng một ngôi nhà ở lô x: tường rơi xuống rồi tới mái
    const build = (k, x, z = HZ, s = 1) => {
      const w = m.prop(p => wall(p, k), x, 3, z, { s, sr: 2.4 * s }), r = m.prop(p => roof(p, k), x, 7, z, { s, shadow: false }); r.g.visible = false; const h = { k, w, r, x, z, s, kill() { h.off = true; w.remove(); r.remove(); } };
      G.sfx('pop'); h.done = bg(w.move(x, 0, z, 300).then(() => { r.g.visible = true; return r.move(x, HR[k] * s, z, 300); }).then(() => { if (!h.off) G.sfx('pop'); })); return h;
    };
    const raise = async (k, x) => { const h = build(k, x); await h.done; return h; };
    const wind = async (x, y, z, dx, dz) => { const w = m.prop(p => windy(p, 1.3), x, y, z, { ry: Math.atan2(dx, dz), s: 1.55, shadow: false }); await w.move(x + dx, y, z + dz, 700); w.remove(); };

    // 1. (mức 1, 2) GỌI ĐÚNG SỐ HEO
    if (!L3) {
      const k = pick(NU), n = D[k].n;
      // khung rải ngẫu nhiên, có lúc hai heo sát nhau: heo nào vừa hiện ra thì xếp lại vào chỗ thoáng
      const CHO = [[-6.6, 2], [-2.4, 1.4], [2.4, 1.4], [6.6, 2], [-5, 6.8], [0, 5.6], [5, 6.8]].map(([x, z]) => ({ x: bx + x, z: bz + z }));
      const gian = () => { const L = C.W.pads.filter(s => !s.off && s.o.icon === '🐷'); for (const s of L) if (!s.gian) { const xa = (c, r) => L.every(o => o === s || !o.gian || Math.hypot(o.x - c.x, o.z - c.z) > r) && Math.hypot(C.player.x - c.x, C.player.z - c.z) > 2.6, c = pick(CHO.filter(c => xa(c, 4.2))) || pick(CHO.filter(c => xa(c, 3))); if (c) s.to(c.x, c.z); s.gian = 1; } };
      C.W.ticks.add(gian); m.clean(() => C.W.ticks.delete(gian));
      await m.count({ key: 'nghe-' + k, label: 'Nghe: ' + D[k].q, n, spread: 3, item: { icon: '🐷', build: p => { legs(p, PINK); pigBody(p, '#5cc8ff'); p.at(0, 1.35, 0, 0, h => pigHead(h)); } },
        ask: again => m.say(again ? [EN(D[k].q), ...(L1 ? word(k) : [])] : [T.heo, EN(D[k].q)]), explain: g => [goi(g), P.again, ...word(k)], brief: () => [EN(D[k].q), ...word(k)] });
      C.W.ticks.delete(gian); C.freeze(true);
    }

    // 2. BA NGÔI NHÀ: mức 1 heo tự dựng cho con xem và nghe tên, mức 2, 3 con xếp theo First, Next, Last
    pigsAt([[-9.6, 3.4], [9.8, 3], [2.9, 1.8]]);
    if (L1) {
      C.freeze(true); await m.walk(bx, bz + 11); C.player.yaw = PI; m.shot({ x: bx, z: bz + 2, y: 2.4, yaw: 0, dist: 20, pitch: .34 });
      for (const [i, k] of HO.entries()) { pigs[i].st.anim = 'cheer'; [home[k]] = await Promise.all([raise(k, bx + LX[k]), m.say([EN(D[k].en), D[k].vi])]); pigs[i].st.anim = 'idle'; }
      free();
    } else {
      const O = OR.banha;
      await m.order({ key: 'thutu-banha', label: 'Xếp: ' + O.name, items: O.it.map((k, pos) => ({ k, pos, y: 1.6, build: mini(k, .5) })), ...FRONT,
        ask: () => m.say([O.ask, ...O.en.map(EN)]), explain: (it, pos) => [...chosen(it.k), O.bad[Math.min(pos, 1)]], brief: (it, pos) => [P.need, EN(O.en[pos])],
        placed: async (it, pos) => { const p = pigs[pos]; p.st.anim = 'cheer'; [home[it.k]] = await Promise.all([raise(it.k, bx + LX[it.k]), m.say(EN(O.en[pos]))]); p.st.anim = 'idle'; } });
    }

    // 2b. (mức 3) ĐƯA HEO VÀO NHÀ: nghe nhà nào, mấy chú heo
    if (L3) {
      const two = some(HO, 2), nn = G.shuffle(['one', 'two']), want = { straw: 0, sticks: 0, bricks: 0 }, W0 = [[-5, 10.3], [-3.5, 10.7], [-2, 10.3]]; two.forEach((k, i) => { want[k] = D[nn[i]].n; });
      let put = []; const cho = (k, j) => [LX[k] + (j - 1) * 1.15, 3], add = async (k, fast) => { if (put.length >= 3) return; const i = put.length, j = put.filter(x => x === k).length; put.push(k); const [x, z] = cho(k, j); if (fast) pigs[i].at(bx + x, 0, bz + z); else { await pigs[i].go(bx + x, bz + z, 11); if (put.length <= i) return; } pigs[i].g.rotation.y = 0; }, back = () => { const i = put.length - 1; if (i < 0) return; put.pop(); pigs[i].at(bx + W0[i][0], 0, bz + W0[i][1]); pigs[i].g.rotation.y = 0; };
      const say2 = again => m.say([...(again ? [] : [T.vao]), ...two.flatMap((k, i) => [EN(D[k].en), EN(D[nn[i]].en)])]);
      pigsAt(W0); pigs.forEach(p => { p.g.rotation.y = 0; });
      await m.make({ key: `nha-heo-${two.join('-')}-${nn[0]}`, label: `Đưa heo vào nhà: ${two.map((k, i) => D[k].en + ' ' + D[nn[i]].en).join(' ')}`, shot: { z: -2.4, y: 2, dist: 23, pitch: .52 },
        build: api => { for (const k of HO) api.pad(LX[k], -2.4, '', () => { bg(add(k)); }, { k, y: .5 }); api.pad(-9.6, 4, '↩️', async () => { back(); }, { color: '#ffb98a' }); },
        check: () => { for (const k of two) if (put.filter(x => x === k).length !== want[k]) return { k }; return put.length === 3 ? true : { k: two[0] }; },
        reset: () => { while (put.length) back(); }, wrong: () => { while (put.length) back(); [two[0], two[0], two[0]].forEach(k => add(k, true)); }, solve: async fast => { while (put.length) back(); for (const k of two) for (let i = 0; i < want[k]; i++) { await add(k, fast); if (!fast) await m.nap(300); } },
        ask: say2, explain: r => { const i = two.indexOf(r.k); return [EN(D[r.k].en), D[r.k].vi, EN(D[nn[i]].en), D[nn[i]].vi]; } });
    }

    // ---------- SÓI TỚI: thổi bay nhà rơm, nhà cành cây; nhà gạch đứng vững
    C.freeze(true); const wolf = actor(m, 'wolf', bx - 1, bz + 16, { blow: 1 }); pigsAt([[-7.4, 2.7], [7.4, 2.7], [1.2, 2.6]]); pigs.forEach(p => { p.g.rotation.y = 0; });
    if (Math.hypot(C.player.x - bx, C.player.z - bz) > 30) C.tp(bx, bz + 11); await m.walk(bx - 7.2, bz + 8.6); C.player.yaw = 2.6; m.shot({ x: bx, z: bz + 2, y: 2.6, yaw: 0, dist: 20.5, pitch: .3 });
    const down = async (k, dir) => {
      const h = home[k], tuft = m.prop(p => { for (let i = 0; i < 12; i++) p.box((i % 4 - 1.5) * .7, (i % 3) * .7, ((i * 5) % 7 - 3) * .3, .7, .1, .1, k === 'straw' ? (i % 2 ? '#ffe48a' : '#d9a62e') : i % 2 ? '#c98a4b' : '#8a5a2e', { rz: i, flat: 1 }); }, h.x, .8, h.z, { shadow: false });
      const rx = h.r.g.position.x, ry = h.r.g.position.y; G.sfx('pop');
      await m.tween(1000, u => { h.r.g.position.set(rx + dir * u * 9, ry + Math.sin(u * PI) * 3 - u * 1.5, h.z - u * 3); h.r.g.rotation.z = -dir * u * 2.4; h.w.g.scale.set(1 + u * .1, Math.max(.05, 1 - u), 1 + u * .1); tuft.g.position.set(h.x + dir * u * 5, 1 + Math.sin(u * PI) * 2.6, h.z); tuft.g.scale.setScalar(1 + u); tuft.g.rotation.y = u * 3; });
      tuft.remove(); h.kill(); delete home[k];
    };
    const blowAt = async (x, z, dir, f) => { if (x === 3.7) await wolf.go(bx, bz + 4.4, 12); await wolf.go(bx + x, bz + z, 12); wolf.g.rotation.y = dir * PI / 2; wolf.st.anim = 'blow'; await wind(bx + x + dir * 1.2, 1.8, bz + z, dir * 1.6, 0); if (f) await f(); wolf.st.anim = 'idle'; };
    const inHouse = async i => { await pigs[i].go(bx + (i ? .4 : -.4), bz + 2.2, 9); pigs[i].show(false); };
    await Promise.all([m.say(T.p1), blowAt(-3.7, 1.2, -1, () => down('straw', -1)).then(() => inHouse(0))]);
    await Promise.all([m.say(T.p2), blowAt(3.7, 1.2, 1, () => down('sticks', 1)).then(() => Promise.all([inHouse(1), inHouse(2)]))]);
    await Promise.all([m.say(T.p3), blowAt(4.3, 1.4, -1, async () => { const g = home.bricks.w.g; await m.tween(700, u => { g.rotation.z = Math.sin(u * 20) * .012; }); g.rotation.z = 0; })]);
    await Promise.all([m.say(EN(D.run.q)), wolf.go(bx + 15.5, bz + 13, 11)]); wolf.show(false); free();

    // 3. ĐUỔI THEO SANG XƯỞNG VẼ, nhặt hình nộm sói đúng việc nghe được
    await m.go('art', { say: T.duoi, icon: '🐺' });
    {
      const ks = some(WO, L3 ? 2 : 1), all = L1 ? [ks[0], ks[0], ...WO.filter(k => k !== ks[0]).slice(0, 2)] : WO.flatMap(k => [k, k]), spots = (L1 ? [[-5, -4.8], [5, -4.8], [-4.4, .4], [4.4, .4]] : [[-9, -4.4], [-3, -5], [3, -5], [9, -4.4], [-4.6, .5], [4.6, .5]]).map(([x, z]) => ({ x: C.blocks.art.x + x, z: C.blocks.art.z + 8 + z }));
      await m.collect({ key: 'nghe-' + ks.join('-'), label: 'Nghe: ' + ks.map(k => D[k].q).join(' '), at: 'art', spots, items: all.map(k => ({ k, ok: ks.includes(k), y: 1.4, build: b => b.at(0, 0, -1.1, 0, p => { p.cyl(0, 0, 0, 1.45, .12, '#ffffff', { seg: 16 }); p.cyl(0, .03, 0, 1.3, .12, '#ffcb45', { seg: 16, flat: 1 }); p.at(0, .14, 0, 0, q => wolfPose(q, k), .92); }) })),
        ask: again => m.say([...(again ? [] : [T.nom]), ...ks.flatMap(k => (again && L1 ? [EN(D[k].q), D[k].mean] : [EN(D[k].q)]))]), explain: o => [...chosen(o.k), P.again, ...ks.flatMap(word)], brief: () => ks.flatMap(k => [EN(D[k].q), ...word(k)]), found: o => m.say(EN(D[o.k].en)) });
      C.freeze(true); const a = C.blocks.art; wolf.at(a.x + 4, 0, a.z + 4); wolf.show(true); wolf.st.anim = 'cheer'; G.sfx('star'); m.shot({ x: a.x + 1, z: a.z + 6, y: 2, yaw: 0, dist: 15, pitch: .36 }); await m.nap(900); await wolf.go(a.x - 12, a.z + 13, 12); wolf.show(false); free();
    }

    // 4. TÌM SÓI quanh nhà gạch: trên mái, trước cửa, trong nồi
    const WHERE = { roof: [-6.4, 4.4], door: [0, 6], pot: [6.4, 5] }, HIDE = { roof: [-.7, HR.bricks + 1.15, .5], door: [0, 0, 3], pot: [6.4, .55, 1] }, MAU = { roof: '#ffd97a', door: '#8fd3ff', pot: '#b7ec9c' };      // dấu ❓ cùng màu với ô đứng của nó
    const tub = m.prop(pot, bx + 6.4, 0, bz + 1), lad = m.prop(ladder, bx - 2.75, 0, bz + 1.5, { ry: .35, shadow: false });
    await m.go({ x: bx, z: bz + 10 }, { say: T.ve, icon: '🏗️' }); C.freeze(true); await m.walk(bx, bz + 11.5); C.player.yaw = PI;
    const marks = {}; for (const k of AT) { const [x, y, z] = HIDE[k], w = WHERE[k]; const l = marks[k] = m.label(`<div class="CT-bang" style="background:${MAU[k]}">❓</div>`, { x: bx + x, y: k === 'roof' ? 4.6 : k === 'pot' ? 2.3 : 1.4, z: bz + z }, { far: 300, min: .6, max: .8 }); l.el.style.pointerEvents = 'auto'; l.el.onclick = () => { if (!C.player.frozen) { G.sfx('tap'); C.walkTo(bx + w[0], bz + w[1], { near: .5 }); } }; }
    const pop = async k => { const [x, y, z] = HIDE[k]; marks[k].hide = true; wolf.at(bx + x, y, bz + z); wolf.show(true); wolf.g.rotation.y = 0; G.sfx('star'); await m.tween(420, u => { wolf.g.scale.setScalar(.2 + u * .8); }); wolf.st.anim = k === 'door' ? 'cheer' : 'idle'; };
    const chip = async (k, f) => { const [x, y, z] = HIDE[k], c = m.prop(chick, bx + x, y, bz + z); marks[k].hide = true; bg(c.move(bx + x, y, bz + z + .1, 700, 1.6)); try { await f(); } finally { c.remove(); marks[k].hide = false; } };
    if (!L3) {
      const k = pick(AT); C.shot({ x: bx, z: bz + 4, y: 2, yaw: 0, dist: 21, pitch: .44 });
      await m.choose({ key: 'nghe-' + k, label: 'Nghe: ' + D[k].q, options: AT.map(o => ({ k: o, ok: o === k, y: .5, color: MAU[o], at: { x: bx + WHERE[o][0], z: bz + WHERE[o][1] } })), ask: again => m.say([...(again ? [] : [T.tron]), EN(D[k].q), ...(again && L1 ? [D[k].mean] : [])]),
        explain: o => chip(o.k, () => m.say([P.you, EN(D[o.k].en), D[o.k].mean, P.again, ...word(k)])), brief: o => chip(o.k, () => m.say([EN(D[k].q), ...word(k)])), after: async () => { await Promise.all([pop(k), soi(T.ra)]); await m.say(D[k].vi); } });
    } else {
      const ks = some(AT, 2); let went = [], flags = []; const mark = k => { if (went.length >= 2 || went.includes(k)) return; went.push(k); const [x, , z] = HIDE[k]; marks[k].hide = true; flags.push(m.label(`<div class="CT-c item" style="background:#d9ffc9">${went.length}</div>`, { x: bx + x, y: k === 'roof' ? 4.6 : k === 'pot' ? 2.3 : 1.4, z: bz + z }, { far: 300, min: .6, max: .9 })); G.sfx('star'); }, clear = () => { went = []; flags.splice(0).forEach(f => f.remove()); AT.forEach(k => { marks[k].hide = false; }); };
      await m.make({ key: 'nghe-' + ks.join('-'), label: 'Nghe: ' + ks.map(k => D[k].q).join(' '), shot: { z: -3.2, y: 2, dist: 23, pitch: .46 },
        build: api => { for (const k of AT) api.pad(WHERE[k][0], WHERE[k][1] - 8, '', () => mark(k), { k, y: .5, color: MAU[k] }); api.pad(-9.6, 4, '↩️', clear, { color: '#ffb98a' }); },
        check: () => { const i = ks.findIndex((k, j) => went[j] !== k); return i < 0 ? true : { i, k: went[i] }; }, reset: clear, wrong: () => { clear(); [ks[1], ks[0]].forEach(mark); }, solve: async fast => { clear(); for (const k of ks) { mark(k); if (!fast) await m.say(EN(D[k].q)); } },
        ask: again => m.say([...(again ? [] : [T.tron2]), ...ks.map(k => EN(D[k].q))]), explain: r => [...(r.k ? [P.you, EN(D[r.k].en), D[r.k].mean] : [T.lai]), P.need, EN(D[ks[r.i]].en), D[ks[r.i]].mean],
        after: async () => { flags.splice(0).forEach(f => f.remove()); await pop(ks[0]); await m.nap(300); const [x, y, z] = HIDE[ks[1]]; await wolf.move(bx + x, y, bz + z, 800, 2.5); G.sfx('pop'); await soi(T.ra); } });
    }
    Object.values(marks).forEach(l => l.remove());

    // ---------- SÓI KỂ THẬT: chỉ tập thổi nến
    C.freeze(true); await m.walk(bx - 5, bz + 8); C.player.yaw = 2.2; wolf.g.scale.setScalar(1); await wolf.move(bx + 2.2, 0, bz + 5.2, 800, 1.5); wolf.st.anim = 'idle'; wolf.g.rotation.y = -.35; m.shot({ x: bx, z: bz + 4.6, y: 2.1, yaw: 0, dist: 13.5, pitch: .24 });
    const come = bg(Promise.all(pigs.map(async (p, i) => { p.at(bx, 0, bz + 2.4); p.show(true); await p.go(bx - 2.9 + i * 1.7, bz + 4 - (i % 2) * .5, 6); p.g.rotation.y = .7; })));
    await soi([T.nen, T.loi]); await come; pigs.forEach(p => { p.st.anim = 'cheer'; }); await m.nap(800); pigs.forEach(p => { p.st.anim = 'idle'; }); free();
    pigsAt([[-10.4, 3], [-11.2, 6], [10.9, 6.4]]); pigs.forEach((p, i) => { p.g.rotation.y = i < 2 ? .4 : -.4; }); wolf.remove(); const w2 = actor(m, 'wolf', bx + 10.6, bz + 3, { ry: -.4, party: 1, blow: 1 }); tub.remove(); lad.remove();      // cả bọn ngồi hai bên nghe con kể chuyện

    // 5. KỂ LẠI CHUYỆN theo First, Next, Last
    {
      const O = OR.cauchuyen;
      await m.order({ key: 'thutu-cauchuyen', label: 'Xếp: ' + O.name, items: O.it.map((k, pos) => ({ k, pos, y: 1.6, build: p => p.at(0, 0, -.8, 0, q => SCENE[k](q)) })), at: { x: bx, z: bz + 11.2 }, shot: { ...FRONT.shot, z: bz + 8.3 }, ask: () => m.say([O.ask, ...O.en.map(EN)]),
        explain: (it, pos) => [...chosen(it.k), O.bad[Math.min(pos, 1)]], brief: (it, pos) => [P.need, EN(O.en[pos])], placed: (it, pos) => m.say(EN(O.en[pos])) });
    }

    // 6. XÂY NHÀ CHO SÓI: nghe nhà làm bằng gì (mức 3: hai nhà)
    {
      const ks = some(HO, L3 ? 2 : 1), lot = [[-7.4, HZ, 1], [7.4, HZ, .72]]; let cur = [], hs = []; const clear = () => { hs.splice(0).forEach(h => h.kill()); cur = []; };
      const set = k => { if (cur.length >= ks.length) { if (L3) return; clear(); } const i = cur.length; cur.push(k); const [x, z, s] = lot[i]; hs.push(build(k, bx + x, z, s)); };
      const sign = L3 ? [['🐺', 0], ['🧸', 1]].map(([e, i]) => m.label(`<div class="CT-c item">${i + 1} ${e}</div>`, { x: bx + lot[i][0], y: .2, z: HZ + 2.6 }, { far: 300, min: .5, max: .7 })) : [];
      await m.make({ key: 'nghe-' + ks.join('-'), label: 'Nghe: ' + ks.map(k => D[k].q).join(' '), shot: { z: -2.6, y: 2.2, dist: 23, pitch: .5 },
        build: api => { G.shuffle(HO.slice()).forEach((k, i) => api.pad((i - 1) * 5, -.6, '', () => set(k), { k, y: 1, build: p => p.at(0, 0, -1, 0, q => pile(k)(q)) })); if (L3) api.pad(-9.6, 4, '↩️', clear, { color: '#ffb98a' }); },
        check: () => { const i = ks.findIndex((k, j) => cur[j] !== k); return i < 0 ? true : { i, k: cur[i] }; }, reset: clear, wrong: () => { clear(); set(HO.find(k => k !== ks[0])); }, solve: async fast => { clear(); for (const k of ks) { set(k); if (!fast) await hs[hs.length - 1].done; } },
        ask: again => m.say([...(again ? [] : [T.nha, ...(L3 ? [T.nha2] : [])]), ...ks.map(k => EN(D[k].q)), ...(again && L1 ? [D[ks[0]].mean] : [])]), explain: r => [...(r.k ? chosen(r.k) : [T.lai]), P.again, ...word(ks[r.i])], brief: r => [EN(D[ks[r.i]].q), ...word(ks[r.i])], after: () => Promise.all(hs.map(h => h.done)) });
      C.freeze(true); sign.forEach(l => l.remove()); if (L3) m.prop(teddy, bx + 7.4, 0, bz + 3, {});
    }

    // ---------- TIỆC SINH NHẬT: sói thổi nến, nhà nào cũng đứng vững
    await m.walk(bx - 4.4, bz + 8); C.player.yaw = 2.5; m.shot({ x: bx, z: bz + 4, y: 2.5, yaw: 0, dist: 17, pitch: .27 });
    m.prop(cake, bx, 0, bz + 5); const fl = m.prop(flames, bx, 2.75, bz + 5, { shadow: false }); w2.at(bx + 2.7, 0, bz + 5); w2.g.rotation.y = -PI / 2; pigsAt([[-2.9, 5.4], [-1.9, 2.9], [1.6, 2.7]]); pigs.forEach((p, i) => { p.g.rotation.y = [1.4, .6, -.4][i]; p.st.anim = 'cheer'; });
    const bl = [[-10, 3], [-5, 1.5], [5, 1.2], [10, 3.4], [8.6, 6]].map(([x, z], i) => m.prop(balloon(['#ff6b6b', '#ffd23f', '#6cb8ff', '#7ed957', '#ff9fc4'][i]), bx + x, .6, bz + z, { shadow: false })); G.sfx('win');
    await m.say(T.hb); w2.st.anim = 'blow'; await m.nap(500); await wind(bx + 1.6, 2.5, bz + 5, -1.6, 0); fl.remove(); G.sfx('star'); w2.st.anim = 'cheer'; m.play('cheer', 1500).catch(() => {});
    await Promise.all([m.say(T.phu), ...bl.map((b, i) => b.move(b.x, 6 + i % 3, b.z, 2400))]);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => [...new Set([...Object.values(P), ...Object.values(T), ...[1, 2, 3].map(goi), ...Object.values(D).flatMap(d => [EN(d.en), d.vi, ...(d.q ? [EN(d.q), EN(d.key), d.mean] : [])]), ...Object.values(OR).flatMap(o => [o.ask, ...o.bad, ...o.en.map(EN)])])];

  C.mission({ id: 'c_pigs', kid: 'bum', thay: 'ch_pigs', area: 'en', skill: 'en.truyen', title: 'Ba Chú Heo Xây Nhà', icon: '🐷', giver: 'nbuild', levels: 3, total: [5, 6, 6], story, end, steps, lines, quai });
})();


// Nhiệm vụ "Thợ lắp robot khổng lồ" (c_raprobot, thay trò cũ raprobot): nghe một tới bốn lệnh liền rồi vác đúng bộ phận về lắp robot cao gấp ba bé,
// có nam châm bay nhấc hộ, có hàng gửi nhầm ở Bưu Điện, có hai bạn robot cùng nhờ. Đống đồ thừa tự ráp thành bạn Út Thừa, rồi cả đội đi diễu hành, bé ngồi trên vai robot
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, X = G.XK, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const INK = '#2b3560', DARK = '#4a4560', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff7a6b', STEEL = '#b9c6d6', MAT = { head: '#8fd3ff', body: '#ffb98a', eyes: '#cdb4ff', base: '#b7ec9c', arm: '#ff9fc4' }, KEYS = Object.keys(MAT);
  const rnd = n => Math.floor(Math.random() * n), any = (a, n) => G.shuffle(a).slice(0, n), hue = k => X.COL[k].h, lin = e => (e < .5 ? Math.sqrt(e / 2) : 1 - Math.sqrt((1 - e) / 2)), env = u => Math.max(0, Math.min(1, u * 6, (1 - u) * 6)), mix = (a, b, u) => a + (b - a) * u;
  const note = (...a) => { if (G.BK && G.BK.note && !G.isSpeaking()) G.BK.note(...a); };

  // ---------- lệnh: vi, en chép nguyên từ trò cũ; ten dùng khi bé lấy nhầm
  const CO = (v, vi, en, ten) => ({ v, vi, en: EN(en), ten: `Đây là ${ten}.` });
  const SL = {
    head: [CO('tron', 'Lắp đầu hình tròn.', 'Put on the round head.', 'đầu hình tròn'), CO('vuong', 'Lắp đầu hình vuông.', 'Put on the square head.', 'đầu hình vuông'), CO('tam', 'Lắp đầu tam giác.', 'Put on the triangle head.', 'đầu tam giác')],
    body: ['do', 'vang', 'duong'].map(v => CO(v, `Lắp thân ${X.COL[v].t}.`, `Put on the ${X.COL[v].en} body.`, `thân ${X.COL[v].t}`)),
    eyes: [1, 2, 3].map(v => CO(v, `Gắn ${G.NUM[v]} con mắt.`, ['', 'Give it one eye.', 'Give it two eyes.', 'Give it three eyes.'][v], `${G.NUM[v]} con mắt`)),
    base: [CO('banh', 'Lắp bánh xe.', 'Put on the wheels.', 'bánh xe'), CO('chan', 'Lắp đôi chân.', 'Put on the legs.', 'đôi chân'), CO('xich', 'Lắp dây xích.', 'Put on the tracks.', 'dây xích')],
    arm: [CO('kep', 'Gắn tay kẹp.', 'Put on the claws.', 'tay kẹp'), CO('tay', 'Gắn tay tròn.', 'Put on the round hands.', 'tay tròn')],
  };
  const T = {
    one: 'Con nghe lệnh rồi lắp nhé.', two: 'Có hai lệnh. Con nghe hết nhé.', three: 'Có ba lệnh. Con nghe hết nhé.', four: 'Có bốn lệnh. Con nghe hết nhé.', en: 'Lần này robot nói tiếng Anh.', again: 'Con nghe lại lệnh này nhé.', miss: 'Chỗ này chưa lắp.', yes: 'Robot chạy được rồi!',
    vac: 'Con vác đúng món về cho robot nhé.', nam: 'Con giẫm lên món nào, nam châm nhấc món đó.', thuTu: 'Con giẫm lên từng món theo đúng thứ tự nhé.', cho: 'Món này robot cần, nhưng chưa tới lượt.',
    buuDien: 'Đồ của bạn này đang nằm ở Bưu Điện.', nhat: 'Con nhặt đủ các món robot cần nhé.', ve: 'Đủ rồi! Mình chở về xưởng nhé.',
    hai: 'Hai bạn cùng cần đồ. Con nhớ ai cần gì nhé.', mu: 'Bạn đội mũ cần:', no: 'Bạn cài nơ cần:',
    dong: 'Ơ kìa! Đống đồ thừa đang động đậy!', ut: 'Bíp bốp! Tớ tự ráp từ đồ thừa đó!', vai: 'Mình đi diễu hành nào! Con ngồi lên vai robot nhé.',
  };
  const HOW = ['', T.one, T.two, T.three, T.four], GOAL = ['Mình nghe một lệnh, lắp một món nhé.', 'Mình nghe hai lệnh liền nhé.', 'Thử thách đây! Con nhớ thật nhiều lệnh nhé.'];
  const story = (h, s, lv) => [`${h} ơi, xưởng robot cần một thợ lắp thật giỏi!`, GOAL[(lv || 1) - 1]], end = 'Cả đội robot xếp hàng cảm ơn con! Con nghe lệnh rất giỏi!';

  // ---------- bộ phận, gốc ở giữa đáy (tay: gốc ở vai; mắt: gốc ở giữa kính). Robot cao 6, bé cao 2,2
  const F = { rx: PI / 2, flat: 1 }, TOP = { tron: 2, vuong: 1.9, tam: 1.75 }, EYE = { tron: [1.12, .98], vuong: [1.08, .92], tam: [.82, .82], null: [1.08, .5] };
  const claw = (p, s) => { p.ball(0, 0, 0, .4, SUN, { seg: 10 }); p.cyl(0, -1.25, 0, .19, 1.2, STEEL, { seg: 8 }); for (let i = 0; i < 3; i++) p.cyl(0, -1.1 + i * .35, 0, .25, .12, INK, { seg: 8 }); p.cyl(0, -1.45, -.2, .3, .4, CORAL, { rx: PI / 2, seg: 10 }); for (const e of [-1, 1]) { p.box(e * .36, -1.86, 0, .2, .55, .34, CORAL, { rz: e * .5 }); p.box(e * .34, -2.24, 0, .18, .5, .34, CORAL, { rz: -e * .55 }); } void s; };
  const hand = (p, s) => { p.ball(0, 0, 0, .4, SUN, { seg: 10 }); p.cyl(0, -1.25, 0, .27, 1.25, '#ffffff', { seg: 10, r2: .24 }); p.cyl(0, -1.3, 0, .33, .2, INK, { seg: 10 }); p.ball(0, -1.7, 0, .52, SUN, { seg: 14 }); p.ball(-s * .42, -1.5, .18, .2, SUN, { seg: 8 }); };
  const DRAW = {
    head(p, v, o) {
      const c = o.hc; p.cyl(0, -.28, 0, .55, .3, STEEL, { seg: 12 });
      if (v === 'tron') p.ball(0, 1, 0, 1.06, c, { seg: 20 }); else if (v === 'vuong') p.soft(0, 0, 0, 2.15, 1.95, 1.75, c, { b: .16 }); else p.roof(0, 0, 0, 2.95, 2.3, 1.6, c);
      const [ex, ey] = v === 'tam' ? [1.18, .3] : [1.08, 1]; for (const s of [-1, 1]) p.cyl(s * ex, ey, 0, .3, .2, CORAL, { rz: -s * PI / 2, seg: 10 });
      if (!o.non) { p.cyl(0, TOP[v] - .02, 0, .07, .5, STEEL, { seg: 6 }); p.ball(0, TOP[v] + .6, 0, .2, CORAL, { seg: 9 }); }
    },
    body(p, v) { const c = hue(v); p.soft(0, 0, 0, 2.5, 2.25, 1.75, c, { b: .22 }); p.box(0, .1, 0, 2.54, .24, 1.79, INK); p.soft(0, .75, .8, 1.7, 1, .2, '#ffffff', { b: .08 }); for (const [x, y, h, r] of [[-.55, 1.2, .3, PI / 2], [-.22, 1.05, .42, -.4], [.05, 1.02, .5, .35], [.4, 1.2, .55, PI / 2]]) p.box(x + (r > 1 ? h / 2 : 0), y, .92, .09, h, .05, INK, { rz: r, flat: 1 }); for (let i = 0; i < 3; i++) p.cyl(-.45 + i * .45, .5, .86, .13, .08, [CORAL, SUN, '#7ed957'][i], { ...F, seg: 9 }); },
    eyes(p, v) { p.soft(0, -.38, 0, v * .6 + .24, .76, .2, INK, { b: .09 }); for (let i = 0; i < v; i++) { const x = (i - (v - 1) / 2) * .6; p.ball(x, 0, .1, .28, '#ffffff', { seg: 12, sz: .6 }); p.ball(x, 0, .24, .14, '#1d1830', { seg: 8, sz: .6 }); p.ball(x + .05, .07, .33, .045, '#ffffff', { seg: 5 }); } for (let i = -2; i <= 2; i++) p.box(i * .12, -.7 + i * i * .035, .06, .13, .09, .08, INK, { flat: 1, rz: i * .28 }); },
    base(p, v) {
      if (v === 'banh') { p.box(0, .95, 0, 1.7, .56, 1.1, STEEL); for (const s of [-1, 1]) p.at(s * .78, .82, .1, s * .5, q => { q.cyl(0, 0, -.25, .82, .5, DARK, { ...F, seg: 20 }); q.cyl(0, 0, .2, .5, .1, '#ffffff', { ...F, seg: 16 }); q.cyl(0, 0, .26, .3, .1, SUN, { ...F, seg: 12 }); }); }
      else if (v === 'chan') { p.box(0, 1.1, 0, 1.8, .42, 1.1, STEEL); for (const s of [-1, 1]) { p.cyl(s * .58, .3, 0, .24, .85, CORAL, { seg: 10 }); p.ball(s * .58, .78, .06, .31, STEEL, { seg: 9 }); p.soft(s * .62, 0, .2, .92, .46, 1.45, SUN, { b: .16 }); p.box(s * .62, 0, .2, .94, .12, 1.47, INK); } }
      else { p.box(0, .9, 0, 1.7, .6, 1.4, STEEL); for (const s of [-1, 1]) { p.soft(s * .95, 0, 0, .86, 1.15, 2.5, DARK, { b: .42 }); for (let i = 0; i < 5; i++) p.box(s * .95, .16 + i * .2, 1.08 + sin((i + .5) / 5 * PI) * .17, .9, .09, .1, '#c9c4dd', { flat: 1 }); for (let i = 0; i < 6; i++) p.box(s * .95, 1.12, -.95 + i * .38, .9, .09, .16, '#c9c4dd', { flat: 1 }); for (const z of [-.72, 0, .72]) p.cyl(s * 1.36, .56, z, .27, .08, SUN, { rz: -s * PI / 2, seg: 10, flat: 1 }); } }
    },
    arm(p, v) { p.cyl(-1, -.06, 0, .12, 2, STEEL, { rz: -PI / 2, seg: 8 }); for (const s of [-1, 1]) p.at(s, 0, 0, 0, q => (v === 'kep' ? claw : hand)(q, s)); },
  };
  // bộ phận bày trên sàn hoặc đội trên đầu: [cỡ, nhấc lên, xoay]
  const LAY = { head: [.86, .3, 0], body: [.78, 0, 0], eyes: [1.05, 1.02, 0], base: [.86, 0, .45], arm: [.8, 2.02, 0] };
  const part = (p, it, y = 0) => { const [k, up, ry] = LAY[it.s]; p.at(0, y + up, 0, it.s === 'base' && it.v === 'xich' ? .75 : ry, q => DRAW[it.s](q, it.v, it), k); };
  const mat = (p, s) => { p.cyl(0, -.08, 0, 1.45, .14, INK, { seg: 24 }); p.cyl(0, 0, 0, 1.3, .12, MAT[s], { seg: 24, flat: 1 }); }, stand = (p, it) => { mat(p, it.s); if (it.s === 'eyes') p.cyl(0, .1, -.12, .13, .75, STEEL, { seg: 8 }); part(p, it, .12); };

  // ---------- robot khổng lồ. r: { head, body, eyes, base, arm } (null là chỗ trống, lộ ra giá lắp)
  const HAT = { mu: p => { p.ball(0, .02, 0, .8, SUN, { seg: 16, sy: .75 }); p.cyl(0, -.02, 0, 1.05, .12, SUN, { seg: 18 }); p.soft(0, .1, 0, .26, .6, 1.3, '#fff0b0', { b: .1 }); }, no: p => { for (const s of [-1, 1]) p.ball(s * .55, .3, 0, .5, '#ff5fa2', { seg: 12, sy: .75, sz: .5, rz: s * .4 }); p.ball(0, .3, .06, .26, '#ffd23f', { seg: 9 }); } };
  function robot(m, x, z, r, o = {}) {
    const g = new window.THREE.Group(), mk = (to, x, y, z) => { const q = new window.THREE.Group(); q.position.set(x, y, z); to.add(q); return q; }, inn = mk(g, 0, 2.8, 0), all = mk(inn, 0, -2.8, 0), up = mk(all, 0, 1.5, 0), hd = mk(up, 0, 2.5, 0), aR = mk(up, -1.5, 1.8, 0), aL = mk(up, 1.5, 1.8, 0), M = {}, hc = o.hc;
    const B = { g, hd, up, aL, aR, r: {}, x, z, y: 0, yaw: 0, s: o.s || 1, hc, inn, tr: null, joy: 0, walk: 0, ph: Math.random() * 6 };
    const del = k => { (M[k] || []).forEach(q => { q.parent && q.parent.remove(q); q.traverse(e => e.geometry && e.geometry.dispose()); }); M[k] = []; }, add = (k, to, f) => { const p = new C.Paint(); f(p); const q = p.mesh(); to.add(q); (M[k] = M[k] || []).push(q); return q; };
    const eyeAt = () => { const [y, z] = EYE[B.r.head || null]; (M.eyes || []).forEach(q => q.position.set(0, y, z)); };
    B.set = (s, v) => {
      del(s); B.r[s] = v; if (s === 'head') { eyeAt(); if (B.hat) B.hat.position.y = TOP[v || 'vuong']; } if (!v) return;
      if (s === 'arm') { const [l, k] = v === 'lech' ? [claw, hand] : v === 'kep' ? [claw, claw] : [hand, hand]; add(s, aL, p => l(p, 1)); add(s, aR, p => k(p, -1)); } else add(s, { head: hd, body: up, eyes: hd, base: all }[s], p => DRAW[s](p, v, { hc, non: !!o.hat })); if (s === 'eyes') eyeAt();
    };
    B.gia = add('gia', all, p => { p.cyl(0, 0, 0, 1.6, .16, INK, { seg: 24 }); p.cyl(0, .12, 0, 1.45, .08, SUN, { seg: 24, flat: 1 }); p.cyl(0, .1, 0, .17, 5.6, '#8ea0ba', { seg: 8 }); for (const y of [1.3, 2.4, 3.8]) p.cyl(0, y, 0, .3, .18, INK, { seg: 10 }); p.cyl(-1.3, 3.3, 0, .1, 2.6, '#8ea0ba', { rz: -PI / 2, seg: 8 }); });
    if (o.hat) { B.hat = add('hat', hd, HAT[o.hat]); B.hat.position.y = 1.9; }
    KEYS.forEach(k => B.set(k, r[k])); g.scale.setScalar(B.s); C.scene.add(g); C.shadow(g, 2.1 * B.s);
    const tick = t => {
      const w = B.walk, k = t * 1.7 + B.ph, j = B.joy > t ? abs(sin(t * 9)) : 0;
      g.position.set(B.x, .14 + B.y + j * .5, B.z); g.rotation.set(0, B.yaw, w * sin(t * 7 + B.ph) * .06); inn.position.y = 2.8; inn.rotation.set(0, 0, 0); inn.scale.setScalar(1); all.position.y = -2.8 + w * abs(sin(t * 7 + B.ph)) * .22;
      up.position.y = 1.5 + sin(k) * .03; up.rotation.set(0, 0, sin(k * .7) * .025); hd.position.set(0, 2.5, 0); hd.rotation.set(B.nod > t ? sin(t * 14) * .09 : 0, sin(k * .5) * .22, B.lech || 0); aL.rotation.set(w * sin(t * 7 + B.ph) * .5, 0, .16 + sin(k) * .05 + j * 2); aR.rotation.set(-w * sin(t * 7 + B.ph) * .5, 0, -.16 - sin(k) * .05 - j * 2); if (M.eyes && M.eyes[0]) M.eyes[0].scale.setScalar(1);
      if (B.tr) B.tr.f(B, B.tr.u, M);
    };
    W.ticks.add(tick); B.kill = () => { W.ticks.delete(tick); C.scene.remove(g); C.unshadow(g); Object.keys(M).forEach(del); }; m.clean(B.kill); tick(C.now);
    B.go = (tx, tz, ms, yaw = 0) => { const x0 = B.x, z0 = B.z; B.yaw = Math.atan2(tx - x0, tz - z0); B.walk = 1; return m.tween(ms, e => { B.x = mix(x0, tx, e); B.z = mix(z0, tz, e); }).then(() => { B.walk = 0; B.yaw = yaw; }); };
    return B;
  }

  // ---------- trò vui riêng của từng robot, theo bộ phận bé vừa lắp. u: 0 tới 1
  const TRICK = {
    tron: [2900, (B, u) => { const e = env(u), v = u * 6; B.hd.position.set(mix(0, 1.5, e), mix(2.5, -.9 + 2.6 * abs(cos(v * PI)), e), mix(0, 1.1, e)); B.hd.rotation.set(0, 0, -v * 1.2 * e); B.aL.rotation.set(-1.1 * e, 0, .3 + .4 * abs(cos(v * PI))); }],                                                       // đập đầu mình như đập bóng
    vuong: [2600, (B, u) => { const e = env(u); B.hd.position.y = 2.5 + e * (1.5 + sin(u * 34) * .7 * (1 - u)); B.hd.rotation.set(0, u * 6 * PI, sin(u * 25) * .2 * e); B.aL.rotation.z = 2.4 * e; B.aR.rotation.z = -2.4 * e; }],                                                                  // đầu bật lên như lò xo
    tam: [2900, (B, u) => { B.hd.position.y = 2.5 + sin(Math.min(1, u * 1.08) * PI) ** 1.4 * 5; B.hd.rotation.y = u * 8 * PI; B.aL.rotation.z = .2 + 2.3 * env(u); B.aR.rotation.z = -.2 - 2.3 * env(u); }],                                                                                               // đầu tên lửa
    than: [2800, (B, u) => { const e = env(u); B.inn.scale.set(1 + .28 * e, 1 + .06 * e, 1 + .28 * e); B.inn.position.y = 2.8 + e * (1.5 + sin(u * 20) * .3); B.inn.rotation.z = sin(u * 13) * .14 * e; B.aL.rotation.z = 1.4 + sin(u * 50) * .7; B.aR.rotation.z = -1.4 - sin(u * 50) * .7; }],               // phồng lên bay như bóng
    mat: [2500, (B, u, M) => { if (M.eyes && M.eyes[0]) M.eyes[0].scale.setScalar(1 + env(u) * (.6 + .3 * sin(u * 30))); B.hd.rotation.set(0, sin(u * 13) * .8, sin(u * 19) * .15); B.up.rotation.x = .12 * env(u); }],                                                                                         // tròn xoe mắt nhìn quanh
    banh: [2600, (B, u) => { const a = u * 2 * PI; B.g.position.x += sin(a) * 1.5; B.g.position.z += 1.2 - cos(a) * 1.2; B.g.rotation.y = B.yaw + u * 6 * PI; B.inn.rotation.x = -.22 * env(u); B.aL.rotation.z = 1.5 * env(u); B.aR.rotation.z = -1.5 * env(u); }],                                        // xoay tít
    chan: [2300, (B, u) => { const v = u * 2 % 1, k = sin(v * PI); B.inn.position.y = 2.8 + k * 2.6; B.inn.rotation.x = -2 * PI * v * v * (3 - 2 * v); B.aL.rotation.z = .3 + k * 1.6; B.aR.rotation.z = -.3 - k * 1.6; }],                                                                                         // nhào lộn hai vòng
    xich: [2600, (B, u) => { const s = sin(u * 8 * PI) * env(u); B.g.position.x += s * .7; B.up.rotation.z = -s * .25; B.up.rotation.y = s * .5; B.hd.rotation.z = s * .3; B.aL.rotation.x = -1.3 + s; B.aR.rotation.x = -1.3 - s; }],                                                                          // lắc hông
    arm: [2500, (B, u) => { const s = sin(u * 12 * PI); B.aL.rotation.set(-1.2 - s * .55, 0, -.35); B.aR.rotation.set(-1.2 + s * .55, 0, .35); B.up.rotation.z = s * .06; B.hd.rotation.z = -s * .16; }],                                                                                                             // đánh trống bụng
  }, trickOf = (s, v) => (s === 'body' ? 'than' : s === 'eyes' ? 'mat' : s === 'arm' ? 'arm' : v), TUNE = [523, 659, 784, 659, 784, 1047, 988, 1047];

  async function steps(m, lv) {
    const R = C.blocks.robot, D = C.blocks.post, bx = R.x, bz = R.z, cz = bz + 8, RZ = cz - 4.6, team = [], used = new Set(), heap = [], HC = G.shuffle(['nhat', 'hong', 'la', 'cam', 'tim']), TH = G.shuffle(['la', 'tim', 'xam', 'hong']); let mau = 0; let n = lv === 3 ? 3 : 2, seen = {};
    const auto = ok => { n = Math.max(2, Math.min(lv === 2 ? 3 : 4, n + (ok ? 1 : -1))); }, thaw = () => { while (P.frozen) C.freeze(false); };
    const play = async (B, k) => { const [ms, f] = TRICK[k], tr = (B.tr = { f, u: 0 }), t0 = C.now; let b = -1; await m.tween(ms, e => { tr.u = lin(e); const i = Math.floor((C.now - t0) / .3); if (i !== b) { b = i; note(TUNE[i % 8] / (k === 'arm' ? 4 : 1), .22, 'square', .05); } }); if (B.tr === tr) B.tr = null; };
    const fresh = (S, x = bx, z = RZ, o) => { const hc = HC[mau++ % 5], r = { head: 'vuong', eyes: 2, body: TH.filter(c => c !== hc)[mau % 3], base: any(['banh', 'chan', 'xich'], 1)[0], arm: null }; S.forEach(s => { r[s] = null; }); const B = robot(m, x, z, r, { hc: hue(hc), ...o }); B.y = 9; G.sfx('pop'); m.tween(700, e => { B.y = 9 * (1 - e); }).catch(() => {}); return B; };
    const orders = (S, en) => S.map(s => { const o = any(SL[s], 1)[0]; return { s, o, v: o.v, t: en ? o.en : o.vi }; });
    const lai = async () => { if (!seen.lai) { seen.lai = 1; await m.say(T.again); } };                      // câu nhắc chung chỉ nói một lần, sau đó đọc luôn lệnh
    const itemOf = (B, s, o) => ({ s, v: o.v, o, hc: B.hc, non: !!B.hat });

    // cột đèn: đang đọc lệnh thứ mấy thì đèn số ấy sáng
    const lamps = (k, x = bx - 4, z = RZ) => {
      const w = 1.3, base = m.prop(p => { p.cyl(0, 0, 0, .7, .2, INK, { seg: 14 }); p.cyl(0, 0, 0, .14, 1.7, STEEL, { seg: 8 }); p.soft(0, 1.6, 0, w, k * 1.15 + .25, .5, INK, { b: .18 }); }, x, 0, z), at = i => 2.4 + (k - 1 - i) * 1.15 + .02;
      const L = Array.from({ length: k }, (_, i) => ['#7b86a8', '#ffe14a', '#7ed957'].map((c, j) => { const q = m.prop(p => { p.cyl(0, 0, 0, .46, .14, c, { ...F, seg: 18 }); p.sign(0, -.36, .16, String(i + 1), { w: .72, h: .72, bg: 'none', board: false }); }, x, at(i), z + .24, { shadow: false }); q.g.visible = !j; return q; })), done = {};
      const set = (i, j) => L[i].forEach((q, a) => { q.g.visible = a === j; q.g.scale.setScalar(j === 1 ? 1.22 : 1); });
      return { on: i => set(i, 1), off: i => set(i, done[i] ? 2 : 0), done: i => { done[i] = 1; set(i, 2); }, kill() { base.remove(); L.flat().forEach(q => q.remove()); } };
    };
    // đọc lệnh: robot gật đầu theo lời
    const reader = (ord, lp, B) => { const read = async i => { lp.on(i); const b = ord[i].B || B; b.nod = C.now + 9; try { await m.say(ord[i].t); } finally { b.nod = 0; } lp.off(i); }; return { read, all: async () => { for (let i = 0; i < ord.length; i++) { if (ord[i].who && (!i || ord[i - 1].who !== ord[i].who)) await m.say(T[ord[i].who]); await read(i); if (i < ord.length - 1) await m.nap(350); } } }; };
    const fly = async (it, from, B, ms = 650) => { const y = { head: 4, body: 1.5, eyes: 4.2, base: 0, arm: 2 }[it.s], q = m.prop(p => part(p, it), from.x, from.y, from.z, { shadow: false }); await q.move(B.x, y, B.z + (it.s === 'eyes' ? .9 : 0), ms, 1.6); q.remove(); B.set(it.s, it.v); G.sfx('correct'); B.joy = C.now + .5; };
    const above = () => ({ x: P.x, y: 2.4, z: P.z });
    const thua = its => its.forEach(it => { const i = heap.length; if (i < 9) heap.push(m.prop(p => part(p, it), bx + 12.2 + (i % 3 - 1) * 1.1, Math.floor(i / 3) * .75, bz + 4.6 + (i % 2) * .8, { s: .62, ry: i * 1.9, shadow: i < 3 })); });
    // robot xong: bỏ giá lắp, làm trò, rồi ra xếp hàng phía sau
    const show = (B, S) => { B.gia.visible = false; const ks = G.shuffle(S).map(s => trickOf(s, B.r[s])), k = ks.find(k => !used.has(k)) || ks[0]; used.add(k); return play(B, k); };
    const done = (B, S) => async () => { await Promise.all([show(B, S), m.say(T.yes)]); };
    const row = B => { const i = team.push(B) - 1, x = bx + [5.4, -9, 9, -5.4, -12.4, 12.4, 0][i]; const s0 = B.s; m.tween(1500, e => { B.s = mix(s0, .8, e); B.g.scale.setScalar(B.s); }).catch(() => {}); B.go(x, bz - .1, 1500).catch(() => {}); };
    const intro = (k, en) => async (...more) => { if (en) await m.say(T.en); await m.say(HOW[k]); for (const s of more) await m.say(s); };

    // ===== 1. VÁC VỀ LẮP: các kệ bày đủ kiểu, bé nghe lệnh, vác từng món về cho robot
    const vac = async ({ S, en, B, xong = true }) => {
      const k = S.length, ord = orders(S, en), rows = lv === 3 ? G.shuffle(S) : S, r = {}, its = []; B = B || fresh(S); const lp = lamps(k), { read, all } = reader(ord, lp, B); let hold = null, dock = null;
      const bad = () => ord.findIndex(x => !r[x.s] || r[x.s].v !== x.v), back = it => { it.p.g.visible = true; }, right = x => its.find(i => i.s === x.s && i.v === x.v);
      const take = it => { if (r[it.s] === it) return; const same = hold === it; if (hold) { back(hold); hold = null; m.carry(null); } if (!same) { it.p.g.visible = false; hold = it; m.carry({ build: p => part(p, it) }); } };
      const put = async (it = hold, from = above(), ms) => { if (!it) { B.joy = C.now + .3; return; } if (it === hold) { hold = null; m.carry(null); } it.p.g.visible = false; const old = r[it.s]; r[it.s] = it; if (old && old !== it) back(old); await fly(it, from, B, ms); };
      const drop = s => { const it = r[s]; if (it) { back(it); r[s] = null; B.set(s, null); } };
      const wide = rows.map((s, i) => { const c = SL[s].length; return k === 1 ? [[-7.4, 1], [3.9, 1], [-3.9, 1]].slice(0, c) : Array.from({ length: c }, (_, j) => [(i % 2 ? 1 : -1) * (3.6 + (i % 2 ? j : c - 1 - j) * 3.2), k < 3 ? .8 : i < 2 ? -1.2 : 3]); });
      const ok = await m.make({
        key: `lap-${k}${en ? '-en' : ''}`, label: `Nghe ${k} lệnh ${en ? 'tiếng Anh ' : ''}lắp robot`, okAt: [9.4, 6.3], shot: { z: .2, y: 2.7, dist: 22, pitch: .49 },
        build(api) {
          rows.forEach((s, i) => G.shuffle(SL[s]).forEach((o, j) => { const [x, z] = wide[i][j], it = itemOf(B, s, o); it.pad = api.pad(x, z, '', () => take(it), { pad: false, y: 1.3, build: p => { mat(p, s); if (s === 'eyes') p.cyl(0, .1, -.12, .13, .75, STEEL, { seg: 8 }); } }); it.p = api.prop(p => part(p, it), x, .12, z, { shadow: false }); its.push(it); }));
          dock = api.pad(0, -1.7, '', () => put(), { y: .4, build: p => { p.cyl(0, .12, 0, .75, .1, '#ffffff', { seg: 16, flat: 1 }); for (let i = 0; i < 8; i++) p.box(cos(i * PI / 4) * .82, .12, sin(i * PI / 4) * .82, .3, .1, .3, '#ffffff', { ry: -i * PI / 4, flat: 1 }); p.cyl(0, .2, 0, .32, .05, INK, { seg: 10, flat: 1 }); } });
        },
        di: () => { const i = bad(); if (i < 0) return []; const it = right(ord[i]); return hold && ord.some(x => x.s === hold.s && x.v === hold.v) ? [dock] : [it.pad, dock]; },
        check: () => bad() < 0 || { i: bad() }, reset: () => {},
        wrong() { ord.forEach((x, i) => { const it = i === k - 1 ? its.find(a => a.s === x.s && a.v !== x.v) : right(x); drop(x.s); it.p.g.visible = false; r[x.s] = it; B.set(x.s, it.v); }); },
        async solve(fast) { if (hold) { back(hold); hold = null; m.carry(null); } for (let i = 0; i < k; i++) { const x = ord[i], it = right(x); if (r[x.s] === it) continue; if (!fast) await read(i); await put(it, { x: it.p.x, y: .3, z: it.p.z }, fast ? 200 : 900); } },
        ask: async again => { if (!again) { if (seen.vac) await intro(k, en)(); else await intro(k, en)(...(en ? [] : [T.vac])); seen.vac = 1; } await all(); },
        explain: async ({ i }) => { const x = ord[i], it = r[x.s]; await m.say(it ? it.o.ten : T.miss); drop(x.s); await lai(); await read(i); }, brief: ({ i }) => drop(ord[i].s), reask: [],
        after: async () => { if (hold) { back(hold); hold = null; m.carry(null); } if (xong) await done(B, S)(); else { B.joy = C.now + 1; await m.nap(700); } },
      });
      thua(its.filter(it => r[it.s] !== it).slice(0, 2)); its.forEach(it => it.p.remove()); lp.kill(); if (xong) row(B); return ok;
    };

    // ===== 2. NAM CHÂM BAY: giẫm lên từng món đúng thứ tự vừa nghe, nam châm trên đầu nhấc món đó lên lắp
    const namCham = async ({ S, en, B, xong = true }) => {
      const k = S.length, ord = orders(S, en); B = B || fresh(S); const lp = lamps(k), { read, all } = reader(ord, lp, B), fly0 = { x: bx, y: 9, z: RZ, to: null };
      const d = m.prop(p => { p.soft(0, 1.2, 0, 1.3, .6, 1.1, SUN, { b: .2 }); for (const s of [-1, 1]) p.ball(s * .27, 1.5, .55, .14, INK, { seg: 8 }); p.ring(0, .72, 0, .62, .24, CORAL, { seg: 16 }); p.box(0, .72, 0, 1.3, .75, .1, CORAL); for (const s of [-1, 1]) p.box(s * .62, -.12, 0, .5, .4, .5, '#ffffff'); p.cyl(0, 1.75, 0, .08, .4, STEEL, { seg: 6 }); p.part(0, 2.15, 0, q => { for (const a of [0, PI / 2]) q.box(0, 0, 0, 3, .07, .34, '#8fd3ff', { ry: a }); }, (g, t) => { g.rotation.y = t * 22; }); }, bx, 9, RZ, { s: .8, sr: .6 });
      const tk = (t, dt) => { const q = fly0.to || { x: P.x, y: 5.2, z: P.z - 1.2 }, e = 1 - Math.exp(-(dt || .04) * (fly0.to ? 9 : 5)); for (const a of ['x', 'y', 'z']) fly0[a] += (q[a] - fly0[a]) * e; d.g.position.set(fly0.x, fly0.y + sin(t * 3) * .12, fly0.z); d.g.rotation.z = Math.max(-.3, Math.min(.3, (fly0.x - q.x) * .06)); if (fly0.p) fly0.p.g.position.set(fly0.x, fly0.y - 1.7, fly0.z); }; W.ticks.add(tk); m.clean(() => W.ticks.delete(tk));
      const extra = G.shuffle(S).flatMap(s => { const o = any(SL[s].filter(o => o !== ord.find(x => x.s === s).o), 2); return o.map((o, i) => ({ s, o, i })); }).sort((a, b) => a.i - b.i).slice(0, k === 1 ? 2 : Math.min(7 - k, k + 1)), its = [...ord.map((x, i) => ({ ...itemOf(B, x.s, x.o), pos: i })), ...extra.map(e => itemOf(B, e.s, e.o))].map(it => ({ ...it, pad: false, y: 1.3, build: p => stand(p, it) }));
      const ok = await m.order({
        key: `nhac-${k}${en ? '-en' : ''}`, label: `Nghe ${k} lệnh ${en ? 'tiếng Anh ' : ''}đúng thứ tự`, items: its, at: { x: bx, z: cz + 2.4 }, gap: [0, 0, 0, 5.6, 5, 4.4, 3.75, 3.2][its.length], shot: { x: bx, z: cz + .4, y: 2.4, dist: 23, pitch: .46 }, lift: false,
        ask: async again => { if (!again) await intro(k, en)(...(k === 1 ? [T.nam] : en ? [] : [T.thuTu])); await all(); },
        explain: async (it, i) => { await m.say(it.pos == null ? it.o.ten : T.cho); await lai(); await read(i); }, brief: (it, i) => read(i), reask: [],
        placed: async (it, i) => { const s = W.pads.find(q => q.o === it); fly0.to = { x: s.x, y: 2.9, z: s.z }; await m.nap(420); s.pad.g.visible = false; fly0.p = m.prop(p => part(p, it), s.x, 1, s.z, { shadow: false }); G.sfx('pop'); fly0.to = { x: s.x, y: 7.4, z: s.z }; await m.nap(330); fly0.to = { x: B.x, y: { head: 6, body: 3.6, eyes: 6.4, base: 2.3, arm: 4.2 }[it.s], z: B.z + .3 }; await m.nap(650); fly0.p.remove(); fly0.p = null; B.set(it.s, it.v); G.sfx('correct'); B.joy = C.now + .5; lp.done(i); fly0.to = null; },
        after: async () => { fly0.to = { x: bx + 7, y: 6.5, z: RZ }; if (xong) await done(B, S)(); else { B.joy = C.now + 1; await m.nap(700); } },
      });
      thua(its.filter(it => it.pos == null).slice(0, 2)); fly0.to = { x: bx, y: 24, z: RZ - 10 }; m.nap(1500).then(() => { W.ticks.delete(tk); d.remove(); }).catch(() => {}); lp.kill(); if (xong) row(B); return ok;
    };

    // ===== 3. HÀNG GỬI NHẦM: nghe ở xưởng, nhớ trong đầu, lái xe tới Bưu Điện nhặt đủ món rồi chở về lắp
    const buuDien = async ({ S }) => {
      const k = S.length, ord = orders(S), B = fresh(S), lp = lamps(k), { read, all } = reader(ord, lp, B); void read;
      C.freeze(true); m.shot({ x: bx, z: cz - .5, y: 2.8, yaw: 0, dist: 19, pitch: .36 }); await Promise.all([m.walk(bx, cz + 1), (async () => { await m.say(T.buuDien); await m.say(HOW[k]); await all(); })()]); m.shot(null); thaw();
      const px = D.x, pz = D.z; await m.ride('buggy'); await m.go({ x: px + 12.5, z: pz + 20.6 }, { icon: '📮', r: 5.5 }); m.unride(); await m.go({ x: px, z: pz + 9 }, { icon: '📦', r: 5 }); const got = [];
      const its = ord.flatMap(x => [itemOf(B, x.s, x.o), ...any(SL[x.s].filter(o => o !== x.o), k > 3 ? 1 : 2).map(o => itemOf(B, x.s, o))]).map(it => ({ ...it, ok: ord.some(x => x.o === it.o), y: 1.3, build: p => stand(p, it) }));
      const ok = await m.collect({
        key: `gom-${k}`, label: `Nhớ ${k} lệnh, nhặt đồ ở nơi khác`, at: 'post', items: its, ask: async again => { await m.say(T.nhat); if (again) for (const x of ord) await m.say(x.t); },
        explain: async it => { await m.say(it.o.ten); await lai(); await m.say(ord.find(x => x.s === it.s).t); }, brief: it => m.say(ord.find(x => x.s === it.s).t),
        found: async it => { got.push(it); m.carry({ build: p => { let y = 0; for (const a of got) { p.at(0, y, 0, 0, q => part(q, a), .8); y += { head: 1.9, body: 1.4, eyes: 1.2, base: 1.15, arm: 1.7 }[a.s]; } } }); await m.nap(150); },
      });
      thaw(); await m.ride('buggy', { say: T.ve }); await m.go({ x: bx - 12.5, z: bz + 20.6 }, { icon: '🤖', r: 5.5 }); m.unride(); await m.go({ x: bx, z: cz + 1 }, { icon: '🔧', r: 3 });
      C.freeze(true); m.shot({ x: bx, z: cz - 1, y: 2.8, yaw: 0, dist: 19, pitch: .36 }); P.yaw = PI; m.carry(null); let y = 2.4; const fs = got.map((it, i) => { const q = { x: P.x, y, z: P.z }; y += 1.2; void i; return [it, q]; }); for (const [it, q] of fs.reverse()) await fly(it, q, B, 700); await done(B, S)(); m.shot(null); thaw(); lp.kill();
      thua(its.filter(it => !it.ok).slice(0, 2)); row(B); return ok;
    };

    // ===== 4. HAI BẠN ROBOT: nhớ ai cần món gì, mang tới đúng bạn
    const haiBan = async k => {
      const [s1, s2, s3] = any(KEYS, 3), oA = any(SL[s1], 2), sB = k > 3 ? [s1, s2] : [s1], sA = k > 2 ? [s1, k > 3 ? s2 : s3] : [s1], o2 = any(SL[s2], 2), A = fresh(sA, bx - 4, RZ, { hat: 'mu' }), B = fresh(sB, bx + 4, RZ, { hat: 'no' });
      const mk = (b, who, s, o) => ({ B: b, who, s, o, v: o.v, t: o.vi }), ord = [...sA.map((s, i) => mk(A, 'mu', s, i ? (k > 3 ? o2[0] : any(SL[s], 1)[0]) : oA[0])), ...sB.map((s, i) => mk(B, 'no', s, i ? o2[1] : oA[1]))];
      const lp = lamps(k, bx, RZ - .6), { read, all } = reader(ord, lp), bins = [['mu', A], ['no', B]].map(([id, b]) => ({ id, b, y: .4, color: id === 'mu' ? SUN : '#ff9fc4', build: p => p.cyl(0, .12, 0, .8, .1, '#ffffff', { seg: 16, flat: 1 }) }));
      const tk = (t, dt) => { for (const b of bins) { const s = W.pads.find(q => q.o === b); if (s) b.b.x += (s.x - b.b.x) * (1 - Math.exp(-(dt || .04) * 4)); } }; W.ticks.add(tk); m.clean(() => W.ticks.delete(tk));
      const ok = await m.sort({
        key: `doi-${k}`, label: `Nhớ ${k} lệnh của hai bạn robot`, bins, gap: 8, at: { x: bx, z: cz + 1.8 }, shot: { x: bx, z: cz + .2, y: 2.8, dist: 21, pitch: .42 }, items: ord.map(x => ({ ...itemOf(x.B, x.s, x.o), bin: x.who, x })).map(it => ({ ...it, build: p => part(p, it) })),
        ask: async again => { if (!again) { await m.say(T.hai); await m.say(HOW[k]); } await all(); },
        explain: async it => { await m.say(it.o.ten); await m.say(T[it.bin]); await read(ord.indexOf(it.x)); }, brief: async it => { await m.say(T[it.bin]); await read(ord.indexOf(it.x)); }, reask: [],
        placed: async it => { m.carry(null); await fly(it, above(), it.x.B); lp.done(ord.indexOf(it.x)); },
        after: async () => { await Promise.all([show(A, sA), show(B, sB), m.say(T.yes)]); },
      });
      W.ticks.delete(tk); lp.kill(); row(A); row(B); return ok;
    };

    // ---------- năm hoặc sáu câu
    const S = k => any(KEYS, k);
    if (lv === 1) {
      const abd = any(['head', 'body', 'eyes', 'base'], 3), B = fresh(abd);                                  // ba lệnh đầu cùng lắp một bạn, bạn lớn dần
      await vac({ S: [abd[0]], B, xong: false }); await namCham({ S: [abd[1]], B, xong: false }); await vac({ S: [abd[2]], B }); await buuDien({ S: S(2) }); await namCham({ S: S(2) });
    } else if (lv === 2) { auto(await vac({ S: S(n) })); auto(await namCham({ S: S(n) })); await vac({ S: S(1), en: 1 }); auto(await buuDien({ S: S(n) })); await vac({ S: S(2), en: 1 }); auto(await namCham({ S: S(n) })); }
    else { auto(await vac({ S: S(n) })); auto(await namCham({ S: S(n) })); await vac({ S: S(2), en: 1 }); auto(await buuDien({ S: S(n) })); auto(await namCham({ S: S(n), en: 1 })); await haiBan(n); }

    // ---------- bất ngờ: đống đồ thừa tự ráp thành Út Thừa
    const hx = bx + 10.4, hz = bz + 6.2; C.freeze(true); C.pal.spot = { x: bx + 5.6, z: hz + 4.4 }; m.shot({ x: hx - 1.2, z: hz + .4, y: 1.6, yaw: 0, dist: 10.5, pitch: .3 }); await m.walk(bx + 6.8, hz + 1.8); P.yaw = 2;
    const talk = m.say(T.dong); talk.catch(() => {}); const ry = heap.map(q => q.g.rotation.y); await m.tween(1700, e => heap.forEach((q, i) => { q.g.rotation.z = sin(e * 40 + i) * .16; q.g.rotation.y = ry[i] + sin(e * 30 + i * 2) * .2; q.g.position.y = q.y0 + abs(sin(e * 26 + i)) * .25; })); await talk;
    G.sfx('star'); const ut = robot(m, hx, hz, { head: 'tam', body: 'vang', eyes: 1, base: 'chan', arm: 'lech' }, { s: .36, hc: hue('hong') }); ut.gia.visible = false; ut.lech = .3; ut.y = -2.4;
    await Promise.all([...heap.map((q, i) => q.move(hx + cos((i + .5) / heap.length * PI) * 3.6, 0, hz - .9 - sin((i + .5) / heap.length * PI) * 2.2, 700, 2.6)), m.tween(700, e => { ut.y = mix(-2.4, 0, e) + sin(e * PI) * 2; })]); m.play('cheer', 900).catch(() => {}); await Promise.all([play(ut, 'chan'), m.say(T.ut)]); heap.forEach(q => q.move(q.x, -2, q.z, 500).then(() => q.remove()).catch(() => {}));

    // ---------- diễu hành: bé ngồi trên vai robot, Út Thừa chạy trước
    const lead = team[team.length - 1], line = [lead, ...team.slice(0, -1)], N = line.length, gap = Math.min(1, 5.2 / N), my = cz + .2, ell = a => [bx + sin(a) * 8.4, my + cos(a) * 4.6], K = { u: 0, from: null, on: false }, kids = [C.hero, C.pal];
    m.shot({ x: bx, z: my - .8, y: 3.4, yaw: 0, dist: 23.5, pitch: .33 }); const go1 = m.say(T.vai); go1.catch(() => {}); ut.go(...ell(-1.2 + gap * .85), 1200).catch(() => {}); m.walk(bx - 6, my + 3).catch(() => {});
    await Promise.all(line.map((B, i) => B.go(...ell(-1.2 - i * gap), 1500, 0))); C.halt(); C.freeze(true); K.from = [P.x, P.z, C.pal.x, C.pal.z];
    // ngồi trên hai vai: tính theo robot đi đầu, đặt sau khi khung đã đặt hình hai bé
    const ride = t => { if (!K.on) return; const B = lead, c = cos(B.yaw), s = sin(B.yaw); kids.forEach((h, i) => { const e = i ? -1 : 1, dx = e * 1.75 * B.s, x = B.x + c * dx, z = B.z - s * dx, y = 3.32 * B.s + abs(sin(t * 7 + B.ph)) * .2 * B.walk, a = h.a; a.root.position.set(mix(K.from[i * 2], x, K.u), .14 + mix(0, y, K.u) + sin(K.u * PI) * 2.4, mix(K.from[i * 2 + 1], z, K.u)); a.root.rotation.set(0, mix(0, B.yaw, K.u), 0); if (K.u > .5) { a.pose('sit', t); a.rig.armL.rotation.set(0, 0, 2.2 + sin(t * 9 + i) * .4); a.rig.armR.rotation.set(0, 0, -2.2 - sin(t * 9 + i) * .4); } }); P.x = mix(K.from[0], B.x, K.u); P.z = mix(K.from[1], B.z, K.u); C.pal.x = P.x + 1; C.pal.z = P.z; C.pal.v = 0; };
    W.ticks.add(ride); m.clean(() => { W.ticks.delete(ride); if (K.on) { P.x = bx; P.z = cz + 3; C.pal.x = bx + 1.6; C.pal.z = cz + 3.6; } kids.forEach(h => { h.a.root.rotation.set(0, h.a.root.rotation.y, 0); }); });
    await go1; K.on = true; G.sfx('pop'); await m.tween(800, e => { K.u = e; });
    const col = ['#ff5c6c', SUN, '#3f8fff', '#7ed957', '#ff9fc8', '#9a63e0'], rain = [0, 1, 2].map(k => m.prop(p => { for (let i = 0; i < 26; i++) p.box((rnd(240) - 120) / 10, (rnd(90)) / 10, (rnd(120) - 60) / 10, .3, .05, .22, col[(i + k) % 6], { rx: i, rz: i * 2, flat: 1 }); }, bx, 12, my, { shadow: false }));
    const g0 = C.who('nrobot'); if (g0) g0.anim = 'cheer'; let bt = -1; const MARCH = [392, 523, 523, 587, 659, 523, 659, 784, 698, 659, 587, 523, 587, 659, 523, 392], t0 = C.now; G.sfx('win'); line.forEach(B => { B.walk = 1; }); ut.walk = 1;
    const place = a => { line.forEach((B, i) => { const q = a - i * gap; [B.x, B.z] = ell(q); B.yaw = Math.atan2(cos(q) * 8.4, -sin(q) * 4.6); }); const q = a + gap * .85; [ut.x, ut.z] = ell(q); ut.y = abs(sin(C.now * 6)) * .7; ut.yaw = C.now * 5; };
    await m.tween(13000, e => { const u = lin(e); place(-1.2 + u * 7.5); rain.forEach((q, k) => { const v = (u * 3 + k / 3) % 1; q.g.position.y = 12 - v * 22; q.g.visible = true; }); const b = Math.floor((C.now - t0) / .3); if (b !== bt) { bt = b; note(MARCH[b % 16], .24, 'square', .06); if (!(b % 2)) note(110, .12, 'sine', .25, 50); } });
    rain.forEach(q => q.remove()); line.forEach(B => { B.walk = 0; }); ut.walk = 0; ut.y = 0;
    // xếp hàng chào, bé nhảy xuống, Út Thừa leo lên đầu bé
    m.shot({ x: bx, z: my - .6, y: 3, yaw: 0, dist: 23, pitch: .28 }); const rest = line.slice(1), sp = Math.min(6.6, 21 / Math.max(1, rest.length)); await Promise.all([lead.go(bx, my - 1.6, 1100), ...rest.map((B, i) => B.go(bx + (i - (rest.length - 1) / 2) * sp, my - 5.6, 1100))]);
    K.from = [bx - 1.5, my + 3, bx + 1.7, my + 3.2]; await m.tween(800, e => { K.u = 1 - e; }); K.on = false; P.x = K.from[0]; P.z = K.from[1]; C.pal.x = K.from[2]; C.pal.z = K.from[3]; C.pal.spot = { x: C.pal.x, z: C.pal.z }; P.yaw = C.pal.yaw = 0;
    const ux = ut.x, uz = ut.z; G.sfx('star'); ut.yaw = 0; await m.tween(900, e => { ut.x = mix(ux, P.x, e); ut.z = mix(uz, P.z, e); ut.y = 2.15 * e + sin(e * PI) * 2; }); const sit = () => { ut.x = P.x; ut.z = P.z; ut.y = 2.15 + (C.hero.a.root.position.y - .14); }; W.ticks.add(sit); m.clean(() => W.ticks.delete(sit));
    line.forEach(B => { B.joy = C.now + 9; }); play(lead, 'chan').catch(() => {});
  }

  C.mission({
    id: 'c_raprobot', thay: 'q_raprobot', kid: 'bum', area: 'rb', skill: 'rb.nghe', title: 'Thợ lắp robot khổng lồ', icon: '🦾', giver: 'nrobot', levels: 3, total: [5, 6, 6], story, end, steps,
    lines: () => [...Object.values(T), ...Object.values(SL).flatMap(l => l.flatMap(o => [o.vi, o.en, o.ten]))],
  });
})();


// Nhiệm vụ "Nhiếp ảnh gia của sách" (thay bài Thư Viện Câu Ngắn): chú Mực Lem rủ hình trong sách trốn ra phố, trên trang chỉ còn câu chữ.
// Bé tự đọc câu, tìm cảnh sống đúng câu đó rồi chụp ảnh, gom nhân vật, xếp chữ, dán ảnh về đúng trang, sửa chỗ lệch giữa câu và cảnh. Cuối cùng cả phố xem triển lãm ảnh của bé
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', CREAM = '#fffaf0', sin = Math.sin, cos = Math.cos, one = l => l[Math.floor(Math.random() * l.length)], some = (l, n) => G.shuffle([...l]).slice(0, n);

  // ---------- kho câu của bài cũ, thêm vài câu cùng kiểu từ chính các hình sai của bài cũ
  const SENTS = ['bé có cá', 'bà bế bé', 'mẹ có cờ', 'bò ăn cỏ', 'bé ê a', 'mẹ bế bé', 'cò ăn cá', 'bà có cờ'], THEM = ['bé có cờ', 'bà có cá', 'mẹ có cá', 'dê ăn cỏ', 'bà ê a'], KHO = [...SENTS, ...THEM];
  const AI = { có: ['bé', 'bà', 'mẹ'], bế: ['bà', 'mẹ'], ăn: ['bò', 'dê', 'cò'], ê: ['bé', 'bà', 'bò'] }, GI = { có: ['cá', 'cờ'], bế: ['bé', 'bò'], ăn: ['cỏ', 'cá'], ê: ['a'] };
  const ALL = Object.keys(AI).flatMap(v => AI[v].flatMap(a => GI[v].map(o => `${a} ${v} ${o}`))), W = s => s.split(' ');
  // các cặp từ có lời giảng "Hình này là b, không phải a."
  const CAP = new Set(['cờ cá', 'bà bé', 'mẹ bà', 'bò bé', 'bé mẹ', 'dê bò', 'cá cỏ', 'bò cò', 'cỏ cờ'].flatMap(x => [x, W(x).reverse().join(' ')])), cap = (a, b) => CAP.has(a + ' ' + b);
  const lech = (a, b) => a.map((w, i) => (w !== b[i] ? i : -1)).filter(i => i >= 0);                               // các chỗ khác nhau của hai câu
  const near = s => ALL.filter(x => { const d = lech(W(s), W(x)); return d.length === 1 && cap(W(x)[d[0]], W(s)[d[0]]); });
  const HOP = l => l.every(a => l.every(b => { if (a === b) return true; const i = lech(W(a), W(b))[0]; return cap(W(a)[i], W(b)[i]); }));   // mọi cặp trong nhóm đều giảng được
  const notThis = (b, a) => `Hình này là ${b}, không phải ${a}.`, has = a => `Câu có chữ ${a}.`;

  const L = {
    muon: 'Bà cho con mượn máy ảnh này.', chan: 'Hi hi! Ở mãi trong sách chán lắm. Mình rủ hình đi chơi!', viec: 'Con chụp ảnh đúng câu thì hình sẽ về với sách.',
    step: 'Con bước qua từng chữ để nghe nhé.', self: 'Con tự đọc câu này nhé. Cần thì chạm vào chữ.', q: 'Hình nào đúng với câu này?', again: 'Mình đọc lại từng chữ nhé.',
    gom: 'Con tự đọc câu, rồi tìm đủ hình có trong câu nhé.', gom2: 'Lần này có hai câu. Con tìm đủ hình nhé.',
    dan: 'Ảnh rơi khỏi trang rồi. Con mang về đúng câu nhé.', xep: 'Chữ rơi mất rồi. Con nhìn hình, xếp lại câu nhé.',
    r0: 'Chữ đầu tiên nói về ai.', r1: 'Chữ ở giữa nói đang làm gì.', r2: 'Chữ cuối là thứ còn lại trong hình.',
    sua: 'Con chọn hình để đổi, cho cảnh đúng với câu nhé.',
    sai: 'Có một câu viết sai với cảnh. Con tìm câu sai nhé.', dung: 'Câu này đúng với cảnh rồi. Mình cần tìm câu sai.', nhac: 'Con vào chữ sai trước, rồi vào chữ đúng để thay nhé.', truoc: 'Con chọn chữ cần đổi trước nhé.',
    truong: 'Có hình trốn sang Trường Vui. Mình đi tìm nhé.', farm: 'Có hình trốn ở nông trại. Mình đi tìm nhé.', xe: 'Con lái xe về nông trại nhé.', quanh: 'Các bạn trốn quanh đây. Con tìm hình đúng câu nhé.', ve: 'Mình dẫn các bạn về thư viện nhé.',
    khoe: 'Ảnh con chụp đẹp quá! Cả phố tới xem kìa.', hoi: 'Mình cũng thích sách rồi! Cho mình ở lại nhé?', o: 'Mực Lem ở lại vẽ hình cho sách nhé!', cuoi: 'Cả nhà cười thật tươi nào!', end: 'Con đọc hết sách rồi! Giỏi quá!',
  };

  const RULE = [L.r0, L.r1, L.r2];

  // ---------- cọ vẽ nhân vật. Mọi hình vẽ quanh gốc, mặt quay về nam
  const rod = (p, a, b, r, c, seg = 7) => { const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d) || .01; p.cyl(a[0], a[1], a[2], r, l, c, { seg, rz: -Math.asin(d[0] / l), rx: Math.atan2(d[2], d[1]) }); };
  const eyes = (p, y, z, dx, r = .07) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 7 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .8, r * .36, '#ffffff', { seg: 5 }); } };
  const co = p => { p.ball(0, .02, 0, .5, '#6fbf4f', { seg: 9, sy: .3 }); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .1 + (i % 4) * .1; p.cone(cos(a) * r, .04, sin(a) * r, .1, .75 + (i % 3) * .22, i % 2 ? '#3f9e3f' : '#63c24b', { seg: 4, rz: -cos(a) * .38, rx: sin(a) * .38 }); } };
  // cá nằm ngang, đầu quay sang trái
  const ca = p => { const c = '#ff8a2b'; p.ball(0, 0, 0, .5, c, { seg: 12, sy: .66, sz: .42 }); p.ball(.02, -.1, .03, .42, '#ffd08a', { seg: 10, sy: .5, sz: .42 }); for (const s of [-1, 1]) p.cone(.42, 0, 0, .17, .5, '#f0622a', { seg: 5, rz: -PI / 2 + s * .5 }); p.cone(0, .24, 0, .17, .34, '#f0622a', { seg: 4, rz: -.5 }); for (const x of [.02, .2]) p.box(x, -.2, .19, .06, .42, .05, '#ffffff'); p.ball(-.28, .06, .17, .085, '#ffffff', { seg: 7 }); p.ball(-.3, .06, .235, .05, INK, { seg: 6 }); p.ball(-.49, -.07, .03, .05, '#d8482a', { seg: 5 }); };
  // lá cờ đỏ có sao vàng, gốc cán ở chân
  const flag = (p, h = 2.1) => { p.cyl(0, 0, 0, .05, h, '#b9783f', { seg: 6 }); p.ball(0, h + .04, 0, .09, '#ffd23f', { seg: 6 }); for (let i = 0; i < 4; i++) p.box(.16 + i * .29, h - .88 + [0, .05, .03, -.03][i], [0, .05, .05, 0][i], .3, .82, .05, '#e8303a', { ry: [-.16, 0, .16, .1][i], flat: 1 }); const T = window.THREE, st = new T.Shape(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .11 : .28, a = PI / 2 + i * PI / 5; return new T.Vector2(cos(a) * r, sin(a) * r); })); for (const s of [1, -1]) p.raw(new T.ExtrudeGeometry(st, { depth: .03, bevelEnabled: false }), .62, h - .44, s > 0 ? .08 : -.05, 1, 1, 1, '#ffd23f', { flat: 1 }); };
  const book = (p, y, z) => p.at(0, y, z, 0, q => { for (const s of [-1, 1]) { q.box(s * .24, 0, .02, .48, .5, .06, '#3f8fd8', { ry: -s * .3 }); q.box(s * .24, .03, -.03, .44, .44, .06, CREAM, { ry: -s * .3 }); } });
  const notes = p => { p.sign(-.75, 0, 0, '🎵', { w: .8, h: .8, bg: 'none', board: false }); p.sign(.75, .35, 0, '🎶', { w: .9, h: .9, bg: 'none', board: false }); };

  // người: w là bé, bà, mẹ; làm: '', 'có cá', 'có cờ', 'bế bé', 'bế bò', 'ê a'
  const DANG = {
    bé: { s: .82, sh: .98, w: .33 }, bà: { s: .98, sh: 1.42, w: .42 }, mẹ: { s: 1, sh: 1.62, w: .4 } };
  const nguoi = (p, w, lam = '') => p.at(0, 0, 0, 0, q => {
    const D = DANG[w], sing = lam === 'ê a', skin = '#ffd9b3', sl = { bé: '#ffd23f', bà: '#8a5cc0', mẹ: '#ff6f91' }[w]; let hy, R;
    if (w === 'bé') {                                                  // em bé: đầu to, một chỏm tóc, yếm, bỉm trắng
      hy = 1.42; R = .5; for (const s of [-1, 1]) { q.cyl(s * .2, .08, 0, .13, .36, skin, { seg: 7 }); q.ball(s * .2, .1, .08, .16, '#ffffff', { seg: 7, sy: .7, sz: 1.3 }); }
      q.ball(0, .72, 0, .42, '#ffd23f', { seg: 12, sy: .95 }); q.ball(0, .5, 0, .39, '#ffffff', { seg: 11, sy: .6 }); q.ball(0, .86, .3, .2, '#8fd3ff', { seg: 8, sz: .5 });
      q.ball(0, hy, 0, R, skin, { seg: 15, sy: .95 }); for (const [x, r] of [[-.08, .5], [.02, 0], [.12, -.5]]) q.cone(x, hy + .42, .06, .06, .3, '#5a3a22', { seg: 5, rz: r }); for (const s of [-1, 1]) q.ball(s * .5, hy - .04, 0, .1, skin, { seg: 6 });
    } else if (w === 'bà') {                                           // bà: tóc bạc búi cao, kính tròn, khăn rằn, áo bà ba tím
      hy = 1.86; R = .48; for (const s of [-1, 1]) { q.cyl(s * .2, .1, 0, .17, .55, '#33304a', { seg: 7 }); q.soft(s * .2, 0, .08, .3, .18, .46, '#b9783f', { b: .07 }); }
      q.cyl(0, .5, 0, .6, 1, '#8a5cc0', { seg: 14, r2: .38 }); for (const y of [.75, 1, 1.24]) q.ball(0, y, .56 - (y - .5) * .24, .05, '#ffd23f', { seg: 5 }); q.ring(0, 1.46, .02, .36, .1, '#ffffff', { rx: PI / 2, seg: 12 }); q.box(.16, 1, .47, .2, .45, .05, '#ffffff', { rz: .1 }); for (const y of [1.08, 1.24]) q.box(.16, y, .5, .2, .06, .03, '#4b4668', { rz: .1 });
      q.ball(0, hy + .08, -.12, R * 1.08, '#e4e1ee', { seg: 14 }); q.ball(0, hy + .6, -.12, .27, '#e4e1ee', { seg: 10 }); q.ring(0, hy + .45, -.12, .2, .045, '#e8404f', { rx: PI / 2, seg: 10 }); q.ball(0, hy - .02, .05, R * .96, skin, { seg: 14, sy: .93 });
      for (const s of [-1, 1]) q.ring(s * .18, hy + .03, .5, .145, .026, '#4b4668', { seg: 11 }); q.box(0, hy + .02, .52, .1, .03, .03, '#4b4668');
    } else {                                                           // mẹ: tóc đen dài qua vai, băng đô vàng, váy hồng
      hy = 2.08; R = .47; for (const s of [-1, 1]) { q.cyl(s * .17, .08, 0, .1, .4, skin, { seg: 7 }); q.soft(s * .17, 0, .07, .24, .16, .42, '#e8404f', { b: .06 }); }
      q.cyl(0, .4, 0, .7, .75, '#ff6f91', { seg: 15, r2: .38 }); q.cyl(0, 1.1, 0, .36, .6, '#ff6f91', { seg: 13, r2: .33 }); q.cyl(0, 1.08, 0, .4, .1, CREAM, { seg: 13 }); q.cyl(0, .42, 0, .72, .09, CREAM, { seg: 15 });
      q.soft(0, .98, -.3, .98, 1.35, .32, '#2d2338', { b: .14 }); for (const s of [-1, 1]) q.ball(s * .44, hy - .42, .02, .17, '#2d2338', { seg: 8, sy: 2.9 }); q.ball(0, hy + .08, -.08, R * 1.12, '#2d2338', { seg: 15 }); q.ball(0, hy - .05, .06, R * .93, skin, { seg: 14, sy: .95 });
      q.ring(0, hy + .1, -.02, R * 1.08, .055, '#ffd23f', { rx: -.35, seg: 18 }); q.ball(.42, hy + .38, .16, .14, '#ff9fc4', { seg: 7 });
    }
    eyes(q, hy + .02, R * (w === 'bà' ? 1 : .98), .18, w === 'bà' ? .055 : .07); for (const s of [-1, 1]) q.ball(s * .3, hy - .15, R * .82, .085, '#ff9fb2', { seg: 6, sz: .4 });
    if (sing) q.ball(0, hy - .22, R * .9, .12, '#b03048', { seg: 9, sy: 1.15, sz: .5 }); else q.box(0, hy - .24, R * .93, .17, .045, .05, '#b03048');
    const sh = D.sh, arm = (s, x, y, z) => { rod(q, [s * D.w, sh, 0], [x, y, z], .115, sl); q.ball(x, y, z, .14, skin, { seg: 7 }); };
    if (lam === 'có cá') { const y = sh - .42, z = .76; arm(-1, -.42, y - .05, z - .12); arm(1, .42, y - .05, z - .12); q.at(0, y + .1, z, 0, ca, 1.12); }
    else if (lam === 'có cờ') { arm(-1, -D.w - .28, sh - .5, .12); arm(1, .72, sh - .08, .36); q.at(.76, sh - .85, .4, 0, r => flag(r, w === 'bé' ? 2.05 : 2.15)); }
    else if (lam === 'bế bé' || lam === 'bế bò') { const y = sh - .95, z = .62; if (lam === 'bế bé') q.at(0, y, z, 0, r => nguoi(r, 'bé'), .56); else q.at(.02, y + .02, z, 0, r => bo(r), .5); arm(-1, -.36, y + .32, z + .3); arm(1, .36, y + .32, z + .3); }
    else if (sing) { arm(-1, -.36, sh - .4, .66); arm(1, .36, sh - .4, .66); book(q, sh - .62, .74); }
    else { arm(-1, -D.w - .3, sh - .5, .14); arm(1, D.w + .4, sh + .34, .14); }
  }, DANG[w].s);

  // con vật nhìn nghiêng, đầu ở bên trái và ngoái về phía bé. lam: '', 'ăn cỏ', 'ăn cá', 'ê a'
  const mieng = (p, lam, x, y, z) => { if (lam === 'ăn cá') p.at(x, y, z + .08, 0, ca, .95); if (lam === 'ăn cỏ') { for (let i = 0; i < 7; i++) p.cone(x - .42 + i * .14, y - .04, z + .02, .055, .42, i % 2 ? '#3f9e3f' : '#63c24b', { seg: 4, rz: (i < 3.5 ? 1 : -1) * (1.9 - Math.abs(i - 3) * .12) }); } };
  function bo(p, lam = '') {                                            // bò: trắng đốm đen, mõm hồng to, sừng ngắn, chuông vàng
    const an = /^ăn/.test(lam), B = '#38304a'; for (const [x, z] of [[-.35, .24], [-.35, -.24], [.95, .24], [.95, -.24]]) { p.cyl(x, 0, z, .14, .75, '#ffffff', { seg: 7 }); p.cyl(x, 0, z, .155, .16, B, { seg: 7 }); }
    p.soft(.3, .6, 0, 1.85, 1.02, .92, '#ffffff', { b: .36 }); p.ball(.62, 1.26, .3, .36, B, { seg: 9, sz: .55 }); p.ball(-.12, .98, .42, .22, B, { seg: 8, sz: .4 }); p.ball(1.02, .92, .38, .2, B, { seg: 7, sz: .5 }); p.ball(.75, .6, .12, .22, '#ffb3bd', { seg: 8, sy: .7 }); rod(p, [1.2, 1.4, 0], [1.5, .75, .1], .045, '#ffffff', 5); p.ball(1.5, .7, .1, .12, B, { seg: 6 });
    p.at(an ? -.78 : -.7, an ? 1.2 : 1.6, .34, an ? 0 : .1, q => {
      q.ball(0, 0, 0, .44, '#ffffff', { seg: 13, sy: 1.04 }); q.ball(.2, .12, .13, .32, B, { seg: 9, sz: .95 }); q.ball(0, -.24, .27, .32, '#ffaab8', { seg: 11, sy: .72, sz: .85 }); for (const s of [-1, 1]) { q.ball(s * .11, -.18, .53, .045, '#b25468', { seg: 5 }); q.cone(s * .26, .32, 0, .1, .32, '#e9cf96', { seg: 6, rz: -s * .45 }); q.ball(s * .52, .14, -.04, .18, s > 0 ? B : '#ffffff', { seg: 7, sy: .6, sz: .5 }); q.ball(s * .17, .08, .41, .09, '#ffffff', { seg: 7 }); q.ball(s * .17, .08, .475, .06, INK, { seg: 7 }); }
      if (lam === 'ê a') q.ball(0, -.38, .47, .13, '#8f2740', { seg: 8, sy: .9, sz: .5 }); mieng(q, lam, 0, -.36, .56);
    }); p.ball(-.62, .78, .42, .13, '#ffd23f', { seg: 7 });
    if (lam === 'ăn cỏ') p.at(-1, 0, .8, 0, co, .8); if (lam === 'ê a') book(p, .35, 1.02);
  }
  function de(p, lam = '') {                                            // dê: nâu cam, sừng dài cong ra sau, chòm râu trắng, đuôi vểnh, nhỏ hơn bò
    const an = /^ăn/.test(lam), F = '#c98f56', F2 = '#fff1d9'; p.at(0, 0, 0, 0, r => {
      for (const [x, z] of [[-.2, .2], [-.2, -.2], [.72, .2], [.72, -.2]]) { r.cyl(x, 0, z, .095, .8, F, { seg: 6 }); r.cyl(x, 0, z, .11, .15, '#4b3a33', { seg: 6 }); }
      r.soft(.26, .66, 0, 1.3, .72, .66, F, { b: .28 }); r.ball(.26, .74, .04, .5, F2, { seg: 10, sy: .4, sz: .66 }); r.cone(.9, 1.2, 0, .13, .42, F2, { seg: 6, rz: -.5 }); rod(r, [-.25, 1.1, 0], an ? [-.62, 1.2, .26] : [-.55, 1.62, .22], .2, F, 8);
      r.at(an ? -.68 : -.6, an ? 1.2 : 1.76, .32, .1, q => {
        q.ball(0, 0, 0, .33, F, { seg: 11, sy: 1.1 }); q.ball(0, -.18, .2, .22, F2, { seg: 9, sy: .85 }); q.ball(0, -.1, .4, .06, '#6b4a35', { seg: 6 }); q.cone(0, -.32, .2, .13, .5, '#ffffff', { seg: 6, rz: PI });
        for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) q.ball(s * (.13 + i * .045), .34 + [0, .19, .34, .42, .4][i], [0, -.04, -.14, -.3, -.46][i], .12 - i * .014, '#6b5a50', { seg: 6 }); q.ball(s * .42, .02, -.02, .17, F, { seg: 7, sy: .5, sz: .5, rz: -s * .45 }); q.ball(s * .15, .06, .27, .085, '#ffffff', { seg: 6 }); q.ball(s * .15, .06, .335, .055, INK, { seg: 6 }); }
        mieng(q, lam, 0, -.28, .42);
      }); if (lam === 'ăn cỏ') r.at(-.98, 0, .75, 0, co, .85);
    });
  }
  function coo(p, lam = '') {                                           // cò: trắng, chân cam dài, cổ cong, mỏ dài, cánh viền đen
    const W2 = '#ffffff', O = '#ff8a2b', an = /^ăn/.test(lam); for (const s of [-1, 1]) { p.cyl(.2 + s * .13, 0, s * .06, .05, 1.2, O, { seg: 5 }); p.box(.12 + s * .13, 0, s * .06 + .06, .36, .06, .16, O); }
    p.ball(.24, 1.42, 0, .54, W2, { seg: 12, sy: .72, sz: .72, rz: .15 }); p.ball(.44, 1.46, .28, .42, '#eef2fa', { seg: 9, sy: .6, sz: .4, rz: .1 }); for (const y of [1.42, 1.54, 1.3]) p.cone(.68, y, .16, .1, .5, INK, { seg: 5, rz: -PI / 2 - .3 });
    rod(p, [-.12, 1.5, .02], [-.46, 1.92, .06], .14, W2, 8); p.ball(-.46, 1.92, .06, .145, W2, { seg: 7 }); rod(p, [-.46, 1.92, .06], [-.3, 2.4, .1], .125, W2, 8); p.ball(-.34, 2.5, .14, .27, W2, { seg: 11 }); p.cone(-.06, 2.6, .05, .09, .5, INK, { seg: 5, rz: -2.1 });
    for (const [x, z] of [[-.47, .32], [-.24, .39]]) { p.ball(x, 2.55, z, .06, INK, { seg: 6 }); p.ball(x + .02, 2.575, z + .045, .022, '#ffffff', { seg: 4 }); } rod(p, [-.48, 2.46, .25], [-1.12, 2.22, .55], .1, O, 6); p.cone(-1.06, 2.24, .52, .09, .22, O, { seg: 6, rz: 1.9 });
    if (an) { if (lam === 'ăn cá') { p.at(-1.02, 2.06, .66, 0, ca, .95); p.disc(-.9, .7, .62, '#8fdcff', .1, { seg: 16 }); } else { mieng(p, lam, -1.02, 2.2, .6); p.at(-.95, 0, .6, 0, co, .9); } }
  }
  const VE = { bé: p => nguoi(p, 'bé'), bà: p => nguoi(p, 'bà'), mẹ: p => nguoi(p, 'mẹ'), bò: p => bo(p), dê: p => de(p), cò: p => coo(p), cá: p => { p.disc(0, 0, .85, '#8fdcff', .1, { seg: 18 }); p.at(0, .62, 0, 0, ca, 1.5); }, cờ: p => { p.cyl(0, 0, 0, .3, .16, '#8a5a34', { seg: 10 }); p.at(-.35, 0, 0, 0, q => flag(q, 2.2)); }, cỏ: p => p.at(0, 0, 0, 0, co, 1.35) };
  const canh = (p, s) => { const [a, v, o] = W(s), lam = v === 'ê' ? 'ê a' : `${v} ${o}`; if (a === 'bò') bo(p, lam); else if (a === 'dê') de(p, lam); else if (a === 'cò') coo(p, lam); else nguoi(p, a, lam); };
  // cảnh sống: cả cảnh nhún nhẹ, nốt nhạc bay
  const song = (f, k = 1, x = 0, y = 0, z = 0, ph = Math.random() * 6) => p => p.part(x, y, z, q => q.at(0, 0, 0, 0, f, k), (g, t) => { g.rotation.z = sin(t * 2.2 + ph) * .035; g.position.y = (g.userData.y = g.userData.y == null ? g.position.y : g.userData.y) + Math.abs(sin(t * 2.2 + ph)) * .05; });
  const dien = (s, k = 1, x = 0, z = 0) => p => { song(q => canh(q, s), k, x, 0, z)(p); if (/ê a/.test(s)) { const h = (W(s)[0] === 'bé' ? 2 : 2.45) * k; p.part(x, h, z, q => q.at(0, 0, 0, 0, notes, k), (g, t) => { g.position.y = h + .1 + sin(t * 3) * .12; g.rotation.z = sin(t * 2) * .12; }); } };
  const dep = (p, k, d, f) => { const o = p.M; p.M = o.clone().multiply(new window.THREE.Matrix4().makeScale(k, k, d)); f(p); p.M = o; };                // ép dẹt thành hình in trên giấy
  // ảnh in: khung trắng 3.3 x 3.2, gốc ở cạnh dưới; hai mặt để cầm đi hướng nào cũng thấy
  const anhIn = (s, hai) => p => { const mat = q => { q.box(0, .5, .06, 2.86, 2.5, .04, '#bfe8ff', { flat: 1 }); q.box(0, .5, .08, 2.86, .62, .03, '#a9dd86', { flat: 1 }); q.at(.12 * (/ăn/.test(s) ? 1 : 0), .66, .16, 0, r => dep(r, /cờ/.test(s) ? .74 : .8, .1, z => { canh(z, s); if (/ê a/.test(s)) z.at(0, W(s)[0] === 'bé' ? 1.8 : 2, .3, 0, notes, .8); })); }; p.box(0, 0, 0, 3.3, 3.3, .1, '#ffffff', { flat: 1 }); p.box(0, -.05, -.02, 3.42, 3.4, .08, '#d9cdb8', { flat: 1 }); mat(p); if (hai) p.at(0, 0, -.02, PI, mat); };

  // Mực Lem: một lọ mực mập, nắp vàng đội lệch, mực trào ra thành chỏm tóc, tay cầm bút chì. Chân ở gốc, mặt nhìn về nam
  const LEM = p => {
    const A = '#2458c9', B = '#16337f', K = '#a9dcff';
    for (const s of [-1, 1]) { p.ball(s * .4, .13, .3, .27, '#ff8a4c', { seg: 5, sy: .55, sz: 1.4 }); p.ball(s * .34, 1.27, .74, s < 0 ? .28 : .22, '#ffffff', { seg: s < 0 ? 8 : 7, sz: .6 }); p.cyl(s * .3, 1.25, s < 0 ? .89 : .86, .11, .03, INK, { seg: 8, rx: PI / 2 }); p.cyl(s * .6, .93, .56, .12, .05, '#ff9fd0', { seg: 7, rx: PI / 2, ry: s * .7 }); }
    p.cyl(0, .2, 0, .76, .16, K, { seg: 12 }); p.cyl(0, .35, 0, .82, 1.1, A, { seg: 12, r2: .9, open: 1 }); p.cyl(0, 1.45, 0, .9, .28, K, { seg: 12, r2: .44, open: 1 }); p.cyl(0, 1.72, 0, .42, .14, K, { seg: 6, open: 1 });
    p.cyl(.04, 1.82, 0, .52, .26, '#ffc23f', { seg: 9, rz: -.14 }); p.cone(-.02, 2.04, 0, .24, .42, B, { seg: 6, rz: .3 }); p.ball(-.18, 2.38, 0, .09, B, { seg: 5 });
    for (const [x, y, z, h] of [[-.5, 1.56, .36, .2], [.6, 1.5, .34, .24]]) p.ball(x, y, z, .13, B, { seg: 5, ry2: h });                              // mực rỏ xuống vai lọ
    p.ball(0, .86, .8, .25, '#7a2038', { seg: 7, sy: .72, sz: .4 }); p.ball(.02, .76, .87, .14, '#ff8fa8', { seg: 5, sy: .6, sz: .4 }); p.box(-.07, .92, .87, .12, .1, .05, '#ffffff');
    rod(p, [-.8, .92, .1], [-1.14, .56, .34], .1, A, 5); p.ball(-1.16, .54, .36, .15, '#ff8a4c', { seg: 5 }); rod(p, [.8, 1.02, .1], [1.12, 1.36, .34], .1, A, 5); p.ball(1.14, 1.38, .38, .15, '#ff8a4c', { seg: 5 });
    p.cyl(1.16, .9, .44, .08, 1.05, '#ffd23f', { seg: 5 }); p.cone(1.16, 1.95, .44, .08, .22, '#ffe3b8', { seg: 5 }); p.cone(1.16, 2.08, .44, .042, .1, INK, { seg: 4 });
  };
  const MUC = p => p.part(0, 0, 0, LEM, (g, t) => { g.scale.set(1 + sin(t * 5) * .035, 1 - sin(t * 5) * .035, 1); g.rotation.z = sin(t * 2.5) * .07; });
  const MAY = p => { p.soft(0, 0, 0, .62, .4, .26, '#3a3557', { b: .08 }); p.box(0, .27, .135, .62, .07, .02, '#ff6b5e'); p.cyl(0, .19, .1, .15, .2, '#e8edf5', { rx: PI / 2, seg: 12 }); p.cyl(0, .19, .27, .11, .06, '#6cc6ff', { rx: PI / 2, seg: 12 }); p.box(.2, .38, 0, .14, .08, .12, '#ffd23f'); };

  // chữ để bé đọc dùng phông trơn: ở phông Baloo của phố, dấu sắc trên chữ ê dính vào mũ, "bế" nhìn giống "bễ"
  const CSS = `
.CT-lab .RD-w{font-family:Roboto,Arial,sans-serif;font-weight:700}
.RD-s{display:flex;gap:10px;padding:4px 22px 8px;background:#fffaf0;border:6px solid #2b2140;border-radius:28px;box-shadow:0 9px 0 #2b2140;font-size:84px;font-family:Roboto,Arial,sans-serif;font-weight:700;line-height:1.12;white-space:nowrap;color:#2b2140}
.RD-s b{padding:0 12px;border-radius:20px;transition:transform .18s,background .18s;font-weight:700;text-align:center}.RD-s.t b{pointer-events:auto;cursor:pointer}
.RD-s b.lit{background:#fff1a8;transform:translateY(-7px)}.RD-s b.key{background:#ffd3e0;color:#d6336c}.RD-s b.o{min-width:112px;color:transparent;background:#f1e4cb;box-shadow:inset 0 0 0 5px #cdb88f}
.RD-f{position:absolute;inset:0;z-index:27;background:#fff;pointer-events:none}`;

  async function steps(m, lv) {
    if (!document.getElementById('RD-css')) { const s = document.createElement('style'); s.id = 'RD-css'; s.textContent = CSS; document.head.appendChild(s); }
    const P = C.player, B = C.blocks, anh = [], dung = new Set(); let khu = 'library', theo = [];
    const at = (x, z) => ({ x: B[khu].x + x, z: B[khu].z + 8 + z });                                      // toạ độ tính từ giữa sân chơi của khu đang đứng
    const muaCau = (ok, n = 1) => { for (let k = 0; k < 400; k++) { const l = some(KHO.filter(s => !dung.has(s) || k > 300), n); if (ok(l)) { l.forEach(s => dung.add(s)); return l; } } throw new Error('hết câu'); };
    const cau1 = ok => muaCau(([s]) => ok(s))[0], nv = s => /^(bé|bà|mẹ)/.test(s), thu = s => / ăn /.test(s), hat = s => /ê a/.test(s);
    const muc = t => { const p = m.say(t, '-'), b = C.el.querySelector('.CT-say b'); if (b) b.textContent = '🖋️'; return p; };

    // ---- máy ảnh đeo trước ngực
    const cam = m.prop(MAY, P.x, 0, P.z, { shadow: false, s: 1.05 }), deo = () => { const x = sin(P.yaw), z = cos(P.yaw); cam.g.position.set(P.x + x * .52, .14 + (P.lift || 0) + .78, P.z + z * .52); cam.g.rotation.y = P.yaw; cam.g.visible = !P.car; }; C.W.ticks.add(deo); m.clean(() => C.W.ticks.delete(deo));

    // ---- câu chữ treo trong phố; chạm vào một chữ thì nghe chữ đó
    const bang = (s, pos, o = {}) => {
      const e = G.el('div', 'RD-s' + (o.nghe ? ' t' : '')), w = W(s), b = w.map((x, i) => { const t = G.el('b', o.trong ? 'o' : '', x); e.appendChild(t); if (o.nghe) t.onclick = async () => { if (P.frozen || G.isSpeaking()) return; G.sfx('tap'); t.classList.add('lit'); await G.say(w[i]); t.classList.remove('lit'); }; return t; });
      const l = m.label(e, pos, { far: 300, ref: o.ref || 21, min: .3, max: o.max || 1 }); return { w, lit: (i, v) => b.forEach((t, k) => (i == null || k === i) && t.classList.toggle('lit', v)), key: (i, v) => b[i].classList.toggle('key', v), hien: i => { b[i].classList.remove('o'); }, rm: () => l.remove() };
    };
    // giảng như bài cũ: đọc lại từng chữ có tô sáng, rồi chỉ ra chữ làm hình khác đi. t: bảng câu, hinh: các từ của cái bé vừa chọn
    const giang = async (t, hinh, ngan) => {
      const w = t.w, i = lech(w, hinh)[0]; if (!ngan) { await m.say(L.again); for (let k = 0; k < 3; k++) { t.lit(k, true); await m.say(w[k]); t.lit(k, false); } }
      if (i != null) { t.key(i, true); if (!cap(hinh[i], w[i])) await m.say(RULE[i]); else { if (!ngan) await m.say(notThis(hinh[i], w[i])); await m.say(has(w[i])); } t.key(i, false); }
    };

    // ---- quyển sách mở trên hai cột, trang hình trống trơn
    const sach = (s, o = {}) => {
      const p = at(0, o.z == null ? -7.6 : o.z), y = 5 + (o.dy || 0), b = m.prop(q => {
        for (const e of [-1, 1]) { q.cyl(e * 3.5, 0, -.2, .2, y + .4, '#b9783f', { seg: 7 }); q.cyl(e * 3.5, 0, -.2, .42, .2, '#8a5a34', { seg: 9 }); }
        for (const e of [-1, 1]) { q.box(e * 2.42, y, -.1, 4.9, 3.5, .16, '#3d7fd6', { ry: -e * .06 }); q.box(e * 2.36, y + .14, .04, 4.6, 3.22, .16, CREAM, { ry: -e * .06 }); const X = e * 2.36; q.box(X, y + 1.02, .2, 2.9, 2, .04, '#ecdcb9', { ry: -e * .06, flat: 1 }); q.box(X, y + 1.14, .23, 2.66, 1.76, .04, '#fff7e4', { ry: -e * .06, flat: 1 }); q.sign(X, y + 1.35, .3, '❔', { w: 1.3, h: 1.3, bg: 'none', board: false }); }
        q.cyl(0, y, .02, .16, 3.5, '#2f66b3', { seg: 8 });
      }, p.x, 0, p.z, { shadow: false }), g = b.g; let song2 = true;
      m.tween(500, u => { if (song2) g.position.y = .14 + (1 - u) * 7; }).catch(() => {}); G.sfx('pop');
      const l = [].concat(s).map((x, i, a) => bang(x, () => ({ x: p.x, y: g.position.y + (a.length > 1 ? 5.9 - i * 2.3 : 4.2 + (o.dy || 0)), z: p.z + .5 }), { nghe: lv < 3, max: a.length > 1 ? .8 : 1 }));
      return { l, t: l[0], rm() { song2 = false; l.forEach(x => x.rm()); b.remove(); } };
    };

    // ---- chụp ảnh: bé bước sang bên, đèn loé, cảnh hoá thành tấm ảnh, đọc cả câu, ảnh bay vào máy
    const loe = () => { const e = G.el('div', 'RD-f'); C.el.appendChild(e); G.sfx('pop'); e.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 520, fill: 'forwards' }); setTimeout(() => e.remove(), 560); m.clean(() => e.remove()); };
    const chup = async (s, x, z, an, cao = 0) => {
      const kx = x - at(0, 0).x > 2 ? -1 : 1; m.shot({ x: x + kx * .5, z, y: 1.85 + cao * .8, yaw: 0, dist: 10.5 + cao, pitch: .17 }); C.pal.spot = { x: x + kx * 4.6, z: z + 1.4 }; await m.walk(x + kx * 3.6, z + 2.2 + cao * .4); P.yaw = Math.atan2(x - P.x, z - P.z); await m.nap(650); loe(); an();
      const f = m.prop(anhIn(s), x - kx * .5, 1.15 + cao * .7, z + 1.6, { shadow: false }), t = bang(s, { x: x - kx * .5, y: -.35 + cao * .7, z: z + 1.9 }, { ref: 8.4, max: .95 }); f.g.scale.setScalar(.9); await m.tween(300, u => f.g.scale.setScalar(.9 + u * .15)); anh.push(s);
      t.lit(null, true); await m.say(s); t.lit(null, false); await m.nap(250); t.rm(); const g = f.g, a = g.position.clone(); G.sfx('star'); await m.tween(420, u => { g.position.set(a.x + (P.x - a.x) * u, a.y + (1.1 - a.y) * u + sin(u * PI) * .8, a.z + (P.z - a.z) * u); g.scale.setScalar(1.05 - u * .95); }); f.remove();
    };
    const tat = o => { const s = C.W.pads.find(p => p.o === o); if (s) s.pad.g.visible = false; };

    // ---- các bạn trong ảnh nối đuôi nhau theo bé về thư viện
    const noi = l => {
      const vet = []; theo = l.map((w, i) => { const q = m.prop(song(VE[w], .72), P.x, 0, P.z + 2 + i); q.i = i; return q; });
      const k = () => { const a = vet[0]; if (!a || Math.hypot(a.x - P.x, a.z - P.z) > .35) { vet.unshift({ x: P.x, z: P.z }); if (vet.length > 90) vet.pop(); } theo.forEach((q, i) => { const v = vet[Math.min(vet.length - 1, 9 + i * 6)]; if (!v) return; q.g.position.x += (v.x - q.g.position.x) * .16; q.g.position.z += (v.z - q.g.position.z) * .16; }); }; C.W.ticks.add(k); const bo2 = () => { C.W.ticks.delete(k); theo.forEach(q => q.remove()); theo = []; }; m.clean(bo2); return bo2;
    };
    const diToi = async (id, say) => { await m.go(id, { say, icon: id === 'library' ? '📚' : '📷' }); khu = id; }, veNha = async () => { const cut = noi([...new Set(anh.slice(-3).flatMap(s => W(s).filter(w => VE[w] && !/^(cá|cờ|cỏ)$/.test(w))))].slice(0, 4)); await diToi('library', L.ve); cut(); };

    // ================= các cách chơi
    // 0. (mức 1, không tính điểm) bước qua từng chữ để nghe, từ trái sang phải
    const buocChu = async s => {
      const st = await m.stage({ at: khu, shot: { dist: 17.5, y: 2.6 } }), w = W(s), S = w.map((x, i) => m.station({ html: x, cls: 'RD-w' }, at((i - 1) * 6, -2).x, at(0, -2).z, i)); await Promise.all([st.back(), m.say(L.step)]); while (P.frozen) C.freeze(false);
      for (let k = 0; k < 3; k++) { const p = await m.step(() => S, { bot: l => l[0], nag: () => m.say(L.step).catch(() => {}) }); p.cls('glow', false); p.cls('ok', true); await m.say(p.o.html); p.off = true; }
      S.forEach(p => p.kill()); m.unstage(); C.freeze(true);
    };
    // 1. tìm cảnh sống đúng câu rồi chụp
    const track = s => (SENTS.includes(s) ? { track: () => G.learn.q('read:' + s) } : {}), PAD = { y: 2.5 }, K = 1.4;
    const timCanh = async (s, saiS, o = {}) => {
      const b = o.xa ? null : sach(s); let t = b && b.t; const V = o.xa && [[-9.4, -4.6], [9.4, -4.6], [0, -4.4]], sp = V && G.shuffle(V); if (o.xa) { m.carry({ build: () => {} }); t = bang(s, () => ({ x: P.x, y: -1.1, z: P.z + 2.6 }), { nghe: lv < 3, max: .85, ref: 15 }); C.shot({ get x() { return P.x * .55 + at(0, 0).x * .45; }, get z() { return P.z - 1; }, y: 1.6, yaw: 0, dist: 19, pitch: .4 }); }
      await m.choose({ key: 'doc-' + s, label: 'Đọc: ' + s, ...track(s), at: khu, gap: 7.6, shot: o.xa ? null : { dist: 19, y: 3.1, pitch: .36, z: at(0, -3.4).z }, options: [s, ...saiS].map((x, i) => ({ ok: x === s, s: x, ...PAD, at: V ? at(...sp[i]) : undefined, build: dien(x, K, 0, -2.4 - (V ? 1 : 0)) })),
        ask: again => m.say(o.xa ? [again ? L.self : L.quanh] : [L.self, L.q]), explain: x => giang(t, W(x.s)), brief: x => giang(t, W(x.s), true), reask: L.q,
        after: async x => { const p = C.W.pads.find(q => q.o === x); if (b) b.rm(); else { t.rm(); m.carry(null); } await chup(s, p.x, p.z - 2.4 - (V ? 1 : 0), () => tat(x)); } });
    };
    // 2. gom đủ các bạn có trong câu, cảnh tự dựng lại rồi chụp
    const gom = async (cau, nSai) => {
      const b = sach(cau), can = cau.flatMap(s => W(s).filter((w, i) => i !== 1)), hop = X => { for (const [k, s] of cau.entries()) for (const i of [0, 2]) if (cap(X, W(s)[i]) && /^c[áờỏ]/.test(X) === /^c[áờỏ]/.test(W(s)[i])) return [k, i]; return null; };
      const du = G.shuffle(Object.keys(VE).filter(X => !can.includes(X) && hop(X))), sai = []; for (const X of du) { const [k, i] = hop(X); if (sai.length < nSai && (sai.length < 2 && nSai < 4 && cau.length === 1 ? !sai.some(y => hop(y).join() === k + ',' + i) : true)) sai.push(X); }
      const bai = (it, ngan) => { const [k, i] = hop(it.w), h = [...W(cau[k])]; h[i] = it.w; return giang(b.l[k], h, ngan); };
      await m.collect({ key: 'gom-' + cau.join('-'), label: 'Đọc rồi tìm hình: ' + cau.join(', '), at: khu, shot: { x: at(0, 0).x, z: at(0, -1.8).z, y: 2.6, yaw: 0, dist: 21, pitch: .46 }, spots: cho(can.length + sai.length), items: [...can.map(w => ({ ok: true, w })), ...sai.map(w => ({ w }))].map(o => ({ ...o, y: 1.6, build: song(VE[o.w], 1.25) })),
        ask: () => m.say(cau.length > 1 ? L.gom2 : L.gom), explain: it => bai(it), brief: it => bai(it, true), found: lv === 1 ? it => m.say(it.w) : null,
        after: async () => { C.W.pads.forEach(p => { if (!p.off) p.kill(); }); b.rm(); for (const s of cau) { const c = at(0, -3), q = m.prop(dien(s, K), c.x, 0, c.z); G.sfx('star'); await m.tween(260, u => q.g.scale.setScalar(.3 + .7 * u)); await chup(s, c.x, c.z, () => q.remove()); } } });
    };
    const cho = n => { const o = [[-9.5, -4.4], [-3.2, -4.4], [3.2, -4.4], [9.5, -4.4], [-4.9, .8], [4.9, .8], [0, -.4]]; return G.shuffle(o.slice(0, Math.max(n, 4))).slice(0, n).map(a => at(...a)); };
    // 3. mang từng tấm ảnh về đúng trang
    const dan = async cau => {
      const trang = {}, cam2 = { g: null }, k = () => { const f = cam2.g; if (f) f.g.position.set(P.x, 3.05, P.z); for (const [q, p] of trang.l || []) q.g.position.set(p.x, 1.34, p.z - 2.28); }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k));
      const giaSach = p => { p.at(0, 0, -2.5, 0, q => { for (const e of [-1, 1]) q.cyl(e * 1.7, 0, -.12, .15, 3.4, '#b9783f', { seg: 7 }); q.box(0, .75, -.06, 4.5, 3.9, .14, '#3d7fd6'); q.box(0, .9, .04, 4.2, 3.6, .1, CREAM); q.box(0, 1.1, .12, 3.4, 3.2, .04, '#f1e4cb', { flat: 1 }); q.sign(0, 1.9, .2, '❔', { w: 1.5, h: 1.5, bg: 'none', board: false }); }); };
      const st = (it, bin, ngan) => { const p = C.W.pads.find(q => q.o.id === bin.id), w = W(bin.id), h = W(it.bin), e = p.card.querySelectorAll('b'); return giang({ w, lit: (i, v) => e.forEach((t, j) => (i == null || j === i) && t.classList.toggle('lit', v)), key: (i, v) => e[i].classList.toggle('key', v) }, h, ngan); };
      await m.sort({ key: 'dan-' + cau.join('-'), label: 'Đọc rồi dán ảnh: ' + cau.join(', '), at: khu, gap: cau.length > 2 ? 7.9 : 9, shot: { dist: 21, y: 3.3, pitch: .38, z: at(0, -2.4).z }, bins: cau.map(s => ({ id: s, cls: 'item', html: `<div class="RD-s" style="border:0;box-shadow:none;padding:0;font-size:52px;gap:0;background:none">${W(s).map(w => `<b style="padding:0 7px">${w}</b>`).join('')}</div>`, y: 5.9, build: giaSach })), items: cau.map(s => ({ bin: s, build: () => {} })),
        ask: () => m.say(L.dan), show: it => { if (cam2.s !== it.bin) { if (cam2.g) cam2.g.remove(); cam2.s = it.bin; cam2.g = m.prop(anhIn(it.bin, true), P.x, 3, P.z, { shadow: false, s: .8 }); k(); } }, explain: (it, bin) => st(it, bin), brief: (it, bin) => st(it, bin, true),
        placed: async it => { const p = C.W.pads.find(q => q.o.id === it.bin), f = cam2.g, g = f.g, a = g.position.clone(); cam2.g = cam2.s = null; m.carry(null); await m.tween(450, u => { g.position.set(a.x + (p.x - a.x) * u, a.y + (1.2 - a.y) * u + sin(u * PI), a.z + (p.z - 2.28 - a.z) * u); g.scale.setScalar(.8 + .15 * u); }); (trang.l = trang.l || []).push([f, p]); G.sfx('star'); if (!anh.includes(it.bin)) anh.push(it.bin); if (lv < 3) await m.say(it.bin); },
        after: () => m.nap(600) }); (trang.l || []).forEach(([f]) => f.remove()); C.W.ticks.delete(k);
    };
    // 4. nhìn cảnh, xếp lại các chữ
    const bucTo = (s, z = -7.6, k = 1.45) => { const c = at(0, z), H = 2.5; return { c, q: m.prop(p => { p.cyl(0, 0, 0, 2.3, H - .2, '#ff9f43', { seg: 24, r2: 2 }); for (const y of [.35, 1.7]) p.cyl(0, y, 0, 2.32, .22, '#ffd23f', { seg: 24 }); p.cyl(0, H - .22, 0, 2.6, .24, '#fff1c9', { seg: 24 }); dien(s, k)(p); p.parts.forEach(a => { a.y += H; }); }, c.x, 0, c.z) }; };
    const xep = async (s, du) => {
      const w = W(s), g = bucTo(s), t = bang(s, { x: g.c.x, y: w[0] === 'bé' && !/cờ/.test(s) ? 5.5 : 6.9, z: g.c.z }, { trong: true });
      await m.order({ key: 'xep-' + s, label: 'Xếp chữ: ' + s, at: at(0, 2.8), gap: w.length + du.length > 4 ? 4.4 : 6, shot: { dist: w.length + du.length > 5 ? 23 : 21, y: 3.9, pitch: .42, z: at(0, -3.6).z }, items: [...w.map((x, i) => ({ html: x, cls: 'RD-w', w: x, pos: i, y: 2.3 })), ...du.map(x => ({ html: x, cls: 'RD-w', w: x, y: 2.3 }))], ask: () => m.say(L.xep),
        explain: (o, k) => m.say([o.w, ...(cap(w[k], o.w) && !w.includes(o.w) ? [notThis(w[k], o.w)] : [RULE[k]])]), brief: (o, k) => m.say(k === 1 ? RULE[k] : [RULE[k], has(w[k])]), placed: (o, k) => { t.hien(k); return lv === 1 ? m.say(o.w) : null; },
        after: async () => { t.rm(); C.W.pads.forEach(p => { p.pad.g.visible = false; p.lab.hide = true; }); await chup(s, g.c.x, g.c.z, () => g.q.remove(), 2.3); } });
    };
    // 5. cảnh lệch câu một chỗ (mức 3: hai chỗ): gọi đúng bạn lên thay
    const suaCanh = async (s, nCho, hai) => {
      const w = W(s), kho = k => (k ? GI : AI)[w[1]], dau = [...w], lac = hai ? [0, 2] : [one([0, 2].filter(k => kho(k).some(x => cap(x, w[k]))))]; for (const i of lac) dau[i] = one(kho(i).filter(x => cap(x, w[i])));    // hai: cảnh lệch cả hai chỗ
      const them = G.shuffle([0, 2].flatMap(k => kho(k).filter(x => x !== dau[k] && x !== w[k]).map(x => ({ w: x, i: k })))).sort((a, b) => cap(b.w, w[b.i]) - cap(a.w, w[a.i])), ds = [...lac.map(i => ({ w: w[i], i })), ...them].slice(0, nCho), ung = G.shuffle(ds).map(x => ({ ...x })), goc = ung.map(x => x.w);
      let cur = [...dau], san = null; const b = sach(s, { z: -7.8, dy: 1 }), c = at(0, -4.6), xs = ung.map((_, k) => (k - (ung.length - 1) / 2) * [0, 0, 8.4, 6.2, 5][ung.length] - (ung.length > 3 ? .6 : 0)), Z = 2.6;
      const veSan = () => { if (san) san.remove(); san = m.prop(dien(cur.join(' '), 1.25), c.x, 1.5, c.z, { shadow: false }); }, veUng = k => { const u = ung[k]; if (u.p) u.p.remove(); u.p = m.prop(song(VE[u.w], 1.15), at(xs[k], 0).x, 0, at(0, Z - 1.9).z); }, doi = async k => { const u = ung[k]; await u.p.move(c.x, 1.5, c.z, 420, 1.6); [cur[u.i], u.w] = [u.w, cur[u.i]]; G.sfx('star'); veSan(); veUng(k); };
      const bucGo = m.prop(p => { p.cyl(0, 0, 0, 2.6, 1.3, '#ff9f43', { seg: 24, r2: 2.3 }); p.cyl(0, .2, 0, 2.62, .2, '#ffd23f', { seg: 24 }); p.cyl(0, 1.28, 0, 2.7, .22, '#fff1c9', { seg: 24 }); }, c.x, 0, c.z, { shadow: false });
      const dat = () => { cur = [...dau]; ung.forEach((u, k) => { u.w = goc[k]; veUng(k); }); veSan(); };
      await m.make({ key: 'sua-' + s, label: 'Sửa cảnh cho đúng câu: ' + s, at: khu, okAt: [10.6, -2.2], shot: { y: 3.1, dist: 21.5, pitch: .4, z: -1.6 }, dap: { s, cur: () => cur, ung }, build: a => { C.pal.spot = ung.length > 2 ? at(3.1, 5.8) : at(8.6, 5.6); dat(); ung.forEach((_, k) => a.pad(xs[k], Z, '', () => doi(k), { y: 1.9, k })); },
        check: () => cur.join(' ') === s || [...cur], reset: dat, wrong: () => {}, solve: async nhanh => { for (const k of [0, 2]) { const j = ung.findIndex(u => u.i === k && u.w === w[k]); if (cur[k] !== w[k] && j >= 0) { if (nhanh) { [cur[k], ung[j].w] = [ung[j].w, cur[k]]; veSan(); veUng(j); } else await doi(j); } } },
        ask: () => m.say(L.sua), explain: r => giang(b.t, r), brief: r => giang(b.t, r, true), after: async () => { b.rm(); C.W.pads.forEach(p => { p.pad.g.visible = false; p.lab.hide = true; }); ung.forEach(u => u.p.remove()); await chup(s, c.x, c.z, () => san.remove(), 1.4); bucGo.remove(); } });
    };
    // 6. (mức 3) ba cảnh có câu, tìm câu viết sai; rồi thay đúng chữ sai
    const timSai = async (s, sai, dungS) => {
      const chu = x => `<div class="RD-s" style="border:0;box-shadow:none;padding:0;font-size:52px;gap:0;background:none">${W(x).map(w => `<b style="padding:0 7px">${w}</b>`).join('')}</div>`;
      await m.choose({ key: 'tim-sai-' + s, label: `Tìm câu sai: ${sai} (hình ${s})`, at: khu, gap: 7.9, shot: { dist: 20, y: 3, pitch: .36, z: at(0, -3).z }, options: [{ ok: true, hinh: s, cau: sai }, ...dungS.map(x => ({ hinh: x, cau: x }))].map(o => ({ ...o, cls: 'item', y: 4.9, html: chu(o.cau), build: dien(o.hinh, 1.3, 0, -2.4) })), ask: () => m.say(L.sai),
        explain: async (o, card) => { const e = card.querySelectorAll('b'); await m.say(L.again); for (const [i, w] of W(o.cau).entries()) { e[i].classList.add('lit'); await m.say(w); e[i].classList.remove('lit'); } await m.say(L.dung); }, brief: () => m.say(L.dung),
        after: async (o, card) => { const i = lech(W(s), W(sai))[0]; card.querySelectorAll('b')[i].classList.add('key'); await m.say(notThis(W(s)[i], W(sai)[i])); } });
    };
    const suaChu = async (s, sai) => {
      const w = W(s), dau = W(sai), g = bucTo(s, -8, 1.4), ung0 = G.shuffle([w[lech(w, dau)[0]], ...some([...new Set([...AI[w[1]], ...GI[w[1]]])].filter(x => x !== 'a' && !w.includes(x) && !dau.includes(x)), 3)]); let cur = [...dau], ung = [...ung0], chon = null, A = [], U = [];
      const to = () => { A.forEach((p, i) => { p.card.textContent = cur[i]; p.card.style.background = chon === i ? '#ffd3e0' : ''; p.pad.g.position.y = .14 + (chon === i ? .35 : 0); }); U.forEach((p, i) => { p.card.textContent = ung[i]; }); }, dat = () => { cur = [...dau]; ung = [...ung0]; chon = null; to(); };
      const t = () => ({ w: cur, lit: (i, v) => A.forEach((p, k) => (i == null || k === i) && (p.card.style.background = v ? '#fff1a8' : '')), key: (i, v) => { A[i].card.style.background = v ? '#ffd3e0' : ''; } });
      await m.make({ key: 'sua-chu-' + s, label: `Sửa câu ${sai} thành ${s}`, at: khu, okAt: [10, -.4], shot: { y: 3.8, dist: 22, pitch: .42, z: -2.4 }, dap: { s, cur: () => cur, chu: true, chon: () => chon }, build: a => { C.pal.spot = at(8.6, 5.6); A = cur.map((x, i) => a.pad((i - 1) * 5.4, -3.4, x, () => { chon = chon === i ? null : i; to(); }, { cls: 'item RD-w', y: 2.1, vai: i })); U = ung.map((x, i) => a.pad((i - (ung.length - 1) / 2) * 4.7 - 1.2, 1.8, x, async () => { if (chon == null) { A.forEach(p => p.shake()); await m.say(L.truoc); return; } [cur[chon], ung[i]] = [ung[i], cur[chon]]; chon = null; G.sfx('star'); to(); }, { color: '#cdb4ff', cls: 'item RD-w', ung: true, y: 1.7 })); },
        check: () => cur.join(' ') === s || [...cur], reset: dat, wrong: () => {}, solve: async nhanh => { cur.forEach((x, i) => { if (x !== w[i]) { const j = ung.indexOf(w[i]); [cur[i], ung[j]] = [w[i], x]; } }); chon = null; to(); if (!nhanh) await m.nap(700); },
        ask: () => m.say(L.nhac), explain: () => giang(t(), w), brief: () => giang(t(), w, true), after: async () => { C.W.pads.forEach(p => { p.pad.g.visible = false; p.lab.hide = true; }); await chup(s, g.c.x, g.c.z, () => g.q.remove(), 2.3); } });
    };

    // ================= MỞ: Mực Lem rủ hình trốn khỏi sách
    const O = at(0, 0); C.freeze(true); C.pal.spot = at(8.2, 2.6); m.shot({ x: O.x, z: O.z - 4, y: 3.2, yaw: 0, dist: 19, pitch: .24 });
    { const b = sach([]), dz = -6.4, bay = ['bé', 'bò', 'mẹ', 'cò'].map((w, i) => m.prop(song(VE[w], .8), at((i - 1.5) * 1.6, 0).x, 4.6, at(0, dz).z, { shadow: false })), M = m.prop(MUC, at(-7.5, 0).x, 0, at(0, -2.5).z, { ry: .3, s: 1.15 });
      await m.walk(at(5.4, 0).x, at(0, 1).z); P.yaw = PI + .5; const noiChan = muc(L.chan); await Promise.all(bay.map((q, i) => m.nap(500 + i * 220).then(() => q.move(at((i - 1.5) * 4, 0).x, 0, at(0, -3).z, 700, 2.2)))); await noiChan;
      G.sfx('pop'); await Promise.all([M, ...bay].map((q, i) => m.nap(i * 90).then(() => q.move(q.x + (i % 2 ? 1 : -1) * 6, 0, q.z + 17, 900, 1.6)))); [M, ...bay].forEach(q => q.remove());
      await m.say([L.muon, L.viec]); b.rm(); m.shot(null); C.pal.spot = null; C.freeze(false); }

    const khacAi = s => near(s).filter(x => lech(W(s), W(x))[0] === 0), khacGi = s => near(s).filter(x => lech(W(s), W(x))[0] === 2);
    if (lv === 1) {
      let s = muaCau(([x]) => SENTS.includes(x) && nv(x))[0]; await buocChu(s); await timCanh(s, [one(khacAi(s))]);
      await gom([cau1(x => nv(x) && / có /.test(x))], 2);
      await diToi('school', L.truong); await dan(muaCau(l => l.every(nv) && HOP(l) && W(l[0])[0] !== W(l[1])[0], 2)); await xep(cau1(x => nv(x) && !hat(x)), []);
      await veNha(); await suaCanh(cau1(thu), 2);
    } else if (lv === 2) {
      let s = cau1(x => nv(x) && khacAi(x).length && khacGi(x).length); await timCanh(s, [one(khacAi(s)), one(khacGi(s))]);
      await gom([cau1(x => nv(x) && !hat(x))], 3);
      await diToi('farm', L.farm); s = cau1(thu); await timCanh(s, [one(khacAi(s)), one(khacGi(s))], { xa: true });
      await suaCanh(cau1(x => thu(x)), 3); s = cau1(x => nv(x) && !hat(x)); await xep(s, some(['bé', 'bà', 'mẹ', 'cá', 'cờ'].filter(x => !W(s).includes(x)), 2));
      await veNha(); await dan(muaCau(l => l.every(nv) && HOP(l), 3));
    } else {
      // bốc trước câu cho bài dán ảnh cuối, để cả lượt không lặp câu
      const cuoi = muaCau(l => l.every(nv) && HOP(l) && l.filter(x => / có /.test(x)).length < 2, 3), a = cau1(thu), b = cau1(x => / có /.test(x) && !W(x).some(w => W(a).includes(w))), s = cau1(x => nv(x) && !hat(x)), sai = one(near(s)), d = muaCau(l => l.every(nv) && HOP(l) && !l.includes(sai), 2);
      await timSai(s, sai, d); await suaChu(s, sai);
      await m.ride('buggy'); await diToi('farm', L.xe); const xe = P.car; m.unride(); if (xe) { const x0 = xe.x, z0 = xe.z, d = at(0, 16); m.tween(1100, u => { xe.x = x0 + (d.x - x0) * u; xe.z = z0 + (d.z - z0) * u; xe.g.position.set(xe.x, .14, xe.z); xe.g.rotation.y = Math.atan2(d.x - x0, d.z - z0); }).catch(() => {}); } await gom([a, b], 3); await suaCanh(cau1(x => !hat(x) && !/^cò|bế/.test(x)), 3, true);
      await veNha(); const t = cau1(x => !hat(x)); await xep(t, [...some(['bé', 'bà', 'mẹ', 'bò', 'cá', 'cờ', 'cỏ'].filter(x => !W(t).includes(x)), 2), / ăn /.test(t) ? 'bế' : / bế /.test(t) ? 'ăn' : 'ê']);
      await dan(cuoi);
    }

    // ================= KẾT: triển lãm ảnh của bé, Mực Lem thành hoạ sĩ của thư viện
    khu = 'library'; C.freeze(true); C.noCar = true; const l = anh.slice(-7), T = at(0, -6.6), wS = Math.min(2.5, 17.4 / l.length), rong = (l.length - 1) * wS / 2 + 1.7, F = at(0, 0);
    m.shot({ x: F.x, z: F.z - 4, y: 3.4, yaw: 0, dist: 21, pitch: .2 }); C.pal.spot = { x: at(2.9, 0).x, z: at(0, -.6).z }; await m.walk(at(1, 0).x, at(0, -.4).z); P.yaw = 0;
    m.prop(p => { for (const e of [-1, 1]) { p.cyl(e * rong, 0, 0, .26, 6.4, e < 0 ? '#ffc23f' : '#54b6e8', { seg: 6 }); p.cone(e * rong, 6.4, 0, .26, .6, '#ffe3b8', { seg: 6 }); p.cone(e * rong, 6.8, 0, .1, .22, INK, { seg: 6 }); } p.box(0, 5.5, 0, rong * 2, .07, .07, INK); p.sign(0, 5.58, .1, `Ảnh của ${m.h}`, { w: 8.6, h: 1.95, bg: '#ff6b5e', fg: '#ffffff', frame: '#ffd23f' }); }, T.x, 0, T.z, { shadow: false });
    await Promise.all(l.map((s, i) => { const q = m.prop(anhIn(s), P.x, 1, P.z, { shadow: false, s: .66 }); return m.nap(200 + i * 240).then(() => { G.sfx('star'); return q.move(T.x + (i - (l.length - 1) / 2) * wS, 3.15, T.z + .15, 600, 2.5); }); }));
    const M = m.prop(MUC, at(-11, 0).x, 0, at(0, 4).z, { s: 1.1, ry: .2 }), dam = () => [['bà', -7.6], ['mẹ', -5.4], ['bé', 4.9], ['bò', 7], ['cò', 9.8]].map(([w, x], i) => { const q = m.prop(song(VE[w], .92), at(x * 1.4, 0).x, 0, at(0, 6).z); m.nap(i * 120).then(() => q.move(at(x, 0).x, 0, at(0, -3.4 + (i % 2) * .5).z, 800, 1)).catch(() => {}); });
    dam(); await Promise.all([m.say(L.khoe), M.move(at(-2.2, 0).x, 0, at(0, -1.6).z, 1100, 1.4)]); await muc(L.hoi); await m.say(L.o);
    const nhay = m.tween(700, u => { M.g.position.y = .14 + Math.abs(sin(u * PI * 2)) * 1.1; }); P.anim = 'cheer'; C.pal.anim = 'cheer'; await Promise.all([m.say(L.cuoi), nhay]); loe(); G.sfx('win'); await m.nap(500);
  }

  C.mission({ id: 'c_read', thay: 'ch_read', kid: 'bum', area: 'tv', skill: 'tv.cau', title: 'Nhiếp ảnh gia của sách', icon: '📷', giver: 'nlibrary', levels: 3, total: [5, 6, 6], quai: LEM,
    story: h => `${h} ơi, hình trong sách trốn đi chơi hết rồi!`, end: L.end, steps,
    lines: () => [...Object.values(L), ...KHO, ...new Set(ALL.flatMap(W)), ...[...CAP].map(x => notThis(...W(x))), ...['bé', 'bà', 'mẹ', 'bò', 'dê', 'cò', 'cá', 'cờ', 'cỏ'].map(has)] });
})();


// Nhiệm vụ "Vườn Vần và Ốc Lém" (c_rhyme, thay bài Vườn Ghép Vần): bé làm người làm vườn. Hạt phụ âm gieo vào chậu nguyên âm, mở dòng nước hình dấu thanh
// thì hoa khổng lồ nở ra tiếng, tiếng thành vật thật. Ốc Lém nuốt hết dấu, bế hoa ra nông trại; nghe con đánh vần thì cười, trả dấu, rồi cái nụ trên vỏ ốc cũng nở.
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', PINK = '#e8457a', FONT = 'font-family:Roboto,Arial,sans-serif;font-weight:700', LEAF = '#5cc04c', GOLD = '#ffd23f', CREAM = '#fffaf0', WATER = '#35a9f0';
  Object.assign(G.learn.SKILLS, { 'tv.van': G.learn.SKILLS['tv.van'] || 'Ghép âm, vần thành tiếng', 'tv.dau': G.learn.SKILLS['tv.dau'] || 'Dấu thanh' });
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle([...l]).slice(0, n), uniq = l => [...new Set(l)], quiet = p => { Promise.resolve(p).catch(() => {}); return p; };

  // ---------- chữ: giữ nguyên kho và luật của bài cũ (không có "ce", "ci")
  const CN = { b: 'bờ', m: 'mờ', c: 'cờ', l: 'lờ', h: 'hờ' }, VW = ['a', 'e', 'o', 'ô', 'ơ', 'i'], TONES = ['huyền', 'sắc', 'nặng', 'hỏi', 'ngã'];
  const MARK = { '': '', 'huyền': '\u0300', 'sắc': '\u0301', 'nặng': '\u0323', 'hỏi': '\u0309', 'ngã': '\u0303' };
  const FEAT = { '': 'Chữ này không có dấu.', 'huyền': 'Dấu huyền nghiêng sang trái.', 'sắc': 'Dấu sắc nghiêng sang phải.', 'nặng': 'Dấu nặng là cái chấm ở dưới.', 'hỏi': 'Dấu hỏi giống cái móc câu.', 'ngã': 'Dấu ngã như con sóng nhỏ.' };
  const good = (c, v) => !(c === 'c' && (v === 'e' || v === 'i')), syl = (c, v, t = '') => (c + v + MARK[t]).normalize('NFC');
  const SYLS = Object.keys(CN).flatMap(c => VW.filter(v => good(c, v)).map(v => [c, v]));
  const TONED = [['m', 'e', 'nặng'], ['m', 'e', 'huyền'], ['b', 'a', 'huyền'], ['b', 'o', 'huyền'], ['c', 'a', 'sắc'], ['c', 'o', 'hỏi'], ['l', 'a', 'sắc'], ['h', 'ô', 'hỏi'], ['b', 'e', 'sắc'], ['c', 'ơ', 'huyền']];
  const PIC = {}; [['m', 'e', 'nặng', '👩', 'mẹ'], ['c', 'a', 'sắc', '🐟', 'con cá'], ['b', 'o', 'huyền', '🐄', 'con bò'], ['l', 'a', 'sắc', '🍃', 'chiếc lá'], ['h', 'ô', 'hỏi', '🐯', 'con hổ'], ['b', 'e', 'sắc', '👶', 'em bé'], ['b', 'a', 'huyền', '👵', 'bà'], ['c', 'o', 'hỏi', '🌿', 'cây cỏ'], ['c', 'a', 'huyền', '🍆', 'quả cà'], ['b', 'ơ', '', '🥑', 'quả bơ'], ['c', 'ơ', 'huyền', '🚩', 'lá cờ']]
    .forEach(p => { PIC[syl(p[0], p[1], p[2])] = p; });
  const NEAR_C = { b: ['h', 'l'], m: ['h', 'b'], c: ['m', 'h'], l: ['b', 'h'], h: ['b', 'm'] }, NEAR_V = { a: ['o', 'e'], e: ['a', 'o'], o: ['ô', 'ơ'], 'ô': ['ơ', 'o'], 'ơ': ['ô', 'o'], i: ['e', 'a'] };
  const NEAR_P = { 'mẹ': ['bé', 'lá'], 'cá': ['cà', 'lá'], 'bò': ['cỏ', 'bơ'], 'lá': ['cá', 'bà'], 'hổ': ['bò', 'cỏ'], 'bé': ['mẹ', 'bà'], 'bà': ['cà', 'bò'], 'cỏ': ['bò', 'cờ'], 'cà': ['cá', 'bà'], 'bơ': ['cờ', 'bò'], 'cờ': ['bơ', 'cỏ'] };
  const BINS = { 1: [['bò', 'lá', 'hổ'], ['cá', 'cỏ', 'mẹ'], ['bé', 'hổ', 'cà'], ['lá', 'cờ', 'bò'], ['bơ', 'mẹ', 'cá']], 2: [['cá', 'cà', 'bò'], ['cá', 'lá', 'bà'], ['bò', 'cỏ', 'bơ'], ['bà', 'cà', 'bò'], ['cờ', 'cỏ', 'bơ'], ['bé', 'mẹ', 'bà']], 3: [['cá', 'cà', 'lá', 'bà'], ['bò', 'bơ', 'cỏ', 'cờ'], ['cá', 'cà', 'cỏ', 'cờ'], ['bà', 'bé', 'bò', 'bơ'], ['cà', 'bà', 'bò', 'cỏ']] };
  const SWAP = [['lá', 'cá', 'bò'], ['cá', 'lá', 'cờ'], ['bà', 'cà', 'cỏ'], ['cà', 'bà', 'bò'], ['cà', 'cá', 'lá'], ['cá', 'cà', 'bà']];          // mức 3: [chữ cũ, chữ mới, nhiễu], chỉ đổi đúng một chỗ
  const slug = (c, v, t = '') => c + ({ 'ô': 'o2', 'ơ': 'o3' }[v] || v) + (t ? '-' + (TONES.indexOf(t) + 1) : ''), slugW = w => slug(...PIC[w]);
  const spell = (c, v, t) => t ? [CN[c], v, syl(c, v), t, syl(c, v, t)] : [CN[c], v, syl(c, v)], spellW = w => spell(...PIC[w].slice(0, 3));

  // ---------- câu nói. O: nguyên văn bài cũ; T: câu mới
  const O = {
    intro: 'Vườn Ghép Vần! Mình ghép chữ thành tiếng, hoa sẽ nở.', end: 'Cả vườn hoa đã nở! Con ghép vần giỏi quá!',
    is: s => `Đây là chữ ${s}.`, need: s => `Mình cần chữ ${s}.`, pic: w => `Hình ${PIC[w][4]}.`, picWrong: w => `Hình con chọn là ${PIC[w][4]}.`,
  };
  const T = {
    sow: 'Con mang hạt chữ tới chậu, gieo vào nhé.', can: 'Gieo xong, con mang bình nước dấu tới tưới nhé.', none: 'Con chưa gieo hạt nào.', dry: 'Hoa chưa được tưới nước dấu.',
    open: 'Con mở dòng nước có dấu đúng nhé.', shut: 'Con chưa mở dòng nước nào.',
    oc1: 'Hi hi! Tớ là Ốc Lém. Tớ vừa nuốt mấy cái dấu!', all: 'Con nhặt hết bông hoa có chữ đó nhé.', ani: 'Con đọc từng bông hoa, nhặt hết tên con vật nhé.', noAni: 'Đó không phải tên con vật.',
    run: 'Ốc bế hoa ra nông trại rồi! Mình đuổi theo nhé.', bring: 'Con tự đọc chữ trên hoa, rồi mang tới đúng chỗ nhé.',
    hear: 'Ốc thích nghe đánh vần. Con đi theo thứ tự nhé.', first: 'Mình đọc chữ đứng trước đã nhé.', mark: 'Dấu thanh mình đọc sau hai chữ.', whole: 'Cả tiếng thì mình đọc sau cùng.',
    laugh: 'Hi hi hi! Nhột quá!', back: 'Đánh vần hay quá! Tớ trả dấu cho cậu đây.', home: 'Con cưỡi Ốc bay về vườn nhé!',
    last: 'Con đọc chữ trên hoa, rồi tới đúng hình nhé.', swap: 'Ốc đổi một chỗ trong chữ. Chữ mới là hình nào?', old: 'Đó là chữ lúc chưa đổi.', oc2: 'Từ nay tớ nghe đọc thôi, không nuốt dấu nữa.',
  };
  const story = h => [`${h} ơi, hôm nay con làm vườn với cô nhé!`, O.intro];

  // ---------- dấu thanh: một đường gấp khúc trong ô 100x100, dùng cho nhãn, cho mương nước và cho dấu bay
  const LINE = { 'huyền': [[28, 22], [72, 78]], 'sắc': [[72, 22], [28, 78]], 'nặng': [[50, 50]], 'hỏi': [[30, 34], [36, 18], [52, 12], [66, 20], [66, 38], [50, 52], [50, 84]], 'ngã': [[12, 60], [26, 38], [42, 42], [58, 58], [74, 60], [88, 38]] };
  const tone = (t, px = 84, c = PINK) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px"><polyline points="${(t === 'nặng' ? [[50, 60], [50, 60.1]] : LINE[t]).map(a => a.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${t === 'nặng' ? 32 : 16}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const flatTone = (p, t, S, w, c, y) => {                              // nằm trên đất
    const L = LINE[t].map(([a, b]) => [(a - 50) / 100 * S, (b - 50) / 100 * S * 1.15]); if (t === 'nặng') return p.disc(0, 0, w * 1.35, c, y, { seg: 22 }); if (L.length > 2) w *= w > 1 ? .6 : .56;
    L.forEach(([x, z], i) => { p.disc(x, z, w / 2, c, y, { seg: 14 }); if (i) { const [a, b] = L[i - 1], l = Math.hypot(x - a, z - b); p.slab((x + a) / 2, (z + b) / 2, l, w, c, y, { ry: -Math.atan2(z - b, x - a) }); } });
  };
  const airTone = (t, c = PINK) => p => { const L = LINE[t].map(([a, b]) => [(a - 50) / 45, (50 - b) / 45]); if (t === 'nặng') return p.ball(0, 0, 0, .42, c, { seg: 10 }); L.forEach(([x, y], i) => { p.ball(x, y, 0, .2, c, { seg: 8 }); if (i) { const [a, b] = L[i - 1]; for (let k = 1; k < 4; k++) p.ball(a + (x - a) * k / 4, b + (y - b) * k / 4, 0, .2, c, { seg: 7 }); } }); };
  const word = (c, v, t, px = 72) => `<span style="${FONT};font-size:${px}px">${c || ''}<b style="color:${PINK}">${(v + MARK[t || '']).normalize('NFC')}</b></span>`, wordW = (w, px) => word(PIC[w][0], PIC[w][1], PIC[w][2], px);

  // chữ ghi trên hoa, chậu, hạt: vẽ bằng SVG để dấu tách khỏi chữ
  const ink = (t, w, h, c) => `<svg viewBox="0 0 ${w * 100} ${h * 100}"><text x="${w * 50}" y="${h * 74}" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="${h * 68}" fill="${c}">${t}</text></svg>`;

  // ---------- vật thật, gốc ở mặt đất, mặt quay về nam
  const eyes = (p, y, z, dx, r = .1) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .36, '#ffffff', { seg: 5 }); } };
  const cheeks = (p, y, z, dx, r = .13) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, r, '#ff9fb2', { seg: 6, sz: .5 }); };
  const grin = (p, y, z, r = .16, c = '#a8434f') => p.raw(new p.T.TorusGeometry(r, .035, 5, 9, PI), 0, y, z, 1, 1, 1, c, { rz: PI, flat: 1 });
  const lady = (p, dress, skin = '#ffd9b8') => { p.cyl(0, 0, 0, .78, 1.35, dress, { r2: .36, seg: 16 }); for (const s of [-1, 1]) { p.ball(s * .55, 1.05, .16, .17, dress, { seg: 8, sy: 2, rz: s * .55 }); p.ball(s * .75, .72, .24, .13, skin, { seg: 7 }); p.ball(s * .25, .06, .5, .18, '#7a4a3a', { seg: 7, sy: .6, sz: 1.3 }); } p.ball(0, 1.88, 0, .56, skin, { seg: 16 }); eyes(p, 1.92, .5, .19, .075); cheeks(p, 1.76, .46, .32, .1); grin(p, 1.76, .52); };
  const ART = {
    'mẹ': p => { lady(p, '#ff7fa8'); p.ball(0, 2.05, -.12, .62, '#5a3524', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .5, 1.55, -.12, .24, '#5a3524', { seg: 9, sy: 2.1 }); p.box(0, .35, .56, .7, .7, .06, '#ffffff', { rx: -.3 }); p.ball(.42, 2.42, .2, .16, '#ff4d5e', { seg: 7 }); p.ball(.62, 2.5, .15, .12, '#ff4d5e', { seg: 7 }); },
    'bà': p => { lady(p, '#8a6be0', '#f7d2b2'); p.ball(0, 2.08, -.14, .6, '#f1f0f5', { seg: 14 }); p.ball(0, 2.72, -.15, .3, '#f1f0f5', { seg: 10 }); for (const s of [-1, 1]) p.ring(s * .2, 1.92, .55, .17, .03, '#3b3550', { seg: 14 }); p.box(0, 1.9, .56, .1, .04, .04, '#3b3550'); p.cyl(0, 1.2, 0, .5, .3, '#ffd97a', { r2: .36, seg: 14 }); p.cyl(1, 0, .3, .06, 1.35, '#8a5a34', { seg: 7 }); p.raw(new p.T.TorusGeometry(.18, .06, 6, 10, PI), .82, 1.35, .3, 1, 1, 1, '#8a5a34'); },
    'bé': p => { p.ball(0, .5, 0, .62, '#8fd3ff', { seg: 12, sy: .85 }); p.ball(0, .3, .1, .6, '#ffffff', { seg: 11, sy: .55 }); for (const s of [-1, 1]) { p.ball(s * .48, .2, .5, .22, '#ffdcc0', { seg: 8, sz: 1.5 }); p.ball(s * .66, .72, .2, .17, '#ffdcc0', { seg: 8, sy: 1.5, rz: s * .7 }); p.ball(s * .72, 1.4, 0, .15, '#ffdcc0', { seg: 7 }); } p.ball(0, 1.45, 0, .76, '#ffdcc0', { seg: 16 }); eyes(p, 1.5, .69, .27, .1); cheeks(p, 1.3, .64, .44); p.cyl(0, 1.16, .7, .16, .07, '#ffd23f', { rx: PI / 2, seg: 10 }); p.ring(0, 1.13, .84, .11, .03, '#ff7fa8', { seg: 10 }); p.ring(.06, 2.22, .1, .12, .05, '#6b4030', { seg: 9 }); },
    'cá': p => { p.cyl(0, 0, 0, 1.35, .22, '#d9b878', { seg: 20 }); p.disc(0, 0, 1.18, WATER, .26); p.ball(0, 1.45, 0, .9, '#ff8a2b', { seg: 16, sy: .72, sz: .55 }); for (const s of [-1, 1]) p.ball(1.15, 1.45 + s * .34, 0, .42, '#ffb35c', { seg: 9, sy: .5, sz: .3, rz: s * .7 }); p.ball(.05, 2.12, 0, .4, '#ffb35c', { seg: 9, sy: .6, sz: .25 }); for (const x of [-.15, .35]) p.ball(x, 1.45, .08, .13, '#fffaf0', { seg: 8, sy: 4, sz: 3.2 }); p.ball(-.52, 1.58, .4, .17, '#ffffff', { seg: 9 }); p.ball(-.55, 1.58, .53, .1, INK, { seg: 8 }); p.ball(-.88, 1.36, .12, .12, '#e2503f', { seg: 7 }); p.ball(-.9, 2.5, .2, .12, '#bfe8ff', { seg: 7 }); p.ball(-1.1, 2.85, .2, .17, '#bfe8ff', { seg: 7 }); },
    'bò': p => { p.at(0, 0, 0, -.55, q => { for (const a of [-1, 1]) for (const b of [-.62, .62]) { q.cyl(a * .34, 0, b, .17, .75, '#ffffff', { seg: 8 }); q.cyl(a * .34, 0, b, .19, .2, INK, { seg: 8 }); } q.ball(0, 1.15, 0, .72, '#ffffff', { seg: 14, sz: 1.45 }); for (const [x, y, z, r] of [[.5, 1.4, -.35, .36], [-.52, 1.25, .1, .38], [.52, 1.05, .5, .28], [0, 1.72, -.3, .34]]) q.ball(x, y, z, r, '#4a3b38', { seg: 8 }); q.ball(0, .62, -.2, .28, '#ffb3c4', { seg: 8 }); q.cyl(0, 1.3, -1.05, .05, .75, '#ffffff', { seg: 5, rx: PI - .4 }); q.ball(0, 1.75, 1.05, .56, '#ffffff', { seg: 14 }); q.ball(.28, 1.95, 1.2, .3, '#4a3b38', { seg: 8 }); q.ball(0, 1.5, 1.45, .4, '#ffb3c4', { seg: 10, sy: .72 }); for (const s of [-1, 1]) { q.ball(s * .13, 1.55, 1.82, .06, '#b0566a', { seg: 5 }); q.ball(s * .62, 1.95, .95, .25, '#ffffff', { seg: 8, sy: .55 }); q.cone(s * .3, 2.15, 1, .11, .45, '#f0dcae', { seg: 7, rz: -s * .3 }); } eyes(q, 1.92, 1.53, .23, .1); }); },
    'hổ': p => { p.ball(0, .8, -.1, .68, '#ff9a2e', { seg: 14, sy: 1.15 }); p.ball(0, .75, .3, .44, '#fff1d8', { seg: 10, sy: 1.2, sz: .6 }); for (const s of [-1, 1]) { p.ball(s * .4, .16, .45, .24, '#ff9a2e', { seg: 8, sz: 1.3, sy: .75 }); p.ball(s * .52, 2.4, -.02, .23, '#ff9a2e', { seg: 9, sz: .6 }); p.ball(s * .52, 2.4, .09, .13, '#ffcfa0', { seg: 7, sz: .6 }); p.ball(s * .2, 1.56, .6, .22, '#fff6e6', { seg: 8 }); for (let i = 0; i < 2; i++) { p.box(s * .66, 1.78 - i * .24, .26, .3, .08, .32, INK, { rz: s * .25 }); p.box(s * .6, .95 - i * .3, 0, .28, .09, .42, INK); } p.ball(s * .22, 1.48, .8, .02, INK, { seg: 4 }); } p.ball(0, 1.88, 0, .72, '#ff9a2e', { seg: 16 }); eyes(p, 1.98, .63, .28, .11); p.ball(0, 1.72, .8, .1, '#e2607a', { seg: 7 }); for (const [x, w] of [[0, .1], [-.2, .08], [.2, .08]]) p.box(x, 2.25, .52, w, .32, .12, INK, { rx: -.5 }); p.cyl(.6, .3, -.5, .11, 1.3, '#ff9a2e', { seg: 7, rz: -.5 }); p.ball(1.24, 1.44, -.5, .16, INK, { seg: 7 }); },
    'lá': p => { p.cyl(0, 0, 0, .7, .16, '#a8744a', { seg: 16 }); p.cyl(0, .1, 0, .09, .8, '#3f8a34', { seg: 7 }); const s = new p.T.Shape(); s.moveTo(0, 0); s.bezierCurveTo(-1.35, .5, -1.05, 1.7, 0, 2.3); s.bezierCurveTo(1.05, 1.7, 1.35, .5, 0, 0); p.raw(new p.T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 1 }), 0, .7, -.05, 1, 1, 1, '#3fae49', { top: '#86db62' }); p.box(0, .75, .13, .08, 2, .05, '#d4f7a8'); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) p.box(k * .3, 1.15 + i * .42, .13, .06, .55, .05, '#d4f7a8', { rz: -k * .95 }); },
    'cỏ': p => { p.cyl(0, 0, 0, 1.2, .16, '#8a5a34', { seg: 18 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .2 + (i % 7) * .13; p.cone(cos(a) * r, .1, sin(a) * r, .13, 1.15 + (i * 7 % 5) * .2, ['#4fb53f', '#6fcf4f', '#3c9a3a'][i % 3], { seg: 5, rz: -cos(a) * .32, rx: sin(a) * .3 }); } },
    'cà': p => { p.at(0, 0, 0, 0, q => { q.ball(-.12, .95, 0, .9, '#6d35a8', { seg: 16, sy: 1.05 }); q.ball(.1, 1.75, 0, .6, '#7b40ba', { seg: 14, sy: 1.1 }); q.ball(-.45, 1.2, .72, .15, '#c9a4f0', { seg: 7, sy: 2 }); for (let i = 0; i < 6; i++) q.ball(.18 + cos(i * 1.05) * .34, 2.2, sin(i * 1.05) * .34, .24, '#4fae45', { seg: 7, sy: .6 }); q.cyl(.2, 2.25, 0, .11, .5, '#3f8a34', { seg: 7, rz: -.35 }); }); },
    'bơ': p => { const half = (r, c, z, d) => { p.ball(0, .98, z, r, c, { seg: 18, sz: d }); p.ball(0, 1.72, z, r * .66, c, { seg: 16, sz: d * 1.5 }); }; half(1, '#3b7a35', -.1, .5); half(.88, '#d8ec8a', .15, .4); p.ball(0, .9, .5, .4, '#8a4f2a', { seg: 13 }); p.ball(-.12, 1.05, .85, .08, '#c98a5a', { seg: 6 }); p.cyl(0, 2.3, -.1, .08, .3, '#7a5236', { seg: 6 }); },
    'cờ': p => { p.cyl(-.8, 0, 0, .4, .2, '#cfc6b8', { seg: 14 }); p.cyl(-.8, .1, 0, .08, 2.9, '#b9774a', { seg: 8 }); p.ball(-.8, 3.05, 0, .15, GOLD, { seg: 8 }); for (let i = 0; i < 5; i++) p.box(-.55 + i * .42, 1.65 + sin(i * 1.2) * .06, sin(i * 1.3) * .09, .44, 1.2, .08, '#ee2f3a'); const s = new p.T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .16 : .4; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } p.raw(new p.T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }), .3, 2.3, .12, 1, 1, 1, GOLD, { flat: 1 }); },
  };
  const COL = ['#ff7aa2', '#ffb52e', '#b48cff', '#ff8a5c', '#5fb8f3', '#ff9ec4'];
  // đầu hoa khổng lồ, tâm ở gốc. what: chữ trên nhuỵ
  const head = (col, what) => p => { for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(cos(a) * 1.25, sin(a) * 1.25, -.1, .72, col, { seg: 10, sz: .4 }); } p.ball(0, 0, 0, 1.12, GOLD, { seg: 18, sz: .3 }); p.cyl(0, 0, .2, .98, .16, CREAM, { rx: PI / 2, seg: 24, flat: 1 }); if (!what) { eyes(p, .16, .42, .34, .13); cheeks(p, -.12, .36, .6, .15); grin(p, -.1, .42, .26); } else p.sign(0, -.62, .4, ink(what, 1.7, 1.25, INK), { w: 1.7, h: 1.25, bg: 'none', fg: INK, board: false }); };
  const stem = h => p => { p.cyl(0, 0, -.12, .15, h, '#4aa83f', { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .62, h * .34 + s * .15, -.1, .62, LEAF, { seg: 9, sy: .3, sz: .45, rz: s * .5 }); };
  const budArt = col => p => { p.ball(0, .2, 0, .62, LEAF, { seg: 11, sy: 1.15 }); p.cone(0, .5, 0, .42, .95, col, { seg: 10 }); for (let i = 0; i < 4; i++) p.ball(cos(i * 1.57 + .8) * .36, .5, sin(i * 1.57 + .8) * .36, .22, '#7ed957', { seg: 7, sy: 2 }); };
  const small = col => p => { p.cyl(0, 0, 0, .07, 1.25, '#4aa83f', { seg: 6 }); p.ball(.28, .5, 0, .26, LEAF, { seg: 7, sy: .35 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .42, 1.4 + sin(i * 1.047) * .42, 0, .27, col, { seg: 8, sz: .5 }); p.ball(0, 1.4, .1, .27, GOLD, { seg: 9 }); };
  const seed = c => p => { p.ball(0, .72, 0, .52, '#d98f4a', { seg: 13, sy: 1.15 }); p.ball(0, 1.05, 0, .46, '#8a5230', { seg: 12, sy: .7 }); p.cyl(0, 1.3, 0, .06, .3, '#5f3a22', { seg: 5 }); p.sign(0, .3, .56, ink(c, .8, .72, CREAM), { w: .8, h: .72, bg: 'none', fg: CREAM, board: false }); };
  const pot = v => p => { p.cyl(0, 0, 0, .95, 1.3, '#d9683f', { r2: 1.3, seg: 18 }); p.cyl(0, 1.2, 0, 1.45, .34, '#ee8252', { seg: 18 }); p.cyl(0, 1.45, 0, 1.2, .12, '#6b4128', { seg: 18, flat: 1 }); p.sign(0, .06, 1.24, ink(v, 1.5, 1.15, CREAM), { w: 1.5, h: 1.15, bg: 'none', fg: CREAM, board: false, rx: .22 }); };
  const can = t => p => { p.cyl(0, .1, 0, .62, .95, '#54b6f0', { r2: .52, seg: 14 }); p.cyl(0, 1, 0, .56, .1, '#2f86c8', { seg: 14 }); p.cyl(.5, .4, 0, .11, .95, '#2f86c8', { seg: 7, rz: -.8 }); p.cyl(1.14, 1, 0, .16, .16, '#2f86c8', { r2: .3, seg: 9, rz: -.8 }); p.ring(-.6, .62, 0, .34, .07, '#2f86c8', { seg: 12 }); p.at(0, .55, .64, 0, q => airTone(t, CREAM)(q), .42); };
  // Ốc Lém: đầu hướng +z, vỏ xoắn ở lưng
  const ocArt = p => {
    p.ball(0, .36, -.35, .74, '#f7b267', { seg: 14, sy: .5, sz: 2.3 }); p.ball(0, .95, 1, .5, '#f7b267', { seg: 11, sy: 1.5 }); p.ball(0, 1.62, 1.15, .68, '#ffc27d', { seg: 16 }); p.ball(0, 1.45, 1.6, .3, '#ffe2bd', { seg: 9, sy: .8 }); cheeks(p, 1.5, 1.65, .42, .15); p.ball(0, 1.4, 1.86, .13, '#a8434f', { seg: 8, sy: .7, sz: .5 });
    for (const s of [-1, 1]) { p.cyl(s * .28, 2, 1.1, .09, .8, '#f7b267', { seg: 7, rz: -s * .22 }); p.ball(s * .46, 2.9, 1.12, .3, '#ffffff', { seg: 11 }); p.ball(s * .44, 2.9, 1.36, .15, INK, { seg: 8 }); p.ball(s * .4, 2.98, 1.48, .05, '#ffffff', { seg: 5 }); }
    p.ball(0, 1.5, -.55, 1.18, '#7f6be0', { seg: 18, sz: .95 }); for (const s of [-1, 1]) { const c = ['#ffd23f', '#ff8fb5', '#ffd23f']; [.82, .52, .22].forEach((r, i) => p.ring(s * (.86 + i * .13), 1.5, -.55, r, .11, c[i], { ry: PI / 2, seg: 18 })); } p.cyl(0, 2.55, -.55, .42, .14, '#6b4128', { seg: 12 });
  };
  // Ốc Lém rút gọn cho khung: chân ở gốc, mặt hướng +z, dưới 900 tam giác
  const quai = p => p.at(0, 0, 0, 0, q => {
    q.ball(0, .3, -.1, .62, '#f7b267', { seg: 8, sy: .5, sz: 2.1 }); q.cyl(0, .3, .85, .5, 1.1, '#f7b267', { r2: .4, seg: 7 }); q.ball(0, 1.62, .95, .68, '#ffc27d', { seg: 9 }); grin(q, 1.46, 1.58, .2);
    for (const s of [-1, 1]) { q.cyl(s * .28, 2, .9, .1, .75, '#f7b267', { seg: 5, rz: -s * .22 }); q.ball(s * .45, 2.88, .92, .31, '#ffffff', { seg: 7 }); q.ball(s * .43, 2.88, 1.14, .16, INK, { seg: 5 }); q.box(s * .43 + .05, 2.92, 1.29, .07, .07, .03, '#ffffff'); q.cyl(s * .43, 1.5, 1.36, .15, .06, '#ff9fb2', { seg: 6, rx: PI / 2, flat: 1 }); }
    q.at(.5, 0, -.7, -.85, k => { k.ball(0, 1.5, 0, 1.15, '#7f6be0', { seg: 11, sz: .95 }); [[.86, '#ffd23f', .74], [.6, '#7f6be0', .86], [.34, '#ff8fb5', .98]].forEach(([r, c, x]) => k.cyl(x, 1.5, 0, r, .2, c, { seg: 8, rz: -PI / 2 })); k.cyl(-.74, 1.5, 0, .84, .2, '#ffd23f', { seg: 8, rz: PI / 2 }); k.cone(0, 2.55, 0, .3, .6, '#ff7aa2', { seg: 6 }); });
  }, .74);
  const basket = p => { p.cyl(0, 0, 0, .55, .5, '#c98a4b', { r2: .75, seg: 14 }); p.cyl(0, .45, 0, .8, .1, '#a86a35', { seg: 14 }); for (let i = 0; i < 5; i++) p.at(cos(i * 1.26) * .35, .1, sin(i * 1.26) * .35, 0, small(COL[i]), .62); };

  async function steps(m, lv) {
    const B = C.blocks.park, cx = B.x, cz = B.z + 8, P = C.player, thaw = () => { while (P.frozen) C.freeze(false); }, garden = [], used = [], busy = async f => { C.freeze(true); try { await f(); } finally { C.freeze(false); } };
    const loop = f => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return f; };
    const thing = (w, x, z, o = {}) => { const r = m.prop(ART[w], x, o.y || 0, z, { s: o.s || 1.1, sr: 1.1 }), k = Math.random() * 6; r.hop = .12; loop(t => { r.g.children[0].position.y = Math.abs(sin(t * 3 + k)) * r.hop; }); return r; };
    const spark = (x, y, z, c = GOLD) => { for (let i = 0; i < 7; i++) { const a = i * .9, s = m.prop(p => p.ball(0, 0, 0, .2, i % 2 ? c : '#ffffff', { seg: 6, flat: 1 }), x, y, z, { shadow: false }); quiet(s.move(x + cos(a) * 2.6, y + sin(a) * 2.2, z + .6, 650).then(() => s.remove())); } };
    // hoa khổng lồ: đang nụ, bloom(chữ) thì nở
    const flower = (x, z, h, col, s = 1) => {
      const f = { x, z, st: m.prop(stem(h), x, 0, z, { s }), top: m.prop(budArt(col), x, h * s, z, { s, shadow: false }), open: false }, k = Math.random() * 6; loop(t => { f.top.g.rotation.z = sin(t * 1.4 + k) * .06; });
      f.bloom = async what => { f.top.remove(); f.top = m.prop(head(col, what), f.x, (h + .9) * s, f.z + .1, { s: .05, shadow: false }); f.open = true; G.sfx('star'); spark(f.x, (h + 1) * s, f.z + 1, col); const g = f.top.g; await m.tween(750, u => { g.scale.setScalar(s * (.05 + .95 * u + sin(u * PI) * .22)); }); };
      f.to = (nx, nz, ms = 800) => { f.x = nx; f.z = nz; return Promise.all([f.st.move(nx, 0, nz, ms, 1.6), f.top.move(nx, f.top.y0 - .14, nz + (f.open ? .1 : 0), ms, 1.6)]); }; f.off = () => { f.st.remove(); f.top.remove(); }; return f;
    };
    // cất hoa vừa nở (và vật của nó) ra hàng sau vườn
    const SPOT = [[-9.6, -8.4], [9.6, -8.4], [-6.2, -9], [6.2, -9]];
    const keep = (f, r) => { const [x, z] = SPOT[garden.length]; garden.push({ f, r }); quiet(f.to(cx + x, cz + z)); if (r) quiet(r.move(cx + x + (x < 0 ? 1.7 : -1.7), 0, cz + z + 1.1, 800, 1.6)); };
    const snail = (x, z, s, ry) => { const r = m.prop(ocArt, x, 0, z, { s, ry, sr: 1.6 }), b = m.prop(budArt('#ff7aa2'), 0, 0, 0, { shadow: false }); r.g.add(b.g); b.g.position.set(0, 2.65, -.55); b.g.scale.setScalar(.55); r.bud = b; r.joy = 0; loop(t => { const q = r.joy ? Math.abs(sin(t * 9)) * .12 : sin(t * 2.4) * .025; r.g.scale.set(s * (1 - q * .5), s * (1 + q), s); }); return r; };
    // khung đặt sẵn một Ốc cạnh sân ở mỗi câu hỏi, nên Ốc của truyện trườn ra ngoài rồi ẩn
    const away = (x, z) => { oc.g.rotation.y = x > oc.x ? PI / 2 : -PI / 2; quiet(oc.move(x, 0, z, 800, .6).then(() => { oc.g.visible = false; })); }, back = (x, z, ry) => { oc.x = x; oc.z = z; oc.y0 = .14; oc.g.position.set(x, .14, z); oc.g.rotation.y = ry; oc.g.visible = true; };
    // câu cuối: cất hoa cũ đi, kẻo chữ trên hoa cũ đứng ngay sau lưng một hình khác
    const vuon = v => garden.forEach(({ f, r }) => [f.st, f.top, r].forEach(o => { if (o) o.g.visible = v; }));
    const gulp = r => m.tween(600, u => { r.bud.g.scale.setScalar(.55 + sin(u * PI) * .35); });

    // ===== 1. GIEO HẠT: hạt phụ âm gieo vào chậu nguyên âm (mức 3 thêm bình nước dấu)
    {
      const [c, v, t = ''] = lv === 1 ? pick(SYLS.filter(s => 'aoei'.includes(s[1]))) : lv === 2 ? pick(SYLS) : pick(TONED.filter(q => syl(...q) !== 'mè')), W = syl(c, v, t), L1 = lv === 1, n = L1 ? 2 : 3; if (lv === 3) used.push(W);
      let cs = uniq([c, ...NEAR_C[c], ...Object.keys(CN).filter(x => x !== 'c')]).slice(0, n); const vs = [v, ...uniq([...NEAR_V[v], 'ơ', 'a', 'o']).filter(x => x !== v && cs.every(k => good(k, x)))].slice(0, n), ts = t ? [t, ...some(TONES.filter(x => x !== t && !(t === 'hỏi' && x === 'ngã')), 2)] : [];
      const st = { c: '', v: '', t: '' }; let hold = null, sprout = null, told = !t; const px = i => (i - (n - 1) / 2) * 6.4, pots = {}, seeds = {}, cans = {}, V = G.shuffle(vs), S = G.shuffle(cs), D = G.shuffle(ts), all = [], pz = -6.2;
      const show = () => { for (const k of V) pots[k].card.innerHTML = st.v === k ? word(st.c, k, st.t, 62) : word('', k, '', 56); };
      const take = h => { hold = h; m.carry(h ? { build: h.k === 'c' ? seed(h.x) : can(h.x) } : null); };
      const put = async (k, ms = 420) => {
        const pt = pots[k], x = pt.x, z = pt.z - 2.5; if (!hold) { pt.shake(); setTimeout(() => pt.cls('bad', false), 450); return; }
        const h = hold; if (h.k === 't' && st.v !== k) { pt.shake(); setTimeout(() => pt.cls('bad', false), 450); return; } take(null);
        const fly = m.prop(h.k === 'c' ? seed(h.x) : p => { for (let i = 0; i < 5; i++) p.ball((i - 2) * .3, (i % 2) * .4, 0, .2, WATER, { seg: 7 }); }, P.x, 2.4, P.z, { s: .8, shadow: false }); await fly.move(x, 1.3, z, ms, 1.6); fly.remove(); G.sfx('pop');
        if (h.k === 'c') { Object.assign(st, { c: h.x, v: k, t: '' }); if (sprout) sprout.remove(); sprout = m.prop(budArt(COL[V.indexOf(k)]), x, 1.5, z, { s: .2, shadow: false }); } else st.t = h.x;
        show(); const g = sprout.g, a = g.scale.x, b = h.k === 't' ? 1.15 : .8; await m.tween(ms, u => g.scale.setScalar(a + (b - a) * u)); if (L1) await m.say(syl(st.c, k));
      };
      const reset = () => { take(null); Object.assign(st, { c: '', v: '', t: '' }); if (sprout) sprout.remove(); sprout = null; show(); };
      const fast = () => { reset(); Object.assign(st, { c, v, t }); sprout = m.prop(budArt(COL[V.indexOf(v)]), cx + px(V.indexOf(v)), 1.5, cz + pz - 2.5, { s: t ? 1.15 : .8, shadow: false }); show(); };
      await m.make({ key: 'ghep-' + slug(c, v, t), label: `Ghép: ${c} + ${v}${t ? ' + dấu ' + t : ''} = ${W}`, shot: { x: 0, z: -1.6, y: 2, dist: 24, pitch: .6 }, okAt: [9.3, 6.6],
        build: api => {
          V.forEach((k, i) => { pots[k] = api.pad(px(i), pz, word('', k, '', 56), () => busy(async () => { await put(k); if (!told && st.v) { told = true; await m.say(T.can); } }), { y: 4.4, color: '#ffd97a' }); all.push(m.prop(pot(k), cx + px(i), 0, cz + pz - 2.5, { sr: 1.5 })); });
          const row = [...S.map(x => ['c', x]), ...D.map(x => ['t', x])], gap = row.length > 3 ? 4.4 : 5.6; row.forEach(([k, x], i) => { const X = (i - (row.length - 1) / 2) * gap; (k === 'c' ? seeds : cans)[x] = api.pad(X, .9, k === 'c' ? word(x, '', '', 60) : tone(x, 62), () => { take({ k, x }); }, { y: 2.5, color: k === 'c' ? '#ffcf9a' : '#a9defc' }); all.push(m.prop(k === 'c' ? seed(x) : can(x), cx + X, .2, cz - .6, { s: .95, sr: .6 })); }); show();
        },
        next: () => (hold ? pots[v] : st.c !== c || st.v !== v ? seeds[c] : t && st.t !== t ? cans[t] : null),
        check: () => (st.v === '' ? { none: 1 } : syl(st.c, st.v, st.t) === W ? true : { ...st }), reset, wrong: () => { fast(); if (t) st.t = ts[1]; else st.c = cs[1]; show(); },
        solve: async q => { if (q) return fast(); reset(); take({ k: 'c', x: c }); await m.walk(pots[v].x, pots[v].z); await put(v, 700); if (t) { take({ k: 't', x: t }); await m.nap(300); await put(v, 700); } },
        ask: () => m.say(lv === 1 ? [T.sow, ...spell(c, v)] : lv === 2 ? [T.sow, O.need(W)] : [T.sow, O.need(W)]),
        explain: r => { if (r.t && (r.c !== c || r.v !== v)) { st.t = ''; show(); } return r.none ? [T.none, O.need(W)] : r.c !== c || r.v !== v ? [O.is(syl(r.c, r.v)), CN[c], v, syl(c, v), O.need(W)] : r.t ? [O.is(syl(c, v, r.t)), FEAT[r.t], O.need(W), FEAT[t]] : [T.dry, O.need(W), FEAT[t]]; }, brief: () => [O.need(W), ...spell(c, v, t)],
        after: async () => { take(null); const i = V.indexOf(v), f = flower(cx + px(i), cz + pz - 2.5, 3, COL[i]); if (sprout) sprout.remove(); let r = null; pots[v].lab.hide = true; pots[v].lab.el.style.display = 'none'; m.shot({ x: f.x, z: f.z + 1.5, y: 3, yaw: 0, dist: 14, pitch: .3 }); await Promise.all([f.bloom(W), m.say(spell(c, v, t))]); if (PIC[W]) { r = thing(W, f.x, f.z + .8, { y: 3.2, s: .9 }); await r.move(f.x + 2.6, 0, f.z + 1.4, 700, 2); } keep(f, r); await m.nap(500); } });
      m.carry(null); all.forEach(x => x.remove());
    }

    // ===== 2. MỞ DÒNG NƯỚC HÌNH DẤU: nước chảy qua mương nào thì hoa mang dấu ấy
    {
      const pool = (lv === 1 ? TONED.filter(q => q[2] !== 'hỏi') : lv === 2 ? TONED : TONED.filter(q => PIC[syl(...q)])).filter(q => !used.includes(syl(...q))), [c, v, t] = pick(pool), W = syl(c, v, t); used.push(W);
      const ts = TONES.filter(x => x === t || lv === 3 || (lv === 1 ? ['huyền', 'sắc', 'nặng'] : some(TONES.filter(y => y !== t), 4)).includes(x)), show4 = lv === 2 ? G.shuffle([t, ...some(TONES.filter(x => x !== t), 3)]) : G.shuffle(ts), n = show4.length, gap = n > 4 ? 4.5 : n > 3 ? 5.2 : 6.2, all = [], pools = {}, pads = {}; let on = '';
      const f = flower(cx, cz - 8.2, 2.6, COL[lv + 1], 1.1), lab = m.label('<div class="CT-c"></div>', { x: cx + 3.4, y: 3.2, z: cz - 8.2 }, { far: 300, ref: 24, min: .7, max: 1.1 }), show = () => { lab.el.firstChild.innerHTML = `<span style="display:flex;align-items:center;gap:14px">${lv === 3 ? `<span style="font-size:66px">${PIC[W][3]}</span>` : ''}${word(c, v, on, 78)}</span>`; }; show();
      const flow = async (x, ms = 600) => { for (const k of show4) pools[k].g.visible = false; on = x; if (x) { const w = pools[x], s = pads[x]; w.g.visible = true; G.sfx('pop'); await m.tween(ms, u => { w.g.scale.set(.15 + .85 * u, 1, .15 + .85 * u); }); await Promise.all([0, 1, 2, 3].map(i => { const d = m.prop(p => p.ball(0, 0, 0, .3, WATER, { seg: 8 }), s.x + (i - 1.5) * .5, .4, s.z + 3.4, { shadow: false }); return d.move(cx, 2.8, cz - 8, ms * .8 + i * 90, 2.2).then(() => d.remove()); })); } show(); };
      await m.make({ key: 'dau-' + slug(c, v, t), skill: 'tv.dau', label: `Dấu ${t}: ${W}`, shot: { x: 0, z: -2.6, y: 2, dist: n > 4 ? 25 : 23.5, pitch: .62 }, okAt: [9.6, 5],
        build: api => show4.forEach((x, i) => { const X = (i - (n - 1) / 2) * gap; pads[x] = api.pad(X, -4, tone(x, 62), () => busy(() => flow(x)), { y: 2.2, color: '#a9defc' }); all.push(m.prop(p => { p.at(0, 0, 0, 0, q => flatTone(q, x, 3.9, 1.35, '#8a5a34', .3)); }, cx + X, 0, cz, { shadow: false })); const w = m.prop(p => flatTone(p, x, 3.9, .92, WATER, .36), cx + X, 0, cz, { shadow: false }); w.g.visible = false; pools[x] = w; all.push(w); }),
        next: () => (on === t ? null : pads[t]), check: () => on === t || { t: on }, reset: () => { quiet(flow('')); }, wrong: () => { quiet(flow(show4.find(x => x !== t), 60)); }, solve: async q => flow(t, q ? 60 : 900),
        ask: () => m.say(lv === 1 ? [T.open, O.need(W), FEAT[t]] : lv === 2 ? [T.open, O.need(W)] : [T.open, O.pic(W)]),
        explain: r => (r.t ? [O.is(syl(c, v, r.t)), FEAT[r.t], O.need(W), FEAT[t]] : [T.shut, O.need(W), FEAT[t]]), brief: () => [O.need(W), FEAT[t]],
        after: async () => { m.shot({ x: cx, z: cz - 6.6, y: 3, yaw: 0, dist: 14, pitch: .3 }); lab.remove(); await Promise.all([f.bloom(W), m.say(spell(c, v, t))]); let r = null; if (PIC[W]) { r = thing(W, cx, cz - 7.4, { y: 3.2, s: .9 }); await r.move(cx + 2.8, 0, cz - 6.6, 700, 2); } keep(f, r); await m.nap(500); } });
      all.forEach(x => x.remove());
    }

    // ===== Ốc Lém trượt vào, nuốt hết dấu, đổi chỗ hoa
    C.freeze(true); C.trailTo(null); C.pal.spot = { x: cx - 6.2, z: cz + 2.6 }; quiet(m.walk(cx - 3.4, cz + 3)); m.shot({ x: cx + .5, z: cz - 1, y: 2.2, yaw: 0, dist: 16, pitch: .3 });
    const oc = snail(cx + 17, cz - 1.6, 1.15, -PI / 2), marks = TONES.map((t, i) => m.prop(airTone(t), cx - 6 + i * 1.9, 3.4 + (i % 2) * .7, cz - 2.6, { shadow: false }));
    await oc.move(cx + 4.6, 0, cz - 1.6, 1500); oc.g.rotation.y = -.5; for (const k of marks) { await k.move(cx + 3.9, 1.7, cz - .1, 280, .8); k.remove(); G.sfx('pop'); } quiet(gulp(oc)); await m.say(T.oc1, 'oc');

    // ===== 3. TÌM HOA ĐÚNG TIẾNG
    {
      let items, ask, exp, key, label, skill = 'tv.van', w0 = '';
      if (lv === 3) { items = [...['cá', 'bò', 'hổ'].map(w => [w, true]), ...some(['lá', 'cỏ', 'cà', 'bơ', 'cờ'], 4).map(w => [w, false])]; ask = [T.ani]; key = 'doc-convat'; label = 'Đọc, nhặt tên con vật: cá, bò, hổ'; exp = o => [O.is(o.w), T.noAni]; }
      else if (lv === 1) { const [c, v] = pick(SYLS), no = some(SYLS.filter(([a, b]) => (a === c) !== (b === v)), 3); w0 = syl(c, v); items = [...[1, 2, 3].map(() => [w0, true]), ...no.map(q => [syl(...q), false])]; key = 'tim-' + slug(c, v); label = 'Tìm hoa có chữ ' + w0; }
      else { const [c, v, t] = pick(TONED.filter(q => !used.includes(syl(...q)))), no = some(['', ...TONES].filter(x => x !== t), 4); w0 = syl(c, v, t); items = [...[1, 2, 3].map(() => [w0, true, t]), ...no.map(x => [syl(c, v, x), false, x])]; key = 'tim-' + slug(c, v, t); label = 'Tìm hoa có chữ ' + w0; skill = 'tv.dau'; exp = o => [O.is(o.w), FEAT[o.t], O.need(w0), FEAT[t]]; }
      if (lv < 3) ask = [O.need(w0), T.all]; exp = exp || (o => [O.is(o.w), O.need(w0)]);
      const spots = G.shuffle([[-9, -4.2], [-3, -4.6], [3, -4.6], [9, -4.2], [-6, 1.6], [0, .6], [6, 1.6]].slice(0, 7)).slice(0, items.length).map(([x, z]) => ({ x: cx + x, z: cz + z })); away(cx + 20, cz - 6.6); let bag = 0;
      await m.collect({ key, label, skill, spots, items: items.map(([w, ok, t], i) => ({ w, ok, t, build: small(COL[i % 6]), html: `<span style="${FONT};font-size:62px">${w}</span>`, y: 2.7 })), ask: () => m.say(ask), explain: exp, brief: exp, found: o => { bag++; return m.say(o.w); } });
    }

    // ===== đuổi theo Ốc ra nông trại
    C.freeze(true); m.shot({ x: cx + 5, z: cz - 3, y: 2.2, yaw: 0, dist: 17, pitch: .32 }); back(cx + 8, cz - 4, 1.1); const bq = m.prop(basket, 0, 0, 0, { shadow: false }); oc.g.add(bq.g); bq.g.position.set(0, 1.1, 2.2); quiet(oc.move(cx + 21, 0, cz + 3, 1900).then(() => { oc.g.visible = false; })); await m.say(T.run); m.shot(null); C.pal.spot = null; thaw();
    const F = C.blocks.farm, fx = F.x, fz = F.z + 8; await m.ride('buggy'); await m.go({ x: fx + 12.5, z: fz + 12.6 }, { icon: '🐌', r: 5.5 }); m.unride(); await m.go('farm');

    // ===== 4. ĐỌC HOA, MANG TỚI ĐÚNG VẬT
    const set = pick(BINS[lv].filter(l => !l.includes(used[used.length - 1]))); used.push(...set); const grown = [];
    await m.sort({ key: 'doc-' + set.map(slugW).sort().join('-'), label: 'Đọc: ' + set.join(', '), at: 'farm', gap: set.length > 3 ? 5.8 : 6.8, shot: { x: fx, z: fz - 1.2, y: 2.2, dist: set.length > 3 ? 23.5 : 21, pitch: .76 },
      bins: set.map(w => ({ id: w, w, build: p => p.at(0, 0, -2.7, 0, ART[w], 1.15) })), items: set.map((w, i) => ({ bin: w, w, build: p => p.at(0, 0, 0, 0, small(COL[i]), .9), html: `<span style="${FONT};font-size:74px">${w}</span>` })),
      ask: T.bring, explain: (it, o) => [O.picWrong(o.w), ...spellW(it.w), O.pic(it.w)], brief: it => [...spellW(it.w), O.pic(it.w)],
      placed: async it => { const s = C.W.pads.find(q => q.o.id === it.w), i = grown.length, f = flower(s.x + 1.9, s.z - 3.2, 1.9, COL[i], .8); grown.push(f); loop(() => { for (const o of [f.st, f.top]) { o.g.position.x = s.x + 1.9; o.g.position.z = s.z - 3.2 + (o === f.top ? .1 : 0); } }); await Promise.all([f.bloom(it.w), m.say([it.w, O.pic(it.w)])]); } });
    grown.forEach(f => f.off());

    // ===== 5. ĐÁNH VẦN CHO ỐC NGHE: đi từng ô theo thứ tự đọc
    {
      const w = lv === 1 ? null : pick(Object.keys(PIC).filter(k => PIC[k][2] && !used.includes(k))), [c, v, t] = w ? PIC[w] : pick(SYLS), W = w || syl(c, v); used.push(W); bq.g.visible = false; back(fx - 17, fz + 3, .9); C.freeze(true); m.shot({ x: fx - 1, z: fz, y: 2.4, yaw: 0, dist: 19, pitch: .4 }); await oc.move(fx - 6.4, 0, fz + 1.6, 900, 1); await m.say(T.hear); away(fx - 19, fz + 3);
      const mau = lv === 3 ? thing(W, fx - 7.6, fz + 5, { s: 1.1 }) : null;
      const it = [{ k: 'c', html: word(c, '', '', 78), say: [CN[c]] }, { k: 'v', html: word('', v, '', 78), say: t ? [v, syl(c, v)] : [v] }]; if (t) it.push({ k: 't', html: tone(t, 92), say: [t] }); it.push({ k: 'w', html: word(c, v, t, 78), say: [W] }); it.forEach((o, i) => { o.pos = i; });
      if (lv === 3) { const x = pick(TONES.filter(y => y !== t && !(t === 'hỏi' && y === 'ngã'))); it.push({ k: 'x', html: word(c, v, x, 78), t: x, w: syl(c, v, x) }); }
      await m.order({ key: 'danhvan-' + slug(c, v, t), label: 'Đánh vần: ' + W, at: 'farm', gap: it.length > 4 ? 4.6 : 5.2, items: it, shot: { x: fx, z: fz - 2, y: 2.4, dist: it.length > 3 ? 22 : 19, pitch: .46 },
        ask: () => m.say(lv === 3 ? O.pic(W) : O.need(W)), explain: (o, k) => (o.k === 'x' ? [O.is(o.w), FEAT[o.t], O.need(W)] : [o.k === 'w' ? T.whole : o.k === 't' ? T.mark : T.first, O.need(W)]), brief: () => spell(c, v, t),
        placed: o => { G.sfx('star'); spark(P.x, 3, P.z - .6, COL[o.pos]); return m.say(o.say); } });
      // ốc cười, trả dấu; nghe xong thì nụ trên vỏ lớn lên
      if (mau) mau.remove(); back(fx - 11, fz - 2, .9); C.freeze(true); quiet(m.walk(fx - 3.6, fz - 2.6)); m.shot({ x: fx, z: fz - 5, y: 2.6, yaw: 0, dist: 15, pitch: .28 }); oc.g.rotation.y = .3; quiet(oc.move(fx, 0, fz - 6, 700, 1)); oc.joy = 1; quiet(m.tween(1600, u => oc.bud.g.scale.setScalar(.55 + .5 * u))); await m.say(T.laugh, 'oc'); TONES.forEach((k, i) => { const d = m.prop(airTone(k, COL[i]), oc.x + .6, 2, oc.z + 1.6, { shadow: false }); quiet(d.move(fx + (i - 2) * 2.5, 4.6 + (i % 2) * .9, fz - 6, 700 + i * 120, 2).then(() => m.nap(2600)).then(() => d.move(d.x, 13, d.z, 1200)).then(() => d.remove())); }); G.sfx('win'); await m.say(T.back, 'oc'); oc.joy = 0;
    }
    // ===== Ốc cõng hai anh em bay về vườn, treo dưới chùm dấu thanh như chùm bóng
    {
      const up = TONES.map((k, i) => { const X = (i - 2) * 1.5, Y = 6.2 - Math.abs(i - 2) * .6, d = m.prop(p => { p.at(0, 0, 0, 0, airTone(k, COL[i])); const h = Y - 3.4; p.box(-X, -h - .6, 0, .05, Math.hypot(X, h), .05, CREAM, { rz: -Math.atan2(X, h) }); }, 0, 0, 0, { shadow: false }); oc.g.add(d.g); d.g.position.set(X, Y, -.5); return d; }); G.sfx('star'); C.freeze(true);
      let on = true, y = 0; m.clean(() => { if (on) { on = false; C.tp(cx + 7, cz + 4); } }); const sit = loop(() => { if (!on) return; const g = oc.g, a = g.rotation.y; [[C.hero.a.root, -.85], [C.pal.a.root, .85]].forEach(([o, d]) => { o.position.set(g.position.x + cos(a) * d - sin(a) * .5, g.position.y + 2.35, g.position.z - sin(a) * d - cos(a) * .5); o.rotation.set(0, a, 0); }); });
      const A = [oc.x, oc.z], M = [cx + 40, cz - 46], E = [cx + 10.6, cz + 1.6], q = v => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); }, at = (u, i) => A[i] * (1 - u) ** 2 + 2 * M[i] * u * (1 - u) + E[i] * u * u, a0 = oc.g.rotation.y; C.pal.spot = null;
      const talk = quiet(m.say(T.home, 'oc'));
      await m.tween(9500, u => { if (!on) return; const x = at(u, 0), z = at(u, 1), h = Math.atan2(at(u + .01, 0) - at(u, 0), at(u + .01, 1) - at(u, 1)); y = 21 * q(u / .2) * q((1 - u) / .2) + sin(u * 40) * .25 * q(u / .1) * q((1 - u) / .1); oc.g.position.set(x, .14 + y, z); oc.g.rotation.y = u < .94 ? a0 + (h - a0) * q(u / .15) : h + (-.6 - h) * q((u - .94) / .06); P.x = x; P.z = z; C.pal.x = x; C.pal.z = z; C.shot({ x, z, y: y + 3.4, yaw: .35, dist: 19, pitch: .24 }); });
      await talk; [oc.x, oc.z] = E; on = false; C.W.ticks.delete(sit); up.forEach((d, i) => { const w = d.g.position; quiet(m.tween(1500, u => { w.y = 6 + u * 14; w.x += (i - 2) * .05; }).then(() => { d.g.visible = false; })); }); C.tp(cx + 7, cz + 4); m.shot(null); G.sfx('pop'); await m.nap(300);
    }

    // ===== 6. BÔNG HOA CUỐI: đọc chữ (mức 3: đổi một chỗ rồi đọc), đi tới vật đúng
    if (lv > 1) {
      away(cx + 20, cz + 1.6);
      const last = lv === 3 ? pick(SWAP) : (w => [w, w, ...NEAR_P[w]])(pick(Object.keys(NEAR_P).filter(k => !used.includes(k)))), [from, W] = last, opts = lv === 3 ? [W, from, last[2]] : [W, last[2], last[3]], a = PIC[from], b = PIC[W], f = flower(cx, cz - 8.6, 3.1, '#ffb52e', 1.15); C.freeze(true); vuon(false); quiet(f.bloom(from));
      const dc = a[0] !== b[0], big = m.label(`<div class="CT-c"><span style="display:flex;align-items:center;gap:12px;font-size:70px">${lv === 2 ? wordW(W, 84) : `${dc ? word(a[0], '', '', 70) : tone(a[2], 74)}<span style="font-size:50px">➜</span>${dc ? word(b[0], '', '', 70) : tone(b[2], 74)}`}</span></div>`, { x: cx + 5, y: 4.4, z: cz - 8.6 }, { far: 300, ref: 24, max: 1.1 });
      await m.choose({ key: (lv === 3 ? 'doi-' + slugW(from) + '-' : 'doc-') + slugW(W), label: lv === 3 ? `Đổi ${from} thành ${W}` : 'Đọc: ' + W, gap: 6.8, shot: { x: cx, z: cz - 2.4, y: 2.6, dist: 20.5, pitch: .4 }, options: opts.map(w => ({ ok: w === W, w, build: p => p.at(0, 0, -2.6, 0, ART[w], 1.1) })),
        ask: lv === 3 ? T.swap : T.last, explain: o => (lv === 3 && o.w === from ? [O.picWrong(o.w), T.old, ...spellW(W)] : [O.picWrong(o.w), ...spellW(W)]), brief: () => [...spellW(W), O.pic(W)],
        after: async () => { big.remove(); if (lv === 3) quiet(f.bloom(W)); await m.say(lv === 3 ? [...spellW(W), O.pic(W)] : [W, O.pic(W)]); } }); thing(W, cx - 3, cz - 7.2);
    }

    // ===== cả vườn nở rực, nụ trên vỏ Ốc cũng nở
    C.freeze(true); vuon(true); C.pal.spot = { x: cx - 5.6, z: cz + 3 }; quiet(m.walk(cx - 2.6, cz + 2.4)); m.shot({ x: cx, z: cz - 3.4, y: 3, yaw: 0, dist: 22, pitch: .3 }); oc.g.visible = true; oc.y0 = .14; await oc.move(cx + 3.6, 0, cz - 1.6, 1200); oc.g.rotation.y = -.35;
    const say = quiet(m.say(T.oc2, 'oc')); const b = m.prop(head('#ff7aa2'), 0, 0, 0, { shadow: false }); oc.bud.g.visible = false; oc.g.add(b.g); b.g.position.set(0, 3.7, -.5); quiet(m.tween(800, u => b.g.scale.setScalar(.1 + u * .85)));
    G.sfx('win'); const spots = [[-12, -3.2], [-3.2, -9.2], [3.2, -9.2], [12, -3.6], [-11.6, 1.4], [11.6, 1.4], [-7.6, -5.6], [7.6, -5.6]]; for (let i = 0; i < spots.length; i++) { const f = flower(cx + spots[i][0], cz + spots[i][1], 1.6 + (i % 3) * .5, COL[i % 6], .9); quiet(f.bloom()); await m.nap(160); }
    garden.forEach(q => { if (q.r) q.r.hop = .5; }); oc.joy = 1; quiet(m.play('cheer', 1500)); await say; await m.nap(900);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), O.intro, O.end, ...Object.values(CN), ...VW, ...TONES, ...Object.values(FEAT)], all = new Set(SYLS.map(s => syl(...s)));
    for (const [c, v] of [...TONED, ...Object.values(PIC)]) for (const t of ['', ...TONES]) all.add(syl(c, v, t));
    for (const s of all) o.push(s, O.is(s), O.need(s)); for (const w of Object.keys(PIC)) o.push(O.pic(w), O.picWrong(w)); return uniq(o);
  };
  C.mission({ id: 'c_rhyme', thay: 'ch_rhyme', kid: 'bum', area: 'tv', skill: 'tv.van', title: 'Vườn Vần và Ốc Lém', icon: '🌻', giver: 'npark', levels: 3, total: [5, 6, 6], quai, story, end: O.end, steps, lines });
})();

