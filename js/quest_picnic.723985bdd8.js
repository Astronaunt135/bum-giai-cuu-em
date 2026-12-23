// ===== Nhiệm vụ "Giỏ Đồ Ăn Dã Ngoại" (picnic) — nghe gọi món tiếng Anh: đúng món, đúng số lượng, thích hay không thích =====
(function () {
  const { EN, pic, card } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, NV = G.NUM;
  G.learn.SKILLS['en.doan'] = 'Đồ ăn, số lượng (tiếng Anh)';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], two = f => f(-1) + f(1);
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

  // ---- món ăn: [một, nhiều hoặc không đếm được, tên Việt, hình 100x100]
  const F = {
    apple: ['apple', 'apples', 'quả táo', `<path d="M50 32q-34 -14 -39 16q0 34 27 45q12 -4 24 0q27 -11 27 -45q-6 -30 -39 -16z" fill="#f0454f" ${S}/><path d="M50 33q0 -14 7 -23" fill="none" ${S} stroke-width="6"/><path d="M56 21q14 -14 27 -6q-10 14 -27 6z" fill="#4fb558" ${S} stroke-width="3"/><path d="M23 52q0 -10 8 -13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
    banana: ['banana', 'bananas', 'quả chuối', `<path d="M20 14q-8 60 58 72q15 0 14 -10q-44 -12 -56 -64z" fill="#ffd93b" ${S}/><path d="M18 6h17v11H20z" fill="#7a5a2c" ${S}/><path d="M29 28q9 36 46 49" fill="none" stroke="#e0a91c" stroke-width="4" stroke-linecap="round"/>`],
    egg: ['egg', 'eggs', 'quả trứng', `<path d="M50 8C70 8 84 40 84 60C84 80 69 93 50 93S16 80 16 60C16 40 30 8 50 8z" fill="#ffe0bd" ${S}/><path d="M30 58q1 -16 11 -26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${[[58, 38], [66, 60], [48, 74], [60, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#d99a68"/>`).join('')}`],
    carrot: ['carrot', 'carrots', 'củ cà rốt', `<path d="M62 30Q50 8 58 4Q68 8 68 24Q78 4 88 10Q90 20 76 32Q94 30 96 40Q90 50 70 38z" fill="#4fb558" ${S} stroke-width="3"/><path d="M56 28Q76 28 74 48Q50 78 8 94Q22 48 56 28z" fill="#ff8b2e" ${S}/><path d="M42 42l12 10M30 60l12 8" ${S} stroke="#d9651a"/>`],
    cake: ['cake', 'cakes', 'cái bánh ngọt', `<path d="M18 54H82L74 93H26z" fill="#5cb8f0" ${S}/><path d="M36 58l3 32M50 58v32M64 58l-3 32" stroke="#fff" stroke-width="4"/><path d="M12 56q-4 -16 12 -20q4 -20 26 -20t26 20q16 4 12 20q-8 8 -19 0q-9 8 -19 0q-10 8 -19 0q-11 8 -19 0z" fill="#ff9fc4" ${S}/><circle cx="50" cy="14" r="9" fill="#e2303a" ${S}/>`],
    fish: ['fish', 'fish', 'con cá', `<path d="M66 50l28 -22q-8 22 0 44z" fill="#4aa8e8" ${S}/><path d="M4 52q32 -46 70 -2q-38 46 -70 2z" fill="#6cc4f5" ${S}/><path d="M34 32q10 18 0 38" fill="none" stroke="#fff" stroke-width="5"/><path d="M46 44q6 6 0 12M56 44q6 6 0 12" fill="none" stroke="#2f7fc0" stroke-width="4" stroke-linecap="round"/><circle cx="21" cy="46" r="5" fill="${K}"/>`],
    bread: ['', 'bread', 'bánh mì', `<path d="M16 88V48Q2 40 10 24Q20 12 50 12T90 24Q98 40 84 48V88z" fill="#c9803a" ${S}/><path d="M25 80V44Q14 36 20 28Q28 20 50 20T80 28Q86 36 75 44V80z" fill="#ffe6b8"/>${[[38, 38], [58, 34], [46, 56], [64, 60], [36, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#dca661"/>`).join('')}`],
    cheese: ['', 'cheese', 'phô mai', `<path d="M6 48L62 16Q92 22 94 48z" fill="#ffe680" ${S}/><path d="M6 48H94V86H6z" fill="#ffc933" ${S}/><circle cx="28" cy="66" r="9" fill="#e89f12"/><circle cx="58" cy="74" r="6" fill="#e89f12"/><path d="M94 54q-14 0 -14 10t14 10z" fill="#e89f12"/><ellipse cx="60" cy="34" rx="8" ry="5" fill="#e8b52a"/>`],
    milk: ['', 'milk', 'sữa', `<path d="M36 26V14H64V26L78 46V92H22V46z" fill="#fff" ${S}/><rect x="33" y="5" width="34" height="13" rx="4" fill="#4a90f0" ${S}/><path d="M24 56H76V80H24z" fill="#8fc1ff"/><path d="M50 58q9 11 0 18q-9 -7 0 -18z" fill="#fff"/><path d="M36 26L22 46V92H78V46L64 26" fill="none" ${S}/>`],
    juice: ['', 'juice', 'nước ép', `<path d="M56 40L68 4" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M56 40L68 4" stroke="#ff7f8f" stroke-width="4" stroke-linecap="round"/><path d="M22 26H76L68 94H30z" fill="#eafaff" ${S}/><path d="M25 42H73L67 92H31z" fill="#ff9f1f"/><path d="M22 26H76L68 94H30z" fill="none" ${S}/><circle cx="24" cy="28" r="16" fill="#ffb347" ${S}/><path d="M24 17v22M13 28h22" stroke="#fff3d6" stroke-width="3"/>`],
  };
  const ALL = Object.keys(F), CNT = ALL.slice(0, 6), ico = f => F[f][3], many = f => F[f][1], nq = (n, f) => n === 1 ? F[f][0] : F[f][1];
  const like = f => EN(`I like ${many(f)}.`), nope = f => EN(`I don't like ${many(f)}.`), but = (a, b) => EN(`I like ${many(a)} but I don't like ${many(b)}.`);
  const say1 = (n, f) => EN(`Can I have ${NUM[n]} ${nq(n, f)}, please?`), say2 = o => EN(`Can I have ${NUM[o[0]]} ${nq(o[0], o[1])} and ${NUM[o[2]]} ${nq(o[2], o[3])}, please?`);
  const isF = f => `Đó là ${F[f][2]}.`, isN = n => `Nghĩa là số ${NV[n]}.`;
  const DUO = [[2, 'apple', 3, 'egg'], [3, 'banana', 1, 'cake'], [1, 'fish', 3, 'carrot'], [3, 'cake', 2, 'banana'], [1, 'egg', 2, 'apple'], [2, 'carrot', 1, 'fish'], [3, 'apple', 1, 'banana'], [2, 'egg', 3, 'cake'], [4, 'banana', 2, 'egg'], [2, 'cake', 4, 'carrot'], [1, 'apple', 4, 'egg'], [4, 'carrot', 1, 'cake'], [2, 'fish', 4, 'apple'], [3, 'egg', 2, 'fish']];
  const BUT = [['cheese', 'egg'], ['apple', 'fish'], ['milk', 'juice'], ['cake', 'carrot'], ['bread', 'cheese'], ['banana', 'milk'], ['fish', 'cake'], ['egg', 'bread'], ['juice', 'banana'], ['carrot', 'apple'], ['cheese', 'fish'], ['juice', 'milk']];

  const P = {
    ask: 'Con nghe rồi xếp giỏ nhé.', how: 'Con chạm vào món để bỏ vào giỏ.', back: 'Muốn lấy ra thì chạm món trong giỏ.', two: 'Lần này bạn ấy gọi hai món.',
    extra: 'Bạn ấy không gọi món này.', none: 'Trong giỏ còn thiếu món này.', put: 'Con đã bỏ vào giỏ:', need: 'Bạn ấy gọi:', again: 'Con nghe lại rồi xếp nhé.', give: 'Con nói to khi đưa giỏ nhé.',
    like: 'Bạn ấy thích món nào?', like2: 'Con lấy món bạn ấy thích nhé.', chose: 'Con chọn:', no: 'Món này bạn ấy không thích.',
    sort: 'Bạn ấy thích thì chọn mặt cười.', sort2: 'Không thích thì chọn mặt nhăn.', yes1: 'Câu này nói là thích.', no1: 'Câu này nói là không thích.',
    find: 'Con tìm hết các giỏ đúng nhé.', bug: 'Có giỏ xếp nhầm. Con tìm hết nhé.', has: 'Giỏ này có:', fine: 'Giỏ này đúng rồi, không nhầm.', ear: 'Con nghe lại nhé.',
    whose: 'Giỏ này của bạn nào?', this: 'Bạn này gọi:', inb: 'Trong giỏ có:',
    lunch: 'Đĩa nào hợp với bạn ấy?', bad: 'Đĩa này có món bạn ấy không thích.', miss: 'Đĩa này thiếu món bạn ấy thích.', both: 'Con nhớ cả món thích và món không thích.',
    end: 'Bạn nào cũng có giỏ đúng ý! Buổi dã ngoại vui quá!',
  };

  // ---- bạn quái: khung 160x170, mood: ask | yum | yuck
  const M = [['#8f7bf0', 'horn'], ['#4fc7a4', 'ear'], ['#ff9a4d', 'bob'], ['#ff86b5', 'one']];
  const mon = (k, mood = 'ask') => {
    const [f, t] = M[k], one1 = t === 'one';
    const top = { horn: two(d => `<path d="M${80 + d * 26} 42Q${80 + d * 30} 14 ${80 + d * 52} 10Q${80 + d * 56} 36 ${80 + d * 44} 54z" fill="#ffe08a" ${S}/>`), ear: two(d => `<circle cx="${80 + d * 44}" cy="38" r="19" fill="${f}" ${S}/><circle cx="${80 + d * 44}" cy="38" r="9" fill="#d5fff0"/>`), bob: two(d => `<path d="M${80 + d * 16} 38L${80 + d * 28} 14" ${S} stroke-width="6"/><circle cx="${80 + d * 29}" cy="13" r="10" fill="#ffe14d" ${S}/>`), one: `<path d="M56 38L62 12L74 30L82 6L90 30L102 14L106 40z" fill="#ffd23f" ${S}/>` }[t];
    const ex = one1 ? [80] : [58, 102], r = one1 ? 21 : 15;
    const eye = ex.map(x => mood === 'yum' ? `<path d="M${x - r + 2} 74q${r - 2} -${r + 4} ${2 * r - 4} 0" fill="none" ${S} stroke-width="6"/>` : `<circle cx="${x}" cy="70" r="${r}" fill="#fff" ${S}/><circle cx="${x + (mood === 'yuck' ? -5 : 3)}" cy="${mood === 'yuck' ? 74 : 71}" r="${r * .45}" fill="${K}"/>`).join('') + (mood === 'yuck' ? (one1 ? `<path d="M56 48L104 56" ${S} stroke-width="6"/>` : two(d => `<path d="M${80 + d * 10} 54L${80 + d * 38} 46" ${S} stroke-width="6"/>`)) : '');
    const mouth = mood === 'yum' ? `<path d="M50 98H110Q106 134 80 134T50 98z" fill="#b8324a" ${S}/><path d="M64 126q16 -14 32 0q-16 12 -32 0z" fill="#ff8fa3"/><path d="M62 100h12v10H62zM86 100h12v10H86z" fill="#fff"/>` : mood === 'yuck' ? `<path d="M54 114q9 -14 17 0t17 0t17 0" fill="none" ${S} stroke-width="6"/><path d="M80 113q-2 24 11 22t6 -24" fill="#ff8fa3" ${S}/>` : `<ellipse class="PN-talk" cx="80" cy="110" rx="17" ry="12" fill="#b8324a" ${S}/>`;
    return `<svg viewBox="0 0 160 170">${top}<path d="M22 164Q8 34 80 32T138 164Q124 174 109 162Q95 174 80 162Q65 174 51 162Q36 174 22 164z" fill="${f}" ${S}/>${two(d => `<ellipse cx="${80 + d * 44}" cy="98" rx="9" ry="6" fill="#ff5f7f" opacity=".5"/>`)}${eye}${mouth}</svg>`;
  };

  // ---- giỏ nhỏ: L = [[số, món], …]; mỗi món một hàng, hoặc hàng ba
  const inner = (f, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="-3 -3 106 106">${ico(f)}</svg>`;
  const basket = (L, flip) => {
    const rows = L.length > 1 ? (flip ? [...L].reverse() : L).map(([n, f]) => Array(n).fill(f)) : (() => { const [n, f] = L[0], a = n < 4 ? n : flip ? (n >> 1) : Math.ceil(n / 2); return [Array(a).fill(f), Array(n - a).fill(f)].filter(r => r.length); })();
    const s = 50, y0 = 38 + (106 - rows.length * 53) / 2;
    return `<svg viewBox="0 0 220 186"><path d="M34 52Q34 4 110 4T186 52" fill="none" stroke="${K}" stroke-width="17"/><path d="M34 52Q34 4 110 4T186 52" fill="none" stroke="#d99a4e" stroke-width="9"/><rect x="10" y="32" width="200" height="146" rx="26" fill="#d99a4e" ${S} stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${24 + i * 22} 156q11 10 20 0M${24 + i * 22} 168q11 -8 20 0" fill="none" stroke="#a9682c" stroke-width="4"/>`).join('')}<rect x="20" y="40" width="180" height="108" rx="18" fill="#fff6e0" ${S}/>${rows.map((r, j) => r.map((f, i) => inner(f, 110 - r.length * 27 + i * 54 + 2, y0 + j * 53 + 1, s)).join('')).join('')}</svg>`;
  };
  const plate = (a, b) => `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="84" rx="94" ry="50" fill="#fff" ${S}/><ellipse cx="100" cy="82" rx="72" ry="35" fill="#dff1ff"/>${inner(a, 14, 14, 86)}${inner(b, 102, 14, 86)}</svg>`;

  const CSS = `
.PN-top{display:flex;align-items:center;justify-content:center;gap:22px}
.PN-m{width:190px;height:202px;flex:none}.PN-m svg{width:100%;height:100%;overflow:visible}
.PN-m.big{width:270px;height:287px}.PN-m.hop{animation:PN-hop .5s 3}
.PN-talk{animation:PN-talk .5s infinite alternate;transform-origin:80px 110px}
@keyframes PN-talk{to{transform:scaleY(.45)}}@keyframes PN-hop{50%{transform:translateY(-26px) rotate(4deg)}}
.PN-bub{align-self:flex-start;width:96px;height:96px;background:#fff;border:5px solid ${K};border-radius:50%;padding:14px;box-sizing:border-box;margin:0 -10px 0 -34px}.PN-bub svg{width:100%;height:100%}
.PN-bk{position:relative;width:382px;height:206px;margin-top:44px;box-sizing:border-box;border-radius:34px;background:repeating-linear-gradient(45deg,#d99a4e 0 14px,#c4843a 14px 28px);border:6px solid ${K};box-shadow:0 9px 0 ${K};padding:14px}
.PN-bk:before{content:"";position:absolute;left:46px;right:46px;top:-50px;height:50px;box-sizing:border-box;border:14px solid #d99a4e;border-bottom:0;border-radius:90px 90px 0 0;outline:0;filter:drop-shadow(0 0 1px ${K}) drop-shadow(0 0 2px ${K})}
.PN-in{width:100%;height:100%;box-sizing:border-box;border-radius:20px;background:#fff6e0;border:4px solid ${K};display:flex;flex-wrap:wrap;align-content:center;justify-content:center}
.PN-bk.over .PN-in{background:#fff1a8}.PN-bk.hop{animation:PN-hop .5s 2}
.PN-it{width:78px;height:78px;padding:6px;background:none;border:0;border-radius:18px;animation:K3-swap .3s}.PN-it svg,.PN-src svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.PN-sh{display:flex;gap:18px;padding:12px 24px 14px;background:#ff7a7a;background-image:linear-gradient(90deg,#ffffff66 50%,transparent 50%),linear-gradient(#ffffff66 50%,transparent 50%);background-size:44px 44px;border:6px solid ${K};border-radius:28px}
.PN-src{width:112px;height:112px;padding:12px;background:#fffaf0;border:5px solid ${K};border-radius:26px;box-shadow:0 6px 0 ${K}}
.q_picnic3 .Q-stack{gap:22px}
.PN-gr{display:flex;flex-wrap:wrap;gap:20px 24px;justify-content:center;align-content:center;width:800px}
.PN-b{width:248px;height:210px;border-radius:30px;padding:0;background:none;border:0}.PN-b svg,.PN-one svg{width:100%;height:100%;overflow:visible}
.PN-one{width:360px;height:305px}
.q_picnic3 .K3-card.pic.pl .K3-p{width:190px;height:150px}.q_picnic3 .K3-card.pic.pl{width:236px}
.q_picnic3 .K3-card.pic.mo .K3-p{width:176px;height:186px}
.q_picnic3 .Q-got .K3-p svg{pointer-events:none}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfeaff"/><path d="M0 330Q200 210 460 300T900 270T1280 320V800H0z" fill="#a8e07c"/><path d="M0 430Q320 350 700 420T1280 400V800H0z" fill="#8bd162"/>${[[90, 330, 1], [1200, 350, 1.1], [190, 300, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="20" width="20" height="60" fill="#a9703c" stroke="${K}" stroke-width="4"/><circle cy="-10" r="50" fill="#5bb850" stroke="${K}" stroke-width="4"/><circle cx="-14" cy="-24" r="14" fill="#7fd46f"/></g>`).join('')}<g fill="#fff" opacity=".9"><path d="M250 150q10 -40 50 -28q30 -36 66 0q44 -6 42 30z"/><path d="M880 130q8 -32 42 -22q26 -28 54 0q36 -4 34 22z"/></g>${[[60, 620], [240, 740], [1140, 560], [1220, 700], [1100, 760], [330, 470], [1010, 480]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0v22" stroke="#4b9a3c" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-10" r="8" fill="${['#fff', '#ffd1e3', '#fff3a0'][i % 3]}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#ffb800"/></g>`).join('')}</svg>`;

  function rounds(c, lv) {
    const ms = G.shuffle([0, 1, 2, 3]); let mi = 0, told = false; const next = () => ms[mi++ % 4];
    const monster = (k, cls = '') => { const e = G.el('div', 'PN-m ' + cls, mon(k)); e.mood = (m, hop) => { e.innerHTML = mon(k, m); if (hop) c.retrigger(e, 'hop'); }; return e; };
    const thanks = async m => { m.mood('yum', true); await c.say(EN('Yum! Thank you!')); };

    // xếp giỏ theo lời gọi: want = [[số, món], …]
    const pack = (want, text, shelf) => () => {
      const m = monster(next()); let bk, box, A, srcs, bad = 0;
      const its = f => [...box.children].filter(e => !f || e._f === f), clear = () => { box.innerHTML = ''; };
      const add = f => {
        if (its().length >= 8) return;
        const e = G.el('button', 'PN-it', pic(ico(f))); e._f = f; e.setAttribute('aria-label', many(f)); box.appendChild(e);
        A.drag(e, { targets: () => [bk], drop: t => { if (!t) e.remove(); }, tap: () => e.remove() }); return e;
      };
      const count = async (n, f) => { const l = its(f); for (let i = 0; i < l.length; i++) await c.lit(l[i], EN(NUM[i + 1])); };
      return c.make({
        key: 'xep-' + want.map(([n, f]) => n + f).join('-'), label: 'Xếp giỏ: ' + want.map(([n, f]) => `${NUM[n]} ${nq(n, f)}`).join(' and '),
        build(host, api) {
          A = api; bk = G.el('div', 'PN-bk'); box = G.el('div', 'PN-in'); bk.appendChild(box);
          const top = G.el('div', 'PN-top'); top.append(m); if (lv === 1) top.append(G.el('div', 'PN-bub', pic(ico(want[0][1])))); top.append(bk);
          const sh = G.el('div', 'PN-sh');
          srcs = G.shuffle([...shelf]).map(f => { const e = G.el('button', 'PN-src', pic(ico(f))); e.setAttribute('aria-label', many(f)); sh.appendChild(e); return api.drag(e, { targets: () => [bk], drop: t => { if (t) add(f); }, tap: () => add(f) }); });
          host.append(top, sh);
        },
        ready: () => its().length > 0,
        check() {
          const ex = its().find(e => !want.some(w => w[1] === e._f)); if (ex) return { t: 'extra', f: ex._f };
          const w = want.find(([n, f]) => its(f).length !== n); return w ? { t: its(w[1]).length ? 'num' : 'none', f: w[1], n: w[0], have: its(w[1]).length } : true;
        },
        reset: clear,
        async solve(fast) { clear(); for (const [n, f] of want) for (let i = 1; i <= n; i++) { add(f); if (!fast) { G.sfx('pop'); await c.say(EN(NUM[i])); } } },
        wrong() { clear(); const [n, f] = want[0]; if (bad++ % 2) add(shelf.find(x => !want.some(w => w[1] === x))); else for (let i = 0; i <= n; i++) add(f); },
        ask: async () => { await c.say(want.length > 1 ? P.two : P.ask); await c.say(text); if (!told) { told = true; await c.say([P.how, P.back]); await c.say(text); } },
        async explain(r) {
          m.mood('yuck');
          if (r.t === 'extra') await c.lit(its(r.f), [P.extra, EN(many(r.f)), isF(r.f)]);
          else if (r.t === 'none') await c.say([P.none, EN(many(r.f)), isF(r.f)]);
          else { await c.lit(its(r.f), [P.put, EN(NUM[r.have])]); await c.say([P.need, EN(NUM[r.n]), isN(r.n)]); }
          m.mood('ask'); await c.say(text);
        },
        brief: () => c.say(text), reask: P.again,
        async after() {
          if (lv < 3) await count(...want[0]);
          c.retrigger(bk, 'hop'); await c.say([P.give, EN('Here you are!')]); await c.nap(1000); await thanks(m);
        },
      });
    };
    const pack1 = (n, f, k) => pack([[n, f]], say1(n, f), [f, ...any(CNT.filter(x => x !== f), k - 1)]);
    const pack2 = o => pack([[o[0], o[1]], [o[2], o[3]]], say2(o), [o[1], o[3], ...any(CNT.filter(x => x !== o[1] && x !== o[3]), 2)]);

    // chọn món bạn thích; no = món bạn không thích (mức 2)
    const likeQ = (f, others, no) => () => {
      const m = monster(next(), 'big'), hear = no ? G.shuffle([like(f), nope(no)]) : [like(f)];
      return c.choice({
        key: 'thich-' + f, label: `Nghe: I like ${many(f)}` + (no ? `, I don't like ${many(no)}` : ''), scene: m, options: [f, ...others].map(x => ({ x, ok: x === f, cls: 'pic', html: card(ico(x)) })),
        ask: () => c.say([no ? P.like2 : P.like, ...hear]), reask: P.ear,
        explain: async (o, el) => { m.mood('yuck'); await c.lit(el, [P.chose, EN(many(o.x))]); await c.say(o.x === no ? P.no : isF(o.x)); m.mood('ask'); await c.say(like(f)); },
        brief: () => c.say([like(f), isF(f)]), after: async () => { await c.say(EN(many(f))); m.mood('yum', true); await c.say(EN('Yum! Thank you!')); },
      });
    };
    // nghe từng câu, chia vào rổ thích / không thích
    const sortQ = n => () => {
      const k = next(), m = monster(k), fs = any(ALL, n), yes = Math.floor(n / 2) + (n % 2 ? one([0, 1]) : 0), face = md => `<span class="K3-p">${mon(k, md)}</span>`;
      return c.sort({
        key: 'chia', label: "Phân loại: I like, I don't like", scene: m,
        bins: [{ id: 1, html: face('yum') + '❤️' }, { id: 0, html: face('yuck') + '✖️' }], items: fs.map((f, i) => ({ f, bin: i < yes ? 1 : 0, html: card(ico(f)) })),
        ask: () => c.say([P.sort, P.sort2]), show: it => c.say((it.bin ? like : nope)(it.f)),
        explain: async it => { const t = (it.bin ? like : nope)(it.f); await c.say([t, it.bin ? P.yes1 : P.no1]); }, reask: P.ear,
        placed: async it => { m.mood(it.bin ? 'yum' : 'yuck', true); await c.say(EN(it.bin ? 'Yum!' : 'No, thank you.')); m.mood('ask'); },
      });
    };
    const tell = async L => { for (const [n, f] of L) await c.say([EN(NUM[n]), EN(nq(n, f))]); };
    // chạm các giỏ đúng (bug = chạm các giỏ nhầm). right, w1 xuất hiện hai lần, w2 một lần nên không đoán bằng mắt được
    const tapQ = (right, w1, w2, text, bug) => () => {
      const gr = G.el('div', 'PN-gr'), T = G.shuffle([[right, 1, 0], [right, 1, 1], [w1, 0, 0], [w1, 0, 1], [w2, 0, 0]]).map(([L, r, flip]) => { const el = G.el('button', 'PN-b', basket(L, flip)); gr.appendChild(el); return { el, L, ok: bug ? !r : !!r }; });
      return c.tap({
        key: (bug ? 'nham-' : 'tim-') + right.map(([n, f]) => n + f).join('-'), label: (bug ? 'Tìm giỏ xếp nhầm: ' : 'Tìm giỏ đúng: ') + right.map(([n, f]) => `${NUM[n]} ${nq(n, f)}`).join(' and '), scene: gr, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => gr.appendChild(t.el)),
        ask: () => c.say([bug ? P.bug : P.find, text]),
        explain: async t => { t.el.classList.add('Q-lit'); await c.say(P.has); await tell(t.L); t.el.classList.remove('Q-lit'); if (bug) await c.say(P.fine); await c.say(text); }, brief: () => c.say(text), reask: P.ear,
        found: t => tell(t.L),
      });
    };
    const findQ = (n, f, g) => tapQ([[n, f]], [[n + one([-1, 1]), f]], [[n, g]], say1(n, f));
    const bugQ = o => { const [n, f, m, g] = o, h = one(CNT.filter(x => x !== f && x !== g)), w = G.shuffle([[[m, f], [n, g]], [[n, f], [m === 3 ? 2 : m + 1, g]], [[n, h], [m, g]]]); return tapQ([[n, f], [m, g]], w[0], w[1], say2(o), true); };
    // có giỏ, hỏi giỏ của bạn nào
    const whoQ = (n, f, g, k) => () => {
      const sc = G.el('div', 'PN-one', basket([[n, f]])), who = any([0, 1, 2, 3], 3), n2 = n === 6 ? 5 : n + one(n > 1 ? [-1, 1] : [1]);
      const op = [[n, f], [n2, f], [n, g]]; if (k === 2) op.splice(one([1, 2]), 1);
      return c.choice({
        key: `cua-${n}-${f}`, label: `Giỏ có ${n} ${nq(n, f)}: của bạn nào`, scene: sc, options: op.map(([a, b], i) => ({ a, b, ok: !i, cls: 'pic mo', html: `<span class="K3-p">${mon(who[i])}</span>` })),
        ask: async () => { await c.say(P.whose); for (const e of [...c.main.querySelectorAll('.K3-card')]) await c.lit(e, say1(e._o.a, e._o.b)); }, reask: P.whose,
        explain: async (o, el) => { await c.lit(el, [P.this, EN(NUM[o.a]), EN(nq(o.a, o.b))]); await c.say(P.inb); await tell([[n, f]]); }, brief: async () => { await c.say(P.inb); await tell([[n, f]]); },
        after: async el => { el.querySelector('.K3-p').innerHTML = mon(who[0], 'yum'); await c.say(EN('Yum! Thank you!')); },
      });
    };
    // thích A nhưng không thích B: chọn đĩa
    const lunchQ = ([a, b], split) => () => {
      const m = monster(next(), 'big'), [y, z] = any(ALL.filter(x => x !== a && x !== b), 2), hear = split ? [nope(b), like(a)] : [but(a, b)];
      return c.choice({
        key: `dia-${a}-${b}`, label: `Nghe: I like ${many(a)} but I don't like ${many(b)}`, scene: m, options: [[a, y], [a, b], [z, y]].map((L, i) => ({ L: G.shuffle([...L]), ok: !i, cls: 'pic pl' })).map(o => ({ ...o, html: `<span class="K3-p">${plate(...o.L)}</span>` })),
        ask: () => c.say([P.lunch, ...hear]), reask: P.ear,
        explain: async (o, el) => { m.mood('yuck'); const d = o.L.includes(b); await c.lit(el, d ? [P.bad, nope(b)] : [P.miss, like(a)]); m.mood('ask'); await c.say(P.both); await c.say(hear); }, brief: () => c.say([like(a), nope(b)]),
        after: () => thanks(m),
      });
    };

    const fs = any(CNT, 6), al = any(ALL, 10);
    if (lv === 1) return [likeQ(al[0], [al[1]]), pack1(one([1, 2]), fs[0], 2), sortQ(4), pack1(3, fs[1], 2), likeQ(al[2], [al[3], al[4]])];
    if (lv === 2) { const [p, q] = any([4, 5, 6], 2); return [likeQ(al[0], [al[1], al[2]], al[1]), pack1(p, fs[0], 3), whoQ(one([1, 2, 3, 4]), fs[1], fs[2], 2), sortQ(5), findQ(one([2, 3, 4, 5]), fs[3], fs[4]), pack1(q, fs[5], 4)]; }
    const g = one(DUO.filter(o => o[0] < 4 && o[2] < 4)), [d, e] = any(DUO.filter(o => o !== g), 2), [u, v] = any(BUT, 2);
    return [lunchQ(u), pack2(d), whoQ(one([3, 4, 5, 6]), fs[0], fs[1], 3), bugQ(g), lunchQ(v, true), pack2(e)];
  }

  G.Q.add({
    id: 'picnic', fresh: true, area: 'en', skill: 'en.doan', trains: ['en.tu', 'en.vitri'],
    title: 'Giỏ Đồ Ăn Dã Ngoại', icon: '🧺', who: '👾',
    story: h => `${h} ơi, chúng mình đi dã ngoại! Con xếp giỏ giúp nhé.`,
    goals: ['Mình nghe tên món và số ít nhé.', 'Mình nghe nhiều món và số lớn hơn nhé.', 'Thử thách khó đây! Các bạn gọi hai món một lúc.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ALL.map(isF), ...[1, 2, 3, 4, 5, 6].map(isN),
      ...['Yum!', 'Yum! Thank you!', 'No, thank you.', 'Here you are!', ...NUM.slice(1), ...ALL.map(many), ...CNT.map(f => F[f][0])].map(EN),
      ...ALL.flatMap(f => [like(f), nope(f)]), ...CNT.flatMap(f => [1, 2, 3, 4, 5, 6].map(n => say1(n, f))), ...DUO.map(say2), ...BUT.map(p => but(...p))],
  });
})();


// ===== Nhiệm vụ "Khay Trứng Mười Ô" (quamuoi) — cộng, trừ qua mười: lăn trứng cho đầy khay rồi cộng phần lẻ, lấy trứng từ khay, tìm hai rổ tròn mười, gần gấp đôi, tìm bước sai =====
// Trứng trắng là số đầu, trứng nâu là số sau. Khay đầy thì hiện biển 10, lúc đó mới hỏi kết quả.
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  G.learn.SKILLS['toan.quamuoi'] = 'Cộng, trừ qua mười';

  // ---------- kho đề
  const DAY = [6, 7, 8], GOP = [[5, 2], [5, 3], [6, 2], [4, 3], [6, 3], [5, 4], [7, 2]], MUOI = [1, 2, 3, 4, 5, 6];
  const CONG = [[9, 3], [9, 4], [9, 5], [8, 3], [8, 4], [8, 5], [8, 6], [7, 4], [7, 5], [7, 6]];
  const DUOI = [[8, 1], [7, 2], [6, 3], [5, 4], [6, 2], [7, 1]], TREN = [[9, 2], [8, 3], [7, 4], [6, 5], [9, 3], [8, 5]];
  const TRU = [[12, 5], [13, 5], [14, 5], [11, 6], [12, 6], [13, 6], [11, 7], [12, 7], [13, 7], [11, 8], [12, 8], [12, 9], [13, 9]];
  const DOI = [[5, 6], [6, 7], [7, 8], [6, 5], [7, 6], [8, 7]], CAP10 = [[9, 1], [8, 2], [7, 3], [6, 4]];

  // ---------- câu đọc: mỗi phép tính ghép từ hai, ba mảnh
  const P = {
    day: 'Con lăn trứng cho đầy khay nhé.', dayQ: 'Con vừa thêm mấy quả trứng nâu?', brown: 'Con đếm trứng nâu trong khay nhé.', gop: 'Con lăn hết trứng nâu vào khay nhé.', all: 'Có tất cả mấy quả trứng?', blank: 'Khay có mười ô. Con nhìn ô còn trống nhé.',
    chose: 'Con chọn', tray: 'Khay đầy là mười quả.', on: 'Con đếm tiếp từ mười nhé.', full: 'Đầy khay rồi! Vậy có tất cả mấy quả?', fill: 'Mình lăn trứng nâu cho đầy khay trước.',
    pick: 'Nhóm trứng nào làm đầy khay?', group: 'Nhóm này có',
    sort: 'Lăn vào khay thì còn ô trống, hay thừa trứng?', under: 'Hết trứng rồi mà khay vẫn còn trống.', over: 'Khay đầy rồi mà vẫn còn trứng.',
    take: 'Con lấy trứng trong khay cho đầy đĩa nhé.', left: 'Bây giờ còn lại mấy quả trứng?', from: 'Mình lấy trứng ở trong khay trước.', rest: 'Trứng trong đĩa không tính nữa.', join: 'Con gộp trứng trong khay với trứng ngoài khay.',
    pair: 'Con chọn hai rổ gộp lại vừa đầy khay.', notTen: 'Hai rổ này chưa đúng mười. Con thử rổ khác nhé.', three: 'Ba rổ có tất cả mấy quả trứng?',
    plus1: 'Một hàng thêm một quả.', minus1: 'Một hàng bớt một quả.', dbl: 'Con nhớ lại phép tính lúc nãy nhé.', up: 'Thêm một quả thì kết quả thêm một.', down: 'Bớt một quả thì kết quả bớt một.',
    bug: 'Gà con làm ba bước, có một bước sai.', bugQ: 'Con chạm vào bước sai nhé.', fine: 'Bước này đúng rồi.', s1: 'Tranh một có đúng số trứng của đề.', s2: 'Tranh hai lăn trứng đúng rồi.', s2t: 'Tranh hai lấy trứng ra đúng rồi.', s3: 'Phép tính cuối này đúng rồi.',
    b1: 'Tranh một vẽ nhầm số trứng ngoài khay.', b2: 'Tranh hai có số trứng bị nhầm.', b3: 'Phép tính cuối bị nhầm kết quả.',
    end: 'Trứng xếp gọn hết rồi! Con giỏi tính qua mười lắm!',
  };
  const plus = a => cap(N[a]) + ' cộng', minus = t => cap(N[t]) + ' trừ', q = b => N[b] + ' bằng mấy?', is = b => N[b] + ' bằng';
  const add = (a, b) => [plus(a), is(b), N[a + b]], sub = (t, b) => [minus(t), is(b), N[t - b]];
  const ten = a => `Con biết vì ${N[a]} thêm ${N[10 - a]} là mười.`, more = r => `Mười thêm ${N[r]} là ${N[10 + r]}.`, less = b => `Con biết vì mười bớt ${N[b]} còn ${N[10 - b]}.`;

  // ---------- hình
  const W = '#fff8e6', B = '#e08a4c', eggP = f => `<path d="M50 6C74 6 90 40 90 62A40 34 0 0 1 10 62C10 40 26 6 50 6Z" fill="${f}" stroke="${K}" stroke-width="6"/><path d="M34 30q-10 12-11 26" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>`;
  const EGG = f => `<svg viewBox="0 0 100 100">${eggP(f)}</svg>`, at = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s / 100})">${eggP(f)}</g>`;
  // khay nhỏ trong tranh: a trứng trắng rồi b trứng nâu, ngoài khay có r quả nâu
  const tranh = (a, b, r) => `<svg viewBox="0 0 220 ${r === null ? 96 : 182}"><rect x="3" y="3" width="214" height="90" rx="12" fill="#7fb8a4" stroke="${K}" stroke-width="5"/>${rep(10, i => { const x = 10 + i % 5 * 40, y = 8 + (i / 5 | 0) * 40; return `<circle cx="${x + 20}" cy="${y + 20}" r="16" fill="#4f8a77"/>` + (i < a + b ? at(x + 2, y + 1, 36, i < a ? W : B) : ''); }).join('')}${r ? rep(r, i => at(10 + i % 5 * 40 + (r > 5 ? 0 : (5 - r) * 20), 100 + (i / 5 | 0) * 40, 38, B)).join('') : ''}</svg>`;
  const nhom = n => rep(n, i => at(50 - Math.min(n, 3) * 17 + i % 3 * 34, 50 - Math.ceil(n / 3) * 17 + (i / 3 | 0) * 34, 33, B)).join('');

  const CSS = `
.q_quamuoi3 .Q-stack{gap:18px}
.QM-up .QM-w{margin-right:60px}
.q_quamuoi3 .K3-card.pic .K3-p{width:180px;height:190px}
.QM-w{display:flex;gap:30px;align-items:center;justify-content:center}.QM-up{padding-bottom:64px;box-sizing:border-box}
.QM-t{position:relative;display:grid;grid-template-columns:repeat(5,78px);gap:2px;padding:10px;background:#7fb8a4;border:6px solid ${K};border-radius:24px;box-shadow:0 8px 0 ${K};transition:background .3s}
.QM-t i,.QM-d i{width:78px;height:78px;border-radius:50%;background:radial-gradient(circle,#417a68 0 52%,#5d9a86 54% 66%,transparent 68%);display:flex;align-items:center;justify-content:center}
.QM-t.full{background:#ffd23f}.QM-t.full:after{content:"10";position:absolute;right:-22px;top:-34px;padding:0 14px;height:60px;line-height:58px;border-radius:20px;background:#e2403a;color:#fff;font-size:44px;font-weight:900;border:5px solid ${K};animation:K3-swap .4s}
.QM-l{display:grid;grid-template-columns:repeat(4,78px);gap:2px;min-width:80px;min-height:78px}.QM-l.r{grid-template-columns:repeat(5,78px);gap:4px 2px}
.QM-d{display:grid;grid-template-columns:repeat(3,78px);padding:12px;border-radius:44px;background:#fff;border:6px solid ${K};box-shadow:0 8px 0 ${K}}
.QM-d i{background:radial-gradient(circle,#dfe9f5 0 58%,transparent 60%)}
.QM-e{width:76px;height:76px;padding:0;background:none;border:0;display:block;position:relative;z-index:2}.QM-e svg{width:100%;height:100%;display:block;pointer-events:none}
.QM-eq{font-size:66px;padding:0 34px;height:92px;box-sizing:border-box;letter-spacing:3px;flex:none}
.QM-n{width:140px;height:112px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 9px 0 ${K};font-size:70px;font-weight:900;color:${K};padding:0;transition:background .2s}
.QM-n.hide{visibility:hidden}.QM-n.on{background:#ffd23f;transform:translateY(-6px)}.QM-n.g-locked{opacity:.85}
.QM-b{width:190px;height:234px;padding:8px 0 0;border-radius:30px 30px 60px 60px;background:#f0c27a;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:space-between;color:${K};font-weight:900}
.QM-b.on{background:#ffe680}.QM-b b{font-size:58px;line-height:66px}.QM-b div{display:grid;grid-template-columns:repeat(3,50px);align-content:start;height:156px}
.QM-b .QM-e,.QM-s .QM-e{width:50px;height:50px}.QM-s .QM-t{grid-template-columns:repeat(5,56px)}.QM-s .QM-t i{width:56px;height:56px}
.QM-plus{font-size:60px;font-weight:900}
.QM-r{display:grid;gap:10px;background:#7fb8a4;border:6px solid ${K};border-radius:28px;padding:12px 16px;width:660px;box-sizing:border-box}.QM-r>div{display:flex;height:76px}.QM-r>div+div{border-top:4px dashed ${K};padding-top:8px}
.QM-st{display:flex;gap:18px}.QM-st button{position:relative;width:232px;height:270px;border-radius:32px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};padding:44px 8px 8px;color:${K};font-size:37px;font-weight:900;white-space:nowrap}
.QM-st button.Q-hit.g-locked{opacity:1}.QM-st svg{width:198px}.QM-st u{position:absolute;left:14px;top:8px;width:44px;height:44px;line-height:44px;border-radius:50%;background:#3f8fff;color:#fff;font-size:30px;text-decoration:none}
.q_quamuoi3 .Q-item{font-size:76px;min-width:260px}.q_quamuoi3 .Q-item svg{width:200px;height:166px}
.q_quamuoi3 .K3-card.Q-bin{width:270px}.QM-bi svg{width:158px;height:118px;display:block;margin-top:10px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeeff"/><circle cx="1010" cy="70" r="46" fill="#ffe27a"/><g fill="#fff" opacity=".9"><ellipse cx="300" cy="90" rx="90" ry="26"/><ellipse cx="350" cy="70" rx="56" ry="26"/><ellipse cx="820" cy="140" rx="80" ry="20"/></g><path d="M0 560q320-90 660-20t620-30v290H0z" fill="#b5e08a"/><path d="M0 680q400-60 1280 0v120H0z" fill="#93cc68"/><g stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M20 330h190v170H20z" fill="#e2695a"/><path d="M2 340 115 236 228 340z" fill="#a8483c"/><path d="M84 500v-74a31 31 0 0 1 62 0v74z" fill="#5b2c2c"/></g><g stroke="#c98a5a" stroke-width="12" stroke-linecap="round"><path d="M1090 560v90M1150 560v90M1210 560v90M1270 560v90M1070 585h220M1070 625h220"/></g></svg>`;

  function rounds(c, lv) {
    const L = (a, b) => G.el('div', 'K3-panel QM-eq', b ? `${a} ${b}` : a);
    const egg = (f, btn) => { const e = G.el(btn ? 'button' : 'div', 'QM-e', EGG(f)); if (btn) e.setAttribute('aria-label', 'Quả trứng'); return e; };
    const roll = (e, to) => { const a = e.getBoundingClientRect(); to.appendChild(e); const b = e.getBoundingClientRect(); if (a.width && b.width) e.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) rotate(-200deg)` }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); };
    const tray = (n, f = W, btn) => { const t = G.el('div', 'QM-t'), cells = rep(10, i => { const x = G.el('i'); if (i < n) x.append(egg(f, btn)); t.append(x); return x; }); return { t, cells, free: () => cells.find(x => !x.firstChild), eggs: () => cells.filter(x => x.firstChild).map(x => x.firstChild) }; };
    const eggs = (box, n, f, btn) => rep(n, () => { const e = egg(f, btn); box.append(e); return e; });
    const near = (ok, l) => any([...new Set(l)].filter(x => x > 0 && x <= 20 && x !== ok), 2);

    // Làm bằng trứng thật, xong mới hiện ba số để chọn. o.setup(host, api, done) gắn đồ chơi; o.go(fast) tự làm nốt phần trứng
    const lam = o => () => {
      let A, big, pick = null, btns, quiet = false; const T = [o.ans, ...o.bad];
      const paint = () => btns.forEach(b => { b.classList.toggle('hide', !big); b.classList.toggle('on', b._x === pick); });
      const mixN = () => { const was = btns.map(b => [...A.row.children].indexOf(b)), okAt = was[0]; let l = G.shuffle([...btns]); for (let k = 0; k < 30 && okAt >= 0 && l.indexOf(btns[0]) === okAt; k++) l = G.shuffle([...btns]); l.reverse().forEach(b => A.row.prepend(b)); };
      const hold = async lines => { const all = [...A.ctl, ...c.main.querySelectorAll('.K3-ear,.Q-ok')]; c.lock(all, true); try { await c.say(lines); c.open(all); } catch (e) { if (e !== 'quit') throw e; } };
      const done = () => { if (big) return; big = true; if (o.shut) o.shut(); paint(); if (!quiet) { G.sfx('win'); hold(o.q2); } };
      const go = async fast => { quiet = true; await o.go(fast); done(); quiet = false; };
      return c.make({
        key: o.key, label: o.label, skill: o.skill,
        build(host, api) { A = api; big = false; host.classList.add(o.cls || 'QM-m'); btns = T.map(x => { const b = G.el('button', 'QM-n', x); b._x = x; api.row.append(b); return api.on(b, () => { if (big) { pick = x; paint(); } }); }); mixN(); o.setup(host, api, done, () => !big, hold); paint(); },
        ready: () => big && pick !== null, check: () => pick === o.ans || 'sum', reset() { pick = null; mixN(); paint(); },
        wrong() { go(true); pick = o.bad[0]; paint(); }, async solve(fast) { if (fast) go(true); else { await go(false); await c.nap(400); } pick = o.ans; paint(); },
        ask: () => c.say(big ? o.q2 : o.q1), explain: async () => { await c.say([P.chose, N[pick]]); await o.explain(); }, brief: o.brief, after: o.after,
      });
    };
    // khay a trứng trắng, bên ngoài b trứng nâu; lăn vào tới khi đầy khay hoặc hết trứng
    const lan = (a, b, o) => {
      let t, box, E;
      const put = (e, done, live) => { if (!live()) return; const inn = e.parentNode !== box; if (inn) roll(e, box); else roll(e, t.free()); if (!t.free() || !box.firstChild) done(); };
      return lam({
        ...o, setup(host, api, done, live) {
          t = tray(a); box = G.el('div', 'QM-l'); const w = G.el('div', 'QM-w'); w.append(t.t, box); host.append(o.eq, w);
          E = eggs(box, b, B, true); E.forEach(e => api.drag(e, { targets: () => [t.t, box], drop: x => { if (x && (x === box) !== (e.parentNode === box)) put(e, done, live); }, tap: () => put(e, done, live) }));
          box.style.width = Math.min(b, 4) * 80 + 'px';
        },
        shut: () => { if (!t.free()) t.t.classList.add('full'); },
        async go(fast) { while (t.free() && box.firstChild) { roll(box.firstChild, t.free()); if (!fast) { G.sfx('pop'); await c.nap(420); } } },
        explain: () => o.explain(t, box, E), after: () => o.after(t, box, E),
      });
    };
    const day = a => { const k = 10 - a; return lan(a, k + 2, { key: 'day-khay-' + a, label: `${a} + ? = 10`, skill: 'so.tach', eq: L(`${a} + ? = 10`), ans: k, bad: near(k, [k - 1, k + 1, k + 2]), q1: P.day, q2: P.dayQ, explain: (t, x, E) => c.lit(E.filter(e => e.parentNode !== x), P.brown), brief: () => c.say(ten(a)), after: () => c.say(ten(a)) }); };
    const gop = ([a, b]) => { const s = a + b; return lan(a, b, { key: `gop-${a}-${b}`, label: `${a} + ${b}`, skill: 'toan.cong', eq: L(`${a} + ${b} = ?`), ans: s, bad: near(s, [s - 1, s + 1]), q1: [plus(a), q(b), P.gop], q2: P.all, explain: t => c.lit(t.t, P.blank), brief: () => c.say(add(a, b)), after: () => c.say(add(a, b)) }); };
    const cong = ([a, b]) => { const s = a + b, r = s - 10; return lan(a, b, { key: `cong-${a}-${b}`, label: `${a} + ${b}`, eq: L(`${a} + ${b} = ?`), ans: s, bad: near(s, [s - 1, s + 1, 10 + b]), q1: [plus(a), q(b), P.day], q2: P.full, explain: async (t, x) => { await c.lit(t.t, P.tray); await c.lit([...x.children], P.on); }, brief: () => c.say(more(r)), after: async (t, x) => { await c.lit(t.t, ten(a)); await c.lit([...x.children], more(r)); await c.say(add(a, b)); } }); };

    const so = l => l.map((x, i) => ({ x, ok: !i, cls: 'num', html: x })), stage = (...e) => { const s = G.el('div', 'Q-stack'); s.append(...e); return s; };
    const ngoai = (a, r, cls = 'QM-l') => { const t = tray(a), box = G.el('div', cls), w = G.el('div', 'QM-w'); eggs(box, r, B); if (cls === 'QM-l') box.style.width = Math.min(r, 4) * 80 + 'px'; w.append(t.t, box); return { t, box, w }; };
    // mười và mấy quả lẻ
    const muoi = r => () => {
      const V = ngoai(10, r), s = 10 + r; V.t.t.classList.add('full');
      return c.choice({ key: 'muoi-' + r, label: `10 + ${r}`, scene: stage(L(`10 + ${r} = ?`), V.w), options: so([s, ...near(s, [r > 1 ? r : s + 2, s + 1, s - 1].filter(x => x > 10 || x === r))]), ask: () => c.say([plus(10), q(r)]), explain: async o => { await c.say([P.chose, N[o.x]]); await c.lit(V.t.t, P.tray); await c.lit([...V.box.children], P.on); }, brief: () => c.say(more(r)), after: () => c.say(more(r)) });
    };
    // nhóm nào vừa đủ các ô trống
    const vua = a => () => {
      const k = 10 - a, t = tray(a), s = stage(t.t);
      return c.choice({
        key: 'vua-khay-' + a, label: `Nhóm trứng nào làm đầy khay có ${a} quả`, skill: 'so.tach', scene: s, options: [k, ...near(k, [k - 1, k + 1, k + 2])].map((x, i) => ({ x, ok: !i, cls: 'pic', html: G.K3.card(nhom(x)) })),
        ask: () => c.say(P.pick), explain: async (o, el) => { await c.lit(el, [P.group, N[o.x]]); await c.lit(t.t, P.blank); }, brief: () => c.say(ten(a)),
        after: async card => { while (t.free()) { const e = egg(B); card.append(e); roll(e, t.free()); G.sfx('pop'); await c.nap(260); } t.t.classList.add('full'); await c.say(ten(a)); },
      });
    };
    // nhẩm: trứng nằm yên, bé tự nghĩ; sai thì trứng mới lăn cho bé xem
    const nham = ([a, b]) => () => {
      const V = ngoai(a, b), s = a + b, r = s - 10, go = async () => { while (V.t.free()) { G.sfx('pop'); roll(V.box.firstChild, V.t.free()); await c.nap(420); } V.t.t.classList.add('full'); };
      return c.choice({
        key: `nham-${a}-${b}`, label: `Nhẩm ${a} + ${b}`, scene: stage(L(`${a} + ${b} = ?`), V.w), options: so([s, ...near(s, [s - 1, s + 1, s - 2])]), ask: () => c.say([plus(a), q(b)]),
        explain: async o => { await c.say([P.chose, N[o.x]]); await c.say(P.fill); await go(); await c.say(P.on); }, brief: () => c.say(more(r)), after: async () => { await go(); await c.lit(V.t.t, ten(a)); await c.lit([...V.box.children], more(r)); },
      });
    };
    // còn ô trống hay thừa trứng
    const xep = () => c.sort({
      key: 'con-trong-thua', label: 'Phép cộng chưa tới 10 hay quá 10', bins: [{ id: 0, html: `<span class="QM-bi">${tranh(5, 3, 0)}</span>Còn ô trống` }, { id: 1, html: `<span class="QM-bi">${tranh(7, 3, 3)}</span>Thừa trứng` }],
      items: [...any(DUOI, 2), ...any(TREN, 2)].map(([a, b]) => ({ a, b, bin: a + b > 10 ? 1 : 0, html: `${a} + ${b}` })), ask: () => c.say(P.sort), show: it => c.say([plus(it.a), N[it.b]]),
      explain: async (it, b, api) => { const over = Math.max(0, it.a + it.b - 10); api.el.innerHTML = tranh(it.a, it.b - over, over); await c.lit(api.el, it.bin ? P.over : P.under); }, brief: it => c.say(it.bin ? P.over : P.under),
    });

    // trừ: khay đầy và r quả lẻ; lấy b quả trong khay bỏ ra đĩa có đúng b chỗ
    const dia = (t, b) => { const V = ngoai(10, t - 10, 'QM-l r'), d = G.el('div', 'QM-d'), H = rep(b, () => { const x = G.el('i'); d.append(x); return x; }), col = G.el('div', 'Q-stack'), w = G.el('div', 'QM-w'); if (b < 3) d.style.gridTemplateColumns = `repeat(${b},78px)`; col.style.width = col.style.height = 'auto'; col.append(V.t.t, V.box); w.append(col, d); return { ...V, d, w, hole: () => H.find(x => !x.firstChild) }; };
    const lastIn = V => { const l = V.t.eggs(); return l[l.length - 1]; };
    const canhTru = async V => { await c.lit([...V.t.eggs(), ...V.box.children], P.join); };
    const truBad = (t, b) => near(t - b, [t - b - 1, t - b + 1, b - (t - 10)]);
    const loiTru = async (t, b, V) => { await c.lit(V.t.t, less(b)); await c.say(add(10 - b, t - 10)); };
    const tru = ([t, b]) => {
      let V;
      return lam({
        key: `tru-${t}-${b}`, label: `${t} − ${b}`, cls: 'QM-up', ans: t - b, bad: truBad(t, b), q1: [minus(t), q(b), P.take], q2: P.left,
        setup(host, api, done, live) {
          V = dia(t, b); host.append(L(`${t} − ${b} = ?`), V.w);
          V.t.cells.forEach(x => { const e = egg(W, true); x.innerHTML = ''; x.append(e); const mv = () => { if (!live()) return; roll(e, e.closest('.QM-d') ? V.t.free() : V.hole()); if (!V.hole()) done(); }; api.drag(e, { targets: () => [V.d, V.t.t], drop: z => { if (z && z !== e.parentNode.parentNode) mv(); }, tap: mv }); });
        },
        async go(fast) { while (V.hole()) { roll(lastIn(V), V.hole()); if (!fast) { G.sfx('pop'); await c.nap(400); } } },
        explain: async () => { await c.lit(V.d, P.rest); await canhTru(V); }, brief: () => c.say(add(10 - b, t - 10)), after: async () => { await loiTru(t, b, V); await c.say(sub(t, b)); },
      });
    };
    const truNham = ([t, b]) => () => {
      const V = dia(t, b), s = stage(L(`${t} − ${b} = ?`), V.w), go = async () => { while (V.hole()) { G.sfx('pop'); roll(lastIn(V), V.hole()); await c.nap(380); } }; s.classList.add('QM-up');
      return c.choice({ key: `tru-nham-${t}-${b}`, label: `Nhẩm ${t} − ${b}`, scene: s, options: so([t - b, ...truBad(t, b)]), ask: () => c.say([minus(t), q(b)]), explain: async o => { await c.say([P.chose, N[o.x]]); await c.say(P.from); await go(); await canhTru(V); }, brief: () => c.say(add(10 - b, t - 10)), after: async () => { await go(); await loiTru(t, b, V); } });
    };
    // ba rổ: tìm hai rổ tròn mười trước
    const baRo = ([x, y], d) => {
      const n = any([x, y, d], 3), s = 10 + d; let t, R, on = [];
      const sync = () => { const fill = on.flatMap(r => r.E); let i = 0; R.forEach(r => { r.el.classList.toggle('on', on.includes(r)); }); R.forEach(r => r.E.forEach(e => { if (!fill.includes(e) && e.parentNode !== r.box) roll(e, r.box); })); fill.forEach(e => { if (i++ < 10 && e.closest('.QM-b')) roll(e, t.free()); }); };
      const two = () => R.filter(r => r.n !== d);
      return lam({
        key: `ba-ro-${n.join('-')}`, label: n.join(' + '), cls: 'QM-s', ans: s, bad: near(s, [s - 1, s + 1, 10]), q1: P.pair, q2: P.three,
        setup(host, api, done, live, hold) {
          t = tray(0); const w = G.el('div', 'QM-w'); w.style.gap = '16px';
          R = n.map((k, i) => { const el = G.el('button', 'QM-b', `<div></div><b>${k}</b>`), box = el.firstChild, r = { n: k, el, box, E: eggs(box, k, i % 2 ? B : W) }; if (i) w.append(G.el('span', 'QM-plus', '+')); w.append(el);
            api.on(el, async () => { if (!live()) return; if (on.includes(r)) { on = on.filter(z => z !== r); sync(); return; } on.push(r); sync(); if (on.length < 2) return; if (on[0].n + on[1].n === 10) return done(); await hold(P.notTen); on = []; sync(); }); return r; });
          host.append(w, t.t);
        },
        shut: () => t.t.classList.add('full'),
        async go(fast) { if (on.length === 2 && !t.free()) return; for (const r of two()) { if (!on.includes(r)) on.push(r); sync(); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
        explain: async () => { await c.lit(t.t, P.tray); await c.lit(R.find(r => r.n === d).el, P.on); }, brief: () => c.say(more(d)), after: async () => { await c.lit(t.t, ten(Math.max(x, y))); await c.lit(R.find(r => r.n === d).el, more(d)); },
      });
    };
    // gần gấp đôi: hai hàng bằng nhau rồi thêm hoặc bớt một quả
    const doi = ([a, b]) => () => {
      const d = b - a, s = a + b, f = G.el('div', 'QM-r', '<div></div><div></div>'), eq = L(`${a} + ${a} = ${2 * a}`), [h, k] = f.children; eggs(h, a, W); eggs(k, a, B); let moved = false;
      return c.choice({
        key: `gan-doi-${a}-${b}`, label: `${a} + ${a} = ${2 * a}, vậy ${a} + ${b}`, scene: stage(eq, f), options: so([s, 2 * a, s + d]),
        ask: async () => { if (!moved) { await c.say(add(a, a)); moved = true; G.sfx('pop'); if (d > 0) { const e = egg(B); eq.append(e); roll(e, k); } else k.lastChild.remove(); await c.say(d > 0 ? P.plus1 : P.minus1); eq.innerHTML = `${a} + ${b} = ?`; } await c.say([plus(a), q(b)]); },
        explain: async o => { await c.say([P.chose, N[o.x]]); await c.say([P.dbl, ...add(a, a)]); await c.say(d > 0 ? P.up : P.down); }, brief: () => c.say(add(a, b)), after: () => c.say([...add(a, a), d > 0 ? P.up : P.down, ...add(a, b)]),
      });
    };
    // ba bước, một bước sai; sai ở bước nào thì cũng chỉ có một chỗ lệch
    const buoc = ([a, b], w) => () => {
      const tr = a > 10, r = tr ? a - 10 : a + b - 10, m = tr ? 10 - b : 10, e = one([-1, 1]), up = x => x + e > 0 ? x + e : x + 1;
      const S = bad => [tr ? tranh(10, 0, bad ? up(r) : r) : tranh(a, 0, bad ? up(b) : b), tr ? tranh(bad ? up(m) : m, 0, r) : tranh(a, 10 - a, bad ? up(r) : r), `${m} + ${r} = ${m + r + (bad ? e : 0)}`], good = S(false), wrong = S(true);
      const row = G.el('div', 'QM-st'), T = good.map((h, i) => { const el = G.el('button', '', `<u>${i + 1}</u>` + (i === w ? wrong[i] : h)); row.append(el); return { el, i, ok: i === w }; });
      return c.tap({
        key: `buoc-sai-${a}-${b}-${w + 1}`, label: `Tìm bước sai: ${a} ${tr ? '−' : '+'} ${b}`, scene: stage(L(`${a} ${tr ? '−' : '+'} ${b} = ?`), row), targets: T,
        ask: () => c.say([tr ? minus(a) : plus(a), q(b), P.bug, P.bugQ]), explain: t => c.lit(t.el, [P.s1, tr ? P.s2t : P.s2, P.s3][t.i]), brief: t => c.lit(t.el, P.fine), reask: P.bugQ,
        found: async t => { await c.lit(t.el, P['b' + (w + 1)]); t.el.innerHTML = `<u>${w + 1}</u>` + good[w]; G.sfx('pop'); await c.nap(300); }, after: async () => { if (tr) await c.say([less(b), ...sub(a, b)]); else await c.say([ten(a), more(r), ...add(a, b)]); },
      });
    };

    if (lv === 1) { const [p, s] = any(DAY, 2), [m, n] = any(MUOI, 2); return [day(p), gop(one(GOP)), muoi(m), vua(s), muoi(n)]; }
    if (lv === 2) { const s = any(CONG, 5); return [cong(s[0]), nham(s[1]), cong(s[2]), xep, cong(s[3]), nham(s[4])]; }
    const s = any(TRU, 3), pr = one(CAP10), [w1, w2] = any([0, 1, 2], 2);
    return [tru(s[0]), baRo(pr, one([2, 3, 4, 5, 6].filter(x => !pr.includes(x)))), buoc(one(CONG), w1), doi(one(DOI)), truNham(s[1]), buoc(s[2], w2)];
  }

  G.Q.add({
    id: 'quamuoi', fresh: true, area: 'toan', skill: 'toan.quamuoi', trains: ['toan.cong', 'toan.tru', 'so.tach'],
    title: 'Khay Trứng Mười Ô', icon: '🥚', who: '🐔',
    story: h => `${h} ơi, trứng lăn khắp sân rồi!`,
    goals: ['Mình xếp trứng cho đầy khay nhé.', 'Đầy khay trước, rồi mình cộng tiếp nhé.', 'Thử thách khó đây! Mình tính qua mười nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => {
      const out = new Set(Object.values(P)), put = (...l) => l.flat().forEach(x => out.add(x)), sum = (a, b) => put(plus(a), q(b), add(a, b));
      DAY.forEach(a => put(ten(a))); GOP.forEach(p => sum(...p)); MUOI.forEach(r => put(plus(10), q(r), more(r)));
      CONG.forEach(([a, b]) => { sum(a, b); put(ten(a), more(a + b - 10)); }); [...DUOI, ...TREN].forEach(([a, b]) => put(plus(a), N[b]));
      TRU.forEach(([t, b]) => put(minus(t), q(b), less(b), sub(t, b), add(10 - b, t - 10))); DOI.forEach(([a, b]) => { sum(a, b); put(add(a, a)); }); CAP10.forEach(([a]) => put(ten(a)));
      for (let n = 1; n <= 18; n++) out.add(N[n]);
      return [...out];
    },
  });
})();


// ===== Nhiệm vụ "Quán Trà Nhớ Giỏi" (quannho) — nghe khách gọi món, nắp đậy lại, nhớ rồi bưng ra; đúng thứ tự, đổi ý, nhớ ngược =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', L = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

  // ---- món: hình trong khung 100x100
  const I = {
    tra: ['trà nóng', `<path d="M76 50q20 -2 18 14t-24 14" fill="none" ${L} stroke-width="7"/><path d="M14 44H78q0 40 -20 42H34Q14 84 14 44z" fill="#5fc6a4" ${L}/><ellipse cx="46" cy="44" rx="32" ry="8" fill="#c97a2e" ${L}/><ellipse cx="46" cy="90" rx="36" ry="6" fill="#fff" ${L}/><path d="M34 28q-7 -8 0 -16M50 28q-7 -8 0 -16M65 28q-7 -8 0 -16" fill="none" stroke="#9aa7b8" stroke-width="5" stroke-linecap="round"/>`],
    sua: ['chai sữa', `<path d="M24 38L36 16H64L76 38V92H24z" fill="#fff" ${L}/><path d="M24 38H76" ${L}/><rect x="34" y="6" width="32" height="12" rx="3" fill="#5c9bff" ${L}/><path d="M26 62q12 -10 24 0t24 0V90H26z" fill="#8fc1ff"/><path d="M24 38V92H76V38" fill="none" ${L}/>`],
    cam: ['nước cam', `<path d="M58 40L70 6" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M58 40L70 6" stroke="#ff7f8f" stroke-width="4" stroke-linecap="round"/><path d="M24 26H74L67 94H31z" fill="#eafaff" ${L}/><path d="M26.500 42H71.500L66 92H32z" fill="#ff9f1f"/><path d="M24 26H74L67 94H31z" fill="none" ${L}/><circle cx="24" cy="28" r="16" fill="#ffb347" ${L}/><path d="M24 17v22M13 28h22M16 20l16 16M32 20l-16 16" stroke="#fff3d6" stroke-width="3"/>`],
    dua: ['quả dừa', `<path d="M62 30L78 6" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M62 30L78 6" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="58" r="36" fill="#58b85f" ${L}/><ellipse cx="50" cy="32" rx="25" ry="10" fill="#fff" ${L}/><ellipse cx="50" cy="33" rx="15" ry="5" fill="#cfeef7"/><path d="M26 60q2 18 14 24" fill="none" stroke="#8fe08a" stroke-width="6" stroke-linecap="round"/>`],
    quy: ['bánh quy', `<circle cx="50" cy="52" r="39" fill="#e0a458" ${L}/><circle cx="50" cy="52" r="31" fill="#edbb74"/>${[[36, 36], [62, 34], [50, 54], [30, 60], [70, 58], [46, 74], [64, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#6b3d22"/>`).join('')}`],
    bao: ['bánh bao', `<path d="M8 78q0 -48 42 -56q42 8 42 56q0 10 -42 10T8 78z" fill="#fff" ${L}/><path d="M50 22q-3 16 -20 24M50 22q3 16 20 24M50 22v26M50 22q-12 8 -28 12M50 22q12 8 28 12" fill="none" stroke="#c9b8a8" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="21" r="6" fill="#ff7f8f" ${L}/>`],
    mi: ['bánh mì', `<g transform="rotate(-24 50 52)"><ellipse cx="50" cy="52" rx="46" ry="23" fill="#e09a45" ${L}/><path d="M22 40q8 8 4 20M42 33q9 10 4 26M62 33q9 10 4 26M80 40q5 8 0 18" fill="none" stroke="#ffe2ad" stroke-width="7" stroke-linecap="round"/></g>`],
    kem: ['que kem', `<rect x="43" y="66" width="14" height="30" rx="7" fill="#e6b06b" ${L}/><path d="M24 74V34a26 28 0 0 1 52 0V74z" fill="#ff9fc4" ${L}/><path d="M26 34a24 26 0 0 1 48 0v8q-8 10 -16 0q-8 10 -16 0q-8 10 -16 0z" fill="#8a4b2f"/><path d="M24 74V34a26 28 0 0 1 52 0V74z" fill="none" ${L}/>`],
    chuoi: ['quả chuối', `<path d="M22 12q-6 58 58 70q14 0 12 -8q-46 -14 -56 -62z" fill="#ffd93b" ${L}/><path d="M20 6h16v10H22z" fill="#7a5a2c" ${L}/><path d="M30 26q8 36 46 50" fill="none" stroke="#e0a91c" stroke-width="4" stroke-linecap="round"/>`],
    tao: ['quả táo', `<path d="M50 32q-32 -14 -38 16q0 34 26 44q12 -4 24 0q26 -10 26 -44q-6 -30 -38 -16z" fill="#8ed14b" ${L}/><path d="M50 32q0 -14 8 -22" fill="none" ${L} stroke-width="6"/><path d="M56 20q14 -14 26 -6q-10 14 -26 6z" fill="#3f9a48" ${L} stroke-width="3"/><path d="M24 50q0 -10 8 -12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
    hau: ['miếng dưa hấu', `<path d="M4 34H96q-4 52 -46 54T4 34z" fill="#3f9a48" ${L}/><path d="M12 34H88q-4 42 -38 44T12 34z" fill="#d8f5b8"/><path d="M18 34H82q-4 34 -32 36T18 34z" fill="#ff5a66"/>${[[34, 44], [50, 48], [66, 44], [42, 58], [58, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${K}"/>`).join('')}<path d="M4 34H96" ${L}/>`],
    dau: ['quả dâu', `<path d="M50 94q-40 -28 -38 -54q8 -18 38 -12q30 -6 38 12q2 26 -38 54z" fill="#f0404c" ${L}/>${[[32, 46], [50, 44], [68, 46], [40, 60], [60, 60], [50, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.500" ry="4" fill="#ffe27a"/>`).join('')}<path d="M50 12l6 12 18 -4 -10 14H36L26 20l18 4z" fill="#4fb558" ${L} stroke-width="3"/>`],
  };
  const nm = k => I[k][0] + '.', svg = k => pic(I[k][1]);
  const LID = `<svg viewBox="0 0 100 100"><path d="M8 82a42 50 0 0 1 84 0z" fill="#d5deea" ${L}/><path d="M22 72q2 -24 20 -30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="24" r="8" fill="#ffc53a" ${L}/><rect x="2" y="80" width="96" height="11" rx="5" fill="#aebccf" ${L}/></svg>`;

  // ---- khách: đầu và vai, khung 160x150; có hai nét mặt (chờ, vui)
  const two = f => f(-1) + f(1);
  const C = {
    tho: ['Bạn Thỏ gọi món:', '#fff4ee', '#ff8fb0', f => two(d => `<ellipse cx="${80 + d * 20}" cy="26" rx="13" ry="30" fill="${f}" ${L}/><ellipse cx="${80 + d * 20}" cy="28" rx="5" ry="20" fill="#ffb3c4"/>`)],
    gau: ['Bạn Gấu gọi món:', '#c08552', '#5c9bff', f => two(d => `<circle cx="${80 + d * 36}" cy="42" r="15" fill="${f}" ${L}/><circle cx="${80 + d * 36}" cy="42" r="7" fill="#f3c79b"/>`)],
    meo: ['Bạn Mèo gọi món:', '#ffb24d', '#7ed957', f => two(d => `<path d="M${80 + d * 44} 66L${80 + d * 42} 18L${80 + d * 10} 40z" fill="${f}" ${L}/><path d="M${80 + d * 37} 48L${80 + d * 36} 30L${80 + d * 22} 40z" fill="#ffd9b0"/>`)],
    voi: ['Bạn Voi gọi món:', '#a3bbe0', '#ffd23f', f => two(d => `<ellipse cx="${80 + d * 50}" cy="70" rx="24" ry="30" fill="${f}" ${L}/><ellipse cx="${80 + d * 53}" cy="72" rx="13" ry="19" fill="#ffc9d6"/>`)],
    khi: ['Bạn Khỉ gọi món:', '#a86b42', '#ff7a4d', f => two(d => `<circle cx="${80 + d * 44}" cy="72" r="16" fill="${f}" ${L}/><circle cx="${80 + d * 44}" cy="72" r="8" fill="#ffdcb8"/>`)],
  };
  const guest = k => {
    const [, f, shirt, ear] = C[k];
    return `<svg viewBox="0 0 160 150"><path d="M26 150q2 -40 54 -40t54 40z" fill="${shirt}" ${L}/>${ear(f)}<ellipse cx="80" cy="74" rx="44" ry="42" fill="${f}" ${L}/>${k === 'khi' ? '<path d="M80 52q-14 -14 -28 2q-12 22 4 40q24 20 48 0q16 -18 4 -40q-14 -16 -28 -2z" fill="#ffdcb8"/>' : ''}${k === 'meo' ? `<path d="M80 34v14M68 36l3 12M92 36l-3 12" stroke="#d9822b" stroke-width="6" stroke-linecap="round"/>${two(d => `<path d="M${80 + d * 32} 80l${d * 24} -5M${80 + d * 32} 90l${d * 24} 3" ${L} stroke-width="3"/>`)}` : ''}${two(d => `<circle cx="${80 + d * 30}" cy="86" r="7" fill="#ff8fa3" opacity=".65"/>`)}<g class="w">${two(d => `<circle cx="${80 + d * 17}" cy="68" r="6" fill="${K}"/><circle cx="${82 + d * 17}" cy="66" r="2" fill="#fff"/>`)}${k === 'voi' ? '' : `<path d="M70 94q10 8 20 0" fill="none" ${L}/>`}</g><g class="j">${two(d => `<path d="M${72 + d * 17} 70q8 -11 16 0" fill="none" ${L} stroke-width="5"/>`)}${k === 'voi' ? '' : `<path d="M64 90q16 24 32 0z" fill="#b8324a" ${L}/>`}</g>${k === 'voi' ? `<path d="M80 80q-2 34 24 34" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M80 80q-2 34 24 34" fill="none" stroke="${f}" stroke-width="16" stroke-linecap="round"/>` : `<ellipse cx="80" cy="82" rx="7" ry="5" fill="${k === 'tho' ? '#ff8fa3' : K}"/>`}</svg>`;
  };

  const P = {
    think: 'Con nói thầm lại trong đầu nhé.', serve: 'Con lấy đúng món khách gọi, đặt lên khay nhé.', order: 'Con đặt lên khay theo đúng thứ tự khách gọi nhé.',
    rev: 'Bạn Khỉ thích chơi ngược. Món gọi cuối thì mang ra trước nhé!', revGo: 'Con đặt từ món cuối, ngược về món đầu nhé.', pairs: 'Con chạm vào món, rồi chạm khay của đúng bạn gọi món ấy.',
    chg: 'À, mình đổi ý! Mình không lấy món này nữa:', to: 'Mình đổi sang món này:', again: 'Con nghe lại này.', took: 'Con đã lấy:',
    extra: 'Khách không gọi món này.', old: 'Khách đổi ý rồi, không lấy món này nữa.', other: 'Món này là của bạn kia.', short: 'Khay còn thiếu món.', late: 'Món này khách gọi sau, nên chưa đến lượt.', early: 'Món này khách gọi trước, nên mang ra sau.', called: 'Khách có gọi món này.',
    tip: 'Mẹo nhỏ: nghe xong, con nói thầm lại từng món.', tipOrd: 'Mẹo nhỏ: con nói thầm từng món, theo đúng thứ tự.', tipRev: 'Mẹo nhỏ: con nói thầm từ đầu, rồi lấy từ cuối.', tipTwo: 'Mẹo nhỏ: con nhớ hai món một, thành từng đôi.', tipChg: 'Mẹo nhỏ: con quên món cũ đi, rồi nói thầm món mới.',
    miss: 'Khay mới có một món. Còn thiếu món nào?', onTray: 'Đây là món khách gọi mà khay còn thiếu.', sort: 'Khách có gọi thì con cho vào khay. Không gọi thì cất đi.',
    q0: 'Món nào khách gọi đầu tiên?', q1: 'Món nào khách gọi ở giữa?', q2: 'Món nào khách gọi cuối cùng?', a0: 'Món này khách gọi đầu tiên.', a1: 'Món này khách gọi ở giữa.', a2: 'Món này khách gọi cuối cùng.',
    spot: 'Khay này có một món bưng nhầm. Con chạm vào món đó nhé.', fix: 'Món đúng phải là:', y1: 'Đúng món khách gọi rồi! Con nhớ giỏi quá!', y2: 'Khách vui lắm. Cảm ơn con nhé!', y3: 'Gọi cuối mà mang ra trước. Con nhớ ngược giỏi quá!', y4: 'Đúng thứ tự khách gọi rồi!',
    end: 'Khách nào cũng no và vui. Trí nhớ của con giỏi thật!',
  };

  const CSS = `
.q_quannho3 .K3-ear{bottom:auto;top:262px}
.q_quannho3 .K3-card.pic .K3-p{width:180px;height:180px}
.q_quannho3 .Q-item .K3-p{width:150px;height:150px}
.QN-hear .K3-cards,.QN-hear .Q-item,.QN-hear .QN-w svg,.QN-hear span.QN-i svg{visibility:hidden}
.QN-bar{display:flex;align-items:center;gap:6px}
.QN-cu{width:196px;height:184px;flex:none;transition:transform .3s}
.QN-cu svg{width:100%;height:100%;overflow:visible}
.QN-cu .j,.QN-cu.joy .w{display:none}.QN-cu.joy .j{display:inline}
.QN-cu.joy{animation:QN-hop .5s ease-in-out infinite alternate}
@keyframes QN-hop{to{transform:translateY(-12px)}}
.QN-cu.up{transform:rotate(180deg)}.QN-cu.up.joy{animation:QN-sw .6s ease-in-out infinite alternate}
@keyframes QN-sw{from{transform:rotate(172deg)}to{transform:rotate(188deg)}}
.QN-bub{position:relative;display:flex;gap:6px;background:#fff;border:6px solid ${K};border-radius:34px;padding:12px 16px}
.QN-bub::before{content:"";position:absolute;left:-19px;top:50%;width:26px;height:26px;margin-top:-16px;background:#fff;border:solid ${K};border-width:0 0 6px 6px;transform:rotate(45deg)}
.QN-d{position:relative;width:112px;height:112px;border-radius:20px}
.QN-d svg{position:absolute;inset:6px;width:100px;height:100px;overflow:visible}
.QN-d>i svg{opacity:0;transition:opacity .2s}.QN-d.open>i svg{opacity:1}
.QN-d>b{position:absolute;inset:0;transition:transform .35s,opacity .35s}
.QN-d.open>b{transform:translateY(-70px) rotate(-16deg);opacity:0}
.QN-d.now{background:#ffe680}
.QN-d.no::after{content:"✖";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:104px;line-height:1;color:#e2203a;-webkit-text-stroke:3px #fff}
.QN-tray{display:flex;gap:12px;background:#c98a5a;border:6px solid ${K};border-radius:44px;padding:11px 34px;box-shadow:inset 0 0 0 6px #e3ae7b,0 9px 0 ${K}}
.QN-sl{position:relative;width:112px;height:112px;border-radius:50%;background:#fff;border:5px solid ${K};box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:background .2s}
.QN-sl.over,.QN-sl.ask{background:#fff1a8}
.QN-sl>em{position:absolute;left:-8px;top:-12px;width:42px;height:42px;border-radius:50%;background:#ffd23f;border:4px solid ${K};box-sizing:border-box;font:900 26px/34px Nunito,Arial,sans-serif;text-align:center;z-index:3;pointer-events:none}
.QN-i{position:relative;width:100px;height:104px;background:none;border:0;padding:6px;border-radius:24px;z-index:2;flex:none}
.QN-i svg{width:100%;height:100%;display:block;overflow:visible}
.QN-sl .QN-i{width:98px;height:98px}
.QN-i.sel{background:#ffe680;outline:6px solid #ff9f1f}
.QN-kv{position:relative;display:flex;gap:3px;padding:8px 10px 10px;background:#ffe9c7;border:6px solid ${K};border-bottom:22px solid #a9643a;border-radius:20px}
.QN-kv::after{content:"";position:absolute;inset:0;border-radius:12px;background:repeating-linear-gradient(90deg,#ff7a9c 0 34px,#ffd9e2 34px 68px);transform-origin:top;transform:scaleY(0);transition:transform .35s;z-index:4;pointer-events:none}
.QN-hear .QN-kv::after{transform:none}
.QN-ce{width:100px;height:104px;flex:none}
.QN-two{display:flex;gap:18px;margin-right:104px}
.QN-col{display:flex;flex-direction:column;align-items:center;gap:14px}
.QN-two .QN-cu{width:128px;height:124px}.QN-two .QN-bub{padding:8px 10px}
.QN-two .QN-d{width:92px;height:92px}.QN-two .QN-d svg{width:80px;height:80px}
.QN-two .QN-tray{padding:11px 26px}
.QN-w{width:124px;height:124px;border-radius:50%;background:#fff;border:5px solid ${K};padding:12px;box-sizing:border-box}
.QN-w svg{width:100%;height:100%;display:block;overflow:visible}
.QN-end{margin:auto;display:flex;gap:4px;align-items:flex-end}.QN-end .QN-cu{width:160px;height:150px}
`;
  const lamp = (x, h, f) => `<path d="M${x} 0V${h}" stroke="${K}" stroke-width="4"/><rect x="${x - 16}" y="${h - 4}" width="32" height="9" rx="3" fill="#ffd23f" stroke="${K}" stroke-width="4"/><ellipse cx="${x}" cy="${h + 38}" rx="38" ry="34" fill="${f}" stroke="${K}" stroke-width="4"/><path d="M${x - 14} ${h + 7}q-14 31 0 62M${x + 14} ${h + 7}q14 31 0 62" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M${x} ${h + 72}v22" stroke="#ffd23f" stroke-width="6"/>`;
  const pot = (x, y, f) => `<path d="M${x + 26} ${y - 26}q22 -8 24 -24" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M${x + 26} ${y - 26}q22 -8 24 -24" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 24} ${y - 42}q-28 6 -4 30" fill="none" stroke="${K}" stroke-width="7"/><ellipse cx="${x}" cy="${y - 26}" rx="32" ry="26" fill="${f}" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${y - 55}" r="6" fill="#ffd23f" stroke="${K}" stroke-width="4"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe8d4"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 0h40v620h-40z" fill="#cdf0df"/>`).join('')}<path d="M0 0h1280v52H0z" fill="#2f9e7c"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 46h80v22a40 34 0 0 1-80 0z" fill="${i % 2 ? '#fff' : '#3fbf97'}" stroke="${K}" stroke-width="4"/>`).join('')}${lamp(196, 100, '#ff7a5c')}${lamp(1140, 330, '#ff7a5c')}<rect x="20" y="430" width="196" height="16" fill="#a9643a" stroke="${K}" stroke-width="4"/>${pot(74, 430, '#ff9fb5')}${pot(166, 430, '#8fc1ff')}<path d="M0 600h1280v200H0z" fill="#c98a5a"/><path d="M0 584h1280v26H0z" fill="#e3ae7b" stroke="${K}" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 160} 612v188" stroke="#a9643a" stroke-width="5"/>`).join('')}<path d="M1118 584v-60h84v60z" fill="#ff9fb5" stroke="${K}" stroke-width="4"/><path d="M1160 524q-6 -50 -40 -56M1160 524q0 -60 10 -84M1160 524q12 -46 44 -48" fill="none" stroke="#3f9a48" stroke-width="12" stroke-linecap="round"/></svg>`;

  function rounds(c, lv) {
    let last = [], folk = G.shuffle(['tho', 'gau', 'meo', 'voi', ...(lv === 3 ? [] : ['khi'])]), seat = 0;
    const next = () => folk[seat++ % folk.length];
    // n món cho một câu: tránh món vừa gọi; mức 1 không có hai loại bánh cùng lúc cho dễ phân biệt
    const deal = (n, main) => {
      const all = G.shuffle(Object.keys(I)).sort((a, b) => last.includes(a) - last.includes(b)), out = [];
      for (const k of all) if (out.length < n && !(lv === 1 && /^bánh/.test(nm(k)) && out.some(o => /^bánh/.test(nm(o))))) out.push(k);
      last = out.slice(0, main); return out;
    };
    // khách và bong bóng có nắp đậy. ch = [vị trí, món mới] nếu khách đổi ý
    const order = (who, list, ch, flip) => {
      const el = G.el('div', 'QN-bar'), cu = G.el('div', 'QN-cu' + (flip ? ' up' : ''), guest(who)), bub = G.el('div', 'QN-bub'); el.append(cu, bub);
      const D = list.map(() => { const d = G.el('div', 'QN-d', `<i></i><b>${LID}</b>`); bub.appendChild(d); return d; });
      const fin = list.map((k, i) => ch && ch[0] === i ? ch[1] : k), put = l => D.forEach((d, i) => { d.firstChild.innerHTML = svg(l[i]); });
      const open = on => D.forEach(d => d.classList.toggle('open', on));
      const one = async (i, k) => { D[i].classList.add('open', 'now'); G.sfx('pop'); await c.say(nm(k)); await c.nap(250); D[i].classList.remove('now'); };
      put(fin);
      return {
        el, cu, D, fin, who, open, one,
        joy: () => { open(true); cu.classList.add('joy'); },
        async hear() {
          open(false); await c.nap(250); put(list); await c.say(C[who][0]);
          for (let i = 0; i < list.length; i++) await one(i, list[i]);
          await c.nap(700); open(false); G.sfx('tap'); await c.nap(350);
          if (ch) { const d = D[ch[0]]; await c.say(P.chg); d.classList.add('no'); await one(ch[0], list[ch[0]]); await c.nap(400); d.classList.remove('no', 'open'); await c.nap(350); put(fin); await c.say(P.to); await one(ch[0], fin[ch[0]]); await c.nap(600); open(false); await c.nap(350); }
        },
        tell: () => c.say([C[who][0], ...list.map(nm), ...(ch ? [P.chg, nm(list[ch[0]]), P.to, nm(ch[1])] : [])]),   // nghe lại: chỉ có tiếng, không mở nắp
      };
    };
    const hear = async (os, tip) => { c.root.classList.add('QN-hear'); for (const o of os) await o.hear(); if (tip) await c.say(tip); await c.nap(tip === P.think ? 1300 : 200); c.root.classList.remove('QN-hear'); await c.nap(350); };
    const stack = (...els) => { const s = G.el('div', 'Q-stack'); s.append(...els); return s; };
    const listen = (os, ask, pre) => async replay => { if (replay) { await c.say(P.again); for (const o of os) await o.tell(); } else { if (pre) await c.say(pre); await hear(os, P.think); } await c.say(ask); };

    // ---- bưng món: o = { n, shelf, mode: '' | 'order' | 'rev', ch: đổi ý, two: hai khách }
    const serve = o => () => {
      const m = o.mode || '', cnt = o.two ? 2 * o.n : o.n, ks = deal(o.shelf, cnt + (o.ch ? 1 : 0)), who = m === 'rev' ? ['khi'] : o.two ? [next(), next()] : [next()];
      const os = who.map((w, g) => order(w, ks.slice(g * o.n, (g + 1) * o.n), o.ch && [G.shuffle([...Array(o.n).keys()])[0], ks[cnt]], m === 'rev'));
      const goal = os.map(x => m === 'rev' ? [...x.fin].reverse() : x.fin), gone = o.ch ? ks.slice(0, cnt).find(k => !os[0].fin.includes(k)) : null;
      const tip = m === 'rev' ? P.tipRev : m ? P.tipOrd : o.ch ? P.tipChg : cnt > 3 ? P.tipTwo : P.tip;
      let items, cells, slots, kv, sel = null;
      const within = s => s.querySelector('.QN-i'), free = g => slots.find(s => (g == null || s._g === g) && !within(s));
      const mark = b => { items.forEach(x => x.classList.toggle('sel', x === b)); sel = b; };
      const home = b => { b._c.appendChild(b); }, put = (b, s) => { const was = b.parentNode, old = within(s); if (old === b) return; if (old) was._g == null ? home(old) : was.appendChild(old); s.appendChild(b); };
      const move = (b, s) => { put(b, s); mark(null); };
      const reset = () => { mark(null); const cs = G.shuffle(cells); items.forEach((b, i) => { b._c = cs[i]; home(b); }); };
      const btn = k => items.find(b => b._k === k), fill = () => goal.forEach((g, i) => g.forEach((k, j) => put(btn(k), slots.filter(s => s._g === i)[j])));
      return c.make({
        key: `${m === 'rev' ? 'nguoc' : m ? 'thu-tu' : o.two ? 'hai-khach' : o.ch ? 'doi-y' : 'nho'}-${cnt}`, skill: o.ch || o.two ? 'kn.nghe' : 'kn.nho',
        label: m === 'rev' ? `Nhớ ngược ${cnt} món` : m ? `Nhớ ${cnt} món đúng thứ tự` : o.two ? `Hai khách, mỗi khách ${o.n} món` : o.ch ? `${cnt} món, khách đổi ý một món` : `Nhớ ${cnt} món`,
        build(host, api) {
          slots = [];
          const trays = os.map((x, g) => { const t = G.el('div', 'QN-tray'); for (let i = 0; i < o.n; i++) { const s = G.el('div', 'QN-sl', m ? `<em>${i + 1}</em>` : ''); s._g = g; t.appendChild(s); slots.push(s); } return t; });
          kv = G.el('div', 'QN-kv'); cells = ks.map(() => { const e = G.el('div', 'QN-ce'); kv.appendChild(e); return e; });
          if (o.two) { const row = G.el('div', 'QN-two'); os.forEach((x, g) => { const col = G.el('div', 'QN-col'); col.append(x.el, trays[g]); row.appendChild(col); api.on(col, () => { if (!sel) return; const s = free(g); if (s) move(sel, s); }); }); host.append(row, kv); } else host.append(os[0].el, trays[0], kv);
          items = ks.map(k => {
            const b = G.el('button', 'QN-i', svg(k)); b._k = k; b.setAttribute('aria-label', nm(k));
            return api.drag(b, {
              targets: () => [...slots, kv], drop: t => { if (t) { if (t === kv) { home(b); mark(null); } else move(b, t); } },
              tap: () => { const on = b.parentNode._g != null; if (on && sel) return; if (on) home(b); else if (o.two) mark(sel === b ? null : b); else { const s = free(); if (s) put(b, s); } },
            });
          });
          reset();
        },
        ready: () => slots.some(within),
        check() {
          const got = slots.map(s => ({ s, b: within(s), g: s._g })).filter(x => x.b), all = goal.flat();
          const bad = got.find(x => !all.includes(x.b._k)); if (bad) return { t: bad.b._k === gone ? 'old' : 'extra', el: bad.b };
          const oth = got.find(x => !goal[x.g].includes(x.b._k)); if (oth) return { t: 'other', el: oth.b };
          if (m) { let i = 0; for (; i < slots.length; i++) { const b = within(slots[i]); if (b && b._k !== goal[0][i]) return { t: m === 'rev' ? 'early' : 'late', el: b }; if (!b) break; } }
          return got.length < all.length ? { t: 'short', el: slots.filter(s => !within(s)) } : true;
        },
        reset,
        async solve(fast) {
          if (fast) return fill();
          for (let g = 0; g < os.length; g++) { os[g].open(true); for (let i = 0; i < goal[g].length; i++) { const k = goal[g][i], d = os[g].D[m === 'rev' ? o.n - 1 - i : i]; d.classList.add('now'); put(btn(k), slots.filter(s => s._g === g)[i]); G.sfx('pop'); await c.say(nm(k)); await c.nap(200); d.classList.remove('now'); } }
        },
        wrong() { fill(); if (o.two) { const a = within(slots[0]), z = slots[slots.length - 1]; put(a, z); } else if (m && Math.random() < .6) put(within(slots[0]), slots[o.n - 1]); else { const s = slots[o.ch ? goal[0].indexOf(os[0].fin.find(k => k === ks[cnt])) : 0]; put(btn(gone || ks[ks.length - 1]), s); } },
        ask: listen(os, o.two ? P.pairs : m === 'rev' ? P.revGo : m ? P.order : P.serve, m === 'rev' && P.rev),
        explain: async r => { const el = [].concat(r.el); if (r.t === 'short') { el.forEach(e => e.classList.add('ask')); await c.say(P.short); el.forEach(e => e.classList.remove('ask')); } else await c.lit(el, [P.took, nm(el[0]._k), P[r.t]]); await hear(os, tip); },
        after: async () => { os.forEach(x => x.joy()); await c.say(m === 'rev' ? P.y3 : m ? P.y4 : o.two || o.ch ? P.y2 : P.y1); },
      });
    };

    // ---- khay còn thiếu một món
    const missing = () => {
      const ks = deal(4, 2), x = order(next(), ks.slice(0, 2)), t = Math.random() < .5 ? 0 : 1, tray = G.el('div', 'QN-tray', [0, 1].map(i => `<div class="QN-sl${i === t ? ' ask' : ''}">${i === t ? '<span style="font-size:70px;font-weight:900">?</span>' : `<span class="QN-i">${svg(ks[i])}</span>`}</div>`).join(''));
      return c.choice({
        key: 'thieu-2', label: 'Tìm món còn thiếu trên khay', scene: stack(x.el, tray), options: [ks[t], ks[2], ks[3]].map((k, i) => ({ k, ok: !i, cls: 'pic', html: card(I[k][1]) })),
        ask: listen([x], P.miss), explain: async (o, el) => { await c.lit(el, [P.took, nm(o.k), P.extra]); await hear([x], P.tip); }, brief: o => c.say([nm(o.k), P.extra]),
        after: async () => { tray.children[t].innerHTML = `<span class="QN-i">${svg(ks[t])}</span>`; x.joy(); await c.say([nm(ks[t]), P.onTray]); },
      });
    };
    // ---- món nào có gọi, món nào không
    const sorting = (n, all) => () => {
      const ks = deal(all, n), x = order(next(), ks.slice(0, n)), say = i => c.say([nm(i.k), i.bin ? P.called : P.extra]);
      return c.sort({
        key: 'co-goi-' + n, label: `Nhớ món nào có gọi (${n} món)`, scene: x.el,
        bins: [{ id: 1, html: `<span class="K3-p">${pic(`<ellipse cx="50" cy="66" rx="46" ry="18" fill="#c98a5a" ${L}/><ellipse cx="50" cy="62" rx="34" ry="11" fill="#fff" ${L}/><path d="M34 34l12 12 24 -30" fill="none" stroke="#39a845" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`)}</span>Có gọi` }, { id: 0, html: `<span class="K3-p">${pic(`<path d="M8 12V92M92 12V92M8 48H92M8 86H92" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M8 12V92M92 12V92M8 48H92M8 86H92" fill="none" stroke="#c98a5a" stroke-width="7" stroke-linecap="round"/><path d="M36 14l28 24M64 14L36 38" stroke="#e2403a" stroke-width="10" stroke-linecap="round"/>`)}</span>Không gọi` }],
        items: ks.map((k, i) => ({ k, bin: i < n ? 1 : 0, html: card(I[k][1]) })),
        ask: listen([x], P.sort), show: i => c.say(nm(i.k)), explain: async i => { await say(i); await hear([x], P.tip); }, brief: say,
        placed: async i => { if (i.bin) x.D[x.fin.indexOf(i.k)].classList.add('open'); await c.nap(400); }, after: () => { x.joy(); return c.say(P.y1); },
      });
    };
    // ---- món gọi đầu tiên, ở giữa, cuối cùng
    const which = () => {
      const ks = deal(3, 3), x = order(next(), ks), t = Math.floor(Math.random() * 3);
      return c.choice({
        key: 'vi-tri-' + t, label: ['Món gọi đầu tiên', 'Món gọi ở giữa', 'Món gọi cuối cùng'][t], scene: x.el, options: ks.map((k, i) => ({ k, i, ok: i === t, cls: 'pic', html: card(I[k][1]) })),
        ask: listen([x], P['q' + t]), explain: async (o, el) => { await c.lit(el, [nm(o.k), P['a' + o.i]]); await hear([x], P.tipOrd); }, brief: o => c.say([nm(o.k), P['a' + o.i]]),
        after: async () => { x.joy(); await c.lit(x.D[t], [nm(ks[t]), P['a' + t]]); },
      });
    };
    // ---- khay có một món nhầm (có đổi ý: món nhầm chính là món cũ)
    const spot = (n, chg) => () => {
      const ks = deal(n + 1, n + 1), at = Math.floor(Math.random() * n), x = order(next(), ks.slice(0, n), chg && [at, ks[n]]), bad = chg ? ks[at] : ks[n], good = x.fin[at];
      const tray = G.el('div', 'QN-tray'), T = G.shuffle([...x.fin.filter(k => k !== good), bad]).map(k => { const el = G.el('button', 'QN-w', svg(k)); tray.appendChild(el); return { el, k, ok: k === bad }; });
      const s = stack(x.el, tray); s.style.gap = '60px';
      return c.tap({
        key: chg ? 'nham-doi-y' : 'nham-' + n, skill: 'kn.nghe', label: chg ? 'Tìm món bưng nhầm sau khi khách đổi ý' : `Tìm món bưng nhầm trong ${n} món`, scene: s, targets: T, reshuffle: () => G.shuffle(T).forEach(t => tray.appendChild(t.el)),
        ask: listen([x], P.spot), explain: async t => { await c.lit(t.el, [nm(t.k), P.called]); await hear([x], chg ? P.tipChg : P.tip); }, brief: t => c.say([nm(t.k), P.called]),
        after: async () => { const e = T.find(t => t.ok).el; await c.say([nm(bad), chg ? P.old : P.extra]); e.innerHTML = svg(good); G.sfx('pop'); x.joy(); await c.say([P.fix, nm(good)]); },
      });
    };
    if (lv === 1) return [sorting(2, 4), serve({ n: 2, shelf: 4 }), missing, serve({ n: 1, shelf: 4, two: true }), serve({ n: 2, shelf: 5 })];
    if (lv === 2) return [serve({ n: 3, shelf: 5, mode: 'order' }), spot(3), which, serve({ n: 3, shelf: 6, mode: 'order' }), sorting(3, 5), serve({ n: 3, shelf: 6, mode: 'order' })];
    return [serve({ n: 4, shelf: 7 }), serve({ n: 3, shelf: 6, ch: true }), serve({ n: 2, shelf: 5, mode: 'rev' }), spot(3, true), serve({ n: 2, shelf: 6, two: true }), serve({ n: 3, shelf: 6, mode: 'rev' })];
  }

  G.Q.add({
    id: 'quannho', area: 'kn', skill: 'kn.nho', trains: ['kn.nho', 'kn.nghe'], title: 'Quán Trà Nhớ Giỏi', icon: '🍵', who: '🧑‍🍳',
    story: (h, s) => `${h} ơi, ${s} ơi! Quán đông khách mà mình hay quên món. Nhớ giúp mình với!`,
    goals: ['Mình tập nhớ hai món nhé.', 'Mình tập nhớ ba món đúng thứ tự nhé.', 'Thử thách khó đây! Bốn món, đổi ý, và nhớ ngược nữa.'],
    end: P.end, css: CSS, bg: BG, rounds, finale: () => G.el('div', 'QN-end', Object.keys(C).map(k => `<div class="QN-cu joy">${guest(k)}</div>`).join('')),
    lines: () => [...Object.values(P), ...Object.values(C).map(x => x[0]), ...Object.keys(I).map(nm)],
  });
})();


// ===== Nhiệm vụ "Xưởng Lắp Robot" (raprobot) — nghe lệnh rồi lắp robot, từ một lệnh đến bốn lệnh liền; có lệnh tiếng Anh =====
(function () {
  const X = G.XK, K = X.K, C = X.COL, EN = G.K3.EN, any = (a, n) => G.shuffle(a).slice(0, n);
  // mỗi chỗ lắp: các lựa chọn { v: giá trị, vi: lệnh, en }
  const SL = {
    head: { f: 'head', o: [{ v: 'tron', vi: 'Lắp đầu hình tròn.', en: 'Put on the round head.' }, { v: 'vuong', vi: 'Lắp đầu hình vuông.', en: 'Put on the square head.' }, { v: 'tam', vi: 'Lắp đầu tam giác.', en: 'Put on the triangle head.' }] },
    body: { f: 'body', o: ['do', 'vang', 'duong'].map(v => ({ v, vi: `Lắp thân ${C[v].t}.`, en: `Put on the ${C[v].en} body.` })) },
    eyes: { f: 'eyes', o: [1, 2, 3].map(v => ({ v, vi: `Gắn ${G.NUM[v]} con mắt.`, en: ['', 'Give it one eye.', 'Give it two eyes.', 'Give it three eyes.'][v] })) },
    base: { f: 'base', o: [{ v: 'banh', vi: 'Lắp bánh xe.', en: 'Put on the wheels.' }, { v: 'chan', vi: 'Lắp đôi chân.', en: 'Put on the legs.' }, { v: 'xich', vi: 'Lắp dây xích.', en: 'Put on the tracks.' }] },
    arm: { f: 'arm', o: [{ v: 'kep', vi: 'Gắn tay kẹp.', en: 'Put on the claws.' }, { v: 'tay', vi: 'Gắn tay tròn.', en: 'Put on the round hands.' }] },
  };
  // hình nhỏ của từng món
  const crop = { head: '40 18 120 104', body: '40 112 120 104', eyes: '40 22 120 100', base: '36 186 128 68', arm: '0 96 200 90' };
  const icon = (s, v) => X.robot({ head: s === 'head' || s === 'eyes' ? (s === 'head' ? v : 'vuong') : null, hc: s === 'eyes' ? 'trang' : 'nhat', eyes: s === 'eyes' ? v : 0, body: s === 'body' ? v : s === 'arm' ? 'xam' : null, base: s === 'base' ? v : null, arm: s === 'arm' ? v : null }).replace('0 0 200 260', crop[s]);
  const P = {
    one: 'Con nghe lệnh rồi lắp nhé.', two: 'Có hai lệnh. Con nghe hết nhé.', three: 'Có ba lệnh. Con nghe hết nhé.', four: 'Có bốn lệnh. Con nghe hết nhé.', en: 'Lần này robot nói tiếng Anh.',
    again: 'Con nghe lại lệnh này nhé.', miss: 'Chỗ này chưa lắp.', yes: 'Robot chạy được rồi!', end: 'Cả đội robot xếp hàng cảm ơn con! Con nghe lệnh rất giỏi!',
  };
  const HOW = ['', P.one, P.two, P.three, P.four];

  function rounds(c, lv) {
    // n lệnh; robot có sẵn các chỗ không nhắc tới
    const lap = (n, en, slots) => () => {
      const S = slots || any(Object.keys(SL), n), ord = S.map(s => ({ s, o: any(SL[s].o, 1)[0] })), rows = lv === 3 ? G.shuffle(S) : S;
      let r = {}, bot, B = [], L = [];
      const base = () => { r = { head: 'vuong', hc: 'nhat', eyes: 2, body: 'xam', base: 'banh', ant: 1, arm: null }; S.forEach(s => { r[s] = s === 'eyes' ? 0 : null; }); };
      const show = () => { bot.innerHTML = X.robot(r); B.forEach(b => b.classList.toggle('sel', r[b._s] === b._v)); };
      const read = async i => { L[i].classList.add('on'); await c.say(en ? EN(ord[i].o.en) : ord[i].o.vi); L[i].classList.remove('on'); };
      const all = async () => { for (let i = 0; i < ord.length; i++) { await read(i); if (i < ord.length - 1) await c.nap(350); } };
      const bad = () => ord.findIndex(x => r[x.s] !== x.o.v);
      return c.make({
        key: `lap-${n}${en ? '-en' : ''}`, label: `Nghe ${n} lệnh ${en ? 'tiếng Anh ' : ''}lắp robot`, skill: 'rb.nghe',
        build(host, api) {
          base(); const w = G.el('div', 'RR-w'), l = G.el('div', 'RR-l'), t = G.el('div', 'RR-t'), m = G.el('div', 'RR-m'); bot = G.el('div', 'XK-paper RR-b');
          L = ord.map((_, i) => l.appendChild(G.el('i', '', i + 1))); m.append(l, bot); w.append(m, t); host.appendChild(w);
          rows.forEach(s => { const row = G.el('div', 'RR-r'); SL[s].o.forEach(o => { const b = G.el('button', 'RR-p', icon(s, o.v)); b._s = s; b._v = o.v; b.setAttribute('aria-label', o.vi); B.push(api.on(b, () => { r[s] = r[s] === o.v ? (s === 'eyes' ? 0 : null) : o.v; show(); })); row.appendChild(b); }); t.appendChild(row); });
          show();
        },
        ready: () => S.some(s => r[s]), check: () => bad() < 0 || 'sai-' + bad(), reset: () => show(),
        async solve(fast) { for (let i = 0; i < ord.length; i++) { if (!fast) await read(i); r[ord[i].s] = ord[i].o.v; show(); if (!fast) { G.sfx('pop'); await c.nap(250); } } },
        wrong() { base(); const x = ord[ord.length - 1]; ord.forEach(y => { r[y.s] = y.o.v; }); r[x.s] = SL[x.s].o.find(o => o.v !== x.o.v).v; show(); },
        ask: async again => { if (!again) { if (en) await c.say(P.en); await c.say(HOW[n]); } await all(); },
        explain: async () => { const i = bad(), g = B.filter(b => b._s === ord[i].s); if (!r[ord[i].s]) await c.say(P.miss); await c.say(P.again); g.forEach(b => b.classList.add('RR-hi')); await read(i); r[ord[i].s] = ord[i].s === 'eyes' ? 0 : null; g.forEach(b => b.classList.remove('RR-hi')); },
        brief: async () => { await c.say(P.again); await read(bad()); },
        after: async () => { bot.classList.add('RR-joy'); await c.say(P.yes); },
      });
    };
    // số lệnh tự tăng khi bé đúng ngay, bớt khi sai
    let n = lv === 2 ? 2 : 3; const auto = en => async () => { const ok = await lap(n, en)(); n = Math.max(2, Math.min(lv === 2 ? 3 : 4, n + (ok ? 1 : -1))); return ok; };
    if (lv === 1) { const [a, b, d] = any(['head', 'body', 'eyes', 'base'], 3); return [lap(1, 0, [a]), lap(1, 0, [b]), lap(1, 0, [d]), lap(2), lap(2)]; }
    if (lv === 2) return [auto(), auto(), lap(1, 1), auto(), lap(2, 1), auto()];
    return [auto(), auto(), lap(2, 1), auto(), auto(1), auto()];
  }
  G.Q.add({
    id: 'raprobot', kid: 'bum', area: 'rb', skill: 'rb.nghe', trains: ['kn.nghe'],
    title: 'Xưởng Lắp Robot', icon: '🦾', who: '👨‍🔧',
    story: h => `${h} ơi, xưởng robot cần một thợ lắp thật giỏi!`,
    goals: ['Mình nghe một lệnh, lắp một món nhé.', 'Mình nghe hai lệnh liền nhé.', 'Thử thách đây! Con nhớ thật nhiều lệnh nhé.'],
    end: P.end, bg: X.BG.robot, rounds,
    css: X.CSS + `
.RR-w{display:flex;align-items:center;gap:34px}
.RR-m{display:flex;flex-direction:column;align-items:center;gap:14px}
.RR-l{display:flex;gap:12px}.RR-l i{font-style:normal;width:58px;height:58px;border-radius:50%;background:#fffaf0;border:5px solid ${K};font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center;transition:transform .2s}
.RR-l i.on{background:#ffd23f;transform:scale(1.28)}
.RR-b{width:300px;height:390px;padding:12px}
.RR-t{display:flex;flex-direction:column;gap:12px}
.RR-r{display:flex;gap:12px;background:rgba(255,250,240,.75);border-radius:26px;padding:8px}
.RR-p{width:104px;height:96px;border-radius:20px;background:#fff;border:5px solid ${K};padding:5px}
.RR-p svg{width:100%;height:100%;display:block}
.RR-p.sel{background:#fff1a8;box-shadow:0 0 0 6px #ffb800}
.K3-root .RR-p.g-locked{opacity:1;filter:none}.K3-root .RR-p.RR-hi{background:#d9ffc9}
.RR-joy{animation:RR-joy .3s 6 alternate ease-in-out}@keyframes RR-joy{to{transform:translateY(-16px) rotate(3deg)}}
`,
    lines: () => [...Object.values(P), ...Object.values(SL).flatMap(s => s.o.flatMap(o => [o.vi, EN(o.en)]))],
  });
})();


// ===== Nhiệm vụ "Robot Nghe Lệnh" (robot) — xếp mũi tên cho robot đi trên lưới, nghe lệnh, tìm lệnh sai, lặp lại =====
(function () {
  const K = '#2b2140', N = G.NUM, rnd = n => Math.floor(Math.random() * n), any = a => a[rnd(a.length)];
  // mũi tên chỉ theo màn hình (không xoay robot): dễ cho bé 5 tuổi
  const D = {
    U: { v: [0, -1], r: 0, col: '#4aa8ff', t: 'lên', op: 'D' }, R: { v: [1, 0], r: 90, col: '#ff9a3d', t: 'sang phải', op: 'L' },
    D: { v: [0, 1], r: 180, col: '#4fc46a', t: 'xuống', op: 'U' }, L: { v: [-1, 0], r: 270, col: '#f277b6', t: 'sang trái', op: 'R' },
  }, KEYS = Object.keys(D);
  const arrow = d => `<svg viewBox="0 0 100 100"><g transform="rotate(${D[d].r} 50 50)"><path d="M50 8L90 50H67V90H33V50H10Z" fill="${D[d].col}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g></svg>`;
  const S = {
    robot: `<svg viewBox="0 0 100 100"><path d="M50 20V8" stroke="${K}" stroke-width="5"/><circle cx="50" cy="8" r="6" fill="#ff5c6c" stroke="${K}" stroke-width="3"/><rect x="30" y="60" width="40" height="26" rx="8" fill="#5ec8e8" stroke="${K}" stroke-width="4"/><path d="M30 66l-12 10M70 66l12 10" stroke="${K}" stroke-width="6" stroke-linecap="round"/><rect x="32" y="84" width="14" height="11" rx="5" fill="#ffd23f" stroke="${K}" stroke-width="4"/><rect x="54" y="84" width="14" height="11" rx="5" fill="#ffd23f" stroke="${K}" stroke-width="4"/><rect x="18" y="18" width="64" height="44" rx="17" fill="#8fe3f7" stroke="${K}" stroke-width="4"/><rect x="26" y="26" width="48" height="28" rx="12" fill="#2b2f5e"/><circle cx="39" cy="38" r="6" fill="#aaff8a"/><circle cx="61" cy="38" r="6" fill="#aaff8a"/><path d="M43 47q7 5 14 0" stroke="#aaff8a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="73" r="5" fill="#ff5c6c"/></svg>`,
    pin: `<svg viewBox="0 0 100 100"><rect x="38" y="10" width="24" height="14" rx="4" fill="#c9c4dd" stroke="${K}" stroke-width="4"/><rect x="24" y="20" width="52" height="70" rx="12" fill="#7ed957" stroke="${K}" stroke-width="5"/><path d="M55 30L36 58h12l-4 22 21-30H52z" fill="#ffe14d" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`,
    da: `<svg viewBox="0 0 100 100"><path d="M10 82L18 44 40 20 68 24 88 52 90 82Z" fill="#8b84a3" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M40 20L48 46 18 44M48 46L88 52M48 46L42 82" stroke="#6b6485" stroke-width="4" fill="none"/><path d="M28 40l10-11" stroke="#d3cde6" stroke-width="6" stroke-linecap="round"/></svg>`,
    chia: `<svg viewBox="0 0 100 100"><path d="M50 50H92V68H80V58H70V66H58" fill="none" stroke="${K}" stroke-width="16" stroke-linejoin="round"/><circle cx="32" cy="50" r="18" fill="none" stroke="${K}" stroke-width="20"/><path d="M50 50H92V66H80V58H70V64" fill="none" stroke="#ffd23f" stroke-width="8"/><circle cx="32" cy="50" r="18" fill="none" stroke="#ffd23f" stroke-width="11"/></svg>`,
    cua: `<svg viewBox="0 0 100 100"><path d="M16 94V44a34 34 0 0 1 68 0V94Z" fill="#a9643a" stroke="${K}" stroke-width="5"/><path d="M28 94V46a22 22 0 0 1 44 0V94Z" fill="#e08a4a" stroke="${K}" stroke-width="4"/><circle cx="50" cy="60" r="8" fill="${K}"/><path d="M50 60l-6 20h12z" fill="${K}"/></svg>`,
  };
  const GIFTS = ['⭐', '🎁', '🍎', '🐱', '🌵', '🎈'];

  const P = {
    way: 'Robot muốn tới cục pin. Con chọn mũi tên nào?', make: 'Con xếp mũi tên để robot đi tới cục pin nhé.', one: 'Mỗi mũi tên là một bước.',
    rocks: 'Có đá chặn đường. Con xếp lệnh cho robot đi vòng tới cục pin nhé.', key: 'Robot nhặt chìa khoá trước, rồi mới tới cánh cửa nhé.',
    listen: 'Con nghe lệnh, rồi chạm vào chỗ robot sẽ dừng lại nhé.', then: 'Sau đó,', red: 'Lệnh tô đỏ này chưa đúng.',
    rock: 'Ối, robot đụng tảng đá rồi! Mình phải đi vòng.', out: 'Ối, robot đi ra ngoài sân mất rồi!', far: 'Hết lệnh rồi mà robot chưa tới nơi.', past: 'Robot tới nơi rồi mà lại đi tiếp. Con bớt lệnh thừa nhé.',
    nokey: 'Cửa còn khoá. Robot phải nhặt chìa khoá trước.', long: 'Robot tới được rồi, nhưng vẫn còn đường ngắn hơn.',
    dirBad: 'Chỗ này sai hướng rồi. Mình đi thử lệnh đầu tiên nhé.', numBad: 'Chỗ này sai số bước rồi. Mình đi thử lệnh đầu tiên nhé.', go: 'Từ đây con đi tiếp nhé.',
    bug: 'Có một lệnh sai, nên robot không tới được cục pin. Con tìm lệnh sai nhé.', early: 'Tới lệnh này robot vẫn đi đúng đường.', late: 'Robot đã đi lạc từ trước lệnh này rồi. Con dò lại từ đầu nhé.', trace: 'Con xem robot đi từng lệnh nhé.', fixed: 'Mình sửa lệnh sai rồi. Con xem này!',
    short: 'Con tìm đường ngắn nhất, dùng ít mũi tên nhất nhé.', shortKey: 'Nhặt chìa khoá rồi tới cửa. Con dùng ít mũi tên nhất nhé.',
    loop2: 'Con đặt hai mũi tên. Robot sẽ làm đi làm lại ba lần để tới cục pin.', loop3: 'Con đặt ba mũi tên. Robot sẽ làm hai lần để tới cục pin.', loopWhy: 'Robot làm hết các lệnh, rồi quay lại làm từ lệnh đầu.',
    yes: 'Robot có pin rồi! Cảm ơn con.', yesKey: 'Có chìa khoá, cửa mở rồi!', yesShort: 'Con tìm được đường ngắn nhất rồi!', yesLoop: 'Chỉ vài lệnh lặp lại mà robot đi thật xa!', yesListen: 'Con nghe lệnh rất kỹ!',
    end: 'Robot đầy pin rồi! Con ra lệnh từng bước giỏi lắm!',
  };
  const points = d => `Mũi tên này chỉ ${D[d].t}.`, at = d => `Cục pin ở ${{ U: 'phía trên', D: 'phía dưới', L: 'bên trái', R: 'bên phải' }[d]} robot.`;
  const need = d => `Từ chỗ này, robot cần đi ${D[d].t}.`, cmd = (d, n) => `Đi ${D[d].t} ${N[n]} bước.`;

  const CSS = `
.ROB-g{position:relative;border:6px solid ${K};border-radius:26px;background:#6c62a8;box-shadow:0 9px 0 ${K};display:grid;overflow:hidden;flex:none}
.ROB-c{box-sizing:border-box;border:3px solid #6c62a8;border-radius:18px;background:#e9e4ff}
.ROB-c.alt{background:#d6cffa}
.ROB-c.step{background:#ffe680}
.ROB-o{position:absolute;padding:7px;box-sizing:border-box;transition:transform .3s,opacity .3s;pointer-events:none}
.ROB-o svg{width:100%;height:100%;display:block}
.ROB-o.got{transform:scale(1.7);opacity:0}
.ROB-r{z-index:5;transition:left .3s,top .3s;padding:3px;filter:drop-shadow(0 5px 0 rgba(43,33,64,.3))}
.ROB-r.bump{animation:K3-shake .45s}
.ROB-r.joy{animation:ROB-joy .4s 3 alternate ease-in-out}
@keyframes ROB-joy{to{transform:translateY(-14px) rotate(8deg)}}
.ROB-t{position:absolute;box-sizing:border-box;background:none;border:0;font-size:58px;line-height:1;padding:0;border-radius:20px}
.K3-root .ROB-t.g-locked,.K3-root .ROB-a.g-locked{opacity:1;filter:none}
.ROB-t:disabled{color:inherit}
.ROB-t.Q-hit.found{outline-offset:-8px}
.ROB-s{display:flex;gap:6px;align-items:center;padding:8px 12px;border-radius:26px;background:#fffaf0;border:6px solid ${K};flex:none}
.ROB-a{width:76px;height:76px;padding:9px;box-sizing:border-box;border-radius:18px;border:4px dashed #a99fc8;background:#fff;font-size:40px;font-weight:900;line-height:1;display:flex;align-items:center;justify-content:center;gap:4px;color:${K};transition:background .2s}
.ROB-a svg{width:100%;height:100%;min-width:0}
.ROB-a.has{border:4px solid ${K}}
.ROB-a.now{background:#ffe14d}
.ROB-a.err{background:#ff9fb0}
.ROB-a.big{width:124px}
.ROB-a.big svg{width:54px}
.ROB-x{font-size:44px;font-weight:900;padding:0 10px;white-space:nowrap}
.ROB-k{width:108px;height:112px;padding:14px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};font-size:54px;line-height:1}
.ROB-k svg{width:100%;height:100%;display:block}
.q_robot3 .K3-cards{gap:16px}
.q_robot3 .K3-card.ROB-w{min-width:180px}
.ROB-w svg{width:108px;height:108px}
`;
  const crater = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .36}" fill="#a79bd6" stroke="#8b7ec2" stroke-width="5"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="robSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241b52"/><stop offset="1" stop-color="#6d57b5"/></linearGradient></defs><rect width="1280" height="800" fill="url(#robSky)"/>${G.K3.stars(70, 480)}<circle cx="1180" cy="400" r="58" fill="#5fb8f2" stroke="${K}" stroke-width="5"/><path d="M1140 380q30-28 50 0t34 6M1150 425q26-14 54 6" stroke="#7ed957" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0 560Q300 470 640 540T1280 520V800H0Z" fill="#c3b8ee" stroke="${K}" stroke-width="5"/>${crater(1170, 640, 70) + crater(330, 740, 60) + crater(1010, 760, 50)}<path d="M40 520a88 88 0 0 1 176 0Z" fill="#aee9ff" stroke="${K}" stroke-width="5"/><path d="M128 432V520M70 462q58 26 116 0" stroke="${K}" stroke-width="4" fill="none"/><path d="M128 432V384" stroke="${K}" stroke-width="5"/><path d="M128 386l44 13-44 15z" fill="#ff5c6c" stroke="${K}" stroke-width="4"/></svg>`;

  // ----- bản đồ B: { W, H, from, goal, key?, rocks: [ô], rep? } ; ô = y * W + x -----
  const next = (B, p, d) => { const x = p % B.W + D[d].v[0], y = Math.floor(p / B.W) + D[d].v[1]; return x < 0 || y < 0 || x >= B.W || y >= B.H ? -1 : y * B.W + x; };
  // đường ngắn nhất a -> b, trả chuỗi hướng hoặc null
  function path(B, a, b) {
    const seen = { [a]: '' }, q = [a];
    while (q.length) { const p = q.shift(); if (p === b) return [...seen[p]]; for (const d of G.shuffle([...KEYS])) { const n = next(B, p, d); if (n >= 0 && !B.rocks.includes(n) && seen[n] === undefined) { seen[n] = seen[p] + d; q.push(n); } } }
    return null;
  }
  const shut = B => ({ ...B, rocks: [...B.rocks, B.goal] });   // chưa có chìa thì cửa cũng chặn đường
  const best = B => { if (B.key == null) return path(B, B.from, B.goal); const a = path(shut(B), B.from, B.key), b = path(B, B.key, B.goal); return a && b && [...a, ...b]; };
  // chạy thử: trả { code: true | mã lỗi, p: ô cuối, key }
  function sim(B, prog) {
    const all = Array.from({ length: B.rep || 1 }).flatMap(() => prog); let p = B.from, key = B.key == null, hit = false;
    for (const d of all) { const n = next(B, p, d); if (n < 0) return { code: hit ? 'past' : 'out', p, key }; if (B.rocks.includes(n)) return { code: hit ? 'past' : 'rock', p, key }; if (n === B.goal && !key && n !== B.key) return { code: 'nokey', p, key }; p = n; if (p === B.key) key = true; if (p === B.goal && key) hit = true; }
    const code = p === B.goal ? (B.short && all.length > best(B).length ? 'long' : true) : hit ? 'past' : 'far';
    return { code, p, key };
  }
  const tryMap = (make, ok) => { for (;;) { const B = make(); if (B && ok(B)) return B; } };
  const spots = (n, k) => G.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k);
  const turns = s => s.filter((d, i) => i && d !== s[i - 1]).length, man = B => { const a = B.from, b = B.goal, W = B.W; return Math.abs(a % W - b % W) + Math.abs(Math.floor(a / W) - Math.floor(b / W)); };
  const open = (n, t) => tryMap(() => { const [from, goal] = spots(12, 2); return { W: 4, H: 3, from, goal, rocks: [] }; }, B => { const straight = turns(best(B)) === 0 && (B.from % 4 === B.goal % 4 || Math.floor(B.from / 4) === Math.floor(B.goal / 4)); return man(B) === n && straight === !t; });
  const rocky = (lo, hi, o = {}) => tryMap(() => { const [from, goal, key, ...rocks] = spots(20, 3 + (o.rocks || 5)); return { W: 5, H: 4, from, goal, rocks, key: o.key ? key : null, short: o.short }; }, B => {
    const s = best(B); if (!s || s.length < lo || s.length > hi) return false;
    if (o.key) return path(B, B.from, B.goal).length < s.length && turns(s) > 0;
    if (o.short) return s.length > man(B);                                  // phải đi vòng, nên có đường dài đường ngắn
    const L = [...s].sort(), R = [...L].reverse(); return sim(B, L).code !== true && sim(B, R).code !== true;   // đi thẳng rồi rẽ một lần là đụng đá
  });

  // ----- vẽ lưới, cho robot đi -----
  function board(B, goalPic) {
    const z = B.W === 4 ? 122 : 94, el = G.el('div', 'ROB-g'), obj = (h, p, cls = '') => { const e = G.el('div', 'ROB-o ' + cls, h); e.style.cssText = `width:${z}px;height:${z}px`; put(e, p); el.appendChild(e); return e; };
    const put = (e, p, dx = 0, dy = 0) => { e.style.left = (p % B.W + dx) * z + 'px'; e.style.top = (Math.floor(p / B.W) + dy) * z + 'px'; };
    el.style.gridTemplateColumns = `repeat(${B.W},${z}px)`; el.style.gridAutoRows = z + 'px';
    const cells = Array.from({ length: B.W * B.H }, (_, i) => el.appendChild(G.el('div', 'ROB-c' + ((i % B.W + Math.floor(i / B.W)) % 2 ? ' alt' : ''))));
    B.rocks.forEach(p => obj(S.da, p));
    if (B.goal != null) obj(goalPic || (B.key != null ? S.cua : S.pin), B.goal);
    const key = B.key != null && obj(S.chia, B.key), bot = obj(S.robot, B.from, 'ROB-r');
    const V = {
      el, z, put, p: B.from,
      home() { V.p = B.from; put(bot, V.p); bot.classList.remove('joy', 'bump'); cells.forEach(e => e.classList.remove('step')); cells[V.p].classList.add('step'); if (key) key.classList.remove('got'); },
      // đi một bước; trả false nếu đụng đá hoặc ra ngoài
      async step(c, d) {
        const n = next(B, V.p, d);
        if (n < 0 || B.rocks.includes(n) || (key && n === B.goal && !key.classList.contains('got'))) { put(bot, V.p, D[d].v[0] * .3, D[d].v[1] * .3); await c.nap(260); G.sfx('wrong'); c.retrigger(bot, 'bump'); await c.nap(450); put(bot, V.p); return false; }
        V.p = n; put(bot, n); G.sfx('pop'); await c.nap(380); cells[n].classList.add('step');
        if (n === B.key && !key.classList.contains('got')) { key.classList.add('got'); G.sfx('tap'); await c.nap(250); }
        return true;
      },
      // đi hết chương trình, tiles sáng theo từng lệnh
      async run(c, prog, tiles, upto = 99) {
        V.home(); await c.nap(250);
        const all = Array.from({ length: B.rep || 1 }).flatMap(() => prog.map((d, i) => [d, tiles[i]])).slice(0, upto);
        for (const [d, t] of all) { t.classList.add('now'); const ok = await V.step(c, d); t.classList.remove('now'); if (!ok) { t.classList.add('err'); return false; } }
        return true;
      },
      jump(ps) { ps.forEach(p => { V.p = p; cells[p].classList.add('step'); }); put(bot, V.p); },   // đặt robot ở cuối đoạn đã đi
      joy() { bot.classList.add('joy'); },
    };
    V.home(); return V;
  }

  function rounds(c, lv) {
    // chọn một mũi tên đúng hướng
    const wayQ = () => {
      const B = open(2, 0), d = best(B)[0], V = board(B), side = any(KEYS.filter(k => k !== d && k !== D[d].op));
      return c.choice({
        key: 'huong-' + d, label: `Chọn mũi tên ${D[d].t}`, scene: V.el,
        options: [d, D[d].op, side].map(k => ({ k, ok: k === d, cls: 'ROB-w', html: arrow(k) })),
        ask: () => c.say(P.way),
        explain: async o => { await c.say(points(o.k)); await c.say(at(d)); },
        after: async () => { await V.step(c, d); await V.step(c, d); V.joy(); await c.say(P.yes); },
      });
    };
    // xếp lệnh rồi bấm ✔, robot đi theo. o: { key, label, ask: [câu], yes, slots }
    const planQ = (make, o) => () => {
      const B = make(), sol = B.sol || best(B), max = o.slots || sol.length, V = board(B); let prog = [], tiles = [], shown = false;
      const draw = () => tiles.forEach((t, i) => { t.innerHTML = prog[i] ? arrow(prog[i]) : ''; t.classList.toggle('has', !!prog[i]); t.classList.remove('err', 'now'); });
      const set = a => { prog = [...a]; draw(); };
      return c.make({
        key: o.key, label: o.label, skill: o.skill,
        build(host, api) {
          const s = G.el('div', 'ROB-s');
          tiles = Array.from({ length: max }, (_, i) => s.appendChild(api.on(G.el('button', 'ROB-a'), () => set(prog.filter((_, k) => k !== i)))));
          if (B.rep) s.appendChild(G.el('span', 'ROB-x', '🔁 ' + '🔵'.repeat(B.rep)));
          host.append(s, V.el);
          ['L', 'U', 'D', 'R'].forEach(d => { const b = G.el('button', 'ROB-k', arrow(d)); b.setAttribute('aria-label', D[d].t); api.row.appendChild(api.on(b, () => { if (prog.length < max) set([...prog, d]); else c.retrigger(b, 'bad'); })); });
          const un = G.el('button', 'ROB-k', '↩️'); un.setAttribute('aria-label', 'Bỏ lệnh cuối'); api.row.appendChild(api.on(un, () => set(prog.slice(0, -1))));
        },
        ready: () => B.rep ? prog.length === max : prog.length > 0,
        check: () => sim(B, prog).code,
        reset: () => { set([]); V.home(); },
        async solve(fast) {
          if (fast) return set(sol);
          shown = true;
          if (B.rep) { for (let i = 1; i <= sol.length; i++) { set(sol.slice(0, i)); G.sfx('pop'); await c.nap(450); } await V.run(c, sol, tiles); return; }
          for (let i = 1; i <= sol.length; i++) { set(sol.slice(0, i)); await c.nap(250); await V.step(c, sol[i - 1]); }
        },
        wrong() { do set(Array.from({ length: B.rep ? max : 1 + rnd(max) }, () => any(KEYS))); while (sim(B, prog).code === true); },
        ask: () => c.say(o.ask),
        async explain(code) {
          const r = sim(B, prog); await V.run(c, prog, tiles); await c.say(P[code]);
          if (B.rep) await c.say(P.loopWhy);
          else if (code !== 'long' && code !== 'past') { if (code !== 'far') await c.say(P.red); await c.say(need((r.key ? path(B, r.p, B.goal) : path(shut(B), r.p, B.key))[0])); }
        },
        brief: async code => { await c.say(P[code]); },
        after: async () => { if (!shown) await V.run(c, prog, tiles); V.joy(); await c.say(o.yes || P.yes); },
      });
    };
    // nghe lệnh, đoán chỗ robot dừng
    const listenQ = (k, n) => () => {
      const end = (B, seg) => seg.reduce((p, [d, m]) => { for (let i = 0; i < m && p >= 0; i++) p = next(B, p, d); return p; }, B.from);
      let seg, bad;
      const B = tryMap(() => ({ W: 5, H: 4, from: rnd(20), rocks: [] }), B => {
        seg = []; for (let i = 0; i < k; i++) seg.push([any(KEYS.filter(d => !i || (d !== seg[i - 1][0] && d !== D[seg[i - 1][0]].op))), 1 + rnd(3)]);
        const e = end(B, seg), used = [e, B.from]; bad = []; if (e < 0 || e === B.from) return false;
        const cand = G.shuffle(seg.flatMap(([d, m], i) => [[D[d].op, m, 'dirBad'], [d, m + 1, 'numBad'], [d, m - 1, 'numBad']].map(([a, b, why]) => ({ why, s: seg.map((x, j) => j === i ? [a, b] : x) }))));
        for (const why of ['dirBad', 'numBad', 'numBad']) { const x = cand.find(q => q.why === why && !used.includes(end(B, q.s)) && end(B, q.s) >= 0); if (x && bad.length < n - 1) { used.push(end(B, x.s)); bad.push({ why, p: end(B, x.s) }); } }
        return bad.length === n - 1;
      });
      const V = board(B), box = G.el('div', 'Q-stack'), s = G.el('div', 'ROB-s'), gifts = G.shuffle([...GIFTS]);
      const tiles = seg.map(() => s.appendChild(G.el('div', 'ROB-a big', '❓'))), show = i => { tiles[i].innerHTML = arrow(seg[i][0]) + seg[i][1]; tiles[i].classList.add('has'); };
      box.append(s, V.el);
      const T = [{ p: end(B, seg), ok: true }, ...bad].map((t, i) => { const el = G.el('button', 'ROB-t', gifts[i]); el.style.width = el.style.height = V.z + 'px'; V.put(el, t.p); V.el.appendChild(el); return { ...t, el }; });
      // sau lần sai đầu: dời cả robot, vết đi và các món sang chỗ khác (lệnh vẫn đúng), đổi luôn hình các món
      const reshuffle = () => {
        const xy = p => [p % B.W, Math.floor(p / B.W)], way = p => { const w = [p]; seg.forEach(([d, m]) => { for (let i = 0; i < m; i++) w.push(next(B, w[w.length - 1], d)); }); return w; };
        const pts = [...way(B.from), ...T.map(t => t.p)].map(xy), moves = [];
        for (let dx = -4; dx < 5; dx++) for (let dy = -3; dy < 4; dy++) if ((dx || dy) && pts.every(([x, y]) => x + dx >= 0 && x + dx < B.W && y + dy >= 0 && y + dy < B.H)) moves.push(dy * B.W + dx);
        const by = moves.length ? any(moves) : 0, pics = G.shuffle(GIFTS.filter(g => !T.some(t => t.el.textContent === g)));
        B.from += by; T.forEach((t, i) => { t.p += by; V.put(t.el, t.p); t.el.textContent = pics[i]; });
        V.home(); V.jump(way(B.from).slice(1, seg[0][1] + 1));
      };
      const read = async from => { for (let i = from; i < seg.length; i++) { tiles[i].classList.add('now'); await c.say(i ? [P.then, cmd(...seg[i])] : cmd(...seg[i])); tiles[i].classList.remove('now'); } };
      const walk = async i => { show(i); tiles[i].classList.add('now'); await c.say(cmd(...seg[i])); for (let j = 0; j < seg[i][1]; j++) await V.step(c, seg[i][0]); tiles[i].classList.remove('now'); };
      return c.tap({
        key: 'nghe-' + k, label: `Nghe ${k} lệnh, đoán chỗ robot dừng`, skill: 'kn.nghe', scene: box, targets: T, reshuffle,
        ask: async () => { V.home(); await c.say(P.listen); await read(0); },
        explain: async t => { await c.say(P[t.why]); V.home(); await walk(0); await c.say(P.go); await read(1); },
        brief: async () => { V.home(); for (let i = 0; i < seg.length; i++) await walk(i); },
        after: async () => { V.home(); for (let i = 0; i < seg.length; i++) { show(i); for (let j = 0; j < seg[i][1]; j++) await V.step(c, seg[i][0]); } V.joy(); await c.say(P.yesListen); },
      });
    };
    // chương trình có đúng một lệnh sai
    const bugQ = n => () => {
      let prog, k, sol;
      const fixes = (B, a) => a.flatMap((_, i) => KEYS.filter(d => d !== a[i] && sim(B, a.map((x, j) => j === i ? d : x)).code === true).map(() => i));
      const B = tryMap(() => rocky(n, n), B => {
        sol = best(B); k = 1 + rnd(n - 1); prog = sol.map((d, i) => i === k ? any(KEYS.filter(x => x !== d)) : d);
        return sim(B, prog).code !== true && prog[k] !== D[prog[k - 1]].op && fixes(B, prog).every(i => i === k);
      });
      const V = board(B), box = G.el('div', 'Q-stack'), s = G.el('div', 'ROB-s'); box.append(s, V.el);
      const T = prog.map((d, i) => ({ i, ok: i === k, el: s.appendChild(G.el('button', 'ROB-a has', arrow(d))) })), els = T.map(t => t.el);
      return c.tap({
        key: 'loi-' + n, label: `Tìm lệnh sai trong ${n} lệnh`, scene: box, targets: T,
        ask: () => c.say(P.bug),
        explain: async t => { const e = t.i < k; await V.run(c, prog, els, e ? t.i + 1 : k); await c.say(e ? P.early : P.late); V.home(); },
        brief: async () => { await c.say(P.trace); await V.run(c, prog, els); els.forEach(e => e.classList.remove('err')); V.home(); },
        after: async () => { els[k].innerHTML = arrow(sol[k]); await c.say(P.fixed); await V.run(c, sol, els); V.joy(); await c.say(P.yes); },
      });
    };
    // lặp lại: mẫu m lệnh, làm rep lần
    const loopQ = (m, rep) => planQ(() => tryMap(() => {
      const a = any(['L', 'R']), b = any(['U', 'D']), sol = G.shuffle(m === 2 ? [a, b] : [a, a, b]), B = { W: 5, H: 4, from: rnd(20), rocks: [], rep, sol }, way = [B.from];
      for (let i = 0; i < m * rep; i++) { const p = next(B, way[i], sol[i % m]); if (p < 0) return null; way.push(p); }
      B.goal = way[way.length - 1]; B.rocks = spots(20, 20).filter(p => !way.includes(p)).slice(0, 4); return B;
    }, B => sim(B, B.sol).code === true), { key: `lap-${m}x${rep}`, label: `Lặp ${m} lệnh ${rep} lần`, ask: P['loop' + m], yes: P.yesLoop });

    const go = (n, t) => planQ(() => open(n, t), { key: (t ? 're-' : 'thang-') + n, label: `Xếp ${n} bước ${t ? 'có rẽ' : 'thẳng'}`, ask: [P.make, P.one] });
    const da = n => planQ(() => rocky(n, n), { key: 'da-' + n, label: `Xếp ${n} bước tránh đá`, ask: P.rocks, slots: n + 2 });
    const chia = n => planQ(() => rocky(n, n, { key: 1, rocks: 4 }), { key: 'chia-' + n, label: `Nhặt chìa khoá rồi tới cửa, ${n} bước`, ask: P.key, yes: P.yesKey, slots: n + 2 });
    const ngan = planQ(() => rocky(5, 6, { short: 1, rocks: 6 }), { key: 'ngan', label: 'Tìm đường ngắn nhất tránh đá', ask: P.short, yes: P.yesShort, slots: 8 });
    const nganKey = planQ(() => rocky(6, 6, { short: 1, key: 1, rocks: 5 }), { key: 'ngan-chia', label: 'Đường ngắn nhất có nhặt chìa khoá', ask: P.shortKey, yes: P.yesShort, slots: 8 });
    if (lv === 1) return [wayQ, go(2, 0), go(3, 0), go(2, 1), go(3, 1)];
    if (lv === 2) return [listenQ(2, 3), da(4), chia(4), listenQ(3, 3), da(5), chia(5)];
    return [bugQ(4), loopQ(2, 3), ngan, bugQ(5), loopQ(3, 2), nganKey];
  }

  G.Q.add({
    id: 'robot', area: 'kn', skill: 'kn.kehoach', trains: ['kn.nghe'],
    title: 'Robot Nghe Lệnh', icon: '🤖', who: '🤖',
    story: (h, s) => `${h} ơi, ${s} ơi! Mình là robot sắp hết pin. Mình chỉ đi theo mũi tên thôi. Giúp mình với!`,
    goals: ['Mình xếp mũi tên cho robot đi từng bước nhé.', 'Mình nghe lệnh, tránh đá và nhặt chìa khoá nhé.', 'Thử thách khó đây! Mình tìm lệnh sai và đường ngắn nhất nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...KEYS.flatMap(d => [points(d), at(d), need(d), ...[1, 2, 3].map(n => cmd(d, n))])],
  });
})();


// ===== Nhiệm vụ "Robot Biết Vẽ" (robotve) — ra lệnh mũi tên cho robot cầm bút: vẽ theo mẫu, nghe rồi nhớ lệnh, lệnh lặp lại, tìm lệnh sai =====
(function () {
  const X = G.XK, K = X.K, one = a => a[Math.floor(Math.random() * a.length)], any = (a, n) => G.shuffle(a).slice(0, n);
  const D = { U: { v: [0, -1], r: 0, c: '#4aa8ff', t: 'lên trên' }, R: { v: [1, 0], r: 90, c: '#ff9a3d', t: 'sang phải' }, D: { v: [0, 1], r: 180, c: '#4fc46a', t: 'xuống dưới' }, L: { v: [-1, 0], r: 270, c: '#f277b6', t: 'sang trái' } };
  const arrow = d => `<svg viewBox="0 0 100 100"><g transform="rotate(${D[d].r} 50 50)"><path d="M50 8L90 50H67V90H33V50H10Z" fill="${D[d].c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g></svg>`;
  const P = {
    copy: 'Con ra lệnh cho robot vẽ hình này nhé.', step: 'Mỗi mũi tên vẽ một nét.', off: 'Tới đây nét vẽ bị lệch.', miss: 'Hình còn thiếu nét.', more: 'Robot vẽ thừa nét rồi.',
    guess: 'Robot vẽ ra hình nào?', trace: 'Mình cho robot vẽ thử nhé.', hear: 'Con nghe lệnh, rồi xếp lại cho đúng nhé.', here: 'Lệnh ở đây chưa đúng.',
    loop: 'Con đặt vài lệnh thôi, robot sẽ tự lặp lại.', rep2: 'Robot làm hai lần.', rep3: 'Robot làm ba lần.', bug: 'Có một lệnh sai. Con tìm giúp robot nhé.', fine: 'Tới lệnh này nét vẽ vẫn đúng.', late: 'Nét vẽ lệch từ trước rồi.', fixed: 'Mình sửa lệnh này nhé.',
    yes: 'Robot vẽ giống hệt rồi!', end: 'Robot thành hoạ sĩ rồi! Con ra lệnh giỏi lắm!',
  };
  const need = d => `Chỗ này robot cần đi ${D[d].t}.`, cmd = d => `Đi ${D[d].t}.`;
  const L1 = ['RRD', 'DRR', 'RDR', 'DDR', 'RDD', 'DRU', 'RDL', 'URR'], L2 = ['RDRD', 'DRUR', 'RRDL', 'DDRU', 'RDLU', 'RRDLL', 'DDRRU', 'RDRDR', 'RRDLLU', 'DDRUUL'];
  const LOOP = [['RD', 3], ['RU', 3], ['RUR', 2], ['RRD', 2], ['DDR', 2], ['URD', 2], ['LD', 3]];
  const walk = s => { let x = 0, y = 0; const p = [[0, 0]]; for (const d of s) { x += D[d].v[0]; y += D[d].v[1]; p.push([x, y]); } return p; };
  const edge = (a, b) => [a, b].map(p => p.join()).sort().join(' '), edges = s => { const p = walk(s); return p.slice(1).map((q, i) => edge(p[i], q)); };
  const fig = (s, px, col) => { const p = walk(s), xs = p.map(q => q[0]), ys = p.map(q => q[1]), a = Math.min(...xs), b = Math.min(...ys), w = Math.max(...xs) - a, h = Math.max(...ys) - b, m = Math.max(w, h, 2); const t = q => `${20 + (q[0] - a + (m - w) / 2) * 60 / m} ${20 + (q[1] - b + (m - h) / 2) * 60 / m}`; return `<svg viewBox="0 0 100 100"><path d="M${p.map(t).join('L')}" fill="none" stroke="${col || '#3f8fff'}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${t(p[0]).split(' ')[0]}" cy="${t(p[0]).split(' ')[1]}" r="8" fill="#3ddc68" stroke="${K}" stroke-width="3"/></svg>`; };
  const same = (a, b) => { const [x, y] = [edges(a), edges(b)].map(e => [...new Set(e)].sort().join('|')); return x === y; };

  function rounds(c, lv) {
    // sân vẽ: lưới chấm vừa đủ chỗ, mẫu nét đứt, robot cầm bút. s: mẫu (để canh giữa)
    function board(s, hide) {
      const W = 6, H = 4, z = 88, p = walk(s), xs = p.map(q => q[0]), ys = p.map(q => q[1]);
      const ox = Math.floor((W - (Math.max(...xs) - Math.min(...xs))) / 2) - Math.min(...xs), oy = Math.floor((H - (Math.max(...ys) - Math.min(...ys))) / 2) - Math.min(...ys);
      const el = G.el('div', 'XK-paper RV-b'), at = ([x, y]) => [(x + ox) * z + 46, (y + oy) * z + 46], L = ps => 'M' + ps.map(q => at(q).join(' ')).join('L');
      el.style.cssText = `width:${W * z + 104}px;height:${H * z + 104}px`;
      el.innerHTML = `<svg viewBox="0 0 ${W * z + 92} ${H * z + 92}">${Array.from({ length: (W + 1) * (H + 1) }, (_, i) => `<circle cx="${(i % (W + 1)) * z + 46}" cy="${Math.floor(i / (W + 1)) * z + 46}" r="5" fill="#c9c4dd"/>`).join('')}${hide ? '' : `<path d="${L(p)}" fill="none" stroke="#ffc266" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`}<path class="ink" fill="none" stroke="#3f8fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${at([0, 0])[0]}" cy="${at([0, 0])[1]}" r="13" fill="#3ddc68" stroke="${K}" stroke-width="4"/></svg>`;
      const bot = G.el('div', 'RV-r', X.robot(X.mine())); el.appendChild(bot); const ink = el.querySelector('.ink');
      const V = {
        el, pts: [[0, 0]],
        put(q) { const [x, y] = at(q); bot.style.left = x - 30 + 'px'; bot.style.top = y - 74 + 'px'; },
        home() { V.pts = [[0, 0]]; ink.setAttribute('d', ''); V.put([0, 0]); bot.classList.remove('joy'); },
        async step(d) { const [x, y] = V.pts[V.pts.length - 1], q = [x + D[d].v[0], y + D[d].v[1]]; if (q[0] + ox < 0 || q[0] + ox > W || q[1] + oy < 0 || q[1] + oy > H) { G.sfx('wrong'); c.retrigger(bot, 'bad'); await c.nap(400); return false; } V.pts.push(q); V.put(q); G.sfx('pop'); await c.nap(330); ink.setAttribute('d', L(V.pts)); return true; },
        async run(prog, tiles, ok) { V.home(); await c.nap(250); for (let i = 0; i < prog.length; i++) { const t = tiles && tiles[i % tiles.length]; if (t) t.classList.add('now'); const r = await V.step(prog[i]); if (t) t.classList.remove('now'); if (!r || (ok && !ok(i))) { if (t) t.classList.add('err'); return i; } } return -1; },
        joy() { bot.classList.add('joy'); },
      };
      V.home(); return V;
    }
    // xếp lệnh rồi bấm ✔. o: { rep, hear }
    const xep = (s, o = {}) => () => {
      const rep = o.rep || 1, full = s.repeat(rep), V = board(full, o.hear), max = o.hear || o.rep ? s.length : s.length + 1; let prog = '', T = [], shown = false;
      const draw = () => T.forEach((t, i) => { t.innerHTML = prog[i] ? arrow(prog[i]) : ''; t.classList.toggle('has', !!prog[i]); t.classList.remove('err', 'now'); }), set = x => { prog = x; draw(); };
      const E = edges(full), code = () => { const a = prog.repeat(rep); if (o.hear) return a === full || 'sai'; if (same(a, full)) return a.length > full.length ? 'more' : true; return edges(a).some(e => !E.includes(e)) ? 'off' : 'miss'; };
      const read = async () => { for (let i = 0; i < s.length; i++) { T[i].classList.add('now'); await c.say(cmd(s[i])); T[i].classList.remove('now'); await c.nap(200); } };
      return c.make({
        key: `${o.hear ? 'nghe' : o.rep ? 'lap' : 've'}-${s}${o.rep ? 'x' + rep : ''}`, label: o.hear ? `Nghe ${s.length} lệnh rồi xếp lại` : o.rep ? `Lặp ${s.length} lệnh ${rep} lần để vẽ` : `Ra ${s.length} lệnh vẽ hình`, skill: o.hear ? 'rb.nghe' : o.rep ? 'rb.lap' : 'rb.lenh',
        build(host, api) {
          const r = G.el('div', 'RV-s'); T = Array.from({ length: max }, (_, i) => r.appendChild(api.on(G.el('button', 'RV-a'), () => set(prog.slice(0, i) + prog.slice(i + 1))))); if (o.rep) r.appendChild(G.el('b', '', '🔁' + rep)); host.append(r, V.el);
          ['L', 'U', 'D', 'R'].forEach(d => { const b = G.el('button', 'RV-k', arrow(d)); b.setAttribute('aria-label', D[d].t); api.row.appendChild(api.on(b, () => { if (prog.length < max) set(prog + d); else c.retrigger(b, 'bad'); })); });
        },
        ready: () => (o.hear || o.rep ? prog.length === max : prog.length > 0), check: code, reset: () => { set(''); V.home(); },
        async solve(fast) { if (fast) return set(s); shown = true; if (o.rep) { set(s); await V.run(full, T); return; } for (let i = 1; i <= s.length; i++) { set(s.slice(0, i)); await c.nap(200); await V.step(s[i - 1]); } },
        wrong() { do set(Array.from({ length: o.hear || o.rep ? max : s.length }, () => one('URDL')).join('')); while (code() === true); },
        ask: async again => { if (o.hear) { if (!again) await c.say(P.hear); await read(); } else if (o.rep) { await c.say(P.loop); await c.say(P['rep' + rep]); } else { await c.say(P.copy); if (!again) await c.say(P.step); } },
        async explain(r) {
          if (o.hear) { const i = [...s].findIndex((d, k) => prog[k] !== d); T[i].classList.add('err'); await c.say(P.here); await c.say(cmd(s[i])); return; }
          const a = prog.repeat(rep), i = await V.run(a, T, k => E.includes(edges(a)[k])); await c.say(P[r]); if (r === 'more') return;
          const p = walk(a.slice(0, i < 0 ? a.length : i)), have = edges(a.slice(0, i < 0 ? a.length : i)), q = p[p.length - 1], d = [...'RDUL'].find(k => { const e = edge(q, [q[0] + D[k].v[0], q[1] + D[k].v[1]]); return E.includes(e) && !have.includes(e); }); if (d) await c.say(need(d));
        },
        brief: async r => { await c.say(o.hear ? P.here : P[r]); },
        after: async () => { if (!shown) await V.run(full === prog.repeat(rep) ? full : prog.repeat(rep), T); V.joy(); await c.say(P.yes); },
      });
    };
    const alt = s => { const out = [], seen = [s]; for (const i of G.shuffle([...Array(s.length).keys()])) for (const d of G.shuffle([...'URDL'])) { const x = s.slice(0, i) + d + s.slice(i + 1); if (!seen.some(y => same(x, y)) && new Set(edges(x)).size === x.length && out.length < 2) { out.push(x); seen.push(x); } } return out; };
    const strip = (s, rep) => { const r = G.el('div', 'RV-s', [...s].map(d => `<div class="RV-a has">${arrow(d)}</div>`).join('') + (rep ? `<b>🔁${rep}</b>` : '')); return r; };
    // đoán hình robot sẽ vẽ
    const doan = (s, rep) => () => {
      const full = s.repeat(rep || 1), V = board(full, true), box = G.el('div', 'Q-stack RV-min'), r = strip(s, rep), T = [...r.querySelectorAll('.RV-a')]; box.append(r, V.el);
      return c.choice({
        key: `doan-${s}${rep ? 'x' + rep : ''}`, label: `Đoán hình từ ${s.length} lệnh${rep ? ` lặp ${rep} lần` : ''}`, skill: rep ? 'rb.lap' : 'rb.lenh', scene: box,
        options: [full, ...alt(s).map(x => x.repeat(rep || 1))].map(x => ({ x, ok: x === full, cls: 'pic', html: `<span class="K3-p">${fig(x)}</span>` })),
        ask: () => c.say(P.guess), explain: async () => { await c.say(P.trace); await V.run(full, T); await c.nap(500); V.home(); }, brief: async () => { await c.say(P.trace); await V.run(full, T); },
        after: async () => { await V.run(full, T); V.joy(); },
      });
    };
    // một lệnh sai
    const loi = s => () => {
      let k, b; do { k = 1 + Math.floor(Math.random() * (s.length - 1)); b = s.slice(0, k) + one('URDL') + s.slice(k + 1); } while (b[k] === s[k] || new Set(edges(b)).size < b.length || same(b, s));
      const V = board(s), box = G.el('div', 'Q-stack'), r = G.el('div', 'RV-s'); box.append(r, V.el);
      const T = [...b].map((d, i) => ({ i, ok: i === k, el: r.appendChild(G.el('button', 'RV-a has', arrow(d))) })), els = T.map(t => t.el), clean = () => { els.forEach(e => e.classList.remove('err')); V.home(); };
      return c.tap({
        key: 'loi-' + s, label: `Tìm lệnh sai trong ${s.length} lệnh`, skill: 'rb.loi', scene: box, targets: T, ask: () => c.say(P.bug),
        explain: async t => { await V.run(b.slice(0, Math.max(t.i, k) + 1), els, i => i < k); await c.say(t.i < k ? P.fine : P.late); clean(); },
        brief: async () => { await V.run(b, els, i => i < k); await c.say(P.off); clean(); },
        after: async () => { els[k].innerHTML = arrow(s[k]); await c.say(P.fixed); await V.run(s, els); V.joy(); await c.say(P.yes); },
      });
    };
    const rnd = n => { let s; do s = Array.from({ length: n }, () => one('URDL')).join(''); while (new Set(edges(s)).size < n || walk(s).some(([x, y]) => Math.abs(x) > 3 || Math.abs(y) > 3) || same(s, s[0].repeat(n))); return s; };
    if (lv === 1) { const a = any(L1, 4); return [xep(a[0]), doan(a[1]), xep(a[2]), xep(rnd(2), { hear: 1 }), xep(a[3])]; }
    if (lv === 2) { const a = any(L2, 4); return [xep(a[0]), xep(rnd(3), { hear: 1 }), doan(a[1]), xep(a[2]), xep(rnd(3), { hear: 1 }), xep(a[3])]; }
    const a = any(L2.filter(s => s.length > 3), 2), l = any(LOOP, 3); return [loi(a[0]), xep(l[0][0], { rep: l[0][1] }), xep(rnd(4), { hear: 1 }), doan(...l[1]), xep(l[2][0], { rep: l[2][1] }), loi(a[1])];
  }
  G.Q.add({
    id: 'robotve', kid: 'bum', area: 'rb', skill: 'rb.lenh', trains: ['kn.kehoach'],
    title: 'Robot Biết Vẽ', icon: '🖊️', who: '🤖',
    story: h => `${h} ơi, mình là robot cầm bút. Mình chỉ vẽ theo mũi tên thôi!`,
    goals: ['Con đặt mũi tên cho robot vẽ nhé.', 'Hình khó hơn một chút nhé.', 'Thử thách đây! Mình dùng lệnh lặp lại nhé.'],
    end: P.end, bg: X.BG.robot, rounds,
    css: X.CSS + `
.RV-b{overflow:visible}
.RV-r{position:absolute;width:60px;height:78px;transition:left .3s,top .3s;pointer-events:none;filter:drop-shadow(0 4px 0 rgba(43,33,64,.25))}
.RV-r.bad{animation:K3-shake .4s}.RV-r.joy{animation:RV-joy .3s 6 alternate ease-in-out}@keyframes RV-joy{to{transform:translateY(-14px) rotate(9deg)}}
.RV-s{display:flex;gap:8px;align-items:center;padding:7px 12px;border-radius:24px;background:#fffaf0;border:6px solid ${K};flex:none}.RV-s b{font-size:44px;padding:0 8px;white-space:nowrap}
.RV-a{width:76px;height:76px;padding:8px;border-radius:18px;border:4px dashed #a99fc8;background:#fff;transition:background .2s}.RV-a svg{width:100%;height:100%;display:block}
.RV-a.has{border:4px solid ${K}}.K3-root .RV-a.now{background:#ffe14d}.K3-root .RV-a.err{background:#ff9fb0}.K3-root .RV-a.g-locked{opacity:1;filter:none}
.RV-k{width:108px;height:112px;padding:14px;border-radius:28px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K}}.RV-k svg{width:100%;height:100%;display:block}
.q_robotve3 .K3-cards{gap:16px}.RV-min .RV-b{zoom:.68}
`,
    lines: () => [...Object.values(P), ...Object.keys(D).flatMap(d => [need(d), cmd(d)])],
  });
})();

