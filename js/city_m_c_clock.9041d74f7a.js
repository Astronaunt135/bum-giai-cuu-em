// Nhiệm vụ "Người gác giờ" (thay bài Tháp Đồng Hồ, id clock): tháp ngủ nên cả phố ngủ quên. Bé là kim ngắn trên mặt đồng hồ khổng lồ, em là kim dài;
// rung chuông, gọi từng tiệm dậy đúng giờ (o'clock, half past), rồi tìm ra ai trốn trong cái gối biết chạy.
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, EN = C.EN, PI = Math.PI, INK = '#2b2140', BLUE = '#1f78d1', RED = '#e23d4f', GOLD = '#ffd23f', LILA = '#d8c5ff';
  const EW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const nx = h => h % 12 + 1, pv = h => (h + 10) % 12 + 1, rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], soft = p => { p.catch(() => {}); };
  // giờ: { h: 1..12, half }
  const same = (a, b) => a.h === b.h && !!a.half === !!b.half, voice = t => EN(t.half ? `half past ${EW[t.h]}` : `${EW[t.h]} o'clock`), txt = t => (t.half ? `half past ${t.h}` : `${t.h} o'clock`), key = t => t.h + (t.half ? 'r' : '');
  const HE = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11], HS = [1, 2, 3, 4, 7, 8, 9, 10, 11];            // tránh lúc hai kim chồng nhau

  // ---------- câu nguyên văn của bài cũ
  const P = {
    ask: 'Tháp đồng hồ đang chỉ mấy giờ?', askPic: 'Con nghe giờ rồi chọn đồng hồ đúng nhé.', teach: 'Kim ngắn chỉ giờ. Kim dài chỉ số mười hai là giờ đúng.', teachHalf: 'Bây giờ có thêm giờ rưỡi. Kim dài chỉ xuống số sáu là giờ rưỡi.',
    you: 'Con chọn', longO: 'Kim dài màu xanh chỉ số mười hai, là giờ đúng.', longH: 'Kim dài màu xanh chỉ số sáu, là giờ rưỡi.', itIs: 'Vậy đây là', youClock: 'Đồng hồ con chọn là', find: 'Mình cần tìm', again: 'Con nhìn hai kim rồi chọn lại nhé.',
  };
  const END = 'Tháp đồng hồ dậy rồi! Con đọc giờ giỏi lắm!';
  const shortAt = t => (t.half ? `Kim ngắn vừa đi qua số ${N[t.h]}, chưa tới số ${N[nx(t.h)]}.` : `Kim ngắn chỉ đúng số ${N[t.h]}.`), longAt = t => (t.half ? P.longH : P.longO);
  // câu đã thu ở bài khác
  const Q = {
    khi: 'Oáp! Thế nên cả phố buồn ngủ díp mắt.', kho: 'Khò khò... Khò khò...', chinh: 'Con chỉnh đồng hồ cho đúng nhé.', dangChi: 'Đồng hồ này đang chỉ', dau: 'Con xem đồng hồ đang đội trên đầu.', nua: 'Nửa giờ nữa là mấy giờ?', nua2: 'Nửa giờ thì kim dài đi nửa vòng, xuống tới số sáu.',
    ro: 'Con xếp đồng hồ vào rổ giờ đúng hoặc giờ rưỡi nhé. Con nhìn kim dài.', ruoi: 'Cùng một số thì giờ đúng tới trước giờ rưỡi.', van: 'Thêm cả giờ thì kim dài vẫn chỉ số sáu.', ve: 'Con đi theo chấm vàng nhé.', kinh: 'Kính coong! Chuông kêu hay quá!',
  };
  const now = t => `Bây giờ là ${N[t.h]} giờ${t.half ? ' rưỡi' : ''}.`, them = h => `Con đếm từ ${N[h]}, thêm một số nữa nhé.`, vi = h => `Con biết vì ${N[h]} thêm một là ${N[h + 1]}.`;
  // câu mới
  const T = {
    vai: 'Con làm người gác giờ nhé!', san: 'Đây là mặt đồng hồ khổng lồ của phố.', so: 'Con đi vào số nào, kim đỏ chỉ số ấy.',
    chuong: 'Con rung cái chuông ghi đúng giờ ấy nhé.', mat: 'Số trên tháp trốn đâu hết rồi! Con nhìn hai kim nhé.',
    tiem: 'Tới đúng giờ của mình thì tiệm mới thức dậy.', gui: 'Con mang tới tiệm ghi đúng giờ ấy nhé.', ba: 'Oáp! Bà ngủ quên mất rồi!', thu: 'Oáp! Bác đi phát thư đây!', tho: 'Oáp! Thỏ đi sửa xe đây!',
    goi: 'Ơ, cái gối biết chạy kìa!', mu: 'Gối kéo mũ ngủ xuống, tháp lại ngủ rồi!',
    dan: 'Đàn đồng hồ nhỏ chạy lung tung rồi!', tim: 'Con tìm hết các bạn chỉ giờ này nhé.', hang: 'Các bạn xếp hàng nhé, giờ sớm nhất đứng trước.', som: 'Vẫn còn bạn có giờ sớm hơn.',
    tich: 'Có tiếng tích tắc trong gối! Con lại xem nhé.', con1: 'Suỵt! Tớ là đồng hồ con đây.', con2: 'Mẹ tháp kêu boong cả ngày lẫn đêm.', con3: 'Tớ muốn mẹ được ngủ thêm một chút.',
    hen: 'Mình hẹn giờ này gọi mẹ dậy nhé.', hen3: 'Một giờ nữa mình gọi mẹ dậy nhé.', canh: 'Từ nay đêm nào tớ cũng canh giờ cho mẹ!',
  };
  const doi = s => `Con làm kim ngắn, ${s} làm kim dài nhé.`, xanh = s => `Ô xanh gọi ${s} đẩy kim dài.`;
  const story = (h, s) => [`Chào ${h}! Tháp đồng hồ đang ngủ.`, Q.khi, `${h} đọc đúng giờ để giúp ${s} gọi tháp dậy nhé.`, T.vai];

  // ---------- hình trên nhãn
  const face = (t, px = 128, o = {}) => {
    const st = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`; let s = `<circle r="100" fill="#fffdf4" stroke="${INK}" stroke-width="9"/>`;
    for (let h = 1; h <= 12; h++) { const a = h * PI / 6; s += `<text x="${(Math.sin(a) * 75).toFixed(1)}" y="${(-Math.cos(a) * 75 + 10).toFixed(1)}" text-anchor="middle" font-size="28" font-weight="900" fill="${INK}">${h}</text>`; }
    s += o.long ? '' : `<path transform="rotate(${t.h % 12 * 30 + (t.half ? 15 : 0)})" d="M-7 10V-22H-15L0 -44L15 -22H7V10Z" fill="${RED}" ${st}/>`;
    return `<svg viewBox="-106 -106 212 212" style="width:${px}px;height:${px}px;display:block">${s}<path transform="rotate(${t.half ? 180 : 0})" d="M-4.5 14V-44H-11L0 -62L11 -44H4.5V14Z" fill="${BLUE}" ${st}/><circle r="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></svg>`;
  };
  const line = (a, b) => `<span style="display:flex;flex-direction:column;align-items:center;line-height:1">${a}${b}</span>`, word = w => `<span style="font-size:32px">${w}</span>`;
  const sign = (t, big = 66) => { const n = `<span style="font-size:${big}px">${t.h}</span>`; return t.half ? line(word('half past'), n) : line(n, word("o'clock")); };
  const blue = up => `<svg viewBox="0 0 100 100" style="width:84px;height:84px;display:block"><circle cx="50" cy="50" r="46" fill="#fffdf4" stroke="${INK}" stroke-width="5"/><text x="50" y="${up ? 32 : 92}" text-anchor="middle" font-size="27" font-weight="900" fill="${INK}">${up ? 12 : 6}</text><path d="${up ? 'M44 76V56H34L50 36L66 56H56V76Z' : 'M44 22V44H34L50 64L66 44H56V22Z'}" fill="${BLUE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg>`;

  // ---------- vật 3D
  const TX = { r: 2.65, y: 7.1 };                                    // mặt đồng hồ trên tháp
  const towerBody = p => {
    p.box(0, 0, 0, 9.8, .3, 2, '#b79cf0'); p.soft(0, .2, 0, 6.6, 10, 1.7, LILA, { b: .3, top: '#efe4ff' });
    for (const s of [-1, 1]) { p.cyl(s * 3.9, .2, 0, .95, 8.4, '#b79cf0', { seg: 14 }); p.cone(s * 3.9, 8.5, 0, 1.3, 2.2, '#ff9f6b', { seg: 14 }); p.ball(s * 3.9, 10.75, 0, .2, GOLD, { seg: 7 }); for (let i = 0; i < 3; i++) { p.soft(s * 3.9, 1.5 + i * 2.3, .84, .95, 1.35, .24, '#fffaf0', { b: .1 }); p.soft(s * 3.9, 1.62 + i * 2.3, .92, .68, 1.1, .2, '#4a3f7a', { b: .08 }); } }
    p.ball(0, 9.9, 0, 3.6, '#ff7f8f', { seg: 20, sy: .8, sz: .3 }); p.box(0, 9.7, 0, 7.2, .4, 2.1, '#ff9fb0'); p.cyl(0, 12.7, 0, .09, .7, INK, { seg: 6 }); p.ball(0, 13.5, 0, .3, GOLD, { seg: 9 });
    for (const s of [-1, 1]) p.ball(s * 1.75, 10.75, .86, .3, '#ffc2cd', { seg: 8, sz: .3 });
    p.soft(0, .2, .84, 1.9, 2.6, .2, '#8a5a34', { b: .08 }); p.ball(.6, 1.5, 1, .12, GOLD, { seg: 6 });
    p.cyl(0, TX.y, .7, TX.r + .35, .3, '#7a5fc0', { rx: PI / 2, seg: 32 }); p.cyl(0, TX.y, .9, TX.r, .14, '#fffdf4', { rx: PI / 2, seg: 32, flat: 1 });
    for (let h = 1; h <= 12; h++) { const a = h * PI / 6; p.box(Math.sin(a) * 2.48, TX.y + Math.cos(a) * 2.48 - .11, 1.04, .11, .22, .04, INK, { flat: 1 }); }
  };
  const towerNums = p => { for (let h = 1; h <= 12; h++) { const a = h * PI / 6; p.sign(Math.sin(a) * 2, Math.cos(a) * 2 - .46, 0, String(h), { w: .92, h: .92, bg: 'none', board: false }); } };
  const eyes = k => p => { for (const s of [-1, 1]) { if (!k) p.box(s * .85, 11, 0, .75, .1, .08, INK); else { p.ball(s * .85, 11.1, 0, .46, '#ffffff', { seg: 12, sz: .35, sy: k === 1 ? .55 : 1 }); p.ball(s * .85, 11.08, .15, .22, INK, { seg: 9, sz: .4 }); p.ball(s * .85 + .08, 11.18, .23, .07, '#ffffff', { seg: 5 }); } } if (k === 2) p.ball(0, 10.45, 0, .34, '#8c2f45', { seg: 10, sz: .3, sy: .7 }); else p.box(0, 10.45, 0, .4, .09, .08, INK); };
  const cap = p => { p.cyl(0, 0, 0, 1.75, .5, '#ffffff', { seg: 16 }); p.cone(0, .4, 0, 1.6, 1.9, '#6c8cf0', { seg: 16 }); p.cone(.95, 1.35, .1, .7, 1.9, '#6c8cf0', { seg: 12, rz: -1.9 }); p.ball(2.65, .75, .1, .42, '#ffffff', { seg: 9 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; p.ball(Math.sin(a) * 1.15, .95, Math.cos(a) * 1.15, .16, GOLD, { seg: 6 }); } };
  // kim: chỉ lên trên (y), tâm ở gốc
  const hand = (L, w, c) => p => { p.box(0, -.35 * w, 0, w * .42, L - w * .95 + .35 * w, .12, c, { flat: 1 }); p.roof(0, L - w, 0, w, w, .12, c, { flat: 1 }); };
  const R = 7.3, RN = 6.3;                                           // mặt đồng hồ dưới sân
  const dial = p => {
    p.cyl(0, 0, 0, R + .45, .05, '#7a5fc0', { seg: 44, flat: 1 }); p.cyl(0, .01, 0, R, .07, '#fffdf4', { seg: 44, flat: 1 }); p.cyl(0, .02, 0, 4.9, .07, '#ffeec2', { seg: 40, flat: 1 });
    for (let h = 1; h <= 12; h++) { const a = h * PI / 6, x = Math.sin(a), z = -Math.cos(a); p.cyl(x * RN, .03, z * RN, .98, .07, ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c'][h % 4], { seg: 18, flat: 1 }); p.sign(x * RN, .125, z * RN + .82, String(h), { w: 1.64, h: 1.64, bg: 'none', board: false, rx: -PI / 2 }); }
  };
  const flat = f => p => { p.at(0, 0, 0, 0, q => { const T3 = window.THREE, old = q.M; q.M = old.clone().multiply(new T3.Matrix4().makeRotationX(-PI / 2)); f(q); q.M = old; }); };
  const bell = p => { p.cyl(0, .1, 0, .95, .3, '#ffb800', { seg: 16 }); p.cyl(0, .35, 0, .8, 1.05, GOLD, { r2: .46, seg: 16 }); p.ball(0, 1.4, 0, .47, GOLD, { seg: 12 }); p.ball(0, .1, 0, .26, INK, { seg: 8 }); p.ring(0, 1.98, 0, .2, .07, '#ff6b5e', { seg: 12 }); };
  // bạn đồng hồ nhỏ có tay chân; k: 0 ngủ, 1 thức
  const pal = (c, k = 1, baby) => p => {
    for (const s of [-1, 1]) { p.cyl(s * .42, 0, 0, .1, .5, INK, { seg: 5 }); p.ball(s * .45, .12, .14, .25, '#ff6b5e', { seg: 5, sy: .6, sz: 1.4 }); p.ball(s * .55, 2.35, -.02, .36, GOLD, { seg: 8, sy: .8 }); p.ball(s * 1.12, 1.25, .1, .2, c, { seg: 5 }); }
    p.cyl(0, 1.35, -.34, 1.08, .62, c, { rx: PI / 2, seg: 20 }); p.cyl(0, 1.35, .2, .88, .12, '#fffdf4', { rx: PI / 2, seg: 20, flat: 1 });
    for (const s of [-1, 1]) { if (k) { p.ball(s * .34, 1.5, .34, .17, INK, { seg: 7, sz: .4 }); p.box(s * .34 + .05, 1.54, .4, .07, .08, .03, '#ffffff', { flat: 1 }); } else p.box(s * .34, 1.47, .34, .32, .06, .05, INK); p.cyl(s * .58, 1.2, .31, .14, .02, '#ff9fb2', { rx: PI / 2, seg: 8, flat: 1 }); }
    p.ball(0, 1.12, .33, k ? .17 : .09, '#a8434f', { seg: 6, sz: .3, sy: k ? .7 : 1 });
    if (baby) { for (const s of [-1, 1]) p.cone(s * .2, 2.62, .1, .2, .42, '#ff6b9a', { seg: 8, rz: s * PI / 2 }); p.ball(0, 2.62, .12, .13, '#ffd1e0', { seg: 7 }); } else p.cyl(0, 2.35, 0, .07, .3, INK, { seg: 5 });
  };
  const pillow = (c = '#9fd0ff', mu) => p => {
    for (const s of [-1, 1]) { p.box(s * .5, 0, 0, .18, .6, .18, INK); p.ball(s * .53, .12, .14, .26, '#ff6b5e', { seg: 5, sy: .6, sz: 1.4 }); }
    p.ball(0, 1.45, 0, 1.4, c, { seg: 12, sy: .72, sz: .55 }); for (const a of [-1, 1]) for (const b of [-1, 1]) { p.ball(a * 1.08, 1.45 + b * .62, 0, .48, c, { seg: 7, sz: .7 }); if (!mu || b < 0) p.cone(a * 1.36, 1.45 + b * .9, 0, .2, .5, GOLD, { seg: 6, rz: -a * (b > 0 ? 1 : 3) * PI / 4 }); }
    if (!mu) for (const s of [-1, 1]) p.ball(s * .85, 1.95, .53, .16, '#ffffff', { seg: 5, sz: .4 });
    for (const s of [-1, 1]) { p.ball(s * .36, 1.62, .7, .27, '#ffffff', { seg: 7, sz: .5 }); p.ball(s * .36 + (mu ? .06 : 0), 1.6, .82, .13, INK, { seg: 5, sz: .5 }); }
    p.ball(0, 1.16, .74, .27, '#a8434f', { seg: 5, sz: .3, sy: .55 }); if (mu) { p.cone(.25, 2.2, 0, .72, 1.05, '#ffd97a', { seg: 9, rz: -.45 }); p.ball(.72, 3.12, 0, .2, '#ff6b9a', { seg: 5 }); p.box(.06, .98, .77, .17, .16, .06, '#ff7f9f'); }
  };
  const hai = p => { p.at(0, 0, .32, 0, pal(COL[3], 1)); p.at(0, 0, -.32, PI, pal(COL[3], 1)); };      // đội trên đầu: hai mặt đều là đồng hồ
  const basket = c => p => p.at(0, 0, -1.7, 0, q => { q.cyl(0, 0, 0, 1.1, 1.1, c, { r2: 1.5, seg: 16 }); q.ring(0, 1.1, 0, 1.45, .16, '#fffaf0', { rx: PI / 2, seg: 18 }); });
  const COL = ['#ff8a7a', '#6cb8ff', '#7ed957', '#b48cff', '#ff9f43', '#ff8fc0'];

  let hien = false;                                                  // gối đã lộ ra đồng hồ con chưa
  const quai = p => (hien ? pillow('#ffb3d1', true) : pillow())(p);

  async function steps(m, lv) {
    hien = false;
    const B = C.blocks.plaza, X = B.x, Z = B.z, DZ = Z + 8, L1 = lv === 1, sib = m.s, P0 = C.player, open = () => { while (P0.frozen) C.freeze(false); }, quest = [5, 6, 6][lv - 1];
    const e = G.shuffle(HE).map(h => ({ h })), f = G.shuffle(HS).map(h => ({ h, half: true })), nextE = () => e.pop(), nextF = () => f.pop();

    // ---------- trời lờ mờ, sáng dần theo từng việc xong
    let gone = false, dusk = 0; const D = C.DAY, ca = new window.THREE.Color(), cb = new window.THREE.Color(), mix = (a, b, k) => '#' + ca.set(a).lerp(cb.set(b), k).getHexString();
    const sky = k => { if (gone) return; dusk = k; C.sky(k > .01 ? { bg: mix(D.bg, '#8d92dd', k), fog: mix(D.fog, '#a79ae0', k), sun: mix(D.sun, '#ffc9d8', k), hemi: mix(D.hemi, '#c9c4ff', k), sunI: D.sunI * (1 - .4 * k), hemiI: D.hemiI * (1 - .3 * k) } : D); }, skyTo = (k, ms) => { const a = dusk; return m.tween(ms, u => sky(a + (k - a) * u)); };
    m.clean(() => { C.sky(D); gone = true; });

    // ---------- cả phố ngủ
    const doze = (v, t) => { v.J.head.rotation.x = .5 + Math.sin(t * 1.6) * .08; v.J.head.rotation.z = .22; v.J.armL.rotation.z = .1; v.J.armR.rotation.z = -.1; };
    const giver = C.who('thitruong'), folk = C.W.npcs.filter(n => n !== giver && n.anim === 'idle'); folk.forEach(n => { n.anim = doze; });

    // ---------- tháp: thân, số, kim, mắt, mũ, đèn cửa sổ (mọi mảnh nằm trong thân nên nhún cùng nhau)
    const wall = C._clockWall || (C._clockWall = { x0: X - 4.9, x1: X + 4.9, z0: Z - 2, z1: Z - .1, off: true }); if (!wall.in) { wall.in = true; C.addSolid(wall); } wall.off = false; C.unbake(); m.clean(() => { wall.off = true; C.unbake(); });
    const tw = m.prop(towerBody, X, 0, Z - 1.05, { shadow: false }), root = tw.g, bit = (f0, x, y, z) => { const o = m.prop(f0, 0, 0, 0, { shadow: false }); root.add(o.g); o.g.position.set(x, y, z); return o; };
    const nums = bit(towerNums, 0, TX.y, 1.07), tS = bit(hand(1.5, .72, RED), 0, TX.y, 1.16), tL = bit(hand(2.2, .5, BLUE), 0, TX.y, 1.3); bit(p => p.ball(0, 0, 0, .24, GOLD, { seg: 10, sz: .5 }), 0, TX.y, 1.42);
    const ey = [0, 1, 2].map(k => bit(eyes(k), 0, 0, 1.02)), hat = bit(cap, 0, 12.2, 0), zz = m.label('<div class="CT-c item bare" style="font-size:80px">💤</div>', { x: X + 3.4, y: 14.4, z: Z - 1 }, { far: 300, max: 1 });
    let lit = 0, asleep = true; const look = k => ey.forEach((o, i) => { o.g.visible = i === k; }); look(0);
    const setT = t => { tS.g.rotation.z = -(t.h % 12 * 30 + (t.half ? 15 : 0)) * PI / 180; tL.g.rotation.z = t.half ? PI : 0; }; setT({ h: 10 });
    const puff = t => { root.scale.y = asleep ? 1 + Math.sin(t * 2) * .014 : 1; }; C.W.ticks.add(puff); m.clean(() => C.W.ticks.delete(puff));
    const WIN = [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]]; const glow = bitN => { const [s, i] = WIN[bitN]; const o = bit(p => { p.soft(0, 0, 0, .74, 1.16, .2, '#ffe36b', { b: .08, top: '#fff6b8' }); p.box(0, 0, .1, .07, 1.16, .04, INK); p.box(0, .55, .1, .74, .07, .04, INK); }, s * 3.9, 1.6 + i * 2.3, 1); return o; };
    const jump = async n => { for (let i = 0; i < n; i++) await m.tween(300, k => { root.position.y = .14 + Math.sin(k * PI) * .6; }); };
    const mood = k => { look(k); asleep = !k; zz.hide = !!k; };
    const step = () => { if (lit < 6) glow(lit++); G.sfx('star'); soft(skyTo(Math.max(.12, 1 - lit / (quest + .6)), 900)); mood(lit * 2 >= quest ? 1 : 0); };
    // làm nổi một kim khi giảng
    const pulse = async (hs, says) => { let on = true; const k = t => hs.forEach(h => { if (h) h.g.scale.set(on ? 1.35 + Math.sin(t * 9) * .3 : 1, on ? 1.08 : 1, on ? 1.35 + Math.sin(t * 9) * .3 : 1); }); C.W.ticks.add(k); try { await m.say(says); } finally { on = false; k(0); C.W.ticks.delete(k); } };

    // ---------- mặt đồng hồ dưới sân: bé là kim ngắn, em là kim dài
    const dg = m.prop(dial, X, 0, DZ, { shadow: false }), hS = m.prop(flat(hand(4.4, 1.5, RED)), X, .2, DZ, { shadow: false }), hL = m.prop(flat(hand(5.2, 1, BLUE)), X, .32, DZ, { shadow: false }), hub = m.prop(p => p.cyl(0, 0, 0, .5, .5, GOLD, { seg: 16 }), X, .1, DZ, { shadow: false }), hit = m.prop(p => p.ring(0, .22, 0, 1.12, .13, GOLD, { rx: PI / 2, seg: 22 }), X, 0, DZ, { shadow: false }), DI = [dg, hS, hL, hub]; [...DI, hit].forEach(o => { o.g.visible = false; });
    const on = { h: 3, half: false }; let aS = 0, aL = 0, using = false, side = 0, hop = 0; const at6 = v => ({ x: X, z: DZ + (v ? R + 2.2 : -R - .55) }), near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;
    const turnBean = v => { on.half = v; side = v ? 1 : -1; C.pal.spot = { x: X + side * (R + .4), z: DZ }; };   // em chạy vòng theo mép đồng hồ, kim dài quay theo em
    const spin = (t, dt) => {
      if (!using) return; const pl = C.pal, k = 1 - Math.exp(-dt * 7), to = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
      if (side && near(pl, { x: X + side * (R + .4), z: DZ }, 1.6)) { side = 0; C.pal.spot = at6(on.half); } const goal = on.half ? PI : 0, r = Math.hypot(pl.x - X, pl.z - DZ);
      aL = to(aL, !C.auto && r > 5 && r < 10 && !near(pl, at6(on.half), 1.2) ? Math.atan2(pl.x - X, DZ - pl.z) : goal); aS = to(aS, (on.h % 12 * 30 + (on.half ? 15 : 0)) * PI / 180); hS.g.rotation.y = -aS; hL.g.rotation.y = -aL;
      if (hop > 0) { hop = Math.max(0, hop - dt * 1.4); hit.g.scale.setScalar(1 + hop * .5); hit.g.position.y = .14 + hop * .5; }
    }; C.W.ticks.add(spin); m.clean(() => C.W.ticks.delete(spin));
    const goTo = h => { on.h = h; const a = h * PI / 6; hit.g.position.x = X + Math.sin(a) * RN; hit.g.position.z = DZ - Math.cos(a) * RN; hit.g.visible = true; hop = 1; };
    const setD = (t, run = true) => { on.h = t.h; hit.g.visible = false; if (!!on.half !== !!t.half) { if (run) turnBean(!!t.half); else on.half = !!t.half; } };
    const spread = async v => { if (!v) hit.g.visible = false; else DI.forEach(o => { o.g.visible = true; }); using = v || using; await m.tween(700, u => { const s = Math.max(.01, v ? u : 1 - u); dg.g.scale.set(s, 1, s); [hS, hL, hub].forEach(o => { o.g.scale.setScalar(s); }); }); if (!v) { DI.forEach(o => { o.g.visible = false; }); hit.g.visible = false; using = false; } };

    // q: { key, label, goal, from, ask, why(r), brief, after }. free: bé tự gọi em đổi kim dài
    const setClock = async q => {                                    // xong thì bé vẫn đang khoá, máy quay đứng yên cho cảnh kế tiếp
      setD(q.from, false); aL = on.half ? PI : 0; aS = q.from.h * PI / 6; side = 0; if (!dg.g.visible) { G.sfx('pop'); soft(spread(true)); }
      const r = await m.make({ key: q.key, label: q.label, at: 'plaza', shot: { y: .6, z: .9, dist: 26, pitch: .88 }, okAt: [10.6, 3.6],
        build: a => {
          C.pal.spot = at6(on.half);
          for (let h = 1; h <= 12; h++) { const g = h * PI / 6, s = a.pad(Math.sin(g) * RN, -Math.cos(g) * RN, '', () => goTo(h), { pad: false, y: .05, r: 1.25 }); C.unshadow(s.pad.g); }
          if (q.free) { a.pad(-10.6, -.6, blue(true), () => turnBean(false), { color: '#8fc6ff', y: 1.7 }); a.pad(-10.6, 4.6, blue(false), () => turnBean(true), { color: '#8fc6ff', y: 1.7 }); }
        },
        check: () => same(on, q.goal) || { h: on.h, half: on.half }, reset: () => setD(q.from), wrong: () => setD({ h: q.goal.h === 1 ? 2 : q.goal.h - 1, half: q.goal.half }),
        solve: async fast => { if (!!on.half !== !!q.goal.half) { turnBean(!!q.goal.half); if (!fast) await m.nap(2000); } goTo(q.goal.h); if (!fast) await m.nap(1300); },
        ask: q.ask, explain: r => q.why(r), brief: r => (q.brief || q.why)(r),
        after: async () => { await q.after(); } });
      C.freeze(true); m.shot({ x: X, z: DZ + .9, y: .6, yaw: 0, dist: 26, pitch: .88 }); await spread(false); return r;
    };
    const fix = goal => r => m.say([Q.dangChi, voice(r), P.find, voice(goal), ...(!!r.half !== !!goal.half ? [longAt(goal)] : []), ...(r.h !== goal.h ? [shortAt(goal)] : [])]);
    const other = h => { const o = HE.filter(x => Math.abs(x - h) > 1); return pick(o); };
    const boong = async () => { m.shot({ x: X, z: Z + 1, y: 6.2, yaw: 0, dist: 24, pitch: .2 }); step(); await jump(2); await m.nap(500); };

    // ========== MỞ: tháp ngáy khò, mặt đồng hồ trải ra sân
    C.freeze(true); soft(skyTo(1, 1200)); m.shot({ x: X, z: Z, y: 6.8, yaw: 0, dist: 22, pitch: .14 }); await m.say(Q.kho); await m.nap(500);
    C.pal.spot = { x: X + 3, z: DZ + 5 }; soft(m.walk(X, DZ + 4.4)); m.shot({ x: X, z: DZ + .9, y: .6, yaw: 0, dist: 26, pitch: .88 }); G.sfx('pop'); setD({ h: 12 }, false); aS = aL = 0; soft(spread(true)); await m.say([T.san, doi(sib)]); open();

    // ========== 1. LÀM KIM ĐỒNG HỒ
    if (lv < 3) {
      const goal = L1 ? nextE() : nextF(); await setClock({ key: `dung-${key(goal)}`, label: `Đi trên đồng hồ: ${txt(goal)}`, goal, from: { h: other(goal.h) }, free: !L1, ask: a => m.say([...(a ? [] : [T.so, ...(L1 ? [] : [xanh(sib)])]), Q.chinh, voice(goal)]), why: fix(goal), after: () => m.say(L1 ? [P.itIs, voice(goal), P.teach] : [P.itIs, voice(goal), longAt(goal)]) });
    } else {
      const a = { h: pick(HS) }, goal = { h: a.h, half: true }; await setClock({ key: `nua-${a.h}`, label: `${txt(a)}, nửa giờ nữa`, goal, from: a, free: true, ask: r => m.say([...(r ? [] : [T.so, xanh(sib)]), now(a), Q.nua, Q.chinh]), why: r => m.say([Q.dangChi, voice(r), now(a), Q.nua2, ...(r.h !== goal.h ? [shortAt(goal)] : [])]), brief: r => m.say([Q.dangChi, voice(r), Q.nua2, shortAt(goal)]), after: () => m.say([P.itIs, voice(goal), Q.nua2]) });
    }
    C.freeze(true); await boong(); open();

    // ========== 2. RUNG CHUÔNG: đọc giờ trên tháp, tới đúng cái chuông ghi giờ ấy
    {
      const t = lv === 1 ? nextE() : lv === 2 ? nextF() : pick([nextE(), nextF()]), n1 = pick([nx(t.h), pv(t.h)].filter(h => h !== 12 && h !== 6 && h !== t.h));
      const opts = [t, ...(L1 ? [{ h: 12 }, { h: n1 }] : t.half ? [{ h: n1, half: true }, { h: t.h }] : [{ h: t.h, half: true }, { h: n1 }])]; setT(t); if (lv === 3) nums.g.visible = false;
      await m.choose({ key: `doc-${key(t)}${lv === 3 ? '-khongso' : ''}`, label: `Xem tháp: ${txt(t)}`, at: 'plaza', shot: { x: X, z: Z + 7, y: 5.2, dist: 25, pitch: .24 },
        options: opts.map((x, i) => ({ ok: i === 0, t: x, html: sign(x), y: 2.7, build: p => p.at(0, 0, -1.7, 0, bell, .95) })), ask: a => m.say([...(lv === 3 && !a ? [T.mat] : []), P.ask, ...(a ? [] : [T.chuong])]), reask: P.again,
        explain: async o => { await m.say([P.you, voice(o.t)]); if (!!o.t.half !== !!t.half) await pulse([tL], longAt(t)); await pulse([tS], shortAt(t)); }, brief: async o => { await m.say([P.you, voice(o.t)]); await pulse([tL], longAt(t)); await pulse([tS], shortAt(t)); await m.say([P.itIs, voice(t)]); },
        after: async () => { nums.g.visible = true; m.shot({ x: X, z: Z + 2, y: 6.4, yaw: 0, dist: 23, pitch: .18 }); step(); soft(jump(2)); await m.say([voice(t), Q.kinh]); } });
    }

    // ========== 3. GỌI CÁC TIỆM DẬY: mang chuông tới tiệm có đồng hồ đúng giờ (ngoài phố)
    {
      const SH = [['nhome', 4.4, 4.8, T.ba], ['ngarage', 4.4, 4.8, T.tho], ['npost', 4.4, 2.4, T.thu]].slice(0, L1 ? 2 : 3), h = pick([2, 3, 8, 9]);
      const ts = L1 ? [nextE(), nextE()] : lv === 2 ? G.shuffle([{ h }, { h, half: true }, nextE()].map((t, i) => (i === 2 && t.h === h ? { h: h + 2 } : t))) : G.shuffle([{ h }, { h, half: true }, { h: h - 1, half: true }]);
      const shops = SH.map(([id, dx, dz, say], i) => { const n = C.who(id), x = n.home.x + dx, z = n.home.z + dz; return { id, n, x, z, say, t: ts[i], cx: x + 3.4, cz: z - 2.4, off: m.prop(pal(COL[i], 0), x + 3.4, 0, z - 2.4), lab: m.label(`<div class="CT-c item">${lv === 3 ? sign(ts[i]) : face(ts[i], 140)}</div>`, { x: x + 3.4, y: 3.2, z: z - 2.4 }, { far: 42, min: .55, max: 1.1 }), on: null, i, zz: m.label('<div class="CT-c item bare" style="font-size:64px">💤</div>', () => ({ x: n.x, y: 4.2, z: n.z }), { far: 60 }) }; });
      const tour = async () => { for (const s of shops) { if (s.on) continue; m.shot({ x: s.x, z: s.z - 1, y: 2.8, yaw: 0, dist: 14, pitch: .3 }); await m.nap(1900); } m.shot(null); };
      // biển chỉ đường: mặt đồng hồ của từng tiệm lơ lửng quanh bé, về phía tiệm ấy; chạm vào thì bé đi tới đó
      for (const s of shops) {
        const card = G.el('button', 'CT-c item', line(lv === 3 ? sign(s.t, 40) : face(s.t, 82), `<span style="font-size:30px">${C.blocks[s.n.def.block].icon}</span>`)); card.style.pointerEvents = 'auto'; card.setAttribute('aria-label', C.blocks[s.n.def.block].name);
        card.onclick = () => { if (P0.frozen || s.on) return; G.sfx('tap'); C.trailTo(s); C.walkTo(s.x, s.z, { near: .5 }); };
        s.a = null; s.tag = m.label(card, () => { if (P0.frozen || !xa(s)) return null; const [a, r] = s.goal || huong(s); s.a = s.a == null ? a : s.a + Math.atan2(Math.sin(a - s.a), Math.cos(a - s.a)) * .16; s.r = (s.r || 4.4) + (r - (s.r || 4.4)) * .16; return { x: P0.x + Math.sin(s.a) * s.r, y: .5, z: P0.z + Math.cos(s.a) * s.r }; }, { ref: 15, min: .7, max: 1 });
      }
      // năm lần một giây: xoay biển ra khỏi người bé, nhãn tiệm và các biển khác (tính trên màn hình)
      const xa = s => !s.on && Math.hypot(s.x - P0.x, s.z - P0.z) >= 15, huong = s => [Math.atan2(s.x - P0.x, s.z - P0.z), 4.4], V = new window.THREE.Vector3(), px = (x, y, z) => { V.set(x, y, z).project(C.cam); return [(V.x + 1) * innerWidth / 2, (1 - V.y) * innerHeight / 2, V.z]; };
      let next = 0; const tach = t => {
        if (t < next || P0.frozen) return; next = t + .2; const [cx, cy] = px(P0.x, 0, P0.z), [, ct] = px(P0.x, 6.4, P0.z), box = [[cx - 72, ct, cx + 72, cy + 6]];
        for (const s of shops) if (!s.on) { const [x, y, z] = px(s.cx, 3.2, s.cz); if (z < 1) box.push([x - 85, y - 165, x + 85, y]); }
        for (const s of shops) { if (!xa(s)) { s.goal = null; continue; } const [a0] = huong(s); let best = null, cost = 99;
          for (let k = -11; k <= 11; k++) for (const r of [4.4, 6]) { const a = a0 + k * PI / 12, c = Math.abs(k) + (r > 5 ? 1.5 : 0) + (s.goal ? Math.abs(Math.atan2(Math.sin(a - s.goal[0]), Math.cos(a - s.goal[0]))) * 1.2 : 0); if (c >= cost) continue; const [x, y] = px(P0.x + Math.sin(a) * r, .5, P0.z + Math.cos(a) * r), w = lv === 3 ? 84 : 62, b = [x - w, y - 136, x + w, y + 4]; if (b[1] < 110 || b[3] > innerHeight - 8 || b[0] < 90 || b[2] > innerWidth - 8 || box.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) continue; best = [a, r, b]; cost = c; }
          s.goal = best || huong(s); if (best) box.push(best[2]); }
      }; C.W.ticks.add(tach); m.clean(() => C.W.ticks.delete(tach));
      let first = true;
      await m.sort({ key: 'goi-' + ts.map(key).join('-'), label: 'Gọi tiệm dậy: ' + ts.map(txt).join(', '), bins: shops.map(s => ({ id: s.id, s, at: { x: s.x, z: s.z } })),
        items: shops.map(s => ({ bin: s.id, t: s.t, s, build: lv === 3 ? hai : bell, html: lv === 3 ? face(s.t, 118) : sign(s.t, 50) })),
        ask: async again => { if (!again) { await Promise.all([m.say([T.tiem, lv === 3 ? T.gui : P.askPic]), tour()]); } else await tour(); },
        show: async it => { if (first) { first = false; m.shot(null); } await m.say(lv === 3 ? Q.dau : voice(it.t)); },
        explain: (it, o) => m.say([P.youClock, voice(o.s.t), P.find, voice(it.t), ...(!!o.s.t.half !== !!it.t.half ? [longAt(it.t)] : []), ...(o.s.t.h !== it.t.h ? [shortAt(it.t)] : [])]), brief: (it, o) => m.say([P.youClock, voice(o.s.t), P.find, voice(it.t), shortAt(it.t)]),
        placed: async it => { const s = it.s; m.carry(null); m.shot({ x: s.x - .4, z: s.z - 1.2, y: 2.4, yaw: 0, dist: 12.5, pitch: .26 }); await m.nap(500); s.off.remove(); s.zz.remove(); s.on = m.prop(pal(COL[s.i], 1), s.cx, 0, s.cz); G.sfx('correct'); s.n.anim = 'cheer'; soft((async () => { for (let k = 0; k < 4; k++) await m.tween(260, u => { s.on.g.position.y = .14 + Math.sin(u * PI) * .7; }); })()); await m.say(s.say, s.id); s.n.anim = 'idle'; s.lab.remove(); s.tag.remove(); m.shot(null); } });
      await m.go({ x: X, z: Z + 9 }, { say: Q.ve, icon: '🕰️' });
    }

    // ========== GIỮA TRUYỆN: cái gối biết chạy kéo mũ ngủ xuống
    const run = async (o, pts) => { for (const [x, y, z, ms, arc] of pts) { const x0 = o.x, z0 = o.z, y0 = o.y0; await m.tween(ms, u => { const n = Math.max(1, Math.round(ms / 280)); o.g.position.set(x0 + (x - x0) * u, y0 + (y + .14 - y0) * u + (arc ? Math.sin(u * PI) * arc : Math.abs(Math.sin(u * PI * n)) * .45), z0 + (z - z0) * u); o.g.rotation.z = arc ? 0 : Math.sin(u * PI * n) * .16; }); o.x = x; o.z = z; o.y0 = y + .14; o.g.rotation.z = 0; } };
    C.freeze(true); step(); m.shot({ x: X, z: Z + 2, y: 7.2, yaw: 0, dist: 27, pitch: .2 }); C.pal.spot = { x: X + 3, z: DZ + 2.6 }; soft(m.walk(X + .5, DZ + 2.4)); const go = m.prop(pillow(), X - 13, 0, Z + 2.6);
    await Promise.all([run(go, [[X - 5, 0, Z + 2, 1500]]), m.say(T.goi)]); await run(go, [[X - 1.2, 12.6, Z - .9, 1000, 3]]); soft(m.tween(500, u => { hat.g.position.y = 12.2 - u * .75; hat.g.position.z = u * .5; })); mood(0); await Promise.all([m.say(T.mu), run(go, [[X - 1.2, 12.6, Z - .9, 1300]])]); await run(go, [[X + 6, 0, Z + 1.4, 900, 2], [X + 16, 0, Z - .6, 1200]]); go.g.visible = false; hat.g.position.set(0, 12.2, 0); open();

    // ========== 4. mức 1: xếp đồng hồ vào rổ giờ đúng, giờ rưỡi. mức 2, 3: tìm các bạn chỉ đúng giờ
    if (L1) {
      const l = [nextE(), nextE(), nextF(), nextF()]; await m.sort({ key: 'ro-' + l.map(key).join('-'), label: "O'clock hay half past", at: 'plaza', gap: 10.4, bins: [{ id: 'o', html: line(face({}, 108, { long: 1 }), word("o'clock")), build: basket('#ffd97a') }, { id: 'h', html: line(face({ half: 1 }, 108, { long: 1 }), word('half past')), build: basket('#8fd3ff') }],
        items: l.map((t, i) => ({ t, bin: t.half ? 'h' : 'o', html: face(t, 122), build: pal(COL[i], 1) })), ask: a => m.say(a ? [Q.ro] : [P.teachHalf, Q.ro]), placed: it => m.say(voice(it.t)), explain: it => m.say([longAt(it.t), P.itIs, voice(it.t)]), reask: P.again });
    } else {
      const t = lv === 2 ? nextE() : nextF(), a = nx(t.h) === 12 ? pv(t.h) : nx(t.h), b = nx(t.h) === 12 ? pv(pv(t.h)) : pv(t.h) === 12 ? nx(nx(t.h)) : pv(t.h);
      const l = [[t, 0], [t, 1], ...(lv === 2 ? [[{ h: t.h, half: true }, 0], [{ h: a }, 1], [{ h: b }, 0]] : [[{ h: t.h }, 0], [{ h: a, half: true }, 0], [{ h: b, half: true }, 1], [{ h: t.h }, 1]])]; let k = 0;
      await m.collect({ key: `tim-${key(t)}`, label: `Tìm mọi bạn chỉ ${txt(t)}`, at: 'plaza', shot: { x: X, z: DZ, y: 1.8, yaw: 0, dist: 25, pitch: .72 }, items: l.map(([x, w], i) => ({ ok: same(x, t), t: x, html: w ? sign(x, 54) : face(x, 116), y: 3.3, build: p => p.at(0, 0, -1.3, 0, q => { q.cyl(0, -.1, .1, 1, .03, '#cfae90', { seg: 16, flat: 1 }); pal(COL[i % 6], 1)(q); }) })), spots: G.shuffle([[-9.8, -3.6], [-3.3, -4], [3.3, -4], [9.8, -3.6], [-5, 3.9], [5, 3.9]]).slice(0, l.length).map(([x, z]) => ({ x: X + x, z: DZ + z })),
        ask: r => { C.W.pads.forEach(s => C.unshadow(s.pad.g)); return m.say([...(r ? [] : [T.dan]), T.tim, voice(t)]); }, explain: o => m.say([Q.dangChi, voice(o.t), P.find, voice(t), !!o.t.half !== !!t.half ? longAt(t) : shortAt(t)]),
        found: async () => { const i = k++; const o = m.prop(pal(COL[i], 1), P0.x, 0, P0.z - 1.3, { shadow: false }), x = i % 2 ? 4.2 : -4.2; soft(o.move(X + x, 9.9, Z - .75, 1100, 3).then(() => { root.add(o.g); o.g.position.set(x, 9.9, .3); })); await m.say(voice(t)); } });
    }
    C.freeze(true); await boong(); open();

    // ========== 5. mức 2, 3: xếp hàng từ giờ sớm nhất
    if (lv > 1) {
      const h = pick([1, 2, 7, 8]), l = (lv === 2 ? pick([[0, 1, 3], [1, 2, 4], [0, 2, 3]]) : pick([[0, 1, 2, 3], [1, 2, 3, 5]])).map(i => ({ h: h + (i >> 1), half: i % 2 === 1 }));
      await m.order({ key: 'hang-' + l.map(key).join('-'), label: 'Từ giờ sớm nhất: ' + l.map(txt).join(', '), at: 'plaza', items: l.map((t, i) => ({ t, pos: i, y: 3.2, html: lv === 3 && i % 2 ? face(t, 124) : sign(t), build: p => p.at(0, 0, -1.7, 0, pal(COL[i], 1), .95) })), ask: T.hang, placed: o => m.say(voice(o.t)),
        explain: (o, i) => m.say([Q.dangChi, voice(o.t), o.t.h === l[i].h ? Q.ruoi : T.som]), brief: (o, i) => m.say([Q.dangChi, voice(o.t), T.som, P.find, voice(l[i])]) });
      C.freeze(true); await boong(); open();
    }

    // ========== BẤT NGỜ: trong gối là đồng hồ con
    const bx = X + 7.6, bz = Z + 1.7; go.g.visible = true; go.g.position.set(bx, .14, bz); go.x = bx; go.z = bz; go.y0 = .14; let shake = true; const jig = t => { if (shake) go.g.rotation.z = Math.sin(t * 16) * .07; }; C.W.ticks.add(jig); m.clean(() => C.W.ticks.delete(jig));
    await m.go({ x: bx - .4, z: bz + 3.4 }, { say: T.tich, icon: '❓', r: 2.4 }); shake = false; C.freeze(true); m.shot({ x: bx - .6, z: bz + .8, y: 2.3, yaw: 0, dist: 11, pitch: .22 }); C.pal.spot = { x: bx - 5.2, z: bz + 2 }; soft(m.walk(bx - 3.2, bz + 2)); await m.nap(700);
    hien = true; G.sfx('pop'); const kid = m.prop(pal('#ff9fc4', 1, true), bx, 0, bz); soft(m.tween(800, u => { go.g.position.set(bx + u * 3, .14 + Math.sin(u * PI) * 3, bz - u * 1.6); go.g.rotation.z = -u * 1.4; go.g.scale.setScalar(Math.max(.3, 1 - u * .5)); })); await kid.move(bx, 0, bz, 600, 1.4);
    const wig = () => soft(m.tween(900, u => { kid.g.rotation.z = Math.sin(u * PI * 4) * .14; })); wig(); await m.say(T.con1, 'dongho'); wig(); await m.say(T.con2, 'dongho'); wig(); await m.say(T.con3, 'dongho'); await kid.move(X + 9.6, 0, Z + 1.6, 500, 1); go.remove(); open();

    // ========== 6. HẸN GIỜ GỌI MẸ DẬY
    if (lv < 3) {
      const goal = nextF(); if (!L1 && rnd(2)) { goal.half = false; } await setClock({ key: `hen-${key(goal)}`, label: `Hẹn giờ ${txt(goal)}`, goal, from: { h: other(goal.h), half: L1 || !goal.half }, free: !L1, ask: () => m.say([T.hen, voice(goal)], 'dongho'), why: fix(goal), after: () => m.say(L1 ? [longAt(goal), shortAt(goal)] : [P.itIs, voice(goal)]) });
    } else {
      const a = { h: pick([1, 2, 3, 7, 8, 9]), half: true }, goal = { h: a.h + 1, half: true }; await setClock({ key: `them1-${a.h}r`, label: `${txt(a)}, một giờ nữa`, goal, from: a, free: true, ask: () => m.say([now(a), T.hen3], 'dongho'), why: r => m.say([Q.dangChi, voice(r), ...(!r.half ? [Q.van] : []), ...(r.h !== goal.h ? [them(a.h)] : [])]), brief: r => m.say([Q.dangChi, voice(r), vi(a.h), Q.van]), after: () => m.say([vi(a.h), voice(goal)]) });
    }

    // ========== KẾT: trời sáng bừng, tháp mở mắt, mũ ngủ bay sang đồng hồ con, cả phố kéo tới
    C.freeze(true); C.pal.spot = { x: X + 2.4, z: Z + 6.6 }; const toi = m.walk(X - 2, Z + 6.6); soft(toi); m.shot({ x: X, z: Z + 3, y: 6.4, yaw: 0, dist: 25, pitch: .2 }); while (lit < 6) glow(lit++); folk.forEach(n => { if (n.anim === doze) n.anim = 'idle'; });
    const come = [['nhome', -11.4, 5.4], ['npost', 11.4, 6.4], ['ngarage', 8.4, 4.6]].map(([id, x, z]) => { const n = C.who(id), old = [n.x, n.z, n.yaw]; m.clean(() => { [n.x, n.z, n.yaw] = old; n.anim = 'idle'; n.to = null; }); n.x = X + Math.sign(x) * 15.5; n.z = Z + 9; soft(m.npcTo(id, X + x, Z + z, 5).then(() => { n.anim = 'cheer'; })); return n; }); void come;
    soft(skyTo(0, 1800)); mood(2); G.sfx('correct'); await m.tween(1100, u => { hat.g.position.set(u * 6.4, 12.2 + Math.sin(u * PI) * 1.5 - u * 9.4, u * 3); hat.g.scale.setScalar(1 - u * .5); }); hat.g.visible = false;
    await kid.move(X + 6.4, 0, Z + 1.6, 500, .8); const lid = m.prop(p => p.at(0, 0, 0, 0, cap, .62), X + 6.4, 2.35, Z + 1.55, { shadow: false }); G.sfx('pop'); soft(jump(3)); await m.say(T.canh, 'dongho'); void lid;
    // quà: huy hiệu người gác giờ, bóng bay thả lên trời
    await toi; P0.v = 0; P0.yaw = 0; m.carry({ build: p => { p.at(0, .9, 0, 0, q => { q.cyl(0, 0, -.12, 1, .24, GOLD, { rx: PI / 2, seg: 24 }); q.cyl(0, 0, .1, .78, .06, '#fffdf4', { rx: PI / 2, seg: 24, flat: 1 }); q.box(0, 0, .2, .1, .62, .05, BLUE); q.box(.2, -.05, .2, .42, .12, .05, RED); for (const s of [-1, 1]) q.box(s * .35, -1.5, -.05, .36, .75, .06, '#ff5d6c', { rz: s * .25 }); }); } });
    [0, 1].forEach(j => { const o = m.prop(p => { for (let i = 0; i < 5; i++) { const x = (i - 2) * 1.5, y = (i * 7 % 5) * .6; p.ball(x, y, 0, .62, COL[(i + j) % 6], { seg: 10, sy: 1.15 }); p.cyl(x, y - 1.9, 0, .03, 1.3, '#ffffff', { seg: 4 }); } }, X + (j ? 9 : -9), 1, Z - 1, { shadow: false }); soft(o.move(X + (j ? 10 : -10), 13, Z - 2, 5200)); });
    G.burst(innerWidth / 2, innerHeight * .4); P0.anim = 'cheer'; await jump(2); P0.anim = 'idle';
  }

  const lines = (h, s) => {
    const o = [...Object.values(P), END, ...Object.values(Q), ...Object.values(T), doi(s), xanh(s)];
    for (let i = 1; i <= 12; i++) for (const half of [false, true]) o.push(voice({ h: i, half }), shortAt({ h: i, half })); for (const i of [...HS]) o.push(now({ h: i }), now({ h: i, half: true })); for (const i of [1, 2, 3, 7, 8, 9]) o.push(them(i), vi(i));
    return [...new Set(o)];
  };
  C.mission({ id: 'c_clock', kid: 'bum', area: 'toan', skill: 'toan.gio', title: 'Người gác giờ', icon: '🕰️', giver: 'thitruong', levels: 3, thay: 'ch_clock', total: [5, 6, 6], story, end: END, steps, lines, quai });
})();


// Nhiệm vụ "Người trông bé khủng long" (thay bài Khủng Long Ăn Số): so nhiều hơn, ít hơn bằng cách ghép từng cặp; so số lớn hơn, bé hơn; miệng khủng long là dấu > < =.
// Bé dắt em khủng long mới nở đi ăn, em lớn dần lên, cuối cùng cõng cả hai anh em về nhà.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, sin = Math.sin, cos = Math.cos, INK = '#2b2140', GR = '#6fcf5a', GR2 = '#4fae3c', CREAM = '#fff3c4', PINK = '#ffb3cb', BLUE = '#9fd6ff';
  const cap = s => s[0].toUpperCase() + s.slice(1), pick = a => a[Math.floor(Math.random() * a.length)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- kho số, đúng kho của bài cũ: đống đồ ăn tới 10, số tới 10, số tới 20 (cách nhau nhiều nhất 6)
  const num10 = range(2, 10).flatMap(x => range(1, x - 1).map(y => [x, y])), num20 = range(11, 20).flatMap(x => range(x - 6, x - 1).map(y => [x, y])), gap = (l, a, b) => l.filter(([x, y]) => x - y >= a && x - y <= b), low = (l, a, b) => l.filter(p => p[1] >= a && p[1] <= b);
  const POOL = {
    1: { ghep: low(gap(num10, 2, 3), 2, 4), it: low(gap(num10, 1, 2), 3, 4), so: gap(num10, 2, 9), dau: gap(num10, 1, 9) },
    2: { ghep: low(gap(num10, 1, 2), 4, 5), it: low(gap(num10, 1, 3), 4, 5), so: num20, dau: num20 },
    3: { ghep: low(gap(num10, 1, 2), 4, 5), so: gap(num20, 1, 3), dau: gap(num20, 1, 4), nguoc: range(8, 16) },
  };
  const S = {
    more: (x, y) => `${cap(N[x])} nhiều hơn ${N[y]}.`, less: (x, y) => `${cap(N[x])} ít hơn ${N[y]}.`,
    cmp: (a, b) => `${cap(N[a])} ${a > b ? 'lớn hơn' : a < b ? 'bé hơn' : 'bằng'} ${N[b]}.`, why: k => `Con biết vì ghép từng cặp một, phần nhiều hơn còn thừa ${N[k]}.`,
  };
  const L = {
    // câu của bài cũ, giữ nguyên văn
    hungry: 'Bé khủng long đói bụng lắm.', onlyBig: 'Bé chỉ ăn phần nhiều hơn thôi.', qBig: 'Phần nào nhiều hơn?', qSmall: 'Phần nào ít hơn?', nBig: 'Số nào lớn hơn?', nSmall: 'Số nào bé hơn?', numIntro: 'Bây giờ bé khủng long ăn số. Bé chọn số lớn hơn.', full: 'Bé khủng long no rồi. Giờ bé chỉ ăn phần ít hơn thôi.',
    sign: 'Bây giờ miệng khủng long là dấu so sánh!', mouth: 'Miệng khủng long luôn há về phía số lớn hơn.', equal: 'Hai số bằng nhau thì dùng dấu bằng.', pairs: 'Ghép từng cặp một.', yum: 'Ngon quá!', whyBig: 'Con biết vì khi đếm, số nào đến sau thì lớn hơn.', whySmall: 'Con biết vì khi đếm, số nào đến trước thì bé hơn.', whyEq: 'Con biết vì hai bên là cùng một số.',
    useGt: 'Dùng dấu lớn hơn.', useLt: 'Dùng dấu bé hơn.', useEq: 'Dùng dấu bằng.', again: 'Con chọn lại nào.', end: 'Bé khủng long no căng bụng rồi! Cảm ơn con!',
    // câu của phố đã có giọng
    hatch: 'Rắc rắc! Trứng nở rồi!', bring: 'Con mang tới đúng chỗ nhé.', none: 'Con chưa lấy thêm cái nào.', snore: 'Khò khò... Khò khò...',
    // câu mới
    stone: 'Con đi qua từng viên đá để ghép cặp.', feedBig: 'Con dắt bé tới phần nhiều hơn nhé.', feedSmall: 'Con dắt bé tới phần ít hơn nhé.', feedMany: 'Con dắt bé tới phần có nhiều quả hơn nhé.', size: 'Quả dưa to hơn, nhưng dâu có nhiều quả hơn.',
    nest: 'Con mang bánh số lớn hơn tới tổ nhé.', cloth: 'Mỗi khăn con nhặt một bánh nhé.', farm: 'Hết đồ ăn rồi! Con dắt bé tới Nông Trại nhé.', stand: 'Con đứng bên nào, bé há miệng về bên đó.', shut: 'Hai số bằng nhau thì xoa đầu cho bé ngậm miệng.', back: 'Con mang bánh số nào tới tổ cho đúng?',
    ride: 'Bé lớn quá rồi! Bé cõng con về nhà nhé.', tiny: 'Ơ, cái tổ bây giờ bé xíu rồi!',
  };
  const use = k => (k === '>' ? L.useGt : k === '<' ? L.useLt : L.useEq), sgn = (a, b) => (a > b ? '>' : a < b ? '<' : '='), esc = s => (s === '<' ? '&lt;' : s === '>' ? '&gt;' : s);

  // ---------- hình trên nhãn: miệng khủng long của bài cũ. '>' há về bên trái, '<' há về bên phải, '=' ngậm
  const O = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
  const chomper = (k, px = 84) => {
    const jaw = `<path d="M14 14L110 54L104 66L8 30Z" fill="${GR}" ${O}/><path d="M14 106L110 66L104 54L8 90Z" fill="${GR2}" ${O}/><path d="M22 31l6 10l6-6ZM42 39l6 10l6-6ZM62 47l5 9l6-5ZM22 89l6-10l6 6ZM42 81l6-10l6 6ZM62 73l5-9l6 5Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="86" cy="36" r="9" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="84" cy="36" r="4.5" fill="${INK}"/>`;
    return `<svg viewBox="0 0 120 120" style="width:${px}px;height:${px}px;display:block">${k === '=' ? [26, 70].map(y => `<rect x="14" y="${y}" width="92" height="24" rx="12" fill="${GR}" ${O}/><circle cx="92" cy="${y + 12}" r="5" fill="${INK}"/>`).join('') : k === '>' ? jaw : `<g transform="translate(120 0) scale(-1 1)">${jaw}</g>`}</svg>`;
  };
  const row = (a, k, b) => `<span style="display:flex;align-items:center;gap:12px;font-size:58px"><b>${a}</b>${k ? chomper(k, 62) : '<span style="width:52px;height:56px;box-sizing:border-box;border:5px dashed #3aa0e0;border-radius:14px"></span>'}<b>${b}</b></span>`;
  const LEAF = `<svg viewBox="0 0 100 100" style="width:60px;height:60px;display:block"><path d="M16 88Q30 60 52 44" ${O} fill="none"/><path d="M30 68Q18 22 88 12Q90 78 30 68Z" fill="#7ed957" ${O}/><path d="M34 64L74 26" stroke="${INK}" stroke-width="4"/></svg>`, HAND = '<span style="font-size:52px">✋</span>', DINO = '<span style="font-size:50px">🦖</span>';

  // ---------- đồ ăn, gốc ở đáy, rộng chừng 0.8
  const FOOD = {
    tao: p => { p.ball(0, .38, 0, .38, '#ff4d4d', { seg: 10 }); p.cyl(0, .7, 0, .04, .2, '#6b4a35', { seg: 5 }); p.ball(.14, .84, 0, .13, '#5cc54a', { seg: 6, sy: .4 }); },
    dau: p => { p.cone(0, 0, 0, .34, .62, '#ff3f62', { seg: 9, rx: PI }); p.raw(new p.T.ConeGeometry(.36, .62, 9), 0, .33, 0, 1, 1, 1, '#ff3f62', { rx: PI }); p.ball(0, .62, 0, .36, '#ff3f62', { seg: 9, sy: .45 }); for (let i = 0; i < 5; i++) p.ball(sin(i * 1.257) * .2, .78, cos(i * 1.257) * .2, .15, '#4aa84e', { seg: 5, sy: .3 }); for (let i = 0; i < 6; i++) p.ball(sin(i * 1.05) * .27, .42 + (i % 2) * .15, cos(i * 1.05) * .27, .035, '#ffe28a', { seg: 4 }); },
    chuoi: p => { for (let i = 0; i < 7; i++) { const a = -1.05 + i * .35; p.ball(sin(a) * .46, .62 - cos(a) * .42, 0, .17 - Math.abs(i - 3) * .018, '#ffd93b', { seg: 8 }); } for (const s of [-1, 1]) p.ball(s * .45, .47, 0, .07, '#7a5236', { seg: 5 }); },
    carot: p => { p.raw(new p.T.ConeGeometry(.27, .85, 9), 0, .44, 0, 1, 1, 1, '#ff8f33', { rx: PI }); for (const s of [-1, 0, 1]) p.ball(s * .12, .98, 0, .1, '#4aa84e', { seg: 6, sy: 2, rz: -s * .4 }); },
    quy: p => { p.cyl(0, .02, 0, .42, .16, '#e0a358', { seg: 12 }); for (const [x, z] of [[0, 0], [.2, .14], [-.18, .18], [.1, -.22], [-.2, -.12]]) p.ball(x, .19, z, .075, '#6b4028', { seg: 6 }); },
    dua: p => { p.ball(0, .62, 0, .62, '#2f9a48', { seg: 14 }); for (let i = 0; i < 3; i++) p.ring(0, .62, 0, .6, .08, '#a9e67c', { seg: 14, ry: .5 + i * PI / 3 }); p.cyl(0, 1.2, 0, .06, .2, '#7a5236', { seg: 5 }); },
    suplo: p => { p.cyl(0, 0, 0, .15, .42, '#bfe39a', { seg: 7 }); for (const [x, y, z, r] of [[0, .68, 0, .27], [.24, .54, .05, .2], [-.24, .54, .05, .2], [0, .52, .22, .2], [0, .54, -.2, .2]]) p.ball(x, y, z, r, '#4fae4c', { seg: 7 }); },
  }, FOODS = ['tao', 'dau', 'chuoi', 'carot', 'quy', 'suplo'];

  // ---------- bánh quy số: đứng thẳng, số quay về bé. Số tới 10 thì có đúng bấy nhiêu hạt sô-cô-la quanh viền
  const cookie = (n, R = 1) => p => { p.cyl(0, R, -.16, R, .32, '#eab36a', { rx: PI / 2, seg: 24 }); p.cyl(0, R, .1, R * .78, .1, '#fff6e4', { rx: PI / 2, seg: 22, flat: 1 }); if (n <= 10) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; p.ball(sin(a) * R * .89, R + cos(a) * R * .89, .16, .085 * R, '#6b4028', { seg: 6 }); } else p.ring(0, R, .14, R * .86, .07, '#ff8fb0', { seg: 24 }); p.sign(0, R * .2, .23, String(n), { w: 1.9 * R, h: 1.55 * R, bg: 'none', fg: INK, board: false }); };
  const mat = (r, c) => p => { p.disc(0, 0, r, '#ffffff', .1, { seg: 26 }); p.disc(0, 0, r - .18, c, .13, { seg: 26 }); };
  const rock = c => p => { p.cyl(0, -.05, 0, 1.2, .26, '#8f8a80', { r2: 1.1, seg: 12 }); p.cyl(0, .16, 0, 1, .1, c, { seg: 12, flat: 1 }); for (const [x, z, r] of [[0, .12, .3], [-.42, -.2, .15], [-.15, -.42, .15], [.15, -.42, .15], [.42, -.2, .15]]) p.disc(x, z, r, '#ffffff', .3, { seg: 9 }); }, dish = c => p => { p.disc(0, 0, 1.3, INK, .15, { seg: 24 }); p.disc(0, 0, 1.18, c, .19, { seg: 24 }); };
  const cloth = c => p => { p.slab(0, 0, 6.2, 3, '#ffffff', .08); p.slab(0, 0, 5.8, 2.6, c, .11); for (let i = 0; i < 4; i++) p.slab(-2.1 + i * 1.4, 0, .28, 2.6, '#ffffff', .13); };
  const nest = p => { p.cyl(0, 0, 0, 1.9, .14, '#e9c25e', { seg: 18 }); for (let i = 0; i < 30; i++) { const a = i * PI / 7.5, k = i > 14; p.box(cos(a) * (k ? 1.75 : 1.9), k ? .3 : .04, sin(a) * (k ? 1.75 : 1.9), 1, .3, .28, i % 3 ? '#dca943' : '#b98030', { ry: -a + PI / 2 + (i % 2 ? .25 : -.2), rz: i % 2 ? .1 : -.1 }); } };
  const spots = [[.9, 1.6, .24], [-.8, 1.3, .28], [2.2, 1, .3], [-2.4, 1.7, .24], [.35, .7, .2], [-.4, 2.05, .17], [3.1, 1.3, .24]];
  const egg = p => { p.ball(0, 1.3, 0, 1, '#fff3d6', { seg: 20, sy: 1.3 }); for (const [a, y, r] of spots) { const k = Math.sqrt(Math.max(0, 1 - ((y - 1.3) / 1.3) ** 2)) * .94; p.ball(sin(a) * k, y, cos(a) * k, r, '#8fd873', { seg: 8, sz: .45, ry: a }); } };
  const shell = p => { p.raw(new p.T.SphereGeometry(.62, 14, 6, 0, PI * 2, 0, PI / 2), 0, .05, 0, 1, .85, 1, '#fff3d6'); for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9; p.cone(sin(a) * .57, .1, cos(a) * .57, .2, .24, '#fff3d6', { seg: 4, ry: a, rx: PI }); } p.ball(.3, .42, .3, .15, '#8fd873', { seg: 7, sy: .6 }); p.ball(-.32, .36, .26, .12, '#8fd873', { seg: 7, sy: .6 }); };
  // viên đá dấu: hai hàm khủng long
  const stoneSign = k => p => { if (k === '=') for (const y of [.35, 1]) { p.soft(0, y, 0, 1.7, .4, .5, y > .5 ? GR : GR2, { b: .14 }); p.ball(.55, y + .22, .27, .08, INK, { seg: 6 }); } else { const s = k === '>' ? 1 : -1; for (const u of [-1, 1]) { p.soft(0, .85 + u * .42 - .2, 0, 1.75, .4, .5, u > 0 ? GR : GR2, { b: .14, rz: -s * u * .42 }); for (let i = 0; i < 3; i++) p.cone(s * (-.55 + i * .32), .85 + u * (.44 - i * .13), .1, .1, .22, '#ffffff', { seg: 5, rx: u > 0 ? PI : 0 }); } p.ball(s * .42, 1.32, .27, .16, '#ffffff', { seg: 8 }); p.ball(s * .4, 1.32, .4, .08, INK, { seg: 6 }); } };

  // ---------- bé khủng long: từng phần, mặt hướng +z, cao chừng 2.6 khi cỡ 1
  const body = p => { p.ball(0, .98, 0, .78, GR, { seg: 18, sz: 1.08 }); p.ball(0, .92, .3, .6, CREAM, { seg: 14, sy: 1.02 }); p.cyl(0, 1.35, .12, .5, .55, GR, { r2: .4, seg: 12, rx: .15 }); for (let i = 0; i < 4; i++) p.cone(0, 1.62 - i * .28, -.5 - i * .16, .17, .4, '#ffb03a', { seg: 5, rx: -.7 - i * .2 }); for (const s of [-1, 1]) for (const [y, z, r] of [[1.2, -.2, .16], [.85, -.35, .2]]) p.ball(s * .7, y, z, r, GR2, { seg: 7, sz: .9 }); };
  const tail = p => { for (let i = 0; i < 6; i++) p.ball(0, i * .035 * i * .5, -i * .34, .46 - i * .068, GR, { seg: 9 }); for (let i = 1; i < 5; i++) p.cone(0, .3 - i * .03 + i * i * .015, -i * .34, .12, .3, '#ffb03a', { seg: 5, rx: -.5 }); };
  const leg = p => { p.ball(0, 0, 0, .34, GR, { seg: 10, sy: 1.15 }); p.cyl(0, -.5, 0, .2, .4, GR, { seg: 9 }); p.soft(0, -.55, .12, .46, .2, .66, GR2, { b: .09 }); for (const t of [-1, 0, 1]) p.ball(t * .14, -.46, .46, .075, '#fffaf0', { seg: 5 }); };
  const arm = p => { p.ball(0, -.14, .06, .13, GR, { seg: 7, sy: 1.7 }); p.ball(0, -.34, .14, .11, GR2, { seg: 6 }); };
  const skull = p => { p.ball(0, .28, 0, .68, GR, { seg: 18, sy: .95 }); for (const s of [-1, 1]) { p.ball(s * .42, .62, .3, .27, '#ffffff', { seg: 12 }); p.ball(s * .5, .64, .47, .15, INK, { seg: 9 }); p.ball(s * .54, .71, .59, .05, '#ffffff', { seg: 5 }); p.ball(s * .6, .14, .26, .16, '#ff9fb2', { seg: 8, sz: .7 }); } };
  const jawU = p => { p.soft(0, -.02, .5, 1.02, .4, 1.25, GR, { b: .17 }); p.soft(0, -.05, .5, .84, .08, 1.08, '#ff8fa3', { b: .03 }); for (const s of [-1, 1]) { p.ball(s * .2, .38, 1, .06, INK, { seg: 5 }); for (let i = 0; i < 3; i++) p.cone(s * .4, .02, .4 + i * .3, .09, .2, '#ffffff', { seg: 5, rx: PI }); } };
  const jawL = p => { p.soft(0, -.32, .46, .94, .3, 1.15, GR2, { b: .13 }); p.soft(0, -.07, .46, .78, .08, 1, '#c8405a', { b: .03 }); p.soft(0, -.03, .5, .46, .1, .8, '#ff8fa3', { b: .04 }); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.cone(s * .37, -.04, .5 + i * .32, .08, .17, '#ffffff', { seg: 5 }); };

  async function steps(m, lv) {
    const B = C.blocks.museum, F = C.blocks.farm, D = POOL[lv], P = C.player, W = C.W, fast = () => !!C.auto && C.auto !== 'walk';
    const tick = f => { let l = 0; const k = t => { const dt = Math.min(.05, l ? t - l : .016); l = t; f(t, dt); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return () => W.ticks.delete(k); };
    const scene = async (s, f) => { m.freeze(true); m.shot({ yaw: 0, y: 2, dist: 13, pitch: .34, ...s }); try { await f(); } finally { m.freeze(false); m.shot(null); } }, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
    tick(() => { if (P.held) P.held.rotation.y = 0; });                       // đồ đội trên đầu luôn quay mặt số, mặt dấu về phía bé
    // ---- vật bay: mỗi vật có một đích, đổi đích lúc nào cũng được
    const fly = new Set(); tick((t, dt) => { for (const v of fly) { v.u = Math.min(1, v.u + dt / (fast() ? .06 : v.ms / 1000)); const u = v.u; v.r.g.position.set(v.a[0] + (v.b[0] - v.a[0]) * u, v.a[1] + (v.b[1] - v.a[1]) * u + sin(u * PI) * v.arc, v.a[2] + (v.b[2] - v.a[2]) * u); if (u >= 1) { fly.delete(v); v.done && v.done(); } } }); m.clean(() => { fly.forEach(v => v.done && v.done()); fly.clear(); });
    const vat = (build, x, y, z, s = 1) => { const r = m.prop(build, x, y, z, { shadow: false, s }), v = { r, g: r.g, u: 1 }; v.to = (tx, ty, tz, ms = 420, arc = 1.5) => new Promise(res => { if (v.done) v.done(); const q = r.g.position; Object.assign(v, { a: [q.x, q.y, q.z], b: [tx, ty + .14, tz], u: 0, ms, arc, done: () => { v.done = null; res(); } }); fly.add(v); }); v.kill = () => { fly.delete(v); if (v.done) v.done(); r.remove(); }; return v; };

    const cao = y => { const k = () => { const s = W.pads.find(v => v.o.html === '✔'); if (s && !s.o.y) s.o.y = y; }; return tick(k); };      // nhãn ✔ treo cao hơn đồ đang đội, không che số
    // dùng cần điều khiển: chỉ tính ô nơi bé dừng lại, ô chạy ngang qua thì không đổi lựa chọn
    const ghe = f => async s => { const xa = () => Math.hypot(P.x - s.x, P.z - s.z) > s.r; while (P.v > 1 && !xa()) await m.nap(40); if (!xa()) f(); };
    // ---- bé khủng long sống
    const d = { x: B.x, z: B.z + 2.8, yaw: 0, size: .8, now: .8, mode: 'dung', face: null, open: .15, chew: 0, v: 0, on: false, sleep: false };
    const root = m.prop(() => { }, d.x, 0, d.z, { sr: 1.05 }), part = (f, x, y, z, to = root.g) => { const g = mesh(f); g.position.set(x, y, z); to.add(g); return g; };
    const bd = part(body, 0, 0, 0), tl = part(tail, 0, .8, -.62), lg = [-1, 1].map(s => part(leg, s * .42, .62, -.05)), am = [-1, 1].map(s => part(arm, s * .62, 1.35, .42)), hd = part(skull, 0, 1.72, .22), ju = part(jawU, 0, .12, .3, hd), jl = part(jawL, 0, .1, .3, hd), hat = part(shell, 0, .78, -.1, hd);
    const lerpA = (a, b, k) => a + (((b - a) % (2 * PI) + 3 * PI) % (2 * PI) - PI) * k;
    tick((t, dt) => {
      const k = Math.min(1, dt * (fast() ? 30 : 7)); let go = null, near = .12; d.now += (d.size - d.now) * Math.min(1, dt * (fast() ? 30 : 4));
      if (d.mode === 'to') go = d.goal; else if (d.mode === 'theo') { near = 1.7 + d.now * 1.1; const e = Math.hypot(P.x - d.x, P.z - d.z); if (e > 22) { d.x = P.x - sin(P.yaw) * near; d.z = P.z - cos(P.yaw) * near; } if (e > near) go = P; }
      if (d.mode === 'cong') { d.x = P.x; d.z = P.z; d.yaw = P.yaw; d.v = P.v; } else {
        let v = 0; if (go) { const dx = go.x - d.x, dz = go.z - d.z, e = Math.hypot(dx, dz), step = Math.min(Math.max(0, e - (d.mode === 'to' ? 0 : near)), dt * (fast() ? 60 : d.mode === 'to' ? 9.5 : Math.max(5, P.v * 1.08))); if (e > .001) { d.x += dx / e * step; d.z += dz / e * step; } v = step / dt; if (v > .5) d.yaw = lerpA(d.yaw, Math.atan2(dx, dz), Math.min(1, dt * 12)); if (d.mode === 'to' && e < near + .05) { d.mode = 'dung'; const r = d.res; d.res = null; r && r(); } }
        d.v = v; if (v <= .5) d.yaw = lerpA(d.yaw, d.face == null ? Math.atan2(P.x - d.x, P.z - d.z) : d.face, k);
      }
      const s = d.now, w = Math.min(1, d.v / 4), c = sin(t * (d.mode === 'cong' ? 9 : 13)); root.g.visible = d.on; root.x = d.x; root.z = d.z; root.g.position.set(d.x, .14 + Math.abs(c) * .1 * w * s + (d.hop || 0), d.z); root.g.rotation.y = d.yaw; root.g.scale.setScalar(s * (1 + (d.sleep ? sin(t * 1.8) * .02 : 0)));
      lg[0].rotation.x = c * .6 * w; lg[1].rotation.x = -c * .6 * w; am.forEach((a, i) => { a.rotation.x = -.5 + sin(t * 3 + i) * .2; }); tl.rotation.y = sin(t * 4) * .28; bd.rotation.z = c * .04 * w; hd.rotation.x = d.sleep ? .3 : sin(t * 2) * .03; hd.rotation.z = d.sleep ? .12 : sin(t * 1.5) * .04; hat.scale.setScalar(.95 / Math.max(.8, s) ** .75);
      d.chew = Math.max(0, d.chew - dt); const o = d.chew ? .1 + Math.abs(sin(t * 16)) * .8 : d.open; ju.rotation.x += (-o * .62 - ju.rotation.x) * k * (d.chew ? 3 : 1); jl.rotation.x += (o * .56 - jl.rotation.x) * Math.min(1, k * (d.chew ? 3 : 1));
    });
    m.clean(() => { const r = d.res; d.res = null; r && r(); });
    const goTo = (x, z, face = null) => m.guard(new Promise(res => { if (d.res) d.res(); d.goal = { x, z }; d.face = face; d.res = res; d.mode = 'to'; })), stand = (x, z, face = null) => { if (d.res) { const r = d.res; d.res = null; r(); } d.x = x; d.z = z; d.face = face; d.mode = 'dung'; }, mouthAt = () => [d.x + sin(d.yaw) * 1.05 * d.now, 1.7 * d.now, d.z + cos(d.yaw) * 1.05 * d.now];
    // ăn từng món một, rồi lớn thêm một chút
    const eat = async list => { d.open = 1; await m.nap(200); for (const v of list) { const go = v.to(...mouthAt(), 330, 1.3); await m.guard(go); v.g.visible = false; d.chew = .3; G.sfx('pop'); } d.chew = .7; d.open = .15; d.size += .17; await m.nap(450); };

    // ---- 1. GHÉP TỪNG CẶP: đi qua các viên đá, mỗi viên lấy một món của mỗi bên; rồi dắt bé tới đúng phần
    const ghep = async (pool, small) => {
      const at = C.place(m.at || 'museum'), [x, y] = pick(pool), tricky = lv === 3, left = tricky ? (Math.random() < .5) : null, kinds = tricky ? (left ? ['dau', 'dua'] : ['dua', 'dau']) : Array(2).fill(pick(FOODS)), n = tricky ? (left ? [x, y] : [y, x]) : G.shuffle([x, y]), good = small ? n.indexOf(y) : n.indexOf(x), k = Math.min(...n), sx = i => at.x + (i - (k - 1) / 2) * 2.7, X = [-7.8, 7.8];
      const keep = [0, 1].map(i => m.prop(mat(2.3, [PINK, BLUE][i]), at.x + X[i], 0, at.z - 3.4, { shadow: false })), plates = range(0, k - 1).map(i => m.prop(p => { p.soft(0, 0, 0, 2.34, .08, 1.4, '#e8973a', { b: .03 }); p.soft(0, .02, 0, 2.14, .09, 1.2, '#ffffff', { b: .03 }); }, sx(i), 0, at.z + 3, { shadow: false }));
      const size = i => (kinds[i] === 'dua' && tricky ? 1.05 : tricky ? .95 : 1.45), home = (i, j) => [at.x + X[i] + (j % 3 - 1) * 1.35, .12, at.z - 3.4 + (Math.floor(j / 3) - (Math.ceil(n[i] / 3) - 1) / 2) * 1.3], it = n.map((c, i) => range(0, c - 1).map(j => vat(FOOD[kinds[i]], ...home(i, j), size(i)))); let used = new Set(), sel = null, pads = []; const free = i => it[i].slice(0, n[i] - used.size), lit = new Set();
      stand(at.x, at.z - 5.2); d.open = .5; tick(t => { for (const v of lit) v.g.position.y = .26 + Math.abs(sin(t * 6)) * .5; });
      const pair = i => { if (used.has(i) || used.size >= k) return; const j = used.size; used.add(i); for (const s of [0, 1]) { const v = it[s][n[s] - 1 - j]; v.g.scale.setScalar(kinds[s] === 'dua' ? .8 : .98); v.to(sx(i) + (s ? .52 : -.52), .12, at.z + 3, 460, 2.6); } if (pads[i]) { pads[i].pad.g.scale.y = .35; } if (used.size === k) m.nap(500).then(() => { if (used.size === k) { it.forEach((l, s) => free(s).forEach(v => lit.add(v))); G.sfx('star'); } }).catch(() => { }); };
      const clear = () => { lit.clear(); used = new Set(); sel = null; it.forEach((l, i) => l.forEach((v, j) => { v.g.scale.setScalar(size(i)); v.to(...home(i, j), 300, 1); })); pads.forEach(p => { p.pad.g.scale.y = 1; }); stand(at.x, at.z - 5.2); d.open = .5; }, all = async ms => { for (let i = 0; i < k; i++) { if (used.has(i)) continue; pair(i); G.sfx('pop'); await m.nap(ms); } }, lead = i => { sel = i; d.open = 1; return goTo(at.x + X[i], at.z - 6.4, 0); };
      await m.make({ key: `${small ? 'ps' : 'pb'}:${x}-${y}`, label: `Phần ${small ? 'ít' : 'nhiều'} hơn: ${x} và ${y}`, shot: { z: -.9, y: 1.4, dist: 23.5, pitch: .6 },
        build: a => { for (let i = 0; i < k; i++) pads.push(a.pad((i - (k - 1) / 2) * 2.7, 1, '', () => pair(i), { pad: false, build: rock('#e4ddcf'), r: 1.3, y: .1 })); for (const i of [0, 1]) a.pad(i ? 3.7 : -3.7, -3.4, DINO, ghe(() => { lead(i).catch(() => { }); }), { color: [PINK, BLUE][i], y: 1.3 }); },
        check: () => sel === good || { sel }, reset: clear, wrong: () => { clear(); range(0, k - 1).forEach(pair); lead(1 - good).catch(() => { }); }, solve: async f => { clear(); await all(f ? 20 : 420); if (!f) await m.nap(500); const g = lead(good); if (f) g.catch(() => { }); else await g; },
        ask: [L.stone, small ? L.feedSmall : tricky ? L.feedMany : L.feedBig], explain: async () => { await Promise.all([all(260), m.say(L.pairs)]); await m.say(S.why(x - y)); }, brief: async () => { await all(60); await m.say(small ? S.less(y, x) : S.more(x, y)); }, reask: [L.again, small ? L.qSmall : L.qBig],
        after: async () => { lit.clear(); m.shot({ x: at.x + X[good] * .75, z: at.z - 3.6, y: 1.8, yaw: 0, dist: 14, pitch: .45 }); if (used.size < k) await all(120); const l = it[good].slice().sort((p, q) => p.g.position.z - q.g.position.z); await Promise.all([eat(l), m.say(S.why(x - y))]); await m.say(tricky ? L.size : small ? S.less(y, x) : S.more(x, y)); } });
      [...keep, ...plates].forEach(r => r.remove()); it.flat().forEach(v => v.kill());
    };

    // ---- 2. MANG BÁNH SỐ TỚI TỔ: mỗi khăn lấy một bánh, đội trên đầu, bỏ vào tổ
    const toNest = async k => {
      const at = C.place('museum'), sets = some(D.so, k).map(p => G.shuffle(p)), sel = sets.map(() => null), cx = k === 1 ? [0] : k === 2 ? [-6.4, 6.4] : [-7.6, 0, 7.6], col = [PINK, BLUE, '#ffe08a'], z0 = at.z + .4, px = (i, j) => at.x + cx[i] + (j ? 1.6 : -1.6) * (k === 1 ? 2 : 1), keep = sets.map((_, i) => m.prop(cloth(col[i]), at.x + cx[i], 0, z0, { shadow: false, s: k === 1 ? 1.35 : 1 }));
      const ck = sets.map((s, i) => s.map((n, j) => vat(cookie(n, .95), px(i, j), .3, z0 - .9))), held = () => { const l = sets.map((s, i) => (sel[i] == null ? null : s[sel[i]])).filter(n => n != null); m.carry(l.length ? { build: p => l.forEach((n, i) => p.at((i - (l.length - 1) / 2) * 1.7, 0, 0, 0, cookie(n, .82))) } : null); ck.forEach((c, i) => c.forEach((v, j) => { v.g.visible = sel[i] !== j; })); };
      stand(at.x + (k === 1 ? 0 : 0), at.z - 5.2); d.open = .6; const set = (i, j) => { sel[i] = j; held(); }, best = i => (sets[i][0] > sets[i][1] ? 0 : 1), bad = () => sets.findIndex((_, i) => sel[i] !== best(i));
      const ma = i => `nb:${Math.max(...sets[i])}-${Math.min(...sets[i])}`, thoi = cao(5.3); let ghi = false;          // sổ học ghi một cặp theo mã câu của bài cũ; sai ở cặp nào thì ghi đúng cặp ấy
      await m.make({ key: ma(0), label: 'Số lớn hơn: ' + sets.map(s => s.join(' và ')).join('; '), okAt: [0, k === 3 ? -3 : -2.9], shot: { z: -1.4, y: 1.8, dist: 22, pitch: .52 },
        build: a => sets.forEach((s, i) => s.forEach((n, j) => a.pad(px(i, j) - at.x, .6, '', ghe(() => set(i, j)), { pad: false, build: dish('#ffffff'), r: 1.3, y: .8 }))),
        check: () => { const i = bad(); if (i < 0) return true; if (!ghi && i && sel[i] != null) m.track({ key: ma(i), label: 'Số lớn hơn: ' + sets[i].join(' và ') }); ghi = true; return { i }; }, reset: () => { sel.fill(null); held(); }, wrong: () => { sets.forEach((_, i) => { sel[i] = best(i); }); sel[0] = 1 - best(0); held(); }, solve: async f => { for (let i = 0; i < k; i++) { set(i, best(i)); if (!f) { G.sfx('pop'); await m.nap(700); } } },
        ask: lv === 1 ? [L.numIntro, L.nest] : [L.cloth, L.nest], explain: r => { const s = sets[r.i]; return sel[r.i] == null ? [L.none, L.cloth] : [S.cmp(Math.min(...s), Math.max(...s)), L.whyBig]; }, brief: r => S.cmp(Math.max(...sets[r.i]), Math.min(...sets[r.i])), reask: [L.again, L.nBig],
        after: async () => { m.carry(null); const l = sets.map((s, i) => { const v = ck[i][sel[i]]; v.g.visible = true; v.g.position.set(P.x + (i - (k - 1) / 2) * 1.5, 2.6, P.z); return v; }); m.shot({ x: at.x, z: at.z - 3.6, y: 1.8, yaw: 0, dist: 13, pitch: .4 }); await Promise.all(l.map((v, i) => m.guard(v.to(d.x + (i - (k - 1) / 2) * 1.5, .3, d.z + 1.5, 600, 1.6)))); await Promise.all([eat(l), m.say(sets.map(s => S.cmp(Math.max(...s), Math.min(...s))))]); } });
      thoi(); keep.forEach(r => r.remove()); ck.flat().forEach(v => v.kill());
    };

    // ---- 3. BỮA TIỆC BÁNH SỐ: mỗi khăn có hai bánh, nhặt một bánh, bé khủng long chạy theo ăn
    const feast = async (k, small) => {
      const at = C.place(m.at), pool = some(D.so, k).map(p => G.shuffle(p)), Z = k === 3 ? [-4.4, -4.4, 1.2] : [-4.4, -4.4, 1.2, 1.2], X = k === 3 ? [-5.6, 5.6, 0] : [-5.6, 5.6, -5.6, 5.6], col = [PINK, BLUE, '#ffe08a', '#cdb4ff'], keep = X.map((x, i) => m.prop(cloth(col[i]), at.x + x, 0, at.z + Z[i] - .2, { shadow: false }));
      const items = pool.flatMap((s, i) => s.map((n, j) => ({ id: i + '-' + j, i, n, o: s[1 - j], ok: small ? n < s[1 - j] : n > s[1 - j], build: cookie(n, 1.05), y: .6, x: at.x + X[i] + (j ? 1.65 : -1.65), z: at.z + Z[i] })));
      stand(at.x, at.z - 1.6); d.open = .6; const place = () => W.pads.forEach(s => { if (s.o.id && s.o.o != null) s.to(s.o.x, s.o.z); });
      await m.collect({ key: `${small ? 'ns' : 'nb'}:${Math.max(...pool[0])}-${Math.min(...pool[0])}`, label: `Số ${small ? 'bé' : 'lớn'} hơn: ` + pool.map(s => s.join(' và ')).join('; '), items, spots: items.map(o => ({ x: o.x, z: o.z })), shot: { x: at.x, z: at.z - .4, y: 1.4, yaw: 0, dist: 21.5, pitch: .6 },
        ask: () => { place(); return m.say([L.cloth, small ? L.nSmall : L.nBig]); }, explain: o => [S.cmp(o.n, o.o), small ? L.whySmall : L.whyBig], brief: o => S.cmp(o.o, o.n),
        found: async o => { const tw = W.pads.find(s => s.o.id === `${o.i}-${o.id.endsWith('0') ? 1 : 0}`); const v = vat(o.build, o.x, 0, o.z), side = o.x > at.x ? -1 : 1; d.open = 1; await Promise.all([m.say(S.cmp(o.n, o.o)), goTo(o.x + side * 3.1, o.z - 2.1).then(async () => { d.face = Math.atan2(o.x - d.x, o.z - d.z); await m.guard(v.to(...mouthAt(), 380, 1.4)); v.kill(); d.chew = .8; G.sfx('pop'); d.size += .05; if (tw) tw.kill(); })]); goTo(at.x, at.z - 1.6).catch(() => { }); } });          // ăn xong về giữa sân, không đứng che khăn khác
      keep.forEach(r => r.remove());
    };

    // ---- 4. XOAY CẢ BÉ KHỦNG LONG: con đứng bên nào, bé quay miệng về bên đó; xoa đầu thì bé ngậm miệng
    const turn = async ([a, b]) => {
      const at = C.place(m.at), eq = lv === 3, good = Math.sign(b - a), z = at.z - 3.2, cs = [a, b].map((n, i) => m.prop(p => { p.cyl(0, 0, 0, 1.15, .7, '#a8744a', { seg: 14 }); p.cyl(0, .66, 0, 1.05, .1, '#f0cf9a', { seg: 14 }); p.at(0, .74, 0, 0, cookie(n, 1.15)); }, at.x + (i ? 6.4 : -6.4), 0, z)); let k = null;
      stand(at.x, z, 0); d.open = .2; const lb = m.label('<div class="CT-c item"></div>', () => ({ x: at.x, y: 2.75 * d.now + .5, z }), { far: 300, ref: 22, max: 1 }), show = () => { lb.el.firstChild.innerHTML = row(a, k == null ? '' : k > 0 ? '<' : k < 0 ? '>' : '=', b); }; show();
      const set = v => { k = v; d.face = v ? v * PI / 2 : 0; d.open = v == null ? .2 : v ? 1 : 0; show(); };
      await m.make({ key: `s:${a}-${b}`, label: `Chọn dấu: ${a} … ${b}`, shot: { z: -1.6, y: 2.2, dist: 21.5, pitch: .46 }, build: q => { q.pad(-4, 1.2, LEAF, ghe(() => set(-1)), { color: PINK, y: 1.1 }); if (eq) q.pad(0, 1.8, HAND, ghe(() => set(0)), { color: '#ffe08a', y: 1.1 }); q.pad(4, 1.2, LEAF, ghe(() => set(1)), { color: BLUE, y: 1.1 }); },
        check: () => k === good || { k }, reset: () => set(null), wrong: () => set(good ? -good : 1), solve: async f => { if (!f) await m.nap(400); set(good); if (!f) await m.nap(900); },
        ask: eq ? [L.stand, L.shut] : [L.mouth, L.stand], explain: r => (r.k == null ? [L.stand] : [S.cmp(a, b), good ? L.mouth : L.shut]), brief: () => [S.cmp(a, b), good ? L.mouth : L.whyEq],
        after: async () => { if (good) { const g = cs[good > 0 ? 1 : 0]; d.chew = 1; m.tween(700, u => { g.g.rotation.z = sin(u * 20) * .06; }).catch(() => { }); } else m.tween(700, u => { d.hop = sin(u * PI) * .8; }).catch(() => { }); d.size += .1; await m.say(S.cmp(a, b)); } });
      d.hop = 0; d.face = null; d.open = .15; lb.remove(); cs.forEach(r => r.remove());
    };

    // ---- 5. ĐÁ DẤU: mang từng cái miệng tới đúng chỗ giữa hai số
    const signs = async () => {
      const at = C.place(m.at); let q; if (lv === 3) { const [x, y] = pick(D.dau), e = pick([x, y]); q = [[x, y], [y, x], [e, e]]; } else { const [u, v] = some(D.dau, 2), e = pick(range(6, 19)); q = [u, [v[1], v[0]], [e, e]]; }
      const bins = G.shuffle(q.map(([a, b]) => ({ id: sgn(a, b), a, b, y: 3.3, html: row(a, '', b), build: p => p.at(0, 0, -2.4, 0, o => { o.soft(0, 0, 0, 5.6, .5, 1.3, '#d9a066', { b: .12 }); o.box(0, .5, 0, 1.7, .08, 1.1, CREAM); for (const s of [-1, 1]) o.at(s * 1.85, .5, 0, 0, cookie(s < 0 ? a : b, .82)); }) })));
      stand(at.x - 11.4, at.z + 2.4); await m.sort({ key: `s:${bins[0].a}-${bins[0].b}`, label: 'Chọn dấu: ' + bins.map(o => `${o.a} … ${o.b}`).join('; '), gap: 7, shot: { y: 2.4, dist: 22.5, pitch: .5 }, bins, items: ['>', '<', '='].map(k => ({ bin: k, k, build: p => p.at(0, 0, 0, 0, stoneSign(k), 1.35) })),
        ask: [L.mouth, L.bring], explain: (it, o) => [S.cmp(o.a, o.b), use(o.id)], brief: (it) => { const o = bins.find(v => v.id === it.k); return [S.cmp(o.a, o.b), use(it.k)]; }, reask: L.again,
        placed: async (it, api) => { const i = bins.findIndex(o => o.id === it.k), o = bins[i], s = W.pads.find(v => v.o.id === it.k); m.carry(null); api.bins[i].innerHTML = row(o.a, it.k, o.b); if (s) { const g = mesh(stoneSign(it.k)); g.position.set(0, .62, -2.3); s.pad.g.add(g); } d.chew = .5; await m.say(S.cmp(o.a, o.b)); } });
      d.size += .1;
    };

    // ---- 6. (mức 3) NGHĨ NGƯỢC: miệng đã há sẵn, tìm bánh số cho cái tổ trống
    const reverse = async () => {
      const at = C.place(m.at), n = pick(D.nguoc), side = pick([-1, 1]), big = Math.random() < .5, off = pick([2, 3]), of2 = pick([1, 2, 3]), opt = G.shuffle([big ? n + off : n - off, n, big ? n - of2 : n + of2]), good = opt.indexOf(big ? n + off : n - off), z = at.z - 3.4, k = big ? side : -side, sg = k > 0 ? '<' : '>'; let sel = null;
      const keep = [m.prop(nest, at.x + side * 6.6, 0, z, { shadow: false }), m.prop(nest, at.x - side * 6.6, 0, z, { shadow: false }), m.prop(cookie(n, 1.15), at.x - side * 6.6, .35, z)], X = [-3.6, 0, 3.6], ck = opt.map((v, i) => vat(cookie(v, .95), at.x + X[i], .3, at.z + .6)), v2 = () => (side < 0 ? row(sel == null ? '?' : opt[sel], sg, n) : row(n, sg, sel == null ? '?' : opt[sel]));
      stand(at.x, z, k * PI / 2); d.open = 1; const lb = m.label('<div class="CT-c item"></div>', () => ({ x: at.x, y: 2.75 * d.now + .5, z }), { far: 300, ref: 22, max: 1 }), set = i => { sel = i; m.carry(i == null ? null : { build: cookie(opt[i], .95) }); ck.forEach((c, j) => { c.g.visible = j !== i; }); lb.el.firstChild.innerHTML = v2(); }, thoi = cao(5.3); set(null);
      await m.make({ key: `s:${side < 0 ? opt[good] + '-' + n : n + '-' + opt[good]}`, label: side < 0 ? `… ${sg} ${n}` : `${n} ${sg} …`, okAt: [side * 6.6, -.9], shot: { z: -1.6, y: 2, dist: 21.5, pitch: .5 }, build: q => opt.forEach((v, i) => q.pad(X[i], 2.1, '', ghe(() => set(i)), { pad: false, build: dish('#ffe08a'), r: 1.35, y: .8 })),
        check: () => sel === good || { sel }, reset: () => set(null), wrong: () => set(opt.indexOf(n)), solve: async f => { if (!f) await m.nap(400); set(good); if (!f) await m.nap(900); },
        ask: [L.mouth, L.back], explain: r => (r.sel == null ? [L.none, L.back] : [S.cmp(...(side < 0 ? [opt[r.sel], n] : [n, opt[r.sel]])), opt[r.sel] === n ? L.equal : L.mouth]), brief: () => [S.cmp(...(side < 0 ? [opt[good], n] : [n, opt[good]])), L.mouth], reask: L.again,
        after: async () => { m.carry(null); const c = ck[good]; c.g.visible = true; c.g.position.set(P.x, 2.6, P.z); await m.guard(c.to(at.x + side * 6.6, .35, z, 600, 1.4)); d.chew = .9; await m.say(S.cmp(...(side < 0 ? [opt[good], n] : [n, opt[good]]))); } });
      thoi(); d.face = null; d.open = .15; d.size += .1; lb.remove(); keep.forEach(r => r.remove()); ck.forEach(c => c.kill());
    };

    // ========== truyện
    const nx = B.x, nz = B.z + 2.8, nst = m.prop(nest, nx, 0, nz, { shadow: false }), eg = m.prop(egg, nx, .1, nz);
    await scene({ x: nx, z: nz + 1.4, dist: 12.5 }, async () => {
      if (fast()) C.tp(nx - 3, nz + 4); else await m.walk(nx - 3, nz + 4);
      await Promise.all([m.tween(1700, u => { eg.g.rotation.z = sin(u * 34) * .14 * u; eg.g.rotation.x = sin(u * 27) * .06 * u; }), m.say(L.hatch)]); G.sfx('star'); eg.remove(); d.on = true;
      range(0, 6).forEach(i => { const a = i * PI / 3.5, v = vat(p => p.cone(0, 0, 0, .34, .5, '#fff3d6', { seg: 4 }), nx, 1.4, nz, 1); v.to(nx + sin(a) * 3.4, 0, nz + cos(a) * 2.4, 700, 1.8).then(() => m.nap(1500)).then(() => v.kill()).catch(() => { }); });
      m.tween(700, u => { d.hop = sin(u * PI) * 1.2; }).catch(() => { }); d.open = .9; await m.say(L.hungry); await m.say(L.onlyBig);
    });
    d.hop = 0; m.at = 'museum';
    await ghep(D.ghep, false); await toNest(lv);

    // ---- dắt bé khủng long tới Nông Trại
    d.mode = 'theo'; d.face = null; await m.go('farm', { say: L.farm, icon: '🥕' }); m.at = 'farm';
    if (lv === 1) { await feast(3, false); await m.say(L.full); await ghep(D.it, true); await m.say(L.sign); await turn(G.shuffle(pick(D.dau))); }
    else if (lv === 2) { await feast(4, false); await m.say(L.full); await ghep(D.it, true); await m.say(L.sign); await turn(G.shuffle(pick(D.dau))); await signs(); }
    else { await m.say(L.full); await feast(4, true); await m.say(L.sign); const e = pick(range(11, 19)); await turn(Math.random() < .5 ? [e, e] : G.shuffle(pick(D.dau))); await signs(); await reverse(); }

    // ---- bé khủng long đã lớn: cõng hai anh em về
    const fx = F.x, fz = F.z + 8, pa = C.pal; stand(fx, fz, 0);
    await scene({ x: fx, z: fz, dist: 16, y: 2.6 }, async () => { if (fast()) C.tp(fx - 3.6, fz + 2); else await m.walk(fx - 3.6, fz + 2); d.size = 2.05; G.sfx('star'); m.tween(900, u => { d.hop = Math.abs(sin(u * PI * 2)) * .7; }).catch(() => { }); await m.say(L.ride); });
    d.hop = 0; P.x = fx; P.z = fz; P.yaw = 0; d.mode = 'cong'; P.anim = 'sit'; pa.anim = 'sit';
    const off = tick(() => { const c = C.hero.a.root, e = pa.a && pa.a.root, y = root.g.position.y; pa.x = P.x; pa.z = P.z; c.position.set(P.x - sin(P.yaw) * 1.4, y + 1.36 * d.now, P.z - cos(P.yaw) * 1.4); if (e) { e.position.set(P.x - sin(P.yaw) * 2.45, y + 1.02 * d.now, P.z - cos(P.yaw) * 2.45); e.rotation.set(0, P.yaw, 0); } });
    P.yaw = PI / 2; await scene({ x: fx, z: fz, y: 2.9, dist: 13.5, pitch: .22 }, async () => { G.sfx('star'); await m.tween(1800, u => { d.hop = Math.abs(sin(u * PI * 3)) * .5; }); d.hop = 0; });
    await m.go('museum', { icon: '🦕' });

    // ---- kết: cái tổ bây giờ bé xíu
    off(); P.anim = 'idle'; pa.anim = null; d.mode = 'dung'; d.x = P.x; d.z = P.z; m.freeze(true); m.shot({ x: nx, z: nz + 1.6, y: 2.6, yaw: 0, dist: 15.5, pitch: .3 }); pa.spot = { x: nx + 4.6, z: nz + 4.2 };
    await Promise.all([fast() ? C.tp(nx - 4.4, nz + 4) : m.walk(nx - 4.4, nz + 4), goTo(nx, nz, 0)]); const w = m.npc('nmuseum'); if (w) w.anim = 'cheer';
    await m.tween(500, u => { d.hop = sin(u * PI) * 1.4; }); nst.g.scale.set(1.25, .5, 1.25); G.sfx('pop'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(L.tiny);
    range(0, 11).forEach(i => { const a = i * PI / 6, v = vat(FOOD[FOODS[i % 6]], nx, 5, nz, 1); v.to(nx + cos(a) * (5.4 + i % 2), .05, nz + 1 + sin(a) * 2.8, 900, 2.5); });
    d.sleep = true; d.open = 0; if (w) w.anim = 'idle'; await m.say(L.snore); d.sleep = false; d.open = .5; m.play('cheer', 1200).catch(() => { });
  }

  const lines = () => {
    const o = new Set(Object.values(L)), add = (...l) => l.forEach(x => o.add(x));
    for (const lv of [1, 2, 3]) for (const l of [POOL[lv].ghep, POOL[lv].it || []]) for (const [x, y] of l) add(S.why(x - y), S.more(x, y), S.less(y, x));
    for (const [x, y] of [...num10, ...num20]) add(S.cmp(x, y), S.cmp(y, x)); for (const n of range(3, 20)) add(S.cmp(n, n));
    return [...o];
  };

  // ---------- Quái Bụng Réo: cục bông tròn háu ăn, cầm thìa và cái bát rỗng, hay đòi ăn ké
  const quai = p => {
    const V = '#a884e8', V2 = '#8a63d2', cay = (n, r, h, c, x, y, z, rz) => p.raw(new p.T.ConeGeometry(r, h, n, 1, true), x, y, z, 1, 1, 1, c, { rz });
    for (const s of [-1, 1]) p.ball(s * .42, .16, .3, .3, '#ff9f43', { seg: 4, sy: .5, sz: 1.3 });
    p.ball(0, 1.12, 0, 1, V, { seg: 11, sy: .96 });
    for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; cay(3, .32, .36, i % 2 ? V : V2, sin(a) * 1.02, 1.12 + cos(a) * .98, -.08, -a); }                 // lông xù quanh người
    for (const [x, h, z] of [[-.14, .42, .35], [.12, .46, -.25]]) cay(3, .11, h, V2, x, 2.22, .15, z);
    for (const s of [-1, 1]) { p.ball(s * .34, 1.6, .78, .27, '#ffffff', { seg: 6 }); p.ball(s * .29, 1.66, 1, .12, INK, { seg: 5 }); p.box(s * .36, 1.92, .84, .36, .08, .1, INK, { rz: -s * .3 }); }
    p.ball(0, 1.17, .84, .43, INK, { seg: 7, sy: .62, sz: .5 }); p.ball(.04, 1.02, 1.01, .24, '#ff7f96', { seg: 5, sy: .5, sz: .5 }); for (const s of [-1, 1]) p.box(s * .15, 1.24, 1.02, .17, .17, .08, '#ffffff');
    p.ball(0, .56, .68, .42, '#fff6e4', { seg: 6, sy: .8, sz: .6 });                                                                                              // cái bụng réo
    p.ball(-1.06, 1.08, .4, .2, V2, { seg: 4 }); p.box(-1.08, 1.1, .5, .1, .8, .08, '#c9d3e0'); p.ball(-1.08, 2.0, .5, .2, '#dfe6ef', { seg: 5, sy: 1.25, sz: .4 });
    p.ball(1.02, .84, .46, .2, V2, { seg: 4 }); p.cyl(1.08, .92, .62, .2, .26, '#ff6b5e', { seg: 7, r2: .42 }); p.disc(1.08, .62, .35, '#ffd9cf', 1.2, { seg: 7 });   // thìa và bát rỗng
  };

  C.mission({ id: 'c_compare', thay: 'ch_compare', quai, kid: 'bum', area: 'so', skill: 'so.sosanh', title: 'Người trông bé khủng long', icon: '🦖', giver: 'nmuseum', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, trứng khủng long sắp nở rồi!`, 'Con trông bé khủng long giúp cô nhé?'], end: L.end, steps, lines });
})();


// Nhiệm vụ "Quầy Đồ Thất Lạc" (thay q_cuaai): bé là nhân viên quầy đồ thất lạc của Cú Mèo ở Tiệm Kem, đội từng món đồ tới tận nơi cho đúng chủ.
// my, your, his, her, our, their: nhìn bong bóng lời bay từ người nói sang tai người nghe. Chuột Túi thấy đồ rơi là cất hết vào túi; túi trống rồi mà vẫn động đậy…
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', sin = Math.sin, hyp = Math.hypot;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], quiet = p => { p.catch(() => {}); return p; };
  G.learn.SKILLS['en.cuaai'] = 'Của ai (tiếng Anh)';

  // ---------- kho câu của trò cũ, giữ nguyên từng chữ
  const IS = ['hat', 'bag', 'ball', 'book', 'car', 'umbrella'], TIM = ['hat', 'bag', 'car', 'book'], W = ['my', 'your', 'his', 'her'], WX = [...W, 'our', 'their'];
  const is = (w, x) => `This is ${w} ${x}.`, isnt = (w, x) => `It isn't ${w} ${x}.`, find = (w, x) => `Where is ${w} ${x}?`;
  const VI = { my: 'Từ này là của người đang nói.', your: 'Từ này là của người đang nghe.', his: 'Từ này là của bạn trai kia.', her: 'Từ này là của bạn gái kia.', our: 'Từ này là của nhóm người đang nói.', their: 'Từ này là của các bạn kia.' };
  const AT = { my: 'Đây là bạn đang nói.', your: 'Đây là Cú Mèo, bạn đang nghe.', his: 'Đây là một bạn trai.', her: 'Đây là một bạn gái.', our: 'Đây là nhóm có bạn đang nói.', their: 'Đây là nhóm các bạn kia.' };
  const P = {
    talk: 'Bạn này đang nói.', hear: 'Cú Mèo đang nghe.', back: 'Con nghe, rồi trả đồ cho đúng chủ nhé.', turn: 'Nhiều bạn cùng nói. Con nhìn xem ai nói nhé.', say: 'Món đồ này của ai? Con chọn từ đúng nhé.',
    out: 'Con nghe xem không phải của ai nhé.', not: 'Câu này nói là không phải.', left: 'Bạn còn lại mới là chủ.', team: 'Con nhìn hai nhóm bạn nhé.', chose: 'Từ con chọn là', end: 'Đồ về đúng chủ hết rồi! Cú Mèo cảm ơn con!',
  };
  const N = {                                                          // câu mới
    tim: 'Con nghe, rồi nhặt đúng món đồ nhé.', mau: 'Đồ cùng màu với áo của chủ đấy.', da: 'Con đứng lên tấm chữ để nghe thử nhé.', con: 'Con mang hết đồ tới cho chủ nhé.',
    mat: 'Ơ kìa! Ai nhảy tưng tưng, ôm hết đồ rồi!', theo: 'Mình chạy theo bạn ấy nhé!', tui1: 'Tớ là Chuột Túi. Tớ thấy đồ rơi nên cất hộ.', tui2: 'Đồ ở hết trong túi tớ. Cậu trả giúp nhé!',
    dong: 'Túi hết đồ rồi, sao vẫn còn động đậy?', kem: 'Kem mát lạnh cho cả nhà đây!',
  }, BABY = 'This is my baby!';
  const owner = (w, sp) => ({ my: sp, your: 'owl', his: 'trai', her: 'gai', our: 'us', their: 'them' }[w]);
  const can = sp => W.filter(w => !(w === 'his' && sp === 'trai') && !(w === 'her' && sp === 'gai'));
  const word = (o, sp) => (o === sp ? 'my' : { owl: 'your', trai: 'his', gai: 'her', us: 'our', them: 'their' }[o]), nhom = (o, sp) => (o === 'us' && sp === 'us' ? 'our' : word(o, sp));

  // ---------- đồ thất lạc, cao chừng 1.2, đáy ở gốc
  const ITEM = {
    hat: (p, c) => { p.cyl(0, .05, 0, .82, .1, c, { seg: 20 }); p.ball(0, .14, 0, .5, c, { seg: 14, sy: 1.05 }); p.cyl(0, .13, 0, .53, .17, '#ffffff', { seg: 16 }); p.ball(.42, .24, .34, .15, '#ffffff', { seg: 7 }); },
    bag: (p, c) => { p.soft(0, 0, 0, 1.05, 1.15, .55, c, { b: .2 }); p.soft(0, .12, .26, .78, .5, .24, '#ffffff', { b: .08 }); p.box(0, .38, .385, .5, .06, .03, INK); p.ring(0, 1.16, 0, .2, .06, INK, { seg: 10 }); for (const s of [-1, 1]) p.box(s * .3, .72, .27, .13, .4, .05, '#ffffff'); },
    ball: (p, c) => { p.ball(0, .58, 0, .58, c, { seg: 16 }); for (const [x, y, z] of [[0, .2, .97], [.8, .35, .45], [-.8, .35, .45], [0, .97, .2], [.45, -.55, .7], [-.45, -.55, .7]]) p.ball(x * .5, .58 + y * .5, z * .5, .15, '#ffffff', { seg: 8 }); },
    book: (p, c) => p.at(0, .05, 0, -.35, q => { q.box(0, 0, 0, .95, 1.2, .3, c); q.box(.05, .06, 0, .94, 1.08, .2, '#ffffff'); q.box(-.42, 0, .02, .1, 1.2, .32, INK); q.box(.04, .68, .155, .6, .26, .03, '#ffffff'); q.ball(.04, .36, .16, .14, '#ffd23f', { seg: 8, sz: .3 }); }),
    car: (p, c) => { p.soft(0, .2, 0, 1.5, .42, .8, c, { b: .14 }); p.soft(-.06, .56, 0, .85, .42, .68, '#d5f3ff', { b: .12 }); p.box(-.06, .95, 0, .72, .07, .6, c); for (const x of [-.45, .45]) for (const s of [-1, 1]) { p.cyl(x, .22, s * .4 - .08, .23, .16, INK, { rx: PI / 2, seg: 12 }); p.cyl(x, .22, s * .4 + (s > 0 ? .06 : -.1), .1, .05, '#ffffff', { rx: PI / 2, seg: 8 }); } },
    umbrella: (p, c) => { p.cyl(0, .1, 0, .06, 1.35, INK, { seg: 7 }); p.ring(.12, .1, 0, .12, .05, INK, { seg: 10 }); const g = i => new p.T.SphereGeometry(1, 3, 4, i * PI / 4, PI / 4, 0, PI / 2); for (let i = 0; i < 8; i++) p.raw(g(i), 0, .95, 0, .95, .62, .95, i % 2 ? '#ffffff' : c, { flat: 1 }); p.ball(0, 1.6, 0, .08, INK, { seg: 6 }); },
  };
  const LA = ['#ff8a1f', '#17b3a6', '#8a5a34'];                         // màu đồ khi trả: không trùng áo của ai

  // ---------- các vị khách. c: màu áo
  const tua = (p, c, ps) => ps.forEach(([x, y, z, r, h, rz, rx]) => p.cone(x, y, z, r, h, c, { seg: 6, rz, rx: rx || 0 }));
  const boy = (c, skin, hair, dinh) => ({ kind: 'kid', color: skin, hair, top: c, bottom: '#3a4a7a', shoes: '#ffffff', s: 1.12, extraBody: p => { p.cyl(0, .92, 0, .47, .16, '#ffffff', { seg: 14, r2: .45 }); },
    extraHead: p => { if (dinh) tua(p, hair, [[-.34, 1, .16, .2, .42, .5], [-.12, 1.1, .2, .2, .5, .15], [.14, 1.1, .2, .2, .5, -.2], [.36, 1, .14, .2, .42, -.55], [0, 1.12, -.12, .22, .46, 0]]); else { p.ball(0, .98, .02, .56, c, { seg: 14, sy: .55 }); p.soft(0, .96, .56, .7, .09, .5, c, { b: .03 }); } } });
  const girl = (c, skin, hair, duoi) => ({ kind: 'kid', color: skin, hair, top: c, bottom: '#ffffff', shoes: c, s: 1.12, extraBody: p => { p.cyl(0, .26, 0, .86, .68, c, { seg: 16, r2: .42 }); p.cyl(0, .27, 0, .88, .1, '#ffffff', { seg: 16 }); },
    extraHead: p => { for (const s of [-1, 1]) { if (duoi) { p.ball(s * .74, .62, -.08, .25, hair, { seg: 9 }); p.ball(s * .92, .3, -.06, .23, hair, { seg: 9, sy: 1.5 }); p.ball(s * .62, .72, 0, .12, c, { seg: 7 }); } else p.ball(s * .5, .12, -.16, .3, hair, { seg: 9, sy: 2.1 }); p.cone(s * .3, 1.16, .16, .22, .36, c, { seg: 7, rz: s * PI / 2 }); } p.ball(0, 1.16, .18, .12, '#ffffff', { seg: 7 }); } });
  const TIM_ = '#8b5cf6', DO = '#ee3a3a', BOYS = [['#2f7fff', '#f3c08f', '#2f2a3d', 1], ['#2fae4e', '#ffdcbc', '#c8662a', 0]], GIRLS = [['#ff86c0', '#ffd9b8', '#8a4b22', 1], ['#ffcf24', '#c98a5a', '#2f2a3d', 0]];
  const OWL = { kind: 'duck', color: '#a5714a', top: TIM_, bottom: '#a5714a', shoes: '#ffab2e', sleeve: '#8a5a38', s: 1.08, extraBody: p => { p.ball(0, .95, .3, .3, '#ffe3bd', { sz: .6, sy: 1.2, seg: 9 }); },
    extraHead: p => { for (const s of [-1, 1]) { p.ball(s * .26, .66, .42, .27, '#ffffff', { seg: 12, sz: .6 }); p.ball(s * .24, .66, .57, .13, INK, { seg: 9, sz: .6 }); p.ball(s * .2, .72, .65, .04, '#ffffff', { seg: 5 }); p.cone(s * .4, 1, 0, .2, .52, '#8a5a38', { seg: 5, rz: -s * .3 }); } } };
  const RONG = { kind: 'frog', color: '#6cc96a', top: DO, bottom: '#57b356', shoes: '#57b356', sleeve: '#6cc96a', belly: '#fff3b0', s: 1.16,
    extraBody: p => { p.cone(0, .55, -.35, .3, 1.3, '#6cc96a', { seg: 8, rx: -1.75 }); for (let i = 0; i < 3; i++) p.cone(0, 1.3 - i * .35, -.4 - i * .1, .14, .34, '#ffd23f', { seg: 5, rx: -1.1 }); for (const s of [-1, 1]) p.ball(s * .66, 1.25, -.42, .42, '#ff9f43', { seg: 9, sy: .8, sz: .18, rz: s * .5 }); },
    extraHead: p => { p.ball(0, .42, .52, .32, '#8fdc8c', { seg: 12, sy: .7, sz: .8 }); for (const s of [-1, 1]) { p.ball(s * .12, .54, .74, .045, INK, { seg: 5 }); p.cone(s * .5, .98, -.12, .13, .5, '#ffd23f', { seg: 6, rz: -s * .45 }); } p.box(0, .28, .74, .3, .05, .04, '#a8434f'); } };

  // ---------- Chuột Túi, em bé trong túi, cây kem
  const FUR = '#c98a52', roo = tui => p => {
    p.ball(0, 1.35, 0, .82, FUR, { seg: 14, sy: 1.25 }); p.ball(0, 2.35, .05, .5, FUR, { seg: 12, sy: 1.1 }); p.ball(0, 1.45, .34, .62, '#ffe8cc', { seg: 12, sy: 1.25, sz: .8 }); p.cyl(0, .75, -.5, .36, 1.9, FUR, { seg: 9, r2: .1, rx: -1.9 });
    p.ball(0, 3.05, .15, .5, FUR, { seg: 14 }); p.ball(0, 2.92, .56, .28, '#ffe8cc', { seg: 10, sy: .8 }); p.ball(0, 3, .82, .1, INK, { seg: 7 });
    for (const s of [-1, 1]) { p.ball(s * .27, 3.7, .02, .17, FUR, { seg: 8, sy: 2.7, rz: -s * .2 }); p.ball(s * .27, 3.7, .12, .09, '#ffb3c4', { seg: 7, sy: 3.4, rz: -s * .2 }); p.ball(s * .2, 3.16, .55, .085, INK, { seg: 8 }); p.ball(s * .22, 3.19, .62, .03, '#ffffff', { seg: 5 }); p.ball(s * .36, 2.95, .5, .1, '#ff9fb2', { seg: 7, sz: .4 }); p.ball(s * .6, .75, .1, .42, FUR, { seg: 10, sy: 1.2 }); p.soft(s * .55, 0, .45, .42, .26, 1.5, '#a86c3a', { b: .1 }); p.cyl(s * .52, 1.75, .3, .12, .75, FUR, { seg: 7, rx: .9, rz: s * .15 }); }
    p.ball(0, 1.12, .62, .56, '#b5763f', { seg: 12, sy: .82, sz: .62 }); p.ring(0, 1.46, .64, .46, .07, '#8a5a34', { seg: 14, rx: PI / 2 });
    if (tui) { p.at(-.25, 1.4, .62, .3, q => ITEM.umbrella(q, LA[0]), .8); p.at(.32, 1.42, .68, 0, q => ITEM.ball(q, LA[1]), .6); p.at(0, 1.5, .82, 0, q => ITEM.hat(q, '#ffd23f'), .55); }
  };
  const joey = p => { p.ball(0, .1, 0, .3, FUR, { seg: 10 }); p.ball(0, .55, .02, .36, FUR, { seg: 12 }); p.ball(0, .46, .3, .18, '#ffe8cc', { seg: 8, sy: .8 }); p.ball(0, .52, .47, .07, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .2, 1, 0, .12, FUR, { seg: 7, sy: 2.4, rz: -s * .3 }); p.ball(s * .14, .63, .31, .07, INK, { seg: 7 }); p.ball(s * .16, .66, .37, .025, '#ffffff', { seg: 5 }); p.ball(s * .27, .22, .22, .11, FUR, { seg: 6 }); } };
  const cone = i => p => { p.cone(0, 1, 0, .34, 1, '#e8ae5f', { seg: 9, rx: PI }); p.ball(0, 1.2, 0, .42, ['#ff8fb0', '#7fdcc0', '#ffe08a', '#b9a2f2'][i % 4], { seg: 11 }); p.ball(0, 1.72, 0, .32, '#ffffff', { seg: 10 }); p.ball(0, 2.08, 0, .12, DO, { seg: 7 }); };
  const TAI = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fffaf0" stroke="${INK}" stroke-width="6"/><path d="M34 46C32 24 48 16 58 20 74 25 76 44 68 55 62 63 62 70 57 77 50 85 38 80 39 70" fill="#ffd0a8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M44 45C44 32 60 30 60 43 60 51 50 50 52 61" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></svg>`;
  const khung = w => p => { p.soft(0, 0, 0, w + .22, 1.52, .2, INK, { b: .1 }); p.soft(0, .1, .06, w, 1.32, .2, '#ffffff', { b: .09 }); p.cone(-.2, .1, 0, .38, .75, INK, { seg: 4, rx: PI, ry: PI / 4 }); p.cone(-.2, .2, .1, .26, .62, '#ffffff', { seg: 4, rx: PI, ry: PI / 4 }); };
  const quay = p => { p.box(0, 0, 0, 3.4, 1, 1.5, '#fff6e6');  p.box(0, 1, 0, 3.7, .16, 1.8, '#c98a4b'); p.sign(0, .1, .84, 'LOST', { w: 2.9, h: .78, bg: TIM_, fg: '#ffffff', frame: '#ffffff' }); };

  async function steps(m, lv) {
    const T = (id, look, c) => {                                         // một vị khách: tự đi bộ tới chỗ của mình
      const v = C.villager(look), r = m.prop(() => {}, 0, 0, 0), a = { id, v, c, g: r.g, x: 0, z: 0, yaw: 0, seat: null, dx: 0, rest: null, hop: 0, noi: false }; r.g.add(v.g); return a;
    };
    const k = one([0, 1]), A = { owl: T('owl', OWL, TIM_), rong: T('rong', RONG, DO), trai: T('trai', boy(...BOYS[k]), BOYS[k][0]), gai: T('gai', girl(...GIRLS[k]), GIRLS[k][0]) }, ban = one(['trai', 'gai']);
    if (lv === 3) { A.trai2 = T('trai2', boy(...BOYS[1 - k]), BOYS[1 - k][0]); A.gai2 = T('gai2', girl(...GIRLS[1 - k]), GIRLS[1 - k][0]); }
    const all = Object.values(A), ten = id => (id === 'us' ? ['rong', ban] : id === 'them' ? ['trai2', 'gai2'] : [id]).map(x => A[x]);
    let khu = 'icecream', S = {}, xong = false; const goc = () => C.place(khu);

    // ---- bong bóng lời của người nói, tai của người nghe, lời bay từ miệng tới tai
    const V = { who: null, txt: '', w: 0, g: null, s: null }, tai = m.prop(p => { p.sign(0, 0, 0, TAI, { w: 1.5 }); }, 0, -30, 0, { shadow: false }), hat = [0, 1, 2, 3].map(() => m.prop(p => p.ball(0, 0, 0, .23, DO, { seg: 8, flat: 1 }), 0, -30, 0, { shadow: false }));
    const talk = (id, txt = '') => {
      const who = id && (id.g ? id : ten(id)[0]); if (who === V.who && txt === V.txt) return; if (V.g) V.g.remove(); V.g = null; V.who = who; V.txt = txt; all.forEach(a => { a.noi = a === who; }); if (!who) return;
      const w = txt.length > 3 ? 2.7 : 2; V.g = m.prop(p => { khung(w)(p); if (txt) p.sign(0, .22, .2, txt, { w: w - .3, h: 1.05, bg: '#ffffff', fg: '#d3264f', board: false }); else for (let i = 0; i < 5; i++) p.part(-.64 + i * .32, .75, .2, q => q.box(0, -.35, 0, .17, .7, .06, DO, { flat: 1 }), (g, t) => { g.scale.y = .5 + .5 * Math.abs(sin(t * 5 + i * 1.3)); }); }, 0, -30, 0, { shadow: false });
    };
    let t0 = C.now; const tick = t => {
      const dt = Math.min(.1, t - t0); t0 = t;
      for (const a of all) {
        const s = a.seat, q = s ? { x: s.x + a.dx, z: s.z } : a.rest; if (!q) continue; let d = hyp(q.x - a.x, q.z - a.z); if (d > 26) { a.x = q.x; a.z = q.z + (s ? -1.5 : 0); d = 1; }
        const go = d > .12, b = Math.min(d, dt * Math.max(7, d * 2.6)); let to = 0; if (go) { a.x += (q.x - a.x) / d * b; a.z += (q.z - a.z) / d * b; to = d > .6 ? Math.atan2(q.x - a.x, q.z - a.z) : 0; } else if (V.who && s && A.owl.seat && !xong) { const o = a === V.who ? A.owl : a === A.owl ? V.who : null; if (o && o.g) to = Math.max(-.55, Math.min(.55, (o.x - a.x) * .09)); }
        a.yaw += (to - a.yaw) * Math.min(1, dt * 9); a.g.position.set(a.x, .14, a.z); a.g.rotation.y = a.yaw; a.g.visible = !(a.an && !s && d < 3); a.v.pose(go && d > .4 ? 'walk' : a.hop || a.vui ? 'cheer' : a.noi ? 'talk' : 'idle', t + a.x);
      }
      for (const s of Object.values(S)) { s.rug.g.position.x += (s.x - s.rug.g.position.x) * Math.min(1, dt * 9); s.rug.g.position.z += (s.z - s.rug.g.position.z) * Math.min(1, dt * 9); }
      const w = V.who, o = A.owl, nghe = w && o.seat && w !== o && w.seat; if (V.g) V.g.g.scale.setScalar(1.2); if (V.g) V.g.g.position.set(w.x + .1, (w.cao || 3.75) + sin(t * 3) * .06, w.z + .2); tai.g.position.set(o.x, nghe ? 3.75 : -30, o.z + .1); tai.g.scale.setScalar(1.15 + .08 * sin(t * 5));
      hat.forEach((h, i) => { const u = (t * .55 + i / 4) % 1; if (nghe) { h.g.position.set(w.x + (o.x - w.x) * u, 4.45 + sin(u * PI) * .9, w.z - .15); h.g.scale.setScalar(.4 + sin(u * PI)); } else h.g.position.y = -30; });
    };
    C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));

    // ---- chỗ đứng của một câu: mỗi bạn một tấm thảm cùng màu áo, nhóm thì chung một thảm
    const bay = (ids, dz = -2.1) => {
      Object.values(S).forEach(s => s.rug.remove()); S = {}; const at = goc(), L = m.lay(ids.length, at, {}); all.forEach((a, i) => { a.seat = null; a.hop = 0; a.an = true; a.rest = { x: at.x + (i % 2 ? 13 : -13), z: at.z - 6.6 - (i >> 1) }; });
      ids.forEach((id, i) => { const l = ten(id), c = id === 'us' ? '#5fb8ff' : id === 'them' ? '#ffa3c4' : l[0].c, x = L[i].x, z = L[i].z + dz; S[id] = { id, x, z, c, l, rug: m.prop(p => { if (l.length > 1) { p.slab(0, 0, 5.2, 2.5, '#ffffff', .06); p.slab(0, 0, 4.9, 2.2, c, .08); } else { p.disc(0, 0, 1.35, '#ffffff', .06); p.disc(0, 0, 1.2, c, .08); } }, x, 0, z, { shadow: false }) }; l.forEach((a, j) => { a.seat = S[id]; a.dx = l.length > 1 ? (j ? 1.15 : -1.15) : 0; }); }); return S;
    };
    const cam = (n, o) => ({ x: goc().x, z: goc().z - .9, y: 2.1, yaw: 0, dist: n > 3 ? 21.5 : 20, pitch: .55, ...o }), camM = (n, o) => ({ ...cam(n, o), x: 0, z: (o && o.dz) || -1.6 });
    const yen = async () => { for (let i = 0; i < 30 && all.some(a => { const q = a.seat ? { x: a.seat.x + a.dx, z: a.seat.z } : a.an ? null : a.rest; return q && hyp(q.x - a.x, q.z - a.z) > .5; }); i++) await m.nap(120); };      // đợi các bạn đứng vào chỗ rồi mới nói
    const row = (sp, ...o) => ['owl', sp, ...G.shuffle(o)];
    // sáng lên và quay cận cảnh một bạn khi đang nói về bạn ấy
    const lit = async (id, t) => { const s = S[id], cu = C.view.shot; C.shot({ x: s.x, z: s.z + .6, y: 2.4, yaw: 0, dist: 12.5, pitch: .3 }); s.l.forEach(a => { a.hop = 1; }); await m.say(t); s.l.forEach(a => { a.hop = 0; }); if (C.view.shot) C.shot(cu); };
    const tell = (id, l) => { const s = S[id]; if (s && V.who !== s.l[0]) talk(id); return m.say(l, 'khach'); };
    let told = null, heard = false; const intro = async (sp, again) => { await yen(); talk(sp, V.who && S[sp].l[0] === V.who ? V.txt : ''); if (told === sp && !again) return; told = sp; await lit(sp, P.talk); if (heard) return; heard = true; await lit('owl', P.hear); };
    const sents = t => (t.neg ? t.neg.map(w => EN(isnt(w, t.x))) : [EN(is(t.w, t.x))]), gloss = w => m.say([EN(w), VI[w]]);
    const vui = async (id, ms = 900) => { S[id].l.forEach(a => { a.hop = 1; }); await m.nap(ms); if (S[id]) S[id].l.forEach(a => { a.hop = 0; }); };
    const giang = async (t, x, multi) => {                               // vì sao món đồ này không phải của bạn x
      const w = nhom(x, t.sp); talk(t.sp); await lit(x, AT[w]);
      if (t.neg) { if (t.neg.includes(w)) await m.say([EN(isnt(w, t.x)), P.not]); await m.say(P.left); return; }
      if (multi && t.w === 'my') await lit(t.sp, P.talk); await gloss(t.w);
    };
    const nhan = (its, multi) => its.map(t => `${multi ? { trai: 'Bạn trai: ', gai: 'Bạn gái: ' }[t.sp] : ''}${sents(t).map(x => x.slice(4)).join(' ')}`).join(' '), khoa = its => `tra-${its.map(t => `${t.x}-${t.neg ? 'khong-' + t.neg.join('-') : t.w}-${t.sp}`).join('-')}`;
    const dat = (t, id, j = 0) => m.prop(p => ITEM[t.x](p, t.c), S[id].x + (S[id].l.length > 1 ? 0 : .95) + j * .3, .12, S[id].z + .95 + j * .4, { s: .95, sr: .6 });

    // ---- TRẢ ĐỒ 1: đội từng món tới tận nơi
    const tra = async (ids, its, mo) => {
      bay(ids); const da = [];
      await m.sort({ key: khoa(its), label: nhan(its), at: khu, keep: true, shot: cam(ids.length), bins: ids.map(id => ({ id, color: S[id].c, y: 1.5, build: p => { p.part(0, 0, 0, () => {}, g => { const q = g.parent.position, s = S[id]; if (s) { s.x = q.x; s.z = q.z - 2.1; } }); } })),
        items: its.map(t => ({ ...t, bin: owner(t.w, t.sp), build: p => ITEM[t.x](p, t.c) })), ask: async a => { await m.say(mo || P.back); await intro(its[0].sp, a); }, show: t => tell(t.sp, sents(t)),
        explain: (t, b) => giang(t, b.id), brief: t => (t.neg ? m.say(P.left) : gloss(t.w)), placed: async t => { da.push(dat(t, t.bin, da.filter(d => d.bin === t.bin).length)); da[da.length - 1].bin = t.bin; await vui(t.bin, 700); if (t.neg) await tell(t.sp, EN(is(t.w, t.x))); } });
      da.forEach(d => d.remove());
    };

    // ---- TRẢ ĐỒ 2: vài món nằm giữa sân, nhấc món nào thì chủ câu nói đọc lại; đặt xong hết mới vào ô tích
    const traHet = async (ids, its) => {
      bay(ids); const at = goc(), L = m.lay(ids.length, at, {}), want = its.map(t => owner(t.w, t.sp)), multi = its.some(t => t.sp !== its[0].sp); let o = its.map(() => null), cam_ = null, thu = []; const X = its.map((_, i) => (i ? 3 : -3)), vat = [], nha = [], cho = {};
      const ve = () => its.forEach((t, i) => { const v = vat[i], s = o[i] && S[o[i]], j = o[i] ? thu.filter(n => o[n] === o[i]).indexOf(i) : 0; v.g.visible = cam_ !== i; nha[i].off = !!s || cam_ === i; if (nha[i].off) nha[i].armed = false; v.g.position.set(s ? s.x + (j ? -1 : 1) : at.x + X[i], s ? .3 : .2, s ? s.z + 1 : at.z + 1.2); });
      const cat = () => { if (cam_ !== null) m.carry(null); cam_ = null; }, nhac = i => { cat(); cam_ = i; o[i] = null; thu = thu.filter(n => n !== i); m.carry({ build: p => ITEM[its[i].x](p, its[i].c) }); ve(); quiet(tell(its[i].sp, sents(its[i]))); };
      const de = (i, id) => { if (cam_ === i) cat(); o[i] = id; thu = [...thu.filter(n => n !== i), i]; ve(); }, vao = id => { if (cam_ !== null) return de(cam_, id); const i = thu.find(n => o[n] === id); if (i != null) nhac(i); };
      await m.make({ key: khoa(its), label: nhan(its, multi), at: khu, okAt: [9, 4.4], shot: camM(ids.length, { dz: -1.2, dist: ids.length > 3 ? 22 : 20 }),
        build(api) { ids.forEach((id, i) => { cho[id] = api.pad(L[i].x - at.x, L[i].z - at.z, '', () => vao(id), { color: S[id].c, y: 1.5 }); }); its.forEach((t, i) => { vat.push(m.prop(p => ITEM[t.x](p, t.c), at.x + X[i], .1, at.z + 1.2, { s: 1.15, sr: .7 })); nha.push(api.pad(X[i], 1.2, '', () => nhac(i), { pad: false, y: .2, r: 1.5, build: p => { p.disc(0, 0, 1.25, '#ffffff', .06); p.disc(0, 0, 1.08, '#ffe27a', .08); } })); }); },
        check: () => { const i = o.findIndex((x, j) => x !== want[j]); return i < 0 || { i, x: o[i] }; }, reset: () => { cat(); o = o.map((x, i) => (x === want[i] ? x : null)); thu = thu.filter(i => o[i]); ve(); }, wrong: () => its.forEach((t, i) => de(i, i ? want[i] : ids.find(x => x !== want[0]))),
        solve: async fast => { for (let i = 0; i < its.length; i++) { if (o[i] === want[i]) continue; talk(its[i].sp); de(i, want[i]); if (!fast) await vui(want[i], 600); } },
        di: () => { const i = cam_ !== null ? cam_ : o.findIndex((x, j) => x !== want[j]); return i < 0 ? [] : cam_ !== null ? [cho[want[i]]] : [o[i] ? cho[o[i]] : nha[i], cho[want[i]]]; },
        ask: async a => { await m.say(P.back); if (multi) await m.say(P.turn); if (multi) await yen(); else await intro(its[0].sp, a); for (const [i, t] of its.entries()) { if (multi && told !== t.sp) { told = t.sp; } talk(t.sp); quiet(nhun(vat[i])); await m.nap(multi ? 400 : 60); await tell(t.sp, sents(t)); } },
        explain: r => (r.x ? giang(its[r.i], r.x, multi) : m.say(N.con)), brief: r => (r.x ? gloss(its[r.i].w) : m.say(N.con)),
        after: async () => { for (const [i, t] of its.entries()) { quiet(vui(want[i])); await tell(t.sp, EN(is(t.w, t.x))); } } });
      vat.forEach(v => v.remove()); nha.forEach(s => s.kill());
    };
    const nhun = v => { const y = v.g.position.y; return m.tween(700, u => { v.g.position.y = y + sin(u * PI) * .9; }); };

    // ---- TÌM: mỗi bạn mất một món cùng loại, màu nào của bạn áo màu ấy. Nhặt rồi đội tới cho chủ
    const tim = async (ids, sp, w) => {
      bay(ids); const at = goc(), x = one(TIM), chu = owner(w, sp), n = ids.length, e = one([-1, 1]), spots = [...(n > 3 ? [[-5.4, 0], [0, -.4], [5.4, 0]] : [[-3.3, 0], [3.3, 0]]), [e * 8.4, 2.6]].map(([x, z]) => ({ x: at.x + x, z: at.z + z }));       // nằm lệch, không món nào ở ngay trước mặt chủ
      await m.collect({ key: `tim-${w}-${x}-${sp}`, label: find(w, x), at: khu, spots, items: ids.map(id => ({ id, ok: id === chu, y: .4, pad: false, build: p => { p.disc(0, 0, 1.3, '#ffffff', .05); p.at(0, .06, 0, 0, q => ITEM[x](q, S[id].c), 1.3); } })), shot: cam(n, { dist: n > 3 ? 22 : 20 }), ask: async a => { await m.say([N.tim, N.mau]); await intro(sp, a); await tell(sp, EN(find(w, x))); },
        explain: async o => { await lit(o.id, AT[word(o.id, sp)]); await gloss(w); }, brief: () => gloss(w),
        found: async () => { m.carry({ build: p => ITEM[x](p, S[chu].c) }); await m.walk(S[chu].x - .4, S[chu].z + 2.2); m.carry(null); const v = m.prop(p => ITEM[x](p, S[chu].c), S[chu].x + 1, .12, S[chu].z + .9, { sr: .6 }); C.player.yaw = PI; quiet(vui(chu)); await tell(sp, EN(is(w, x))); v.remove(); } });
    };

    // ---- NÓI: món đồ đã nằm cạnh chủ, bạn đang nói thiếu một từ. Đứng lên tấm chữ thì chữ bay vào bong bóng, bạn ấy đọc cả câu
    let biet = false; const noi = async (ids, sp, w, ws) => {
      bay(ids, -1.6); talk(sp, '?'); const x = one(IS), chu = owner(w, sp), n = ws.length, tam = {}; let v = null; const vat = m.prop(p => { p.ring(0, .12, 0, 1.15, .12, '#ffd23f', { rx: PI / 2, seg: 22 }); p.disc(0, 0, 1.1, '#fff3b0', .05); p.at(0, .08, 0, 0, q => ITEM[x](q, LA[0]), 1.15); }, S[chu].x + (S[chu].l.length > 1 ? 0 : 1.05), 0, S[chu].z + 1, { shadow: false }), nh = t => { vat.g.scale.setScalar(1 + .05 * sin(t * 6)); }; C.W.ticks.add(nh); m.clean(() => C.W.ticks.delete(nh));
      const chon = u => { v = u; talk(sp, u || '?'); };
      await m.make({ key: `noi-${w}-${x}-${sp}`, label: `Bạn đang nói: ${is(w, x)}`, at: khu, okAt: [9, 4.4], shot: camM(ids.length, { dz: -1.2, dist: ids.length > 3 ? 22 : 20 }),
        build(api) { ws.forEach((u, i) => { tam[u] = api.pad((i - (n - 1) / 2) * (n > 2 ? 4.7 : 5.4), 1, '', () => { chon(u); quiet(m.say(EN(is(u, x)), 'khach')); }, { y: .5, color: '#ffd97a', build: p => { p.box(0, .1, -1.25, .22, .5, .16, '#8a5a34'); p.sign(0, .5, -1.2, u, { w: 2.5, h: 1.25, bg: '#ffffff', fg: '#d3264f', frame: INK }); } }); }); },
        check: () => v === w || { v }, reset: () => chon(null), wrong: () => chon(ws.find(u => u !== w)), solve: async fast => { chon(w); if (!fast) await m.nap(700); }, di: () => (v === w ? [] : [tam[w]]),
        ask: async a => { await m.say(biet && !a ? P.say : [P.say, N.da]); biet = true; await intro(sp, a); talk(sp, v || '?'); }, explain: async r => { if (!r.v) return m.say(N.da); await m.say([P.chose, EN(r.v), VI[r.v]]); await lit(chu, AT[w]); }, brief: r => (r.v ? gloss(w) : m.say(N.da)),
        after: async () => { talk(sp, w); quiet(vui(chu)); await m.say(EN(is(w, x)), 'khach'); } });
      vat.remove(); C.W.ticks.delete(nh); talk(null);
    };

    // ---- giữa truyện: Chuột Túi ôm hết đồ, nhảy sang Sở Thú
    const nhay = async (r, x, z, ms, cao = 1.6) => { r.g.rotation.y = Math.atan2(x - r.x, z - r.z); await r.move(x, 0, z, ms, cao); };
    let tuiCu; const duoi = async () => {
      const at = goc(), Z = C.place('zoo'); C.freeze(true); talk(null); quiet(m.walk(at.x + 1, at.z + 2)); C.shot({ x: at.x - 6.5, z: at.z - 4, y: 2.4, yaw: 0, dist: 16, pitch: .3 });
      const r = tuiCu = m.prop(roo(true), at.x + 1, 0, at.z - 6.6, { s: 1.05, sr: 1.3 }); all.forEach(a => { a.seat = null; a.an = false; a.rest = { x: at.x + 5 + (all.indexOf(a) % 3) * 2.4, z: at.z - 5 + (all.indexOf(a) >> 1) * 2 }; }); Object.values(S).forEach(s => s.rug.remove()); S = {}; quay_.forEach(q => q.remove());
      const loi = quiet(m.say(N.mat)); await nhay(r, at.x - 4.5, at.z - 3.8, 800); G.sfx('pop'); await nhay(r, at.x - 9.5, at.z - 1.5, 800); r.g.rotation.y = .3; await m.nap(350); await loi;
      C.shot(null); while (C.player.frozen) C.freeze(false);
      // nhảy trước mặt bé theo đúng đường bé đi
      const E = { x: Z.x + 8.6, z: Z.z - 2.4 }, pts = [{ x: r.x, z: r.z }, ...C.path(r.x, r.z, E.x, E.z).slice(1)]; let i = 1, ban_ = false, het = false; m.clean(() => { het = true; });
      const chay = t => { if (het || ban_ || i >= pts.length) return; if (hyp(C.player.x - r.x, C.player.z - r.z) > 12) { r.g.rotation.y = Math.atan2(C.player.x - r.x, C.player.z - r.z); return; } const e = pts[i], d = hyp(e.x - r.x, e.z - r.z); if (d < .3) { i++; return; } const b = Math.min(4, d), u = b / d; ban_ = true; quiet(nhay(r, r.x + (e.x - r.x) * u, r.z + (e.z - r.z) * u, 420, 1.3)).then(() => { ban_ = false; }); };
      C.W.ticks.add(chay); m.clean(() => C.W.ticks.delete(chay)); await m.go({ x: Z.x + 4, z: Z.z + 1.5 }, { say: N.theo, icon: '🦘' }); C.W.ticks.delete(chay); het = true; await m.nap(460);
      khu = 'zoo'; r.x = E.x; r.z = E.z; r.g.position.set(E.x, .14, E.z); r.g.rotation.y = -.5; C.freeze(true); all.forEach((a, j) => { a.rest = { x: Z.x - 7 + j * 2, z: Z.z - 5 }; });
      C.shot({ x: E.x - 1.6, z: E.z + 1, y: 2, yaw: 0, dist: 12, pitch: .28 }); await m.walk(E.x - 3.6, E.z + 2.2); C.player.yaw = 1.9; const k2 = t => { r.g.position.y = .14 + Math.abs(sin(t * 6)) * .25; }; C.W.ticks.add(k2); m.clean(() => C.W.ticks.delete(k2)); await m.say([N.tui1, N.tui2], 'tui'); C.W.ticks.delete(k2); r.g.position.y = .14;
      r.remove(); tuiCu = m.prop(roo(false), Z.x + 12.2, 0, Z.z - 7.6, { s: 1.05, ry: -.5, sr: 1.3 }); C.shot(null); while (C.player.frozen) C.freeze(false);
    };

    // ---------- mở màn: quầy của Cú Mèo
    const B = goc(), quay_ = [m.prop(quay, B.x - 11.3, 0, B.z - 7.4, { ry: .25, sr: 2 }), ...[['hat', '#ffd23f', -1.1], ['ball', LA[1], 0], ['bag', LA[0], 1.1]].map(([x, c, d]) => m.prop(p => ITEM[x](p, c), B.x - 11.3 + d, 1.15, B.z - 7.4 - d * .25, { shadow: false }))];
    const xs = some(IS, 6), it = (i, w, sp, o) => ({ x: xs[i], w, sp, c: LA[i % 2], ...o }), hh = some(['his', 'her'], 2);
    const sp = one(['trai', 'gai']), oth = sp === 'trai' ? 'gai' : 'trai', cs = can(sp), RT = () => row('rong', 'trai', 'gai');
    if (lv === 1) {
      const [p, q] = some(['my', hh[0]], 2);
      await tra(RT(), [it(0, hh[0], 'rong')]); await tim(RT(), 'rong', hh[1]); await traHet(RT(), [it(1, p, 'rong'), it(2, q, 'rong')]); await duoi();
      await noi(RT(), 'rong', hh[0], some(['his', 'her'], 2)); await tim(RT(), 'rong', one(['my', 'your']));
    } else if (lv === 2) {
      const a = one(['my', 'your']);
      await traHet(RT(), some(W, 2).map((w, i) => it(i, w, 'rong'))); await noi(RT(), 'rong', a, some(['my', 'your', hh[0]], 3)); await tim(row(sp, oth), sp, one(cs)); await duoi();
      await tra(RT(), some(W, 3).map((w, i) => it(i + 2, w, 'rong'))); await noi(RT(), 'rong', hh[1], some(['his', 'her', a], 3)); await traHet(row(sp, oth), some(cs, 2).map((w, i) => it(i, w, sp)));
    } else {
      const T3 = some(['trai', 'gai'], 2), T6 = some(T3, 2), n3 = some(cs, 3), ow = some(['our', 'their'], 2), nh = () => G.shuffle(['owl', 'us', 'them']), hai = () => G.shuffle(['owl', 'trai', 'gai']);
      await traHet(hai(), [it(0, 'my', T3[0]), it(1, one(can(T3[1]).filter(w => w !== 'your')), T3[1])]); await tra(nh(), [it(2, ow[0], 'us'), it(3, one([ow[1], 'your']), 'us')], P.team); await tra(hai(), [it(4, n3[0], sp, { neg: n3.slice(1) })], P.out); await duoi();
      await noi(nh(), 'us', one(['our', 'their']), some(['our', 'their', 'your'], 3)); await tim(hai(), sp, one(cs)); await traHet(hai(), T6.map((s, i) => it(i, one(can(s).filter(w => i || w !== 'my')), s)));
    }

    // ---------- kết: em bé trong túi, rồi kem cho cả nhà
    const Z = goc(), kx = Z.x + 1, kz = Z.z - 2.6, r = tuiCu; xong = true; Object.values(S).forEach(s => s.rug.remove()); S = {}; talk(null); C.freeze(true); all.forEach((a, i) => { const n = all.length, j = i < n / 2 ? i - n / 2 : i - n / 2 + 1; a.seat = null; a.an = false; a.rest = { x: kx + j * 2.5, z: kz - .6 + Math.abs(j) * .5 }; });
    C.pal.spot = { x: kx + 5, z: kz + 3 }; quiet(m.walk(kx - 5, kz + 3)); C.shot({ x: kx, z: kz + .4, y: 2.2, yaw: 0, dist: 11.5, pitch: .24 }); await nhay(r, kx + 5, kz + .4, 700); await nhay(r, kx, kz, 700); r.g.rotation.y = 0; C.player.yaw = 2.6;
    const l1 = quiet(m.say(N.dong)); await m.tween(1700, u => { r.g.rotation.z = sin(u * 40) * .07; r.g.scale.y = 1.05 + sin(u * 33) * .04; }); r.g.rotation.z = 0; r.g.scale.y = 1.05; await l1; await yen();
    const j = m.prop(joey, kx, .7, kz + .72, { s: 1.15, shadow: false }); G.sfx('star'); await j.move(kx, 1.35, kz + .78, 450, .9); const me = { g: r.g, x: kx, z: kz, cao: 4.6 }; talk(me); await m.say(EN(BABY), 'tui'); talk(null);
    all.forEach(a => { a.vui = true; }); C.shot({ x: kx, z: kz + .8, y: 2.6, yaw: 0, dist: 16, pitch: .28 }); G.sfx('win'); all.forEach((a, i) => { const k = m.prop(cone(i), 0, 0, 0, { shadow: false }); a.v.g.add(k.g); k.g.position.set(.55, .75, .72); quiet(m.tween(500, u => k.g.scale.setScalar(.01 + .8 * u))); }); m.carry({ build: cone(0) }); await m.say(N.kem); quiet(m.play('cheer', 1400));
  }

  C.mission({ id: 'c_cuaai', kid: 'bum', thay: 'q_cuaai', area: 'en', skill: 'en.cuaai', title: 'Quầy Đồ Thất Lạc', icon: '🧳', giver: 'nicecream', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, Cú Mèo nhặt được nhiều đồ lắm! Giúp bạn trả nhé.`, end: P.end, steps,
    lines: () => [...Object.values(P), ...Object.values(N), ...Object.values(VI), ...Object.values(AT), ...[BABY, ...WX, ...IS.flatMap(x => [...WX.map(w => is(w, x)), ...W.map(w => isnt(w, x))]), ...TIM.flatMap(x => W.map(w => find(w, x)))].map(EN)] });
})();


// Nhiệm vụ "Đoàn tàu bảy ngày": đoàn tàu một tuần bị Quái Cờ Lê tháo tung. Bum làm trưởng tàu: đẩy Mặt Trời cho đúng buổi, nối bảy toa Monday tới Sunday,
// đuổi xe goòng tới Công Viên, làm việc theo First, Next, Last, rồi thắp đèn toa sinh nhật của Quái. Chuyển từ bài "Một Ngày Của Bum" (day).
(function () {
  const G = window.G, C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', GOLD = '#ffd23f', CREAM = '#fff6e2', NAVY = '#34406b', RED = '#ee4b40', STEEL = '#b9c5d8', SKIN = '#ffcfa3';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (a, n) => G.shuffle(a).slice(0, n), quiet = p => { p && p.catch && p.catch(() => {}); };

  // ---------- kiến thức và lời, giữ nguyên văn bài cũ
  const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], VD = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
  const COL = ['#ff7f8f', '#ffae4d', '#ffe04d', '#7ed957', '#5cc8ff', '#8f9bff', '#d58cff'], PK = ['morning', 'afternoon', 'evening'], FNL = ['First', 'Next', 'Last'];
  const PV = ['Buổi sáng, Mặt Trời vừa mọc. Mình thức dậy và đi học.', 'Buổi chiều, sau bữa trưa. Tan học rồi mình về nhà.', 'Buổi tối, trời tối và có Mặt Trăng. Mình ăn tối rồi đi ngủ.'];
  const ACT = [{ k: 'day', p: 0, i: '⏰', s: 'Bum vừa ngủ dậy.' }, { k: 'truong', p: 0, i: '🎒', s: 'Bum đeo cặp tới trường.' }, { k: 'ansang', p: 0, i: '🥣', s: 'Bum ăn sáng.' }, { k: 've', p: 1, i: '🏠', s: 'Tan học, Bum về nhà.' }, { k: 'bong', p: 1, i: '⚽', s: 'Sau giờ học, Bum đá bóng.' },
    { k: 'ngu', p: 2, i: '🛏️', s: 'Bum lên giường đi ngủ.' }, { k: 'truyen', p: 2, i: '📖', s: 'Bum nghe kể chuyện trước khi ngủ.' }, { k: 'antoi', p: 2, i: '🍲', s: 'Bum ăn tối.' }], act = k => ACT.find(a => a.k === k);
  const ORD = [{ id: 'wash', ask: 'Bean rửa tay. Con xếp ba việc theo thứ tự nhé.', s: ['Làm ướt tay và lấy xà phòng.', 'Chà hai tay thật kỹ.', 'Xả nước cho sạch.'], bad: ['Phải có xà phòng trước, rồi mới chà và xả nước.', 'Nếu xả nước trước khi chà, xà phòng trôi hết mà tay vẫn còn bẩn.'] },
    { id: 'shoe', ask: 'Bum chuẩn bị ra ngoài chơi. Con xếp ba việc theo thứ tự nhé.', s: ['Mang tất vào chân.', 'Mang giày vào.', 'Ra sân chơi.'], bad: ['Tất ở bên trong giày, nên phải mang tất trước.', 'Chưa mang giày mà ra sân thì tất sẽ bẩn và chân sẽ đau.'] }];
  const P = { when: 'Đó là buổi nào trong ngày?', you: 'Con chọn', today: 'Hôm nay là', tomorrow: 'Vậy ngày mai là thứ mấy?', yest: 'Vậy hôm qua là thứ mấy?', miss: 'Đoàn tàu bị thiếu một toa. Đó là ngày nào?', train: 'Mình đọc cả đoàn tàu nhé.', next: 'Ngày mai là toa ngay phía sau hôm nay.', prev: 'Hôm qua là toa ngay phía trước hôm nay.',
    fnl: 'Đầu tiên, tiếp theo, rồi cuối cùng.', need: 'Bây giờ mình cần tìm việc', done: 'Đúng thứ tự rồi.', before: 'Toa ngay phía trước nó là', head: 'Đây là toa đầu tiên của tuần.', so: 'Vậy đáp án là', end: 'Một ngày thật vui! Con xếp ngày giờ giỏi lắm!' };
  // câu có sẵn giọng ở các trò khác
  const O = { bin: 'Con nghe, rồi thả vào đúng buổi nhé.', day: 'Con xếp các buổi từ sáng đến tối nhé.', early: 'Còn buổi khác đến trước buổi này.', swap: 'Hai toa đứng nhầm chỗ. Con đổi lại nhé.', wrongCar: 'Toa này chưa đúng chỗ.', mid: 'Giữa hôm qua và ngày mai là hôm nay.', lday: 'Con nghe lại tên ngày nhé.', lpart: 'Con nghe lại tên buổi nhé.', now: 'Hôm nay là thứ mấy?', sorry: 'Tớ xin lỗi cả phố nhé!' };
  // câu mới
  const S = { hire: 'Bảy toa là bảy ngày. Con làm trưởng tàu nhé?', off: 'Hi hi! Tớ tháo tung đoàn tàu này!', spin: 'Quái đẩy cả Mặt Trời chạy lung tung rồi!', sun: 'Con đẩy Mặt Trời tới đúng buổi nhé.', three: 'Con nối ba toa theo đúng thứ tự nhé.', run: 'Tớ ôm một toa ra Công Viên chơi đây!', ride: 'Con lên xe goòng đuổi theo nhé.', play: 'Mình chơi trượt voi đã, rồi tớ trả toa nhé!', back: 'Vui quá! Tớ trả toa này. Cho tớ về ga với!',
    why: 'Tớ tháo toa để tìm ngày sinh nhật của tớ!', bd1: 'Sinh nhật tớ là ngày mai đó!', bd0: 'Sinh nhật tớ là hôm nay đó!', lamp: 'Con thắp đèn cho toa ấy nhé.', dark: 'Con chưa thắp đèn toa nào.', two: 'Con thắp đèn đúng ngày, rồi đẩy Mặt Trời nhé.', dawn: 'Sáng rồi! Tới sinh nhật Quái rồi!', gift: 'Đoàn tàu bảy ngày này tặng con đó!' };
  const homqua = i => `Hôm qua là ${VD[i]}.`, ngaymai = i => `Ngày mai là ${VD[i]}.`, dola = i => `Đó là ${VD[i]}.`;
  const story = h => [`Chào ${h}! Mình cùng đi một ngày với đoàn tàu nhé.`, S.hire];

  // ---------- hình trên nhãn
  const pic = (s, px = 92) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px">${s}</svg>`, disc = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="${INK}" stroke-width="3"/>`;
  const PA = [`<rect x="1" y="1" width="98" height="98" rx="16" fill="#ffd9b0"/>${disc(50, 62, 22)}<path d="M50 30v-12M24 40l-9-9M76 40l9-9" stroke="#ffb300" stroke-width="6" stroke-linecap="round"/><path d="M1 64q48-14 98 0v20a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#7ed06a" stroke="${INK}" stroke-width="3"/>`,
    `<rect x="1" y="1" width="98" height="98" rx="16" fill="#8fd8ff"/>${disc(66, 30, 17)}<ellipse cx="30" cy="34" rx="18" ry="9" fill="#fff"/><path d="M1 66q48-14 98 0v18a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#7ed06a" stroke="${INK}" stroke-width="3"/><path d="M26 66V48l14-12 14 12v18z" fill="#ff9f6b" stroke="${INK}" stroke-width="3"/>`,
    `<rect x="1" y="1" width="98" height="98" rx="16" fill="#34306e"/><path d="M64 14a22 22 0 1 0 18 34 18 18 0 0 1-18-34z" fill="#fff3c4" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="22" r="3" fill="#fff"/><circle cx="38" cy="42" r="2.5" fill="#fff"/><path d="M1 72q48-14 98 0v12a15 15 0 0 1-15 15H16A15 15 0 0 1 1 84z" fill="#3f7d5a" stroke="${INK}" stroke-width="3"/>`];
  const arrow = d => pic(`<g transform="${d < 0 ? 'translate(100 0) scale(-1 1)' : ''}"><path d="M8 68Q30 18 66 34" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M8 68Q30 18 66 34" fill="none" stroke="#ff9f43" stroke-width="11" stroke-linecap="round"/><path d="M62 12L96 48L52 56Z" fill="#ff9f43" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`, 78);

  // ---------- vật 3D
  const wheel = (p, x, z, r = .32) => { p.cyl(x, r, z - .08, r, .16, NAVY, { rx: PI / 2, seg: 12 }); p.cyl(x, r, z + .06, r * .55, .08, CREAM, { rx: PI / 2, seg: 8 }); };
  // hàng trên nóc mỗi toa, mỗi ngày một món
  const LOAD = [p => { p.soft(0, 0, 0, .8, .75, .55, '#4d8fe0', { b: .15 }); p.box(0, .12, .29, .5, .3, .08, GOLD); }, p => { p.ball(0, .42, 0, .42, '#ffffff', { seg: 9 }); for (const [x, y] of [[0, .45], [-.3, .65], [.3, .62]]) p.ball(x, y, .34, .11, INK, { seg: 5, sz: .4 }); }, p => { p.cyl(0, 0, 0, .45, .55, RED, { seg: 11 }); p.cyl(0, .5, 0, .48, .1, CREAM, { seg: 11 }); p.cyl(0, 0, 0, .48, .1, GOLD, { seg: 11 }); },
    p => { [RED, '#5cc8ff', GOLD].forEach((c, i) => p.box((i - 1) * .06, i * .24, 0, .95 - i * .1, .2, .65, c)); }, p => { p.cyl(0, 0, 0, .35, .28, '#c98a4b', { r2: .42, seg: 9 }); for (const x of [-.22, 0, .22]) { p.cyl(x, .2, 0, .04, .5, '#4aa84e', { seg: 5 }); p.ball(x, .75, 0, .17, x ? '#ff7aa2' : GOLD, { seg: 6 }); } },
    p => { for (const [x, y, c] of [[-.35, 1, RED], [.35, .95, GOLD], [0, 1.25, '#7ed957']]) { p.cyl(x * .5, 0, 0, .02, y, CREAM, { seg: 4, rz: -x * .5 }); p.ball(x, y, 0, .28, c, { seg: 8, sy: 1.15 }); } }, p => { p.ball(0, .5, 0, .38, GOLD, { seg: 10 }); for (let i = 0; i < 8; i++) p.cone(Math.cos(i * PI / 4) * .42, .5 + Math.sin(i * PI / 4) * .42, 0, .12, .28, '#ff9f43', { seg: 4, rz: i * PI / 4 - PI / 2 }); for (const s of [-1, 1]) p.ball(s * .13, .56, .35, .05, INK, { seg: 5 }); }];
  // biển tên: chữ dài (Wednesday, Thursday, Saturday) bị ép nhỏ theo bề ngang nên kéo cao lên cho bé dễ nhìn
  const bien = (p, t) => { const k = t.length > 8 ? 1.6 : t.length > 7 ? 1.35 : 1.1, M = p.M; p.M = M.clone().multiply(new window.THREE.Matrix4().makeScale(1, k, 1)); p.sign(0, .56 / k, .79, t, { w: 2.64, h: 1.1 / k, bg: '#fffaf0', fg: INK, board: false }); p.M = M; };
  // toa tàu: dài theo trục x, biển tên quay về phía bé
  const car = (p, i, o = {}) => { p.box(0, .32, 0, 2.7, .2, 1.3, NAVY); p.box(0, .5, 0, 2.72, 1.25, 1.5, COL[i], { top: COL[i] }); p.box(0, 1.72, 0, 2.86, .12, 1.64, CREAM); p.box(1.5, .4, 0, .4, .12, .2, NAVY); for (const x of [-.85, .85]) for (const z of [-.7, .78]) wheel(p, x, z); bien(p, D[i]); if (o.load !== false) p.at(0, 1.84, 0, 0, LOAD[i]); };
  const ghost = p => { p.box(0, .32, 0, 2.7, .16, 1.3, '#c9c2d6'); for (const x of [-1, 1]) p.box(x * 1.28, .45, .7, .12, 1.3, .12, '#ffffff'); p.box(0, 1.7, .7, 2.7, .12, .12, '#ffffff'); for (const x of [-.85, .85]) wheel(p, x, .78); p.sign(0, .52, .72, '?', { w: 1.1, h: 1.1, bg: 'none', fg: '#e23d4f', board: false }); };
  const cover = p => { for (let i = 0; i < 7; i++) p.box(-1.17 + i * .39, .52, .86, .39, 1.2, .1, i % 2 ? CREAM : '#a99fc4', { flat: 1 }); p.cyl(-1.4, 1.74, .9, .06, 2.8, GOLD, { rz: -PI / 2, seg: 6 }); };
  const engine = p => { p.box(0, .32, 0, 2.7, .25, 1.4, NAVY); p.cyl(1, 1.25, 0, .66, 2.05, RED, { rz: PI / 2, seg: 14 }); p.cyl(-1, 1.25, 0, .7, .2, GOLD, { rz: PI / 2, seg: 14 }); p.box(.85, .55, 0, 1.15, 1.95, 1.5, RED); p.box(.85, 1.25, .76, .75, .85, .06, '#8fd9ff'); p.box(.85, 2.5, 0, 1.5, .16, 1.8, NAVY); p.cyl(-.75, 1.75, 0, .2, .55, NAVY, { r2: .34, seg: 9 }); p.ball(0, 1.95, 0, .24, GOLD, { seg: 8 }); p.box(-1.45, .15, 0, .2, .4, 1.4, GOLD); for (const [x, r] of [[-.75, .34], [.1, .34], [.95, .46]]) for (const z of [-.75, .8]) wheel(p, x, z, r); for (const s of [-1, 1]) p.ball(-1.12, 1.42, s * .26, .13, INK, { seg: 6, sx: .5 }); };
  const lamps = p => { for (let i = 0; i < 7; i++) { p.cyl(i * GAP, 0, 0, .07, 3.3, '#5b6478', { seg: 6 }); p.ball(i * GAP, 3.45, 0, .3, '#9aa5bb', { seg: 8 }); } }, glowBall = p => { p.ball(0, 0, 0, .52, '#fff27a', { seg: 11, flat: 1 }); for (let i = 0; i < 8; i++) p.cone(Math.cos(i * PI / 4) * .68, Math.sin(i * PI / 4) * .68, 0, .13, .36, '#ffc61a', { seg: 4, flat: 1, rz: i * PI / 4 - PI / 2 }); };
  const sunD = p => { p.ball(0, 0, 0, 1.15, GOLD, { seg: 16, flat: 1 }); for (let i = 0; i < 12; i++) p.cone(Math.cos(i * PI / 6) * 1.25, Math.sin(i * PI / 6) * 1.25, 0, .26, .62, '#ff9f43', { seg: 4, flat: 1, rz: i * PI / 6 - PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .38, .2, 1.03, .13, INK, { seg: 7, sz: .5 }); p.ball(s * .66, -.12, .9, .17, '#ff9a76', { seg: 7, sz: .4 }); } for (let i = 0; i < 5; i++) { const a = PI * (1.2 + i * .15); p.ball(Math.cos(a) * .32, .02 + Math.sin(a) * .32, 1.1, .06, INK, { seg: 5 }); } };
  const moonD = p => { p.ball(0, 0, 0, 1.05, '#fff3c4', { seg: 16, flat: 1 }); for (const [x, y, r] of [[-.45, .5, .18], [.5, .42, .13], [.1, -.62, .15]]) p.ball(x, y, .85, r, '#e6d79a', { seg: 7, sz: .4 }); for (const s of [-1, 1]) p.box(s * .36, .05, 1, .3, .07, .08, INK); p.box(0, -.3, 1.02, .24, .07, .06, INK); for (const [x, y] of [[-1.9, .8], [1.8, 1.1], [1.9, -.6], [-1.7, -.9]]) p.ball(x, y, 0, .15, '#fffbd0', { seg: 5, flat: 1 }); };
  // Quái Cờ Lê: tròn, lông cam, hai sừng là hai con ốc, một răng, tay cầm cờ lê
  const quai = (p, o = {}) => {
    const F = '#ff8f3f'; p.ball(0, 1.05, 0, .88, F, { seg: 15, sy: 1.02 }); p.ball(0, .82, .36, .6, '#ffe3b8', { seg: 11, sz: .85 }); for (let i = 0; i < 5; i++) p.cone((i - 2) * .16, 1.78 - Math.abs(i - 2) * .05, -.05, .15, .45, '#ffb457', { seg: 5, rz: -(i - 2) * .3 });
    for (const s of [-1, 1]) { p.cyl(s * .5, 1.65, 0, .1, .4, STEEL, { seg: 6, rz: -s * .45 }); p.cyl(s * .67, 2, 0, .24, .18, '#8fa0ba', { seg: 6, rz: -s * .45 }); p.ball(s * .3, 1.38, .68, s < 0 ? .25 : .2, '#ffffff', { seg: 10 }); p.ball(s * .28, 1.38, .86, .1, INK, { seg: 7 }); p.ball(s * .6, 1.08, .6, .13, '#ff6f61', { seg: 7, sz: .5 }); p.ball(s * .36, .16, .18, .28, '#3f7fd0', { seg: 9, sy: .6, sz: 1.4 }); p.ball(s * .9, 1, .18, .2, F, { seg: 8, sy: 1.6, rz: s * .7 }); }
    p.ball(0, 1.02, .8, .26, '#8a3040', { seg: 9, sy: .55, sz: .4 }); p.box(.07, 1.03, .88, .13, .12, .05, '#ffffff');
    if (!o.hat) { p.box(1.12, 1.05, .3, .16, 1, .12, STEEL); p.box(1.12, 2, .3, .5, .18, .14, STEEL); for (const s of [-1, 1]) p.box(1.12 + s * .19, 2.12, .3, .13, .3, .14, STEEL); } else { p.cone(0, 1.86, .05, .42, .95, '#ff5fa2', { seg: 11 }); p.ball(0, 2.85, .05, .15, GOLD, { seg: 7 }); for (const [x, y] of [[-.12, 2.1], [.13, 2.3]]) p.ball(x, y, .32, .07, '#ffffff', { seg: 5 }); }
  };
  // Quái Ốc Vít: bạn của Quái Cờ Lê, cao gầy, màu ngọc, một mắt, đội mũ ốc sáu cạnh; khung đặt cạnh sân lúc hỏi
  const ocVit = p => {
    const F = '#35bfae', L = '#9af0df', H = '#7b61d9'; for (let i = 0; i < 4; i++) { p.cyl(0, .3 + i * .36, 0, .5, .2, F, { seg: 8 }); p.cyl(0, .48 + i * .36, 0, .6, .16, L, { seg: 9 }); }
    p.cyl(0, 1.72, 0, .82, .42, H, { seg: 6 }); p.cyl(0, 2.12, 0, .42, .14, GOLD, { seg: 6 }); p.box(.1, 2.22, 0, .1, .22, .1, GOLD, { rz: -.3 });
    p.ball(0, 1.34, .5, .31, '#ffffff', { seg: 8 }); p.ball(.05, 1.32, .76, .14, INK, { seg: 6, sz: .6 }); p.ball(.1, 1.39, .84, .045, '#ffffff', { seg: 4 });
    p.ball(0, .82, .55, .24, '#8a3040', { seg: 7, sy: .5, sz: .5 }); for (const s of [-1, 1]) { p.box(s * .08, .86, .66, .11, .1, .05, '#ffffff'); p.ball(s * .42, .98, .46, .11, '#ff8fb0', { seg: 5, sz: .5 }); p.ball(s * .3, .13, .12, .25, H, { seg: 6, sy: .6, sz: 1.4 }); p.cyl(s * .55, 1, 0, .08, .55, F, { seg: 5, rz: -s * .9 }); p.ball(s * 1.02, 1.36, 0, .17, GOLD, { seg: 5 }); }
  };
  // vật cho từng việc trong ngày
  const THING = {
    day(p) { for (const s of [-1, 1]) { p.cyl(s * .42, 0, 0, .09, .4, NAVY, { seg: 6, rz: -s * .3 }); p.ball(s * .55, 1.88, 0, .32, GOLD, { seg: 9, sy: .75 }); } p.cyl(0, 1.05, -.28, .85, .55, RED, { rx: PI / 2, seg: 18 }); p.cyl(0, 1.05, .26, .7, .06, '#ffffff', { rx: PI / 2, seg: 18, flat: 1 }); p.box(0, 1.03, .34, .08, .5, .04, INK); p.box(0, 1.03, .34, .07, .4, .04, INK, { rz: -2 }); p.box(0, 1.98, 0, .1, .3, .1, NAVY); },
    truong(p) { p.soft(0, .1, 0, 1.5, 1.8, .9, '#4d8fe0', { b: .32 }); p.soft(0, .3, .45, 1.1, .75, .32, '#ffb84d', { b: .12 }); p.box(0, 1.18, .5, 1.3, .1, .08, '#2f66b0'); p.ring(0, 1.95, 0, .24, .07, '#2f66b0', { seg: 12 }); for (const s of [-1, 1]) p.box(s * .84, .4, 0, .16, 1.1, .3, '#2f66b0'); p.ball(0, .7, .64, .1, RED, { seg: 6 }); },
    ansang(p) { p.cyl(0, .1, 0, .55, .72, '#5cc8ff', { r2: 1.02, seg: 16 }); p.cyl(0, .76, 0, .92, .08, '#fffdf4', { seg: 16, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * .5, .88, Math.sin(i * .9) * .45, .15, i % 3 ? '#e8a04c' : RED, { seg: 6 }); p.box(.85, .75, .1, .1, 1, .1, STEEL, { rz: -.6 }); p.cyl(-1.35, .05, .1, .33, .95, '#ffffff', { seg: 10 }); p.cyl(-1.35, .95, .1, .29, .06, '#fff3d6', { seg: 10 }); },
    ve(p) { p.box(0, 0, 0, 1.9, 1.3, 1.4, '#ffe2b0'); p.roof(0, 1.3, 0, 1.9, .95, 2.2, RED, { ry: PI / 2 }); p.box(-.1, 0, .72, .52, .9, .06, '#8a5a3c'); p.box(.6, .55, .72, .42, .42, .06, '#8fd9ff'); p.box(-.65, 1.6, -.2, .28, .75, .28, '#c98a4b'); p.ball(.02, .45, .78, .05, GOLD, { seg: 5 }); },
    bong(p) { p.ball(0, .8, 0, .8, '#ffffff', { seg: 14 }); for (const [x, y, z] of [[0, .85, .74], [-.55, 1.25, .35], [.55, 1.25, .35], [-.5, .35, .42], [.5, .35, .42], [0, 1.58, 0]]) p.ball(x, y, z, .2, INK, { seg: 6 }); p.box(0, 0, 0, 2.2, .06, 1.6, '#6cc95a'); },
    ngu(p) { p.box(0, .2, 0, 2.5, .35, 1.5, '#b9774a'); p.box(-1.28, 0, 0, .18, 1.5, 1.6, '#a56a42'); p.box(1.28, 0, 0, .18, .9, 1.6, '#a56a42'); p.soft(0, .5, 0, 2.4, .3, 1.4, '#ffffff', { b: .1 }); p.soft(.4, .62, 0, 1.6, .32, 1.46, '#7a8bea', { b: .12 }); p.soft(-.85, .75, 0, .6, .28, 1, '#ffe9a8', { b: .12 }); for (const [x, z] of [[.1, .35], [.7, -.2], [.9, .4]]) p.ball(x, .94, z, .1, GOLD, { seg: 5, sy: .4 }); },
    truyen(p) { for (const s of [-1, 1]) { p.box(s * .72, .45, 0, 1.4, .12, 1.7, RED, { rx: .7, rz: s * .14 }); p.box(s * .7, .56, .03, 1.28, .12, 1.5, '#fffdf4', { rx: .7, rz: s * .14 }); } p.ball(-.7, 1.05, .1, .24, '#ffe27a', { seg: 8 }); p.box(.65, .8, .3, .7, .06, .1, '#8f9bff', { rx: .7 }); p.box(.7, 1, .08, .7, .06, .1, '#8f9bff', { rx: .7 }); for (const [x, y] of [[-1.1, 1.7], [0, 2], [1, 1.75]]) p.ball(x, y, -.3, .12, GOLD, { seg: 5 }); },
    antoi(p) { p.cyl(0, .1, 0, .85, .85, RED, { seg: 16 }); p.cyl(0, .92, 0, .92, .08, CREAM, { seg: 16 }); p.cyl(0, .95, 0, .78, .08, '#ffb84d', { seg: 14, flat: 1 }); for (const [x, z, c] of [[-.3, .1, '#7ed957'], [.3, .25, '#ff7a4d'], [.1, -.3, '#fffaf0'], [-.1, .4, '#ff7a4d']]) p.ball(x, 1.04, z, .16, c, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .98, .65, 0, .2, NAVY, { seg: 7, sy: .6 }); p.ball(s * .3, 1.6, 0, .17, '#ffffff', { seg: 6 }); } p.ball(0, 2, 0, .22, '#ffffff', { seg: 7 }); },
  };
  const tap = p => { p.box(0, 0, -.55, .3, 1.75, .25, STEEL); p.box(0, 1.6, -.25, .3, .24, .8, STEEL); p.cyl(0, 1.36, .05, .13, .28, STEEL, { seg: 8 }); p.ball(0, 1.95, -.5, .2, '#5cc8ff', { seg: 7 }); }, hand = (p, x, y, z, s) => { p.ball(x, y, z, .34, SKIN, { seg: 9, sy: .55, sz: 1.1 }); for (let i = 0; i < 4; i++) p.ball(x - .22 + i * .15, y + .03, z + .42, .09, SKIN, { seg: 5, sz: 2 }); p.ball(x + s * .34, y + .05, z + .1, .1, SKIN, { seg: 5, sz: 1.6 }); }, foam = (p, y) => { for (let i = 0; i < 9; i++) p.ball(Math.cos(i * 2.2) * (.3 + i * .05), y + (i % 3) * .2, Math.sin(i * 2.2) * .35 + .15, .14 + (i % 3) * .05, i % 2 ? '#ffffff' : '#d9f1ff', { seg: 7 }); };
  const STEP = { wash: [p => { tap(p); p.box(0, .75, .05, .1, .62, .1, '#7fd0ff'); hand(p, -.05, .55, .05, 1); p.soft(.85, .1, .3, .75, .42, .5, '#ff8fc0', { b: .14 }); p.ball(.85, .6, .3, .12, '#ffffff', { seg: 6 }); }, p => { hand(p, -.24, .6, 0, 1); hand(p, .24, .85, 0, -1); foam(p, .85); }, p => { tap(p); for (const x of [-.12, 0, .12]) p.box(x, .5, .05, .09, .9, .09, '#5cc8ff'); hand(p, -.35, .5, .1, 1); hand(p, .35, .5, .1, -1); for (const [x, y] of [[-.9, 1], [.95, 1.2], [.8, .4]]) { p.box(x, y - .2, .3, .08, .4, .08, GOLD); p.box(x - .2, y - .04, .3, .4, .08, .08, GOLD); } }],
    shoe: [p => { p.cyl(-.25, .5, 0, .36, 1.35, '#ffffff', { seg: 11 }); for (const [y, c] of [[1.5, RED], [1.15, '#5cc8ff']]) p.cyl(-.25, y, 0, .38, .2, c, { seg: 11 }); p.ball(.1, .42, 0, .4, '#ffffff', { seg: 10, sy: .85, sz: .9 }); p.ball(.55, .38, 0, .36, RED, { seg: 9, sy: .85 }); p.ball(-.28, .4, 0, .37, '#ffffff', { seg: 9 }); }, p => { p.soft(0, .05, 0, 2, .28, .85, '#ffffff', { b: .1 }); p.soft(-.45, .25, 0, 1.05, .95, .8, '#3f8fe8', { b: .2 }); p.ball(.45, .45, 0, .52, '#3f8fe8', { seg: 11, sy: .75, sz: .78 }); p.ball(.75, .38, 0, .3, '#ffffff', { seg: 8, sy: .8, sz: 1.1 }); for (const x of [-.05, .2, .42]) p.box(x, .86 - x * .3, 0, .1, .08, .6, '#ffffff'); p.box(-.45, 1.1, 0, .6, .12, .5, INK); }, p => { for (const s of [-1, 1]) p.box(-.8, 0, s * .35, .12, 1.75, .12, '#4d8fe0'); for (let i = 0; i < 4; i++) p.box(-.8, .35 + i * .38, 0, .1, .1, .8, GOLD); p.box(-.45, 1.65, 0, .8, .1, .85, '#4d8fe0'); p.box(.98, .12, 0, .12, 2, .8, RED, { rz: .72 }); for (const s of [-1, 1]) p.box(.98, .14, s * .42, .3, 2, .08, GOLD, { rz: .72 }); }] };
  // hình nhỏ trên nhãn cho ba việc (vẽ như bài cũ)
  const SW = `stroke="${INK}" stroke-width="3.5"`, STEPS = { wash: [`<path d="M20 18h40v14H46v12H34V32H20z" fill="#c3cede" ${SW}/><path d="M40 48v12M34 50v8M46 50v8" stroke="#3fa9f5" stroke-width="4" stroke-linecap="round"/><path d="M14 74q26-20 60 0l-8 20H22z" fill="#ffcfa3" ${SW}/><rect x="66" y="44" width="26" height="18" rx="6" fill="#ff9fc0" ${SW}/>`, `<path d="M8 60q20-26 46-14l24 12-16 24q-30 12-54-22z" fill="#ffcfa3" ${SW}/><path d="M92 46Q66 30 44 48" stroke="${INK}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M92 46Q66 30 44 48" stroke="#ffdcb8" stroke-width="10" stroke-linecap="round" fill="none"/><g fill="#fff" stroke="#7fc6f0" stroke-width="3"><circle cx="26" cy="36" r="10"/><circle cx="46" cy="24" r="13"/><circle cx="68" cy="26" r="9"/><circle cx="74" cy="76" r="9"/></g>`, `<path d="M20 8h40v14H46v10H34V22H20z" fill="#c3cede" ${SW}/><path d="M40 34v26M32 36v22M48 36v22" stroke="#3fa9f5" stroke-width="5" stroke-linecap="round"/><path d="M12 72q28-22 64 0l-8 20H20z" fill="#ffcfa3" ${SW}/><path d="M84 40v16M76 48h16M88 72v10M83 77h10" stroke="#ffb800" stroke-width="4" stroke-linecap="round"/>`].map(s => pic(s)), shoe: ['🧦', '👟', pic(`<path d="M26 92V26M42 92V26M26 40h16M26 56h16M26 72h16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M42 26q12 0 18 24t34 36" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M42 26q12 0 18 24t34 36" stroke="#ff7f8f" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="34" cy="14" r="9" fill="#ffcfa3" stroke="${INK}" stroke-width="3"/>`)] };
  const cake = p => { p.cyl(0, 0, 0, 1.15, .55, '#ff9fc4', { seg: 18 }); p.cyl(0, .52, 0, 1.18, .12, '#ffffff', { seg: 18 }); p.cyl(0, .6, 0, .78, .5, '#fff3d6', { seg: 16 }); p.cyl(0, 1.08, 0, .8, .1, '#ff7aa2', { seg: 16 }); for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.cos(a) * .5, z = Math.sin(a) * .5; p.cyl(x, 1.15, z, .06, .42, COL[i], { seg: 5 }); p.ball(x, 1.68, z, .1, '#ffb800', { seg: 5, sy: 1.6, flat: 1 }); } for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * 1.12, .62, Math.sin(i * PI / 4) * 1.12, .13, RED, { seg: 5 }); };
  C.car({ id: 'goong', name: 'Xe goòng', icon: '🛤️', speed: 17, seat: [0, .62, -.95], seat2: [0, .62, .75], build(p, wh) {
    p.box(0, .5, 0, 1.9, .22, 3.6, '#c98a4b'); for (let i = 0; i < 5; i++) p.box(0, .72, -1.44 + i * .72, 1.94, .04, .08, '#8a5a34'); p.box(0, .5, 1.85, 2, .3, .16, RED); p.box(0, .5, -1.85, 2, .3, .16, RED); for (const z of [-1.2, .5]) p.box(0, .72, z, 1.3, .25, .5, GOLD);
    for (const s of [-1, 1]) p.box(s * .75, .7, -.2, .14, 1, .14, NAVY); p.box(0, 1.62, -.2, 1.65, .12, .14, NAVY); p.part(0, 1.68, -.2, q => { q.box(0, 0, 0, .14, .12, 2, STEEL); for (const s of [-1, 1]) q.box(0, 0, s, .9, .12, .12, RED); }, (g, t) => { g.rotation.x = Math.sin(t * 5) * .28; });
    p.cyl(.85, .7, 1.7, .04, 1.9, CREAM, { seg: 5 }); p.box(.85, 2.1, 1.4, .05, .45, .62, '#7ed957'); for (const s of [-1, 1]) for (const z of [1.15, -1.15]) wh(s * .95, z, .4, RED);
  } });

  const GAP = 3.05, HOUR = [7, 15.5, 20.4], mix = (a, b, u) => a + (b - a) * u;
  const o = c => p => { p.cyl(0, 0, 0, 1.38, .1, INK, { seg: 22 }); p.cyl(0, .04, 0, 1.24, .1, c, { seg: 22, flat: 1 }); };      // ô tròn dưới mỗi toa
  let LM = null; const glow = q => { q.g.traverse(k => { if (k.isMesh && k.material === C.mat()) k.material = LM || (LM = new window.THREE.MeshBasicMaterial({ vertexColors: true })); }); return q; };      // Mặt Trời, Mặt Trăng, đèn: tự sáng, ban đêm không bị tối
  let gift = null;                                                          // quà để lại: tàu bảy ngày chạy vòng quanh bồn hoa, Quái ngồi trên đầu máy
  const leaveGift = () => {
    if (gift) return; const b = C.blocks.train, p = new C.Paint(), q = new C.Paint(); p.ring(0, .1, 0, 1.75, .07, STEEL, { rx: PI / 2, seg: 28 });
    for (let i = 0; i < 8; i++) { const a = i * .62; p.at(Math.cos(a) * 1.75, .06, Math.sin(a) * 1.75, -a - PI / 2, r => { r.box(0, .1, 0, .92, .42, .55, i ? COL[i - 1] : RED); r.box(0, .5, 0, .98, .06, .62, CREAM); for (const x of [-.28, .28]) r.cyl(x, .14, -.32, .14, .64, NAVY, { rx: PI / 2, seg: 8 }); if (!i) { r.box(.2, .5, 0, .42, .4, .5, RED); r.cyl(-.25, .5, 0, .09, .35, NAVY, { r2: .15, seg: 7 }); } }); }
    quai(q, { hat: 1 }); const g = p.mesh(), h = q.mesh(); h.scale.setScalar(.62); h.rotation.y = PI / 2; g.add(h); g.position.set(b.x + 14, .14, b.z + 12.4); C.scene.add(g); gift = g; C.W.ticks.add(t => { g.rotation.y = t * .5; h.position.set(1.75, .92 + Math.abs(Math.sin(t * 3)) * .12, -.1); });
  };

  async function steps(m, lv) {
    const B = C.blocks.train, K = C.blocks.park, bx = B.x, bz = B.z, TZ = bz + 1.2, at = { x: bx, z: bz + 9.5 }, AT = { x: bx, z: bz + 10.8 }, W = C.W, PL = C.player, sx = i => bx - 8.1 + i * GAP, en = i => EN(D[i]), padOf = o => W.pads.find(s => s.o === o);
    const toy = C.toys.train1; if (toy && toy.g) { C.scene.remove(toy.g); m.clean(() => C.scene.add(toy.g)); }          // cất tàu đồ chơi ở phía sau cho dễ nhìn
    m.at = at; const hop = (g, h = .8, ms = 380) => quiet(m.tween(ms, u => { g.position.y = .14 + Math.sin(u * PI) * h; })), say = (t, who) => m.say(t, who || 'quai');
    const VT = { x: bx, z: bz + 6.9, y: 1.2, yaw: 0, dist: 22.3, pitch: .62 }, VS = { x: bx, z: bz + 5, y: 4.3, yaw: 0, dist: 24, pitch: .32 };

    // ---------- đoàn tàu: mỗi chỗ là một toa, một chỗ trống '?', hoặc chưa có gì
    m.prop(p => { for (const z of [-.55, .55]) p.box(0, .02, z, 24.6, .1, .12, STEEL); for (let i = 0; i < 20; i++) p.box(-11.9 + i * 1.25, 0, 0, .4, .06, 1.8, '#b9774a'); }, bx - .5, 0, TZ, { shadow: false }); m.prop(engine, bx - 11.1, 0, TZ, { sr: 1.4 });
    const T = { cars: [], cov: [], kind: [] };
    T.put = (i, kind, from) => { if (T.cars[i]) T.cars[i].remove(); if (T.cov[i]) T.cov[i].remove(); T.cov[i] = T.cars[i] = null; T.kind[i] = kind; if (!kind) return null; const f = from || { x: sx(i), z: TZ }; T.cars[i] = m.prop(kind === 'gap' ? ghost : p => car(p, i), f.x, f.y || 0, f.z, { shadow: false }); if (kind === 'cov') T.cov[i] = m.prop(cover, sx(i), 0, TZ, { shadow: false }); return T.cars[i]; };
    T.set = (o = {}) => D.forEach((_, i) => T.put(i, (o.gap || []).includes(i) ? 'gap' : (o.cov || []).includes(i) ? 'cov' : 'car'));
    T.enter = async o => { T.set(o); G.sfx('star'); await Promise.all(T.cars.concat(T.cov).filter(Boolean).map(c => { const x = c.x; c.x = x + 26; c.g.position.x = c.x; return c.move(x, 0, TZ, 1300); })); };
    T.join = async (i, f) => { const c = T.put(i, 'car', f); await c.move(sx(i), 0, TZ, 750, 1.6); G.sfx('pop'); };
    // đọc tên các toa từ a tới b, toa nào được gọi thì toa ấy nhún lên (cả toa còn nằm ngoài sân)
    const nhun = i => { if (T.cars[i]) hop(T.cars[i].g); if (T.cov[i]) hop(T.cov[i].g); const s = W.pads.find(s => !s.off && s.o.i === i && s.o.loose); if (s) hop(s.pad.g); };
    const read = async (a, b) => { for (let i = a; i <= b; i++) { nhun(i); await m.say(en(i)); await m.nap(90); } };
    const loose = (i, ok, more) => ({ i, ok, loose: true, pad: true, color: '#fff0c9', y: .9, build: p => p.at(0, .1, 0, 0, q => car(q, i)), ...more });

    // ---------- Quái
    let Q = null; const hat = { v: 0 }; const quaiAt = (x, z, y = 0, s = 1) => { if (Q) Q.remove(); Q = m.prop(p => quai(p, { hat: hat.v }), x, y, z, { s }); return Q; };
    const song = t => { if (Q && Q.g.parent) { Q.g.rotation.z = Math.sin(t * 4) * .07; } }; W.ticks.add(song); m.clean(() => W.ticks.delete(song));

    // ---------- Mặt Trời trên đường ray cầu vồng: 0 sáng, 1 chiều, 2 tối. Trời của cả phố đổi theo
    const t0 = C.time ? C.time() : null, setT = h => { if (t0 != null) C.setTime(h); }; let want = null; const giu = () => { if (want != null && t0 != null && Math.abs(((C.time() - want) % 24 + 36) % 24 - 12) > .25) setT(want); }; W.ticks.add(giu); m.clean(() => { W.ticks.delete(giu); want = null; setT(t0); });
    const sky = v => { want = HOUR[v]; setT(want); };
    const Sun = start => {
      const Z = bz - .6, R = 8.7, a = [2.55, 1.42, -.22], s = { v: start, u: start, no: 0 }, rail = m.prop(p => { ['#ff7a6b', GOLD, '#5cc8ff'].forEach((c, i) => p.ring(0, 0, 0, R - i * .22, .11, c, { seg: 44, flat: 1 })); }, bx, 0, Z - .5, { shadow: false }), su = glow(m.prop(sunD, bx, 0, Z, { shadow: false })), mo = glow(m.prop(moonD, bx, 0, Z, { shadow: false }));
      const pose = () => { const u = s.u, i = Math.min(1, Math.floor(u)), an = mix(a[i], a[i + 1], u - i), n = Math.max(0, u - 1), am = mix(3.4, 1.05, n); su.g.position.set(bx + Math.cos(an) * R, Math.sin(an) * R + .2, Z); mo.g.position.set(bx + Math.cos(am) * R, Math.sin(am) * R + .2, Z); mo.g.visible = n > .02; su.g.visible = u < 1.98; want = mix(HOUR[i], HOUR[i + 1], u - i); setT(want); }; pose();
      s.go = (v, ms = 800) => { s.v = v; const no = ++s.no, f = s.u; return m.tween(ms, k => { if (no !== s.no) return; s.u = mix(f, v, k); pose(); }); };
      s.pads = (a2, x, z, cx = 0) => [-1, 1].forEach(d => a2.pad(cx + d * x, z, arrow(d), () => { const v = Math.max(0, Math.min(2, s.v + d)); if (v === s.v) { G.sfx('wrong'); return; } quiet(s.go(v)); quiet(m.say(EN(PK[v]))); }, { color: '#ffd9a0', y: .8 }));
      s.slow = async v => { while (s.v !== v) { const n = s.v + Math.sign(v - s.v); quiet(m.say(EN(PK[n]))); await s.go(n, 1100); await m.nap(350); } };
      s.remove = () => { s.no++; [rail, su, mo].forEach(x => x.remove()); }; return s;
    };
    // TỰ LÀM 1: nghe việc (hoặc nghe tiếng Anh), đẩy Mặt Trời tới đúng buổi
    const sunQ = async (p, x, first) => {
      let st0 = pick([0, 1, 2].filter(v => v !== p)); const s = Sun(st0), thing = x && m.prop(THING[x.k], bx, 0, bz + 3.4, { s: 1.35, sr: 1.4 });
      await m.make({ key: x ? 'buoi-' + x.k : 'nghe-' + PK[p], label: x ? `${x.s} ${PK[p]}` : `Nghe: in the ${PK[p]}`, shot: { z: -4.5, y: 4.3, dist: 24, pitch: .32 }, okAt: [8.5, 1.7], build: a => { s.pads(a, 4.6, -1.1); if (x) m._ic = m.label(`<div class="CT-c item">${x.i}</div>`, { x: bx, y: 4.6, z: bz + 3.4 }, { far: 300, ref: 20 }); },
        check: () => s.v === p || { v: s.v }, reset: () => { quiet(s.go(st0, 500)); }, wrong: () => { quiet(s.go(st0, 50)); }, solve: fast => (fast ? s.go(p, 50) : s.slow(p)),
        ask: again => m.say(x ? [x.s, P.when, ...(first && !again ? [S.sun] : [])] : [S.sun, EN('in the ' + PK[p])]),
        explain: o => m.say([P.you, EN(PK[o.v]), PV[o.v], x ? x.s : EN('in the ' + PK[p])]), brief: () => m.say([PV[p], EN(PK[p])]), after: () => (x ? m.say(EN('in the ' + PK[p])) : null) });
      if (m._ic) { m._ic.remove(); m._ic = null; } if (thing) { quiet(thing.move(bx, 9, bz - 8, 500)); await m.nap(300); thing.remove(); } s.remove(); sky(0);
    };

    // TỰ LÀM 2: bảy ô dưới bảy toa, bước vào ô nào thì đèn toa ấy sáng
    const Lamp = () => { const pole = m.prop(lamps, sx(0), 0, TZ - 1.05, { shadow: false }), ball = glow(m.prop(glowBall, sx(0), 3.45, TZ - .9, { shadow: false })), s = { v: null }; ball.g.visible = false;
      s.on = (v, quick) => { s.v = v; ball.g.visible = v != null; if (v == null) return; ball.g.position.x = sx(v); nhun(v); if (!quick) { G.sfx('star'); quiet(m.say(en(v))); } };
      s.pads = (a, z) => D.forEach((_, i) => a.pad(sx(i) - bx, z, '', () => s.on(i), { pad: false, y: .7, r: 1.5, build: o(COL[i]) })); s.remove = () => { pole.remove(); ball.remove(); }; return s; };

    // ---------- mở màn: Quái tháo tung đoàn tàu
    C.freeze(true); sky(0); T.set(); m.shot({ x: bx, z: bz + 4, y: 2, yaw: 0, dist: 21, pitch: .4 }); quaiAt(sx(6), TZ, 3); await m.nap(500); quiet(Q.move(sx(3), 2.7, TZ + .2, 900, 2)); await m.nap(900); quiet(say(S.off)); await m.nap(500);
    for (let i = 0; i < 7; i++) { G.sfx('pop'); const c = T.cars[i]; quiet(c.move(sx(i) + (i - 3) * 5, 12 + (i % 3) * 3, TZ - 6, 900, 3)); quiet(m.tween(900, u => { c.g.rotation.z = u * (i % 2 ? 5 : -5); })); await m.nap(110); }
    await Q.move(sx(6) + 1, 0, TZ + 2, 700, 2); await m.nap(700); D.forEach((_, i) => T.put(i, null)); Q.remove(); if (lv === 1) await m.say(S.spin);
    while (PL.frozen) C.freeze(false);

    if (lv === 1) {
      const ps = some([0, 1, 2], 2); await sunQ(ps[0], pick(ACT.filter(a => a.p === ps[0])), true); await sunQ(ps[1], pick(ACT.filter(a => a.p === ps[1])));
      // NỐI TOA: ba toa liền nhau còn nằm ngoài sân
      const b = rnd(5); C.freeze(true); m.shot(VT); await T.enter({ gap: [b, b + 1, b + 2] });
      await m.order({ key: 'noi-' + D[b], label: `Nối toa ${D[b]}, ${D[b + 1]}, ${D[b + 2]}`, shot: VT, at: AT, gap: 6.4, lift: false, items: [0, 1, 2].map(k => loose(b + k, null, { pos: k })), ask: async () => { await m.say([S.three, P.train]); await read(0, 6); },
        explain: async (o, pos) => { await m.say([P.you, en(o.i)]); if (b + pos) await read(b + pos - 1, b + pos); else await m.say([P.head, en(0)]); }, brief: (o, pos) => m.say([P.so, en(b + pos)]),
        placed: async o => { const s = padOf(o); s.pad.g.visible = false; await Promise.all([T.join(o.i, { x: s.x, z: s.z }), m.say(en(o.i))]); }, after: P.done });
    } else if (lv === 2) {
      // PHÂN LOẠI: đưa từng việc lên toa buổi sáng, buổi chiều, buổi tối
      const its = G.shuffle(PK.flatMap((_, p) => some(ACT.filter(a => a.p === p), 1))); its.push(pick(ACT.filter(a => !its.includes(a))));
      const coach = p => q => q.at(0, .1, -.2, 0, r => { const c = ['#ffb98a', '#8fd3ff', '#4a4596'][p]; r.box(0, .3, 0, 3.2, .2, 1.5, NAVY); r.box(0, .5, 0, 3.2, .9, 1.7, c); r.box(0, 1.38, 0, 3.4, .12, 1.9, CREAM); for (const x of [-1, 1]) for (const z of [-.8, .9]) wheel(r, x, z, .36); });
      await m.sort({ key: 'ba-buoi', label: 'Xếp việc vào sáng, chiều, tối', shot: { z: at.z - 1, y: 1.8, dist: 21 }, gap: 7.2, bins: PK.map((k, p) => ({ id: p, html: pic(PA[p], 104) + `<small>${k}</small>`, y: 3.9, build: coach(p) })), items: its.map(a => ({ html: a.i, build: p => p.at(0, 0, 0, 0, THING[a.k], .8), bin: a.p, a })), ask: O.bin, show: it => m.say(it.a.s), explain: (it, o) => m.say([P.you, EN(PK[o.id]), PV[o.id], it.a.s]), brief: it => m.say([it.a.s, PV[it.bin], EN(PK[it.bin])]),
        placed: async (it, api) => { const s = W.pads.find(x => x.o.id === it.bin), t = m.prop(THING[it.a.k], PL.x, 2.6, PL.z, { s: .62, shadow: false }); m.carry(null); s.n = (s.n || 0) + 1; await t.move(s.x + (s.n > 1 ? .8 : s.n === 1 ? -.7 : 0), 1.6, s.z - .2, 550, 2); (api.ts = api.ts || []).push(t); }, after: api => { (api.ts || []).forEach(t => t.remove()); } });
      // CHỌN: toa nào còn thiếu
      const t = rnd(6), keep = t ? t - 1 : 1, oth = some([0, 1, 2, 3, 4, 5, 6].filter(i => i !== t && i !== keep), 2); C.freeze(true); m.shot(VT); await T.enter({ gap: [t], cov: oth });
      await m.choose({ key: 'thieu-' + D[t], label: `Toa tàu còn thiếu: ${D[t]}`, shot: VT, at: AT, gap: 6.4, options: [t, ...oth].map(i => loose(i, i === t)), ask: async again => { await m.say(P.miss); for (const s of W.pads.filter(s => !s.off).sort((a, b) => a.x - b.x)) { hop(s.pad.g); await m.say(en(s.o.i)); } },
        explain: async o => { await m.say([P.you, en(o.i), P.train]); await read(0, 6); }, brief: () => m.say(t ? [P.before, en(t - 1), P.so, en(t)] : [P.head, P.so, en(t)]), after: async o => { const s = padOf(o); s.pad.g.visible = false; await Promise.all([T.join(t, { x: s.x, z: s.z }), m.say(en(t))]); } });
    } else {
      // XẾP THỨ TỰ: một ngày từ sáng tới tối
      const set = pick([['day', 'truong', pick(['ve', 'bong']), pick(['antoi', 'truyen', 'ngu'])], ['day', pick(['ve', 'bong']), 'antoi', 'ngu']]).map(act);
      await m.order({ key: 'ngay-' + set.map(a => a.k).join('-'), label: 'Xếp bốn việc từ sáng tới tối', shot: { z: at.z - 1.5, y: 1.6, dist: 22, pitch: .55 }, gap: 5.6, items: set.map((a, pos) => ({ a, pos, html: a.i, y: 2.9, build: p => p.at(0, .15, 0, 0, THING[a.k]) })), ask: async () => { await m.say(O.day); for (const s of W.pads.filter(s => !s.off && s.o.a).sort((a, b) => a.x - b.x)) { hop(s.pad.g); await m.say(s.o.a.s); } },
        explain: (o, pos) => m.say(o.a.p === set[pos].p ? [o.a.s, PV[o.a.p]] : [o.a.s, O.early]), brief: (o, pos) => m.say([PV[set[pos].p], set[pos].s]), placed: (o, pos) => { const s = padOf(o); sky(o.a.p); s.card.innerHTML = String(pos + 1); return m.say(EN(PK[o.a.p])); }, after: P.done }); sky(0);
      // TỰ LÀM: hai toa bị đổi chỗ
      const [i, j] = some([0, 1, 2, 3, 4, 5, 6], 2), dau = () => { const o = [0, 1, 2, 3, 4, 5, 6]; o[i] = j; o[j] = i; return o; }; let sel = null, busy = 0;
      T.order = dau(); C.freeze(true); m.shot(VT); T.set(); const seat = k => { const c = T.cars[T.order[k]]; c.x = sx(k); c.z = TZ; c.y0 = .14; c.g.position.set(sx(k), .14, TZ); }; const all = () => D.forEach((_, k) => seat(k)); all(); G.sfx('star');
      const at0 = k => T.cars[T.order[k]], swap = async (a, b, ms = 700) => { busy++; const A = at0(a), Z = at0(b); [T.order[a], T.order[b]] = [T.order[b], T.order[a]]; try { await Promise.all([A.move(sx(b), 0, TZ, ms, 3.4), Z.move(sx(a), 0, TZ, ms, 1.5)]); } finally { busy--; } };
      const doc = async (a, b) => { for (let k = a; k <= b; k++) { hop(at0(k).g); await m.say(en(T.order[k])); await m.nap(90); } };
      await m.make({ key: 'doi-' + [i, j].sort().map(k => D[k]).join('-'), label: `Đổi lại toa ${D[Math.min(i, j)]} và ${D[Math.max(i, j)]}`, shot: { z: -3, y: 1.2, dist: 21.5, pitch: .62 }, okAt: [6, 2.5], build: a => D.forEach((_, k) => a.pad(sx(k) - bx, -5.6, '', () => { if (busy) return; if (sel === k) { sel = null; quiet(at0(k).move(sx(k), 0, TZ, 200)); return; } if (sel == null) { sel = k; quiet(at0(k).move(sx(k), 1.1, TZ, 250)); quiet(m.say(en(T.order[k]))); return; } const s = sel; sel = null; G.sfx('star'); quiet(swap(s, k)); }, { pad: false, y: .7, r: 1.5, build: o('#fff0c9') })),
        check: () => { const k = T.order.findIndex((v, n) => v !== n); return k < 0 || { k }; }, reset: () => { sel = null; T.order = dau(); all(); }, wrong: () => { const o = [0, 1, 2, 3, 4, 5, 6].filter(k => k !== i && k !== j); T.order = dau(); [T.order[o[0]], T.order[o[1]]] = [T.order[o[1]], T.order[o[0]]]; all(); }, solve: fast => (T.order.every((v, n) => v === n) ? null : swap(i, j, fast ? 50 : 1300)),
        ask: async () => { await m.say(O.swap); await doc(0, 6); }, explain: async o => { hop(at0(o.k).g); await m.say([O.wrongCar, en(T.order[o.k])]); await m.say(o.k ? [P.before, en(T.order[o.k - 1]), P.so, en(o.k)] : [P.head, en(0)]); }, brief: () => m.say(O.swap), after: P.done });
      T.order = null; T.set();
    }

    if (lv > 1) {
      // CHỌN: hôm qua (mức 2), hoặc từ hôm qua suy ra ngày mai (mức 3). Ba toa đang nằm ngoài sân, tàu có ba chỗ trống
      const t = lv === 2 ? 1 + rnd(6) : rnd(5), ans = lv === 2 ? t - 1 : t + 2, near = lv === 2 ? [t < 6 ? t + 1 : t - 2, ...some([0, 1, 2, 3, 4, 5, 6].filter(i => Math.abs(i - t) > 1 && i !== t - 2), 1)] : [t + 1, t ? t - 1 : t + 3], ops = [ans, ...near];
      C.freeze(true); m.shot(VT); const nowL = lv === 2 && m.label('<div class="CT-place">⭐ hôm nay</div>', { x: sx(t), y: 3.6, z: TZ }, { far: 300, ref: 25, min: .8 }); T.set({ gap: ops }); G.sfx('pop');
      await m.choose({ key: (lv === 2 ? 'qua-' : 'qua-mai-') + D[t], label: lv === 2 ? `Hôm nay ${D[t]}, hôm qua?` : `Hôm qua ${D[t]}, ngày mai?`, shot: VT, at: AT, gap: 6.4, options: ops.map(i => loose(i, i === ans)),
        ask: async () => { nhun(t); await m.say(lv === 2 ? [P.today, en(t), P.yest] : [homqua(t), en(t), P.tomorrow]); for (const s of W.pads.filter(s => !s.off).sort((a, b) => a.x - b.x)) { hop(s.pad.g); await m.say(en(s.o.i)); } },
        explain: async o => { await m.say([P.you, en(o.i)]); await m.say(lv === 2 ? P.prev : O.mid); if (lv === 2) await read(ans, t); else await read(t, ans); }, brief: () => m.say(lv === 2 ? [P.prev, P.so, en(ans)] : [O.mid, P.next, P.so, en(ans)]),
        after: async o => { const w = ops.filter(i => i !== ans).map(i => W.pads.find(s => s.o.i === i && s.o.loose)), s = padOf(o); s.pad.g.visible = false; await Promise.all([T.join(ans, s), m.say(lv === 3 ? [en(ans), dola(ans)] : en(ans))]); w.forEach(x => { x.pad.g.visible = false; }); await Promise.all(w.map(x => T.join(x.o.i, x))); } }); if (nowL) nowL.remove();
    }

    // ---------- Quái ôm một toa chạy ra Công Viên (không phải toa sinh nhật, kẻo lộ đáp án câu cuối)
    const bd = lv === 3 ? rnd(6) : 1 + rnd(6), om = pick([0, 1, 2, 3, 4, 5, 6].filter(i => i !== bd)); C.freeze(true); m.shot(VT); quaiAt(sx(om), TZ + 9, 0); await Q.move(sx(om), 1.75, TZ, 650, 3); const c0 = T.cars[om]; T.cars[om] = null; quiet(say(S.run)); await m.nap(500); G.sfx('star'); await Promise.all([Q.move(sx(om), 1.75, bz + 7, 600), c0.move(sx(om), 0, bz + 7, 600)]); await Promise.all([Q.move(bx - 24, 1.75, bz + 12, 1500), c0.move(bx - 24, 0, bz + 12, 1500)]); c0.remove(); Q.remove(); T.put(om, 'gap'); await m.nap(300); m.shot(null); while (PL.frozen) C.freeze(false);
    const wagon = (withQ) => { const c = m.prop(p => { car(p, om); if (withQ) p.at(0, 1.8, 0, PI / 2, q => quai(q), .85); }, PL.x, 0, PL.z + 4, { sr: 1.5 }); let x = PL.x, z = PL.z + 3.8; const k = () => { if (!PL.car) return; const hx = PL.x - Math.sin(PL.yaw) * 2, hz = PL.z - Math.cos(PL.yaw) * 2; let dx = hx - x, dz = hz - z, d = Math.hypot(dx, dz) || 1; if (d > 12) { x = hx - Math.sin(PL.yaw) * 2; z = hz - Math.cos(PL.yaw) * 2; dx = hx - x; dz = hz - z; d = 2; } if (d > 1.9) { x = hx - dx / d * 1.9; z = hz - dz / d * 1.9; } c.g.position.set(x, .14, z); c.g.rotation.y = Math.atan2(hx - x, hz - z) + PI / 2; }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return { remove() { W.ticks.delete(k); c.remove(); } }; };
    const xuong = () => { const e = PL.car; m.unride(); if (e) { W.garage = W.garage.filter(c => c !== e); C.scene.remove(e.g); C.unshadow(e.g); } };
    await m.ride('goong', { say: S.ride }); const kx = K.x, kz = K.z, car1 = m.prop(p => car(p, om), kx + 9.8, 0, kz + 3.4, { sr: 1.5 }); quaiAt(kx + 3, kz + 1.4); await m.go({ x: kx, z: kz + 12 }, { icon: '🎡', r: 4.5 }); xuong(); await m.go({ x: kx, z: kz + 10.5 }, { icon: '🎡', r: 3.4 });
    C.freeze(true); m.shot({ x: kx + 3, z: kz + 5, y: 1.6, yaw: 0, dist: 15, pitch: .35 }); hop(Q.g, 1); await say(S.play); m.shot(null); while (PL.frozen) C.freeze(false);

    // ---------- First, Next, Last: rửa tay hoặc đi giày, để được chơi cầu trượt
    m.at = { x: kx, z: kz + 9 }; const od = pick(ORD), fx = []; const done = async (it, from) => { const f = m.prop(STEP[od.id][it.pos], from.x, .4, from.z, { shadow: false }), who = od.id === 'wash' ? C.pal : PL; fx.push(f); G.sfx('star'); await f.move(who.x, 2.2, who.z, 500, 1.6); f.remove(); if (od.id === 'wash' && it.pos < 2) { if (fx.bot) fx.bot.remove(); fx.bot = m.prop(p => foam(p, 1), who.x, 0, who.z, { s: .8 + it.pos * .5, shadow: false }); } else if (fx.bot) { const b = fx.bot; fx.bot = null; quiet(b.move(who.x, 4, who.z, 600).then(() => b.remove())); } };
    const items = od.s.map((s, pos) => ({ s, pos, html: STEPS[od.id][pos], y: 2.7, build: p => p.at(0, .15, 0, 0, STEP[od.id][pos]) }));
    if (lv < 3) await m.order({ key: 'thutu-' + od.id, label: `${od.id === 'wash' ? 'Rửa tay' : 'Đi giày ra sân'}: First, Next, Last`, items, gap: 6, lift: false, shot: { z: kz + 7.2, y: 1.8, dist: 19, pitch: .45 }, ask: again => m.say(again || lv === 2 ? od.ask : [od.ask, P.fnl]),
      explain: (it, pos) => m.say([P.you, it.s, od.bad[Math.min(pos, 1)], P.need, EN(FNL[pos])]), brief: (it, pos) => m.say([EN(FNL[pos]), od.s[pos]]), placed: async (it, pos) => { const s = padOf(it); s.card.innerHTML = `${pos + 1}<small>${FNL[pos]}</small>`; await Promise.all([done(it, s), m.say([EN(FNL[pos]), it.s])]); }, after: lv === 1 ? P.done : null });
    else await m.sort({ key: 'bac-' + od.id, label: `${od.id === 'wash' ? 'Rửa tay' : 'Đi giày ra sân'}: đặt đúng bục First, Next, Last`, gap: 6.6, shot: { z: kz + 7.2, y: 1.8, dist: 19.5, pitch: .45 }, bins: FNL.map((f, i) => ({ id: i, html: `${i + 1}<small>${f}</small>`, y: 4, color: COL[i + 2], build: p => p.cyl(0, .1, 0, 1.15, .9 - i * .25, COL[i + 2], { seg: 20 }) })), items: items.map(x => ({ ...x, bin: x.pos })), ask: async () => { await m.say(od.ask); for (const s of W.pads.filter(s => !s.off).sort((a, b) => a.o.id - b.o.id)) { hop(s.pad.g); await m.say(EN(FNL[s.o.id])); } }, show: it => m.say(it.s),
      explain: (it, b) => m.say([P.you, EN(FNL[b.id]), od.bad[Math.min(Math.min(it.pos, b.id), 1)]]), brief: it => m.say([it.s, EN(FNL[it.pos])]), placed: async it => { const s = W.pads.find(x => x.o.id === it.bin); m.carry(null); fx.push(m.prop(STEP[od.id][it.pos], s.x, 1.1 - it.pos * .25, s.z, { s: .8, shadow: false })); await m.say(EN(FNL[it.pos])); } });
    fx.forEach(f => f.remove()); if (fx.bot) fx.bot.remove();

    // cả nhóm trượt voi
    { const EX = kx - 11, PATH = [[6.95, -10.6], [6.62, -8.9], [5.35, -7.4], [3.4, -6.2], [1.8, -5], [.95, -3.7], [.75, -2.5]], pos = u => { const f = Math.max(0, Math.min(.9999, u)) * 6, i = Math.floor(f), t = f - i; return [mix(PATH[i][0], PATH[i + 1][0], t), mix(PATH[i][1], PATH[i + 1][1], t)]; };
      C.freeze(true); m.shot({ x: EX + 1.5, z: kz - 3.5, y: 3, yaw: .35, dist: 16, pitch: .3 }); let u = 0, on = true; const k = () => { if (!on) return; [[Q.g, 0, .1], [C.hero.a.root, .22, -.3], [C.pal.a.root, .42, -.25]].forEach(([g, d, y], n) => { const [a, b] = pos(u - d), v = u - d; g.position.set(EX, a + y + .14, kz + b - Math.max(0, -v) * 4); g.rotation.set(0, 0, 0); }); PL.anim = C.pal.anim = 'sit'; }; W.ticks.add(k); m.clean(() => { on = false; W.ticks.delete(k); });
      G.sfx('star'); await m.nap(700); const sh = m.tween(3000, v => { u = v * 1.42; }); await sh; on = false; W.ticks.delete(k); PL.anim = 'idle'; C.pal.anim = null; C.tp(EX + 2.6, kz + 1.6); Q.x = EX; Q.z = kz - 1.6; await Q.move(EX + 1, 0, kz + 3.4, 400, 1); PL.yaw = PI; m.shot({ x: EX + 2, z: kz + 2.2, y: 1.5, yaw: 0, dist: 11, pitch: .3 }); m.jump(); G.sfx('win'); await say(S.back); }
    car1.remove(); Q.remove(); m.shot(null); while (PL.frozen) C.freeze(false); await m.ride('goong', { at: [[-5, 4.6], [-4.4, 6], [-7.6, 6.6], [-3, 8]].map(([x, z]) => ({ x: kx + x, z: kz + z })).find(q => C.free(q.x, q.z, 1.9)) || { x: kx + 3, z: kz + 9 } }); const trail = wagon(true); await m.go({ x: bx, z: bz + 13 }, { icon: '🚂', r: 4.5 }); trail.remove(); xuong();
    m.at = at; C.freeze(true); m.shot(VT); quaiAt(bx + 12.8, bz + 6); await T.join(om, { x: bx, z: bz + 10 }); while (PL.frozen) C.freeze(false);

    // ---------- mức 2: nghe tiếng Anh rồi đẩy Mặt Trời. Mức 3: vừa đúng ngày, vừa đúng buổi
    if (lv === 2) { D.forEach((_, i) => { T.cars[i].g.visible = false; }); await sunQ(rnd(3), null); D.forEach((_, i) => { T.cars[i].g.visible = true; }); }
    if (lv === 3) {
      const d = rnd(5), p = rnd(3), s0 = pick([0, 1, 2].filter(v => v !== p)), s = Sun(s0), L = Lamp(), cau = EN(`On ${D[d]} ${PK[p]}.`); let lan = 0;
      await m.make({ key: `ngay-buoi-${D[d]}-${PK[p]}`, label: `Nghe: On ${D[d]} ${PK[p]}`, shot: { z: -3.6, y: 3.1, dist: 25.3, pitch: .58 }, okAt: [7, 4.2], build: a => { L.pads(a, -5.6); s.pads(a, 2.8, 1.4, -5.8); }, check: () => (L.v === d && s.v === p) || { d: L.v, p: s.v }, reset: () => { L.on(null); quiet(s.go(s0, 400)); }, wrong: () => { L.on((d + 1) % 7, true); quiet(s.go(p, 50)); if (lan++) { L.on(d, true); quiet(s.go(s0, 50)); } }, solve: async fast => { L.on(d, fast); if (fast) await s.go(p, 50); else { await m.nap(900); await s.slow(p); } },
        ask: () => m.say([cau, S.two]), explain: r => m.say(r.d == null ? [S.dark, cau] : r.d !== d ? [P.you, en(r.d), O.lday, cau] : [P.you, EN(PK[r.p]), O.lpart, cau]), brief: () => m.say([cau, en(d), EN(PK[p])]), after: () => m.say(dola(d)) });
      s.remove(); L.remove(); sky(0);
    }

    // ---------- câu cuối: toa sinh nhật của Quái
    {
      const L = Lamp(), td = lv === 3 ? bd : bd - 1; C.freeze(true); m.shot({ x: bx + 6, z: bz + 4.5, y: 1.6, yaw: 0, dist: 14, pitch: .35 }); hop(Q.g, 1); await say([S.why, lv === 3 ? S.bd0 : S.bd1]); m.shot(null); if (lv === 2) D.forEach((_, i) => { if (i !== td) T.put(i, 'cov'); });
      const lab = lv < 3 ? m.label('<div class="CT-place">⭐ hôm nay</div>', { x: sx(td), y: 4.6, z: TZ }, { far: 300, ref: 25, min: .8 }) : null;
      await m.make({ key: (lv === 3 ? 'nay-' : 'mai-') + D[td], label: lv === 3 ? `Ngày mai ${D[bd + 1]}, hôm nay?` : `Hôm nay ${D[td]}, ngày mai?`, shot: { z: -3, y: 1.4, dist: 21.5, pitch: .62 }, okAt: [6, 2.5], build: a => L.pads(a, -5.6), check: () => L.v === bd || { v: L.v }, reset: () => L.on(null), wrong: () => L.on(lv === 3 ? bd + 1 : td, true), solve: async fast => { L.on(bd, fast); if (!fast) await m.nap(1000); },
        ask: () => { nhun(lv === 3 ? bd + 1 : td); return m.say(lv === 3 ? [ngaymai(bd + 1), en(bd + 1), O.now, S.lamp] : [P.today, en(td), P.tomorrow, S.lamp]); },
        explain: r => m.say([...(r.v == null ? [S.dark] : [P.you, en(r.v)]), P.next]), brief: async () => { await m.say(P.next); await read(lv === 3 ? bd : td, lv === 3 ? bd + 1 : bd); }, after: lv === 2 ? null : () => m.say(dola(bd)) });
      if (lab) lab.remove(); C.freeze(true); T.set(); m.shot({ x: sx(bd), z: bz + 4, y: 2.2, yaw: 0, dist: 15, pitch: .33 });
      if (lv < 3) { want = null; await m.tween(3400, u => setT(15.5 + u * 15.8)); sky(0); }
      hat.v = 1; quaiAt(bx + 12.8, bz + 6); quiet(Q.move(sx(bd) + (bd > 3 ? -2.6 : 2.6), 0, TZ + 2.6, 800, 2)); if (lv < 3) quiet(m.say(S.dawn)); else await m.nap(300); const ck = m.prop(cake, sx(bd), .4, TZ, { s: .1, shadow: false }); G.sfx('win'); quiet(ck.move(sx(bd), 1.85, TZ + .1, 900, 1.4)); await m.tween(900, u => ck.g.scale.setScalar(.1 + u * .95)); G.burst(innerWidth / 2, innerHeight * .35); await m.nap(700);
      const bong = m.prop(p => { for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * 2.6, y = i < 5 ? 0 : 1.6; p.ball(x + (i < 5 ? 0 : 1.2), y, 0, .5, COL[i % 7], { seg: 9, sy: 1.15 }); p.cyl(x + (i < 5 ? 0 : 1.2), y - 1.5, 0, .02, 1, CREAM, { seg: 4 }); } }, sx(bd), 0, TZ - 1.6, { shadow: false }); quiet(bong.move(sx(bd), 5.2, TZ - 1.6, 1800)); const k = t => { D.forEach((_, i) => { if (T.cars[i] && i !== bd) T.cars[i].g.position.y = .14 + Math.abs(Math.sin(t * 4 + i * .6)) * .35; }); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); quiet(m.play('cheer', 2600)); await m.say(EN('Happy birthday!')); hop(Q.g, 1.2); await say(O.sorry); await m.nap(500);
      leaveGift(); W.ticks.delete(k); m.shot(null); while (PL.frozen) C.freeze(false); Q.remove(); L.remove(); await m.go({ x: bx + 10.6, z: bz + 11.6 }, { say: S.gift, icon: '🎁', r: 2.2 }); C.freeze(true); m.shot({ x: bx + 13, z: bz + 12, y: 1, yaw: 0, dist: 10, pitch: .38 }); G.sfx('star'); await m.play('cheer', 1400); C.freeze(false);
    }
  }

  C.mission({ id: 'c_day', kid: 'bum', area: 'en', skill: 'en.ngay', title: 'Đoàn tàu bảy ngày', icon: '🚂', giver: 'ntrain', thay: 'ch_day', quai: ocVit, total: [5, 6, 6], story, steps, end: P.end,
    lines: () => [...Object.values(P), ...Object.values(O), ...Object.values(S), ...PV, ...ACT.map(a => a.s), ...ORD.flatMap(o => [o.ask, ...o.s, ...o.bad]), ...PK.flatMap(k => [EN(k), EN('in the ' + k)]), ...D.map(EN), ...FNL.map(EN), ...VD.map((_, i) => dola(i)), ...[0, 1, 2, 3, 4].map(homqua), ...[1, 2, 3, 4, 5, 6].map(ngaymai), ...D.slice(0, 5).flatMap(d => PK.map(k => EN(`On ${d} ${k}.`))), EN('Happy birthday!')] });
})();


// Nhiệm vụ "Hai Bờ Suối" (thay trò dayro): here, there, this, these, that, those. Con suối thật chảy ngang công viên, Khỉ một bờ, Gấu một bờ.
// Bé là người dọn suối: qua cầu đi lấy, đi đặt, nên gần và xa thấy bằng chân. Bất ngờ: Rái Cá mượn mũ của Khỉ làm nôi cho em bé, rồi cả nhà nắm tay kết bè chở bé.
(function () {
  const C = G.CITY, W = C.W, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', GOLD = '#ffd23f';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), quiet = x => { Promise.resolve(x).catch(() => {}); };
  Object.assign(G.learn.SKILLS, { 'en.dayro': 'Ở đây, ở kia, cái này, những cái này (tiếng Anh)' });

  // ---------- kho câu của trò cũ, chép nguyên văn
  const O = { ball: 'a ball', apple: 'an apple', banana: 'a banana', book: 'a book', shell: 'a shell', hat: 'a hat' }, OB = Object.keys(O);
  const WD = { this: [0, 0], these: [0, 1], that: [1, 0], those: [1, 1] }, WS = Object.keys(WD), word = (far, many) => WS.find(w => WD[w][0] === +far && WD[w][1] === +many);      // [xa, nhiều]
  const is = (w, o) => `${cap(w)} ${WD[w][1] ? `are ${o}s` : `is ${O[o]}`}.`, at = (o, many, far) => `The ${o}${many ? 's are' : ' is'} ${far ? 'there' : 'here'}.`, putS = (o, far) => `Put the ${o} ${far ? 'there' : 'here'}.`;
  const VI = { here: 'Từ này là ở đây, gần bạn đang nói.', there: 'Từ này là ở đằng kia, xa bạn đang nói.', this: 'Từ này chỉ một món ở gần.', these: 'Từ này chỉ nhiều món ở gần.', that: 'Từ này chỉ một món ở xa.', those: 'Từ này chỉ nhiều món ở xa.' };
  const P = {
    tap: 'Con nghe Khỉ nói, rồi chạm đúng chỗ nhé.', put: 'Con nghe, rồi đặt đồ vào đúng chỗ.', two: 'Con nhìn xem bạn nào đang nói nhé.', say: 'Khỉ đang chỉ. Con chọn câu đúng nhé.', set: 'Con nghe, rồi bày cảnh cho đúng nhé.',
    near: 'Chỗ này ở gần bạn đang nói.', far: 'Chỗ này ở xa bạn đang nói.', o: 'Chỗ này chỉ có một món.', m: 'Chỗ này có nhiều món.', touch: 'Khỉ chạm tay tới được, nên là gần.', point: 'Khỉ phải chỉ tay ra xa.', who: 'Bạn đang nói đứng ở đây.',
    n1: 'Con cần một món thôi.', n2: 'Con cần nhiều món.', d0: 'Món đồ phải ở gần Khỉ.', d1: 'Món đồ phải ở xa Khỉ.',
  };
  const GOAL = ['Mình nghe xem món đồ ở gần hay ở xa nhé.', 'Mình nghe xem một món hay nhiều món nhé.', 'Thử thách khó đây! Con nhớ xem ai đang nói nhé.'], END = 'Hai bờ suối gọn gàng rồi! Con nghe tinh lắm!';
  // câu mới
  const T = {
    gio: 'Con mang món đó về giỏ của Khỉ nhé.', thu: 'Con bước vào từng ô để nghe thử nhé.', bay: 'Con lấy đồ, rồi mang tới tấm thảm nhé.', tinh: 'Gần hay xa là tính từ bạn đang nói nhé.',
    mat: 'Ơ kìa! Ai đội mũ của Khỉ chạy mất rồi!', duoi: 'Con đuổi theo dấu chân ướt nhé.', suyt: 'Suỵt! Em bé đang ngủ trong mũ đó.', noi: 'Rái Cá mượn mũ làm nôi cho em bé.', tang: 'Khỉ tặng em bé chiếc mũ luôn!', be: 'Cả nhà Rái Cá nắm tay kết bè chở con nè!',
  };
  const story = (h, s, lv) => [`${h} ơi, đồ chơi rơi khắp hai bờ suối rồi! Giúp Khỉ nhé.`, GOAL[(lv || 1) - 1]];

  // ---------- đồ chơi
  const THING = {
    ball: p => { p.ball(0, .7, 0, .7, '#ffffff', { seg: 14 }); for (const [a, b] of [[0, 0], [1.25, .1], [-1.25, .1], [2.5, .1], [-2.5, .1], [.6, .95], [-.6, .95], [.6, -.8], [-.6, -.8]]) p.ball(sin(a) * cos(b) * .56, .7 + sin(b) * .56, cos(a) * cos(b) * .56, .2, INK, { seg: 7 }); p.ball(0, 1.27, 0, .19, INK, { seg: 7 }); },
    apple: p => { for (const s of [-1, 1]) p.ball(s * .2, .66, 0, .58, '#ff4438', { seg: 12, sy: 1.08 }); p.cyl(0, 1.15, 0, .07, .42, '#6b4a35', { seg: 6 }); p.ball(.3, 1.45, 0, .27, '#4fb84a', { seg: 8, sy: .4, sz: .7 }); p.ball(-.3, .95, .42, .12, '#ffc9c0', { seg: 6 }); },
    banana: p => { for (let i = 0; i < 9; i++) { const a = PI * (1.12 + i * .095); p.ball(cos(a) * .95, 1.28 + sin(a) * .95, 0, .18 + .15 * sin(PI * (i + .8) / 9.6), '#ffd92e', { seg: 9 }); } for (const [a, r] of [[1.06, .13], [1.95, .15]]) p.ball(cos(PI * a) * .97, 1.28 + sin(PI * a) * .97, 0, r, '#7a5230', { seg: 6 }); },
    book: p => { p.box(0, .12, 0, 1.15, 1.45, .4, '#fff8e8'); for (const s of [-1, 1]) p.box(.04, .05, s * .23, 1.3, 1.6, .09, '#e8342f'); p.box(-.6, .05, 0, .12, 1.6, .54, '#b81f25'); p.box(.08, .95, .29, .7, .26, .03, GOLD); p.box(.08, .45, .29, .5, .12, .03, '#ffb0a8'); },
    shell: p => { for (let i = -3; i <= 3; i++) { const a = i * .33; p.ball(sin(a) * .56, .3 + cos(a) * .56, 0, .2, i % 2 ? '#ffb27a' : '#ff8f8f', { seg: 8, sy: 3.1, sz: 1.1, rz: -a }); } p.ball(0, .22, .05, .28, '#e8705f', { seg: 8, sy: .75 }); },
    hat: p => { p.cyl(0, 0, 0, .98, .12, '#3c2f63', { seg: 20 }); p.cyl(0, .1, 0, .56, 1.05, '#3c2f63', { seg: 18, r2: .64, top: '#5a4890' }); p.cyl(0, .14, 0, .6, .26, '#ff4d5e', { seg: 18 }); },
  };
  const pile = (o, many) => p => { if (!many) THING[o](p); else [[-.72, .42], [.72, .42], [0, -.62]].forEach(([x, z], i) => p.at(x, 0, z, 0, THING[o], .74)); };
  // ---------- người, thú
  const strawHat = p => { p.cyl(0, .98, 0, .98, .09, '#f3cd72', { seg: 18 }); p.cyl(0, 1.02, 0, .56, .42, '#f3cd72', { seg: 16, r2: .46 }); p.cyl(0, 1.04, 0, .59, .16, '#ff4d5e', { seg: 16 }); };
  const LOOK = [{ id: 'dr_khi', face2: '🐵', name: 'Khỉ', look: { kind: 'monkey', color: '#a5673f', top: '#ff7a5c', sleeve: '#a5673f', bottom: '#4b8fd8', s: 1.25 } }, { id: 'dr_gau', face2: '🐻', name: 'Gấu', look: { kind: 'bear', color: '#8fb8e8', top: GOLD, sleeve: '#8fb8e8', bottom: '#8fb8e8', s: 1.3 } }];
  const FURR = '#9a6440', CRM = '#ffe6c4', face = (p, x, y, z, r, sleep) => { p.ball(x, y, z, r, FURR, { seg: 11 }); p.ball(x, y - r * .25, z + r * .62, r * .56, CRM, { seg: 9, sy: .75, sz: .8 }); p.ball(x, y - r * .05, z + r * 1.08, r * .16, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(x + s * r * .72, y + r * .68, z, r * .26, FURR, { seg: 7 }); if (sleep) p.box(x + s * r * .42, y + r * .16, z + r * .86, r * .34, r * .09, r * .1, INK); else p.ball(x + s * r * .4, y + r * .24, z + r * .84, r * .14, INK, { seg: 6 }); } };
  const otterUp = p => { p.ball(0, .75, 0, .5, FURR, { seg: 11, sy: 1.35 }); p.ball(0, .75, .22, .36, CRM, { seg: 9, sy: 1.35, sz: .8 }); face(p, 0, 1.75, .05, .5); for (const s of [-1, 1]) { p.ball(s * .5, 1.1, .2, .15, FURR, { seg: 7, sy: 1.9, rz: s * .7 }); p.ball(s * .25, .1, .18, .2, '#7a4c2e', { seg: 7, sy: .55, sz: 1.5 }); } p.ball(0, .28, -.7, .17, FURR, { seg: 7, sz: 3.2, rx: -.2 }); };
  // nằm ngửa trên nước, đầu về phía bắc, mặt nhìn trời
  const otterFloat = (p, x, z, ry = 0, s = 1) => p.at(x, 0, z, ry, q => { q.ball(0, .12, .2, .44, FURR, { seg: 10, sy: .6, sz: 1.9 }); q.ball(0, .28, .2, .3, CRM, { seg: 9, sy: .5, sz: 1.9 }); q.at(0, .3, -.85, 0, k => face(k, 0, .1, 0, .42, true)); for (const a of [-1, 1]) { q.ball(a * .5, .32, -.1, .13, FURR, { seg: 7, sz: 1.2 }); q.ball(a * .2, .34, 1.05, .15, '#7a4c2e', { seg: 7, sy: 1.1 }); } q.ball(0, .06, 1.5, .15, FURR, { seg: 7, sy: .5, sz: 2.6 }); }, s);
  const cradle = p => { p.cyl(0, .16, 0, 1, .09, '#f3cd72', { seg: 18 }); p.cyl(0, -.12, 0, .5, .3, '#f3cd72', { seg: 14, r2: .62 }); p.cyl(0, .05, 0, .57, .13, '#ff4d5e', { seg: 14, r2: .63 }); p.ball(0, .28, .22, .42, '#ff9ec4', { seg: 10, sy: .5 }); face(p, 0, .5, -.18, .32, true); };
  // ---------- con suối: từ hồ vịt chảy xuống nam. Toạ độ tính từ tâm khu
  const LINE = [[7.2, -6.4], [5.6, -5.7], [3.9, -5.2], [2.3, -4.4], [1, -3], [.3, -1.4], [0, .2], [0, 4], [0, 8], [0, 12], [0, 16.4]], BZ = 11.25, HW = 1.75;
  const along = u => { const L = [0]; for (let i = 1; i < LINE.length; i++) L.push(L[i - 1] + hyp(LINE[i][0] - LINE[i - 1][0], LINE[i][1] - LINE[i - 1][1])); const d = Math.max(0, Math.min(.9999, u)) * L[L.length - 1]; let i = 1; while (L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1]), a = LINE[i - 1], b = LINE[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
  const ribbon = (p, half, y, col) => { const TH = p.T, V = [], I = [], n = 60; for (let i = 0; i <= n; i++) { const [x, z] = along(i / n), a = along(i / n - .01), b = along(i / n + .01), t = Math.atan2(b[0] - a[0], b[1] - a[1]), w = half + sin(i * 1.3) * .09; V.push(x - cos(t) * w, 0, z + sin(t) * w, x + cos(t) * w, 0, z - sin(t) * w); if (i < n) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const g = new TH.BufferGeometry(); g.setAttribute('position', new TH.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, y, 0, 1, 1, 1, col, { flat: 1 }); };
  const arch = x => Math.max(0, .85 * (1 - (x / 3.1) ** 2));
  const bridge = p => {
    for (let i = 0; i < 11; i++) { const x = -3 + i * .6; p.box(x, .2 + arch(x), 0, .55, .14, 2.8, i % 2 ? '#d79a58' : '#c4844a', { rz: -Math.atan(.177 * x) }); }
    for (const z of [-1.45, 1.45]) { for (const x of [-2.9, -1.45, 0, 1.45, 2.9]) { p.cyl(x, .1 + arch(x) * .8, z, .11, .85, '#a5643a', { seg: 6 }); p.ball(x, 1 + arch(x) * .8, z, .17, '#ff7a5c', { seg: 7 }); } for (let i = 0; i < 4; i++) { const a = -2.9 + i * 1.45, b = a + 1.45, h = v => .72 + arch(v) * .8; p.box((a + b) / 2, (h(a) + h(b)) / 2, z, hyp(1.45, h(b) - h(a)), .13, .12, '#fff3d6', { rz: Math.atan2(h(b) - h(a), 1.45) }); } }
  };
  const basket = c => p => { p.cyl(0, 0, 0, .95, .85, '#c98a4b', { seg: 16, r2: 1.15 }); p.cyl(0, .3, 0, 1.06, .2, c, { seg: 16, r2: 1.1 }); p.ring(0, .87, 0, 1.13, .1, '#a86a35', { seg: 18, rx: PI / 2 }); p.cyl(0, .75, 0, 1, .06, '#7a4c2e', { seg: 14 }); };
  const rug = p => { p.box(0, 0, 0, 4.3, .16, 4.3, '#fffaf0', { flat: 1 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2 === 0) p.box(-1.64 + i * .82, .1, -1.64 + j * .82, .82, .1, .82, '#ff9d8c', { flat: 1 }); };
  const litter = i => p => { if (i % 3 === 0) { p.cyl(0, .28, 0, .22, .6, ['#7ec8ff', '#c3a1ff'][i % 2], { seg: 9, r2: .3, rz: 1.35 }); p.cyl(-.62, .32, 0, .3, .05, '#ffffff', { seg: 9, rz: 1.35 }); } else if (i % 3 === 1) { p.cyl(0, .06, 0, .5, .08, '#ffffff', { seg: 14, r2: .6 }); p.cyl(0, .13, 0, .36, .03, '#ffc4dc', { seg: 12 }); } else for (const [x, z, c] of [[-.3, 0, '#ff9f43'], [.25, .2, '#ffcb45'], [.1, -.35, '#e8705f']]) p.ball(x, .16, z, .28, c, { seg: 6, sy: .25 }); };
  const BUB = (s, w = 92) => `<svg viewBox="0 0 ${w} 84" style="width:${w * 1.15}px;height:97px;display:block;overflow:visible"><path d="M12 6H${w - 12}Q${w - 4} 6 ${w - 4} 16V48Q${w - 4} 58 ${w - 12} 58H40L16 78 22 58H12Q4 58 4 48V16Q4 6 12 6Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${s}</svg>`;
  const WAVE = '<path d="M24 26v12M36 20v24M48 24v16M60 18v28M72 27v10" stroke="#ff5c6c" stroke-width="6" stroke-linecap="round"/>', say3 = w => BUB(`<text x="85" y="46" text-anchor="middle" font-size="40" font-weight="900" fill="${INK}">${w}</text>`, 170);

  // chỗ đặt đồ: ST[bờ] = [trước mặt, phía ngoài]; bờ 0 của Khỉ (trái), bờ 1 của Gấu (phải)
  const SP = [[-8.2, 4], [8.2, 4]], ST = [[[-8.2, 8.6], [-11.8, 6.8]], [[8.2, 8.6], [11.8, 6.8]]], OK = [-4.7, 6.8], PAD = [[-12, 11.2], [-8.1, 12.2], [-4.4, 10.3]], HOME = [-5, 11.9], CAU = [0, BZ], BKT = [[-5, 4.2], [5, 4.2]];

  async function steps(m, lv) {
    const B = C.blocks.park, X0 = B.x, Z0 = B.z, prop = (f, x, y, z, o) => m.prop(f, X0 + x, y, Z0 + z, o), CAM = { x: X0, z: Z0 + 8.2, y: .8, yaw: 0, dist: 24, pitch: .66 };
    const K = C.player, H = C.hero, tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); };

    // ---------- dựng suối, cầu, hai bạn, hai giỏ
    prop(p => { ribbon(p, 2.4, .235, '#ecd49a'); ribbon(p, HW, .275, '#48bdea'); ribbon(p, HW * .6, .3, '#69cff3'); for (let i = 0; i < 30; i++) { const [x, z, t] = along((i + .5) / 30), s = i % 2 ? 1 : -1; if (Math.abs(z - BZ) < 1.9 || z > 15.8) continue; p.ball(x + cos(t) * s * 2.15, .3, z - sin(t) * s * 2.15, .3 + (i % 3) * .07, i % 4 ? '#d5d9e4' : '#b9c0d0', { seg: 7, sy: .7 }); } p.box(0, .2, 16.1, 4.6, .55, .5, '#cfd4e0'); p.box(0, .2, 16.9, 4.6, .16, 1.2, '#6f7890'); for (let i = 0; i < 7; i++) p.box(-1.8 + i * .6, .34, 16.9, .22, .08, 1.1, '#aab2c4'); }, 0, 0, 0, { shadow: false });
    prop(p => { for (let i = 0; i < 9; i++) p.part(0, .33, 0, q => { q.box(-.32, 0, 0, .5, .03, .1, '#ffffff', { ry: .5, flat: 1 }); q.box(.32, 0, 0, .5, .03, .1, '#ffffff', { ry: -.5, flat: 1 }); }, (g, t) => { const u = (t * .035 + i / 9) % 1, a = along(u * .96); g.position.set(a[0] + sin(i * 2.4) * .8 * cos(a[2]), .33, a[1]); g.rotation.y = a[2]; g.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12) + .01); }); }, 0, 0, 0, { shadow: false });
    prop(bridge, 0, 0, BZ, { shadow: false });
    const wall = s => { C.addSolid(s); m.clean(() => { s.off = true; for (const [, l] of W.hash) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } const j = W.solids.indexOf(s); if (j >= 0) W.solids.splice(j, 1); }); };
    m.clean(() => C.unbake());
    for (let i = 0; i < 12; i++) { const [x, z] = along(i / 26); if (z < 0) wall({ x: X0 + x, z: Z0 + z, r: 1.5 }); }
    wall({ x0: X0 - 1.5, x1: X0 + 1.5, z0: Z0 - .6, z1: Z0 + BZ - 1.3 }); wall({ x0: X0 - 1.5, x1: X0 + 1.5, z0: Z0 + BZ + 1.3, z1: Z0 + 17.6 });
    let ride = 0; const onB = o => Math.abs(o.z - Z0 - BZ) < 1.6 && Math.abs(o.x - X0) < 3.1, up = o => (onB(o) ? arch(o.x - X0) + .16 : 0);
    let ngoi = [X0 - 10.4, Z0 + 14.9], em = null; tick(() => { if (K.car) return; const h = ride || up(K), Q = C.pal; H.a.root.position.y += h; if (K.held) K.held.position.y += h; if (ngoi) Q.spot = { x: ngoi[0], z: ngoi[1] }; if (em) { Q.x = em.x; Q.z = em.z; Q.v = 0; Q.yaw = K.yaw; Q.spot = em; Q.a.root.position.set(em.x, .14 + ride, em.z); Q.a.root.rotation.y = K.yaw; } else Q.a.root.position.y += up(Q); });      // em ngồi chơi ở bờ của Khỉ; em khác null là đang ở trên bè

    const A = LOOK.map((L, i) => {
      const v = C.villager(L.look), g = new window.THREE.Group(); g.add(v.g); C.scene.add(g); C.shadow(g, 1.1); let hat = null; if (!i) { const q = new C.Paint(); q.at(0, .24, -.08, 0, strawHat, .78); hat = q.mesh(); v.J.head.add(hat); }
      const n = { id: L.id, def: L, v, g, hat, x: X0 + SP[i][0], z: Z0 + SP[i][1], yaw: 0, r: .85, seed: i * 1.7, home: { x: X0 + SP[i][0], z: Z0 + SP[i][1], yaw: 0 }, pt: null, hop: false, go: false };
      n.anim = (v2, t) => {
        const J = v2.J; if (n.pt) { g.rotation.y = Math.atan2(n.pt.x - n.x, n.pt.z - n.z); J.armR.rotation.x = (n.pt.far ? -1.75 : -1.05) + sin(t * 5) * .08; J.armR.rotation.z = 0; J.body.rotation.x = n.pt.far ? 0 : .12; }
        if (n.go) { J.legL.rotation.x = sin(t * 11) * .6; J.legR.rotation.x = -sin(t * 11) * .6; } if (n.talking || n.hop) { J.armL.rotation.z = 1.2 + sin(t * 9) * .4; J.head.rotation.x = sin(t * 9) * .06; } if (n.hop) v2.g.position.y = Math.abs(sin(t * 7)) * .5;
      };
      W.npcs.push(n); m.clean(() => { W.npcs = W.npcs.filter(x => x !== n); C.scene.remove(g); C.unshadow(g); g.traverse(k => k.geometry && k.geometry.dispose()); }); return n;
    }); C.unbake();
    const bub = m.label(BUB(WAVE), () => (bub.who == null ? null : { x: A[bub.who].x + 1.3, y: 3.5, z: A[bub.who].z }), { far: 300, ref: 24, min: .7, max: 1 }); bub.who = null;
    const talk = (i, w) => { bub.who = i; bub.el.innerHTML = w ? say3(w) : BUB(WAVE); };
    // vòng tay của bạn đang nói: trong vòng là gần, ngoài vòng là xa
    let fx = []; const rest = () => { fx.splice(0).forEach(x => x.remove()); A.forEach((n, i) => { n.pt = null; n.x = X0 + SP[i][0]; n.z = Z0 + SP[i][1]; }); };
    const zone = i => { fx.push(prop(p => { for (let k = 0; k < 30; k++) { const a = k * PI / 15; p.box(sin(a) * 6.35, .25, cos(a) * 6.35, .75, .06, .24, k % 2 ? '#ffb81f' : '#fff6c9', { ry: a, flat: 1 }); } }, SP[i][0], 0, SP[i][1], { shadow: false })); };
    // tay chạm tới (gần: bạn ấy bước lại, chạm vào món) hoặc chỉ ra xa (vệt chấm đỏ bay qua suối)
    const point = async (i, [x, z], far) => {
      rest(); zone(i); const n = A[i], tx = X0 + x, tz = Z0 + z, d = hyp(tx - n.x, tz - n.z), ux = (tx - n.x) / d, uz = (tz - n.z) / d; n.pt = { x: tx, z: tz, far };
      fx.push(prop(p => p.part(0, .3, 0, q => { for (let k = 0; k < 16; k++) { const a = k * PI / 8; q.box(sin(a) * 2.15, 0, cos(a) * 2.15, .62, .1, .28, '#ff5c6c', { ry: a, flat: 1 }); } }, (g, t) => { g.scale.setScalar(1 + sin(t * 6) * .07); }), x, 0, z, { shadow: false }));
      if (far) { const x0 = n.x + ux * 1.1, z0 = n.z + uz * 1.1, k = 13; fx.push(m.prop(p => { for (let j = 0; j < k; j++) { const u = j / (k - 1); p.part((tx - x0) * u, 2.1 + sin(u * PI) * 1.7 - u * .3, (tz - z0) * u, q => { if (j < k - 1) q.ball(0, 0, 0, .23, '#ff5c6c', { seg: 7 }); else q.cone(0, -.2, 0, .5, .9, '#ff5c6c', { seg: 8, rx: PI }); }, (g, t) => { g.scale.setScalar(j === k - 1 ? 1 + sin(t * 6) * .1 : .7 + .5 * Math.max(0, sin(t * 6 - j * .8))); }); } }, x0, 0, z0, { shadow: false })); await m.nap(350); }
      else { n.go = true; const a = n.x, b = n.z; try { await m.tween(450, u => { n.x = a + (tx - ux * 2.2 - a) * u; n.z = b + (tz - uz * 2.2 - b) * u; }); } finally { n.go = false; } }
    };
    const gloss = w => m.say([EN(w), VI[w]]), hop = async i => { const n = A[i]; n.hop = true; G.sfx('pop'); await m.nap(700); n.hop = false; };

    // ---------- giỏ đầy dần, rác vơi dần, hoa nở dần
    BKT.forEach(([x, z], i) => prop(basket(i ? '#8fb8e8' : '#ff7a5c'), x, 0, z)); const got = [0, 0], RAC = [[-13.6, 9.4], [-6, 1.4], [-4.4, 14.2], [-11, 1.2], [4.2, 1.4], [11.6, 1.2], [13.4, 12.4], [4, 14.6], [9.4, 14.2], [-13.4, 5.6], [6.6, 12.6], [13.6, 4]].map(([x, z], i) => { const r = prop(litter(i), x, 0, z, { s: 1.15, shadow: false }); r.side = x > 0 ? 1 : 0; return r; });
    const vao = async (t, side) => { const k = got[side]++, a = k * 2.4, r = k % 4 ? .5 : 0; t.g.scale.setScalar(.5); await t.move(X0 + BKT[side][0] + sin(a) * r, .82 + Math.floor(k / 4) * .42, Z0 + BKT[side][1] + cos(a) * r, 650, 2.6); };
    const HOA = [[-3.6, 1.6], [3.8, 2.6], [-13.4, 12.6], [13.2, 9.6], [-6.4, 15.6], [6.4, 15.6]]; let don = 0;
    const gon = async () => { C.shot(CAM); const L = RAC.splice(0, 2), [x, z] = HOA[don++ % 6], f = prop(p => p.flowers(0, 0, 7, 3, 1.4), x, 0, z, { s: .05, shadow: false }); await Promise.all([m.tween(700, u => f.g.scale.setScalar(.05 + 1.2 * u)), ...L.map(r => r.move(X0 + BKT[r.side][0], .5, Z0 + BKT[r.side][1], 650, 3).then(() => r.remove()))]); };

    // khung chung cho các câu tự làm: toạ độ khu, bé bắt đầu ở `home`
    const make = async (home, q) => { if (hyp(K.x - X0 - home[0], K.z - Z0 - home[1]) > 9) { C.freeze(true); C.shot(CAM); await m.walk(X0 + home[0], Z0 + home[1]); while (K.frozen) C.freeze(false); } const st = { x: X0 + home[0], z: Z0 + home[1] - 4.4 }; return m.make({ ...q, at: st, okAt: [X0 + OK[0] - st.x, Z0 + OK[1] - st.z], shot: { ...CAM, x: CAM.x - st.x, z: CAM.z - st.z }, build: api => q.build((x, z, html, fn, o) => api.pad(X0 + x - st.x, Z0 + z - st.z, html, fn, o)) }); };
    const xong = async () => { rest(); bub.who = null; m.carry(null); await gon(); };
    let lan = {}; const dau = k => (lan[k] ? false : (lan[k] = true));

    // ---------- 1. ĐI LẤY: nghe, tới đúng chỗ, mang về giỏ. L: [[xa, nhiều]…], phần tử đầu là đáp án
    const fetch = async (L, loc) => {
      const o = one(OB), [far, many] = L[0], w = loc ? (far ? 'there' : 'here') : word(far, many), text = loc ? at(o, many, far) : is(w, o), free = [G.shuffle(ST[0]), G.shuffle(ST[1])], S = L.map(([f, n], i) => ({ f, n, i, p: free[f].pop() })); let hold = null;
      const put = s => { s.it = prop(pile(o, s.n), s.p[0], .16, s.p[1], { s: 1.05, shadow: false }); }, nha = () => { m.carry(null); if (hold) put(hold); hold = null; }, lay = s => { nha(); s.it.remove(); hold = s; m.carry({ build: p => p.at(0, .1, 0, 0, pile(o, s.n), .85) }); G.sfx('star'); };
      talk(0); if (lv === 1) zone(0);
      await make(lv === 3 ? [5, 11.9] : HOME, { key: `cham-${w}-${o}${many ? 's' : ''}`, label: `Nghe: ${text}`,
        build: pad => { for (const s of G.shuffle(S)) { put(s); s.pad = pad(...s.p, '', () => { if (hold !== s) lay(s); }, { color: '#ffe9a8', y: 1 }); } },
        di: () => (hold === S[0] ? [] : [S[0].pad]), check: () => hold === S[0] || (hold ? hold.i : 'x'), reset: () => { rest(); if (lv === 1) zone(0); nha(); }, wrong: () => lay(S[1]), solve: async fast => { if (!fast) { await point(0, S[0].p, far); await m.nap(700); } if (hold !== S[0]) lay(S[0]); },
        ask: async () => { await m.say(dau('lay') ? [P.tap, T.gio] : P.tap); await m.say(EN(text), 'dr_khi'); },
        explain: async r => { const s = S[r]; if (!s) return m.say(EN(text), 'dr_khi'); await point(0, s.p, s.f); await m.say(s.f !== far ? P[s.f ? 'far' : 'near'] : P[s.n ? 'm' : 'o']); if (lv === 3 && s.f !== far && dau('tinh')) await m.say(T.tinh); await gloss(w); }, brief: () => gloss(w),
        after: async () => { await point(0, S[0].p, far); await m.say(EN(text), 'dr_khi'); await m.say(far ? P.point : P.touch); m.carry(null); const t = m.prop(pile(o, many), K.x, 2.6, K.z, { shadow: false }); hold = null; S[0].it = null; await vao(t, 0); await hop(0); } });
      S.forEach(s => s.it && s.it.remove()); await xong();
    };

    // ---------- 2. NÓI GIÙM KHỈ: Khỉ chỉ, bé bước vào ô chữ để nghe thử rồi chọn. ws[0] đúng
    const noi = async ws => {
      const w = ws[0], o = one(OB), loc = w === 'here' || w === 'there', far = loc ? +(w === 'there') : WD[w][0], many = loc ? one([0, 1]) : WD[w][1], txt = x => (loc ? at(o, many, x === 'there') : is(x, o)), farOf = x => (loc ? +(x === 'there') : WD[x][0]), spot = far ? ST[1][0] : ST[0][1], it = prop(pile(o, many), spot[0], 0, spot[1], { s: 1.15 }), Q = {}; let ch = null;
      const set = x => { ch = x; talk(0, x || '?'); for (const k of ws) Q[k].cls('ok', k === x); };
      await make(CAU, { key: `noi-${w}-${o}`, label: `Khỉ chỉ: ${txt(w)}`,
        build: pad => { const ps = ws.length > 2 ? PAD : PAD.slice(0, 2); G.shuffle(ws).forEach((x, i) => { Q[x] = pad(...ps[i], `<span style="font-size:46px">${x}</span>`, async () => { set(x); await m.say(EN(txt(x)), 'dr_khi'); }, { y: 1.5 }); }); set(null); quiet(point(0, spot, far)); },
        di: () => (ch === w ? [] : [Q[w]]), check: () => ch === w || ch || 'x', reset: () => { set(null); }, wrong: () => set(ws[1]), solve: async fast => { set(w); if (!fast) await m.nap(900); },
        ask: async () => { await m.say(dau('noi') ? [P.say, T.thu] : P.say); },
        explain: async x => { if (x === 'x') return m.say(T.thu); await gloss(x); await m.say(farOf(x) !== far ? (far ? P.point : P.touch) : P[many ? 'm' : 'o']); }, brief: () => gloss(w),
        after: async () => { await m.say(EN(txt(w)), 'dr_khi'); await hop(0); } });
      rest(); await vao(it, far); await xong();
    };

    // ---------- 3. ĐI ĐẶT: đội từng món tới tấm thảm đúng. its: [{ o, far, who }], who = bạn đang nói (0 Khỉ, 1 Gấu)
    const dat = async (its, duo) => {
      const side = t => +t.far ^ t.who, R = [0, 1].map(i => ({ id: 'b' + i, i, p: ST[i][0], at: { x: X0 + ST[i][0][0], z: Z0 + ST[i][0][1] }, pad: false, y: 1, build: rug })), n = [0, 0], put = []; if (!duo) talk(0); C.freeze(true); C.shot(CAM); const ve = () => m.walk(X0 + (duo ? 0 : HOME[0]), Z0 + (duo ? BZ : HOME[1])); await ve(); while (K.frozen) C.freeze(false);
      const noiT = async t => { talk(t.who); if (duo) A[t.who].hop = true; try { await m.nap(200); await m.say(EN(putS(t.o, t.far)), LOOK[t.who].id); } finally { A[t.who].hop = false; } };
      await m.sort({ key: `dat-${its.map(t => `${t.o}-${t.far ? 'there' : 'here'}${t.who ? '-gau' : ''}`).join('-')}`, label: its.map(t => `${duo ? (t.who ? 'Gấu: ' : 'Khỉ: ') : ''}${putS(t.o, t.far)}`).join(' '), keep: true, bins: R, items: its.map(t => ({ ...t, bin: 'b' + side(t), build: p => p.at(0, .1, 0, 0, THING[t.o]) })),
        ask: async () => { C.shot(CAM); await m.say(P.put); if (duo) await m.say(P.two); }, show: noiT,
        explain: async (t, b) => { talk(t.who); await point(t.who, b.p, !t.far); if (duo && dau('ai')) await m.say([P.who, T.tinh]); await m.say(t.far ? P.near : P.far); await m.say(EN(putS(t.o, t.far)), LOOK[t.who].id); await m.say(VI[t.far ? 'there' : 'here']); rest(); }, brief: async t => { await point(t.who, R[side(t)].p, t.far); await m.say(VI[t.far ? 'there' : 'here']); rest(); },
        placed: async t => { const s = side(t), k = n[s]++, x = prop(THING[t.o], R[s].p[0] + [-1.3, 1.3, 0][k], .2, R[s].p[1] - [1, 1, 1.5][k], { s: .95, shadow: false }); x.side = s; put.push(x); m.carry(null); await point(t.who, R[s].p, t.far); await m.say(EN(at(t.o, 0, t.far)), LOOK[t.who].id); rest(); await ve(); },
        after: () => Promise.all([hop(0), duo ? hop(1) : null]) });
      C.shot(CAM); await Promise.all(put.map(x => vao(x, x.side))); await xong();
    };

    // ---------- 4. BÀY CẢNH: lấy một món hay nhiều món, rồi mang tới tấm thảm gần hay xa Khỉ
    const bay = async (w, loc) => {
      const o = one(OB), [far, many] = WD[w], text = loc ? at(o, many, far) : is(w, o); let hold = null, on = null, it = null; const Q = [], R = [], src = G.shuffle(PAD.slice(0, 2)), rugs = [0, 1].map(i => prop(rug, ...[ST[i][0][0], 0, ST[i][0][1]], { shadow: false }));
      const cam = n => { hold = n; m.carry(n === null ? null : { build: p => p.at(0, .1, 0, 0, pile(o, n), .85) }); }, bo = () => { if (it) it.remove(); it = on = null; }, de = (n, f) => { bo(); on = [n, f]; it = prop(pile(o, n), ST[f][0][0], .3, ST[f][0][1] - .9, { s: 1.15, shadow: false }); };
      const tham = f => { if (hold !== null) { const n = hold; cam(null); de(n, f); G.sfx('star'); } else if (on && on[1] === f) { const n = on[0]; bo(); cam(n); } };
      talk(0); await make(lv === 3 ? CAU : HOME, { key: `bay-${loc ? 'cho-' : ''}${w}-${o}`, label: `Bày cảnh: ${text}`,
        build: pad => { [0, 1].forEach(n => { Q[n] = pad(...src[n], '', () => { bo(); cam(n); }, { y: 1, color: '#cdb4ff', build: pile(o, n) }); }); [0, 1].forEach(f => { R[f] = pad(...ST[f][0], '', () => tham(f), { y: 1, color: '#fff3c4' }); }); },
        di: () => (on && on[0] === many && on[1] === far ? [] : hold === many ? [R[far]] : on && on[0] === many && hold === null ? [R[on[1]], R[far]] : [Q[many], R[far]]),
        check: () => (!on ? 'x' : on[0] !== many ? 'n' : on[1] !== far ? 'f' : true), reset: () => { rest(); const n = on && on[0]; bo(); cam(n === many ? n : null); }, wrong: () => { cam(null); if (Math.random() < .5) de(1 - many, far); else de(many, 1 - far); },
        solve: async fast => { if (!fast) { bo(); cam(many); await m.nap(900); } cam(null); de(many, far); if (!fast) { await point(0, ST[far][0], far); await m.nap(700); rest(); } },
        ask: async () => { await m.say(dau('bay') ? [P.set, T.bay] : P.set); await m.say(EN(text), 'dr_khi'); },
        explain: async r => { if (r === 'x') return m.say([T.bay, EN(text)]); await point(0, ST[on[1]][0], on[1]); await m.say(r === 'n' ? P[on[0] ? 'm' : 'o'] : P[on[1] ? 'far' : 'near']); await m.say(r === 'n' ? P['n' + (many + 1)] : P['d' + far]); await (loc ? m.say(EN(text), 'dr_khi') : gloss(w)); }, brief: r => m.say(r === 'n' ? P['n' + (many + 1)] : r === 'x' ? T.bay : P['d' + far]),
        after: async () => { await point(0, ST[far][0], far); await m.say(EN(text), 'dr_khi'); await hop(0); } });
      rest(); const t = it; it = null; if (t) await vao(t, far); rugs.forEach(r => r.remove()); await xong();
    };

    // ---------- giữa truyện: Rái Cá đội mũ của Khỉ chạy mất, đuổi sang tiệm kem rồi vòng về suối
    let nha = null; const FAM = [0, 1.6];
    const duoi = async () => {
      const n = A[0], IC = { x: C.blocks.icecream.x, z: C.blocks.icecream.z + 8 }; C.freeze(true); C.shot({ x: X0 - 6, z: Z0 + 5, y: 1.4, yaw: 0, dist: 14, pitch: .42 }); let r = prop(otterUp, -1.4, .2, 3.4, { s: 1.1 }); G.sfx('pop');
      await r.move(n.x + 1.6, 0, n.z + .8, 700, 1.6); n.hat.visible = false; r.remove(); const oh = p => { otterUp(p); p.at(0, 1.05, .05, 0, strawHat); }; r = m.prop(oh, n.x + 1.6, 0, n.z + .8, { s: 1.1 }); n.hop = true; const s = m.say(T.mat); quiet(s); await m.nap(700); for (const [x, z] of [[-3.6, 7.6], [-3.4, 12], [-3, 16.6]]) await r.move(X0 + x, 0, Z0 + z, 520, 1); r.remove(); await s; n.hop = false;
      const step = (a, b) => { const L = C.path(a.x, a.z, b.x, b.z), D = []; for (let i = 1; i < L.length; i++) { const d = hyp(L[i].x - L[i - 1].x, L[i].z - L[i - 1].z), t = Math.atan2(L[i].x - L[i - 1].x, L[i].z - L[i - 1].z); for (let k = 0; k < d; k += 1.5) D.push([L[i - 1].x + sin(t) * k, L[i - 1].z + cos(t) * k, t]); } return m.prop(p => D.forEach(([x, z, t], i) => p.at(x + cos(t) * (i % 2 ? .3 : -.3), .1, z - sin(t) * (i % 2 ? .3 : -.3), t, q => { q.cyl(0, 0, 0, .26, .05, '#3fa9ea', { seg: 8, flat: 1 }); for (const a of [-1, 0, 1]) q.cyl(a * .2, 0, .3, .1, .05, '#3fa9ea', { seg: 6, flat: 1 }); })), 0, 0, 0, { shadow: false }); };
      C.shot(null); while (K.frozen) C.freeze(false); ngoi = null; C.pal.spot = null; const di = step({ x: X0 - 3, z: Z0 + 16.6 }, IC); r = m.prop(oh, IC.x, 0, IC.z - 2.4, { s: 1.1 });
      await m.go(IC, { say: T.duoi, icon: '🐾' }); di.remove(); C.freeze(true); const y = C.openYaw(IC.x, IC.z, 11); C.shot({ x: IC.x, z: IC.z - 1, y: 1.4, yaw: y, dist: 11, pitch: .38 }); await Promise.all([m.say(EN('here'), 'raica'), m.tween(900, u => { r.g.position.y = .14 + Math.abs(sin(u * 3 * PI)) * .8; r.g.rotation.y = y + u * 2 * PI; })]);
      const ve = { x: X0 - 3.6, z: Z0 + 2.6 }, d2 = step({ x: IC.x, z: IC.z - 2.4 }, ve); await r.move(IC.x + 3.4, 0, IC.z - 8, 700, 1.4); r.remove(); C.shot(null); while (K.frozen) C.freeze(false);
      nha = prop(p => { p.part(0, .2, 0, q => { otterFloat(q, -.75, .3, .12, .95); otterFloat(q, .75, .3, -.12, .95); q.at(0, .12, -1.7, 0, cradle, .95); }, (g, t) => { g.position.y = .2 + sin(t * 1.8) * .06; g.rotation.y = sin(t * .7) * .06; }); }, FAM[0], .1, FAM[1], { shadow: false });
      await m.go(ve, { icon: '🐾', r: 2.6 }); d2.remove(); C.freeze(true); C.shot({ x: X0 - .6, z: Z0 + 1.2, y: .9, yaw: 0, dist: 9, pitch: .62 }); ngoi = [X0 - 4.4, Z0 + .4]; K.yaw = PI / 2; n.x = X0 - 3.4; n.z = Z0 - .6; n.pt = null; await m.nap(500); await m.say([T.suyt, T.noi]); n.hop = true; await m.say(T.tang); n.hop = false; ngoi = [X0 - 10.4, Z0 + 14.9]; rest(); C.shot(CAM); await m.nap(900); while (K.frozen) C.freeze(false);
    };

    // ---------- câu của từng mức, giữ như trò cũ
    const near = G.shuffle([[0, 0], [0, 1]]), [x, y] = some(['this', 'these'], 2), [h1, h2] = some([0, 1], 2), ob = some(OB, 6), four = G.shuffle([[0, 0], [0, 1], [1, 0], [1, 1]]);
    m.unride(); C.freeze(true); C.shot(CAM); await m.nap(1100); while (K.frozen) C.freeze(false);
    if (lv === 1) { await fetch([[h1, 0], [1 - h1, 0]], true); await fetch(near); await dat([{ o: ob[0], far: h2, who: 0 }, { o: ob[1], far: 1 - h2, who: 0 }]); await duoi(); await noi([x, y]); await fetch([near[1], near[0]]); }
    else if (lv === 2) { const k = one([0, 1]); await fetch([[0, k], [0, 1 - k], [1, 0]]); await dat([{ o: ob[0], far: h1, who: 0 }, { o: ob[1], far: 1 - h1, who: 0 }, { o: ob[2], far: h2, who: 0 }]); await bay(x); await duoi(); await noi(some(['here', 'there'], 2)); await bay(one(['that', 'those', y]), true); await noi([y, x]); }
    else { const w4 = one(WS), who = one([0, 1]); await fetch(four); await dat([{ o: ob[0], far: h1, who }, { o: ob[1], far: h1, who: 1 - who }], true); await noi([w4, ...WS.filter(z => z !== w4 && (WD[z][0] === WD[w4][0] || WD[z][1] === WD[w4][1]))]); await duoi(); await bay(one(['that', 'those'])); await dat([{ o: ob[2], far: 0, who: 1 }, { o: ob[3], far: 1, who: 1 }, { o: ob[4], far: h2, who: 0 }], true); await fetch([four[1], four[0], four[2], four[3]]); }

    // ---------- kết: cả nhà Rái Cá kết bè chở bé ngược suối tới hồ vịt rồi quay về
    C.freeze(true); C.shot({ x: X0, z: Z0 + 5.5, y: 1.2, yaw: 0, dist: 15, pitch: .5 }); ngoi = [X0 - 3.2, Z0 + 4.9]; await m.walk(X0 - 3, Z0 + 7); K.yaw = PI / 2; nha.remove();
    const raft = prop(p => p.part(0, .3, 0, q => { q.cyl(0, .12, .2, 1.2, .12, '#5fc457', { seg: 18, top: '#8edb6a' }); for (const s of [-1, 1]) { otterFloat(q, s * .98, -.75, s * -.1, .72); otterFloat(q, s * .98, 1.2, s * .1, .72); } q.at(0, .14, -1.75, 0, cradle, .85); }, (g, t) => { g.position.y = .3 + sin(t * 2) * .05; }), FAM[0], 0, FAM[1], { shadow: false });
    const s = m.say(T.be); quiet(s); await raft.move(X0, 0, Z0 + 6.4, 1500); A.forEach(n => { n.hop = true; }); const kx = K.x, kz = K.z, qx = C.pal.x, qz = C.pal.z; ride = .45; em = { x: qx, z: qz }; G.sfx('pop'); await m.tween(500, u => { K.x = kx + (X0 + .52 - kx) * u; K.z = kz + (Z0 + 6.6 - kz) * u; em.x = qx + (X0 - .52 - qx) * u; em.z = qz + (Z0 + 6.6 - qz) * u; ride = .45 + sin(u * PI) * 1.2; }); await s;
    const U = 1 - (16.4 - 6.4) / LINE.slice(1).reduce((n, a, i) => n + hyp(a[0] - LINE[i][0], a[1] - LINE[i][1]), 0); K.anim = C.pal.anim = 'cheer'; const shot = { x: X0, z: Z0 + 5, y: 1.2, yaw: 0, dist: 14, pitch: .5 }; C.shot(shot); G.sfx('star');
    await m.tween(9000, u => { const k = U - (U - .2) * sin(u * PI), a = along(k); const c = cos(a[2] * .9) * .52, d = sin(a[2] * .9) * .52; K.x = X0 + a[0] + c; K.z = Z0 + a[1] + .2 - d; em.x = X0 + a[0] - c; em.z = Z0 + a[1] + .2 + d; K.yaw = sin(u * 4 * PI) * .5; raft.g.position.x = X0 + a[0]; raft.g.position.z = Z0 + a[1]; raft.g.rotation.y = a[2] * .9; shot.x = K.x * .7 + X0 * .3; shot.z = K.z + 1; });
    K.anim = 'idle'; C.pal.anim = null; const ex = K.x, ez = K.z, fx2 = em.x, fz = em.z; ngoi = [X0 - 3.6, Z0 + 5.6]; await m.tween(500, u => { K.x = ex + (X0 - 3.4 - ex) * u; K.z = ez + (Z0 + 8 - ez) * u; em.x = fx2 + (ngoi[0] - fx2) * u; em.z = fz + (ngoi[1] - fz) * u; ride = u < 1 ? .45 * (1 - u) + sin(u * PI) * 1.2 + .001 : 0; }); ride = 0; em = null; A.forEach(n => { n.hop = false; }); K.yaw = 0; C.shot({ x: X0, z: Z0 + 7, y: 1.4, yaw: 0, dist: 19, pitch: .5 }); A.forEach(n => { n.hop = true; }); G.sfx('win');
  }

  const lines = () => [...Object.values(P), ...Object.values(VI), ...Object.values(T), ...[1, 2, 3].flatMap(l => story(G.state.heroName, '', l)), ...[...WS, 'here', 'there', ...OB.flatMap(o => [...WS.map(w => is(w, o)), ...[0, 1].flatMap(f => [putS(o, f), at(o, 0, f), at(o, 1, f)])])].map(EN)];
  C.mission({ id: 'c_dayro', thay: 'q_dayro', kid: 'bum', area: 'en', skill: 'en.dayro', title: 'Hai Bờ Suối', icon: '🏞️', giver: 'npark', levels: 3, total: [5, 6, 6], story, end: END, steps, lines });
})();


// Nhiệm vụ "Quái Kem trùm chăn Mặt Trời" (thay bài Trạm Trái Đất): Sun, Earth, Moon; đất hay nước; Mặt Trời cho sáng và ấm; kem tan ngoài nắng; cây cần nắng.
// Quái Kem trùm chăn lên Mặt Trời của trạm cho kem khỏi chảy. Bé kéo chăn ra, đuổi theo tới Bến Cảng và rừng cắm trại, dạy bạn ấy dùng bóng râm, rồi cùng về cứu cây.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', sin = Math.sin, cos = Math.cos;
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n);

  // ---------- lời của trò cũ (nguyên văn, đã có giọng)
  const P = {
    find: 'Con chạm vào', youSky: 'Con vừa chọn', needSky: 'Mình đang tìm', window: 'Nhìn qua ô cửa tròn, mình thấy', lw: 'Đây là đất hay là nước?',
    eyes: 'Con nhớ nhé, không nhìn thẳng vào Mặt Trời, vì sẽ hại mắt.', dark: 'Nếu không có Mặt Trời, trời sẽ thế nào?', sunGive: 'Mặt Trời cho mình ánh sáng và hơi ấm.', noSun: 'Tắt Mặt Trời đi thì hết ánh sáng, hết hơi ấm.', darkAns: 'Vậy trời sẽ tối và lạnh.',
    iceShade: 'Trong bóng râm mát hơn, nên kem tan chậm.', iceSun: 'Ngoài nắng, Mặt Trời làm kem nóng lên và chảy ra.', boxWhy: 'Trong hộp tối không có ánh nắng, nên cây bị vàng và yếu.', plantSun: 'Cây cần ánh nắng để lớn.',
    end: 'Trạm quan sát xong việc rồi! Con biết nhiều về Trái Đất lắm!',
  };
  // câu của các trò khác trong phố (đã có giọng)
  const O = { duoi: 'Con đuổi theo nhanh nhé!', thuTu: 'Con đi từ lúc đầu tiên đến lúc sau cùng.', som: 'Vẫn còn một lúc sớm hơn.', coNang: 'Cây này đã có nắng rồi.', ve: 'Mình lái xe về trạm nhé. Có bất ngờ đó!', to: 'Bây giờ mình làm cây kem khổng lồ!', loi: 'Tớ xin lỗi cả phố nhé!', cuaCon: 'Còn đây là cây kem của con!' };
  // câu mới
  const T = {
    ai: 'Ai đang nói vậy? Con đi tới bạn đó nhé.', chay: 'Kem của tớ chảy hết rồi! Tại Mặt Trời đó!', trum: 'Tớ trùm chăn cho Mặt Trời ngủ luôn!', keo: 'Con tới kéo cái chăn ra nhé.',
    anh: 'Cạp cạp! Quái Kem làm rơi ảnh của trạm ở đây.', rung: 'Quái Kem trốn ở khu cắm trại đó!', hu: 'Hu hu, cây kem cuối cùng của tớ!', tan: 'Kem ngoài nắng chảy ra thế nào?',
    k0: 'Lúc này kem vẫn còn tròn.', k1: 'Lúc này kem mới chảy một chút.', k2: 'Lúc này kem đã chảy hết rồi.',
    du: 'Con cắm cây dù sao cho bóng râm che được cây kem nhé.', chua: 'Bóng râm chưa che tới cây kem.', doan: 'Nắng chiếu từ bên nào tới? Con đoán xem bóng râm nằm ở đâu.', trai: 'Mặt Trời ở bên trái, nên bóng râm nằm bên phải.', phai: 'Mặt Trời ở bên phải, nên bóng râm nằm bên trái.', tren: 'Mặt Trời ở trên cao, nên bóng râm nằm ngay dưới dù.',
    vui: 'Kem hết chảy rồi! Tớ không cần tắt Mặt Trời nữa.', can: 'Thứ này cần nắng hay cần bóng râm?', ao: 'Áo ướt cần nắng mới mau khô.', soco: 'Sô cô la ở ngoài nắng thì chảy ra.', tuyet: 'Người tuyết ở ngoài nắng thì tan mất.',
    hop: 'Tớ còn giấu cây trong hộp. Tớ tưởng cây cũng sợ nắng!', vang: 'Con tìm hết cây bị vàng và yếu nhé.', kin: 'Cây nào không có nắng? Con tìm hết nhé.', ho: 'Hộp này mở nắp, nên nắng chiếu vào được.', kinh: 'Hộp kính trong suốt, nên nắng vẫn vào được.', bavien: 'Kem Mặt Trời, kem Trái Đất, kem Mặt Trăng!',
  };
  const SKY = {
    sun: { en: EN('the Sun'), why: 'Mặt Trời màu vàng, toả sáng và rất nóng.', do: 'Mình rất nóng và tự phát ra ánh sáng.' },
    earth: { en: EN('the Earth'), why: 'Trái Đất có nước màu xanh dương và đất màu xanh lá. Mình sống ở đây.', do: 'Mình có biển xanh, có cây, có cả nhà con.' },
    moon: { en: EN('the Moon'), why: 'Mặt Trăng màu xám trắng, có nhiều hố tròn.', do: 'Mình là bạn nhỏ đi vòng quanh Trái Đất.' },
  };
  const PLACES = {
    sea: { en: EN('the sea'), water: 1, why: 'Biển đầy nước. Thuyền chạy được trên nước.' }, lake: { en: EN('a lake'), water: 1, why: 'Hồ là chỗ trũng chứa đầy nước. Thuyền chạy được trên nước.' }, river: { en: EN('a river'), water: 1, why: 'Sông là dòng nước chảy dài. Thuyền chạy được trên nước.' },
    mountain: { en: EN('a mountain'), why: 'Núi là đất đá cao. Mình đi bộ được trên đất.' }, desert: { en: EN('a desert'), why: 'Sa mạc toàn cát khô, rất ít nước. Mình đi bộ được trên cát.' }, forest: { en: EN('a forest'), why: 'Rừng mọc trên đất. Mình đi bộ được trên đất.' },
  };
  const LW = { land: EN('land'), water: EN('water') }, chu = s => s.slice(4);

  // ---------- hình trên nhãn (tự vẽ)
  const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, svg = (s, px = 132) => `<svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px;display:block">${s}</svg>`;
  const rays = Array.from({ length: 12 }, (_, i) => `<path d="M50 10V2" transform="rotate(${i * 30} 50 50)" stroke="#ffb300" stroke-width="7" stroke-linecap="round"/>`).join(''), sunArt = `${rays}<circle cx="50" cy="50" r="31" fill="#ffd23f" ${st}/>`;
  const g = (s, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const LAND = `<path d="M8 40q42-22 84 0v44q-42 12-84 0z" fill="#a9764a" ${st}/><path d="M8 40q42-22 84 0-20 14-42 8T8 40z" fill="#7ed06a" ${st}/>`, WATER = `<path d="M50 8q34 40 34 58a34 30 0 0 1-68 0q0-18 34-58z" fill="#3fa9f5" ${st}/><path d="M34 62q2 16 16 18" stroke="#d6efff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const DU = `<path d="M50 30V94" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M50 30V94" stroke="#fffaf0" stroke-width="4"/><path d="M6 46Q12 8 50 8T94 46Q82 38 72 46 61 38 50 46 39 38 28 46 18 38 6 46Z" fill="#ff7a6b" ${st}/><path d="M50 8Q34 22 28 46M50 8Q66 22 72 46" fill="none" ${st}/>`;
  // mặt trời hoặc trăng sao, bạn nhỏ thấy ấm hoặc run vì lạnh
  const canh = (sang, am) => {
    const c = am ? '#ffcf9a' : '#a9d4ff', r = am ? '' : `<path d="M10 58l-6 5 6 5-6 5M78 58l6 5-6 5 6 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M10 58l-6 5 6 5-6 5M78 58l6 5-6 5 6 5" fill="none" stroke="#2f7fd0" stroke-width="2.5" stroke-linecap="round"/>`;
    return `<rect x="1" y="1" width="98" height="98" rx="16" fill="${sang ? '#aee6ff' : '#2d2a5b'}"/>${sang ? g(sunArt, 60, 2, .36) : '<path d="M84 8A13 13 0 1 0 93 27A11 11 0 0 1 84 8Z" fill="#ffe9a8"/><circle cx="16" cy="16" r="2.5" fill="#fff"/><circle cx="50" cy="12" r="2.5" fill="#fff"/><circle cx="62" cy="26" r="2" fill="#fff"/>'}<circle cx="44" cy="62" r="28" fill="${c}" ${st}/>${r}<circle cx="34" cy="57" r="4" fill="${INK}"/><circle cx="54" cy="57" r="4" fill="${INK}"/>${am ? `<path d="M32 69q12 12 24 0" fill="none" ${st}/><circle cx="26" cy="67" r="4" fill="#ff8f8f"/><circle cx="62" cy="67" r="4" fill="#ff8f8f"/>` : `<path d="M31 73l5-5 5 5 5-5 5 5 5-5" fill="none" ${st}/>`}`;
  };
  const BOW = `<rect x="1" y="1" width="98" height="98" rx="16" fill="#d9f2ff"/>${['#ff5a6e', '#ffb03a', '#ffe14d', '#6fd06a', '#4aa8f0'].map((c, i) => `<path d="M${10 + i * 7} 82a${40 - i * 7} ${50 - i * 7} 0 0 1 ${80 - i * 14} 0" fill="none" stroke="${c}" stroke-width="7"/>`).join('')}`;
  const que = `<path d="M33 50H67L50 94Z" fill="#e8a653" ${st}/><path d="M42 52L56 78M58 52L44 78" stroke="#b97a34" stroke-width="2.5"/>`;
  const KEM = [`${que}<circle cx="50" cy="31" r="22" fill="#ff9fc0" ${st}/><circle cx="42" cy="24" r="4.5" fill="#fff"/>`,
    `${que}<path d="M28 34Q30 14 50 14T72 34Q74 44 70 52Q70 66 64 66 59 66 59 54 54 60 50 54 46 60 41 54 41 74 35 74 29 74 30 54 26 44 28 34Z" fill="#ff9fc0" ${st}/>`,
    `<ellipse cx="50" cy="84" rx="45" ry="13" fill="#ff9fc0" ${st}/><g transform="translate(6 -8) rotate(14 50 60)">${que}</g><path d="M36 38Q52 28 70 46" fill="none" stroke="#ff9fc0" stroke-width="9" stroke-linecap="round"/><path d="M42 44V62" stroke="#ff9fc0" stroke-width="8" stroke-linecap="round"/>`];

  // ---------- hình 3D
  const quaCau = {
    sun: (q, R) => { q.ball(0, 0, 0, R, '#ffd23f', { seg: 16, flat: 1 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.cone(cos(a) * R * 1.08, sin(a) * R * 1.08, 0, R * .17, R * .42, i % 2 ? '#ff9f2e' : '#ffb52e', { seg: 5, rz: a - PI / 2, flat: 1 }); } for (const s of [-1, 1]) { q.ball(s * R * .34, R * .16, R * .92, R * .1, INK, { seg: 7, sz: .5 }); q.ball(s * R * .56, -R * .12, R * .8, R * .13, '#ff9f6b', { seg: 7, sz: .4 }); } for (let i = -2; i <= 2; i++) q.ball(i * R * .11, -R * .2 + i * i * R * .03, R * .97, R * .055, INK, { seg: 5, sz: .6 }); },
    earth: (q, R) => { q.ball(0, 0, 0, R, '#3fa9f5', { seg: 18 }); for (const [a, b, r] of [[.1, .5, .5], [.55, .1, .42], [.3, -.45, .36], [2, .35, .55], [2.5, -.2, .4], [4, .2, .56], [4.4, -.4, .38], [5.3, .55, .36]]) q.ball(sin(a) * cos(b) * R * .6, sin(b) * R * .6, cos(a) * cos(b) * R * .6, R * r, '#63c755', { seg: 9 }); for (const s of [-1, 1]) q.ball(0, s * R * .78, 0, R * .34, '#ffffff', { seg: 8, sy: .72 }); },
    moon: (q, R) => { q.ball(0, 0, 0, R, '#e9e6da', { seg: 16 }); for (const [a, b, r] of [[-.4, .4, .3], [.45, -.2, .36], [.35, .75, .18], [-.5, -.5, .22], [1.6, .2, .34], [2.4, -.3, .28], [3.2, .4, .36], [4.2, -.1, .3], [5, .5, .22]]) q.ball(sin(a) * cos(b) * R * .86, sin(b) * R * .86, cos(a) * cos(b) * R * .86, R * r * .75, '#b9b29c', { seg: 7 }); },
  };
  const xoay = { sun: (g, t) => { g.rotation.z = sin(t * 1.4) * .1; }, earth: (g, t) => { g.rotation.y = t * .5; }, moon: (g, t) => { g.rotation.y = t * .35; } };
  const treo = (k, R, y, z = 0) => p => p.part(0, y, z, q => quaCau[k](q, R), xoay[k]);
  const cot = (k, R, y) => p => { p.cyl(0, 0, 0, .95, .35, '#8d9bb8', { seg: 14 }); p.cyl(0, .3, 0, .13, y - R - .3, '#eef1fa', { seg: 7 }); treo(k, R, y)(p); };
  const chan = p => { p.raw(new p.T.SphereGeometry(1, 16, 7, 0, 2 * PI, 0, PI * .6), 0, 0, 0, 2.15, 2.15, 2.15, '#7a5fd0', { top: '#a48cf0' }); for (let i = 0; i < 10; i++) { const a = i * PI / 5, b = .15 + (i % 3) * .38; p.ball(sin(a) * cos(b) * 2.1, sin(b) * 2.1, cos(a) * cos(b) * 2.1, .2, '#ffe08a', { seg: 6 }); } for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(sin(a) * 2.04, -.72, cos(a) * 2.04, .3, '#fff3df', { seg: 6 }); } };
  const oc = (p, x, y, z, k, kem = 1) => p.at(x, y, z, 0, q => { q.cyl(0, 0, 0, .06, 1, '#e8a653', { r2: .42, seg: 10 }); q.cyl(0, .92, 0, .46, .14, '#c98438', { seg: 10 }); if (kem) { q.ball(0, 1.4, 0, .55, '#ff9fc0', { seg: 11 }); q.ball(-.2, 1.62, .42, .09, '#ffffff', { seg: 5 }); } }, k);
  const vung = p => { p.disc(0, 0, 1, '#ff9fc0', .07, { seg: 14 }); p.disc(.95, .3, .42, '#ff9fc0', .075, { seg: 10 }); p.disc(-.8, .5, .34, '#ff9fc0', .075, { seg: 10 }); p.ball(-.2, .05, -.1, .3, '#ffc2d8', { seg: 7, sy: .35 }); };
  const kemCay = p => { p.cyl(0, 0, 0, .7, .5, '#c98a4b', { seg: 10 }); oc(p, 0, .5, 0, 1.2); }, kemTan = p => { p.cyl(0, 0, 0, .7, .5, '#c98a4b', { seg: 10 }); oc(p, 0, .5, 0, 1.5, 0); p.ball(0, 2, 0, .5, '#ff9fc0', { seg: 9, sy: .45 }); for (const [x, y] of [[-.5, 1.2], [.42, 1.4], [.1, 1.05]]) p.ball(x, y, .35, .17, '#ff9fc0', { seg: 6, sy: 2.6 }); p.at(0, 0, .6, 0, vung, 1.3); };
  // Quái Kem: cục bông màu bạc hà, sừng nhỏ, mũ ốc quế úp ngược
  const quaiKem = p => {
    p.ball(0, 1, 0, 1, '#6fdcc0', { seg: 14, sy: 1.02, top: '#a5f0dc' }); p.ball(0, .8, .52, .62, '#e4fff5', { seg: 10, sz: .85 });
    for (const s of [-1, 1]) { p.ball(s * .34, 1.42, .74, .27, '#ffffff', { seg: 10 }); p.ball(s * .31, 1.4, .96, .13, INK, { seg: 8 }); p.ball(s * .27, 1.46, 1.06, .045, '#ffffff', { seg: 5 }); p.ball(s * .68, 1.12, .68, .15, '#ff9fb2', { seg: 7, sz: .5 }); p.ball(s * 1.02, .85, .25, .3, '#6fdcc0', { seg: 8, sy: 1.4 }); p.ball(s * .42, .12, .3, .32, '#4cbda2', { seg: 8, sy: .55, sz: 1.35 }); p.cone(s * .66, 1.68, 0, .17, .5, '#ffd23f', { seg: 7, rz: -s * .5 }); }
    for (let i = -2; i <= 2; i++) p.ball(i * .1, 1.03 + i * i * .028, 1.0, .05, INK, { seg: 5 }); p.box(.1, .9, .98, .12, .13, .05, '#ffffff');
    p.cyl(0, 1.86, 0, .56, 1, '#e8a653', { r2: .05, seg: 10 }); p.cyl(0, 1.8, 0, .62, .16, '#ff9fc0', { seg: 12 }); for (const [x, y] of [[-.3, 1.7], [.1, 1.62], [.4, 1.72]]) p.ball(x, y, .48, .13, '#ff9fc0', { seg: 6, sy: 1.6 });
  };
  // bạn của Quái Kem, đứng cạnh sân lúc hỏi: que kem cam cao, một mắt to, lè lưỡi
  const queKem = p => {
    p.box(0, 0, 0, .26, .8, .16, '#e8bd84'); for (const s of [-1, 1]) { p.ball(s * .3, .12, .16, .24, '#7a5fd0', { seg: 5, sy: .6, sz: 1.4 }); p.ball(s * .74, 1.2 + s * .2, .1, .19, '#ff9f3d', { seg: 5, sy: 1.8, rz: s * .7 }); p.ball(s * .4, 1.14, .36, .12, '#ff5d7a', { seg: 5, sz: .4 }); }
    p.soft(0, .62, 0, 1.24, 1.7, .66, '#ff9f3d', { b: .3, top: '#ffd84d' }); for (const x of [-.36, 0, .36]) p.ball(x, 2.02 - Math.abs(x) * .3, .27, .13, '#ffe98a', { seg: 5, sy: 2, sz: .7 });
    p.ball(0, 1.55, .3, .3, '#ffffff', { seg: 10, sz: .7 }); p.ball(.04, 1.52, .48, .15, INK, { seg: 7, sz: .5 }); p.ball(.09, 1.59, .55, .05, '#ffffff', { seg: 5 });
    p.soft(0, .9, .3, .44, .2, .1, INK, { b: .08 }); p.box(.08, 1.0, .34, .11, .1, .04, '#ffffff'); p.ball(-.08, .92, .36, .1, '#ff7f9c', { seg: 5, sy: .8, sz: .4 });
  };
  const thuyen = p => { p.soft(0, 0, 0, 1.3, .36, .4, '#ff7a4a', { b: .14 }); p.cyl(0, .3, 0, .05, 1.1, '#8a5a34', { seg: 5 }); p.box(.32, .5, 0, .55, .7, .05, '#fffaf0'); p.box(-.24, .5, 0, .4, .5, .05, '#ffd23f'); };
  const nguoi = p => { for (const s of [-1, 1]) { p.box(s * .13, 0, 0, .14, .32, .16, '#3b5ba9'); p.ball(s * .13, .06, .08, .13, '#e2483d', { seg: 6, sz: 1.4 }); } p.cyl(0, .3, 0, .3, .5, '#ff9f43', { r2: .2, seg: 8 }); p.ball(0, 1, 0, .28, '#ffdcb8', { seg: 9 }); p.ball(0, 1.12, 0, .3, '#e2483d', { seg: 9, sy: .6 }); };
  const NUA = (p, y, c, z = .06) => p.raw(new p.T.CircleGeometry(2.3, 22, PI, PI), 0, y, z, 1, 1, 1, c, { flat: 1 }), thong = (p, x, y, k, c = '#2f8f3a') => { p.box(x, y - .3 * k, .2, .16 * k, .4 * k, .1, '#6b4a2f'); for (let i = 0; i < 3; i++) p.cone(x, y + i * .42 * k, .25, (.56 - i * .13) * k, .72 * k, c, { seg: 7, sz: .4 }); };
  const CANH = {
    sea: p => { NUA(p, .15, '#2f8fdc'); for (let i = 0; i < 9; i++) p.box(-1.3 + (i % 3) * 1.25 + (i > 2 && i < 6 ? .35 : 0), -.35 - Math.floor(i / 3) * .55, .1, .55, .08, .04, '#bfe8ff', { flat: 1 }); },
    lake: p => { NUA(p, .15, '#7ed06a'); p.ball(0, -.75, .1, 1.6, '#2f7fc0', { seg: 20, sy: .46, sz: .04, flat: 1 }); p.ball(0, -.75, .14, 1.48, '#3fa9f5', { seg: 20, sy: .44, sz: .05, flat: 1 }); for (const x of [-1.5, 1.45]) thong(p, x, .3, 1); thong(p, -.75, .4, .7, '#3f9a4a'); },
    river: p => { NUA(p, .3, '#7ed06a'); const pts = [[.1, .25, .3], [-.35, -.1, .38], [-.3, -.5, .48], [.2, -.85, .56], [.3, -1.25, .64], [-.1, -1.6, .7]]; for (const [x, y, r] of pts) p.ball(x, y, .1, r, '#3fa9f5', { seg: 12, sy: .62, sz: .1, flat: 1 }); for (const [x, y] of [[-.35, -.15], [.15, -.8], [.1, -1.35]]) p.box(x, y, .2, .45, .07, .03, '#d6f1ff', { flat: 1 }); thong(p, 1.35, .2, .8); thong(p, -1.45, .1, .7); },
    mountain: p => { NUA(p, -.7, '#7ed06a', .3); for (const [x, h, r] of [[-.55, 2.5, 1.35], [.85, 1.85, 1.05]]) { p.cone(x, -.95, .1, r, h, '#8c7a6b', { seg: 7, sz: 1 }); p.cone(x, -.95 + h * .66, .12, r * .37, h * .36, '#ffffff', { seg: 7 }); } },
    desert: p => { NUA(p, .1, '#f2c063'); p.ball(-.9, -.2, .1, 1.1, '#f7cf7d', { seg: 12, sy: .45, sz: .1 }); p.ball(.8, -.9, .15, 1.2, '#e0a545', { seg: 12, sy: .4, sz: .1 }); p.cyl(.85, -.7, .3, .17, 1.5, '#3f9a4a', { seg: 7 }); p.ball(.85, .82, .3, .17, '#3f9a4a', { seg: 7 }); for (const s of [-1, 1]) { p.box(.85 + s * .27, -.05 + s * .15, .3, .42, .17, .17, '#3f9a4a'); p.cyl(.85 + s * .45, -.05 + s * .15, .3, .12, .55, '#3f9a4a', { seg: 6 }); } },
    forest: p => { NUA(p, -.1, '#8b6a45'); for (const [x, y, k] of [[-1.35, -.1, 1], [-.45, .15, 1.25], [.55, .1, 1.15], [1.4, -.15, .95], [0, -.55, .95]]) thong(p, x, y, k, x ? '#2f8f3a' : '#3fa04a'); },
  };
  // ô cửa tròn của trạm, đứng trên hai chân
  const OY = 2.75, oCua = p => { p.raw(new p.T.CircleGeometry(2.35, 24), 0, OY, -.1, 1, 1, 1, '#bfe9ff', { flat: 1 }); p.ring(0, OY, .15, 2.45, .27, '#c9c3dd', { seg: 26 }); for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4 + .39) * 2.45, OY + sin(i * PI / 4 + .39) * 2.45, .42, .1, '#7a6fa8', { seg: 5 }); for (const s of [-1, 1]) { p.box(s * 1.7, 0, -.1, .35, 1.3, .5, '#7a6fa8'); p.box(s * 1.7, 0, 0, .9, .2, 1.2, '#5b5288'); } };
  const nap = p => { p.cyl(0, 0, 0, 2.3, .16, '#6a5fa8', { rx: PI / 2, seg: 22 }); for (let i = 0; i < 6; i++) p.box(0, 0, .17, .12, 2.1, .04, '#8f84cc', { rz: i * PI / 3, flat: 1 }); };
  const duCam = p => { p.cyl(0, 0, 0, .11, 4.3, '#fffaf0', { seg: 7 }); for (let i = 0; i < 8; i++) p.at(0, 3.75, 0, i * PI / 4, q => q.ball(1.05, 0, 0, 1.15, i % 2 ? '#fffaf0' : '#ff7a6b', { seg: 8, sy: .32, sz: .72, rz: -.32 })); p.ball(0, 4.42, 0, .2, '#ffd23f', { seg: 7 }); };
  const la = (p, x, y, r, s, c) => p.ball(x, y, .05, r, c, { seg: 7, sy: .24, sz: .5, rz: s });
  const cay = khoe => p => { p.cyl(0, 0, 0, .42, .62, '#ff8f6b', { r2: .58, seg: 10 }); p.cyl(0, .56, 0, .5, .08, '#7c5034', { seg: 10 }); if (khoe) { p.cyl(0, .6, 0, .08, 1.15, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) { la(p, s * .42, 1.05, .5, s * .5, '#5cc54a'); la(p, s * .34, 1.42, .4, s * .6, '#6cd65a'); } for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .27, 1.9 + sin(i * 1.047) * .27, .08, .18, '#ffd23f', { seg: 6, sz: .5 }); p.ball(0, 1.9, .14, .18, '#ff8a3d', { seg: 7 }); } else { p.cyl(0, .6, 0, .05, .6, '#c9bb5a', { seg: 5, rz: -.3 }); for (const s of [-1, 1]) la(p, .18 + s * .32, 1.02, .4, s * -.8, '#ecd94f'); la(p, .3, 1.2, .26, -.5, '#f3e678'); } };
  const VO = '#8a5f3c', vach = (p, c, h = 1.6) => { p.box(0, 0, -.75, 1.9, h, .12, c); for (const s of [-1, 1]) p.box(s * .9, 0, 0, .12, h, 1.6, c); };
  const HOP = {
    // hộp tối hở mặt trước: thấy cây vàng bên trong
    toi: p => { p.box(0, 0, 0, 1.9, .1, 1.6, '#3a3158'); p.box(0, .1, -.6, 1.7, 1.6, .08, '#3a3158', { flat: 1 }); vach(p, VO, 2); p.box(0, 2, 0, 2.05, .18, 1.8, '#c98a52'); p.at(0, .1, .2, 0, cay(false), .95); },
    ngoai: p => { p.disc(0, 0, 1.2, '#fff0a0', .06, { seg: 16 }); cay(true)(p); },
    // hộp thấp mở nắp, nắp dựng bên cạnh: cây khoẻ thò lên
    mo: p => { p.disc(0, 0, 1.45, '#fff0a0', .06, { seg: 16 }); vach(p, '#c98a52', .95); p.box(0, 0, .75, 1.9, .95, .12, '#c98a52'); p.box(1.2, 0, 0, .12, 1.7, 1.6, '#dba96e', { rz: -.25 }); p.at(0, .15, 0, 0, cay(true), 1); },
    // hộp đóng kín: không thấy bên trong, trên nắp có dấu cây
    kin: p => { p.box(0, 0, 0, 1.9, 1.7, 1.6, '#c98a52'); p.box(0, 1.7, 0, 2.05, .2, 1.8, '#dba96e'); p.box(0, 0, .82, .22, 1.7, .03, '#f0d3a0', { flat: 1 }); p.at(0, 0, .8, 0, q => { for (const s of [-1, 1]) q.ball(s * .3, .95, .06, .32, '#3f8f3a', { seg: 7, sy: .5, sz: .2, rz: s * .5 }); q.box(0, .45, .04, .09, .45, .05, '#3f8f3a'); }); },
    kinh: p => { p.disc(0, 0, 1.45, '#fff0a0', .06, { seg: 16 }); for (const x of [-.9, .9]) for (const z of [-.75, .75]) p.box(x, 0, z, .12, 2.2, .12, '#ffffff'); for (const z of [-.75, .75]) p.box(0, 2.15, z, 1.92, .12, .12, '#ffffff'); for (const x of [-.9, .9]) p.box(x, 2.15, 0, .12, .12, 1.6, '#ffffff'); p.box(0, .02, -.74, 1.7, 2.1, .03, '#c8f1ff', { flat: 1 }); for (const [x, y] of [[-.45, 1.5], [-.15, 1.62]]) p.box(x, y, -.7, .08, .6, .02, '#ffffff', { rz: -.5, flat: 1 }); p.at(0, .1, 0, 0, cay(true), .95); },
  };
  const VAT = {
    hoa: { bin: 'nang', loi: P.plantSun, build: p => p.at(0, 0, 0, 0, cay(true), 1.1) },
    cachua: { bin: 'nang', loi: P.plantSun, build: p => { p.cyl(0, 0, 0, .5, .6, '#6cb8ff', { r2: .62, seg: 10 }); p.cyl(0, .5, 0, .07, 1.5, '#4aa84e', { seg: 6 }); for (const [x, y] of [[-.4, 1], [.42, 1.25], [-.3, 1.6], [.2, 1.85]]) { la(p, x, y, .4, x, '#5cc54a'); p.ball(x * 1.3, y - .22, .3, .2, '#ff4d4d', { seg: 7 }); } } },
    ao: { bin: 'nang', loi: T.ao, build: p => { p.box(0, 1.9, 0, 1.9, .07, .07, '#8a5a34'); p.box(0, .75, 0, 1, 1.15, .14, '#4aa8f0'); for (const s of [-1, 1]) p.box(s * .62, 1.35, 0, .5, .45, .14, '#4aa8f0', { rz: s * .4 }); p.box(0, 1.2, .08, 1, .16, .04, '#ffffff'); for (const [x, y] of [[-.35, .45], [.05, .3], [.4, .5]]) { p.ball(x, y, 0, .11, '#2f8fdc', { seg: 6 }); p.cone(x, y + .06, 0, .09, .2, '#2f8fdc', { seg: 6 }); } } },
    kem: { bin: 'ram', loi: P.iceSun, build: p => oc(p, 0, 0, 0, 1.25) },
    soco: { bin: 'ram', loi: T.soco, build: p => { p.box(0, 0, 0, 1.2, 1.7, .2, '#6b3f26'); for (let i = 0; i < 6; i++) p.soft(-.29 + (i % 2) * .58, .85 + Math.floor(i / 2) * .27, .08, .5, .22, .14, '#8a5433', { b: .05 }); p.box(0, -.02, 0, 1.3, .85, .28, '#ff5d7a'); p.box(0, .3, .03, 1.31, .22, .28, '#ffd23f'); } },
    tuyet: { bin: 'ram', loi: T.tuyet, build: p => { p.ball(0, .55, 0, .62, '#ffffff', { seg: 11 }); p.ball(0, 1.4, 0, .44, '#ffffff', { seg: 10 }); p.cone(0, 1.38, .4, .08, .36, '#ff8a2b', { seg: 6, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(s * .16, 1.52, .38, .06, INK, { seg: 5 }); for (const y of [.4, .7]) p.ball(0, y, .58, .06, INK, { seg: 5 }); p.ring(0, 1.04, 0, .36, .1, '#ff5d5d', { rx: PI / 2, seg: 12 }); p.cyl(0, 1.74, 0, .4, .06, INK, { seg: 10 }); p.cyl(0, 1.78, 0, .26, .36, INK, { seg: 10 }); } },
  };
  // ba viên kem: Mặt Trời, Trái Đất, Mặt Trăng
  const ocTo = p => { p.cyl(0, 0, 0, .3, 3, '#e8a653', { r2: 1.5, seg: 16 }); for (let i = 0; i < 8; i++) for (const s of [-1, 1]) p.at(0, 0, 0, i * PI / 4, q => q.box(0, .5, .62, .07, 2.4, .06, '#b97a34', { rx: .37, rz: s * .3 })); p.cyl(0, 2.9, 0, 1.62, .35, '#c98438', { seg: 16 }); };

  async function steps(m, lv) {
    const S = C.blocks.space, PO = C.blocks.port, CA = C.blocks.camp, sx = S.x, sz = S.z, px = PO.x, pz = PO.z, cx = CA.x, cz = CA.z, H = C.player, W = C.W, D = C.DAY;
    const free = () => { m.shot(null); while (H.frozen) C.freeze(false); }, hold = () => { if (!H.frozen) C.freeze(true); }, cam = (x, z, y, dist, pitch = .36) => m.shot({ x, z, y, yaw: 0, dist, pitch });
    const lon = async (build, x, y, z, ms = 700, o) => { const p = m.prop(build, x, y, z, o); await m.tween(ms, u => p.g.scale.setScalar(.05 + .95 * u)); return p; };
    // xe hiện ngay cạnh bé, phía giữa sân, để nằm trong màn hình
    const canh2 = (bx, bz) => ({ x: H.x > bx ? H.x - 4.5 : H.x + 4.5, z: Math.max(bz + 6, Math.min(bz + 13, H.z + 1.2)) });
    // trời tối dần rồi sáng lại; thoát giữa chừng thì trả màu trời
    let song = true; const X = window.THREE, ca = new X.Color(), cb = new X.Color(), tron = (a, b, u) => '#' + ca.set(a).lerp(cb.set(b), u).getHexString(), troi = u => { if (song) C.sky(u ? { bg: tron(D.bg, '#1f2766', u), fog: tron(D.fog, '#1f2766', u), hemi: tron(D.hemi, '#a9b8ff', u), hemiI: D.hemiI + (1.15 - D.hemiI) * u, sunI: D.sunI + (.35 - D.sunI) * u } : D); }; m.clean(() => { troi(0); song = false; });
    // Quái Kem: '' đứng nhún, 'truoc' nhảy phía trước xe, 'xe' ngồi sau xe, 'theo' chạy theo bé
    const quai = (x, z, o) => {
      const q = m.prop(quaiKem, x, 0, z, o); let last = C.now; q.kieu = ''; const t0 = t => {
        const dt = Math.min(.1, Math.max(0, t - last)), nhay = Math.abs(sin(t * 7)), di = (tx, tz, v) => { const a = tx - q.x, b = tz - q.z, d = Math.hypot(a, b); if (d > .2) { const k = Math.min(d, v * dt) / d; q.x += a * k; q.z += b * k; q.g.rotation.y = Math.atan2(a, b); } return d; }; last = t;
        if (q.kieu === 'truoc') { const d = di(Math.max(px + 3, Math.min(q.x, H.x - 13)), sz + 21.5, 26); q.g.position.set(q.x, .14 + (d > .3 ? nhay * .8 : 0), q.z); }
        else if (q.kieu === 'xe') { if (H.car) { q.x = H.x - sin(H.yaw) * 1.9; q.z = H.z - cos(H.yaw) * 1.9; q.g.position.set(q.x, 1.35 + Math.abs(sin(t * 5)) * .12, q.z); q.g.rotation.y = H.yaw; } }
        else if (q.kieu === 'theo') { const d = Math.hypot(H.x - q.x, H.z - q.z); if (d > 3.4) di(H.x, H.z, Math.min(14, d * 2.2)); q.g.position.set(q.x, .14 + (d > 3.4 ? nhay * .5 : 0), q.z); }
        else if (q.nhun) q.g.position.y = .14 + Math.abs(sin(t * 6)) * .3; else if (q.run) q.g.rotation.z = sin(t * 26) * .05;
      }; W.ticks.add(t0); m.clean(() => W.ticks.delete(t0)); return q;
    };

    // ===== 1. ĐÁNH THỨC BA QUẢ CẦU: mang ngôi sao tới đúng quả cầu nghe được
    const bo = lv === 1 ? G.shuffle(['earth', pick(['sun', 'moon'])]) : ['sun', 'earth', 'moon'];
    const vi = { moon: -6.6, sun: 0, earth: 6.6 }, cau = {};
    await m.sort({ key: 'cau-' + bo.slice().sort().join('-') + (lv === 3 ? '-do' : ''), skill: 'en.tu', label: (lv === 3 ? 'Câu đố: ' : 'Nghe: ') + bo.map(k => chu(SKY[k].en)).join(', '), gap: 6.6,
      bins: ['moon', 'sun', 'earth'].map(k => ({ id: k, y: 1.7, build: treo(k, 1.15, 2.35, -1.7) })), items: bo.map(k => ({ bin: k, k, build: p => { for (let i = 0; i < 5; i++) p.cone(sin(i * 1.257) * .28, .35 + cos(i * 1.257) * .28, 0, .22, .42, '#ffd23f', { seg: 4, rz: -i * 1.257, flat: 1 }); p.ball(0, .35, 0, .33, '#ffd23f', { seg: 8, flat: 1 }); } })),
      ask: lv === 3 ? T.ai : null, show: it => m.say(lv === 3 ? SKY[it.k].do : [P.find, SKY[it.k].en]),
      explain: (it, b) => m.say([P.youSky, SKY[b.id].en, SKY[b.id].why, ...(lv === 3 ? [] : [P.needSky, SKY[it.k].en])]), brief: it => m.say(SKY[it.k].why),
      placed: it => (lv === 2 ? m.nap(450) : m.say(SKY[it.k].en)),
      after: async () => { G.sfx('star'); C.W.pads.forEach(s => { if (SKY[s.o.id]) s.pad.g.visible = false; }); const l = await Promise.all(Object.keys(vi).map(k => lon(cot(k, k === 'sun' ? 1.45 : 1.15, k === 'sun' ? 4.4 : 3.7), sx + vi[k], 0, sz + 1.2, 800, { sr: 1.1 }))); Object.keys(vi).forEach((k, i) => { cau[k] = l[i]; }); await m.say(P.eyes); } });

    // ===== 2. KHÔNG CÓ MẶT TRỜI: đoán trước, rồi Quái Kem làm cho thấy thật
    await m.choose({ key: 'toi' + (lv === 3 ? '-3' : ''), label: 'Không có Mặt Trời thì tối và lạnh', gap: 6.8, shot: { y: 3.5 },
      options: (lv === 3 ? [[canh(0, 0), 'tối và lạnh', 1], [canh(0, 1), 'tối và ấm'], [canh(1, 0), 'sáng và lạnh']] : [[canh(0, 0), 'tối và lạnh', 1], [canh(1, 1), 'sáng và ấm'], [BOW, 'có cầu vồng']]).map(([a, t, ok]) => ({ ok: !!ok, html: svg(a, 138) + `<small>${t}</small>` })),
      ask: P.dark, explain: () => m.say([P.sunGive, P.noSun]), brief: () => m.say([P.noSun, P.darkAns]) });

    hold(); await m.walk(sx - 3.4, sz + 7.4); H.yaw = 2.4; cam(sx + 1, sz + 3, 2.4, 17, .3); const qk = quai(sx + 12, sz + 8); G.sfx('pop');
    const kemQ = m.prop(p => p.at(0, 0, 0, 0, vung, .8), sx + 5.2, 0, sz + 6.6, { shadow: false }); qk.g.rotation.y = -.5; await qk.move(sx + 5, 0, sz + 5, 900, 1.4); await m.say(T.chay, 'quai');
    const ch = m.prop(chan, sx + 5, 3.2, sz + 5, { shadow: false }); G.sfx('pop'); await Promise.all([ch.move(sx, 4.5, sz + 1.2, 1100, 2.5), m.say(T.trum, 'quai')]); G.sfx('wrong'); await m.tween(900, u => troi(u));
    H.anim = 'idle'; await m.say(P.noSun); free();
    await m.go({ x: sx, z: sz + 4.6 }, { say: T.keo, icon: '🧣', r: 1.7 }); hold(); H.yaw = PI; cam(sx + 1, sz + 3, 2.4, 17, .3); m.jump(); G.sfx('star');
    await Promise.all([ch.move(sx - 6.4, .1, sz + 5.6, 900, 1.5), m.tween(1000, u => troi(1 - u)), m.tween(900, u => { ch.g.scale.y = 1 - u * .62; })]); await m.say(P.sunGive); ch.remove();
    const di = qk.move(sx + 6, 0, sz + 21.5, 1100, 1.2); di.catch(() => {}); await Promise.all([di, m.say(O.duoi)]); kemQ.remove(); free();

    // ===== đuổi theo vệt kem hồng ra Bến Cảng
    const vet = Array.from({ length: 7 }, (_, i) => m.prop(vung, px + 12 + i * 18, 0, sz + 19.4 + (i % 2) * 1.6, { shadow: false, s: 1.15 }));
    const xe = m.ride('buggy', { at: canh2(sx, sz) }); qk.kieu = 'truoc'; await xe; await m.go({ x: px, z: pz + 20.5 }, { icon: '🍦', r: 5.5 }); qk.kieu = ''; qk.remove(); m.unride();
    const cua = m.prop(oCua, px, 0, pz + 1.2, { shadow: false }); await m.go({ x: px, z: pz + 11 }, { icon: '🖼️' }); vet.forEach(v => v.remove());

    // ===== 3. ĐẤT HAY NƯỚC: xem ảnh trong ô cửa tròn, gọi thuyền hay đi bộ
    {
      const nuoc = G.shuffle(['sea', 'lake', 'river']), dat = G.shuffle(['mountain', 'desert', 'forest']), ks = lv === 1 ? [nuoc[0], dat[0], pick([nuoc[1], dat[1]])] : [...nuoc.slice(0, 2), ...dat.slice(0, 2)], cz0 = pz + 1.2;
      let anh = null, che = null, ten = null, truoc = null, lan = 0; const ve = k => { if (anh) anh.remove(); anh = m.prop(CANH[k], px, OY - .14, cz0, { shadow: false }); };
      const day = () => { che = m.prop(nap, px, OY - .14, cz0 + .3, { shadow: false }); anh.g.visible = false; };   // đóng nắp: chỉ nghe tên, không thấy ảnh
      const chay = async k => { if (che) { const c = che; che = null; anh.g.visible = true; await c.move(px, OY + 3.6, cz0 + .3, 500); c.remove(); } const y = { sea: -.55, lake: -1, river: -1.05, mountain: -1.25, desert: -1.05, forest: -1.3 }[k], v = m.prop(PLACES[k].water ? thuyen : nguoi, px - 1.05, OY + y, cz0 + .55, { shadow: false, s: PLACES[k].water ? .95 : .9 }); G.sfx('pop'); await v.move(px + 1.05, OY + y, cz0 + .55, 1500); v.remove(); };
      await m.sort({ key: 'dat-nuoc-' + ks.slice().sort().join('-') + (lv === 3 ? '-nghe' : ''), label: (lv === 3 ? 'Nghe rồi chọn đất, nước: ' : 'Đất hay nước: ') + ks.map(k => chu(PLACES[k].en)).join(', '), at: 'port', gap: 10.4, shot: { y: 2.5, dist: 19, pitch: .42 },
        bins: [{ id: 'land', html: svg(LAND, 96) + 'land', color: '#b7ec9c', build: p => p.at(-1, .24, .5, .4, nguoi, 1.7) }, { id: 'water', html: svg(WATER, 96) + 'water', color: '#8fd3ff', build: p => p.at(-.5, .3, .9, .3, thuyen, 1.7) }],
        items: ks.map(k => ({ bin: PLACES[k].water ? 'water' : 'land', k, build: p => { p.box(0, 0, 0, 1.1, .85, .08, '#fffaf0'); p.box(0, .12, .05, .9, .6, .03, '#7a6fa8', { flat: 1 }); } })),
        ask: null, show: async it => {
          const lai = truoc === it, dau = !lan; if (!lai) { truoc = it; lan++; ve(it.k); if (lv === 3) day(); if (ten) ten.remove(); ten = m.label(`<div class="CT-c item" style="font-size:42px">${lv === 3 ? '🔊 ' : ''}${chu(PLACES[it.k].en)}</div>`, { x: px, y: -.3, z: cz0 + 1.6 }, { far: 300, ref: 20, max: 1 }); }
          if (dau && !lai) await m.say(T.anh, 'nport'); await m.say([...(dau || lai || lv === 1 ? [P.window] : []), PLACES[it.k].en, ...(dau || lai || lv === 1 ? [P.lw] : [])]);
        },
        explain: async (it, b) => { await m.say([P.youSky, LW[b.id]]); await Promise.all([chay(it.k), m.say(PLACES[it.k].why)]); if (lv === 3) day(); }, brief: async it => { await Promise.all([chay(it.k), m.say(PLACES[it.k].why)]); },
        placed: async it => { await Promise.all([chay(it.k), m.say(lv === 1 ? [PLACES[it.k].en, LW[it.bin]] : lv === 2 ? LW[it.bin] : PLACES[it.k].why)]); } });
      if (ten) ten.remove(); if (anh) anh.remove(); if (che) che.remove();
    }
    hold(); await m.say(T.rung, 'nport'); free(); const q2 = quai(cx, cz + 2.2); q2.run = 1; let kem = m.prop(kemTan, cx + 2.2, 0, cz + 2.6);
    await m.ride('buggy', { at: canh2(px, pz) }); await m.go({ x: cx - 1, z: cz + 20.5 }, { icon: '🌲', r: 5.5 }); m.unride(); cua.remove(); await m.go({ x: cx, z: cz + 9 }, { icon: '🍦' });
    hold(); cam(cx + 1, cz + 3, 1.4, 12, .32); await m.say(T.hu, 'quai');

    // ===== 4. mức 2: kem tan theo thứ tự nào
    if (lv === 2) await m.order({ key: 'kem-tan', label: 'Kem ngoài nắng tan theo thứ tự', at: 'camp', shot: { y: 3.5 }, items: [0, 1, 2].map(i => ({ pos: i, i, html: svg(KEM[i], 138) })), ask: [T.tan, O.thuTu], explain: o => m.say([T['k' + o.i], O.som]), brief: o => m.say(T['k' + o.i]), after: P.iceSun });

    // ===== 5. CẮM DÙ: bóng râm phải trùm đúng cây kem. Mức 1 nắng trên đầu; mức 2 nắng xiên, thấy bóng; mức 3 phải đoán bóng
    {
      const huong = lv === 1 ? 0 : pick([-1, 1]), CX = [-6.3, -2.1, 2.1, 6.3], dung = lv === 1 ? pick([0, 1, 2, 3]) : pick(huong > 0 ? [0, 1, 2] : [1, 2, 3]), ax = cx, az = cz + 8, kx = CX[dung] + huong * 4.2, dau = pick([0, 1, 2, 3].filter(i => i !== dung)), Zd = -3.4;
      let o = dau, du = null, bong = null; kem.remove(); kem = m.prop(kemCay, ax + kx, 0, az + Zd); q2.run = 0; const chuyen = q2.move(ax + kx + (kx > 0 ? -2.3 : 2.3), 0, az + Zd - 1.7, 600, 1); chuyen.catch(() => {});
      const mt = m.prop(p => { treo('sun', 1.25, 0)(p); }, ax - huong * 9.4, 6.1 - (huong ? .4 : 0), az - 6.6, { shadow: false }), hien = v => { bong.g.visible = v; };
      const tia = huong ? m.prop(p => { for (let i = 0; i < 4; i++) p.box(huong * (1.9 + i * 1.15), -.75 - i * .62, .9 + i * .3, .7, .16, .16, '#ffe27a', { rz: -huong * .49, flat: 1 }); }, ax - huong * 9.4, 5.7, az - 6.6, { shadow: false }) : null;
      const dat = async (i, ms) => { o = i; if (lv === 3) hien(false); await m.nap(ms); };
      // dù tự trượt tới chỗ mới, không bắt bé đợi: bé bấm ô khác ngay lúc dù còn đang bay vẫn ăn
      let truoc = C.now; const truot = t => { const k = 1 - Math.exp(-Math.min(.1, Math.max(0, t - truoc)) * 9); truoc = t; if (!du || !bong) return; const d = ax + CX[o] - du.g.position.x; du.g.position.x += d * k; du.g.position.y = .14 + Math.min(1, Math.abs(d) * .5); bong.g.position.x = du.g.position.x + huong * 4.2; }; W.ticks.add(truot); m.clean(() => W.ticks.delete(truot));
      await m.make({ key: `du-${lv}-${huong}-${dung}`, label: 'Cắm dù cho bóng râm che cây kem' + (lv === 3 ? ' (đoán bóng)' : ''), at: 'camp', okAt: [9.9, .3], shot: { x: 0, z: -1, y: 2.2, dist: 22, pitch: .46 },
        build: api => { bong = m.prop(p => p.disc(0, 0, 2, '#4f8a4c', .1, { seg: 22 }), ax + CX[o] + huong * 4.2, 0, az + Zd, { shadow: false }); du = m.prop(duCam, ax + CX[o], 0, az + Zd - 1.2, { sr: .5 }); if (lv === 3) hien(false); CX.forEach((x, i) => api.pad(x, 1.8, svg(DU, 62), () => { if (i !== o) dat(i, 0).catch(() => {}); }, { y: -1.1, color: '#ffd97a' })); },
        check: () => o === dung || { o }, reset: () => { kem.remove(); kem = m.prop(kemCay, ax + kx, 0, az + Zd); if (lv === 3) hien(false); }, wrong: () => { dat(pick([0, 1, 2, 3].filter(i => i !== dung)), 60).catch(() => {}); }, solve: async nhanh => { await dat(dung, nhanh ? 60 : 900); if (!nhanh) hien(true); },
        ask: lv === 3 ? [T.du, T.doan] : T.du,
        explain: async () => { hien(true); await m.nap(500); kem.remove(); kem = m.prop(kemTan, ax + kx, 0, az + Zd); G.sfx('pop'); await m.say([T.chua, huong > 0 ? T.trai : huong < 0 ? T.phai : T.tren, ...(lv === 1 ? [P.iceSun] : [])]); },
        after: async () => { hien(true); q2.nhun = 1; await m.say(P.iceShade); } });
      hold(); cam(ax + kx * .8, az - 2, 1.8, 13, .34); await m.say(T.vui, 'quai'); q2.nhun = 0; W.ticks.delete(truot); mt.remove(); if (tia) tia.remove(); du.remove(); bong.remove(); kem.remove();
    }

    // ===== 6. mức 3: thứ nào cần nắng, thứ nào cần bóng râm
    if (lv === 3) {
      hold(); await q2.move(cx, 0, cz + 2.2, 600, 1); q2.g.rotation.y = 0;
      const ks = [...some(['hoa', 'cachua', 'ao'], 2), ...some(['kem', 'soco', 'tuyet'], 2)];
      const da = [], theo = () => { for (const a of da) { const s = C.W.pads.find(p => p.o.id === a.bin); if (s) { a.v.g.position.x += (s.x + a.dx - a.v.g.position.x) * .2; a.v.g.position.z = s.z - 2.6; } } }; W.ticks.add(theo); m.clean(() => W.ticks.delete(theo));
      await m.sort({ key: 'nang-ram-' + ks.slice().sort().join('-'), label: 'Cần nắng hay cần bóng râm', at: 'camp', gap: 9, bins: [{ id: 'nang', html: svg(sunArt, 118), color: '#ffe27a' }, { id: 'ram', html: svg(DU, 118), color: '#8fc48a' }], items: ks.map(k => ({ bin: VAT[k].bin, k, build: VAT[k].build })), ask: null,
        show: () => m.say(T.can), explain: it => m.say(VAT[it.k].loi), brief: it => m.say(VAT[it.k].loi), placed: async it => { const s = m._last, dx = ks.indexOf(it.k) % 2 ? 1.15 : -1.15, v = m.prop(VAT[it.k].build, s.x + dx, 0, s.z - 2.6); da.push({ v, dx, bin: VAT[it.k].bin }); G.sfx('pop'); await m.tween(500, u => v.g.scale.setScalar(.3 + .7 * u)); } });
    }
    hold(); await m.say(T.hop, 'quai'); free();
    const l2 = m.ride('buggy', { say: O.ve, at: canh2(cx, cz) }); q2.kieu = 'theo'; await l2; q2.kieu = 'xe'; await m.go({ x: sx - 1, z: sz + 20.5 }, { icon: '🌱', r: 5.5 }); m.unride(); q2.kieu = 'theo'; await m.go({ x: sx, z: sz + 11 }, { icon: '🌱' });

    // ===== 7. CỨU CÂY: tìm cây không có nắng, mở hộp ra
    hold(); q2.kieu = ''; await q2.move(sx - 9.8, 0, sz + 12.6, 700, 1); q2.g.rotation.y = .8; q2.g.position.y = .14;
    {
      const ds = lv === 1 ? ['toi', 'toi', 'toi', 'ngoai', 'ngoai'] : lv === 2 ? ['toi', 'toi', 'toi', 'toi', 'ngoai', 'mo', 'mo'] : ['kin', 'kin', 'kin', 'ngoai', 'mo', 'kinh', 'kinh'], cho = G.shuffle([[-9, 4.4], [-4.5, 5], [0, 4.2], [4.5, 5], [9, 4.4], [-7.4, 9], [7.4, 9]]).map(([x, z]) => ({ x: sx + x, z: sz + z }));
      await m.collect({ key: 'cay-nang-' + lv, label: 'Tìm cây thiếu nắng', at: 'space', spots: cho, items: ds.map(k => ({ ok: k === 'toi' || k === 'kin', k, y: .7, build: HOP[k] })), ask: lv === 3 ? T.kin : T.vang,
        explain: o => m.say(o.k === 'mo' ? [T.ho, O.coNang] : o.k === 'kinh' ? T.kinh : O.coNang), brief: o => m.say([O.coNang, P.plantSun]),
        found: async () => { const s = m._last, z = s.z - 1.1, vo = m.prop(p => { p.box(0, 0, 0, 2, .2, 1.7, '#dba96e'); }, s.x, 1.8, z, { shadow: false }), v = m.prop(cay(false), s.x, 0, z), a = vo.move(s.x + 1.4, 4.6, z - .6, 520); await m.tween(520, u => { vo.g.rotation.z = -u * 2.4; }); await a; vo.remove(); await m.tween(200, () => {}); v.remove(); G.sfx('star'); await lon(cay(true), s.x, 0, z, 420, { s: 1 }); },
        after: [P.boxWhy, P.plantSun] });
    }

    // ===== bất ngờ: cây kem khổng lồ ba viên
    hold(); await m.walk(sx - 4.4, sz + 9); H.yaw = 2.5; const kx = sx + .6, kz = sz + 4.4; cam(kx, kz, 4.9, 20, .16); q2.kieu = ''; await q2.move(sx + 5, 0, sz + 7.4, 700, 1.2); q2.g.rotation.y = -.35; q2.g.position.y = .14; await m.say(O.loi, 'quai'); q2.nhun = 1;
    const [oct] = await Promise.all([lon(ocTo, kx, 0, kz, 1000, { sr: 1.6 }), m.say(O.to, 'quai')]); void oct; for (const k of ['sun', 'earth', 'moon']) cau[k].remove();
    const doc = m.say(T.bavien, 'quai'); doc.catch(() => {}); for (const [k, R, y] of [['sun', 1.55, 4.15], ['earth', 1.3, 6.1], ['moon', 1.05, 7.8]]) { const v = m.prop(treo(k, R, 0), kx, 11, kz, { shadow: false }); await v.move(kx, y, kz, 480); G.sfx('pop'); } await doc; G.sfx('win');
    m.carry({ build: p => oc(p, 0, 0, 0, 1.1) }); await m.say(O.cuaCon, 'quai'); m.play('cheer', 900).catch(() => {}); await m.nap(700);
  }

  const lines = () => [...new Set([...Object.values(P), ...Object.values(O), ...Object.values(T), ...Object.values(SKY).flatMap(k => [k.en, k.why, k.do]), ...Object.values(PLACES).flatMap(k => [k.en, k.why]), LW.land, LW.water])];
  C.mission({ id: 'c_earth', kid: 'bum', thay: 'ch_earth', area: 'kh', skill: 'kh.traidat', title: 'Quái Kem trùm chăn Mặt Trời', icon: '🌍', giver: 'nspace', levels: 3, total: [5, 6, 6], end: P.end, steps, lines, quai: queKem,
    story: (h, s) => [`Chào ${h}! Đây là Trạm Trái Đất.`, `${h} và ${s} cùng quan sát Trái Đất, Mặt Trăng và Mặt Trời nhé.`] });
})();

