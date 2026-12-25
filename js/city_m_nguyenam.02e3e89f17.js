// Nhiệm vụ "Xe Răng Sún" (nguyenam): chiếc xe có hàm răng chữ bị rụng mất răng giữa. Răng giữa là nguyên âm ngắn a e i o u: lắp răng nào thì xe đọc ra từ ấy và nhả ra đúng thứ ấy.
// Bác Gấu xin cái chảo (pan) mà xe đưa cây bút (pen), nên bác rán trứng bằng bút. Cuối cùng mới biết vì sao xe rụng răng, rồi cả xưởng đánh răng cho xe.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', SUN = '#ffcb45', CORAL = '#ff6f61', TYRE = '#3b3a55', WHITE = '#fffdf4';
  if (!G.learn.SKILLS['ph.am']) Object.assign(G.learn.SKILLS, { 'ph.am': 'Nguyên âm ngắn a e i o u' });
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], range = n => Array.from({ length: n }, (_, i) => i);
  const SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh' }, S = v => EN(SND[v]), VC = { a: '#f0443e', e: '#f08a00', i: '#1fa84f', o: '#2380ea', u: '#9247e0' }, AE = [...'aeiou'];

  // ---------- đồ vật xe nhả ra: [hình trên nhãn, hình khối cao chừng 1.7, mặt hướng +z]
  const sv = s => `<svg viewBox="0 0 100 100">${s}</svg>`, st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const eye = (p, y, z, d, r = .08) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .03, z + r * .8, r * .35, '#ffffff', { seg: 5 }); } };
  const beast = (p, c, muz) => { for (const x of [-.32, .32]) for (const z of [-.5, .3]) p.cyl(x, 0, z, .15, .45, c, { seg: 7 }); p.ball(0, .72, -.12, .52, c, { sz: 1.3, seg: 11 }); p.ball(0, 1.32, .38, .52, c, { seg: 12 }); p.ball(0, 1.18, .78, .23, muz, { sy: .75, sz: .7, seg: 8 }); eye(p, 1.42, .83, .2); };
  const W = {
    pin: ['📌', p => { p.cyl(0, 0, 0, .02, .75, '#c3ccda', { r2: .07, seg: 7 }); p.cyl(0, .7, 0, .62, .16, '#ff4d5e', { seg: 16 }); p.cyl(0, .85, 0, .3, .55, '#ff6b78', { r2: .24, seg: 12 }); p.cyl(0, 1.38, 0, .46, .2, '#ff4d5e', { seg: 14 }); }],
    pen: ['🖊️', p => { p.cone(0, 0, 0, .24, .5, '#ffe2b0', { seg: 10, rx: PI }); p.raw(new p.T.ConeGeometry(.26, .5, 10).rotateX(PI).translate(0, .25, 0), 0, 0, 0, 1, 1, 1, '#dfe6f0'); p.cyl(0, .5, 0, .26, 1.1, '#2f7bf0', { seg: 12 }); p.cyl(0, 1.55, 0, .28, .35, '#1d4fb0', { seg: 12 }); p.box(.26, 1.05, .1, .08, .75, .12, SUN); p.cyl(0, .5, 0, .28, .12, SUN, { seg: 12 }); }],
    pan: [sv(`<path d="M58 52L93 24" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M60 50L92 25" stroke="${CORAL}" stroke-width="9" stroke-linecap="round"/><path d="M4 54Q6 86 36 86T68 54Z" fill="#4b5d78" ${st}/><ellipse cx="36" cy="54" rx="32" ry="13" fill="#8fa0b8" ${st}/>`), p => { p.at(-.2, .75, 0, 0, q => { q.cyl(0, 0, -.1, .82, .26, '#40506a', { rx: 1.05, r2: .92, seg: 22 }); q.cyl(0, .13, .13, .76, .06, '#93a5bf', { rx: 1.05, seg: 22, flat: 1 }); q.box(1.3, .02, 0, 1, .2, .24, CORAL); q.ball(1.8, .12, 0, .15, CORAL, { seg: 7 }); }); }],
    cap: ['🧢', p => { p.ball(0, .5, -.1, .78, '#2f8bf5', { sy: .95, seg: 14 }); p.cyl(0, .42, .55, .72, .1, '#1f63c4', { seg: 16 }); p.ball(0, 1.22, -.1, .12, '#ffffff', { seg: 6 }); p.ball(0, .85, .56, .2, SUN, { seg: 8, sz: .4 }); }],
    cup: ['☕', p => { p.cyl(0, .1, 0, .55, 1.1, '#ff8a3d', { r2: .72, seg: 16 }); p.cyl(0, .45, 0, .625, .22, '#fff3dc', { r2: .66, seg: 16 }); p.cyl(0, 1.16, 0, .62, .06, '#7a4a2b', { flat: 1, seg: 16 }); p.ring(.82, .68, 0, .32, .1, '#ff8a3d', { seg: 12 }); }],
    bag: ['👜', p => { p.soft(0, .1, 0, 1.5, 1.1, .7, '#e0457b', { b: .22 }); p.ring(0, 1.2, 0, .42, .08, '#9c2350', { seg: 14 }); p.box(0, .78, .36, 1.42, .1, .05, '#9c2350'); p.ball(0, .8, .4, .14, SUN, { seg: 7 }); }],
    bug: ['🐞', p => { p.ball(0, .6, 0, .85, '#ff4038', { sy: .8, seg: 14 }); p.box(0, 1.2, .05, .06, .1, 1, INK); for (const s of [-1, 1]) { p.ball(s * .42, 1.04, .42, .16, INK, { seg: 7 }); p.ball(s * .6, .86, -.12, .16, INK, { seg: 7 }); p.ball(s * .18, .92, 1.1, .13, '#ffffff', { seg: 7 }); p.ball(s * .18, .92, 1.2, .06, INK, { seg: 5 }); p.cyl(s * .15, 1.1, .85, .035, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .35, 1.58, .85, .09, INK, { seg: 5 }); } p.ball(0, .7, .75, .42, INK, { seg: 10 }); }],
    map: ['🗺️', p => { for (let i = 0; i < 3; i++) p.box(-.68 + i * .68, .1, i === 1 ? .1 : 0, .72, 1.45, .06, i === 1 ? '#fffbe8' : '#ffe9b0', { ry: i === 1 ? 0 : i ? -.28 : .28 }); p.ball(-.62, 1.1, .1, .26, '#66c95a', { sz: .2, seg: 8 }); p.ball(0, .55, .15, .28, '#4db8f0', { sz: .2, seg: 8 }); for (let i = 0; i < 4; i++) p.ball(-.35 + i * .22, .95 + (i % 2) * .1, .16, .05, '#e8323f', { seg: 5 }); for (const r of [.8, -.8]) p.box(.62, 1, .12, .4, .1, .05, '#e8323f', { rz: r }); }],
    mop: [sv(`<path d="M66 6L46 56" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M66 6L46 56" stroke="#e2a457" stroke-width="7" stroke-linecap="round"/><path d="M26 54H66L82 92Q72 84 66 94Q58 84 50 95Q42 84 32 94Q24 84 10 90Z" fill="#8fd9ff" ${st}/>`), p => { p.cyl(0, .5, 0, .09, 1.7, '#e2a457', { seg: 7 }); p.box(0, .5, 0, .75, .2, .4, CORAL); for (let i = 0; i < 9; i++) { const a = i * PI / 4.5; p.ball(Math.sin(a) * .42, .3, Math.cos(a) * .36, .2, i % 2 ? '#8fd9ff' : '#e6f7ff', { seg: 7, sy: 1.6 }); } }],
    net: [sv(`<path d="M50 52L14 94" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M50 52L14 94" stroke="#e2a457" stroke-width="7" stroke-linecap="round"/><path d="M44 30Q60 78 92 70Q98 40 78 12Z" fill="#e6fbff" ${st}/><path d="M56 26L76 70M68 20L88 62M50 46L84 26M58 62L92 44" stroke="${INK}" stroke-width="3"/><ellipse cx="60" cy="22" rx="24" ry="9" transform="rotate(-28 60 22)" fill="none" ${st} stroke="${CORAL}"/>`), p => { p.cyl(.5, 1.2, 0, .09, 1.2, '#e2a457', { seg: 7, rz: -.9 }); p.raw(new p.T.ConeGeometry(.6, 1.15, 14).rotateX(PI).translate(0, .62, 0), 0, 0, 0, 1, 1, 1, '#dff6ff'); for (const [y, k] of [[.4, .19], [.65, .32], [.9, .45]]) p.ring(0, y, 0, k, .03, '#6fa8c9', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 7; i++) { const a = i * PI / 3.5; p.cyl(0, .05, 0, .022, 1.25, '#6fa8c9', { seg: 4, rx: Math.cos(a) * .47, rz: -Math.sin(a) * .47 }); } p.ring(0, 1.2, 0, .62, .1, CORAL, { rx: PI / 2, seg: 18 }); }],
    nut: ['🥜', p => { p.ball(-.02, .5, 0, .5, '#e0ad66', { seg: 12 }); p.ball(.04, 1.2, 0, .42, '#e8b974', { seg: 12 }); p.cyl(0, .6, 0, .38, .5, '#e0ad66', { seg: 12 }); for (let i = 0; i < 9; i++) p.ball((i % 3 - 1) * .24, .32 + Math.floor(i / 3) * .42, .42 - Math.abs(i % 3 - 1) * .09, .05, '#b27a3a', { seg: 5 }); }],
    tap: [sv(`<path d="M8 34H62Q84 34 84 56V66H62V58Q62 54 58 54H8Z" fill="#c3cede" ${st}/><path d="M4 27H16V61H4Z" fill="#8fa0b8" ${st}/><path d="M40 34V18" ${st} stroke-width="10"/><path d="M22 8H58V20H22Z" fill="${CORAL}" ${st}/><path d="M73 72Q84 87 73 94Q62 87 73 72Z" fill="#4db8f5" ${st}/>`), p => { p.cyl(-.6, .85, 0, .2, 1, '#c9d3e2', { rz: -PI / 2, seg: 10 }); p.cyl(-.6, .85, 0, .34, .14, '#9fb0c6', { rz: -PI / 2, seg: 12 }); p.ball(.42, .85, 0, .24, '#c9d3e2', { seg: 9 }); p.cyl(.42, .5, 0, .17, .35, '#c9d3e2', { seg: 10 }); p.cyl(0, .95, 0, .08, .4, '#9fb0c6', { seg: 7 }); p.box(0, 1.32, 0, .85, .16, .22, '#ff4d5e'); p.ball(.42, .22, 0, .17, '#4db8f5', { seg: 8, sy: 1.3 }); }],
    top: [sv(`<path d="M50 4V22" ${st} stroke-width="11"/><path d="M12 40Q50 8 88 40L54 92H46Z" fill="${CORAL}" ${st}/><path d="M14 42Q50 62 86 42L74 60Q50 72 26 60Z" fill="${SUN}" ${st}/>`), p => p.at(0, 0, 0, 0, q => { q.raw(new q.T.ConeGeometry(.8, .85, 18).rotateX(PI).translate(0, .5, 0), 0, 0, 0, 1, 1, 1, CORAL); q.cyl(0, .9, 0, .82, .2, SUN, { seg: 18 }); q.cyl(0, 1.08, 0, .8, .3, '#4db8f0', { r2: .25, seg: 18 }); q.cyl(0, 1.35, 0, .1, .4, INK, { seg: 7 }); q.ball(0, 1.75, 0, .13, SUN, { seg: 7 }); })],
    hat: ['👒', p => { p.cyl(0, .3, 0, 1.08, .1, '#ffe08a', { seg: 22 }); p.ball(0, .4, 0, .62, '#ffd766', { sy: 1.05, seg: 14 }); p.cyl(0, .4, 0, .66, .22, '#ff6f9f', { seg: 18 }); p.ball(.42, .55, .5, .18, '#ff6f9f', { seg: 7 }); p.ball(.42, .55, .63, .08, '#ffffff', { seg: 6 }); }],
    hut: [sv(`<path d="M22 46H78V92H22Z" fill="#f0c98a" ${st}/><path d="M40 92V66Q50 54 60 66V92Z" fill="#7a4a2b" ${st}/><path d="M50 6L94 52Q72 44 50 52Q28 44 6 52Z" fill="#c98a3d" ${st}/><path d="M50 14V42M38 26L30 42M62 26L70 42" ${st} stroke-width="3"/>`), p => { p.cyl(0, 0, 0, .7, .8, '#f0c98a', { seg: 14 }); p.cone(0, .72, 0, 1.12, 1, '#c98a3d', { seg: 14 }); p.ball(0, 1.72, 0, .12, '#7a4a2b', { seg: 6 }); p.soft(0, 0, .62, .42, .62, .2, '#7a4a2b', { b: .08 }); }],
    cat: ['🐱', p => { beast(p, '#ffa63d', '#fff3df'); for (const s of [-1, 1]) { p.cone(s * .32, 1.66, .32, .2, .45, '#ffa63d', { seg: 5, rz: -s * .2 }); p.box(s * .4, 1.14, .82, .4, .03, .03, INK, { rz: s * .15 }); } p.ball(0, 1.26, .95, .07, '#ff6f8a', { seg: 6 }); p.ball(.15, 1.1, -.9, .12, '#ffa63d', { sy: 4, seg: 7 }); }],
    dog: ['🐶', p => { beast(p, '#c98a4b', '#fff0d8'); for (const s of [-1, 1]) p.ball(s * .53, 1.28, .34, .19, '#7a4a2b', { sy: 2.1, seg: 8 }); p.ball(0, 1.27, .95, .1, INK, { seg: 6 }); p.box(0, .92, .9, .17, .2, .06, '#ff6f8a'); }],
    pig: ['🐷', p => { beast(p, '#ffa3ba', '#ff7f9f'); for (const s of [-1, 1]) { p.cone(s * .33, 1.65, .36, .19, .3, '#ff7f9f', { seg: 5, rz: -s * .3 }); p.ball(s * .08, 1.2, .95, .045, '#a8434f', { seg: 5 }); } p.ring(0, .9, -.85, .13, .05, '#ff7f9f', { seg: 8 }); }],
    hen: ['🐔', p => { for (const s of [-1, 1]) p.cyl(s * .2, 0, 0, .06, .45, '#ff9a2e', { seg: 5 }); p.ball(0, .82, 0, .6, '#ffffff', { sz: 1.2, seg: 12 }); p.ball(0, 1.5, .4, .36, '#ffffff', { seg: 10 }); p.cone(0, 1.47, .7, .13, .32, '#ff9a2e', { seg: 6, rx: PI / 2 }); eye(p, 1.6, .7, .16, .065); for (let i = 0; i < 3; i++) p.ball(0, 1.9 - Math.abs(i - 1) * .06, .24 + i * .17, .13, '#e8323f', { seg: 6 }); p.ball(0, 1.24, .7, .09, '#e8323f', { seg: 6 }); p.ball(0, 1.15, -.75, .28, '#efe5d6', { sy: 1.5, seg: 7 }); }],
    bed: ['🛏️', p => { p.box(0, .25, 0, 2.1, .3, 1.2, '#a8683c'); p.soft(0, .5, 0, 2, .32, 1.15, '#ffffff', { b: .1 }); p.soft(.33, .58, 0, 1.35, .36, 1.22, '#5aaeff', { b: .12 }); p.soft(-.7, .78, 0, .5, .26, .8, '#ffe08a', { b: .1 }); p.box(-1.05, 0, 0, .16, 1.4, 1.25, '#8a5a34'); p.box(1.05, 0, 0, .16, .9, 1.25, '#8a5a34'); }],
    bus: ['🚌', p => { p.soft(0, .3, 0, 2.3, 1.35, 1, '#ffc52e', { b: .18 }); for (let i = 0; i < 4; i++) p.box(-.8 + i * .53, .95, .49, .42, .45, .06, '#bfeaff'); p.box(0, .62, .5, 2.2, .1, .05, CORAL); for (const x of [-.65, .65]) p.cyl(x, .32, .42, .32, .2, INK, { rx: PI / 2, seg: 12 }); }],
    sun: ['☀️', p => { p.ball(0, 1.05, 0, .62, '#ffd23f', { seg: 14 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.sin(a) * .7, 1.05 + Math.cos(a) * .7, 0, .16, .4, '#ff9f2e', { seg: 5, rz: -a }); } eye(p, 1.15, .56, .2); p.ball(0, .88, .57, .13, '#e8604c', { seg: 8, sy: .6, sz: .4 }); }],
    box: ['📦', p => { p.box(0, .05, 0, 1.4, 1.1, 1.2, '#d9a066'); p.box(0, .06, 0, .28, 1.11, 1.22, '#f5dcae'); for (const s of [-1, 1]) p.box(s * .85, 1.1, 0, .7, .08, 1.2, '#c98a4b', { rz: s * .5 }); }],
  };
  const pic = (w, n = 84) => (W[w][0][0] === '<' ? W[w][0].replace('<svg ', `<svg style="width:${n * 1.1}px;height:${n * 1.1}px" `) : `<span style="font-size:${n}px;line-height:1.15">${W[w][0]}</span>`);
  const letter = (v, n = 66) => `<span style="font-size:${n}px;line-height:1;color:${VC[v] || INK}">${v}</span>`;
  const gap = '<i style="display:inline-block;width:42px;height:48px;border:5px dashed #ff5d7d;border-radius:12px;background:#fff;vertical-align:-6px;margin:0 3px;box-sizing:border-box"></i>';
  const word = (w, n = 58, hole) => `<span style="font-size:${n}px;line-height:1.05;letter-spacing:2px">${w[0]}${hole ? gap : `<span style="color:${VC[w[1]]}">${w[1]}</span>`}${w[2]}</span>`;

  // ---------- kho câu: hai chữ hai bên giữ nguyên, chỉ đổi răng giữa
  const FAM = [['cap', 'cup'], ['bag', 'bug'], ['map', 'mop'], ['net', 'nut'], ['tap', 'top'], ['hat', 'hut']];
  const EASY = { cat: 'io', dog: 'ie', pig: 'aou', bed: 'ou', sun: 'ie', bus: 'ie' };
  const CLUE = { cap: 'Khách cần thứ đội đầu, có lưỡi trai che nắng.', cup: 'Khách cần thứ để rót sữa vào uống.', bag: 'Khách cần thứ để đựng đồ, có quai xách.', bug: 'Khách muốn một con bọ nhỏ xíu.', map: 'Khách cần tờ giấy vẽ đường đi.', mop: 'Khách cần thứ để lau sàn nhà.', net: 'Khách cần thứ để vớt cá, vớt bướm.', nut: 'Khách muốn thứ mà sóc rất thích ăn.', tap: 'Khách cần thứ vặn ra là có nước.', top: 'Khách muốn món đồ chơi quay tít mù.', hat: 'Khách cần thứ có vành rộng để đội đầu.', hut: 'Khách muốn một ngôi nhà nhỏ lợp lá.' };
  const HAS = { a: ['cat', 'hat', 'map', 'bag'], e: ['bed', 'net', 'hen', 'pen'], i: ['pig', 'pin'], o: ['dog', 'box', 'mop'], u: ['sun', 'bus', 'cup', 'bug'] };
  const FAR = { a: 'io', e: 'ou', o: 'ie', u: 'ie' }, NEAR = { a: 'eu', e: 'ia', o: 'ua', u: 'ao' };
  const BAD = { cat: 'cot', dog: 'dig', pig: 'peg', bed: 'bad', hen: 'hin', bus: 'bas', cup: 'cap', hat: 'hut', bag: 'bug', map: 'mop', net: 'nut', box: 'bix' };
  const FLEET3 = [['bag', 'pig', 'bug'], ['cap', 'cup', 'mop'], ['hat', 'net', 'nut'], ['tap', 'top', 'cup'], ['map', 'mop', 'bed'], ['hen', 'pin', 'hat']];

  const T = {
    s2: 'Thiếu răng thì xe không nổ máy được.', near: 'Con lại xem hàm răng của xe nhé.',
    q1: 'Con lắp răng giữa để xe đọc được từ này.', q1c: 'Con nghĩ ra từ tiếng Anh, rồi lắp răng giữa.', out: 'Ơ, xe lại nhả ra', snd: 'Răng này kêu', need: 'Mình cần âm giữa là', target: 'Từ mình cần là',
    stick: 'Răng lại lung lay! Con chạy ra chỗ cần số nhé.', q2b: 'Con gạt thử cần số, tới khi xe đọc được', q2c: 'Con đổi răng để xe đọc được', none: 'Con chưa gạt cần số nào.', now: 'Xe đang đọc là', nowS: 'Răng giữa đang kêu',
    ride: 'Xe nổ máy rồi! Con lên xe đi giao hàng nhé.', go: 'Khách đang đợi ở Quảng Trường đó.', egg: 'Bác cần cái chảo, mà xe đưa nhầm cây bút!',
    q3: 'Con đọc thẻ, rồi mang đúng đồ cho từng bạn.', q3s: 'Thẻ của bạn này là', q3m: 'Còn con đang mang', q3c: 'Con đang mang',
    q4: 'Khụ khụ! Xe ho một cái, đồ văng tung toé!', q4b: 'Con nhặt mọi thứ có âm giữa là', q4x: 'Đây là', q4m: 'Âm giữa của nó là', q4c: 'Xe viết sai chữ ở giữa mấy tấm thẻ rồi.', q4d: 'Con nhặt hết các thẻ viết sai nhé.', q4e: 'Thẻ này viết đúng rồi con.', q4f: 'Đúng ra phải là',
    back: 'Về xưởng thôi! Ba xe con cũng sún răng rồi.', ride2: 'Con lên xe, mình về xưởng nhé.', q5: 'Con mang từng răng tới đúng xe con nhé.', q5x: 'Xe này phải đọc là', q5ok: 'Ba xe con cười toe toét rồi!',
    q6: 'Xe hát âm nào, con đi tới răng ấy.', q6b: 'Xe hát hai âm. Con đi tới từng răng theo đúng thứ tự nhé.', q6w: 'Con đi tới âm giữa của từng từ, theo đúng thứ tự nhé.', q6s: 'Xe vừa hát',
    burp: 'Ợ! Tớ lỡ ăn hết kẹo của Thỏ rồi!', aha: 'Thảo nào rụng hết cả răng!', brush: 'Con chạy tới bàn chải khổng lồ nhé.', foam: 'Ơ kìa, bọt bay lên đầu Thỏ rồi!', end: 'Xe Răng Sún cười tươi rồi. Cám ơn thợ máy giỏi của Thỏ!',
  };

  // ---------- hình: răng biết nói (miệng đúng dáng khi đọc nguyên âm), chiếc xe có hàm răng chữ
  const tooth = v => p => {
    const c = VC[v]; for (const s of [-1, 1]) { p.cyl(s * .36, .1, 0, .16, .6, '#fff1d6', { r2: .32, seg: 9 }); p.ball(s * .36, .12, .08, .25, c, { seg: 8, sy: .6, sz: 1.3 }); p.ball(s * .85, .95, .1, .17, c, { seg: 7 }); p.ball(s * .36, 1.78, 0, .38, WHITE, { seg: 10, sy: .55 }); }
    p.soft(0, .55, 0, 1.5, 1.25, 1, WHITE, { b: .36 }); for (const s of [-1, 1]) { p.ball(s * .28, 1.48, .5, .13, INK, { seg: 8 }); p.ball(s * .28 + .04, 1.53, .61, .045, '#ffffff', { seg: 5 }); p.ball(s * .55, 1.2, .46, .12, '#ffb0c0', { seg: 7, sz: .4 }); }
    const [w, h] = { a: [.26, .27], e: [.3, .16], i: [.36, .08], o: [.2, .22], u: [.12, .13] }[v]; p.ball(0, 1.04, .5, w, '#a8234f', { seg: 12, ry2: h, sz: .3 }); if (v === 'a' || v === 'e') p.ball(0, 1.04 - h * .45, .56, w * .6, '#ff7a9c', { seg: 8, ry2: h * .4, sz: .3 });
  };
  const crown = (l, c = INK) => p => { p.soft(0, 0, 0, 1.75, 1.75, .6, WHITE, { b: .3 }); p.sign(0, .1, .32, l, { w: 1.6, h: 1.6, bg: 'none', fg: c, board: false }); };
  // mặt xe ở z = 0, thân kéo về phía sau dài D. o: { c: màu, c2, open: mui trần, teeth: [chữ, chữ, chữ] }
  const truck = (p, D, o = {}) => {
    const c = o.c || '#7d5cf0', c2 = o.c2 || '#9a7dff', ez = o.open ? -1.3 : -D * .2;
    p.soft(0, .7, -D / 2, 6.5, 3.2, D, c, { b: .7 }); p.box(0, 1.5, -D / 2, 6.56, .35, D * .8, SUN);
    if (o.open) { p.box(0, 3.75, -D * .52, 4.9, .25, D * .42, '#5a3a86'); p.soft(0, 3.5, -D * .84, 5.6, 1.9, 1.2, c2, { b: .4 }); } else p.soft(0, 3.4, -D * .55, 5.3, 2, D * .7, c2, { b: .65 });
    for (const s of [-1, 1]) { p.ball(s * 1.4, 4.7, ez, 1.05, '#ffffff', { seg: 14 }); p.ball(s * 1.25, 4.7, ez + .72, .48, INK, { seg: 11 }); p.ball(s * 1.25 + .16, 4.92, ez + 1.1, .16, '#ffffff', { seg: 6 }); p.box(s * 1.5, 5.85, ez + .2, 1.3, .26, .3, INK, { rz: s * -.22 }); p.ball(s * 2.75, 3.55, -.05, .42, '#ff9fc4', { seg: 8, sz: .5 }); }
    p.soft(0, .95, -.2, 6, 2.2, .5, '#7a1f3d', { b: .15 }); for (const y of [.68, 2.95]) p.soft(0, y, .05, 6.4, .42, .6, CORAL, { b: .18 }); for (const s of [-1, 1]) p.soft(s * 3, .75, .05, .42, 2.5, .6, CORAL, { b: .18 });
    if (!o.open) { p.cyl(0, 5.2, -D * .62, .5, 1, SUN, { r2: 1, seg: 16 }); p.cyl(0, 6.15, -D * .62, 1.08, .2, '#ff9f2e', { seg: 16 }); p.cyl(0, 6.3, -D * .62, .85, .08, INK, { seg: 14, flat: 1 }); }
    if (!o.wheels) for (const s of [-1, 1]) for (const z of [-.95, -D + .95]) { p.cyl(s > 0 ? 2.9 : -3.65, .95, z, 1, .75, TYRE, { rz: -PI / 2, seg: 16 }); p.cyl(s > 0 ? 3.6 : -3.72, .95, z, .5, .12, SUN, { rz: -PI / 2, seg: 10 }); }
    (o.teeth || []).forEach((l, i) => { if (l) p.at((i - 1) * 1.92, 1.1, .12, 0, crown(l, VC[l] || INK)); });
  };
  C.car({ id: 'rangsun', name: 'Xe Răng Sún', icon: '🦷', speed: 18, seat: [-.48, .72, -.2], seat2: [.48, .72, -.6], build(p, wheel) { p.at(0, 0, 2, 0, q => truck(q, 11, { open: true, wheels: true, teeth: ['p', 'a', 'n'] }), .36); for (const s of [-1, 1]) for (const z of [1.2, -1.2]) wheel(s * 1.1, z, .5, SUN); } });
  const lift = p => { p.box(0, 0, 0, 8, .9, 5.4, '#56627c'); for (let i = 0; i < 10; i++) p.box(-3.6 + i * .8, .3, 2.72, .8, .45, .06, i % 2 ? INK : SUN, { flat: 1 }); p.box(0, .88, 0, 8.1, .1, 5.5, '#b9c4d6'); };
  // khách của xe: chim cánh cụt, ếch, thỏ trắng
  const guest = k => p => {
    const c = ['#46587c', '#7ed957', '#fff3ea'][k]; p.ball(0, .75, 0, .72, c, { seg: 13, sy: 1.05 }); p.ball(0, .72, .3, .52, ['#ffffff', '#e6ffc9', '#ffd9e4'][k], { seg: 11, sz: .85 }); p.ball(0, 1.75, 0, .6, c, { seg: 14 }); eye(p, 1.85, .54, .22, .1);
    for (const s of [-1, 1]) { p.ball(s * .72, .95, .15, .2, c, { seg: 7, sy: 1.8 }); p.ball(s * .3, .1, .25, .27, k ? c : '#ff9a2e', { seg: 7, sy: .5, sz: 1.4 }); if (k === 1) { p.ball(s * .3, 2.25, .1, .24, c, { seg: 9 }); p.ball(s * .3, 2.28, .28, .13, '#ffffff', { seg: 7 }); p.ball(s * .3, 2.28, .39, .06, INK, { seg: 6 }); } if (k === 2) p.ball(s * .24, 2.6, 0, .16, c, { seg: 8, sy: 3.2 }); p.ball(s * .4, 1.62, .44, .1, '#ff9fb2', { seg: 6, sz: .4 }); }
    if (k === 0) { p.cone(0, 1.68, .52, .15, .35, '#ff9a2e', { seg: 7, rx: PI / 2 }); p.ball(0, 1.88, .28, .4, '#ffffff', { seg: 10, sz: .72 }); eye(p, 1.9, .56, .18, .09); } else p.box(0, 1.55, .57, .28, .06, .05, '#a8434f');
    p.cyl(0, 1.2, 0, .5, .2, [CORAL, '#ff8fc0', '#4db8f0'][k], { seg: 14 });
  };
  const egg = p => { for (const [x, z, r] of [[0, 0, .72], [.45, .2, .42], [-.4, -.2, .45], [-.2, .4, .35]]) p.cyl(x, 0, z, r, .09, '#ffffff', { seg: 14 }); p.ball(.02, .12, .02, .33, '#ffb800', { seg: 11, sy: .65 }); };
  const stove = p => { p.soft(0, 0, 0, 3.4, 1.3, 2.2, '#e9eef6', { b: .15 }); p.box(0, .25, 1.11, 1.7, .7, .06, INK); for (const x of [-1.25, 1.25]) p.cyl(x, .85, 1.08, .17, .12, CORAL, { rx: PI / 2, seg: 9 }); p.cyl(0, 1.3, 0, .8, .08, INK, { seg: 16 }); for (let i = 0; i < 8; i++) p.cone(Math.cos(i * PI / 4) * .6, 1.34, Math.sin(i * PI / 4) * .6, .15, .5, i % 2 ? '#ff9f2e' : '#4db8f0', { seg: 5 }); };
  const penLie = p => { p.raw(new p.T.ConeGeometry(.42, .9, 12).rotateZ(PI / 2).translate(-2, 0, 0), 0, .42, 0, 1, 1, 1, '#dfe6f0'); p.cyl(-1.56, .42, 0, .42, 2.7, '#2f7bf0', { rz: -PI / 2, seg: 14 }); p.cyl(1.1, .42, 0, .45, .7, '#1d4fb0', { rz: -PI / 2, seg: 14 }); p.cyl(-1.56, .42, 0, .45, .2, SUN, { rz: -PI / 2, seg: 14 }); };
  const panLie = p => { p.cyl(0, 0, 0, 1.15, .38, '#40506a', { r2: 1.35, seg: 24 }); p.cyl(0, .32, 0, 1.2, .08, '#8fa0b8', { seg: 24, flat: 1 }); p.box(2, .2, 0, 1.6, .22, .32, CORAL); };
  const brushP = p => { p.box(0, 0, 0, .55, 6.2, .4, '#35c4c0'); p.box(0, .3, .22, .3, 3, .06, '#c9fff6', { flat: 1 }); p.soft(0, 5.2, 0, .8, 2, .5, '#35c4c0', { b: .15 }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.box(s * .18, 5.35 + i * .36, .5, .28, .26, .8, i % 2 ? '#ffffff' : '#8fd9ff'); for (let i = 0; i < 4; i++) p.ball(0, 5.5 + i * .42, 1, .3, i % 2 ? '#ff9fc4' : '#ffffff', { seg: 8 }); };
  const candy = c => p => { p.ball(0, .3, 0, .3, c, { seg: 9 }); for (const s of [-1, 1]) p.cone(s * .55, .3, 0, .2, .32, '#ffffff', { seg: 6, rz: s * PI / 2 }); };
  const bubble = p => { p.ball(0, 0, 0, .42, '#e9fbff', { seg: 10 }); p.ball(-.14, .16, .32, .1, '#ffffff', { seg: 6 }); };

  async function steps(m, lv) {
    const B = C.blocks.garage, gx = B.x, gz = B.z, Q = C.blocks.plaza, P = C.player, YARD = { x: gx, z: gz + 11 }, VIEW = { x: gx, z: gz + 6.2, y: 2.6, yaw: 0, dist: 21.5, pitch: .42 }, quiet = p => Promise.resolve(p).catch(() => {});
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); }, bear = m.npc('thitruong'), tho = m.npc('ngarage'), L1 = lv === 1, used = new Set();
    m.clean(() => { for (const n of [bear, tho]) { n.x = n.home.x; n.z = n.home.z; n.yaw = n.home.yaw; n.anim = 'idle'; } });

    // ---------- xe lớn trên bàn nâng; răng là vật rời gắn vào thân nên đổi được
    const CZ = gz + .9, CY = .95, big = m.prop(p => truck(p, 4), gx, CY, CZ, { sr: 3 }), table = m.prop(lift, gx, 0, gz - 1.1, { shadow: false }), teeth = {};
    const stick = (l, i) => { const k = l + i, t = teeth[k] || (teeth[k] = m.prop(crown(l, VC[l] || INK), 0, 0, 0, { shadow: false })); if (t.g.parent !== big.g) { big.g.add(t.g); t.g.position.set((i - 1) * 1.92, 1.1, .12); } t.g.visible = true; return t; };
    const mouth = (a, v, b) => { for (const t of Object.values(teeth)) t.g.visible = false; if (a) stick(a, 0); if (b) stick(b, 2); if (v) { const t = stick(v, 1); quiet(m.tween(360, u => t.g.scale.setScalar(.3 + .7 * u + Math.sin(u * PI) * .25))); } };
    const hop = (h = .7) => quiet(m.tween(420, u => { const k = Math.sin(u * PI); big.g.position.y = big.y0 + k * h; big.g.scale.set(1 + k * .04, 1 - k * .06, 1); }));
    let bit = [], bub = null; const bubbleOf = html => { if (bub) bub.remove(); bub = html ? m.label(`<div class="CT-c item" style="padding:6px 16px">${html}</div>`, { x: gx + 6.1, y: 4.3, z: gz + .6 }, { far: 300, ref: 21, max: 1.05 }) : null; };
    const clearBits = () => bit.splice(0).forEach(b => b.remove());
    // xe nhả đồ ra từ phễu trên nóc
    const spit = async (w, keep) => { hop(1); G.sfx('pop'); const t = m.prop(W[w][1], gx, CY + 6, gz - 1.6, { s: 1.35, shadow: false }); bit.push(t); await t.move(gx - 6.6, 0, gz + 2.6, 900, 2.6); if (!keep) { await m.nap(900); t.remove(); } else G.sfx('star'); };
    const real = w => !!W[w];

    // ---------- 1. LẮP RĂNG GIỮA
    let fam = G.shuffle(FAM), w1, dis;
    if (L1) { w1 = one(Object.keys(EASY)); dis = some(EASY[w1], 2); } else { const f = fam.pop(), i = Math.random() < .5 ? 0 : 1; w1 = f[i]; dis = [f[1 - i][1], one(AE.filter(v => v !== w1[1] && v !== f[1 - i][1]))]; }
    used.add(w1); mouth(w1[0], null, w1[2]); await m.go({ x: gx, z: gz + 6 }, { say: T.near, icon: '🦷', r: 3.5 }); bubbleOf(lv === 3 ? '❓' : pic(w1));
    const miss = async (v, w) => { const x = w[0] + v + w[2]; mouth(w[0], v, w[2]); if (real(x)) { quiet(spit(x)); await m.say([T.out, EN(x), T.need, S(w[1])]); } else await m.say([T.snd, S(v), T.need, S(w[1])]); mouth(w[0], null, w[2]); };
    await m.choose({ key: 'rang-' + w1, label: `Lắp nguyên âm: ${w1[0]}_${w1[2]} thành ${w1}`, at: YARD, shot: VIEW, gap: 5.8, options: [w1[1], ...dis].map(v => ({ ok: v === w1[1], v, y: 2.7, cls: 'item', html: letter(v), color: '#ffe9a8', build: tooth(v) })),
      ask: () => m.say(lv === 3 ? [CLUE[w1], T.q1c] : [T.q1, EN(w1)]), explain: o => miss(o.v, w1), brief: () => m.say([T.target, EN(w1), T.need, S(w1[1])]), after: async () => { mouth(...w1); bubbleOf(null); await Promise.all([spit(w1, true), m.say(EN(w1), 'xe')]); } });

    // ---------- 2. CẦN SỐ: gạt số nào thì xe mọc răng ấy, xe đọc lên cho bé nghe
    {
      let w, vs, from = null; if (L1) { w = one(Object.keys(EASY).filter(x => x[1] !== w1[1])); vs = [w[1], ...some(EASY[w], 2)].sort(); } else { const f = fam.pop(), i = Math.random() < .5 ? 0 : 1; w = f[i]; vs = AE; if (lv === 3) from = f[1 - i][1]; }
      used.add(w); let cur = from; await m.go({ x: gx, z: gz + 12 }, { say: T.stick, icon: '🕹️', r: 3 }); clearBits(); mouth(w[0], cur, w[2]); bubbleOf(pic(w)); const at = () => w[0] + (cur || '') + w[2];
      const set = v => { cur = v; mouth(w[0], v, w[2]); hop(.4); }, knob = v => p => { p.box(0, .16, 0, 1.5, .16, .6, INK); p.cyl(0, .2, 0, .12, 1.15, '#c9d3e2', { seg: 8 }); p.ball(0, 1.5, 0, .45, VC[v], { seg: 12 }); p.ball(-.14, 1.68, .32, .1, '#ffffff', { seg: 6 }); };
      await m.make({ key: `can-so-${from ? from + '-' : ''}${w}`, label: from ? `Đổi nguyên âm: ${w[0] + from + w[2]} thành ${w}` : `Thử nguyên âm để đọc được ${w}`, at: YARD, okAt: [7.6, 3], shot: { z: -4.8, y: 2.6, dist: 21.5, pitch: .42 },
        build: api => vs.forEach((v, i) => api.pad((i - (vs.length - 1) / 2) * (L1 ? 5.4 : 3.7), -1.4, letter(v, 58), async s => { set(v); await Promise.all([m.say(real(at()) ? EN(at()) : S(v), 'xe'), m.walk(s.x, s.z + 2.9)]); }, { build: knob(v), y: 2.5, color: '#dfe6f0', r: 1.6 })),
        check: () => cur === w[1] || { v: cur }, reset: () => { cur = from; mouth(w[0], cur, w[2]); }, wrong: () => set(from || vs.find(v => v !== w[1])), solve: async fast => { if (!fast) await m.nap(500); set(w[1]); if (!fast) await m.say([S(w[1]), EN(w)]); },
        ask: () => m.say([lv === 3 ? T.q2c : T.q2b, EN(w)]),
        explain: r => m.say([...(!r.v ? [T.none] : real(w[0] + r.v + w[2]) ? [T.now, EN(w[0] + r.v + w[2])] : [T.nowS, S(r.v)]), T.need, S(w[1])]), after: async () => { bubbleOf(null); await Promise.all([spit(w, true), m.say(EN(w), 'xe')]); } });
    }

    // ---------- lái Xe Răng Sún đi giao hàng
    clearBits(); G.sfx('star'); await m.tween(700, u => { big.g.scale.setScalar(1 - .6 * u); big.g.position.z = CZ + 3 * u; big.g.position.y = CY * (1 - u) + .14 + Math.sin(u * PI) * 1.5; }); big.g.visible = table.g.visible = false; C.unshadow(big.g);
    while (P.frozen) C.freeze(false); const sx = Q.x - 7.8, sz = Q.z + .6; m.prop(stove, sx, 0, sz, { sr: 1.6 }); const lie = m.prop(penLie, sx, 1.75, sz, { s: .85, shadow: false }), fried = m.prop(egg, sx - .1, 2.5, sz, { shadow: false }); bear.x = sx - 3.1; bear.z = sz + .7; bear.yaw = .9;
    await m.ride('rangsun', { at: { x: gx, z: gz + 5 }, say: T.ride }); await m.go({ x: Q.x + 10, z: Q.z + 20.6 }, { say: T.go, icon: '🐻', r: 5.5 }); let car = P.car; m.unride();
    const junk = c => { if (!c) return; C.scene.remove(c.g); C.unshadow(c.g); C.W.garage = C.W.garage.filter(x => x !== c); };

    // ---------- 3. GIAO HÀNG: đọc thẻ chữ của khách
    hold(); if (car) { car.x = Q.x + 11.4; car.z = Q.z - .4; car.yaw = -.5; car.g.position.set(car.x, .14, car.z); car.g.rotation.y = -.5; } quiet(m.walk(sx + 4.4, sz + 4.2));
    m.shot({ x: sx + .4, z: sz + .4, y: 1.9, yaw: 0, dist: 11, pitch: .36 }); quiet((async () => { for (let i = 0; i < 3; i++) await fried.move(fried.x, 2.5, fried.z, 620, 1.3); })()); await m.nap(1500); await m.say(T.egg, 'thitruong');
    {
      const ws = L1 ? some(['pan', 'pin', 'pen'], 2).sort((a, b) => (b === 'pan') - (a === 'pan')) : ['pan', 'pen', 'pin']; if (L1 && !ws.includes('pan')) ws[1] = 'pan'; const ks = G.shuffle([0, 1, 2]);
      await m.sort({ key: 'giao-' + ws.join('-'), label: `Đọc thẻ: ${ws.join(', ')}`, at: { x: Q.x + 1, z: Q.z + 9.5 }, shot: { x: Q.x + .4, z: Q.z + 7.6, y: 2.2, yaw: 0, dist: 20, pitch: .46 }, gap: L1 ? 7.4 : 6, bins: ws.map((w, i) => ({ id: w, y: 3.7, cls: 'item', html: `<span style="display:flex;align-items:center;gap:8px">${L1 ? pic(w, 48) : ''}${word(w, 62)}</span>`, build: p => p.at(0, .1, -.75, 0, guest(ks[i])) })),
        items: ws.map(w => ({ w, bin: w, build: p => (w === 'pan' ? p.at(-.6, .1, 0, 0, panLie, .85) : p.at(0, 0, 0, 0, W[w][1], 1.1)) })), ask: T.q3, show: lv === 3 ? null : it => m.say(EN(it.w)), explain: (it, b) => m.say([T.q3s, EN(b.id), T.q3m, EN(it.w)]), brief: it => m.say([T.q3c, EN(it.w), T.need, S(it.w[1])]) });
    }
    // bác Gấu có chảo thật
    hold(); m.shot({ x: sx + .4, z: sz + .4, y: 1.9, yaw: 0, dist: 11, pitch: .36 }); G.sfx('pop'); quiet(lie.move(sx - 5, 0, sz + 3, 700, 2)); await fried.move(fried.x, 5, fried.z, 450); m.prop(panLie, sx, 1.75, sz, { s: .95, shadow: false }); bear.anim = 'cheer'; await fried.move(fried.x, 2.12, fried.z, 450); G.sfx('star'); await m.nap(800); bear.anim = 'idle'; lie.remove(); free();

    // ---------- 4. NHẶT ĐỒ theo âm giữa (mức 3: tìm thẻ viết sai răng giữa)
    const puff = car && m.prop(p => { for (const [x, y, r] of [[0, 0, .7], [.7, .3, .5], [-.6, .35, .55], [.1, .75, .5]]) p.ball(x, y, 0, r, '#cfd3e0', { seg: 9 }); }, car.x, 2.2, car.z, { shadow: false }); if (puff) quiet(puff.move(car.x - 1, 6, car.z, 1800).then(() => puff.remove()));
    G.sfx('pop'); const at4 = { x: Q.x + .5, z: Q.z + 9 };
    if (lv < 3) {
      const v = one('aeou'), good = some(HAS[v], 3), bad = (L1 ? [...FAR[v]] : [...NEAR[v], one(AE.filter(x => x !== v && !NEAR[v].includes(x)))]).map(x => one(HAS[x].filter(w => w !== 'pin' && w !== 'pen')));
      // xe ho ra từng món và gọi tên, để bé biết món ấy tiếng Anh là gì trước khi nghe âm giữa
      const all = G.shuffle([...good, ...bad]), row = [], from = car || { x: at4.x + 11, z: at4.z - 9 }; hold(); m.shot({ x: at4.x, z: at4.z - 1.4, y: 1.8, yaw: 0, dist: 19, pitch: .48 }); quiet(m.walk(at4.x, at4.z + 3.4)); await m.say(T.q4);
      for (let i = 0; i < all.length; i++) { const o = m.prop(W[all[i]][1], from.x, 3, from.z, { s: 1.15, shadow: false }); row.push(o); G.sfx('pop'); await o.move(at4.x + (i - (all.length - 1) / 2) * 3, 0, at4.z - 2, 520, 2.4); await m.say(EN(all[i]), 'xe'); }
      await m.nap(300); row.forEach(o => o.remove()); G.sfx('pop'); free();
      await m.collect({ key: 'am-' + v, label: `Nhặt thứ có âm giữa ${v}: ${good.join(', ')}`, at: at4, items: [...good.map(w => [w, true]), ...bad.map(w => [w, false])].map(([w, ok]) => ({ ok, w, build: p => p.at(0, .05, 0, 0, W[w][1], 1.25) })),
        ask: () => m.say([T.q4b, S(v)]), explain: o => m.say([T.q4x, EN(o.w), T.q4m, S(o.w[1])]), brief: o => m.say([EN(o.w), T.q4m, S(o.w[1])]), found: o => m.say(EN(o.w)) });
    } else {
      const all = some(Object.keys(BAD), 7); await m.collect({ key: 'the-sai', label: 'Tìm thẻ viết sai nguyên âm: ' + all.slice(0, 3).map(w => `${BAD[w]} (${w})`).join(', '), at: at4, spots: [[-8.6, -5], [-2.9, -5], [2.9, -5], [8.6, -5], [-6, -.2], [0, -.2], [6, -.2]].map(([x, z]) => ({ x: at4.x + x, z: at4.z + z })), items: all.map((w, i) => ({ ok: i < 3, w, html: `<span style="display:flex;align-items:center;gap:6px">${pic(w, 50)}${word(i < 3 ? BAD[w] : w, 50)}</span>` })),
        ask: again => m.say(again ? T.q4d : [T.q4c, T.q4d]), explain: o => m.say([T.q4x, EN(o.w), T.q4e]), found: o => m.say([T.q4f, EN(o.w)]) });
    }

    // ---------- về xưởng
    junk(car); await m.ride('rangsun', { say: L1 ? T.ride2 : T.back }); await m.go({ x: gx, z: gz + 20.6 }, { icon: '🔧', r: 5.5 }); car = P.car; m.unride(); junk(car);
    const KID = [['#ff8a5c', '#ffb08f'], ['#35b8a8', '#7be0d2'], ['#f06aa8', '#ff9fcb']], baby = (i, t) => p => truck(p, 6, { c: KID[i][0], c2: KID[i][1], teeth: t });

    let fleet = ['cat', 'bus', 'hat']; // ba xe con đứng cổ vũ: mức 2, 3 là đúng ba xe bé vừa lắp răng
    // ---------- 5. BA XE CON: mang răng tới đúng xe (mức 2, 3)
    if (!L1) {
      const full = {}; let ws; if (lv === 3) ws = one(FLEET3); else { const vs = some(AE, 3); ws = vs.map(v => one(HAS[v].filter(w => !used.has(w)).concat(HAS[v]).slice(0, 3))); } fleet = ws;
      await m.sort({ key: 'xecon-' + ws.join('-'), label: `Lắp nguyên âm cho ${ws.map(w => w[0] + '_' + w[2]).join(', ')}`, at: YARD, gap: 7, shot: { ...VIEW, z: gz + 7.4, dist: 20.5 }, bins: ws.map((w, i) => ({ id: w, y: 3.8, cls: 'item', html: `<span style="display:flex;align-items:center;gap:8px">${pic(w, 58)}${word(w, 56, true)}</span>`, build: p => p.at(0, .1, -.1, 0, q => { baby(i, [w[0], null, w[2]])(q); q.part(0, 1.1, .12, z => z.at(0, 0, 0, 0, crown(w[1], VC[w[1]]), .37), g => { g.visible = !!full[w]; }); }, .37) })),
        items: ws.map(w => ({ bin: w, v: w[1], build: p => { for (const a of [0, PI]) p.at(0, .1, a ? -.02 : .02, a, crown(w[1], VC[w[1]]), 1.05); } })), ask: () => m.say(lv === 3 ? T.q5 : [T.q5, ...ws.map(EN)]), show: lv === 3 ? null : it => m.say(S(it.v)), explain: (it, b) => m.say([T.snd, S(it.v), T.q5x, EN(b.id)]), brief: it => m.say([T.snd, S(it.v), T.target, EN(it.bin)]),
        placed: async (it, api) => { const i = ws.indexOf(it.bin); full[it.bin] = true; api.bins[i].innerHTML = `<span style="display:flex;align-items:center;gap:8px">${pic(it.bin, 58)}${word(it.bin, 56)}</span>`; G.sfx('correct'); const t = m.prop(W[it.bin][1], P.x, 1, P.z - 2.4, { shadow: false }); quiet(t.move(P.x, 6.5, P.z - 3.4, 1100).then(() => t.remove())); await m.say(EN(it.bin), 'xe'); }, after: T.q5ok });
    }

    // ---------- 6. BÀI HÁT NỔ MÁY: nghe âm, đi tới đúng răng
    big.g.visible = table.g.visible = true; big.x = gx; big.z = CZ; big.y0 = CY + .14; big.g.position.set(gx, big.y0, CZ); big.g.scale.setScalar(1); mouth('a', null, 'u'); mouth();
    const kids = [0, 1, 2].map(i => m.prop(p => p.at(0, 0, 0, 0, baby(i, [...fleet[i]]), .4), gx + [-9.4, 8.6, 12.2][i], 0, gz + [3.4, 1.4, 4.4][i], { ry: [.5, -.3, -.6][i] }));
    {
      const n = lv === 1 ? 3 : 4, seq = L1 ? G.shuffle([...one(['aiu', 'iou', 'aoi'])]) : some(AE, n), ex = lv === 3 ? AE.filter(v => !seq.includes(v)) : [], ws = seq.map(v => one(HAS[v])), chunk = L1 ? 1 : 2; let pos = 0;
      const sing = async () => { for (let i = pos; i < Math.min(n, pos - pos % chunk + chunk); i++) { hop(.55); await m.say(lv === 3 ? EN(ws[i]) : S(seq[i]), 'xe'); await m.nap(250); } };
      await m.order({ key: 'hat-' + (lv === 3 ? ws : seq).join('-'), label: `Nghe và tìm nguyên âm: ${(lv === 3 ? ws : seq).join(', ')}`, at: YARD, shot: VIEW, gap: n + ex.length > 4 ? 4 : n > 3 ? 5 : 5.8, items: [...seq.map((v, i) => ({ v, pos: i })), ...ex.map(v => ({ v }))].map(o => ({ ...o, y: 2.7, cls: 'item', html: letter(o.v), color: '#ffe9a8', build: tooth(o.v) })),
        ask: async () => { await m.say([T.q6, T.q6b, T.q6w][lv - 1]); await sing(); }, placed: async (o, k) => { pos = k + 1; hop(.8); G.sfx('star'); if (pos < n && pos % chunk === 0) await sing(); },
        explain: (o, k) => m.say(lv === 3 ? [T.snd, S(o.v), T.q6s, EN(ws[k])] : [T.snd, S(o.v), T.q6s, S(seq[k])]), brief: (o, k) => m.say(lv === 3 ? [T.q6s, EN(ws[k]), T.q4m, S(seq[k])] : [T.q6s, S(seq[k])]) });
    }

    // ---------- vì sao xe rụng răng: kẹo phun ra như mưa
    hold(); quiet(m.walk(gx + 4.6, gz + 8)); mouth('a', 'i', 'u'); m.shot({ x: gx, z: gz + 2.4, y: 3.4, yaw: 0, dist: 17.5, pitch: .3 }); G.sfx('correct'); for (let i = 0; i < 2; i++) await hop(.5);
    const CC = ['#ff5d86', SUN, '#5ecb6b', '#4db8f0', '#b48cff', '#ff9f2e'], sweets = range(20).map(i => m.prop(candy(CC[i % 6]), gx, CY + 6, gz - 1.6, { s: 1.15, ry: i * 2.4, shadow: false })), rain = Promise.all(sweets.map(async (s, i) => { await m.nap(i * 70); await s.move(gx - 7.2 + (i % 7) * 2.3 + Math.sin(i * 5) * .7, 0, gz + 3.9 + Math.floor(i / 7) * 1.5 + Math.cos(i * 3) * .5, 1000, 2.5); })); G.sfx('pop'); quiet(rain); hop(1.2);
    await m.say(T.burp, 'xe'); await rain; tho.x = gx - 5.6; tho.z = gz + 5; tho.yaw = .8; await m.say(T.aha);
    // bàn chải khổng lồ
    const bx = gx + 9.6, bz = gz + 9.4, br = m.prop(brushP, bx, 0, bz, { s: .8 }); free(); await m.go({ x: bx - 1.2, z: bz + 1 }, { say: T.brush, icon: '🪥', r: 2.6 });
    hold(); m.shot({ x: gx, z: gz + 2.4, y: 3.2, yaw: 0, dist: 16.5, pitch: .28 }); quiet(m.walk(gx + 5, gz + 7)); await br.move(gx + 3.6, 2.2, gz + 4, 800, 2);
    const foam = []; await m.tween(2600, u => { const k = Math.sin(u * PI * 7); br.g.rotation.z = -1.42; br.g.position.set(gx + 5 + k * 1.7, 2.5 + Math.sin(u * PI * 3) * .3, gz + 2.7); br.g.rotation.y = PI; const n = Math.floor(u * 16); while (foam.length < n) { const i = foam.length, f = m.prop(bubble, gx - 2.8 + (i * 5 % 16) * .37, 2.1 + (i * 3 % 4) * .55, gz + 1.7, { shadow: false, s: .8 + (i % 3) * .3 }); foam.push(f); } });
    G.sfx('star'); br.move(gx + 9, 0, gz + 3, 700, 1.5).catch(() => {}); br.g.rotation.set(0, 0, 0);
    // bọt bay lên đầu Thỏ
    await Promise.all(foam.map((f, i) => (i < 8 ? f.move(tho.x + Math.sin(i * 1.6) * .42, 2.5 + (i >> 2) * .5 + (i % 2) * .15, tho.z + Math.cos(i * 1.6) * .42, 900, 2) : f.move(gx - 7 + i * 1.1, 6.4 + (i % 3) * .8, gz + 1, 1800)))); await m.say(T.foam, 'xe'); sweets.forEach(s => s.remove());
    G.sfx('win'); tho.anim = 'cheer'; quiet(m.play('cheer', 1600)); await Promise.all([hop(.9), ...kids.map((k, i) => k.move(k.x, 0, k.z, 500 + i * 80, 1.2))]); await Promise.all([hop(.9), ...kids.map((k, i) => k.move(k.x, 0, k.z, 500 + i * 80, 1.2))]); tho.anim = 'idle';
  }

  const lines = () => [...new Set([...Object.values(T), ...Object.values(CLUE), ...AE.map(S), ...Object.keys(W).map(EN)])];
  C.mission({ id: 'nguyenam', kid: 'bum', area: 'phonics', skill: 'ph.am', title: 'Xe Răng Sún', icon: '🦷', giver: 'ngarage', levels: 3, total: [5, 6, 6], story: h => [`${h} ơi, Xe Răng Sún rụng mất răng giữa rồi!`, T.s2], end: T.end, steps, lines });
})();


// Nhiệm vụ "Bản đồ biết nhảy" (nhaydem): Bum là thuyền trưởng săn kho báu, Cua Càng nhảy trên tia số theo chân con.
// Bất ngờ: cồn cát cứ ngáy khò khò suốt buổi hoá ra là Cụ Rùa Biển ngủ quên, kho báu nằm ngay trên lưng cụ.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', GOLD = '#ffd23f';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = a => a[rnd(0, a.length - 1)], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), way = d => (d > 0 ? 'tiến' : 'lùi');
  const RAIN = ['#ff7a6b', '#ff9f43', '#ffd23f', '#57c84d', '#3fa9f5', '#8f7bff', '#ff7ac0'];

  // ---------- lời
  const P = {
    map: 'Đây là tia số. Sang phải số lớn dần, sang trái số nhỏ dần.', crab: 'Mình là Cua Càng! Con đi tới ô nào, mình nhảy tới ô đó!',
    none: 'Con chưa nhảy bước nào.', self: 'Con đừng đếm ô đang đứng nhé.',
    inv1: 'Cua Càng quên mất ô lúc đầu rồi!', inv2: 'Lúc đầu cua ở số mấy? Con tới ô đó nhé.', inv3: 'Mình đi ngược lại đường của cua nhé.', far: 'Từ đây mà nhảy tiến thì xa quá con ơi.',
    side: 'Con nhảy đủ bước, nhưng ngược phía rồi.', left: 'Số nhỏ hơn nằm ở bên trái.', right: 'Số lớn hơn nằm ở bên phải.', spy: 'Con tìm xem kho báu ở số mấy nhé.', less: 'Kho báu ở số nhỏ hơn số đó.', more: 'Kho báu ở số lớn hơn số đó.',
    wave: 'Ào! Sóng làm các số chạy lung tung rồi.', up: 'Con đi qua các số, từ bé đến lớn nhé.', small: 'Mình bắt đầu từ số bé nhất.', row: 'Các số lại đứng đúng hàng rồi!', two1: 'Mỗi lần cua nhảy tiến hai bước. Con đi theo dấu chân nhé.', two2: 'Mỗi lần cua nhảy lùi hai bước. Con đi theo dấu chân nhé.', by2: 'Mỗi lần cua nhảy tiến hai bước.', twoOk: 'Con biết vì mỗi lần nhảy là hai bước.',
    shell: 'Mỗi bước nhảy cần một vỏ sò. Con nhặt cho đủ nhé.', shell2: 'Mỗi lần nhảy cần một vỏ sò. Con nhặt cho đủ nhé.', few: 'Cua còn thiếu vỏ sò để tới viên ngọc.', many: 'Thừa vỏ sò rồi, cua không dùng hết.', step: 'Mình đếm từ ô ngay cạnh cua nhé.', jump2: 'Mỗi vỏ sò là một lần nhảy hai bước.', dry: 'Hoan hô! Chân mình khô ráo rồi!',
    lock: 'Chìa khoá ở bến cảng đó con. Mình tìm bác Vịt Bơ nhé!', duck: 'Cạp cạp! Con giải câu đố này, bác cho mượn chìa khoá.', watch: 'Con nhìn Cua Càng nhảy trên cầu ván nhé.', many1: 'Cua Càng vừa nhảy mấy bước?', bow: 'Mỗi bước nhảy là một cầu vồng. Con đếm cầu vồng nhé.', need: 'Cua cần nhảy mấy bước?', card: 'Mũi tên phải là tiến, trái là lùi. Con chọn thẻ nào?', test: 'Mình cho cua nhảy thử nhé.', short: 'Ôi, cua chưa tới nơi.', over: 'Ôi, cua chạy quá mất rồi.', there: 'Cua tới đúng chỗ rồi!', key: 'Giỏi lắm! Chìa khoá vàng của con đây.', back: 'Con mang chìa khoá về bãi biển nhé.',
    z1: 'Suỵt! Cồn cát kia vừa ngáy khò khò kìa!', z2: 'Ơ, cồn cát vừa nhúc nhích! Nước cũng lên rồi kìa!', z3: 'Cồn cát to hơn lúc nãy rồi, lạ quá!', z4: 'Cồn cát vừa ngáp một cái! Mình sợ quá!', hole: 'Chìa khoá đây rồi, mà rương ở đâu nhỉ?',
    f1: 'Hắt xì!', f2: 'Á! Cồn cát biết hắt xì! Mình bay mất rồi!', f3: 'Không phải cồn cát đâu. Đó là Cụ Rùa Biển ngủ quên!', f4: 'Kho báu nằm ngay trên lưng cụ! Mình mở khoá nào!',
  };
  const at = n => `Cua Càng đang ở số ${N[n]}.`, hop = d => `Con nhảy ${way(d)} ${N[Math.abs(d)]} bước nhé.`, then = d => `Rồi con nhảy ${way(d)} ${N[Math.abs(d)]} bước.`, did = d => `Con đã nhảy ${way(d)} ${N[Math.abs(d)]} bước.`, want = d => `Mình cần nhảy ${way(d)} ${N[Math.abs(d)]} bước.`, stand = n => `Con đang ở số ${N[n]}.`, pf = d => `Mình nhảy ${way(d)} ${N[Math.abs(d)]} bước trước.`, pl = d => `Sau đó mình nhảy ${way(d)} ${N[Math.abs(d)]} bước.`,
    came = (k, b) => `Cua nhảy tiến ${N[k]} bước thì tới số ${N[b]}.`, would = (k, x) => `Từ đây tiến ${N[k]} bước sẽ tới số ${N[x]}.`, off = (k, c) => `Kho báu cách số ${N[c]} đúng ${N[k]} bước.`, dist = k => `Con đang cách số đó ${N[k]} bước.`,
    pick = n => `Con chọn số ${N[n]}.`, next = n => `Sau số ${N[n]} là số nào con nhỉ?`, two = (n, d) => `Từ số ${N[n]}, cua nhảy ${way(d)} hai bước.`, start = n => `Cua bắt đầu từ số ${N[n]}.`, pearl = n => `Viên ngọc ở số ${N[n]}.`, got = n => `Con nhặt được ${N[n]} vỏ sò.`, cnt = n => `Con nhặt đủ ${N[n]} vỏ sò nhé.`, goal = n => `Cua muốn tới số ${N[n]}.`, ch = n => `Con chọn ${N[n]} bước.`, bows = n => `Đúng rồi, có ${N[n]} cầu vồng, là ${N[n]} bước.`, known = n => `Con biết vì cua nhảy đúng ${N[n]} bước.`,
    why = (a, d) => `Con biết vì từ ${N[a]} ${way(d)} ${N[Math.abs(d)]} bước là ${N[a + d]}.`, both = (a, d, e) => `Con biết vì từ ${N[a]} tiến ${N[d]} rồi lùi ${N[-e]} là ${N[a + d + e]}.`;

  // ---------- hình
  function drawCrab(q) {
    q.ball(0, .5, 0, .62, '#ff5f4a', { seg: 12, sy: .7, sz: .8 }); q.ball(0, .42, .32, .34, '#ffb39a', { seg: 8, sy: .6, sz: .6 }); q.box(0, .42, .53, .26, .06, .04, INK);
    for (const s of [-1, 1]) {
      q.cyl(s * .22, .8, .2, .05, .36, '#ff5f4a', { seg: 5 }); q.ball(s * .22, 1.22, .22, .18, '#ffffff', { seg: 8 }); q.ball(s * .2, 1.23, .37, .09, INK, { seg: 6 });
      q.ball(s * .86, .85, .2, .32, '#ff7a55', { seg: 8, sz: .6 }); q.cone(s * .76, 1.02, .2, .13, .4, '#ff7a55', { seg: 5, rz: s * .3 }); q.cone(s * 1.02, 1.02, .2, .13, .4, '#ff7a55', { seg: 5, rz: -s * .3 }); q.cyl(s * .55, .5, .1, .08, .42, '#ff5f4a', { seg: 5, rz: -s * .9 });
      for (let i = 0; i < 3; i++) q.box(s * .62, .06, -.28 + i * .24, .46, .12, .12, '#e0452f', { rz: -s * .5 });
    }
    q.cyl(0, .86, -.06, .36, .1, '#2b4c9b', { seg: 12 }); q.cyl(0, .92, -.06, .25, .22, '#ffffff', { seg: 12 });                                                                   // mũ thuỷ thủ
  }
  // cua sống: hop(x) nhảy một nhịp tới x, tự chạy nên không phải đợi
  function crab(m, x, z, y = 0) {
    let ax = x, bx = x, t0 = -9, now = 0, dur = .36, high = 1; const r = m.prop(p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, drawCrab, .95), (g, t) => { now = t; const u = Math.min(1, (t - t0) / dur); g.position.set(ax + (bx - ax) * u - x, u < 1 ? Math.sin(u * PI) * high : Math.abs(Math.sin(t * 3)) * .07, 0); g.rotation.z = u < 1 ? Math.sin(u * PI * 2) * .25 : Math.sin(t * 6) * .04; }), x, y, z, { shadow: false });
    r.hop = (to, o = {}) => { ax = o.now ? to : bx; bx = to; t0 = now; dur = o.ms ? o.ms / 1000 : .36; high = o.high || 1; }; return r;
  }
  const arc = (m, x, y, z, r, c) => m.prop(p => p.raw(new p.T.TorusGeometry(1, .13 / r, 6, 14, PI), 0, 0, 0, r, r, r, c, { flat: 1 }), x, y, z, { shadow: false });
  const plank = (p, x, n, w, y) => { if (y) for (const s of [-1, 1]) p.cyl(x + s * w * .3, -y, .5, .09, y + .05, '#8a5a34', { seg: 6 }); p.soft(x, 0, 0, w * .92, .2, 1.5, n % 2 ? '#e2a55f' : '#cf8f4a', { b: .08 }); if (y) { p.cyl(x, 0, -.95, .07, .8, '#8a5a34', { seg: 5 }); p.sign(x, .75, -.85, String(n), { w: w * .82, h: .95, bg: '#fffaf0', frame: '#7a5236' }); } else p.sign(x, .1, .92, String(n), { w: w * .82, h: .95, bg: '#fffaf0', frame: '#7a5236' }); };   // cầu cao: số ở sau; cầu thấp: số ở mặt trước
  // hàng ván có số để xem cua nhảy. trả { X(n), z }
  function planks(m, cx, z, a, b, w, y) { const len = b - a, X = n => cx + (n - a - len / 2) * w, g = m.prop(p => { for (let n = a; n <= b; n++) plank(p, X(n) - cx, n, w, y); }, cx, y, z, { shadow: false }); return { X, z, w, y, remove: g.remove }; }
  const drawPearl = p => { p.cyl(0, 0, 0, .5, .14, '#ff9fc4', { seg: 9, r2: .62 }); p.ball(0, .5, 0, .42, '#ffffff', { seg: 12 }); p.ball(-.13, .66, .27, .12, '#cfeaff', { seg: 6 }); };
  const drawShell = p => { p.ball(0, .3, 0, .62, '#ffb3c9', { seg: 10, sy: .5, sz: .85 }); for (let i = -2; i <= 2; i++) p.ball(i * .22, .44, .08, .14, i % 2 ? '#ffe3ec' : '#ff8fb0', { seg: 6, sy: 1.1, sz: 3 }); p.ball(0, .26, -.5, .2, '#ff8fb0', { seg: 6 }); };
  const drawKey = p => { p.ring(0, 1.05, 0, .42, .13, GOLD, { seg: 14 }); p.cyl(0, -.35, 0, .12, 1.05, GOLD, { seg: 7 }); p.box(.24, -.3, 0, .4, .16, .16, GOLD); p.box(.2, .02, 0, .32, .16, .16, GOLD); };
  const drawChest = open => p => { p.soft(0, 0, 0, 1.9, .95, 1.25, '#a8612c', { b: .1 }); for (const s of [-1, 1]) p.box(s * .7, 0, 0, .2, .98, 1.3, GOLD); if (!open) { p.cyl(-.95, .95, 0, .62, 1.9, '#c0743a', { rz: -PI / 2, seg: 12 }); p.box(0, .7, .63, .36, .42, .12, GOLD); } else { p.box(0, .9, -.75, 1.9, 1.15, .2, '#c0743a', { rx: -.3 }); for (let i = 0; i < 9; i++) p.ball(-.7 + (i % 5) * .35, 1 + (i % 2) * .14, -.25 + (i % 3) * .25, .22, i % 3 ? GOLD : '#ffffff', { seg: 7 }); } };
  const drawMound = p => { p.ball(0, 0, 0, 2.1, '#edbd72', { seg: 16, sy: .62, sz: .8 }); p.ball(1.5, 0, .4, .9, '#e6b265', { seg: 9, sy: .5 }); p.ball(-1.5, 0, .5, .8, '#e6b265', { seg: 9, sy: .5 }); p.cyl(.5, 1.1, 0, .05, .9, '#8a5a34', { seg: 5 }); p.box(.8, 1.6, 0, .6, .38, .05, '#ff5d5d'); };
  const drawTurtle = p => {
    p.ball(0, .75, 0, 2, '#3f9c63', { seg: 18, sy: .62, sz: .85 }); p.cyl(0, .5, 0, 2.08, .28, '#e9d38a', { seg: 20 });
    for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047 + .5) * 1.25, 1.52, Math.sin(i * 1.047 + .5) * 1.02, .42, '#2f7d4d', { seg: 7, sy: .35 });
    for (const s of [-1, 1]) { p.ball(s * 1.7, .3, 1.05, .8, '#8fd08a', { seg: 9, sy: .3, sz: .55, ry: -s * .6 }); p.ball(s * 1.6, .25, -1.1, .55, '#8fd08a', { seg: 8, sy: .3, sz: .6, ry: s * .5 }); }
    p.ball(0, 1.15, 2, .8, '#a5de9d', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .33, 1.35, 2.62, .15, INK, { seg: 8 }); p.ball(s * .29, 1.4, 2.74, .05, '#ffffff', { seg: 5 }); p.ring(s * .34, 1.34, 2.74, .27, .035, '#7a5236', { seg: 14 }); p.ball(s * .55, 1, 2.52, .14, '#ff9fb2', { seg: 6 }); } p.box(0, .86, 2.75, .42, .06, .05, '#3b6b45');
  };
  const drawCrown = p => { p.cyl(0, 0, 0, .55, .32, GOLD, { seg: 14, open: 1, r2: .62 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.cone(Math.cos(a) * .57, .28, Math.sin(a) * .57, .16, .4, GOLD, { seg: 5 }); p.ball(Math.cos(a) * .58, .74, Math.sin(a) * .58, .12, '#ffffff', { seg: 7 }); } };

  // ---------- TIA SỐ: con đi trên ô, cua nhảy theo. q: { key, label, from: số cua đứng, path: các ô cua nhảy qua khi giải, ans, arcs, ask, explain(số), why: câu giải thích, show: đường cua nhảy lại sau khi đúng }
  function line(m, lv, q) {
    const vals = [q.from, q.ans, ...q.path], lo = Math.min(...vals), hi = Math.max(...vals), w0 = lv === 1 ? 0 : clamp(lo - rnd(1, Math.max(1, 9 - (hi - lo))), Math.max(0, hi - 9), 10), SP = 1.88, X = n => (n - w0 - 5) * SP - .4;
    let pos = q.from, cr, api, bad = 0, arcs = []; const clear = () => arcs.splice(0).forEach(a => a.remove());
    const draw = () => { clear(); if (!q.arcs) return; const d = Math.sign(pos - q.from); for (let n = q.from, i = 0; n !== pos; n += d, i++) arcs.push(arc(m, api.at.x + X(n + d / 2), .1, api.at.z - 2.1, SP / 2, RAIN[i % 7])); };
    const go = (n, o) => { pos = n; cr.hop(api.at.x + X(n), o); draw(); }, count = async l => { for (const n of l) { go(n); G.sfx('pop'); await m.say(N[n], 'cua'); await m.nap(200); } };
    return m.make({
      key: q.key, label: q.label,
      build: a => {
        api = a; cr = crab(m, a.at.x + X(q.from), a.at.z - 1.6);
        for (let i = 0; i <= 10; i++) { const n = w0 + i, c = n === q.from ? GOLD : i % 2 ? '#8fe3ea' : '#c8f1ff'; a.pad(X(n), -3.5, `<span style="font-size:${n > 9 ? 37 : 46}px;line-height:46px;margin:0 ${n > 9 ? -6 : 0}px">${n}</span>`, () => { if (n === pos) return; go(n); m.jump(); }, { pad: false, r: .95, y: 2.55, build: p => { p.cyl(0, 0, 0, .9, .12, INK, { seg: 18 }); p.cyl(0, .02, 0, .8, .15, c, { seg: 18, flat: 1 }); } }); }
      },
      check: () => pos === q.ans || 'o' + pos, reset: () => go(q.from), okAt: [9.6, 3.4], shot: { z: -.6, y: 1.6, dist: 22, pitch: .6 },
      wrong: () => { const t = bad++ ? q.ans - 1 : q.ans + 1; go(t < w0 || t > w0 + 10 ? q.ans + (t < w0 ? 1 : -1) : t); },
      solve: async fast => { if (fast) return go(q.ans); await m.nap(300); await count(q.path); },
      ask: q.ask, explain: r => m.say(q.explain(+String(r).slice(1))),
      after: async () => { const [a0, ...way0] = q.show || [q.from, ...q.path]; clear(); go(a0); await m.nap(450); if (lv === 1) await count(way0); else for (const n of way0) { go(n); G.sfx('pop'); await m.nap(480); } await m.say(q.why); clear(); },   // mức 1 đếm thành tiếng, mức 2 và 3 cua nhảy lại rồi nói vì sao
    }).then(r => { cr.remove(); return r; });
  }
  const run = (a, d) => Array.from({ length: Math.abs(d) }, (_, i) => a + Math.sign(d) * (i + 1));
  // nhảy một chặng
  const leap = (m, lv, a, d, pre = []) => line(m, lv, { key: `${d > 0 ? 'tien' : 'lui'}-${a}-${Math.abs(d)}`, label: `Từ ${a} ${way(d)} ${Math.abs(d)} bước`, from: a, ans: a + d, path: run(a, d), arcs: lv < 3, why: why(a, d), ask: again => m.say([...(again ? [] : pre), at(a), hop(d)]),
    explain: g => (g === a ? [P.none, want(d)] : Math.sign(g - a) === Math.sign(d) && Math.abs(g - a) === Math.abs(d) - 1 ? [did(g - a), want(d), P.self] : [did(g - a), want(d)]) });
  // hai chặng: tiến rồi lùi
  const leap2 = (m, lv, a, d, e) => line(m, lv, { key: `hai-${a}-${d}-${-e}`, label: `Từ ${a} tiến ${d}, lùi ${-e}`, from: a, ans: a + d + e, path: [...run(a, d), ...run(a + d, e)], why: both(a, d, e), ask: () => m.say([at(a), hop(d), then(e)]), explain: g => [stand(g), pf(d), pl(e)] });

  // ---------- kho câu
  const FWD = { 1: () => [rnd(1, 6), rnd(2, 3)], 2: () => [rnd(6, 13), rnd(3, 5)] }, BACK = { 1: () => [rnd(5, 9), -rnd(2, 3)], 2: () => [rnd(11, 18), -rnd(3, 5)], 3: () => [rnd(12, 19), -rnd(5, 7)] };

  C.mission({ id: 'nhaydem', kid: 'bum', area: 'so', skill: 'so.tia', title: 'Bản đồ biết nhảy', icon: '🦀', giver: 'nbeach', levels: 3, total: [5, 6, 6],
    story: h => [`Thuyền trưởng ${h} ơi, cô nhặt được bản đồ kho báu!`, 'Muốn tìm ra, mình phải nhảy đúng trên tia số.', 'Con giúp cô nhé?'],
    end: h => [`Cụ Rùa tặng con vương miện ngọc trai! Cám ơn thuyền trưởng ${h}!`],
    steps: async (m, lv) => {
      const b = C.blocks.beach, bx = b.x, bz = b.z, mx = bx - 7.4, mz = bz - .3, say = (t, who) => m.say(t, who || 'cua'), pearls = []; let size = 1, bubble = null;
      m.prop(p => { p.slab(0, 0, 21.4, 2.3, '#f3cd86', .05); for (const s of [-1, 1]) p.slab(0, s * 1.15, 21.4, .12, '#c98a4b', .07); }, bx - .4, 0, bz + 4.5, { shadow: false });
      const mound = m.prop(drawMound, mx, 0, mz, { sr: 2.2 });
      // đúng một câu: thêm một viên ngọc quanh cồn cát, và cồn cát lại nhúc nhích
      const reward = async t => {
        const i = pearls.length, a = .25 + i * .52, g = m.prop(drawPearl, bx, .3, bz + 5, { sr: .7 }); pearls.push(g); C.freeze(true);
        m.shot({ x: mx + 1, z: mz + 2, y: 1.3, yaw: 0, dist: 12, pitch: .38 }); await g.move(mx + Math.cos(a) * 3.1, 0, mz + Math.sin(a) * 2.7, 900, 3); G.sfx('star');
        const s0 = size; size += .07; if (!bubble) bubble = m.label('<div class="CT-c item bare">💤</div>', () => ({ x: mx + .4, y: 2.3 * size + .8, z: mz }), { far: 200, ref: 20 });
        await m.tween(900, u => { mound.g.scale.setScalar(s0 + (size - s0) * u + Math.sin(u * PI * 4) * .05); mound.g.rotation.z = Math.sin(u * PI * 6) * .05 * (1 - u); }); await say(t); m.shot(null); C.freeze(false);
      };

      // mở đầu: cua chui ra
      C.freeze(true); m.shot({ x: bx + 1, z: bz + 3, y: 1.5, yaw: 0, dist: 15, pitch: .4 }); const c0 = crab(m, bx + 5, bz + 3); for (let i = 1; i < 4; i++) { c0.hop(bx + 5 - i * 1.6); G.sfx('pop'); await m.nap(420); } await say(P.crab); c0.remove(); m.shot(null); C.freeze(false);

      // 1. nhảy tiến (mức 3: tìm ngược ô lúc đầu)
      if (lv < 3) await leap(m, lv, ...FWD[lv](), [P.map]);
      else { const k = rnd(3, 5), a = rnd(4, 13), e = a + k; await line(m, lv, { key: `nguoc-${e}-${k}`, label: `Tiến ${k} bước thì tới ${e}, lúc đầu ở đâu`, from: e, ans: a, path: run(e, -k), show: [a, ...run(a, k)], why: why(a, k), ask: () => m.say([P.inv1, came(k, e), P.inv2]), explain: g => (g === e ? [P.none, P.inv3] : g + k > 20 ? [P.far, P.inv3] : [stand(g), would(k, g + k), P.inv3]) }); }
      await reward(P.z1);

      // 2. sóng cuốn các số: xếp lại, hoặc nhảy cách hai
      const st = lv === 1 ? 1 : lv === 2 ? 2 : -2, s = lv === 1 ? rnd(1, 7) : lv === 2 ? rnd(2, 12) : rnd(13, 20), seq = [0, 1, 2, 3].map(i => s + i * st), posts = [], lure = lv === 1 ? [] : lv === 2 ? [s + 3] : [s - 1, s - 5];
      await m.order({ key: `day-${s}-${st}`, label: seq.join(', '), gap: lv === 1 ? 5 : lv === 2 ? 4.4 : 3.9, items: [...seq.map((n, i) => ({ html: String(n), n, pos: i })), ...lure.map(n => ({ html: String(n), n }))],
        ask: () => m.say(lv === 1 ? [P.wave, P.up] : [start(s), lv === 2 ? P.two1 : P.two2]), explain: (o, p) => [pick(o.n), p === 0 ? (lv === 1 ? P.small : start(s)) : lv === 1 ? next(seq[p - 1]) : two(seq[p - 1], st)], placed: async (o, p) => { posts.push(m.prop(q => plank(q, 0, o.n, 1.7, 0), bx - 3.6 + p * 2.4, 0, bz + 8.8, { shadow: false })); await m.nap(150); }, after: lv === 1 ? P.row : P.twoOk });
      posts.forEach(g => g.remove()); await reward(P.z2);

      // 3. lấy vỏ sò: mỗi bước (mức 3: mỗi lần nhảy hai bước) một vỏ
      { const by = lv === 3 ? 2 : 1, n = lv === 1 ? rnd(2, 4) : lv === 2 ? rnd(4, 6) : rnd(3, 5), a = lv === 1 ? rnd(1, 6) : lv === 2 ? rnd(5, 13) : rnd(3, 19 - n * 2), e = a + n * by, w = Math.min(1.75, 14 / (e - a + 3)), L = planks(m, bx + 4, bz + .3, a - 1, Math.min(20, e + 1), w, 1.2), cr = crab(m, L.X(a), L.z + .3, 1.3), sh = [], pr = m.prop(drawPearl, L.X(e), 1.4, L.z + .3, { shadow: false });
        const arcs = lv === 1 ? run(a, n).map((k, i) => arc(m, L.X(k - .5), 1.5, L.z + 1, w / 2, RAIN[i])) : [];
        await m.count({ key: `vo-${a}-${e}-${by}`, label: by === 2 ? `Từ ${a} tới ${e}, mỗi lần nhảy 2 bước` : `Từ ${a} tới ${e} mấy bước`, n, item: { icon: '🐚', build: drawShell }, ask: () => m.say([at(a), pearl(e), ...(by === 2 ? [P.by2, P.shell2] : [P.shell])]),
          explain: (g, k) => [got(g), g < k ? P.few : P.many, by === 2 ? P.jump2 : P.step], guide: k => m.say(cnt(k)),
          after: async () => { arcs.forEach(x => x.remove()); for (let i = 1; i <= n; i++) { sh.push(m.prop(p => p.at(0, 0, 0, 0, drawShell, .8), L.X(a + i * by), 1.4, L.z + .55, { shadow: false })); cr.hop(L.X(a + i * by), { high: 1.3 }); G.sfx('pop'); await m.say(N[i], 'cua'); await m.nap(150); } pr.remove(); await say(P.dry); } });
        for (const g of [cr, L, ...sh]) g.remove(); await reward(P.z3); }

      // 4. sang bến cảng tìm chìa khoá: bác Vịt đố trên cầu ván
      await m.go('port', { say: P.lock, icon: '🔑' });
      { const pt = C.place('port'), duck = t => m.say(t, 'nport'), a = lv === 1 ? rnd(1, 4) : lv === 2 ? rnd(6, 12) : rnd(7, 13), p3 = one([[5, 2], [6, 2], [5, 1], [6, 3], [4, 1]]), k = lv === 1 ? rnd(2, 4) : lv === 2 ? rnd(4, 6) : p3[0] - p3[1], e = a + k, lo = lv === 1 ? 0 : lv === 2 ? a - 1 : a - 5, hi = Math.min(20, lv === 1 ? 9 : lv === 2 ? e + 2 : a + 7), w = Math.min(1.75, 17 / (hi - lo + 1)), L = planks(m, pt.x, pt.z - .8, lo, hi, w, 0), cr = crab(m, L.X(a), L.z - .1, .25), flag = m.prop(p => { p.cyl(0, 0, 0, .06, 2.1, '#8a5a34', { seg: 5 }); p.box(.4, 1.5, 0, .8, .5, .06, '#ff5d5d'); }, L.X(e), .2, L.z - .55, { shadow: false }); if (lv === 1) flag.remove();
        let bow = [], shown = false; const moves = async (l, quiet) => { cr.hop(L.X(a), { ms: 300 }); await m.nap(500); for (const n of l) { cr.hop(L.X(n)); G.sfx('pop'); if (!quiet) await m.say(N[n], 'cua'); await m.nap(quiet ? 480 : 150); } };
        const opts = lv === 3 ? [[p3[0], p3[1]], [p3[0], p3[1] + 1], [p3[1] + 1, p3[0] - 1]] : lv === 2 ? [k, k - 1, k + 1] : [k, k + 1, k - 1];
        await m.choose({ key: `may-${lv}-${a}-${e}${lv === 3 ? '-' + p3[0] : ''}`, label: `Từ ${a} tới ${e}`, at: 'port', options: opts.map((o, i) => ({ ok: i === 0, o, html: lv === 3 ? `<span style="font-size:52px">➡️ ${o[0]}</span><span style="font-size:52px">⬅️ ${o[1]}</span>` : `${o}` })),
          ask: async again => {
            if (!again && !shown) await duck(P.duck);
            if (lv === 1) { if (!shown) { shown = true; await duck(P.watch); for (let i = 1; i <= k; i++) { cr.hop(L.X(a + i)); G.sfx('pop'); await m.nap(480); bow.push(arc(m, L.X(a + i - .5), 1, L.z + 1.05, w / 2, RAIN[i - 1])); } } await duck([P.many1, P.bow]); }
            else { shown = true; await duck(lv === 2 ? [at(a), goal(e), P.need] : [at(a), goal(e), P.card]); }
          },
          explain: async x => { if (lv === 1) return duck([ch(x.o), P.bow]); if (lv === 2) await duck([ch(x.o), P.test]); else await duck([pf(x.o[0]), pl(-x.o[1]), P.test]); const to = lv === 2 ? a + x.o : a + x.o[0] - x.o[1]; await moves(lv === 2 ? run(a, x.o) : [...run(a, x.o[0]), ...run(a + x.o[0], -x.o[1])]); await say(to < e ? P.short : P.over); cr.hop(L.X(a), { ms: 500, high: 2 }); await m.nap(500); },
          after: async () => { if (lv === 1) return duck(bows(k)); await moves(lv === 2 ? run(a, k) : [...run(a, p3[0]), ...run(a + p3[0], -p3[1])], true); if (lv === 2) await duck(known(k)); else await say(P.there); } });
        cr.remove(); L.remove(); flag.remove(); bow.forEach(g => g.remove()); await m.say(P.key, 'nport'); m.carry({ build: drawKey }); G.sfx('star'); await m.go('beach', { say: P.back, icon: '🏖️' }); m.carry(null); }
      const key = m.prop(drawKey, mx + 3.4, .6, mz + 1.2, { shadow: false }); await say(P.hole);

      // 5. nhảy lùi
      await leap(m, lv, ...BACK[lv]()); await reward(P.z4);
      // 6. mức 2: tiến rồi lùi; mức 3: suy luận khoảng cách
      if (lv === 2) await leap2(m, lv, rnd(5, 13), rnd(3, 5), -rnd(1, 2));
      if (lv === 3) { const c = rnd(7, 13), d = one([-1, 1]) * rnd(3, 6); await line(m, lv, { key: `cach-${c}-${d}`, label: `Cách ${c} đúng ${Math.abs(d)} bước, ${d < 0 ? 'nhỏ' : 'lớn'} hơn`, from: c, ans: c + d, path: run(c, d), why: why(c, d), ask: () => m.say([off(Math.abs(d), c), d < 0 ? P.less : P.more, P.spy]), explain: g => (g === c ? [P.none, off(Math.abs(d), c)] : g === c - d ? [P.side, d < 0 ? P.left : P.right] : [dist(Math.abs(g - c)), off(Math.abs(d), c), d < 0 ? P.left : P.right]) }); }

      // ---------- kết: cồn cát hắt xì
      C.freeze(true); m.shot({ x: mx + .6, z: mz + 1.6, y: 1.8, yaw: .12, dist: 14, pitch: .34 }); P0(m, mx, mz); const cr = crab(m, mx + 3.2, mz + 2.4); await m.nap(700);
      await m.tween(1300, u => { mound.g.rotation.z = Math.sin(u * PI * 12) * .08 * u; mound.g.scale.setScalar(size * (1 + u * .12)); }); if (bubble) bubble.remove();
      const boom = m.label('<div class="CT-c" style="font-size:72px;background:#ffd23f">HẮT XÌ!</div>', { x: mx, y: 4.6, z: mz }, { far: 200, ref: 20 }), bits = Array.from({ length: 12 }, (_, i) => m.prop(p => p.ball(0, .2, 0, .3, '#edbd72', { seg: 6 }), mx, .6, mz, { shadow: false }));
      const turtle = m.prop(drawTurtle, mx, -.5, mz, { sr: 2.4, ry: .35 }), chest = m.prop(p => p.at(0, 0, 0, 0, drawChest(false), .95), mx, 1.35, mz, { shadow: false, ry: .35 }); mound.remove(); G.sfx('win'); m.say(P.f1, 'cua').catch(() => {});
      cr.remove(); const fly = m.prop(p => p.at(0, 0, 0, 0, drawCrab, .95), mx + 3.2, 0, mz + 2.4);
      await Promise.all([turtle.move(mx, 0, mz, 700), chest.move(mx, 1.85, mz, 700), fly.move(mx + 4.4, 0, mz + 1.4, 1300, 4), ...bits.map((g, i) => g.move(mx + Math.cos(i * .524) * 4, -.4, mz + Math.sin(i * .524) * 3, 1000, 2.6))]); bits.forEach(g => g.remove()); await m.nap(500); boom.remove();
      await say(P.f2); await m.say(P.f3); await say(P.f4);
      await key.move(mx + .3, 2.3, mz + 1.2, 1000, 1.5); G.sfx('star'); key.remove(); chest.remove(); m.prop(p => p.at(0, 0, 0, 0, drawChest(true), .95), mx, 1.85, mz, { shadow: false, ry: .35 });
      // ngọc trai bay lên thành vòng đèn quanh mai rùa, vương miện đội lên đầu con
      await Promise.all(pearls.map((g, i) => g.move(mx + Math.cos(.15 + i * .62) * 3.2, .1 + (i % 2) * .5, mz + Math.sin(.15 + i * .62) * 2.9, 900, 2.5)));
      if (C.auto && C.auto !== 'walk') C.tp(mx + 2.9, mz + 4.6); else await m.walk(mx + 2.9, mz + 4.6); m.shot({ x: mx + 1.2, z: mz + 2.4, y: 1.9, yaw: .1, dist: 14, pitch: .34 }); m.carry({ build: drawCrown }); G.sfx('star'); await m.play('cheer', 1200);
    },
    lines: () => {
      const r = (a, b, f) => Array.from({ length: b - a + 1 }, (_, i) => f(a + i)), K = f => r(1, 20, k => [f(k), f(-k)]).flat(), out = [...Object.values(P), ...N];
      for (const f of [at, stand, pick, next, start, pearl, goal]) out.push(...r(0, 20, f)); out.push(...K(did), ...r(1, 7, k => [hop(k), hop(-k), then(k), then(-k), want(k), want(-k), pf(k), pl(-k), cnt(k), ch(k), bows(k), known(k)]).flat(), ...r(1, 12, got), ...r(1, 20, dist), ...r(0, 20, n => [two(n, 2), two(n, -2)]).flat());
      for (let k = 3; k <= 5; k++) for (let n = 3; n <= 20; n++) out.push(came(k, n), would(k, n)); for (let k = 3; k <= 6; k++) for (let c = 7; c <= 13; c++) out.push(off(k, c));
      for (const [a0, a1, k0, k1, g] of [[1, 6, 2, 3, 1], [4, 13, 3, 5, 1], [7, 13, 3, 6, 1], [5, 9, 2, 3, -1], [11, 18, 3, 5, -1], [12, 19, 5, 7, -1], [7, 13, 3, 6, -1]]) for (let a = a0; a <= a1; a++) for (let k = k0; k <= k1; k++) out.push(why(a, g * k)); for (let a = 5; a <= 13; a++) for (const d of [3, 4, 5]) for (const e of [-1, -2]) out.push(both(a, d, e)); return [...new Set(out)];
    } });
  // đưa hai bé ra chỗ nhìn rõ cồn cát mà không che máy quay
  function P0(m, mx, mz) { if (C.auto && C.auto !== 'walk') C.tp(mx + 6.4, mz + 3.4); else m.walk(mx + 6.4, mz + 3.4).catch(() => {}); }
})();


// Nhiệm vụ "Thợ sơn và cái cổng có đuôi": mưa rửa trôi màu của phố; con pha sơn cho cổng công viên, xe, mái nhà,
// và gặp Tắc Kè Bông, giẫm vào sơn nào là đổi sang màu ấy
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', CREAM = '#fff6e6', TIN = '#d5dfeb', GREY = '#c3c8d2', GREY2 = '#dde1e8', cap = s => s[0].toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (!G.learn.SKILLS['ve.mau']) Object.assign(G.learn.SKILLS, { 've.mau': 'Pha màu' });

  // ---------- màu: r = công thức
  const K = {
    do: { t: 'đỏ', h: '#f0303f' }, vang: { t: 'vàng', h: '#ffd21a' }, duong: { t: 'xanh dương', h: '#2a66e0' }, trang: { t: 'trắng', h: '#ffffff' },
    cam: { t: 'cam', h: '#ff8a1a', r: ['do', 'vang'] }, la: { t: 'xanh lá', h: '#35b04a', r: ['vang', 'duong'] }, tim: { t: 'tím', h: '#8a45cf', r: ['do', 'duong'] }, hong: { t: 'hồng', h: '#ff94bd', r: ['do', 'trang'] }, troi: { t: 'xanh da trời', h: '#86cdff', r: ['duong', 'trang'] },
    lanon: { t: 'xanh lá non', h: '#a6dc2e', r: ['vang', 'vang', 'duong'] }, lanhat: { t: 'xanh lá nhạt', h: '#a9e6b0', r: ['vang', 'duong', 'trang'] }, timnhat: { t: 'tím nhạt', h: '#cdb0f5', r: ['do', 'duong', 'trang'] }, camnhat: { t: 'cam nhạt', h: '#ffcb94', r: ['do', 'vang', 'trang'] },
    vangnhat: { t: 'vàng nhạt', h: '#fff0a0' }, nau: { t: 'nâu', h: '#8a6248' },
  };
  // trộn một danh sách sơn thì ra màu gì
  const mix = l => { const n = k => l.filter(x => x === k).length, hs = ['do', 'vang', 'duong'].filter(n), w = n('trang'); if (!hs.length) return w ? 'trang' : null; if (hs.length === 3) return 'nau'; if (hs.length === 1) return w ? { do: 'hong', vang: 'vangnhat', duong: 'troi' }[hs[0]] : hs[0]; const b = hs[0] === 'vang' ? 'la' : hs[1] === 'vang' ? 'cam' : 'tim'; return w ? b + 'nhat' : b === 'la' && n('vang') > n('duong') ? 'lanon' : b; };

  // ---------- câu nói
  const S = {
    tron: k => (k === 'lanon' ? 'Vàng nhiều hơn xanh dương thì ra xanh lá non.' : K[k].r.length > 2 ? `${cap(K[K[k].r[0]].t)}, ${K[K[k].r[1]].t}, thêm trắng, ra ${K[k].t}.` : `${cap(K[K[k].r[0]].t)} trộn với ${K[K[k].r[1]].t} ra ${K[k].t}.`),
    cong: k => `Con pha màu ${K[k].t} để sơn cổng công viên nhé.`, san: (g, k) => `Cổng cần màu ${K[g].t}. Có ${K[k].t} rồi, con thêm gì nhỉ?`, ra: k => `Con pha ra màu ${K[k].t} rồi.`, chi: k => `Trong thùng chỉ có màu ${K[k].t}.`, can: k => `Mình cần màu ${K[k].t} cơ.`, khongCo: (g, k) => `Màu ${K[g].t} không cần sơn ${K[k].t}.`,
    giam2: (a, b) => `Đố cậu: tớ giẫm ${K[a].t}, rồi giẫm ${K[b].t}, thì ra màu gì?`, giam3: (a, b) => `Đố cậu: tớ giẫm ${K[a].t}, ${K[b].t}, rồi trắng, thì ra màu gì?`, la1: k => `Đây là màu ${K[k].t}.`,
    hai: ([a, b]) => `Hai xô này: ${K[a].t} và ${K[b].t}.`, xe: k => `Xe này muốn sơn màu ${K[k].t}.`, xeCo: (t, h) => `Xe muốn màu ${K[t].t}. Mình có ${K[h].t} rồi.`, xo: k => `Xô này là sơn ${K[k].t}.`, xeSai: (h, n) => `${cap(K[h].t)} thêm ${K[n].t} thì ra ${K[mix([h, n])].t}.`, van: k => `Thêm ${K[k].t} thì vẫn là ${K[k].t} thôi.`,
    mai: k => `Mái nhà của tớ phải màu ${K[k].t} cơ!`, tim1: k => `Con tìm ba bạn màu ${K[k].t}, là ${K[K[k].r[0]].t} trộn ${K[K[k].r[1]].t}.`, tim2: k => `Con tìm ba bạn có màu ${K[K[k].r[0]].t} trộn với ${K[K[k].r[1]].t}.`, tim3: k => `Con tìm ba bạn có sơn ${K[k].t} trộn vào.`, ban: k => `Bạn này màu ${K[k].t}.`,
    trang: n => (n ? `Thùng này có ${G.NUM[n]} phần trắng.` : 'Thùng này không có phần trắng nào.'),
  };
  const T = {
    pha2: 'Con bước vào hai xô sơn để pha nhé.', non: 'Con pha xanh lá non: vàng nhiều hơn xanh dương nhé.', pha3: 'Con pha đủ ba phần sơn nhé.', trong: 'Thùng còn trống con ạ.', them: 'Con thêm một màu khác nữa nhé.', itVang: 'Con cho thêm vàng nữa nhé.',
    xe: 'Con lên xe chở sơn tới công viên nhé.', doc: 'Con mang sơn tới chỗ cái cổng nhé.', duoi: 'Đẹp quá! Ơ kìa, cái cổng mọc đuôi!', b1: 'Suỵt! Tớ là Tắc Kè Bông, tớ đang trốn!', b2: 'Tớ giẫm vào sơn nào là tớ đổi màu ấy!', lai: 'Con lại gần xem ai trên đó nhé.', di: 'Cho tớ ngồi lên đầu cậu đi sơn cùng nhé!',
    gara: 'Mình sang gara, mấy chiếc xe đang đợi sơn.', sort: 'Trộn hai xô ra màu nào, con mang tới xe màu ấy nhé.', sort3: 'Còn thiếu sơn gì? Con đi tới xô ấy nhé.', bim: 'Bim bim! Xe nào cũng đẹp quá!',
    ve: 'Mình về xưởng vẽ, sơn nhà mới cho Bông nhé.', nha: 'Nhà mới của tớ đây! Mà chưa có màu nào.', nhat: 'Con đi từ màu nhạt nhất đến màu đậm nhất nhé.', nhat3: 'Thùng nào cũng có một phần xanh dương.', dam: 'Vẫn còn màu nhạt hơn màu này.', cang: 'Càng nhiều trắng thì màu càng nhạt.', rao: 'Hàng rào từ nhạt tới đậm, đẹp chưa kìa!',
    tron: 'Bạn tớ chơi trốn tìm khắp sân đấy.', san: 'Vàng có sẵn rồi, không cần trộn.', du: 'Tìm được hết rồi! Vào nhà thôi các bạn ơi!',
    nhay: 'Vui quá! Tớ giẫm hết các màu luôn!', ngua: 'Ơ, sơn làm tớ ngứa mũi. Hắt... hắt...', xem: 'Bông sao thế nhỉ? Con lại gần xem nào.', xi: 'Xì! Ôi, cả tớ lẫn nhà thành chấm bi rồi!', thich: 'Ha ha! Tớ thích nhà chấm bi nhất trên đời!',
  };
  const story = h => [`${h} ơi, mưa đêm qua rửa trôi hết màu của phố rồi!`, 'Con làm thợ sơn, pha màu giúp chú nhé?'], end = 'Phố mình lại rực rỡ rồi. Cám ơn thợ sơn nhí!';

  // ---------- hình trên nhãn
  const ST = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block">${s}</svg>`;
  const drop = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${c ? `<path d="M0-40C16-16 30-4 30 14A30 28 0 0 1-30 14C-30-4-16-16 0-40Z" fill="${c}" ${ST}/><path d="M-15 12Q-14 26 0 29" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>` : `<path d="M0-40C16-16 30-4 30 14A30 28 0 0 1-30 14C-30-4-16-16 0-40Z" fill="#fff" ${ST} stroke-dasharray="9 8"/><text y="28" text-anchor="middle" font-size="44" font-weight="900" fill="${INK}">?</text>`}</g>`;
  const plus = (x, y) => `<path d="M${x - 13} ${y}H${x + 13}M${x} ${y - 13}V${y + 13}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`, arrow = (x, y) => `<path d="M${x - 18} ${y}H${x + 14}M${x + 2} ${y - 13}L${x + 16} ${y}L${x + 2} ${y + 13}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ICON = {
    cong: c => `<path d="M8 96V44A42 42 0 0 1 92 44V96H74V46A24 24 0 0 0 26 46V96Z" fill="${c}" ${ST}/>`,
    xe: c => `<path d="M6 74V52Q8 44 22 42L34 20H70L84 42Q96 44 96 56V74Z" fill="${c}" ${ST}/><path d="M34 42L41 28H65L73 42Z" fill="#dff4ff" ${ST}/><circle cx="28" cy="76" r="12" fill="${INK}"/><circle cx="74" cy="76" r="12" fill="${INK}"/><circle cx="28" cy="76" r="5" fill="#fff"/><circle cx="74" cy="76" r="5" fill="#fff"/>`,
    mai: c => `<path d="M18 48H82V94H18Z" fill="#fff" ${ST}/><path d="M42 94V68H58V94" fill="#e9b06a" ${ST}/><path d="M4 54L28 14H72L96 54Z" fill="${c}" ${ST}/>`,
  };
  // phép pha: giọt + giọt → vật cần sơn
  const eq = (list, n, icon, goal, px) => { let s = '', x = 40; for (let i = 0; i < n; i++) { if (i) { s += plus(x - 5, 52); x += 40; } s += drop(x, 50, list[i] ? K[list[i]].h : null); x += 50; } s += arrow(x, 52) + `<g transform="translate(${x + 30} 2)">${ICON[icon](K[goal].h)}</g>`; return svg(x + 136, 104, px || (n > 2 ? 360 : 290), s); };
  const two = ([a, b], px = 150) => svg(170, 96, px, drop(38, 48, K[a].h) + plus(85, 50) + drop(132, 48, K[b].h));
  const want = (k, px = 118) => svg(102, 92, px, ICON.xe(K[k].h));
  const parts = n => svg(150, 140, 120, drop(75, 46, K.duong.h) + range(0, n - 1).map(i => drop(75 + (i - (n - 1) / 2) * 46, 112, '#ffffff', .62)).join(''));

  // ---------- vật trong cảnh
  const L = (c, k = .45) => '#' + new window.THREE.Color(c).lerp(new window.THREE.Color('#ffffff'), k).getHexString();
  // Tắc Kè Bông: nhìn ngang, đầu hướng +x, mắt lồi to, mào nhọn, đuôi cuộn ốc. c: một màu, hoặc danh sách màu (chấm bi)
  const cham = c => p => {
    let i = 0; const many = Array.isArray(c), a = many ? c[0] : c, W = k => (many ? c[k] : a), spot = () => (many ? c[1 + i++ % (c.length - 1)] : L(a, .4)), T = p.T;
    p.ball(0, 1.12, 0, 1.18, a, { sy: .74, sz: .58, seg: 16, rz: .08 }); p.ball(.1, .86, 0, .95, L(a, .55), { sy: .56, sz: .56, seg: 12 });
    for (let k = 0; k < 6; k++) p.cone(-.85 + k * .32, 1.74 + Math.sin(k * .62 + .3) * .2, 0, .15, .32, spot(), { seg: 5 });
    p.ball(1.22, 1.5, 0, .68, W(2), { seg: 14, sz: .82 }); p.ball(1.68, 1.34, 0, .42, W(2), { seg: 12, sz: .92, sy: .8 }); p.cone(.98, 1.8, 0, .46, 1.05, W(1), { seg: 8, rz: .55 });
    const S2 = []; for (let k = 0; k <= 26; k++) { const u = k / 26, r = .82 * (1 - u) + .12, an = PI * .3 + u * PI * 3.3; S2.push(new T.Vector3(-1.72 + Math.cos(an) * r, 1.02 + Math.sin(an) * r, 0)); } S2.unshift(new T.Vector3(-.75, 1.3, 0)); p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(S2), 44, .17, 7), 0, 0, 0, 1, 1, 1, W(6));
    for (const s of [-1, 1]) {
      p.ball(1.36, 1.72, s * .46, .36, L(a, .6), { seg: 12 }); p.ball(1.42, 1.74, s * .68, .2, '#ffffff', { seg: 10 }); p.ball(1.47, 1.75, s * .8, .13, INK, { seg: 8 }); p.ball(1.5, 1.81, s * .9, .045, '#ffffff', { seg: 5 });
      p.box(1.66, 1.16, s * .36, .5, .07, .07, INK, { rz: .22, ry: s * .25, flat: 1 }); p.ball(1.25, 1.24, s * .5, .13, '#ff9fb2', { seg: 7, sz: .4 });
      for (const x of [-.62, .62]) { p.cyl(x, .1, s * .5, .15, .75, W(x < 0 ? 3 : 4), { seg: 7, rx: -s * .18 }); p.ball(x + .1, .12, s * .56, .22, W(x < 0 ? 3 : 4), { seg: 7, sy: .55, sx: 1.2 }); }
      for (const [x, y, r] of [[-.66, 1.26, .22], [-.14, 1.46, .25], [.42, 1.3, .2], [-.3, .94, .18], [.2, .98, .17]]) p.ball(x, y, s * (.6 - Math.abs(x) * .12 - (y > 1.4 ? .07 : 0)), r, spot(), { seg: 8, sz: .45 });
    }
  };
  const BI = ['#ffffff', '#f0303f', '#ffd21a', '#2a66e0', '#35b04a', '#ff8a1a', '#8a45cf'];
  const pail = (c, s = 1) => p => p.at(0, 0, 0, 0, q => { q.cyl(0, 0, 0, .72, 1.25, TIN, { r2: .92, seg: 16 }); q.cyl(0, 1.2, 0, 1, .16, '#ffffff', { seg: 16 }); q.cyl(0, 1.24, 0, .86, .16, c, { seg: 16, flat: 1 }); for (const [a, h] of [[-.35, .8], [.12, .5], [.5, .68]]) { const x = Math.sin(a) * .9, z = Math.cos(a) * .9; q.cyl(x, 1.3 - h, z, .17, h, c, { seg: 7, flat: 1 }); q.ball(x, 1.3 - h, z, .18, c, { seg: 7, flat: 1 }); } q.raw(new q.T.TorusGeometry(.93, .06, 5, 16, PI), 0, 1.3, -.1, 1, .8, 1, '#7f8ea3', { rx: -.5 }); }, s);
  const puddle = (c, r = 1.5) => p => { p.cyl(0, 0, 0, r, .1, c, { seg: 22, flat: 1 }); for (let i = 0; i < 7; i++) { const a = i * .9 + .3, d = r * (.98 + (i % 3) * .16); p.cyl(Math.cos(a) * d, 0, Math.sin(a) * d, r * (.34 - (i % 3) * .07), .09, c, { seg: 10, flat: 1 }); } p.cyl(-r * .35, .08, -r * .3, r * .24, .04, L(c, .6), { seg: 10, flat: 1 }); };
  const xo = k => p => { p.at(0, 0, -1.55, 0, pail(K[k].h), 1.35); p.cyl(0, 0, 0, 1.95, .1, K[k].h === '#ffffff' ? '#eef2f8' : K[k].h, { seg: 24, flat: 1 }); p.cyl(0, -.02, 0, 2.12, .1, INK, { seg: 24 }); };
  // thùng pha sơn biết cười
  const vat = p => {
    p.cyl(0, 0, 0, 2.15, 1.7, '#e2a457', { r2: 2.4, seg: 20 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; p.box(Math.sin(a) * 2.27, .04, Math.cos(a) * 2.27, .07, 1.62, .06, '#b9773c', { ry: a, rx: .14 }); }
    for (const [y, r] of [[.35, 2.24], [1.3, 2.4]]) p.ring(0, y, 0, r, .11, '#7f8ea3', { rx: PI / 2, seg: 26 }); p.ring(0, 1.85, 0, 2.36, .2, '#c98a4b', { rx: PI / 2, seg: 28 }); p.cyl(0, 1.62, 0, 2.25, .1, '#7a5236', { seg: 24, flat: 1 });
    for (const s of [-1, 1]) { p.ball(s * .55, 1.02, 2.28, .2, '#ffffff', { seg: 10, sz: .5 }); p.ball(s * .55, 1, 2.38, .12, INK, { seg: 8, sz: .5 }); p.ball(s * 1.02, .74, 2.1, .17, '#ff9fb2', { seg: 8, sz: .4 }); } p.raw(new p.T.TorusGeometry(.34, .06, 6, 12, PI), 0, .78, 2.32, 1, 1, 1, INK, { rz: PI });
  };
  const surf = c => p => { p.cyl(0, 0, 0, 2.2, .14, c, { seg: 26, flat: 1 }); p.raw(new p.T.TorusGeometry(1.35, .1, 4, 22, PI * 1.4), 0, .13, 0, 1, 1, 1, L(c, .45), { rx: PI / 2, flat: 1 }); p.raw(new p.T.TorusGeometry(.65, .1, 4, 16, PI * 1.3), 0, .13, 0, 1, 1, 1, L(c, .45), { rx: PI / 2, rz: 2.4, flat: 1 }); };
  const gate = (c, trim) => p => {
    for (const s of [-1, 1]) {
      p.box(s * 3.6, 0, 0, 1.5, .5, 1.5, trim); p.box(s * 3.6, .4, 0, 1.1, 3.2, 1.1, c); p.box(s * 3.6, 3.5, 0, 1.5, .35, 1.5, trim); p.ball(s * 3.6, 4.35, .1, .55, c, { seg: 14 }); for (const y of [1.2, 2.4]) p.ball(s * 3.6, y, .56, .28, trim, { seg: 10, sz: .4 });
      for (let i = 0; i < 4; i++) { p.box(s * (4.8 + i * 1.02), 0, 0, .55, 1.75, .22, c); p.cone(s * (4.8 + i * 1.02), 1.75, 0, .38, .5, c, { seg: 4, ry: PI / 4 }); } for (const y of [.45, 1.2]) p.box(s * 6.3, y, -.1, 4.4, .24, .18, trim);
    }
    p.raw(new p.T.TorusGeometry(3.1, .42, 8, 26, PI), 0, 3.6, 0, 1, 1, 1, c); p.raw(new p.T.TorusGeometry(2.3, .16, 6, 22, PI), 0, 3.6, 0, 1, 1, 1, trim); for (let i = 1; i < 6; i++) { const a = i * PI / 6; p.cyl(Math.cos(a) * 2.35, 3.6 + Math.sin(a) * 2.35, 0, .1, .6, trim, { rz: a - PI / 2, seg: 6 }); } p.box(0, 3.45, 0, 6.6, .3, .5, c);
    for (let i = 0; i < 6; i++) p.ball(Math.cos(i * PI / 3) * .72, 4.85 + Math.sin(i * PI / 3) * .72, .1, .5, c, { seg: 10, sz: .5 }); p.ball(0, 4.85, .3, .52, trim, { seg: 12, sz: .6 }); for (const s of [-1, 1]) p.ball(s * .17, 4.93, .6, .07, INK, { seg: 6 });
  };
  const car = c => p => {
    p.soft(0, .5, 0, 4.3, 1.15, 2.1, c, { b: .3 }); p.soft(-.25, 1.5, 0, 2.5, 1.15, 1.85, c, { b: .3 }); p.box(-.25, 1.72, 0, 2.05, .66, 1.9, '#bdeaff', { flat: 1 }); p.box(-.25, 1.72, 0, .18, .68, 1.93, c); p.box(-.25, 1.72, 0, 2.54, .66, 1.5, '#d9f4ff', { flat: 1 });
    for (const x of [-1.35, 1.35]) for (const s of [-1, 1]) { p.cyl(x, .55, s * 1.12 - .19, .58, .38, '#39324f', { rx: PI / 2, seg: 16 }); p.cyl(x, .55, s * 1.2 - .13, .28, .26, '#ffffff', { rx: PI / 2, seg: 12 }); }
    for (const s of [-1, 1]) { p.ball(2.1, 1.12, s * .62, .27, '#fff6b0', { seg: 9, sx: .5 }); p.ball(-2.1, 1.12, s * .7, .18, '#ff5d5d', { seg: 7 }); p.box(-.7, 1.2, s * 1.05, .34, .09, .1, '#ffffff'); } p.box(2.12, .6, 0, .14, .22, 1.7, '#e8edf5'); p.box(-2.12, .6, 0, .14, .22, 1.7, '#e8edf5');
  };
  // nhà của Bông: xám hết, hoặc đã sơn
  const house = (roof, on) => p => {
    const c = (x, g = GREY2) => (on ? x : g); p.box(0, 0, 0, 6.6, .3, 4, c('#cfc6b8', GREY)); p.box(0, .2, 0, 6, 3.3, 3.4, c('#fff1d2')); p.roof(0, 3.4, 0, 4.8, 2.6, 7.2, roof, { ry: PI / 2 }); p.box(0, 3.3, 2.32, 7.3, .22, .22, c('#ffffff')); p.box(0, 5.9, 0, 7.3, .22, .5, c('#ffffff'));
    p.cyl(0, .3, 1.66, 1.02, .14, c('#ffffff'), { seg: 20, rx: PI / 2 }); p.box(0, .25, 1.72, 1.9, 1.5, .14, c('#ffffff')); p.cyl(0, 1.7, 1.66, .95, .16, c('#ffffff'), { seg: 20, rx: PI / 2 }); p.box(0, .25, 1.78, 1.5, 1.45, .14, c('#c9703f', GREY)); p.cyl(0, 1.7, 1.72, .75, .2, c('#c9703f', GREY), { seg: 20, rx: PI / 2 }); p.ball(.45, 1.2, 1.98, .12, c('#ffd23f'), { seg: 7 });
    for (const s of [-1, 1]) { p.cyl(s * 2, 2.05, 1.66, .78, .14, c('#ffffff'), { seg: 18, rx: PI / 2 }); p.cyl(s * 2, 2.05, 1.72, .6, .16, c('#8fd9ff', GREY), { seg: 18, rx: PI / 2 }); p.box(s * 2, 1.99, 1.86, 1.2, .1, .06, c('#ffffff')); p.box(s * 2, 1.45, 1.86, .1, 1.2, .06, c('#ffffff')); p.box(s * 2, .85, 1.95, 1.7, .3, .4, c('#b9774a', GREY)); for (const k of [-1, 0, 1]) p.ball(s * 2 + k * .5, 1.28, 2, .24, c(['#ff7aa2', '#ffd23f', '#ff9f43'][k + 1]), { seg: 8 }); }
  };
  const rail = (c, trim) => p => { for (const y of [.45, 1.05]) p.box(0, y, -.1, 2.7, .2, .14, trim); for (const x of [-.95, -.32, .32, .95]) { p.box(x, 0, 0, .46, 1.5, .2, c); p.cone(x, 1.5, 0, .33, .4, c, { seg: 4, ry: PI / 4 }); } };

  async function steps(m, lv) {
    const P = C.player, L1 = lv === 1, A = C.blocks.art, V = C.blocks.park, R = C.blocks.garage, bg = p => { p.catch(() => {}); return p; }, hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, bong = t => m.say(t, 'bong');
    const o3 = G.shuffle(['la', 'cam', 'tim']), nh = G.shuffle(['lanhat', 'timnhat', 'camnhat']), pale = G.shuffle(['hong', 'troi']);

    // xuống xe, xe tự chạy ra đường đỗ để không che sân
    const xuong = () => { const c = P.car; m.unride(); if (!c) return; const x0 = c.x, z0 = c.z; bg(m.tween(1500, u => { c.x = x0 + ((x0 > 60 ? A.x : V.x) + 25 - x0) * u; c.z = z0 + ((x0 > 60 ? A.z : V.z) + 23 - z0) * u; c.yaw = c.g.rotation.y = PI / 2; c.g.position.x = c.x; c.g.position.z = c.z; })); };

    // sơn loang từ dưới lên: đổi dần màu từng đỉnh sang màu của bản vẽ mới (cùng một hình)
    const recolor = async (r, build, ms = 900) => {
      const q = new C.Paint(); build(q); const g = r.g.children[0].geometry, c = g.attributes.color, y = g.attributes.position, old = c.array.slice(), nw = q.K; g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
      await m.tween(ms, u => { for (let i = 0; i < c.count; i++) { const k = Math.max(0, Math.min(1, (u * 1.3 - (y.getY(i) - y0) / h) / .3)); for (let j = i * 3; j < i * 3 + 3; j++) c.array[j] = old[j] + (nw[j] - old[j]) * k; } c.needsUpdate = true; });
    };
    const splash = (x, y, z, cs, n = 8, far = 2.4) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + .3, d = m.prop(p => p.ball(0, 0, 0, .2 + (i % 3) * .08, Array.isArray(cs) ? cs[i % cs.length] : cs, { seg: 8, flat: 1 }), x, y, z, { shadow: false }); bg(d.move(x + Math.cos(a) * far, 0, z + Math.sin(a) * far * .6, 520 + (i % 3) * 90, 1.6).then(() => d.remove())); } };
    const squash = (r, ms = 400, k = .16) => { const s = r.g.scale.x; return bg(m.tween(ms, u => { const w = Math.sin(u * PI * 3) * (1 - u) * k; r.g.scale.set(s * (1 + w), s * (1 - w), s * (1 + w)); })); };

    // ---- PHA MÀU: bước vào xô nào thì sơn trong xô ấy bay vào thùng
    const phaMau = async ({ goal, pots, base = [], n, icon, ask, x, z }) => {
      const vx = x, vz = z - 4.3; let list = [...base], tub = null, top = null, lab = null, back = null;
      const show = () => { if (top) top.remove(); top = null; const k = mix(list); if (k) top = m.prop(surf(K[k].h), vx, 1.62, vz, { shadow: false }); if (lab) lab.el.firstChild.innerHTML = eq(list, n, icon, goal); };
      const add = async (k, s, fast) => {
        if (list.length >= n) { list = [...base]; show(); }
        const b = m.prop(p => { p.ball(0, 0, 0, .55, K[k].h, { seg: 12, flat: 1 }); p.ball(.45, -.3, 0, .26, K[k].h, { seg: 8, flat: 1 }); p.ball(-.4, -.35, .1, .2, K[k].h, { seg: 8, flat: 1 }); }, s.x, 1.8, s.z, { shadow: false }); await b.move(vx, 1.9, vz, fast ? 60 : 520, 3); b.remove();
        list.push(k); show(); if (top) bg(m.tween(700, u => { if (top) top.g.rotation.y = u * PI * 2; })); splash(vx, 1.8, vz, K[mix(list)].h, 7, 3); squash(tub); G.sfx('pop');
      };
      await m.make({ key: `pha-${goal}`, label: `Pha màu ${K[goal].t}: ${K[goal].r.map(k => K[k].t).join(' + ')}`, at: { x, z }, okAt: [9.4, 4.6], shot: { x: 0, z: -.9, y: 2.9, dist: 23, pitch: .47 },
        build: api => {
          tub = m.prop(vat, vx, 0, vz, { sr: 2.6 }); lab = m.label('<div class="CT-c item"></div>', { x: vx, y: 3, z: vz - .6 }, { far: 300, ref: 22, max: 1.05 }); show();
          const w = pots.length > 3 ? 4.9 : 5.8; pots.forEach((k, i) => { const s = api.pad((i - (pots.length - 1) / 2) * w, 1.1, '', q => add(k, q), { build: xo(k), pad: false, r: 2 }); s.k = k; });
          back = api.pad(-9.4, 4.6, '↩️', () => { list = [...base]; show(); squash(tub); }, { color: '#ffb98a', y: 1.6 });
        },
        check: () => mix(list) === goal || { k: mix(list), l: [...list] }, reset: () => { list = [...base]; show(); }, wrong: () => { const o = pots.find(k => !K[goal].r.includes(k)) || pots[0]; list = [...base, ...K[goal].r.filter(k => !base.includes(k)).slice(0, n - base.length - 1), o].slice(0, n); show(); },
        solve: async fast => { list = [...base]; show(); const rest = [...K[goal].r]; base.forEach(k => rest.splice(rest.indexOf(k), 1)); for (const k of rest) { await add(k, { x: x + (pots.indexOf(k) - (pots.length - 1) / 2) * (pots.length > 3 ? 4.9 : 5.8), z: z + 1.1 }, fast); if (!fast) await m.nap(600); } },
        ask, explain: r => { if (!r.k) return [T.trong, S.can(goal)]; const la = r.l.find(k => !K[goal].r.includes(k)), one = new Set(r.l).size === 1; return [one ? S.chi(r.k) : S.ra(r.k), la ? S.khongCo(goal, la) : goal === 'lanon' && !one ? T.itVang : T.them]; }, brief: () => S.tron(goal),
        after: async () => { splash(vx, 1.9, vz, K[goal].h, 10, 3.6); G.sfx('star'); await m.say(S.tron(goal)); } });
      [tub, top, lab].forEach(r => r && r.remove());
    };

    // 1. PHA SƠN CHO CỔNG CÔNG VIÊN
    const g1 = lv === 3 ? 'lanon' : o3[0], base = L1 ? [K[g1].r[0]] : [];
    await phaMau({ goal: g1, base, n: lv === 3 ? 3 : 2, pots: ['do', 'vang', 'duong'], icon: 'cong', x: A.x, z: A.z + 8, ask: L1 ? S.san(g1, base[0]) : lv === 2 ? S.cong(g1) : T.non });

    // ---------- chở sơn tới công viên, sơn cổng. Bất ngờ: cái cổng mọc đuôi
    const px = V.x, pz = V.z, gz = pz + 1.2, gt = m.prop(gate(GREY, GREY2), px, 0, gz, { shadow: false }), bo = m.prop(cham(GREY), px + .2, 6.95, gz + .1, { shadow: false, s: 1.05 }), green = K[g1].h, load = { build: pail(green, 1) };
    m.carry(load); await m.ride('buggy', { say: T.xe }); await m.go({ x: px + 14, z: pz + 21.5 }, { icon: '🎡', r: 5.5 }); xuong(); await m.go({ x: px, z: pz + 7.6 }, { say: T.doc, icon: '🪣', r: 2.8 });
    hold(); m.shot({ x: px, z: pz + 3, y: 4.7, yaw: 0, dist: 19.5, pitch: .24 }); await m.nap(500); m.carry(null);
    for (const s of [-1, 1, 0]) { const b = m.prop(p => p.ball(0, 0, 0, .6, green, { seg: 12, flat: 1 }), P.x, 2.6, P.z, { shadow: false }); bg(b.move(px + s * 3.6, s ? 2 : 6, gz + .6, 480, 1.6).then(() => { splash(b.x, s ? 2 : 6, gz + .8, green, 7, 1.8); b.remove(); G.sfx('pop'); })); await m.nap(170); }
    await m.nap(260); bg(recolor(bo, cham(green), 1500)); await recolor(gt, gate(green, CREAM), 1500); G.sfx('star');
    const wag = bg(m.tween(2200, u => { bo.g.rotation.z = Math.sin(u * PI * 8) * .13 * Math.sin(u * PI); })); await m.say(T.duoi); await wag; free(); await m.go({ x: px, z: pz + 4.4 }, { say: T.lai, icon: '❓', r: 1.6 }); hold();
    m.shot({ x: px, z: gz, y: 6.6, yaw: 0, dist: 11, pitch: .16 }); G.sfx('pop'); bg(m.tween(900, u => { bo.g.position.y = 7.09 + Math.abs(Math.sin(u * PI * 2)) * .9; bo.g.rotation.y = Math.sin(u * PI) * -.5; })); await bong([T.b1, T.b2]);

    // 2. ĐOÁN MÀU: Bông sắp giẫm vào hai (mức 3: ba) vũng sơn
    {
      const k = lv === 3 ? nh[0] : o3[1], r = K[k].r, opts = lv === 3 ? [k, k.replace('nhat', ''), nh[1]] : L1 ? G.shuffle([k, o3[2]]) : ['la', 'cam', 'tim'];
      m.shot({ x: px, z: pz + 4.6, y: 4.4, yaw: 0, dist: 21, pitch: .36 }); const card = m.label(`<div class="CT-c item">${r.length > 2 ? svg(270, 96, 230, drop(38, 48, K[r[0]].h) + plus(85, 50) + drop(132, 48, K[r[1]].h) + plus(180, 50) + drop(228, 48, '#ffffff')) : two(r, 160)}</div>`, { x: px + 5.6, y: 6.2, z: gz }, { far: 300, ref: 22, max: 1.1 });
      await m.choose({ key: `doan-${k}`, label: r.map(x => K[x].t).join(' + '), at: 'park', gap: 6.8, shot: { x: px, z: pz + 7.6, y: 3.2, dist: 24, pitch: .38 }, options: opts.map(c => ({ ok: c === k, c, build: p => { p.at(-.1, 0, -1.6, 0, cham(K[c].h), 1.05); } })), ask: () => bong(lv === 3 ? S.giam3(r[0], r[1]) : S.giam2(r[0], r[1])),
        explain: o => [S.la1(o.c), S.tron(o.c)], brief: () => S.tron(k) });
      // Bông nhảy thật cho xem
      hold(); const xs = r.length > 2 ? [-4.6, 0, 4.6] : [-3, 3], pu = r.map((c, i) => m.prop(puddle(K[c].h), px + xs[i], 0, pz + 6, { shadow: false })); bg(m.walk(px + (r.length > 2 ? 8 : 7), pz + 9)); m.shot({ x: px + 1, z: pz + 5, y: 2.6, yaw: 0, dist: 17.5, pitch: .36 }); bo.g.rotation.set(0, 0, 0); let l = [];
      for (let i = 0; i < r.length; i++) { await bo.move(px + xs[i], .05, pz + 6, 750, 2.6); l.push(r[i]); splash(px + xs[i], .3, pz + 6, K[r[i]].h, 8, 2.2); G.sfx('pop'); squash(bo); await recolor(bo, cham(K[mix(l)].h), 650); }
      G.sfx('star'); squash(bo, 700, .2); await m.say(S.tron(k)); await bong(T.di); card.remove(); await bo.move(P.x, 2.8, P.z, 600, 2); bo.g.visible = false; pu.forEach(q => q.remove()); m.carry({ build: p => p.at(-.1, -.1, 0, -PI / 2, cham(K[k].h), .62) }); free();
    }

    // 3. SƠN XE: mức 1, 2 mang hai xô tới đúng xe; mức 3 tìm xô còn thiếu
    {
      const cx = R.x, cz = R.z, X = [-7.4, 0, 7.4], ks = L1 ? G.shuffle(['la', 'cam', 'tim']) : lv === 2 ? G.shuffle([o3[2], o3[0], pale[1]]) : G.shuffle(['la', 'cam', 'tim']), cz0 = cz + 1.6;
      const cars = ks.map((k, i) => ({ k, r: m.prop(car(GREY), cx + X[i], 0, cz0, { ry: -.35, sr: 2.4 }) })), wide = { x: cx, z: cz + 5.4, y: 2.2, yaw: 0, dist: 22.5, pitch: .5 };
      await m.go({ x: cx - 8, z: cz + 12.5 }, { say: T.gara, icon: '🚗', r: 4 }); hold(); m.shot(wide); await m.walk(cx, cz + 12.6); m.carry(null); C.noCar = true; bo.x = P.x; bo.z = P.z; bo.y0 = 2.9; bo.g.visible = true; bg(bo.move(cx - 9.4, .02, cz + 10.2, 700, 2));
      const son = async (i, k) => { const r = cars[i].r, b = m.prop(p => p.ball(0, 0, 0, .7, K[k].h, { seg: 12, flat: 1 }), P.x, 2.6, P.z, { shadow: false }); await b.move(r.x, 2, cz0 + .8, 450, 1.8); b.remove(); splash(r.x, 2, cz0 + 1, K[k].h, 9, 2.8); G.sfx('pop'); await recolor(r, car(K[k].h), 800); bg(m.tween(600, u => { r.g.position.y = .14 + Math.abs(Math.sin(u * PI * 2)) * .7; })); };
      const lui = async t => { await m.say(t); await m.walk(cx, cz + 13); };      // giảng xong thì lùi ra, để thẻ đang mang không che xe
      const mat = c => p => { p.cyl(0, 0, 0, 1.95, .1, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.78, .12, c, { seg: 24, flat: 1 }); };
      if (lv < 3) await m.sort({ key: 'xe-' + ks.join('-'), label: 'Pha màu sơn xe: ' + ks.map(k => K[k].t).join(', '), bins: ks.map((k, i) => ({ id: k, i, html: want(k), y: 5, at: { x: cx + X[i], z: cz + 5.2 }, pad: false, build: mat(K[k].h) })), items: ks.map(k => ({ k, bin: k, html: two(K[k].r), build: p => { p.at(-.75, 0, 0, 0, pail(K[K[k].r[0]].h, .72)); p.at(.75, 0, 0, 0, pail(K[K[k].r[1]].h, .72)); } })),
        ask: T.sort, show: it => Promise.all([m.walk(cx, cz + 12), m.say(S.hai(K[it.k].r))]), explain: (it, b) => lui([S.xe(b.id), S.tron(it.k)]), brief: it => lui(S.tron(it.k)), placed: async it => { await Promise.all([son(ks.indexOf(it.k), it.k), m.say(S.tron(it.k))]); await m.walk(cx, cz + 12); }, after: T.bim });
      else {
        const its = ks.map((k, i) => { const j = Math.random() < .5 ? 0 : 1; return { k, i, h: K[k].r[j], bin: K[k].r[1 - j] }; }), jump = i => bg(m.tween(700, u => { cars[i].r.g.position.y = .14 + Math.abs(Math.sin(u * PI * 2)) * .8; }));
        const tags = its.map(it => m.label(`<div class="CT-c item">${want(it.k, 96)}</div>`, { x: cx + X[it.i], y: 3.3, z: cz0 }, { far: 300, ref: 22 }));
        await m.sort({ key: 'xe3-' + its.map(i => i.k + i.h).join('-'), label: 'Tìm sơn còn thiếu: ' + its.map(i => `${K[i.h].t} + ? = ${K[i.k].t}`).join(', '), bins: ['do', 'vang', 'duong'].map((k, i) => ({ id: k, at: { x: cx + X[i], z: cz + 6.6 }, pad: false, build: xo(k) })), items: its.map(it => ({ ...it, html: eq([it.h], 2, 'xe', it.k, 230) })),
          ask: T.sort3, show: it => { jump(it.i); return Promise.all([m.walk(cx, cz + 13.4), m.say(S.xeCo(it.k, it.h))]); }, explain: (it, b) => lui([S.xo(b.id), b.id === it.h ? S.van(it.h) : S.xeSai(it.h, b.id)]), brief: it => lui(S.tron(it.k)), placed: async it => { tags[it.i].remove(); await Promise.all([son(it.i, it.k), m.say(S.tron(it.k))]); await m.walk(cx, cz + 13.4); }, after: T.bim });
      }
      hold(); m.shot(wide); G.sfx('star'); await Promise.all(cars.map((c, i) => m.tween(1300, u => { c.r.g.rotation.y = -.35 * (1 - Math.min(1, u * 3)); c.r.g.position.x = c.r.x + u * u * 34; c.r.g.position.y = .14 + Math.abs(Math.sin(u * 20 + i)) * .12; }))); cars.forEach(c => c.r.remove()); await bo.move(P.x, 2.8, P.z, 600, 2); bo.g.visible = false; free();
    }

    // ---------- về xưởng vẽ: nhà mới của Bông
    const ax = A.x, az = A.z, hz = az + .4, hs = m.prop(house(GREY, false), ax, 0, hz, { sr: 2.8, s: .9 }), roofTop = 5.35;
    const FX = [-8.6, -5.6, 5.6, 8.6], rails = FX.map(x => m.prop(rail(GREY, GREY2), ax + x, 0, az + 2.3, { shadow: false }));
    m.carry({ build: p => p.at(-.1, -.1, 0, -PI / 2, cham(K[lv === 3 ? nh[0] : o3[1]].h), .62) }); await m.ride('buggy', { say: T.ve }); await m.go({ x: ax + 14, z: az + 21.5 }, { icon: '🏠', r: 5.5 }); xuong(); await m.go({ x: ax, z: az + 11.5 }, { icon: '🏠', r: 3 });
    const hue = K[lv === 3 ? nh[0] : o3[1]].h; hold(); m.carry(null); bo.x = P.x; bo.z = P.z; bo.y0 = 2.9; bo.g.visible = true; m.shot({ x: ax, z: az + 4, y: 3.8, yaw: 0, dist: 20, pitch: .3 }); G.sfx('pop'); await recolor(bo, cham(hue), 50); await bo.move(ax + .1, roofTop, hz, 900, 2.5); await bong(T.nha);

    // 4. NHẠT TỚI ĐẬM (mức 2, 3): sơn hàng rào
    if (!L1) {
      const c0 = lv === 3 ? 'duong' : pick(['duong', 'do', 'tim', 'la']), sh = [.78, .52, .26, 0].map(k => L(K[c0].h, k)), tick = () => { const e = G.el('div', 'CT-c item', '✔'); e.style.visibility = 'hidden'; return e; };
      await m.order({ key: `nhatdam-${lv}-${c0}`, label: lv === 3 ? 'Nhiều trắng thì nhạt: xếp nhạt tới đậm' : `Xếp ${K[c0].t} từ nhạt tới đậm`, gap: 5, at: { x: ax, z: az + 9.4 }, shot: { x: ax, z: az + 6.4, y: 3.5, dist: 23.5, pitch: .44 }, lift: false,
        items: sh.map((c, i) => (lv === 3 ? { pos: i, w: 3 - i, html: parts(3 - i), color: '#e9dfcf', y: 2.5 } : { pos: i, dom: tick(), y: 3.4, build: p => p.at(0, 0, -1.5, 0, pail(c), 1.35), color: c })),
        ask: lv === 3 ? [T.nhat3, T.nhat] : T.nhat, explain: o => (lv === 3 ? [S.trang(o.w), T.cang] : T.dam), placed: (o, k) => { if (o.dom) o.dom.style.visibility = 'visible'; splash(ax + FX[k], 1, az + 2.6, sh[k], 6, 1.6); return recolor(rails[k], rail(sh[k], CREAM), 700); }, after: lv === 3 ? T.cang : T.rao });
    }

    // 5. PHA SƠN MÁI NHÀ (mức 1 tự chọn hai màu; mức 2 có sơn trắng; mức 3 ba màu)
    const g2 = L1 ? o3[2] : lv === 2 ? pale[0] : nh[2]; bg(bo.move(ax + .1, roofTop, hz, 300));
    await phaMau({ goal: g2, n: lv === 3 ? 3 : 2, pots: L1 ? ['do', 'vang', 'duong'] : ['do', 'vang', 'duong', 'trang'], icon: 'mai', x: ax, z: az + 9, ask: async () => { await bong(S.mai(g2)); await m.say(lv === 3 ? T.pha3 : T.pha2); } });
    hold(); bg(m.walk(ax + 5.4, az + 8)); m.shot({ x: ax, z: az + 2, y: 3.4, yaw: 0, dist: 17.5, pitch: .26 }); await m.nap(300); for (const s of [-1, 1]) { const b = m.prop(p => p.ball(0, 0, 0, .7, K[g2].h, { seg: 12, flat: 1 }), P.x, 2.6, P.z, { shadow: false }); bg(b.move(ax + s * 2, 4.4, hz + 1.4, 520, 2.4).then(() => { splash(b.x, 5, hz + 1.6, K[g2].h, 8, 2.2); b.remove(); G.sfx('pop'); })); }
    await m.nap(520); squash(bo); await recolor(hs, house(K[g2].h, true), 1500); G.sfx('star'); if (L1) await Promise.all(rails.map((r, i) => recolor(r, rail(L(K[g2].h, .3), CREAM), 500)));

    // 6. TÌM BẠN CỦA BÔNG: trốn khắp sân, tìm theo màu đã trộn
    {
      let t, ok, no; if (lv < 3) { t = pick(L1 ? o3 : [...o3, 'hong', 'troi']); ok = [t, t, t]; no = G.shuffle((L1 ? o3 : [...o3, 'hong', 'troi']).filter(k => k !== t)).slice(0, L1 ? 2 : 3); } else { t = pick(['do', 'duong']); ok = t === 'do' ? ['cam', 'tim', 'hong'] : ['la', 'tim', 'troi']; no = t === 'do' ? ['la', 'troi', 'vang'] : ['cam', 'hong', 'vang']; }
      let n = 0; const mix3 = o => (K[o.c].r ? S.tron(o.c) : T.san), sp = G.shuffle([[-8.4, 4.8], [-3, 4.9], [3, 4.9], [8.4, 4.8], [-6, 9.4], [6, 9.4]]).map(([x, z]) => ({ x: ax + x, z: az + z })), pals = [];
      await m.collect({ key: `ban-${t}-${lv}`, label: lv === 3 ? `Màu nào có ${K[t].t} trộn vào` : `Tìm màu ${K[t].r.map(k => K[k].t).join(' + ')}`, spots: sp, items: [...ok.map(c => ({ ok: true, c })), ...no.map(c => ({ ok: false, c }))].map((o, i) => ({ ...o, build: p => p.at(0, 0, -1.2, i % 2 ? .25 : PI - .25, cham(K[o.c].h), .95) })), shot: { x: ax, z: az + 6.6, y: 3, yaw: 0, dist: 22.5, pitch: .46 },
        ask: async again => { if (!again) await bong(T.tron); await m.say(L1 ? S.tim1(t) : lv === 2 ? S.tim2(t) : S.tim3(t)); }, explain: o => (lv === 3 && K[o.c].r ? [mix3(o), S.khongCo(o.c, t)] : [S.ban(o.c), mix3(o)]), brief: o => mix3(o), found: o => { const x = [-2.5, 2.5, -1.2][n++], f = m.prop(cham(K[o.c].h), P.x, 1, P.z, { s: .55, shadow: false }); pals.push(f); bg(f.move(ax + x, roofTop + (n > 2 ? 0 : 0), hz, 700, 2.4)); return m.nap(250); }, after: () => bong(T.du) });

      // ---------- bất ngờ cuối: Bông giẫm hết các màu, rồi hắt xì
      hold(); await m.walk(ax + 9, az + 13); const fz = az + 6.2, cs = ['do', 'vang', 'duong'], pu = cs.map((c, i) => m.prop(puddle(K[c].h, 1.35), ax - 5 + i * 3.6, 0, fz, { shadow: false })); m.shot({ x: ax, z: az + 3.6, y: 2.9, yaw: 0, dist: 18.5, pitch: .3 });
      const v = bg(bong(T.nhay)); for (let i = 0; i < 3; i++) { await bo.move(ax - 5 + i * 3.6, .05, fz, 620, 2.2); splash(bo.x, .3, fz, K[cs[i]].h, 7, 2); G.sfx('pop'); await recolor(bo, cham(K[mix(cs.slice(0, i + 1))].h), 380); } await v;
      m.shot({ x: ax + 1, z: az + 4.4, y: 2.2, yaw: 0, dist: 13.5, pitch: .24 }); const sw = bg(m.tween(2400, u => { const k = 1.05 * (1 + u * .55); bo.g.scale.setScalar(k); bo.g.rotation.z = u * .3 + Math.sin(u * 50) * .05 * u; })); await bong(T.ngua); await sw; free(); m.shot({ x: ax + 2.5, z: az + 6.4, y: 2.6, yaw: 0, dist: 18, pitch: .32 }); let itch = true; const jig = t => { if (itch) bo.g.rotation.z = .3 + Math.sin(t * 34) * .05; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig)); await m.go({ x: ax + 6.2, z: fz + 2 }, { say: T.xem, icon: '🤧', r: 1.9 }); itch = false; C.W.ticks.delete(jig); hold(); P.yaw = -2;
      m.shot({ x: ax, z: az + 2.6, y: 3.4, yaw: 0, dist: 19.5, pitch: .26 }); bg(m.tween(420, u => { bo.g.rotation.z = .3 - Math.sin(u * PI) * .8 - .3 * u; bo.g.scale.setScalar(1.63 - .43 * u); })); G.sfx('pop'); G.sfx('win'); splash(bo.x + 1.6, 2, fz, BI.slice(1), 22, 7); bg(recolor(bo, cham(BI), 400));
      const DOT = [[-2.6, 2.9, 1.75], [-1.25, 2.6, 1.75], [1.3, 2.7, 1.75], [2.7, 3, 1.75], [-2.75, .75, 1.75], [2.8, .7, 1.75], [-1.25, 1.1, 1.75], [1.3, .9, 1.75], [-2.6, 4.2, 1.72], [-.9, 4.7, 1.26], [.9, 4.1, 1.8], [2.5, 4.6, 1.35], [-1.8, 5.3, .72], [1.7, 5.4, .62]];
      DOT.forEach(([x, y, z], i) => { const r = .34 + (i % 3) * .1, d = m.prop(p => p.ball(0, 0, 0, r, BI[1 + (i * 2) % 6], { seg: 12, sz: .35, rx: y > 3.4 ? -.82 : 0, flat: 1 }), bo.x + 1.6, 2, fz, { shadow: false }); bg(d.move(ax + x * .9, y * .9, hz + z * .9, 450 + i * 45, 1.4)); });
      const nv = C.who('nart'); if (nv) nv.anim = 'cheer'; await bong(T.xi); pals.forEach((f, i) => bg(f.move(f.x, roofTop, f.z, 1500, 1 + i * .3))); m.play('cheer', 1600).catch(() => {}); squash(bo, 900, .22); await bong(T.thich); if (nv) nv.anim = 'idle';
    }
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T)], all = Object.keys(K), made = all.filter(k => K[k].r), pr = ['do', 'vang', 'duong', 'trang'];
    for (const k of made) { o.push(S.tron(k), S.cong(k), S.mai(k), S.can(k), S.xe(k), S.la1(k)); for (const q of pr) o.push(S.khongCo(k, q)); if (K[k].r.length === 2) o.push(S.hai(K[k].r), S.giam2(...K[k].r), S.tim1(k), S.tim2(k)); else o.push(S.giam3(K[k].r[0], K[k].r[1])); }
    for (const k of all) o.push(S.ra(k), S.chi(k), S.ban(k)); for (const k of pr.slice(0, 3)) { for (const g of ['la', 'cam', 'tim']) o.push(S.san(g, k)); o.push(S.xo(k), S.tim3(k), S.van(k)); for (const q of pr.slice(0, 3)) if (q !== k) o.push(S.xeSai(k, q)); for (const t of ['la', 'cam', 'tim']) if (K[t].r.includes(k)) o.push(S.xeCo(t, k)); }
    for (const n of [0, 1, 2, 3]) o.push(S.trang(n)); return [...new Set(o)];
  };

  C.mission({ id: 'phamau2', kid: 'bum', area: 've', skill: 've.mau', title: 'Thợ sơn và cái cổng mọc đuôi', icon: '🪣', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ của Bum: phi hành gia trưởng. Thỏ Ngọc gọi điện từ Mặt Trăng vì đèn lồng tắt; con chuẩn bị đồ, dựng bản đồ Mặt Trời, chỉnh ngày đêm, rồi lái tàu Phô Mai bay lên thật
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, one = l => l[Math.floor(Math.random() * l.length)], some = (l, n) => G.shuffle([...l]).slice(0, n);
  const INK = '#2b2140', GOLD = '#ffd23f', CREAM = '#fff8ec', RED = '#ff6b5e', GREY = '#8d9bb8', DARK = '#131a42';

  // ---------- kho câu hỏi
  const GEAR = {
    mu: { ok: true, get: 'Mũ kính giữ không khí cho con thở.' }, khi: { ok: true, get: 'Bình khí giúp con thở trên đó.' }, ao: { ok: true, get: 'Áo phi hành gia che nắng, che lạnh.' }, nuoc: { ok: true, get: 'Trên đó không có nước uống, mình phải mang theo.' },
    dieu: { no: ['Đây là con diều.', 'Mặt Trăng không có gió để thả diều.'] }, o: { no: ['Đây là cái ô che mưa.', 'Mặt Trăng không bao giờ có mưa.'] }, phao: { no: ['Đây là phao bơi.', 'Mặt Trăng không có biển để bơi.'] },
  };
  const TOOL = [
    { ok: true, id: 'den', html: '🔦', get: 'Đèn pin vẫn sáng khi không có không khí.' }, { ok: true, id: 'anh', html: '📷', get: 'Máy ảnh vẫn chụp được trên Mặt Trăng.' }, { ok: true, id: 'bua', html: '🔨', get: 'Búa vẫn gõ đá được trên Mặt Trăng.' }, { ok: true, id: 'kinh', html: '🔭', get: 'Kính này ngắm sao rất rõ trên Mặt Trăng.' },
    { id: 'dieu', html: '🪁', no: ['Đây là con diều.', 'Diều cần gió thổi mới bay được.'] }, { id: 'ken', html: '🎺', no: ['Đây là cái kèn.', 'Không có không khí thì không nghe được tiếng kèn.'] }, { id: 'du', html: '🪂', no: ['Đây là cái dù.', 'Dù cần không khí đỡ mới rơi chậm được.'] }, { id: 'thuyen', html: '⛵', no: ['Đây là thuyền buồm.', 'Thuyền cần nước và gió mới chạy được.'] },
  ];
  // pha trăng: k phần sáng, bên sáng phải khi trăng lớn dần, bên trái khi trăng khuyết dần
  const PH = { liem: ['trăng lưỡi liềm', .17], nua: ['trăng nửa', .5], gan: ['trăng gần tròn', .8], tron: ['trăng tròn', 1], vang: ['đêm không thấy trăng', 0] };
  const MOONS = { 1: [['liem', 'nua', 'tron'], ['liem', 'gan', 'tron']], 2: [['liem', 'nua', 'gan', 'tron'], ['vang', 'liem', 'nua', 'tron']], 3: [['tron', 'gan', 'nua', 'liem'], ['gan', 'nua', 'liem', 'vang']] };
  const BODY = {
    sun: { name: 'Mặt Trời', rule: 'Mặt Trời ở giữa.', hint: ['Mình rất nóng và tự phát ra ánh sáng.', 'Nhờ có mình mà Trái Đất có ban ngày.'] },
    earth: { name: 'Trái Đất', rule: 'Trái Đất đi vòng quanh Mặt Trời.', hint: ['Mình có biển xanh, có cây, có cả nhà con.', 'Mình đi một vòng quanh Mặt Trời hết một năm.'] },
    moon: { name: 'Mặt Trăng', rule: 'Mặt Trăng đi vòng quanh Trái Đất.', hint: ['Mình là bạn nhỏ đi vòng quanh Trái Đất.', 'Có đêm con thấy mình tròn, có đêm thấy khuyết.'] },
  };
  const TIME = { ngay: ['☀️🌙', 'một ngày', 'Một ngày là trời sáng rồi tối một lần.'], thang: ['🌕🌙', 'một tháng', 'Một tháng là từ trăng tròn tới trăng tròn sau.'], nam: ['🎂', 'một năm', 'Một năm là từ sinh nhật này tới sinh nhật sau.'] };
  const LOOP = [
    { id: 'nam', q: 'Trái Đất đi trọn một vòng quanh Mặt Trời.', hint: 'Vòng này dài lắm, dài bằng từ Tết này tới Tết sau.', why: 'Trái Đất đi một vòng quanh Mặt Trời là một năm.' },
    { id: 'ngay', q: 'Trái Đất tự quay tròn đúng một vòng.', hint: 'Nhà mình sáng, rồi tối, rồi lại sáng.', why: 'Trái Đất tự quay một vòng là một ngày.' },
    { id: 'thang', q: 'Mặt Trăng đi một vòng quanh Trái Đất.', hint: 'Trăng tròn, rồi khuyết, rồi lại tròn.', why: 'Mặt Trăng đi một vòng là khoảng một tháng.' },
  ];
  const AGE = [[5, 2], [4, 3], [6, 2], [5, 3], [6, 3], [4, 2]];
  const TURN = {   // who: nhà nào, day: cần sáng hay tối
    1: [{ who: 'me', day: true, q: ['Con xoay cho nhà mình là ban ngày nhé.', 'Nhà mình cần quay về phía Mặt Trời.'] }, { who: 'me', day: false, q: ['Con xoay cho nhà mình là ban đêm nhé.', 'Nhà mình cần quay lưng lại Mặt Trời.'] }],
    2: [{ who: 'me', day: true, q: ['Nhà mình đang giờ ra sân chơi nắng.', 'Con xoay Trái Đất cho đúng nhé.'] }, { who: 'me', day: false, q: ['Nhà mình đang giờ ngắm sao.', 'Con xoay Trái Đất cho đúng nhé.'] }, { who: 'me', day: false, q: ['Nhà mình đang tối, cả nhà đi ngủ rồi.', 'Con xoay Trái Đất cho đúng nhé.'] }],
    3: [{ who: 'pal', day: false, q: ['Bạn Lạc Đà ở phía bên kia Trái Đất.', 'Bạn ấy đang ngủ dưới trời sao.', 'Con xoay cho đúng với nhà Lạc Đà nhé.'] }, { who: 'pal', day: true, q: ['Bạn Lạc Đà ở phía bên kia Trái Đất.', 'Bạn ấy đang phơi nắng trên sa mạc.', 'Con xoay cho đúng với nhà Lạc Đà nhé.'] }],
  };
  const W1 = { me: 'Nhà mình', pal: 'Nhà Lạc Đà' };
  const SKY = {
    1: [{ id: 'nha', q: ['Con ơi, nhà của con là quả cầu nào?'], ok: 'earth', no: ['sun', 'mars'], why: 'Trái Đất có biển xanh dương và đất xanh lá.', end: 'Đúng rồi, Trái Đất là nhà của mình!' }, { id: 'nong', q: ['Con ơi, quả cầu nào là Mặt Trời?'], ok: 'sun', no: ['earth', 'mars'], why: 'Mặt Trời màu vàng, sáng rực và rất nóng.', end: 'Đúng rồi, Mặt Trời sáng nhất!' }],
    2: [{ id: 'tusang', q: ['Quả cầu nào tự phát ra ánh sáng?'], ok: 'sun', no: ['earth', 'moon'], why: 'Quả cầu tự sáng thì nóng rực như lửa.', end: 'Mặt Trời tự sáng. Mặt Trăng chỉ sáng nhờ Mặt Trời.' }, { id: 'cay', q: ['Thứ gì chỉ Trái Đất có, Mặt Trăng không có?'], ok: 'tree', no: ['rock', 'hole'], why: 'Con tìm thứ cần nước và không khí để sống.', end: 'Cây cần nước và không khí nên chỉ sống ở Trái Đất.' }],
  };
  const THING = { earth: 'Đây là Trái Đất, có biển và có cây.', sun: 'Đây là Mặt Trời, nóng và sáng rực.', mars: 'Đây là Sao Hỏa, màu đỏ.', moon: 'Đây là Mặt Trăng, không tự sáng được.', tree: 'Đây là cái cây.', rock: 'Đây là hòn đá. Mặt Trăng có rất nhiều đá.', hole: 'Đây là cái hố. Mặt Trăng có rất nhiều hố.' };

  const S = {
    is: k => `Đây là ${PH[k][0]}.`, now: k => `Bây giờ tới ${PH[k][0]}.`, body: k => `Đây là ${BODY[k].name}.`, spot: k => `Chỗ này dành cho ${BODY[k].name}.`,
    age: a => `Em của chú Tí Sao ${N[a]} tuổi.`, loops: b => `Trái Đất đi thêm ${N[b]} vòng quanh Mặt Trời.`, pick: n => `Con chọn ${N[n]} tuổi.`, plus: (a, b) => `Từ ${N[a]}, đếm thêm ${N[b]} là ${N[a + b]}.`, why: (a, b) => `Con biết vì ${N[a]} cộng ${N[b]} là ${N[a + b]}.`,
    lit: w => `${W1[w]} đang quay về phía Mặt Trời, nên trời sáng.`, dim: w => `${W1[w]} đang quay lưng lại Mặt Trời, nên trời tối.`, edge: w => `${W1[w]} đang ở chỗ nửa sáng nửa tối.`,
  };
  const L = {
    ring: 'Reng reng! Mặt Trăng gọi kìa! Con chạy tới nghe nhé!', call: 'Mình là Thỏ Ngọc đây! Đèn lồng tắt, nhà mình tối quá!', cheese: 'Đi thôi con! Chú nghe nói Mặt Trăng làm bằng phô mai đó.',
    g1: 'Con nhặt mũ kính, bình khí và áo phi hành gia nhé.', g2: 'Mặt Trăng không có không khí, không có mưa, không có biển.', g2b: 'Con nhặt mọi thứ mình cần mang theo nhé.', g3: 'Mặt Trăng không có không khí, cũng không có gió.', g3b: 'Con nhặt mọi thứ vẫn dùng được trên đó nhé.',
    car: 'Con lên xe tên lửa đi lấy đèn lồng nhé.', road: 'Con lái qua các vòng sao tới Khu Cắm Trại nhé.', park: 'Con đi vào trại gặp bạn Cáo nhé.',
    fox: 'Đèn trăng của mình bị gió thổi lộn xộn rồi.', o1: 'Con đi từ trăng mỏng nhất đến trăng tròn nhé.', o2: 'Trăng lớn dần từng đêm. Con đi theo đúng thứ tự nhé.', o2v: 'Đầu tháng, mình chưa thấy trăng đâu.', o3: 'Sau đêm rằm, trăng khuyết dần từng đêm.', o3b: 'Con đi từ trăng to nhất đến nhỏ nhất nhé.',
    thin: 'Vẫn còn trăng mỏng hơn trăng này.', fat: 'Vẫn còn trăng to hơn trăng này.', round: 'Mặt Trăng lúc nào cũng tròn đó con.', round2: 'Mình chỉ nhìn thấy phần được chiếu sáng thôi.', gift: 'Tặng Thỏ Ngọc chiếc đèn trăng tròn này!', back: 'Con mang đèn về Trạm Vũ Trụ nhé.',
    map: 'Muốn bay đúng, mình phải dựng bản đồ bầu trời.', s2: 'Con dựng bản đồ: mang mỗi quả cầu tới đúng chỗ nhé.', s3: 'Mình dựng bản đồ nhé! Trong hộp có quả cầu bí mật.', s3b: 'Con nghe câu đố rồi mang tới đúng chỗ nhé.', sOk: 'Bản đồ bầu trời chạy rồi kìa!',
    run: 'Con làm Trái Đất, chạy một vòng quanh Mặt Trời nhé.', run2: 'Mặt Trăng chạy theo quanh con kìa!', year: 'Một vòng quanh Mặt Trời là một năm đó con.', which: 'Đó là một ngày, một tháng, hay một năm?', how: 'Lúc đó em mấy tuổi?', turn: 'Mỗi vòng quanh Mặt Trời là thêm một tuổi.',
    day: 'Phía quay về Mặt Trời là ban ngày.', night: 'Phía quay lưng lại Mặt Trời là ban đêm.', mOk: 'Trái Đất tự quay, nên có ngày rồi có đêm.', m3: 'Hai nhà ở hai phía, nên một nhà ngày, một nhà đêm.',
    ready: 'Tàu Phô Mai sẵn sàng rồi! Mời cơ trưởng lên tàu.', up: 'Thắt dây an toàn chưa? Tàu Phô Mai, bay lên!', see: 'Nhìn kìa! Trái Đất tròn như quả bóng xanh.',
    hop: 'Ở đây con nhẹ lắm! Con nhảy tới chỗ Thỏ Ngọc nhé!', hi: 'A! Phi hành gia tới rồi! Mình là Thỏ Ngọc.', bite: 'Phô mai đây rồi! Rộp! Ối, răng chú!', haha: 'Hi hi! Mặt Trăng toàn là đá và bụi thôi chú ơi.',
    half: 'Mặt Trời chỉ chiếu sáng được một nửa quả cầu.', half2: 'Con tìm bức tranh vẽ đúng nhé.', away: 'Ở tranh này, nửa sáng quay lưng lại Mặt Trời.', full: 'Ở tranh này, cả phía sau cũng sáng.', toward: 'Nửa quay về phía Mặt Trời mới sáng.', halfOk: 'Đúng rồi! Nửa kia quay lưng lại nên tối.',
    give: 'Con mang đèn lồng tới cho Thỏ Ngọc nhé.', light: 'Sáng rồi! Nhà của mình đẹp quá!', bye: 'Mình về Trái Đất thôi! Con lên tàu nhé.', home: 'Về tới nhà rồi! Ơ, sao tàu cứ rung rung thế kia?', boo: 'Ú òa! Mình trốn trong tàu đó! Mình muốn xem nhà của con.', real: 'Vậy chú mời Thỏ Ngọc ăn phô mai thật nhé!',
  };

  // ---------- hình vẽ 3D
  const blob = (p, R, th, az, r, c) => p.at(0, 0, 0, az, q => q.ball(0, cos(th) * (R - r * .16), sin(th) * (R - r * .16), r, c, { sy: .3, rx: th, seg: 9 }));
  const earth = (p, R) => { p.ball(0, 0, 0, R, '#3d9bea', { seg: 24 }); for (const [th, az, r] of [[1.1, .2, .42], [1.45, .55, .34], [.8, 1.1, .3], [1.75, 1.6, .4], [1.2, 2.2, .3], [1.05, 3.2, .45], [1.6, 3.6, .38], [2, 4.4, .34], [1.15, 4.9, .4], [2.1, .1, .3]]) blob(p, R, th, az, r * R, '#6fce5b'); blob(p, R, 0, 0, R * .36, '#ffffff'); blob(p, R, PI, 0, R * .36, '#ffffff'); };
  const moon = (p, R) => { p.ball(0, 0, 0, R, '#e6e0d2', { seg: 20 }); for (const [th, az, r] of [[1, .2, .26], [1.5, -.5, .2], [1.9, .35, .24], [1.3, .9, .16], [.7, -.8, .18], [1.4, 2.4, .3], [1.7, 3.6, .24], [1, 4.6, .22]]) blob(p, R, th, az, r * R, '#bdb4a2'); };
  const sun = (p, R) => { p.ball(0, 0, 0, R, '#ffc21f', { seg: 20, flat: 1, top: '#ffe45c' }); p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.cone(sin(a) * R * 1.12, cos(a) * R * 1.12, 0, R * .17, R * (i % 2 ? .28 : .42), '#ff9d2e', { rz: -a, seg: 5, flat: 1 }); } }, (g, t) => { g.rotation.z = t * .35; }); };
  const mars = (p, R) => { p.ball(0, 0, 0, R, '#e0603a', { seg: 20 }); for (const [th, az, r] of [[1.2, .3, .3], [1.7, -.4, .26], [1, 1.2, .2]]) blob(p, R, th, az, r * R, '#b9452a'); blob(p, R, 0, 0, R * .25, '#ffe9dc'); };
  const rock = (p, x, z, s, c = '#a9a29a') => { p.raw(new p.T.IcosahedronGeometry(1, 0), x, s * .45, z, s, s * .75, s * .85, c, { ry: x * 3 + z, top: '#ddd6cc' }); };
  const crater = (p, x, z, r) => { p.cyl(x, .01, z, r, .05, '#a29a90', { seg: 18, flat: 1 }); p.ring(x, .06, z, r, r * .13, '#d8d1c5', { rx: PI / 2, seg: 18 }); };
  const BALL = { sun, earth, moon, mars }, up = (f, R) => p => p.at(0, R + .5, 0, 0, q => f(q, R));
  const helm = p => { p.ball(0, .85, 0, .8, '#ffffff', { seg: 14 }); p.ball(0, .9, .22, .66, '#4a6fd8', { seg: 12, top: '#9fd4ff' }); p.ring(0, .9, .52, .6, .09, '#ff8a3d'); p.cyl(0, .02, 0, .55, .22, '#dfe4f3', { seg: 14 }); };
  const tank = p => { for (const s of [-1, 1]) { p.cyl(s * .42, .1, 0, .36, 1.2, s < 0 ? '#ff8a3d' : '#5cc8f2', { seg: 12 }); p.ball(s * .42, 1.3, 0, .36, s < 0 ? '#ff8a3d' : '#5cc8f2', { seg: 10 }); p.cyl(s * .42, 1.6, 0, .1, .25, GREY, { seg: 7 }); } p.box(0, .6, .1, 1.7, .2, .7, INK); };
  const suit = p => { p.soft(0, .75, 0, 1, 1, .6, '#ffffff', { b: .2 }); for (const s of [-1, 1]) { p.soft(s * .28, 0, 0, .42, .85, .5, '#ffffff', { b: .14 }); p.soft(s * .28, 0, .06, .46, .24, .64, '#ff8a3d', { b: .1 }); p.cyl(s * .62, .85, 0, .18, .85, '#ffffff', { rz: s * .45, seg: 9 }); } p.box(0, 1.1, .3, .5, .32, .08, '#5b7fe0'); p.ring(0, 1.76, 0, .32, .09, '#ff8a3d', { rx: PI / 2 }); };
  const bottle = p => { p.cyl(0, 0, 0, .45, 1.15, '#5cc8f2', { seg: 14, top: '#c9f0ff' }); p.cyl(0, 1.15, 0, .45, .25, '#5cc8f2', { r2: .2, seg: 14 }); p.cyl(0, 1.38, 0, .24, .26, '#ff5d5d', { seg: 10 }); p.cyl(0, .4, 0, .47, .4, '#ffffff', { seg: 14 }); };
  const kite = p => { p.raw(new p.T.OctahedronGeometry(1, 0), 0, 1.35, 0, .8, 1.05, .1, '#ff5d9e', { top: GOLD }); for (let i = 0; i < 3; i++) p.ball((i % 2 ? .16 : -.16), .3 - i * .1, .1 * i, .13, ['#7ed957', '#6cb8ff', GOLD][i], { seg: 6 }); };
  const brolly = p => { p.cyl(0, .1, 0, .06, 1.5, '#8a5a34', { seg: 7 }); p.cone(0, 1.15, 0, 1.05, .65, '#8f6bff', { seg: 10, top: '#d9c9ff' }); p.ball(0, 1.82, 0, .1, GOLD, { seg: 6 }); };
  const swim = p => { p.ring(0, .3, 0, .72, .26, '#ff6b5e', { rx: PI / 2 }); for (let i = 0; i < 4; i++) p.ball(cos(i * PI / 2) * .72, .3, sin(i * PI / 2) * .72, .29, '#ffffff', { seg: 8 }); };
  const DRAW = { mu: helm, khi: tank, ao: suit, nuoc: bottle, dieu: kite, o: brolly, phao: swim };
  const lantern = p => { p.ball(0, .85, 0, .78, '#ffe27a', { seg: 14, flat: 1, top: '#fff6c4' }); for (const y of [.12, 1.42]) p.cyl(0, y, 0, .34, .16, RED, { seg: 12 }); for (const [x, y] of [[-.25, 1.05], [.28, .7], [.05, .5]]) p.ball(x, y, .68, .13, '#f2c33d', { sz: .4, seg: 7, flat: 1 }); p.cyl(0, 1.56, 0, .04, .4, INK, { seg: 5 }); };
  const mystery = p => { p.soft(0, 0, 0, 1.3, 1.2, 1.3, '#8f6bff', { b: .15 }); p.box(0, 0, 0, .26, 1.24, 1.36, GOLD); p.box(0, 0, 0, 1.36, 1.24, .26, GOLD); };
  const ship = p => {
    const la = (pts, c, o) => p.raw(new p.T.LatheGeometry(pts.map(a => new p.T.Vector2(...a)), 20), 0, 0, 0, 1, 1, 1, c, o);
    la([[.8, .35], [1.3, .9], [1.75, 1.8], [1.95, 3], [1.9, 3.3], [0, 3.3]], '#ffcf4a', { top: '#ffe48a' }); p.cyl(0, 0, 0, .95, .5, '#6f7c9c', { r2: .7, seg: 14 }); p.ring(0, 3.3, 0, 1.92, .16, RED, { rx: PI / 2, seg: 24 });
    for (const [a, y, r] of [[-.55, 2.5, .26], [.6, 2.65, .2], [.35, 1.45, .2], [-.3, 1.2, .14], [1.5, 2, .3], [-1.6, 2.2, .3], [2.7, 2, .3], [-2.6, 1.6, .22]]) { const R = y > 1.8 ? 1.86 : 1.35 + (y - .9) * .5; p.ball(sin(a) * R, y, cos(a) * R, r, '#e9a21f', { sz: .35, ry: a, seg: 9 }); }
    for (let i = 0; i < 4; i++) p.at(0, 0, 0, PI / 4 + i * PI / 2, q => { const s = new q.T.Shape([[1.2, 1], [1.75, 2.3], [2.7, 1.1], [2.8, 0], [2.3, 0], [1.9, .7]].map(a => new q.T.Vector2(...a))); q.raw(new q.T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: false }).translate(0, 0, -.11), 0, 0, 0, 1, 1, 1, RED, { top: '#ff9a85' }); });
    p.cyl(0, 6.25, 0, .05, .6, INK, { seg: 5 }); p.ball(0, 6.95, 0, .2, RED, { seg: 8 });
  };
  const LOOK = { kind: 'rabbit', top: '#ffb3d1', bottom: '#ff8fbd', belly: '#fff6fa', s: 1, extraHead(p) { p.ring(0, 1.12, .2, .22, .06, GOLD, { seg: 14 }); p.ball(0, 1.12, .24, .1, '#fff3b0', { seg: 7 }); for (const s of [-1, 1]) p.ball(s * .22, 1.5, .1, .07, '#ffb3c4', { sy: 4, seg: 6 }); }, extraBody(p) { p.cyl(0, 1.36, 0, .48, .14, GOLD, { r2: .42, seg: 14 }); } };

  // ---------- hình vẽ phẳng trên thẻ
  const phase = (k, right) => { const [, f] = PH[k], s = right ? 1 : -1, rx = Math.abs(1 - 2 * f) * 42, big = f > .5; const d = `M50 8A42 42 0 0 ${right ? 1 : 0} 50 92A${rx} 42 0 0 ${(big ? right : !right) ? 1 : 0} 50 8z`; void s; return `<svg viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="20" fill="${DARK}"/><circle cx="50" cy="50" r="42" fill="#39406b"/>${f === 1 ? '<circle cx="50" cy="50" r="42" fill="#ffe680"/>' : f ? `<path d="${d}" fill="#ffe680"/>` : ''}</svg>`; };
  const seat = k => { const on = (id, c) => (id === k ? c : '#d7dcec'), st = id => (id === k ? `stroke="${INK}" stroke-width="4"` : ''); return `<svg viewBox="0 0 150 100" style="width:170px;height:113px"><rect width="150" height="100" rx="16" fill="${DARK}"/><circle cx="55" cy="50" r="42" fill="none" stroke="#8f9bd0" stroke-width="3" stroke-dasharray="7 6"/><circle cx="97" cy="50" r="27" fill="none" stroke="#8f9bd0" stroke-width="3" stroke-dasharray="4 5"/><circle cx="55" cy="50" r="17" fill="${on('sun', '#ff5d9e')}" ${st('sun')}/><circle cx="97" cy="50" r="12" fill="${on('earth', '#ff5d9e')}" ${st('earth')}/><circle cx="124" cy="50" r="8" fill="${on('moon', '#ff5d9e')}" ${st('moon')}/></svg>`; };
  const half = (v, left, body) => { const c = body === 'earth' ? '#4aa8f0' : '#fff0b8', dk = '#2a2f5c', sx = left ? 24 : 126, bx = left ? 104 : 46, dayLeft = v === 'toward' ? left : !left; return `<svg viewBox="0 0 150 90" style="width:190px;height:114px"><rect width="150" height="90" rx="14" fill="#5b66a8"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${sx} 45m0-23v-7" stroke="#ffb52e" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 45} ${sx} 45)"/>`).join('')}<circle cx="${sx}" cy="45" r="17" fill="#ffd23f"/><circle cx="${bx}" cy="45" r="27" fill="${c}"/>${body === 'earth' ? `<path d="M${bx - 14} 30q10-12 20-4t-6 14t-14-10zM${bx - 2} 52q12-6 14 4t-12 10z" fill="#6fce5b"/>` : `<circle cx="${bx - 9}" cy="36" r="5" fill="#e2cf8c"/><circle cx="${bx + 8}" cy="55" r="6" fill="#e2cf8c"/>`}${v === 'full' ? '' : `<path d="M${bx} 18A27 27 0 0 ${dayLeft ? 1 : 0} ${bx} 72z" fill="${dk}" opacity=".93"/>`}<circle cx="${bx}" cy="45" r="27" fill="none" stroke="${INK}" stroke-width="3"/></svg>`; };

  async function steps(m, lv) {
    const B = C.blocks.space, K = C.blocks.camp, P = C.player, X = B.x, Z = B.z + 8, T3 = window.THREE, sc = C.scene, ti = m.npc('nspace'), home = ti && { ...ti.home }, quick = !!C.auto; let who = null;
    m.clean(() => { if (ti) { ti.x = home.x; ti.z = home.z; ti.yaw = home.yaw; ti.y = 0; } P.anim = 'idle'; C.pal.anim = null; });
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2, dist: 13, pitch: .32, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } };
    const ticker = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; };
    const body = (f, R, x, y, z, o) => m.prop(p => f(p, R), x, y, z, { shadow: false, ...o });
    // nửa tối của quả cầu: vỏ mờ, luôn quay lưng lại Mặt Trời (Mặt Trời ở bên trái)
    const shade = (g, R) => { const s = new T3.Mesh(new T3.SphereGeometry(R * 1.035, 28, 18, PI / 2, PI), new T3.MeshBasicMaterial({ color: '#0d1238', transparent: true, opacity: .66, depthWrite: false })); g.add(s); return s; };
    const rabbit = (x, y, z) => { const r = m.prop(() => { }, x, y, z), v = C.villager(LOOK); r.g.add(v.g); r.anim = 'idle'; ticker(t => v.pose(r.anim, t)); return r; };
    const tho = async l => { const r = who; if (r) r.anim = 'talk'; try { await m.say(l, 'tho'); } finally { if (r) r.anim = 'idle'; } };
    const veil = G.el('div'); veil.style.cssText = `position:absolute;inset:0;background:${DARK};opacity:0;transition:opacity .45s;pointer-events:none;z-index:24`; C.el.appendChild(veil); m.clean(() => veil.remove());
    const fade = async f => { veil.style.opacity = 1; await m.nap(520); await f(); await m.nap(120); veil.style.opacity = 0; await m.nap(300); };

    // ---- tàu Phô Mai đậu cạnh sân, mỗi việc xong thì sáng thêm một ngôi sao
    const rk = m.prop(ship, X + 8.4, 0, B.z - 1.9, { sr: 2.4 }), glass = new T3.Mesh(new T3.SphereGeometry(1.98, 24, 12, 0, 2 * PI, 0, PI * .62), new T3.MeshBasicMaterial({ color: '#bfeaff', transparent: true, opacity: .26, depthWrite: false })); glass.position.y = 4.15; rk.g.add(glass);
    const add = (f, x = 0, y = 0, z = 0) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); rk.g.add(g); return g; };
    const fire = add(p => { p.cone(0, 0, 0, .75, 2.4, '#ff8a1f', { rx: PI, seg: 10, flat: 1 }); p.cone(0, .05, .1, .45, 1.6, '#fff06a', { rx: PI, seg: 8, flat: 1 }); }); fire.visible = false; ticker(t => { fire.scale.set(1, 1 + sin(t * 40) * .22, 1); });
    let stars = 0; const star = () => { const a = (stars++ - 1.5) * .42; add(p => p.ball(0, 0, 0, .23, '#fffbd0', { seg: 8, flat: 1 }), sin(a) * 2.02, 3.02, cos(a) * 2.02); add(p => p.ring(0, 0, 0, .27, .07, '#ff5d9e', { ry: a, seg: 12 }), sin(a) * 2.02, 3.02, cos(a) * 2.02); G.sfx('star'); };

    // ---- mở màn: Thỏ Ngọc gọi điện
    const tv = m.prop(p => { p.soft(0, .7, -.9, 6, 4.8, .5, '#5b7fe0', { b: .2 }); p.box(0, 1, -.62, 5.4, 4.2, .06, DARK, { flat: 1 }); p.cyl(0, 1.02, -.58, 2.3, .02, '#c9c2b4', { seg: 20 }); for (const [x, y] of [[-2.1, 4.4], [-1.5, 3.4], [2, 4.6], [1.6, 3.2], [.9, 4.7], [-2.3, 2.6]]) p.ball(x, y, -.56, .08, '#fff3b0', { seg: 5, flat: 1 }); for (const s of [-1, 1]) p.box(s * 1.8, 0, -.9, .3, .8, .4, INK); p.cyl(0, 5.4, -.9, .05, .8, INK, { seg: 5 }); p.ball(0, 6.3, -.9, .2, RED, { seg: 8 }); }, X, 0, Z - 5, { sr: 3 });
    who = rabbit(X, 1.3, Z - 5.1); who.g.scale.setScalar(1.05);
    G.sfx('star'); await m.go({ x: X, z: Z + 1 }, { say: L.ring, icon: '📞', r: 2.4 });
    await scene({ x: X, z: Z - 4, y: 3, dist: 12, pitch: .22 }, async () => { await tho(L.call); await m.say(L.cheese); });
    tv.remove(); who.remove(); who = null; G.sfx('pop');

    // ---- 1. nhặt đồ cần mang
    const gear = lv === 3 ? [...some(TOOL.filter(t => t.ok), 3), ...some(TOOL.filter(t => !t.ok), 3)] : [...(lv === 1 ? ['mu', 'khi', 'ao'] : ['mu', 'khi', 'ao', 'nuoc']), ...some(['dieu', 'o', 'phao'], lv === 1 ? 2 : 3)].map(id => ({ ...GEAR[id], id, build: DRAW[id] }));
    const load = async o => { const f = m.prop(o.build || (p => p.soft(0, 0, 0, 1, 1, 1, '#6cb8ff')), P.x, 2.4, P.z, { shadow: false }); f.move(rk.x, 4, rk.z, 700, 3).then(() => f.remove()).catch(() => { }); await m.say(o.get); };
    await m.collect({ key: `do-${lv}-${gear.filter(g => !g.ok).map(g => g.id).sort().join('-')}`, label: lv === 3 ? 'Thứ dùng được khi không có không khí' : 'Đồ cần mang lên Mặt Trăng', items: gear, ask: lv === 1 ? L.g1 : lv === 2 ? [L.g2, L.g2b] : [L.g3, L.g3b], explain: o => o.no, found: load });
    star();

    // ---- 2. lái xe tên lửa đi lấy đèn lồng, xếp trăng theo thứ tự
    await m.ride('tenlua', { say: L.car }); const rz = C.road(1); await m.rings([{ x: X, z: rz }, { x: C.road(4), z: rz }, { x: K.x + 4, z: rz }], { say: L.road }); m.unride(); await m.go('camp', { say: L.park, icon: '🏮' }); m.unride();
    const seq = one(MOONS[lv]), wax = lv < 3, kx = K.x, kz = K.z + 8, line = m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 7, 0, 0, .15, 6.6, '#8a5a34', { seg: 7 }); p.box(0, 6.4, 0, 14, .08, .08, INK); }, kx, 0, kz - 7.6, { shadow: false });
    const hang = (k, i) => { const r = m.prop(p => { p.box(0, 1.95, 0, .06, .6, .06, INK); p.ring(0, 1, 0, 1, .1, RED, { seg: 22 }); p.sign(0, .05, .02, phase(k, wax), { w: 1.9, h: 1.9, bg: 'none', board: false, svg: true }); }, kx + (i - (seq.length - 1) / 2) * 3.2, 4, kz - 7.5, { shadow: false }); G.sfx('star'); return r; }; const hung = [], fox = l => m.say(l, 'ncamp');
    await scene({ x: kx + 5, z: kz - 2, dist: 14 }, () => m.say(L.fox, 'ncamp'));
    await m.order({ key: `trang-${seq.join('-')}`, label: (wax ? 'Trăng lớn dần: ' : 'Trăng khuyết dần: ') + seq.map(k => PH[k][0]).join(', '), at: 'camp', gap: seq.length > 3 ? 5.4 : 6.6, shot: { x: kx, z: kz - .5, y: 3.2, dist: 22, pitch: .4 }, items: seq.map((k, i) => ({ pos: i, k, html: phase(k, wax) })),
      ask: () => fox(lv === 1 ? L.o1 : lv === 2 ? [L.o2, ...(seq[0] === 'vang' ? [L.o2v] : [])] : [L.o3, L.o3b]), explain: (o, i) => fox([S.is(o.k), seq[i] === 'vang' ? S.now('vang') : wax ? L.thin : L.fat]), brief: (o, i) => fox([S.is(o.k), S.now(seq[i])]), placed: async (o, i) => { hung.push(hang(o.k, i)); await fox(S.is(o.k)); }, after: () => fox([L.round, L.round2]) });
    star(); await m.say(L.gift, 'ncamp'); m.carry({ build: lantern }); G.sfx('star'); await m.go('space', { say: L.back, icon: '🚀' }); m.unride(); m.carry(null); [line, ...hung].forEach(r => r.remove());
    const lam = m.prop(lantern, X + 11.6, 0, B.z + 1.2, { shadow: false });

    // ---- 3. dựng bản đồ bầu trời
    const at = { sun: { x: X - 4.6, z: Z - 1.6 }, earth: { x: X + 2.6, z: Z + 1.2 }, moon: { x: X + 8.6, z: Z - 1 } }, size = { sun: 1.7, earth: 1.05, moon: .6 }, got = {};
    const track = m.prop(p => { p.ring(at.sun.x - X, .05, at.sun.z - Z, 7.72, .07, '#7f86c9', { rx: PI / 2, seg: 48 }); p.ring(at.earth.x - X, .05, at.earth.z - Z, 6.4, .05, '#b48cff', { rx: PI / 2, seg: 40 }); }, X, 0, Z, { shadow: false });
    if (lv === 1) await m.say(L.map); await m.walk(X - .5, Z + 6); m.shot({ x: X + 1.5, z: Z - .5, y: 2.2, yaw: 0, dist: 24, pitch: .56 });
    const its = ['sun', 'earth', 'moon'].map(k => ({ bin: k, k, build: lv === 3 ? mystery : p => p.at(0, size[k] * .55 + .1, 0, 0, q => BALL[k](q, size[k] * .6)), html: lv === 3 ? '❓' : undefined, riddle: one(BODY[k].hint) }));
    await m.sort({ key: `ban-do-${lv}`, label: lv === 3 ? 'Câu đố Mặt Trời, Trái Đất, Mặt Trăng' : 'Chỗ của Mặt Trời, Trái Đất, Mặt Trăng', bins: ['sun', 'earth', 'moon'].map(k => ({ id: k, html: seat(k), at: at[k] })), items: its, ask: lv === 1 ? [BODY.sun.rule, BODY.earth.rule, BODY.moon.rule] : lv === 2 ? L.s2 : [L.s3, L.s3b],
      show: it => m.say(lv === 3 ? it.riddle : S.body(it.k)), explain: (it, b) => [S.spot(b.id), lv === 3 ? it.riddle : BODY[it.k].rule], brief: it => [S.body(it.k), BODY[it.k].rule],
      placed: async it => { got[it.k] = body(BALL[it.k], size[it.k], at[it.k].x, size[it.k] + .7, at[it.k].z); G.sfx('star'); if (lv > 1) await m.say(lv === 3 ? S.body(it.k) : BODY[it.k].rule); else await m.nap(400); } });
    star(); track.remove();
    // con làm Trái Đất, chạy một vòng quanh Mặt Trời; Mặt Trăng chạy quanh con
    m.freeze(true); m.shot({ x: X, z: Z - .5, y: 1.8, yaw: 0, dist: 23, pitch: .62 }); const cz = Z - .6; await Promise.all([got.sun.move(X, 2.4, cz, 900), m.walk(X, cz + 5.6)]); got.earth.remove(); got.moon.remove(); const ring = m.prop(p => p.ring(0, .05, 0, 5.5, .1, '#7f86c9', { rx: PI / 2, seg: 48 }), X, 0, cz, { shadow: false });
    m.carry({ build: p => p.at(0, 1.1, 0, 0, q => earth(q, 1.05)) }); const lune = body(moon, .42, X, 3.6, cz + 5.6), stop = ticker(t => { const h = P.held; if (h) lune.g.position.set(h.position.x + cos(t * 2.4) * 2.2, h.position.y + 1.1, h.position.z - sin(t * 2.4) * 2.2); });
    await m.say(L.run); m.freeze(false); m.say(L.run2).catch(() => { }); for (const a of [PI / 4, PI / 2, 3 * PI / 4, PI, 5 * PI / 4, 3 * PI / 2, 7 * PI / 4, 2 * PI]) await m.go({ x: X + sin(a) * 5.5, z: cz + cos(a) * 5.5 }, { r: 2.3, icon: '⭐' }); m.unride();
    stop(); m.carry(null); lune.remove(); ring.remove(); G.sfx('win'); if (lv !== 2) await m.say(L.year); m.shot(null);

    // ---- bản đồ nhỏ chạy trên cao phía sau
    await got.sun.move(X, 6.4, Z - 9, 500); const o1 = body(earth, .8, X + 5, 6.4, Z - 9), o2 = body(moon, .36, X + 6, 6.4, Z - 9); const spin = ticker(t => { const a = t * .5, b = t * 2.6, x = X + cos(a) * 5, z = Z - 9 - sin(a) * 2.4; o1.g.position.set(x, 6.4 + sin(a) * .8, z); o1.g.rotation.y = t * 2; o2.g.position.set(x + cos(b) * 1.5, 6.4 + sin(a) * .8 + sin(b) * .3, z - sin(b) * 1.2); });
    if (lv === 2) {
      const q = one(LOOP);
      await m.choose({ key: `vong-${q.id}`, label: `${q.q.replace('.', '')}: ${TIME[q.id][1]}`, options: Object.keys(TIME).map(id => ({ ok: id === q.id, id, html: `<span style="font-size:58px">${TIME[id][0]}</span><small>${TIME[id][1]}</small>` })), shot: { y: 3.4, dist: 21, pitch: .36 }, ask: [q.q, L.which], explain: o => [TIME[o.id][2], q.hint], brief: o => [TIME[o.id][2], q.why], after: q.why });
    } else if (lv === 3) {
      const [a, b] = one(AGE), t = a + b;
      await m.choose({ key: `tuoi-${a}-${b}`, label: `${a} tuổi, thêm ${b} vòng quanh Mặt Trời`, options: [t, t - 1, t + 1].map(n => ({ ok: n === t, n, html: `${n}<small>🎂</small>` })), shot: { y: 3.4, dist: 21, pitch: .36 }, ask: [S.age(a), S.loops(b), L.how], explain: o => [S.pick(o.n), L.turn], brief: o => [S.pick(o.n), S.plus(a, b)], after: S.why(a, b) });
    } else await scene({ x: X, z: Z - 5, y: 4.6, dist: 17, pitch: .2 }, async () => { await m.say(L.sOk); await m.nap(1800); });
    spin(); [got.sun, o1, o2].forEach(r => r.remove());

    // ---- 4. xoay Trái Đất: ngày và đêm
    const job = one(TURN[lv]), R = 2.5, AZ = { me: 0, pal: PI }, gx = 1.6, gy = 3.5, gz = -3.4; const kit = []; let ang = 0, glob = null, busy = false; const say1 = { sáng: '😃', tối: '😴', giữa: '🤔' };
    const lit = w => -sin(AZ[w] + ang), state = w => { const v = lit(w); return v > .5 ? 'sáng' : v < -.5 ? 'tối' : 'giữa'; }, lab = {}, first = () => (lv === 1 ? 0 : (job.day ? 1 : -1) * (job.who === 'pal' ? -1 : 1) * PI / 2);
    const draw = () => { if (glob) glob.g.rotation.y = ang; if (lv === 1 && lab.me) lab.me.el.firstChild.textContent = '🏠' + say1[state('me')]; };
    const turn = async d => { if (busy) return; busy = true; const a = ang; try { await m.tween(260, u => { ang = a + d * PI / 4 * u; draw(); }); } finally { busy = false; } ang = a + d * PI / 4; draw(); };
    const need = () => { let best = null; for (let i = 0; i < 8; i++) { const a = i * PI / 4, s = -sin(AZ[job.who] + a); if (job.day ? s > .95 : s < -.95) best = a; } return best; }, house = (p, c, d) => { p.box(0, 0, 0, .62, .5, .5, c); p.roof(0, .5, 0, .85, .42, .66, d); p.box(0, .02, .26, .16, .3, .03, '#7a4a2a'); };
    const stand = (p, th, az, f) => { const o = p.M; p.M = o.clone().multiply(new T3.Matrix4().makeRotationFromEuler(new T3.Euler(th, az, 0, 'YXZ'))).multiply(new T3.Matrix4().makeTranslation(0, R, 0)); f(p); p.M = o; };
    await m.make({ key: `ngay-dem-${lv}-${job.who === 'me' ? 'nha' : 'lacda'}-${job.day ? 'sang' : 'toi'}`, label: `Xoay Trái Đất: ${W1[job.who]} ${job.day ? 'ban ngày' : 'ban đêm'}`, shot: { x: -.6, z: -1.4, y: 2.6, dist: 22, pitch: .46 },
      build(real) {
        const api = { at: real.at, pad: real.pad, prop: (...a) => { const k = real.prop(...a); kit.push(k); return k; } }; api.prop(p => { p.cyl(0, 0, 0, 1.3, .3, '#8a5a34', { seg: 18 }); p.cyl(0, .3, 0, .22, .9, GOLD, { seg: 10 }); }, gx, 0, gz, { sr: 2 }); api.prop(p => sun(p, 1.8), -8, 3.6, gz, { shadow: false }); api.prop(p => { for (let i = 0; i < 3; i++) p.cone(0, (i - 1) * .9, 0, .2, .7, '#ffb52e', { rz: -PI / 2, seg: 6, flat: 1 }); }, -4.4, 3.6, gz, { shadow: false });
        glob = api.prop(p => { earth(p, R); stand(p, .62, AZ.me, q => house(q, '#fff3df', '#ff5d5d')); if (lv === 3) stand(p, .62, AZ.pal, q => house(q, '#ffe08a', '#8f6bff')); }, gx, gy, gz, { shadow: false }); shade(api.prop(() => { }, gx, gy, gz, { shadow: false }).g, R + .28);
        const pin = (w, h) => { lab[w] = m.label(`<div class="CT-c item" style="font-size:40px;padding:2px 8px">${h}</div>`, () => { const a = AZ[w] + ang; return { x: api.at.x + gx + sin(a) * 1.75, y: gy + 3.05, z: api.at.z + gz + cos(a) * 1.75 }; }, { far: 300, ref: 22, max: 1 }); }; pin('me', '🏠'); if (lv === 3) pin('pal', '🦙');
        api.pad(-3.4, 1.4, '↪️', () => turn(1), { color: '#8fd3ff' }); api.pad(6, 1.4, '↩️', () => turn(-1), { color: '#ffd97a' }); ang = first(); draw();
      },
      check: () => (state(job.who) === (job.day ? 'sáng' : 'tối') ? true : state(job.who)), reset: () => { ang = first(); draw(); }, wrong: () => { ang = need() + PI; draw(); },
      solve: async fast => { const a = need(); if (fast) { ang = a; return draw(); } let k = Math.round((a - ang) / (PI / 4)); while (k > 4) k -= 8; while (k < -4) k += 8; for (; k; k -= Math.sign(k)) { await turn(Math.sign(k)); await m.nap(350); } },
      ask: job.q, explain: r => [r === 'sáng' ? S.lit(job.who) : r === 'tối' ? S.dim(job.who) : S.edge(job.who), job.day ? L.day : L.night], brief: () => [L.day, L.night],
      after: async () => { await Promise.all([m.say(lv === 3 ? L.m3 : L.mOk), (async () => { const a = ang; await m.tween(3600, u => { ang = a + u * 2 * PI; draw(); }); })()]); } });
    Object.values(lab).forEach(l => l.remove()); star(); kit.forEach(k => k.remove()); G.sfx('pop');

    // ---- phóng tàu: hai bé và chú Tí Sao ngồi trong khoang kính
    const fly = { on: false, cam: null, moon: false }; let hop = 0, hop2 = 0, last = C.now;
    ticker(t => {
      const dt = Math.min(.05, t - last); last = t; const h = C.hero.a.root, q = C.pal.a.root, r = rk.g.position;
      if (fly.on) { P.x = r.x; P.z = r.z; C.pal.x = r.x + 1; C.pal.z = r.z + 1; h.position.set(r.x - .78, r.y + 3.1, r.z + .55); q.position.set(r.x + .78, r.y + 3.1, r.z + .55); h.rotation.y = q.rotation.y = 0; if (ti) { ti.x = r.x; ti.z = r.z - .75; ti.y = r.y + 3.25; ti.yaw = 0; } if (fly.cam) C.shot({ yaw: 0, ...fly.cam, x: r.x, z: r.z, y: r.y + (fly.cam.dy || 2.5) }); return; }
      if (!fly.moon) return;                                          // trên Mặt Trăng: mỗi bước là một cú nhún chậm và cao
      hop = P.v > .6 || hop % 1 > .06 ? hop + dt * 1.05 : 0; hop2 = C.pal.v > .6 || hop2 % 1 > .06 ? hop2 + dt * 1.15 : 0; const y = Math.abs(sin(hop * PI)) * 1.25; h.position.y += y; if (P.held) P.held.position.y += y; q.position.y += Math.abs(sin(hop2 * PI)) * 1.1;
    });
    const board = v => { fly.on = v; P.anim = v ? 'sit' : 'idle'; C.pal.anim = v ? 'sit' : null; if (ti) { ti.to = null; if (!v) ti.y = 0; } };
    m.freeze(true); lam.remove(); m.shot({ x: X, z: Z - 1, y: 3, yaw: 0, dist: 20, pitch: .3 }); await rk.move(X, 0, Z - 2, 1600, 3); G.sfx('pop'); await m.say(L.ready); m.freeze(false); m.shot(null); await m.go({ x: X, z: Z + 1.6 }, { r: 2.4, icon: '🚀' }); m.unride();
    m.freeze(true); C.noCar = true; G.sfx('pop'); fly.cam = { dist: 17, pitch: .2, dy: 3 }; board(true); await m.nap(700); await m.say(L.up); fire.visible = true; G.sfx('win');
    const smoke = m.prop(p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(sin(a) * 2.2, .5, cos(a) * 2.2, .8 + (i % 3) * .2, '#ffffff', { seg: 7, flat: 1 }); } }, X, 0, Z - 2, { shadow: false }); m.tween(2600, u => { smoke.g.scale.set(1 + u * 2.2, 1.001 - u, 1 + u * 2.2); }).then(() => smoke.remove()).catch(() => { });
    await rk.move(X, 46, Z - 2, 3200);

    // ---- ra ngoài không gian: cất thành phố sang lớp khác, dựng trời sao
    const hid = [], bg = sc.background.clone(), fog = sc.fog.color.clone(), map = C.ui.map.style;
    const city = on => { if (on) { hid.splice(0).forEach(k => k.layers.set(0)); sc.background.copy(bg); sc.fog.color.copy(fog); map.visibility = ''; return; } const keep = new Set([C.hero.a.root, C.pal.a.root, ti && ti.g, rk.g]); for (const c of sc.children) { if (c.isLight || c.isInstancedMesh || keep.has(c)) continue; c.traverse(k => { if (k.layers.mask === 1) { k.layers.set(1); hid.push(k); } }); } sc.background.set(DARK); sc.fog.color.set(DARK); map.visibility = 'hidden'; };
    m.clean(() => city(true)); const sky = [], put = r => { sky.push(r); return r; }; let far = null, near = null;
    const night = () => { const g = put(m.prop(() => { }, X, 0, Z, { shadow: false })).g, a = []; for (let i = 0; i < 700; i++) { const t = i * 2.39996, y = -.5 + 1.5 * (i + .5) / 700, r = Math.sqrt(Math.max(0, 1 - y * y)); a.push(cos(t) * r * 170, y * 170 + ((i * 37) % 11), sin(t) * r * 170); } const geo = new T3.BufferGeometry(); geo.setAttribute('position', new T3.Float32BufferAttribute(a, 3)); g.add(new T3.Points(geo, new T3.PointsMaterial({ color: '#fff6d0', size: 2.4, sizeAttenuation: false, fog: false }))); };
    await fade(async () => {
      city(false); night(); far = put(body(earth, 9, X - 9, 40, Z - 36)); near = put(body(moon, 3, X + 13, 60, Z - 42)); fly.cam = { dist: 16, pitch: .06, dy: 3 }; Object.assign(C.view, { x: X, z: Z - 2, y: 50, dist: 16, pitch: .06, yaw: 0 });
    });
    await Promise.all([m.say(L.see), m.tween(4600, u => { far.g.scale.setScalar(1 - u * .55); far.g.position.y = 40.14 + u * 7; far.g.rotation.y = u * 1.6; near.g.scale.setScalar(1 + u * 1.5); near.g.position.x = X + 13 - u * 3; rk.g.rotation.z = -sin(u * PI) * .2; })]); rk.g.rotation.z = 0;

    // ---- 5. trên Mặt Trăng
    let bunny = null; const rx = X - 9, rzz = Z - 6.6;
    await fade(async () => {
      far.remove(); near.remove(); fly.moon = true;
      put(m.prop(p => {
        p.cyl(0, -.32, 0, 15.5, .32, '#cbc4b8', { seg: 40, flat: 1 }); p.raw(new T3.RingGeometry(15.4, 120, 40).rotateX(-PI / 2), 0, .07, 0, 1, 1, 1, '#bfb8ac', { flat: 1 });
        for (const [x, z, r] of [[-9.8, 5.6, 1.4], [9.6, 6, 1.2], [4.4, 7, .8], [-13, -1, 1.5], [12.8, 0, 1.5], [0, -10.5, 1.7]]) crater(p, x, z, r);
        for (let i = 0; i < 26; i++) { const a = PI * (.02 + i / 25 * .96), d = 22 + (i * 7 % 5) * 3.2; p.ball(cos(a) * d * 1.35, -.6, -sin(a) * d, 3.4 + (i * 3 % 4), i % 2 ? '#aaa39a' : '#b9b2a8', { seg: 9, sy: .62, top: '#ded7cb' }); } for (const [x, z, s] of [[-13.5, 4, .9], [13.4, 5.2, 1], [-12.4, -5.4, 1.2], [11.4, -7, .9], [6, -9.6, .7], [-4.6, -9.8, .8], [13.8, -3.4, .6]]) rock(p, x, z, s);
      }, X, 0, Z, { shadow: false }));
      put(body(sun, 4, X - 21, 12.5, Z - 38)); const e = put(body(earth, 4.4, X + 9.5, 12, Z - 38)); shade(e.g, 4.4); ticker(t => { if (e.g.parent) e.g.children[0].rotation.y = t * .12; });
      put(m.prop(p => { p.at(0, 0, 0, 0, q => { q.cyl(0, 0, 0, 1.7, 2, '#fff3df', { seg: 16, top: '#ffffff' }); q.cone(0, 2, 0, 2.2, 1.6, '#ff8fbd', { seg: 16 }); q.door(0, 0, 1.62, 1, 1.5, '#8f6bff'); q.ball(0, 3.7, 0, .24, GOLD, { seg: 8 }); }); for (const x of [-3, 3]) { p.cyl(x, 0, 1, .1, 3.4, '#7d7488', { seg: 6 }); p.box(x, 3.3, 1.35, .1, .1, .8, '#7d7488'); } }, X + 8, 0, Z - 8.4, { sr: 1.8 }));
      bunny = who = rabbit(X + 5.6, 0, Z - 5.6); rk.x = rx; rk.z = rzz; rk.g.position.set(rx, 16, rzz); rk.y0 = 16; fly.cam = { dist: 20, pitch: .16, dy: 1 }; Object.assign(C.view, { x: rx, z: rzz, y: 14, dist: 20, pitch: .16 });
    });
    await rk.move(rx, 0, rzz, 2400); fire.visible = false; G.sfx('pop'); fly.cam = null; board(false); C.tp(rx + 4, Z + 1); if (ti) { ti.x = X - 3.6; ti.z = Z - 2.6; }
    m.shot({ x: X - .5, z: Z - 2, y: 4, yaw: 0, dist: 19, pitch: .2 }); await m.nap(900); m.shot(null); m.freeze(false); await m.go({ x: X + 2, z: Z - 1.6 }, { say: L.hop, icon: '🐰', r: 2.2 }); m.freeze(true); m.shot({ x: X + 3, z: Z - 3, y: 2.6, yaw: 0, dist: 13, pitch: .2 }); bunny.anim = 'cheer'; await tho(L.hi);
    const peb = put(m.prop(p => rock(p, 0, 0, .6), X - 2.4, .3, Z - 2.1, { shadow: false })); m.shot({ x: X - 1.6, z: Z - 2.4, y: 2.2, yaw: 0, dist: 11, pitch: .2 }); if (ti) m.nap(1500).then(() => { G.sfx('pop'); return m.tween(700, u => { ti.y = sin(u * PI) * 2.4; }); }).catch(() => { }); await m.say(L.bite); await tho(L.haha); peb.remove(); m.freeze(false);
    const mAt = { x: X, z: Z + 3.4 }, mShot = { x: X, z: Z + 3, y: 3.4, dist: 20, pitch: .31 }; if (ti) { ti.x = X - 4.6; ti.z = Z - 5.6; }
    if (lv < 3) {
      const q = one(SKY[lv]), D = { ...Object.fromEntries(['sun', 'earth', 'moon', 'mars'].map(k => [k, up(BALL[k], 1.25)])), tree: p => { p.cyl(0, .2, 0, .24, 1.3, '#8a5a34', { seg: 7 }); p.ball(0, 2.1, 0, 1, '#57b84a', { seg: 10 }); p.ball(.6, 1.7, .2, .6, '#6cc95a', { seg: 8 }); p.ball(-.6, 1.75, 0, .6, '#6cc95a', { seg: 8 }); }, rock: p => { rock(p, 0, 0, 1.2, '#8f8a96'); rock(p, .9, .5, .5, '#8f8a96'); }, hole: p => { p.cyl(0, .16, 0, 1.25, .1, '#4a4458', { seg: 18, flat: 1 }); p.ring(0, .3, 0, 1.25, .26, '#d8d1c5', { rx: PI / 2, seg: 18 }); } };
      await m.choose({ key: `trang-hoi-${q.id}`, label: q.q[0], at: mAt, shot: mShot, options: [q.ok, ...q.no].map(k => ({ ok: k === q.ok, k, build: D[k] })), ask: () => tho(q.q), explain: o => [THING[o.k], q.why], after: () => tho(q.end) });
    } else {
      const left = Math.random() < .5, bd = one(['earth', 'moon']);
      await m.choose({ key: `nua-sang-${bd}-${left ? 'trai' : 'phai'}`, label: 'Nửa sáng quay về phía Mặt Trời', at: mAt, shot: mShot, gap: 7, options: ['toward', 'away', 'full'].map(v => ({ ok: v === 'toward', v, html: half(v, left, bd) })), ask: () => tho([L.half, L.half2]), explain: o => [L[o.v], L.toward], after: () => tho(L.halfOk) });
    }
    // thắp đèn: cả xóm Thỏ sáng lên
    m.carry({ build: lantern }); m.freeze(false); await m.go({ x: X + 4, z: Z - 3.4 }, { say: L.give, r: 2.4, icon: '🏮' }); m.carry(null); m.freeze(true); m.shot({ x: X + 3, z: Z - 4, y: 4, yaw: 0, dist: 17, pitch: .2 });
    const glow = [[5, 1.75, -6.6], [11, 1.75, -6.6], [8, 4.3, -8.4], [2.4, 2.2, -9.4], [-.6, 3, -9.6], [-3.6, 2.2, -9.6]]; for (const [x, y, z] of glow) { put(m.prop(lantern, X + x, y, Z + z, { shadow: false, s: .85 })); G.sfx('star'); await m.nap(220); }
    bunny.anim = 'cheer'; P.anim = 'cheer'; C.pal.anim = 'cheer'; G.burst(innerWidth / 2, innerHeight * .4); await Promise.all([m.say(L.light, 'tho'), bunny.move(X + 5.6, 0, Z - 5.6, 1700, 2.6)]); P.anim = 'idle'; C.pal.anim = null; m.shot(null); m.freeze(false); await m.go({ x: rx + 4, z: rzz + 3.6 }, { say: L.bye, icon: '🚀', r: 2.4 }); m.freeze(true);

    // ---- về nhà: có bạn trốn trong tàu
    bunny.remove(); fly.cam = { dist: 18, pitch: .2, dy: 3 }; board(true); fire.visible = true; G.sfx('win'); await rk.move(rx, 24, rzz, 1900);
    await fade(async () => { sky.forEach(r => r.remove()); fly.moon = false; city(true); rk.x = X; rk.z = Z - 3; rk.y0 = 24; rk.g.position.set(X, 24, Z - 3); Object.assign(C.view, { x: X, z: Z - 3, y: 22, dist: 18, pitch: .25 }); });
    await rk.move(X, 0, Z - 3, 2400); fire.visible = false; G.sfx('pop'); fly.cam = null; board(false); C.tp(X - 3, Z + 2.8); if (ti) { ti.x = X - 5.6; ti.z = Z - 1.6; } m.shot({ x: X, z: Z - 1.5, y: 3, yaw: 0, dist: 15, pitch: .28 });
    await Promise.all([m.say(L.home), m.tween(2200, u => { rk.g.rotation.z = sin(u * 40) * .05; })]); rk.g.rotation.z = 0; who = rabbit(X, 3.3, Z - 3); G.sfx('pop'); await who.move(X + 3.2, 0, Z + .6, 900, 3); who.anim = 'cheer'; await tho(L.boo);
    m.prop(p => { p.cyl(0, 0, 0, .9, .8, '#c98a4b', { seg: 14 }); p.cyl(0, .8, 0, 1.15, .12, '#fffaf0', { seg: 18 }); p.at(0, .95, 0, .5, q => { q.raw(new T3.ExtrudeGeometry(new T3.Shape([[-.8, -.5], [.8, -.5], [.6, .5]].map(a => new T3.Vector2(...a))), { depth: .7, bevelEnabled: false }).rotateX(-PI / 2), 0, 0, 0, 1, 1, 1, GOLD, { top: '#ffe27a' }); for (const [x, y] of [[-.35, .3], [.2, .45], [.5, .2]]) q.cyl(x, y, .48, .11, .04, '#eda52a', { rx: PI / 2, seg: 9 }); }); }, X - .2, 0, Z + 1.2, { shadow: false });
    m.prop(p => { for (const s of [-1, 1]) p.cyl(s * 8, 0, 0, .14, 6.4, CREAM, { seg: 7 }); p.box(0, 6.3, 0, 16, .07, .07, INK); for (let i = 0; i < 5; i++) p.at((i - 2) * 3.1, 4.4, 0, 0, lantern); }, X, 0, Z - 5.6, { shadow: false }); G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .35);
    who.anim = 'cheer'; P.anim = 'cheer'; await m.say(L.real); P.anim = 'idle'; if (quick) await m.nap(10);
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.flat().forEach(x => x && o.add(x));
    for (const g of [...Object.values(GEAR), ...TOOL]) add(g.get, g.no); for (const k in PH) add(S.is(k), S.now(k)); for (const k in BODY) add(S.body(k), S.spot(k), BODY[k].rule, BODY[k].hint); for (const k in TIME) add(TIME[k][2]); for (const q of LOOP) add(q.q, q.hint, q.why);
    for (const [a, b] of AGE) { add(S.age(a), S.loops(b), S.plus(a, b), S.why(a, b)); for (const d of [-1, 0, 1]) add(S.pick(a + b + d)); } for (const l of Object.values(TURN)) for (const t of l) add(t.q); for (const w of ['me', 'pal']) add(S.lit(w), S.dim(w), S.edge(w)); for (const l of Object.values(SKY)) for (const q of l) add(q.q, q.why, q.end); add(Object.values(THING)); return [...o];
  };

  C.mission({ id: 'phongten', kid: 'bum', area: 'kh', skill: 'kh.traidat', title: 'Chuyến Bay Lên Mặt Trăng', icon: '🚀', giver: 'nspace', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, con làm phi hành gia bay cùng chú nhé?`, end: 'Cơ trưởng giỏi quá! Cả phố có thêm bạn Thỏ Ngọc tới chơi rồi.', steps, lines });
})();

