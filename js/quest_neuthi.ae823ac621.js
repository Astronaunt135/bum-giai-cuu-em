// ===== Nhiệm vụ "Robot Nếu Thì" (neuthi) — lệnh có điều kiện: nếu… thì… nếu không… ; hai điều kiện; đoán luật; tìm món robot xếp nhầm =====
(function () {
  const X = G.XK, K = X.K, { pic } = G.K3, any = (a, n) => G.shuffle(a).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);
  const SHP = { tron: ['hình tròn', '<circle cx="50" cy="50" r="38"'], vuong: ['hình vuông', '<rect x="14" y="14" width="72" height="72" rx="8"'], tam: ['hình tam giác', '<path d="M50 10L90 84H10Z"'] }, CO = ['do', 'vang', 'duong'];
  const thing = ([s, k]) => `${SHP[s][1]} fill="${X.COL[k].h}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`, blank = s => `${SHP[s][1]} fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`, blob = k => `<path d="M50 8Q88 6 90 44T56 92Q14 94 10 54T50 8Z" fill="${X.COL[k].h}" stroke="${K}" stroke-width="6"/>`;
  const ALL = Object.keys(SHP).flatMap(s => CO.map(k => [s, k]));
  // luật: { s?, k?, no? }; hợp = đúng hết các điều kiện
  const fit = (r, [s, k]) => { const a = (!r.s || r.s === s) && (!r.k || r.k === k); return r.no ? !a : a; }, name = r => r.s && r.k ? `${SHP[r.s][0]} ${X.COL[r.k].t}` : r.s ? SHP[r.s][0] : X.COL[r.k].t;
  const face = r => r.s && r.k ? thing([r.s, r.k]) : r.s ? blank(r.s) : blob(r.k), rid = r => (r.no ? 'khong-' : '') + [r.s, r.k].filter(Boolean).join('-');
  const ifS = r => `Nếu ${r.no ? 'không phải' : 'là'} ${name(r)}, cho vào hộp tím.`, thingS = ([s, k]) => `Đây là ${SHP[s][0]} ${X.COL[k].t}.`, whyS = (r, ok) => `Món này ${ok !== !!r.no ? 'đúng là' : 'không phải'} ${name(r)}.`, guessS = r => `Nếu là ${name(r)} thì vào hộp tím.`;
  // việc của robot khi thấy điều gì đó
  const SEE = { mua: { i: '🌧️', t: 'trời mưa' }, nang: { i: '☀️', t: 'trời nắng' }, toi: { i: '🌙', t: 'trời tối' }, ban: { i: '🍝', t: 'sàn nhà bẩn' } }, DOI = { mua: { i: '☂️', t: 'mở ô' }, nang: { i: '🧢', t: 'đội mũ' }, toi: { i: '🔦', t: 'bật đèn' }, ban: { i: '🧹', t: 'quét nhà' } };
  const ACT = { nhay: { i: `<path d="M50 6L82 44H62V70H38V44H18Z" fill="#4aa8ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M20 90H80" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`, t: 'nhảy lên' }, xoay: { i: '🔄', t: 'xoay tròn' }, vo: { i: '👏', t: 'vỗ tay' } };
  const P = {
    rule: 'Đây là luật của robot.', else_: 'Nếu không, cho vào hộp trắng.', go: 'Con xếp giúp robot nhé.', now: 'Robot làm gì bây giờ?', look: 'Con nhìn lại luật nhé.', gone: 'Con nhớ luật nhé, luật sắp giấu đi rồi.', find: 'Robot xếp theo luật nào?', all: 'Con xem hết các món trong hộp tím.', no: 'Có món không hợp với luật này.',
    bug: 'Robot xếp nhầm một món. Con tìm nhé.', fine: 'Món này xếp đúng rồi.', both: 'Phải đúng cả hình lẫn màu nhé.', yes: 'Robot làm đúng luật rồi!', end: 'Robot hiểu luật hết rồi! Con dạy robot giỏi như kỹ sư!',
  };
  const when = k => `Nếu ${SEE[k].t}, robot ${DOI[k].t}.`, seen = k => `Bây giờ ${SEE[k].t}.`, cw = (k, a) => `Thấy ${X.COL[k].t} thì ${ACT[a].t}.`, sees = k => `Robot thấy ${X.COL[k].t}.`, chose = t => `Con chọn ${t}.`;
  const BOX = col => `<path d="M10 36H90L82 92H18Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M4 22H96V38H4Z" fill="${col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`, BL = '#9a63e0', YE = '#ffffff';
  const sv = (a, z) => `<span class="NT-v" style="width:${z}px;height:${z}px">${pic(a)}</span>`, AR = '<b>➜</b>';

  function rounds(c, lv) {
    const board = r => G.el('div', 'NT-r', `<div>${sv(face(r), 74)}${r.no ? '<em><svg viewBox="0 0 100 100"><path d="M14 86L86 14" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M14 86L86 14" stroke="#ff3347" stroke-width="11" stroke-linecap="round"/></svg></em>' : ''}${AR}${sv(BOX(BL), 74)}</div><div><b>?</b>${AR}${sv(BOX(YE), 74)}</div>`);
    const xep = r => () => {
      const yes = any(ALL.filter(t => fit(r, t)), 2), tricky = r.s && r.k ? [one(ALL.filter(t => t[0] === r.s && t[1] !== r.k)), one(ALL.filter(t => t[0] !== r.s && t[1] === r.k))] : any(ALL.filter(t => !fit(r, t)), 2), b = board(r), [l1, l2] = b.children;
      return c.sort({
        key: 'xep-' + rid(r), label: cap(ifS(r).slice(0, -1)).replace(', cho vào hộp tím', ' thì vào hộp tím'), skill: 'rb.neu', scene: b,
        bins: [{ id: 1, html: `<span class="K3-p">${pic(BOX(BL))}</span>` }, { id: 0, html: `<span class="K3-p">${pic(BOX(YE))}</span>` }], items: [...yes, ...(yes.length < 2 ? yes : []), ...tricky].map(t => ({ t, bin: fit(r, t) ? 1 : 0, html: `<span class="K3-p">${pic(thing(t))}</span>` })),
        ask: async () => { await c.say(P.rule); await c.lit(l1, ifS(r)); await c.lit(l2, P.else_); await c.say(P.go); },
        explain: async it => { await c.say(thingS(it.t)); await c.lit(it.bin ? l1 : l2, whyS(r, !!it.bin)); if (r.s && r.k && !it.bin) await c.say(P.both); await c.say(it.bin ? ifS(r) : P.else_); }, brief: async it => { await c.lit(it.bin ? l1 : l2, it.bin ? ifS(r) : P.else_); },
        after: () => c.say(P.yes),
      });
    };
    // bảng luật nhiều dòng, robot gặp một tình huống
    const lam = (n, code, hide) => () => {
      const ks = any(code ? CO : Object.keys(SEE), n), acts = G.shuffle(Object.keys(ACT)), A = k => code ? ACT[acts[ks.indexOf(k)]] : DOI[k], now = one(ks), line = k => code ? cw(k, acts[ks.indexOf(k)]) : when(k), see = k => code ? blob(k) : SEE[k].i;
      const w = G.el('div', 'NT-w'), b = G.el('div', 'NT-r', ks.map(k => `<div>${sv(see(k), 78)}${AR}${sv(A(k).i, 78)}</div>`).join('')), bot = G.el('div', 'XK-paper NT-b', `<i></i>${X.robot(X.mine())}`), bub = bot.querySelector('i'); w.append(b, bot); const rows = [...b.children];
      const extra = code ? [] : any(Object.keys(DOI).filter(k => !ks.includes(k)), 3 - n);
      return c.choice({
        key: `lam-${code ? 'mau-' : ''}${n}-${now}`, label: line(now).slice(0, -1), skill: 'rb.neu', scene: w,
        options: [...ks, ...extra].map(k => ({ k, ok: k === now, cls: 'pic', html: `<span class="K3-p">${pic(code ? A(k).i : DOI[k].i)}</span>` })),
        ask: async () => { b.classList.remove('hide'); bub.innerHTML = ''; await c.say(P.rule); for (const [i, k] of ks.entries()) await c.lit(rows[i], line(k)); if (hide) { await c.say(P.gone); b.classList.add('hide'); } bub.innerHTML = sv(see(now), 84); await c.say(code ? sees(now) : seen(now)); await c.say(P.now); },
        explain: async o => { b.classList.remove('hide'); await c.say(chose((code ? A(o.k) : DOI[o.k]).t)); await c.say(P.look); await c.lit(rows[ks.indexOf(now)], line(now)); }, brief: async () => { b.classList.remove('hide'); await c.lit(rows[ks.indexOf(now)], line(now)); },
        after: async () => { bot.classList.add('NT-joy'); await c.say(P.yes); },
      });
    };
    const two = (a, b) => { const w = G.el('div', 'NT-two'); for (const [col, xs] of [[BL, a], [YE, b]]) { const d = G.el('div', 'NT-box'); d.style.background = col === YE ? '#e9e6f2' : col; xs.forEach(t => { const e = G.el('button', 'NT-t', pic(thing(t))); e._t = t; d.appendChild(e); }); w.appendChild(d); } return w; };
    // xem hai hộp, đoán luật
    const doan = () => {
      const byS = Math.random() < .5, r = byS ? { s: one(Object.keys(SHP)) } : { k: one(CO) }, yes = any(ALL.filter(t => fit(r, t)), 3), no = any(ALL.filter(t => !fit(r, t)), 3);
      const bads = [...Object.keys(SHP).map(s => ({ s })), ...CO.map(k => ({ k }))].filter(x => rid(x) !== rid(r)), pick = [one(bads.filter(x => !!x.s === byS)), one(bads.filter(x => !!x.s !== byS))], sc = two(yes, no); sc.querySelectorAll('button').forEach(b => { b.disabled = true; });
      return c.choice({
        key: 'doan-' + rid(r), label: `Đoán luật: ${name(r)}`, skill: 'rb.neu', scene: sc, options: [r, ...pick].map(x => ({ x, ok: x === r, cls: 'pic', html: `<span class="K3-p">${pic(face(x))}</span>` })),
        ask: () => c.say(P.find), explain: async o => { await c.say(guessS(o.x)); await c.lit(sc.children[0], P.all); await c.lit([...sc.children[0].children].filter(e => !fit(o.x, e._t)), P.no); }, brief: () => c.lit([...sc.children[0].children], guessS(r)), after: () => c.lit([...sc.children[0].children], guessS(r)),
      });
    };
    // một món nằm nhầm hộp
    const nham = r => () => {
      const good = any(ALL.filter(t => fit(r, t)), r.s && r.k ? 1 : 2), bad = any(ALL.filter(t => !fit(r, t)), 4), x = bad.pop(), sc = two(G.shuffle([...good, x]), bad), b = board(r), w = G.el('div', 'Q-stack'); w.append(b, sc); const [l1, l2] = b.children;
      return c.tap({
        key: 'nham-' + rid(r), label: `Tìm món xếp nhầm: ${name(r)}`, skill: 'rb.loi', scene: w, targets: [...sc.querySelectorAll('button')].map(el => ({ el, ok: el._t === x })),
        ask: async () => { await c.lit(l1, ifS(r)); await c.lit(l2, P.else_); await c.say(P.bug); }, explain: async t => { await c.say(thingS(t.el._t)); await c.say(P.fine); await c.lit(l1, ifS(r)); }, brief: () => c.lit(l1, ifS(r)), after: async () => { await c.say([thingS(x), whyS(r, false)]); },
      });
    };
    const s = () => one(Object.keys(SHP)), k = () => one(CO);
    if (lv === 1) return [xep({ s: s() }), lam(2), xep({ k: k() }), lam(2), lam(3)];
    if (lv === 2) return [lam(2, 1), xep({ s: s(), no: 1 }), lam(3, 1), doan, nham({ k: k() }), xep({ k: k(), no: 1 })];
    return [xep({ s: s(), k: k() }), lam(2, 1, 1), doan, nham({ s: s(), no: 0 }), lam(3, 1, 1), xep({ s: s(), k: k() })];
  }
  const one_ = [...Object.keys(SHP).map(x => ({ s: x })), ...CO.map(x => ({ k: x }))], both = ALL.map(([s, k]) => ({ s, k }));
  G.Q.add({
    id: 'neuthi', kid: 'bum', area: 'rb', skill: 'rb.neu', trains: ['kn.dungdi'],
    title: 'Robot Nếu Thì', icon: '🔀', who: '👩‍💻',
    story: h => `${h} ơi, robot chưa biết khi nào làm gì. Con dạy robot nhé!`,
    goals: ['Mình dạy robot từng luật một nhé.', 'Luật khó hơn một chút nhé.', 'Thử thách đây! Con nhớ luật rồi làm nhé.'],
    end: P.end, bg: X.BG.robot, rounds,
    css: X.CSS + `
.NT-r{display:flex;gap:18px;flex:none}.NT-r>div{position:relative;display:flex;align-items:center;gap:10px;background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:8px 16px;font-size:36px;transition:transform .2s,background .2s}
.NT-r em{position:absolute;left:18px;top:8px;width:74px;height:74px;}.NT-r em svg{width:100%;height:100%}
.NT-r.hide>div{filter:blur(16px);opacity:.5}
.NT-v{display:block;flex:none}.NT-v svg{width:100%;height:100%;overflow:visible;display:block}
.NT-w{display:flex;gap:44px;align-items:center}.NT-w .NT-r{flex-direction:column}
.NT-b{width:260px;height:340px;padding:10px;overflow:visible}.NT-b i{position:absolute;right:-60px;top:-26px;width:124px;height:124px;border-radius:50%;background:#fff;border:5px solid ${K};display:flex;align-items:center;justify-content:center;z-index:3}.NT-b i:empty{display:none}
.NT-joy{animation:NT-joy .3s 6 alternate ease-in-out}@keyframes NT-joy{to{transform:translateY(-16px) rotate(3deg)}}
.NT-two{display:flex;gap:26px}.NT-box{display:flex;gap:10px;padding:18px;border-radius:30px;border:6px solid ${K};box-shadow:0 9px 0 ${K};transition:transform .2s}
.NT-t{width:104px;height:104px;border-radius:22px;background:#fffaf0;border:4px solid ${K};padding:10px}.NT-t svg{width:100%;height:100%;display:block}.NT-t:disabled{opacity:1}.K3-root .NT-t.g-locked{opacity:1;filter:none}
.q_neuthi3 .Q-stack{gap:14px}
`,
    lines: () => [...Object.values(P), ...one_.flatMap(r => [ifS(r), ifS({ ...r, no: 1 }), guessS(r), whyS(r, true), whyS(r, false)]), ...both.flatMap(r => [ifS(r), whyS(r, true), whyS(r, false)]), ...ALL.map(thingS), ...Object.keys(SEE).flatMap(k => [when(k), seen(k), chose(DOI[k].t)]), ...CO.flatMap(k => [sees(k), ...Object.keys(ACT).map(a => cw(k, a))]), ...Object.values(ACT).map(a => chose(a.t))],
  });
})();


// ===== Nhiệm vụ "Ai Dùng Khoa Học?" (nghekh) — nghề nào cũng dùng khoa học: biết gì, dùng đồ gì, đoán rồi thử như kỹ sư =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['kh.nghe'] = 'Nghề nào dùng khoa học';
  const some = (a, n) => G.shuffle([...a]).slice(0, n), em = (e, x = 50, y = 80, s = 80) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const ART = {
    can: `<path d="M30 40H70L74 86H26Z" fill="#5fc8ff" ${st}/><path d="M70 62L94 40M90 32L99 44" fill="none" ${st} stroke-width="6"/><path d="M34 40Q34 16 54 18T66 40" fill="none" ${st} stroke-width="6"/><path d="M95 50v8M88 54v8" stroke="#4a90f0" stroke-width="4" stroke-linecap="round"/>`,
    hose: `<path d="M12 78Q4 40 34 44T58 70 84 42" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M12 78Q4 40 34 44T58 70 84 42" fill="none" stroke="#ff6b5c" stroke-width="8" stroke-linecap="round"/><path d="M76 48L88 30 97 37 85 54Z" fill="#ffd23f" ${st}/><path d="M92 22L95 8M98 27L99 16" stroke="#4a90f0" stroke-width="5" stroke-linecap="round"/>`,
    pot: `<path d="M16 46H84V78Q84 88 74 88H26Q16 88 16 78Z" fill="#c9ced9" ${st}/><path d="M4 54H16M84 54H96" ${st} stroke-width="8"/><path d="M12 46H88" ${st} stroke-width="7"/><path d="M34 34q-6-8 0-16M50 34q-6-8 0-16M66 34q-6-8 0-16" fill="none" ${st} stroke="#8d80ab"/>`,
    ruler: `<path d="M8 66L66 8 92 34 34 92Z" fill="#ffd23f" ${st}/><path d="M22 52l9 9M34 40l13 13M46 28l9 9M58 16l13 13" ${st}/>`,
    bang: `<g transform="rotate(-35 50 50)"><rect x="6" y="32" width="88" height="36" rx="18" fill="#f2b98a" ${st}/><rect x="34" y="34" width="32" height="32" fill="#ffe9d6" stroke="${K}" stroke-width="3"/><path d="M18 44v.1M18 56v.1M26 50v.1M82 44v.1M82 56v.1M74 50v.1M44 44v.1M56 44v.1M44 56v.1M56 56v.1" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`,
    nguoi: `<path d="M42 62V92M58 62V92" ${st} stroke-width="11"/><path d="M34 42L18 62M66 42L82 62" ${st} stroke-width="9"/><path d="M34 36H66L68 70H32Z" fill="#ff8fa5" ${st}/><circle cx="50" cy="21" r="16" fill="#ffd9b8" ${st}/><path d="M34 20Q36 4 50 4T66 20Q50 10 34 20Z" fill="#7a4524" ${st}/><circle cx="44" cy="22" r="2" fill="${K}"/><circle cx="56" cy="22" r="2" fill="${K}"/><path d="M45 28q5 4 10 0" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`,
    bridge: `<path d="M0 88Q25 74 50 88T100 88V100H0Z" fill="#5fc8ff"/><path d="M4 44H96V56H4Z" fill="#d9934f" ${st}/><path d="M24 56V92M50 56V92M76 56V92" ${st} stroke-width="8"/>`,
  };
  const pic1 = a => (ART[a] ? ART[a] : em(a));
  // nghề: [hình, tên, việc cần giúp (hình, câu hỏi), điều nghề này biết, đồ dùng (hình, tên)]
  const J = {
    bacsi: ['👩‍⚕️', 'Bác sĩ', '🤒', 'Bạn nhỏ bị sốt. Ai giúp được?', 'Bác sĩ hiểu cơ thể người.', '🌡️', 'nhiệt kế'],
    nongdan: ['👨‍🌾', 'Bác nông dân', '🥕', 'Ai trồng cà rốt cho mình ăn?', 'Bác nông dân biết cây cần gì để lớn.', 'can', 'bình tưới'],
    phihanh: ['👩‍🚀', 'Phi hành gia', '🌕', 'Ai bay lên Mặt Trăng?', 'Phi hành gia hiểu về bầu trời, không gian.', '🚀', 'tên lửa'],
    daubep: ['👨‍🍳', 'Đầu bếp', '🍲', 'Ai nấu món súp nóng?', 'Đầu bếp biết đồ ăn đổi khi gặp nóng.', 'pot', 'cái nồi'],
    kysu: ['👷', 'Kỹ sư', 'bridge', 'Ai xây cây cầu chắc chắn?', 'Kỹ sư biết vật nào cứng, vật nào chắc.', 'ruler', 'cây thước'],
    cuuhoa: ['👩‍🚒', 'Lính cứu hoả', '🔥', 'Ai dập được lửa?', 'Lính cứu hoả biết nước làm lửa tắt.', 'hose', 'vòi nước'],
  }, ID = Object.keys(J);
  const P = {
    tool: 'Người này cần đồ nào để làm việc?', isT: 'Đây là',
    sort: 'Nghề này cần hiểu điều gì?', body: 'Cơ thể', plant: 'Cây cối', sky: 'Bầu trời',
    bodyL: 'Việc này là chăm sóc cơ thể.', plantL: 'Việc này là chăm sóc cây.', skyL: 'Việc này là tìm hiểu bầu trời.',
    build: 'Con đặt trụ cho cầu thật chắc nhé.', how: 'Chạm vào chỗ dưới cầu để đặt trụ.', test: 'Con bấm dấu tích thì xe chạy thử.', gap: 'Chỗ này dài quá, không có trụ đỡ.', waste: 'Mình dùng nhiều trụ quá. Con bớt đi nhé.', even: 'Trụ cách đều nhau thì cầu chắc.', ok: 'Cầu chắc rồi! Xe qua được!',
    steps: 'Nhà khoa học làm việc thế nào? Con xếp nhé.', s0: 'Đầu tiên, mình đặt câu hỏi.', s1: 'Rồi mình đoán.', s2: 'Tiếp theo, mình làm thử.', s3: 'Cuối cùng, mình xem kết quả.', not: 'Bước này chưa tới lượt.',
    sure: 'Kỹ sư muốn biết cầu giấy có chắc không. Nên làm gì?', oTest: 'Đặt đồ lên cầu để thử.', oGuess: 'Nhắm mắt lại rồi đoán.', oPaint: 'Tô màu cho cầu thật đẹp.', wGuess: 'Đoán thôi thì chưa biết chắc.', wPaint: 'Màu đẹp không làm cầu chắc hơn.', yTest: 'Thử rồi nhìn kết quả thì mới biết.',
    use: 'Ai đang dùng khoa học? Con chạm hết nhé.', every: 'Đúng rồi, nghề nào cũng dùng khoa học!', no: 'Bạn này đang ngủ, chưa dùng khoa học.', end: 'Lớn lên con muốn làm nghề gì nào?',
  };
  const TASK = { body: [['🌡️', 'Đo nhiệt độ cho bạn ốm'], ['🦷', 'Khám răng'], ['bang', 'Băng vết xước']], plant: [['can', 'Tưới rau'], ['🌱', 'Gieo hạt'], ['🍎', 'Hái táo chín']], sky: [['🔭', 'Ngắm sao bằng kính'], ['🚀', 'Bay ra ngoài không gian'], ['🌕', 'Chụp ảnh Mặt Trăng']] };
  const STEP = [['❓', P.s0], ['💭', P.s1], ['🧪', P.s2], ['👀', P.s3]];
  const CSS = `
.NK-f{width:270px;height:270px}.NK-f svg{width:100%;height:100%;overflow:visible}.NK-duo{display:flex;gap:26px;align-items:center}.K3-panel.NK-p{padding:12px 30px}
.q_nghekh3 .K3-card.pic .K3-p{width:176px;height:176px}
.NK-br{position:relative;width:820px;height:400px;border:6px solid ${K};border-radius:32px;background:linear-gradient(#cdeeff 0 62%,#4fa9e8 62%);overflow:hidden}
.NK-deck{position:absolute;left:80px;width:660px;top:150px;height:30px;background:#d9934f;border:5px solid ${K};box-sizing:border-box;border-radius:8px}
.NK-bank{position:absolute;top:150px;bottom:-6px;width:86px;background:#8fce6a;border:5px solid ${K};box-sizing:border-box}
.NK-br button{position:absolute;top:180px;width:84px;height:214px;background:none;border:0;padding:0}.NK-br button::after{content:"";position:absolute;left:24px;right:24px;top:0;bottom:-8px;border:4px dashed #fff;border-radius:8px}.NK-br button.on::after{background:#a3a3b0;border:5px solid ${K}}
.NK-car{position:absolute;left:4px;top:78px;font-size:70px;line-height:80px;transform:scaleX(-1);transition:left 1.6s linear,top .5s ease-in}
.NK-kho{position:absolute;right:22px;top:14px;display:flex;gap:12px;padding:8px 16px;border-radius:18px;background:#fffaf0;border:4px solid ${K}}.NK-kho i{width:26px;height:64px;border-radius:7px;background:#a3a3b0;border:4px solid ${K};box-sizing:border-box}.NK-kho i.off{background:none;border-style:dashed;opacity:.4}.NK-kho.bad{background:#ffd0da;animation:K3-shake .45s}
.NK-bad{position:absolute;top:140px;height:50px;border-radius:14px;background:#ff5c6c;opacity:.75}
.NK-gr{display:grid;grid-template-columns:repeat(3,180px);gap:18px}.NK-gr button{width:180px;height:180px;border-radius:28px;border:5px solid ${K};background:#fffaf0;padding:8px}.NK-gr svg{width:100%;height:100%}
.q_nghekh3 .K3-card.st{min-width:0;width:170px;height:160px}.q_nghekh3 .K3-card.st .K3-p,.q_nghekh3 .K3-slot .K3-p{width:120px;height:120px}
.q_nghekh3 .Q-item{font-size:30px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c8ecff"/><g fill="#fff" opacity=".85"><ellipse cx="300" cy="110" rx="80" ry="26"/><ellipse cx="960" cy="90" rx="96" ry="28"/></g><g stroke="${K}" stroke-width="5"><path d="M30 330h130v330H30z" fill="#ffb3c1"/><path d="M1100 380h150v280h-150z" fill="#ffe08a"/><path d="M20 330l75-70 75 70z" fill="#ff7a8f"/></g><g fill="#fff" stroke="${K}" stroke-width="4"><path d="M52 370h34v40H52zM106 370h34v40h-34zM52 450h34v40H52zM106 450h34v40h-34zM1126 420h40v40h-40zM1186 420h40v40h-40zM1126 500h40v40h-40zM1186 500h40v40h-40z"/></g><path d="M0 640h1280v160H0z" fill="#93d36f"/><path d="M0 640h1280" stroke="${K}" stroke-width="5"/><path d="M0 730h1280v40H0z" fill="#f3dca8"/></svg>`;

  function rounds(c, lv) {
    const scene = a => G.el('div', 'K3-panel NK-p', `<div class="NK-f">${pic(pic1(a))}</div>`), is = j => `Đây là ${J[j][1].toLowerCase()}.`;
    const others = (j, n) => some(ID.filter(x => x !== j), n), k = lv === 1 ? 1 : 2;
    const whoQ = j => () => c.choice({
      key: 'ai-' + j, label: J[j][3], scene: scene(J[j][2]), options: [j, ...others(j, k)].map((x, i) => ({ x, ok: !i, cls: 'pic', html: card(J[x][0]) })),
      ask: () => c.say(J[j][3]), explain: async (o, el) => { await c.lit(el, [is(o.x), J[o.x][4]]); await c.say(J[j][3]); }, brief: () => c.say(J[j][4]), after: () => c.say(J[j][4]),
    });
    const WET = ['nongdan', 'cuuhoa'];                      // bình tưới và vòi nước đều tưới, đều dập lửa được: không để chung một câu
    const toolQ = j => () => c.choice({
      key: 'do-' + j, label: `Đồ dùng của ${J[j][1].toLowerCase()}`, scene: scene(J[j][0]), options: [j, ...some(ID.filter(x => x !== j && !(WET.includes(x) && WET.includes(j))), 2)].map((x, i) => ({ x, ok: !i, cls: 'pic', html: card(pic1(J[x][5])) })),
      ask: () => c.say([is(j), P.tool]), explain: async (o, el) => { await c.lit(el, `${P.isT} ${J[o.x][6]}.`); await c.say(J[j][4]); }, brief: () => c.say(J[j][4]), after: () => c.say(`${P.isT} ${J[j][6]}.`),
    });
    const sortQ = () => c.sort({
      key: 'hieu', label: 'Việc này cần hiểu cơ thể, cây hay bầu trời', bins: [['body', 'nguoi'], ['plant', '🌳'], ['sky', '🌙']].slice(0, lv === 1 ? 2 : 3).map(([id, e]) => ({ id, html: card(pic1(e), P[id]) })),
      items: Object.keys(TASK).slice(0, lv === 1 ? 2 : 3).flatMap(b => some(TASK[b], lv === 1 ? 2 : b === 'sky' ? 1 : 2).map(t => ({ t, bin: b, html: card(pic1(t[0])) }))),
      ask: () => c.say(P.sort), show: it => c.say(it.t[1] + '.'), explain: (it, b, api) => c.lit(api.el, P[it.bin + 'L']),
    });
    // kho chỉ có đúng số trụ cần (hiện ở góc cầu); hết trụ thì phải gỡ một trụ rồi đặt chỗ khác, không bị tính sai
    // cầu n nhịp; hai nhịp liền không có trụ thì xe còn qua, ba nhịp liền thì gãy
    const bridgeQ = n => () => {
      const need = n / 2 - 1, W1 = 660 / n, x = i => 80 + i * W1; let on, btn, box, car, kho;
      const paint = () => { btn.forEach((b, i) => b.classList.toggle('on', on.has(i + 1))); [...kho.children].forEach((e, i) => e.classList.toggle('off', i < on.size)); }, clear = () => box.querySelectorAll('.NK-bad').forEach(e => e.remove());
      const reset = () => { on = new Set(); clear(); car.style.transition = 'none'; car.style.left = '4px'; car.style.top = '78px'; paint(); }, good = Array.from({ length: need }, (_, i) => 2 * (i + 1));
      const hole = () => { const p = [0, ...[...on].sort((a, b) => a - b), n]; for (let i = 1; i < p.length; i++) if (p[i] - p[i - 1] > 2) return [p[i - 1], p[i]]; return null; };
      const drive = async to => { car.style.transition = ''; void car.offsetWidth; car.style.left = to + 'px'; await c.nap(1650); };
      return c.make({
        key: 'cau-' + n, label: `Đặt ${need} trụ đỡ cầu ${n} nhịp`,
        build(h, api) {
          box = G.el('div', 'NK-br', '<div class="NK-bank" style="left:-5px"></div><div class="NK-bank" style="right:-5px"></div><div class="NK-deck"></div>'); car = G.el('div', 'NK-car', '🚚'); kho = G.el('div', 'NK-kho', '<i></i>'.repeat(need));
          btn = Array.from({ length: n - 1 }, (_, i) => { const b = G.el('button'); b.style.left = x(i + 1) - 42 + 'px'; b.setAttribute('aria-label', 'Trụ ' + (i + 1)); return api.on(b, () => { clear(); if (on.has(i + 1)) on.delete(i + 1); else if (on.size < need) on.add(i + 1); else { G.sfx('wrong'); c.retrigger(kho, 'bad'); G.say(P.waste); return; } paint(); }); });
          box.append(...btn, car, kho); h.append(box); reset();
        },
        ready: () => on.size > 0, check: () => (hole() ? 'gap' : on.size > need ? 'waste' : true), reset, wrong: () => { on = new Set([1]); paint(); }, solve: async fast => { reset(); for (const i of good) { on.add(i); paint(); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        ask: r => c.say(r ? [P.build, P.how] : [P.build, P.how, P.test]),
        explain: async r => { if (r === 'gap') { const [a, b] = hole(), m = G.el('div', 'NK-bad'); await drive(x((a + b) / 2) - 40); m.style.left = x(a) + 'px'; m.style.width = x(b) - x(a) + 'px'; box.append(m); car.style.top = '120px'; await c.say([P.gap, P.even]); } else await c.say(P.waste); },
        brief: r => c.say(P[r]), after: async () => { await drive(730); await c.say(P.ok); },
      });
    };
    const stepQ = () => c.order({
      key: 'cac-buoc', label: 'Xếp các bước làm khoa học', slots: STEP.map((_, i) => String(i + 1)), slotSize: [150, 130], items: STEP.map((s, pos) => ({ s, pos, cls: 'st', html: card(s[0]) })),
      ask: () => c.say(P.steps), explain: async (o, pos) => c.say([P.not, STEP[pos][1]]), brief: (o, pos) => c.say(STEP[pos][1]), placed: o => c.say(o.s[1]),
    });
    const sureQ = () => {
      const O = [['oTest', '🧱'], ['oGuess', '🙈'], ['oPaint', '🖌️']], s = scene('bridge');
      return c.choice({
        key: 'thu-moi-biet', label: 'Muốn biết cầu chắc không thì phải thử', scene: s, options: O.map(([o, e], i) => ({ o, ok: !i, cls: 'pic', html: card(e) })),
        ask: async () => { await c.say(P.sure); for (const [o] of O) await c.lit([...c.main.querySelectorAll('.K3-card')].find(x => x._o.o === o), P[o]); },
        explain: async (o, el) => c.lit(el, P['w' + o.o.slice(1)]), brief: () => c.say(P.yTest), after: () => c.say(P.yTest),
      });
    };
    const useQ = () => {
      const g = G.el('div', 'NK-gr'), T = G.shuffle([...some(ID, 4).map(j => [J[j][0], 1]), ['😴', 0], ['😴', 0]]).map(([e, ok]) => ({ el: G.el('button', '', pic(em(e))), ok: !!ok })), lay = () => G.shuffle(T).forEach(t => g.append(t.el)); lay();
      return c.tap({ key: 'ai-dung', label: 'Nghề nào cũng dùng khoa học', scene: g, targets: T, reshuffle: lay, ask: () => c.say(P.use), explain: t => c.lit(t.el, P.no), after: () => c.say(P.every) });
    };
    const j = G.shuffle(ID);
    if (lv === 1) return [whoQ(j[0]), whoQ(j[1]), bridgeQ(4), sortQ, useQ];
    if (lv === 2) return [whoQ(j[0]), toolQ(j[1]), bridgeQ(6), toolQ(j[2]), sortQ, whoQ(j[3])];
    return [stepQ, bridgeQ(8), sureQ, toolQ(j[0]), sortQ, toolQ(j[1])];
  }

  G.Q.add({
    id: 'nghekh', fresh: true, area: 'kh', skill: 'kh.nghe', trains: ['kh.vatlieu', 'kh.cay'],
    title: 'Ai Dùng Khoa Học?', icon: '👷', who: '👷',
    story: h => `${h} ơi, trong thành phố ai cũng dùng khoa học. Mình đi xem nhé!`,
    goals: ['Mình xem ai giúp được việc gì nhé.', 'Mình tìm đồ nghề và xây cầu nhé.', 'Thử thách khó đây! Con đoán rồi thử như kỹ sư nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P).filter(x => x !== P.isT), ...Object.values(J).flatMap(a => [`Đây là ${a[1].toLowerCase()}.`, a[3], a[4], `${P.isT} ${a[6]}.`]), ...Object.values(TASK).flat().map(t => t[1] + '.')],
  });
})();


// ===== Nhiệm vụ "Viết Thư Cho Bà" (ngheviet): nghe từ rồi gõ chữ và dấu để viết; sửa chữ sai; viết hoa đầu câu và tên riêng =====
(function () {
  G.learn.SKILLS['tv.ngheviet'] = 'Nghe rồi viết từ ngắn';
  const K = '#2b2140', { pic } = G.K3, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  // ---------- dấu thanh (khung 100x100)
  const T = {
    s: { c: '\u0301', n: 'dấu sắc', d: 'M34 68L66 32' }, h: { c: '\u0300', n: 'dấu huyền', d: 'M34 32L66 68' },
    r: { c: '\u0309', n: 'dấu hỏi', d: 'M36 34C40 18 68 18 68 38C68 54 50 52 50 74' }, z: { c: '\u0323', n: 'dấu nặng', d: 'M50 50v.1' },
  };
  const mark = t => `<svg viewBox="0 0 100 100"><path d="${T[t].d}" fill="none" stroke="#e2403a" stroke-width="${t === 'z' ? 30 : 15}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // ---------- từ: tiếng = [chữ, chỗ đặt dấu, dấu]
  const W = [
    ['ba', [['ba', 1, '']], '👨', 'ba của bé'], ['me', [['me', 1, 'z']], '👩', 'mẹ của bé'], ['ba2', [['ba', 1, 'h']], '👵', 'bà ngoại'], ['ca', [['ca', 1, 's']], '🐟', 'con cá'],
    ['be', [['be', 1, 's']], '👶', 'em bé'], ['bo', [['bo', 1, 'h']], '🐄', 'con bò'], ['ho', [['hô', 1, 'r']], '🐯', 'con hổ'], ['la', [['la', 1, 's']], '🍃', 'chiếc lá'],
    ['co', [['co', 1, 'r']], '🌱', 'bụi cỏ'], ['co2', [['cơ', 1, 'h']], '🚩', 'lá cờ'], ['bo2', [['bơ', 1, '']], '🥑', 'quả bơ'], ['le', [['lê', 1, '']], '🍐', 'quả lê'],
    ['keo', [['keo', 1, 'z']], '🍬', 'viên kẹo'], ['meo', [['meo', 1, 'h']], '🐱', 'con mèo'], ['tao', [['tao', 1, 's']], '🍎', 'quả táo'], ['hoa', [['hoa', 1, '']], '🌸', 'bông hoa'],
    ['dudu', [['đu', 1, ''], ['đu', 1, 'r']], `<ellipse cx="50" cy="52" rx="42" ry="30" fill="#ff9a3c" stroke="${K}" stroke-width="4" transform="rotate(-18 50 52)"/><ellipse cx="50" cy="52" rx="26" ry="13" fill="#d95f1c" transform="rotate(-18 50 52)"/><g fill="${K}"><circle cx="36" cy="57" r="4"/><circle cx="46" cy="50" r="4"/><circle cx="50" cy="58" r="4"/><circle cx="58" cy="48" r="4"/><circle cx="65" cy="50" r="4"/></g><path d="M90 38l9-6" stroke="#4fa64a" stroke-width="7" stroke-linecap="round"/>`],
    ['laco', [['la', 1, 's'], ['cơ', 1, 'h']], '🚩'], ['bome', [['bo', 1, 'h'], ['me', 1, 'z']], '🐄'],
  ].map(([id, sy, art, ph]) => {
    const t = sy.map(tile).join(' '); return { id, sy, art, t, say: ph ? `${t}, ${ph}.` : `${t}.` };
  });
  function glyph(l, t) { return (l + (t ? T[t].c : '')).normalize('NFC'); }
  function tile([ls, v, t]) { return [...ls].map((l, i) => i === v ? glyph(l, t) : l).join(''); }
  const by = id => W.find(w => w.id === id), ONE = W.filter(w => w.sy.length === 1), TWO = [by('dudu'), by('laco'), by('bome')];
  // chữ dễ nhầm; mức 1 dùng chữ khác hẳn
  const NEAR = { a: ['ă', 'â'], o: ['ô', 'ơ'], 'ô': ['o', 'ơ'], 'ơ': ['o', 'ô'], e: ['ê'], 'ê': ['e'], u: ['ư'], b: ['d'], 'đ': ['d', 'b'] };
  const CONS = ['b', 'c', 'm', 'h'], FARV = { a: ['e', 'u'], o: ['e', 'u'], 'ô': ['a', 'e'], 'ơ': ['a', 'e'], e: ['a', 'u'], 'ê': ['a', 'o'], u: ['a', 'e'] };
  const far = (l, nx) => FARV[l] || any(CONS.filter(x => x !== l && !(x === 'c' && 'eê'.includes(nx))), 2);   // c không đứng trước e, ê
  const NAME = { 'ă': 'á', 'â': 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', 'đ': 'đờ', h: 'hờ', k: 'ca', l: 'lờ', m: 'mờ', t: 'tờ' }, nm = l => NAME[l] || l;
  const ALL = ['a', 'ă', 'â', 'o', 'ô', 'ơ', 'e', 'ê', 'u', 'ư', 'b', 'c', 'd', 'đ', 'h', 'k', 'l', 'm', 't'], NEED = ALL.filter(l => !['ă', 'â', 'ư', 'd'].includes(l));
  const HATS = { 'ă': ', có mũ cong', 'â': ', có mũ nhọn' }, got = l => `Đó là chữ ${nm(l)}${HATS[l] || ''}.`, need = l => `Chỗ này cần chữ ${nm(l)}.`, gotT = t => t ? `Đó là ${T[t].n}.` : 'Từ này còn thiếu dấu.', needT = t => t ? `Chỗ này cần ${T[t].n}.` : 'Chỗ này không có dấu.';
  const S = [   // câu: chữ thường hết, bé chạm để viết hoa; đúng khi hoa ở đầu câu và tên riêng
    { id: 'na-ca', w: ['bé', 'Na', 'có', 'cá'], art: '🐟' }, { id: 'ti-ba', w: ['bà', 'bế', 'bé', 'Tí'], art: '👵' }, { id: 'na-ga', w: ['mẹ', 'cho', 'Na', 'lê'], art: '🍐' }, { id: 'ti-keo', w: ['ba', 'cho', 'Tí', 'kẹo'], art: '🍬' },
  ].map(s => ({ ...s, t: s.w.map((x, i) => i ? x : x[0].toUpperCase() + x.slice(1)).join(' ') + '.' }));
  const P = {
    miss: 'Chữ nào còn thiếu?', write: 'Con nghe rồi viết từ này nhé.', pick: 'Thư nào viết đúng từ này?', fix: 'Có một chỗ viết sai. Con sửa nhé.', undo: 'Chạm vào chữ sai để bỏ ra.', tone: 'Con nhớ chọn dấu nhé.',
    cap: 'Con chạm chữ cái để viết hoa.', first: 'Chữ đầu câu phải viết hoa.', name: 'Tên riêng phải viết hoa.', low: 'Chữ này không cần viết hoa.', again: 'Con nghe lại nhé.', end: 'Bà nhận được thư rồi! Bà vui lắm!',
  };

  // ---------- chữ viết tay, nét theo thứ tự viết; x: mép vào, mép ra; m: giữa chữ để đặt dấu
  const OV = 'M69 60A20 22 0 1 0 70 70', MOC = 'M71 50V84Q71 94 80 94Q88 92 92 82', EE = 'M22 80Q46 78 60 62Q66 50 54 49Q36 50 35 74Q36 94 54 94Q68 93 78 80', OO = 'M54 50A20 22 0 1 0 56 50Q66 66 84 60', HAT = 'M38 40L52 27L66 40', CU = ['M20 66L34 50V82Q34 94 46 94Q60 92 66 76', 'M66 50V84Q66 94 76 94Q84 92 88 82'];
  const H = {
    a: [30, 92, 52, OV, MOC], e: [22, 78, 50, EE], 'ê': [22, 78, 50, EE, 'M36 40L50 27L64 40'], o: [32, 84, 54, OO], 'ô': [32, 84, 54, OO, HAT], 'ơ': [32, 84, 50, OO, 'M70 58Q84 52 78 40'], u: [20, 88, 52, ...CU],
    b: [24, 84, 0, 'M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 52 94Q70 92 70 70Q70 56 62 53Q66 64 84 60'], c: [31, 74, 0, 'M66 60Q56 46 42 52Q30 60 31 74Q34 94 52 94Q64 93 74 80'], 'đ': [30, 92, 0, OV, 'M71 18V84Q71 94 80 94Q88 92 92 82', 'M58 31H86'],
    h: [20, 86, 0, 'M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 68Q50 42 60 58V84Q62 94 71 93Q80 91 86 82'], k: [20, 80, 0, 'M20 76Q50 58 50 28Q50 10 41 11Q32 14 32 40V94', 'M32 70Q50 42 59 54Q60 68 38 70Q54 72 57 85Q61 95 70 93Q76 91 80 82'],
    l: [24, 68, 0, 'M24 76Q54 60 54 28Q54 10 45 11Q36 14 36 40V78Q38 94 50 94Q62 93 68 80'], m: [10, 92, 0, 'M10 62Q22 44 28 58V94', 'M28 66Q44 40 50 58V94', 'M50 66Q66 40 72 58V84Q74 94 82 93Q88 91 92 82'], t: [20, 60, 0, 'M20 78L38 52', 'M38 26V84Q39 94 46 94Q55 92 60 80', 'M27 50H51'],
  };
  function hand(w) {
    let x = 16, o = '', n = 0; const p = (d, sw = 6) => `<path class="NV-ink" style="animation-delay:${(n++ * .22).toFixed(2)}s" pathLength="1" d="${d}" stroke-width="${sw}"/>`;
    w.sy.forEach(([ls, v, t]) => {
      [...ls].forEach((l, i) => {
        const [a, b, m, ...ds] = H[l], dx = x - a, up = l === 'ô' || l === 'ê';
        o += `<g transform="translate(${dx} 0)">${ds.map(d => p(d)).join('')}`;
        if (t && i === v) o += t === 'z' ? `<circle class="NV-dot" cx="${m}" cy="108" r="5"/>` : `<g transform="translate(${m + (up ? 14 : 0)} ${up ? -8 : 0})">${p({ s: 'M-7 38L7 24', h: 'M-8 24L6 38', r: 'M-6 20Q-2 12 6 18Q10 26 1 30V37' }[t])}</g>`;
        o += '</g>'; x = b + dx;
      }); x += 34;
    });
    const wd = x - 18, ht = w.sy.length > 1 ? 200 : 240;
    return G.el('div', 'K3-panel NV-hand', `<span class="K3-p">${pic(w.art)}</span><svg viewBox="0 -8 ${wd} 126" style="height:${ht}px;width:${Math.round(wd * ht / 126)}px"><path d="M0 50H${wd}M0 94H${wd}" stroke="#bcd9f5" stroke-width="1.5"/><g fill="none" stroke="#2f6fe0" stroke-linecap="round" stroke-linejoin="round">${o}</g></svg>`);
  }

  const CSS = `
.q_ngheviet3 .NV-env{flex-direction:column;gap:12px;padding:16px 34px 20px;position:relative;background:#fff8e6}
.q_ngheviet3 .NV-env>.K3-p{width:150px;height:150px}
.NV-line{display:flex;gap:46px;align-items:center}.NV-sy{display:flex;gap:10px}
.NV-t{position:relative;width:104px;height:140px;border:6px dashed #8d80ab;border-radius:24px;background:#fff;color:${K};font:900 88px/1 Nunito,Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:0}
.NV-t.full{border:5px solid ${K};background:#e7f4ff}.NV-t.over{background:#fff1a8}.NV-t.pop{animation:NV-pop .35s}.NV-t.fixed{background:#fffaf0}.NV-t.bad,.Q-hit.bad{animation:K3-shake .45s;background:#ffd0da}
.NV-t svg{position:absolute;width:60px;height:60px;left:16px;top:0}.NV-t svg.z{top:78px}
.NV-kb{display:flex;flex-direction:column;gap:12px;align-items:center}.NV-kr{display:flex;gap:12px}
.NV-k{width:96px;height:92px;border-radius:22px;border:5px solid ${K};background:#fffaf0;box-shadow:0 7px 0 ${K};color:${K};font:900 60px/1 Nunito,Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:0}
.NV-k.big{width:140px;height:136px;font-size:88px}.NV-k.to{background:#ffe9e6;height:84px}.NV-k svg{width:66px;height:66px}
.q_ngheviet3 .NV-hand{gap:30px}.q_ngheviet3 .NV-hand .K3-p{width:140px;height:140px;flex:none}
.NV-ink{stroke-dasharray:1;stroke-dashoffset:1;opacity:0;animation:NV-ink .3s linear forwards}.NV-dot{fill:#2f6fe0;stroke:none;opacity:0;animation:NV-ink .3s 1.2s forwards}
@keyframes NV-ink{1%{opacity:1}to{stroke-dashoffset:0;opacity:1}}@keyframes NV-pop{0%{transform:translateY(40px) scale(.6)}70%{transform:scale(1.12)}}
.q_ngheviet3 .K3-card.NV-w{font-size:76px;height:140px}
.NV-sen{display:flex;gap:24px;align-items:center;font:900 72px/1 Nunito,Arial,sans-serif}.NV-sen span{display:flex;align-items:center;gap:3px}
.NV-c{width:84px;height:112px;border:5px solid ${K};border-radius:20px;background:#fff;color:${K};font:inherit;display:flex;align-items:center;justify-content:center;padding:0}.NV-c.up{background:#ffe27a}.NV-c.pop{animation:NV-pop .35s}.NV-c.bad{background:#ffd0da;animation:K3-shake .45s}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d8efdf"/><g fill="#c4e4ce">${Array.from({ length: 28 }, (_, i) => `<circle cx="${90 + (i % 7) * 185}" cy="${70 + (i / 7 | 0) * 160}" r="12"/>`).join('')}</g><path d="M0 650H1280V800H0Z" fill="#d9a066"/><path d="M0 650H1280" stroke="${K}" stroke-width="5"/><g transform="translate(1100 560)" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M0 0h130v86H0z" fill="#fffaf0"/><path d="M0 0l65 48L130 0" fill="none"/><circle cx="65" cy="46" r="13" fill="#ff5c6c"/></g><g transform="translate(60 330)" stroke="${K}" stroke-width="5"><path d="M0 0h110v120H0z" fill="#ffb84d"/><path d="M0 40h110" /><path d="M24 20h62" stroke-width="9"/></g></svg>`;

  function rounds(c, lv) {
    const finish = async (host, w) => { host.innerHTML = ''; host.appendChild(hand(w)); await c.say(w.say); await c.nap(1100); };
    // start: null là trống; gap: chỉ thiếu một ô; bad: từ viết sai sẵn {s, i, l} hoặc {s, t}
    const typing = (w, o) => () => {
      const Y = w.sy, st = {}, els = []; let line, kb;
      const reset0 = () => { Y.forEach(([ls, v, t], s) => { st[s] = { l: [...ls].map((l, i) => o.gap != null ? (i === o.gap ? null : l) : o.bad ? l : null), t: o.gap != null || o.bad ? t : '' }; }); if (o.bad) { const b = o.bad; if (b.l) st[b.s].l[b.i] = b.l; else st[b.s].t = b.t; } };
      const draw = (s, i) => Y.forEach(([, v], a) => els[a].forEach((e, j) => {
        const l = st[a].l[j], t = j === v ? st[a].t : ''; e.className = 'NV-t Q-ctl' + (l ? ' full' : '') + (o.gap != null && j !== o.gap ? ' fixed' : '') + (a === s && j === i ? ' pop' : '');
        e.innerHTML = l ? glyph(l, t) : t ? mark(t).replace('<svg', `<svg class="${t}"`) : '';
      }));
      const put = (l, at) => { let p = at; if (!p) for (let s = 0; s < Y.length && !p; s++) { const i = st[s].l.indexOf(null); if (i >= 0) p = [s, i]; } if (!p || (o.gap != null && p[1] !== o.gap)) return; st[p[0]].l[p[1]] = l; draw(...p); };
      const tone = (t, at) => { let s = at ? at[0] : 0; if (!at) { if (o.bad && !o.bad.l) s = o.bad.s; else { const lack = Y.findIndex(([, v, need], i) => need && !st[i].t && st[i].l[v]); if (lack >= 0) s = lack; else Y.forEach((_, i) => { if (st[i].l.some(Boolean)) s = i; }); } } st[s].t = t; draw(s, Y[s][1]); };
      const clear = (s, i) => { if (o.gap != null && i !== o.gap) return; st[s].l[i] = null; if (i === Y[s][1] && o.gap == null && !(o.bad && o.bad.l)) st[s].t = ''; draw(); };
      const check = () => { for (let s = 0; s < Y.length; s++) { const [ls, v, t] = Y[s]; for (let i = 0; i < ls.length; i++) if (st[s].l[i] !== ls[i]) return { s, i, g: st[s].l[i], n: ls[i] }; if (st[s].t !== t) return { s, i: v, tone: true, g: st[s].t, n: t }; } return true; };
      const hot = r => { const e = els[r.s][r.i]; c.retrigger(e, 'bad'); return e; };
      return c.make({
        key: `${o.kind}-${w.id}`, label: `${{ thieu: 'Điền chữ thiếu', viet: 'Nghe viết', sua: 'Sửa lỗi' }[o.kind]}: ${w.t}`,
        build(host, api) {
          const box = G.el('div', 'K3-panel NV-env', `<span class="K3-p">${pic(w.art)}</span>`); line = G.el('div', 'NV-line'); box.appendChild(line); host.appendChild(box);
          Y.forEach(([ls], s) => { const g = G.el('div', 'NV-sy'); els[s] = [...ls].map((_, i) => { const e = G.el('button', 'NV-t'); e._at = [s, i]; api.on(e, () => clear(s, i)); g.appendChild(e); return e; }); line.appendChild(g); });
          reset0(); draw();
          kb = G.el('div', 'NV-kb'); const r1 = G.el('div', 'NV-kr'), flat = els.flat();
          const key = (html, cls, fn) => { const e = G.el('button', 'NV-k ' + cls, html); api.drag(e, { targets: () => flat, drop: t => t && fn(t._at), tap: () => fn() }); return e; };
          G.shuffle(o.keys).forEach(l => r1.appendChild(key(l, o.gap != null ? 'big' : '', at => put(l, at)))); kb.appendChild(r1);
          if (o.gap == null) { const r2 = G.el('div', 'NV-kr'); Object.keys(T).forEach(t => r2.appendChild(key(mark(t), 'to', at => tone(t, at)))); kb.appendChild(r2); }
          api.row.appendChild(kb);
        },
        check, ready: () => Y.every((_, s) => st[s].l.every(Boolean)), reset: () => { reset0(); draw(); },
        async solve(fast) { if (fast) { Y.forEach(([ls, , t], s) => { st[s] = { l: [...ls], t }; }); draw(); return; } for (let s = 0; s < Y.length; s++) { for (let i = 0; i < Y[s][0].length; i++) if (st[s].l[i] !== Y[s][0][i]) { st[s].l[i] = Y[s][0][i]; draw(s, i); G.sfx('pop'); await c.nap(520); } if (st[s].t !== Y[s][2]) { st[s].t = Y[s][2]; draw(s, Y[s][1]); G.sfx('pop'); await c.nap(520); } } },
        wrong() { Y.forEach(([ls, , t], s) => { st[s] = { l: [...ls], t }; }); if (o.bad) reset0(); else if (o.gap != null) st[0].l[o.gap] = o.keys.find(k => k !== Y[0][0][o.gap]); else if (Math.random() < .5 && Y[0][2]) st[0].t = ''; else { const i = [...Y[0][0]].findIndex(l => o.keys.some(k => k !== l && !Y[0][0].includes(k)) && (NEAR[l] || []).some(k => o.keys.includes(k))); st[0].l[Math.max(i, 0)] = o.keys.find(k => k !== Y[0][0][Math.max(i, 0)]); } draw(); },
        ask: async () => { await c.say(o.kind === 'sua' ? P.fix : P[o.kind === 'thieu' ? 'miss' : 'write']); await c.say(w.say); if (o.tip) await c.say(o.tip); },
        explain: async r => { hot(r); await c.say(r.tone ? gotT(r.g) : got(r.g)); await c.say(w.say); },
        brief: async r => { hot(r); await c.say(r.tone ? needT(r.n) : need(r.n)); }, reask: P.again,
        after: api => finish(api.host, w),
      });
    };
    const keysFor = (w, n) => { const ls = [...new Set(w.sy.flatMap(y => [...y[0]]))], ex = G.shuffle([...new Set(ls.flatMap(l => NEAR[l] || []))].filter(x => !ls.includes(x))), v = ex.filter(x => x !== 'd' && x !== 'b'); return [...new Set([...ls, ...v.slice(0, 1), ...ex])].slice(0, Math.min(5, ls.length + n)); };
    const fixing = w => { const L = w.sy.flatMap(([ls, , t], s) => [...[...ls].flatMap((l, i) => (NEAR[l] || []).map(x => ({ s, i, l: x }))), ...(t ? Object.keys(T).filter(x => x !== t && (ls !== 'đu' || x === 's')).map(x => ({ s, t: x })) : [])]), wantTone = Math.random() < .4, b = one(L.filter(x => !!x.t === wantTone)) || one(L); return typing(w, { kind: 'sua', bad: b, keys: [...new Set([...(b.l ? [b.l] : []), ...keysFor(w, 1)])].slice(0, 5), tip: P.undo }); };
    // chọn thư viết đúng: mỗi thẻ sai khác đúng một chữ (hoặc dấu)
    const letter = (w, near) => () => {
      const [ls, v, t] = w.sy[0], bads = near ? [...ls].flatMap((l, i) => (NEAR[l] || []).map(x => ({ i, x }))) : far(ls[0], ls[1]).map(x => ({ i: 0, x }));
      let two = any(bads, 2); if (near && t) two = [two[0], { tone: one(Object.keys(T).filter(x => x !== t)) }];
      if (two.length < 2) two.push({ i: 0, x: far(ls[0], ls[1])[0] });
      const word = b => b.tone ? tile([ls, v, b.tone]) : tile([[...ls].map((l, i) => i === b.i ? b.x : l).join(''), v, t]), box = G.el('div', 'K3-panel', `<span class="K3-p" style="width:230px;height:230px">${pic(w.art)}</span>`);
      return c.choice({
        key: 'chon-' + w.id, label: `Chọn từ viết đúng: ${w.t}`, scene: box, reask: P.pick,
        options: [{ ok: true, cls: 'NV-w', html: w.t }, ...two.map(b => ({ b, cls: 'NV-w', html: word(b) }))],
        ask: () => c.say([P.pick, w.say]), explain: async ({ b }) => { await c.say(b.tone ? gotT(b.tone) : got(b.x)); await c.say(w.say); },
        brief: ({ b }) => c.say(b.tone ? needT(t) : need(ls[b.i])), after: () => { const p = box.parentNode; box.remove(); const h = hand(w); p.insertBefore(h, p.firstChild); return c.say(w.say).then(() => c.nap(1100)); },
      });
    };
    const capital = s => () => {
      const up = s.w.map(() => false), want = s.w.map((x, i) => !i || x[0] !== x[0].toLowerCase()); let E;
      const draw = k => E.forEach((e, i) => { const l = s.w[i][0]; e.textContent = up[i] ? l.toUpperCase() : l.toLowerCase(); e.classList.toggle('up', up[i]); e.classList.remove('pop', 'bad'); if (i === k) c.retrigger(e, 'pop'); });
      const why = async (r, long) => { c.retrigger(E[r], 'bad'); await c.say(want[r] ? (r ? P.name : P.first) : P.low); if (long) await c.say(s.t); };
      return c.make({
        key: 'hoa-' + s.id, label: `Viết hoa: ${s.t}`, skill: 'tv.hoa',
        build(host, api) { const box = G.el('div', 'K3-panel NV-env', `<span class="K3-p">${pic(s.art)}</span>`), ln = G.el('div', 'NV-sen'); E = s.w.map((x, i) => { const g = G.el('span'), e = G.el('button', 'NV-c'); api.on(e, () => { up[i] = !up[i]; draw(i); }); g.appendChild(e); g.insertAdjacentHTML('beforeend', x.slice(1) + (i === 3 ? '.' : '')); ln.appendChild(g); return e; }); box.appendChild(ln); host.appendChild(box); draw(); },
        check: () => { const i = want.findIndex((x, k) => x !== up[k]); return i < 0 ? true : i + 1; }, reset: () => { up.fill(false); draw(); },
        async solve(fast) { for (let i = 0; i < 4; i++) if (up[i] !== want[i]) { up[i] = want[i]; draw(i); if (!fast) { G.sfx('pop'); await c.nap(600); } } }, wrong() { want.forEach((x, i) => { up[i] = x; }); if (Math.random() < .5) up[want.lastIndexOf(true)] = false; else up[want.indexOf(false)] = true; draw(); },
        ask: () => c.say([P.cap, s.t]), explain: r => why(r - 1, true), brief: r => why(r - 1), reask: P.again,
        after: () => c.say([P.first, P.name]),
      });
    };
    if (lv === 1) { const [a, b, d, e, f] = any(ONE.filter(w => w.sy[0][0].length === 2), 5), gap = (w, i) => typing(w, { kind: 'thieu', gap: i, keys: [w.sy[0][0][i], ...far(w.sy[0][0][i], w.sy[0][0][1])] }); return [gap(a, 0), letter(b, false), gap(d, 1), letter(e, false), gap(f, one([0, 1]))]; }
    if (lv === 2) { const s = any(ONE.filter(w => w.sy[0][0].length === 2 && w.sy[0][2]), 3), l = any(ONE.filter(w => w.sy[0][0].length === 3), 2), m = one(ONE.filter(w => !s.includes(w) && w.sy[0][0].length === 2)), t = w => typing(w, { kind: 'viet', keys: keysFor(w, 2), tip: w.sy[0][2] && w === s[0] ? P.tone : '' }); return [t(s[0]), letter(m, true), t(s[1]), t(l[0]), letter(s[2], true), t(l[1])]; }
    const [x, y] = any(S, 2), [p, q] = any(TWO, 2);
    return [fixing(one(ONE.filter(w => w.sy[0][2] && w.sy[0][0].length === 2 && w.id !== 'co2'))), typing(p, { kind: 'viet', keys: keysFor(p, 2) }), capital(x), fixing(q), fixing(one(ONE.filter(w => w.sy[0][0].length === 3))), capital(y)];
  }

  G.Q.add({
    id: 'ngheviet', fresh: true, area: 'tv', skill: 'tv.ngheviet', trains: ['tv.chu', 'tv.dau', 'tv.van', 'tv.hoa'],
    title: 'Viết Thư Cho Bà', icon: '✉️', who: '👵', story: h => `${h} ơi, mình cùng viết thư cho bà nhé!`,
    goals: ['Con tìm chữ còn thiếu trong thư nhé.', 'Con nghe rồi tự viết cả từ nhé.', 'Con sửa lỗi và viết hoa thật đúng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...W.map(w => w.say), ...S.map(s => s.t), ...ALL.map(got), ...NEED.map(need), ...['', ...Object.keys(T)].flatMap(t => [gotT(t), needT(t)])],
  });
})();


// ===== Nhiệm vụ "Cầu Nối Hai Âm" (noiam) — hai phụ âm liền nhau, mỗi âm một nhịp =====
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  G.learn.SKILLS['ph.haiam'] = 'Hai phụ âm liền nhau (st, fl, cr…)';
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', w: 'wuh' };
  const S = x => EN(SND[x]), vow = x => 'aeiou'.includes(x);

  // ---- hình tự vẽ (khung 100x100) ----
  const L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const ART = {
    frog: '🐸', crab: '🦀', clap: '👏', plug: '🔌', drum: '🥁', swim: '🏊', clip: '📎', hand: '✋', milk: '🥛', gift: '🎁', cap: '🧢', cab: '🚕', pin: '📌', lip: '👄',
    snake: '🐍', snail: '🐌', snowman: '⛄', flower: '🌸', clock: '⏰', cloud: '☁️', plane: '✈️', spider: '🕷️', spoon: '🥄', star: '⭐', crown: '👑', dress: '👗', dragon: '🐲', fruit: '🍇', ant: '🐜', plant: '🌱', fist: '✊',
    flag: `<path d="M20 96V8" ${L} stroke-width="7"/><path d="M22 12Q42 2 58 13T94 12V56Q76 66 58 56T22 56Z" fill="#ff5c6c" ${L}/><circle cx="58" cy="34" r="11" fill="#ffd23f" ${L}/>`,
    stop: `<path d="M32 4H68L94 30V66L68 92H32L6 66V30Z" fill="#e8323f" ${L}/><path d="M34 52V32q0-5 5-5t5 5V26q0-5 5-5t5 5v5q0-5 5-5t5 5v18l4-6q4-4 7 0-4 26-16 32H44Q34 70 34 52Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
    sled: '🛷',
    spin: `<path d="M50 20V4" ${L} stroke-width="8"/><path d="M14 40Q50 6 86 40Q80 62 50 88Q20 62 14 40Z" fill="#ffd23f" ${L}/><path d="M14 40Q50 58 86 40L78 54Q50 72 22 54Z" fill="#ff5c6c" ${L}/><path d="M6 58Q8 98 50 96 80 94 90 70M72 6Q90 10 95 26" fill="none" stroke="#3f8fff" stroke-width="6" stroke-linecap="round"/><path d="M95 58L98 76 80 70ZM60 6L74-3 75 14Z" fill="#3f8fff"/>`,
    slug: `<path d="M4 82Q18 78 26 64Q38 42 58 52Q66 56 70 46V34Q72 24 84 26Q96 30 94 46Q92 80 66 84Q30 88 4 82Z" fill="#c98a4a" ${L}/><path d="M80 28L74 10M90 30L94 12" ${L}/><circle cx="74" cy="9" r="5" fill="#fff" ${L}/><circle cx="94" cy="11" r="5" fill="#fff" ${L}/><path d="M80 48q5 5 9 0" fill="none" ${L}/><path d="M2 90H84" stroke="#a8e0c0" stroke-width="6" stroke-linecap="round"/>`,
    tent: `<path d="M50 12L96 86H4Z" fill="#ff9a3d" ${L}/><path d="M50 12L68 86H32Z" fill="#7a3f1c" ${L}/><path d="M50 12Q44 60 32 86H20Z" fill="#ffd08a" ${L}/><path d="M50 12L44 2M50 12l6-10" ${L}/><path d="M0 90H100" stroke="#58a83c" stroke-width="7" stroke-linecap="round"/>`,
    nest: `<ellipse cx="32" cy="46" rx="13" ry="18" fill="#bfe6ff" ${L}/><ellipse cx="68" cy="46" rx="13" ry="18" fill="#bfe6ff" ${L}/><ellipse cx="50" cy="42" rx="14" ry="20" fill="#dff3ff" ${L}/><path d="M4 52H96Q92 92 50 92T4 52Z" fill="#a9713e" ${L}/><path d="M12 62l22 8M30 58l26 10M58 58l28 8M24 78l28 4M52 76l26-6M2 50l16 8M98 48l-18 10" stroke="#e0b070" stroke-width="4" stroke-linecap="round"/>`,
    lamp: `<path d="M30 8H70L88 48H12Z" fill="#ffd23f" ${L}/><path d="M50 48V84" ${L} stroke-width="8"/><path d="M28 92q0-12 22-12t22 12z" fill="#3f8fff" ${L}/><path d="M22 58l-6 12M78 58l6 12M34 58v10M66 58v10" stroke="#ffb800" stroke-width="5" stroke-linecap="round"/>`,
    desk: `<path d="M4 38H96V50H4Z" fill="#d99a55" ${L}/><path d="M10 50V94M90 50V94" ${L} stroke-width="7"/><path d="M54 50H90V80H54Z" fill="#b97a3d" ${L}/><path d="M54 65H90M68 58h8M68 73h8" ${L}/><path d="M14 38V26H42V38M18 26V16H38V26" fill="#7ec8ff" ${L}/><path d="M66 38V22H78V38Z" fill="#ff7a9c" ${L}/><path d="M69 22L66 8M75 22l4-13" ${L}/>`,
    fog: `<path d="M22 84V60M76 84V54" ${L} stroke-width="7"/><path d="M22 22L40 62H4ZM76 12L98 58H54Z" fill="#6aa877" ${L}/><path d="M8 40H60M36 58H94M6 76H74M44 92H94" stroke="#7f8fa6" stroke-width="17" stroke-linecap="round"/><path d="M8 40H60M36 58H94M6 76H74M44 92H94" stroke="#d5dde8" stroke-width="11" stroke-linecap="round"/>`,
    top: `<path d="M50 24L96 94H4Z" fill="#7fa66b" ${L}/><path d="M50 24L66 48 57 44 50 53 42 44 34 48Z" fill="#fff" ${L}/><path d="M96 6L64 18" stroke="#e8323f" stroke-width="8" stroke-linecap="round"/><path d="M56 21L70 6 74 25Z" fill="#e8323f" ${L} stroke-width="2"/>`,
    ten: `<rect x="4" y="12" width="92" height="76" rx="16" fill="#fff" ${L}/><text x="50" y="72" text-anchor="middle" font-size="62" font-weight="900" fill="#3f6fd0">10</text>`,
    stamp: `<rect x="10" y="6" width="80" height="88" fill="#fff" stroke="${K}" stroke-width="4"/><rect x="10" y="6" width="80" height="88" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="0 11" stroke-linecap="round"/><rect x="20" y="17" width="60" height="66" fill="#9fdcff" stroke="${K}" stroke-width="3"/><path d="M20 83V66l18-20 14 16 10-10 18 18V83Z" fill="#58b368" stroke="${K}" stroke-width="3"/><circle cx="66" cy="32" r="7" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`,
  };
  const MON = `<svg viewBox="0 0 100 100"><path d="M28 26L20 6 42 18M72 26L80 6 58 18" fill="#ffd23f" ${L}/><path d="M34 84v10M66 84v10" ${L} stroke-width="9"/><path d="M12 58Q12 16 50 16T88 58Q88 88 50 88T12 58Z" fill="#a77bff" ${L}/><path d="M30 68Q50 90 70 68Z" fill="#fff" ${L}/><circle cx="36" cy="46" r="12" fill="#fff" ${L}/><circle cx="64" cy="46" r="12" fill="#fff" ${L}/><circle cx="39" cy="47" r="5.500" fill="${K}"/><circle cx="67" cy="47" r="5.500" fill="${K}"/><circle cx="22" cy="64" r="5" fill="#ff9fc8"/><circle cx="78" cy="64" r="5" fill="#ff9fc8"/></svg>`;

  // ---- kho từ ----
  const HEAD = ['frog', 'flag', 'stop', 'swim', 'crab', 'clap', 'plug', 'drum', 'sled', 'spin', 'slug', 'clip'];
  const TAIL = ['tent', 'nest', 'hand', 'lamp', 'milk', 'desk', 'gift'];
  const PAIR = [['fog', 'frog'], ['cab', 'crab'], ['cap', 'clap'], ['pin', 'spin'], ['top', 'stop'], ['lip', 'clip']], TEN = ['ten', 'tent'];
  const ON = { sn: ['snake', 'snail', 'snowman'], sp: ['spin', 'spider', 'spoon'], st: ['stop', 'star', 'stamp'], fl: ['flag', 'flower'], cl: ['clap', 'clip', 'clock', 'cloud'], pl: ['plug', 'plane'], cr: ['crab', 'crown'], dr: ['drum', 'dress', 'dragon'], fr: ['frog', 'fruit'] };
  const OFF = { st: ['nest', 'fist'], nt: ['tent', 'ant', 'plant'], mp: ['lamp', 'stamp'] };
  const MEAN = { sled: 'xe trượt tuyết', slug: 'con sên không có vỏ', plug: 'phích cắm điện', clip: 'cái kẹp giấy', desk: 'bàn học', spin: 'xoay tròn', gift: 'món quà', nest: 'tổ chim' }, mean = w => `Nghĩa là ${MEAN[w]}.`;
  const NEAR = ['pb', 'td', 'cgk', 'mn'], near = (a, b) => a === b || NEAR.some(s => s.includes(a) && s.includes(b));
  const strays = (w, n) => any([...'bdfglmnprst'].filter(x => ![...w].some(y => near(x, y)))).reduce((o, x) => (o.length < n && !o.some(y => near(x, y)) ? [...o, x] : o), []);
  const addAt = (a, b) => { let i = 0; while (a[i] === b[i]) i++; return i; };      // chỗ âm mới chen vào

  const P = {
    word: 'Từ của mình là', build: 'Con đặt thêm hai nhịp cầu nhé.', order: 'Con chạm từng nhịp theo thứ tự nhé.', walk: 'Con nghe từng nhịp cầu nhé.', what: 'Ghép lại là từ nào?', which: 'Con nghe kỹ, rồi chọn hình nhé.',
    miss: 'Tõm! Cầu còn thiếu một nhịp.', bad: 'Tõm! Nhịp này chưa đúng.', swap: 'Tõm! Hai nhịp này bị ngược chỗ.', slow: 'Mình nghe thật chậm nhé.', you: 'Con chọn âm', isThis: 'Hình này là', need: 'Mình cần từ',
    p0: 'Nhịp thứ nhất là âm', p1: 'Nhịp thứ hai là âm', p2: 'Nhịp thứ ba là âm', p3: 'Nhịp thứ tư là âm', e0: 'Nhịp trống thứ nhất là âm', e1: 'Nhịp trống thứ hai là âm',
    num: 'Đầu từ có một âm hay hai âm?', b1: 'Một âm', b2: 'Hai âm', n1: 'Đầu từ này chỉ có một âm.', n2: 'Đầu từ này có hai âm liền nhau.',
    head: 'Từ này bắt đầu bằng hai âm nào?', tail: 'Từ này kết thúc bằng hai âm nào?', isHead: 'Từ này bắt đầu bằng', isTail: 'Từ này kết thúc bằng', bin: 'Cầu này là',
    extra: 'Cầu này thừa một nhịp. Con tìm nhịp thừa nhé.', has: 'Âm này có trong từ của mình.', drop: 'Bỏ nhịp này đi là đúng rồi.', extraIs: 'Nhịp thừa là âm',
    from: 'Cầu đang là từ', to: 'Thêm một âm để thành từ', how: 'Con đặt nhịp mới vào một ô có dấu cộng.', spot: 'Âm này đúng rồi. Nhưng chưa đúng chỗ.', newIs: 'Âm mới là', both: 'Con đọc đủ cả hai âm nhé.', end: 'Quái nhỏ qua sông rồi! Con nghe đủ hai âm giỏi quá!',
  };

  const WOOD = 'linear-gradient(#ffd99a 0 12px,#f2b45f 12px 76px,#c98438 76px)', PINK = 'linear-gradient(#ffd3dc 0 12px,#ff9fb0 12px 76px,#d96a7f 76px)';
  const CSS = `
.NA-br{position:relative;display:flex;align-items:flex-end;gap:5px;padding:104px 0 46px;flex:none}
.NA-br:before{content:"";position:absolute;left:60px;right:60px;bottom:0;height:78px;border-radius:0 0 40px 40px;border:5px solid ${K};background:repeating-linear-gradient(100deg,#4db4f0 0 26px,#74caf7 26px 52px)}
.NA-br>*{position:relative}
.NA-bank{width:104px;height:138px;margin-bottom:-46px;background:linear-gradient(#6cc644 0 26px,#b97a3d 26px);border:5px solid ${K};border-radius:22px 22px 30px 30px;flex:none;box-sizing:border-box}
.NA-bank.to{width:150px}.NA-bank.to .K3-p{position:absolute;left:5px;top:-134px;width:130px;height:130px}
.NA-bank.to b{position:absolute;inset:-128px 0 auto;text-align:center;font-size:100px;line-height:1.1}
.NA-mon{position:absolute!important;left:10px;bottom:132px;width:84px;height:84px;z-index:9;transition:transform .32s ease-in-out;pointer-events:none}
.NA-mon svg{width:100%;height:100%;display:block;overflow:visible}.NA-mon.hop svg{animation:NA-hop .32s}
@keyframes NA-hop{50%{transform:translateY(-34px)}}
.NA-mon.fall svg{animation:NA-fall .8s forwards ease-in}@keyframes NA-fall{30%{transform:translateY(-22px) rotate(-12deg)}100%{transform:translateY(150px) rotate(70deg);opacity:0}}
.NA-spl{position:absolute!important;bottom:20px;font-size:84px;z-index:10;animation:NA-spl .8s forwards;pointer-events:none}@keyframes NA-spl{0%{transform:scale(.2)}50%{transform:translateY(-50px) scale(1.2)}100%{transform:translateY(-10px);opacity:0}}
.NA-pl{width:104px;height:92px;box-sizing:border-box;border:5px solid ${K};border-radius:16px;background:${WOOD};font:900 62px/78px Nunito,"Baloo 2",Arial,sans-serif;color:${K};text-align:center;padding:0;display:block;flex:none;transition:background .2s,transform .2s;box-shadow:none}
.NA-pl.v{background:${PINK}}
.NA-pl.sel{outline:7px solid #ffd23f;transform:translateY(-10px)}.NA-pl.gone{animation:NA-gone .7s forwards}@keyframes NA-gone{to{transform:translateY(120px) rotate(40deg);opacity:0;width:0;margin-left:-5px;border-width:0}}
.NA-sl{width:104px;height:92px;flex:none;border-radius:16px;box-shadow:inset 0 0 0 5px #fff;background:#7fa6c6}
.NA-sl.over,.NA-gap.over{background:#fff1a8}
.NA-gap{min-width:76px;height:92px;flex:none;border-radius:16px;box-shadow:inset 0 0 0 4px #fff;background:#7fa6c6}
.NA-gap:before{content:"+";position:absolute;inset:0;color:#fff;font:900 50px/88px Arial;text-align:center}.NA-gap .NA-pl{position:relative}
.NA-gap.shut{min-width:0;width:0;margin-left:-4px;overflow:hidden}
.NA-them{gap:4px}.NA-them .NA-bank{width:88px}.NA-them .NA-mon{left:2px}.NA-them .NA-bank.to{width:112px}.NA-them .NA-bank.to b{font-size:84px;top:-104px}.NA-them>.NA-pl{width:92px}
.NA-yard{display:flex;gap:22px;justify-content:center;align-items:center;min-height:112px;min-width:300px;padding:0 24px;border-radius:26px;background:rgba(255,250,240,.7)}
.NA-chg{padding:4px 26px;font-size:46px;gap:16px}.NA-chg .K3-p{width:104px;height:104px}
.NA-big{width:270px;height:270px}
.NA-two{display:flex;gap:4px}.NA-two .NA-pl{width:86px;pointer-events:none}
.q_noiam3 .Q-stack{gap:20px}
.q_noiam3 .Q-item{height:200px}.q_noiam3 .Q-item .K3-p{width:160px;height:160px}
.q_noiam3 .Q-bin{font-size:36px}.q_noiam3 .Q-bin .NA-n{display:flex;gap:4px}.q_noiam3 .Q-bin .NA-n i{width:70px;height:46px;border:5px solid ${K};border-radius:12px;background:#f2b45f}
.q_noiam3 .K3-card.pic .K3-p{width:170px;height:170px}
.q_noiam3 .K3-slots{position:relative;gap:5px;align-items:flex-end;padding:104px 0 46px}
.q_noiam3 .K3-slot i{border-radius:16px;box-sizing:border-box;border:5px dashed #fff;background:#7fa6c6;font-size:62px;font-weight:900}
.q_noiam3 .K3-slot.full i{border:5px solid ${K};background:${WOOD}}.q_noiam3 .K3-slot.full.v i{background:${PINK}}
.q_noiam3 .K3-slot.lit i,.q_noiam3 .NA-pl.lit{background:#ffe680!important;border:5px solid ${K}}
.q_noiam3 .K3-card.o{min-width:0;width:122px;height:112px;padding:0;font-size:64px;background:#f2b45f}.q_noiam3 .K3-card.o.v{background:#ff9fb0}.q_noiam3 .K3-card.o.bad{background:#ffd0da}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9ecff"/><circle cx="1130" cy="380" r="58" fill="#ffe27a"/><g fill="#fff"><path d="M250 150q10-40 52-32 30-34 66 0 44-4 44 32zM880 190q8-32 44-26 26-28 56 0 38-4 38 26z"/></g><path d="M0 470L170 250 520 480 900 290 1280 520Z" fill="#a9cfe0"/><path d="M0 520Q320 420 640 510T1280 480V800H0Z" fill="#a8dc8c"/><path d="M0 640Q320 560 640 630T1280 610V800H0Z" fill="#8bcf6e"/>${[[60, 470], [1200, 520], [1090, 600]].map(([x, y]) => `<path d="M${x} ${y}v60" stroke="#8a5a34" stroke-width="16"/><path d="M${x} ${y - 100}l50 110h-100z" fill="#4fa35a" stroke="${K}" stroke-width="4"/>`).join('')}</svg>`;

  function rounds(c, lv) {
    const plank = (s, tag) => { const e = G.el(tag || 'div', 'NA-pl' + (vow(s) ? ' v' : ''), s); e._s = s; return e; };
    const bankTo = art => G.el('div', 'NA-bank to', art ? `<span class="K3-p">${pic(art)}</span>` : '<b>❓</b>');
    const mon = () => G.el('div', 'NA-mon', MON);
    // cây cầu: bờ trái, các nhịp, bờ phải
    const bridge = (mid, art) => { const b = G.el('div', 'NA-br'); b.append(G.el('div', 'NA-bank'), ...mid, bankTo(art), mon()); return b; };
    const monOf = b => b.querySelector('.NA-mon');
    const go = async (m, el) => { m.style.transform = `translateX(${el.offsetLeft + el.offsetWidth / 2 - 52}px)`; c.retrigger(m, 'hop'); await c.nap(330); };
    const back = m => { m.style.transition = 'none'; m.classList.remove('hop', 'fall'); m.style.transform = ''; void m.offsetWidth; m.style.transition = ''; };
    const cross = async (b, els, snd, w) => {
      const m = monOf(b); back(m);
      for (let i = 0; i < els.length; i++) { await go(m, els[i]); els[i].classList.add('lit'); await c.say(S(snd[i])); els[i].classList.remove('lit'); }
      if (w) { const to = b.querySelector('.to'); m.style.transform = `translateX(${to.offsetLeft - 62}px)`; c.retrigger(m, 'hop'); G.sfx('pop'); await c.nap(330); await c.say(EN(w)); } else { await c.nap(250); back(m); }
    };
    // đi tới nhịp hỏng thứ k thì rơi tõm
    const tom = async (b, els, k) => {
      const m = monOf(b); back(m); for (let i = 0; i <= k; i++) await go(m, els[i]);
      m.classList.remove('hop'); m.classList.add('fall'); await c.nap(560); const s = G.el('div', 'NA-spl', '💦'); s.style.left = els[k].offsetLeft + 4 + 'px'; b.appendChild(s); G.sfx('tap'); await c.nap(700); s.remove(); back(m);
    };
    const slow = async (w, els) => { await c.say(P.slow); for (let i = 0; i < w.length; i++) { if (els) els[i].classList.add('lit'); await c.say(S(w[i])); if (els) els[i].classList.remove('lit'); } await c.say(EN(w)); };
    const twice = async w => { await c.say(EN(w)); await c.nap(350); await c.say(EN(w)); };
    const tell = w => MEAN[w] && c.say(mean(w));
    const hum = (e, els) => { const b = [...els, G.Q._make.ok, c.main.querySelector('.K3-ear')]; c.lock(b, true); c.say(S(e._s)).then(() => c.lock(b, false), () => {}); };

    // 1) nghe từng nhịp rồi chọn hình
    const doan = w => () => {
      const els = [...w].map(s => plank(s)), b = bridge(els), far = any(HEAD.filter(x => x[0] !== w[0] && x[2] !== w[2]), 9), o2 = far[0], o3 = far.find(x => x[0] !== o2[0] && x !== o2);
      return c.choice({
        key: 'doan-' + w, label: `Ghép âm, chọn hình: ${w}`, scene: b, options: [w, o2, o3].map(x => ({ w: x, ok: x === w, cls: 'pic', html: card(ART[x]) })),
        ask: async () => { await c.say(P.walk); await cross(b, els, w); await c.say(P.what); },
        explain: async (o, el) => { await c.lit(el, P.isThis); await c.say(EN(o.w)); await slow(w, els); }, brief: () => slow(w, els),
        after: async () => { b.querySelector('.to').innerHTML = `<span class="K3-p">${pic(ART[w])}</span>`; await cross(b, els, w, w); await tell(w); },
      });
    };
    // 2) hai từ chỉ khác nhau một âm: fog, frog
    const cap = ([a, d], two) => () => {
      const w = two ? d : a, x3 = one(HEAD.filter(x => x[0] !== w[0] && x[2] !== w[1] && x[2] !== w[2])), box = G.el('div', 'Q-stack', `<div class="NA-big">${MON}</div>`);
      return c.choice({
        key: 'cap-' + w, label: `Nghe đủ âm: ${w} (khác ${two ? a : d})`, scene: box, reask: P.which, options: [w, two ? a : d, x3].map(x => ({ w: x, ok: x === w, cls: 'pic', html: card(ART[x]) })),
        ask: async () => { await c.say(P.which); await twice(w); },
        explain: async (o, el) => { await c.lit(el, P.isThis); await c.say(EN(o.w)); await slow(w); await c.say(two ? P.n2 : P.n1); }, brief: () => slow(w),
        after: async () => { const els = [...w].map(s => plank(s)), b = bridge(els, ART[w]); box.innerHTML = ''; box.appendChild(b); await cross(b, els, w, w); await tell(w); },
      });
    };
    // 3) đặt hai nhịp còn thiếu; tail = hai âm cuối
    const xay = (w, extra, tail) => () => {
      const at0 = tail ? 2 : 0, want = [...w].slice(at0, at0 + 2), fix = [...w].map((s, i) => (i === at0 || i === at0 + 1 ? null : plank(s))), slots = [0, 1].map(() => G.el('div', 'NA-sl')), els = [...w].map((_, i) => fix[i] || slots[i - at0]);
      let yard, cars, b; const at = i => slots[i].firstElementChild, now = () => [0, 1].map(i => at(i) && at(i)._s), inY = e => e.parentNode === yard, home = () => cars.forEach(e => yard.appendChild(e)), find = s => cars.find(e => e._s === s);
      const put = (e, t) => { if (!t || t === e.parentNode) return; if (t === yard) { yard.appendChild(e); return; } const was = t.firstElementChild, src = e.parentNode; t.appendChild(e); if (was) src.appendChild(was); hum(e, cars); };
      const need = async i => { await c.lit(els[at0 + i], P[(tail ? 'e' : 'p') + i]); await c.say(S(want[i])); };
      const bad = () => now().findIndex((s, i) => s !== want[i]);
      return c.make({
        key: `xay-${w}`, label: `Đặt hai âm ${want.join('')} trong từ ${w}`,
        build(host, api) {
          b = bridge(els, ART[w]); yard = G.el('div', 'NA-yard');
          cars = G.shuffle([...want, ...extra]).map(s => { const e = plank(s, 'button'); return api.drag(e, { targets: () => [...slots, yard], drop: t => put(e, t), tap: () => put(e, inY(e) ? slots.find(x => !x.firstElementChild) : yard) }); });
          host.append(b, yard); home();
        },
        ready: () => now().some(Boolean), check: () => { const i = bad(), n = now(); return i < 0 ? true : { i, t: !n[i] ? 'miss' : n[0] === want[1] && n[1] === want[0] ? 'swap' : 'bad' }; },
        reset: () => slots.forEach((s, i) => { if (at(i) && at(i)._s !== want[i]) yard.appendChild(at(i)); }),
        wrong: () => { home(); slots[0].appendChild(find(want[0])); if (Math.random() < .5) slots[1].appendChild(find(extra[0])); },
        solve: async fast => { home(); for (const i of [0, 1]) { slots[i].appendChild(find(want[i])); if (!fast) { G.sfx('pop'); await c.say(S(want[i])); } } if (!fast) await c.say(EN(w)); },
        ask: async () => { await c.say(P.build); await c.say(P.word); await twice(w); },
        explain: async r => { await tom(b, els, at0 + r.i); await c.say(P[r.t]); await slow(w); await need(r.i); }, brief: r => need(r.i),
        after: async () => { await cross(b, els, w, w); await tell(w); },
      });
    };
    // 4) xếp cả cây cầu bốn nhịp
    const xep = (w, extra) => () => {
      const need = async (pos, api) => { await c.lit(api.slots[pos].querySelector('i'), P['p' + pos]); await c.say(S(w[pos])); };
      return c.order({
        key: 'xep-' + w, label: `Xếp âm thành từ ${w}`, slots: [...w].map(() => ''), slotSize: [104, 92], items: [...[...w].map((s, pos) => ({ s, pos })), ...extra.map(s => ({ s }))].map(o => ({ ...o, html: o.s, cls: 'o' + (vow(o.s) ? ' v' : '') })),
        ask: async re => { const r = c.main.querySelector('.K3-slots'); if (!re) { r.classList.add('NA-br'); r.prepend(G.el('div', 'NA-bank')); r.append(bankTo(ART[w]), mon()); await c.say(P.order); } await c.say(P.word); await twice(w); },
        placed: async (o, k, api) => { if (vow(o.s)) api.slots[k].classList.add('v'); await c.say(S(o.s)); },
        explain: async (o, pos, api) => { await c.say([P.you, S(o.s)]); await slow(w); await need(pos, api); }, brief: (o, pos, api) => need(pos, api),
        after: async api => { await cross(api.row, api.slots, w, w); await tell(w); },
      });
    };
    // 5) đầu từ có một hay hai âm
    const motHai = () => {
      const ps = any(PAIR, 4);
      return c.sort({
        key: 'mot-hai', label: 'Đầu từ có một hay hai âm', bins: [1, 2].map(n => ({ id: n, html: `<span class="NA-n">${'<i></i>'.repeat(n)}</span>${P['b' + n]}` })),
        items: ps.map(([a, d], i) => ({ w: i % 2 ? d : a, bin: i % 2 ? 2 : 1, html: card(ART[i % 2 ? d : a]) })),
        ask: () => c.say(P.num), show: it => twice(it.w), placed: it => c.say(it.bin === 2 ? [S(it.w[0]), S(it.w[1]), EN(it.w)] : [S(it.w[0]), EN(it.w)]),
        explain: async it => { await slow(it.w); await c.say(P['n' + it.bin]); }, brief: it => c.say(P['n' + it.bin]), after: () => c.say(P.both),
      });
    };
    // 6) chia theo cụm âm
    const chia = (ks, n, tail) => () => {
      const from = tail ? OFF : ON, first = ks.map(k => any(from[k], 2)), list = [...first.map((a, i) => [a[0], ks[i]]), ...G.shuffle(first.map((a, i) => [a[1], ks[i]]))].slice(0, n), two = k => [S(k[0]), S(k[1])], is = tail ? P.isTail : P.isHead;
      return c.sort({
        key: (tail ? 'cuoi-' : 'dau-') + ks.join('-'), label: `Chia từ theo ${tail ? 'hai âm cuối' : 'hai âm đầu'}: ${ks.join(', ')}`, bins: ks.map(k => ({ id: k, html: `<span class="NA-two">${[...k].map(s => `<span class="NA-pl">${s}</span>`).join('')}</span>` })),
        items: list.map(([w, k]) => ({ w, bin: k, html: card(ART[w]) })),
        ask: async re => { for (const e of c.main.querySelectorAll('.Q-bin')) await c.lit(e, two(e._o.id)); await c.say(tail ? P.tail : P.head); },
        show: it => twice(it.w), placed: it => c.say([...two(it.bin), EN(it.w)]),
        explain: async (it, bin) => { await c.say([P.bin, ...two(bin.id)]); await c.say(EN(it.w)); await c.say([is, ...two(it.bin)]); }, brief: it => c.say([is, ...two(it.bin)]),
      });
    };
    // 7) cầu thừa một nhịp
    const thua = ([w, d]) => () => {
      const k = addAt(w, d), els = [...d].map(s => plank(s, 'button')), b = bridge(els, ART[w]), left = els.filter((_, i) => i !== k);
      return c.tap({
        key: `thua-${d}-${w}`, label: `Tìm âm thừa: ${d} thành ${w}`, scene: b, targets: els.map((el, i) => ({ el, ok: i === k })), reask: P.extra,
        ask: async () => { await c.say(P.extra); await c.say(P.word); await twice(w); },
        explain: async t => { await c.say([P.you, S(t.el._s)]); await c.say(P.has); await slow(w, left); }, brief: () => c.say([P.extraIs, S(d[k])]),
        found: async t => { await c.say(S(d[k])); t.el.classList.add('gone'); await c.nap(720); t.el.style.display = 'none'; },
        after: async () => { await c.say(P.drop); await cross(b, left, w, w); },
      });
    };
    // 8) chen một âm vào để thành từ mới: chọn đúng âm và đúng chỗ
    let told = false;
    const them = ([a, d]) => () => {
      const k = addAt(a, d), ns = d[k], extra = strays(d, 2), base = [...a].map(s => plank(s)), gaps = [0, 1, 2, 3].map(() => G.el('div', 'NA-gap')), seq = [gaps[0]];
      base.forEach((e, i) => seq.push(e, gaps[i + 1]));
      let yard, cars, b, sel = null; const pick = e => { if (sel) sel.classList.remove('sel'); sel = e; if (e) e.classList.add('sel'); }, find = s => cars.find(e => e._s === s), home = () => { pick(null); cars.forEach(e => yard.appendChild(e)); gaps.forEach(g => g.classList.remove('shut')); };
      const inG = () => cars.find(e => e.parentNode !== yard), lay = (e, g) => { home(); g.appendChild(e); }, path = () => seq.filter(e => !e.matches('.NA-gap') || e.querySelector('.NA-pl'));
      const drop = (e, t) => { if (!t) return; if (t === yard) return home(); if (t !== e.parentNode) { lay(e, t); hum(e, [...cars, ...gaps]); } };
      const tellNew = () => c.say([P.newIs, S(ns)]);
      return c.make({
        key: `them-${a}-${d}`, label: `Thêm âm ${ns}: ${a} thành ${d}`,
        build(host, api) {
          b = bridge(seq); b.classList.add('NA-them'); b.querySelector('.to').innerHTML = '<b>🏠</b>'; yard = G.el('div', 'NA-yard');
          cars = G.shuffle([ns, ...extra]).map(s => { const e = plank(s, 'button'); return api.drag(e, { targets: () => [...gaps, yard], drop: t => drop(e, t), tap: () => { if (e.parentNode !== yard) return home(); pick(e); hum(e, [...cars, ...gaps]); } }); });
          gaps.forEach(g => api.on(g, () => { if (sel) drop(sel, g); }));
          host.append(G.el('div', 'K3-panel NA-chg', `<span class="K3-p">${pic(ART[a])}</span><span>➜</span><span class="K3-p">${pic(ART[d])}</span>`), b, yard); home();
        },
        ready: () => !!inG(), check: () => { const e = inG(); return e._s !== ns ? 'bad' : e.parentNode === gaps[k] || 'spot'; }, reset: home,
        wrong: () => (Math.random() < .5 ? lay(find(extra[0]), gaps[k]) : lay(find(ns), gaps[(k + 2) % 4])),
        solve: async fast => { home(); lay(find(ns), gaps[k]); if (!fast) { G.sfx('pop'); await c.say([S(ns), EN(d)]); } },
        ask: async () => { await c.say([P.from, EN(a)]); await c.say(P.to); await twice(d); if (!told) { told = true; await c.say(P.how); } },
        explain: async r => { const e = inG(), way = path(); await tom(b, way, way.indexOf(e.parentNode)); await c.say(P[r]); await slow(d); if (r === 'bad') await tellNew(); }, brief: tellNew,
        after: async () => { gaps.forEach(g => g.classList.toggle('shut', !g.querySelector('.NA-pl'))); await c.nap(350); await cross(b, path(), d, d); await tell(d); },
      });
    };

    const h = any(HEAD, 6);
    if (lv === 1) return [doan(h[0]), xay(h[1], strays(h[1], 1)), doan(h[2]), chia(one([['sn', 'fl'], ['cl', 'sp'], ['cr', 'st'], ['dr', 'sn'], ['pl', 'st']]), 4), xay(h[3], strays(h[3], 1))];
    if (lv === 2) { const p = any(PAIR, 2); return [xay(h[0], strays(h[0], 2)), cap(p[0], true), motHai, xep(h[1], []), chia(one([['st', 'sp', 'sn'], ['fl', 'cl', 'pl'], ['fr', 'cr', 'dr']]), 5), cap(p[1], Math.random() < .5)]; }
    const p = any(PAIR, 3), t = any(TAIL, 2), o = one(TAIL.filter(x => x !== 'tent' && !t.includes(x)));
    return [xay(t[0], strays(t[0], 2), true), thua(p[0]), them(p[1]), chia(['st', 'nt', 'mp'], 5, true), them(one([p[2], TEN])), xep(o, strays(o, 1))];
  }

  G.Q.add({
    id: 'noiam', fresh: true, area: 'phonics', skill: 'ph.haiam', trains: ['ph.ghep', 'ph.xep', 'ph.dau'],
    title: 'Cầu Nối Hai Âm', icon: '🌉', who: '👾',
    story: h => `${h} ơi, mình muốn qua sông. Cầu bị thiếu nhịp rồi!`,
    goals: ['Mỗi âm là một nhịp cầu nhé.', 'Con nghe cho đủ hai âm liền nhau nhé.', 'Thử thách khó đây! Con tìm nhịp thiếu, nhịp thừa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.keys(MEAN).map(mean), ...[...Object.values(SND), ...new Set([...HEAD, ...TAIL, ...PAIR.flat(), ...TEN, ...Object.values(ON).flat(), ...Object.values(OFF).flat()])].map(EN)],
  });
})();


// ===== Nhiệm vụ "Đoán Rồi Thả" (noichim) — đoán, thả vào chậu, xem nổi hay chìm, rồi rút ra điều vừa thấy =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', W = 620;
  const pick = (a, n) => G.shuffle(a).slice(0, n), one = a => pick(a, 1)[0], S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const spoon = f => `<path d="M40 46h52a5 5 0 0 1 0 11H40z" fill="${f}" ${S}/><ellipse cx="26" cy="51" rx="22" ry="14" fill="${f}" ${S}/><ellipse cx="25" cy="49" rx="13" ry="7" fill="#fff" opacity=".45"/>`;
  const rock = 'M10 70Q8 44 30 32Q52 14 74 32Q94 46 90 72Q86 84 50 84Q14 84 10 70z';

  // Món đồ: f = nổi; mat = làm bằng gì; w = 1 nặng, 0 nhẹ; y = mực nước khi nổi; b = mép dưới của hình (trên 100)
  const I = {
    bong: { n: 'Quả bóng', f: 1, mat: 'air', y: 72, b: 90, a: `<circle cx="50" cy="50" r="38" fill="#fff" ${S}/><path d="M50 12Q18 50 50 88A38 38 0 0 1 50 12z" fill="#ff5d5d" ${S}/><path d="M50 12Q82 50 50 88A38 38 0 0 0 50 12z" fill="#3fa7ff" ${S}/><circle cx="50" cy="13" r="6" fill="#ffd23f" ${S}/>` },
    vit: { n: 'Con vịt đồ chơi', f: 1, mat: 'air', y: 68, b: 86, a: `<path d="M8 50Q20 58 34 52H62Q94 52 90 66Q84 86 48 86Q12 86 8 50z" fill="#ffd23f" ${S}/><circle cx="66" cy="34" r="23" fill="#ffd23f" ${S}/><path d="M86 32l12 5-12 7z" fill="#ff8a3c" ${S}/><circle cx="72" cy="29" r="4.5" fill="${K}"/><path d="M30 64q14 12 28 0" fill="none" ${S}/>` },
    la: { n: 'Chiếc lá', f: 1, w: 0, y: 58, b: 68, a: `<path d="M6 54Q34 22 90 48Q50 82 6 54z" fill="#6cc644" ${S}/><path d="M2 55Q40 50 82 49M36 52l10-12M54 50l10-9M40 52l12 11M58 50l10 8" fill="none" stroke="#2f7d2b" stroke-width="4" stroke-linecap="round"/>` },
    long: { n: 'Chiếc lông vũ', f: 1, w: 0, y: 58, b: 66, a: `<path d="M20 56Q36 26 94 38Q74 70 20 56z" fill="#bfe6ff" ${S}/><path d="M4 62Q40 52 84 42M44 52l4-12M60 48l5-10M50 51l10 10" fill="none" stroke="#4a7fb5" stroke-width="4" stroke-linecap="round"/>` },
    tao: { n: 'Quả táo', f: 1, mat: 'fruit', y: 42, b: 90, a: `<path d="M50 30Q28 16 14 38Q6 68 32 88Q42 92 50 87Q58 92 68 88Q94 68 86 38Q72 16 50 30z" fill="#e8403a" ${S}/><path d="M50 30Q50 18 58 8" fill="none" ${S}/><path d="M56 18Q72 4 84 14Q72 26 56 18z" fill="#6cc644" ${S}/><ellipse cx="28" cy="46" rx="6" ry="11" fill="#fff" opacity=".5"/>` },
    que: { n: 'Que gỗ', f: 1, mat: 'go', w: 0, y: 61, b: 62, a: `<rect x="3" y="40" width="94" height="21" rx="10" fill="#e8b877" ${S}/><path d="M16 48h34M44 54h38" stroke="#b9804a" stroke-width="3" stroke-linecap="round"/>` },
    thiago: { n: 'Thìa gỗ', f: 1, mat: 'go', y: 62, b: 67, a: spoon('#d99a5b') },
    khoi: { n: 'Khối gỗ', f: 1, mat: 'go', y: 52, b: 88, a: `<path d="M14 34L34 16H88V68L70 86H14z" fill="#c98a4e" ${S}/><rect x="14" y="34" width="56" height="54" fill="#f0c283" ${S}/><path d="M70 34L88 16" ${S}/><path d="M24 48q18-8 36 0M24 62q18 8 36 0M24 76q18-6 36 0" fill="none" stroke="#b9804a" stroke-width="4"/>` },
    khuc: { n: 'Khúc gỗ to', f: 1, mat: 'go', w: 1, y: 52, b: 82, a: `<path d="M16 24H84Q98 24 98 53T84 82H16z" fill="#a5683a" ${S}/><ellipse cx="17" cy="53" rx="15" ry="29" fill="#f0c283" ${S}/><ellipse cx="17" cy="53" rx="7" ry="15" fill="none" stroke="#b9804a" stroke-width="4"/><path d="M44 38h36M52 54h34M42 69h34" stroke="#6f4122" stroke-width="4" stroke-linecap="round"/>` },
    dua: { n: 'Quả dưa hấu', f: 1, mat: 'fruit', w: 1, y: 36, b: 90, a: `<ellipse cx="50" cy="52" rx="47" ry="38" fill="#4fb04a" ${S}/><path d="M22 24q-12 28 0 56M40 15q-8 37 0 74M60 15q8 37 0 74M78 24q12 28 0 56" fill="none" stroke="#1f6b2c" stroke-width="7"/><path d="M50 14q2-10 12-10" fill="none" ${S}/>` },
    bi: { n: 'Quả bí ngô', f: 1, mat: 'fruit', w: 1, y: 44, b: 90, a: `<ellipse cx="26" cy="56" rx="23" ry="32" fill="#ff9a3c" ${S}/><ellipse cx="74" cy="56" rx="23" ry="32" fill="#ff9a3c" ${S}/><ellipse cx="50" cy="56" rx="24" ry="34" fill="#ffae55" ${S}/><path d="M46 24q-2-14 8-20l8 5q-6 6-5 15z" fill="#4f9a3c" ${S}/>` },
    nap: { n: 'Nắp chai nhựa', f: 1, mat: 'nhua', w: 0, y: 58, b: 74, a: `<path d="M20 42V64Q50 82 80 64V42z" fill="#2f8fe6" ${S}/><ellipse cx="50" cy="42" rx="30" ry="12" fill="#7cc4ff" ${S}/><path d="M32 57v12M44 60v13M56 60v13M68 57v12" stroke="${K}" stroke-width="3"/>` },
    chai: { n: 'Chai nhựa rỗng', f: 1, mat: 'air', y: 60, b: 72, a: `<path d="M6 34Q6 30 12 30H62Q74 32 80 43H86V59H80Q74 70 62 72H12Q6 72 6 68z" fill="#d6f3ff" ${S}/><rect x="86" y="40" width="11" height="22" rx="3" fill="#ff5d5d" ${S}/><rect x="22" y="31" width="26" height="40" fill="#58c43a" ${S}/><path d="M56 40h10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
    da: { n: 'Viên đá', mat: 'da', b: 86, a: `<path d="${rock}" fill="#a7a9b8" ${S}/><path d="M30 44l14-8M62 60l14-6M28 66l12 4" stroke="#74768a" stroke-width="5" stroke-linecap="round"/>` },
    tang: { n: 'Tảng đá to', mat: 'da', w: 1, b: 94, a: `<path d="M3 88Q0 50 20 38Q28 8 56 10Q84 10 86 42Q102 56 97 92z" fill="#8f92a6" ${S}/><path d="M24 44l18 8M58 26l12 12M66 62l16-6M26 72l20-4" stroke="#62657a" stroke-width="5" stroke-linecap="round"/>` },
    soi: { n: 'Viên sỏi nhỏ', mat: 'da', w: 0, b: 66, a: `<ellipse cx="50" cy="52" rx="23" ry="14" fill="#c9b9a6" ${S}/><path d="M38 49q8-6 16-4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    khoa: { n: 'Chìa khoá', mat: 'kl', b: 74, a: `<path d="M40 44H94V56H86V68H76V56H68V64H58V56H40z" fill="#c3c9d8" ${S}/><circle cx="25" cy="50" r="21" fill="#c3c9d8" ${S}/><circle cx="21" cy="50" r="8" fill="#fffaf0" ${S}/>` },
    xu: { n: 'Đồng xu', mat: 'kl', w: 0, b: 78, a: `<circle cx="50" cy="52" r="24" fill="#f3bd3c" ${S}/><circle cx="50" cy="52" r="15" fill="none" stroke="#b97f12" stroke-width="4"/><path d="M50 44v16" stroke="#b97f12" stroke-width="6" stroke-linecap="round"/>` },
    thia: { n: 'Thìa kim loại', mat: 'kl', b: 67, a: spoon('#b9c2d4') },
    kep: { n: 'Kẹp giấy', mat: 'kl', w: 0, b: 66, a: `<path d="M74 40H28a11 11 0 0 0 0 22H78a8 8 0 0 0 0-15H34" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M74 40H28a11 11 0 0 0 0 22H78a8 8 0 0 0 0-15H34" fill="none" stroke="#b9c2d4" stroke-width="5" stroke-linecap="round"/>` },
    oc: { n: 'Con ốc sắt', mat: 'kl', w: 0, b: 76, a: `<path d="M50 26L74 39V63L50 76L26 63V39z" fill="#aab3c6" ${S}/><circle cx="50" cy="51" r="11" fill="#fffaf0" ${S}/>` },
    ta: { n: 'Quả tạ sắt', mat: 'kl', w: 1, b: 92, a: `<path d="M32 46Q22 10 50 10T68 46" fill="none" stroke="${K}" stroke-width="17"/><path d="M32 46Q22 10 50 10T68 46" fill="none" stroke="#7d86a0" stroke-width="9"/><path d="M50 34a30 29 0 0 1 24 48L68 92H32L26 82A30 29 0 0 1 50 34z" fill="#5f6884" ${S}/><path d="M34 54q4-8 12-10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>` },
  };
  const ids = f => Object.keys(I).filter(k => f(I[k]));
  // đất nặn (khung 200x110): union nhiều mảnh, vẽ viền trước rồi tô sau
  const clay = o => {
    const m = o.ball ? ['<circle cx="100" cy="62" r="42"/>'] : o.roll ? ['<rect x="22" y="68" width="156" height="34" rx="17"/>'] : ['<rect x="22" y="80" width="156" height="24" rx="11"/>', o.l && '<path d="M8 22Q20 14 30 24L46 92 34 103 24 96z"/>', o.r && '<path d="M192 22Q180 14 170 24L154 92 166 103 176 96z"/>'].filter(Boolean);
    const u = m.join('');
    return `<svg viewBox="0 0 200 110">${o.l && o.r ? '<path d="M28 28H172L158 88H42z" fill="#ffe9d6"/>' : ''}<g fill="${K}" stroke="${K}" stroke-width="9" stroke-linejoin="round">${u}</g><g fill="#ff8a5c">${u}</g>${o.ball ? '<path d="M76 46q8-12 20-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>' : ''}</svg>`;
  };
  // hình nhỏ: chấm vàng ở trên mặt nước hoặc dưới đáy
  const mini = f => `<path d="M6 40H94V82Q94 94 82 94H18Q6 94 6 82z" fill="#7fd0ff"/><path d="M6 40q11-9 22 0t22 0 22 0 22 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M6 18V82Q6 94 18 94H82Q94 94 94 82V18" fill="none" ${S}/><circle cx="50" cy="${f ? 34 : 77}" r="14" fill="#ffd23f" ${S}/><path d="${f ? 'M80 76V54M71 63l9-10 9 10' : 'M80 50V74M71 65l9 10 9-10'}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- câu đọc
  const P = {
    guess: 'Con đoán xem, thả vào nước thì nổi hay chìm?', free: 'Đoán thử thôi, đoán sao cũng được.', drop: 'Con chạm vào món đồ để thả nhé.', same: 'Đúng như con đoán!', diff: 'Ồ, khác với mình đoán! Thế là mình biết thêm một điều.',
    f: 'nổi trên mặt nước.', s: 'chìm xuống đáy.', now: 'đang nổi hay đã chìm?', isF: 'Nổi là ở trên mặt nước.', isS: 'Chìm là xuống tận đáy.', look: 'Con nhìn vào chậu nhé.',
    gduo: 'Con đoán xem, món nào sẽ chìm?', whoS: 'Món nào đã chìm xuống đáy?', whoF: 'Món nào đang nổi trên mặt nước?', more: 'Con thả nốt món kia nhé.',
    sort: 'Món nổi vào rổ Nổi, món chìm vào rổ Chìm nhé.',
    bath: 'Em bé chỉ thích đồ chơi nổi. Con thả thử từng món vào chậu nhé.', bath2: 'Món nào chìm thì con chạm để vớt ra.', sinkIn: 'Còn món chìm trong chậu. Mình phải vớt ra.', floatOut: 'Còn món nổi chưa được vào chậu.',
    blind: 'Lần này con chọn trước, rồi mới được thả. Con chọn hết những món sẽ nổi nhé.', sinkB: 'Có món con chọn sẽ bị chìm.', floatB: 'Còn món nổi mà con chưa chọn.',
    likeF: 'Món nào khác cũng sẽ nổi như thế?', likeS: 'Món nào khác cũng sẽ chìm như thế?',
    rec: 'Con thả từng món, rồi chạm ô bên dưới để ghi nổi hay chìm.', recBad: 'Có ô ghi chưa đúng với chậu nước.',
    odd: 'Bức tranh này vẽ nhầm rồi! Con tìm hai món đang ở sai chỗ nhé.', oddOk: 'Món này ở đúng chỗ rồi.', tab: 'Vịt ghi bảng kết quả, nhưng nhầm hai ô. Con tìm giúp Vịt nhé.', tabOk: 'Ô này Vịt ghi đúng rồi.',
    sign: 'Hình voi là nặng, hình kiến là nhẹ.', hv: 'rất nặng.', lt: 'rất nhẹ.', hf: 'Món nào nặng mà vẫn nổi?', ls: 'Món nào nhẹ mà vẫn chìm?', weigh: 'Nặng hay nhẹ thôi thì chưa đủ. Mình phải thả thử mới biết.',
    sayH: 'Vịt nói: Món nào nặng cũng chìm!', sayL: 'Vịt nói: Món nào nhẹ cũng nổi!', counter: 'Món nào cho thấy Vịt nói sai?', agree: 'Như vậy là giống lời Vịt nói.', notH: 'Nhưng Vịt đang nói về món nặng cơ.', notL: 'Nhưng Vịt đang nói về món nhẹ cơ.',
    clay: 'Cục đất nặn', shape: 'Vẫn chỗ đất đó, nặn kiểu nào thì sẽ nổi?', ball: 'Cục đất đặc thì chìm.', roll: 'Khúc đất này vẫn đặc, nên chìm.', flat: 'Tấm đất phẳng bị nước tràn lên trên, nên chìm.', leak: 'Một bên chưa có thành, nước tràn vào nên chìm.', boat: 'Thuyền có thành cao, bên trong chứa không khí, nên nổi.',
    mold: 'Con nặn cục đất này thành thuyền nổi để chở Vịt nhé. Con chạm vào mũi tên để nặn.', ride: 'Vịt lên thuyền rồi! Đổi hình dạng, đất nặn nổi được.',
    end: 'Mình đoán, mình thả, mình xem. Con đúng là nhà khoa học nhí!',
  };
  const MAT = { go: 'Đồ gỗ này nổi được, vì gỗ nhẹ hơn nước.', kl: 'Đồ này làm bằng kim loại đặc, nên chìm.', da: 'Đá đặc và nặng hơn nước, nên chìm.', nhua: 'Đồ nhựa này nhẹ hơn nước, nên nổi.', air: 'Bên trong có nhiều không khí, nên nổi.', fruit: 'Trong quả có chứa không khí, nên nổi.' };
  const res = k => [I[k].n, I[k].f ? P.f : P.s], why = k => I[k].mat ? [...res(k), MAT[I[k].mat]] : res(k), wt = k => [I[k].n, I[k].w ? P.hv : P.lt];

  const CSS = `
.NOI-tub{position:relative;width:${W}px;flex:none}
.NOI-tub>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.NOI-tub>svg.w{z-index:4}
.NOI-it{position:absolute;z-index:3;background:none;border:0;padding:0;transition:top .75s cubic-bezier(.45,.05,.6,1)}
.NOI-it.slow{transition:top 1.5s cubic-bezier(.3,.2,.5,1)}
.NOI-it>span{display:block;width:100%;height:100%}
.NOI-it svg{width:100%;height:100%;overflow:visible;display:block}
.NOI-it.fl>span{animation:NOI-bob 1.9s ease-in-out infinite}
.NOI-it.on>span{filter:drop-shadow(0 0 7px #ffb800) drop-shadow(0 0 7px #ffb800)}
.K3-root .NOI-it.Q-lit{background:rgba(255,230,128,.75)!important;border-radius:26px;z-index:6}
.K3-root .NOI-it.g-locked{opacity:1;filter:none}
@keyframes NOI-bob{50%{transform:translateY(8px) rotate(3deg)}}
.NOI-bub{position:absolute;z-index:5;width:16px;height:16px;border-radius:50%;border:4px solid #fff;animation:NOI-up 1.2s ease-out forwards;pointer-events:none}
@keyframes NOI-up{to{transform:translateY(-110px);opacity:0}}
.K3-card.NOI-my{background:#ffe680;opacity:1!important;filter:none!important}
.NOI-gap{width:96px;display:flex;justify-content:center}
.NOI-gap i{width:32px}
.NOI-w{font-size:52px;line-height:60px}
.K3-card.pic .K3-p.NOI-cl{width:180px;height:100px}
.NOI-cell{width:112px;height:120px;border-radius:26px;background:#fffaf0;border:6px solid ${K};font-size:60px;font-weight:900;padding:6px;box-shadow:0 7px 0 ${K}}
.NOI-cell svg{width:88px;height:88px}
.NOI-row{position:relative;width:${W}px;height:128px}
.NOI-row .NOI-cell{position:absolute;top:0}
.NOI-tab{display:flex;gap:10px}
.NOI-tab button{width:116px;height:216px;border-radius:26px;background:#fffaf0;border:6px solid ${K};padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.NOI-tab svg{width:92px;height:92px}
.NOI-say{position:absolute;right:6px;top:0;display:flex;align-items:center;gap:8px;z-index:7}
.NOI-say>svg{width:112px;height:112px;transform:scaleX(-1)}
.NOI-say .K3-panel{padding:4px 18px;font-size:46px;gap:8px;border-radius:28px;box-shadow:none}
.NOI-say .K3-panel svg{width:74px;height:74px}
.NOI-ar{position:absolute;z-index:7;width:96px;height:96px;border-radius:50%;background:#ffd23f;border:5px solid ${K};font-size:50px;font-weight:900;line-height:1;padding:0}
.q_noichim3 .K3-card.pic{width:206px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9c9"/><path d="M0 330h1280v320H0z" fill="#ffd3b0"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 80} 330v320" stroke="#fff" stroke-width="5" opacity=".7"/>`).join('')}<path d="M0 410h1280M0 490h1280M0 570h1280" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M0 322h1280v18H0z" fill="#ff9f7a" stroke="${K}" stroke-width="4"/><path d="M0 650h1280v150H0z" fill="#b98adf"/><path d="M0 640h1280v20H0z" fill="#8f63b8" stroke="${K}" stroke-width="4"/><g stroke="${K}" stroke-width="5"><circle cx="1180" cy="430" r="62" fill="#c9efff"/><path d="M1180 368v124M1118 430h124" fill="none"/></g><g fill="#fff" opacity=".75"><circle cx="70" cy="300" r="26"/><circle cx="120" cy="250" r="16"/><circle cx="60" cy="210" r="12"/><circle cx="1190" cy="600" r="20"/><circle cx="1230" cy="560" r="12"/></g></svg>`;

  // Chậu kính. o: { h cao, surf mặt nước, s cỡ món, n số chỗ, shelf có kệ }
  function tub(o) {
    const { h, surf, s, n } = o, el = G.el('div', 'NOI-tub'), floor = h - 16, top = surf - (o.rim || 34), wave = `M12 ${surf}` + 'q18.6 -12 37.25 0t37.25 0'.repeat(8);
    el.style.height = h + 'px';
    el.innerHTML = `<svg viewBox="0 0 ${W} ${h}">${o.shelf ? `<rect x="6" y="${s + 4}" width="${W - 12}" height="16" rx="8" fill="#c98a4e" ${S}/>` : ''}<path d="M12 ${top}V${h - 40}Q12 ${h - 8} 44 ${h - 8}H${W - 44}Q${W - 12} ${h - 8} ${W - 12} ${h - 40}V${top}" fill="#eafaff"/><path d="${wave}V${h - 40}Q${W - 12} ${h - 8} ${W - 44} ${h - 8}H44Q12 ${h - 8} 12 ${h - 40}z" fill="#8fd8fb"/></svg>
<svg class="w" viewBox="0 0 ${W} ${h}"><path d="${wave}V${h - 40}Q${W - 12} ${h - 8} ${W - 44} ${h - 8}H44Q12 ${h - 8} 12 ${h - 40}z" fill="#3fb2f5" opacity=".2"/><path d="${wave}" fill="none" stroke="#fff" stroke-width="7"/><path d="M12 ${top}V${h - 40}Q12 ${h - 8} 44 ${h - 8}H${W - 44}Q${W - 12} ${h - 8} ${W - 12} ${h - 40}V${top}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M34 ${surf + 26}V${h - 60}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></svg>`;
    const x = i => 24 + (W - 48) * (i + .5) / n - s / 2;
    const t = {
      el, x,
      set(e, m) {      // m: 'home' | 'f' | 's'
        const it = e._it; e._m = m; e.classList.toggle('fl', m === 'f'); e.classList.toggle('slow', m === 's');
        e.style.top = (m === 'home' ? (o.home || 0) + (e._hh ? s - e._hh : 0) : m === 'f' ? surf - (e._hh || s) * (it.y || 60) / 100 : floor - (e._hh || s) * it.b / 100) + 'px';
      },
      add(k, i, m = 'home', tag = 'button') { const e = G.el(tag, 'NOI-it', `<span>${pic(I[k].a)}</span>`); e._it = I[k]; e._k = k; e.style.cssText = `left:${x(i)}px;width:${s}px;height:${s}px`; t.set(e, m); el.appendChild(e); return e; },
      real(e, f = e._it.f) {      // thả thật: kết quả đúng như ngoài đời
        t.set(e, f ? 'f' : 's'); G.sfx('pop');
        const L = parseFloat(e.style.left) + (parseFloat(e.style.width) / 2);
        for (let j = 0; j < (f ? 3 : 7); j++) setTimeout(() => { const b = G.el('i', 'NOI-bub'); b.style.left = L - 40 + Math.random() * 70 + 'px'; b.style.top = (f ? surf + 20 : surf + 30 + j * (floor - surf - 50) / 7) + 'px'; el.appendChild(b); setTimeout(() => b.remove(), 1200); }, 420 + j * 130);
      },
    };
    return t;
  }

  function rounds(c, lv) {
    // Lượt thử tự do, không chấm. Ngón tay chỉ vào khoảng giữa để không mách đáp án.
    async function tapOne(els, ear, ask, handAt) {
      const all = [...els, ear]; let busy = true;
      c.lock(all, true); await c.say(ask); c.lock(all, false); c.open(all); busy = false; if (handAt) c.showHand(handAt);
      return c.guard(new Promise((ok, no) => {
        ear.onclick = async () => { try { if (busy || c.tooFast(all)) return; busy = true; c.lock(all, true); await c.say(ask); busy = false; c.open(all); } catch (e) { no(e); } };
        els.forEach(e => { e.onclick = () => { if (busy || e.disabled || c.tooFast(all)) return; busy = true; G.sfx('tap'); c.hideHand(); c.lock(all, true); els.forEach(x => { delete x.dataset.ok; x.onclick = null; }); ok(e); }; });
        els.forEach(e => { e.dataset.ok = '1'; });
      }));
    }
    // đoán (opts: [{ v, html }]), rồi tự tay thả từng món
    async function guess(t, items, ask, opts, truth) {
      c.main.innerHTML = ''; c.hideHand();
      const sc = G.el('div', 'K3-scene'), ear = G.el('button', 'K3-ear', '🔊'), row = G.el('div', 'K3-cards'), gap = G.el('span', 'NOI-gap', '<i></i>');
      sc.append(t.el, ear); c.main.append(sc, row);
      const cards = opts.map(o => { const e = G.el('button', 'K3-card pic', o.html); e._v = o.v; return e; });
      row.append(cards[0], gap, cards[1]);
      const g = await tapOne(cards, ear, ask, gap.firstChild);
      g.classList.add('NOI-my'); cards.forEach(e => { if (e !== g) e.style.visibility = 'hidden'; });
      let left = items;
      while (left.length) {
        left.forEach(e => e.classList.add('K3-tap'));
        const e = await tapOne(left, ear, left === items ? P.drop : P.more, left[0]);
        e.classList.remove('K3-tap'); t.real(e); await c.nap(1700); left = left.filter(x => x !== e);
      }
      items.forEach(e => { e.disabled = true; e.classList.remove('K3-tap'); });
      await c.say(g._v === truth ? P.same : P.diff);
    }
    const FS = [{ v: 1, html: card(mini(1), 'Nổi') }, { v: 0, html: card(mini(0), 'Chìm') }];
    const TUB = n => tub({ h: 430, surf: 178, s: 132, n });
    const guess1 = (t, e, k) => guess(t, [e], [I[k].n, P.guess, P.free], FS, I[k].f ? 1 : 0);
    const itemCard = k => card(I[k].a), wCard = k => card(I[k].a, '<b class="NOI-w">' + (I[k].w ? '🐘' : '🐜') + '</b>');

    // đoán một món, thả, rồi hỏi điều vừa thấy
    const expQ = k => async () => {
      const t = TUB(1), e = t.add(k, 0); await guess1(t, e, k);
      return c.choice({
        key: 'thay-' + k, label: `${I[k].n}: ${I[k].f ? 'nổi' : 'chìm'}`, scene: t.el,
        options: FS.map(o => ({ ...o, ok: o.v === (I[k].f ? 1 : 0), cls: 'pic' })),
        ask: () => c.say([I[k].n, P.now]),
        explain: async o => { await c.say(o.v ? P.isF : P.isS); await c.lit(e, P.look); await c.say(res(k)); },
        brief: () => c.lit(e, res(k)), after: () => c.say(why(k)),
      });
    };
    // thả hai món, hỏi món nào nổi / chìm
    const duoQ = (a, b) => async () => {
      const t = TUB(2), [p, q] = G.shuffle([a, b]), E = [t.add(p, 0), t.add(q, 1)], wantF = Math.random() < .5, of = k => E.find(e => e._k === k);
      await guess(t, E, [P.gduo, P.free], [p, q].map(k => ({ v: k, html: itemCard(k) })), b);
      return c.choice({
        key: `doi-${a}-${b}`, label: `${I[a].n} nổi, ${I[b].n.toLowerCase()} chìm`, scene: t.el,
        options: [a, b].map(k => ({ k, ok: !!I[k].f === wantF, cls: 'pic', html: itemCard(k) })),
        ask: () => c.say(wantF ? P.whoF : P.whoS),
        explain: async o => { await c.lit(of(o.k), res(o.k)); await c.say(wantF ? P.isF : P.isS); }, brief: o => c.lit(of(o.k), res(o.k)),
        after: async () => { await c.say(res(a)); await c.say(res(b)); },
      });
    };
    // đoán một vật liệu, thả, rồi suy ra món khác cùng vật liệu
    const matQ = (k, same, diff) => async () => {
      const t = TUB(2), e = t.add(k, 0), f = !!I[k].f; await guess1(t, e, k); await c.say(why(k));
      return c.choice({
        key: 'giong-' + k, label: `Cùng ${f ? 'nổi' : 'chìm'} như ${I[k].n.toLowerCase()}`, skill: 'kh.vatlieu', scene: t.el,
        options: [same, ...diff].map(x => ({ k: x, ok: x === same, cls: 'pic', html: itemCard(x) })),
        ask: () => c.say(f ? P.likeF : P.likeS),
        explain: o => c.say(why(o.k)), brief: o => c.say(res(o.k)),
        after: async () => { const z = t.add(same, 1, 'home', 'div'); await c.nap(400); t.real(z); await c.nap(1500); await c.say(why(same)); },
      });
    };
    const sortQ = L => () => {
      const t = tub({ h: 236, surf: 78, s: 84, n: L.length, rim: 26 }); let i = 0;
      return c.sort({
        key: 'xep-' + lv, label: 'Xếp món nổi và món chìm', scene: t.el,
        bins: FS.map(o => ({ id: o.v, html: o.html })), items: L.map(k => ({ k, bin: I[k].f ? 1 : 0, html: itemCard(k) })),
        ask: () => c.say(P.sort), show: it => c.say(I[it.k].n),
        explain: async (it, bin, api) => { await c.lit(api.el, why(it.k)); }, brief: it => c.say(res(it.k)),
        placed: async it => { const e = t.add(it.k, i++, 'home', 'div'); await c.nap(60); t.real(e); await c.nap(it.bin ? 900 : 1500); },
      });
    };
    // chọn đồ chơi nổi cho em bé tắm. blind: chọn trước, bấm ✔ mới thả
    const bathQ = (L, blind) => () => {
      const t = tub({ h: 536, surf: 250, s: L.length > 5 ? 96 : 112, n: L.length, shelf: 1, rim: 44 }); let E = [];
      const isIn = e => blind ? e.classList.contains('on') : e._m !== 'home';
      const put = (e, v) => { if (blind) { e.classList.toggle('on', v); if (!v) t.set(e, 'home'); } else if (v) { if (!isIn(e)) t.real(e); } else t.set(e, 'home'); };
      return c.make({
        key: (blind ? 'chon-' : 'tam-') + lv, label: blind ? 'Chọn trước các món sẽ nổi' : 'Thử và giữ lại món nổi',
        build(host, api) {
          host.appendChild(t.el);
          E = G.shuffle(L).map((k, i) => { const e = t.add(k, i); if (blind) return api.on(e, () => put(e, !isIn(e))); return api.drag(e, { targets: () => [t.el], drop: () => put(e, !isIn(e)), tap: () => put(e, !isIn(e)) }); });
        },
        ready: () => E.some(isIn),
        check: () => E.some(e => isIn(e) && !e._it.f) ? 'sink' : E.some(e => !isIn(e) && e._it.f) ? 'float' : true,
        reset: () => E.forEach(e => put(e, false)), wrong: () => E.forEach(e => put(e, !e._it.f)),
        solve: async fast => { for (const e of E) if (e._it.f) { put(e, true); if (!fast) { G.sfx('pop'); await c.say(res(e._k)); } } },
        ask: () => c.say(blind ? P.blind : [P.bath, P.bath2]),
        explain: async r => {
          const e = E.find(x => r === 'sink' ? isIn(x) && !x._it.f : !isIn(x) && x._it.f);
          await c.say(r === 'sink' ? (blind ? P.sinkB : P.sinkIn) : blind ? P.floatB : P.floatOut);
          if (blind || r === 'float') { t.real(e); await c.nap(1500); } await c.lit(e, why(e._k));
        },
        after: async () => { if (!blind) return; for (const e of E.filter(isIn)) { e.classList.remove('on'); t.real(e); await c.nap(350); } await c.nap(900); await c.say(P.weigh); },
      });
    };
    // thả rồi ghi bảng kết quả
    const recQ = L => () => {
      const t = tub({ h: 400, surf: 176, s: 112, n: L.length }), v = L.map(() => -1); let E = [], C = [];
      const show = i => { C[i].innerHTML = v[i] < 0 ? '?' : pic(mini(v[i])); }, down = i => { if (E[i]._m === 'home') t.real(E[i]); };
      const bad = () => L.findIndex((k, i) => v[i] !== (I[k].f ? 1 : 0)), all = f => L.forEach((k, i) => { down(i); v[i] = f(k) ? 1 : 0; show(i); });
      return c.make({
        key: 'ghi-bang', label: 'Thả thử và ghi bảng kết quả',
        build(host, api) {
          const row = G.el('div', 'NOI-row'); host.append(t.el, row);
          E = L.map((k, i) => { const e = t.add(k, i); return api.on(e, () => down(i)); });
          C = L.map((k, i) => { const b = G.el('button', 'NOI-cell', '?'); b.style.left = t.x(i) + 'px'; row.appendChild(b); return api.on(b, () => { if (E[i]._m === 'home') { down(i); return; } v[i] = v[i] === 1 ? 0 : 1; show(i); }); });
        },
        ready: () => v.every(x => x >= 0), check: () => bad() < 0 || 'bad',
        reset: () => L.forEach((k, i) => { v[i] = -1; show(i); }), wrong: () => all(k => k === L[0] ? !I[k].f : I[k].f),
        solve: async fast => { if (fast) { all(k => I[k].f); return; } for (let i = 0; i < L.length; i++) { down(i); await c.say(res(L[i])); v[i] = I[L[i]].f ? 1 : 0; show(i); G.sfx('pop'); } },
        ask: () => c.say(P.rec),
        explain: async () => { const i = bad(); await c.say(P.recBad); C[i].classList.add('Q-lit'); await c.lit(E[i], res(L[i])); C[i].classList.remove('Q-lit'); },
      });
    };
    // tranh vẽ nhầm: hai món ở sai chỗ, tìm ra thì món đó về đúng chỗ
    const oddQ = () => {
      const F = pick(['bong', 'vit', 'khoi', 'tao', 'chai'], 3), X = pick(['da', 'khoa', 'thia', 'ta'], 2), bad = [F[0], X[0]], t = tub({ h: 560, surf: 190, s: 114, n: 5, rim: 50 });
      const T = G.shuffle([...F, ...X]).map((k, i) => ({ k, ok: bad.includes(k), el: t.add(k, i, !!I[k].f !== bad.includes(k) ? 'f' : 's') }));
      T.forEach(({ el, k }) => { if (el._m === 'f' && !I[k].f) t.set(el, 'f'); });
      return c.tap({
        key: 'tranh-nham', label: 'Tìm món vẽ sai chỗ', scene: t.el, targets: T,
        reshuffle: () => G.shuffle(T).forEach((x, i) => { x.el.style.left = t.x(i) + 'px'; }),
        ask: () => c.say(P.odd), explain: async x => { await c.lit(x.el, why(x.k)); await c.say(P.oddOk); }, brief: x => c.say([...res(x.k), P.oddOk]),
        found: async x => { t.real(x.el); await c.nap(1400); await c.say(res(x.k)); },
      });
    };
    // bảng Vịt ghi có hai ô nhầm
    const tabQ = () => {
      const L = G.shuffle([one(['dua', 'bi', 'khuc']), one(['nap', 'que', 'tao']), one(['kep', 'xu', 'oc']), one(['tang', 'ta']), one(['thiago', 'chai'])]), bad = [one(L.filter(k => I[k].f)), one(L.filter(k => !I[k].f))];
      const t = tub({ h: 400, surf: 160, s: 112, n: 5 }), row = G.el('div', 'NOI-tab'), box = G.el('div', 'Q-stack'); box.append(t.el, row);
      const T = L.map((k, i) => { const m = !!I[k].f !== bad.includes(k) ? 1 : 0, el = G.el('button', '', pic(I[k].a) + pic(mini(m))); row.appendChild(el); return { k, i, ok: bad.includes(k), el }; });
      const test = async x => { if (!x.e) { x.e = t.add(x.k, x.i, 'home', 'div'); await c.nap(60); t.real(x.e); await c.nap(1500); } };
      return c.tap({
        key: 'bang-nham', label: 'Tìm ô ghi sai trong bảng kết quả', scene: box, targets: T,
        ask: () => c.say(P.tab), explain: async x => { await test(x); await c.lit(x.el, res(x.k)); await c.say(P.tabOk); },
        reshuffle: () => G.shuffle(T).forEach(x => row.appendChild(x.el)),
        found: async x => { await test(x); x.el.lastChild.outerHTML = pic(mini(I[x.k].f ? 1 : 0)); await c.say(why(x.k)); },
      });
    };
    // nặng mà nổi, nhẹ mà chìm: đoán một món, thả cả ba, hỏi hai điều kiện
    const weightQ = heavy => async () => {
      const a = one(['dua', 'khuc', 'bi']), b = one(['kep', 'xu', 'soi', 'oc']), d = heavy ? one(['tang', 'ta']) : one(['la', 'long', 'nap']), okK = heavy ? a : b, first = one([a, b]);   // món đoán trước không phải lúc nào cũng là đáp án
      const t = TUB(3), L = G.shuffle([a, b, d]), E = L.map((k, i) => t.add(k, i)), of = k => E.find(e => e._k === k);
      await c.nap(50); E.forEach(e => { if (e._k !== first) e.style.opacity = .35; });
      await guess(t, [of(first)], [...wt(first), P.guess, P.free], FS, I[first].f ? 1 : 0);
      for (const e of E) if (e._k !== first) { e.style.opacity = 1; await c.say(wt(e._k)); t.real(e); await c.nap(1300); }
      return c.choice({
        key: (heavy ? 'nang-noi-' : 'nhe-chim-') + okK, label: `${I[okK].n}: ${heavy ? 'nặng mà nổi' : 'nhẹ mà chìm'}`, scene: t.el,
        options: L.map(k => ({ k, ok: k === okK, cls: 'pic', html: wCard(k) })),
        ask: () => c.say([P.sign, heavy ? P.hf : P.ls]),
        explain: async o => { await c.lit(of(o.k), [...wt(o.k), ...res(o.k)]); await c.say(heavy ? P.hf : P.ls); }, brief: o => c.say([...wt(o.k), ...res(o.k)]),
        after: async () => { await c.lit(of(okK), [...wt(okK), ...res(okK)]); await c.say(P.weigh); },
      });
    };
    // Vịt nói một luật sai, con tìm món cãi lại được
    const counterQ = heavy => () => {
      const good = heavy ? one(['dua', 'khuc', 'bi']) : one(['kep', 'xu', 'soi', 'oc']), agree = heavy ? one(['tang', 'ta']) : one(['la', 'long', 'que']), off = heavy ? one(['la', 'long', 'que']) : one(['tang', 'ta']);
      const t = TUB(1); t.el.appendChild(G.el('div', 'NOI-say', `<div class="K3-panel">${heavy ? '🐘' : '🐜'}<span>➜</span>${pic(mini(heavy ? 0 : 1))}</div>${pic(I.vit.a)}`));
      const drop = async k => { const e = t.add(k, 0, 'home', 'div'); e.style.left = '70px'; await c.nap(500); t.real(e); await c.nap(1500); return e; };
      return c.choice({
        key: (heavy ? 'cai-nang-' : 'cai-nhe-') + good, label: heavy ? 'Tìm món nặng mà nổi để sửa lời Vịt' : 'Tìm món nhẹ mà chìm để sửa lời Vịt', scene: t.el,
        options: [good, agree, off].map(k => ({ k, ok: k === good, cls: 'pic', html: wCard(k) })),
        ask: () => c.say([heavy ? P.sayH : P.sayL, P.sign, P.counter]),
        explain: async o => { const e = await drop(o.k); await c.say([...wt(o.k), ...res(o.k)]); await c.say(o.k === agree ? P.agree : heavy ? P.notH : P.notL); e.remove(); },
        brief: o => c.say(o.k === agree ? P.agree : heavy ? P.notH : P.notL),
        after: async () => { await drop(good); await c.say([...wt(good), ...res(good)]); await c.say(P.weigh); },
      });
    };
    // đất nặn: món 230x126 trong chậu
    const CH = 126, clayEl = (t, o, m = 'home') => { const e = G.el('div', 'NOI-it'); e._hh = CH; e._it = { f: o.l && o.r, y: 66, b: o.ball ? 97 : 98 }; e.style.cssText = `left:${(W - 230) / 2}px;width:230px;height:${CH}px`; e.innerHTML = `<span>${clay(o)}</span>`; e.style.zIndex = o.l && o.r ? 5 : 3; t.set(e, m); t.el.appendChild(e); return e; };
    const clayQ = async () => {
      const t = TUB(1), e = clayEl(t, { ball: 1 }); await guess(t, [e], [P.clay, P.guess, P.free], FS, 0); await c.say(P.ball);
      const bad = pick([{ ball: 1, w: 'ball' }, { roll: 1, w: 'roll' }, { w: 'flat' }, { l: 1, w: 'leak' }], 2);
      return c.choice({
        key: 'dat-hinh', label: 'Đất nặn hình nào thì nổi', skill: 'kh.vatlieu', scene: t.el,
        options: [{ l: 1, r: 1, ok: true }, ...bad].map(o => ({ ...o, cls: 'pic', html: `<span class="K3-p NOI-cl">${clay(o)}</span>` })),
        ask: () => c.say(P.shape),
        explain: async o => { e.remove(); const z = clayEl(t, o); await c.nap(400); t.real(z); await c.nap(1500); await c.say(P[o.w]); z.remove(); t.el.appendChild(e); }, brief: o => c.say(P[o.w]),
        after: async () => { e.remove(); const z = clayEl(t, { l: 1, r: 1 }); await c.nap(400); t.real(z); await c.nap(1200); await c.say(P.boat); },
      });
    };
    const moldQ = () => {
      const t = tub({ h: 536, surf: 296, s: 200, n: 1, rim: 40 }); let o, e, A; const START = { ball: 1 };
      const draw = () => { e.firstChild.innerHTML = clay(o); e.style.zIndex = o.l && o.r ? 5 : 3; e._it = { f: o.l && o.r, y: 66, b: 98 }; A[1].style.visibility = o.ball ? '' : 'hidden'; [A[0], A[2]].forEach((b, i) => { b.style.visibility = o.ball ? 'hidden' : ''; b.textContent = o[i ? 'r' : 'l'] ? '⬇' : '⬆'; }); };
      const to = n => { o = { ...n }; t.set(e, 'home'); draw(); };
      return c.make({
        key: 'dat-thuyen', label: 'Nặn đất thành thuyền nổi', skill: 'kh.vatlieu',
        build(host, api) {
          host.appendChild(t.el); e = clayEl(t, START);
          A = [70, W / 2 - 48, W - 166].map((x, i) => { const b = G.el('button', 'NOI-ar', '⬇'); b.style.left = x + 'px'; b.style.top = i === 1 ? '0px' : '96px'; t.el.appendChild(b); return api.on(b, () => { if (i === 1) o = {}; else { const k = i ? 'r' : 'l'; o[k] = !o[k]; } draw(); }); });
          to(START);
        },
        check: () => o.ball ? 'ball' : o.l && o.r ? true : o.l || o.r ? 'leak' : 'flat',
        reset: () => to(START), wrong: () => to({ l: 1 }),
        solve: async fast => { for (const s of fast ? [{ l: 1, r: 1 }] : [{}, { l: 1 }, { l: 1, r: 1 }]) { to(s); if (!fast) { G.sfx('pop'); await c.nap(800); } } if (!fast) await c.say(P.boat); },
        ask: () => c.say(P.mold),
        explain: async r => { t.real(e); await c.nap(1700); await c.say(P[r]); },
        after: async () => {
          A.forEach(b => b.remove()); t.real(e); await c.nap(1000); await c.say(P.boat);
          const d = G.el('div', '', pic(I.vit.a)); d.style.cssText = 'position:absolute;left:60px;top:-4px;width:110px;height:110px'; e.firstChild.style.position = 'relative'; e.firstChild.append(d); G.sfx('pop'); await c.say(P.ride);
        },
      });
    };

    const CF = ['bong', 'vit', 'la', 'khoi'], CS = ['da', 'khoa', 'thia', 'xu'];
    if (lv === 1) {
      const f = G.shuffle(CF), s = G.shuffle(CS);
      return [...G.shuffle([expQ(f[0]), expQ(s[0])]), duoQ(f[1], s[1]), sortQ([f[2], f[3], s[2], s[3]]), bathQ([...pick(CF, 2), ...pick(CS, 2)])];
    }
    if (lv === 2) {
      const wood = pick(['que', 'thiago', 'khoi'], 2), metal = pick(['khoa', 'thia', 'xu', 'oc'], 2), st = one(['da', 'soi']), pl = one(['nap', 'chai']);
      return [matQ(wood[0], wood[1], [metal[0], st]), matQ(metal[0], metal[1], [wood[1], pl]), recQ(G.shuffle([one(['nap', 'chai']), one(['tao', 'khoi']), one(['da', 'soi']), one(['thia', 'khoa'])])),
        oddQ, sortQ([...pick(['que', 'thiago', 'nap', 'chai', 'tao'], 3), ...pick(['khoa', 'thia', 'soi', 'oc', 'da'], 2)]), bathQ([...pick(['khoi', 'thiago', 'chai', 'nap', 'tao', 'vit'], 3), ...pick(['khoa', 'oc', 'thia', 'da'], 2)])];
    }
    const h = Math.random() < .5;
    return [weightQ(h), clayQ, moldQ, tabQ, counterQ(!h), bathQ([...pick(['dua', 'khuc', 'bi'], 2), one(['long', 'nap']), ...pick(['kep', 'xu', 'soi'], 2), one(['tang', 'ta'])], true)];
  }

  G.Q.add({
    id: 'noichim', area: 'kh', skill: 'kh.noichim', trains: ['kh.vatlieu', 'kh.giacquan'],
    title: 'Đoán Rồi Thả', icon: '🛁', who: '🧑‍🔬',
    story: (h, s) => `${h} ơi, ${s} ơi! Chậu nước này có nhiều điều bất ngờ. Giúp mình thí nghiệm nhé!`,
    goals: ['Mình đoán, thả vào nước, rồi xem món nào nổi, món nào chìm.', 'Mình thử đồ gỗ, kim loại, nhựa và đá nhé.', 'Thử thách khó đây! Có món nặng mà nổi, có món nhẹ mà chìm.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(MAT), ...ids(() => 1).map(k => I[k].n)],
  });
})();

