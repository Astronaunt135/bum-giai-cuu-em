// Bác Sĩ Sách (Bum): sách ốm vì rụng hai chữ cuối ck, ll, ss. Bé chữa sách, chở sách về đúng nhà; Sâu Bé lỡ gặm chữ thì lớn dần rồi hoá bướm
(function () {
  const G = window.G, C = G.CITY, N = G.NUM, EN = C.EN, PI = Math.PI, K = '#2b2140', pick = a => a[Math.floor(Math.random() * a.length)], other = (a, x) => G.shuffle(a.filter(y => y !== x));
  // cách viết từng âm rời, giống lessons3_sounds.js
  const SND = { b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll', o: 'aw', r: 'rrr', s: 'ssss', ss: 'ssss', u: 'uh' }, S = x => EN(SND[x]), ENDS = ['ck', 'll', 'ss'];

  // ---------- hình
  const svg = s => `<svg viewBox="0 0 100 100">${s}</svg>`, st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const DOLL = svg(`<path d="M30 58q20-14 40 0l12 36H18z" fill="#ff7f8f" ${st}/><path d="M24 36q-4-30 26-30t26 30l4 18H20z" fill="#a9643a" ${st}/><circle cx="50" cy="36" r="20" fill="#ffd9b8" ${st}/><circle cx="43" cy="36" r="3" fill="${K}"/><circle cx="57" cy="36" r="3" fill="${K}"/><path d="M44 45q6 5 12 0" fill="none" ${st}/><path d="M40 10l10 6 10-6v12l-10-5-10 5z" fill="#ffd23f" ${st}/>`);
  const HILL = svg(`<path d="M4 86Q24 20 52 20t44 66z" fill="#6cc95a" ${st}/><path d="M50 86q-14-20 2-34t0-30" fill="none" stroke="#f3d9a0" stroke-width="8"/><path d="M50 20V4l18 6-18 7" fill="#ff5d6c" ${st}/>`);
  const ROCK = svg(`<path d="M8 82l8-34 24-24 30 4 22 28 2 26z" fill="#a9b2c2" ${st}/><path d="M40 24l6 26-18 32M46 50l28 6" fill="none" stroke="#7d879b" stroke-width="4"/>`);
  const GLASS = svg(`<path d="M22 12h56l-8 78H30z" fill="#dff5ff" ${st}/><path d="M35 26l4 48" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="12" rx="28" ry="6" fill="#f4fcff" ${st}/>`);
  const CROSS = svg(`<path d="M20 34l14-14 16 16 16-16 14 14-16 16 16 16-14 14-16-16-16 16-14-14 16-16z" fill="#ff4d5e" ${st}/>`);
  // từ -> [phần đầu, âm cuối, hình, các âm rời (nếu đánh vần được bằng âm rời)]
  const W = {
    duck: ['du', 'ck', '🦆', 'd,u,ck'], sock: ['so', 'ck', '🧦', 's,o,ck'], lock: ['lo', 'ck', '🔒', 'l,o,ck'], rock: ['ro', 'ck', ROCK, 'r,o,ck'], clock: ['clo', 'ck', '⏰', 'c,l,o,ck'], truck: ['tru', 'ck', '🚚'],
    bell: ['be', 'll', '🔔', 'b,e,ll'], doll: ['do', 'll', DOLL, 'd,o,ll'], hill: ['hi', 'll', HILL, 'h,i,ll'], ball: ['ba', 'll', '⚽'], shell: ['she', 'll', '🐚'],
    kiss: ['ki', 'ss', '😘', 'k,i,ss'], cross: ['cro', 'ss', CROSS, 'c,r,o,ss'], dress: ['dre', 'ss', '👗'], glass: ['gla', 'ss', GLASS],
  };
  const ALL = Object.keys(W), end = w => W[w][1], snd = w => (W[w][3] || '').split(',').filter(Boolean), of = (e, f) => ALL.filter(w => end(w) === e && (!f || f(w))), short = w => snd(w).length === 3;
  const PLAIN = { cat: '🐱', dog: '🐶', bus: '🚌', sun: '☀️', pig: '🐷', bed: '🛏️' };                      // từ không có chữ đôi ở cuối
  const SICK = { duck: 'ss', sock: 'll', clock: 'ss', bell: 'ss', shell: 'ck', doll: 'ss', dress: 'll', glass: 'ck', truck: 'll' };   // dán nhầm băng
  const SPELL = { sock: ['soc', 'll'], duck: ['duc', 'ss'], clock: ['cloc', 'ss'], truck: ['truc', 'll'], bell: ['bel', 'ss'], doll: ['dol', 'ss'], shell: ['shel', 'ck'], dress: ['dres', 'll'], glass: ['glas', 'ck'] };
  const RIDDLE = { sock: 'Cái gì con đi vào chân cho ấm?', duck: 'Con gì bơi dưới ao, kêu cạp cạp?', clock: 'Cái gì có kim, chỉ cho con mấy giờ?', bell: 'Cái gì con lắc thì kêu leng keng?', ball: 'Cái gì tròn tròn, con đá trên sân?', dress: 'Bạn gái mặc cái gì liền thân, xoè xoè?', kiss: 'Mẹ đặt cái gì lên má con trước khi ngủ?' };

  const img = (a, k) => (/^</.test(a) ? a.replace('<svg', `<svg style="width:${k}px;height:${k}px"`) : `<span style="font-size:${k * .84}px;line-height:${k}px;height:${k}px">${a}</span>`);
  // hai chữ cuối nằm trên một miếng băng dán
  const tape = (t, k) => `<span style="display:inline-block;min-width:${k * 1.15}px;text-align:center;background:${t ? '#ffd97a' : '#fff'};color:#d92f45;border:${Math.max(3, k * .06)}px ${t ? 'solid #e8964a' : 'dashed #d92f45'};border-radius:${k * .28}px;margin-left:3px;padding:0 ${k * .1}px;line-height:1.05">${t || '&nbsp;'}</span>`;
  const word = (a, e, k) => `<span style="font-size:${k}px;line-height:1.15;display:flex;align-items:center">${a}${e == null ? '' : tape(e, k)}</span>`;
  const col = (...x) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${x.join('')}</div>`, row = (...x) => `<div style="display:flex;align-items:center;gap:16px">${x.join('')}</div>`;
  const book = (w, e) => col(img(W[w][2], 66), word(W[w][0], e, 42));

  // ---------- lời
  const P = {
    two: 'Hai chữ trên băng dán đọc chung một âm.', sort1: 'Con mang sách tới kệ có hai chữ cuối giống nhé.', sort2: 'Sách mất chữ cuối rồi. Con nghe âm cuối để chọn kệ nhé.', sort3: 'Con mang sách tới hình có âm cuối giống nhau nhé.', bins: 'Con nghe tên ba hình này nhé.',
    put: 'Con để sách ở kệ có âm', hang: 'Từ này kết thúc bằng âm', slow: 'Mình nghe từng âm nhé.', hear: 'Con nghe lại từ này.', last: 'Âm cuối là',
    clue: 'Ơ, vụn giấy rơi thành vệt kìa! Con đi theo xem ai nhé.', worm: ['A, Sâu Bé đây rồi!', 'Sâu Bé đói quá, lỡ gặm mất chữ cuối.', 'Sâu Bé xin lỗi. Từ giờ Sâu Bé chỉ ăn lá thôi!'],
    make: 'Con bước vào băng dán nào để chữa từ này?', none: 'Con chưa dán băng nào cả.', stuck: 'Con dán băng đọc là', make3: 'Sách này mất cả hình. Con nghe từng âm nhé.', how3: 'Con chọn phần đầu, rồi chọn băng dán.', head: 'Phần đầu chưa đúng. Con nghe các âm đầu nhé.', healed: 'Sách khỏi ốm rồi!',
    col1: 'Con nhặt mọi sách có âm cuối này nhé.', col2: 'Con nhặt mọi từ có hai chữ cuối đọc một âm nhé.', one: 'Âm cuối của từ này chỉ viết một chữ thôi.', col3: 'Vài quyển dán nhầm băng rồi. Con nhặt quyển dán nhầm nhé.', fine: 'Quyển này dán đúng rồi con ạ.', notThis: 'Âm cuối của quyển này là', want: 'Mình đang tìm âm',
    ord: 'Con đi qua từng âm theo thứ tự để ghép từ này.', youS: 'Con chọn âm', o0: 'Âm đầu tiên là', o1: 'Âm ở giữa là', o2: 'Âm cuối cùng là',
    feed: 'Con cho Sâu Bé ăn mỗi âm một chiếc lá nhé.', listen: 'Con đếm xem từ này có mấy âm nhé.', because: 'Con biết vì hai chữ cuối chỉ đọc một âm.', yum: 'Măm măm! Sâu Bé no bụng, lớn thêm rồi!',
    spell: 'Con tìm quyển viết đúng từ này nhé.', miss: 'Quyển này viết thiếu. Cuối từ phải có hai chữ.', wrongEnd: 'Hai chữ cuối của quyển này đọc là', rule: 'Từ này viết hai chữ cuối, nhưng chỉ đọc một âm.',
    car: 'Sách khoẻ rồi! Con lên xe chở sách về nhà nhé.', far2: 'Trường Vui ở bên trái. Nhà Khủng Long ở bên phải.', far3: 'Trường Vui bên trái, Nhà Khủng Long bên phải, Nhà Của Con phía dưới.', del: 'Con chở sách tới nhà có chữ cuối đúng nhé.', book: 'Quyển sách này là', rid: 'Sách này là câu đố.', think: 'Con nói từ đó bằng tiếng Anh, rồi nghe âm cuối nhé.', ans: 'Đáp án là', house: 'Nhà này cần sách có âm',
    nschool: 'Đúng sách của thầy rồi! Cám ơn bác sĩ nhé!', nmuseum: 'Đúng sách của cô rồi! Cám ơn bác sĩ nhé!', nhome: 'Đúng sách của nhà mình rồi! Cám ơn bác sĩ nhé!', pop: 'Ồ, hình trong sách bay ra chào con!',
    back: 'Mình về Thư Viện nhé. Sâu Bé có chuyện lạ lắm!', coc: 'Sâu Bé quấn mình trong giấy ngủ khì. Con lại gần xem nhé!', fly: 'Sâu Bé hoá thành bướm rồi!', sci: 'Sâu ăn lá, lớn lên, nằm trong kén, rồi hoá bướm.',
  };
  const COUNT = ALL.filter(w => snd(w).length), nLeaf = [...new Set(COUNT.map(w => snd(w).length))];
  const got = g => `Con lấy ${N[g]} chiếc lá.`, has = n => `Từ này có ${N[n]} âm.`;
  const slow = w => (snd(w).length ? [P.slow, ...snd(w).map(S), EN(w)] : [P.hear, EN(w), EN(w)]), tail = w => [P.last, S(end(w))];

  // ---------- vật 3D
  const BC = ['#e8604c', '#2b8c98', '#ffc23f', '#6b5bd2', '#58b368', '#ff8fab'];
  const vol = (p, c, s = 1) => { p.box(0, .06 * s, -.04 * s, 1.02 * s, 1.36 * s, .34 * s, '#fff4d8'); for (const k of [-1, 1]) p.box(0, 0, k * .2 * s, 1.14 * s, 1.48 * s, .08 * s, c); p.box(-.55 * s, 0, 0, .1 * s, 1.48 * s, .44 * s, c); };
  const flatBook = c => p => { p.box(0, .02, 0, 1.7, .1, 1.3, c); p.box(0, .1, 0, 1.56, .22, 1.18, '#fff4d8'); p.box(0, .3, 0, 1.7, .1, 1.3, c); };
  const leaf = p => { p.ball(0, .7, 0, .62, '#5cc54a', { seg: 9, sy: .22, sz: .62, rz: .5 }); p.cyl(-.42, .1, 0, .06, .5, '#4a9438', { seg: 5, rz: -.4 }); p.box(0, .82, 0, .9, .04, .06, '#b7ec9c', { rz: .5 }); };
  const worm = p => {
    const g = ['#a5e35c', '#7fcf45']; for (let i = 0; i < 4; i++) { p.ball(.15 + i * .55, .5 + (i % 2) * .16, -i * .32, .5 - i * .04, g[i % 2], { seg: 11 }); for (const s of [-1, 1]) p.ball(.05 + i * .55 + s * .2, .08, .2 - i * .32, .12, '#ff9f43', { seg: 6 }); }
    p.part(-.1, .85, .3, q => {
      q.ball(0, .45, 0, .72, g[0], { seg: 14 }); for (const s of [-1, 1]) { q.ball(s * .27, .55, .56, .21, '#fff', { seg: 10 }); q.ball(s * .25, .54, .72, .11, K, { seg: 8 }); q.ball(s * .22, .6, .81, .04, '#fff', { seg: 5 }); q.ball(s * .5, .28, .5, .13, '#ff9fb2', { seg: 8, sz: .5 }); q.cyl(s * .25, 1.05, 0, .045, .5, '#4f9e30', { seg: 5, rz: -s * .35 }); q.ball(s * .43, 1.58, 0, .14, '#ffd23f', { seg: 8 }); }
      q.ball(0, .2, .66, .14, '#a8434f', { seg: 8, sy: .65, sz: .5 }); for (const s of [-1, 1]) q.cone(s * .16, -.2, .5, .16, .3, '#ff5d6c', { seg: 7, rz: s * PI / 2 });
    }, (h, t) => { h.rotation.z = Math.sin(t * 2.2) * .12; h.position.y = .85 + Math.abs(Math.sin(t * 2.6)) * .1; });
  };
  const cocoon = p => { p.ball(0, 1.75, 0, 1.05, '#fff4d8', { seg: 14, sy: 1.65 }); for (let i = 0; i < 6; i++) p.ring(0, .7 + i * .42, 0, [.86, 1.0, 1.07, 1.07, .98, .8][i], .07, i % 2 ? '#e6d3a8' : '#ffc23f', { rx: PI / 2 + (i % 2 ? .22 : -.18), seg: 18 }); ENDS.forEach((e, i) => p.sign(-.35 + i * .35, 1 + i * .55, 1.12, e, { w: .8, h: .55, bg: 'none', fg: '#d92f45', board: false })); };
  const butterfly = p => {
    for (let i = 0; i < 4; i++) p.ball(0, -.55 + i * .38, 0, .3 - Math.abs(i - 2) * .03, i % 2 ? '#7fcf45' : '#a5e35c', { seg: 9 });
    p.ball(0, 1.1, .05, .5, '#a5e35c', { seg: 12 }); for (const s of [-1, 1]) { p.ball(s * .19, 1.18, .43, .15, '#fff', { seg: 8 }); p.ball(s * .18, 1.18, .55, .08, K, { seg: 7 }); p.cyl(s * .18, 1.5, 0, .04, .5, '#4f9e30', { seg: 5, rz: -s * .4 }); p.ball(s * .38, 2, 0, .12, '#ffd23f', { seg: 7 }); } p.ball(0, .95, .5, .1, '#a8434f', { seg: 7, sy: .6 });
    for (const s of [-1, 1]) p.part(s * .2, .2, -.05, q => {
      q.ball(s * 1.35, .95, 0, 1.25, '#ff8fab', { seg: 14, sy: .95, sz: .08 }); q.ball(s * 1.35, .95, 0, .95, '#ffd97a', { seg: 14, sy: .95, sz: .13 }); q.ball(s * 1.05, -.6, 0, .85, '#8a74ea', { seg: 12, sz: .08 }); q.ball(s * 1.05, -.6, 0, .6, '#8fd3ff', { seg: 12, sz: .14 });
      q.sign(s * 1.35, .42, .16, s < 0 ? 'ck' : 'll', { w: 1.4, h: 1, bg: 'none', fg: '#d92f45', board: false }); q.sign(s * 1.05, -.95, .13, 'ss', { w: 1, h: .7, bg: 'none', fg: '#d92f45', board: false });
    }, (h, t) => { h.rotation.y = s * (-.15 - Math.abs(Math.sin(t * 6)) * .75); });
  };

  // ---------- nhiệm vụ
  C.mission({
    id: 'doiam', kid: 'bum', area: 'phonics', skill: 'ph.doi', title: 'Bác Sĩ Sách', icon: '🩹', giver: 'nlibrary', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, sách của bà ốm rồi!`, 'Hai chữ cuối của từ rụng mất tiêu.', 'Con làm bác sĩ sách, chữa giúp bà nhé?'],
    end: 'Sách khoẻ, Sâu Bé có cánh. Cám ơn bác sĩ sách của bà!',
    steps: async (m, lv) => {
      const B = C.blocks.library, at = (x, z) => ({ x: B.x + x, z: B.z + z }), decks = {}, HOME = at(12.4, 1);
      const take = (e, f) => { const l = of(e, f); decks[e] = decks[e] || []; let w = decks[e].find(x => l.includes(x)); if (!w) { decks[e] = decks[e].concat(G.shuffle(l)); w = decks[e].find(x => l.includes(x)); } decks[e].splice(decks[e].indexOf(w), 1); return w; };
      const eo = G.shuffle(ENDS); let shelf = 0, bug = null, size = .8;
      // xong một ca: quyển sách nhảy lên hàng sách khoẻ, Sâu Bé lớn thêm
      const heal = async () => {
        const i = shelf++, c = BC[i % 6], r = m.prop(p => vol(p, c, 1.05), C.player.x, 2.4, C.player.z), t = at(-11.4 + i * 1.45, -1.6); G.sfx('star'); await r.move(t.x, 0, t.z, 800, 3);
        if (bug) { const a = size; size += .16; await m.tween(500, u => bug.g.scale.setScalar(a + (size - a) * u + Math.sin(u * PI) * .15)); }
      };
      const board = (html, y = 4.3) => { const l = m.label(G.el('div', 'CT-c', html), { x: B.x, y, z: B.z - .6 }, { far: 300, ref: 26, min: .7, max: 1 }), s = m.prop(p => { p.cyl(-1.6, 0, 0, .14, y - .4, '#b9824f', { seg: 7 }); p.cyl(1.6, 0, 0, .14, y - .4, '#b9824f', { seg: 7 }); p.box(0, y - .7, 0, 4.6, .3, .5, '#e8604c'); }, B.x, 0, B.z - .6); return { set: h => { l.el.firstChild.innerHTML = h; }, off: () => { l.remove(); s.remove(); } }; };

      // phân sách về kệ
      const sortQ = () => {
        const ids = lv === 1 ? eo.slice(0, 2) : ENDS, key = {}; if (lv === 3) ids.forEach(e => { key[e] = take(e, w => w !== 'glass'); });
        const items = (lv === 1 ? [0, 1, 0, 1] : G.shuffle([0, 1, 2, 0, 1, 2]).slice(0, 4)).map(i => { const w = take(ids[i], x => x !== key[ids[i]]); return { w, bin: ids[i], html: lv === 1 ? book(w, end(w)) : lv === 2 ? book(w, '') : img(W[w][2], 88) }; }); let intro = lv === 3;
        return m.sort({ key: `ke-${lv}`, label: lv === 3 ? 'Ghép hai từ có âm cuối giống nhau' : 'Phân sách về kệ ck, ll, ss', bins: ids.map(e => ({ id: e, html: lv === 3 ? img(W[key[e]][2], 100) : tape(e, 74) })), items,
          ask: () => m.say(lv === 1 ? [P.sort1, P.two] : lv === 2 ? P.sort2 : P.sort3),
          show: async (it, api) => { if (intro) { intro = false; await m.say(P.bins); for (let i = 0; i < 3; i++) { api.bins[i].style.background = '#ffe680'; await m.say(EN(key[ids[i]])); api.bins[i].style.background = ''; } } await m.say(EN(it.w)); },
          explain: (it, b) => m.say([...(lv === 3 ? [EN(key[b.id]), P.hang, S(b.id)] : [P.put, S(b.id)]), ...slow(it.w), ...tail(it.w)]), brief: it => m.say([EN(it.w), ...tail(it.w)]), placed: it => m.say(S(it.bin)) });
      };

      // dán băng chữa từ
      const ring = a => [9 * Math.sin(a * PI / 180), 4.4 - 9 * Math.cos(a * PI / 180)];
      const makeQ = async () => {
        const three = lv === 3, w = take(pick(ENDS), x => x !== 'kiss' && (!three || snd(x).length)), [on, en, pic] = W[w], ons = three ? G.shuffle([on, pick(['be', 'so', 'du', 'hi'].filter(x => x[0] !== on[0] && x[1] !== on[on.length - 1]))]) : []; let a = three ? '' : on, e = '', open = false;
        const show = () => row(open || !three ? img(pic, 96) : '❓', three && !a ? `<span style="font-size:76px;line-height:1.15;display:flex;align-items:center"><span style="display:inline-block;width:84px;height:80px;border:5px dashed #3f8fe0;border-radius:18px"></span>${tape(e, 76)}</span>` : word(a, e, 76)), b = board(show()), draw = () => b.set(show());
        const setA = x => { a = x; draw(); }, setE = x => { e = x; draw(); };
        const r = await m.make({ key: `dan-${w}`, label: `Dán chữ cuối: ${w}`, okAt: [9.6, 7], shot: { y: 2.4, z: -1, dist: 24, pitch: .56 },
          build: api => { const an = three ? [-84, -46, -8, 30, 68] : [-46, 0, 46]; ons.forEach((o, i) => { const q = ring(an[i]); api.pad(q[0], q[1], `<span style="color:#2f6fc0">${o}</span>`, () => setA(o), { y: 1.7, color: '#8fd3ff' }); }); ENDS.forEach((x, i) => { const q = ring(an[i + ons.length]); api.pad(q[0], q[1], tape(x, 54), () => { setE(x); m.say(S(x)).catch(() => {}); }, { y: 1.7, color: '#ffd97a' }); }); },
          check: () => (a === on && e === en) || { a, e }, reset: () => { a = three ? '' : on; e = ''; draw(); }, wrong: () => { a = on; e = other(ENDS, en)[0]; draw(); },
          solve: async fast => { if (!fast) await m.nap(500); setA(on); if (!fast) { await m.nap(900); await m.say(S(en)); } setE(en); G.sfx('star'); },
          ask: () => m.say(three ? [P.make3, ...snd(w).map(S), P.how3] : [P.make, EN(w), EN(w)]),
          explain: x => m.say([...(three && x.a !== on ? [P.head] : !x.e ? [P.none] : x.e !== en ? [P.stuck, S(x.e)] : []), ...slow(w), ...tail(w)]), brief: () => m.say([EN(w), ...tail(w)]),
          after: () => { open = true; draw(); return m.say([EN(w), P.healed]); } });
        b.off(); return r;
      };

      // nhặt sách rơi
      const collectQ = () => {
        let items, ask, explain, found, key, label;
        if (lv === 1) { const e = eo[2], o = G.shuffle([eo[0], eo[1]]); items = [take(e), take(e), take(e), take(o[0]), take(o[1])].map((w, i) => ({ w, ok: i < 3, html: book(w, end(w)) })); key = 'nhat-' + e; label = `Nhặt từ kết thúc bằng ${e}`; ask = [P.col1, S(e), S(e)]; explain = it => m.say([EN(it.w), P.notThis, S(end(it.w)), P.want, S(e)]); found = it => m.say(EN(it.w)); }
        else if (lv === 2) { const pl = G.shuffle(Object.keys(PLAIN).filter(w => w !== 'bus')).slice(0, 1).concat('bus'); items = [...ENDS.map(e => take(e)).map(w => ({ w, ok: true, html: col(img(W[w][2], 66), word(w, null, 42)) })), ...pl.map(w => ({ w, ok: false, html: col(img(PLAIN[w], 66), word(w, null, 42)) }))]; key = 'chu-doi'; label = 'Nhặt từ có hai chữ cuối đọc một âm'; ask = [P.col2]; explain = it => m.say([EN(it.w), P.one]); found = it => m.say([EN(it.w), S(end(it.w))]); }
        else { const s = G.shuffle(Object.keys(SICK)), bad = s.slice(0, 3), fine = G.shuffle(ALL.filter(w => !bad.includes(w))).slice(0, 2); items = [...bad.map(w => ({ w, ok: true, html: book(w, SICK[w]) })), ...fine.map(w => ({ w, ok: false, html: book(w, end(w)) }))]; key = 'dan-nham'; label = 'Tìm từ bị viết sai chữ cuối'; ask = [P.col3, ...items.map(o => EN(o.w))]; explain = it => m.say([P.fine, EN(it.w), ...tail(it.w)]); found = it => m.say([EN(it.w), S(end(it.w))]); }
        const spots = G.shuffle([[-9.6, .4], [-5, -4.2], [0, -.2], [5, -4.2], [9.6, .4]].map(([x, z]) => at(x, z + 8)));
        return m.collect({ key, label, spots, items: items.map((o, i) => ({ ...o, build: flatBook(BC[i % 6]), y: 1 })), ask: () => m.say(ask), explain, found });
      };

      // ghép từng âm; băng gây nhiễu không được trùng âm nào trong từ (kiss có k thì không bày ck)
      const orderQ = async () => {
        const w = take(pick(ENDS), short), s = snd(w), done = [], card = () => col(img(W[w][2], 66), `<span style="font-size:42px;display:flex;gap:4px;align-items:center">${s.map((x, i) => (i < 2 ? `<span style="min-width:34px;text-align:center;border-bottom:5px solid ${done[i] ? 'transparent' : K}">${done[i] ? x : '&nbsp;'}</span>` : tape(done[2] ? x : '', 42))).join('')}</span>`), l = m.carry({ html: card() }), draw = () => { l.el.firstChild.innerHTML = card(); };
        const r = await m.order({ key: `ghep-${w}`, label: `Ghép âm: ${w}`, items: [...s.map((x, pos) => ({ s: x, pos })), ...(lv > 1 ? [{ s: other(ENDS, end(w)).find(e => !s.some(x => SND[x] === SND[e])) }] : [])].map(o => ({ ...o, html: o.s.length > 1 ? tape(o.s, 70) : o.s })),
          ask: a => m.say(a ? [EN(w), ...s.map(S)] : [P.ord, EN(w), ...s.map(S)]), explain: (o, pos) => m.say([P.youS, S(o.s), ...slow(w), P['o' + pos], S(s[pos])]), brief: (o, pos) => m.say([P['o' + pos], S(s[pos])]), placed: (o, k) => { done[k] = true; draw(); return m.say(S(s[k])); }, after: () => m.say(lv === 1 ? [EN(w), P.two] : EN(w)) });
        m.carry(null); return r;
      };

      // cho Sâu Bé ăn: mỗi âm một chiếc lá
      const countQ = async () => {
        const w = pick(COUNT), n = snd(w).length, b = board(row(img(W[w][2], 96), lv === 2 ? word(W[w][0], end(w), 76) : word(w, null, 76)), 2);
        const r = await m.count({ key: `dem-${w}`, label: `Từ ${w} có ${n} âm`, n, item: { icon: '🍃', build: leaf }, ask: a => m.say(a ? [P.listen, EN(w)] : [P.feed, EN(w), EN(w)]), explain: g => m.say([got(g), ...slow(w), has(n), P.because]), guide: () => m.say([...snd(w).map(S), has(n)]), after: () => m.say([has(n), P.because, P.yum]) });
        b.off(); return r;
      };

      // tìm quyển viết đúng
      const spellQ = async () => {
        const w = pick(Object.keys(SPELL)), [a, x] = SPELL[w]; m.carry({ html: img(W[w][2], 88) });
        const r = await m.choose({ key: `viet-${w}`, label: `Cách viết đúng: ${w}`, options: [{ ok: true, html: w }, { html: a, miss: 1 }, { html: W[w][0] + x, x }], ask: () => m.say([P.spell, EN(w), EN(w)]), explain: o => m.say([...(o.miss ? [P.miss] : [P.wrongEnd, S(o.x)]), ...slow(w), ...tail(w)]), brief: () => m.say([EN(w), ...tail(w)]), after: () => m.say([EN(w), P.rule]) });
        m.carry(null); return r;
      };

      // xe cứu thương chở sách khỏi ốm về đúng nhà
      const deliverQ = async () => {
        const hs = (lv === 1 ? ['school', 'museum'] : ['school', 'museum', 'home']), es = G.shuffle(ENDS).slice(0, hs.length), e = pick(es), w = lv === 3 ? pick(Object.keys(RIDDLE).filter(x => es.includes(end(x)))) : take(e), en = end(w), spot = id => ({ x: C.blocks[id].x, z: C.blocks[id].z + 12.5 });
        await m.ride(C.cars.cuuthuong ? 'cuuthuong' : 'buggy', { say: P.car, at: at(0, 21) }); m.carry({ html: lv === 1 ? book(w, en) : lv === 2 ? book(w, '') : '📕❓' });
        await m.choose({ key: `giao-${lv}-${w}`, label: `Giao sách ${w} (âm cuối ${en})`, options: hs.map((id, i) => ({ ok: es[i] === en, at: spot(id), y: 5.7, id, e: es[i], html: col(img(C.blocks[id].icon, 54), tape(es[i], 70)) })),
          ask: async a => { const q = lv === 3 ? [P.rid, RIDDLE[w], P.think] : [P.book, EN(w), P.del]; if (a) return m.say(q); m.shot({ x: B.x, z: B.z + (lv === 1 ? 6 : 36), y: 2, yaw: 0, dist: lv === 1 ? 92 : 96, pitch: .95 }); await m.say(q); await m.say(lv === 1 ? P.far2 : P.far3); m.shot(null); },
          explain: o => m.say([P.house, S(o.e), ...(lv === 3 ? [P.ans] : []), ...slow(w), ...tail(w)]), brief: () => m.say([EN(w), ...tail(w)]),
          after: async o => {
            const t = spot(o.id), n = 'n' + o.id; m.carry(null); m.shot({ x: t.x - 1, z: t.z - 1.5, y: 3.4, yaw: 0, dist: 17, pitch: .32 }); m.npcTo(n, t.x - 4.6, t.z - .5, 8).catch(() => {}); await m.nap(900);
            const bk = m.prop(p => { for (const s of [-1, 1]) { p.box(s * .95, .1, 0, 1.9, .14, 2.3, '#e8604c', { rz: s * .12 }); p.box(s * .92, .24, 0, 1.75, .14, 2.1, '#fff4d8', { rz: s * .12 }); } }, t.x + 4.4, .3, t.z - 1), pic = m.prop(p => p.sign(0, 0, 0, W[w][2], { w: 2.4, h: 2.4, bg: 'none', board: false }), t.x + 4.4, .4, t.z - 1, { shadow: false });
            G.sfx('star'); await Promise.all([m.tween(1100, u => { pic.g.position.y = .5 + u * 1.7; pic.g.scale.setScalar(.2 + u * .8); pic.g.rotation.y = (1 - u) * 5; }), m.say([EN(w), P.pop])]); await m.say(P[n], n); void bk; m.shot(null);
          } });
      };

      const run = async f => { await f(); await heal(); };
      const meet = async () => {                                        // lần theo vụn giấy, gặp Sâu Bé
        for (let i = 0; i < 7; i++) m.prop(p => p.sign(0, .02, 0, ['ck', 'll', 'ss'][i % 3], { w: .8, h: .6, rx: -PI / 2, fg: '#d92f45', board: false }), B.x + 3 + i * 1.15, .1, B.z + 7.4 - i * .72, { ry: i * .7, shadow: false });
        bug = m.prop(worm, HOME.x, 0, HOME.z, { s: size, sr: 1.1 }); await m.go(at(9.8, 3.2), { say: P.clue, icon: '🔍', r: 2.2 }); m.freeze(true); m.shot({ x: HOME.x - 1, z: HOME.z + 1, y: 1.4, yaw: -.25, dist: 8, pitch: .28 }); G.sfx('pop');
        await m.say(P.worm); m.shot(null); m.freeze(false);
      };

      await run(sortQ); await meet();
      for (const f of lv === 1 ? [makeQ, collectQ, orderQ] : lv === 2 ? [collectQ, orderQ, makeQ, countQ] : [collectQ, spellQ, makeQ, countQ]) await run(f);
      // trong lúc bé đi giao sách, Sâu Bé làm kén
      await deliverQ(); bug.remove(); const coc = m.prop(cocoon, HOME.x, 0, HOME.z, { sr: 1.3 }); await m.go(at(14, 21), { say: P.back, icon: '📚' }); m.unride();
      m.freeze(true); m.shot({ x: HOME.x - 1, z: HOME.z, y: 2, yaw: -.2, dist: 11, pitch: .3 }); await m.say(P.coc); m.shot(null); m.freeze(false);
      await m.go(at(9.6, 3.4), { icon: '🩹', r: 2.2 }); m.freeze(true); m.shot({ x: B.x + 8, z: B.z + 3, y: 3.4, yaw: 0, dist: 17, pitch: .25 });
      await m.tween(1500, u => { coc.g.rotation.z = Math.sin(u * 26) * .16; }); G.sfx('win'); coc.remove(); const f = m.prop(butterfly, HOME.x, 1.2, HOME.z, { s: .3, sr: 1.4 });
      m.play('cheer', 2500).catch(() => {}); const fly = m.tween(4200, u => { const a = u * 2 * PI; f.g.scale.setScalar(.3 + Math.min(1, u * 3) * .9); f.g.position.set(HOME.x - 6 * u + Math.sin(a) * 4, 1.4 + u * 3 + Math.sin(a * 2) * .7, HOME.z + 1.5 * u + Math.sin(a) * 1.5); }); await m.say(P.fly); await fly; await m.say(P.sci);
      // bướm bay về đậu trên hàng sách khoẻ
      m.shot({ x: B.x - 7, z: B.z + 1, y: 2.8, yaw: 0, dist: 17, pitch: .28 }); const a = f.g.position.clone(); await m.tween(2200, u => { f.g.position.set(a.x + (B.x - 7.5 - a.x) * u, a.y + (3.4 - a.y) * u + Math.sin(u * PI) * 1.6, a.z + (B.z - .8 - a.z) * u); }); G.sfx('star'); await m.nap(600);
    },
    lines: () => [...Object.values(P).flat(), ...Object.values(RIDDLE), ...[...ALL, ...Object.keys(PLAIN)].map(EN), ...[...new Set(Object.values(SND))].map(EN), ...N.slice(1, 9).map((x, i) => got(i + 1)), ...nLeaf.map(has)],
  });
})();


// Nhiệm vụ "Bướm một cánh": Bum làm thợ soi gương. Bướm mới được vẽ một cánh nên bay xoay tròn. Bé đi lên bức tranh bướm khổng lồ dưới sân
// để tô, dán hình cho cánh kia; ghép cánh cho đội múa ở Nhà Hát; cưỡi bướm bay về; treo cổng bóng; rồi chữa nửa bộ ria của chú Khỉ Lem ngủ gật.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin, INK = '#2b2140', CREAM = '#fffaf0', BLANK = '#f6f3ee', BODY = '#6a4bb0', GOLD = '#ffc63d';
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], some = (a, n) => G.shuffle(a).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);

  // ---------- màu, mảng cánh, hình dán, chỗ dán
  const MAU = { do: ['#ff5d6c', 'đỏ'], vang: ['#ffd23f', 'vàng'], la: ['#5cc95a', 'xanh lá'], troi: ['#3fb4f0', 'xanh da trời'], tim: ['#b07cf2', 'tím'], cam: ['#ff9438', 'cam'] }, MK = Object.keys(MAU), hex = k => (k ? MAU[k][0] : BLANK);
  const MANG = { ub: 'cánh trên', lb: 'cánh dưới', ua: 'chấm to ở cánh trên', la: 'chấm to ở cánh dưới' }, HINH = { hoa: 'bông hoa', sao: 'ngôi sao', trang: 'mặt trăng' }, HK = Object.keys(HINH);
  const HANG = ['cánh trên', 'cánh dưới'], COT = ['sát thân', 'chính giữa', 'xa thân'], THU = ['đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'], BEN = { L: 'Bên trái', R: 'Bên phải' };
  const S = {
    mau: (s, r, c) => `${BEN[s]}, ${MANG[r]} màu ${MAU[c][1]}.`, conTo: (s, c) => `${BEN[s]} con tô màu ${MAU[c][1]}.`, chuaTo: s => `${BEN[s]} chỗ ấy còn trống.`,
    hinh: (k, r, c) => `Bên trái, ${HINH[k]} ở ${HANG[r]}, ${COT[c]}.`, conDat: (k, r, c) => `Con đặt ${HINH[k]} ở ${HANG[r]}, ${COT[c]}.`, thieu: k => `Bên phải còn thiếu ${HINH[k]}.`,
    canhMau: c => `Bạn này có cánh màu ${MAU[c][1]}.`, nuaMau: c => `Con đang cầm nửa cánh màu ${MAU[c][1]}.`, canhHinh: k => `Cánh bạn này có ${HINH[k]}.`, nuaHinh: k => `Con đang cầm nửa cánh có ${HINH[k]}.`,
    canhHai: (a, b) => `Bạn này có ${HINH[a]} ở trên, ${HINH[b]} ở dưới.`, nuaHai: (a, b) => `Con cầm nửa có ${HINH[a]} ở trên, ${HINH[b]} ở dưới.`,
    bong: (i, c) => `Bên trái, quả ${THU[i]} màu ${MAU[c][1]}.`, bongCon: c => `Con chọn quả màu ${MAU[c][1]}.`,
  };
  const T = {
    oi: 'Ối ối! Tớ có một cánh, nên cứ xoay tròn!', to: 'Con nhúng cọ vào xô màu, rồi bước lên cánh để tô.', to2: 'Tô sao cho hai cánh giống hệt nhau nhé.', to3: 'Hai cánh đều còn chỗ trống. Con nhìn cánh kia để tô.',
    doi: 'Hai cánh như soi gương. Đó là đối xứng đấy!', dat1: 'Con đặt bông hoa lên cánh phải, giống bên trái nhé.', dat2: 'Con lấy từng hình, đặt lên cánh phải giống bên trái.',
    bay: 'Tớ bay thẳng được rồi! Theo tớ tới Nhà Hát nhé!', xe: 'Con lên xe đuổi theo bướm nào!', mua: 'Đội múa của tớ cũng rơi mất nửa cánh!', ghep: 'Con mang nửa cánh tới đúng bạn nhé.', du: 'Đủ cánh rồi! Cả đội bay lên nào!',
    gom: 'Con nhặt hết đồ có hai bên giống hệt nhau nhé.', soi: 'Hai bên phải giống hệt nhau con ạ.',
    lung: 'Con trèo lên lưng tớ, mình bay về xưởng vẽ!', hu: 'Hú hú! Nhìn kìa, phố bé xíu!',
    cong1: 'Con treo bóng nửa bên phải, từ dưới lên trên nhé.', cong3: 'Con treo bóng nửa bên phải, từ trên xuống dưới nhé.', demLen: 'Mình đếm từ dưới lên nhé.', demXuong: 'Mình đếm từ trên xuống nhé.',
    ria: 'Chú vừa vẽ ria vừa ngủ gật mất.', ria2: 'Ơ kìa! Sao chú chỉ có nửa bộ ria?', toi: 'Con lại gần chiếc gương xem nào.', cuoi: 'Ha ha! Chú cũng một nửa giống tớ!', chon: 'Con chọn nửa còn lại cho chú nhé.',
    x_len: 'Bên trái, ria cong lên trên.', x_xuong: 'Nửa này lại cong xuống dưới.', x_thang: 'Nửa này thẳng đuột, không cong.', x_nguoc: 'Nửa này bị quay ngược mất rồi.', x_goc: 'Bên trái, đầu ria to nằm sát mũi.', x_mau: 'Nửa này xếp màu ngược mất rồi.', x_do: 'Bên trái, sát mũi là màu tím.',
    dep: 'Ôi, bộ ria đẹp quá! Mở hội thôi!',
  };
  // đồ hoá trang: lí do không đối xứng. a: lệch rõ (mức 2), b: lệch khó thấy (mức 3)
  const LECH = {
    no: ['Cái nơ này một bên to, một bên nhỏ.', 'Cái nơ này hai bên khác màu.'], kinh: ['Kính này một bên tròn, một bên vuông.', 'Kính này hai mắt khác màu.'], ao: ['Áo này một tay dài, một tay ngắn.', 'Áo này chỉ có túi ở một bên.'],
    mat: ['Mặt nạ này chỉ có một tai.', 'Mặt nạ này chỉ có ria ở một bên.'], vm: ['Vương miện này một bên cao, một bên thấp.', 'Vương miện này hai viên ngọc khác màu.'], rua: ['Bọ rùa này hai bên khác số chấm.', 'Bọ rùa này có chấm nằm lệch chỗ.'],
  };
  const story = h => [`${h} ơi, chú đang vẽ bướm thì ngủ quên mất!`, 'Con làm thợ soi gương, vẽ nốt cánh kia giúp chú nhé!'], end = 'Con là thợ soi gương giỏi nhất phố! Chú cám ơn con!';

  // ---------- hình phẳng có bề dày. Mọi hình có bản soi gương (đuôi _m)
  const geo = {}, curve = P => new window.THREE.CatmullRomCurve3(P.map(a => new window.THREE.Vector3(a[0], a[1], 0)), true).getPoints(40).map(v => [v.x, v.y]);
  const UP = [[.3, .4], [1.3, 3], [3.4, 5.4], [6.3, 6.1], [8.3, 5], [7.9, 2.7], [5.4, .8], [2.6, .1]], LO = [[.3, .2], [2.6, .05], [5.3, -.6], [6.7, -2.4], [5.9, -4.4], [3.8, -5], [1.8, -3.7], [.7, -1.7]];
  const PTS = {
    ub: () => curve(UP).map(([x, y]) => [x - 4.4, y - 3.1]), lb: () => curve(LO).map(([x, y]) => [x - 3.6, y + 2.4]), tron: () => range(26).map(i => [cos(i * PI / 13), sin(i * PI / 13)]),
    sao: () => range(10).map(i => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .5 : 1; return [cos(a) * r, sin(a) * r]; }),
    trang: () => [...range(15).map(i => { const a = -2.2 + i * 4.4 / 14; return [cos(a) - .15, sin(a)]; }), ...range(11).map(i => { const a = 1.72 - i * 3.44 / 10; return [cos(a) * .82 - .62, sin(a) * .82]; })],
  };
  const g3 = (k, mir) => geo[k + (mir ? '_m' : '')] || (geo[k + (mir ? '_m' : '')] = (T3 => new T3.ExtrudeGeometry(new T3.Shape((mir ? PTS[k]().map(([x, y]) => [-x, y]).reverse() : PTS[k]()).map(a => new T3.Vector2(...a))), { depth: 1, bevelEnabled: false }))(window.THREE));
  // s: -1 cánh trái, 1 cánh phải; l: lớp chồng; thin: nằm bẹp dưới sân
  const lop = (l, thin) => (thin ? [.1 + l * .007, .003] : [0, .2 + l * .07]);
  const flat = (p, k, s, x, y, l, thin, w, h, c, rz = 0) => { const [z, d] = lop(l, thin); p.raw(g3(k, s < 0), s * x, y, z, w, h, d, c, { flat: 1, rz: s * rz }); };
  const dan = (p, k, s, x, y, l, thin, r = .92) => {
    if (k === 'hoa') { for (const [q, c, e] of [[l, INK, .13], [l + 1, '#ffffff', 0]]) for (const i of range(5)) { const a = PI / 2 + i * PI * .4; flat(p, 'tron', s, x + cos(a) * r * .56, y + sin(a) * r * .56, q, thin, r * .42 + e, r * .42 + e, c); } flat(p, 'tron', s, x, y, l + 2, thin, r * .36, r * .36, '#ff5f9e'); }
    else { const w = r * (k === 'sao' ? 1.08 : .95); flat(p, k, s, x, y, l, thin, w * 1.3, w * 1.3, INK, k === 'trang' ? -.3 : 0); flat(p, k, s, x + (k === 'trang' ? .03 : 0), y, l + 1, thin, w, w, k === 'sao' ? '#fff06a' : '#eaf6ff', k === 'trang' ? -.3 : 0); }
  };
  // chỗ đứng trên cánh: mảng để tô, ô để dán
  const REG = { ub: [6.35, 4.1], ua: [3, 2.4], lb: [5, -3], la: [2.4, -1.8] }, CELL = [[[2.1, 1.75], [4.4, 3.1], [6.8, 4.3]], [[1.9, -1.35], [3.7, -2.5], [5.5, -3]]];
  const wing = (p, s, o) => {
    const c = o.c[s < 0 ? 'L' : 'R'], t = o.thin; flat(p, 'ub', s, 4.4, 3.1, 0, t, 1.055, 1.075, INK); flat(p, 'lb', s, 3.6, -2.4, 0, t, 1.06, 1.075, INK); flat(p, 'lb', s, 3.6, -2.4, 1, t, 1, 1, hex(c.lb)); flat(p, 'ub', s, 4.4, 3.1, 1, t, 1, 1, hex(c.ub));
    for (const [k, r] of [['ua', 1.35], ['la', 1.1]]) if (k in c) { flat(p, 'tron', s, ...REG[k], 2, t, r + .13, r + .13, INK); flat(p, 'tron', s, ...REG[k], 3, t, r, r, hex(c[k])); }
    for (const d of o.deco || []) if (!d.s || d.s === s) dan(p, d.k, s, ...CELL[d.r][d.c], 4, t, d.big || .92);
    for (const [q, x, y] of o.marks || []) if (q === s) for (const i of range(9)) flat(p, 'tron', s, x + cos(i * .698) * .82, y + sin(i * .698) * .82, 7, t, .1, .1, '#8a7fa8');
  };
  const than = (p, thin) => {
    const z = thin ? .1 : .2; p.ball(0, -.9, z, .62, BODY, { seg: 12, sy: 4.1, sz: .75 }); for (const y of [-2.6, -1.7, -.8, .1]) p.ball(0, y, z + .08, .56 - (y < -2 ? .12 : 0), '#ffd97a', { seg: 10, sy: .34, sz: .85 }); p.ball(0, 2.7, z + .1, 1.25, BODY, { seg: 16, sz: .7 }); p.ball(0, 2.5, z + .42, .98, '#ffe3c2', { seg: 14, sy: .9, sz: .65 });
    for (const s of [-1, 1]) { p.ball(s * .4, 2.75, z + .98, .23, INK, { seg: 9, sy: 1.25, sz: .5 }); p.ball(s * .34, 2.86, z + 1.09, .08, '#ffffff', { seg: 6 }); p.ball(s * .66, 2.33, z + .86, .17, '#ff9fb2', { seg: 7, sz: .4 }); for (const i of range(8)) p.ball(s * (.4 + i * .13), 3.7 + sin(i * .24) * 1.25, z, .1, INK, { seg: 6 }); p.ball(s * 1.45, 4.95, z, .27, '#ff8fc0', { seg: 8 }); }
    for (const i of range(5)) p.ball((i - 2) * .13, 2.2 + (i - 2) ** 2 * .035, z + 1.02, .065, INK, { seg: 5 });
  };
  // bướm đứng, vỗ cánh. k: cỡ, y: độ cao tâm, half: chỉ nửa bên trái
  const buom = (o, k = 1, y = 0, dz = 0) => p => {
    if (o.half) return p.part(0, y, dz, q => q.at(0, 0, 0, 0, r => { wing(r, -1, o); than(r); }, k), (g, t) => { g.rotation.z = sin(t * 2.2) * .04; });
    p.at(0, y, dz, 0, r => than(r), k); for (const s of o.one ? [-1] : [-1, 1]) p.part(0, y, dz, q => q.at(0, 0, 0, 0, r => wing(r, s, o), k), (g, t) => { g.rotation.y = -s * (.12 + .42 * sin(t * (o.fast || 7))); });
  };
  const bed = o => p => { p.box(0, -7.2, .085, .62, 14.6, .002, '#ffffff', { flat: 1 }); p.box(0, -7.2, .09, .38, 14.6, .002, '#8fdcff', { flat: 1 }); for (const s of [-1, 1]) wing(p, s, { ...o, thin: true }); than(p, true); };

  const xo = c => p => { p.cyl(0, .1, -.85, .62, .95, '#dfe7f0', { r2: .74, seg: 14 }); p.cyl(0, .95, -.85, .8, .14, CREAM, { seg: 14 }); p.disc(0, -.85, .7, hex(c), 1.15, { seg: 14 }); p.ball(.3, .72, -.2, .16, hex(c), { seg: 7, sy: 1.7 }); };
  const co = c => p => { p.cyl(.1, .3, 0, .12, 1.7, '#e9b06a', { seg: 8, rz: .5 }); p.cyl(-.72, 1.78, 0, .19, .36, '#cfd9e6', { seg: 9, rz: .5 }); p.ball(-1.02, 2.3, 0, .36, hex(c), { seg: 10, sy: 1.6, rz: .5 }); };
  // ngả ra sau cho máy quay từ trên cao nhìn rõ mặt hình
  const nga = (p, y, z, f) => { const T3 = p.T, old = p.M; p.M = old.clone().multiply(new T3.Matrix4().compose(new T3.Vector3(0, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(-.95, 0, 0)), new T3.Vector3(1, 1, 1))); f(p); p.M = old; };
  const bay = k => p => nga(p, .95, -.45, q => dan(q, k, 1, 0, 0, 0, false, 1.1)), dau = k => p => nga(p, .9, 0, q => dan(q, k, 1, 0, 0, 0, false, 1));
  const bong = (p, x, y, z, r, c) => { p.ball(x, y, z, r, hex(c), { seg: 14, sy: 1.08 }); p.ball(x - r * .36, y + r * .45, z + r * .74, r * .17, '#ffffff', { seg: 6, flat: 1 }); p.cone(x, y - r * 1.3, z, r * .2, r * .3, hex(c), { seg: 6 }); };

  // ---------- cổng bóng, gương, ria
  const AR = 4.7, AY = 1.35, goc = (i, n) => (n === 3 ? [.2, .7, 1.2] : [.13, .5, .87, 1.24])[i], gate = (L, n) => p => {
    p.raw(new p.T.TorusGeometry(AR, .3, 8, 30, PI), 0, AY, 0, 1, 1, 1, CREAM); for (const s of [-1, 1]) { p.cyl(s * AR, 0, 0, .3, AY, CREAM, { seg: 10 }); p.cyl(s * AR, 0, 0, .62, .35, '#c98a5a', { seg: 12 }); }
    p.at(0, AY + AR + .35, .35, 0, q => dan(q, 'sao', 1, 0, 0, 0, false, .95)); for (const i of range(n)) { const a = goc(i, n); bong(p, -cos(a) * AR, AY + sin(a) * AR, .45, .84, L[i]); }
  }, ghost = p => { p.ball(0, 0, 0, .55, '#e6e2f0', { seg: 12 }); };
  // đường ria nửa bên phải, gốc ở mũi: [x sang phải, y lên, bán kính]
  const RIA = { len: [[4, 0, 9], [16, -6, 11], [30, -8, 10], [42, -3, 8.5], [50, 7, 7], [51, 18, 5.5], [44, 24, 4.5], [38, 19, 4]], thang: [[4, 0, 6], [20, 0, 6], [36, 0, 6], [54, 0, 6]] };
  RIA.xuong = RIA.len.map(([x, y, r]) => [x, -y, r]); RIA.nguoc = RIA.len.map(([x, y, r]) => [58 - x, y, r]).reverse(); RIA.mau = RIA.len;
  const BA = ['#8f4fe0', MAU.vang[0], MAU.troi[0]], hat = (k, ba) => { const L = RIA[k], out = []; for (let i = 0; i < L.length - 1; i++) for (const j of range(6)) { const u = j / 6, a = L[i], b = L[i + 1]; out.push(a.map((v, q) => v + (b[q] - v) * u)); } out.push(L[L.length - 1]); return out.map((a, i) => { let z = Math.min(2, Math.floor(i / out.length * 3)); if (k === 'mau' || k === 'nguoc') z = 2 - z; return [...a, ba ? BA[z] : INK]; }); };
  const ria = (p, s, ba, k, x, y, z) => hat('len', ba).forEach(([a, b, r, c]) => p.ball(x + s * a * k, y + b * k, z, r * k, c, { seg: 7, sz: .8 }));
  const guong = ba => p => {
    const d = (k, x, y, l, w, h, c) => p.raw(g3(k), x, y, l * .07, w, h, .1, c, { flat: 1 });
    p.box(0, 0, 0, 2.6, .4, 1.1, '#c98a5a'); p.box(0, .3, -.1, .5, .8, .3, GOLD); d('tron', 0, 3.2, 0, 2.55, 2.65, '#e29a22'); d('tron', 0, 3.2, 1, 2.42, 2.52, GOLD); d('tron', 0, 3.2, 2, 2.12, 2.22, '#cdf0ff');
    for (const s of [-1, 1]) { d('tron', s * 1.5, 3.55, 3, .5, .5, '#8f5429'); d('tron', s * 1.5, 3.55, 4, .28, .28, '#ffdcb0'); } d('tron', 0, 3.35, 5, 1.5, 1.5, '#a5683a'); for (const s of [-1, 1]) d('tron', s * .5, 3.65, 6, .62, .68, '#ffdcb0'); d('tron', 0, 2.8, 6, 1.22, .92, '#ffdcb0');
    p.raw(g3('tron'), .15, 4.85, .4, 1.15, .42, .2, '#8a5cd6', { flat: 1, rz: -.12 }); p.ball(.2, 5.3, .5, .12, GOLD, { seg: 6 });
    for (const s of [-1, 1]) { p.ball(s * .48, 3.75, .55, .21, INK, { seg: 9, sy: 1.2, sz: .5 }); p.ball(s * .48 + .06, 3.85, .66, .07, '#ffffff', { seg: 5 }); } p.ball(0, 3.25, .6, .22, INK, { seg: 9, sy: .75, sz: .6 }); p.raw(new p.T.TorusGeometry(.32, .06, 5, 10, PI), 0, 2.52, .56, 1, .8, 1, INK, { rz: PI, flat: 1 });
    ria(p, -1, ba, .0225, 0, 2.95, .72);
  };
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, svg = (w, h, px, s) => `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;height:${Math.round(px * h / w)}px;display:block;overflow:visible">${s}</svg>`;
  // thẻ: nửa mặt bên phải của chú Khỉ, với một kiểu ria
  const nuaMat = (k, ba) => svg(112, 124, 126, `<circle cx="86" cy="46" r="18" fill="#8f5429" ${st}/><circle cx="90" cy="46" r="8" fill="#ffdcb0"/><path d="M6 8A74 54 0 0 1 6 116Z" fill="#a5683a" ${st}/><path d="M6 26C36 22 48 38 44 52C74 58 70 108 6 109Z" fill="#ffdcb0"/><ellipse cx="25" cy="44" rx="6.5" ry="8.5" fill="${INK}"/><circle cx="27" cy="41" r="2.4" fill="#fff"/><path d="M6 58A12 9 0 0 1 6 75Z" fill="${INK}"/><path d="M6 99Q18 99 20 91" fill="none" ${st} stroke-width="4"/>${hat(k, ba).map(([x, y, r, c]) => `<circle cx="${(6 + x).toFixed(1)}" cy="${(82 - y).toFixed(1)}" r="${(r * .8).toFixed(1)}" fill="${c}"/>`).join('')}<path d="M6 0V124" stroke="#3fb4f0" stroke-width="5" stroke-dasharray="9 7"/>`);

  // ---------- đồ hoá trang vẽ từng nửa: v = 0 đúng, 1 lệch rõ, 2 lệch khó thấy (chỉ nửa bên phải đổi)
  const dot = (x, y, r = 6, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, DO = {
    no: v => `<path d="${v === 1 ? 'M50 50L27 37V63Z' : 'M50 50L6 20V80Z'}" fill="${v === 2 ? '#3fb4f0' : '#ff5d6c'}" ${st}/><path d="M50 38H40V62H50Z" fill="#ffd23f" ${st}/>`,
    kinh: v => `<path d="M50 46Q46 42 42 46" fill="none" ${st}/>${v === 1 ? `<rect x="6" y="32" width="36" height="36" fill="#8fd9ff" ${st}/>` : `<circle cx="24" cy="50" r="19" fill="${v === 2 ? '#ff8fc0' : '#8fd9ff'}" ${st}/>`}`,
    ao: v => `<path d="${v === 1 ? 'M50 24L34 14L4 32L15 52L25 46V90H50Z' : 'M50 24L34 14L8 34L0 80L15 82L25 50V90H50Z'}" fill="#7ed36c" ${st}/>${v === 2 ? '' : `<rect x="31" y="58" width="13" height="15" fill="#ffd23f" ${st} stroke-width="4"/>`}`,
    mat: v => `${v === 1 ? '' : `<path d="M14 48L10 6L44 26Z" fill="#ff9438" ${st}/>`}<path d="M50 22A38 36 0 0 0 50 94Z" fill="#ff9438" ${st}/>${dot(34, 54, 7)}<path d="M50 64H44L50 71Z" fill="${INK}"/>${v === 2 ? '' : `<path d="M34 70L6 64M34 78L8 84" ${st} stroke-width="4"/>`}`,
    vm: v => `<path d="${v === 1 ? 'M50 86H12L14 62L32 66L50 22Z' : 'M50 86H12L6 28L30 54L50 22Z'}" fill="#ffd23f" ${st}/>${v === 1 ? dot(14, 60, 7, '#ff5d6c') : dot(6, 26, 7, '#ff5d6c')}<circle cx="31" cy="72" r="7" fill="${v === 2 ? '#5cc95a' : '#3fb4f0'}" ${st} stroke-width="3"/>`,
    rua: v => `<path d="M50 6A17 17 0 0 0 50 34Z" fill="${INK}"/><path d="M50 20A38 37 0 0 0 50 94Z" fill="#ff5d6c" ${st}/>${v === 1 ? dot(33, 60, 7) : dot(36, 42, 7) + (v === 2 ? dot(38, 80, 7) : dot(24, 62, 7))}`,
  };
  const mon = (k, v) => svg(100, 100, 88, DO[k](0) + `<g transform="matrix(-1 0 0 1 100 0)">${DO[k](v)}</g>`);

  async function steps(m, lv) {
    const A = C.blocks.art, ax = A.x, az = A.z, M = C.blocks.music, mx = M.x, mz = M.z, L1 = lv === 1, P = C.player, pal = C.pal, W = C.W;
    const free = () => { m.shot(null); while (P.frozen) C.freeze(false); }, hold = () => { if (!P.frozen) C.freeze(true); }, each = f => { W.ticks.add(f); const off = () => W.ticks.delete(f); m.clean(off); return off; };
    each(() => { if (P.held) P.held.rotation.y = 0; });                                              // đồ đội đầu luôn quay mặt ra ngoài, để trái phải không bị đảo
    // người dân đang đứng trong sân chơi hoặc ngay trước máy quay thì nhường chỗ, đi ra mép sân
    let hen = 0; each(() => { if (C.now < hen) return; hen = C.now + .6; for (const n of W.npcs) for (const b of [A, M]) if (n.dan && !n.to && Math.abs(n.x - b.x) < 11.8 && n.z > b.z - 2.5 && n.z < b.z + 18) { const e = n.x < b.x ? -1 : 1, q = [e, -e].flatMap(k => [11, 13, 8, 15, 5, 2].map(z => ({ x: b.x + k * 13.2, z: b.z + z }))).find(q => C.free(q.x, q.z, .8) && W.npcs.every(o => o === n || hyp(o.x - q.x, o.z - q.z) > 2 && (!o.to || hyp(o.to.x - q.x, o.to.z - q.z) > 2))); if (q) { n.duong = null; m.npcTo(n.id, q.x, q.z).catch(() => {}); } } });
    const BX = ax, BZ = az + 6.6, at = { x: ax, z: az + 8 }, view = { x: 0, z: -.6, y: .4, dist: 22.5, pitch: .98 };

    // ---------- mở đầu: bướm một cánh bay xoay tròn, rồi nằm bẹp xuống sân
    const ks = L1 ? ['ub', 'lb', 'ua'] : ['ub', 'lb', 'ua', 'la'], cs = some(MK, L1 ? 3 : 4), full = {}; ks.forEach((k, i) => { full[k] = cs[i]; });
    const c = { L: { ...full }, R: {} }, todo = []; ks.forEach(k => { c.R[k] = null; });
    if (lv < 3) ks.forEach(k => todo.push(['R', k])); else { const q = G.shuffle(ks); q.slice(0, 2).forEach(k => { c.L[k] = null; c.R[k] = full[k]; todo.push(['L', k]); }); q.slice(2).forEach(k => todo.push(['R', k])); }
    const one = m.prop(buom({ c: { L: { ...full }, R: {} }, one: true, fast: 11 }, .62), BX, 4, BZ - 2.4, { sr: 2 }); let spin = true;
    const off0 = each(t => { if (!spin) return; one.g.rotation.y = t * 3.6; one.g.rotation.z = sin(t * 5) * .16; one.g.position.x = BX + cos(t * 1.8) * 1.3; });
    { const talk = m.say(T.oi, 'buom'); talk.catch(() => {}); await m.go({ x: ax, z: az + 11 }, { icon: '🦋', r: 3.6 }); await talk; }
    hold(); m.shot({ ...view, x: at.x, z: at.z - .6, yaw: 0 }); spin = false; off0(); one.g.rotation.set(0, 0, 0); const x0 = one.g.position.x;
    await m.tween(900, u => { one.g.rotation.x = -PI / 2 * u; one.g.position.set(x0 + (BX - x0) * u, 4.14 - 3.7 * u, BZ - 2.4 + 2.4 * u); one.g.scale.setScalar(.62 + .38 * u); }); one.remove(); G.sfx('pop');
    let tranh = null; const deco = []; let marks = [];
    const ve = () => { const old = tranh; tranh = m.prop(bed({ c, deco, marks }), BX, 0, BZ, { shadow: false }); tranh.g.rotation.x = -PI / 2; if (old) old.remove(); }; ve(); free();
    const spot = (s, [x, y]) => [s * x, BZ - at.z - y];

    // 1. TÔ: nhúng cọ, bước lên mảng cánh để tô cho giống cánh kia (mức 3: hai cánh đều còn chỗ trống)
    {
      const pots = G.shuffle(lv === 3 ? [...cs, MK.find(k => !cs.includes(k))] : cs); let brush = pots[0]; const take = k => { brush = k; m.carry({ build: co(k) }); };
      const put = (s, k, v) => { c[s][k] = v; ve(); }, side = s => (s === 'L' ? -1 : 1), reset = () => { todo.forEach(([s, k]) => { c[s][k] = null; }); ve(); };
      marks = todo.map(([s, k]) => [side(s), ...REG[k]]); ve();
      await m.make({ key: `to-${lv}-` + ks.map(k => full[k]).join('-'), label: 'Tô hai cánh giống nhau: ' + ks.map(k => MAU[full[k]][1]).join(', '), okAt: [9, 6.1], shot: view,
        build: api => { pal.spot = { x: ax - 10.6, z: az + 8.6 }; pots.forEach((k, i) => api.pad(-9.7 + i * 3.55, 6.1, '', () => take(k), { build: xo(k), color: hex(k), r: 1.4 })); todo.forEach(([s, k]) => api.pad(...spot(side(s), REG[k]), '', () => { put(s, k, brush); G.sfx('star'); }, { pad: false, r: k === 'la' || k === 'ua' ? 1.25 : 1.35 })); take(pots[0]); },
        check: () => { const b = todo.find(([s, k]) => c[s][k] !== full[k]); return b ? { s: b[0], k: b[1], v: c[b[0]][b[1]] } : true; }, reset,
        wrong: () => { todo.forEach(([s, k]) => { c[s][k] = full[k]; }); const [s, k] = todo[0]; c[s][k] = pots.find(x => x !== full[k]); ve(); },
        solve: async fast => { for (const [s, k] of todo) { take(full[k]); put(s, k, full[k]); if (!fast) { G.sfx('pop'); await m.nap(650); } } },
        ask: lv === 3 ? [T.to, T.to3] : [T.to, T.to2], explain: r => [S.mau(r.s === 'L' ? 'R' : 'L', r.k, full[r.k]), r.v ? S.conTo(r.s, r.v) : S.chuaTo(r.s)], after: T.doi });
      m.carry(null); c.L = { ...full }; c.R = { ...full }; marks = []; ve();
    }

    // 2. DÁN HÌNH: đứng vào đúng ô soi gương trên cánh phải
    {
      const hs = L1 ? ['hoa'] : lv === 2 ? some(HK, 2) : G.shuffle(HK), cells = L1 ? [[0, 0], [0, 1], [0, 2]] : [0, 1].flatMap(r => [0, 1, 2].map(q => [r, q]));
      const chon = L1 ? [pick(cells)] : lv === 2 ? [[0, rnd(3)], [1, rnd(3)]] : (r => [[r, 0], [r, 2], [1 - r, rnd(3)]])(rnd(2)), left = hs.map((k, i) => ({ k, r: chon[i][0], c: chon[i][1], s: -1 })), R = {}; let cur = hs[0];
      const redo = () => { deco.length = 0; deco.push(...left, ...Object.entries(R).map(([k, [r, q]]) => ({ k, r, c: q, s: 1 }))); marks = cells.filter(([r, q]) => !Object.values(R).some(a => a[0] === r && a[1] === q)).map(([r, q]) => [1, ...CELL[r][q]]); ve(); };
      const put = (k, r, q) => { for (const o in R) if (R[o][0] === r && R[o][1] === q) delete R[o]; R[k] = [r, q]; redo(); }, take = k => { cur = k; m.carry({ build: dau(k) }); }, bad = () => left.find(d => !R[d.k] || R[d.k][0] !== d.r || R[d.k][1] !== d.c); redo();
      await m.make({ key: 'dan-' + left.map(d => `${d.k}${d.r}${d.c}`).join('-'), label: 'Đặt hình đối xứng: ' + left.map(d => `${HINH[d.k]} (${HANG[d.r]}, ${COT[d.c]})`).join(', '), okAt: [9, 6.1], shot: view,
        build: api => { pal.spot = { x: ax - 10.6, z: az + 8.6 }; if (!L1) hs.forEach((k, i) => api.pad(-9 + i * 3.7, 6.1, '', () => take(k), { build: bay(k), r: 1.5 })); cells.forEach(([r, q]) => api.pad(...spot(1, CELL[r][q]), '', () => { put(cur, r, q); G.sfx('star'); }, { pad: false, r: 1.15 })); take(hs[0]); },
        check: () => { const d = bad(); return d ? { d, v: R[d.k] && R[d.k].slice() } : true; }, reset: () => { for (const k in R) delete R[k]; redo(); },
        wrong: () => { left.forEach(d => { R[d.k] = [d.r, d.c]; }); const d = left[0]; R[d.k] = cells.find(([r, q]) => !left.some(e => e.r === r && e.c === q)); redo(); },
        solve: async fast => { for (const d of left) { take(d.k); put(d.k, d.r, d.c); if (!fast) { G.sfx('pop'); await m.nap(800); } } },
        ask: L1 ? T.dat1 : T.dat2, explain: r => [S.hinh(r.d.k, r.d.r, r.d.c), r.v ? S.conDat(r.d.k, ...r.v) : S.thieu(r.d.k)] });
      m.carry(null); marks = []; left.forEach(d => { delete d.s; }); deco.length = 0; deco.push(...left); ve();
    }

    // ---------- bướm ngồi dậy, bay thẳng một vòng rồi bay tới Nhà Hát
    const look = { c, deco }; hold(); pal.spot = { x: ax + 7.6, z: az + 11.6 }; await m.walk(ax + 5.5, az + 13); P.yaw = PI + .5; tranh.remove(); const big = m.prop(buom(look), BX, .1, BZ, { sr: 2.6 }); big.g.rotation.x = -PI / 2; m.shot({ x: ax, z: az + 6, y: 4, yaw: 0, dist: 20, pitch: .3 }); G.sfx('star');
    { const talk = m.say(T.bay, 'buom'); talk.catch(() => {}); await m.tween(1500, u => { big.g.rotation.x = -PI / 2 * (1 - u); big.g.position.set(BX, .24 + 5.6 * u, BZ - 1.5 * u); big.g.scale.setScalar(1 - .35 * u); }); big.y0 = 5.84; big.z = BZ - 1.5; m.play('cheer', 900).catch(() => {}); await m.tween(1500, u => { big.g.position.x = BX + sin(u * 2 * PI) * 5; big.g.position.y = 5.84 + sin(u * PI) * 1.2; }); await talk; }
    pal.spot = null; free(); await m.ride('buggy', { say: T.xe }); const den = Promise.all([big.move(mx - 10.6, 6, mz - 1.2, 4200, 5), m.tween(4200, u => big.g.scale.setScalar(.65 - .25 * u))]); den.catch(() => {}); await m.go({ x: mx, z: mz + 20.6 }, { icon: '🦋', r: 5.5 }); await den; m.unride();

    // 3. GHÉP CÁNH: mang nửa cánh bên phải tới đúng bạn múa
    const ban = []; {
      const K = .36, YC = 5.2 * K + .25, nen = pick(['cam', 'troi', 'la']); let ds;
      const mk = (col, dc) => ({ c: { L: { ub: col, lb: col }, R: { ub: col, lb: col } }, deco: dc });
      if (L1) ds = some(MK, 3).map((k, i) => ({ id: k, o: mk(k, [{ k: HK[i], r: 0, c: 1, big: 1.35 }]) }));
      else if (lv === 2) ds = HK.map(k => ({ id: k, o: mk(nen, [{ k, r: 0, c: 1, big: 1.7 }]) }));
      else { const [a, b] = some(HK, 2); ds = [[a, b], [b, a], [a, a]].map(([u, v]) => ({ id: u + '-' + v, u, v, o: mk(nen, [{ k: u, r: 0, c: 1, big: 1.45 }, { k: v, r: 1, c: 1, big: 1.25 }]) })); }
      const bins = ds.map(d => ({ ...d, build: buom({ ...d.o, half: true }, K, YC, -1.2) })), items = ds.map(d => ({ ...d, bin: d.id, build: p => p.at(.5, 1.42 - 1.9, .3, 0, q => wing(q, 1, d.o), .28) }));
      const theo = each(() => ban.forEach(b => { if (b.s) { b.f.g.position.x = b.s.x; b.f.g.position.z = b.s.z - 1.2; } })), tl = (hold(), m.shot({ x: mx, z: mz + 9.4, y: 2.2, yaw: 0, dist: 18, pitch: .5 }), m.say(T.mua, 'buom')); tl.catch(() => {}); if (hyp(P.x - mx, P.z - mz - 8) > 15.5) await m.walk(mx, mz + 15); await tl;
      await m.sort({ key: 'ghep-' + ds.map(d => d.id).sort().join('_'), label: 'Ghép nửa cánh đối xứng' + (L1 ? ' theo màu' : lv === 2 ? ' theo hình' : ' theo vị trí hình'), at: 'music', bins, items, ask: T.ghep,
        explain: (it, b) => (L1 ? [S.canhMau(b.id), S.nuaMau(it.id)] : lv === 2 ? [S.canhHinh(b.id), S.nuaHinh(it.id)] : [S.canhHai(b.u, b.v), S.nuaHai(it.u, it.v)]),
        placed: async it => { const s = W.pads.find(q => q.o.id === it.bin && q.o.o); s.pad.g.children.slice(1).forEach(g => { g.visible = false; }); const f = m.prop(buom({ ...it.o, fast: 8 + ban.length }, K), s.x, YC + .1, s.z - 1.2, { shadow: false }); ban.push({ f, s }); G.sfx('star'); await m.nap(700); },
        after: async () => { theo(); const tk = m.say(T.du, 'buom'); tk.catch(() => {}); await Promise.all(ban.map((b, i) => { b.f.x = b.s.x; b.f.z = b.s.z - 1.2; b.s = null; return b.f.move(mx + [-3.6, 9.6, 3.6][i], [6.4, 5, 6.4][i], mz - .6, 1500, 1.6); })); await tk; } });
    }

    // 4. GOM ĐỒ (mức 2, 3): món nào hai bên giống hệt nhau
    if (!L1) {
      const kk = G.shuffle(Object.keys(DO)), good = kk.slice(0, 4), bad = [kk[4], kk[5], kk[0]];
      await m.collect({ key: `gom-${lv}-` + good.slice().sort().join('-'), label: 'Nhặt đồ đối xứng', at: 'music', spots: G.shuffle([[-8.6, 3.6], [-3, 3.4], [3, 3.4], [8.6, 3.6], [-6, 9.2], [0, 8.2], [6, 9.2]].map(([x, z]) => ({ x: mx + x, z: mz + z }))), items: [...good.map(k => ({ ok: true, k, html: mon(k, 0) })), ...bad.map(k => ({ ok: false, k, html: mon(k, lv - 1) }))], ask: T.gom, explain: o => [LECH[o.k][lv - 2], T.soi], brief: o => LECH[o.k][lv - 2] });
    }

    // ---------- bất ngờ: cưỡi bướm bay qua phố về xưởng vẽ, cả đội múa bay theo
    {
      hold(); m.shot({ x: mx, z: mz + 8, y: 2.4, yaw: -.5, dist: 15, pitch: .36 }); const tk = m.say(T.lung, 'buom'); tk.catch(() => {}); big.remove(); const fl = m.prop(buom({ ...look, fast: 5 }), mx - 10.6, 6, mz - 1.2, { s: .4, sr: 2.4 }); fl.g.rotation.order = 'YXZ';
      const a = { x: mx, z: mz + 9 }, b = { x: ax, z: az + 10.5 }, q = { x: mx - 30, z: (a.z + b.z) / 2 }; await Promise.all([m.walk(a.x + 6.5, a.z + 4), m.tween(1200, u => { fl.g.position.set(mx - 10.6 * (1 - u), 6.14 - 5.4 * u, mz - 1.2 + 10.2 * u); fl.g.scale.setScalar(.4 + .22 * u); fl.g.rotation.x = -1.42 * u; })]); await tk; free(); await m.go(a, { icon: '🦋', r: 2.6 }); hold(); m.shot({ x: mx, z: mz + 9, y: 2.4, yaw: -.5, dist: 16, pitch: .4 });
      let on = 0; const h = C.hero.a.root, seat = each(() => { if (!on) return; const g = fl.g.position, y = g.y + .55; P.x = g.x; P.z = g.z; const r = fl.g.rotation.y + PI, dx = sin(r), dz = cos(r); h.position.set(g.x + dx * .7, y, g.z + dz * .7); h.rotation.y = r; if (pal.a) { pal.x = g.x; pal.z = g.z; pal.v = 0; pal.a.root.position.set(g.x - dx * .8, y, g.z - dz * .8); pal.a.root.rotation.y = r; } ban.forEach((o, i) => { const back = 5 + (i % 2) * 2.4, sd = (i - 1) * 5.2; o.f.g.position.set(g.x - dx * back + dz * sd, Math.max(3, g.y + .5 + sin(C.now * 3 + i)), g.z - dz * back - dx * sd); }); });
      const p0 = { x: P.x, z: P.z }; await m.tween(500, u => { h.position.set(p0.x + (a.x - p0.x) * u, .14 + sin(u * PI) * 1.8 + .5 * u, p0.z + (a.z - p0.z) * u); }); on = 1; P.anim = 'sit'; pal.anim = 'sit'; G.sfx('win');
      const fly = m.tween(7000, u => { const v = 1 - u, x = v * v * a.x + 2 * v * u * q.x + u * u * b.x, z = v * v * a.z + 2 * v * u * q.z + u * u * b.z, dx = 2 * v * (q.x - a.x) + 2 * u * (b.x - q.x), dz = 2 * v * (q.z - a.z) + 2 * u * (b.z - q.z), y = .74 + sin(u * PI) * 12.5; fl.g.position.set(x, y, z); fl.g.rotation.y = Math.atan2(-dx, -dz); m.shot({ x, z, y: y + .6, yaw: -.5, dist: 17, pitch: .5 }); }); fly.catch(() => {});
      await m.nap(1800); await m.say(T.hu, 'buom'); await fly; on = 0; seat(); P.anim = 'idle'; pal.anim = null; P.x = b.x; P.z = b.z + 1.6; pal.x = b.x + 2; pal.z = b.z + 1.6; fl.remove(); G.sfx('pop');
    }
    const bm = m.prop(buom(look), ax - 9.6, 6.2, az - 1.2, { s: .5, shadow: false }); ban.forEach((o, i) => { const p = [[7.8, 7.8, -2], [10.4, 3.9, .4], [13.8, 6.6, -1]][i]; o.f.x = ax + p[0]; o.f.y0 = p[1]; o.f.z = az + p[2]; o.f.g.position.set(o.f.x, p[1], o.f.z); });

    // 5. CỔNG BÓNG: treo nửa bên phải theo thứ tự (mức 3: từ trên xuống, có quả thừa)
    const n = L1 ? 3 : 4, GZ = az + 1.2, bc = some(MK, n), cong = m.prop(gate(bc, n), ax, 0, GZ, { sr: 1 }), gh = range(n).map(i => { const a = goc(i, n); return m.prop(ghost, ax + cos(a) * AR, AY + sin(a) * AR, GZ + .45, { shadow: false }); }); void cong; free();
    {
      const thu = i => (lv === 3 ? n - 1 - i : i), its = range(n).map(i => ({ m: bc[thu(i)], pos: i })); if (lv === 3) its.push({ m: MK.find(k => !bc.includes(k)) });
      await m.order({ key: `cong-${lv}-` + bc.join('-'), label: `Treo bóng đối xứng, ${lv === 3 ? 'từ trên xuống' : 'từ dưới lên'}: ` + its.slice(0, n).map(o => MAU[o.m][1]).join(', '), at: { x: ax, z: az + 10.5 }, shot: { x: ax, z: az + 7.2, y: 2.8, dist: 21, pitch: .38 }, gap: its.length > 4 ? 4.2 : 4.8,
        items: its.map(o => ({ ...o, color: hex(o.m), build: p => bong(p, 0, 1.25, -.5, .82, o.m) })), ask: () => { pal.spot = { x: ax + 10.8, z: az + 9 }; return m.say(lv === 3 ? T.cong3 : T.cong1); }, explain: (o, i) => [S.bong(i, its[i].m), S.bongCon(o.m)], brief: (o, i) => [lv === 3 ? T.demXuong : T.demLen, S.bong(i, its[i].m)],
        placed: async (o, i) => { const s = W.pads.find(q => q.o.pos === i && q.o.m === o.m), j = thu(i), a = goc(j, n), f = m.prop(p => bong(p, 0, 0, 0, .84, o.m), s ? s.x : P.x, 1.6, s ? s.z : P.z, { shadow: false }); await f.move(ax + cos(a) * AR, AY + sin(a) * AR, GZ + .45, 650, 1.4); gh[j].remove(); G.sfx('star'); } });
    }

    // 6. NỬA BỘ RIA: chú Khỉ vẽ ria mà ngủ gật, soi gương mới thấy thiếu một nửa
    {
      const kh = C.who('nart'), ba = lv === 3, head = kh.v.J.head, gan = s => { const p = new C.Paint(); ria(p, s, ba, .0098, 0, .4, .8); const g = p.mesh(); head.add(g); m.clean(() => head.remove(g)); }; gan(-1); m.clean(() => { kh.x = kh.home.x; kh.z = kh.home.z; kh.yaw = kh.home.yaw; });
      hold(); pal.spot = { x: ax - 4.6, z: az + 3.6 }; m.shot({ x: ax - 8.2, z: az + 4.6, y: 2, yaw: .1, dist: 10, pitch: .22 }); await m.walk(ax - 6.2, az + 5); P.yaw = -PI / 2; const g = m.prop(p => { p.soft(0, 0, 0, 2.7, 1.05, 1.3, '#8a5cd6', { b: .15 }); p.box(0, .4, .66, 2.3, .25, .04, GOLD); p.at(0, 1, 0, 0, guong(ba), .85); }, ax, 0, GZ - .2, { sr: 1.6 }); await m.npcTo('nart', ax - 9.6, az + 4.8, 6); kh.yaw = .25; await m.say([T.ria, T.ria2], 'nart'); pal.spot = null; free();
      const di = m.npcTo('nart', ax - 8.4, az + 2.4, 5); di.catch(() => {}); await m.go({ x: ax + 1.5, z: az + 7.4 }, { say: T.toi, icon: '🪞' }); await di; void g;
      const cu = m.say(T.cuoi, 'buom'); cu.catch(() => {}); await cu;
      const kinds = L1 ? ['len', 'xuong', 'thang'] : lv === 2 ? ['len', 'xuong', 'nguoc'] : ['len', 'mau', 'xuong'], ly = { xuong: [T.x_xuong, T.x_len], thang: [T.x_thang, T.x_len], nguoc: [T.x_nguoc, T.x_goc], mau: [T.x_mau, T.x_do] };
      await m.choose({ key: `ria-${lv}`, label: 'Chọn nửa bộ ria đối xứng', at: { x: ax, z: az + 10.9 }, shot: { x: ax, z: az + 7.6, y: 2.4, dist: 21, pitch: .58 }, gap: 6.8, options: kinds.map(k => ({ ok: k === 'len', k, html: nuaMat(k, ba), y: .3 })), ask: () => { pal.spot = { x: ax + 11, z: az + 5.4 }; return m.say(T.chon); }, explain: o => ly[o.k], brief: o => ly[o.k].slice().reverse(),
        after: async () => { const r = m.prop(p => ria(p, 1, ba, .0191, 0, 0, 0), ax + 6, 5, GZ + .5, { shadow: false }); await r.move(ax, 3.508, GZ - .2 + .612, 800, 1); G.sfx('star'); gan(1); } });
    }

    // ---------- mở hội: cả đàn bướm bay vòng quanh cổng, chú Khỉ nhảy với bộ ria đủ hai bên
    hold(); const kh = C.who('nart'); m.shot({ x: ax - 1, z: az + 4, y: 3.6, yaw: 0, dist: 17, pitch: .2 }); await m.walk(ax + 5.4, az + 6.4); P.yaw = 0; pal.spot = { x: ax + 7.6, z: az + 5.6 }; kh.yaw = .3; const all = [bm, ...ban.map(o => o.f)], p1 = all.map(o => o.g.position.clone()), t0 = C.now;
    each(() => { const t = C.now - t0, k = Math.min(1, t / 1.4); all.forEach((o, i) => { const a = i * PI / 2 + t * .9; o.g.position.set(p1[i].x + (ax + cos(a) * 7.4 - p1[i].x) * k, p1[i].y + (7.6 + sin(a * 2) * .7 + (i ? 0 : .8) - p1[i].y) * k, p1[i].z + (GZ + sin(a) * 2.6 - p1[i].z) * k); }); });
    range(16).forEach(i => { const s = i % 2 ? 1 : -1, j = i >> 1, x = ax + s * (3.4 + j * .9), z = GZ + 1 + (j % 3) * .5, f = m.prop(p => dan(p, HK[j % 3], s, 0, 0, 0, false, .45), x, .2, z, { shadow: false }); f.move(x, 3 + (j % 4) * 1.1, z, 1500 + j * 160, 1).catch(() => {}); });
    G.sfx('win'); kh.anim = 'cheer'; m.play('cheer', 2200).catch(() => {}); await m.say(T.dep, 'nart');
  }
  const hyp = Math.hypot;

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = [...Object.values(T), ...Object.values(LECH).flat()];
    for (const c of MK) { for (const s of ['L', 'R']) { for (const r in MANG) o.push(S.mau(s, r, c)); o.push(S.conTo(s, c)); } o.push(S.canhMau(c), S.nuaMau(c), S.bongCon(c)); for (const i of range(4)) o.push(S.bong(i, c)); }
    for (const s of ['L', 'R']) o.push(S.chuaTo(s));
    for (const k of HK) { o.push(S.thieu(k), S.canhHinh(k), S.nuaHinh(k)); for (const r of [0, 1]) for (const c of [0, 1, 2]) o.push(S.hinh(k, r, c), S.conDat(k, r, c)); for (const b of HK) o.push(S.canhHai(k, b), S.nuaHai(k, b)); }
    return [...new Set(o)];
  };

  if (!G.learn.SKILLS['ve.doixung']) Object.assign(G.learn.SKILLS, { 've.doixung': 'Vẽ nửa đối xứng' });
  C.mission({ id: 'doixung', kid: 'bum', area: 've', skill: 've.doixung', title: 'Bướm một cánh', icon: '🦋', giver: 'nart', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Thợ đồng hồ và kẻ kéo kim": hạ mặt đồng hồ xuống sân, chỉnh kim, tìm bánh răng, gõ chuông, rồi gặp Chim Cúc Cu không chịu đi ngủ
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', RED = '#e23d4f', BLUE = '#1f78d1', GOLD = '#ffd23f', cap = s => s[0].toUpperCase() + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  // giờ là một số: 7 là bảy giờ, 7.5 là bảy giờ rưỡi
  const hr = t => ((Math.floor(t + .01) - 1) % 12 + 12) % 12 + 1, half = t => t - Math.floor(t + .01) > .25, norm = t => hr(t) + (half(t) ? .5 : 0);
  const tt = t => `${N[hr(t)]} giờ${half(t) ? ' rưỡi' : ''}`, txt = t => `${hr(t)} giờ${half(t) ? ' rưỡi' : ''}`;

  // ---------- câu nói
  const S = {
    dang: t => `Đồng hồ đang chỉ ${tt(t)}.`, nay: t => `Đồng hồ này chỉ ${tt(t)}.`, can: t => `Mình cần ${tt(t)}.`, bien: t => `Biển này ghi ${tt(t)}.`, doi: t => `Đồng hồ của con chỉ ${tt(t)}.`,
    ngan: t => (half(t) ? `Kim ngắn vừa đi qua số ${N[hr(t)]}.` : `Kim ngắn chỉ đúng số ${N[hr(t)]}.`), phai: t => (half(t) ? `Kim ngắn phải vừa đi qua số ${N[hr(t)]}.` : `Kim ngắn phải chỉ đúng số ${N[hr(t)]}.`), dai: t => (half(t) ? 'Giờ rưỡi thì kim dài chỉ số sáu.' : 'Giờ đúng thì kim dài chỉ số mười hai.'),
    bay: t => `Bây giờ là ${tt(t)}.`, them: (a, k) => `Con biết vì ${N[a]} thêm ${N[k]} là ${N[a + k]}.`, bot: (a, k) => `Con biết vì ${N[a]} bớt ${N[k]} là ${N[a - k]}.`, dem: (a, k) => `Con đếm từ ${N[a]}, thêm ${N[k]} số nữa nhé.`, lui: (a, k) => `Con đếm lùi từ ${N[a]}, bớt ${N[k]} số nhé.`,
    kem: k => `${cap(N[k])} giờ nữa xe kem sẽ tới.`, su: k => `${cap(N[k])} giờ trước, sư tử vẫn còn ngủ.`, ngu: k => `${cap(N[k])} giờ nữa là giờ đi ngủ.`, rang: k => `${cap(N[k])} giờ nữa bánh răng mới làm xong.`,
    noi: t => `Bánh răng ở nơi có đồng hồ chỉ ${tt(t)}.`, dem1: t => `Đêm nay chim ngủ lúc ${tt(t)} nhé.`, bao: t => `Thầy cần đồng hồ reo lúc ${tt(t)}.`,
    chuong: n => `Con nhặt ${N[n]} chuông.`, chuongCan: n => `Mình cần đúng ${N[n]} chuông.`, keu: n => `Đồng hồ chỉ ${N[n]} giờ thì gõ ${N[n]} chuông.`, trua: (a, b) => `Chim ngủ một giấc từ ${N[a]} giờ tới ${N[b]} giờ.`, qua: (a, b) => `Từ ${N[a]} tới ${N[b]}, kim ngắn đi ${N[b - a]} số.`,
    sai: t => `Đồng hồ chỉ ${tt(t)}, biển ghi sai rồi.`,
  };
  const T = {
    viec: 'Con làm thợ đồng hồ, chỉnh kim cho đúng giờ nhé.', loan: 'Boong! Kim quay lung tung rồi! Mình hạ đồng hồ xuống sửa nhé.', do: 'Con đi vào ô đỏ thì kim ngắn quay một số.', xanh: 'Ô đỏ quay kim ngắn, ô xanh quay kim dài nhé.',
    toi: 'Con chỉnh đồng hồ tới lúc ấy nhé.', ve: 'Con quay đồng hồ về lúc ấy nhé.', ra: 'Đúng giờ rồi! Mọi người ra phố thôi!',
    thieu: 'Tháp thiếu một bánh răng vàng. Con xem ba nơi này nhé.', di: 'Con đi tới nơi ấy nhé.', dau: 'Con xem đồng hồ trên đầu, rồi tìm biển ghi đúng giờ ấy.', tim: 'Con tìm đồng hồ chỉ đúng lúc ấy nhé.', co: 'Bánh răng vàng đây rồi!', mang: 'Con mang bánh răng về tháp nhé.', gan: 'Tách! Bánh răng quay rồi!',
    lui: 'Cúc cu! Ơ, kim đồng hồ tự quay lùi kìa!', mat: 'Có ai đang nhìn mình trong tháp thế nhỉ?', chuong: 'Con nhặt số chuông bằng số giờ nhé.', nhin: 'Con xem kim ngắn chỉ số mấy, rồi nhặt bấy nhiêu chuông.', moi: 'Chim ngủ bao lâu? Mỗi giờ con nhặt một chuông.', van: 'Thêm cả giờ thì kim dài vẫn chỉ số sáu.', reo: 'Kính coong! Chuông kêu hay quá!',
    lon: 'Việc buổi sáng và buổi tối bị lẫn lộn hết rồi.', sort: 'Con mang việc tới mặt trời hoặc mặt trăng nhé.', sang: 'Mặt trời là buổi sáng, mặt trăng là buổi tối.', gon: 'Ngày và đêm gọn gàng rồi!',
    ord2: 'Buổi sáng, con đi từ giờ sớm nhất đến giờ muộn nhất.', ord3: 'Vẫn còn giờ sớm hơn. Con nhìn kim ngắn nhé.', ordOk: 'Đúng thứ tự rồi! Kim đi mãi một chiều.', ruoi: 'Cùng một số thì giờ đúng tới trước giờ rưỡi.',
    chon: 'Con chọn đồng hồ ấy giúp thầy nhé.', nhat: 'Vài đồng hồ bị ghi sai giờ.', nhat2: 'Con nhặt hết đồng hồ ghi sai nhé.', dung: 'Biển ghi đúng rồi con ạ.', doi: 'Hai kim bị đổi chỗ cho nhau rồi.', sachOk: 'Con tinh mắt quá!',
    ai: 'Ơ, có tiếng cánh vỗ trong tháp! Con lại gần xem nhé.', c1: 'Cúc cu! Tớ là Chim Cúc Cu đây.', c2: 'Tớ kéo kim lùi lại vì chưa muốn đi ngủ!', c4: 'Tớ xin lỗi nhé! Chỉnh tới giờ đi ngủ giúp tớ với!', dem: 'Đêm xuống rồi. Đèn sáng khắp trường.', c6: 'Cúc cu! Chúc cả phố ngủ ngon!',
  };
  const story = h => [`${h} ơi, tháp đồng hồ hỏng, cả phố lộn giờ rồi!`, T.viec], end = 'Đồng hồ chạy đúng rồi. Cám ơn thợ đồng hồ tí hon!';
  // việc trong ngày; mức 1 giờ đúng, mức 2 giờ rưỡi
  const EV = [{ k: 'bread', i: '🥐', t: 7, s: 'bánh mì ra lò' }, { k: 'lion', i: '🦁', t: 9, s: 'sư tử tập thể dục' }, { k: 'ice', i: '🍦', t: 3, s: 'xe kem tới chơi' }, { k: 'train', i: '🚂', t: 10, s: 'tàu hỏa chạy' }];
  const evSay = (e, t) => `Con chỉnh tới ${tt(t)} cho ${e.s} nhé.`;
  const DAY = [{ i: '🐓', b: 'am', s: 'Sáu giờ, gà gáy ò ó o.', e: 'Gà gáy lúc mặt trời mọc.' }, { i: '🍳', b: 'am', s: 'Bảy giờ, ngủ dậy rồi ăn trứng.', e: 'Ngủ dậy là lúc trời vừa sáng.' }, { i: '🎒', b: 'am', s: 'Tám giờ, đeo cặp vào lớp học.', e: 'Mình vào lớp lúc trời sáng.' },
    { i: '🍲', b: 'pm', s: 'Bảy giờ, cả nhà ăn cơm, trời đã tối.', e: 'Trời đã tối nên có mặt trăng.' }, { i: '🌠', b: 'pm', s: 'Tám giờ, ngắm sao trên trời.', e: 'Trời tối mới ngắm được sao.' }, { i: '😴', b: 'pm', s: 'Chín giờ, đắp chăn ngủ khò.', e: 'Mình đắp chăn ngủ khi trời tối.' }];
  const SHOPS = [['bakery', 'Tiệm Bánh'], ['library', 'Thư Viện'], ['plaza', 'Quảng Trường']];

  // ---------- đồng hồ trên nhãn: kim ngắn đỏ, kim dài xanh. swap: hai kim đổi chỗ
  const face = (t, px = 132, swap) => {
    const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`, a = hr(t) * 30 + (half(t) ? 15 : 0), b = half(t) ? 180 : 0, [s, l] = swap ? [b, a] : [a, b];
    let o = `<circle r="100" fill="#fffdf4" stroke="${INK}" stroke-width="9"/>`; for (let h = 1; h <= 12; h++) { const r = h * PI / 6; o += `<text x="${(Math.sin(r) * 76).toFixed(1)}" y="${(-Math.cos(r) * 76 + 10).toFixed(1)}" text-anchor="middle" font-size="28" font-weight="900" fill="${INK}">${h}</text>`; }
    return `<svg viewBox="-106 -106 212 212" style="width:${px}px;height:${px}px;display:block">${o}<path transform="rotate(${l})" d="M-5 14V-44H-12L0 -63L12 -44H5V14Z" fill="${BLUE}" ${st}/><path transform="rotate(${s})" d="M-8 10V-21H-17L0 -46L17 -21H8V10Z" fill="${RED}" ${st}/><circle r="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></svg>`;
  };
  const arrow = back => `<svg viewBox="0 0 100 100" style="width:66px;height:66px;display:block${back ? ';transform:scaleX(-1)' : ''}"><path d="M22 66A34 34 0 1 1 76 70" fill="none" stroke="${RED}" stroke-width="13" stroke-linecap="round"/><path d="M92 54L70 92L56 58Z" fill="${RED}"/></svg>`;
  const longPad = `<svg viewBox="0 0 100 100" style="width:66px;height:66px;display:block"><circle cx="50" cy="50" r="44" fill="#fffdf4" stroke="${INK}" stroke-width="5"/><path d="M45 50V24H36L50 8L64 24H55V50Z" fill="${BLUE}"/><path d="M45 50V76H36L50 92L64 76H55V50Z" fill="${BLUE}" opacity=".35"/></svg>`;
  const sun = `<svg viewBox="0 0 100 100" style="width:110px;height:110px;display:block">${range(0, 7).map(i => `<path d="M50 4L58 20H42Z" fill="#ff9f43" transform="rotate(${i * 45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="27" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><circle cx="41" cy="47" r="3.5" fill="${INK}"/><circle cx="59" cy="47" r="3.5" fill="${INK}"/><path d="M41 57Q50 66 59 57" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></svg>`;
  const moon = `<svg viewBox="0 0 100 100" style="width:110px;height:110px;display:block"><circle cx="50" cy="50" r="46" fill="#3b3a86"/><path d="M62 16A35 35 0 1 0 84 64A29 29 0 1 1 62 16Z" fill="#ffe89a" stroke="${INK}" stroke-width="3"/><circle cx="72" cy="36" r="4" fill="#fff"/><circle cx="82" cy="50" r="3" fill="#fff"/></svg>`;

  // ---------- vật trong cảnh
  const R = 4.2;
  const bigFace = p => {
    p.cyl(0, 0, -.35, R + .35, .3, '#3d93dd', { rx: PI / 2, seg: 36 }); p.cyl(0, 0, -.1, R, .12, '#fffdf4', { rx: PI / 2, seg: 36, flat: 1 });
    for (let h = 1; h <= 12; h++) { const a = h * PI / 6; p.sign(Math.sin(a) * 3.35, Math.cos(a) * 3.35 - .62, .06, String(h), { w: 1.24, h: 1.24, bg: 'none', board: false }); p.box(Math.sin(a) * 3.98, Math.cos(a) * 3.98, .02, .14, .2, .05, INK, { rz: -a, flat: 1 }); }
  };
  const shortHand = p => { p.box(0, -.5, 0, .44, 1.95, .1, RED, { flat: 1 }); p.roof(0, 1.4, .05, 1.15, .95, .1, RED, { flat: 1 }); }, longHand = p => { p.box(0, -.6, 0, .28, 2.75, .1, BLUE, { flat: 1 }); p.roof(0, 2.1, .05, .8, .8, .1, BLUE, { flat: 1 }); p.ball(0, 0, .2, .34, GOLD, { seg: 12, sz: .5 }); };
  const legs = p => { for (const s of [-1, 1]) { p.cyl(s * 1.7, .3, 0, .22, 1.1, '#3d93dd', { seg: 8 }); p.ball(s * 1.75, .3, .25, .48, '#ff6b5e', { seg: 10, sy: .62, sz: 1.5 }); } };
  const gear = (r, c = GOLD) => p => { p.cyl(0, 0, -.12, r, .24, c, { rx: PI / 2, seg: 16 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.box(Math.sin(a) * r * .9, Math.cos(a) * r * .9, 0, r * .42, r * .38, .24, c, { rz: -a }); } p.cyl(0, 0, .1, r * .42, .06, '#fff6d8', { rx: PI / 2, seg: 12 }); p.ball(0, 0, .16, r * .18, INK, { seg: 7, sz: .5 }); };
  const bell = p => { p.cyl(0, .25, 0, .52, .2, '#ffb800', { seg: 12 }); p.cyl(0, .4, 0, .44, .62, GOLD, { r2: .26, seg: 12 }); p.ball(0, 1.02, 0, .27, GOLD, { seg: 9 }); p.ball(0, .2, 0, .15, INK, { seg: 7 }); p.ring(0, 1.36, 0, .13, .05, '#ff6b5e', { seg: 10 }); };
  const bird = (capOn, shut) => p => {
    p.ball(0, .75, 0, .72, '#4fb3e8', { seg: 14, sy: 1.05 }); p.ball(0, .66, .22, .56, '#fff3c4', { seg: 12, sz: .95 }); p.ball(0, 1.6, .05, .56, '#4fb3e8', { seg: 14 });
    for (const s of [-1, 1]) { p.ball(s * .7, .8, -.02, .42, '#2f8fcb', { seg: 9, sz: .7, rz: s * .35, sy: 1.2 }); p.ball(s * .22, 1.72, .48, .15, '#ffffff', { seg: 9 }); if (shut) p.box(s * .22, 1.68, .62, .24, .05, .05, INK); else p.ball(s * .21, 1.72, .6, .075, INK, { seg: 7 }); p.ball(s * .4, 1.5, .4, .1, '#ff9fb2', { seg: 7, sz: .5 }); p.cyl(s * .25, 0, .1, .05, .2, '#ff9f43', { seg: 5 }); p.ball(s * .25, .04, .2, .15, '#ff9f43', { seg: 7, sy: .4, sz: 1.5 }); }
    p.cone(0, 1.55, .5, .15, .42, '#ff9f43', { seg: 6, rx: PI / 2 }); p.box(0, .6, -.75, .4, .12, .8, '#2f8fcb', { rx: .5 });
    if (capOn) { p.cone(.08, 1.95, 0, .5, 1.05, '#ff6b9a', { seg: 12, rz: -.35 }); p.cyl(0, 1.92, 0, .54, .18, '#ffffff', { seg: 12 }); p.ball(.47, 2.9, 0, .16, '#ffffff', { seg: 8 }); } else for (const k of [-.3, 0, .3]) p.cone(k * .4, 2.05, 0, .1, .45, '#ffd23f', { seg: 5, rz: -k * 1.6 });
  };
  const eyesDraw = p => { for (const s of [-1, 1]) { p.ball(s * .55, 0, 0, .42, '#ffffff', { seg: 12, sz: .4 }); p.ball(s * .5, -.05, .16, .2, INK, { seg: 9, sz: .4 }); } };
  const feet = (p, w = .3, c = INK) => { for (const s of [-1, 1]) { p.cyl(s * w, 0, 0, .06, .45, c, { seg: 5 }); p.ball(s * w, .07, .1, .17, '#ff6b5e', { seg: 7, sy: .6, sz: 1.4 }); } }, look = (p, y, z, w = .2) => { for (const s of [-1, 1]) { p.ball(s * w, y, z, .13, '#fff', { seg: 8 }); p.ball(s * w, y, z + .1, .065, INK, { seg: 6 }); } };
  const SHOW = {
    bread(p) { feet(p); p.ball(0, .95, 0, .62, '#e8a04c', { seg: 12, sy: 1.15 }); for (const y of [.75, 1.45]) p.ball(0, y, 0, .5, '#f3bd6b', { seg: 10, sy: .5, sz: 1.2 }); look(p, 1.2, .56); },
    ice(p) { feet(p); p.cyl(0, .4, 0, .16, .95, '#e2a457', { r2: .52, seg: 10 }); p.ball(0, 1.55, 0, .6, '#ffb3d1', { seg: 12 }); p.ball(0, 2.2, 0, .42, '#fff3d6', { seg: 10 }); p.ball(0, 2.65, 0, .15, RED, { seg: 7 }); look(p, 1.6, .54); },
    lion(p) { feet(p, .3, '#e8a13a'); p.ball(0, .8, 0, .5, '#ffc04d', { seg: 10 }); p.ball(0, 1.55, -.1, .78, '#c96a2b', { seg: 12, sz: .6 }); p.ball(0, 1.55, .15, .52, '#ffc04d', { seg: 12 }); look(p, 1.65, .6); p.ball(0, 1.48, .68, .1, INK, { seg: 6 }); p.box(0, 1.95, .1, 1.1, .16, .9, '#3fa9f5'); for (const s of [-1, 1]) { p.cyl(s * .85, 1, .1, .07, .7, '#4b5d78', { seg: 6 }); p.ball(s * .85, .95, .1, .22, '#4b5d78', { seg: 8 }); p.ball(s * .85, 1.75, .1, .22, '#4b5d78', { seg: 8 }); } },
    train(p) { p.box(0, .35, 0, 1.9, .3, 1, '#4b5d78'); p.cyl(-.9, 1, 0, .45, 1.2, '#ff5d6c', { rz: -PI / 2, seg: 12 }); p.box(-.55, .6, 0, .75, 1.3, .95, '#3fa9f5'); p.box(-.55, 1.85, 0, 1, .16, 1.15, GOLD); p.cyl(.55, 1.35, 0, .13, .5, INK, { r2: .24, seg: 8 }); p.ball(.6, 2.15, 0, .26, '#ffffff', { seg: 8 }); for (const x of [-.6, 0, .6]) p.cyl(x, .3, .45, .28, .14, INK, { rx: PI / 2, seg: 10 }); },
  };
  const glow = o => { o.g.traverse(k => { if (k.isMesh && k.material === C.mat()) k.material = lit(); }); return o; }; let LM = null; const lit = () => LM || (LM = new window.THREE.MeshBasicMaterial({ vertexColors: true }));

  async function steps(m, lv) {
    const B = C.blocks.school, X = B.x, Z = B.z, P = C.player, L1 = lv === 1, soft = p => { p.catch(() => {}); }, sleep = ms => m.nap(ms);
    const YARD = { y: 5.3, z: Z - .9, s: 1 }, TOWER = { y: 9.6, z: Z - 4.1, s: .56 }, WIDE = { x: X, z: Z + 8, y: 3.7, yaw: 0, dist: 24, pitch: .5 }, SEE = { x: X, z: Z - 3, y: 6.6, yaw: 0, dist: 21, pitch: .2 };

    // ---------- chiếc đồng hồ lớn: ba mảnh (mặt, kim ngắn, kim dài) cùng đi với nhau
    const hole = m.prop(p => { p.cyl(0, 0, 0, 2.62, .2, '#3d93dd', { rx: PI / 2, seg: 28 }); p.cyl(0, 0, .12, 2.3, .2, '#3a3158', { rx: PI / 2, seg: 28, flat: 1 }); }, X, 9.6, Z - 4.5, { shadow: false });
    const ck = [m.prop(bigFace, X, 9.6, 0, { shadow: false }), m.prop(shortHand, X, 9.6, 0, { shadow: false }), m.prop(longHand, X, 9.6, 0, { shadow: false })], boots = m.prop(legs, X, 0, YARD.z - .1, { shadow: false }); boots.g.visible = false;
    let H = 4, vis = 4, turnNo = 0, u = 0; const mix = (a, b, k) => a + (b - a) * k;
    const pose = (hop = 0) => ck.forEach((o, i) => { const s = mix(TOWER.s, YARD.s, u); o.g.position.set(X, mix(TOWER.y, YARD.y, u) + hop, mix(TOWER.z, YARD.z, u) + i * .16 * s); o.g.scale.setScalar(s); if (i) o.g.rotation.z = -vis * (i === 1 ? PI / 6 : 2 * PI); });
    pose(); const turn = async (to, ms = 650) => { const no = ++turnNo, from = vis; H = to; await m.tween(ms, k => { if (no !== turnNo) return; vis = mix(from, to, k); pose(); }); };
    const down = async v => { const from = u, to = v ? 1 : 0; if (from === to) return; boots.g.visible = false; G.sfx('pop'); await m.tween(900, k => { u = mix(from, to, k); pose(Math.sin(k * PI) * 1.2); }); boots.g.visible = v; };
    const jump = async n => { for (let i = 0; i < n; i++) { G.sfx('star'); await m.tween(330, k => pose(Math.sin(k * PI) * .8)); } pose(); };
    // mỗi việc xong thì một bánh răng gắn quanh tháp và quay
    let gears = 0; const COL = [GOLD, '#ff8fab', '#7ed957', '#6cc4f5', '#ff9f43', '#b48cff'];
    const addGear = async (say) => {
      const i = gears++, a = (lv === 1 ? [-60, 60, -120, 120, 0] : [-45, 45, -90, 90, -135, 135])[i] * PI / 180, gx = X + Math.sin(a) * 3.5, gy = 9.6 + Math.cos(a) * 3.3; C.freeze(true); m.shot(SEE);
      const g = m.prop(p => p.part(0, 0, 0, gear(.85, COL[i]), (o, t) => { o.rotation.z = t * (i % 2 ? 1.3 : -1.3); }), P.x, 2.6, P.z, { shadow: false }); await g.move(gx, gy, Z - 3.9, 1000, 2); G.sfx('correct'); if (say) await m.say(say); await sleep(900); m.shot(null); C.freeze(false);
    };
    const parade = async kind => { C.freeze(true); m.shot({ x: X, z: Z + 3, y: 3.2, yaw: 0, dist: 16.5, pitch: .3 }); const l = range(0, 2).map(i => m.prop(SHOW[kind], X - 11 - i * 2.6, 0, Z + 4.2)); soft(jump(3)); await Promise.all([m.say(T.ra), ...l.map((o, i) => m.tween(4200, k => { const q = k * 30; o.g.position.x = X - 11 - i * 2.6 + q; o.g.position.y = .14 + Math.abs(Math.sin(q * 1.3 + i)) * .55; }))]); l.forEach(o => o.remove()); m.shot(null); C.freeze(false); };

    // ---------- câu chỉnh kim. q: { goal, from, ask, explain, brief, after, card }
    const setClock = async q => {
      await turn(q.from, 700); const lab = q.card ? m.label(`<div class="CT-c item">${q.card}</div>`, { x: X - 6.6, y: 4.6, z: Z + .2 }, { far: 300, ref: 26, max: 1 }) : null, same = () => norm(H) === norm(q.goal);
      const r = await m.make({ key: q.key, label: q.label, shot: { y: WIDE.y, dist: WIDE.dist, pitch: WIDE.pitch }, okAt: [8.4, 2.6],
        build: a => { a.pad(-5, 0, arrow(true), () => turn(H - 1), { color: '#ff9aa6', y: 1.9 }); a.pad(5, 0, arrow(false), () => turn(H + 1), { color: '#ff9aa6', y: 1.9 }); if (!L1) a.pad(0, .4, longPad, () => turn(half(H) ? H - .5 : H + .5), { color: '#8fc6ff', y: 1.9 }); },
        check: () => same() || { t: norm(H) }, reset: () => { soft(turn(q.from, 500)); }, wrong: () => { soft(turn(q.goal + (q.goal === q.from + 1 ? 1 : -1), 100)); },
        solve: async fast => { if (half(H) !== half(q.goal)) await turn(half(H) ? H - .5 : H + .5, fast ? 60 : 900); const d = q.goal - H, n = Math.round(Math.abs(d)); for (let i = 0; i < n; i++) { await turn(H + Math.sign(d), fast ? 60 : 900); if (!fast) await sleep(250); } },
        ask: q.ask, explain: o => [S.dang(o.t), ...q.explain(o.t)], brief: q.brief && (o => [S.dang(o.t), ...q.brief(o.t)]), after: q.after }); if (lab) lab.remove(); return r;
    };
    const why = g => t => [S.can(g), half(t) !== half(g) ? S.dai(g) : S.phai(g)], start = g => { const d = pick([-3, -2, 2, 3]), f = Math.floor(g) + d; return f < 1 || f > 12 ? Math.floor(g) - d : f; };
    const how = [L1 ? T.do : T.xanh];

    // ---------- MỞ: kim quay loạn, hạ đồng hồ xuống sân
    C.freeze(true); m.shot(SEE); soft(turn(vis + 9, 4200)); await m.say(T.loan); m.shot({ ...WIDE, dist: 21 }); await sleep(500); await down(true); await sleep(1600); while (P.frozen) C.freeze(false);

    // 1. CHỈNH KIM cho một việc trong ngày
    if (lv < 3) {
      const e = pick(EV), g = e.t + (L1 ? 0 : .5); await setClock({ key: `chinh-${g}`, label: `Chỉnh kim ${txt(g)}`, goal: g, from: start(g), card: `${e.i}${L1 ? `<small>${txt(g)}</small>` : ''}`, ask: a => m.say(a ? evSay(e, g) : [evSay(e, g), ...how]), explain: why(g), after: () => m.say([S.ngan(g), S.dai(g)]) }); await parade(e.k);
    } else {
      const fw = rnd(3) > 0, k = pick([2, 3, 4]), a = fw ? pick([1, 2, 3, 4, 5, 6]) : pick([7, 8, 9, 10]), g = fw ? a + k : a - k, line = fw ? S.kem(k) : S.su(k), w = fw ? S.them(a, k) : S.bot(a, k);
      await setClock({ key: `tinh-${a}${fw ? '+' : '-'}${k}`, label: `${txt(a)}, ${k} giờ ${fw ? 'nữa' : 'trước'}`, goal: g, from: a, card: fw ? '🍦' : '🦁', ask: r => m.say([S.bay(a), line, fw ? T.toi : T.ve, ...(r ? [] : how)]), explain: t => [half(t) ? S.dai(g) : fw ? S.dem(a, k) : S.lui(a, k)], brief: () => [w], after: () => m.say(w) }); await parade(fw ? 'ice' : 'lion');
    }
    await addGear();

    // 2. ĐI TÌM BÁNH RĂNG: tới nơi có đồng hồ (hoặc biển) đúng giờ
    {
      let g, bad, a, k; if (L1) { g = pick(range(2, 10)); bad = G.shuffle(range(2, 10).filter(x => Math.abs(x - g) > 1)).slice(0, 2); }
      else if (lv === 2) { g = pick([2, 3, 4, 8, 9, 10]) + pick([0, .5]); bad = [half(g) ? g - .5 : g + .5, g - 1]; } else { k = pick([2, 3]); const h = pick([1, 2, 7, 8]), f = h !== 1 && h !== 7 ? 0 : pick([0, .5]); if (f) k = 2; a = h + f; g = a + k; bad = [a, g - 1]; }
      const spot = id => ({ x: C.blocks[id].x + (id === 'library' ? 7.6 : 0), z: C.blocks[id].z + (id === 'library' ? 9.6 : 8) }), sp = G.shuffle(SHOPS), opts = [g, ...bad].map((t, i) => ({ ok: i === 0, t, at: spot(sp[i][0]), nm: sp[i][1], html: lv === 2 ? txt(t) : face(t, 150) })); const pan = async () => { for (const o of G.shuffle(opts)) { const b = o.at; m.shot({ x: b.x, z: b.z - 2, y: 4, yaw: 0, dist: 17, pitch: .3 }); await sleep(2300); } }, tour = async () => { await Promise.all([m.say(T.thieu), pan()]); m.shot(null); };
      const ask = L1 ? [S.noi(g), T.di] : lv === 2 ? [T.dau] : [S.bay(a), S.rang(k), T.tim]; if (lv === 2) m.carry({ html: face(g, 120) });
      await m.choose({ key: `tim-${lv}-${lv === 3 ? a + '+' + k : g}`, label: lv === 3 ? `${txt(a)}, ${k} giờ nữa` : `Tìm nơi ${txt(g)}`, options: opts, ask: async r => { if (!r) await tour(); await m.say(ask); },
        explain: o => (L1 ? [S.nay(o.t), S.can(g), S.phai(g)] : lv === 2 ? [S.bien(o.t), S.ngan(g), S.dai(g)] : [S.nay(o.t), S.dem(hr(a), k)]), brief: o => (lv === 2 ? [S.bien(o.t), S.doi(g)] : lv === 3 ? [S.nay(o.t), S.them(hr(a), k), ...(half(a) ? [T.van] : [])] : [S.nay(o.t), S.can(g)]), after: () => m.say(lv === 3 ? [S.them(hr(a), k), ...(half(a) ? [T.van] : []), T.co] : [S.doi(g), T.co].slice(lv === 2 ? 0 : 1)) });
      m.carry(null); m.carry({ build: gear(.8) }); while (P.frozen) C.freeze(false); await m.go('school', { say: T.mang, icon: '⚙️' }); m.carry(null); await addGear(T.gan);
    }

    // giữa truyện: kim tự quay lùi, có đôi mắt trong tháp
    C.freeze(true); m.shot({ ...SEE, dist: 22, pitch: .22 }); soft(turn(vis - 4, 1800)); await m.say(T.lui); const eyes = m.prop(eyesDraw, X, 9.9, Z - 4.1, { shadow: false }); m.shot({ x: X, z: Z - 4, y: 9, yaw: 0, dist: 15, pitch: .12 }); soft(m.tween(2600, k => { eyes.g.position.x = X + Math.sin(k * PI * 4) * .7; eyes.g.scale.y = Math.abs(k - .5) < .05 ? .15 : 1; })); await m.say(T.mat); await sleep(900); eyes.remove(); m.shot(null); while (P.frozen) C.freeze(false);

    // 3. GÕ CHUÔNG: số chuông bằng số giờ (mức 3: số giờ trôi qua)
    {
      const a = lv === 3 ? pick([1, 2, 3, 4, 5]) : 0, n = L1 ? pick([2, 3, 4, 5]) : lv === 2 ? pick([4, 5, 6, 7, 8]) : pick([2, 3, 4, 5]), b = a + n; await turn(lv === 3 ? a : n, 600);
      await m.count({ key: lv === 3 ? `qua-${a}-${b}` : `chuong-${n}`, label: lv === 3 ? `Từ ${a} giờ tới ${b} giờ` : `Gõ chuông lúc ${n} giờ`, n, item: { icon: '🔔', build: bell }, ask: () => { m.shot(WIDE); return m.say(L1 ? [S.dang(n), T.chuong] : lv === 2 ? [T.nhin] : [S.trua(a, b), T.moi]); },
        explain: x => [S.chuong(x), lv === 3 ? S.qua(a, b) : S.ngan(n), lv === 3 ? T.moi : T.chuong], brief: x => [S.chuong(x), S.chuongCan(n)],
        after: async () => { m.shot({ ...SEE, z: Z + 1, y: 5, dist: 18 }); if (lv === 3) { await turn(b, 1800); await m.say(S.qua(a, b)); } else await m.say(S.keu(n)); await jump(n); await m.say(T.reo); } }); await addGear();
    }
    await down(false);

    // 4. SÁNG hay TỐI (mức 1), XẾP GIỜ sớm đến muộn (mức 2, 3)
    if (L1) {
      await m.say(T.lon); const its = [...G.shuffle(DAY.filter(d => d.b === 'am')).slice(0, 2), ...G.shuffle(DAY.filter(d => d.b === 'pm')).slice(0, 2)];
      await m.sort({ key: 'sangtoi', label: 'Việc buổi sáng, buổi tối', bins: [{ id: 'am', html: sun }, { id: 'pm', html: moon }], items: its.map(d => ({ html: d.i, bin: d.b, d })), ask: [T.sort, T.sang], show: it => m.say(it.d.s), explain: it => [it.d.s, it.d.e], after: T.gon });
    } else {
      const h = pick([7, 8, 9]), ts = lv === 2 ? pick([[h, h + 1.5, h + 2], [h + .5, h + 1, h + 2], [h, h + 1, h + 1.5]]) : [h, h + .5, h + 1, h + 1.5];
      await m.order({ key: `xep-${ts.join('-')}`, label: 'Xếp giờ: ' + ts.map(txt).join(', '), items: ts.map((t, i) => ({ html: face(t, lv === 3 ? 128 : 150), pos: i, t })), ask: T.ord2, explain: (o, p) => [S.nay(o.t), hr(o.t) === hr(ts[p]) ? T.ruoi : T.ord3], brief: (o, p) => [S.nay(o.t), S.can(ts[p])], placed: o => m.say(cap(tt(o.t)) + '.'), after: T.ordOk });
    }
    await addGear();

    // 5. mức 2: chọn đồng hồ báo thức giờ rưỡi. mức 3: tìm đồng hồ ghi sai
    if (lv === 2) {
      const g = pick([2, 3, 4, 8, 9, 10]) + .5; await m.choose({ key: `bao-${g}`, label: `Đồng hồ nào chỉ ${txt(g)}`, options: [g, g - .5, pick([g - 1, g === 4.5 || g === 10.5 ? g - 1 : g + 1])].map((t, i) => ({ ok: i === 0, t, html: face(t, 170) })), ask: [S.bao(g), T.chon], explain: o => [S.nay(o.t), ...(half(o.t) ? [S.can(g), S.phai(g)] : [S.dai(g)])], brief: o => [S.nay(o.t), S.can(g)], after: () => m.say([S.ngan(g), S.dai(g)]) }); await addGear();
    } else if (lv === 3) {
      const hs = G.shuffle([1, 2, 3, 4, 7, 8, 9, 10]).slice(0, 5), kinds = G.shuffle(['next', 'half', 'swap']).slice(0, 2 + rnd(2)), its = hs.map((h, i) => { const k = kinds[i], w = !k && i % 2 ? h + .5 : h, t = k === 'next' ? h + 1 : k === 'half' ? h + .5 : w; return { ok: !!k, k, t, html: `<span style="display:flex;flex-direction:column;align-items:center;gap:2px">${face(t, 124, k === 'swap')}<small style="font-size:27px">${txt(w)}</small></span>` }; });
      await m.collect({ key: 'ghisai', label: 'Tìm đồng hồ ghi sai giờ', items: its, spots: [[-9.4, -4], [0, -4], [9.4, -4], [-4.7, 1.6], [4.7, 1.6]].map(([x, z]) => ({ x: X + x, z: Z + 8 + z })), ask: [T.nhat, T.nhat2], explain: o => [S.nay(o.t), T.dung], found: o => m.say(o.k === 'swap' ? T.doi : S.sai(o.t)), after: T.sachOk }); await addGear();
    }

    // ---------- BẤT NGỜ: Chim Cúc Cu
    while (P.frozen) C.freeze(false); await m.go({ x: X + .4, z: Z + 5 }, { say: T.ai, icon: '❓', r: 2.6 }); C.freeze(true); m.shot(SEE); await down(true); C.pal.spot = { x: X - 5.2, z: Z + 4.8 }; soft(m.walk(X - 2.4, Z + 5.4)); let ch = m.prop(bird(false), X, 8.6, Z - 3.9, { shadow: false }); m.shot({ x: X + .6, z: Z + 3, y: 4, yaw: 0, dist: 15.5, pitch: .2 }); await ch.move(X + 2.8, 0, Z + 4.6, 1300, 3);
    const hop = async () => { for (let i = 0; i < 2; i++) await m.tween(260, k => { ch.g.position.y = .14 + Math.sin(k * PI) * .6; }); }; await sleep(300);
    soft(hop()); await m.say(T.c1, 'chim'); soft(turn(vis - 2, 1200)); await m.say(T.c2, 'chim'); soft(hop()); await m.say(T.c4, 'chim'); await ch.move(X + 7.4, 0, Z + .6, 700, 1.5); m.shot(null); while (P.frozen) C.freeze(false);

    // 6. CHỈNH TỚI GIỜ ĐI NGỦ
    if (lv < 3) { const g = L1 ? pick([8, 9]) : pick([7.5, 8.5]); await setClock({ key: `ngu-${g}`, label: `Giờ đi ngủ ${txt(g)}`, goal: g, from: Math.floor(g) - pick([2, 3]), card: `😴${L1 ? `<small>${txt(g)}</small>` : ''}`, ask: () => m.say(S.dem1(g)), explain: why(g), after: () => m.say(S.doi(g)) }); }
    else { const [a, k] = pick([[4, 4], [5, 3], [6, 2], [7.5, 1]]), g = a + k; await setClock({ key: `ngu-${a}+${k}`, label: `${txt(a)}, ${k} giờ nữa đi ngủ`, goal: g, from: a, card: '😴', ask: r => m.say([S.bay(a), S.ngu(k), ...(r ? [T.toi] : [])]), explain: t => [half(t) !== half(g) ? S.dai(g) : S.dem(hr(a), k)], brief: () => [S.them(hr(a), k), S.dai(g)], after: () => m.say([S.them(hr(a), k), ...(half(a) ? [T.van] : [])]) }); }

    // ---------- KẾT: đồng hồ về tháp, đêm xuống, đèn sáng, chim đội mũ ngủ trên nóc
    await addGear(); C.freeze(true); m.shot({ x: X, z: Z - 2, y: 8.4, yaw: 0, dist: 27, pitch: .16 }); await down(false); ch.remove(); ch = m.prop(bird(true), X + 7.4, 0, Z + .6, { shadow: false }); await ch.move(X, 12.55, Z - 3.7, 1300, 3);
    const sc = C.scene, day = sc.background.clone(), fog = sc.fog.color.clone(), lights = sc.children.filter(o => o.isLight).map(o => [o, o.intensity]), night = new window.THREE.Color('#2f3b7c');
    m.clean(() => { sc.background.copy(day); sc.fog.color.copy(fog); lights.forEach(([o, i]) => { o.intensity = i; }); });
    glow(m.prop(p => { for (const s of [-1, 1]) for (const x of [5.2, 8.5]) for (const y of [1.25, 4.75]) { p.box(s * x, y, 0, .86, 1.5, .06, '#ffe36b', { flat: 1 }); p.box(s * x - .0, y, -.02, 1.8, 1.5, .04, '#ffd23f', { flat: 1 }); } }, X, 0, Z - 6.7, { shadow: false }));
    const sky = glow(m.prop(p => { p.ball(0, 0, 0, 1.9, '#fff3b0', { seg: 18, flat: 1 }); for (const [x, y, r] of [[-.6, .5, .35], [.5, -.4, .45], [.6, .7, .22]]) p.ball(x, y, 1.65, r, '#f2dd8c', { seg: 8, sz: .4, flat: 1 }); for (const [x, y] of [[-20, 3], [-16, -3], [-5, 2], [4.5, 1.8], [-24, -1], [6, -4]]) for (const a of [0, PI / 2]) p.box(x + (a ? .5 : 0), y - (a ? 0 : .5), 0, .22, 1, .1, '#ffffff', { rz: a, flat: 1 }); }, X + 10, 26, Z - 12, { shadow: false }));
    soft(sky.move(X + 10, 15.5, Z - 12, 2200)); soft(m.say(T.dem)); await m.tween(2200, k => { sc.background.copy(day).lerp(night, k); sc.fog.color.copy(fog).lerp(night, k); lights.forEach(([o, i]) => { o.intensity = i * (1 - .5 * k); }); });
    await sleep(1200); await m.say(T.c6, 'chim'); await jump(2); ch.remove(); ch = m.prop(bird(true, true), X, 12.4, Z - 3.7, { shadow: false }); const zz = m.label('<div class="CT-c item bare">💤</div>', { x: X + 1.8, y: 15.4, z: Z - 3.7 }, { far: 300 }); void zz; await sleep(1800);
  }

  const lines = () => {
    const all = range(1, 12).flatMap(h => [h, h + .5]), o = [...Object.values(T), ...DAY.flatMap(d => [d.s, d.e]), ...EV.flatMap(e => [evSay(e, e.t), evSay(e, e.t + .5)])];
    for (const t of all) o.push(S.dang(t), S.nay(t), S.can(t), S.bien(t), S.doi(t), S.ngan(t), S.phai(t), S.dai(t), S.bay(t), S.noi(t), S.dem1(t), S.bao(t), S.sai(t), cap(tt(t)) + '.');
    for (let k = 1; k <= 4; k++) { o.push(S.kem(k), S.su(k), S.ngu(k), S.rang(k)); for (let a = 1; a <= 10; a++) { if (a + k <= 12) o.push(S.them(a, k), S.dem(a, k)); if (a > k) o.push(S.bot(a, k), S.lui(a, k)); } }
    for (let n = 1; n <= 14; n++) o.push(S.chuong(n), S.chuongCan(n)); for (let n = 2; n <= 8; n++) o.push(S.keu(n)); for (let a = 1; a <= 5; a++) for (let n = 2; n <= 5; n++) o.push(S.trua(a, a + n), S.qua(a, a + n));
    return [...new Set(o)];
  };
  C.mission({ id: 'dongho', kid: 'bum', area: 'toan', skill: 'toan.gio', title: 'Thợ đồng hồ và kẻ kéo kim', icon: '🕰️', giver: 'nschool', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

