// ===== Nhiệm vụ "Tàu Ngầm Đọc Chữ" (docdoan) : bé TỰ đọc nhãn, cụm từ, câu, rồi đoạn hai ba câu, và làm theo điều vừa đọc =====
// Máy không đọc hộ bài khi hỏi. Bí thì chạm vào một từ để nghe đúng từ đó. Làm đúng (hoặc sai hai lần) máy mới đọc cả câu.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['tv.dochieu'] = 'Đọc hiểu đoạn rất ngắn';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1);
  const RED = '#f04a4a', BLUE = '#3f8fff', HUE = { 'đỏ': RED, xanh: BLUE };

  // ---------- hình vẽ: khung 140x130, mặt nước y = 112
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const svg = (o, cls = '') => `<svg class="${cls}" viewBox="0 0 140 130">${o}</svg>`;
  const at = (x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})">${o}</g>`;
  const fish = (f, x = 70, y = 65, k = 1) => at(x - 50 * k, y - 50 * k, k, `<path d="M66 50L95 26v48z" fill="${f}" ${S}/><ellipse cx="42" cy="50" rx="36" ry="25" fill="${f}" ${S}/><path d="M38 34q14 16 0 32" fill="none" stroke="#fff" stroke-width="4"/><circle cx="22" cy="45" r="6.5" fill="#fff" ${S}/><path d="M36 26q12-16 22 2z" fill="${f}" ${S}/>`);
  const WHO = { cua: '🦀', 'rùa': '🐢', 'bé': '👧', voi: '🐘' };
  const water = '<path d="M4 116q11-9 22 0t22 0 22 0 22 0 22 0 22 0v12H4z" fill="#58c1ec"/>';
  // xe cộ: [vẽ(màu), y chỗ ngồi]; thứ tự vẽ: khách trước, xe sau
  const CAR = {
    xe: [f => `<path d="M10 104V84q0-10 12-12l16-2h66l20 6q8 3 8 12v16z" fill="${f}" ${S}/><path d="M104 70l-8-24" ${S} fill="none"/><path d="M16 86h14" stroke="#ffe27a" stroke-width="8" stroke-linecap="round"/><circle cx="38" cy="106" r="15" fill="#4a4560" ${S}/><circle cx="104" cy="106" r="15" fill="#4a4560" ${S}/><circle cx="38" cy="106" r="5" fill="#fff"/><circle cx="104" cy="106" r="5" fill="#fff"/>`, 74, RED],
    'tàu': [f => `<path d="M88 70V26h22v44z" fill="#ffd23f" ${S}/><path d="M88 38h22" ${S} stroke-width="8"/><path d="M100 18q6-14 18-10" fill="none" stroke="#9aa0b5" stroke-width="8" stroke-linecap="round"/><path d="M2 70H138L120 118H22z" fill="${f}" ${S}/><path d="M6 80H134" stroke="#fff" stroke-width="6"/><g fill="#d6f3ff" ${S}><circle cx="42" cy="98" r="8"/><circle cx="70" cy="98" r="8"/><circle cx="98" cy="98" r="8"/></g>${water}`, 72, BLUE],
    'đò': [f => `<path d="M112 46L94 112" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M112 46L94 112" stroke="#f0c78f" stroke-width="5" stroke-linecap="round"/><path d="M6 80Q70 104 134 80Q120 118 96 118H44Q20 118 6 80z" fill="${f}" ${S}/>${water}`, 92, '#c98446'],
    'bè': [() => `<g fill="#e6bd8a" ${S}><rect x="6" y="88" width="128" height="13" rx="6"/><rect x="2" y="101" width="136" height="14" rx="7"/></g><path d="M34 86v30M104 86v30" stroke="#a9643a" stroke-width="8"/>${water}`, 88, ''],
  };
  const car = (v, col, k = 1) => at(70 - 70 * k, 118 - 118 * k, k, CAR[v][0](HUE[col] || CAR[v][2]));
  const ride = (w, v, col) => svg((w ? em(WHO[w], v === 'tàu' ? 48 : 62, CAR[v][1], 56) : '') + car(v, col));
  const thing = w => svg(WHO[w] ? em(WHO[w], 70, 100, 96) : w === 'cá' ? fish(BLUE, 74, 66, 1.25) : car(w));
  const cave = o => `<path d="M2 122Q2 18 70 12T138 122z" fill="#8a8fab" ${S}/><path d="M18 122Q20 40 70 36T122 122z" fill="#3b4468" ${S}/>${o}`;
  const den = n => svg(cave([[48, 92], [90, 100], [70, 62]].slice(0, n).map(([x, y]) => fish('#ffb347', x, y, .4)).join('')));
  const PH = { 'cá đỏ': fish(RED, 74, 66, 1.25), 'cá xanh': fish(BLUE, 74, 66, 1.25), 'tàu đỏ': car('tàu', 'đỏ'), 'tàu xanh': car('tàu', 'xanh'), 'cua to': em('🦀', 70, 108, 116), 'cua nhỏ': em('🦀', 70, 88, 46), 'rùa to': em('🐢', 70, 108, 116) };
  const box = (s, cls = '') => `<span class="DD-p ${cls}">${s}</span>`;

  // ---------- kho câu: mỗi từ là một nút
  const SUB = ['cua', 'rùa', 'bé'], VEH = Object.keys(CAR), NUMS = { 2: 'hai', 3: 'ba' };
  const go = (w, v) => `${cap(w)} đi ${v}.`, no = w => `${cap(w)} không đi xe.`, ai = v => `Ai đi ${v}?`, inDen = n => `Hang có ${NUMS[n]} con cá.`;
  const put = (n, c) => `${cap(NUMS[n])} con cá ${c} vào hang.`, CRAB = 'Một con cua vào hang.', few = n => `${cap(NUMS[n])} con cá.`;
  const pTo = svg(car('đò')), pNho = svg(car('đò', 0, .55));
  const TALE = [
    { t: ['Rùa có đò to.', 'Cua có đò nhỏ.', 'Cá đi đò của cua.'], q: [
      { ask: 'Ai có đò to?', see: [0], o: [thing('rùa'), thing('cua'), thing('cá')] }, { ask: 'Cá đi đò nào?', see: [2, 1], o: [pNho, pTo, svg(car('bè'))] }] },
    { t: ['Bé có xe đỏ.', 'Rùa có xe xanh.', 'Cua đi xe của bé.'], q: [
      { ask: 'Ai có xe xanh?', see: [1], o: [thing('rùa'), thing('bé'), thing('cua')] }, { ask: 'Cua đi xe nào?', see: [2, 0], o: [svg(car('xe', 'đỏ')), svg(car('xe', 'xanh')), svg(car('tàu', 'đỏ'))] }] },
    { t: ['Rùa có xe xanh.', 'Bé đi tàu.', 'Cua đi xe của rùa.'], q: [
      { ask: 'Ai đi tàu?', see: [1], o: [thing('bé'), thing('rùa'), thing('cua')] }, { ask: 'Cua đi xe nào?', see: [2, 0], o: [svg(car('xe', 'xanh')), svg(car('xe', 'đỏ')), svg(car('tàu', 'xanh'))] }] },
    { t: ['Rùa có đò to.', 'Cá đi đò của rùa.', 'Bé đi bè.'], q: [
      { ask: 'Ai đi bè?', see: [2], o: [thing('bé'), thing('rùa'), thing('cá')] }, { ask: 'Cá đi đò nào?', see: [1, 0], o: [pTo, pNho, svg(car('bè'))] }] },
  ];
  const cloud = (x, y) => `<path d="M${x} ${y}h40q10-14-6-18-4-14-18-8-14-4-16 10-14 4 0 16z" fill="#fff" ${S} stroke-width="3"/>`;
  const NEXT = [
    { id: 'be', t: ['Cua đi bè nhỏ.', 'Voi to lên bè.', 'Bè nhỏ quá!'], a: 'Bè chìm rồi!', o: [
      svg(em('🐘', 84, 84, 66) + em('🦀', 28, 70, 36) + `<path d="M2 66q11-9 22 0t22 0 22 0 22 0 22 0 26 0v62H2z" fill="#58c1ec" fill-opacity=".8"/><g transform="rotate(12 70 104)" fill="#e6bd8a" ${S}><rect x="16" y="96" width="108" height="16" rx="7"/></g><g fill="none" stroke="#fff" stroke-width="3"><circle cx="22" cy="92" r="6"/><circle cx="118" cy="82" r="5"/></g>`),
      svg(cloud(8, 122) + cloud(84, 118) + `<path d="M36 78L46 36M104 78L94 36" ${S}/><circle cx="46" cy="24" r="17" fill="#ff8fb8" ${S}/><circle cx="94" cy="24" r="17" fill="#ffd23f" ${S}/>` + em('🐘', 82, 80, 48) + em('🦀', 40, 80, 32) + `<rect x="14" y="78" width="112" height="15" rx="7" fill="#e6bd8a" ${S}/>`),
      svg(em('🐘', 86, 92, 60) + em('🦀', 36, 92, 36) + em('🍰', 60, 40, 34) + `<rect x="2" y="90" width="136" height="15" rx="7" fill="#e6bd8a" ${S}/>${water}`)] },
    { id: 'hang', t: ['Cá nhỏ sợ cá to.', 'Cá to bơi tới.', 'Cá nhỏ có hang.'], a: 'Cá nhỏ trốn vào hang.', o: [
      svg(at(0, 28, .8, cave(fish('#ffb347', 68, 84, .56))) + fish(BLUE, 118, 34, .6)),
      svg(fish(BLUE, 92, 52, .95) + fish('#ffb347', 30, 104, .45) + em('💤', 30, 78, 32)),
      svg(fish('#ffb347', 62, 54, .5) + car('xe') + em('🎵', 112, 40, 32))] },
    { id: 'do', see: [0, 2], t: ['Rùa có đò to.', 'Voi đi bè nhỏ.', 'Bè chìm rồi!'], a: 'Voi lên đò của rùa.', o: [
      svg(em('🐘', 46, 90, 58) + em('🐢', 94, 92, 36) + car('đò')),
      svg(em('🐘', 56, 88, 60) + em('🍰', 108, 84, 34) + CAR['bè'][0]()),
      svg(em('🐘', 60, 74, 56) + car('xe') + em('🎵', 118, 40, 30))] },
    { id: 'ket', see: [2], t: ['Cua có hang nhỏ.', 'Voi to vào hang.', 'Hang nhỏ quá!'], a: 'Voi bị kẹt rồi!', o: [
      svg(at(0, 32, .72, cave('')) + em('🐘', 82, 118, 88) + em('🦀', 26, 116, 26) + `<path d="M76 30l-8-16M98 24V8M120 30l8-14" ${S} stroke="#e2403a" fill="none"/>`),
      svg(cave(em('🐘', 56, 114, 48) + em('🦀', 98, 114, 28) + em('💤', 84, 66, 24))),
      svg(cloud(46, 122) + `<path d="M56 74L50 38M84 74L92 36" ${S}/><circle cx="48" cy="24" r="17" fill="#ff8fb8" ${S}/><circle cx="94" cy="24" r="17" fill="#ffd23f" ${S}/>` + em('🐘', 70, 102, 56))] },
  ];
  const words = s => s.split(' '), clean = w => w.replace(/[.!?]/g, '').toLowerCase();

  const P = {
    tag: 'Con đọc nhãn, rồi chạm đúng vật đó nhé.', phr: 'Con đọc nhãn, rồi chọn đúng hình nhé.', help: 'Bí thì con chạm vào từ để nghe nhé.',
    you: 'Con chọn', look: 'Con đọc lại chỗ đang sáng nhé.', is: 'Ở đây viết là',
    den: 'Con đọc, rồi đưa đúng bạn vào hang nhé.', count: 'Số bạn trong hang chưa khớp.', guest: 'Có bạn vào nhầm hang rồi.',
    act: 'Con đọc, rồi đưa bạn lên đúng chỗ nhé.', off: 'Chưa đúng như bài đọc.',
    line: 'Câu nào đúng với tranh?', cmp: 'Con nhìn xem ai đang đi gì nhé.', none: 'Bài đọc không nhắc tới bạn này.',
    all: 'Con đọc cả bài nhé.', bug: 'Con đọc và tìm câu sai với tranh nhé.', fine: 'Câu này đúng với tranh rồi.', real: 'Đúng ra là',
    next: 'Theo con, chuyện gì sẽ xảy ra tiếp?', hmm: 'Hình này chưa hợp với bài đọc.',
    end: 'Tàu về bến rồi! Con tự đọc giỏi quá!',
  };

  const CSS = `
.DD-t{background:#fffdf4;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 ${K};padding:8px 26px;display:flex;flex-direction:column;align-items:center;flex:none}
.DD-l{display:flex;gap:2px;border-radius:16px;white-space:nowrap}
.DD-w{border:0;background:none;font:900 52px/76px "Nunito","Baloo 2",Arial,sans-serif;color:${K};min-width:76px;padding:0 9px;border-radius:16px;text-align:center}
.DD-w.on,.K3-root .DD-w.Q-lit,.K3-root .DD-l.Q-lit{background:#ffe14d!important;transform:none}
.DD-t.xl{padding:6px 50px}.DD-t.xl .DD-w{font-size:92px;line-height:116px}
.DD-p{display:block;width:176px;height:164px}.DD-p svg,.DD-v svg,.DD-i svg{width:100%;height:100%;overflow:visible;pointer-events:none;display:block}
.q_docdoan3 .K3-card.pic{width:236px;height:214px}.q_docdoan3 .K3-card.pic .DD-p{width:200px;height:186px}
.q_docdoan3 .K3-card.DD-s{min-width:0;width:254px;height:130px;padding:0;font-size:43px;white-space:nowrap}
.DD-sea{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;border:6px solid ${K};border-radius:30px;background:linear-gradient(#e2f7ff,#a5e0f7);padding:12px 16px;box-sizing:border-box;flex:none}
.q_docdoan3 .Q-stack{gap:20px}.DD-mr{margin:-8px 64px 8px 0}.DD-mr:has(.DD-pool){gap:4px;padding:12px 10px}
.DD-v{width:160px;height:150px;border:5px dashed #6a86ad;border-radius:24px;background:rgba(255,255,255,.55);padding:4px}
.DD-v.over,.DD-c.over{background-color:#fff1a8}
.DD-i{width:112px;height:106px;border:5px solid ${K};border-radius:24px;background:#fffaf0;padding:3px;position:relative;z-index:20}
.DD-i.sel{background:#ffe14d;outline:7px solid #ff8a2b}.DD-tray{display:flex;gap:16px;align-items:center;margin-right:24px}
.DD-pool{width:360px;height:220px;display:flex;flex-wrap:wrap;gap:8px;align-content:center;justify-content:center}
.DD-pool .DD-i,.DD-c .DD-i{width:84px;height:80px;border:0;background:rgba(255,255,255,.6)}
.DD-c{width:290px;height:220px;border:6px solid #777c99;border-radius:120px 120px 26px 26px;background:#3b4468;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-end;justify-content:center;padding:12px 8px 6px;box-sizing:border-box}
.DD-c .DD-i{background:rgba(255,255,255,.22);width:76px;height:64px}
.DD-b .DD-p{width:164px;height:154px}
.DD-b{border:0;background:rgba(255,255,255,.55);border-radius:28px;padding:4px}
.DD-q{border:5px solid ${K};border-radius:24px;background:#fffdf4;box-shadow:0 6px 0 ${K};width:560px;height:86px;font:900 48px "Nunito","Baloo 2",Arial,sans-serif;color:${K};white-space:nowrap}
.DD-go svg{animation:DD-go 1.6s ease-in-out}.DD-hop{animation:DD-hop .5s 3 alternate}
@keyframes DD-go{35%{transform:translateX(26px) rotate(-3deg)}70%{transform:translateX(-22px) rotate(3deg)}}
@keyframes DD-hop{to{transform:translateY(-14px) rotate(6deg)}}
.q_docdoan3 .g-locked:not(.K3-card){opacity:1;filter:none}
`;
  const weed = (x, k, f) => `<g transform="translate(${x} 800) scale(${k})" fill="none" stroke="${f}" stroke-width="16" stroke-linecap="round"><path d="M0 0q-24-40 0-80t0-80"/><path d="M36 0q22-34 0-66t0-60"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="docdoanSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcf7"/><stop offset="1" stop-color="#2d7fc0"/></linearGradient></defs><rect width="1280" height="800" fill="url(#docdoanSea)"/><path d="M300 0L120 800H360L420 0zM760 0L700 800H960L900 0z" fill="#fff" opacity=".12"/><path d="M0 730q320-60 640-10t640-20v100H0z" fill="#f0d9a0"/>${weed(1130, 1.1, '#2f9d6a')}${weed(300, .7, '#3bb37c')}
<g transform="translate(1100 420)"><path d="M70-52v-44h34" fill="none" stroke="${K}" stroke-width="14" stroke-linejoin="round"/><path d="M40-40h56v-22H40z" fill="#ffb800" ${S}/><rect x="0" y="-42" width="150" height="92" rx="46" fill="#ffd23f" ${S}/><circle cx="44" cy="2" r="17" fill="#d6f3ff" ${S}/><circle cx="96" cy="2" r="17" fill="#d6f3ff" ${S}/></g><g fill="none" stroke="#fff" stroke-width="5" opacity=".7"><circle cx="1070" cy="370" r="12"/><circle cx="1090" cy="330" r="8"/><circle cx="110" cy="330" r="14"/><circle cx="140" cy="280" r="9"/></g></svg>`;

  function rounds(c, lv) {
    let told = false;
    const ask = async (q, re) => { await c.say(q); if (re || !told) { told = true; await c.say(P.help); } };
    // tấm chữ: chạm một từ thì nghe từ đó, chỉ khi máy đang im
    const text = (lines, cls = '') => {
      const t = G.el('div', 'DD-t ' + cls); t.L = lines.map(s => { const l = G.el('div', 'DD-l'); l.W = words(s).map(w => { const b = G.el('button', 'DD-w', w); b._w = clean(w); b.onclick = () => {
        const ear = c.main.querySelector('.K3-ear'); if (!ear || ear.disabled) return;
        t.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 900); G.sfx('pop'); Promise.resolve(G.say(b._w)).catch(() => {});
      }; l.append(b); return b; }); t.append(l); return l; }); return t;
    };
    const read = async (t, lines, only) => { for (let i = 0; i < lines.length; i++) if (!only || only.includes(i)) await c.lit(t.L[i], lines[i]); };
    const stack = (...e) => { const b = G.el('div', 'Q-stack'); b.append(...e); return b; };
    const move = el => el.classList.add('DD-go');
    const pics = l => l.map((h, i) => ({ i, ok: !i, cls: 'pic', html: box(h) }));

    // 1) nhãn một từ: chạm đúng vật trong biển
    const nhan = w => () => {
      const t = text([w], 'xl'), sea = G.el('div', 'DD-sea'), pool = ['cá', ...SUB.slice(0, 2), ...VEH].filter(x => x !== w && !(w === 'cá' && x === 'cua') && !(w === 'cua' && x === 'cá'));
      const T = G.shuffle([w, ...any(pool, 3)]).map(x => { const el = G.el('button', 'DD-b', box(thing(x))); sea.append(el); return { el, ok: x === w, w: x }; });
      return c.tap({ key: 'nhan-' + VI[w], label: 'Tự đọc nhãn: ' + w, scene: stack(t, sea), targets: T, reshuffle: () => G.shuffle(T).forEach(x => sea.append(x.el)),
        ask: re => ask(P.tag, re), explain: async x => { await c.say([P.you, x.w]); await c.lit(t.L[0].W, P.look); }, brief: () => c.lit(t.L[0].W, [P.is, w]), found: x => { x.el.firstChild.classList.add('DD-hop'); }, after: () => c.lit(t.L[0].W, w) });
    };
    // 2) cụm hai từ
    const cum = w => () => {
      const [a, b] = w.split(' '), t = text([w], 'xl'), o = { 'cá đỏ': ['cá xanh', 'tàu đỏ'], 'cá xanh': ['cá đỏ', 'tàu xanh'], 'tàu đỏ': ['tàu xanh', 'cá đỏ'], 'tàu xanh': ['tàu đỏ', 'cá xanh'], 'cua to': ['cua nhỏ', 'rùa to'], 'cua nhỏ': ['cua to', 'rùa to'] }[w];
      return c.choice({ key: 'cum-' + VI[a] + '-' + VI[b], label: 'Tự đọc cụm từ: ' + w, scene: t, options: [w, ...o].map((x, i) => ({ x, ok: !i, cls: 'pic', html: box(svg(PH[x])) })),
        ask: re => ask(P.phr, re), explain: async x => { const z = x.x.split(' '); await c.say([P.you, ...z]); await c.lit(t.L[0].W.filter((_, i) => z[i] !== [a, b][i]), P.look); }, brief: () => c.lit(t.L[0].W, [P.is, w]), after: async el => { move(el); await c.lit(t.L[0].W, w); } });
    };
    // 3) đưa vào hang đúng loài, màu, số lượng. need: { 'đỏ': 2, cua: 1 }
    const hang = (key, lines, need, have) => () => {
      const t = text(lines), sea = G.el('div', 'DD-sea DD-mr'), pool = G.el('div', 'DD-pool'), den = G.el('div', 'DD-c'); let I = [];
      sea.append(pool, den);
      const set = (el, into) => { (into ? den : pool).append(el); }, inn = k => I.filter(e => e.parentNode === den && (!k || e._k === k)), kinds = Object.keys(have);
      const reset = () => I.forEach(e => set(e, false));
      return c.make({ key: 'hang-' + key, label: 'Đọc rồi bày cảnh: ' + lines.join(' '),
        build(host, api) {
          host.append(t, sea);
          I = G.shuffle(kinds.flatMap(k => Array(have[k]).fill(k))).map(k => { const e = G.el('button', 'DD-i', svg(k === 'cua' ? em('🦀', 70, 104, 100) : fish(HUE[k], 74, 66, 1.35))); e._k = k; e.setAttribute('aria-label', k === 'cua' ? 'Cua' : 'Cá ' + k); pool.append(e);
            api.drag(e, { targets: () => [den, pool], drop: z => { if (z) set(e, z === den); }, tap: () => set(e, e.parentNode !== den) }); return e; });
        },
        ready: () => inn().length > 0, reset, wrong() { reset(); set(I.find(e => !need[e._k]) || I[0], true); },
        check() { const bad = inn().find(e => !need[e._k]); if (bad) return { bad }; const k = Object.keys(need).find(x => inn(x).length !== need[x]); return k ? { k } : true; },
        async solve(fast) { reset(); for (const k of Object.keys(need)) for (const e of I.filter(x => x._k === k).slice(0, need[k])) { set(e, true); if (!fast) { G.sfx('pop'); await c.nap(450); } } },
        ask: re => ask(P.den, re),
        explain: async r => { if (r.bad) { await c.lit(r.bad, P.guest); await c.lit(t.L.flatMap(l => l.W.slice(1, l.W.length > 3 ? l.W.length - 2 : 3)), P.look); } else { await c.lit(den, P.count); await c.lit(t.L.map(l => l.W[0]), P.look); } },
        brief: () => read(t, lines), after: async () => { inn().forEach(e => e.classList.add('DD-hop')); await read(t, lines); },
      });
    };
    // 4) diễn lại câu: đưa bạn lên đúng xe, tàu, đò, bè. plan: [[ai, xe]…]
    const dien = plan => () => {
      const lines = plan.map(p => go(...p)), t = text(lines), sea = G.el('div', 'DD-sea DD-mr'), tray = G.el('div', 'DD-tray'), on = {}; let sel = null, Z = [], R = [];
      const show = () => { Z.forEach(z => { z.innerHTML = ride(on[z._v], z._v); }); R.forEach(r => { r.style.visibility = Object.values(on).includes(r._w) ? 'hidden' : ''; r.classList.toggle('sel', sel === r._w); }); };
      const seat = (w, v) => { for (const k in on) if (on[k] === w) delete on[k]; if (v) on[v] = w; sel = null; show(); }, reset = () => { for (const k in on) delete on[k]; sel = null; show(); };
      return c.make({ key: 'dien-' + plan.map(p => p.map(x => VI[x]).join('-')).join('-'), label: 'Đọc rồi diễn lại: ' + lines.join(' '),
        build(host, api) {
          host.append(t, sea); api.row.append(tray);
          Z = G.shuffle(VEH).map(v => { const z = G.el('button', 'DD-v'); z._v = v; sea.append(z); return api.on(z, () => { if (sel) seat(sel, v); else if (on[v]) { delete on[v]; show(); } }); });
          R = G.shuffle(SUB).map(w => { const r = G.el('button', 'DD-i', svg(em(WHO[w], 70, 104, 100))); r._w = w; r.setAttribute('aria-label', cap(w)); tray.append(r); return api.drag(r, { targets: () => Z, drop: z => { if (z) seat(w, z._v); }, tap: () => { sel = sel === w ? null : w; show(); } }); });
          show();
        },
        ready: () => Object.keys(on).length > 0, reset, wrong() { reset(); seat(plan[0][0], VEH.find(v => !plan.some(p => p[1] === v))); },
        check() { const i = plan.findIndex(([w, v]) => on[v] !== w); if (i >= 0) return { i, seated: Object.values(on).includes(plan[i][0]) }; return Object.keys(on).length === plan.length || { i: 0, more: 1 }; },
        async solve(fast) { reset(); for (const [w, v] of plan) { seat(w, v); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        ask: re => ask(P.act, re), explain: async r => { await c.say(P.off); await c.lit(r.more ? t.L : t.L[r.i].W[r.seated ? 2 : 0], P.look); }, brief: () => read(t, lines), after: async () => { Z.forEach(z => { if (on[z._v]) move(z); }); await read(t, lines); },
      });
    };
    // 5) câu nào đúng với tranh
    const cau = ([w, v]) => () => {
      const p = G.el('div', 'DD-sea', box(ride(w, v))), w2 = one(SUB.filter(x => x !== w)), v2 = one(VEH.filter(x => x !== v)); p.firstChild.style.cssText = 'width:280px;height:260px';
      return c.choice({ key: `cau-${VI[w]}-${VI[v]}`, label: 'Tranh: ' + go(w, v), scene: p, options: [[w, v], [w, v2], [w2, v]].map((x, i) => ({ x, ok: !i, cls: 'DD-s', html: go(...x) })),
        ask: () => c.say(P.line), explain: o => c.say([P.you, go(...o.x), P.cmp]), brief: () => c.say([P.is, go(w, v)]), after: async () => { move(p.firstChild); await c.say(go(w, v)); } });
    };
    // 6) hai câu, ai đi gì
    const hoi = () => {
      const s = any(SUB, 3), v = any(VEH, 2), lines = [go(s[0], v[0]), go(s[1], v[1])], t = text(lines), k = one([0, 1]), list = [s[k], s[1 - k], s[2]];
      return c.choice({ key: `ai-${VI[s[k]]}-${VI[v[k]]}`, label: lines.join(' ') + ' ' + ai(v[k]), scene: t, options: pics(list.map(thing)), ask: re => ask([P.all, ai(v[k])], re),
        explain: async o => { if (o.i === 2) await c.say(P.none); else await c.lit(t.L[1 - k], lines[1 - k]); await c.say(ai(v[k])); }, brief: () => read(t, lines, [k]), after: async el => { move(el); await read(t, lines); } });
    };
    // 7) đoạn ba câu, hai câu hỏi
    const doan = (d, i) => () => {
      const q = d.q[i], t = text(d.t);
      return c.choice({ key: `doan-${TALE.indexOf(d) + 1}-${i + 1}`, label: d.t.join(' ') + ' ' + q.ask, scene: t, options: pics(q.o), ask: re => ask(i ? q.ask : [P.all, q.ask], re),
        explain: async () => { await c.lit(q.see.map(n => t.L[n]), P.look); await c.say(q.ask); }, brief: () => read(t, d.t, q.see), after: async el => { move(el); await read(t, d.t, i ? null : q.see); } });
    };
    // 8) câu nào sai với tranh: ba câu, một câu sai
    const sai = bad => () => {
      const [a, b, x] = any(SUB, 3), n = one([2, 3]), neg = bad === 1, vs = any(VEH.filter(v => v !== 'xe'), 3), seat = { [a]: vs[0], [b]: neg ? 'xe' : vs[1], [x]: neg ? vs[1] : one([vs[2], 'xe']) };
      const F = [{ s: go(a, bad === 0 ? seat[b] : seat[a]), r: go(a, seat[a]) }, { s: no(b), r: go(b, seat[b]) }, { s: inDen(bad === 2 ? 5 - n : n), r: inDen(n) }];
      const p = G.el('div', 'DD-sea', G.shuffle([a, b, x]).map(w => box(ride(w, seat[w]))).join('') + box(den(n))), ls = G.el('div', 'Q-stack'); ls.style.cssText = 'height:auto;gap:14px;margin-right:110px;width:auto';
      const T = F.map((f, i) => ({ ...f, ok: i === bad, el: G.el('button', 'DD-q', f.s) })), mix = () => G.shuffle(T).forEach(q => ls.append(q.el)); mix();
      return c.tap({ key: 'sai-' + ['di', 'khong', 'dem'][bad], label: 'Tìm câu sai với tranh: ' + F[bad].s, scene: stack(p, ls), targets: T, reshuffle: mix, ask: () => c.say(P.bug),
        explain: q => c.lit(q.el, [q.s, P.fine]), brief: q => c.lit(q.el, P.fine), after: async () => { await c.lit(T[bad].el, F[bad].s); T[bad].el.textContent = F[bad].r; G.sfx('pop'); await c.say([P.real, F[bad].r]); } });
    };
    // 9) đoán chuyện tiếp theo
    const tiep = d => () => {
      const t = text(d.t);
      return c.choice({ key: 'tiep-' + d.id, label: d.t.join(' ') + ' Đoán tiếp', scene: t, options: pics(d.o), ask: re => ask([P.all, P.next], re), explain: async () => { await c.say(P.hmm); await read(t, d.t, d.see || [1]); }, brief: () => read(t, d.t), after: async el => { move(el); await read(t, d.t); await c.say(d.a); } });
    };

    const n = one([2, 3]), col = one(['đỏ', 'xanh']), pair = any(SUB, 3).map((w, i, l) => [w, (l.v = l.v || any(VEH, 4))[i]]);
    if (lv === 1) { const w = any(['cá', 'cua', 'rùa', ...VEH], 2), p = [one(['cá đỏ', 'cá xanh', 'tàu đỏ', 'tàu xanh']), one(['cua to', 'cua nhỏ'])]; return [nhan(w[0]), cum(p[0]), nhan(w[1]), cum(p[1]), hang('ca-' + n, [few(n)], { xanh: n }, { xanh: n + 1, cua: 2 })]; }
    if (lv === 2) return [dien([pair[0]]), cau(pair[1]), hang(`${VI[col]}-${n}`, [put(n, col)], { [col]: n }, { 'đỏ': 4, xanh: 4 }), hoi, dien([pair[2]]), cau([pair[0][0], pair[1][1]])];
    const d = one(TALE), m = any([0, 1, 2], 2);
    return [doan(d, 0), doan(d, 1), sai(m[0]), hang(`${VI[col]}-${n}-cua`, [put(n, col), CRAB], { [col]: n, cua: 1 }, { 'đỏ': 3, xanh: 3, cua: 2 }), tiep(one(NEXT)), one([sai(m[1]), dien(pair.slice(0, 2))])];
  }
  const VI = { 'cá': 'ca', cua: 'cua', 'rùa': 'rua', 'bé': 'be', xe: 'xe', 'tàu': 'tau', 'đò': 'do', 'bè': 'be-go', 'đỏ': 'do-mau', xanh: 'xanh', to: 'to', 'nhỏ': 'nho' };

  G.Q.add({
    id: 'docdoan', fresh: true, area: 'tv', skill: 'tv.dochieu', trains: ['tv.cau', 'tv.van'],
    title: 'Tàu Ngầm Đọc Chữ', icon: '🐙', who: '🐙',
    story: h => `${h} ơi, tàu ngầm cần người đọc chữ!`,
    goals: ['Mình đọc nhãn dưới biển nhé.', 'Mình đọc câu rồi làm theo nhé.', 'Thử thách khó đây! Mình đọc cả đoạn nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => {
      const R = SUB.flatMap(w => VEH.map(v => go(w, v))), body = [...R, ...SUB.map(no), inDen(2), inDen(3), few(2), few(3), CRAB, ...[2, 3].flatMap(n => ['đỏ', 'xanh'].map(x => put(n, x))), ...TALE.flatMap(d => d.t), ...NEXT.flatMap(d => d.t)], ph = Object.keys(PH).filter(x => x !== 'rùa to');
      const read = body.filter(s => !inDen(2).includes(s) && !inDen(3).includes(s) && !SUB.some(w => no(w) === s));   // các câu này nằm trên nút, không chạm từng từ
      return [...new Set([...Object.values(P), ...body, ...ph, ...VEH.map(ai), ...TALE.flatMap(d => d.q.map(q => q.ask)), ...NEXT.map(d => d.a), ...[...read, ...ph].flatMap(s => words(s).map(clean))])];
    },
  });
})();


// ===== Nhiệm vụ "Phép Thuật Đổi Âm" (doiam) — năm nguyên âm ngắn ở giữa từ: đổi một chữ thì vật biến thành vật khác =====
(function () {
  G.learn.SKILLS['ph.nguyenam'] = 'Nguyên âm ngắn a, e, i, o, u';
  const { EN, card, pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const mix = l => G.shuffle([...l]), one = l => mix(l)[0], some = (l, n) => mix(l).slice(0, n);
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // ---------- từ có hình (khung 100x100); family = cùng chữ đầu và chữ cuối
  const ART = {
    cat: '🐱', hat: '🎩', bag: '👜', cap: '🧢', map: '🗺️', pen: '🖊️', bed: '🛏️', hen: '🐔', pig: '🐷', pin: '📌', dog: '🐶', fox: '🦊', box: '📦', hot: '🥵', cup: '☕', nut: '🥜', sun: '☀️', bus: '🚌', web: '🕸️', van: '🚐',
    pan: `<path d="M58 56L96 78" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M60 57L95 77" stroke="#8a5a3b" stroke-width="8" stroke-linecap="round"/><ellipse cx="38" cy="46" rx="35" ry="30" fill="#5d5a70" ${L}/><ellipse cx="38" cy="43" rx="26" ry="21" fill="#8f8ca6" stroke="${K}" stroke-width="3"/><path d="M22 38q5-9 14-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    tap: `<path d="M8 34h44q26 0 26 26v6H58q0-12-10-12H8z" fill="#c6d3e6" ${L}/><path d="M34 34V20" ${L} stroke-width="8"/><path d="M18 12h32v9H18z" fill="#ff5c6c" ${L}/><path d="M2 26h12v36H2z" fill="#9fb0ca" ${L}/><path d="M68 72q12 15 0 22-12-7 0-22z" fill="#4fb4ff" ${L}/>`,
    fan: `<path d="M50 60v26" ${L} stroke-width="10"/><path d="M26 94q0-12 24-12t24 12z" fill="#4f8ff0" ${L}/><circle cx="50" cy="38" r="35" fill="#e6f5ff" ${L}/>${[0, 120, 240].map(a => `<path d="M50 38q-16-14-4-29 16 4 4 29z" fill="#ffb03a" stroke="${K}" stroke-width="3" transform="rotate(${a} 50 38)"/>`).join('')}<circle cx="50" cy="38" r="6" fill="#ff5c6c" stroke="${K}" stroke-width="3"/>`,
    net: `<path d="M44 58L12 94" ${L} stroke-width="11"/><path d="M44 58L13 93" stroke="#e0a050" stroke-width="5" stroke-linecap="round"/><path d="M36 26q34 6 34 44 26-4 24-34 0-26-28-30-24-2-30 20z" fill="#eafaff" ${L}/><path d="M52 14l38 38M44 24l40 38M66 8l26 26M88 16L56 42M92 32L66 56M74 8L46 30" stroke="#6fa9c9" stroke-width="2.5"/><ellipse cx="53" cy="48" rx="13" ry="29" transform="rotate(-42 53 48)" fill="none" stroke="#ff6b5b" stroke-width="6"/>`,
    peg: `<path d="M0 26Q50 36 100 26" fill="none" ${L}/><path d="M38 8h11v78q-11 4-13-8zM51 8h11l2 70q-2 12-13 8z" fill="#ffc46b" ${L}/><path d="M34 40h32" stroke="#8c97ab" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="40" r="6" fill="#d8deea" stroke="${K}" stroke-width="3"/>`,
    leg: `<path d="M34 6h28l-5 56q24 8 35 16 5 13-8 15H34q-7-2-6-12z" fill="#ffcfa3" ${L}/><path d="M32 6h32l-2 22H34z" fill="#4f8ff0" ${L}/>`,
    ten: `<rect x="4" y="12" width="92" height="76" rx="16" fill="#fff3a8" ${L}/><text x="50" y="72" text-anchor="middle" font-size="62" font-weight="900" fill="#e2403a" font-family="Nunito,Arial,sans-serif">10</text>`,
    dig: `<path d="M2 70h96v28H2z" fill="#a9703f" ${L}/><path d="M30 70q8 20 34 0z" fill="#6b4424" ${L}/><path d="M66 70q14-26 32 0z" fill="#c98a55" ${L}/><path d="M22 8L42 52" ${L} stroke-width="11"/><path d="M22 8L42 52" stroke="#ffb84d" stroke-width="5" stroke-linecap="round"/><path d="M12 12L32 3" ${L} stroke-width="9"/><path d="M32 52l20-9 8 18q0 16-8 20-12-2-16-12z" fill="#b9c4d8" ${L}/><circle cx="70" cy="40" r="4" fill="#6b4424"/><circle cx="80" cy="30" r="3" fill="#6b4424"/><circle cx="62" cy="30" r="3" fill="#6b4424"/>`,
    fin: `<path d="M24 68Q34 20 76 10 62 34 78 68z" fill="#7d8ba6" ${L}/><path d="M40 60q4-22 18-32" stroke="#b4bfd3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 66q12-12 25 0t25 0 25 0 25 0v32H0z" fill="#4fb4ff" ${L}/><path d="M12 84q8-7 16 0M46 86q8-7 16 0M74 82q6-6 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    bin: `<path d="M20 32h60l-7 62H27z" fill="#58b368" ${L}/><path d="M12 20h76v13H12z" fill="#7ed08c" ${L}/><path d="M40 20v-9h20v9" fill="none" ${L}/><path d="M37 44l3 38M50 44v38M63 44l-3 38" ${L}/>`,
    tin: `<path d="M18 26v56a32 11 0 0 0 64 0V26z" fill="#cfd8e6" ${L}/><path d="M18 40v30a32 11 0 0 0 64 0V40a32 11 0 0 1-64 0z" fill="#ff6b5b" ${L}/><circle cx="50" cy="66" r="10" fill="#ffd23f" stroke="${K}" stroke-width="3"/><ellipse cx="50" cy="26" rx="32" ry="11" fill="#eef3fb" ${L}/><ellipse cx="50" cy="26" rx="22" ry="6" fill="none" stroke="#9aa8c0" stroke-width="3"/><path d="M50 25l12-4" ${L}/>`,
    big: em('🐘', 44, 74, 84) + em('🐭', 88, 94, 20),
    cot: `<path d="M8 66h84v16H8z" fill="#fff" ${L}/><circle cx="28" cy="52" r="15" fill="#ffd9b8" ${L}/><path d="M20 53q3 3 5 0M30 53q3 3 5 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M43 68q4-24 28-20 19 3 19 20z" fill="#6db7ff" ${L}/><path d="M9 12v84M91 12v84" ${L} stroke-width="13"/><path d="M9 12v84M91 12v84M9 84h82" stroke="#ffb870" stroke-width="6" stroke-linecap="round"/><path d="M9 84h82" ${L} stroke-width="13"/><path d="M9 84h82" stroke="#ffb870" stroke-width="6"/><path d="M9 30h82" ${L} stroke-width="11"/><path d="M9 30h82" stroke="#ffb870" stroke-width="5"/><path d="M50 34v46M70 34v46" ${L} stroke-width="8"/><path d="M50 32v50M70 32v50" stroke="#ffb870" stroke-width="3.5"/>`,
    top: `<path d="M50 4v24" ${L} stroke-width="9"/><path d="M10 40q6-16 40-16t40 16q-4 28-40 50Q14 68 10 40z" fill="#ff6b8f" ${L}/><path d="M10 40q40 16 80 0-1 10-8 20-32 12-64 0-7-10-8-20z" fill="#ffd23f" ${L}/><path d="M50 90v7" ${L}/><path d="M12 90q8 7 18 6M88 90q-8 7-18 6" stroke="#8d80ab" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    mop: `<path d="M70 4L48 60" ${L} stroke-width="13"/><path d="M70 4L48 60" stroke="#ffb84d" stroke-width="6" stroke-linecap="round"/><path d="M34 54l28 10-2 12q8 10 2 20-8-6-12 0-6-8-14-2-4-8-14-4-4-8-12-8 14-8 18-22z" fill="#d9f0ff" ${L}/><path d="M34 70l-8 14M46 74l-4 14" stroke="#7fb4d8" stroke-width="3.5" stroke-linecap="round"/>`,
    log: `<path d="M26 30h54a16 24 0 0 1 0 48H26z" fill="#a9764a" ${L}/><ellipse cx="26" cy="54" rx="17" ry="24" fill="#e6bd8a" ${L}/><ellipse cx="26" cy="54" rx="8" ry="12" fill="none" stroke="#a9764a" stroke-width="4"/><path d="M54 42h18M58 56h26M52 68h20" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`,
    cut: `<path d="M46 6h50v88H46V62l8-12-8-12z" fill="#fff" ${L}/><path d="M56 50h38" stroke="#8d80ab" stroke-width="4" stroke-dasharray="7 6"/><path d="M62 38L24 62M62 62L24 38" ${L} stroke-width="11"/><path d="M62 38L24 62M62 62L24 38" stroke="#c6d3e6" stroke-width="5" stroke-linecap="round"/><circle cx="15" cy="30" r="11" fill="none" stroke="${K}" stroke-width="13"/><circle cx="15" cy="70" r="11" fill="none" stroke="${K}" stroke-width="13"/><circle cx="15" cy="30" r="11" fill="none" stroke="#ff5c6c" stroke-width="6"/><circle cx="15" cy="70" r="11" fill="none" stroke="#ff5c6c" stroke-width="6"/>`,
    hut: `<path d="M22 46h56v46H22z" fill="#e6b06b" ${L}/><path d="M42 92V66q8-10 16 0v26z" fill="#7a4a2c" ${L}/><path d="M50 6L94 52q-44 14-88 0z" fill="#ffd45e" ${L}/><path d="M50 14l-10 38M50 14l10 38M50 14L24 50M50 14l26 36" stroke="#c9922e" stroke-width="3" stroke-linecap="round"/>`,
    bug: `<path d="M22 40L8 32M20 58H4M24 74L10 84M78 40l14-8M80 58h16M76 74l14 10" ${L}/><ellipse cx="50" cy="58" rx="32" ry="34" fill="#ff5a6e" ${L}/><path d="M24 38a28 24 0 0 1 52 0q-26 10-52 0z" fill="${K}"/><path d="M50 40v52" ${L}/>${[[36, 58], [64, 58], [38, 76], [62, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${K}"/>`).join('')}<circle cx="41" cy="29" r="4.5" fill="#fff"/><circle cx="59" cy="29" r="4.5" fill="#fff"/>`,
    bud: `<path d="M50 56v42" ${L} stroke-width="10"/><path d="M50 56v42" stroke="#4fae4a" stroke-width="4"/><path d="M50 88q-30 2-34-22 28-2 34 22zM50 82q26 0 32-20-26-2-32 20z" fill="#6cc644" ${L}/><path d="M50 4q26 26 14 50H36Q24 30 50 4z" fill="#ff7fb0" ${L}/><path d="M50 4q-10 24 2 48" fill="none" stroke="${K}" stroke-width="3"/><path d="M32 40q8 6 18 20 10-14 18-20 2 24-18 26-20-2-18-26z" fill="#6cc644" ${L}/>`,
    bun: `<path d="M8 66q-4-46 42-46t42 46q0 18-42 18T8 66z" fill="#e8a552" ${L}/><path d="M14 58q36 14 72 0" fill="none" stroke="#b9742c" stroke-width="4" stroke-linecap="round"/>${[[34, 38], [50, 32], [66, 39], [44, 48], [59, 49]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="2.8" fill="#fff6dc" stroke="${K}" stroke-width="1.5"/>`).join('')}`,
  };
  const SMOKE = `<g fill="#d9d2ec" ${L}><circle cx="28" cy="62" r="20"/><circle cx="72" cy="62" r="20"/><circle cx="50" cy="44" r="24"/><circle cx="50" cy="70" r="18"/></g><path d="M40 48q10-12 18 0t-8 14" fill="none" stroke="#9a8fbf" stroke-width="5" stroke-linecap="round"/>`;
  const ALL = Object.keys(ART), by = v => ALL.filter(w => w[1] === v), fam = w => ALL.filter(x => x !== w && x[0] === w[0] && x[2] === w[2]);
  const SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh', b: 'buh', c: 'kuh', d: 'duh', f: 'ffff', g: 'guh', h: 'huh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', v: 'vvv', w: 'wuh', x: 'ks' };
  const S = x => EN(SND[x]), swap = (w, v) => w[0] + v + w[2], far1 = (a, b) => [0, 1, 2].filter(i => a[i] !== b[i]).length === 1;
  // chuỗi biến hình: biết từ đầu, mỗi bước đổi một chữ thì chỉ có một cách xếp
  const CHAINS = 'pan pin pig peg|cat hat hut nut|dig dog log leg|cup cap map mop|net nut hut hat|bed bud bug bag|log leg peg pig|fan pan pen peg|mop map cap cup|hot hut nut net|tin bin bun bug'.split('|').map(s => s.split(' '));

  const P = {
    want: 'Quả cầu muốn thấy vật này.', spin: 'Con chạm chữ trên bánh xe để đổi âm nhé.', self: 'Con tự nhìn hình rồi đổi âm nhé.', you: 'Con chọn âm', word: 'Con chọn từ', made: 'Phép này biến ra', smoke: 'Chỉ có khói thôi, chưa ra đúng vật.', need: 'Mình cần từ', mid: 'Ở giữa là âm', slow: 'Mình nghe chậm từng âm nhé.', say: 'Con nói theo nhé.',
    is: 'Đây là', which: 'Âm nào ở giữa từ này?', sort: 'Con nghe âm ở giữa rồi chọn đúng nồi nhé.', find: 'Con tìm ba vật có âm này ở giữa.', names: 'Con nghe tên từng vật nhé.', notMid: 'Mình cần âm này cơ.',
    from: 'Từ này là', chg: 'Đổi âm', to: 'thành âm', then: 'Rồi đổi tiếp âm', what: 'Nó biến thành gì?', last: 'Cuối cùng thành gì?', step1: 'Đổi lần một thì thành', step2: 'Đổi lần hai thì thành', half: 'Đây mới là lần đổi thứ nhất.', skip: 'Con quên đổi âm ở giữa rồi.',
    bad: 'Có hai lọ bị viết sai chữ.', bad2: 'Con tìm hai lọ đó nhé.', right: 'Lọ này viết đúng rồi.', fixed: 'Mình sửa lại chữ ở giữa nhé.',
    chain: 'Con xếp chuỗi biến hình nhé.', rule: 'Mỗi lần chỉ đổi một chữ thôi.', prev: 'Từ đứng trước là', many: 'Đổi thế này là nhiều hơn một chữ.', end: 'Phép thuật thành công! Con đổi âm giỏi như phù thuỷ!',
  };

  const VC = { a: '#ff9d9d', e: '#ffd35c', i: '#8fdc7c', o: '#86cbff', u: '#d3a8ff' };
  const CSS = `
.DA-row{display:flex;align-items:center;justify-content:center;gap:46px;margin-right:60px}
.DA-col{display:flex;flex-direction:column;align-items:center;gap:16px}
.DA-pot{width:236px;height:218px;border-radius:44% 44% 34% 34%;background:radial-gradient(circle at 50% 40%,#fffbe8 0 45%,#ffe9a8 100%);border:6px solid ${K};box-shadow:0 9px 0 ${K};position:relative;display:flex;align-items:center;justify-content:center}
.DA-pot .K3-p{width:164px;height:164px;transition:transform .24s ease-in}
.DA-pot.zap .K3-p{transform:rotate(300deg) scale(.05)}
.DA-pot.pop .K3-p{animation:DA-pop .55s}
@keyframes DA-pop{0%{transform:scale(.1) rotate(-60deg)}60%{transform:scale(1.22) rotate(8deg)}100%{transform:none}}
.DA-wand{position:absolute;right:-52px;top:-34px;width:104px;height:104px;transform-origin:90% 95%;pointer-events:none;z-index:3}
.DA-pot.zap .DA-wand{animation:DA-wave .5s}
@keyframes DA-wave{40%{transform:rotate(-46deg)}70%{transform:rotate(14deg)}}
.DA-st{position:absolute;font-size:36px;left:46%;top:42%;pointer-events:none;animation:DA-fly .9s ease-out forwards}
@keyframes DA-fly{to{transform:translate(var(--x),var(--y)) scale(.4);opacity:0}}
.DA-w{display:flex;gap:10px}
.DA-t{width:88px;height:96px;border-radius:20px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};display:flex;align-items:center;justify-content:center;font-size:70px;line-height:1;font-weight:900;color:${K};transition:transform .2s,background .2s;box-sizing:border-box;padding-bottom:8px}
.DA-ring{position:relative;width:336px;height:336px;border-radius:50%;background:#5a3f94;border:6px solid ${K};box-shadow:0 9px 0 ${K};flex:none}
.DA-ring:before{content:"";position:absolute;left:-36px;top:50%;margin-top:-24px;border:24px solid transparent;border-left:34px solid #ffd23f;filter:drop-shadow(0 0 2px ${K});z-index:4}
.DA-v{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;border:5px solid ${K};font:900 58px/1 "Nunito","Baloo 2",Arial,sans-serif;color:${K};padding:0 0 8px;transition:transform .5s;box-sizing:border-box}
.DA-v.on{box-shadow:0 0 0 7px #fff}
.DA-ball{position:absolute;left:50%;top:50%;width:140px;height:140px;margin:-70px;border-radius:50%;border:5px solid ${K};background:radial-gradient(circle at 34% 26%,#fff 0 12%,#e3f6ff 40%,#b7dcff);display:flex;align-items:center;justify-content:center}
.DA-ball .K3-p{width:94px;height:94px}
.DA-line{gap:26px}.DA-line>.K3-p{width:190px;height:190px}
.DA-steps{display:flex;gap:24px}
.DA-chip{display:flex;align-items:center;gap:12px;padding:8px 20px;border-radius:26px;background:#5a3f94;border:5px solid ${K};color:#fff;font-size:50px;font-weight:900}
.DA-chip .DA-t{width:74px;height:80px;font-size:58px;box-shadow:none}
.DA-gr{display:grid;grid-template-columns:repeat(3,206px);gap:22px 24px;margin-right:100px}
.DA-c{position:relative;height:250px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:900 54px/1 "Nunito","Baloo 2",Arial,sans-serif;color:${K};padding:0;letter-spacing:3px;transition:transform .2s,background .2s}
.DA-c.lo:before{content:"";position:absolute;left:46px;right:46px;top:-19px;height:20px;box-sizing:border-box;border-radius:9px;border:5px solid ${K};background:#c98a5a}
.DA-c .K3-p{width:142px;height:142px}
.DA-c.g-locked{opacity:1;filter:none}
.q_doiam3 .K3-card.pic{width:226px;height:216px}
.q_doiam3 .K3-card.pic .K3-p{width:170px;height:170px}
.q_doiam3 .Q-item{width:250px;height:226px;box-sizing:border-box}.q_doiam3 .Q-item .K3-p{width:176px;height:176px}
.q_doiam3 .K3-card.DA-l{min-width:170px;width:170px;height:156px;font-size:112px;line-height:1;padding:0 0 16px}
.q_doiam3 .K3-card.DA-o{width:178px;height:222px;font-size:50px;line-height:1.1;letter-spacing:2px}
.q_doiam3 .K3-card.DA-o .K3-p,.q_doiam3 .K3-slot .K3-p,.DA-first .K3-p{width:126px;height:126px}
.q_doiam3 .K3-slot i{flex-direction:column;font-size:46px;line-height:1.1;letter-spacing:2px;transition:background .2s}
.DA-first{width:160px;height:206px;box-sizing:border-box;border-radius:30px;border:6px solid ${K};background:#ffe68a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;font-weight:900;letter-spacing:2px}
.DA-cau{font-size:124px;line-height:.9;width:150px;height:140px;border-radius:26px 26px 64px 64px;border:6px solid ${K};display:flex;align-items:center;justify-content:center;padding-bottom:16px;box-sizing:border-box}
`;
  const bottle = (x, y, f) => `<g transform="translate(${x} ${y})"><path d="M-9-44h18v18q20 8 20 28 0 20-29 20t-29-20q0-20 20-28z" fill="#e8f6ff" ${L}/><path d="M-26-2q26 9 52 0 3 22-26 22T-26-2z" fill="${f}"/><path d="M-11-54h22v12h-22z" fill="#c98a5a" ${L}/></g>`;
  const star = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3z" fill="#ffe680"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="doiamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d55b5"/><stop offset="1" stop-color="#b79ae6"/></linearGradient></defs><rect width="1280" height="800" fill="url(#doiamW)"/>
${Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, i) => `<rect x="${i * 160 - (r % 2) * 80 + 14}" y="${r * 130 + 24}" width="66" height="26" rx="9" fill="#fff" opacity=".07"/>`).join('')).join('')}
<path d="M44 420V250a72 72 0 0 1 144 0v170z" fill="#24305f" stroke="${K}" stroke-width="8"/><path d="M130 236a34 34 0 1 0 28 54 40 40 0 0 1-28-54z" fill="#ffe680"/>${star(84, 260, 1)}${star(78, 340, 1.3)}${star(150, 370, .9)}<path d="M34 420h164v18H34z" fill="#8a5a3b" ${L}/>
<path d="M0 664h1280v136H0z" fill="#7a4a34"/><path d="M0 664h1280M0 724h1280M200 664v60M560 664v60M930 664v60M380 724v76M760 724v76M1110 724v76" stroke="#5b3424" stroke-width="6"/><ellipse cx="640" cy="742" rx="430" ry="40" fill="#e8b84f" opacity=".35"/>
<path d="M1092 370h188v16h-188z" fill="#8a5a3b" ${L}/>${bottle(1130, 344, '#ff7fb0')}${bottle(1194, 344, '#7ed957')}${bottle(1252, 344, '#5cc8ff')}
<g transform="translate(1102 440)"><path d="M78 118q50 0 62 142H16Q28 118 78 118z" fill="#4f6fe0" ${L} stroke-width="5"/><circle cx="78" cy="92" r="46" fill="#ffd9b8" ${L} stroke-width="5"/><circle cx="62" cy="92" r="6" fill="${K}"/><circle cx="94" cy="92" r="6" fill="${K}"/><path d="M64 110q14 14 28 0" fill="none" ${L}/><circle cx="50" cy="106" r="7" fill="#ff9fb0"/><circle cx="106" cy="106" r="7" fill="#ff9fb0"/><path d="M14 66q64-26 128 0-8 18-64 16-56 2-64-16z" fill="#3f51b8" ${L} stroke-width="5"/><path d="M36 60L88-30l32 90q-42-14-84 0z" fill="#4f6fe0" ${L} stroke-width="5"/>${star(82, 22, 1.5)}${star(98, 44, .9)}${star(60, 180, 1.4)}${star(98, 214, 1.8)}<path d="M120 164l38-32" ${L} stroke-width="22"/><path d="M121 163l36-30" stroke="#4f6fe0" stroke-width="13" stroke-linecap="round"/><circle cx="160" cy="130" r="11" fill="#ffd9b8" ${L}/></g></svg>`;
  const WAND = `<div class="DA-wand"><svg viewBox="0 0 100 100"><path d="M92 92L36 36" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M92 92L36 36" stroke="#8a5a3b" stroke-width="7" stroke-linecap="round"/><path transform="translate(28 28) rotate(-20)" d="M0-26L7-8 26-7 11 5 16 24 0 13-16 24-11 5-26-7-7-8z" fill="#ffd23f" ${L}/></svg></div>`;

  function rounds(c, lv) {
    const V = lv === 1 ? 'aio' : 'aeiou', p = w => `<span class="K3-p">${pic(ART[w] || SMOKE)}</span>`;
    const put = (t, l) => { t.textContent = l; t.style.background = VC[l] || ''; };
    const tiles = w => { const el = G.el('div', 'DA-w'); el.append(...[...w].map(l => { const t = G.el('div', 'DA-t'); put(t, l); return t; })); return el; };
    // đọc chậm từng âm, chữ sáng theo; rồi cả từ
    const spell = async (w, els) => { for (let i = 0; i < 3; i++) { if (els) await c.lit(els[i], S(w[i])); else await c.say(S(w[i])); await c.nap(160); } await (els ? c.lit([...els], EN(w)) : c.say(EN(w))); };
    const mid = async w => c.say([P.mid, S(w[1])]);
    const morph = (pot, w) => {
      pot.classList.remove('pop'); pot.classList.add('zap'); G.sfx('pop');
      setTimeout(() => {
        pot.querySelector('.K3-p').innerHTML = pic(ART[w] || SMOKE); pot.classList.remove('zap'); pot.classList.add('pop');
        for (let i = 0; i < 7; i++) { const s = G.el('span', 'DA-st', i % 2 ? '✨' : '⭐'); s.style.setProperty('--x', Math.cos(i * .9) * 150 + 'px'); s.style.setProperty('--y', Math.sin(i * .9) * 120 + 'px'); pot.appendChild(s); setTimeout(() => s.remove(), 900); }
      }, 260);
    };

    // 1) quay bánh xe nguyên âm rồi vẩy đũa: a thành b
    const cast = ([a, b]) => () => {
      const vs = mix(a[0] === 'c' ? 'aou' : V), n = vs.length, start = vs.indexOf(a[1]); let at = start, rot = start, pot, word, ring, ball, talk = false, shown = a;
      const now = () => swap(a, vs[at]);
      const draw = () => { [...ring.querySelectorAll('.DA-v')].forEach((e, i) => { const d = 180 + (i - rot) * 360 / n; e.style.transform = `rotate(${d}deg) translate(118px) rotate(${-d}deg)`; e.classList.toggle('on', i === at); }); put(word.children[1], vs[at]); };
      const go = i => { let d = (i - at + n) % n; if (d > n / 2) d -= n; rot += d; at = i; draw(); };
      const show = w => { if (shown !== w) morph(pot, w); shown = w; };
      return c.make({
        key: `bien-${a}-${b}`, label: `Đổi âm giữa: “${a}” thành “${b}”`,
        build(host, api) {
          const row = G.el('div', 'DA-row'), col = G.el('div', 'DA-col'); pot = G.el('div', 'DA-pot', p(a) + WAND); word = tiles(a); col.append(pot, word);
          ring = G.el('div', 'DA-ring'); ball = G.el('div', 'DA-ball', p(b));
          vs.forEach((v, i) => { const e = G.el('button', 'DA-v', v); e.style.background = VC[v]; ring.appendChild(api.on(e, async () => { if (talk) return; talk = true; go(i); await c.lit(word.children[1], S(v)); talk = false; })); });
          ring.appendChild(ball); row.append(col, ring); host.append(row); draw();
        },
        ready: () => at !== start, reset: () => { go(start); show(a); },
        check: () => { show(now()); return now() === b || vs[at]; },
        solve: async fast => { go(vs.indexOf(b[1])); if (!fast) { await c.lit(word.children[1], S(b[1])); show(b); await c.nap(700); } }, wrong: () => go(vs.findIndex(v => v !== a[1] && v !== b[1])),
        ask: async re => { if (!re) { await c.say([P.from, EN(a)]); } await c.lit(ball, P.want); if (lv < 3 || re) await c.lit(ball, EN(b)); if (!re) await c.say(lv < 3 ? P.spin : P.self); },
        explain: async v => { await c.say([P.you, S(v)]); const w = swap(a, v); if (ART[w]) await c.say([P.made, EN(w)]); else await c.say(P.smoke); await c.lit(ball, [P.need, EN(b)]); await c.say(P.slow); for (const x of b) await c.say(S(x)); },
        brief: async () => { await c.lit(ball, [P.need, EN(b)]); await mid(b); },
        after: async () => { await spell(b, word.children); await c.say([P.say, EN(b)]); await c.nap(1100); },
      });
    };

    // 2) nghe từ, chọn âm giữa
    const which = w => () => {
      const el = G.el('div', 'K3-panel DA-line', p(w)), t = tiles(w); put(t.children[1], '⭐'); el.appendChild(t);
      const near = { a: 'eu', e: 'ia', i: 'eu', o: 'ua', u: 'ao' }[w[1]], op = lv === 1 ? V : w[1] + near;
      return c.choice({
        key: 'giua-' + w, label: `Âm ở giữa từ “${w}”`, scene: el, options: [...op].map(v => ({ v, ok: v === w[1], cls: 'num DA-l', html: `<span>${v}</span>` })),
        ask: async re => { await c.lit(el.firstChild, [P.is, EN(w)]); if (!re) await c.say(P.which); await c.say(EN(w)); },
        explain: async o => { await c.say([P.you, S(o.v)]); await c.say(P.slow); await spell(w, t.children); }, brief: async () => { await c.lit(t.children[1], [P.mid, S(w[1])]); },
        after: async () => { put(t.children[1], w[1]); G.sfx('pop'); await spell(w, t.children); },
      });
    };

    // 3) bỏ vật vào nồi theo âm giữa
    const sort = (vs, n) => () => {
      const pools = vs.map(v => mix(by(v)));
      return c.sort({
        key: 'noi-' + mix(vs).sort().join(''), label: `Phân loại theo âm giữa: ${[...vs].sort().join(', ')}`,
        bins: vs.map(v => ({ id: v, html: `<span class="DA-cau" style="background:${VC[v]}">${v}</span>` })), items: Array.from({ length: n }, (_, i) => { const w = pools[i % vs.length].pop(); return { w, bin: w[1], html: card(ART[w]) }; }),
        ask: async re => { await c.say(P.sort); if (!re) for (const b of c.main.querySelectorAll('.Q-bin')) await c.lit(b, S(b._o.id)); },
        show: (it, api) => c.lit(api.el, EN(it.w)), placed: it => c.say(S(it.bin)),
        explain: async (it, b, api) => { await c.say([P.you, S(b.id)]); await c.lit(api.el, P.slow); await spell(it.w); }, brief: it => mid(it.w),
      });
    };

    // lưới sáu vật để chạm; label: chữ viết trên lọ
    const grid = list => { const box = G.el('div', 'DA-gr'), T = list.map(o => { const el = G.el('button', 'DA-c' + (o.txt ? ' lo' : ''), p(o.w) + (o.txt ? `<span>${o.txt}</span>` : '')); box.appendChild(el); return { ...o, el }; }); return { box, T, names: async () => { for (const e of box.children) await c.lit(e, EN(T.find(t => t.el === e).w)); }, mixUp: () => mix(T).forEach(t => box.appendChild(t.el)) }; };
    // 4) tìm ba vật có âm giữa đã cho
    const find = v => () => {
      const g = grid(mix([...some(by(v), 3), ...some([...V].filter(x => x !== v), 3).map(x => one(by(x)))].map(w => ({ w, ok: w[1] === v }))));
      return c.tap({
        key: 'tim-' + v, label: `Tìm vật có âm giữa “${v}”`, scene: g.box, targets: g.T, reshuffle: g.mixUp,
        ask: async re => { await c.say([P.find, S(v)]); if (!re) await c.say(P.names); await g.names(); await c.say(S(v)); },
        explain: async t => { await c.lit(t.el, [P.is, EN(t.w)]); await mid(t.w); await c.say([P.notMid, S(v)]); }, brief: async t => { await c.lit(t.el, EN(t.w)); await mid(t.w); }, found: t => c.say([EN(t.w), S(v)]),
      });
    };
    // 5) tìm hai lọ viết sai nguyên âm
    const typo = () => {
      const ws = mix(ALL.filter(w => fam(w).length)), used = [], take = () => { const w = ws.find(x => !used.some(u => u === x || fam(u).includes(x))); used.push(w); return w; };
      const g = grid(mix(Array.from({ length: 6 }, (_, i) => { const w = take(); return { w, ok: i < 2, txt: i < 2 ? one(fam(w)) : w }; })));
      return c.tap({
        key: 'viet-sai', label: 'Tìm từ viết sai nguyên âm: ' + g.T.filter(t => t.ok).map(t => `${t.w} ghi ${t.txt}`).join(', '), scene: g.box, targets: g.T, reshuffle: g.mixUp,
        ask: async re => { await c.say([P.bad, P.bad2]); if (!re) await c.say(P.names); await g.names(); },
        explain: async t => { await c.lit(t.el, [P.is, EN(t.w)]); await spell(t.w); await c.say(P.right); }, brief: async t => { await mid(t.w); await c.say(P.right); },
        found: async t => { await c.say([P.is, EN(t.w)]); await c.say(P.fixed); const s = t.el.querySelector('span:last-child'); s.innerHTML = `${t.w[0]}<b style="color:#2f9e2f">${t.w[1]}</b>${t.w[2]}`; G.sfx('pop'); await c.say(S(t.w[1])); await c.say(EN(t.w)); },
      });
    };

    // 6) nghĩ trước phép biến: đổi một lần, hoặc hai lần
    const chip = (x, y) => { const e = G.el('div', 'DA-chip'), k = [x, y].map(l => { const t = G.el('div', 'DA-t'); put(t, l); return t; }); e.append(k[0], '➜', k[1]); return e; };
    const guess = ws => () => {
      const [a, m, b] = ws.length > 2 ? ws : [ws[0], null, ws[1]], i = m ? [0, 2].find(k => m[k] !== b[k]) : 1, first = m || b;
      const box = G.el('div', 'Q-stack'), pan = G.el('div', 'K3-panel DA-line', p(a)), t = tiles(a), st = G.el('div', 'DA-steps'), chips = [chip(a[1], first[1])]; if (m) chips.push(chip(m[i], b[i])); pan.appendChild(t); st.append(...chips); box.append(pan, st);
      const skip = swap(b, a[1]), rest = some(by(b[1]).filter(w => w !== b && w !== m && !fam(b).includes(w)), 1)[0];
      const out = m ? [m, ART[skip] ? skip : rest] : [one(fam(b).filter(w => w !== a)) || a, rest];
      const face = w => { pan.firstChild.innerHTML = pic(ART[w]); };
      const step = async (from, to, k, chipEl, text) => { put(t.children[k], to[k]); G.sfx('pop'); await c.lit([chipEl, t.children[k]], text); await spell(to, t.children); face(to); };
      const walk = async () => { if (!m) return step(a, b, 1, chips[0], [P.chg, S(a[1]), P.to, S(b[1])]); await step(a, m, 1, chips[0], P.step1); await step(m, b, i, chips[1], P.step2); };
      const back = () => { [...a].forEach((l, k) => put(t.children[k], l)); face(a); };
      return c.choice({
        key: 'doan-' + ws.join('-'), label: m ? `Đổi hai lần: ${ws.join(' → ')}` : `Đổi một âm: ${ws.join(' → ')}`, scene: box, options: [b, ...out].map(w => ({ w, ok: w === b, cls: 'pic', html: card(ART[w]) })),
        ask: async () => { await c.lit(pan.firstChild, [P.from, EN(a)]); await c.lit(chips[0], [P.chg, S(a[1]), P.to, S(first[1])]); if (m) await c.lit(chips[1], [P.then, S(m[i]), P.to, S(b[i])]); await c.say(m ? P.last : P.what); },
        explain: async (o, el) => { await c.lit(el, [P.word, EN(o.w)]); if (m && o.w === m) await c.say(P.half); else if (m && o.w === skip) await c.say(P.skip); else await c.say(P.slow); await walk(); back(); },
        brief: async () => { await c.say(P.need); for (const x of b) await c.say(S(x)); },
        after: async () => { back(); await walk(); await c.nap(500); },
      });
    };

    // 7) xếp chuỗi biến hình, mỗi bước đổi đúng một chữ
    const chain = ws => () => {
      const face = w => p(w) + `<span>${w}</span>`;
      const stray = one(ALL.filter(w => !ws.includes(w) && !ws.some(x => far1(x, w))));
      return c.order({
        key: 'chuoi-' + ws.join('-'), label: `Chuỗi đổi một chữ: ${ws.join(' → ')}`, slots: ['', '', ''], slotSize: [160, 206],
        items: [...ws.slice(1).map((w, pos) => ({ w, pos })), { w: stray }].map(o => ({ ...o, cls: 'pic DA-o', html: face(o.w) })),
        ask: async re => { const r = c.main.querySelector('.K3-slots'); if (!re) r.prepend(G.el('div', 'DA-first', face(ws[0]))); await c.say(P.chain); await c.lit(r.firstChild, EN(ws[0])); await c.say(P.rule); },
        placed: o => c.say(EN(o.w)),
        explain: async (o, pos) => { await c.say([P.word, EN(o.w)]); await c.say([P.prev, EN(ws[pos])]); await c.say(far1(o.w, ws[pos]) ? P.rule : P.many); }, brief: async (o, pos) => { await c.say(P.need); await c.say(EN(ws[pos + 1])); },
        after: async api => { for (let i = 0; i < ws.length; i++) await c.lit(api.row.children[i], EN(ws[i])); },
      });
    };

    const inV = w => V.includes(w[1]), pairs = ALL.filter(inV).flatMap(a => fam(a).filter(inV).map(b => [a, b])).filter(([a]) => lv > 1 || a[0] !== 'c');
    const pick = (l, n, used = new Set()) => mix(l).filter(x => { const k = x[0][0] + x[0][2]; if (used.has(k)) return false; used.add(k); return true; }).slice(0, n);
    if (lv === 1) { const q = pick(pairs, 2), [x, y] = some('aio', 2); return [which(one(by(x))), cast(q[0]), sort(some('aio', 2), 4), which(one(by(y))), cast(q[1])]; }
    if (lv === 2) { const q = pick(pairs, 4); return [cast(q[0]), guess(q[1]), sort(mix(one(['aeu', 'eia', 'iou', 'aou', 'eio'])), 5), which(one(by(one('eiu')))), find(one('aeiou')), cast(q[2])]; }
    const two = ALL.flatMap(a => fam(a).flatMap(m => ALL.filter(b => far1(m, b) && b[1] === m[1] && ART[swap(b, a[1])]).map(b => [a, m, b]))), t = pick(two, 2), q = pick(pairs.filter(x => x[1] !== 'big'), 2);   // “big” khó tự đoán tên từ hình
    return [cast(q[0]), guess(t[0]), typo, chain(one(CHAINS)), guess(t[1]), cast(q[1])];
  }

  G.Q.add({
    id: 'doiam', fresh: true, area: 'phonics', skill: 'ph.nguyenam', trains: ['ph.ghep', 'ph.gan'],
    title: 'Phép Thuật Đổi Âm', icon: '🔮', who: '🧙',
    story: (h, s) => `${h} ơi, ${s} ơi! Phù thuỷ nhỏ đang tập biến hình. Giúp bạn với!`,
    goals: ['Mình nghe âm ở giữa từ nhé.', 'Đổi một âm là ra vật khác. Mình thử nhé.', 'Thử thách khó đây! Mình biến hình hai lần liền nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ALL.map(EN), ...Object.keys(SND).map(S)],
  });
})();


// ===== Nhiệm vụ "Hội Làng Câu Đố" (dongdao): gõ trống theo tiếng, tiếng cùng vần trong đồng dao, câu đố dân gian =====
// Lời đồng dao là bản lưu truyền chung trong dân gian. Câu đố ghép từ bảng manh mối TAG nên máy kiểm được chỉ có một đáp án.
(function () {
  G.learn.SKILLS['tv.vandieu'] = 'Đồng dao, câu đố, tiếng cùng vần';
  const { pic, card } = G.K3, K = '#2b2140', N = G.NUM, S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const COC = `<path d="M16 88q-14-2-8-14l14-16M84 88q14-2 8-14L78 58" fill="#8d6b3f" ${S}/><ellipse cx="50" cy="66" rx="34" ry="25" fill="#a9824f" ${S}/><ellipse cx="50" cy="76" rx="20" ry="12" fill="#ead6ab"/><circle cx="32" cy="36" r="13" fill="#a9824f" ${S}/><circle cx="68" cy="36" r="13" fill="#a9824f" ${S}/><circle cx="32" cy="35" r="7" fill="#ffe27a"/><circle cx="68" cy="35" r="7" fill="#ffe27a"/><circle cx="32" cy="36" r="4" fill="${K}"/><circle cx="68" cy="36" r="4" fill="${K}"/><path d="M34 56q16 10 32 0" fill="none" ${S}/><g fill="#6e5230"><circle cx="24" cy="62" r="3.5"/><circle cx="76" cy="62" r="3.5"/><circle cx="50" cy="46" r="3.5"/><circle cx="30" cy="76" r="3"/><circle cx="72" cy="76" r="3"/></g>`;
  const CONG = `<path d="M4 44h92v48H4z" fill="#8fc46a" ${S}/><circle cx="50" cy="62" r="27" fill="#c9c4d3" ${S}/><circle cx="50" cy="62" r="18" fill="#4a4560" ${S}/><path d="M38 72q6-6 12 0t12 0l-3 20H41z" fill="#5cc8ff" ${S}/>`;
  // tiếng: [chữ, vần, hình]
  const W = {
    ca: ['cá', 'a', '🐟'], la: ['lá', 'a', '🍃'], ga: ['gà', 'a', '🐓'], nha: ['nhà', 'a', '🏠'], meo: ['mèo', 'eo', '🐱'], keo: ['kẹo', 'eo', '🍬'], cua: ['cua', 'ua', '🦀'], rua: ['rùa', 'ua', '🐢'],
    ong: ['ong', 'ong', '🐝'], bong: ['bóng', 'ong', '⚽'], tho: ['thỏ', 'o', '🐰'], co: ['cỏ', 'o', '🌿'], bo: ['bò', 'o', '🐄'], de: ['dê', 'ê', '🐐'], ghe: ['ghế', 'ê', '🪑'], khoai: ['khoai', 'oai', '🍠'], xoai: ['xoài', 'oai', '🥭'],
    coc: ['cóc', 'oc', COC], soc: ['sóc', 'oc', '🐿️'], hanh: ['hành', 'anh', '🧅'], banh: ['bánh', 'anh', '🍰'], chim: ['chim', 'im', '🐦'], tim: ['tim', 'im', '❤️'], tre: ['trẻ', 'e', '👧'], trau: ['trâu', 'âu', '🐃'], vit: ['vịt', 'it', '🦆'],
  };
  const say1 = k => W[k][0], rime = k => W[k][1], art = k => W[k][2], WK = Object.keys(W);
  // vần nghe hơi giống nhau thì không để chung một câu
  const SIM = ['ong oc o', 'oc o', 'ong o', 'e ê', 'a anh', 'e eo', 'a oai'].map(s => s.split(' '));
  const clash = (a, b) => a === b || SIM.some(l => l.includes(a) && l.includes(b));
  // n tranh, không cái nào vần (hay gần vần) với rs, cũng không vần với nhau
  const odd = (rs, n, from = WK) => { const out = []; for (const k of G.shuffle([...from])) if (out.length < n && ![...rs, ...out.map(rime)].some(r => clash(r, rime(k)))) out.push(k); return out; };

  // ---------- đồng dao
  const DRUM = { 1: ['Dung dăng dung dẻ', 'Rềnh rềnh ràng ràng', 'Lộn cầu vồng', 'Nu na nu nống'], 2: ['Con mèo mà trèo cây cau', 'Con gà cục tác lá chanh', 'Hỏi thăm chú chuột đi đâu vắng nhà'] };
  const L = {
    que: 'Cho cháu về quê.', de: 'Cho dê đi học.', coc: 'Cho cóc ở nhà.', ga: 'Cho gà bới bếp.', nong: 'Nu na nu nống.', cong: 'Cái cống nằm trong.', ong: 'Cái ong nằm ngoài.', khoai: 'Củ khoai chấm mật.',
    tre: 'Dắt trẻ đi chơi.', hanh: 'Con lợn ủn ỉn mua hành cho tôi.',
  };
  // [đáp án, tiếng gieo vần, vần, câu hỏi, dòng 1, trước ô trống, sau ô trống, câu trả lời]
  const FILL = [
    ['tre', 'dẻ', 'e', 'Dung dăng dung dẻ, dắt ai đi chơi?', 'Dung dăng dung', 'Dắt', 'đi chơi'], ['de', 'quê', 'ê', 'Cho cháu về quê, cho con gì đi học?', 'Cho cháu về', 'Cho', 'đi học'],
    ['coc', 'học', 'oc', 'Cho dê đi học, cho con gì ở nhà?', 'Cho dê đi', 'Cho', 'ở nhà'], ['ga', 'nhà', 'a', 'Cho cóc ở nhà, cho con gì bới bếp?', 'Cho cóc ở', 'Cho', 'bới bếp'],
    ['ong', 'trong', 'ong', 'Cái cống nằm trong, cái gì nằm ngoài?', 'Cái cống nằm', 'Cái', 'nằm ngoài'], ['khoai', 'ngoài', 'oai', 'Cái ong nằm ngoài, củ gì chấm mật?', 'Cái ong nằm', 'Củ', 'chấm mật'],
    ['hanh', 'chanh', 'anh', 'Con gà cục tác lá chanh, con lợn mua gì?', 'Con gà cục tác lá', 'Con lợn mua', 'cho tôi'],
  ];
  // chuỗi câu nối vần: tiếng cuối câu trước vần với tiếng thứ hai câu sau
  const two = (a, b) => `<g transform="translate(-4 8) scale(.74)">${/^</.test(a) ? a : em(a, 50, 82, 88)}</g>${em(b, 78, 92, 42)}`;
  const CHAIN = {
    que: { ls: ['que', 'de', 'coc', 'ga'], tail: ['quê', 'học', 'nhà'], a: [two('👵', '🏡'), two('🐐', '📖'), two(COC, '🏠'), two('🐓', '🔥')] },
    nong: { ls: ['nong', 'cong', 'ong', 'khoai'], tail: ['nống', 'trong', 'ngoài'], a: ['🦶', CONG, '🐝', two('🍠', '🍯')] },
  };
  const FIX = { ca: ['la', 'co', 'đi hái'], meo: ['keo', 'banh', 'đi mua'], cua: ['rua', 'soc', 'đi thăm'], ong: ['bong', 'keo', 'đi mua'], tho: ['co', 'la', 'đi hái'], de: ['ghe', 'bong', 'đi mua'] };
  const fixS = (a, b) => `Con ${say1(a)} ${FIX[a][2]} ${say1(b)}.`;

  // ---------- câu đố
  const slash = a => `<g transform="translate(10 10) scale(.8)">${a}</g><path d="M12 88L88 12" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M12 88L88 12" stroke="#e2403a" stroke-width="9" stroke-linecap="round"/>`;
  const legs = xs => `<ellipse cx="50" cy="34" rx="42" ry="20" fill="#ffd9a8" ${S}/>` + xs.map(x => `<path d="M${x} 48v38h-9" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const wing = `<path d="M52 92C50 58 64 26 97 16q3 14-6 21 6 11-6 18 3 12-10 15-4 14-23 22z" fill="#fff" ${S}/><path d="M48 92C50 58 36 26 3 16q-3 14 6 21-6 11 6 18-3 12 10 15 4 14 23 22z" fill="#fff" ${S}/>`;
  const waves = [30, 54, 78].map((y, i) => `<path d="M8 ${y}q14-14 28 0t28 0 28 0" fill="none" stroke="${i % 2 ? '#7fd0ff' : '#2f9cf0'}" stroke-width="10" stroke-linecap="round"/>`).join('');
  const TAG = {
    haichan: ['Có hai chân.', legs([38, 66])], bonchan: ['Có bốn chân.', legs([22, 42, 62, 82])], canh: ['Có đôi cánh.', wing], boi: ['Bơi giỏi dưới nước.', waves],
    sung: ['Trên đầu có hai sừng.', `<path d="M30 60Q0 54 6 14q14 26 34 28zM70 60q30-6 24-46-14 26-34 28z" fill="#e8dcc0" ${S}/><ellipse cx="50" cy="66" rx="26" ry="28" fill="#8a8398" ${S}/><circle cx="40" cy="60" r="4" fill="${K}"/><circle cx="60" cy="60" r="4" fill="${K}"/>`],
    cay: ['Giúp bác nông dân cày ruộng.', `<path d="M2 62h96v34H2z" fill="#a9743f" ${S}/><path d="M10 74q12-8 24 0t24 0 28 0M10 88q12-8 24 0t24 0 28 0" fill="none" stroke="#7a4e25" stroke-width="5"/>${em('🧑‍🌾', 50, 62, 56)}`],
    gay: ['Sáng sớm gáy ò ó o.', `<path d="M4 88a46 46 0 0 1 92 0z" fill="#ffb03a" ${S}/><path d="M50 32V12M18 46L6 32M82 46l12-14" stroke="#ff8a2b" stroke-width="8" stroke-linecap="round"/><path d="M2 90h96" ${S}/>`],
    chuot: ['Thích rình bắt chuột.', '🐭'], mat: ['Bay tìm mật hoa.', '🌻'],
    taidai: ['Có hai tai rất dài.', `<ellipse cx="32" cy="42" rx="13" ry="38" transform="rotate(-7 32 42)" fill="#fff" ${S}/><ellipse cx="68" cy="42" rx="13" ry="38" transform="rotate(7 68 42)" fill="#fff" ${S}/><path d="M32 66l-3-44M68 66l3-44" stroke="#ffb3c7" stroke-width="9" stroke-linecap="round"/><path d="M12 98q4-30 38-30t38 30z" fill="#fff" ${S}/>`],
    nghien: ['Nghiến răng thì trời mưa.', '🌧️'], khongdi: ['Không biết đi.', slash(em('👣', 50, 82, 88))], tron: ['Tròn xoe, đá thì lăn.', `<circle cx="42" cy="54" r="32" fill="#ffd23f" ${S}/><path d="M80 30q14 22 2 46M4 96h92" fill="none" ${S}/>`],
    vang: ['Chín vàng, ăn rất ngọt.', '😋'], moc: ['Mọc ở trên cây.', '🌳'],
  };
  // có gì; phần sau dấu | là điều chưa rõ nên không dùng để phân biệt
  const HAS = {
    ga: 'haichan canh gay', vit: 'haichan canh boi', ong: 'canh mat', meo: 'bonchan chuot | boi', tho: 'bonchan taidai', de: 'bonchan sung | taidai', trau: 'bonchan sung cay | boi', coc: 'bonchan nghien | boi', rua: 'bonchan boi', ca: 'boi | khongdi canh',
    tre: 'haichan | boi', ghe: 'bonchan khongdi', bong: 'tron khongdi', xoai: 'vang moc khongdi | tron', la: 'moc khongdi', nha: 'khongdi',
  };
  const fits = (a, t) => { const [y, m = ''] = HAS[a].split('|'); return y.split(' ').includes(t) ? 1 : m.split(' ').includes(t) ? 2 : 0; };   // 1 có, 0 không, 2 chưa rõ
  const RID = {
    1: [['ga', 'haichan gay'], ['meo', 'bonchan chuot'], ['ong', 'canh mat'], ['tho', 'bonchan taidai'], ['coc', 'bonchan nghien'], ['xoai', 'moc vang'], ['bong', 'khongdi tron']],
    2: [['vit', 'canh boi'], ['rua', 'bonchan boi'], ['ghe', 'bonchan khongdi'], ['ga', 'canh haichan'], ['trau', 'sung cay']],     // phải gộp cả hai manh mối
  };
  // bạn cho câu đố: khớp nhiều nhất một phần, ưu tiên có bạn khớp từng manh mối
  const pals = (id, ks, n) => {
    const ok = G.shuffle(Object.keys(HAS).filter(a => a !== id && ks.every(k => fits(a, k) !== 2) && !ks.every(k => fits(a, k)))), out = [];
    for (const k of ks) { const a = ok.find(x => fits(x, k) && !out.includes(x)); if (a) out.push(a); }
    for (const a of ok) if (!out.includes(a)) out.push(a);
    return out.slice(0, n);
  };
  // tự ghép câu đố: [bạn được đố, cả nhóm, bốn thẻ, cặp mẫu, cặp sai]
  const BUILD = [
    ['vit', 'vit ga rua ong', 'canh boi haichan bonchan', 'canh boi', 'canh haichan'], ['trau', 'trau de tho vit', 'bonchan sung cay canh', 'sung cay', 'bonchan sung'], ['rua', 'rua vit tho de', 'bonchan boi haichan sung', 'bonchan boi', 'bonchan sung'],
    ['ghe', 'ghe bong tho nha', 'bonchan khongdi tron taidai', 'bonchan khongdi', 'khongdi tron'], ['ga', 'ga vit ong tre', 'haichan canh gay bonchan', 'canh gay', 'haichan canh'],
  ];

  const P = {
    drum: 'Mỗi tiếng, con gõ một tiếng trống nhé.', less: 'Còn thiếu tiếng trống.', more: 'Con gõ hơi nhiều rồi.', slow: 'Con nhìn đèn sáng theo từng tiếng nhé.',
    rhyme: 'Con tìm tiếng cùng vần nhé.', yes: 'Hai tiếng này cùng vần.', no: 'Hai tiếng này không cùng vần.', pair: 'Hai tranh nào cùng vần?', alone: 'Không tranh nào cùng vần với tiếng này.',
    open: 'Con lật từng thẻ rồi giải câu đố nhé.', miss: 'Thẻ này chưa hợp với bạn ấy.',
    fix: 'Con quay tranh để tiếng cuối cùng vần nhé.', next: 'Con xếp câu tiếp theo cho nối vần nhé.', tail: 'Câu sau có tiếng cùng vần với tiếng này.',
    build: 'Con chọn hai thẻ để đố về bạn này nhé.', many: 'Vẫn còn bạn khác cũng hợp câu đố này.', great: 'Câu đố này chỉ còn một bạn hợp!', end: 'Hội làng vui quá! Tai con nghe vần giỏi lắm!',
  };
  const cnt = n => `Câu này có ${N[n]} tiếng.`, len = s => s.split(' ').length;

  const CSS = `
.q_dongdao3 .K3-card.pic{width:210px;height:206px}
.q_dongdao3 .K3-card.pic .K3-p{width:168px;height:168px}
.DGD-lan{display:flex;gap:8px;min-height:138px;align-items:flex-start;justify-content:center}
.DGD-l{width:78px;display:flex;flex-direction:column;align-items:center;font-size:27px;font-weight:900;animation:K3-swap .35s;white-space:nowrap}
.DGD-l svg{width:70px;height:88px}.DGD-l.off{opacity:.35}.DGD-l span{background:#fffaf0;border-radius:12px;padding:0 6px}
.DGD-l.on svg{transform:translateY(-8px) scale(1.12);filter:drop-shadow(0 0 12px #ffd23f)}
.DGD-dr{display:flex;align-items:center;gap:30px}
.DGD-drum{width:300px;height:270px;background:none;border:0;padding:0;position:relative}.DGD-drum svg{width:100%;height:100%;overflow:visible}
.DGD-drum .st{transform-origin:250px 30px}.DGD-drum.hit .st{animation:DGD-hit .22s}.DGD-drum.hit .sk{animation:DGD-sk .22s}
@keyframes DGD-hit{50%{transform:rotate(-24deg)}}@keyframes DGD-sk{50%{transform:translateY(7px)}}
.DGD-un{width:96px;height:96px;border-radius:50%;background:#fffaf0;border:5px solid ${K};font-size:46px}
.DGD-v{display:flex;flex-direction:column;gap:18px;font-size:50px;font-weight:900}
.DGD-v div{display:flex;gap:16px;align-items:center;justify-content:center;white-space:nowrap}
.DGD-k{color:#d5298c;border-radius:14px;padding:0 6px;transition:transform .3s}
.DGD-b{width:104px;height:104px;border:6px dashed #d5298c;border-radius:24px;display:flex;align-items:center;justify-content:center}.DGD-b svg{width:86px;height:86px}
.DGD-g{display:grid;grid-template-columns:repeat(2,220px);gap:22px}.DGD-g.three{display:flex}
.DGD-t{width:210px;height:210px;border-radius:32px;background:#fffaf0;border:6px solid ${K};padding:16px;box-sizing:border-box;transition:transform .3s,background .3s,opacity .3s}
.DGD-t svg,.DGD-c svg{width:100%;height:100%}
.DGD-t.sw{animation:DGD-sw .7s 3;transform-origin:50% -30px}@keyframes DGD-sw{25%{transform:rotate(9deg)}75%{transform:rotate(-9deg)}}
.DGD-r{display:flex;gap:20px;justify-content:center}
.DGD-c{width:170px;height:170px;border-radius:28px;background:#fffaf0;border:6px solid ${K};padding:16px;box-sizing:border-box;box-shadow:0 7px 0 ${K};transition:transform .25s,background .25s}
.DGD-c .f{display:none}.DGD-c.up .f{display:inline}.DGD-c.up .q{display:none}.DGD-c:not(.up){background:#ff9f6b}.DGD-c.up{animation:DGD-flip .35s}
@keyframes DGD-flip{from{transform:rotateY(90deg)}to{transform:none}}
.DGD-c.sel,.DGD-t.sel{background:#ffe680;box-shadow:0 0 0 8px #ffb800;transform:translateY(-6px)}.DGD-c.bad{animation:K3-shake .45s}
.DGD-a{width:176px;height:176px}.DGD-wait .DGD-t{opacity:.4}.DGD-t.gone{opacity:.2;transform:scale(.7)}
.q_dongdao3 .DGD-c.g-locked,.q_dongdao3 .DGD-t.g-locked{opacity:1;filter:none}.q_dongdao3 .DGD-wait .DGD-t.g-locked{opacity:.4}.q_dongdao3 .DGD-t.gone{opacity:.2}
.DGD-w{display:flex;align-items:center;gap:22px;font-size:52px;font-weight:900;white-space:nowrap}
.DGD-w .h{width:150px;height:150px}.DGD-w .h svg{width:100%;height:100%}
.DGD-wh{width:220px;height:220px;border-radius:50%;background:#fff1a8;border:8px solid #d5298c;padding:38px;box-sizing:border-box;overflow:hidden}.DGD-wh svg{width:100%;height:100%;display:block;animation:DGD-spin .35s}
@keyframes DGD-spin{from{transform:translateY(-130%)}to{transform:none}}
.DGD-tu{width:120px;height:120px;border-radius:50%;background:#7ed957;border:6px solid ${K};box-shadow:0 7px 0 ${K};font-size:64px}
.DGD-1{padding:8px 26px;gap:16px;font-size:44px}.DGD-1 svg{width:110px;height:110px}
`;
  const lanSvg = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-14V0M-10 62h20l-4 22h-12z" fill="#ffd23f" ${S}/><path d="M-14 0h28q18 14 18 31t-18 31h-28q-18-14-18-31T-14 0z" fill="${f}" ${S}/><path d="M-10 4q-10 27 0 54M10 4q10 27 0 54" fill="none" stroke="#ffe08a" stroke-width="3"/></g>`;
  const LAN = `<svg viewBox="-36 -16 72 104">${lanSvg(0, 0, 1, '#f0525c')}</svg>`;
  const DRUMSVG = `<svg viewBox="0 0 300 270"><path d="M36 150L10 262M264 150l26 112" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M36 150L10 262M264 150l26 112" stroke="#c98a5a" stroke-width="8" stroke-linecap="round"/><path d="M40 86Q10 160 52 232q98 34 196 0 42-72 12-146z" fill="#d8343c" stroke="${K}" stroke-width="6"/><path d="M28 134q122 42 244 0M34 190q116 42 232 0" fill="none" stroke="#ffd23f" stroke-width="9"/><g class="sk"><ellipse cx="150" cy="86" rx="112" ry="38" fill="#fff1d6" stroke="${K}" stroke-width="6"/><ellipse cx="150" cy="86" rx="52" ry="17" fill="none" stroke="#e0a26c" stroke-width="5"/></g><g class="st"><path d="M262 20L172 72" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M262 20L172 72" stroke="#e0a26c" stroke-width="9" stroke-linecap="round"/><circle cx="168" cy="72" r="13" fill="#ff7a5c" stroke="${K}" stroke-width="5"/></g></svg>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dgdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd59a"/><stop offset="1" stop-color="#fff4d6"/></linearGradient></defs><rect width="1280" height="800" fill="url(#dgdSky)"/><path d="M0 470q240-90 520-30t760-30v400H0z" fill="#cfe29a"/><g opacity=".85"><path d="M60 520q14-130 0-230h60q-12 120 14 230z" fill="#9a6a42" ${S}/><path d="M-40 300q0-90 80-86 40-70 120-20 90 0 70 76 10 60-80 56-60 30-110 0-70 14-80-26z" fill="#7cbf5a" ${S}/><path d="M1080 470v-90h170v90z" fill="#ffe7c2" ${S}/><path d="M1040 384q60-10 70-60h110q12 50 70 60z" fill="#d9683f" ${S}/><path d="M1142 470v-56h46v56z" fill="#a9643a" ${S}/></g><path d="M0 600q640-70 1280 0v200H0z" fill="#efc98b"/><path d="M0 600q640-70 1280 0" fill="none" stroke="#c99a58" stroke-width="6"/><path d="M200 60q440 60 900 0" fill="none" stroke="${K}" stroke-width="4"/>${[[250, 82, '#f0525c'], [340, 92, '#ffb03a'], [950, 92, '#7ed957'], [1040, 82, '#5cc8ff']].map(([x, y, f]) => lanSvg(x, y, .7, f)).join('')}</svg>`;

  function rounds(c, lv) {
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')];
    const T = (k, cls = '') => G.el('button', 'DGD-t ' + cls, pic(art(k)));
    // vừa đọc vừa khoá mọi nút, để tiếng không chồng nhau
    const talk = async (api, f) => { const l = [...api.ctl, api.row.querySelector('.Q-ok'), c.main.querySelector('.K3-ear')]; c.lock(l, true); await f(); c.lock(l, false); };

    // gõ trống đủ số tiếng của câu
    const drum = s => () => {
      const ws = s.split(' '), n = ws.length, text = s + '.'; let k = 0, row, d;
      const add = () => { if (k > 9) return; k++; row.appendChild(G.el('div', 'DGD-l', LAN)); c.retrigger(d, 'hit'); };
      // cả câu hiện thành đèn, đèn sáng theo từng tiếng
      const lamps = async done => { row.innerHTML = ''; const e = ws.map(w => { const x = G.el('div', 'DGD-l', LAN + `<span>${w}</span>`); row.appendChild(x); return x; }); await c.say(text); for (const x of e) { x.classList.add('on'); c.retrigger(d, 'hit'); G.sfx('pop'); await c.nap(330); } if (!done) await c.nap(500); };
      return c.make({
        key: `trong-${n}-${s.normalize('NFD').replace(/[^A-Za-z]/g, '').slice(0, 9).toLowerCase()}`, label: `Gõ trống từng tiếng: ${s} (${n})`,
        build(host, api) {
          row = G.el('div', 'DGD-lan'); d = G.el('button', 'DGD-drum', DRUMSVG); d.setAttribute('aria-label', 'Trống'); const u = G.el('button', 'DGD-un', '↩️'); u.setAttribute('aria-label', 'Bớt một tiếng');
          const b = G.el('div', 'DGD-dr'); b.append(u, d); b.style.marginRight = '120px'; host.append(row, b);
          api.on(d, add); api.on(u, () => { if (k) { k--; row.lastChild.remove(); } });
        },
        ready: () => k > 0, check: () => k === n || (k < n ? 'less' : 'more'), reset: () => { k = 0; row.innerHTML = ''; }, wrong: () => { while (k < n - 1) add(); },
        solve: async fast => { row.innerHTML = ''; k = 0; if (fast) while (k < n) add(); else { await lamps(); k = n; } },
        ask: r => c.say(r ? [text, P.drum] : [P.drum, text]), explain: async r => { await c.say([P[r], P.slow]); await lamps(); }, brief: () => c.say(cnt(n)),
        after: async () => { await lamps(1); await c.say(cnt(n)); },
      });
    };
    // tiếng còn thiếu trong câu đồng dao
    const fill = ([id, kw, r, q, l1, a, b]) => () => {
      const p = G.el('div', 'K3-panel DGD-v', `<div>${l1} <span class="DGD-k">${kw}</span></div><div>${a} <span class="DGD-b">${pic('❓')}</span> ${b}</div>`), key = p.querySelector('.DGD-k'), hole = p.querySelector('.DGD-b');
      return c.choice({
        key: 'thieu-' + id, label: `${q} (${say1(id)}, vần với ${kw})`, scene: p,
        options: [id, ...odd([r], lv === 1 ? 1 : 2)].map(k => ({ k, ok: k === id, cls: 'pic', html: card(art(k)) })),
        ask: async () => { await c.say(q); await c.lit(key, P.rhyme); for (const e of cards()) await c.lit(e, say1(e._o.k)); },
        explain: async (o, el) => { await c.lit(key, kw); await c.lit(el, [say1(o.k), P.no]); }, brief: async () => { await c.lit(key, kw); await c.say([say1(id), P.yes]); },
        after: async () => { hole.innerHTML = pic(art(id)); G.sfx('pop'); await c.lit(hole, L[id]); await c.lit(key, kw); await c.lit(hole, [say1(id), P.yes]); },
      });
    };
    // tìm hai tranh cùng vần
    const pair = r => () => {
      const ok = any(WK.filter(k => rime(k) === r), 2), box = G.el('div', 'DGD-g' + (lv === 1 ? ' three' : ''));
      const Ts = G.shuffle([...ok, ...odd([r], lv === 1 ? 1 : 2)]).map(k => { const el = T(k); box.appendChild(el); return { el, k, ok: rime(k) === r }; });
      if (lv === 1) box.style.marginBottom = '120px';
      return c.tap({
        key: 'cungvan-' + (r === 'ê' ? 'ee' : r), label: `Hai tiếng cùng vần: ${ok.map(say1).join(', ')}`, scene: box, targets: Ts,
        reshuffle: () => G.shuffle([...Ts]).forEach(t => box.appendChild(t.el)),
        ask: async () => { for (const e of [...box.children]) await c.lit(e, say1(Ts.find(t => t.el === e).k)); await c.say(P.pair); },
        explain: async t => { await c.lit(t.el, [say1(t.k), P.alone]); }, brief: async () => { for (const t of Ts.filter(x => x.ok)) await c.lit(t.el, say1(t.k)); },
        found: t => c.say(say1(t.k)),
        after: async () => { const l = Ts.filter(t => t.ok); l.forEach(t => t.el.classList.add('sw')); await c.say(P.yes); },
      });
    };
    // lật từng manh mối rồi chọn lời giải
    const clue = t => G.el('button', 'DGD-c', `<svg viewBox="0 0 100 100"><g class="q">${em('❓', 50, 80, 80)}</g><g class="f">${/^</.test(TAG[t][1]) ? TAG[t][1] : em(TAG[t][1], 50, 82, 88)}</g></svg>`);
    const riddle = ([id, tags]) => () => {
      const ks = tags.split(' '), all = G.shuffle([id, ...pals(id, ks, lv === 1 ? 2 : 3)]); let sel = null, C, A, low;
      const show = () => { A.forEach((e, i) => e.classList.toggle('sel', all[i] === sel)); low.classList.toggle('DGD-wait', C.some(e => !e.classList.contains('up'))); };
      const flip = async i => { C[i].classList.add('up'); show(); await c.lit(C[i], TAG[ks[i]][0]); };
      return c.make({
        key: `do-${id}-${lv}`, label: `Câu đố: ${ks.map(k => TAG[k][0]).join(' ')} (${say1(id)})`,
        build(host, api) {
          const up = G.el('div', 'DGD-r'); low = G.el('div', 'DGD-r'); low.style.marginRight = lv === 1 ? '0' : '110px'; host.append(up, low); host.style.gap = '40px';
          C = ks.map((k, i) => { const e = clue(k); up.appendChild(e); return api.on(e, () => talk(api, () => flip(i))); });
          A = all.map(a => { const e = T(a, 'DGD-a'); low.appendChild(e); return api.on(e, async () => { const shut = C.find(x => !x.classList.contains('up')); if (shut) { c.retrigger(shut, 'bad'); return; } sel = a; show(); await talk(api, () => c.say(say1(a))); }); }); show();
        },
        ready: () => !!sel, check: () => sel === id || ks.findIndex(k => !fits(sel, k)) + 1, reset: () => { sel = null; show(); }, wrong: () => { C.forEach(e => e.classList.add('up')); sel = all.find(a => a !== id); show(); },
        solve: async fast => { for (let i = 0; i < ks.length; i++) if (fast) C[i].classList.add('up'); else await flip(i); sel = id; show(); if (!fast) await c.say(say1(id)); },
        ask: async r => { await c.say(P.open); if (r) for (let i = 0; i < ks.length; i++) if (C[i].classList.contains('up')) await flip(i); },
        explain: async r => { await c.say(say1(sel)); await flip(r - 1); await c.lit(C[r - 1], P.miss); }, brief: () => c.nap(200),
        after: async () => { G.shuffle(A).forEach(e => { if (!e.classList.contains('sel')) e.classList.add('gone'); }); for (let i = 0; i < ks.length; i++) await flip(i); await c.say(say1(id)); },
      });
    };
    // quay tranh để đổi tiếng cuối cho có vần
    const fix = a => () => {
      const [ok, bad, verb] = FIX[a], extra = odd([rime(a), rime(bad)], 2, G.shuffle(WK).sort((x, y) => (say1(y)[0] === say1(a)[0]) - (say1(x)[0] === say1(a)[0])).filter(k => k !== a)), list = [bad, ...G.shuffle([ok, ...extra])]; let i = 0, wh, h;
      if (list[1] === ok) [list[1], list[2]] = [list[2], list[1]];
      const show = () => { wh.innerHTML = pic(art(list[i])); };
      return c.make({
        key: 'doivan-' + a, label: `Đổi tiếng cuối cho có vần: ${say1(a)}, ${say1(ok)}`,
        build(host, api) {
          const p = G.el('div', 'K3-panel DGD-w'); h = G.el('span', 'h', pic(art(a))); wh = G.el('div', 'DGD-wh'); p.append(h, G.el('span', '', `Con <span class="DGD-k">${say1(a)}</span> ${verb}`), wh);
          const t = G.el('button', 'DGD-tu', '🔄'); t.setAttribute('aria-label', 'Quay tranh'); host.append(p, t); show();
          api.on(t, async () => { i = (i + 1) % list.length; show(); await talk(api, () => c.lit(wh, say1(list[i]))); });
        },
        check: () => rime(list[i]) === rime(a) || 'no', reset: () => { i = 0; show(); }, wrong: () => { i = 0; show(); },
        solve: async fast => { i = list.indexOf(ok); show(); if (!fast) { await c.say([say1(a), say1(ok), P.yes]); } },
        ask: async () => { await c.say([fixS(a, bad), P.fix]); }, explain: async () => { await c.lit(h, say1(a)); await c.lit(wh, [say1(list[i]), P.no]); }, brief: () => c.lit(h, say1(a)),
        after: () => c.lit(wh, fixS(a, ok)),
      });
    };
    // nối câu đồng dao theo vần
    const chain = id => () => {
      const { ls, tail, a } = CHAIN[id], top = G.el('div', 'K3-panel DGD-1', pic(a[0]) + `<span>${L[ls[0]].slice(0, -1)}</span>`);
      return c.order({
        key: 'noicau-' + id, label: `Xếp câu đồng dao: ${L[ls[0]]}`, scene: top, slots: ['', '', ''], slotSize: [180, 180],
        items: [1, 2, 3].map(p => ({ pos: p - 1, l: ls[p], cls: 'pic', html: card(a[p]) })),
        ask: async () => { await c.say(P.next); await c.lit(top, L[ls[0]]); for (const e of cards()) await c.lit(e, L[e._o.l]); },
        explain: async (it, pos, api) => { const e = pos ? api.slots[pos - 1] : top; await c.lit(e, [L[ls[pos]], tail[pos], P.tail]); }, brief: (it, pos) => c.say([tail[pos], L[ls[pos + 1]]]),
        placed: it => c.say(L[it.l]),
        after: async api => { await c.lit(top, L[ls[0]]); for (let p = 0; p < 3; p++) await c.lit(api.slots[p], L[ls[p + 1]]); },
      });
    };
    // tự ghép câu đố: hai thẻ sao cho chỉ một bạn hợp
    const build = ([id, grp, tags, good, bad]) => () => {
      const all = grp.split(' '), ks = G.shuffle(tags.split(' ')); let sel = [], C, A;
      const show = () => C.forEach((e, i) => e.classList.toggle('sel', sel.includes(ks[i]))), el = t => C[ks.indexOf(t)], left = () => all.filter(a => sel.every(t => fits(a, t)));
      const fold = async () => { for (const t of sel) { await c.lit(el(t), TAG[t][0]); all.forEach((a, i) => { if (!fits(a, t)) A[i].classList.add('gone'); }); G.sfx('pop'); await c.nap(350); } }, back = () => A.forEach(e => e.classList.remove('gone'));
      return c.make({
        key: 'ghepdo-' + id, label: `Tự ghép câu đố về ${say1(id)}`,
        build(host, api) {
          const up = G.el('div', 'DGD-r'), low = G.el('div', 'DGD-r'); low.style.marginRight = '110px'; host.append(up, low); host.style.gap = '40px';
          A = all.map(a => { const e = G.el('div', 'DGD-t DGD-a' + (a === id ? ' sel' : ''), pic(art(a))); up.appendChild(e); return e; });
          C = ks.map(t => { const e = clue(t); e.classList.add('up'); low.appendChild(e); return api.on(e, async () => { if (sel.includes(t)) { sel = sel.filter(x => x !== t); show(); return; } sel.push(t); if (sel.length > 2) sel.shift(); show(); await talk(api, () => c.say(TAG[t][0])); }); });
        },
        ready: () => sel.length === 2, check: () => { const f = sel.find(t => !fits(id, t)); return f || left().length === 1 || 'many'; }, reset: () => { sel = []; back(); show(); },
        wrong: () => { sel = bad.split(' '); show(); }, solve: async fast => { sel = good.split(' '); show(); if (!fast) for (const t of sel) await c.lit(el(t), TAG[t][0]); },
        ask: async r => { await c.lit(A[all.indexOf(id)], [say1(id), P.build]); },
        explain: async r => { if (r !== 'many') { await c.lit(el(r), [TAG[r][0], P.miss]); return; } await fold(); await c.say(P.many); await c.nap(600); }, brief: () => c.nap(200),
        after: async () => { await fold(); await c.say([say1(id), P.great]); },
      });
    };

    const R2 = ['a', 'eo', 'ua', 'ong', 'o', 'ê', 'oai', 'oc', 'anh', 'im'];
    if (lv === 1) { const f = any(FILL, 2); return [drum(one(DRUM[1])), fill(f[0]), pair(one(R2)), riddle(one(RID[1])), fill(f[1])]; }
    if (lv === 2) { const f = any(FILL, 2), r = any(RID[2], 2), p = one(R2); return [drum(one(DRUM[2])), fill(f[0]), riddle(r[0]), pair(p), fill(f[1]), riddle(r[1])]; }
    const f = any(Object.keys(FIX), 2), b = any(BUILD, 2), [x, y] = any(['que', 'nong'], 2);
    return [fix(f[0]), chain(x), build(b[0]), fix(f[1]), chain(y), build(b[1])];
  }

  G.Q.add({
    id: 'dongdao', fresh: true, area: 'tv', skill: 'tv.vandieu', trains: ['tv.van'],
    title: 'Hội Làng Câu Đố', icon: '🥁', who: '👵',
    story: h => `${h} ơi, hội làng mở rồi! Bà đang chờ con đấy.`,
    goals: ['Mình gõ trống và nghe đồng dao nhé.', 'Mình tìm vần và giải câu đố nhé.', 'Thử thách khó đây! Mình tự ghép vần và câu đố nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(L), ...Object.values(TAG).map(t => t[0]), ...Object.values(W).map(w => w[0]), ...FILL.flatMap(f => [f[1], f[3]]), ...Object.values(CHAIN).flatMap(x => x.tail), ...Object.values(DRUM).flat().flatMap(s => [s + '.', cnt(len(s))]), ...Object.keys(FIX).flatMap(a => [fixS(a, FIX[a][0]), fixS(a, FIX[a][1])])])],
  });
})();


// ===== Nhiệm vụ "Dự Báo Thời Tiết" (dubao) — nghe bản tin tiếng Anh, gắn thời tiết lên cửa sổ, chọn đồ hợp trời, tự dựng bản tin =====
(function () {
  G.learn.SKILLS['en.thoitiet'] = 'Thời tiết (tiếng Anh)';
  const { EN, pic, card } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const emo = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;

  // ---- tám kiểu thời tiết ----
  const VI = { sunny: 'Trời nắng.', rainy: 'Trời mưa.', windy: 'Trời có gió.', cloudy: 'Trời nhiều mây.', snowy: 'Trời có tuyết.', stormy: 'Trời có bão, có sấm sét.', hot: 'Trời nóng.', cold: 'Trời lạnh.' }, W = Object.keys(VI);
  // hình nhiễu d vẫn có thể coi là đúng với câu t thì không dùng
  const NOT = { sunny: ['hot'], hot: ['sunny'], cold: ['snowy'], snowy: ['cold'], rainy: ['stormy'], cloudy: ['rainy', 'stormy', 'snowy'], stormy: [], windy: ['stormy'] };
  const bad = (t, d) => t === d || (NOT[t] || []).includes(d), clash = (a, b) => bad(a, b) || bad(b, a);
  const others = (t, n, f = clash) => some(W.filter(d => !f(t, d)), n);
  const apart = (t, n) => { const r = []; G.shuffle([...W]).forEach(d => { if (r.length < n && ![t, ...r].some(x => clash(x, d))) r.push(d); }); return r; };

  // ---- nét vẽ ----
  const cloud = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 16q-16 0-16-14t16-14q2-18 20-18 14 0 18 12 6-4 13 0 9 4 7 12 14 0 14 11t-14 11z" fill="${f}" ${S}/></g>`;
  const sun = (x, y, r) => `<g transform="translate(${x} ${y})"><g class="DB-spin">${times(10, i => `<path d="M0 ${-r - 6}V${-r - 15}" transform="rotate(${i * 36})" stroke="#ff9d1c" stroke-width="7" stroke-linecap="round"/>`)}<circle r="${r + 16}" fill="none"/></g><circle r="${r}" fill="#ffd23f" ${S}/><path d="M${-r * .35} ${-r * .15}v1M${r * .35} ${-r * .15}v1" ${S} stroke-width="6"/><path d="M${-r * .4} ${r * .25}q${r * .4} ${r * .4} ${r * .8} 0" fill="none" ${S}/></g>`;
  const bolt = (x, y, s) => `<path class="DB-bolt" transform="translate(${x} ${y}) scale(${s})" d="M6 0L-16 32H-2L-12 62 20 24H5L18 0z" fill="#ffe23f" ${S}/>`;
  const thermo = (x, y, s, hot) => { const c = hot ? '#f0403c' : '#3f8fff', t = hot ? -50 : -14; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10-52a10 10 0 0 1 20 0V-8a18 18 0 1 1-20 0z" fill="#fff" ${S}/><circle cy="6" r="11" fill="${c}"/><path d="M0 4V${t}" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M15-46h8M15-32h8M15-18h8" ${S} stroke-width="3"/></g>`; };
  const flake = (x, y, r) => `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M0 ${-r}V${r}M${-r * .87} ${-r / 2}L${r * .87} ${r / 2}M${-r * .87} ${r / 2}L${r * .87} ${-r / 2}"/></g>`;
  const gust = (x, y, s, c = '#fff', w = 6) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H56q14 0 14-12T58-24 46-14M10 14H84q15 0 15 13T86 40 73 30M-6 28H44" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q9 2 0 7-9 2 0-10z" fill="#3f8fff" stroke="${K}" stroke-width="2.5"/>`;

  // biểu tượng 100 x 100
  const IC = {
    sunny: sun(50, 50, 25), cloudy: cloud(62, 38, .9, '#fff') + cloud(44, 66, 1, '#dfe7f0'),
    rainy: cloud(50, 38, 1.1, '#c5d2e0') + drop(26, 72, 1.3) + drop(50, 82, 1.3) + drop(74, 72, 1.3),
    stormy: cloud(50, 36, 1.1, '#6d7394') + bolt(48, 44, .85), windy: gust(4, 44, .92, K, 15) + gust(4, 44, .92, '#8fdcff', 7) + emo('🍃', 78, 34, 30),
    snowy: cloud(50, 36, 1.1, '#fff') + [[26, 72], [50, 84], [74, 72]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#3f8fff"/>${flake(0, 0, 8)}</g>`).join(''),
    hot: emo('🥵', 36, 72, 62) + thermo(82, 66, .95, 1), cold: emo('🥶', 36, 72, 62) + thermo(82, 66, .95, 0),
  };
  // khung cảnh sau cửa sổ 240 x 180
  const tree = (x, y, s, w) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="DB-tree"${w === 'windy' ? ' transform="rotate(16)"' : ''}><path d="M0 0V-34" stroke="#8a5a3b" stroke-width="9"/><circle cy="-50" r="24" fill="${w === 'snowy' ? '#eaf4ff' : '#4fb858'}" ${S}/></g></g>`;
  const BACK = {
    home: (g, w) => `<path d="M0 130Q70 104 140 128T240 122V180H0z" fill="${g}" ${S}/><path d="M42 98h56v48H42z" fill="#ffe0b0" ${S}/><path d="M32 100L70 70l38 30z" fill="${w === 'snowy' ? '#fff' : '#f0525c'}" ${S}/><path d="M62 146v-26h16v26z" fill="#8a5a3b" ${S}/>` + tree(182, 150, .95, w),
    mountains: (g, w) => `<path d="M-10 150L58 58l52 70 40-52 100 80v30H-10z" fill="#8a93b8" ${S}/><path d="M58 58L36 88l14 8 10-10 12 10 10-8zM150 76l-18 24 12 6 8-8 12 8 8-10z" fill="#fff" ${S}/><path d="M0 146Q90 126 240 146V180H0z" fill="${g}" ${S}/>` + tree(196, 160, .8, w),
    beach: (g, w) => `<path d="M0 104H240V150H0z" fill="#38a8dc" ${S}/><path d="M14 118q10-8 20 0t20 0M120 126q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M0 146Q110 122 240 142V180H0z" fill="#ffe09a" ${S}/><path d="M92 114h48l-10 14h-28z" fill="#f0525c" ${S}/><path d="M114 112V80l22 28z" fill="#fff" ${S}/><g transform="translate(196 156)"><g class="DB-tree"${w === 'windy' ? ' transform="rotate(16)"' : ''}><path d="M0 0Q-10-26 0-52" fill="none" stroke="#8a5a3b" stroke-width="9"/><path d="M0-52q-34-14-38 12 22-10 38-12 30-18 40 8-24-6-40-8-8-28 14-30-8 14-14 30z" fill="#4fb858" ${S}/></g></g>`,
    city: (g, w) => `<path d="M0 146H240V180H0z" fill="#8d93a8" ${S}/>${[[14, 74, 44, '#ff9f6b'], [64, 50, 46, '#7fb8ff'], [116, 84, 42, '#ffd27a']].map(([x, y, b, f]) => `<path d="M${x} 148V${y}h${b}v${148 - y}z" fill="${f}" ${S}/>${times(6, i => `<rect x="${x + 8 + (i % 2) * (b - 26)}" y="${y + 10 + (i >> 1) * 18}" width="10" height="10" fill="#fff" stroke="${K}" stroke-width="2"/>`)}`).join('')}<path d="M0 166H240" stroke="#fff" stroke-width="4" stroke-dasharray="16 12"/>` + tree(196, 152, .9, w),
  };
  const SKY = { sunny: '#7fd6ff', rainy: '#8ea2bb', windy: '#8fd0e0', cloudy: '#a9bacb', snowy: '#8fb0d6', stormy: '#4d5577', hot: '#ffb45c', cold: '#b9dcff' };
  const fall = (n, cls, f) => `<g class="${cls}">${times(n * 4, i => { const k = i % n; return f((k * 240) / n + (k % 2) * 8 + 8, Math.floor(i / n) * 60 - 60 + ((k * 37) % 60)); })}</g>`;
  const OVER = {
    sunny: t => sun(t === 0 ? 36 : t === 1 ? 200 : 150, 40, 23),
    rainy: (t, bk) => fall(8, 'DB-rain', (x, y) => `<path d="M${x} ${y}l-5 17" stroke="#d6efff" stroke-width="5" stroke-linecap="round"/>`) + (bk === 'beach' ? '' : `<ellipse cx="128" cy="168" rx="44" ry="7" fill="#6db5ee" ${S} stroke-width="3"/>`) + cloud(62, 26, .95, '#c5d2e0') + cloud(164, 24, 1.1, '#c5d2e0'),
    stormy: () => `<rect class="DB-flash" width="240" height="180" fill="#fff" opacity="0"/>` + fall(6, 'DB-rain', (x, y) => `<path d="M${x} ${y}l-9 17" stroke="#b9cdf0" stroke-width="4" stroke-linecap="round"/>`) + bolt(116, 34, 1.15) + bolt(206, 32, .7) + cloud(58, 26, 1.1, '#6d7394') + cloud(160, 24, 1.25, '#6d7394'),
    windy: () => `<g class="DB-gust">${gust(16, 38, .95)}${gust(128, 56, .8)}</g><g class="DB-leaf">${emo('🍃', 46, 108, 24)}${emo('🍂', 128, 50, 22)}${emo('🍃', 104, 118, 20)}</g>`,
    cloudy: () => `<g class="DB-cloud">${cloud(46, 30, .95, '#fff')}${cloud(128, 26, 1.1, '#eef3f8')}${cloud(204, 38, .95, '#fff')}${cloud(88, 58, .8, '#dfe7f0')}${cloud(170, 66, .75, '#dfe7f0')}</g>`,
    snowy: () => fall(7, 'DB-snow', (x, y) => flake(x, y, 6)) + cloud(62, 24, .95, '#fff') + cloud(168, 24, 1.05, '#fff'),
    hot: () => `<g class="DB-heat">${[24, 60, 96].map(x => `<path d="M${x} 62q-9-10 0-20t0-20" fill="none" stroke="#f0525c" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>` + emo('🥵', 146, 74, 60) + thermo(212, 72, 1.05, 1),
    cold: () => `<path d="M0 0H240V10l-9 20-9-20-10 32-10-32-11 18-10-18-12 38-12-38-10 22-10-22-12 34-12-34-10 18-10-18-12 38-12-38-10 22-10-22-12 32-12-32-9 18z" fill="#eefaff" ${S} stroke-width="3"/><g class="DB-shiver">${emo('🥶', 146, 92, 56)}</g>` + thermo(212, 96, .95, 0),
  };
  const view = (bk, w, t) => `<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice"><rect width="240" height="180" fill="${SKY[w] || '#d3e2ef'}"/>${t === 2 ? '<rect width="240" height="180" fill="#2a2a6a" opacity=".55"/><path d="M36 20a18 18 0 1 0 14 30 20 20 0 0 1-14-30z" fill="#ffe89a"/>' : ''}${BACK[bk](w === 'snowy' ? '#f4faff' : '#7ed06a', w)}${w ? OVER[w](t, bk) : ''}</svg>`;
  const T = ['morning', 'afternoon', 'evening'];
  const arc = t => `<svg viewBox="0 0 64 44"><path d="M6 38a26 30 0 0 1 52 0" fill="none" stroke="#8d80ab" stroke-width="3" stroke-dasharray="5 5"/><path d="M2 40H62" ${S}/>${t === 2 ? `<path d="M32 6a13 13 0 1 0 12 18 14 14 0 0 1-12-18z" fill="#9aa7ff" ${S} stroke-width="3"/>` : `<circle cx="${t ? 48 : 13}" cy="${t ? 16 : 25}" r="10" fill="#ffc21c" ${S} stroke-width="3"/>`}</svg>`;

  // cửa sổ trường quay: có thể kéo rèm che, khi đúng thì mở rèm và trời "sống" dậy
  const win = (bk, { w, t, on, cls = '', curtain, tag }) => {
    const e = G.el('div', `DB-w ${cls}${on ? ' on' : ''}${curtain ? ' shut' : ''}`, `<div class="DB-v">${view(bk, w, t)}${curtain ? '<i class="DB-c"></i><i class="DB-c r"></i><b class="DB-q">?</b>' : ''}<span class="DB-s"></span></div>${tag ? `<div class="DB-tag">${tag}</div>` : ''}`);
    e.live = w2 => { e.querySelector('svg').outerHTML = view(bk, w2, t); e.classList.add('on'); e.classList.remove('shut'); };
    return e;
  };

  // ---- đồ mang theo: n = tên tiếng Anh, main = hợp nhất với, also = cũng dùng được (không làm hình nhiễu) ----
  const THING = {
    umbrella: { n: 'an umbrella', a: '☂️', main: ['rainy'], also: ['stormy', 'sunny', 'hot', 'snowy'], use: 'Cái ô để che mưa.' },
    raincoat: { n: 'a raincoat', a: `<path d="M36 26Q50 2 64 26L86 60 72 70 68 56V92H32V56L28 70 14 60z" fill="#ffd23f" ${S}/><ellipse cx="50" cy="26" rx="11" ry="12" fill="#a87a12" ${S}/><path d="M50 40V90" ${S}/><circle cx="58" cy="54" r="2.5" fill="${K}"/><circle cx="58" cy="70" r="2.5" fill="${K}"/>${drop(14, 24)}${drop(86, 22)}${drop(88, 84)}`, main: ['rainy'], also: ['stormy', 'windy', 'cold', 'snowy', 'cloudy'], use: 'Áo mưa để mặc khi trời mưa.' },
    wellies: { n: 'wellies', a: `<path d="M16 14H42V60Q58 62 58 80V86H16z" fill="#f0525c" ${S}/><path d="M50 14H76V60Q92 62 92 80V86H50z" fill="#ff7a85" ${S}/><path d="M16 24H42M50 24H76" stroke="#fff" stroke-width="5"/><path d="M12 88H60M48 88H96" ${S} stroke-width="7"/>`, main: ['rainy'], also: ['stormy', 'snowy', 'cloudy'], use: 'Đôi ủng để lội nước mưa.' },
    coat: { n: 'a coat', a: '🧥', main: ['cold', 'snowy'], also: ['windy', 'rainy', 'stormy', 'cloudy'], use: 'Áo ấm để mặc khi trời lạnh.' },
    scarf: { n: 'a scarf', a: '🧣', main: ['cold', 'snowy'], also: ['windy', 'stormy', 'cloudy'], use: 'Khăn quàng giữ ấm cổ khi trời lạnh.' },
    gloves: { n: 'gloves', a: '🧤', main: ['cold', 'snowy'], also: [], use: 'Găng tay giữ ấm khi trời lạnh.' },
    sunglasses: { n: 'sunglasses', a: '🕶️', main: ['sunny'], also: ['hot', 'snowy'], use: 'Kính râm để đeo khi trời nắng.' },
    sunhat: { n: 'a sun hat', a: '👒', main: ['sunny'], also: ['hot'], use: 'Mũ rộng vành để che nắng.' },
    kite: { n: 'a kite', a: '🪁', main: ['windy'], also: ['sunny', 'cloudy'], use: 'Con diều cần có gió để bay.' },
    fan: { n: 'a fan', a: `<path d="M50 60V88" ${S} stroke-width="8"/><path d="M28 90H72" ${S} stroke-width="8"/><circle cx="50" cy="38" r="32" fill="#e6f6ff" ${S}/>${[0, 120, 240].map(r => `<path transform="rotate(${r} 50 38)" d="M50 38Q34 24 46 12 62 12 50 38z" fill="#3f8fff" ${S} stroke-width="3"/>`).join('')}<circle cx="50" cy="38" r="6" fill="#ffd23f" ${S} stroke-width="3"/>`, main: ['hot'], also: ['sunny'], use: 'Cái quạt làm mát khi trời nóng.' },
    icecream: { n: 'an ice cream', a: '🍦', main: ['hot'], also: ['sunny'], use: 'Kem lạnh ăn khi trời nóng.' },
  }, TK = Object.keys(THING), fits = w => TK.filter(k => THING[k].main.includes(w)), unfit = w => TK.filter(k => !THING[k].main.includes(w) && !THING[k].also.includes(w));
  const PAIRS = [['rainy', 'sunny'], ['cold', 'hot'], ['rainy', 'hot'], ['windy', 'rainy'], ['windy', 'hot']];

  // ---- câu đọc ----
  const Q1 = EN('What is the weather like?'), is = w => EN(`It is ${w}.`), isnt = w => EN(`It is not ${w}.`), inT = t => EN(`In the ${T[t]}`), at = (t, w) => EN(`In the ${T[t]} it is ${w}.`), nm = k => EN(THING[k].n);
  const PLACE = { mountains: ['in the', ['snowy', 'cold', 'windy', 'cloudy']], beach: ['at the', ['sunny', 'hot', 'windy']], city: ['in the', ['rainy', 'stormy', 'cloudy']] }, where = (p, w) => EN(`It is ${w} ${PLACE[p][0]} ${p}.`), NIGHT = ['rainy', 'windy', 'cloudy', 'snowy', 'stormy', 'cold'];
  const P = {
    nghe: 'Con nghe bản tin rồi chọn hình đúng nhé.', pic: 'Hình này là', news: 'Bản tin nói', say: 'Con nói to như trên ti vi nhé.',
    nhin: 'Con nhìn ra cửa sổ. Bạn nào nói đúng?', look: 'Con nhìn lại cửa sổ nhé.', means: 'Bạn này nói là',
    tim: 'Con tìm hết cửa sổ có trời như vậy nhé.', xep: 'Món này hợp với trời nào? Con cho vào rổ nhé.',
    ban: 'Con nghe rồi gắn thời tiết vào từng cửa sổ nhé.', put: 'Ở đây con gắn', again: 'Con nghe lại câu này nhé.',
    mang: 'Con nên mang gì đi chơi?', other: 'Trời này không cần món đó.', time: 'Con nghe kỹ buổi nào nhé.', mangT: 'Con chọn đồ cho buổi này nhé.',
    loai: 'Con nghe trời không phải thế nào nhé.', con: 'Vậy trời thế nào?', khong: 'Bản tin nói trời không như hình này.', brieft: 'Bỏ hai hình đó đi, còn lại một hình.',
    soan: 'Giờ con tự dựng bản tin. Nói buổi sáng trước nhé.', order: 'Nói buổi nào trước, rồi nói thời tiết buổi đó.', chose: 'Con chọn',
    vali: 'Con xếp vào vali hai món cho hai buổi nhé.', less: 'Mỗi buổi cần một món. Con nghe lại nhé.', no: 'Hôm nay chưa cần món này.', ready: 'Vali đủ đồ rồi! Mình đi thôi!',
    end: 'Bản tin thời tiết hay quá! Con là người dẫn giỏi!',
  };

  const CSS = `
.DB-w{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;border-radius:30px;font-family:inherit}
.DB-v{position:relative;width:240px;height:184px;border:9px solid #fff;outline:5px solid ${K};border-radius:22px;overflow:hidden;box-shadow:0 9px 0 5px ${K};box-sizing:border-box;background:#d3e2ef}
.DB-v svg{display:block;width:100%;height:100%}
.DB-w.big .DB-v{width:480px;height:350px;border-width:14px}.DB-w.mid .DB-v{width:300px;height:226px}
.DB-tag{margin-top:12px;background:#fffaf0;border:4px solid ${K};border-radius:18px;padding:0 14px;height:46px;display:flex;align-items:center;gap:8px;font-size:28px;font-weight:900;color:${K}}.DB-tag svg{width:54px;height:38px}
.DB-c{position:absolute;top:0;bottom:0;left:0;width:51%;background:repeating-linear-gradient(90deg,#e8475c 0 26px,#c9304a 26px 44px);border-right:5px solid ${K};transition:transform 1s ease-in;box-sizing:border-box}.DB-c.r{left:auto;right:0;border-right:0;border-left:5px solid ${K}}
.DB-q{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px;border-radius:50%;background:#ffd23f;border:6px solid ${K};box-sizing:border-box;font-size:80px;line-height:106px;text-align:center;transition:transform .3s;color:${K}}
.DB-w:not(.shut) .DB-c{transform:translateX(-92%)}.DB-w:not(.shut) .DB-c.r{transform:translateX(92%)}.DB-w:not(.shut) .DB-q{transform:scale(0)}
.DB-w svg g,.DB-w svg path,.DB-w svg rect{animation-play-state:paused}
.DB-w.on .DB-rain{animation:DB-fall .55s linear infinite}.DB-w.on .DB-snow{animation:DB-fall 3s linear infinite}
.DB-w.on .DB-spin{animation:DB-spin 14s linear infinite}.DB-w.on .DB-bolt{animation:DB-bolt 1.6s infinite}.DB-w.on .DB-flash{animation:DB-flash 1.6s infinite}
.DB-w.on .DB-tree{animation:DB-sway 3s ease-in-out infinite}.DB-w.on .DB-tree[transform]{animation:DB-bend .7s ease-in-out infinite}
.DB-w.on .DB-gust{animation:DB-gust 1.6s ease-in-out infinite}.DB-w.on .DB-leaf{animation:DB-leaf 2.2s linear infinite}.DB-w.on .DB-cloud{animation:DB-gust 5s ease-in-out infinite}
.DB-w.on .DB-heat{animation:DB-heat 1.2s ease-in-out infinite}.DB-w.on .DB-shiver{animation:DB-shiver .16s linear infinite}
@keyframes DB-fall{to{transform:translateY(60px)}}@keyframes DB-spin{to{transform:rotate(360deg)}}@keyframes DB-bolt{0%,30%,60%,100%{opacity:1}15%,45%{opacity:.15}}@keyframes DB-flash{0%,30%,60%,100%{opacity:0}15%,45%{opacity:.5}}
@keyframes DB-sway{50%{transform:rotate(3deg)}}@keyframes DB-bend{0%,100%{transform:rotate(10deg)}50%{transform:rotate(26deg)}}@keyframes DB-gust{50%{transform:translateX(16px)}}@keyframes DB-leaf{0%{transform:translate(-90px,10px)}50%{transform:translate(50px,-14px)}100%{transform:translate(220px,12px)}}@keyframes DB-heat{50%{transform:translateY(-9px)}}@keyframes DB-shiver{50%{transform:translateX(4px)}}
.DB-row{display:flex;gap:34px;justify-content:center}.DB-row.g3,.DB-row.g2{margin-bottom:90px}.DB-row.g3{display:grid;grid-template-columns:repeat(3,240px);margin-left:20px;gap:26px 24px}.DB-row.g2{display:grid;grid-template-columns:repeat(2,300px);gap:26px 36px}
.DB-s{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.DB-tray{display:flex;gap:16px;min-height:112px;padding:8px 20px}
.DB-tray.four{display:grid;grid-template-columns:104px 104px;grid-auto-rows:104px;box-sizing:content-box;width:222px;height:222px;padding:10px 14px;gap:14px;justify-content:start;align-content:start}
.DB-st{width:104px;height:104px;border-radius:26px;background:#fffaf0;border:5px solid ${K};padding:7px;box-sizing:border-box;box-shadow:0 5px 0 ${K}}.DB-st svg{width:100%;height:100%;overflow:visible}
.DB-v:has(.Q-drag){overflow:visible}
.DB-w.over .DB-v{outline-color:#ffb800;outline-width:9px}
.DB-bag{position:relative;width:360px;height:190px;border-radius:30px;background:#c97b3c;border:6px solid ${K};box-shadow:0 9px 0 ${K},inset 0 0 0 12px #e8a663;display:flex;align-items:center;justify-content:center;gap:18px;margin-top:26px}
.DB-bag:before{content:'';position:absolute;top:-32px;left:120px;width:108px;height:26px;border:8px solid ${K};border-bottom:0;border-radius:18px 18px 0 0}
.DB-bag.over{background:#e09a55}.DB-bag.bye{animation:DB-hop .6s 3}@keyframes DB-hop{50%{transform:translateY(-22px) rotate(4deg)}}
.q_dubao3 .K3-card.w{min-width:0;width:142px;padding:2px;height:146px;font-size:25px}.q_dubao3 .K3-card.w .K3-p{width:84px;height:84px}
.q_dubao3 .K3-slot i .K3-p{width:62px;height:62px}.q_dubao3 .K3-slot i{font-size:22px;font-weight:900;color:${K};flex-direction:column}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#4a5fc4"/><path d="M0 0H1280V640H0z" fill="#5f7be0"/>${times(9, i => `<path d="M${i * 160} 0V640" stroke="#556fd4" stroke-width="10"/>`)}<circle cx="640" cy="330" r="330" fill="#7391f0"/><circle cx="640" cy="330" r="240" fill="#84a2f8"/><path d="M0 640H1280V800H0z" fill="#3a3f7c"/><path d="M0 640H1280" stroke="${K}" stroke-width="6"/><ellipse cx="640" cy="716" rx="480" ry="60" fill="#4b52a0"/>${[250, 1010].map((x, i) => `<path d="M${x} 0V34" stroke="${K}" stroke-width="10"/><path d="M${x - 34} 34H${x + 34}L${x + 46} 84H${x - 46}z" fill="#3c3a52" stroke="${K}" stroke-width="5"/><path d="M${x - 40} 86H${x + 40}L${x + (i ? 0 : 190)} 640H${x - (i ? 190 : 0)}z" fill="#fff6c0" opacity=".16"/>`).join('')}<g transform="translate(1150 560)"><path d="M0 60L-44 190M0 60L44 190M0 60V190" stroke="${K}" stroke-width="12"/><rect x="-60" y="-20" width="110" height="80" rx="14" fill="#3c3a52" stroke="${K}" stroke-width="6"/><circle cx="-76" cy="20" r="28" fill="#8fdcff" stroke="${K}" stroke-width="6"/><circle cx="26" cy="0" r="8" fill="#ff4a4a"/></g></svg>`;

  function rounds(c, lv) {
    const backs = some(['home', 'mountains', 'beach', 'city'], 4), tell = async t => { await c.say([P.say, t]); await c.nap(1500); };
    // nghe câu, chọn hình; đúng thì rèm mở
    const nghe = (w, n, i) => () => {
      const e = win(backs[i % 4], { cls: 'big', curtain: 1 });
      return c.choice({
        key: 'nghe-' + w, label: `Nghe: It is ${w}`, scene: e, options: [w, ...others(w, n - 1, lv === 1 ? clash : bad)].map(x => ({ x, ok: x === w, cls: 'pic', html: card(IC[x]) })),
        ask: r => c.say(r ? [Q1, is(w)] : [P.nghe, Q1, is(w)]), explain: async (o, el) => { await c.lit(el, [P.pic, VI[o.x], is(o.x)]); await c.say([P.news, is(w)]); }, brief: () => c.say([is(w), VI[w]]),
        after: async () => { e.live(w); G.sfx('star'); if (i) { await c.nap(900); await c.say(is(w)); } else await tell(is(w)); await c.nap(600); },
      });
    };
    // nhìn trời thật, chọn bạn nói đúng
    const nhin = (w, face = some(['🐸', '🦊', '🐻', '🐵', '🐼'], 3)) => () => c.choice({
      key: 'nhin-' + w, label: `Nhìn cửa sổ, chọn câu It is ${w}`, scene: win(one(backs), { w, on: 1, cls: 'big' }),
      options: [w, ...others(w, 2)].map((x, i) => ({ x, ok: !i, cls: 'pic', html: `<span class="K3-p" data-w="${x}">${pic(face[i])}</span>${x}` })),
      ask: async () => { await c.say([P.nhin, Q1]); for (const s of [...document.querySelectorAll('.q_dubao3 [data-w]')]) await c.lit(s.parentNode, is(s.dataset.w)); },
      explain: async (o, el) => { await c.lit(el, [P.means, VI[o.x]]); await c.say(P.look); }, brief: () => c.say([VI[w], is(w)]), after: () => tell(is(w)),
    });
    // tìm hết cửa sổ có thời tiết vừa nghe
    const tim = (w, n) => () => {
      const box = G.el('div', 'DB-row ' + (n > 4 ? 'g3' : 'g2')), wr = others(w, n - 2), B = G.shuffle(['home', 'mountains', 'beach', 'city', 'home', 'mountains']);
      const TT = G.shuffle([w, w, ...(wr.length < n - 2 ? [...wr, ...wr].slice(0, n - 2) : wr)].map((x, i) => { const el = win(B[i], { w: x, cls: n > 4 ? '' : 'mid' }); return { el, x, ok: x === w }; })); TT.forEach(t => box.appendChild(t.el));
      return c.tap({
        key: 'tim-' + w, label: `Tìm cửa sổ: It is ${w}`, scene: box, targets: TT, reshuffle: () => G.shuffle(TT).forEach(t => box.appendChild(t.el)),
        ask: () => c.say([is(w), P.tim]), found: async t => { t.el.classList.add('on'); await c.say(is(w)); }, explain: async t => { await c.lit(t.el, [P.pic, VI[t.x]]); await c.say([P.news, is(w)]); }, after: () => c.say(VI[w]),
      });
    };
    const xep = (a, b) => () => c.sort({
      key: `xep-${a}-${b}`, label: `Đồ cho trời ${a} và ${b}`, bins: [a, b].map(x => ({ id: x, html: card(IC[x], x) })),
      items: [a, b].flatMap(x => some(fits(x).filter(k => k !== 'umbrella'), 2).map(k => ({ k, bin: x, html: card(THING[k].a) }))),
      ask: () => c.say([P.xep, is(a), is(b)]), show: it => c.say(nm(it.k)), explain: async (it, bin, api) => { await c.lit(api.el, THING[it.k].use); await c.say(is(it.bin)); },
    });
    // gắn thời tiết lên nhiều cửa sổ. parts: [{ w, say, bk, t, tag }]
    const ban = (key, label, parts) => () => {
      let box, tray, W1, ST; const right = parts.map(p => p.w), ex = G.shuffle(W.filter(d => !right.some(t => bad(t, d)))).slice(0, 2);
      const inn = i => W1[i].querySelector('.DB-s'), got = i => inn(i).firstChild, put = (s, i) => { if (i < 0) return tray.appendChild(s); const old = got(i); if (old && old !== s) tray.appendChild(old); inn(i).appendChild(s); };
      const read = async () => { for (let i = 0; i < parts.length; i++) await c.lit(W1[i], parts[i].say); };
      return c.make({
        key, label,
        build(host, api) {
          box = G.el('div', 'DB-row'); tray = G.el('div', 'K3-panel DB-tray'); host.append(box, tray);
          W1 = parts.map(p => win(p.bk, { t: p.t, cls: parts.length < 3 ? 'mid' : '', tag: p.tag })); box.append(...W1);
          ST = G.shuffle([...right, ...ex]).map(w => {
            const s = G.el('button', 'DB-st', pic(IC[w])); s.w = w; tray.appendChild(s);
            return api.drag(s, { targets: () => W1, drop: t => put(s, W1.indexOf(t)), tap: () => put(s, s.parentNode === tray ? W1.findIndex((_, i) => !got(i)) : -1) });
          });
          tray.style.minWidth = ST.length * 120 + 'px';
        },
        ready: () => W1.every((_, i) => got(i)), check: () => { const i = right.findIndex((w, j) => got(j).w !== w); return i < 0 || { i }; }, reset: () => ST.forEach(s => tray.appendChild(s)),
        solve: async fast => { for (let i = 0; i < right.length; i++) { if (!fast) { await c.lit(W1[i], parts[i].say); G.sfx('pop'); } put(ST.find(s => s.w === right[i]), i); if (!fast) await c.nap(300); } },
        wrong: () => right.forEach((w, i) => put(ST.find(s => s.w === right[(i + 1) % right.length]), i)),
        ask: async r => { if (!r) await c.say(P.ban); await read(); }, explain: async ({ i }) => { await c.lit(W1[i], [P.put, VI[got(i).w]]); await c.say(P.again); await c.lit(W1[i], parts[i].say); },
        after: async () => { ST.forEach(s => s.remove()); for (let i = 0; i < W1.length; i++) { W1[i].live(right[i]); G.sfx('star'); await c.lit(W1[i], parts[i].say); } await c.nap(500); },
      });
    };
    const map = () => { const [p, q] = some(Object.keys(PLACE), 2), a = one(PLACE[p][1]), b = one(PLACE[q][1].filter(x => !clash(x, a))); return ban(`noi-${p}-${a}-${q}-${b}`, `Bản đồ: ${p} ${a}, ${q} ${b}`, [[p, a], [q, b]].map(([k, w]) => ({ w, bk: k, say: where(k, w), tag: k }))); };
    const day = (ws, bk) => ban('buoi-' + ws.join('-'), 'Bản tin: ' + ws.map((w, i) => `${T[i]} ${w}`).join(', '), ws.map((w, t) => ({ w, t, bk, say: at(t, w), tag: arc(t) + T[t] })));
    const two = (a, b, o = {}) => { const box = G.el('div', 'DB-row'), e = [a, b].map((w, t) => win(o.bk || 'home', { w, t, on: 1, cls: o.cls ?? 'mid', tag: arc(t) + T[t] })); box.append(...e); return { box, e }; };
    // trời thế này mang gì
    const mang = w => () => c.choice({
      key: 'mang-' + w, label: `It is ${w}: chọn đồ mang theo`, scene: win(one(backs), { w, on: 1, cls: 'big' }), options: [one(fits(w)), ...some(unfit(w), 2)].map((k, i) => ({ k, ok: !i, cls: 'pic', html: card(THING[k].a) })),
      ask: () => c.say([is(w), P.mang]), explain: async (o, el) => { await c.lit(el, [nm(o.k), THING[o.k].use]); await c.say([P.other, VI[w]]); }, brief: () => c.say(VI[w]), after: el => c.say([is(w), ...(el && el._o ? [nm(el._o.k), THING[el._o.k].use] : [])]),
    });
    // bản tin hai buổi, hỏi đồ cho một buổi (cửa sổ kéo rèm: phải nhớ lời)
    const mang2 = ([a, b], t) => () => {
      const ws = [a, b], w = ws[t], x = ws[1 - t], box = G.el('div', 'DB-row'), e = ws.map((_, i) => win('beach', { t: i, cls: 'mid', curtain: 1, tag: arc(i) + T[i] })); box.append(...e);
      const lure = one(fits(x).filter(k => unfit(w).includes(k))), k0 = one(fits(w)), k2 = one(unfit(w).filter(k => k !== lure && !fits(x).includes(k)));
      const read = async () => { for (const i of [0, 1]) await c.lit(e[i], at(i, ws[i])); };
      return c.choice({
        key: `mang-${T[t]}-${a}-${b}`, label: `${a} rồi ${b}: đồ cho ${T[t]}`, scene: box, options: [k0, lure, k2].map((k, i) => ({ k, ok: !i, cls: 'pic', html: card(THING[k].a) })),
        ask: async () => { await read(); await c.lit(e[t], [P.mangT, inT(t)]); }, explain: async (o, el) => { await c.lit(el, THING[o.k].use); await c.say(P.time); await c.lit(e[t], at(t, w)); }, brief: () => c.say([at(t, w), VI[w]]),
        after: async () => { ws.forEach((v, i) => e[i].live(v)); G.sfx('star'); await c.say([at(t, w), nm(k0), THING[k0].use]); },
      });
    };
    // loại trừ: không phải ..., không phải ...
    const loai = w => () => {
      const e = win(one(backs), { cls: 'big', curtain: 1 }), no = apart(w, 2);
      return c.choice({
        key: 'loai-' + w, label: `Không ${no[0]}, không ${no[1]}: còn ${w}`, scene: e, options: [w, ...no].map(x => ({ x, ok: x === w, cls: 'pic', html: card(IC[x]) })),
        ask: () => c.say([P.loai, ...no.map(isnt), P.con]), explain: async (o, el) => { await c.lit(el, [P.khong, isnt(o.x)]); }, brief: () => c.say([...no.map(isnt), P.brieft]), after: async () => { e.live(w); G.sfx('star'); await c.nap(700); await c.say([is(w), VI[w]]); },
      });
    };
    // tự dựng bản tin hai buổi từ các thẻ
    const soan = (a, b) => () => {
      const { box } = two(a, b, { bk: one(['home', 'mountains', 'city']) }), ex = one(W.filter(x => !clash(x, a) && !clash(x, b))), tm = t => ({ html: `<span class="K3-p">${arc(t)}</span>${T[t]}`, say: inT(t), pos: t * 2 }), wt = (w, pos) => ({ html: card(IC[w], w), say: is(w), pos });
      return c.order({
        key: `soan-${a}-${b}`, label: `Dựng bản tin: ${a} rồi ${b}`, scene: box, slots: ['', '', '', ''], slotSize: [140, 104], reask: P.look, items: [tm(0), wt(a, 1), tm(1), wt(b, 3), wt(ex)].map(o => ({ ...o, cls: 'w' })),
        ask: () => c.say(P.soan), explain: o => c.say([P.chose, o.say, P.order]), brief: () => c.say([at(0, a), at(1, b)]), placed: o => c.say(o.say), after: async () => { await c.say([at(0, a), at(1, b)]); await tell(at(0, a)); },
      });
    };
    // xếp vali cho cả hai buổi
    const vali = ([a, b]) => () => {
      const need = [one(fits(a)), one(fits(b))], ex = some(unfit(a).filter(k => unfit(b).includes(k)), 2); let bag, tray, ST, tw;
      const home = s => tray.appendChild(s), read = async () => { for (const i of [0, 1]) await c.lit(tw.e[i], at(i, [a, b][i])); }, pack = k => bag.appendChild(ST.find(s => s.k === k));
      return c.make({
        key: `vali-${a}-${b}`, label: `Xếp vali: ${a} rồi ${b}`,
        build(host, api) {
          tw = two(null, null, { cls: '' }); bag = G.el('div', 'DB-bag'); tray = G.el('div', 'K3-panel DB-tray four');
          const low = G.el('div', 'DB-row'); low.style.cssText = 'align-items:center;margin-right:100px'; low.append(bag, tray); host.append(tw.box, low);
          ST = G.shuffle([...need, ...ex]).map(k => { const s = G.el('button', 'DB-st', pic(THING[k].a)); s.k = k; tray.appendChild(s); return api.drag(s, { targets: () => [bag, tray], drop: t => t && t.appendChild(s), tap: () => (s.parentNode === tray ? bag : tray).appendChild(s) }); });
        },
        ready: () => bag.children.length > 0, check: () => { const x = [...bag.children].find(s => !need.includes(s.k)); return x ? { x } : bag.children.length === 2 || {}; }, reset: () => ST.forEach(home),
        solve: async fast => { for (const i of [0, 1]) { if (!fast) { await c.lit(tw.e[i], at(i, [a, b][i])); G.sfx('pop'); } pack(need[i]); if (!fast) await c.say(THING[need[i]].use); } }, wrong: () => { pack(need[0]); pack(ex[0]); },
        ask: async () => { await read(); await c.say(P.vali); }, explain: async ({ x }) => { if (x) await c.lit(x, [P.no, THING[x.k].use]); else await c.say(P.less); await read(); },
        after: async () => { [a, b].forEach((w, i) => tw.e[i].live(w)); bag.classList.add('bye'); await c.say([...need.map(nm), P.ready]); },
      });
    };

    const w = G.shuffle([...W]);
    if (lv === 1) return [nghe(w[0], 2, 0), xep(...one([['rainy', 'sunny'], ['cold', 'hot'], ['snowy', 'hot']])), nghe(w[1], 2, 1), tim(w[2], 4), nghe(w[3], 3, 2)];
    if (lv === 2) return [nghe(w[0], 3, 0), nhin(w[1]), map(), mang(one(['sunny', 'rainy', 'windy', 'cold', 'hot', 'snowy'])), tim(w[2], 6), map()];
    const land = one(['home', 'mountains', 'city']), [p, q] = some(PAIRS, 2), t = one([0, 1]), days = () => { let d; do d = apart(null, 2); while (d.includes('snowy') && (d.includes('hot') || d.includes('sunny'))); return d; };
    const d3 = days(), n3 = one(NIGHT.filter(x => !d3.includes(x) && !(x === 'snowy' && (d3.includes('hot') || d3.includes('sunny')))));
    return [day(days(), land), loai(w[0]), mang2(t ? p : [...p].reverse(), t), soan(...days()), vali(one([q, [...q].reverse()])), day([...d3, n3], land)];
  }

  G.Q.add({
    id: 'dubao', fresh: true, area: 'en', skill: 'en.thoitiet', trains: ['en.tu', 'en.ngay'],
    title: 'Dự Báo Thời Tiết', icon: '🌦️', who: '🐧',
    story: h => `${h} ơi, đài của cánh cụt cần người dẫn bản tin thời tiết!`,
    goals: ['Mình nghe trời nắng hay mưa nhé.', 'Mình gắn thời tiết lên bản đồ nhé.', 'Thử thách khó đây! Con nghe bản tin hai buổi nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(VI), ...TK.map(k => THING[k].use), Q1, ...W.flatMap(w => [is(w), isnt(w), at(0, w), at(1, w)]), ...NIGHT.map(w => at(2, w)), inT(0), inT(1), ...TK.map(nm), ...Object.keys(PLACE).flatMap(p => PLACE[p][1].map(w => where(p, w)))],
  });
})();


// ===== Nhiệm vụ "Đúng Hay Bịa?" (dungbia) — bé TỰ đọc câu ngắn toàn từ ghép âm được, rồi xét câu có đúng với tranh không =====
// Câu không được đọc hộ khi hỏi. Mức 1, 2: chạm loa thì nghe âm rời của từng từ để tự ghép. Trả lời xong mới đọc cả câu.
(function () {
  const { EN } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', l: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', v: 'vvv', x: 'ks' };
  const sounds = w => [...w].map(x => EN(SND[x]));

  // ---------- tranh: khung 200x200, sàn ở y = 184 ----------
  const AN = { cat: ['🐱', '#ffc048'], dog: ['🐶', '#c98a5a'], pig: ['🐷', '#ff9fb8'], hen: ['🐔', '#fff'], fox: ['🦊', '#ff8a3d'], bat: ['🦇', ''] }, ANI = Object.keys(AN);
  // một con vật ngồi, chân ở (x, y)
  const fig = (a, x, y, nap, up) => {
    const [e, col] = AN[a], t = (s, dy) => `<text x="${x}" y="${y - dy}" font-size="${s}" text-anchor="middle">${e}</text>`;
    const g = a === 'bat' ? t(78, up ? 34 : 4) : `<path d="M${x - 24} ${y}Q${x - 28} ${y - 44} ${x} ${y - 46}Q${x + 28} ${y - 44} ${x + 24} ${y}Z" fill="${col}" ${L}/><ellipse cx="${x}" cy="${y - 13}" rx="12" ry="11" fill="#fff" opacity=".65"/><path d="M${x - 22} ${y - 26}l-11 13M${x + 22} ${y - 26}l11 13" ${L}/>${t(60, 38)}`;
    return `<g class="DB-f">${nap ? `<g transform="rotate(-24 ${x} ${y - 30})">${g}</g><text x="${x + 24}" y="${y - 78}" font-size="38" text-anchor="middle">💤</text>` : g}</g>`;
  };
  const wheel = x => `<circle cx="${x}" cy="172" r="15" fill="#55506b" ${L}/><circle cx="${x}" cy="172" r="5" fill="#fff"/>`, RED = '#f0402f';
  // on: mặt ngồi trên; in: chân khi ngồi trong. back vẽ sau con vật, front vẽ trước. hàm nhận (màu, đang mở?)
  const PLACE = {
    box: { on: 112, in: 152, col: '#dba566', back: (f, op) => op ? `<path d="M36 112l14-16h100l14 16z" fill="#8a5a33" ${L}/>` : '', front: (f, op) => `<path d="M36 112h128v72H36z" fill="${f}" ${L}/>${op ? `<path d="M36 112l-22 20 12 10 14-12zM164 112l22 20-12 10-14-12z" fill="${f}" ${L}/>` : `<path d="M88 112h24v26H88z" fill="#fff3d6" ${L}/>`}<path d="M52 170h26M52 160h16" stroke="${K}" stroke-width="4" opacity=".5"/>` },
    bin: { on: 104, in: 146, col: '#43b86a', back: (f, op) => op ? `<ellipse cx="100" cy="106" rx="46" ry="11" fill="#26402f" ${L}/>` : '', front: (f, op) => `<path d="M54 108h92l-10 76H64z" fill="${f}" ${L}/><path d="M78 124l4 46M100 124v46M122 124l-4 46" stroke="${K}" stroke-width="5" opacity=".55" stroke-linecap="round"/>${op ? `<g transform="translate(170 150) rotate(78)"><path d="M-36 -5h72v10h-72z" fill="${f}" ${L}/></g>` : `<path d="M46 102h108v13H46z" fill="${f}" ${L}/>`}` },
    van: { on: 88, in: 158, col: '#4aa3ff', back: () => `<path d="M16 88h128l36 40v44H16z" fill="#fff" ${L}/>`, body: f => `<path fill-rule="evenodd" d="M16 88h124q8 0 14 8l28 34v42H16zM58 98q-6 0-6 6v36q0 6 6 6h54q6 0 6-6v-36q0-6-6-6z" fill="${f}" ${L}/><path d="M130 100h8l24 30h-32z" fill="#d9f3ff" ${L}/><path d="M22 156h34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${wheel(50)}${wheel(146)}`, win: [52, 98, 66, 48] },
    hut: { on: 78, in: 182, col: '#e9b44c', back: () => `<path d="M40 104h120v80H40z" fill="#d8b487" ${L}/>`, front: () => `<path fill-rule="evenodd" d="M38 104h124v80H38zM66 184V124q0-12 12-12h44q12 0 12 12v60z" fill="#ffe0a8" ${L}/><path d="M14 116L62 74h76l48 42z" fill="#e0a83e" ${L}/><path d="M50 108l20-24M86 108l4-24M116 108l-4-24M152 108l-20-24" stroke="#a87418" stroke-width="5" stroke-linecap="round"/>` },
    bed: { on: 128, col: '#5aa9ff', back: f => `<path d="M18 78v106M182 112v72" ${L} stroke-width="12"/><path d="M22 128h156v36H22z" fill="${f}" ${L}/><path d="M22 116h44q8 0 8 14H22z" fill="#fff" ${L}/><path d="M22 150h156" stroke="#fff" stroke-width="6"/>` },
    bus: { on: 92, col: '#ffd23f', back: f => `<path d="M24 92h152q12 0 12 12v68H12v-68q0-12 12-12z" fill="${f}" ${L}/><path d="M24 104h34v30H24zM66 104h34v30H66zM108 104h34v30h-34zM150 104h28v52h-28z" fill="#d9f3ff" ${L}/><path d="M18 148h122" stroke="#fff" stroke-width="6"/>${wheel(50)}${wheel(136)}` },
    log: { on: 134, back: () => `<path d="M34 130h134q18 0 18 27t-18 27H34z" fill="#a9764a" ${L}/><ellipse cx="34" cy="157" rx="19" ry="27" fill="#ecc592" ${L}/><ellipse cx="34" cy="157" rx="9" ry="14" fill="none" stroke="#a9764a" stroke-width="4"/><path d="M76 148h36M96 168h48M134 146h22" stroke="#6b4426" stroke-width="5" stroke-linecap="round"/>` },
    rug: { on: 164, back: () => `<path d="M6 150l-4 14M194 150l4 14" ${L}/><path d="M28 142h144l22 40H6z" fill="#b57bff" ${L}/><path d="M44 151h112l12 22H32z" fill="none" stroke="#ffe27a" stroke-width="6"/><path d="M12 183v9M34 183v9M56 183v9M78 183v9M100 183v9M122 183v9M144 183v9M166 183v9M188 183v9" ${L}/>` },
    hat: { on: 104, back: () => `<path d="M50 168l6-64q44-12 88 0l6 64z" fill="#4b4763" ${L}/><path d="M52 146q48 12 96 0l2 22H50z" fill="#ff5c8a" ${L}/><ellipse cx="100" cy="172" rx="86" ry="14" fill="#4b4763" ${L}/><path d="M54 162q46 12 92 0" stroke="#ff5c8a" stroke-width="7" fill="none"/>` },
    tub: { in: 154, back: () => `<ellipse cx="100" cy="116" rx="76" ry="11" fill="#9fe0ff" ${L}/>`, front: () => `<path d="M18 114h164q0 58-38 60H56Q18 172 18 114z" fill="#fff" ${L}/><path d="M52 174l-8 12M148 174l8 12" ${L} stroke-width="9"/><path d="M170 114V84q0-12-14-12v10" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>${[[40, 112, 13], [62, 108, 10], [140, 110, 13], [120, 114, 9], [84, 114, 9]].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#e6f7ff" stroke="#6cb7dd" stroke-width="3"/>`).join('')}` },
    mud: { in: 164, back: () => `<ellipse cx="100" cy="158" rx="92" ry="26" fill="#7b4d2b" ${L}/>`, front: () => `<path d="M10 164q20-16 44-10 18 6 46 2 30-6 46 0 26-4 44 8-4 22-90 22T10 164z" fill="#8f5c35"/><path d="M34 168q14 6 26 0M128 172q16 6 30-2" stroke="#5e3a1f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="46" cy="136" r="7" fill="#7b4d2b" ${L} /><circle cx="160" cy="130" r="8" fill="#7b4d2b" ${L}/><circle cx="142" cy="142" r="5" fill="#7b4d2b"/>` },
    net: { in: 162, back: () => `<path d="M148 74l44-52" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M148 74l44-52" stroke="#e0a45c" stroke-width="7" stroke-linecap="round"/><path d="M32 80q0 100 62 104 66-6 66-104z" fill="#d9f0fb"/>`, front: () => `<path d="M32 80q0 100 62 104 66-6 66-104M52 82q0 70 38 102M78 82q0 60 14 102M112 82q0 60-14 102M140 82q-4 70-42 102M34 108q62 22 124 0M42 134q54 20 108 0M58 160q38 14 76 0" fill="none" stroke="#3f7fa8" stroke-width="4"/><ellipse cx="96" cy="80" rx="65" ry="12" fill="none" stroke="${K}" stroke-width="9"/><ellipse cx="96" cy="80" rx="65" ry="12" fill="none" stroke="#e0a45c" stroke-width="3"/>` },
    bag: { in: 146, back: () => `<path d="M36 104h128l-8 22H44z" fill="#8c2f5e" ${L}/>`, front: () => `<path d="M34 106h132l10 78H24z" fill="#ff7ab0" ${L}/><path d="M66 124q0 34 34 34t34-34" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M66 124q0 34 34 34t34-34" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>` },
  };
  const BOTH = ['box', 'bin', 'van', 'hut'], REDS = ['bus', 'van', 'bed', 'box', 'bin'], OBJ = Object.keys(PLACE), preps = o => ['on', 'in'].filter(p => PLACE[o][p]);
  const PAIRS = ['log', 'rug', 'bed'];
  let uid = 0;
  // một ô tranh. f = { a, p, o, red } hoặc { a, b, v, o }; thiếu a thì chỉ vẽ chỗ
  const vig = f => {
    const P = PLACE[f.o], c = f.red ? RED : P.col, op = f.p === 'in', y = P[f.p || 'on'] || P.in, back = P.back ? P.back(c, op) : '';
    let who = '', front = P.front ? P.front(c, op) : '';
    if (f.b) who = fig(f.a, 58, y, f.v === 'nap') + fig(f.b, 140, y, f.v === 'nap');
    else if (f.a) who = y < 90 || f.o === 'hut' ? `<g transform="translate(100 ${y}) scale(${op ? .7 : .82}) translate(-100 ${-y})">${fig(f.a, 100, y)}</g>` : fig(f.a, 100, y, 0, op);
    if (P.win) {
      const w = P.win, id = 'dungbiaW' + (++uid), rc = `<rect x="${w[0]}" y="${w[1]}" width="${w[2]}" height="${w[3]}" rx="6"`;
      const glass = `${rc} fill="#d9f3ff"/>`;
      who = op ? `<clipPath id="${id}">${rc}/></clipPath>${glass}<g clip-path="url(#${id})">${fig(f.a || 'cat', 85, f.a === 'bat' ? 168 : 182).replace('font-size="60"', 'font-size="50"')}</g>` : glass + who;
      if (op && !f.a) who = glass;
      return `<svg class="DB-v" viewBox="0 0 200 200"><rect x="2" y="2" width="196" height="196" rx="22" fill="#d8f1ff"/><path d="M2 164h196v14q0 20-22 20H24q-22 0-22-20z" fill="#b7e08a"/>${op ? back + who + P.body(c) : P.body(c) + who}</svg>`;
    }
    return `<svg class="DB-v" viewBox="0 0 200 200"><rect x="2" y="2" width="196" height="196" rx="22" fill="#d8f1ff"/><path d="M2 164h196v14q0 20-22 20H24q-22 0-22-20z" fill="#b7e08a"/>${op ? back + who + front : back + front + who}</svg>`;
  };

  // ---------- câu: từng từ (w: từ, k: phần nào của câu) và từng cụm để đọc ----------
  const art = o => o === 'mud' ? 'the' : 'a';      // mud không đếm được: in the mud
  const words = (f, lv) => (f.b ? [['The'], [f.a, 'a'], ['and'], ['the'], [f.b, 'b'], [f.v, 'v']] : lv === 1 ? [['a'], [f.a, 'a'], [f.p, 'p'], [art(f.o)], [f.o, 'o']] : [['The'], [f.a, 'a'], ['is'], [f.p, 'p'], ['the'], ...(f.red ? [['red', 'red']] : []), [f.o, 'o']]).map(([w, k]) => ({ w, k }));
  const chunks = (f, lv) => f.b ? [[`The ${f.a}`, 2], [`and the ${f.b}`, 3], [f.v, 1]] : lv === 1 ? [[`a ${f.a}`, 2], [`${f.p} ${art(f.o)} ${f.o}`, 3]] : [[`The ${f.a}`, 2], [`is ${f.p} the ${f.red ? 'red ' : ''}${f.o}.`, f.red ? 5 : 4]];
  const text = (f, lv) => words(f, lv).map(x => x.w).join(' ') + (lv === 1 ? '' : '.');
  const slug = f => f.b ? `${f.a}-${f.b}-${f.v}` : `${f.a}-${f.p}-${f.red ? 'red-' : ''}${f.o}`;
  const spans = (f, lv, tag) => words(f, lv).map((x, i, l) => `<${tag || 'span'} class="DB-w">${x.w}${lv > 1 && i === l.length - 1 ? '.' : ''}</${tag || 'span'}>`).join(' ');
  const same = (s, f) => s.b ? s.a === f.a && s.b === f.b && s.v === f.v : s.a === f.a && s.p === f.p && s.o === f.o && (!s.red || !!f.red);
  // từ đầu tiên của câu s không khớp tranh f
  const badKey = (s, f) => s.b ? ['a', 'b', 'v'].find(k => s[k] !== f[k]) : ['a', 'p', 'o'].find(k => s[k] !== f[k]) || (s.red && !f.red ? 'red' : null);

  const VOC = [...ANI, ...OBJ, 'sit', 'nap', 'red'];
  const like = (a, b) => [0, 1, 2].filter(i => a[i] === b[i]).length;
  const near = (w, list, no) => G.shuffle(list.filter(x => x !== w && !(no || []).includes(x))).sort((a, b) => like(b, w) - like(a, w));

  const P = {
    pick: 'Con tự đọc câu này nhé.', pick2: 'Tranh nào đúng với câu?', sort: 'Con đọc câu rồi nhìn tranh nhé.', sort2: 'Đúng thì vào dấu tích. Bịa thì vào dấu chéo.',
    find: 'Câu này có một từ bịa.', find2: 'Con chạm vào từ bịa nhé.', fix: 'Từ nào thay vào thì hết bịa?', make: 'Con đọc câu rồi dựng tranh nhé.', make2: 'Con đưa một bạn vào đúng chỗ.', lie: 'Hai câu đúng, một câu bịa.', lie2: 'Con tìm câu bịa nhé.',
    ear: 'Mình đọc từng âm, con ghép lại nhé.', thisPic: 'Tranh này là', yours: 'Tranh con dựng là', real: 'Tranh thật là', read: 'Con nghe mình đọc câu nhé.', key: 'Con để ý từ này nhé.', no: 'Từ này không đúng với tranh.', yes: 'Câu này đúng với tranh mà.', okWord: 'Từ này đúng với tranh rồi.',
    look: 'Con đọc từng từ, rồi nhìn tranh nhé.', notRed: 'Chỗ này không phải màu đỏ.', still: 'Thay từ này thì vẫn bịa.', lied: 'Bắt được câu bịa rồi!', caught: 'Đúng là từ bịa!', self: 'Giờ con đọc to cả câu nhé.', fact: 'Câu này nói thật.', end: 'Máy bắt hết câu bịa rồi! Con tự đọc giỏi lắm!',
  };

  const CSS = `
.q_dungbia3 .DB-v{width:100%;height:100%;display:block;overflow:visible}
.DB-f{transform-box:fill-box;transform-origin:50% 100%}.DB-hop .DB-f{animation:DB-hop .5s ease-in-out 3}
@keyframes DB-hop{40%{transform:translateY(-16px) scale(.96,1.06)}80%{transform:scale(1.06,.94)}}
.DB-mc{position:relative;display:flex;gap:14px;padding:14px 62px;border-radius:34px;background:#6b5bd6;border:6px solid ${K};box-shadow:0 9px 0 ${K}}
.DB-mc i{position:absolute;top:50%;width:34px;height:34px;margin-top:-22px;border-radius:50%;border:5px solid ${K};background:#46407a;left:9px}.DB-mc i+i{left:auto;right:9px}
.DB-mc.yes i{background:#7dff6b;box-shadow:0 0 26px 8px #7dff6b}.DB-mc.no i{background:#ff4d5e;box-shadow:0 0 26px 8px #ff4d5e}.DB-mc.no{animation:K3-shake .45s 2}
.DB-pic{width:250px;height:250px;border-radius:26px;position:relative;box-sizing:border-box}.DB-s .DB-pic{width:216px;height:216px}
.K3-panel.DB-sen{font-size:58px;gap:18px;padding:10px 30px;white-space:nowrap}.DB-sen.lg{font-size:48px;gap:14px;padding:12px 24px}
.DB-w{display:inline-block;border-radius:14px;padding:0 3px;transition:transform .2s}.DB-w.off{color:#e0243c;text-decoration:line-through}
.DB-gap{display:inline-block;min-width:120px;border-bottom:8px dashed #8d80ab;color:#1e9a4a}
.q_dungbia3 button.DB-w{min-width:78px;height:92px;padding:0 9px;background:#fff;border:5px solid ${K};border-radius:22px;font:inherit;font-size:44px;font-weight:900;color:${K}}
.K3-panel.DB-btn{gap:9px;padding:12px 16px}.DB-who{font-size:140px}
.q_dungbia3 .Q-hit.found.DB-w{background:#ffd0da;outline-color:#ff4d5e;color:#e0243c;text-decoration:line-through}
.q_dungbia3 .K3-card.pic{width:236px;height:236px;padding:8px}
.q_dungbia3 .K3-card.lie{width:246px;min-width:0;height:170px;padding:0 6px;white-space:normal;font-size:39px;line-height:1.35;text-align:center}.q_dungbia3 .K3-card.lie .DB-w{margin:0 1px}
.q_dungbia3 .Q-item{height:112px;font-size:45px;flex-direction:row;gap:12px}.q_dungbia3 .K3-card.Q-bin{height:170px;font-size:46px;line-height:1.05}.DB-big{font-size:62px;line-height:1}
.DB-z{position:absolute;width:84px;height:84px;margin:-42px;border-radius:50%;background:rgba(255,255,255,.6);border:5px dashed #6b5bd6;padding:0}.DB-z.over{background:#ffe680;transform:scale(1.15)}.DB-z.has{opacity:0!important}
.DB-an{width:112px;height:112px;border-radius:28px;background:#fffaf0;border:5px solid ${K};font-size:66px;line-height:98px;padding:0;text-align:center}.DB-an.sel{background:#ffe680;transform:translateY(-8px)}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#33416e"/><path d="M0 0h1280v640H0z" fill="#3d4e85"/><g fill="#46589a">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 150 + 10} 0h60v640h-60z"/>`).join('')}</g><path d="M34 128h176v176H34z" fill="#152046" stroke="${K}" stroke-width="10"/><circle cx="150" cy="184" r="30" fill="#ffe9a0"/><circle cx="76" cy="166" r="4" fill="#fff"/><circle cx="92" cy="250" r="5" fill="#fff"/><circle cx="184" cy="262" r="4" fill="#fff"/><path d="M122 128v176M34 216h176" stroke="${K}" stroke-width="8"/><path d="M1096 340h160v190h-160z" fill="#d9a066" stroke="${K}" stroke-width="8"/><path d="M1112 360h52v44h-52zM1186 384h54v44h-54zM1124 452h60v50h-60z" fill="#fff3d6" stroke="${K}" stroke-width="4"/><path d="M1138 364l74 26-58 66z" fill="none" stroke="#f0453a" stroke-width="5"/><path d="M0 640h1280v160H0z" fill="#8a5a3b"/><path d="M0 628h1280v24H0z" fill="#6b4226" stroke="${K}" stroke-width="5"/><g fill="none" stroke="#a87047" stroke-width="6"><path d="M0 700h1280M0 752h1280"/></g></svg>`;

  function rounds(c, lv) {
    const ws = el => [...el.querySelectorAll('.DB-w')];
    // đọc cả câu theo cụm, từ sáng lên
    const read = async (el, f) => { const s = ws(el); let i = 0; for (const [t, n] of chunks(f, lv)) { await c.lit(s.slice(i, i + n), EN(t)); i += n; } };
    // đọc âm rời của một từ rồi đọc từ
    const spell = async (el, w) => { await c.lit(el, [...sounds(w), EN(w)]); };
    // đọc mẫu từng từ; từ quan trọng thì đánh vần
    const model = async (el, f, k) => { const s = ws(el), W = words(f, lv); for (let i = 0; i < W.length; i++) { if (k && W[i].k === k) await spell(s[i], W[i].w); else await c.lit(s[i], EN(W[i].w.toLowerCase())); } };
    // loa ở mức 1, 2: chỉ nghe âm rời, bé tự ghép
    const help = async (el, f) => { await c.say(P.ear); const s = ws(el), W = words(f, lv); for (let i = 0; i < W.length; i++) if (W[i].k) await c.lit(s[i], W[i].w.length < 3 ? EN(W[i].w) : sounds(W[i].w)); };
    const askR = (a, el, f) => async again => { await c.say(a); if (again && lv < 3) await help(typeof el === 'function' ? el() : el, typeof f === 'function' ? f() : f); };
    const tell = async f => { for (const [t] of chunks(f, lv)) await c.say(EN(t)); };
    const hop = async el => { el.classList.add('DB-hop'); G.sfx('pop'); await c.nap(700); };
    const panel = f => G.el('div', 'K3-panel DB-sen' + (words(f, lv).length > 6 ? ' lg' : ''), spans(f, lv));
    const machine = (F, small) => G.el('div', 'DB-mc' + (small ? ' DB-s' : ''), `<i></i><i></i>${F.map(f => `<div class="DB-pic">${vig(f)}</div>`).join('')}`);
    const stack = (...e) => { const s = G.el('div', 'Q-stack'); s.append(...e); return s; };

    // ---- một câu, chọn tranh ----
    const pickQ = (f, others) => () => {
      const sen = panel(f), mc = G.el('div', 'Q-who DB-who', '🕵️');
      return c.choice({
        key: 'tranh-' + slug(f), label: `Đọc, chọn tranh: ${text(f, lv)}`, scene: stack(sen, mc), reask: P.look,
        options: [f, ...others].map((x, i) => ({ f: x, ok: !i, cls: 'pic', html: vig(x) })),
        ask: askR([P.pick, P.pick2], sen, f),
        explain: async (o, el) => { const k = badKey(f, o.f); await c.lit(el, P.thisPic); await tell(o.f); if (k === 'red') await c.say(P.notRed); await c.say(P.key); await spell(ws(sen)[words(f, lv).findIndex(x => x.k === k)], words(f, lv).find(x => x.k === k).w); },
        brief: () => model(sen, f), after: async el => { if (el && el.classList) await hop(el); await read(sen, f); await c.say(P.self); await c.nap(1500); },
      });
    };
    // ---- máy phát hiện câu bịa: cùng một tranh, nhiều câu ----
    const truthOf = (s, F) => F.find(f => f.a === s.a) || F.find(f => f.o === s.o && !f.b) || F[0];
    const sortQ = (F, S) => () => {
      const mc = machine(F, true); let now = null;
      const lamp = async (y) => { mc.classList.add(y ? 'yes' : 'no'); await c.nap(80); };
      const off = () => mc.classList.remove('yes', 'no', 'DB-hop');
      return c.sort({
        key: 'may-' + F.map(slug).join('_'), label: `Câu đúng hay bịa với tranh: ${F.map(f => text(f, lv)).join(' ')}`, scene: mc, reask: P.look,
        bins: [{ id: 'y', html: '<span class="DB-big">✅</span>Yes' }, { id: 'n', html: '<span class="DB-big">❌</span>No' }],
        items: S.map(s => ({ s, bin: F.some(f => same(s, f)) ? 'y' : 'n', html: spans(s, lv) })),
        show: it => { now = it; }, ask: async again => { await c.say([P.sort, P.sort2]); if (again && lv < 3 && now) await help(document.querySelector('.q_dungbia3 .Q-item') || mc, now.s); },
        explain: async (it, bin, api) => {
          if (it.bin === 'y') { await model(api.el, it.s); await c.say(P.yes); return; }
          const f = truthOf(it.s, F), k = badKey(it.s, f), i = words(it.s, lv).findIndex(x => x.k === k), sp = ws(api.el)[i];
          await spell(sp, it.s[k] === true ? 'red' : it.s[k]);
          if (k === 'red') { await c.say(P.notRed); return; }
          await c.say(P.no); await c.lit(mc.querySelectorAll('.DB-pic')[F.indexOf(f)], P.real); await tell(f);
        },
        brief: (it, bin, api) => read(api.el, it.s),
        placed: async it => { await lamp(it.bin === 'y'); if (it.bin === 'y') mc.classList.add('DB-hop'); await tell(it.s); await c.nap(350); off(); },
        after: () => c.say(P.lied),
      });
    };
    // ---- tìm từ bịa rồi thay (hai câu liền nhau) ----
    const findQ = (f, s) => {
      const k = badKey(s, f), wrong = s[k], right = f[k];
      const tapQ = () => {
        const mc = machine([f]), row = G.el('div', 'K3-panel DB-sen DB-btn', spans(s, lv, 'button')), T = ws(row).map((el, i) => ({ el, w: words(s, lv)[i].w, ok: words(s, lv)[i].k === k }));
        return c.tap({
          key: 'tubia-' + slug(s), label: `Tìm từ bịa: ${text(s, lv)} (đúng là ${right})`, scene: stack(row, mc), targets: T, reask: P.look,
          ask: askR([P.find, P.find2], row, s),
          explain: async t => { await c.lit(t.el, EN(t.w.toLowerCase())); await c.say(P.okWord); }, brief: () => model(row, s, k),
          after: async () => { mc.classList.add('no'); await c.say(EN(wrong)); await c.say(P.caught); },
        });
      };
      const opts = k === 'p' ? [right, wrong, 'and'] : [right, ...near(right, VOC.filter(x => k === 'v' ? 1 : x !== 'sit' && x !== 'nap'), f.red ? ['red'] : []).slice(0, 2)];
      const fixQ = () => {
        const mc = machine([f]), sen = panel(f), g = ws(sen)[words(f, lv).findIndex(x => x.k === k)]; g.classList.add('DB-gap'); const full = g.textContent; g.textContent = '\u00a0';
        return c.choice({
          key: `thay-${k}-${slug(f)}`, label: `Thay từ cho đúng: ${text(f, lv)} (chỗ trống: ${right})`, scene: stack(sen, mc), reask: P.look,
          options: opts.map((w, i) => ({ w, ok: !i, html: w })), ask: async () => { await c.say(P.fix); },
          explain: async (o, el) => { await c.lit(el, o.w.length > 2 ? [...sounds(o.w), EN(o.w)] : EN(o.w)); await c.say(P.still); }, brief: () => c.say([...sounds(right), EN(right)]),
          after: async () => { g.textContent = full; await hop(mc); mc.classList.add('yes'); await read(sen, f); await c.say(P.self); await c.nap(1500); },
        });
      };
      return [tapQ, fixQ];
    };
    // ---- tự dựng tranh theo câu: spots = các chỗ, mỗi chỗ có ô on / in ----
    const makeQ = (f, spots, cast) => () => {
      let st, sel, pics = [], zones = [], tray = [], sen, stage;
      const draw = () => {
        spots.forEach((s, i) => { pics[i].innerHTML = vig(st.i === i ? { ...s, a: st.a, p: st.p } : { ...s, p: preps(s.o).includes('on') ? 'on' : 'in' }); });
        zones.forEach(z => z.classList.toggle('has', st.i === z._i)); tray.forEach(b => b.classList.toggle('sel', b._a === sel));
      };
      const put = (a, z) => { sel = a; st = { a, i: z._i, p: z._p }; draw(); }, clear = () => { st = {}; sel = null; draw(); };
      const goal = () => zones.find(z => z._p === f.p && spots[z._i].o === f.o && !!spots[z._i].red === !!f.red);
      const built = () => ({ a: st.a, p: st.p, o: spots[st.i].o, red: spots[st.i].red });
      return c.make({
        key: 'dung-' + slug(f), label: `Đọc rồi dựng tranh: ${text(f, lv)}`,
        build(host, api) {
          sen = panel(f); stage = G.el('div', 'DB-mc', '<i></i><i></i>'); host.append(sen, stage);
          spots.forEach((s, i) => {
            const b = G.el('div', 'DB-pic'), v = G.el('div'); v.style.cssText = 'width:100%;height:100%'; b.appendChild(v); pics.push(v); stage.appendChild(b);
            preps(s.o).forEach(p => {
              const z = G.el('button', 'DB-z'), Y = PLACE[s.o][p]; z._i = i; z._p = p; z.setAttribute('aria-label', p + ' ' + s.o); z.style.left = '50%'; z.style.top = (p === 'on' ? Math.max(24, (Y - 36) / 2) : s.o === 'van' ? 66 : 72) + '%';
              if (s.o === 'van' && p === 'on') z.style.top = '21%'; if (s.o === 'hut') z.style.top = p === 'on' ? '20%' : '77%';
              b.appendChild(z); zones.push(api.on(z, () => { if (sel) put(sel, z); }));
            });
          });
          tray = cast.map(a => { const b = G.el('button', 'DB-an', AN[a][0]); b._a = a; b.setAttribute('aria-label', 'con vật'); api.row.appendChild(b); return api.drag(b, { targets: () => zones, drop: z => { if (z) put(a, z); }, tap: () => { sel = a; draw(); } }); });
          clear();
        },
        ready: () => st.i != null, check: () => same(f, built()) && !!built().red === !!f.red || built(), reset: clear,
        solve: async fast => { if (!fast) { sel = f.a; draw(); await c.lit(tray.find(b => b._a === f.a), EN(f.a)); } put(f.a, goal()); if (!fast) await c.nap(500); },
        wrong: () => put(f.a, zones.find(z => z !== goal())),
        ask: askR([P.make, P.make2], () => sen, f),
        explain: async r => { await c.lit(stage, P.yours); await tell(r); const k = badKey(f, r); if (k === 'red') await c.say(P.notRed); await c.say(P.key); await spell(ws(sen)[words(f, lv).findIndex(x => x.k === (k || 'o'))], k === 'red' ? 'red' : f[k || 'o']); },
        brief: () => model(sen, f),
        after: async () => { stage.classList.add('yes'); await hop(stage); await read(sen, f); await c.say(P.self); await c.nap(1500); },
      });
    };
    // ---- ba câu, một câu bịa ----
    const lieQ = (F, S) => () => {
      const mc = machine(F), bad = S[0], f = truthOf(bad, F), k = badKey(bad, f);
      return c.choice({
        key: 'cau-bia-' + slug(bad), label: `Tìm câu bịa: ${text(bad, lv)} (tranh là ${text(f, lv)})`, scene: mc, reask: P.look,
        options: S.map((s, i) => ({ s, ok: !i, cls: 'lie', html: `<span>${spans(s, lv)}</span>` })), ask: () => c.say([P.lie, P.lie2]),
        explain: async (o, el) => { await model(el, o.s); await c.lit(mc.querySelectorAll('.DB-pic')[F.findIndex(x => same(o.s, x))], P.fact); },
        brief: async () => { const el = document.querySelector('.q_dungbia3 .K3-card.lie[data-ok]'); if (el) await model(el, bad, k); else await tell(bad); },
        after: async () => { mc.classList.add('no'); await tell(bad); await c.say(P.lied); await c.say(P.real); await tell(f); },
      });
    };

    // ---------- chọn dữ liệu ----------
    const an = some(ANI, 6), ob = some(OBJ, OBJ.length), at = (a, o, p) => ({ a, o, p: p || one(preps(o)) });
    const nearA = (a, no) => near(a, ANI, no)[0], nearO = (o, p, no) => near(o, OBJ.filter(x => PLACE[x][p]), no)[0];
    if (lv === 1) {
      const f1 = at(an[0], ob[0]), f2 = at(an[1], ob[1]), g1 = at(an[2], ob[2]), g2 = at(an[3], ob[3]), m = (a, o) => ({ ...at(a, o) });
      const easy = PLACE[ob[4]].on ? 'on' : 'in', h = at(an[4], ob[4], easy), solo = OBJ.filter(o => preps(o).length === 1), d1 = some(solo, 4);
      return [
        pickQ(f1, [f2]), makeQ(m(an[5], d1[0]), [{ o: d1[0] }, { o: d1[1] }].sort(() => Math.random() - .5), G.shuffle([an[5], an[0]])),
        sortQ([g1, g2], [g1, g2, { ...g1, a: an[4] }, { ...g2, o: near(g2.o, OBJ.filter(x => PLACE[x][g2.p]), [g1.o, g2.o]).pop() }]),
        pickQ(h, [{ ...h, a: an[1] }, at(h.a, ob[5])]), makeQ(m(an[3], d1[2]), [{ o: d1[2] }, { o: d1[3] }].sort(() => Math.random() - .5), G.shuffle([an[3], an[2], an[1]])),
      ];
    }
    const swap = f => ({ ...f, p: f.p === 'on' ? 'in' : 'on' });
    if (lv === 2) {
      const f1 = at(an[0], ob[0]), o1 = nearO(f1.o, f1.p), g1 = at(an[1], ob[1]), g2 = at(an[2], ob[2]), t = at(an[3], ob[3]), q = at(an[4], ob[4]), b = one(BOTH), mk = at(an[5], b), o2 = ob.find(o => o !== b);
      const okX = (a, o, p) => PLACE[o][p] ? { a, o, p } : { a, o, p: preps(o)[0] };
      return [
        pickQ(f1, [{ ...f1, a: nearA(f1.a) }, { ...f1, o: o1 }]),
        sortQ([g1, g2], [g1, g2, okX(g1.a, g2.o, g2.p), { ...g2, a: nearA(g2.a, [g1.a, g2.a]) }, { ...g1, o: nearO(g1.o, g1.p, [g1.o, g2.o]) }]),
        ...findQ(t, Math.random() < .5 ? { ...t, a: nearA(t.a) } : { ...t, o: nearO(t.o, t.p) }),
        makeQ(mk, G.shuffle([{ o: b }, { o: o2 }]), G.shuffle([mk.a, nearA(mk.a), an[0] === nearA(mk.a) ? an[1] : an[0]].filter((x, i, l) => l.indexOf(x) === i))),
        pickQ(q, [{ ...q, a: nearA(q.a) }, preps(q.o).length > 1 ? swap(q) : { ...q, o: nearO(q.o, q.p) }]),
      ];
    }
    const RB = REDS.filter(o => BOTH.includes(o)), rb = some(RB, 3), pr = (a, b, v) => ({ a, b, v, o: one(PAIRS) });
    // hai con ở hai chỗ, một chỗ đỏ: câu bịa chỉ lệch một từ
    const g1 = { ...at(an[0], rb[0]), red: true }, g2 = at(an[1], rb[1]), cross = { ...g1, a: g2.a };
    const truths = [g1, g2, { ...g1, red: false }], lies = G.shuffle([swap(g1), { ...g2, red: true }, cross, swap(g2)]), nT = one([2, 3]);
    const nb = nearA(an[3], [an[2]]), pair = pr(an[2], an[3], one(['sit', 'nap']));
    const find = one([() => { const f = at(an[4], one(BOTH)); return [f, swap(f)]; }, () => [pair, { ...pair, b: nb }], () => { const f = { ...at(an[4], one(REDS)), red: true }; return [f, { ...f, a: nearA(f.a) }]; }])();
    const wr = { ...at(an[5], rb[2]), red: true }, w2 = { ...at(an[0], rb[1]), red: true };
    const h1 = at(an[2], one(BOTH)), h2 = at(an[4], one(OBJ.filter(o => o !== h1.o))), lie = one([swap(h1), { ...h1, a: h2.a }, { ...h2, a: h1.a }]);
    const np = { ...pr(an[1], an[0], 'nap') };
    const last = one([pickQ(np, [{ ...np, v: 'sit' }, { ...np, b: nearA(np.b, [np.a]) }]), pickQ(w2, [swap(w2), { ...w2, red: false }])]);
    return [sortQ([g1, g2], [...some(truths, nT), ...lies.slice(0, 5 - nT)]), ...findQ(...find), makeQ(wr, G.shuffle([{ o: wr.o, red: true }, { o: wr.o }]), G.shuffle([wr.a, ...near(wr.a, ANI).slice(0, 2)])), lieQ([h1, h2], [lie, h1, h2]), last];
  }

  const PL = OBJ.flatMap(o => preps(o).map(p => [p, o]));
  G.Q.add({
    id: 'dungbia', fresh: true, area: 'phonics', skill: 'ph.cau', trains: ['ph.cau', 'ph.gan', 'en.vitri'], title: 'Đúng Hay Bịa?', icon: '🕵️', who: '🕵️',
    story: h => `${h} ơi, mình là thám tử. Có ai đó hay nói bịa!`,
    goals: ['Con đọc cụm từ rồi nhìn tranh nhé.', 'Con đọc cả câu để bắt câu bịa nhé.', 'Thử thách khó đây! Câu bịa chỉ sai một chút thôi.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...[...Object.values(SND), ...VOC, 'a', 'the', 'is', 'on', 'in', 'and', ...ANI.flatMap(a => [`a ${a}`, `The ${a}`, `and the ${a}`]), ...PL.flatMap(([p, o]) => [`${p} ${art(o)} ${o}`, `is ${p} the ${o}.`, ...(REDS.includes(o) ? [`is ${p} the red ${o}.`] : [])])].map(EN)],
  });
})();


// ===== Nhiệm vụ "Robot Học Nói Tiếng Anh" (ghepcau) — nghe cụm từ, chọn từ hợp với hình, ghép từ thành câu tiếng Anh =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), { card, pic, EN } = G.K3, st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['en.cau'] = 'Ghép từ thành câu tiếng Anh';
  const C = { red: '#ff5c6c', blue: '#3f8fff', green: '#4fc46a', yellow: '#ffd23f' }, COL = Object.keys(C);
  const O = {
    hat: f => `<path d="M26 64Q26 26 50 26T74 64Z" fill="${f}" ${st}/><path d="M10 66Q50 54 90 66Q88 78 50 78T10 66Z" fill="${f}" ${st}/>`,
    bus: f => `<rect x="8" y="24" width="84" height="50" rx="10" fill="${f}" ${st}/><path d="M18 34H34V50H18ZM42 34H58V50H42ZM66 34H82V50H66Z" fill="#dff3ff" ${st}/><circle cx="28" cy="76" r="10" fill="#4a4560" ${st}/><circle cx="72" cy="76" r="10" fill="#4a4560" ${st}/>`,
    cup: f => `<path d="M20 26H70L64 82H26Z" fill="${f}" ${st}/><path d="M68 38Q90 36 86 54T64 66" fill="none" ${st} stroke-width="7"/>`,
    bag: f => `<path d="M34 36Q34 14 50 14T66 36" fill="none" ${st} stroke-width="6"/><path d="M18 34H82L88 86H12Z" fill="${f}" ${st}/><path d="M42 50H58" ${st}/>`,
    box: f => `<path d="M14 40H86V86H14Z" fill="${f}" ${st}/><path d="M14 40L28 24H100L86 40M86 86L100 70V24" fill="${f}" ${st}/>`,
  };
  const OBJ = ['hat', 'bus', 'cup', 'bag', 'box'], AN = { cat: '🐱', dog: '🐶', pig: '🐷', hen: '🐔', fox: '🦊' }, ANI = Object.keys(AN);
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const BED = `<path d="M8 40V88M92 56V88M8 74H92" fill="none" ${st} stroke-width="7"/><rect x="8" y="58" width="84" height="18" rx="6" fill="#7fb8ff" ${st}/><rect x="12" y="48" width="24" height="14" rx="6" fill="#fff" ${st}/>`;
  const place = (a, where) => where === 'on' ? BED + em(AN[a], 60, 56, 44) : where === 'under' ? em(AN[a], 50, 96, 28) + BED : `${em(AN[a], 50, 50, 50)}<path d="M16 46H84V90H16Z" fill="#d9a066" ${st}/>`;
  const PL = { on: 'on the bed', in: 'in the box', under: 'under the bed' };
  const FEEL = {      // từ trái nghĩa có hình khác hẳn nhau
    big: ['small', a => em(AN[a], 56, 82, 80) + em('🏠', 12, 94, 24)], small: ['big', a => em('🏠', 26, 92, 50) + em(AN[a], 74, 88, 30)], wet: ['dry', a => em(AN[a], 50, 86, 66) + em('💧', 16, 40, 26) + em('💧', 84, 36, 26) + em('💧', 50, 24, 26)], hot: ['cold', a => em(AN[a], 40, 92, 62) + em('☀️', 78, 38, 44)], cold: ['hot', a => em(AN[a], 40, 92, 62) + em('❄️', 78, 38, 44)],
  };
  const VI = { big: 'to', small: 'nhỏ', wet: 'ướt', dry: 'khô', hot: 'nóng', cold: 'lạnh', on: 'ở trên', in: 'ở trong', under: 'ở dưới' };
  const P = {
    show: 'Robot muốn tìm món này. Con nghe nhé.', make: 'Con nghe rồi ghép từ theo thứ tự nhé.', self: 'Con nhìn hình rồi tự ghép câu nhé.', gap: 'Từ nào hợp với hình?', color: 'Tiếng Anh nói màu trước, tên đồ vật sau.', first: 'Con nghe xem từ nào đứng trước nhé.', ear: 'Con nghe lại cả câu nhé.', look: 'Con nhìn lại hình nhé.', where: 'Câu bắt đầu bằng bạn nào, rồi mới nói ở đâu.',
    chose: 'Con chọn', isThis: 'Hình này là', say: 'Con nói to cùng robot nhé.', bug: 'Robot nói câu nào đúng với hình?', end: 'Robot nói được tiếng Anh rồi! Con là thầy giáo giỏi!',
  };
  const mean = w => `Từ này nghĩa là ${VI[w]}.`;
  const CSS = X.CSS + `
.GC-p{width:300px;height:290px}.GC-p svg{width:100%;height:100%;overflow:visible}
.GC-pan{padding:12px 30px}.GC-gap{font-size:58px;white-space:nowrap}.GC-gap b{display:inline-block;min-width:130px;border-bottom:8px dashed #8d80ab;line-height:1}
.q_ghepcau3 .K3-card.w{min-width:150px;height:130px;padding:0 22px;font-size:46px}.q_ghepcau3 .K3-slot i{font-size:44px;font-weight:900;color:${K};white-space:nowrap}
.q_ghepcau3 .GC-s .GC-p{width:230px;height:220px}
.q_ghepcau3 .K3-card.s{min-width:0;padding:0 16px;height:120px;font-size:32px}.GC-sw{display:block;width:54px;height:30px;border-radius:12px;border:4px solid ${K};margin-bottom:4px}.GC-ic{width:54px;height:50px;display:block}.GC-ic svg{width:100%;height:100%}
`;
  const cp = w => w[0].toUpperCase() + w.slice(1), np = (k, o) => `a ${k} ${o}`, isS = (a, w) => `The ${a} is ${w}.`, plS = (a, p) => `The ${a} is ${PL[p]}.`;

  function rounds(c, lv) {
    const scene = (svg, small) => G.el('div', 'K3-panel GC-pan' + (small ? ' GC-s' : ''), `<div class="GC-p">${pic(svg)}</div>`);
    const speak = async t => { await c.say(P.say); await c.say(EN(t)); await c.nap(1500); };
    // nghe "a red hat", chọn hình
    const nghe = (k, o) => () => {
      const k2 = any(COL.filter(x => x !== k), 1)[0], o2 = any(OBJ.filter(x => x !== o), 1)[0], bot = G.el('div', 'GC-p', X.robot(X.mine()));
      return c.choice({
        key: `nghe-${k}-${o}`, label: `Nghe: ${np(k, o)}`, scene: bot, reask: P.ear, options: [[k, o], [k2, o], [k, o2]].map(([x, y], i) => ({ x, y, ok: !i, cls: 'pic', html: card(O[y](C[x])) })),
        ask: () => c.say([P.show, EN(np(k, o))]), explain: async (e, el) => { await c.lit(el, [P.isThis, EN(np(e.x, e.y))]); await c.say(EN(np(k, o))); }, brief: () => c.say([EN(k), EN(o), EN(np(k, o))]), after: () => speak(np(k, o)),
      });
    };
    // ghép từ vào ô
    const xep = (key, text, svg, words, extra, hint, listen) => () => c.order({
      key, label: `Ghép câu: ${text}`, scene: scene(svg, 1), slots: words.map(() => ''), slotSize: [words.length > 3 ? 168 : 210, 92], reask: listen ? P.ear : P.look,
      items: [...words.map((w, pos) => ({ w, pos })), ...extra.map(w => ({ w }))].map(o => ({ ...o, cls: 'w' + (words.length + extra.length > 4 ? ' s' : ''), html: lv === 1 && C[o.w.split(' ').pop()] ? `<i class="GC-sw" style="background:${C[o.w.split(' ').pop()]}"></i>${o.w}` : lv === 1 && O[o.w] ? `<span class="GC-ic">${pic(O[o.w]('#fff'))}</span>${o.w}` : o.w })),
      ask: () => c.say(listen ? [P.make, EN(text)] : P.self), explain: async o => { await c.say([P.chose, EN(o.w)]); await c.say(hint); if (listen) await c.say(EN(text)); }, brief: () => c.say(EN(text)), placed: o => c.say(EN(o.w)), after: () => speak(text),
    });
    const mau = (k, o) => xep(`mau-${k}-${o}`, np(k, o), O[o](C[k]), ['a', k, o], [], P.color, true);
    const noi = (a, p, listen) => xep(`noi-${a}-${p}`, plS(a, p), place(a, p), [`The ${a}`, 'is', p, p === 'in' ? 'the box' : 'the bed'], listen ? [] : [p === 'on' ? 'under' : 'on'], P.where, listen);
    // điền từ còn thiếu
    const dien = (a, w) => () => {
      const op = FEEL[w][0], x3 = any(Object.keys(FEEL).filter(x => x !== w && x !== op && !(w === 'wet' && x === 'cold') && !(w === 'big' || w === 'small' ? 0 : x === 'big' || x === 'small')), 1)[0];
      const s = scene(FEEL[w][1](a), 1), box = G.el('div', 'Q-stack'), g = G.el('div', 'K3-panel GC-gap', `The ${a} is <b></b>`); box.append(s, g);
      return c.choice({
        key: `dien-${w}`, label: `Điền từ: The ${a} is ${w}`, scene: box, reask: P.look, options: [w, op, ...(lv > 1 ? [x3] : [])].map(x => ({ x, ok: x === w, html: x })),
        ask: () => c.say(P.gap), explain: async (o, el) => { await c.lit(el, [EN(o.x), mean(o.x)]); await c.say(P.look); }, brief: () => c.say([EN(w), mean(w)]), after: async () => { g.querySelector('b').textContent = w; await speak(isS(a, w)); },
      });
    };
    // chọn giới từ
    const cho = (a, p) => () => {
      const box = G.el('div', 'Q-stack'), g = G.el('div', 'K3-panel GC-gap', `The ${a} is <b></b> ${p === 'in' ? 'the box' : 'the bed'}`); box.append(scene(place(a, p), 1), g);
      return c.choice({ key: `cho-${p}`, label: `Điền từ: The ${a} is ${PL[p]}`, scene: box, reask: P.look, options: [p, ...Object.keys(PL).filter(x => x !== p)].map(x => ({ x, ok: x === p, html: x })), ask: () => c.say(P.gap), explain: async (o, el) => { await c.lit(el, [EN(o.x), mean(o.x)]); await c.say(P.look); }, brief: () => c.say([EN(p), mean(p)]), after: async () => { g.querySelector('b').textContent = p; await speak(plS(a, p)); } });
    };
    const ks = any(COL, 4), os = any(OBJ, 4), an = any(ANI, 4), ps = any(Object.keys(PL), 3), fs = any(['big', 'small', 'wet', 'hot', 'cold'], 2);
    if (lv === 1) return [nghe(ks[0], os[0]), mau(ks[1], os[1]), nghe(ks[2], os[2]), mau(ks[3], os[3]), dien(an[0], any(['big', 'small', 'hot', 'cold'], 1)[0])];
    if (lv === 2) return [dien(an[0], fs[0]), noi(an[1], ps[0], true), cho(an[2], ps[1]), mau(ks[0], os[0]), noi(an[3], ps[2], true), dien(an[1], fs[1])];
    return [cho(an[0], ps[0]), noi(an[1], ps[1], false), xep(`la-${fs[0]}`, isS(an[2], fs[0]), FEEL[fs[0]][1](an[2]), [`The ${an[2]}`, 'is', fs[0]], [FEEL[fs[0]][0]], P.look, false), noi(an[3], ps[2], false), dien(an[0], fs[1]), xep(`mau3-${ks[0]}-${os[0]}`, np(ks[0], os[0]), O[os[0]](C[ks[0]]), ['a', ks[0], os[0]], [ks[1]], P.color, false)];
  }

  G.Q.add({
    id: 'ghepcau', fresh: true, area: 'en', skill: 'en.cau', trains: ['en.tu', 'en.vitri', 'ph.cau'],
    title: 'Robot Học Nói Tiếng Anh', icon: '💬', who: '🤖',
    story: h => `${h} ơi, mình là robot. Mình muốn học nói tiếng Anh!`,
    goals: ['Mình nghe rồi ghép từ cho robot nhé.', 'Mình ghép cả câu dài hơn nhé.', 'Thử thách khó đây! Con nhìn hình rồi tự ghép câu nhé.'],
    end: P.end, css: CSS, bg: X.BG.robot, rounds,
    lines: () => [...Object.values(P), ...Object.keys(VI).map(mean), ...[...COL, ...OBJ, ...Object.keys(VI), 'a', 'is', 'the box', 'the bed', ...ANI.map(a => 'The ' + a), ...COL.flatMap(k => OBJ.map(o => np(k, o))), ...ANI.flatMap(a => [...Object.keys(FEEL).map(w => isS(a, w)), ...Object.keys(PL).map(p => plS(a, p))])].map(EN)],
  });
})();

