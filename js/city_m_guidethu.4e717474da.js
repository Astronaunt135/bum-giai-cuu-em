// Nhiệm vụ của Bum: Người giữ thú tí hon. Vẹt Kiki giữ lịch cho ăn và chỉ nói tiếng Anh: first, next, then, last, morning, evening.
// Bí mật: đêm nào chuối cũng biến mất. Vỏ chuối rơi dần về phía… chính anh Sư Tử vừa ngủ vừa đi ăn vụng!
(function () {
  const C = G.CITY, PI = Math.PI, EN = C.EN;
  const pick = (a, n) => G.shuffle(a).slice(0, n), one = a => pick(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);

  // ---------- kho câu (steps và lines dùng chung nên không lệch nhau)
  const PETS = [['🐘', 'elephant', 'voi'], ['🐵', 'monkey', 'khỉ'], ['🐼', 'panda', 'gấu trúc'], ['🦆', 'duck', 'vịt'], ['🐯', 'tiger', 'hổ'], ['🐰', 'rabbit', 'thỏ'], ['🐸', 'frog', 'ếch'], ['🐧', 'penguin', 'cánh cụt'], ['🦒', 'giraffe', 'hươu cao cổ']].map(([e, en, n]) => ({ e, en, n }));
  const W3 = ['First', 'Next', 'Then'], W4 = ['First', 'Next', 'Then', 'Last'], WL = ['First', 'Next', 'Last'];
  const MEAN = { First: 'Nghĩa là đầu tiên.', Next: 'Nghĩa là tiếp theo.', Then: 'Nghĩa là sau đó.', Last: 'Nghĩa là cuối cùng.' }, ORD = ['đầu tiên', 'thứ hai', 'thứ ba'];
  const feed = (w, a) => EN(`${w}, feed the ${a.en}.`), chose = a => `Con chọn bạn ${a.n}.`, find = a => `Con tìm bạn ${a.n} nhé.`, full = a => `Bạn ${a.n} ăn xong rồi.`;

  const HILL = '<path d="M0 84Q30 62 60 78T120 74V100H0Z" fill="#7ed36c"/>';
  const PIC = {
    morning: `<svg viewBox="0 0 120 100"><rect width="120" height="100" rx="14" fill="#ffe7a8"/><g stroke="#ff9f43" stroke-width="6" stroke-linecap="round"><path d="M60 12V24M24 26L33 35M96 26L87 35M10 60H22M98 60H110"/></g><circle cx="60" cy="62" r="27" fill="#ffc21f"/>${HILL}</svg>`,
    afternoon: '<svg viewBox="0 0 120 100"><rect width="120" height="100" rx="14" fill="#7fd0ff"/><g stroke="#ff9f43" stroke-width="5" stroke-linecap="round"><path d="M60 3V9M60 63V69M27 36H33M87 36H93M37 13L41 17M83 13L79 17M37 59L41 55M83 59L79 55"/></g><circle cx="60" cy="36" r="20" fill="#ffd23f"/>' + HILL + '</svg>',
    evening: '<svg viewBox="0 0 120 100"><rect width="120" height="100" rx="14" fill="#2f3b7a"/><path d="M70 14A28 28 0 1 0 88 60A24 24 0 0 1 70 14Z" fill="#ffe58a"/><g fill="#fff"><circle cx="24" cy="24" r="4"/><circle cx="98" cy="22" r="4"/><circle cx="104" cy="50" r="3"/><circle cx="18" cy="56" r="3"/></g><path d="M0 84Q30 66 60 80T120 78V100H0Z" fill="#3f7a5c"/></svg>' };
  const DAY = { morning: 'buổi sáng', afternoon: 'buổi chiều', evening: 'buổi tối' }, D2 = ['morning', 'evening'], D3 = ['morning', 'afternoon', 'evening'];
  const eats = (a, d) => EN(`The ${a.en} eats in the ${d}.`), notEat = (a, d) => EN(`The ${a.en} does not eat in the ${d}.`), inBin = d => `Con mang vào ô ${DAY[d]}.`, says = d => `Câu này nói ${DAY[d]}.`, who = d => EN(`Who eats in the ${d}?`), word = d => EN(cap(d) + '.');
  const NOT = { morning: 'Không ăn buổi sáng thì ăn buổi tối.', evening: 'Không ăn buổi tối thì ăn buổi sáng.' };
  const cardIs = d => `Thẻ này vẽ ${DAY[d]}.`, want = d => `Mình đang tìm bạn ăn ${DAY[d]}.`, noName = a => `Kiki không nhắc tới bạn ${a.n}.`;

  const FOOD = [['🧀', 'cheese', 'phô mai', '#ffd23f'], ['🍅', 'tomato', 'cà chua', '#ff5d4d'], ['🥚', 'egg', 'trứng', '#ffffff'], ['🍌', 'banana', 'chuối', '#ffe97a']].map(([e, en, n, c]) => ({ e, en, n, c }));
  const add = (w, f) => EN(`${w}, add the ${f.en}.`), layer = (i, f) => `Lớp ${ORD[i]} con đặt ${f.n}.`;

  const PLACE = [
    { id: 'market', npc: 'nmarket', en: 'market', n: 'Chợ Trái Cây', got: '🍌', gift: 'Chuối đây, con mang về cho khỉ nhé!' }, { id: 'icecream', npc: 'nicecream', en: 'ice cream shop', n: 'Tiệm Kem', got: '🧊', gift: 'Đá mát đây, con mang về cho cánh cụt nhé!' },
    { id: 'park', npc: 'npark', en: 'park', n: 'Công Viên', got: '🌿', gift: 'Lá non đây, con mang về cho hươu nhé!' }, { id: 'fire', npc: 'nfire', en: 'fire station', n: 'Trạm Cứu Hỏa', got: '💧', gift: 'Nước sạch đây, con mang về cho voi nhé!' }];
  const goTo = (w, p) => EN(`${w}, go to the ${p.en}.`), go0 = p => EN(`Go to the ${p.en}.`), but = p => EN(`But first, go to the ${p.en}.`), here = p => `Đây là ${p.n}.`;

  const ACT = [['🍌', 'ate a banana', 'ăn chuối'], ['🧢', 'put on a cap', 'đội mũ'], ['🧃', 'drank some juice', 'uống nước ép'], ['💃', 'danced', 'nhảy múa']].map(([e, en, n]) => ({ e, en, n }));
  const did = (w, a) => EN(`${w}, he ${a.en}.`), picAt = (i, a) => `Hình ${ORD[i]} con chọn là ${a.n}.`, picIs = (i, a) => `Hình ${ORD[i]} phải là ${a.n}.`;

  const P = {
    sun: 'Buổi sáng có mặt trời mọc.', moon: 'Buổi tối có mặt trăng.', sort: 'Kiki nói bạn nào ăn buổi nào, con mang tới đúng buổi nhé.', once: 'Mỗi bạn chỉ ăn một bữa, sáng hoặc tối.',
    order: 'Các bạn đang xếp hàng chờ ăn. Con cho ăn đúng thứ tự nhé.', mixed: 'Kiki nói lộn xộn. Con nghe kỹ bạn nào trước nhé.',
    col: 'Con nhặt thẻ của các bạn ăn đúng buổi nhé.',
    ride: 'Kho hết đồ ăn rồi! Con lên xe đi lấy nhé.', step1: 'Mình tìm nơi đầu tiên nhé.', step2: 'Giờ mình tới nơi tiếp theo nhé.', back: 'Lấy đủ rồi! Mình chở về sở thú nhé.',
    make: 'Bạn voi thích bánh kẹp khổng lồ. Con xếp từ dưới lên nhé.', less: 'Bánh cần đủ ba lớp nhân nhé con.', top: 'Đậy bánh lại nào! Bạn voi ăn đây!',
    next: 'Con nghe lịch, rồi tìm bạn sắp được ăn nhé.', lastOne: 'Vậy chỉ còn bạn cuối cùng thôi.', wait: 'Bạn này phải chờ thêm một lượt.', nextOk: 'Đúng rồi, tới lượt bạn ấy ăn!',
    thief: 'Đêm qua Kiki thấy bạn ăn vụng! Con nghe Kiki kể nhé.', strip: 'Hàng hình nào đúng như Kiki kể?',
    trail: 'Giờ con đi theo vỏ chuối tìm bạn ăn vụng nhé.', bag: 'Ơ kìa! Sao túi của mình đầy chuối thế này?', sleep: 'Thì ra đêm qua mình vừa ngủ vừa đi ăn vụng!', bell: 'Tối nay mình đeo chuông đi ngủ, kêu leng keng nhé!' };
  const LOOK = EN('Look! Bananas!'), YUM = EN('Yummy! Thank you!'), NEXT = EN('Who is next?');
  const CLUE = ['Ơ, sao có vỏ chuối ở đây nhỉ?', 'Lại một vỏ chuối nữa! Ai ăn vậy con?', 'Vỏ chuối này còn thơm lắm!', 'Con nhìn kìa, vỏ chuối rơi thành một hàng!', 'Hàng vỏ chuối đi về phía nào thế nhỉ?'];

  // ---------- hình vẽ
  const nana = (p, x, y, z, s = 1, c = '#ffd23f') => p.at(x, y, z, 0, q => { const a0 = -PI * .9, R = .8, r = .24, w = PI * .8; q.raw(new q.T.TorusGeometry(R, r, 7, 9, w).rotateZ(a0), 0, .98, 0, 1, 1, 1, c); for (const [a, k] of [[a0, -1], [a0 + w, 1]]) { const ux = -Math.sin(a) * k, uy = Math.cos(a) * k; q.cone(Math.cos(a) * R, .98 + Math.sin(a) * R, 0, r, .42, c, { seg: 7, r2: 0, rz: Math.atan2(-ux, uy) }); q.ball(Math.cos(a) * R + ux * .36, .98 + Math.sin(a) * R + uy * .36, 0, .09, '#7a5236', { seg: 5 }); } }, s);
  const peel = p => { for (let i = 0; i < 4; i++) p.ball(Math.cos(i * PI / 2 + .4) * .42, .12, Math.sin(i * PI / 2 + .4) * .42, .42, i % 2 ? '#ffd23f' : '#ffe06a', { seg: 7, sy: .22, sz: .45, ry: -(i * PI / 2 + .4) }); p.cyl(0, .1, 0, .13, .4, '#e8b92c', { r2: .07, seg: 6 }); };
  const stool = i => p => { p.cyl(0, 0, 0, .75, .42, ['#ff7a6b', '#5fc9f3', '#8fe07a', '#ffb347', '#b48cff'][i], { r2: .68, seg: 14 }); };
  const bowl = p => { p.cyl(0, 0, 0, .42, .4, '#ffffff', { r2: .68, seg: 14 }); p.cyl(0, .36, 0, .6, .06, '#c9bfae', { seg: 14 }); };
  const meal = p => { p.ball(-.22, .45, .05, .26, '#ff5d4d', { seg: 8 }); p.ball(.24, .44, .08, .25, '#8fe07a', { seg: 8 }); p.ball(0, .52, -.16, .27, '#ff9f43', { seg: 8 }); nana(p, 0, .5, .15, .42); };
  const wheel = p => { const T = p.T, half = (a, c) => p.raw(new T.CircleGeometry(1.75, 18, a, PI), 0, 0, .12, 1, 1, 1, c, { flat: 1 }); p.cyl(0, 0, -.1, 1.95, .2, '#2b2140', { seg: 26, rx: PI / 2 }); half(0, '#8fdcff'); half(PI, '#2f3b7a'); p.ball(0, .95, .15, .48, '#ffc21f', { seg: 12, sz: .4 }); for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .68, .95 + Math.sin(i * PI / 4) * .68, .14, .09, '#ff9f43', { seg: 5 }); p.ball(0, -.95, .15, .45, '#ffe58a', { seg: 12, sz: .35 }); p.ball(.2, -.85, .24, .38, '#2f3b7a', { seg: 12, sz: .35 }); for (const [x, y] of [[-1, -.5], [1, -.6], [-.8, -1.15], [.85, -1.2]]) p.ball(x, y, .15, .08, '#ffffff', { seg: 5 }); };
  const parrot = st => p => {
    p.cyl(0, 0, 0, .55, .2, '#7a5236', { seg: 12 }); p.cyl(0, .1, 0, .1, 2, '#b9774a', { seg: 7 }); p.box(0, 2.05, 0, 1.5, .14, .14, '#b9774a');
    p.part(0, 2.15, 0, q => {
      q.ball(0, .55, 0, .48, '#ff4d5e', { seg: 10, sy: 1.25 }); q.ball(0, .5, .22, .34, '#ffd23f', { seg: 9, sy: 1.2 }); q.ball(0, 1.32, .04, .44, '#ff4d5e', { seg: 11 });
      for (const s of [-1, 1]) { q.ball(s * .2, 1.38, .34, .15, '#ffffff', { seg: 8, sz: .6 }); q.ball(s * .2, 1.38, .43, .07, '#2b2140', { seg: 6 }); q.ball(s * .5, .6, -.05, .2, s > 0 ? '#3fa9f5' : '#2fa894', { seg: 8, sy: 2.3, rz: s * .25 }); q.ball(s * .16, .02, .1, .1, '#ff9f43', { seg: 6 }); }
      q.cone(0, 1.2, .4, .17, .42, '#ffb347', { seg: 7, rx: 2.1 }); for (let i = -1; i < 2; i++) { q.ball(i * .14, 1.82, 0, .1, ['#ffd23f', '#3fa9f5', '#8fe07a'][i + 1], { seg: 6, sy: 2.2, rz: -i * .35 }); q.ball(i * .12, -.25, -.35, .12, ['#3fa9f5', '#ffd23f', '#2fa894'][i + 1], { seg: 6, sy: 3.4, rx: .5 }); }
    }, (g, t) => { g.position.y = 2.15 + (st.talk ? Math.abs(Math.sin(t * 10)) * .22 : 0); g.rotation.y = -.35 + Math.sin(t * 1.4) * .25; g.rotation.z = st.talk ? Math.sin(t * 9) * .12 : 0; }); };
  const slice = f => p => { if (f.en === 'cheese') p.box(0, 0, 0, 2.7, .26, 2.3, f.c); else if (f.en === 'tomato') for (const x of [-.7, .7]) { p.cyl(x, 0, .25, .8, .26, f.c, { seg: 14 }); p.cyl(x, .04, .25, .6, .24, '#ff8a78', { seg: 14 }); } else if (f.en === 'egg') { p.cyl(0, 0, 0, 1.45, .2, f.c, { seg: 16 }); p.ball(0, .16, .75, .48, '#ffb81f', { seg: 10, sy: .5 }); } else for (const x of [-.95, 0, .95]) { p.cyl(x, 0, .5, .46, .26, '#fff3b0', { seg: 12 }); p.cyl(x, -.01, .5, .52, .2, '#ffd23f', { seg: 12 }); } };
  const bread = top => p => { if (top) { p.ball(0, .1, 0, 1.75, '#e0a050', { seg: 16, sy: .5 }); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * 2.4) * (.3 + i * .14), .86 - i * .06, Math.sin(i * 2.4) * (.3 + i * .14), .09, '#fff3d6', { seg: 5 }); } else p.cyl(0, 0, 0, 1.65, .45, '#e0a050', { r2: 1.75, seg: 18 }); };
  const table = p => { p.cyl(0, .95, 0, 2.7, .22, '#d9a866', { seg: 20 }); p.cyl(0, 0, 0, .4, 1, '#b8804a', { seg: 10 }); p.cyl(0, 1.15, 0, 2.15, .1, '#ffffff', { seg: 20 }); };
  const trophy = p => { p.box(0, 0, 0, 2.2, .7, 1.7, '#7a4a2b'); p.box(0, .7, 0, 1.6, .35, 1.2, '#a8643a'); p.cyl(0, 1.05, 0, .5, .5, '#ffb81f', { r2: .2, seg: 12 }); nana(p, 0, 1.55, 0, 2, '#ffc21f'); for (const s of [-1, 1]) { p.cyl(s * 3.7, 0, -.3, .13, 5.3, '#fffaf0', { seg: 7 }); p.ball(s * 3.7, 5.4, -.3, .28, '#ff7a6b', { seg: 8 }); } p.sign(0, 4.15, -.3, 'NGƯỜI GIỮ THÚ GIỎI', { w: 6.6, h: 1.05, bg: '#2fa894', fg: '#ffffff' }); };
  const bell = p => { p.cyl(0, .1, 0, .6, .75, '#ffd23f', { r2: .28, seg: 14 }); p.cyl(0, .05, 0, .68, .14, '#ffb81f', { seg: 14 }); p.ball(0, .05, 0, .17, '#7a4a2b', { seg: 7 }); p.ring(0, 1, 0, .2, .06, '#ffb81f', { seg: 10 }); };
  const GUEST = [{ kind: 'elephant' }, { kind: 'monkey', top: '#ff7a6b' }, { kind: 'panda', top: '#5fc9f3' }, { kind: 'duck', top: '#8fe07a' }, { kind: 'rabbit', top: '#b48cff' }];
  const css = 'background:#fffaf0;border:6px solid #2b2140;border-radius:20px;box-shadow:0 8px 0 rgba(43,33,64,.5);padding:5px 20px 3px;font-size:52px;font-weight:900;line-height:1.1;color:#2b2140;white-space:nowrap;position:absolute;left:0;top:0;transform:translateX(-50%);display:flex;gap:20px;align-items:center';
  const pet = a => `<span style="font-size:76px;line-height:1">${a.e}</span>`, dayCard = d => `<div class="gt-${d}" style="width:120px;height:100px">${PIC[d].replace('<svg', '<svg style="width:120px;height:100px"')}</div><small>${d}</small>`;

  C.mission({ id: 'guidethu', kid: 'bum', area: 'en', skill: 'en.ngay', title: 'Người giữ thú tí hon', icon: '🦜', giver: 'nzoo', total: [5, 6, 6],
    story: h => [`${h} ơi, hôm nay con làm người giữ thú nhé!`, 'Vẹt Kiki giữ lịch cho ăn, nhưng chỉ nói tiếng Anh thôi.', 'Lạ lắm, đêm nào chuối của sở thú cũng biến mất!'],
    end: 'Cúp chuối vàng này tặng con! Cám ơn người giữ thú giỏi nhé!',
    steps: async (m, lv) => {
      const B = C.blocks.zoo, X = B.x, Z = B.z, n = [4, 5, 5][lv - 1], gx = i => X - 7.4 + i * 3.7 + (n === 4 ? 1.8 : 0), gz = Z + .1, talk = {}, guests = [], known = {}; let done = 0;
      // vẹt đọc tiếng Anh, anh Sư Tử nói tiếng Việt
      const tell = async l => { for (const s of [].concat(l)) { const en = s.startsWith('[en]'); talk.talk = en; try { await m.say(s, en ? 'kiki' : undefined); } finally { talk.talk = false; } } };
      m.prop(parrot(talk), X + 10.6, 0, Z + .6, { s: 1.25 });
      for (let i = 0; i < n; i++) { m.prop(stool(i), gx(i), 0, gz); m.prop(bowl, gx(i), 0, gz + 1.45); }
      const post = m.prop(p => { p.cyl(0, 0, -.35, .16, 3, '#7a5236', { seg: 7 }); p.cyl(0, 0, -.35, .7, .2, '#7a5236', { seg: 12 }); }, X - 11.6, 0, Z + .4), disc = m.prop(wheel, X - 11.6, 3, Z + .4, { shadow: false }); void post;
      let turn = 0; const sky = async d => { const a = turn, b = d === 'morning' ? 0 : d === 'afternoon' ? .6 : PI; turn = b; if (a !== b) await m.tween(600, u => { disc.g.rotation.z = a + (b - a) * u; }); };
      let slip = null; const note = (html, y = 8) => { if (slip) slip.remove(); slip = html ? m.label(`<div style="width:0;height:0;position:relative"><div style="${css}">${html}</div></div>`, { x: X, y, z: Z + 1 }, { far: 300, min: .85, max: .85 }) : null; };
      const slots = (ws, got) => ws.map((w, i) => `<span style="text-align:center"><span style="display:block;width:92px;height:46px;line-height:46px;font-size:36px;border-radius:14px;background:${got[i] ? '#d9ffc9' : '#eee3cd'}">${got[i] || i + 1}</span><span style="font-size:27px;display:block;line-height:1">${w.toLowerCase()}</span></span>`).join('');
      // xong một việc: một bạn thú nhảy ra ngồi vào bàn, bát đầy, và lộ ra một vỏ chuối
      const serve = async () => {
        note(null); const i = done++, r = m.prop(() => {}, X, 0, Z - 5.4), v = C.villager({ s: 1, ...GUEST[i] }), a = { anim: 'walk' }, k = t => v.pose(a.anim, t); r.g.add(v.g); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); guests.push(a);
        await r.move(X, 0, Z - 2, 500); a.anim = 'idle'; await r.move(gx(i), .42, gz, 700, 1.8); m.prop(meal, gx(i), 0, gz + 1.45, { shadow: false }); a.anim = 'cheer'; G.sfx('star'); m.prop(peel, X - 5 + i * 3.7, 0, Z + 3, { s: 1.25 }); await tell(CLUE[i]); a.anim = 'idle';
      };
      const UP = { y: 3.6, dist: 20 };

      const doSort = async () => {
        const ds = lv === 2 ? D3 : D2, as = pick(PETS, lv === 1 ? 3 : 4), days = lv === 1 ? G.shuffle(['morning', 'evening', one(D2)]) : lv === 2 ? G.shuffle([...D3, one(D3)]) : G.shuffle([...D2, ...D2]); let seen = false;
        const items = as.map((a, i) => { const d = known[a.en] = days[i], other = d === 'morning' ? 'evening' : 'morning', no = lv === 3 && i !== 0; return { html: pet(a), bin: d, a, s: no ? notEat(a, other) : eats(a, d), why: no ? NOT[other] : says(d) }; });
        await m.sort({ key: `bua-${lv}`, label: ['Nghe morning, evening', 'Nghe morning, afternoon, evening', 'Nghe câu có does not eat'][lv - 1], bins: ds.map(d => ({ id: d, html: dayCard(d) })), items, gap: lv === 2 ? 6.8 : 7.6, shot: UP,
          ask: async () => { if (seen) return; seen = true; await tell(P.sort); for (const d of ds) { document.querySelectorAll('.gt-' + d).forEach(e => e.animate([{ transform: 'none' }, { transform: 'scale(1.3)' }, { transform: 'none' }], 1100)); await tell(lv === 1 ? [word(d), d === 'morning' ? P.sun : P.moon] : word(d)); } if (lv === 3) await tell(P.once); },
          show: it => tell(it.s), explain: (it, b) => tell([inBin(b.id), it.s, it.why]), placed: async it => { await sky(it.bin); await m.nap(300); } });
      };
      const doOrder = async () => {
        const ws = lv === 2 ? W4 : lv === 1 ? W3 : WL, as = pick(PETS, ws.length), t = as.map((a, i) => feed(ws[i], a)), got = []; let hear = t; if (lv === 3) do hear = G.shuffle(t); while (hear[0] === t[0]); note(slots(ws, got));
        await m.order({ key: `thutu-${lv}`, label: ['Nghe first, next, then', 'Nghe first, next, then, last', 'Nghe first, next, last nói lộn xộn'][lv - 1], items: as.map((a, i) => ({ html: pet(a), pos: i, a })), shot: UP,
          ask: () => tell([lv === 3 ? P.mixed : P.order, ...hear]), explain: (it, i) => tell([chose(it.a), t[i], MEAN[ws[i]], find(as[i])]), brief: (it, i) => tell([t[i], find(as[i])]), placed: async (it, i) => { got[i] = it.a.e; note(slots(ws, got)); await m.nap(250); } });
      };
      const doCollect = async () => {
        const d = one(D2), o = D2.find(x => x !== d), as = [...G.shuffle(PETS.filter(a => !known[a.en])), ...G.shuffle(PETS.filter(a => known[a.en] && known[a.en] !== d))].slice(0, 6),   // bạn đã nghe ở câu trước thì không nói ngược lại
          say = lv === 1 ? [] : lv === 2 ? as.slice(0, 3).map(a => eats(a, d)) : G.shuffle([...as.slice(0, 2).map(a => eats(a, d)), ...as.slice(2, 4).map(a => eats(a, o))]), good = lv === 3 ? 2 : 3;
        const items = as.map((a, i) => { const day = i < good ? d : o, p = PIC[day].replace('<svg', '<svg style="width:84px;height:66px"'); return { a, i, ok: i < good, html: lv === 1 ? `<span style="font-size:58px">${a.e}</span>${p}` : pet(a) }; }); await sky(d); note(`<span style="font-size:46px">${d}</span>${PIC[d].replace('<svg', '<svg style="width:96px;height:78px"')}`, 6.5);
        await m.collect({ key: `nhat-${lv}-${d}`, label: `Tìm bạn ăn buổi ${d}`, items, ask: () => tell([P.col, ...say, who(d)]), explain: it => tell(lv === 1 ? [cardIs(o), want(d), who(d)] : lv === 3 && it.i < 4 ? [eats(it.a, o), want(d)] : [noName(it.a), want(d)]) });
      };
      const doTrip = async () => {
        const all = pick(PLACE, lv === 1 ? 2 : 3), [a, b] = all, t = lv === 3 ? [go0(b), but(a)] : [goTo('First', a), goTo('Next', b)];
        await m.ride('buggy', { say: P.ride });
        await m.sort({ key: `duong-${lv}`, label: lv === 3 ? 'Nghe but first để biết đi đâu trước' : 'Đi lấy đồ ăn: first, next', keep: true, bins: G.shuffle(all).map(p => ({ id: p.id, at: p.id, y: 6.6, html: `${C.blocks[p.id].icon}<small>${p.n}</small>`, p })), items: [a, b].map((p, i) => ({ bin: p.id, p, i, html: i ? `${a.got}🧺` : '🧺' })),
          show: it => tell(it.i ? [lv === 3 ? go0(b) : t[1], P.step2] : [...t, P.step1]), explain: (it, bin) => tell([here(bin.p), ...(lv === 3 ? [it.i ? go0(b) : but(a)] : [t[it.i]]), it.i ? P.step2 : P.step1]),
          placed: async it => { const w = C.who(it.p.npc); if (w) w.anim = 'cheer'; await m.say(it.p.gift, it.p.npc); if (w) w.anim = 'idle'; } });
        await m.go({ x: X - 9.5, z: Z + 16.5 }, { say: P.back, icon: '🦒', r: 3.5 }); m.unride(); await m.walk(X - 2, Z + 12);
      };
      const doMake = async () => {
        const fs = pick(FOOD, 3), ws = lv === 3 ? WL : W3, t = fs.map((f, i) => add(ws[i], f)); let hear = t, st = [], g = [], api = null, desk = []; if (lv === 3) do hear = G.shuffle(t); while (hear[0] === t[0]); note(slots(ws, []), 8);
        const h = i => 1.7 + i * .3, draw = () => { while (g.length) g.pop().remove(); g = st.map((f, i) => api.prop(slice(f), 0, h(i), -3, { shadow: false })); };
        const shown = G.shuffle(FOOD);
        await m.make({ key: `banh-${lv}`, label: lv === 3 ? 'Xếp bánh theo lời nói lộn xộn' : 'Xếp bánh: first, next, then', build: k => { api = k; desk = [api.prop(table, 0, 0, -3), api.prop(bread(), 0, 1.2, -3, { shadow: false })];
          shown.forEach((f, i) => api.pad([-7.9, -3.9, 3.9, 7.9][i], .4, pet(f), () => { if (st.length < 3) { st.push(f); draw(); } }, { y: 2.2 })); api.pad(-9.6, 4, '↩️', () => { st.pop(); draw(); }, { y: 2.2, color: '#ffb98a' }); },
          check: () => { for (let i = 0; i < 3; i++) if (st[i] !== fs[i]) return st[i] ? { i } : { few: 1, i }; return true; }, reset: () => { st = []; draw(); }, wrong: () => { st = [fs[1], fs[0], fs[2]]; draw(); }, solve: async fast => { st = []; for (const f of fs) { st.push(f); draw(); if (!fast) await tell(t[st.length - 1]); } },
          ask: () => tell([P.make, ...hear]), explain: r => tell([r.few ? P.less : layer(r.i, st[r.i]), t[r.i], MEAN[ws[r.i]]]), shot: { y: 2.4, dist: 21, pitch: .5 }, okAt: [9.6, 4],
          after: async () => { const lid = api.prop(bread(true), 0, 5.5, -3, { shadow: false }); await lid.move(X, h(3), Z + 5, 500); G.sfx('star'); desk.push(lid); await tell([P.top, YUM]); } });
        [...g, ...desk].forEach(x => x.remove());
      };
      const doNext = async () => {
        const as = pick(PETS, 3), t = as.map((a, i) => feed(WL[i], a)), hear = G.shuffle(t), k = one([1, 2]), ate = as.slice(0, k); note(ate.map(a => `${a.e}<span style="color:#3aa84a">✔</span>`).join('&nbsp;'));
        await m.choose({ key: `ketiep-${k}`, label: 'Who is next?', shot: UP, options: as.map((a, i) => ({ ok: i === k, a, i, html: pet(a) })), ask: () => tell([P.next, ...hear, ...ate.map(full), NEXT]),
          explain: o => tell(o.i < k ? [full(o.a), ...(k === 2 ? [P.lastOne] : [t[1]])] : [t[o.i], P.wait, t[k]]), after: P.nextOk });
      };
      const doStrip = async () => {
        const N0 = lv === 1 ? 2 : 3, ws = lv === 1 ? ['First', 'Then'] : lv === 2 ? W3 : WL, ev = pick(ACT, N0), t = ev.map((e, i) => did(ws[i], e)); let hear = t; if (lv === 3) do hear = G.shuffle(t); while (hear[0] === t[0]);
        const perm = N0 === 2 ? [[1, 0]] : pick([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], 2), opts = [ev, ...perm.map(p => p.map(i => ev[i]))]; await sky('evening');
        await m.choose({ key: `chuyen-${lv}`, label: 'Tranh nào đúng thứ tự lời kể', gap: N0 === 2 ? 8 : 8.6, shot: { y: 3, dist: 21 }, options: opts.map((l, i) => ({ ok: i === 0, l, html: `<span style="font-size:${N0 === 2 ? 62 : 58}px">${l.map(e => e.e).join('<span style="font-size:24px;vertical-align:middle;color:#ff7a3d">▸</span>')}</span>` })),
          ask: a => tell([...(a ? [] : [P.thief]), ...hear, P.strip]), explain: o => { const i = o.l.findIndex((e, k) => e !== ev[k]); return tell([picAt(i, o.l[i]), t[i], picIs(i, ev[i])]); } });
      };

      for (const f of [[doSort, doOrder, doTrip, doCollect], [doSort, doOrder, doTrip, doCollect, doMake], [Math.random() < .5 ? doSort : doCollect, doOrder, doTrip, doMake, doNext]][lv - 1]) { await f(); await serve(); }
      await doStrip();

      // ---- đi theo vỏ chuối: tới đúng chân anh Sư Tử
      const L = C.who('nzoo'); await m.go({ x: L.x - 3, z: L.z + 1.6 }, { say: P.trail, icon: '🍌', r: 2.4 });
      m.freeze(true); m.shot({ x: L.x - 1.4, z: L.z + .4, y: 2, yaw: -.5, dist: 11, pitch: .28 }); await tell([LOOK, P.bag]);
      await Promise.all([0, 1, 2, 3, 4].map(i => m.prop(p => nana(p, 0, 0, 0, .75), L.x - .5, 1.2, L.z + .4, { shadow: false }).move(L.x - 2.5 + i * .95, 0, L.z + 1.5 + (i % 2) * .7, 700 + i * 90, 1.6))); G.sfx('pop');
      await tell(P.sleep); m.prop(bell, L.x - 1.7, 0, L.z - .4, { s: 1.1 }); G.sfx('star'); await tell(P.bell);

      // ---- phần thưởng: cúp chuối vàng giữa sân, cả bàn tiệc reo mừng
      const cup = m.prop(trophy, X, 9, Z + 4.6); if (!C.auto || C.auto === 'walk') await m.walk(X - 2.6, Z + 7.4); else C.tp(X - 2.6, Z + 7.4);
      m.shot({ x: X, z: Z + 3.5, y: 2.6, yaw: 0, dist: 16, pitch: .32 }); await cup.move(X, 0, Z + 4.6, 900); G.sfx('win'); guests.forEach(a => { a.anim = 'cheer'; }); await m.nap(900);
    },
    lines: () => {
      const L = [...Object.values(P), ...CLUE, ...Object.values(MEAN), ...Object.values(NOT), LOOK, YUM, NEXT];
      PETS.forEach(a => { W4.forEach(w => L.push(feed(w, a))); D3.forEach(d => L.push(eats(a, d))); D2.forEach(d => L.push(notEat(a, d))); L.push(chose(a), find(a), full(a), noName(a)); });
      D3.forEach(d => L.push(word(d), inBin(d), says(d))); D2.forEach(d => L.push(who(d), cardIs(d), want(d)));
      FOOD.forEach(f => { W4.forEach(w => L.push(add(w, f))); ORD.forEach((_, i) => L.push(layer(i, f))); });
      PLACE.forEach(p => L.push(goTo('First', p), goTo('Next', p), go0(p), but(p), here(p), p.gift));
      ACT.forEach(a => { W4.forEach(w => L.push(did(w, a))); ORD.forEach((_, i) => L.push(picAt(i, a), picIs(i, a))); });
      return [...new Set(L)];
    } });
})();


// Rạp Chuyện Sân Nhà: Bà kể chuyện trên sân khấu 3D, bé làm đạo diễn (dựng lại cảnh, tìm vì sao), rồi đi rước diễn viên THẬT về diễn
(function () {
  const C = G.CITY, PI = Math.PI;
  const up = s => s[0].toUpperCase() + s.slice(1);

  // ---------- tranh nhỏ: nền màu và vài hình [emoji, x, y, cỡ] hoặc chuỗi svg
  const pic = (bg, ...a) => `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="${bg}"/>${a.map(e => typeof e === 'string' ? e : `<text x="${e[1]}" y="${e[2]}" font-size="${e[3]}" text-anchor="middle" dominant-baseline="central">${e[0]}</text>`).join('')}</svg>`;
  const MU = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#2b2140" stroke-width="3" stroke-linejoin="round"><path d="M-20 0L-16-30Q0-38 16-30L20 0Z" fill="#ff4d4d"/><path d="M-19-9L-20 0H20L19-9Z" fill="#ffd23f"/><ellipse cy="2" rx="34" ry="7" fill="#ff4d4d"/></g>`;
  const KHAN = (d, w = 9) => `<path d="${d}" fill="none" stroke="#2b2140" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ff7aa2" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="${w}" stroke-dasharray="7 9"/>`;
  const NHA = '<g stroke="#2b2140" stroke-width="3"><rect x="44" y="52" width="48" height="40" fill="#8fc7ff"/><rect x="38" y="44" width="60" height="10" fill="#4f7fd0"/><rect x="60" y="68" width="16" height="24" fill="#fffaf0"/></g>';
  const HOI = '<path d="M56 50q14-16 30-8M58 60q14-10 32-4" stroke="#7fb2d9" stroke-width="5" fill="none" stroke-linecap="round"/>';
  const one = e => `<svg viewBox="0 0 100 100">${typeof e === 'string' && e[0] === '<' ? e : `<text x="50" y="54" font-size="76" text-anchor="middle" dominant-baseline="central">${e}</text>`}</svg>`;
  const mu1 = MU(50, 66, 1.35), khan1 = KHAN('M16 34Q36 12 52 38T86 40M52 38L46 84', 13);

  // ---------- diễn viên và đồ diễn. v: dáng thú có sẵn; b: tự vẽ
  const STRIPE = ['#ff7aa2', '#ffd23f'], RED = '#ff4d4d';
  const hat = (p, y, k) => { p.cyl(0, y, 0, 1.0 * k, .1 * k, RED, { seg: 16 }); p.cyl(0, y + .08 * k, 0, .62 * k, .22 * k, '#ffd23f', { seg: 14 }); p.cyl(0, y + .3 * k, 0, .62 * k, .7 * k, RED, { seg: 14, r2: .52 * k }); };
  const shell = p => { p.ball(0, 1, -.26, .86, '#8a6a3a', { seg: 12, sz: .62 }); p.ring(0, 1, -.02, .74, .1, '#c9a35a', { seg: 16 }); for (const [x, y] of [[0, 1.05], [-.36, .85], [.36, .85], [0, .62], [-.25, 1.3], [.25, 1.3]]) p.ball(x * 1.3, y, -.74, .19, '#c9a35a', { seg: 6, sz: .5 }); p.ball(0, .95, .3, .4, '#fff0b8', { seg: 10, sz: .5 }); };
  const beak = p => { p.ball(0, .44, .6, .27, '#a5de80', { seg: 10, sy: .8, sz: .95 }); p.box(0, .33, .84, .26, .045, .05, '#4d7a3a'); for (const s of [-1, 1]) p.ball(s * .08, .52, .84, .025, '#4d7a3a', { seg: 5 }); };
  const cake = (p, y = 0) => { p.cyl(0, y, 0, .72, .1, '#ffffff', { seg: 16 }); p.cyl(0, y + .1, 0, .6, .42, '#ff9fc4', { seg: 16 }); p.cyl(0, y + .46, 0, .62, .14, '#fffaf0', { seg: 16 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .46, y + .66, Math.sin(i * 1.047) * .46, .1, RED, { seg: 6 }); };
  const dino = p => {                                                  // đầu nhìn về +z
    const g = '#5cc58a', b = '#d6f5c2'; p.ball(0, .95, -1.1, .85, g, { seg: 12, sz: 1.25 }); p.ball(0, .75, -1, .7, b, { seg: 10, sz: 1.2 });
    for (const [y, z, r] of [[1.35, -.35, .42], [1.7, -.12, .36], [2, 0, .33]]) p.ball(0, y, z, r, g, { seg: 9 }); p.ball(0, 2.25, .15, .46, g, { seg: 12, sz: 1.15 }); p.ball(0, 2.1, .5, .3, g, { seg: 10 });
    for (const s of [-1, 1]) { p.ball(s * .27, 2.42, .48, .1, '#fff', { seg: 8 }); p.ball(s * .28, 2.43, .55, .06, '#2b2140', { seg: 6 }); p.ball(s * .3, 2.12, .5, .09, '#ff9fb2', { seg: 6 }); for (const z of [-.6, -1.6]) p.cyl(s * .45, 0, z, .24, .7, g, { seg: 8 }); }
    p.box(0, 1.97, .76, .24, .05, .06, '#a8434f'); for (const [y, z, r] of [[.85, -2.2, .4], [.8, -2.7, .27], [.85, -3.05, .16]]) p.ball(0, y, z, r, g, { seg: 8 }); for (const [y, z] of [[1.85, -.5], [1.85, -1.1], [1.7, -1.7]]) p.cone(0, y - .1, z, .18, .4, '#ff9f43', { seg: 5 });
  };
  const flat = (wall, roof, name, more) => p => { p.box(0, 0, 0, 4.4, 1.9, .7, wall); p.box(0, 1.9, 0, 4.9, .2, 1.3, roof); p.box(0, 0, .37, .9, 1, .08, '#fffaf0'); p.box(0, 0, .42, .7, .9, .08, roof); for (const s of [-1, 1]) p.window(s * 1.4, .3, .38, .7, .6); p.sign(0, 1.14, .46, name, { w: 3.6, h: .62 }); if (more) more(p); };
  const CAST = {
    rua: { v: { kind: 'duck', color: '#8fd06a', top: '#e8c97a', sleeve: '#8fd06a', shoes: '#7fbf5c', extraHead: beak, s: .82, extraBody: shell } }, ruaThat: { v: { kind: 'duck', color: '#8fd06a', top: '#e8c97a', sleeve: '#8fd06a', shoes: '#7fbf5c', extraHead: beak, s: 1.05, extraBody(p) { shell(p); for (const i of [0, 1]) p.ring(0, 1.45 + i * .14, 0, .5, .13, STRIPE[i], { rx: PI / 2, seg: 14 }); for (let i = 0; i < 5; i++) p.box(.3, 1.3 - i * .2 - .1, .5, .28, .2, .1, STRIPE[i % 2]); } } },
    tho: { v: { kind: 'rabbit', top: '#b48cff', s: .8 } }, meo: { v: { kind: 'cat', top: '#4fb0f0', s: .78 } }, gau: { v: { kind: 'bear', top: '#3fa98a', s: .84 } },
    ech: { v: { kind: 'frog', top: '#ffd23f', belly: '#fff3df', s: .5 } }, echThat: { v: { kind: 'frog', top: '#ffd23f', belly: '#fff3df', s: .95, extraHead: p => hat(p, 1.12, .55) } },
    voi: { v: { kind: 'elephant', top: '#ff9f43', s: .92 } }, chuot: { v: { kind: 'mouse', top: '#ff7aa2', s: .62 } }, klong: { b: dino }, klongThat: { b: p => { dino(p); cake(p, 2.6); } },
    khan: { b(p) { for (let i = 0; i < 17; i++) p.box(-4 + i * .5, .12 + Math.sin(i * .8) * .1, Math.sin(i * .55) * .5, .54, .14, .75, STRIPE[i % 2], { ry: -Math.cos(i * .55) * .45 }); } },
    khanDoc: { b(p) { const a = Math.atan2(1.95, 3), n = 9; for (let i = 0; i < n; i++) { const u = (i + .5) / n; p.box(-1.95 + u * 3, .1 + u * 1.95, 0, 3.58 / n + .03, .12, .9, STRIPE[i % 2], { rz: a }); } } },
    khanChung: { b(p) { for (const s of [-1, 1]) for (const i of [0, 1]) p.ring(s * .72, 1.16 + i * .15, .02, .47, .15, STRIPE[i], { rx: PI / 2, seg: 14 }); for (let i = 0; i < 5; i++) p.box(-.44 + i * .22, 1.02 - Math.sin((i + .5) / 5 * PI) * .14, .5, .24, .4, .14, STRIPE[i % 2]); } },
    len: { b(p) { p.ball(0, .35, 0, .35, '#ff7aa2', { seg: 10 }); p.ball(.55, .28, .2, .28, '#ffd23f', { seg: 9 }); for (const s of [-1, 1]) p.cyl(s * .1, .5, 0, .035, .8, '#c98a4b', { rz: s * .5, seg: 5 }); } },
    not: { b(p) { for (const [x, y, c] of [[-.7, .2, '#b48cff'], [.2, .7, '#ff7aa2'], [1, .2, '#4fb0f0']]) { p.ball(x, y, 0, .17, c, { seg: 7, sy: .8 }); p.box(x + .14, y, 0, .06, .6, .06, c); p.box(x + .26, y + .52, 0, .28, .12, .06, c); } } },
    gio: { b(p) { for (let i = 0; i < 9; i++) p.box(-5 + (i * 3.7) % 10, .8 + (i * 1.3) % 3.4, .9 - (i % 3) * .8, 1.3, .07, .07, '#ffffff', { flat: 1 }); for (let i = 0; i < 14; i++) p.ball(-5.4 + (i * 2.9) % 10.8, .5 + (i * 1.7) % 4, 1 - (i % 4) * .5, .1, '#ffffff', { seg: 5, flat: 1 }); } },
    mu: { b: p => hat(p, 0, 1) }, muNho: { b: p => hat(p, 0, .5) }, cay: { b: p => p.tree(0, 0, { s: .85, fruit: RED }) },
    ban: { b(p) { p.cyl(0, 0, 0, .16, .8, '#a06a3c', { seg: 7 }); p.cyl(0, .8, 0, .95, .12, '#7ad7f0', { seg: 16 }); } }, banh: { b: p => cake(p) }, bong: { b(p) { [['#ff7aa2', -.5], ['#ffd23f', 0], ['#4fb0f0', .5]].forEach(([c, x], i) => { p.ball(x, 2.6 + (i % 2) * .5, 0, .36, c, { seg: 9, sy: 1.15 }); p.box(x, .2, 0, .03, 2.1 + (i % 2) * .5, .03, '#fff'); }); } },
    hoa: { b(p) { p.cyl(0, 0, 0, .05, .55, '#4aa84e', { seg: 5 }); for (let i = 0; i < 6; i++) p.ball(Math.cos(i * 1.047) * .22, .7 + Math.sin(i * 1.047) * .22, 0, .14, '#ffffff', { seg: 6 }); p.ball(0, .7, .06, .15, '#ffb800', { seg: 7 }); } },
    phan: { b(p) { for (let i = 0; i < 11; i++) p.ball(-.9 + i * .18, Math.sin(i * 1.9) * .3, Math.cos(i * 2.3) * .2, .085, '#ffd23f', { seg: 5, flat: 1 }); } },
    kem: { b(p) { for (const [x, y, z, r] of [[-.35, 2, .45, .2], [.3, 1.75, .3, .22], [0, 2.35, .55, .16], [.7, 1.5, .55, .25], [1.4, 1.7, .4, .24], [1.1, 1, .85, .22]]) p.ball(x, y, z, r, '#ffc4dc', { seg: 7 }); } },
    nuoc: { b(p) { for (let i = 0; i < 12; i++) { const u = i / 11; p.ball(u * 2.6, 1.3 + u * 1.4 + Math.sin(u * PI) * .8, .1, .14 + u * .07, i % 2 ? '#5fc9f3' : '#bfeaff', { seg: 6, flat: 1 }); } } },
    library: { b: flat('#8fc7ff', '#4f7fd0', 'Thư Viện', p => { ['#ff7aa2', '#ffd23f', '#5cc58a', '#ff9f43'].forEach((c, i) => p.box(-1.95 + i * .16, 0, .5, .13, .5, .3, c)); }) },
    school: { b: flat('#ffe08a', '#ff7a6b', 'Trường Vui', p => { p.cyl(-1.8, 2, 0, .05, 1.4, '#fffaf0', { seg: 5 }); p.box(-1.4, 2.9, 0, .75, .45, .05, '#5cc58a'); }) },
    museum: { b: flat('#efe2c4', '#b08a5a', 'Khủng Long', p => { for (const s of [-1, 1]) p.cyl(s * 2.05, 0, .55, .16, 1.9, '#fffaf0', { seg: 8 }); }) },
  };
  const WHO = { rua: ['Rùa Bơ', '🐢'], tho: ['Thỏ Bông', '🐰'], meo: ['Mèo Mun', '🐱'], gau: ['Gấu Nâu', '🐻'], ech: ['Ếch Cốm', '🐸'], voi: ['Voi Xám', '🐘'], chuot: ['Chuột Tí', '🐭'], klong: ['Khủng Long Xanh', '🦕'] };
  const THING = { khan: ['chiếc khăn', khan1], mu: ['chiếc mũ đỏ', mu1], banh: ['bánh kem', '🎂'] }, PLACE = { library: ['Thư Viện', '📚'], school: ['Trường Vui', '🏫'], museum: ['Nhà Khủng Long', '🦕'] };
  const NO = [['🚀', 'tên lửa'], ['🍉', 'quả dưa hấu'], ['⚽', 'quả bóng'], ['🚂', 'tàu hỏa'], ['🐟', 'con cá'], ['🎸', 'cây đàn']];

  // ---------- ba chuyện. scenes: { t: 2 câu kể, s: tên cảnh, p: tranh, f: 2 khung hình ứng với 2 câu }; khung hình: { ai: [x, y, z, hướng, dáng] }
  const lib = { library: [3, 0, -1] }, sch = { school: [3, 0, -1] }, mus = { museum: [3.2, 0, -1.2] };
  const S = {
    rua: { title: 'Chuyện này tên là Chiếc Khăn Dài Nhất Phố.', real: 'ruaThat', who: 'rua', place: 'library', gift: p => { for (let i = 0; i < 9; i++) p.box(-1.2 + i * .3, .1, Math.sin(i * .8) * .2, .32, .14, .6, STRIPE[i % 2]); }, thanks: 'Rùa tặng con một chiếc khăn ấm này!',
      scenes: [
        { t: ['Sáng nay gió lạnh quá.', 'Rùa Bơ run cầm cập.'], s: 'Rùa bị lạnh', p: pic('#d5ecff', ['🐢', 36, 66, 50], HOI, ['❄️', 74, 24, 26]), f: [{ gio: [0, 0, 0, 0, 'drift'] }, { gio: [0, 0, 0, 0, 'drift'], rua: [0, 0, .3, 0, 'shake'] }] },
        { t: ['Thỏ Bông đan khăn tặng Rùa.', 'Thỏ mải hát nên khăn dài thật là dài!'], s: 'Thỏ đan khăn', p: pic('#efe0ff', ['🐰', 32, 34, 46], ['🎵', 76, 26, 26], KHAN('M12 66H88Q96 76 86 84H14')), f: [{ tho: [-2.4, 0, -.2, .2, 'talk'], len: [-.9, 0, .6] }, { tho: [-2.4, 0, -.4, .2, 'cheer'], khan: [.6, 0, .8], not: [-.6, 2, 0, 0, 'hop'] }] },
        { t: ['Rùa quàng khăn tới thư viện.', 'Ôi, Mèo Mun bị kẹt trên mái nhà!'], s: 'Mèo bị kẹt trên mái', p: pic('#fff0c2', NHA, ['🐱', 68, 26, 36], ['🐢', 22, 78, 32]), f: [{ ...lib, ruaKhan: [-3, 0, .4, .6, 'walk'] }, { ...lib, ruaKhan: [-2.6, 0, .4, .9], meo: [2.6, 2.1, -1, 0, 'shake'] }] },
        { t: ['Rùa lấy khăn dài làm cầu trượt.', 'Mèo trượt xuống cái vèo!'], s: 'Mèo trượt xuống', p: pic('#d9f7c9', NHA, KHAN('M46 44L10 88'), ['🐱', 28, 42, 36]), f: [{ ...lib, rua: [-3.4, 0, .5, .9], khanDoc: [0, 0, .1], meo: [1.8, 2.1, -.6, -1, 'cheer'] }, { ...lib, rua: [-3.4, 0, .5, .9, 'cheer'], khanDoc: [0, 0, .1], meo: [-1.2, .5, .5, -1, 'cheer'] }] },
        { t: ['Mèo cũng lạnh nên Rùa rủ quàng chung.', 'Một chiếc khăn, hai bạn cùng ấm!'], s: 'hai bạn quàng chung khăn', p: pic('#ffdbe6', ['🐢', 27, 40, 44], ['🐱', 73, 40, 44], KHAN('M10 68Q50 86 90 68'), ['💛', 50, 14, 20]), f: [{ rua: [-.72, 0, .3], meo: [.72, 0, .3, 0, 'shake'] }, { rua: [-.72, 0, .3], meo: [.72, .1, .3], khanChung: [0, 0, .3] }] },
      ],
      o1: [0, 1, 4], o2: [0, 1, 2, 3], show: [0, 1, 3],
      acts: [['rua', '🥶', 'Bạn nào bị gió lạnh làm run?', 'Gió lạnh làm Rùa Bơ run cầm cập.'], ['tho', '🧶', 'Bạn nào đan khăn?', 'Thỏ Bông đan khăn tặng Rùa.'], ['tho', '🎵', 'Bạn nào mải hát?', 'Thỏ Bông vừa đan vừa hát.'], ['meo', '🏠', 'Bạn nào bị kẹt trên mái nhà?', 'Mèo Mun bị kẹt trên mái thư viện.'], ['meo', '💨', 'Bạn nào trượt xuống cái vèo?', 'Mèo Mun trượt trên chiếc khăn.']], b1: ['rua', 'tho'],
      why: [
        [{ k: 'can', q: 'Vì sao Rùa cần chiếc khăn?', a: 'Rùa cần khăn vì gió lạnh quá.', o: [['🥶', 'Vì Rùa bị lạnh.'], ['😴', 'Vì Rùa buồn ngủ.', 'Rùa đâu có buồn ngủ.'], ['🍚', 'Vì Rùa đói bụng.', 'Rùa đâu có đói bụng.']] },
          { k: 'xuong', q: 'Vì sao Mèo xuống được đất?', a: 'Khăn của Rùa thành cái cầu trượt mà.', o: [[khan1, 'Vì có chiếc khăn dài.'], ['🎈', 'Vì Mèo cầm bóng bay.', 'Trong chuyện không có bóng bay.'], ['🚒', 'Vì có xe cứu hỏa.', 'Trong chuyện không có xe cứu hỏa.']] }],
        [{ k: 'dai', q: 'Vì sao chiếc khăn dài thế?', a: 'Thỏ mải hát nên cứ đan mãi, đan mãi.', o: [['🎵', 'Vì Thỏ mải hát.'], ['😴', 'Vì Thỏ ngủ quên.', 'Thỏ không ngủ, tay Thỏ vẫn đan.'], ['📏', 'Vì cổ Rùa rất dài.', 'Bà không kể là cổ Rùa dài.']] },
          { k: 'cau', q: 'Rùa lấy khăn làm cầu trượt để làm gì?', a: 'Mèo bị kẹt, nên Rùa tìm cách giúp.', o: [['🐱', 'Để giúp Mèo xuống.'], ['☀️', 'Để phơi khăn cho khô.', 'Khăn đâu có bị ướt.'], ['🐢', 'Để Rùa trượt chơi.', 'Rùa không trượt, Rùa ở dưới đất.']] }],
        [{ k: 'ngan', q: 'Nếu khăn chỉ ngắn xíu thì sao?', a: 'Khăn ngắn thì không với tới mái nhà.', o: [[pic('#fff0c2', NHA, ['🐱', 68, 26, 36]), 'Mèo vẫn kẹt trên mái.'], [pic('#d9f7c9', NHA, KHAN('M46 44L10 88'), ['🐱', 28, 42, 36]), 'Mèo vẫn trượt xuống đất.', 'Khăn ngắn thì đâu làm cầu trượt được.'], [pic('#d5ecff', ['🐢', 50, 62, 44], ['🎈', 50, 24, 34]), 'Rùa bay lên trời.', 'Khăn ngắn đâu làm Rùa bay.']] },
          { k: 'khonghat', q: 'Nếu Thỏ không mải hát thì khăn thế nào?', a: 'Khăn dài là do Thỏ mải hát thôi.', o: [[pic('#d9f7c9', KHAN('M34 50H66', 13)), 'Khăn ngắn, vừa cổ Rùa.'], [pic('#efe0ff', KHAN('M12 26H88Q96 38 86 46H14Q4 58 14 68H88')), 'Khăn còn dài hơn nữa.', 'Không mải hát thì Thỏ biết dừng tay.'], [pic('#d5ecff', ['🌈', 50, 52, 64]), 'Khăn biến thành cầu vồng.', 'Khăn len đâu thành cầu vồng được.']] }]],
      where: ['', 'Mèo Mun bị kẹt trên mái ở đâu?', 'Rùa quàng khăn đi tới nơi nào?'], whereWhy: 'Mèo bị kẹt trên mái Thư Viện mà con.',
      props: [[khan1, 'chiếc khăn'], ['🐢', 'Rùa Bơ'], ['🐰', 'Thỏ Bông'], ['🐱', 'Mèo Mun'], ['🧶', 'cuộn len']], c3: { q: 'Con nhặt đúng hai bạn đã quàng chung khăn nhé.', ok: ['rua', 'meo'], no: ['tho', 'gau', 'ech', 'voi'], why: 'Rùa và Mèo mới quàng chung khăn.' },
      make: [{ who: 'tho', thing: 'khan', q: 'Con dựng cảnh đan khăn nhé. Ai đan khăn?', w: 'Bạn đan khăn là Thỏ Bông.', sc: 1 }, { who: 'meo', thing: 'khan', q: 'Con dựng cảnh trượt xuống. Ai trượt, bằng gì, ở đâu?', w: 'Bạn trượt xuống là Mèo Mun.', sc: 3 }, { who: 'meo', thing: 'khan', q: ['Con dựng cảnh ngay sau lúc Mèo bị kẹt.', 'Ai trượt xuống, bằng gì, ở đâu?'], w: 'Ngay sau đó, Mèo Mun trượt xuống.', sc: 3 }], opts: ['rua', 'tho', 'meo'] },

    mu: { title: 'Chuyện này tên là Chiếc Mũ Biết Nhảy.', real: 'echThat', who: 'ech', place: 'school', gift: p => hat(p, 0, .8), thanks: 'Ếch tặng con một chiếc mũ đỏ này!',
      scenes: [
        { t: ['Gió thổi vù vù.', 'Chiếc mũ đỏ của Gấu Nâu bay mất.'], s: 'mũ của Gấu bay mất', p: pic('#d5ecff', ['🐻', 28, 70, 46], MU(68, 38, .7), '<path d="M44 58q14 10 34 2M50 70q14 8 30 2" stroke="#7fb2d9" stroke-width="5" fill="none" stroke-linecap="round"/>'), f: [{ gio: [0, 0, 0, 0, 'drift'], gau: [-2, 0, .2], mu: [-2, 1.98, .2] }, { gio: [0, 0, 0, 0, 'drift'], gau: [-2, 0, .2, .8, 'cheer'], mu: [3.4, 2.9, .2] }] },
        { t: ['Mũ rơi xuống sân trường.', 'Ơ kìa, chiếc mũ tự nhảy tưng tưng!'], s: 'chiếc mũ tự nhảy', p: pic('#fff0c2', MU(50, 56, 1.1), '<path d="M28 74q22 12 44 0M34 86q16 8 32 0" stroke="#ff9f43" stroke-width="5" fill="none" stroke-linecap="round"/>'), f: [{ ...sch, mu: [-1.4, 0, .5] }, { ...sch, mu: [-1.4, 0, .5, 0, 'hop'] }] },
        { t: ['Thỏ Bông thấy vậy, sợ quá.', 'Thỏ chạy ra trốn sau cái cây.'], s: 'Thỏ chạy đi trốn', p: pic('#d9f7c9', ['🐰', 72, 60, 46], ['🌳', 34, 50, 72]), f: [{ ...sch, mu: [-.6, 0, .6, 0, 'hop'], tho: [-3, 0, .5, 1, 'shake'] }, { ...sch, mu: [-.6, 0, .6, 0, 'hop'], cay: [-4.9, 0, .5], tho: [-4.1, 0, -.6, .5, 'shake'] }] },
        { t: ['Gấu nhấc chiếc mũ lên.', 'A, Ếch Cốm ở trong mũ!'], s: 'Gấu thấy Ếch trong mũ', p: pic('#efe0ff', ['🐻', 26, 56, 44], MU(70, 40, .85), ['🐸', 70, 74, 38]), f: [{ ...sch, gau: [-2.6, 0, 0, .8], mu: [-.8, 1, .6] }, { ...sch, gau: [-2.6, 0, 0, .8, 'cheer'], mu: [-.8, 2.2, .6], ech: [-.8, 0, .6, 0, 'cheer'] }] },
        { t: ['Cả ba bạn cùng cười vang.', 'Gấu may tặng Ếch một chiếc mũ nhỏ.'], s: 'Ếch có mũ nhỏ', p: pic('#ffdbe6', ['🐸', 50, 62, 56], MU(50, 34, .62), ['💛', 84, 22, 20]), f: [{ gau: [-2.6, 0, 0, .3, 'cheer'], ech: [0, 0, .6, 0, 'cheer'], tho: [2.6, 0, 0, -.3, 'cheer'] }, { gau: [-2.6, 0, 0, .3], mu: [-2.6, 1.98, 0], ech: [0, 0, .6], muNho: [0, 1.3, .6], tho: [2.6, 0, 0, -.3] }] },
      ],
      o1: [0, 1, 3], o2: [0, 1, 2, 3], show: [0, 2, 3],
      acts: [['gau', '💨', 'Bạn nào bị gió thổi bay mũ?', 'Chiếc mũ đỏ là của Gấu Nâu.'], ['ech', '🙈', 'Bạn nào ở trong chiếc mũ?', 'Ếch Cốm ở trong chiếc mũ.'], ['ech', '🎁', 'Bạn nào được tặng mũ nhỏ?', 'Gấu may mũ nhỏ tặng Ếch Cốm.'], ['tho', '🌳', 'Bạn nào trốn sau cái cây?', 'Thỏ Bông sợ nên trốn sau cây.'], ['gau', '👐', 'Bạn nào nhấc chiếc mũ lên?', 'Gấu Nâu nhấc chiếc mũ lên.']], b1: ['gau', 'ech'],
      why: [
        [{ k: 'bay', q: 'Vì sao mũ của Gấu bay mất?', a: 'Gió thổi vù vù cuốn chiếc mũ đi.', o: [['💨', 'Vì gió thổi mạnh.'], ['🐦', 'Vì chim gắp mũ đi.', 'Trong chuyện không có chim.'], ['🚗', 'Vì Gấu quên mũ trên xe.', 'Trong chuyện không có xe.']] },
          { k: 'nhay', q: 'Vì sao chiếc mũ biết nhảy?', a: 'Ếch ở trong nhảy, nên mũ nhảy theo.', o: [['🐸', 'Vì có Ếch ở trong.'], ['🔋', 'Vì mũ có pin.', 'Mũ này là mũ vải, không có pin.'], ['🪄', 'Vì mũ có phép lạ.', 'Mũ không có phép lạ đâu con.']] }],
        [{ k: 'tron', q: 'Vì sao Thỏ chạy đi trốn?', a: 'Thỏ chưa biết Ếch ở trong nên sợ.', o: [[mu1, 'Vì thấy mũ tự nhảy.'], ['🌧️', 'Vì trời mưa to.', 'Trong chuyện trời không mưa.'], ['🐻', 'Vì sợ Gấu Nâu.', 'Thỏ không sợ Gấu, Gấu là bạn mà.']] },
          { k: 'chethay', q: 'Vì sao lúc đầu không ai thấy Ếch?', a: 'Mũ to quá, trùm kín cả bạn Ếch.', o: [[mu1, 'Vì mũ trùm kín Ếch.'], ['🛏️', 'Vì Ếch ngủ ở nhà.', 'Ếch ở sân trường, không ở nhà.'], ['🌙', 'Vì trời tối đen.', 'Bà không kể là trời tối.']] }],
        [{ k: 'khonggio', q: 'Nếu trời không có gió thì chiếc mũ ở đâu?', a: 'Không có gió thì mũ không bay đi.', o: [[pic('#d9f7c9', ['🐻', 50, 64, 56], MU(50, 38, .8)), 'Mũ vẫn ở trên đầu Gấu.'], [pic('#fff0c2', ['🏫', 50, 38, 54], MU(50, 86, .7)), 'Mũ ở sân trường.', 'Chính gió đưa mũ tới sân trường.'], [pic('#d5ecff', ['☁️', 50, 62, 60], MU(50, 42, .7)), 'Mũ ở trên mây.', 'Không có gió, mũ đâu bay lên mây.']] },
          { k: 'khongech', q: 'Nếu Ếch không ở trong mũ thì sao?', a: 'Chính Ếch làm cho mũ nhảy đó.', o: [[pic('#d9f7c9', MU(50, 62, 1.1), ['💤', 82, 24, 26]), 'Mũ nằm im.'], [pic('#fff0c2', MU(50, 52, 1.1), '<path d="M28 72q22 12 44 0M34 84q16 8 32 0" stroke="#ff9f43" stroke-width="5" fill="none" stroke-linecap="round"/>'), 'Mũ vẫn nhảy tưng tưng.', 'Mũ không tự nhảy được đâu con.'], [pic('#efe0ff', MU(44, 66, 1), ['🎵', 80, 26, 30]), 'Mũ biết hát.', 'Chiếc mũ đâu biết hát.']] }]],
      where: ['', 'Chiếc mũ đỏ rơi xuống ở đâu?', 'Thỏ thấy chiếc mũ nhảy ở nơi nào?'], whereWhy: 'Chiếc mũ ở sân Trường Vui mà con.',
      props: [[mu1, 'chiếc mũ đỏ'], ['🐻', 'Gấu Nâu'], ['🐰', 'Thỏ Bông'], ['🐸', 'Ếch Cốm'], ['🌳', 'cái cây']], c3: { q: 'Con nhặt đúng ba bạn cùng cười vang nhé.', ok: ['gau', 'tho', 'ech'], no: ['meo', 'voi', 'rua'], why: 'Gấu, Thỏ và Ếch cùng cười vang.' },
      make: [{ who: 'ech', thing: 'mu', q: 'Con dựng cảnh ở trong mũ nhé. Ai ở trong chiếc mũ?', w: 'Bạn ở trong mũ là Ếch Cốm.', sc: 3 }, { who: 'tho', thing: 'mu', q: 'Con dựng cảnh đi trốn. Ai trốn, sợ cái gì, ở đâu?', w: 'Bạn chạy đi trốn là Thỏ Bông.', sc: 2 }, { who: 'tho', thing: 'mu', q: ['Con dựng cảnh ngay sau lúc chiếc mũ nhảy.', 'Ai chạy trốn, sợ cái gì, ở đâu?'], w: 'Ngay sau đó, Thỏ Bông chạy trốn.', sc: 2 }], opts: ['gau', 'tho', 'ech'] },

    banh: { title: 'Chuyện này tên là Chiếc Bánh Biết Bay.', real: 'klongThat', who: 'klong', place: 'museum', gift: p => cake(p), thanks: 'Khủng Long tặng con chiếc bánh kem này!',
      scenes: [
        { t: ['Hôm nay là sinh nhật Voi Xám.', 'Chuột Tí mang bánh kem tới.'], s: 'Chuột mang bánh tới', p: pic('#ffdbe6', ['🐭', 28, 56, 44], ['🎂', 70, 58, 46], ['🎈', 52, 20, 28]), f: [{ bong: [-4.2, 0, -.6], voi: [-2.4, 0, .1, .5, 'cheer'], ban: [.4, 0, .4] }, { bong: [-4.2, 0, -.6], voi: [-2.4, 0, .1, .5, 'cheer'], ban: [.4, 0, .4], chuot: [2.3, 0, .5, -.6, 'cheer'], banh: [.4, .92, .4] }] },
        { t: ['Chuột cắm bông hoa lên bánh.', 'Phấn hoa bay vào vòi của Voi.'], s: 'phấn hoa bay vào vòi Voi', p: pic('#fff0c2', ['🐘', 32, 56, 54], ['🌼', 78, 62, 36], '<g fill="#ffb800"><circle cx="58" cy="44" r="4"/><circle cx="66" cy="34" r="4"/><circle cx="54" cy="30" r="4"/><circle cx="72" cy="42" r="3"/></g>'), f: [{ voi: [-2.4, 0, .1, .8], ban: [.4, 0, .4], chuot: [2.3, 0, .5, -.6], banh: [.4, .92, .4], hoa: [.4, 1.5, .4] }, { voi: [-2.4, 0, .1, .8, 'shake'], ban: [.4, 0, .4], chuot: [2.3, 0, .5, -.6], banh: [.4, .92, .4], hoa: [.4, 1.5, .4], phan: [-.8, 1.9, .5, 0, 'drift'] }] },
        { t: ['Voi hắt xì một cái thật to!', 'Chiếc bánh bay vút lên trời.'], s: 'Voi hắt xì', p: pic('#d5ecff', ['🐘', 30, 68, 50], ['💨', 62, 62, 34], ['🎂', 76, 24, 36]), f: [{ voi: [-2.4, 0, .1, .8, 'shake'], ban: [.4, 0, .4], chuot: [2.6, 0, .5, -.6], banh: [.4, .92, .4] }, { voi: [-2.4, 0, .1, .8], gio: [.5, 0, 0, 0, 'drift'], ban: [.4, 0, .4], chuot: [2.6, 0, .5, -.6, 'cheer'], banh: [2, 3.1, .4, 0, 'shake'] }] },
        { t: ['Bánh bay tới Nhà Khủng Long.', 'Bánh rơi trúng đầu Khủng Long Xanh!'], s: 'bánh rơi lên đầu Khủng Long', p: pic('#d9f7c9', ['🦕', 50, 64, 66], ['🎂', 34, 20, 34]), f: [{ ...mus, klong: [-2.6, 0, .4, -PI / 2], banh: [-2.6, 3.9, .4, 0, 'shake'] }, { ...mus, klong: [-2.6, 0, .4, -PI / 2, 'shake'], banh: [-2.6, 2.6, .4], kem: [-2.6, 0, .4] }] },
        { t: ['Khủng Long dính đầy kem.', 'Voi phun nước tắm cho bạn sạch bong!'], s: 'Voi tắm cho Khủng Long', p: pic('#c9f2ff', ['🐘', 24, 66, 44], ['🦕', 72, 62, 50], ['💦', 48, 26, 34]), f: [{ ...mus, klong: [-1.1, 0, .4, -PI / 2, 'shake'], kem: [-1.1, 0, .4] }, { ...mus, voi: [-4.7, 0, .3, 1.2, 'cheer'], nuoc: [-3.9, 0, .5], klong: [-1.1, 0, .4, -PI / 2, 'hop'] }] },
      ],
      o1: [0, 2, 3], o2: [0, 1, 2, 3], show: [0, 2, 3],
      acts: [['voi', '🎈', 'Hôm nay sinh nhật bạn nào?', 'Hôm nay là sinh nhật Voi Xám.'], ['chuot', '🎂', 'Bạn nào mang bánh kem tới?', 'Chuột Tí mang bánh tặng Voi.'], ['voi', '🤧', 'Bạn nào hắt xì thật to?', 'Voi Xám hắt xì làm bánh bay.'], ['klong', '💥', 'Bạn nào bị bánh rơi lên đầu?', 'Bánh rơi lên đầu Khủng Long Xanh.'], ['chuot', '🌼', 'Bạn nào cắm hoa lên bánh?', 'Chuột Tí cắm bông hoa lên bánh.']], b1: ['voi', 'chuot'],
      why: [
        [{ k: 'hatxi', q: 'Vì sao Voi hắt xì?', a: 'Phấn hoa làm vòi Voi ngứa quá.', o: [['🌼', 'Vì phấn hoa bay vào vòi.'], ['🌶️', 'Vì Voi ăn ớt cay.', 'Trong chuyện không có ớt.'], ['❄️', 'Vì trời lạnh quá.', 'Bà không kể là trời lạnh.']] },
          { k: 'mangbanh', q: 'Vì sao Chuột mang bánh tới?', a: 'Chuột mang bánh mừng sinh nhật bạn Voi.', o: [['🎈', 'Vì sinh nhật Voi.'], ['🛒', 'Vì Chuột đi bán bánh.', 'Chuột tặng bánh, không bán bánh.'], ['🌧️', 'Vì trời mưa to.', 'Trong chuyện trời không mưa.']] }],
        [{ k: 'banhbay', q: 'Vì sao chiếc bánh bay lên trời?', a: 'Voi hắt xì mạnh như gió thổi.', o: [['🤧', 'Vì Voi hắt xì mạnh.'], ['🐦', 'Vì chim gắp bánh đi.', 'Trong chuyện không có chim.'], ['🎈', 'Vì bánh buộc bóng bay.', 'Bà không kể bánh buộc bóng bay.']] },
          { k: 'tam', q: 'Vì sao Voi tắm cho Khủng Long?', a: 'Bánh rơi làm Khủng Long dính đầy kem.', o: [['🍦', 'Vì bạn dính đầy kem.'], ['🥵', 'Vì trời nóng quá.', 'Bà không kể là trời nóng.'], ['😴', 'Vì bạn buồn ngủ.', 'Khủng Long đâu có buồn ngủ.']] }],
        [{ k: 'khonghoa', q: 'Nếu không có phấn hoa thì Voi thế nào?', a: 'Phấn hoa làm Voi ngứa vòi mà.', o: [[pic('#d9f7c9', ['🐘', 44, 58, 60], ['😊', 80, 24, 30]), 'Voi không hắt xì.'], [pic('#d5ecff', ['🐘', 38, 58, 60], ['💨', 80, 56, 32]), 'Voi vẫn hắt xì to.', 'Không có phấn hoa thì vòi đâu có ngứa.'], [pic('#ffdbe6', ['🐘', 46, 64, 56], ['🎈', 80, 24, 32]), 'Voi bay lên trời.', 'Voi nặng lắm, đâu có bay được.']] },
          { k: 'khongbay', q: 'Nếu bánh không bay đi thì Khủng Long thế nào?', a: 'Bánh không rơi thì không dính kem.', o: [[pic('#d9f7c9', ['🦕', 48, 58, 66], ['✨', 82, 22, 28]), 'Khủng Long vẫn sạch.'], [pic('#ffdbe6', ['🦕', 48, 58, 66], ['🍦', 80, 26, 34]), 'Khủng Long dính đầy kem.', 'Kem ở trên bánh, bánh có rơi đâu.'], [pic('#d5ecff', ['🦕', 40, 66, 56], ['🎈', 78, 28, 36]), 'Khủng Long bay lên trời.', 'Khủng Long nặng lắm, đâu bay được.']] }]],
      where: ['', 'Chiếc bánh kem rơi xuống ở đâu?', 'Voi phun nước tắm cho bạn ở nơi nào?'], whereWhy: 'Mọi chuyện ở Nhà Khủng Long mà con.',
      props: [['🎂', 'bánh kem'], ['🐘', 'Voi Xám'], ['🐭', 'Chuột Tí'], ['🌼', 'bông hoa'], ['🦕', 'Khủng Long Xanh']], c3: { q: 'Con nhặt đúng hai thứ đã bay trong chuyện nhé.', okx: [['🌼', 'phấn hoa'], ['🎂', 'bánh kem']], no: ['voi', 'chuot', 'klong'], why: 'Phấn hoa bay vào vòi, bánh bay lên trời.' },
      make: [{ who: 'chuot', thing: 'banh', q: 'Con dựng cảnh tặng bánh nhé. Ai mang bánh tới?', w: 'Bạn mang bánh tới là Chuột Tí.', sc: 0 }, { who: 'klong', thing: 'banh', q: 'Con dựng cảnh bánh rơi. Rơi trúng ai, ở đâu?', w: 'Bánh rơi trúng Khủng Long Xanh.', sc: 3 }, { who: 'klong', thing: 'banh', q: ['Con dựng cảnh ngay sau lúc Voi hắt xì.', 'Bánh rơi trúng ai, ở đâu?'], w: 'Ngay sau đó, bánh rơi trúng Khủng Long.', sc: 3 }], opts: ['voi', 'chuot', 'klong'] },
  };
  const KEYS = Object.keys(S);

  const T = {
    role: 'Con làm đạo diễn, nhớ hết chuyện nhé!', open: 'Con bước tới trước rạp để mở màn nhé.', next: ['Con chạy tới ngôi sao để mở cảnh tiếp nhé!', 'Một ngôi sao nữa kìa! Con mở cảnh cuối nhé!'], lost: 'Ôi, gió lật tung tranh rồi! Con xếp lại giúp Bà nhé.',
    o: ['Con đi qua ba cảnh, từ đầu tới cuối chuyện nhé.', 'Con đi qua bốn cảnh, từ đầu tới cuối chuyện nhé.'], o3: ['Bây giờ mình tua ngược câu chuyện.', 'Con đi năm cảnh, từ cuối về đầu nhé.'],
    sort: 'Con mang tranh tới đúng bạn nhé.', sort3: ['Xảy ra trước thì vào mũi tên màu cam.', 'Xảy ra sau thì vào mũi tên màu xanh.'], before: 'Cảnh này xảy ra trước.', after: 'Cảnh này xảy ra sau.',
    why: 'Đạo diễn giỏi phải biết vì sao.', gone: ['Tới giờ diễn rồi mà thiếu một diễn viên!', 'Con đi đón bạn ấy giúp Bà nhé.'], look: 'Con nhìn từ trên cao để tìm đường nhé.', wow: 'Ồ, có bạn đợi con kìa! Chuyện Bà kể là thật đó!', home: 'Con dẫn bạn về rạp nhé, bạn đi theo con.',
    c: 'Con nhặt mọi thứ có trong chuyện nhé.', got: 'Đủ đồ diễn rồi, cám ơn đạo diễn!', m: 'Con bước vào từng bệ để đổi hình nhé.', none: 'Còn bệ chưa có hình kìa con.', mDone: 'Đẹp quá! Cả nhà xem cảnh này nhé.',
    show: 'Mời cả nhà xem vở kịch của đạo diễn nhí!', bow: 'Hết rồi! Cả rạp cùng chào khán giả nào!',
  };
  const goSay = st => `Mình tới ${PLACE[st.place][0]} đón bạn nhé.`;

  C.mission({
    id: 'kechuyen', kid: 'bum', area: 'kn', skill: 'kn.truyen', title: 'Rạp Chuyện Sân Nhà', icon: '🎭', giver: 'nhome', levels: 3, total: [5, 6, 6],
    story: h => `${h} ơi, Bà sắp diễn kịch mà chưa có đạo diễn. Con giúp Bà nhé?`, end: 'Vở kịch hay quá! Bà tự hào về con lắm!',
    steps: async (m, lv) => {
      const last = G.LS.get('kechuyen', ''), key = G.shuffle(KEYS.filter(k => k !== last))[0], st = S[key], sc = st.scenes; G.LS.set('kechuyen', key);
      const at = C.place('home'), P = C.player, ST = { x: at.x, y: .6, z: at.z - 7.3 }, W = C.W, ui = C.ui.labels;
      m.clean(() => { ui.style.opacity = ''; });

      // ---- sân khấu: sàn gỗ, khung đỏ, hàng bóng đèn sáng dần theo từng việc bé làm xong
      m.prop(p => {
        p.box(0, 0, 0, 13.6, .6, 3.7, '#c98a4b'); for (let i = 0; i < 9; i++) p.box(-6 + i * 1.5, .6, 0, 1.44, .04, 3.6, i % 2 ? '#e0aa68' : '#d79f5c'); p.box(0, .05, 1.87, 13.6, .42, .06, '#ff7a6b');
        p.box(0, .6, -1.75, 13.2, 5.6, .12, '#5a6fc0', { top: '#a9c4ff' }); for (const s of [-1, 1]) { p.cyl(s * 6.6, 0, 1.5, .24, 6.8, '#ffd23f', { seg: 10 }); p.ball(s * 6.6, 7, 1.5, .4, '#ff5d7a', { seg: 9 }); for (let i = 0; i < 3; i++) p.cyl(s * (6.2 - i * .34), .6, 1.1, .26, 5.3, i % 2 ? '#e0455f' : '#ff5d7a', { seg: 8 }); }
        p.box(0, 5.8, 1.4, 13.4, .9, .3, '#e0455f'); for (let i = 0; i < 9; i++) p.ball(-5.8 + i * 1.45, 5.8, 1.42, .72, i % 2 ? '#e0455f' : '#ff5d7a', { seg: 9, sz: .25, sy: .7 });
        for (let i = 0; i < m.d.total[lv - 1]; i++) p.ball(bx(i), 6.35, 1.62, .2, '#7a6a80', { seg: 8 });
      }, ST.x, 0, ST.z, { shadow: false });
      function bx(i) { return (i - (m.d.total[lv - 1] - 1) / 2) * 1.7; }
      let lamps = 0; const light = () => { while (lamps < m.asked) m.prop(p => { p.ball(0, 0, 0, .34, '#fff27a', { seg: 10, flat: 1 }); }, ST.x + bx(lamps++), 6.35 - .14, ST.z + 1.66, { shadow: false }); };
      const curt = [-1, 1].map(s => m.prop(p => { for (let i = 0; i < 10; i++) p.cyl(-2.8 + i * .62, 0, 0, .34, 5.3, i % 2 ? '#e0455f' : '#ff5d7a', { seg: 8 }); }, ST.x + s * 3.05, .6, ST.z + 1.35, { shadow: false }));

      // ---- diễn viên: nhóm ngoài lo vị trí, nhóm trong lo nhún nhảy
      const act = {}, make = (id, x, y, z, o) => {
        const c = CAST[id], r = m.prop(() => {}, x, y, z, { shadow: false, ...o }), v = c.v ? C.villager(c.v) : null, n = new window.THREE.Group(); if (v) n.add(v.g); else { const p = new C.Paint(); c.b(p); n.add(p.mesh()); } r.g.add(n); r.fx = '';
        const k = t => { const f = r.fx; n.rotation.z = f === 'shake' ? Math.sin(t * 24) * .045 : 0; n.position.x = f === 'drift' ? Math.sin(t * 1.8) * .5 : 0; n.position.y = f === 'hop' || (f === 'cheer' && !v) ? Math.abs(Math.sin(t * 5)) * .55 : 0; if (v) v.pose(['cheer', 'walk', 'talk'].includes(f) ? f : 'idle', t + x); }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return r;
      };
      const show = (f, ms = 750) => {
        for (const k in act) if (!f[k]) act[k].g.visible = false;
        return Promise.all(Object.entries(f).map(([k, [x, y, z, ry, fx]]) => {
          const X = ST.x + x, Y = ST.y + y, Z = ST.z + z, a = act[k] || (act[k] = make(k, X, Y, Z)), was = act[k].seen && a.g.visible; a.seen = true; a.fx = fx || ''; a.g.rotation.y = ry || 0;
          if (was) return Math.hypot(a.x - X, a.y0 - Y - .14, a.z - Z) < .05 ? null : a.move(X, Y, Z, ms, y > 1 || a.y0 > 2 ? .5 : 0);
          a.g.visible = true; a.x = X; a.z = Z; a.y0 = Y + .14; a.g.position.set(X, Y + .14, Z); G.sfx('pop'); return m.tween(350, u => a.g.scale.setScalar(.2 + .8 * u));
        }));
      };
      const CLOSE = { x: ST.x, z: ST.z + .6, y: 3, yaw: 0, dist: 13, pitch: .3 };
      const watch = async (i, say) => { const back = C.view.shot; ui.style.opacity = '0'; m.shot(CLOSE); const talk = say ? m.say(say) : null; if (talk) talk.catch(() => {}); await show(sc[i].f[0]); await m.nap(700); await show(sc[i].f[1]); if (talk) await talk; await m.nap(900); m.shot(back); ui.style.opacity = ''; };
      const pulse = d => { try { d.animate([{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], 700); } catch (e) { } };

      // ================= MỞ MÀN: nghe chuyện, mỗi câu một khung hình
      await m.say(T.role); await m.go({ x: at.x, z: at.z + 3 }, { say: [st.title, T.open], icon: '🎭', r: 2 });
      m.freeze(true); if (!C.auto) await m.walk(at.x, at.z + 7); m.shot({ ...CLOSE, y: 5.3, dist: 15, pitch: .22 }); 
      await Promise.all(curt.map((c, i) => m.tween(1100, u => { c.g.scale.x = 1 - .88 * u; c.g.position.x = ST.x + (i ? 1 : -1) * (3.05 + 2.6 * u); }))); curt.forEach(c => c.remove());
      for (const [i, s] of sc.entries()) { if (i === 2 || i === 4) { m.shot(null); m.freeze(false); await m.go({ x: at.x + (i === 2 ? 6 : -6), z: at.z + 6 }, { say: T.next[i / 2 - 1], icon: '⭐', r: 2 }); G.sfx('star'); m.freeze(true); m.shot({ ...CLOSE, y: 5.3, dist: 15, pitch: .22 }); } const l = m.label(`<div class="CT-c item">${s.p}</div>`, { x: ST.x, y: 6.4, z: ST.z + 1.5 }, { ref: 17, max: 1 }); for (let j = 0; j < 2; j++) { const p = show(s.f[j]); await m.say(s.t[j]); await p; await m.nap(450); } l.remove(); }
      await Promise.all([show({ gio: [0, 0, 0, 0, 'drift'] }), m.say(T.lost)]); await show({}); m.shot(null); m.freeze(false);

      // ================= 1. XẾP CẢNH: đi đúng cảnh nào, sân khấu diễn lại cảnh đó. Mức 3 tua ngược
      const ids = lv === 1 ? st.o1 : lv === 2 ? st.o2 : [4, 3, 2, 1, 0];
      await m.order({ key: `${key}-xep${lv}`, label: `Xếp ${ids.length} cảnh${lv === 3 ? ' ngược' : ''}: ${st.title.slice(18, -1)}`, items: ids.map((i, pos) => ({ html: sc[i].p, pos, i })), ask: lv === 3 ? T.o3 : T.o[lv - 1],
        explain: (o, pos) => [`Con chọn cảnh ${sc[o.i].s}.`, lv === 3 ? `Sau đó còn cảnh ${sc[ids[pos]].s}.` : `Trước đó còn cảnh ${sc[ids[pos]].s}.`], placed: o => watch(o.i, `Đúng rồi, ${sc[o.i].s}.`) }); await show({}); light();

      // ================= 2. AI LÀM GÌ (mức 1, 2); TRƯỚC HAY SAU (mức 3)
      if (lv < 3) {
        const bins = lv === 1 ? st.b1 : st.opts, own = st.acts.filter(a => bins.includes(a[0])); let items = lv === 1 ? own : G.shuffle(own); if (lv === 2) { const a = bins.map(b => items.find(i => i[0] === b)); items = [...a, items.find(i => !a.includes(i))]; }
        await m.sort({ key: `${key}-ai${lv}`, label: 'Ai làm gì trong chuyện', bins: bins.map(b => ({ id: b, html: one(WHO[b][1]), n: b })), items: items.map(a => ({ html: one(a[1]), bin: a[0], a })), ask: T.sort, show: it => it.a[2], explain: (it, b) => [`Con mang tới cho ${WHO[b.n][0]}.`, it.a[3]] });
      } else {
        await m.sort({ key: `${key}-truocsau`, label: `Trước hay sau cảnh: ${sc[2].s}`, bins: [{ id: 'a', html: '<span style="color:#ff7a2f">⬅</span><small>TRƯỚC</small>', color: '#ffb35c' }, { id: 'b', html: '<span style="color:#2f86e0">➡</span><small>SAU</small>', color: '#8fd3ff' }], items: [0, 1, 3, 4].map(i => ({ html: sc[i].p, bin: i < 2 ? 'a' : 'b', i })),
          ask: [...T.sort3, `Con nhớ lại cảnh ${sc[2].s} nhé.`], show: it => `${up(sc[it.i].s)}: trước hay sau lúc ${sc[2].s}?`, explain: it => [`${up(sc[2].s)} là cảnh ở giữa chuyện.`, it.bin === 'a' ? T.before : T.after] });
      } light();

      // ================= 3. VÌ SAO (mức 3: nếu … thì sao)
      { const q = G.shuffle(st.why[lv - 1])[0], os = q.o.map(([e, t, no], i) => { const d = G.el('div', 'CT-c', e.startsWith('<svg') ? e : one(e)); return { ok: i === 0, dom: d, t, no }; }), read = G.shuffle(os);
        await m.say(T.why); await m.choose({ key: `${key}-${q.k}`, label: q.q, options: os, ask: async () => { await m.say(q.q); for (const o of read) { pulse(o.dom); await m.say(o.t); } }, explain: o => [o.no, q.a], brief: () => q.a, after: () => q.a }); light(); }

      // ================= 4. ĐI ĐÓN DIỄN VIÊN: nơi xảy ra chuyện là một nơi thật trong phố
      await m.say(T.gone);
      if (lv === 1) await m.go(st.place, { say: goSay(st), icon: PLACE[st.place][1] });
      else await m.choose({ key: `${key}-noi${lv}`, label: st.where[lv - 1], options: Object.keys(PLACE).map(b => ({ ok: b === st.place, at: b, b, html: `${PLACE[b][1]}<small>${PLACE[b][0]}</small>` })), ask: async again => { if (!again) { m.shot({ x: at.x, z: at.z - 38, y: 0, yaw: 0, dist: 78, pitch: .8 }); await m.say(T.look); } await m.say(st.where[lv - 1]); if (!again) m.shot(null); }, explain: o => [`Con tới ${PLACE[o.b][0]} rồi.`, st.whereWhy] });
      light(); const pl = C.place(st.place); m.freeze(true); const real = make(st.real, pl.x + 2.4, 0, pl.z - 3, { shadow: true }); real.fx = 'cheer'; G.sfx('star'); m.shot({ x: pl.x + 1.4, z: pl.z - 1.6, y: 2, yaw: 0, dist: 11, pitch: .3 }); await m.tween(500, u => real.g.scale.setScalar(.1 + .9 * u)); await m.say(T.wow); await m.say(T.home); m.shot(null); m.freeze(false); real.fx = '';
      // bạn ấy đi theo đúng dấu chân bé
      let tail = [{ x: real.x, z: real.z }]; let was = 0; const fol = now => { const e = tail[tail.length - 1]; if (Math.hypot(P.x - e.x, P.z - e.z) > .4) tail.push({ x: P.x, z: P.z }); const g = real.g, far = Math.hypot(P.x - g.position.x, P.z - g.position.z); if (far > 40) { tail = [{ x: P.x, z: P.z }]; g.position.set(P.x + 2, .14, P.z + 1); } real.fx = ''; let step = Math.min(.1, now - (was || now)) * 10.5; was = now; while (step > 0 && tail.length > 1 && Math.hypot(P.x - g.position.x, P.z - g.position.z) > 3.4) { const a = tail[0], dx = a.x - g.position.x, dz = a.z - g.position.z, d = Math.hypot(dx, dz); if (d < .15) { tail.shift(); continue; } const s = Math.min(step, d); g.position.x += dx / d * s; g.position.z += dz / d * s; g.rotation.y = Math.atan2(dx, dz); step -= s; real.fx = 'walk'; } };
      W.ticks.add(fol); m.clean(() => W.ticks.delete(fol)); await m.go('home', { icon: '🎭' }); W.ticks.delete(fol);
      m.freeze(true); real.x = real.g.position.x; real.z = real.g.position.z; real.y0 = .14; real.fx = 'walk'; await show({}); await real.move(ST.x - 9.2, 0, ST.z + .6, 1300); real.g.rotation.y = .5; real.fx = ''; m.freeze(false);

      // ================= 5. NHẶT ĐỒ DIỄN
      const c3 = st.c3, w = k => [WHO[k][1], WHO[k][0]], yes = lv === 3 ? c3.okx || c3.ok.map(w) : G.shuffle(st.props).slice(0, lv === 1 ? 3 : 4), no = lv === 3 ? c3.no.map(w) : G.shuffle(NO).slice(0, lv === 1 ? 2 : 4);
      await m.collect({ key: `${key}-nhat${lv}`, label: lv === 3 ? c3.q : 'Nhặt thứ có trong chuyện', items: [...yes.map(a => ({ ok: true, a })), ...no.map(a => ({ ok: false, a }))].map(o => ({ ...o, html: one(o.a[0]) })), ask: lv === 3 ? c3.q : T.c, explain: o => lv === 3 ? [`Con nhặt ${o.a[1]}.`, c3.why] : `Trong chuyện không có ${o.a[1]}.`, after: T.got }); light();

      // ================= 6. TỰ DỰNG CẢNH trên sân khấu
      { const q = st.make[lv - 1], G3 = [['who', st.opts, WHO, '🐾'], ['thing', Object.keys(THING), THING, '🎁'], ['place', Object.keys(PLACE), PLACE, '🏠']].slice(0, lv === 1 ? 2 : 3).map(([k, l, D, ic]) => { let o = G.shuffle(l); return { k, l: o, D, ic, i: -1 }; }), goal = { who: q.who, thing: q.thing, place: st.place };
        const POS = { who: [-2, 0, .2, 0], thing: [.2, 0, 1.1, 0], place: [3.2, 0, -1.1, 0] }, cur = g => (g.i < 0 ? null : g.l[g.i]);
        const draw = () => { const f = {}; for (const g of G3) { const c = cur(g); if (c) f[g.k === 'thing' && c === 'khan' ? 'khanCuon' : c] = c === 'klong' ? [-3.2, 0, .1, -PI / 2] : POS[g.k]; if (g.pad) g.pad.card.innerHTML = `<small>${g.ic}</small>` + (c ? one(g.D[c][1]) : '❓'); } return show(f, 300); };
        const set = o => { G3.forEach(g => { g.i = o ? g.l.indexOf(o[g.k]) : -1; }); return draw(); };
        await m.make({ key: `${key}-dung${lv}`, label: [].concat(q.q).join(' '), build: a => { G3.forEach((g, i) => { g.pad = a.pad((i - (G3.length - 1) / 2) * 5.4, -1, '❓', () => { g.i = (g.i + 1) % 3; return draw(); }, { y: 1.1 }); }); draw(); }, okAt: [7.6, 3.6], shot: { y: 2.8, z: -2, dist: 20, pitch: .4 },
          check: () => { if (G3.some(g => g.i < 0)) return 'none'; const b = G3.find(g => cur(g) !== goal[g.k]); return b ? b.k + ':' + cur(b) : true; }, reset: () => { set(null); }, wrong: () => { set({ ...goal, who: st.opts.find(x => x !== goal.who) }); }, solve: async fast => { if (fast) return set(goal); for (const g of G3) { g.i = g.l.indexOf(goal[g.k]); await draw(); await m.nap(800); } },
          ask: [...[].concat(q.q), T.m], explain: r => { const [k, v] = r.split(':'); return k === 'none' ? T.none : k === 'who' ? [`Con đặt ${WHO[v][0]} lên sân khấu.`, q.w] : k === 'thing' ? `Cảnh này cần ${THING[goal.thing][0]} con nhé.` : `Cảnh này ở ${PLACE[goal.place][0]} con nhé.`; }, after: () => watch(q.sc, T.mDone) }); light(); }

      // ================= VỞ KỊCH: diễn lại, diễn viên thật lên chào, tặng quà
      m.freeze(true); m.shot(CLOSE); await m.say(T.show); for (const i of st.show) { await show(sc[i].f[0]); await m.nap(500); await show(sc[i].f[1]); await m.nap(900); }
      const row = [...new Set([...st.opts])].filter(k => k !== st.who); await show(Object.fromEntries(row.map((k, i) => [k, [i ? 4.5 : -4.5, 0, 0, 0, 'cheer']]))); real.fx = 'cheer'; await real.move(ST.x, ST.y, ST.z - .3, 900, 2.2); real.g.rotation.y = 0;
      for (let i = 0; i < 12; i++) m.prop(p => { p.ball(0, 0, 0, .2, ['#ffd23f', '#ff7aa2', '#7ad7f0', '#8fe07a'][i % 4], { seg: 6, flat: 1 }); }, ST.x - 5.5 + i, 5 + (i % 3) * .6, ST.z + 1.9, { shadow: false }).move(ST.x - 5.5 + i, .7, ST.z + 1.9, 2600 + (i % 4) * 500).catch(() => {});
      if (C.auto) C.tp(at.x + 2, at.z - 3.9); else await m.walk(at.x + 2, at.z - 3.9); C.pal.spot = { x: at.x - 2, z: at.z - 3.9 }; P.yaw = 0; m.carry({ build: st.gift }); m.shot({ ...CLOSE, z: ST.z + 1.6, dist: 14 }); await m.say(T.bow); await m.say(st.thanks);
    },
    lines: () => {
      const out = Object.values(T).flat(), add = (...a) => out.push(...a.flat());
      for (const k of KEYS) { const st = S[k], sc = st.scenes; add(st.title, st.thanks, goSay(st), st.where.filter(Boolean), st.whereWhy, st.c3.q, st.c3.why, sc.flatMap(s => s.t), st.acts.flatMap(a => [a[2], a[3]]), st.why.flat().flatMap(q => [q.q, q.a, ...q.o.flatMap(o => o.slice(1))]), st.make.flatMap(q => [q.q, q.w].flat()));
        sc.forEach(s => add(`Con chọn cảnh ${s.s}.`, `Sau đó còn cảnh ${s.s}.`, `Trước đó còn cảnh ${s.s}.`, `Đúng rồi, ${s.s}.`, `${up(s.s)}: trước hay sau lúc ${sc[2].s}?`)); add(`Con nhớ lại cảnh ${sc[2].s} nhé.`, `${up(sc[2].s)} là cảnh ở giữa chuyện.`); }
      Object.values(WHO).forEach(w => add(`Con mang tới cho ${w[0]}.`, `Con nhặt ${w[0]}.`, `Con đặt ${w[0]} lên sân khấu.`)); NO.forEach(n => add(`Trong chuyện không có ${n[1]}.`)); Object.values(THING).forEach(t => add(`Cảnh này cần ${t[0]} con nhé.`)); Object.values(PLACE).forEach(p => add(`Con tới ${p[0]} rồi.`, `Cảnh này ở ${p[0]} con nhé.`));
      return [...new Set(out)];
    },
  });
  CAST.ruaKhan = { v: { ...CAST.ruaThat.v, s: .82 } };
  CAST.khanCuon = { b(p) { for (let i = 0; i < 4; i++) p.ring(0, .14 + i * .2, 0, .55 - i * .07, .13, STRIPE[i % 2], { rx: PI / 2, seg: 16 }); for (let i = 0; i < 4; i++) p.box(.6 + i * .24, .04, .1, .26, .14, .4, STRIPE[i % 2]); } };
})();


// Truyện "Bản đồ kho báu", chặng 1: Chai thư trôi dạt. Con làm thuỷ thủ mới ở Bến Cảng, nghe và đọc VẦN để vớt phao, kéo cờ, quay tời, chở hàng, mở rương.
// Manh mối cuối chặng: cái thùng gỗ nấc "hức", bên cạnh có chiếc lông trắng. Không ai nói ra người trong thùng.
(function () {
  const C = G.CITY, KB = C.KB, PI = Math.PI, INK = '#2b2140', RED = '#ee4350', BLUE = '#2f7fd0', GOLD = '#ffd23f', CREAM = '#fffaf0', WOOD = '#b9774a', DARK = '#8a5a34', TEAL = '#2fb8ac';
  const pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), W = w => cap(w) + '.';

  // ---------- kho tiếng: tiếng -> hình (chỉ dùng hình mà bé miền Bắc gọi đúng một tên)
  const E = { cá: '🐟', gà: '🐔', lá: '🍃', nhà: '🏠', bà: '👵', bò: '🐄', thỏ: '🐰', chó: '🐶', nho: '🍇', sao: '⭐', táo: '🍎', cáo: '🦊', báo: '🐆', áo: '👕', xe: '🚗', voi: '🐘', mũ: '🧢', dê: '🐐', bé: '👶', tre: '🎋', mèo: '🐱', kẹo: '🍬',
    cua: '🦀', rùa: '🐢', dưa: '🍉', ngựa: '🐴', lửa: '🔥', cửa: '🚪', cây: '🌳', mây: '☁️', tay: '✋', váy: '👗', gấu: '🐻', trâu: '🐃', bóng: '🎈', sóng: '🌊', bánh: '🥐', tôm: '🦐', nai: '🦌', tai: '👂', chai: '🍾', bát: '🥣', hát: '🎤', cát: '🏖️', hoa: '🌸', bay: '✈️', bơ: '🥑', cầu: '🌉', ngô: '🌽', trống: '🥁' };
  const rime = w => KB.cut(w).rime, on = w => KB.onset(KB.cut(w).on), heard = r => (r === 'at' ? 'át' : r);
  const spell = w => cap(KB.spell(w).join(', ')) + '.';                       // "Mờ, eo, meo, huyền, mèo."
  const parts = w => cap(KB.spell(w).slice(0, -1).join(', ')) + '.';           // chừa tiếng cuối cho bé tự ghép

  // ---------- kho câu hỏi
  const COL = [                                                               // vớt phao
    [{ r: 'a', ok: ['cá', 'gà', 'lá', 'nhà'], no: ['bò', 'xe', 'voi', 'mũ'] }, { r: 'o', ok: ['bò', 'thỏ', 'chó', 'nho'], no: ['cá', 'xe', 'dê', 'cây'] }, { r: 'ao', ok: ['sao', 'táo', 'cáo', 'báo'], no: ['cá', 'voi', 'xe', 'bò'] }],
    [{ r: 'ua', ok: ['cua', 'rùa', 'vua', 'mua'], no: ['cá', 'dưa', 'mũ'] }, { r: 'ây', ok: ['cây', 'mây', 'dây', 'đầy'], no: ['tay', 'gấu', 'cá'] }, { r: 'ong', ok: ['bóng', 'vòng', 'sóng', 'võng'], no: ['bò', 'bàn', 'trống'] }, { r: 'anh', ok: ['bánh', 'chanh', 'tranh', 'cánh'], no: ['bàn', 'cá', 'mây'] }, { r: 'ay', ok: ['tay', 'máy', 'bay', 'váy'], no: ['cây', 'sao', 'mũ'] }],
    [{ r: 'ưa', ok: ['dưa', 'ngựa', 'lửa', 'cửa'], no: ['cua', 'rùa', 'sao', 'hoa'] }, { r: 'o', ok: ['bò', 'thỏ', 'chó', 'nho'], no: ['dê', 'tôm', 'voi', 'bóng'] }, { r: 'a', ok: ['cá', 'gà', 'lá', 'nhà'], no: ['hoa', 'sao', 'dưa', 'tay'] }, { r: 'ao', ok: ['sao', 'táo', 'cáo'], no: ['mèo', 'gấu', 'cá', 'tay'] }]];
  const FLAG1 = { tôm: 'c', cua: 'v', voi: 'd', dê: 'm', nai: 'b' }, FLAG2 = { rùa: 'eo', gấu: 'ong', mèo: 'ua', thỏ: 'ay', cáo: 'âu', ngựa: 'oi' };                             // tên tàu ngầm -> miếng cờ gây nhiễu
  const CHAIN = [['cá', 'cua', 'rùa', 'rổ', 'mèo'], ['bò', 'bay', 'tay', 'tôm', 'lá'], ['mũ', 'mèo', 'kẹo', 'kem', 'voi'], ['gà', 'gấu', 'trâu', 'tre', 'nho'], ['dê', 'dưa', 'ngựa', 'ngô', 'sao'], ['sao', 'sóng', 'bóng', 'bé', 'cây']];   // cho sẵn, cùng âm đầu, cùng vần, cùng âm đầu, thừa
  const ROW = [{ on: ['t', 'c', 'b'], r: ['áo'], ok: ['táo', 'cáo'] }, { on: ['g', 'b', 'nh'], r: ['à'], ok: ['gà', 'nhà'] }, { on: ['ch', 't', 'n'], r: ['ai'], ok: ['chai'] }, { on: ['b', 'c', 'h'], r: ['át'], ok: ['bát'] }];
  const GRID = [{ on: ['t', 'c', 'b'], r: ['áo', 'ay', 'ơ'], ok: ['táo', 'cáo', 'bơ'] }, { on: ['m', 'd', 'c'], r: ['ưa', 'ây', 'ơ'], ok: ['dưa', 'cây'] }, { on: ['b', 'g', 'nh'], r: ['à', 'ánh', 'ác'], ok: ['gà', 'nhà', 'bánh'] }, { on: ['x', 'tr', 'v'], r: ['e', 'ôi', 'ào'], ok: ['xe', 'tre'] }];   // mọi cặp ghép được đều là tiếng có nghĩa
  const RID = { táo: 'Quả gì tròn, đỏ, cắn giòn tan?', cáo: 'Con gì lông cam, đuôi to và xù?', bơ: 'Quả gì vỏ xanh, bên trong có một hạt to?', dưa: 'Quả gì to, vỏ xanh, ruột đỏ?', cây: 'Cái gì có rễ, có cành, có nhiều lá?', gà: 'Con gì gáy ò ó o?', nhà: 'Cái gì có mái, có cửa, để mình ở?', bánh: 'Cái gì thơm, nướng trong lò, để ăn?', xe: 'Cái gì có bánh tròn, chạy trên đường?', tre: 'Cây gì thân có đốt, măng mọc bên cạnh?' };
  const HOLD = { a: ['cá', 'gà', 'nhà', 'lá'], o: ['bò', 'thỏ', 'nho', 'chó'], ao: ['sao', 'táo', 'cáo'], eo: ['mèo', 'kẹo'], ua: ['cua', 'rùa'], ưa: ['dưa', 'ngựa', 'lửa', 'cửa'], ây: ['cây', 'mây'], ay: ['tay', 'váy'], âu: ['gấu', 'trâu'] }, OTHER = ['voi', 'tôm', 'xe', 'dê', 'mũ', 'tre'];
  const PAIR = [null, [['a', 'eo'], ['o', 'ây'], ['ao', 'ua'], ['âu', 'o'], ['ưa', 'ay'], ['a', 'âu']], [['ua', 'ưa'], ['ao', 'âu'], ['ay', 'ây'], ['ao', 'eo'], ['a', 'ưa']]];
  const TO = { cá: 'aqua', bò: 'farm', bánh: 'bakery', sóng: 'beach' };       // nơi nhận hàng -> khu
  const SAME = { a: ['đá', 'lá', 'quà'], o: ['nho', 'thỏ', 'cỏ'], anh: ['chanh', 'tranh', 'cánh'], ong: ['bóng', 'vòng', 'võng'] };
  const BOX1 = [['cua', 'voi', 'mèo'], ['mèo', 'sao', 'tôm'], ['sao', 'bò', 'cây'], ['gấu', 'xe', 'tôm'], ['rùa', 'gà', 'voi']];
  const BOX2 = [['cua', 'cá', 'vua'], ['bóng', 'bò', 'sóng'], ['cây', 'mây', 'cá'], ['dưa', 'mưa', 'dê'], ['bánh', 'bóng', 'cánh'], ['tôm', 'tay', 'tám']];
  const BOX3 = [['cá', false, 'lá', 'gà', 'mũ'], ['bò', false, 'nho', 'thỏ', 'xe'], ['cua', false, 'vua', 'rùa', 'lá'], ['trâu', false, 'cầu', 'gấu', 'nhà'], ['sao', false, 'táo', 'báo', 'cây'], ['dưa', true, 'ngựa', 'cửa', 'bò'], ['kẹo', true, 'mèo', 'treo', 'gà']];   // tiếng mẫu, tìm con vật?, đúng, sai điều hai, sai điều một

  // ---------- lời
  const P = {
    b1: 'Trong chai có lá thư của thuyền trưởng Mòng Biển!', b2: 'Ngày xưa, ông giấu một kho báu.', b3: 'Thư ghi: vớt phao, kéo cờ, rồi mở rương.', wave: 'Ào! Sóng đánh phao lên bờ rồi.', wave3: 'Phao dạt lên bờ rồi! Con gọi tên từng hình nhé.',
    colOk: 'Đủ phao rồi! Giờ mình gọi tàu ngầm nhé.', flag2: 'Âm đầu, rồi vần, rồi tới dấu nhé.', up: 'Ùng ục! Tàu ngầm nổi lên rồi!', chain: 'Con nối cờ thành dây để gọi tàu ngầm nhé.',
    make1: 'Con vào ô tròn để đổi chữ nhé.', make2: 'Con đổi chữ để ghép âm đầu với vần.', make3: 'Con đoán xem, rồi đổi chữ ghép tiếng đó.', made: 'Con vừa ghép ra tiếng này.', placeOther: 'Con đặt vào xe vần khác.', sortOk: 'Hàng gọn gàng rồi! Con giỏi quá!', three: 'Không phải hai vần đó thì vào xe vần khác.',
    ride: 'Con lên xe đi giao hàng nhé!', far1: 'Con mang thùng tới đúng nơi nhé.', far2: 'Nước làm trôi mất âm đầu trên thùng rồi.', far3: 'Con giao thùng tới nơi có cùng vần nhé.', selfRead: 'Con tự đọc tiếng trên thùng nhé.', thanks: 'Cám ơn con! Đúng thứ mình đang đợi.', key: 'Có người gửi chìa khoá này cho con đó.', back: 'Có chìa khoá rồi! Mình về bến cảng nhé.',
    box: 'Tàu ngầm vớt được mấy cái rương này!', box1: 'Con ghép tiếng trên chìa khoá, rồi tìm rương nhé.', notPet: 'Nhưng không phải tên con vật.', isPet: 'Và là tên một con vật.', here: 'Rương này ghi.', says: 'Thùng này ghi.', opened: 'Đúng món bác cần rồi!', open: 'Cạch! Đúng chìa rồi, rương mở ra kìa!',
    got: 'Mảnh bản đồ đầu tiên! Có vẽ con tàu.', way: 'Đường đỏ chạy ra ngoài, tới chỗ có cái lều.', hic: 'Hức!', who: 'Ơ, ai vừa nấc thế nhỉ?', clue: 'Chỉ có cái thùng, và một chiếc lông trắng.', keep: 'Con giữ chiếc lông làm manh mối nhé!', hat: 'Mũ thuỷ thủ này bác tặng con!',
  };
  const S = {
    col: r => `Con vớt mọi chiếc phao có vần ${r}.`,
    call: w => `Con ghép cờ thành tiếng ${w} để gọi tàu ngầm.`, isOn: a => `Con chọn âm ${a}.`, isRime: r => `Con chọn vần ${r}.`, isTone: t => `Con chọn dấu ${t}.`, wantOn: a => `Mình cần âm đầu ${a}.`, wantRime: r => `Mình cần vần ${r}.`, wantTone: t => `Mình cần dấu ${t}.`,
    c0: w => `Con tìm cờ cùng âm đầu với ${w}.`, c1: w => `Con tìm cờ cùng vần với ${w}.`, hasOn: a => `Có âm đầu là ${a}.`, has: r => `Có vần ${r}.`, on: w => [W(w), S.hasOn(on(w))], rm: w => [W(w), S.has(heard(rime(w)))],   // hai mẩu ghép lại: 'Cá.' 'Có vần a.'
    want: w => `Bác cần ${w}.`,
    hold: (a, b) => `Con xếp vào xe vần ${a} hoặc xe vần ${b} nhé.`, put: r => `Con đặt vào xe vần ${r}.`, left: r => `Thùng này chỉ còn vần ${r}.`, spots: l => `Hàng giao tới nơi có ${l.slice(0, -1).join(', ')} và ${l[l.length - 1]}.`, place: w => `Nơi này nhận thùng ghi ${w}.`,
    tag: w => `Chìa khoá ghi tiếng ${w}.`, like: w => `Rương cần tìm có cùng vần với ${w}.`, pet: w => `${cap(w)} là tên con vật mà.`, notp: w => `${cap(w)} không phải là con vật.`,
  };

  // ---------- hình vẽ
  const buoy = c => p => { p.disc(0, 0, 1.15, '#8fdcff', .04); p.cyl(0, .02, 0, .62, .42, c, { r2: .72, seg: 14 }); p.cyl(0, .4, 0, .72, .2, CREAM, { seg: 14 }); p.cone(0, .6, 0, .5, 1.05, c, { seg: 12 }); p.cyl(0, .9, 0, .33, .18, CREAM, { r2: .25, seg: 12 }); p.ball(0, 1.72, 0, .16, GOLD, { seg: 8 }); };
  const bottle = p => p.part(0, 0, 0, q => q.at(0, 0, 0, 0, a => { const g = '#5fc98d', o = { rz: -.95 }; a.cyl(-.75, 0, 0, .46, 1.2, g, { ...o, seg: 14 }); a.cyl(.22, .7, 0, .46, .42, '#7bdba4', { ...o, r2: .2, seg: 14 }); a.cyl(.55, .94, 0, .2, .55, '#7bdba4', { ...o, seg: 10 }); a.cyl(.98, 1.25, 0, .22, .3, '#d9a066', { ...o, seg: 10 }); a.box(-.42, .28, .3, .52, .8, .3, '#fff3cf', { ...o, flat: 1 }); a.ring(-.02, .53, 0, .45, .05, RED, { ry: PI / 2, seg: 14 }); }), (g, t) => { g.position.y = Math.sin(t * 2) * .13; g.rotation.z = Math.sin(t * 1.6) * .16; g.rotation.y = Math.sin(t * .7) * .3; });
  const fish = p => p.part(0, 0, 0, q => { q.ball(0, 0, 0, .3, '#ff9f43', { seg: 9, sz: .6, sy: .8 }); q.ball(.12, .06, .15, .07, INK, { seg: 5 }); q.cone(-.62, 0, 0, .24, .4, '#ff7a3d', { rz: -PI / 2, seg: 4, sz: .3 }); }, (g, t) => { const u = (t * .32) % 1, k = Math.min(1, u * 2.4); g.visible = u < .42; g.position.set(-1.3 + k * 2.6, Math.sin(k * PI) * 1.8 - .3, 0); g.rotation.z = (.5 - k) * 2.4; });
  const mast = p => {
    p.cyl(0, 0, 0, .75, .45, DARK, { seg: 12 }); p.cyl(0, .4, 0, .24, 10.6, WOOD, { seg: 10, r2: .15 }); p.cyl(-4.9, 8.75, 0, .13, 9.8, WOOD, { rz: -PI / 2, seg: 8 }); for (const s of [-1, 1]) p.ball(s * 4.95, 8.75, 0, .2, GOLD, { seg: 7 });
    p.cyl(0, 9.1, 0, .55, .7, '#c98a4b', { r2: .75, seg: 12 }); p.ball(0, 11.1, 0, .2, GOLD, { seg: 8 }); for (const s of [-1, 1]) p.box(s * 2.45, 8.75, -.05, .06, 5.1, .06, '#e9c98f', { rz: s * 2.03 }); for (let i = 0; i < 7; i++) p.box(0, 1.2 + i * 1.05, .02, .85, .09, .1, '#e9c98f');
    p.part(0, 10.3, 0, q => { for (let i = 0; i < 4; i++) q.box(.35 + i * .42, 0, 0, .44, .75 - i * .16, .06, i % 2 ? CREAM : RED); }, (g, t) => { g.rotation.y = Math.sin(t * 2.2) * .35; });
  };
  const flagP = (txt, bg, fg) => p => { p.part(0, 0, 0, q => { q.box(0, 0, 0, 2.05, 1.62, .07, bg, { flat: 1 }); q.sign(0, .06, .05, txt, { w: 1.95, h: 1.5, bg: /^\s*<svg/.test(txt) ? 'none' : bg, fg, board: false }); q.box(0, 1.58, 0, 2.2, .1, .14, DARK); }, (g, t) => { g.rotation.x = Math.sin(t * 2.6) * .07; g.rotation.z = Math.sin(t * 1.9) * .025; }); };
  const TSVG = t => `<svg viewBox="0 0 100 74"><circle cx="50" cy="${t === 'nặng' ? 28 : 50}" r="15" fill="none" stroke="#b79a5a" stroke-width="5" stroke-dasharray="7 6"/><g fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round">${{ huyền: '<path d="M32 8l24 17"/>', sắc: '<path d="M68 8L44 25"/>', hỏi: '<path d="M42 9q18-7 18 5-2 7-11 8v5"/>', ngã: '<path d="M28 22q10-16 22-7t22-7"/>', nặng: '<path d="M50 62v.1" stroke-width="14"/>' }[t]}</g></svg>`;
  // tàu ngầm có mặt cười, tên bằng hình bên hông
  const sub = pic => p => {
    const Y = '#ffc22e', O = '#ff8a3d'; p.ball(0, .95, 0, 1, Y, { seg: 18, sy: .95, sz: .95 }); p.cyl(-1.5, .95, 0, .95, 3, Y, { rz: -PI / 2, seg: 18 }); p.ball(-1.5, .95, 0, .95, Y, { seg: 16 }); p.ball(1.5, .95, 0, .95, Y, { seg: 16 }); p.cyl(-1.55, .95, 0, .99, .22, O, { rz: -PI / 2, seg: 18 }); p.cyl(1.15, .95, 0, .99, .22, O, { rz: -PI / 2, seg: 18 });
    p.soft(-.1, 1.75, 0, 1.5, .85, 1.1, O, { b: .25 }); p.cyl(.2, 2.5, 0, .09, .9, '#5b6478', { seg: 7 }); p.cyl(.15, 3.35, 0, .13, .45, '#5b6478', { rz: -PI / 2, seg: 8 }); p.ball(.62, 3.35, 0, .13, '#8fd9ff', { seg: 7 });
    p.cyl(-.2, .95, .88, .72, .14, CREAM, { rx: PI / 2, seg: 18 }); p.sign(-.2, .42, 1.04, pic, { w: 1.06, h: 1.06, bg: 'none', board: false });
    for (const z of [.55, .95]) { p.ball(1.85 + (z > .6 ? -.1 : .35), 1.3, z - .08, .24, '#ffffff', { seg: 10, flat: 1 }); p.ball(1.93 + (z > .6 ? -.1 : .35), 1.3, z + .1, .12, INK, { seg: 8 }); } for (let i = 0; i < 5; i++) p.ball(1.55 + i * .17, .72 - Math.sin(i / 4 * PI) * .13, .86 - i * .1, .06, '#a8434f', { seg: 5 });
    p.box(-2.55, .35, 0, .16, 1.25, .5, O); p.box(-2.55, .8, 0, .16, .3, 1.5, O); p.part(-2.75, .95, 0, q => { for (const a of [0, PI / 2]) q.box(0, -.55, 0, .08, 1.1, .24, '#5b6478', { rx: 0, ry: a }); q.box(0, -.12, -.55, .08, .24, 1.1, '#5b6478'); }, (g, t) => { g.rotation.x = t * 5; });
  };
  // cần cẩu gỗ có tay quay
  const derrick = p => { p.box(0, 0, 0, 2, .5, 1.7, '#5b6478'); p.box(0, .5, 0, .6, 7.4, .6, TEAL); for (const s of [-1, 1]) p.box(s * .72, .4, 0, .16, 2, .3, '#238f86', { rz: s * .4 }); p.box(-3.2, 7.2, 0, 7.4, .42, .5, TEAL); p.box(.2, 7.6, 0, .4, 1.4, .4, TEAL); p.box(-1.3, 7.55, 0, .12, 2.1, .12, '#5b6478', { rz: 1.05 }); for (let i = 0; i < 5; i++) p.box(-.9 - i * 1.25, 7.23, .02, .5, .38, .52, i % 2 ? CREAM : GOLD); p.box(1.25, 6.7, 0, 1.2, 1, 1, '#5b6478'); p.cyl(-5.4, 7.15, -.18, .4, .36, GOLD, { rx: PI / 2, seg: 12 }); p.sign(0, 1.5, .34, '⚓', { w: .9, h: .9, bg: 'none', board: false }); };
  const drum = c => p => { p.at(0, 0, 0, 0, q => { q.cyl(-.75, 0, 0, .72, 1.5, c, { rz: -PI / 2, seg: 16 }); for (const s of [-.85, .72]) q.cyl(s, 0, 0, .95, .14, WOOD, { rz: -PI / 2, seg: 16 }); for (let i = 0; i < 5; i++) q.cyl(-.62 + i * .27, 0, 0, .78, .1, '#f0dcae', { rz: -PI / 2, seg: 16 }); q.box(1.05, -.05, 0, .1, .9, .16, INK); q.cyl(1.05, .78, 0, .1, .5, RED, { rz: -PI / 2, seg: 8 }); }); };
  const stand = p => { for (const s of [-1, 1]) p.box(s * .95, 0, 0, .18, 1.1, .5, DARK); p.box(0, 0, 0, 2.3, .14, 1.3, DARK); };
  const box3 = (c, s = 1.7, o = {}) => p => { const h = s * .82; p.box(0, 0, 0, s, o.open ? h * .8 : h, s, c); if (o.open) p.box(0, h * .74, 0, s * .86, h * .08, s * .86, '#5a3a22'); for (const y of [0, h * .68]) for (const z of [-1, 1]) p.box(0, y, z * s / 2, s * 1.04, h * .15, .08, DARK); for (const x of [-1, 1]) for (const z of [-1, 1]) p.box(x * s * .47, 0, z * s * .48, .16, h * (o.open ? .82 : 1.01), .16, DARK); };
  const crane = c => p => { box3(c, 2.7)(p); p.box(0, 2.2, 0, 2.3, .16, .4, '#5b6478'); for (const s of [-1, 1]) p.box(s * 1, 2.3, 0, .06, 1.35, .06, INK, { rz: s * .82 }); p.ball(0, 3.2, 0, .2, GOLD, { seg: 8 }); p.box(0, 3.3, 0, .08, 1.75, .08, INK); };
  const eyes = (p, y, z, d = .2, r = .08) => { for (const s of [-1, 1]) p.ball(s * d, y, z, r, INK, { seg: 7 }); };
  const wheel4 = (p, x, z, r) => { for (const a of [-x, x]) for (const b of [-z, z]) p.cyl(a, r, b, r, .22, INK, { rx: PI / 2, seg: 12 }); };
  const THING = {                                                             // hàng nhảy ra khỏi thùng, mặt hướng nam
    táo: p => { p.ball(-.2, .75, 0, .72, '#ee4350', { seg: 14 }); p.ball(.25, .75, 0, .7, '#f25763', { seg: 14 }); p.cyl(0, 1.3, 0, .07, .45, DARK, { seg: 6, rz: -.2 }); p.ball(.35, 1.62, 0, .26, '#62bf55', { seg: 8, sy: .4, sz: .6, rz: .4 }); },
    cáo: p => { const c = '#ff8a3d'; p.ball(0, .6, 0, .6, c, { seg: 11 }); p.ball(0, .55, .32, .36, CREAM, { seg: 9 }); p.ball(0, 1.42, .1, .55, c, { seg: 12 }); p.ball(0, 1.27, .5, .24, CREAM, { seg: 8 }); p.ball(0, 1.36, .72, .08, INK, { seg: 6 }); eyes(p, 1.55, .58); for (const s of [-1, 1]) { p.cone(s * .36, 1.78, .05, .2, .5, c, { seg: 5, rz: -s * .2 }); p.ball(s * .3, .14, .45, .2, '#5b3322', { seg: 7 }); } p.ball(.75, .7, -.25, .3, c, { seg: 8, sy: 1.9, rz: -.3 }); p.ball(.95, 1.25, -.25, .2, '#ffffff', { seg: 7 }); },
    gà: p => { for (const s of [-1, 1]) p.cyl(s * .2, 0, 0, .06, .5, '#ff9a2e', { seg: 5 }); p.ball(0, .95, 0, .65, '#ffffff', { sz: 1.2, seg: 12 }); p.ball(0, 1.75, .4, .4, '#ffffff', { seg: 11 }); p.cone(0, 1.7, .74, .13, .35, '#ff9a2e', { seg: 6, rx: PI / 2 }); eyes(p, 1.84, .73, .17); for (let i = 0; i < 3; i++) p.ball(0, 2.18 - Math.abs(i - 1) * .07, .22 + i * .18, .15, RED, { seg: 6 }); p.ball(0, 1.46, .74, .1, RED, { seg: 6, sy: 1.4 }); for (const s of [-1, 1]) p.ball(s * .58, 1, -.05, .3, '#f0e6d6', { sz: 1.4, seg: 8 }); },
    nhà: p => { p.box(0, 0, 0, 1.6, 1.15, 1.3, '#ffe2b0'); p.roof(0, 1.15, 0, 2, .95, 1.6, RED); p.box(0, 0, .66, .45, .75, .06, '#3f8fd8'); for (const s of [-1, 1]) p.box(s * .52, .5, .66, .34, .36, .06, '#8fd9ff'); p.box(.5, 1.5, 0, .24, .75, .24, '#c9603f'); },
    chai: p => { p.cyl(0, 0, 0, .48, 1.15, '#4fb0f0', { seg: 14 }); p.cyl(0, 1.15, 0, .48, .4, '#4fb0f0', { r2: .2, seg: 14 }); p.cyl(0, 1.5, 0, .2, .4, '#7cc8f7', { seg: 10 }); p.cyl(0, 1.88, 0, .25, .18, RED, { seg: 10 }); p.cyl(0, .35, 0, .5, .5, CREAM, { seg: 14 }); },
    bát: p => { p.cyl(0, 0, 0, .42, .16, '#3f7fd0', { seg: 16 }); p.cyl(0, .14, 0, .45, .68, '#ffffff', { r2: 1.02, seg: 18 }); p.cyl(0, .55, 0, .88, .14, '#3f7fd0', { r2: .97, seg: 18 }); p.cyl(0, .78, 0, .92, .05, '#ffb54d', { seg: 18, flat: 1 }); for (const [x, z] of [[.3, .2], [-.35, 0], [.05, -.35]]) p.ball(x, .84, z, .13, '#62bf55', { seg: 6 }); },
    bơ: p => { p.ball(0, .72, -.1, .72, '#3f8a3a', { seg: 14, sy: 1.2 }); p.ball(0, 1.45, -.1, .42, '#3f8a3a', { seg: 11 }); p.ball(0, .72, .12, .62, '#e6ef8f', { seg: 14, sy: 1.22 }); p.ball(0, 1.4, .1, .36, '#e6ef8f', { seg: 10 }); p.ball(0, .66, .55, .32, '#8a5a34', { seg: 10 }); },
    dưa: p => { p.ball(0, .85, -.25, .85, '#3f9a4a', { seg: 16, sz: .95 }); for (let i = 0; i < 6; i++) p.ring(0, .85, -.25, .845, .045, '#24702f', { ry: i * PI / 6, seg: 18 }); p.cyl(0, .02, .75, 1, .22, '#3f9a4a', { rx: 0, seg: 18 }); p.cyl(0, .08, .75, .92, .2, '#eafbd0', { seg: 18 }); p.cyl(0, .1, .75, .84, .2, '#ff5468', { seg: 18, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * .5, .31, .75 + Math.sin(i * .9) * .5, .06, INK, { seg: 5 }); },
    cây: p => { p.cyl(0, 0, 0, .55, .6, '#e2804f', { r2: .72, seg: 12 }); p.cyl(0, .55, 0, .14, 1, DARK, { seg: 7 }); for (const [x, y, r] of [[0, 1.9, .65], [.48, 1.6, .42], [-.48, 1.65, .45]]) p.ball(x, y, 0, r, '#57b84a', { seg: 10 }); for (const [x, y] of [[.2, 2.1], [-.45, 1.75], [.5, 1.6]]) p.ball(x, y, .52, .11, '#ff7aa2', { seg: 6 }); },
    bánh: p => { for (let i = -3; i <= 3; i++) p.ball(i * .3, .5 - Math.abs(i) * .05, Math.abs(i) * .1, .48 - Math.abs(i) * .08, i % 2 ? '#e09a45' : '#f0b45c', { seg: 9, sy: .95 }); p.cyl(0, 0, .05, 1.35, .08, '#ffffff', { seg: 20 }); },
    xe: p => { p.soft(0, .3, 0, 2.1, .65, 1.1, RED, { b: .2 }); p.soft(-.1, .85, 0, 1.2, .6, 1, '#ff7a83', { b: .18 }); p.box(-.1, .95, .5, .95, .38, .05, '#bfeaff'); p.ball(1.05, .62, .32, .12, '#fff3b0', { seg: 7 }); wheel4(p, .65, .5, .3); },
    tre: p => { for (const [x, h, r] of [[-.45, 2, -.08], [0, 2.4, 0], [.45, 1.8, .1]]) for (let i = 0; i < 4; i++) { p.cyl(x + r * i * -.8, i * h / 4, 0, .15, h / 4 - .04, '#7cc35a', { seg: 8 }); p.cyl(x + r * i * -.8, i * h / 4, 0, .18, .07, '#4f9a3c', { seg: 8 }); } for (const [x, y, s] of [[-.8, 1.6, 1], [.35, 2.2, -1], [.85, 1.5, -1], [-.3, 2.3, 1]]) p.ball(x, y, .1, .38, '#4fae4a', { seg: 7, sy: .25, sz: .4, rz: s * .5 }); p.cone(.85, 0, .3, .2, .6, '#c98a4b', { seg: 7 }); },
  };
  const key = p => { const g = GOLD; p.ring(0, 1.2, 0, .38, .12, g, { seg: 16 }); p.box(0, -.1, 0, .2, 1, .16, g); p.box(.22, -.05, 0, .32, .16, .14, g); p.box(.2, .22, 0, .26, .14, .14, g); p.ball(0, 1.2, 0, .16, RED, { seg: 8 }); };
  const cart = c => p => p.at(0, 0, -2.1, 0, q => { box3(c, 2.4, { open: true })(q); wheel4(q, .9, 1.25, .3); });
  const sailor = p => { p.cyl(0, 0, 0, .56, .3, '#ffffff', { seg: 18, r2: .62 }); p.cyl(0, .02, 0, .6, .13, '#2f62b5', { seg: 18 }); p.cyl(0, .26, 0, .74, .16, '#ffffff', { seg: 18, r2: .66 }); p.ball(0, .42, 0, .16, RED, { seg: 8 }); p.box(-.12, -.42, -.58, .16, .5, .04, '#2f62b5', { rz: -.15 }); p.box(.12, -.42, -.58, .16, .5, .04, '#2f62b5', { rz: .15 }); p.ball(0, .12, .6, .12, GOLD, { seg: 7, sz: .4 }); };

  // xe chở hàng của bến cảng: thùng sau hở, để thấy có "ai" đi nhờ. Chỉ gọi ra trong chặng này
  C.car({ id: 'xecang', name: 'Xe bến cảng', icon: '🛻', speed: 17, seat: [-.4, .85, .55], seat2: [.45, .85, .5],
    build(p, wh) {
      const xanh = '#3f8fd8'; p.box(0, .48, 0, 1.9, .24, 4.4, '#5b6478'); p.soft(0, .6, 1.55, 2.2, .8, 1.35, xanh, { b: .2 }); p.box(0, 1.35, .98, 1.95, .6, .1, '#bfefff', { rx: -.25 }); p.soft(0, .7, .45, 2.1, .35, 1.1, '#7a4b2f', { b: .1 }); p.box(0, .95, -.08, 2.15, .65, .14, xanh);
      p.box(0, .7, -1.2, 2.2, .14, 2.1, '#c98a4b'); for (const s of [-1, 1]) { for (const y of [.86, 1.16]) p.box(s * 1.08, y, -1.2, .1, .2, 2.1, '#d9a066'); p.ball(s * .74, 1.02, 2.18, .2, '#fffbe0', { seg: 9 }); p.box(s * .8, .62, -2.24, .34, .18, .08, '#ff4d5e'); wh(s * 1.05, 1.4, .5, CREAM); wh(s * 1.05, -1.4, .5, CREAM); }
      p.box(0, .86, -2.2, 2.2, .2, .1, '#d9a066'); p.soft(0, .42, 2.24, 2.2, .28, .26, CREAM, { b: .1 }); p.box(0, .9, 2.22, .8, .1, .06, '#5b6478'); p.sign(0, .62, -2.31, 'BẾN CẢNG', { w: 1.1, h: .34, bg: CREAM, board: false });
      p.at(.55, .84, -.65, .2, q => { q.box(0, 0, 0, .85, .7, .8, '#ff9f43'); q.box(0, .1, .42, .88, .1, .05, DARK); q.box(0, .5, .42, .88, .1, .05, DARK); }); p.at(.62, .84, -1.6, -.15, q => { q.box(0, 0, 0, .7, .55, .7, TEAL); q.box(0, .2, .37, .72, .1, .05, DARK); });
    } });

  // ---------- chữ trên nhãn
  const pic = (w, big = 76) => `<span style="font-size:${big}px;line-height:1.05">${E[w]}</span>`, two = (w, big = 54) => `<b style="font-size:${big}px;line-height:1.1">${KB.two(w)}</b>`, txt = (w, big = 58) => `<b style="font-size:${big}px;line-height:1.1">${w}</b>`, both = w => pic(w, 62) + two(w, 46), span = (h, c) => `<span style="color:${c}">${h}</span>`;
  const toneMini = t => TSVG(t).replace('<svg', '<svg width="120" height="89" style="width:120px;height:89px"');

  C.mission({ id: 'khobau1', kid: 'bum', area: 'tv', skill: 'tv.van', title: 'Chai thư trôi dạt', icon: '🍾', giver: 'nport', total: [5, 6, 6],
    story: h => [`Cạp cạp! ${h} ơi, bác cần một thuỷ thủ mới!`, 'Có cái chai lạ trôi vào bến kìa!'],
    end: 'Giỏi lắm, thuỷ thủ! Lần sau mình đi tìm nơi có lều nhé!',
    steps: async (m, lv) => {
      const B = C.blocks.port, X = B.x, Z = B.z, me = C.who('nport'), PL = C.player, still = !C.auto || C.auto === 'walk';
      m.clean(() => { const h = me.home; if (h) { me.x = h.x; me.z = h.z; me.yaw = h.yaw; } });
      // chạm trúng nhãn nào thì tới trạm đó (khung lấy trạm ĐẦU TIÊN trong vòng 95 điểm ảnh, mà phao hàng sau và hàng trước sát nhau). Ở việc quay tời, đang đứng trên ô mà chạm lại thì quay tiếp
      const fg = { x: 0, y: 0 }, press = e => { fg.x = e.clientX; fg.y = e.clientY; }; C.el.addEventListener('pointerdown', press, true); m.clean(() => C.el.removeEventListener('pointerdown', press, true));
      const under = () => { let best = null, bd = 46; for (const s of C.W.pads) if (!s.off && !s.lab.hide) { const r = s.card.getBoundingClientRect(), v = new window.THREE.Vector3(s.x, .2, s.z).project(C.cam), d = Math.min(Math.hypot(Math.max(r.left - fg.x, 0, fg.x - r.right), Math.max(r.top - fg.y, 0, fg.y - r.bottom)), v.z < 1 ? Math.hypot((v.x + 1) * innerWidth / 2 - fg.x, (1 - v.y) * innerHeight / 2 - fg.y) : 1e4); if (d < bd) { bd = d; best = s; } } return best; };
      const aimTap = () => { for (const h of C.W.taps || []) if (!h.kb) { h.kb = 1; const s = C.W.pads.find(q => !q.off && q.x === h.x && q.z === h.z), go = h.fn; Object.defineProperty(h, 'px', { get: () => (under() === s ? 1e5 : 0) }); h.fn = () => { if (s && s.fn && s.armed && Math.hypot(PL.x - s.x, PL.z - s.z) < s.r * .8) { C.jump(); s.armed = false; } else go(); }; } }; C.W.ticks.add(aimTap); m.clean(() => C.W.ticks.delete(aimTap));
      const duck = (x, z) => m.npcTo('nport', X + x, Z + z, 8), later = p => { p.catch(() => {}); };
      // cảnh dựng: đợi mọi người vào chỗ, quá 5 giây thì đặt thẳng vào chỗ (bé và nhân vật đứng sát nhau có thể đẩy nhau mãi không tới)
      const pose = async (px, pz, dx, dz, more) => { if (more) later(more); await m.guard(Promise.race([Promise.all([m.walk(X + px, Z + pz), duck(dx, dz)]), new Promise(ok => setTimeout(ok, 5000))])); if (more) await more; me.to = null; me.x = X + dx; me.z = Z + dz; if (Math.hypot(PL.x - X - px, PL.z - Z - pz) > 1) { C.halt(); PL.x = X + px; PL.z = Z + pz; } };

      // ---- thùng gỗ lẽo đẽo: mỗi việc xong lại thấy nó ở chỗ khác
      const bar = KB.barrel(m, X + 5.2, Z - 1.9), HIDE = [[-9.6, -1.4], [-1.4, -2.2], [5.4, -2.3], [-9.6, -1.4], [-1.4, -2.2]]; let hid = 0, onCar = false;
      const setBar = (x, z, ry = 0) => { onCar = false; bar.x = bar.r.x = x; bar.z = bar.r.z = z; bar.g.scale.setScalar(1); bar.g.position.set(x, .14, z); bar.face(ry); };
      const sneak = () => { const [x, z] = HIDE[hid++ % HIDE.length]; later(bar.walk(X + x, Z + z, 6).then(() => bar.face(0))); };
      const hitch = () => { if (!onCar || !PL.car) return; const s = Math.sin(PL.yaw), c = Math.cos(PL.yaw), dx = -.45, dz = -1.35; bar.g.scale.setScalar(.62); bar.g.position.set(PL.x + s * dz + c * dx, .98, PL.z + c * dz - s * dx); bar.g.rotation.y = PL.yaw + PI; }; C.W.ticks.add(hitch); m.clean(() => C.W.ticks.delete(hitch));

      m.prop(mast, X - 5.6, 0, Z - 1.3); m.prop(derrick, X + 8, 0, Z - 1.5, { sr: 1.6 }); m.prop(fish, X - 9, 0, Z - 5.3, { shadow: false });

      // ===== mở truyện: chai thư dập dềnh bên cầu tàu
      m.freeze(true); const bot = m.prop(bottle, X + 1.6, .1, Z - 5.3, { shadow: false, s: 1.15 }); C.pal.spot = { x: X - .9, z: Z - .8 };
      m.shot({ x: X + 1.8, z: Z - 3.6, y: 1.5, yaw: 0, dist: 12, pitch: .36 }); later(duck(3.9, -.8)); await m.walk(X + 1.2, Z - 1.9); PL.yaw = PI;
      await bot.move(X + 1.2, 2.7, Z - 2.1, 1000, 2.4); G.sfx('star'); const let1 = KB.note(m, `🛟 vớt phao<br>🚩 kéo cờ<br>🔑 mở rương`, { x: X + 5.4, y: 2.7, z: Z - 2 }, { size: 38, max: .92 }); let1.el.style.textAlign = 'left'; let1.el.style.background = 'linear-gradient(160deg,#f6dfae 60%,#cfe3e0)';
      await m.say([P.b1, P.b2, P.b3]); let1.remove(); bot.remove(); C.pal.spot = null; later(duck(13, 4)); m.shot(null); m.freeze(false);

      // ===== 1. vớt phao đúng vần. Phao vớt được bơi ra nước, quây chỗ cho tàu ngầm nổi lên
      const SEA = [[-.4, -5.4], [6.2, -4.9], [-7.4, -5.2], [7.6, -5.1]], BC = [RED, '#ff9f43', TEAL, '#9a7be0', '#3f8fd8']; let sea = 0;
      const doCollect = async () => {
        let told = ''; const q = one(COL[lv - 1]), ok = pick(q.ok, 3), no = pick(q.no, lv === 3 ? 3 : 2), face = w => (lv === 1 ? `<div style="display:flex;align-items:center;gap:8px">${pic(w, 50)}${two(w, 46)}</div>` : lv === 2 ? txt(w, 54) : pic(w, 64));
        const at = (lv === 3 ? [[-8.6, -5], [-2.9, -5.6], [2.9, -5.6], [8.6, -5], [-5.7, 1.8], [5.7, 1.8]] : [[-7.8, -5], [0, -5.6], [7.8, -5], [-3.9, 1.6], [3.9, 1.6]]).map(([a, b]) => ({ x: X + a, z: Z + 8 + b }));
        await m.collect({ key: `phao-${lv}-${q.r}`, label: `Vớt phao có vần ${q.r}`, spots: at, items: [...ok, ...no].map((w, i) => ({ ok: ok.includes(w), w, html: face(w), build: buoy(BC[i % 5]), y: 2.5 })),
          ask: again => m.say([...(again ? [] : [lv === 3 ? P.wave3 : P.wave]), S.col(q.r)]), explain: o => { told = o.w; return m.say([spell(o.w), S.has(rime(o.w)), S.wantRime(q.r)]); }, brief: o => (told === o.w ? m.nap(100) : m.say(S.rm(o.w))),
          found: async o => { const s = m._last, [a, b] = SEA[sea++], p = m.prop(buoy(BC[sea % 5]), s.x, 0, s.z, { shadow: false }); later(p.move(X + a, .1, Z + b, 1100, 5)); await m.say(W(o.w)); }, after: P.colOk });
      };

      // ===== 2. kéo cờ hiệu gọi tàu ngầm. Mức 3: dây cờ nối nhau bằng âm đầu, rồi bằng vần
      let boat = null, seen = null;   // seen: miếng vừa giảng xong, chọn lại đúng miếng đó thì khỏi giảng lần nữa
      const flags = [], hoist = (k, n, txt3, bg, fg) => { const x = X - 5.6 + (k - (n - 1) / 2) * 2.35, f = m.prop(flagP(txt3, bg, fg), x, .6, Z - .95, { shadow: false }); flags.push(f); return f.move(x, 6.95, Z - .95, 900); };
      const rise = async name => { m.freeze(true); C.pal.spot = { x: X - 3.4, z: Z + .6 }; later(m.walk(X - 1.4, Z + .4)); m.shot({ x: X + 1.6, z: Z - 3, y: 2.6, yaw: 0, dist: 15, pitch: .3 }); boat = m.prop(sub(E[name] || '⭐'), X + 2.7, -4.2, Z - 5.5, { shadow: false }); const bub = [0, 1, 2, 3].map(i => m.prop(p => p.ball(0, 0, 0, .3 + i * .06, '#e6f8ff', { seg: 8, flat: 1 }), X + 1 + i * 1.1, 0, Z - 5.2 + (i % 2) * .5, { shadow: false })); G.sfx('pop'); await m.nap(500); later(m.say(P.up)); await Promise.all([boat.move(X + 2.7, -.1, Z - 5.5, 1500), ...bub.map((b, i) => b.move(b.x, 1.8 + i * .5, b.z, 1200))]); bub.forEach(b => b.remove()); G.sfx('star'); await m.nap(1600); m.shot(null); C.pal.spot = null; m.freeze(false); const t0 = C.now, k = t => { boat.g.position.y = .04 + Math.sin((t - t0) * 1.4) * .1; boat.g.rotation.z = Math.sin(t * .9) * .02; }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); };
      const FS = { z: -2.2, y: 3.9, dist: 22, pitch: .36 }, fshot = { x: X, z: Z + 8 + FS.z, y: FS.y, dist: FS.dist, pitch: FS.pitch };
      const doFlag = async () => {
        const w = one(Object.keys(lv === 1 ? FLAG1 : FLAG2)), c = KB.cut(w), need = [['on', c.on], ['rime', c.rime], ...(c.tone ? [['tone', c.tone]] : [])], bad = lv === 1 ? ['on', FLAG1[w]] : ['rime', FLAG2[w]];
        const face = ([k, v]) => (k === 'tone' ? toneMini(v) : span(v, k === 'on' ? BLUE : RED)), chose = ([k, v]) => (k === 'on' ? S.isOn(KB.onset(v)) : k === 'rime' ? S.isRime(v) : S.isTone(v)), want = ([k, v]) => (k === 'on' ? S.wantOn(KB.onset(v)) : k === 'rime' ? S.wantRime(v) : S.wantTone(v));
        const nt = KB.note(m, `<span style="font-size:96px;line-height:1">${E[w]}</span>`, { x: X + 4.4, y: 6, z: Z - .5 });
        await m.order({ key: 'co-' + w, label: 'Kéo cờ ghép tiếng ' + w, shot: fshot, gap: need.length > 2 ? 5.3 : 6.4, items: [...need.map((v, i) => ({ pos: i, v, html: face(v) })), { v: bad, html: face(bad) }].map(o => ({ y: 2.1, ...o })),
          ask: again => m.say(lv === 1 ? [S.call(w), parts(w)] : [S.call(w), ...(again ? [parts(w)] : [P.flag2])]), reask: [], explain: (o, i) => { seen = o; return m.say([chose(o.v), want(need[i])]); }, brief: o => (seen === o ? m.nap(100) : m.say(chose(o.v))),
          placed: async (o, i) => { const [k, v] = o.v; later(hoist(i, need.length, k === 'tone' ? TSVG(v) : v, k === 'on' ? '#dff0ff' : k === 'rime' ? '#ffe3e6' : '#fff3c4', k === 'on' ? BLUE : RED)); await m.say(k === 'on' ? cap(KB.onset(v)) + '.' : cap(v) + '.'); }, after: () => m.say(spell(w)) });
        nt.remove(); await rise(w);
      };
      const doChain = async () => {
        const [a, b, c, d, no] = one(CHAIN), L = [a, b, c, d]; let k = 0; const face = w => (E[w] ? pic(w, 54) : '') + txt(w, 50), bg = ['#fff3c4', '#dff0ff', '#ffe3e6', '#dff0ff'];
        const nt = KB.note(m, '', { x: X + 4.6, y: 6.2, z: Z - .5 }, { size: 40 }), step = () => nt.set(k > 2 ? '⚓' : `${txt(L[k], 56)}<br>${k % 2 ? 'cùng ' + span('vần', RED) : 'cùng ' + span('âm đầu', BLUE)}`), say = () => (k % 2 ? S.c1 : S.c0)(L[k]); step(); later(hoist(0, 4, a, bg[0], INK));
        await m.order({ key: 'day-' + a, label: `Dây cờ: ${L.join(', ')}`, shot: fshot, gap: 5.3, items: [b, c, d].map((w, i) => ({ pos: i, w })).concat({ w: no }).map(o => ({ y: 2.1, html: face(o.w), ...o })),
          ask: again => m.say([...(again ? [] : [P.chain]), say()]), explain: (o, i) => { seen = o; return m.say([...(i % 2 ? S.rm : S.on)(o.w), i % 2 ? S.wantRime(rime(L[i])) : S.wantOn(on(L[i]))]); }, reask: [], brief: (o, i) => (seen === o ? m.nap(100) : m.say(i % 2 ? S.rm(o.w) : S.on(o.w))),
          placed: async (o, i) => { later(hoist(i + 1, 4, o.w, bg[i + 1], INK)); k = i + 1; step(); if (k < 3) await m.say(say()); } });
        nt.remove(); await rise('⭐');
      };

      // ===== 3. quay tời: tang trống xanh là âm đầu, tang trống đỏ là vần. Đổi một âm là thùng hàng thành món khác
      const doCrane = async () => {
        const g = one(lv === 1 ? ROW : GRID), t = one(g.ok), all = g.on.flatMap((o, i) => g.r.map((r, j) => ({ w: o + r, i, j }))), T = all.find(x => x.w === t), begin = [(T.i + 1) % 3, lv === 1 ? 0 : (T.j + 1) % 3]; let st = begin.slice(), box = null, lab = null, tag = null, api = null, out = null, junk = [], dr = [], pads = [];
        const word = () => g.on[st[0]] + g.r[st[1]], CX = 2.6, face = i => span(i ? g.r[st[1]] : g.on[st[0]], i ? RED : BLUE);
        const draw = () => { tag.innerHTML = lv === 1 ? pic(word(), 74) + two(word(), 52) : two(word(), 78); pads.forEach((p, i) => { p.card.innerHTML = face(i) + '<small>🔄</small>'; }); };
        const turn = async i => { const a = dr[i].g, r0 = a.rotation.x; later(m.tween(350, u => { a.rotation.x = r0 + u * PI * .67; })); later(m.tween(350, u => { box.g.position.y = 2.2 + Math.sin(u * PI) * .45; box.g.rotation.y = u * PI * 2; })); st[i] = (st[i] + 1) % (i ? g.r : g.on).length; draw(); G.sfx('pop'); await m.nap(200); };
        const nt = KB.note(m, lv === 3 ? '❓' : pic(t, 92), { x: X - 5.6, y: 3.2, z: Z - .2 }, { size: 80 });
        const need = () => (lv === 1 ? [S.want(t), P.make1] : lv === 2 ? [S.want(t), P.make2] : [RID[t], P.make3]);
        await m.make({ key: `toi-${lv}-${t}`, label: `Quay tời ghép tiếng ${t}`, shot: { x: .4, z: -1.8, y: 3.1, dist: 22, pitch: .4 }, okAt: [9.2, 4.6],
          build(k) { api = k; box = k.prop(crane('#ffb04d'), CX, 2.06, -8.4, { shadow: false }); tag = G.el('div', '', ''); tag.style.cssText = `display:flex;align-items:center;gap:10px;background:${CREAM};border:6px solid ${INK};border-radius:18px;padding:2px 16px;white-space:nowrap;color:${INK}`; lab = m.label(tag, () => ({ x: X + CX, y: box.g.position.y + .45, z: Z + .95 }), { far: 300, ref: 26, min: .8, max: 1 });
            const xs = lv === 1 ? [0] : [-4, 4]; dr = xs.map((x, i) => { junk.push(k.prop(stand, x, 0, -5)); return k.prop(drum(i ? '#ff8d96' : '#7db9ee'), x, 1.1, -5, { shadow: false }); }); pads = xs.map((x, i) => k.pad(x, -2.4, ' ', async () => { await turn(i); await m.say(lv === 1 ? cap(word()) + '.' : cap(i ? g.r[st[1]] : KB.onset(g.on[st[0]])) + '.'); }, { y: 1.15, r: 1.6 })); draw(); },
          check: () => word() === t || word(), reset() { st = begin.slice(); draw(); }, wrong() { st = begin.slice(); draw(); },
          async solve(fast) { if (fast) { st = [T.i, T.j]; draw(); return; } while (st[0] !== T.i) { await turn(0); await m.nap(500); } while (st[1] !== T.j) { await turn(1); await m.nap(500); } },
          ask: () => m.say(need()), explain: w => m.say([P.made, W(w), S.want(t), spell(t)]), brief: () => m.nap(100),
          after: async () => { pads.forEach(p => { p.lab.hide = true; }); nt.remove(); m.shot({ x: X + CX - .4, z: Z + .5, y: 2.6, yaw: 0, dist: 12, pitch: .3 }); await box.move(box.x, .02, box.z, 700); lab.remove(); G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .5); box.remove(); const bx = m.prop(box3('#ffb04d', 2.7, { open: true }), X + CX, 0, Z - .4); out = m.prop(THING[t], X + CX, 1, Z - .4, { s: 1.15, shadow: false }); await Promise.all([out.move(X + CX, 1.9, Z - .3, 700, 1.6), m.say([W(t), P.opened])]); m.tween(900, u => { out.g.rotation.y = u * PI * 2; }).catch(() => {}); await m.nap(900); [...dr, ...junk, bx, out].forEach(q => q.remove()); m.prop(box3('#ffb04d', 2, { open: true }), X + 11.4, 0, Z - 1.3); m.prop(THING[t], X + 11.4, 1.1, Z - 1.3, { shadow: false }); } });
        nt.remove();
      };

      // ===== xếp hàng lên hai (ba) xe kéo theo vần. Mức 3 có khoang "vần khác"
      const doSort = async () => {
        const [a, b] = one(PAIR[lv - 1]), bins = [{ id: a, r: a }, { id: b, r: b }, ...(lv === 3 ? [{ id: 'khac' }] : [])], cc = ['#ff9f43', '#6cb8ff', '#b7a0ef'], ws = lv === 3 ? [one(HOLD[a]), one(HOLD[b]), one(OTHER)] : [...pick(HOLD[a], 1), ...pick(HOLD[b], 1), one([...HOLD[a], ...HOLD[b]])];
        if (lv === 2 && ws[2] === ws[0] || ws[2] === ws[1]) ws[2] = [...HOLD[a], ...HOLD[b]].find(w => w !== ws[0] && w !== ws[1]);
        await m.sort({ key: `khoang-${lv}-${[a, b].sort().join('-')}`, label: `Xếp hàng theo vần ${a}, ${b}` + (lv === 3 ? ', vần khác' : ''), gap: 7.2, shot: { y: 3, dist: 21 }, bins: bins.map((x, i) => ({ ...x, color: cc[i], build: cart(cc[i]), y: 4.3, html: x.r ? `<b style="font-size:62px;color:${RED}">${x.r}</b>` : '<b style="font-size:40px">vần<br>khác</b>' })),
          items: ws.map(w => ({ w, bin: bins.some(x => x.r === rime(w)) ? rime(w) : 'khac', html: pic(w, 74) })), ask: again => m.say([S.hold(a, b), ...(lv === 3 && !again ? [P.three] : [])]), show: it => m.say(W(it.w)), explain: (it, o) => m.say(bins.some(x => x.r === rime(it.w)) ? [W(it.w), S.put(rime(it.w))] : [...S.rm(it.w), P.placeOther]), reask: [], brief: it => m.say(spell(it.w)),
          placed: async (it, k) => { const i = bins.findIndex(x => x.id === it.bin); k.bins[i].insertAdjacentHTML('beforeend', `<span style="font-size:54px;line-height:1">${E[it.w]}</span>`); await m.nap(500); }, after: P.sortOk });
      };

      // ===== 4. lái xe chở hàng tới khu gần đó, theo tiếng (mức 1), theo vần còn sót (mức 2), theo tiếng cùng vần (mức 3)
      const doFar = async () => {
        const TK = Object.keys(TO), some = pick(TK, lv === 1 ? 2 : 3), ws = TK.filter(w => some.includes(w)), go = pick(ws, lv === 1 ? 1 : 2), it3 = {}; for (const w of go) it3[w] = lv === 3 ? one(SAME[rime(w)]) : w;
        setBar(X + 11.8, Z + 14); await m.ride('xecang', { say: P.ride, at: { x: X + 7.5, z: Z + 12 } }); onCar = true; bar.peek = true; let n = 0, again = false;
        const word = it => (lv === 1 ? two(it.t, 60) : lv === 2 ? `<span style="opacity:.3">💧</span><b style="font-size:60px;color:${RED}">${rime(it.t)}</b>` : txt(it.t, 58));
        await m.sort({ key: `cho-${lv}-${go.join('-')}`, label: `Chở hàng: ${go.map(w => it3[w]).join(', ')}`, bins: ws.map(w => ({ id: w, w, at: TO[w], y: 5.9, html: lv === 3 ? pic(w, 92) : both(w) })), items: go.map(w => { const t = it3[w]; return { bin: w, t, build: box3('#ffb04d', 1.5), html: word({ t }) }; }),
          ask: async a => { again = a; if (!a) { const all = m.say(S.spots(ws)); later(all); for (const w of ws) { const b = C.blocks[TO[w]]; m.shot({ x: b.x, z: b.z + 1, y: 4, yaw: 0, dist: 34, pitch: .45 }); await m.nap(1300); } await all; } m.shot(null); await m.say(lv === 1 ? P.far1 : lv === 2 ? P.far2 : P.far3); },
          show: async it => { await m.say(lv === 1 ? parts(it.t) : lv === 2 ? S.left(rime(it.t)) : again || n ? [P.says, W(it.t)] : P.selfRead); again = false; }, explain: (it, o) => m.say([S.place(o.w), ...(lv === 2 ? [S.left(rime(it.t))] : lv === 3 ? S.rm(it.t) : [spell(it.t)])]), brief: it => m.say(lv === 1 ? spell(it.t) : S.rm(it.bin)),
          placed: async it => {
            const b = C.blocks[TO[it.bin]], who = C.W.npcs.find(k => k.def.block === b.id), fin = ++n === go.length; m.prop(box3('#ffb04d', 1.9, { open: true }), b.x - 5.6, 0, b.z + 6.4); const e = m.label(pic(it.bin, 90), { x: b.x - 5.6, y: 1.7, z: b.z + 6.4 }, { far: 90, ref: 16 });
            m.shot({ x: b.x - 1.8, z: b.z + 7.6, y: 2.9, yaw: 0, dist: 15, pitch: .34 }); if (who) { const h = who.home; m.clean(() => { if (h) { who.x = h.x; who.z = h.z; who.yaw = h.yaw; } }); await m.npcTo(who.id, b.x - 8.2, b.z + 7.6, 10); who.anim = 'cheer'; }
            await m.say(P.thanks, who && who.id); if (fin) { const k = m.prop(key, b.x - 7.6, 2.6, b.z + 8, { shadow: false }); G.sfx('star'); later(m.tween(1500, u => { k.g.rotation.y = u * PI * 4; })); await k.move(PL.x, 3.6, PL.z, 1000, 1.4); await m.say(P.key, who && who.id); k.remove(); } if (who) who.anim = 'idle'; e.remove(); m.shot(null);
          } });
        await m.go({ x: X + 9.5, z: Z + 16.6 }, { say: P.back, icon: '⚓', r: 3.6 }); const car = PL.car; m.unride(); if (car) { C.scene.remove(car.g); C.unshadow(car.g); C.W.garage = C.W.garage.filter(c => c !== car); } bar.peek = false; setBar(X + 8.6, Z + .4); m.shot({ x: X, z: Z + 9, y: 3, yaw: 0, dist: 20, pitch: .4 }); await m.walk(X + 2, Z + 12);
      };

      // ===== 5. chìa khoá mở rương nào? Đọc nhãn trên rương
      const doChest = async () => {
        const q = one([BOX1, BOX2, BOX3][lv - 1]), like = lv === 3 ? q[0] : null, pet = lv === 3 && q[1], ws = lv === 3 ? q.slice(2) : q, w = ws[0]; await m.say(P.box);
        const nt = KB.note(m, `🔑 ${lv === 1 ? two(w, 64) : lv === 2 ? '👂' : `${pic(like, 60)} ${pet ? '🐾' : '<span style="position:relative">🐾<span style="position:absolute;left:0;top:0;color:#ee4350">✖</span></span>'}`}`, { x: X, y: 6.3, z: Z + 1.6 }, { size: 56 }), opts = ws.map(x => ({ ok: x === w, w: x, y: 2.6, build: p => p.at(0, 0, -2.3, 0, r => KB.chest()(r), .95), html: lv === 1 ? both(x) : txt(x, 58) }));
        await m.choose({ key: `ruong-${lv}-${w}`, label: lv === 3 ? `Rương cùng vần với ${like}, ${pet ? 'là con vật' : 'không phải con vật'}: ${w}` : `Tìm rương ghi ${w}`, options: opts, gap: 7, shot: { y: 4.4, dist: 22, pitch: .4 },
          ask: async again => { await m.say(lv === 1 ? [P.box1, parts(w)] : lv === 2 ? [S.tag(w), ...(again ? [parts(w)] : [])] : [S.like(like), pet ? P.isPet : P.notPet]); if (lv === 3 && again) for (const x of ws) await m.say([P.here, W(x)]); },
          explain: o => m.say(lv < 3 ? [P.here, W(o.w), spell(w)] : rime(o.w) !== rime(like) ? [...S.rm(o.w), S.wantRime(rime(like))] : [spell(o.w), pet ? S.notp(o.w) : S.pet(o.w)]), brief: o => m.say(lv < 3 ? spell(w) : [P.here, W(o.w)]), after: P.open });
        nt.remove();
      };

      const plan = [[doCollect, doFlag, doCrane, doFar, doChest], [doCollect, doFlag, doCrane, doSort, doFar, doChest], [doCollect, doChain, doCrane, doSort, doFar, doChest]][lv - 1];
      for (const f of plan) { await f(); if (f !== doFar && f !== doChest) sneak(); }

      // ===== kết: mảnh bản đồ thứ nhất
      const top = C.el.querySelector('.CT-top'); if (top) top.hidden = true;        // đủ câu rồi: cất dãy chấm để không che bản đồ
      m.freeze(true); m.shot({ x: X, z: Z + 3.6, y: 2, yaw: 0, dist: 14, pitch: .32 }); C.pal.spot = { x: X - 5, z: Z + 6 }; setBar(X + 8.4, Z + 2.2);
      m.prop(KB.chest({ open: true }), X, 0, Z + 2.8, { sr: 1.7 }); const lid = m.prop(KB.lid, X, 1.1, Z + 2.8, { shadow: false }); later(lid.move(X - 3, .5, Z + 1.8, 900, 2)); await pose(-2.6, 5.6, 3.4, 5); PL.yaw = PI * .8;
      const bd = await KB.gotPiece(m, 1, { x: X, y: 1.2, z: Z + 3 }, { say: P.got, keep: true });
      bd.el.querySelector('svg').insertAdjacentHTML('beforeend', `<g fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" opacity=".9"><path d="M206 92l22-42 22 42Z" fill="#ffb04d"/><path d="M221 92l7-20 7 20Z" fill="${INK}"/></g><path d="M100 64Q120 34 150 46T200 78" fill="none" stroke="${RED}" stroke-width="7" stroke-dasharray="11 9" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="40" to="0" dur="1s" repeatCount="indefinite"/></path>`); G.sfx('pop');
      await m.say(P.way); await m.nap(500); bd.remove();

      // ===== manh mối: thùng gỗ nấc một cái, để rơi chiếc lông trắng
      const bx = X + 8.4, bz = Z + 2.2; m.shot({ x: X + 6.2, z: Z + 3.4, y: 1.7, yaw: 0, dist: 11, pitch: .28 }); await m.nap(700); bar.hic(); const fe = m.prop(KB.feather, bx - .4, 2.4, bz + .6, { shadow: false, s: 1.5 }); later(m.tween(1500, u => { fe.g.position.set(bx - .4 - u * 1.9 + Math.sin(u * 9) * .5, 2.54 + Math.sin(u * PI) * 1 - u * 2.4, bz + .6 + u * .9); fe.g.rotation.z = Math.sin(u * 9) * .5; })); await m.say(P.hic, '_');
      await pose(4, 5, 2, 3.9, m.say(P.who)); PL.yaw = PI * .65; m.shot({ x: bx - 1.6, z: bz + 1.4, y: 1.5, yaw: 0, dist: 8.5, pitch: .3 }); await m.say(P.clue); G.sfx('star'); later(m.tween(700, u => { fe.g.position.set(bx - 2.3 + (PL.x - bx + 2.3) * u, .14 + u * 3.3, bz + 1.5 + (PL.z - bz - 1.5) * u); })); await m.say(P.keep); fe.remove();

      // ===== mũ thuỷ thủ; sau lưng mọi người, cái thùng hé nắp nhìn rồi rón rén đi
      m.shot({ x: X + 3.4, z: Z + 4.6, y: 1.9, yaw: 0, dist: 12.5, pitch: .3 }); await pose(1.2, 6.6, 4.4, 6.6); PL.yaw = 0; me.yaw = 0; m.carry({ build: sailor }); PL.anim = 'cheer'; G.sfx('win'); bar.peek = true; m.clean(() => { PL.anim = 'idle'; });
      if (boat) later(boat.move(boat.x, .5, Z - 5.5, 700, .8)); await m.say(P.hat); PL.anim = 'idle'; later(bar.walk(X + 6.9, Z + 1.3, 1)); await m.nap(still ? 1500 : 50);
    },
    lines: () => {                                                            // chỉ khai câu thật sự có thể đọc (mỗi câu là một lần thu giọng), theo đúng từng việc ở trên
      const L = [...Object.values(P)], add = (...a) => L.push(...a), all = (l, ...f) => l.forEach(w => add(...f.flatMap(g => g(w))));
      COL.flat().forEach(q => { add(S.col(q.r), S.wantRime(q.r)); all(q.ok, W); all(q.no, spell, S.rm); });
      [FLAG1, FLAG2].forEach(o => Object.entries(o).forEach(([w, x]) => { const c = KB.cut(w), ons = [KB.onset(c.on), ...(o === FLAG1 ? [KB.onset(x)] : [])], rms = [c.rime, ...(o === FLAG2 ? [x] : [])]; add(S.call(w), spell(w), parts(w)); all(ons, W, S.isOn, S.wantOn); all(rms, W, S.isRime, S.wantRime); if (c.tone) all([c.tone], W, S.isTone, S.wantTone); }));
      CHAIN.forEach(c => { add(S.c0(c[0]), S.c1(c[1]), S.c0(c[2])); all(c, S.on, S.rm); add(S.wantOn(on(c[0])), S.wantRime(rime(c[1])), S.wantOn(on(c[2]))); });
      [...ROW, ...GRID].forEach(g => { g.on.forEach(o => g.r.forEach(r => add(W(o + r)))); all(g.ok, spell, S.want); }); GRID.forEach(g => { g.on.forEach(o => add(W(KB.onset(o)))); all(g.r, W); }); add(...Object.values(RID));
      PAIR.slice(1).flat().forEach(([a, b]) => { add(S.hold(a, b), S.put(a), S.put(b)); all([...HOLD[a], ...HOLD[b]], W, spell); }); all(OTHER, W, spell, S.rm);
      const T = Object.keys(TO); T.forEach((w, i) => { add(S.place(w), S.left(rime(w)), spell(w), parts(w), ...S.rm(w)); all(SAME[rime(w)], S.rm); T.slice(i + 1).forEach((x, j) => { add(S.spots([w, x])); T.slice(i + j + 2).forEach(y => add(S.spots([w, x, y]))); }); });
      BOX1.concat(BOX2).forEach(b => { add(spell(b[0]), parts(b[0])); all(b, W); }); BOX2.forEach(b => add(S.tag(b[0]))); BOX3.forEach(([a, pet, ...o]) => { add(S.like(a), S.wantRime(rime(a)), spell(o[1]), pet ? S.notp(o[1]) : S.pet(o[1]), ...S.rm(o[2])); all(o, W); });
      return [...new Set(L)];
    }, bank: { COL, FLAG1, FLAG2, CHAIN, ROW, GRID, RID, HOLD, OTHER, PAIR, TO, SAME, BOX1, BOX2, BOX3, E, spell, THING } });
})();


// Truyện "Bản đồ kho báu", chặng 2: Khu rừng mất dấu. Con làm nhà thám hiểm: nhựa cây che hết dấu trên biển gỗ, con trả dấu về để tìm mảnh bản đồ.
// Thắp đèn theo tiếng cú gọi, bắc cầu bằng những thanh gỗ hình dấu, treo biển khắp phố, nhặt bánh quy, rồi lần theo dấu chân màng ra sau lều
(function () {
  const C = G.CITY, KB = C.KB, PI = Math.PI, INK = '#2b2140', GOLD = '#ffd23f', hyp = Math.hypot;
  const Cap = s => s[0].toUpperCase() + s.slice(1), mix = l => G.shuffle([...l]), pick = (l, n) => mix(l).slice(0, n), one = l => pick(l, 1)[0];

  // ---------- dấu thanh
  const TN = ['', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng'], TM = ['', '\u0300', '\u0301', '\u0309', '\u0303', '\u0323'], COL = ['#6b6480', '#2f7de1', '#e2403a', '#1f9d55', '#9a4fd0', '#d96c0c'];
  const tone = w => { const d = w.normalize('NFD'); return Math.max(0, TM.findIndex(t => t && d.includes(t))); };
  const bare = w => w.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC'), slug = w => bare(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd') + tone(w);
  const seat = w => { const b = bare(w); let i = b.search(/[âêôăơ]/); if (i < 0) i = b.indexOf('ư'); return i < 0 ? b.search(/[aeiouy]/) : i; };          // chữ cái mang dấu
  const cut = w => { const s = w.normalize('NFC'), i = seat(w); return [s.slice(0, i), s[i], s.slice(i + 1)]; };
  const ink = w => { const [a, v, b] = cut(w), t = tone(w); return `<b style="letter-spacing:1px">${a}<span style="color:${t ? COL[t] : INK}">${v}</span>${b}</b>`; };                       // chữ mang dấu có màu của dấu
  const sap = w => { const [a, v, b] = cut(bare(w)); return `<b style="letter-spacing:1px">${a}<span style="position:relative;display:inline-block">${v}<svg viewBox="0 0 60 60" style="position:absolute;left:50%;top:-.12em;width:.86em;height:.72em;margin-left:-.43em;overflow:visible"><path d="M4 24Q2 6 20 8 30-2 42 7 58 6 56 24 56 34 48 32 47 50 41 50 35 50 35 34 28 36 24 33 23 42 18 42 13 42 13 32 5 33 4 24Z" fill="#f0a22b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M15 18q6-5 12-2" fill="none" stroke="#fff3c9" stroke-width="5" stroke-linecap="round"/></svg></span>${b}</b>`; };   // nhựa cây che dấu
  const sp = w => Cap(KB.spell(w).join(', ')) + '.', has = t => (t ? 'có dấu ' + TN[t] : 'không có dấu thanh'), mark = t => 'dấu ' + TN[t];

  // ---------- hình tự vẽ (vật mà biểu tượng có sẵn không có)
  const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
  const ART = {
    cò: svg(`<path d="M48 62v32M60 62v32M48 94h-10M60 94h-10" fill="none" ${S}/><path d="M34 54c4-16 34-20 60-2-8 18-52 26-60 2z" fill="#fff" ${S}/><path d="M70 46l26 6-22 10z" fill="${INK}"/><path d="M40 52C22 42 44 30 32 18" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M41 52C24 42 44 30 32 18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M26 13L0 26l28-1z" fill="#ff9d2e" ${S}/><circle cx="32" cy="16" r="10" fill="#fff" ${S}/><circle cx="30" cy="15" r="2.8" fill="${INK}"/>`),
    cọ: svg(`<path d="M90 8L48 52" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M90 8L48 52" stroke="#e0a45c" stroke-width="8" stroke-linecap="round"/><path d="M50 38l13 13-13 13-13-13z" fill="#c9d2dc" ${S}/><path d="M37 51l13 13C44 84 26 92 6 94c6-16 10-34 31-43z" fill="#3fa9f5" ${S}/>`),
    cẩu: svg(`<path d="M10 92h80" ${S}/><path d="M40 92V20h14v72M40 38l14 16M40 58l14 16" fill="none" stroke="#f2a51d" stroke-width="7"/><path d="M8 20h86M47 6L12 20M47 6l42 14" fill="none" stroke="#f2a51d" stroke-width="7" stroke-linecap="round"/><path d="M80 20v26" ${S}/><rect x="68" y="46" width="24" height="20" rx="3" fill="#e2403a" ${S}/><rect x="6" y="22" width="16" height="13" fill="#5b6478" ${S}/>`),
    ca: svg(`<path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="${INK}" stroke-width="13"/><path d="M66 36h12q14 0 14 16t-14 16H66" fill="none" stroke="#5cc8f2" stroke-width="5"/><path d="M14 20h54v58q0 10-10 10H24q-10 0-10-10z" fill="#5cc8f2" ${S}/><ellipse cx="41" cy="21" rx="27" ry="8" fill="#e9f8ff" ${S}/>`),
    muôi: svg(`<path d="M86 10Q70 14 60 40" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M86 10Q70 14 60 40" fill="none" stroke="#c9d2dc" stroke-width="8" stroke-linecap="round"/><path d="M12 48h62q0 36-31 36T12 48z" fill="#c9d2dc" ${S}/><ellipse cx="43" cy="48" rx="31" ry="9" fill="#ff9d5c" ${S}/>`),
    vòi: svg(`<path d="M8 82h50" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M8 82h50" fill="none" stroke="#e2403a" stroke-width="13" stroke-linecap="round"/><path d="M52 72l18-30 14 9-16 30z" fill="${GOLD}" ${S}/><path d="M78 38q-8-16-24-20M84 34q0-16-8-26M90 40q8-10 8-22" fill="none" stroke="#3fb6f0" stroke-width="7" stroke-linecap="round"/>`),
    sáo: svg(`<path d="M10 84L88 18" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M10 84L88 18" stroke="#e0a45c" stroke-width="12" stroke-linecap="round"/>${[[30, 67], [42, 57], [54, 47], [72, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`).join('')}<path d="M30 34v-20l14-4v18" fill="none" ${S}/><circle cx="25" cy="35" r="6" fill="${INK}"/><circle cx="39" cy="29" r="6" fill="${INK}"/>`),
    ga: svg(`<path d="M8 40L50 10l42 30z" fill="#e2403a" ${S}/><rect x="14" y="40" width="72" height="42" fill="#fff3d6" ${S}/><circle cx="50" cy="30" r="8" fill="#fff" ${S}/><path d="M50 26v4l4 2" fill="none" stroke="${INK}" stroke-width="3"/><rect x="24" y="50" width="52" height="26" rx="6" fill="#3fa9f5" ${S}/><rect x="31" y="55" width="13" height="10" fill="#fff" ${S}/><rect x="55" y="55" width="13" height="10" fill="#fff" ${S}/><path d="M4 90h92M14 84v10M34 84v10M54 84v10M74 84v10M90 84v10" ${S}/>`),
    hồ: svg(`<path d="M0 48L26 16l20 26 20-20 34 26z" fill="#7cc66a" ${S}/><ellipse cx="50" cy="68" rx="47" ry="25" fill="#4db8f0" ${S}/><path d="M20 62q8-7 16 0t16 0M46 78q8-7 16 0t16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
    hố: svg(`<path d="M2 40h96v54H2z" fill="#c98a5a" ${S}/><path d="M2 40h96v12H2z" fill="#6cc04a" ${S}/><path d="M24 40h52l-8 44H32z" fill="#3a2418" ${S}/><path d="M50 4v24M40 20l10 11 10-11" fill="none" stroke="#e2403a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
    cầu: svg(`<path d="M0 66h100v30H0z" fill="#4db8f0" ${S}/><path d="M14 82q8-6 16 0t16 0M54 88q8-6 16 0t16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M2 62Q50 14 98 62v14H84Q50 34 16 76H2z" fill="#d9a05b" ${S}/><path d="M4 42Q50-4 96 42M4 42v22M27 25v22M50 19v18M73 25v22M96 42v22" fill="none" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/>`),
    sứa: svg(`<path d="M26 54q-8 14 0 24t-2 18M42 54q-8 16 0 26t-1 18M58 54q8 16 0 26t1 18M74 54q8 14 0 24t2 18" fill="none" stroke="#c46bdc" stroke-width="7" stroke-linecap="round"/><path d="M10 54C8-8 92-8 90 54q-10 8-20 0-10 8-20 0-10 8-20 0-10 8-20 0z" fill="#f0a8ff" ${S}/><circle cx="38" cy="34" r="4" fill="${INK}"/><circle cx="62" cy="34" r="4" fill="${INK}"/><path d="M42 42q8 7 16 0" fill="none" ${S}/>`),
  };
  // ---------- kho tiếng: [hình, cụm từ]. Con vật thì cụm từ bắt đầu bằng "con"
  const W = {
    dưa: ['🍉', 'quả dưa'], dừa: ['🥥', 'quả dừa'], dứa: ['🍍', 'quả dứa'], bò: ['🐄', 'con bò'], bó: ['💐', 'bó hoa'], bọ: ['🐞', 'con bọ'], keo: ['🧴', 'lọ keo'], kéo: ['✂️', 'cái kéo'], kẹo: ['🍬', 'viên kẹo'],
    câu: ['🎣', 'cần câu'], cầu: [ART.cầu, 'cây cầu'], cẩu: [ART.cẩu, 'cần cẩu'], cò: [ART.cò, 'con cò'], cỏ: ['🌿', 'bãi cỏ'], cọ: [ART.cọ, 'cái cọ vẽ'], ca: [ART.ca, 'cái ca'], cà: ['🍆', 'quả cà'], cá: ['🐟', 'con cá'], muôi: [ART.muôi, 'cái muôi'], muối: ['🧂', 'lọ muối'], muỗi: ['🦟', 'con muỗi'],
    ga: [ART.ga, 'ga tàu hỏa'], gà: ['🐔', 'con gà'], voi: ['🐘', 'con voi'], vòi: [ART.vòi, 'vòi nước'], sao: ['⭐', 'ngôi sao'], sáo: [ART.sáo, 'cây sáo'], hồ: [ART.hồ, 'hồ nước'], hố: [ART.hố, 'cái hố'], hổ: ['🐯', 'con hổ'],
    mèo: ['🐱', 'con mèo'], thỏ: ['🐰', 'con thỏ'], vịt: ['🦆', 'con vịt'], mũ: ['🧢', 'cái mũ'], rùa: ['🐢', 'con rùa'], nhà: ['🏠', 'ngôi nhà'], bóng: ['⚽', 'quả bóng'], lá: ['🍃', 'chiếc lá'], gấu: ['🐻', 'con gấu'], chó: ['🐶', 'con chó'], cáo: ['🦊', 'con cáo'], sứa: [ART.sứa, 'con sứa'],
    khỉ: ['🐵', 'con khỉ'], cửa: ['🚪', 'cánh cửa'], sữa: ['🥛', 'cốc sữa'], đĩa: ['🍽️', 'cái đĩa'], mũi: ['👃', 'cái mũi'], lợn: ['🐷', 'con lợn'], nhện: ['🕷️', 'con nhện'], vé: ['🎫', 'tấm vé'], đèn: ['💡', 'cái đèn'], táo: ['🍎', 'quả táo'],
  };
  const pic = (w, px = 60) => { const a = W[w][0]; return a[0] === '<' ? a.replace('<svg', `<svg style="width:${px}px;height:${px}px"`) : `<span style="font-size:${Math.round(px * .92)}px;line-height:1.1">${a}</span>`; };
  const face = (w, px = 60) => `<span style="display:flex;align-items:center;gap:10px">${pic(w, px)}${ink(w)}</span>`, isAni = w => W[w][1].startsWith('con ');
  // họ tiếng: cùng chữ, khác dấu. Tiếng thứ tư (có thật, không có hình) dùng làm đèn nhiễu ở mức 2
  const FAM = [['dưa', 'dừa', 'dứa', 'dựa'], ['bò', 'bó', 'bọ', 'bỏ'], ['câu', 'cầu', 'cẩu', 'cậu'], ['cò', 'cỏ', 'cọ', 'có'], ['ca', 'cà', 'cá', 'cả'], ['keo', 'kéo', 'kẹo'], ['muôi', 'muối', 'muỗi']], HO = ['hồ', 'hố', 'hổ'];
  // mức 3, bắc cầu bằng cả câu: [tiếng đúng, hai tiếng khác dấu]
  const SENT = [[['bò', 'bó', 'bọ'], ['gặm', 'gắm', 'gằm'], ['cỏ', 'cò', 'cọ'], ['non', 'nón', 'nõn']], [['thỏ', 'thò', 'thọ'], ['vẽ', 'vé', 've'], ['cá', 'cà', 'ca'], ['to', 'tỏ', 'tò']], [['mèo', 'méo', 'mẹo'], ['có', 'cò', 'cỏ'], ['mũ', 'mù', 'mụ'], ['đỏ', 'đó', 'đò']], [['bà', 'ba', 'bá'], ['bế', 'bệ', 'bề'], ['bé', 'bè', 'bẻ'], ['ngủ', 'ngũ', 'ngụ']]];
  const sent = s => Cap(s.map(x => x[0]).join(' ')) + '.';
  const REP = { 1: 'mèo', 2: 'cá', 3: 'thỏ', 4: 'mũ', 5: 'vịt' }, KIN = { 1: ['gà', 'rùa', 'bò', 'nhà', 'đèn'], 2: ['bóng', 'lá', 'kéo', 'gấu', 'chó'], 3: ['hổ', 'khỉ', 'cửa', 'cẩu'], 4: ['sữa', 'đĩa', 'mũi', 'muỗi'], 5: ['kẹo', 'bọ', 'lợn', 'nhện'] };
  // nơi treo biển thật trong phố. r: câu đố, dùng khi nhựa che dấu
  const AT = { ga: ['train', 'Nơi này có tàu hỏa đón khách.'], gà: ['farm', 'Con này gáy ò ó o.'], voi: ['zoo', 'Con này rất to, tai như cái quạt.'], vòi: ['fire', 'Thứ này phun nước dập lửa.'], sao: ['space', 'Thứ này lấp lánh trên trời đêm.'], sáo: ['music', 'Thứ này thổi lên nghe rất hay.'], cá: ['aqua', 'Con này bơi dưới nước.'], cà: ['market', 'Quả này màu tím, nấu ăn ngon.'] };
  const doc = w => (w === 'sáo' ? 'Cây sáo trúc.' : w);      // tiếng “sáo” đọc một mình nghe không rõ
  const PAIR = [['ga', 'gà'], ['voi', 'vòi'], ['sao', 'sáo'], ['cá', 'cà']];
  const ANI2 = [['bò', 'bó'], ['cá', 'cà'], ['muỗi', 'muối'], ['voi', 'vòi'], ['gà', 'ga'], ['cò', 'cỏ'], ['hổ', 'hồ'], ['sứa', 'sữa']], ANI3 = { 1: { ok: ['bò', 'gà', 'cò', 'mèo', 'rùa'], tone: ['cá', 'thỏ', 'voi', 'hổ', 'vịt'], thing: ['cầu', 'vòi', 'dừa', 'cà', 'nhà'] }, 2: { ok: ['cá', 'gấu', 'chó', 'cáo', 'sứa'], tone: ['bò', 'thỏ', 'voi', 'hổ', 'vịt'], thing: ['bó', 'kéo', 'muối', 'dứa', 'táo'] } };
  const KIN3 = { hồ: ['mèo', 'gà', 'rùa'], hố: ['cá', 'lá', 'bóng'], hổ: ['thỏ', 'khỉ', 'cửa'] };                              // mức 3: chỗ giấu cùng dấu với tiếng nào

  // ---------- lời
  const P = {
    sap: 'Nhựa cây chảy xuống, che hết dấu trên biển gỗ.', demo: 'Câu, cầu hay cẩu? Mình chịu thôi!', go: 'Con trả dấu về cho khu rừng nhé!',
    same: 'Tiếng nào cùng dấu thì về chung một lều.', sameOk: 'Lều nào cũng đông vui rồi!',
    night: 'Trời tối rồi. Mình thắp đèn soi đường nhé.', owl: 'Con nghe cú mèo gọi, rồi thắp đèn theo thứ tự.', owl3: 'Cú gọi tên dấu. Con thắp đèn có dấu đó.', now: 'Bây giờ cú mèo gọi:', lit: 'Đèn sáng hết rồi! Con tài quá!',
    bridge: 'Cầu gãy rồi! Con vào ô xoay để đổi dấu nhé.', bridge3: 'Con nghe cả câu, rồi vào ô xoay đổi dấu nhé.', bridgeOk: 'Cầu liền rồi! Mình qua suối nào!',
    signs: 'Biển cắm nhầm hết rồi. Con mang về đúng chỗ nhé.', signsOk: 'Biển nào cũng đúng chỗ rồi!',
    ride: 'Trong phố cũng mất biển. Con lên xe đi treo nhé.', trip: 'Con nghe tiếng trên biển, rồi treo đúng nơi.', trip3: 'Con đoán tiếng trên biển, rồi treo đúng nơi.', post: 'Đây là các cột chưa có biển.', back: 'Treo xong rồi. Mình về rừng nhé.', b1: 'Ơ, cái thùng này vừa ở trong rừng mà?', b2: 'Lại là cái thùng gỗ đó kìa!',
    mess: 'Ai ăn bánh quy rơi đầy sân thế này?', col1: 'Con nhặt hết bánh ghi tiếng này nhé:', col2: 'Con nhặt hết bánh ghi tên con vật nhé.', jar: 'Sạch rồi! Dưới bánh có mẩu giấy kìa!',
    note: 'Giấy ghi chỗ giấu bản đồ. Con tới đó nhé:', note3: 'Con tới chỗ có cùng dấu với tiếng này nhé:', gone: 'Mảnh bản đồ biến mất rồi! Còn dấu chân lạ này.', trail: 'Con đi theo dấu chân và vụn bánh nhé.', trail2: 'Dấu chân vòng ra sau lều kìa!',
    found: 'Mảnh bản đồ nằm cạnh cái thùng!', got: 'Mình có hai mảnh bản đồ rồi!', dino: 'Đường đỏ chỉ tới bạn khủng long kìa!', crunch: 'Rộp rộp! Rộp rộp!', who: 'Thùng gỗ mà cũng biết ăn bánh sao?', web: 'Dấu chân này có màng, giống chân vịt nhỉ?',
    fire: 'Rừng có đủ dấu, hết sợ lạc rồi!', hat: 'Mình tặng nhà thám hiểm chiếc mũ này!', lost: 'Ơ, cái thùng lại đi đâu mất rồi?',
  };
  const THX = ['Cảm ơn con! Hết sợ đi lạc rồi!', 'Biển đẹp quá! Cảm ơn nhà thám hiểm!'];
  // ít mẫu câu mà dùng lại: [tiếng con chọn có dấu gì] rồi [mình cần tiếng nào, dấu gì]
  const L = {
    callT: t => `Cú gọi ${mark(t)}.`, needT: t => `Mình cần ${mark(t)}.`, tone: w => `${Cap(w)} ${has(tone(w))}.`, need: w => `Mình cần ${w}, ${has(tone(w))}.`, also: (a, t) => `${Cap(a)} cũng ${has(t)}.`,
    spot: w => `Chỗ này của ${W[w][1]}.`, place: w => `Đây là chỗ treo biển ${w}.`, thing: w => `${Cap(w)} là ${W[w][1]}, không phải con vật.`, col3: t => `Con nhặt bánh ghi con vật có ${mark(t)} nhé.`,
  };

  // ---------- hình khối
  const seg = (p, x1, y1, x2, y2, r, c, z = 0) => p.cyl(x1, y1, z, r, hyp(x2 - x1, y2 - y1), c, { rz: Math.atan2(-(x2 - x1), y2 - y1), seg: 9 });
  // thanh gỗ mang hình dấu: không dấu nằm ngang, huyền dốc xuống, sắc dốc lên, hỏi cong móc, ngã lượn sóng, nặng là khoanh gỗ tròn
  const HOOK = [[-.5, .5], [-.42, .8], [-.16, 1], [.16, .98], [.42, .78], [.46, .46], [.3, .2], [.08, -.02], [0, -.3], [0, -.8]];
  const logShape = (t, h) => p => {
    const c = '#c98a4b', e = '#f3d49b', k = COL[t];
    if (t === 5) { p.cyl(0, 0, -.35, .82, .7, '#8a5a34', { rx: PI / 2, seg: 18 }); for (const [r, q] of [[.72, e], [.5, '#dca763'], [.36, e], [.16, '#b9774a']]) p.cyl(0, 0, .35 + (.72 - r) * .06, r, .02, q, { rx: PI / 2, seg: 16, flat: 1 }); p.ring(0, 0, 0, .86, .1, k, { seg: 20 }); return; }
    const pts = t === 0 ? [[-h, 0], [h, 0]] : t === 1 ? [[-h, .85], [h, -.85]] : t === 2 ? [[-h, -.85], [h, .85]] : t === 3 ? HOOK.map(([x, y]) => [x * 1.5, y * 1.15]) : Array.from({ length: 11 }, (_, i) => [-h + i * h / 5, Math.sin(i / 10 * PI * 2) * .55]);
    for (let i = 1; i < pts.length; i++) { seg(p, ...pts[i - 1], ...pts[i], .3, c); if (i > 1) p.ball(...pts[i - 1], 0, .3, c, { seg: 9 }); }
    for (const q of [pts[0], pts[pts.length - 1]]) { p.ball(...q, 0, .33, e, { seg: 9, sz: .95 }); }
    const m = (t === 3 || t === 4) ? pts[Math.floor(pts.length / 2)] : [0, 0]; p.ball(...m, 0, .4, k, { seg: 10, sy: .62 });
  };
  const deck = w => p => { const n = Math.max(4, Math.round(w / .62)); for (let i = 0; i < n; i++) p.box(-w / 2 + w * (i + .5) / n, 0, 0, w / n - .07, .16, 2.3, i % 2 ? '#d9a05b' : '#c98a4b'); for (const s of [-1, 1]) { p.box(0, -.06, s * .9, w, .12, .2, '#8a5a34'); p.box(0, .92, s * 1.16, w, .09, .09, '#f3e2b8'); } };
  const river = p => {
    const rim = '#e6cf9a', wa = '#4fc0ee', li = '#7bd6f6'; p.slab(0, 2.3, 15.4, 6.6, rim, .17); for (const [x, z, r] of [[-5.6, 5, 1.6], [-1.6, 5.4, 1.8], [2.6, 5.2, 1.7], [6, 4.9, 1.6], [-6.9, -1.5, 1.6], [-5.6, -.6, 1.7], [0, -.8, 1.6], [5, -.8, 1.5]]) p.disc(x, z, r + .4, rim, .17); p.box(12, .12, -.9, 10.5, .05, 2.6, rim, { ry: .08, flat: 1 });
    p.slab(0, 2.3, 14.4, 5.8, wa, .2); for (const [x, z, r] of [[-5.6, 5, 1.5], [-1.6, 5.4, 1.7], [2.6, 5.2, 1.6], [6, 4.9, 1.5], [-6.9, -1.5, 1.5], [-5.6, -.6, 1.6], [0, -.8, 1.5], [5, -.8, 1.4]]) p.disc(x, z, r, wa, .2); p.box(12, .15, -.9, 10.5, .05, 1.8, wa, { ry: .08, flat: 1 });
    for (const [x, z, r] of [[-3.5, 4.4, 1.5], [3.6, 1, 1.8], [-4.6, .4, 1.4], [5.2, 4, 1]]) p.disc(x, z, r, li, .22);
    for (const [x, z] of [[-7.9, 5.6], [-7.7, -.4], [8, 5.3], [7.9, .6], [-8.3, 4.6], [8.4, 4.2]]) { p.ball(x, .25, z, .55, '#a7aec0', { seg: 7, sy: .7 }); p.ball(x + .55, .2, z + .3, .32, '#c5cad8', { seg: 6 }); }
    p.part(0, .25, 0, q => { for (let i = 0; i < 13; i++) { const x = -6.4 + (i * 5.3) % 12.8, z = -.4 + (i * 2.7) % 5.6; q.box(x, 0, z, .9 + (i % 3) * .3, .03, .1, '#ffffff', { flat: 1 }); q.box(x + .5, 0, z + .22, .5, .03, .08, '#ffffff', { flat: 1 }); } }, (g, t) => { g.position.x = Math.sin(t * .9) * .55; });
    p.part(-5.4, .3, 4.6, q => { q.ball(0, .28, 0, .42, GOLD, { seg: 9, sy: .75, sz: 1.25 }); q.ball(0, .82, .3, .3, GOLD, { seg: 9 }); q.ball(0, .78, .6, .13, '#ff8a3d', { seg: 6, sy: .5, sz: 1.3 }); for (const s of [-1, 1]) q.ball(s * .13, .92, .54, .05, INK, { seg: 5 }); q.cone(0, .35, -.5, .16, .4, GOLD, { seg: 5, rx: -.9 }); }, (g, t) => { g.position.x = -5.4 + (Math.sin(t * .35) + 1) * 1.6; g.rotation.y = Math.cos(t * .35) > 0 ? 1.4 : -1.4; g.position.y = .28 + Math.sin(t * 2.6) * .05; });
  };
  const stakes = xs => p => { for (const x of xs) for (const s of [-1, 1]) { p.cyl(x, 0, s * 1.2, .2, s < 0 ? 3.4 : 1.25, '#8a5a34', { seg: 8 }); p.ball(x, s < 0 ? 3.45 : 1.3, s * 1.2, .26, GOLD, { seg: 8 }); } };
  const lantern = (on, c, H = 0) => p0 => p0.at(0, 0, 0, 0, p => {
    if (H) { p.cyl(0, 0, 0, .19, H + .2, '#8a5a34', { seg: 8 }); p.M = p.M.clone().multiply(new p.T.Matrix4().makeTranslation(0, H, 0)); }
    p.cyl(0, 0, 0, .17, 5.3, '#8a5a34', { seg: 8 }); p.cyl(0, 0, 0, .42, .3, '#6e4426', { seg: 9 }); p.box(.62, 5, 0, 1.5, .16, .16, '#8a5a34'); p.box(1.2, 4.6, 0, .05, .45, .05, INK);
    p.ball(1.2, 3.85, 0, on ? .9 : .78, on ? '#fff0a0' : '#8d86a8', { seg: 14, sy: .92, flat: on ? 1 : 0 }); for (const y of [3.2, 4.45]) p.cyl(1.2, y - (on ? .02 : 0), 0, on ? .5 : .44, on ? .2 : .14, on ? c : '#5b5478', { seg: 12 }); for (let i = 0; i < 6; i++) p.ball(1.2 + Math.cos(i * PI / 3) * (on ? .88 : .76), 3.85, Math.sin(i * PI / 3) * (on ? .88 : .76), .07, on ? c : '#5b5478', { seg: 6, sy: 6 }); p.cone(1.2, 2.7, 0, .13, .5, on ? c : '#5b5478', { seg: 6 });
    if (on) { p.cone(1.2, 3.5, .72, .26, .75, '#ff9a2e', { seg: 7, flat: 1 }); }
  });
  const owl = p => {
    p.cyl(0, 0, 0, .3, 3.3, '#8a5a34', { seg: 8 }); p.cyl(-1.3, 3.2, 0, .16, 2.6, '#8a5a34', { rz: -PI / 2, seg: 7 }); p.ball(1.4, 3.35, 0, .4, '#5bbf50', { seg: 7, sy: .5 }); p.ball(-1.2, 3.2, .1, .34, '#5bbf50', { seg: 7, sy: .5 });
    p.part(0, 3.3, 0, q => { q.ball(0, .8, 0, .78, '#8d6bc4', { seg: 12, sy: 1.12 }); q.ball(0, .66, .36, .54, '#e8d9ff', { seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .72, .75, 0, .32, '#7653ad', { seg: 8, sy: 1.8 }); for (let i = -1; i < 2; i++) q.ball(s * .28 + i * .1, .04, .4, .08, '#ff9f43', { seg: 5, sz: 1.6 }); } for (const [x, y] of [[-.2, .6], [.2, .6], [0, .38]]) q.ball(x, y, .82, .07, '#b99be6', { seg: 5 }); });
    p.part(0, 4.75, 0, q => { q.ball(0, .3, 0, .76, '#8d6bc4', { seg: 12, sy: .86 }); for (const s of [-1, 1]) { q.cone(s * .48, .78, .05, .2, .55, '#7653ad', { seg: 6, rz: -s * .35 }); q.ball(s * .3, .36, .5, .34, '#fffaf0', { seg: 10, sz: .6 }); q.ball(s * .28, .36, .7, .17, INK, { seg: 8, sz: .5 }); q.ball(s * .28 + .06, .43, .78, .055, '#fff', { seg: 5 }); } q.cone(0, .22, .68, .13, .3, '#ff9f43', { seg: 5, rx: 2 }); }, (g, t) => { g.rotation.z = Math.sin(t * 1.4) * .16; g.rotation.y = Math.sin(t * .7) * .55; });
  };
  const flies = p => { for (let k = 0; k < 3; k++) p.part((k - 1) * 7, 2.4, 0, q => { for (let i = 0; i < 6; i++) q.ball(Math.cos(i * 1.9 + k) * (1.4 + i * .45), Math.sin(i * 2.3) * 1.1, Math.sin(i * 1.7) * 2.2, .1, '#f6ff8a', { seg: 5, flat: 1 }); }, (g, t) => { g.rotation.y = t * (.25 + k * .08); g.position.y = 2.5 + Math.sin(t * 1.3 + k * 2) * .5; }); };
  const board = (p, w, o = {}) => { p.cyl(0, 0, -.12, .15, 2.5, '#8a5a34', { seg: 8 }); p.box(0, 1.45, 0, o.w || 2.5, 1.35, .16, '#d9a866'); p.box(0, 1.52, .07, (o.w || 2.5) - .2, 1.2, .05, '#fff3d6'); if (w) p.sign(0, 1.6, .13, w, { w: (o.w || 2.5) - .4, h: 1.05, bg: 'none', fg: COL[tone(w)] === COL[0] ? INK : COL[tone(w)], board: false }); };
  const drip = (p, x, y, z, s = 1) => { const c = '#f0a22b'; p.ball(x, y, z, .42 * s, c, { seg: 9, sy: .7, sz: .5 }); p.ball(x + .4 * s, y - .02, z, .3 * s, c, { seg: 8, sy: .8, sz: .5 }); p.ball(x - .36 * s, y - .05, z, .28 * s, c, { seg: 8, sz: .5 }); p.ball(x - .3 * s, y - .42 * s, z, .13 * s, c, { seg: 7, sy: 2.4, sz: .6 }); p.ball(x + .12 * s, y - .5 * s, z, .15 * s, c, { seg: 7, sy: 2.6, sz: .6 }); p.ball(x - .1 * s, y + .1 * s, z + .2 * s, .1 * s, '#fff3c9', { seg: 6, sz: .4 }); };
  const jar = p => { p.cyl(0, 0, 0, .95, .9, '#d9a05b', { r2: 1.25, seg: 14, open: true }); p.cyl(0, .05, 0, .9, .1, '#8a5a34', { seg: 14 }); p.cyl(0, .8, 0, 1.24, .18, '#b8743c', { r2: 1.3, seg: 14 }); p.ring(0, 1, 0, 1.1, .1, '#b8743c', { seg: 18 }); };
  const cookie = (s = 1) => p => p.at(0, 0, 0, 0, KB.biscuit, s);
  const pup = c => p => { const w = 1.8, h = 2.7, L0 = hyp(w, h), th = Math.atan2(w, h); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.box(s * w, 0, -3.3 + i * .55, .12, L0, .55, i % 2 ? '#fff3d6' : c, { rz: s * th }); p.roof(0, 0, -3.4, w * 2, h, .1, '#5a3a52'); p.cyl(0, h - .06, -3.7, .08, 2.3, '#8a5a34', { rx: PI / 2, seg: 6 }); p.ball(0, h, -1.4, .18, GOLD, { seg: 7 }); };
  const tiger = p => {
    const o = '#ff9f38', k = INK, w = '#fff6e6'; p.cyl(0, 0, 0, 1.7, .35, '#8a5a34', { seg: 16 }); p.cyl(0, .3, 0, 1.55, .12, '#d9a866', { seg: 16 }); p.ball(0, 1.35, 0, .95, o, { seg: 12, sy: 1.05 }); p.ball(0, 1.2, .5, .62, w, { seg: 10 }); p.ball(0, 2.75, .1, .92, o, { seg: 14, sy: .9 });
    for (const s of [-1, 1]) { p.ball(s * .66, 3.45, 0, .28, o, { seg: 8, sz: .6 }); p.ball(s * .66, 3.45, .1, .16, w, { seg: 7, sz: .6 }); p.ball(s * .34, 2.88, .88, .12, k, { seg: 7 }); p.ball(s * .22, 2.48, .86, .27, w, { seg: 8, sz: .6 }); p.ball(s * .55, .55, .7, .34, o, { seg: 8, sz: 1.3 }); for (let i = 0; i < 3; i++) { p.box(s * .82, 2.5 + i * .26, .3, .3, .09, .55, k, { rz: -s * .2 }); p.box(s * .86, 1 + i * .32, .1, .24, .1, .7, k, { rz: s * .15 }); } }
    p.ball(0, 2.62, 1.06, .12, '#ff6f91', { seg: 6, sy: .7 }); for (const x of [-.22, 0, .22]) p.box(x, 3.34 - Math.abs(x) * .3, .58, .09, .32, .2, k, { rx: -.6 }); p.box(0, 2.3, 1.0, .3, .06, .05, '#a8434f'); p.ball(1, .95, -.65, .16, o, { seg: 7, sy: 3.2, rz: -.5 });
  };
  const hole = p => { p.cyl(0, .02, 0, 2.3, .34, '#c98a5a', { seg: 20, r2: 1.75 }); p.disc(0, 0, 1.6, '#4a2f20', .4); p.disc(.1, .15, 1.2, '#2a1810', .42); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .7) * 2.1, .2, Math.sin(i * .7) * 2.1, .3 + (i % 3) * .1, i % 2 ? '#a8703f' : '#c98a5a', { seg: 6 }); p.at(2.3, 0, -.5, 0, q => { q.cyl(0, .1, 0, .08, 2.3, '#c98a4b', { seg: 6, rz: -.25 }); q.ball(.05, .35, 0, .36, '#9aa5b8', { seg: 7, sz: .25, sy: 1.3 }); q.box(.56, 2.3, 0, .5, .1, .1, '#c98a4b'); }); };
  const hat = p => { p.cyl(0, .02, 0, .95, .08, '#b98a52', { seg: 20 }); p.cyl(0, .06, 0, .6, .5, '#cfa066', { r2: .5, seg: 16 }); p.ball(0, .56, 0, .5, '#cfa066', { seg: 12, sy: .4 }); p.cyl(0, .1, 0, .62, .16, '#d9483b', { seg: 16 }); p.ball(0, .3, .6, .16, GOLD, { seg: 9, sz: .5 }); };
  const eggs = p => { p.box(0, 0, 0, 2.6, .8, 1.7, '#c98a4b'); p.box(0, .1, .02, 2.7, .14, 1.74, '#8a5a34'); for (let i = 0; i < 7; i++) { const x = -.95 + (i % 4) * .62 + (i > 3 ? .3 : 0), z = i > 3 ? -.35 : .3, y = .95 + (i > 3 ? .2 : 0); p.ball(x, y, z, .3, '#7a3fa8', { seg: 8, sz: 1.7 }); p.ball(x, y, z + .46, .14, '#5bbf50', { seg: 6 }); } };

  const STONE = 'background:rgba(255,250,240,.96);border:6px solid ' + INK + ';border-radius:20px;box-shadow:0 8px 0 rgba(43,33,64,.55);padding:4px 18px 6px;font-size:46px;font-weight:900;line-height:1.15;color:' + INK + ';white-space:nowrap;display:flex;align-items:center;gap:10px';
  const NIGHT = { bg: '#3b3f86', fog: '#565a9e', near: 60, far: 150, sun: '#ffc79a', sunI: 1, hemi: '#c3c4ff', hemiI: 1.45 };
  let haloTex = null; const halo = () => { if (haloTex) return haloTex; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,226,120,.85)'); g.addColorStop(.4, 'rgba(255,196,80,.35)'); g.addColorStop(1, 'rgba(255,180,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return (haloTex = new window.THREE.CanvasTexture(c)); };
  const shine = (g, x, y, z, r) => { const T = window.THREE, o = { map: halo(), transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }, s = new T.Sprite(new T.SpriteMaterial(o)); s.position.set(x, y, z); s.scale.setScalar(r * 2); const f = new T.Mesh(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), new T.MeshBasicMaterial(o)); f.position.set(x, .24, z + .6); f.scale.setScalar(r * 1.25); g.add(s, f); return [s, f]; };

  C.mission({ id: 'khobau2', kid: 'bum', area: 'tv', skill: 'tv.dau', title: 'Khu rừng mất dấu', icon: '🏕️', giver: 'ncamp', after: 'khobau1', total: [5, 6, 6],
    story: h => [`A, ${h}! Mảnh bản đồ của con chỉ tới đây này!`, 'Nhưng rừng mất hết dấu rồi, ai cũng đi lạc.'],
    end: 'Nhà thám hiểm giỏi quá! Hẹn con ở nhà khủng long nhé!',
    steps: async (m, lv) => {
      const B = C.blocks.camp, X = B.x, Z = B.z, P0 = C.player, fams = mix(FAM), W0 = C.W;
      let hint2 = ''; const calm = q => Object.defineProperty(q, 'reask', { get: () => hint2 });       // sai lần đầu: nói con vừa chọn gì, các bệ đổi chỗ, rồi nói mình cần gì (thay cho câu 'Con nghĩ lại' chung chung)
      const prop = (f, x, z, o = {}) => m.prop(f, X + x, o.y || 0, Z + z, o), pop = async r => { G.sfx('pop'); const s = r.g.scale.x; await m.tween(420, u => r.g.scale.setScalar(s * (.05 + u * .95))); };
      const restore = n => { const h = n && n.home; if (h) m.clean(() => { n.x = h.x; n.z = h.z; n.yaw = h.yaw; n.anim = 'idle'; }); };
      const me = C.who('ncamp'); restore(me);

      // ===== cái thùng gỗ lẽo đẽo đi theo: chỉ nhúc nhích lúc bé đang mải đi, bé dừng lại nhìn thì nó đứng im
      const keg = KB.barrel(m, X + 3.4, Z - 1.6); let aim = null;
      const put = (x, z) => { keg.x = keg.r.x = x; keg.z = keg.r.z = z; keg.g.position.x = x; keg.g.position.z = z; aim = null; }, sneak = (x, z) => { aim = { x: X + x, z: Z + z }; if (hyp(keg.x - aim.x, keg.z - aim.z) > 24) put(aim.x, aim.z); };
      const creep = (t, dt) => { let y = .14; keg.wiggle = false; if (aim) { const dx = aim.x - keg.x, dz = aim.z - keg.z, d = hyp(dx, dz); if (d < .12) aim = null; else if (P0.v > 1 || C.auto) { const k = Math.min(d, 3.4 * dt) / d; keg.x += dx * k; keg.z += dz * k; keg.g.position.x = keg.x; keg.g.position.z = keg.z; y += Math.abs(Math.sin(t * 9)) * .22; } else keg.wiggle = true; } keg.g.position.y = y; };
      W0.ticks.add(creep); m.clean(() => W0.ticks.delete(creep));

      // trời: 0 ban ngày, 1 chạng vạng
      const sky = u => { const T = window.THREE, D = C.DAY, o = {}; for (const k in NIGHT) o[k] = typeof NIGHT[k] === 'number' ? D[k] + (NIGHT[k] - D[k]) * u : '#' + new T.Color(D[k]).lerp(new T.Color(NIGHT[k]), u).getHexString(); C.sky(o); }; m.clean(() => C.sky(C.DAY));

      // ===== mở màn: tấm biển to bị nhựa cây che mất dấu
      const intro = async () => {
        m.freeze(true); const s = prop(p => { p.at(0, 0, 0, 0, q => { for (const x of [-1.9, 1.9]) q.cyl(x, 0, -.2, .22, 5.2, '#8a5a34', { seg: 8 }); q.box(0, 1.9, 0, 5.2, 2.7, .3, '#d9a866'); q.box(0, 2.05, .12, 4.8, 2.4, .1, '#fff3d6'); q.sign(0, 2.1, .2, 'cau', { w: 4.2, h: 2.1, bg: 'none', fg: INK, board: false }); drip(q, .1, 4.15, .32, 1.7); drip(q, -1.7, 4.55, .2, 1); drip(q, 1.8, 4.5, .2, 1.1); }); }, -1, 4.4, { sr: 2.4 });
        m.shot({ x: X + .6, z: Z + 4, y: 2.6, yaw: 0, dist: 14, pitch: .26 }); await m.say(P.sap);
        const l = m.label(G.el('div', '', ''), { x: X - 1, y: 5.6, z: Z + 4.6 }, { far: 300, ref: 26, min: .9, max: 1 }); l.el.firstChild.style.cssText = STONE; l.el.firstChild.innerHTML = ['câu', 'cầu', 'cẩu'].map(w => pic(w, 64)).join('<span>?</span>') + '<span>?</span>'; await m.say(P.demo); l.remove();
        await m.say(P.go); s.remove(); m.shot(null); m.freeze(false);
      };

      // ===== thắp đèn lồng theo tiếng cú gọi
      const lamps = async () => {
        sneak(-3.4, -1.4); m.freeze(true); m.shot({ x: X, z: Z + 2, y: 3, yaw: 0, dist: 21, pitch: .36 }); const o = prop(owl, [-3.3, 0, -2.35][lv - 1], -.6, { sr: .8, s: 1.1 }), fl = prop(flies, 0, 2, { shadow: false }); await Promise.all([m.tween(1600, sky), m.say(P.night)]); m.freeze(false);
        let seq, items; const c5 = ['#ee4350', '#2f7de1', '#1f9d55', '#9a4fd0', '#d96c0c'];
        if (lv < 3) { const f = fams.find(k => lv === 1 || k.length > 3); fams.splice(fams.indexOf(f), 1); seq = mix(f.slice(0, 3)); items = [...seq.map((w, pos) => ({ w, pos })), ...(lv === 2 ? [{ w: f[3] }] : [])]; }
        else { const ts = mix([1, 2, 3, 4, 5]); items = ts.map((t, i) => ({ w: one(KIN[t]), ...(i < 3 ? { pos: i } : {}) })); seq = items.slice(0, 3).map(x => x.w); }
        items.forEach((x, i) => { x.y = .4; x.col = c5[i % 5]; x.build = p => p.at(-1.2, 0, -2, 0, q => lantern(false, x.col, 1.5)(q)); x.html = lv === 1 ? face(x.w) : lv === 2 ? ink(x.w) : `<span style="display:flex;flex-direction:column;align-items:center;font-size:44px;line-height:1.25">${pic(x.w, 70)}${sap(x.w)}</span>`; });
        const hint = lv === 1 ? m.label(G.el('div', '', ''), { x: X + 3.3, y: 4.6, z: Z + .5 }, { far: 300, ref: 26, min: .62, max: .7 }) : null, dot = k => { if (hint) [...hint.el.firstChild.children].forEach((e, i) => { e.style.background = i === k ? GOLD : ''; }); }; if (hint) { hint.el.firstChild.style.cssText = STONE; hint.el.firstChild.innerHTML = seq.map(w => `<span style="border-radius:14px;padding:0 6px">${pic(w, 58)}</span>`).join(''); }
        let k = 0, spelt = false; const word = i => (lv === 3 ? mark(tone(seq[i])) : seq[i]), lit = [];
        await m.order(calm({ key: 'den-' + seq.map(slug).join('-'), label: lv === 3 ? 'Thắp đèn theo dấu: ' + seq.map(w => TN[tone(w)]).join(', ') : 'Nghe dấu, thắp đèn: ' + seq.join(', '), items, gap: lv === 1 ? 6.6 : lv === 2 ? 5.6 : 4.7, shot: { y: 2.8, dist: lv === 1 ? 20 : 22, pitch: .42 },
          ask: async again => { if (again && k) return m.say([P.now, word(k)]); await m.say(lv === 3 ? P.owl3 : P.owl); for (let i = 0; i < 3; i++) { dot(i); await m.say(word(i)); } dot(-1); },
          explain: (x, i) => { hint2 = lv === 3 ? L.callT(tone(seq[i])) : L.need(seq[i]); return m.say(L.tone(x.w)); }, brief: (x, i) => { spelt = true; return m.say(sp(seq[i])); },
          placed: async (x, i) => { k = i + 1; const s = m._last, r = m.prop(lantern(true, x.col, 1.5), s.x - 1.2, .46, s.z - 2, { shadow: false }); shine(r.g, 1.2, 5.35, .6, 2.6); lit.push(r); G.sfx('star'); if (lv > 1 && !spelt) await m.say(x.w); spelt = false; }, after: P.lit }));
        // đèn đã thắp ở lại rừng tới hết truyện
        o.remove(); lit.forEach((r, i) => { r.remove(); shine(prop(lantern(true, c5[i]), ...[[-3.4, -2.7], [4.6, -2.7], [-13.2, -1.5]][i]).g, 1.2, 3.85, .5, 1.5).forEach(e => { e.material.opacity = .55; }); }); if (hint) hint.remove(); await m.tween(1500, u => sky(1 - u)); fl.remove();
      };

      // ===== bắc cầu: mỗi thanh gỗ là một dấu, xoay cho đúng thì cầu liền
      const bridge = async () => {
        sneak(11.6, .2); const BZ = 2.5; let set, S3 = null;
        if (lv < 3) { const f = fams.shift(), w3 = f.slice(0, 3), all = lv === 2 ? f : w3; set = mix(w3).map(w => ({ w, all: mix(all) })); } else { S3 = one(SENT); set = S3.map(l => ({ w: l[0], all: mix(l) })); }
        const n = set.length, sw = 15 / n, cx = i => -7.5 + sw * (i + .5), riv = prop(river, 0, 0, { shadow: false }), posts = prop(stakes(Array.from({ length: n + 1 }, (_, i) => -7.5 + i * sw)), 0, BZ, { shadow: false });
        set.forEach((s, i) => { s.x = cx(i); s.fix = lv === 1 && i === 0; do s.k0 = Math.floor(Math.random() * s.all.length); while (s.all[s.k0] === s.w); if (s.fix) s.k0 = s.all.indexOf(s.w); s.k = s.k0; s.lab = m.label(G.el('div', '', ''), { x: X + s.x, y: 4.35, z: Z + BZ }, { far: 300, ref: 25, min: .6, max: s.w.length > 3 ? .7 : .88 }); s.lab.el.firstChild.style.cssText = STONE; });
        const cur = s => s.all[s.k], draw = s => { if (s.log) s.log.remove(); s.log = m.prop(logShape(tone(cur(s)), sw * .37), X + s.x, 1.95, Z + BZ, { shadow: false }); s.lab.el.firstChild.innerHTML = (lv < 3 ? pic(s.w, 58) : '') + ink(cur(s)) ; if (s.pad) s.pad.card.innerHTML = '<span style="font-size:52px">🔄</span>'; };
        const lightUp = async (s, t) => { const e = s.lab.el.firstChild; e.style.background = '#ffe98a'; try { await m.say(t); } finally { e.style.background = 'rgba(255,250,240,.96)'; } };
        await m.make({ key: 'cau-' + set.map(s => slug(s.w)).join('-'), label: 'Bắc cầu bằng dấu: ' + set.map(s => s.w).join(', '), shot: { y: 3, z: -2.7, dist: 22.5, pitch: .42 }, okAt: [10, 3.4],
          build(api) { set.forEach(s => { if (!s.fix) s.pad = api.pad(s.x, .9, '🔄', async q => {      // xoay xong thì lùi khỏi ô, để chạm lại là xoay tiếp
             s.k = (s.k + 1) % s.all.length; draw(s); const r = s.log; m.tween(260, u => r.g.scale.setScalar(.7 + u * .3)).catch(() => {}); C.freeze(true); try { await Promise.all([lightUp(s, cur(s)), m.walk(q.x, q.z + 2.7)]); } finally { C.freeze(false); } }, { y: 1, r: 1.6 }); draw(s); }); },
          check: () => set.find(s => cur(s) !== s.w) || true, reset() { set.forEach(s => { if (cur(s) !== s.w) { s.k = s.k0; draw(s); } }); }, wrong() { set.forEach((s, i) => { s.k = i === n - 1 ? s.k0 : s.all.indexOf(s.w); draw(s); }); },
          async solve(fast) { for (const s of set) { if (cur(s) === s.w) continue; s.k = s.all.indexOf(s.w); draw(s); if (!fast) { G.sfx('pop'); await lightUp(s, s.w); await m.nap(300); } } },
          ask: async () => { await m.say(lv === 3 ? P.bridge3 : P.bridge); if (lv === 3) await m.say(sent(S3)); else for (const s of set) if (!s.fix) await lightUp(s, s.w); },
          explain: s => m.say([L.tone(cur(s)), L.need(s.w)]), brief: s => m.say(sp(s.w)) });
        // gỗ nằm xuống thành cầu, bé đi qua
        m.freeze(true); m.shot({ x: X, z: Z + 3.2, y: 2, yaw: 0, dist: 18, pitch: .34 }); set.forEach(s => s.lab.remove()); const dk = [];
        for (const s of set) { s.log.remove(); const d = prop(deck(sw - .1), s.x, BZ, { y: 2.2, shadow: false }); dk.push(d); d.move(d.x, .16, d.z, 420).catch(() => {}); await m.nap(260); G.sfx('pop'); }
        const up = () => { for (const a of [C.hero.a, C.pal.a]) if (a && Math.abs(a.root.position.x - X) < 7.8 && Math.abs(a.root.position.z - Z - BZ) < 1.4) a.root.position.y += .36; }; W0.ticks.add(up); m.clean(() => W0.ticks.delete(up));
        C.pal.spot = { x: X + 10.8, z: Z + BZ + 1.6 }; await Promise.all([m.walk(X + 9.2, Z + BZ + .2), m.say(P.bridgeOk)]); C.pal.spot = null; m.shot({ x: X, z: Z + BZ, y: 1.8, yaw: .35, dist: 14, pitch: .3 }); await m.walk(X, Z + BZ); await m.walk(X - 9.4, Z + BZ); W0.ticks.delete(up);
        // cầu nhỏ còn lại bên hồ
        [riv, posts, ...dk].forEach(r => r.remove()); prop(p => { p.at(0, 0, 0, 0, q => { q.slab(0, 0, 5, 1.7, '#e6cf9a', .17); q.slab(0, 0, 4.8, 1.2, '#4fc0ee', .2); q.at(0, .2, 0, PI / 2, e => { deck(2.6)(e); }, .8); }); }, -11.4, .2, { shadow: false }); m.shot(null); m.freeze(false);
      };

      // ===== mức 2: cắm biển đúng chỗ, cùng chữ mà khác dấu
      const plant = async () => {
        sneak(3.2, -1.2); const f = fams.shift().slice(0, 3), bins = mix(f); let n = 0;
        await m.sort(calm({ key: 'bien-' + f.map(slug).join('-'), label: 'Cắm biển: ' + f.join(', '), gap: 7, shot: { y: 2.6, dist: 19, pitch: .46 }, bins: bins.map(w => ({ id: w, w, y: 2.4, html: pic(w, 104), build: p => p.at(0, 0, -2.1, 0, q => board(q, '')) })), items: f.map(w => ({ bin: w, w, html: `<span style="font-size:58px">${ink(w)}</span>` })),
          ask: P.signs, show: it => m.say(it.w), explain: (it, b) => { hint2 = L.tone(it.w); return m.say(L.spot(b.w)); }, brief: it => m.say(sp(it.w)),
          placed: async (it, api) => { const c = api.bins[bins.indexOf(it.w)]; c.innerHTML = `<span style="font-size:52px">${face(it.w, 74)}</span>`; prop(p => board(p, it.w), -12.5, 2 + n++ * 2, { ry: .35, s: .85 }); await m.nap(500); }, after: P.signsOk }));
      };
      // ===== mức 3: cùng dấu thì về chung lều
      const camp3 = async () => {
        sneak(3.2, -1.2); const ts = mix([1, 2, 3, 4, 5]).slice(0, 3), c = ['#ff7a6b', '#4fb0f0', '#7ed957'], items = mix(ts.flatMap(t => pick(KIN[t], t === ts[0] ? 2 : 1)));
        const bins = ts.map((t, i) => ({ id: t, w: REP[t], y: .5, html: face(REP[t], 66), build: pup(c[i]) }));
        await m.sort(calm({ key: 'leu-' + ts.map(t => TN[t]).join('-').normalize('NFD').replace(/[\u0300-\u036f]/g, ''), label: 'Cùng dấu về chung lều: ' + ts.map(t => TN[t]).join(', '), gap: 7, shot: { y: 2.8, dist: 20, pitch: .44 }, bins, items: items.map(w => ({ w, bin: tone(w), html: pic(w, 84) })),
          ask: async again => { await m.say(P.same); if (!again) for (const b of bins) { const e = (W0.pads.find(s => s.o === b) || {}).card; if (e) e.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14)', background: '#ffe98a' }, { transform: 'scale(1)' }], 900); await m.say(b.w); } }, show: it => m.say(it.w), explain: (it, b) => { hint2 = L.tone(it.w); return m.say(L.tone(b.w)); }, brief: it => m.say(sp(it.w)),
          placed: async (it, api) => { const e = api.bins[ts.indexOf(it.bin)]; let r = e.querySelector('.kq'); if (!r) { r = G.el('div', 'kq', ''); r.style.cssText = 'display:flex;gap:6px;justify-content:center;line-height:1'; e.appendChild(r); } r.insertAdjacentHTML('beforeend', pic(it.w, 46)); await m.nap(350); }, after: P.sameOk }));
      };

      // ===== lên xe treo biển khắp phố: hai nơi cùng chữ, khác dấu
      const trip = async () => {
        await m.ride('buggy', { say: P.ride }); put(X + 3.2, Z - 1.2);
        const ps = mix(PAIR), two = lv === 3 && ps[0].concat(ps[1]).includes('cá') && ps[0].concat(ps[1]).includes('voi') ? [ps[0], ps[2]] : [ps[0], ps[1]], mail = mix(two[0]), places = lv === 1 ? mail : lv === 2 ? [...mail, one(two[1])] : mix([...two[0], ...two[1]]), jobs = lv === 3 ? [one(two[0]), one(two[1])] : mail; let n = 0;
        for (const w of places) { const b = C.blocks[AT[w][0]]; if (w === 'cà') m.prop(eggs, b.x + 6.4, 0, b.z + 2); m.prop(p => { for (const x of [-1.5, 1.5]) p.cyl(x, 0, 0, .15, 3.4, '#8a5a34', { seg: 7 }); p.box(0, 3.25, 0, 3.5, .18, .2, '#8a5a34'); }, b.x - 5, 0, b.z + 2.4); }
        const lab = w => (lv === 1 ? `<span style="font-size:58px">${face(w, 80)}</span>` : lv === 2 ? pic(w, 104) : `<span style="font-size:80px">${ink(w)}</span>`);
        await m.sort({ key: 'treo-' + places.map(slug).sort().join('-'), label: 'Treo biển: ' + jobs.join(', ') + ' (' + places.join(', ') + ')', bins: places.map(w => ({ id: w, w, at: AT[w][0], y: 5.2, html: lab(w) })), items: jobs.map(w => ({ bin: w, w, build: p => p.at(0, -.6, 0, 0, q => { q.box(0, 0, 0, 2.6, 1.5, .16, '#d9a866'); q.box(0, .1, .07, 2.4, 1.3, .05, '#fff3d6'); q.sign(0, .16, .14, lv === 3 ? bare(w) : w, { w: 2.2, h: 1.15, bg: 'none', fg: INK, board: false }); if (lv === 3) drip(q, -.1, 1.25, .2, .9); }) })),
          ask: async again => { if (!again) { if (lv > 1) await m.say(P.post); for (const w of places) { const b = C.blocks[AT[w][0]]; m.shot({ x: b.x, z: b.z + 1, y: 4, yaw: 0, dist: 32, pitch: .42 }); await m.nap(700); await m.say(doc(w)); await m.nap(250); } m.shot(null); } await m.say(lv === 3 ? P.trip3 : P.trip); }, show: it => m.say(lv === 3 ? AT[it.w][1] : doc(it.w)),
          explain: (it, b) => m.say(lv === 3 ? [L.place(b.w), AT[it.w][1]] : [L.place(b.w), L.tone(it.w)]), brief: it => m.say(sp(it.w)),
          placed: async it => {
            const b = C.blocks[AT[it.w][0]], lbs = W0.pads.map(s => s.lab), who = W0.npcs.find(k => k.def.block === AT[it.w][0]); restore(who); put(b.x + 4.2, b.z + 2.2); lbs.forEach(l => { l.hide = true; }); m.shot({ x: b.x - 1.2, z: b.z + 4, y: 2.4, yaw: 0, dist: 14, pitch: .3 }); const s = m.prop(p => { p.box(0, 0, 0, 3, 1.7, .18, '#d9a866'); p.box(0, .1, .08, 2.8, 1.5, .05, '#fff3d6'); p.sign(0, .18, .15, it.w, { w: 2.6, h: 1.35, bg: 'none', fg: tone(it.w) ? COL[tone(it.w)] : INK, board: false }); }, b.x - 5, 7, b.z + 2.5, { shadow: false });
            if (who) m.npcTo(who.id, b.x - 1.6, b.z + 2.6, 12).catch(() => {}); await s.move(b.x - 5, 1.45, b.z + 2.5, 700); G.sfx('star'); if (who) who.anim = 'cheer'; await m.say(THX[n % 2], who && who.id); if (who) who.anim = 'idle'; keg.wiggle = true; await m.say(n++ ? P.b2 : P.b1, '_'); lbs.forEach(l => { l.hide = false; }); m.shot(null);
          } });
        await m.go({ x: X - 8, z: Z + 21 }, { say: P.back, icon: '🏕️' }); m.unride(); await m.go('camp');
      };

      // ===== nhặt bánh quy: khác một cái dấu là thành tên khác
      const cookies = async () => {
        sneak(9.4, -1.6); const jr = prop(jar, 3.4, -.4, { sr: 1.5 }); let n = 0, items, ask, exp, brief, label, note;
        if (lv === 1) { const f = fams.shift().slice(0, 3), [w, a, b] = mix(f); items = [w, w, w, a, a, b].map(x => ({ w: x, ok: x === w })); ask = [P.col1, w]; exp = o => [L.tone(o.w), L.need(w)]; brief = () => sp(w); label = 'Nhặt bánh ghi tiếng ' + w; note = face(w, 60); }
        else if (lv === 2) { const used = new Set(), ps = []; for (const p of mix(ANI2)) if (ps.length < 3 && !(p.includes('bò') && used.has('gà'))) { ps.push(p); p.forEach(w => used.add(w)); } items = ps.flatMap(([a, b]) => [{ w: a, ok: true }, { w: b, ok: false }]); ask = P.col2; exp = o => L.thing(o.w); brief = o => sp(o.w); label = 'Nhặt tên con vật: ' + ps.map(p => p[0]).join(', '); note = '🐾 = ?'; }
        else { const t = one([1, 2]), q = ANI3[t]; items = [...pick(q.ok, 3).map(w => ({ w, ok: true })), ...pick(q.tone, 2).map(w => ({ w, ok: false })), ...pick(q.thing, 2).map(w => ({ w, ok: false }))]; ask = L.col3(t); exp = o => (isAni(o.w) ? [L.tone(o.w), L.needT(t)] : L.thing(o.w)); brief = o => sp(o.w); label = 'Nhặt con vật có ' + mark(t); note = `🐾 + <span style="color:${COL[t]}">${mark(t)}</span>`; }
        const nt = KB.note(m, note, { x: X - 3.4, y: 3.2, z: Z - .6 }, { size: 46 }), spots = mix(items.length > 6 ? [[-10, 3], [-3.3, 3], [3.3, 3], [10, 3], [-6.7, 8.8], [0, 8], [6.7, 8.8]] : [[-10, 3], [-3.3, 3], [3.3, 3], [10, 3], [-6.7, 8.6], [6.7, 8.6]]).map(([a, b]) => ({ x: X + a, z: Z + b }));
        items.forEach(o => { o.build = p => { cookie(1.7)(p); }; o.y = 1; o.html = ink(o.w); });
        await m.collect({ key: 'banh-' + lv + '-' + items.filter(o => o.ok).map(o => slug(o.w)).sort().filter((x, i, a) => a.indexOf(x) === i).join('-'), label, items, spots, shot: { x: X, z: Z + 6.4, y: 1.8, yaw: 0, dist: 21, pitch: .56 }, ask: async again => { if (!again) await m.say(P.mess); await m.say(ask); }, explain: o => m.say(exp(o)), brief: o => m.say(brief(o)),
          found: async () => { const s = m._last, c = m.prop(cookie(1.1), s.x, .3, s.z, { shadow: false }), i = n++; await c.move(X + 3.4 + (i - 1) * .45, .85 + i * .12, Z - .4, 380, 2.4); }, after: P.jar }); nt.remove(); void jr;
      };

      // ===== mẩu giấy chỉ chỗ giấu: hồ, hố hay hổ?
      let end = null, bit = null, clearSpot = null; const hide = async () => {
        put(X + 13, Z - 9.1); const w = one(HO), kin = one(KIN3[w]), at = { hồ: [-8.6, .4], hố: [0, 3.4], hổ: [8.6, 1.2] }; const hp = prop(hole, 0, .1, { shadow: false }), tg = prop(tiger, 8.6, -2.1, { sr: 1.8 }); clearSpot = () => { hp.remove(); tg.remove(); }; pop(tg).catch(() => {});
        const nt = KB.note(m, `<span style="display:flex;align-items:center;gap:14px"><span style="font-size:40px">🗺️</span>${lv === 1 ? face(w, 62) : lv === 2 ? sap(w) : `<span style="font-size:38px">cùng dấu với</span>${pic(kin, 62)}`}</span>`, { x: X, y: 7, z: Z + 1 }); if (hyp(P0.x - X, P0.z - Z - 12.6) > 1.5) { m.freeze(true); await m.walk(X, Z + 12.6); m.freeze(false); }
        await m.choose(calm({ key: 'giau-' + slug(w) + (lv === 3 ? '-' + slug(kin) : ''), label: lv === 3 ? `Chỗ giấu cùng dấu với ${kin}: ${w}` : 'Đi tới chỗ: ' + w, shot: { x: X, z: Z + 3, y: 3.6, yaw: 0, dist: 23, pitch: .4 }, options: HO.map(x => ({ ok: x === w, w: x, at: { x: X + at[x][0], z: Z + at[x][1] }, y: 3.4, html: lv === 1 ? `<span style="font-size:58px">${face(x, 72)}</span>` : `<span style="font-size:76px">${ink(x)}</span>` })),
          ask: () => m.say(lv === 3 ? [P.note3, kin] : [P.note, w]), explain: o => { hint2 = lv === 3 ? L.tone(kin) : L.need(w); return m.say(L.tone(o.w)); }, brief: () => m.say(lv === 3 ? [sp(kin), L.also(w, tone(kin))] : sp(w)) }));
        nt.remove(); end = at[w];
      };

      // ===== dấu chân màng và bánh quy cắn dở dẫn ra sau lều
      const track = async () => {
        const pts = [[end[0], end[1] + .6], [end[0] + (end[0] > 5 ? 1 : 3.4), 3.4], ...(end[0] < 5 ? [[8.4, 3]] : []), [11.6, .4], [13.4, -3.4], [13.2, -7.6]], foot = [], bis = []; let odd = 0, acc = 0;
        for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], len = hyp(c - a, d - b), yaw = Math.atan2(c - a, d - b); for (let u = acc; u < len; u += 1.5) { const s = odd++ % 2 ? .42 : -.42, x = a + (c - a) * u / len, z = b + (d - b) * u / len; foot.push([x + Math.cos(yaw) * s, z - Math.sin(yaw) * s, yaw]); if (odd % 5 === 3) bis.push([x - Math.cos(yaw) * 1.2, z + Math.sin(yaw) * 1.2]); } acc = .3; }
        m.freeze(true); m.shot({ x: X + end[0] + 1.6, z: Z + end[1] + .4, y: 1, yaw: 0, dist: 12.5, pitch: .52 }); for (let i = 0; i < 3; i++) { prop(p => foot.slice(i * 3, i < 2 ? i * 3 + 3 : undefined).forEach(([x, z, y]) => p.at(x, .17, z, y, KB.foot, 1.35)), 0, 0, { shadow: false }); G.sfx('pop'); await m.nap(260); } prop(p => bis.forEach(([x, z]) => p.at(x, .1, z, x, KB.biscuit, 1.1)), 0, 0, { shadow: false }); await m.say(P.gone); await m.say(P.web); m.shot(null); m.freeze(false);
        await m.go({ x: X + 11.6, z: Z + .8 }, { say: P.trail, icon: '👣', r: 2.6 }); bit = prop(KB.piece(2), 12.6, -7.3, { ry: .25, s: .85, y: .25, shadow: false }); await m.go({ x: X + 13.4, z: Z - 5.4 }, { say: P.trail2, icon: '👣', r: 1.6 });
      };

      const finale = async () => {
        const kx = X + 13, kz = Z - 9.1; m.freeze(true); C.pal.spot = { x: X + 13.2, z: Z - 3.4 }; m.shot({ x: kx - .1, z: kz + 1.5, y: 1.2, yaw: .04, dist: 12, pitch: .92 });       // nhìn từ trên xuống, không thì lều và cây che mất prop(p => { for (const [x, z, s] of [[-.9, 1.5, .9], [.95, 1.1, 1], [.2, 2.1, .7]]) p.at(x, .05, z, x * 3, KB.biscuit, s); }, 13, -9.1, { shadow: false }); await m.say(P.found, '_');
        bit.remove(); const b = await KB.gotPiece(m, 2, { x: kx - .6, y: .6, z: kz + 1.9 }, { yaw: .04, dist: 13, pitch: .86, say: P.got, keep: true });
        const mp = b.el.querySelector('svg'); mp.insertAdjacentHTML('beforeend', `<g fill="none" stroke="#ee4350" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"><path d="M206 92Q196 132 150 142T108 160"/></g><path d="M120 146l-18 16 23 5" fill="none" stroke="#ee4350" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text x="66" y="184" font-size="52" text-anchor="middle">🦕</text>`); G.sfx('star'); await m.say(P.dino); b.remove();
        // cái thùng nhai bánh
        m.shot({ x: kx, z: kz + .7, y: 1.2, yaw: .04, dist: 9, pitch: .84 }); await m.nap(500); keg.talking = true; keg.wiggle = true; const cr = m.prop(p => { for (let i = 0; i < 7; i++) p.part(Math.cos(i * .9) * .5, 2.1, Math.sin(i * .9) * .5, q => q.box(0, 0, 0, .16, .12, .16, '#e0a458', { ry: i }), (g, t) => { const u = (t * 1.3 + i * .29) % 1, a = i * .9; g.position.set(Math.cos(a) * (.4 + u * 1.3), 2.1 + Math.sin(u * PI) * .9 - u * 1.9, Math.sin(a) * (.4 + u * 1.3)); g.rotation.x = u * 6; }); }, kx, 0, kz, { shadow: false }); G.sfx('pop'); await m.say(P.crunch, '_'); cr.remove(); keg.talking = false; await m.say(P.who, '_');
        // quây quần bên lửa trại, thùng lại biến mất
        clearSpot(); m.shot({ x: X + 1.6, z: Z - 1.6, y: 2.1, yaw: 0, dist: 13.5, pitch: .24 }); if (C.auto !== 'walk' && C.auto) C.tp(X - 2, Z - .6); else await m.walk(X - 2, Z - .6); put(X + 14, Z + 1); C.pal.spot = { x: X - .4, z: Z - .2 }; me.x = X + 9; me.z = Z + 1.6; await Promise.all([m.tween(1200, u => sky(u * .75)), m.npcTo('ncamp', X + 6, Z + .2, 6)]);
        for (let i = 0; i < 3; i++) prop(p => { p.cyl(0, 0, 0, .05, 1.7, '#b58350', { seg: 6 }); p.ball(0, 1.75, 0, .2, '#ffffff', { seg: 8 }); p.ball(0, 2.05, 0, .2, ['#ffc2d6', '#fff3c9', '#cfe9ff'][i], { seg: 8 }); }, [-1, 1.7, 3.6][i], -1.2 + (i % 2) * .3, { shadow: false }); prop(flies, 1, 0, { shadow: false }); P0.yaw = 0; me.anim = 'cheer'; await m.say(P.fire); me.anim = 'idle';
        C.play('cheer', 1600); const h = m.prop(hat, X + 6, 2.8, Z + .2, { shadow: false }); await h.move(P0.x, 2.62, P0.z, 800, 1.6); h.remove(); m.carry({ build: hat }); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); await m.say(P.hat);
        put(X + 3.2, Z + 2.6); await m.nap(500); await m.tween(1500, u => { keg.g.position.x = X + 3.2 + 13 * u; keg.g.position.y = .14 + Math.abs(Math.sin(u * 16)) * .3; }); put(X + 18, Z + 2.6); await m.say(P.lost, '_');       // thùng tự nhảy ra khỏi hình, bé đứng yên nên không dùng aim
      };

      await intro(); if (lv === 3) await camp3(); await lamps(); await bridge(); if (lv === 2) await plant(); await trip(); await cookies(); await hide(); C.el.querySelector('.CT-top').hidden = true; await track(); await finale();
    },
    lines: () => {
      const u = (...l) => [...new Set(l.flat(3))], need = u(FAM.map(f => f.slice(0, 3)), SENT.map(z => z.map(x => x[0])), HO), kin = u(Object.values(KIN), Object.values(REP)), ani = u(Object.values(ANI3).map(q => [q.ok, q.tone])), all = u(Object.keys(W), FAM, SENT), put = Object.keys(AT);
      return u(Object.values(P), THX, SENT.map(sent), [1, 2, 3, 4, 5].map(t => [mark(t), L.callT(t)]), [1, 2].map(t => [L.col3(t), L.needT(t)]), all, u(need, kin, ani, put, ANI2, ANI3[1].thing, ANI3[2].thing, Object.values(KIN3)).map(sp), u(FAM, SENT, HO, kin, ani, put, Object.values(KIN3)).map(L.tone), need.map(L.need),
        u(FAM.map(f => f.slice(0, 3))).map(L.spot), u(ANI2.map(p => p[1]), ANI3[1].thing, ANI3[2].thing).map(L.thing), put.map(w => [L.place(w), AT[w][1]]), HO.map(w => L.also(w, tone(w))), doc('sáo'));
    } });
  KB.k2 = { W, FAM, SENT, KIN, REP, AT, PAIR, ANI2, ANI3, KIN3, HO, P, L, tone, bare, seat, sp, ink, isAni, THX };       // cho máy kiểm kho câu
})();

