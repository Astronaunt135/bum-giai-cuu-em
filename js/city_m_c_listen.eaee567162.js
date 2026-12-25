// Nhiệm vụ của Bum, thay bài "Đảo Nghe Hết Câu": bạn Sò Nhút Nhát ở bến cảng, vỏ mở dần theo từng đoạn câu, tới hết câu mới mở hẳn.
// Điều quan trọng luôn nằm ở CUỐI câu. Bạn cua hấp tấp nghe mỗi đoạn đầu nên lúc nào cũng lấy nhầm.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1), pick = l => l[Math.floor(Math.random() * l.length)], any = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- lời dùng chung
  const L = {
    shy: 'Suỵt! Bạn ấy còn ngại lắm.', crab: 'Bạn chưa nói xong. Mình nghe hết đã nhé.', boat: 'Sò hỏi mấy, con đưa đúng bấy nhiêu lên thuyền nhé.', face: 'Sò hỏi thứ nào, con gắn thứ đó cho bạn cát nhé.',
    slow: 'Mình nghe lại thật chậm nhé.', rule: 'Con nhớ nhé: nghe hết câu, đếm thầm một, hai, ba, rồi mới chạm.', again: 'Mình nghe lại nhanh nhé.', last: 'Con nghe đoạn cuối này nhé.', wait: 'Con chờ giỏi lắm, được một ngôi sao kiên nhẫn!',
    thanks: 'Cám ơn con! Đúng thứ mình đang đợi.', back: 'Mình lái xe tới bến cảng nào!', oops: 'À, mình nhầm!', brave: 'Con chờ mình nói hết, nên mình hết ngại rồi!', pearl: 'Oa, trong vỏ có viên ngọc sáng!', end: 'Con nghe hết câu giỏi quá!', key: 'Con được chìa khoá của Đảo Nghe Hết Câu rồi!',
  };
  const S = { fruit: (n, k) => `Con lấy ${N[n]} quả ${k}.`, ball: n => `Con lấy ${N[n]} viên.`, chose: t => `Con chọn ${t}.`, paint: k => `Con sơn chỗ đó màu ${k}.` };

  // ---------- kho câu. seg: từng đoạn; full: cả câu đã thu liền một hơi; ex: [giảng, đáp án]
  const RO = 'Trong rổ có ba quả táo và hai quả cam,', CAY = ['Trên cây có bốn con chim,', 'dưới đất có một con chó,'], DOM = 'Khủng long Đốm thích ăn lá cây,', MEO = 'Bạn mèo thích ăn cá.';
  // lấy đúng thứ, đúng số. have: số món bày ra; ok: loại; n: số
  const LAY = h => {
    const BI = `${h} có năm viên bi đỏ và ba viên bi xanh,`;
    return {
      cam: { seg: [RO, 'hỏi có mấy quả cam?'], full: RO + ' hỏi có mấy quả cam?', ok: 'cam', n: 2, have: { cam: 4, tao: 5 }, label: 'Nghe: mấy quả cam', ex: ['Câu hỏi hỏi con về quả cam, không phải quả táo.', 'Có hai quả cam.'] },
      tao: { seg: [RO, 'hỏi có mấy quả táo?'], ok: 'tao', n: 3, have: { cam: 4, tao: 5 }, label: 'Nghe: mấy quả táo', ex: ['Câu hỏi hỏi con về quả táo, không phải quả cam.', 'Có ba quả táo.'] },
      xanh: { seg: [BI, `hỏi ${h} có mấy viên bi xanh?`], full: `${BI} hỏi ${h} có mấy viên bi xanh?`, ok: 'xanh', n: 3, have: { do: 6, xanh: 5 }, label: 'Nghe: mấy viên bi xanh', ex: ['Câu hỏi hỏi con về bi xanh, không phải bi đỏ.', `${h} có ba viên bi xanh.`] },
      do: { seg: [BI, `hỏi ${h} có mấy viên bi đỏ?`], ok: 'do', n: 5, have: { do: 6, xanh: 5 }, label: 'Nghe: mấy viên bi đỏ', ex: ['Câu hỏi hỏi con về bi đỏ, không phải bi xanh.', `${h} có năm viên bi đỏ.`] },
      mat: { seg: ['Con có hai tai,', 'một cái mũi,', 'hỏi con có mấy mắt?'], full: 'Con có hai tai, một cái mũi, hỏi con có mấy mắt?', ok: 'mat', n: 2, have: { mat: 4, mui: 2, tai: 3 }, cat: 1, label: 'Nghe: con có mấy mắt', ex: ['Câu hỏi hỏi con có mấy mắt, không phải tai hay mũi.', 'Con có hai mắt.'] },
      cho: { seg: [...CAY, 'hỏi dưới đất có mấy con chó?'], full: CAY.join(' ') + ' hỏi dưới đất có mấy con chó?', ok: 'cho', n: 1, have: { chim: 4, cho: 1 }, cay: 1, label: 'Nghe: mấy con chó', ex: ['Câu hỏi hỏi con về con chó, không phải con chim.', 'Dưới đất có một con chó.'] },
      chim: { seg: [...CAY, 'hỏi trên cây có mấy con chim?'], ok: 'chim', n: 4, have: { chim: 4, cho: 1 }, cay: 1, label: 'Nghe: mấy con chim', ex: ['Câu hỏi hỏi con về con chim, không phải con chó.', 'Trên cây có bốn con chim.'] },
    };
  };
  const LAYLV = { 1: ['cam', 'tao', 'xanh', 'do'], 2: ['mat', 'cho', 'chim'] };
  // tìm đúng một món rồi mang tới cho bạn
  const MANG = {
    meo: { seg: [DOM, 'còn bạn mèo thì thích ăn gì?'], full: DOM + ' còn bạn mèo thì thích ăn gì?', ok: 'ca', bad: ['la', 'chuoi', 'carot'], who: 'meo', label: 'Nghe: mèo thích ăn gì', ex: ['Câu hỏi hỏi con về bạn mèo, không phải khủng long.', 'Bạn mèo thích ăn cá.'] },
    khi: { seg: [DOM, 'còn bạn khỉ thì thích ăn gì?'], ok: 'chuoi', bad: ['la', 'ca', 'carot'], who: 'khi', label: 'Nghe: khỉ thích ăn gì', ex: ['Câu hỏi hỏi con về bạn khỉ, không phải khủng long.', 'Bạn khỉ thích ăn chuối.'] },
    tho: { seg: [MEO, 'còn bạn thỏ thì thích ăn gì?'], ok: 'carot', bad: ['ca', 'xuong', 'bong'], who: 'tho', label: 'Nghe: thỏ thích ăn gì', ex: ['Câu hỏi hỏi con về bạn thỏ, không phải bạn mèo.', 'Bạn thỏ thích ăn cà rốt.'] },
    khi3: { seg: [DOM, MEO, 'còn bạn khỉ thì thích ăn gì?'], ok: 'chuoi', bad: ['la', 'ca', 'xuong', 'bong'], who: 'khi', label: 'Nghe câu dài: khỉ thích ăn gì', ex: ['Câu hỏi hỏi con về bạn khỉ, không phải khủng long.', 'Bạn khỉ thích ăn chuối.'] },
    ngu: { seg: ['Trời mưa thì con mang ô,', 'trời nắng thì con đội mũ,', 'còn đi ngủ thì con ôm gì?'], full: 'Trời mưa thì con mang ô, trời nắng thì con đội mũ, còn đi ngủ thì con ôm gì?', ok: 'gau', bad: ['o', 'mu', 'bong', 'xuong'], who: 'ngu', label: 'Nghe: đi ngủ ôm gì', ex: ['Câu hỏi hỏi con lúc đi ngủ.', 'Đi ngủ thì con ôm gấu bông.'] },
  };
  const MANGLV = { 1: ['meo', 'khi', 'tho'], 2: ['ngu', 'khi3'] }, TEN = { ca: 'con cá' };
  // sơn tượng: gà, ếch sơn rồi, còn một bạn chưa sơn
  const HUE = { vàng: '#ffd23f', 'xanh lá': '#5cc94a', hồng: '#ff9ec4', tím: '#a06be8', đỏ: '#f2503f', cam: '#ff9440' };
  const SON = { lon: { end: 'còn bạn lợn màu gì?', k: 'hồng', kind: 'pig', label: 'Nghe: bạn lợn màu gì', ex: ['Câu hỏi hỏi con về màu của bạn lợn.', 'Bạn lợn màu hồng.'] }, voi: { end: 'còn bạn voi thì con sơn màu tím nhé.', k: 'tím', kind: 'elephant', label: 'Nghe: sơn bạn voi màu tím' }, tho: { end: 'còn bạn thỏ thì con sơn màu đỏ nhé.', k: 'đỏ', kind: 'rabbit', label: 'Nghe: sơn bạn thỏ màu đỏ' }, cao: { end: 'còn bạn cáo thì con sơn màu cam nhé.', k: 'cam', kind: 'fox', label: 'Nghe: sơn bạn cáo màu cam' } };
  // cất đúng món vào đúng hộp màu
  const DO = { xe: 'chiếc xe', vit: 'con vịt', mu: 'cái mũ', gau: 'gấu bông', bong: 'quả bóng' }, HOP = { vàng: '#ffd23f', đỏ: '#f2503f' }, dung = k => `Đừng cất ${DO[k]} vào hộp.`, cat = (k, c) => `Cất ${DO[k]} vào hộp ${c}.`;
  // giao đồ sang khu khác
  const NOI = { beach: ['Bãi Biển', '🏖️', 'nbeach'], bakery: ['Tiệm Bánh', '🥐', 'nbakery'], farm: ['Nông Trại', '🌽', 'nfarm'] }, KHU = Object.keys(NOI), g1 = k => `Cái mũ gửi tới ${NOI[k][0]},`, g2 = k => `quả bóng gửi tới ${NOI[k][0]},`, g3 = k => `hộp quà gửi tới ${NOI[k][0]} nhé.`;
  // chồng gối làm giường
  const GOI = { hong: ['gối hồng', '#ff9ec4'], phao: ['phao cam', '#ff9440'], rom: ['rơm vàng', '#ffd23f'], dem: ['đệm xanh', '#5fb8f3'] }, NGU = 'Hải Cẩu con buồn ngủ quá,', chong = (a, b) => `Con đặt ${GOI[a][0]} trước, rồi ${GOI[b][0]} lên trên.`;
  // nếu, nếu không
  const HINH = { tron: 'hình tròn', vuong: 'hình vuông', tam: 'hình tam giác' }, MAU = { đỏ: '#f2503f', vàng: '#ffd23f', 'xanh dương': '#3f8fe8' }, ALL = Object.keys(HINH).flatMap(s => Object.keys(MAU).map(k => [s, k]));
  const LUAT = [...Object.keys(HINH).map(s => ({ s })), ...Object.keys(MAU).map(k => ({ k }))], hop = (r, [s, k]) => (r.s ? r.s === s : r.k === k), ten = r => (r.s ? HINH[r.s] : 'màu ' + r.k);
  const NEU = { yes: r => `Nếu là ${ten(r)}, cho vào hộp tím.`, no: 'Nếu không, cho vào hộp trắng.', this: ([s, k]) => `Đây là ${HINH[s]} màu ${k}.`, why: (r, v) => `Món này ${hop(r, v) ? 'đúng là' : 'không phải'} ${ten(r)}.` };
  // trời đêm: cùng một đoạn cuối, đoạn đầu dài dần
  const DEM = 'còn ban đêm thì trên trời có gì?', TROI = { 1: { seg: ['Ban ngày có ông mặt trời,', DEM], full: 'Ban ngày có ông mặt trời, ' + DEM }, 2: { seg: ['Trời mưa thì con mang ô,', 'trời nắng thì con đội mũ,', DEM] }, 3: { seg: ['Trời mưa thì con mang ô,', 'trời nắng thì con đội mũ,', 'Ban ngày có ông mặt trời,', DEM] } }, DEMEX = ['Câu hỏi hỏi con về ban đêm, không phải ban ngày.', 'Ban đêm trên trời có ông trăng.'];

  // ---------- hình vẽ: đồ vật (vẽ quanh gốc, đáy ở y = 0)
  const xoay = (p, c) => { for (let i = 0; i < 9; i++) { const a = -1.1 + i * .28, b = .5 + i * .32; p.ball(Math.sin(b) * Math.cos(a) * .47, .52 + Math.sin(a) * .47, Math.cos(b) * Math.cos(a) * .47, .055 + .06 * Math.sin(i / 8 * PI), c, { seg: 6, flat: 1 }); } };      // vân xoắn của bi ve
  const V = {
    cam: p => { p.ball(0, .58, 0, .56, '#ff9a2e', { seg: 11 }); p.ball(.16, 1.14, 0, .2, '#5cc54a', { sy: .3, seg: 7 }); p.ball(0, 1.12, 0, .08, '#4aa84e', { seg: 5 }); },
    tao: p => { p.ball(0, .6, 0, .56, '#ff4038', { seg: 11, sy: .92 }); p.cyl(0, 1.05, 0, .05, .3, '#6b4a35', { seg: 5 }); p.ball(.2, 1.28, 0, .19, '#5cc54a', { sy: .4, seg: 7 }); },
    do: p => { p.ball(0, .52, 0, .5, '#f2503f', { seg: 14 }); p.ball(-.16, .74, .34, .13, '#ffd0c8', { seg: 7, flat: 1 }); xoay(p, '#ffc93d'); },
    xanh: p => { p.ball(0, .52, 0, .5, '#3f8fe8', { seg: 14 }); p.ball(-.16, .74, .34, .13, '#d3ecff', { seg: 7, flat: 1 }); xoay(p, '#8ff0e0'); },
    mat: p => { p.ball(0, .5, 0, .48, '#ffffff', { seg: 12, sz: .6, flat: 1 }); p.ball(0, .47, .24, .25, INK, { seg: 10, sz: .4 }); p.ball(.09, .57, .33, .08, '#ffffff', { seg: 6, flat: 1 }); },
    mui: p => { p.cone(0, .5, -.2, .26, .95, '#ff9440', { seg: 9, rx: PI / 2 }); p.ball(0, .5, -.16, .27, '#ff9440', { seg: 8 }); },
    tai: p => { p.ball(0, .64, 0, .42, '#eab473', { seg: 11, sz: .4, sy: 1.5 }); p.ball(.03, .7, .1, .28, '#ff9fb2', { seg: 9, sz: .35, sy: 1.5 }); p.ball(.08, .62, .17, .12, '#c2566e', { seg: 7, sz: .4, sy: 1.7 }); },
    chim: p => { p.ball(0, .42, 0, .38, '#4aa8f0', { seg: 10, sz: 1.2 }); p.ball(0, .36, .18, .28, '#fff3df', { seg: 8 }); p.ball(0, .85, .18, .3, '#4aa8f0', { seg: 10 }); p.cone(0, .83, .42, .1, .26, '#ffb52e', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .13, .92, .42, .06, INK, { seg: 6 }); p.ball(s * .36, .45, -.05, .2, '#2f7fd0', { seg: 7, sz: 1.5, sx: .4 }); } p.box(0, .4, -.62, .26, .08, .45, '#2f7fd0'); },
    cho: p => { p.ball(0, .75, -.15, .52, '#c98a4b', { seg: 11, sz: 1.35 }); for (const s of [-1, 1]) for (const z of [-.6, .3]) p.cyl(s * .28, 0, z, .14, .5, '#c98a4b', { seg: 7 }); p.ball(0, 1.45, .55, .48, '#d9a066', { seg: 12 }); p.ball(0, 1.32, .95, .23, '#fff3df', { seg: 8 }); p.ball(0, 1.42, 1.15, .1, INK, { seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .18, 1.58, .97, .075, INK, { seg: 7 }); p.ball(s * .46, 1.4, .5, .16, '#7a4a28', { seg: 8, sy: 2 }); } p.ball(0, 1.15, -.85, .1, '#c98a4b', { seg: 6, sy: 3.4, rx: -.5 }); p.ring(0, 1.08, .42, .34, .06, '#f2503f', { rx: PI / 2 - .4, seg: 12 }); },
    ca: p => { p.ball(0, .6, 0, .66, '#5fb8f3', { seg: 12, sy: .62, sz: .4 }); p.cone(-1.05, .6, 0, .42, .55, '#2f7fd0', { seg: 4, rz: -PI / 2, sz: .3 }); p.ball(.36, .7, .22, .1, '#ffffff', { seg: 7, flat: 1 }); p.ball(.38, .7, .3, .055, INK, { seg: 6 }); p.ball(-.02, 1, 0, .24, '#2f7fd0', { seg: 7, sz: .3 }); p.box(.1, .42, .27, .06, .36, .03, '#d3ecff', { flat: 1 }); },
    la: p => { for (const [x, a] of [[-.42, .5], [0, 0], [.42, -.5]]) { p.ball(x, .8, 0, .3, a ? '#5cc54a' : '#7ed957', { seg: 9, sy: 2.1, sz: .3, rz: a }); p.box(x * .9, .3, .1, .05, .95, .04, '#3f8f3a', { rz: a }); } p.cyl(0, 0, 0, .08, .4, '#3f8f3a', { seg: 5 }); },
    chuoi: p => { for (let i = 0; i < 7; i++) { const a = PI * (1.12 + i * .127), e = i === 0 || i === 6; p.ball(Math.cos(a) * .72, 1.02 + Math.sin(a) * .72, 0, e ? .13 : .25 - Math.abs(i - 3) * .022, e ? '#8a5a34' : '#ffd92e', { seg: 8 }); } },
    carot: p => { p.cone(0, 1.05, 0, .34, 1.05, '#ff8a2e', { seg: 10, rx: PI }); p.ball(0, 1.05, 0, .34, '#ff8a2e', { seg: 10, sy: .5 }); for (let i = 0; i < 3; i++) p.ball((i - 1) * .2, 1.48, 0, .13, '#5cc54a', { seg: 6, sy: 2.6, rz: -(i - 1) * .4 }); },
    xuong: p => { p.cyl(-.55, .5, 0, .16, 1.1, '#fffaf0', { seg: 8, rz: -PI / 2 }); for (const s of [-1, 1]) for (const e of [-1, 1]) p.ball(s * .62, .5 + e * .17, 0, .24, '#fffaf0', { seg: 8 }); },
    bong: p => { p.ball(0, .55, 0, .54, '#ffffff', { seg: 14 }); p.ring(0, .55, 0, .52, .1, '#3f8fe8', { rx: PI / 2, seg: 16 }); p.ring(0, .55, 0, .52, .1, '#f2503f', { seg: 16, ry: .6 }); },
    gau: p => { p.ball(0, .55, 0, .44, '#b87a48', { seg: 11 }); p.ball(0, .52, .26, .27, '#f0cfa0', { seg: 9 }); p.ball(0, 1.22, 0, .4, '#b87a48', { seg: 12 }); p.ball(0, 1.12, .32, .17, '#f0cfa0', { seg: 8 }); p.ball(0, 1.18, .48, .06, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .33, 1.54, 0, .16, '#b87a48', { seg: 8 }); p.ball(s * .14, 1.32, .36, .055, INK, { seg: 6 }); p.ball(s * .46, .75, .1, .17, '#b87a48', { seg: 8, sy: 1.4 }); p.ball(s * .28, .17, .22, .2, '#b87a48', { seg: 8 }); } p.ring(0, .9, .02, .27, .06, '#f2503f', { rx: PI / 2, seg: 12 }); },
    o: p => { p.cyl(0, .1, 0, .05, 1.35, '#8a5a34', { seg: 6 }); p.cyl(0, 1.15, 0, .95, .55, '#a06be8', { seg: 8, r2: .1 }); p.cyl(0, 1.13, 0, .97, .07, '#ffd23f', { seg: 8 }); p.ball(0, 1.74, 0, .08, '#ffd23f', { seg: 6 }); p.ring(.12, .12, 0, .12, .045, '#8a5a34', { seg: 8 }); },
    mu: p => { p.cyl(0, .15, 0, .85, .08, '#f0cf7a', { seg: 18 }); p.ball(0, .2, 0, .48, '#f0cf7a', { seg: 12, sy: 1.05 }); p.cyl(0, .22, 0, .5, .16, '#f2503f', { seg: 14 }); },
    xe: p => { p.soft(0, .22, 0, 1.6, .5, .8, '#3f8fe8', { b: .14 }); p.soft(-.08, .65, 0, .85, .45, .7, '#8fd9ff', { b: .12 }); for (const x of [-.5, .5]) for (const s of [-1, 1]) { p.cyl(x, .24, s * .4 - .06, .24, .12, INK, { rx: PI / 2, seg: 10 }); p.cyl(x, .24, s * .47 - .03, .1, .06, '#ffffff', { rx: PI / 2, seg: 8 }); } },
    vit: p => { p.ball(0, .45, 0, .48, '#ffd84d', { seg: 11, sy: .8, sx: 1.2 }); p.ball(.3, 1.02, 0, .34, '#ffd84d', { seg: 11 }); p.ball(.66, .96, 0, .17, '#ff9440', { seg: 8, sy: .45 }); p.ball(.42, 1.12, .28, .06, INK, { seg: 6 }); p.ball(-.08, .5, .38, .24, '#ffc22e', { seg: 8, sz: .5 }); p.cone(-.5, .55, 0, .17, .4, '#ffd84d', { seg: 6, rz: .9 }); },
  };
  const FAT = f => p => p.at(0, 0, 0, 0, f, 1.25);
  const khoi = ([s, k]) => p => { const c = MAU[k]; if (s === 'tron') { p.cyl(0, .8, -.2, .78, .4, c, { rx: PI / 2, seg: 24 }); p.cyl(0, .8, .19, .56, .05, '#ffffff', { rx: PI / 2, seg: 20, flat: 1 }); p.cyl(0, .8, .22, .46, .05, c, { rx: PI / 2, seg: 20, flat: 1 }); } else if (s === 'vuong') { p.box(0, .06, 0, 1.45, 1.45, .4, c); p.box(0, .27, .2, 1.03, 1.03, .05, '#ffffff', { flat: 1 }); p.box(0, .37, .23, .83, .83, .05, c, { flat: 1 }); } else { p.raw(kho('tam', T => { const g = new T.ExtrudeGeometry(new T.Shape([[-.95, 0], [.95, 0], [0, 1.62]].map(a => new T.Vector2(...a))), { depth: .4, bevelEnabled: false }); return g.translate(0, 0, -.2); }), 0, .05, 0, 1, 1, 1, c); p.raw(kho('tam2', T => new T.ShapeGeometry(new T.Shape([[-.55, .24], [.55, .24], [0, 1.18]].map(a => new T.Vector2(...a))))), 0, .05, .21, 1, 1, 1, '#ffffff', { flat: 1 }); } };
  const geo = {}, kho = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const rock = p => { p.cyl(0, 0, 0, 2.3, .95, '#a9b3c4', { seg: 9, r2: 1.95 }); p.ball(-1.9, .25, .9, .6, '#94a0b4', { seg: 7 }); p.ball(1.95, .2, .8, .5, '#b9c2d0', { seg: 7 }); for (let i = 0; i < 5; i++) p.ball(-1.6 + i * .8, .06, 2 + (i % 2) * .15, .22, '#5cc9a0', { seg: 6, sy: .8 }); };
  const boat = p => { p.ball(0, .03, 0, 3.3, '#46bdea', { sy: .008, sz: .55, seg: 24, flat: 1 }); p.soft(0, .05, 0, 4.4, .95, 1.9, '#f0584c', { b: .3 }); for (const s of [-1, 1]) p.cone(s * 2, .55, 0, .74, 1.1, '#f0584c', { seg: 12, rz: -s * PI / 2 }); p.box(0, .9, 0, 4.7, .16, 2.05, '#fff8ea'); for (const s of [-1, 1]) { p.ball(s * .4, .5, .95, .2, '#ffffff', { seg: 9, sz: .5, flat: 1 }); p.ball(s * .4, .5, 1.04, .1, INK, { seg: 7, sz: .5 }); } };
  const bigTree = p => { p.cyl(0, 0, -.6, .5, 3.5, '#8a5a34', { seg: 9, r2: .32 }); p.cyl(-4.9, 1.95, 0, .17, 9.6, '#8a5a34', { seg: 8, rz: -PI / 2 }); for (const [x, y, r] of [[-3.6, 3.9, 1.1], [-2.1, 4.3, 1.4], [-.3, 4.6, 1.6], [1.3, 4.3, 1.3], [2.5, 3.9, .95]]) p.ball(x, y, -1.1, r, x % 1 > -.5 ? '#5bbf50' : '#6cc95a', { seg: 11, sy: .7 }); };
  const sand = p => { p.ball(0, .1, 0, 1.9, '#e9c98f', { seg: 14, sy: .3 }); p.ball(0, 1.75, 0, 1.5, '#f3d79e', { seg: 18, sy: .98, sz: .8 }); for (const s of [-1, 1]) { p.ball(s * 1.5, 1.8, 0, .42, '#e6bf7e', { seg: 9, sz: .5 }); p.ball(s * .85, 1.3, .95, .2, '#ff9fb2', { seg: 7, sz: .3 }); } p.ball(0, 1.62, 1.2, .24, '#ff9440', { seg: 8 }); for (let i = 0; i < 7; i++) { const a = PI * (1.2 + i * .1); p.ball(Math.cos(a) * .55, 1.42 + Math.sin(a) * .4, 1.13, .08, '#a8434f', { seg: 5 }); } p.cyl(0, 3, 0, .85, .55, '#5fb8f3', { seg: 14, r2: .7 }); p.ring(0, 3.55, 0, .7, .06, '#fff8ea', { rx: PI / 2, seg: 14 }); };
  const pot = c => p => { p.cyl(0, .12, 0, .62, .85, '#c9d2de', { seg: 14, r2: .74 }); p.cyl(0, .9, 0, .68, .1, c, { seg: 14, flat: 1 }); p.ball(.62, .6, .3, .16, c, { seg: 6, sy: 2.1 }); p.ball(-.3, .75, .66, .14, c, { seg: 6, sy: 2.4, sz: .5 }); p.ring(0, 1, 0, .72, .05, '#8c98a8', { seg: 14 }); p.cyl(.3, .85, 0, .06, .9, '#c98a4b', { seg: 6, rz: -.4 }); };
  const openBox = c => p => { for (const s of [-1, 1]) { p.box(s * 1.05, .15, -.1, .14, 1, 1.7, c); p.box(0, .15, -.1 + s * .82, 2.2, s < 0 ? 1 : .85, .14, c); } p.box(0, .14, -.1, 2.1, .06, 1.6, '#6b5a4a', { flat: 1 }); p.box(0, 1.1, -.95, 2.3, .14, 1.1, c, { rx: -.9 }); p.box(0, .35, .8, .5, .4, .06, '#fff8ea', { flat: 1 }); };
  const gift = p => { p.box(0, 0, 0, 1.3, 1.05, 1.3, '#ff7fa8'); p.box(0, 1, 0, 1.42, .2, 1.42, '#ff9fc4'); p.box(0, 0, 0, .28, 1.22, 1.45, '#ffd23f', { flat: 1 }); p.box(0, 0, 0, 1.45, 1.22, .28, '#ffd23f', { flat: 1 }); for (const s of [-1, 1]) p.ball(s * .28, 1.38, 0, .25, '#ffd23f', { seg: 8, sy: .65, sz: .6 }); };
  const soft = k => p => { const c = GOI[k][1]; if (k === 'hong') { p.soft(0, 0, 0, 2.4, .62, 1.6, c, { b: .3 }); for (const s of [-1, 1]) p.ball(s * 1.15, .3, .7, .14, '#ffffff', { seg: 6 }); } else if (k === 'phao') { p.ring(0, .3, 0, .85, .32, c, { rx: PI / 2, seg: 18 }); for (let i = 0; i < 4; i++) p.ball(Math.cos(i * PI / 2 + .8) * .85, .32, Math.sin(i * PI / 2 + .8) * .85, .35, '#ffffff', { seg: 8, flat: 1 }); } else if (k === 'rom') { p.soft(0, 0, 0, 2.4, .7, 1.6, c, { b: .14 }); for (const x of [-.7, .7]) p.box(x, -.01, 0, .14, .74, 1.66, '#c96a2e'); for (let i = 0; i < 9; i++) p.box(-1.1 + i * .27, .2 + (i % 3) * .14, .8, .06, .3, .1, '#e0a02a', { rz: (i % 5 - 2) * .4 }); } else { p.soft(0, 0, 0, 2.7, .42, 1.8, c, { b: .18 }); for (const x of [-.8, 0, .8]) p.box(x, .4, 0, .12, .05, 1.7, '#ffffff', { flat: 1 }); } };
  const seal = p => { p.ball(0, .5, 0, .55, '#c3cbe0', { seg: 12, sx: 1, sz: .95, sy: .9 }); p.ball(-.75, .38, 0, .42, '#c3cbe0', { seg: 10 }); p.ball(-1.2, .3, 0, .2, '#a9b3cc', { seg: 7, sz: 2 }); p.ball(.55, .72, .12, .45, '#d6dcec', { seg: 12 }); p.ball(.72, .6, .48, .15, '#ffffff', { seg: 7 }); p.ball(.75, .68, .6, .06, INK, { seg: 6 }); for (const x of [.42, .86]) p.box(x, .82, .5, .17, .04, .05, INK); p.ball(.1, .2, .5, .16, '#a9b3cc', { seg: 7, sz: 1.8 }); };
  const TR = { trang: p => { p.ball(0, 1.7, 0, .95, '#ffe98a', { seg: 18, flat: 1 }); for (const [x, y, r] of [[-.35, 2, .18], [.35, 1.5, .23], [-.2, 1.25, .13]]) p.ball(x, y, .86, r, '#f0cf5a', { seg: 8, sz: .3, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .27, 1.82, .92, .07, INK, { seg: 6 }); }, troi: p => { p.ball(0, 1.7, 0, .8, '#ffb52e', { seg: 16, flat: 1 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.cos(a) * .85, 1.7 + Math.sin(a) * .85, 0, .2, .5, '#ff8a2e', { seg: 6, rz: a - PI / 2, flat: 1 }); } for (const s of [-1, 1]) p.ball(s * .25, 1.8, .76, .08, INK, { seg: 6 }); p.box(0, 1.5, .76, .36, .06, .06, '#a8434f'); }, vong: p => { ['#f2503f', '#ffb52e', '#ffe14d', '#5cc94a', '#3f8fe8'].forEach((c, i) => p.raw(kho('nua' + i, T => new T.TorusGeometry(1.45 - i * .2, .11, 6, 18, PI)), 0, .75, 0, 1, 1, 1, c, { flat: 1 })); for (const s of [-1, 1]) for (const d of [-.25, .2]) p.ball(s * 1.05 + d, .75, .1, .36, '#ffffff', { seg: 8, flat: 1 }); } };
  // bạn cua hấp tấp (cũng là hình quái của nhiệm vụ): mắt to mắt nhỏ, giày thể thao lệch màu, lè lưỡi vì chạy vội
  const veCua = p => {
    p.ball(0, 1.02, 0, .92, '#ff7043', { seg: 10, sy: .62, sz: .7, top: '#ff9466' }); p.ball(0, .86, .5, .3, '#7a2a1a', { seg: 7, sy: .62, sz: .6 }); p.ball(.08, .72, .66, .17, '#ff8fab', { seg: 6, sy: 1.1, sz: .5 }); p.box(-.1, .93, .66, .15, .12, .05, '#ffffff', { flat: 1 });
    for (const s of [-1, 1]) {
      const e = s < 0 ? .36 : .26, y = s < 0 ? 2.04 : 1.86; p.cyl(s * .34, 1.4, .1, .08, y - 1.5, '#ff7043', { seg: 5 }); p.ball(s * .36, y, .14, e, '#ffffff', { seg: 8, flat: 1 }); p.ball(s * .33, y - .03, .14 + e * .78, e * .42, INK, { seg: 5 });
      p.cyl(s * .8, 1, .1, .1, .62, '#ff7043', { seg: 5, rz: -s * .75 }); p.ball(s * 1.3, 1.62, .15, .34, '#f2503f', { seg: 7, sz: .6 }); p.cone(s * 1.46, 1.78, .15, .19, .5, '#f2503f', { seg: 5, rz: -s * .25 }); p.cone(s * 1.12, 1.78, .15, .15, .42, '#f2503f', { seg: 5, rz: s * .3 });
      p.cyl(s * .42, .2, .05, .09, .45, '#e0562f', { seg: 5 }); p.ball(s * .44, .16, .2, .26, s < 0 ? '#3f8fe8' : '#ffd23f', { seg: 6, sy: .62, sz: 1.45 }); p.box(s * .44, 0, .2, .46, .09, .74, '#ffffff');
    }
  };
  // vỏ sò: nửa vòm có gân, bản lề ở phía sau (z = 0), miệng quay về nam
  const shellGeo = (T, k, inside) => { const g = new T.BufferGeometry(), P = [], I = [], nu = 48, nv = 9; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const a = i / nu * 2 * PI, f = Math.max(0, Math.sin(a) * .5 + .5), v = j / nv * PI / 2, r = k * Math.cos(v) * (1 + Math.abs(Math.cos(a * 7)) * .1 * f); P.push(Math.cos(a) * r * 1.12, k * .72 * Math.sin(v) * (1 + Math.abs(Math.cos(a * 7)) * .07 * f), Math.sin(a) * r + 1.7); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(...(inside ? [a, b, b + 1, a, b + 1, a + 1] : [a, b + 1, b, a, a + 1, b + 1])); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const half = (p, c, d) => { p.raw(kho('vo', T => shellGeo(T, 1.7, 0)), 0, 0, 0, 1, d, 1, c, { top: d > 0 ? '#ffb3c9' : c }); p.raw(kho('trong', T => shellGeo(T, 1.62, 1)), 0, 0, 0, 1, d, 1, '#fff0e6', { flat: 1 }); };

  async function steps(m, lv) {
    const B = C.blocks.port, P = C.player, at = (x, z) => [B.x + x, z + B.z], KHO = LAY(m.h), T = window.THREE, giver = m.npc('nport');
    const tick = f => { let l = 0; const k = t => { const dt = Math.min(.05, l ? t - l : .016); l = t; f(t, dt); }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); return () => C.W.ticks.delete(k); };
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ x: B.x, z: B.z + 2.4, yaw: 0, y: 1.9, dist: 14, pitch: .3, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const home = (x, z) => (C.auto && C.auto !== 'walk' ? (C.tp(x, z), m.nap(20)) : m.walk(x, z));
    const put = (f, x, z, o) => m.prop(f, ...((a) => [a[0], (o && o.y) || 0, a[1]])(at(x, z)), o);
    const guest = (look, x, z) => { const r = put(() => { }, x, z), v = C.villager(look); r.anim = 'idle'; r.g.add(v.g); tick(t => v.pose(r.anim, t)); return r; };

    // ---- bạn Sò: so.want 0 (khép, chỉ hé mắt) → 1 (mở hẳn)
    const so = put(rock, 0, -.1, { sr: 2 }), nap = mesh(p => half(p, '#ff86ab', 1)), day = mesh(p => half(p, '#f06f98', -.62)), than = mesh(p => { p.ball(0, 0, 1.75, 1.32, '#ffc9b8', { seg: 16, sy: .26, sz: .85 }); p.ball(0, .05, 2.5, .42, '#ff9fae', { seg: 10, sy: .3 }); }), mat = mesh(p => { for (const s of [-1, 1]) { p.ball(s * .5, .28, 0, .44, '#ffffff', { seg: 14, flat: 1 }); p.ball(s * .47, .27, .3, .23, INK, { seg: 11, sz: .7 }); p.ball(s * .47 + .08, .37, .45, .08, '#ffffff', { seg: 6, flat: 1 }); } }), ma = mesh(p => { for (const s of [-1, 1]) p.ball(s * 1, .02, .1, .24, '#ff6f8f', { seg: 8, sz: .5, sy: .6 }); }), mieng = mesh(p => p.ball(0, 0, 0, .17, '#a8344f', { seg: 9, sz: .5 }));
    { const o = new T.Group(); o.position.set(0, 1.75, -1.6); so.g.add(o); so.o = o; for (const g of [day, than, mat, ma, mieng, nap]) o.add(g); nap.position.y = .05; mat.position.set(0, .1, 2.45); ma.position.set(0, .15, 2.72); mieng.position.set(0, -.02, 3.02); }
    so.want = .04; so.k = 0; so.nen = .04; so.talk = false; so.jump = 0;
    tick((t, dt) => {
      so.k += (so.want - so.k) * Math.min(1, dt * 7); const k = Math.max(0, so.k), w = Math.sin(t * 13);
      nap.rotation.x = -(.27 + k * .92 + (so.talk ? w * .035 : Math.sin(t * 1.6) * .012)); mat.position.y = -.02 + Math.min(1, k * 1.6) * .22; mat.scale.set(.8 + k * .28, (t % 3.7 < .13 ? .12 : 1) * (.8 + k * .28), .8 + k * .28); ma.scale.setScalar(1.25 - k * .4); mieng.scale.set(1, so.talk ? .75 + w * .35 : .45, 1); mieng.visible = k > .12;
      so.o.rotation.z = so.talk ? Math.sin(t * 5) * .02 : 0; so.o.position.y = 1.75 + (so.jump > 0 ? Math.abs(Math.sin(so.jump * 9)) * .45 : 0); so.jump = Math.max(0, so.jump - dt);
    });
    // ---- bạn cua hấp tấp: chỉ có mặt ở cảnh mở đầu và cảnh kết, lúc hỏi thì khung tự đặt (quai)
    const cuaRa = (x, z) => put(p => p.at(0, 0, 0, 0, veCua, .72), x, z);

    // ---- Sò nói một câu. Vỏ mở thêm sau mỗi đoạn, hết câu mới mở hẳn. slow: đọc chậm từng đoạn
    const noi = async (q, slow) => {
      const n = q.seg.length, moDan = i => { so.want = Math.max(so.nen, i / n * .7); };
      so.want = so.nen; await m.nap(250); so.talk = true;
      try {
        if (q.full && !slow) {                                        // câu thu liền một hơi: ước chừng lúc hết từng đoạn theo số chữ
          const all = q.full.length, t0 = C.now; let done = 0, s = 0; const ends = q.seg.map(x => (s += x.length + 1)), k = t => { const c = (t - t0) * 13; while (done < n - 1 && c > ends[done]) moDan(++done); if (c > all * 3) C.W.ticks.delete(k); };
          C.W.ticks.add(k); try { await m.say(q.full, 'so'); } finally { C.W.ticks.delete(k); } if (!done && n > 1) moDan(1);
        } else for (let i = 0; i < n; i++) { await m.say(q.seg[i], 'so'); if (i < n - 1) { moDan(i + 1); await m.nap(slow ? 700 : 120); } }
      } finally { so.talk = false; }
      so.want = 1; G.sfx('pop');
    };
    // ---- giảng: nghe lại chậm từng đoạn, chỉ ra đoạn mấu chốt; lần hai nói đáp án
    // câu dẫn (nghe lại nhanh, nghe đoạn cuối, nhắc luật) chỉ nói một lần cả nhiệm vụ. ex: thay lời giảng khi chỗ bé nhầm không phải do nghe sót
    const roi = new Set(), mot = (...l) => (roi.has(l[0]) ? [] : (roi.add(l[0]), l)), cuoi = q => q.seg.slice(-1);
    const giang = async (q, first, ex = q.ex) => { if (first) await m.say(first); await m.say(L.slow); await noi(q, true); await m.say([...(ex || mot(L.last, ...cuoi(q))), ...mot(L.rule)]); };
    const gon = q => m.say([...mot(L.again), ...(q.ex ? [q.ex[1]] : cuoi(q))]);
    // xong một câu: Sò bớt ngại, thêm một ngôi sao biển trên đá
    let xong = 0, khen = false; const sao = async ok => { const a = -1.15 + xong++ * .46; so.nen = Math.min(.34, so.nen + .06); so.jump = .7; if (ok) { const r = put(p => { for (let i = 0; i < 5; i++) p.cone(0, 0, 0, .15, .42, '#ffd23f', { seg: 5, rz: i * PI * .4, sz: .5, flat: 1 }); p.ball(0, 0, .02, .16, '#ffe98a', { seg: 7, flat: 1 }); }, Math.sin(a) * 2.25, -.1 + Math.cos(a) * 2.25, { y: .45, shadow: false }); r.g.rotation.y = a; G.sfx('star'); if (!khen) { khen = true; await m.say(L.wait, 'so'); } } so.want = so.nen; };

    // ---------- 1. đưa đúng thứ, đúng số lên thuyền
    const thuyen = put(boat, 8.6, -.2, { shadow: false });
    // câu 'dưới đất có mấy con chó': cún của bé tạm trốn đi, kẻo thành hai con
    let giau = false; const cun = v => { const s = C.syss.vatnuoi; if (!s || giau === !v) return; giau = !v; v ? C.on && s.open() : s.close(); }; m.clean(() => cun(true));
    const lay = async (id, lan) => {
      const q = KHO[id], loose = [], bag = [], bo = [], to = q.cat ? 1.45 : 1; keep.splice(0).forEach(r => r.remove()); if (q.cay) cun(false); if (q.cay) bo.push(put(bigTree, -6.1, 3.3, { shadow: false })); if (q.cat) bo.push(put(sand, 7.4, 4.4, { sr: 1.6 })), thuyen.g.visible = false;
      if (!lan || q.cat) await scene(q.cat ? { x: B.x + 3 } : { x: B.x + 2.5 }, () => m.say(q.cat ? L.face : L.boat));
      // chỗ để từng món: trên thuyền, hoặc trên mặt bạn cát
      const cho = (k, i) => (q.cat ? (k === 'mat' ? [7.4 + [-.5, .5, -1.05, 1.05][i], i < 2 ? 1.75 : 2.3, 5.45, .75] : k === 'mui' ? [7.4 + (i - .5) * .7, 1.1, 5.5, .6] : [7.4 + (i - 1) * 1.1, 2.9, 4.6, .75]) : [7 + (i % 5) * .78, 1, i > 4 ? -.65 : .1, k === 'cho' ? .8 : .62]);
      const take = s => { const c = cho(s.kind, q.cat ? bag.filter(x => x.kind === s.kind).length : bag.length); s.off = true; bag.push(s); s.pad.g.scale.setScalar(c[3] / to); s.pad.move(B.x + c[0], c[1], B.z + c[2], 480, 2.4).catch(() => { }); };
      const empty = () => { for (const s of bag.splice(0)) { s.off = false; s.pad.g.scale.setScalar(1); s.to(s.hx, s.hz); s.pad.y0 = s.hy; s.pad.g.position.y = s.hy; s.armed = true; } };
      const fill = (k, n) => { empty(); loose.filter(s => s.kind === k).slice(0, n).forEach(take); }, dem = k => bag.filter(s => s.kind === k).length, kinds = Object.keys(q.have), sai = kinds.find(k => k !== q.ok);
      const got = r => { const k = kinds.filter(k => r[k]), one = k.find(x => x !== q.ok) || k[0]; return !one ? null : /^(cam|tao)$/.test(one) ? S.fruit(r[one], one === 'cam' ? 'cam' : 'táo') : /^(do|xanh)$/.test(one) ? S.ball(r[one]) : one === 'chim' ? S.chose('con chim') : null; };
      const res = await m.make({ key: 'lay-' + id, label: q.label,
        build(api) {
          const cells = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) if (!q.cat || i < 5) cells.push([-7.5 + i * 3 + (Math.random() - .5) * .5, -4.1 + j * 3.1 + (Math.random() - .5) * .4]); const sp = G.shuffle(cells); let i = 0, b = 0;
          for (const k of kinds) for (let j = 0; j < q.have[k]; j++) { const c = k === 'chim' ? [-10.2 + b++ * 2.7, -4.3] : k === 'cho' ? [4.6, -2.2] : sp[i++], s = api.pad(c[0], c[1], '', take, { build: p => p.at(0, 0, 0, 0, V[k], to), pad: false, r: 1.35, y: k === 'chim' ? 2.1 : .8 }); s.kind = k; s.hx = s.x; s.hz = s.z; s.hy = k === 'chim' ? 2.22 : .14; s.pad.g.position.y = s.pad.y0 = s.hy; loose.push(s); }
          api.pad(-10, 4, '↩️', empty, { color: '#ffb98a' });
        },
        check: () => (kinds.every(k => dem(k) === (k === q.ok ? q.n : 0))) || Object.fromEntries(kinds.map(k => [k, dem(k)])), reset: empty, wrong: () => fill(sai, Math.min(q.have[sai], 3)),
        solve: async fast => { if (fast) return fill(q.ok, q.n); empty(); for (const s of loose.filter(f => f.kind === q.ok).slice(0, q.n)) { G.sfx('pop'); take(s); await m.nap(650); } },
        ask: () => noi(q), explain: r => giang(q, got(r), kinds.some(k => k !== q.ok && r[k]) ? q.ex : [q.ex[1]]), brief: () => gon(q) });
      await sao(res); [...loose].forEach(s => s.kill()); bo.forEach(r => r.remove()); thuyen.g.visible = true; if (q.cay) cun(true);
      // hàng đã trả nằm lại trên thuyền
      if (!q.cat) for (let i = 0; i < Math.min(q.n, 3); i++) keep.push(put(p => p.at(0, 0, 0, 0, V[q.ok], q.ok === 'cho' ? .8 : .6), 7 + (keep.length % 5) * .8, keep.length > 4 ? -.75 : .1, { y: 1, shadow: false }));
    }, keep = [];

    // ---------- 2. tìm đúng món rồi mang tới cho bạn đang đợi
    const LOOK = { meo: { kind: 'cat', top: '#5fb8f3' }, khi: { kind: 'monkey', top: '#ffd23f', extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .72, .62, 0, .27, '#a0673c', { seg: 10, sz: .5 }); p.ball(s * .73, .62, .08, .18, '#f0c8a0', { seg: 8, sz: .5 }); p.ball(s * .2, .66, .4, .24, '#f0c8a0', { seg: 10, sz: .72 }); p.ball(s * .2, .64, .575, .085, INK, { seg: 8 }); p.ball(s * .22, .68, .65, .03, '#fff', { seg: 5 }); } p.ball(0, .4, .4, .33, '#f0c8a0', { seg: 10, sy: .75, sz: .8 }); p.box(0, .33, .64, .26, .045, .05, '#a8434f'); for (let i = 0; i < 3; i++) p.cone((i - 1) * .1, 1.08, 0, .09, .3, '#a0673c', { seg: 5, rz: -(i - 1) * .5 }); } }, tho: { kind: 'rabbit', top: '#7ed957' }, ngu: { kind: 'panda', top: '#cdb4ff', bottom: '#cdb4ff', extraHead(p) { p.cone(0, 1.02, -.05, .5, .9, '#8a7be0', { seg: 10, rz: .25 }); p.ball(-.2, 1.9, -.05, .16, '#ffffff', { seg: 7 }); } } };
    const mang = async id => {
      const q = MANG[id], ban = guest(LOOK[q.who], -8.2, .6), khac = q.seg[0] === DOM ? put(p => { p.ball(0, .8, 0, .85, '#7ed957', { seg: 12, sy: .95 }); p.ball(0, .75, .4, .6, '#fff3b0', { seg: 10 }); p.ball(0, 2, .2, .7, '#7ed957', { seg: 14, sy: .85 }); p.ball(0, 1.82, .75, .42, '#7ed957', { seg: 10, sy: .7 }); p.box(0, 1.66, 1.13, .4, .05, .05, '#3f7a35'); for (const s of [-1, 1]) { p.ball(s * .28, 2.24, .75, .12, INK, { seg: 7 }); p.ball(s * .35, .2, .3, .3, '#5cb845', { seg: 8, sy: .7 }); p.ball(s * .75, 1, .35, .18, '#7ed957', { seg: 7 }); p.ball(s * .55, 1.35, .35, .15, '#ff9440', { seg: 6 }); } for (let i = 0; i < 4; i++) p.cone(0, 2.55 - i * .55, -.4 - i * .16, .2, .4, '#ff9440', { seg: 5 }); }, -10.8, .3) : q.who === 'tho' ? guest(LOOK.meo, -10.8, .3) : null;
      const zz = q.who === 'ngu' && m.label('<div class="CT-c item bare">💤</div>', () => ({ x: ban.x + .7, y: 3.6, z: ban.z }), { far: 300, ref: 22, max: .9 });
      const res = await m.collect({ key: 'mang-' + id, label: q.label, items: [q.ok, ...any(q.bad.slice(1), lv === 1 ? 1 : 3), q.bad[0]].map(k => ({ ok: k === q.ok, k, build: FAT(V[k]), y: 1 })), spots: G.shuffle([[-7, 5], [-2.7, 6.4], [2.6, 4.6], [7, 6.2], [-6, 9.4]]).map(a => ({ x: B.x + a[0], z: B.z + a[1] })), ask: () => noi(q), explain: o => giang(q, TEN[o.k] && S.chose(TEN[o.k]), id === 'ngu' || o.k === q.bad[0] ? q.ex : [q.ex[1]]), brief: () => gon(q) });
      m.carry({ build: V[q.ok] }); await m.go({ x: ban.x + .4, z: ban.z + 1.9 }, { r: 2.4, icon: '💛' }); m.carry(null); if (zz) zz.remove();
      const r = put(V[q.ok], -8.2 + 1.5, 1.6); ban.anim = 'cheer'; r.move(r.x, .1, r.z, 700, 1).catch(() => { }); G.sfx('star'); await m.nap(700); await sao(res); await m.nap(1300); [r, ban, khac].forEach(x => x && x.remove());
    };

    // ---------- 3. sơn tượng gỗ
    const son = async id => {
      const d = SON[id], q = { seg: ['Bạn gà màu vàng,', ...(lv > 1 ? ['bạn ếch màu xanh,'] : []), d.end], ex: d.ex }; if (id === 'lon' && lv > 1) q.full = q.seg.join(' ');
      const tuong = (kind, c, x, z, o = {}) => { const r = put(p => { p.cyl(0, 0, 0, .95, .5, '#c98a4b', { seg: 14 }); p.cyl(0, .42, 0, 1, .1, '#e0a45c', { seg: 14 }); }, x, z), v = C.villager({ kind, color: c, top: c, bottom: c, sleeve: c, shoes: c, belly: c, ...o }); v.g.position.y = .5; r.g.add(v.g); v.pose('idle', 0); return r; };
      const xs = [tuong('duck', HUE.vàng, -6.2, 1.6, { extraHead(p) { for (let i = 0; i < 3; i++) p.ball(0, 1.18 - Math.abs(i - 1) * .06, .2 - i * .2, .16, '#f2503f', { seg: 7 }); p.ball(0, .22, .6, .1, '#f2503f', { seg: 6, sy: 1.5 }); } })]; if (lv > 1) xs.push(tuong('frog', HUE['xanh lá'], -9.2, 1.6));
      const TR0 = '#fbf6ea'; let mau = null, t = tuong(d.kind, TR0, 3.6, 2.4), pr = false; const to = c => { if (mau === c && pr) return; pr = true; mau = c; t.remove(); t = tuong(d.kind, c ? HUE[c] : TR0, 3.6, 2.4); if (c) { G.sfx('pop'); t.g.scale.setScalar(1.12); m.nap(180).then(() => t.g.scale.setScalar(1)).catch(() => { }); } };
      const hue = G.shuffle([d.k, ...any(['vàng', 'xanh lá', 'hồng', 'tím', 'đỏ', 'cam'].filter(k => k !== d.k && k !== 'vàng' && (lv < 2 || k !== 'xanh lá')), 1), 'vàng', ...(lv > 1 ? ['xanh lá'] : [])]);
      const res = await m.make({ key: 'son-' + id + (lv > 1 ? '-dai' : ''), label: d.label, build(api) { hue.forEach((k, i) => api.pad((i - (hue.length - 1) / 2) * 4.6, -.9, '', () => to(k), { build: pot(HUE[k]), color: '#fff3df', y: 1 }).k = k); },
        check: () => mau === d.k || { mau }, reset: () => to(null), wrong: () => to('vàng'), solve: async () => { to(d.k); await m.nap(500); }, ask: () => noi(q), explain: r => giang(q, r.mau && (r.mau === 'hồng' || r.mau === 'cam' ? `Con chọn màu ${r.mau}.` : S.paint(r.mau))), brief: () => gon(q) });
      await sao(res); [...xs, t].forEach(r => r.remove());
    };

    // ---------- 4. (mức 2, 3) cất đúng món vào đúng hộp màu
    const cho2 = async () => {
      const ks = any(Object.keys(DO), 4), [a, b, c] = ks, h = pick(Object.keys(HOP)), h2 = h === 'đỏ' ? 'vàng' : 'đỏ', q = lv === 3 ? { seg: [cat(a, h2), L.oops, dung(a), cat(c, h)] } : { seg: [dung(a), dung(b), cat(c, h)] };
      const it = {}; let held = null, inn = null; const ve = s => { s.off = false; s.pad.g.visible = true; s.to(s.hx, s.hz); s.pad.y0 = .14; s.pad.g.position.y = .14; s.armed = true; }, cam = s => { if (held) ve(held); held = s; s.off = true; s.pad.g.visible = false; m.carry({ build: V[s.k] }); };
      const bo = (k, x) => { if (!held) return; if (inn) ve(inn.s); const s = held; held = null; m.carry(null); inn = { s, h: k }; s.pad.g.visible = true; s.pad.g.position.set(x.x, 3, x.z); s.pad.x = x.x; s.pad.z = x.z; s.pad.y0 = 3; s.pad.move(x.x, .35, x.z - .1, 420).catch(() => { }); G.sfx('star'); }, reset = () => { m.carry(null); if (held) ve(held); if (inn) ve(inn.s); held = inn = null; }, hopS = {};
      const res = await m.make({ key: `cat-${c}-${h === 'đỏ' ? 'do' : 'vang'}${lv === 3 ? '-nham' : ''}`, label: `Nghe: ${cat(c, h).slice(0, -1).toLowerCase()}`, build(api) { Object.keys(HOP).forEach((k, i) => { const s = api.pad(i ? 3.6 : -3.6, -4.4, '', () => bo(k, s), { build: openBox(HOP[k]), color: '#fff3df', y: 1, r: 1.75 }); s.h = k; hopS[k] = s; }); G.shuffle(ks).forEach((k, i) => { const s = api.pad(-7.8 + i * 5.2, -.2, '', cam, { build: V[k], pad: false, r: 1.35, y: .8 }); s.k = k; s.hx = s.x; s.hz = s.z; it[k] = s; }); },
        check: () => (inn && inn.s.k === c && inn.h === h) || { k: inn && inn.s.k }, reset, wrong: () => { reset(); cam(it[a]); bo(h2, hopS[h2]); }, solve: async fast => { reset(); cam(it[c]); if (!fast) await m.nap(900); bo(h, hopS[h]); if (!fast) await m.nap(600); }, ask: () => noi(q), explain: () => giang(q), brief: () => gon(q) });
      m.carry(null); await sao(res); Object.values(it).forEach(s => s.kill());
    };

    // ---------- 5. (mức 3) chồng gối theo thứ tự nói ở cuối câu
    const giuong = async () => {
      const [a, b, x, y] = G.shuffle(Object.keys(GOI)), q = { seg: [NGU, chong(a, b)] }, hc = put(seal, -9.4, 1), lop = []; let cao = 0;
      const res = await m.order({ key: `goi-${a}-${b}`, label: `Nghe: đặt ${GOI[a][0]} trước, rồi ${GOI[b][0]}`, gap: 5.2, items: [a, b, x, y].map((k, i) => ({ k, pos: i < 2 ? i : undefined, build: p => p.at(0, .1, 0, 0, soft(k), .95), y: 1 })), ask: () => noi(q), explain: o => giang(q, S.chose(GOI[o.k][0])), brief: () => gon(q),
        placed: async o => { const r = m.prop(soft(o.k), P.x, 1.5, P.z - 1, { shadow: false }); lop.push(r); const h = cao; cao += { hong: .6, phao: .6, rom: .68, dem: .42 }[o.k]; await r.move(B.x - 6.4, h, B.z + 1, 700, 2.4); G.sfx('star'); if (cao < h + .1 || lop.length < 2) await home(B.x, B.z + 12.4); } });
      await hc.move(B.x - 6.4, cao, B.z + 1, 800, 1.6); const zz = m.label('<div class="CT-c item bare">💤</div>', () => ({ x: hc.x + .9, y: cao + 1.8, z: hc.z }), { far: 300, ref: 22, max: .9 }); await sao(res); m.nap(4000).then(() => { zz.remove(); hc.remove(); lop.forEach(r => r.remove()); }).catch(() => { });
    };

    // ---------- 6. (mức 3) nếu, nếu không: nghe cả hai vế mới xếp được
    const neu = async () => {
      const r = pick(LUAT), q = { seg: [NEU.yes(r), NEU.no] }, ve = it => (it.bin === 'tim' ? NEU.yes(r) : NEU.no); let ky = false; const items = [...any(ALL.filter(v => hop(r, v)), 2), ...any(ALL.filter(v => !hop(r, v)), 2)].map(v => ({ v, bin: hop(r, v) ? 'tim' : 'trang', build: khoi(v) }));
      const res = await m.sort({ key: 'neu-' + (r.s || r.k.replace(' ', '-')), label: cap(NEU.yes(r).slice(0, -1).toLowerCase()), gap: 9, bins: [{ id: 'tim', build: openBox('#a06be8'), color: '#fff3df', y: 1 }, { id: 'trang', build: openBox('#ffffff'), color: '#fff3df', y: 1 }], items, ask: () => noi(q),
        explain: async it => { if (ky) return m.say([NEU.why(r, it.v), ve(it)]); ky = true; await m.say([NEU.this(it.v), L.slow]); await noi(q, true); await m.say([NEU.why(r, it.v), ...mot(L.rule)]); }, brief: it => m.say(ve(it)) });
      await sao(res);
    };

    // ---------- 7. giao hộp quà sang khu khác, đi bộ mang đi, lái xe về
    const giao = async () => {
      const [a, b, c] = G.shuffle(KHU), q = lv === 1 ? { seg: [g1(a), g3(b)] } : lv === 2 ? { seg: [g1(a), g2(c), g3(b)] } : { seg: [g2(a), g3(c), L.oops, g3(b)] }, noiGui = lv === 1 ? [a, b] : [a, b, c]; await home(B.x, B.z + 11);
      const bien = put(p => { p.cyl(0, 0, 0, .16, 4.2, '#8a5a34', { seg: 8 }); [['beach', '⬅️ 🏖️', '#8fd3ff', 3.3], ['farm', '🌽 ➡️', '#b7ec9c', 2.4], ['bakery', '⬇️ 🥐', '#ffd97a', 1.5]].filter(x => noiGui.includes(x[0])).forEach(x => p.sign(0, x[3], .2, x[1], { w: 2.3, h: .78, bg: x[2] })); }, 5.6, 13.6); let xem = false;
      const res = await m.sort({ key: `giao-${b}-${lv}`, label: `Nghe: hộp quà gửi tới ${NOI[b][0]}`, bins: noiGui.map(k => ({ id: k, k, html: `<span style="font-size:84px">${NOI[k][1]}</span>`, at: k })), items: [{ bin: b, build: gift }],
        ask: async () => { const near = Math.hypot(P.x - B.x, P.z - B.z - 6) < 20; if (near) m.shot({ x: B.x, z: B.z + 5, y: 1.8, yaw: 0, dist: 17, pitch: .36 }); await noi(q); if (near && !xem) { xem = true; m.shot({ x: B.x, z: B.z + 22, y: 0, yaw: 0, dist: 108, pitch: 1.12 }); C.sky({ near: 130, far: 280 }); await m.nap(3200); C.sky({ near: D.near, far: D.far }); } m.shot(null); },
        explain: () => giang(q), brief: () => gon(q), placed: async () => { m.prop(gift, P.x + 1.6, 0, P.z); G.sfx('star'); await m.say(L.thanks, NOI[b][2]); } });
      await m.ride('buggy', { say: L.back }); await m.go('port', { icon: '⚓', r: 6 }); const xe = P.car; m.unride(); if (xe) { C.scene.remove(xe.g); C.unshadow(xe.g); C.W.garage = C.W.garage.filter(x => x !== xe); if (xe.solid) xe.solid.off = true; } bien.remove(); await home(B.x, B.z + 12); await sao(res);
    };

    // ---------- 8. treo lên trời đêm
    const D = C.DAY, DK = { bg: '#26337a', fog: '#26337a', sun: '#b9c6ff', sunI: 1.15, hemi: '#b9c4ff', hemiI: 1.9 }; let toi = 0; const troi = u => { toi = u; const o = {}; for (const k in DK) o[k] = typeof DK[k] === 'number' ? D[k] + (DK[k] - D[k]) * u : '#' + new T.Color(D[k]).lerp(new T.Color(DK[k]), u).getHexString(); C.sky(o); }; m.clean(() => C.sky(D));
    const sang = (r, c, o = 1) => new T.Mesh(new T.SphereGeometry(r, 20, 14), new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o === 1, fog: false }));
    const treo = async () => {
      const q = { ...TROI[lv], ex: DEMEX }; m.tween(1500, u => troi(u * .35)).catch(() => { });
      const res = await m.choose({ key: 'dem-' + lv, label: 'Nghe: ban đêm trên trời có gì', gap: lv === 1 ? 6.6 : 5.4, options: ['trang', 'troi', 'vong', ...(lv > 1 ? ['o'] : [])].map(k => ({ k, ok: k === 'trang', build: p => (k === 'o' ? p.at(0, .1, -.1, 0, V.o, 1.4) : p.at(0, .1, -.1, 0, TR[k])), y: 1.6 })), ask: () => noi(q), explain: o => giang(q, null, o.k === 'o' ? [DEMEX[1]] : q.ex), brief: () => gon(q),
        after: async () => {
          m.shot({ x: B.x, z: B.z + 2, y: 4.4, yaw: 0, dist: 19, pitch: .1 }); const r = m.prop(() => { }, P.x, 1.5, P.z - 1, { shadow: false }); r.g.add(sang(1.5, '#ffe98a'), sang(2, '#fff3b0', .25), mesh(p => { for (const s of [-1, 1]) p.ball(s * .42, .2, 1.42, .11, INK, { seg: 7 }); for (let i = 0; i < 5; i++) p.ball((i - 2) * .16, -.25 - (2 - Math.abs(i - 2)) * .07, 1.46, .05, '#a8763f', { seg: 5 }); for (const s of [-1, 1]) p.ball(s * .75, -.12, 1.24, .15, '#ffb98a', { seg: 7, sz: .4, flat: 1 }); }));
          r.g.scale.setScalar(.6); await Promise.all([r.move(B.x - 6.4, 7.3, B.z - 2.5, 2200, 1), m.tween(2200, u => { troi(.35 + u * .65); r.g.scale.setScalar(.6 + u * .5); })]); G.sfx('star');
          for (let i = 0; i < 9; i++) { const s = m.prop(() => { }, B.x - 9 + i * 2.6, 7.2 + (i * 37 % 10) * .42, B.z - 3, { shadow: false }); s.g.add(sang(.1 + (i % 3) * .04, '#fff6c8')); }
        } });
      await sao(res);
    };

    // ---------- mở đầu: cua mới nghe đoạn đầu đã chạy đi lấy lá, Sò sợ quá khép vỏ
    m.freeze(true); await home(B.x + 2.6, B.z + 6.6); P.yaw = PI; m.freeze(false);
    await scene({ x: B.x - .6, z: B.z + 2, dist: 12.5 }, async () => {
      const cua = cuaRa(-3.6, 1.2), nghi = m.label('<div class="CT-c item" style="font-size:44px">🌿❗</div>', () => ({ x: cua.g.position.x, y: 2.5, z: cua.g.position.z }), { cls: 'pt', far: 300, ref: 22, min: .6, max: .9 }); nghi.hide = true;
      await m.say(L.shy); so.talk = true; so.want = .3; await m.say(DOM, 'so'); so.talk = false; const la = put(p => p.at(0, 0, 0, 0, V.la, .7), -5.4, 1.4); nghi.hide = false; await cua.move(B.x - 5, 0, cua.z, 420, .5); la.remove(); await cua.move(B.x - 3.2, 0, cua.z + .3, 450, .6); so.want = 0; G.sfx('pop'); await m.nap(500); nghi.el.firstChild.textContent = '😳'; await m.say(L.crab); nghi.remove(); await cua.move(B.x - 10, 0, cua.z + 1, 700, .7); cua.remove();
    });

    // ---------- các chặng của từng mức
    if (lv === 1) { await lay(pick(LAYLV[1])); await mang(pick(MANGLV[1])); await son(pick(Object.keys(SON))); await giao(); await treo(); }
    if (lv === 2) { await lay(pick(LAYLV[2])); await son(pick(Object.keys(SON))); await cho2(); await mang(pick(MANGLV[2])); await giao(); await treo(); }
    if (lv === 3) { const [a, b] = G.shuffle(['cho', 'chim']); await lay(a); await lay(b, 1); await (Math.random() < .5 ? cho2 : giuong)(); await neu(); await giao(); await treo(); }     // hai câu đầu giống hệt nhau tới đoạn cuối

    // ---------- kết: Sò hết ngại, mở vỏ, có viên ngọc sáng
    keep.forEach(r => r.g.position.y = r.y0);
    m.freeze(true); m.walk(B.x + 2.7, B.z + 5.2).catch(() => { }); C.pal.spot = { x: B.x + 5, z: B.z + 4.6 }; m.shot({ x: B.x, z: B.z + 1.4, y: 3.3, yaw: 0, dist: 13.5, pitch: .16 }); const cua = cuaRa(-8, 2); cua.move(B.x - 3.3, 0, B.z + 2, 900, .6).catch(() => { });
    so.want = 1; so.nen = 1; so.talk = true; await m.say(L.brave, 'so'); so.talk = false;
    const ngoc = new T.Group(), hao = sang(1.15, '#fff3b0', .28), hao2 = sang(1.8, '#ffd9ec', .16); ngoc.add(sang(.55, '#fffaf2'), hao, hao2); ngoc.position.set(0, .3, 2); ngoc.scale.setScalar(.01); so.o.add(ngoc); so.want = 1.18; G.sfx('win');
    tick(t => { hao.scale.setScalar(1 + Math.sin(t * 3) * .1); hao2.scale.setScalar(1 + Math.sin(t * 2.1) * .12); }); await m.tween(1500, u => { ngoc.scale.setScalar(.01 + u); ngoc.position.y = .3 + u * 2.5; ngoc.position.z = 2 + u * .5; });
    if (giver) giver.anim = 'cheer'; so.jump = 2; cua.move(cua.x, 0, cua.z, 420, .9).catch(() => { }); G.burst(innerWidth / 2, innerHeight * .35); await m.say(L.pearl); await m.say(L.end); if (giver) giver.anim = 'idle';
  }

  const lines = h => {
    const o = new Set(Object.values(L)), add = (...l) => l.flat(9).forEach(x => x && o.add(x)), cau = q => add(q.seg, q.full, q.ex);
    Object.values(LAY(h)).forEach(cau); Object.values(MANG).forEach(cau); Object.values(TROI).forEach(cau); add(DEMEX, NGU, NEU.no, 'Bạn gà màu vàng,', 'bạn ếch màu xanh,'); add(Object.values(SON).map(d => [d.end, d.ex])); add('Bạn gà màu vàng, bạn ếch màu xanh, còn bạn lợn màu gì?');
    for (let n = 1; n <= 6; n++) { if (n < 6) add(S.fruit(n, 'cam'), S.fruit(n, 'táo')); add(S.ball(n)); } add(S.chose('con chim'), S.chose('con cá'), 'Con chọn màu hồng.', 'Con chọn màu cam.', ['vàng', 'xanh lá', 'tím', 'đỏ'].map(S.paint));
    for (const k in DO) add(dung(k), Object.keys(HOP).map(c => cat(k, c))); add(KHU.map(k => [g1(k), g2(k), g3(k)])); for (const a in GOI) { add(S.chose(GOI[a][0])); for (const b in GOI) if (a !== b) add(chong(a, b)); }
    LUAT.forEach(r => { add(NEU.yes(r)); ALL.forEach(v => add(NEU.why(r, v))); }); ALL.forEach(v => add(NEU.this(v))); return [...o];
  };

  C.mission({ id: 'c_listen', thay: 'ch_listen', kid: 'bum', area: 'kn', skill: 'kn.nghe', title: 'Sò Nhút Nhát', icon: '🐚', giver: 'nport', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, bạn Sò giữ đồ bị lạc của cả phố đó!`, 'Sò nhút nhát lắm, nói hết câu mới dám mở vỏ.'], end: L.key, steps, lines, quai: veCua });
})();


// Nhiệm vụ của Bum: NGƯỜI ĐƯA LỜI (thay trò "Trạm Lời Hay"). Lời hay là những lá thư biết nói: bé bước vào thư để nghe, đội lên đầu,
// mang tới đúng người đang đợi trong phố; bắc cầu đá cho hai bạn nói qua lại; đi theo bạn nghe hết chuyện; đuổi lá thư cộc lốc "Này!" và sửa thành lời ngoan
(function () {
  const C = G.CITY, PI = Math.PI, hyp = Math.hypot, sin = Math.sin, some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['tv.noinghe'] = G.learn.SKILLS['tv.noinghe'] || 'Nói và nghe: chào hỏi, cảm ơn, xin lỗi, nhờ giúp, hỏi lại';

  // ---------- kho lời (nguyên văn trò cũ)
  const TEN = { ong: ['ông', '👴'], ba: ['bà', '👵'], co: ['cô', '👩'], chu: ['chú', '👷'], ban: ['bạn', '👦'], ban2: ['bạn', '👧'] };
  const ACT = {
    chao: ['👋', 'Lời chào là khi mình gặp nhau.'], camon: ['💝', 'Lời cảm ơn là khi được tặng, được giúp.'], xinloi: ['🙇', 'Lời xin lỗi là khi mình lỡ làm sai.'],
    ngu: ['🌙', 'Lời chúc ngủ ngon là trước giờ đi ngủ.'], nho: ['🤲', 'Lời nhờ là khi mình cần giúp.'], lai: ['👂', 'Lời hỏi lại là khi nghe chưa rõ.'],
  };
  const V = { chao: 'chào', camon: 'cảm ơn', xinloi: 'xin lỗi' }, NHO = { chu: 'Chú lấy giúp con với ạ.', ba: 'Bà mở giúp con với ạ.' };
  const U = (a, w) => ({ a, w, e: ACT[a][0], t: a === 'nho' ? NHO[w] : a === 'lai' ? 'Cô nói lại giúp con với ạ.' : a === 'ngu' ? 'Con chúc ông ngủ ngon ạ.' : w === 'ban' ? `Tớ ${V[a]} bạn.` : `Con ${V[a]} ${TEN[w][0]} ạ.` });
  const toWho = w => `Lời này để nói với ${TEN[w][0]}.`;
  // cảnh: khoá, khu, người, câu tả, lời đúng, hai lời chưa hợp (mức 1 chỉ lấy lời đầu)
  const SCENE = [
    ['cam', 'home', 'ba', 'Bà tặng con một quả cam.', 'camon', ['xinloi', 'ba'], ['camon', 'chu']],
    ['nuoc', 'plaza', 'ban', 'Con lỡ làm đổ nước của bạn.', 'xinloi', ['camon', 'ban'], ['chao', 'ban']],
    ['cong', 'school', 'co', 'Buổi sáng, con gặp cô ở cổng trường.', 'chao', ['xinloi', 'co'], ['chao', 'ong']],
    ['ngu', 'home', 'ong', 'Tối rồi, con chào ông để đi ngủ.', 'ngu', ['xinloi', 'ong'], ['camon', 'ong']],
    ['bong', 'plaza', 'chu', 'Bóng bay cao quá, con nhờ chú lấy.', 'nho', ['xinloi', 'chu'], ['nho', 'ba']],
    ['but', 'library', 'ban', 'Bạn cho con mượn bút chì.', 'camon', ['xinloi', 'ban'], ['camon', 'co']],
    ['hop', 'home', 'ba', 'Nắp lọ chặt quá, con nhờ bà mở.', 'nho', ['xinloi', 'ba'], ['nho', 'chu']],
  ];
  const TALK = {
    voi: ['ban', ['Hôm qua tớ đi vườn thú.', 'Tớ thấy một con voi to.', 'Còn bạn thích con gì?'], ['🦁', '🐘', '❓'], [['🐱', 'Tớ thích con mèo.'], ['🚲', 'Tớ đi bằng xe đạp.'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn hỏi con thích con vật nào.'],
    xe: ['ban2', ['Sáng nay tớ dậy sớm.', 'Bố đưa tớ đi học.', 'Còn bạn đi học bằng gì?'], ['⏰', '👨‍👧', '❓'], [['🚲', 'Tớ đi bằng xe đạp.'], ['🐱', 'Tớ thích con mèo.'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn hỏi con đi học bằng gì.'],
    nga: ['ban', ['Hôm qua tớ chạy ở sân.', 'Tớ bị ngã một cái.', 'Chân tớ vẫn còn đau.'], ['🏃', '🤕', '🩹'], [['🤗', 'Bạn ngồi nghỉ đi, tớ giúp nhé.'], ['🎉', 'Vui quá, chúc mừng bạn!'], ['🍚', 'Tớ ăn cơm rồi.']], 'Bạn đang đau. Mình hỏi thăm bạn nhé.'],
  };
  const DIA = {
    but: ['ban', 'ban2', [['✏️', 'Bạn cho tớ mượn bút nhé?'], ['👌', 'Ừ, bút đây.'], ['💝', 'Tớ cảm ơn bạn.'], ['😊', 'Không có gì đâu.']]],
    khoe: ['ban', 'co', [['👋', 'Con chào cô ạ.'], ['💬', 'Cô chào con. Con khoẻ không?'], ['💪', 'Con khoẻ ạ.'], ['😊', 'Thế thì cô vui lắm.']]],
    chan: ['ban2', 'ban', [['🦶', 'Ôi, bạn giẫm vào chân tớ!'], ['🙇', 'Tớ xin lỗi bạn.'], ['👌', 'Không sao đâu.'], ['⚽', 'Vậy mình chơi tiếp nhé!']]],
  };
  const FIX = { nuoc: ['ba', 'Bà ơi,', 'bà lấy nước giúp con', 'Bà ơi, bà lấy nước giúp con với ạ.'], cua: ['chu', 'Chú ơi,', 'chú mở cửa giúp con', 'Chú ơi, chú mở cửa giúp con với ạ.'] };
  const FULL = {
    qua: ['Con thích ăn quả gì?', '🍽️', ['🍌', 'Con thích ăn quả chuối ạ.'], ['🍌', 'Chuối.'], ['🧩', 'Con thích chơi xếp hình ạ.']],
    choi: ['Con thích chơi gì?', '🧸', ['🧩', 'Con thích chơi xếp hình ạ.'], ['🧩', 'Xếp hình.'], ['🍌', 'Con thích ăn quả chuối ạ.']],
  };
  const VOL = [['👶', 'Em bé đang ngủ.', 0], ['📚', 'Con ở trong thư viện.', 0], ['🙋', 'Con phát biểu trước lớp.', 1], ['🏞️', 'Con gọi bạn ở xa.', 1]];
  const RUDE = 'Này!', FAST = 'nhanh lên!', SOFT = 'với ạ.';
  const P = {
    say: 'Con nên nói lời nào?', notyet: 'Lời này để dành lúc khác nhé.', yay: 'Lời của con làm người nghe vui!',
    who: 'Lời này nói với ai?', listen: 'Con chạm cái tai, nghe bạn nói hết nhé.', reply: 'Bạn nói xong rồi. Con đáp lời nào?', early: 'Bạn chưa nói xong. Mình nghe hết đã nhé.',
    order: 'Con xếp các lời nói cho đúng lượt nhé.', first: 'Lời nào mở đầu câu chuyện?', next: 'Nghe lời này xong thì đáp lại thế nào?', turn: 'Lời này chưa tới lượt.',
    noisy: 'Cô dặn con, nhưng ồn quá, con nghe không rõ.', heard: 'Con nghe rõ rồi ạ.', nothear: 'Con chưa nghe rõ mà. Mình hỏi lại nhé.',
    fix: 'Con đổi thành lời hay hơn nhé.', call: 'Mình gọi người lớn trước nhé.', soft: 'Cuối câu, mình nói thật nhẹ nhàng nhé.',
    full: 'Câu nào trả lời đúng và đầy đủ?', short: 'Lời này hơi ngắn. Mình nói cả câu nhé.',
    vol: 'Lúc này con nói khẽ hay nói to?', v0: 'Ở đây cần yên tĩnh, mình nói khẽ.', v1: 'Mình nói to và rõ để mọi người nghe.',
    end: 'Cả trạm đều vui! Con nói hay và nghe giỏi lắm!',
  };
  const GOAL = ['Mình tập chào, cảm ơn và xin lỗi nhé.', 'Mình tập nói đúng lượt, đúng người nhé.', 'Thử thách khó đây! Hỏi lại, sửa lời, nói đủ câu.'];
  // câu mới của bản phố
  const S = {
    hi: 'Thư của bác biết nói đấy! Con làm người đưa lời nhé.', tip: 'Con bước vào từng lá thư để nghe nhé.', go: 'Có người đang đợi lời hay. Mình tới nhé!',
    run: 'Ơ, lá thư cộc lốc chạy mất rồi!', chase: 'Con đuổi theo nhanh nhé!', got: 'Bắt được rồi! Mình dạy thư nói lời ngoan nhé.', walk: 'Con đi cùng bạn, nghe bạn kể nhé.',
    stone: 'Mỗi lời hay là một bậc đá qua suối.', meet: 'Các lá thư tự giới thiệu đây!', back: 'Giao xong rồi! Mình về bưu điện nhé.', car: 'Con lên xe nhé.', school: 'Mình lái xe tới trường gặp cô nhé.', gate: 'Cổng Lời Hay sáng đèn rồi!',
  };

  // ---------- hình vẽ
  const LOOK = {
    ong: { kind: 'grandpa', top: '#6fa8dc', bottom: '#5b6478' }, co: { kind: 'woman', top: '#ff8fb0', hair: '#4a2f28' }, chu: { kind: 'man', top: '#58b86a', hat: 'hard', hatColor: '#ffb13d', hair: '#33303f' },
    ban: { kind: 'kid', top: '#ffc93d', bottom: '#3f6fd8', hair: '#6b3d22' }, ban2: { kind: 'kid', color: '#f6c9a0', top: '#5fc6a4', bottom: '#b05fc9', hair: '#33303f', extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .72, .72, -.05, .26, '#33303f', { seg: 9 }); p.ball(s * .6, .72, 0, .09, '#ff5d7a', { seg: 6 }); } } },
  };
  const HUE = ['#ffd3e0', '#cfe8ff', '#fff0b8', '#d8f5c4'];
  const heart = (p, x, y, z, s, c = '#ff5c7a') => { for (const k of [-1, 1]) p.ball(x + k * .24 * s, y + .2 * s, z, .3 * s, c, { seg: 9, sz: .55 }); p.cone(x, y + .12 * s, z, .5 * s, .72 * s, c, { rx: PI, seg: 12 }); };
  // lá thư biết nói: phong bì có mắt, miệng, chân
  const thu = (p, c = HUE[0], rude) => {
    p.soft(0, .32, 0, 1.7, 1.15, .34, c, { b: .1 }); p.roof(0, 1.44, .17, 1.6, .66, .05, rude ? '#c7502f' : '#ffffff', { rz: PI });
    for (const s of [-1, 1]) { p.ball(s * .3, 1.12, .22, .12, '#2b2140', { seg: 8 }); p.ball(s * .27, 1.16, .32, .04, '#ffffff', { seg: 5 }); p.ball(s * .56, .82, .17, .12, '#ff8fa3', { seg: 7, sz: .3 }); p.ball(s * .4, .2, .1, .2, '#ff9f43', { seg: 7, sy: .7, sz: 1.4 }); p.ball(s * .95, .85, .06, .15, c, { seg: 7 }); if (rude) p.box(s * .3, 1.27, .26, .34, .07, .06, '#2b2140', { rz: s * .45 }); }
    if (rude) p.ball(0, .62, .19, .13, '#7a2233', { seg: 8, sz: .3 }); else { p.ball(0, .66, .17, .15, '#b8324a', { seg: 9, sy: .7, sz: .3 }); }
  };
  const water = (p, w, d) => { p.slab(0, 0, w + .8, d + .8, '#e8d3a0', .05); p.slab(0, 0, w, d, '#5fc9f3', .09); for (let i = 0; i < 9; i++) p.slab((i % 3 - 1) * w * .3 + (i % 2) * .8, (Math.floor(i / 3) - 1) * d * .3, 1.2, .12, '#d6f4ff', .11); };
  const table = p => { p.box(0, .95, 0, 2.6, .16, 1.4, '#e8b06c'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * 1.1, 0, b * .5, .16, .95, .16, '#a5703f'); };

  // phông Baloo dính dấu vào mũ (rồi nhìn như rôi) nên lời trên thư dùng phông khác; chữ ạ, từ hai tiếng không bị tách dòng
  const loiHtml = t => t.replace(/ ạ\./, '\u00a0ạ.').replace(/(cảm) (ơn)|(xin) (lỗi)/, m => m.replace(' ', '\u00a0'));
  function css() { if (document.getElementById('c-loihay')) return; const s = document.createElement('style'); s.id = 'c-loihay'; s.textContent = '.CT-lab .lh small,.CT-lab .lhw,.CT-lab .lhs{font-family:Nunito,Roboto,Arial,sans-serif}.CT-lab .lhs{font-size:28px}.CT-lab .CT-c.lh{width:176px;white-space:normal;text-wrap:balance;text-align:center;font-size:50px;padding:4px 6px 8px;gap:2px}.CT-lab .CT-c.lh small{font-size:24px;line-height:1.1}.CT-lab .CT-c.lhw{font-size:33px;white-space:nowrap;padding:8px 16px}'; document.head.appendChild(s); }

  async function steps(m, lv) {
    css(); const at = id => ({ x: C.blocks[id].x, z: C.blocks[id].z + 8 }), me = C.player, real = m.npc('nhome'), helped = new Set(); let bay = [], tipped = false;
    if (real) { real.hidden = true; m.clean(() => { real.hidden = false; }); }                       // bà Bông thật đang đi trong truyện
    const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const keep = r => { bay.push(r); return r; }, sweep = l => (l || bay.splice(0)).forEach(r => r.remove());
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 1.8, dist: 13, pitch: .34, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };

    // ---- vật biết đi: người dân hoặc lá thư
    const mover = (draw, x, z, o = {}) => {
      const r = m.prop(draw, x, 0, z, { sr: .9 }), rm = r.remove; Object.assign(r, { yaw: 0, v: 5, y: 0, anim: 'idle', pts: null, tag: null });
      const off = tick((t, dt) => {
        let go = false; if (r.pts) { const a = r.pts[0], d = hyp(a.x - r.x, a.z - r.z), s = (C.auto ? 90 : r.v) * dt; if (d <= s + .02) { r.x = a.x; r.z = a.z; r.pts.shift(); if (!r.pts.length) { r.pts = null; r.yaw = 0; const f = r.res; r.res = null; if (f) f(); } } else { r.x += (a.x - r.x) / d * s; r.z += (a.z - r.z) / d * s; r.yaw = Math.atan2(a.x - r.x, a.z - r.z); go = true; } }
        const e = ((r.yaw - r.g.rotation.y + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; r.g.rotation.y += e * Math.min(1, dt * 9); r.g.position.set(r.x, .14 + r.y + (go && o.hop ? Math.abs(sin(t * 11)) * .5 : 0), r.z); if (o.pose) o.pose(r, go, t);
      });
      m.clean(() => { const f = r.res; r.res = null; if (f) f(); });
      r.to = (tx, tz, v) => m.guard(new Promise(res => { if (v) r.v = v; const q = C.path(r.x, r.z, tx, tz); q.shift(); if (r.res) r.res(); r.pts = q.length ? q : [{ x: tx, z: tz }]; r.pts[r.pts.length - 1] = { x: tx, z: tz }; r.res = res; }));
      r.remove = () => { off(); if (r.tag) r.tag.remove(); if (r.res) { const f = r.res; r.res = null; f(); } rm(); }; r.name = (html, y, cls = 'CT-place') => { if (r.tag) r.tag.remove(); r.tag = m.label(`<div class="${cls}">${html}</div>`, () => ({ x: r.x, y: y + r.y, z: r.z }), { far: 90, min: .6 }); return r; };
      r.hop = (h = 1, ms = 500) => m.tween(ms, u => { r.y = Math.max(0, sin(u * PI)) * h; }); return r;
    };
    const guest = (k, x, z, tag = true) => {
      const v = C.villager(k === 'ba' ? C.npcs.nhome.look : LOOK[k]), r = mover(() => { }, x, z, { pose: (r, go, t) => { v.pose(go ? 'walk' : r.anim, t + x); if (r.sad && !go) v.J.head.rotation.x = .32; } }); r.g.add(v.g); r.vl = v; r.k = k; helped.add(k); if (tag) r.name(`${TEN[k][1]} ${TEN[k][0]}`, 3.7); return keep(r);
    };
    const tell = async (g, l) => { if (g) g.anim = 'talk'; try { await m.say(l, 'khach'); } finally { if (g) g.anim = 'idle'; } };
    // lời bay tới thành trái tim trên đầu người nghe
    const love = async g => { g.sad = false; g.anim = 'cheer'; const h = m.prop(p => heart(p, 0, 0, 0, 1.5), me.x, 2.8, me.z, { shadow: false }); G.sfx('star'); await h.move(g.x, 4.3, g.z, 650, 1.5); m.tween(900, u => { h.g.position.y = 4.44 + u * 2.4; h.g.scale.setScalar(1.001 - u * .9); }).then(() => h.remove()).catch(() => { }); };

    // hai chỗ dừng dọc đường: vỉa hè phía nam của khu này và khu kia (trống cả hai bên, máy quay nhìn rõ)
    const gocPho = (a, b) => { const k = Math.sign(b.x - a.x), by = (t, x) => { for (let d = 0; d < 6; d += .5) for (const e of [1, -1]) { const q = { x: t.x + x + e * d, z: t.z + 8.6 }; if (C.free(q.x, q.z, 1.1) && C.free(q.x + 1.7, q.z, .8)) return q; } return { x: t.x, z: t.z + 7 }; }; return [by(a, k * 5), by(b, -k * 5)]; };
    const khuGan = () => { const b = Object.values(C.blocks).sort((p, q) => hyp(p.x - me.x, p.z - me.z) - hyp(q.x - me.x, q.z - me.z))[0]; return at(b.id); };

    // đẩy cần chạy ngang qua ô thì không tính, dừng trong ô mới tính
    const dung = async s => { if (C.auto) return true; const trong = () => hyp(me.x - s.x, me.z - s.z) < s.r; let t = C.now + 1.2; await m.nap(80); while (trong() && me.v > 2 && C.now < t) await m.nap(50); return trong(); };

    // ---- MANG THƯ: bước vào thư để nghe và đội lên, đổi ý được, tới ô ✔ cạnh người nghe mới là trao. opts[0] là đúng
    const GX = 9.8, GZ = -3.4;
    const dua = async q => {
      const n = q.opts.length, X = n > 2 ? [-10, -5.2, -.4] : [-8.6, -2.8], Z = -1; let L = [], held = null, okP = null, earP = null, off = null, A, bad = 0;
      const dan = () => C.trailTo(earP && !earP.off ? earP : held ? okP : null);                     // chưa nghe hết thì chấm vàng dẫn tới cái tai trước
      const okOn = v => { if (!okP) return; okP.off = !v; okP.pad.g.visible = v; okP.lab.hide = !v; dan(); };
      const drop = () => { if (held) held.lab.hide = false; held = null; m.carry(null); okOn(false); }, hold = s => { if (held) held.lab.hide = false; held = s; s.lab.hide = true; const o = s.lo; m.carry({ build: p => thu(p, s.hue), html: o.e }); okOn(true); };
      const mix = () => { const was = L[0].x; let sp; do sp = G.shuffle(X); while (n > 1 && A.x + sp[0] === was); L.forEach((s, i) => s.to(A.x + sp[i], A.z + Z)); };
      const hear = () => { q.ear.n = 3; q.ear.show(); if (earP) { earP.off = true; earP.pad.g.visible = false; earP.lab.hide = true; } dan(); };
      await m.make({
        key: q.key, label: q.label, at: q.at, okAt: [5.6, .6], shot: { x: 0, z: -1.6, y: 1.9, dist: 21.5, pitch: .5 },
        build(api) {
          A = api.at; const hue = G.shuffle(HUE); L = q.opts.map((o, i) => { const s = api.pad(X[i], Z, `${o.e}<small>${loiHtml(o.t)}</small>`, async s => { if (!await dung(s)) return; hold(s); m.jump(); await m.say(o.t, 'khach'); }, { cls: 'item lh', y: 2.9 }); s.lo = o; s.hue = hue[i]; s.let = m.prop(p => thu(p, hue[i]), s.x, .2, s.z, { s: 1.1 }); return s; }); mix();
          if (q.ear) earP = api.pad(4.4, -4, '👂', async s => { if (!await dung(s)) return; q.ear.n++; hear(); await tell(q.g, q.ear.last); await m.say(P.reply); }, { color: '#8fe0ff' });
          off = tick(t => L.forEach((s, i) => { if (s.dead) return; s.let.g.visible = held !== s; s.let.g.position.set(s.x, .34 + Math.abs(sin(t * 3 + i * 1.3)) * .3, s.z); s.let.g.rotation.z = sin(t * 2.4 + i) * .07; }));
        },
        check: () => (q.ear && q.ear.n < 3 ? { early: true } : held === L[0] || { o: held ? held.lo : L[1].lo }),
        reset() { drop(); mix(); }, wrong() { if (q.ear && bad++) hear(); hold(L[1]); },
        async solve(fast) { if (q.ear && q.ear.n < 3) { hear(); if (!fast) await tell(q.g, q.ear.last); } hold(L[0]); if (!fast) await m.say(L[0].lo.t, 'khach'); },
        ask: async re => { if (!okP) { okP = C.W.pads[C.W.pads.length - 1]; okOn(false); } await q.ask(re); if (!re && !tipped) { tipped = true; await m.say(S.tip); } },
        explain: async r => { if (r.early) return m.say(P.early); q.g.sad = true; await m.say([r.o.t, ...q.why(r.o), ...(q.recall ? [q.recall] : [])]); q.g.sad = !!q.sad; }, brief: r => m.say(r.early ? P.early : q.why(r.o)),
        after: async () => { m.carry(null); await love(q.g); if (q.joy) await q.joy(); await m.say(q.yes || P.yay); },
      });
      off(); L.forEach(s => { s.dead = true; s.let.remove(); }); q.g.anim = 'idle';
    };

    // ---- bảy cảnh ngoài phố: dựng vật, chuyện xảy ra (mo), kết quả khi có lời hay (vui)
    const canh = ([id, blk, w, t]) => {
      const A = at(blk), g = guest(w, A.x + GX, A.z + GZ), pr = (f, x, y, z, o) => keep(m.prop(f, A.x + GX + x, y, A.z + GZ + z, o)), r = { g, A, mo: async () => { }, vui: async () => { } }, toMe = (o, y = 2.9) => o.move(me.x - 1.5, y, me.z, 800, 2);
      if (id === 'cam') { pr(p => p.tree(0, 0, { s: 1.2, fruit: '#ff9a2e' }), -4, 0, -3); const o = pr(p => { p.ball(0, .6, 0, .6, '#ff9a2e', { seg: 14 }); p.ball(.15, 1.22, 0, .24, '#5cc54a', { sy: .35 }); }, -1.7, 3.2, -1); r.mo = () => o.move(A.x + GX - 1.7, 0, A.z + GZ + .8, 900); r.vui = () => toMe(o); }
      if (id === 'nuoc') { const pool = pr(p => { p.disc(0, 0, 1.7, '#5fc9f3', .1); p.disc(1.3, .5, .8, '#5fc9f3', .1); p.disc(-.4, .1, .6, '#c8f1ff', .12); }, -2.9, 0, .4, { shadow: false }), cup = pr(p => { p.cyl(0, 0, 0, .42, 1.2, '#ff7a6b', { r2: .55 }); p.cyl(0, 1.12, 0, .48, .1, '#5fc9f3'); }, -2, 0, -.6); pool.g.scale.setScalar(.01); g.sad = r.sad = true; r.mo = () => m.tween(800, u => { cup.g.rotation.z = u * 1.45; cup.g.position.y = .14 + u * .45; pool.g.scale.setScalar(.01 + u); }); r.vui = () => m.tween(900, u => { cup.g.rotation.z = (1 - u) * 1.45; cup.g.position.y = .14 + (1 - u) * .45; pool.g.scale.setScalar(1.001 - u); }); }
      if (id === 'cong') { pr(p => { for (const s of [-1, 1]) { p.box(s * 2.7, 0, 0, .7, 4.4, .7, '#ff9f7a'); p.ball(s * 2.7, 4.7, 0, .45, '#ffd23f'); } p.sign(0, 4.2, .1, 'TRƯỜNG VUI', { w: 5, h: 1.1, bg: '#ffd23f', fg: '#2b2140' }); }, 0, 0, -2.2); const l = [-1, 1].map(s => pr(p => { for (let i = 0; i < 4; i++) p.box(-s * (.3 + i * .6), 0, 0, .16, 2.3, .16, '#3fa9f5'); for (const y of [.5, 1.8]) p.box(-s * 1.2, y, 0, 2.3, .16, .12, '#3fa9f5'); }, s * 2.35, 0, -2.2, { shadow: false })); r.mo = async () => { g.anim = 'wave'; await m.nap(1200); g.anim = 'idle'; }; r.vui = () => m.tween(900, u => l.forEach((o, i) => { o.g.rotation.y = (i ? -1 : 1) * u * 1.4; })); }
      if (id === 'ngu') { pr(p => { p.box(0, .3, 0, 2, .5, 3.6, '#b9774a'); p.box(0, .3, -1.8, 2.1, 1.9, .2, '#a5633b'); p.soft(0, .75, .1, 1.9, .35, 3.4, '#8fb8ff', { b: .14 }); p.soft(0, 1, -1.2, 1.4, .35, .8, '#ffffff', { b: .14 }); }, -2.8, 0, -.8, { sr: 1.6 }); const mo = pr(p => { p.ball(0, 0, 0, 1.1, '#ffe27a', { seg: 16 }); p.ball(.1, .1, .3, .95, '#fff0b0', { seg: 14 }); for (const [x, y] of [[-2.4, .6], [-1.8, -.9], [2.1, .9], [1.7, -.8]]) p.ball(x, y, 0, .2, '#fff6c9', { seg: 6 }); }, -1.4, -2, -3.4, { shadow: false }); r.mo = () => mo.move(mo.x, 6.2, mo.z, 1200); r.vui = async () => { g.anim = 'idle'; await g.to(A.x + GX - 2.8, A.z + GZ + 1.6, 6); g.x = A.x + GX - 2.8; g.z = A.z + GZ + .9; g.y = 1.45; g.vl.g.rotation.x = -PI / 2; g.name('💤', 2.6); await m.nap(500); }; }
      if (id === 'bong') { pr(p => p.tree(0, 0, { s: 1.5 }), -3.6, 0, -2.6); const b = pr(p => { p.ball(0, 1.6, 0, .85, '#ff5d7a', { seg: 14, sy: 1.15 }); p.cone(0, .55, 0, .16, .25, '#ff5d7a', { seg: 6 }); p.cyl(0, -1, 0, .03, 1.6, '#fffaf0', { seg: 4 }); }, -3.6, 1.5, 1.6, { shadow: false }); r.mo = () => b.move(A.x + GX - 3.4, 5.6, A.z + GZ - 1, 1200); r.vui = async () => { g.hop(2.4, 700).catch(() => { }); await b.move(g.x - 1, 3.4, g.z + .3, 600); await toMe(b, 2); }; }
      if (id === 'but') { pr(table, -2.8, 0, -.6, { sr: 1.4 }); const pen = p => { p.cyl(0, .5, 0, .24, 2, '#ffc52e', { seg: 6 }); p.cone(0, 0, 0, .24, .5, '#f6d3a0', { seg: 6, rx: PI }); p.cyl(0, 2.5, 0, .25, .35, '#ff8fab', { seg: 8 }); p.cone(0, .02, 0, .1, .2, '#2b2140', { seg: 6, rx: PI }); }, b = pr(pen, -2.8, 1.6, -.6), pic = pr(p => { p.box(0, 0, 0, 3.4, 2.6, .14, '#fffaf0'); p.box(0, -.1, -.05, 3.7, 2.9, .1, '#b9774a'); p.cyl(0, .3, .1, .06, 1.1, '#4aa84e', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * PI / 3) * .42, 1.6 + sin(i * PI / 3) * .42, .1, .28, '#ff7aa2', { seg: 8, sz: .3 }); p.ball(0, 1.6, .16, .27, '#ffd23f', { seg: 8, sz: .4 }); p.ball(1.15, 2.1, .1, .25, '#ff9a2e', { seg: 8, sz: .3 }); }, -2.8, 1.1, -1.6, { shadow: false }); pic.g.scale.setScalar(.01); r.mo = () => b.move(A.x + GX - 1.4, .8, A.z + GZ + 1, 900, 1.5); r.vui = async () => { await b.move(pic.x + 1, 2, pic.z + .8, 600, 1); await m.tween(1000, u => { pic.g.scale.setScalar(.01 + u); b.g.rotation.z = sin(u * 18) * .4; }); }; }
      if (id === 'hop') { pr(table, -2.8, 0, 0, { sr: 1.4 }); const jar = pr(p => { p.cyl(0, 0, 0, .75, 1.3, '#c8f1ff', { seg: 16 }); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * 2.4) * .6, .25 + (i % 3) * .4, sin(i * 2.4) * .6, .22, ['#ff5d7a', '#ffd23f', '#7ed957'][i % 3], { seg: 7 }); }, -2.8, 1.1, 0, { shadow: false }), lid = pr(p => { p.cyl(0, 0, 0, .85, .32, '#ff9f43', { seg: 16 }); p.ball(0, .4, 0, .2, '#ff9f43', { seg: 8 }); }, -2.8, 2.4, 0, { shadow: false }); r.mo = () => m.tween(1100, u => { jar.g.rotation.z = lid.g.rotation.z = sin(u * 30) * .09; }); r.vui = async () => { lid.move(lid.x - 1.8, 0, lid.z + 1.4, 700, 2.5).catch(() => { }); await Promise.all([0, 1, 2, 3, 4].map(i => pr(p => p.ball(0, .2, 0, .28, ['#ff5d7a', '#ffd23f', '#7ed957'][i % 3], { seg: 8 }), -2.8, 2.3, 0, { shadow: false }).move(jar.x - 2 + i, 0, jar.z + 2 + (i % 2) * .6, 700, 2.4))); }; }
      r.sad = !!r.sad; return r;
    };
    const loi = async (d, c) => { const [id, blk, w, t, a, n1, n2] = d; await dua({ key: 'canh-' + id, label: t, at: blk, g: c.g, sad: c.sad, joy: c.vui, opts: [U(a, w), U(...n1), U(...n2)].slice(0, lv === 1 ? 2 : 3), recall: t, why: o => (o.w !== w ? [toWho(o.w)] : [ACT[o.a][1], P.notyet]), ask: async re => { await Promise.all([re ? null : c.mo(), m.say([t, P.say])]); } }); };
    // đi tới khu khác: người mới đã đứng đợi, đồ cũ dọn khi bé đã đi khỏi
    const toi = async (d, say) => { const old = bay.splice(0), c = canh(d); await m.go(d[1], { say, icon: '💌' }); sweep(old); return c; };

    // ---- ĐƯA THƯ: mỗi lá thư cho một người ở ba góc phố
    const whom = async ws => {
      const O = at('post'), spot = G.shuffle([[-39, 1], [39, 1], [-5, -43]]).slice(0, ws.length), gs = {}; ws.forEach((w, i) => { gs[w] = guest(w, O.x + spot[i][0], O.z + spot[i][1] - 1.9, false); });
      const all = ws.flatMap(w => ['chao', 'camon', 'xinloi'].map(a => U(a, w))), must = ws.map(w => one(all.filter(u => u.w === w))), its = [...must, ...some(all.filter(u => !must.includes(u)), 4 - ws.length)];
      await m.sort({
        key: 'noi-voi-' + ws.length, label: 'Lời này nói với ai: ' + ws.map(w => TEN[w][0]).join(', '), bins: ws.map((w, i) => ({ id: w, html: `${TEN[w][1]}<small>${TEN[w][0]}</small>`, y: 4.5, build: p => p.at(-3.7, 0, -1.2, .25, () => { p.box(0, 0, -.1, .2, 1.3, .2, '#7a5236'); p.sign(0, 1.2, 0, TEN[w][0], { w: 2.4, h: 1.3, bg: '#ffd23f' }); p.sign(0, 1.2, -.2, TEN[w][0], { w: 2.4, h: 1.3, bg: '#ffd23f', ry: PI, board: false }); }), at: { x: O.x + spot[i][0], z: O.z + spot[i][1] } })),
        items: its.map((u, i) => ({ u, bin: u.w, build: p => thu(p, HUE[i]), html: `<span class="lhs" style="font-size:31px">${u.e} ${u.t}</span>` })),
        ask: async re => { if (!re) m.shot({ x: O.x, z: O.z - 13, y: 2, yaw: 0, dist: 62, pitch: .85 }); try { await m.say(P.who); } finally { if (!re) m.shot(null); } }, show: i => m.say(i.u.t, 'khach'), explain: i => m.say([i.u.t, toWho(i.bin)]), brief: i => m.say(toWho(i.bin)),
        placed: async i => { const g = gs[i.bin]; await love(g); await m.walk(g.x, g.z + 6); g.anim = 'idle'; }, after: P.yay,
      });
    };

    // ---- hai bạn hai bờ suối
    const banks = (blk, w1, w2, X = 9) => { const A = at(blk); keep(m.prop(p => water(p, 13, 5), A.x, .1, A.z - 6.6, { shadow: false })); const g = [guest(w1, A.x - X, A.z - 6.8, false), guest(w2, A.x + X, A.z - 6.8, false)]; g[0].name(TEN[w1][1], 3.7); g[1].name(TEN[w2][1], 3.7); return { A, g }; };
    const stone = (p, c = '#c9c2d6') => { p.cyl(0, 0, 0, 1.25, .5, c, { r2: 1.1, seg: 12 }); p.disc(0, 0, .85, '#efeaf6', .53, { seg: 12 }); };
    // XẾP BẬC CẦU: mỗi lời là một bậc đá, bước vào thì nghe và đá bay ra suối; bước lại thì đá về chỗ
    const cau = async (id, n, blk) => {
      const [w1, w2, all] = DIA[id], D = all.slice(0, n), { A, g } = banks(blk, w1, w2), sx = i => A.x + (i - (n - 1) / 2) * (n > 3 ? 3.1 : 3.9), slot = Array(n).fill(null); let L = [], okP = null;
      D.forEach((_, i) => { keep(m.prop(p => { p.ring(0, .1, 0, 1.15, .1, i % 2 ? '#ff9f43' : '#ffffff', { rx: PI / 2, seg: 18 }); }, sx(i), 0, A.z - 6.6, { shadow: false })); keep(m.label(`<div class="CT-place">${i + 1} ${TEN[i % 2 ? w2 : w1][1]}</div>`, () => ({ x: sx(i), y: -.2, z: A.z - 4.4 }), { far: 300, min: .6 })); });
      const ready = () => { const v = slot.every(Boolean); okP.off = !v; okP.pad.g.visible = v; okP.lab.hide = !v; C.trailTo(v ? okP : null); };
      const go = (s, x, z, ms = 420) => { s.px = x; s.pz = z; s.da.move(x, 0, z, ms, 2.2).catch(() => { }); };
      const put = (s, i, ms) => { slot[i] = s; s.lab.hide = true; go(s, sx(i), A.z - 6.6, ms); s.lb.hide = false; }, back = s => { const i = slot.indexOf(s); if (i >= 0) slot[i] = null; s.lab.hide = false; s.lb.hide = true; go(s, s.x, s.z); };
      const home = () => { const sp = G.shuffle(L.map(s => s.x)); L.forEach((s, i) => { s.to(sp[i], s.z); back(s); }); ready(); };
      await m.make({
        key: `luot-${id}-${n}`, label: `Xếp ${n} lượt nói: ${D[0][1]}`, at: blk, okAt: [9.3, 4.6], shot: { x: 0, z: -2, y: 1.6, dist: 23, pitch: .56 },
        build(api) { const w = n > 3 ? 5.2 : 6, xs = G.shuffle(D.map((_, i) => (i - (n - 1) / 2) * w)); L = D.map(([e, t], i) => { const s = api.pad(xs[i], 1.3, `${e}<small>${loiHtml(t)}</small>`, async s => { if (!await dung(s)) return; const k = slot.indexOf(s); if (k >= 0) { await m.nap(500); if (hyp(me.x - s.x, me.z - s.z) < s.r && me.v < 1) { back(s); ready(); } return; } put(s, slot.indexOf(null)); ready(); await m.say(t, 'khach'); }, { cls: 'item lh', y: 2.2 }); s.i = i; s.da = m.prop(p => stone(p), s.x, .2, s.z, { shadow: false }); s.lb = m.label(`<div class="CT-c item">${e}</div>`, () => ({ x: s.px, y: 1.5, z: s.pz }), { far: 300, min: .6, max: .9 }); s.lb.hide = true; s.px = s.x; s.pz = s.z; return s; }); },
        check() { const i = slot.findIndex((s, i) => !s || s.i !== i); return i < 0 || { i, s: slot[i] || L[i] }; }, reset: home, wrong() { home(); L.forEach((s, i) => put(s, (i + 1) % n)); ready(); },
        async solve(fast) { home(); for (let i = 0; i < n; i++) { put(L[i], i); if (!fast) { G.sfx('pop'); await m.say(D[i][1], 'khach'); } } ready(); },
        ask: async re => { if (!okP) { okP = C.W.pads[C.W.pads.length - 1]; ready(); } await m.say(re ? P.order : [S.stone, P.order]); },
        explain: r => { const y = r.s.da.g.position.y; m.tween(900, u => { r.s.da.g.position.y = y + Math.abs(sin(u * PI * 2)) * .9; }).catch(() => { }); return m.say([D[r.s.i][1], P.turn, ...(r.i ? [D[r.i - 1][1], P.next] : [P.first])]); }, brief: P.turn,
        after: async () => { for (let i = 0; i < n; i++) { const s = L[i], k = g[i % 2]; m.tween(500, u => { s.da.g.position.y = .14 + sin(u * PI) * .7; }).catch(() => { }); await tell(k, D[i][1]); } await Promise.all([g[0].to(A.x - 1, A.z - 6.6), g[1].to(A.x + 1, A.z - 6.6)]); g.forEach(x => { x.y = .5; x.anim = 'cheer'; }); await m.say(P.yay); },
      });
      L.forEach(s => { s.da.remove(); s.lb.remove(); }); g.forEach(x => { x.anim = 'idle'; });
    };
    // ĐƯA QUA ĐƯA LẠI: các lá thư tự giới thiệu, rồi bé gọi từng lá tới lượt, thư bay sang đúng người nói
    const luot = async (id, n, blk) => {
      const [w1, w2, all] = DIA[id], D = all.slice(0, n), { A, g } = banks(blk, w1, w2, 10.4);
      const intro = async () => { for (const s of C.W.pads.filter(s => s.o.lt)) { s.cls('glow', true); await m.say(s.o.t, 'khach'); s.cls('glow', false); } };
      await m.order({
        gap: 5.3, key: `luot-${id}-${n}`, label: `Xếp ${n} lượt nói: ${D[0][1]}`, at: blk, shot: { x: A.x, z: A.z - 1.6, y: 1.6, yaw: 0, dist: 22, pitch: .54 }, items: D.map(([e, t], i) => ({ pos: i, lt: 1, t, cls: 'lh', html: `${e}<small>${loiHtml(t)}</small>`, build: p => p.at(0, .15, 0, 0, () => thu(p, HUE[i])), y: 3 })),
        ask: async re => { if (!re) await m.say(S.meet); await intro(); await m.say(P.order); }, explain: (o, k) => m.say([o.t, P.turn, ...(k ? [D[k - 1][1], P.next] : [P.first])]), brief: P.turn,
        placed: async (o, k) => { const s = C.W.pads.find(s => s.o === o), t = g[k % 2]; if (s) { s.lab.hide = true; await s.pad.move(t.x, 4.2, t.z, 550, 2); s.pad.g.visible = false; } G.sfx('star'); await tell(t, o.t); },
        after: async () => { g.forEach(x => { x.anim = 'cheer'; }); await m.say(P.yay); },
      }); g.forEach(x => { x.anim = 'idle'; });
    };

    // ---- ĐI CÙNG BẠN: nghe từng chặng dọc đường, chặng cuối nghe ở sân rồi mới đáp
    const nghe = async (id, blk) => {
      const [w, parts, em, ans, hint] = TALK[id], A = at(blk), old = bay.splice(0), g = guest(w, me.x + 2.4, me.z - .5), goc = gocPho(khuGan(), A);
      let bub = null; const show = i => { if (bub) bub.remove(); bub = m.label(`<div class="CT-c item">${em[i]}</div>`, () => ({ x: g.x + 2.5, y: 3.2, z: g.z }), { far: 60 }); };
      g.sad = id === 'nga'; if (g.sad) g.v = 6;
      for (let i = 0; i < 2; i++) {
        const p = goc[i]; g.to(p.x + 1.6, p.z, g.sad ? 6 : 8).catch(() => { }); await m.go(p, { say: i ? null : S.walk, icon: '👂', r: 2.6 }); if (!i) sweep(old);
        while (g.pts) await m.nap(120); g.yaw = Math.atan2(me.x - g.x, me.z - g.z); await scene({ x: g.x, z: g.z, dist: 11, pitch: .32 }, async () => { show(i); G.sfx('pop'); await tell(g, parts[i]); });
      }
      if (bub) bub.remove(); bub = null; g.to(A.x + GX, A.z + GZ, 9).catch(() => { }); await m.go(blk, { icon: '👂' }); while (g.pts) await m.nap(120);
      let gift = null; const ear = { n: 2, last: parts[2], show: () => show(2) };
      await dua({
        key: 'nghe-het-' + id, label: 'Nghe bạn nói hết rồi đáp: ' + parts[2], at: blk, g, sad: g.sad, ear, opts: ans.slice(0, lv === 1 ? 2 : 3).map(([e, t]) => ({ e, t })), why: () => [P.notyet, hint],
        ask: async re => { if (ear.n < 3) return m.say(re ? [...parts.slice(0, 2), P.listen] : P.listen); await tell(g, parts); await m.say(P.reply); },
        joy: async () => { if (bub) bub.remove(); const x = g.x - 3.4, z = g.z; if (id === 'voi') { gift = keep(mover(() => { }, x, z)); const v = C.villager({ kind: 'cat' }); gift.g.add(v.g); const off = tick(t => v.pose('cheer', t)), rm = gift.remove; gift.remove = () => { off(); rm(); }; G.sfx('pop'); await gift.hop(1.4, 600); }
          if (id === 'xe') { gift = keep(m.prop(p => p.at(0, 0, 0, PI / 2, q => { for (const s of [-.95, .95]) q.ring(0, .7, s, .62, .1, '#3a3550', { ry: PI / 2, seg: 16 }); q.box(0, .65, -.5, .13, .13, 1, '#ff5d5d'); q.box(0, 1.35, .05, .13, .13, 1.3, '#ff5d5d'); q.box(0, .7, -.1, .13, 1, .13, '#ff5d5d'); q.box(0, .7, .85, .13, 1.2, .13, '#ff5d5d'); q.box(0, 1.85, .8, 1, .12, .12, '#3a3550'); q.soft(0, 1.65, -.2, .4, .2, .7, '#6b4a35', { b: .08 }); }), x, 4, z)); await gift.move(x, 0, z, 700); }
          if (id === 'nga') { gift = keep(m.prop(p => p.bench(0, 0), g.x, 4, g.z)); gift.move(g.x, 0, g.z - .9, 600).catch(() => { }); g.sad = false; g.y = .1; await m.nap(700); } },
      });
      if (bub) bub.remove(); return g;
    };

    // ---- CHUYỆN VUI: lá thư cộc lốc "Này!" chạy lung tung từ sân này sang sân kia
    let runner = null; const duoi = async blk => {
      const A = at(blk), h = { x: me.x - 3, z: me.z - 3 }, goc = gocPho(khuGan(), A); runner = mover(p => { p.at(0, 0, 0, 0, () => thu(p, '#ff9a7a', true), 1.2); }, h.x, h.z, { hop: true }); runner.name(RUDE, 2.6, 'CT-c item'); runner.v = 13;
      await scene({ x: h.x + 1, z: h.z, dist: 12, yaw: C.openYaw(h.x, h.z, 12, 0, .34) }, async () => { runner.hop(2, 600).catch(() => { }); await tell(null, RUDE); await m.say(S.run); });
      const pts = [goc[1], { x: A.x + 7, z: A.z + 4 }, { x: A.x - 4, z: A.z + 1 }];
      for (let i = 0; i < 3; i++) { runner.to(pts[i].x, pts[i].z, 13).catch(() => { }); await m.go(pts[i], { say: i ? null : S.chase, icon: '💨', r: 2.8 }); while (runner.pts) await m.nap(100); if (i < 2) { G.sfx('pop'); await runner.hop(1.8, 380); } }
      await scene({ x: runner.x, z: runner.z, dist: 11 }, async () => { m.walk(runner.x + 3.4, runner.z + 1.2).catch(() => { }); await m.tween(700, u => { runner.g.rotation.y = u * 4 * PI; }); await m.say(S.got); if (lv < 3) { await m.say(P.call); await ngoan(FIX.nuoc[3]); } });
      if (lv < 3) nep(A);
    };
    const nep = A => { runner.tag.hide = true; runner.to(A.x - 11.6, A.z + 5.4, 7).catch(() => { }); };                  // thư ngoan đứng bên lề xem bé làm
    const ngoan = async t => { const x = runner.x, z = runner.z; runner.remove(); G.sfx('star'); runner = mover(p => { p.at(0, 0, 0, 0, () => { thu(p, '#ffc1d6'); heart(p, .62, 1.55, .1, .6); }, 1.2); }, x, z, { hop: true }); runner.name('💗', 2.7); runner.hop(1.6, 700).catch(() => { }); await tell(null, t); };

    // ---- SỬA LỜI: đoàn thư ba toa, đổi toa đầu và toa cuối
    const sua = async (id, blk) => {
      const [w, call, mid, whole] = FIX[id], A = at(blk), old = bay.splice(0), g = guest(w, A.x + 9.6, A.z - 4.6), T = [[call, RUDE], [mid], [SOFT, FAST]], cur = [1, 0, 1], X = [-9.6, -2, 5.6]; sweep(old); g.sad = true; runner.g.visible = false; if (runner.tag) runner.tag.hide = true; let pads = [];
      const toa = X.map((x, k) => { const r = [0, 1].slice(0, T[k].length).map(i => keep(m.prop(p => { p.soft(0, .5, 0, k === 1 ? 5.4 : 3.2, 1.5, 1, i ? '#ff9a7a' : ['#ffc1d6', '#cfe8ff', '#ffc1d6'][k], { b: .2 }); for (const s of [-1, 1]) { p.cyl(s * (k === 1 ? 1.8 : 1), .4, .5, .4, .2, '#2b2140', { rx: PI / 2, seg: 12 }); p.ball(s * .36, 1.4, .52, .13, '#2b2140', { seg: 7 }); if (i) p.box(s * .36, 1.62, .56, .4, .08, .06, '#2b2140', { rz: s * .45 }); } p.ball(0, 1, .5, .16, '#b8324a', { seg: 8, sy: i ? 1 : .6, sz: .3 }); if (k < 2) p.box(k === 1 ? 3.1 : 2, .6, 0, 1.2, .16, .2, '#7a5236'); }, A.x + x, 0, A.z - 5.6, { sr: 1.6 }))); keep(m.label(G.el('div', 'CT-c item lhw', ''), () => ({ x: A.x + x, y: 2.8, z: A.z - 5.6 }), { far: 300, ref: 21, max: .86 })); r.lb = bay[bay.length - 1].el.firstChild; return r; });
      const show = () => { toa.forEach((r, k) => { r.forEach((o, i) => { o.g.visible = cur[k] === i; }); r.lb.textContent = T[k][cur[k]]; r.lb.style.background = cur[k] ? '#ffd0c0' : '#fffaf0'; }); pads.forEach(s => { s.lab.el.style.opacity = cur[s.k] === s.i ? .45 : 1; }); }, set = (a, z) => { cur[0] = a; cur[2] = z; show(); };
      await m.make({
        key: 'sua-loi-' + id, label: 'Sửa thành lời hay: ' + whole, at: blk, okAt: [9.4, 3.9], shot: { x: 0, z: -2, y: 1.8, dist: 22, pitch: .5 },
        build(api) { for (const [k, xs] of [[0, [-9.8, -5.4]], [2, [2.2, 6.6]]]) { const o = G.shuffle([0, 1]); o.forEach((i, j) => { const s = api.pad(xs[j], .4, T[k][i], async s => { if (!await dung(s)) return; cur[k] = i; show(); G.sfx('pop'); const c = toa[k][i]; m.tween(400, u => { c.g.position.y = .14 + sin(u * PI) * 1.2; }).catch(() => { }); await m.say(T[k][i], 'khach'); }, { cls: 'item lhw', y: 1.7 }); s.k = k; s.i = i; pads.push(s); }); } show(); },
        check: () => (cur[0] ? { call: 1 } : cur[2] ? { end: 1 } : true), reset() { set(1, 1); g.sad = true; }, wrong() { set(cur.w = cur.w ? 0 : 1, 1); }, async solve(fast) { set(0, 0); if (!fast) await m.say(whole); },
        ask: () => m.say([T[0][cur[0]], mid, T[2][cur[2]], P.fix]), explain: r => m.say(r.call ? [RUDE, P.call] : [FAST, P.soft]), brief: r => m.say(r.call ? P.call : P.soft),
        after: async () => { await love(g); await tell(null, whole); await m.say(P.yay); },
      });
      runner.g.visible = true; await scene({ x: runner.x, z: runner.z, dist: 12 }, () => ngoan(call)); nep(A); g.anim = 'idle';
    };

    // ---- lái xe tới một khu; xuống xe thì xe chạy về trạm
    const lai = async (blk, say) => { const B = C.blocks[blk]; await m.ride('buggy', { say: S.car }); await m.go({ x: B.x, z: B.z + 20 }, { say, icon: '💌' }); const c = me.car; m.unride(); if (c) { C.W.garage = C.W.garage.filter(x => x !== c); C.scene.remove(c.g); C.unshadow(c.g); } };

    // ---- mở: túi thư bật tung, thư nhảy ra sân
    const O = at('post'), kids = [0, 1, 2, 3, 4].map(i => m.prop(p => thu(p, HUE[i % 4]), O.x - 11, 1, O.z - 3.4, { shadow: false }));
    await scene({ x: O.x - 4, z: O.z - 2, dist: 16, pitch: .4 }, async () => { await Promise.all([m.say([S.hi, GOAL[lv - 1]]), ...kids.map(async (r, i) => { await m.nap(i * 160); G.sfx('pop'); await r.move(O.x - 8 + i * 2.6, 0, O.z - 2 + (i % 2) * 1.6, 650, 3); })]); });
    kids.forEach(r => r.remove()); const old3 = some(['ong', 'ba', 'co', 'chu'], 3), D = G.shuffle(Object.keys(DIA));

    if (lv < 3) {
      // chọn cảnh khác khu, khác loại lời
      const all = G.shuffle([...SCENE]), a = all[0], b = all.find(x => x[1] !== a[1] && x[4] !== a[4]), ok = x => ![a, b].some(y => y[1] === x[1] || y[4] === x[4]); let e = all.find(ok), set = [a, b, e];
      if (lv === 1 && !e) set = [SCENE[0], SCENE[1], SCENE[2]].sort(() => Math.random() - .5);
      await whom(lv === 1 ? [old3[0], 'ban'] : old3); if (lv === 2) { sweep(); await cau(D[0], 3, 'post'); }
      let c = await toi(set[0], S.go); await loi(set[0], c);
      if (lv === 1) {
        await duoi(set[1][1]); sweep(); c = canh(set[1]); await loi(set[1], c);
        await nghe(one(['voi', 'xe']), set[2][1]); sweep(); c = canh(set[2]); await loi(set[2], c);
      } else {
        const mid = one(['home', 'library', 'school', 'plaza'].filter(k => k !== set[0][1] && k !== set[1][1])); await duoi(mid); sweep(); await luot(D[1], 3, mid);
        await nghe(one(['voi', 'xe']), set[1][1]); sweep(); c = canh(set[1]); await loi(set[1], c);
      }
      await lai('post', S.back);
    } else {
      // máy ồn: xin cô nói lại
      const g = guest('co', O.x + GX, O.z + GZ), may = keep(m.prop(p => { p.soft(0, .5, 0, 2.6, 1.5, 1.7, '#ffb13d', { b: .25 }); p.cyl(0, 2, 0, .22, 1, '#5b6478'); p.cone(0, 2.6, 0, .7, .7, '#8b9bb0', { rx: PI, seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .8, .5, .8, .5, .3, '#2b2140', { rx: PI / 2, seg: 14 }); p.ball(s * .4, 1.5, .86, .16, '#2b2140', { seg: 8 }); } p.ball(0, 1.05, .84, .28, '#7a2233', { seg: 9, sz: .3 }); }, O.x + 4.4, 0, O.z - 6, { sr: 1.6 })), on = m.label('<div class="CT-c item">🔊💥</div>', () => ({ x: may.x, y: 4, z: may.z }), { far: 80 }); let noisy = true; const off = tick(t => { may.g.rotation.z = noisy ? sin(t * 40) * .05 : 0; may.g.scale.y = noisy ? 1 + sin(t * 31) * .06 : .85; });
      await dua({ key: 'hoi-lai', label: 'Nghe không rõ thì hỏi lại', g, opts: [U('lai', 'co'), { e: '👍', t: P.heard, h: 1 }, U('camon', 'co')], ask: async re => { g.anim = re ? 'idle' : 'talk'; await m.say([P.noisy, P.say]); g.anim = 'idle'; }, why: o => (o.h ? [P.nothear] : [ACT.camon[1], P.nothear]), yes: ACT.lai[1], joy: async () => { noisy = false; on.el.firstChild.textContent = '💤'; await m.nap(500); } });
      on.remove(); await duoi('home'); off(); await sua(one(Object.keys(FIX)), 'home'); sweep(); await cau(D[0], 4, 'home');
      // tới trường: trả lời cô cho đủ câu, rồi chọn giọng nói
      const past = bay.splice(0), Sc = at('school'), [t, e, a, b, d] = FULL[one(Object.keys(FULL))], k = Object.keys(FULL).find(x => FULL[x][0] === t), cog = guest('co', Sc.x + GX, Sc.z + GZ); keep(m.prop(p => { for (const s of [-1, 1]) p.box(s * 1.5, 0, -.1, .16, 3, .16, '#a5703f'); p.box(0, 1.1, 0, 3.6, 2.2, .14, '#2f7d5b'); p.box(0, 1, -.04, 3.9, 2.4, .1, '#c98a4b'); heart(p, 0, 2.1, .12, .9, '#ffffff'); }, Sc.x + GX - 3.8, 0, Sc.z + GZ - 1.2)); cog.name(`${TEN.co[1]} ${TEN.co[0]} ${e}❓`, 3.7);
      await lai('school', S.school); sweep(past);
      await dua({ key: 'du-cau-' + k, label: 'Trả lời đủ câu: ' + t, at: 'school', g: cog, opts: [a, b, d].map(([e, t], i) => ({ e, t, i })), ask: async () => { await tell(cog, t); await m.say(P.full); }, why: o => [o.i === 1 ? P.short : P.notyet], recall: t, joy: async () => { cog.name(`${TEN.co[1]} ${TEN.co[0]}`, 3.7); const r = keep(m.prop(k === 'qua' ? p => { for (let i = 0; i < 7; i++) { const a = PI * (1.12 + i * .127); p.ball(Math.cos(a) * 1.3, 2 + sin(a) * 1.3, 0, i % 6 ? .42 : .22, i % 6 ? '#ffd92e' : '#8a5a34', { seg: 9 }); } } : p => { ['#ff7a6b', '#ffd23f', '#6cb8ff', '#7ed957'].forEach((c, i) => p.soft(i === 3 ? 0 : (i - 1) * 1.05, i === 3 ? 1 : 0, 0, 1, 1, 1, c, { b: .12 })); }, cog.x - 3.6, 5, cog.z + 1.2)); await r.move(r.x, 0, r.z, 700); } });
      sweep(); const IT = { '👶': p => { p.box(0, .3, 0, 2, .3, 1.2, '#ffffff'); for (let i = 0; i < 5; i++) p.box(-.9 + i * .45, .3, -.6, .1, 1, .1, '#ffb3c8'); p.soft(.1, .6, 0, 1.5, .4, 1, '#8fd3ff', { b: .15 }); p.ball(-.6, .95, .1, .36, '#ffdcb8', { seg: 10 }); }, '📚': p => { ['#ff7a6b', '#6cb8ff', '#7ed957', '#ffd23f'].forEach((c, i) => p.box((i % 2) * .15, i * .35, 0, 1.8, .32, 1.2, c)); }, '🙋': p => { p.box(0, 0, 0, 1.4, 1.3, .9, '#c98a4b'); p.box(0, 1.3, 0, 1.7, .12, 1.1, '#e8b06c'); p.cyl(.3, 1.4, .1, .05, .6, '#5b6478', { seg: 6 }); p.ball(.3, 2.05, .1, .2, '#2b2140', { seg: 8 }); }, '🏞️': p => { p.ball(0, 0, 0, 1.2, '#7fce6b', { seg: 12, sy: .8 }); p.cyl(0, .9, 0, .06, 1.2, '#7a5236', { seg: 5 }); p.box(.4, 1.6, 0, .8, .5, .06, '#ff5d7a'); } };
      await m.sort({ key: 'giong-noi', label: 'Nói khẽ hay nói to', at: 'school', gap: 9.5, bins: [{ id: 0, html: '🤫<small>Nói khẽ</small>', color: '#cdb4ff', y: 3.9, build: p => p.at(0, .1, -.3, 0, () => { p.soft(0, 0, 0, 2.2, .7, 1.3, '#b9a2f2', { b: .3 }); p.ball(0, 1.6, 0, .6, '#ffe27a', { seg: 12 }); p.ball(.28, 1.75, .25, .5, '#cdb4ff', { seg: 10 }); }) }, { id: 1, html: '📣<small>Nói to</small>', color: '#ffb98a', y: 3.9, build: p => p.at(-.4, .1, -.3, 1, () => { p.cyl(0, 1.5, -.6, .35, 1.6, '#ff5d5d', { r2: 1.1, rx: PI / 2, seg: 16 }); p.cyl(0, 1.5, 1, 1.12, .12, '#ffffff', { rx: PI / 2, seg: 16 }); p.cyl(0, 0, 0, .2, 1, '#5b6478', { seg: 8 }); }) }],
        items: VOL.map(([e, t, v]) => ({ t, bin: v, build: IT[e], html: `<span class="lhs">${e} ${t}</span>` })), ask: P.vol, show: i => m.say(i.t), explain: i => m.say([i.t, P['v' + i.bin]]), brief: i => m.say(P['v' + i.bin]), placed: async i => { const s = C.W.pads.find(s => s.o.id === i.bin); await m.tween(600, u => { s.pad.g.scale.setScalar(1 + sin(u * PI) * (i.bin ? .35 : -.12)); }); } });
      await nghe('nga', 'plaza'); await m.go('post', { say: S.back, icon: '💌' });
    }

    // ---- kết: cổng Lời Hay sáng đèn, mọi người tới vui
    sweep(); const F = [...helped], lamps = []; m.carry(null); m.freeze(true); m.shot({ x: O.x, z: O.z - 1.5, y: 3, yaw: 0, dist: 21, pitch: .3 });
    const gate = m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 6.4, 0, 0, .4, 6, '#ff8f7a', { seg: 12 }); heart(p, s * 6.4, 6.6, 0, 1.8); } p.box(0, 5, 0, 12.6, .5, .5, '#ff8f7a'); p.sign(0, 5.2, .35, 'TRẠM LỜI HAY', { w: 9, h: 1.7, bg: '#ffd23f', fg: '#2b2140', frame: '#fffaf0' }); }, O.x, -8, O.z - 5, { shadow: false });
    m.walk(O.x, O.z + 2.6).catch(() => { }); const gs = F.map((k, i) => { const g = guest(k, O.x + (i < F.length / 2 ? -14 : 14), O.z + 3, false); g.to(O.x + (i - (F.length - 1) / 2) * 2.6, O.z - 2.2, 8).catch(() => { }); return g; }); if (runner) { runner.remove(); runner = mover(p => { thu(p, '#ffc1d6'); heart(p, .62, 1.55, .1, .6); }, O.x - 3.2, O.z + 1.4); }
    await gate.move(gate.x, 0, gate.z, 1100); G.sfx('win'); for (let i = 0; i < 9; i++) lamps.push(m.prop(p => p.ball(0, 0, 0, .3, ['#ff5d7a', '#fff3b0', '#7ed957'][i % 3], { seg: 8, flat: 1 }), O.x - 5.6 + i * 1.4, 4.75, O.z - 4.5, { shadow: false }));
    tick(t => { lamps.forEach((l, i) => l.g.scale.setScalar(1 + sin(t * 5 + i) * .3)); if (runner) runner.y = Math.abs(sin(t * 5)) * .6; }); while (gs.some(g => g.pts)) await m.nap(120); gs.forEach(g => { g.anim = 'cheer'; }); me.yaw = 0; me.anim = 'cheer';
    for (let i = 0; i < 6; i++) { const h = m.prop(p => heart(p, 0, 0, 0, 1.1, ['#ff5c7a', '#ffb13d', '#ff8fd0'][i % 3]), O.x - 7 + i * 2.8, 1, O.z - 3.5, { shadow: false }); h.move(h.x, 11, h.z, 2600 + i * 200).then(() => h.remove()).catch(() => { }); } await m.say(S.gate); me.anim = 'idle';
  }

  C.mission({
    id: 'c_loihay', thay: 'q_loihay', kid: 'bum', area: 'tv', skill: 'tv.noinghe', title: 'Người đưa lời', icon: '💬', giver: 'npost', levels: 3, total: [5, 6, 6],
    story: (h, s) => `${h} ơi, ${s} ơi! Trạm này cần thật nhiều lời hay. Giúp mình với!`, end: P.end, steps,
    lines: () => [...new Set([
      ...Object.values(P), ...Object.values(S), ...GOAL, ...['chao', 'camon', 'xinloi', 'lai'].map(a => ACT[a][1]), ...['ong', 'ba', 'co', 'chu', 'ban'].flatMap(w => [toWho(w), ...Object.keys(V).map(a => U(a, w).t)]), U('ngu', 'ong').t, U('nho', 'chu').t, U('nho', 'ba').t, U('lai', 'co').t,
      ...SCENE.map(s => s[3]), ...Object.values(TALK).flatMap(t => [...t[1], ...t[3].map(x => x[1]), t[4]]), ...Object.values(DIA).flatMap(d => d[2].map(x => x[1])),
      ...Object.values(FIX).flatMap(f => f.slice(1)), RUDE, FAST, SOFT, ...Object.values(FULL).flatMap(f => [f[0], ...f.slice(2).map(x => x[1])]), ...VOL.map(v => v[1]),
    ])],
  });
})();


// Nhiệm vụ thay bài "Núi Que Tính" (lessons_math.js): đội trưởng bè tre. Hải Ly tha que đi (bớt), đánh rơi que (thêm);
// bé gom mười que thành một bó, lấy thêm cho đủ, rồi mang bè ra suối làm cầu cho Ốc Sên
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', CAM = '#ffb347', XANH = '#8fce5a', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = l => l[Math.floor(Math.random() * l.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

  // ---------- phép tính và lời giảng của trò cũ (giữ nguyên văn)
  const ans = p => p.op === '+' ? p.a + p.b : p.a - p.b, add = (a, b) => ({ op: '+', a, b }), sub = (a, b) => ({ op: '-', a, b });
  const S = {
    hoi: p => `${cap(N[p.a])} ${p.op === '+' ? 'thêm' : 'bớt'} ${N[p.b]} là mấy?`, vay: p => `Vậy ${N[p.a]} ${p.op === '+' ? 'thêm' : 'bớt'} ${N[p.b]} là ${N[ans(p)]}.`,
    co: n => `Con có ${N[n]} que.`, them: n => `Thêm ${N[n]} que.`, bot: n => `Bớt ${N[n]} que, mình đếm lùi nhé.`, xong: n => cap(N[n]) + '!',
    vi: p => `Con biết vì: ${N[p.a]} que, ${p.op === '+' ? 'thêm' : 'bớt'} ${N[p.b]} que${p.op === '-' ? ', đếm lùi:' : ans(p) <= 10 ? ', đếm tiếp:' : '.'}`,
    gop: r => `Gộp mười que thành một bó, còn ${N[r]} que.`, bo: n => `${cap(N[n])} là một bó và ${N[n - 10]} que.`,
    lay: n => `Rồi Hải Ly lấy đi ${N[n]} que.`, can: n => `Bè cần ${N[n]} que.`, tim: n => `Con tìm mọi khúc cầu có đúng ${N[n]} que nhé.`,
  };
  const T = {
    it: 'Con đếm thiếu một que rồi.', du: 'Con đếm thừa một que rồi.', quen: 'Con quên thêm que rồi.', nguoc: 'Mình phải bớt đi, không phải thêm vào.', tiep: 'Mình đếm tiếp nhé.',
    chua: 'Chưa đủ mười que để buộc bó.', nhieu: 'Nhiều que quá rồi.', thieu: 'Còn thiếu que rồi.', mot: 'Một bó là mười que.', buoc: 'Đủ mười que, buộc thành một bó!', dem: 'Mình cùng đếm que tính, rồi con chọn lại nhé.', layDu: 'Con lấy thêm cho đủ nhé.',
    chao: 'Cạp cạp! Tớ là Hải Ly! Cho tớ mượn que nhé!', che: 'Cô phủ lá lên rồi. Con tự tính nhé.', con: 'Bây giờ còn mấy que?', roi: 'Ối, que rơi hết rồi! Tớ chạy đây!', gom: 'Con gom đúng mười que thành một bó nhé.',
    di: 'Con mang bè ra suối ở công viên nhé.', go: 'Cậu bước lên các khúc gỗ mang số giúp tớ nhé!',
    lo1: 'Tớ đắp cầu cho Ốc Sên sang thăm bà đấy.', lo2: 'Tớ lấy que mà chưa hỏi. Tớ xin lỗi nhé!', ho: 'Cầu còn hở ba chỗ.', oc: 'Tớ mang cả nhà đi thăm bà đây!', ba: 'Bà ơi, cháu tới rồi!', ban: 'Cạp cạp! Từ giờ mình là bạn cùng đội nhé!',
  };
  // con quái của bài: Hải Ly ôm bó que vừa mượn
  const quai = p => {
    const N1 = '#9a623a', N2 = '#5b3a22', K = '#e8c39a';
    for (const s of [-1, 1]) {
      p.ball(s * .3, .14, .14, .28, N2, { seg: 5, sy: .5, sz: 1.3 }); p.cyl(s * .5, 1.94, -.1, .17, .12, N1, { seg: 6, rx: PI / 2 }); p.ball(s * .23, 1.7, .5, .17, '#fff', { seg: 5 }); p.cyl(s * .21, 1.7, .63, .085, .05, INK, { seg: 7, rx: PI / 2 });
      p.box(s * .08, 1.06, .72, .14, .24, .06, '#fff', { flat: 1 }); p.cyl(s * .56, .84, .12, .13, .6, N1, { seg: 6, rx: PI / 2 - .2 });
    }
    p.ball(0, .72, 0, .62, N1, { seg: 8 }); p.ball(0, .72, .27, .47, K, { seg: 7 }); p.ball(0, 1.6, .04, .6, N1, { seg: 10, sy: .92 }); p.ball(0, 1.38, .5, .32, K, { seg: 7, sy: .62, sz: .85 }); p.box(0, 1.46, .76, .2, .12, .1, INK, { flat: 1 });
    p.ball(0, .3, -.85, .42, N2, { seg: 5, sy: .25, sz: 1.5 }); p.cyl(0, 1.08, 0, .5, .14, '#ff5d5d', { seg: 9 }); p.ball(0, 1.96, 0, .52, '#ffd23f', { seg: 7, sy: .8 }); p.cyl(0, 1.94, .06, .64, .07, '#ffd23f', { seg: 10 });
    for (const [y, c] of [[.72, CAM], [.92, XANH]]) p.cyl(-.85, y, .74, .1, 1.7, c, { seg: 6, rz: -PI / 2 });
  };
  const story = h => [`${h} ơi, cô làm bè tre mà que cứ biến mất!`, 'Con làm đội trưởng bè tre giúp cô nhé?'], end = 'Cám ơn đội trưởng bè tre! Cả phố có cây cầu mới rồi.';

  // ---------- kho câu ba mức. Kho lớn hơn số câu cần
  const POOL = {
    1: { tha: [[5, 2], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2], [8, 3]].map(v => sub(...v)), gom: [[7, 4], [8, 3], [7, 5], [8, 4]].map(v => add(...v)), du: [[4, 2], [3, 3], [5, 2], [4, 3], [5, 3], [6, 2]].map(v => add(...v)),
      buoc: [3, 4, 5, 6, 7].map(a => add(a, 3)), cau: { 6: [[2, 4], [3, 3], [4, 2], [5, 1]], 8: [[4, 4], [5, 3], [6, 2], [7, 1]] }, lech: { 6: [[3, 2], [4, 1], [4, 3], [5, 2], [3, 4]], 8: [[4, 3], [5, 2], [5, 4], [6, 3], [6, 1]] } },
    2: { tha: [[8, 3], [8, 4], [9, 3], [9, 4], [10, 3], [10, 4]].map(v => sub(...v)), gom: [[6, 7], [6, 8], [7, 5], [7, 6], [7, 7], [8, 4], [8, 5], [8, 6]].map(v => add(...v)), du: [[6, 4], [7, 3], [8, 2], [8, 4], [9, 3]].map(v => add(...v)),
      buoc: [[7, 3], [7, 4], [8, 3], [8, 4], [9, 4], [10, 4]].map(v => sub(...v)), cau: { 10: [[6, 4], [7, 3], [8, 2], [9, 1]] }, lech: { 10: [[5, 4], [6, 3], [7, 2], [7, 4], [8, 3], [9, 2]] } },
    3: { tha: [[5, 3, 2], [6, 3, 4], [7, 3, 2], [5, 4, 3], [6, 4, 3], [7, 2, 4], [8, 2, 4]], gom: [[7, 8], [6, 9], [7, 9], [8, 8], [8, 9], [8, 10]].map(v => add(...v)), du: [[9, 6], [8, 7], [10, 6], [9, 7], [10, 5]].map(v => add(...v)),
      buoc: [[7, 4], [8, 4], [9, 4], [10, 4]].map(v => add(...v)), cau: { 15: [[6, 9], [7, 8], [8, 7], [9, 6], [10, 5]], 16: [[6, 10], [7, 9], [8, 8], [9, 7], [10, 6]] }, lech: { 15: [[8, 6], [9, 5], [10, 4], [8, 8], [9, 7], [10, 6]], 16: [[9, 6], [8, 7], [10, 5], [8, 9], [9, 8], [10, 7]] } },
  };
  // nhiễu của trò cũ: thiếu một, thừa một, quên thêm, bớt mà lại thêm
  const wrongs = p => { const r = ans(p), plus = p.op === '+', c = [[r - 1, r + 1], [r - 1, plus ? p.a : r - 2, r - 2], [r + 1, plus ? r + 2 : p.a + p.b]][(p.a + p.b * 2) % 3]; return [...new Set([...c, r + 1, r - 1, r + 2])].filter(x => x >= 1 && x <= 20 && x !== r).slice(0, 2); };
  const why = (p, v) => { const r = ans(p); return v === r - 1 ? [T.it] : v === r + 1 ? [T.du] : p.op === '+' && v === p.a ? [T.quen] : p.op === '-' && v === p.a + p.b ? [T.nguoc] : [T.dem]; };

  // ---------- hình vẽ
  const que = c => p => { p.cyl(0, 0, 0, .17, 1.45, c, { seg: 8, flat: 1 }); p.cyl(0, 1.4, 0, .185, .26, '#ff5d5d', { seg: 8 }); };
  const queNam = c => p => { p.cyl(-.95, .26, 0, .24, 1.8, c, { seg: 9, rz: -PI / 2 }); p.cyl(.8, .26, 0, .26, .32, '#ff5d5d', { seg: 9, rz: -PI / 2 }); };
  const ICON = '<svg viewBox="0 0 24 60" style="width:16px;height:40px;display:block"><rect x="4" y="4" width="16" height="52" rx="7" fill="#8fce5a" stroke="#2b2140" stroke-width="4"/><path d="M5 17V11Q5 5 12 5Q19 5 19 11V17Z" fill="#ff5d5d"/></svg>';
  const boQue = p => { for (let i = 0; i < 10; i++) { const a = i * PI / 4, r = i < 8 ? .52 : .17, s = i === 8 ? -1 : 1; p.at(i < 8 ? Math.cos(a) * r : s * r, 0, i < 8 ? Math.sin(a) * r : 0, 0, que(CAM)); } for (const y of [.42, 1]) p.ring(0, y, 0, .74, .09, '#ff3d7f', { rx: PI / 2, seg: 16 }); for (const s of [-1, 1]) p.ball(s * .2, 1, .84, .17, '#ff3d7f', { seg: 7, sy: .6, rz: s * .5 }); };
  // tấm bè nhỏ: a que cam và b que xanh nằm cạnh nhau, mỗi hàng năm que
  const tam = (a, b) => p => { const n = a + b, rows = Math.ceil(n / 5), L = 2.9 / rows; p.box(0, 0, 0, 2.7, .22, 3.1, '#8a5a34'); for (let i = 0; i < n; i++) { const c = i % 5, j = Math.floor(i / 5); p.cyl((c - 2) * .5, .36, -1.45 + j * L + .06, .18, L - .32, i < a ? CAM : XANH, { seg: 8, rx: PI / 2 }); } };
  const be = n => p => { const w = 3.2 / n; for (let i = 0; i < n; i++) p.cyl(-1.6 + (i + .5) * w, .2, -1.1, w * .48, 2.2, i % 2 ? '#ffc46b' : CAM, { seg: 7, rx: PI / 2 }); for (const z of [-.7, .7]) p.box(0, .1, z, 3.4, .28 + w * .3, .16, '#ff3d7f'); };
  const la = w => p => { p.roof(0, 0, 0, 2.1, 2.35, w, '#4aa84e', { ry: PI / 2, top: '#8edb6a' }); p.cyl(-w / 2 - .5, 2.29, 0, .11, w + 1, '#d4f3a8', { seg: 6, rz: -PI / 2 }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.box(-w / 2 + (i + .5) * w / 5, .4, s * .89, .1, 1.65, .06, '#d4f3a8', { rx: -s * .42, flat: 1 }); };
  const suoi = p => { p.box(0, 0, 0, 34, .1, 5.2, '#ecd49a', { flat: 1 }); p.box(0, .02, 0, 34, .14, 4.4, '#48bdea', { flat: 1 }); p.part(0, .17, 0, q => { for (let i = 0; i < 16; i++) q.box(-15.5 + i * 2, 0, (i * 7 % 5 - 2) * .8, 1.1, .02, .12, '#c9f0ff', { flat: 1 }); }, (g, t) => { g.position.x = Math.sin(t * .8) * .7; }); };
  const HAILY = { kind: 'bear', color: '#9a623a', belly: '#e8c39a', shoes: '#5b3a22', hat: 'hard', hatColor: '#ffd23f', s: .95,
    extraBody(p) { p.ball(0, .42, -1.05, .5, '#5b3a22', { seg: 12, sy: .22, sz: 1.55, rx: .2 }); for (let i = 0; i < 3; i++) p.box(0, .56 + i * .09, -.75 - i * .38, .72, .03, .05, '#8a5a34', { rx: .2, flat: 1 }); p.ring(0, 1.45, 0, .4, .1, '#ff5d5d', { rx: PI / 2, seg: 14 }); },
    extraHead(p) { for (const s of [-1, 1]) { p.box(s * .1, .04, .66, .18, .32, .07, '#ffffff', { flat: 1 }); p.ball(s * .22, .37, .55, .2, '#e8c39a', { seg: 8, sz: .6 }); } p.box(0, .04, .7, .025, .32, .03, INK, { flat: 1 }); p.ball(0, .52, .74, .13, INK, { seg: 8, sy: .75 }); } };
  // ốc sên cõng cả ngôi nhà, đầu hướng +z
  const oc = (c, nha, old) => p => {
    p.ball(0, .28, .1, .5, c, { seg: 12, sy: .55, sz: 2.5 }); p.ball(0, .85, 1.05, .42, c, { seg: 12, sy: 1.2 }); p.ball(0, 1.05, -.35, .95, nha, { seg: 14, sz: .95 }); p.ring(.88, 1.05, -.35, .45, .09, '#fffaf0', { ry: PI / 2, seg: 14 }); p.ring(-.88, 1.05, -.35, .45, .09, '#fffaf0', { ry: PI / 2, seg: 14 });
    p.cone(0, 1.75, -.35, .85, .75, '#ff7a6b', { seg: 10 }); p.box(0, .7, .5, .42, .62, .12, '#8a5a34');
    for (const s of [-1, 1]) { p.cyl(s * .2, 1.2, 1.1, .06, .6, c, { seg: 6 }); p.ball(s * .2, 1.85, 1.12, .17, '#fff', { seg: 9 }); p.ball(s * .2, 1.85, 1.26, .085, INK, { seg: 7 }); p.ball(s * .27, .78, 1.38, .09, '#ff9fb2', { seg: 6, sz: .5 }); if (old) p.ring(s * .2, 1.85, 1.28, .2, .03, '#8a5a34', { seg: 12 }); }
    p.box(0, .72, 1.45, .22, .05, .05, '#a8434f');
  };

  async function steps(m, lv) {
    const B = C.blocks.market, Q = C.blocks.park, D = POOL[lv], P = C.player, bx = B.x, bz = B.z + 8, qx = Q.x, qz = Q.z + 8, quiet = p => { p.catch(() => { }); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 1.8, dist: 14, pitch: .34, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const guest = (look, x, z) => { const r = m.prop(() => { }, x, 0, z), v = C.villager(look), k = t => v.pose(r.anim, t); r.g.add(v.g); r.anim = 'idle'; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); r.go = async (tx, tz, ms = 900) => { r.anim = 'walk'; r.g.rotation.y = Math.atan2(tx - r.x, tz - r.z); await r.move(tx, 0, tz, ms); r.g.rotation.y = 0; r.anim = 'idle'; }; return r; };
    const tell = async (l, g) => { g.anim = 'talk'; try { await m.say(l, 'haily'); } finally { g.anim = 'idle'; } };
    // giá cắm que: đứng thành hàng, cách ra sau mỗi năm que. mo: vẽ cả lỗ trống
    const gia = (cx, cz, n, mo) => {
      const w = Math.min(.8, 11 / n), tot = (n - 1) * w + Math.floor((n - 1) / 5) * .6, px = i => cx - tot / 2 + i * w + Math.floor(i / 5) * .6, r = { l: [], px, cz };
      const base = m.prop(p => { p.box(0, 0, 0, tot + 1, .28, .8, '#a86f42', { top: '#d99a55' }); if (mo) for (let i = 0; i < n; i++) p.cyl(px(i) - cx, .27, 0, .22, .05, '#5b3a22', { seg: 10, flat: 1 }); }, cx, 0, cz, { shadow: false });
      r.put = (c, i = r.l.length) => { const s = m.prop(que(c), px(i), .16, cz, { shadow: false }); r.l.push(s); return s; }; r.set = (n2, c = CAM, n1 = n2) => { r.empty(); while (r.l.length < n2) r.put(r.l.length < n1 ? c : XANH); }; r.empty = () => r.l.splice(0).forEach(s => s.remove()); r.clear = () => { r.empty(); base.remove(); }; return r;
    };
    // Hải Ly chỉ có mặt trong hoạt cảnh: lui() trước khi hỏi, hien() khi diễn tiếp (lúc hỏi đã có con quái của khung)
    const lui = async (x, z, ms = 900) => { await hl.go(x, z, ms); hl.g.visible = false; }, hien = () => { hl.g.visible = true; };
    const hop = s => { G.sfx('pop'); return s.move(s.x, .16, s.z, 300, .7); };

    // ---- 1. HẢI LY THA QUE: bớt từng cái. Mức 2, 3 có lá phủ nên phải tính; mức 3 thêm rồi mới bớt
    let hl = guest(HAILY, bx - 13, bz - 2.4), p1, them = 0; if (lv < 3) p1 = pick(D.tha); else { const v = pick(D.tha); them = v[1]; p1 = sub(v[0] + v[1], v[2]); }
    const a0 = p1.a - them, R1 = gia(bx - 1.2, bz + 1.2, p1.a), HX = bx + 9.4, HZ = bz + .3, loot = []; let tarp = null; R1.set(a0);
    const uncover = async () => { if (!tarp) return; const t = tarp; tarp = null; await t.move(t.x, 9, t.z - 5, 500); t.remove(); };
    const tha = async (ms, hai) => { const s = R1.l.pop(); if (hai) await hl.go(s.x + .9, bz, ms); G.sfx('pop'); const i = loot.length; loot.push(s); await Promise.all([hai && hl.go(HX, HZ, ms), s.move(HX - 2.1 + i * .5, 0, HZ + 1.5, ms, 1.2)]); };
    const back = () => { loot.splice(0).forEach(s => s.remove()); R1.set(p1.a, CAM, a0); };
    // làm lại chậm cho bé thấy, vừa bớt vừa đếm lùi
    const demLui = async () => { for (let k = 1; k <= p1.b; k++) { await tha(300); await m.say(N[p1.a - k]); } };
    await scene({ x: bx + 1, z: bz - .5, dist: 21, pitch: .4 }, async () => { await hl.go(bx - 4, bz - 1.2, 1500); await tell(T.chao, hl); quiet(m.walk(bx, bz + 4.4)); await hl.go(HX, HZ, 1100); await m.say(S.co(a0));
      if (lv > 1) { G.sfx('pop'); tarp = m.prop(la(9.6), R1.px((p1.a - 1) / 2), 6, bz + 1.2, { shadow: false }); await tarp.move(tarp.x, 0, tarp.z, 500); await m.say(T.che); }
      if (them) { const talk = m.say(S.them(them)); quiet(talk); for (let i = 0; i < them; i++) { const s = R1.put(XANH), x = s.x; s.g.position.x = s.x = HX - 2; await s.move(x, .16, s.z, 420, 2.2); G.sfx('pop'); } await talk; }
      const talk = lv > 2 ? m.say(S.lay(p1.b)) : null; if (talk) quiet(talk); for (let i = 0; i < p1.b; i++) await tha(420, true); await talk; await lui(bx + 17, bz - 2); });
    let giang = false;
    await m.choose({ key: lv < 3 ? `${p1.a}-${p1.b}` : `${a0}+${them}-${p1.b}`, label: lv < 3 ? `${p1.a} − ${p1.b}` : `${a0} + ${them} − ${p1.b}`, skill: 'toan.tru', gap: 6, shot: { dist: 21 }, options: [ans(p1), ...wrongs(p1)].map(v => ({ ok: v === ans(p1), v, html: `<span style="font-size:80px">${v}</span>` })),
      ask: again => m.say(lv < 3 ? S.hoi(p1) : again ? [S.co(a0), S.them(them), S.lay(p1.b), T.con] : T.con),
      explain: async o => { await uncover(); giang = true; await m.say(why(p1, o.v)); back(); if (them) await m.say(S.vay(add(a0, them))); await m.say(S.vi(p1)); await demLui(); await m.say(S.vay(p1)); }, brief: () => S.vay(p1),
      after: async () => { if (giang) return m.say(S.xong(ans(p1))); await uncover(); back(); if (them) await m.say(S.vay(add(a0, them))); await m.say(S.vi(p1)); await demLui(); await m.say(S.xong(ans(p1))); } });

    // ---- 2. GOM MƯỜI QUE THÀNH MỘT BÓ: que trong giá, que Hải Ly đánh rơi dưới đất
    const p2 = pick(D.gom); await scene({ x: bx + 5, z: bz }, async () => { hien(); await hl.go(HX, HZ, 700); hl.anim = 'cheer'; await tell(T.roi, hl); loot.splice(0).forEach(s => s.remove()); R1.clear(); await lui(bx + 17, bz - 2); });
    const R2 = gia(bx, bz - 6.6, 10, true), roi = [], lay = []; R2.set(p2.a); const num = lv === 1 ? m.label('<div class="CT-c item"></div>', { x: bx - 6.2, y: 1.2, z: bz - 6.6 }, { far: 300, ref: 20, max: 1 }) : null;
    const show = () => { if (num) num.el.firstChild.textContent = p2.a + lay.length; }; show();
    const gomQue = s => { const i = p2.a + lay.length; s.off = true; lay.push(s); s.q = m.prop(que(XANH), s.hx, 0, s.hz, { shadow: false }); s.pad.g.visible = false; show(); return s.q.move(i < 10 ? R2.px(i) : R2.px(9) + 1.2 + (i - 10) * .7, .16, bz - 6.6, 420, 2.4); };
    const nha = () => { const s = lay.pop(); if (!s) return; s.q.remove(); s.off = false; s.armed = true; s.pad.g.visible = true; show(); }, nhaHet = () => { while (lay.length) nha(); }, gomToi = n => { nhaHet(); roi.slice(0, n - p2.a).forEach(s => quiet(gomQue(s))); };
    await m.make({ key: `bo-${p2.a}-${p2.b}`, label: `Gom ${p2.a} que và ${p2.b} que thành một bó mười`, shot: { y: 1.6, z: -.8, dist: 24, pitch: .62 },
      build: api => { for (let i = 0; i < p2.b; i++) { const j = Math.floor(i / 5), n = Math.min(5, p2.b - j * 5), x = (i % 5 - (n - 1) / 2) * 3.8, z = j ? .9 : -2.7, s = api.pad(x, z, '', gomQue, { build: p => p.at(0, 0, 0, (i * 5 % 7 - 3) * .13, queNam(XANH)), pad: false, r: 1.4 }); s.hx = s.x; s.hz = s.z; roi.push(s); } api.pad(-10, 4, '↩️', nha, { color: '#ffb98a' }); },
      check: () => p2.a + lay.length === 10 || { n: p2.a + lay.length }, reset: nhaHet, wrong: () => gomToi(p2.a === 8 && Math.random() < .5 ? 11 : 9), solve: async fast => { if (fast) return gomToi(10); nhaHet(); for (const s of roi.slice(0, 10 - p2.a)) { await gomQue(s); await m.say(N[p2.a + lay.length]); } },
      ask: [S.co(p2.a), T.gom], explain: r => [S.co(r.n), r.n < 10 ? T.chua : T.nhieu, T.mot], brief: r => S.co(r.n),
      after: async () => { const l = [...R2.l, ...lay.map(s => s.q)]; G.sfx('star'); await Promise.all(l.map((s, i) => s.move(bx + Math.cos(i * .628) * .45, .16, bz - 6.6 + Math.sin(i * .628) * .45, 600, .5))); l.forEach(s => { s.g.visible = false; }); const b = m.prop(boQue, bx, .16, bz - 6.6, { shadow: false }); m.shot({ x: bx, z: bz - 3.5, y: 1.4, yaw: 0, dist: 17, pitch: .5 }); quiet(b.move(b.x, .16, b.z, 500, 1.4)); await m.say(T.buoc); await m.say(S.gop(ans(p2) - 10)); b.remove(); lay.forEach(s => s.q.remove()); } });
    R2.clear(); if (num) num.remove();

    // ---- 3. (mức 2, 3) một bó và mấy que lẻ là bao nhiêu
    if (lv > 1) {
      const le = ans(p2) - 10, bo = m.prop(boQue, bx - 3.6, .16, bz + .9, { shadow: false }), R3 = gia(bx + 1.8, bz + .9, le); R3.set(le, XANH);
      await m.choose({ key: `${p2.a}+${p2.b}`, label: `${p2.a} + ${p2.b}`, gap: 6, shot: { dist: 20 }, options: [ans(p2), ...wrongs(p2)].map(v => ({ ok: v === ans(p2), v, html: `<span style="font-size:80px">${v}</span>` })), ask: S.hoi(p2),
        explain: async o => { await m.say(why(p2, o.v)); quiet(bo.move(bo.x, .16, bo.z, 500, 1)); await m.say(S.gop(le)); for (let i = 0; i < le; i++) { quiet(hop(R3.l[i])); await m.say(N[11 + i]); } }, brief: () => S.vay(p2),
        after: async () => { await m.say(S.vi(p2)); await m.say(S.bo(ans(p2))); } });
      bo.remove(); R3.clear();
    }

    // ---- 4. LẤY THÊM CHO ĐỦ BÈ
    const p4 = pick(D.du.filter(p => p.a !== p2.a || p.b !== p2.b)), t4 = ans(p4), R4 = gia(bx, bz - 7.9, t4, lv === 1); R4.set(p4.a);
    const tag = m.label(`<div class="CT-c item" style="font-size:50px">${lv === 1 ? `🛶 ${t4}` : `${p4.a} + ? = ${t4}`}</div>`, { x: bx + (lv === 1 ? 5.4 : 9.8), y: 1.1, z: bz - 7.9 }, { far: 300, ref: 22, max: 1 }), xoa = () => { while (R4.l.length > p4.a) R4.l.pop().remove(); };
    const dat = async g => { for (let i = 0; i < g; i++) { quiet(hop(R4.put(XANH))); await m.nap(200); } };
    await m.count({ key: `du-${p4.a}-${t4}`, label: `${p4.a} + mấy = ${t4}`, n: p4.b, spread: p4.b + 3, item: { icon: ICON, build: queNam(XANH) }, ask: a => m.say(a ? [S.co(p4.a), S.can(t4)] : [S.co(p4.a), S.can(t4), T.layDu]),
      explain: async g => { await dat(g); await m.say([S.co(p4.a + g), g < p4.b ? T.thieu : T.nhieu]); xoa(); }, brief: () => S.vay(p4), after: async () => { await dat(p4.b); await m.say(S.vay(p4)); } });
    tag.remove(); R4.clear();

    // ---- mang bè ra suối ở công viên
    m.prop(suoi, qx, 0, qz - 4, { shadow: false }); hl.remove(); hl = guest(HAILY, qx + 5.4, qz - 7.8); const ocs = m.prop(oc('#ffd9a0', '#8fd3ff'), qx - 3.6, 0, qz - 7.8);
    m.carry({ build: be(t4) }); await m.go('park', { say: T.di, icon: '🛶' }); m.carry(null); const beCo = m.prop(be(t4), qx - 9.6, 0, qz - .3, { shadow: false });
    await scene({ x: qx + 2, z: qz - 5, dist: 15 }, async () => { await tell(T.go, hl); await lui(qx + 17, qz - 8.4, 1100); });

    // ---- 5. BƯỚC LÊN KHÚC GỖ: đếm tiếp hoặc đếm lùi, mỗi bước một que
    const p5 = pick(D.buoc.filter(p => p.op !== p1.op || p.a !== p1.a)), plus = p5.op === '+', so = range(1, p5.b).map(i => p5.a + (plus ? i : -i)), R5 = gia(qx, qz + .9, plus ? ans(p5) : p5.a); R5.set(p5.a);
    await m.order({ key: `buoc-${p5.a}${p5.op}${p5.b}`, label: (plus ? 'Đếm tiếp: ' : 'Đếm lùi: ') + [p5.a, ...so].join(', '), skill: plus ? 'toan.cong' : 'toan.tru', at: 'park', items: [...so.map((v, i) => ({ v, pos: i })), ...(lv > 1 ? [{ v: p5.a + (plus ? -1 : 1) }] : [])].map(o => ({ ...o, y: 2.3, color: '#d99a55', html: `<span style="font-size:72px">${o.v}</span>` })),
      ask: plus ? [S.co(p5.a), S.them(p5.b), T.tiep] : [S.co(p5.a), S.bot(p5.b)], explain: (o, k) => [...(o.pos == null ? [plus ? T.tiep : T.nguoc] : k ? [] : [S.vi(p5)]), ...(k ? [N[so[k - 1]]] : []), N[so[k]]], brief: () => [],
      placed: async o => { if (plus) quiet(hop(R5.put(XANH))); else { const s = R5.l.pop(); quiet(s.move(s.x, .16, qz - 7, 500, 2.5).then(() => s.remove())); } G.sfx('pop'); await m.say(N[o.v]); }, after: () => m.say(S.vay(p5)) });
    R5.clear();

    // ---- Hoá ra Hải Ly làm cầu cho Ốc Sên. Tấm bè của bé là nhịp đầu tiên
    const nhip = i => [qx, .12, qz - 5.8 + i * 1.2], gan = async (r, i, ms = 700) => { const s = r.g.scale.clone(), [x, y, z] = nhip(i), w = r === beCo ? .8 : 1; await Promise.all([r.move(x, y, z, ms, 3), m.tween(ms, u => r.g.scale.set(s.x * (1 + (w - 1) * u), s.y, s.z * (1 + ((r === beCo ? .54 : .4) - 1) * u)))]); G.sfx('star'); };
    await scene({ x: qx, z: qz - 5, dist: 16, pitch: .42 }, async () => { hien(); await hl.go(qx + 3.2, qz - 7.6, 900); await tell(T.lo1, hl); await tell(T.lo2, hl); await gan(beCo, 0); await lui(qx + 17, qz - 8.4, 1100); });

    // ---- 6. GHÉP CẦU: chỉ những khúc có đúng số que mới vừa
    const t6 = +pick(Object.keys(D.cau)), CHO = [[-9, .4], [-3.4, .4], [3.4, .4], [9, .4], [-8, 4.8], [8, 4.8]].map(([x, z]) => ({ x: qx + x, z: qz + z })), khuc = (v, ok) => ({ v, ok, y: 2, html: `<span style="font-size:40px">${v[0]} + ${v[1]}</span>`, build: tam(...v) }); let nh = 1, cg = false;
    await m.collect({ key: `cau-${t6}`, label: `Tìm mọi khúc có tổng ${t6}`, at: 'park', spots: CHO, shot: { x: qx, z: qz - .6, y: 1.6, yaw: 0, dist: 23, pitch: .7 }, items: [...G.shuffle(D.cau[t6]).slice(0, 3).map(v => khuc(v, true)), ...G.shuffle(D.lech[t6]).slice(0, 3).map(v => khuc(v, false))],
      ask: a => m.say(a ? S.tim(t6) : [T.ho, S.tim(t6)]), explain: o => { const l = [S.vay(add(...o.v))]; if (!cg) { cg = true; l.push(ans(add(...o.v)) < t6 ? T.thieu : T.nhieu, S.tim(t6)); } return l; }, brief: o => S.vay(add(...o.v)),
      found: async o => { const c = CHO.reduce((a, b) => Math.hypot(a.x - P.x, a.z - P.z) < Math.hypot(b.x - P.x, b.z - P.z) ? a : b), r = m.prop(tam(...o.v), c.x, 0, c.z, { shadow: false }); await Promise.all([gan(r, nh++), m.say(S.vay(add(...o.v)))]); } });

    // ---- Ốc Sên qua cầu thăm bà, cả bọn thành bạn
    const ba = m.prop(oc('#ffe0ea', '#ffb3c9', true), qx + 3.6, 0, qz + 2.6, { ry: -2.2 });
    await scene({ x: qx, z: qz - 1.6, y: 1.4, dist: 17, pitch: .46, yaw: .35 }, async () => {
      C.pal.spot = { x: qx - 6, z: qz + 2.8 }; quiet(m.walk(qx - 4, qz + 2)); quiet(ocs.move(qx, 0, qz - 7.6, 700)); await m.say(T.oc, 'oc'); await ocs.move(qx, .5, qz - 6, 500); await ocs.move(qx, .5, qz - 1.9, 1900); await ocs.move(qx + .8, 0, qz + .8, 700);
      ocs.g.rotation.y = .9; G.burst(innerWidth / 2, innerHeight * .4); quiet(ba.move(ba.x, 0, ba.z, 700, .8)); await m.say(T.ba, 'oc'); hl.g.position.x = hl.x = qx + 3.2; hl.g.position.z = hl.z = qz - 7.6; hien(); await hl.go(qx, qz - 7, 400); await hl.go(qx - 1.6, qz + 1.4, 1200); hl.anim = 'cheer'; await m.say(T.ban, 'haily'); hl.anim = 'cheer';
    });
    m.freeze(true); m.shot({ x: qx, z: qz - 1.4, y: 1.6, yaw: .35, dist: 17, pitch: .42 });
  }

  // ---------- mọi câu có thể đọc của cả ba mức
  const lines = () => {
    const o = new Set(Object.values(T)), put = (...l) => l.forEach(x => o.add(x)); for (let n = 1; n <= 20; n++) put(N[n], S.co(n));
    for (const lv of [1, 2, 3]) {
      const D = POOL[lv], tru = p => put(S.hoi(p), S.vay(p), S.vi(p), S.bot(p.b), S.xong(ans(p)));
      if (lv < 3) D.tha.forEach(tru); else for (const [a, b, c] of D.tha) { put(S.vay(add(a, b)), S.them(b), S.lay(c)); tru(sub(a + b, c)); }
      for (const p of D.gom) { put(S.gop(ans(p) - 10)); if (lv > 1) put(S.hoi(p), S.vi(p), S.vay(p), S.bo(ans(p))); }
      for (const p of D.du) put(S.can(ans(p)), S.vay(p));
      for (const p of D.buoc) { put(p.op === '+' ? S.them(p.b) : S.bot(p.b)); put(S.vi(p), S.vay(p)); }
      for (const t in D.cau) { put(S.tim(+t)); [...D.cau[t], ...D.lech[t]].forEach(v => put(S.vay(add(...v)))); }
    }
    return [...o];
  };

  C.mission({ id: 'c_math', kid: 'bum', area: 'toan', skill: 'toan.cong', title: 'Đội Trưởng Bè Tre', icon: '🛶', giver: 'nmarket', thay: 'ch_math', levels: 3, total: [5, 6, 6], quai, story, end, steps, lines });
})();


// Nhiệm vụ "Người gác bảo tàng và bạn Bụi": đêm qua bạn Bụi trùm khăn kín các bệ rồi trộn hết đồ. Bé đi từng bệ, mở khăn, nhớ chỗ để ghép đôi (chữ với vật, số với chấm),
// nhớ chỗ của vật, mang gói khăn sang Thư Viện, nhớ xem vật nào biến mất. Bụi trùm khăn vì muốn có bạn chơi, cuối truyện thành người giữ khăn của bảo tàng.
// Luật sai (bố bé chọn, giữ như bài cũ): chỉ tính sai khi vật đôi ĐÃ từng mở mà bé chọn bệ khác. Chưa từng thấy thì chỉ giảng nhẹ rồi phủ khăn lại. Trúng nhờ may thì không ghi sổ học.
(function () {
  const G = window.G, C = G.CITY, L = G.learn, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GOLD = '#ffcb45', CREAM = '#fffaf0';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), cap = s => s[0].toUpperCase() + s.slice(1), hyp = Math.hypot;

  // ---------- vật 3D (chân ở y = 0, cao khoảng 1.5, quay mặt về nam)
  const legs = (p, c, w, l, h, r, foot) => { for (const a of [-1, 1]) for (const b of [-1, 1]) { p.cyl(a * w, 0, b * l, r, h, c, { seg: 8 }); p.cyl(a * w, 0, b * l, r * 1.08, .12, foot, { seg: 8 }); } };
  const eyes = (p, x, y, z, r = .085) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: 8 }); p.ball(s * x + .02, y + r * .4, z + r * .75, r * .35, '#ffffff', { seg: 5 }); } };
  const turn = (p, ry, f, s = 1) => p.at(0, 0, 0, ry, f, s);
  const V = {
    b: p => turn(p, .75, q => { legs(q, '#ffffff', .27, .42, .55, .13, '#4a3a3a'); q.ball(0, .85, -.05, .5, '#ffffff', { seg: 14, sy: .82, sz: 1.45 }); for (const [x, y, z, r] of [[.38, 1, .1, .24], [-.38, .95, -.35, .28], [.36, .85, -.5, .2], [-.3, 1.12, .3, .2], [0, 1.2, -.2, .24]]) q.ball(x, y, z, r, '#3a3340', { seg: 9, sz: 1.1 });
      q.ball(0, .42, -.3, .2, '#ff9fb2', { seg: 8 }); q.ball(0, 1.3, .8, .37, '#ffffff', { seg: 13 }); q.ball(.2, 1.42, .86, .2, '#3a3340', { seg: 8 }); q.ball(0, 1.14, 1.06, .27, '#ffb3c4', { seg: 11, sy: .75, sz: .75 }); for (const s of [-1, 1]) { q.ball(s * .1, 1.18, 1.27, .04, '#a8536b', { seg: 5 }); q.cone(s * .2, 1.56, .75, .08, .3, '#ecd49a', { seg: 7, rz: -s * .5 }); q.ball(s * .45, 1.36, .72, .16, '#3a3340', { seg: 8, sy: .55 }); } eyes(q, .17, 1.38, 1.13); q.cyl(0, .65, -.8, .04, .5, '#ffffff', { seg: 5 }); q.ball(0, .6, -.8, .1, '#3a3340', { seg: 6 }); }),
    c: p => { p.ball(0, .82, 0, .62, '#2f9df0', { seg: 16, sy: .8, sz: .5, }); p.ball(.35, .82, 0, .5, '#2f9df0', { seg: 13, sy: .85, sz: .5 }); p.ball(.1, .62, .06, .45, '#cfeeff', { seg: 12, sy: .7, sz: .52 }); for (const s of [-1, 1]) p.ball(-.85, .84 + s * .26, 0, .36, '#ff9f2e', { seg: 9, sy: .5, sz: .3, rz: -s * .75 }); p.ball(-.02, 1.36, 0, .32, '#ff9f2e', { seg: 9, sy: .6, sz: .25, rz: .25 }); p.ball(.02, .78, .33, .2, '#ff9f2e', { seg: 8, sy: .55, sz: .4, rz: .5 }); p.ball(.53, .98, .2, .14, '#ffffff', { seg: 9 }); p.ball(.57, .98, .31, .075, INK, { seg: 7 }); for (const x of [-.2, -.42]) p.ring(x, .84, .2, .2, .03, '#1c78c4', { seg: 10 }); p.cyl(0, 0, 0, .3, .1, '#8fd9ff', { seg: 12 }); p.cyl(0, .05, 0, .07, .3, '#8fd9ff', { seg: 6 }); },
    m: p => { p.ball(0, .5, 0, .48, '#8f94a8', { seg: 13, sy: 1.05 }); p.ball(0, .5, .22, .33, '#ffffff', { seg: 11, sy: 1.1, sz: .85 }); for (const s of [-1, 1]) { p.cyl(s * .19, 0, .4, .11, .5, '#8f94a8', { seg: 8 }); p.ball(s * .19, .07, .5, .14, '#ffffff', { seg: 8, sy: .6 }); p.cone(s * .32, 1.42, .1, .2, .42, '#8f94a8', { seg: 4, rz: -s * .2 }); p.cone(s * .31, 1.44, .17, .11, .28, '#ff9fb2', { seg: 4, rz: -s * .2 }); for (const a of [-.12, .12]) p.cyl(s * .28, 1.02 + a * .5, .56, .015, .42, INK, { seg: 4, rz: -s * (PI / 2 + a * 2) }); }
      p.ball(0, 1.15, .12, .5, '#8f94a8', { seg: 15, sy: .88 }); p.ball(0, 1.0, .48, .2, '#ffffff', { seg: 10, sy: .7 }); p.ball(0, 1.07, .67, .06, '#ff7a9c', { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .2, 1.24, .53, .12, '#b8f06a', { seg: 9, sz: .5 }); p.ball(s * .2, 1.24, .59, .06, INK, { seg: 7, sy: 1.5 }); } for (const x of [-.13, 0, .13]) p.box(x, 1.44, .45, .05, .16, .06, '#5b5f73', { rx: -.7 }); for (let i = 0; i < 9; i++) p.ball(.45 + sin(i * .3) * .35, .18 + i * .13, -.2, .11, i % 3 === 2 ? '#5b5f73' : '#8f94a8', { seg: 7 }); },
    l: p => { p.cyl(0, 0, 0, .06, .55, '#3f8a34', { seg: 7 }); const h = i => .56 * Math.pow(sin(Math.min(1, i / 10) * PI), .75) * (1 - i * .035) + .02; for (let i = 0; i <= 10; i++) p.ball(0, .42 + i * .125, 0, h(i), '#57c94a', { seg: 12, sy: .32 / Math.max(.3, h(i) * 1.6), sz: .14 }); p.cyl(0, .3, .085, .035, 1.35, '#e2ffc9', { seg: 5 }); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.cyl(0, .6 + i * .24, .085, .024, .42 - i * .06, '#e2ffc9', { seg: 4, rz: -s * .95 }); p.cyl(0, 0, 0, .35, .08, '#8a5a34', { seg: 12 }); },
    h: p => turn(p, .7, q => { const O = '#ff9a2e', K = '#2f2530'; legs(q, O, .27, .45, .5, .15, '#ffffff'); q.ball(0, .8, -.08, .45, O, { seg: 14, sy: .88, sz: 1.6 }); for (const z of [-.6, -.32, -.04, .24]) q.ring(0, .8, z, .41 - Math.abs(z + .08) * .13, .045, K, { seg: 14 }); q.ball(0, 1.18, .72, .48, O, { seg: 15 }); q.ball(0, .99, 1.02, .27, '#ffffff', { seg: 11, sy: .72, sz: .8 }); q.ball(0, 1.1, 1.24, .075, '#e8557a', { seg: 7 }); eyes(q, .19, 1.27, 1.12, .09); for (const s of [-1, 1]) { q.ball(s * .36, 1.58, .66, .17, O, { seg: 9, sz: .6 }); q.ball(s * .36, 1.58, .74, .09, '#ffffff', { seg: 7, sz: .5 }); for (const y of [1.05, 1.2]) q.box(s * .43, y, .86, .2, .055, .12, K, { ry: s * .8 }); } for (const [y, w] of [[1.5, .3], [1.6, .2]]) q.box(0, y, 1.05 - (y - 1.4) * .9, w, .05, .1, K, { rx: -.6 }); q.box(0, 1.42, 1.13, .06, .22, .08, K, { rx: -.5 }); for (let i = 0; i < 8; i++) q.ball(0, .9 + i * .1, -.85 - sin(i * .4) * .22, .09, i % 2 ? K : O, { seg: 7 }); }),
    dd: p => { p.cyl(0, 0, 0, .4, .1, GOLD, { seg: 14 }); p.cyl(0, .08, 0, .05, .2, GOLD, { seg: 6 }); p.cyl(0, .26, 0, .3, .1, GOLD, { seg: 14 }); p.ball(0, .8, 0, .62, '#f5333f', { seg: 18, sy: .8 }); for (let i = 0; i < 6; i++) p.ring(0, .8, 0, .6, .025, '#ffb52e', { seg: 18, ry: i * PI / 6 }); p.cyl(0, 1.24, 0, .3, .12, GOLD, { seg: 14 }); p.ring(0, 1.5, 0, .16, .035, GOLD, { seg: 12 }); p.ball(0, .8, .52, .17, '#fff3a8', { seg: 9, sz: .5 }); for (const s of [-1, 0, 1]) p.box(s * .1, 0, .38, .05, .28, .04, '#ffb52e'); },
    g: p => turn(p, .8, q => { for (const s of [-1, 1]) { q.cyl(s * .17, 0, 0, .045, .4, '#ff9a2e', { seg: 6 }); for (const a of [-.4, 0, .4]) q.box(s * .17 + a * .2, 0, .12, .06, .05, .28, '#ff9a2e', { ry: a }); } q.ball(0, .72, 0, .48, '#fff6e2', { seg: 14, sy: .88, sz: 1.15 }); q.ball(0, 1.12, .38, .27, '#fff6e2', { seg: 11, sy: 1.3 }); q.ball(0, 1.42, .45, .25, '#fff6e2', { seg: 11 }); q.cone(0, 1.36, .66, .1, .3, '#ffb52e', { seg: 7, rx: PI / 2 }); q.ball(0, 1.22, .68, .1, '#f0384f', { seg: 7, sy: 1.4 }); for (const [z, r] of [[.6, .1], [.46, .13], [.31, .11]]) q.ball(0, 1.68, z, r, '#f0384f', { seg: 8, sy: 1.3 }); eyes(q, .19, 1.47, .58, .06); for (const s of [-1, 1]) q.ball(s * .43, .76, -.08, .3, '#eebf7a', { seg: 9, sx: 1, sy: .7, sz: 1.2 }); for (const [a, c] of [[-.3, '#2f8f6e'], [0, '#e8604c'], [.3, '#2f6fb0']]) q.ball(a * .5, 1.05, -.6, .16, c, { seg: 8, sy: 2.2, sz: .9, rx: -.55 }); }),
    t: p => { p.ball(0, .66, 0, .62, '#f5333f', { seg: 18, sy: .95 }); for (const s of [-1, 1]) p.ball(s * .2, .84, 0, .46, '#f5333f', { seg: 13 }); p.ball(-.3, .95, .43, .1, '#ffd0d0', { seg: 7 }); p.cyl(0, 1.15, 0, .055, .4, '#6b4a35', { seg: 6, rz: -.15 }); p.ball(.3, 1.45, 0, .27, '#4fbf45', { seg: 10, sy: .35, rz: .4 }); },
    n: p => { const c = ['#8a4fe0', '#a068f0', '#7a3fd0']; [[0, .18, 1], [0, .48, 2], [0, .8, 3], [0, 1.1, 3]].forEach(([, y, n], k) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .42; p.ball(x, y, k % 2 ? .1 : 0, .245, c[(i + k) % 3], { seg: 10 }); if (k > 1) p.ball(x * .7, y + .06, -.25, .23, c[k % 3], { seg: 8 }); p.ball(x - .08, y + .1, (k % 2 ? .1 : 0) + .2, .05, '#e6d2ff', { seg: 5 }); } }); p.cyl(0, 1.28, 0, .055, .36, '#6b8a34', { seg: 6 }); p.ball(.26, 1.42, .04, .27, '#4fbf45', { seg: 9, sy: .35, rz: .3 }); p.ball(-.22, 1.4, .04, .22, '#4fbf45', { seg: 9, sy: .35, rz: -.3 }); },
    v: p => turn(p, .6, q => { const c = '#8ea6c4', d = '#7890b0'; legs(q, c, .32, .4, .5, .2, '#eef2f8'); q.ball(0, .92, -.1, .58, c, { seg: 15, sy: .9, sz: 1.2 }); q.ball(0, 1.26, .58, .46, c, { seg: 14 }); for (const s of [-1, 1]) { q.ball(s * .56, 1.32, .42, .44, d, { seg: 12, sz: .22, ry: s * .35 }); q.ball(s * .57, 1.3, .5, .31, '#ffb9c8', { seg: 10, sz: .2, ry: s * .35 }); q.cone(s * .2, .92, .95, .07, .36, '#ffffff', { seg: 7, rx: PI * .62 }); } eyes(q, .2, 1.4, .97, .08); for (let i = 0; i < 8; i++) q.ball(0, 1.18 - i * .12 + (i > 5 ? (i - 5) * .12 : 0), 1.02 + sin(i * .35) * .2 + (i > 5 ? (i - 5) * .1 : 0), .18 - i * .011, c, { seg: 8 }); q.cyl(0, .6, -.8, .035, .45, d, { seg: 5 }); }),
    x: p => turn(p, .55, q => { const c = '#2f7fe8'; q.at(0, 0, 0, PI / 2, k => { k.soft(0, .24, 0, .95, .5, 1.75, c, { b: .13 }); k.soft(0, .66, -.1, .82, .48, .95, c, { b: .14 }); k.box(0, .78, -.1, .86, .27, .72, '#d6f4ff'); k.box(0, .78, -.1, .7, .27, .99, '#d6f4ff'); k.box(0, .78, -.1, .89, .28, .08, c); for (const s of [-1, 1]) { k.ball(s * .3, .52, .87, .11, '#fff3a8', { seg: 8 }); for (const z of [-.52, .52]) { k.cyl(s * .4 + .11, .24, z, .25, .22, '#332d48', { seg: 14, rz: PI / 2 }); k.cyl(s * .4 + (s > 0 ? .13 : .09), .24, z, .12, .24 * (s > 0 ? 1 : .82), '#e6ebf2', { seg: 10, rz: PI / 2 }); } } k.box(0, .3, .88, .5, .1, .06, '#e6ebf2'); }); }, 1.12),
    r: p => turn(p, .8, q => { const g = '#7ed05a'; for (const a of [-1, 1]) for (const b of [-1, 1]) q.ball(a * .42, .17, b * .4, .19, g, { seg: 9, sz: 1.2 }); q.cyl(0, .22, 0, .66, .14, '#e9d8a0', { seg: 18 }); q.ball(0, .34, 0, .64, '#2f9a5a', { seg: 16, sy: .95 }); q.ball(0, .86, 0, .24, '#ffd23f', { seg: 8, sy: .5 }); for (let i = 0; i < 6; i++) q.ball(cos(i * 1.047) * .47, .68, sin(i * 1.047) * .47, .19, '#bfe86a', { seg: 8, sy: .7 }); q.cyl(0, .45, .62, .14, .5, g, { seg: 9, rx: .45 }); q.ball(0, 1.08, .92, .32, g, { seg: 13 }); eyes(q, .15, 1.17, 1.15, .085); q.box(0, .95, 1.19, .2, .035, .05, '#2f7a3a'); q.cone(0, .22, -.62, .12, .32, g, { seg: 6, rx: -PI / 2 }); }, 1.12),
  };
  const WORDS = [['b', 'bờ', 'bò', 'con bò'], ['c', 'cờ', 'cá', 'con cá'], ['m', 'mờ', 'mèo', 'con mèo'], ['l', 'lờ', 'lá', 'cái lá'], ['h', 'hờ', 'hổ', 'con hổ'], ['đ', 'đờ', 'đèn', 'cái đèn'], ['g', 'gờ', 'gà', 'con gà'], ['t', 'tờ', 'táo', 'quả táo'], ['n', 'nờ', 'nho', 'chùm nho'], ['v', 'vờ', 'voi', 'con voi'], ['x', 'xờ', 'xe', 'xe ô tô'], ['r', 'rờ', 'rùa', 'con rùa']].map(([l, ln, w, say]) => ({ l, ln, w, say, k: l === 'đ' ? 'dd' : l }));
  const W = l => WORDS.find(w => w.l === l);
  // hỏi theo chữ đầu thì tránh "con cá", "chùm nho": tiếng đứng trước dễ làm bé lẫn âm đầu
  const CLEAR = WORDS.filter(w => !'cn'.includes(w.l));

  // chữ, số khổng lồ trên phiến đá; chấm là viên đá đỏ
  const slate = (p, c) => { p.soft(0, 0, 0, 1.6, 1.66, .34, c, { b: .12 }); p.box(0, .12, .16, 1.34, 1.42, .04, '#fffdf4', { flat: 1 }); };
  const glyph = (ch, fg, c) => p => { slate(p, c); p.sign(0, -.14, .2, ch, { w: 1.4, h: 2.3, bg: 'none', fg, board: false }); };
  const POS = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 22], [70, 22], [30, 50], [70, 50], [30, 78], [70, 78]] };
  const dots = n => p => { slate(p, '#b9ab98'); const l = POS[n] || Array.from({ length: n }, (_, i) => [14 + (i % 5) * 18, i < 5 ? 34 : 66]), r = n <= 6 ? .145 : .108; for (const [x, y] of l) p.ball((x - 50) / 100 * 1.34, .12 + (100 - y) / 100 * 1.42, .2, r, '#f0384f', { seg: 10, sz: .55 }); };
  // thẻ của bài cũ nay là vật: L chữ, P vật, N số, D chấm
  const draw = c => (c.k === 'L' ? glyph(c.w.l, '#e8336b', '#ffb9cb') : c.k === 'P' ? V[c.w.k] : c.k === 'N' ? glyph(String(c.n), '#2f6fe0', '#a9cdff') : dots(c.n));

  // ---------- đồ của bảo tàng
  const H = 1.25, SC = ['#ff6f91', '#3fa9f5', '#ffb52e', '#57bf62', '#a56bff', '#ff8a4c', '#2fb8ac', '#e85fc0'];
  const stand = p => { p.cyl(0, 0, 0, 1.12, .2, '#b7a6d8', { seg: 18 }); p.cyl(0, .18, 0, .82, .92, '#f3ecff', { seg: 18, r2: .74 }); p.cyl(0, 1.06, 0, 1.06, .16, GOLD, { seg: 18 }); };
  const veil = c => p => { p.cyl(0, 1.02, 0, .98, .62, c, { seg: 16, r2: .74 }); p.ball(0, 1.6, 0, .76, c, { seg: 16, sy: .55 }); p.cyl(0, .02, 0, 1.2, 1.04, c, { seg: 16, r2: .97 }); for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; p.cone(sin(a) * 1.04, -.32, cos(a) * 1.04, .34, 1.5, c, { seg: 6 }); } for (const [a, y, r] of [[-.6, .5, 1.12], [.35, .85, 1.03], [-.1, 1.4, .82], [.95, .35, 1.14], [-1.2, 1, 1], [.1, .2, 1.2]]) p.ball(sin(a) * r, y, cos(a) * r, .15, '#ffffff', { seg: 8, sz: .5, ry: a }); };
  const folded = c => p => { p.soft(0, 0, 0, 1.1, .24, .8, c, { b: .1 }); p.box(0, .06, .37, .9, .05, .08, '#ffffff'); };
  const basket = p => { p.cyl(0, 0, 0, .85, .55, '#c98a4b', { seg: 16, r2: 1.05 }); p.ring(0, .55, 0, 1.04, .1, '#a86a35', { seg: 18, rx: PI / 2 }); };
  const bundle = c => p => { p.ball(0, .55, 0, .62, c, { seg: 14, sy: .9 }); for (const s of [-1, 1]) p.ball(s * .3, 1.18, 0, .28, c, { seg: 9, sy: .6, rz: s * .6 }); p.ball(0, 1.08, 0, .16, c, { seg: 8 }); for (const [x, y] of [[-.28, .7], [.2, .45], [.05, .85]]) p.ball(x, y, .54, .09, '#ffffff', { seg: 7, sz: .5 }); };
  // bệ được chỉ: vành vàng to quanh chân khăn và mũi tên vàng nhún trên đầu khăn
  const beam = p => { p.ring(0, H + .25, 0, 1.45, .17, '#ffe600', { seg: 26, rx: PI / 2 }); p.part(0, 3.9, 0, q => { for (const [k, z, c] of [[1.22, -.12, INK], [1, 0, '#ffe600']]) { q.roof(0, 1 + (k - 1) * .6, z, 1.7 * k, 1.1 * k, .3, c, { rz: PI, flat: 1 }); q.box(0, .95 - (k - 1), z, .62 * k + (k > 1 ? .1 : 0), .8 * k, .3, c, { flat: 1 }); } }, (g, t) => { g.position.y = 3.7 + Math.abs(sin(t * 4)) * .5; }); };
  const shine = p => { p.cyl(0, .02, 0, 1.95, .05, '#fff3a8', { seg: 24, flat: 1 }); for (const s of [-1, 1]) { p.cyl(s * 1.5, 0, 0, .09, 2.7, '#8a7bb8', { seg: 7 }); p.ball(s * 1.5, 2.8, 0, .3, '#fff06a', { seg: 11, flat: 1 }); } p.cyl(0, H - .04, 0, 1.6, .06, GOLD, { seg: 24 }); };
  const PADS = ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff', '#ffb98a', '#9ff0e0', '#ffc4c4'];

  // bạn Bụi: cục bông tròn xám tím, mắt to, trùm khăn chấm bi. st: { mood: 'hi' | 'laugh' | 'cap' }
  const fluff = (p, o = {}) => {
    const c = '#a79cc4', c2 = '#c3bada'; p.ball(0, 1, 0, .86, c, { seg: 18 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; if (cos(a) > .7) continue; p.ball(sin(a) * .74, .62 + (i % 3) * .1, cos(a) * .74, .33, i % 2 ? c : c2, { seg: 9 }); }
    for (const s of [-1, 1]) { p.ball(s * .31, 1.18, .72, .25, '#ffffff', { seg: 12 }); p.ball(s * .28, 1.17, .92, .135, INK, { seg: 9 }); p.ball(s * .24, 1.24, 1.02, .05, '#ffffff', { seg: 6 }); p.ball(s * .56, .93, .7, .13, '#ff9fb2', { seg: 8, sz: .5 }); p.ball(s * .36, .16, .2, .26, '#7c6fa3', { seg: 9, sy: .6, sz: 1.3 }); p.ball(s * .98, .85, .28, .22, c2, { seg: 9 }); }
    p.raw(new p.T.TorusGeometry(.2, .045, 6, 12, PI).rotateZ(PI), 0, .96, .9, 1, 1, 1, '#6b2f55', { flat: 1 });
    if (o.cap) { p.ball(0, 1.72, 0, .62, '#2f6fb0', { seg: 14, sy: .55 }); p.soft(0, 1.62, .55, .85, .1, .5, '#22508a', { b: .04 }); p.ball(0, 1.86, .52, .13, GOLD, { seg: 8 }); p.box(0, .52, .86, .7, .16, .1, GOLD); }
    else { p.ball(0, 1.32, -.12, .87, '#ff6f91', { seg: 16, sy: .78, sz: .95 }); p.ball(0, 1.1, .16, .8, c, { seg: 14, sy: .72, sz: .92 }); for (const [x, y, z] of [[-.4, 1.86, .25], [.05, 1.98, .15], [.45, 1.82, .22], [.72, 1.4, .3], [-.72, 1.4, .3]]) p.ball(x, y, z, .1, '#ffffff', { seg: 7 }); for (const s of [-1, 1]) p.cone(s * .17, .24, .74, .17, .44, '#ff6f91', { seg: 6, rx: .45, rz: s * .4 }); }
  };
  // bản nhẹ của Bụi cho khung đặt cạnh sân ở mỗi câu hỏi (khung quy định dưới 900 tam giác, cao 2.4)
  const quai = p => p.at(0, 0, 0, 0, q => {
    const c = '#a79cc4'; q.ball(0, .98, 0, .86, c, { seg: 12 }); q.ball(0, 1.42, -.1, .82, '#ff6f91', { seg: 9, sy: .7, sz: .95 });
    for (const s of [-1, 1]) { q.ball(s * .31, 1.12, .74, .25, '#ffffff', { seg: 8 }); q.ball(s * .28, 1.11, .95, .13, INK, { seg: 5 }); q.ball(s * .92, .85, .22, .27, '#c3bada', { seg: 6 }); q.ball(s * .36, .17, .22, .28, '#7c6fa3', { seg: 5, sy: .6, sz: 1.3 }); q.ball(s * .55, .84, .7, .13, '#ff9fb2', { seg: 5, sz: .5 }); q.cone(s * .17, .24, .74, .17, .44, '#ff6f91', { seg: 4, rx: .45, rz: s * .4 }); }
    q.raw(new q.T.TorusGeometry(.2, .05, 4, 7, PI).rotateZ(PI), 0, .86, .88, 1, 1, 1, '#6b2f55', { flat: 1 }); for (const [x, y, z] of [[-.4, 1.82, .28], [.08, 1.93, .22], [.5, 1.72, .3]]) q.box(x, y, z, .15, .15, .15, '#ffffff', { rx: .6, rz: .8 });
  }, 1.14);
  function mkBui(m, x, z, o = {}) {
    const st = { mood: 'hi' }, y = o.y == null ? .7 : o.y, r = m.prop(p => p.part(0, 0, 0, q => fluff(q, o), (g, t) => { const u = st.mood === 'laugh'; g.position.y = u ? Math.abs(sin(t * 7)) * .8 : sin(t * 2.2) * .16; g.rotation.z = u ? sin(t * 14) * .16 : sin(t * 1.5) * .06; g.rotation.y = u ? sin(t * 5) * .5 : sin(t * .9) * .25; }), x, y, z, { s: o.s || 1.3, sr: 1.2 });
    const S0 = o.s || 1.3, on = () => { r.g.visible = true; r.g.scale.setScalar(S0); };
    // off: Bụi lẫm chẫm trốn đi trong lúc hỏi (khung đặt con quái cạnh sân ở mỗi câu hỏi), on: hiện lại ở đoạn truyện
    return { r, st, y, on, off: () => (r.g.visible ? m.tween(350, u => r.g.scale.setScalar(Math.max(.01, S0 * (1 - u)))).then(() => { r.g.visible = false; }) : Promise.resolve()), laugh: async () => { st.mood = 'laugh'; await m.nap(900); st.mood = 'hi'; }, to: (a, b, ms = 900, arc = 1.5) => r.move(a, y, b, ms, arc) };
  }

  // ---------- câu nói. O: nguyên văn bài cũ
  const O = {
    demo1: 'Chữ bờ đi với con bò, vì bò bắt đầu bằng chữ bờ.', demo2: 'Bây giờ tìm số đi với chấm nhé. Số ba đi với ba chấm.', notPair: 'Chưa phải đôi rồi.',
    why: w => cap(w.w) + ' bắt đầu bằng chữ ' + w.ln + '.', dots: n => cap(N[n]) + ' chấm là số ' + N[n] + '.', num: n => 'số ' + N[n], dot: n => N[n] + ' chấm',
  };
  const S = {
    hi: 'Hi hi! Tớ là Bụi. Tớ trùm khăn rồi trộn hết đồ đó!', open: 'Con đi vào một bệ, khăn sẽ bay lên.', mate: 'Rồi con đi tìm vật đôi của nó nhé.', keep: 'Con nhớ chỗ từng vật nhé.', odd: 'Có một vật không có đôi, con để ý nhé.',
    look: 'Con nhìn kỹ xem vật nào ở bệ nào nhé.', cover: 'Úm ba la, trùm khăn!', where: 'Con đi tới bệ có vật này nhé.', whereL: 'Vật nào bắt đầu bằng chữ này? Con đi tới bệ của nó nhé.', other: 'Bệ này là chỗ của vật khác.',
    blow: 'Gió thổi bạn của chữ này sang Thư Viện rồi!', wrap: 'Con nhớ kỹ, rồi mang gói khăn sang Thư Viện nhé.', find: 'Vật nào bắt đầu bằng chữ trong khăn?', re: 'Con nhớ lại chữ trong khăn nhé.', back: 'Tìm được rồi! Mình về bảo tàng thôi.',
    lone: 'Vật này không có đôi. Gió thổi chữ của nó sang Thư Viện rồi!', find3: 'Chữ nào đi với vật trong khăn?', re3: 'Con nhớ lại vật trong khăn nhé.',
    hide: 'Con nhìn kỹ nhé, Bụi sắp giấu một vật đó.', gone: 'Vật nào vừa biến mất?', still: 'Vật này vẫn còn trên bệ.', hide2: 'Bụi sắp giấu hai vật. Con nhớ vật nào mất trước nhé.', gone2: 'Vật nào biến mất trước?', later: 'Vật này biến mất sau.', here: 'Hi hi, nó ở trong khăn của tớ!',
    why: 'Tớ trùm khăn vì tớ muốn có bạn chơi.', job: 'Bụi ơi, cháu làm người giữ khăn của bảo tàng nhé!', yes: 'Dạ! Tớ sẽ giữ khăn thật gọn!',
  };
  const name = c => (c.k === 'L' ? c.w.ln : c.k === 'P' ? c.w.say : c.k === 'N' ? O.num(c.n) : O.dot(c.n));
  const story = h => [`${h} ơi, đêm qua có ai trùm khăn kín bảo tàng rồi!`, 'Con làm người gác bảo tàng giúp cô nhé!'], end = 'Bảo tàng sáng rực rồi. Cám ơn người gác tí hon!';

  // ---------- khoá, nhả, nghe lại: bắt chước reading/release trong city_2play.js
  const earOf = m => { const e = C.el.querySelector('.CT-ear'); return f => { if (!e) return; e.hidden = !f; e.onclick = f || null; }; };
  const lock = (m, S0) => { if (!C.player.frozen) C.freeze(true); earOf(m)(null); S0().forEach(s => s.cls('off', true)); };
  const free = (m, S0, say) => {
    const P = C.player, ear = earOf(m); S0().forEach(s => { s.cls('off', false); s.armed = hyp(P.x - s.x, P.z - s.z) < s.r; }); while (P.frozen) C.freeze(false);
    if (say) ear(async () => { if (P.frozen) return; lock(m, S0); try { await say(); } catch (e) { if (e !== 'quit') console.warn('c_memory đọc lại', e); return; } free(m, S0, say); });
  };

  // ---------- một bệ: ô bước vào phía trước, bệ đá phía sau, vật ở trên, khăn phủ
  function slot(m, card, x, z, i, color, up) {
    const s = m.station({ color: PADS[i % 8], y: 2.9 }, x, z, i), sz = z - 2; Object.assign(s, { card3: card, pair: card.pair, sz, color });
    s.stand = m.prop(stand, x, 0, sz, { sr: 1.2 }); s.obj = m.prop(draw(card), x, H, sz, { shadow: false }); s.veil = m.prop(veil(color), x, H, sz, { shadow: false }); s.up = !!up; s.obj.g.visible = !!up; s.veil.g.visible = !up;
    const y0 = s.veil.g.position.y, set = u => { const g = s.veil.g; g.position.y = y0 + u * 2.6; g.rotation.y = u * 3; g.scale.setScalar(Math.max(.01, 1 - u * u)); g.visible = u < .98; s.obj.g.visible = u > .12; s.obj.g.scale.setScalar(.75 + .25 * Math.min(1, u * 1.4)); };
    s.open = async () => { if (s.up) return; s.up = true; G.sfx('pop'); await m.tween(480, set); }; s.cover = async () => { if (!s.up) return; s.up = false; await m.tween(420, u => set(1 - u)); };
    s.hop = () => m.tween(420, u => { s.obj.g.position.y = s.obj.y0 + sin(u * PI) * .55; });
    s.light = v => { s.cls('glow', v); if (v && !s.bm) s.bm = m.prop(beam, x, 0, sz, { shadow: false }); if (!v && s.bm) { s.bm.remove(); s.bm = null; } if (v) C.trailTo(s); else C.trailTo(null); };
    s.fold = () => { if (!s.off) s.kill(); s.light0 && s.light0.remove(); [s.stand, s.obj, s.veil].forEach(r => r.remove()); if (s.bm) s.bm.remove(); };
    return s;
  }
  const spots = n => { const back = n <= 4 ? n : Math.ceil(n / 2), row = (k, z, lech = 0) => Array.from({ length: k }, (_, i) => ({ x: (i - (k - 1) / 2) * (k > 3 ? 5.4 : 6.2) + lech, z })), d = n % 2 ? 0 : 1.3; return n <= 4 ? row(n, -1.6) : [...row(back, -4, -d), ...row(n - back, 2.2, d)]; };   // hai hàng so le để khăn hàng trước không che ô hàng sau
  const wide = (m, at, n) => m.shot({ x: at.x, z: at.z - (n > 4 ? 1.7 : 2.6), y: 1.3, yaw: 0, dist: n > 4 ? 23 : 21, pitch: n > 4 ? .68 : .56 });
  const buiAt = (at, n) => [at.x + (n === 3 || n === 5 ? 3.1 : n === 6 ? 1.8 : n === 8 ? -1.3 : 0), at.z - (n > 4 ? 8.6 : 6.8)];

  // ---------- CÁCH CHƠI 1: mở khăn tìm đôi (bài cũ: playBoard)
  async function board(m, cu, cards, o) {
    const st = await m.stage({}, { n: 5 }), at = st.at, n = cards.length, sp = spots(n), P = C.player; wide(m, at, n);
    const l = G.shuffle(cards), col = o.colors, A = l.map((c, i) => slot(m, c, at.x + sp[i].x, at.z + sp[i].z, i, col[i % col.length])), all = () => A.filter(s => !s.done);
    cu.bui.off().catch(() => {}); const gx = at.x + 11, gz = at.z - 6.6, bk = m.prop(basket, gx, 0, gz, { sr: 1.1 }), got = [];
    lock(m, all); await Promise.all([st.back(), m.say(o.ask)]);
    const seen = new Set(), logged = new Set(); let open = null, found = 0, missRow = 0, forgetRow = 0, forgets = 0, glow = null; const total = new Set(cards.filter(c => !c.odd).map(c => c.pair)).size, mateOf = s => A.find(x => x !== s && x.pair === s.pair);
    // vật thứ nhất vừa mở: chỉ là câu hỏi trí nhớ khi vật đôi đã từng mở và còn từ hai bệ để chọn. Còn lại thì xoá câu đang hỏi, để trúng nhờ may không ghi vào sổ
    const logQ = s => { const mate = mateOf(s), key = 'doi-' + s.key, id = `c_${m.d.id}:${key}`; if (mate && !logged.has(s.pair) && seen.has(mate) && all().length > 2) { logged.add(s.pair); m.track({ key, label: s.label }); } else if (L.current !== id) L.clear(); };
    for (const s of A) { const c = s.card3; s.key = c.w ? c.w.k : 'n' + c.n; s.label = c.w ? `Nhớ chỗ: chữ ${c.w.l} và ${c.w.say}` : `Nhớ chỗ: số ${c.n} và ${c.n} chấm`; }
    const again = () => m.say(open ? [name(open.card3), S.mate] : S.open);
    // máy tự chơi: 'right' nhớ mọi bệ đã mở; 'wrong' quên hai lần rồi mới nhớ
    const bot = q => {
      if (glow && q.includes(glow)) return glow; const fresh = q.filter(s => !seen.has(s)), any = q.find(s => !s.armed) || q[0];
      if (!open) return q.find(s => !s.armed && seen.has(s) && mateOf(s) && seen.has(mateOf(s))) || fresh[0] || any;
      const mate = mateOf(open); if (mate && seen.has(mate)) return C.auto === 'wrong' && forgets < 2 ? q.find(s => s !== mate && !s.armed) || mate : mate;
      return (C.auto === 'wrong' && fresh.find(s => s !== mate)) || fresh[0] || any;
    };
    free(m, all, again);
    while (found < total) {
      const s = await m.step(all, { bot, nag: () => again().catch(() => {}) }); lock(m, all); if (glow) { glow.light(false); glow = null; }
      if (!open) logQ(s); seen.add(s); await s.open(); s.hop().catch(() => {});
      if (!open) { open = s; s.off = true; await m.say(name(s.card3)); if (cu.first) { cu.first = false; await m.say(S.mate); } free(m, all, again); continue; }
      const a = open, c = s; open = null; a.off = false;
      if (a.pair === c.pair) {
        missRow = forgetRow = 0; found++; a.done = c.done = true; a.light0 = m.prop(shine, a.x, 0, a.sz, { shadow: false }); G.sfx('star'); const first = 'LN'.includes(a.card3.k) ? -1 : 1, shrink = m.tween(500, u => { a.obj.g.scale.setScalar(1 - .22 * u); c.obj.g.scale.setScalar(1 - .22 * u); });
        const y = H; const go = Promise.all([a.obj.move(a.x + first * .78, y, a.sz, 500), c.obj.move(a.x - first * .78, y, a.sz, 650, 1.6), shrink]); 
        const f = m.prop(folded(a.color), a.x, 2.6, a.sz, { shadow: false }), k = got.length; got.push(f); f.move(gx, .3 + k * .26, gz, 800, 2.5).catch(() => {}); cu.show.push([a.card3, c.card3].sort(p => ('LN'.includes(p.k) ? -1 : 1)));
        a.kill(); c.kill(); await go; c.stand.remove(); const w = a.card3.w; await m.say(w ? O.why(w) : O.dots(a.card3.n)); await m.good(); if (found < total) free(m, all, again); continue;
      }
      // khác đôi: chỉ là quên khi vật đôi của bệ thứ nhất đã từng mở
      missRow++; const mate = mateOf(a), forgot = !!mate && seen.has(mate); const pic = [a, c].find(x => 'PD'.includes(x.card3.k)), oth = [a, c].find(x => x !== pic), giang = pic && oth && oth.card3.k !== pic.card3.k;
      if (!(giang && pic === c)) await m.say(name(c.card3));                             // vật thứ hai là hình hoặc chấm thì câu giảng ngay sau đã gọi tên nó
      if (forgot) { forgetRow++; forgets++; c.shake(); await m.oops(); }
      if (giang) await m.say(pic.card3.k === 'P' ? O.why(pic.card3.w) : O.dots(pic.card3.n)); else await m.say(O.notPair);
      await m.nap(700); c.cls('bad', false); await Promise.all([a.cover(), c.cover()]);
      if (forgot && forgetRow >= 2) { missRow = forgetRow = 0; glow = mate; }
      else if (missRow >= 3) { missRow = 0; const left = all(), has = left.filter(x => left.some(y => y !== x && y.pair === x.pair && seen.has(y))), cand = has.filter(x => !seen.has(x)); glow = (cand.length ? cand : has)[0] || left.find(x => mateOf(x)); }
      if (glow) { glow.light(true); await m.say(m.T.glow); } free(m, all, again);
    }
    earOf(m)(null); L.clear(); if (!P.frozen) C.freeze(true); const rest = all(); await Promise.all(rest.map(s => s.open()));
    m.score(forgets === 0); await m.nap(500); A.forEach(s => s.fold()); got.forEach(f => f.remove()); bk.remove(); m.unstage();
  }

  // ---------- CÁCH CHƠI 2: nhìn kỹ, khăn trùm lại, đi tới đúng chỗ của vật được gọi tên
  async function places(m, cu, lv, words, asks) {
    const st = await m.stage({}, { n: 5 }), at = st.at, n = words.length, sp = spots(n); wide(m, at, n); const A = words.map((w, i) => slot(m, { k: 'P', w, pair: w.k }, at.x + sp[i].x, at.z + sp[i].z, i, SC[(i * 3) % 8], true)), all = () => A.filter(s => !s.done);
    const [bx, bz] = buiAt(at, n); lock(m, all); cu.bui.on(); cu.bui.to(bx, bz, 700).catch(() => {}); await Promise.all([st.back(), m.say(S.look)]);
    for (const s of A) { s.hop().catch(() => {}); G.sfx('pop'); if (lv === 1) await m.say(s.card3.w.say); else await m.nap(lv === 3 ? 1200 : 1000); } await m.nap(lv === 3 ? 2200 : 1500);
    cu.bui.laugh().catch(() => {}); await Promise.all([m.say(S.cover, 'bui'), ...A.map((s, i) => m.nap(i * 120).then(() => s.cover()))]); await cu.bui.off();
    for (const [i, w] of asks.entries()) {
      m.track({ key: `cho-${lv === 3 ? 'chu-' : ''}${w.k}`, label: lv === 3 ? `Nhớ chỗ của vật bắt đầu bằng chữ ${w.l}, giữa ${n} bệ` : `Nhớ chỗ của ${w.say}, giữa ${n} bệ` });
      const ok = s => s.card3.w === w, ask = again => m.say(lv === 3 ? [w.ln, S.whereL] : again || !i ? [w.say, S.where] : w.say); let tries = 0, guided = false; lock(m, all); await ask(); free(m, all, () => ask(true));
      for (;;) {
        const s = await m.step(all, { bot: q => (C.auto === 'wrong' && tries < 2 && q.find(x => !ok(x) && !x.armed)) || q.find(ok), nag: () => ask(true).catch(() => {}) });
        if (!ok(s) && guided) { s.shake(); G.sfx('wrong'); s.armed = true; continue; }
        lock(m, all); if (guided) s.light(false); await s.open(); s.hop().catch(() => {});
        if (ok(s)) { s.done = true; s.light0 = m.prop(shine, s.x, 0, s.sz, { shadow: false }); s.kill(); if (lv === 3) await m.say(O.why(w)); await m.good(); m.score(tries === 0); break; }
        tries++; s.shake(); await m.oops(); await m.say([lv === 3 ? O.why(s.card3.w) : s.card3.w.say, S.other]); await m.nap(300); s.cls('bad', false); await s.cover();
        if (tries > 1) { guided = true; A.find(ok).light(true); await m.say(m.T.glow); } else await ask(true); free(m, all, () => ask(true));
      }
    }
    lock(m, all); await Promise.all(all().map(s => s.open())); await m.nap(700); A.forEach(s => s.fold()); m.unstage();
  }

  // ---------- CÁCH CHƠI 3: nhớ chữ (hoặc vật) gói trong khăn, mang sang Thư Viện tìm bạn đi đôi với nó
  async function trip(m, cu, lv, w, others) {
    const at = C.place('museum'), sx = at.x - 3.5, sz = at.z - 1.5, card = lv === 3 ? { k: 'P', w } : { k: 'L', w }, col = '#3fa9f5'; m.freeze(true); m.shot({ x: sx, z: sz + .4, y: 1.7, yaw: 0, dist: 12.5, pitch: .3 }); cu.bui.on(); cu.bui.to(sx + 3.4, sz - 1, 700).catch(() => {});
    const b = m.prop(stand, sx, 0, sz, { sr: 1.2 }), a = m.prop(draw(card), sx, H, sz, { shadow: false }); await Promise.all([m.walk(sx - 3, sz + 2), m.say(lv === 3 ? S.lone : S.blow)]); await m.say(lv === 3 ? w.say : w.ln); await m.nap(900);
    const v = m.prop(veil(col), sx, H + 3, sz, { shadow: false }); await v.move(sx, H, sz, 450); G.sfx('pop'); a.remove(); await m.nap(250); v.remove(); b.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, bundle(col), .8) });
    m.shot(null); while (C.player.frozen) C.freeze(false); cu.bui.off().catch(() => {}); await m.go('library', { say: S.wrap, icon: '🧣' });
    const lib = C.place('library'), show = async () => { m.carry({ build: p => p.at(0, .1, 0, 0, draw(card), .85) }); G.sfx('pop'); await m.nap(200); }, hide = () => m.carry({ build: p => p.at(0, 0, 0, 0, bundle(col), .8) });
    const opts = [w, ...others].map(x => ({ x, ok: x === w, build: p => p.at(0, .02, -2, 0, q => { stand(q); q.at(0, H, 0, 0, draw(lv === 3 ? { k: 'L', w: x } : { k: 'P', w: x }), 1.12); }), y: 2.6 }));
    await m.choose({ at: 'library', shot: { y: 1.8, dist: opts.length > 3 ? 21 : 19, pitch: .6 }, key: `goi-${lv === 3 ? 'vat-' : ''}${w.k}`, label: lv === 3 ? `Nhớ ${w.say} trong khăn, tìm chữ ${w.l}` : `Nhớ chữ ${w.l} trong khăn, tìm ${w.say}`, options: opts, ask: lv === 3 ? S.find3 : S.find,
      explain: async o => { await m.say(O.why(o.x)); await show(); await m.say(lv === 3 ? [S.re3, w.say] : [S.re, w.ln]); await m.nap(500); hide(); }, brief: async o => { await m.say(O.why(o.x)); await show(); await m.say(lv === 3 ? w.say : w.ln); hide(); },
      after: async () => { await show(); await m.say(O.why(w)); } });
    cu.show.push([{ k: 'L', w }, { k: 'P', w }]); await m.go('museum', { say: S.back, icon: '🦕' }); m.carry(null);
  }

  // ---------- CÁCH CHƠI 4: Bụi giấu mất một vật, nhớ xem là vật nào
  async function vanish(m, cu, lv, words) {
    const at = C.place('museum'), n = words.length, z0 = at.z - 6.4, gap = n > 3 ? 3.9 : 5.4, [t1, t2] = some(words, 2), cv = c => SC[c % 8]; m.freeze(true); const near = () => m.shot({ x: at.x, z: z0 + 1, y: 1.7, yaw: 0, dist: n > 3 ? 19 : 16, pitch: .42 }); near();
    const T3 = words.map((w, i) => { const x = at.x + (i - (n - 1) / 2) * gap, s = { w, x, st: m.prop(stand, x, 0, z0, { sr: 1.2 }), o: m.prop(V[w.k], x, H, z0, { shadow: false }), v: m.prop(veil(cv(i)), x, H + 3.4, z0, { shadow: false }) }; s.v.g.visible = false; s.cover = async () => { s.v.g.visible = true; await s.v.move(x, H, z0, 380); s.o.g.visible = false; }; s.lift = async () => { s.o.g.visible = !s.gone; await s.v.move(x, H + 3.4, z0, 380); s.v.g.visible = false; }; return s; }), of = w => T3.find(s => s.w === w);
    const ex = at.x + (n > 3 ? 11.4 : 9), ez = z0 - .6; cu.bui.on(); cu.bui.to(ex, ez, 700).catch(() => {}); await Promise.all([m.walk(at.x + 1.5, z0 + 7.5), m.say(lv === 3 ? S.hide2 : S.hide)]);
    for (const s of T3) { G.sfx('pop'); await m.tween(380, u => { s.o.g.position.y = s.o.y0 + sin(u * PI) * .55; }); await m.nap(lv === 1 ? 500 : 650); } await m.nap(900);
    const steal = async s => { await cu.bui.to(s.x, z0 + 1.9, 700); await s.cover(); s.gone = true; G.sfx('star'); await cu.bui.to(ex, ez, 700); await s.lift(); await m.nap(700); };
    if (lv === 3) { await steal(of(t1)); await steal(of(t2)); } else { await Promise.all(T3.map(s => s.cover())); await cu.bui.to(of(t1).x, z0 + 1.9, 650); of(t1).gone = true; G.sfx('star'); await cu.bui.to(ex, ez, 650); await Promise.all(T3.map(s => s.lift())); await m.nap(3000); }
    // mức 1 còn nhìn thấy các vật ở lại; mức 2, 3 khăn phủ hết rồi mới hỏi
    if (lv > 1) await Promise.all(T3.map(s => s.cover())); await cu.bui.laugh(); await cu.bui.off();
    const rest = words.filter(w => w !== t1 && w !== t2), opts = [t1, ...(lv === 3 ? [t2, ...some(rest, 1)] : some(words.filter(w => w !== t1), 2))].map(w => ({ w, ok: w === t1, y: 2.6, build: p => p.at(0, .12, -1.7, 0, q => { q.cyl(0, 0, 0, .95, .3, GOLD, { seg: 18 }); q.at(0, .3, 0, 0, V[w.k], 1.12); }) }));
    await m.choose({ at: { x: at.x, z: at.z + 3.6 }, shot: { z: at.z - .4, y: 1.3, dist: n > 3 ? 24 : 23.5, pitch: .66 }, key: `mat-${lv === 3 ? 'truoc-' : ''}${t1.k}`, label: lv === 3 ? `Nhớ vật biến mất trước, trong ${n} vật` : `Nhớ vật vừa biến mất, trong ${n} vật`, options: opts, ask: lv === 3 ? S.gone2 : S.gone,
      explain: async o => { const s = of(o.w); if (!s.gone && lv > 1) await s.lift(); await m.say([o.w.say, s.gone ? S.later : S.still]); await m.nap(300); if (!s.gone && lv > 1) await s.cover(); } });
    // đã tính điểm xong: Bụi hiện ra trả đồ
    m.freeze(true); near(); cu.bui.on(); cu.bui.laugh().catch(() => {}); await m.say(S.here, 'bui'); if (lv > 1) await Promise.all(T3.map(s => s.lift()));
    for (const s of T3) if (s.gone) { s.gone = false; s.o.g.visible = true; s.o.g.position.set(ex, 2, ez); s.o.x = ex; s.o.z = ez; await s.o.move(s.x, H, z0, 600, 2.2); G.sfx('pop'); } await m.nap(400);
    T3.forEach(s => [s.st, s.o, s.v].forEach(r => r.remove()));
  }

  // ---------- kết: phòng trưng bày sáng rực, Bụi thành người giữ khăn
  async function party(m, cu) {
    const at = C.place('museum'), v = C.who('nmuseum'), z0 = at.z - 5; m.freeze(true); m.clean(() => { v.x = v.home.x; v.z = v.home.z; v.yaw = v.home.yaw; }); m.shot({ x: at.x, z: z0 + 1.6, y: 2.2, yaw: 0, dist: 18, pitch: .34 });
    const uniq = [...new Map(cu.show.map(a => [a[0].w ? a[0].w.k : a[0].n, a])).values()], six = [...uniq.filter(a => a[0].w).slice(0, 4), ...uniq.filter(a => !a[0].w)].slice(0, 6), X = [-9.6, -6, 6, 9.6, -7.8, 7.8]; cu.bui.on(); cu.bui.to(at.x, z0 + .6, 800).catch(() => {});
    await Promise.all([m.walk(at.x + 2.8, z0 + 3.2), m.npcTo('nmuseum', at.x - 3, z0 + 2.4, 9)]); v.yaw = .6; await m.say(S.why, 'bui'); await m.say(S.job);
    cu.bui.r.remove(); const b = (cu.bui = mkBui(m, at.x, z0 + .6, { cap: 1, y: .45 })); G.sfx('win'); b.st.mood = 'laugh';
    m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 11.4, 0, 0, .16, 6.6, '#8a7bb8', { seg: 8 }); for (let i = 0; i < 15; i++) { const u = i / 14, x = -11.2 + u * 22.4, y = 6.3 - sin(u * PI) * 1.3; p.cone(x, y, 0, .72, 1.15, SC[i % 8], { seg: 4, rx: PI, flat: 1 }); p.ball(x + .8, y + .05, .1, .2, '#fff06a', { seg: 8, flat: 1 }); } }, at.x, 0, z0 - 4, { shadow: false });
    six.forEach((a, i) => { const x = at.x + X[i], z = z0 + (i > 3 ? 4.6 : -1.6); m.prop(stand, x, 0, z, { sr: 1.2 }); m.prop(shine, x, 0, z, { shadow: false }); a.forEach((c, k) => m.prop(p => p.at(k ? .78 : -.78, 0, 0, 0, draw(c), .78), x, H, z, { shadow: false })); });
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const r = m.prop(folded(SC[(i + (s > 0 ? 3 : 0)) % 8]), at.x + s * 2.3, 5 + i, z0 - .9, { shadow: false }); r.move(at.x + s * 2.3, i * .25, z0 - .9, 350 + i * 120).catch(() => {}); }
    await m.nap(700); await m.say(S.yes, 'bui'); v.anim = 'cheer'; await m.play('cheer', 900); v.anim = 'idle';
  }

  const pairL = w => [{ k: 'L', w, pair: w.k }, { k: 'P', w, pair: w.k }], pairN = n => [{ k: 'N', n, pair: 'n' + n }, { k: 'D', n, pair: 'n' + n }];
  // cặp mẫu cho bé xem trước
  async function demo(m, cu, l, r, line) {
    const at = C.place('museum'), z = at.z - 3; m.freeze(true); m.shot({ x: at.x, z: z + .3, y: 1.7, yaw: 0, dist: 13, pitch: .32 }); cu.bui.on(); cu.bui.to(at.x + 5.2, z - 1.5, 600).catch(() => {}); const w = m.walk(at.x + 1.5, z + 4.6);
    const a = [[l, -1], [r, 1]].map(([c, s]) => [m.prop(stand, at.x + s * 1.9, 0, z, { sr: 1.2 }), m.prop(draw(c), at.x + s * 1.9, H, z, { shadow: false })]); await Promise.all([w, m.say(line)]); const s1 = m.prop(shine, at.x, 0, z, { shadow: false }); G.sfx('correct'); a[0][1].move(at.x - .95, H + .1, z, 450, .8).catch(() => {}); await a[1][1].move(at.x + .95, H + .1, z, 450, .8); await m.nap(600); s1.remove(); a.flat().forEach(q => q.remove());
  }

  C.mission({
    id: 'c_memory', thay: 'ch_memory', kid: 'bum', area: 'kn', skill: 'kn.nho', title: 'Người gác bảo tàng và bạn Bụi', icon: '🧣', giver: 'nmuseum', levels: 3, total: [5, 6, 6], story, end, quai,
    async steps(m, lv) {
      const at = C.place('museum'), cu = { show: [], first: true }; cu.bui = mkBui(m, at.x, at.z - 5); m.freeze(true); m.shot({ x: at.x, z: at.z - 4, y: 2, yaw: 0, dist: 14, pitch: .34 }); cu.bui.laugh().catch(() => {}); await m.say(S.hi, 'bui');
      const pool = G.shuffle(WORDS.slice(1));
      if (lv < 3) await demo(m, cu, { k: 'L', w: W('b') }, { k: 'P', w: W('b') }, O.demo1);
      if (lv === 1) {
        const ws = pool.slice(0, 2); await board(m, cu, ws.flatMap(pairL), { ask: [S.open], colors: SC }); const r = pool.slice(2);
        const pl = r.slice(0, 3); await places(m, cu, 1, pl, some(pl, 1)); const w = some(CLEAR, 1)[0]; await trip(m, cu, 1, w, some(WORDS.filter(x => x !== w), 2)); await vanish(m, cu, 1, some(WORDS, 3));
      } else if (lv === 2) {
        await board(m, cu, pool.slice(0, 4).flatMap(pairL), { ask: [S.open], colors: SC }); const pl = pool.slice(4, 8); await places(m, cu, 2, pl, some(pl, 2));
        const w = some(CLEAR, 1)[0]; await trip(m, cu, 2, w, some(WORDS.filter(x => x !== w), 3)); await vanish(m, cu, 2, some(WORDS, 5));
      } else {
        // các chữ dễ lẫn; vật cuối không có chữ đi cùng, chữ đó phải đi tìm
        const four = G.shuffle(some([['m', 'n', 'h', 'r'], ['l', 't', 'đ', 'b'], ['g', 'đ', 'b', 'c'], ['v', 'x', 'r', 'n'], ['h', 'n', 'l', 'b']], 1)[0].map(W)), k = four.findIndex(w => CLEAR.includes(w)), odd = four.splice(k, 1)[0];
        await board(m, cu, [...four.flatMap(pairL), { k: 'P', w: odd, pair: odd.k, odd: 1 }], { ask: [S.open, S.odd], colors: ['#a56bff'] }); await trip(m, cu, 3, odd, four);
        const pl = [...some(CLEAR, 3), ...WORDS.filter(w => !CLEAR.includes(w))]; await places(m, cu, 3, G.shuffle(pl), pl.slice(0, 2)); await vanish(m, cu, 3, some(WORDS, 5));
      }
      const ns = lv === 1 ? some([[1, 3, 5], [2, 4, 6], [1, 4, 6], [2, 5, 3], [1, 3, 6]], 1)[0] : lv === 2 ? some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3) : some([6, 7, 8, 9, 10], 3);
      await demo(m, cu, { k: 'N', n: 3 }, { k: 'D', n: 3 }, O.demo2); await board(m, cu, ns.flatMap(pairN), { ask: lv === 2 ? [] : [S.keep], colors: lv === 1 ? SC : lv === 2 ? ['#ff6f91', '#3fa9f5'] : ['#2fb8ac'] });
      await party(m, cu);
    },
    lines: () => [...Object.values(S), ...Object.values(O).filter(x => typeof x === 'string'), ...WORDS.flatMap(w => [w.ln, w.say, O.why(w)]), ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap(n => [O.num(n), O.dot(n), O.dots(n)])],
  });
  C.CMEM = { quai, V, draw, WORDS, veil, stand, fluff, dots };       // cho máy thử chụp riêng từng vật
})();

