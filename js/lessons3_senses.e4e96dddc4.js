// ===== Bài "Thám Tử Giác Quan" (id: senses, Chương 3) — nghe manh mối đoán vật; 5 giác quan; nhám, bóng, bẻ cong =====
// Cần lessons3_0kit.js nạp trước. Manh mối đọc tiếng Anh, giảng giải tiếng Việt.
(function () {
  const { EN, card, pic } = G.K3;
  const K = '#2b2140';
  const ART = {
    ice: `<path d="M16 32L50 14l34 18v36L50 88 16 68z" fill="#bfeaff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M16 32l34 18 34-18M50 50v38" fill="none" stroke="${K}" stroke-width="3"/><path d="M26 46v14M60 62l12-7" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    towel: `<path d="M14 58q0-14 14-14h48q12 0 12 12v24q0 6-6 6H22q-8 0-8-8z" fill="#ff9fc0" stroke="${K}" stroke-width="4"/><path d="M14 60q0-10 12-10h52M14 72h72" fill="none" stroke="${K}" stroke-width="3"/><path d="M22 44q0-16 14-16h40q12 0 12 14v14" fill="#ffc3d8" stroke="${K}" stroke-width="4"/>`,
    pillow: `<path d="M14 30q36 8 72 0 8 20 0 42-36 8-72 0-8-22 0-42z" fill="#cfe0ff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M28 42q8 6 6 14M72 42q-8 6-6 14" stroke="#9db8ea" stroke-width="4" fill="none"/>`,
    rock: `<path d="M12 76l10-34 24-20 28 10 16 28-4 20z" fill="#9b96a3" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M34 46l10 8M58 40l8 12M30 66h8M56 66l8-4M72 66h6" stroke="#6d6877" stroke-width="4" stroke-linecap="round"/>`,
    log: `<path d="M26 34h54a16 22 0 0 1 0 44H26z" fill="#a9764a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="16" ry="22" fill="#e6bd8a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="8" ry="11" fill="none" stroke="#a9764a" stroke-width="3"/><path d="M52 44h16M56 58h26M50 68h18" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`,
    spoon: `<g transform="rotate(35 50 50)"><path d="M46 44h8l3 50q-7 5-14 0z" fill="#dfe6ee" stroke="${K}" stroke-width="3.5"/><ellipse cx="50" cy="26" rx="16" ry="22" fill="#dfe6ee" stroke="${K}" stroke-width="4"/><path d="M42 18q2-8 10-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g><path d="M80 10v14M73 17h14M88 34v8M84 38h8" stroke="#ffb800" stroke-width="4" stroke-linecap="round"/>`,
    band: `<ellipse cx="50" cy="52" rx="38" ry="24" fill="none" stroke="${K}" stroke-width="15"/><ellipse cx="50" cy="52" rx="38" ry="24" fill="none" stroke="#ff7a5c" stroke-width="8"/>`,
    ball: `<path d="M50 78q-4 8 2 18" stroke="${K}" stroke-width="3" fill="none"/><ellipse cx="50" cy="42" rx="30" ry="36" fill="#ff5a6e" stroke="${K}" stroke-width="4"/><path d="M34 30q2-12 12-14" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    eye: `<path d="M6 52q44-52 88 0-44 48-88 0z" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="50" cy="50" r="17" fill="#6a4a2f"/><circle cx="50" cy="50" r="8" fill="${K}"/><circle cx="56" cy="43" r="4" fill="#fff"/>`,
  };
  // vật: hình, và vì sao KHÔNG hợp / hợp từng manh mối
  const CASES = [
    { clues: ['It feels cold.', 'It is hard.'], ans: 'ice', en: 'ice', yes: 'Đá lạnh vừa lạnh vừa cứng.', opts: { ice: ART.ice, towel: ART.towel, lemon: '🍋' },
      no: { towel: 'Cái khăn thì mềm, không cứng.', lemon: 'Quả chanh không lạnh như đá.' } },
    { clues: ['It is yellow.', 'It tastes sour.'], ans: 'lemon', en: 'a lemon', yes: 'Quả chanh màu vàng và có vị chua.', opts: { lemon: '🍋', banana: '🍌', strawberry: '🍓' },
      no: { banana: 'Quả chuối màu vàng nhưng có vị ngọt, không chua.', strawberry: 'Quả dâu màu đỏ, không phải màu vàng.' } },
    { clues: ['It is shiny.', 'It makes a sound.'], ans: 'bell', en: 'a bell', yes: 'Cái chuông sáng bóng và kêu leng keng.', opts: { bell: '🔔', pillow: ART.pillow, lemon: '🍋' },
      no: { pillow: 'Cái gối không bóng, và không kêu.', lemon: 'Quả chanh không kêu thành tiếng.' } },
    { clues: ['It is soft.', 'It is brown.'], ans: 'teddy', en: 'a teddy bear', yes: 'Gấu bông mềm và có màu nâu.', opts: { teddy: '🧸', log: ART.log, pillow: ART.pillow },
      no: { log: 'Khúc gỗ màu nâu nhưng cứng, không mềm.', pillow: 'Cái gối mềm nhưng màu xanh, không phải màu nâu.' } },
  ];
  const SENSE = {
    eyes: { art: ART.eye, why: 'Mắt để nhìn.' }, ears: { art: '👂', why: 'Tai để nghe.' }, nose: { art: '👃', why: 'Mũi để ngửi.' },
    tongue: { art: '👅', why: 'Lưỡi để nếm.' }, hands: { art: '✋', why: 'Da trên bàn tay để sờ.' },
  };
  const USE = [
    { pic: '🔔', q: 'Mình dùng gì để nghe tiếng chuông?', a: 'ears' }, { pic: '🌹', q: 'Mình dùng gì để ngửi hoa thơm?', a: 'nose' },
    { pic: '🍦', q: 'Mình dùng gì để nếm vị kem?', a: 'tongue' }, { pic: '🌈', q: 'Mình dùng gì để nhìn cầu vồng?', a: 'eyes' },
    { pic: '🐱', q: 'Mình dùng gì để sờ lông mèo mềm?', a: 'hands' },
  ];
  const FEEL = [
    { en: 'It is rough.', vi: 'Nhám nghĩa là sờ thấy gồ ghề.', a: 'rock', opts: { rock: ART.rock, balloon: ART.ball, spoon: ART.spoon },
      why: { rock: 'Hòn đá gồ ghề, sờ thấy nhám.', balloon: 'Quả bóng bay trơn, không gồ ghề.', spoon: 'Cái thìa trơn, không gồ ghề.' } },
    { en: 'It is smooth.', vi: 'Trơn nghĩa là vuốt tay thấy êm, không gồ ghề.', a: 'balloon', opts: { rock: ART.rock, balloon: ART.ball, log: ART.log },
      why: { rock: 'Hòn đá gồ ghề, sờ thấy nhám.', balloon: 'Quả bóng bay trơn, không gồ ghề.', log: 'Vỏ khúc gỗ gồ ghề, sờ thấy nhám.' } },
    { en: 'It is shiny.', vi: 'Bóng nghĩa là sáng lấp lánh khi có đèn chiếu.', a: 'spoon', opts: { spoon: ART.spoon, towel: ART.towel, log: ART.log },
      why: { spoon: 'Cái thìa kim loại sáng lấp lánh.', towel: 'Cái khăn không lấp lánh.', log: 'Khúc gỗ không lấp lánh.' } },
    { en: 'It is bendy.', vi: 'Dẻo nghĩa là bẻ cong được mà không gãy.', a: 'rubber band', opts: { 'rubber band': ART.band, rock: ART.rock, spoon: ART.spoon },
      why: { 'rubber band': 'Dây thun kéo cong được mà không gãy.', rock: 'Hòn đá cứng, không bẻ cong được.', spoon: 'Cái thìa kim loại cứng, khó bẻ cong.' } },
  ];
  const P = {
    clue: 'Con nghe hai manh mối nhé.', what: 'Đó là vật nào?', again: 'Mình nghe lại manh mối.', you: 'Con chọn',
    strike: 'Vậy mình gạch hình này đi.', know: 'Con biết vì', find: 'Con tìm vật đúng với câu này.',
    end: 'Vụ án đã được giải! Con là thám tử giác quan giỏi lắm!',
  };

  // kho câu hỏi cho sổ học và quái cũ (xem LEARN.md)
  const VI = { ice: 'đá lạnh', lemon: 'quả chanh', bell: 'cái chuông', teddy: 'gấu bông', eyes: 'Mắt để nhìn', ears: 'Tai để nghe', nose: 'Mũi để ngửi', tongue: 'Lưỡi để nếm', hands: 'Tay để sờ', rough: 'nhám', smooth: 'trơn', shiny: 'bóng', bendy: 'dẻo' };
  const NEAR = { ears: ['eyes', 'nose'], nose: ['tongue', 'ears'], tongue: ['nose', 'hands'], eyes: ['ears', 'hands'], hands: ['eyes', 'tongue'] };   // giác quan bé hay lẫn
  const feelId = f => 'senses:' + f.en.slice(6, -1);                       // 'It is rough.' -> senses:rough
  const box = (a, n) => `<span style="display:block;width:${n}px;height:${n}px">${pic(a).replace('<svg', '<svg style="display:block;overflow:visible"')}</span>`;
  G.learn.bank('senses', {
    items: () => [
      ...CASES.map(k => ({ id: 'senses:' + k.ans, skill: 'en.tu', label: 'Nghe manh mối: ' + VI[k.ans], lv: 2 })),
      ...USE.map(u => ({ id: 'senses:' + u.a, skill: 'kh.giacquan', label: VI[u.a], lv: 1 })),
      ...FEEL.map(f => { const id = feelId(f), w = id.slice(7); return { id, skill: 'kh.vatlieu', label: `Vật nào ${VI[w]} (${w})`, lv: w === 'bendy' ? 3 : 2 }; }),
    ],
    card: id => {
      const x = id.slice(7), k = CASES.find(y => y.ans === x), u = USE.find(y => y.a === x);
      if (k) return {
        ask: [P.clue, ...k.clues.map(EN), P.what],
        opts: Object.entries(k.opts).map(([i, a]) => (i === k.ans ? { html: box(a, 140), ok: true } : { html: box(a, 140), say: k.no[i] })),
        why: [...k.clues.map(EN), k.yes], brief: [k.yes],
      };
      if (u) return {
        ask: u.q, show: box(u.pic, 230),
        opts: [{ html: box(SENSE[x].art, 140), ok: true }, ...NEAR[x].map(i => ({ html: box(SENSE[i].art, 140), say: [P.you, EN(i), SENSE[i].why] }))],
        why: [u.q, SENSE[x].why], brief: [SENSE[x].why],
      };
      const f = FEEL.find(y => feelId(y) === id);
      return {
        ask: [P.find, EN(f.en), f.vi],
        opts: Object.entries(f.opts).map(([i, a]) => (i === f.a ? { html: box(a, 140), ok: true } : { html: box(a, 140), say: f.why[i] })),
        why: [EN(f.en), f.vi, f.why[f.a]], brief: [f.vi, f.why[f.a]],
      };
    },
  });

  const CSS = `
.SN-clues{flex-direction:column;gap:14px;font-size:50px;padding:24px 48px;position:relative}
.SN-clues span{border-radius:18px;padding:2px 20px;transition:background .2s}
.SN-clues span.K3-lit{background:#ffe680}
.SN-mag{font-size:96px;line-height:1}
.SN-big{width:250px;height:250px}
.K3-card.no::after{content:'✕';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:190px;line-height:1;color:#e23d4f;-webkit-text-stroke:5px #fff;paint-order:stroke}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#1f5f66"/><g fill="#2a7480">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 104} 0h52v620h-52z"/>`).join('')}</g>
<path d="M0 620h1280v180H0z" fill="#8a5a3c"/><path d="M0 620h1280v16H0z" fill="#b57b52"/>
<g stroke="${K}" stroke-width="5"><path d="M40 170h180v130H40z" fill="#ffe9b8"/><path d="M1120 340h130v180h-130z" fill="#a9764a"/><path d="M1120 400h130M1120 460h130" /></g>
<path d="M62 262l36-46 26 28 30-42 44 60z" fill="#63c755"/><circle cx="184" cy="200" r="12" fill="#ffd23f"/>
<g fill="#ffd23f"><path d="M1132 352h12v46h-12zM1206 412h12v46h-12z"/></g><g fill="#ff7f8f"><path d="M1148 358h14v40h-14zM1168 472h14v46h-14z"/></g></svg>`;

  function rounds(c) {
    const cs = [CASES[0], ...G.shuffle(CASES.slice(1)).slice(0, 2)];
    const us = G.shuffle(USE).slice(0, 2), fs = G.shuffle(FEEL).slice(0, 3);
    if (fs.some(f => f.a === 'rock') && fs.some(f => f.a === 'balloon') && G.shuffle([0, 1])[0]) fs.reverse();

    const clueQ = (k, i) => () => {
      const s = G.el('div', 'K3-panel SN-clues', `<div class="SN-mag">🔍</div>${k.clues.map(t => `<span>${t}</span>`).join('')}`);
      const sp = [...s.querySelectorAll('span')];
      const read = async () => { for (let j = 0; j < sp.length; j++) { sp[j].classList.add('K3-lit'); await c.say(EN(k.clues[j])); await c.nap(250); sp[j].classList.remove('K3-lit'); } };
      return c.choice({
        id: 'senses:' + k.ans,
        scene: s,
        options: Object.entries(k.opts).map(([id, art]) => ({ id, ok: id === k.ans, cls: 'pic', html: card(art, id === 'teddy' ? 'teddy bear' : id) })),
        ask: async replay => { if (!replay) await c.say(P.clue); await read(); await c.say(P.what); },
        explain: async (o, cd) => { await c.say(P.again); await read(); cd.classList.add('no'); await c.say(k.no[o.id]); await c.say(P.strike); await c.nap(200); cd.classList.remove('no'); },
        brief: async o => { await c.say(k.no[o.id]); await c.say(k.yes); },
        after: async () => { await c.say(EN(k.en)); await c.say([P.know, k.yes]); },
      });
    };
    const useQ = u => () => {
      const s = G.el('div', 'K3-panel', `<span class="K3-p SN-big">${pic(u.pic)}</span>`);
      const others = G.shuffle(Object.keys(SENSE).filter(x => x !== u.a)).slice(0, 2);
      return c.choice({
        id: 'senses:' + u.a,
        scene: s,
        options: [u.a, ...others].map(id => ({ id, ok: id === u.a, cls: 'pic', html: card(SENSE[id].art, id) })),
        ask: async () => { await c.say(u.q); },
        explain: async o => { await c.say([P.you, EN(o.id)]); await c.say(SENSE[o.id].why); await c.say(u.q); },
        brief: async () => { await c.say(SENSE[u.a].why); },
        after: async () => { await c.say(EN(u.a)); await c.say(SENSE[u.a].why); },
      });
    };
    const feelQ = f => () => {
      const s = G.el('div', 'K3-panel SN-clues', `<div class="SN-mag">✋</div><span>${f.en}</span>`), sp = s.querySelector('span');
      return c.choice({
        id: feelId(f),
        scene: s,
        options: Object.entries(f.opts).map(([id, art]) => ({ id, ok: id === f.a, cls: 'pic', html: card(art, id) })),
        ask: async () => { await c.say(P.find); sp.classList.add('K3-lit'); await c.say(EN(f.en)); sp.classList.remove('K3-lit'); await c.say(f.vi); },
        explain: async (o, cd) => { await c.say([P.you, EN(o.id)]); cd.classList.add('no'); await c.say(f.why[o.id]); await c.nap(200); cd.classList.remove('no'); sp.classList.add('K3-lit'); await c.say(EN(f.en)); sp.classList.remove('K3-lit'); await c.say(f.vi); },
        brief: async () => { await c.say(f.vi); await c.say(f.why[f.a]); },
        after: async () => { await c.say(EN(f.en)); await c.say([P.know, f.why[f.a]]); },
      });
    };
    return [...cs.map(clueQ), ...us.map(useQ), ...fs.map(feelQ)];
  }

  G.K3.lesson({
    id: 'senses', title: 'Thám Tử Giác Quan', icon: '🔍', css: CSS, bg: BG,
    hello: (h, s) => [`Chào thám tử ${h}!`, `${h} và ${s} dùng năm giác quan để tìm đồ vật bí mật nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...CASES.flatMap(k => [...k.clues.map(EN), EN(k.en), k.yes, ...Object.values(k.no)]),
      ...Object.keys(SENSE).flatMap(k => [EN(k), SENSE[k].why]), ...USE.map(u => u.q),
      ...FEEL.flatMap(f => [EN(f.en), f.vi, ...Object.values(f.why), ...Object.keys(f.opts).map(EN)])],
    rounds,
  });
})();


// ===== Bài "Xưởng Âm" (id: sounds, Chương 3) — ghép âm có ck, ll, ss; ghép viên âm thành từ; đọc câu ngắn; s đọc là /s/ hay /z/ =====
// Cần lessons3_0kit.js nạp trước. Hai chữ đọc một âm (ck, ll, ss) nằm chung một viên.
(function () {
  const { EN, card, pic } = G.K3;
  const K = '#2b2140';
  // cách viết của từng âm rời, giống bài phonics; ipa.json đổi các cách viết này sang IPA khi tạo giọng
  const SND = { a: 'aa', b: 'buh', c: 'kuh', ck: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', ll: 'lll',
    m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', ss: 'ssss', t: 'tuh', u: 'uh', z: 'zzzz' };
  const S = x => EN(SND[x]);
  const VOW = 'aeiou';
  const DOLL = `<path d="M30 58q20-14 40 0l12 34H18z" fill="#ff7f8f" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 36q-4-30 26-30t26 30l4 18H20z" fill="#a9643a" stroke="${K}" stroke-width="3.5"/><circle cx="50" cy="36" r="20" fill="#ffd9b8" stroke="${K}" stroke-width="3.5"/><circle cx="43" cy="36" r="3" fill="${K}"/><circle cx="57" cy="36" r="3" fill="${K}"/><path d="M44 45q6 5 12 0" stroke="${K}" stroke-width="3" fill="none"/><path d="M40 12l10 6 10-6v12l-10-5-10 5z" fill="#ffd23f" stroke="${K}" stroke-width="2.5"/>`;
  const LOG = `<path d="M26 34h54a16 22 0 0 1 0 44H26z" fill="#a9764a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="16" ry="22" fill="#e6bd8a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="8" ry="11" fill="none" stroke="#a9764a" stroke-width="3"/><path d="M52 44h16M56 58h26M50 68h18" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`;
  const bug = col => `<path d="M22 40L8 32M20 56H4M24 72L10 82M78 40l14-8M80 56h16M76 72l14 10" stroke="${K}" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="58" rx="32" ry="34" fill="${col}" stroke="${K}" stroke-width="4"/><path d="M24 38a28 24 0 0 1 52 0q-26 10-52 0z" fill="${K}"/><path d="M50 40v52" stroke="${K}" stroke-width="3.5"/><circle cx="36" cy="58" r="5.5" fill="${K}"/><circle cx="64" cy="58" r="5.5" fill="${K}"/><circle cx="38" cy="76" r="4.5" fill="${K}"/><circle cx="62" cy="76" r="4.5" fill="${K}"/><circle cx="41" cy="29" r="4.5" fill="#fff"/><circle cx="59" cy="29" r="4.5" fill="#fff"/>`;
  const RED = `<path d="M50 8q14 8 28 6 14 14 8 32 12 16-2 30-12 18-32 14-22 8-36-8-14-14-6-32-4-20 14-30 12-2 26-12z" fill="#e8283c" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  const LEG = `<path d="M34 6h26l-4 56q22 8 34 16 4 12-8 14H34q-6-2-5-12z" fill="#ffcfa3" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M30 74h26" stroke="#d99a68" stroke-width="3"/>`;
  const WORDS = {
    duck: ['d,u,ck', '🦆'], bell: ['b,e,ll', '🔔'], doll: ['d,o,ll', DOLL], kiss: ['k,i,ss', '😘'], log: ['l,o,g', LOG], leg: ['l,e,g', LEG],
    bug: ['b,u,g', bug('#ff5a6e')], red: ['r,e,d', RED], sock: ['s,o,ck', '🧦'], bed: ['b,e,d', '🛏️'], lock: ['l,o,ck', '🔒'], bus: ['b,u,s', '🚌'],
  };
  const W = w => ({ w, snd: WORDS[w][0].split(','), art: WORDS[w][1] });
  // hình nhiễu giống một phần âm để bé phải nghe hết từ
  const NEAR = { duck: ['doll', 'bug'], bell: ['bed', 'doll'], doll: ['duck', 'log'], kiss: ['duck', 'bus'], log: ['leg', 'lock'], leg: ['log', 'bed'], bug: ['bus', 'leg'], red: ['bed', 'leg'], sock: ['lock', 'kiss'] };

  const g = (a, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${/^</.test(a) ? a : `<text x="50" y="82" text-anchor="middle" font-size="88">${a}</text>`}</g>`;
  const SENT = [
    { t: 'The bug is red.', opts: [bug('#ff4a5e'), bug('#5cc8ff'), `${g('👒', 0, 0, 1)}`], tip: ['red', 'Con nhìn màu của con bọ nhé.'] },
    { t: 'The cat is on the bed.', opts: [g('🛏️', 5, 22, .85) + g('🐱', 42, 22, .46), g('🛏️', 5, 22, .85) + g('🐶', 42, 22, .46), g(LOG, 5, 28, .85) + g('🐱', 30, 8, .5)], tip: ['cat', 'Con tìm con vật và chỗ nằm của nó nhé.'] },
    { t: 'I go to the bus.', opts: [g('🏃', -2, 26, .52) + g('🚌', 40, 24, .62), g('🏃', -2, 26, .52) + g('🛏️', 42, 28, .58), g('🏃', -2, 26, .52) + g(LOG, 44, 30, .55)], tip: ['bus', 'Con xem bạn nhỏ đi tới đâu nhé.'] },
    { t: 'The dog is on the log.', opts: [g(LOG, 2, 30, .9) + g('🐶', 28, 7, .52), g(LOG, 2, 30, .9) + g('🐱', 28, 7, .52), g('🛏️', 5, 26, .85) + g('🐶', 42, 24, .46)], tip: ['dog', 'Con tìm con vật và chỗ đứng của nó nhé.'] },
  ];
  const TRICKY = ['i', 'the', 'to', 'no', 'go', 'into'];
  const SZ = [{ w: 'is', z: 1, p: ['i', 'z'] }, { w: 'has', z: 1, p: ['h', 'a', 'z'] }, { w: 'was', z: 1, p: null }, { w: 'bus', p: ['b', 'u', 's'] }, { w: 'sit', p: ['s', 'i', 't'] }, { w: 'kiss', p: ['k', 'i', 'ss'] }];
  const SNAKE = '🐍', BEE = '🐝';

  const P = {
    hear: 'Con nghe từng âm rồi chọn hình nhé.', two: 'Hai chữ trên một viên đọc chung một âm.', pick: 'Con chạm vào hình đúng nhé.',
    you: 'Con chọn', slow: 'Mình ghép lại thật chậm nhé.', sayIt: 'Con nói thử từ này trong đầu xem.',
    build: 'Con ghép các viên âm thành từ này nhé.', youTap: 'Con chọn âm', need: 'Mình cần âm', eachSound: 'Mình nghe từng âm nhé.',
    read: 'Con tự đọc câu này, rồi chọn hình đúng nhé. Cần giúp thì chạm vào cái loa.', readSlow: 'Mình đọc chậm từng từ nhé.',
    sz: 'Chữ s trong từ này đọc giống con rắn hay con ong?', snake: 'Con rắn kêu', bee: 'Con ong kêu', neck: 'Con đặt tay lên cổ. Âm của con ong làm cổ rung lên.',
    again: 'Con nghe lại từ này.', end: 'Xưởng Âm chạy tốt rồi! Con ghép âm và đọc câu giỏi lắm!',
    // chỉ dùng cho thẻ ôn trong kho câu hỏi
    whole: 'Ghép ba âm lại là hình nào?', word: 'Con nghe từ này.', spell: 'Con chọn cách viết đúng nhé.', self: 'Con tự đọc câu này nhé.',
  };

  // ---------- kho câu hỏi cho sổ học (LEARN.md) ----------
  const HEAR = Object.keys(NEAR), two = w => W(w).snd.some(s => s.length > 1);
  const qid = (kind, w) => `sounds:${kind}-${w}`;
  // cách viết sai: lẫn nguyên âm hoặc âm cuối; có từ hai cách sai cùng một nguyên âm để đáp án không luôn là chữ "ở giữa"
  const MISS = { duck: ['dock', 'doll'], bell: ['ball', 'back'], doll: ['dull', 'duck'], kiss: ['kill', 'miss'], log: ['leg', 'lock'], leg: ['lag', 'log'], bug: ['bag', 'bat'], red: ['rod', 'bed'], sock: ['sack', 'lock'] };
  const hat = col => `<path d="M24 66q-2-44 26-44t26 44z" fill="${col}" stroke="${K}" stroke-width="4"/><path d="M25 56h50v12H25z" fill="#fffaf0" stroke="${K}" stroke-width="3.5"/><ellipse cx="50" cy="72" rx="44" ry="10" fill="${col}" stroke="${K}" stroke-width="4"/>`;
  const onBed = a => g('🛏️', 5, 22, .85) + g(a, 42, 22, .46), onLog = a => g(LOG, 2, 30, .9) + g(a, 28, 7, .52);
  // emoji 🏃 quay mặt sang trái: lật lại để bạn nhỏ chạy tới chỗ đó, không phải chạy đi
  const runTo = a => `<g transform="translate(50 26) scale(-.52 .52)"><text x="50" y="82" text-anchor="middle" font-size="88">🏃</text></g>` + a;
  // thẻ đọc câu: ba hình sai, mỗi lần bốc hai, nên phải đọc cả hai từ chính (key) mới chắc
  const READ = [
    { k: 'bug', s: SENT[0], key: ['bug', 'red'], bad: [bug('#5cc8ff'), hat('#ff4a5e'), hat('#5cc8ff')] },
    { k: 'cat', s: SENT[1], key: ['cat', 'bed'], bad: [onBed('🐶'), onLog('🐱'), onLog('🐶')] },
    { k: 'bus', s: SENT[2], key: ['bus'], ok: runTo(g('🚌', 46, 26, .56)), bad: [runTo(g('🛏️', 46, 28, .56)), runTo(g(LOG, 46, 30, .55))] },
    { k: 'dog', s: SENT[3], key: ['dog', 'log'], bad: [onLog('🐱'), onBed('🐶'), onBed('🐱')] },
  ];
  const readId = s => qid('cau', READ.find(x => x.s === s).k);
  const wordsOf = s => s.t.toLowerCase().replace('.', '').split(' ');
  const qPic = (a, px) => `<span style="display:block;width:${px}px;height:${px}px">${pic(a).replace('<svg', '<svg width="100%" height="100%" style="display:block;overflow:visible"')}</span>`;
  const qSpell = snd => `<span style="font-size:76px;line-height:1;letter-spacing:3px">${snd.map(s => (VOW.includes(s) ? `<b style="color:#e8457a">${s}</b>` : s)).join('')}</span>`;
  const qBox = (html, px) => `<div style="background:#fffaf0;border:6px solid ${K};border-radius:36px;padding:20px 30px 28px;font-size:${px}px;line-height:1.1;font-weight:900;color:${K};white-space:nowrap">${html}</div>`;
  const redS = w => w.replace(/s+/, m => `<b style="color:#e23d4f">${m}</b>`);

  G.learn.bank('sounds', {
    items: () => [
      ...HEAR.map(w => ({ id: qid('nghe', w), skill: two(w) ? 'ph.doi' : 'ph.ghep', label: `Nghe ${W(w).snd.join('-')}, chọn hình ${w}`, lv: two(w) ? 2 : 1 })),
      ...HEAR.map(w => ({ id: qid('xep', w), skill: 'ph.xep', label: `Xếp chữ: ${w}`, lv: two(w) ? 3 : 2 })),
      ...READ.map(x => ({ id: qid('cau', x.k), skill: 'ph.cau', label: `Đọc: ${x.s.t}`, lv: wordsOf(x.s).length > 4 ? 3 : 2 })),
      ...SZ.map(o => ({ id: qid('sz', o.w), skill: 'ph.sz', label: `Chữ s trong "${o.w}" đọc là ${o.z ? 'z' : 's'}`, lv: !o.p ? 3 : o.z ? 2 : 1 })),
    ],
    card: id => {
      const [kind, w] = id.split(':')[1].split('-');
      if (kind === 'nghe') {                                             // chỉ đọc âm rời, bé tự ghép
        const snd = W(w).snd;
        return {
          ask: [P.hear, ...snd.map(S), P.whole],
          show: `<div style="display:flex;gap:18px">${snd.map(s => `<div style="min-width:136px;height:150px;padding:0 18px 12px;box-sizing:border-box;border-radius:30px;background:${s.length > 1 ? '#d9f0ff' : '#fffaf0'};border:6px solid ${K};font-size:96px;line-height:1;font-weight:900;color:${VOW.includes(s) ? '#e8457a' : K};display:flex;align-items:center;justify-content:center">${s}</div>`).join('')}</div>`,
          opts: [w, ...NEAR[w]].map(x => ({ html: qPic(WORDS[x][1], 128), say: EN(x), ok: x === w })),
          why: [...(two(w) ? [P.two] : []), P.slow, ...snd.map(S), P.sayIt],
          brief: [P.slow, ...snd.map(S), EN(w)],
        };
      }
      if (kind === 'xep') {
        const snd = W(w).snd, cut = x => x.match(/ck|ll|ss|./g);
        return {
          ask: [P.word, EN(w), EN(w), P.spell],
          show: qPic(W(w).art, 180),
          opts: [w, ...MISS[w]].map(x => ({ html: qSpell(cut(x)), ok: x === w })),
          why: [P.eachSound, ...snd.map(S), EN(w)],
          brief: [P.eachSound, ...snd.map(S), EN(w)],
        };
      }
      if (kind === 'cau') {                                              // không đọc to câu: bé phải tự đọc
        const x = READ.find(r => r.k === w);
        return {
          ask: [P.self, P.pick],
          show: qBox(x.s.t, 62),
          opts: [{ html: qPic(x.ok || x.s.opts[0], 150), ok: true }, ...G.shuffle(x.bad).slice(0, 2).map(a => ({ html: qPic(a, 150) }))],
          why: [P.readSlow, ...wordsOf(x.s).map(EN), x.s.tip[1], ...x.key.map(EN)],
          brief: [EN(x.s.t), x.s.tip[1]],
        };
      }
      const o = SZ.find(x => x.w === w), both = [P.snake, S('s'), P.bee, S('z')];
      return {
        ask: [P.sz, ...both, EN(w), EN(w)],
        show: qBox(redS(w), 120),
        opts: [{ a: SNAKE, t: 'sss' }, { a: BEE, t: 'zzz', z: 1 }].map(x => ({ html: `<span style="display:flex;flex-direction:column;align-items:center;font-size:36px;line-height:1.1">${qPic(x.a, 112)}${x.t}</span>`, ok: !!x.z === !!o.z })),
        why: [P.neck, ...both, P.again, ...(o.p || []).map(S), EN(w)],
        brief: [EN(w), ...(o.z ? [P.bee, S('z')] : [P.snake, S('s')])],
      };
    },
  });

  const CSS = `
.SD-row{display:flex;gap:18px;align-items:center;justify-content:center}
.SD-tile{min-width:136px;height:150px;padding:0 18px 12px;box-sizing:border-box;border-radius:30px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K};font-size:96px;line-height:1;font-weight:900;display:flex;align-items:center;justify-content:center;transition:transform .2s,background .2s}
.SD-tile.v,.K3-card.SD-t.v,.K3-slot i .v{color:#e8457a}
.SD-tile.two,.K3-card.SD-t.two{background:#d9f0ff}
.SD-tile.K3-lit{background:#ffe680;transform:translateY(-14px) scale(1.08)}
.K3-card.SD-t{min-width:128px;height:140px;padding:0 16px 10px;font-size:86px}
.sounds3 .K3-card.pic{width:226px;height:216px}
.sounds3 .K3-card.pic .K3-p{width:172px;height:172px}
.SD-pic{width:200px;height:200px}
.K3-slot i{font-size:86px;font-weight:900;padding-bottom:8px;box-sizing:border-box}
.SD-sent{gap:12px;font-size:62px;padding:24px 26px 32px;white-space:nowrap}
.SD-sent span{border-radius:18px;padding:0 8px;transition:background .2s,transform .2s}
.SD-sent .tr{color:#7a4fd0}
.SD-sent span.K3-lit{background:#ffe680;transform:translateY(-8px)}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#f6b94f"/><path d="M0 0h1280v90H0z" fill="#e29a35"/>
<g fill="none" stroke="#d98f2b" stroke-width="26">${[[150, 300, 70], [1140, 420, 90], [1010, 190, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><path d="${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M${(x + Math.cos(a) * r).toFixed(0)} ${(y + Math.sin(a) * r).toFixed(0)}L${(x + Math.cos(a) * (r + 30)).toFixed(0)} ${(y + Math.sin(a) * (r + 30)).toFixed(0)}`; }).join('')}"/>`).join('')}</g>
<path d="M0 620h1280v180H0z" fill="#8f5b46"/><path d="M0 604h1280v44H0z" fill="#5b4a6d" stroke="${K}" stroke-width="5"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${40 + i * 80}" cy="626" r="13" fill="#b9b3da" stroke="${K}" stroke-width="4"/>`).join('')}</svg>`;

  const vc = s => (VOW.includes(s) ? ' v' : '') + (s.length > 1 ? ' two' : '');

  function rounds(c) {
    const seq = G.shuffle(['duck', 'bell', 'doll', 'kiss', 'log', 'leg', 'bug', 'red', 'sock']);
    // luôn có ít nhất hai từ mang âm hai chữ ở phần nghe và phần ghép
    const dig = seq.filter(w => W(w).snd.some(s => s.length > 1)), pl = seq.filter(w => !dig.includes(w));
    const A = [pl[0], dig[0], pl[1], dig[1]], B = [pl[2], dig[2], dig[3]];
    const tilesRow = snd => { const r = G.el('div', 'SD-row', snd.map(s => `<div class="SD-tile${vc(s)}">${s}</div>`).join('')); return r; };
    async function blend(els, snd, word, slow) {
      for (let i = 0; i < els.length; i++) { els[i].classList.add('K3-lit'); await c.say(S(snd[i])); await c.nap(slow ? 450 : 200); els[i].classList.remove('K3-lit'); }
      if (word) { els.forEach(e => e.classList.add('K3-lit')); await c.say(EN(word)); await c.nap(250); els.forEach(e => e.classList.remove('K3-lit')); }
    }

    const hearQ = (w, i) => () => {
      const o = W(w), row = tilesRow(o.snd), els = [...row.children];
      return c.choice({
        id: qid('nghe', w), scene: row,
        options: [w, ...NEAR[w]].map(x => ({ x, ok: x === w, cls: 'pic', html: card(WORDS[x][1]) })),
        ask: async replay => { if (!replay && i === 0) await c.say(P.hear); if (!replay && i === 1) await c.say(P.two); await blend(els, o.snd, null, true); await blend(els, o.snd, null, false); if (!replay && i < 2) await c.say(P.pick); },
        explain: async q => { const x = W(q.x); await c.say([P.you, EN(q.x)]); for (const s of x.snd) await c.say(S(s)); await c.say(P.slow); await blend(els, o.snd, null, true); await c.say(P.sayIt); },
        brief: () => blend(els, o.snd, w, true),
        after: () => blend(els, o.snd, w, false),
      });
    };

    const buildQ = (w, i) => () => {
      const o = W(w), top = G.el('div', 'K3-panel', `<span class="K3-p SD-pic">${pic(o.art)}</span>`);
      const pool = ['a', 'e', 'i', 'o', 'u', 's', 't', 'm', 'n', 'p', 'h', 'f'].filter(s => !o.snd.some(q => SND[q] === SND[s]));
      const extra = [G.shuffle(pool.filter(s => VOW.includes(s)))[0], ...(i ? [G.shuffle(pool.filter(s => !VOW.includes(s)))[0]] : [])];
      return c.order({
        id: qid('xep', w), scene: top, slots: o.snd.map(() => ''), slotSize: [150, 146],
        items: [...o.snd.map((s, k) => ({ s, pos: k })), ...extra.map(s => ({ s }))].map(x => ({ ...x, cls: 'SD-t' + vc(x.s), html: `<span class="${vc(x.s).trim()}">${x.s}</span>` })),
        ask: async replay => { if (!replay) await c.say(P.build); await c.say(EN(w)); await c.nap(300); await c.say(EN(w)); },
        placed: async x => { await c.say(S(x.s)); },
        explain: async (x, pos, api) => {
          await c.say([P.youTap, S(x.s)]); await c.say(P.eachSound);
          for (let k = 0; k < o.snd.length; k++) { api.slots[k].classList.add('lit'); await c.say(S(o.snd[k])); await c.nap(350); api.slots[k].classList.remove('lit'); }
          await c.say(EN(w)); api.slots[pos].classList.add('lit'); await c.say([P.need, S(o.snd[pos])]); api.slots[pos].classList.remove('lit');
        },
        brief: async (x, pos, api) => { api.slots[pos].classList.add('lit'); await c.say([P.need, S(o.snd[pos])]); api.slots[pos].classList.remove('lit'); },
        after: async api => { for (let k = 0; k < o.snd.length; k++) { api.slots[k].classList.add('lit'); await c.say(S(o.snd[k])); api.slots[k].classList.remove('lit'); } await c.say(EN(w)); },
      });
    };

    const readQ = s => () => {
      const ws = s.t.replace('.', '').split(' ');
      const top = G.el('div', 'K3-panel SD-sent', ws.map((w, i) => `<span class="${TRICKY.includes(w.toLowerCase()) ? 'tr' : ''}">${w}${i === ws.length - 1 ? '.' : ''}</span>`).join(''));
      const sp = [...top.children];
      const slow = async () => { for (let i = 0; i < ws.length; i++) { sp[i].classList.add('K3-lit'); await c.say(EN(ws[i].toLowerCase())); await c.nap(180); sp[i].classList.remove('K3-lit'); } };
      return c.choice({
        id: readId(s), scene: top,
        options: s.opts.map((a, i) => ({ ok: i === 0, cls: 'pic', html: card(a) })),
        ask: async replay => { if (replay) await slow(); else await c.say(P.read); },
        explain: async () => { await c.say(P.readSlow); await slow(); await c.say(s.tip[1]); },
        brief: async () => { await slow(); await c.say(EN(s.t)); },
        after: async () => { await c.say(EN(s.t)); },
      });
    };

    const szQ = o => () => {
      const top = G.el('div', 'K3-panel SD-sent', `<span>${o.w.replace(/s+/, m => `<b style="color:#e23d4f">${m}</b>`)}</span>`), sp = top.firstChild;
      const word = async () => { sp.classList.add('K3-lit'); await c.say(EN(o.w)); await c.nap(250); sp.classList.remove('K3-lit'); };
      const both = async () => { await c.say([P.snake, S('s')]); await c.say([P.bee, S('z')]); };
      return c.choice({
        id: qid('sz', o.w), scene: top,
        options: [{ z: 0, a: SNAKE, t: 'sss' }, { z: 1, a: BEE, t: 'zzz' }].map(x => ({ ok: !!x.z === !!o.z, cls: 'pic', html: card(x.a, x.t) })),
        ask: async replay => { if (!replay) await c.say(P.sz); await both(); await word(); await word(); },
        explain: async () => { await c.say(P.neck); await both(); await c.say(P.again); if (o.p) for (const x of o.p) { await c.say(S(x)); await c.nap(250); } await word(); },
        brief: async () => { if (o.p) for (const x of o.p) await c.say(S(x)); await word(); },
        after: async () => { await c.say(o.z ? [P.bee, S('z')] : [P.snake, S('s')]); await c.say(EN(o.w)); },
      });
    };
    return [...A.map(hearQ), ...B.map(buildQ), ...G.shuffle(SENT).slice(0, 2).map(readQ), szQ(G.shuffle(SZ)[0])];
  }

  G.K3.lesson({
    id: 'sounds', title: 'Xưởng Âm', icon: '⚙️', css: CSS, bg: BG,
    hello: (h, s) => [`Chào ${h}! Đây là Xưởng Âm.`, `${h} và ${s} ghép âm thành từ tiếng Anh nhé.`],
    end: P.end,
    lines: () => [...Object.values(P), ...Object.keys(SND).map(S), ...Object.keys(WORDS).map(EN), ...SZ.map(x => EN(x.w)),
      ...SENT.flatMap(s => [EN(s.t), s.tip[1], ...s.t.toLowerCase().replace('.', '').split(' ').map(EN)])],
    rounds,
  });
})();


// ===== Khung chung cho các trò của Bean (G.BK), nạp TRƯỚC các file bean_<id>.js =====
// Luật cho bé 3 tuổi, khác bài của Bum: không quái, không tim, không mất sao. Mỗi lượt 5 câu (def.rounds để đổi), thẻ to, câu hỏi ngắn bằng tiếng Anh.
// Chạm sai: đọc tên hình bé vừa chạm, thẻ đó mờ đi, hỏi lại (đáp án giữ nguyên chỗ). Còn một thẻ, hoặc sai lần hai: đáp án sáng lên và có 👆.
// Độ khó tự chỉnh, nhớ ở G.LS 'bean_lv': mức 0 có 2 thẻ với hình dễ, mức 1 có 3 thẻ, mức 2 thêm hình khó.
// Ngồi yên lâu quá thì Teddy hỏi lại (tối đa 2 lần mỗi câu).
(function () {
  const K = '#2b2140', EN = s => '[en]' + s, FAST_MS = 350, IDLE_MS = 7000;
  const S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const el = (cx, cy, rx, ry, f, x = S) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}/>`;
  const p = (d, f = 'none', x = S) => `<path d="${d}" fill="${f}" ${x}/>`;
  const N = '';                                                       // không viền
  const eyes = (y = 48, dx = 14, r = 5) => [-1, 1].map(s => el(50 + s * dx, y, r, r * 1.15, K, N) + el(50 + s * dx + 1.5, y - 2, r * .35, r * .35, '#fff', N)).join('');
  const blush = (y = 60, dx = 25) => el(50 - dx, y, 5, 3.4, '#ff9fb2', N) + el(50 + dx, y, 5, 3.4, '#ff9fb2', N);
  const smile = (y = 66, w = 8) => p(`M${50 - w} ${y}q${w} ${w} ${w * 2} 0`);

  // ---------- hình vẽ, khung 100x100
  const A = {
    dog: p('M24 34Q8 34 10 62q2 12 12 8q8-6 8-26zM76 34q16 0 14 28q-2 12-12 8q-8-6-8-26z', '#8a5a34') + el(50, 52, 31, 32, '#e0a868') + el(50, 65, 17, 14, '#fff3df') + eyes(46) + el(50, 59, 6, 4.5, K, N) + p('M50 63v5M42 68q8 7 16 0') + p('M46 72q4 12 8 0z', '#ff7f8f'),
    cat: p('M22 44L20 12L42 26zM78 44L80 12L58 26z', '#ff9f43') + p('M26 32L25 21L34 27zM74 32L75 21L66 27z', '#ffc9d3', N) + el(50, 54, 33, 30, '#ff9f43') + p('M50 25v10M41 27l2 8M59 27l-2 8') + eyes(50) + p('M46 60h8l-4 5z', '#ff7f8f') + p('M50 65q-5 7-10 2M50 65q5 7 10 2') + p('M20 58l-14-3M20 65l-14 3M80 58l14-3M80 65l14 3'),
    cow: p('M28 26Q18 22 20 10q12 2 16 12zM72 26q10-4 8-16q-12 2-16 12z', '#ffe9b0') + el(15, 40, 13, 7.5, '#fff') + el(85, 40, 13, 7.5, '#fff') + p('M24 36q4-18 26-18t26 18l-6 34q-20 14-40 0z', '#fff') + p('M54 19q20 2 22 18l-3 16q-19-4-19-34z', K, N) + el(50, 72, 25, 17, '#ffb3c1') + el(41, 71, 3.5, 5, K, N) + el(59, 71, 3.5, 5, K, N) + el(37, 46, 5, 6, K, N) + el(63, 46, 5.5, 6.5, '#fff', N) + el(63, 46, 4, 5, K, N) + p('M42 81q8 5 16 0'),
    pig: p('M24 36L18 12Q36 14 42 26zM76 36L82 12Q64 14 58 26z', '#ff8fab') + el(50, 54, 34, 31, '#ffb3c6') + eyes(46, 17) + el(50, 62, 14, 10.5, '#ff8fab') + el(45, 62, 2.6, 4, K, N) + el(55, 62, 2.6, 4, K, N) + p('M42 77q8 5 16 0') + blush(62, 27),
    duck: p('M14 66Q8 44 34 50Q46 54 48 44Q34 20 56 12q24-2 24 20q0 12-8 18q14 14 4 30q-10 14-34 14Q18 92 14 66z', '#ffd23f') + p('M78 28q18 0 17 8q-4 6-19 4z', '#ff8c2f') + el(65, 28, 4.5, 5.5, K, N) + el(66.5, 26, 1.6, 1.6, '#fff', N) + p('M26 66q16-6 28 4q-6 16-22 10', '#ffbf1f'),
    sheep: el(16, 48, 11, 6.5, '#5b4a5e') + el(84, 48, 11, 6.5, '#5b4a5e') + p('M30 40q-14-4-8-16q6-8 14-4q4-12 16-8q12-6 16 6q14 0 12 12q4 12-10 12z', '#fff') + p('M30 38q20-10 40 0l-4 36q-16 16-32 0z', '#6b5870') + p('M28 40q2-10 12-8q10-8 20 0q10-2 12 8q-8 8-14 2q-8 6-16 0q-6 6-14-2z', '#fff') + [-1, 1].map(s => el(50 + s * 10, 54, 5, 6, '#fff', N) + el(50 + s * 10, 55, 3, 4, K, N)).join('') + p('M45 69q5 5 10 0', 'none', S.replace(K, '#fff')),
    fish: p('M70 50L95 28Q90 50 95 72z', '#ff7f50') + p('M38 26q10-16 26-6l-4 12zM42 74q8 14 20 6l-6-12z', '#ff7f50') + el(44, 50, 36, 26, '#ff9f5a') + p('M58 28q10 22 0 44M70 38q5 12 0 24') + el(28, 44, 7, 8, '#fff') + el(27, 45, 3.6, 4.6, K, N) + p('M12 57q8 5 14 0'),
    bird: p('M78 56L97 46L94 66z', '#2f86d6') + el(50, 54, 33, 30, '#5bb8f5') + p('M50 24q-2-14 8-16M50 24q4-10 14-9') + el(46, 66, 19, 16, '#fff3df', N) + p('M54 50q22-6 24 10q-10 14-24 6z', '#2f86d6') + el(36, 44, 7, 8, '#fff') + el(35, 45, 3.8, 5, K, N) + p('M20 50L4 57L21 63z', '#ff9f2f') + p('M42 84v10M56 84v10'),
    bee: el(38, 26, 14, 19, '#d8f1ff', S + ' transform="rotate(-22 38 26)"') + el(63, 26, 14, 19, '#d8f1ff', S + ' transform="rotate(22 63 26)"') + el(52, 58, 36, 25, '#ffd23f') + p('M50 33q6 25 0 50h12q7-25 0-50zM72 38q6 20 0 40l9-7q6-13 0-26z', K, N) + el(52, 58, 36, 25, 'none') + el(30, 53, 4.5, 5.5, K, N) + p('M25 66q6 6 13 1') + p('M28 36q-6-12-14-10M36 33q-2-12-10-16') + p('M88 56l9 2l-9 4z', K),
    frog: el(28, 28, 14, 14, '#6cc94f') + el(72, 28, 14, 14, '#6cc94f') + el(50, 56, 38, 29, '#6cc94f') + el(28, 27, 8, 8, '#fff', N) + el(72, 27, 8, 8, '#fff', N) + el(29, 28, 4.5, 5.5, K, N) + el(71, 28, 4.5, 5.5, K, N) + p('M24 58q26 26 52 0', '#ff8fa3') + el(45, 48, 1.8, 1.8, K, N) + el(55, 48, 1.8, 1.8, K, N) + blush(54, 30),
    rabbit: p('M36 42Q22 4 34 3q12 0 13 34zM64 42Q78 4 66 3q-12 0-13 34z', '#fff') + p('M37 34Q31 10 35 10q5 2 6 22zM63 34Q69 10 65 10q-5 2-6 22z', '#ffb3c6', N) + el(50, 62, 31, 28, '#fff') + eyes(57) + p('M46 66h8l-4 4z', '#ff7f8f') + p('M50 70q-4 5-8 2M50 70q4 5 8 2') + p('M46 75h8v8h-8zM50 75v8', '#fff', S.replace('"3"', '"2"')) + blush(69, 23),
    lion: p('M50 6l10 8l12-4l5 12l12 4l-2 12l9 9l-7 10l4 12l-12 5l-4 12l-13 0l-9 8l-11-7l-13 2l-4-12l-12-5l3-13l-8-9l8-10l-2-12l12-5l5-12l13 3z', '#c9702a') + el(50, 52, 28, 27, '#ffc65c') + eyes(47, 12) + p('M44 57h12l-6 6z', K) + p('M50 63q-4 7-10 3M50 63q4 7 10 3') + blush(60, 20),
    elephant: el(20, 46, 18, 24, '#9fb4cc') + el(80, 46, 18, 24, '#9fb4cc') + el(21, 47, 11, 16, '#ffc9d3', N) + el(79, 47, 11, 16, '#ffc9d3', N) + el(50, 44, 27, 27, '#b7c9de') + p('M41 54q-2 22 2 32q8 10 20 3q3-6-3-8q-7 2-7-4q1-10 6-23z', '#b7c9de') + p('M43 66h10M43 74h9') + eyes(40, 13) + p('M32 60q-2 10 4 12q2-6 3-10z', '#fff'),
    // đồ ăn
    apple: p('M50 30Q34 18 20 32Q8 48 20 72q14 24 30 14q16 10 30-14q12-24 0-40Q66 18 50 30z', '#ff4d4d') + p('M50 30q-2-12 4-20') + p('M54 18q12-14 26-6q-8 14-26 6z', '#6cc94f') + el(30, 44, 5, 9, '#ffb0b0', N),
    banana: p('M22 14l10-4q2 38 26 52q16 10 32 4q6 6-2 12q-26 16-52-6Q16 50 22 14z', '#ffdf3f') + p('M30 26q4 32 28 46q12 6 24 4') + p('M22 14l10-4l1 9l-11 3z', '#8a6a1f'),
    orange: el(50, 54, 36, 35, '#ff9a2f') + p('M50 20q0-8 5-12') + p('M54 16q12-12 25-4q-8 12-25 4z', '#6cc94f') + el(36, 40, 6, 8, '#ffcf94', N) + [[56, 62], [66, 52], [48, 74], [64, 72], [40, 60]].map(a => el(a[0], a[1], 1.6, 1.6, '#d9741a', N)).join(''),
    milk: p('M28 34L38 14H66L76 34V92H28z', '#fff') + p('M28 34H76V50H28z', '#5bb8f5') + p('M38 14L48 34M66 14L58 34') + p('M38 14V6H66V14z', '#d8f1ff') + p('M40 62q-6 14 4 20q14 6 18-8q0-10-8-8q-6-8-14-4z', K, N) + p('M28 34H76V92H28z'),
    bread: p('M14 40q0-20 36-20t36 20q0 10-7 12v30q0 6-6 6H27q-6 0-6-6V52q-7-2-7-12z', '#c9803a') + p('M22 41q0-12 28-12t28 12q0 6-7 7v29H29V48q-7-1-7-7z', '#ffe2ae', N) + p('M40 48v6M56 44v6M48 62v6M62 60v6', 'none', S.replace(K, '#d9a05a')),
    egg: p('M50 8C68 8 82 38 82 60C82 82 68 93 50 93S18 82 18 60C18 38 32 8 50 8z', '#fff4e0') + el(38, 48, 5, 11, '#fff', N) + el(60, 66, 2.5, 2.5, '#e5c79a', N) + el(50, 76, 2.5, 2.5, '#e5c79a', N) + el(62, 46, 2.5, 2.5, '#e5c79a', N),
    cake: p('M14 54h72v30q0 6-6 6H20q-6 0-6-6z', '#ffb3c6') + p('M14 54q0-14 14-14h44q14 0 14 14v8q-6 10-12 0q-6 10-12 0q-6 10-12 0q-6 10-12 0q-6 10-12 0q-6 10-12 0z', '#fff') + p('M46 40V20h8v20z', '#5bb8f5') + p('M50 18q-8-6 0-14q8 8 0 14z', '#ffd23f'),
    water: p('M24 14h52l-7 74q-1 4-5 4H36q-4 0-5-4z', '#eefaff') + p('M27 38q12-7 23 0t23 0l-5 48q-1 4-4 4H36q-3 0-4-4z', '#6cc8f7', N) + p('M24 14h52l-7 74q-1 4-5 4H36q-4 0-5-4z') + p('M36 50l2 26', 'none', S.replace(K, '#fff')),
    // đồ vật
    ball: el(50, 50, 40, 40, '#ff5a5a') + p('M50 10q26 40 0 80q-26-40 0-80z', '#fff') + p('M12 42q38 14 76 0'),
    soap: p('M12 58q0-16 16-16h44q16 0 16 16v12q0 16-16 16H28q-16 0-16-16z', '#8fe0c8') + el(50, 60, 24, 9, '#c9f5e8') + [[28, 28, 11], [54, 20, 14], [78, 30, 8]].map(a => el(a[0], a[1], a[2], a[2], '#e8f8ff') + el(a[0] - a[2] * .35, a[1] - a[2] * .35, a[2] * .22, a[2] * .22, '#fff', N)).join(''),
    bed: p('M6 26v60M94 50v36', 'none', S.replace('"3"', '"8"')) + p('M8 58h84v18H8z', '#c98a4b') + p('M10 46h26q6 0 6 12H10z', '#fff') + p('M38 58q0-18 16-18h26q14 0 14 18v8H38z', '#7f9cff') + [[56, 50], [70, 56], [82, 48]].map(a => p(`M${a[0]} ${a[1] - 4}l1.5 3l3 .5l-2 2l.5 3l-3-1.5l-3 1.5l.5-3l-2-2l3-.5z`, '#ffd23f', N)).join(''),
    umbrella: p('M50 46v38q0 10 9 10t9-9', 'none', S.replace('"3"', '"6"')) + p('M8 50Q12 12 50 10q38 2 42 40q-10-9-21 0q-10-9-21 0q-10-9-21 0q-11-9-21 0z', '#ff5a7a') + p('M29 50q4-32 21-40q17 8 21 40q-10-9-21 0q-10-9-21 0z', '#ffd23f') + p('M50 10V4'),
    toothbrush: p('M10 78L66 34l8 9L18 88q-10 2-8-10z', '#5bb8f5') + p('M62 37l18-15l9 10l-17 15z', '#5bb8f5') + p('M58 26l16-14l9 9l-16 14z', '#fff') + p('M63 22l8 9M69 17l8 9', 'none', S.replace('"3"', '"2"')) + p('M56 22q2-14 14-12q8-8 14 2q-2 8-8 6q-8 10-20 4z', '#c9f5e8'),
    // nơi ở của con vật
    pond: p('M4 56q4-26 46-26t46 26q-2 32-46 32T4 56z', '#5bb8f5') + p('M22 52q7-6 14 0t14 0M48 70q7-6 14 0t14 0M26 72q5-4 10 0', 'none', S.replace(K, '#fff')) + p('M74 40q10-8 18 2q-4 8-10 6z', '#6cc94f') + p('M14 40V14M21 38V20', 'none', S.replace('"3"', '"4"').replace(K, '#4b8f3a')) + el(14, 14, 3.5, 8, '#8a5a34') + el(21, 20, 3.5, 8, '#8a5a34'),
    nest: p('M4 84q40-14 92-20', 'none', S.replace('"3"', '"9"').replace(K, '#8a5a34')) + el(38, 42, 10, 13, '#eaf7ff') + el(56, 40, 10, 13, '#eaf7ff') + p('M14 48q36 14 72 0q-2 32-36 32T14 48z', '#c98a4b') + p('M20 58l22 8M36 74l26-14M50 58l24 10M66 72l14-14M26 70l10-8') + p('M82 44q2-16 16-14q0 14-16 14z', '#6cc94f'),
    hive: p('M50 2v10', 'none', S.replace('"3"', '"6"')) + p('M34 12h32q8 2 8 10q12 2 12 14q8 4 6 16q2 12-8 16q0 12-12 14q-4 8-22 8t-22-8q-12-2-12-14q-10-4-8-16q-2-12 6-16q0-12 12-14q0-8 8-10z', '#ffc23f') + p('M26 22h48M15 38h70M10 54h80M16 68h68M28 82h44') + el(50, 62, 11, 12, '#6b3f1a'),
    kennel: p('M16 46h68v44H16z', '#ffb06b') + p('M4 48L50 10L96 48L88 56L50 26L12 56z', '#e8473f') + p('M34 90V66q0-16 16-16t16 16v24z', '#5b3a22') + p('M42 32h16v9H42z', '#fff3df') + p('M46 36.500h8', 'none', S),
  };
  // gấu Teddy: bạn dẫn trò. mood: happy | sad | angry | sleepy | scared | wow | eat
  const FACE = {
    happy: eyes(44, 13) + p('M39 61q11 13 22 0z', '#ff7f8f'),
    wow: eyes(44, 13, 6) + el(50, 65, 6, 7, '#ff7f8f'),
    eat: p('M32 45q5-6 10 0M58 45q5-6 10 0') + p('M38 60h24q-2 16-12 16t-12-16z', '#b8324a'),
    sad: eyes(47, 13) + p('M29 38l12-5M71 38l-12-5') + p('M41 69q9-9 18 0') + p('M31 55q-7 10 0 12q7-2 0-12z', '#6cc8f7'),
    angry: eyes(47, 13) + p('M27 34l15 8M73 34l-15 8', 'none', S.replace('"3"', '"5"')) + p('M40 69q10-8 20 0') + blush(58, 25),
    sleepy: p('M30 46q6 6 12 0M58 46q6 6 12 0') + el(50, 66, 5, 4, '#b8324a') + `<text x="76" y="24" font-size="22" font-weight="900" fill="#5b7fd6" font-family="Arial">z</text><text x="88" y="12" font-size="16" font-weight="900" fill="#5b7fd6" font-family="Arial">z</text>`,
    scared: el(37, 45, 8, 9, '#fff') + el(63, 45, 8, 9, '#fff') + el(37, 46, 3, 3.5, K, N) + el(63, 46, 3, 3.5, K, N) + p('M36 68l5-5l5 5l5-5l5 5l5-5l4 5'),
  };
  const head = (m = 'happy') => el(22, 22, 14, 14, '#b87a45') + el(78, 22, 14, 14, '#b87a45') + el(22, 23, 7, 7, '#ffcfa0', N) + el(78, 23, 7, 7, '#ffcfa0', N) + el(50, 50, 38, 36, '#c98a52') + el(50, 61, 18, 15, '#ffe2bd', N) + FACE[m] + el(50, 54, 5.5, 4, K, N);
  for (const m of Object.keys(FACE)) A['teddy_' + m] = head(m);
  A.teddy = A.teddy_happy;
  // Teddy cả người, khung 200x240; các nhóm có class để nhún nhảy
  const body = (m = 'happy') => `<svg viewBox="0 0 200 240" class="BK-ted">
<g class="arm l">${p('M56 134Q22 140 16 172q2 14 16 10q10-22 34-24z', '#c98a52')}</g><g class="arm r">${p('M144 134q34 6 40 38q-2 14-16 10q-10-22-34-24z', '#c98a52')}</g>
${el(70, 218, 24, 16, '#c98a52')}${el(130, 218, 24, 16, '#c98a52')}${el(66, 221, 11, 7, '#ffcfa0', N)}${el(134, 221, 11, 7, '#ffcfa0', N)}${el(100, 168, 52, 50, '#c98a52')}${el(100, 174, 33, 34, '#ffe2bd')}
<g class="hd" transform="translate(30 0) scale(1.4)">${head(m)}</g>${p('M76 119q24 12 48 0l-2 12q-22 9-44 0z', '#ff5a5a')}</svg>`;

  const svg = (a, px, extra = '') => `<svg viewBox="0 0 100 100" style="${px ? `width:${px}px;height:${px}px;` : ''}overflow:visible;display:block;${extra}">${A[a] || a}</svg>`;

  // nốt nhạc và tiếng động tự tạo: note(tần số Hz, giây, kiểu sóng, độ to, trượt tới tần số)
  let ac = null;
  const audio = () => { if (G.MUTE) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } };
  const note = (f, dur = .35, type = 'triangle', vol = .3, to = 0) => {
    const c = audio(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .02);
  };
  // tiếng xì, mưa, gió: noise(giây, tần số lọc Hz, độ to)
  const noise = (dur = .5, freq = 1200, vol = .2) => {
    const c = audio(); if (!c) return;
    const n = Math.ceil(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.min(1, (n - i) / (n * .3));
    const s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = freq; g.gain.value = vol; s.connect(q).connect(g).connect(c.destination); s.start();
  };

  // ---------- khung màn chơi
  const CSS = `
.BK{position:absolute;inset:0;overflow:hidden;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:${K}}
.BK-bg{position:absolute;inset:0}.BK-bg svg{width:100%;height:100%;display:block}
.BK-home{position:absolute;left:18px;top:16px;z-index:30;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid ${K};font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2)}
.BK-prog{position:absolute;top:20px;left:50%;transform:translateX(-50%);z-index:15;display:flex;gap:10px;background:rgba(255,250,240,.9);border-radius:50px;padding:8px 22px}
.BK-prog svg{width:52px;height:52px;overflow:visible;transition:transform .4s}.BK-prog svg path{fill:#e4dac6;stroke:#b8ab93;stroke-width:5;stroke-linejoin:round}
.BK-prog .on path{fill:#ffd23f;stroke:${K}}.BK-prog .on{transform:scale(1.12)}
.BK-host{position:absolute;left:14px;bottom:8px;width:236px;z-index:12;pointer-events:none}
.BK-ted{width:100%;display:block;overflow:visible}
.BK-host .BK-ted{animation:BK-breathe 2.6s ease-in-out infinite;transform-origin:50% 100%}
.BK-ted .arm{transform-box:fill-box}.BK-ted .arm.l{transform-origin:90% 10%}.BK-ted .arm.r{transform-origin:10% 10%}
.BK-host.joy .BK-ted{animation:BK-hop .5s ease-out infinite}.BK-host.joy .arm.l,.BK-big .arm.l{animation:BK-al .5s infinite alternate}.BK-host.joy .arm.r,.BK-big .arm.r{animation:BK-ar .5s infinite alternate}
.BK-host.talk .hd{animation:BK-nod .5s ease-in-out infinite alternate}
.BK-ear{position:absolute;right:22px;bottom:22px;z-index:14;width:104px;height:104px;border-radius:50%;background:#ffd23f;border:5px solid ${K};box-shadow:0 7px 0 ${K};font-size:54px}
.BK-main{position:absolute;left:250px;right:30px;top:112px;bottom:20px;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px}
.BK-row{display:flex;gap:34px;align-items:center;justify-content:center}
.BK-c{width:290px;height:300px;border-radius:44px;background:#fffaf0;border:7px solid ${K};box-shadow:0 11px 0 ${K};display:flex;align-items:center;justify-content:center;padding:0;flex:none;transition:transform .35s,opacity .35s,background .2s;animation:BK-in .5s backwards}
.BK-c>svg{width:226px;height:226px}
.BK-row.has-scene .BK-c{width:250px;height:250px}.BK-row.has-scene .BK-c>svg{width:196px;height:196px}
.BK .g-locked{opacity:1;filter:none}
.BK .bad{animation:BK-no .5s}.BK .gone{opacity:.22!important;transform:scale(.82);pointer-events:none}
.BK .ok{background:#d9ffc9;animation:BK-yes .7s;z-index:5}
.BK .glow{animation:BK-glow .9s ease-in-out infinite}
.BK-word{font-size:62px;font-weight:900;line-height:1;background:#fffaf0;border:6px solid ${K};border-radius:60px;padding:14px 44px 8px;animation:BK-in .35s}
.BK-word.hide{visibility:hidden;animation:none}
.BK-hand{position:absolute;z-index:40;font-size:96px;pointer-events:none;animation:BK-hand .6s ease-in-out infinite alternate}
.BK-big{width:430px}.BK-big .BK-ted{animation:BK-hop .55s ease-out infinite}
@keyframes BK-in{from{transform:translateY(60px) scale(.6);opacity:0}}
@keyframes BK-no{20%,60%{transform:translateX(-14px) rotate(-3deg)}40%,80%{transform:translateX(14px) rotate(3deg)}}
@keyframes BK-yes{30%{transform:scale(1.16) rotate(-4deg)}60%{transform:scale(1.1) rotate(4deg)}}
@keyframes BK-glow{50%{box-shadow:0 0 0 18px #ffd23f,0 11px 0 ${K};transform:scale(1.05)}}
@keyframes BK-hand{to{transform:translateY(-24px)}}
@keyframes BK-breathe{50%{transform:scale(1.02,.985)}}
@keyframes BK-hop{40%{transform:translateY(-30px) scale(.97,1.04)}}
@keyframes BK-al{to{transform:rotate(80deg)}}@keyframes BK-ar{to{transform:rotate(-80deg)}}
@keyframes BK-nod{to{transform:translate(30px,3px) scale(1.4)}}
`;
  const STAR = '<svg viewBox="0 0 100 100"><path d="M50 8l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 40l31-4z"/></svg>';
  // nền đồng cỏ; đổi màu trời và đồi theo trò
  const meadow = (sky = '#bfe9ff', hill = '#9be07f', front = '#7ccf62', extra = '') => `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="${sky}"/><g fill="#fff" opacity=".85"><path d="M150 190q8-46 58-38q22-40 66-14q44-6 44 34q26 4 22 28H146q-14-4 4-10zM920 150q8-40 50-32q20-36 60-12q40-4 38 30q24 4 20 24H918q-14-4 2-10z"/></g><path d="M0 520q220-130 520-40t760-50v370H0z" fill="${hill}"/><path d="M0 640q320-90 660-20t620-30v210H0z" fill="${front}"/>${extra}<g>${[[330, 730], [560, 762], [860, 742], [1080, 770], [1210, 700]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-9" r="7" fill="${['#fff', '#ffb3c6', '#ffe27a'][i % 3]}" transform="rotate(${a})"/>`).join('')}<circle r="5.500" fill="#ff9f2f"/></g>`).join('')}</g></svg>`;

  const PRAISE = ['Good job!', 'Well done!', 'Yay!', 'You did it!', 'Super!'].map(EN);
  const OOPS = [EN('Oops!')];
  const TAIL = { tap: 'Con chạm vào đây nào.' };
  const LV = () => G.LS.get('bean_lv', {}) || {};
  const START = {};                                                   // mức bắt đầu của trò, khi bé chưa chơi lần nào
  const level = id => { const v = LV()[id]; return Math.max(0, Math.min(2, (v == null ? START[id] : v) | 0)); };
  const setLevel = (id, v) => { const o = LV(); o[id] = Math.max(0, Math.min(2, v)); G.LS.set('bean_lv', o); };
  // G.cheer và G.retry ghi sổ học, nên vẫn gọi; chỉ thay lời khen tiếng Việt bằng tiếng Anh trong lúc gọi
  const swap = (key, list, fn) => { const o = G[key]; G[key] = list; try { return fn(); } finally { G[key] = o; } };
  const cheer = () => swap('PRAISE', PRAISE, () => G.cheer());
  const oops = () => swap('RETRY', OOPS, () => G.retry());

  // def: { id, title, icon, bg, css, skill, hello: câu mở đầu, end: câu kết, items: { khoá: { lv, … } },
  //        ask(k): [câu hỏi], word(k): chữ hiện khi đúng, told(k): [câu đọc khi đúng], wrong(k chạm, k đúng): [câu đọc khi sai],
  //        label(k), art(k): hình trên thẻ, others(k, n, pool): thẻ nhiễu, scene(k): html phía trên thẻ, play(ctx, k): tự dựng câu (thay cho thẻ),
  //        rounds: số câu mỗi lượt, order: hỏi theo đúng thứ tự khai báo, start: mức bắt đầu, rest: nghỉ sau câu kết (ms), card(k): tự dựng thẻ ôn bài,
  //        after(ctx, k, nút): diễn khi đúng, mood(k): mặt Teddy lúc hỏi, lines: [câu đọc thêm],
  //        intro(ctx), outro(ctx): cảnh truyện trước lời mở đầu và trước câu kết (câu đọc ghi vào lines), host(mặt): vẽ bạn dẫn trò khác thay Teddy, khung 200x240 }
  const games = [];
  function game(def) {
    const keys = Object.keys(def.items), lvOf = k => def.items[k].lv || 0;
    const pool = lv => keys.filter(k => lvOf(k) <= lv);
    const nCards = lv => def.cards || (lv > 0 ? 3 : 2);
    const others = (k, n, ps) => (def.others ? def.others(k, n, ps) : G.shuffle(ps.filter(x => x !== k))).slice(0, n);
    const id = k => `${def.id}:${k}`, rounds = def.rounds || 5;
    START[def.id] = def.start || 0;
    const bd = def.host || body;

    G.learn.bank(def.id, {
      items: () => keys.map(k => ({ id: id(k), skill: def.skill, label: def.label(k), lv: Math.min(3, lvOf(k) + 1) })),
      card: x => {
        const k = x.slice(def.id.length + 1); if (def.card) return def.card(k);
        const pic = j => svg(def.cardArt ? def.cardArt(j) : def.art(j), 150);
        return { ask: def.askCard ? def.askCard(k) : def.ask(k), show: def.showCard ? def.showCard(k) : svg('teddy_wow', 190),
          opts: [{ html: pic(k), ok: true }, ...others(k, 1, keys).map(j => ({ html: pic(j) }))], why: def.told(k), brief: def.told(k) };
      },
    });

    async function run(stage, api) {
      let alive = true;
      stage.innerHTML = '';
      const root = G.el('div', 'BK ' + def.id); stage.appendChild(root);
      root.appendChild(G.el('style', null, CSS + (def.css || '')));
      root.appendChild(G.el('div', 'BK-bg', def.bg || meadow()));
      const home = G.el('button', 'BK-home', '🏠'); root.appendChild(home);
      home.onclick = () => { alive = false; G.stop(); api.quit(); };
      home.onpointerup = e => { if (!e.isPrimary && alive) home.onclick(); };
      const prog = G.el('div', 'BK-prog', STAR.repeat(rounds)); root.appendChild(prog);
      const host = G.el('div', 'BK-host'); root.appendChild(host);
      const main = G.el('div', 'BK-main'); root.appendChild(main);
      const ear = G.el('button', 'BK-ear', '🔊'); ear.setAttribute('aria-label', 'Nghe lại'); root.appendChild(ear);
      const guard = async x => { const r = await x; if (!alive || !root.isConnected) throw 'quit'; return r; };
      const mood = m => { if (host._m !== m) { host._m = m; host.innerHTML = bd(m); } };
      mood('happy');
      const say = async t => { host.classList.add('talk'); try { return await guard(G.say(t)); } finally { host.classList.remove('talk'); } };
      const nap = ms => guard(G.sleep(ms));
      const lock = (els, on) => els.forEach(b => { b.disabled = on; b.classList.toggle('g-locked', on); });
      let hand = null;
      const noHand = () => { if (hand) hand.remove(); hand = null; };
      const showHand = e => { noHand(); const r = e.getBoundingClientRect(), o = root.getBoundingClientRect(); hand = G.el('div', 'BK-hand', '👆'); hand.style.left = r.left + r.width / 2 - o.left - 20 + 'px'; hand.style.top = Math.min(r.bottom - o.top - 60, o.height - 130) + 'px'; root.appendChild(hand); };
      const re = (e, c) => { e.classList.remove(c); void e.getBoundingClientRect(); e.classList.add(c); };

      // Bé chạm một trong các nút (nút có _k). Trả về true nếu đúng ngay lần đầu.
      // o.q: câu ghi sổ (null: không ghi), o.wrong: câu đọc khi sai, o.soft: đúng thì chỉ kêu tiếng, chưa khen
      async function choose(k, btns, ask, o = {}) {
        const right = btns.find(b => b._k === k); right.dataset.ok = '1'; btns.forEach(b => b.classList.remove('gone', 'bad'));
        let left = btns.slice(), wrong = 0, busy = true, openAt = 0, finish, fail;
        const done = new Promise((r, j) => { finish = r; fail = j; });
        let idle = 0, nags = 0;
        const open = () => { clearTimeout(idle); if (nags < 2) idle = setTimeout(nag, IDLE_MS); busy = false; lock([...left, ear], false); openAt = performance.now(); };
        const shut = () => { clearTimeout(idle); busy = true; lock([...btns, ear], true); };
        const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
        const nag = safe(async () => { if (busy || !alive) return; nags++; shut(); await say(ask); open(); });
        const early = () => busy || performance.now() - openAt < FAST_MS;
        shut();
        // bàn tay đang tì lên màn thì trình duyệt không gửi click cho ngón thứ hai, nên nghe thêm pointerup
        [...btns, ear].forEach(b => { b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; });
        ear.onclick = safe(async () => { if (early()) return; shut(); await say(ask); open(); });
        btns.forEach(b => { b.onclick = safe(async () => {
          if (early() || !left.includes(b)) return;
          G.sfx('tap'); shut();
          if (b._k === k) { noHand(); b.classList.remove('glow'); finish(); return; }
          wrong++; re(b, 'bad'); await guard(oops());
          await say((o.wrong || def.wrong)(b._k, k));
          left = left.filter(x => x !== b); b.classList.add('gone');
          await say(ask);
          if (wrong > 1 || left.length === 1) { right.classList.add('glow'); showHand(right); await say(TAIL.tap); }
          open();
        }); });
        if (o.q === null) G.learn.clear(); else G.learn.q(id(o.q || k));
        await say(ask);
        open();
        await guard(done);
        mood('happy'); delete right.dataset.ok; re(right, 'ok');
        if (o.soft) G.sfx('correct'); else { host.classList.add('joy'); await guard(cheer()); }
        return !wrong;
      }

      const ctx = { root, main, host, mood, say, nap, guard, lock, choose, re, ear, alive: () => alive && root.isConnected,
        // trò không có thẻ đúng sai: ghi sổ rồi khen
        good: async (k, ok = true) => { G.learn.q(id(k)); G.learn.answer(ok); G.learn.clear(); mood('happy'); host.classList.add('joy'); await guard(cheer()); },
        cur: level(def.id) };
      // câu mặc định: hàng thẻ hình
      async function cards(k, lv) {
        const list = G.shuffle([k, ...others(k, nCards(lv) - 1, pool(lv))]);
        const word = G.el('div', 'BK-word hide', def.word(k));
        if (def.scene) main.appendChild(G.el('div', 'BK-scene', def.scene(k)));
        const row = G.el('div', 'BK-row' + (def.scene ? ' has-scene' : '')); main.append(row, word);
        const btns = list.map((j, i) => { const b = G.el('button', 'BK-c', svg(def.art(j))); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
        if (def.mood) mood(def.mood(k));
        const first = G.CITY_RUN ? await guard(G.CITY_RUN.bean(k, btns, def.ask(k), root, { say, wrong: def.wrong, id: id(k) })) : await choose(k, btns, def.ask(k));
        word.classList.remove('hide');
        if (def.after) await def.after(ctx, k, btns.find(b => b._k === k));
        await say(def.told(k));
        return first;
      }

      try {
        const lv = ctx.cur, ps = pool(lv), newest = ps.filter(k => lvOf(k) === lv);
        // 5 câu: ưu tiên câu của mức hiện tại, không lặp nếu đủ câu
        let bag = [...G.shuffle(newest).slice(0, 3), ...G.shuffle(ps)].filter((k, i, a) => a.indexOf(k) === i);
        if (def.order) bag = ps;
        while (bag.length < rounds) bag = bag.concat(ps.length > 1 ? G.shuffle(ps).filter(k => k !== bag[bag.length - 1]) : ps);
        bag = bag.slice(0, rounds); if (!def.order) bag = G.shuffle(bag);
        for (let i = 1; i < rounds; i++) if (bag[i] === bag[i - 1]) { const j = bag.findIndex((x, n) => x !== bag[i] && bag[n - 1] !== bag[i] && bag[n + 1] !== bag[i]); if (j >= 0) [bag[i], bag[j]] = [bag[j], bag[i]]; }
        ear.style.visibility = 'hidden';
        main.appendChild(G.el('div', 'BK-big', bd('happy'))); host.style.visibility = 'hidden';
        if (def.intro) { await say('Mình làm xong việc này đã!'); await def.intro(ctx); await say(def.hello); } else await say(['Mình làm xong việc này đã!', ...[].concat(def.hello)]);
        ear.style.visibility = host.style.visibility = '';
        let first = 0;
        for (let i = 0; i < rounds; i++) {
          main.innerHTML = ''; noHand(); mood('happy'); host.classList.remove('joy');
          if (G.CITY_RUN) G.CITY_RUN.flat(!!def.play);
          if (await (def.play ? def.play(ctx, bag[i], lv) : cards(bag[i], lv))) first++;
          prog.children[i].classList.add('on'); G.sfx('star');
          await nap(def.rest || 500);
        }
        setLevel(def.id, first >= rounds * .8 ? lv + 1 : first <= rounds * .2 ? lv - 1 : lv);
        main.innerHTML = ''; ear.style.visibility = host.style.visibility = 'hidden'; noHand();
        if (def.outro) await def.outro(ctx);
        main.appendChild(G.el('div', 'BK-big', bd('happy'))); G.sfx('win'); G.burst();
        await say(def.end);
        api.done({ stars: first >= rounds * .6 ? 3 : 2, first, total: rounds });
      } catch (e) { if (e !== 'quit') throw e; }
    }
    const phrases = () => [...new Set(['Mình làm xong việc này đã!', TAIL.tap, ...PRAISE, ...OOPS, ...[].concat(def.hello, def.end), ...(def.lines || []),
      ...keys.flatMap(k => [...(def.ask ? def.ask(k) : []), ...(def.askCard ? def.askCard(k) : []), ...def.told(k), ...(def.wrong ? keys.flatMap(j => (j === k ? [] : def.wrong(j, k))) : [])])])];
    const L = { id: def.id, title: def.title, icon: def.icon, kid: 'bean', phrases, run };
    games.push({ id: def.id, zone: def.zone, art: def.tile, color: def.color, title: def.title, lesson: L });
    G.registerLesson(L);
  }

  G.BK = { A, S, K, EN, el, p, svg, head, body, meadow, note, noise, game, games, level, setLevel };
})();


// ===== Trò của Bean: thêm một, bớt một, số 0 (vịt trên ao, chim trên cành, táo trong giỏ) =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_thembot': 'Thêm, bớt, số 0' });
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five'], VN = ['không', 'một', 'hai', 'ba', 'bốn', 'năm'];
  const COL = ['#7a8798', '#ff5a5a', '#3f8cff', '#4fc24a', '#ff9428', '#a566e8'];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // thẻ số: chữ số và chấm tròn; số 0 có cái đĩa trống
  const num = n => `<text x="50" y="60" text-anchor="middle" font-size="72" font-weight="900" fill="${COL[n]}" stroke="${K}" stroke-width="3" paint-order="stroke" font-family="'Baloo 2',Arial">${n}</text>`
    + (n ? Array.from({ length: n }, (_, i) => el(50 + (i - (n - 1) / 2) * 18, 84, 7, 7, COL[n])).join('') : el(50, 84, 34, 10, '#fff') + el(50, 84, 22, 5, '#e6edf5', ''));

  // ba cảnh, khung 900x330: back vẽ sau lưng, front che phía trước; top là chỗ đứng của con vật
  const wave = (y, c) => p(`M-10 ${y}` + 'q25 -16 50 0t50 0'.repeat(10) + `V340H-10z`, c, `stroke="${K}" stroke-width="4"`);
  const leaf = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M0 0q14-26 44-18q-6 28-44 18z', '#6cc94f')}</g>`;
  const T = {
    duck: { one: 'duck', vn: 'con vịt', top: 112, come: ['One more comes!', 'Two more come!'], go: ['One swims away!', 'Two swim away!'],
      back: '<rect width="900" height="330" fill="#cdf1ff"/>' + p('M-10 150q230-60 460-24t460-14v80H-10z', '#8fd873') + wave(178, '#7fd0fb') + p('M60 190V96M84 190V120', 'none', 'stroke="#4b8f3a" stroke-width="7" stroke-linecap="round"') + el(60, 92, 9, 22, '#8a5a34') + el(84, 116, 8, 19, '#8a5a34'),
      front: wave(238, '#4fb2f0') + p('M120 292q20-12 40 0t40 0M420 302q20-12 40 0t40 0M700 288q20-12 40 0t40 0', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round"') },
    bird: { one: 'bird', vn: 'con chim', top: 96, come: ['One more comes!', 'Two more come!'], go: ['One flies away!', 'Two fly away!'],
      back: '<rect width="900" height="330" fill="#fff1c9"/>' + el(800, 60, 34, 34, '#ffd23f') + '<g fill="#fff"><ellipse cx="150" cy="70" rx="70" ry="24"/><ellipse cx="175" cy="50" rx="38" ry="28"/><ellipse cx="560" cy="50" rx="60" ry="20"/><ellipse cx="540" cy="36" rx="30" ry="20"/></g>'
        + p('M-10 214Q300 234 912 220V246Q400 262-10 262z', '#a86f3c') + leaf(60, 258, 60) + leaf(330, 258, 40) + leaf(600, 254, 60) + leaf(820, 250, 30), front: '' },
    apple: { one: 'apple', vn: 'quả táo', top: 92, come: ['One more apple!', 'Two more apples!'], go: ['Teddy eats one!', 'Teddy eats two!'],
      back: '<rect width="900" height="330" fill="#ffe9d6"/><rect y="270" width="900" height="60" fill="#e0a060"/>' + el(450, 206, 420, 26, '#8a5a34'),
      front: p('M30 206Q450 250 870 206L836 288Q828 306 806 306H94Q72 306 64 288z', '#d9964e') + p('M48 246Q450 286 852 246M58 274Q450 306 842 274', 'none', 'stroke="#a86f3c" stroke-width="5"') + Array.from({ length: 12 }, (_, i) => p(`M${108 + i * 62} 226l-4 74`, 'none', 'stroke="#a86f3c" stroke-width="5"')).join('') },
  };
  const many = (t, n) => (n === 1 ? T[t].one : T[t].one + 's');

  // khoá: vật + số lúc đầu + phép + số thêm bớt
  const items = {};
  const put = (lv, list) => list.split(' ').forEach(k => { items[k] = { lv }; });
  put(0, 'duck1+1 duck2+1 duck3+1 bird2+1 bird3+1 apple1+1 apple2+1');
  put(1, 'bird1-1 duck1-1 bird2-1 duck3-1 bird4-1 apple2-1 apple3-1');
  put(2, 'duck1+2 bird2+2 apple3+2 bird2-2 duck3-2 bird5-2 apple4-2');
  const cut = k => { const m = k.match(/^([a-z]+)(\d)([+-])(\d)$/), a = +m[2], d = +m[4], add = m[3] === '+'; return { t: m[1], a, d, add, n: add ? a + d : a - d }; };
  const start = x => EN(`${cap(NUM[x.a])} ${many(x.t, x.a)}.`), move = x => EN(T[x.t][x.add ? 'come' : 'go'][x.d - 1]);
  const ASK = [EN('How many now?'), 'Bây giờ có mấy?'];
  const told = k => { const x = cut(k); return x.n ? [EN(`${cap(NUM[x.n])} ${many(x.t, x.n)}!`), `${cap(VN[x.a])} ${x.add ? 'thêm' : 'bớt'} ${VN[x.d]} ${x.add ? 'là' : 'còn'} ${VN[x.n]}.`] : [EN(`Zero! No ${many(x.t, 2)}!`), 'Hết rồi! Đây là số không.']; };
  const wrong = j => [EN(`That's ${NUM[j]}.`), `Đây là số ${VN[j]}.`];
  // thẻ nhiễu: mức 0 cách xa đáp án
  const off = (n, lv) => (lv ? G.shuffle([0, 1, 2, 3, 4, 5].filter(j => j !== n && Math.abs(j - n) < 4)).slice(0, 2) : [n > 2 ? n - 2 : n + 2]);

  game({
    id: 'be_add', zone: 'math', title: 'Thêm Và Bớt', icon: '➕', skill: 'toan.be_thembot', color: '#bfe9ff', rounds: 4, items,
    tile: `<g transform="translate(-4 26) scale(.72)">${A.duck}</g>` + p('M74 10h12v13h13v12H86v13H74V35H61V23h13z', '#4fc24a'),
    bg: meadow('#d5f3ff', '#a7e58a', '#7ccf62'),
    css: `.BAD{position:relative;width:912px;height:342px;box-sizing:border-box;border:6px solid ${K};border-radius:44px;overflow:hidden;flex:none;box-shadow:0 10px 0 rgba(43,33,64,.25)}
.BAD>svg{position:absolute;left:0;top:0;width:900px;height:330px;pointer-events:none}.BAD>svg.f{z-index:3}
.BAD-a{position:absolute;width:140px;height:140px;z-index:2;transition:transform 1.3s ease-in-out}
.BAD-a.BAD-f{z-index:4}.BAD-a>div{animation:BAD-bob 2.2s ease-in-out infinite;transform-origin:50% 90%}.BAD-a.BAD-h>div{animation:BAD-hop .6s}
.BAD-n{position:absolute;z-index:6;top:16px;width:76px;height:76px;box-sizing:border-box;border-radius:50%;background:#ffd23f;border:5px solid ${K};font-size:52px;font-weight:900;line-height:70px;text-align:center;animation:BK-in .3s}
.BAD-n.z{left:360px;top:44px;width:180px;height:180px;font-size:130px;line-height:178px}
.be_add .BK-row{min-height:240px}.be_add .BK-c{width:220px;height:232px}.be_add .BK-c>svg{width:186px;height:186px}
@keyframes BAD-bob{50%{transform:translateY(-5px) rotate(-2deg)}}@keyframes BAD-hop{40%{transform:translateY(-34px) scale(1.12)}70%{transform:scale(1.08,.92)}}`,
    hello: 'Con nhìn xem có thêm hay bớt nhé.', end: [EN('One more hug, Teddy!'), 'Bean biết thêm và bớt rồi!'],
    ask: k => [start(cut(k)), move(cut(k)), ...ASK], label: k => { const x = cut(k); return `${x.a} ${T[x.t].vn}, ${x.add ? 'thêm' : 'bớt'} ${x.d}`; }, told,
    lines: [...ASK, ...NUM.slice(1).map(EN), ...NUM.flatMap((_, j) => wrong(j))],
    card: k => {
      const x = cut(k), px = x.a + x.d > 4 ? 88 : 110, pics = (n, st = '') => svg(x.t, px, st).repeat(n);
      const box = (h, st) => `<div style="display:flex;gap:8px;padding:14px;border-radius:26px;border:5px solid ${K};${st}">${h}</div>`;
      const sign = `<svg viewBox="0 0 100 100" style="width:60px;height:60px;flex:none">${x.add ? p('M40 10h20v30h30v20H60v30H40V60H10V40h30z', '#4fc24a') : p('M8 40h46V18l38 32l-38 32V60H8z', '#ff9428')}</svg>`;
      return { ask: [start(x), move(x), ...ASK], opts: [{ html: svg(num(x.n), 150), ok: true }, { html: svg(num(off(x.n, 0)[0]), 150) }], why: told(k), brief: told(k),
        show: `<div style="display:flex;align-items:center;justify-content:center;gap:14px">${box(x.add ? pics(x.a) : x.n ? pics(x.n) : `<div style="width:${px}px;height:${px}px"></div>`, 'background:#e8f8ff')}${sign}${box(pics(x.d, x.add ? '' : 'opacity:.45;'), x.add ? 'background:#e2ffd6' : 'background:#fff;border-style:dashed')}</div>` };
    },
    play: async (c, k, lv) => {
      const x = cut(k), s = T[x.t], slots = Math.max(x.a, x.n), pic = d => `<svg viewBox="0 0 900 330"${d}</svg>`;
      const box = G.el('div', 'BAD', pic('>' + s.back) + pic(' class="f">' + s.front)), row = G.el('div', 'BK-row'); c.main.append(box, row);
      const left = i => 450 + (i - (slots - 1) / 2) * 162 - 70;
      const add = i => { const e = G.el('div', 'BAD-a', `<div style="animation-delay:-${i * .4}s">${svg(x.t, 140)}</div>`); e.style.left = left(i) + 'px'; e.style.top = s.top + 'px'; box.appendChild(e); return e; };
      const face = (e, r) => { if (x.t === 'duck') e.querySelector('svg').style.transform = r ? '' : 'scaleX(-1)'; if (x.t === 'bird') e.querySelector('svg').style.transform = r ? 'scaleX(-1)' : ''; };
      const hop = e => { c.re(e, 'BAD-h'); };
      const away = i => (x.t === 'duck' ? `translate(${930 - left(i)}px,0)` : x.t === 'bird' ? `translate(${930 - left(i)}px,-150px)` : 'translate(0,-280px)');
      let all = Array.from({ length: x.a }, (_, i) => add(i)); all.forEach(e => face(e));
      c.ear.onclick = null;
      await c.nap(300); all.forEach(hop); await c.say(start(x)); await c.nap(350);
      if (x.add) {
        const come = Array.from({ length: x.d }, (_, i) => { const e = add(x.a + i); face(e); e.style.transform = away(x.a + i); void e.offsetWidth; return e; });
        const talk = c.say(move(x)); talk.catch(() => {});
        for (const e of come) { G.sfx('pop'); e.style.transform = ''; await c.nap(350); }
        await talk; await c.nap(1050); all = all.concat(come); come.forEach(hop);
      } else {
        const go = x.t === 'apple' ? all.slice(0, x.d) : all.slice(-x.d).reverse(); all = all.filter(e => !go.includes(e));
        const talk = c.say(move(x)); talk.catch(() => {});
        if (x.t === 'apple') c.mood('eat');
        for (const e of go) {
          G.sfx('pop'); face(e, true); e.classList.add('BAD-f');
          if (x.t === 'apple') { e.style.transitionDuration = '.45s'; e.style.transform = 'translate(0,-80px)'; await c.nap(460); e.style.transform = `translate(${-160 - parseFloat(e.style.left)}px,-60px)`; await c.nap(300); }
          else { e.style.transform = away(all.length + go.length - 1 - go.indexOf(e)); await c.nap(400); }
        }
        await talk; await c.nap(1000); go.forEach(e => e.remove()); c.mood('happy');
      }
      const btns = [x.n, ...off(x.n, lv)].sort((a, b) => a - b).map((j, i) => { const b = G.el('button', 'BK-c', svg(num(j))); b._k = String(j); b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      const first = await c.choose(String(x.n), btns, ASK, { q: k, wrong });
      if (!x.n) { box.appendChild(G.el('div', 'BAD-n z', '0')); G.sfx('star'); G.burst(); }
      for (let i = 0; i < all.length; i++) {                          // đếm lại từng bạn
        const n = G.el('div', 'BAD-n', String(i + 1)); n.style.left = parseFloat(all[i].style.left) + 32 + 'px'; box.appendChild(n); hop(all[i]); G.sfx('pop');
        await c.say(EN(NUM[i + 1])); await c.nap(180);
      }
      all.forEach(hop);
      await c.say(told(k)); await c.nap(400);
      return first;
    },
  });
})();


// ===== Trò của Bean: con vật (tiếng Anh). Hai trò: nghe tên con vật, nghe tiếng kêu. =====
(function () {
  const { EN, game, meadow } = G.BK;
  Object.assign(G.learn.SKILLS, { 'en.be_convat': 'Con vật (tiếng Anh)', 'ph.be_nghe': 'Nghe âm thanh, tiếng kêu' });
  const an = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  const Z = {
    dog: { vi: 'Con chó', lv: 0, s: 'Woof, woof!' }, cat: { vi: 'Con mèo', lv: 0, s: 'Meow, meow!' }, cow: { vi: 'Con bò', lv: 0, s: 'Moo, moo!' }, duck: { vi: 'Con vịt', lv: 0, s: 'Quack, quack!' },
    fish: { vi: 'Con cá', lv: 0 }, pig: { vi: 'Con heo', lv: 1, s: 'Oink, oink!' }, bird: { vi: 'Con chim', lv: 1, s: 'Tweet, tweet!' }, rabbit: { vi: 'Con thỏ', lv: 1 }, sheep: { vi: 'Con cừu', lv: 1, s: 'Baa, baa!' },
    lion: { vi: 'Con sư tử', lv: 2, s: 'Roar!' }, frog: { vi: 'Con ếch', lv: 2, s: 'Ribbit, ribbit!' }, bee: { vi: 'Con ong', lv: 2, s: 'Buzz, buzz!' }, elephant: { vi: 'Con voi', lv: 2 },
  };

  game({
    id: 'be_animals', title: 'Chào Các Bạn Thú', icon: '🐶', skill: 'en.be_convat', tile: 'dog', color: '#ffd9a0', items: Z,
    bg: meadow('#bfe9ff', '#a7e58a', '#7ccf62'),
    hello: 'Các bạn thú ra chơi rồi! Con nghe tên rồi tìm bạn ấy nhé.', end: [EN('Bye bye, animals!'), 'Bean nhớ tên các bạn thú giỏi quá!'],
    ask: k => [EN(`Where is the ${k}?`)], word: k => k, label: k => `${k} (${Z[k].vi.toLowerCase()})`, art: k => k,
    told: k => [EN(`It's ${an(k)}!`), Z[k].vi + '!'], wrong: j => [EN(`That's ${an(j)}.`), Z[j].vi + '.'],
  });

  const V = Object.fromEntries(Object.entries(Z).filter(([, z]) => z.s));
  game({
    id: 'be_moo', title: 'Bạn Nào Kêu Đó', icon: '🐮', skill: 'ph.be_nghe', tile: 'cow', color: '#c9f0b8', items: V,
    bg: meadow('#ffe9c4', '#b8e08a', '#8fce5f'),
    hello: 'Suỵt! Con lắng tai nghe nhé. Bạn nào kêu đó?', end: [EN('What a noisy farm!'), 'Tai Bean thính quá!'], mood: () => 'wow',
    ask: k => [EN(V[k].s), EN('Who is it?')], word: k => V[k].s, label: k => `Tiếng kêu của ${k} (${V[k].vi.toLowerCase()})`, art: k => k,
    told: k => [EN(`The ${k} says`), EN(V[k].s)], wrong: j => [EN(`The ${j} says`), EN(V[j].s)],
  });
})();


// ===== Trò của Bean: trộn hai màu ra màu mới, và tô màu tranh theo lời =====
(function () {
  const { EN, game, svg, A, S, K, p, el, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_tronmau': 'Trộn hai màu ra màu mới', 'en.be_tomau': 'Nghe lời tô màu (tiếng Anh)' });
  const T = (tr, s, x = '') => `<g transform="${tr}" ${x}>${s}</g>`, cap = s => s[0].toUpperCase() + s.slice(1), low = s => s[0].toLowerCase() + s.slice(1);
  const S7 = S.replace('"3"', '"7"'), S5 = S.replace('"3"', '"5"');
  // tên màu: [màu vẽ, tên tiếng Việt]
  const C = {
    red: ['#f43f42', 'đỏ'], yellow: ['#ffd621', 'vàng'], blue: ['#2f80f2', 'xanh dương'], green: ['#45b83f', 'xanh lá'], orange: ['#ff8c1f', 'cam'], purple: ['#9147d9', 'tím'],
    pink: ['#ff94c8', 'hồng'], white: ['#ffffff', 'trắng'], black: ['#38323f', 'đen'], grey: ['#9c9ca6', 'xám'],
  };
  // chạy một hoạt cảnh ms mili giây, f(t) với t từ 0 đến 1; thoát trò là dừng
  const tween = (c, ms, f) => c.guard(new Promise(done => {
    if (G.MUTE) ms = Math.min(ms, 60);
    const t0 = performance.now(), step = () => { const t = Math.min(1, (performance.now() - t0) / ms); f(t); if (t < 1 && c.alive()) requestAnimationFrame(step); else done(); };
    step();
  }));
  const ease = t => (t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  // phòng vẽ: tường chấm bi, mặt bàn gỗ
  const studio = (wall, dot) => `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="${wall}"/><g fill="${dot}">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i % 12) * 112 + (Math.floor(i / 12) % 2) * 56 + 20}" cy="${Math.floor(i / 12) * 120 + 60}" r="13"/>`).join('')}</g><path d="M0 610h1280v190H0z" fill="#e8b276"/><path d="M0 610h1280" stroke="${K}" stroke-width="6"/><path d="M0 672h1280M0 738h1280" stroke="#d49a5c" stroke-width="5"/></svg>`;

  // ---------- trộn màu
  const splat = f => p('M50 13C58 2 70 8 69 21C74 26 88 16 93 27C97 39 82 41 83 50C85 58 97 62 92 73C86 83 75 73 68 78C63 84 68 96 55 96C43 96 47 83 39 80C30 78 24 90 13 82C5 73 18 66 18 57C17 48 3 46 6 34C11 23 24 32 31 27C38 22 41 20 50 13Z', f) + el(38, 40, 9, 5.5, '#fff', 'opacity=".6" transform="rotate(-35 38 40)"') + el(8, 13, 5, 5, f) + el(93, 91, 4.5, 4.5, f);
  const drop = f => p('M50 10Q82 48 80 66q-3 24-30 24T20 66Q18 48 50 10z', f) + el(36, 64, 5, 10, '#fff', 'opacity=".6" transform="rotate(12 36 64)"');
  const octopus = p('M22 58Q2 66 8 82q8 6 10-6q8 2 10-8M78 58q20 8 14 24q-8 6-10-6q-8 2-10-8M32 66q-8 18 0 28q10 0 7-10q8-2 8-14M68 66q8 18 0 28q-10 0-7-10q-8-2-8-14', C.purple[0]) + p('M18 46Q18 8 50 8t32 38q0 16-8 24q-6 6-12 0q-6 6-12 0q-6 6-12 0q-6 6-12 0q-8-8-8-24z', C.purple[0]) + el(38, 40, 8, 9.5, '#fff', '') + el(62, 40, 8, 9.5, '#fff', '') + el(39, 42, 4.5, 5.5, K, '') + el(61, 42, 4.5, 5.5, K, '') + p('M42 56q8 8 16 0', '#ff7f8f') + el(26, 54, 4.5, 3, '#ff9fd2', '') + el(74, 54, 4.5, 3, '#ff9fd2', '');
  // hai màu gốc, mức, bạn nhỏ nhảy ra khỏi tô
  const X = {
    orange: ['red', 'yellow', 0, A.fish.replace(/#ff9f5a/g, C.orange[0])], purple: ['red', 'blue', 0, octopus], green: ['blue', 'yellow', 0, A.frog.replace(/#6cc94f/g, C.green[0])],
    pink: ['red', 'white', 1, A.pig.replace(/#ffb3c6/g, '#ff9fce').replace(/#ff8fab/g, '#ff7dbb')], grey: ['black', 'white', 2, A.elephant.replace(/#b7c9de/g, '#a9a9b3').replace(/#9fb4cc/g, '#8f8f9b')],
  };
  const pot = f => p('M20 34Q18 2 50 2T80 34', 'none', S.replace(K, '#7d879c').replace('"3"', '"4"')) + p('M16 28v52q0 13 34 13t34-13V28z', '#c3cee2') + p('M16 80q0 13 34 13t34-13v-8q-4 11-34 11t-34-11z', '#9aa8c4') +
    `<g data-p="in">${p('M16 28v16q2 9 8 9q7 0 7-8q0-4 4-4q4 0 4 5v17q0 9 8 9t8-9V52q0-5 4-5q5 0 5 5v4q0 7 6 7q14-2 14-35z', f)}</g>` + el(50, 28, 34, 11, '#eef2fa') + el(50, 29, 28, 7.5, '#6f7890') + `<g data-p="in">${el(50, 29, 28, 7.5, f)}${el(40, 27, 7, 2, '#fff', 'opacity=".55"')}</g>`;
  // tô thuỷ tinh: nửa elip tâm (260,70); y là mặt nước sơn
  const hw = y => 235 * Math.sqrt(Math.max(0, 1 - ((y - 70) / 240) ** 2)), body = y => { const w = hw(y); return `M${260 - w} ${y}A${w} ${w * .17} 0 0 0 ${260 + w} ${y}A235 240 0 0 1 ${260 - w} ${y}z`; };
  const top = y => { const w = hw(y); return `M${260 - w} ${y}a${w} ${w * .17} 0 1 0 ${2 * w} 0a${w} ${w * .17} 0 1 0 ${-2 * w} 0z`; };
  const Y0 = 309, Y1 = 212, Y2 = 128;
  const wave = (y, f) => `<path d="M-260 ${y}${'q32.5 -44 65 0t65 0'.repeat(8)}" fill="none" stroke="${f}" stroke-width="21"/>`;
  const bowl = (a, b, m, full, uid) => `<svg viewBox="0 0 520 340" style="width:100%;height:100%;display:block;overflow:visible"><defs><clipPath id="${uid}"><path d="${body(Y2)}${top(Y2)}"/></clipPath></defs>
${el(260, 316, 92, 15, '#a9c6e8', S5)}<path d="M25 70A235 240 0 0 0 495 70z" fill="#dcecff" opacity=".85"/>${el(260, 70, 235, 40, '#eef7ff', S5)}
<path data-b="t" d="${full ? top(Y2) : ''}" fill="${full ? m : a}" stroke="${K}" stroke-width="3"/><path data-b="tl" d="${full ? top(Y2) : ''}" fill="#fff" opacity=".28"/>
<g data-b="mid"></g><path data-b="f2" d="${full ? body(Y2) : ''}" fill="${full ? m : b}"/><path data-b="f1" d="${full ? '' : body(Y0)}" fill="${a}" opacity="0"/>
<g clip-path="url(#${uid})"><g data-b="mix" style="opacity:0"><rect width="520" height="340" fill="${b}"/>${[0, 1].map(o => `<g data-b="wv${o}">${[146, 190, 234, 278, 322].filter((y, i) => i % 2 === o).map(y => wave(y, a)).join('')}</g>`).join('')}</g><rect data-b="new" width="520" height="340" fill="${m}" style="opacity:0"/><path data-b="nl" d="${top(Y2)}" fill="#fff" style="opacity:0"/></g>
<path d="M25 70A235 240 0 0 0 495 70" fill="none" ${S7}/><path d="M25 70A235 40 0 0 0 495 70" fill="none" ${S7}/><path d="M62 130Q82 210 140 256" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".75"/><g data-b="fr"></g></svg>`;
  const spoon = p('M-9-250q9-12 18 0L8 24h-16z', '#d99a55', S5) + el(0, 48, 30, 38, '#d99a55', S5);
  const both = k => `${X[k][0]} and ${X[k][1]}`, MAKE = k => EN(`${cap(both(k))} make...`), WHAT = EN('What colour is it?'), POUR = EN('Pour the paint!');
  const toldMix = k => [EN(`${cap(both(k))} make ${k}!`), `${cap(C[X[k][0]][1])} trộn với ${C[X[k][1]][1]} thành màu ${C[k][1]}!`];
  const SOURCES = [...new Set(Object.values(X).flatMap(x => [x[0], x[1]]))];
  let uid = 0;
  game({
    id: 'be_mix', zone: 'play', title: 'Trộn Màu Vẽ', icon: '🎨', skill: 'kh.be_tronmau', color: '#ffe0b0', rounds: 3, items: Object.fromEntries(Object.keys(X).map(k => [k, { lv: X[k][2] }])),
    tile: T('translate(0 -2) scale(.46)', drop(C.red[0])) + T('translate(54 -2) scale(.46)', drop(C.yellow[0])) + T('translate(12 34) scale(.76 .68)', splat(C.orange[0])),
    bg: studio('#e6efff', '#d3e2fd'),
    css: `.AX{position:relative;width:1000px;height:650px;flex:none}.AX-p{position:absolute;top:14px;width:230px;height:230px;padding:0;background:none;z-index:3;transition:transform .45s ease-in-out,opacity .4s}.AX-p.l{left:50px}.AX-p.r{right:50px}.AX-p>svg{width:230px;height:230px}
.AX-p.call>svg{animation:AX-c .8s ease-in-out infinite}.AX-p.l.pour{transform:translate(245px,-12px) rotate(106deg)}.AX-p.r.pour{transform:translate(-245px,-12px) rotate(-106deg)}.AX-p.void{opacity:.55}.AX-p.void [data-p=in]{display:none}.AX-p.off{opacity:0!important;pointer-events:none}
.AX-plus{position:absolute;left:440px;top:66px;width:120px;text-align:center;font-size:130px;font-weight:900;line-height:1;transition:opacity .3s}
.AX-b{position:absolute;left:240px;top:300px;width:520px;height:340px;z-index:2;transform-origin:50% 0;transition:transform .55s ease-in-out}.AX-b.up{transform:translateY(-312px) scale(.86)}
.AX [data-b=wv0]{animation:AX-w .8s linear infinite}.AX [data-b=wv1]{animation:AX-w 1.100s linear infinite reverse}.AX-shelf{position:absolute;left:300px;top:266px;width:400px;height:26px;box-sizing:border-box;background:#d99a55;border:5px solid ${K};border-radius:12px;opacity:0;transition:opacity .4s;z-index:1}.AX-shelf.on{opacity:1}.AX-stir{animation:AX-s .8s ease-in-out infinite alternate}
.AX-row{position:absolute;left:0;right:0;bottom:12px}.AX-row{gap:26px}.AX-row .BK-c{width:240px;height:280px}.AX-row .BK-c>svg{width:196px;height:196px}
.AX-pal{animation:AX-j 1.100s cubic-bezier(.3,1.500,.6,1) backwards}.AX-dr{animation:AX-d .8s ease-out forwards}
@keyframes AX-c{50%{transform:translateY(-16px) rotate(-4deg)}}@keyframes AX-w{to{transform:translateX(130px)}}@keyframes AX-s{from{transform:translate(-105px,0) rotate(-14deg)}to{transform:translate(105px,0) rotate(14deg)}}
@keyframes AX-j{from{transform:translateY(300px) scale(.5)}}@keyframes AX-d{from{transform:translate(0,0)}to{transform:var(--to);opacity:0}}`,
    hello: 'Teddy muốn pha màu mới. Con chạm vào hũ màu để rót ra trộn nhé.', end: [EN('What beautiful colours!'), 'Bean pha màu giỏi quá!'],
    ask: k => [MAKE(k)], label: k => `${cap(C[X[k][0]][1])} với ${C[X[k][1]][1]} thành ${C[k][1]}`, told: toldMix, wrong: j => [EN(`That's ${j}.`), `Màu ${C[j][1]}.`], lines: [WHAT, POUR, ...SOURCES.map(s => EN(cap(s) + '!'))],
    card: k => {
      const o = G.shuffle(['orange', 'purple', 'green'].filter(x => x !== k))[0], d = x => svg(drop(C[x][0]), 110), sign = t => `<div style="font-size:80px;font-weight:900;line-height:1">${t}</div>`;
      return { ask: [WHAT], show: `<div style="display:flex;align-items:center;justify-content:center;gap:14px">${d(X[k][0])}${sign('+')}${d(X[k][1])}${sign('=')}<div style="width:300px;height:196px">${bowl('', '', C[k][0], true, 'axc' + ++uid)}</div></div>`,
        opts: [{ html: svg(splat(C[k][0]), 150), ok: true }, { html: svg(splat(C[o][0]), 150) }], why: toldMix(k), brief: toldMix(k) };
    },
    play: async (c, k, lv) => {
      const src = X[k].slice(0, 2);                                    // trái, phải theo đúng câu nói
      const [ca, cb, cm] = [C[src[0]][0], C[src[1]][0], C[k][0]], box = G.el('div', 'AX'); c.main.appendChild(box);
      const pots = src.map((s, i) => { const b = G.el('button', 'AX-p ' + 'lr'[i], svg(pot(C[s][0]))); b.setAttribute('aria-label', s); b.v = s; b.i = i; box.appendChild(b); return b; });
      const plus = G.el('div', 'AX-plus', '+'), bw = G.el('div', 'AX-b'), shelf = G.el('div', 'AX-shelf'); box.append(plus, shelf, bw);
      const q = n => bw.querySelector(`[data-b=${n}]`);
      let busy = true, n = 0, quiet = 0, done, fail; const all = new Promise((r, j) => { done = r; fail = j; });
      const open = () => { busy = false; quiet = 0; pots.forEach(b => { if (!b.used) b.dataset.count = 1; }); }, shut = () => { busy = true; pots.forEach(b => { delete b.dataset.count; b.classList.remove('call'); }); };
      const pour = async b => {
        shut(); b.used = 1; n++; plus.style.opacity = 0;
        const f = C[b.v][0], y0 = n === 1 ? Y0 : Y1, y1 = n === 1 ? Y1 : Y2, sx = b.i ? 320 : 200;
        if (n === 1) bw.innerHTML = bowl(f, b.i ? ca : cb, cm, false, 'axb' + ++uid);
        b.classList.add('pour'); G.sfx('tap'); const talk = c.say(EN(cap(b.v) + '!')); talk.catch(() => {});
        await c.nap(430); noise(1.1, 700, .12);
        const mid = q('mid'), fill = q(n === 1 ? 'f1' : 'f2'); fill.setAttribute('opacity', 1); q('t').setAttribute('fill', f);
        const stream = (a, z) => { mid.innerHTML = `<path d="M${sx - 15} ${a}q15-12 30 0L${sx + 12} ${z}q-12 9-24 0z" fill="${f}" stroke="${K}" stroke-width="4"/>`; };
        await tween(c, 180, t => stream(-88, -88 + (y0 + 88) * t));
        await tween(c, 1000, t => { const y = y0 + (y1 - y0) * ease(t); fill.setAttribute('d', body(y)); q('t').setAttribute('d', top(y)); q('tl').setAttribute('d', top(y)); stream(-88, y + 6); });
        await tween(c, 180, t => stream(-88 + (y1 + 88) * t, y1 + 6)); mid.innerHTML = '';
        b.classList.remove('pour'); b.classList.add('void'); G.sfx('pop'); await c.nap(420); await talk;
      };
      bw.innerHTML = bowl(ca, cb, cm, false, 'axb' + ++uid); q('f1').setAttribute('d', '');
      pots.forEach(b => { b.onpointerup = b.onclick = async () => { if (busy || b.used) return; try { await pour(b); if (n === 2) done(); else open(); } catch (e) { fail(e); } }; });
      c.lock([c.ear], false); c.ear.onclick = async () => { if (busy) return; shut(); try { await c.say([MAKE(k), POUR]); open(); } catch (e) { fail(e); } };
      const nudge = setInterval(() => { if (!box.isConnected || n === 2) return clearInterval(nudge); if (!busy && ++quiet > 2) (pots.find(b => !b.used) || pots[0]).classList.add('call'); }, 1000);
      await c.say([MAKE(k), POUR]); open(); await c.guard(all); clearInterval(nudge); c.ear.onclick = null; c.lock([c.ear], true);
      // khuấy: hai màu quyện vào nhau rồi hiện màu mới
      pots.forEach(b => b.classList.add('off'));
      q('mid').innerHTML = T('translate(260 150)', `<g class="AX-stir">${spoon}</g>`); q('mix').style.opacity = 1; noise(1.6, 420, .1);
      q('t').setAttribute('fill', cb); await c.nap(900);
      await tween(c, 1500, t => { q('new').style.opacity = ease(t); q('nl').style.opacity = .28 * t; }); q('mid').innerHTML = q('mix').innerHTML = ''; q('t').setAttribute('fill', cm); G.sfx('star'); await c.nap(250);
      pots.forEach(b => b.remove()); bw.classList.add('up'); shelf.classList.add('on'); await c.nap(500);
      const pool = Object.keys(X).filter(x => X[x][2] <= lv && x !== k), row = G.el('div', 'BK-row AX-row'); box.appendChild(row);
      const btns = G.shuffle([k, ...G.shuffle(pool).slice(0, lv ? 2 : 1)]).map((j, i) => { const b = G.el('button', 'BK-c', svg(splat(C[j][0]))); b._k = j; b.setAttribute('aria-label', j); b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b; });
      const first = await c.choose(k, btns, [WHAT]);
      row.remove(); bw.classList.remove('up'); shelf.classList.remove('on'); await c.nap(520);
      // bạn nhỏ cùng màu nhảy ra khỏi tô
      q('mid').innerHTML = T('translate(130 -128) scale(2.6)', `<g class="AX-pal">${X[k][3]}</g>`); G.sfx('win');
      q('fr').innerHTML = [-2, -1, 0, 1, 2].map(i => `<g class="AX-dr" style="--to:translate(${i * 105}px,${-150 + Math.abs(i) * 45}px)">${el(260 + i * 60, 90, 15, 15, cm, S5)}</g>`).join('') + `<text x="260" y="238" text-anchor="middle" font-size="84" font-weight="900" fill="#fff" stroke="${K}" stroke-width="14" stroke-linejoin="round" paint-order="stroke" font-family="'Baloo 2',Arial">${k}</text>`;
      await c.nap(700); await c.say(toldMix(k)); await c.nap(400);
      return first;
    },
  });

  // ---------- tô màu theo lời. Tranh khung 720x640; mỗi tranh ba phần, mỗi phần một màu; r(phần) là chỗ đặt phần đó
  const oval = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 1 ${2 * a} 0a${a} ${b} 0 1 1 ${-2 * a} 0z`;
  const bloom = (cx, cy, n, R, r) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2 + Math.PI / n, x = (cx + R * Math.cos(a)).toFixed(1), y = (cy + R * Math.sin(a)).toFixed(1); return i ? `A${r} ${r} 0 1 1 ${x} ${y}` : `M${x} ${y}`; }).join('') + 'z';
  const face = (x, y, s = 1) => T(`translate(${x} ${y}) scale(${s})`, el(-17, 0, 6, 7.5, K, '') + el(17, 0, 6, 7.5, K, '') + el(-15, -2.5, 2, 2, '#fff', '') + el(19, -2.5, 2, 2, '#fff', '') + p('M-10 13q10 12 20 0', '#ff7f8f', S.replace('"3"', '"4"')) + el(-31, 12, 6, 4, '#ffa9bd', '') + el(31, 12, 6, 4, '#ffa9bd', ''));
  const ln = (d, x = S5) => p(d, 'none', x), a_ = (n, s) => `<g data-a="${n}">${s}</g>`, show = s => `<g data-a="show">${s}</g>`;
  const sky = (f, g, y) => `<path d="M0 0h720v640H0z" fill="${f}"/><path d="M0 ${y}q180-34 360-8t360-8v${660 - y}H0z" fill="${g}"/>`, puff = (x, y, s) => T(`translate(${x} ${y}) scale(${s})`, '<path d="M0 0q-22-2-20-24q4-22 28-18q10-28 40-22q24 4 26 26q28-4 30 20q0 18-22 18z" fill="#fff"/>');
  const P = {
    house: { lv: 0, vi: 'ngôi nhà', fin: [EN('Knock, knock! Hello, Teddy!'), 'Teddy ra mở cửa kìa!'],
      parts: { sun: ['yellow', 'the sun', 'A yellow sun!', 'Mặt trời', oval(128, 126, 74, 74), [36, 34, 184, 184]], roof: ['red', 'the roof', 'A red roof!', 'Mái nhà', 'M216 336L450 128L684 336z', [310, 150, 280, 180]], door: ['blue', 'the door', 'A blue door!', 'Cánh cửa', 'M382 590V452q0-46 68-46t68 46v138z', [375, 395, 150, 195]] },
      bg: sky('#bfe9ff', '#9be07f', 560) + puff(290, 90, 1),
      draw: r => a_('spin', [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M128 34V14" ${S.replace('"3"', '"9"')} transform="rotate(${a} 128 126)"/>`).join('')) + r('sun') + face(128, 122, 1.15) +
        a_('smoke', [[572, 120, 20], [590, 78, 26], [616, 34, 32]].map(q => el(...q, q[2], '#fff', S5)).join('')) + p('M546 240V154h56v130z', '#efe6da', S7) + p('M254 330h392v260H254z', '#fff6e2', S7) + r('roof') +
        p('M384 588V452q0-46 66-46t66 46v136z', '#7a4b2c', '') + `<g data-a="peek">${T('translate(398 452) scale(1.14)', A.teddy)}</g>` + `<g data-a="door">${r('door')}${el(500, 508, 8, 8, '#fff', S5)}</g>` +
        [[284, 418], [556, 418]].map(([x, y]) => p(`M${x} ${y}h66v72h-66z`, '#fff', S5) + ln(`M${x + 33} ${y}v72M${x} ${y + 36}h66`)).join('') + ln('M20 594H700', S7) },
    flower: { lv: 0, vi: 'chậu hoa', fin: [EN('Buzz, buzz! Hello, little bee!'), 'Ong bay đến thăm hoa kìa!'],
      parts: { flower: ['pink', 'the flower', 'A pink flower!', 'Bông hoa', bloom(360, 176, 6, 88, 52), [215, 25, 290, 290]], leaves: ['green', 'the leaves', 'Green leaves!', 'Lá cây', 'M348 300h24v190h-24zM360 462Q220 470 172 346Q330 338 360 462zM360 462Q390 338 548 346Q500 470 360 462z', [180, 332, 360, 131]], pot: ['blue', 'the pot', 'A blue pot!', 'Chậu hoa', 'M244 480h232v46h-20l-20 92H284l-20-92h-20z', [244, 480, 232, 140]] },
      bg: sky('#fff1c9', '#b6e58f', 560) + puff(70, 130, .9) + puff(560, 100, .9),
      draw: r => a_('sway', r('leaves') + r('flower') + el(360, 176, 58, 58, '#fff3b8', S5) + face(360, 172, 1.25)) + r('pot') + ln('M264 526h192') + ln('M60 621H660', S7) + show(a_('bee', T('translate(480 60) scale(1.25)', A.bee))) },
    icecream: { lv: 0, vi: 'cây kem', fin: [EN('Yum, yum! Ice cream!'), 'Kem ngon quá!'],
      parts: { cherry: ['red', 'the cherry', 'A red cherry!', 'Quả anh đào', oval(360, 122, 64, 62), [285, 42, 150, 142]], cream: ['blue', 'the ice cream', 'Blue ice cream!', 'Kem', 'M214 352Q196 178 360 172Q524 178 506 352q0 34-26 34t-28-24q-4 58-34 58t-32-52q-4 32-26 32t-28-32q-6 34-32 34t-30-38q-6 22-26 22t-30-34z', [205, 199, 310, 180]], cone: ['yellow', 'the cone', 'A yellow cone!', 'Bánh ốc quế', 'M240 352H480L374 610q-14 22-28 0z', [270, 430, 180, 190]] },
      bg: '<path d="M0 0h720v640H0z" fill="#ffe0ee"/>' + Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 137) % 720}" cy="${(i * 211) % 640}" r="12" fill="${['#fff', '#ffc9df', '#fff0b8'][i % 3]}"/>`).join(''),
      draw: r => show(a_('fall', Array.from({ length: 22 }, (_, i) => `<rect x="${(i * 97) % 690 + 10}" y="${(i * 157) % 600}" width="11" height="32" rx="5" fill="${['#ff5a7a', '#ffd23f', '#6cc94f', '#fff', '#a566e8'][i % 5]}" ${S} transform="rotate(${i * 47} ${(i * 97) % 690 + 15} ${(i * 157) % 600 + 16})"/>`).join(''))) + a_('wob', r('cone') + ln('M300 350L406 540M362 350L428 484M420 350L314 540M358 350L288 476') + r('cream') + r('cherry') + ln('M362 62q4-34 38-44') + el(338, 100, 9, 15, '#fff', 'opacity=".85" transform="rotate(24 338 100)"') + face(360, 268, 1.7)) },
    fish: { lv: 1, vi: 'con cá', fin: [EN('Swim, little fish, swim!'), 'Cá bơi rồi kìa!'],
      parts: { fish: ['orange', 'the fish', 'An orange fish!', 'Con cá', oval(330, 210, 186, 122) + 'M486 210L640 96Q604 210 640 326zM250 110Q320 6 440 46L420 130zM300 320L410 300L420 360Q350 396 300 320z', [140, 80, 480, 260]], shell: ['purple', 'the shell', 'A purple shell!', 'Vỏ sò', 'M508 596L442 506q-12-18 8-26q10-32 42-30q24-32 56-18q32-14 56 18q32-2 42 30q20 8 8 26l-66 90z', [430, 420, 236, 180]], weed: ['green', 'the seaweed', 'Green seaweed!', 'Rong biển', 'M76 602Q36 540 78 490T84 380Q146 440 116 500T126 602zM140 602Q106 520 152 462T160 352Q222 420 188 490T192 602zM206 602Q190 560 220 526T236 446Q284 500 256 546T252 602z', [55, 362, 230, 240]] },
      bg: '<path d="M0 0h720v640H0z" fill="#8fd9ff"/><path d="M0 560q180-30 360 0t360-6v90H0z" fill="#ffe0a0"/>' + ln('M40 50q30-24 60 0t60 0t60 0M430 40q30-24 60 0t60 0', S7.replace(K, '#d5f2ff')),
      draw: r => a_('weed', r('weed')) + r('shell') + ln('M548 592L474 474M548 592L516 446M548 592V436M548 592L580 446M548 592L622 474') + ln('M20 606H700', S7) +
        a_('swim', r('fish') + el(218, 180, 28, 31, '#fff', S5) + el(212, 184, 14, 17, K, '') + el(207, 177, 5, 5, '#fff', '') + ln('M158 246q30 22 56 6') + ln('M290 118q50 92 0 184M368 160q22 24 0 48M420 176q22 24 0 48M368 224q22 24 0 48') + el(250, 236, 13, 8, '#ffa9bd', '')) + show(a_('bub', [[70, 190, 18], [104, 130, 12], [60, 80, 24], [640, 400, 16], [670, 340, 22], [380, 430, 18], [360, 380, 12]].map(q => el(...q, q[2], '#e9f8ff', S5)).join(''))) },
    butterfly: { lv: 1, vi: 'con bướm', fin: [EN('Fly, butterfly, fly!'), 'Bướm bay lên rồi!'],
      parts: { wings: ['purple', 'the wings', 'Purple wings!', 'Đôi cánh', 'M360 200Q300 20 140 44Q66 160 236 236Q160 262 206 348Q300 392 360 240zM360 200Q420 20 580 44Q654 160 484 236Q560 262 514 348Q420 392 360 240z', [120, 40, 480, 320]], shroom: ['red', 'the mushroom', 'A red mushroom!', 'Cây nấm', 'M432 528Q428 402 545 402T658 528q0 14-14 14H446q-14 0-14-14z', [425, 396, 240, 215]], grass: ['green', 'the grass', 'Green grass!', 'Bãi cỏ', 'M-20 665V570L-4 512L26 560L40 494L62 556L92 476L124 552L158 486L186 554L218 470L250 552L284 492L312 558L342 500L370 566L404 520L430 580L470 556L510 586L550 560L590 586L630 556L666 584L690 536L712 584L740 540V665z', [20, 478, 380, 150]] },
      bg: sky('#cdeeff', '#c9ef9d', 520) + puff(20, 120, .8) + puff(590, 420, .8),
      draw: r => r('grass') + p('M506 536h78q-6 40 8 82H498q14-42 8-82z', '#fff6e2', S7) + r('shroom') + [[496, 480, 20], [552, 444, 17], [604, 492, 20], [546, 512, 12]].map(q => el(...q, q[2] * .85, '#fff', S5)).join('') + face(545, 574, .75) +
        a_('fly', a_('flap', r('wings') + [[206, 116, 32], [514, 116, 32], [262, 296, 20], [458, 296, 20]].map(q => el(...q, q[2], '#fff6c9', S5)).join('')) + ln('M344 118Q330 60 292 52M376 118Q390 60 428 52') + el(290, 52, 9, 9, K, '') + el(430, 52, 9, 9, K, '') + p('M336 160q0-34 24-34t24 34v130q-4 50-24 62q-20-12-24-62z', '#a06a3c', S7) + ln('M338 222h44M338 262h44M340 302h40') + el(360, 148, 40, 36, '#d9a06c', S7) + face(360, 144, .9)) },
    car: { lv: 1, vi: 'chiếc xe', fin: [EN('Beep, beep! Go, car, go!'), 'Xe chạy rồi kìa!'],
      parts: { car: ['red', 'the car', 'A red car!', 'Xe hơi', 'M112 540V452q0-34 44-42l74-14q46-104 104-104h150q58 0 98 104l54 14q44 10 44 52v78z', [115, 300, 560, 240]], balloon: ['yellow', 'the balloon', 'A yellow balloon!', 'Bóng bay', 'M140 36q76 0 76 82q0 58-66 88l12 20h-44l12-20Q64 176 64 118q0-82 76-82z', [55, 30, 175, 200]], tree: ['green', 'the tree', 'A green tree!', 'Cái cây', bloom(540, 138, 7, 80, 40), [420, 25, 240, 235]] },
      bg: sky('#bfe9ff', '#a7e58a', 500) + '<path d="M0 560h720v80H0z" fill="#b9b6c6"/>' + puff(280, 90, .9),
      draw: r => p('M518 230h44l12 330h-68z', '#e9d3b8', S7) + r('tree') + a_('drive', ln('M140 226q-34 90 4 190') + r('balloon') + el(114, 90, 10, 18, '#fff', 'opacity=".85" transform="rotate(20 114 90)"') + r('car') +
        p('M276 396q30-70 66-70h54v70zM428 326h50q34 4 56 70H428z', '#dff3ff', S5) + T('translate(442 318) scale(.8)', A.teddy) + p('M428 326h50q34 4 56 70H428z', 'none', S5) + ln('M412 410v106M438 440h34') + el(648, 462, 16, 22, '#fff', S5) + p('M88 510h34v30H88zM656 510h34v30h-34z', '#d5d9e4', S5) +
        [240, 556].map(x => el(x, 548, 54, 54, '#5a5468', S7) + el(x, 548, 26, 26, '#fff', S5) + `<g data-a="wheel"><circle cx="${x}" cy="548" r="26" fill="none"/>${ln(`M${x - 24} 548h48M${x} 524v48`)}</g>`).join('')) + ln('M10 606H710', S7) },
    boat: { lv: 2, vi: 'chiếc thuyền', fin: [EN('Sail away, little boat!'), 'Thuyền ra khơi rồi!'],
      parts: { sail: ['yellow', 'the sail', 'A yellow sail!', 'Cánh buồm', 'M382 62Q560 170 574 316H382zM344 116Q230 200 206 316H344z', [205, 60, 365, 262]], boat: ['red', 'the boat', 'A red boat!', 'Chiếc thuyền', 'M136 356H604q-10 130-96 190H232q-80-50-96-190z', [135, 350, 470, 134]], sea: ['blue', 'the sea', 'The sea is blue!', 'Biển', 'M-20 665V520Q30 478 78 520T148 520T218 520T288 520T358 520T428 520T498 520T568 520T638 520T740 520V665z', [10, 499, 700, 133]] },
      bg: '<path d="M0 0h720v640H0z" fill="#cdeeff"/>' + el(620, 100, 52, 52, '#ffe27a', '') + puff(60, 130, 1) + puff(560, 260, .7),
      draw: r => a_('rock', p('M356 34h14v322h-14z', '#e9d3b8', S5) + p('M370 34l58 20l-58 20z', '#fff', S5) + r('sail') + r('boat') + ln('M152 392H590') + [260, 370, 480].map(x => el(x, 432, 24, 24, '#dff3ff', S5)).join('') + T('translate(337 398) scale(.66)', A.teddy)) + show(a_('jump', T('translate(28 380) scale(1.2)', A.fish))) + r('sea') + ln('M60 580q20-20 40 0t40 0M300 590q20-20 40 0t40 0M540 580q20-20 40 0t40 0', S7.replace(K, '#fff')) },
    rocket: { lv: 2, vi: 'tên lửa', fin: [EN('Three, two, one, blast off!'), 'Tên lửa bay lên rồi!'],
      parts: { rocket: ['red', 'the rocket', 'A red rocket!', 'Tên lửa', 'M360 40Q466 150 452 380L520 470V540L436 496H284L200 540V470L268 380Q254 150 360 40z', [235, 60, 250, 460]], moon: ['yellow', 'the moon', 'A yellow moon!', 'Mặt trăng', 'M150 36A98 98 0 1 0 214 196A84 84 0 0 1 150 36z', [35, 35, 185, 200]], planet: ['green', 'the planet', 'A green planet!', 'Hành tinh', oval(604, 230, 74, 74), [505, 140, 200, 180]] },
      bg: '<path d="M0 0h720v640H0z" fill="#5a6bc4"/><path d="M0 590q180-30 360 0t360-6v60H0z" fill="#a99fd6"/>',
      draw: r => [[270, 60], [470, 80], [590, 440], [90, 380], [150, 500], [660, 60]].map(([x, y]) => p(`M${x} ${y - 20}l6 13l14 2l-10 10l3 14l-13-7l-13 7l3-14l-10-10l14-2z`, '#fff', S)).join('') + r('moon') + face(88, 138, .62) + r('planet') + T('translate(604 250) rotate(-12)', ln('M-70-16Q-108-6-106 6Q-98 28 0 28Q98 28 106 6Q108-6 70-16', S7)) + face(604, 210, .85) + ln('M20 600H700', S7) +
        a_('launch', show(a_('fire', p('M300 496Q290 580 360 636Q430 580 420 496z', '#ff9428', S7) + p('M328 496Q326 560 360 592Q394 560 392 496z', '#ffe27a', ''))) + r('rocket') + el(360, 236, 58, 58, '#dff3ff', S7) + T('translate(316 194) scale(.88)', A.teddy) + ln('M282 392H438M320 430v40M360 430v40M400 430v40')) },
  };
  // o.done: các phần đã tô, o.id: tiền tố cho clipPath
  const picture = (k, style, o = {}) => {
    const x = P[k], id = 'atp' + ++uid, r = n => { const [col, , , , d] = x.parts[n], f = (o.done || []).includes(n) ? C[col][0] : '#fff';
      return `<g data-r="${n}"><path data-o="1" d="${d}" fill="${K}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/><path data-f="1" d="${d}" fill="${f}"/><clipPath id="${id}${n}"><path d="${d}"/></clipPath><g clip-path="url(#${id}${n})"><path data-s="1" d="" fill="none" stroke="${C[col][0]}" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; };
    return `<svg viewBox="0 0 720 640" style="display:block;${style}"><g data-a="bg" style="opacity:${o.bg ? 1 : 0}">${x.bg}</g>${x.draw(r).replace(/data-a="show"/g, 'data-a="show" style="opacity:0"')}</svg>`;
  };
  // bút sáp nằm ngang, đầu nhọn quay trái, khung 240x130
  const crayonIn = f => p('M52 38L12 58q-8 7 0 14l40 20z', f, S5) + p('M52 30h166q12 0 12 12v46q0 12-12 12H52z', f, S5) + p('M74 30h16v70H74zM196 30h14v70h-14z', K, '') + ln('M106 65q12-18 24 0t24 0t24 0', S5) + ln('M58 42H66M100 42H186', S5.replace(K, '#fff').replace('/>', '') + ' opacity=".6"');
  const crayon = (f, w) => `<svg viewBox="0 0 240 130" style="width:${w}px;height:${Math.round(w * 13 / 24)}px;display:block;overflow:visible">${crayonIn(f)}</svg>`;
  const parts = Object.values(P).flatMap(x => Object.values(x.parts)), paint = x => EN(`Paint ${x[1]} ${x[0]}!`), where = x => EN(`${x[1] === 'the leaves' || x[1] === 'the wings' ? 'Where are' : 'Where is'} ${x[1]}?`), partNo = x => [EN(`${x[1] === 'the leaves' || x[1] === 'the wings' ? 'Those are' : "That's"} ${x[1]}.`), x[3] + '.'];
  const colNo = j => [EN(`That's ${j}.`), `Màu ${C[j][1]}.`];
  game({
    id: 'be_paint', zone: 'play', title: 'Tô Màu Theo Lời', icon: '🖍️', skill: 'en.be_tomau', color: '#d5ecc2', rounds: 3, rest: 900, items: Object.fromEntries(Object.keys(P).map(k => [k, { lv: P[k].lv }])),
    tile: p('M8 8h84v74H8z', '#fffdf6') + T('translate(12 11) scale(.106)', P.house.draw(n => `<path d="${P.house.parts[n][4]}" fill="${C[P.house.parts[n][0]][0]}" ${S.replace('"3"', '"20"')}/>`).replace(/<g data-a="peek">.*?<\/g><g data-a="door">/, '<g>')) + T('translate(30 73) rotate(-32) scale(.26)', crayonIn(C.red[0])),
    bg: studio('#fff0d6', '#ffe3b5'),
    css: `.AP{display:flex;gap:22px;align-items:flex-start;width:1000px;height:654px;flex:none;position:relative}.AP-v{position:relative;width:734px;height:654px;background:#fffdf6;border:7px solid ${K};border-radius:30px;box-shadow:0 10px 0 ${K};flex:none;z-index:4}.AP-v.live{overflow:hidden}.AP-v>svg{width:720px;height:640px;overflow:hidden;border-radius:23px}
.AP-v>button{position:absolute;padding:0;background:none!important;border-radius:40px;animation:none!important;transform:none!important}.AP-v>button.glow{animation:AP-ring .9s ease-in-out infinite!important}
.AP-c{display:flex;flex-direction:column;gap:18px}.AP-c .BK-c{width:244px;height:166px;border-radius:36px}.AP-c .BK-c>svg{width:206px;height:112px;transition:opacity .2s}.AP-c .away>svg{opacity:0}.AP-c.wait .BK-c{opacity:.45}
.AP-pen{position:absolute;left:0;top:0;width:210px;height:114px;z-index:9;pointer-events:none;transform-origin:0 50%}.AP-pen svg{overflow:visible}
.AP [data-g] [data-f]{animation:AP-f .9s ease-in-out infinite}.AP [data-g] [data-o]{animation:AP-o .9s ease-in-out infinite}.AP [data-no]{animation:AP-no .5s;transform-box:fill-box;transform-origin:50% 50%}
.AP [data-a]{transform-box:fill-box;transform-origin:50% 50%}.AP [data-a=bg]{transition:opacity .9s}.AP .live [data-a=bg]{opacity:1!important}.AP .live [data-a=show]{opacity:1!important;transition:opacity .3s}
.AP .live [data-a=spin]{animation:AP-spin 6s linear infinite}.AP [data-a=door],.AP [data-a=sway],.AP [data-a=wob],.AP [data-a=rock]{transform-origin:50% 100%}.AP [data-a=door]{transform-origin:0 50%;transition:transform .8s ease-in-out}.AP .live [data-a=door]{transform:skewY(7deg) scaleX(.2)}
.AP [data-a=smoke]{opacity:0}.AP .live [data-a=smoke]{animation:AP-smoke 1.600s ease-out infinite}.AP .live [data-a=peek]{animation:AP-peek .5s ease-in-out infinite alternate}
.AP .live [data-a=sway]{animation:AP-sway .8s ease-in-out infinite alternate}.AP .live [data-a=bee]{animation:AP-bee 2.600s ease-in-out infinite alternate}.AP .live [data-a=wob]{animation:AP-wob .55s ease-in-out infinite alternate}.AP .live [data-a=fall]{animation:AP-fall 1.800s ease-out backwards}
.AP .live [data-a=swim]{animation:AP-swim 4s ease-in-out infinite}.AP .live [data-a=weed]{transform-origin:50% 100%;animation:AP-weed .9s ease-in-out infinite alternate}.AP .live [data-a=bub]{animation:AP-bub 2.400s ease-in infinite}
.AP .live [data-a=flap]{animation:AP-flap .28s ease-in-out infinite alternate}.AP .live [data-a=fly]{animation:AP-fly 3s ease-in-out infinite}.AP .live [data-a=drive]{animation:AP-drive 4s ease-in-out .4s infinite}.AP .live [data-a=wheel]{animation:AP-spin .7s linear infinite}
.AP .live [data-a=rock]{animation:AP-rock 1.100s ease-in-out infinite alternate}.AP .live [data-a=jump]{animation:AP-jump 1.900s ease-in-out infinite}.AP .live [data-a=launch]{animation:AP-launch 4.200s ease-in .3s infinite}.AP .live [data-a=fire]{transform-origin:50% 0;animation:AP-fire .16s linear infinite alternate}
@keyframes AP-ring{50%{box-shadow:0 0 0 9px ${K},inset 0 0 0 200px rgba(43,33,64,.16)}}@keyframes AP-f{50%{fill:#d3d1d6}}@keyframes AP-o{50%{stroke-width:26}}@keyframes AP-no{25%,75%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes AP-spin{to{transform:rotate(360deg)}}@keyframes AP-smoke{from{opacity:.9;transform:translateY(26px) scale(.6)}to{opacity:0;transform:translateY(-24px) scale(1.1)}}@keyframes AP-peek{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes AP-sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}@keyframes AP-bee{0%{transform:translate(180px,-40px)}35%{transform:translate(20px,90px)}70%{transform:translate(60px,10px)}100%{transform:translate(-10px,40px)}}
@keyframes AP-wob{from{transform:scale(1.04,.95) rotate(-2deg)}to{transform:scale(.97,1.02) rotate(2deg)}}@keyframes AP-fall{from{transform:translateY(-640px)}}@keyframes AP-weed{from{transform:skewX(-5deg)}to{transform:skewX(5deg)}}
@keyframes AP-swim{0%,100%{transform:none}25%{transform:translate(-50px,26px) rotate(-6deg)}50%{transform:translate(-74px,-10px) rotate(4deg)}75%{transform:translate(34px,20px) rotate(-3deg)}}@keyframes AP-bub{from{transform:translateY(40px)}to{transform:translateY(-90px)}}
@keyframes AP-flap{to{transform:scaleX(.62)}}@keyframes AP-fly{0%,100%{transform:none}30%{transform:translate(-70px,50px) rotate(-10deg)}65%{transform:translate(50px,8px) rotate(10deg)}}
@keyframes AP-drive{0%{transform:none}8%{transform:translateX(-22px)}42%{transform:translateX(760px)}42.010%{transform:translateX(-760px)}85%,100%{transform:none}}@keyframes AP-rock{from{transform:translateX(-26px) rotate(-5deg)}to{transform:translateX(26px) rotate(5deg)}}
@keyframes AP-jump{0%,100%{transform:translate(-10px,190px) rotate(40deg)}50%{transform:translate(20px,0) rotate(0)}}@keyframes AP-launch{0%,10%{transform:none}14%{transform:translate(5px,3px)}18%{transform:translate(-5px,0)}22%{transform:translate(5px,3px)}58%{transform:translateY(-700px)}58.010%{transform:translateY(700px)}92%,100%{transform:none}}@keyframes AP-fire{to{transform:scale(.86,.8)}}`,
    hello: 'Teddy vẽ tranh rồi mà chưa tô màu. Con nghe Teddy nói, rồi chọn đúng bút nhé.', end: [EN('What pretty pictures!'), 'Bean tô màu đẹp quá!'],
    label: k => `Tô màu ${P[k].vi}`, told: k => P[k].fin,
    lines: [...parts.flatMap(x => [paint(x), where(x), EN(x[2]), ...partNo(x)]), ...[...new Set(parts.map(x => x[0]))].flatMap(colNo)],
    card: k => { const x = G.shuffle(Object.values(P[k].parts))[0], o = G.shuffle(Object.values(P[k].parts).filter(y => y !== x))[0]; return { ask: [paint(x)], show: picture(k, 'width:300px;height:267px;background:#fffdf6;border-radius:18px'), opts: [{ html: crayon(C[x[0]][0], 170), ok: true }, { html: crayon(C[o[0]][0], 170) }], why: [EN(x[2])], brief: [EN(x[2])] }; },
    play: async (c, k, lv) => {
      const x = P[k], names = Object.keys(x.parts), box = G.el('div', 'AP'), view = G.el('div', 'AP-v', picture(k, '')), col = G.el('div', 'AP-c'); box.append(view, col); c.main.appendChild(box);
      const art = view.querySelector('svg'), part = n => art.querySelector(`[data-r=${n}]`);
      const pens = G.shuffle(names.map(n => x.parts[n][0])).map((f, i) => { const b = G.el('button', 'BK-c', crayon(C[f][0], 206)); b._k = f; b.disabled = true; b.setAttribute('aria-label', f); b.style.animationDelay = i * .12 + 's'; col.appendChild(b); return b; });
      // mức 1 trở lên: chạm vào phần được gọi tên trước, rồi mới chọn bút
      const spots = lv > 0 ? names.map(n => { const b = G.el('button'), [l, t, w, h] = x.parts[n][5]; b._k = n; b.disabled = true; b.setAttribute('aria-label', n); b.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; view.appendChild(b); return b; }) : [];
      const scribble = async (n, pen) => {
        const g = part(n), s = g.querySelector('[data-s]'), f = g.querySelector('[data-f]'), hue = x.parts[n][0], b = f.getBBox(), pts = [], gap = 36;
        for (let y = b.y + 8, i = 0; y < b.y + b.height + gap; y += gap, i++) pts.push(i % 2 ? [b.x + b.width - 6, y - 12] : [b.x + 6, y + 12]);
        s.setAttribute('d', 'M' + pts.map(q => q.join(' ')).join('L')); const L = s.getTotalLength(); s.style.strokeDasharray = `${L} ${L + 99}`; s.style.strokeDashoffset = L;
        const o = box.getBoundingClientRect(), z = pen.getBoundingClientRect(), zoom = o.width / 1000 || 1, tip = G.el('div', 'AP-pen', crayon(C[hue][0], 210)), sx = (z.left - o.left) / zoom + 14, sy = (z.top - o.top) / zoom + z.height / zoom / 2;
        const at = (px, py, r) => { tip.style.transform = `translate(${px - 8}px,${py - 57}px) rotate(${r}deg)`; };
        at(sx, sy, 0); box.appendChild(tip); pen.classList.add('away');
        const [ax, ay] = pts[0]; await tween(c, 330, t => { t = ease(t); at(sx + (ax + 7 - sx) * t, sy + (ay + 7 - sy) * t, 38 * t); });
        noise(1.2, 2600, .07);
        await tween(c, 1350, t => { s.style.strokeDashoffset = L * (1 - t); const q = s.getPointAtLength(L * t); at(q.x + 7, q.y + 7, 38 + Math.sin(t * 40) * 4); });
        f.setAttribute('fill', C[hue][0]); s.setAttribute('stroke', '#fff'); s.setAttribute('stroke-width', 7); s.setAttribute('opacity', .2);
        const q = pts[pts.length - 1]; await tween(c, 280, t => at(q[0] + 7 + (sx - q[0] - 7) * t, q[1] + 7 + (sy - q[1] - 7) * t, 38 * (1 - t))); tip.remove(); pen.classList.remove('away');
      };
      let miss = 0;
      await c.nap(450);
      for (const [i, n] of G.shuffle(names).entries()) {
        const w = x.parts[n];
        if (lv && i < names.length - 1) {                               // phần cuối chỉ còn một chỗ trắng, khỏi hỏi ở đâu; lượt chơi cũng dưới 2 phút
          col.classList.add('wait');
          const no = j => { const g = part(j); g.dataset.no = 1; setTimeout(() => { delete g.dataset.no; }, 600); return partNo(x.parts[j]); };
          if (!await c.choose(n, spots, [where(w)], { q: null, soft: true, wrong: no })) miss++;
          spots.forEach(b => b.classList.remove('ok')); col.classList.remove('wait');
        }
        const g = part(n); g.dataset.g = 1;
        if (!await c.choose(w[0], pens, [paint(w)], { q: null, soft: true, wrong: colNo })) miss++;
        delete g.dataset.g; const pen = pens.find(b => b._k === w[0]);
        await scribble(n, pen); pens.forEach(b => b.classList.remove('ok', 'gone', 'bad')); G.sfx('star'); await c.say(EN(w[2]));
      }
      // tô xong: tranh sống dậy
      c.lock([c.ear], true); view.classList.add('live'); if (k === 'car') { G.BK.note(392, .22, 'square', .12); await c.nap(280); G.BK.note(392, .35, 'square', .12); } else G.sfx('win');
      await c.nap(700); await c.say(x.fin); await c.nap(1300); await c.good(k, miss < 2);
      return miss < 2;
    },
  });
})();

