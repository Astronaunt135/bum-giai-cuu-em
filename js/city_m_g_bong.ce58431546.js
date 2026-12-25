// Nhiệm vụ "Quái vật bóng dài" (thay bong, datda, dubao): một cái bóng có sừng nằm dài giữa Trạm Vũ Trụ, chú Tí Sao sợ quá chui vào thùng.
// Bé trượt Mặt Trời trên cầu vòng để bóng co lại (bóng nắng), giúp Bọ Sừng xây nhà bằng đá, đất, nước và xếp các lớp dưới mặt đất (đất đá),
// làm người dẫn bản tin tiếng Anh để biết trời thế nào mà soạn đồ (dự báo), rồi cả nhà Bọ múa bóng… và một quái vật tai to xuất hiện!
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', EN = C.EN, one = l => l[Math.floor(Math.random() * l.length)], some = (l, n) => G.shuffle([...l]).slice(0, n), quiet = p => { if (p && p.catch) p.catch(() => {}); return p; };
  Object.assign(G.learn.SKILLS, { 'en.thoitiet': 'Thời tiết (tiếng Anh)' });

  // ---------- câu mới
  const T = {
    nhin: 'Nhìn kìa, cái bóng có sừng dài quá!', phan: 'Chú đã tô phấn quanh cái bóng quái vật rồi.', ngan: 'Con kéo Mặt Trời để bóng quái vật ngắn nhất nhé.', rung: 'Suỵt! Bụi cây đang rung kìa con.',
    chao: 'Chào cậu! Tớ là Bọ Sừng, bé xíu thôi mà!', trong: 'Ơ, vậy mà chú trốn trong thùng nãy giờ!',
    dao: 'Tớ đào đất xây nhà, mà đồ lẫn lộn hết rồi!', b_da: 'Chỗ này cần đá để xây tường.', b_dat: 'Chỗ này cần đất để trồng hoa.', b_nuoc: 'Chỗ này cần nước cho cá bơi.', nha: 'Đất mềm, đào êm ghê! Còn đá thì cứng quá!', oo: 'Con bước vào từng ô để Mặt Trời chạy nhé.', mang: 'Con mang tới đúng chỗ nhé.',
    giot: 'Mỗi ô trắng, con nhặt một giọt nước nhé.', vi: 'Con biết vì bảy cộng ba là mười.', nhat: 'Con nhặt hai món hợp nhất cho Bọ Sừng nhé.',
    phai: 'Bản đồ về nhà tớ phai màu hết rồi!', don: 'Tớ muốn đi đón cả nhà ở khu cắm trại.', tivi: 'Ti vi của đài đây! Con làm người dẫn bản tin nhé.',
    du: 'Đủ đồ rồi! Cậu cõng tớ đi đón cả nhà nhé!', mua: 'Cả nhà ơi, ra múa bóng thôi!', tai: 'Á! Quái vật tai to!', chinh: 'Đó là bóng của chú mà!', qua: 'Tặng cậu Mặt Trời tí hon nè!',
  };
  const story = h => [`${h} ơi, cứu chú! Có quái vật trong sân!`, 'Con làm người gác đài quan sát giúp chú nhé?'], end = 'Bóng to chưa chắc là quái vật to. Cám ơn con nhé!';
  // ---------- câu của trò cũ, giữ nguyên từng chữ
  const P = {
    eyes: 'Con nhớ nhé, đừng bao giờ nhìn thẳng vào Mặt Trời, hại mắt lắm.', cat: 'Mèo nóng quá! Con kéo Mặt Trời để bóng cây che mát cho mèo nhé.', opp: 'Bóng luôn nằm phía đối diện Mặt Trời.', same: 'Mặt Trời đang ở cùng phía với mèo, nên bóng đổ sang bên kia.', shortOf: 'Bóng còn ngắn, chưa tới chỗ mèo.',
    low: 'Mặt Trời ở thấp thì bóng dài.', high: 'Mặt Trời ở trên cao thì bóng ngắn.', mid: 'Mặt Trời ở lưng chừng thì bóng dài vừa.', cool: 'Mèo mát rồi! Mặt Trời một bên, bóng ở bên kia.',
    ghost: 'Bóng này dài lắm. Con đặt Mặt Trời vào đúng chỗ tạo ra bóng nhé.', ghostSame: 'Mặt Trời và bóng đang ở cùng một phía. Phải đối diện mới đúng.', ghostHigh: 'Mặt Trời còn cao nên bóng chỉ tới đây. Bóng kia dài hơn.', ghostOk: 'Con biết vì bóng dài, Mặt Trời ở thấp phía đối diện.',
    order: 'Con xếp bóng cây theo thứ tự buổi sáng, buổi trưa, buổi chiều nhé.', o0: 'Buổi sáng, Mặt Trời ở thấp bên trái, nên bóng đổ sang phải.', o1: 'Buổi trưa, Mặt Trời ở trên cao, nên bóng rất ngắn.', o2: 'Buổi chiều, Mặt Trời ở thấp bên phải, nên bóng đổ sang trái.', s0: 'Buổi sáng, Mặt Trời ở thấp bên trái.', s1: 'Buổi trưa, Mặt Trời ở trên cao.', s2: 'Buổi chiều, Mặt Trời ở thấp bên phải.', c0: 'Bóng con chọn đổ sang phải.', c1: 'Bóng con chọn rất ngắn.', c2: 'Bóng con chọn đổ sang trái.',
    sort: 'Đây là đá, đất hay nước?', da: 'Đây là đá, cứng lắm.', dat: 'Đây là đất, cây mọc được.', nuoc: 'Đây là nước, chảy được.', dig: 'Đào xuống thì gặp gì? Con xếp từ trên xuống nhé.', l0: 'Trên cùng là cỏ cây.', l1: 'Dưới cỏ là đất.', l2: 'Sâu bên dưới là đá.',
    p3: 'Bản đồ mười ô chỉ có ba ô đất.', pr: 'Còn lại là nước. Con tô nước nhé.', less: 'Nước vẫn chưa đủ.', more: 'Nhiều nước quá, hết chỗ cho đất rồi.', sum: 'Bảy ô nước và ba ô đất là mười ô.', big: 'Trái Đất có nhiều nước hơn đất.',
    nghe: 'Con nghe bản tin rồi chọn hình đúng nhé.', pic: 'Hình này là', say: 'Con nói to như trên ti vi nhé.', loai: 'Con nghe trời không phải thế nào nhé.', con: 'Vậy trời thế nào?', khong: 'Bản tin nói trời không như hình này.', brieft: 'Bỏ hai hình đó đi, còn lại một hình.',
    dress: 'Con chọn hai món hợp nhất, mặc cho bạn nhé.', vali: 'Con xếp vào vali hai món cho hai buổi nhé.', no: 'Hôm nay chưa cần món này.', starY: 'Mặt Trời là ngôi sao gần mình nhất.', warm: 'Mặt Trời cho ánh sáng và hơi ấm.',
  };
  const PART = [EN('morning'), EN('noon'), EN('afternoon')], Q1 = EN('What is the weather like?'), TT = ['morning', 'afternoon'], is = w => EN(`It is ${w}.`), isnt = w => EN(`It is not ${w}.`), at = (t, w) => EN(`In the ${TT[t]} it is ${w}.`), nm = k => EN(THING[k].n);
  const VI = { sunny: 'Trời nắng.', rainy: 'Trời mưa.', windy: 'Trời có gió.', cloudy: 'Trời nhiều mây.', snowy: 'Trời có tuyết.', stormy: 'Trời có bão, có sấm sét.', hot: 'Trời nóng.', cold: 'Trời lạnh.' }, W = Object.keys(VI);
  const NOT = { sunny: ['hot'], hot: ['sunny'], cold: ['snowy'], snowy: ['cold'], rainy: ['stormy'], cloudy: ['rainy', 'stormy', 'snowy'], stormy: ['rainy'], windy: ['stormy'] }, clash = (a, b) => a === b || NOT[a].includes(b) || NOT[b].includes(a);
  const apart = (t, n) => { const r = []; G.shuffle([...W]).forEach(d => { if (r.length < n && ![t, ...r].some(x => clash(x, d))) r.push(d); }); return r; };

  // ---------- hình 3D
  const ball = (p, x, y, z, r, c, o) => p.ball(x, y, z, r, c, { seg: 9, ...o });
  // Bọ Sừng: đứng hai chân, sừng chẻ đôi. c: tô một màu (để làm bóng)
  const beetle = (p, col = '#c4572f', c, bow) => {
    const k = v => c || v, HORN = '#6b3423', o = { seg: 11 };
    p.ball(0, .72, 0, .5, k('#ffe2b8'), { ...o, sy: 1.1, sz: .85 }); for (const s of [-1, 1]) { p.ball(s * .2, .74, -.16, .46, k(col), { ...o, sy: 1.15 }); p.cyl(s * .22, 0, .02, .1, .35, k(HORN), { seg: 6 }); p.ball(s * .22, .08, .1, .19, k('#ffd23f'), { seg: 8, sy: .6, sz: 1.4 }); for (const [y, a] of [[.98, -.9], [.62, -1.5]]) { p.cyl(s * .4, y, .1, .07, .42, k(HORN), { seg: 6, rz: s * a }); p.ball(s * (.4 + Math.sin(-a) * .42), y + Math.cos(a) * .42, .1, .1, k('#ffd23f'), { seg: 7 }); } }
    p.ball(0, 1.45, .04, .43, k(col), { ...o, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .18, 1.54, .36, .17, k('#ffffff'), { seg: 9 }); p.ball(s * .16, 1.54, .5, .085, k(INK), { seg: 7 }); p.ball(s * .3, 1.33, .36, .09, k('#ff9fb2'), { seg: 6, sz: .5 }); } p.box(0, 1.28, .42, .2, .05, .05, k('#7a2f2f'));
    p.cyl(0, 1.78, .05, .17, .62, k(HORN), { seg: 8, r2: .11 }); for (const s of [-1, 1]) { p.cyl(0, 2.32, .05, .11, .4, k(HORN), { seg: 7, r2: .05, rz: s * -.75 }); p.ball(s * .28, 2.62, .05, .06, k(HORN), { seg: 6 }); }
    if (bow) for (const s of [-1, 1]) p.cone(s * .2, 1.86, .3, .15, .3, k('#ff7aa2'), { seg: 7, rz: s * PI / 2 });
  };
  const arbor = (p, c) => { const g = c || '#57b84a', o = c ? { flat: 1 } : {}; p.cyl(0, 0, 0, .34, 2.4, c || '#8a5a34', { seg: 8, r2: .24, ...o }); p.ball(0, 3.7, 0, 1.6, g, { seg: 11, top: c ? null : '#8fe06f', ...o }); p.ball(.95, 3.1, .2, 1.05, g, { seg: 9, ...o }); p.ball(-.95, 3.2, .1, 1.1, g, { seg: 9, ...o }); };
  const sunny = (p, r = 1) => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.sin(a) * r * 1.08, Math.cos(a) * r * 1.08, 0, r * .24, r * .55, '#ff9d1f', { seg: 6, rz: -a, flat: 1 }); } p.ball(0, 0, 0, r, '#ffd23f', { seg: 16, flat: 1 }); for (const s of [-1, 1]) { p.ball(s * r * .34, r * .15, r * .9, r * .11, INK, { seg: 7 }); p.ball(s * r * .58, -r * .14, r * .78, r * .14, '#ff9f6b', { seg: 7, sz: .5, flat: 1 }); } p.raw(new p.T.TorusGeometry(r * .27, r * .06, 5, 9, PI), 0, -r * .1, r * .95, 1, 1, 1, INK, { rz: PI, flat: 1 }); };
  const cloud = (p, x, y, z, s, c) => { for (const [a, b, r] of [[0, 0, .75], [-.75, -.1, .55], [.78, -.1, .58], [-.3, .42, .52], [.4, .46, .55]]) p.ball(x + a * s, y + b * s, z, r * s, c, { seg: 9, flat: 1, sz: .85 }); };
  const drop = (p, x, y, z, s, c = '#3f9bff') => { p.ball(x, y, z, .3 * s, c, { seg: 9, flat: 1 }); p.cone(x, y + .13 * s, z, .265 * s, .52 * s, c, { seg: 9, flat: 1 }); };
  const flake = (p, x, y, z, s) => { for (let i = 0; i < 3; i++) p.box(x, y - .5 * s, z, .13 * s, s, .13 * s, '#ffffff', { flat: 1 }), p.raw(new p.T.BoxGeometry(.13 * s, s, .13 * s), x, y, z, 1, 1, 1, i ? '#ffffff' : '#d5ecff', { rz: i * PI / 3, flat: 1 }); };
  const thermo = (p, x, hot) => { const c = hot ? '#f0403c' : '#3f8fff'; p.cyl(x, .75, 0, .3, 1.9, '#ffffff', { seg: 10 }); p.ball(x, 2.65, 0, .3, '#ffffff', { seg: 9 }); p.ball(x, .65, 0, .5, c, { seg: 11, flat: 1 }); p.cyl(x, .8, .2, .16, hot ? 1.75 : .6, c, { seg: 8, flat: 1 }); for (let i = 0; i < 4; i++) p.box(x + .24, 1.25 + i * .38, .24, .22, .07, .05, INK); };
  // mẫu thời tiết đặt trên bệ
  const SKY3 = {
    sunny: p => p.at(0, 1.95, 0, 0, q => sunny(q, .95)), cloudy: p => { cloud(p, -.5, 2.3, -.3, 1.05, '#ffffff'); cloud(p, .5, 1.35, .35, 1, '#dfe8f2'); },
    rainy: p => { cloud(p, 0, 2.3, 0, 1.25, '#8fa3bf'); for (const [x, y] of [[-.85, 1.05], [-.28, .75], [.3, 1.05], [.88, .75]]) drop(p, x, y, .2, .85); }, stormy: p => { cloud(p, 0, 2.4, 0, 1.3, '#565b80'); const s = new p.T.Shape([[.25, 1.2], [-.6, 0], [-.05, 0], [-.4, -1.1], [.65, .3], [.1, .3], [.6, 1.2]].map(a => new p.T.Vector2(...a))); p.raw(new p.T.ExtrudeGeometry(s, { depth: .25, bevelEnabled: false }), 0, 1.3, .5, 1, 1, 1, '#ffe23f', { flat: 1 }); },
    windy: p => { for (const [y, l, x] of [[2.6, 1.5, 0], [1.85, 1.9, .2], [1.1, 1.3, -.2]]) { p.cyl(x + l * .5, y, 0, .11, l * 1.4, '#ffffff', { seg: 7, rz: PI / 2, flat: 1 }); p.raw(new p.T.TorusGeometry(.34, .11, 6, 12, PI * 1.45), x + l * .5, y + .34, 0, 1, 1, 1, '#ffffff', { rz: -PI / 2, flat: 1 }); } for (const [x, y, c] of [[-.9, 2.2, '#57b84a'], [.7, 1.45, '#ff9f43'], [-.3, .7, '#57b84a']]) p.ball(x, y, .35, .27, c, { seg: 7, sy: .4, rz: .6, flat: 1 }); },
    snowy: p => { cloud(p, 0, 2.45, 0, 1.2, '#e9f3ff'); for (const [x, y] of [[-.8, 1.1], [0, .8], [.8, 1.15]]) flake(p, x, y, .3, .75); }, hot: p => { thermo(p, .75, true); p.at(-.6, 2, 0, 0, q => sunny(q, .62)); }, cold: p => { thermo(p, .75, false); p.soft(-.65, .35, 0, 1.15, 1.15, 1, '#bfe9ff', { b: .15 }); flake(p, -.65, 2.35, 0, 1); },
  };
  // ---------- đồ mang theo: kho và luật chọn của trò cũ
  const THING = {
    umbrella: { n: 'an umbrella', main: ['rainy'], also: ['stormy', 'sunny', 'hot', 'snowy'], use: 'Cái ô để che mưa.', b: p => { p.cyl(0, .1, 0, .07, 1.6, '#8a5a34', { seg: 6 }); p.raw(new p.T.SphereGeometry(1.05, 12, 5, 0, 2 * PI, 0, PI / 2), 0, 1.25, 0, 1, .75, 1, '#ff5d6c', { top: '#ff9aa4' }); p.ball(0, 2.08, 0, .1, '#ffd23f', { seg: 6 }); } },
    raincoat: { n: 'a raincoat', main: ['rainy'], also: ['stormy', 'windy', 'cold', 'snowy', 'cloudy'], use: 'Áo mưa để mặc khi trời mưa.', b: p => { p.cyl(0, .1, 0, .75, 1.3, '#ffd23f', { r2: .42, seg: 12 }); p.ball(0, 1.6, 0, .48, '#ffd23f', { seg: 11 }); p.ball(0, 1.56, .2, .36, '#a87a12', { seg: 9 }); for (const s of [-1, 1]) p.cyl(s * .45, 1.25, 0, .17, .8, '#ffc21c', { seg: 8, rz: s * -2.3 }); for (const y of [.5, .85]) p.ball(0, y, .62 - y * .12, .07, INK, { seg: 6 }); } },
    wellies: { n: 'wellies', main: ['rainy'], also: ['stormy', 'snowy', 'cloudy'], use: 'Đôi ủng để lội nước mưa.', b: p => { for (const s of [-1, 1]) { p.cyl(s * .45, .2, -.15, .34, 1.15, '#f0525c', { seg: 11 }); p.cyl(s * .45, 1.2, -.15, .38, .18, '#ffffff', { seg: 11 }); p.soft(s * .45, .1, .16, .7, .5, 1.15, '#f0525c', { b: .2 }); p.box(s * .45, 0, .16, .78, .12, 1.2, INK); } } },
    coat: { n: 'a coat', main: ['cold', 'snowy'], also: ['windy', 'rainy', 'stormy', 'cloudy'], use: 'Áo ấm để mặc khi trời lạnh.', b: p => { p.soft(0, .15, 0, 1.25, 1.45, .75, '#5b7fe0', { b: .2 }); for (const s of [-1, 1]) { p.cyl(s * .55, 1.45, 0, .22, 1.05, '#5b7fe0', { seg: 9, rz: s * -2.55 }); p.ball(s * 1.12, .58, 0, .22, '#ffffff', { seg: 8 }); } p.ring(0, 1.58, 0, .36, .16, '#ffffff', { rx: PI / 2, seg: 12 }); p.box(0, .15, 0, 1.32, .2, .82, '#ffffff'); for (const y of [.55, .85, 1.15]) p.ball(0, y, .4, .08, '#ffd23f', { seg: 6 }); } },
    scarf: { n: 'a scarf', main: ['cold', 'snowy'], also: ['windy', 'stormy', 'cloudy'], use: 'Khăn quàng giữ ấm cổ khi trời lạnh.', b: p => { p.ring(0, 1.35, 0, .55, .25, '#ff6b8a', { rx: PI / 2 - .3, seg: 14 }); for (let i = 0; i < 4; i++) p.box(.38, .95 - i * .27, .62, .5, .27, .18, i % 2 ? '#ffffff' : '#ff6b8a'); } },
    gloves: { n: 'gloves', main: ['cold', 'snowy'], also: [], use: 'Găng tay giữ ấm khi trời lạnh.', b: p => { for (const s of [-1, 1]) { p.soft(s * .5, .55, 0, .72, .9, .4, '#7ed957', { b: .18 }); p.ball(s * .12, .95, 0, .19, '#7ed957', { seg: 8, sy: 1.4 }); p.box(s * .5, .3, 0, .66, .3, .44, '#ffffff'); } } },
    sunglasses: { n: 'sunglasses', main: ['sunny'], also: ['hot', 'snowy'], use: 'Kính râm để đeo khi trời nắng.', b: p => { for (const s of [-1, 1]) { p.cyl(s * .5, 1, 0, .44, .14, '#ff7a3d', { rx: PI / 2, seg: 14 }); p.cyl(s * .5, 1, .04, .34, .14, INK, { rx: PI / 2, seg: 14 }); p.box(s * .92, 1.05, -.35, .1, .12, .8, '#ff7a3d'); p.ball(s * .5 - .1, 1.12, .19, .07, '#ffffff', { seg: 6, flat: 1 }); } p.box(0, 1.02, .06, .3, .12, .12, '#ff7a3d'); } },
    sunhat: { n: 'a sun hat', main: ['sunny'], also: ['hot'], use: 'Mũ rộng vành để che nắng.', b: p => { p.cyl(0, .55, 0, 1.15, .12, '#ffe08a', { seg: 18 }); p.ball(0, .65, 0, .6, '#ffe08a', { seg: 13 }); p.ring(0, .75, 0, .6, .1, '#ff7a9c', { rx: PI / 2, seg: 16 }); } },
    kite: { n: 'a kite', main: ['windy'], also: ['sunny', 'cloudy'], use: 'Con diều cần có gió để bay.', b: p => { const s = new p.T.Shape([[0, 1], [.75, .15], [0, -1], [-.75, .15]].map(a => new p.T.Vector2(...a))); p.raw(new p.T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), 0, 1.5, 0, 1, 1, 1, '#ff5d86', { top: '#ffb13d' }); p.box(0, .52, .12, .07, 1.95, .05, '#ffffff'); p.box(0, 1.62, .12, 1.45, .07, .05, '#ffffff'); for (let i = 0; i < 3; i++) p.ball(Math.sin(i * 2) * .18, .4 - i * .16, 0, .12, ['#6cb8ff', '#ffd23f', '#7ed957'][i], { seg: 6 }); } },
    fan: { n: 'a fan', main: ['hot'], also: ['sunny'], use: 'Cái quạt làm mát khi trời nóng.', b: p => { p.cyl(0, 0, 0, .55, .16, '#6cb8ff', { seg: 12 }); p.cyl(0, .1, 0, .1, .8, '#6cb8ff', { seg: 7 }); p.ring(0, 1.45, 0, .75, .07, '#ffffff', { seg: 18 }); for (let i = 0; i < 3; i++) p.ball(Math.sin(i * 2.09) * .36, 1.45 + Math.cos(i * 2.09) * .36, .05, .36, '#3f8fff', { seg: 8, sy: .55, sz: .2, rz: PI / 2 - i * 2.09 }); p.ball(0, 1.45, .12, .15, '#ffd23f', { seg: 8 }); } },
    icecream: { n: 'an ice cream', main: ['hot'], also: ['sunny'], use: 'Kem lạnh ăn khi trời nóng.', b: p => { p.cyl(0, .1, 0, .06, 1, '#e2a457', { r2: .42, seg: 10 }); p.ball(0, 1.25, 0, .46, '#ffb3c9', { seg: 11 }); p.ball(0, 1.72, 0, .36, '#fff3d6', { seg: 10 }); p.ball(0, 2.08, 0, .13, '#f2384f', { seg: 7 }); } },
  };
  const TK = Object.keys(THING), fits = w => TK.filter(k => THING[k].main.includes(w)), unfit = w => TK.filter(k => !THING[k].main.includes(w) && !THING[k].also.includes(w)), PAIRS = [['cold', 'hot'], ['rainy', 'hot'], ['windy', 'rainy'], ['windy', 'hot']];
  // đồ đào được
  const LOAD = {
    da: [p => { ball(p, -.45, .35, .1, .45, '#a3a3b0', { sy: .75 }); ball(p, .5, .35, .1, .48, '#c4bccb', { sy: .72 }); ball(p, 0, .85, 0, .42, '#8f93a8', { sy: .75 }); }, p => { ball(p, 0, .3, 0, .8, '#8f93a8', { sy: .42 }); ball(p, 0, .85, 0, .58, '#c4bccb', { sy: .45 }); ball(p, 0, 1.28, 0, .36, '#a3a3b0', { sy: .5 }); }, p => { p.raw(new p.T.IcosahedronGeometry(.85, 0), 0, .65, 0, 1.1, .85, .9, '#9a9cad', { top: '#d3d3de' }); }],
    dat: [p => { p.cone(0, 0, 0, 1, 1.1, '#8a5630', { seg: 10 }); for (const [x, y, z] of [[-.4, .4, .45], [.3, .3, .65], [.1, .75, .3]]) ball(p, x, y, z, .11, '#5f3719'); p.cyl(.55, .4, 0, .07, 1.5, '#d9a066', { seg: 6, rz: -.4 }); }, p => { ball(p, 0, .3, 0, .95, '#8a5630', { sy: .55 }); for (const s of [-.45, .05, .55]) { p.cyl(s, .7, 0, .05, .45, '#4aa84e', { seg: 5 }); for (const d of [-1, 1]) ball(p, s + d * .15, 1.18, 0, .17, '#6fd04e', { sy: .5 }); } }, p => { ball(p, 0, .4, 0, .9, '#8a5630', { sy: .75 }); for (let i = 0; i < 6; i++) ball(p, -.5 + i * .2, .85 + Math.sin(i * 1.3) * .2, .55, .16, '#ff9fb0'); ball(p, .58, 1.13, .68, .05, INK); }],
    nuoc: [p => drop(p, 0, .7, 0, 2.3), p => { p.cyl(0, 0, 0, .55, 1, '#ff8a3d', { r2: .75, seg: 13 }); p.cyl(0, .92, 0, .68, .14, '#3f9bff', { seg: 13, flat: 1 }); drop(p, -.35, 1.35, 0, .7); drop(p, .35, 1.5, 0, .7); p.raw(new p.T.TorusGeometry(.75, .05, 5, 12, PI), 0, 1, 0, 1, 1, 1, '#ffffff'); }],
  };
  // chỗ nhận đồ: tường đá, luống hoa, ao cá
  const PLACE = {
    da: p => { for (let i = 0; i < 7; i++) { const a = PI + i * PI / 6; ball(p, Math.cos(a) * 1.5, .45, Math.sin(a) * 1.1, .42, i % 2 ? '#a3a3b0' : '#c4bccb', { sy: .8 }); if (i % 2) ball(p, Math.cos(a) * 1.5, 1, Math.sin(a) * 1.1, .36, '#8f93a8', { sy: .8 }); } },
    dat: p => { for (const s of [-1, 1]) { p.box(0, .25, s * .9, 3, .55, .16, '#c98a4b'); p.box(s * 1.42, .25, 0, .16, .55, 1.9, '#c98a4b'); } p.box(0, .25, 0, 2.7, .18, 1.7, '#6b3f20'); for (const x of [-.8, 0, .8]) { p.cyl(x, .4, -.3, .05, 1, '#4aa84e', { seg: 5 }); ball(p, x, 1.5, -.3, .28, '#ff8fb8'); ball(p, x, 1.5, -.1, .13, '#ffd23f'); } },
    nuoc: p => { p.cyl(0, .22, 0, 1.7, .22, '#f3e2b8', { seg: 20 }); p.cyl(0, .4, 0, 1.45, .1, '#3f9bff', { seg: 20, flat: 1 }); p.at(0, 1.05, 0, 0, q => { ball(q, 0, 0, 0, .48, '#ff9f43', { sy: .75, sz: .55 }); q.cone(.75, 0, 0, .34, .42, '#ff7a3d', { seg: 6, rz: PI / 2 }); ball(q, -.27, .1, .24, .08, INK); }); },
  };
  const ICO = { da: ['Đá', p => LOAD.da[2](p)], dat: ['Đất', p => LOAD.dat[0](p)], nuoc: ['Nước', p => LOAD.nuoc[0](p)] };
  // ba lớp mặt đất, tâm đáy ở gốc, rộng w
  const LAYER = [
    (p, w) => { p.box(0, 0, 0, w, .62, 1.5, '#6cc95a', { top: '#8fe06f' }); for (let i = 0; i < 5; i++) { const x = (i - 2) * w * .2; p.cyl(x, .6, .3, .05, .4, '#3f9a4a', { seg: 5 }); ball(p, x, 1.08, .3, .19, ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff', '#ff9f43'][i]); } },
    (p, w) => { p.box(0, 0, 0, w, 1.2, 1.5, '#8a5630'); for (let i = 0; i < 6; i++) ball(p, (i - 2.5) * w * .15, .3 + (i % 3) * .28, .76, .1, '#5f3719'); for (let i = 0; i < 6; i++) ball(p, -w * .22 + i * .19, .68 + Math.sin(i * 1.2) * .16, .8, .14, '#ff9fb0'); },
    (p, w) => { p.box(0, 0, 0, w, 1.2, 1.5, '#5d6178'); for (let i = 0; i < 8; i++) ball(p, ((i % 4) - 1.5) * w * .235, i < 4 ? .32 : .88, .62, .34, i % 3 ? '#a3a7bd' : '#c9cbda', { sy: .78 }); },
  ];
  const shear = (T3, k, sy, y) => new T3.Matrix4().set(1, k, 0, 0, 0, .002, 0, y, 0, sy, 1, 0, 0, 0, 0, 1);
  // cây thu nhỏ có bóng, đặt trên đảo cỏ. k > 0: bóng đổ sang phải
  const isle = k => p => p.at(0, .1, -1.7, 0, q => { q.soft(0, -.08, .1, 6.2, .26, 2.6, '#a6e082', { b: .1 }); q.M = q.M.clone().multiply(new q.T.Matrix4().makeTranslation(-Math.sign(k) * 1.9, 0, 0)); const old = q.M; q.at(0, .17, 0, 0, r => arbor(r), .5); q.M = old.clone().multiply(new q.T.Matrix4().makeTranslation(0, .2, 0)).multiply(shear(q.T, k, .4, 0)); q.at(0, 0, 0, 0, r => arbor(r, '#3c5a4a'), .5); q.M = old; });
  const SPOTS = [[-8, 6.4], [-3, 4.9], [3, 4.9], [8, 6.4], [-5.8, 10.6], [5.8, 10.6]];

  async function steps(m, lv) {
    const TH = window.THREE, B = C.blocks.space, bx = B.x, bz = B.z, H = C.player, giver = m.npc('nspace'), L1 = lv === 1, Z0 = bz + 1, R = 9.2, BO = '🐞';
    const free = () => { m.shot(null); while (H.frozen) C.freeze(false); }, hold = () => { if (!H.frozen) C.freeze(true); }, tell = l => m.say(l, BO);
    let over = false; m.clean(() => { over = true; C.pal.spot = null; C.sky(C.DAY); if (giver) { giver.to = null; giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } }); const loop = f => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };

    // ---------- bóng nắng thật: chính hình của vật, ngả xuống đất theo góc Mặt Trời
    const shade = (obj, x, z, color = '#6d6494', y = .2) => {
      const S = new TH.Group(), mat = new TH.MeshBasicMaterial({ color, side: TH.DoubleSide }); S.matrixAutoUpdate = false; S.add(obj); obj.rotation.y = PI / 2; obj.traverse(o => { o.frustumCulled = false; if (o.isMesh) o.material = mat; }); C.scene.add(S);
      const r = { S, obj, x, z, k: 0, set(k, sy = .2) { r.k = k; S.matrix.copy(new TH.Matrix4().makeTranslation(r.x, 0, r.z).multiply(shear(TH, k, sy, y))); S.matrixWorldNeedsUpdate = true; }, remove() { C.scene.remove(S); obj.traverse(o => o.geometry && o.geometry.dispose()); mat.dispose(); } }; r.set(0); m.clean(r.remove); return r;
    };
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    // cầu vòng và Mặt Trời trượt trên đó. góc tính từ đỉnh đầu, âm là bên trái
    const arch = m.prop(p => { p.ring(0, 0, 0, R, .13, '#fffaf0', { seg: 44 }); for (const s of [-1, 1]) p.cyl(s * R, 0, 0, .6, .3, '#ff8a3d', { seg: 14 }); }, bx, 0, Z0 - .5, { shadow: false }), sun = m.prop(p => sunny(p, 1.15), bx, 5, Z0 - .5, { shadow: false });
    let ang = 0, watch = [], lim = [0, 50, 79]; const rad = s => Math.sign(s) * lim[Math.abs(s)] * PI / 180;
    const setA = a => { ang = a; sun.g.position.set(bx + Math.sin(a) * R, .14 + Math.cos(a) * R, Z0 - .5); watch.forEach(f => f(a)); }, sunTo = async (s, ms = 700) => { const a = ang, b = rad(s); await m.tween(ms, u => setA(a + (b - a) * u)); };
    // năm (mức 1: ba) ô trên đất, mỗi ô kéo Mặt Trời tới một chỗ trên cầu
    let S = 0; const arcs = s => { const a = rad(s) * .95, X = 50 + Math.sin(a) * 36, Y = 58 - Math.cos(a) * 42; return `<svg viewBox="0 0 100 70" style="width:96px;height:67px"><path d="M14 60A36 42 0 0 1 86 60" fill="none" stroke="#b9b2cc" stroke-width="6" stroke-dasharray="7 7"/><circle cx="${X}" cy="${Y}" r="13" fill="#ffd23f" stroke="${INK}" stroke-width="4"/></svg>`; };
    const sunMake = (q, start, five) => m.make({ skill: 'kh.traidat', shot: { x: 0, z: -4.4, y: 3.6, dist: 25, pitch: .42 }, okAt: [11, 4.4],
      build: api => { S = start; setA(rad(S)); (five ? [-2, -1, 0, 1, 2] : [-2, 0, 2]).forEach(s => api.pad(s * 4, .6 + Math.abs(s) * .3, arcs(s), () => { S = s; return sunTo(s); }, { color: '#ffe27a', y: 1.7 })); },
      reset: () => { S = start; quiet(sunTo(start, 400)); }, wrong: () => { S = start; setA(rad(S)); }, ...q });

    const front = () => m.walk(bx, bz + 11);                       // về trước sân, để vật không che bé

    // ---------- HỒI 1: quái vật bóng dài (Rạp Bóng Nắng)
    hold(); const k0 = lv === 3 ? one([-2, 2]) : -2; let show = null; const extra = []; const bug = m.prop(p => beetle(p), bx, 0, Z0, { s: .78 }), bush = m.prop(p => { ball(p, 0, .5, 0, .85, '#57b84a', { sy: .8 }); ball(p, .8, .38, .05, .62, '#6cc95a', { sy: .85 }); ball(p, -.8, .38, .05, .62, '#4aa84e', { sy: .85 }); for (const [x, y] of [[-.6, .7], [.2, .95], [.85, .6]]) ball(p, x, y, .6, .12, '#ff8fb8'); }, bx, 0, Z0 + 1, { shadow: false });
    const mon = shade(mesh(p => beetle(p, 0, '#fff')), bx, Z0); mon.obj.scale.setScalar(.78); const monA = a => mon.set(-Math.tan(a)); watch = [monA]; setA(rad(k0));
    // chú Tí Sao trốn trong thùng, chỉ thò hai tai
    const box = giver && m.prop(p => { for (const s of [-1, 1]) { p.box(0, 0, s * .8, 2, 1.9, .12, '#d9a45e'); p.box(s * .95, 0, 0, .12, 1.9, 1.7, '#c98f4a'); } p.box(0, .75, .88, 1.1, .5, .04, '#fffaf0'); }, giver.x, 0, giver.z), stop = box && loop(t => { box.g.rotation.z = Math.sin(t * 26) * .025; });
    let chalk = null; if (lv === 3) { chalk = shade(mesh(p => beetle(p, 0, '#fff')), bx, Z0, '#fff3b0', .18); chalk.obj.scale.setScalar(.78); chalk.set(-Math.tan(rad(k0))); }
    m.shot({ x: bx + (k0 < 0 ? 4.6 : -4.6), z: Z0 + 1, y: .8, yaw: 0, dist: 14, pitch: .55 }); C.pal.spot = { x: bx + 3, z: bz + 13 }; const wob = loop(t => { mon.obj.rotation.x = Math.sin(t * 3) * .06; }); await m.nap(1500); await m.say(lv === 3 ? T.phan : T.nhin); wob(); mon.obj.rotation.x = 0; free();
    if (lv < 3) await sunMake({ key: 'ngan', label: 'Kéo Mặt Trời để bóng ngắn nhất', check: () => S === 0 || Math.abs(S), solve: async fast => { S = 0; if (fast) setA(0); else await sunTo(0, 1500); }, ask: [T.ngan, T.oo], explain: r => [r === 2 ? P.low : P.mid, P.high], brief: P.high, after: L1 ? [P.high, P.eyes] : [P.high, PART[1]] }, -2, !L1);
    else await sunMake({ key: 'timnang-' + (k0 < 0 ? 'trai' : 'phai'), label: 'Nhìn bóng, đặt Mặt Trời', check: () => S === k0 || (S * k0 < 0 ? 'ghostSame' : 'ghostHigh'), solve: async fast => { S = k0; if (fast) setA(rad(k0)); else await sunTo(k0, 1500); }, wrong: () => { S = one([-k0, 0, k0 / 2]); setA(rad(S)); }, ask: [P.ghost, T.oo], explain: r => P[r], brief: [P.opp, P.low], after: [P.ghostOk, P.eyes] }, 0, true);
    if (chalk) chalk.S.visible = false;
    hold(); C.pal.spot = { x: bx - 6.2, z: Z0 + 2.4 }; m.shot({ x: bx, z: Z0 + 1, y: 1, yaw: 0, dist: 9, pitch: .3 }); await m.walk(bx - 3.6, Z0 + 3.4); H.yaw = 2.2; const sh = quiet(m.say(T.rung)); await m.tween(1100, u => { bush.g.rotation.z = Math.sin(u * 36) * .16; }); await sh;
    G.sfx('star'); quiet(bush.move(bx + 4.5, -1.6, Z0 + .5, 700, 2.5)); mon.S.visible = false; await bug.move(bx, 0, Z0 + 1.6, 700, 2); m.play('cheer', 900).catch(() => {}); await tell(T.chao);
    if (box) { m.shot({ x: giver.x + 1.5, z: giver.z, y: 1.6, yaw: 0, dist: 9, pitch: .3 }); stop(); quiet(m.tween(1100, u => { box.g.position.y = .14 + u * 7; box.g.rotation.z = u * 2.5; box.g.scale.setScalar(1.001 - u); }).then(() => box.remove())); await m.nap(1400); await m.say(T.trong); }
    mon.remove(); watch = []; bush.remove(); free();

    if (lv === 2) {                                                  // bóng cây che mèo
      const k = one([-2, 2]), cx = bx - Math.sign(k) * 6; lim = [0, 35, 62]; quiet(bug.move(bx + Math.sign(k) * 7.6, 0, Z0 + 2.2, 700, 1.5)); m.prop(p => { }, bx, 0, Z0);
      const tree = m.prop(p => arbor(p), bx, 0, Z0, { sr: .6 }), ts = shade(mesh(p => arbor(p, '#fff')), bx, Z0), holder = m.prop(() => { }, cx, 0, Z0 + .8), v = C.villager({ kind: 'cat', top: '#ff9f6b', bottom: '#6b4a8a' }); holder.g.add(v.g); let cool = false; const un = loop(t => v.pose(cool ? 'cheer' : 'idle', t));
      const lb = m.label('<div class="CT-c item">💦</div>', { x: cx, y: 3.4, z: Z0 + .8 }, { far: 300, ref: 20, max: 1 }); watch = [a => { ts.set(-Math.tan(a)); const c = Math.abs(a - rad(k)) < .12; if (c !== cool) { cool = c; lb.el.firstChild.textContent = c ? '💙' : '💦'; } }];
      await sunMake({ key: 'chemeo-' + (k < 0 ? 'phai' : 'trai'), label: 'Kéo Mặt Trời để bóng che mèo', check: () => S === k || (S * k < 0 ? 'same' : 'shortOf'), solve: async fast => { S = k; if (fast) setA(rad(k)); else await sunTo(k, 1500); }, wrong: () => { S = one([-k, 0, k / 2]); setA(rad(S)); }, ask: P.cat, explain: r => (r === 'same' ? [P.same, P.opp] : [P.shortOf, P.low]), brief: [P.opp, P.low], after: [P.cool, P.eyes] }, 0, true);
      un(); [tree, ts, holder, lb].forEach(x => x.remove()); watch = [];
    } else if (lv === 3) {                                           // bóng sáng, trưa, chiều: Mặt Trời chạy theo từng buổi
      quiet(bug.move(bx + 7.5, 0, Z0 + .4, 700, 1.5)); lim = [0, 40, 66]; quiet(sunTo(0)); const sl = i => sunTo((i - 1) * 2, 900);
      await m.order({ key: 'bongngay', label: 'Bóng sáng, trưa, chiều', gap: 7, shot: { y: 3.4, dist: 23, pitch: .42 }, items: [1.5, 0, -1.5].map((q, pos) => ({ pos, build: isle(q) })), ask: P.order, explain: (o, p) => [P['c' + o.pos], P['s' + p]], brief: (o, p) => P['o' + p], placed: async (o, p) => { await Promise.all([sl(p), m.say(PART[p])]); } });
    }
    quiet(sun.move(bx, 26, Z0, 900)); quiet(arch.move(bx, -11, Z0, 900));

    // ---------- HỒI 2: xây nhà cho Bọ Sừng (Đài Quan Sát Cụ Rùa)
    hold(); C.pal.spot = { x: bx - 6.2, z: Z0 + 2.4 }; const XS = { da: -10.4, dat: 10.4, nuoc: L1 ? 7.2 : 3.5 }, made = {}, hole = m.prop(p => { p.cyl(0, 0, 0, 1.9, .5, '#8a5630', { r2: 1.3, seg: 16 }); p.cyl(0, .42, 0, 1.15, .12, '#4a2c17', { seg: 16, flat: 1 }); for (const [i, c] of [[0, '#a3a3b0'], [1, '#c4bccb'], [2, '#5f3719'], [3, '#8f93a8']]) ball(p, Math.cos(i * 1.7) * 1.7, .3, Math.sin(i * 1.7) * 1.3, .34, c); }, bx, 0, Z0 - .4);
    m.shot({ x: bx, z: Z0 + .5, y: 1.2, yaw: 0, dist: 10, pitch: .4 }); await bug.move(bx, .45, Z0 - .4, 800, 2.4); const dig = loop(t => { bug.g.rotation.z = Math.sin(t * 14) * .14; }), clods = [0, 1, 2, 3, 4].map(i => { const c = m.prop(p => ball(p, 0, .2, 0, .24, i % 2 ? '#8a5630' : '#a3a3b0'), bx, .4, Z0 - .4, { shadow: false }); quiet(c.move(bx + (i - 2) * 1.7, 0, Z0 + 1.4 + (i % 2) * .6, 600 + i * 180, 2.6)); return c; }); await tell(T.dao); dig(); bug.g.rotation.z = 0; clods.forEach(c => c.remove()); await front(); free();
    {
      const bins = L1 ? some(['da', 'dat', 'nuoc'], 2) : ['da', 'dat', 'nuoc'], told = {};
      await m.sort({ key: 'da-dat-nuoc', label: 'Phân loại đá, đất, nước', gap: L1 ? 7.4 : 7, bins: bins.map(id => ({ id, html: `<span style="font-size:44px">${ICO[id][0]}</span>`, y: 3.6, build: p => p.at(0, 0, -1.7, 0, PLACE[id]) })), items: bins.flatMap(id => some(LOAD[id], !L1 && id === 'dat' ? 1 : 2).map(build => ({ bin: id, build }))), ask: again => m.say(again ? P.sort : [P.sort, T.mang]), explain: (it, b) => [T['b_' + b.id], P[it.bin]], brief: it => P[it.bin],
        placed: async it => { const id = it.bin, x = bx + XS[id], fly = m.prop(p => it.build(p), H.x, 2.6, H.z, { shadow: false }); const talk = told[id] ? null : quiet(m.say(P[id])); told[id] = 1; await fly.move(x, .3, Z0 - .6, 600, 2); fly.remove(); G.sfx('pop'); if (!made[id]) { made[id] = m.prop(PLACE[id], x, -.2, Z0 - .6); } const g = made[id].g, big = made[id].n = (made[id].n || .7) + .15; await m.tween(300, u => g.scale.setScalar(big * (.8 + .2 * u))); if (talk) await talk; } });
    }
    hole.remove(); if (made.nuoc) quiet(made.nuoc.move(bx + 6.4, -.2, Z0 - .6, 500, .4));      // dời ao ra cạnh, nhường chỗ cho nhà, bản đồ và ti vi
    if (lv < 3) {                                                    // các lớp dưới mặt đất
      const W0 = 5.4, Y = [2.5, 1.27, .04], fz = Z0 - .7; quiet(bug.move(bx - 5, 0, Z0 + .3, 600, 1.6)); show = m.prop(p => { for (const s of [-1, 1]) { p.box(s * (W0 / 2 + .18), 0, 0, .3, 3.3, 1.6, '#fffaf0'); ball(p, s * (W0 / 2 + .18), 3.45, 0, .27, '#ff8a3d'); } for (const y of [0, 1.2, 2.44]) p.box(0, y, -.1, W0, .08, 1.3, '#fffaf0'); p.box(0, 0, -.76, W0, 3.2, .06, '#e6def8', { flat: 1 }); }, bx, 0, fz);
      hold(); await front(); free();
      await m.order({ key: 'dao-dat', label: 'Từ trên xuống: cỏ, đất, đá', gap: 7, shot: { y: 2.4, dist: 20, pitch: .42 }, items: LAYER.map((f, pos) => ({ pos, build: p => p.at(0, .1, -1.7, 0, q => f(q, 3.4)) })), ask: P.dig, explain: (o, p) => [P['l' + o.pos], P['l' + p]], brief: (o, p) => P['l' + p], lift: false,
        placed: async (o, p) => { const l = m.prop(q => LAYER[p](q, W0), H.x, 2.6, H.z, { s: .6, shadow: false }); extra.push(l); quiet(m.tween(700, u => l.g.scale.setScalar(.6 + .4 * u))); await Promise.all([l.move(bx, Y[p], fz, 700, 1.6), m.say(P['l' + p])]); G.sfx('pop'); } });
      // Bọ Sừng chui xuống: qua cỏ, qua đất, tới đá thì "cốc!"
      hold(); m.shot({ x: bx, z: fz + 1, y: 1.9, yaw: 0, dist: 10.5, pitch: .18 }); await m.walk(bx + 4.4, Z0 + 2.6); H.yaw = -2; await bug.move(bx, 3.1, fz + .3, 700, 1.6); const tun = m.prop(p => { p.cyl(0, 0, 0, .62, 1.9, '#4a2c17', { seg: 14, flat: 1 }); p.ball(0, .1, .1, .95, '#4a2c17', { seg: 14, sy: .62, sz: .8, flat: 1 }); }, bx, 1.35, fz + .28, { shadow: false }); extra.push(tun); tun.g.scale.y = .05; tun.g.position.y = 3.2;
      const spin = loop(t => { bug.g.rotation.y = t * 16; }); await Promise.all([bug.move(bx, 1.3, fz + 1.05, 1300), m.tween(1300, u => { tun.g.scale.y = .05 + .95 * u; tun.g.position.y = 3.2 - 1.7 * u; })]); spin(); bug.g.rotation.y = 0; G.sfx('wrong'); await bug.move(bx, 1.75, fz + 1.05, 180); await bug.move(bx, 1.3, fz + 1.05, 200);
      const st = m.prop(p => { for (let i = 0; i < 5; i++) p.ball(Math.cos(i * 1.257) * .75, 0, Math.sin(i * 1.257) * .4, .14, '#ffd23f', { seg: 6, flat: 1 }); }, bx, 3.35, fz + 1.05, { shadow: false }), sp2 = loop(t => { st.g.rotation.y = t * 4; }); await tell(T.nha); sp2(); st.remove(); free();
    } else {                                                         // bản đồ mười ô: ba ô đất, còn lại là nước
      const cell = i => [bx + (i % 5 - 2) * 1.5, i < 5 ? 2.15 : .6], fz = Z0 - .7, LAND = [2, 5, 6]; quiet(bug.move(bx - 5.3, 0, Z0 + .3, 600, 1.6)); hold();
      show = m.prop(p => { p.box(0, .25, -.1, 8.1, 3.6, .25, '#a5673a'); for (const s of [-1, 1]) p.cyl(s * 3.7, 0, -.1, .16, 4.3, '#7a4a2c', { seg: 7 }); for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * 1.5, y = i < 5 ? 2.15 : .6, l = LAND.includes(i); p.box(x, y - .05, .06, 1.38, 1.4, .08, l ? '#7ed06a' : '#fffaf0', { flat: 1 }); if (l) { p.cyl(x, y + .2, .2, .08, .45, '#8a5a34', { seg: 6 }); p.ball(x, y + .85, .2, .34, '#3f9a4a', { seg: 8, sz: .6 }); } } }, bx, 0, fz);
      m.shot({ x: bx, z: fz + 1, y: 2, yaw: 0, dist: 11, pitch: .2 }); await tell(T.phai); free();
      await m.count({ key: 'to-nuoc-nghi', label: 'Mười ô, ba ô đất: mấy ô nước', n: 7, spread: 9, item: { icon: '💧', build: p => drop(p, 0, .75, 0, 2) }, ask: [P.p3, P.pr, T.giot], explain: g => [g < 7 ? P.less : P.more, P.sum], brief: P.sum,
        after: async () => { hold(); m.shot({ x: bx, z: fz + 1, y: 2, yaw: 0, dist: 12, pitch: .2 }); let n = 0; for (let i = 0; i < 10; i++) if (!LAND.includes(i)) { const [x, y] = cell(i), t = m.prop(p => { p.box(0, -.05, 0, 1.38, 1.4, .1, '#3f9bff', { flat: 1 }); for (const w of [.35, .8]) for (let j = 0; j < 4; j++) p.ball((j - 1.5) * .3, w + (j % 2) * .09, .08, .1, '#d5efff', { seg: 6, flat: 1, sx: 1 }); if (n === 3) { ball(p, 0, .62, .15, .3, '#ff9f43', { sy: .7, sz: .5 }); p.cone(.45, .62, .15, .2, .25, '#ff7a3d', { seg: 6, rz: PI / 2 }); } }, x, 6 - .14, fz + .12, { shadow: false }); n++; extra.push(t); await t.move(x, y - .14, fz + .12, 190); G.sfx('pop'); } await m.say([T.vi, P.big]); } });
    }

    // ---------- HỒI 3: người dẫn bản tin (Dự Báo Thời Tiết). Nói trời thế nào thì trời thành như thế
    let air = null; const SK = { rainy: ['#93a6bf', 1.2, 1.7], stormy: ['#6b7396', .9, 1.4], snowy: ['#b7cce6', 1.5, 2], cold: ['#b3d3f5', 1.5, 2], cloudy: ['#b4c2d1', 1.3, 1.9], windy: ['#a7dcea', 1.8, 2.1], sunny: ['#8fdcff', 2.2, 2.2], hot: ['#ffd9a0', 2.3, 2.1] };
    const weather = w => {
      if (air) { air.off(); air.remove(); air = null; } if (!w || over) return void (over || C.sky(C.DAY)); const [bg, sunI, hemiI] = SK[w]; C.sky({ ...C.DAY, bg, fog: bg, sunI, hemiI });
      const many = (p, n, f, v, h = 12) => p.part(0, 0, 0, q => { for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) f(q, ((i * 7.31) % 30) - 15, ((i * 3.77) % h) + j * h, ((i * 5.13) % 17) - 12); }, (g, t) => { g.position.y = -((t * v) % h); });
      air = m.prop(p => {
        if (w === 'rainy' || w === 'stormy') many(p, 60, (q, x, y, z) => q.cyl(x, y, z, .06, .75, '#e6f5ff', { seg: 4, flat: 1, open: true }), 15);
        if (w === 'snowy' || w === 'cold') many(p, w === 'cold' ? 24 : 60, (q, x, y, z) => q.ball(x, y, z, .15, '#ffffff', { seg: 5, flat: 1 }), 2.6);
        if (w === 'windy') p.part(0, 0, 0, q => { for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) q.ball(((i * 7.31) % 30) + j * 30 - 45, 1 + (i * 1.7) % 6, ((i * 5.13) % 15) - 10, .15, ['#57b84a', '#ff9f43', '#ffd23f'][i % 3], { seg: 6, sy: .4, rz: i, flat: 1 }); }, (g, t) => { g.position.x = (t * 9) % 30; g.position.y = Math.sin(t * 2) * .5; });
        if (['cloudy', 'rainy', 'stormy', 'snowy'].includes(w)) for (const [x, z, s] of [[-8, -9, 2], [-1.5, -11, 2.3], [6, -9.5, 2.1]]) cloud(p, x, 9.4, z, s, w === 'stormy' ? '#5b6085' : w === 'rainy' ? '#8294b0' : '#ffffff');
        if (w === 'sunny' || w === 'hot') p.part(7.5, 8.6, -9, q => sunny(q, 1.9), (g, t) => { g.rotation.z = Math.sin(t) * .12; });
      }, H.x, 0, H.z, { shadow: false }); air.off = loop(() => { if (air) { air.g.position.x = H.x; air.g.position.z = H.z; } });
    };
    // chiếc ti vi khổng lồ rơi xuống giữa sân
    hold(); const tz = Z0 + 1.6, tv = m.prop(p => { p.box(0, .3, -2.3, 6.6, 4.5, .1, '#a9e2ff', { flat: 1 }); p.box(0, .1, -1.2, 6.6, .2, 2.2, '#fff3d6'); p.box(0, 4.6, -1.2, 6.8, .25, 2.4, '#e8604a'); for (const s of [-1, 1]) p.box(s * 3.2, .3, -1.2, .25, 4.5, 2.4, '#e8604a'); for (const [x, c] of [[-2.2, '#7ed06a'], [-.6, '#6cc95a'], [1.4, '#7ed06a']]) p.ball(x, .4, -2.1, 1.25, c, { seg: 10, sz: .12, sy: .8, flat: 1 }); p.soft(0, .1, 0, 7, .42, 1, '#ff7a5c', { b: .2 }); p.soft(0, 4.2, 0, 7, .7, 1, '#ff7a5c', { b: .2 }); p.soft(-3.1, .1, 0, .8, 4.8, 1, '#ff7a5c', { b: .2 }); p.soft(3.05, .1, 0, 1.5, 4.8, 1, '#ff7a5c', { b: .2 }); for (const [y, c] of [[3.5, '#ffd23f'], [2.6, '#7ed957'], [1.7, '#6cb8ff']]) p.cyl(3.15, y, .5, .3, .16, c, { rx: PI / 2, seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .2, 4.8, 0, .07, 1.7, '#8d9bb8', { seg: 6, rz: -s * .5 }); ball(p, s * 1.03, 6.3, 0, .2, '#ffd23f'); p.box(s * 2.4, 0, 0, .5, .35, .8, INK); } }, bx, 12, tz);
    m.shot({ x: bx - 1, z: tz, y: 2.4, yaw: 0, dist: 13.5, pitch: .26 }); await m.walk(bx + 5.4, tz + 3); H.yaw = -2.2; quiet(bug.move(bx - 5.6, 0, tz + 1, 800, 2)); extra.forEach(x => quiet(x.move(x.x, -6, x.z, 600).then(() => x.remove()))); quiet(show.move(bx, -6, show.z, 600).then(() => show.remove())); quiet(tv.move(bx, 0, tz, 700).then(() => G.sfx('pop'))); await tell(T.don); await m.say(lv === 3 ? P.loai : T.tivi); free();
    quiet(tv.move(bx, 0, Z0 - .2, 500, .6)); quiet(bug.move(bx - 10.4, 0, Z0 + 4, 700, 1.2)); const pair = lv === 3 ? one(PAIRS) : null, w = pair ? pair[0] : one(L1 ? ['sunny', 'rainy', 'cold'] : ['sunny', 'rainy', 'cold', 'snowy', 'hot']), other = apart(w, L1 ? 1 : 2);
    const pads = [w, ...other].map(x => ({ x, ok: x === w, build: p => p.at(0, .2, -1.2, 0, SKY3[x], 1.05) }));
    const onAir = async () => {                                       // bé đứng trong ti vi nói lại bản tin, trời đổi thật
      hold(); m.shot({ x: bx, z: Z0, y: 2.5, yaw: 0, dist: 9.5, pitch: .1 }); C.pal.spot = { x: bx + 6.2, z: Z0 + 2.6 }; await m.walk(bx + .4, Z0 + 1.9); await m.walk(bx + .4, Z0 - 1); H.yaw = 0; const mic = m.prop(p => { p.cyl(0, 0, 0, .3, .1, INK, { seg: 12 }); p.cyl(0, .1, 0, .05, 1.1, '#8d9bb8', { seg: 6 }); p.ball(0, 1.3, 0, .2, '#4b5578', { seg: 9 }); }, bx + 1.5, .5, Z0 - .9, { shadow: false }); weather(w); G.sfx('star'); m.prop(SKY3[w], bx - 1.75, 1.9, Z0 - 2.1, { s: .62, shadow: false }); await m.say([P.say, is(w)]); await m.nap(1500); mic.remove(); C.pal.spot = null; await m.walk(bx + .4, Z0 + 3.4);
    };
    if (lv < 3) await m.choose({ key: 'nghe-' + w, label: `Nghe: It is ${w}`, skill: 'en.thoitiet', options: pads, ask: [P.nghe, Q1, is(w)], explain: o => [P.pic, VI[o.x], is(w)], brief: () => [is(w), VI[w]] });
    else await m.choose({ key: 'loai-' + w, label: `Không ${other[0]}, không ${other[1]}: còn ${w}`, skill: 'en.thoitiet', options: pads, ask: [...other.map(isnt), P.con], explain: o => [P.pic, VI[o.x], P.khong, isnt(o.x)], brief: () => [...other.map(isnt), P.brieft] });

    await onAir();

    // soạn đồ: món đúng bay lên lưng Bọ Sừng, chồng cao ngất
    const good = pair ? [one(fits(pair[0])), one(fits(pair[1]))] : some(fits(w), 2), pool = pair ? unfit(pair[0]).filter(k => unfit(pair[1]).includes(k) && !good.includes(k)) : unfit(w), bad = some(pool, L1 || pair ? 2 : 3), sp = some(SPOTS, 6), stack = []; hold(); await bug.move(bx - 5.2, 0, Z0 + .8, 500, 1.2);
    await m.collect({ key: pair ? `vali-${pair[0]}-${pair[1]}` : 'mac-' + w, label: pair ? `Xếp vali: ${pair[0]} rồi ${pair[1]}` : `Chọn đồ khi trời ${w}`, skill: 'en.thoitiet', spots: sp.map(([x, z]) => ({ x: bx + x, z: bz + z })), items: [...good, ...bad].map((k, i) => ({ k, ok: i < 2, build: p => p.at(0, 0, 0, 0, THING[k].b, 1.15) })),
      ask: pair ? [at(0, pair[0]), at(1, pair[1]), P.vali] : [L1 ? VI[w] : is(w), good.every(k => !['umbrella', 'fan', 'icecream'].includes(k)) ? P.dress : T.nhat], explain: o => [THING[o.k].use, P.no], brief: pair ? () => [at(0, pair[0]), VI[pair[0]], at(1, pair[1]), VI[pair[1]]] : o => [P.no, VI[w]],
      found: async o => { const i = stack.length, s = m.prop(THING[o.k].b, H.x, 2.4, H.z, { s: .8, shadow: false }); stack.push(s); s.k = o.k; await Promise.all([s.move(bug.x, 2.1 + i * 1.5, bug.z, 700, 1.5), m.say(L1 ? THING[o.k].use : nm(o.k))]); G.sfx('pop'); } });

    // ---------- cõng Bọ Sừng qua khu cắm trại, mưa nắng đi theo
    stack.forEach(s => s.remove()); bug.remove(); m.carry({ build: p => { p.at(0, 0, 0, 0, q => beetle(q), .7); good.forEach((k, i) => p.at(0, 1.75 + i * 1.15, 0, 0, THING[k].b, .62)); } });
    while (H.frozen) C.freeze(false); const K = C.blocks.camp, cx = K.x, cz = K.z + 8; quiet(tell(T.du)); await m.go({ x: cx + 5, z: cz + 2 }, { icon: '🏕️' });

    // ---------- múa bóng dưới nắng chiều
    hold(); m.carry(null); weather(null); C.sky({ ...C.DAY, bg: '#ffc48f', fog: '#ffc48f', sun: '#ffd08a', sunI: 1.9, hemiI: 1.9 }); await m.walk(cx + 6.6, cz + 1.2); H.yaw = -1.6; C.pal.spot = { x: cx + 8.6, z: cz + 2.6 }; const SX = 4.2; m.shot({ x: cx - .5, z: cz + .3, y: 1.6, yaw: 0, dist: 18.5, pitch: .5 });
    m.prop(p => sunny(p, 1.5), cx - 11.6, 2.3, cz - 1.5, { shadow: false });
    const fam = [[-5.6, -4, .8, '#c4572f', 0], [-6.8, -1.9, 1, '#8a4fbf', 1], [-4.8, -.2, .65, '#2f9a8f', 0], [-3.4, 1.9, .65, '#e0862f', 1]].map(([x, z, s, c, bow]) => { const f = m.prop(p => beetle(p, c, null, bow), cx + x, 0, cz + z, { s, shadow: false }); f.sh = shade(mesh(p => beetle(p, 0, '#fff', bow)), cx + x, cz + z, '#7d6a5c'); f.sh.obj.scale.setScalar(s); f.sh.set(SX, .1); f.g.visible = f.sh.S.visible = false; return f; });
    for (const f of fam) { f.g.visible = f.sh.S.visible = true; G.sfx('pop'); await m.nap(180); }
    loop(t => fam.forEach((f, i) => { const j = Math.abs(Math.sin(t * 4 + i)) * .35, r = Math.sin(t * 4 + i) * .22; f.g.position.y = .14 + j; f.g.rotation.z = r; f.g.rotation.y = .5; f.sh.obj.position.y = j; f.sh.obj.rotation.x = r; })); G.sfx('win'); await tell(T.mua); await m.nap(900);
    if (giver) {                                                      // quái vật tai to: chính là bóng chú Tí Sao
      const tv2 = C.villager(giver.def.look), ear = shade(tv2.g, cx - 9.5, cz + 5, '#5f4f6b', .23); let run = 1; loop(t => { ear.x = giver.x; ear.z = giver.z; tv2.pose(run ? 'walk' : 'talk', t); ear.obj.rotation.y = PI / 2; ear.set(3.6, .1); });
      giver.to = null; giver.x = cx - 9.6; giver.z = cz + 5.2; giver.yaw = PI / 2; await m.npcTo('nspace', cx - 6.4, cz + 5.2, 3); run = 0; giver.yaw = 1.2; G.sfx('pop'); await m.say(T.tai); await tell(T.chinh); giver.anim = 'cheer';
    }
    const gift = m.prop(p => sunny(p, .55), cx - 5.4, 2.4, cz - 3.6, { shadow: false }); G.sfx('star'); await Promise.all([gift.move(H.x, 3.4, H.z, 1000, 2.5), tell(T.qua)]); gift.remove(); m.carry({ build: p => p.at(0, .75, 0, 0, q => sunny(q, .6)) }); m.play('cheer', 1500).catch(() => {}); H.yaw = -.2; if (giver) giver.anim = 'idle'; await m.say([P.starY, P.warm]);
  }

  const lines = () => [...new Set([...Object.values(T), ...Object.values(P), ...PART, Q1, ...W.flatMap(w => [VI[w], is(w), isnt(w)]), ...PAIRS.flatMap(([a, b]) => [at(0, a), at(1, b)]), ...TK.flatMap(k => [THING[k].use, nm(k)])])];

  C.mission({ id: 'g_bong', kid: 'bum', area: 'kh', skill: 'kh.traidat', title: 'Quái vật bóng dài', icon: '🌞', giver: 'nspace', levels: 3, total: [5, 6, 6], thay: ['q_bong', 'q_datda', 'q_dubao'], story, end, steps, lines });
})();


// Nhiệm vụ Bean: Bánh bọ rùa biết bay. Con là thợ trang trí bánh: gắn chấm sô cô la cho hai cánh giống nhau, bánh mở mắt, vỗ cánh chở con đi tiệc.
// Thay sáu trò cũ: be_double (chấm hai cánh), be_write (chạy theo chữ số khổng lồ), be_add (vịt lên xe), be_more và be_share (đĩa dâu), be_half (lăn bánh xe cắt bánh).
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', CHOCO = '#5a3322', pick = a => a[Math.floor(Math.random() * a.length)];
  const EW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], VN = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'], cap = s => s[0].toUpperCase() + s.slice(1);
  const COL = ['#19b3b3', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8', '#ff6fa8', '#1fb6a6', '#e0533d', '#5a6ff0', '#e8473f'];

  // ---------- câu của trò cũ, giữ nguyên từng chữ
  const makeMore = n => EN(n === 1 ? 'One dot. Make one more!' : `${cap(EW[n])} dots. Make ${EW[n]} more!`), DOTS = EN('How many dots now?'), that = n => EN(`That's ${EW[n]}.`);
  const doubled = n => [EN(n === 1 ? 'One and one make two!' : `${cap(EW[n])} and ${EW[n]} make ${EW[n * 2]}!`), `${cap(VN[n])} thêm ${VN[n]} là ${VN[n * 2]}.`];
  const COME = ['', 'One more comes!', 'Two more come!'], AWAY = { duck: ['', 'One swims away!', 'Two swim away!'], bird: ['', 'One flies away!', 'Two fly away!'] }, NOW = EN('How many now?');
  const cut = k => { const a = k.match(/^([a-z]+)(\d)([+-])(\d)$/), x = { t: a[1], a: +a[2], add: a[3] === '+', d: +a[4] }; x.n = x.add ? x.a + x.d : x.a - x.d; return x; };
  const many = (t, n, e) => EN(`${cap(EW[n])} ${t}${n > 1 ? 's' : ''}${e}`), moved = x => EN(x.add ? COME[x.d] : AWAY[x.t][x.d]), sum = x => `${cap(VN[x.a])} ${x.add ? 'thêm' : 'bớt'} ${VN[x.d]} ${x.add ? 'là' : 'còn'} ${VN[x.n]}.`;
  const ADD = { 2: ['duck1+1', 'duck2+1', 'duck3+1', 'bird2+1', 'bird3+1'], 3: ['duck1+2', 'bird2+2', 'bird5-2', 'bird4-1'] };
  const MORE = { more: ['Who has more?', 'This one has more!'], fewer: ['Who has fewer?', 'This one has fewer!'] };
  const write = n => EN(`Let's write ${EW[n]}!`), which = n => EN(n === 1 ? 'Which one is number one?' : `Which one is ${EW[n]}?`), HERD = { 1: 'dog', 2: 'cat', 3: 'duck', 4: 'pig', 5: 'frog' };
  const NOT = { 1: [2, 3, 4], 2: [1, 3, 4], 3: [1, 2, 4], 4: [1, 2, 3], 5: [1, 4] };   // số kia: không lấy cặp chữ số dễ lẫn (2 và 5, 3 và 5)
  const O = {
    berry: EN('Share the strawberries!'), you: EN('One for you!'), no: EN('No, thank you!'), me: EN('Me too, please!'), same: EN('The same! Fair!'), fair: 'Hai bạn được bằng nhau.', yum: EN('Yum, yum, yum!'),
    cut: EN('Cut it in half!'), again: EN('Now cut it again!'), lop: EN('One big, one small.'), lop4: EN('Some big, some small.'), two: EN('Two halves! The same!'), two2: 'Hai nửa bằng nhau.', four: EN('Four pieces! The same!'), four2: 'Bốn phần bằng nhau.', zero: 'Hết rồi! Đây là số không.',
    hx: 'Hắt xì!', happy: EN('Happy birthday!'),
  };
  const T = {
    fly1: 'Bọ rùa mở mắt rồi! Con cưỡi ra công viên nhé!', fly2: 'Con chở các bạn ra quảng trường nhé!', fly3: 'Con chở các bạn ra bãi biển nhé!',
    hats: 'Ha ha! Chấm bay lên đầu mọi người rồi!', cream: 'Ha ha! Kem dính đầy mũi mọi người!', baby: 'A! Bốn bé bọ rùa con chui ra kìa!',
  };
  const STORY = { 1: h => [`${h} ơi, cô nướng bánh bọ rùa to ơi là to!`, 'Con làm thợ trang trí bánh giúp cô nhé?'], 2: h => [`${h} ơi, hôm nay sinh nhật Bọ Rùa!`, 'Con làm nến số thật to tặng bạn nhé?'], 3: h => [`${h} ơi, Bọ Rùa hắt xì, chấm sắp bay mất!`, 'Con làm thợ trang trí bánh giúp cô nhé?'] };

  // ---------- chữ số bằng kem: các nét theo đúng thứ tự viết của trò cũ, khung 100x140
  const PATH = { 0: ['M50 14C4 14 4 126 50 126C96 126 96 14 50 14'], 1: ['M28 42L56 14V126'], 2: ['M22 42C22 4 80 4 80 42C80 72 42 92 20 124H84'], 3: ['M22 30C34 4 78 8 78 38C78 58 62 66 46 66C66 66 84 78 84 98C84 134 34 136 18 108'], 4: ['M56 12L14 90H90', 'M66 56V128'], 5: ['M30 16L26 66C44 50 84 56 84 92C84 132 34 134 16 110', 'M30 16H80'], 6: ['M74 14C38 28 18 62 18 94C18 138 82 138 82 96C82 58 32 58 20 90'], 8: ['M78 36C74 4 24 4 24 38C24 68 82 64 82 100C82 136 18 136 18 100C18 66 76 66 78 36'] };
  const memo = {}, strokes = n => memo[n] || (memo[n] = PATH[n].map(d => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const L = e.getTotalLength(), m = Math.ceil(L / 4); return { L, pts: Array.from({ length: m + 1 }, (_, i) => { const q = e.getPointAtLength(i / m * L); return [q.x - 50, 140 - q.y]; }) }; }));
  const tube = (p, s, k, r, z, sz, c, caps = true) => { const TH = p.T, v = s.pts.map(a => new TH.Vector3(a[0] * k, a[1] * k, 0)), g = new TH.TubeGeometry(new TH.CatmullRomCurve3(v, false, 'centripetal'), s.pts.length * 2, r, 8); p.raw(g, 0, 0, z, 1, 1, sz, c, { flat: 1 }); if (caps) for (const a of [v[0], v[v.length - 1]]) p.ball(a.x, a.y, z, r, c, { seg: 8, sz, flat: 1 }); };
  const digit = (p, n, h, c = COL[n]) => { if (n > 9) { p.at(-.27 * h, 0, 0, 0, q => digit(q, 1, h, c)); return void p.at(.3 * h, 0, 0, 0, q => digit(q, 0, h, c)); } const k = h / 140; strokes(n).forEach(s => { tube(p, s, k, 15 * k, 0, .55, INK); tube(p, s, k, 11 * k, 0, 1.05, c); }); };
  // nến số: chữ số đứng trên bánh nhỏ, có đúng bấy nhiêu hạt kẹo; số chẵn xếp hai hàng bằng nhau
  const candle = (p, n, h = 2.5) => { const w = n > 9 ? 1.5 : 1.3; p.box(0, 0, 0, w * 2, .95, 1.1, '#fff6e6'); p.box(0, .9, 0, w * 2.08, .14, 1.18, '#ff8fb0'); const row = n % 2 ? [n] : [n / 2, n / 2]; row.forEach((c, r) => { for (let i = 0; i < c; i++) p.ball((i - (c - 1) / 2) * .5, row.length > 1 ? .68 - r * .42 : .48, .56, .18, COL[n], { seg: 7 }); }); p.at(0, .95, 0, 0, q => digit(q, n, h)); };

  // ---------- bánh bọ rùa: đầu hướng +z, dài chừng 4. st: { n chấm mỗi cánh, L, R: chấm nào đang có, hole, open: mở cánh, eye, fly, skin }
  const DOT = [[], [[150, 225]], [[158, 152], [142, 294]], [[176, 134], [104, 226], [178, 316]], [[192, 126], [100, 188], [192, 236], [128, 304]], [[196, 116], [112, 160], [190, 220], [92, 246], [168, 320]]];
  const half = {}, shell = (T3, s) => half[s] || (half[s] = new T3.SphereGeometry(1, 12, 7, s > 0 ? PI / 2 : PI * 1.5, PI, 0, PI / 2));
  const newBug = (n, o = {}) => ({ n, L: Array(n).fill(true), R: Array(n).fill(true), open: 0, eye: 1, skin: '#ff4438', ...o });
  const bug = (p, st) => {
    const D = '#43345e'; st.dots = { L: [], R: [] };
    p.ball(0, .6, 0, 1.34, '#f0bd6a', { seg: 14, sy: .42, sz: 1.28 }); p.ball(0, .8, 0, 1.2, D, { seg: 12, sy: .55, sz: 1.28 });
    for (let i = 0; i < 16; i++) { const a = i * PI / 8; p.ball(cos(a) * 1.32, .46, sin(a) * 1.7, .24, '#fff6e6', { seg: 6 }); }
    for (const s of [-1, 1]) for (const z of [-.9, 0, .9]) p.cyl(s * 1.2, .05, z, .1, .7, D, { seg: 5, rz: s * .55 });
    for (const s of [1, -1]) p.part(0, .72, 1, q => {
      q.raw(shell(q.T, s), 0, 0, -1, 1.3, .95, 1.64, st.skin, { top: '#ff8076' });
      DOT[st.n].forEach(([x, y], i) => { const u = (260 - x) / 205, v = (226 - y) / 168, px = s * u * 1.3, py = .95 * Math.sqrt(Math.max(.03, 1 - u * u - v * v)), pz = v * 1.64 - 1, k = s > 0 ? 'L' : 'R';
        q.part(px, py, pz, w => w.ball(0, 0, 0, .25, CHOCO, { seg: 8, flat: 1 })); st.dots[k].push(q.parts[q.parts.length - 1]); if (s < 0) { q.part(px, py, pz, w => w.ball(0, 0, 0, .2, '#ffe3dc', { seg: 7, flat: 1 })); st.dots[k][i].hole = q.parts[q.parts.length - 1]; } });
    }, (g, t) => {
      const w = st.fly ? .75 + sin(t * 34) * .16 : st.open; g.rotation.y = -s * w * .75; g.rotation.z = s * w * .32; const k = s > 0 ? 'L' : 'R';
      st.dots[k].forEach((d, i) => { if (!d.g) return; const on = st[k][i], b = t - (st.pop || -9), z = b < .5 ? 1 + sin(b * 2 * PI) * .5 : 1; d.g.visible = !!on; d.g.scale.setScalar(z); if (d.hole) { d.hole.g.visible = !on && !!st.hole; d.hole.g.scale.setScalar(1 + sin(t * 5) * .15); } });
    });
    p.raw(new p.T.TorusGeometry(1, .035, 4, 22, PI), 0, .72, 0, 1, .955, 1.65, D, { ry: PI / 2, flat: 1 });
    p.ball(0, .95, 1.72, .74, D, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .38, 1.5, 1.88, .42, '#ffffff', { seg: 12 }); p.ball(s * .35, 1.75, 2.1, .23, INK, { seg: 9 }); p.ball(s * .27, 1.93, 2.2, .08, '#ffffff', { seg: 5 }); p.ball(s * .56, 1.12, 2.16, .18, '#ff8fab', { seg: 7 }); p.cyl(s * .3, 1.4, 1.7, .06, 1.15, D, { seg: 5, rz: -s * .5, rx: .75 }); p.ball(s * .85, 2.15, 2.45, .2, '#ffd23f', { seg: 8 }); }
    p.raw(new p.T.TorusGeometry(.22, .045, 5, 10, PI), 0, .98, 2.42, 1, 1, 1, '#ff9fb2', { rz: PI, flat: 1 });
    p.part(0, 0, 0, q => { for (const s of [-1, 1]) { q.ball(s * .38, 1.52, 1.9, .46, '#8d78b8', { seg: 12 }); q.raw(new q.T.TorusGeometry(.26, .045, 5, 10, PI), s * .38, 1.84, 2.12, 1, 1, 1, INK, { rx: -PI / 4, rz: PI, flat: 1 }); } }, g => { g.visible = !st.eye; });
  };
  let CUR = newBug(2); C.car({ id: 'g_bso_rua', name: 'Bọ Rùa', icon: '🐞', speed: 18, seat: [0, 1.12, .25], seat2: [0, 1.06, -.85], build: p => bug(p, CUR) });

  // ---------- đồ ngọt
  const truffle = p => p.part(0, 1, 0, q => { q.ball(0, 0, 0, .8, CHOCO, { seg: 12 }); q.ball(0, .3, 0, .7, '#7d4a2f', { seg: 10, sy: .75 }); q.ball(-.25, .55, .4, .16, '#c08a66', { seg: 6 }); for (let i = 0; i < 7; i++) q.ball(sin(i * .9) * .62, -.62, cos(i * .9) * .62, .24, '#ffffff', { seg: 6 }); }, (g, t) => { g.position.y = 1 + Math.abs(sin(t * 3)) * .35; });
  const straw = p => { p.ball(0, .72, 0, .55, '#f2384f', { seg: 10 }); p.cone(0, .68, 0, .52, .72, '#f2384f', { seg: 10, rx: PI }); for (let i = 0; i < 9; i++) { const a = i * 2.4; p.ball(sin(a) * .5, .5 + (i % 3) * .2, cos(a) * .5, .05, '#ffe08a', { seg: 4 }); } for (let i = 0; i < 5; i++) p.ball(sin(i * 1.257) * .28, 1.22, cos(i * 1.257) * .28, .24, '#4aa84e', { seg: 6, sy: .3 }); };
  const plate = p => { p.cyl(0, 0, 0, 1.25, .16, '#ffffff', { seg: 20, r2: 1.6 }); p.cyl(0, .1, 0, 1.2, .08, '#8fd3ff', { seg: 20 }); };
  const heap = (n, i) => { const a = i * 2 * PI / 3 + PI / 2; return n === 1 ? [0, 0] : n === 2 ? [(i - .5) * 1.25, 0] : [cos(a) * .66, sin(a) * .5]; };
  // toa xe bánh: k chỗ ngồi là k chiếc cốc bánh, đầu xe có chữ số
  const CUP = ['#ff8fb0', '#7ec8ff', '#8fdc9c', '#ffd23f', '#c3a1ff'], GAP = 1.2, seat = (k, i) => (i - (k - 1) / 2) * GAP, len = k => k * GAP + .5;
  const wagon = (p, k) => { const L = len(k); p.box(0, .5, 0, L, .28, 1.5, '#e2a457'); p.box(0, .74, 0, L + .1, .1, 1.6, '#fff6e6'); for (const s of [-1, 1]) for (const z of [-.75, .75]) { p.cyl(s * (L / 2 - .45), .48, z - .12, .48, .24, '#c98a4b', { seg: 14, rx: PI / 2 }); p.ball(s * (L / 2 - .45), .48, z + (z > 0 ? .14 : -.14), .14, CHOCO, { seg: 6 }); } for (let i = 0; i < k; i++) p.cyl(seat(k, i), .8, 0, .4, .5, CUP[i % 5], { r2: .54, seg: 12 }); p.box(-L / 2 - .5, .5, 0, 1.1, .28, 1.2, '#c98a4b'); p.part(-L / 2 - .6, .75, 0, q => digit(q, k, 1.9), g => { g.rotation.y = -g.parent.rotation.y; g.visible = !g.parent.userData.off; }); };
  // bánh to để cắt: miếng là hình tròn bị xén theo các đường thẳng đứng, ngang
  const R = 4, FOOD = { pizza: ['#dd9a48', '#ffd45e', '#e8473f'], cake: ['#ffa9c4', '#fff3f7', '#ff4560'], cookie: ['#c98a45', '#ecba74', '#5b3320'], melon: ['#3f9e3c', '#ff5367', '#2b2140'] };
  const clip = (r, [x0, z0, x1, z1]) => { let q = Array.from({ length: 56 }, (_, i) => [cos(i * PI / 28) * r, sin(i * PI / 28) * r]); for (const [k, v, s] of [[0, x0, 1], [0, x1, -1], [1, z0, 1], [1, z1, -1]]) { const out = [], f = a => (a[k] - v) * s; q.forEach((a, i) => { const b = q[(i + 1) % q.length], u = f(a), w = f(b); if (u >= 0) out.push(a); if (u * w < 0) { const t = u / (u - w); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); q = out; } return q; };
  const TOP = []; for (const [x, z] of [[1.15, 1], [2.7, 1.05], [1.1, 2.6]]) for (const s of [-1, 1]) for (const w of [-1, 1]) TOP.push([x * s, z * w]);
  const slice = (p, f, box, cx, cz) => { const [a, b, c] = FOOD[f], T3 = p.T, lay = (r, y, h, col) => { const q = clip(r, box); if (q.length < 3) return; const s = new T3.Shape(q.map(v => new T3.Vector2(v[0] - cx, cz - v[1]))); p.raw(new T3.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-PI / 2), 0, y, 0, 1, 1, 1, col, { flat: 1 }); }; lay(R, 0, .5, a); lay(R * .86, .5, .1, b); for (const [x, z] of TOP) if (x > box[0] && x < box[2] && z > box[1] && z < box[3]) p.ball(x - cx, .62, z - cz, f === 'melon' ? .2 : .38, c, { seg: 9, sy: f === 'pizza' ? .3 : .6, flat: 1 }); };
  const roller = p => { p.cyl(-.09, .95, 0, .95, .18, '#8be0c4', { seg: 20, rz: -PI / 2 }); p.cyl(-.16, .95, 0, .3, .32, '#ffd23f', { seg: 10, rz: -PI / 2 }); p.cyl(0, .95, 0, .13, 1.7, '#ff8f2e', { seg: 7, rx: -.95 }); };
  const rua = p => { p.ball(0, 0, 0, .72, '#ff4438', { seg: 14, sy: .8 }); for (const [x, y, z] of [[-.4, .3, .4], [.4, .3, .4], [-.45, .28, -.3], [.45, .28, -.3]]) p.ball(x, y, z, .16, CHOCO, { seg: 7 }); for (const s of [-1, 1]) { p.cyl(s * .22, .5, .1, .05, .65, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .48, 1.14, .1, .17, '#ffd23f', { seg: 8 }); } };
  const LOOK = { rabbit: { kind: 'rabbit', top: '#ff8fb0' }, cat: { kind: 'cat', top: '#7ec8ff' }, dog: { kind: 'dog', top: '#8fdc9c' }, bear: { kind: 'bear', top: '#ffd23f' }, duck: { kind: 'duck', top: '#ffd84d', bottom: '#ffd84d', shoes: '#ff9f43' }, bird: { kind: 'duck', color: '#4aa8f0', top: '#4aa8f0', bottom: '#ffffff', shoes: '#ff9f43', belly: '#ffffff' }, pig: { kind: 'pig', top: '#ff9f43' }, frog: { kind: 'frog', top: '#a566e8' } };

  C.mission({ id: 'g_bso', kid: 'bean', area: 'so', skill: 'toan.be_gapdoi', title: 'Bánh bọ rùa biết bay', icon: '🐞', giver: 'nbakery', levels: 3, total: [3, 3, 3], thay: ['be_add', 'be_double', 'be_more', 'be_share', 'be_half', 'be_write'],
    story: (h, s, lv) => STORY[lv || 1](h), end: 'Cám ơn thợ trang trí bánh! Con khéo tay quá!',
    steps: async (m, lv) => {
      const P = C.player, B = C.blocks.bakery, D = C.blocks[{ 1: 'park', 2: 'plaza', 3: 'beach' }[lv]], bot = () => C.auto && C.auto !== 'walk', at = (x, z, b = B) => ({ x: b.x + x, z: b.z + z }), go = q => { q.catch(() => {}); return q; };
      const put = (f, x, z, o = {}, b = B) => { const q = at(x, z, b); return m.prop(f, q.x, o.y || 0, q.z, o); }, cam = (x, z, y, dist, pitch, b = B) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, bum = a => { C.pal.spot = a; }, lock = () => { if (!P.frozen) C.freeze(true); }, open = () => { while (P.frozen) C.freeze(false); };
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; }, NOTE = [392, 440, 494, 587, 659, 740];
      const all = [];
      tick(t => all.forEach(r => r.v.pose(r.anim, t + r.seed)));
      // bạn thú đi được: dùng dáng người dân của phố
      const friend = (k, x, z, s = 1, b = B) => { const v = C.villager({ ...LOOK[k], s }), h = new window.THREE.Group(), q = at(x, z, b), r = { h, v, k, x: q.x, z: q.z, s, anim: 'idle', seed: all.length * 1.3 }; h.add(v.g); h.position.set(q.x, .14, q.z); C.scene.add(h); C.shadow(h, s); all.push(r); r.kill = () => { h.removeFromParent(); C.unshadow(h); const i = all.indexOf(r); if (i >= 0) { all.splice(i, 1); h.traverse(o => o.geometry && o.geometry.dispose()); } }; m.clean(r.kill); return r; };
      const move = async (r, q, ms = 700, arc = 0, y = 0) => { const x0 = r.h.position.x, z0 = r.h.position.z, y0 = r.h.position.y; r.anim = 'walk'; r.h.rotation.y = Math.atan2(q.x - x0, q.z - z0); await m.tween(ms, u => r.h.position.set(x0 + (q.x - x0) * u, y0 + (.14 + y - y0) * u + sin(u * PI) * arc, z0 + (q.z - z0) * u)); r.x = q.x; r.z = q.z; r.anim = 'idle'; r.h.rotation.y = 0; };
      const shakeNo = r => m.tween(900, u => { r.h.rotation.y = sin(u * PI * 5) * .5; }), spray = (x, y, z, n = 10, c = CUP, far = 3.4) => { for (let i = 0; i < n; i++) { const b = m.prop(p => p.ball(0, 0, 0, .22, c[i % c.length], { seg: 6 }), x, y, z, { shadow: false }), a = i * 2.4; b.move(x + cos(a) * far, 0, z + sin(a) * far, 900, 2.4).then(() => b.remove()).catch(() => {}); } };

      // ---------- Bọ Rùa: lúc đầu là cái bánh dựng nghiêng trên đế, sau là bạn biết bay cho bé cưỡi
      let st = null, cake = null, base = null, car = null; const TILT = 1.02, S = 1.6;
      const show = (x, z, tilt) => { cake = put(p => bug(p, st), x, z, { s: tilt ? S : 1.1, y: tilt ? 1.9 : 0, sr: 2 }); if (tilt) { cake.g.rotation.set(TILT, PI, 0); base = put(p => { p.cyl(0, 0, 0, 2.5, .3, '#ffffff', { seg: 24 }); p.cyl(0, .3, 0, .7, .5, '#ffd23f', { seg: 14 }); p.cyl(0, .75, 0, 2.7, .25, '#fff6e6', { seg: 24 }); p.box(0, .9, -.9, 1.2, 2, .5, '#ff8fb0', { rx: -.4 }); }, x, z, { sr: 2.2 }); } };
      const spotOf = d => { cake.g.updateMatrixWorld(true); return d.g.getWorldPosition(new window.THREE.Vector3()); };
      const wiggle = ms => m.tween(ms, u => { cake.g.rotation.z = sin(u * PI * 8) * .1; }).then(() => { cake.g.rotation.z = 0; });
      // bánh nhảy khỏi đế, bay một vòng rồi đáp xuống giữa sân cho bé leo lên
      const land = async (x, z, stay) => { const q = at(x, z), a = cake.g.position.clone(), r0 = cake.g.rotation.x, y0 = cake.g.rotation.y, s0 = cake.g.scale.x; st.fly = 1; note(190, .9, 'sawtooth', .05, 420); await m.tween(1300, u => { cake.g.position.set(a.x + (q.x - a.x) * u, a.y + (.14 - a.y) * u + sin(u * PI) * 3, a.z + (q.z - a.z) * u); cake.g.rotation.x = r0 * (1 - u); cake.g.rotation.y = y0 + ((stay ? 2 * PI + .5 : 2 * PI) - y0) * u; cake.g.scale.setScalar(s0 + (1 - s0) * u); }); G.sfx('pop'); st.fly = 0; if (!stay) cake.remove(); if (base) base.remove(); base = null; };
      const touch = async (f, x, z, b) => { const a = at(x, z, b), t = m.station(f, a.x, a.z, 0); t.r = 1.6; open(); await m.step(() => [t], { quick: true, bot: l => l[0] }); lock(); return t; };
      // cưỡi bọ rùa bay là là tới chỗ tiệc; toa xe chở bạn chạy theo sau
      const ride = async (say, car0, dest, icon, tow) => {
        CUR = st; bum(null); m.shot(null); open(); let hang = 0; const lift = tick(t => {
          const c = P.car; if (c && c.id === 'g_bso_rua') { hang += (1 - hang) * .06; st.fly = 1; const y = hang * (1.1 + sin(t * 3) * .18); c.g.position.y += y; C.hero.a.root.position.y += y; C.pal.a.root.position.y += y; }
          if (tow && c) { const f = [sin(c.yaw), cos(c.yaw)], hx = c.x - f[0] * 2, hz = c.z - f[1] * 2, g = tow.g.position; let dx = g.x - hx, dz = g.z - hz, d = Math.hypot(dx, dz) || 1; const L = tow.L; g.x = hx + dx / d * L; g.z = hz + dz / d * L; g.y = .14 + Math.abs(sin(t * 9)) * .07; tow.g.rotation.y = Math.atan2(hx - g.x, hz - g.z) - PI / 2; }
        });
        await m.ride('g_bso_rua', { say, at: car0 }); await m.go(dest, { icon }); car = P.car; lock(); lift(); st.fly = 0; m.unride();
      };
      const park = async (x, z, ry, b = D) => { const g = car.g.position, x0 = g.x, y0 = g.y, z0 = g.z, r0 = car.g.rotation.y, d = ((ry - r0 + PI * 3) % (2 * PI)) - PI, q = at(x, z, b); st.fly = 1; await m.tween(900, u => { g.set(x0 + (q.x - x0) * u, y0 + (.14 - y0) * u + sin(u * PI) * 2.4, z0 + (q.z - z0) * u); car.g.rotation.y = r0 + d * u; }); st.fly = 0; car.x = q.x; car.z = q.z; };
      const candleOpt = (n, ok) => { const o = { ok, n }; o.build = p => p.part(0, .1, -1.1, q => candle(q, n), (g, t) => { o.pos = g.parent.position; g.visible = !o.hide; g.position.y = .1 + Math.abs(sin(t * 2.4 + n)) * .16; }); return o; };

      // ---------- hồi CHẤM (be_double): chạy nhặt kẹo sô cô la, kẹo bay lên cánh kia, đúng chỗ soi gương
      const double = async n => {
        const alive = lv > 1; st = newBug(n, { eye: alive ? 1 : 0, R: Array(n).fill(alive) }); show(0, -.6, true); await m.stage({ at: 'bakery' }, { n: 2 }); cam(0, 5, 2.4, 21, .44); bum(at(9.6, 11)); const wait = go(stand(0, 11.4)), place = G.shuffle([[-6.6, 4.6], [6.6, 4.6], [-3.2, 7.4], [3.2, 7.4], [-7.6, 8.6], [7.6, 8.6], [0, 5.4]]).slice(0, n + 1).map(a => at(...a));
        if (alive) { await wait; st.fly = 1; await wiggle(700); st.fly = 0; const from = st.dots.R.map(spotOf); st.R.fill(false); G.sfx('pop'); go(m.say(O.hx, '🐞')); const b = from.map(a => m.prop(p => p.ball(0, 0, 0, .55, CHOCO, { seg: 10 }), a.x, a.y, a.z)); go(wiggle(500)); await Promise.all(b.map((x, i) => x.move(place[i].x, 1, place[i].z, 900, 4))); b.forEach(x => x.remove()); }
        st.hole = 1; const Q = place.map((a, i) => { const s = m.station({ pad: false, build: truffle }, a.x, a.z, i); s.r = 1.6; return s; }); await wait; const ask = () => m.say(makeMore(n)); await ask(); open();
        for (let i = 0; i < n; i++) {
          const s = await m.step(() => Q, { quick: true, bot: l => l[0], nag: () => go(ask()) }); s.kill(); note(NOTE[i], .3, 'triangle', .28); const a = spotOf(st.dots.R[i]), b = m.prop(p => p.ball(0, 0, 0, .5, CHOCO, { seg: 10 }), s.x, 1.2, s.z, { shadow: false }), f = b.move(a.x, a.y - .14, a.z, 650, 2).then(() => { b.remove(); st.R[i] = true; st.pop = C.now; G.sfx('pop'); }); if (i === n - 1) { lock(); await f; } else go(f);
        }
        Q.forEach(s => s.off || s.kill()); await m.nap(300);
        const far = lv === 1 ? (n === 1 ? 4 : 2) : n; await m.choose({ key: 'double-' + n, skill: 'toan.be_gapdoi', label: `${n} dots and ${n} dots`, at: 'bakery', gap: 9, shot: { x: B.x, z: B.z + 5, y: 2.4, dist: 22, pitch: .42 }, options: [candleOpt(n * 2, true), candleOpt(far, false)], ask: DOTS, explain: o => that(o.n), after: async () => { st.pop = C.now; const s = go(m.say(doubled(n))); await m.nap(900); st.pop = C.now; await s; } });
        lock(); bum(at(8.6, 9.5)); go(stand(4.6, 9)); cam(0, 1.4, 2.8, 14, .32); if (!alive) { await m.nap(300); await wiggle(700); st.eye = 1; G.sfx('star'); await m.nap(500); }
      };

      // ---------- hồi CHỮ SỐ (be_write): chữ số nằm trên sân to như con đường, bé chạy tới đâu kem chảy tới đó
      const writeNum = async n => {
        const K = .07, Z0 = 12.8, W = strokes(n), other = pick(NOT[n]); st = newBug(3, { age: n }); show(-8.8, 1.6, false); cake.g.rotation.y = .7; await m.stage({ at: 'bakery' }, { n: 2 }); cam(0, 7.4, 0, 22, .92); bum(at(9.4, 9)); const [x0, y0] = W[0].pts[0]; await stand(x0 * K, Z0 - y0 * K - 1.6);
        const flat = f => { const r = put(f, 0, Z0, { shadow: false }); r.g.rotation.x = -PI / 2; return r; }, road = flat(p => { W.forEach(s => tube(p, s, K, 1.12, .02, .06, '#c98a4b')); W.forEach(s => tube(p, s, K, .94, .05, .09, '#fffaf0')); }), pos = a => at(a[0] * K, Z0 - a[1] * K), ask = () => m.say(write(n)); await ask(); open(); let k = 0; const fills = [];
        for (const s of W) {
          const stops = Math.max(2, Math.round(s.L * K / 3)), idx = i => Math.round(i / stops * (s.pts.length - 1)), dot = q => pos(s.pts[q]);
          const f = flat(p => tube(p, s, K, .72, .1, .55, COL[n], false)), geo = f.g.children[0].geometry, all2 = geo.index.count, a0 = dot(0), head = m.prop(p => p.ball(0, .1, 0, .76, COL[n], { seg: 10, sy: .6, flat: 1 }), a0.x, 0, a0.z, { shadow: false }), tail = m.prop(p => p.ball(0, .1, 0, .72, COL[n], { seg: 10, sy: .55, flat: 1 }), a0.x, 0, a0.z, { shadow: false }); fills.push(f, head, tail); geo.setDrawRange(0, 0); head.g.visible = tail.g.visible = false; let goal = 0, now = 0;
          const off = tick(() => { now = Math.min(goal, now + Math.max(.004, (goal - now) * .16)); const c = Math.floor(now * all2 / 48) * 48; geo.setDrawRange(0, c); const q = now * (s.pts.length - 1), i = Math.min(s.pts.length - 2, Math.floor(q)), e = q - i, a = s.pts[i], b = s.pts[i + 1], w = pos([a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]); head.g.position.x = w.x; head.g.position.z = w.z; });
          for (let i = 0; i <= stops; i++) { const a = dot(idx(i)), end = i === stops, t = m.station({ pad: false, build: p => p.part(0, 0, 0, q => { q.cyl(0, .5, 0, .62, .14, '#ffffff', { seg: 18 }); q.cyl(0, .6, 0, .46, .1, end ? '#ffd23f' : '#3fd04a', { seg: 18 }); q.cone(0, 1.5, 0, .5, .8, end ? '#ffd23f' : '#3fd04a', { seg: 10, rx: PI }); }, (g, u) => { g.position.y = .1 + Math.abs(sin(u * 4)) * .3; }) }, a.x, a.z, i); t.r = 1.5; const g = await m.step(() => [t], { quick: true, bot: l => l[0], nag: () => go(ask()) }); g.kill(); head.g.visible = tail.g.visible = true; goal = idx(i) / (s.pts.length - 1); note(NOTE[k++ % 6] * (k > 6 ? 2 : 1), .28, 'triangle', .2); }
          while (now < .995 && !bot()) await m.nap(60); now = goal = 1; await m.nap(60); off(); geo.setDrawRange(0, all2);
        }
        // số đứng dậy, đúng bấy nhiêu bạn nhảy ra, rồi số bay đi trốn
        lock(); G.sfx('star'); const up = flat(p => digit(p, n, 140 * K)); fills.forEach(f => f.remove()); road.remove(); bum(at(8.6, 11)); go(stand(5.6, 11.4)); cam(0, 4.6, 3, 21, .42); const u0 = up.g.position.z; await m.tween(900, u => { up.g.rotation.x = -PI / 2 * (1 - u); up.g.position.z = u0 - 9 * u; up.g.scale.setScalar(1 - .35 * u); });
        const kin = Array.from({ length: n }, () => { const r = friend(HERD[n], 0, 3.4, .95); r.h.scale.setScalar(.01); return r; }); await Promise.all(kin.map(async (r, i) => { await m.nap(i * 230); G.sfx('pop'); go(m.tween(500, u => r.h.scale.setScalar(.01 + .99 * u))); await move(r, at((i - (n - 1) / 2) * 2.7, 7), 650, 2.2); r.anim = 'cheer'; })); await m.say(many(HERD[n], n, '!'));
        go(up.move(up.x, 20, up.z, 900)); await Promise.all(kin.map((r, i) => move(r, at((i - (n - 1) / 2) * 1.9, .4), 600, 1.4))); up.remove(); m.unstage();
        await m.choose({ key: 'write-' + n, skill: 'so.be_vietso', label: 'Number ' + n, at: 'bakery', gap: 11.6, options: [candleOpt(n, true), candleOpt(other, false)], ask: which(n), explain: o => that(o.n), after: async o => { o.hide = true; const c = m.prop(p => candle(p, n), o.pos.x, 0, o.pos.z - 1.1, { shadow: false }); kin.forEach(r => { r.anim = 'cheer'; }); go(m.say(`Số ${VN[n]}.`)); await c.move(P.x, 2.5, P.z, 700, 2); await m.nap(500); go(m.tween(400, u => { st.open = u; })); await Promise.all([c.move(cake.x, 1.2, cake.z, 1000, 3.5), m.tween(1000, u => c.g.scale.setScalar(1 - .6 * u))]); c.remove(); await m.tween(300, u => { st.open = 1 - u; }); G.sfx('star'); } });
        lock(); await Promise.all(kin.map((r, i) => move(r, at(i % 2 ? 17 : -17, -.5), 900, 1).then(r.kill)));
      };

      // ---------- hồi THÊM BỚT (be_add): các bạn tới, có bạn đi; chọn toa xe đủ chỗ ngồi cho mọi bạn
      const addUp = async k => {
        const x = cut(k), big = Math.max(x.a, x.n), X = i => (i - (big - 1) / 2) * 1.5, Z = .9, small = .85; lock(); m.shot({ ...at(0, 3), y: 1.6, yaw: 0, dist: 17, pitch: .36 }); bum(at(9.6, 11)); await stand(0, 11.4); let ring = -9; const bell = await touch({ pad: false, build: p => { p.cyl(0, 0, 0, .9, .3, '#ff8fb0', { seg: 16 }); for (const s of [-1, 1]) p.cyl(s * 1.05, .2, 0, .12, 3, '#ffffff', { seg: 8 }); p.box(0, 3.1, 0, 2.5, .24, .3, '#ff8fb0'); p.part(0, 3.05, 0, q => { q.cone(0, -1.75, 0, 1, 1.5, '#ffc72e', { seg: 16, r2: .3 }); q.ball(0, -.5, 0, .5, '#ffc72e', { seg: 12 }); q.cyl(0, -1.8, 0, 1.08, .2, '#f0a818', { seg: 16 }); q.ball(0, -1.95, 0, .27, CHOCO, { seg: 8 }); }, (g, t) => { g.rotation.z = sin(t * 14) * .5 * Math.max(0, 1 - (t - ring) / 1.6) + sin(t * 3) * .06; }); } }, 4.6, 7.4); ring = C.now; note(1047, .7, 'sine', .3); note(1319, .9, 'sine', .15); go(m.nap(900).then(() => { bell.kill(); return stand(0, 10.4); })); const kin = Array.from({ length: x.a }, (_, i) => friend(x.t, 15 + i * 1.6, Z, small));
        await Promise.all(kin.map((r, i) => move(r, at(X(i), Z), 1100, 1))); kin.forEach(r => { r.anim = 'wave'; }); await m.say(many(x.t, x.a, '.')); kin.forEach(r => { r.anim = 'idle'; });
        const talk = go(m.say(moved(x))); if (x.add) for (let i = 0; i < x.d; i++) { const r = friend(x.t, 14, Z, small); kin.push(r); go(move(r, at(X(x.a + i), Z), 1000, 1.8)); G.sfx('pop'); await m.nap(420); } else for (const r of kin.splice(x.n)) { G.sfx('pop'); r.anim = 'cheer'; go(move(r, at(17, Z - 2), 1300, 2, x.t === 'bird' ? 9 : 0).then(r.kill)); await m.nap(350); } await talk; await m.nap(700);
        const no = lv === 2 ? (x.n > 2 ? x.n - 2 : x.n + 2) : pick([x.n - 1, x.n + 1].filter(j => j > 0 && j < 6)); let tow = null, L = 0;
        const cart = (j, ok) => { const o = { ok, n: j }; o.build = p => p.part(0, 0, -2, q => wagon(q, j), g => { o.pos = g.parent.position; g.visible = !o.hide; }); return o; };
        await m.choose({ key: 'add-' + k, skill: 'toan.be_thembot', label: `${x.a} ${x.add ? '+' : '-'} ${x.d}`, at: 'bakery', gap: 14, shot: { x: B.x, z: B.z + 4, y: 1.8, dist: 20, pitch: .48 }, options: [cart(x.n, true), cart(no, false)], ask: NOW, explain: o => that(o.n), after: async o => {
          o.hide = true; tow = m.prop(p => wagon(p, x.n), o.pos.x, 0, o.pos.z - 2, { sr: 1.6 }); cam(o.pos.x - B.x, 2.6, 1.6, 13, .36);
          for (let i = 0; i < x.n; i++) { const r = kin[i]; await move(r, { x: o.pos.x + seat(x.n, i), z: o.pos.z - 2 }, 480, 2, .8); C.unshadow(r.h); tow.g.add(r.h); r.h.position.set(seat(x.n, i), .82, 0); r.anim = 'cheer'; G.sfx('pop'); note(NOTE[i], .2, 'triangle', .2); await m.nap(lv === 2 ? 420 : 200); r.anim = 'idle'; }
          await m.say([many(x.t, x.n, '!'), sum(x)]);
        } });
        // bọ rùa đáp xuống phía trước, toa xe móc vào sau
        lock(); cam(0, 5, 2, 19, .44); L = len(x.n) / 2 + .9; tow.L = L; const t0 = tow.g.position.clone(), q = at(0, 9.4 - 2 - L); go(stand(5.4, 10)); await Promise.all([land(0, 9.4), m.tween(1100, u => { tow.g.position.set(t0.x + (q.x - t0.x) * u, .14, t0.z + (q.z - t0.z) * u); tow.g.rotation.y = -PI / 2 * u; })]); kin.forEach(r => { r.h.rotation.y = PI / 2; }); tow.kin = kin; return tow;
      };
      const parkTow = async (tow, x, z) => { const g = tow.g, a = g.position.clone(), r = g.rotation.y, d = ((-r + PI * 3) % (2 * PI)) - PI, q = at(x, z, D); tow.kin.forEach(k => { k.h.rotation.y = 0; k.anim = 'cheer'; }); await m.tween(900, u => { g.position.set(a.x + (q.x - a.x) * u, .14 + sin(u * PI) * 1.5, a.z + (q.z - a.z) * u); g.rotation.y = r + d * u; }); };

      // ---------- hồi NHIỀU ÍT (be_more) rồi CHIA ĐỀU (be_share) ở bàn dâu
      const more = async (dst, kin) => {
        const w = pick(['more', 'more', 'fewer']), two = [[kin[0], 3], [kin[1], 1]].map(([r, n]) => { const o = { ok: (n === 3) === (w === 'more'), n, r }; o.build = p => p.part(0, 0, -1.6, q => { plate(q); for (let i = 0; i < n; i++) q.at(heap(n, i)[0], .12, heap(n, i)[1], 0, straw, .95); }, g => { o.pos = g.parent.position; g.visible = !o.hide; if (!r.busy) { r.h.position.set(o.pos.x, .14, o.pos.z - 3.7); r.x = o.pos.x; r.z = o.pos.z - 3.7; } }); return o; });
        await m.choose({ key: 'more-' + w, skill: 'toan.be_nhieuit', label: w, at: dst, gap: 9.2, options: two, ask: EN(MORE[w][0]), explain: o => EN(MORE[o.n === 3 ? 'more' : 'fewer'][1]), after: async o => { await m.say(EN(MORE[w][1])); two.forEach(a => { a.r.busy = true; a.x = a.pos.x; a.z = a.pos.z; }); } }); return two;
      };
      const share = async (dst, two) => {
        const s = await m.stage({ at: dst }, { n: 2 }), H = two.map(o => ({ r: o.r, x: o.x, z: o.z, on: [] })), dish = H.map(h => m.prop(plate, h.x, 0, h.z - 1.6, { sr: 1.4 }));
        // dâu trên hai đĩa bay hết về khay ở giữa
        const tray = at(0, 3.2, D), slot = i => ({ x: tray.x + (i - 1.5) * 1.15, z: tray.z }), T1 = m.prop(p => { p.soft(0, 0, 0, 5, .3, 1.7, '#c98a4b', { b: .12 }); p.box(0, .28, 0, 4.6, .06, 1.3, '#f3c58d'); }, tray.x, 0, tray.z, { sr: 1.8 }); let j = 0; const pile = []; two.forEach(o => { for (let i = 0; i < o.n; i++) pile.push(m.prop(straw, o.x + heap(o.n, i)[0], .12, o.z - 1.6 + heap(o.n, i)[1], { shadow: false })); });
        await Promise.all([s.back(), ...pile.map(async b => { const q = slot(j++); await m.nap(j * 130); G.sfx('pop'); await b.move(q.x, .3, q.z, 600, 2); })]); m.track({ key: 'share-4', skill: 'toan.be_chiadeu', label: 'Share 4 strawberries' });
        const Q = H.map((h, i) => { const t = m.station({}, h.x, h.z, i + 2); t.h = h; return t; }), ask = () => m.say(O.berry); await ask(); let bad = 0, given = 0;
        const load = async () => { const b = pile[pile.length - 1]; await b.move(P.x, 2.6, P.z, 380, 1); b.g.visible = false; m.carry({ build: straw }); }, low = () => Math.min(...H.map(h => h.on.length));
        while (pile.length) {
          await load(); open(); const t = await m.step(() => Q, { bot: l => (C.auto === 'wrong' && bad < 1 && given === 1 ? l.find(q => q.h.on.length) : l.find(q => q.h.on.length === low())), nag: () => go(ask()) }), h = t.h; lock(); t.armed = true;
          if (h.on.length > low()) { bad++; G.sfx('pop'); const o = H.find(a => a !== h), g = Q.find(q => q !== t); await Promise.all([shakeNo(h.r), m.say(O.no)]); o.r.anim = 'wave'; await m.say(O.me); o.r.anim = 'idle'; g.cls('glow', true); m.carry(null); const b = pile[pile.length - 1]; b.g.visible = true; b.x = P.x; b.z = P.z; await stand(0, 6.4, D); continue; }
          const b = pile.pop(), i = h.on.length, e = heap(2, i); Q.forEach(q => q.cls('glow', false)); m.carry(null); b.g.visible = true; b.x = P.x; b.z = P.z; h.on.push(b); given++; const f = b.move(h.x + e[0], .12, h.z - 1.6 + e[1], 520, 1.4); go(f); h.r.anim = 'cheer'; if (given % 2 || given < 3) await m.say(O.you); await f; h.r.anim = 'idle'; G.sfx('pop'); if (pile.length) await stand(0, 6.4, D);
        }
        await s.back(); await m.say(O.same); if (bad) await m.oops(); await m.good(); await m.say(O.fair); Q.forEach(q => q.kill()); T1.remove(); m.clean(() => dish.forEach(d => d.remove())); const yum = go(m.say(O.yum)); H.forEach(h => { h.r.anim = 'cheer'; }); for (let i = 1; i >= 0; i--) { await Promise.all(H.map(async h => { const b = h.on[i]; await b.move(h.x, 1.7, h.z - 2.9, 420, .8); b.remove(); G.sfx('pop'); })); await m.nap(200); } await yum; m.unstage(); lock(); m.score(bad === 0);
      };

      // ---------- hồi CẮT BÁNH (be_half): đẩy bánh xe cắt chạy ngang cái bánh khổng lồ
      const cutCake = async (dst, f, four, kin, places) => {
        const CZ = 6.4, c0 = at(0, CZ, D), INF = 99; await m.stage({ at: dst }, { n: 4 }); cam(0, 6.8, 0, 23.5, .86, D); bum(at(-9.6, 13.4, D)); m.track({ key: `cut-${four ? 4 : 2}-${f}`, skill: 'toan.be_catdoi', label: `Cut the ${f} in ${four ? 4 : 2}` }); let bad = 0, parts = [];
        const board = m.prop(p => { p.cyl(0, 0, 0, R + .7, .12, '#8fd6e4', { seg: 36 }); p.cyl(0, .1, 0, R + .45, .06, '#c9eff6', { seg: 36 }); }, c0.x, 0, c0.z, { shadow: false }), dishes = places.map(a => m.prop(plate, D.x + a[0], 0, D.z + a[1] + 1.9, { sr: 1.4, s: .95 }));
        const lay = (xs, zs) => { parts.forEach(t => t.o.remove()); parts = []; for (let j = 1; j < zs.length; j++) for (let i = 1; i < xs.length; i++) { const b = [xs[i - 1], zs[j - 1], xs[i], zs[j]], q = clip(R, b), cx = (Math.min(...q.map(a => a[0])) + Math.max(...q.map(a => a[0]))) / 2, cz = (Math.min(...q.map(a => a[1])) + Math.max(...q.map(a => a[1]))) / 2; parts.push({ cx, cz, sx: xs.length > 2 ? (i === 1 ? -1 : 1) : 0, sz: zs.length > 2 ? (j === 1 ? -1 : 1) : 0, o: m.prop(p => slice(p, f, b, cx, cz), c0.x + cx, .14, c0.z + cz, { shadow: false }) }); } };
        const apart = (g, ms = 420) => Promise.all(parts.map(t => t.o.move(c0.x + t.cx + t.sx * g, .14, c0.z + t.cz + t.sz * g, ms))); lay([-INF, INF], [-INF, INF]);
        const slash = async (h, ask) => {
          const side = (h ? -1 : pick([-1, 1])) * 2.35, prev = h ? [-INF, 0, INF] : [-INF, INF], xs = v => (h ? prev : v == null ? prev : [-INF, v, INF]), zs = v => (h && v != null ? [-INF, v, INF] : [-INF, INF]);
          const Q = [0, side].map((v, i) => { const x = h ? -R - 1.7 : v, z = h ? v : R + 1.7, t = m.station({ pad: false, build: p => { p.cyl(0, 0, 0, 1.08, .16, INK, { seg: 22 }); p.cyl(0, .06, 0, .94, .14, i ? '#ffd97a' : '#ff9fc4', { seg: 22, flat: 1 }); p.at(0, .2, 0, h ? PI / 2 : PI, roller, .8); } }, c0.x + x, c0.z + z, i); t.r = 1.15; t.v = v; t.line = m.prop(p => { for (let k = -4; k <= 4; k++) if (h) p.box(k * .98, .78, v, .6, .08, .26, '#ffffff', { flat: 1 }); else p.box(v, .78, k * .98, .26, .08, .6, '#ffffff', { flat: 1 }); }, c0.x, 0, c0.z, { shadow: false }); return t; });
          const home = () => (h ? stand(-8.7, CZ + side / 2, D) : stand(side / 2, 14.5, D));   /* đứng cách đều hai vạch, không gợi ý và không giẫm nhầm */ await home(); await m.say(ask); let miss = 0;
          for (;;) {
            open(); const t = await m.step(() => Q, { quick: true, bot: l => (C.auto === 'wrong' && !miss && l.find(q => q.v)) || l.find(q => !q.v), nag: () => go(m.say(ask)) }); lock(); Q.forEach(q => { q.line.g.visible = q === t; }); t.pad.g.visible = false; t.cls('glow', false);
            const run = h ? [1, 0] : [0, -1], rl = m.prop(roller, t.x, .5, t.z, { shadow: false, ry: h ? PI / 2 : PI }), step = tick(() => { rl.g.position.set(P.x + run[0] * 1.5, .5, P.z + run[1] * 1.5); if (Math.hypot(P.x - c0.x, P.z - c0.z) < R + .3) C.hero.a.root.position.y += .62; }); note(300, .7, 'sawtooth', .05, 520); await stand(t.x + (h ? 2 * R + 2.6 : 0) - D.x, t.z - (h ? 0 : 2 * R + 2.6) - D.z, D); step(); rl.remove(); note(180, .12, 'sine', .3, 90); t.line.g.visible = false; lay(xs(t.v), zs(t.v)); await apart(t.v ? .8 : .45);
            if (!t.v) { Q.forEach(q => { q.kill(); q.line.remove(); }); return; }
            bad++; miss++; await m.oops(); kin.forEach((r, i) => { if (places[i][0] * side > 0 || h) go(shakeNo(r)); }); await m.say(h ? O.lop4 : O.lop); await apart(0); lay(xs(null), zs(null)); if (h) await apart(.0, 60); t.kill(); t.line.remove(); Q.splice(Q.indexOf(t), 1); Q[0].line.g.visible = true; Q[0].cls('glow', true); await home(); await m.say(ask);
          }
        };
        await slash(false, O.cut); if (four) { await apart(0, 200); await slash(true, O.again); }
        go(stand(0, 13.2, D)); G.sfx('star'); spray(c0.x, 1, c0.z, 8); await m.good();
        const talk = go(m.say(four ? [O.four, O.four2] : [O.two, O.two2])); await Promise.all(parts.map(async (t, i) => { const a = places.findIndex(q => Math.sign(q[0]) === t.sx && (!four || Math.sign(q[1] - 5.5) === t.sz)), q = places[a]; t.a = a; const k = four ? .55 : .42; await Promise.all([t.o.move(D.x + q[0], .2, D.z + q[1] + 1.9, 900, 2.5), m.tween(900, u => { t.o.g.scale.setScalar(1 - (1 - k) * u); })]); G.sfx('pop'); })); await talk;
        const yum = go(m.say(O.yum)); kin.forEach(r => { r.anim = 'cheer'; }); for (const k of [.66, .33, .001]) { const v = parts.map(t => t.o.g.scale.x); await m.tween(300, u => parts.forEach((t, i) => t.o.g.scale.setScalar(v[i] + ((four ? .55 : .42) * k - v[i]) * u))); G.sfx('pop'); await m.nap(160); } await yum; parts.forEach(t => t.o.remove());
        // ăn hết sạch bánh: số 0 của be_add đứng lên giữa cái đĩa trống
        if (four) { const z = m.prop(p => digit(p, 0, 4.2), c0.x, .16, c0.z + .6, { shadow: false }); z.g.rotation.x = -.35; G.sfx('pop'); go(m.tween(500, u => z.g.scale.setScalar(.01 + .99 * u))); await m.say(O.zero); await m.nap(300); z.remove(); }
        board.remove(); dishes.forEach(d => d.remove()); m.unstage(); lock(); m.score(bad === 0);
      };

      const faces = kin => [...kin.map(r => ({ x: () => r.h.position.x, y: r.s * 2.1, z: () => r.h.position.z, k: r })), { x: () => P.x, y: 2, z: () => P.z }, { x: () => C.pal.x, y: 2.1, z: () => C.pal.z }];
      const crown = () => { m.carry({ build: rua }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35); };

      // bé chạy tới vuốt má Bọ Rùa thì chuyện buồn cười mới xảy ra
      const tickle = async () => { const t = await touch({ build: p => p.part(0, 1.6, 0, q => { for (const s of [-1, 1]) q.ball(s * .3, .2, 0, .42, '#ff4f7d', { seg: 10 }); q.cone(0, -.75, 0, .66, .85, '#ff4f7d', { seg: 12, rx: PI }); }, (g, u) => { g.scale.setScalar(1 + sin(u * 5) * .12); }) }, 3.4, 7.2, D); t.kill(); P.yaw = 0; };
      if (lv === 1) {
        await double(pick([1, 2, 2])); await land(0, 5.6); const kin = G.shuffle(['dog', 'cat', 'rabbit']).slice(0, 2).map((k, i) => friend(k, i * 8 - 4, 2, 1.1, D)); await ride(T.fly1, at(0, 5.6), 'park', '🍓'); await park(10.2, 1.4, -.5);
        const two = await more('park', kin); await share('park', two);
        // kết: Bọ Rùa hắt xì, chấm sô cô la bay lên đầu mọi người
        bum(at(-3.5, 6.8, D)); await Promise.all([stand(3.4, 12, D), park(0, 5, 0), ...kin.map((r, i) => move(r, at(i ? 6.4 : -6.4, 5, D), 700, 1))]); P.yaw = 0; cam(0, 5.4, 2.2, 16, .3, D); kin.forEach(r => { r.anim = 'idle'; }); await tickle(); await m.tween(900, u => { car.g.rotation.x = -.35 * u; st.open = u * .4; }); go(m.say(O.hx, '🐞')); st.fly = 1; car.g.rotation.x = .2; G.sfx('pop'); st.L.fill(false); st.R.fill(false);
        const hat = p => { p.ball(0, .12, 0, .62, CHOCO, { seg: 12, sy: .6 }); p.ball(-.2, .4, .3, .1, '#c08a66', { seg: 5 }); p.cyl(0, .02, 0, .8, .1, '#7d4a2f', { seg: 14 }); }; await Promise.all(faces(kin).map(async f => { const h = m.prop(hat, car.x, 1.6, car.z, { shadow: false }), y = f.k ? f.y + .25 : f.y + .3; await h.move(f.x(), y, f.z(), 900, 4); tick(() => h.g.position.set(f.x(), y + .14 + (f.k ? f.k.v.g.position.y + .12 : 0), f.z())); G.sfx('pop'); })); st.fly = 0; st.open = 0; car.g.rotation.x = 0; kin.forEach(r => { r.anim = 'cheer'; }); await m.say(T.hats); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .35);
      } else {
        const kin2 = lv === 2 ? ['dog', 'cat'] : G.shuffle(['dog', 'cat', 'rabbit', 'bear']), places = lv === 2 ? [[-7.8, 4.4], [7.8, 4.4]] : [[-8.2, .8], [8.2, .8], [-8.2, 7.6], [8.2, 7.6]];
        if (lv === 2) await writeNum(pick([1, 2, 3, 4, 5])); else await double(pick([3, 4, 4, 5]));
        lock(); await land(-6.8, 9, true);
        const tow = await addUp(pick(ADD[lv])); const kin = kin2.map((k, i) => friend(k, ...places[i], 1.05, D)); await ride(lv === 2 ? T.fly2 : T.fly3, at(0, 9.4), lv === 2 ? 'plaza' : 'beach', '🎂', tow);
        cam(0, 6, 1, 22, .6, D); go(stand(3, 12.6, D)); await Promise.all([park(9.4, 12.2, -.4), parkTow(tow, 0, -.2)]); await cutCake(lv === 2 ? 'plaza' : 'beach', pick(lv === 2 ? ['cake', 'cookie', 'melon'] : ['pizza', 'cake', 'cookie']), lv === 3, kin, places);
        bum(at(-3.5, 6.8, D)); await Promise.all([stand(3.4, 12.4, D), park(0, 5, 0), ...kin.map((r, i) => move(r, at([-6, 6, -9, 9][i], [5, 5, 4.4, 4.4][i], D), 700, 1))]); P.yaw = 0; cam(0, 4.8, 2.6, 18, .3, D); kin.forEach(r => { r.anim = 'idle'; }); await tickle();
        if (lv === 2) {
          // thổi nến mạnh quá, kem bay dính đầy mũi
          tow.g.userData.off = true; await m.tween(500, u => { st.open = u; }); const k = m.prop(p => { digit(p, st.age, 2.3); p.ball(0, 2.75, 0, .22, '#ff9f43', { seg: 8, sy: 1.6 }); p.ball(0, 2.7, .1, .13, '#fff3a0', { seg: 6, sy: 1.5 }); }, car.x, .3, car.z - .3, { shadow: false }); go(m.tween(600, u => k.g.scale.setScalar(.3 + .7 * u))); await k.move(car.x, 1.7, car.z - .3, 700, 1.6); await m.tween(300, u => { st.open = 1 - u; }); await m.say(O.happy); await m.tween(700, u => { car.g.scale.setScalar(1 + .18 * u); st.open = .5 * u; }); car.g.scale.setScalar(1); note(700, .5, 'sine', .1, 200); spray(car.x, 2, car.z, 12, ['#ffffff', '#ffd9e6'], 5);
          await Promise.all(faces(kin).map(async f => { const c = m.prop(p => { p.ball(0, 0, 0, .3, '#ffffff', { seg: 9 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .25, sin(i * 1.257) * .25, 0, .17, '#fff6e6', { seg: 6 }); }, car.x, 2, car.z, { shadow: false }), y = f.k ? f.y - .25 : 1.5, z = f.k ? .85 : .75; await c.move(f.x(), y, f.z() + z, 700, 1.6); tick(() => c.g.position.set(f.x(), y + (f.k ? f.k.v.g.position.y : 0), f.z() + z)); G.sfx('pop'); })); st.open = 0; kin.forEach(r => { r.anim = 'cheer'; }); await m.say(T.cream); crown();
        } else {
          // mũi ngứa là vì có bốn bé bọ rùa trốn dưới cánh
          await m.tween(900, u => { car.g.rotation.z = sin(u * PI * 8) * .1; st.open = u; }); go(m.say(O.hx, '🐞')); G.sfx('pop'); const baby = [0, 1, 2, 3].map(() => m.prop(p => bug(p, newBug(2)), car.x, 1.2, car.z, { s: .2, sr: .5 })); await Promise.all(baby.map(async (b, i) => { await m.nap(i * 260); G.sfx('pop'); go(m.tween(700, u => b.g.scale.setScalar(.2 + .3 * u))); await b.move(D.x + [-4.4, -1.5, 1.5, 4.4][i], 0, D.z + 9 + (i % 3 ? 1 : 0), 800, 3.4); }));
          tick(t => baby.forEach((b, i) => { b.g.position.y = .14 + Math.abs(sin(t * 5 + i)) * .6; })); st.open = 0; car.g.rotation.z = 0; kin.forEach(r => { r.anim = 'cheer'; }); await m.say(T.baby); crown();
        }
      }
      await m.nap(700);
    },
    lines: h => [...Object.values(T), ...Object.values(O), ...[2, 3].flatMap(l => STORY[l](h)), DOTS, NOW, ...[1, 2, 3, 4, 5].flatMap(n => [makeMore(n), ...doubled(n)]), ...EW.slice(1, 11).filter(w => !/seven|nine/.test(w)).map(w => EN(`That's ${w}.`)), ...Object.values(ADD).flat().flatMap(k => { const x = cut(k); return [many(x.t, x.a, '.'), moved(x), many(x.t, x.n, '!'), sum(x)]; }), ...Object.values(MORE).flat().map(EN), ...[1, 2, 3, 4, 5].flatMap(n => [write(n), which(n), many(HERD[n], n, '!'), `Số ${VN[n]}.`])] });
})();

