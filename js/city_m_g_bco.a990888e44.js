// Nhiệm vụ Bean: Bác sĩ của Teddy khổng lồ (thay be_body, be_feel, be_need, be_sense, be_size). Tìm Teddy buồn, cho uống nước…
// Teddy bông thấm nước phồng to như ngôi nhà rồi đi mất! Con lần theo dấu chân ướt, trèo lên người Teddy, chạm mũi, tai, bụng: Teddy nhột quá, phun nước lên trời rồi bé lại.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', FUR = '#dd9650', PALE = '#fbe0b8', WHITE = '#ffffff', AQUA = '#45b3f7', pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- kho câu của năm trò cũ, giữ nguyên từng chữ
  const FEEL = { happy: 'Teddy đang vui.', sad: 'Teddy đang buồn.', angry: 'Teddy đang giận.', sleepy: 'Teddy đang buồn ngủ.', scared: 'Teddy đang sợ.' };
  const BODY = { nose: 'Cái mũi', ears: 'Đôi tai', tummy: 'Cái bụng', feet: 'Bàn chân', hands: 'Bàn tay', eyes: 'Đôi mắt', mouth: 'Cái miệng' }, ONE = { nose: 1, tummy: 1, mouth: 1 };
  const NEED = {
    water: ["I'm thirsty.", 'Teddy khát nước.', 'Drink some water!', 'Mình uống nước.', 'water', 'Nước'], soap: ['My hands are dirty.', 'Tay Teddy bẩn rồi.', 'Wash your hands!', 'Mình rửa tay bằng xà phòng.', 'soap', 'Xà phòng'],
    bed: ["I'm sleepy.", 'Teddy buồn ngủ rồi.', 'Time for bed!', 'Mình lên giường đi ngủ.', 'a bed', 'Cái giường'], umbrella: ["It's raining.", 'Trời mưa rồi.', 'Take an umbrella!', 'Mình che dù.', 'an umbrella', 'Cái dù'],
    toothbrush: ['My teeth are dirty.', 'Răng Teddy bẩn rồi.', 'Brush your teeth!', 'Mình đánh răng bằng bàn chải.', 'a toothbrush', 'Bàn chải đánh răng'], bread: ["I'm hungry.", 'Teddy đói bụng rồi.', 'Eat some bread!', 'Mình ăn bánh mì.', 'bread', 'Bánh mì'],
  };
  const PAIR = {   // câu hỏi, câu khen, tiếng Việt
    big: ['Which one is big?', 'It is big!', 'To!'], small: ['', 'It is small!', 'Nhỏ!'], long: ['Which one is long?', 'It is long!', 'Dài!'], short: ['', 'It is short!', 'Ngắn!'], more: ['Which one has more?', 'It has more!', 'Nhiều hơn!'], fewer: ['', 'It has fewer!', 'Ít hơn!'],
    soft: ['Which one is soft?', 'It is soft!', 'Mềm!'], hard: ['', 'It is hard!', 'Cứng!'], nice: ['Which one smells nice?', 'It smells nice!', 'Thơm!'], yucky: ['', 'It is stinky!', 'Hôi quá!'], light: ['Which one is light?', 'It is light!', 'Nhẹ!'], heavy: ['', 'It is heavy!', 'Nặng!'],
  };
  const T = {
    touch: 'Teddy muốn chơi với con. Con nghe rồi chạm vào Teddy nhé.', haha: EN('Ha ha! That tickles!'), hug: EN('Big hug, Teddy!'), end: 'Bean biết chăm bạn giỏi quá!',
    swell: 'Ôi! Teddy uống nhiều nước quá, phồng to đùng rồi!', trail: 'Dấu chân ướt của Teddy kìa! Con đi theo nhé.',
  };
  const told = k => [EN(PAIR[k][1]), PAIR[k][2]], isBody = k => [EN(`${ONE[k] ? 'That is' : 'Those are'} my ${k}.`), BODY[k] + '.'], myBody = k => [EN(`My ${k}!`), BODY[k] + '!'], isFeel = k => [EN(`This Teddy is ${k}.`), FEEL[k]], isNeed = k => [EN(`That's ${NEED[k][4]}.`), NEED[k][5] + '.'];

  // ---------- Teddy đứng, cao 3,2, mặt quay về nam. face: happy sad angry sleepy scared; o.mud: tay lấm bùn, o.teeth: răng bẩn
  const arc = (p, x, y, z, w, up, r, c, n = 7) => { for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1; p.ball(x + u * w, y + (up ? 1 : -1) * u * u * w * .55, z - Math.abs(u) * w * .3, r, c, { seg: 6 }); } };
  const bearBody = (p, face, o = {}) => {
    const F = face === 'angry' ? '#ea6a3c' : FUR, scared = face === 'scared';
    for (const s of [-1, 1]) {
      p.ball(s * .44, .4, 0, .4, F, { seg: 12 }); p.ball(s * .46, .26, .34, .34, F, { seg: 12, sy: .8 }); p.ball(s * .46, .28, .6, .21, PALE, { seg: 9, sz: .5 });
      const [ax, ay, az] = scared ? [.72, 1.86, .62] : [1.02, .98, .3]; p.ball(s * .82, scared ? 1.45 : 1.28, .14, .27, F, { seg: 10, sy: 1.6, rz: s * (scared ? -.2 : .6) }); p.ball(s * ax, ay, az, .27, o.mud ? '#6b4428' : F, { seg: 10 }); if (o.mud) for (let i = 0; i < 3; i++) p.ball(s * (ax + (i - 1) * .16), ay - .24, az + .14, .1, '#573419', { seg: 6 });
      p.ball(s * .66, 2.92, -.04, .35, F, { seg: 12, sz: .6 }); p.ball(s * .66, 2.92, .12, .21, '#ffb9a0', { seg: 9, sz: .5 }); p.ball(s * .56, 2.08, .58, .15, '#ff8f9f', { seg: 8, sz: .5 });
    }
    p.ball(0, 1.08, 0, .8, F, { seg: 18, sz: .92 }); p.ball(0, 1.03, .28, .58, PALE, { seg: 14 }); p.ball(0, 2.3, 0, .86, F, { seg: 22, sy: .95 }); p.cyl(0, 1.56, 0, .62, .2, '#3f7fe8', { seg: 16, r2: .55 });
    p.ball(0, 2.04, .62, .38, PALE, { seg: 14, sy: .78 }); p.ball(0, 2.22, .95, .15, INK, { seg: 10, sy: .75 });
    for (const s of [-1, 1]) {
      const x = s * .33, y = 2.5, z = .76;
      if (face === 'sleepy') arc(p, x, y - .04, z + .02, .16, true, .045, INK); else if (scared) { p.ball(x, y + .06, z - .04, .27, WHITE, { seg: 12, sz: .6 }); p.ball(x, y + .06, z + .12, .09, INK, { seg: 8 }); } else { p.ball(x, y, z, .13, INK, { seg: 10 }); p.ball(x + .04, y + .05, z + .1, .045, WHITE, { seg: 5 }); }
      if (face === 'sad') p.box(x, y + .22, z - .02, .34, .09, .09, INK, { rz: -s * .5, flat: 1 }); if (face === 'angry') p.box(x, y + .12, z + .06, .42, .13, .1, INK, { rz: s * .5, flat: 1 });
    }
    if (o.teeth) { p.soft(0, 1.66, .84, .6, .32, .18, '#a8434f', { b: .08 }); for (let i = -2; i < 3; i++) p.box(i * .11, 1.71, .91, .095, .2, .08, i % 2 ? '#8f7a2c' : '#d8c04a', { flat: 1 }); }
    else if (face === 'happy') { p.ball(0, 1.84, .82, .22, '#a8323f', { seg: 12, sy: .85, sz: .7 }); p.ball(0, 1.76, .93, .11, '#ff8f9f', { seg: 8, sy: .6 }); } else if (scared) p.ball(0, 1.82, .84, .2, '#7a2433', { seg: 10, sy: 1.15, sz: .6 }); else if (face === 'sleepy') p.ball(0, 1.83, .92, .08, '#a8323f', { seg: 8 }); else arc(p, 0, 1.86, .96, .19, false, .045, '#8a2433');
    if (face === 'sleepy') { p.cyl(0, 2.88, -.02, .66, .2, WHITE, { seg: 18, r2: .62 }); p.cyl(0, 3.02, -.02, .58, .5, '#6a5af0', { seg: 16, r2: .26, rz: -.2 }); p.cyl(.14, 3.4, -.02, .3, .5, '#6a5af0', { seg: 12, r2: .05, rz: -1 }); p.ball(.66, 3.62, -.02, .17, WHITE, { seg: 9 }); }
  };
  const SWAY = {
    happy: (g, t) => { g.position.y = Math.abs(sin(t * 4)) * .32; g.rotation.z = sin(t * 4) * .06; }, sad: (g, t) => { g.rotation.x = .1; g.rotation.z = sin(t * 1.4) * .05; }, sleepy: (g, t) => { g.rotation.z = sin(t * 1.1) * .13; },
    angry: (g, t) => { g.position.y = Math.max(0, sin(t * 9)) * .12; g.rotation.y = sin(t * 4.5) * .16; }, scared: (g, t) => { g.position.x = sin(t * 38) * .05; },
  };
  const teddy = (p, face, o) => {
    p.part(0, 0, 0, q => bearBody(q, face, o), SWAY[face]);
    if (face === 'sad') for (const s of [-1, 1]) p.part(s * .42, 2.2, .95, q => { q.ball(0, 0, 0, .17, '#3fa9ff', { seg: 8 }); q.cone(0, .08, 0, .13, .34, '#3fa9ff', { seg: 8 }); }, (g, t) => { const u = (t * .7 + (s > 0 ? .5 : 0)) % 1; g.position.y = 2.25 - u * 1.5; g.scale.setScalar(Math.min(1, u * 5)); });
    if (face === 'angry') for (const s of [-1, 1]) p.part(s * .95, 3.2, 0, q => { q.ball(0, 0, 0, .28, WHITE, { seg: 8 }); q.ball(s * .22, .16, 0, .2, WHITE, { seg: 7 }); }, (g, t) => { const u = (t * 1.3 + (s > 0 ? .5 : 0)) % 1; g.position.y = 3.05 + u * .8; g.scale.setScalar(.3 + u); });
    if (face === 'sleepy') p.part(1.3, 3.2, .1, q => { for (const [x, y, s] of [[0, 0, .75], [.6, .75, 1.05]]) { q.box(x, y, 0, .5 * s, .14 * s, .1, '#5a49e0', { flat: 1 }); q.box(x, y + .46 * s, 0, .5 * s, .14 * s, .1, '#5a49e0', { flat: 1 }); q.box(x - .17 * s, y + .06 * s, 0, .14 * s, .55 * s, .1, '#5a49e0', { rz: -.65, flat: 1 }); } }, (g, t) => { g.position.y = 3.05 + sin(t * 2) * .18; });
  };

  // ---------- Teddy khổng lồ nằm ngửa trên cỏ: gốc ở giữa bụng, đầu phía bắc. Bé đi được lên người (HUMP: hình bầu dục để tính độ cao)
  const HUMP = [[0, 0, .4, 3.4, 1.75, 3.2], [0, 0, -4.8, 3, 1.85, 2.9], [0, 1, -3.5, 1.35, 1.05, 1.3]]; for (const s of [-1, 1]) HUMP.push([s * 2.6, 0, -7.1, 1.35, 1.1, 1.3], [s * 5, 0, -.6, 1.2, 1.1, 1.2], [s * 4, 0, -1.2, 1.5, .95, 1], [s * 2.4, 0, 3.6, 1.4, 1.2, 1.7], [s * 2.6, 0, 5, 1.45, 1.4, 1.35]);
  const high = (x, z) => { let h = 0; for (const [a, b, c, rx, ry, rz] of HUMP) { const d = 1 - ((x - a) / rx) ** 2 - ((z - c) / rz) ** 2; if (d > 0) h = Math.max(h, b + ry * Math.sqrt(d)); } return h; };
  const SPOT = { nose: [[0, -3.85, .95]], ears: [[-2.6, -7.1, 1.55, .55], [2.6, -7.1, 1.55, .55]], tummy: [[0, .5, 2.2]], feet: [[-2.6, 5, 1.65, .7], [2.6, 5, 1.65, .7]], hands: [[-5, -.6, 1.4, .55], [5, -.6, 1.4, .55]], eyes: [[-1.3, -5.05, .8], [1.3, -5.05, .8]], mouth: [[0, -2.7, .85]] };
  const giant = (p, st) => {
    const O = { seg: 20 }; p.ball(0, 0, .4, 3.4, FUR, { seg: 26, ry2: 1.75, sz: .94 });
    p.part(0, 0, .5, q => q.ball(0, .6, 0, 2.65, PALE, { seg: 22, ry2: 1.36, sz: .96 }), (g, t) => { g.scale.y = 1 + sin(t * (st.fun ? 22 : 2)) * (st.fun ? .07 : .035); });
    p.ball(0, 0, -4.8, 3, FUR, { seg: 26, ry2: 1.85, sz: .966 }); p.ball(0, 1, -3.5, 1.35, PALE, { ...O, ry2: 1.05, sz: .96 }); p.ball(0, 1.95, -3.85, .6, INK, { seg: 16, ry2: .45, sz: .75 }); p.ball(-.16, 2.33, -3.9, .15, WHITE, { seg: 7, sy: .5 });
    p.soft(0, .2, -1.95, 4.2, 1.35, .75, '#3f7fe8', { b: .35 });
    for (const s of [-1, 1]) {
      p.ball(s * 2.6, 0, -7.1, 1.35, FUR, { ...O, ry2: 1.1 }); p.ball(s * 2.6, .55, -7, .88, '#ffb9a0', { seg: 14, ry2: .66 }); p.ball(s * 4, 0, -1.2, 1.5, FUR, { seg: 14, ry2: .95, sz: .7, ry: -s * .3 }); p.ball(s * 5, 0, -.6, 1.2, FUR, { seg: 16, ry2: 1.1 }); p.ball(s * 5.05, .62, -.5, .72, PALE, { seg: 12, ry2: .56 });
      p.ball(s * 2.4, 0, 3.6, 1.4, FUR, { seg: 16, ry2: 1.2, sz: 1.2 }); p.ball(s * 2.6, 0, 5, 1.45, FUR, { ...O, ry2: 1.4 }); p.ball(s * 2.6, .72, 5.4, .85, PALE, { seg: 14, ry2: .66 }); for (let i = -1; i < 2; i++) p.ball(s * 2.6 + i * .56, 1.08, 4.42 + Math.abs(i) * .14, .28, '#ff9f8a', { seg: 9 });
      p.ball(s * 2.05, 1.05, -3.9, .5, '#ff8f9f', { seg: 10, sy: .6 });
      p.part(s * 1.3, 1.66, -5.05, q => { q.ball(0, 0, 0, .5, INK, { seg: 14, sy: .7 }); q.ball(.15, .3, -.08, .17, WHITE, { seg: 7 }); }, g => { g.scale.z = st.fun ? .22 : 1; });
    }
    p.part(0, 1.55, -2.72, q => { q.ball(0, 0, 0, .62, '#a8323f', { seg: 14, sy: .6, sz: .55 }); q.ball(0, .2, .1, .34, '#ff8f9f', { seg: 10, sy: .6, sz: .6 }); }, (g, t) => { const k = st.fun ? 1.3 + sin(t * 20) * .25 : .8; g.scale.set(k, k, k); });
  };

  // ---------- đồ vật
  const drop = (p, x, y, z, r, c) => { p.ball(x, y, z, r, c, { seg: 9, flat: 1 }); p.cone(x, y + r * .45, z, r * .85, r * 1.9, c, { seg: 9, flat: 1 }); };
  const glass = p => { p.cyl(0, 0, 0, .72, 1.55, AQUA, { seg: 18, r2: .9, top: '#7fd0ff' }); p.cyl(0, 1.55, 0, .9, .45, '#e4f6ff', { seg: 18, r2: .96, open: 1 }); p.cyl(0, 1.5, 0, .88, .08, '#b8e8ff', { seg: 18, flat: 1 }); p.cyl(.25, 1.4, 0, .1, 1.3, '#ff5d6e', { seg: 8, rz: -.25 }); drop(p, 0, .72, .84, .24, WHITE); };
  const straw = L => p => { const n = Math.round(L / .45); for (let i = 0; i < n; i++) p.cyl(-L / 2 + (i + 1) * L / n, .55, 0, .27, L / n, i % 2 ? WHITE : '#ff4d5e', { seg: 12, rz: PI / 2, flat: 1 }); for (const s of [-1, 1]) p.box(s * L * .36, 0, 0, .28, .3, .9, '#c98a4b'); };
  const tray = n => p => { p.soft(0, .1, 0, 3.7, .24, 2.5, '#ffcf4a', { b: .1 }); p.box(0, 0, 0, 3.2, .14, 2, '#d99a2b'); for (let i = 0; i < n; i++) p.at(n === 1 ? 0 : (i % 3 - 1) * 1.15, .34, n === 1 ? 0 : i < 3 ? -.6 : .62, 0, glass, .55); };
  const THING = {
    water: p => p.at(0, 0, 0, 0, glass, 1.15),
    soap: p => { p.soft(0, .15, 0, 2.3, 1, 1.4, '#ff8fc0', { b: .4 }); p.ball(0, 1.14, 0, .7, '#ffb8d8', { seg: 12, sy: .16, sz: .6 }); for (const [x, y, z, r] of [[-.9, 1.35, .2, .42], [-.35, 1.6, -.1, .32], [.85, 1.3, .1, .36], [.5, 1.75, 0, .24], [-1.2, .4, .5, .36], [1.15, .4, .5, .4]]) { p.ball(x, y, z, r, '#e6f8ff', { seg: 10 }); p.ball(x - r * .3, y + r * .4, z + r * .75, r * .2, WHITE, { seg: 5 }); } },
    bed: p => { for (const s of [-1, 1]) for (const z of [-1.2, 1.2]) p.cyl(s * 1.1, 0, z, .13, z < 0 ? 2 : .9, '#c9712c', { seg: 8 }); p.soft(0, .55, -1.2, 2.2, 1.35, .18, '#f0a04b', { b: .08 }); p.soft(0, .3, 0, 2.2, .45, 2.5, WHITE, { b: .15 }); p.soft(0, .66, -.75, 1.5, .34, .7, '#a9d8ff', { b: .15 }); p.soft(0, .4, .45, 2.3, .46, 1.6, '#ff6f8f', { b: .15 }); p.box(0, .8, -.3, 2.26, .09, .3, '#ffd0dc'); },
    umbrella: p => { p.cyl(0, .1, 0, .08, 2.4, '#8a5a34', { seg: 8 }); p.raw(new p.T.TorusGeometry(.26, .08, 6, 10, PI), .26, .14, 0, 1, 1, 1, '#8a5a34', { rz: PI }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.raw(new p.T.ConeGeometry(1.75, 1, 1, 1, true, a, PI / 4).translate(0, .5, 0), 0, 1.75, 0, 1, 1, 1, i % 2 ? '#ffd23f' : '#ff3f55', { flat: 1 }); p.raw(new p.T.ConeGeometry(1.74, .98, 1, 1, true, a, PI / 4).scale(1, 1, 1), 0, 2.24, 0, -1, 1, 1, '#c22f43', { flat: 1 }); p.ball(sin(a) * 1.7, 1.76, cos(a) * 1.7, .1, WHITE, { seg: 6 }); } p.ball(0, 2.8, 0, .15, '#ffd23f', { seg: 8 }); },
    toothbrush: p => { p.soft(0, 0, 0, .42, 2.9, .3, '#38b6a0', { b: .13 }); p.soft(0, 1.95, 0, .56, 1, .34, '#38b6a0', { b: .13 }); for (let i = 0; i < 4; i++) for (const x of [-.14, .14]) p.cyl(x, 2.08 + i * .22, .12, .1, .55, i % 2 ? '#8fd3ff' : WHITE, { seg: 6, rx: PI / 2 }); for (let i = 0; i < 4; i++) p.ball(0, 2.06 + i * .24, .74, .18, i % 2 ? '#ff8fab' : WHITE, { seg: 8 }); },
    bread: p => { p.soft(0, .1, 0, 2.5, 1.1, 1.4, '#d98f45', { b: .3 }); for (let i = -1; i < 2; i++) p.ball(i * .75, 1.15, 0, .62, '#c9772f', { seg: 12, sy: .75, sz: 1.05 }); for (let i = -1; i < 2; i++) p.box(i * .75, 1.52, 0, .12, .12, .95, '#ffe2ab', { ry: .5 }); },
    big: p => p.at(0, 0, 0, 0, glass, 1.55), small: p => p.at(0, 0, 0, 0, glass, .5), long: straw(6), short: straw(1.5), more: tray(6), fewer: tray(1),
    soft: p => { p.soft(0, .1, 0, 2.8, 1.35, 2, '#8fc4ff', { b: .62 }); p.ball(0, .78, 0, 1.2, '#a9d2ff', { seg: 16, sy: .72, sz: .9 }); for (const s of [-1, 1]) for (const z of [-1, 1]) p.ball(s * 1.42, .5, z * .95, .22, '#ffd23f', { seg: 8 }); for (let i = -1; i < 2; i++) p.ball(i * .6, 1.2 - Math.abs(i) * .2, .82, .15, WHITE, { seg: 7, sz: .5 }); },
    hard: p => { const g = new p.T.DodecahedronGeometry(1, 0); p.raw(g, 0, .85, 0, 1.45, 1.05, 1.15, '#8d8c9c', { ry: .4, top: '#c9c8d4' }); p.raw(g, 1.25, .4, .4, .6, .5, .55, '#7c7b8c', { ry: 1, top: '#b4b3c2' }); p.raw(g, -1.2, .35, .5, .5, .42, .5, '#9a99a8', { ry: 2 }); },
    nice: p => { p.cyl(0, 0, 0, .12, 1.6, '#4aa84e', { seg: 8 }); for (const s of [-1, 1]) p.ball(s * .5, .6, 0, .5, '#5cc54a', { seg: 9, sy: .35, sz: .6, rz: s * .5 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(sin(a) * .74, 2.05 + cos(a) * .74, 0, .45, i % 2 ? '#ff7ab0' : '#ff9cc6', { seg: 10, sz: .45 }); } p.ball(0, 2.05, .16, .46, '#ffd23f', { seg: 12, sz: .6 }); for (const s of [-1, 1]) p.ball(s * .15, 2.12, .42, .06, INK, { seg: 6 }); arc(p, 0, 1.92, .44, .14, true, .035, INK, 5); },
    yucky: p => { p.soft(-.25, .55, 0, .95, 1.7, .75, '#8fa84a', { b: .28 }); p.soft(.3, .1, 0, 2, .85, .85, '#8fa84a', { b: .36 }); p.soft(-.25, 2, 0, 1.12, .42, .9, '#fff3df', { b: .14 }); p.ball(1.05, .5, .1, .42, '#6e8434', { seg: 10 }); p.box(-.25, 1.3, .36, .96, .2, .06, '#6e8434'); for (const x of [-.75, .1, 1.2]) for (let i = 0; i < 7; i++) p.ball(x + sin(i * 1.1) * .15, (x > 1 ? 1.3 : 2.7) + i * .15, 0, .085, '#a4c23a', { seg: 6, flat: 1 }); },
    light: p => { for (let i = 0; i < 13; i++) { const u = i / 12, w = sin(PI * (.12 + u * .85)) * .62; p.ball(.3 * sin(u * 2.4), .75 + u * 2.1, 0, .3, i % 2 ? '#ff9cc6' : '#ffb8d6', { seg: 9, ry2: .2, sz: .3, rz: 0 }); for (const s of [-1, 1]) p.ball(.3 * sin(u * 2.4) + s * w * .55, .8 + u * 2.1, 0, .34 * (w + .25), i % 2 ? '#ff86ba' : '#ffaed2', { seg: 8, sy: .5, sz: .25, rz: s * .7 }); } p.cyl(0, 0, 0, .07, .95, WHITE, { seg: 6 }); for (let i = 0; i < 10; i++) p.ball(.3 * sin(i / 10 * 2.4), .75 + i * .21, .1, .065, WHITE, { seg: 5 }); },
    heavy: p => { const c = '#8fa8d2'; for (const s of [-1, 1]) for (const z of [-.45, .5]) { p.cyl(s * .6, 0, z, .36, .8, c, { seg: 10 }); p.ball(s * .6, .12, z + .3, .12, WHITE, { seg: 6 }); } p.ball(0, 1.4, -.1, 1.2, c, { seg: 16, sy: .85, sz: 1.05 }); p.ball(0, 2.4, .5, .95, c, { seg: 16 }); for (const s of [-1, 1]) { p.ball(s * 1.25, 2.45, .2, .85, c, { seg: 12, sz: .2, ry: -s * .3 }); p.ball(s * 1.27, 2.42, .36, .58, '#ffb9c9', { seg: 10, sz: .14, ry: -s * .3 }); p.ball(s * .38, 2.62, 1.34, .12, INK, { seg: 8 }); } [[2.2, 1.45, .32], [1.88, 1.68, .29], [1.55, 1.86, .27], [1.28, 2.1, .25], [1.35, 2.38, .23]].forEach(([y, z, r]) => p.ball(0, y, z, r, c, { seg: 9 })); },
  };
  const paw = p => { p.disc(0, .3, .95, '#3aa6f0', .09, { seg: 14 }); p.disc(-.2, .1, .4, '#8fd6ff', .11, { seg: 10 }); for (let i = -1; i < 2; i++) p.disc(i * .85, -1.05 + Math.abs(i) * .25, .4, '#3aa6f0', .09, { seg: 10 }); };
  const bloom = (p, x, z, s, c) => p.at(x, 0, z, 0, q => { q.cyl(0, 0, 0, .09, 1, '#4aa84e', { seg: 5 }); for (let i = 0; i < 5; i++) q.ball(sin(i * 1.257) * .32, 1.1, cos(i * 1.257) * .32, .27, c, { seg: 7, sy: .5 }); q.ball(0, 1.2, 0, .22, '#ffd23f', { seg: 7 }); }, s);

  // mức: [mặt được tìm, số Teddy], đồ uống, phần cơ thể, món cuối
  C.mission({ id: 'g_bco', thay: ['be_body', 'be_feel', 'be_need', 'be_sense', 'be_size'], kid: 'bean', area: 'en', skill: 'en.be_cothe', title: 'Teddy khổng lồ', icon: '🧸', giver: 'nhospital', levels: 3, total: [4, 5, 5],
    story: h => [`${h} ơi, hôm nay con làm bác sĩ của Teddy nhé!`], end: T.end,
    steps: async (m, lv) => {
      const P = C.player, H = C.blocks.hospital, K = C.blocks.park, at = (x, z, b) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk', TED = '🧸';
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); C.pal.spot = null; while (P.frozen) C.freeze(false); }, cam = (x, z, b, dist, y = 2.2, pitch = .42) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), bum = (x, z, b) => { C.pal.spot = at(x, z, b); };
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, doc = C.who('nhospital');
      m.clean(() => { C.pal.spot = null; if (doc && doc.home) { doc.x = doc.home.x; doc.z = doc.home.z; doc.yaw = doc.home.yaw; } });
      const put = (f, x, z, b, o = {}) => { const q = at(x, z, b); return m.prop(f, q.x, o.y || 0, q.z, o); }, back = f => p => p.at(0, 0, -2.3, 0, f), hop = async (r, x, z, b, n = 2, h = 1.2) => { const q = at(x, z, b), a = r.x, c = r.z; for (let i = 1; i <= n; i++) { await r.move(a + (q.x - a) * i / n, 0, c + (q.z - c) * i / n, 380, h); G.sfx('pop'); } };

      // bé leo lên người Teddy khổng lồ: nâng hình bé theo độ cao chỗ đang đứng; up: bị tung lên trời
      let big = null, k = 1, lift = 0, up = 0; const st = {}; const tick = (t, dt) => {
        const a = C.hero.a.root, h = big ? high((P.x - big.x) / k, (P.z - big.z) / k) * k : 0; lift += (h - lift) * Math.min(1, dt * 12); if (big || up || lift > .01) { a.position.y += lift + up; if (P.held) P.held.position.y += lift + up; }
        if (big) { big.g.position.x = big.x + (st.fun ? sin(t * 34) * .09 : 0); big.g.rotation.y = st.fun ? sin(t * 9) * .03 : 0; }
      }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      // vòi nước: n giọt bắn lên rồi rơi xuống
      const spray = (x, y, z, n, power, far) => { let t0 = 0; const r = m.prop(p => { for (let i = 0; i < n; i++) { const a = i * 2.4, v = far * (.35 + (i % 5) * .16), e = power * (.8 + (i % 4) * .09), w = (i % 6) * .11; p.part(0, 0, 0, q => drop(q, 0, 0, 0, .2 + (i % 3) * .09, i % 3 ? AQUA : '#9fe0ff'), (g, t) => { t0 = t0 || t; const u = t - t0 - w; g.visible = u > 0 && u < 2; g.position.set(cos(a) * v * u, e * u - 8 * u * u, sin(a) * v * u); if (g.position.y + y < 0) g.visible = false; }); } }, x, y, z, { shadow: false }); note(300, .5, 'sine', .14, 900); m.nap(2600).then(() => r.remove()).catch(() => {}); };
      const garden = (n, seed) => { const g = put(p => { for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, s = i % 2 ? 1 : -1; bloom(p, s * (7.6 + (i % 3) * 1.4), -5.5 + ((i * 37 + seed * 11) % 12), .85 + (i % 3) * .2, ['#ff6fa5', '#ffffff', '#b48cff', '#ff9f43'][(i + seed) % 4], a); } }, 0, 7, K, { shadow: false }); g.g.scale.y = .01; m.tween(900, u => { g.g.scale.y = .01 + .99 * u; }).catch(() => {}); };

      // câu chọn: đồ vật đứng sau bệ để không bị che
      const choose = (key, label, opts, ask, tell, o = {}) => m.choose({ key, label, options: opts.map((x, i) => ({ ok: i === 0, k: x[0], color: WHITE, build: back(x[1]) })), gap: opts.length > 2 ? 5.6 : 7, shot: { dist: 14, pitch: .42, y: 2.3 }, ask, explain: x => tell(x.k), ...o });
      // chọn đúng rồi thì món trái nghĩa nhảy lên và được gọi tên: con nghe đủ cả cặp từ (to, nhỏ; nhẹ, nặng…)
      let hopper = null; const jig = x => p => p.part(0, 0, 0, q => THING[x](q), (g, t) => { g.position.y = hopper === x ? Math.abs(sin(t * 6)) * .7 : 0; });
      const both = async (a, b) => { await m.say(told(a), TED); hopper = b; await m.say(EN(PAIR[b][1]), TED); hopper = null; };
      const pair = (a, b, ask, o) => choose(a, PAIR[a][1].replace('!', ''), [[a, jig(a)], [b, jig(b)]], ask || (() => m.say(EN(PAIR[a][0]), TED)), told, { after: () => both(a, b), ...o });
      const fly = async (f, r, s = .5, h = 1.6) => { const c = m.prop(f, P.x, .3, P.z - 2, { shadow: false }); G.sfx('star'); await Promise.all([c.move(r.x, h, r.z + 1.2, 900, 2), m.tween(900, u => c.g.scale.setScalar(1 - (1 - s) * u))]); return c; };

      // ===== hồi 1: bạn Teddy nào buồn? (be_feel)
      const want = lv === 1 ? 'sad' : lv === 2 ? pick(['angry', 'sleepy']) : 'scared', others = lv === 1 ? ['happy'] : lv === 2 ? ['happy', 'sad'] : ['happy', pick(['sleepy', 'angry'])], n = others.length + 1, gap = n > 2 ? 5.6 : 7;
      await choose('feel-' + want, `Teddy is ${want}`, [want, ...others].map(f => [f, p => teddy(p, f)]), () => m.say(EN(`Where is ${want} Teddy?`)), isFeel, { gap, skill: 'kn.be_camxuc', after: [EN(`Teddy is ${want}.`), FEEL[want]] });
      lock(); const slot = (Math.round((P.x - H.x) / gap + (n - 1) / 2) - (n - 1) / 2) * gap; let ted = put(p => teddy(p, want), slot, 2.2, H); bum(-9, 7, H); cam(0, 3, H, 17); await hop(ted, 0, .4, H);

      // ===== hồi 2: Teddy khát nước (be_need), chọn cốc to, ống hút dài, khay nhiều cốc (be_size)
      const sz = lv === 1 ? 'water' : lv === 2 ? pick(['big', 'long']) : 'more';
      if (lv === 1) await choose('need-water', "I'm thirsty (nước)", [['water', THING.water], ...[pick(['soap', 'bed', 'toothbrush'])].map(x => [x, THING[x]])], () => m.say([EN(NEED.water[0]), NEED.water[1]], TED), isNeed, { skill: 'kn.be_tuphucvu', after: [EN(NEED.water[2]), NEED.water[3]] });
      else { const ask = again => m.say([...(again ? [] : [EN(NEED.water[0])]), EN(PAIR[sz][0])], TED); await pair(sz, { big: 'small', long: 'short', more: 'fewer' }[sz], ask, { skill: 'toan.be_sosanh' }); }

      // uống ừng ực rồi phồng to như ngôi nhà, đi mất để lại dấu chân ướt
      lock(); bum(-9, 9, H); cam(0, 1, H, 15); let tub = null; if (sz === 'long') { tub = put(p => { p.cyl(0, 0, 0, 1.5, .9, '#ff9f43', { seg: 20, r2: 1.7 }); p.cyl(0, .82, 0, 1.55, .1, AQUA, { seg: 20, flat: 1 }); }, 0, 3, H, { sr: 1.6 }); }
      await Promise.all([stand(4.2, 5.6, H), (async () => { const c = await fly(THING[sz], ted, sz === 'more' ? .8 : .7, sz === 'long' ? 1.2 : .9); if (sz === 'long') await m.tween(300, u => { c.g.rotation.z = u * 1.2; }); for (let i = 0; i < 4; i++) { note(200 + i * 60, .22, 'sine', .2, 120 + i * 60); await m.tween(260, u => { const w = 1 + i * .1 + .1 * u; ted.g.scale.set(w * 1.06, w, w * 1.06); c.g.scale.multiplyScalar(.965); }); await m.nap(120); } c.remove(); })()]); P.yaw = -2.2;
      const fat = put(p => teddy(p, 'happy'), 0, .4, H, { s: 1.4, sr: 1.5 }); ted.remove(); if (tub) tub.remove(); cam(0, -1, H, 34, 5, .3); note(110, 1.3, 'sine', .25, 520);
      const said = m.say(T.swell); said.catch(() => {}); await m.tween(1700, u => { const w = 1.4 + 1.9 * u; fat.g.scale.set(w * (1 + sin(u * 26) * .07), w * (1 - sin(u * 26) * .05), w * (1 + sin(u * 26) * .07)); fat.g.position.z = H.z + .4 - 2.4 * u; }); fat.z = H.z - 2; fat.g.scale.setScalar(3.3); G.sfx('star'); await said;
      const ka = at(-8.8, 13, K), way = C.path(H.x + 4, H.z + 9, ka.x, ka.z), prints = []; { let left = 2, side = 1; const pts = [{ x: H.x + 4, z: H.z + 9 }, ...way.slice(1)]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.z - a.z), yaw = Math.atan2(b.x - a.x, b.z - a.z); let d = left; for (; d < L; d += 3.4) { side = -side; prints.push([a.x + (b.x - a.x) * d / L + cos(yaw) * side * 1.1, a.z + (b.z - a.z) * d / L - sin(yaw) * side * 1.1, yaw + PI]); } left = d - L; } }
      m.prop(p => prints.forEach(([x, z, y]) => p.at(x - H.x, .06, z - H.z, y, paw)), H.x, 0, H.z, { shadow: false }); fat.g.rotation.y = 1.3; for (const x of [9, 19, 31]) { await fat.move(H.x + x, 0, H.z + 2, 480, 3); note(70, .3, 'sine', .3, 45); } fat.remove();

      // ===== hồi 3: theo dấu chân tới công viên, Teddy khổng lồ nằm trên cỏ (be_body)
      big = m.prop(p => giant(p, st), K.x, 0, K.z + 7, { shadow: false }); free(); await m.go(ka, { say: T.trail, icon: '🐾' });
      const field = { ...at(0, 6.8, K), y: 1, yaw: 0, dist: 22, pitch: .92 }, wide = () => { bum(9.5, 13.6, K); };
      lock(); wide(); m.shot({ ...field, dist: 25, pitch: .7 }); await m.nap(900); if (lv === 1) await m.say(T.touch); else { st.fun = 1; note(420, .3, 'triangle', .16, 700); await m.nap(700); st.fun = 0; }
      const POOL = { 1: ['nose', 'ears', 'feet'], 2: ['nose', 'ears', 'feet', 'hands'], 3: ['eyes', 'mouth'] }[lv], CLASH = { nose: ['eyes', 'mouth'], eyes: ['nose', 'mouth'], mouth: ['nose', 'eyes'] };
      // chạm vào người Teddy: vòng vàng nằm trên từng chỗ, bé trèo tới. Luật như khung: đi nhầm thì Teddy đọc tên chỗ ấy, chỗ ấy tắt đi, rồi hỏi lại
      const touch = async (b, last) => {
        const rest = G.shuffle(['nose', 'ears', 'tummy', 'feet', 'hands'].filter(x => x !== b && !(CLASH[b] || []).includes(x) && (lv > 1 || x !== 'hands'))).slice(0, lv === 1 ? 1 : 2);
        m.track({ key: 'touch-' + b, label: `Touch my ${b}` }); const stage = await m.stage({ at: 'park' }, { n: 5 }); wide(); m.shot(field);
        const S = [b, ...rest].flatMap(g => SPOT[g].map(([x, z, r, low], i) => { const y = low || high(x, z) + .3, s = m.station({ pad: false, color: '#ffe23f', y: y + 1, build: p => p.part(0, y, 0, q => { q.ring(0, 0, 0, r, .17, '#ffe23f', { rx: PI / 2, seg: 24, flat: 1 }); q.ring(0, .02, 0, r + .18, .07, WHITE, { rx: PI / 2, seg: 24, flat: 1 }); }, (h, t) => { h.scale.setScalar(1 + sin(t * 4 + i) * .09); h.position.y = y + .1 + sin(t * 4 + i) * .1; }) }, big.x + x, big.z + z, i); s.r = Math.max(1.45, r); s.k = g; return s; }));
        const ok = s => s.k === b, live = () => S.filter(s => !s.off), ask = () => m.say(EN(`Touch my ${b}!`), TED), open = () => { live().forEach(s => { s.armed = Math.hypot(P.x - s.x, P.z - s.z) < s.r; }); while (P.frozen) C.freeze(false); };
        let tries = 0; await Promise.all([stage.back(), ask()]); open();
        while (live().some(ok)) {
          const s = await m.step(() => S, { quick: ok, bot: l => (C.auto === 'wrong' && tries < 2 && l.find(x => !ok(x))) || l.find(ok), nag: () => ask().catch(() => {}) }); lock();
          if (ok(s)) {                                                      // nhột quá: Teddy cười rung người, bé nảy lên, nước phụt ra
            s.kill(); C.trailTo(null); st.fun = 1; note(500, .16, 'triangle', .16, 820); setTimeout(() => note(620, .16, 'triangle', .16, 940), 170); if (!live().some(ok)) spray(big.x, 2, big.z - 2.7, 12, 11, 2.6);
            await m.tween(800, u => { up = sin(u * PI) * 1.6; }); up = 0; st.fun = 0; if (live().some(ok)) open(); continue;
          }
          tries++; s.shake(); await m.oops(); await m.say(isBody(s.k), TED); live().filter(x => x.k === s.k).forEach(x => x.kill()); await stage.back();
          if (tries > 1 || live().every(ok)) { live().filter(ok).forEach(x => x.cls('glow', true)); C.trailTo(live().find(ok)); } await ask(); open();
        }
        await m.good(); await m.say(myBody(b), TED); live().forEach(s => s.kill()); m.unstage(); m.score(tries === 0); if (!last) garden(8, 1);
      };
      if (lv === 3) {                                                       // cù bằng lông vũ: cái nào nhẹ? (be_sense)
        const spot = s => at(s * 9, 11.4, K), flip = pick([-1, 1]); C.pal.spot = at(3.4, 15.2, K); await stand(0, 13, K); P.yaw = PI;
        await m.choose({ key: 'light', skill: 'kh.be_giacquan', label: 'It is light', options: ['light', 'heavy'].map((x, i) => ({ ok: !i, k: x, color: WHITE, build: back(jig(x)), at: spot(i ? -flip : flip) })), ask: () => { lock(); m.shot({ ...at(0, 8.4, K), y: 1, yaw: 0, dist: 25, pitch: .72 }); return m.say(EN(PAIR.light[0]), TED); }, explain: x => told(x.k), after: () => both('light', 'heavy') });
        lock(); m.carry({ build: p => p.at(0, 0, 0, 0, THING.light, .7) });
      }
      const first = pick(POOL); await touch(first, lv === 3); if (lv < 3) await touch(lv === 1 ? 'tummy' : pick(['ears', 'feet', 'hands', 'tummy'].filter(x => x !== first)), true);

      // Teddy cười nghiêng ngả, bé bị tung lên trời, nước phun ra hết, Teddy bé lại, hoa nở khắp công viên
      lock(); wide(); m.shot({ ...at(0, 5, K), y: 4.5, yaw: 0, dist: 28, pitch: .4 }); st.fun = 1; await stand(0, 7.4, K); P.yaw = 0; const ha = m.say(T.haha, TED); ha.catch(() => {}); spray(big.x, 2, big.z - 2.7, 26, 17, 3.4); setTimeout(() => { if (big) note(240, .9, 'sine', .2, 1100); }, 500); P.anim = 'cheer';
      await m.tween(1700, u => { up = sin(u * PI) * 6.5; }); up = 0; garden(16, 2); spray(big.x, 2, big.z - 2.7, 16, 13, 3); await m.tween(1500, u => { k = 1 - .78 * u; big.g.scale.setScalar(k); }); await ha; P.anim = 'idle'; m.carry(null); G.sfx('star'); big.remove(); big = null; st.fun = 0;
      const need = lv === 3 ? pick(['umbrella', 'soap', 'bread', 'bed', 'toothbrush']) : null, sense = lv === 2 ? pick(['soft', 'nice']) : null, mood = need === 'bed' || sense === 'soft' ? 'sleepy' : need && need !== 'umbrella' ? 'sad' : 'happy', look = { mud: need === 'soap', teeth: need === 'toothbrush' };
      ted = put(p => teddy(p, mood, look), 0, 6.6, K); if (doc) { const q = at(8.4, .4, K); doc.x = q.x; doc.z = q.z; doc.yaw = -.4; } await stand(0, 11.6, K); await hop(ted, 0, .6, K);

      // ===== hồi 4: Teddy muốn nằm gối mềm, ngửi hoa thơm (be_sense), hoặc cần thêm một thứ (be_need)
      let rain = null, got = null;
      if (need === 'umbrella') { rain = put(p => { for (let j = 0; j < 3; j++) p.part(0, 0, 0, q => { for (let i = 0; i < 26; i++) q.cyl(((i * 37 + j * 13) % 25) - 12, (i * 7 % 10), ((i * 23 + j * 5) % 17) - 7, .055, .6, '#4fa9ee', { seg: 4, flat: 1 }); }, (g, t) => { g.position.y = 10 - ((t * 9 + j * 3.6) % 11); }); for (const [x, z, r] of [[-5, -2, 2.1], [-2.7, -2.4, 2.6], [.4, -2.2, 3], [3.4, -2.5, 2.5], [5.6, -2, 1.9]]) p.ball(x, 11, z, r, '#aebccf', { seg: 12, sy: .7 }); }, 0, 5, K, { shadow: false }); note(700, .5, 'sine', .08, 300); }
      if (lv > 1) { const key = need || sense;
        if (sense) await pair(sense, { soft: 'hard', nice: 'yucky' }[sense], null, { at: 'park', skill: 'kh.be_giacquan' });
        else { const N = NEED[need], no = { umbrella: 'bed', bread: 'soap', bed: 'umbrella', soap: 'bread', toothbrush: 'umbrella' }[need]; await choose('need-' + need, `${N[0].replace('.', '')} (${N[5].toLowerCase()})`, [[need, THING[need]], [no, THING[no]]], () => m.say([EN(N[0]), N[1]], TED), isNeed, { at: 'park', skill: 'kn.be_tuphucvu', after: [EN(N[2]), N[3]] }); }
        lock(); bum(-8, 10, K); cam(0, 3.4, K, 14); await Promise.all([stand(3.6, 5.8, K), (async () => { got = await fly(THING[key], ted, need === 'umbrella' ? 1.35 : 1, need === 'umbrella' ? 2.2 : 0); })()]); P.yaw = -2.4;
        const joy = put(p => teddy(p, need === 'bed' || sense === 'soft' ? 'sleepy' : 'happy'), 0, .6, K); ted.remove(); ted = joy;
        if (need === 'umbrella') { await got.move(ted.x + .9, 1.5, ted.z + .4, 300); } else if (need === 'bread') { for (let i = 0; i < 3; i++) { G.sfx('pop'); await m.tween(260, u => got.g.scale.setScalar(1 - (i + u) * .33 + .001)); await m.nap(150); } got.remove(); } else if (need === 'bed' || sense === 'soft') { await got.move(ted.x, 0, ted.z + .2, 300, .5); await ted.move(ted.x, need ? .6 : 1.1, ted.z, 500, 1.6); G.sfx('pop'); } else { await got.move(ted.x - 2.2, 0, ted.z + .6, 500, .8); if (!sense) put(p => { for (let i = 0; i < 9; i++) p.part(cos(i * 2.4) * (1 + i * .12), 1 + (i % 4) * .8, sin(i * 2.4) * .8 + .6, q => { q.ball(0, 0, 0, .2 + (i % 3) * .1, '#dff5ff', { seg: 9 }); q.ball(-.08, .1, .2, .06, WHITE, { seg: 5 }); }, (g, t) => { g.position.y = 1 + ((t * .8 + i * .5) % 4); }); }, 0, .6, K, { shadow: false }); }
        await m.nap(900); if (rain) { rain.remove(); G.sfx('star'); await got.move(ted.x - 2.6, 0, ted.z - .4, 500, 1); }
      }
      // kết: con chạy tới ôm Teddy, Teddy nhảy tót lên đầu con, phun một tia nước tí xíu cuối cùng
      free(); await m.go({ x: ted.x, z: ted.z + 1.6 }, { say: T.hug, icon: '🤗', r: 2.6 }); lock(); bum(-4.4, 5.6, K); cam(0, 4, K, 13, 2.6); await stand(0, 4.6, K); P.yaw = 0;
      const top = m.prop(p => bearBody(p, 'happy'), ted.x, ted.g.position.y - .14, ted.z, { shadow: false }); ted.remove(); await Promise.all([top.move(P.x, 2.3, P.z, 800, 2.4), m.tween(800, u => top.g.scale.setScalar(1 - .38 * u))]); top.remove(); m.carry({ build: p => p.at(0, -.2, 0, 0, q => bearBody(q, 'happy'), .62) }); G.sfx('pop'); G.sfx('win'); P.anim = 'cheer'; spray(P.x, 4.2, P.z, 7, 6, 1.2); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(1500); P.anim = 'idle';
    },
    lines: () => [...Object.values(T), ...Object.keys(FEEL).flatMap(k => [EN(`Teddy is ${k}.`), EN(`Where is ${k} Teddy?`), ...isFeel(k)]), ...Object.keys(BODY).flatMap(k => [EN(`Touch my ${k}!`), ...myBody(k), ...isBody(k)]), ...Object.keys(NEED).flatMap(k => [EN(NEED[k][0]), NEED[k][1], EN(NEED[k][2]), NEED[k][3], ...isNeed(k)]), ...Object.keys(PAIR).flatMap(k => [...(PAIR[k][0] ? [EN(PAIR[k][0])] : []), ...told(k)])] });
})();


// Nhiệm vụ Bean: Thợ dọn nhà nhí. Teddy dọn về ngôi nhà mái mật ong: lắp cửa sổ đúng hình, đặt khối lên mái, lái xe tải đi gom đồ vào thùng,
// mở thùng tìm đôi, ghép hai nửa thú bông… mà bụng Teddy to quá, kẹt cứng ở cửa mất rồi! Thay năm trò cũ: xếp hình, khối hình, ghép hình, tìm đôi, dọn đồ.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', MILK = '#fffaf0', HONEY = '#ffb01f', WOOD = '#a8622c', CARD = '#d9a066', DARK = '#4a2c1c';
  const pick = a => a[Math.floor(Math.random() * a.length)], cap = s => s[0].toUpperCase() + s.slice(1), an = k => (/^[aeiou]/.test(k) ? 'an ' : 'a ') + k;
  const eyes = (p, y, z, dx, r = .12) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 8 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .75, r * .38, '#ffffff', { seg: 5 }); } };
  const smile = (p, y, z, w = .3) => { for (let i = -2; i < 3; i++) p.box(i * w * .3, y + i * i * w * .08, z, w * .36, .06, .05, INK, { rz: i * .28 }); };

  // ---------- hình phẳng dày (be_shapes): tâm ở gốc, bán kính chừng 1
  const SH = { circle: ['Hình tròn', '#ff5a5a', '#ffb3ad'], square: ['Hình vuông', '#3f8cff', '#a9ccff'], triangle: ['Hình tam giác', '#ffd23f', '#fff0a8'], star: ['Ngôi sao', '#ff9428', '#ffd2a0'], heart: ['Trái tim', '#ff6aa8', '#ffc4dc'], rectangle: ['Hình chữ nhật', '#4fc24a', '#bdecb4'] };
  const GEO = {}, geo = k => {
    if (GEO[k]) return GEO[k]; const T = window.THREE, s = new T.Shape(), poly = l => { l.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); };
    if (k === 'circle') s.absarc(0, 0, 1.04, 0, PI * 2); else if (k === 'square') poly([[-.94, -.94], [.94, -.94], [.94, .94], [-.94, .94]]); else if (k === 'triangle') poly([[-1.15, -.92], [1.15, -.92], [0, 1.08]]); else if (k === 'rectangle') poly([[-1.4, -.72], [1.4, -.72], [1.4, .72], [-1.4, .72]]);
    else if (k === 'star') poly(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .56 : 1.24, a = PI / 2 + i * PI / 5; return [cos(a) * r, sin(a) * r]; }));
    else { s.moveTo(0, -1.08); s.bezierCurveTo(-1.5, -.1, -1.25, 1.05, -.55, 1.02); s.bezierCurveTo(-.2, 1, 0, .75, 0, .52); s.bezierCurveTo(0, .75, .2, 1, .55, 1.02); s.bezierCurveTo(1.25, 1.05, 1.5, -.1, 0, -1.08); }
    return (GEO[k] = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 18 }));
  };
  const flat = (p, k, z, s, d, c) => p.raw(geo(k), 0, 0, z, s, s, d, c, { flat: 1 });
  const piece = (p, k) => { flat(p, k, -.3, 1, .6, SH[k][1]); flat(p, k, .3, .76, .06, SH[k][2]); const y = k === 'triangle' ? -.3 : .1; eyes(p, y, .4, .26, .12); smile(p, y - .34, .38); };
  const frame = (p, k) => { p.soft(0, -1.5, 0, 3.1, 3, .4, '#45b5c4', { b: .12 }); flat(p, k, .1, 1.2, .16, MILK); flat(p, k, .14, 1.03, .16, DARK); };                // tấm cửa sổ có lỗ, tâm ở gốc

  // ---------- khối hình (be_blocks): đáy ở gốc
  const X = { cube: '#3f8cff', sphere: '#ff5a5a', cylinder: '#4fc24a', cone: '#ff9428' }, XV = { cube: 'Đây là khối vuông!', sphere: 'Đây là khối cầu!', cylinder: 'Đây là khối trụ!', cone: 'Đây là khối nón!' };
  const solid = (p, k) => {
    const c = X[k]; if (k === 'cube') { p.box(0, 0, 0, 2, 2, 2, c, { top: '#8fbcff' }); eyes(p, 1.2, 1.02, .34, .15); smile(p, .75, 1.03, .4); }
    else if (k === 'sphere') { p.ball(0, 1.12, 0, 1.12, c, { seg: 20 }); eyes(p, 1.32, 1.05, .34, .15); smile(p, .86, 1.1, .4); }
    else if (k === 'cylinder') { p.cyl(0, 0, 0, .92, 2.3, c, { seg: 24 }); p.cyl(0, 2.28, 0, .92, .04, '#a4e8a0', { seg: 24, flat: 1 }); eyes(p, 1.45, .9, .32, .15); smile(p, 1, .93, .4); }
    else { p.cone(0, 0, 0, 1.2, 2.6, c, { seg: 24, top: '#ffd2a0' }); eyes(p, .95, .78, .28, .14); smile(p, .5, .98, .36); }
  };

  // ---------- Teddy: chân ở gốc, cao 2.7, mặt quay về nam; o.f màu lông, o.t màu khăn
  const teddy = (p, o = {}) => {
    const F = o.f || '#c98546', F2 = '#ffe6c2', K = o.t || '#e8413a', st = o.st || {};
    for (const s of [-1, 1]) { p.ball(s * .42, .3, .32, .36, F, { seg: 10, sy: .8, sz: 1.2 }); p.ball(s * .42, .3, .72, .24, F2, { seg: 8, sz: .3 }); }
    p.ball(0, .92, 0, .82, F, { seg: 14, sy: .95 }); p.ball(0, .86, .3, .6, F2, { seg: 12 }); p.ball(0, .7, -.8, .22, F, { seg: 7 });
    p.cyl(0, 1.42, 0, .62, .22, K, { seg: 14 }); p.box(.3, 1.02, .72, .26, .5, .1, K, { rz: .15 });
    p.ball(0, 2, .05, .76, F, { seg: 16, sy: .92 }); for (const s of [-1, 1]) { p.ball(s * .6, 2.6, 0, .28, F, { seg: 10, sz: .6 }); p.ball(s * .6, 2.6, .12, .17, F2, { seg: 8, sz: .5 }); p.ball(s * .5, 1.86, .62, .13, '#ff9f9a', { seg: 7, sz: .4 }); }
    p.ball(0, 1.82, .66, .32, F2, { seg: 10, sy: .75, sz: .7 }); p.ball(0, 1.94, .9, .12, INK, { seg: 8, sy: .75 }); smile(p, 1.7, .88, .28); eyes(p, 2.14, .68, .28, .1);
    for (const s of [-1, 1]) p.part(s * .72, 1.3, .05, q => { q.ball(s * .1, -.3, .05, .24, F, { seg: 9, sy: 1.8 }); q.ball(s * .12, -.66, .1, .2, F2, { seg: 7 }); }, (g, t) => { g.rotation.z = st.up ? s * (2.7 + sin(t * 10) * .15) : s * (.45 + sin(t * 3) * .12); });
  };
  // Teddy kẹt cửa: chỉ thấy mông và hai chân đạp đạp
  const bum = p => { const F = '#c98546'; p.ball(0, 1.05, 0, .92, F, { seg: 16, sz: .8 }); p.ball(0, 1.35, .72, .26, '#ffe6c2', { seg: 9 }); p.box(.3, .95, .72, .42, .42, .06, '#7cc4f5', { rz: .12 }); for (const s of [-1, 1]) p.part(s * .42, .6, .35, q => { q.ball(0, -.1, .3, .3, F, { seg: 9, sz: 1.7 }); q.ball(0, -.1, .8, .27, '#ffe6c2', { seg: 9, sz: .5 }); }, (g, t) => { g.rotation.x = sin(t * 15 + s * 1.6) * .6; }); };

  // ---------- nhà gỗ mái mật ong. st: { door, lit }, n: số cửa sổ, tâm cửa sổ ở winX(i), y WY
  const FRONT = 1.6, WY = 3.42, gapOf = n => (n > 2 ? 4.5 : 6.4), winX = (i, n) => (i - (n - 1) / 2) * gapOf(n), wide = n => (n > 2 ? 13 : 10.6);
  const house = (p, st, n) => {
    const W = wide(n); p.soft(0, 0, 0, W, 5.3, 3.2, '#ffe9bf', { b: .15 }); for (let i = 0; i < 6; i++) p.box(0, .75 + i * .85, 1.59, W - .3, .07, .05, '#efcf94'); p.box(0, 0, 0, W + .4, .4, 3.6, WOOD);
    for (const s of [-1, 1]) p.soft(s * (W / 2 - .1), 0, 1.45, .55, 5.4, .5, WOOD, { b: .12 });
    p.roof(0, 5.2, 0, 4.6, 2, W + 1.2, HONEY, { ry: PI / 2, top: '#ffd766' }); p.soft(0, 4.95, 2, W + 1.2, .55, .7, HONEY, { b: .25 });
    for (let i = 0, m = Math.round(W / .95); i <= m; i++) { const x = -W / 2 - .2 + (W + .4) * i / m, h = [.35, .75, .25, .55, .95, .3][i % 6] * (Math.abs(x) < 1.6 && n > 2 ? .4 : 1); p.cyl(x, 5.1 - h, 2.1, .27, h, HONEY, { seg: 8 }); p.ball(x, 5.1 - h, 2.1, .3, '#ffc445', { seg: 8 }); }       // mật chảy từng giọt
    p.box(3.1, 5.6, .5, 2.3, 1.5, 2.1, '#c65a3a'); p.box(3.1, 7, .5, 2.6, .22, 2.4, MILK);                                                                                                                                                                                         // bệ trên mái chờ khối
    p.box(0, .1, 1.6, 2.2, 2.05, .14, MILK); p.box(0, .1, 1.64, 1.8, 1.85, .14, DARK); p.box(0, 0, 2.2, 2.6, .22, 1.1, WOOD);
    for (let i = 0; i < n; i++) { p.box(winX(i, n), WY - 1.25, 1.56, 2.5, 2.5, .1, WOOD); p.box(winX(i, n), WY - 1.1, 1.6, 2.2, 2.2, .1, DARK); }                                       // ô tường trống, chờ cửa sổ
    p.part(-.9, .1, 1.78, q => { q.box(.9, 0, 0, 1.78, 1.82, .12, '#e8604c'); q.ball(1.5, .85, .12, .12, '#ffd23f', { seg: 7 }); q.ball(.9, 1.25, .08, .28, MILK, { seg: 10, sz: .3 }); for (const s of [-1, 0, 1]) q.ball(.9 + s * .27, 1.58 - Math.abs(s) * .08, .08, .1, MILK, { seg: 6, sz: .4 }); }, g => { g.rotation.y = -(st.door || 0) * 2; });
  };

  // ---------- đồ đạc của Teddy: đáy ở gốc, cao chừng 1.6
  const head = (p, k, y = 1) => {
    const c = { cat: '#ff9f43', dog: '#e0a868', rabbit: '#ffffff', lion: '#ffc65c', elephant: '#a9c0dd', frog: '#6cc94f' }[k];
    if (k === 'lion') for (let i = 0; i < 12; i++) p.ball(cos(i * PI / 6) * .86, y + sin(i * PI / 6) * .84, -.12, .36, i % 2 ? '#b85a1c' : '#d9762c', { seg: 7 });
    p.ball(0, y, 0, .82, c, { seg: 16, sy: .94 }); for (const s of [-1, 1]) {
      if (k === 'cat') { p.cone(s * .5, y + .52, 0, .3, .66, c, { seg: 4, rz: -s * .2 }); p.cone(s * .5, y + .56, .12, .16, .42, '#ffc9d3', { seg: 4, rz: -s * .2 }); for (const e of [0, 1]) p.box(s * .72, y - .12 - e * .16, .55, .5, .04, .04, INK, { rz: s * (.15 - e * .3) }); }
      if (k === 'dog') p.ball(s * .82, y - .05, .05, .27, '#8a5a34', { seg: 9, sy: 2.1, rz: s * .2 });
      if (k === 'rabbit') { p.ball(s * .36, y + 1.3, 0, .24, c, { seg: 9, sy: 3.1, rz: -s * .16 }); p.ball(s * .36, y + 1.3, .14, .13, '#ffb3c6', { seg: 8, sy: 3.6, rz: -s * .16 }); }
      if (k === 'lion') p.ball(s * .6, y + .74, .1, .22, c, { seg: 8 });
      if (k === 'elephant') { p.ball(s * 1.12, y + .05, -.1, .74, c, { seg: 12, sz: .22, ry: -s * .3 }); p.ball(s * 1.14, y + .03, .06, .5, '#ffc9d3', { seg: 10, sz: .16, ry: -s * .3 }); }
      if (k === 'frog') { p.ball(s * .45, y + .74, .1, .32, c, { seg: 10 }); p.ball(s * .45, y + .78, .32, .2, '#ffffff', { seg: 8, sz: .6 }); p.ball(s * .45, y + .78, .44, .1, INK, { seg: 7 }); }
      p.ball(s * .52, y - .2, .6, .14, '#ff9fb2', { seg: 6, sz: .4 });
    }
    if (k === 'elephant') [[-.1, .8, .26], [-.36, 1, .24], [-.6, 1.12, .22], [-.72, 1.34, .2], [-.56, 1.54, .19]].forEach(([a, z, r]) => p.ball(0, y + a, z, r, c, { seg: 8 }));
    else if (k !== 'frog') { p.ball(0, y - .24, .66, .3, '#fff6e8', { seg: 9, sy: .7, sz: .7 }); p.ball(0, y - .1, .88, .12, k === 'dog' || k === 'lion' ? '#5a2f1a' : '#ff7f9f', { seg: 7, sy: .75 }); }
    if (k !== 'frog') { eyes(p, y + .14, .74, .3, .13); if (k !== 'elephant') smile(p, y - .4, .84, .3); } else smile(p, y - .15, .8, .6);
  };
  const pet = (p, k) => {                                                                                  // thú bông ngồi, cao chừng 2.6
    const c = { cat: '#ff9f43', dog: '#e0a868', rabbit: '#ffffff', lion: '#ffc65c', elephant: '#a9c0dd' }[k];
    if (k === 'butterfly') { for (const s of [-1, 1]) { p.ball(s * .95, 1.95, 0, .88, '#ff7ab0', { seg: 14, sz: .2 }); p.ball(s * .95, 1.95, .1, .5, '#ffd23f', { seg: 10, sz: .24 }); p.ball(s * .75, .85, 0, .64, '#8f6cf0', { seg: 12, sz: .2 }); p.ball(s * .75, .85, .08, .32, '#c4f0ff', { seg: 8, sz: .24 }); p.cyl(s * .12, 2.6, .05, .05, .6, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .38, 3.2, .05, .13, INK, { seg: 6 }); } p.ball(0, 1.2, .08, .32, '#5a4a80', { seg: 10, sy: 3 }); p.ball(0, 2.3, .15, .46, '#5a4a80', { seg: 12 }); p.ball(0, 2.25, .4, .34, '#ffe6c2', { seg: 10, sz: .7 }); eyes(p, 2.34, .62, .15, .08); smile(p, 2.1, .62, .2); return; }
    p.ball(0, .75, -.1, .8, c, { seg: 14 }); p.ball(0, .7, .3, .5, k === 'rabbit' ? '#ffe3ea' : '#fff6e8', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .5, .24, .5, .32, c, { seg: 9, sy: .75, sz: 1.2 }); p.ball(s * .74, .95, .35, .22, c, { seg: 8, sy: 1.5 }); } head(p, k, 1.95);
  };
  const cut = (p, s) => { for (let i = 0; i < p.P.length; i += 3) if (p.P[i] * s < 0) p.P[i] = 0; };                      // giữ nửa trái (s = -1) hoặc nửa phải (s = 1)
  const half = (p, k, s) => { pet(p, k); cut(p, s); };
  const wheel = (p, x, z, r = .34) => { p.cyl(x, r, z - .1, r, .2, INK, { rx: PI / 2, seg: 14 }); p.cyl(x, r, z + .02, r * .45, .12, '#ffffff', { rx: PI / 2, seg: 8 }); };
  const dia = (p, r, z, d, c, x = 0, y = 0) => p.cyl(x, .85 + y, z, r, d, c, { seg: 24, rx: PI / 2, flat: 1 });                 // đĩa tròn đứng, dày d, mặt quay về nam
  const D = {
    ball: (p, c = '#ff5a5a') => { p.ball(0, .85, 0, .85, c, { seg: 18 }); p.ball(0, .85, 0, .87, '#ffffff', { seg: 18, sy: .22 }); },
    car: (p, c) => { p.soft(0, .35, 0, 2.3, .68, 1.1, c, { b: .2 }); p.soft(-.1, .9, 0, 1.25, .7, .95, c, { b: .2 }); for (const x of [-.4, .22]) p.box(x, 1.05, .46, .48, .4, .06, '#d8f4ff'); for (const z of [-.5, .55]) for (const x of [-.7, .7]) wheel(p, x, z); p.ball(1.1, .7, .3, .13, '#fff6c9', { seg: 7 }); },
    cup: (p, c) => { p.cyl(0, 0, 0, .58, 1.45, c, { seg: 18, r2: .78 }); p.cyl(0, 1.42, 0, .8, .1, '#ffffff', { seg: 18 }); p.cyl(0, 1.5, 0, .62, .04, '#7a4a2b', { seg: 16, flat: 1 }); p.ring(.88, .8, 0, .4, .13, c, { seg: 14 }); },
    hat: (p, c) => { p.cyl(0, 0, 0, 1.1, .16, c, { seg: 20 }); p.ball(0, .15, 0, .78, c, { seg: 16, sy: 1.1 }); p.cyl(0, .16, 0, .82, .24, '#ffffff', { seg: 18 }); p.ball(0, 1.08, 0, .2, '#ffffff', { seg: 8 }); },
    duck: p => { p.ball(0, .62, 0, .68, '#ffd23f', { seg: 14, sy: .85, sx: 1, sz: .85 }); p.cone(-.72, .6, 0, .3, .6, '#ffd23f', { seg: 7, rz: .9 }); p.ball(.35, 1.4, 0, .5, '#ffd23f', { seg: 14 }); p.ball(.88, 1.32, .06, .24, '#ff8c2f', { seg: 8, sy: .45 }); p.ball(.5, 1.52, .42, .1, INK, { seg: 7 }); p.ball(.53, 1.56, .5, .04, '#ffffff', { seg: 5 }); p.ball(-.1, .72, .5, .36, '#ffb800', { seg: 9, sy: .7, sz: .5 }); },
    fish: p => { p.ball(-.15, .95, 0, .9, '#ff9f5a', { seg: 16, sy: .72, sz: .5 }); for (const s of [-1, 1]) p.ball(.98, .95 + s * .3, 0, .42, '#ff6a3c', { seg: 8, sy: .6, sz: .3, rz: s * .8 }); p.ball(-.1, 1.62, 0, .32, '#ff6a3c', { seg: 7, sy: .7, sz: .3 }); for (const x of [.1, .42]) p.box(x, .6, .4, .1, .7, .1, '#ffffff'); p.ball(-.62, 1.1, .34, .18, '#ffffff', { seg: 8 }); p.ball(-.65, 1.1, .48, .09, INK, { seg: 6 }); },
    cake: p => { p.cyl(0, 0, 0, 1.05, .1, '#ffffff', { seg: 20 }); p.cyl(0, .1, 0, .88, .72, '#ff9fc0', { seg: 20 }); p.cyl(0, .78, 0, .92, .2, '#ffffff', { seg: 20 }); for (let i = 0; i < 9; i++) p.ball(cos(i * .7) * .84, .74, sin(i * .7) * .84, .17, '#ffffff', { seg: 7 }); p.cyl(0, .95, 0, .1, .5, '#5bb8f5', { seg: 7 }); p.ball(0, 1.6, 0, .15, '#ffb800', { seg: 7, sy: 1.5 }); },
    apple: p => { for (const s of [-1, 1]) p.ball(s * .22, .78, 0, .7, '#ff3f3f', { seg: 14 }); p.cyl(0, 1.35, 0, .08, .42, '#6b4a35', { seg: 5 }); p.ball(.3, 1.66, 0, .28, '#5cc54a', { seg: 7, sy: .4, rz: .4 }); },
    banana: p => { for (let i = 0; i < 9; i++) { const a = -1.25 + i * .3125; p.ball(sin(a) * 1, 1.38 - cos(a) * .92, 0, .42 - Math.abs(i - 4) * .05, i % 8 ? '#ffd821' : '#7a5a2f', { seg: 8 }); } },
    cat: p => p.at(0, 0, 0, 0, q => pet(q, 'cat'), .66), dog: p => p.at(0, 0, 0, 0, q => pet(q, 'dog'), .66), rabbit: p => p.at(0, 0, 0, 0, q => pet(q, 'rabbit'), .6),
    frog: p => { p.ball(0, .45, -.1, .66, '#6cc94f', { seg: 12, sy: .75 }); for (const s of [-1, 1]) p.ball(s * .62, .2, .3, .28, '#57b03c', { seg: 8, sy: .6, sz: 1.4 }); p.at(0, 0, 0, 0, q => head(q, 'frog', 1.25), .85); },
    strawberry: p => { p.ball(0, 1, 0, .78, '#f0303c', { seg: 12 }); p.cone(0, .95, 0, .72, 1, '#f0303c', { seg: 12, rx: PI }); for (let i = 0; i < 9; i++) p.ball(sin(i * 2.4) * .74, .7 + (i % 3) * .28, cos(i * 2.4) * .74, .06, '#ffe08a', { seg: 5 }); for (let i = 0; i < 5; i++) p.ball(sin(i * 1.257) * .36, 1.72, cos(i * 1.257) * .36, .3, '#4aa84e', { seg: 6, sy: .3 }); },
    pear: p => { p.ball(0, .72, 0, .74, '#a9d63f', { seg: 12 }); p.ball(0, 1.35, 0, .48, '#a9d63f', { seg: 10 }); p.cyl(0, 1.75, 0, .07, .4, '#6b4a35', { seg: 5 }); },
    shoe: p => { p.soft(0, .05, 0, 2.1, .3, .95, '#ffffff', { b: .12 }); p.soft(-.5, .3, 0, 1, 1.2, .85, '#ff8c1f', { b: .22 }); p.soft(.35, .3, 0, 1.25, .62, .85, '#ff8c1f', { b: .28 }); for (const x of [0, .28]) p.box(x, .9 - x * .3, 0, .1, .1, .7, '#ffffff'); p.cyl(-.5, 1.46, 0, .3, .08, '#7a2b3a', { seg: 10 }); },
    sock: p => { p.soft(-.2, .5, 0, .8, 1.35, .5, '#ff7ab8', { b: .2 }); p.soft(.12, .08, 0, 1.45, .68, .52, '#ff7ab8', { b: .24 }); p.soft(-.2, 1.65, 0, .92, .34, .6, '#ffffff', { b: .1 }); for (const y of [.95, 1.3]) p.box(-.2, y, 0, .84, .13, .54, '#ffffff'); },
    shirt: p => { const c = '#35b8a4'; p.soft(0, .05, 0, 1.3, 1.5, .5, c, { b: .12 }); for (const s of [-1, 1]) p.soft(s * .82, .85, 0, .75, .55, .48, c, { b: .12, rz: s * .5 }); for (const y of [.4, .8]) p.box(0, y, 0, 1.34, .16, .54, '#ffffff'); p.ball(0, 1.55, .1, .32, '#ffe6c2', { seg: 10, sy: .4 }); },
    egg: p => { p.ball(0, .8, 0, .62, '#fff1d6', { seg: 14, sy: 1.28 }); }, cheese: p => { p.roof(0, .1, 0, 2.1, 1.5, 1, '#ffd23f'); for (const [x, y, r] of [[-.35, .45, .17], [.3, .35, .22], [0, .95, .14]]) p.ball(x, y, .5, r, '#e8a91f', { seg: 8, sz: .3 }); },
    // đồ có hình tròn, vuông, tam giác: dựng đứng, mặt quay về bé
    clock: p => { dia(p, .85, -.16, .32, '#ff7ab8'); dia(p, .68, .1, .1, '#ffffff'); for (let i = 0; i < 4; i++) p.box(sin(i * PI / 2) * .54, .85 + cos(i * PI / 2) * .54 - .05, .2, .1, .1, .04, INK); p.box(0, .82, .22, .09, .46, .05, INK); p.box(.17, .8, .22, .36, .09, .05, INK); dia(p, .09, .2, .08, INK); },
    cookie: p => { dia(p, .85, -.14, .28, '#e0a55c'); for (const [x, y] of [[-.4, .32], [.2, .5], [.5, .02], [-.05, -.02], [-.45, -.32], [.18, -.5]]) p.ball(x, .85 + y, .14, .12, '#6b3f1a', { seg: 7, sz: .5 }); },
    button: p => { dia(p, .85, -.14, .28, '#35b8a4'); dia(p, .62, .1, .08, '#7fe0cb'); for (const x of [-.2, .2]) for (const y of [-.2, .2]) dia(p, .1, .16, .05, INK, x, y); },
    present: p => { p.box(0, 0, 0, 1.6, 1.6, 1.1, '#9a7bf0'); p.box(0, 0, 0, .3, 1.63, 1.16, '#ffd621'); p.box(0, .65, 0, 1.66, .3, 1.16, '#ffd621'); for (const s of [-1, 1]) p.ball(s * .26, .8, .62, .26, '#ff6aa8', { seg: 9, sy: .7, sz: .5 }); },
    window: p => { p.box(0, 0, 0, 1.7, 1.7, .26, '#c98a4b'); for (const x of [-.37, .37]) for (const y of [.18, .92]) p.box(x, y, .12, .6, .6, .06, '#a9e2ff', { flat: 1 }); },
    picture: p => { p.box(0, 0, 0, 1.7, 1.7, .24, '#ff9f43'); p.box(0, .2, .11, 1.3, 1.3, .06, '#d5f2ff', { flat: 1 }); p.box(0, .2, .13, 1.3, .36, .08, '#6cc94f'); p.at(0, .42, .2, 0, q => D.duck(q), .5); },
    pizza: p => { p.raw(geo('triangle'), 0, 1, -.15, .85, .85, .3, '#ffd45c', { rz: PI, flat: 1 }); p.soft(0, 1.6, 0, 2.1, .32, .5, '#d98a42', { b: .14 }); for (const [x, y] of [[-.38, 1.3], [.36, 1.22], [0, .78]]) dia(p, .17, .13, .06, '#ee4b3c', x, y - .85); },
    tent: p => { p.roof(0, 0, 0, 2.1, 1.75, 1.2, '#5cc54a'); p.at(0, .55, .58, 0, q => flat(q, 'triangle', 0, .56, .06, '#2f5a38')); },
    'party hat': p => { p.cone(0, 0, 0, .88, 1.65, '#ff6aa8', { seg: 18 }); for (const [y, a, b] of [[.3, .76, .68], [.8, .49, .41]]) p.cyl(0, y, 0, a, .16, '#ffd23f', { seg: 18, r2: b }); p.ball(0, 1.7, 0, .17, '#ffffff', { seg: 8 }); },
  };

  // ---------- thùng đồ: miệng hở, tâm đáy ở gốc
  const crate = (p, c, w = 2.7, h = 1.8) => { const e = .16; p.box(0, 0, 0, w, .12, w * .8, c); for (const s of [-1, 1]) { p.box(s * (w / 2 - e / 2), 0, 0, e, h, w * .8, c); p.box(0, 0, s * (w * .4 - e / 2), w, h, e, c); p.box(s * (w / 2 + .3), h - .3, 0, .75, .08, w * .78, c, { rz: -s * .75 }); } p.box(0, .1, 0, w - .3, h * .35, w * .7, '#6b3f1e'); };
  const lidded = (p, c, w = 2.7, h = 1.8) => { p.soft(0, 0, 0, w, h, w * .8, c, { b: .08 }); p.box(0, h - .02, 0, w + .1, .08, .4, MILK); p.box(0, h * .55, w * .4, .42, h * .46, .06, MILK); };
  // nhóm đồ (be_sort): màu thùng, vật mẫu trên thùng, câu
  const PAINT = { red: '#f43f42', blue: '#2f80f2', yellow: '#ffd621' }, TOYS = ['ball', 'car', 'cup', 'hat'];
  const paint = c => ({ c: PAINT[c], here: `${cap(c)} things go here.`, yes: `${cap(c)}!`, items: TOYS.map(o => [`${c} ${o}`, p => D[o](p, PAINT[c])]) });
  const kind = (here, yes, sign, items) => ({ c: CARD, here, yes, sign, items: items.map(o => [o, D[o]]) });
  const sized = (n, z) => ({ c: CARD, z, here: `${n} things go here.`, yes: `${n}!`, sign: z > 1 ? [1.25] : [.6], items: ['duck', 'ball', 'cake', 'fish'].map(o => [`${n.toLowerCase()} ${o}`, p => p.at(0, 0, 0, 0, q => D[o](q), z)]) });
  const B = {
    red: paint('red'), blue: paint('blue'), yellow: paint('yellow'), big: sized('Big', 1.35), small: sized('Small', .55),
    animal: kind('Animals go here.', 'An animal!', ['cat', 'dog'], ['duck', 'rabbit', 'frog']), fruit: kind('Fruit goes here.', 'A fruit!', ['apple', 'orange'], ['banana', 'strawberry', 'pear']),
    wear: kind('Things to wear go here.', 'We wear it!', 'shirt', ['sock', 'shoe', 'shirt']), eat: kind('Things to eat go here.', 'We eat it!', ['bread', 'milk'], ['cake', 'egg', 'cheese']),
    circle: kind('Circles go here.', 'A circle!', 'circle', ['clock', 'cookie', 'button']), square: kind('Squares go here.', 'A square!', 'square', ['present', 'window', 'picture']), triangle: kind('Triangles go here.', 'A triangle!', 'triangle', ['pizza', 'tent', 'party hat']),
  };
  const SIGN = { shirt: '<path d="M34 14Q50 28 66 14L94 32L82 54L72 48V90H28V48L18 54L6 32z" fill="#35b8a4" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/><path d="M31 62h38M31 74h38" stroke="#fff" stroke-width="6"/>', circle: `<circle cx="50" cy="50" r="38" fill="${DARK}"/>`, square: `<path d="M15 15h70v70H15z" fill="${DARK}"/>`, triangle: `<path d="M50 12L92 86H8z" fill="${DARK}"/>` };
  const signOf = b => { const A = G.BK.A, s = b.sign; if (SIGN[s]) return SIGN[s]; if (typeof s[0] === 'number') return `<g transform="translate(${50 - 40 * s[0]} ${94 - 88 * s[0]}) scale(${s[0] * .8})">${A.teddy_happy || A.dog}</g>`; return `<g transform="translate(-2 14) scale(.62)">${A[s[0]]}</g><g transform="translate(42 26) scale(.6)">${A[s[1]]}</g>`; };
  const bin = (p, id) => { const b = B[id], k = b.z ? (b.z > 1 ? 1.15 : .68) : 1; p.at(0, 0, -2.5, 0, q => { crate(q, b.c); if (b.sign) { q.soft(0, .12, 1.1, 1.75, 1.6, .1, MILK, { b: .05 }); q.sign(0, .17, 1.18, `<svg viewBox="0 0 100 100">${signOf(b)}</svg>`, { w: 1.5, h: 1.5, bg: 'none' }); } }, k); };
  const RULES = [[['red', 'blue'], ['big', 'small']], [['animal', 'fruit'], ['wear', 'eat'], ['circle', 'square']], [['red', 'blue', 'yellow'], ['animal', 'fruit', 'wear'], ['circle', 'square', 'triangle']]];

  const PAIR = ['cat', 'dog', 'duck', 'fish', 'apple', 'banana', 'cake', 'ball'], ANIMAL = ['dog', 'cat', 'rabbit', 'lion', 'elephant', 'butterfly'], AV = { dog: 'Con chó!', cat: 'Con mèo!', rabbit: 'Con thỏ!', lion: 'Con sư tử!', elephant: 'Con voi!', butterfly: 'Con bướm!' };
  const S = {
    go: k => EN(`Where does the ${k} go?`), a: k => EN(`A ${k}!`), thats: k => EN(`That's a ${k}.`), find: k => EN(`Find the ${k}!`), the: t => EN(`The ${t}!`), two: k => EN(`Two ${k === 'fish' ? k : k + 's'}!`), its: k => EN(`It's ${an(k)}!`), where: k => EN(`Where is the ${k}?`),
  };
  const T = {
    stuck: 'Ối! Bụng Teddy to quá, kẹt cửa rồi!', fly: 'Vèo! Teddy bay ra từ mái nhà!', boo: 'Ú oà! Teddy trốn trong thùng!', ride: 'Mình lái xe đi lấy đồ cho Teddy nhé!',
    put: EN('Where does it go?'), tidy: EN('The room is tidy!'), look: 'Con nhìn kỹ rồi nhớ chỗ nhé.', match: EN('Find the match!'), again: EN('Try again!'), done: EN('All done! Beautiful!'),
  };
  const key = p => { const g = '#ffc928'; p.ring(0, 1.9, 0, .62, .2, g, { seg: 18 }); for (const s of [-1, 1]) p.ball(s * .55, 2.5, 0, .27, g, { seg: 9 }); p.cyl(0, 0, 0, .18, 1.35, g, { seg: 10 }); p.box(.35, .1, 0, .6, .24, .2, g); p.box(.3, .5, 0, .48, .22, .2, g); p.box(0, 1.2, .1, .5, .22, .2, '#e8413a'); };

  C.mission({ id: 'g_bhinh', kid: 'bean', area: 'en', skill: 'toan.be_hinh', title: 'Thợ dọn nhà nhí', icon: '🧸', giver: 'nbuild', thay: ['be_shapes', 'be_blocks', 'be_puzzle', 'be_pairs', 'be_sort'], levels: 3, total: [6, 6, 6],
    story: h => `${h} ơi, Teddy dọn về nhà mới! Con giúp bạn nhé?`, end: 'Tặng con chìa khoá nhà Teddy. Cám ơn con nhiều lắm!',
    steps: async (m, lv) => {
      const P = C.player, H0 = C.blocks.build, OLD = C.blocks.home, at = (x, z, b = H0) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk', HZ = -1.6;
      const spot = q => { C.pal.spot = q; }; m.clean(() => spot(null));
      const lock = (b = H0) => { if (!P.frozen) C.freeze(true); C.san = { x: b.x, z: b.z + 4 }; }, free = () => { C.san = null; m.shot(null); spot(null); while (P.frozen) C.freeze(false); }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const stand = async (x, z, b) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); }, note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, bg = p => { p.catch(() => {}); return p; };
      const over = () => ({ x: P.x, y: 3, z: P.z });

      // ---- ngôi nhà, Teddy, và nhịp nhún nhảy chung
      const names = lv === 1 ? G.shuffle(['circle', 'square']) : lv === 2 ? ['triangle', pick(['star', 'heart'])] : G.shuffle(['rectangle', 'star', 'heart', 'circle']).slice(0, 3), n = names.length, st = { door: 0 }, ts = {}, h0 = at(0, HZ);
      const H = m.prop(p => house(p, st, n), h0.x, 0, h0.z, { shadow: false }), t0 = at(-8.3, 3.4), ted = m.prop(p => teddy(p, { st: ts }), t0.x, 0, t0.z, { s: 1.15 }), dance = [ted]; let riding = false, wob = 0;
      const tick = t => {
        if (P.held) P.held.rotation.y = 0; H.g.rotation.z = wob * sin(t * 38) * .02;
        dance.forEach((r, i) => { if (r.busy) return; r.g.position.y = .14 + Math.abs(sin(t * (r.joy ? 6 : 2.6) + i)) * (r.joy ? .6 : .16); r.g.rotation.z = r.joy ? sin(t * 6 + i) * .08 : 0; });
        if (riding && P.car) { const c = P.car; C.san = [H0, OLD].some(b => Math.hypot(c.x - b.x, c.z - b.z - 4) < 22) ? { x: c.x, z: c.z } : null;       /* người dân tránh đường khi xe ra vào sân */
          ted.g.position.set(c.x - sin(P.yaw) * .86, 1.05 + Math.abs(sin(t * 7)) * .08, c.z - cos(P.yaw) * .86); ted.g.rotation.y = P.yaw; }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
      const jump = async (r, q, y = 0, ms = 600, arc = 1.8) => { r.busy = true; r.g.rotation.z = 0; r.x = r.g.position.x; r.z = r.g.position.z; r.y0 = r.g.position.y; await r.move(q.x, y, q.z, ms, arc); G.sfx('pop'); r.busy = false; }, cheer = async () => { ts.up = ted.joy = true; await m.nap(700); ts.up = ted.joy = false; };

      // ---- HỒI 1: lắp cửa sổ đúng hình (be_shapes)
      const winAt = i => ({ x: h0.x + winX(i, n), y: WY - .14, z: h0.z + FRONT + .12 }), wins = [], shots = { x: H0.x, z: H0.z + 5, y: 3.3, yaw: 0, dist: n > 2 ? 21 : 19.5, pitch: .33 };
      const pane = (p, k) => { frame(p, k); p.at(0, 0, .3, 0, q => piece(q, k)); }, mount = async (r, i) => { const w = winAt(i); await Promise.all([r.move(w.x, w.y, w.z, 700, 1.6), m.tween(700, u => r.g.scale.setScalar(1 - .1 * u))]); wins[i] = r; G.sfx('star'); note(520, .2, 'triangle', .2, 1040); };
      for (const [i, k] of names.slice(0, 2).entries()) {
        const load = () => m.carry({ build: p => p.at(0, 1.05, 0, 0, q => piece(q, k), .92) }), no = G.shuffle(Object.keys(SH).filter(x => x !== k && (lv > 1 || ['circle', 'square', 'triangle'].includes(x)) && !(k === 'rectangle' && x === 'square') && !(k === 'square' && x === 'rectangle'))).slice(0, lv > 2 ? 2 : 1);
        const opts = [k, ...no].map(x => { const o = { ok: x === k, k: x, color: '#fff0b8' }; o.build = p => p.part(0, 1.9, -1.9, q => frame(q, x), (g, t) => { o.pos = g.parent.position; g.visible = !o.gone; g.rotation.y = sin(t * 1.3 + x.length) * .08; }); return o; }), spotOf = o => ({ x: o.pos.x, y: 1.9, z: o.pos.z - 1.9 });
        const throwTo = async o => { m.carry(null); const f = over(), w = spotOf(o), r = m.prop(p => piece(p, k), f.x, f.y, f.z, { s: .92, shadow: false }); await r.move(w.x, w.y, w.z + (o.ok ? .3 : .7), 480, 1.3); return [r, f]; };
        lock(); load(); await m.choose({ key: 'shape-' + k, label: `Where does the ${k} go?`, gap: lv > 2 ? 4.7 : 6.4, shot: shots, options: opts, ask: S.go(k),
          explain: async o => { const [r, f] = await throwTo(o); note(120, .2, 'square', .12, 70); G.sfx('pop'); await Promise.all([r.move(f.x, f.y + .4, f.z, 550, 1.6), m.tween(550, u => { r.g.rotation.z = u * PI * 2; }), m.say(S.thats(o.k))]); r.remove(); load(); },
          after: async o => { const [r] = await throwTo(o), w = spotOf(o), q = m.prop(p => pane(p, k), w.x, w.y, w.z, { shadow: false }); r.remove(); opts.forEach(x => { x.gone = true; }); G.sfx('pop'); bg(cheer()); await Promise.all([mount(q, i), m.say([S.a(k), SH[k][0] + '!'])]); } });
      }
      if (n > 2) { lock(); m.shot(shots); m.prop(p => solid(p, 'cylinder'), h0.x + 3.1, 7.1, h0.z + .5, { shadow: false }); await mount(m.prop(p => pane(p, names[2]), ted.x, 4.4, ted.z, { shadow: false }), 2); }        // cửa sổ cuối: Teddy tự ném lên

      // ---- HỒI 2: đặt khối lên mái (be_blocks)
      const top = { x: h0.x + 3.1, y: 7.1, z: h0.z + .5 };
      if (lv < 3) {
        const pool = lv === 1 ? ['cube', 'sphere'] : ['cylinder', 'cone', 'cube'], want = lv === 1 ? pick(pool) : pick(['cylinder', 'cone']);
        const opt = k => { const o = { ok: k === want, k, color: '#fff0b8' }; o.build = p => p.part(0, .5, -.4, q => solid(q, k), (g, t) => { o.pos = g.parent.position; g.visible = !o.gone; g.position.y = .5 + Math.abs(sin(t * 2.4 + k.length)) * .22; g.rotation.y = sin(t * 1.5) * .3; }); return o; };
        const opts = pool.map(opt), fly = o => m.prop(p => solid(p, o.k), o.pos.x, .6, o.pos.z - .4, { shadow: false }); let cap0 = null;
        await m.choose({ key: 'find-' + want, skill: 'toan.be_khoi', label: `Find the ${want}`, gap: lv === 1 ? 6.6 : 5.2, shot: { x: H0.x, z: H0.z + 5, y: 4.1, dist: 22, pitch: .33 }, options: opts, ask: S.find(want),
          explain: async o => { o.gone = true; const r = fly(o); await r.move(top.x, top.y, top.z, 650, 2); note(140, .2, 'square', .12, 80); await Promise.all([m.tween(900, u => { r.g.rotation.z = -u * 5; }), r.move(top.x + 9, 0, top.z + 5, 900, 2.5), m.say(S.thats(o.k))]); r.remove(); },
          after: async o => { opts.forEach(x => { x.gone = true; }); const r = (cap0 = fly(o)); await r.move(top.x, top.y, top.z, 750, 2.5); G.sfx('star'); await m.tween(260, u => { const e = sin(u * PI) * .2; r.g.scale.set(1 + e, 1 - e, 1 + e); }); await m.say([S.a(o.k), XV[o.k]]); } });
        // bất ngờ: Teddy chạy vào nhà mới
        lock(); cam(0, 2.4, lv === 1 ? 3 : 4.6, lv === 1 ? 16 : 21, .28); spot(at(6.2, 9)); await stand(4.4, 7.6); P.yaw = -2.6; ts.up = true; bg(m.tween(400, u => { st.door = u; })); const d0 = at(0, HZ + 3.3); await jump(ted, at(-3.6, 3.4), 0, 420); await jump(ted, d0, 0, 420); ted.g.rotation.y = PI; ts.up = false;
        if (lv === 1) {
          ted.g.visible = false; const b = m.prop(bum, d0.x, 0, h0.z + 2.05, { shadow: false, s: 1.12 }); note(160, .3, 'sawtooth', .15, 90); G.sfx('pop'); wob = 1; await m.say(T.stuck); for (let i = 0; i < 2; i++) { await m.tween(260, u => { b.g.position.z = h0.z + 2.05 + sin(u * PI) * .4; }); G.sfx('pop'); }
          note(220, .3, 'triangle', .25, 900); G.sfx('win'); await b.move(d0.x, 0, h0.z + .4, 200); b.remove(); wob = 0; await m.nap(300); ted.g.rotation.y = 0; ted.g.visible = true; ted.g.position.set(d0.x, .14, h0.z + 2.2); ted.joy = true; await jump(ted, at(0, 3.8), 0, 500, 2);
        } else {
          await jump(ted, at(0, HZ + 1), 0, 350, .3); ted.busy = true; ted.g.visible = false; wob = 1; note(110, .8, 'sawtooth', .14, 220); await m.nap(900); wob = 0; G.sfx('win'); const say = bg(m.say(T.fly)), g = cap0.g; ted.g.visible = true; ted.g.rotation.y = 0; ted.g.position.set(top.x, top.y - 1, top.z); ts.up = true;      // khối đội trên đầu Teddy mà bay
          await Promise.all([m.tween(1500, u => { ted.g.position.y = top.y - 1 + sin(u * PI) * 3.4; ted.g.rotation.y = u * PI * 2; }), m.tween(1500, u => { g.position.y = top.y + .14 + sin(u * PI) * 5; })]); G.sfx('pop'); await jump(ted, at(2.2, 4), 0, 700, 2.4); ts.up = false; ted.joy = true; await say;
        }
        await m.nap(400); ted.joy = false; bg(m.tween(300, u => { st.door = 1 - u; }));
      }

      // ---- lên xe tải, Teddy ngồi trong thùng xe, ló đầu ra nhìn
      free(); let truck = null;
      const drive = async (to, say) => { const o = truck && { x: truck.x, z: truck.z }; if (truck) { truck.g.visible = false; } bg(m.nap(1)); await m.ride('truck', { say, ...(o ? { at: o } : {}) }); truck = P.car; ted.busy = true; ted.g.visible = true; riding = true; await m.go(to, { icon: '🧸' }); riding = false; };
      const park = async b => { lock(b); m.unride(); const a = truck.x, c = truck.z, q = at(9.9, 14.2, b), y = truck.g.rotation.y; await m.tween(700, u => { truck.x = a + (q.x - a) * u; truck.z = c + (q.z - c) * u; truck.g.position.set(truck.x, .14 + sin(u * PI) * 1.5, truck.z); truck.g.rotation.y = y + (PI * .9 - y) * u; }); };
      await drive('home', T.ride);

      // ---- HỒI 3: gom đồ vào đúng thùng ở nhà cũ (be_sort)
      cam(0, 6, 2.4, 21, .42, OLD); await park(OLD); const pair = pick(RULES[lv - 1]); let seq = pair.slice(); seq = G.shuffle(seq).slice(0, 2); const rest = pair.find(x => !seq.includes(x)); const used = {}, mess = [[-8.6, 6], [8.6, 6], [-6.6, 10.6]];
      const goods = seq.map((b, i) => { const l = B[b].items.filter(x => !used[x[0]]), x = pick(l), q = at(...mess[i], OLD); used[x[0]] = 1; const r = m.prop(x[1], q.x, 0, q.z); r.g.rotation.z = (i % 2 ? -1 : 1) * .22; return { bin: b, t: x[0], mk: x[1], r, build: p => p.at(0, .25, 0, 0, x[1], lv > 2 ? .78 : .95) }; });
      if (lv === 3) { await jump(ted, at(0, -.4, OLD), 0, 700, 3); ted.busy = true; ted.g.visible = false; } else { await jump(ted, at(-8.8, 2.2, OLD), 0, 700, 3); ted.g.rotation.y = .3; }
      const pack = async bins => {                                                       // đóng nắp; mức 3 có Teddy trốn trong thùng
          const bx = bins.map(b => m.prop(p => p.at(0, 0, 0, 0, q => lidded(q, B[b.id].c), B[b.id].z ? (B[b.id].z > 1 ? 1.15 : .68) : 1), b.pos.x, 0, b.pos.z - 2.5)); bins.forEach(b => { b.pos.y = -9; }); lock(OLD); G.sfx('pop');
          if (lv === 3) { const id = pair.indexOf(rest), b = bx[id]; cam(0, 4, 2.4, 16, .34, OLD); for (let i = 0; i < 3; i++) { await m.tween(260, u => { b.g.rotation.z = sin(u * PI * 4) * .12; }); G.sfx('pop'); } const o = m.prop(p => crate(p, B[rest].c), b.x, 0, b.z, { shadow: false }); b.g.visible = false; const sock = m.prop(p => D.sock(p), b.x, 2.6, b.z, { s: .8, shadow: false }), put = u => sock.g.position.set(ted.g.position.x, ted.g.position.y + 2.95 * u, ted.g.position.z); ted.g.visible = true; ted.g.rotation.y = 0; ted.g.position.set(b.x, -1.2, b.z); ts.up = true; G.sfx('win'); note(240, .3, 'triangle', .25, 900);
            const sk = () => put(1); C.W.ticks.add(sk); m.clean(() => C.W.ticks.delete(sk)); const boo = bg(m.say(T.boo)); await m.tween(420, u => { ted.g.position.y = -1.2 + 2 * u; }); await boo; await m.nap(400); await jump(ted, at(-6.5, 4.4, OLD), 0, 600, 2.4); ts.up = false; o.remove(); b.g.visible = true; C.W.ticks.delete(sk); sock.remove(); }
          cam(3, 9, 2.6, 22, .42, OLD); for (const b of bx) { bg(m.tween(620, u => b.g.scale.setScalar(1 - .55 * u))); await b.move(truck.x, 3, truck.z, 620, 3); b.remove(); G.sfx('pop'); }
      };
      const three = pair.length > 2; let last = [];
      for (const [i, it] of goods.entries()) {
        const bins = (last = pair.map(id => { const o = { id, ok: id === it.bin, color: '#fff0b8', dom: G.el('div') }; o.build = p => { bin(p, id); p.part(0, 0, 0, () => {}, g => { o.pos = g.parent.position; }); }; return o; })), into = o => ({ x: o.pos.x, y: .5, z: o.pos.z - 2.5 });
        lock(OLD); await m.tween(300, u => it.r.g.scale.setScalar(1 - u * .9)); it.r.remove(); m.carry(it); G.sfx('pop');
        await m.choose({ key: `tidy-${pair.join('-')}-${i}`, skill: 'toan.be_phanloai', label: `Tidy up: ${it.t}`, at: 'home', gap: three ? 5.2 : 6.6, shot: { x: OLD.x, z: OLD.z + 6.4, y: 2.2, dist: three ? 21 : 19.5, pitch: .42 }, options: bins,
          ask: again => m.say(i && !again ? S.the(it.t) : [S.the(it.t), T.put]),
          explain: async o => { m.carry(null); const f = over(), w = into(o), r = m.prop(it.mk, f.x, f.y, f.z, { shadow: false }); await r.move(w.x, w.y, w.z, 500, 1.8); note(130, .25, 'square', .12, 300); await r.move(f.x, f.y, f.z, 550, 2.4); r.remove(); m.carry(it); await m.say(EN(B[o.id].here)); },
          after: async o => { m.carry(null); const f = over(), w = into(o), r = m.prop(it.mk, f.x, f.y, f.z, { shadow: false }); G.sfx('star'); await Promise.all([r.move(w.x, w.y, w.z, 650, 2.2), m.tween(650, u => r.g.scale.setScalar(1 - .4 * u))]); note(520, .2, 'triangle', .2, 260); r.remove(); if (lv < 3) bg(cheer()); await m.say(EN(B[it.bin].yes)); if (i) await pack(last); } });
      }
      free(); await drive('build', T.tidy); cam(0, 5, 3, 21, .36); await park(H0); await jump(ted, at(-8.3, 3.8), 0, 700, 2.5); ted.g.rotation.y = .25;

      // ---- HỒI 4: nhớ chỗ, mở thùng tìm đôi (be_pairs)
      const crowd = [];
      if (lv !== 2) {
        const ks = G.shuffle(PAIR).slice(0, lv === 1 ? 2 : 3), want = ks[0], th = m.prop(p => D[want](p), ted.g.position.x, 3.5, ted.g.position.z, { shadow: false, s: 1.05 }), tk = () => { th.g.position.set(ted.g.position.x, ted.g.position.y + 3.25, ted.g.position.z); th.g.rotation.y = sin(C.now * 1.6) * .3; }; ts.up = true; C.W.ticks.add(tk); const off = () => C.W.ticks.delete(tk); m.clean(off);
        const opts = ks.map((k, i) => { const o = { ok: k === want, k, open: 1, v: 1, color: '#fff0b8' }; o.build = p => {
          p.at(0, 0, -2.2, 0, q => { crate(q, ['#ffb3c8', '#9fdcf5', '#c7b5ff'][i]); }); p.part(0, .4, -2.2, q => D[k](q), (g, t) => { o.pos = g.parent.position; o.v += (o.open - o.v) * .2; g.visible = o.v > .06 && !o.gone; g.position.y = .4 + 1.45 * o.v + sin(t * 3) * .08 * o.v; g.scale.setScalar(.62 + .4 * o.v); g.rotation.y = sin(t * 1.6) * .3 * o.v; });
          p.part(-1.3, 1.82, -2.2, q => { q.soft(1.3, 0, 0, 3, .28, 2.45, HONEY, { b: .1 }); q.ball(1.3, .34, 0, .24, MILK, { seg: 9 }); }, g => { g.rotation.z = o.v * 2.1; });
        }; return o; }), shut = v => opts.forEach(o => { o.open = v; });
        await m.choose({ key: 'pair-' + want, skill: 'kn.be_nho', label: `Find the match (${want})`, gap: lv === 1 ? 6.4 : 4.9, shot: { x: H0.x - 1, z: H0.z + 5, y: 2.9, dist: 20.5, pitch: .36 }, options: opts,
          ask: async again => { if (!again) { await m.say(T.look); await m.nap(1300); shut(0); G.sfx('pop'); note(300, .2, 'triangle', .2, 160); await m.nap(500); } await m.say(T.match); },
          explain: async o => { o.open = 1; G.sfx('pop'); await m.say(EN(o.k)); await m.say(T.again); },
          after: async o => { o.open = 1; G.sfx('star'); await m.nap(350); const r = m.prop(p => D[want](p), o.pos.x, 2, o.pos.z - 2.2, { s: 1.02 }); o.gone = true; off(); const a = at(-1.3, 4.6), b = at(1.3, 4.6); opts.forEach(x => { x.pos.y = -9; }); await Promise.all([stand(0, 8.4), r.move(b.x, 0, b.z, 700, 2.5), th.move(a.x, 0, a.z, 700, 2.5)]); G.sfx('pop'); for (const q of [r, th]) { q.g.rotation.y = 0; q.joy = true; dance.push(q); crowd.push(q); } ts.up = false; bg(cheer()); await m.say(S.two(want)); } });
        lock(); for (const [i, q] of crowd.entries()) { q.joy = false; await jump(q, at(9 + i * 2, 3.4 + i * .5), 0, 420, 1.6); }
      }

      // ---- HỒI 5: ghép hai nửa thú bông (be_puzzle)
      if (lv > 1) {
        const ks = G.shuffle(ANIMAL).slice(0, lv === 2 ? 2 : 3), want = ks[0], hold2 = () => m.carry({ build: p => half(p, want, -1) });
        const opts = ks.map(k => { const o = { ok: k === want, k, color: '#fff0b8' }; o.build = p => p.part(0, .3, -1.1, q => half(q, k, 1), (g, t) => { o.pos = g.parent.position; g.visible = !o.gone; g.position.y = .3 + (o.still ? 0 : Math.abs(sin(t * 2.2 + k.length)) * .16); g.scale.setScalar(1.25); }); return o; }), slot = o => ({ x: o.pos.x, y: .26, z: o.pos.z - 1.1 });
        lock(); hold2();
        await m.choose({ key: 'half-' + want, skill: 'kn.be_ghep', label: `Where is the ${want}?`, gap: lv === 2 ? 6.4 : 5, shot: { x: H0.x, z: H0.z + 5.4, y: 2.8, dist: 19, pitch: .36 }, options: opts, ask: S.where(want),
          explain: async o => { m.carry(null); o.still = 1; const f = over(), w = slot(o), r = m.prop(p => half(p, want, -1), f.x, f.y, f.z, { s: 1.25, shadow: false }); await r.move(w.x, w.y, w.z, 550, 1.2); G.sfx('pop'); await m.say(S.its(o.k)); note(140, .3, 'square', .12, 420); await m.tween(300, u => { r.g.rotation.z = sin(u * PI * 3) * .12; }); await r.move(f.x, f.y, f.z, 500, 2); r.remove(); hold2(); },      // nửa thỏ nửa voi: buồn cười, rồi bật ra
          after: async o => { m.carry(null); o.still = 1; const f = over(), w = slot(o), r = m.prop(p => half(p, want, -1), f.x, f.y, f.z, { s: 1.25, shadow: false }); await r.move(w.x, w.y, w.z, 550, 1.2); G.sfx('correct'); const all = m.prop(p => pet(p, want), w.x, 0, w.z, { s: 1.25 }); r.remove(); o.gone = true; opts.forEach(x => { x.pos.y = -9; }); bg(stand(o.pos.x + - H0.x + (o.pos.x < H0.x ? 3 : -3), 7.4)); await m.tween(400, u => { const e = sin(u * PI * 2) * .18; all.g.scale.set(1.25 * (1 + e), 1.25 * (1 - e), 1.25 * (1 + e)); }); all.joy = true; dance.push(all); bg(cheer()); await m.say([S.its(want), AV[want]]); all.joy = false; crowd.unshift(all); } });
      }

      // ---- kết: cả nhà ra ăn mừng, cửa sổ sáng, gấu con nhảy ra khỏi cửa
      lock(); cam(0, 3.4, 3.7, 21, .27); spot(at(7.4, 9)); const places = [[-5.2, 4.6], [5.4, 4.4], [8, 3.2]]; await Promise.all([stand(0, 9.4), ...crowd.map((q, i) => { dance.includes(q) || dance.push(q); return jump(q, at(...places[i]), 0, 600, 1.8); })]);
      while (P.frozen) C.freeze(false); await m.go(at(0, 3.6), { say: T.done, icon: '🚪', r: 1.8 }); lock(); note(700, .15, 'triangle', .2, 1200); await stand(0, 8.6); P.yaw = 0;
      await m.tween(400, u => { st.door = u; }); names.forEach((k, i) => { const w = winAt(i); m.prop(p => { flat(p, k, .3, .78, .08, '#fff27a'); eyes(p, k === 'triangle' ? -.3 : .1, .44, .26, .12); smile(p, k === 'triangle' ? -.64 : -.24, .42); }, w.x, w.y, w.z + .3, { shadow: false, s: .92 }); G.sfx('star'); });
      const cubs = [['#f0c27a', '#3f8cff', -2.2], ['#8a5a34', '#ffd23f', 2.4], ['#ffffff', '#ff6aa8', 0]].slice(0, lv === 1 ? 2 : 3); for (const [f, t, x] of cubs) { const r = m.prop(p => teddy(p, { f, t, st: { up: 1 } }), h0.x, .2, h0.z + 2.2, { s: .68 }); note(500 + x * 60, .2, 'triangle', .2, 900); r.joy = true; await jump(r, at(x, 5 + (x ? 0 : -.8)), 0, 480, 2); dance.push(r); }
      ts.up = true; dance.forEach(r => { r.joy = true; }); m.carry({ build: key }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.nap(1300);
    },
    lines: () => [...Object.values(T), ...Object.values(SH).map(x => x[0] + '!'), ...Object.values(XV), ...Object.values(AV), ...Object.keys(SH).flatMap(k => [S.go(k), S.a(k), S.thats(k)]), ...Object.keys(X).flatMap(k => [S.find(k), S.a(k), S.thats(k)]), ...Object.values(B).flatMap(b => [EN(b.here), EN(b.yes), ...b.items.map(x => S.the(x[0]))]), ...PAIR.flatMap(k => [EN(k), S.two(k)]), ...ANIMAL.flatMap(k => [S.its(k), S.where(k)])] });
})();


// Nhiệm vụ Bean: Nhà khoa học nhí và bạn nhỏ lớn quá tay (thay be_float, be_grow, be_made, be_weather, be_garden, be_power).
// Bạn nhỏ mắc kẹt trên hòn đá giữa bể nước: thả đồ nổi làm phao cứu bạn (nổi hay chìm), gõ thử tìm cái giường (làm bằng gì), đội bạn lái xe tới nhà Teddy,
// hái rau cho bạn ăn (vườn rau), đuổi theo ông mặt trời nhảy qua nhảy lại, mỗi lần chạm là một ngày (lớn lên)… mà ông mặt trời hăng quá, bạn ấy lớn bằng ngôi nhà!
// Rồi trời đổi thời tiết trên đầu Teddy, máy cần điện nhờ mẹ cắm giúp, và Bean ngồi trên đầu bạn khổng lồ ngắm phố.
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', WHITE = '#ffffff', PINK = '#ff9fb2', pick = a => a[Math.floor(Math.random() * a.length)];
  const RAIN = ['#ff4d4d', '#ff9a2f', '#ffe03f', '#4fc24a', '#3f9cff', '#9a5ae8'];
  // kính, nước: đổi sang chất liệu trong suốt (dọn cùng vật vì không có ảnh riêng)
  const clear = (g, o) => g.traverse(k => { if (k.isMesh && !k.userData.trong) { k.userData.trong = 1; k.material = new window.THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: o, depthWrite: false, side: window.THREE.DoubleSide }); } });
  const seeThru = (p, o, draw) => p.part(0, 0, 0, draw, g => { if (!g.userData.xong) { g.userData.xong = 1; clear(g, o); } });

  // ---------- con vật: chân ở gốc, mặt quay về +z
  const eye = (p, x, y, z, r = .13) => { p.ball(x, y, z, r, INK, { seg: 8 }); p.ball(x + r * .3, y + r * .4, z + r * .75, r * .4, WHITE, { seg: 5 }); }, eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) eye(p, s * dx, y, z, r); }, cheeks = (p, y, z, dx) => { for (const s of [-1, 1]) p.ball(s * dx, y, z, .13, PINK, { seg: 6, sz: .5 }); };
  const smile = (p, y, z, w, r = .045, c = INK) => { for (let i = -3; i < 3.1; i += .5) p.ball(i / 3 * w, y + i * i / 9 * w * .5, z - i * i / 9 * w * .22, r, c, { seg: 5 }); };
  const HEAD = {
    dog(p) { const c = '#e0a868'; p.ball(0, 0, 0, .74, c, { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .74, -.05, 0, .25, '#8a5a34', { seg: 9, sy: 2.1, rz: s * .22 }); p.ball(0, -.2, .56, .36, '#fff3df', { seg: 10, sy: .8 }); p.ball(0, -.04, .88, .14, INK, { seg: 8, sy: .8 }); p.ball(0, -.42, .78, .13, '#ff7f8f', { seg: 7, sy: 1.3, sz: .5 }); eyes(p, .18, .64, .28); cheeks(p, -.12, .58, .52); },
    cat(p) { const c = '#ff9f43'; p.ball(0, 0, 0, .74, c, { seg: 14 }); for (const s of [-1, 1]) { p.cone(s * .45, .42, 0, .3, .62, c, { seg: 4, rz: -s * .25 }); p.cone(s * .45, .46, .1, .17, .42, '#ffd0c0', { seg: 4, rz: -s * .25 }); p.ball(s * .15, -.2, .62, .2, WHITE, { seg: 8 }); for (const k of [-1, 0, 1]) p.box(s * .72, -.18 + k * .1, .6, .52, .035, .035, INK, { rz: s * k * .2 }); } for (const x of [-.18, 0, .18]) p.box(x, .5, .5, .08, .22, .1, '#c9601f', { rx: -.7 }); p.ball(0, -.08, .8, .09, '#ff6f8f', { seg: 6 }); eyes(p, .14, .64, .28); cheeks(p, -.14, .56, .54); },
    cow(p, big) { p.ball(0, 0, 0, .74, WHITE, { seg: 14 }); p.ball(.34, .24, .3, .4, '#4a3a3a', { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .84, .16, -.05, .28, s > 0 ? '#4a3a3a' : WHITE, { seg: 8, sy: .6, sz: .5 }); if (big) p.cone(s * .38, .56, 0, .14, .5, '#f3dca6', { seg: 6, rz: -s * .35 }); } p.ball(0, -.28, .5, .46, '#ffb3c4', { seg: 10, sy: .7 }); for (const s of [-1, 1]) { p.ball(s * .16, -.24, .92, .06, '#b4516b', { seg: 5 }); p.ball(s * .27, .14, .64, .17, WHITE, { seg: 8, sz: .6 }); } eyes(p, .14, .73, .27); },
  };
  const FUR = { dog: ['#e0a868', '#fff3df'], cat: ['#ff9f43', '#fff3df'], cow: [WHITE, '#ffe3ea'] };
  const sit = (p, k) => { const [c, b] = FUR[k]; p.ball(0, .55, 0, .55, c, { seg: 12 }); p.ball(0, .52, .22, .4, b, { seg: 9 }); for (const s of [-1, 1]) { p.ball(s * .32, .16, .42, .2, c, { seg: 7, sy: .75, sz: 1.4 }); } if (k !== 'cow') p.ball(.35, .45, -.55, .13, c, { seg: 6, sz: 2.4, rx: .5 }); p.at(0, 1.4, .12, 0, q => HEAD[k](q)); };
  const stand = (p, k) => {
    const [c, b] = FUR[k]; for (const s of [-1, 1]) for (const z of [-.95, .55]) { p.cyl(s * .4, 0, z, .2, .95, c, { seg: 8 }); p.ball(s * .4, .12, z + .08, .23, k === 'cow' ? '#4a3a3a' : b, { seg: 7, sy: .6 }); } p.ball(0, 1.25, -.2, .74, c, { seg: 14, sz: 1.55 }); p.ball(0, 1.1, .55, .5, b, { seg: 9 });
    if (k === 'cow') { for (const [x, y, z, r] of [[-.5, 1.5, -.5, .4], [.5, 1.35, -.1, .38]]) p.ball(x, y, z, r, '#4a3a3a', { seg: 8 }); p.ball(0, .6, -.5, .28, '#ffb3c4', { seg: 7, sy: .7 }); }
    if (k === 'cat') for (const z of [-.9, -.4, .1]) p.box(0, 1.86, z, .7, .12, .16, '#c9601f');
    p.cyl(0, 1.4, -1.25, .13, 1.1, c, { seg: 7, rx: -.45, r2: .1 }); if (k !== 'cat') p.ball(0, 2.42, -1.75, .2, k === 'cow' ? '#4a3a3a' : '#8a5a34', { seg: 7 }); p.at(0, 2.2, .85, 0, q => HEAD[k](q, 1), .95);
  };
  const feet = p => { for (const s of [-1, 1]) { p.cyl(s * .26, 0, 0, .07, .4, '#e0792a', { seg: 6 }); p.ball(s * .26, .07, .14, .18, '#ff8c2f', { seg: 7, sy: .4, sz: 1.5 }); } };
  const chick = (p, c = '#ffe04f') => { feet(p); p.ball(0, .72, 0, .52, c, { seg: 12 }); for (const s of [-1, 1]) p.ball(s * .5, .74, 0, .24, '#ffc21f', { seg: 8, sx: .4, sz: 1.2 }); p.ball(0, 1.45, .08, .54, c, { seg: 12 }); p.cone(0, 1.92, 0, .1, .28, '#ffc21f', { seg: 5 }); p.cone(0, 1.4, .56, .16, .36, '#ff8c2f', { seg: 6, rx: PI / 2 }); eyes(p, 1.54, .55, .22, .1); cheeks(p, 1.34, .5, .36); };
  const flat = c => p => c(p);
  const BEAST = {
    duckling(p) { const c = '#ffe77a'; feet(p); p.ball(0, .7, -.08, .52, c, { seg: 12, sz: 1.25, sy: .9 }); p.cone(0, .78, -.7, .2, .34, c, { seg: 6, rx: -.9 }); for (const s of [-1, 1]) p.ball(s * .48, .74, -.1, .27, '#ffd23f', { seg: 8, sx: .4, sz: 1.3, sy: .8 }); p.ball(0, 1.42, .12, .52, c, { seg: 12 }); p.ball(0, 1.32, .72, .26, '#ff8c2f', { seg: 9, sy: .38, sz: 1.2 }); eyes(p, 1.56, .55, .23, .1); cheeks(p, 1.3, .5, .4); },
    puppy: p => sit(p, 'dog'), dog: p => stand(p, 'dog'), kitten: p => sit(p, 'cat'), cat: p => stand(p, 'cat'), calf: p => sit(p, 'cow'), cow: p => stand(p, 'cow'), chick: flat(chick),
    hen(p) { p.at(0, 0, 0, 0, q => { feet(q); }, 1.4); p.ball(0, 1.15, -.1, .88, '#d9703a', { seg: 14, sz: 1.15 }); p.ball(0, 1.05, .35, .62, '#f2a060', { seg: 10 }); for (const s of [-1, 1]) p.ball(s * .82, 1.2, -.15, .5, '#b9532a', { seg: 9, sz: 1.3, sy: .85 }); for (const [x, r] of [[-.3, .35], [0, 0], [.3, -.35]]) p.ball(x, 1.95, -1.05, .26, '#7a3b1e', { seg: 7, sy: 2.4, rx: -.45, rz: r }); p.cyl(0, 1.5, .4, .45, .7, '#d9703a', { seg: 10, r2: .36 }); p.ball(0, 2.4, .45, .5, '#d9703a', { seg: 12 }); for (const [z, r] of [[.25, .2], [.48, .24], [.7, .18]]) p.ball(0, 2.92, z, r, '#ff3f3f', { seg: 7 }); p.cone(0, 2.38, .9, .19, .45, '#ffb02f', { seg: 6, rx: PI / 2 }); p.ball(0, 2.08, .92, .15, '#ff3f3f', { seg: 7, sy: 1.5 }); eyes(p, 2.5, .85, .24, .11); },
    duck(p) { p.at(0, 0, 0, 0, q => { feet(q); }, 1.4); p.ball(0, 1, -.1, .85, WHITE, { seg: 14, sz: 1.3, sy: .85 }); for (const s of [-1, 1]) p.ball(s * .78, 1.05, -.2, .45, '#dfe8f5', { seg: 9, sz: 1.5, sy: .8 }); p.cone(0, 1.2, -1.1, .3, .5, WHITE, { seg: 7, rx: -.9 }); p.cyl(0, 1.3, .5, .32, .9, WHITE, { seg: 10, r2: .27 }); p.cyl(0, 1.75, .5, .33, .16, '#3fae5a', { seg: 12 }); p.ball(0, 2.4, .55, .5, WHITE, { seg: 12 }); p.ball(0, 2.3, 1.1, .3, '#ff8c2f', { seg: 9, sy: .38, sz: 1.25 }); eyes(p, 2.52, .97, .22, .1); },
    tadpole(p) { p.ball(0, .62, .15, .62, '#5f8248', { seg: 14 }); p.ball(0, .45, .4, .42, '#a3c97e', { seg: 9 }); for (const [z, r] of [[-.55, .32], [-.9, .24], [-1.2, .16], [-1.45, .1]]) p.ball(sin(z * 3) * .16, .62, z, r, '#7fa05a', { seg: 8, sy: 1.4 }); for (const s of [-1, 1]) { p.ball(s * .28, .95, .55, .22, WHITE, { seg: 9 }); p.ball(s * .28, .95, .73, .11, INK, { seg: 7 }); } smile(p, .5, .84, .2); cheeks(p, .6, .66, .42); },
    legs(p) { BEAST.tadpole(p); for (const s of [-1, 1]) { p.ball(s * .6, .3, -.05, .22, '#6cbf52', { seg: 8, sy: 1.4 }); p.ball(s * .72, .1, .22, .2, '#6cbf52', { seg: 7, sy: .5, sz: 1.5 }); } },
    frog(p) { const c = '#6cc94f'; for (const s of [-1, 1]) { p.ball(s * .8, .55, -.15, .48, '#58b03e', { seg: 10, sz: 1.3 }); p.ball(s * .95, .14, .5, .3, c, { seg: 8, sy: .45, sz: 1.5 }); p.cyl(s * .42, .05, .62, .14, .8, c, { seg: 7 }); p.ball(s * .42, .12, .78, .22, c, { seg: 7, sy: .5 }); } p.ball(0, .95, 0, .8, c, { seg: 14 }); p.ball(0, .85, .3, .6, '#d6f5b0', { seg: 10 }); p.ball(0, 1.75, .25, .82, c, { seg: 14, sy: .78 }); for (const s of [-1, 1]) { p.ball(s * .42, 2.3, .35, .32, c, { seg: 9 }); p.ball(s * .42, 2.33, .52, .24, WHITE, { seg: 8 }); p.ball(s * .42, 2.33, .7, .12, INK, { seg: 7 }); } smile(p, 1.46, 1.06, .46, .06, '#a8434f'); cheeks(p, 1.72, .9, .55); },
    cater(p) { for (let i = 4; i > 0; i--) { const x = sin(i * 1.5) * .22, z = .35 - i * .48; p.ball(x, .42 + (i % 2) * .1, z, .42, i % 2 ? '#ffd23f' : '#7bcf4f', { seg: 10 }); for (const s of [-1, 1]) p.ball(x + s * .28, .1, z, .11, INK, { seg: 5 }); } p.ball(0, .85, .42, .6, '#7bcf4f', { seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .22, 1.35, .4, .045, .42, INK, { seg: 5, rz: -s * .3 }); p.ball(s * .37, 1.8, .4, .12, '#ff5a7a', { seg: 7 }); } eyes(p, .98, .94, .22, .12); cheeks(p, .76, .9, .42); smile(p, .62, 1, .17); },
    cocoon(p) { p.box(0, 2.62, 0, 2.6, .2, .24, '#a8713f'); for (const s of [-1, 1]) p.cyl(s * 1.2, 0, 0, .12, 2.7, '#a8713f', { seg: 6 }); p.ball(.8, 2.95, 0, .32, '#6cc94f', { seg: 7, sy: .5 }); p.cyl(0, 2.2, 0, .08, .5, INK, { seg: 5 }); p.ball(0, 1.4, 0, .62, '#b8d977', { seg: 14, sy: 1.55 }); for (const y of [.75, 1.15, 1.55, 1.95]) p.ring(0, y, 0, .62 * Math.sqrt(1 - ((y - 1.4) / .98) ** 2), .05, '#7fa53f', { rx: PI / 2, seg: 14 }); },
    butterfly(p) { p.ball(0, 1.6, 0, .26, '#5b3a7a', { seg: 10, sy: 3 }); p.ball(0, 2.62, .05, .46, '#ffd9a0', { seg: 12 }); eyes(p, 2.68, .43, .18, .1); cheeks(p, 2.5, .4, .3); smile(p, 2.37, .5, .15, .035, '#a8434f'); for (const s of [-1, 1]) { p.cyl(s * .15, 2.95, 0, .04, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .36, 3.45, 0, .11, '#ff5a7a', { seg: 6 }); p.part(0, 0, 0, q => { q.ball(s * 1.15, 2.35, -.1, 1, '#7f8cff', { seg: 14, sz: .1 }); q.ball(s * 1.25, 2.45, .02, .5, '#ffe04f', { seg: 10, sz: .1 }); q.ball(s * .85, 1.1, -.1, .7, '#ff8fc0', { seg: 12, sz: .12 }); q.ball(s * .9, 1.1, .02, .32, WHITE, { seg: 8, sz: .1 }); }, (g, t) => { g.rotation.y = s * (.15 + sin(t * 5) * .4); }); } },
    fish(p) { p.disc(0, .1, 1.35, '#6cc8f7', .1, { seg: 18 }); p.at(0, .35, 0, PI / 2 - .5, q => { q.ball(0, .85, 0, .72, '#ff8c3a', { seg: 14, sy: .9, sz: 1.35 }); q.ball(0, .85, .12, .74, WHITE, { seg: 14, sy: .9, sz: .3 }); for (const s of [-1, 1]) { q.ball(0, .85 + s * .35, -1.15, .32, '#ff6a2a', { seg: 8, sy: 1.5, rx: s * .6 }); eye(q, s * .5, 1.02, .62, .15); } q.cone(0, 1.35, -.1, .3, .55, '#ff6a2a', { seg: 5 }); q.ball(0, .72, .95, .12, '#d9434f', { seg: 6 }); }); },
    bee(p) { p.ball(0, 1.3, -.2, .75, '#ffd23f', { seg: 14, sz: 1.2 }); for (const z of [-.55, -.1]) p.cyl(0, 1.3, z - .11, .77, .22, INK, { seg: 16, rx: PI / 2 }); p.ball(0, 1.45, .75, .55, '#ffd23f', { seg: 12 }); eyes(p, 1.55, 1.2, .23, .12); cheeks(p, 1.35, 1.15, .36); for (const s of [-1, 1]) { p.ball(s * .75, 2.05, -.2, .6, '#dff4ff', { seg: 10, sy: .2, rz: s * .5 }); p.cyl(s * .18, 1.9, .8, .04, .4, INK, { seg: 5, rz: -s * .3 }); p.ball(s * .3, 2.3, .8, .1, INK, { seg: 6 }); } p.cone(0, 1.3, -1, .12, .4, INK, { seg: 6, rx: -PI / 2 }); },
  };
  const two = (a, b) => [[a, .85], [a, 1.05], [a, 1.3], [b, 1.05]], TOP = { dog: 2.95, cat: 2.95, cow: 2.95, hen: 3, duck: 2.95, frog: 2.6, butterfly: 3 };
  // [tiếng Anh, con lớn, câu giảng, các nấc lớn, con dễ nhầm]
  const Q = {
    puppy: ['a puppy', 'dog', 'Chó con lớn lên thành chó lớn.', two('puppy', 'dog')], kitten: ['a kitten', 'cat', 'Mèo con lớn lên thành mèo lớn.', two('kitten', 'cat')], chick: ['a chick', 'hen', 'Gà con lớn lên là gà mái.', two('chick', 'hen'), 'duck'], duckling: ['a duckling', 'duck', 'Vịt con lớn lên thành vịt lớn.', two('duckling', 'duck'), 'hen'],
    calf: ['a calf', 'cow', 'Bê con lớn lên thành bò.', two('calf', 'cow'), 'dog'], tadpole: ['a tadpole', 'frog', 'Nòng nọc lớn lên thành ếch.', [['tadpole', .95], ['tadpole', 1.25], ['legs', 1.35], ['frog', 1.05]], 'fish'], cater: ['a caterpillar', 'butterfly', 'Sâu bướm lớn lên thành bướm.', [['cater', .95], ['cater', 1.3], ['cocoon', 1], ['butterfly', 1]], 'bee'],
  };
  const its = k => EN(`It's ${Q[k][0]}.`), thats = k => EN(`That's a ${k}.`), grows = k => EN(`${Q[k][0].replace('a', 'A')} grows into a ${Q[k][1]}.`);

  // ---------- đồ thả vào nước: đáy ở gốc, cao chừng 1.4. [vẽ, tiếng Việt, nổi?, phần chìm dưới mặt nước, chỗ ngồi]
  const D = {
    duck: [p => { const c = '#ffd23f'; p.ball(0, .55, 0, .72, c, { seg: 14, sy: .72, sz: 1.25 }); p.cone(0, .75, -.75, .3, .5, c, { seg: 7, rx: -.8 }); for (const s of [-1, 1]) p.ball(s * .66, .62, -.1, .32, '#ffbe1f', { seg: 8, sy: .8, sz: 1.4 }); p.ball(0, 1.35, .5, .5, c, { seg: 12 }); p.ball(0, 1.25, 1, .24, '#ff8a2b', { seg: 8, sy: .45, sz: 1.2 }); eyes(p, 1.48, .92, .2, .1); }, 'Vịt cao su', 1, .4, .95],
    ball: [p => { p.ball(0, .8, 0, .8, '#ff5a5a', { seg: 16 }); p.ball(0, .8, 0, .815, WHITE, { seg: 16, sy: .42 }); p.ball(0, .8, 0, .825, '#3f8cff', { seg: 16, sy: .2 }); }, 'Quả bóng', 1, .4, 1.5],
    leaf: [p => { p.at(0, .3, 0, .4, q => { q.ball(0, 0, 0, 1.35, '#5cc04a', { seg: 14, sy: .16, sz: .62 }); q.cone(1.1, 0, 0, .4, .8, '#5cc04a', { seg: 6, rz: -PI / 2 }); q.box(0, .2, 0, 2.6, .06, .09, '#2f7d2a'); for (const x of [-.7, -.15, .4]) for (const s of [-1, 1]) q.box(x, .17, s * .3, .07, .06, .7, '#2f7d2a', { ry: s * .6 }); q.cyl(-1.75, -.02, 0, .08, .6, '#2f7d2a', { seg: 5, rz: -PI / 2 }); }); }, 'Chiếc lá', 1, .25, .5],
    boat: [p => boat(p, .95), 'Thuyền giấy', 1, .35, .95],
    apple: [p => { for (const s of [-1, 1]) p.ball(s * .2, .72, 0, .68, '#f0382e', { seg: 12 }); p.cyl(0, 1.3, 0, .07, .42, '#6b4a35', { seg: 5 }); p.ball(.3, 1.6, 0, .28, '#5cc54a', { seg: 7, sy: .4 }); p.ball(-.45, 1, .5, .12, WHITE, { seg: 6 }); }, 'Quả táo', 1, .95, 1.35],
    wood: [p => { p.box(0, 0, 0, 1.9, 1.15, 1.2, '#dda05c'); for (const y of [.25, .55, .85]) p.box(0, y, .61, 1.7, .06, .04, '#a8672f'); for (const s of [-1, 1]) p.box(s * .96, .2, 0, .04, .7, .7, '#b9783a'); p.cyl(.35, .5, .6, .17, .05, '#8a5226', { seg: 10, rx: PI / 2 }); }, 'Khối gỗ', 1, .65, 1.15],
    orange: [p => { p.ball(0, .75, 0, .75, '#ff9428', { seg: 14 }); p.cyl(0, 1.46, 0, .1, .08, '#5a8a34', { seg: 6 }); p.ball(.26, 1.55, 0, .28, '#5cc54a', { seg: 7, sy: .35 }); for (const [x, y] of [[-.3, .9], [.1, .6], [.35, 1], [-.15, .4]]) p.ball(x, y, .68, .035, '#d9701a', { seg: 4 }); }, 'Quả cam', 1, .95, 1.4],
    stone: [p => { p.ball(0, .55, 0, .9, '#a3a8b5', { seg: 9, sy: .65 }); p.ball(-.35, .75, .15, .5, '#b9bdc9', { seg: 7 }); p.ball(.5, .5, .25, .48, '#8d93a3', { seg: 7 }); }, 'Hòn đá', 0],
    key: [p => { const c = '#ffc93a'; p.ring(0, 1.55, 0, .45, .15, c, { seg: 18 }); p.box(0, .1, 0, .24, 1.05, .24, c); p.box(.3, .12, 0, .42, .2, .22, c); p.box(.26, .5, 0, .34, .2, .22, c); }, 'Chìa khoá', 0],
    spoon: [p => { p.cyl(0, 0, 0, .12, 1.2, '#b4bed1', { seg: 8, r2: .1 }); p.ball(0, 1.55, 0, .45, '#dde3ee', { seg: 12, sy: 1.25, sz: .3 }); p.ball(0, 1.55, .09, .32, '#b4bed1', { seg: 10, sy: 1.25, sz: .2 }); }, 'Cái thìa', 0],
    coin: [p => { p.cyl(0, .8, -.1, .8, .2, '#e0a01f', { rx: PI / 2, seg: 22 }); p.cyl(0, .8, .05, .64, .09, '#ffe27a', { rx: PI / 2, seg: 22 }); for (let i = 0; i < 5; i++) p.cone(sin(i * 1.257) * .1, .8 + cos(i * 1.257) * .1, .16, .17, .34, '#e0a01f', { seg: 4, rz: -i * 1.257 }); }, 'Đồng xu', 0],
    marble: [p => { p.ball(0, .7, 0, .7, '#8fe3ff', { seg: 16 }); for (let i = 0; i < 7; i++) p.ball(-.45 + i * .15, .4 + i * .1, .56 + sin(i / 6 * PI) * .1, .14, '#2f7df0', { seg: 6 }); p.ball(-.25, 1.05, .54, .1, WHITE, { seg: 6 }); }, 'Viên bi', 0],
  };
  function boat(p, s) { p.at(0, 0, 0, 0, q => { q.roof(0, 1.05, .3, 3, 1.35, .1, '#eef3fa', { rz: PI }); q.roof(0, 1.05, -.3, 3, 1.35, .1, '#dde7f3', { rz: PI }); q.box(0, 0, 0, 1.15, .35, .62, WHITE); q.roof(0, .8, 0, 1.3, 1.35, .14, WHITE); q.box(0, .1, .36, .05, .9, .03, '#8fb4dd'); for (const k of [-1, 1]) q.box(k * .5, .3, .36, .05, .85, .03, '#8fb4dd', { rz: k * .75 }); }, s); }

  // ---------- giường thử vật liệu: vật rỗng, bạn nhỏ ngồi vừa. [vẽ, câu giảng, chỗ ngồi]
  const lid = (p, y, r, c) => p.disc(0, 0, r, c, y, { seg: 20 });
  const M = {
    wood: [p => { p.box(0, 0, 0, 2.3, .2, 1.8, '#a56a3a'); for (const y of [.1, .52, .94]) { for (const s of [-1, 1]) { p.box(0, y, s * .86, 2.4, .34, .12, '#e3a45c'); p.box(s * 1.14, y, 0, .12, .34, 1.7, '#d1904a'); } p.box(.2, y + .16, .93, 1.6, .04, .02, '#a3672c'); } for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * 1.08, 0, b * .9, .26, 1.36, .16, '#b87838'); }, 'Làm bằng gỗ, gõ kêu cốc cốc!', .3],
    paper: [p => boat(p, 1.05), 'Làm bằng giấy, kêu sột soạt!', .4],
    metal: [p => { p.cyl(0, 0, 0, 1.05, 1.15, '#b4c0cf', { seg: 22 }); p.cyl(0, 1.08, 0, 1.15, .14, '#e9eef5', { seg: 22 }); lid(p, 1.25, .98, '#7f8ea3'); for (const s of [-1, 1]) { p.ring(s * 1.2, .75, 0, .26, .09, '#7f8ea3', { seg: 10 }); } p.box(-.45, .2, .95, .12, .75, .06, WHITE, { ry: -.45 }); p.box(-.2, .35, 1.03, .1, .45, .05, WHITE, { ry: -.2 }); }, 'Làm bằng kim loại, gõ kêu keng keng!', .5],
    glass: [p => { p.disc(0, 0, 1, '#8fd3ec', .1, { seg: 20 }); p.ball(.1, .38, .1, .26, '#ff8c3a', { seg: 8, sx: 1.4 }); p.ring(0, 1.3, 0, .98, .07, '#eafaff', { rx: PI / 2, seg: 22 }); p.box(-.5, .35, .86, .12, .65, .05, WHITE, { ry: -.5 }); seeThru(p, .36, q => { q.cyl(0, 0, 0, 1, .7, '#8fdcf7', { seg: 22, r2: 1.18, open: 1 }); q.cyl(0, .7, 0, 1.18, .6, '#8fdcf7', { seg: 22, r2: .98, open: 1 }); }); }, 'Làm bằng thủy tinh, nhìn xuyên qua được!', .3],
    wool: [p => { const c = '#ff6f8f'; p.ball(0, .72, 0, 1.08, c, { seg: 16, sy: .72 }); p.cyl(0, .82, 0, 1.18, .5, '#ffb0c2', { seg: 20 }); for (let i = 0; i < 16; i++) p.box(sin(i * PI / 8) * 1.17, .84, cos(i * PI / 8) * 1.17, .1, .46, .08, '#d9476b', { ry: i * PI / 8 }); lid(p, 1.36, 1.02, '#c93d62'); for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3; p.ball(sin(a) * .98, .5, cos(a) * .98, .1, WHITE, { seg: 5 }); } p.ball(1.25, .38, .35, .4, WHITE, { seg: 9 }); }, 'Làm bằng len, mềm và ấm!', .75],
    plastic: [p => { p.cyl(0, 0, 0, .82, 1.15, '#2fa8f0', { seg: 22, r2: 1.08 }); p.cyl(0, 1.08, 0, 1.17, .15, '#ffd23f', { seg: 22 }); lid(p, 1.26, 1, '#bfe9ff'); p.raw(new p.T.TorusGeometry(1.12, .07, 5, 18, PI), 0, 1.15, -.1, 1, 1, 1, '#ffd23f', { rx: -.75 }); for (let i = 0; i < 5; i++) p.cone(sin(i * 1.257) * .1, .6 + cos(i * 1.257) * .1, .96, .15, .3, '#ffd23f', { seg: 4, rz: -i * 1.257 }); p.box(-.5, .3, .84, .12, .6, .05, WHITE, { ry: -.5 }); }, 'Làm bằng nhựa, nước không thấm qua!', .85],
  };

  // ---------- rau trong vườn: mọc từ đất
  const leaves = (p, y, n = 5, c = '#4fb23f') => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; p.ball(cos(a) * .22, y + .35, sin(a) * .22, .13, c, { seg: 6, sy: 3.4, rz: -cos(a) * .45, rx: sin(a) * .45 }); } };
  const V = {
    carrot: ['a carrot', 'Củ cà rốt', p => { p.cone(0, 1.35, 0, .52, 1.5, '#ff8c2f', { seg: 12, rx: PI }); p.ball(0, 1.32, 0, .52, '#ff8c2f', { seg: 12, sy: .5 }); for (const [y, x] of [[1, -.12], [.7, .1]]) p.box(x, y, .36 - (1 - y) * .3, .3, .06, .1, '#d9651a'); leaves(p, 1.4, 6); }],
    tomato: ['a tomato', 'Quả cà chua', p => { p.ball(0, .72, 0, .82, '#ff4d3d', { seg: 14, sy: .86 }); for (let i = 0; i < 5; i++) p.ball(cos(i * 1.257) * .32, 1.38, sin(i * 1.257) * .32, .3, '#4fb23f', { seg: 6, sy: .3, sz: .5, ry: -i * 1.257 }); p.cyl(0, 1.38, 0, .08, .35, '#4fb23f', { seg: 5 }); p.ball(-.4, 1, .55, .13, '#ffd0c8', { seg: 6 }); }],
    corn: ['corn', 'Bắp ngô', p => { p.ball(0, 1.05, 0, .48, '#ffd93a', { seg: 12, sy: 2 }); for (let j = 0; j < 6; j++) for (let i = -2; i < 3; i++) { const y = .55 + j * .24, r = .47 * Math.sqrt(Math.max(.1, 1 - ((y - 1.05) / .98) ** 2)); p.ball(sin(i * .5) * r, y, cos(i * .5) * r, .1, '#ffc21f', { seg: 5 }); } for (const s of [-1, 1]) p.ball(s * .42, .62, .02, .3, '#5cb84a', { seg: 8, sy: 2.3, sz: .6, rz: -s * .3 }); }],
    pumpkin: ['a pumpkin', 'Quả bí đỏ', p => { for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * .48, .72, sin(i * PI / 4) * .48, .58, i % 2 ? '#ff9428' : '#ffa53f', { seg: 9, sy: 1.15 }); p.cyl(0, 1.25, 0, .15, .5, '#6b8a3a', { seg: 6, rz: .25 }); p.ball(.5, 1.45, .1, .3, '#5cb84a', { seg: 6, sy: .3 }); }],
    cucumber: ['a cucumber', 'Quả dưa chuột', p => { p.at(0, 0, 0, 0, q => { q.ball(0, .95, 0, .4, '#3f9e42', { seg: 12, sy: 2.4, rz: .5 }); for (const [x, y] of [[.2, .6], [-.1, 1], [-.38, 1.4], [.05, .75], [-.2, 1.2]]) q.ball(x + .05, y, .37, .06, '#a5e08a', { seg: 5 }); }); p.ball(-.62, 1.75, .05, .28, '#ffd93a', { seg: 7, sy: .5 }); p.ball(.55, .3, .1, .4, '#5cb84a', { seg: 7, sy: .4 }); }],
    cabbage: ['a cabbage', 'Bắp cải', p => { p.ball(0, .75, 0, .7, '#c5f09a', { seg: 12 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047 + .5) * .55, .55, sin(i * 1.047 + .5) * .55, .6, i % 2 ? '#8fd66a' : '#79c556', { seg: 9, sy: .95, sz: .35, ry: PI / 2 - i * 1.047 - .5, rx: 0 }); for (const s of [-1, 0, 1]) p.box(s * .22, .5, .68, .05, .7, .05, '#f3ffe4', { rz: -s * .3 }); }],
  };
  const the = k => EN(`Pick the ${k}!`), veg = k => EN(k === 'corn' ? 'Corn!' : `${V[k][0].replace('a', 'A')}!`), vegIs = k => [EN(`That's ${V[k][0]}.`), V[k][1] + '.'];

  // ---------- thời tiết và đồ mang theo
  const canopy = (p, y) => { p.cyl(0, y - 1.5, 0, .07, 2.1, '#6b4a35', { seg: 6 }); for (let i = 0; i < 8; i++) p.raw(new p.T.CylinderGeometry(0, 1, 1, 1, 1, true, 0, PI / 4).translate(0, .5, 0), 0, y, 0, 1.75, .95, 1.75, i % 2 ? '#ffd23f' : '#ff5a7a', { ry: i * PI / 4, flat: 1 }); p.ball(0, y + .98, 0, .12, '#ffd23f', { seg: 6 }); };
  const kite = p => { p.roof(0, 2.05, 0, 2.5, 1.05, .4, '#ff5a7a', { flat: 1 }); p.roof(0, 2.05, 0, 2.5, 1.5, .4, '#5bc8ff', { rz: PI, flat: 1 }); p.box(0, 1.98, 0, 2.5, .14, .5, WHITE); for (const s of [-1, 1]) p.ball(s * .3, 2.35, .3, .12, INK, { seg: 7 }); p.ball(0, 1.72, .3, .15, '#ffd23f', { seg: 7 }); for (const [x, y] of [[.12, .42], [-.12, .16], [.12, -.1]]) { p.ball(x - .2, y, .1, .17, '#ffd23f', { seg: 6 }); p.ball(x + .2, y, .1, .17, '#ff8fc0', { seg: 6 }); } };
  const I = {
    umbrella: ['an umbrella', p => canopy(p, 1.4)], hat: ['a sun hat', p => { p.cyl(0, .45, 0, 1.25, .1, '#ffe08a', { seg: 22 }); p.ball(0, .55, 0, .72, '#ffe08a', { seg: 14, sy: .95 }); p.cyl(0, .53, 0, .75, .24, '#ff7ab0', { seg: 18 }); for (let i = 0; i < 5; i++) p.ball(.45 + cos(i * 1.257) * .15, .7 + sin(i * 1.257) * .15, .62, .11, WHITE, { seg: 6 }); p.ball(.45, .7, .7, .1, '#ff9f2f', { seg: 6 }); }],
    coat: ['a coat', p => { const c = '#e0455a'; p.cyl(0, .15, 0, .8, 1.45, c, { seg: 14, r2: .5 }); for (const s of [-1, 1]) { p.cyl(s * .5, 1.4, 0, .24, 1.15, c, { seg: 9, rz: -s * 2.45 }); p.ball(s * 1.2, .55, 0, .26, WHITE, { seg: 8 }); } p.cyl(0, .1, 0, .84, .2, WHITE, { seg: 14 }); p.ring(0, 1.6, 0, .45, .18, WHITE, { rx: PI / 2, seg: 14 }); for (const y of [.5, .85, 1.2]) p.ball(0, y, .74 - y * .16, .09, '#ffd23f', { seg: 6 }); }],
    kite: ['a kite', kite], scarf: ['a scarf', p => { const c = '#4fc24a'; p.ring(0, 1.05, 0, .7, .25, c, { rx: PI / 2 - .2, seg: 18 }); for (const [x, r] of [[.15, .1], [.5, -.18]]) { p.box(x, -.02, .75, .38, 1.1, .12, c, { rz: r }); for (const y of [.2, .55]) p.box(x, y, .82, .4, .14, .06, WHITE, { rz: r }); } for (let i = 0; i < 7; i++) p.box(sin(i * .45 - 1.35) * .78, .95, cos(i * .45 - 1.35) * .78, .12, .36, .3, WHITE, { ry: i * .45 - 1.35 }); }],
  };
  const NEED = 'What does Teddy need?';
  const W = {
    rainy: { say: "It's rainy!", it: 'umbrella', ask: NEED, vi: 'Trời mưa, mình che dù.', alt: ['hat', 'kite', 'scarf'], fun: 'Splash, splash!' }, sunny: { say: "It's sunny!", it: 'hat', ask: NEED, vi: 'Trời nắng, mình đội mũ.', alt: ['coat', 'scarf'], fun: 'So warm!' },
    windy: { say: "It's windy!", it: 'kite', ask: 'What can Teddy fly?', vi: 'Trời có gió, mình thả diều.', alt: ['hat', 'coat'], fun: 'Fly, kite, fly!' }, snowy: { say: "It's snowy!", it: 'coat', ask: NEED, vi: 'Trời lạnh, mình mặc áo khoác.', alt: ['hat', 'kite'], fun: 'Hello, snowman!' },
  };
  const cloudB = c => p => { for (const [x, y, z, r] of [[0, 0, 0, 1.3], [-1.4, -.2, .1, 1], [1.4, -.15, 0, 1.05], [.6, .6, -.1, 1], [-.7, .55, 0, .9], [2.2, -.4, .1, .65], [-2.2, -.4, 0, .65]]) p.ball(x, y, z, r, c, { seg: 11 }); };
  const flakeB = (p, x, y, z) => { for (let i = 0; i < 3; i++) p.box(x, y - .22 * 1, z, .07, .44, .07, WHITE, { rz: 0, ry: 0 }); p.ball(x, y, z, .24, WHITE, { seg: 6, flat: 1 }); };

  // ---------- đồ cần điện (và không cần): E.fan.on = 1 thì quạt quay
  const E = {
    lamp: [p => { p.cyl(0, 0, 0, .75, .2, '#c98a4b', { seg: 16 }); p.cyl(0, .15, 0, .12, 1.3, '#c98a4b', { seg: 8 }); p.cyl(0, 1.3, 0, 1.05, 1.1, '#ff8f7a', { seg: 18, r2: .6 }); p.cyl(0, 1.35, 0, 1.06, .14, WHITE, { seg: 18 }); }, 'Đèn sáng nhờ có điện.', 'lamp', 2.4],
    tv: [p => { p.box(0, 0, 0, 1.3, .15, .8, '#5d6a8c'); p.box(0, .1, 0, .3, .4, .3, '#5d6a8c'); p.soft(0, .4, 0, 2.7, 1.8, .4, '#3b4260', { b: .12 }); p.box(0, .56, .19, 2.35, 1.48, .05, '#7584b0'); p.box(-.6, .95, .23, .12, .9, .02, '#a9b6de', { rz: -.6 }); }, 'Tivi chạy bằng điện.', 'TV', 2.2],
    fan: [p => { p.cyl(0, 0, 0, .75, .18, '#e8eef7', { seg: 16 }); p.cyl(0, .1, 0, .12, 1.1, '#c3cbdb', { seg: 8 }); p.ring(0, 1.75, .12, 1, .07, '#8d97a8', { seg: 24 }); p.ring(0, 1.75, .3, .55, .035, '#8d97a8', { seg: 18 }); p.ball(0, 1.75, -.2, .3, '#c3cbdb', { seg: 8 }); p.part(0, 1.75, .14, q => { for (let i = 0; i < 3; i++) q.ball(cos(i * 2.094) * .48, sin(i * 2.094) * .48, 0, .42, '#5bb8f5', { seg: 9, sy: .55, sz: .14, rz: i * 2.094 }); q.ball(0, 0, .08, .17, '#ff5a7a', { seg: 8 }); }, (g, t) => { g.rotation.z = E.fan.on ? -t * 16 : 0; }); }, 'Quạt quay nhờ có điện.', 'fan', 2.8],
    vacuum: [p => { p.ball(-.45, .65, -.1, .78, '#ff5a5a', { seg: 14, sy: .75, sz: 1.1 }); for (const s of [-1, 1]) p.cyl(-.45 + s * .55 - .1, .3, .35, .3, .2, '#3b4260', { rz: -PI / 2, seg: 12 }); p.ball(-.45, 1.05, .35, .16, '#7ddc8a', { seg: 7 }); for (let i = 0; i < 9; i++) { const u = i / 8; p.ball(-.3 + u * 1.35, 1.1 + sin(u * PI) * .95 + u * .5, 0, .15, '#9aa6bd', { seg: 7 }); } p.cyl(1.3, .25, .1, .1, 1.5, '#ffd23f', { seg: 8, rz: .12 }); p.box(1.35, 0, .25, 1, .28, .5, '#5d6a8c'); }, 'Máy hút bụi chạy bằng điện.', 'vacuum cleaner', 2.2],
    fridge: [p => { p.soft(0, .1, 0, 1.6, 2.5, 1.2, '#bfe6f5', { b: .12 }); for (const s of [-1, 1]) p.box(s * .55, 0, 0, .2, .14, .9, '#3b4260'); p.box(0, 1.72, .6, 1.5, .05, .03, '#5d7f96'); p.box(-.55, 1.95, .62, .1, .4, .1, '#5d7f96'); p.box(-.55, .95, .62, .1, .6, .1, '#5d7f96'); p.ball(.35, 2.15, .6, .13, '#ff5a7a', { seg: 7, sz: .4 }); }, 'Tủ lạnh chạy bằng điện.', 'fridge', 2.6],
    washer: [p => { p.soft(0, .1, 0, 1.9, 2.1, 1.4, '#f4f7fc', { b: .12 }); p.box(0, 1.72, .69, 1.75, .05, .04, '#a9b6cc'); p.ball(-.6, 1.95, .7, .13, '#ffd23f', { seg: 8, sz: .5 }); p.box(.4, 1.86, .69, .6, .18, .05, '#7ddc8a'); p.cyl(0, .95, .68, .68, .06, '#5d7f96', { rx: PI / 2, seg: 22 }); p.cyl(0, .95, .72, .56, .05, '#8fd6ff', { rx: PI / 2, seg: 22 }); p.part(0, .95, .8, q => { q.ball(.24, .12, 0, .22, '#ff5a7a', { seg: 8, sz: .4 }); q.ball(-.2, .18, 0, .2, '#ffd23f', { seg: 8, sz: .4 }); q.ball(-.02, -.24, 0, .23, '#8a7bd8', { seg: 8, sz: .4 }); }, (g, t) => { g.rotation.z = E.fan.on ? -t * 9 : 0; }); }, 'Máy giặt chạy bằng điện.', 'washing machine', 2.3],
  };
  const X = {
    book: ['a book', 'Sách', p => { for (const s of [-1, 1]) { p.box(s * .72, .25, 0, 1.45, 1.75, .14, '#ff7a5c', { ry: -s * .3 }); p.box(s * .68, .33, .1, 1.3, 1.55, .1, '#fffaf0', { ry: -s * .3 }); for (let i = 0; i < 4; i++) p.box(s * .68, .6 + i * .3, .17, .95, .07, .04, '#a79ab8', { ry: -s * .3 }); } }],
    ball: ['a ball', 'Quả bóng', p => D.ball[0](p)], spoon: ['a spoon', 'Cái thìa', p => D.spoon[0](p)], chair: ['a chair', 'Cái ghế', p => { for (const x of [-.55, .55]) for (const z of [-.45, .45]) p.box(x, 0, z, .16, .85, .16, '#b9783a'); p.box(0, .8, 0, 1.4, .18, 1.2, '#ffb84d'); for (const x of [-.55, .55]) p.box(x, .9, -.5, .16, 1.3, .16, '#b9783a'); for (const y of [1.3, 1.8]) p.box(0, y, -.5, 1.2, .28, .12, '#e3ab68'); }],
    sock: ['a sock', 'Chiếc tất', p => { p.cyl(-.2, .55, 0, .4, 1.4, '#7f9cff', { seg: 12 }); p.cyl(-.2, 1.7, 0, .46, .35, WHITE, { seg: 12 }); p.ball(-.1, .45, 0, .46, '#7f9cff', { seg: 10 }); p.ball(.35, .4, 0, .42, '#7f9cff', { seg: 10 }); p.ball(.75, .38, 0, .38, '#ff7a9a', { seg: 10 }); for (const y of [.95, 1.3]) p.cyl(-.2, y, 0, .42, .14, WHITE, { seg: 12 }); }],
    cup: ['a cup', 'Cái cốc', p => { p.cyl(0, 0, 0, .7, 1.4, '#ffb84d', { seg: 18, r2: .78 }); p.ring(.95, .75, 0, .38, .1, '#ffb84d', { seg: 14 }); p.disc(0, 0, .68, '#fff3df', 1.43); for (const s of [-1, 1]) p.ball(s * .16, .85, .7, .2, WHITE, { seg: 7, sz: .4 }); p.cone(0, .85, .74, .33, .45, WHITE, { seg: 8, rx: PI }); }],
    broom: ['a broom', 'Cái chổi', p => { p.cyl(0, .8, 0, .1, 1.7, '#c98a4b', { seg: 7 }); p.cyl(0, .8, 0, .4, .25, '#ff5a5a', { seg: 10, r2: .3 }); p.cyl(0, 0, 0, .75, .85, '#ffd76b', { seg: 12, r2: .38 }); for (const x of [-.35, 0, .35]) p.box(x, .05, .62 - Math.abs(x) * .3, .05, .7, .05, '#c9912a', { rx: -.4 }); }],
    bucket: ['a bucket', 'Cái xô', p => M.plastic[0](p)],
  };
  const NEAR = { vacuum: 'broom', fan: 'bucket', lamp: 'book', tv: 'chair', fridge: 'cup', washer: 'bucket' };

  // ---------- mặt trời, vườn, ổ điện, nút
  const sunB = p => { p.ball(0, 1.75, 0, 1.15, '#ffd23f', { seg: 18, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(sin(a) * 1.2, 1.75 + cos(a) * 1.2, 0, .3, .55, i % 2 ? '#ff9f2f' : '#ffb400', { seg: 5, rz: -a, flat: 1 }); } for (const s of [-1, 1]) { p.ball(s * .4, 2, 1.03, .15, INK, { seg: 8, sy: 1.2 }); p.ball(s * .4 + .05, 2.07, 1.15, .05, WHITE, { seg: 5 }); p.ball(s * .68, 1.68, .88, .17, '#ff9f5a', { seg: 7, sz: .5 }); } for (let i = 0; i < 7; i++) { const a = PI * (1.2 + i * .1); p.ball(cos(a) * .45, 1.8 + sin(a) * .4, 1.1, .075, '#c2452f', { seg: 5 }); } };
  const bedB = p => { p.soft(0, 0, 0, 19, .22, 6.6, '#a8713f', { b: .1 }); for (let i = 0; i < 3; i++) p.soft(0, .1, -2.2 + i * 2.2, 18.2, .22, 1, '#8a5a30', { b: .1 }); for (const s of [-1, 1]) for (const z of [-3, 0, 3]) p.ball(s * 9.5, .2, z, .35, '#d9d2c4', { seg: 7 }); };
  const socket = p => { p.box(0, 0, 0, .35, 1.4, .35, '#8a5a34'); p.soft(0, 1.1, .1, 1.3, 1.3, .3, WHITE, { b: .1 }); for (const s of [-1, 1]) p.ball(s * .22, 1.8, .27, .1, INK, { seg: 7, sz: .4 }); p.ball(0, 1.45, .27, .09, INK, { seg: 7, sz: .4 }); };
  const button = p => { p.cyl(0, 0, 0, 1.6, .3, INK, { seg: 24 }); p.cyl(0, .15, 0, 1.4, .3, WHITE, { seg: 24 }); p.part(0, .3, 0, q => { q.cyl(0, 0, 0, 1.15, .5, '#46c95a', { seg: 24, top: '#7df08e' }); }, () => {}); };
  const lab = p => { for (const s of [-1, 1]) { p.ring(s * .24, .92, .55, .2, .06, '#4b5d78', { seg: 12 }); p.cyl(s * .24, .92, .52, .17, .04, '#a6ecff', { seg: 12, rx: PI / 2 }); } };

  const SND = { wood: i => [[i % 2 ? 330 : 390, .1, 'triangle', .26, 190]], paper: () => [[0, .3, 4200, .24]], metal: () => [[1320, .9, 'sine', .15], [2230, .7, 'sine', .08]], glass: i => [[i % 2 ? 2350 : 2093, .7, 'sine', .2]], wool: () => [[0, .22, 320, .28]], plastic: i => [[i % 2 ? 210 : 240, .14, 'square', .07, 130]] };

  const T = {
    float: EN('Which one floats?'), yes: EN('It floats!'), no: EN('It sinks!'), bed: 'Mình tìm giường cho bạn nhỏ nhé.', drive: 'Con lên xe, đưa bạn nhỏ tới nhà Teddy nhé.',
    grow: EN('What will it grow into?'), sun: 'Con chạm ông mặt trời, một ngày nữa trôi qua.', big: 'Ôi, bạn ấy lớn quá tay rồi!',
    pow: EN('Which one needs electricity?'), ask: EN('Ask a grown-up!'), ask2: 'Cần cắm điện thì con gọi ba mẹ.', safe: 'Ổ điện không phải đồ chơi. Con không chạm vào nhé.', plug: EN('Mummy plugs it in.'), on: EN('Turn it on!'), bow: EN("It's a rainbow!"), end1: 'Con cũng đang lớn lên từng ngày đấy.',
  };
  const made = k => EN(`What is made of ${k}?`), isOf = k => EN(`It's made of ${k}!`), wasOf = k => EN(`It's made of ${k}.`), pw = k => EN(`The ${E[k][2]} needs electricity!`);
  const LV = {
    1: { baby: ['puppy', 'kitten', 'chick'], up: ['duck', 'ball', 'leaf'], down: ['stone', 'key', 'spoon'], n: 2, veg: ['carrot', 'tomato', 'corn'], w: ['rainy', 'sunny', 'windy'] },
    2: { baby: ['calf', 'duckling', 'chick'], up: ['boat', 'apple'], down: ['coin', 'key', 'stone'], n: 2, made: ['wood', 'paper', 'metal', 'glass'], veg: ['pumpkin', 'cucumber', 'cabbage'], p: ['lamp', 'tv', 'fridge'] },
    3: { up: ['wood', 'orange'], down: ['marble', 'coin', 'stone'], n: 3, made: ['wool', 'plastic'], w: ['snowy', 'snowy', 'rainy'], p: ['fan', 'vacuum', 'washer'] },
  };

  C.mission({ id: 'g_bkh', kid: 'bean', area: 'kh', skill: 'kh.be_lonlen', title: 'Bạn nhỏ lớn quá tay', icon: '🔬', giver: 'npark', levels: 3, total: [4, 5, 5], thay: ['be_float', 'be_grow', 'be_made', 'be_weather', 'be_garden', 'be_power'],
    story: h => `${h} ơi, nhà khoa học nhí ơi! Cứu bạn nhỏ trên bể nước với!`, end: 'Con là nhà khoa học nhí rồi!',
    steps: async (m, lv) => {
      const L = LV[lv] || LV[1], P = C.player, K = C.blocks.park, H = C.blocks.home, at = (x, z, b = H) => ({ x: b.x + x, z: b.z + z }), bot = () => C.auto && C.auto !== 'walk';
      const put = (f, x, z, o = {}, b) => { const q = at(x, z, b); return m.prop(f, q.x, o.y || 0, q.z, o); }, go = (r, x, y, z, ms, arc, b) => { const q = at(x, z, b); return r.move(q.x, y, q.z, ms, arc); };
      const stand = async (x, z, b, yaw = PI) => { const q = at(x, z, b); if (bot()) C.tp(q.x, q.z); else await m.walk(q.x, q.z); P.yaw = yaw; };
      const lock = () => { if (!P.frozen) C.freeze(true); }, open = () => { while (P.frozen) C.freeze(false); }, free = () => { m.shot(null); C.pal.spot = null; open(); }, cam = (x, z, dist, pitch = .42, y = 2, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch }), pal = (x, z, b) => { C.pal.spot = at(x, z, b); };
      const tick = f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; }, note = (...a) => { if (G.BK && G.BK.note && !G.MUTE) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise && !G.MUTE) G.BK.noise(...a); }, knock = (k, i) => SND[k](i).forEach(a => (a[0] ? note(...a) : hiss(...a.slice(1))));
      const h0 = C.time ? C.time() : null, hour = h => { if (C.setTime) C.setTime(h); }; hour(10); m.clean(() => { if (h0 != null) hour(h0); });
      const giver = C.who('npark'); m.clean(() => { if (giver && giver.home) { giver.x = giver.home.x; giver.z = giver.home.z; giver.yaw = giver.home.yaw; } });
      let blk = K; tick(() => { if (!C.san) C.san = { x: blk.x, z: blk.z + 7 }; });                       // người đi dạo tránh khỏi sân
      const hideOpt = o => { const s = C.W.pads.find(x => x.o === o); if (s) s.pad.g.visible = false; };      // món trên bệ bay đi thì bệ trống
      const spray = (x, y, z, c, b, n = 8) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, d = put(p => p.ball(0, 0, 0, .2, c, { seg: 6, flat: 1 }), x, z, { y, shadow: false }, b); go(d, x + cos(a) * 2, y - 1, z + sin(a) * 1.2 + .3, 650, 2.4, b).then(() => d.remove()).catch(() => {}); } };

      // ---- bạn nhỏ: một con vật đổi hình, đổi cỡ
      const mk = lv === 3 ? pick(L.made) : L.made ? pick(L.made) : null, baby = lv === 3 ? (mk === 'plastic' ? 'tadpole' : 'cater') : pick(L.baby), STEP = Q[baby][3], adult = Q[baby][1];
      const A = { r: null, hop: 0, s: 1 }; const be = (k, s, x, z, y = 0, b, ry = 0) => { if (A.r) A.r.remove(); A.k = k; A.s = s; A.r = put(BEAST[k], x, z, { y, ry, s, sr: s * 1.1 }, b); return A.r; };
      tick(t => { if (A.r) { A.r.g.rotation.z = sin(t * 3) * .05; if (A.hop) A.r.g.position.y = A.r.y0 + Math.abs(sin(t * A.hop)) * .45; } });
      const pop = async s => { const r = A.r; await m.tween(420, u => r.g.scale.setScalar(s * (.6 + .4 * u + sin(u * PI) * .22))); };

      // ================= 1. bể nước ở công viên: món nào nổi thì làm phao
      const TX = 0, TZ = 1.8, TW = 10.6, TD = 3.2, TH = 3.4, WY = 2.9;
      put(p => { p.box(0, 0, 0, TW + .5, .3, TD + .5, '#4b5d78'); p.box(0, .3, 0, TW - .1, .16, TD - .1, '#f2d98f'); for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(a * TW / 2, .2, b * TD / 2, .22, TH, .22, '#4b5d78'); for (const s of [-1, 1]) { p.box(0, TH + .1, s * TD / 2, TW + .2, .16, .22, '#4b5d78'); p.box(s * TW / 2, TH + .1, 0, .22, .16, TD, '#4b5d78'); } p.box(0, .3, -TD / 2, TW, TH, .08, '#9fdcf7', { flat: 1 }); p.cyl(-1.2, .3, -.3, 1, WY - .1, '#9c93a8', { seg: 10, r2: .75 }); p.ball(-1.2, WY + .05, -.3, .85, '#b9b0c4', { seg: 10, sy: .3 }); for (const [x, h] of [[-4.4, 1.4], [-3.9, 1], [4.5, 1.2]]) p.ball(x, .4 + h / 2, -.7, .16, '#4fb86a', { seg: 6, sy: h * 3 }); }, TX, TZ, { shadow: false }, K);
      const water = put(p => p.box(0, .3, 0, TW - .2, WY - .3, TD - .15, '#3fa9f0', { flat: 1 }), TX, TZ, { shadow: false }, K); clear(water.g, .33);
      be(baby, STEP[0][1], TX - 1.2, TZ - .3, WY + .15, K); A.hop = 7; pal(8, 11, K);
      const dropIn = async (k, x, from) => {                                                                // thả từ bệ vào bể, bắn nước, rồi nổi hoặc chìm thật
        const [b, , up, dr] = D[k], r = m.prop(b, from.x, .3, from.z, { shadow: false, ry: k === 'duck' ? .5 : 0 }); await go(r, x, WY - .3, TZ + .55, 750, 3.2, K); G.sfx('pop'); hiss(.45, 900, .35); spray(x, WY, TZ + .6, '#8fd8ff', K);
        if (up) { await go(r, x, WY - 1.3, TZ + .55, 250, 0, K); await go(r, x, WY - dr, TZ + .55, 350, 0, K); const y = r.y0; r.bob = tick(t => { if (!r.off) { r.g.position.y = y + sin(t * 2.6) * .09; r.g.rotation.z = sin(t * 2) * .06; } }); }
        else { const bub = [0, 1, 2, 3].map(i => put(p => p.ball(0, 0, 0, .13 + i * .03, '#eafaff', { seg: 6, flat: 1 }), x - .5 + i * .33, TZ + .9, { y: .6, shadow: false }, K)); bub.forEach((q, i) => m.nap(500 + i * 250).then(() => go(q, x - .5 + i * .33, WY, TZ + .9, 900, 0, K)).then(() => q.remove()).catch(() => {})); await m.tween(1300, u => { r.g.position.y = WY - .3 + (.5 - WY + .3) * u; r.g.rotation.z = sin(u * 9) * .25; }); note(110, .15, 'sine', .35, 70); }
        return r;
      };
      const fu = pick(L.up), bad = G.shuffle(L.down).slice(0, L.n - 1), sunk = {}; let raft = null, slot = 3.9;
      await m.choose({ key: 'float-' + fu, skill: 'kh.be_noichim', label: `Which one floats? (${D[fu][1]})`, at: at(0, 11.3, K), gap: L.n > 2 ? 6 : 6.6, options: [fu, ...bad].map(k => ({ ok: k === fu, k, build: p => D[k][0](p) })), shot: { ...at(0, 4.6, K), y: 1.9, dist: 19.5, pitch: .38 }, ask: T.float,
        explain: async o => { const s = C.W.pads.find(x => x.o === o); hideOpt(o); sunk[o.k] = 1; const x = slot; slot = -3.6; await dropIn(o.k, x, s); await m.say([T.no, `${D[o.k][1]} chìm.`]); },
        after: async o => { const s = C.W.pads.find(x => x.o === o); hideOpt(o); raft = await dropIn(fu, .9, s); await m.say(lv < 2 ? [T.yes, `${D[fu][1]} nổi.`] : T.yes);
          for (const k of bad.filter(j => !sunk[j])) { const b = C.W.pads.find(x => x.o.k === k); hideOpt(b.o); const x = slot; slot = -3.6; await dropIn(k, x, b); if (lv < 2) await m.say([T.no, `${D[k][1]} chìm.`]); } } });
      // bạn nhỏ nhảy lên phao, trôi vào bờ, nhảy xuống cỏ
      lock(); pal(6.5, 9.5, K); cam(1, 4, 15.5, .36, 2.2, K); const seat = WY - D[fu][3] + D[fu][4]; const walkIn = stand(-3.6, 8.2, K, PI - .5); A.hop = 0; await go(A.r, .9, seat, TZ + .55, 650, 1.6, K); G.sfx('pop'); raft.off = 1;
      await Promise.all([walkIn, go(raft, 3.6, WY - D[fu][3], TZ + .55, 1100, 0, K), go(A.r, 3.6, seat, TZ + .55, 1100, 0, K)]); await go(A.r, 1.2, 0, 6.6, 750, 2, K); G.sfx('star'); A.hop = 7;

      // ================= 2. cái giường làm bằng gì?
      let hold;
      if (mk) {
        const no = G.shuffle(Object.keys(M).filter(k => k !== mk && !(mk === 'plastic' && k === 'glass') && !(mk === 'glass' && k === 'plastic') && (lv > 2 || (k !== 'wool' && k !== 'plastic')))).slice(0, L.n - 1);
        await go(A.r, 0, 0, 5.2, 400, .8, K);
        await m.choose({ key: 'made-' + mk, skill: 'kh.be_vatlieu', label: `made of ${mk}`, at: at(0, 12.2, K), gap: L.n > 2 ? 6 : 6.6, options: [mk, ...no].map(k => ({ ok: k === mk, k, build: p => M[k][0](p) })), shot: { ...at(0, 6.6, K), y: 1.6, dist: 19, pitch: .42 }, ask: again => m.say(again ? made(mk) : [T.bed, made(mk)]), explain: async o => { knock(o.k, 0); await m.say(wasOf(o.k)); },
          after: async o => { const s = C.W.pads.find(x => x.o === o), g = s.pad.g; for (let i = 0; i < 3; i++) { knock(mk, i); await m.tween(260, u => { g.rotation.z = sin(u * PI * 2) * .14; g.position.y = .14 + sin(u * PI) * .3; }); } g.rotation.z = 0; await m.say(lv < 3 ? [isOf(mk), M[mk][1]] : M[mk][1]); } });
        hold = p => { M[mk][0](p); p.at(0, M[mk][2], 0, 0, BEAST[baby], STEP[0][1] * .95); };
      } else hold = p => { D[fu][0](p); p.at(0, D[fu][4], 0, 0, BEAST[baby], STEP[0][1] * .95); };
      // nhảy vào giường, giường nhảy lên đầu Bean
      lock(); pal(5, 10, K); cam(0, 7, 13, .36, 2, K); await stand(-2.6, 8.4, K, .3); let nest = put(mk ? M[mk][0] : D[fu][0], 1.8, 8, { y: 0 }, K); A.hop = 0; G.sfx('pop'); const q0 = at(1.8, 8, K);
      await go(A.r, 1.8, mk ? M[mk][2] : D[fu][4], 8, 650, 1.8, K); G.sfx('star'); A.r.remove(); A.r = null; nest.remove(); nest = m.prop(hold, q0.x, 0, q0.z); await nest.move(P.x, 2.4, P.z, 650, 1.6); nest.remove();
      const held = () => { const p = new C.Paint(); p.at(0, 0, 0, 0, hold, .85); const g = p.mesh(); p.parts.forEach(a => a.tick && a.tick(a.g, 0)); C.hold(g); }; held();

      // ================= 3. lái xe tới nhà Teddy
      free(); await m.ride('buggy', { say: T.drive }); const van = P.car; blk = H; C.san = null;
      const teddy = put(() => {}, -8.6, 4.4), mum = put(() => {}, 9.4, 4.2), folk = (r, look) => { r.v && r.g.remove(r.v.g); r.v = C.villager(look); r.g.add(r.v.g); }; const LOOK = { kind: 'bear', color: '#c98a52', top: WHITE, bottom: '#5b78c9', s: 1.2, extraHead: lab }; folk(teddy, LOOK); folk(mum, { kind: 'bear', color: '#d99a5c', top: '#9a68dc', bottom: '#9a68dc', apron: '#ffd6f2', hat: 'bow', hatColor: '#ff5a7a', s: 1.35 });
      teddy.anim = 'wave'; mum.anim = 'idle'; tick(t => { teddy.v.pose(teddy.anim, t); mum.v.pose(mum.anim, t + 1); }); teddy.g.rotation.y = .4; mum.g.rotation.y = -.4;
      await m.go(at(0, 13), { icon: '🏡' }); lock(); m.unride(); if (van) { const a = van.x, b = van.z, q = at(14, 20.5); m.tween(700, u => { van.x = a + (q.x - a) * u; van.z = b + (q.z - b) * u; van.g.position.set(van.x, .14 + sin(u * PI) * 1.2, van.z); van.g.rotation.y = van.yaw = PI / 2; }).catch(() => {}); }
      if (giver) { const q = at(13.4, 7.5); giver.x = q.x; giver.z = q.z; giver.yaw = -.6; }

      // ================= 4. vườn rau: hái đúng món cho bạn nhỏ ăn
      const BX = 0, BZ = 2.8;
      if (L.veg) {
        const vk = pick(L.veg), other = G.shuffle(L.veg.filter(k => k !== vk)), soil = put(bedB, 0, 7.6, { shadow: false }), items = [vk, vk, ...(lv > 1 ? other : [other[0]])];
        pal(9, 12.5); cam(0, 5, 19); await stand(0, 12.6); C.hold(null); nest = m.prop(hold, P.x, 2.4, P.z); await go(nest, BX, 0, BZ - .6, 800, 2); G.sfx('pop'); let n = 0;
        const XS = items.length > 3 ? [-7.2, -2.5, 2.5, 7.2] : [-6, 0, 6];
        await m.collect({ key: 'pick-' + vk, skill: 'en.be_rau', label: `Pick the ${vk}`, at: at(0, 8), items: items.map(k => ({ ok: k === vk, k, y: 2.2, build: p => p.at(0, .25, 0, 0, V[k][2], 1.12) })), spots: XS.map((x, i) => at(x, 6.6 + (i % 2) * 1.6)), shot: { ...at(0, 6.4), y: 1.4, yaw: 0, dist: 20, pitch: .5 }, ask: the(vk), explain: o => m.say(vegIs(o.k)),
          found: async o => { const f = m.prop(V[vk][2], P.x, 2, P.z, { shadow: false }); G.sfx('star'); const t = m.say(n++ ? V[vk][1] + '!' : veg(vk)); t.catch(() => {}); await go(f, BX, 1.7, BZ + .3, 700, 2.4); for (let i = 3; i > 0; i--) { f.g.scale.setScalar(i * .28); hiss(.08, 1500, .15); await m.nap(170); } f.remove(); const s = 1 + n * .09; await m.tween(260, u => nest.g.scale.setScalar(s - .09 + .09 * u + sin(u * PI) * .12)); await t; } });
        lock(); go(soil, 0, -1, 7.6, 500).then(() => soil.remove()).catch(() => {});
      } else { pal(9, 12.5); cam(0, 5, 19); await stand(0, 12.6); C.hold(null); nest = m.prop(hold, P.x, 2.4, P.z); await go(nest, BX, 0, BZ, 800, 2); G.sfx('pop'); }

      // ================= 5. lớn lên thành con gì?
      lock(); const nb = nest.g.position.y; nest.y0 = nb; be(baby, STEP[0][1], BX, BZ, mk ? M[mk][2] : D[fu][4]); nest.remove(); nest = put(mk ? M[mk][0] : D[fu][0], BX, BZ); G.sfx('pop'); await go(A.r, lv > 1 ? 3.2 : BX, 0, BZ + 1.2, 500, 1.4); go(nest, -11.8, 0, .4, 900, 2.5).catch(() => {}); A.hop = 6; await m.say(its(baby));
      const pool = ['dog', 'cat', 'hen', 'cow'].filter(k => k !== adult && k !== Q[baby][4]), wrong = [...(lv > 1 && Q[baby][4] ? [Q[baby][4]] : []), ...G.shuffle(pool)].slice(0, lv > 1 ? 2 : 1);
      await m.choose({ key: 'grow-' + baby, skill: 'kh.be_lonlen', label: `${Q[baby][0]} grows into a ${adult}`, at: at(0, 12.4), gap: lv > 1 ? 6.4 : 7.4, options: [adult, ...wrong].map(k => ({ ok: k === adult, k, y: 3.6, build: p => p.at(0, .1, 0, 0, BEAST[k], .9) })), shot: { ...at(0, 6.6), y: 2.1, dist: 19.5, pitch: .4 }, ask: T.grow, explain: o => thats(o.k), after: lv < 2 ? [grows(baby), Q[baby][2]] : grows(baby) });

      // đuổi theo ông mặt trời: mỗi lần chạm, mặt trời vọt qua đầu bạn nhỏ, hết một ngày, bạn nhỏ lớn một nấc
      lock(); pal(3.5, 13.8); cam(0, 6, 22, .42, 2.8); const SX = [7.6, -7.6], SZ = 8.6; const sun = put(sunB, 14, SZ, { y: 9, shadow: false }); if (lv > 1) go(A.r, BX, 0, BZ + 1.2, 500, 1.2).catch(() => {}); let spin = 0; tick(t => { sun.g.rotation.y = spin ? t * 14 : sin(t * 2) * .25; }); await go(sun, SX[0], 0, SZ, 800, 1); G.sfx('star'); open();
      const day = async (to, ms) => { note(660, .5, 'sine', .18, 1320); hiss(.4, 1800, .12); const t0 = 10; await Promise.all([m.tween(ms, u => hour(t0 + 24 * u)), go(sun, to, 0, SZ, ms, 9)]); };
      const grown = async i => { const [k, s] = STEP[i]; A.hop = 0; be(k, s, BX, BZ + 1.2, 0, H, k === 'cocoon' ? 0 : .25); G.sfx('star'); spray(BX, 1.8, BZ + 1.4, '#ffe27a'); await pop(s); if (k !== 'cocoon') A.hop = 5; };
      for (let i = 1; i <= 3; i++) { const s = SX[(i - 1) % 2]; await m.go(at(s, SZ), { r: 2.7, icon: '☀️', say: i === 1 ? T.sun : undefined }); lock(); await day(SX[i % 2], 1250); await grown(i); if (i < 3) open(); }

      // ông mặt trời hăng quá, tự nhảy thêm: bạn ấy to bằng ngôi nhà!
      lock(); const GX = 2.2, GZ = 1.6, BIG = 2.45; A.hop = 0; spin = 1; cam(0, 5, 27, .33, 4); stand(-2.5, 12.6).catch(() => {}); for (let i = 0; i < 2; i++) { await day(i % 2 ? SX[1] : SX[0], 620); G.sfx('pop'); note(200 + i * 60, .4, 'sawtooth', .1, 420); const a = A.s, b = STEP[3][1] + (BIG - STEP[3][1]) * (i + 1) / 2; A.s = b; await Promise.all([go(A.r, GX * (i + 1) / 2, 0, BZ + 1.2 + (GZ - BZ - 1.2) * (i + 1) / 2, 420, .6), m.tween(420, u => A.r.g.scale.setScalar(a + (b - a) * u + sin(u * PI) * .5))]); }
      spin = 0; A.hop = 3.2; teddy.anim = 'cheer'; note(120, .8, 'sawtooth', .14, 70); await m.say(T.big); teddy.anim = 'idle'; const topY = TOP[adult] * BIG;

      // ================= 6. thời tiết đổi trên đầu Teddy
      let cloud = null, offFall = null; const wk = L.w ? pick(L.w) : null, X0 = -7.4, Z0 = 4.2;
      if (wk) {
        const z = W[wk], cx = X0 + (wk === 'windy' ? 9 : 0); teddy.g.rotation.y = .35; go(teddy, X0, 0, Z0, 600).catch(() => {});
        if (wk === 'sunny') { await go(sun, X0 + 3.4, 5.2, Z0 - 2.2, 900, 3); hour(12); } else go(sun, -20, 13, -8, 1000).then(() => { sun.g.visible = false; }).catch(() => {});
        if (wk === 'rainy' || wk === 'snowy') { hour(8); cloud = put(cloudB(wk === 'rainy' ? '#8396b0' : '#dbe7f4'), -20, Z0, { y: 7.2, shadow: false }); await go(cloud, X0, 7.2, Z0, 1100, 0); hiss(1.3, wk === 'rainy' ? 4800 : 900, .1); }
        const bits = Array.from({ length: wk === 'sunny' ? 0 : 4 }, (_, j) => { const r = put(p => { for (let i = 0; i < 6; i++) { const x = ((i * 37 + j * 23) % 10) / 10 * 4.2 - 2.1, y = i * .95, d = ((i * 53 + j * 31) % 10) / 10 * 2.4 - 1.2; if (wk === 'rainy') { p.ball(x, y, d, .2, '#2f86e0', { seg: 6, sy: 1.4, flat: 1 }); p.cone(x, y + .12, d, .16, .5, '#2f86e0', { seg: 6, flat: 1 }); } else if (wk === 'snowy') flakeB(p, x, y, d); else { p.soft(x * 4, y * .9, d * 2, 1.9, .1, .1, WHITE, { b: .04 }); p.ball(x * 4 + 2, y * .9 + .5, d * 2, .26, ['#ff9a2f', '#ffd23f', '#6cc94f'][i % 3], { seg: 6, sy: .4 }); } } }, cx, Z0, { shadow: false }); return r; });
        offFall = tick(t => bits.forEach((r, j) => { const u = (t * (wk === 'rainy' ? 1.5 : wk === 'windy' ? .5 : .35) + j / 4) % 1; if (wk === 'windy') { r.g.position.x = H.x - 14 + u * 28; r.g.position.y = 1.4 + sin(t + j) * .6; } else r.g.position.y = 1.4 - u * 1.9 + (j - 1) * .3; }));
        const fallOff = () => { bits.forEach(r => r.remove()); offFall(); }; if (cloud) cloud.stop = fallOff;
        const alts = G.shuffle(z.alt).slice(0, 1 + (lv > 2 ? 1 : 0)); teddy.anim = wk === 'windy' ? 'wave' : 'idle'; const shiver = tick(t => { teddy.g.rotation.z = wk === 'windy' ? .12 + sin(t * 9) * .05 : sin(t * 30) * .03; }); const say0 = m.say(EN(z.say));
        await say0; await m.choose({ key: 'need-' + wk, skill: 'kh.be_thoitiet', label: `${z.say} (${I[z.it][0]})`, at: at(0, 13), gap: 5.8, options: [z.it, ...alts].map(k => ({ ok: k === z.it, k, build: p => p.at(0, .1, 0, 0, I[k][1], .95) })), shot: { ...at(-1.6, 6), y: 2.7, dist: 22, pitch: .37 }, ask: EN(z.ask), explain: o => EN(`That's ${I[o.k][0]}.`),
          after: async o => {                                                                              // món bay tới Teddy, Teddy dùng luôn
            const s = C.W.pads.find(x => x.o === o), g = m.prop(I[z.it][1], s.x, .2, s.z, { shadow: false }); hideOpt(o); m.shot(z.it === 'kite' ? { ...at(-3, 5), y: 4.4, yaw: 0, dist: 20, pitch: .24 } : { ...at(-3.4, 5), y: 3, yaw: 0, dist: 16, pitch: .3 }); const hy = z.it === 'umbrella' ? 2.5 : z.it === 'hat' ? 2.35 : z.it === 'kite' ? 5 : .5; await go(g, X0 + (z.it === 'kite' ? 2 : z.it === 'umbrella' ? .1 : 0), hy, Z0 + .1, 900, 2); shiver(); teddy.g.rotation.z = 0; G.sfx('star'); teddy.anim = 'cheer';
            if (z.it === 'coat') { g.remove(); folk(teddy, { ...LOOK, top: '#e0455a', bottom: '#e0455a', extraBody: p => { p.ring(0, 1.38, 0, .42, .15, WHITE, { rx: PI / 2, seg: 14 }); p.cyl(0, .42, 0, .6, .16, WHITE, { seg: 14 }); } }); spray(X0, 1.5, Z0, WHITE); }
            const say = m.say([EN(`It's ${I[z.it][0]}!`), z.vi]); say.catch(() => {});
            if (z.it === 'umbrella' || z.it === 'hat') tick(() => { g.g.position.y = g.y0 + teddy.v.g.position.y; });
            if (z.it === 'kite') { const line = put(p => p.cyl(0, 0, 0, .05, 1, INK, { seg: 5 }), X0, Z0, { shadow: false }); tick(t => { const a = teddy.g.position, k = g.g.position; k.x = a.x + 1.6 + sin(t * 2) * .7; k.y = a.y + 4.6 + sin(t * 3) * .4; k.z = a.z; line.g.position.set(a.x + .55, a.y + 1.8, a.z); const dx = k.x - a.x - .55, dy = k.y - a.y - 1.8; line.g.scale.y = hyp(dx, dy); line.g.rotation.z = -Math.atan2(dx, dy); g.g.rotation.z = sin(t * 2) * .2 - .25; }); await m.nap(500); note(300, 1.2, 'triangle', .15, 900); await go(teddy, X0, 1.8, Z0, 900, 0); await go(teddy, X0 + 3, 2, Z0 + 1, 700, .4); await go(teddy, X0, 0, Z0, 900, 0); }
            await say; if (lv < 3) await m.say(EN(z.fun));
          } });
        lock(); teddy.anim = 'idle'; if (lv < 3) { if (wk === 'windy') fallOff(); if (cloud) { cloud.stop(); go(cloud, -22, 9, -4, 1100).then(() => cloud.remove()).catch(() => {}); } }
      }

      // ================= 7. đồ nào cần điện? mẹ cắm, con bật
      if (L.p) {
        const ek = pick(L.p), xs = [NEAR[ek], ...G.shuffle(Object.keys(X).filter(k => k !== NEAR[ek] && !(lv < 3 && (k === 'broom' || k === 'bucket'))))].slice(0, L.n - 1), PX = 5.4, PZ = 7.6; E.fan.on = 0; m.clean(() => { E.fan.on = 0; });
        if (!wk) { go(sun, 22, 2, -10, 900).then(() => { sun.g.visible = false; }).catch(() => {}); await m.tween(900, u => hour(10 + 9.4 * u)); }
        await m.choose({ key: 'power-' + ek, skill: 'kh.be_dien', label: `The ${E[ek][2]} needs electricity`, at: at(0, 13), gap: L.n > 2 ? 6 : 6.6, options: [ek, ...xs].map(k => ({ ok: k === ek, k, build: p => (E[k] ? E[k][0](p) : X[k][2](p)) })), shot: { ...at(0, 6), y: 2.8, dist: 22, pitch: .38 }, ask: T.pow, explain: o => m.say([EN(`That's ${X[o.k][0]}.`), `${X[o.k][1]} không cần điện.`]), after: pw(ek) });
        lock(); pal(-11, 11.5); cam(1, 7, 21, .4, 2.6); const big = put(p => E[ek][0](p), PX, PZ, { s: 1.5 }), post = put(socket, 9.6, 5.6); G.sfx('pop'); await m.tween(300, u => big.g.scale.setScalar(1.5 * u + .01));
        // mẹ gấu đứng bên trái: chạy tới nhờ mẹ
        mum.anim = 'walk'; await go(mum, -6.4, 0, 9.6, 900); mum.anim = 'wave'; mum.g.rotation.y = .3; open(); await stand(0, 12.8); await m.go(at(-6.4, 9.6), { say: lv > 2 ? [T.safe, T.ask2] : [T.ask, T.ask2], r: 3, icon: '🐻' });
        lock(); mum.anim = 'walk'; mum.g.rotation.y = PI / 2; await go(mum, 8.1, 0, 6.4, 1500); mum.anim = 'wave'; mum.g.rotation.y = -.2; const cord = put(p => { const n = 14; for (let i = 0; i <= n; i++) { const u = i / n; p.ball(PX + .5 + (9.6 - PX - .5) * u, .25 + (u > .8 ? (u - .8) * 6.5 : 0) + sin(u * 6) * .08, PZ - .6 + (5.95 - PZ + .6) * u, .12, INK, { seg: 6 }); } p.soft(9.6, 1.35, 5.98, .55, .5, .4, '#5d6a8c', { b: .08 }); }, 0, 0, { shadow: false }); G.sfx('correct'); void cord; void post; await m.say(T.plug);
        const bt = put(button, 0, 9.4, { shadow: false }), cap = bt.g.children[bt.g.children.length - 1]; let push = 0; tick(t => { cap.position.y = push ? .05 : .3 + Math.abs(sin(t * 4)) * .14; }); open(); await stand(-4.5, 11.5); await m.go(at(0, 9.4), { say: T.on, r: 1.7, icon: '🟢' }); lock(); push = 1; G.sfx('correct'); E.fan.on = 1; mum.anim = 'cheer'; teddy.anim = 'cheer';
        const buzz = tick(t => { big.g.position.x = big.x + sin(t * 45) * .03; });
        if (ek === 'lamp') { const glow = put(p => { p.cyl(0, 1.32, 0, 1.08, 1.12, '#fff08a', { seg: 18, r2: .63, flat: 1 }); for (let i = 0; i < 8; i++) p.cone(sin(i * PI / 4) * 1.6, 1.9 + cos(i * PI / 4) * 1.35, 0, .14, .5, '#ffd23f', { seg: 5, rz: -i * PI / 4, flat: 1 }); }, PX, PZ, { s: 1.5, shadow: false }); void glow; note(880, .3, 'triangle', .2); await m.tween(1200, u => hour(19.4 - 9.4 * u)); }
        if (ek === 'tv') { put(p => { p.box(0, .56, .23, 2.35, 1.48, .05, '#a9e6ff', { flat: 1 }); p.box(0, .56, .26, 2.35, .4, .05, '#8bdc6a', { flat: 1 }); p.ball(.8, 1.7, .3, .18, '#ffd23f', { seg: 8, sz: .3, flat: 1 }); p.part(-.25, .72, .34, q => D.duck[0](q), (g, t) => { g.scale.set(.5, .5, .12); g.position.x = -.25 + sin(t * 2) * .4; g.position.y = .72 + Math.abs(sin(t * 6)) * .16; }); }, PX, PZ, { s: 1.5, shadow: false }); [523, 659, 784, 659, 784].forEach((f, i) => setTimeout(() => note(f, .18, 'triangle', .2), i * 170)); A.hop = 6; await m.tween(1200, u => hour(19.4 - 9.4 * u)); }
        if (ek === 'fridge') { const lit = put(p => { p.box(0, .2, .6, 1.42, 1.5, .05, '#fff7c2', { flat: 1 }); p.box(0, .95, .63, 1.42, .06, .06, '#9cc7d8'); p.at(-.3, 1, .72, 0, D.apple[0], .3); p.at(.35, 1, .72, 0, D.orange[0], .3); p.at(-.28, .24, .72, 0, V.carrot[2], .3); p.box(.35, .24, .7, .32, .5, .16, WHITE); p.box(.35, .4, .79, .33, .16, .02, '#3f9cff'); p.box(-1.4, .18, .85, 1.35, 1.52, .12, '#bfe6f5', { ry: .5 }); }, PX, PZ, { s: 1.5, shadow: false }); void lit; note(660, .4, 'triangle', .2, 880); await m.tween(1200, u => hour(19.4 - 9.4 * u)); }
        if (ek === 'washer') {                                                                               // giặt đám mây xám thành mây trắng
          hiss(1.6, 500, .2); if (cloud) { cloud.stop(); const c = cloud; cloud = null; await Promise.all([go(c, PX, 1.2, PZ + 1, 1300, 2), m.tween(1300, u => c.g.scale.setScalar(1.02 - u))]); c.remove(); }
          spray(PX, 2.6, PZ + 1, '#dff4ff'); await m.nap(700); G.sfx('pop'); const w = put(cloudB(WHITE), PX, PZ, { y: 3.4, s: .3, shadow: false }); go(w, -4, 10, -3, 2200, 0).catch(() => {}); await m.nap(700);
        }
        if (ek === 'fan') { hiss(1.6, 700, .2); if (cloud) { cloud.stop(); await go(cloud, -26, 9, 0, 1300, 0); cloud.remove(); cloud = null; } }
        if (ek === 'vacuum') { hiss(1.6, 1100, .2); if (cloud) { cloud.stop(); const c = cloud, a = big.g; await Promise.all([go(c, PX + 1.9, .8, PZ + .4, 1300, 2), m.tween(1300, u => c.g.scale.setScalar(1.02 - u))]); c.remove(); cloud = null; await m.tween(500, u => a.scale.setScalar(1.5 + .7 * u)); await m.nap(300); note(140, .5, 'sawtooth', .16, 80); spray(PX, 2.6, PZ, WHITE); await m.tween(250, u => a.scale.setScalar(2.2 - .7 * u)); } }   // máy hút no mây rồi ợ một cái
        await m.nap(700); buzz(); mum.anim = 'idle';
      }

      // ================= kết: leo lên đầu bạn khổng lồ, cầu vồng hiện ra
      open(); C.pal.spot = at(-3, 13); cam(0, 5, 27, .33, 4.2); await m.go(at(GX, GZ + 5.6), { r: 2.6, icon: '⬆️' }); lock(); G.sfx('star'); note(330, .7, 'triangle', .2, 990);
      const from = { x: P.x, z: P.z }, up = { u: 0 }; tick(t => { const h = C.hero.a.root, g = A.r.g.position, u = up.u, wob = Math.abs(sin(t * A.hop)) * .45 * 0; h.position.x = from.x + (g.x - from.x) * u; h.position.z = from.z + (g.z + (adult === 'butterfly' ? .1 : 1.6) - from.z) * u; h.position.y = h.position.y * (1 - u) + (g.y + topY - .35 + wob) * u + sin(u * PI) * 2.5; h.rotation.y = 0; });
      await m.tween(900, u => { up.u = u; }); G.sfx('pop'); P.yaw = 0; P.anim = 'cheer'; teddy.anim = mum.anim = 'cheer'; hour(10);
      const bow = put(p => RAIN.forEach((c, i) => p.ring(0, 0, 0, 13.4 - i * .62, .33, c, { seg: 44, flat: 1 })), 0, -.4, { y: -14, shadow: false }); [523, 587, 659, 784, 880, 1047].forEach((f, i) => setTimeout(() => note(f, .4, 'sine', .08), i * 160)); await go(bow, 0, 0, -.4, 1100); G.burst(innerWidth / 2, innerHeight * .35); if (lv < 2) await m.say(T.bow); await m.say(T.end1); P.anim = 'cheer';
    },
    lines: () => [...Object.values(T), ...Object.values(D).map(d => `${d[1]} ${d[2] ? 'nổi' : 'chìm'}.`), ...Object.keys(M).flatMap(k => [made(k), isOf(k), wasOf(k), M[k][1]]), ...Object.keys(V).flatMap(k => [the(k), veg(k), V[k][1] + '!', ...vegIs(k)]), ...Object.keys(Q).flatMap(k => [its(k), grows(k), Q[k][2]]), ...['dog', 'cat', 'hen', 'cow', 'duck', 'fish', 'bee'].map(thats),
      ...Object.values(W).flatMap(z => [EN(z.say), EN(z.ask), z.vi, EN(z.fun), EN(`It's ${I[z.it][0]}!`)]), ...Object.values(I).map(i => EN(`That's ${i[0]}.`)), ...Object.keys(E).map(pw), ...Object.values(X).flatMap(x => [EN(`That's ${x[0]}.`), `${x[1]} không cần điện.`])] });
})();


// Nhiệm vụ Bean: Hoạ sĩ của Hươu Cao (thay be_colors, be_paint, be_mix, be_beads). Bóng bay kéo Hươu Cao lên trời: con kéo dây cho bóng nổ, bạn rơi bịch xuống, rơi luôn cả đốm!
// Hươu Cao có cái cổ dài ra được: thò đầu vào thùng quậy sơn, ngậm cọ sơn mái nhà, nằm dài cổ cho con xâu vòng, rồi đội con lên tận trời.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', HIDE = '#ffdb75', HOOF = '#8a5a34', SPOT = '#c97a35', TIN = '#c3cee2', PALE = '#f7f7fb';
  const pick = a => a[Math.floor(Math.random() * a.length)], cap = s => s[0].toUpperCase() + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'en.be_mau': 'Màu sắc (tiếng Anh)', 'en.be_tomau': 'Nghe lời tô màu (tiếng Anh)', 'kh.be_tronmau': 'Trộn hai màu ra màu mới', 'toan.be_quyluat': G.learn.SKILLS['toan.be_quyluat'] || 'Quy luật lặp lại' });
  const COL = { red: ['#f43f42', 'đỏ'], yellow: ['#ffd621', 'vàng'], blue: ['#2f80f2', 'xanh dương'], green: ['#45b83f', 'xanh lá'], orange: ['#ff8c1f', 'cam'], purple: ['#9147d9', 'tím'], pink: ['#ff86c0', 'hồng'], white: ['#ffffff', 'trắng'], black: ['#38323f', 'đen'], grey: ['#9c9ca6', 'xám'], brown: ['#9a6236', 'nâu'] };
  const hue = k => COL[k][0];

  // ---------- kho câu của bốn trò cũ, giữ nguyên từng chữ
  const POP = [['red', 'blue', 'yellow', 'green'], ['pink', 'orange', 'purple'], ['black', 'white', 'brown']];
  const MIX = { orange: ['red', 'yellow'], purple: ['red', 'blue'], green: ['blue', 'yellow'], pink: ['red', 'white'], grey: ['black', 'white'] }, MIXLV = [['orange', 'purple', 'green'], ['pink', 'purple', 'green'], ['grey', 'pink']];
  const SCENE = {
    house: { parts: { door: ['blue', 'the door', 'A blue door!'], roof: ['red', 'the roof', 'A red roof!'], sun: ['yellow', 'the sun', 'A yellow sun!'] }, low: 'door', fin: 'Knock, knock! Hello, Teddy!' },
    car: { parts: { car: ['red', 'the car', 'A red car!'], balloon: ['yellow', 'the balloon', 'A yellow balloon!'], tree: ['green', 'the tree', 'A green tree!'] }, low: 'car', fin: 'Beep, beep! Go, car, go!' },
    rocket: { parts: { rocket: ['red', 'the rocket', 'A red rocket!'], moon: ['yellow', 'the moon', 'A yellow moon!'], planet: ['green', 'the planet', 'A green planet!'] }, low: 'rocket', fin: 'Three, two, one, blast off!' },
  };
  const BEAD = { red: 'màu đỏ', blue: 'màu xanh dương', yellow: 'màu vàng', green: 'màu xanh lá', star: 'ngôi sao', heart: 'trái tim', moon: 'mặt trăng' };
  const ROW = [['red blue', 'yellow green', 'star heart'], ['red yellow yellow', 'blue blue yellow', 'heart heart star'], ['red yellow blue', 'star heart moon']];
  const pop = k => EN(`Pop the ${k} balloon!`), yes = k => EN(k + '!'), thats = k => EN(`That's ${k}.`), both = k => cap(`${MIX[k][0]} and ${MIX[k][1]}`), make = k => EN(`${both(k)} make...`), made = k => [EN(`${both(k)} make ${k}!`), `${cap(COL[MIX[k][0]][1])} trộn với ${COL[MIX[k][1]][1]} thành màu ${COL[k][1]}!`];
  const paint = x => EN(`Paint ${x[1]} ${x[0]}!`), where = x => EN(`Where is ${x[1]}?`), isPart = x => EN(`That's ${x[1]}.`), done = x => EN(x[2]), nextUp = j => `Tiếp theo là ${BEAD[j]}!`, isBead = j => EN(`That's ${/star|heart|moon/.test(j) ? 'a ' + j : j}.`);
  const T = {
    pour: EN('Pour the paint!'), what: EN('What colour is it?'), next: EN('What comes next?'), pretty: EN('What a pretty necklace!'),
    spots: 'Bịch! Ôi, Hươu Cao rơi mất hết đốm rồi!', ride: 'Con cưỡi Hươu Cao tới chỗ Teddy nhé!', neck: 'Teddy tặng hạt vòng! Mình xâu cho Hươu Cao nhé!',
  };

  // ---------- hình vẽ
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { seg: 9 }); p.ball(s * dx + r * .3, y + r * .35, z + r * .72, r * .36, '#ffffff', { seg: 5, flat: 1 }); } };
  const smile = (p, x, y, z, r = .3, o = {}) => p.raw(new p.T.TorusGeometry(r, r * .2, 5, 12, PI), x, y, z, 1, .75, 1, INK, { rz: PI, flat: 1, ...o });
  const rod = (p, a, b, r, c) => { const V = p.T.Vector3, d = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), e = new p.T.Euler().setFromQuaternion(new p.T.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize())); p.cyl(a[0], a[1], a[2], r, l, c, { seg: 6, flat: 1, rx: e.x, ry: e.y, rz: e.z }); };
  const balloon = (p, c) => { p.ball(0, 0, 0, 1.3, c, { seg: 18, sy: 1.14 }); p.cone(0, -1.72, 0, .26, .36, c, { seg: 8 }); p.ball(-.48, .62, .92, .24, '#ffffff', { seg: 8, sy: 1.5, flat: 1 }); };
  const ext = (p, pts, c, o = {}) => { const T = p.T, s = new T.Shape(pts.map(a => new T.Vector2(...a))); p.raw(new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelSize: .1, bevelThickness: .1, bevelSegments: 1 }), 0, 0, -.25, .95, .95, 1, c, { flat: 1, ...o }); };
  const shape = {
    star: Array.from({ length: 10 }, (_, i) => [sin(i * PI / 5) * (i % 2 ? .48 : 1.05), cos(i * PI / 5) * (i % 2 ? .48 : 1.05)]),
    heart: Array.from({ length: 28 }, (_, i) => { const t = i * PI / 14; return [.94 * sin(t) ** 3, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 17 + .1]; }),
    moon: [...Array.from({ length: 17 }, (_, i) => { const a = .9 + i * (2 * PI - 1.8) / 16; return [cos(a), sin(a)]; }), ...Array.from({ length: 13 }, (_, i) => { const a = -1.35 - i * (2 * PI - 2.7) / 12; return [.62 + cos(a) * .82 * .98, sin(a) * .8]; })],
  };
  const bead = (p, k) => { if (COL[k]) { p.ball(0, 0, 0, .84, hue(k), { seg: 16 }); p.ball(-.3, .36, .64, .17, '#ffffff', { seg: 7, flat: 1 }); } else ext(p, shape[k], { star: '#ffc31f', heart: '#ff5f9e', moon: '#8fa8ff' }[k]); };
  // thùng sơn có quai, sơn đầy miệng
  const bucket = (p, c, brush) => {
    p.cyl(0, 0, 0, .8, 1.35, c, { r2: .98, seg: 18 }); p.cyl(0, 0, 0, .84, .16, TIN, { seg: 18 }); p.ring(0, 1.36, 0, .98, .1, TIN, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.32, 0, .92, .08, c, { seg: 18, flat: 1 }); p.raw(new p.T.TorusGeometry(.98, .06, 5, 14, PI), 0, 1.36, 0, 1, .95, 1, '#7d879c', { rx: -.5 });
    for (const [x, l] of [[-.35, .55], [.1, .85], [.5, .4]]) { p.cyl(x, 1.36 - l, .82, .14, l, c, { seg: 7, flat: 1 }); p.ball(x, 1.36 - l, .82, .16, c, { seg: 7, flat: 1 }); }
    if (brush) p.at(.3, 1.2, -.1, 0, q => { rod(q, [0, 0, 0], [.55, 1.5, 0], .12, '#d99a55'); q.ball(.6, 1.7, 0, .28, c, { seg: 8, sy: 1.5 }); });
  };
  const sponge = (p, c) => { const d = new p.T.Color(c).multiplyScalar(.72).getStyle(); p.soft(0, .25, 0, 2.3, 1.5, 1.2, c, { b: .32 }); for (const [x, y, r] of [[-.7, .65, .17], [-.2, 1.25, .13], [.35, .7, .2], [.75, 1.3, .15], [-.75, 1.4, .1], [.05, .5, .09]]) p.ball(x, y, .57, r, d, { seg: 8, sz: .3, flat: 1 }); };
  const bear = p => {
    const c = '#b9784a', b = '#ffe3bd'; for (const s of [-1, 1]) { p.ball(s * .42, .3, .25, .36, c, { seg: 9, sz: 1.2 }); p.ball(s * .42, .32, .62, .2, b, { seg: 7, sz: .5 }); p.ball(s * .82, 1.35, .25, .27, c, { seg: 8, sy: 1.7, rz: s * .6 }); p.ball(s * .58, 2.95, 0, .3, c, { seg: 9 }); p.ball(s * .58, 2.95, .2, .17, b, { seg: 7, sz: .5 }); }
    p.ball(0, 1.05, 0, .82, c, { seg: 14 }); p.ball(0, 1, .4, .56, b, { seg: 10 }); p.ball(0, 2.35, .05, .82, c, { seg: 14, sy: .92 }); p.ball(0, 2.1, .62, .38, b, { seg: 9, sy: .75 }); p.ball(0, 2.26, .96, .13, INK, { seg: 7, sy: .8 }); eyes(p, 2.5, .72, .32, .12); smile(p, 0, 2.08, .96, .15); for (const s of [-1, 1]) p.ball(s * .56, 2.2, .6, .13, '#ff9fb2', { seg: 6, sz: .5 });
    for (const s of [-1, 1]) p.ball(s * .2, 1.6, .7, .2, '#ff5d6e', { seg: 7, sy: .8 }); p.ball(0, 1.6, .78, .11, '#c93347', { seg: 6 });
  };
  const dish = (p, c = '#ffffff') => { p.cyl(0, -.08, 0, 1.55, .2, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.4, .16, c, { seg: 24, flat: 1 }); };

  // ---------- đồ của Teddy: phần còn trắng để con sơn; gốc ở giữa, mặt quay về nam
  const PART = {
    door: { at: [-.85, .1, 1.72], pad: [0, 0], b: p => { p.box(.85, 0, 0, 1.7, 2.6, .18, PALE); p.ball(1.4, 1.2, .16, .14, '#ffd23f', { seg: 7 }); } }, roof: { at: [0, 3.5, 0], b: p => p.roof(0, 0, 0, 7.4, 2.9, 4.2, PALE) }, sun: { at: [5.8, 7.2, -1.4], b: p => { p.ball(0, 0, 0, 1.2, PALE, { seg: 16 }); for (let i = 0; i < 9; i++) p.cone(cos(i * .698) * 1.3, sin(i * .698) * 1.3, 0, .32, .75, PALE, { seg: 6, rz: i * .698 - PI / 2 }); eyes(p, .2, 1.1, .4, .15); smile(p, 0, -.15, 1.14, .3); } },
    car: { at: [1.2, 0, .6], b: p => { p.soft(0, .7, 0, 6, 1.35, 2.5, PALE, { b: .45 }); p.box(-.4, 1.9, -1.05, 3.3, 1.5, .16, PALE); for (const x of [-2, 1.2]) p.box(x, 1.9, 0, .2, 1.5, 2.2, PALE); p.soft(-.4, 3.3, 0, 3.8, .42, 2.5, PALE, { b: .18 }); } },
    balloon: { at: [-3.3, 6, .4], b: p => balloon(p, PALE) }, tree: { at: [6.9, 4.1, -.6], b: p => { for (const [x, y, z, r] of [[0, .8, 0, 1.6], [1.05, 0, .3, 1.15], [-1.05, .1, .2, 1.2], [0, -.1, .8, 1.1]]) p.ball(x, y, z, r, PALE, { seg: 12 }); } },
    rocket: { at: [1.4, 1.1, 0], b: p => { p.cyl(0, 0, 0, 1.15, 4.2, PALE, { seg: 18, r2: 1.3 }); p.cone(0, 4.2, 0, 1.3, 2.3, PALE, { seg: 18 }); for (const a of [0, PI, PI / 2]) p.at(0, 0, 0, a, q => q.soft(1.45, -.9, 0, .9, 2.1, .3, PALE, { b: .12 })); } },
    moon: { at: [-3.1, 6.2, -.6], b: p => { p.at(0, 0, 0, 0, q => ext(q, shape.moon, PALE), 1.65); p.at(-.95, 0, 0, 0, q => { eyes(q, .2, .52, .28, .13); smile(q, 0, -.12, .56, .2); }); } }, planet: { at: [6.6, 5.2, -.8], b: p => { p.ball(0, 0, 0, 1.3, PALE, { seg: 16 }); p.raw(new p.T.TorusGeometry(2, .16, 5, 26), 0, 0, 0, 1, 1, .5, '#ffb347', { rx: 1.25, ry: .25, flat: 1 }); eyes(p, .25, 1.18, .4, .14); } },
  };
  const BASE = {
    house(p) { p.box(0, 0, 0, 6.6, .3, 3.6, '#cfc6b8'); for (const s of [-1, 1]) p.box(s * 1.95, .2, .2, 2.3, 3.3, 2.8, '#fff0cf'); p.box(0, 2.75, .2, 1.8, .76, 2.8, '#fff0cf'); p.box(0, .2, -1.1, 1.8, 2.6, .2, '#7a4b2c'); for (const s of [-1, 1]) { p.box(s * 2, 1.2, 1.62, 1.3, 1.3, .1, '#ffffff'); p.box(s * 2, 1.32, 1.68, 1.05, 1.05, .08, '#8fd9ff'); p.box(s * 2, 1.32, 1.74, .1, 1.05, .05, '#ffffff'); } p.box(1.9, 4.2, -.6, .8, 2.4, .8, '#efe0c8'); },
    car(p) { p.cyl(6.9, 0, -.6, .42, 3.6, '#a8703f', { seg: 9 }); }, rocket(p) { p.cyl(1.4, 0, 0, 2.3, .22, '#8d97a8', { seg: 22 }); p.ring(1.4, 3.7, 1.24, .62, .15, TIN, { seg: 18 }); p.cyl(1.4, 3.7, 1.12, .58, .16, '#8fd9ff', { seg: 16, rx: PI / 2 }); },
  };
  const wheels = p => { for (const x of [-1.85, 1.85]) { p.cyl(x, .72, .95, .74, .45, INK, { seg: 18, rx: PI / 2 }); p.cyl(x, .72, 1.4, .34, .08, '#ffffff', { seg: 12, rx: PI / 2 }); } p.ball(2.92, 1.4, .7, .24, '#fff6b0', { seg: 8 }); };

  C.mission({ id: 'g_bmau', kid: 'bean', thay: ['be_colors', 'be_paint', 'be_mix', 'be_beads'], area: 'en', skill: 'en.be_mau', title: 'Hoạ sĩ của Hươu Cao', icon: '🦒', giver: 'nart', levels: 3, total: [7, 8, 8],
    story: h => [`${h} ơi, bóng bay kéo Hươu Cao lên trời rồi!`, 'Con làm hoạ sĩ nhí, giúp bạn xuống nhé?'], end: 'Bean xâu vòng khéo quá!',
    steps: async (m, lv) => {
      const P = C.player, TH = window.THREE, A = C.blocks.art, B = C.blocks.build, L = lv - 1, npc = C.who('nart'), hero = C.hero.a, pal = C.pal; let K = A;
      const at = (x, z) => ({ x: K.x + x, z: K.z + z }), put = (f, x, y, z, o = {}) => { const q = at(x, z); return m.prop(f, q.x, y, q.z, o); }, view = (x, z, y, dist, pitch) => m.shot({ ...at(x, z), y, yaw: 0, dist, pitch }), eye = (x, z, y, dist, pitch) => ({ ...at(x, z), y, yaw: 0, dist, pitch });
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); pal.spot = null; while (P.frozen) C.freeze(false); }, stand = async (x, z) => { const q = at(x, z); if (C.auto && C.auto !== 'walk') C.tp(q.x, q.z); else await m.walk(q.x, q.z); };
      const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, talk = (t, who) => { const s = m.say(t, who); s.catch(() => {}); return s; }, go = f => { f.catch(() => {}); return f; };
      m.clean(() => { if (npc && npc.home) { npc.x = npc.home.x; npc.z = npc.home.z; npc.yaw = npc.home.yaw; } });
      const bits = (x, y, z, c, n = 10, r = 2.6, s = .24) => { for (let i = 0; i < n; i++) { const d = m.prop(p => p.ball(0, 0, 0, s * (.7 + (i % 3) * .3), Array.isArray(c) ? c[i % c.length] : c, { seg: 7, flat: 1 }), x, y, z, { shadow: false }); go(d.move(x + cos(i * 2.4) * r, Math.max(.05, y - 2.4 + (i % 4) * .8), z + sin(i * 2.4) * r * .7, 650, 1.6).then(() => d.remove())); } };
      const stream = (a, b, c, n = 9) => { for (let i = 0; i < n; i++) go((async () => { await m.nap(i * 60); const d = m.prop(p => p.ball(0, 0, 0, .3, c, { seg: 8, flat: 1 }), a.x, a.y, a.z, { shadow: false }); await d.move(b.x, b.y, b.z, 420, 1); d.remove(); })()); };
      // sơn một món từ dưới lên: chỉ phần trắng đổi màu, mắt miệng giữ nguyên
      const dye = (r, c, ms = 1100) => {
        const v = new TH.Vector3(), k = new TH.Color(c), jobs = []; let lo = 1e9, hi = -1e9, dead = false; m.clean(() => { dead = true; }); r.g.updateMatrixWorld(true);
        r.g.traverse(o => { const a = o.isMesh && o.geometry.attributes.color; if (!a) return; const q = o.geometry.attributes.position, y = new Float32Array(q.count); for (let i = 0; i < q.count; i++) { y[i] = v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).y; lo = Math.min(lo, y[i]); hi = Math.max(hi, y[i]); } jobs.push({ a, y, was: a.array.slice() }); });
        return m.tween(ms, u => { if (!dead) jobs.forEach(({ a, y, was }) => { for (let i = 0; i < y.length; i++) { const z = i * 3, l = Math.min(was[z], was[z + 1], was[z + 2]); if ((y[i] - lo) / (hi - lo || 1) > u * 1.02 || l < .5) continue; a.array[z] = k.r * l; a.array[z + 1] = k.g * l; a.array[z + 2] = k.b * l; } a.needsUpdate = true; }); });
      };

      const onPad = (k, ok, y, draw) => { const o = { ok, k, color: '#ffffff', hide() { o.gone = true; } }; o.build = p => p.part(0, y, 0, draw, (g, t) => { g.visible = !o.gone; g.position.y = y + Math.abs(sin(t * 2.4 + k.length)) * .14; }); return o; };

      // ---------- Hươu Cao: thân quay về +x, cổ là một ống kéo dài được, đầu luôn nhìn về phía bé
      const st = { walk: 0, kick: 0 }, gi = { a: .3, l: 2.7, turn: -.75, sway: 1, ride: false, tilt: 0 };
      const body = m.prop(p => {
        p.ball(0, 2.75, 0, 1.55, HIDE, { seg: 18, sy: .62, sz: .58 }); p.ball(1, 2.95, 0, .72, HIDE, { seg: 12, sy: 1.05, sz: .9 }); p.ball(.1, 2.3, 0, 1.15, '#fff6da', { seg: 12, sy: .5, sz: .62 });
        for (const x of [-.9, .9]) for (const s of [-1, 1]) p.part(x, 2.3, s * .45, q => { q.cyl(0, -2.3, 0, .24, 2.4, HIDE, { seg: 10, r2: .32 }); q.cyl(0, -2.3, 0, .29, .42, HOOF, { seg: 10 }); }, (g, t) => { const f = (x > 0) === (s > 0) ? 1 : -1; g.rotation.z = st.walk ? sin(t * 9) * .5 * f : st.kick ? sin(t * 8 + x * 2 + s) * .55 : 0; });
        p.part(-1.5, 3, 0, q => { rod(q, [0, 0, 0], [-.55, -1.1, 0], .08, HIDE); q.ball(-.6, -1.25, 0, .22, HOOF, { seg: 8, sy: 1.5 }); }, (g, t) => { g.rotation.z = sin(t * 5) * .3 - .15; });
      }, A.x, 2.3, A.z, { sr: 1.7 });
      const sub = (f, host = body.g) => { const r = m.prop(f, 0, 0, 0, { shadow: false }); r.g.position.set(0, 0, 0); host.add(r.g); const off = r.remove; r.remove = () => { if (r.g.parent) r.g.parent.remove(r.g); off(); }; return r; };
      const neck = sub(p => { p.cyl(0, 0, 0, .56, 1, HIDE, { seg: 16, r2: .38 }); p.box(-.45, .02, 0, .14, .96, .16, HOOF); }), beads = sub(() => { });
      const head = sub(p => {
        p.ball(0, .3, 0, .74, HIDE, { seg: 16, sy: .9, sz: .88 }); p.ball(.72, .08, 0, .54, '#fff3d6', { seg: 13, sy: .82, sz: 1 }); for (const s of [-1, 1]) { p.ball(1.16, .2, s * .2, .08, HOOF, { seg: 6 }); p.ball(.38, .6, s * .52, .2, '#ffffff', { seg: 10, flat: 1 }); p.ball(.47, .6, s * .6, .14, INK, { seg: 9 }); p.ball(.55, .66, s * .68, .05, '#ffffff', { seg: 5, flat: 1 }); p.ball(.62, .12, s * .52, .14, '#ff9fb2', { seg: 7, sz: .5 }); rod(p, [-.12, .85, s * .24], [-.2, 1.4, s * .28], .1, HIDE); p.ball(-.2, 1.48, s * .28, .19, HOOF, { seg: 8 }); p.ball(-.42, .62, s * .86, .32, HIDE, { seg: 9, sy: .5, sz: 1.25, rx: s * .25 }); p.ball(-.36, .63, s * .92, .18, '#ffc3cf', { seg: 7, sy: .5, sz: 1.2, rx: s * .25 }); }
        p.raw(new p.T.TorusGeometry(.3, .05, 5, 12, PI), .98, .0, 0, 1, .7, 1, INK, { ry: PI / 2, rz: 0, rx: PI, flat: 1 });
      });
      const PV = [1.15, 3.1], pose = t => {
        if (gi.ride) { body.g.position.set(P.x, .14 + (st.walk ? Math.abs(sin(t * 9)) * .18 : 0), P.z); body.g.rotation.set(0, P.yaw - PI / 2, 0); body.x = P.x; body.z = P.z; st.walk = P.v > .8 ? 1 : 0; hero.root.position.set(P.x - sin(P.yaw) * .35, body.g.position.y + 2.95, P.z - cos(P.yaw) * .35); if (P.held) P.held.position.set(hero.root.position.x, hero.root.position.y + 2.5, hero.root.position.z); } else body.g.rotation.z = gi.tilt + (st.kick ? sin(t * 2.3) * .05 : 0);
        const a = gi.a + sin(t * 1.6) * .045 * gi.sway, x = PV[0] + sin(a) * gi.l, y = PV[1] + cos(a) * gi.l; neck.g.position.set(PV[0], PV[1], 0); neck.g.rotation.z = -a; neck.g.scale.y = gi.l; beads.g.position.set(PV[0], PV[1], 0); beads.g.rotation.z = -a; beads.g.children.forEach(b => { b.rotation.z = a; });
        head.g.position.set(x, y, 0); head.g.rotation.set(0, gi.turn, sin(t * 2.1) * .05 * gi.sway + (gi.nod || 0));
        if (gi.top) { body.g.updateMatrixWorld(true); const h = head.g.localToWorld(new TH.Vector3(-.15, 1.15, 0)); hero.root.position.copy(h); hero.root.rotation.set(0, 0, 0); if (P.held) { P.held.position.set(h.x, h.y + 2.5, h.z); P.held.rotation.y = 0; } }
      };
      C.W.ticks.add(pose); m.clean(() => { C.W.ticks.delete(pose); hero.root.rotation.set(0, 0, 0); });
      const bend = (a, l, ms = 700) => { const a0 = gi.a, l0 = gi.l; return m.tween(ms, u => { gi.a = a0 + (a - a0) * u; gi.l = l0 + (l - l0) * u; }); }, UP = [.3, 2.7];
      const reach = (x, y, ms, back = .9) => { const dx = K.x + x - body.g.position.x - PV[0], dy = y - PV[1], d = Math.hypot(dx, dy); return bend(Math.atan2(dx, dy), Math.max(1, d - back), ms); };      // cổ dài ra tới đúng chỗ
      const mouth = () => { body.g.updateMatrixWorld(true); return head.g.localToWorld(new TH.Vector3(1.2, .2, 0)); };
      const place = (x, z) => { const q = at(x, z); body.x = q.x; body.z = q.z; body.y0 = .14; body.g.position.set(q.x, .14, q.z); body.g.rotation.set(0, 0, 0); };
      const SP = [[[-.95, 3.35, .45, .34], [.25, 3.1, .78, .36], [-.35, 2.65, .9, .3]], [[-1.15, 2.7, .62, .28], [.95, 2.7, .66, .32], [-.3, 3.6, .2, .36], [.6, 3.55, .3, .26]], [[.9, 3.35, -.5, .34], [-.2, 3, -.82, .38], [-1, 2.9, -.62, .32]]];
      const spots = c => [...SP.map(l => sub(p => l.forEach(([x, y, z, r]) => p.ball(x, y, z, r, c, { seg: 9, sz: .62, flat: 1 })))), sub(p => [[.12, .4, .33], [.33, -.25, .4], [.52, .3, .3], [.7, -.15, .36], [.88, .2, .28]].forEach(([y, x, z], i) => { for (const s of [1, -1]) p.raw(new p.T.SphereGeometry(1, 9, 6), x * s, y, z * s, .22, .075, .16, c, { flat: 1 }); }), neck.g)];
      let dots = spots(SPOT);

      // ============ 1. BÓNG BAY MÀU: Hươu Cao treo lơ lửng dưới ba quả bóng, con kéo đúng sợi dây
      const BX = [-6.2, 5.9, -1.5], BY = [4.6, 4.6, 6.5], trio = G.shuffle(POP[L]).slice(0, 3), bl = trio.map((k, i) => ({ k, i, r: sub(p => { rod(p, [-1.2 + i * .9, 3.5, 0], [BX[i], BY[i] - 1.7, i === 2 ? -.4 : 0], .05, '#ffffff'); p.at(BX[i], BY[i], i === 2 ? -.4 : 0, 0, q => balloon(q, hue(k))); }) }));
      st.kick = 1; body.y0 = body.g.position.y; lock(); pal.spot = at(3.4, 11); view(0, 1, 5.4, 27, .2); const quiet = go(stand(0, 9.5));
      { body.g.position.y = 9; body.y0 = 9; note(260, 1.2, 'sine', .1, 620); await body.move(A.x, 2.3, A.z, 1500, 0); } await quiet;
      const spot = b => { body.g.updateMatrixWorld(true); const w = body.g.localToWorld(new TH.Vector3(BX[b.i], BY[b.i], 0)); return { x: w.x, y: w.y, z: A.z + 4.8 }; };
      const ribbon = b => p => { const top = spot(b).y - 1.75; dish(p, '#ffffff'); rod(p, [0, 1.7, 0], [0, top, -4.8], .09, hue(b.k)); p.ball(0, 1.6, 0, .42, hue(b.k), { seg: 10 }); for (const x of [-.24, 0, .24]) p.cone(x, .72, 0, .2, .95, hue(b.k), { seg: 6, rz: x }); };
      const popping = async (list, tilt, y) => {
        const ok = list[0], opts = lv === 1 ? list.slice(0, 2) : list; lock(); view(0, 1, 5.4, 27, .2);
        await m.choose({ key: 'pop-' + ok.k, skill: 'en.be_mau', label: `Pop the ${ok.k} balloon`, options: opts.map(b => ({ ok: b === ok, k: b.k, b, pad: false, y: spot(b).y - .6, build: ribbon(b), at: spot(b) })), ask: pop(ok.k), explain: o => thats(o.k),
          after: async () => {
            lock(); m.jump(); await m.nap(250); const w = ok.r.g.localToWorld(new TH.Vector3(BX[ok.i], BY[ok.i], 0)); ok.r.remove(); G.sfx('pop'); note(300, .14, 'square', .12, 80); bits(w.x, w.y, w.z, hue(ok.k), 14, 3.4, .3); const s = talk(yes(ok.k)); st.kick = 1; const t0 = gi.tilt; await Promise.all([body.move(A.x, y, A.z, 700, 0), m.tween(700, u => { gi.tilt = t0 + (tilt - t0) * u; })]); await s;
          } }); lock();
      };
      const line = G.shuffle(bl); await popping(line, [.3, -.3, .1][line[0].i], 1.7); await popping([line[1], line[2]], -.12, 1.3);
      // còn một quả thì không giữ nổi: rơi bịch, đốm văng tứ tung
      { lock(); pal.spot = at(5.5, 9); view(0, 1, 3.6, 21, .26); const last = line[2].r; gi.tilt = 0; await m.nap(350); C.scene.attach(last.g); last.x = last.g.position.x; last.z = last.g.position.z; last.y0 = last.g.position.y; go(last.move(last.x + (last.x < A.x ? -5 : 5), 16, last.z, 2600).then(() => last.remove())); await body.move(A.x, 0, A.z, 380, 0); st.kick = 0; G.sfx('pop'); note(120, .4, 'sine', .22, 45); dots.forEach(d => d.remove());
        const fly = Array.from({ length: 11 }, (_, i) => { const d = m.prop(p => p.ball(0, 0, 0, .42, SPOT, { seg: 10, sy: .45, flat: 1 }), A.x + cos(i * .57) * 1.2, 2.8, A.z + .6, { shadow: false }), q = at(cos(i * .57) * (4 + i % 3 * 1.6), 2 + sin(i * .57) * 2.4 + (i % 2) * 1.6); return d.move(q.x, .05, q.z, 900, 3).then(() => d); });
        await Promise.all([m.tween(420, u => { const k = sin(u * PI); body.g.scale.set(1 + k * .22, 1 - k * .38, 1 + k * .22); gi.l = 2.7 - k * 1.3; }), m.nap(300)]); gi.nod = -.25; const s = talk(T.spots); const ds = await Promise.all(fly); await s; gi.nod = 0; ds.forEach(d => go(d.move(d.x, -1, d.z, 500).then(() => d.remove()))); }

      // ============ 2. TRỘN MÀU: rót hai màu vào thùng, Hươu Cao thò đầu vào quậy, rồi con chọn miếng bọt biển cùng màu để in đốm mới
      const mix = pick(MIXLV[L]), src = MIX[mix], TX = 2.2, TZ = 1.4, wrongs = G.shuffle(['red', 'blue', 'yellow', 'green'].filter(k => !src.includes(k) && k !== mix)).slice(0, lv === 3 ? 2 : 1);
      { const q = at(-4.4, 1); st.walk = 1; await body.move(q.x, 0, q.z, 700, 0); st.walk = 0; }
      const tubY = 1.75, tub = put(p => { p.cyl(0, 0, 0, 1.6, 2, TIN, { r2: 1.95, seg: 24, open: 1 }); p.cyl(0, 0, 0, 1.62, .16, '#8d97a8', { seg: 24 }); for (const [y, r] of [[.55, 1.74], [1.4, 1.88]]) p.ring(0, y, 0, r, .07, '#8d97a8', { rx: PI / 2, seg: 24 }); p.ring(0, 2, 0, 1.95, .15, '#8d97a8', { rx: PI / 2, seg: 24 }); }, TX, 7, TZ, { sr: 2 }); await tub.move(tub.x, 0, tub.z, 500); G.sfx('pop');
      let soup = null; const pool = (c, y, swirl) => { if (soup) soup.remove(); soup = put(p => p.part(0, 0, 0, q => { q.cyl(0, 0, 0, 1.84, .1, c, { seg: 24, flat: 1 }); if (swirl) for (let i = 0; i < 12; i++) q.ball(cos(i * .62) * (.25 + i * .115), .1, sin(i * .62) * (.25 + i * .115), .16 + i * .02, swirl, { seg: 7, sy: .3, flat: 1 }); }, (g, t) => { g.rotation.y = t * 1.2; }), TX, y, TZ, { shadow: false }); };
      let n = 0, first = null;
      await m.collect({ key: 'mix-' + mix, skill: 'kh.be_tronmau', label: `${both(mix)} make ${mix}`, shot: eye(0, 5, 2.6, 24, .46), spots: [[-3.6, 7.2], [3.6, 7.2], [8, 5.6], [-8.2, 5.8]].map(a => at(...a)), items: [...src.map(k => ({ ok: true, k })), ...wrongs.map(k => ({ ok: false, k }))].map(o => ({ ...o, build: p => p.part(0, .1, 0, q => bucket(q, hue(o.k)), (g, t) => { g.rotation.z = sin(t * 3 + o.k.length) * .06; }) })),
        ask: again => (lv === 1 || again ? [make(mix), T.pour] : make(mix)), explain: o => thats(o.k),
        found: async o => {
          const c = hue(o.k), side = P.x < A.x + TX ? -1 : 1, b = m.prop(p => bucket(p, c), P.x, .3, P.z, { shadow: false }), q = at(TX + side * 2.3, TZ + .3), s = talk(EN(cap(o.k) + '!')); await b.move(q.x, 3.4, q.z, 650, 1.6);
          await m.tween(300, u => { b.g.rotation.z = side * 2 * u; }); note(420, .7, 'sine', .1, 160); stream({ x: q.x - side * 1.1, y: 3.7, z: q.z }, { ...at(TX, TZ), y: 1.4 }, c); await m.nap(500); n++; pool(n > 1 ? hue(first) : c, n > 1 ? tubY : 1.25, n > 1 ? c : null); first = o.k; G.sfx('pop'); await m.nap(300); b.remove(); await s;
        } });
      // quậy bằng… đầu
      lock(); pal.spot = at(7.4, 6.5); await stand(5.6, 6); P.yaw = -2.4; view(0, 1.6, 3, 17, .34); await reach(TX, 2.5, 600, .5); gi.sway = 0; note(200, 1.3, 'sine', .14, 420); { const l0 = gi.l, a0 = gi.a; let half = false; await m.tween(1700, u => { gi.l = l0 + sin(u * 26) * .55; gi.a = a0 + cos(u * 26) * .06; if (u > .5 && !half) { half = true; pool(hue(mix), tubY); bits(tub.x, 2.2, tub.z, hue(mix), 8, 3); } }); }
      const goo = sub(p => { const c = hue(mix); p.ball(-.05, .74, 0, .72, c, { seg: 14, sy: .62, flat: 1 }); for (const [x, z, l] of [[.5, .3, .4], [.1, .72, .55], [-.4, .6, .4], [.62, -.1, .3], [0, -.72, .5]]) p.ball(x, .62 - l * .5, z, .17, c, { seg: 7, sy: 2.1, flat: 1 }); }, head.g); G.sfx('star'); await bend(.35, 3.4, 600); gi.sway = 1; await m.tween(600, u => { gi.turn = -.75 + sin(u * 22) * .35; }); gi.turn = -.75; bits(...mouth().toArray(), hue(mix), 8, 2.6);
      const pool2 = lv === 1 ? MIXLV[0] : Object.keys(MIX).filter(k => !(mix === 'pink' && k === 'purple')), foes = G.shuffle(pool2.filter(k => k !== mix)).slice(0, lv === 1 ? 1 : 2);
      await m.choose({ key: 'colour-' + mix, skill: 'kh.be_tronmau', label: `It is ${mix}`, gap: lv === 1 ? 6.6 : 5.6, shot: eye(0, 3.4, 2.8, 21, .36), options: [mix, ...foes].map(k => onPad(k, k === mix, .2, q => sponge(q, hue(k)))), ask: T.what, explain: o => thats(o.k),
        after: async o => {
          lock(); o.hide(); const s = talk(made(mix)), sp = m.prop(p => p.at(0, -1, 0, 0, q => sponge(q, hue(mix))), P.x, 1.6, P.z, { shadow: false }); pal.spot = at(7.4, 6.5); view(-2.4, 1.4, 3.2, 16, .28); go(stand(3.4, 6.4)); dots = spots(hue(mix)); dots.forEach(d => { d.g.visible = false; });
          for (const [i, x, y] of [[0, -4.6, 3.1], [1, -3.6, 3], [2, -5.4, 3.2], [3, -2.8, 4.8]]) { const q = at(x, 2.5); await sp.move(q.x, y, q.z, 420, 1.3); dots[i].g.visible = true; G.sfx('pop'); note(440 + i * 110, .16, 'triangle', .12); bits(q.x, y, q.z, hue(mix), 5, 1.6, .16); go(m.tween(200, u => { body.g.scale.y = 1 - sin(u * PI) * .1; })); }
          sp.remove(); G.sfx('star'); go(body.move(body.x, 0, body.z, 800, 1.6)); await s;
        } });

      // ============ cưỡi Hươu Cao sang công trường: ở đó mọi thứ vừa xây xong, chưa kịp sơn
      const key = ['house', 'car', 'rocket'][L], S = SCENE[key], hi = pick(Object.keys(S.parts).filter(k => k !== S.low)), rest = Object.keys(S.parts).find(k => k !== S.low && k !== hi); lock(); tub.remove(); if (soup) soup.remove(); goo.remove();
      { const q = at(-4.4, 4.5); st.walk = 1; pal.spot = null; await body.move(q.x, 0, q.z, 500); st.walk = 0; await stand(-4.4, 6.4); m.jump(); await m.nap(300); P.x = q.x; P.z = q.z; P.yaw = -PI / 2; P.anim = 'sit'; gi.turn = 0; gi.ride = true; G.sfx('star'); }
      K = B; m.at = 'build'; const OX = 1, OZ = -.4, obj = {}; put(p => { BASE[key](p); }, OX, 0, OZ, { shadow: false }); for (const k in S.parts) obj[k] = put(PART[k].b, OX + PART[k].at[0], PART[k].at[1], OZ + PART[k].at[2], { shadow: false, sr: 1.5 }); if (key === 'car') { sub(wheels, obj.car.g); sub(p => p.at(-.4, 1.35, 0, 0, bear, .72), obj.car.g); }
      go(dye(obj[rest], hue(S.parts[rest][0]), 1)); const inside = key === 'house' ? put(bear, OX, .2, OZ - .1, { s: .82, shadow: false }) : null;
      free(); C.noCar = true; await m.go(at(-1, 8), { say: T.ride, icon: '🧸' }); lock(); { const q = at(-11.6, 7.4); if (npc) { npc.x = q.x; npc.z = q.z; npc.yaw = .7; } }
      gi.ride = false; st.walk = 0; P.anim = 'idle'; gi.turn = -.75; view(0, 1.4, 4, 24, .28); place(-6.2, 6); P.x = B.x - 2; P.z = B.z + 9.5; m.jump(); pal.spot = at(4.4, 10.5); { const q = at(-8, 1.2); st.walk = 1; await body.move(q.x, 0, q.z, 700); st.walk = 0; }

      // ============ 3. TÔ MÀU THEO LỜI: phần thấp con tự xách thùng tới sơn, phần cao Hươu Cao ngậm cọ vươn cổ sơn
      const beat = k => { const g = obj[k].g, f = t => { const u = 1 + Math.max(0, sin(t * 6)) * .07; g.scale.setScalar(u); }; C.W.ticks.add(f); const off = () => { C.W.ticks.delete(f); g.scale.setScalar(1); }; m.clean(() => C.W.ticks.delete(f)); return off; }, mid = k => { const [x, y, z] = PART[k].at; return { x: OX + x + (k === 'door' ? .85 : 0), y: y + (k === 'door' ? 1.3 : k === 'roof' ? 1.2 : k === 'rocket' ? 2.4 : k === 'car' ? 1.6 : 0), z: OZ + z }; };
      const colour = async k => {
        const x = S.parts[k], c = hue(x[0]), others = lv === 1 ? [pick(['red', 'blue', 'yellow', 'green'].filter(j => j !== x[0]))] : Object.values(S.parts).map(y => y[0]).filter(j => j !== x[0]), p0 = mid(k); let off = null;
        if (lv > 1 && k !== S.low) { lock(); view(0, 1.2, 4.2, 25, .28); pal.spot = at(3.4, 11.6); await stand(0, 9.6); await m.choose({ key: 'where-' + k, skill: 'en.be_tomau', label: `Where is ${x[1]}?`, options: Object.keys(S.parts).map(j => ({ ok: j === k, j, pad: false, y: mid(j).y - .6, build: p => dish(p, '#ffd23f'), at: at(mid(j).x, 5) })), ask: where(x), explain: o => isPart(S.parts[o.j]) }); lock(); }
        off = beat(k); await m.choose({ key: `paint-${k}`, skill: 'en.be_tomau', label: `Paint ${x[1]} ${x[0]}`, gap: lv === 1 ? 7 : 6, shot: eye(0, 2.6, 3.9, 25, .32), options: [x[0], ...others].map(j => onPad(j, j === x[0], .18, q => bucket(q, hue(j), 1))), ask: paint(x), explain: o => thats(o.k), after: async o => { o.hide(); off(); } });
        if (k === S.low) {                                                   // con đội thùng sơn tới tận nơi, hất lên
          m.carry({ build: p => bucket(p, c) }); free(); m.shot(eye(0, 2.6, 3.9, 25, .32)); pal.spot = at(6, 10.5); await m.go(at(p0.x, 4.6), { icon: '🖌️', r: 1.8 }); lock(); P.yaw = PI; view(p0.x * .5, 1.4, 3.2, 19, .26); m.carry(null); m.jump(); const b = m.prop(p => bucket(p, c), P.x, 2.4, P.z, { shadow: false }); go(m.tween(400, u => { b.g.rotation.x = -1.7 * u; })); stream({ x: P.x, y: 3.6, z: P.z - .8 }, { ...at(p0.x, p0.z + 1), y: p0.y }, c, 12); note(300, .6, 'sine', .12, 760); await m.nap(420); const s = talk(done(x)); await dye(obj[k], c); b.remove(); G.sfx('star'); await s;
        } else {                                                             // cổ dài ra, dài ra nữa
          lock(); pal.spot = at(6, 10.5); go(stand(2.4, 8.6)); view(0, 1.2, 4.4, 23, .22); const q0 = at(-3.6, 4.4), b = m.prop(p => bucket(p, c), P.x, 1, P.z, { shadow: false }); await b.move(q0.x, 0, q0.z, 500, 2); await reach(-3.6, 1.9, 500, 1.1); const br = sub(p => { rod(p, [1.1, .05, -.5], [1.5, .05, .7], .1, '#d99a55'); p.ball(1.62, .05, 1.05, .34, c, { seg: 9, sz: 1.5, flat: 1 }); }, head.g); G.sfx('pop'); body.g.position.z += 1.4; body.z = body.g.position.z; await reach(p0.x - .4, p0.y + .3, 800, 1.3); gi.sway = 0; const s = talk(done(x)), a0 = gi.a, l0 = gi.l; note(500, 1, 'triangle', .07, 900); await Promise.all([dye(obj[k], c, 1300), m.tween(1300, u => { gi.a = a0 + sin(u * 28) * .07; gi.l = l0 + cos(u * 28) * .3; })]); gi.sway = 1; bits(B.x + p0.x, p0.y, B.z + p0.z + 1, c, 8); G.sfx('star'); br.remove(); b.remove(); await s; await bend(...UP, 600);
        }
      };
      await colour(S.low); await colour(hi);
      // sơn xong thì sống dậy, Teddy hiện ra
      lock(); pal.spot = at(6, 10.5); view(1, 1.2, 4, 21, .24); let ted;
      if (key === 'house') { G.sfx('tap'); const s = talk(EN(S.fin)); await m.tween(700, u => { obj.door.g.rotation.y = -1.9 * u; }); await s; }
      if (key === 'car') { note(392, .22, 'square', .12); const s = talk(EN(S.fin)), c = obj.car, x0 = c.x, z0 = c.z; await c.move(x0 - 1, 0, z0, 300); go(m.nap(450).then(() => note(392, .35, 'square', .12))); await c.move(x0 + 24, 0, z0, 1100); c.x = x0 - 24; c.g.position.x = c.x; await c.move(x0, 0, z0, 1100); await s; }
      if (key === 'rocket') { const r = obj.rocket, x0 = r.x, z0 = r.z, fire = sub(p => { for (const [k, c] of [[1, '#ff9428'], [.6, '#ffe27a']]) p.cone(0, 0, k < 1 ? .3 : 0, .9 * k, 2.6 * k, c, { seg: 10, rx: PI, flat: 1 }); }, r.g); fire.g.visible = false; go(m.tween(1200, u => { r.g.rotation.z = sin(u * 60) * .03; })); await talk(EN(S.fin)); fire.g.visible = true; note(90, 1.4, 'sawtooth', .12, 300); await r.move(x0, 17, z0, 1100); await m.nap(250); await r.move(x0, PART.rocket.at[1], z0, 1100); fire.remove(); bits(x0, 1, z0 + 1, '#ffffff', 10, 3.6, .5); }

      // ============ 4. XÂU VÒNG: Hươu Cao nằm dài cổ ngang sân, hạt xâu từ trái sang phải
      const unit = pick(ROW[L]).split(' '), kinds = [...new Set(unit)], len = unit.length * 2 + Math.floor(Math.random() * unit.length), seq = Array.from({ length: len + 1 }, (_, i) => unit[i % unit.length]), ans = seq[len], STEP = len > 7 ? 1.42 : len > 5 ? 1.6 : 1.72, BS = COL[ans] ? (len > 7 ? .88 : 1) : STEP / 1.9, D0 = 1.6, kin = lv === 2 ? G.shuffle((COL[ans] ? ['red', 'blue', 'yellow', 'green'] : ['star', 'heart', 'moon']).filter(j => !kinds.includes(j))).slice(0, 1) : [], TONE = [523, 659, 784], LONG = D0 + (len + 1) * STEP + .4;
      { const q = at(1, 4.6); if (inside) inside.remove(); ted = m.prop(bear, B.x + 1, .1, B.z + 2.6, { s: .85 }); G.sfx('pop'); await ted.move(q.x, 0, q.z, 600, 1.6); } const s4 = talk(T.neck, '🧸'); const gx = -LONG / 2 - 2; { const q = at(gx + .6, 2.8); st.walk = 1; await body.move(q.x, 0, q.z, 500); st.walk = 0; }
      { const q = at(9.4, 6.6); go(ted.move(q.x, 0, q.z, 700, 2)); ted.g.rotation.y = -.7; } gi.sway = .0; view(0, 2, 3.2, 21.5, .26); note(200, .9, 'sine', .12, 800); await bend(PI / 2, LONG, 1000); gi.turn = -1.15; await s4;
      const slot = i => D0 + i * STEP, wx = i => body.g.position.x + PV[0] + slot(i), thread = (k, i) => { const b = sub(p => p.at(0, 0, 0, 0, q => bead(q, k), BS), beads.g); b.g.position.set(0, slot(i), COL[k] ? 0 : .62); b.g.rotation.z = gi.a; return b; }, HY = PV[1];
      const worn = []; for (let i = 0; i < len; i++) { const b = m.prop(p => bead(p, seq[i]), ted.x, 2, ted.z, { shadow: false }); await b.move(wx(i), HY, body.g.position.z, 330, 2.2); b.remove(); worn.push(thread(seq[i], i)); note(TONE[kinds.indexOf(seq[i])], .22, 'triangle', .16); }
      const hole = sub(p => p.part(0, 0, 0, q => { q.ring(0, 0, .1, .92, .13, '#ffffff', { seg: 22 }); q.ring(0, 0, .02, 1.08, .07, INK, { seg: 22 }); }, (g, t) => { g.scale.setScalar(1 + sin(t * 6) * .09); }), beads.g); hole.g.position.set(0, slot(len), COL[ans] ? 0 : .5); const q1 = m.label('<div style="font-size:66px;font-weight:900;color:#2b2140;text-shadow:0 0 10px #fff,0 0 10px #fff">?</div>', () => ({ x: wx(len), y: HY - .75, z: body.g.position.z + 1 }), { far: 300 });
      for (let i = 0; i < len; i++) { go(worn[i] && m.tween(200, u => worn[i].g.scale.setScalar(1 + sin(u * PI) * .3))); note(TONE[kinds.indexOf(seq[i])], .2, 'triangle', .14); await m.nap(230); }
      await m.choose({ key: 'next-' + unit.join('-'), skill: 'toan.be_quyluat', label: 'Lặp lại: ' + unit.join(', '), gap: 6.4, shot: eye(0, 3.4, 2.9, 21.5, .32), options: [...kinds, ...kin].map(k => onPad(k, k === ans, 1.2, q => bead(q, k))), ask: T.next, explain: o => isBead(o.k),
        after: async o => { lock(); o.hide(); const s = talk(nextUp(ans)), b = m.prop(p => bead(p, ans), P.x, 2.4, P.z, { shadow: false }); G.sfx('star'); await b.move(wx(len), HY, body.g.position.z, 800, 2.4); b.remove(); hole.remove(); q1.remove(); thread(ans, len); note(1046, .4, 'triangle', .16); bits(wx(len), HY, body.g.position.z + .8, ['#ffd23f', '#ff7aa2', '#6cb8ff'], 9); await s; } });

      // kết: cổ dựng thẳng lên trời, vòng leng keng; rồi cả cái cổ dài ngả xuống như cần cẩu, đội con vút lên cao tít
      lock(); const bx = body.x - B.x, tip = a => ({ x: bx + PV[0] + sin(a) * LONG, y: PV[1] + cos(a) * LONG }), dn = tip(1.68); pal.spot = at(1.4, 8.4); go(stand(-1, 7.4)); view(bx + 6, 2, 2 + LONG * .56, 20 + LONG, .1); note(260, 1.4, 'sine', .14, 1040); go(m.nap(200).then(() => { gi.turn = -.95; })); await bend(.04, LONG, 1500); G.sfx('win'); gi.sway = 1; go(body.move(body.x, 0, body.z, 700, 1.2)); await m.say(T.pretty); P.yaw = 0;
      { const q = at(dn.x - .2, 2.8); go(ted.move(B.x + bx + 4, 0, B.z + 5.4, 700, 2)); go(stand(dn.x - 2.4, 5.4)); gi.sway = .3; await bend(1.68, LONG, 900); m.jump(); await m.nap(300); P.x = q.x; P.z = q.z; P.yaw = 0; gi.top = true; P.anim = 'cheer'; m.carry({ build: p => { for (let i = 0; i < 9; i++) p.at(cos(i * .698) * .62, .1, sin(i * .698) * .62, 0, q => q.ball(0, 0, 0, .24, hue(['red', 'yellow', 'blue'][i % 3]), { seg: 8 })); } }); await m.nap(350); note(240, 1.6, 'sine', .14, 1200); await bend(.04, LONG, 1900); }
      { const t = tip(.04); view(t.x, 2.8, t.y + .4, 12, .1); gi.turn = -1.1; await m.nap(700); }
      const RB = ['#ff5d6e', '#ffd23f', '#5fc9f3', '#7ed957', '#b48cff', '#ff9f43']; for (let i = 0; i < 3; i++) { const t = tip(.04); bits(B.x + t.x - 3 + i * 3, t.y + 2.4 - i % 2, B.z + 2.4, RB, 12, 2.6, .22); G.sfx(i ? 'pop' : 'win'); await m.nap(250); } G.burst(innerWidth / 2, innerHeight * .3);
    },
    lines: () => {
      const pops = POP.flat(), pots = [...new Set([...Object.values(MIX).flat()])], parts = Object.values(SCENE).flatMap(s => Object.values(s.parts));
      return [...Object.values(T), ...pops.flatMap(k => [pop(k), yes(k)]), ...Object.keys(COL).map(thats), ...pots.map(k => EN(cap(k) + '!')), ...Object.keys(MIX).flatMap(k => [make(k), ...made(k)]), ...parts.flatMap(x => [paint(x), where(x), isPart(x), done(x)]), ...Object.values(SCENE).map(s => EN(s.fin)), ...Object.keys(BEAD).flatMap(j => [nextUp(j), isBead(j)])];
    } });
})();


// Nhiệm vụ Bean: Tiệc bong bóng. Con làm chủ cái Máy Phù Phù (hộp nhạc có chân, đội kèn vàng, thổi bong bóng): nhảy cùng Teddy, gõ trống chờ lượt…
// máy thổi mạnh quá nên bay vèo sang phố bên, nuốt nhầm thứ gì kêu trong bụng; đoán tiếng, dắt máy về, làm vỡ bong bóng, rồi máy chui luôn vào bong bóng của chính mình!
// Thay bốn trò cũ: be_dance (nhảy theo lời), be_drum (chờ lượt, gõ đúng nhịp), be_noise (nghe tiếng đoán vật), be_bubbles (tìm và làm vỡ một loại bong bóng).
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot, INK = '#2b2140', GOLD = '#ffc93a', CREAM = '#fff6e2', RED = '#ff4d4d', pick = a => a[Math.floor(Math.random() * a.length)];
  const RAIN = ['#ff5d6e', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0'], both = f => { f(-1); f(1); };
  const eyes = (p, y, z, dx, r) => both(s => { p.ball(s * dx, y, z, r, INK, { seg: 9 }); p.ball(s * dx + r * .3, y + r * .4, z + r * .72, r * .38, '#ffffff', { seg: 5 }); });

  // ---------- kho câu của trò cũ, giữ nguyên từng chữ
  const V = {                                                              // nhảy: [câu hỏi, câu tả, nghĩa, mức, không đứng cạnh]
    clap: ['Clap your hands!', 'Clap, clap, clap!', 'Vỗ tay!', 0, []], jump: ['Jump up high!', 'Jump, jump, jump!', 'Nhảy lên!', 0, ['hands']], wave: ['Wave hello!', 'Wave, wave, wave!', 'Vẫy tay!', 0, ['hands']],
    spin: ['Turn around!', 'Turn, turn, turn!', 'Xoay một vòng!', 1, ['shake']], shake: ['Shake your body!', 'Shake, shake, shake!', 'Lắc người!', 1, ['spin']], hands: ['Hands up!', 'Up, up, up!', 'Giơ tay lên!', 1, ['jump', 'wave']], sleep: ['Go to sleep!', 'Shh, shh, shh!', 'Đi ngủ nào!', 1, []],
  };
  const NUM = ['', 'one', 'two', 'three', 'four', 'five'];
  const Z = {                                                              // tiếng: [mức, tiếng kêu, câu tiếng Anh, câu tiếng Việt, kiểu cử động, không đứng cạnh]
    clock: [0, 'Tick, tock!', 'A clock goes tick, tock!', 'Đồng hồ kêu tích tắc!', 'tilt', ['bell', 'phone', 'door']], rain: [0, 'Pitter, patter!', 'Rain goes pitter, patter!', 'Mưa rơi lộp độp!', 'bob', ['door', 'train']],
    bell: [0, 'Ding, dong!', 'A bell goes ding, dong!', 'Chuông kêu đinh đoong!', 'swing', ['clock', 'phone', 'door']], car: [0, 'Beep, beep!', 'A car goes beep, beep!', 'Ô tô kêu bíp bíp!', 'drive', ['fire', 'train']],
    drum: [0, 'Boom, boom!', 'A drum goes boom, boom!', 'Trống kêu tùng tùng!', 'bob', ['door']], door: [1, 'Knock, knock!', 'A door goes knock, knock!', 'Gõ cửa cốc cốc cốc!', 'shake', ['drum', 'clock', 'bell', 'rain']],
    phone: [1, 'Ring, ring!', 'A phone goes ring, ring!', 'Điện thoại reo reng reng!', 'shake', ['bell', 'clock']], train: [1, 'Choo, choo!', 'A train goes choo, choo!', 'Tàu hỏa kêu xình xịch!', 'drive', ['car', 'fire', 'rain']],
    fire: [2, 'Woo, woo!', 'A fire truck goes woo, woo!', 'Xe cứu hỏa hú còi!', 'drive', ['car', 'train']],
  };
  const B = {                                                              // bong bóng: [mức, số nhiều, một cái]
    star: [0, 'stars', 'a star'], heart: [0, 'hearts', 'a heart'], fish: [0, 'fish', 'a fish'], flower: [0, 'flowers', 'a flower'],
    big: [1, 'big bubbles', 'a big bubble'], small: [1, 'small bubbles', 'a small bubble'], duck: [1, 'ducks', 'a duck'], butterfly: [2, 'butterflies', 'a butterfly'], apple: [2, 'apples', 'an apple'],
  };
  const clash = (T, i) => (a, b) => T[a][i].includes(b) || T[b][i].includes(a);
  const foils = (T, i, k, n, pool) => { const out = [], bad = clash(T, i); for (const x of G.shuffle(pool.filter(x => x !== k && !bad(x, k)))) if (out.length < n && out.every(y => !bad(x, y))) out.push(x); return out; };

  // ---------- đồ vật, cao chừng 2.4, mặt quay về nam, vẽ quanh gốc
  const wheel = (p, x, z, r) => { p.cyl(x, r, z - .14, r, .28, '#39324f', { rx: PI / 2, seg: 14 }); p.cyl(x, r, z + .1, r * .5, .08, '#e8ecf4', { rx: PI / 2, seg: 10 }); };
  const drum = (p, c = RED) => { p.cyl(0, .12, 0, 1.05, 1.15, c, { seg: 20 }); for (const y of [0, 1.17]) p.cyl(0, y, 0, 1.15, .2, GOLD, { seg: 20 }); p.cyl(0, 1.35, 0, 1.02, .05, CREAM, { seg: 20, flat: 1 }); for (let i = 0; i < 12; i++) { const a = (i + .5) * PI / 6; p.at(sin(a) * 1.07, .2, cos(a) * 1.07, a, q => q.box(0, 0, 0, .09, 1, .05, CREAM, { rz: i % 2 ? .45 : -.45, flat: 1 })); } both(s => { p.cyl(s * .15, 1.47, .1, .06, 1.15, '#c98a4b', { seg: 6, rz: -s * 1.15, rx: .2 }); p.ball(s * 1.22, 1.96, .22, .17, '#ffffff', { seg: 8 }); }); };
  const THING = {
    clock(p) { p.cyl(0, 1.3, -.25, 1.2, .5, RED, { rx: PI / 2, seg: 24 }); p.cyl(0, 1.3, .2, 1, .1, '#fffdf5', { rx: PI / 2, seg: 24, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6, k = i % 3 ? .1 : .24; p.box(sin(a) * .85, 1.3 + cos(a) * .85 - k / 2, .32, i % 3 ? .06 : .1, k, .04, INK, { flat: 1 }); } p.box(0, 1.28, .36, .12, .68, .05, INK, { flat: 1 }); p.box(.02, 1.24, .38, .14, .5, .05, INK, { rz: -1.9, flat: 1 }); p.ball(0, 1.3, .4, .11, RED, { seg: 8 }); both(s => p.cyl(s * .7, 0, 0, .12, .5, '#b3283a', { seg: 7, rz: s * .4 })); },
    rain(p) { for (const [x, y, r] of [[-.75, 1.85, .55], [0, 2.1, .75], [.75, 1.85, .58], [-.3, 1.75, .55], [.35, 1.75, .55]]) p.ball(x, y, 0, r, '#e4ecf7', { seg: 12 }); for (let i = 0; i < 7; i++) { const x = -.9 + i * .3, y = i % 2 ? .28 : .75; p.ball(x, y, .15, .15, '#2f8df5', { seg: 8 }); p.cone(x, y + .05, .15, .14, .38, '#2f8df5', { seg: 8 }); } },
    bell(p) { p.ball(0, .28, 0, .28, '#b9762a', { seg: 9 }); p.cyl(0, .36, 0, 1.1, .24, '#f2ae1c', { seg: 18, r2: .95 }); p.cyl(0, .6, 0, .9, .85, GOLD, { seg: 18, r2: .6 }); p.ball(0, 1.4, 0, .61, GOLD, { seg: 14, sy: .75 }); p.ring(0, 2.03, 0, .22, .08, '#f2ae1c', { seg: 12 }); both(s => p.cone(s * .38, 1.78, .44, .3, .55, RED, { seg: 8, rz: s * PI / 2 })); p.ball(0, 1.78, .52, .18, '#ff7f93', { seg: 8 }); },
    car(p) { p.soft(0, .45, 0, 2.6, .8, 1.15, RED, { b: .22 }); p.soft(-.1, 1.15, 0, 1.45, .75, 1.05, RED, { b: .25 }); both(s => p.box(-.1 + s * .34, 1.28, .5, .54, .44, .06, '#cdf1ff', { flat: 1 })); p.box(-.1, .5, .575, .05, .7, .03, '#b52a35'); both(s => wheel(p, s * .78, .55, .42)); p.ball(-1.28, .85, .3, .17, '#ffe27a', { seg: 8 }); p.box(-1.28, .42, 0, .16, .2, 1.1, '#cfd6e2'); p.box(1.28, .42, 0, .16, .2, 1.1, '#cfd6e2'); },
    drum,
    door(p) { p.box(0, 0, -.05, 2, 2.75, .25, '#fffaf0'); p.box(0, .02, .05, 1.6, 2.5, .25, '#2f9fe0'); for (const y of [.35, 1.45]) p.box(0, y, .18, 1.1, .8, .06, '#64bdf0'); p.ball(.62, 1.25, .28, .15, GOLD, { seg: 9 }); p.box(0, 0, .5, 2.3, .16, 1, '#c98a4b'); },
    phone(p) { p.cyl(0, .1, 0, 1.15, 1.05, '#ff7a2f', { seg: 4, r2: .62, ry: PI / 4 }); p.cyl(0, .55, .5, .5, .12, CREAM, { rx: PI / 2 - .4, seg: 18 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.ball(sin(a) * .33, .6 + cos(a) * .32, .66 - cos(a) * .13, .075, INK, { seg: 6 }); } p.box(0, 1.1, 0, .6, .28, .4, '#c9541a'); p.box(0, 1.4, 0, 1.9, .32, .42, '#ff7a2f'); both(s => p.cyl(s * .9, 1.05, 0, .38, .5, '#ff7a2f', { seg: 12, r2: .3 })); },
    train(p) { p.box(0, .5, 0, 2.7, .2, 1, '#39324f'); p.cyl(-1.15, 1.15, 0, .55, 1.6, '#25a35a', { seg: 16, rz: -PI / 2 }); p.box(.8, .65, 0, 1, 1.4, 1.05, RED); p.box(.8, 2.02, 0, 1.25, .16, 1.25, GOLD); p.box(.8, 1.2, .53, .6, .55, .05, '#cdf1ff', { flat: 1 }); p.cyl(-.75, 1.6, 0, .17, .6, '#39324f', { seg: 10, r2: .3 }); for (const [x, y, r] of [[-.7, 2.45, .22], [-.4, 2.7, .28]]) p.ball(x, y, 0, r, '#ffffff', { seg: 8 }); for (const x of [-.85, -.1]) wheel(p, x, .5, .36); wheel(p, .8, .5, .48); p.ball(-1.2, 1.15, 0, .22, GOLD, { seg: 8 }); },
    fire(p) { p.soft(.35, .5, 0, 2.1, 1, 1.15, '#e8232f', { b: .12 }); p.soft(-.95, .5, 0, .95, 1.45, 1.15, '#e8232f', { b: .16 }); p.box(-1.05, 1.15, .56, .6, .5, .06, '#cdf1ff', { flat: 1 }); p.box(.35, .78, .57, 2, .16, .05, '#ffffff', { flat: 1 }); p.ball(-.95, 2.05, 0, .22, '#2f7dff', { seg: 9 }); for (const y of [1.62, 2]) p.box(.42, y, .3, 2.1, .1, .1, '#f4f6fb', { rz: .06 }); for (let i = 0; i < 5; i++) p.box(-.4 + i * .42, 1.62, .3, .09, .48, .09, '#f4f6fb'); p.cyl(.9, .75, .52, .24, .14, GOLD, { rx: PI / 2, seg: 12 }); both(s => wheel(p, s * .8, .55, .42)); },
  };
  const flat = (p, pts, d, c, y = 0) => { const T = p.T, g = new T.ExtrudeGeometry(new T.Shape(pts.map(a => new T.Vector2(...a))), { depth: d, bevelEnabled: true, bevelThickness: .1, bevelSize: .1, bevelSegments: 2 }).translate(0, 0, -d / 2); p.raw(g, 0, y, 0, 1, 1, 1, c); };
  const starPts = r => Array.from({ length: 10 }, (_, i) => [sin(i * PI / 5) * r * (i % 2 ? .5 : 1), cos(i * PI / 5) * r * (i % 2 ? .5 : 1)]);
  const star = p => { flat(p, starPts(.85), .3, '#ffcf1f'); eyes(p, .1, .28, .2, .1); };
  const IN = {                                                             // hình trong bong bóng, vẽ quanh TÂM, bán kính chừng .9
    star, heart: p => flat(p, Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 2 * PI; return [.052 * 16 * sin(a) ** 3, .052 * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a))]; }), .3, '#ff3b5c'),
    fish(p) { p.ball(-.12, 0, 0, .68, '#ff8a2e', { seg: 14, sy: .75, sz: .55 }); both(s => p.ball(.68, s * .24, 0, .36, '#ff6a1a', { seg: 8, sy: .5, sz: .3, rz: s * .8 })); for (const x of [-.2, .18]) p.box(x, -.4, 0, .13, .8, .78, '#ffffff', { flat: 1 }); p.ball(-.5, .12, .3, .14, '#ffffff', { seg: 8 }); p.ball(-.54, .13, .41, .07, INK, { seg: 6 }); p.ball(-.05, .5, 0, .28, '#ff6a1a', { seg: 7, sy: .7, sz: .3 }); },
    flower(p) { for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(sin(a) * .52, cos(a) * .52, 0, .36, '#ff6fc0', { seg: 9, sz: .45 }); } p.ball(0, 0, .14, .32, '#ffd23f', { seg: 10, sz: .7 }); },
    duck(p) { p.ball(.08, -.32, 0, .62, '#ffd21a', { seg: 13, sy: .72 }); p.cone(.62, -.3, 0, .24, .42, '#ffd21a', { seg: 7, rz: -.8 }); p.ball(-.3, .32, 0, .42, '#ffd21a', { seg: 12 }); p.ball(-.74, .24, 0, .2, '#ff8a2e', { seg: 8, sy: .5, sx: 1.3 }); p.ball(-.42, .42, .36, .08, INK, { seg: 6 }); p.ball(.18, -.28, .5, .3, '#ffb90b', { seg: 8, sy: .65, sz: .5 }); },
    butterfly(p) { both(s => { p.ball(s * .48, .3, 0, .46, '#8a4bf0', { seg: 11, sz: .22 }); p.ball(s * .4, -.38, 0, .34, '#38b6ff', { seg: 10, sz: .22 }); p.ball(s * .52, .32, .09, .2, '#ffd23f', { seg: 8, sz: .3 }); p.cyl(s * .06, .55, 0, .035, .42, INK, { seg: 5, rz: -s * .45 }); p.ball(s * .25, .95, 0, .08, INK, { seg: 6 }); }); p.ball(0, 0, .05, .15, INK, { seg: 8, sy: 4.2 }); },
    apple(p) { both(s => p.ball(s * .2, -.08, 0, .58, '#e8232f', { seg: 12, sy: 1.05 })); p.cyl(0, .4, 0, .06, .4, '#6b4a35', { seg: 5 }); p.ball(.28, .72, 0, .26, '#4fbe3f', { seg: 8, sy: .45, rz: .4 }); },
  };

  // ---------- Teddy và Máy Phù Phù, vẽ theo khớp: j(tên, x, y, z, vẽ)
  const FUR = '#c98a52', DEEP = '#b87a45', TAN = '#ffe2bd';
  const RIG = {
    teddy(j) {
      j('body', 0, 0, 0, p => { p.ball(0, 1.08, 0, .72, FUR, { seg: 14, sy: 1.05 }); p.ball(0, 1.02, .3, .52, TAN, { seg: 12 }); p.cyl(0, 1.58, 0, .56, .22, RED, { seg: 14, r2: .5 }); p.box(.3, 1.12, .62, .24, .5, .1, RED, { rz: .15, rx: -.1 }); });
      j('head', 0, 1.7, 0, p => { both(s => { p.ball(s * .55, 1.05, -.02, .28, DEEP, { seg: 9 }); p.ball(s * .55, 1.05, .14, .18, TAN, { seg: 8 }); }); p.ball(0, .55, 0, .74, FUR, { seg: 16, sy: .94 }); p.ball(0, .38, .5, .36, TAN, { seg: 11, sy: .8 }); p.ball(0, .52, .8, .12, INK, { seg: 8, sy: .75 }); both(s => p.ball(s * .48, .4, .52, .14, '#ff9fb2', { seg: 7, sz: .5 })); p.box(0, .26, .84, .2, .05, .04, '#a8434f'); });
      j('open', 0, 1.7, 0, p => eyes(p, .7, .62, .28, .12)); j('shut', 0, 1.7, 0, p => both(s => p.box(s * .28, .68, .69, .26, .06, .05, INK)));
      both(s => { j(s < 0 ? 'armR' : 'armL', s * .6, 1.5, .05, p => { p.cyl(0, -.62, 0, .2, .62, FUR, { seg: 9, r2: .18 }); p.ball(0, -.68, 0, .25, FUR, { seg: 9 }); p.ball(0, -.72, .14, .14, TAN, { seg: 7 }); }); j(s < 0 ? 'legR' : 'legL', s * .34, .55, .04, p => { p.cyl(0, -.42, 0, .25, .45, FUR, { seg: 10 }); p.ball(0, -.38, .12, .3, FUR, { seg: 9, sy: .6, sz: 1.3 }); }); });
    },
    machine(j) {                                                           // hộp nhạc tím: miệng là phím đàn, trên nắp có loa kèn vàng, đi ủng đỏ
      j('body', 0, .55, 0, p => {
        p.soft(0, 0, 0, 2.7, 2.1, 2.1, '#a873f0', { b: .22 }); p.box(0, .12, 0, 2.76, .2, 2.16, GOLD); both(s => { p.ball(s * .55, 1.45, 1.02, .36, '#ffffff', { seg: 13, sz: .5 }); p.ball(s * .5, 1.43, 1.2, .19, INK, { seg: 10, sz: .6 }); p.ball(s * .5 + .07, 1.52, 1.3, .07, '#ffffff', { seg: 6 }); p.ball(s * 1.05, .95, 1.03, .17, '#ff8fb8', { seg: 8, sz: .4 }); });
        p.soft(0, .48, 1.03, 1.5, .52, .14, INK, { b: .1 }); for (let i = 0; i < 6; i++) p.box(-.575 + i * .23, .54, 1.12, .2, .4, .04, '#ffffff', { flat: 1 }); for (const i of [0, 1, 3, 4]) p.box(-.46 + i * .23, .72, 1.15, .11, .22, .04, INK, { flat: 1 });
        both(s => { for (let i = 0; i < 3; i++) p.ball(s * 1.36, 1.5 - i * .42, .1, .17, RAIN[i + (s > 0 ? 2 : 0)], { seg: 8, sx: .5 }); });
      });
      j('lid', 0, 2.65, -1.02, p => { p.soft(0, 0, 1.02, 2.95, .42, 2.3, '#cfa8ff', { b: .12 }); p.at(0, .38, 1, 0, q => { q.cyl(0, 0, 0, .3, .2, '#e0a01c', { seg: 12 }); q.cyl(0, .1, 0, .2, .75, GOLD, { seg: 10 }); q.ball(0, .85, .02, .24, GOLD, { seg: 9 }); q.cyl(0, .85, .05, .22, 1.2, GOLD, { seg: 18, r2: 1, rx: .95, open: 1 }); q.cyl(0, .87, .08, .16, 1.16, '#ff8a2e', { seg: 18, r2: .93, rx: .95 }); q.ring(0, .85 + cos(.95) * 1.2, .05 + sin(.95) * 1.2, .99, .09, '#e0a01c', { rx: .95 - PI / 2, seg: 20 }); }); });
      both(s => j(s < 0 ? 'legR' : 'legL', s * .7, .6, 0, p => { p.cyl(0, -.45, 0, .2, .5, '#7a4bc4', { seg: 9 }); p.soft(0, -.6, .16, .72, .38, 1.05, RED, { b: .14 }); }));
    },
  };
  const ZZZ = p => { p.box(0, .5, 0, .6, .13, .12, '#5b4bd0', { flat: 1 }); p.box(0, 0, 0, .6, .13, .12, '#5b4bd0', { flat: 1 }); p.box(0, -.02, 0, .13, .68, .12, '#5b4bd0', { rz: -.75, flat: 1 }); };

  const T = {
    like: 'Con làm giống Teddy nào!', drum: 'Teddy gõ trống trước, con chờ nhé. Xong rồi đến lượt con gõ giống Teddy.', my: EN('My turn!'), your: EN('Your turn!'), wait: 'Đến lượt Teddy. Con chờ một chút nhé.', more: 'Con gõ tiếp đi.',
    fly: 'Vèo! Máy thổi mạnh quá, bay mất rồi! Con đi tìm nhé.', box: 'Trong hộp có tiếng gì kìa! Con lắng tai nghe rồi đoán nhé.', what: EN("What's that sound?"), back: 'Con dẫn ban nhạc về nhà hát nhé.', pop: EN('Pop, pop, pop!'),
  };
  const STUCK = { 1: 'Ối! Máy chui luôn vào bong bóng rồi!', 2: 'Ối! Teddy chui luôn vào bong bóng rồi!', 3: 'Ối! Cả máy và Teddy chui vào bong bóng rồi!' };

  C.mission({ id: 'g_bnhac', kid: 'bean', area: 'en', skill: 'en.be_vandong', title: 'Tiệc bong bóng', icon: '🫧', giver: 'nmusic', levels: 3, total: [4, 4, 4], thay: ['be_dance', 'be_drum', 'be_noise', 'be_bubbles'],
    story: (h, s, lv) => [`${h} ơi, máy bong bóng của cô thích nghe nhạc lắm!`, lv < 3 ? 'Mở tiệc nào! Con nghe cô nói, rồi chạy tới đúng bạn Teddy nhé?' : 'Con làm chủ máy, mở tiệc bong bóng với cô nhé?'], end: 'Tiệc vui quá! Tặng con bong bóng ngôi sao này!',
    steps: async (m, lv) => {
      const TH = window.THREE, P = C.player, M = C.blocks.music, cat = C.who('nmusic'), fast = C.auto && C.auto !== 'walk', at = (x, z, b = M) => ({ x: b.x + x, z: b.z + 8 + z }); let dead = false; m.clean(() => { dead = true; });
      const go = async (x, z, b) => { const a = at(x, z, b); if (fast) { C.tp(a.x, a.z); await m.nap(20); } else await m.walk(a.x, a.z); }, bum = (x, z, b) => { C.pal.spot = x == null ? null : at(x, z, b); }, cam = (x, z, y, dist, pitch, b) => m.shot({ ...at(x, z, b), y, yaw: 0, dist, pitch });
      const lock = () => { if (!P.frozen) C.freeze(true); }, free = () => { while (P.frozen) C.freeze(false); }; m.clean(() => bum());
      if (cat && cat.home && hyp(cat.x - cat.home.x, cat.z - cat.home.z) > 1) m.npcTo('nmusic', cat.home.x, cat.home.z, 9).then(() => { cat.yaw = cat.home.yaw; }).catch(() => {}); // lượt trước cô đã bước ra giữa sân: về chỗ cũ

      // ---- tiếng động tự tạo
      const K = G.BK || {}, note = (...a) => K.note && K.note(...a), hiss = (...a) => K.noise && K.noise(...a), later = (ms, f) => setTimeout(() => { if (!dead && C.on !== false) f(); }, ms);
      const boom = (v = 1) => { note(190, .42, 'sine', .4 * v, 62); note(330, .16, 'triangle', .16 * v, 120); hiss(.07, 600, .3 * v); }, strike = f => { note(f, 1.3, 'sine', .24); note(f * 2, .9, 'sine', .11); note(f * 2.98, .6, 'sine', .07); }, horn = (f, s) => f.forEach(x => note(x, s, 'triangle', .2)), blub = () => note(320, .16, 'sine', .16, 820);
      const SND = {
        clock: [0, 420, 840, 1260, 1680].map((t, i) => [t, () => { note(i % 2 ? 1250 : 2150, .06, 'triangle', .35); hiss(.03, i % 2 ? 2200 : 4500, .5); }]), rain: [[0, () => { hiss(2.1, 5200, .8); hiss(2.1, 2000, .3); }], ...Array.from({ length: 20 }, (_, i) => [60 + i * 100, () => { const f = 1100 + Math.random() * 1500; note(f, .05, 'sine', .2, f * 1.5); }])],
        bell: [[0, () => strike(784)], [600, () => strike(622)], [1300, () => strike(784)]], car: [[0, () => horn([415, 523], .2)], [300, () => horn([415, 523], .5)], [1200, () => horn([415, 523], .5)]], drum: [0, 420, 840, 1060, 1500].map(t => [t, () => boom()]),
        door: [0, 240, 480, 1300, 1540, 1780].map(t => [t, () => { note(400, .09, 'triangle', .35, 250); hiss(.04, 1300, .4); }]), phone: [0, 1100].flatMap(t => Array.from({ length: 11 }, (_, i) => [t + i * 60, () => note(i % 2 ? 1480 : 1245, .15, 'triangle', .22)])),
        train: [[0, () => horn([392, 466, 587], .3)], [380, () => horn([392, 466, 587], .8)], ...[1200, 1430, 1660, 1890].map(t => [t, () => hiss(.16, 1500, .7)])], fire: [0, 550, 1100, 1650].map((t, i) => [t, () => note(i % 2 ? 1050 : 560, .55, 'sawtooth', .12, i % 2 ? 560 : 1050)]),
      };

      // ---- vật liệu bong bóng: trong suốt, viền hồng vàng
      const glass = new TH.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .17, depthWrite: false }); m.clean(() => glass.dispose());
      const haze = new TH.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .62, depthWrite: false, side: TH.BackSide }); m.clean(() => haze.dispose()); // nửa vỏ phía sau, đục hơn, che cảnh nền để hình bên trong nổi rõ
      const shell = p => p.ball(0, 0, 0, 1, '#b5ecff', { seg: 22, flat: 1 }), rim = p => { p.ring(0, 0, 0, 1, .035, '#ff8fd6', { seg: 30 }); p.ring(0, 0, 0, .95, .02, '#fff3a0', { seg: 30 }); p.ball(-.52, .56, .5, .15, '#ffffff', { seg: 8, sy: .7, rz: .7, flat: 1 }); p.ball(-.7, .28, .5, .07, '#ffffff', { seg: 6, flat: 1 }); };
      // hai lớp vỏ của bong bóng trong một vật tạm; st.pop = 1 thì biến mất
      const skin = (p, y, r, st, tilt = .45) => { const f = (g, t) => { const k = 1 + sin(t * 2.6 + (st.seed || 0)) * .025; g.scale.set(r * k, r * (2 - k), r * k); g.visible = !st.pop; g.position.y = y + (st.dy || 0); }; p.part(0, y, 0, rim, (g, t) => { f(g, t); g.rotation.x = -tilt; }); p.part(0, y, 0, shell, (g, t) => { const c = g.children[0]; if (c) { c.material = haze; c.castShadow = false; } f(g, t); }); p.part(0, y, 0, shell, (g, t) => { const c = g.children[0]; if (c) { c.material = glass; c.renderOrder = 2; c.castShadow = false; } f(g, t); }); };
      const splash = (x, y, z, r = 1.4) => { blub(); G.sfx('pop'); const s = m.prop(p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(cos(a), sin(a), .2, i % 2 ? .1 : .16, i % 3 ? '#8fdcff' : '#ff9fdc', { seg: 6, flat: 1 }); } }, x, y, z, { shadow: false }); s.g.rotation.x = -.45; m.tween(420, u => s.g.scale.setScalar(r * (.6 + u * .9))).then(() => s.remove()).catch(() => {}); };
      // bong bóng nhỏ phun ra từ loa kèn: một kho 18 cái dùng đi dùng lại
      const bits = Array.from({ length: 18 }, (_, i) => { const g = new TH.Group(), a = new C.Paint(), b = new C.Paint(); shell(a); rim(b); const u = a.mesh(); u.children[0].material = glass; g.add(b.mesh(), u); g.visible = false; g.rotation.x = -.45; C.scene.add(g); return { g, t0: -9, i }; }); m.clean(() => bits.forEach(b => { C.scene.remove(b.g); b.g.traverse(o => o.geometry && o.geometry.dispose()); })); let bi = 0;
      const puff = (n = 1) => { for (let k = 0; k < n; k++) { const b = bits[bi++ % bits.length], q = mouth(); Object.assign(b, { t0: C.now + k * .07, x: q.x, y: q.y, z: q.z, a: Math.random() * 6.3, r: .28 + Math.random() * .3 }); } };

      // ---- nhân vật theo khớp: Teddy (nhiều bản) và Máy
      const all = [];
      const actor = (kind, s, on = true) => {
        const g = new TH.Group(), b = new TH.Group(), J = {}; g.add(b); RIG[kind]((n, x, y, z, f) => { const p = new C.Paint(); f(p); const q = p.mesh(); q.position.set(x, y, z); q.rotation.order = 'YXZ'; b.add(q); J[n] = q; });
        const a = { kind, g, b, J, anim: 'idle', x: 0, y: 0, z: 0, up: 0, yaw: 0, s, seed: all.length * .7, shake: 0, lid: 0, open: 0, hit: -9, walk: false, on }; g.scale.setScalar(s); all.push(a);
        m.clean(() => { C.unshadow(g); if (g.parent) g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); }); return a;
      };
      const stand = (a, x, z, y = 0, b) => { const q = at(x, z, b); Object.assign(a, { x: q.x, z: q.z, y, up: 0, on: true }); if (a.g.parent !== C.scene) { C.scene.add(a.g); C.shadow(a.g, a.kind === 'machine' ? 1.6 : 1); } };
      const leap = (a, x, y, z, ms = 800, arc = 2) => { const p = { x: a.x, y: a.y, z: a.z }; return m.tween(ms, u => { a.x = p.x + (x - p.x) * u; a.y = p.y + (y - p.y) * u; a.z = p.z + (z - p.z) * u; a.up = sin(u * PI) * arc; }); };
      const move = (J, b, k, t) => {                                       // một động tác, dùng chung cho Teddy
        let y = 0, rx = 0, ry = 0, rz = 0; const arm = (x, yy, z) => { J.armL.rotation.set(x, yy, z); J.armR.rotation.set(x, -yy, -z); }; arm(0, 0, .35); J.legL.rotation.x = J.legR.rotation.x = 0; J.head.rotation.set(0, 0, sin(t * 1.6) * .06); const nap = k === 'sleep'; J.open.visible = !nap; J.shut.visible = nap;
        if (k === 'clap') { const c = abs(sin(t * 5)); arm(-1.45, c * 1 - .45, 0); y = c * .1; } if (k === 'jump') { const v = abs(sin(t * 4)); y = v * 1; arm(0, 0, .6 + v * 1.9); J.legL.rotation.x = J.legR.rotation.x = v * .6; }
        if (k === 'wave') { J.armL.rotation.set(0, 0, 2.35 + sin(t * 9) * .45); J.head.rotation.z = -.12; } if (k === 'spin') { ry = t * 5.5; arm(0, 0, 1.4); } if (k === 'shake') { rz = sin(t * 17) * .2; arm(0, 0, .9 - sin(t * 17) * .4); J.head.rotation.z = -rz * 1.3; }
        if (k === 'hands') { arm(0, 0, 2.75 + sin(t * 3) * .08); y = abs(sin(t * 3)) * .08; } if (nap) { rz = 1.45; y = .72 + sin(t * 1.8) * .03; arm(-.8, 0, .1); } if (k === 'cheer') { y = abs(sin(t * 5.5)) * .4; arm(0, 0, 2.5 + sin(t * 12) * .2); }
        if (k === 'walk') { const s = sin(t * 11); J.legL.rotation.x = s * .7; J.legR.rotation.x = -s * .7; J.armL.rotation.x = -s * .7; J.armR.rotation.x = s * .7; y = abs(s) * .1; }
        b.position.set(nap ? .9 : 0, y, 0); b.rotation.set(rx, ry, rz);
      };
      const mac = actor('machine', .84, false), ted = actor('teddy', .95, false), mouth = () => ({ x: mac.x, y: .14 + mac.y + mac.up + 4.05 * mac.s, z: mac.z + 1.1 * mac.s });
      const pose = (a, t) => {
        const k = a.walk ? 'walk' : a.anim; if (a.kind === 'teddy') return move(a.J, a.b, k, t + (k === 'idle' ? a.seed : 0));
        const { J, b } = a, s = sin(t * 10), dance = k === 'dance', sh = a.shake > t ? 1 : 0, h = max(0, 1 - (t - a.hit) * 3), q = 1 - h * .22 + (dance ? sin(t * 8) * .05 : sin(t * 2) * .015); a.lid += (a.open - a.lid) * .2;
        J.legL.rotation.x = k === 'walk' || k === 'kick' ? s * .9 : 0; J.legR.rotation.x = k === 'walk' || k === 'kick' ? -s * .9 : 0; b.rotation.set(0, 0, sh ? sin(t * 38) * .055 : dance ? sin(t * 4) * .1 : k === 'walk' ? s * .07 : k === 'kick' ? sin(t * 3) * .18 : 0); b.position.set(sh ? sin(t * 44) * .06 : 0, k === 'walk' ? abs(s) * .16 : dance ? abs(sin(t * 4)) * .22 : 0, 0); b.scale.set(1 / Math.sqrt(q), q, 1 / Math.sqrt(q)); J.lid.rotation.x = -a.lid * 1.25 - (sh ? abs(sin(t * 30)) * .1 : 0) - h * .2;
      };
      // hai bé nhảy theo: khung tạo dáng trước, ở đây chỉnh thêm
      const me = { k: null, h: 0 }, kid = (r, t) => { const R = r.rig, k = me.k; if (!R || !R.armL) return; R.armL.rotation.order = R.armR.rotation.order = 'YXZ'; R.armL.rotation.y = R.armR.rotation.y = 0; if (!k) return; const arm = z => { R.armL.rotation.z = z; R.armR.rotation.z = -z; };
        if (k === 'clap') { const c = abs(sin(t * 5)) * 1.05 - .42; R.armL.rotation.set(-1.45, c, 0); R.armR.rotation.set(-1.45, -c, 0); } if (k === 'jump') { const v = abs(sin(t * 4)); r.root.position.y += v * 1.1; arm(.6 + v * 1.9); } if (k === 'wave') R.armL.rotation.z = 2.35 + sin(t * 9) * .45; if (k === 'spin') { r.root.rotation.y += t * 5.5; arm(1.4); }
        if (k === 'shake') { r.root.rotation.z = sin(t * 17) * .16; arm(.9 - sin(t * 17) * .4); } if (k === 'hands') arm(2.75); if (k === 'sleep') { r.root.rotation.z = 1.45; r.root.position.y += .55; r.root.position.x += .8; } };
      // đoàn đi theo sau bé, đúng đường bé vừa đi
      const line = [], trail = [], drums = []; let last = C.now, spit = 0;
      const tick = t => {
        const dt = min(.1, t - last), t0 = trail[0]; last = t; if (!t0 || hyp(P.x - t0.x, P.z - t0.z) > .25) { trail.unshift({ x: P.x, z: P.z }); if (trail.length > 120) trail.pop(); }
        line.forEach((a, i) => { let need = (a === mac ? 5 : 3.6) + i * 2.6, q = trail[0]; for (let j = 1; j < trail.length && need > 0; j++) { need -= hyp(trail[j].x - q.x, trail[j].z - q.z); q = trail[j]; } const dx = q.x - a.x, dz = q.z - a.z, d = hyp(dx, dz); a.walk = need <= 0 && d > .3; if (d > 25) { a.x = q.x; a.z = q.z; } else if (a.walk) { const s = min(d, max(4, d * 4) * dt); a.x += dx / d * s; a.z += dz / d * s; a.yaw = Math.atan2(dx, dz); } });
        for (const a of all) { if (!a.on) continue; pose(a, t); if (!a.host) { a.g.position.set(a.x, .14 + a.y + a.up, a.z); a.g.rotation.y = a.yaw; } }
        if (line.includes(mac) && P.v > 1 && t > spit) { spit = t + .3; puff(); }
        for (const b of bits) { const u = (t - b.t0) / 3; b.g.visible = u > 0 && u < 1; if (b.g.visible) { b.g.position.set(b.x + cos(b.a) * u * 3 + sin(t * 2 + b.i) * .2, b.y + u * 3.4, b.z + abs(sin(b.a)) * u * 2.5); b.g.scale.setScalar(b.r * min(1, u * 8) * (u > .95 ? 1.3 : 1)); } }
        const near = drums.find(d => hyp(P.x - d.x, P.z - d.z) < 1.45); me.h += ((near ? .72 : 0) - me.h) * min(1, dt * 14); if (C.hero.a && !P.car) { C.hero.a.root.position.y += me.h; kid(C.hero.a, t); } if (C.pal.a && !P.car) kid(C.pal.a, t);
      };
      C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); me.k = null; me.h = 0; for (const r of [C.hero.a, C.pal.a]) if (r) { kid(r, 0); r.root.rotation.z = 0; } });

      // bệ trống to cho máy đứng, để bong bóng phía trước không che
      const TOP = lv > 1 ? 3.5 : 1.7, base = b => { const q = at(0, -9.4, b); return m.prop(p => { p.cyl(0, .1, 0, 1.75, TOP - .2, '#5a48b8', { seg: 24 }); for (const y of [0, TOP - .3]) p.cyl(0, y, 0, 1.9, .28, GOLD, { seg: 24 }); p.cyl(0, TOP - .06, 0, 1.7, .06, CREAM, { seg: 24, flat: 1 }); }, q.x, 0, q.z, { sr: 2 }); };
      base(); stand(mac, 0, -9.4, TOP); mac.anim = 'dance';

      // ================= hồi 1: nhảy cùng Teddy (mức 1, 2)
      if (lv < 3) {
        const pool = Object.keys(V).filter(k => V[k][3] < lv), hard = lv > 1 ? pool.filter(k => V[k][3] === 1) : pool, k = pick(hard), ks = [k, ...foils(V, 4, k, lv, pool)], sts = {};
        const bub = x => { const st = sts[x] = { seed: x.length }, a = st.a = actor('teddy', .8); a.anim = x; a.host = st; return { ok: x === k, k: x, y: 2.4, build: p => p.at(0, 0, lv > 1 ? -2.1 : -2.8, 0, w => { w.part(0, .35, 0, () => {}, g => { if (a.g.parent !== g) g.add(a.g); g.visible = !st.pop; }); if (x === 'sleep') w.part(.6, 2.7, .5, ZZZ, (g, t) => { const u = (t * .5) % 1; g.scale.setScalar(.5 + u * .7); g.position.y = 2.4 + u * .9; g.visible = !st.pop; }); skin(w, 1.95, 2.05, st, .4); }) }; };
        await m.choose({ key: 'dance-' + k, label: `${V[k][0].replace('!', '')} (${V[k][2].replace('!', '').toLowerCase()})`, gap: lv > 1 ? 6 : 7.4, options: ks.map(bub), shot: { dist: lv > 1 ? 18.5 : 16.5, y: 2.6 }, ask: EN(V[k][0]), explain: o => [EN(V[o.k][1]), V[o.k][2]],
          after: async o => {
            const q = { x: P.x, z: P.z - 2.8 }; ks.forEach(x => { sts[x].pop = 1; sts[x].a.on = false; }); splash(q.x, 2.1, q.z, 1.9); stand(ted, 0, 0); ted.x = q.x; ted.z = q.z; ted.y = .35; ted.anim = 'cheer'; const c = at(0, -.6); cam(0, -1.6, 2.6, 15.5, .33); bum(3, .8);
            await Promise.all([leap(ted, c.x, 0, c.z, 700, 1.6), go(-3, .8), m.say([EN(V[k][1]), V[k][2]])]); P.yaw = C.pal.yaw = 0; ted.anim = me.k = k; await m.say(T.like);
            if (k !== 'sleep') for (let i = 0; i < 8; i++) { boom(i % 4 ? .7 : 1); mac.hit = C.now; if (i % 2) puff(2); await m.nap(500); } else await m.nap(2500); me.k = null; ted.anim = 'cheer';
          } });
      } else { stand(ted, -9, -1.5); ted.anim = 'cheer'; }

      // ================= hồi 2: gõ trống, chờ tới lượt
      {
        const n = lv === 1 ? pick([2, 3]) : lv + 2, gap = n > 3 ? 3.6 : 4.4; m.track({ key: 'drum-' + n, skill: 'kn.be_choluot', label: `Chờ lượt rồi gõ ${n} nhịp` }); const st = await m.stage({}, { n: 2 }); m.clean(() => { drums.length = 0; });
        for (let i = 0; i < n; i++) { const q = at((i - (n - 1) / 2) * gap, -2.2), d = { ...q, hit: -9, on: false }; drums.push(d); d.s = m.station({ pad: false, y: 1.4, build: p => { p.part(0, 0, 0, w => { w.cyl(0, .08, 0, 1.4, .56, RAIN[i], { seg: 22 }); for (const y of [0, .55]) w.cyl(0, y, 0, 1.52, .16, GOLD, { seg: 22 }); w.cyl(0, .7, 0, 1.36, .05, CREAM, { seg: 22, flat: 1 }); for (let j = 0; j < 14; j++) { const a = j * PI / 7; w.ball(sin(a) * 1.42, .36, cos(a) * 1.42, .11, '#ffffff', { seg: 6 }); } }, (g, t) => { const h = max(0, 1 - (t - d.hit) * 3.2); g.scale.set(1 + h * .14, 1 - h * .45, 1 + h * .14); }); p.part(0, .74, 0, w => { w.at(0, .06, 0, 0, z => z.raw(new z.T.ShapeGeometry(new z.T.Shape(starPts(1.1).map(a => new z.T.Vector2(...a)))).rotateX(-PI / 2), 0, 0, 0, 1, 1, 1, '#ffb300', { flat: 1 })); }, g => { g.visible = d.on; }); } }, q.x, q.z, i); d.s.r = 1.5; }
        cam(0, -1.9, 1.6, 20.5, .42); bum(3, 5.4); const seat = at(-9.8, 1.6), sit = () => leap(ted, seat.x, 0, seat.z, 550, 1.8), beat = d => { d.hit = C.now; d.on = true; boom(); mac.hit = C.now; puff(2); }, off = () => drums.forEach(d => { d.on = false; });
        await Promise.all([st.back(), sit(), lv === 1 ? m.say(T.drum) : null]); P.yaw = PI; let early = 0;
        for (;;) {                                                         // lượt Teddy: bé đứng chờ; nhảy vào sớm thì Teddy nhắc rồi gõ lại
          ted.anim = 'cheer'; await m.say(T.my, '🧸'); ted.anim = 'idle'; let soon = false; const see = () => { if (drums.some(d => hyp(P.x - d.x, P.z - d.z) < 1.5)) soon = true; }; if (early < 2) { free(); C.W.ticks.add(see); }
          try { for (const d of drums) { await leap(ted, d.x, .75, d.z, 420, 1.5); beat(d); await m.nap(260); if (C.auto === 'wrong' && early < 2) { C.tp(drums[0].x, drums[0].z); await m.nap(300); await m.nap(300); } if (soon) break; } } finally { C.W.ticks.delete(see); }
          lock(); if (!soon) break; early++; await m.oops(); await Promise.all([sit(), st.back()]); off(); await m.say(T.wait, '🧸');
        }
        await sit(); await m.nap(250); off(); ted.anim = 'cheer'; await m.say(T.your, '🧸'); ted.anim = 'idle'; free(); const left = () => drums.map(d => d.s);
        for (let i = 0; i < n; i++) { const s = await m.step(left, { quick: true, bot: l => l[0], nag: () => m.say(T.more).catch(() => {}) }), d = drums.find(x => x.s === s); s.off = true; beat(d); C.jump(); }
        lock(); ted.anim = 'cheer'; await m.nap(450); await m.good(); await m.say(EN(`${NUM[n]} beats!`)); G.sfx('star'); drums.forEach(d => { d.s.kill(); splash(d.x, .8, d.z, 1.2); }); drums.length = 0; ted.anim = 'idle'; m.unstage(); m.score(early < 2);
      }

      // máy thổi một quả bong bóng khổng lồ, mạnh quá nên bị đẩy bay vèo đi mất
      const D = C.blocks[{ 1: 'robot', 2: 'art', 3: 'post' }[lv]]; lock(); bum(3, 1.6); cam(0, -6, 4.2, 21, .28); mac.anim = 'idle'; const grow = { r: .1 };
      { const q = mouth(), g = m.prop(p => { const st = {}; skin(p, 0, 1, st, .3); }, q.x, q.y, q.z, { shadow: false }); g.g.scale.setScalar(.1); mac.shake = C.now + 1.6; note(160, 1.5, 'triangle', .2, 620); await Promise.all([go(-3, 1.6), m.tween(1500, u => { grow.r = .1 + u * 2.3; g.g.scale.setScalar(grow.r); g.g.position.set(q.x, q.y + grow.r * .5, q.z + grow.r * .7); })]);
        P.yaw = PI; g.remove(); splash(q.x, q.y + 1.2, q.z + 1.6, 3.2); boom(); hiss(1.6, 900, .5); note(900, 1.6, 'sawtooth', .07, 150); mac.anim = 'kick'; mac.y = TOP; const x0 = mac.x, z0 = mac.z, y0 = mac.y; puff(9);
        await m.tween(1700, u => { mac.x = x0 + sin(u * 11) * 5 * (1 - u * .3) + u * 7; mac.y = y0 + u * 11 + sin(u * 17) * .9; mac.z = z0 + sin(u * 8) * 1.5; mac.yaw = u * 13; mac.b.rotation.z = u * 9; if (Math.random() < .4) puff(); }); mac.on = false; mac.g.visible = false; }

      // ================= hồi 3: nghe tiếng trong bụng máy, đoán xem là gì
      ted.yaw = 0; bum(); m.shot(null); free(); line.push(ted); base(D); const go3 = m.go(D.id, { say: T.fly, icon: '👂' }); go3.catch(() => {}); await m.nap(400); stand(mac, 0, -9.4, TOP, D); mac.g.visible = true; mac.yaw = 0; mac.anim = 'idle'; await go3; line.length = 0; ted.walk = false; lock();
      { const q = at(-9.2, -1, D); await leap(ted, q.x, 0, q.z, 700, 1.5); ted.yaw = .6; ted.anim = 'idle'; }
      const wave = m.prop(p => both(s => { for (let i = 0; i < 3; i++) p.part(s * (1.9 + i * .55), 0, 0, w => w.raw(new w.T.TorusGeometry(.7 + i * .35, .1, 5, 12, 1.5), 0, 0, 0, 1, 1, 1, '#ff6a1a', { rz: s > 0 ? -.75 : PI - .75, flat: 1 }), (g, t) => { g.visible = mac.shake > t && (t * 5 | 0) % 3 >= i; }); }), mac.x, TOP + 1.6, mac.z + .9, { shadow: false });
      const ring = {}, sound = async (k, tag) => { ring[tag || 'x'] = C.now + 2.2; if (!tag) mac.shake = C.now + 2.2; SND[k].forEach(([t, f]) => later(t, f)); await m.nap(2300); };
      const act = (g, t, k, tag) => { const on = ring[tag] > t, w = Z[k][4]; g.rotation.z = !on ? 0 : w === 'tilt' ? (sin(t * 5.6) > 0 ? .13 : -.13) : w === 'swing' ? sin(t * 6) * .28 : w === 'shake' ? sin(t * 40) * .07 : 0; g.position.x = on && w === 'drive' ? sin(t * 5) * .4 : 0; return on && w === 'bob' ? abs(sin(t * 7)) * .25 : 0; };
      const pool3 = Object.keys(Z).filter(k => Z[k][0] < lv), first = pick(lv > 1 ? pool3.filter(k => Z[k][0] === lv - 1) : pool3), asks = [first]; if (lv === 3) asks.push(pick(pool3.filter(k => k !== first)));
      for (let i = 0; i < asks.length; i++) {
        const k = asks[i], ks = [k, ...foils(Z, 5, k, lv > 1 ? 2 : 1, pool3)], sts = {}, tag = x => i + x;
        const bub = x => { const st = sts[x] = { seed: x.length }; return { ok: x === k, k: x, y: 2.4, build: p => p.at(0, 0, lv > 1 ? -2.1 : -2.6, 0, w => { w.part(0, .75, 0, q => q.at(0, 0, 0, 0, THING[x], .92), (g, t) => { g.position.y = .75 + act(g, t, x, tag(x)); g.visible = !st.pop; }); skin(w, 1.95, 1.95, st, .4); }) }; };
        await m.choose({ key: 'noise-' + k, skill: 'ph.be_tiengdong', at: D.id, label: `${Z[k][1].replace('!', '')} (${Z[k][3].replace('!', '')})`, gap: lv > 1 ? 5.8 : 7.4, options: ks.map(bub), shot: { dist: lv > 1 ? 18.5 : 16.5, y: 2.6 },
          ask: async again => { if (!i && !again) await m.say(T.box); await sound(k); await m.say([EN(Z[k][1]), T.what]); }, explain: async o => { await Promise.all([sound(o.k, tag(o.k)), m.say([EN(Z[o.k][2]), Z[o.k][3]])]); },
          after: async () => {                                              // nắp bật ra, vật thật nhảy khỏi bụng máy
            bum(3.6, 2.4, D); cam(0, -4.6, 2.8, 16, .33, D); ks.forEach(x => { if (sts[x].pop) return; sts[x].pop = 1; }); splash(P.x, 2, P.z - 2.6, 1.9); mac.open = 1; mac.hit = C.now; note(200, .3, 'square', .1, 700); const e = at(0, -4.4, D); await go(-3.8, -.6, D); P.yaw = 2.6;
            const th = m.prop(p => p.part(0, 0, 0, THING[k], (g, t) => { g.position.y = act(g, t, k, 'out'); }), mac.x, TOP + 1.2, mac.z, { s: .5, sr: 1.4 }); await Promise.all([th.move(e.x, 0, e.z, 800, 3), m.tween(800, u => th.g.scale.setScalar(.5 + u * .75))]); mac.open = 0; G.sfx('star'); await Promise.all([sound(k, 'out'), m.say([EN(Z[k][2]), Z[k][3]])]);
            const st = {}, sk = m.prop(p => skin(p, 1.5, 2.1, st, .33), e.x, 0, e.z, { shadow: false }); blub(); await m.nap(300); await Promise.all([th.move(e.x + 4, 13, e.z - 3, 1300), sk.move(e.x + 4, 13, e.z - 3, 1300)]); th.remove(); sk.remove();
          } });
      }
      wave.remove();

      // ================= dắt máy và Teddy về, máy phun bong bóng suốt dọc đường
      lock(); { const a = at(-2, 1, D), b = at(2, 1, D); await Promise.all([leap(mac, a.x, 0, a.z, 700, 2), leap(ted, b.x, 0, b.z, 700, 2)]); } boom(.6); free(); m.shot(null); bum(); line.push(mac, ted); await m.go('music', { say: T.back, icon: '🎵' }); line.length = 0; mac.walk = ted.walk = false; lock();
      { cam(0, -3, 2.6, 20, .42); const a = at(0, -9.4), b = at(-3.7, -7.6); await Promise.all([leap(mac, a.x, TOP, a.z, 800, 2.5), leap(ted, b.x, 0, b.z, 800, 2)]); boom(); mac.yaw = 0; ted.yaw = .15; mac.anim = 'dance'; ted.anim = 'cheer'; puff(12); }

      // ================= hồi 4: làm vỡ đúng loại bong bóng
      {
        const k = pick(Object.keys(B).filter(x => B[x][0] === lv - 1)), pics = Object.keys(IN), size = k === 'big' || k === 'small', same = pick(['star', 'heart', 'flower']), want = lv > 1 && !size ? 4 : 3, odd = size ? [k === 'big' ? 'small' : 'big'] : G.shuffle(pics.filter(x => x !== k && B[x][0] < lv && !(k === 'apple' && x === 'heart'))).slice(0, lv > 1 ? 2 : 1);
        const item = (x, i) => { const st = { seed: i * 1.3 }, r = x === 'big' ? 1.8 : x === 'small' ? .8 : 1.35, y0 = x === 'small' ? 1.3 : r + .35; return { ok: x === k, k: x, r, y0, y: y0 + .4, build: p => { p.part(0, y0, 0, q => q.at(0, 0, 0, 0, IN[size ? same : x], r * .72), (g, t) => { st.dy = sin(t * 1.9 + i) * .2; g.position.y = y0 + st.dy; g.rotation.x = -.45; g.rotation.z = sin(t * 1.5 + i) * .12; }); skin(p, y0, r, st, .6); } }; };
        // hai hàng so le, mỗi quả xê dịch chút ít: không bong bóng nào che nhau
        const flip = pick([-1, 1]), spots = [[-6, -4.6], [0, -4.6], [6, -4.6], [-8.6, .2], [-3, .2], [3.2, .2]].map(([x, z]) => at(flip * x + Math.random() * .8 - .4, z + Math.random() * .6 - .3)); if (want < 4 && !size) spots.splice(pick([0, 1, 2, 3, 4, 5]), 1);
        let n = 0; bum(3, 6.4); await m.collect({ spots, key: 'pop-' + k, skill: 'kn.be_tinhmat', label: `Pop the ${B[k][1]}`, items: [...Array(want).fill(k), ...Array(size ? 3 : 2).fill(0).map((_, i) => odd[i % odd.length])].map(item), ask: EN(`Pop the ${B[k][1]}!`), explain: o => EN(`That's ${B[o.k][2]}.`),
          found: async o => { splash(P.x, o.y0, P.z, o.r * 1.1); mac.hit = C.now; puff(2); await m.say(EN(NUM[++n] + '!')); }, after: EN(`You popped all the ${B[k][1]}!`) });
      }

      // ================= kết: bong bóng khổng lồ ôm trọn cả máy (hoặc Teddy), bay lên; con chạy tới làm vỡ
      lock(); bum(3.2, 3.4); cam(0, -4, 4.2, 21, .24); await go(0, 4.4); P.yaw = PI; const who = lv === 1 ? [mac] : lv === 2 ? [ted] : [mac, ted], xs = who.length > 1 ? [-3, 3] : [lv === 2 ? -4.4 : 0];
      await Promise.all(who.map((a, i) => { const q = at(xs[i], -3.6); a.anim = 'idle'; a.yaw = 0; return leap(a, q.x, 0, q.z, 800, 2.5); })); const caps = who.map((a, i) => ({ a, i, st: { seed: i }, r: a === mac ? 3 : 2.3, c: a === mac ? 2.35 : 1.5 })); caps.forEach(o => { o.p = m.prop(p => skin(p, 0, 1, o.st, .24), o.a.x, o.c, o.a.z, { shadow: false }); o.p.g.scale.setScalar(.05); });
      note(200, .9, 'triangle', .2, 700); await m.tween(900, u => caps.forEach(o => o.p.g.scale.setScalar(.05 + o.r * u))); who.forEach(a => { a.anim = a === mac ? 'kick' : 'shake'; }); const say = m.say(STUCK[lv]); say.catch(() => {}); const fly = t => caps.forEach(o => { if (o.st.pop) return; o.a.y = (o.h || 0) + sin(t * 1.8 + o.i) * .25; o.p.g.position.set(o.a.x, .14 + o.c + o.a.y, o.a.z); }); C.W.ticks.add(fly); m.clean(() => C.W.ticks.delete(fly)); await m.tween(1500, u => caps.forEach(o => { o.h = u * 2.1; })); await say;
      free(); await m.go(at(who.length > 1 ? 0 : xs[0], -.6), { icon: '👆', r: 2.6 }); lock(); P.yaw = PI; cam(0, -3, 3.6, 19, .26); P.anim = 'cheer'; C.jump(); await m.nap(350); const pops = m.say(T.pop); pops.catch(() => {});
      for (const o of caps) { o.st.pop = 1; splash(o.a.x, o.c + o.a.y, o.a.z, o.r * 1.1); boom(); const y = o.a.y; o.a.anim = 'idle'; o.a.up = 0; await m.tween(380, u => { o.a.y = y * (1 - u * u); }); o.a.y = 0; o.a.hit = C.now; boom(.8); for (const h of [1.3, .6]) await m.tween(380, u => { o.a.up = sin(u * PI) * h; }); o.a.up = 0; } C.W.ticks.delete(fly); await pops; caps.forEach(o => o.p.remove());

      // cả ban nhạc nhảy dưới cổng bong bóng; bé đội bong bóng ngôi sao
      const arch = at(0, -6), bow = m.prop(p => { for (let i = 0; i < 13; i++) { const a = PI * i / 12; p.ball(cos(a) * 10.4, sin(a) * 7.6 + .7, 0, .78, RAIN[i % 5], { seg: 12 }); p.ball(cos(a) * 10.4 - .28, sin(a) * 7.6 + 1.02, .62, .16, '#ffffff', { seg: 6, flat: 1 }); } }, arch.x, -11, arch.z, { shadow: false }); bum(3, 1.6); cam(0, -3, 3.4, 19.5, .27); const cq = at(-6.4, .4), tq = at(6, -1.6), mq = at(0, -5);
      const dance = [[mac, mq, 'dance'], [ted, tq, 'cheer']]; if (cat) m.npcTo('nmusic', cq.x, cq.z, 9).catch(() => {}); await Promise.all([bow.move(arch.x, 0, arch.z, 900), go(-2.4, 1.6), ...dance.map(([a, q]) => leap(a, q.x, 0, q.z, 800, 2))]); dance.forEach(([a, , k]) => { a.anim = k; a.yaw = 0; }); P.yaw = C.pal.yaw = 0; if (cat) cat.anim = 'cheer';
      m.carry({ build: p => { const st = {}; p.at(0, .75, 0, 0, q => q.part(0, 0, 0, w => w.at(0, 0, 0, 0, star, .75), (g, t) => { g.rotation.y = sin(t * 2) * .5; })); void st; p.ring(0, .75, 0, .95, .05, '#ff8fd6', { seg: 26 }); p.ball(-.5, 1.3, .3, .14, '#ffffff', { seg: 7, flat: 1 }); } });
      G.sfx('win'); P.anim = 'cheer'; C.pal.anim = 'cheer'; for (let i = 0; i < 8; i++) { boom(i % 4 ? .5 : .9); if (i % 2) strike([784, 988, 1175, 1568][i >> 1]); mac.hit = C.now; puff(2); await m.nap(420); } P.anim = 'idle'; C.pal.anim = null;
    },
    lines: () => [...Object.values(T), ...Object.values(STUCK), ...Object.values(V).flatMap(v => [EN(v[0]), EN(v[1]), v[2]]), ...[2, 3, 4, 5].map(n => EN(`${NUM[n]} beats!`)), ...[1, 2, 3, 4].map(n => EN(NUM[n] + '!')), ...Object.values(Z).flatMap(z => [EN(z[1]), EN(z[2]), z[3]]), ...Object.values(B).flatMap(b => [EN(`Pop the ${b[1]}!`), EN(`You popped all the ${b[1]}!`), EN(`That's ${b[2]}.`)])] });
})();

