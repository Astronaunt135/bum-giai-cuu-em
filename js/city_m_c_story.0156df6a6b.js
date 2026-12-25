// Nhiệm vụ "Bước vào trong truyện" (thay bài Kể Lại Truyện, ch_story). Bé KHÔNG xem truyện mà SỐNG trong truyện:
// làm Rùa đi bộ qua hai khu phố đua với Thỏ (gặp giường êm, võng êm vẫn đi tiếp), hoặc làm chú heo xây ba ngôi nhà rồi chạy khi Sói thổi phù.
// Mỗi đoạn vừa sống qua hoá thành một khung tranh nổi. Quái Mây thổi bay tranh; bé tìm lại, xếp đúng thứ tự, chèn tranh thiếu, đổi chỗ tranh sai, nói vì sao, rồi kể lại cho khán giả thú nghe (không chấm điểm).
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, hyp = Math.hypot, rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], INK = '#2b2140', GOLD = '#ffcf40';

  // ---------- hai truyện: lời kể, lý do lấy nguyên văn bài cũ
  const S = {
    rua: { title: 'Chuyện: Thỏ và Rùa.', cap: ['Thỏ chê Rùa chậm, hai bạn thi chạy.', 'Thỏ chạy nhanh, rồi nằm ngủ dưới gốc cây.', 'Rùa đi chậm, nhưng đi mãi không nghỉ.', 'Rùa về đích trước. Thỏ thức dậy thì đã muộn.'],
      q: 'Vì sao Rùa thắng?', ok: 'Vì Rùa cố gắng, không bỏ cuộc.', no: 'Vì Rùa chạy nhanh hơn Thỏ.', no2: 'Vì Thỏ bị đau chân.', ex: ['Rùa đi chậm thôi, không nhanh hơn Thỏ đâu.', 'Rùa thắng vì Rùa cố gắng đi mãi, không bỏ cuộc.'], ex2: 'Thỏ không đau chân, Thỏ ngủ quên đấy.',
      why: ['Con biết vì hai bạn phải rủ nhau thi, rồi mới bắt đầu chạy.', 'Con biết vì Thỏ ngủ rồi, Rùa mới đi vượt qua Thỏ được.', 'Con biết vì Rùa phải đi hết đường, rồi mới về tới đích.'], moral: 'Làm việc gì cũng cố gắng đến cùng, như bạn Rùa nhé.',
      role: 'Con đóng vai Rùa nhé!', nhat: 'Con nhặt tranh của chuyện Thỏ và Rùa nhé.', cua: 'Tranh này của chuyện Thỏ và Rùa.', loi: 'Thỏ xin lỗi Rùa. Cho Thỏ nghe với!' },
    heo: { title: 'Chuyện: Ba chú heo con.', cap: ['Ba chú heo xây nhà: nhà rơm, nhà gỗ và nhà gạch.', 'Sói tới thổi phù, nhà rơm bay mất.', 'Sói thổi tiếp, nhà gỗ cũng đổ. Các chú heo chạy sang nhà gạch.', 'Nhà gạch thật chắc. Sói thổi mệt quá, đành bỏ đi.'],
      q: 'Vì sao nhà gạch không đổ?', ok: 'Vì chú heo chăm chỉ xây nhà thật chắc.', no: 'Vì sói ngủ quên.', no2: 'Vì sói không thổi nhà gạch.', ex: ['Sói không ngủ quên, sói thổi mãi đấy.', 'Nhà gạch không đổ vì chú heo chịu khó xây thật chắc.'], ex2: 'Nhà gạch thật chắc. Sói thổi mệt quá, đành bỏ đi.',
      why: ['Con biết vì phải xây nhà xong, rồi sói mới tới thổi.', 'Con biết vì nhà rơm bay mất rồi, sói mới thổi tiếp nhà gỗ.', 'Con biết vì nhà gỗ đổ rồi, các chú heo mới chạy sang nhà gạch.'], moral: 'Làm việc gì cũng làm cẩn thận, đến nơi đến chốn nhé.',
      role: 'Con đóng vai chú heo nhé!', nhat: 'Con nhặt tranh của chuyện Ba chú heo nhé.', cua: 'Tranh này của chuyện Ba chú heo.', loi: 'Sói xin lỗi. Cho Sói nghe với!' },
  };
  const ORD = ['Đầu tiên', 'Sau đó', 'Tiếp theo', 'Cuối cùng'], line = (s, k) => ORD[k] + ', ' + S[s].cap[k];
  const ASK = ['Chuyện gì xảy ra đầu tiên? Con đi tới tranh đó.', 'Sau đó thì sao? Con chọn tranh tiếp nhé.', 'Tiếp theo là tranh nào?', 'Cuối cùng là tranh nào?'];
  const RET = ['Tranh một: lúc đầu thế nào?', 'Tranh hai: sau đó thì sao?', 'Tranh ba: tiếp theo thế nào?', 'Tranh bốn: cuối cùng thế nào?'];
  const L = {
    vao: 'Con bước vào trong truyện nhé!', theo: 'Con đi theo chấm vàng nhé.', re1: 'Rùa đi mãi không nghỉ. Con chọn lối nào?', re2: 'Rùa mỏi chân rồi. Con nghỉ, hay đi tiếp?',
    buc: 'Rùa về thứ mấy? Con đứng lên bục đó nhé.', b2: 'Về thứ hai là bạn Thỏ.', b3: 'Chỉ có hai bạn thi thôi con.',
    xay: 'Con mang rơm, gỗ, gạch đi xây nhà nhé.', rom: 'Rơm thì xây nhà rơm.', go: 'Gỗ thì xây nhà gỗ.', gach: 'Gạch thì xây nhà gạch.', chay: 'Nhà gỗ đổ rồi! Con chạy sang nhà nào?', romMat: 'Nhà rơm bay mất rồi con.', goDo: 'Nhà gỗ đổ mất rồi con.',
    may: 'Hi hi! Mây thổi tranh bay khắp nơi rồi!', ve: 'Mình mang tranh về nhà hát nhé.', mess: 'Ôi, Quái Mây làm lộn xộn các tranh rồi! Con xếp lại đúng thứ tự nhé.', later: 'Tranh con chọn là chuyện xảy ra sau.', think: 'Con nghĩ xem chuyện nào xảy ra trước nhé.',
    chen: 'Con mang tranh này vào đúng chỗ nhé.', thieu: 'Thiếu một tranh rồi! Con tìm tranh đó nhé.', co: 'Tranh này có rồi con.', doi: 'Mây lại đổi chỗ tranh rồi.', doi2: 'Con bước vào mũi tên để đổi lại nhé.', qtime: 'Một câu hỏi nhỏ nè.',
    retell: 'Bây giờ con kể lại nhé! Nhìn tranh, kể to cho bố mẹ nghe. Kể xong thì chạm nút xanh.', retok: 'Con kể hay lắm!', thich: 'Mây thích chuyện con kể lắm!',
  };

  // ---------- hình nhỏ (gốc ở chân, mặt quay ra nam, cao chừng 1.6)
  const eye = (q, x, y, z, r = .06) => { q.ball(x, y, z, r, INK, { seg: 7 }); q.ball(x + r * .3, y + r * .4, z + r * .7, r * .38, '#fff', { seg: 5 }); };
  const shut = (q, x, y, z, w = .14) => q.box(x, y, z, w, .035, .03, INK), zz = (q, x, y, z, s = 1) => { q.sign(x, y, z, 'z', { w: .4 * s, h: .45 * s, bg: 'none', fg: '#2f7de0', board: false }); q.sign(x + .32 * s, y + .35 * s, z, 'Z', { w: .55 * s, h: .6 * s, bg: 'none', fg: '#2f7de0', board: false }); };
  const drop = (q, x, y, z, s = .1) => { q.ball(x, y, z, s, '#4fb8f5', { seg: 7, flat: 1 }); q.cone(x, y + s * .5, z, s * .8, s * 1.7, '#4fb8f5', { seg: 7, flat: 1 }); };
  const LONG = '#e3b98d';
  const tho = (q, mode = '') => {
    if (mode === 'ngu') {                                              // nằm nghiêng, đầu gối bên trái
      q.soft(-.75, 0, 0, .8, .22, .7, '#8fd3ff', { b: .1 }); q.ball(.2, .34, 0, .62, LONG, { seg: 12, sy: .55, sz: .62 }); q.ball(.15, .42, .08, .5, '#ff6b6b', { seg: 10, sy: .55, sz: .66 }); q.ball(.85, .2, .1, .3, LONG, { seg: 8, sy: .5, sz: .5 }); q.ball(.7, .5, -.28, .15, LONG, { seg: 7 });
      q.ball(-.62, .5, .05, .38, LONG, { seg: 12 }); for (const z of [-.12, .2]) q.ball(-1.08, .62 - z * .4, z, .13, LONG, { seg: 7, sy: 1, rz: 0, ry2: .13 }); q.ball(-1.12, .66, -.05, .46, LONG, { seg: 8, sy: .28, sz: .3, rz: -.35 }); q.ball(-1.08, .42, .2, .42, '#ffd0dc', { seg: 8, sy: .24, sz: .26, rz: .1 });
      shut(q, -.74, .54, .41); shut(q, -.5, .54, .42); q.ball(-.62, .44, .43, .05, '#ff7aa2', { seg: 6 }); for (const s of [-1, 1]) q.ball(-.62 + s * .22, .42, .37, .06, '#ff9fb2', { seg: 6, sz: .4 }); zz(q, -.5, 1.05, .1); return;
    }
    q.ball(0, .5, 0, .36, LONG, { seg: 10, sy: 1.2 }); q.ball(0, .56, .03, .345, '#ff6b6b', { seg: 10, sy: .8 }); for (const s of [-1, 1]) { q.ball(s * .17, .09, .1, .17, LONG, { seg: 7, sy: .55, sz: 1.4 }); q.ball(s * .15, 1.72, -.02, .11, LONG, { seg: 7, sy: 3.1, rz: -s * .14 }); q.ball(s * .155, 1.72, .07, .06, '#ffb3c4', { seg: 6, sy: 3.6, rz: -s * .14 }); eye(q, s * .15, 1.24, .35); q.ball(s * .25, 1.1, .3, .07, '#ff9fb2', { seg: 6, sz: .4 }); }
    q.ball(0, 1.17, 0, .39, LONG, { seg: 12 }); q.ring(0, 1.36, 0, .33, .06, '#3fa9f5', { rx: PI / 2, seg: 14 }); q.ball(0, 1.06, .32, .17, '#fff3df', { seg: 8, sy: .75, sz: .6 }); q.box(0, .92, .4, .1, .07, .03, '#fff'); q.ball(0, 1.14, .39, .055, '#ff7aa2', { seg: 6 }); q.ball(0, .4, -.36, .14, LONG, { seg: 6 });
    if (mode === 'cuoi') { q.ball(0, 1, .35, .1, '#a8434f', { seg: 8, sy: .8, sz: .5 }); q.cyl(.3, .72, .1, .09, .55, LONG, { seg: 6, rz: -1.35 }); q.cyl(-.3, .4, .1, .09, .4, LONG, { seg: 6 }); }
    else if (mode === 'oops') { q.ball(0, .98, .36, .08, '#a8434f', { seg: 8, sy: 1.3, sz: .4 }); for (const s of [-1, 1]) q.cyl(s * .28, .72, .05, .09, .5, LONG, { seg: 6, rz: -s * .6 }); drop(q, .52, 1.42, .1); }
    else if (mode === 'dau') { q.box(0, .99, .37, .16, .04, .03, '#a8434f'); q.soft(.5, .02, .3, .75, .4, .42, '#fff', { b: .15 }); for (const x of [.35, .6]) q.box(x, .01, .3, .1, .43, .45, '#ff5d5d'); drop(q, -.3, 1.02, .38, .07); for (const a of [-.5, 0, .5]) q.box(1.12 + (a ? -.05 : .05), .4 + a * .6, .3, .28, .07, .07, '#ff9f43', { rz: a }); }
    else { q.box(0, .99, .37, .16, .04, .03, '#a8434f'); for (const s of [-1, 1]) q.cyl(s * .3, .38, .05, .09, .4, LONG, { seg: 6 }); }
  };
  // Rùa nhìn sang phải (+x)
  const rua = (q, mode = '') => {
    const g = '#a5d86e', d = '#3d8c3d'; for (const [x, z] of [[-.42, .3], [.42, .3], [-.42, -.3], [.42, -.3]]) q.ball(x, .13, z, .18, g, { seg: 8, sy: .85 });
    q.ball(0, .3, 0, .76, '#5cb85c', { seg: 14, sy: .9, sz: .8 }); q.cyl(0, .2, 0, .82, .13, '#d9c26a', { seg: 16, rx: 0 }); for (const [x, y, z, r] of [[0, .92, .12, .22], [-.38, .72, .38, .19], [.38, .72, .38, .19], [0, .62, .56, .19], [-.6, .52, .2, .14], [.6, .52, .2, .14]]) q.ball(x, y, z, r, d, { seg: 6, sy: .5 + (y < .7 ? .4 : 0), sz: .5 });
    q.ball(.86, .5, 0, .2, g, { seg: 8, sy: 1.4 }); q.ball(1.02, .84, .04, .3, g, { seg: 12 }); eye(q, 1.08, .92, .3); q.ball(.9, .8, .28, .06, '#ff9fb2', { seg: 6, sz: .5 }); q.box(1.14, .72, .28, .16, .035, .04, d, { rz: .25 }); q.ball(-.88, .22, 0, .12, g, { seg: 6 });
    if (mode === 'mohoi') { drop(q, 1.42, 1.1, .1, .1); drop(q, .72, 1.28, .1, .08); for (let i = 0; i < 4; i++) q.ball(-1.1 - (i >> 1) * .36, .03, i % 2 ? .3 : -.02, .09, '#a58a55', { seg: 6, sy: .3 }); }
    if (mode === 'nhanh') { for (let i = 0; i < 4; i++) q.box(-1.45 - (i % 2) * .2, .22 + i * .24, .05, .8, .08, .08, i % 2 ? '#ff7aa2' : '#ff9f43', { flat: 1 }); for (const z of [.3, -.3]) for (const x of [-.42, .42]) q.ring(x, .15, z + .12, .16, .05, '#ff5d5d', { seg: 10 }); q.cone(-.8, .35, 0, .22, .6, '#ffb020', { rz: PI / 2, seg: 8 }); }
    if (mode === 'thang') { q.cyl(.12, 1, 0, .1, .22, GOLD, { seg: 8 }); q.cyl(.12, 1.2, 0, .14, .4, GOLD, { r2: .32, seg: 12 }); for (const s of [-1, 1]) q.ring(.12 + s * .34, 1.42, 0, .13, .035, GOLD, { seg: 10 }); }
  };
  const heo = (q, mode = '', c = '#ff8fab') => {
    const f = '#ffb3c4'; q.ball(0, .45, 0, .38, f, { seg: 10 }); q.ball(0, .42, .03, .37, c, { seg: 10, sy: .75 }); for (const s of [-1, 1]) { q.cyl(s * .17, 0, .05, .11, .2, '#e58fa5', { seg: 6 }); q.cone(s * .27, 1.28, 0, .13, .24, '#ff9ab0', { seg: 5, rz: -s * .4 }); eye(q, s * .16, 1.08, .34); q.ball(s * .27, .95, .28, .07, '#ff8fa3', { seg: 6, sz: .4 }); }
    q.ball(0, 1, 0, .38, f, { seg: 12 }); q.ball(0, .96, .36, .14, '#ff8fab', { seg: 8, sy: .75, sz: .6 }); for (const s of [-1, 1]) q.ball(s * .05, .96, .45, .025, INK, { seg: 5 });
    if (mode === 'so') { q.ball(0, .8, .33, .06, '#a8434f', { seg: 6 }); for (const s of [-1, 1]) q.cyl(s * .32, .55, .05, .08, .45, f, { seg: 6, rz: -s * .5 }); drop(q, .5, 1.3, 0, .08); }
    else q.box(0, .81, .33, .16, .035, .04, '#a8434f');
    if (mode === 'xay') { q.ball(0, 1.18, 0, .4, '#ffd23f', { seg: 10, sy: .7 }); q.cyl(0, 1.16, 0, .46, .05, '#ffd23f', { seg: 12 }); q.cyl(.33, .5, .1, .08, .45, f, { seg: 6, rz: -1 }); q.box(.78, .72, .12, .1, .4, .08, '#a0673a'); q.box(.78, 1.08, .12, .42, .2, .2, '#8a8f9c'); }
    if (mode === 'chay') for (let i = 0; i < 3; i++) q.box(-.75, .3 + i * .28, 0, .5, .06, .06, '#7fa8c9', { flat: 1 });
  };
  const soi = (q, mode = '') => {
    const g = '#9aa3b5', w = '#e6e9f0', sit = mode === 'met' ? -.12 : 0; q.ball(0, .62 + sit, 0, .44, g, { seg: 12, sy: 1.25 }); q.ball(0, .6 + sit, .16, .33, w, { seg: 10, sy: 1.2 }); q.ball(.5, .5, -.2, .2, g, { seg: 8, sy: 2, rz: -.7 }); q.ball(.68, .76, -.2, .12, w, { seg: 7 });
    const y = 1.42 + sit, R = mode === 'phu' ? .5 : .43; q.ball(0, y, 0, R, g, { seg: 14 }); for (const s of [-1, 1]) { q.cone(s * .28, y + .28, -.02, .17, .44, g, { seg: 5, rz: -s * .22 }); q.cone(s * .28, y + .3, .06, .1, .3, '#ffb3c4', { seg: 5, rz: -s * .22 }); q.ball(s * .22, .1, .16, .18, g, { seg: 7, sy: .6, sz: 1.4 }); }
    q.ball(0, y - .14, R - .08, .23, w, { seg: 10, sy: .8 }); q.ball(0, y - .02, R + .12, .085, INK, { seg: 7 });
    if (mode === 'met') { for (const s of [-1, 1]) for (const r of [-.7, .7]) q.box(s * .18, y + .1, R - .02, .2, .045, .04, INK, { rz: r }); q.ball(0, y - .27, R + .02, .09, '#e0607a', { seg: 7, sy: .9 }); drop(q, .58, y + .35, .1, .1); drop(q, -.58, y + .2, .1, .08); q.cyl(-.4, .5, .15, .1, .5, g, { seg: 6, rz: -.4 }); q.cyl(.4, .5, .15, .1, .5, g, { seg: 6, rz: .4 }); }
    else if (mode === 'ngu') { for (const s of [-1, 1]) shut(q, s * .18, y + .08, R - .03, .18); zz(q, .55, y + .25, 0); }
    else for (const s of [-1, 1]) eye(q, s * .18, y + .12, R - .04, .07);
    if (mode === 'phu') { for (const s of [-1, 1]) q.ball(s * .36, y - .12, .3, .2, '#c3cad8', { seg: 8 }); q.ball(0, y - .25, R + .12, .08, '#a8434f', { seg: 7 }); }
    if (mode === '' || mode === 'dung') q.box(0, y - .28, R + .05, .2, .04, .04, '#7d5160');
  };
  const NHA = { rom: ['#f5d26b', '#e6b93c'], go: ['#c68642', '#8b5a2b'], gach: ['#e0604f', '#8b4a3c'] };
  // nhà heo: rộng 2.3, cao 2.9
  const nha = (q, k, dau) => {
    const [a, b] = NHA[k]; q.box(0, 0, 0, 2.2, 1.7, 1.7, a);
    if (k === 'rom') { for (let i = 0; i < 9; i++) q.box(-1 + i * .25, .02, .86, .06, 1.62, .06, i % 2 ? '#d9a93a' : '#ffe08a'); for (const y of [.5, 1.2]) q.box(0, y, .88, 2.25, .08, .06, '#b8862a'); }
    if (k === 'go') for (let i = 0; i < 5; i++) q.box(0, .03 + i * .34, .87, 2.3, .06, .06, '#8b5a2b');
    if (k === 'gach') { for (let i = 1; i < 6; i++) q.box(0, i * .28, .86, 2.22, .045, .04, '#ffd9c9'); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) q.box(-.8 + j * .75 + (i % 2) * .33, i * .28, .86, .045, .28, .04, '#ffd9c9'); q.box(.65, 1.9, -.3, .4, 1.15, .4, '#c94f40'); q.box(.65, 3, -.3, .5, .12, .5, '#fff3df'); }
    q.roof(0, 1.68, 0, 2.7, 1.15, 2.1, b); if (k === 'rom') for (let i = 0; i < 7; i++) q.box(-1.2 + i * .4, 1.6, 1.02, .16, .24, .08, '#f7dc86', { rz: (i % 3 - 1) * .2 });
    q.box(0, 0, .88, .66, 1.12, .08, '#fff3df'); q.box(0, 0, .92, .5, 1, .06, '#7a4a2a'); q.ball(.15, .5, .98, .05, GOLD, { seg: 6 });
    for (const s of [-1, 1]) { q.box(s * .72, .7, .88, .46, .46, .06, '#fff3df'); q.box(s * .72, .75, .91, .36, .36, .05, '#8fd9ff'); }
    if (dau) { for (const x of [-.72, .72]) { q.ball(x, .95, .98, .19, '#ffc4d2', { seg: 9 }); q.ball(x, .92, 1.16, .07, '#ff8fab', { seg: 6 }); for (const s of [-1, 1]) q.ball(x + s * .08, 1, 1.14, .03, INK, { seg: 5 }); } }
  };
  const cay = (q, s = 1) => { q.cyl(0, 0, 0, .2 * s, 1.2 * s, '#a0673a', { seg: 7 }); q.ball(0, 1.75 * s, 0, .8 * s, '#5cc94a', { seg: 10 }); for (const e of [-1, 1]) q.ball(e * .55 * s, 1.45 * s, .1, .52 * s, '#6cd65a', { seg: 8 }); };
  const co = (q, x, h = 1.5) => { q.cyl(x, 0, 0, .05, h, '#fff', { seg: 6 }); q.box(x + .36, h - .5, 0, .7, .46, .05, '#ff5a5a'); };
  const caro = (q, w = 2.4, h = 2.2) => { for (const s of [-1, 1]) q.cyl(s * w / 2, 0, 0, .08, h, '#fff', { seg: 7 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) q.box(-w / 2 + w * (i + .5) / 8, h - .5 + j * .25, 0, w / 8, .25, .09, (i + j) % 2 ? '#fff' : INK); };
  const gio = (q, x, y, n = 4, l = 1.1) => { for (let i = 0; i < n; i++) { q.box(x + (i % 2) * .3, y + i * .24, .3, l, .07, .07, '#fff', { flat: 1, rz: (i % 2 ? -1 : 1) * .08 }); q.ball(x + (i % 2) * .3 + l / 2, y + i * .24 + .05, .3, .09, '#fff', { seg: 6, flat: 1 }); } };

  // ---------- khung tranh nổi: rộng 4.2, cao 3.2, hình khối nhô ra trước
  const CANH = {
    rua: [q => { q.at(-1.05, 0, .15, 0, w => { co(w, -.55, 1.7); tho(w, 'cuoi'); }); q.at(.75, 0, .2, 0, w => rua(w), .85); },
      q => { q.at(-.75, 0, -.25, 0, w => cay(w, .95)); q.at(.3, 0, .3, 0, w => tho(w, 'ngu'), .98); },
      q => { q.at(-1.3, 0, -.3, 0, w => cay(w, .5)); q.at(-1.1, 0, .25, 0, w => tho(w, 'ngu'), .48); q.at(.5, 0, .3, 0, w => rua(w, 'mohoi'), .98); },
      q => { q.at(.6, 0, -.3, 0, w => caro(w, 2.2, 2)); q.at(.45, 0, .25, 0, w => rua(w, 'thang'), .9); q.at(-1.4, 0, .1, 0, w => tho(w, 'oops'), .75); }],
    heo: [q => { ['rom', 'go', 'gach'].forEach((k, i) => q.at(-1.25 + i * 1.2, 0, -.35, 0, w => nha(w, k), .47)); q.at(-1.2, 0, .5, 0, w => heo(w, '', '#ffd23f'), .5); q.at(-.05, 0, .5, 0, w => heo(w, '', '#8a5fd0'), .5); q.at(1.1, 0, .5, 0, w => heo(w, 'xay', '#3fa9f5'), .55); },
      q => { q.at(-1.2, 0, .15, .5, w => soi(w, 'phu'), 1); gio(q, -.35, .75, 4, .8); q.at(.75, .95, -.1, 0, w => { w.roof(0, 0, 0, 1.3, .6, .9, '#e6b93c'); }); for (let i = 0; i < 12; i++) q.box(.2 + (i * .37) % 1.5, .25 + (i * .53) % 1.9, (i % 3) * .2 - .1, .42, .07, .07, i % 2 ? '#f5d26b' : '#d9a93a', { rz: i * .9 }); q.at(1.5, 0, .4, 0, w => heo(w, 'so', '#ffd23f'), .58); },
      q => { q.at(-1.45, 0, .1, .5, w => soi(w, 'phu'), .85); gio(q, -.75, .7, 3, .6); q.box(.05, .1, -.1, 1, .12, .7, '#c68642', { rz: .5 }); q.box(.35, .1, .1, 1, .1, .16, '#8b5a2b', { rz: -.35 }); q.box(-.1, .05, .3, .9, .1, .16, '#c68642', { rz: .12 }); q.box(.2, .5, -.2, .9, .1, .5, '#8b5a2b', { rz: .75 }); q.at(1.35, 0, -.3, 0, w => nha(w, 'gach'), .52); q.at(.55, 0, .55, 0, w => heo(w, 'chay', '#ffd23f'), .45); q.at(1.05, 0, .6, 0, w => heo(w, '', '#8a5fd0'), .45); },
      q => { q.at(.65, 0, -.3, 0, w => nha(w, 'gach', 1), .82); q.at(-1.15, 0, .3, 0, w => soi(w, 'met'), .92); }],
  };
  const VI = {                                                         // cảnh của ba lý do
    rua: { ok: q => { q.at(1.6, 0, -.3, 0, w => co(w, -.1, 1.9)); q.at(-.1, 0, .25, 0, w => rua(w, 'mohoi'), 1); }, no: q => q.at(.3, 0, .2, 0, w => rua(w, 'nhanh'), 1), no2: q => q.at(-.2, 0, .2, 0, w => tho(w, 'dau'), 1.1) },
    heo: { ok: q => { q.at(-.75, 0, -.3, 0, w => nha(w, 'gach'), .75); q.at(.95, 0, .3, 0, w => heo(w, 'xay', '#3fa9f5'), 1); for (let i = 0; i < 3; i++) q.box(1.65, i * .16, -.1 + (i % 2) * .1, .4, .15, .24, '#e0604f'); }, no: q => q.at(-.2, 0, .2, 0, w => soi(w, 'ngu'), 1.1), no2: q => { q.at(.85, 0, -.3, 0, w => nha(w, 'gach'), .72); q.at(-1, 0, .3, 0, w => soi(w, 'dung'), 1); } },
  };
  const khung = (q, ve, dem) => {
    q.box(0, 0, 0, 4.2, .24, 1.9, GOLD); q.box(0, .24, -.8, 3.9, 2.8, .1, dem ? '#5a6bb8' : '#9fdcff', { top: dem ? '#8b93dd' : '#e4f7ff', flat: 1 }); q.box(0, .24, .02, 3.9, .1, 1.62, '#7fd35f', { flat: 1 }); q.ball(1.45, 2.6, -.72, .26, dem ? '#fff6c4' : '#ffd23f', { seg: 9, sz: .3, flat: 1 });
    for (const s of [-1, 1]) { q.box(s * 2.02, .24, -.78, .2, 2.9, .22, GOLD); q.ball(s * 2.02, 3.24, -.78, .2, '#ff7aa2', { seg: 8 }); } q.box(0, 3.02, -.78, 4.2, .2, .22, GOLD); q.at(0, .34, 0, 0, ve);
  };
  const tranh = (s, k) => q => khung(q, CANH[s][k]), lui = (f, z = -2.4) => q => q.at(0, 0, z, 0, f);

  // ---------- Quái Mây: đám mây tím nghịch ngợm, má phồng, đội nơ nốt nhạc
  // vẽ gọn (dưới 900 tam giác), chân ở gốc, cao chừng 2,4, nhìn ra nam: vừa để diễn, vừa đưa cho khung (quai)
  const mayVe = q => {
    const c = '#d9ccff', d = '#c3b0fa'; q.ball(0, 1.12, 0, .8, c, { seg: 9, sy: .85, sz: .78 }); q.ball(0, 1.95, -.05, .36, d, { seg: 6 });
    for (const s of [-1, 1]) {
      q.ball(s * .74, 1, 0, .52, c, { seg: 7, sy: .88 }); q.ball(s * .42, 1.6, -.08, .47, c, { seg: 6 });
      q.cyl(s * .32, .12, 0, .09, .5, d, { seg: 4 }); q.ball(s * .34, .12, .1, .2, '#ff7a6b', { seg: 5, sy: .6, sz: 1.4 });
      q.ball(s * .29, 1.24, .55, .17, '#fff', { seg: 6, sy: 1.2, sz: .6 }); q.ball(s * .27, 1.23, .65, .085, INK, { seg: 5 }); q.box(s * .3, 1.52 + s * .04, .6, .22, .05, .05, INK, { rz: .14 }); q.ball(s * .54, .98, .5, .15, '#ff9fc4', { seg: 5, sy: .75, sz: .5 });
      q.cone(s * .15, 2.2, .2, .15, .3, '#ff7a6b', { seg: 4, rz: s * PI / 2 });
    }
    q.ball(0, 2.2, .22, .1, GOLD, { seg: 5 }); q.ball(0, .95, .6, .21, '#8f3f6b', { seg: 7, sy: .62, sz: .5 }); q.box(0, 1.02, .7, .15, .07, .03, '#fff');
  };
  const LOOK = {
    tho: { kind: 'rabbit', color: '#e3b98d', top: '#ff6b6b', bottom: '#3fa9f5', s: 1.15, extraHead(p) { p.ring(0, .98, 0, .47, .08, '#3fa9f5', { rx: PI / 2, seg: 16 }); p.box(0, .17, .66, .13, .1, .04, '#fff'); for (const e of [-1, 1]) p.ball(e * .21, 1.52, .13, .07, '#ffb3c4', { seg: 6, sy: 4, rz: -e * .15 }); }, extraBody(p) { p.sign(0, .85, .5, '1', { w: .42, h: .42, board: false }); } }, soi: { kind: 'fox', color: '#9aa3b5', top: '#7f89a0', belly: '#e6e9f0', s: 1.3, extraBody(p) { p.ring(0, 1.42, 0, .42, .12, '#4fb0f0', { rx: PI / 2, seg: 14 }); p.box(.3, .95, .42, .22, .45, .1, '#4fb0f0'); } },
    heo1: { kind: 'pig', top: '#ffd23f', hat: 'straw', hatColor: '#ff9f43', s: .85 }, heo2: { kind: 'pig', top: '#8a5fd0', hat: 'cap', hatColor: '#c68642', s: .85 }, meo: { kind: 'panda', top: '#ff9f43', s: .85 }, ech: { kind: 'frog', top: '#4fb0f0', s: .85 },
  };

  // ---------- dựng cảnh cho một lượt chơi
  function san(m) {
    const T = window.THREE, dead = { v: false }; m.clean(() => { dead.v = true; });
    const ve = (b, x, y, z, o) => m.prop(b, x, y, z, o);
    // diễn viên biết đi, biết cười; tự dọn
    const vai = (id, x, z, yaw = 0) => {
      const v = C.villager(LOOK[id]), h = new T.Group(), a = { v, g: h, x, z, yaw, anim: 'idle', go: null }, seed = Math.random() * 5; h.add(v.g); C.scene.add(h); C.shadow(h, 1); let t0 = C.now;
      const k = t => { const dt = Math.min(.1, t - t0); t0 = t; if (a.go) { const q = a.go, e = q.pts[0], d = hyp(e.x - a.x, e.z - a.z), s = Math.min(d, q.v * dt * (C.auto ? 5 : 1)); if (d < .15) { q.pts.shift(); if (!q.pts.length) { a.go = null; a.anim = 'idle'; q.res(); } } else { a.x += (e.x - a.x) / d * s; a.z += (e.z - a.z) / d * s; a.yaw = Math.atan2(e.x - a.x, e.z - a.z); a.anim = 'walk'; } } v.pose(a.anim, t + seed); h.position.set(a.x, .14, a.z); h.rotation.y = a.yaw; };
      W.ticks.add(k); k(C.now); a.di = (tx, tz, v2 = 5, thang) => m.guard(new Promise(res => { if (a.go) a.go.res(); let pts = thang ? [] : C.path(a.x, a.z, tx, tz).slice(1); if (!pts.length) pts = [{ x: tx, z: tz }]; a.go = { pts, v: v2, res }; }));
      a.remove = () => { W.ticks.delete(k); if (a.go) { const r = a.go.res; a.go = null; r(); } C.scene.remove(h); C.unshadow(h); h.traverse(o => o.geometry && o.geometry.dispose()); }; m.clean(a.remove); return a;
    };
    // bé mặc đồ diễn: gắn vào hình của bé
    const mac = b => { const p = new C.Paint(); b(p); const g = p.mesh(); C.hero.a.root.add(g); const ac = C.hero.a.rig && C.hero.a.rig.accCape; if (ac) ac.g.visible = false;      // áo choàng của bé che mất mai rùa, đuôi heo: cất tạm
      let on = true; const bo = () => { if (!on) return; on = false; if (ac) ac.g.visible = true; C.hero.a.root.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }; m.clean(bo); return bo; };
    // gió: các vệt trắng bay từ a tới b
    const phu = async (a, b, y = 1.6) => { G.sfx('pop'); const g = ve(q => { for (let i = 0; i < 9; i++) { q.box((i * .7) % 2.4 - 1.2, (i * .37) % 1.6 - .8, (i % 3) * .5 - .5, 1.1, .08, .08, '#fff', { flat: 1 }); q.ball((i * .7) % 2.4 - .6, (i * .37) % 1.6 - .76, (i % 3) * .5 - .5, .13, '#fff', { seg: 6, flat: 1 }); } }, a.x, y, a.z, { shadow: false, ry: Math.atan2(a.z - b.z, b.x - a.x) }); await g.move(b.x, y + .4, b.z, 750); g.remove(); };
    const may = (x, z, y = 3.4) => { const g = new T.Group(), p = new C.Paint(); mayVe(p); g.add(p.mesh()); C.scene.add(g); C.shadow(g, 1.3); const a = { g, x, y, z, yaw: 0, puff: 0 }; const k = t => { g.position.set(a.x, a.y - 1.5 + Math.sin(t * 2.2) * .18, a.z); g.rotation.y = a.yaw; g.rotation.z = Math.sin(t * 1.7) * .06; g.scale.setScalar(1.35 + a.puff * .36); }; W.ticks.add(k); k(C.now);
      a.bay = (tx, tz, ty = 3.4, ms = 900) => { const { x: x0, y: y0, z: z0 } = a; return m.tween(ms, u => { a.x = x0 + (tx - x0) * u; a.y = y0 + (ty - y0) * u; a.z = z0 + (tz - z0) * u; }); }; // trong lúc một câu hỏi đang mở thì Mây không ở sân (khung tự đặt bản quai)
      let bong = true; a.hien = v => { g.visible = v; if (v !== bong) { bong = v; if (v) C.shadow(g, 1.3); else C.unshadow(g); } }; a.di = (tx, tz, ty = 8) => a.bay(tx, tz, ty, 800).then(() => a.hien(false)); a.vao = (x0, z0, tx, tz, ty) => { a.x = x0; a.z = z0; a.y = 7; a.hien(true); return a.bay(tx, tz, ty); }; a.phong = () => m.tween(420, u => { a.puff = u; }).then(() => m.tween(160, u => { a.puff = 1 - u; })); a.remove = () => { W.ticks.delete(k); C.scene.remove(g); C.unshadow(g); g.traverse(o => o.geometry && o.geometry.dispose()); }; m.clean(a.remove); return a; };
    const mo = () => { while (P.frozen) C.freeze(false); }, khoa = () => { if (!P.frozen) C.freeze(true); };
    // cảnh dựng sẵn: khoá bé, đưa bé tới chỗ, quay máy
    const canh = async (x, z, s) => { khoa(); C.pal.spot = { x: x - 1.9, z: z + 1.1 }; if (s) m.shot({ yaw: 0, y: 1.8, dist: 15, pitch: .32, ...s }); if (C.auto && C.auto !== 'walk') C.tp(x, z); else await m.walk(x, z); }, het = () => { C.pal.spot = null; m.shot(null); mo(); };
    return { ve, vai, mac, phu, may, mo, khoa, canh, het, dead };
  }

  const NHAHAT = () => ({ x: C.blocks.music.x, z: C.blocks.music.z + 8 });

  // ---------- TRUYỆN 1: bé là Rùa, đua với Thỏ từ Nhà Hát, qua Bưu Điện, về đích ở Gara
  async function songRua(m, lv, D) {
    const s = S.rua, A = NHAHAT(), B = { x: C.blocks.post.x, z: A.z }, E = { x: C.blocks.garage.x, z: A.z };
    const vach = D.ve(q => { caro(q, 4.4, 3.4); q.slab(0, 1.4, 4.4, .4, '#fff', .05); }, A.x - 4, 0, A.z - 1.6), th = D.vai('tho', A.x - 1, A.z - .4, .5);
    D.mac(q => { q.ball(0, 1.02, -.34, .62, '#5cb85c', { seg: 14, sz: .55 }); q.ring(0, 1.02, -.24, .58, .08, '#d9c26a', { seg: 16 }); for (const [x, y, z] of [[0, 1.05, -.66], [-.3, .82, -.58], [.3, .82, -.58], [-.27, 1.3, -.56], [.27, 1.3, -.56]]) q.ball(x, y, z, .15, '#3d8c3d', { seg: 6, sz: .5 }); });
    await D.canh(A.x - 3.4, A.z + 1, { x: A.x - 2, z: A.z, dist: 12.5 }); P.yaw = .9; await m.say([s.title, s.role]); th.anim = 'cheer'; th.yaw = -1.2; await m.say(s.cap[0]); th.anim = 'idle'; await m.nap(200);
    // Thỏ phóng vụt đi, bụi bay mù
    const cx = B.x - 4, cz = A.z - 5; G.sfx('star'); th.di(A.x - 30, A.z + 1.5, 15).then(() => { th.g.visible = false; th.x = cx; th.z = cz + 1; }).catch(() => {}); await m.nap(1300); D.het(); vach.remove();
    // các chặng: đi tới nơi, rồi chọn nghỉ hay đi tiếp. Cả chặng đường là một câu
    m.track({ key: 'di-mai-khong-nghi', label: 'Rùa đi mãi không nghỉ' }); let sai = 0;
    const nem = q => { q.box(0, 0, 0, 2.6, .5, 1.5, '#c98a4b'); q.soft(0, .4, 0, 2.5, .4, 1.4, '#8fd3ff', { b: .15 }); q.soft(-.85, .72, 0, .7, .28, 1, '#fff', { b: .12 }); q.box(-1.3, 0, 0, .18, 1.5, 1.6, '#a86a34'); }, vong = q => { for (const e of [-1, 1]) { q.cyl(e * 1.7, 0, 0, .12, 2, '#a0673a', { seg: 7 }); } for (let i = 0; i < 9; i++) { const u = (i - 4) / 4; q.box(u * 1.45, .55 + u * u * .95, 0, .42, .1, 1.1, i % 2 ? '#ff9fc4' : '#fffaf0', { rz: Math.atan(u * 1.3) }); } };
    const ghe = q => { q.soft(0, .3, 0, 2, .45, 1.3, '#ff9f6b', { b: .18 }); q.soft(0, .5, -.55, 2, 1.3, .4, '#ff8a5a', { b: .18 }); for (const e of [-1, 1]) q.soft(e * 1, .3, .05, .35, .85, 1.3, '#ff8a5a', { b: .14 }); }, codich = q => { caro(q, 2.6, 2.7); q.at(0, 0, 0, 0, w => w.disc(0, 0, .8, '#fff')); };
    const chang = async (x, z, do_, dau) => {
      const g = P.frozen; if (g) D.mo(); await m.go({ x, z: z + 2.5 }, dau || {}); if (do_.den) await do_.den(); D.khoa(); C.pal.spot = { x: x + 3.6, z: z + 4.6 }; m.shot({ x, z: z - .4, y: 1.8, yaw: 0, dist: 17, pitch: .42 });
      const T1 = [m.station({ ok: 1, html: '🏁', cls: 'item', build: lui(codich, -1.6), y: 3.9 }, x - 4.6, z - 1, 7), m.station({ html: '💤', cls: 'item', build: lui(do_.ve, -1.9), y: 3.3 }, x + 3.8, z - 1, 1)]; let lan = 0; const hoi = () => m.say(lv === 1 ? L.re1 : L.re2); await hoi(); await m.tween(160, () => {});
      for (;;) {
        D.mo(); const k = await m.step(() => T1, { nag: () => hoi().catch(() => {}), bot: l => (C.auto === 'wrong' && lan < 2 && l.find(t => !t.o.ok && !t.armed)) || l.find(t => t.o.ok) }); D.khoa(); if (k.o.ok) break;
        if (lan >= 2) { k.shake(); G.sfx('wrong'); k.armed = true; continue; }
        lan++; sai++; k.shake(); await m.oops(); await m.say(s.cap[2]); k.cls('bad', false); k.armed = true; if (lan > 1) { T1[0].cls('glow', true); C.trailTo(T1[0]); await m.say(m.T.glow); } else await m.say(m.T.reask);
      }
      C.trailTo(null); T1[0].cls('glow', false); T1[0].cls('ok', true); G.sfx('correct'); await m.play('cheer', 500); T1.forEach(t => t.kill()); if (do_.xong) await do_.xong(); D.het();
    };
    await chang(B.x + 6.6, A.z + 3, { ve: nem }, { say: L.theo, icon: '🏁' });
    const goc = D.ve(q => { cay(q, 2.1); q.flowers(0, 1.3, 5, 3, 1); }, cx, 0, cz - 1), ngu = D.ve(q => tho(q, 'ngu'), cx + 1, 0, cz + 1.3, { s: 1.35 });
    await chang(B.x - 5.4, A.z, { ve: vong, den: async () => { D.khoa(); m.shot({ x: cx, z: cz + 2.4, y: 1.6, yaw: 0, dist: 12, pitch: .32 }); await m.say(s.cap[1]); }, xong: () => m.say(s.cap[2]) });
    if (lv > 1) await chang(E.x + 6.6, A.z, { ve: ghe });
    // về đích ở Gara
    const dich = D.ve(q => { caro(q, 6, 4.2); for (let i = 0; i < 9; i++) q.ball(-2.8 + i * .7, 4.5 + Math.sin(i) * .1, 0, .34, ['#ff7aa2', GOLD, '#7ed957', '#6cb8ff'][i % 4], { seg: 8 }); q.slab(0, .1, 5.6, .5, '#fff', .05); }, E.x - 6, 0, E.z - .5);
    await m.go({ x: E.x - 6, z: E.z }, { icon: '🏁' }); G.burst(); G.sfx('win'); ngu.remove(); goc.remove(); th.x = E.x + 8; th.z = E.z + 1.5; th.g.visible = true;
    await D.canh(E.x - 8, E.z + 1, { x: E.x - 5, z: E.z, dist: 15 }); P.yaw = .5; P.anim = 'cheer'; await Promise.all([th.di(E.x - 2.4, E.z + 1.6, 6, 1), m.say(s.cap[3])]); P.anim = 'idle'; th.yaw = -1.2; await m.good(); m.score(sai === 0);      // m.good ghi sổ học, m.score chấm điểm
    m.at = { x: E.x, z: E.z }; th.di(E.x + 9.5, E.z - 1, 5, 1).then(() => { th.yaw = -.5; }).catch(() => {});
    if (lv > 1) { dich.remove(); D.het(); await m.choose({ key: 'rua-ve-nhat', label: 'Rùa về thứ nhất', options: [1, 2, 3].map(n => ({ n, ok: n === 1, html: String(n), build: q => q.at(0, 0, -2.3, 0, w => { const h = [2, 1.4, .9][n - 1]; w.soft(0, 0, 0, 2.6, h, 1.6, [GOLD, '#cfd6e2', '#e0995a'][n - 1], { b: .12 }); w.sign(0, h * .18, .84, String(n), { w: h * .62, h: h * .62, bg: 'none', board: false }); }) })), ask: L.buc, explain: o => (o.n === 2 ? L.b2 : L.b3), brief: s.cap[3] }); }
    else { dich.remove(); D.het(); }
    return { ban: th };
  }

  // ---------- TRUYỆN 2: bé là chú heo, xây ba ngôi nhà ở sân Xưởng Vẽ
  async function songHeo(m, lv, D) {
    const s = S.heo, A = { x: C.blocks.art.x, z: C.blocks.art.z + 8 }, K = ['rom', 'go', 'gach'];
    D.mac(q => { for (const e of [-1, 1]) q.cone(e * .3, 2.12, 0, .17, .32, '#ff9ab0', { seg: 5, rz: -e * .35 }); q.ring(0, 1.95, 0, .52, .06, '#ff7aa2', { rx: PI / 2 + .1, seg: 16 }); for (let i = 0; i < 6; i++) q.ball(.1 * Math.sin(i * 1.4), .72 + i * .05, -.42 - i * .035, .06, '#ff9ab0', { seg: 6 }); });
    D.khoa(); await m.say([s.title, s.role]); D.mo(); const h1 = D.vai('heo1', A.x - 8.6, A.z + 1.4, .6), h2 = D.vai('heo2', A.x + 8.6, A.z + 1.4, -.6); await m.go(A, { say: L.theo, icon: '🐷' }); m.at = A;
    const mau = { rom: q => { for (let i = 0; i < 3; i++) q.cyl(0, .3 + (i === 2 ? .5 : 0), -.5, .34, 1, '#f5d26b', { seg: 9, rx: PI / 2 }); q.cyl(-.38, .34, -.5, .34, 1, '#f5d26b', { seg: 9, rx: PI / 2 }); q.cyl(.38, .34, -.5, .34, 1, '#ffe08a', { seg: 9, rx: PI / 2 }); q.cyl(0, .92, -.5, .34, 1, '#f5d26b', { seg: 9, rx: PI / 2 }); }, go: q => { for (let i = 0; i < 4; i++) q.box(0, i * .24, (i % 2) * .12, 1.7, .2, .5, i % 2 ? '#c68642' : '#a86a34'); }, gach: q => { for (let i = 0; i < 6; i++) q.box((i % 3 - 1) * .55 + (i > 2 ? .15 : 0), i > 2 ? .34 : 0, 0, .5, .3, .4, i % 2 ? '#e0604f' : '#c94f40'); } };
    const nen = k => q => q.at(0, 0, -3.4, 0, w => { w.box(0, 0, 0, 3.9, .16, 3, '#cbb693'); for (const [x, z] of [[-1.7, 1.2], [1.7, 1.2], [-1.7, -1.2], [1.7, -1.2]]) w.cyl(x, 0, z, .08, 1.6, NHA[k][1], { seg: 6 }); w.box(0, 1.5, 1.2, 3.5, .1, .1, NHA[k][1]); w.box(0, 1.5, -1.2, 3.5, .1, .1, NHA[k][1]); w.at(0, .16, .3, 0, mau[k], .8); }), nho = { rom: '🌾', go: '🪵', gach: '🧱' }, cho = {}, nhaP = {};
    const xong = []; await m.sort({ key: 'xay-ba-nha', label: 'Xây nhà rơm, nhà gỗ, nhà gạch', bins: K.map(k => ({ id: k, html: nho[k], cls: 'item', y: 4.4, build: nen(k), color: NHA[k][0] })), items: K.map(k => ({ bin: k, build: mau[k] })), ask: L.xay, explain: it => L[it.bin], shot: { dist: 20, y: 2.4 },
      placed: async it => { const t = W.pads.find(x => x.o.id === it.bin), p = new C.Paint(); nha(p, it.bin); const g = p.mesh(); g.position.set(0, .1, -3.4); t.pad.g.add(g); xong.push(g); G.sfx('star'); await m.tween(650, u => g.scale.set(1.5, Math.max(.02, 1.5 * u), 1.5)); },
      after: () => { for (const t of W.pads) if (K.includes(t.o.id)) { cho[t.o.id] = { x: t.x, z: t.z - 3.4 }; nhaP[t.o.id] = D.ve(q => nha(q, t.o.id), t.x, 0, t.z - 3.4, { s: 1.5 }); } } });
    // Sói tới thổi phù
    const truoc = k => ({ x: cho[k].x, z: cho[k].z + 3 }), soi_ = D.vai('soi', A.x - 13, A.z + 4, 1.2), nhin = (k, x = {}) => ({ x: cho[k].x, z: cho[k].z + 1.6, y: 1.9, dist: 14.5, pitch: .3, ...x });
    await D.canh(A.x, A.z + 5.4, { x: A.x, z: A.z - 2, dist: 21, pitch: .42 }); h1.di(cho.rom.x + 2.4, cho.rom.z + 2.6, 6, 1).catch(() => {}); h2.di(cho.go.x + 2.4, cho.go.z + 2.6, 6, 1).catch(() => {}); await m.say(s.cap[0]);
    const thoi = async (k, bay) => { await soi_.di(cho[k].x - 3.4, cho[k].z + 4.2, 8, 1); soi_.yaw = Math.atan2(3.4, -4.2); m.shot({ yaw: 0, ...nhin(k) }); await m.nap(500); soi_.anim = 'cheer'; await D.phu({ x: soi_.x + .6, z: soi_.z - .6 }, truoc(k)); soi_.anim = 'idle'; await bay(); };
    await Promise.all([thoi('rom', async () => { const g = nhaP.rom.g, y0 = g.position.y, x0 = g.position.x; const r = D.ve(q => { for (let i = 0; i < 22; i++) q.box(((i * 37) % 30) / 10 - 1.5, ((i * 53) % 24) / 10, ((i * 29) % 20) / 10 - 1, .8, .1, .1, i % 2 ? '#f5d26b' : '#d9a93a', { rz: i, ry: i * .7 }); }, cho.rom.x, .3, cho.rom.z, { shadow: false }); r.move(cho.rom.x + 6, 9, cho.rom.z - 3, 1500).then(() => r.remove()).catch(() => {}); h1.anim = 'cheer'; await m.tween(1200, u => { g.position.y = y0 + u * 8; g.position.x = x0 + u * 5; g.rotation.z = -u * 2.4; g.scale.setScalar(1.5 * (1 - u * .8)); }); nhaP.rom.remove(); D.ve(q => { for (let i = 0; i < 7; i++) q.box(((i * 37) % 24) / 10 - 1.2, .02, ((i * 29) % 16) / 10 - .8, .9, .09, .1, i % 2 ? '#f5d26b' : '#d9a93a', { ry: i }); }, cho.rom.x, 0, cho.rom.z, { shadow: false }); }), m.say(s.cap[1])]);
    h1.di(cho.go.x + 1, cho.go.z + 3.4, 7, 1).catch(() => {});
    const doGo = () => thoi('go', async () => { const g = nhaP.go.g; await m.tween(700, u => { g.rotation.z = -u * .55; g.scale.set(1.5, 1.5 * (1 - u * .55), 1.5); }); G.sfx('pop'); nhaP.go.remove(); nhaP.go = D.ve(q => { for (let i = 0; i < 9; i++) q.box(((i * 37) % 26) / 10 - 1.3, .05 + (i % 4) * .22, ((i * 29) % 18) / 10 - .9, 1.9, .14, .32, i % 2 ? '#c68642' : '#8b5a2b', { ry: i * .8, rz: (i % 3 - 1) * .16 }); q.at(.2, .7, 0, .3, w => w.roof(0, 0, 0, 3, .8, 2.2, '#8b5a2b', { rz: .22 })); }, cho.go.x, 0, cho.go.z); });
    const veNha = () => { h1.di(cho.gach.x - 1.5, cho.gach.z + 2.9, 7, 1).then(() => { h1.yaw = 0; }).catch(() => {}); h2.di(cho.gach.x + 1.5, cho.gach.z + 2.9, 7, 1).then(() => { h2.yaw = 0; }).catch(() => {}); };
    if (lv > 1) {
      await doGo(); m.shot({ x: A.x, z: A.z - 1.5, y: 2, yaw: 0, dist: 21, pitch: .5 }); C.pal.spot = { x: A.x - 3.4, z: A.z + 6.4 }; soi_.di(A.x - 11.5, A.z - 1, 7, 1).then(() => { soi_.yaw = 1.3; }).catch(() => {}); await m.tween(900, () => {}); D.mo();      // đợi máy quay lùi đủ thấy cả ba nhà
      await m.choose({ key: 'chay-nha-gach', label: 'Heo chạy sang nhà nào', options: K.map(k => ({ k, ok: k === 'gach', html: nho[k], cls: 'item', y: 3.2, at: { x: cho[k].x, z: cho[k].z + 5 }, color: NHA[k][0] })), ask: L.chay, explain: o => (o.k === 'rom' ? L.romMat : L.goDo), brief: () => s.cap[2], after: () => { veNha(); return s.cap[2]; } });
    } else { await Promise.all([doGo(), m.say(s.cap[2])]); veNha(); D.het(); await m.go({ x: cho.gach.x, z: cho.gach.z + 5 }, { icon: '🧱', r: 2 }); }
    await D.canh(cho.gach.x, cho.gach.z + 3.3, nhin('gach', { dist: 15.5, z: cho.gach.z + 2.4 })); P.yaw = 0;
    await soi_.di(cho.gach.x - 4.6, cho.gach.z + 5.2, 8, 1); soi_.yaw = 2.3; for (let i = 0; i < 2; i++) { soi_.anim = 'cheer'; await D.phu({ x: soi_.x + .6, z: soi_.z - .6 }, truoc('gach')); soi_.anim = 'idle'; }
    const met = D.ve(q => soi(q, 'met'), soi_.x, 0, soi_.z, { s: 1.45 }); soi_.g.visible = false; P.anim = h1.anim = h2.anim = 'cheer'; await m.say(s.cap[3]); P.anim = h1.anim = h2.anim = 'idle';
    met.remove(); soi_.g.visible = true; await soi_.di(A.x - 13, A.z + 6, 7, 1); soi_.g.visible = false; for (const k of K) nhaP[k].remove(); D.ve(q => nha(q, 'gach'), A.x + 9, 0, A.z - 6.6, { s: 1.15 }); h1.di(A.x + 7.2, A.z - 3.6, 6, 1).then(() => { h1.yaw = 0; }).catch(() => {}); h2.di(A.x + 10.4, A.z - 3.6, 6, 1).then(() => { h2.yaw = 0; }).catch(() => {}); D.het();
    return { ban: soi_, heo: [h1, h2] };
  }

  const pickStory = lv => { const b = G.LS.get('city_c_story', {}), k = b.last ? (b.last === 'rua' ? 'heo' : 'rua') : lv === 2 ? 'heo' : 'rua'; G.LS.set('city_c_story', { last: k }); return k; };      // chơi lại thì đổi truyện

  async function steps(m, lv) {
    m.unride(); (W.locks || []).forEach(l => { l.hide = true; }); m.clean(() => (W.locks || []).forEach(l => { l.hide = false; }));      // đi bộ cả truyện; giấu nhãn khoá xe ở Gara cho thoáng
    const D = san(m), k = pickStory(lv), s = S[k], kh = k === 'rua' ? 'heo' : 'rua', H = NHAHAT(), X4 = [-8.1, -2.7, 2.7, 8.1], X3 = [-6.6, 0, 6.6];
    const { ban, heo: hai } = await (k === 'rua' ? songRua : songHeo)(m, lv, D), Q = m.at;

    // ---------- Mây hiện ra, thổi bay bốn khung tranh vừa sống qua
    await D.canh(Q.x, Q.z + 3.4, { x: Q.x, z: Q.z - 2, y: 2.4, dist: 21, pitch: .36 }); P.yaw = PI;
    const T0 = []; for (let i = 0; i < 4; i++) { const t = D.ve(tranh(k, i), Q.x + X4[i] * .98, 0, Q.z - 4.2); T0.push(t); t.g.scale.setScalar(.01); G.sfx('pop'); await m.tween(260, u => t.g.scale.setScalar(Math.max(.01, u))); }
    const may = D.may(Q.x + 15, Q.z - 1, 6); await may.bay(Q.x + 5, Q.z + 1, 3.6); may.yaw = -.5; await may.phong(); T0.forEach((t, i) => t.move(Q.x + X4[i] * 2.4, 11, Q.z - 14 - i, 1200, 2).catch(() => {})); m.tween(1200, u => T0.forEach((t, i) => { t.g.rotation.z = u * (i % 2 ? 2 : -2); t.g.scale.setScalar(1 - u * .6); })).catch(() => {}); D.phu({ x: may.x, z: may.z }, { x: Q.x - 4, z: Q.z - 6 }, 3).catch(() => {});
    await m.say(L.may); T0.forEach(t => t.remove()); await may.di(Q.x + 14, Q.z - 8); D.het();
    if (lv < 3) {                                                    // tìm lại tranh của truyện mình, đừng lấy tranh truyện khác
      const them = G.shuffle([0, 1, 2, 3]).slice(0, 2), cho = [[-8.4, -4.6], [-2.8, -5], [2.8, -5], [8.4, -4.6], [-8.6, 1], [8.6, 1]].map(([x, z]) => ({ x: Q.x + x, z: Q.z + z })), co3 = lv === 1 ? [0, 1, 3] : [0, 1, 2, 3], muc = [...co3.map(i => ({ ok: true, y: 1.1, build: lui(tranh(k, i), -1.4) })), ...them.map(i => ({ ok: false, y: 1.1, build: lui(tranh(kh, i), -1.4) }))];
      ban.g.visible = false; if (hai) hai[0].g.visible = hai[1].g.visible = false; await m.collect({ key: 'tranh-' + k, label: 'Tìm tranh của ' + (k === 'rua' ? 'Thỏ và Rùa' : 'Ba chú heo'), items: muc, spots: G.shuffle(cho.slice(0, muc.length)), ask: s.nhat, explain: S[kh].cua, shot: { x: Q.x, z: Q.z - .6, y: 1.6, yaw: 0, dist: 23, pitch: .6 } });
    }

    // ---------- về Nhà Hát
    ban.g.visible = false; if (hai) hai.forEach(h => { h.g.visible = false; }); m.carry({ build: q => { for (let i = 0; i < 4; i++) q.at((i % 2 - .5) * .12, i * .16, 0, i * .16, w => { w.box(0, 0, 0, 1.5, .13, 1.1, GOLD); w.box(0, .09, 0, 1.25, .06, .86, '#9fdcff'); }); } }); await m.go('music', { say: L.ve, icon: '🎵' }); m.carry(null); m.at = H;
    const so = (i, at) => m.label(`<div class="CT-c item">${i + 1}</div>`, at, { far: 300, min: .5, max: .85, ref: 18 });

    if (lv < 3) {
      const co3 = lv === 1 ? [0, 1, 3] : [0, 1, 2, 3], nhan = []; let pos = 0, dau = true;
      await m.order({ key: 'thu-tu-' + k, label: 'Xếp thứ tự ' + (k === 'rua' ? 'Thỏ và Rùa' : 'Ba chú heo'), gap: lv === 1 ? 6.4 : 5.3, items: co3.map((c, i) => ({ c, pos: i, y: 1.3, build: lui(tranh(k, c)) })), shot: { dist: lv === 1 ? 20 : 22, y: 2.4, z: H.z - 2 }, ask: () => { const a = ASK[co3[pos]]; if (dau) { dau = false; return [L.mess, a]; } return a; },
        explain: () => [L.later, L.think, line(k, co3[pos])], brief: () => line(k, co3[pos]), placed: async (o, i) => { const t = W.pads.find(x => x.o === o); nhan.push(so(o.c === 3 && lv === 1 ? 2 : i, () => ({ x: t.x, y: 4.9, z: t.z - 2.4 }))); await m.say(line(k, o.c)); pos = i + 1; if (pos < co3.length) await m.say(ASK[co3[pos]]); } }); nhan.forEach(l => l.remove());
    }

    // ---------- giá tranh: các khung đứng thành hàng
    const day = {}; const dung = (l, xs) => l.forEach((c, i) => { day[c] = D.ve(tranh(k, c), H.x + xs[i], 0, H.z - 6); }), bo = () => Object.keys(day).forEach(c => { day[c].remove(); delete day[c]; });
    // mang tranh còn lại chèn vào đúng khe. Sai một lần thì khung xáo chỗ các ô, nên số của khe phải tính theo chỗ ô đang đứng
    const chen = async thieu => {
      const con = [0, 1, 2, 3].filter(c => c !== thieu), hai2 = lv === 1, khe = hai2 ? [1, 2] : [0, 1, 2, 3]; if (!day[con[0]]) dung(con, X3);
      await m.sort({ key: `chen-${k}${thieu + 1}`, label: `Tranh thứ ${thieu + 1} đứng ở đâu`, gap: 6.6, bins: khe.map(g => ({ get id() { const t = W.pads.find(p => p.o === this); return t ? Math.round((t.x - H.x) / 6.6 + 1.5) : g; }, html: '⬆️', cls: 'item', y: 1.9, ref: 16 })), items: [{ bin: thieu, build: q => { q.at(0, 0, .5, 0, tranh(k, thieu), .62); q.at(0, 0, -.5, PI, tranh(k, thieu), .62); } }], ask: L.chen, explain: () => [line(k, thieu), s.why[thieu]], brief: () => line(k, thieu), shot: { dist: hai2 ? 20 : 23, y: 2.6, z: H.z - 2.2 },
        after: async () => { m.carry(null); day[thieu] = D.ve(tranh(k, thieu), H.x + X4[thieu], 3, H.z - 6); await Promise.all([...con.map(c => day[c].move(H.x + X4[c], 0, H.z - 6, 600)), day[thieu].move(H.x + X4[thieu], 0, H.z - 6, 700)]); G.sfx('star'); await m.say(s.why[thieu]); } });
    };
    if (lv === 1) await chen(2);
    if (lv === 3) {
      const thieu = rnd(3), con = [0, 1, 2, 3].filter(c => c !== thieu); dung(con, X3);
      const ds = [{ ok: true, y: 1.1, build: lui(tranh(k, thieu), -1) }, ...G.shuffle(con).slice(0, 2).map(c => ({ ok: false, co: 1, y: 1.1, build: lui(tranh(k, c), -1) })), { ok: false, y: 1.1, build: lui(tranh(kh, rnd(4)), -1) }];
      await m.collect({ key: `thieu-${k}${thieu + 1}`, label: `Tìm tranh thiếu: tranh thứ ${thieu + 1}`, items: ds, spots: G.shuffle([-8.4, -2.8, 2.8, 8.4]).map(x => ({ x: H.x + x, z: H.z + 3 })), ask: L.thieu, explain: o => (o.co ? L.co : S[kh].cua), brief: () => line(k, thieu), shot: { x: H.x, z: H.z - .8, y: 1.6, yaw: 0, dist: 23, pitch: .62 } });
      await chen(thieu);
    }
    if (lv > 1) {                                                      // Mây đổi chỗ, bé đổi lại từng cặp
      if (!day[0]) dung([0, 1, 2, 3], X4); await D.canh(H.x, H.z + 4.4, { x: H.x, z: H.z - 2, y: 2.4, dist: 22.5, pitch: .5 }); P.yaw = PI; await may.vao(H.x + 14, H.z - 6, H.x + 9.6, H.z - 1, 3.8); may.yaw = -.5; let a = [0, 1, 2, 3]; const dao = l => l.reduce((n, v, i) => n + l.slice(i + 1).filter(w => w < v).length, 0);
      if (lv === 2) { const i = rnd(3);[a[i], a[i + 1]] = [a[i + 1], a[i]]; } else do a = G.shuffle(a); while (dao(a) < 2 || dao(a) > 3); const goc = a.slice(), toi = (ms, cung = 0) => Promise.all(a.map((c, i) => Math.abs(day[c].x - H.x - X4[i]) > .1 ? day[c].move(H.x + X4[i], 0, H.z - 6, ms, cung) : null)), doi = async i => { [a[i], a[i + 1]] = [a[i + 1], a[i]]; await toi(480, 1.6); }; await Promise.all([may.phong(), toi(700, 2), m.say(L.doi)]); await may.di(H.x + 15, H.z - 7);
      const nhan = [0, 1, 2, 3].map(i => so(i, { x: H.x + X4[i], y: 5, z: H.z - 6 })), kho = () => a.findIndex((c, i) => c !== i);
      await m.make({ key: 'doi-cho-' + k, label: 'Đổi chỗ tranh cho đúng thứ tự', xem: () => a, build: api => { for (let i = 0; i < 3; i++) api.pad(-5.4 + i * 5.4, -.6, '↔️', () => doi(i), { y: 1, color: ['#8fd3ff', '#ffd97a', '#cdb4ff'][i] }); }, check: () => (kho() < 0 ? true : kho()), reset: () => { a = goc.slice(); toi(400).catch(() => {}); }, wrong: () => {}, solve: async nhanh => { for (let v = 0; v < 6 && kho() >= 0; v++) for (let i = 0; i < 3; i++) if (a[i] > a[i + 1]) { await doi(i); if (!nhanh) await m.nap(450); } },
        ask: L.doi2, explain: r => [L.think, line(k, r)], shot: { x: 0, z: -2, y: 2.4, dist: 22.5, pitch: .5 }, okAt: [9.6, 4.8] }); nhan.forEach(l => l.remove());
    }

    // ---------- vì sao
    bo(); const ds = [['ok', s.ok], ['no', s.no], ['no2', s.no2]].slice(0, lv === 1 ? 2 : 3);
    await m.choose({ key: 'vi-sao-' + k, label: k === 'rua' ? 'Vì sao Rùa thắng' : 'Vì sao nhà gạch không đổ', gap: 6.4, options: ds.map(([id, say]) => ({ id, say, ok: id === 'ok', y: 1.3, build: lui(q => khung(q, VI[k][id], id === 'no' && k === 'heo')) })), shot: { dist: 20, y: 2.4, z: H.z - 2 },
      ask: async again => { await m.say(again ? s.q : [L.qtime, s.q]); for (const t of W.pads.slice().sort((x, y) => x.x - y.x)) { t.cls('glow', true); await m.say(t.o.say); t.cls('glow', false); } }, explain: o => (o.id === 'no2' ? [].concat(s.ex2, s.ex[1]) : s.ex), brief: () => s.ex[1], after: s.moral });

    // ---------- kể lại cho khán giả thú (không chấm điểm): kể xong một tranh thì đi tới nút xanh ở tranh sau
    dung([0, 1, 2, 3], X4); D.khoa(); const them = k === 'rua' ? [] : hai; ban.g.visible = true; ban.x = H.x - 8.9; ban.z = H.z + 6.4; ban.yaw = PI - .5; const kg = [ban, ...them, D.vai('meo', H.x + 6.2, H.z + 6.8, PI + .35), D.vai('ech', H.x + 8.8, H.z + 6.4, PI + .5)]; if (hai) { hai.forEach((h, i) => { h.g.visible = true; h.x = H.x - 6.2 + i * 2.2; h.z = H.z + 7; h.yaw = PI - .3; }); } may.vao(H.x + 15, H.z - 5, H.x + 10.8, H.z + .4, 3.9).catch(() => {}); may.yaw = -.9;
    await D.canh(H.x + X4[0], H.z - 2.4, { x: H.x, z: H.z - 1, y: 1.8, dist: 23, pitch: .46 }); C.pal.spot = { x: H.x - 3.6, z: H.z + 6.2 }; P.yaw = 0; await m.say(s.loi); await m.say(L.retell); let den = null;
    const nhan = [0, 1, 2, 3].map(i => so(i, { x: H.x + X4[i], y: 5, z: H.z - 6 }));
    for (let i = 0; i < 4; i++) {
      D.khoa(); day[i].move(day[i].x, .7, H.z - 5.4, 300).catch(() => {}); if (den) den.remove(); den = D.ve(q => { q.disc(0, 0, 1.5, '#fff3a8', .06); }, H.x + X4[i], 0, H.z - 2.4, { shadow: false }); await m.say(RET[i]);
      const ok = m.station({ ok: 1, html: '✔', color: '#7ed957', cls: 'item', y: 2 }, i < 3 ? H.x + X4[i + 1] : H.x + 3.2, i < 3 ? H.z - 2.4 : H.z + 1.4, 3), goi = m.station({ html: '💡', color: '#ffe38a', cls: 'item', y: 2 }, H.x + X4[i] + (i === 3 ? 1 : 0), H.z + 2, 2); await m.tween(160, () => {});
      for (;;) { D.mo(); const t = await m.step(() => [ok, goi], { bot: () => ok }); D.khoa(); if (t === ok) break; t.armed = true; G.sfx('pop'); await m.say(s.cap[i]); }
      ok.kill(); goi.kill(); kg.forEach(a => { a.anim = 'cheer'; }); G.sfx('correct'); G.burst(); await day[i].move(day[i].x, 0, H.z - 6, 300); await m.nap(350); kg.forEach(a => { a.anim = 'idle'; });
    }
    den.remove(); nhan.forEach(l => l.remove()); await m.say(L.retok);

    // ---------- phần thưởng: cầu vồng trên sân, chìa khoá vàng, Mây thành bạn
    await D.canh(H.x, H.z - 1.6, { x: H.x, z: H.z - 1.4, y: 3.6, dist: 22, pitch: .24 }); P.yaw = 0; const cv = D.ve(q => ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0'].forEach((c, i) => q.ring(0, 0, 0, 9.4 - i * .5, .26, c, { seg: 40, flat: 1 })), H.x, -.3, H.z - 8.2, { shadow: false }); cv.g.scale.setScalar(.01); await m.tween(900, u => cv.g.scale.setScalar(Math.max(.01, u)));
    m.carry({ build: q => { q.ring(0, 1.35, 0, .42, .13, GOLD, { seg: 16 }); q.cyl(0, 0, 0, .12, 1, GOLD, { seg: 9 }); q.box(.25, .05, 0, .4, .16, .16, GOLD); q.box(.2, .32, 0, .3, .14, .16, GOLD); q.ball(0, 1.35, 0, .2, '#ff7aa2', { seg: 8 }); } }); may.bay(H.x + 3.6, H.z - 1.4, 3).catch(() => {}); may.yaw = -.3; kg.forEach(a => { a.anim = 'cheer'; }); P.anim = 'cheer'; await m.say(L.thich);
  }

  const story = h => ['Hôm nay mình nghe kể chuyện, rồi ' + h + ' kể lại nhé.', L.vao], end = h => ['Con kể chuyện giỏi quá!', h + ' được chìa khoá Kể Lại Truyện rồi!'];
  C.mission({ id: 'c_story', thay: 'ch_story', kid: 'bum', area: 'kn', skill: 'kn.truyen', title: 'Bước vào trong truyện', icon: '📚', giver: 'nmusic', levels: 3, total: [5, 6, 6], story, end, steps, quai: mayVe,
    lines: h => [...story(h), ...end(h), ...Object.values(L), ...ASK, ...RET, ...Object.entries(S).flatMap(([k, s]) => [s.title, s.role, ...s.cap, ...[0, 1, 2, 3].map(i => line(k, i)), s.q, s.ok, s.no, s.no2, ...s.ex, s.ex2, ...s.why, s.moral, s.nhat, s.cua, s.loi])] });
})();


// Nhiệm vụ "Xưởng Bó Que" (thay bài cũ lessons2_tens.js): 11 tới 19 là một bó mười que và que lẻ.
// Bum làm chủ xưởng que ở chợ. Chồn Xù mê nơ, tháo nơ làm que đổ khắp sân. Bé nhặt que, đủ mười thì nơ tự buộc, thêm que lẻ,
// giao đúng số que cho Trường Vui dựng hàng rào, giàn hoa, đèn lồng, rồi tặng Chồn cái nơ cũ.
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', PINK = '#ff3d7f', cap = s => s[0].toUpperCase() + s.slice(1);
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), pick = l => l[Math.floor(Math.random() * l.length)], u = n => n - 10;

  // ---------- lời. O: nguyên văn bài cũ; V: đã có giọng ở việc khác; T: câu mới
  const O = {
    here: 'Ở đây, mười que buộc thành một bó.', tied: 'Đủ mười que, buộc thành một bó!', ten: 'Một bó là mười que.', because: 'Con biết vì một bó là mười que.',
    many: 'Nhiều que quá rồi.', few: 'Còn thiếu que rồi.', noTie: 'Chưa đủ mười que để buộc bó.', first: 'Đếm mười que trước.', add: 'Có một bó rồi, con thêm mấy que lẻ nữa?', end: 'Xưởng Bó Que xong việc rồi! Con giỏi quá!',
    build: n => `Con làm số ${N[n]} nhé.`, comp: k => `Một bó và ${N[k]} que là mấy?`, dec: n => `${cap(N[n])} gồm mấy bó và mấy que?`,
    is: n => `${cap(N[n])} là một bó và ${N[u(n)]} que.`, unit: n => `${cap(N[n])} gồm một chục và ${N[u(n)]} đơn vị.`, loose: k => `Có ${N[k]} que lẻ.`,
  };
  const V = {
    have: n => `Con có ${N[n]} que.`, join: k => `Gộp mười que thành một bó, còn ${N[k]} que.`, tag: 'Con nhặt hết các nhãn sai nhé.', tagNo: 'Nhãn này viết đúng rồi con.', tagOk: 'Con tinh mắt quá, nhãn này sai thật.',
    ord: 'Con đi từ ít nhất đến nhiều nhất nhé.', cmp: 'Cùng một chục thì mình so số đơn vị.', ride: 'Con lên xe đi giao hàng nhé!', to: 'Đơn này giao tới Trường Vui.', near: 'Tới nơi rồi! Con xuống xe đi bộ vào nhé.', sorry: 'Tớ xin lỗi cả phố nhé!',
  };
  const T = {
    grab: 'Hi hi! Nơ đẹp quá, cho tớ nhé!', spill: 'Ơ kìa! Chồn Xù tháo nơ, que đổ khắp sân rồi!', how: 'Con nhặt que, đủ mười thì nơ tự buộc lại.', clump: 'Có chỗ nhiều que dính nhau. Con nhìn kỹ nhé.',
    fake: 'Chồn Xù buộc thử, có bó chưa đủ mười que.', real: 'Con nhặt hết các bó đủ mười que nhé.', tags: 'Chồn Xù đổi mấy tấm nhãn rồi.',
    sort: 'Con mang que tới chỗ có đúng số đó nhé.', sort3: 'Con mang số tới đúng chồng que nhé.', shelf: 'Con lấy đúng số bó và số que nhé.', lantern: 'Đèn lồng cần thêm que để đứng vững.', two: 'Con gộp hai đống que lại. Có tất cả mấy que?',
    built: 'Oa! Hàng rào, giàn hoa, đèn lồng xong rồi!', wish: 'Tớ ước có một cái nơ của riêng tớ.', give: 'Con lại gần, tặng Chồn Xù cái nơ cũ nhé.', thanks: 'Đuôi tớ có nơ rồi! Cám ơn chủ xưởng!',
    where: n => `Chỗ nào có đúng ${N[n]} que?`,
  };
  const story = h => [`${h} ơi, hôm nay con làm chủ xưởng que giúp cô nhé!`, O.here];

  // ---------- vật 3D
  const stick = (p, x = 0, y = 0, z = 0, h = 1.35, r = .1) => { p.cyl(x, y, z, r, h, '#ffb347', { seg: 7 }); p.cyl(x, y + h - .28, z, r * 1.18, .3, '#ff5d5d', { seg: 7 }); };
  const bow = (p, x, y, z, s = 1) => p.at(x, y, z, 0, q => { for (const e of [-1, 1]) { q.ball(e * .24, .05, 0, .22, '#ff7aa2', { seg: 8, sy: .75, sz: .4, rz: e * .35 }); q.box(e * .13, -.38, 0, .1, .36, .05, PINK, { rz: e * .35 }); } q.ball(0, .05, .05, .11, '#c2185b', { seg: 7 }); }, s);
  const band = (p, x, y, z, w, d) => p.soft(x, y, z, w, .26, d, PINK, { b: .09 });
  // bó mười que: hai hàng năm, nơ hồng ở cả hai mặt
  const bundle = (p, x = 0, y = 0, z = 0) => { for (let i = 0; i < 10; i++) stick(p, x + (i % 5 - 2) * .22, y, z + (i < 5 ? .11 : -.11)); band(p, x, y + .5, z, 1.2, .52); bow(p, x, y + .66, z + .32); p.at(x, y + .66, z - .32, PI, q => bow(q, 0, 0, 0)); };
  // chồng que: b bó và k que lẻ; que lẻ xếp hàng trước năm, hàng sau đứng trên bậc cao
  const pile = (b, k, o = {}) => p => {
    const f = Math.min(5, k), W = b * 1.35 + (b && k ? .3 : 0) + f * .34, y = o.tray === false ? 0 : .2; let x = -W / 2;
    if (y) { p.soft(0, 0, 0, Math.max(1.6, W + .5), .22, 1.5, '#b9793f', { b: .07 }); if (k > 5) p.box(x + b * 1.35 + (b ? .3 : 0) + .85, .2, -.36, 1.8, .5, .4, '#d99a55'); }
    for (let i = 0; i < b; i++) { bundle(p, x + .675, y, 0); x += 1.35; } if (b) x += .3;
    for (let i = 0; i < k; i++) stick(p, x + (i % 5) * .34 + .17, y + (i < 5 ? 0 : .5), i < 5 ? .25 : -.36, 1.35, .115);
  };
  // khay mười lỗ: đếm được que trong bó
  const rack = n => p => {
    p.soft(0, 0, 0, 2.7, .3, 1.5, '#8a5a34', { b: .08 }); p.box(0, .28, -.36, 2.5, .55, .5, '#a86f42');
    for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * .48, back = i < 5, y = back ? .83 : .3, z = back ? -.36 : .32; if (i < n) stick(p, x, y, z, 1.25, .14); else p.disc(x, z, .15, INK, y + .02, { seg: 9 }); }
    band(p, 0, .62, .32, 2.5, .36); bow(p, 0, .78, .56, .9);
  };
  const clump = k => p => { const a = [[0, 0], [.3, .06], [.15, -.22]]; for (let i = 0; i < k; i++) stick(p, a[i][0] - (k > 1 ? .15 : 0), 0, a[i][1], 1.35, .13); p.disc(0, 0, .55, '#fff3c4', .04, { seg: 14 }); if (k > 1) p.cyl(0, .4, 0, .34, .14, '#7ed957', { seg: 10 }); };
  const table = p => { p.box(0, 0, 0, 6.4, .7, 1.6, '#c98a4b'); p.soft(0, .68, 0, 6.8, .2, 1.9, '#ffe1a0', { b: .08 }); p.box(0, .12, .82, 5.8, .42, .05, PINK); };
  // ba công trình chờ que: khung trống, rồi khung đã có que
  const WORK = {
    rao: (p, on) => { for (const s of [-1, 1]) { p.box(s * 1.75, 0, 0, .28, 1.9, .28, '#8a5a34'); p.ball(s * 1.75, 2, 0, .2, '#ffd23f', { seg: 8 }); } for (const y of [.5, 1.2]) p.box(0, y, -.1, 3.5, .14, .1, '#c98a4b'); if (on) { for (let i = 0; i < 10; i++) stick(p, -1.4 + i * .31, 0, .06, 1.7, .12); p.flowers(0, .7, 7, 3.2, .4); } },
    gian: (p, on) => { for (const s of [-1, 1]) p.box(s * 1.55, 0, 0, .22, 2.6, .22, '#5cae5a'); p.box(0, 2.6, 0, 3.7, .2, .5, '#5cae5a'); p.box(0, 0, 0, 3.4, .4, .8, '#a86f42'); if (on) { for (let i = 0; i < 8; i++) stick(p, -1.2 + i * .34, .3, 0, 2.2, .1); const c = ['#ff7aa2', '#ffd23f', '#b48cff', '#ffffff']; for (let i = 0; i < 13; i++) { const x = -1.6 + (i * 7 % 13) * .27, y = .8 + (i * 5 % 13) * .16; p.ball(x + .16, y - .1, .12, .17, '#4aa84e', { seg: 6, sy: .6 }); p.ball(x, y, .2, .2, c[i % 4], { seg: 7, sz: .6 }); p.ball(x, y, .32, .08, '#ffb800', { seg: 5 }); } } },
    den: (p, on) => { p.box(0, 0, 0, 2.6, .25, .9, '#7a5236'); for (const s of [-1, 1]) p.box(s * 1.15, .2, 0, .2, 2.5, .2, '#d9483f'); p.box(0, 2.6, 0, 3.4, .2, .4, '#d9483f'); if (on) for (let i = 0; i < 7; i++) stick(p, -.78 + i * .26, .2, -.1, 1.2, .1); for (const x of [-.7, .7]) { p.cyl(x, 2.4, 0, .03, .25, INK, { seg: 4 }); p.ball(x, 2.02, 0, .4, on ? '#ffd23f' : '#b9aFA6', { seg: 10, sy: .95 }); p.cyl(x, 1.55, 0, .16, .12, on ? '#ff5d5d' : '#8f8680', { seg: 7 }); p.cyl(x, 2.36, 0, .16, .1, on ? '#ff5d5d' : '#8f8680', { seg: 7 }); } },
  }, WK = Object.keys(WORK);
  const site = k => p => p.at(0, 0, -2.9, 0, q => WORK[k](q, false));
  // Chồn Xù: lông nâu mềm, mặt nạ sẫm, đuôi bông to ve vẩy
  const chon = tied => p => {
    const B = '#a8663a', D = '#5b3826', W = '#fff1dc';
    p.ball(0, .72, 0, .52, B, { seg: 12, sy: 1.25 }); p.ball(0, .68, .24, .36, W, { seg: 10, sy: 1.2, sz: .8 }); p.ball(0, 1.62, .05, .52, B, { seg: 14, sy: .88 });
    p.ball(0, 1.5, .4, .26, W, { seg: 9, sy: .75 }); p.ball(0, 1.58, .65, .08, INK, { seg: 7 }); p.box(0, 1.39, .62, .18, .045, .05, '#a8434f');
    for (const s of [-1, 1]) { p.ball(s * .22, 1.7, .4, .18, D, { seg: 8, sy: .8, sz: .6 }); p.ball(s * .21, 1.72, .5, .085, '#ffffff', { seg: 7 }); p.ball(s * .21, 1.72, .565, .05, INK, { seg: 6 }); p.ball(s * .38, 2.05, 0, .19, B, { seg: 8, sz: .5 }); p.ball(s * .38, 2.05, .08, .11, '#ffb3a0', { seg: 7, sz: .4 }); p.ball(s * .38, 1.46, .36, .09, '#ff9fb2', { seg: 6, sz: .5 }); p.ball(s * .5, .92, .22, .16, D, { seg: 7, sy: 1.5 }); p.ball(s * .26, .1, .18, .2, D, { seg: 7, sy: .55, sz: 1.4 }); }
    p.part(.3, .45, -.35, q => { q.ball(.25, .2, -.1, .28, B, { seg: 9 }); q.ball(.6, .6, -.15, .42, B, { seg: 10 }); q.ball(.82, 1.2, -.15, .48, B, { seg: 10 }); q.ball(.8, 1.75, -.12, .34, W, { seg: 9 }); if (tied) bow(q, .78, .82, .34, 1.5); }, (g, t) => { g.rotation.z = Math.sin(t * 5) * .16; });
  };
  // con quái đứng cạnh sân lúc hỏi: vẫn là Chồn Xù, bản nhẹ (dưới 900 tam giác), ôm khư khư cái nơ, mắt to mắt nhỏ, lè lưỡi
  const quai = p => {
    const B = '#a8663a', D = '#5b3826', W = '#fff1dc';
    p.ball(0, .72, 0, .54, B, { seg: 9, sy: 1.25 }); p.ball(0, .66, .24, .4, W, { seg: 6, sy: 1.15, sz: 1 }); p.ball(0, 1.66, .05, .56, B, { seg: 9, sy: .9 });
    p.ball(0, 1.48, .44, .27, W, { seg: 6, sy: .75 }); p.ball(0, 1.6, .69, .1, INK, { seg: 5 }); p.box(.07, 1.2, .62, .15, .2, .05, '#ff6f8f', { rz: .15 });
    for (const s of [-1, 1]) { const k = s > 0 ? 1.3 : .95; p.ball(s * .22, 1.8, .46, .15 * k, '#ffffff', { seg: 6, sz: .6 }); p.box(s * .2, 1.74, .53 + (k - .95) * .12, .1, .12, .05, INK); p.ball(s * .42, 2.13, 0, .2, B, { seg: 5, sz: .5 }); p.cyl(s * .27, 0, .16, .22, .16, D, { seg: 6 }); p.cyl(s * .56, .96, .16, .11, .52, D, { seg: 5, rx: 1.2, rz: s * .5 }); }
    p.part(.3, .45, -.35, q => { q.ball(.5, .35, -.12, .38, B, { seg: 6 }); q.ball(.82, 1, -.15, .46, B, { seg: 6 }); q.ball(.8, 1.6, -.12, .32, W, { seg: 6 }); }, (g, t) => { g.rotation.z = Math.sin(t * 5) * .16; });
    p.at(0, .86, .72, 0, q => { for (const e of [-1, 1]) { q.ball(e * .33, .05, 0, .3, '#ff7aa2', { seg: 5, sy: .8, sz: .45, rz: e * .35 }); q.box(e * .17, -.45, 0, .14, .42, .06, PINK, { rz: e * .35 }); } q.box(0, -.07, .02, .24, .26, .24, '#c2185b'); });
  };
  const sack = p => { p.ball(0, .55, 0, .62, '#e8c27a', { seg: 10, sy: .95 }); p.cyl(0, 1, 0, .22, .3, '#e8c27a', { r2: .4, seg: 9 }); p.ring(0, 1.05, 0, .24, .06, '#a86f42', { rx: PI / 2, seg: 10 }); bow(p, -.25, .7, .55, .8); bow(p, .3, .5, .55, .7); };

  // ---------- hình trên nhãn: khung mười ô và que lẻ
  const frame = (n, num) => { let s = ''; for (let i = 0; i < 10; i++) s += `<rect x="${4 + (i % 5) * 21}" y="${4 + (i < 5 ? 0 : 21)}" width="18" height="18" rx="5" fill="${i < n ? '#ffb347' : '#fff'}" stroke="${INK}" stroke-width="3"/>`; const k = Math.max(0, n - 10); for (let i = 0; i < k; i++) s += `<rect x="${120 + (i % 5) * 21}" y="${4 + (i < 5 ? 0 : 21)}" width="18" height="18" rx="5" fill="#ff8fb0" stroke="${INK}" stroke-width="3"/>`; const w = 112 + (k ? 4 + Math.min(5, k) * 21 : 0); return `<div style="display:flex;align-items:center;gap:10px">${num ? `<b>${n}</b>` : ''}<svg viewBox="0 0 ${w} 48" style="width:${w}px;height:48px">${s}</svg></div>`; };
  const sign = (n, dots) => `<div>${n}</div>${dots ? `<div style="zoom:.8;margin-top:4px">${frame(n)}</div>` : ''}`;
  const STK = '<svg viewBox="0 0 20 60" style="width:14px;height:42px"><rect x="4" y="3" width="12" height="54" rx="6" fill="#ffb347" stroke="#7a4a12" stroke-width="3"/><rect x="4" y="3" width="12" height="14" rx="5" fill="#ff5d5d" stroke="#7a4a12" stroke-width="3"/></svg>';

  async function steps(m, lv) {
    const L1 = lv === 1, L3 = lv === 3, P = C.player, M = C.blocks.market, D = C.blocks.school, yard = b => ({ x: b.x, z: b.z + 8 });
    const nums = lv === 1 ? [11, 12, 13, 14, 15] : lv === 2 ? range(12, 19) : range(13, 19); let pool = G.shuffle(nums);
    const take = f => { if (!pool.some(f)) pool = pool.concat(G.shuffle(nums)); return pool.splice(pool.findIndex(f), 1)[0]; }, say = (t, w) => { const r = m.say(t, w); r.catch(() => {}); return r; };
    // vật đội trên đầu luôn quay mặt về phía máy quay
    const T1 = C.W.ticks, face = () => { if (P.held) for (const c of P.held.children) c.rotation.y = -P.yaw; }; T1.add(face); m.clean(() => T1.delete(face));

    // ---------- mở màn: Chồn Xù tháo nơ
    const at = yard(M), X = at.x, Z = at.z, tz = Z - 7.6; m.prop(table, X, 0, tz); const show = [-2.1, 0, 2.1].map(x => m.prop(p => bundle(p), X + x, .88, tz, { shadow: false }));
    C.freeze(true); m.shot({ x: X + .5, z: tz + 1, y: 1.6, yaw: 0, dist: 11.5, pitch: .34 }); const ch = m.prop(chon(false), X + 9, 0, tz + 2.4); ch.g.rotation.y = -1.2;
    await ch.move(X + 3.6, 0, tz + 2.2, 1100, .5); ch.g.rotation.y = -.5; const rib = m.prop(p => bow(p, 0, 0, 0, 1.2), X + 2.1, 1.6, tz + .4, { shadow: false }); await Promise.all([say(T.grab, 'chon'), rib.move(X + 3.6, 2.6, tz + 2.2, 800, .8)]);
    show.pop().remove(); G.sfx('pop'); const fly = range(0, 9).map(i => m.prop(p => stick(p, 0, 0, 0, 1.35, .13), X + 1.6 + (i % 5) * .22, .88, tz, { shadow: false })); fly.forEach((s, i) => { s.move(X - 6 + i * 1.35, 0, tz + 3 + (i % 3) * 1.4, 700 + i * 40, 2.6).catch(() => {}); });
    m.tween(700, k => fly.forEach((s, i) => { s.g.rotation.z = k * (i % 2 ? 1.5 : -1.5); })).catch(() => {}); await say(T.spill); rib.remove(); ch.g.rotation.y = 1.4; await ch.move(X + 14, 0, tz + 3, 900, .6); ch.remove(); fly.forEach(s => s.remove()); m.shot(null);

    // 1. NHẶT QUE, BUỘC BÓ, THÊM QUE LẺ
    const n1 = take(n => (L1 ? n < 14 : lv === 2 ? n < 16 : n > 15));
    {
      const n = n1, sizes = L1 ? Array(n + 2).fill(1) : lv === 2 ? [2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1] : [3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1], row = [5, 5, 5], cell = row.flatMap((c, r) => range(0, c - 1).map(i => [(i - 2) * 3.5 + (r % 2 ? .9 : -.9), -5.2 + r * 3]));
      let bag = [], api = null, st = [], tieN = 0; const sum = () => bag.reduce((a, s) => a + s.k, 0), lab = m.label('<div class="CT-c item"></div>', () => ({ x: P.x, y: 5.9, z: P.z }), { far: 300, ref: 20, min: .6, max: .85 }); lab.hide = true;
      const draw = () => { const s = sum(); lab.hide = !s || L3; lab.el.firstChild.innerHTML = frame(s, L1); m.carry(s ? { build: s < 10 ? pile(0, s, { tray: false }) : pile(Math.floor(s / 10), s % 10, { tray: false }) } : null); };
      const put = (k, c) => { const s = api.pad(c[0], c[1], '', () => grab(s), { pad: false, build: clump(k), y: .7, r: 1.4 }); s.k = k; s.c = c; st.push(s); return s; };
      const grab = async s => { const a = sum(); s.kill(); bag.push(s); draw(); const b = sum(); if (a < 10 && b >= 10) { G.sfx('star'); if (tieN++ < 1) { C.freeze(true); await m.say(O.tied); if (P.frozen) C.freeze(false); } } else if (L1) say(N[b]); };
      const back = () => { const s = bag.pop(); if (s) { put(s.k, s.c); draw(); } }, fill = () => { st.forEach(s => s.off || s.kill()); st = []; bag = []; const c = G.shuffle(cell); sizes.forEach((k, i) => put(k, c[i])); draw(); };
      // máy làm mẫu: lấy các nhúm cho vừa đủ n que
      const plan = g => { let left = g; const out = []; for (const s of st.filter(x => !x.off).sort((a, b) => b.k - a.k)) if (s.k <= left) { out.push(s); left -= s.k; } return out; };
      const auto = async (g, slow) => { for (const s of plan(g)) { if (slow) { await m.walk(s.x, s.z); G.sfx('pop'); } s.kill(); bag.push(s); draw(); if (slow) await m.nap(250); } };
      await m.make({ key: 'lam' + n, label: `Làm số ${n} bằng bó và que`, build: a => { api = a; fill(); a.pad(-10, 4, '↩️', back, { color: '#ffb98a' }); }, check: () => sum() === n || sum(), reset: fill, wrong: () => { auto(n - 1).catch(() => {}); },
        solve: async fast => { await auto(n, !fast); if (fast) await m.say(O.tied); }, ask: () => m.say([O.build(n), L1 ? T.how : T.clump]),
        explain: s => [...(s > 0 && s < 21 ? [V.have(s)] : []), s < 10 ? O.noTie : s > n ? O.many : O.few, O.is(n)], brief: s => [O.first, V.join(u(n))], after: () => m.say(O.is(n)) });
      lab.remove(); m.carry(null); show.push(m.prop(pile(1, u(n), { tray: false }), X + 2.1, .88, tz, { shadow: false }));
    }

    // Bó đủ mười hay chưa: nhặt các bó thật
    const realOnes = async b => {
      const good = L1 ? 3 : 4, bad = L1 ? [5, 6] : [8, 9, pick([7, 9])], c = yard(b), spots = G.shuffle(good + bad.length > 5 ? [[-7.6, -4.6], [-2.6, -4.8], [2.6, -4.8], [7.6, -4.6], [-6, .6], [0, -.6], [6, .6]] : [[-6.4, -2.9], [0, -3.3], [6.4, -2.9], [-4, 1.4], [4, 1.4]]).map(([x, z]) => ({ x: c.x + x, z: c.z + z })); let k = 0;
      await m.collect({ key: 'bo10', label: 'Tìm bó đủ mười que', at: b.id, spots, items: [...Array(good).fill(10), ...bad].map(n => ({ ok: n === 10, n, build: rack(n), y: 1.4 })), ask: [T.fake, T.real], explain: o => [V.have(o.n).replace('Con có', 'Bó này có'), O.noTie], brief: [O.noTie, O.ten],
        found: () => { const s = m.prop(p => bundle(p), P.x, 2.4, P.z, { shadow: false }); s.move(c.x + (b === M ? k++ * 2 - 3 : [-3.3, 3.3, -9.8][k++]), b === M ? 2.3 : 0, b === M ? tz - 1.2 : c.z - 7.8, 700, 2).catch(() => {}); }, after: O.because });
    };

    // 2. Ở CHỢ: mức 1 tìm chồng que; mức 2 tìm bó thật; mức 3 tìm nhãn sai
    if (L1) {
      const n = take(x => x > 11); await m.choose({ key: 'hinh' + n, label: `Tìm chồng ${n} que`, options: [n, u(n), n === 15 ? 13 : n + 2].map(v => ({ ok: v === n, n: v, build: p => p.at(0, .2, 0, 0, pile(v > 10 ? 1 : 0, v % 10)) })), ask: T.where(n), explain: o => [o.n > 10 ? O.is(o.n) : O.loose(o.n), O.is(n)], brief: [O.because, O.is(n)], after: O.is(n) });
    } else if (lv === 2) await realOnes(M);
    else {
      const l = G.shuffle(range(11, 19)).slice(0, 6), tag = [l[0] === 11 ? 12 : l[0] - 1, u(l[1]), l[2] === 19 ? 18 : l[2] + 1, l[3], l[4], l[5]], sp = G.shuffle([[-9, -4.6], [-3, -5], [3, -5], [9, -4.6], [-5.6, 2.6], [5.6, 2.6]]).map(([x, z]) => ({ x: X + x, z: Z + z })); let first = true;
      await m.collect({ key: 'nhansai', label: 'Tìm nhãn sai trên chồng que', spots: sp, items: l.map((n, i) => ({ ok: tag[i] !== n, n, html: String(tag[i]), build: pile(1, u(n)), y: 2.5 })), ask: [T.tags, V.tag], explain: o => [O.is(o.n), V.tagNo], found: async o => { if (first) { first = false; await m.say(V.tagOk); } await m.say(O.is(o.n)); } });
    }

    // ---------- chở que tới trường
    while (P.frozen) C.freeze(false); await m.ride('buggy', { say: V.ride }); m.carry({ build: pile(1, u(n1), { tray: false }) }); await m.go({ x: D.x + 12.5, z: D.z + 20.6 }, { say: V.to, icon: '🎀', r: 5.5 }); await m.say(V.near); m.unride(); m.carry(null);
    const c = yard(D), cx = c.x, cz = c.z, done = {}, stand = (k, x) => { done[k] = m.prop(p => WORK[k](p, true), cx + x, 0, cz - 7.6, { sr: 1.6 }); };

    if (L3) {
      // 3. ÍT ĐẾN NHIỀU
      const a = pick([8, 9]), its = [a, ...G.shuffle(range(11, 19)).slice(0, 3).sort((x, y) => x - y)], one = v => (v < 10 ? O.loose(v) : O.is(v));
      await m.order({ key: 'thutu-' + its.join('-'), label: 'Xếp chồng que: ' + its.join(', '), at: 'school', items: its.map((v, i) => ({ v, pos: i, build: p => p.at(0, .2, 0, 0, pile(v > 10 ? 1 : 0, v % 10)) })), ask: V.ord, explain: (o, p) => (p ? [one(o.v), one(its[p]), V.cmp] : [one(o.v), one(a), O.noTie]), placed: o => m.say(N[o.v]) });
    }
    // KHÁCH HỎI NGƯỢC: một bó và k que là mấy? Mang que tới công trình có đúng số. Mức 3: mang số tới đúng chồng que
    {
      let told = false, ns = G.shuffle(nums).slice(0, 3); if (L3) { const a = pick([13, 14, 15, 16, 17]); ns = [a, a + 1, a + 2]; } const ks = G.shuffle(WK);
      const bins = ns.map((n, i) => ({ id: 'w' + n, n, k: ks[i], build: L3 ? p => p.at(0, .2, 0, 0, pile(1, u(n))) : site(ks[i]), html: L3 ? '' : sign(n, L1), y: L3 ? 3 : 4.6 }));
      await m.sort({ key: (L3 ? 'tach-' : 'gop-') + ns.slice().sort().join('-'), label: (L3 ? 'Mấy bó, mấy que: ' : 'Một bó và que lẻ là mấy: ') + ns.join(', '), at: 'school', gap: 6.8, shot: L3 ? {} : { y: L1 ? 3.9 : 3.5, dist: L1 ? 20 : 19 }, bins, items: ns.map(n => (L3 ? { n, bin: 'w' + n, html: String(n) } : { n, bin: 'w' + n, build: pile(1, u(n), { tray: false }) })),
        ask: again => (again || !L3 ? null : m.say(T.sort3)), show: it => { const l = L3 ? O.dec(it.n) : O.comp(u(it.n)), r = m.say(told || L3 ? l : [l, T.sort]); told = true; return r; }, explain: (it, s) => [O.is(s.n), O.is(it.n)], brief: it => [O.because, O.is(it.n)],
        placed: async it => { const s = C.W.pads.find(x => !x.off && x.o.id === it.bin); if (s && !L3) { const q = new C.Paint(); WORK[s.o.k](q, true); const g = q.mesh(); g.position.set(0, .02, -2.88); s.pad.g.add(g); G.sfx('star'); } if (L3) { G.sfx('star'); const i = WK.findIndex(k => !done[k]); stand(WK[i], (i - 1) * 6.6); } await m.say(L3 ? O.unit(it.n) : O.is(it.n)); } });
      WK.forEach((k, i) => done[k] || stand(k, (i - 1) * 6.6));
    }
    if (!L3) {
      // LẤY TỪ KHO: mấy bó và mấy que? Bó đã buộc sẵn ở bên trái, que lẻ ở bên phải
      const n = take(x => (L1 ? x < 15 : x > 13)), k = u(n), sz = L1 ? [1, 1, 1, 1, 1, 1] : [2, 2, 2, 1, 1, 1, 1], slots = [[2.6, -3.8], [5.9, -3.8], [9.2, -3.8], [4.2, -.9], [7.5, -.9], [2.6, 1.9], [5.9, 1.9]], bs = [[-8.8, -3.8], [-5.2, -3.8], [-7, -.7]];
      let api = null, st = [], bag = [], view = null; const cnt = () => ({ b: bag.filter(s => s.b).length, q: bag.reduce((a, s) => a + (s.b ? 0 : s.k), 0) });
      const draw = () => { const { b, q } = cnt(); if (view) view.remove(); view = api.prop(pile(b, q), -1.4, 0, -4.4, { s: b > 1 ? .8 : 1 }); }, put = (b, kk, xy) => { const s = api.pad(xy[0], xy[1], '', () => grab(s), { pad: false, build: b ? p => bundle(p) : clump(kk), y: .8, r: 1.4 }); s.b = b; s.k = kk; s.c = xy; st.push(s); };
      const grab = s => { s.kill(); bag.push(s); draw(); }, back = () => { const s = bag.pop(); if (s) { put(s.b, s.k, s.c); draw(); } }, fill = () => { st.forEach(s => s.off || s.kill()); st = []; bag = []; bs.forEach(p => put(true, 10, p)); sz.forEach((x, i) => put(false, x, slots[i])); draw(); };
      const auto = async (b, q, slow) => { const l = st.filter(s => !s.off && s.b).slice(0, b); let r = q; for (const s of st.filter(x => !x.off && !x.b)) if (s.k <= r) { l.push(s); r -= s.k; } for (const s of l) { if (slow) { await m.walk(s.x, s.z); G.sfx('pop'); } grab(s); if (slow) await m.nap(300); } };
      await m.make({ key: 'tach' + n, label: `${n} gồm 1 bó và ${k} que`, at: 'school', build: a => { api = a; fill(); a.pad(-10, 4, '↩️', back, { color: '#ffb98a' }); }, check: () => { const r = cnt(); return (r.b === 1 && r.q === k) || r; }, reset: fill, wrong: () => { auto(1, k - 1).catch(() => {}); }, solve: fast => auto(1, k, !fast),
        ask: again => m.say(again ? O.dec(n) : [O.dec(n), T.shelf]), explain: r => (r.b !== 1 ? [O.ten, r.b ? O.many : O.few, O.is(n)] : [r.q > 9 ? O.many : r.q ? O.loose(r.q) : O.few, O.is(n)]), brief: [O.because, O.is(n)], after: () => m.say([O.is(n), O.unit(n)]) });
      if (view) view.remove();
    }
    if (L1) await realOnes(D);
    else if (lv === 2) {
      // TÌM CHỒNG QUE, rồi THÊM QUE LẺ cho đèn lồng
      const n = take(x => x < 19), w = n > 15 ? n - 1 : n + 1; await m.choose({ key: 'hinh' + n, label: `Tìm chồng ${n} que`, at: 'school', shot: { pitch: .68, dist: 19 }, options: [n, u(n), w].map(v => ({ ok: v === n, n: v, build: p => p.at(0, .2, 0, 0, pile(v > 10 ? 1 : 0, v % 10)) })), ask: T.where(n), explain: o => [o.n > 10 ? O.is(o.n) : O.loose(o.n), O.is(n)], brief: [O.because, O.is(n)], after: O.is(n) });
      const x = take(y => y > 12 && y < 17); m.carry({ build: pile(1, 0, { tray: false }) });
      await m.count({ key: 'them' + x, label: `10 thêm mấy là ${x}`, at: 'school', n: u(x), item: { icon: STK, build: clump(1) }, ask: again => m.say(again ? [O.build(x), O.add] : [T.lantern, O.build(x), O.add]), explain: g => [O.loose(g), O.is(x)], brief: [O.because, O.is(x)], after: O.is(x) }); m.carry(null);
    } else {
      // ĐANG CÓ MỘT BÓ VÀ VÀI QUE, thêm cho đủ; rồi gộp hai đống que
      const n = pick([16, 17, 18, 19]), h = n - pick([3, 4, 5]), d = n - h; m.carry({ build: pile(1, u(h), { tray: false }) });
      await m.count({ key: `them${h}-${n}`, label: `Có ${h}, thêm mấy là ${n}`, at: 'school', n: d, spread: Math.min(d + 3, 20 - h), item: { icon: STK, build: clump(1) }, ask: [V.have(h), O.build(n)], explain: g => [V.have(h + g), O.is(n)], brief: [O.is(h), O.is(n)], after: O.is(n) }); m.carry(null);
      const [a, b] = pick([[8, 5], [9, 4], [7, 6], [8, 6], [9, 5], [9, 6], [8, 7], [7, 5], [9, 3], [8, 4]]), s = a + b, k = u(s), heap = [[a, -3.4], [b, 3.4]].map(([q, x]) => m.prop(pile(0, q), cx + x, 0, cz + 1.2, { s: 1.15 }));
      await m.choose({ key: `gop2-${a}-${b}`, label: `${a} que và ${b} que là mấy`, at: 'school', shot: { z: cz + .4, dist: 19 }, options: [s, s + (k > 3 ? -1 : 1), k].map(v => ({ ok: v === s, n: v, html: String(v) })), ask: T.two, explain: o => [o.n > 10 ? O.is(o.n) : O.loose(o.n), V.join(k), O.is(s)], brief: [V.join(k), O.is(s)],
        after: async () => { await Promise.all(heap.map(t => t.move(cx, 0, cz + 1.2, 600, 1))); heap.forEach(t => t.remove()); G.sfx('star'); heap[0] = m.prop(pile(1, k), cx, 0, cz + 1.2, { s: 1.15 }); await m.say([V.join(k), O.is(s)]); } }); heap[0].remove();
    }

    // ---------- kết: công trình xong, Chồn Xù xin lỗi, bé tặng nơ cũ
    C.freeze(true); C.pal.spot = { x: cx - 4.4, z: cz - 3 }; m.shot({ x: cx, z: cz - 5, y: 1.9, yaw: 0, dist: 17, pitch: .3 }); await m.say(T.built);
    const fx = cx + 2.4, fz = cz - 3.4; let c2 = m.prop(chon(false), cx + 13, 0, cz - 2); c2.g.rotation.y = -1.3; const bag2 = m.prop(sack, cx + 14, 0, cz - 2); await Promise.all([c2.move(fx, 0, fz, 1300, .5), bag2.move(fx + 1.9, 0, fz + .2, 1300, .5)]); c2.g.rotation.y = -.25;
    m.shot({ x: fx, z: fz, y: 1.7, yaw: 0, dist: 11, pitch: .3 }); await m.say([V.sorry, T.wish], 'chon'); m.shot(null); while (P.frozen) C.freeze(false); m.carry({ build: p => bow(p, 0, .7, 0, 2) }); await m.go({ x: fx - 1.2, z: fz + 1.6 }, { say: T.give, icon: '🎀', r: 2.2 });
    C.freeze(true); await m.walk(fx - 2.6, fz + 1.4); m.carry(null); m.shot({ x: fx - .6, z: fz, y: 1.8, yaw: 0, dist: 11, pitch: .28 }); P.yaw = 1.6; const gift = m.prop(p => bow(p, 0, 0, 0, 1.6), P.x, 2.6, P.z, { shadow: false }); await gift.move(fx + 1, 1.5, fz + .2, 800, 1.2); gift.remove(); c2.remove(); c2 = m.prop(chon(true), fx, 0, fz); G.sfx('win');
    const spin = m.tween(1300, k => { c2.g.rotation.y = -.25 + k * PI * 2; c2.g.position.y = .14 + Math.abs(Math.sin(k * PI * 3)) * .6; }); spin.catch(() => {}); m.play('cheer', 1500).catch(() => {}); await Promise.all([spin, say(T.thanks, 'chon')]);
    const col = [PINK, '#ffd23f', '#7ed957', '#6cc4f5', '#b48cff']; range(0, 9).forEach(i => { const x = cx - 8 + i * 1.8, t = m.prop(p => { p.ball(0, 0, 0, .4, col[i % 5], { seg: 9, sy: 1.15 }); p.ball(0, -.45, 0, .12, '#ff5d5d', { seg: 6 }); p.box(0, .4, 0, .3, .1, .3, INK); }, x, .6, cz - 8.6, { shadow: false }); t.move(x, 4 + (i % 3) * .8, cz - 8.6, 1300 + i * 80).catch(() => {}); });
    m.shot({ x: cx, z: cz - 5, y: 2.4, yaw: 0, dist: 17, pitch: .26 }); await m.nap(1600);
  }

  const lines = h => [...story(h), ...[O, V, T].flatMap(o => Object.values(o).filter(x => typeof x === 'string')), ...N.slice(0, 21), ...range(11, 19).flatMap(n => [O.build(n), O.dec(n), O.is(n), O.unit(n), T.where(n), V.have(n), O.comp(u(n)), O.loose(u(n)), V.join(u(n))]), V.have(20), ...range(1, 10).map(V.have), ...range(5, 9).map(n => V.have(n).replace('Con có', 'Bó này có'))];
  C.mission({ id: 'c_tens', kid: 'bum', area: 'so', skill: 'so.chuc', thay: 'ch_tens', quai, title: 'Xưởng Bó Que', icon: '🎀', giver: 'nmarket', levels: 3, total: [5, 6, 6], story, end: O.end, steps, lines });
})();


// Nhiệm vụ "Tay đua vẽ ánh sáng" (thay trò q_tochu): Bum mang giày phát sáng, chạy hoặc lái xe trên nét khổng lồ, sau lưng để lại vệt sáng.
// Mức 1: nét cơ bản và chữ dễ. Mức 2: chọn đúng đầu nét để bắt đầu, xếp nét theo thứ tự. Mức 3: lấy mũ, râu, trăng khuyết, gạch ngang cho chữ đội, rồi viết chỉ theo chấm.
// Giữa chừng mèo con tưởng bút thần là đồ chơi, tha chạy sang Quảng Trường; bé lái xe đuổi theo, viết tiếp ở đó, rồi bật bảng đèn của phố.
(function () {
  const C = G.CITY, PI = Math.PI, hyp = Math.hypot, any = (a, n) => G.shuffle(a).slice(0, n), pick = a => a[Math.floor(Math.random() * a.length)];
  const INK = '#2b2140', NIGHT = '#151c44', DIM = '#46558f', GOLD = '#ffd23f', NEON = ['#4fd2ff', '#ff7ac0', '#8dff7a', '#ffb347', '#c79bff', '#ff7d6b'];

  // ---------- kho chữ và nét, giữ nguyên của trò cũ: khung 100 x 110, dòng kẻ ở y = 12, 50, 94
  const O = 'M65 57A22 22 0 1 0 66 58', RND = 'M71 62A22 22 0 1 0 71 82', E = 'M29 72H71A21 21 0 1 0 66 87', HAT = 'M35 41L50 27L65 41', BR = 'M35 27Q50 46 65 27', HO = 'M66 57Q82 54 81 38', HU = 'M70 50Q85 48 84 34', ARCH = 'M30 72A20 20 0 0 1 70 70V94', U = 'M30 50V74A20 20 0 0 0 70 74', BAR = 'M59 27H86';
  const L = {
    i: ['M50 50V94', 'M50 31v.1'], l: ['M50 12V94'], o: [O], c: ['M67 58A22 22 0 1 0 67 86'], t: ['M48 26V94', 'M32 50H66'],
    a: [RND, 'M72 50V94'], d: [RND, 'M72 12V94'], 'đ': [RND, 'M72 12V94', BAR], b: ['M30 12V94', 'M30 62A22 22 0 1 1 30 82'], e: [E], n: ['M30 50V94', ARCH], h: ['M30 12V94', ARCH],
    m: ['M16 50V94', 'M16 68A17 17 0 0 1 50 67V94', 'M50 68A17 17 0 0 1 84 67V94'], u: [U, 'M70 50V94'],
    'ô': [O, HAT], 'ơ': [O, HO], 'ê': [E, HAT], 'â': [RND, 'M72 50V94', HAT], 'ă': [RND, 'M72 50V94', BR], 'ư': [U, 'M70 50V94', HU],
  };
  const NAME = { b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', h: 'hờ', l: 'lờ', m: 'mờ', n: 'nờ', t: 'tờ' }, nm = k => NAME[k] || k;
  const NET = {
    thang: { d: 'M50 12V94', t: 'nét thẳng', how: 'Con kéo từ trên xuống.', ra: 'Nét thẳng thành cây nến kìa!' }, ngang: { d: 'M12 54H88', t: 'nét ngang', how: 'Con kéo từ trái sang phải.', ra: 'Nét ngang thành quả tạ kìa!' },
    xien: { d: 'M74 14L26 94', t: 'nét xiên', how: 'Con kéo chéo xuống.', ra: 'Nét xiên thành sao băng kìa!' }, cong: { d: 'M70 30A30 30 0 1 0 70 80', t: 'nét cong', how: 'Con kéo vòng như trăng khuyết.', ra: 'Nét cong thành mặt trăng kìa!' },
    moc: { d: 'M34 14V70A18 18 0 0 0 70 72V60', t: 'nét móc', how: 'Con kéo xuống rồi hất lên.', ra: 'Nét móc thành cái ô kìa!' }, song: { d: 'M10 54Q24 24 38 54T66 54T92 50', t: 'nét lượn sóng', how: 'Con kéo lên rồi xuống như sóng.', ra: 'Nét lượn sóng thành con rắn kìa!' },
  };
  const KHAC = { thang: ['cong', 'song', 'ngang'], ngang: ['thang', 'cong', 'moc'], xien: ['cong', 'song', 'moc'], cong: ['thang', 'ngang', 'xien'], moc: ['ngang', 'xien', 'song'], song: ['thang', 'xien', 'moc'] };   // nét đứng cạnh phải khác hẳn
  const MARK = { mu: { d: HAT, t: 'dấu mũ', of: ['ô', 'ê', 'â'] }, rau: { d: HO, t: 'dấu râu', of: ['ơ', 'ư'] }, trang: { d: BR, t: 'mũ trăng khuyết', of: ['ă'] }, gach: { d: BAR, t: 'gạch ngang', of: ['đ'] } }, markOf = k => Object.keys(MARK).find(m => MARK[m].of.includes(k));

  // ---------- câu nói
  const tr = t => `Mình tô ${t} nhé.`, wr = k => `Con viết chữ ${nm(k)} nhé.`, is = k => `Đây là chữ ${nm(k)}.`, has = k => `Chữ ${nm(k)} có ${MARK[markOf(k)].t}.`, chon = x => `Con chọn ${MARK[x].t}.`, want = k => `Mình cần chữ ${nm(k)}.`, netla = k => `Cái này là ${NET[k].t}.`;
  const HINT = d => (/^M\d+ \d+V\d+$/.test(d) ? 'Nét thẳng đi từ trên xuống dưới.' : /^M\d+ \d+H\d+$/.test(d) ? 'Nét ngang đi từ trái sang phải.' : d === E ? T.netE : d === U ? NET.moc.how : /17 17|20 20/.test(d) ? T.vom : 'Nét cong này bắt đầu từ phía trên.');
  const T = {
    but: ['Mình tô nét theo mũi tên nhé.', 'Mình viết chữ, bắt đầu cho đúng chỗ nhé.', 'Thử thách đây! Mình thêm mũ, thêm râu cho chữ nhé.'],
    dot: 'Con bắt đầu từ chấm xanh.', two: 'Có hai chấm vàng. Con bắt đầu ở đâu?', miss: 'Chữ này còn thiếu một nét. Con chọn nét nào?', now: 'Bây giờ con viết cả chữ nhé.', nice: 'Nét chữ đẹp lắm!', start: 'Nét này bắt đầu từ chấm xanh.', theo: 'Con đi theo mũi tên nhé.',
    cuoi: 'Chấm này là chỗ kết thúc của nét.', sau: 'Nét ở chấm này viết sau con ạ.', dauSau: 'Viết xong thân chữ rồi mới thêm dấu.', cuu: 'Ối ối! Mình bay mất rồi, cứu mình với!', xe: 'Con lên xe đi theo vệt sáng nhé.', lai: 'Con lái theo chấm vàng nhé.',
    netE: 'Nét này đi ngang ở giữa trước, rồi vòng lên.', tim: 'Nét đó ở đâu? Con đi tới nhé.', vom: 'Nét này vòng lên trước, rồi mới đi xuống.', giay: 'Con bước vào vòng sáng để có giày phát sáng nhé.', vet: 'Oa! Con chạy tới đâu, ánh sáng theo tới đó!',
    meo: 'Ơ kìa! Mèo con tưởng bút thần là đồ chơi!', meo1: 'Meo! Đồ chơi này sáng quá, tớ thích lắm!', meo2: 'Cậu vẽ tiếp đi, tớ đuổi theo ánh sáng nhé!', treo: 'Mình viết tiếp để treo đầy bảng đèn nhé.',
    vo: 'Ối! Mèo con vồ một cái, chữ rời ra rồi!', nhat: 'Con nhặt nét viết trước, rồi tới nét viết sau.', netSau: 'Nét này viết sau con ạ.', netLa: 'Chữ này không có nét đó con ạ.', mang: 'Con mang tới cho chữ đội nhé.',
    bat: 'Con giẫm vào ô bóng đèn để bật bảng đèn nhé!', sang: 'Bảng đèn sáng rồi! Cả phố nhìn thấy chữ của con!',
  };
  const story = h => [`${h} ơi, trời sắp tối mà bảng đèn của phố tắt rồi!`, 'Con làm tay đua vẽ ánh sáng giúp chú nhé?'], than = h => `${h} ơi, mình là bút thần. Chữ của mình bay mất rồi!`, end = 'Chữ con viết sáng lấp lánh rồi! Bút thần cảm ơn con!';

  // ---------- hình khối phát sáng
  const memo = {}, svgP = () => memo.p || (memo.p = document.createElementNS('http://www.w3.org/2000/svg', 'path'));
  const pts = d => memo[d] || (memo[d] = (() => { const p = svgP(); p.setAttribute('d', d); const n = p.getTotalLength(), k = Math.max(1, Math.round(n / 3)); return Array.from({ length: n < 2 ? 1 : k + 1 }, (_, i) => { const a = p.getPointAtLength(n * i / k); return [a.x, a.y]; }); })());
  const mats = {}, glowM = dim => mats[dim ? 1 : 0] || (mats[dim ? 1 : 0] = new window.THREE.MeshBasicMaterial({ vertexColors: true, color: dim ? '#626a94' : '#ffffff' })), light = (r, dim) => { r.g.traverse(o => { if (o.isMesh) o.material = glowM(dim); }); return r; };
  const circ = () => memo.c || (memo.c = new window.THREE.CircleGeometry(1, 16).rotateX(-PI / 2)), chev = () => memo.v || (memo.v = (() => { const t = window.THREE, s = new t.Shape([[-.55, -.4], [0, .1], [.55, -.4], [.55, 0], [0, .55], [-.55, 0]].map(a => new t.Vector2(...a))); return new t.ShapeGeometry(s).rotateX(-PI / 2).rotateY(PI); })());
  const mix = (a, b, u) => '#' + new window.THREE.Color(a).lerp(new window.THREE.Color(b), u).getHexString();
  // ống đèn uốn theo nét; (cx, cy) là điểm của khung chữ nằm ở gốc, q là cỡ một đơn vị
  const neon = (p, ds, col, q, cx = 50, cy = 53) => ds.forEach(d => {
    const t = window.THREE, V = pts(d).map(([x, y]) => new t.Vector3((x - cx) * q, (cy - y) * q, 0)), R = 4.6 * q; if (V.length < 2) { p.ball(V[0].x, V[0].y, 0, R * 1.5, col, { seg: 10, flat: 1 }); p.ball(V[0].x, V[0].y, R * 1.1, R * .7, '#ffffff', { seg: 8, flat: 1 }); return; }
    const tube = (r, z, c) => { p.raw(new t.TubeGeometry(new t.CatmullRomCurve3(V, false, 'centripetal'), V.length * 2, r, 7), 0, 0, z, 1, 1, 1, c, { flat: 1 }); for (const e of [V[0], V[V.length - 1]]) p.ball(e.x, e.y, z, r, c, { seg: 8, flat: 1 }); }; tube(R, 0, col); tube(R * .42, R * .75, '#ffffff');
  });
  const eyes = (p, x, y, z, r, g) => { for (const s of [-1, 1]) { p.ball(x + s * g, y, z, r, '#ffffff', { seg: 8, flat: 1 }); p.ball(x + s * g, y - r * .1, z + r * .75, r * .55, INK, { seg: 7, flat: 1 }); } };
  // mỗi nét cơ bản biến thành một thứ
  const RA = {
    thang: (p, q) => { p.ball(0, 48 * q, 0, 9 * q, '#ffb347', { seg: 9, sy: 1.5, flat: 1 }); p.ball(0, 47 * q, 4 * q, 5 * q, '#fff3a0', { seg: 8, sy: 1.5, flat: 1 }); p.cyl(0, -50 * q, 0, 16 * q, 6 * q, GOLD, { seg: 14, flat: 1 }); },
    ngang: (p, q) => { for (const s of [-1, 1]) p.ball(s * 38 * q, 0, 0, 15 * q, '#ff7d6b', { seg: 12, flat: 1 }); eyes(p, -38 * q, 3 * q, 13 * q, 4 * q, 5 * q); eyes(p, 38 * q, 3 * q, 13 * q, 4 * q, 5 * q); },
    xien: (p, q) => { const x = -26 * q, y = -44 * q; for (let i = 0; i < 5; i++) { const a = i * PI * .4 + PI / 2; p.cone(x + Math.cos(a) * 8 * q, y + Math.sin(a) * 8 * q, 0, 8.5 * q, 15 * q, GOLD, { seg: 4, rz: a - PI / 2, flat: 1 }); } p.ball(x, y, 0, 11 * q, GOLD, { seg: 10, flat: 1 }); eyes(p, x, y + q, 10 * q, 3.6 * q, 4.4 * q); },
    cong: (p, q) => { eyes(p, -21 * q, 8 * q, 5 * q, 4 * q, 5 * q); for (const [x, y] of [[12, 12], [20, -8], [2, -4]]) p.ball(x * q, y * q, 0, 4 * q, '#ffffff', { seg: 6, flat: 1 }); },
    moc: (p, q) => { for (let i = 0; i < 6; i++) p.raw(new window.THREE.SphereGeometry(1, 3, 6, i * PI / 3, PI / 3, 0, PI / 2), -16 * q, 34 * q, 0, 34 * q, 24 * q, 34 * q, i % 2 ? '#ffffff' : '#ff7ac0', { flat: 1 }); },
    song: (p, q) => { p.ball(43 * q, 5 * q, 0, 10 * q, '#8dff7a', { seg: 10, sy: .85, flat: 1 }); eyes(p, 45 * q, 9 * q, 7 * q, 4.2 * q, 5 * q); p.box(54 * q, 3 * q, 2 * q, 12 * q, 2 * q, 2 * q, '#ff5d6c', { flat: 1 }); },
  };
  const dotB = c => p => { [[1.35, '#ffffff'], [1.15, c], [.55, '#ffffff'], [.3, c]].forEach(([r, k], i) => p.raw(circ(), 0, .24 + i * .02, 0, r, 1, r, k, { flat: 1 })); };
  const penB = p => { p.cone(0, -1.15, 0, .3, .55, '#ffffff', { seg: 10, rx: PI, flat: 1 }); p.cyl(0, -1.15, 0, .3, .35, '#ffe9b8', { r2: .4, seg: 10 }); p.cyl(0, -.8, 0, .4, 1.7, '#ff7d6b', { seg: 12 }); p.cyl(0, .7, 0, .43, .2, GOLD, { seg: 12 }); p.ball(0, 1.05, 0, .4, '#ff7ac0', { seg: 10 }); eyes(p, 0, .3, .36, .17, .18); p.ball(0, -.12, .4, .09, INK, { seg: 7, sy: .7 }); };
  const catB = p => {                                                        // mèo con bốn chân, đầu hướng +z
    const F = '#ffb566', S = '#fff3df'; p.ball(0, .8, 0, .55, F, { seg: 12, sz: 1.5, sy: .9 }); for (const z of [-.45, 0, .45]) p.box(0, 1.2, z, .5, .1, .12, '#e8873a'); for (const s of [-1, 1]) for (const z of [-.5, .5]) { p.cyl(s * .3, 0, z, .15, .6, F, { seg: 7 }); p.ball(s * .3, .1, z + .07, .18, S, { seg: 7, sy: .6 }); }
    p.ball(0, 1.45, .95, .62, F, { seg: 14, sy: .92 }); for (const s of [-1, 1]) { p.cone(s * .36, 1.85, .9, .22, .45, F, { seg: 4, rz: -s * .25 }); p.ball(s * .23, 1.52, 1.5, .13, '#ffffff', { seg: 8 }); p.ball(s * .23, 1.52, 1.6, .08, INK, { seg: 7 }); p.ball(s * .12, 1.27, 1.52, .15, S, { seg: 7 }); for (const k of [-1, 1]) p.box(s * .5, 1.27 + k * .07, 1.45, .45, .03, .03, '#ffffff', { rz: s * k * .15 }); } p.ball(0, 1.36, 1.64, .07, '#ff7aa2', { seg: 6 });
    p.part(0, .95, -.75, q => { q.cyl(0, 0, 0, .1, 1.1, F, { seg: 7, rx: -.5 }); q.ball(0, .98, -.54, .16, S, { seg: 7 }); }, (g, t) => { g.rotation.z = Math.sin(t * 7) * .5; });
  };
  const K = .15, WX = 19, WZ = 14.8;                                        // một đơn vị nét dài 0,15; sàn đua rộng 19 x 14,8
  const floorB = p => { p.box(0, -.05, 0, WX + .5, .1, WZ + .5, '#6fdcff', { flat: 1 }); p.box(0, -.04, 0, WX, .13, WZ, NIGHT, { flat: 1 }); [[12, '#2f3b78', .1], [50, '#5b78c8', .14], [94, '#5b78c8', .14]].forEach(([y, c, w]) => p.box(0, 0, (y - 53) * K, WX - .6, .105, w, c, { flat: 1 })); };

  async function steps(m, lv) {
    const P = C.player, W = C.W, A = C.blocks.art, Q = C.blocks.plaza, tele = C.auto && C.auto !== 'walk', N = [5, 6, 3][lv - 1]; let live = true, B = A, cx, cz, nth = 0, hoi = 0;
    m.clean(() => { live = false; }); const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, loose = () => { while (P.frozen) C.freeze(false); }, lock = () => { if (!P.frozen) C.freeze(true); };
    const chay = pr => { pr.catch(() => {}); return pr; };                   // việc chạy song song: thoát giữa chừng thì thôi
    const go = (x, z) => (tele ? (C.tp(x, z), m.nap(20)) : m.walk(x, z));
    const floors = {}, toi = b => { B = b; cx = b.x; cz = b.z + 7.75; if (!floors[b.id]) floors[b.id] = light(m.prop(floorB, cx, 0, cz, { shadow: false })); };
    const wx = x => cx + (x - 50) * K, wz = y => cz + (y - 53) * K, vet = d => pts(d).map(([x, y]) => ({ x: wx(x), z: wz(y) }));
    const nghe = f => { const e = C.el.querySelector('.CT-ear'); if (!e) return; e.hidden = !f; const h = e.onclick = f ? async () => { if (P.frozen) return; try { C.freeze(true); await f(); if (e.onclick === h) loose(); } catch (err) { } } : null; };

    // ---------- trời về chiều (thoát giữa chừng thì trả giờ cũ)
    const h0 = C.time ? C.time() : 12; let xong = false; m.clean(() => { if (C.setTime && !xong) C.setTime(h0); }); const gio = (h, ms) => { const a = C.time ? C.time() : h; if (!C.setTime || a >= h || a < 5) return Promise.resolve(); return m.tween(ms, u => { if (live) C.setTime(a + (h - a) * u); }); };

    // ---------- vệt sáng sau lưng bé
    const TH = window.THREE, NC = 30, duoi = new TH.InstancedMesh(new TH.CircleGeometry(1, 14).rotateX(-PI / 2), new TH.MeshBasicMaterial({ color: '#ffffff' }), NC), cu = []; let giay = false, dai = 0; duoi.frustumCulled = false; duoi.count = 0; { const c = new TH.Color(); for (let i = 0; i < NC; i++) duoi.setColorAt(i, c.set(['#4fd2ff', '#ff7ac0', '#c79bff'][Math.floor(i / 5) % 3])); } C.scene.add(duoi); m.clean(() => { C.scene.remove(duoi); duoi.geometry.dispose(); duoi.material.dispose(); duoi.dispose(); });
    const M4 = new TH.Matrix4(); tick((t, dt) => { if (!giay) return; const h = cu[0], d = h ? hyp(h.x - P.x, h.z - P.z) : 9; if (d > .5) { cu.unshift({ x: P.x, z: P.z }); if (cu.length > 60) cu.pop(); dai = d > 3.5 ? 0 : Math.min(NC, dai + 1); } else if (P.v < 1) dai = Math.max(0, dai - dt * 40);      // đứng lại thì vệt thu ngắn dần
      const n = Math.floor(Math.min(dai, cu.length)); for (let i = 0; i < n; i++) { const r = (P.car ? .95 : .5) * (1 - i / NC); M4.makeScale(r, 1, r).setPosition(cu[i].x, .42 - i * .003, cu[i].z); duoi.setMatrixAt(i, M4); } duoi.count = n; duoi.instanceMatrix.needsUpdate = true; });

    // ---------- bút thần bay lơ lửng; các chữ viết xong đi theo hàng (row) hoặc bay hai bên sau xe (tail), không che xe
    const bay = (o, t, k) => { const g = o.g.position; if (hyp(t.x - g.x, t.z - g.z) > 45) g.set(t.x, t.y, t.z); g.x += (t.x - g.x) * k; g.y += (t.y - g.y) * k; g.z += (t.z - g.z) * k; };
    const pen = m.prop(penB, A.x + 4, 3, A.z + 6, { sr: .6 }); pen.to = { x: A.x + 4, y: 2.6, z: A.z + 6 }; const cho = () => { pen.to = { x: cx + 8.4, y: 2.4, z: cz - 3 }; };
    const items = [], slot = i => ({ x: B.x + (i - (N - 1) / 2) * (N < 4 ? 5 : 3.35), y: 5.5, z: B.z - .75 }); let hang = 'row';
    tick((t, dt) => {
      const k = 1 - Math.exp(-dt * 6); if (pen.to) { bay(pen, { ...pen.to, y: pen.to.y + Math.sin(t * 3) * .2 }, 1 - Math.exp(-dt * 11)); pen.g.rotation.z = Math.sin(t * 2.4) * .18; }
      items.forEach((o, i) => { if (o.hold) return; const c = hang === 'tail' ? cu[Math.min(cu.length - 1, 5 + i * 5)] || P : slot(i); const l = hang === 'tail' ? (i % 2 ? 3 : -3) : 0; bay(o, { x: c.x + Math.cos(P.yaw) * l, z: c.z - Math.sin(P.yaw) * l, y: l ? 2.8 + Math.sin(t * 4 + i) * .3 : c.y }, k); o.g.rotation.y = hang === 'tail' ? C.view.yaw : 0; });
    });
    const them = o => { o.hold = false; items.push(o); if (B === Q) light(o, true); };
    // vật bay theo một dãy điểm, màu vẽ dần
    const ribbon = (w, r, c, y) => { const g = light(m.prop(p => w.forEach(a => p.raw(circ(), a.x - cx, y, a.z - cz, r, 1, r, c, { flat: 1 })), cx, 0, cz, { shadow: false })); g.set = n => g.g.children[0].geometry.setDrawRange(0, n * 48); return g; };
    const lac = s => { s.armed = true; const g = s.pad.g, x = s.x; chay(m.tween(500, u => { g.position.x = x + Math.sin(u * 22) * .35 * (1 - u); })); };

    // ===== ĐI THEO NÉT: sáng tới đâu bé đi tới đó, bút thần bay phía trước
    function theo(w, inks, ar) {
      const last = w.length - 1, tol = P.car ? 2.5 : 1.35, nhin = P.car ? 11 : 8; let i = 0, idle = C.now, nag = 0; const goal = () => w[Math.min(last, i + nhin)], di = () => { const a = goal(); C.walkTo(a.x, a.z, { near: P.car ? 1.6 : C.auto ? 1.1 : .4 }); };
      W.taps = [{ get x() { return goal().x; }, get z() { return goal().z; }, h: .7, px: 120, fn: () => { G.sfx('tap'); di(); } }];
      return m.guard(new Promise(res => {
        const stop = () => { W.ticks.delete(f); res(); }, f = now => {
          if (tele) { const a = w[Math.min(last, i + 3)]; P.x = a.x; P.z = a.z; } else if (C.auto && !P.path) di();
          const was = i; for (let j = Math.min(last, i + 7); j > i; j--) if (hyp(P.x - w[j].x, P.z - w[j].z) < tol) { i = j; break; }
          if (i !== was) { inks.forEach(r => r.set(i + 1)); idle = now; }
          const a = goal(); pen.to = { x: a.x, y: 1.9, z: a.z }; if (i >= last) return stop();
          if (now - idle > 9 && nag < 3 && !G.isSpeaking()) { nag++; idle = now; C.trailTo(goal()); chay(m.say(T.theo)); }
        }; W.ticks.add(f); m.clean(stop);
      })).then(() => { W.taps = null; C.trailTo(null); if (ar) ar.remove(); inks.forEach(r => r.set(w.length)); C.halt(); });
    }

    // ===== VIẾT: o { key, label, ds: các nét đúng thứ tự, mode: 'full' (mũi tên) | 'ends' (chọn đầu nét) | 'dots' (chỉ có chấm), ask, after, them(p, q) vẽ thêm }
    async function viet(o) {
      const col = NEON[nth++ % 6], car = !!P.car, ws = o.ds.map(vet); m.track({ key: o.key, label: o.label });
      const shot = { x: cx, z: cz + .9, y: 0, yaw: 0, dist: 21.5, pitch: 1.02 }; await m.stage({ at: B.id, shot }, { n: 3 }); C.pal.spot = { x: cx + 8.6, z: cz + 5.4 }; cho(); const back = () => go(cx - 8, cz + 4.6);
      const keep = []; ws.forEach(w => keep.push(o.mode === 'dots' ? ribbon(w.filter((_, i) => i % 3 === 0), .2, '#9fb0ee', .1) : ribbon(w, .95, '#33417f', .1)));
      let wrong = 0, first = true;
      for (let j = 0; j < o.ds.length; j++) {
        const w = ws[j], a = w[0], z = w[w.length - 1], opts = [{ ok: true, x: a.x, z: a.z }];
        if (o.mode === 'ends' && hyp(a.x - z.x, a.z - z.z) > 2.9) opts.push({ x: z.x, z: z.z, why: T.cuoi });
        if (o.mode === 'dots' && !j) { const d = o.ds[o.ds.length - 1], e = vet(d), b = hyp(e[0].x - a.x, e[0].z - a.z) > 2.9 ? e[0] : e[e.length - 1]; opts.push({ x: b.x, z: b.z, why: d === BAR ? T.sau : T.dauSau }); }
        const two = opts.length > 1, D = G.shuffle(opts).map((q, i) => { const s = m.station({ pad: false, y: -.3, build: dotB(two ? GOLD : '#3ddc68'), ok: q.ok, why: q.why }, q.x, q.z, i); s.r = 1.5; light(s.pad); return s; }), dung = D.find(s => s.o.ok), all = () => D;
        const ask = () => m.say([...(first ? [].concat(o.ask) : []), two ? T.two : T.dot]);
        if (first) await Promise.all([back(), hoi < 3 || two ? ask() : m.say(o.ask)]); else if (two && hoi < 2) { lock(); await ask(); } if (two || first) hoi++;
        D.forEach(s => { s.armed = two && hyp(P.x - s.x, P.z - s.z) < s.r; }); loose(); nghe(ask); let tries = 0, chi = false;
        for (;;) {
          const s = await m.step(all, { bot: () => (C.auto === 'wrong' && tries < 2 && first && D.find(q => !q.o.ok && !q.armed)) || dung, nag: () => ask().catch(() => {}) });
          if (s === dung) break; if (chi) { lac(s); G.sfx('wrong'); continue; }
          tries++; wrong++; nghe(null); lock(); lac(s); await m.oops();
          const b = light(m.prop(p => { p.ball(0, 0, 0, .75, '#ffffff', { seg: 10, flat: 1 }); p.ball(0, .3, 0, .6, GOLD, { seg: 10, flat: 1 }); }, a.x, .5, a.z, { shadow: false })), chieu = chay(m.tween(2600, u => { const e = w[Math.round(u * (w.length - 1))]; b.g.position.set(e.x, .7, e.z); }));   // đốm sáng chạy thử cho bé xem chiều của nét
          await m.say([s.o.why, HINT(o.ds[j])]); await chieu; b.remove(); await back();
          if (tries > 1) { chi = true; const g = light(m.prop(dotB('#3ddc68'), dung.x, .06, dung.z, { shadow: false })); keep.push(g); dung.cls('glow', true); C.trailTo(dung); await m.say(T.start); } else await m.say(m.T.reask);
          s.armed = false; loose(); nghe(ask);
        }
        dung.cls('glow', false); C.trailTo(null); G.sfx('star'); D.forEach(s => s.kill());
        const inks = [ribbon(w, 1.15, mix(NIGHT, col, .45), .14), ribbon(w, .82, col, .17), ribbon(w, .36, '#ffffff', .2)]; keep.push(...inks); inks.forEach(r => r.set(1));
        if (w.length > 1) {
          const ar = light(m.prop(p => { for (let i = 4; i < w.length - 1; i += o.mode === 'full' ? 5 : 8) p.raw(chev(), w[i].x - cx, .13, w[i].z - cz, 1, 1, 1, '#ffb347', { flat: 1, ry: Math.atan2(w[i + 1].x - w[i - 1].x, w[i + 1].z - w[i - 1].z) }); }, cx, 0, cz, { shadow: false }));
          nghe(() => m.say([...(first ? [].concat(o.ask) : []), T.theo]));      // đang đi trên nét thì không nhắc tới hai chấm nữa
          const noi = first && nth === 1 ? chay(m.say(T.theo)) : null; await theo(w, inks, ar); if (noi) await noi;
        }
        first = false; G.sfx('pop'); cho();
      }
      nghe(null); lock(); await m.good(); m.score(wrong === 0);
      // chữ đứng dậy khỏi mặt sàn, rồi bay lên hàng
      const q = .03, r = light(m.prop(p => { neon(p, o.ds, col, q); if (o.them) o.them(p, q); }, cx, .3, cz, { shadow: false })); r.hold = true; keep.forEach(x => x.remove()); C.shot({ x: cx, z: cz - 3.5, y: 4.3, yaw: 0, dist: 19, pitch: .36 }); G.sfx('pop');
      const len = m.tween(1100, u => { r.g.scale.setScalar(5 - 3.2 * u); r.g.rotation.x = -PI / 2 * (1 - u); r.g.position.set(cx, .4 + 3 * u, cz - 4 * u); }); await Promise.all([len, m.say(o.after)]); await m.tween(500, u => { r.g.scale.setScalar(1.8 - .8 * u); }); them(r); await m.nap(450); m.unstage(); return r;
    }
    const net = k => viet({ key: 'net-' + k, label: `Tô ${NET[k].t}`, ds: [NET[k].d], mode: 'full', ask: [tr(NET[k].t), NET[k].how], after: NET[k].ra, them: RA[k] });
    const chu = (k, mode, ask = wr(k)) => viet({ key: 'chu-' + k, label: `Viết chữ ${k}`, ds: L[k], mode, ask, after: nth < 1 ? [T.nice, is(k)] : is(k) });

    // ===== sân khấu cho các trạm có vật phát sáng bay trên bệ: list [{ ds, ok, ... }]
    const CHO = [[-7.4, 2.4], [0, 4.6], [7.4, 2.4]], giua = d => { const l = pts(d), a = l.map(v => v[0]), b = l.map(v => v[1]); return [(Math.min(...a) + Math.max(...a)) / 2, (Math.min(...b) + Math.max(...b)) / 2]; };
    async function bay3(list, col, q, spots) {
      await m.stage({ at: B.id, shot: { x: cx, z: cz - .6, y: 1.6, yaw: 0, dist: 22.5, pitch: .66 } }, { n: 4 }); C.pal.spot = { x: cx + 8.4, z: cz + 6.2 }; cho();
      return G.shuffle(list).map((o, i) => { const s = m.station({ y: .9, ...o }, cx + spots[i][0], cz + spots[i][1], i), [a, b] = giua(o.d); s.vat = light(m.prop(p => neon(p, [o.d], col, q, a, b), s.x, 1.9, s.z, { shadow: false })); s.home = { x: s.x, z: s.z }; return s; });
    }

    // ===== NHẬN MẶT NÉT (mức 1): đi tới đúng nét được gọi tên
    async function nhanNet(k) {
      const S = await bay3([{ d: NET[k].d, k, ok: true }, { d: NET[pick(KHAC[k])].d }].map(o => ({ ...o, k: Object.keys(NET).find(x => NET[x].d === o.d) })), NEON[nth % 6], .034, [[-5.6, -.5], [5.6, -.5]]), all = () => S, dung = S.find(s => s.o.ok), ask = () => m.say([tr(NET[k].t), T.tim]); let tries = 0;
      await Promise.all([go(cx, cz + 5), ask()]); loose(); nghe(ask);
      for (;;) {
        const s = await m.step(all, { bot: () => (C.auto === 'wrong' && !tries && S.find(q => !q.o.ok)) || dung, nag: () => ask().catch(() => {}) }); if (s === dung) break; if (tries > 1) { lac(s); G.sfx('wrong'); continue; }
        tries++; nghe(null); lock(); lac(s); await m.oops(); await m.say(netla(s.o.k)); await go(cx, cz + 5); if (tries > 1) { dung.cls('glow', true); C.trailTo(dung); await m.say(m.T.glow); } else await m.say(m.T.reask); s.armed = false; loose(); nghe(ask);
      }
      nghe(null); lock(); C.trailTo(null); G.sfx('star'); await m.tween(700, u => { const v = dung.vat.g; v.position.set(dung.x + (cx - dung.x) * u, 2 + Math.sin(u * PI) * 2.4, dung.z + (cz - dung.z) * u); v.scale.setScalar(1 + u * 2); v.rotation.x = -PI / 2 * u; }); S.forEach(s => { s.vat.remove(); s.kill(); }); m.unstage(); return tries;
    }

    // ===== CHỮ THIẾU DẤU (mức 3): lấy món trên bệ, đội tới cho chữ
    async function thieu(k) {
      const mk = markOf(k), q = .062, y0 = 3.5, col = pick(NEON), bads = any(Object.keys(MARK).filter(x => x !== mk && x !== 'gach'), 2); m.track({ key: 'dau-' + k, label: `Chữ ${k} thiếu nét nào` });
      const S = await bay3([mk, ...bads].map(x => ({ d: MARK[x].d, x, ok: x === mk })), GOLD, q, CHO), lz = cz - 5.6, than = light(m.prop(p => neon(p, L[k].slice(0, -1), '#7fb4ff', q), cx, y0, lz, { shadow: false })), O = m.station({ color: '#7ed957', y: -.3 }, cx, cz - 1.6, 3), dung = S.find(s => s.o.ok), d = L[k][L[k].length - 1], [a, b] = giua(d), dau = { x: cx + (a - 50) * q, y: y0 + (53 - b) * q, z: lz + .1 };
      let tay = null, tries = 0, chi = false, noi = false; O.off = true; const all = () => [...S, O], ask = () => m.say([want(k), T.miss]), off = tick((t, dt) => { S.forEach(s => { if (s.dat) return; bay(s.vat, s === tay ? { x: P.x, y: 3.7, z: P.z } : { x: s.x, y: 1.9 + Math.sin(t * 3 + s.x) * .12, z: s.z }, 1 - Math.exp(-dt * 10)); }); than.g.rotation.z = Math.sin(t * 2) * .04; });
      await Promise.all([go(cx + 4, cz + 5.6), ask()]); loose(); nghe(ask);
      for (;;) {
        const s = await m.step(all, { bot: () => (tay ? O : (C.auto === 'wrong' && tries < 2 && S.find(x => !x.o.ok)) || dung), nag: () => ask().catch(() => {}) }); s.armed = true;
        if (s !== O) { if (s === tay) continue; if (chi && s !== dung) { lac(s); G.sfx('wrong'); continue; } tay = s; O.off = false; G.sfx('pop'); s.cls('glow', false); C.trailTo(chi ? O : null); if (!noi) { noi = true; chay(m.say(T.mang)); } continue; }
        nghe(null); lock(); C.trailTo(null); const v = tay; tay = null; O.off = true; v.dat = true; const g = v.vat.g.position, f = { x: g.x, y: g.y, z: g.z }, D = v.o.x === mk ? dau : { ...dau, y: Math.max(dau.y, y0 + .7) }; await m.tween(600, u => { g.set(f.x + (D.x - f.x) * u, f.y + (D.y - f.y) * u + Math.sin(u * PI), f.z + (D.z - f.z) * u); });
        if (v === dung) { G.sfx('star'); v.vat.remove(); break; }
        tries++; await m.oops(); chay(m.tween(700, u => { than.g.position.x = cx + Math.sin(u * 25) * .3 * (1 - u); })); await m.say([chon(v.o.x), has(k)]); v.dat = false; await go(cx + 4, cz + 5.6);
        if (tries > 1) { chi = true; dung.cls('glow', true); C.trailTo(dung); await m.say(m.T.glow); } else { const sp = S.map(x => x.home); let r = G.shuffle(sp); for (let i = 0; i < 20 && r[S.indexOf(dung)] === dung.home; i++) r = G.shuffle(sp); S.forEach((x, i) => { x.home = r[i]; x.to(r[i].x, r[i].z); }); G.sfx('pop'); await m.say(m.T.reask); } S.forEach(x => { x.armed = false; }); loose(); nghe(ask);
      }
      than.remove(); const ca = light(m.prop(p => neon(p, L[k], col, q), cx, y0, lz, { shadow: false })), nhay = chay(m.tween(900, u => { ca.g.position.y = y0 + .14 + Math.abs(Math.sin(u * PI * 2)) * .9; })); await m.good(); await nhay; await m.say(has(k)); m.score(tries === 0); off(); S.forEach(s => { s.vat.remove(); s.kill(); }); O.kill(); ca.remove(); m.unstage();
    }

    // ===== CHỮ BỊ RỜI (mức 2): nhặt từng nét theo thứ tự viết
    async function roi(k) {
      const ds = L[k], q = .062, y0 = 3.5, col = NEON[nth++ % 6], lz = cz - 5.6; m.track({ key: 'roi-' + k, label: `Xếp nét của chữ ${k} theo thứ tự viết` });
      const S = await bay3([...ds.map((d, i) => ({ d, i })), ...(ds.length < 3 ? [{ d: k === 'a' ? BAR : HAT, i: -1 }] : [])], GOLD, .05, CHO), mo = light(m.prop(p => neon(p, ds, DIM, q), cx, y0, lz, { shadow: false })), all = () => S, ask = () => m.say([wr(k), T.nhat]); let n = 0, tries = 0, sai = 0, chi = false;
      const off = tick(t => S.forEach(s => { if (!s.off) s.vat.g.position.set(s.x, 2.1 + Math.sin(t * 3 + s.x) * .12, s.z); })), nha = () => go(cx + 4, cz + 5.6); await Promise.all([nha(), ask()]); loose(); nghe(ask);
      while (n < ds.length) {
        const dung = S.find(s => s.o.i === n), s = await m.step(all, { bot: l => (C.auto === 'wrong' && tries < 2 && !n && l.find(x => x !== dung)) || dung, nag: () => ask().catch(() => {}) });
        if (s === dung) { G.sfx('star'); C.trailTo(null); s.cls('glow', false); s.off = true; chi = false; tries = 0; n++; const [a, b] = giua(s.o.d), g = s.vat.g, f = { x: s.x, z: s.z }, X = cx + (a - 50) * q, Y = y0 + .14 + (53 - b) * q; lock(); await m.tween(650, u => { g.position.set(f.x + (X - f.x) * u, 2.1 + (Y - 2.1) * u + Math.sin(u * PI) * 1.5, f.z + (lz + .3 - f.z) * u); g.scale.setScalar(1 + u * (q / .05 - 1)); }); s.pad.remove(); G.sfx('pop'); loose(); continue; }
        if (chi) { lac(s); G.sfx('wrong'); continue; }
        tries++; sai++; nghe(null); lock(); lac(s); await m.oops(); await m.say(s.o.i < 0 ? T.netLa : T.netSau); await nha();
        if (tries > 1) { chi = true; dung.cls('glow', true); C.trailTo(dung); await m.say(m.T.glow); } else { const l = S.filter(x => !x.off), sp = G.shuffle(l.map(x => ({ x: x.x, z: x.z }))); l.forEach((x, i) => x.to(sp[i].x, sp[i].z)); G.sfx('pop'); await m.say(m.T.reask); } S.forEach(x => { x.armed = false; }); loose(); nghe(ask);
      }
      nghe(null); lock(); off(); await m.good(); m.score(sai === 0); S.forEach(s => { s.vat.remove(); s.kill(); }); mo.remove(); const r = light(m.prop(p => neon(p, ds, col, .03), cx, y0, lz, { shadow: false })); r.hold = true; r.g.scale.setScalar(q / .03); await m.say(is(k)); await m.tween(500, u => { r.g.scale.setScalar(q / .03 + (1 - q / .03) * u); }); them(r); await m.nap(400); m.unstage();
    }

    // ===== MÈO CON THA BÚT THẦN sang Quảng Trường: lái xe theo vệt chân sáng
    async function meoTha() {
      lock(); hang = 'row'; const sx = cx + 13.2, sz = cz + 7.6, ex = Q.x + 4, ez = Q.z + 5.2, cat = m.prop(catB, sx, 0, sz, { sr: .9 }); cat.x = sx; cat.z = sz; pen.to = { x: cx + 6.4, y: 1.7, z: cz + 4 }; C.pal.spot = { x: cx - 3, z: cz + 6 };
      C.shot({ x: cx + 5, z: cz + 3, y: 1.4, yaw: 0, dist: 14, pitch: .42 }); if (!P.car) await go(cx - .6, cz + 5); const dat = (x, z, y = 0) => { const dx = x - cat.x, dz = z - cat.z; if (hyp(dx, dz) > .001) cat.g.rotation.y = Math.atan2(dx, dz); cat.x = x; cat.z = z; cat.g.position.set(x, .14 + y, z); };
      const noi = chay(m.say(T.meo)); await m.tween(1500, u => dat(sx + (cx + 6.4 - sx) * u, sz + (cz + 4 - sz) * u, Math.abs(Math.sin(u * PI * 4)) * .5)); G.sfx('pop'); pen.to = null; let ngam = true;
      const cam = tick(t => { if (!ngam) return; const a = cat.g.rotation.y; pen.g.position.set(cat.x + Math.sin(a) * 1.75, cat.g.position.y + 1.25, cat.z + Math.cos(a) * 1.75); pen.g.rotation.set(0, a, PI / 2 + Math.sin(t * 14) * .12); }); await noi; await m.say(T.cuu);
      // đường mèo chạy, dấu chân sáng hiện dần
      const raw = C.path(cat.x, cat.z, ex, ez), w = []; raw.forEach((a, i) => { if (!i) return w.push(a); const b = raw[i - 1], n = Math.max(1, Math.round(hyp(a.x - b.x, a.z - b.z) / 1.1)); for (let j = 1; j <= n; j++) w.push({ x: b.x + (a.x - b.x) * j / n, z: b.z + (a.z - b.z) * j / n }); });
      const chan = light(m.prop(p => w.forEach((a, i) => { const b = w[Math.min(w.length - 1, i + 1)], l = hyp(b.x - a.x, b.z - a.z) || 1, s = i % 2 ? .35 : -.35; p.raw(circ(), a.x + (b.z - a.z) / l * s, .16, a.z - (b.x - a.x) / l * s, .34, 1, .34, NEON[Math.floor(i / 6) % 6], { flat: 1 }); }), 0, 0, 0, { shadow: false })), ve = n => chan.g.children[0].geometry.setDrawRange(0, n * 48); ve(0); chan.g.children[0].frustumCulled = false;
      let u = 0; const chay2 = tick((t, dt) => { const xa = hyp(cat.x - P.x, cat.z - P.z), v = u < 12 ? 9 : xa > 24 ? 0 : 17; if (u >= w.length - 1 || !v) return; u = Math.min(w.length - 1, u + v * dt / 1.1); const i = Math.floor(u), a = w[i], b = w[Math.min(w.length - 1, i + 1)], f = u - i; dat(a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f, Math.abs(Math.sin(t * 13)) * .35); ve(i + 1); });
      await m.nap(1100); C.shot(null); m.unstage(); loose(); hang = 'tail'; const xe = !!P.car; if (P.car && P.car.goc) P.car.def = P.car.goc; if (!xe) await m.ride('buggy', { say: T.xe }); const bang = bangDen();
      await m.go({ x: Q.x + 1, z: Q.z + 11 }, { say: xe ? T.lai : null, icon: '🐱', r: 6 }); chay2(); lock(); toi(Q);
      const c = P.car; m.unride(); if (c) { c.x = Q.x + 14.4; c.z = Q.z + 9.5; c.yaw = 0; c.g.position.set(c.x, .14, c.z); c.g.rotation.y = 0; } cat.x = ex + 1; dat(ex, ez); cat.g.rotation.y = .3; chan.remove(); hang = 'row'; items.forEach(o => light(o, true));
      C.shot({ x: Q.x + 1.5, z: Q.z + 4.6, y: 2.4, yaw: 0, dist: 15.5, pitch: .3 }); C.pal.spot = { x: Q.x - 3.2, z: Q.z + 8 }; await go(Q.x - .8, Q.z + 7.4); P.yaw = Math.atan2(ex - P.x, ez - P.z); await m.say(T.meo1); cam(); ngam = false; pen.g.rotation.set(0, 0, 0); cho(); await m.say([T.meo2, T.treo]); m.unstage();
      // từ đây mèo con chạy đuổi theo đầu vệt sáng
      let nho = 0; tick((t, dt) => { if (cat.im) return; const g = pen.g.position, tx = P.frozen ? cx + 11 : g.x + 1.7, tz = P.frozen ? cz + 1 : g.z + 1.5, d = hyp(tx - cat.x, tz - cat.z); if (d > (nho ? .3 : 1.4)) { nho = 1; const s = Math.min(d, 9 * dt); dat(cat.x + (tx - cat.x) / d * s, cat.z + (tz - cat.z) / d * s, Math.abs(Math.sin(t * 13)) * .3); } else nho = 0; });
      return { cat, bang, dat };
    }
    // bảng đèn của phố: khung lớn đứng trước đài phun nước
    const bangDen = () => m.prop(p => { for (const s of [-1, 1]) { p.cyl(s * 8.9, 0, 0, .3, 7.6, '#5b6fb8', { seg: 10 }); p.cyl(s * 8.9, 0, 0, .7, .4, '#46558f', { seg: 12 }); } p.box(0, 3.1, 0, 19, 4.8, .35, GOLD); p.box(0, 3.35, .06, 18.4, 4.3, .35, '#1d2657', { flat: 1 }); for (let i = 0; i < N; i++) { const x = (i - (N - 1) / 2) * (N < 4 ? 5 : 3.35); p.box(x, 3.6, .1, 3, 3.8, .35, '#2a3673', { flat: 1 }); } }, Q.x, 0, Q.z - 1.2, { shadow: false });

    // ---------- 1. giày phát sáng
    toi(A); const chieu = chay(gio(18.6, 2600)); C.freeze(false); const vong = light(m.prop(p => { [[2.1, '#ffffff'], [1.9, NEON[0]], [1.5, '#ffffff'], [1.3, NEON[1]]].forEach(([r, c], i) => p.raw(circ(), 0, .14 + i * .02, 0, r, 1, r, c, { flat: 1 })); }, cx, 0, cz, { shadow: false }));
    await m.go({ x: cx, z: cz }, { say: [than(m.h), T.giay], icon: '👟', r: 1.9 }); await chieu; giay = true; vong.remove(); C.jump(); G.sfx('star'); m.play('cheer', 900).catch(() => {}); await m.say([T.vet, T.but[lv - 1]]);

    // ---------- 2. viết ở Xưởng Vẽ, 3. mèo con tha bút, 4. viết tiếp ở Quảng Trường
    let R;
    if (lv === 1) {
      const xe = pick(['thang', 'ngang', 'xien', 'cong']), [a, b] = any(Object.keys(NET).filter(k => k !== xe), 2), ch = any(['i', 'l', 'o', 'c', 't'], 2);
      await net(a); const s = await nhanNet(b), f0 = m.first; await net(b); if (s) m.first = Math.min(m.first, f0);      // nhầm tên nét thì câu này không tính là đúng ngay
      await m.ride('buggy', { at: { x: cx - 8, z: cz + 4.6 } }); P.car.goc = P.car.def; P.car.def = { ...P.car.def, speed: 8 }; await net(xe);
      R = await meoTha(); for (const k of ch) await chu(k, 'full');
    } else if (lv === 2) {
      let l = any(['a', 'b', 'd', 'đ', 'n', 'h', 'm', 'u', 't', 'e'], 6); const r = l.find(k => k === 'đ') || l.find(k => !'me'.includes(k)); l = l.filter(k => k !== r);
      for (const k of l.slice(0, 3)) await chu(k, 'ends'); R = await meoTha(); lock(); await m.say(T.vo); await roi(r); for (const k of l.slice(3)) await chu(k, 'ends');
    } else {
      const l = any(['ô', 'ơ', 'ê', 'â', 'ă', 'ư', 'đ'], 3); for (const [i, k] of l.entries()) { if (i === 2) R = await meoTha(); await thieu(k); await chu(k, 'dots', [T.now, wr(k)]); }
    }

    // ---------- 5. bật bảng đèn: từng chữ sáng lên, đèn viền chạy, pháo sáng nở trên trời
    await m.stage({ at: 'plaza', shot: { x: Q.x, z: Q.z + 3.5, y: 3, yaw: 0, dist: 21, pitch: .42 } }, { n: 3 }); C.pal.spot = { x: Q.x - 5, z: Q.z + 9.4 }; const nut = m.station({ html: '💡', cls: 'item', color: GOLD, y: 2 }, Q.x, Q.z + 5.4, 2), bao = () => m.say(T.bat);
    await Promise.all([go(Q.x, Q.z + 11), bao()]); loose(); nghe(bao); await m.step(() => [nut], { bot: () => nut, nag: () => bao().catch(() => {}) }); nghe(null); lock(); nut.kill(); C.jump(); G.sfx('star'); R.cat.im = true; R.dat(Q.x + 4.6, Q.z + 5.6); R.cat.g.rotation.y = 0; pen.to = { x: Q.x - 4.4, y: 2.6, z: Q.z + 4.6 };
    C.shot({ x: Q.x, z: Q.z + 1, y: 4.6, yaw: 0, dist: 20, pitch: .2 }); const toiHan = chay(gio(19.9, 2200)); await go(Q.x, Q.z + 7.2); P.yaw = PI; for (const o of items) { light(o, false); G.sfx('pop'); chay(m.tween(420, u => { o.g.scale.setScalar(1 + Math.sin(u * PI) * .5); })); await m.nap(330); } await toiHan;
    const vien = [0, 1].map(s => light(m.prop(p => { for (let i = 0; i < 44; i++) { if (i % 2 !== s) continue; const [x, y] = i < 17 ? [-9.2 + i * 1.15, 7.75] : i < 22 ? [9.35, 7.3 - (i - 17) * .95] : i < 39 ? [9.2 - (i - 22) * 1.15, 3.2] : [-9.35, 3.6 + (i - 39) * .95]; p.ball(x, y, .3, .27, i % 4 < 2 ? '#fff3a0' : '#ff9fd0', { seg: 7, flat: 1 }); } }, Q.x, 0, Q.z - 1.2, { shadow: false })));
    tick(t => { const k = Math.floor(t * 3) % 2; vien.forEach((v, i) => v.g.scale.setScalar(1).setZ(i === k ? 1 : .2)); vien.forEach((v, i) => { v.g.visible = i === k || t % 6 > 5; }); items.forEach((o, i) => { o.g.scale.setScalar(1 + Math.max(0, Math.sin(t * 4 - i)) * .12); }); if (R.cat.im) R.cat.g.position.y = .14 + Math.abs(Math.sin(t * 6)) * .5; });
    const phao = (x, y, z, c) => { const o = light(m.prop(p => { for (let i = 0; i < 26; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + .5) / 26); p.ball(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a), .075, i % 3 ? c : '#ffffff', { seg: 5, flat: 1 }); } }, x, y, z, { shadow: false })); return m.tween(1300, u => { o.g.scale.setScalar(.2 + u * 4); o.g.position.y = y - u * u * 1.4; }).then(() => o.remove()); };
    G.sfx('win'); P.anim = 'cheer'; C.pal.anim = 'cheer'; const loi = chay(m.say(T.sang)); for (let i = 0; i < 6; i++) { chay(phao(Q.x - 10 + (i * 7) % 21, 11 + (i % 3) * 1.6, Q.z - 9, NEON[i])); G.sfx('pop'); await m.nap(380); } await loi; await m.nap(900); P.anim = 'idle'; C.pal.anim = null; xong = true;
  }

  const lines = h => [than(h), ...Object.values(T).flat(), ...Object.values(NET).flatMap(n => [tr(n.t), n.how, n.ra]), ...Object.keys(NET).map(netla), ...Object.keys(L).flatMap(k => [wr(k), is(k)]), ...Object.keys(L).filter(markOf).flatMap(k => [has(k), want(k)]), ...Object.keys(MARK).map(chon), ...Object.values(L).flat().map(HINT)];
  C.mission({ id: 'c_tochu', thay: 'q_tochu', kid: 'bum', area: 've', skill: 've.net', title: 'Tay đua vẽ ánh sáng', icon: '✏️', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Thợ Diều" (thay trò cũ vancuoi): bé làm thợ diều với bà Thỏ. Thân diều mang âm đầu + âm chính, đuôi là dải ruy băng ng, nh, ch, c, p.
// Gắn đúng đuôi thì diều thành từ và nhấc được đúng vật ấy lên trời; đổi đuôi, cắt đuôi thì vật đổi theo. Một diều đứt dây bay sang Nhà Khủng Long, đậu lên đầu bạn cổ dài.
(function () {
  const C = G.CITY, W = C.W, PI = Math.PI, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['tv.vancuoi'] = 'Vần có âm cuối ng, nh, ch, c, p';
  // ---------- kho từ và lỗi hay nhầm: giữ nguyên của trò cũ. Từ có hình 3D (ở VAT) thì ô hình để trống
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const tree = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 30h10v20h-10z" fill="#a8703c" ${S}/><path d="M0-34L26 4H14L32 34H-32L-14 4H-26z" fill="${f}" ${S}/></g>`;
  const ART = {
    vang: `<g fill="#ffcf2e" ${S}><path d="M30 24h40l8 26H22zM8 56h36l8 28H0zM56 56h36l8 28H48z"/></g><path d="M36 32h26M13 64h24M61 64h24" stroke="#fff3b0" stroke-width="5" stroke-linecap="round"/><path d="M88 8v18M79 17h18M12 18v12M6 24h12" stroke="#ff9a1f" stroke-width="4" stroke-linecap="round"/>`,
    vong: `<path d="M10 96V14M90 96V14" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M10 96V14M90 96V14" stroke="#a8703c" stroke-width="6" stroke-linecap="round"/><path d="M12 26q38 62 76 0-6 54-38 54T12 26z" fill="#ff8fb3" ${S}/><path d="M24 42q26 32 52 0M22 54q28 30 56 0" stroke="#fff" stroke-width="4" fill="none"/>`,
    song: `<rect x="2" y="6" width="96" height="88" rx="14" fill="#8fd66a" ${S}/><path d="M42 8q-24 22 8 40T34 92h40q14-24-14-44T64 8z" fill="#4fb4ff" ${S}/><path d="M50 24q6 4 8 0M54 58q8 5 12 0M46 80q8 5 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="18" cy="30" r="10" fill="#3f9e4a" ${S}/><circle cx="84" cy="66" r="10" fill="#3f9e4a" ${S}/>`,
    rung: tree(24, 40, .8, '#3fae5a') + tree(76, 40, .8, '#3fae5a') + tree(50, 40, 1.05, '#5cc86a') + tree(26, 66, .66, '#5cc86a') + tree(75, 66, .66, '#5cc86a'),
    canh: `<path d="M8 84Q-2 30 40 14q30-10 56-6-4 14-18 18 8 2 12 0-6 16-24 18 6 3 12 2-8 14-26 16 5 3 10 2Q40 86 8 84z" fill="#cfe9ff" ${S}/><path d="M22 68q6-30 40-36M32 72q8-16 28-20" stroke="#6ba7dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    thac: `<path d="M2 12h96v80H2z" fill="#8a7f74" ${S}/><path d="M2 12h96v14H2z" fill="#6cc04a" ${S}/><path d="M30 12h40v66H30z" fill="#7ccbff" ${S}/><path d="M39 18v50M50 14v56M61 20v48" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M2 78h96v14q0 4-4 4H6q-4 0-4-4z" fill="#4fb4ff" ${S}/><g fill="#fff" ${S}><circle cx="30" cy="77" r="9"/><circle cx="50" cy="81" r="10"/><circle cx="70" cy="77" r="9"/></g>`,
    toc: `<path d="M50 4Q12 4 12 48q0 28-8 46 20 4 28-6h36q8 10 28 6-8-18-8-46Q88 4 50 4z" fill="#6b3f24" ${S}/><path d="M28 44q18-2 26-16 6 14 20 16v14q0 24-23 24T28 58z" fill="#ffd9b8" ${S}/><path d="M18 50q0 24-6 38M82 50q0 24 6 38M36 12q-14 8-16 26" stroke="#b57a4c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="41" cy="58" r="3.5" fill="${K}"/><circle cx="61" cy="58" r="3.5" fill="${K}"/><path d="M44 69q7 6 14 0" ${S} fill="none"/>`,
    oc: `<path d="M4 84q34-14 66-10 10-4 12-24 14 0 14 14 0 26-24 28H10q-8 0-6-8z" fill="#ffe0a8" ${S}/><path d="M84 52l-4-16M92 54l4-16" ${S}/><circle cx="42" cy="48" r="34" fill="#d98a4a" ${S}/><path d="M42 48q8-8 12 2 0 14-16 12-16-6-10-22 10-16 28-8 14 10 10 28" fill="none" ${S}/>`,
    mac: em('👕', 50, 78, 80) + `<path d="M8 30v-14h14M92 30v-14H78" fill="none" stroke="#ff9a1f" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="14" r="13" fill="#ffd9b8" ${S}/><path d="M37 12q2-12 13-12t13 12q-13-6-26 0z" fill="#6b3f24" ${S}/><circle cx="45" cy="16" r="2" fill="${K}"/><circle cx="55" cy="16" r="2" fill="${K}"/>`,
    rac: `<path d="M4 92q0-26 22-32 6-22 26-22t24 20q22 8 20 34z" fill="#9a93a8" ${S}/><path d="M46 40l10-26 14 6-10 26z" fill="#fff" ${S}/><path d="M18 62l18-14 10 16-16 14z" fill="#ff7a6b" ${S}/><path d="M58 60h24v22H58z" fill="#7cc8ff" ${S}/><path d="M24 24q8-6 4-14M80 34q8-6 4-14" stroke="#7aa84a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 74q-14 0-12 14 16 2 16-10" fill="#ffd23f" ${S}/>`,
    hop: em('👩', 22, 44, 34) + em('👨', 50, 36, 34) + em('👵', 79, 44, 34) + `<ellipse cx="50" cy="66" rx="46" ry="22" fill="#e0a26c" ${S}/><path d="M26 60h16v10H26zM58 60h16v10H58z" fill="#fff" ${S}/>`,
    ho: `<rect x="2" y="10" width="96" height="80" rx="14" fill="#8fd66a" ${S}/><path d="M50 26q38 0 38 26T50 80 12 54t38-28z" fill="#4fb4ff" ${S}/><path d="M28 46q7-5 14 0t14 0M44 64q7-5 14 0t14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#ff8fb3" ${S}><path d="M66 46l5-9 5 9z"/></g><path d="M12 30v-14M20 28V12M88 82v-12" stroke="#3f9e4a" stroke-width="5" stroke-linecap="round"/>`,
    hoc: em('👧', 50, 52, 56) + `<path d="M50 62Q30 50 6 58v34q24-8 44 4 20-12 44-4V58q-24-8-44 4z" fill="#fff" ${S}/><path d="M50 62v34M16 68q12-3 24 2M16 78q12-3 24 2M60 70q12-5 24-2M60 80q12-5 24-2" fill="none" stroke="#5c8fd6" stroke-width="3.5" stroke-linecap="round"/>`,
    bu: em('👶', 40, 66, 70) + `<g transform="translate(4 6) rotate(28 74 66)"><rect x="58" y="56" width="40" height="24" rx="8" fill="#fff" ${S}/><path d="M58 60h-8v16h8z" fill="#5cb8ff" ${S}/><path d="M50 64h-7q-5 4 0 8h7z" fill="#ffb6a3" ${S}/></g>`,
  };
  // từ: [âm đầu, âm chính, đuôi, dấu, hình, thêm]; x: hình có thể gọi tên khác nên chỉ dùng khi đã nghe từ; pre, post: tiếng đi kèm
  const T1 = '\u0301', H = '\u0300', HOI = '\u0309', NG = '\u0323', TI = '\u0303';
  const RAW = [
    ['th', 'a', 'ng', '', ''], ['b', 'a', 'ng', HOI, ''], ['v', 'a', 'ng', H, ART.vang, { x: 1 }], ['', 'o', 'ng', '', '🐝'], ['b', 'o', 'ng', T1, '⚽'], ['v', 'o', 'ng', TI, ART.vong], ['s', 'o', 'ng', T1, '🌊'],
    ['', 'ô', 'ng', '', '👴'], ['s', 'ô', 'ng', '', ART.song], ['tr', 'ô', 'ng', T1, '🥁'], ['c', 'ô', 'ng', '', '🦚'], ['h', 'ô', 'ng', H, '🌹'], ['đ', 'u', 'ng', T1, '✅', { x: 1 }], ['r', 'ư', 'ng', H, ART.rung], ['tr', 'ư', 'ng', T1, '🥚'],
    ['b', 'a', 'nh', T1, '🎂'], ['ch', 'a', 'nh', '', '🍋'], ['c', 'a', 'nh', T1, ART.canh], ['k', 'i', 'nh', T1, '👓'], ['đ', 'i', 'nh', '', ''], ['l', 'i', 'nh', T1, '💂', { x: 1 }], ['b', 'ê', 'nh', NG, '🤒', { x: 1 }],
    ['s', 'a', 'ch', T1, '📚'], ['g', 'a', 'ch', NG, ''], ['l', 'i', 'ch', NG, '📅'], ['x', 'i', 'ch', T1, '⛓️'], ['', 'ê', 'ch', T1, '🐸'],
    ['nh', 'a', 'c', NG, '🎵'], ['th', 'a', 'c', T1, ART.thac], ['r', 'a', 'c', T1, ART.rac, { x: 1 }], ['m', 'ă', 'c', NG, ART.mac, { x: 1 }], ['s', 'o', 'c', T1, '🐿️'], ['kh', 'o', 'c', T1, '😭'], ['t', 'o', 'c', T1, ART.toc], ['h', 'o', 'c', NG, ART.hoc, { x: 1 }], ['c', 'ô', 'c', T1, ''], ['', 'ô', 'c', T1, ART.oc],
    ['th', 'a', 'p', T1, ''], ['đ', 'a', 'p', NG, '🚲', { pre: 'xe' }], ['h', 'o', 'p', NG, ART.hop, { x: 1 }], ['h', 'ô', 'p', NG, ''], ['b', 'u', 'p', T1, '', { post: 'bê' }],
    ['c', 'a', '', T1, '🐟'], ['c', 'ô', '', '', '👩‍🏫'], ['h', 'ô', '', H, ART.ho], ['b', 'o', '', T1, '💐', { post: 'hoa' }], ['đ', 'i', '', '', '🚶'], ['b', 'u', '', T1, ART.bu],
  ];
  const ALL = RAW.map(([on, v, t, d, art, o]) => { const b = on + (v + d).normalize('NFC'); return { on, v, t, b, art, w: b + t, say: [o && o.pre, b + t, o && o.post].filter(Boolean).join(' '), ...o }; });
  const KHO = Object.fromEntries(ALL.map(p => [p.w, p])), TAILS = ['ng', 'nh', 'ch', 'c', 'p'], of = t => ALL.filter(p => p.t === t), CLEAR = ALL.filter(p => p.t && !p.x);
  const FAR = { ng: ['p', 'ch'], nh: ['c', 'p'], ch: ['ng', 'p'], c: ['nh', 'p'], p: ['ng', 'nh'] };      // mức 1: khác hẳn
  const NEAR = { ng: ['nh', 'c'], nh: ['ng', 'ch'], ch: ['c', 'nh'], c: ['ch', 'ng'], p: ['c', 'ng'] };     // mức 2, 3: hay nhầm
  const SWAP = { ng: 'nh', nh: 'ng', ch: 'c', c: 'ch', p: 'c' };
  const PAIR = [['cá', 'cánh'], ['cô', 'công'], ['hồ', 'hồng'], ['bó', 'bóng'], ['đi', 'đinh'], ['bú', 'búp'], ['sóng', 'sóc'], ['thác', 'tháp'], ['học', 'họp']];
  const TRIO = [['cá', 'cánh', 'cốc'], ['cô', 'công', 'cốc'], ['bó', 'bóng', 'bánh'], ['bảng', 'bánh', 'bóng'], ['sóc', 'sóng', 'sách'], ['thang', 'thác', 'tháp'], ['hồ', 'hồng', 'hộp'], ['trống', 'trứng', 'tháp'], ['đi', 'đinh', 'đạp']];
  const ANCHOR = { ng: ['thang', 'bảng'], nh: ['chanh', 'bánh'], ch: ['sách', 'gạch'], c: ['nhạc', 'thác'], p: ['tháp', 'đạp'] };
  const LAW = { i: { nh: 'kính', ch: 'lịch' }, 'ê': { nh: 'bệnh', ch: 'ếch' }, o: { ng: 'bóng', c: 'sóc' }, 'ô': { ng: 'trống', c: 'cốc' } };
  const WATER = ['sông', 'hồ', 'sóng', 'thác'];
  const asc = s => s.normalize('NFD').replace(/đ/g, 'dd').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16)) || '0';

  // ---------- lời đọc: phần đầu nguyên văn trò cũ
  const NM = { ng: 'ngờ', nh: 'nhờ', ch: 'chờ', c: 'cờ', p: 'pờ' };
  const LIKE = t => `Đuôi ${NM[t]} nghe như trong từ`, NEED = t => t ? `Từ này có đuôi ${NM[t]}.` : T.none, FIND = t => `Con tìm các diều có đuôi ${NM[t]} nhé.`, LAWQ = v => `Hai đuôi nào gắn được sau chữ ${v}?`;
  const T = {
    add: 'Con gắn đuôi diều để thành từ', now: 'Diều đang viết từ', chg: 'Con đổi đuôi để thành từ', cut: 'Con cắt đuôi để thành từ', none: 'Từ này không có đuôi.', want: 'Từ này cần có đuôi.', hear: 'Con nghe lại từ này.',
    hard: 'Đuôi ngờ và cờ không đi sau i, ê.', soft: 'Đuôi nhờ và chờ chỉ đi sau a, ê, i.',
    sort: 'Con đưa mỗi diều về đúng đuôi của nó nhé.', read: 'Con đọc chữ trên diều rồi chọn tranh nhé.', pick: 'Con chọn tranh', how: 'Con đọc thân diều trước, rồi đọc đuôi.', is: 'Chữ trên diều là',
    bad: 'Có một diều gắn sai đuôi. Con tìm diều đó nhé.', good: 'Diều này viết đúng rồi.', fix: 'Đúng là diều này sai đuôi. Mình sửa nhé.',
    end: 'Diều nào cũng có đuôi và bay cao rồi! Con giỏi quá!',
  };
  const M = {
    viec: 'Con làm thợ diều với bà nhé.', nhac: 'Diều viết từ nào thì nhấc được thứ ấy.', chay: 'Con cầm dây chạy cho diều bay lên nào!',
    dut: 'Ôi, gió to quá! Diều đứt dây bay mất rồi!', duoi: 'Con lên xe đuổi theo diều nhé!', dau: 'Kìa, diều đậu trên đầu bạn cổ dài!', ngua: 'Mũi tớ ngứa quá!', xi: 'Hắt xì!', roi: 'Diều rơi xuống, mất cả đuôi rồi!',
    toi: 'Các bạn diều rủ nhau bay tới kìa!', gio: 'Con ngồi vào giỏ, diều chở con đi chơi nhé!', khoe: 'Chào cậu! Đuôi tớ dài nhất phố đấy!',
  };
  const GOAL = ['Mình gắn đuôi cho diều bay lên nhé.', 'Có đuôi nghe gần giống nhau. Con nghe kĩ nhé.', 'Thử thách khó đây! Đổi đuôi thì từ cũng đổi.'];

  // ---------- vật 3D, cao chừng 2, gốc ở chân
  const CB = '#e0a26c', thanh = (p, x1, y1, x2, y2, r, c, z = 0) => p.cyl(x1, y1, z, r, Math.hypot(x2 - x1, y2 - y1), c, { seg: 7, rz: -Math.atan2(x2 - x1, y2 - y1) });
  const VAT = {
    thang: p => { for (const s of [-1, 1]) thanh(p, s * .75, 0, s * .5, 2.4, .11, '#ff9f2e'); for (let i = 0; i < 5; i++) p.box(0, .3 + i * .44, 0, 1.42 - i * .1, .13, .16, '#ffc466'); },
    'bảng': p => { for (const s of [-1, 1]) thanh(p, s * 1.2, 0, s * .95, .9, .09, '#8a5a34'); p.box(0, .55, 0, 2.9, 1.75, .16, '#c98a5a'); p.box(0, .7, .06, 2.6, 1.45, .12, '#2f7d57'); for (const [x, y, w] of [[-.6, 1.75, 1], [-.1, 1.4, 1.9], [-.5, 1.05, 1.1]]) p.box(x, y, .14, w, .08, .04, '#ffffff'); p.box(.7, .52, .2, .5, .13, .16, '#ffffff'); },
    'bóng': p => { p.ball(0, 1.05, 0, 1.05, '#ffffff', { seg: 16 }); for (const [a, b] of [[0, .1], [1.1, .5], [-1.1, .5], [.65, -.65], [-.65, -.65], [0, 1.15], [2.2, 0], [-2.2, 0], [PI, .3]]) p.ball(Math.sin(a) * Math.cos(b) * .84, 1.05 + Math.sin(b) * .84, Math.cos(a) * Math.cos(b) * .84, .28, K, { seg: 6 }); },
    'trống': p => { p.cyl(0, .1, 0, 1, 1.25, '#e8404f', { seg: 18 }); for (const y of [0, 1.25]) p.cyl(0, y, 0, 1.1, .2, '#ffd23f', { seg: 18 }); p.cyl(0, 1.42, 0, .96, .08, '#fffaf0', { seg: 18, flat: 1 }); for (const s of [-1, 1]) { thanh(p, s * .95, 2.3, s * .15, 1.6, .07, '#a8703c', .3); p.ball(s * .15, 1.62, .3, .15, '#fff3df', { seg: 7 }); } },
    'trứng': p => { p.ball(0, 1.15, 0, .86, '#fff1dc', { seg: 16, sy: 1.3 }); p.ball(-.28, 1.6, .62, .16, '#ffffff', { seg: 7, sz: .4 }); p.ring(0, .22, 0, .72, .2, '#c98a4b', { rx: PI / 2, seg: 16 }); },
    'bánh': p => { p.cyl(0, 0, 0, 1.25, .1, '#ffffff', { seg: 20 }); p.cyl(0, .1, 0, 1.08, .75, '#ff9fc4', { seg: 20 }); p.cyl(0, .8, 0, 1.12, .14, '#fffaf0', { seg: 20 }); p.cyl(0, .94, 0, .7, .55, '#c98a52', { seg: 18 }); p.cyl(0, 1.45, 0, .74, .14, '#fffaf0', { seg: 18 }); for (const x of [-.35, 0, .35]) { p.cyl(x, 1.55, 0, .06, .45, '#6cb8ff', { seg: 6 }); p.ball(x, 2.12, 0, .1, '#ff9f1e', { seg: 6, sy: 1.6 }); } for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .698) * 1.08, .82, Math.sin(i * .698) * 1.08, .15, '#fffaf0', { seg: 6 }); },
    'kính': p => { for (const s of [-1, 1]) { p.ring(s * .72, 1.1, .2, .58, .12, '#e8404f', { seg: 18 }); p.cyl(s * .72, 1.1, .17, .52, .05, '#d8f5ff', { rx: PI / 2, seg: 18 }); p.box(s * 1.34, 1.15, -.45, .11, .13, 1.3, '#e8404f'); } p.box(0, 1.12, .2, .32, .15, .13, '#e8404f'); },
    'đinh': p => { p.cone(0, .7, 0, .2, .7, '#aab4c6', { seg: 9, rx: PI }); p.cyl(0, .68, 0, .2, 1.4, '#c3ccd8', { seg: 9 }); p.cyl(0, 2.05, 0, .62, .2, '#8d99ad', { seg: 14 }); },
    'sách': p => [['#e8604c', 2.2, .06], ['#4f8fe0', 2, -.1], ['#58b368', 1.8, .08]].forEach(([c, w, ry], i) => p.at(0, i * .62, 0, ry, q => { q.box(0, .08, -.04, w - .16, .44, 1.3, '#fff4d8'); q.box(0, 0, 0, w, .1, 1.45, c); q.box(0, .5, 0, w, .1, 1.45, c); q.box(0, 0, .7, w, .6, .1, c); q.box(-w * .32, .02, .77, .1, .56, .04, '#ffd766'); q.box(w * .32, .02, .77, .1, .56, .04, '#ffd766'); })),
    'gạch': p => p.at(0, .3, 0, .35, q => { q.box(0, 0, 0, 2.5, 1.1, 1.25, '#e8693f'); for (const x of [-.75, 0, .75]) q.cyl(x, 1.08, 0, .24, .04, '#8f3417', { seg: 12, flat: 1 }); for (const y of [.3, .72]) q.box(0, y, .63, 2.3, .06, .02, '#ff9d78'); }),
    'cốc': p => { p.cyl(-.15, 0, 0, .72, 1.75, '#ff6f61', { seg: 18, r2: .85 }); p.cyl(-.15, 1.72, 0, .85, .08, '#ffffff', { seg: 18 }); p.cyl(-.15, 1.77, 0, .72, .06, '#a8e2ff', { seg: 18, flat: 1 }); p.ring(.78, .95, 0, .46, .12, '#ff6f61', { seg: 14 }); p.box(-.35, .4, .74, .14, .9, .06, '#ffc2b8'); },
    'tháp': p => { for (let i = 0; i < 3; i++) { const y = i * .85, r = 1 - i * .22; p.box(0, y, 0, r * 1.35, .6, r * 1.35, '#ffd98a'); p.cyl(0, y + .55, 0, r * 1.35, .4, '#e8693f', { seg: 4, r2: r * .5, ry: PI / 4 }); p.box(0, y + .06, r * .68, .3 - i * .05, .4, .04, '#8f3417'); } p.cone(0, 2.6, 0, .1, .5, '#ffd23f', { seg: 6 }); },
    'đạp': p => { for (const s of [-1, 1]) { p.ring(s * .95, .62, 0, .56, .09, K, { seg: 18 }); p.ball(s * .95, .62, 0, .12, '#8d99ad', { seg: 7 }); for (let i = 0; i < 4; i++) p.box(s * .95, .62, 0, .04, .54, .04, '#c3ccd8', { rz: i * PI / 2 + .4 }); } const c = '#e8404f'; thanh(p, -.95, .62, -.4, 1.35, .07, c); thanh(p, -.95, .62, .05, .62, .07, c); thanh(p, .05, .62, -.45, 1.55, .07, c); thanh(p, .05, .62, .65, 1.4, .07, c); thanh(p, -.4, 1.35, .65, 1.4, .07, c); thanh(p, .95, .62, .6, 1.8, .07, c); p.box(.6, 1.75, 0, .14, .12, .9, K); p.soft(-.48, 1.52, 0, .62, .18, .36, K, { b: .06 }); p.box(.05, .56, .16, .4, .08, .2, '#8d99ad'); },
    'hộp': p => { p.box(0, 0, 0, 1.9, 1.35, 1.5, CB); p.box(0, 1.33, 0, 1.94, .05, 1.54, '#f2c290'); p.box(0, 1.35, 0, .34, .05, 1.56, '#fff3d0'); p.box(0, .95, .75, .34, .42, .03, '#fff3d0'); for (const s of [-1, 1]) p.box(s * .55, .25, .76, .4, .4, .02, '#c07f48'); },
    'búp': p => { p.cone(0, .35, 0, .85, 1.25, '#ff7fb0', { seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .25, 0, 0, .13, .45, '#ffd9b8', { seg: 7 }); thanh(p, s * .25, 1.25, s * .85, .85, .1, '#ffd9b8'); p.ball(s * .72, 1.85, -.05, .26, '#ffb02e', { seg: 8 }); p.ball(s * .2, 1.82, .5, .085, K, { seg: 6 }); p.ball(s * .33, 1.65, .46, .08, '#ff9fb2', { seg: 6 }); } p.ball(0, 1.78, 0, .55, '#ffd9b8', { seg: 14 }); p.ball(0, 1.92, -.1, .58, '#ffb02e', { seg: 14 }); p.box(0, 1.55, .52, .2, .05, .05, '#a8434f'); for (const s of [-1, 1]) p.cone(s * .15, 2.45, .1, .13, .28, '#e8404f', { seg: 6, rz: s * PI / 2 }); },
    'cá': p => { p.ball(-.15, 1.05, 0, 1, '#ff8a3d', { seg: 14, sy: .72, sz: .42 }); for (const s of [-1, 1]) p.ball(1.05, 1.05 + s * .32, 0, .5, '#ffb52e', { seg: 8, sy: .45, sz: .25, rz: s * .7 }); p.ball(-.1, 1.75, 0, .42, '#ffb52e', { seg: 8, sy: .55, sz: .3 }); for (const s of [-1, 1]) { p.ball(-.68, 1.2, s * .32, .17, '#ffffff', { seg: 8 }); p.ball(-.71, 1.2, s * .45, .09, K, { seg: 6 }); p.ball(.05, .95, s * .4, .27, '#ffb52e', { seg: 8, sy: .6, sz: .3 }); } p.box(-1.05, .85, 0, .16, .06, .3, '#a8434f'); },
    'bó': p => { p.cone(0, 1.3, 0, .75, 1.3, '#8fd9ff', { seg: 10, rx: PI }); p.ball(0, .55, .22, .24, '#ff5c8a', { seg: 7 }); ['#ff7aa2', '#ffd23f', '#ff9f43', '#b48cff', '#ffffff', '#ff5d5d', '#ff9fc4'].forEach((c, i) => { const a = i * 1.047, r = i === 6 ? 0 : .55, y = i === 6 ? 1.85 : 1.55; p.ball(Math.cos(a) * r, y, Math.sin(a) * r, .33, c, { seg: 8 }); p.ball(Math.cos(a) * r, y + .15, Math.sin(a) * r + .24, .12, '#ffb800', { seg: 6 }); }); for (const s of [-1, 1]) p.ball(s * .85, 1.35, 0, .3, '#5cc54a', { seg: 7, sy: .5 }); },
    'hồng': p => { p.cyl(0, 0, 0, .08, 1.45, '#3f9e4a', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .42, .6 + s * .15, 0, .42, '#5cc54a', { seg: 8, sy: .35, sz: .5, rz: s * .5 }); p.ball(0, 1.75, 0, .5, '#e8304a', { seg: 10 }); for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257 + .3) * .36, 1.68, Math.sin(i * 1.257 + .3) * .36, .38, i % 2 ? '#ff4d66' : '#d3243f', { seg: 8, sy: 1.1 }); p.ring(0, 2.08, .08, .2, .07, '#a8162e', { rx: PI / 2 - .5, seg: 10 }); },
  };
  // vật không có hình 3D thì là quả bóng tranh, hai mặt cùng một hình
  const hinh = p => /^</.test(p.art) ? `<svg viewBox="0 0 100 100">${p.art}</svg>` : p.art;
  const bong = (q, p, y = 0, s = 1) => q.at(0, y, 0, 0, r => { r.cyl(0, 1.2, -.14, 1.2, .28, '#ffd23f', { rx: PI / 2, seg: 24 }); r.cyl(0, 1.2, -.17, 1.06, .34, '#fffaf0', { rx: PI / 2, seg: 24, flat: 1 }); for (const f of [0, PI]) r.sign(0, .4, f ? -.2 : .2, hinh(p), { w: 1.6, h: 1.6, bg: 'none', board: false, ry: f }); }, s);
  const vat = p => q => (VAT[p.w] ? VAT[p.w](q) : bong(q, p));

  // ---------- diều: thân hình thoi, đuôi là dải ruy băng nối bên phải để đọc liền từ trái sang phải
  const COL = ['#ffd23f', '#8fd9ff', '#b9ec8f', '#ffc3da', '#dcc6ff'], hue = p => COL[(p.b.length * 3 + p.w.charCodeAt(0)) % 5], R = 2.2;
  const chu = (q, x, y, z, s, w, h, fg, ry = 0) => q.sign(x, y - h / 2, z, s, { w, h, bg: 'none', fg, board: false, ry });
  // phông chữ dính dấu sắc, huyền vào mũ (ếch nhìn như ẽch), nên dấu trên ê, ô được vẽ riêng, tách hẳn khỏi mũ
  const wide = {}, tw = s => wide[s] || (C.atlas.init(), C.atlas.c.font = '700 100px "Baloo 2","Nunito",Arial,sans-serif', wide[s] = C.atlas.c.measureText(s).width / 100 + .03 * s.length);
  const DAU = Object.fromEntries([[T1, 'M32 76L68 26'], [H, 'M68 76L32 26']].map(([k, d]) => [k, `<svg viewBox="0 0 100 100"><path d="${d}" fill="none" stroke="${K}" stroke-width="25" stroke-linecap="round"/></svg>`]));
  const than0 = (q, x, y, z, s, w, h) => {
    const n = s.normalize('NFD'), i = n.search(/\u0302[\u0300\u0301]/); if (i < 0) return chu(q, x, y, z, s, w, h, K);
    const t = n[i + 1], b = (n.slice(0, i + 1) + n.slice(i + 2)).normalize('NFC'), e = tw(b), v = tw(n.slice(i - 1, i + 1).normalize('NFC')); let f = h * .72; while (e * f > w * .92) f *= .92;
    chu(q, x, y, z, b, w, h, K); q.sign(x + (e / 2 - v / 2) * f, y - h * .1 + f * .53, z + .01, DAU[t], { w: .46 * f, h: .46 * f, board: false });      // chữ mang mũ luôn đứng cuối thân diều
  };
  // mặt diều hứng đủ nắng nên màu luôn tươi, chữ dễ đọc
  const sang = (q, f) => { const n = q.N.length; f(); for (let i = n; i < q.N.length; i += 3) { q.N[i] = -.37; q.N[i + 1] = .74; q.N[i + 2] = .56; } };
  const than = (p, o = {}) => q => {
    sang(q, () => {
      q.cyl(0, R, -.1, R + .13, .16, K, { rx: PI / 2, seg: 4, flat: 1 }); q.cyl(0, R, -.02, R, .12, o.col || hue(p), { rx: PI / 2, seg: 4, flat: 1 });
      if (o.hinh) q.cyl(0, R, -.17, R, .1, o.col || hue(p), { rx: PI / 2, seg: 4, flat: 1 }); else { q.box(0, .15, .09, .07, 2 * R - .3, .03, '#ffffff', { flat: 1 }); q.box(0, R - .035, .09, 2 * R - .3, .07, .03, '#ffffff', { flat: 1 }); }
    });
    if (o.hinh) for (const f of [0, PI]) { q.cyl(0, R, f ? -.24 : .1, 1.22, .06, '#fffaf0', { rx: PI / 2, seg: 20, flat: 1 }); if (VAT[p.w]) q.at(0, R - 1, f ? -.26 : .2, f, r => VAT[p.w](r), .85); else q.sign(0, R - .85, f ? -.26 : .2, hinh(p), { w: 1.7, h: 1.7, bg: 'none', board: false, ry: f }); }
    else { than0(q, 0, R, .15, p.b, 3.3, 2); if (p.pre) chu(q, 0, R + 1.1, .15, p.pre, 1.4, .9, K); }
  };
  const ruy = (q, t, two) => {                                                    // gốc: chỗ buộc vào thân diều
    sang(q, () => { for (const [x, y] of [[.55, .1], [1.3, 0], [2.05, .1]]) { q.box(x, y - .86, -.05, .84, 1.72, .06, K, { flat: 1 }); q.box(x, y - .78, -.07, .8, 1.56, .12, '#fff0f6', { flat: 1 }); } });
    q.box(.08, -.09, -.02, .34, .18, .1, K, { flat: 1 }); chu(q, 1.3, .04, .09, t, 2.2, 2, '#d92f6b'); if (two) chu(q, 1.3, .04, -.17, t, 2.2, 2, '#d92f6b', PI);
    q.ball(2.62, .05, 0, .17, '#ff5c8a', { seg: 7 }); for (const s of [-1, 1]) q.cone(2.62 + (s > 0 ? .5 : -.0), .05 + (s > 0 ? 0 : .5), 0, .26, .5, '#ff5c8a', { seg: 7, rz: s > 0 ? PI / 2 : PI });
  };
  const luoi = f => { const q = new C.Paint(); f(q); return q.mesh(); }, bo = g => { if (!g) return; if (g.parent) g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); };

  async function steps(m, lv) {
    const L = C.blocks.library, D = C.blocks.museum, P = C.player, THREE = window.THREE, used = new Set(), dan = [];          // dan: các diều đã bay lên
    const some = (a, n = 1) => G.shuffle([...a]).slice(0, n), one = a => some(a)[0], bot = () => C.auto && C.auto !== 'walk';
    const take = (list, n = 1) => { const s = G.shuffle([...list]), a = [...s.filter(p => !used.has(p.w)), ...s.filter(p => used.has(p.w))].slice(0, n); a.forEach(p => used.add(p.w)); return a; };
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); }, tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); };
    const nay = async (g, s) => { const k = g.scale.x, f = t => g.scale.setScalar(k * (1.02 + .1 * Math.sin(t * 7))); W.ticks.add(f); try { await m.say(s); } finally { W.ticks.delete(f); g.scale.setScalar(k); } };   // vật nhún nhảy khi được gọi tên

    // một con diều: g cả bộ, d phần thân và đuôi, v vật treo dưới
    const dieu = (p, t, x, y, z, o = {}) => {
      const r = m.prop(() => {}, x, y, z, { shadow: false, s: o.s || 1 }), d = new THREE.Group(), k = { r, g: r.g, d, p, t, v: null, seed: Math.random() * 6, move: r.move, remove: () => { k.off = true; r.remove(); } }; r.g.add(d); let th = null, du = null, hau = null;
      k.than = (q, oo) => { bo(th); k.p = q; th = luoi(than(q, oo)); d.add(th); };
      k.dat = t2 => { bo(du); bo(hau); du = hau = null; k.t = t2; if (t2) { du = luoi(q => ruy(q, t2)); du.position.set(R, R, 0); d.add(du); } if (k.p.post && (!k.p.doi || t2 === k.p.t)) { hau = luoi(q => chu(q, t2 === '' ? R + 1.2 : R + 4.1, R + .05, .1, k.p.post, 2, 1.3, K)); d.add(hau); } };
      k.mang = (q, s = 1) => { bo(k.v); k.v = null; if (q) { k.v = luoi(e => { vat(q)(e); e.cyl(0, 1.7, -.1, .04, 1.1, K, { seg: 4 }); }); k.v.position.y = -2.75; k.v.scale.setScalar(s); r.g.add(k.v); } };
      k.lac = .035; tick(now => { if (k.off) return; const u = now + k.seed; d.rotation.z = Math.sin(u * 1.4) * k.lac; if (du) { du.rotation.z = Math.sin(u * 2.6) * (.05 + k.lac); du.position.y = R; } });
      k.than(p, o); if (t !== undefined) k.dat(t); if (o.vat) k.mang(o.vat); return k;
    };
    // bay lên đậu trên trời, hai bên nhà, cho cả phố thấy
    const cho = (b, i) => { const s = i % 2 ? 1 : -1, j = i >> 1; return [b.x + s * (7.5 + (j % 3) * 4.2), 7.3 + (j > 2 ? 3 : 0), b.z - 1.5 - (j % 3)]; };
    const len = async (k, ms = 1100) => { k.lac = .09; const b = k.at || L; k.at = b; dan.push(k); const s0 = k.g.scale.x, mv = k.move(...cho(b, dan.filter(q => q.at === b).length - 1), ms, 1.5); await Promise.all([mv, m.tween(ms, u => k.g.scale.setScalar(s0 + (.55 - s0) * u))]); };
    // bé cầm dây chạy, diều kéo vật lên
    const day = (from, to) => { const s = m.prop(q => q.cyl(0, 0, 0, .045, 1, '#fffaf0', { seg: 5, flat: 1 }), 0, 0, 0, { shadow: false }), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), off = tick(() => { from(a); to(b); s.g.position.copy(a); b.sub(a); const l = b.length() || .01; s.g.scale.set(1, l, 1); s.g.quaternion.setFromUnitVectors(up, b.divideScalar(l)); }); return () => { off(); s.remove(); }; };
    let da = false; tick(() => { if (P.held) P.held.rotation.y = 0; });          // đồ đội trên đầu luôn quay mặt chữ về phía bé nhìn
    const tha = async (k, b) => {
      hold(); k.at = b; m.shot({ x: b.x, z: b.z + 7, y: 4.6, yaw: 0, dist: 21, pitch: .26 }); const cat = day(v => v.set(P.x, 2, P.z), v => v.set(k.g.position.x, k.g.position.y + 1.6 * k.g.scale.x, k.g.position.z)); G.sfx('star'); k.lac = .09;
      const s = da ? null : m.say(M.chay); da = true; if (s) s.catch(() => {}); const chay = bot() ? (C.tp(b.x - 6.5, b.z + 11), null) : m.walk(b.x - 6.5, b.z + 11); if (chay) chay.catch(() => {});
      await k.move(b.x + 1.5, 6.6, b.z + 3, 1700, .8); if (chay) await chay; if (s) await s; m.play('cheer', 900).catch(() => {}); await len(k); cat();
    };

    // vì sao đuôi vừa gắn chưa đúng: luật chính tả, hoặc so với hai từ quen
    const why = async (t, p, b) => {
      if (/[iê]/.test(p.v) && /^(ng|c)$/.test(t)) return m.say([T.hard, NEED(p.t)]);
      if (/[oôuưă]/.test(p.v) && /^(nh|ch)$/.test(t)) return m.say([T.soft, NEED(p.t)]);
      const an = x => KHO[ANCHOR[x].find(w => w !== p.w)], cu = C.view.shot, z = b.z + 15.2; m.shot({ x: b.x, z, y: 3.4, yaw: 0, dist: 12.5, pitch: .3 });
      const hai = [[an(t), -4.5, '❌'], [an(p.t), 2.6, '✅']].map(([a, x, e]) => { const k = dieu(a, a.t, b.x + x, .3, z, { s: .8 }); const v = luoi(q => { q.at(0, 4.35, 0, 0, vat(a), .85); q.sign(3.4, 0, .1, e, { w: 1.4, h: 1.4, bg: 'none', board: false }); }); k.g.add(v); return [k, a]; });
      try { await nay(hai[0][0].g, [LIKE(t), hai[0][1].say]); await nay(hai[1][0].g, [LIKE(p.t), hai[1][1].say]); } finally { hai.forEach(([k]) => k.remove()); } m.shot(cu);
    };

    // GẮN, ĐỔI, CẮT ĐUÔI: bước lên ruy băng thì ruy băng bay tới buộc vào diều. from: từ đang có trên diều (mức 3)
    const gan = async (p, opts, b, from, k) => {
      const t0 = from ? from.t : undefined, dau0 = from ? { ...p, t: from.t, pre: from.pre, post: from.post, doi: 1 } : p, X = b.x - 1.3, Z = b.z + 4.6; let st = t0, bs = [], muc = null, ten = null, san = false;
      if (k) { k.than(dau0); k.dat(t0); } else k = dieu(dau0, t0, X, 2.75, Z); k.at = b;
      k.mang(from || p); if (from) { muc = m.prop(q => { q.cyl(0, 0, 0, 1.6, .3, '#ffffff', { seg: 20 }); q.cyl(0, .1, 0, 1.45, .26, '#ffe58a', { seg: 20 }); q.at(0, .4, 0, 0, vat(p)); }, b.x + 7.6, 0, Z - .4); ten = m.prop(q => q.sign(0, 0, 0, '➡️', { w: 1.7, h: 1.7, bg: 'none', board: false }), b.x + 3.9, .5, Z, { shadow: false }); }
      const goi = () => nay(from ? muc.g : k.v, p.say), ve = x => { x.r.g.visible = true; x.r.g.position.set(x.x, 1.3, x.z); x.r.x = x.x; x.r.z = x.z; x.r.y0 = 1.3; };
      const tich = () => { const s = W.pads.find(p => p.o.html === '✔'), on = st !== t0; if (!san || !s || !s.off === on) return; s.off = !on; s.lab.hide = !on; s.pad.g.visible = on; if (on) G.sfx('star'); };      // gắn đuôi rồi mới có ô ✔
      // cầm cần điều khiển đi băng ngang một ô thì không tính, bé dừng lại mới gắn
      const qua = async o => { const t1 = C.now, xa = () => Math.hypot(P.x - o.x, P.z - o.z - .75) > 1.5; while (!bot() && P.v > 1 && C.now - t1 < .6 && !xa()) await m.nap(40); return !bot() && xa(); };
      const put = t => { st = t; bs.forEach(x => { if (x.r) { if (x.t === st && st !== t0) x.r.g.visible = false; else ve(x); } }); k.dat(st); tich(); };
      await m.make({
        key: from ? `doi-${asc(from.w)}-${asc(p.w)}` : 'gan-' + asc(p.w), label: from ? `Đổi đuôi: “${from.w}” thành “${p.w}”` : `Gắn đuôi thành từ “${p.say}”`, at: b.id, okAt: [9.6, 4.4], shot: { x: .3, z: -.4, y: 2.6, dist: 23, pitch: .52 },
        build: api => {
          const n = opts.length, w = n > 3 ? 4.5 : n > 2 ? 5.2 : 6.4;
          bs = G.shuffle([...opts]).map((t, i) => { const x = (i - (n - 1) / 2) * w - .8, z = 1.3, o = { t, x: b.x + x, z: b.z + 8 + z - .75, r: null }; if (t) o.r = m.prop(q => q.at(-1.3, .1, 0, 0, e => ruy(e, t)), o.x, 1.16, o.z, { shadow: false });
            api.pad(x, z, t ? null : '✂️', async () => { if (await qua(o) || st === t) return; if (o.r && !bot()) { put(t0); o.r.y0 = 1.3; await o.r.move(k.g.position.x + R + 1.3, 2.75 + R, Z + .2, 420, 1); } put(t); G.sfx('pop'); }, { y: 1.5, color: '#bfe6ff', t }); return o; });
        },
        check: () => st === p.t || { t: st }, reset: () => put(t0), wrong: () => put(one(opts.filter(t => t !== p.t && t !== t0))), solve: async fast => { put(p.t); if (!fast) await goi(); },
        ask: async () => { san = true; tich(); if (from) await nay(k.v, [T.now, from.say]); await m.say(from && from.t ? (p.t ? T.chg : T.cut) : T.add); await goi(); },
        explain: async r => { if (!p.t || !r.t) await m.say(p.t ? T.want : T.none); else await why(r.t, p, b); await m.say(T.hear); await goi(); }, brief: () => m.say(NEED(p.t)),
        after: async () => { bs.forEach(x => x.r && x.r.remove()); if (from) { G.sfx('star'); k.than(p); k.dat(p.t); k.mang(p); k.v.scale.setScalar(.1); await m.tween(500, u => k.v.scale.setScalar(.1 + .9 * u)); muc.remove(); ten.remove(); } await nay(k.d, p.say); await m.say(NEED(p.t)); await tha(k, b); },
      });
    };

    // các diều đậu trên cỏ, vật ngồi cạnh (hoặc trên nóc)
    const dau = (p, t, s, tren) => q => q.at(0, .1, -.9, 0, e => { than(p)(e); if (t) e.at(R, R, 0, 0, r => ruy(r, t)); if (p.post) chu(e, R + 3.8, R + .05, .1, p.post, 1.5, 1.2, K); if (tren) e.at(0, 2 * R, 0, 0, vat(p), .95); else e.at(-2.9, 0, .5, 0, vat(p), .85); }, s);
    const lui = s => { const z = s.z + 3.1; return bot() ? (C.tp(s.x, z), null) : m.walk(s.x, z); };          // bé lùi ra để không che chữ trên diều
    const tram = p => { const s = W.pads.find(x => x.o.p === p && x.o.la === 'dieu'); return s; };

    // TÌM MỌI DIỀU CÓ ĐUÔI NÀY: đầu đội ruy băng mẫu, chạy tới diều nào đúng thì diều ấy bay lên
    const tim = async (t, b) => {
      const good = take(of(t).filter(p => !p.x), 3), badd = take(CLEAR.filter(p => FAR[t].includes(p.t)), 3), S6 = G.shuffle([-7.2, 0, 7.2].flatMap(x => [[x, -3.9], [x, 1.9]])).map(([x, z]) => ({ x: b.x + x, z: b.z + 8 + z })), vt = new Map();
      m.carry({ build: q => q.at(-1.3, .9, 0, 0, e => ruy(e, t, true)) });
      await m.collect({
        key: 'tim-' + t, label: `Tìm từ có đuôi ${t}`, at: b.id, spots: S6, shot: { x: b.x, z: b.z + 7.6, y: 1.6, yaw: 0, dist: 24, pitch: .72 }, items: [...good, ...badd].map(p => ({ p, la: 'dieu', ok: p.t === t, y: 1.7, build: dau(p, p.t, .68) })),
        ask: async () => { [...good, ...badd].forEach(p => { const s = tram(p); if (s) vt.set(p, s); }); await nay(P.held || k0, FIND(t)); }, explain: async o => { const s = vt.get(o.p); await lui(s); await nay(s.pad.g, o.p.say); await m.say(NEED(o.p.t)); },
        found: async o => { const s = vt.get(o.p), k = dieu(o.p, o.p.t, s.x, .1, s.z - .6, { s: .68 }); k.at = b; k.mang(o.p, .85); k.g.position.y += 1.6; k.r.y0 = k.g.position.y; await m.say(o.p.say); G.sfx('pop'); await len(k, 900); },
      });
      m.carry(null);
    };
    const k0 = { scale: { x: 1, setScalar() {} } };

    // CHIA DIỀU THEO ĐUÔI NGHE ĐƯỢC: đội diều chưa có đuôi tới đúng cột ruy băng
    const xep = (ts, b) => m.sort({
      key: 'xep-' + ts.join('-'), label: `Xếp từ theo đuôi ${ts.join(', ')}`, at: b.id, bins: ts.map(id => ({ id, y: 2, build: q => { for (const s of [-1, 1]) q.cyl(s * 1.35, 0, -1, .09, 3.6, '#a8703c', { seg: 6 }); q.at(-1.3, 2.65, -.85, 0, e => ruy(e, id)); } })),
      items: ts.flatMap((t, i) => take(of(t), i < 2 ? 2 : 1)).map(p => ({ p, bin: p.t, build: q => q.at(0, 0, 0, 0, than(p, { hinh: 1 }), .56) })),
      ask: () => m.say(T.sort), show: it => (P.held ? nay(P.held, it.p.say) : m.say(it.p.say)),
      explain: async (it, o) => { await why(o.id, it.p, b); await m.say(T.hear); await m.say(it.p.say); }, brief: it => NEED(it.p.t),
      placed: async it => { const k = dieu(it.p, it.p.t, P.x, 3, P.z - .5, { s: .75 }); k.at = b; k.mang(it.p, .9); m.carry(null); await m.say(it.p.say); await len(k, 900); },
    });

    // TỰ ĐỌC TỪ trên diều đang bay rồi đi tới đúng vật; diều sà xuống nhấc vật lên
    const doc = async (p, others, b) => {
      const k = dieu(p, p.t, b.x - 1.2, 4.3, b.z + 1.2); k.lac = .06; k.at = b;
      await m.choose({
        key: 'doc-' + asc(p.w), label: `Đọc từ “${p.say}”, chọn vật`, at: b.id, gap: 6.4, shot: { z: b.z + 7, y: 3.7, dist: 20, pitch: .4 }, options: [p, ...others].map(q => ({ q, ok: q === p, y: 2, build: e => e.at(0, .2, -.7, 0, vat(q), 1.1) })),
        ask: () => m.say(T.read), explain: async o => { await m.say([T.pick, o.q.say, T.how]); await m.say(NEED(p.t)); }, brief: async () => { await m.say(T.is); await nay(k.d, p.say); },
        after: async () => { const s = W.pads.find(x => x.o.q === p); await k.move(s ? s.x : b.x, 2.95, (s ? s.z : b.z + 4.5) - .7, 700); if (s) s.pad.g.visible = false; k.mang(p, 1.1); G.sfx('pop'); await nay(k.d, p.say); await len(k); },
      });
    };

    // BA DIỀU, một diều gắn sai đuôi: đi tới bắt lỗi, đuôi sai rụng xuống, đuôi đúng buộc vào
    const sai = async b => {
      const ps = take(CLEAR.filter(p => p.w !== 'đạp' && p.w !== 'búp'), 3), vt = new Map();
      await m.collect({
        key: 'sai-' + asc(ps[0].w), label: `Tìm từ viết sai đuôi: “${ps[0].b + SWAP[ps[0].t]}” (đúng: ${ps[0].w})`, at: b.id, spots: [-7.6, -.6, 6.4].map(x => ({ x: b.x + x, z: b.z + 6.4 })), shot: { x: b.x + .3, z: b.z + 6.6, y: 2.9, yaw: 0, dist: 21.5, pitch: .42 },
        items: ps.map((p, i) => ({ p, la: 'dieu', ok: i === 0, y: 2.4, build: dau(p, i ? p.t : SWAP[p.t], .85, true) })),
        ask: async () => { ps.forEach(p => { const s = tram(p); if (s) vt.set(p, s); }); for (const p of ps.slice().sort((x, y) => vt.get(x).x - vt.get(y).x)) if (!vt.get(p).off) await nay(vt.get(p).pad.g, p.say); await m.say(T.bad); },
        explain: async o => { await lui(vt.get(o.p)); await nay(vt.get(o.p).pad.g, o.p.say); await m.say([NEED(o.p.t), T.good]); },
        found: async o => {
          const s = vt.get(o.p), k = dieu(o.p, undefined, s.x, .1, s.z - .77, { s: .85 }), v = m.prop(q => q.at(0, 2 * R, 0, 0, vat(o.p), .95), s.x, .1, s.z - .77, { s: .85, shadow: false }), rac = m.prop(q => ruy(q, SWAP[o.p.t]), s.x + R * .85, .1 + R * .85, s.z - .77, { s: .85, shadow: false });
          const roi = rac.move(s.x + 3.4, -.4, s.z + 1, 900); roi.catch(() => {}); await Promise.all([lui(s), m.say(T.fix), roi]); await m.nap(300); rac.remove(); k.dat(o.p.t); G.sfx('pop'); await m.say([o.p.say, NEED(o.p.t)]); v.remove(); k.g.position.y += 2.4; k.r.y0 = k.g.position.y; k.mang(o.p); k.at = b; await len(k);
        },
      });
      ps.slice(1).forEach(p => used.add(p.w));
    };

    // LUẬT: sau i, ê chỉ có nh, ch; sau o, ô chỉ có ng, c. Nhặt hai ruy băng buộc được vào diều chỉ có một chữ
    const luat = async (v, b) => {
      const kk = LAW[v], bp = { b: v, w: v }, k = dieu(bp, undefined, b.x - 1.3, 2.75, b.z + 4, { col: COL[0] }), tap = () => m.say(/[iê]/.test(v) ? T.hard : T.soft); let con = 2; k.at = b;
      await m.collect({
        key: 'luat-' + asc(v), label: `Đuôi nào đi được sau ${v}`, at: b.id, spots: [-7.7, -2.9, 1.9, 6.7].map(x => ({ x: b.x + x, z: b.z + 9.3 })), shot: { x: b.x + .3, z: b.z + 7.6, y: 2.6, yaw: 0, dist: 23, pitch: .52 },
        items: ['ng', 'nh', 'ch', 'c'].map(t => ({ t, ok: !!kk[t], pad: true, y: 1.6, build: q => q.at(-1.3, 1.3, -.75, 0, e => ruy(e, t)) })), ask: () => nay(k.d, LAWQ(v)), explain: tap,
        found: async o => { const p = KHO[kk[o.t]]; con--; k.dat(o.t); G.sfx('pop'); await m.nap(500); k.than(p); k.dat(p.t); k.mang(p); k.v.scale.setScalar(.1); await m.tween(450, u => k.v.scale.setScalar(.1 + .9 * u)); await nay(k.d, p.say); const bay = dieu(p, p.t, k.g.position.x, 2.75, k.g.position.z); bay.mang(p); bay.at = b; k.mang(null); k.than(bp, { col: COL[0] }); k.dat(undefined); if (!con) k.remove(); await len(bay, 900); },
        after: tap,
      });
    };

    // ---------- chọn từ như trò cũ
    const ganT = (t, F, b, k) => { const [p] = k ? [k.p] : take(of(t)); return gan(p, [t, ...(lv === 1 ? some(F[t], 1) : F[t])], b, null, k); };
    const moi = l => { const a = l.filter(x => !x.some(w => used.has(w))); return one(a.length ? a : l); };                     // ưu tiên từ chưa gặp trong lượt này
    const docT = b => { const [p] = take(CLEAR); let o; do o = some(CLEAR.filter(q => q.t !== p.t && q.on !== p.on), 2); while ([p, ...o].filter(q => WATER.includes(q.w)).length > 1); return doc(p, o, b); };
    const cap = pr => (Math.random() < .5 ? pr : [...pr].reverse()).map(w => KHO[w]);
    const doi = ([f, p], b, k) => { const base = p.t || f.t, ts = [base, ...NEAR[base]]; return gan(p, [...(f.t && !ts.includes(f.t) ? [base, f.t, NEAR[base].find(t => t !== f.t)] : ts), ...(f.t ? [''] : [])], b, f, k); };

    const g3 = some(TAILS, 3), t2 = some(TAILS, 2);                                    // như trò cũ: ba câu gắn, hai câu tìm không trùng đuôi

    // ---------- mở chuyện: gió giật mất đuôi của ba con diều
    hold(); m.shot({ x: L.x, z: L.z + 6, y: 3.4, yaw: 0, dist: 19, pitch: .3 });
    const mau = some(CLEAR.filter(p => !p.x), 3).map((p, i) => dieu({ ...p, pre: '', post: '' }, p.t, L.x - 7.6 + i * 7, 1.6 + (i % 2), L.z + 3, { s: .85 })), noi = m.say(M.viec); noi.catch(() => {});
    await m.nap(500); G.sfx('pop'); const rung = mau.map(k => { const r = m.prop(q => ruy(q, k.t), k.g.position.x + R * .85, k.g.position.y + R * .85, k.g.position.z, { s: .85, shadow: false }); k.dat(undefined); return r.move(k.g.position.x + 16, 9, L.z - 2, 1300, 1).then(() => r.remove()); }); await Promise.all([noi, ...rung]); await m.say(M.nhac);
    await Promise.all(mau.map(k => k.move(k.g.position.x, 16, L.z - 8, 700))); mau.forEach(k => k.remove()); free();

    if (lv === 1) { await ganT(g3[0], FAR, L); await tim(t2[0], L); }
    else if (lv === 2) { await ganT(g3[0], NEAR, L); await xep(some(TAILS, 3), L); await docT(L); }
    else { const c1 = cap(moi(PAIR.slice(6))); c1.forEach(p => used.add(p.w)); await doi(c1, L); await sai(L); const tr = G.shuffle(moi(TRIO).map(w => KHO[w])), p = tr.find(q => q.t); tr.forEach(q => used.add(q.w)); await doc(p, tr.filter(q => q !== p), L); }

    // ---------- bất ngờ: một con diều đứt dây, bay sang Nhà Khủng Long và đậu lên đầu bạn cổ dài
    const cd = lv === 3 ? cap(moi(PAIR.slice(0, 6))) : null, tl = g3[1], kp = cd ? cd[0] : take(of(tl))[0], k = dieu(kp, cd ? kp.t : undefined, L.x + 1, 2.6, L.z + 5); k.lac = .1;
    hold(); if (bot()) C.tp(L.x - 3, L.z + 10.5); else await m.walk(L.x - 3, L.z + 10.5); P.yaw = 2.6; m.shot({ x: L.x + 1, z: L.z + 7, y: 3.6, yaw: 0, dist: 17, pitch: .3 }); let quay = 0; const cat = day(v => v.set(L.x + 1, .3, L.z + 8), v => v.set(k.g.position.x, k.g.position.y + .4, k.g.position.z)); await m.nap(500);
    G.sfx('pop'); cat(); tick((n, dt) => { if (quay) { k.g.rotation.z += dt * 2.6 * quay; k.g.rotation.y = C.view.yaw; } }); quay = 1; const ke = m.say(M.dut); ke.catch(() => {}); await k.move(L.x + 5, 5.5, L.z + 13, 1300, 2); await ke; free();
    await m.ride('buggy', { say: M.duoi, at: { x: L.x + 2, z: L.z + 11 } });
    for (const [x, z, tx, tz] of [[L.x + 6, L.z + 23.5, L.x + 12, L.z + 22], [C.road(4), C.road(2), C.road(4) + 5, C.road(2) - 2]]) { const mv = k.move(tx, 5, tz, 1500, 1.5); mv.catch(() => {}); quay = -quay; await m.go({ x, z }, { icon: '🪁', r: 5.5 }); await mv; G.sfx('pop'); }
    const co = D.parts && D.parts[0] && D.parts[0].g, dinh = new THREE.Vector3(6.1, 15.2, -4.6), goc = co ? co.position.clone() : null; if (goc) m.clean(() => co.position.copy(goc));
    const mv = k.move(D.x + 3, 13, D.z + 2, 1600, 2); mv.catch(() => {}); await m.go({ x: D.x - 4, z: D.z + 20.5 }, { icon: '🪁', r: 5.5 }); await mv; m.unride(); await m.go({ x: D.x - 2, z: D.z + 11 }, { icon: '🪁' });
    hold(); quay = 0; k.g.rotation.set(0, 0, 0); await k.move(D.x + dinh.x, dinh.y, D.z + dinh.z, 500); const bam = co && tick(() => { co.updateMatrixWorld(); k.g.position.set(-1.5, 9.75, 1.95).applyMatrix4(co.matrixWorld); });
    m.shot({ x: D.x + 4, z: D.z - 2, y: 14, yaw: 0, dist: 18.5, pitch: .04 }); await m.say(M.dau); await m.say(M.ngua, 'klong');
    let lay = 0; const hat = goc && tick(n => { co.position.y = goc.y + Math.sin(n * 30) * .12 * lay; co.position.z = goc.z + lay * .5; }); await m.tween(500, u => { lay = u; }); G.sfx('pop'); const xi = m.say(M.xi, 'klong'); xi.catch(() => {}); if (bam) bam(); lay = 0; if (hat) { hat(); co.position.copy(goc); }
    k.r.x = k.g.position.x; k.r.z = k.g.position.z; k.r.y0 = k.g.position.y; m.shot({ x: D.x, z: D.z + 7, y: 5, yaw: 0, dist: 22, pitch: .3 }); const lan = m.tween(1500, u => { k.g.rotation.z = -u * 4 * PI; }); await k.move(D.x - 1.3, 2.75, D.z + 4.6, 1500, 2); await lan; k.g.rotation.z = 0; k.lac = .035; await xi; if (!cd) await m.say(M.roi); free();

    if (lv === 1) { await ganT(tl, FAR, D, k); await tim(t2[1], D); await ganT(g3[2], FAR, D); }
    else if (lv === 2) { await ganT(tl, NEAR, D, k); await docT(D); await ganT(g3[2], NEAR, D); }
    else { cd.forEach(p => used.add(p.w)); await doi(cd, D, k); const lu = moi(Object.values(LAW).map(Object.values)); lu.forEach(w => used.add(w)); await luat(Object.keys(LAW).find(v => Object.values(LAW[v]).includes(lu[0])), D); await sai(D); }

    // ---------- kết: cả đàn diều bay tới, cùng kéo chiếc giỏ chở hai bé lên chào bạn cổ dài
    const X = D.x - 1.5, Z = D.z + 5, pal = C.pal; hold(); m.shot({ x: D.x, z: D.z + 5, y: 7, yaw: 0, dist: 24, pitch: .16 });
    const gio = m.prop(q => { q.cyl(0, 0, 0, 1.45, .2, '#a8703c', { seg: 16 }); q.cyl(0, .1, 0, 1.45, 1, '#e0a05a', { seg: 16, r2: 1.7, open: true }); for (const y of [.35, .7, 1.08]) q.ring(0, y, 0, 1.5 + y * .18, .09, y > 1 ? '#ff5c8a' : '#b9793c', { rx: PI / 2, seg: 18 }); }, X, 0, Z, { sr: 1.6 });
    const n = dan.length, vong = dan.map((q, i) => { const a = (i + .5) / n * PI, r = i % 2 ? 8.6 : 5.6; return [Math.cos(a) * r * 1.25 - .6, 5.2 + Math.sin(a) * r * .72, -2.5 - (i % 2) * 1.5]; });
    dan.forEach(q => { q.lac = .07; q.g.scale.setScalar(.55); }); await Promise.all([m.say(M.toi), ...dan.map((q, i) => q.move(X + vong[i][0], vong[i][1], Z + vong[i][2], 1300 + i * 90, 2))]); dan.forEach((q, i) => day(v => v.set(gio.g.position.x + Math.sign(vong[i][0]) * .9, gio.g.position.y + 1.1, gio.g.position.z), v => v.set(q.g.position.x, q.g.position.y, q.g.position.z))); free();
    await m.go({ x: X, z: Z + 2.6 }, { say: M.gio, icon: '🧺', r: 1.8 }); hold(); G.sfx('star');
    let cao = 0, dx = 0; const ngoi = tick(() => { P.x = X + dx; P.z = Z; P.v = 0; P.yaw = dx > 1 ? 2.2 : 0; const h = C.hero.a.root, g = pal.a && pal.a.root; h.position.set(P.x - .5, .3 + cao, Z + .1); h.rotation.set(0, P.yaw, 0); if (g) { pal.x = P.x + .6; pal.z = Z; pal.v = 0; g.position.set(P.x + .6, .3 + cao, Z + .1); g.rotation.set(0, P.yaw, 0); } gio.g.position.set(X + dx, .14 + cao, Z); dan.forEach((q, i) => q.g.position.set(X + dx + vong[i][0], vong[i][1] + .14 + cao, Z + vong[i][2])); });
    P.anim = 'cheer'; pal.anim = 'cheer'; G.sfx('win'); const den = u => { cao = 10.5 * u; dx = 2.2 * u; }; m.shot({ x: X + 2.5, z: Z - 1, y: 13, yaw: 0, dist: 24, pitch: .08 }); await m.tween(3000, den); await m.say(M.khoe, 'klong');
    m.shot({ x: D.x, z: D.z + 5, y: 6, yaw: 0, dist: 24, pitch: .14 }); await m.tween(2200, u => den(1 - u)); ngoi(); P.anim = 'idle'; pal.anim = null; if (bot()) C.tp(X - .5, Z + 3.4); else await m.walk(X - .5, Z + 3.4); P.yaw = 0;
  }

  C.mission({
    id: 'c_vancuoi', kid: 'bum', thay: 'q_vancuoi', area: 'tv', skill: 'tv.vancuoi', title: 'Thợ Diều và cái đuôi biết nói', icon: '🪁', giver: 'nlibrary', levels: 3, total: [5, 6, 6],
    story: (h, s, l) => [`${h} ơi, gió to làm rơi hết đuôi diều rồi!`, GOAL[(l || 1) - 1]], end: T.end, steps,
    lines: () => [...Object.values(T), ...Object.values(M), ...TAILS.flatMap(t => [LIKE(t), NEED(t), FIND(t)]), ...Object.keys(LAW).map(LAWQ), ...ALL.map(p => p.say)],
  });
})();


// Nhiệm vụ "Người dắt ếch" (thay trò Suối Vần): đài phun nước tràn thành suối, bé dắt đàn ếch nhảy qua những hòn đá mang vần về bể nước.
// Vần ai ay ây, ao au âu, oi ôi ơi, ua ưa. Một chú ếch nhảy lạc tới công viên, ngồi trên mũ cô Vịt vì tưởng đó là lá sen; bé lái xe đi đón.
(function () {
  const C = G.CITY, W = C.W, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', PINK = '#d92f6b', CREAM = '#fffaf0', SKIN = '#ffdcb8', GOLD = '#ffcf45', BROWN = '#8a5a34';
  G.learn.SKILLS['tv.vandai'] = G.learn.SKILLS['tv.vandai'] || 'Vần ai ay ây, ao au âu, oi ôi ơi, ua ưa';

  // ---------- kho từ: [âm đầu, vần, dấu]; ở cả mười một vần này dấu luôn nằm trên chữ đầu của vần
  const H = '\u0300', S = '\u0301', R = '\u0309', NG = '\u0323', TI = '\u0303';
  const RAW = [
    ['t', 'ai'], ['n', 'ai'], ['h', 'ai'], ['ch', 'ai'], ['t', 'ay'], ['b', 'ay'], ['v', 'ay', S], ['gi', 'ay', H], ['ch', 'ay', NG], ['c', 'ây'], ['m', 'ây'], ['d', 'ây'],
    ['s', 'ao'], ['d', 'ao'], ['c', 'ao', S], ['đ', 'ao', H], ['c', 'au'], ['r', 'au'], ['t', 'au', H], ['s', 'au', S], ['tr', 'âu'], ['g', 'âu', S], ['c', 'âu'], ['r', 'âu'], ['s', 'âu'], ['d', 'âu'], ['c', 'âu', H],
    ['v', 'oi'], ['s', 'oi', S], ['t', 'oi', R], ['c', 'oi', H], ['g', 'oi', S], ['ch', 'ôi', R], ['m', 'ôi'], ['n', 'ôi', H], ['g', 'ôi', S], ['b', 'ơi'], ['d', 'ơi'], ['r', 'ơi'],
    ['c', 'ua'], ['r', 'ua', H], ['v', 'ua'], ['m', 'ua'], ['b', 'ua', S], ['d', 'ưa'], ['m', 'ưa'], ['ng', 'ưa', NG], ['s', 'ưa', TI], ['c', 'ưa'],
  ];
  const tone = (r, t) => (r[0] + (t || '')).normalize('NFC') + r[1], spell = (on, r, t) => on + tone(r, t);
  const ALL = RAW.map(([on, r, t = '']) => ({ on, r, t, w: spell(on, r, t) })), D = Object.fromEntries(ALL.map(p => [p.w, p]));
  const FAM = [['ai', 'ay', 'ây'], ['ao', 'au', 'âu'], ['oi', 'ôi', 'ơi'], ['ua', 'ưa']], RIMES = FAM.flat(), fam = r => FAM.find(f => f.includes(r)), of = r => ALL.filter(p => p.r === r);
  const PAIRS = [['tai', 'tay'], ['cau', 'câu'], ['mua', 'mưa'], ['cua', 'cưa'], ['sao', 'sâu'], ['rau', 'râu'], ['dao', 'dâu'], ['gối', 'gói']];
  const TRIO = [['tai', 'tay', 'tàu'], ['cau', 'câu', 'cây'], ['mua', 'mưa', 'mây'], ['cua', 'cưa', 'cau'], ['sao', 'sâu', 'sữa'], ['rau', 'râu', 'rùa'], ['dao', 'dâu', 'dưa'], ['gói', 'gối', 'gấu']];
  const CHAIN = [['cau', 'câu', 'trâu'], ['sao', 'sâu', 'câu'], ['cau', 'rau', 'râu'], ['mua', 'cua', 'cưa'], ['cua', 'mua', 'mưa'], ['mua', 'mưa', 'dưa'], ['tai', 'tay', 'bay'], ['bay', 'tay', 'tai'], ['sao', 'dao', 'dâu'], ['nai', 'tai', 'tay'], ['dưa', 'cưa', 'cua'], ['dao', 'dâu', 'râu']];
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const asc = s => s.normalize('NFD').replace(/đ/g, 'dd').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16));

  // ---------- câu nói: FEAT, has, hunt, P là lời nguyên văn của trò cũ
  const FEAT = {
    ai: 'Vần ai đọc dài, cuối vần là i ngắn.', ay: 'Vần ay đọc nhanh, cuối vần là y dài.', 'ây': 'Vần ây có chữ ớ đội mũ.',
    ao: 'Vần ao đọc dài, cuối vần là chữ o.', au: 'Vần au đọc nhanh, cuối vần là chữ u.', 'âu': 'Vần âu có chữ ớ đội mũ.',
    oi: 'Vần oi có chữ o, không có mũ.', 'ôi': 'Vần ôi có chữ ô đội mũ.', 'ơi': 'Vần ơi có chữ ơ mang râu.',
    ua: 'Vần ua có chữ u, không có râu.', 'ưa': 'Vần ưa có chữ ư mang râu.',
  };
  const has = r => `Từ này có vần ${r}.`, hunt = r => `Con tìm hết hình có vần ${r} nhé.`;
  const P = {
    hop: 'Ếch nhảy lên đá có vần của từ này.', stone: 'Hòn đá này mang vần khác.', again: 'Con nghe lại từ này nhé.', swap: 'Con đổi vần để thành từ này nhé.',
    chain: 'Mỗi lần con chỉ đổi một hòn đá.', to: 'Đầu tiên, con đổi thành từ này.', then: 'Rồi con đổi thành từ này.', on: 'Mình cần đổi hòn đá đầu.',
    names: 'Con nghe tên các hình nhé.', read: 'Con đọc từ đang sáng, rồi chọn hình.', sound: 'Con nhìn kĩ phần chữ màu hồng.', chose: 'Con chọn hình này.',
    bad: 'Có một từ viết sai vần. Con tìm nhé.', good: 'Từ này viết đúng rồi.', fixed: 'Ếch sửa lại đúng rồi!', end: 'Ếch qua suối rồi! Con nghe vần giỏi quá!',
  };
  const T = {
    tran: 'Đài phun nước tràn rồi! Nước chảy thành suối kìa!', dan: 'Con tới đón đàn ếch, rồi dắt các bạn ra suối nhé.', vot: 'Ôi! Một chú ếch nhảy vọt đi mất rồi!', xe: 'Con lên xe đuổi theo chú ếch nhé.',
    vit: 'Cạp cạp! Ai ngồi trên mũ của cô thế?', sen: 'Ộp ộp! Lá sen này biết kêu cạp cạp!', giup: 'Con giúp ếch qua đá, rồi ếch về với con.', ve: 'Con lên xe, chở ếch về quảng trường nhé.',
    tu: 'Con nghe tên hình, rồi đội ếch tới đúng từ nhé.', doc: 'Từ ở hòn đá này đọc là:', ca: 'Ộp ộp! Tụi mình về tới nhà rồi! Cám ơn con!',
  };
  const story = h => `${h} ơi, ếch con muốn nhảy qua suối về nhà!`;

  // ---------- chữ trên vật
  const wide = {}, tw = s => wide[s] || (C.atlas.init(), C.atlas.c.font = '700 100px "Baloo 2","Nunito",Arial,sans-serif', wide[s] = C.atlas.c.measureText(s).width / 100 + .03 * s.length);
  const txt = (q, x, y, z, s, h, c = INK) => q.sign(x, y, z, s, { w: tw(s) * .8 * h, h, bg: 'none', fg: c, board: false });
  // phông chữ dính dấu sắc, huyền, hỏi vào mũ (cầu nhìn như câu), nên dấu trên â, ô được vẽ riêng, tách hẳn khỏi mũ
  const DAU = Object.fromEntries([[S, 'M32 76L68 26'], [H, 'M68 76L32 26'], [R, 'M33 28Q52 4 66 24Q72 42 51 52V76']].map(([k, d]) => [k, `<svg viewBox="0 0 100 100"><path d="${d}" fill="none" stroke="${PINK}" stroke-width="${k === R ? 19 : 25}" stroke-linecap="round" stroke-linejoin="round"/></svg>`]));
  // biển gỗ có chữ: âm đầu màu mực, vần màu hồng. r: vần khác với vần đúng (biển viết sai) hoặc '?'
  const board = (q, y, z, p, h, r = p.r) => {
    const a = p.on, mu = r !== '?' && /[âô]/.test(r[0]) && DAU[p.t], b = r === '?' ? '?' : mu ? r : tone(r, p.t), H1 = h * 1.16, w1 = tw(a) * .8 * h, w2 = tw(b) * .8 * h, w = w1 + w2 - .1 * h; q.soft(0, y - .14, z - .12, w + .8, H1 + .28, .3, '#7a5236', { b: .12 }); q.soft(0, y, z, w + .5, H1, .22, CREAM, { b: .08, flat: 1 });
    txt(q, -w / 2 + w1 / 2, y + h * .02, z + .13, a, h); txt(q, w / 2 - w2 / 2, y + h * .02, z + .13, b, h, PINK); if (mu) q.sign(w / 2 - w2 + h * .03 + tw(r[0]) * .39 * h, y + h * .78, z + .14, mu, { w: .33 * h, h: .33 * h });
  };
  const foot = (q, r = 1.45) => { q.cyl(0, -.12, 0, r + .32, .15, '#e9fbff', { seg: 20, flat: 1 }); q.cyl(0, -.1, 0, r, .32, '#8f99ad', { r2: r * .93, seg: 13 }); q.cyl(0, .2, 0, r * .9, .06, '#c9d1de', { seg: 13, flat: 1 }); };
  const slate = (q, s, c, bg = CREAM) => { const w = Math.max(2.3, tw(s) * 1.36 + .7); q.soft(0, .1, -1.08, w + .4, 2.2, .5, '#8f99ad', { b: .22 }); q.soft(0, .28, -.86, w, 1.84, .16, bg, { b: .07, flat: 1 }); txt(q, 0, .36, -.76, s, 1.7, c); };
  const stone = r => q => { foot(q); slate(q, r, PINK); };                                                  // hòn đá mang vần
  const first = o => q => { foot(q); slate(q, o, INK, '#ffe9b0'); };                                         // hòn đá mang âm đầu
  const wordStone = (p, r) => q => { foot(q); board(q, .4, -.95, p, 1.7, r); };                              // hòn đá mang cả từ
  const leafPad = q => { q.cyl(0, 0, 0, 1.45, .12, '#3f9e52', { seg: 20 }); q.cyl(0, .06, 0, 1.3, .1, '#5cc46a', { seg: 20, flat: 1 }); for (let i = 0; i < 5; i++) q.box(sin(i * 1.257) * .6, .15, cos(i * 1.257) * .6, .06, .03, 1.1, '#3f9e52', { ry: i * 1.257 }); };

  // ---------- hình 3D của mọi từ trong kho, cao khoảng 2
  // chép một nhân vật của phố (thú, người) vào cọ q
  const beast = (q, look, s = .95, pose) => {
    const v = C.villager(look), V = new q.T.Vector3(), N = new q.T.Matrix3(); if (pose) pose(v); v.g.scale.multiplyScalar(s); v.g.updateMatrixWorld(true);
    v.g.traverse(o => { const g = o.geometry, a = g && g.attributes; if (!a || !a.color) return; const M = q.M.clone().multiply(o.matrixWorld), n = N.getNormalMatrix(M), b = q.P.length / 3; for (let i = 0; i < a.position.count; i++) { V.fromBufferAttribute(a.position, i).applyMatrix4(M); q.P.push(V.x, V.y, V.z); V.fromBufferAttribute(a.normal, i).applyMatrix3(n).normalize(); q.N.push(V.x, V.y, V.z); q.K.push(a.color.getX(i), a.color.getY(i), a.color.getZ(i)); } for (let i = 0; i < g.index.count; i++) q.I.push(b + g.index.getX(i)); g.dispose(); });
  };
  const thu = (kind, c, o = {}) => q => beast(q, { kind, color: c, top: c, bottom: c, sleeve: c, shoes: o.shoes || INK, extraHead: o.head, extraBody: o.body }, .82);
  const extrude = (q, pts, d, c, x = 0, y = 0, z = 0, s = 1, o = {}) => { const T3 = q.T, sh = new T3.Shape(pts.map(a => new T3.Vector2(...a))); q.raw(new T3.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1 }), x, y, z, s, s, s, c, o); };
  const cloud = (q, y, c) => { for (const [x, d, r] of [[-.95, 0, .55], [-.3, .3, .72], [.45, .22, .66], [1.05, -.05, .5], [0, -.12, .62]]) q.ball(x, y + d, 0, r, c, { seg: 11, sz: .8 }); };
  const so = (n, c) => q => { q.cyl(0, 1.15, -.14, 1.15, .3, INK, { rx: PI / 2, seg: 26 }); q.cyl(0, 1.15, -.08, 1.02, .3, '#ffffff', { rx: PI / 2, seg: 26, flat: 1 }); txt(q, 0, .1, .26, n, 2.1, c); };
  const leaf = (q, x, y, z, r, c, o = {}) => q.ball(x, y, z, r, c, { seg: 9, sy: .22, sz: .55, ...o });
  const ART = {
    tai: q => { q.ball(.1, 1.25, 0, .95, SKIN, { seg: 18, sy: 1.12, sz: .34 }); q.ball(-.12, .5, 0, .48, SKIN, { seg: 12, sz: .5 }); q.ball(.12, 1.3, .14, .72, '#f3ab8a', { seg: 16, sy: 1.1, sz: .3 }); q.ball(-.02, 1.18, .26, .42, '#e58f70', { seg: 12, sy: 1.25, sz: .3 }); q.ring(.1, 1.3, .16, .78, .13, SKIN, { seg: 20 }); q.ball(-.42, 1, .3, .2, SKIN, { seg: 8, sy: 1.5 }); },
    nai: thu('cow', '#c98a52', { head: p => { for (const s of [-1, 1]) { p.cyl(s * .2, .98, 0, .07, .95, '#7a4e2a', { seg: 6, rz: -s * .5 }); p.cyl(s * .42, 1.36, 0, .055, .5, '#7a4e2a', { seg: 5, rz: s * .35 }); p.cyl(s * .55, 1.55, 0, .055, .45, '#7a4e2a', { seg: 5, rz: -s * 1.1 }); } }, body: p => { for (const [x, y, z] of [[-.3, 1.15, .35], [.28, .9, .42], [.05, 1.3, .38], [-.15, .75, .48]]) p.ball(x, y, z, .08, '#fff3df', { seg: 6 }); } }),
    hai: so('2', '#2f6fe0'), 'sáu': so('6', '#e0483a'),
    chai: q => { q.cyl(0, 0, 0, .52, 1.25, '#4fb56e', { seg: 16 }); q.cyl(0, 1.25, 0, .52, .45, '#4fb56e', { r2: .2, seg: 16 }); q.cyl(0, 1.68, 0, .2, .5, '#4fb56e', { seg: 12 }); q.cyl(0, 2.12, 0, .25, .2, '#ff5d5d', { seg: 12 }); q.cyl(0, .35, 0, .54, .6, CREAM, { seg: 16, flat: 1 }); q.ball(0, .65, .52, .17, '#ff9f43', { seg: 8, sz: .3 }); },
    tay: q => { q.soft(0, .35, 0, 1.05, 1, .4, SKIN, { b: .18 }); q.cyl(0, -.05, 0, .34, .55, '#3f9bf0', { seg: 12 }); [[-.4, .62, .08], [-.13, .82, .02], [.14, .78, -.03], [.4, .55, -.1]].forEach(([x, h, r]) => { q.cyl(x, 1.2, 0, .13, h, SKIN, { seg: 9, rz: r }); q.ball(x - sin(r) * h, 1.2 + h, 0, .13, SKIN, { seg: 8 }); }); q.cyl(.45, .65, 0, .15, .55, SKIN, { seg: 9, rz: -.85 }); q.ball(.86, 1.01, 0, .15, SKIN, { seg: 8 }); },
    bay: q => { cloud(q, .3, '#ffffff'); q.ball(0, 1.45, 0, .42, '#5fb8f3', { seg: 12, sy: .8, sz: 1.2 }); q.ball(.08, 1.72, .5, .3, '#5fb8f3', { seg: 11 }); q.cone(.1, 1.7, .74, .1, .32, '#ff9f43', { rx: PI / 2, seg: 7 }); for (const s of [-1, 1]) { q.ball(s * .82, 1.78, 0, .72, '#3f93dd', { seg: 10, sy: .16, sz: .5, rz: s * .5 }); q.ball(.08 + s * .15, 1.8, .74, .06, INK, { seg: 6 }); } q.ball(0, 1.45, -.65, .3, '#3f93dd', { seg: 8, sy: .25 }); },
    'váy': q => { q.cyl(0, .2, 0, 1.05, 1.1, '#ff7fb0', { r2: .4, seg: 18 }); q.cyl(0, .2, 0, 1.08, .16, '#ffd23f', { r2: 1.02, seg: 18 }); q.cyl(0, 1.3, 0, .42, .62, '#ff5d98', { r2: .5, seg: 14 }); q.cyl(0, 1.24, 0, .45, .14, '#ffd23f', { seg: 14 }); for (const s of [-1, 1]) q.ring(s * .3, 1.92, 0, .2, .06, '#ff5d98', { seg: 12 }); for (let i = 0; i < 7; i++) q.ball(sin(i * .9) * .78, .6, cos(i * .9) * .78, .1, '#ffffff', { seg: 6 }); },
    'giày': q => { for (const s of [-1, 1]) q.at(s * .55, 0, 0, .25, k => { k.soft(0, 0, .1, .75, .2, 1.8, '#ffffff', { b: .08 }); k.soft(0, .16, -.35, .68, .85, .85, '#ff5d5d', { b: .2 }); k.ball(0, .3, .5, .38, '#ff5d5d', { seg: 11, sz: 1.3 }); k.cyl(0, .85, -.35, .27, .18, INK, { seg: 10 }); for (let i = 0; i < 3; i++) k.box(0, .78 - i * .13, .12 + i * .17, .4, .06, .07, '#ffffff'); }); },
    'chạy': q => { q.at(0, .25, 0, 1, k => beast(k, { kind: 'kid', top: '#ff7a2f', bottom: '#2f6fe0', shoes: '#ffffff', hat: 'cap', hatColor: '#ffd23f' }, 1, v => { v.pose('walk', .19); v.J.legL.rotation.x = 1; v.J.legR.rotation.x = -1; v.J.armL.rotation.x = -1.2; v.J.armR.rotation.x = 1.2; v.J.body.rotation.x = .15; })); for (let i = 0; i < 3; i++) q.box(-1.35 + i * .08, .6 + i * .5, -.55, .8, .09, .09, '#ffffff', { flat: 1 }); },
    'cây': q => q.tree(0, 0, { s: .72 }), 'mây': q => { q.at(0, 0, 0, 0, k => cloud(k, 1.1, '#ffffff'), 1.25); },
    'dây': q => { for (let i = 0; i < 4; i++) q.ring(0, .16 + i * .24, 0, .85 - i * .03, .14, i % 2 ? '#d9a055' : '#c4873c', { rx: PI / 2, seg: 20 }); q.cyl(.7, .9, .1, .13, 1.2, '#d9a055', { seg: 8, rz: .25 }); q.ball(.4, 2.05, .1, .2, '#c4873c', { seg: 8 }); q.cyl(.4, 2.05, .1, .13, .45, '#d9a055', { seg: 8, rz: -.9, r2: .2 }); },
    sao: q => { extrude(q, Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5, r = i % 2 ? .6 : 1.2; return [sin(a) * r, cos(a) * r]; }), .3, '#ffcf2e', 0, 1.2, -.15); for (const s of [-1, 1]) q.ball(s * .25, 1.35, .26, .1, INK, { seg: 7 }); q.box(0, 1.02, .24, .26, .06, .06, '#a8434f'); },
    dao: q => { q.at(.35, .1, 0, 0, k => { k.soft(0, 0, 0, .34, .85, .26, '#b5562f', { b: .1 }); for (const y of [.22, .55]) k.ball(0, y, .14, .06, '#ffe0a0', { seg: 6 }); k.box(0, .82, 0, .42, .12, .3, '#7f8ea3'); }); extrude(q, [[0, 0], [.44, 0], [.44, 1.35], [.3, 1.3], [.06, .9], [0, .5]], .06, '#e6edf5', .13, .98, -.03); extrude(q, [[0, 0], [.1, 0], [.1, .9], [0, .5]], .08, '#ffffff', .1, .98, -.04); },
    'cáo': thu('fox', '#ff8a3d', { body: p => p.ball(0, 1, .28, .36, '#fff3df', { seg: 9, sz: .6 }) }),
    'đào': q => { q.ball(0, 1, 0, 1, '#ff9d8a', { seg: 18, sy: .95 }); q.ball(.4, 1.1, .35, .62, '#ff7a80', { seg: 14 }); q.cone(0, 0, 0, .3, .2, '#ff7a80', { rx: PI, seg: 8 }); q.cyl(0, 1.85, 0, .07, .4, BROWN, { seg: 6 }); for (const s of [-1, 1]) leaf(q, s * .45, 2.1, .1, .48, '#4fae45', { rz: s * .35 }); },
    cau: q => { q.cyl(0, 0, 0, .2, 2, '#b9b08c', { seg: 9, r2: .16 }); for (let i = 0; i < 5; i++) q.cyl(0, .25 + i * .34, 0, .215, .05, '#8f8765', { seg: 9 }); for (let i = 0; i < 7; i++) q.ball(cos(i * .9) * .75, 2.35, sin(i * .9) * .75, .85, '#4fae45', { seg: 8, sy: .14, sz: .32, ry: -i * .9, rz: -.3 }); [[-.42, 1.75], [.42, 1.75], [0, 1.62], [-.58, 1.4], [.58, 1.4], [-.2, 1.3], [.22, 1.3], [0, 1]].forEach(([x, y], i) => { q.ball(x, y, .32, .2, i % 3 ? '#7ccf3f' : '#ffab2e', { seg: 9, sy: 1.25 }); q.ball(x, y + .2, .32, .1, '#c9a36b', { seg: 6 }); }); },
    rau: q => { q.cyl(0, 0, 0, .35, .7, '#f0f7dc', { seg: 10, r2: .5 }); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .75 - i * .045; q.ball(cos(a) * r, .85 + i * .065, sin(a) * r, .48, ['#5cc54a', '#46ad3a', '#85dc62'][i % 3], { seg: 8, sy: 1.15, sz: .55, ry: -a + PI / 2, rx: .3 }); } q.cyl(0, .5, 0, .52, .14, '#ff5d5d', { seg: 12 }); },
    'tàu': q => q.at(0, 0, 0, .55, k => { k.box(0, .3, 0, .95, .2, 2.5, INK); k.cyl(0, .92, -.1, .46, 1.35, '#ff5d5d', { rx: PI / 2, seg: 16 }); k.soft(0, .5, -.7, 1.05, 1.35, .85, '#3f7fe0', { b: .1 }); k.box(0, 1.8, -.7, 1.25, .14, 1.05, GOLD); k.cyl(0, 1.3, .85, .17, .6, INK, { r2: .28, seg: 10 }); k.ball(0, .92, 1.28, .16, '#fff3a0', { seg: 8 }); for (const s of [-1, 1]) { k.box(s * .54, 1.12, -.7, .04, .42, .5, '#c9f0ff'); for (const z of [-.8, 0, .8]) k.cyl(s * .5 - .08, .3, z, .32, .16, GOLD, { rz: -PI / 2, seg: 12 }); } k.ball(.1, 2.15, .75, .24, '#ffffff', { seg: 8 }); k.ball(.25, 2.45, .5, .32, '#ffffff', { seg: 8 }); }),
    'trâu': thu('cow', '#6c6878', { head: p => { for (const s of [-1, 1]) { p.cyl(s * .42, .86, 0, .15, .6, '#e9dfc4', { seg: 8, rz: -s * 1.2, r2: .12 }); p.cone(s * .93, 1.03, 0, .13, .72, '#e9dfc4', { seg: 8, rz: s * .15 }); } } }),
    'gấu': thu('bear', '#a8744a'), voi: thu('elephant', '#a9b8cc'), 'sói': thu('fox', '#8b94a8', { head: p => { for (const s of [-1, 1]) { p.ball(s * .4, .36, .4, .2, '#e6eaf2', { seg: 7, sz: .6 }); p.box(s * .23, .8, .52, .26, .07, .06, INK, { rz: s * .35 }); } }, body: p => p.ball(0, 1, .28, .36, '#e6eaf2', { seg: 9, sz: .6 }) }),
    'câu': q => { q.cyl(-.95, 0, 0, .09, 2.5, '#b9773f', { rz: -.55, seg: 7, r2: .04 }); q.ring(-.72, .55, .1, .2, .07, '#ff5d5d', { seg: 12 }); q.cyl(.37, 1.25, 0, .022, .88, '#ffffff', { seg: 4 }); q.ball(.37, .85, 0, .5, '#ff9a3d', { seg: 13, sy: 1.1, sz: .5 }); q.cone(.37, -.02, 0, .4, .45, '#ff6f3d', { seg: 4 }); for (const s of [-1, 1]) q.ball(.37 + s * .16, 1.08, .22, .09, INK, { seg: 7 }); q.ball(.37, .9, .27, .1, '#ff6f7f', { seg: 7 }); },
    'râu': q => { q.ball(0, 1.4, 0, .85, SKIN, { seg: 18 }); for (const s of [-1, 1]) { q.ball(s * .3, 1.55, .74, .1, INK, { seg: 8 }); q.box(s * .3, 1.75, .74, .34, .1, .1, '#5a3a22', { rz: -s * .15 }); q.ball(s * .34, 1.1, .74, .34, '#5a3a22', { seg: 9, sy: .45, rz: s * .35 }); q.ball(s * .58, .85, .3, .45, '#6b4527', { seg: 10 }); } q.ball(0, .55, .38, .66, '#6b4527', { seg: 12, sy: 1.05 }); q.ball(0, .1, .42, .36, '#5a3a22', { seg: 9 }); q.ball(0, 1.33, .87, .17, '#f2b48c', { seg: 8 }); q.box(0, .97, .95, .3, .08, .05, '#ff7a80'); },
    'sâu': q => { for (let i = 0; i < 5; i++) { q.ball(.95 - i * .47, .42 + (i % 2) * .22, 0, .38, i % 2 ? '#8fd957' : '#6cc13f', { seg: 11 }); for (const s of [-1, 1]) q.ball(.95 - i * .47, .08 + (i % 2) * .16, s * .2, .1, '#ff9f43', { seg: 6 }); } q.ball(-1.1, 1.05, .12, .58, '#a5e86c', { seg: 14 }); for (const s of [-1, 1]) { q.ball(-1.1 + s * .2, 1.18, .62, .1, INK, { seg: 7 }); q.cyl(-1.1 + s * .2, 1.5, .1, .04, .4, '#4f9e30', { seg: 5, rz: -s * .3 }); q.ball(-1.1 + s * .33, 1.93, .1, .12, '#ff5d5d', { seg: 7 }); } q.box(-1.1, .87, .66, .24, .06, .05, '#a8434f'); },
    'dâu': q => { q.ball(0, 1.25, 0, .82, '#f0344b', { seg: 16, sy: .85 }); q.cone(0, 1.22, 0, .8, 1.25, '#f0344b', { rx: PI, seg: 18 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, y = .55 + (i % 5) * .22, r = .3 + (y - .1) * .5; q.ball(cos(a) * Math.min(.8, r), y, sin(a) * Math.min(.8, r), .05, '#ffe680', { seg: 5 }); } for (let i = 0; i < 6; i++) leaf(q, cos(i * 1.047) * .42, 1.95, sin(i * 1.047) * .42, .42, '#46ad3a', { ry: -i * 1.047, rz: -.25 }); q.cyl(0, 1.9, 0, .07, .4, '#46ad3a', { seg: 6 }); },
    'cầu': q => { q.box(0, 0, 0, 3, .12, 1.3, '#5fc9f3', { flat: 1 }); for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9, x = -cos(a) * 1.35, y = sin(a) * .85, rz = Math.atan2(.85 * cos(a), 1.35 * sin(a)), l = .3 + Math.hypot(.85 * cos(a), 1.35 * sin(a)) * .22; q.box(x, y, 0, l + .06, .18, .95, i % 2 ? '#e8604c' : '#f2806c', { rz }); for (const s of [-1, 1]) { q.cyl(x, y + .1, s * .42, .05, .5, '#ffffff', { seg: 5 }); q.box(x, y + .55, s * .42, l + .04, .1, .1, GOLD, { rz }); } } for (const s of [-1, 1]) q.box(s * 1.35, 0, 0, .3, .35, 1, '#a9b1bf'); },
    'tỏi': q => { q.ball(0, .75, 0, .62, '#fbf4ea', { seg: 14 }); for (let i = 0; i < 6; i++) q.ball(cos(i * 1.047) * .42, .7, sin(i * 1.047) * .42, .46, i % 2 ? '#fffaf2' : '#ead9e6', { seg: 10, sy: 1.35 }); q.cyl(0, 1.2, 0, .32, .75, '#fbf4ea', { r2: .1, seg: 10 }); q.cyl(0, 1.9, 0, .1, .35, '#cfe0a0', { seg: 7 }); for (let i = 0; i < 7; i++) q.cyl(cos(i) * .2, -.02, sin(i) * .2, .03, .15, '#c9a36b', { seg: 4 }); },
    'còi': q => { q.cyl(.25, .85, -.4, .72, .8, '#ff7a2f', { rx: PI / 2, seg: 20 }); q.cyl(.25, .85, .38, .32, .06, CREAM, { rx: PI / 2, seg: 14 }); q.soft(-.7, .98, 0, 1.35, .56, .7, '#ff7a2f', { b: .1 }); q.box(-.4, 1.48, 0, .35, .1, .5, INK); q.ring(1.02, 1.2, 0, .22, .06, '#7f8ea3', { seg: 12 }); for (const [x, a] of [[-.9, .4], [-.4, 0], [.1, -.4]]) q.box(x, 1.85, 0, .09, .36, .09, GOLD, { rz: a, flat: 1 }); },
    'gói': q => { q.soft(0, 0, 0, 1.7, 1.35, 1.5, '#5fb8f3', { b: .1 }); q.box(0, 0, 0, .32, 1.38, 1.54, '#ff5d8f'); q.box(0, 0, 0, 1.74, 1.38, .32, '#ff5d8f'); for (const s of [-1, 1]) q.ball(s * .36, 1.6, 0, .38, '#ff5d8f', { seg: 10, sy: .6, sz: .5, rz: s * .4 }); q.ball(0, 1.52, 0, .18, '#d92a63', { seg: 8 }); },
    'chổi': q => { q.cyl(.55, .95, 0, .08, 1.5, '#c98a4b', { rz: .3, seg: 7 }); q.at(.62, .95, 0, 0, k => { k.cyl(0, -.1, 0, .3, .22, '#ff5d5d', { seg: 10 }); for (let i = 0; i < 9; i++) k.cyl(-.24 + i * .06, -.9, (i % 3 - 1) * .1, .11, .85, i % 2 ? '#f0c55a' : '#dba93f', { seg: 5, rz: (4 - i) * -.06 }); }); q.box(.62, .02, 0, 1, .14, .4, '#dba93f'); },
    'môi': q => { q.ball(0, 1.05, 0, 1.05, '#8f1f3a', { seg: 16, sy: .4, sz: .25 }); for (const s of [-1, 1]) q.ball(s * .48, 1.36, .1, .68, '#f0344b', { seg: 13, sy: .42, sz: .4, rz: -s * .28 }); q.ball(0, .72, .12, .92, '#ff4d63', { seg: 15, sy: .38, sz: .4 }); q.box(0, 1.06, .16, 1, .16, .1, '#ffffff'); q.ball(-.25, .82, .46, .2, '#ff9fb0', { seg: 7, sy: .4, sz: .3 }); },
    'nồi': q => { q.cyl(0, .1, 0, .95, .95, '#ff7a6b', { seg: 20 }); q.cyl(0, 1, 0, 1.02, .12, '#d9554a', { seg: 20 }); q.ball(0, 1.1, 0, .95, '#ffa79b', { seg: 16, sy: .35 }); q.ball(0, 1.52, 0, .17, INK, { seg: 8 }); for (const s of [-1, 1]) q.ring(s * 1.08, .78, 0, .22, .08, INK, { seg: 12 }); for (const [x, y] of [[-.4, 1.85], [.35, 2], [0, 2.25]]) q.ball(x, y, 0, .16, '#ffffff', { seg: 7 }); },
    'gối': q => { q.soft(0, .35, 0, 2.1, 1.35, .75, '#a9d4ff', { b: .36 }); for (const a of [-1, 1]) for (const b of [0, 1]) q.ball(a * .98, .48 + b * 1.1, 0, .2, '#7fb8f0', { seg: 7 }); for (const y of [.75, 1.05, 1.35]) q.box(0, y, .38, 1.4, .08, .04, '#ffffff', { flat: 1 }); },
    'bơi': q => { q.cyl(0, 0, 0, 1.5, .25, '#4db8f0', { seg: 22, flat: 1 }); q.ring(0, .38, 0, .75, .24, '#ff5d5d', { rx: PI / 2, seg: 18 }); for (const a of [0, PI / 2, PI, -PI / 2]) q.box(cos(a) * .75, .2, sin(a) * .75, .36, .42, .36, '#ffffff', { ry: a }); q.cyl(0, .3, 0, .36, .6, SKIN, { seg: 11 }); q.ball(0, 1.3, 0, .52, SKIN, { seg: 14 }); q.ball(0, 1.42, -.04, .54, '#ffd23f', { seg: 14, sy: .8 }); for (const s of [-1, 1]) { q.ball(s * .18, 1.28, .48, .07, INK, { seg: 6 }); q.cyl(s * .34, .75, .1, .12, 1, SKIN, { seg: 8, rz: -s * 1.05 }); q.ball(s * 1.2, 1.25, .1, .16, SKIN, { seg: 7 }); q.ball(s * 1.25, .35, .6, .2, '#ffffff', { seg: 7 }); } q.box(0, 1.08, .5, .2, .05, .05, '#a8434f'); },
    'dơi': q => { q.ball(0, 1.25, 0, .5, '#6b4fa3', { seg: 13, sy: 1.15 }); for (const s of [-1, 1]) { extrude(q, [[0, .45], [.7, .75], [1.35, .5], [1.15, .1], [.95, -.25], [.72, .02], [.5, -.35], [.3, -.05], [0, -.25]].map(([x, y]) => [x * s, y]), .06, '#8465c4', s * .3, 1.25, -.05); q.cone(s * .26, 1.65, 0, .17, .5, '#6b4fa3', { seg: 5, rz: -s * .2 }); q.ball(s * .18, 1.4, .42, .13, '#ffffff', { seg: 8 }); q.ball(s * .18, 1.4, .54, .06, INK, { seg: 6 }); q.cone(s * .1, 1.08, .48, .05, .16, '#ffffff', { rx: PI, seg: 5 }); } },
    'rơi': q => { for (const [x, y, r, c, s] of [[.1, 1.55, .4, '#ff8a2b', 1], [-.75, .75, -.7, '#e0562f', .75], [.85, .3, 1, GOLD, .7]]) q.at(x, y, 0, 0, k => { k.ball(0, 0, 0, .55 * s, c, { seg: 9, sy: .62, sz: .16, rz: r }); k.cyl(-cos(r) * .5 * s, -sin(r) * .5 * s, 0, .04, .3, BROWN, { seg: 5, rz: r + PI / 2 }); k.box(0, 0, .08, .75 * s, .04, .03, BROWN, { rz: r }); }); for (const [x, y] of [[-.4, 1.75], [.65, 1.75], [-.95, 1.15], [.95, .8]]) q.box(x, y, 0, .06, .42, .06, '#ffffff', { flat: 1 }); },
    cua: q => { q.ball(0, .75, 0, .85, '#ff5a3c', { seg: 15, sy: .65, sz: .75 }); for (const s of [-1, 1]) { q.cyl(s * .25, 1.15, .25, .05, .4, '#ff5a3c', { seg: 6 }); q.ball(s * .25, 1.62, .25, .17, '#ffffff', { seg: 8 }); q.ball(s * .25, 1.63, .39, .08, INK, { seg: 6 }); q.cyl(s * .7, .85, .2, .12, .65, '#e8452b', { seg: 7, rz: -s * .8 }); q.ball(s * 1.22, 1.45, .2, .36, '#ff5a3c', { seg: 10, sz: .6 }); q.cone(s * 1.05, 1.62, .2, .15, .5, '#ff5a3c', { seg: 6, rz: s * .15 }); q.cone(s * 1.42, 1.62, .2, .13, .42, '#ff5a3c', { seg: 6, rz: -s * .3 }); for (let i = 0; i < 3; i++) q.cyl(s * .55, .55, -.3 + i * .28, .07, .72, '#e8452b', { seg: 5, rz: -s * 2.1 }); } q.box(0, .72, .66, .36, .07, .05, '#8f1f1f'); },
    'rùa': q => q.at(0, 0, 0, .6, k => { k.ball(0, .6, 0, .95, '#4a9e4f', { seg: 14, sy: .75 }); k.cyl(0, .38, 0, 1.02, .2, '#e6c572', { seg: 18 }); for (const [x, z] of [[0, 0], [.5, .2], [-.5, .2], [.3, -.5], [-.3, -.5], [0, .62]]) k.ball(x * .95, 1.18 - (x * x + z * z) * .5, z * .95, .23, '#2f7a3a', { seg: 7, sy: .5 }); k.cyl(0, .5, .8, .22, .6, '#a5dc7a', { rx: .7, seg: 9 }); k.ball(0, 1.05, 1.3, .38, '#a5dc7a', { seg: 11 }); for (const s of [-1, 1]) { k.ball(s * .17, 1.15, 1.6, .08, INK, { seg: 6 }); for (const z of [-.55, .6]) k.ball(s * .72, .2, z, .27, '#a5dc7a', { seg: 8 }); } }),
    vua: q => beast(q, { kind: 'man', top: '#d9304a', bottom: '#d9304a', beard: '#8b5a2b', hat: 'crown', extraBody: p => { p.cyl(0, .1, 0, .75, .9, '#d9304a', { r2: .5, seg: 14 }); p.cyl(0, .1, 0, .79, .18, '#ffffff', { seg: 14 }); p.cyl(0, 1.38, 0, .5, .2, '#ffffff', { seg: 12 }); p.cyl(.72, .1, .25, .06, 2, GOLD, { seg: 6 }); p.ball(.72, 2.15, .25, .18, '#5fb8f3', { seg: 8 }); } }, .85),
    mua: q => { q.box(0, .72, 0, 1.6, .1, .95, '#7f8ea3'); for (let i = 0; i < 6; i++) for (const z of [-.46, .46]) q.box(-.75 + i * .3, .72, z, .07, .7, .06, '#5b8fe0'); for (const y of [.95, 1.38]) for (const z of [-.46, .46]) q.box(0, y, z, 1.6, .07, .07, '#5b8fe0'); for (const s of [-1, 1]) q.box(s * .78, .72, 0, .07, .7, .95, '#5b8fe0'); q.box(1, 1.4, 0, .5, .12, .95, '#ff5d5d'); for (const x of [-.55, .55]) for (const z of [-.35, .35]) { q.cyl(x, .15, z - .05, .17, .1, INK, { rx: PI / 2, seg: 10 }); q.box(x, .2, z, .06, .55, .06, '#7f8ea3'); } q.ball(-.42, 1.42, .1, .34, '#ff4d4d', { seg: 10 }); q.ball(.08, 1.45, -.1, .36, '#ffab2e', { seg: 10 }); q.box(.45, 1.1, .1, .4, .75, .3, '#7ed957'); q.ball(-.1, 1.4, .28, .25, '#b48cff', { seg: 9 }); },
    'búa': q => { q.at(-.35, .1, 0, 0, k => { k.cyl(0, 0, 0, .13, 1.75, '#c98a4b', { rz: -.28, seg: 9 }); }); q.at(.18, 1.8, 0, 0, k => { k.box(0, -.15, 0, .5, .5, .5, '#6f7d92', { rz: -.28 }); k.cyl(.15, .02, 0, .3, .62, '#8b99ae', { rz: -PI / 2 - .28, seg: 12 }); k.cone(-.15, .14, 0, .25, .75, '#6f7d92', { rz: PI / 2 - .28, seg: 4 }); }); },
    'dưa': q => { q.ball(0, 1, 0, 1, '#3f9e45', { seg: 18 }); for (let i = 0; i < 9; i++) q.raw(new q.T.SphereGeometry(1, 3, 10, i * PI / 4.5, PI / 11), 0, 1, 0, 1.02, 1.02, 1.02, '#1f6a30'); q.cyl(0, 1.95, 0, .07, .35, '#7a9a3a', { seg: 6, rz: .4 }); q.raw(new q.T.CircleGeometry(.68, 18, PI, PI), 0, 1.3, 1.04, 1, 1, 1, '#ffffff', { flat: 1 }); q.raw(new q.T.CircleGeometry(.58, 18, PI, PI), 0, 1.3, 1.06, 1, 1, 1, '#ff5566', { flat: 1 }); for (const [x, y] of [[-.25, 1.12], [.05, .98], [.28, 1.14]]) q.ball(x, y, 1.08, .05, INK, { seg: 5 }); },
    'mưa': q => { cloud(q, 1.6, '#8d9bb3'); [[-.9, .8], [-.45, .35], [0, .85], [.45, .3], [.9, .75], [-.75, .05], [.2, 0], [.85, .1]].forEach(([x, y]) => { q.ball(x, y + .1, .1, .13, '#2f8fe8', { seg: 8 }); q.cone(x, y + .14, .1, .11, .32, '#2f8fe8', { seg: 8 }); }); },
    'ngựa': q => q.at(0, 0, 0, .95, k => { const c = '#b9713c', m = '#5a3520'; k.soft(0, .75, 0, .75, .75, 1.6, c, { b: .28 }); for (const s of [-1, 1]) for (const z of [-.6, .6]) { k.cyl(s * .24, .15, z, .12, .7, c, { seg: 7 }); k.cyl(s * .24, 0, z, .14, .18, INK, { seg: 7 }); } k.cyl(0, 1.2, .55, .3, .85, c, { rx: .5, seg: 10, r2: .22 }); k.soft(0, 1.8, 1.15, .42, .42, .95, c, { b: .16, rx: .3 }); k.ball(0, 1.88, 1.6, .22, '#e8b98a', { seg: 8 }); for (const s of [-1, 1]) { k.cone(s * .14, 2.2, .85, .09, .32, c, { seg: 5 }); k.ball(s * .22, 2.1, 1.15, .07, INK, { seg: 6 }); } for (let i = 0; i < 5; i++) k.ball(0, 2.2 - i * .2, .68 - i * .13, .19, m, { seg: 7 }); k.ball(0, 1.05, -.98, .18, m, { seg: 7, sy: 2.8, rx: .35 }); k.soft(0, 1.42, -.05, .8, .16, .6, '#ff5d5d', { b: .06 }); }),
    'sữa': q => { q.cyl(0, 0, 0, .6, 1.5, '#ffffff', { r2: .72, seg: 18, flat: 1 }); q.cyl(0, 1.5, 0, .74, .3, '#cdeffb', { r2: .78, seg: 18 }); q.cyl(0, 1.48, 0, .7, .06, '#ffffff', { seg: 18, flat: 1 }); for (const [a, y, r] of [[-.5, .5, .24], [.45, .95, .28], [.1, .35, .15], [-.3, 1.12, .16]]) q.ball(sin(a) * .62, y, cos(a) * .62, r, '#4a3f55', { seg: 8, sz: .35 }); q.cyl(.2, 1.3, -.1, .07, 1.15, '#ff5d8f', { rz: -.25, seg: 7 }); },
    'cưa': q => { extrude(q, [[-.35, 0], [1.75, .2], [1.75, .55], [-.35, .85]], .06, '#dfe7f0', -.55, .75, 0); for (let i = 0; i < 9; i++) q.cone(-.8 + i * .24, .8 + i * .022, .03, .13, .24, '#b9c4d2', { rx: PI, seg: 3 }); q.ring(-1.1, 1.12, .03, .34, .15, '#ff8a2b', { seg: 14 }); q.box(-.88, .72, .03, .2, .85, .26, '#ff8a2b'); },
  };

  // ---------- ếch con ngồi chồm hổm. bow: chú ếch nơ đỏ hay nhảy lạc
  const frog = (c = '#7ed957', bow) => q => {
    q.ball(0, .5, 0, .52, c, { seg: 12, sy: .85, sz: 1.1 }); q.ball(0, .42, .26, .36, '#f0ffd8', { seg: 9 });
    for (const s of [-1, 1]) { q.ball(s * .27, .98, .22, .2, c, { seg: 9 }); q.ball(s * .27, 1, .33, .13, '#ffffff', { seg: 8 }); q.ball(s * .27, 1, .44, .065, INK, { seg: 6 }); q.ball(s * .47, .3, -.18, .3, '#58b544', { seg: 8, sz: 1.3 }); q.ball(s * .5, .07, .3, .2, '#58b544', { seg: 7, sy: .4, sz: 1.3 }); q.cyl(s * .3, .05, .42, .08, .35, c, { seg: 6 }); q.ball(s * .4, .62, .42, .08, '#ff9fb5', { seg: 6 }); if (bow) q.cone(s * .14, 1.2, .05, .16, .32, '#ff3d55', { seg: 6, rz: s * PI / 2 }); }
    q.box(0, .58, .56, .3, .05, .05, '#a8434f'); if (bow) q.ball(0, 1.2, .05, .1, '#c91f3a', { seg: 7 });
  };
  const COLS = ['#7ed957', '#9be36a', '#5fcf8a', '#b7e04f', '#6fd3a5'];
  const river = q => {                                                                                      // suối chảy ngang quảng trường, có nhánh nối với đài phun nước
    const T3 = q.T, edge = (k, d) => { const a = [], b = []; for (let i = 0; i <= 24; i++) { const x = -16 + i * 32 / 24; a.push([x, 2.1 - d + sin(x * .55) * .45]); b.push([x, 7 + d + sin(x * .5 + 1) * .4]); } return [...a, ...b.reverse()]; };
    const flat = (pts, y, c) => q.raw(new T3.ShapeGeometry(new T3.Shape(pts.map(([x, z]) => new T3.Vector2(x, -z)))).rotateX(-PI / 2), 0, y, 0, 1, 1, 1, c, { flat: 1 });
    flat(edge(0, .5), .06, '#f7ecc9'); q.slab(0, .2, 3.6, 5.4, '#f7ecc9', .1); flat(edge(0, 0), .13, '#62c8f2'); q.slab(0, .3, 2.7, 5.4, '#62c8f2', .15);
    for (let i = 0; i < 14; i++) q.ball(-15 + i * 2.35, .1, i % 2 ? 1.55 + sin(i) * .3 : 7.65 + cos(i) * .3, .3 + (i % 3) * .1, i % 3 ? '#b9c1cf' : '#9aa5b8', { seg: 7, sy: .6 });
    for (let i = 0; i < 6; i++) q.part([-13, -8, -3, 3, 8, 13][i], .18, 3 + (i % 3) * 1.4, k => { for (let j = 0; j < 3; j++) k.ball(j * .75, 0, sin(j * 1.6) * .16, .36, '#d6f4ff', { seg: 6, sy: .06, sz: .22, flat: 1 }); }, (g, t) => { g.position.x = -15 + (((i * 5.1 + t * 1.5) % 28) + 28) % 28; });
  };

  async function steps(m, lv) {
    const A = C.blocks.plaza, B = C.blocks.park, ax = A.x, az = A.z, quiet = p => { p.catch(() => {}); return p; }, thaw = () => { while (C.player.frozen) C.freeze(false); }, pad = f => W.pads.find(f);
    let bx = ax, bz = az;                                                                                    // khu đang chơi
    const lit = async (s, line) => { if (s) s.cls('glow', true); try { await m.say(line); } finally { if (s) s.cls('glow', false); } };

    // ---------- đàn ếch: 'wait' đợi ở bờ nam, 'home' đã ngồi trên bể nước. follow: xếp hàng nhảy theo bé
    const TOTAL = lv === 1 ? 9 : 8, frogs = Array.from({ length: TOTAL }, (_, i) => Object.assign(m.prop(frog(COLS[i % 5], i === TOTAL - 1), ax + 9 + (i % 3) * 1.7, 0, az + 11.2 + Math.floor(i / 3) * 1.4, { sr: .6 }), { st: 'wait', i, seed: i * 1.3, lac: i === TOTAL - 1 })), lost = frogs[TOTAL - 1];
    let follow = false, home = 0;
    const at0 = (f, x, y, z) => { f.x = x; f.z = z; f.y0 = y + .14; f.g.position.set(x, f.y0, z); };
    const tick = t => frogs.forEach((f, i) => {
      if (f.busy) return; const g = f.g;
      if (f.k) { const u = Math.min(1, (t - f.k.t) / .34); f.x = f.k.x + (f.k.tx - f.k.x) * u; f.z = f.k.z + (f.k.tz - f.k.z) * u; g.position.set(f.x, .14 + sin(u * PI) * .9, f.z); if (u >= 1) f.k = null; return; }
      if (follow && f.st === 'wait') { const o = i ? frogs[i - 1] : C.player, d = Math.hypot(o.x - f.x, o.z - f.z); if (d > 1.9) { const l = Math.min(3.4, d - 1.3); f.k = { t, x: f.x, z: f.z, tx: f.x + (o.x - f.x) / d * l, tz: f.z + (o.z - f.z) / d * l }; g.rotation.y = Math.atan2(o.x - f.x, o.z - f.z); return; } }
      g.scale.y = 1 + sin(t * 3 + f.seed) * .05; g.position.y = f.y0 + (f.sing ? Math.abs(sin(t * 6 + f.seed)) * .5 : 0);
    });
    W.ticks.add(tick); m.clean(() => W.ticks.delete(tick));
    const hop = async (f, x, z, y = 0, ms = 380, arc = 1.5) => { f.busy = true; f.k = null; f.g.scale.y = 1; f.g.rotation.y = Math.atan2(x - f.x, z - f.z); try { await f.move(x, y, z, ms, arc); } finally { f.busy = false; } };
    const seat = i => [ax - 12.4 + (i % 2) * 1.9, az + 8.3 + Math.floor(i / 2) * 1.55 + (i % 2) * .7];
    const sit = () => { follow = false; return Promise.all(frogs.filter(f => f.st === 'wait' && !f.xa).map(async f => { const [x, z] = seat(f.i); if (Math.hypot(f.x - x, f.z - z) > .3) { await hop(f, (f.x + x) / 2, (f.z + z) / 2); await hop(f, x, z); } f.g.rotation.y = .9; })); };
    const next = () => frogs.find(f => f.st === 'wait' && !f.lac);
    const swim = async f => { const a = [-42, 42, -62, 62, -84, 84, -106, 106, 0][home++ % 9] * PI / 180, x = ax + sin(a) * 4.6, z = az - 7 + cos(a) * 4.6; f.st = 'home'; if (Math.abs(f.x - x) > 4) await hop(f, (f.x + x) / 2, az + .6); await hop(f, x + sin(a) * 2, z + cos(a) * 2 + .4); await hop(f, x, z, .82, 420, 2); f.g.rotation.y = a; G.sfx('pop'); };   // từ đá về bể nước
    // một ếch nhảy lên hòn đá ở (x, z) rồi về nhà; không bắt bé phải đợi hết đường
    const ferry = async (x, z, f = next()) => { if (!f) return; if (bx !== ax) { await hop(f, x, z + .3, .3, 450, 2); return; } f.st = 'go'; if (Math.abs(f.x - x) > 7) await hop(f, (f.x + x) / 2, (f.z + z) / 2 + 1, 0, 400, 1.8); await hop(f, x + .5, z + .5, .3, 450, 2); quiet(swim(f)); };

    // ---------- vật của từ: đứng tại chỗ, lắc lư nhẹ
    const thing = (w, x, y, z, s = 1) => { const r = m.prop(w ? ART[w] : q => txt(q, 0, 0, 0, '?', 2.2, PINK), x, y, z, { s, shadow: false }), sd = Math.random() * 6, k = t => { r.g.rotation.y = sin(t * 1.5 + sd) * .22; }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); const rm = r.remove; r.remove = () => { W.ticks.delete(k); rm(); }; r.s = s; return r; };
    const pop = r => { quiet(m.tween(380, u => r.g.scale.setScalar(r.s * (.2 + .8 * u + sin(u * PI) * .25)))); return r; };
    const pulse = async (rs, line) => { const k = t => rs.forEach(r => r.g.scale.setScalar((r.s || 1) * (1.08 + sin(t * 7) * .08))); W.ticks.add(k); m.clean(() => W.ticks.delete(k)); try { await m.say(line); } finally { W.ticks.delete(k); rs.forEach(r => r.g.scale.setScalar(r.s || 1)); } };
    const puff = (x, y, z) => { for (let i = 0; i < 6; i++) { const a = i * 1.047, d = m.prop(q => q.ball(0, 0, 0, .2, ['#ffffff', '#bfe9ff', GOLD][i % 3], { seg: 6, flat: 1 }), x, y, z, { shadow: false }); quiet(d.move(x + cos(a) * 1.8, y + sin(a) * 1.4 + .5, z + .4, 450).then(() => d.remove())); } };
    // bệ đá: có hình của từ, có biển chữ. cloudy: hình trong mây mơ ước, chưa có chữ
    const rock = (dx, dz, o = {}) => {
      const x = bx + dx, z = bz + dz, h = o.h || .3, base = m.prop(q => { q.soft(0, -.1, 0, o.w || 4.4, h + .1, 2, '#9aa5b8', { b: .22 }); q.soft(0, h - .16, 0, (o.w || 4.4) - .3, .2, 1.8, '#7fcf6a', { b: .08 }); if (o.cloudy) { q.ring(0, h + 1.35, -.75, 1.75, .13, '#ffffff', { seg: 28, flat: 1 }); q.cyl(0, h + 1.35, -.95, 1.7, .1, '#dff3ff', { rx: PI / 2, seg: 28, flat: 1 }); } }, x, 0, z, { sr: 2 });
      const r = { x, z, t: null, b: null, set(p, w, b, by = h) { if (r.t) r.t.remove(); if (r.b) r.b.remove(); r.b = null; const side = o.side && p; r.t = pop(thing(w, x + (side ? o.side : 0), (p && !side ? 2.05 : .05) + by, z, o.s || (o.cloudy ? 1.15 : 1))); if (p) r.b = m.prop(q => board(q, 0, 0, p, 1.6, b), x - (side ? o.side * .85 : 0), by + .15, z + .75, { shadow: false }); }, parts: () => [r.t, r.b].filter(Boolean), remove() { [base, r.t, r.b].forEach(k => k && k.remove()); } };
      return r;
    };
    const chevrons = xs => xs.map(x => m.prop(q => { for (const s of [-1, 1]) q.box(0, 1.6, 0, .3, .95, .25, '#ffffff', { rz: s * .75 + (s > 0 ? PI / 2 : PI / 2), flat: 1 }); }, bx + x, 0, bz + 4, { shadow: false }));

    const lui = (s, d = 2.5) => (s ? m.walk(s.x, s.z + d) : null);                                                      // lùi khỏi hòn đá để không che chữ lúc nghe giảng
    // ---------- 1. nghe từ, ếch nhảy lên hòn đá mang vần
    const nhay = async (p, rs) => {
      const g = rock(0, .4, { h: 2, w: 7.6, side: 2, s: .95 }); g.set(p, p.w, '?');
      await m.choose({ key: 'nhay-' + asc(p.w), label: `Nghe “${p.w}”, tìm vần ${p.r}`, options: rs.map(r => ({ r, ok: r === p.r, pad: false, build: stone(r) })),
        ask: async () => { await m.say(P.hop); await pulse([g.t], p.w); }, explain: async o => { await lui(pad(s => s.o === o)); await m.say(P.stone); await lit(pad(s => s.o === o), FEAT[o.r]); await m.say(P.again); await pulse([g.t], p.w); }, brief: async o => { await lui(pad(s => s.o === o)); await lit(pad(s => s.o === o), FEAT[o.r]); await pulse([g.t], p.w); },
        after: async o => { const s = pad(k => k.o === o); await Promise.all([lui(s), ferry(s.x, s.z)]); g.set(p, p.w); puff(g.x, 3.4, g.z + 1); await pulse(g.parts(), p.w); await m.say(has(p.r)); } });
      g.remove();
    };
    // ---------- 1b. đội từng chú ếch, mỗi chú đội một vật, tới hòn đá mang vần của vật ấy. chu: hòn đá viết cả từ (đọc từ, nối hình)
    const doi_ = async (ps, bins, chu) => {
      let f = null, it0 = null, load = null; const boards = [], drop = () => { if (load) load.remove(); load = null; }, bay = t => { if (load) load.g.position.set(C.player.x - 2, .9 + sin(t * 2.5) * .15, C.player.z + .2); }; W.ticks.add(bay); m.clean(() => W.ticks.delete(bay));   // vật bay cạnh bé, luôn quay mặt về máy quay
      await m.sort({ key: (chu ? 'noi-' : 'cho-') + ps.map(p => asc(p.w)).join('-'), label: chu ? `Đọc và nối tranh: ${ps.map(p => p.w).join(', ')}` : `Tìm vần của: ${ps.map(p => p.w).join(', ')}`, reask: chu ? P.sound : undefined,
        bins: bins.map(b => (chu ? { id: b.w, r: b.r, p: b, pad: false, build: wordStone(b) } : { id: b, r: b, pad: false, build: stone(b) })), items: ps.map(p => ({ p, bin: chu ? p.w : p.r, build: frog() })),
        ask: chu ? T.tu : P.hop, show: it => { if (it !== it0) { it0 = it; f = next(); if (f) f.g.visible = false; drop(); load = pop(thing(it.p.w, C.player.x - 2, .9, C.player.z, .95)); } return pulse([load], it.p.w); },
        explain: async (it, b) => { const s = pad(k => k.o === b); await lui(s, 4.2); await m.say(chu ? T.doc : P.stone); await lit(s, chu ? b.p.w : FEAT[b.r]); await m.say(P.again); await pulse([load], it.p.w); if (chu) await m.say(FEAT[it.p.r]); },
        brief: async (it, b) => { const s = pad(k => k.o === b); await lui(s, 4.2); if (!chu) await lit(s, FEAT[b.r]); await pulse([load], it.p.w); if (chu) await m.say(FEAT[it.p.r]); },
        placed: async it => {
          const s = pad(k => k.o.id === it.bin && k.pad), n = f, X = C.player; f = null; m.carry(null); drop(); if (n) { n.st = 'go'; at0(n, X.x, 2.3, X.z); n.g.visible = true; await hop(n, s.x + .5, s.z + .5, .3, 420, 1); quiet(swim(n)); }
          if (!chu) { const i = boards.length, b = m.prop(q => { board(q, 0, 0, it.p, 1.3); q.cyl(0, -2.6, -.12, .12, 2.6, '#7a5236', { seg: 7 }); }, s.x, .3, s.z, { shadow: false }); boards.push(b); quiet(b.move(bx - 5.4 + i * 5.4, 2.5, bz - .2, 700, 1.5)); }                    // biển từ vừa tìm bay sang bờ bên kia
          if (chu || lv === 1) await m.say(chu ? it.p.w : has(it.p.r)); else await m.nap(700);
        } });
      W.ticks.delete(bay); boards.forEach(b => b.remove());
    };
    // ---------- 2. đổi hòn đá vần: từ và vật đổi theo
    const PX = { 2: [-3, 3], 3: [-4.6, 0, 4.6], 4: [-6.3, -2.1, 2.1, 6.3], 5: [-7.6, -3.8, 0, 3.8, 7.6], 6: [-8.9, -5.4, -1.9, 1.9, 5.3, 8.7] };
    const xong = on => { const s = pad(k => k.o.html === '✔'); if (s && !s.off !== on) { s.off = !on; s.lab.hide = !on; s.pad.g.visible = on; } };   // ô ✔ chỉ hiện khi bé đã đổi ít nhất một hòn đá (như ready của trò cũ)
    const okAt = [10.4, 4.6], shot = { y: 2, dist: 22, pitch: .56, z: -.6 };
    const doi = async (a, b, n) => {
      const rest = fam(b.r).filter(r => r !== b.r && r !== a.r), far = some(RIMES.filter(r => !fam(b.r).includes(r)), 3), rs = G.shuffle([b.r, ...(lv === 1 ? far : [...rest, ...far]).slice(0, n - 1)]);
      const now = rock(-4.6, 4, { h: 1 }), want = rock(4.6, 4, { cloudy: true, h: 1 }), ar = chevrons([-.4, .4]); let st = a.r; want.set(null, b.w);
      const put = r => { st = r; const q = D[spell(a.on, r, a.t)]; now.set({ ...a, r }, q && q.w); puff(now.x, 2.6, now.z + .8); xong(r !== a.r); return q; }; now.set(a, a.w);
      await m.make({ key: `doi-${asc(a.w)}-${asc(b.w)}`, label: `Đổi “${a.w}” thành “${b.w}”`, at: bx === ax ? 'plaza' : 'park', okAt, shot,
        build: api => rs.forEach((r, i) => api.pad(PX[rs.length][i], .9, '', async () => { const q = put(r); if (q) await m.say(q.w); else await m.nap(250); }, { pad: false, r: 1.6, v: r, build: stone(r) })),
        check: () => st === b.r || st, reset: () => put(a.r), wrong: () => put(rs.find(r => r !== b.r)), solve: async fast => { put(b.r); if (!fast) await pulse(now.parts(), b.w); },
        ask: async again => { xong(st !== a.r); if (!again && bx !== ax) await m.nap(900); if (!again) await pulse(now.parts(), a.w); await m.say(P.swap); await pulse([want.t], b.w); },
        explain: async r => { await pulse(now.parts(), FEAT[r]); await m.say(P.again); await pulse([want.t], b.w); await m.say(FEAT[b.r]); }, brief: async () => { await pulse([want.t], b.w); await m.say(FEAT[b.r]); },
        after: async () => { want.set(b, b.w); puff(want.x, 2.4, want.z + .8); quiet(ferry(now.x, now.z + 1.6, bx === ax ? next() : lost)); await pulse(now.parts(), b.w); await m.say(has(b.r)); } });
      [now, want, ...ar].forEach(k => k.remove());
    };
    // ---------- 3. chạy tìm hết vật có vần đó trên các lá sen
    const het = async (r, nb = 3) => {
      const oth = fam(r).filter(x => x !== r), good = some(of(r), 3), bads = (oth.length > 1 ? [...some(of(oth[0]), 2), ...some(of(oth[1]), 1)] : some(of(oth[0]), 3)).slice(0, nb), keep = [], pos = {}; let k = 0;
      const sign = Object.assign(m.prop(q => { slate(q, r, PINK); }, bx, 1.1, bz - .2, { sr: 1.6 }), { s: 1.15 }); sign.g.scale.setScalar(1.15); const base = m.prop(q => q.soft(0, 0, 0, 4.6, 1.2, 2.2, '#7fcf6a', { b: .3 }), bx, 0, bz - .4);
      await m.collect({ key: 'het-' + asc(r), label: `Tìm hết hình có vần ${r}`, spots: G.shuffle([[-7.8, 4.6], [0, 4.6], [7.8, 4.6], [-3.9, 9.3], [3.9, 9.3], [9.6, 12.2]].slice(0, 3 + nb)).map(([x, z]) => ({ x: bx + x, z: bz + z })),
        items: [...good, ...bads].map(p => ({ p, ok: p.r === r, build: q => { leafPad(q); q.at(0, .18, 0, 0, i => ART[p.w](i), 1.1); } })),
        ask: async again => { if (!again) { await m.say(P.names); for (const s of W.pads.filter(s => s.o.p).sort((a, b) => a.z - b.z || a.x - b.x)) { pos[s.o.p.w] = s; await lit(s, s.o.p.w); } } await pulse([sign], hunt(r)); },
        explain: async o => { await lui(pos[o.p.w]); await lit(pos[o.p.w], o.p.w); await m.say([has(o.p.r), FEAT[o.p.r]]); await pulse([sign], FEAT[r]); }, brief: o => m.say([o.p.w, has(o.p.r)]),
        found: async o => { const s = pos[o.p.w], i = k++, b = m.prop(q => { board(q, 0, 0, o.p, 1.35); q.at(0, 1.55, -.1, 0, j => ART[o.p.w](j), .75); }, s.x, .3, s.z, { shadow: false }); keep.push(b); quiet(b.move(bx + [-4.2, 4.2, 11.2][i], .3, bz + .4, 800, 2.5)); await m.say(o.p.w); },
        after: async () => { await ferry(bx, bz + 4.6); await m.nap(300); } });
      [sign, base, ...keep].forEach(x => x.remove());
    };
    // ---------- 4. đổi hai bước, mỗi bước đúng một hòn đá (âm đầu hoặc vần)
    const chain = async ws => {
      const [a, b, d] = ws.map(w => D[w]), ons = G.shuffle([...new Set([a.on, b.on, d.on])]), rs0 = [...new Set([a.r, b.r, d.r])]; if (ons.length < 2) ons.push('tr');
      const rs = G.shuffle([...rs0, ...fam(d.r).filter(r => !rs0.includes(r))].slice(0, 3)), tiles = [...ons.map(v => ({ k: 'on', v })), ...rs.map(v => ({ k: 'r', v }))];
      const now = rock(-7.4, 4, { h: 1 }), w1 = rock(0, 4, { cloudy: true, h: 1 }), w2 = rock(7.4, 4, { cloudy: true, h: 1 }), ar = chevrons([-3.7, 3.7]); let st, step, moved;
      const draw = () => { const q = D[st.on + st.r]; now.set({ ...st, t: '' }, q && q.w); return q; };
      const put = (k, v) => { st[k] = v; moved = true; xong(true); if (step === 0 && st.on === b.on && st.r === b.r) { step = 1; w1.set(b, b.w); puff(w1.x, 2.6, w1.z + .8); G.sfx('star'); } puff(now.x, 2.6, now.z + .8); return draw(); };
      const reset = () => { st = { on: a.on, r: a.r }; step = 0; moved = false; xong(false); w1.set(null, b.w); draw(); }, tell = async () => { const [e, p] = step ? [w2, d] : [w1, b]; await pulse([e.t], p.w); await m.say(st.r !== p.r ? FEAT[p.r] : P.on); }; w2.set(null, d.w); reset();
      await m.make({ key: 'chuoi-' + ws.map(asc).join('-'), label: `Đổi hai bước: ${ws.join(' → ')}`, reask: P.chain, at: bx === ax ? 'plaza' : 'park', okAt, shot,
        build: api => tiles.forEach((t, i) => api.pad(PX[tiles.length][i], .9, '', async () => { const q = put(t.k, t.v); if (q) await m.say(q.w); else await m.nap(250); }, { pad: false, r: 1.5, v: t.v, build: t.k === 'on' ? first(t.v) : stone(t.v) })),
        check: () => (step === 1 && st.on === d.on && st.r === d.r) || step + 1, reset, wrong: () => { reset(); const k = a.on !== b.on ? 'on' : 'r'; put(k, b[k]); },
        solve: async fast => { reset(); for (const p of [b, d]) { const k = st.on !== p.on ? 'on' : 'r'; put(k, p[k]); if (!fast) await pulse(now.parts(), p.w); } },
        ask: async again => { xong(moved); if (!again && bx !== ax) await m.nap(900); await pulse(now.parts(), D[st.on + st.r] ? st.on + st.r : a.w); if (!step) { await m.say(P.to); await pulse([w1.t], b.w); } await m.say(P.then); await pulse([w2.t], d.w); if (!again) await m.say(P.chain); },
        explain: tell, brief: tell, after: async () => { w2.set(d, d.w); puff(w2.x, 2.4, w2.z + .8); quiet(ferry(now.x, now.z + 1.6, bx === ax ? next() : lost)); await pulse(w1.parts(), b.w); await pulse(w2.parts(), d.w); } });
      [now, w1, w2, ...ar].forEach(k => k.remove());
    };
    // ---------- 5. đọc từ trên biển, chọn vật
    const noi = async tr => {
      const [x, y] = G.shuffle(tr.slice(0, 2)).map(w => D[w]), z = D[tr[2]], g = rock(0, .4, { h: 2, w: 5.4 }); g.set(x, null); g.t.g.visible = false; const lb = () => [g.b];
      await m.choose({ key: 'doc-' + asc(x.w), label: `Đọc “${x.w}”, chọn hình`, reask: P.sound, options: [x, y, z].map(p => ({ p, ok: p === x, pad: false, build: q => { foot(q); q.at(0, .2, -.5, 0, k => ART[p.w](k), 1.05); } })),
        ask: async again => { if (!again) { await m.say(P.names); for (const s of W.pads.filter(s => s.o.p).sort((a, b) => a.x - b.x)) await lit(s, s.o.p.w); } await pulse(lb(), P.read); },
        explain: async o => { await lui(pad(s => s.o === o)); await m.say(P.chose); await lit(pad(s => s.o === o), o.p.w); await m.say(has(o.p.r)); await pulse(lb(), FEAT[x.r]); }, brief: () => pulse(lb(), x.w),
        after: async o => { const s = pad(k => k.o === o); await Promise.all([lui(s), ferry(s.x, s.z)]); await pulse(lb(), x.w); } });
      g.remove();
    };
    // ---------- 6. mỗi hòn đá có vật và từ, một từ viết sai vần. chay: đá nằm rải rác, bé chạy đi tìm
    const sai = async (f0, chay) => {
      const p0 = one(ALL.filter(p => f0.includes(p.r))), rest = some(FAM.filter(f => f !== f0), chay ? 3 : 2).map(f => one(ALL.filter(p => f.includes(p.r)))), bad = one(fam(p0.r).filter(r => r !== p0.r && !(p0.w === 'giày' && r === 'ây') && !(p0.w === 'tàu' && r === 'âu')));   // “giầy”, “tầu” cũng là cách viết được chấp nhận
      const make = (p, r) => q => { foot(q, 1.6); board(q, .35, -.6, p, 1.5, r); q.at(0, 2, -.9, 0, k => ART[p.w](k), .95); }, pos = {}; let fx = null;
      const fix = async o => { const s = pos[o.p.w]; await lui(s); await m.say([FEAT[bad], o.p.w, FEAT[o.p.r]]); if (s.pad) s.pad.g.visible = false; fx = pop(Object.assign(m.prop(make(p0, p0.r), s.x, 0, s.z), { s: 1 })); puff(s.x, 2, s.z + 1); await ferry(s.x, s.z + .6); await m.say(P.fixed); };
      const q = { key: `sai-${asc(p0.w)}-${asc(bad)}`, label: `Tìm từ viết sai: “${spell(p0.on, bad, p0.t)}” phải là “${p0.w}”`, reask: P.sound,
        ask: async again => { await m.say(P.bad); if (!again) for (const s of W.pads.filter(s => s.o.p).sort((a, b) => a.z - b.z || a.x - b.x)) { pos[s.o.p.w] = s; await lit(s, s.o.p.w); } },
        explain: async o => { await lui(pos[o.p.w]); await lit(pos[o.p.w], P.good); await m.say([o.p.w, FEAT[o.p.r], P.sound]); }, brief: async o => { await lui(pos[o.p.w]); await lit(pos[o.p.w], P.good); } }, items = [p0, ...rest].map(p => ({ p, ok: p === p0, pad: false, build: make(p, p === p0 ? bad : p.r) }));
      if (chay) await m.collect({ ...q, items, found: fix, spots: G.shuffle([[-7.8, 4.6], [0, 4.6], [7.8, 4.6], [3.3, 10.8]]).map(([x, z]) => ({ x: bx + x, z: bz + z })) }); else await m.choose({ ...q, options: items, after: fix });
      if (fx) fx.remove();
    };

    // ---------- chọn câu, như trò cũ
    const pick = f => one(ALL.filter(p => f.includes(p.r))), far1 = p => one(RIMES.filter(r => !fam(p.r).includes(r) && r[0] !== p.r[0] && r[1] !== p.r[1]));
    const pairs = n => some(PAIRS, 8).filter((x, i, l) => l.findIndex(y => fam(D[y[0]].r) === fam(D[x[0]].r)) === i).slice(0, n).map(x => G.shuffle([...x]).map(w => D[w]));
    let Q;
    if (lv === 1) {
      const fs = some(FAM, 3), [a, b] = pairs(2), two = f => { const p = pick(f), r2 = far1(p); return () => doi_([...some(of(p.r), 2), one(of(r2))], [p.r, r2]); }, p = pick(fs[0]);
      Q = [() => nhay(p, [p.r, far1(p)]), () => doi(...a, 2), two(fs[1]), () => doi(...b, 2), two(fs[2])];
    } else if (lv === 2) {
      const fs = some(FAM, 4), [a, b] = pairs(2), p = pick(fs[0]), all = f => (f.length > 2 ? f : [...f, one(['oi', 'ao'])]), ba = all(fs[2]);
      Q = [() => nhay(p, all(fs[0])), () => doi(...a, 3), () => het(one(fs[1])), () => doi(...b, 3), () => doi_(ba.map(r => one(of(r))), ba), () => het(one(fs[3]), 2)];
    } else {
      const [a, b] = some(CHAIN, 2), [x, y] = some(TRIO, 2), [f, g] = some(FAM, 2), ps = x.map(w => D[w]);
      Q = [() => doi_(ps, ps, true), () => chain(a), () => sai(f, true), () => chain(b), () => noi(y), () => sai(g)];
    }

    // ===== mở: nước tràn thành suối, bé đi đón đàn ếch và dắt ra bờ suối
    C.freeze(true); m.shot({ x: ax, z: az + 2, y: 1.5, yaw: 0, dist: 24, pitch: .5 }); const song = m.prop(river, ax, 0, az, { shadow: false }); song.g.scale.x = .06;
    const jets = [0, 1, 2, 3, 4].map(i => m.prop(q => { for (let k = 0; k < 5; k++) q.ball(0, k * .5, 0, .34 - k * .04, k % 2 ? '#dff6ff' : '#7fd0ff', { seg: 6 }); }, ax + cos(i * 1.257) * 1.7, 1, az - 7 + sin(i * 1.257) * 1.7, { shadow: false })); let jet = .5;
    const phun = t => jets.forEach((j, i) => { const u = (t * .9 + i / 5) % 1; j.g.position.y = 1 + sin(u * PI) * 5 * jet; j.g.scale.setScalar(.25 + sin(u * PI) * jet); }); W.ticks.add(phun); m.clean(() => W.ticks.delete(phun));
    jet = 1.3; await Promise.all([m.tween(2000, u => { song.g.scale.x = .06 + .94 * u; }), m.say(T.tran)]); jet = .4; m.shot(null); thaw();
    await m.go({ x: ax + 7, z: az + 12 }, { say: T.dan, icon: '🐸', r: 2.6 }); follow = true; await m.go({ x: ax - 8, z: az + 11.5 }, { icon: '🐸', r: 2.4 }); quiet(sit());
    for (const q of Q.slice(0, 3)) { await q(); quiet(sit()); }

    // ===== giữa: chú ếch nơ đỏ nhảy lạc sang công viên
    C.freeze(true); lost.xa = true; m.shot({ x: ax - 7, z: az + 10.5, y: 2.6, yaw: 0, dist: 13, pitch: .3 }); await hop(lost, ax - 7.5, az + 10.5, 0, 450, 1.4); lost.g.rotation.y = 0; lost.busy = true; await m.tween(600, u => { lost.g.scale.y = 1 - .5 * u; }); lost.g.scale.y = 1.25; G.sfx('star');
    m.play('cheer', 900).catch(() => {}); await Promise.all([lost.move(ax - 27, 9, az + 22, 1300, 9), m.say(T.vot)]); at0(lost, ax - 25, 0, az + 25); lost.busy = false; m.shot(null); thaw();
    await m.ride('buggy', { say: T.xe }); await m.go({ x: ax - 24, z: az + 24 }, { icon: '🐸', r: 6 }); quiet(hop(lost, B.x - 21, B.z - 22, 0, 1500, 12)); await m.go({ x: B.x - 21, z: B.z + 5 }, { icon: '🐸', r: 5.5 }); m.unride(); C.freeze(true);
    const vit = C.who('npark'), vx = vit.x, vz = vit.z, dau = 4; m.shot({ x: vx, z: vz, y: 3, yaw: .35, dist: 10, pitch: .22 }); await Promise.all([m.walk(vx + 1.6, vz + 3.6), hop(lost, vx, vz, dau, 1100, 5)]); lost.g.rotation.y = .3; C.player.yaw = PI + .4; G.sfx('pop');
    await m.say(T.vit, 'npark'); lost.sing = true; await m.say(T.sen, 'ech'); lost.sing = false; m.shot(null);
    bx = B.x; bz = B.z; quiet(hop(lost, bx - 8.5, bz + 10.5, 0, 900, 3)); thaw(); await m.say(T.giup); await Q[3]();
    // chở ếch về
    C.freeze(true); await hop(lost, C.player.x, C.player.z, 2.2, 600, 2); lost.g.visible = false; m.carry({ build: frog(COLS[lost.i % 5], true) }); G.sfx('star'); thaw(); await m.ride('buggy', { say: T.ve }); await m.go({ x: ax - 21, z: az + 9 }, { icon: '⛲', r: 5.5 }); m.unride();
    bx = ax; bz = az; m.carry(null); at0(lost, C.player.x, 1.6, C.player.z); lost.g.visible = true; lost.xa = lost.lac = false; quiet(sit());
    for (const q of Q.slice(4)) { await q(); quiet(sit()); }

    // ===== kết: cả đàn ngồi quanh bể nước hát, tượng ếch vàng mọc trên đỉnh đài phun, sen nở dọc suối
    C.freeze(true); m.shot({ x: ax, z: az + 1, y: 3, yaw: 0, dist: 22, pitch: .36 }); await m.walk(ax - 2.4, az + 8.6); C.player.yaw = PI; await Promise.all(frogs.filter(f => f.st === 'wait').map(f => ferry(ax, az + 4.5, f))); await m.nap(1500); frogs.forEach(f => { f.sing = true; });
    const vang = m.prop(q => { q.cyl(0, 0, 0, .9, .3, '#e0a21f', { seg: 16 }); q.at(0, .3, 0, 0, k => { frog('#ffd23f')(k); k.cyl(0, 1.12, .1, .3, .2, '#ff5d5d', { seg: 10 }); }, 1.5); }, ax, 2, az - 7, { shadow: false }); jet = 1.4;
    for (let i = 0; i < 8; i++) { const r = m.prop(q => { leafPad(q); for (let j = 0; j < 8; j++) q.ball(cos(j * .785) * .4, .5, sin(j * .785) * .4, .36, j % 2 ? '#ff9ec4' : '#ff7fb0', { seg: 7, sy: .5, sz: .5, ry: -j * .785, rz: .6 }); q.ball(0, .5, 0, .2, GOLD, { seg: 7 }); }, ax - 12.5 + i * 3.6, 0, az + 3.2 + (i % 2) * 2.3, { s: .01, shadow: false }); quiet(m.tween(900 + i * 150, u => r.g.scale.setScalar(Math.max(.01, u * .85)))); }
    G.sfx('win'); m.play('cheer', 1800).catch(() => {}); await Promise.all([vang.move(ax, 4.9, az - 7, 1200, .5), m.say(T.ca, 'ech')]);
  }

  const lines = h => [story(h), ...Object.values(T), ...Object.values(P), ...RIMES.flatMap(r => [FEAT[r], has(r), hunt(r)]), ...ALL.map(p => p.w)];
  C.mission({ id: 'c_vandai', thay: 'q_vandai', kid: 'bum', area: 'tv', skill: 'tv.vandai', title: 'Người dắt ếch', icon: '🐸', giver: 'thitruong', levels: 3, total: [5, 6, 6], story, end: P.end, steps, lines });
})();


// Nhiệm vụ "Cây bút thần khổng lồ" (thay q_vetheo): bé vác cây bút to hơn người, đi trên nét chấm của tờ giấy khổng lồ, khép hình thì màu tràn vào, giấy tự phóng to từng phần.
// Cục Tẩy mê tranh, ôm bút một cái là hết mực. Bé cưỡi tờ giấy bay tới chỗ bạn Mực xin mực, vẽ xong thì kéo dải giấy cho tranh bật dậy thành vật thật, và Cục Tẩy lần đầu được ôm mà không xoá mất gì.
// Cách chơi: net (đi theo nét), chọn khuôn, xoay đèn chiếu, bắt hình mọc chân, gấp đôi giấy, lật nửa hình, hứng mực, cưỡi giấy bay, kéo dải giấy.
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i), quiet = x => { Promise.resolve(x).catch(() => {}); return x; };
  const RED = '#ff5c6c', SUN = '#ffd23f', ORANGE = '#ff9a3d', LEAF = '#4fc46a', BLUE = '#3f8fff', GO = '#3ddc68', PINK = '#ff9fc8';

  // ---------- kho hình, tranh, nửa đối xứng: chép từ trò cũ (khung 100 x 100, y đi xuống)
  const cir = (x, y, r) => `M${x + r * .71} ${y - r * .71}A${r} ${r} 0 1 0 ${x + r * .72} ${y - r * .7}Z`, box = (x, y, w, h) => `M${x} ${y}V${y + h}H${x + w}V${y}H${x}Z`;
  const SH = {
    tron: { t: 'hình tròn', d: cir(50, 50, 32), why: 'Hình tròn thì cong đều, không có góc.' }, vuong: { t: 'hình vuông', d: box(20, 20, 60, 60), why: 'Hình vuông có bốn cạnh bằng nhau.' },
    tam: { t: 'hình tam giác', d: 'M50 16L16 82H84Z', why: 'Hình tam giác có ba cạnh, ba góc.' }, nhat: { t: 'hình chữ nhật', d: box(10, 28, 80, 44), why: 'Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.' },
    thang: { t: 'nét thẳng' }, cong: { t: 'nét cong' }, cham: { t: 'dấu chấm' },
  };
  const PIC = {
    nha: { t: 'ngôi nhà', parts: [{ s: 'vuong', d: box(26, 42, 48, 48), f: '#ffd98a', t: 'thân nhà' }, { s: 'tam', d: 'M50 10L16 42H84Z', f: '#ff7a5c', t: 'mái nhà' }, { s: 'nhat', d: box(42, 62, 16, 28), f: '#9a6238', t: 'cửa ra vào' }, { s: 'tron', d: cir(86, 14, 9), f: SUN, t: 'mặt trời' }, { s: 'thang', d: 'M6 91H94', t: 'mặt đất' }] },
    kem: { t: 'cây kem', parts: [{ s: 'tam', d: 'M30 48L50 94L70 48Z', f: '#e8b06a', t: 'ốc quế' }, { s: 'tron', d: cir(50, 34, 19), f: '#ffb3d1', t: 'viên kem' }, { s: 'tron', d: cir(50, 9, 6.5), f: RED, t: 'quả anh đào' }, { s: 'thang', d: 'M58 52L42 72', t: 'vân bánh' }, { s: 'cong', d: 'M38 34Q50 48 62 34', t: 'miệng cười' }] },
    ca: { t: 'con cá', parts: [{ s: 'tron', d: cir(44, 54, 27), f: '#ffb347', t: 'thân cá' }, { s: 'tam', d: 'M70 54L94 34V74Z', f: '#ff7a5c', t: 'đuôi cá' }, { s: 'cham', d: 'M32 47v.1', t: 'mắt cá' }, { s: 'cong', d: 'M26 62Q34 70 42 62', t: 'miệng cá' }, { s: 'tron', d: cir(14, 18, 8), f: '#bfe9ff', t: 'bong bóng' }] },
    robot: { t: 'con robot', parts: [{ s: 'vuong', d: box(33, 12, 34, 30), f: '#a9d6ff', t: 'đầu robot', no: 'nhat' }, { s: 'nhat', d: box(22, 46, 56, 32), f: BLUE, t: 'thân robot', no: 'vuong' }, { s: 'tron', d: cir(34, 86, 9), f: SUN, t: 'bánh xe trái' }, { s: 'tron', d: cir(66, 86, 9), f: SUN, t: 'bánh xe phải' }, { s: 'cham', d: 'M43 26v.1', t: 'mắt trái' }, { s: 'cham', d: 'M57 26v.1', t: 'mắt phải' }], ask: [1, 2, 3] },
    tenlua: { t: 'tên lửa', parts: [{ s: 'nhat', d: box(36, 32, 28, 46), f: '#e8ecf6', t: 'thân tên lửa', no: 'vuong' }, { s: 'tam', d: 'M50 6L36 32H64Z', f: RED, t: 'mũi tên lửa' }, { s: 'tron', d: cir(50, 50, 8.5), f: '#7fd3ff', t: 'cửa sổ' }, { s: 'tam', d: 'M36 58L16 82H36Z', f: ORANGE, t: 'cánh trái' }, { s: 'tam', d: 'M64 58L84 82H64Z', f: ORANGE, t: 'cánh phải' }], ask: [1, 2, 3] },
    oto: { t: 'ô tô tải', parts: [{ s: 'nhat', d: box(6, 32, 56, 38), f: LEAF, t: 'thùng xe', no: 'vuong' }, { s: 'vuong', d: box(64, 42, 28, 28), f: RED, t: 'đầu xe', no: 'nhat' }, { s: 'tron', d: cir(24, 76, 10), f: '#6b6485', t: 'bánh sau' }, { s: 'tron', d: cir(76, 76, 10), f: '#6b6485', t: 'bánh trước' }], ask: [0, 1, 2] },
  };
  const SYM = {
    tim: { t: 'trái tim', f: '#ff7a9c', d: 'M50 28Q42 8 26 11Q8 16 11 38Q16 62 50 90' }, thong: { t: 'cây thông', f: LEAF, d: 'M50 8L26 38L39 38L18 64L33 64L10 90L50 90' },
    mat: { t: 'mặt robot', f: '#a9d6ff', d: 'M50 16L22 16L22 36L10 36L10 58L22 58L22 82L50 82' }, buom: { t: 'con bướm', f: '#c9a3ff', d: 'M50 34Q36 6 16 14Q2 26 24 48Q6 60 18 78Q34 90 50 60' },
    lau: { t: 'lâu đài', f: '#ffd98a', d: 'M50 26L36 26L36 40L28 40L28 14L10 14L10 90L50 90' }, ly: { t: 'cái ly', f: '#bfe9ff', d: 'M50 10L20 10L28 54L45 60L45 82L26 90L50 90' },
  };
  const NUM2 = /([\d.]+) ([\d.]+)/g, flip = d => d.replace(NUM2, (_, x, y) => `${100 - x} ${y}`), move = d => d.replace(NUM2, (_, x, y) => `${+x + 48} ${y}`);

  // ---------- câu nói: P, F và các câu ghép là nguyên văn trò cũ; T là câu mới
  const P = {
    dot: 'Con bắt đầu từ chấm xanh.', next: 'Con chọn hình nào để vẽ?', half: 'Hình này mới có một nửa.', which: 'Nửa nào ghép vào thì vừa?', draw: 'Bây giờ con vẽ nửa còn lại nhé.', fold: 'Gấp đôi lại thì hai nửa phải trùng nhau.', same: 'Nửa này quay cùng chiều, nên không trùng.', other: 'Nửa này là của hình khác.', match: 'Hai nửa giống nhau, quay ngược chiều nhau.',
    start: 'Nét này bắt đầu từ chấm xanh.', follow: 'Con đi theo mũi tên nhé.', g1: 'Mình vẽ tranh, mỗi lần một hình thôi.', g2: 'Con đoán xem vẽ tiếp hình nào nhé.', g3: 'Thử thách đây! Mình vẽ nửa còn lại nhé.',
  };
  const T = {
    muc: 'Con đi tới đâu, mực hiện ra tới đó.', lay: 'Con lấy cây bút khổng lồ nhé.', nua: 'Hu hu! Tớ ôm tranh, tranh mất một nửa rồi!', om: 'Đẹp quá! Cho tớ ôm cây bút một cái nào!', het: 'Ơ kìa! Tớ ôm là bút hết mực luôn!',
    xin: 'Bạn Mực có nhiều mực lắm! Mình bay tới xin nhé.', len: 'Con lên tờ giấy bay nhé.', chao: 'Chào cậu! Cậu hứng ba giọt mực của tớ nhé!', day: 'Bút đầy mực rồi! Mình bay về vẽ tiếp nhé.',
    den: 'Con xoay đèn chiếu để đổi hình nhé.', chay: 'Hình mọc chân chạy rồi! Con bắt đúng hình nhé.', lat: 'Con lật và đổi hình cho hai nửa trùng nhau nhé.', chayNua: 'Nửa hình mọc chân chạy rồi! Con bắt đúng nửa nhé.',
    keo: 'Con kéo dải giấy cho tranh bật dậy nhé.', day2: 'Oa! Tranh đứng dậy thật rồi!', so: 'Tớ thích lắm, mà tớ không dám ôm.', omdi: 'Tranh thật rồi, cậu ôm không mất đâu!', duoc: 'Không mất nữa! Tớ được ôm rồi!',
  };
  const cap = s => s[0].toUpperCase() + s.slice(1), what = p => `Mình vẽ ${PIC[p].t} nhé.`, step = p => `Vẽ ${SH[p.s].t} làm ${p.t}.`, need = p => `Mình cần vẽ ${p.t}.`, is = p => `${cap(p.t)} là ${SH[p.s].t}.`, chose = s => `Con chọn ${SH[s].t}.`, done = t => `${cap(t)} xong rồi!`;
  const story = h => [`${h} ơi, hôm nay con làm cây bút thần nhé!`, T.muc], end = 'Cả phòng tranh sống dậy rồi! Cám ơn cây bút thần!';

  // ---------- đường nét: lấy điểm dọc theo nét
  const seen = {}, along = (d, n0) => { const k = d + n0; if (seen[k]) return seen[k]; const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const len = e.getTotalLength(), n = Math.max(1, Math.ceil(len / n0)); return (seen[k] = range(n + 1).map(i => { const q = e.getPointAtLength(len * i / n); return [q.x, q.y]; })); };
  // đa giác để tô: giữ nguyên các góc của nét thẳng
  const poly = d => { const v = /[AQ]/.test(d) ? null : d.match(/[MLHVZ][^MLHVZ]*/g); if (!v) return along(d, 2); let x = 0, y = 0; const r = []; for (const s of v) { const n = (s.slice(1).match(/[\d.]+/g) || []).map(Number); if (s[0] === 'Z') continue; if (s[0] === 'H') x = n[0]; else if (s[0] === 'V') y = n[0]; else [x, y] = n; const l = r[r.length - 1]; if (!l || hyp(l[0] - x, l[1] - y) > .5) r.push([x, y]); } const a = r[0], z = r[r.length - 1]; if (r.length > 3 && hyp(a[0] - z[0], a[1] - z[1]) < .5) r.pop(); return r; };
  const bbox = ps => { const x = ps.map(a => a[0]), y = ps.map(a => a[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };

  // ---------- vật 3D
  const eyes = (p, x, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(x + s * dx, y, z, r, K, { seg: 9, sy: 1.25 }); p.ball(x + s * dx + r * .3, y + r * .5, z + r * .75, r * .38, '#ffffff', { seg: 6 }); } };
  const smile = (p, x, y, z, r, w = .22) => p.raw(new p.T.TorusGeometry(1, w, 5, 12, PI), x, y, z, r, r, r, K, { rz: PI, flat: 1 });
  const slabOf = (p, ps, h, x, y, z, k, color, o = {}) => { const T = p.T, g = new T.ExtrudeGeometry(new T.Shape(ps.map(a => new T.Vector2(a[0], a[1]))), { depth: h, bevelEnabled: !!o.b, bevelThickness: o.b || 0, bevelSize: o.b || 0, bevelSegments: 2 }); p.raw(g, x, y, z, k, k, k, color, o); };
  // khuôn hình dựng đứng, ngả ra sau; legs: mọc chân, có mắt
  const mold = (d, color, o = {}) => p => {
    const ps = poly(d), [x0, y0, x1, y1] = bbox(ps), k = Math.min(2.7 / (x1 - x0), (o.h || 2.3) / (y1 - y0)), h = (y1 - y0) * k, M = p.M, Q = p.T; const c = ps.map(([x, y]) => [x - (x0 + x1) / 2, (y0 + y1) / 2 - y]), up = o.legs ? .75 : .25;
    if (o.legs) for (const s of [-1, 1]) { p.cyl(s * .42, .1, 0, .12, up + .5, K, { seg: 7 }); p.ball(s * .42, .16, .16, .24, RED, { seg: 8, sy: .6, sz: 1.5 }); }
    p.M = M.clone().multiply(new Q.Matrix4().compose(new Q.Vector3(0, up + h / 2, 0), new Q.Quaternion().setFromEuler(new Q.Euler(-.5, 0, 0)), new Q.Vector3(1, 1, 1)));
    slabOf(p, c, .3 / k, 0, 0, -.2, k * 1.07, K, { flat: 1 }); slabOf(p, c, .42 / k, 0, 0, -.2, k * .95, color, { flat: 1 }); if (o.legs) { const mx = c.reduce((s, a) => s + a[0], 0) / c.length * k; eyes(p, mx, .1, .3, .28, .16); } p.M = M;
  };
  const penB = (c, tip) => p => { p.cone(0, .02, 0, .16, .34, tip, { seg: 6, rx: PI }); p.cyl(0, 0, 0, .06, .3, tip, { r2: .17, seg: 6 }); p.cyl(0, .3, 0, .17, .62, '#ffe0b0', { r2: .42, seg: 6 }); p.cyl(0, .92, 0, .42, 3, c, { seg: 6 }); p.cyl(0, 3.92, 0, .44, .3, '#d5dfeb', { seg: 10 }); p.cyl(0, 4.22, 0, .4, .4, PINK, { seg: 10 }); };
  const tayB = p => { p.soft(0, .35, 0, 1.7, 1.9, 1.1, '#fff4f6', { b: .28 }); p.soft(0, .3, 0, 1.82, 1.05, 1.22, BLUE, { b: .12 }); p.box(0, .72, .62, 1.84, .2, .03, '#ffffff', { flat: 1 }); eyes(p, 0, 1.75, .5, .32, .15); smile(p, 0, 1.5, .56, .17); for (const s of [-1, 1]) { p.ball(s * .56, 1.55, .48, .13, PINK, { seg: 7, sz: .5 }); p.cyl(s * .4, 0, 0, .13, .45, K, { seg: 7 }); p.ball(s * .4, .1, .14, .22, K, { seg: 8, sy: .6, sz: 1.4 }); p.cyl(s * .9, 1.15, .1, .1, .95, '#fff4f6', { seg: 7, rz: -s * .9, rx: .5 }); p.ball(s * 1.6, 1.72, .5, .17, '#fff4f6', { seg: 7 }); } };
  const mucB = p => {                                                      // bạn Mực ngồi trong chậu nước
    p.cyl(0, 0, 0, 2.1, 1.35, '#ffd97a', { r2: 2.5, seg: 20, open: 1 }); p.ring(0, 1.35, 0, 2.5, .16, ORANGE, { rx: PI / 2, seg: 22 }); p.cyl(0, 1.1, 0, 2.35, .08, '#7fd3ff', { seg: 20, flat: 1 });
    p.ball(0, 1.9, 0, 1.05, '#ff8fb5', { seg: 16, sy: .9 }); p.cyl(0, 2.1, -.1, 1, 1.9, '#ff8fb5', { r2: .12, seg: 16 }); for (const s of [-1, 1]) { p.cone(s * .5, 3.2, -.1, .62, .9, '#ff6f9f', { seg: 4, rz: -s * 1.1 }); }
    eyes(p, 0, 2.15, .86, .42, .2); smile(p, 0, 1.75, 1, .22); for (const i of range(6)) { const a = -1.4 + i * .56; p.ball(sin(a) * 2, 1.55, cos(a) * 2, .22, '#ff8fb5', { seg: 8, sy: 1.7, rx: -.4 }); p.ball(sin(a) * 2.35, 1.35, cos(a) * 2.35, .2, '#ff6f9f', { seg: 7 }); }
  };
  const dropB = p => { p.ball(0, .72, 0, .52, K, { seg: 12 }); p.cone(0, .92, 0, .44, .95, K, { seg: 12 }); p.ball(-.18, .85, .42, .13, '#ffffff', { seg: 7 }); };
  const heartB = p => { for (const s of [-1, 1]) p.ball(s * .2, .2, 0, .27, RED, { seg: 9 }); p.cone(0, .12, 0, .42, .62, RED, { seg: 10, rx: PI }); };
  // bức tranh khi bật dậy: đơn vị là khung 100, gốc ở giữa đáy. X(x) Y(y) đổi từ toạ độ tranh
  const X = x => x - 50, Y = y => 92 - y, wheel = (p, x, y, z, r, c) => { p.cyl(X(x), Y(y), z - 5, r, 10, K, { rx: PI / 2, seg: 16 }); p.cyl(X(x), Y(y), z - 5.6, r * .55, 11.2, c, { rx: PI / 2, seg: 10 }); };
  const OBJ = {
    nha: p => { p.box(0, 0, 0, 100, 1.6, 52, '#7ed36c'); p.box(0, 1, 0, 48, 49, 38, '#ffd98a'); p.roof(0, 50, 0, 68, 32, 46, '#ff7a5c'); p.box(0, 1, 18.6, 16, 28, 2, '#9a6238'); p.ball(5, 14, 21, 1.4, SUN, { seg: 6 }); eyes(p, 0, 40, 19, 11, 3); smile(p, 0, 36.5, 19.6, 3.4); p.ball(38, 78, 0, 9, SUN, { seg: 14 }); for (const i of range(8)) p.cone(38 + cos(i * PI / 4) * 11, 78 + sin(i * PI / 4) * 11, 0, 2.4, 5, ORANGE, { seg: 6, rz: i * PI / 4 - PI / 2 }); p.box(17, 60, -8, 7, 22, 7, '#c9603f'); },
    kem: p => { p.cyl(0, 0, 0, 1, 45, '#e8b06a', { r2: 20, seg: 20 }); for (const i of range(3)) p.ring(0, 14 + i * 12, 0, 6.6 + i * 5.2, .9, '#c98a4b', { rx: PI / 2, seg: 20 }); p.cyl(0, 0, 0, 13, 7, '#ffffff', { r2: 9, seg: 18 }); p.ball(0, 58, 0, 21, '#ffb3d1', { seg: 20 }); for (const i of range(9)) p.ball(cos(i * .7) * 18, 45, sin(i * .7) * 18, 5.5, '#ffb3d1', { seg: 8 }); p.ball(0, 82, 0, 6.8, RED, { seg: 12 }); p.cyl(0, 87, 0, .7, 8, '#4aa84e', { seg: 5, rz: -.3 }); eyes(p, 0, 63, 19, 7.5, 2.6); smile(p, 0, 57, 20.4, 5); },
    ca: p => { p.ball(-6, 38, 0, 27, '#ffb347', { seg: 20, sz: .62 }); p.at(20, 38, 0, 0, q => slabOf(q, [[0, 0], [24, 20], [24, -20]], 7, 0, 0, -3.5, 1, '#ff7a5c', { b: 1.5 })); p.ball(-18, 45, 13, 4.6, '#ffffff', { seg: 10 }); p.ball(-18.6, 45, 16.6, 2.6, K, { seg: 8 }); smile(p, -16, 33, 15.4, 6.5, .18); for (const x of [-2, 6]) for (const y of [32, 43]) p.ball(x, y, 14, 3.4, '#ff9a3d', { seg: 8, sz: .5 }); p.cone(-6, 60, 0, 9, 13, '#ff7a5c', { seg: 4, rz: -.4 }); p.ball(-36, 74, 0, 8, '#bfe9ff', { seg: 12 }); p.ball(-38, 77, 6, 2, '#ffffff', { seg: 6 }); p.ball(-27, 86, 0, 4, '#bfe9ff', { seg: 9 }); },
    robot: p => { p.soft(0, 50, 0, 34, 30, 26, '#a9d6ff', { b: 4 }); p.cyl(0, 44, 0, 6, 8, '#7f8ea3', { seg: 10 }); p.soft(0, 14, 0, 56, 32, 30, BLUE, { b: 4 }); for (const s of [-1, 1]) { for (const z of [-12, 12]) wheel(p, 50 + s * 16, 83, z, 9, SUN); p.ball(s * 7, 66, 13, 3.4, K, { seg: 10 }); p.ball(s * 7 + 1, 67.4, 15.6, 1.2, '#ffffff', { seg: 6 }); p.cyl(s * 28, 34, 0, 4, 18, '#7f8ea3', { rz: -s * 1.1, seg: 9 }); p.ball(s * 45, 42, 0, 6, SUN, { seg: 10 }); } smile(p, 0, 60, 13.4, 5); p.cyl(0, 80, 0, 1.2, 8, K, { seg: 6 }); p.ball(0, 90, 0, 3.6, RED, { seg: 9 }); p.box(0, 24, 15.2, 26, 12, 1, '#ffffff'); for (const i of [0, 1, 2]) p.ball(-7 + i * 7, 30, 16.6, 2.2, [RED, SUN, LEAF][i], { seg: 8 }); },
    tenlua: p => { p.cyl(0, 14, 0, 12, 46, '#e8ecf6', { r2: 14, seg: 20 }); p.cone(0, 60, 0, 14.2, 26, RED, { seg: 20 }); p.cyl(0, 42, 11, 8.5, 5, K, { rx: PI / 2, seg: 18 }); p.cyl(0, 42, 11.6, 6.8, 5, '#7fd3ff', { rx: PI / 2, seg: 18, flat: 1 }); p.cyl(0, 6, 0, 10, 8, '#6b6485', { r2: 8, seg: 14 }); for (const a of [0, PI / 2, PI, -PI / 2]) p.at(0, 0, 0, a, q => slabOf(q, [[12, 34], [34, 4], [12, 12]], 4, 0, 0, -2, 1, ORANGE, { b: .8 })); eyes(p, 0, 43.5, 16, 2.8, 1.2); smile(p, 0, 41, 16.6, 2); },
    oto: p => { p.soft(-16, 22, 0, 56, 38, 34, LEAF, { b: 3 }); p.soft(28, 22, 0, 28, 28, 30, RED, { b: 4 }); p.box(1, 17, 0, 82, 6, 26, K); for (const x of [24, 76]) for (const z of [-14, 14]) wheel(p, x, 81, z, 10, '#cfc8e6'); p.box(31, 34, 15.4, 14, 11, 1, '#d6f4ff'); p.ball(42, 30, 9, 3, SUN, { seg: 8 }); p.ball(42, 30, -9, 3, SUN, { seg: 8 }); eyes(p, -16, 44, 17, 8, 3); smile(p, -16, 39, 17.6, 4.5); },
  };
  const full = k => { const l = poly(SYM[k].d); return [...l, ...l.slice(1, -1).reverse().map(([x, y]) => [100 - x, y])]; };
  const EXTRA = {
    tim: p => { eyes(p, 0, 56, 8, 11, 4); smile(p, 0, 48, 9, 6.5); }, thong: p => { p.box(0, 0, 0, 12, 5, 12, '#9a6238'); p.ball(0, 88, 0, 6, SUN, { seg: 8 }); for (const [x, y, c] of [[-8, 60, RED], [9, 52, SUN], [-18, 36, BLUE], [16, 34, RED], [-24, 10, SUN], [0, 12, PINK], [24, 11, BLUE]]) p.ball(x, y, 9, 3.6, c, { seg: 8 }); eyes(p, 0, 40, 8.6, 6, 2.6); smile(p, 0, 34.5, 9, 4); },
    mat: p => { eyes(p, 0, 50, 8.6, 13, 5); smile(p, 0, 32, 9, 9, .16); p.cyl(0, 76, 0, 1.4, 8, K, { seg: 6 }); p.ball(0, 87, 0, 4.6, RED, { seg: 9 }); }, buom: p => { p.ball(0, 46, 4, 5.4, K, { seg: 10, sy: 5.2 }); p.ball(0, 74, 6, 8, K, { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * 3.2, 75, 13, 2.6, '#ffffff', { seg: 8 }); p.ball(s * 3.2, 75, 15, 1.4, K, { seg: 7 }); p.cyl(s * 3, 80, 6, .8, 12, K, { seg: 5, rz: -s * .5 }); p.ball(s * 9, 91, 6, 2.2, SUN, { seg: 7 }); p.ball(s * 28, 62, 7, 6.5, SUN, { seg: 9, sz: .5 }); p.ball(s * 26, 26, 7, 5, PINK, { seg: 9, sz: .5 }); } },
    lau: p => { p.box(0, 2, 7, 20, 24, 3, '#9a6238'); for (const s of [-1, 1]) { p.box(s * 31, 46, 8, 7, 11, 2, BLUE); p.cyl(s * 31, 78, 0, .9, 14, K, { seg: 5 }); p.at(s * 31, 85, 0, 0, q => slabOf(q, [[0, 0], [11, 3.5], [0, 7]], 1, 0, 0, 0, 1, RED)); } eyes(p, 0, 46, 8.6, 6, 2.8); smile(p, 0, 40, 9, 4); },
    ly: p => { p.cyl(9, 60, 0, 2, 38, RED, { seg: 8, rz: -.25 }); eyes(p, 0, 60, 8.6, 9, 3); smile(p, 0, 53, 9, 5); for (const [x, y] of [[-14, 72], [12, 45], [-5, 42]]) p.ball(x, y, 8, 2.6, '#ffffff', { seg: 7 }); },
  };
  for (const k of Object.keys(SYM)) OBJ[k] = p => { slabOf(p, full(k).map(([x, y]) => [X(x), Y(y)]), 9, 0, 0, -4.5, 1, SYM[k].f, { b: 3.2 }); EXTRA[k](p); };
  const MOVE = {                                                             // mỗi vật sống theo kiểu riêng; g đứng ở b, t là giây
    ca: (g, b, t) => { g.position.set(b.x + sin(t * .9) * 2, b.y + 1 + sin(t * 2) * .35, b.z); g.rotation.y = sin(t * 5) * .12; }, tenlua: (g, b, t) => { g.position.y = b.y + (1 - cos(t * 1.1)) * 1.3; g.rotation.y = t * .5; }, oto: (g, b, t) => { g.position.set(b.x + sin(t * .9) * 2.4, b.y + Math.abs(sin(t * 11)) * .05, b.z); g.rotation.z = cos(t * .9) * .03; },
    robot: (g, b, t) => { g.position.x = b.x + sin(t * 1.4) * 1.6; g.rotation.z = sin(t * 4) * .05; }, buom: (g, b, t) => { g.position.y = b.y + .9 + sin(t * 2) * .5; g.rotation.y = sin(t * 7) * .5; }, _: (g, b, t) => { const s = sin(t * 5) * .035; g.scale.set(b.s * (1 - s), b.s * (1 + s), b.s * (1 - s)); g.rotation.z = sin(t * 2.5) * .04; },
  };

  // tờ giấy bay: "xe" riêng của nhiệm vụ, không nằm trong gara
  C.car({ id: 'giaybay', name: 'Tờ giấy bay', icon: '📄', speed: 19, seat: [0, .5, .7], seat2: [0, .5, -1], build(p) {
    const T = p.T, g = new T.PlaneGeometry(2.6, 4.4, 4, 8).rotateX(-PI / 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const z = a.getZ(i), x = a.getX(i); a.setY(i, .36 + sin(z * 1.7) * .13 + (z > 1.6 ? (z - 1.6) * .8 : 0) + Math.abs(x) * .06); } g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, '#fffdf4', { flat: 1 }); const h = g.clone(); h.setIndex([...g.index.array].reverse()); p.raw(h, 0, -.05, 0, 1, 1, 1, '#d8cdb4', { flat: 1 });
    for (const [z, c] of [[-1.5, RED], [-.5, SUN], [.5, BLUE]]) p.box(0, .38 + sin(z * 1.7) * .13, z, 1.9, .05, .16, c, { flat: 1 }); } });

  async function steps(m, lv) {
    const H = window.THREE, W = C.W, B = C.blocks.art, L = C.player, ax = B.x, bz = B.z, cz = bz + 6.9, PW = 8.5, TOP = bz + .3, BOT = bz + 13.5, tele = C.auto && C.auto !== 'walk', own = [];
    const tick = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; }, loose = () => { while (L.frozen) C.freeze(false); }, V = (x, y, z) => new H.Vector3(x, y, z);
    const last = G.LS.get('city_c_vetheo', {}), AT = { x: ax, z: bz + 13.1 }, back = h => (tele ? (C.tp(h.x, h.z), m.nap(20)) : m.walk(h.x, h.z)), HOME = { x: ax, z: bz + 14.6 };
    // ===== TỜ GIẤY: mọi nét nằm trong nhóm `to` (toạ độ tranh), phóng to thu nhỏ được; ngoài mép giấy thì bị cắt
    const R = C.R3, clip0 = R.localClippingEnabled; R.localClippingEnabled = true; m.clean(() => { R.localClippingEnabled = clip0; own.forEach(o => o.dispose()); });
    const planes = [new H.Plane(V(1, 0, 0), PW - ax), new H.Plane(V(-1, 0, 0), PW + ax), new H.Plane(V(0, 0, 1), -TOP), new H.Plane(V(0, 0, -1), BOT)], mats = {};
    const mat = (c, o = 1, cut = true) => { const k = c + o + cut; if (!mats[k]) { mats[k] = new H.MeshBasicMaterial({ color: c, side: H.DoubleSide, transparent: o < 1, opacity: o, depthWrite: o === 1, clippingPlanes: cut ? planes : null }); own.push(mats[k]); } return mats[k]; };
    m.prop(p => { p.box(0, -.05, 0, PW * 2 + .5, .12, BOT - TOP + .5, K); p.box(0, -.04, 0, PW * 2, .14, BOT - TOP, '#fffdf4', { flat: 1 }); for (const s of [-1, 1]) for (const z of [-5.4, 5.4]) p.cyl(s * (PW - .5), .08, z * 1.12, .22, .1, RED, { seg: 10 }); }, ax, -.02, (TOP + BOT) / 2, { shadow: false });
    const to = new H.Group(); C.scene.add(to); m.clean(() => C.scene.remove(to)); let vw = { k: .075, x: ax, z: cz };
    const setV = v => { vw = v; to.scale.setScalar(v.k); to.position.set(v.x, .27, v.z); }; setV(vw);
    const view = async (v, ms = 600) => { const a = vw; if (hyp(a.x - v.x, a.z - v.z) + Math.abs(a.k - v.k) * 50 < .1) return setV(v); await m.tween(ms, u => setV({ k: a.k + (v.k - a.k) * u, x: a.x + (v.x - a.x) * u, z: a.z + (v.z - a.z) * u })); setV(v); };
    const REST = { k: .085, x: ax, z: cz }, NORTH = { k: .062, x: ax, z: bz + 3.7 }, MID = { k: .077, x: ax, z: bz + 4.5 }, wx = x => vw.x + (x - 50) * vw.k, wz = y => vw.z + (y - 50) * vw.k;
    const mesh = (g, mt, on = to) => { own.push(g); const o = new H.Mesh(g, mt); o.frustumCulled = false; on.add(o); return o; };
    // nét mực: dải dày, đầu tròn, hiện dần theo số điểm
    const ink = (ps, w, c, y, on = to, op = 1) => {
      const A = [], I = [], N = 10; ps.forEach(([x, z], i) => { const q = ps[Math.max(0, i - 1)], dx = x - q[0], dz = z - q[1], d = hyp(dx, dz) || 1, nx = -dz / d * w / 2, nz = dx / d * w / 2, b = A.length / 3; for (const [u, v] of [[q[0] + nx, q[1] + nz], [q[0] - nx, q[1] - nz], [x + nx, z + nz], [x - nx, z - nz], [x, z]]) A.push(u - 50, y, v - 50); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); for (let j = 0; j < N; j++) { const a = j / N * 2 * PI; A.push(x + cos(a) * w / 2 - 50, y, z + sin(a) * w / 2 - 50); I.push(b + 4, b + 5 + j, b + 5 + (j + 1) % N); } });
      const g = new H.BufferGeometry(); g.setAttribute('position', new H.Float32BufferAttribute(A, 3)); g.setIndex(I); const o = mesh(g, mat(c, op), on); o.set = n => g.setDrawRange(0, n * 36); return o;
    };
    // mảng màu; tran(u): màu loang từ giữa hình ra tới nét
    const area = (d, c, y, on = to, op = 1) => { const ps = poly(d), fine = []; ps.forEach((a, i) => { const b = ps[(i + 1) % ps.length], n = Math.max(1, Math.round(hyp(b[0] - a[0], b[1] - a[1]) / 3)); for (let j = 0; j < n; j++) fine.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); });
      const g = new H.ShapeGeometry(new H.Shape(fine.map(([x, z]) => new H.Vector2(x - 50, 50 - z)))).rotateX(-PI / 2).translate(0, y, 0), a = g.attributes.position, o0 = a.array.slice(), o = mesh(g, mat(c, op), on); let mx = 0, mz = 0; for (let i = 0; i < a.count; i++) { mx += o0[i * 3] / a.count; mz += o0[i * 3 + 2] / a.count; } let far = 0; for (let i = 0; i < a.count; i++) far = Math.max(far, hyp(o0[i * 3] - mx, o0[i * 3 + 2] - mz));
      o.tran = u => { const r = u * far; for (let i = 0; i < a.count; i++) { const x = o0[i * 3] - mx, z = o0[i * 3 + 2] - mz, q = Math.min(1, r / (hyp(x, z) || 1)); a.setX(i, mx + x * q); a.setZ(i, mz + z * q); } a.needsUpdate = true; }; return o; };
    let lay = 0; const wipe = () => { to.clear(); lay = 0; }, up = () => (lay += .09);
    const draw = p => { const y = up(); if (p.f) area(p.d, p.f, y); if (p.s === 'cham') ink([along(p.d, 2)[0]], 7, K, y + .05); else ink(closed(p.d), 3.2, K, y + .05); };
    const closed = d => { const a = along(d, 1.6); return /Z$/.test(d) ? [...a, a[0]] : a; };

    // ===== CÂY BÚT: đi cạnh bé, ngòi chạm giấy
    let pen = null, full1 = true, held = false; const pens = [m.prop(penB(RED, K), ax, 0, cz, { sr: .5 }), m.prop(penB('#f4eee6', '#ffffff'), ax, 0, cz, { sr: .5 })]; pen = v => { full1 = v; pens[0].g.visible = v; pens[1].g.visible = !v; }; pen(true);
    const park = () => { held = false; pens[0].g.position.set(ax + 9.9, .2, bz + 5); pens[0].g.rotation.set(0, 0, 0); }; let wob = 0; tick((t, dt) => { if (!held) return; const mv = L.v > 1 ? 1 : 0; wob += dt * (4 + mv * 10); const r = L.yaw + PI / 2, g = pens[full1 ? 0 : 1].g; g.visible = !L.car; pens[full1 ? 1 : 0].g.visible = false; g.position.set(L.x - sin(r) * .95, .2 + C.hero.a.root.position.y - .14, L.z - cos(r) * .95); g.rotation.set(sin(wob) * .1 * (.3 + mv), 0, .2 + cos(wob) * .1 * mv); });
    // cục Tẩy: đi lạch bạch
    const tay = m.prop(tayB, ax - 20, 0, cz, { sr: 1 }); tay.g.visible = false; let bob = true, ai = ''; const nhun = (t, w) => (ai === w ? Math.abs(sin(t * 10)) * .14 : 0), noi = async (t, w) => { ai = w; try { await m.say(t, w); } finally { ai = ''; } }; tick(t => { if (bob) { tay.g.rotation.z = sin(t * 9) * .05; tay.g.scale.y = 1 + nhun(t, 'tay'); } });
    const seat2 = { x: ax - 10.6, z: bz + 8 };

    // ===== ĐI THEO NÉT. q: { key, label, skill, d, f, s, ask, after, mirror, dots }
    async function net(q) {
      const cham = q.s === 'cham', path = cham ? [along(q.d, 2)[0]] : closed(q.d), bb = bbox(path), bw = Math.max(4, bb[2] - bb[0]), bh = Math.max(4, bb[3] - bb[1]), k = q.view ? q.view.k : cham ? .2 : Math.min(12 / bw, 8.6 / bh, q.f ? .33 : .42), Vt = q.view || { k, x: ax - ((bb[0] + bb[2]) / 2 - 50) * k, z: cz - .3 - ((bb[1] + bb[3]) / 2 - 50) * k };
      m.track({ key: q.key, label: q.label, skill: q.skill || 've.hinh' }); held = true; await m.stage({ at: { x: ax, z: cz }, shot: { x: ax, z: cz + .5, y: 0, yaw: 0, dist: 20.5, pitch: 1.1 } }, { n: 3 }); C.pal.spot = { x: ax + 10, z: bz + 12.4 };
      const said = quiet(q.ask(false)); await view(Vt); const w = path.map(([x, y]) => ({ x: wx(x), z: wz(y) })), end1 = w.length - 1, y = up(), dl = [0]; for (let i = 1; i <= end1; i++) dl.push(dl[i - 1] + hyp(w[i].x - w[i - 1].x, w[i].z - w[i - 1].z)); const len = dl[end1];
      // nét chấm và mũi tên chỉ chiều
      const guide = new H.Group(); to.add(guide); let nx = 0; if (!q.dots && !cham) ink(path, 1.15 / vw.k, '#e9e1f4', y - .03, guide);
      for (let i = 0; i <= end1; i++) if (dl[i] >= nx && !cham) { nx += .82; ink([path[i]], .34 / vw.k, '#8d80ab', y - .02, guide); }
      const ar = new H.Shape([[-.5, -.42], [.55, 0], [-.5, .42], [-.18, 0]].map(a => new H.Vector2(...a))); for (let s = 1.9; s < len - 1.2; s += q.dots ? 4.2 : 2.9) { const i = dl.findIndex(v => v >= s), a = path[i], b = path[Math.min(end1, i + 1)], c = path[Math.max(0, i - 1)], g = new H.ShapeGeometry(ar).rotateX(-PI / 2); const o = mesh(g, mat(ORANGE), guide); o.position.set(a[0] - 50, y + .02, a[1] - 50); o.rotation.y = -Math.atan2(b[1] - c[1], b[0] - c[0]); o.scale.setScalar(1.05 / vw.k); }
      // chấm bắt đầu: xanh là đúng
      const rr = cham ? 1.25 : 1, far = cham ? [[50 - 22, 50], [50 + 18, 60]].filter(a => hyp(a[0] - path[0][0], a[1] - path[0][1]) > 16) : [.5, .72, .3].map(u => path[dl.findIndex(v => v >= len * u)]), hy = .14 + (y + .08) * vw.k, dotB = c => p => { p.cyl(0, hy, 0, rr * 1.12, .07, K, { seg: 20, flat: 1 }); p.cyl(0, hy + .03, 0, rr, .08, c, { seg: 20, flat: 1 }); p.cyl(0, hy + .06, 0, rr * .42, .08, '#ffffff', { seg: 14, flat: 1 }); };
      const bad = []; for (const a of far) { const o = { x: wx(a[0]), z: wz(a[1]) }; if (bad.length < (lv > 1 && !cham ? 2 : 1) && [w[0], ...bad].every(b => hyp(b.x - o.x, b.z - o.z) > 2.9)) bad.push(o); }
      if (!bad.length) { const e = w[end1]; if (hyp(e.x - w[0].x, e.z - w[0].z) > 2.6) bad.push(e); }
      const D = [{ ok: true, ...w[0], c: GO }, ...bad.map((b, i) => ({ ok: false, ...b, c: [ORANGE, PINK][i] }))].map((o, i) => { const t = m.station({ pad: false, build: dotB(o.c), ok: o.ok }, o.x, o.z, i); t.r = 1.55; return t; }), right = D[0], all = () => D;
      await Promise.all([back(HOME), said]); let tries = 0, guided = false; const ask = () => q.ask(true); D.forEach(t => { t.armed = false; }); loose();
      const wig = t => quiet(m.tween(450, u => { t.pad.g.position.x = t.x + sin(u * 22) * .3 * (1 - u); }));
      right.cls('glow', true);
      for (;;) {
        const t = await m.step(all, { bot: l => (C.auto === 'wrong' && tries < 2 && l.find(o => !o.o.ok && !o.armed)) || right, nag: () => ask().catch(() => {}) }); if (t === right) break; t.armed = true; if (guided) { wig(t); G.sfx('wrong'); continue; }
        tries++; C.freeze(true); wig(t); await m.oops(); await m.say(P.start); if (tries > 1) { guided = true; C.trailTo(right); await m.say(m.T.glow); } loose();
      }
      C.trailTo(null); D.forEach(t => t.kill()); G.sfx('star'); const mark = ink(path, cham ? 7 : 3.2, K, y + .05), twin = q.mirror && [ink(q.mirror, 3.8, SUN, y + .07)];
      if (cham) { mark.set(0); if (!tele) await m.walk(w[0].x, w[0].z); C.jump(); await m.nap(380); mark.set(1); G.sfx('pop'); const s = range(7).map(i => ink([[path[0][0] + cos(i * .9) * (6 + i % 3 * 2), path[0][1] + sin(i * .9) * (6 + i % 3 * 2)]], 1.6 + i % 3, K, y + .05)); await m.nap(420); s.forEach(o => to.remove(o)); }
      else { mark.set(1); await walkOn(w, dl, i => { mark.set(i + 1); if (twin) twin[0].set(i + 1); }, q); }
      to.remove(guide); if (twin) to.remove(twin[0]); C.freeze(true); if (q.f) { const f = area(q.d, q.f, y); f.tran(0); G.sfx('pop'); await m.tween(750, u => f.tran(u)); }
      await Promise.all([m.good(), view(REST, 700)]); if (q.after) await q.after(); m.unstage(); return m.score(tries === 0);
    }
    // bộ dò dễ tính: lấy điểm trên nét gần bé nhất trong một đoạn ngắn phía trước, lệch tới gần 2 bước vẫn nhận.
    // Chạm ghim đỏ (hoặc chỗ nào quanh đó) thì bé tự đi dọc nét tới ghim; đứng lâu quá thì bé cũng tự đi tiếp.
    function walkOn(w, dl, show, q) {
      const end1 = w.length - 1, len = dl[end1], way = []; let acc = 0, s0 = 0; for (let i = 1; i < end1; i++) { const a = Math.atan2(w[i].x - w[i - 1].x, w[i].z - w[i - 1].z), b = Math.atan2(w[i + 1].x - w[i].x, w[i + 1].z - w[i].z); acc += Math.abs(((b - a + PI * 3) % (2 * PI)) - PI); if ((acc > 1.1 || dl[i] - s0 > 7) && dl[i] - s0 > 1.6 && len - dl[i] > 1.6) { way.push(i); acc = 0; s0 = dl[i]; } } way.push(end1);
      const pin = m.prop(p => { p.cone(0, .05, 0, .16, 1.1, '#d5dfeb', { seg: 8, rx: 0 }); p.cyl(0, .1, 0, .05, 1.1, '#aab9cb', { seg: 6 }); p.ball(0, 1.35, 0, .42, RED, { seg: 12 }); p.ball(-.14, 1.5, .3, .11, '#ffffff', { seg: 6 }); }, w[way[0]].x, 0, w[way[0]].z, { sr: .5 });
      const ghost = q.mirror ? m.prop(penB('#ffe9a8', SUN), 2 * ax - L.x, 0, L.z, { sr: .5, s: .9 }) : null; let i = 0, wi = 0, idle = C.now, nag = 0, wrongWay = 0, led = false; const goal = () => w[way[wi]];
      const go = () => { const pts = []; for (let j = i + 1; j < way[wi]; j += 2) pts.push({ x: w[j].x, z: w[j].z }); pts.push({ ...goal() }); C.halt(); if (hyp(L.x - w[i].x, L.z - w[i].z) > 2.2) pts.unshift({ x: w[i].x, z: w[i].z }); L.path = { pts, res: null, force: false, near: .3, t: 0 }; };
      W.taps = [{ net: true, get x() { return goal().x; }, get z() { return goal().z; }, h: .9, px: 130, fn: () => { G.sfx('tap'); go(); } }];
      return m.guard(new Promise(res => {
        const stop = () => { W.ticks.delete(f); res(); }, f = now => {
          if (tele) { const a = w[Math.min(end1, i + 3)]; L.x = a.x; L.z = a.z; } else if (C.auto && !L.path) go();
          let j = i, best = 1.95; for (let n = i; n <= end1 && dl[n] - dl[i] < 2.4; n++) { const d = hyp(L.x - w[n].x, L.z - w[n].z); if (d <= best + 1e-6) { best = d; j = n; } } if (len - dl[j] < 1.1 && hyp(L.x - w[end1].x, L.z - w[end1].z) < 1.5) j = end1; if (hyp(L.x - goal().x, L.z - goal().z) < 1.1) j = Math.max(j, way[wi]);
          if (j > i) { i = j; show(i); idle = now; wrongWay = 0; if (led) led = C.trailTo(null); } while (wi < way.length - 1 && dl[way[wi]] - dl[i] < .7) { const run = L.path && !L.path.force && L.path.pts.length < 3; wi++; if (run && C.auto === 'walk') go(); }
          const a = goal(), g = pin.g; g.position.set(a.x, .14 + Math.abs(sin(now * 5)) * .35, a.z); if (ghost) { ghost.g.position.set(2 * ax - w[i].x, .2, w[i].z); ghost.g.rotation.z = -.2 - sin(now * 12) * .08; }
          if (i >= end1) return stop(); const off = hyp(L.x - w[i].x, L.z - w[i].z); if (off > 3 && L.v > 1) wrongWay += .02;
          if ((now - idle > 8 || wrongWay > 1.2) && !G.isSpeaking()) { idle = now; wrongWay = 0; nag++; quiet(m.say(P.follow)); led = true; C.trailTo(off > 2.2 ? w[i] : goal()); if (nag > 2) go(); }
        }; W.ticks.add(f); m.clean(stop);
      })).then(() => { W.taps = null; C.trailTo(null); pin.remove(); if (ghost) ghost.remove(); C.halt(); });
    }

    // ===== HÌNH CÒN THIẾU: bóng mờ và dấu hỏi trên tranh
    const hole = (p, q) => { const y = lay + .04, o = area(p.d, '#ffe9a0', y), bb = bbox(poly(p.d)), l = q && m.label('<div class="CT-c item bare" style="font-size:40px;color:#ff7a2f">?</div>', () => ({ x: wx((bb[0] + bb[2]) / 2), y: .3, z: wz((bb[1] + bb[3]) / 2) + .7 }), { far: 300, max: 1 }); return { remove() { to.remove(o); if (l) l.remove(); }, x: () => wx((bb[0] + bb[2]) / 2), z: () => wz((bb[1] + bb[3]) / 2) }; };
    const PICK = { x: ax, z: bz + 10.7, y: .6, yaw: 0, dist: 23.5, pitch: .86 }, fly = (d, c, from, h) => { const t = m.prop(mold(d, c), from.x, .3, from.z, { shadow: false }); return t.move(h.x(), .2, h.z(), 650, 2).then(() => { G.sfx('pop'); t.remove(); }); };
    const pick = async (id, i, kind, first) => {
      const p = PIC[id].parts[i], bads = G.shuffle(['tron', 'vuong', 'tam', 'nhat'].filter(s => s !== p.s && s !== p.no)).slice(0, 2), key = `chon-${id}-${i}`, label = `${cap(p.t)} là hình gì`, h = hole(p, kind !== 'make'); quiet(view(kind === 'make' ? MID : NORTH)); park();
      const explain = o => [chose(o.s), SH[o.s].why, is(p)], ask = extra => () => m.say([...(first ? [what(id)] : []), need(p), extra]), after = async o => { await fly(SH[p.s].d, p.f, o || L, h); await m.say(is(p)); };
      if (kind === 'choose') await m.choose({ key, label, at: AT, shot: PICK, options: [p.s, ...bads].map(s => ({ s, ok: s === p.s, build: mold(SH[s].d, p.f) })), ask: ask(P.next), explain, brief: () => is(p), after: () => after() });
      else if (kind === 'chase') {
        const ss = G.shuffle([p.s, ...bads]), sp = [-6, 0, 6].map((x, j) => ({ x: ax + x, z: bz + 11 - (j === 1 ? .4 : 0) })), off = tick(t => { for (const s of W.pads) if (s.o.run != null && !L.frozen) { const a = sp[s.o.run]; s.to(a.x + sin(t * 1.1 + s.o.run * 2) * 1.1, a.z + cos(t * 1.7 + s.o.run) * .5); s.pad.g.rotation.z = sin(t * 9 + s.o.run) * .08; } });
        await m.collect({ key, label, at: AT, shot: PICK, spots: sp, items: ss.map((s, n) => ({ s, run: n, ok: s === p.s, build: mold(SH[s].d, p.f, { legs: 1 }) })), ask: a => m.say(a ? [need(p), P.next] : [need(p), T.chay]), explain, brief: () => is(p), found: async () => { off(); await after(); } });
      } else {
        const ss = G.shuffle([p.s, ...bads]); while (ss[0] === p.s) ss.push(ss.shift()); let n = 0, img = null, nut = null; const bb = bbox(poly(p.d)), mx = (bb[0] + bb[2]) / 2, my = (bb[1] + bb[3]) / 2, k = Math.max(bb[2] - bb[0], bb[3] - bb[1]) / 60, lamp = m.prop(q => { q.cyl(0, 0, 0, .5, .3, K, { seg: 10 }); q.cyl(0, .3, 0, .12, 1.7, '#7f8ea3', { seg: 7 }); q.at(0, 2, 0, PI / 2, r => { r.cyl(0, .1, -.5, .5, 1, BLUE, { rx: PI / 2 + .3, r2: .75, seg: 12 }); r.ball(0, -.1, .55, .6, '#fff3a0', { seg: 10, sz: .4 }); }); }, ax - 7.4, 0, bz + 2);
        const beam = mesh(new H.BufferGeometry(), mat('#fff3a0', .5)), show = () => { if (img) to.remove(img); const s = ss[n]; img = new H.Group(); to.add(img); const f = area(s === p.s ? p.d : SH[s].d, '#ffb52e', lay + .1, img, .82); if (s !== p.s) { f.scale.set(k, 1, k); f.position.set(mx - 50, 0, my - 50); } const x0 = -7.4 / vw.k, z0 = (bz + 2 - vw.z) / vw.k; beam.geometry.setAttribute('position', new H.Float32BufferAttribute([x0, lay + .07, z0, mx - 50, lay + .07, my - 50 - 12 * k, mx - 50, lay + .07, my - 50 + 12 * k], 3)); };
        const turn = v => async () => { n = (n + v + 3) % 3; show(); await m.nap(120); };
        await m.make({ key, label, at: AT, shot: { x: 0, z: -2.4, y: .6, dist: 23.5, pitch: .86 }, okAt: [6.4, -1.4], build: api => { api.pad(-5.2, -1.4, '⬅️', turn(-1), { y: 1.2 }); nut = api.pad(0, -1.4, '➡️', turn(1), { y: 1.2 }); quiet(view(MID).then(show)); }, di: () => range((ss.indexOf(p.s) - n + 3) % 3).map(() => nut), check: () => ss[n] === p.s || { s: ss[n] }, reset: () => { }, wrong: () => { n = ss.findIndex(s => s !== p.s); show(); }, solve: async fast => { while (ss[n] !== p.s) { n = (n + 1) % 3; show(); if (!fast) await m.nap(700); } }, ask: ask(T.den), explain, brief: () => is(p), after: () => { G.sfx('star'); return m.say(is(p)); } });
        to.remove(img, beam); lamp.remove();
      }
      h.remove();
    };
    const trace = (id, i, first) => { const p = PIC[id].parts[i]; return net({ key: `${id}-${i}`, label: `Vẽ ${p.t} (${SH[p.s].t})`, d: p.d, f: p.f, s: p.s, ask: again => m.say(again ? [step(p), P.dot] : first ? [step(p), P.dot] : step(p)) }); };

    // ===== NỬA HÌNH: tờ giấy gấp có trục ở giữa; nửa phải lật úp sang được thật
    let gap = null; const symOn = k => {
      wipe(); const s = SYM[k], rect = (x0, x1) => `M${x0} 2V98H${x1}V2Z`; area(rect(2, 50), '#eaf6ff', .1); area(s.d, s.f, .25); ink(along(s.d, 1.6), 3.2, K, .3); for (const i of range(16)) ink([[50, 5 + i * 6], [50, 8 + i * 6]], 1.3, ORANGE, .42);
      const hinge = new H.Group(); hinge.position.y = 1.4; to.add(hinge); const sheet = area(rect(50, 98), '#eaf6ff', -1.3, hinge), on = new H.Group(); hinge.add(on); lay = 1; gap = { k, hinge, on, sheet, d: null, put(d, half) { on.clear(); gap.d = d; if (!d) return; area(d, half ? '#ffc27a' : s.f, -1.15, on); ink(along(d, 1.6), 3.2, K, -1.1, on); }, turn: u => { hinge.rotation.z = u * PI * .994; sheet.material = u > .02 ? mat('#eaf6ff', .45) : mat('#eaf6ff'); },
        async fold(hold = 500) { await m.tween(900, u => gap.turn(u)); G.sfx('pop'); await m.nap(hold); }, open: () => m.tween(700, u => gap.turn(1 - u)) };
    };
    const wayOf = (k, o) => ({ ok: flip(SYM[k].d), same: move(SYM[k].d), other: flip(SYM[o].d) });
    const tryFold = async (d, w) => { gap.put(d, true); const t = quiet(m.say(P[w])); await gap.fold(300); await t; await m.say(P.fold); await gap.open(); gap.put(null); };
    const symPick = async (k, o, kind) => {
      const s = SYM[k], D = wayOf(k, o), key = 'nua-' + k, label = `Nửa còn lại của ${s.t}`, skill = 've.doixung'; symOn(k); quiet(view(kind === 'make' ? MID : NORTH)); park(); const good = async () => { gap.put(D.ok); G.sfx('pop'); await gap.fold(200); const t = quiet(m.say(P.match)); await gap.open(); await t; };
      if (kind === 'make') {
        let sh = o, fl = false, pl = null, ps = null; const st = () => (sh !== k ? 'other' : fl ? 'ok' : 'same'), show = () => { const d = fl ? flip(SYM[sh].d) : move(SYM[sh].d); gap.put(d); }, ic = (d1, d2) => `<svg viewBox="0 0 120 84" style="width:112px;height:78px">${d1}${d2}</svg>`, hf = (d, x, c) => `<g transform="translate(${x} 2) scale(.8)"><path d="${d}" fill="${c}" stroke="${K}" stroke-width="5"/></g>`;
        await m.make({ key, label, skill, at: AT, shot: { x: 0, z: -2.4, y: .6, dist: 23.5, pitch: .86 }, okAt: [6.4, -1.4], build: api => { show();
          pl = api.pad(-5.6, -1.4, ic(hf('M50 10L20 50L50 90Z', -4, SUN), hf('M50 10L80 50L50 90Z', 40, SUN) + `<path d="M46 42H78M53 33L44 42L53 51M71 33L80 42L71 51" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`), async () => { gap.put(null); fl = !fl; show(); await m.nap(150); }, { y: 1.2 });
          ps = api.pad(0, -1.4, '🔄', async () => { sh = sh === k ? o : k; show(); await m.nap(150); }, { y: 1.2 }); }, di: () => [...(sh !== k ? [ps] : []), ...(fl ? [] : [pl])], check: () => st() === 'ok' || st(), reset: show, wrong: () => { sh = k; fl = false; show(); },
          solve: async fast => { if (sh !== k) { sh = k; show(); if (!fast) await m.nap(900); } if (!fl) { fl = true; show(); if (!fast) await m.nap(900); } }, ask: [P.half, T.lat], explain: async w => { const d = gap.d; await tryFold(d, w); gap.put(d); }, after: good });
      } else {
        const opts = ['ok', 'same', 'other'].map(w => ({ w, ok: w === 'ok', y: 3, build: mold(D[w], s.f, { h: 2.6, legs: kind === 'chase' }) })), explain = x => tryFold(D[x.w], x.w), brief = () => m.say(P.fold);
        if (kind === 'choose') await m.choose({ key, label, skill, at: AT, shot: PICK, options: opts, ask: [P.half, P.which], explain, brief, after: good });
        else await m.collect({ key, label, skill, at: AT, shot: PICK, spots: [-6, 0, 6].map(x => ({ x: ax + x, z: bz + 11 })), items: opts, ask: [P.half, T.chayNua], explain, brief, found: good });
      }
    };
    const symDraw = async k => { const s = SYM[k], d = flip(s.d); gap.put(null); await net({ key: 've-' + k, label: `Vẽ nửa còn lại của ${s.t}`, skill: 've.doixung', d, f: s.f, dots: true, view: { k: .122, x: ax, z: cz }, mirror: closed(s.d), ask: again => m.say(again ? [P.draw, P.dot] : P.draw) }); };

    // ===== TRANH BẬT DẬY
    const live = [], stand = (id, k = REST.k) => { const z0 = REST.z + 42 * k, g = m.prop(p => p.at(0, 0, 0, 0, OBJ[id], 1), ax, .16, z0, { shadow: false }).g; g.scale.setScalar(k); const o = { id, g, b: { x: ax, y: .3, z: z0, s: k }, rise: u => { g.rotation.x = -PI / 2 * (1 - u); g.scale.set(k, k, k * (.04 + .96 * Math.min(1, u * 1.6))); g.position.y = .3 + sin(u * PI) * .6; } }; o.rise(0); live.push(o); return o; };
    const dance = o => { const f = MOVE[o.id] || MOVE._, t0 = C.now; tick(t => f(o.g, o.b, t - t0)); };
    const popSmall = async (k, i) => { C.freeze(true); await view(REST, 300); C.shot({ x: ax, z: cz - 1, y: 2, yaw: 0, dist: 19, pitch: .55 }); const o = stand(k); to.visible = false; G.sfx('star'); await Promise.all([m.tween(900, u => o.rise(u)), m.say(done(SYM[k].t))]); const b = { x: ax - 6.2 + i * 12.4, y: .3, z: bz - .6, s: .042 }, a = o.b; await m.tween(700, u => { o.g.position.set(a.x + (b.x - a.x) * u, .3 + sin(u * PI) * 3, a.z + (b.z - a.z) * u); o.g.scale.setScalar(a.s + (b.s - a.s) * u); }); o.b = b; dance(o); wipe(); to.visible = true; C.shot(null); };
    const pull = async (id, t) => {
      await view(REST, 300); C.freeze(true); C.shot({ x: ax, z: cz + 4.8, y: 1.8, yaw: 0, dist: 21, pitch: .62 }); const z0 = BOT + .7, tab = m.prop(p => { p.box(0, 0, 0, 2.6, .12, 1.7, K); p.box(0, .02, 0, 2.4, .13, 1.5, RED); p.box(0, .02, -7, 1, .1, 12.6, '#ffb3bb', { flat: 1 }); p.cone(0, .2, .1, .5, .6, '#ffffff', { seg: 3, rx: PI / 2 }); }, ax, .02, z0, { shadow: false }); const o = stand(id); to.visible = false; let u = 0, on = false; const off = tick(() => { if (!on) return; const v = Math.max(0, Math.min(1, (L.z - z0 - .5) / 1.9)); if (v > u) { u = v; o.rise(u); tab.g.position.z = z0 + u * 2.8; } });
      loose(); await m.go({ x: ax, z: z0 }, { say: [done(t), T.keo], icon: '✋', r: 1.8 }); G.sfx('star'); on = true; await m.go({ x: ax, z: z0 + 4.2 }, { icon: '⬇️', r: 1.7 }); off(); C.freeze(true); await m.tween(350, v => o.rise(u + (1 - u) * v)); L.yaw = PI; G.sfx('win'); tab.remove(); await m.say(T.day2); dance(o); return o;
    };

    // ===== CỤC TẨY ÔM BÚT, BAY ĐI XIN MỰC
    const ride = async (to2, say, icon) => { await m.say(say); const at = { x: L.x, z: L.z }; await m.ride('giaybay', { at, say: T.len }); const c = L.car; c.yaw = L.yaw = Math.atan2(to2.x - c.x, to2.z - c.z); const off = tick(t => { if (L.car !== c) return; const h = .75 + sin(t * 2.6) * .16; c.g.position.y = .14 + h; c.g.rotation.z = sin(t * 1.9) * .07; for (const a of [C.hero.a, C.pal.a]) if (a) a.root.position.y += h; }); await m.go(to2, { icon, r: 5 }); off(); m.unride(); return { off() { W.garage = W.garage.filter(x => x !== c); C.scene.remove(c.g); } }; };
    async function trip() {
      const D = C.blocks[one(['build', 'music'])], q = { x: D.x, z: D.z + 5 }; C.freeze(true); C.shot({ x: ax, z: bz + 13, y: 1.6, yaw: 0, dist: 12, pitch: .42 }); await m.walk(ax + 1, bz + 14); L.yaw = -PI / 2; tay.g.visible = true; if (lv < 3) { tay.g.position.set(ax - 9, .14, bz + 13.6); tay.x = ax - 9; tay.z = bz + 13.6; } tay.g.rotation.y = PI / 2 - .5; const s = quiet(noi(T.om, 'tay')); await tay.move(ax - 1.6, 0, bz + 14.1, 1300, .2); await s;
      G.sfx('pop'); held = false; const g = pens[0].g; g.position.set(ax - .4, .2, bz + 14.5); await m.tween(700, u => { tay.g.position.x = ax - 1.6 + sin(u * PI) * .7; g.rotation.z = sin(u * 30) * .12; }); pens[1].g.position.copy(g.position); pens[1].g.rotation.copy(g.rotation); pen(false); held = true; await noi(T.het, 'tay'); C.shot(null); quiet(tay.move(seat2.x, 0, seat2.z, 1200, .2)); tay.g.rotation.y = .7;
      const sq = m.prop(mucB, q.x, 0, q.z, { sr: 2.4 }); tick(t => { sq.g.scale.y = 1 + sin(t * 3) * .03 + nhun(t, 'muc'); }); loose(); let r = await ride({ x: D.x, z: D.z + 17 }, T.xin, '🦑'); r.off(); loose();
      // hứng ba giọt mực
      const st = await m.stage({ at: { x: D.x, z: D.z + 8 }, shot: { x: D.x, z: D.z + 8, y: 1.4, yaw: 0, dist: 20, pitch: .6 } }, { n: 3 }); await Promise.all([st.back(), noi(T.chao, 'muc')]); const sp = [[-6, 9.5], [6, 9.5], [0, 9]].map(([x, z]) => ({ x: D.x + x, z: D.z + z })); let i = 0;
      for (const a of sp) { const b = m.prop(dropB, q.x, 2.6, q.z + 1, { shadow: false }); G.sfx('pop'); await b.move(a.x, .1, a.z, 600, 3); b.remove(); const s1 = m.station({ pad: false, build: dropB, ok: true, y: 2 }, a.x, a.z, i++); s1.r = 1.7; loose(); await m.step(() => [s1], { quick: true, bot: l => l[0], nag: () => quiet(noi(T.chao, 'muc')) }); s1.kill(); G.sfx('star'); C.freeze(true); }
      pen(true); C.jump(); m.unstage(); loose(); r = await ride({ x: ax, z: bz + 18 }, T.day, '🖍️'); r.off(); loose();
    }

    // ---------- vào việc
    if (lv === 3) { tay.g.visible = true; tay.g.position.set(seat2.x, .14, seat2.z); tay.x = seat2.x; tay.z = seat2.z; tay.g.rotation.y = .9; }
    pens[1].g.visible = false; pens[0].g.position.set(ax, .3, bz + 7); const spin = tick(t => { pens[0].g.rotation.set(0, t * 1.5, 0); pens[0].g.position.y = .45 + sin(t * 3) * .15; }); await m.go({ x: ax, z: bz + 8 }, { say: [T.lay, P['g' + lv]], icon: '🖍️', r: 2 }); m.unride(); spin(); held = true; G.sfx('star'); C.jump(); await m.nap(500);
    let fin;
    if (lv === 1) {
      const id = one(['nha', 'kem', 'ca'].filter(k => k !== last[1])), n = PIC[id].parts.length; G.LS.set('city_c_vetheo', { ...last, 1: id }); await m.say(what(id)); for (let i = 0; i < n; i++) { if (i === 2) await trip(); await trace(id, i, !i); } fin = await pull(id, PIC[id].t);
    } else if (lv === 2) {
      const id = one(['robot', 'tenlua', 'oto'].filter(k => k !== last[2])), q = PIC[id], kinds = any(['choose', 'chase', 'make'], 3); G.LS.set('city_c_vetheo', { ...last, 2: id }); q.parts.forEach((p, i) => { if (!q.ask.includes(i)) draw(p); }); setV(NORTH);
      for (let n = 0; n < 3; n++) { if (n === 1) await trip(); await pick(id, q.ask[n], kinds[n], !n); await trace(id, q.ask[n], !n); } fin = await pull(id, q.t);
    } else {
      const ks = any(Object.keys(SYM), 4), kinds = any(['choose', 'chase', 'make'], 3); symOn(ks[0]); setV(NORTH); await noi(T.nua, 'tay'); for (let i = 0; i < 3; i++) { if (i === 1) await trip(); await symPick(ks[i], ks[i + 1], kinds[i]); await symDraw(ks[i]); if (i < 2) await popSmall(ks[i], i); else fin = await pull(ks[i], SYM[ks[i]].t); }
    }

    // ---------- cục Tẩy được ôm
    C.freeze(true); C.shot({ x: ax - .8, z: bz + 10, y: 3, yaw: 0, dist: 19, pitch: .34 }); C.pal.spot = { x: ax + 4.4, z: bz + 14.6 }; quiet(m.walk(ax + 2.6, bz + 14.8)); park(); tay.g.visible = true; tay.g.rotation.y = .5; await Promise.all([tay.move(ax - 5.6, 0, bz + 13, 1200, .2), noi(T.so, 'tay')]); L.yaw = PI + .7; await m.say(T.omdi);
    const f0 = fin.g.position; tay.g.rotation.y = PI * .8; await tay.move(f0.x - 2.4, 0, fin.b.z + 1.2, 700, 1); G.sfx('win'); bob = false; tay.g.rotation.set(0, .35, 0); fin.g.attach(tay.g); m.clean(() => tay.g.removeFromParent());
    range(10).forEach(i => { const x = ax - 4 + (i * 2.7) % 8, h = m.prop(heartB, x, 1.5, bz + 11.4, { shadow: false, s: .9 + (i % 3) * .35 }); quiet(m.nap(i * 130).then(() => h.move(x + sin(i) * 1.2, 7.5 + i % 3, bz + 10.5, 1900)).then(() => h.remove())); });
    quiet(m.play('cheer', 1800)); await noi(T.duoc, 'tay'); await m.nap(1500);
  }

  // ---------- mọi câu có thể đọc
  const lines = () => { const ps = Object.values(PIC).flatMap(p => p.parts); return [...new Set([...Object.values(P), ...Object.values(T), ...Object.keys(PIC).flatMap(k => [what(k), done(PIC[k].t)]), ...Object.values(SYM).map(s => done(s.t)), ...ps.flatMap(p => [step(p), need(p), is(p)]), ...['tron', 'vuong', 'tam', 'nhat'].flatMap(s => [chose(s), SH[s].why])])]; };
  C.mission({ id: 'c_vetheo', kid: 'bum', thay: 'q_vetheo', area: 've', skill: 've.hinh', title: 'Cây bút thần khổng lồ', icon: '🖍️', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

