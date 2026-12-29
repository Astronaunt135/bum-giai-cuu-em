// ===== Nhiệm vụ "Chong Chóng Thần Kì" (xoayhinh) — xoay hình trong khuôn viền mờ: khi nào trông vẫn y nguyên, một vòng khít mấy lần, xoay khác lật gương =====
// Góc chỉ gọi là một phần tư vòng, nửa vòng, một vòng, không dùng độ. Xoay bằng một ngón hoặc chạm nút xoay.
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);
  G.learn.SKILLS['toan.xoayhinh'] = 'Xoay hình: khi nào trông vẫn y nguyên';
  const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`, p = (d, f) => `<path d="${d}" fill="${f}" ${S}/>`;
  const ring = (n, body) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${body}</g>`).join('');
  // hình vẽ quanh tâm (0, 0). n: một vòng khít viền cũ mấy lần (tròn: lúc nào cũng khít). Hình phải phẳng màu, không bóng đổ, để xoay xong giống hệt.
  const SH = {
    vuong: { t: 'hình vuông', n: 4, a: p('M-42 -42H42V42H-42Z', '#6ec6ff') }, thap: { t: 'chữ thập', n: 4, a: p('M-18 -52H18V-18H52V18H18V52H-18V18H-52V-18H-18Z', '#ff7a8a') },
    hoa: { t: 'bông hoa', n: 4, a: ring(4, `<circle cy="-31" r="20" fill="#ff9fd0" ${S}/>`) + `<circle r="14" fill="#ffd23f" ${S}/>` }, tron: { t: 'hình tròn', n: 0, a: `<circle r="48" fill="#ffd23f" ${S}/>` },
    tam: { t: 'tam giác đều', n: 3, a: p('M0 -54L46.77 27H-46.77Z', '#ffb03f') }, chong3: { t: 'chong chóng ba cánh', n: 3, a: ring(3, p('M0 0L0 -54Q44 -46 26 -14Z', '#7ddc8a')) + `<circle r="8" fill="#fff" ${S}/>` },
    nhat: { t: 'hình chữ nhật', n: 2, a: p('M-54 -28H54V28H-54Z', '#8fdc7a') }, bau: { t: 'hình bầu dục', n: 2, a: `<ellipse rx="54" ry="29" fill="#c7a5ff" ${S}/>` }, zic: { t: 'hình zích zắc', n: 2, a: p('M-52 -34H18V0H52V34H-18V0H-52Z', '#5fd0c4') },
    chong4: { t: 'chong chóng bốn cánh', n: 4, a: ring(4, p('M0 0L0 -54Q40 -46 24 -16Z', '#ff9a5c')) + `<circle r="8" fill="#fff" ${S}/>` },
    tim: { t: 'trái tim', n: 1, a: p('M0 50C-74 4 -56 -50 -26 -46C-10 -44 0 -32 0 -24C0 -32 10 -44 26 -46C56 -50 74 4 0 50Z', '#ff6b81') }, ten: { t: 'mũi tên', n: 1, a: p('M0 -54L42 -8H17V50H-17V-8H-42Z', '#5a9bff') },
    kem: { t: 'cây kem', n: 1, a: p('M-26 -8L0 56L26 -8Z', '#e8b06a') + `<circle cy="-24" r="29" fill="#ffb3d1" ${S}/>` },
    co: { t: 'lá cờ', n: 1, a: p('M-24 -50L46 -24L-24 2Z', '#ff7a6b') + p('M-34 -54H-24V54H-34Z', '#a9643a') }, ung: { t: 'chiếc ủng', n: 1, a: p('M-34 -50H4V8L38 20Q50 28 48 48H-34Z', '#ffd23f') + p('M-34 -50H4V-34H-34Z', '#fff') },
    el: { t: 'chữ L', n: 1, a: p('M-36 -52H-4V20H38V52H-36Z', '#8fb6ff') }, coc: { t: 'cái cốc', n: 1, a: `<path d="M18 -18H34Q50 -16 50 2Q50 22 34 24H18" fill="none" stroke="${K}" stroke-width="13"/><path d="M18 -18H34Q50 -16 50 2Q50 22 34 24H18" fill="none" stroke="#7ddc8a" stroke-width="5"/>` + p('M-42 -42H22V46H-42Z', '#7ddc8a') + p('M-42 -42H22V-26H-42Z', '#8a5a3b') },
  };
  const QUART = ['vuong', 'tron', 'thap', 'hoa'], CHI = ['co', 'ung', 'el', 'coc'];
  const GW = 'fill:#dcd6ea;stroke:#8d80ab;stroke-width:5';
  const ghost = k => SH[k].a.replace(/(fill|stroke|stroke-width)="[^"]*"/g, '').replace(/<(path|circle|ellipse)/g, `<$1 style="${k === 'coc' ? GW.replace('#dcd6ea', 'none') : GW}"`);
  const turn = (k, r = 0, flip) => `<g class="XH-t" style="transform:rotate(${r}deg)"><g${flip ? ' transform="scale(-1 1)"' : ''}>${SH[k].a}</g></g>`;
  // thẻ hình: viền mờ ở dưới, hình xoay ở trên; chấm đỏ chỉ hiện lúc xoay, để thấy cả hình tròn cũng đang quay
  const face = (k, o = {}) => `<span class="K3-p"><svg viewBox="-62 -62 124 124"><g class="XH-g"${o.hide ? ' style="opacity:0"' : ''}>${ghost(o.g || k)}</g>${turn(k, o.r, o.flip)}${o.hide ? '' : `<g class="XH-t XH-d"><circle cy="-60" r="6" fill="#f0403a" stroke="${K}" stroke-width="3"/></g>`}</svg></span>`;
  const pt = (r, a) => `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
  // hình minh hoạ k phần tư vòng: miếng tô cam và mũi tên cong bên ngoài
  const frac = (k, w = 150) => { const e = k * Math.PI / 2, m = e - .16; return `<svg class="XH-f" viewBox="-66 -66 132 132" style="width:${w}px;height:${w}px"><circle r="44" fill="#fff" ${S}/><path d="M0 0L0 -44A44 44 0 ${k > 2 ? 1 : 0} 1 ${pt(44, e)}Z" fill="#ff9a3d" ${S}/><path d="M-44 0H44M0 -44V44" stroke="${K}" stroke-width="2" stroke-dasharray="5 5"/><path d="M0 -56A56 56 0 ${m > Math.PI ? 1 : 0} 1 ${pt(56, m)}" fill="none" stroke="#e2403a" stroke-width="6"/><path d="M-9 -9L9 0L-9 9Z" transform="translate(${pt(56, m)}) rotate(${m * 180 / Math.PI})" fill="#e2403a"/></svg>`; };

  const P = {
    again: 'Con xoay cho hình khít viền mờ lần nữa.', notfit: 'Hình chưa khít viền mờ.', more: 'Con xoay thêm rồi nhìn viền nhé.', q1: 'Chỉ cần xoay một phần tư vòng.', q2: 'Phải xoay nửa vòng mới khít.', q4: 'Phải xoay đủ một vòng mới khít.',
    quarter: 'Đây là một phần tư vòng.', half: 'Đây là nửa vòng.', which: 'Hình nào xoay một phần tư vòng vẫn y nguyên?', know: 'Con biết vì xoay xong hình vẫn khít viền.',
    sort: 'Xoay một phần tư vòng, hình y nguyên hay khác đi?', eq: 'Y nguyên', ne: 'Khác đi',
    full: 'Con xoay núm đỏ đủ một vòng nhé.', times: 'Một vòng, hình khít viền mấy lần?', watch: 'Con nhìn mình xoay và đếm nhé.',
    guess1: 'Xoay một phần tư vòng thì hình trông thế nào?', guess2: 'Xoay nửa vòng thì hình trông thế nào?', guess3: 'Xoay ba phần tư vòng thì hình trông thế nào?', knob: 'Con nhìn xem núm đỏ đi tới đâu.', top: 'Phần trên của hình đi theo núm đỏ.', topK: 'Con biết vì phần trên đi theo núm đỏ.',
    find: 'Tìm hết hình xoay nửa vòng vẫn y nguyên.', must: 'Hình nào phải xoay nửa vòng mới khít?', mir: 'Hình nào là hình này đã xoay đi?', flip: 'Hình này bị lật như soi gương.', never: 'Nó xoay mãi cũng không khít.', mirK: 'Con biết vì xoay lại là khít ngay.',
    end: 'Chong chóng quay tít rồi! Con xoay hình giỏi quá!',
  };
  const same = k => `${cap(SH[k].t)} vẫn khít viền mờ.`, diff = k => `${cap(SH[k].t)} không khít viền mờ nữa.`, early = k => `${cap(SH[k].t)} xoay một phần tư vòng đã khít rồi.`, cnt = k => `Một vòng, ${SH[k].t} khít ${N[SH[k].n]} lần.`;
  const WHY = { vuong: 'Con biết vì bốn góc giống hệt nhau.', thap: 'Con biết vì bốn nhánh giống hệt nhau.', hoa: 'Con biết vì bốn cánh giống hệt nhau.', chong4: 'Con biết vì bốn cánh giống hệt nhau.', tam: 'Con biết vì ba góc giống hệt nhau.', chong3: 'Con biết vì ba cánh giống hệt nhau.', nhat: 'Con biết vì hai đầu giống hệt nhau.', bau: 'Con biết vì hai đầu giống hệt nhau.', zic: 'Con biết vì hai đầu giống hệt nhau.', tim: 'Con biết vì chỉ có một đầu nhọn.' };
  const C1 = ['vuong', 'thap', 'hoa'], C2 = ['nhat', 'bau'], C3 = ['chong3', 'chong4', 'zic', 'tim'], NOQ = ['nhat', 'tim', 'ten', 'kem', 'tam'], HY = ['vuong', 'thap', 'nhat', 'bau', 'zic', 'hoa'], HN = ['tam', 'tim', 'ten', 'kem', 'chong3'], ON = ['nhat', 'bau', 'zic'], ONX = ['tim', 'ten', 'tam', 'kem'];

  const CSS = `
.XH-t,.XH-k{transform-origin:0 0;transition:transform .55s ease-in-out}
.XH-d{opacity:0}
.XH-now .XH-t,.XH-now .XH-k{transition:none}
.XH-row{display:flex;align-items:center;justify-content:center;gap:30px}
.XH-w{touch-action:none;cursor:grab;display:block;overflow:visible}
.XH-w .XH-o{opacity:.75}.XH-hit{opacity:0;transition:opacity .2s}.XH-w.fit .XH-hit{opacity:1;transition-delay:.45s}.XH-w.XH-now .XH-hit{transition-delay:0s}
.XH-b{width:124px;height:124px;border-radius:50%;background:#ff9a3d;border:6px solid ${K};box-shadow:0 8px 0 ${K};padding:14px;touch-action:manipulation}
.XH-b svg,.XH-box svg{width:100%;height:100%;display:block;overflow:visible}
.XH-s{display:flex;flex-direction:column;gap:8px;width:76px}.XH-s i{width:70px;height:70px;font-style:normal;font-size:56px;line-height:70px;text-align:center;border-radius:20px;background:#fff8;border:4px dashed #8d80ab;box-sizing:border-box}
.XH-s i b{display:block;margin-top:-5px;animation:K3-swap .4s .35s both}
.XH-gr{display:grid;grid-template-columns:repeat(3,184px);gap:20px}
.XH-box{width:184px;height:184px;border-radius:28px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};padding:14px;box-sizing:border-box}
.XH-box .K3-p{width:100%;height:100%}
.q_xoayhinh3 .K3-card.pic .K3-p{width:176px;height:176px}
.q_xoayhinh3 .K3-panel{padding:14px 26px}.XH-m{width:250px;height:250px}.XH-m .K3-p{width:100%;height:100%}
`;
  const mill = (x, y, s, c) => `<g transform="translate(${x} ${y})"><path d="M0 0V400" stroke="#b98a5c" stroke-width="12"/><g transform="scale(${s})">${ring(4, `<path d="M0 0L0 -54Q40 -46 24 -16Z" fill="${c}"/>`)}<circle r="8" fill="#fff"/></g></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#cdeeff"/><g fill="#fff" opacity=".8"><ellipse cx="150" cy="170" rx="100" ry="34"/><ellipse cx="210" cy="148" rx="60" ry="34"/><ellipse cx="1010" cy="120" rx="90" ry="28"/></g><g opacity=".55">${mill(110, 380, 1.5, '#ff9fc4')}${mill(1185, 440, 1.7, '#ffd23f')}</g><path d="M0 660Q320 600 640 650T1280 640V800H0Z" fill="#9fdf8a"/><path d="M0 720Q420 670 800 720T1280 710V800H0Z" fill="#7fcd6c"/></svg>`;

  // bàn xoay. o: { size, stars (số ô sao), free() được xoay chưa, glow: khít thì viền xanh }
  function wheel(k, o) {
    const n = SH[k].n || 1, per = 360 / n, step = o.step || (n === 3 ? 60 : 90), box = G.el('div', 'XH-row');
    const w = G.el('div', '', `<svg class="XH-w" viewBox="-112 -112 224 224" style="width:${o.size}px;height:${o.size}px"><circle r="92" fill="#fffaf0" stroke="${K}" stroke-width="5"/><path d="M-10 -110H10L0 -95Z" fill="${K}"/><g class="XH-o">${ghost(k)}</g>${turn(k)}<g class="XH-hit"><circle r="86" fill="none" stroke="#44c93a" stroke-width="7"/></g><g class="XH-k"><circle cy="-78" r="11" fill="#f0403a" stroke="${K}" stroke-width="4"/></g></svg>`).firstChild;
    const T = w.querySelector('.XH-t'), knob = w.querySelector('.XH-k'), st = G.el('div', 'XH-s', '<i></i>'.repeat(o.stars || 0));
    let cum = 0, seen = new Set(), pid = null, last = 0;
    const fits = () => cum !== 0 && Math.abs(cum % per) < .01;
    const go = (to, now) => {
      w.classList.toggle('XH-now', !!now);
      const a = Math.min(cum, to), b = Math.max(cum, to);
      for (let i = Math.ceil(a / per - 1e-6); i * per <= b + 1e-6; i++) if (i && Math.abs(i) <= n) { const id = ((i % n) + n) % n; if (!seen.has(id)) { seen.add(id); const s = [...st.children].find(e => !e.firstChild); if (s) { s.innerHTML = '<b>⭐</b>'; G.sfx('pop'); } } }
      cum = to; T.style.transform = knob.style.transform = `rotate(${cum}deg)`;
      w.classList.toggle('fit', !!o.glow && cum !== 0 && Math.abs(cum - Math.round(cum / per) * per) < 4);
    };
    const reset = () => { cum = 0; seen = new Set(); w.classList.remove('fit'); T.style.transform = knob.style.transform = 'rotate(0deg)'; [...st.children].forEach(e => { e.innerHTML = ''; }); };
    const ang = e => { const r = w.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
    let raw = 0;
    const up = e => { if (e.pointerId !== pid) return; pid = null; if (o.free()) go(Math.round(raw / step) * step); };
    if (o.free) {
      w.addEventListener('pointerdown', e => { if (pid !== null || !o.free()) return; pid = e.pointerId; last = ang(e); raw = cum; try { w.setPointerCapture(pid); } catch (x) {} });
      w.addEventListener('pointermove', e => { if (e.pointerId !== pid || !o.free()) return; const a = ang(e); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; raw += d; go(raw, true); });
      w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up);
    }
    box.append(w); if (o.stars) box.append(st);
    const btn = G.el('button', 'XH-b', `<svg viewBox="-50 -50 100 100"><path d="M${pt(32, .5)}A32 32 0 1 1 ${pt(32, 5.1)}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M-6 -14L28 0L-6 14Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round" transform="translate(${pt(32, 5.2)}) rotate(${5.65 * 180 / Math.PI})"/></svg>`); btn.setAttribute('aria-label', 'Xoay');
    if (o.free) box.prepend(btn);
    return { box, w, T, knob, btn, go, reset, fits, per, step, next: () => go((Math.round(cum / step) + 1) * step), get cum() { return cum; } };
  }

  function rounds(c, lv) {
    const spin = async (el, r, ms = 750) => { const d = el.parentNode.querySelector('.XH-d'); if (d) { d.style.opacity = r ? 1 : 0; d.style.transform = `rotate(${r}deg)`; } el.style.transform = `rotate(${r}deg)`; await c.nap(ms); };
    // xoay cho tới khi hình khít viền lần nữa
    const khit = k => () => {
      let W; const how = P['q' + 4 / SH[k].n];
      return c.make({
        key: 'khit-' + k, label: `Xoay ${SH[k].t} tới khi khít lại`,
        build(host, api) { const m = () => G.Q._make; W = wheel(k, { size: 440, step: SH[k].n === 4 ? 45 : 90, free: () => !!m() && m().open && !m().guided }); host.append(W.box); api.on(W.btn, W.next); },
        ready: () => W.cum !== 0, check: () => W.fits() || 'no', reset: () => W.reset(), wrong: () => W.go(SH[k].n === 4 ? 45 : 90),
        async solve(fast) { if (fast) return W.go(W.per); while (W.cum < W.per) { W.next(); G.sfx('pop'); await c.nap(650); } },
        ask: () => c.say(P.again), explain: () => c.say([P.notfit, P.more]), brief: () => c.say(P.notfit), after: () => c.say(how),
      });
    };
    // chọn hình xoay một phần tư vòng vẫn y nguyên
    const nao = (k, bad, intro) => () => c.choice({
      key: `phantu-${k}`, label: `Xoay một phần tư vòng vẫn y nguyên: ${SH[k].t}`, scene: G.el('div', 'K3-panel', frac(1, 260)),
      options: [k, ...bad].map((x, i) => ({ x, ok: !i, cls: 'pic', html: face(x) })),
      ask: r => c.say(intro && !r ? [P.quarter, P.which] : P.which),
      explain: async (o, el) => { const t = el.querySelector('.XH-t'); await spin(t, 90); await c.say(diff(o.x)); await spin(t, 0, 300); }, brief: o => c.say(diff(o.x)),
      after: async el => { const t = el && el.querySelector('.XH-t'); if (t) await spin(t, 90); await c.say([same(k), P.know]); },
    });
    const xep = () => { const p1 = (a, b, r) => `<span class="K3-p"><svg viewBox="-64 -64 128 128">${`<g transform="translate(-32 0) scale(.5)">${SH[a].a}</g><g transform="translate(32 0) scale(.5) rotate(${r})">${SH[b].a}</g>`}</svg></span>`;
      return c.sort({
        key: 'xep-phantu', label: 'Xoay một phần tư vòng: y nguyên hay khác đi', scene: G.el('div', '', frac(1, 170)),
        bins: [{ id: 1, html: p1('vuong', 'vuong', 0) + P.eq }, { id: 0, html: p1('ten', 'ten', 90) + P.ne }],
        items: [...any(QUART, 2), ...any(NOQ, 2)].map(k => ({ k, bin: QUART.includes(k) ? 1 : 0, html: face(k) })),
        ask: () => c.say(P.sort),
        explain: async (it, b, api) => { const t = api.el.querySelector('.XH-t'); await spin(t, 90); await c.say(it.bin ? same(it.k) : diff(it.k)); await spin(t, 0, 300); },
        placed: async (it, api) => { api.el.style.visibility = ''; await spin(api.el.querySelector('.XH-t'), 90, 1000); },
      }); };
    // một vòng khít mấy lần; hard: không có ô sao đếm hộ
    const dem = (k, hard) => () => {
      const n = SH[k].n, W = wheel(k, { size: 400, stars: hard ? 0 : 4, glow: true, free: () => { const e = W.box.closest('.K3-scene'), b = e && e.querySelector('.K3-ear'); return !!b && !b.disabled; } });
      W.btn.onclick = () => { if (W.btn.isConnected && !W.box.closest('.K3-scene').querySelector('.K3-ear').disabled) { G.sfx('tap'); W.next(); } };
      return c.choice({
        key: 'dem-' + k, label: `Một vòng, ${SH[k].t} khít mấy lần`, scene: W.box, options: [n, ...any([1, 2, 3, 4].filter(x => x !== n), 2)].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => c.say([P.full, P.times]),
        explain: async () => { W.reset(); await c.say(P.watch); for (let i = 1; i <= n; i++) { W.go(i * W.per); await c.nap(600); await c.say(cap(N[i])); } await c.nap(300); W.reset(); },
        brief: () => c.say(cnt(k)), after: () => c.say([cnt(k), WHY[k]]),
      });
    };
    // đoán hình sau khi xoay
    const doan = (k, q) => () => {
      const W = wheel(k, { size: 340 }), row = G.el('div', 'XH-row'); row.append(W.box, G.el('div', 'K3-panel', frac(q, 170)));
      const knob = async () => { W.knob.style.transform = `rotate(${q * 90}deg)`; await c.nap(700); };
      return c.choice({
        key: `doan-${k}-${q}`, label: `Đoán ${SH[k].t} sau khi xoay ${['', 'một phần tư vòng', 'nửa vòng', 'ba phần tư vòng'][q]}`, scene: row,
        options: [q, ...any([0, 1, 2, 3].filter(x => x !== q), 2)].map(x => ({ x, ok: x === q, cls: 'pic', html: face(k, { r: x * 90, hide: 1 }) })),
        ask: () => c.say(P['guess' + q]), explain: async () => { await c.say(P.knob); await knob(); await c.say(P.top); W.reset(); }, brief: async () => { await knob(); await c.say(P.top); },
        after: async () => { W.reset(); await c.nap(400); W.go(q * 90); await c.nap(700); await c.say(P.topK); },
      });
    };
    // hình xoay đi, phân biệt với hình lật gương
    const guong = k => () => {
      const r = any([90, 180, 270], 1)[0], m = any([0, 90, 180, 270], 2);
      return c.choice({
        key: 'guong-' + k, label: `Tìm ${SH[k].t} đã xoay, không phải lật gương`, scene: G.el('div', 'K3-panel', `<span class="XH-m">${face(k, { hide: 1 })}</span>`),
        options: [[r, 0], [m[0], 1], [m[1], 1]].map(([a, f]) => ({ a, f, ok: !f, cls: 'pic', html: face(k, { r: a, flip: f, hide: 1 }) })),
        ask: () => c.say(P.mir),
        explain: async (o, el) => { const t = el.querySelector('.XH-t'), g = el.querySelector('.XH-g'); g.style.opacity = 1; if (o.a) await spin(t, 0); await c.say([P.flip, P.never]); g.style.opacity = 0; await spin(t, o.a, 300); }, brief: () => c.say(P.flip),
        after: async el => { if (el) { el.querySelector('.XH-g').style.opacity = 1; await spin(el.querySelector('.XH-t'), 0, 800); } await c.say(P.mirK); },
      });
    };
    const timNua = () => {
      const box = G.el('div', 'XH-row', frac(2, 160)), gr = G.el('div', 'XH-gr'); box.append(gr);
      const T = G.shuffle([...any(HY, 3), ...any(HN, 3)]).map(k => { const el = G.el('button', 'XH-box', face(k)); gr.append(el); return { el, k, ok: HY.includes(k) }; }), t = x => x.el.querySelector('.XH-t');
      return c.tap({
        key: 'tim-nua', label: 'Tìm hình xoay nửa vòng vẫn y nguyên', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(x => gr.append(x.el)),
        ask: r => c.say(r ? P.find : [P.half, P.find]), explain: async x => { await spin(t(x), 180); await c.say(diff(x.k)); await spin(t(x), 0, 300); }, found: x => spin(t(x), 180), after: () => c.say(P.know),
      });
    };
    const phaiNua = () => {
      const k = one(ON), a = one(C1), b = one(ONX);
      return c.choice({
        key: 'phainua-' + k, label: `Phải xoay nửa vòng mới khít: ${SH[k].t}`, scene: G.el('div', 'K3-panel', frac(2, 260)), options: [k, a, b].map((x, i) => ({ x, ok: !i, cls: 'pic', html: face(x) })),
        ask: () => c.say(P.must), explain: async (o, el) => { const t = el.querySelector('.XH-t'); await spin(t, o.x === a ? 90 : 180); await c.say(o.x === a ? early(a) : diff(b)); await spin(t, 0, 300); }, brief: o => c.say(o.x === a ? early(a) : diff(b)),
        after: async el => { if (el) { const t = el.querySelector('.XH-t'); await spin(t, 90, 900); await spin(t, 180); } await c.say([same(k), WHY[k]]); },
      });
    };
    if (lv === 1) { const a = any(['thap', 'hoa', 'tron'], 2), b = any(['tim', 'ten', 'nhat'], 2); return [khit(one(['vuong', 'hoa'])), nao(a[0], [b[0]], true), khit(one(C2)), nao(a[1], [b[1]]), khit(one(['tim', 'ten']))]; }
    if (lv === 2) return [xep, dem(one(C1)), doan(one(['ten', 'tim', 'kem']), 1), dem(one(C2)), nao(one(QUART), any(NOQ, 2)), dem('tam')];
    const g = any(CHI, 2);
    return [timNua, guong(g[0]), dem(one(C3), true), phaiNua, doan(one(['ten', 'kem', 'co']), one([2, 3])), guong(g[1])];
  }

  G.Q.add({
    id: 'xoayhinh', fresh: true, area: 'toan', skill: 'toan.xoayhinh', trains: ['toan.hinh'],
    title: 'Chong Chóng Thần Kì', icon: '🎡', who: '🎡',
    story: h => `${h} ơi, chong chóng thần kì đang đố mình đấy!`,
    goals: ['Mình xoay hình cho khít viền mờ nhé.', 'Mình đếm xem một vòng khít mấy lần nhé.', 'Thử thách khó đây! Coi chừng hình bị lật gương nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(WHY), ...[...QUART, ...ON].map(same), ...new Set([...NOQ, ...HN].map(diff)), ...C1.map(early), ...[...C1, ...C2, 'tam', ...C3].map(cnt), ...[1, 2, 3, 4].map(i => cap(N[i]))])],
    _t: { SH, face, turn, CHI },
  });
})();


// ===== Bảng nhiệm vụ (G.quests) — mỗi ngày chọn 3 nhiệm vụ phụ theo sức học của bé, chạy hoàn toàn trên máy =====
// Sức học lấy từ G.skill (skill.js). Môn yếu: nhiệm vụ mức dễ rồi vừa. Môn mạnh: mức nâng cao. Môn chưa đủ dữ liệu: mức dễ, gọi là "Khám phá".
// Bé không bao giờ thấy chữ "yếu": thẻ chỉ ghi "Cần Bum giúp", "Thử thách", "Luyện thêm", "Khám phá".
(function () {
  const G = window.G, Q = G.Q, L = G.learn, LS = G.LS;
  const WHY = {
    weak: { tag: 'Cần giúp', icon: '🤝', col: '#ff9fc4' }, strong: { tag: 'Thử thách', icon: '🔥', col: '#ffb347' },
    mid: { tag: 'Luyện thêm', icon: '💪', col: '#8fd3ff' }, new: { tag: 'Khám phá', icon: '🧭', col: '#a8e6a1' },
  };
  const T = {
    open: 'Các bạn đang nhờ con giúp. Con chọn một nhiệm vụ nhé.', more: 'Giỏi lắm! Con giúp thêm bạn nữa nhé.',
    all: 'Hôm nay con đã giúp hết các bạn rồi. Ngày mai có nhiệm vụ mới nhé.',
    weak: 'Bạn này rất cần con giúp.', strong: 'Đây là thử thách cho người giỏi.', mid: 'Mình luyện thêm nhé.', new: 'Mình cùng khám phá nhé.',
  };
  const EXTRA = ['rb', 've'];                      // môn ngoài lớp học: nhường chỗ cho môn lớp khi chưa đủ dữ liệu
  const REST = 3;                                  // vừa chơi trong 3 ngày thì nhường nhiệm vụ khác
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

  // ---------- trạng thái: bum_quest = { day, picks: [{ id, lv, why, stars }], best: { 'nua1': 3 }, last: { nua: 'YYYY-MM-DD' } }
  let st, fake = {};                               // fake: sức học giả, chỉ dùng ở bản chơi thử
  const load = () => { const o = obj(LS.get('quest', {})); st = { day: o.day || '', picks: Array.isArray(o.picks) ? o.picks : [], best: obj(o.best), last: obj(o.last), sig: o.sig }; };
  load(); document.addEventListener('bum:kid', () => { load(); run = null; close(); });
  const save = () => LS.set('quest', st);

  function levels() {
    let a = []; try { a = G.skill ? G.skill.all() : []; } catch (e) { console.warn('quests', e); }
    if (!a.length) a = Object.keys(L.SUBJECTS).map(id => ({ id, status: 'new', pct: null, hard: [], skills: [] }));
    return a.map(x => (fake[x.id] ? { ...x, status: fake[x.id] } : x));
  }

  // ---------- chọn nhiệm vụ
  const seedOf = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 1000; };
  // môn yếu và môn vừa: ưu tiên nhiệm vụ luyện đúng kỹ năng bé hay sai
  function need(def, a) {
    const has = k => (def.skill === k ? 2 : def.trains.includes(k) ? 1 : 0);
    return a.hard.reduce((s, h) => s + has(h.skill) * h.wrong, 0) + a.skills.reduce((s, k) => s + has(k.id) * (k.n >= 4 ? (1 - k.ok / k.n) * 4 : 0), 0);
  }
  function choose(a, day, used) {
    const recent = id => (st.last[id] && st.last[id] > L.addDays(day, -REST) ? 1 : 0);
    const rank = def => [recent(def.id), def.fresh && !st.last[def.id] ? 0 : 1, a.status === 'strong' ? 0 : -need(def, a), seedOf(day + def.id)];
    const list = Q.mine().filter(q => q.area === a.id && !used.has(q.id)).map(q => [q, rank(q)])
      .sort(([, x], [, y]) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3]);
    if (!list.length) return null;
    const id = list[0][0].id, passed = (st.best[id + 1] || 0) >= 2;
    return { id, why: a.status, lv: a.status === 'strong' ? 3 : a.status === 'mid' || passed ? 2 : 1, stars: 0 };
  }
  // 3 thẻ: môn yếu nhất, một môn mạnh, và môn yếu thứ hai (không có thì môn vừa, rồi môn chưa đủ dữ liệu). Thiếu loại nào thì loại kế thế chỗ
  function pick(day) {
    const all = levels(), by = s => all.filter(a => a.status === s), turn = xs => xs.slice().sort((a, b) => seedOf(day + a.id) - seedOf(day + b.id));
    const weak = by('weak').sort((a, b) => a.pct - b.pct), mid = by('mid').sort((a, b) => a.pct - b.pct), strong = turn(by('strong')), fresh = turn(by('new')).sort((a, b) => EXTRA.includes(a.id) - EXTRA.includes(b.id));
    const first = weak.shift(), rest = turn(weak);              // từ ba môn yếu trở lên thì các môn sau thay phiên nhau
    const slots = [[first, ...mid, ...fresh, ...strong], [...strong, ...mid, ...fresh, ...rest], [...rest, ...mid, ...fresh, ...strong]];
    const used = new Set(), areas = new Set(), out = [];
    for (const s of slots) {
      const a = s.find(x => x && !areas.has(x.id)); if (!a) continue;
      const p = choose(a, day, used); if (p) { out.push(p); used.add(p.id); areas.add(a.id); }
    }
    return out;
  }
  function today() {
    const d = L.today(), good = st.picks.length && st.picks.every(p => p && Q.get(p.id) && G.forKid(Q.get(p.id)) && Q.LEVELS[p.lv] && WHY[p.why]);
    // bản chơi thử: nạp dữ liệu mẫu hoặc xoá thì chọn lại ngay, không đợi hôm sau
    const sig = window.BUM_TRIAL ? levels().map(a => a.id + a.status).join() : '';
    if (st.day !== d || !good || (st.sig || '') !== sig) { st.day = d; st.sig = sig; st.picks = pick(d); save(); }
    return st.picks;
  }
  const left = () => today().filter(p => !p.stars).length;

  // ---------- chạy nhiệm vụ, nhận kết quả
  let run = null;
  function play(id, lv) { close(); run = { id, lv }; window.__shell.runLesson(Q.lesson(id, lv)); }
  document.addEventListener('bum:reward', e => {
    if (!run || e.detail.id !== 'q_' + run.id) return;
    const { id, lv } = run, n = e.detail.stars, p = today().find(x => x.id === id && x.lv === lv); run = null;
    st.best[id + lv] = Math.max(st.best[id + lv] || 0, n); st.last[id] = L.today();
    if (p) p.stars = Math.max(p.stars, n);
    save();
  });

  // ---------- màn bảng nhiệm vụ
  const CSS = `
#questBoard{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;background:#5b3f8c;background-image:radial-gradient(circle at 50% 20%,#8f6fd0,#4a3178)}
#questBoard .qb-t{font-size:46px;font-weight:900;color:#fff;margin:0}
#questBoard .qb-x{position:absolute;right:24px;top:22px;width:92px;height:92px;min-width:0;padding:0}
#questBoard .qb-row{display:flex;gap:34px}
#questBoard .qb-c{position:relative;width:330px;height:452px;padding:0 14px 16px;border-radius:40px;border:7px solid #2b2140;background:#fffaf0;box-shadow:0 12px 0 rgba(20,10,40,.5);display:flex;flex-direction:column;align-items:center;justify-content:space-between;animation:qb-in .45s ease-out backwards;overflow:hidden}
#questBoard .qb-c:active{transform:translateY(6px)}
#questBoard .qb-w{align-self:stretch;margin:0 -14px;padding:9px 0;font-size:30px;font-weight:900;border-bottom:6px solid #2b2140}
#questBoard .qb-p{font-size:150px;line-height:1.1}
#questBoard .qb-n{font-size:33px;font-weight:900;line-height:1.15;min-height:76px;display:flex;align-items:center;text-align:center}
#questBoard .qb-a{font-size:25px;font-weight:800;color:#6a5f80}
#questBoard .qb-c.ok .qb-p,#questBoard .qb-c.ok .qb-n{opacity:.45}
#questBoard .qb-s{position:absolute;left:0;right:0;top:150px;font-size:66px;transform:rotate(-8deg);filter:drop-shadow(0 4px 0 #2b2140)}
#questBoard .qb-try{position:absolute;left:24px;bottom:18px;min-height:60px;font-size:24px;padding:6px 20px}
#questBoard .qb-all{width:1180px;height:620px;overflow:auto;background:#fffaf0;border-radius:30px;padding:20px 26px;font-size:23px;touch-action:pan-y}
#questBoard .qb-all h3{margin:16px 0 8px;font-size:27px;display:flex;align-items:center;gap:14px}
#questBoard .qb-all button{border:3px solid #2b2140;border-radius:16px;background:#fff;padding:6px 14px;font-weight:800;min-height:52px}
#questBoard .qb-all button.sel{background:#ffd23f}
#questBoard .qb-all p{margin:7px 0;display:flex;align-items:center;gap:10px}
#questBoard .qb-all p b{flex:1}
@keyframes qb-in{from{transform:translateY(60px) scale(.9);opacity:0}}
`;
  let box = null, since = 0;
  const btn = (cls, html, label, fn) => { const b = G.el('button', cls, html); b.setAttribute('aria-label', label); b.onclick = () => { if (Date.now() - since < 600) return; G.sfx('tap'); fn(); }; return b; };
  function close() { if (box) { box.remove(); box = null; } }
  function leave() { G.stop(); close(); window.__shell.goMap({ instant: true }); }
  function frame(title) {
    close(); since = Date.now();
    if (!document.getElementById('qb-css')) { const s = G.el('style', '', CSS); s.id = 'qb-css'; document.head.appendChild(s); }
    box = G.el('div'); box.id = 'questBoard';
    box.append(G.el('h2', 'qb-t', title), btn('g-btn qb-x', '✖', 'Đóng', leave));
    document.body.appendChild(box);
  }
  function open() {
    const picks = today(), n = left();
    frame('📜 Bảng nhiệm vụ');
    const row = G.el('div', 'qb-row'); let going = false; box.appendChild(row);
    picks.forEach((p, i) => {
      const d = Q.get(p.id), w = WHY[p.why], a = L.SUBJECTS[d.area];
      const c = btn('qb-c' + (p.stars ? ' ok' : ''), `<div class="qb-w" style="background:${w.col}">${w.icon} ${w.tag}</div><div class="qb-p">${d.who}</div><div class="qb-n">${d.title}</div><div class="qb-a">${a.icon} ${a.name} · ${Q.LEVELS[p.lv]}</div>${p.stars ? `<div class="qb-s">${'⭐'.repeat(p.stars)}</div>` : ''}`, d.title, async () => {
        if (going) return; going = true;
        const here = box; await G.say([d.title, T[p.why]]);
        if (box === here) play(p.id, p.lv);
      });
      c.style.animationDelay = i * 0.12 + 's'; row.appendChild(c);
    });
    if (window.BUM_TRIAL) box.appendChild(btn('g-btn qb-try', '🧪 Thử tất cả nhiệm vụ', 'Thử tất cả nhiệm vụ', trial));
    G.say(!n ? T.all : n < picks.length ? T.more : T.open);
  }

  // ---------- chỉ ở bản chơi thử (window.BUM_TRIAL): chơi nhiệm vụ bất kỳ, giả sức học để xem bảng chọn gì
  function trial() {
    G.stop(); frame('🧪 Thử nhiệm vụ');
    const all = G.el('div', 'qb-all', '<div>Bấm Yếu, Vừa hoặc Mạnh ở từng môn rồi mở lại bảng để xem game chọn nhiệm vụ nào. Phần này không có trong bản của bé.</div>'); box.appendChild(all);
    all.appendChild(btn('', '📜 Mở bảng với sức học đang chọn', 'Mở bảng', () => { st.day = ''; open(); }));
    for (const id of Object.keys(L.SUBJECTS)) {
      const s = L.SUBJECTS[id], h = G.el('h3', '', `<span>${s.icon} ${s.name}</span>`), opts = [['', 'Thật'], ['weak', 'Yếu'], ['mid', 'Vừa'], ['strong', 'Mạnh']].map(([v, name]) => [v, btn('', name, `${s.name}: ${name}`, () => { if (v) fake[id] = v; else delete fake[id]; paint(); })]);
      const paint = () => opts.forEach(([v, b]) => b.classList.toggle('sel', (fake[id] || '') === v));
      h.append(...opts.map(o => o[1])); paint(); all.appendChild(h);
      for (const q of Q.mine().filter(x => x.area === id)) {
        const p = G.el('p', '', `<span>${q.icon}</span><b>${q.title}</b>`);
        for (const lv of [1, 2, 3]) p.appendChild(btn('', Q.LEVELS[lv], `${q.title}: ${Q.LEVELS[lv]}`, () => play(q.id, lv)));
        all.appendChild(p);
      }
    }
  }

  G.mapSide({ id: 'quest', order: 2, icon: '📜', label: 'Nhiệm vụ', show: () => Q.mine().length > 0, count: left, call: () => left() > 0, tap: open });
  G.addPhrases(() => Object.values(T));
  G.quests = { open, close, today, left, play, pick, T, _fake: f => { fake = f; st.day = ''; }, get state() { return st; } };
})();


// ===== Thư viện theo môn (📚 trên bản đồ) — mọi bài và nhiệm vụ phụ, xếp theo môn học. Nạp sau quest*.js =====
// Môn lấy từ kho câu hỏi của bài (G.learn.bank), cùng bảy môn với báo cáo tuần và nhiệm vụ phụ, nên bài mới tự vào đúng môn.
// Bài dạy hai môn (vd. Trạm Trái Đất: khoa học và từ tiếng Anh) hiện ở cả hai.
(function () {
  const G = window.G, Q = G.Q, L = G.learn, $ = s => document.querySelector(s);
  const MIX = 'mix';                                // bài ôn trộn nhiều môn, hoặc bài chưa khai báo kho câu hỏi
  const FIX = { launch: [MIX], story: ['kn', 'tv'] };   // chỗ kho câu hỏi không nói đủ: launch trộn câu của 5 đảo; story vừa nhớ truyện vừa kể
  const COL = { tv: '#ffd3df', phonics: '#ffe2b0', en: '#cdeaff', so: '#d9f3c4', toan: '#fff0a6', kh: '#c9f2e6', kn: '#e4d8ff', rb: '#cfd8e6', ve: '#ffd9c2', mix: '#e6e1ee' };
  const SAY = {
    tv: 'Môn tiếng Việt.', phonics: 'Môn ghép âm tiếng Anh.', en: 'Môn tiếng Anh.', so: 'Môn số học.', toan: 'Môn toán.', kh: 'Môn khoa học.', kn: 'Môn kỹ năng.', rb: 'Môn robot.', ve: 'Môn vẽ.', mix: 'Ôn tập nhiều môn.',
  };
  const T = { home: 'Con muốn chơi môn nào?', pick: 'Con chọn một trò nhé.' };
  const subs = () => G.skill.areas().map(a => ({ id: a.id, name: a.name, icon: a.icon })).concat({ id: MIX, name: 'Ôn tập', icon: '🚀' });

  function subsOf(l) {
    if (FIX[l.id]) return FIX[l.id];
    const n = {}; L.items({ lesson: l.id }).forEach(i => { const s = L.subOf(i.skill); n[s] = (n[s] || 0) + 1; });
    const s = Object.keys(n).sort((a, b) => n[b] - n[a]);
    return s.length ? s : [MIX];
  }
  function games(sub) {
    const les = G.LESSONS.filter(l => G.forKid(l)).map(l => ({ l, s: subsOf(l) })).filter(x => x.s.includes(sub)).sort((a, b) => a.s.indexOf(sub) - b.s.indexOf(sub) || (a.l.chapter || 1) - (b.l.chapter || 1)).map(x => x.l);
    return { les, quests: Q.mine().filter(q => q.area === sub) };
  }
  const best = (id, lv) => (G.quests.state.best || {})[id + lv] || 0;
  const levelOf = id => (best(id, 1) < 2 ? 1 : best(id, 2) < 2 ? 2 : 3);     // đạt 2 sao thì lần sau lên mức kế

  const CSS = `
#lib{background:rgba(43,33,64,.72);z-index:60}
#lib .lb{position:absolute;inset:20px 34px;background:#fffaf0;border-radius:34px;padding:16px 26px 20px;display:flex;flex-direction:column;gap:12px;color:#2b2140}
#lib .lb-h{display:flex;align-items:center;gap:18px;font-size:40px;font-weight:900}
#lib .lb-h b{flex:1}
#lib .lb-home{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr;gap:20px;padding-bottom:8px}
#lib .lb-s{position:relative;border-radius:34px;border:6px solid #2b2140;box-shadow:0 8px 0 #2b2140;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:37px;font-weight:900;line-height:1.2}
#lib .lb-s .i{font-size:104px;line-height:1.2}
#lib .lb-s small{font-size:23px;font-weight:700;color:#5d5273}
#lib .many .lb-s{font-size:31px}#lib .many .lb-s .i{font-size:88px}
#lib .lb-list{flex:1;min-height:0;overflow:auto;touch-action:pan-y;padding:0 4px 10px}
#lib h3{margin:6px 0 8px;font-size:26px}
#lib .lb-g{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-bottom:12px}
#lib .lb-i{position:relative;height:153px;border-radius:26px;border:4px solid #2b2140;box-shadow:0 6px 0 rgba(43,33,64,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:22px;font-weight:800;line-height:1.12;padding:6px 8px;text-align:center}
#lib .lb-i .i{font-size:50px;line-height:1.15}
#lib .lb-i small{font-size:18px;font-weight:700;color:#5d5273}
#lib .lb-i .k{position:absolute;top:4px;left:8px;font-size:28px}
#lib .new{position:absolute;top:6px;right:8px;background:#ff4f7b;color:#fff;border-radius:14px;padding:2px 11px 4px;font-size:18px;font-weight:900}
#lib .lb-s:active,#lib .lb-i:active{transform:translateY(5px);box-shadow:none}
#lib .big .lb-g{grid-template-columns:repeat(4,1fr);gap:18px}
#lib .big .lb-i{height:222px;font-size:28px}#lib .big .lb-i .i{font-size:92px}#lib .big .lb-i small{font-size:22px}
#lib .lb-i.on{background:#ffd23f!important}`;

  let since = 0, busy = false, turn = 0;
  const btn = (cls, html, label, fn, always) => {   // always: bấm được cả khi đang đọc tên trò (quay lại, đóng)
    const b = G.el('button', cls, html); b.setAttribute('aria-label', label);
    b.onclick = () => { if ((busy && !always) || Date.now() - since < 600) return; G.sfx('tap'); fn(b); }; return b;
  };
  function frame(title, back) {
    since = Date.now(); busy = false; turn++;
    const box = G.el('div', 'lb'), h = G.el('div', 'lb-h');
    if (back) h.append(btn('ibtn', '⬅️', 'Chọn môn khác', back, true));
    h.append(G.el('b', '', title), btn('ibtn', '✖', 'Đóng', () => { turn++; G.stop(); window.__shell.goMap({ instant: true }); }, true));
    box.append(h); $('#lib').replaceChildren(box);
    return box;
  }
  const isNew = q => q.fresh && !G.quests.state.last[q.id], NEW = '<span class="new">Mới</span>';      // nhiệm vụ mới, bé chưa chơi lần nào
  function home() {
    const g = G.el('div', 'lb-home');
    for (const s of subs()) {
      const { les, quests } = games(s.id), n = les.length + quests.length; if (!n) continue;
      const b = btn('lb-s', `<span class="i">${s.icon}</span>${s.name}<small>${n} trò chơi</small>${quests.some(isNew) ? NEW : ''}`, s.name, () => subject(s)); b.dataset.sub = s.id; b.style.background = COL[s.id] || COL.mix; g.append(b);
    }
    g.style.gridTemplateColumns = `repeat(${Math.max(2, Math.ceil(g.children.length / 2))},1fr)`;
    if (g.children.length > 8) g.classList.add('many');
    frame('📚 Chọn môn học').append(g); G.say(T.home);
  }
  function subject(s) {
    const { les, quests } = games(s.id), list = G.el('div', 'lb-list' + (Math.max(les.length, quests.length) <= 4 ? ' big' : ''));   // môn ít trò thì ô to
    // đọc tên trò rồi mới vào; bé đóng hoặc quay lại giữa chừng thì thôi
    const start = (title, run) => async b => { busy = true; b.classList.add('on'); const my = turn; await G.say(title); if (my === turn && $('#lib').classList.contains('on')) { busy = false; run(); } };
    const sec = (name, xs) => { if (!xs.length) return; const g = G.el('div', 'lb-g'); xs.forEach(x => { x.style.background = COL[s.id] || COL.mix; g.append(x); }); list.append(G.el('h3', '', name), g); };
    sec('Bài học', les.map(l => { const b = btn('lb-i', `${G.state.keys.includes(l.id) ? '<span class="k">🔑</span>' : ''}<span class="i">${l.icon || '⭐'}</span>${l.title}`, l.title, start(l.title, () => window.__shell.runLesson(l))); b.dataset.id = l.id; return b; }));
    sec('Nhiệm vụ', [...quests.filter(isNew), ...quests.filter(q => !isNew(q))].map(q => {
      const lv = levelOf(q.id), st = Math.max(best(q.id, 1), best(q.id, 2), best(q.id, 3));
      const b = btn('lb-i', `<span class="i">${q.icon}</span>${q.title}<small>${Q.LEVELS[lv]}${st ? ' ' + '⭐'.repeat(st) : ''}</small>${isNew(q) ? NEW : ''}`, q.title, start(q.title, () => G.quests.play(q.id, lv))); b.dataset.quest = q.id; return b;
    }));
    frame(`${s.icon} ${s.name}`, home).append(list); G.say([SAY[s.id], T.pick]);
  }
  function open() { window.__shell.show('lib'); home(); }

  document.head.append(G.el('style', '', CSS));
  G.addPhrases(() => [...Object.values(SAY), ...Object.values(T), ...G.LESSONS.filter(l => G.forKid(l)).map(l => l.title)]);
  G.library = { open, games, subsOf, subs };
})();


// ===== Sao lưu tiến độ ra file và khôi phục (góc ba mẹ) =====
// Tiến độ chỉ nằm trong localStorage: xoá dữ liệu trang là mất, nên file phải nằm ngoài trang (thư mục Tải xuống).
// File là chữ JSON { app, v, at, ban, data: { khoá: chuỗi } }, đuôi .txt để Android mở và gửi được. Lấy mọi khoá bum_*, bean_*, nên khoá mới của game tự có trong file.
// KHÔNG lấy: ảnh mặt bé, ảnh chụp trong phố nếu bé đang dùng ảnh mặt, giờ chơi hôm nay, mã nối email (bb_mail).
// Khôi phục: ghi tạm vào sessionStorage 'bb_nap' rồi nạp lại trang; core.js đổ vào localStorage trước khi game đọc, để không phần nào kịp ghi đè.
(function () {
  const G = window.G, APP = 'duong-pho-vui-ve', TRUOC = 'bb_truoc', LUU = 'bb_luu', MAX = 6e6, $ = s => document.querySelector(s);
  const KHOA = /^(bum|bean)_[a-z0-9_]{1,60}$/i, BO = /^(bum|bean)_(playtime|trial_\w+)$/;
  const doc = (d, k) => { try { return JSON.parse(d[k]); } catch (e) { return null; } };
  const ngay = t => { const d = new Date(t), p = x => String(x).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())} ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
  const tenFile = () => { const d = new Date(), p = x => String(x).padStart(2, '0'); return `tien-do-bum-bean-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.txt`; };

  // anh: giữ cả ảnh (chỉ dùng cho bản "trước khi khôi phục", không ra khỏi máy)
  function gom(anh) {
    const o = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (KHOA.test(k) && !BO.test(k)) o[k] = localStorage.getItem(k); }
    if (!anh) {
      let mat = false;
      for (const k of ['bum_state', 'bean_state']) { const s = doc(o, k); if (!s) continue; for (const l of [s.look, s.sibLook]) if (l && l.faceImg) { mat = true; l.faceImg = null; } o[k] = JSON.stringify(s); }
      if (mat) for (const k of ['bum_city_nhiepanh', 'bean_city_nhiepanh']) delete o[k];
    }
    return o;
  }
  const goi = () => JSON.stringify({ app: APP, v: 1, at: Date.now(), ban: window.SOBAN || '', data: gom() });

  // chữ trong file -> gói đã kiểm, hoặc ném câu báo cho ba mẹ
  function mo(t) {
    let f; try { f = JSON.parse(t); } catch (e) { throw 'File này không đọc được, có thể bị hỏng hoặc chọn nhầm file.'; }
    if (!f || f.app !== APP || !f.data || typeof f.data !== 'object') throw 'Đây không phải file sao lưu của game.';
    if (f.v !== 1) throw 'File này của bản game mới hơn. Bấm 🔄 Cập nhật rồi thử lại.';
    const data = {};
    for (const [k, v] of Object.entries(f.data)) { if (!KHOA.test(k) || BO.test(k)) continue; if (typeof v !== 'string') throw 'File sao lưu bị hỏng.'; try { JSON.parse(v); } catch (e) { throw 'File sao lưu bị hỏng.'; } data[k] = v; }
    const co = ['bum', 'bean'].filter(b => { const s = doc(data, b + '_state'); return s && typeof s === 'object' && !Array.isArray(s); });
    if (!co.length) throw 'File này không có tiến độ của bé nào.';
    return { at: +f.at || 0, data, co };
  }
  const tom = (d, b) => {
    const s = doc(d, b + '_state') || {}, c = doc(d, b + '_city') || {}, t = b === 'bum' ? doc(d, 'bum_city_tranh') : doc(d, 'bean_city_mina');
    const n = (Array.isArray(s.keys) ? s.keys.length : 0), m = c.last && typeof c.last === 'object' ? Object.keys(c.last).length : 0;
    return `⭐ ${+s.stars || 0} sao, ${n} bài, ${m} nhiệm vụ trong phố` + (t ? (b === 'bum' ? `, 🧩 ${+t.n || 0} mảnh tranh` : `, ${Array.isArray(t.co) ? t.co.length : 0} hình dán`) : '');
  };

  // ---------- lưu: G.luuFile đổi được (bản chơi thử trên artifact có cách tải file riêng)
  G.luuFile = async (ten, chu) => {
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([chu], { type: 'text/plain' }));
    a.href = u; a.download = ten; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60e3);
  };
  const file = () => new File([goi()], tenFile(), { type: 'text/plain' });
  const guiDuoc = () => { try { return !!navigator.canShare && navigator.canShare({ files: [new File(['a'], 'a.txt', { type: 'text/plain' })] }); } catch (e) { return false; } };
  const daLuu = () => { try { localStorage.setItem(LUU, Date.now()); } catch (e) {} };

  // ---------- khôi phục
  function nap(data, be) {
    try { localStorage.setItem(TRUOC, JSON.stringify({ at: Date.now(), be, data: gom(true) })); } catch (e) { try { localStorage.removeItem(TRUOC); } catch (x) {} throw 'Máy hết chỗ trống nên chưa khôi phục. Tiến độ trong máy vẫn như cũ.'; }
    chuyen({ data, be });
  }
  function chuyen(o) {
    try { sessionStorage.setItem('bb_nap', JSON.stringify(o)); } catch (e) { throw 'Máy hết chỗ trống nên chưa khôi phục. Tiến độ trong máy vẫn như cũ.'; }
    location.reload();
  }
  const truoc = () => { try { const o = JSON.parse(localStorage.getItem(TRUOC)); return o && o.data && Date.now() - o.at < 14 * 864e5 ? o : null; } catch (e) { return null; } };

  // ---------- giao diện
  let o, cho = null;                                            // cho: gói vừa mở, đợi ba mẹ đồng ý
  const nut = (id, chu, k) => { const b = document.createElement('button'); b.dataset.sl = id; b.textContent = chu; if (k) b.className = k; return b; };
  const dong = (chu, dam) => { const p = document.createElement('p'); p.textContent = chu; if (dam) p.style.fontWeight = 800; return p; };
  function ve(bao) {
    const nay = gom(), kq = o.querySelector('.slb'), hang = o.querySelector('.row'); kq.textContent = ''; hang.textContent = '';
    if (cho) {
      kq.append(dong(`File lưu lúc ${ngay(cho.at)}. Khôi phục sẽ thay tiến độ đang có trong máy.`, true));
      for (const b of cho.co) kq.append(dong(`${G.kidName(b)} trong máy: ${tom(nay, b)}`), dong(`${G.kidName(b)} trong file: ${tom(cho.data, b)}`));
      if (cho.co.length > 1) hang.append(nut('ca', 'Khôi phục cả hai bé', 'di'));
      for (const b of cho.co) hang.append(nut(b, `Chỉ ${G.kidName(b)}`, cho.co.length > 1 ? '' : 'di'));
      hang.append(nut('thoi', 'Thôi'));
    } else {
      let l = 0; try { l = +localStorage.getItem(LUU) || 0; } catch (e) {}
      kq.append(dong(bao || (l ? `Lần lưu gần nhất: ${ngay(l)}.` : 'Chưa lưu lần nào. Nên lưu mỗi tuần một lần.'), !!bao));
      hang.append(nut('luu', '💾 Lưu ra file')); if (guiDuoc()) hang.append(nut('gui', '📤 Gửi file đi')); hang.append(nut('mo', '📂 Khôi phục từ file'));
      if (truoc()) hang.append(nut('lui', '↩️ Bỏ lần khôi phục vừa rồi'));
    }
  }
  async function bam(id) {
    G.sfx('tap');
    if (id === 'luu') { try { await G.luuFile(tenFile(), goi()); daLuu(); ve('Đã lưu. File nằm trong thư mục Tải xuống (Download) của máy.'); } catch (e) { ve('Chưa lưu được file.'); } }
    else if (id === 'gui') { try { await navigator.share({ files: [file()] }); daLuu(); ve('Đã gửi file.'); } catch (e) { ve(e && e.name === 'AbortError' ? '' : 'Chưa gửi được. Dùng nút Lưu ra file nhé.'); } }
    else if (id === 'mo') { const i = o.querySelector('input'); i.value = ''; i.click(); }
    else if (id === 'thoi') { cho = null; ve(); }
    else if (id === 'lui') { const t = truoc(); if (t) try { localStorage.removeItem(TRUOC); chuyen({ data: t.data, be: t.be, anh: true }); } catch (e) { ve(e); } }
    else if (cho) { const c = cho; cho = null; try { nap(c.data, id === 'ca' ? c.co : [id]); } catch (e) { ve(e); } }
  }
  function init() {
    const st = document.createElement('style'); st.textContent = '#saoluu p{margin:4px 0;font-size:21px}#parent #saoluu .di{background:#7ed957}#slbao{position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:8;background:#fffaf0;border:5px solid #2b2140;border-radius:24px;padding:10px 26px;font-size:28px;font-weight:800;color:#2b2140}'; document.head.appendChild(st);
    o = $('#saoluu'); if (!o) return;
    o.innerHTML = '<label>Sao lưu tiến độ của hai bé (sao, đồ, bài học, truyện)</label><div class="slb" role="status"></div><div class="row" style="justify-content:flex-start;margin-top:8px"></div><input type="file" accept=".txt,.json,text/plain,application/json" hidden>';
    o.addEventListener('click', e => { const b = e.target.closest('[data-sl]'); if (b) bam(b.dataset.sl); });
    o.querySelector('input').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try { if (f.size > MAX) throw 'File này quá lớn, không phải file sao lưu của game.'; cho = mo(await f.text()); ve(); } catch (x) { cho = null; ve(typeof x === 'string' ? x : 'Không mở được file này.'); }
      o.scrollIntoView({ block: 'center' });
    });
    new MutationObserver(() => { if ($('#parent').classList.contains('on')) { if (!o.dataset.mo) { o.dataset.mo = 1; cho = null; ve(); } } else delete o.dataset.mo; }).observe($('#parent'), { attributeFilter: ['class'] });
    let kq = ''; try { kq = sessionStorage.getItem('bb_nap_kq'); sessionStorage.removeItem('bb_nap_kq'); } catch (e) {}
    if (kq) { const b = document.createElement('div'); b.id = 'slbao'; b.setAttribute('role', 'status'); b.textContent = kq === 'xong' ? 'Đã khôi phục tiến độ ✓' : 'Chưa khôi phục được. Tiến độ trong máy vẫn như cũ.'; $('#splash').appendChild(b); setTimeout(() => b.remove(), 7000); }
  }
  G.saoluu = { goi, mo, gom };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


// ===== Thành phố 3D nhập vai (G.CITY): khung đăng ký và cọ vẽ hình khối =====
// Mỗi khu, nhân vật, xe, nhiệm vụ nằm ở file riêng city_b_*, city_n_*, city_v_*, city_m_*. Luật và cách viết: SPEC_CITY.md.
(function () {
  const G = window.G, C = (G.CITY = { blocks: {}, npcs: {}, cars: {}, toys: {}, missions: [], ready: false });
  // Bàn cờ 5x5 ô phố, mỗi ô 36, đường rộng 12. Trục x sang phải (đông), z xuống dưới (nam), y lên cao.
  C.N = 5; C.B = 36; C.R = 12; C.STEP = 48; C.H0 = 126; C.HALF = 258;                   // H0: nửa phố trong (25 khu), HALF: nửa cả bản đồ (thêm 8 vùng ngoài)
  C.mid = i => (i - 2) * C.STEP;                                      // tâm ô phố thứ i
  C.road = i => -120 + i * C.STEP;                                    // tim đường thứ i (0..5)
  const need = (o, ks, what) => ks.forEach(k => { if (o[k] == null) throw new Error(`${what} ${o.id}: thiếu ${k}`); });

  C.block = d => { need(d, ['id', 'at', 'name', 'icon', 'build'], 'Khu phố'); C.blocks[d.id] = d; d.x = C.mid(d.at[0]); d.z = C.mid(d.at[1]); };
  C.npc = d => { need(d, ['id', 'name', 'block', 'at', 'look'], 'Nhân vật'); C.npcs[d.id] = d; };
  C.car = d => { need(d, ['id', 'name', 'icon', 'build'], 'Xe'); C.cars[d.id] = d; };
  // trò chơi tự do trong phố: đứng gần thì hiện nút, bấm là chơi. run(m) có m.prop, m.say, m.shot, m.tween, m.walk, m.jump… như nhiệm vụ
  C.toy = d => { need(d, ['id', 'block', 'at', 'icon', 'name', 'run'], 'Trò trong phố'); C.toys[d.id] = d; };
  // hệ thống chạy ngầm của thành phố (thời tiết, âm thanh, người đi bộ…): init() chạy một lần sau khi phố dựng xong, open()/close() mỗi lần vào, ra, tick(now, dt) mỗi hình
  C.syss = {}; C.sys = d => { need(d, ['id'], 'Hệ thống'); C.syss[d.id] = d; };
  C.sysDo = (k, ...a) => { for (const d of Object.values(C.syss)) if (d[k] && !d.dead) try { d[k](...a); } catch (e) { d.dead = k === 'tick' || k === 'init'; console.error(`Hệ thống ${d.id} ${k}`, e); } };
  // trong nhà: { id, block, door: [x, z] trong khu, icon, name, size: [rộng, sâu], wall, floor, build(p), people: [{ look, at, face, anim? }], spots: [{ id, at, icon, name, r?, run(m, y), lines? }] }
  C.rooms = {}; C.room = d => { need(d, ['id', 'block', 'door', 'icon', 'name', 'build', 'spots'], 'Phòng'); d.size = d.size || [20, 14]; C.rooms[d.id] = d; d.spots.forEach(s => C.toy({ kid: 'both', ...s, id: d.id + '_' + s.id, block: d.block, room: d })); };
  C.mission = d => {
    need(d, ['id', 'kid', 'area', 'skill', 'title', 'icon', 'giver', 'story', 'steps', 'lines', 'end'], 'Nhiệm vụ');
    if (!G.learn.SUBJECTS[d.area]) throw new Error(`Nhiệm vụ ${d.id}: môn lạ ${d.area}`);
    if (!G.learn.SKILLS[d.skill]) throw new Error(`Nhiệm vụ ${d.id}: kỹ năng lạ ${d.skill}`);
    C.missions = C.missions.filter(x => x.id !== d.id); C.missions.push(d);
  };
  C.EN = s => '[en]' + s;

  // ---------- cọ vẽ: mọi hình khối của một khu gộp thành MỘT hình (màu ghi vào đỉnh), nên vẽ bao nhiêu mảnh cũng chỉ tốn một lượt vẽ
  const unit = {}, PI = Math.PI;
  const U = (k, f) => unit[k] || (unit[k] = f(window.THREE));
  const geoBox = () => U('box', T => new T.BoxGeometry(1, 1, 1).translate(0, .5, 0));
  const geoCyl = (k, seg, open) => U(`cyl${k.toFixed(2)}_${seg}_${open ? 1 : 0}`, T => new T.CylinderGeometry(k, 1, 1, seg, 1, !!open).translate(0, .5, 0));
  const geoBall = seg => U('ball' + seg, T => new T.SphereGeometry(1, seg, Math.max(5, Math.round(seg * .7))));
  const geoTorus = (k, seg) => U(`tor${k.toFixed(2)}_${seg}`, T => new T.TorusGeometry(1, k, 6, seg));
  const geoRoof = () => U('roof', T => {
    const s = new T.Shape([[-.5, 0], [.5, 0], [0, 1]].map(a => new T.Vector2(...a)));
    return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5);
  });
  // hộp vát cạnh
  function geoSoft(w, h, d, b) {
    return U(`soft${[w, h, d, b].map(v => v.toFixed(2)).join('_')}`, T => {
      const g = new T.BoxGeometry(w, h, d, 3, 3, 3), P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3();
      const lim = [w / 2 - b, h / 2 - b, d / 2 - b], snap = (a, k, s) => { const e = s / 2; return Math.abs(Math.abs(a) - e) < 1e-4 ? a : Math.sign(a) * lim[k]; };
      for (let i = 0; i < P.count; i++) {
        v.set(snap(P.getX(i), 0, w), snap(P.getY(i), 1, h), snap(P.getZ(i), 2, d));
        c.set(...['x', 'y', 'z'].map((a, k) => Math.max(-lim[k], Math.min(lim[k], v[a]))));
        v.sub(c); const n = v.length(); if (n > 1e-5) v.multiplyScalar(1 / n); N.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(b).add(c); P.setXYZ(i, v.x, v.y, v.z);
      }
      return g.translate(0, h / 2, 0);
    });
  }

  class Paint {
    constructor(o = {}) {
      const T = window.THREE; this.T = T; this.P = []; this.N = []; this.K = []; this.I = []; this.sg = { P: [], V: [], I: [] };
      this.solids = []; this.parts = []; this.marks = []; this.M = new T.Matrix4(); this.o = o; this._v = new T.Vector3(); this._c = new T.Color(); this._e = new T.Euler(); this._q = new T.Quaternion();
    }
    // ---- vẽ một hình đơn vị g với vị trí, góc xoay (rad), cỡ
    raw(g, x, y, z, sx, sy, sz, color, o = {}) {
      const T = this.T, m = new T.Matrix4().compose(this._v.set(x, y, z).clone(), this._q.setFromEuler(this._e.set(o.rx || 0, o.ry || 0, o.rz || 0)).clone(), new T.Vector3(sx, sy, sz)).premultiply(this.M);
      const nm = new T.Matrix3().getNormalMatrix(m), p = g.attributes.position, n = g.attributes.normal, base = this.P.length / 3, v = this._v;
      const c = this._c.set(color), c2 = o.top ? new T.Color(o.top) : null; g.boundingBox || g.computeBoundingBox(); const y0 = g.boundingBox.min.y, hh = g.boundingBox.max.y - y0 || 1;
      for (let i = 0; i < p.count; i++) {
        const u = (p.getY(i) - y0) / hh, s = o.flat ? 1 : .84 + .16 * Math.min(1, u * 1.6);               // chân hình tối hơn một chút cho có khối
        v.fromBufferAttribute(p, i).applyMatrix4(m); this.P.push(v.x, v.y, v.z);
        v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); this.N.push(v.x, v.y, v.z);
        const r = c2 ? c.r + (c2.r - c.r) * u : c.r, gg = c2 ? c.g + (c2.g - c.g) * u : c.g, b = c2 ? c.b + (c2.b - c.b) * u : c.b;
        this.K.push(r * s, gg * s, b * s);
      }
      if (g.index) for (let i = 0; i < g.index.count; i++) this.I.push(base + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.I.push(base + i);
      return this;
    }
    // ---- khối cơ bản: (x, y, z) là TÂM ĐÁY. o: { rx, ry, rz, top: màu trên đỉnh (chuyển màu), solid: true = không đi xuyên }
    box(x, y, z, w, h, d, color, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(geoBox(), x, y, z, w, h, d, color, o); }
    soft(x, y, z, w, h, d, color, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(geoSoft(w, h, d, Math.min(o.b || .25, w / 2.2, h / 2.2, d / 2.2)), x, y, z, 1, 1, 1, color, o); }
    cyl(x, y, z, r, h, color, o = {}) { if (o.solid) this.post(x, z, r); return this.raw(geoCyl(o.r2 == null ? 1 : o.r2 / r, o.seg || 14, o.open), x, y, z, r, h, r, color, o); }
    cone(x, y, z, r, h, color, o = {}) { return this.cyl(x, y, z, r, h, color, { ...o, r2: 0 }); }
    ball(x, y, z, r, color, o = {}) { return this.raw(geoBall(o.seg || 12), x, y, z, r, o.ry2 || r * (o.sy || 1), r * (o.sz || 1), color, o); }   // (x,y,z) là TÂM quả cầu; sy, sz: bẹp
    ring(x, y, z, r, k, color, o = {}) { return this.raw(geoTorus(k / r, o.seg || 20), x, y, z, r, r, r, color, o); }        // vòng đứng, mặt hướng nam; nằm: rx: Math.PI/2
    roof(x, y, z, w, h, d, color, o = {}) { return this.raw(geoRoof(), x, y, z, w, h, d, color, o); }                       // mái chữ A, sống mái chạy theo trục z; ry: Math.PI/2 để xoay
    disc(x, z, r, color, y = .06, o = {}) { return this.raw(geoCyl(1, o.seg || 24), x, y - .05, z, r, .05, r, color, { flat: 1, ...o }); }
    slab(x, z, w, d, color, y = .05, o = {}) { return this.raw(geoBox(), x, y - .05, z, w, .05, d, color, { flat: 1, ...o }); }   // tấm lát nền
    at(x, y, z, ry, fn, s = 1) {                                                                        // vẽ trong hệ toạ độ con
      const T = this.T, old = this.M; this.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry || 0, 0)), new T.Vector3(s, s, s)));
      fn(this); this.M = old; return this;
    }
    // ---- vật cản
    solid(x, z, w, d) { const v = this._v, xs = [], zs = []; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v.set(x + a * w / 2, 0, z + b * d / 2).applyMatrix4(this.M); xs.push(v.x); zs.push(v.z); } this.solids.push({ x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }); return this; }
    post(x, z, r) { const v = this._v.set(x, 0, z).applyMatrix4(this.M); this.solids.push({ x: v.x, z: v.z, r }); return this; }
    mark(kind, x, y, z, ry = 0) { const v = this._v.set(x, y, z).applyMatrix4(this.M), e = this.M.elements; this.marks.push({ kind, x: v.x, y: v.y, z: v.z, ry: ry + Math.atan2(e[8], e[0]) }); return this; }   // mốc cho hệ thống khác dùng: 'lamp' (bóng đèn), 'win' (cửa sổ)
    // ---- biển chữ, hình: dùng chung một tấm ảnh lớn. what: chữ, emoji hoặc chuỗi '<svg …>' (phải có viewBox)
    sign(x, y, z, what, o = {}) {
      const w = o.w || 3, h = o.h || w * (o.svg || /^\s*<svg/.test(what) ? 1 : .5), uv = C.atlas.put(what, { bg: '#fffaf0', fg: '#2b2140', ...o, w, h }), T = this.T;
      const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, 0)), new T.Vector3(w, h, 1)).premultiply(this.M), b = this.sg.P.length / 3;
      for (const [a, c, u, v] of [[-.5, 0, 0, 0], [.5, 0, 1, 0], [.5, 1, 1, 1], [-.5, 1, 0, 1]]) { const q = this._v.set(a, c, 0).applyMatrix4(m); this.sg.P.push(q.x, q.y, q.z); this.sg.V.push(uv[0] + (uv[2] - uv[0]) * u, uv[1] + (uv[3] - uv[1]) * v); }
      this.sg.I.push(b, b + 1, b + 2, b, b + 2, b + 3);
      if (o.board !== false && !o.rx && !/^\s*<svg/.test(what)) this.box(x - Math.sin(o.ry || 0) * .09, y - .08, z - Math.cos(o.ry || 0) * .09, w + .2, h + .16, .14, o.frame || '#7a5236', { ry: o.ry });
      return this;
    }
    // ---- phần cử động (cánh quạt, đu quay…): p.part(x, y, z, q => vẽ quanh gốc, (nhóm, giây) => cử động). Tối đa 4 phần mỗi khu
    part(x, y, z, draw, tick) { const q = new Paint(); draw(q); const v = this._v.set(x, y, z).applyMatrix4(this.M).clone(); this.parts.push({ q, x: v.x, y: v.y, z: v.z, tick }); return this; }

    // ---- đồ có sẵn
    tree(x, z, o = {}) {
      const s = o.s || 1, y = o.y || 0, k = o.kind || 'round', g = o.color || ['#57b84a', '#6cc95a', '#4aa84e'][Math.abs(Math.round(x * 7 + z * 3)) % 3];
      this.cyl(x, y, z, .28 * s, 1.7 * s, '#8a5a34', { seg: 7, r2: .2 * s }); this.post(x, z, .45 * s);
      if (k === 'pine') for (let i = 0; i < 3; i++) this.cone(x, y + (1.1 + i * 1.1) * s, z, (1.5 - i * .35) * s, 1.7 * s, g, { seg: 9 });
      else if (k === 'palm') { this.cyl(x, y, z, .24 * s, 3.8 * s, '#b58350', { seg: 7, r2: .17 * s }); for (let i = 0; i < 6; i++) this.ball(x + Math.cos(i * 1.047) * .95 * s, y + 3.75 * s, z + Math.sin(i * 1.047) * .95 * s, 1.05 * s, g, { sy: .16, sz: .36, ry: -i * 1.047, rz: -.25, seg: 8 }); }
      else { this.ball(x, y + 2.7 * s, z, 1.35 * s, g, { seg: 10 }); this.ball(x + .8 * s, y + 2.2 * s, z + .3 * s, .85 * s, g, { seg: 8 }); this.ball(x - .75 * s, y + 2.3 * s, z - .2 * s, .9 * s, g, { seg: 8 }); }
      if (o.fruit) for (let i = 0; i < 5; i++) this.ball(x + Math.cos(i * 1.3) * 1.42 * s, y + (2.3 + (i % 3) * .45) * s, z + Math.sin(i * 1.3 + .6) * 1.42 * s, .22 * s, o.fruit, { seg: 7 });
      return this;
    }
    bush(x, z, s = 1, color = '#5bbf50') { this.ball(x, .35 * s, z, .7 * s, color, { seg: 8 }); return this.ball(x + .55 * s, .28 * s, z + .1, .5 * s, color, { seg: 7 }); }
    flowers(x, z, n = 5, w = 2, d = 1) { const c = ['#ff7aa2', '#ffd23f', '#ff9f43', '#b48cff', '#ffffff']; for (let i = 0; i < n; i++) { const a = x + (((i * 37) % 10) / 10 - .45) * w, b = z + (((i * 53) % 10) / 10 - .45) * d; this.cyl(a, 0, b, .05, .5, '#4aa84e', { seg: 5 }); this.ball(a, .58, b, .19, c[i % 5], { seg: 7, sy: .7 }); this.ball(a, .68, b, .08, '#ffb800', { seg: 5 }); } return this; }
    lamp(x, z) { this.cyl(x, 0, z, .13, 4, '#4b5d78', { seg: 8 }); this.ball(x, 4.2, z, .42, '#fff3b0', { seg: 9 }); this.mark('lamp', x, 4.2, z); return this.post(x, z, .25); }
    bench(x, z, ry = 0) { return this.at(x, 0, z, ry, p => { p.box(0, .55, 0, 2.4, .14, .7, '#c98a4b'); p.box(0, .8, -.36, 2.4, .6, .12, '#c98a4b'); for (const s of [-1, 1]) p.box(s * .95, 0, 0, .16, .55, .6, '#5b6478'); p.solid(0, 0, 2.4, .8); }); }
    fence(x1, z1, x2, z2, color = '#fffaf0') { const L = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.round(L / 1.2)), ry = -Math.atan2(z2 - z1, x2 - x1); this.at((x1 + x2) / 2, 0, (z1 + z2) / 2, ry, p => { for (const y of [.35, .8]) p.box(0, y, 0, L, .13, .1, color); for (let i = 0; i <= n; i++) p.box(-L / 2 + L * i / n, 0, 0, .2, 1.15, .16, color); }); for (let i = 0; i <= n; i++) this.post(x1 + (x2 - x1) * i / n, z1 + (z2 - z1) * i / n, .55); return this; }
    window(x, y, z, w = 1.3, h = 1.3, ry = 0, frame = '#ffffff') { this.mark('win', x, y + h / 2, z, ry); this.marks[this.marks.length - 1].w = w; this.marks[this.marks.length - 1].h = h; return this.at(x, y, z, ry, p => { p.box(0, -.1, 0, w + .28, h + .28, .12, frame); p.box(0, .04, .05, w, h, .1, '#8fd9ff', { top: '#d6f4ff' }); p.box(0, .04, .1, .09, h, .06, frame); p.box(0, h / 2, .1, w, .09, .06, frame); }); }
    door(x, y, z, w = 1.7, h = 2.9, color = '#c9603f', ry = 0) { return this.at(x, y, z, ry, p => { p.box(0, 0, 0, w + .34, h + .2, .16, '#fffaf0'); p.box(0, 0, .06, w, h, .12, color); p.ball(w * .33, h * .45, .2, .11, '#ffd23f', { seg: 7 }); p.box(0, 0, .55, w + .7, .14, .9, '#cfc6b8'); }); }
    awning(x, y, z, w, d = 1.5, a = '#ff7a6b', b = '#fffaf0') { const n = Math.max(3, Math.round(w / .7)); for (let i = 0; i < n; i++) this.box(x - w / 2 + w * (i + .5) / n, y, z + d / 2, w / n, .1, d, i % 2 ? b : a, { rx: .32 }); return this; }
    // nhà: (x, z) tâm; tường, mái, cửa, cửa sổ mặt nam. o: { floors, wall, roof, roofKind: 'gable'|'flat'|'cone', door, shop: true có mái hiên, awn }
    house(x, z, w, d, o = {}) {
      const n = o.floors || 1, fh = 3.7, h = n * fh, wall = o.wall || '#ffe2b0', roof = o.roof || '#e8604c', k = o.roofKind || 'gable', f = z + d / 2;
      this.box(x, 0, z, w + .5, .35, d + .5, '#cfc6b8'); this.box(x, 0, z, w, h, d, wall, { solid: true });
      if (k === 'gable') { this.roof(x, h, z, d + 1.2, Math.min(3.2, d * .42), w + 1.2, roof, { ry: PI / 2 }); }
      else if (k === 'cone') this.cyl(x, h, z, Math.max(w, d) * .76, 3, roof, { r2: .1, seg: 4, ry: PI / 4 });
      else { this.box(x, h, z, w + .5, .5, d + .5, roof); this.box(x, h + .1, z, w - .5, .45, d - .5, '#e9e2d4'); }
      const cols = Math.max(2, Math.round(w / 2.9));
      for (let j = 0; j < n; j++) for (let i = 0; i < cols; i++) { const wx = x - w / 2 + w * (i + .5) / cols, mid = Math.abs(wx - x) < 1.5; if (j === 0 && (mid || o.shop)) continue; this.window(wx, j * fh + 1.3, f + .02); }
      if (o.shop) for (const s of [-1, 1]) this.box(x + s * (w / 4 + .5), .9, f + .03, w / 2 - 1.9, 1.7, .1, '#8fd9ff', { top: '#e2f7ff' }).mark('win', x + s * (w / 4 + .5), 1.75, f + .03).marks[this.marks.length - 1].w = w / 2 - 1.9, this.marks[this.marks.length - 1].h = 1.7;
      this.door(x, .1, f + .02, 1.7, 2.7, o.door || '#c9603f'); if (o.shop) this.awning(x, 3, f, w * .96, 1.6, o.awn || roof);
      return this;
    }
    get tris() { return this.I.length / 3; }                               // chỉ phần tĩnh
    get all() { return this.tris + this.parts.reduce((n, a) => n + a.q.all, 0); }   // cả phần cử động
    // ---- gộp thành hình để đưa vào cảnh
    mesh() {
      const T = this.T, grp = new T.Group(), g = new T.BufferGeometry(), nv = this.P.length / 3;
      if (nv) {
        g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.K, 3));
        g.setIndex(nv > 65535 ? new T.Uint32BufferAttribute(this.I, 1) : new T.Uint16BufferAttribute(this.I, 1)); g.computeBoundingSphere();
        grp.add(new T.Mesh(g, C.mat()));
      }
      if (this.sg.I.length) { const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute(this.sg.P, 3)); s.setAttribute('uv', new T.Float32BufferAttribute(this.sg.V, 2)); s.setIndex(this.sg.I); grp.add(new T.Mesh(s, C.atlas.mat())); }
      for (const a of this.parts) { const h = a.q.mesh(); h.position.set(a.x, a.y, a.z); grp.add(h); a.g = h; }
      return grp;
    }
  }
  C.Paint = Paint;
  const mats = []; C.mat = (k = 0) => mats[k] || (mats[k] = new window.THREE.MeshLambertMaterial({ vertexColors: true }));       // 0: hình thường, 1: InstancedMesh, 2: InstancedMesh có instanceColor

  // ---------- tấm ảnh chung cho mọi biển chữ
  const A = (C.atlas = { S: 2048, SY: 4096, x: 0, y: 0, row: 0, seen: {}, cv: null, tex: null });
  A.init = () => { if (A.cv) return; A.cv = document.createElement('canvas'); A.cv.width = A.S; A.cv.height = A.SY; A.c = A.cv.getContext('2d'); const T = window.THREE; A.tex = new T.CanvasTexture(A.cv); A.tex.colorSpace = T.SRGBColorSpace; A.tex.anisotropy = 4; };
  A.mat = () => { A.init(); return A._m || (A._m = new window.THREE.MeshBasicMaterial({ map: A.tex, transparent: true, alphaTest: .05, side: window.THREE.DoubleSide, forceSinglePass: true })); };
  // tấm ảnh đã nằm trên GPU thì chỉ chép thêm ô vừa vẽ; chưa thì đánh dấu để nạp cả tấm một lần
  A.up = (x, y, W, H) => {
    const T = window.THREE; if (!C.ready || !C.R3 || A.tex.version !== C.R3.properties.get(A.tex).__version) { A.tex.needsUpdate = true; return; }
    const k = document.createElement('canvas'); k.width = W; k.height = H; k.getContext('2d').drawImage(A.cv, x, y, W, H, 0, 0, W, H);
    const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; C.R3.copyTextureToTexture(new T.Vector2(x, A.SY - y - H), t, A.tex); t.dispose();
  };
  A.put = (what, o) => {
    A.init(); const key = [what, o.bg, o.fg, (o.w / o.h).toFixed(2)].join('|'); if (A.seen[key]) return A.seen[key];
    const svg = /^\s*<svg/.test(what), H = svg || o.h >= 2 ? 128 : o.h < 1.25 ? 72 : 96, W = Math.min(900, Math.round(H * o.w / o.h));
    let k = (A.ke = A.ke || []).find(k => k.h === H && k.x + W + 4 <= A.S);                       // mỗi kệ một cỡ cao, còn chỗ ở kệ cũ thì dùng trước
    if (!k) { if (A.y + H + 4 > A.SY) k = A.ke.filter(k => k.h > H && k.x + W + 4 <= A.S).sort((a, b) => a.h - b.h)[0]; else { k = { h: H, x: 0, y: A.y }; A.y += H + 4; A.ke.push(k); } }
    if (!k) { console.warn('CITY: hết chỗ cho biển chữ', what); return [0, 0, .01, .01]; }
    const x = k.x + 2, y = k.y + 2, c = A.c; k.x += W + 4;
    if (svg) { const im = new Image(); im.onload = () => { c.drawImage(im, x, y, W, H); A.up(x, y, W, H); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(/xmlns=/.test(what) ? what : what.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"`)); }
    else {
      if (o.bg !== 'none') { c.fillStyle = o.bg; c.fillRect(x, y, W, H); }
      c.fillStyle = o.fg; c.textAlign = 'center'; c.textBaseline = 'middle'; let s = H * .72; const font = () => { c.letterSpacing = s * .03 + 'px'; c.font = `700 ${s}px "Baloo 2","Nunito",Arial,sans-serif`; }; font();
      const rong = c.measureText(what).width; if (rong > W * .92) { s = Math.max(12, s * W * .92 / rong); font(); } c.fillText(what, x + W / 2, y + H * .6); c.letterSpacing = '0px';
    }
    A.up(x, y, W, H); return (A.seen[key] = [x / A.S, 1 - (y + H) / A.SY, (x + W) / A.S, 1 - y / A.SY]);
  };

  // ---------- người, thú trong phố. look: { kind, color, color2, top, bottom, hat, extraHead(p), extraBody(p), s }
  // kind: 'kid' 'man' 'woman' 'grandpa' 'grandma' (người) hoặc 'cat' 'dog' 'bear' 'rabbit' 'fox' 'pig' 'frog' 'elephant' 'duck' 'panda' 'monkey' 'lion' 'cow' 'mouse' 'robot'
  const EARS = { cat: 'tri', fox: 'tri', dog: 'flop', bear: 'round', panda: 'round', mouse: 'big', rabbit: 'long', pig: 'tri2', cow: 'side', monkey: 'side', lion: 'round', elephant: 'fan', frog: 'eyes', duck: '', robot: 'ant' };
  const FUR = { cat: '#ffb566', dog: '#d9a066', bear: '#a8744a', rabbit: '#f4ece6', fox: '#ff8a3d', pig: '#ffb3c4', frog: '#7ed957', elephant: '#a9b8cc', duck: '#ffd84d', panda: '#ffffff', monkey: '#a0673c', lion: '#ffc04d', cow: '#ffffff', mouse: '#b9b4c4', robot: '#b8c7d9' };
  C.villager = look => {
    const T = window.THREE, k = look.kind || 'kid', beast = k in FUR, skin = look.color || (beast ? FUR[k] : ['#ffdcb8', '#f2c8a0', '#d9a477'][(look.seed || 0) % 3]), top = look.top || '#3fa9f5', bot = look.bottom || '#4b5d8c', ink = '#2b2140';
    const g = new T.Group(), J = {}, mk = (n, x, y, z, f) => { const p = new Paint(); f(p); const m = p.mesh(); m.position.set(x, y, z); g.add(m); J[n] = m; };
    const robot = k === 'robot', old = /^grand/.test(k), she = k === 'woman' || k === 'grandma', big = /man|grand/.test(k) || beast;
    mk('body', 0, 0, 0, p => {
      if (robot) p.soft(0, .62, 0, 1.05, .95, .75, top, { b: .16 }); else p.cyl(0, .55, 0, .52, 1.05, top, { r2: .36, seg: 14 });
      if (she) p.cyl(0, .4, 0, .72, .5, top, { r2: .48, seg: 14 }); else if (!robot) p.cyl(0, .5, 0, .5, .32, bot, { r2: .52, seg: 14 });
      if (look.belly || (beast && !look.top)) p.ball(0, 1, .28, .34, look.belly || '#fff3df', { sz: .6, seg: 10 });
      if (look.apron) p.soft(0, .5, .38, .72, .85, .2, look.apron, { b: .08 });
      if (look.tie) p.box(0, .95, .45, .16, .5, .05, look.tie);
      if (look.tail !== false && ['cat', 'fox', 'monkey', 'lion', 'mouse', 'cow'].includes(k)) p.ball(0, .75, -.72, .14, skin, { sz: 3.2, rx: .7, seg: 7 }); if (k === 'rabbit') p.ball(0, .7, -.55, .2, '#fff', { seg: 7 });
      if (look.extraBody) look.extraBody(p);
    });
    for (const s of [-1, 1]) mk(s < 0 ? 'legR' : 'legL', s * .24, .55, 0, p => { p.cyl(0, -.42, 0, .145, .42, robot ? '#7f8ea3' : she || beast ? skin : bot, { seg: 8 }); p.soft(0, -.55, .08, .34, .22, .5, look.shoes || (robot ? '#5b6b80' : '#6b4a35'), { b: .1 }); });
    for (const s of [-1, 1]) mk(s < 0 ? 'armR' : 'armL', s * .46, 1.42, 0, p => { p.cyl(0, -.62, 0, .13, .62, robot ? '#7f8ea3' : look.sleeve || top, { seg: 8, r2: .15 }); p.ball(0, -.7, 0, .17, skin, { seg: 8 }); });
    mk('head', 0, 1.5, 0, p => {
      const R = .62, y = .56, E = EARS[k];
      if (robot) { p.soft(0, 0, 0, 1.2, 1.05, .95, skin, { b: .2 }); p.soft(0, .22, .44, .95, .6, .12, '#26335f', { b: .05 }); for (const s of [-1, 1]) p.ball(s * .22, .56, .56, .11, '#7ae0ff', { seg: 8 }); p.box(0, .33, .56, .3, .05, .03, '#7ae0ff'); p.cyl(0, 1, 0, .05, .3, '#7f8ea3', { seg: 6 }); p.ball(0, 1.36, 0, .13, '#ff5d5d', { seg: 8 }); }
      else {
        p.ball(0, y, 0, R, skin, { seg: 18, sy: .94 });
        for (const s of [-1, 1]) {
          const ex = k === 'frog' ? .3 : .22, ey = k === 'frog' ? 1.1 : y + .05, ez = k === 'frog' ? .12 : beast ? .54 : .585;
          if (k === 'panda') p.ball(s * .23, y + .04, .47, .17, ink, { seg: 8, sz: .6 });
          if (k === 'frog') p.ball(s * .3, 1.08, .02, .2, skin, { seg: 9 });
          p.ball(s * ex, ey, ez + .02, .085, k === 'panda' ? '#fff' : ink, { seg: 8 }); p.ball(s * ex + .025, ey + .03, ez + .09, .03, k === 'panda' ? ink : '#fff', { seg: 5 });
          p.ball(s * .37, y - .14, beast ? .44 : .48, .1, '#ff9fb2', { seg: 7, sz: .4 });
          if (E === 'tri' || E === 'tri2') p.cone(s * .36, y + .4, 0, .22, E === 'tri' ? .44 : .3, skin, { seg: 4, rz: -s * .25 });
          if (E === 'round') p.ball(s * .45, y + .46, 0, .2, k === 'panda' ? ink : skin, { seg: 9, sz: .6 });
          if (E === 'big') p.ball(s * .55, y + .42, 0, .32, skin, { seg: 10, sz: .4 });
          if (E === 'long') p.ball(s * .2, y + .95, 0, .15, skin, { seg: 8, sy: 3, rz: -s * .15 });
          if (E === 'flop') p.ball(s * .6, y + .02, 0, .17, '#8a5a34', { seg: 8, sy: 2, rz: s * .2 });
          if (E === 'side') p.ball(s * .66, y + .1, 0, .2, k === 'cow' ? '#6b4a35' : skin, { seg: 8, sz: .5, sy: .8 });
          if (E === 'fan') p.ball(s * .75, y + .05, -.05, .45, skin, { seg: 10, sz: .25 });
        }
        if (k === 'lion') p.ball(0, y, -.16, .82, '#c9702e', { seg: 14, sz: .7 });
        if (k === 'duck') p.ball(0, y - .1, .62, .2, '#ff9f43', { seg: 9, sy: .4, sz: 1.2 });
        else if (k === 'elephant') for (let i = 0; i < 4; i++) p.ball(0, y - .12 - i * .17, .62 + (i === 3 ? .08 : 0), .17 - i * .015, skin, { seg: 8 });
        else if (beast && k !== 'frog') { p.ball(0, y - .14, .5, .23, k === 'pig' ? '#ff8fab' : k === 'monkey' ? '#f0c8a0' : '#fff3df', { seg: 10, sy: .75, sz: .7 }); p.ball(0, y - .06, .66, .075, k === 'pig' ? '#c94f75' : ink, { seg: 7 }); }
        p.box(0, y - .27, k === 'frog' ? .55 : .6, k === 'frog' ? .4 : .2, .045, .05, '#a8434f');
        if (!beast) {
          const hair = look.hair || (old ? '#e9e6ee' : ['#2b2140', '#5a3a22', '#8b5a2b'][(look.seed || 0) % 3]);
          p.ball(0, y + .1, -.09, R * 1.06, hair, { seg: 16, sy: .92, sz: .96 }); p.ball(0, y - .02, .04, R * .985, skin, { seg: 16, sy: .9 });
          if (she) { p.ball(0, y + .72, -.15, .24, hair, { seg: 9 }); for (const s of [-1, 1]) p.ball(s * .52, y - .1, -.1, .2, hair, { seg: 8, sy: 1.6 }); }
          if (k === 'grandpa') p.ball(0, y - .32, .46, .26, hair, { seg: 9, sy: .7, sz: .5 }); if (look.beard) p.ball(0, y - .32, .42, .32, look.beard, { seg: 9, sz: .6 });
        }
      }
      if (old || look.glasses) for (const s of [-1, 1]) p.ring(s * .22, y + .05, .62, .16, .025, ink, { seg: 12 });
      const h = look.hat, hc = look.hatColor || '#ff5d5d', hy = robot ? 1.02 : y + .4;
      if (h === 'cap') { p.ball(0, hy - .04, 0, .58, hc, { seg: 14, sy: .6 }); p.soft(0, hy - .06, .56, .7, .08, .5, hc, { b: .03 }); }
      if (h === 'chef') { p.cyl(0, hy, 0, .42, .4, '#fff', { seg: 12 }); p.ball(0, hy + .55, 0, .52, '#fff', { seg: 10, sy: .6 }); }
      if (h === 'hard') { p.ball(0, hy - .06, 0, .64, hc, { seg: 14, sy: .72 }); p.cyl(0, hy - .06, 0, .76, .08, hc, { seg: 16 }); }
      if (h === 'top') { p.cyl(0, hy, 0, .8, .07, hc, { seg: 16 }); p.cyl(0, hy, 0, .46, .65, hc, { seg: 14 }); }
      if (h === 'straw') { p.cyl(0, hy, 0, .95, .07, '#f0cf7a', { seg: 16 }); p.ball(0, hy + .05, 0, .5, '#f0cf7a', { seg: 12, sy: .8 }); p.ring(0, hy + .1, 0, .5, .05, hc, { rx: PI / 2 }); }
      if (h === 'crown') { p.cyl(0, hy + .02, 0, .46, .25, '#ffd23f', { seg: 12 }); for (let i = 0; i < 6; i++) p.cone(Math.cos(i * 1.047) * .4, hy + .25, Math.sin(i * 1.047) * .4, .12, .25, '#ffd23f', { seg: 5 }); }
      if (h === 'bow') for (const s of [-1, 1]) p.cone(s * .16, hy + .15, .2, .15, .3, hc, { seg: 7, rz: s * PI / 2 });
      if (look.extraHead) look.extraHead(p);
    });
    g.scale.setScalar(look.s || (big ? 1.08 : .92));
    return { g, J, pose(anim, t) {
      const w = anim === 'walk', s = Math.sin(t * 8), ch = anim === 'cheer';
      J.legL.rotation.x = w ? s * .6 : 0; J.legR.rotation.x = w ? -s * .6 : 0; J.armL.rotation.x = w ? -s * .6 : 0; J.armR.rotation.x = w ? s * .6 : 0;
      J.armL.rotation.z = ch ? 2.6 + Math.sin(t * 12) * .2 : anim === 'wave' || anim === 'talk' ? (anim === 'wave' ? 2.4 : .6) + Math.sin(t * 7) * .3 : .18; J.armR.rotation.z = ch ? -2.6 - Math.sin(t * 12) * .2 : -.18;
      J.head.rotation.z = Math.sin(t * 1.3) * .05; J.head.rotation.y = 0; J.body.rotation.x = J.body.rotation.y = J.body.rotation.z = 0; J.head.rotation.x = anim === 'talk' ? Math.sin(t * 9) * .05 : 0;
      g.position.y = ch ? Math.abs(Math.sin(t * 6)) * .45 : w ? Math.abs(Math.cos(t * 8)) * .07 : 0; J.body.scale.y = 1 + Math.sin(t * 2.2) * .012;
    } };
  };
})();


// Đồ dùng chung cho truyện "Bản đồ kho báu của thuyền trưởng Mòng Biển" (khobau1 → khobau4). Chỉ có hình vẽ, diễn viên và cách đánh vần, không có nhiệm vụ.
// C.KB: map, piece, mapBoard, gotPiece, note, feather, biscuit, barrel, captain, spell, lines
(function () {
  const C = window.G.CITY, PI = Math.PI, INK = '#2b2140', PAPER = '#f6dfae', EDGE = '#c99a55', RED = '#ee4350', BLUE = '#2f7fd0', GOLD = '#ffd23f', WOOD = '#b9774a';
  const KB = (C.KB = {});

  // ---------- đánh vần: KB.spell('cầu') -> ['cờ', 'âu', 'câu', 'huyền', 'cầu']
  const ON = { b: 'bờ', c: 'cờ', k: 'ca', g: 'gờ', gh: 'gờ', l: 'lờ', h: 'hờ', d: 'dờ', đ: 'đờ', m: 'mờ', v: 'vờ', r: 'rờ', nh: 'nhờ', th: 'thờ', ch: 'chờ', s: 'sờ', t: 'tờ', x: 'xờ', n: 'nờ', tr: 'trờ', ph: 'phờ', kh: 'khờ', ng: 'ngờ', ngh: 'ngờ', gi: 'giờ', p: 'pờ', qu: 'quờ' };
  const TONE = { '\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng' };
  const cut = w => { let tone = '', s = ''; for (const ch of w.toLowerCase().normalize('NFD')) if (TONE[ch]) tone = TONE[ch]; else s += ch; s = s.normalize('NFC'); const on = ['ngh', 'nh', 'th', 'ch', 'tr', 'ph', 'kh', 'ng', 'gh', 'gi', 'qu'].concat(Object.keys(ON).filter(k => k.length === 1)).find(k => s.startsWith(k) && s.length > k.length) || ''; return { on, rime: s.slice(on.length), tone, bare: s }; };
  // vần có âm cuối c, ch, p, t phải đọc kèm dấu (át, ạt), không đọc 'at' trơn
  KB.cut = cut;
  KB.spell = w => { const p = cut(w), stop = /(c|ch|p|t)$/.test(p.rime), low = w.toLowerCase(), rim = stop ? low.slice(p.on.length) : p.rime, out = [...(p.on ? [ON[p.on]] : []), rim]; if (p.tone && !stop) { if (p.on) out.push(p.bare); out.push(p.tone); } out.push(low); return [...new Set(out)]; };
  KB.onset = o => ON[o];

  // ---------- bản đồ cổ bốn mảnh. n: số mảnh đã có (0..4). Mảnh mới nhất viền vàng khi fresh
  const Q = [
    ['M8 10Q50 4 98 9T148 8L152 52Q146 74 153 104L112 110Q88 101 60 109L7 106Q13 60 8 10Z', `<path d="M16 88q12-9 24 0t24 0 24 0 24 0 24 0" fill="none" stroke="#58b7dd" stroke-width="5" stroke-linecap="round"/><path d="M38 74h66l-10 16H50Z" fill="#c0563f" stroke="${INK}" stroke-width="3"/><path d="M70 72V26l30 38H70M66 70V34L46 64h20" fill="#fffaf0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`],
    ['M152 8Q200 13 246 7T293 10L289 58Q296 82 291 107L240 104Q214 112 190 105L156 104Q149 74 155 52Z', `<path d="M196 88l22-44 22 44Z" fill="#ffb04d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M212 88l6-20 6 20Z" fill="${INK}"/>${[[176, 86], [258, 90], [274, 82]].map(([x, y]) => `<path d="M${x} ${y - 40}l14 24h-8l10 16h-32l10-16h-8Z" fill="#4fae5a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}`],
    ['M7 110L60 113Q88 105 112 114L153 108Q147 140 154 168L150 209Q96 214 60 207T9 210Q3 158 7 110Z', `<path d="M30 188q10-34 44-32 18 0 24-14 4-22 22-20 16 2 14 14-14 2-15 12-4 28-24 34v12H84v-10H62v10H50v-14q-10 4-20 8Z" fill="#3fae92" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="122" cy="130" r="3.5" fill="${INK}"/><g fill="#ffd23f"><circle cx="64" cy="170" r="4"/><circle cx="80" cy="168" r="4"/><circle cx="94" cy="162" r="3"/></g>`],
    ['M157 108L190 109Q214 116 240 108L291 111Q297 160 292 209Q240 206 204 211T154 209L158 168Q151 140 157 108Z', `<path d="M178 192l6-56h20l6 56Z" fill="#fffaf0" stroke="${INK}" stroke-width="3"/><path d="M182 154h24l2 14h-28ZM183 142h22" fill="${RED}" stroke="${INK}" stroke-width="2"/><rect x="185" y="122" width="18" height="14" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><path d="M181 122l13-12 13 12Z" fill="${RED}" stroke="${INK}" stroke-width="3"/><path d="M238 158l28 28M266 158l-28 28" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`],
  ];
  const WAY = ['M104 62Q124 40 146 54', 'M158 56Q172 40 192 64', 'M250 98Q262 104 240 108', 'M112 170Q136 150 156 168', 'M160 172Q176 200 224 186'];
  const piece = (k, fresh) => `<path d="${Q[k][0]}" fill="${PAPER}" stroke="${fresh ? GOLD : EDGE}" stroke-width="${fresh ? 8 : 4}" stroke-linejoin="round"/>${Q[k][1]}`;
  const VIEW = ['0 0 160 116', '146 0 152 116', '0 102 160 116', '146 102 152 116'];
  KB.pieceSvg = (k, w = 160) => `<svg viewBox="${VIEW[k - 1]}" width="${w}" height="${Math.round(w * .73)}">${piece(k - 1)}</svg>`;
  KB.mapSvg = (n, o = {}) => { const w = o.w || 380; return `<svg viewBox="0 0 300 218" width="${w}" height="${Math.round(w * .727)}">${Q.map((q, i) => (i < n ? '' : `<path d="${q[0]}" fill="rgba(255,250,240,.75)" stroke="#a08a5a" stroke-width="3" stroke-dasharray="9 8"/><text x="${i % 2 ? 224 : 80}" y="${i > 1 ? 178 : 76}" font-size="54" font-weight="900" text-anchor="middle" fill="#c9b283">?</text>`)).join('')}${Q.map((q, i) => (i < n ? piece(i, o.fresh && i === n - 1) : '')).join('')}${n === 4 ? `<g fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round">${WAY.map(d => `<path d="${d}"/>`).join('')}</g>` : ''}</svg>`; };
  // bản đồ treo trên sân: trả về nhãn, .set(n) để đổi, .remove()
  KB.mapBoard = (m, n, at, o = {}) => { const e = G.el('div', '', ''), css = 'background:#8a5a34;border:6px solid #2b2140;border-radius:22px;box-shadow:0 9px 0 rgba(43,33,64,.55);padding:12px 14px 8px;line-height:0'; e.style.cssText = css; const l = m.label(e, { y: 5.6, ...at }, { far: 300, min: o.min || .8, max: o.max || 1, ref: 26 }), r = { el: e, set(k, fresh) { e.innerHTML = KB.mapSvg(k, { w: o.w || 380, fresh }); }, remove() { l.remove(); } }; r.set(n, o.fresh); return r; };
  // cảnh ghép mảnh mới: mảnh thứ k bay từ {x,y,z} lên rồi gắn vào bản đồ. Tự quay máy. say: lời đọc khi bản đồ hiện ra. Trả máy quay về như cũ.
  KB.gotPiece = async (m, k, from, o = {}) => {
    const x = from.x, z = from.z; m.freeze(true); m.shot({ x, z, y: 3.2, yaw: o.yaw || 0, dist: o.dist || 14, pitch: o.pitch || .3 });
    const s = m.prop(KB.piece(k), x, from.y || .4, z, { shadow: false }), top = 4.4; G.sfx('star');
    await m.tween(900, u => { s.g.position.y = (from.y || .4) + (top - (from.y || .4)) * u; s.g.rotation.y = u * PI * 2; s.g.scale.setScalar(1 + u * .5); }); await m.nap(250); s.remove();
    const b = KB.mapBoard(m, k - 1, { x, y: 3.4, z }, { max: 1.15, min: 1 }); await m.nap(500); b.set(k, true); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
    if (o.say) await m.say(o.say, o.who); await m.nap(700); if (o.keep) return b; b.remove(); m.shot(null); m.freeze(false); return null;
  };

  // ---------- đồ vật nhỏ (dùng trong m.prop, m.carry, build của trạm)
  KB.piece = k => p => { p.box(0, 0, 0, 1.7, 1.24, .08, PAPER, { flat: 1 }); p.box(0, -.05, -.02, 1.8, 1.34, .05, EDGE, { flat: 1 }); p.sign(0, 0, .06, `<svg viewBox="${VIEW[k - 1]}" preserveAspectRatio="none">${piece(k - 1)}</svg>`, { w: 1.7, h: 1.24, svg: 1, bg: 'none', board: false }); };
  KB.feather = p => { for (let i = 0; i < 7; i++) p.ball(-.6 + i * .2, .14 + Math.sin(i / 6 * PI) * .16, 0, .2 - Math.abs(i - 3) * .03, i > 4 ? '#aeb9c9' : '#ffffff', { seg: 7, sy: .35, sz: 1.2 }); p.box(-.95, .1, 0, .6, .05, .06, '#ffb84d', { rz: .15 }); };
  KB.biscuit = p => { p.cyl(0, 0, 0, .5, .16, '#e0a458', { seg: 12 }); p.cyl(0, .14, 0, .42, .05, '#f3c983', { seg: 12 }); for (const [x, z] of [[.15, .1], [-.18, .12], [0, -.2]]) p.ball(x, .19, z, .06, '#8a5a34', { seg: 5 }); p.ball(.46, .1, .3, .2, '#fff', { seg: 5, sy: .01 }); for (const [x, z] of [[.75, .3], [.9, -.1], [.6, .55]]) p.box(x, 0, z, .12, .08, .12, '#e0a458', { ry: x * 5 }); };
  KB.foot = p => { for (const a of [-.45, 0, .45]) p.ball(Math.sin(a) * .28, .03, Math.cos(a) * .28, .13, '#d98a2e', { seg: 6, sy: .25, sz: 1.9, ry: a, flat: 1 }); p.ball(0, .03, 0, .17, '#d98a2e', { seg: 7, sy: .25, flat: 1 }); };   // dấu chân màng, mũi chân hướng +z
  KB.chest = (o = {}) => p => { const w = 2.6, d = 1.7; p.box(0, 0, 0, w, 1.1, d, WOOD); p.box(0, .02, 0, w + .1, .16, d + .1, '#8a5a34'); for (const s of [-1, 0, 1]) p.box(s * 1.05, 0, 0, .2, 1.14, d + .12, GOLD); p.box(0, .62, d / 2 + .08, .5, .55, .1, GOLD); p.box(0, .74, d / 2 + .14, .12, .24, .06, INK); if (!o.open) KB.lid(p, 1.1); else { p.box(0, 1.02, 0, w - .24, .1, d - .24, '#5a3a22'); } };
  KB.lid = (p, y = 0) => { p.cyl(-1.3, y, 0, .85, 2.6, '#c98a4b', { rz: -PI / 2, seg: 14 }); for (const s of [-1, 0, 1]) p.cyl(s * 1.05 - .1, y, 0, .89, .2, GOLD, { rz: -PI / 2, seg: 14 }); };                       // nắp cong, nằm ở độ cao y

  // ---------- mẩu giấy có chữ (tiếng to, dễ đọc). html: chữ. y: độ cao. Trả { set, remove }
  KB.note = (m, html, at, o = {}) => { const e = G.el('div', '', ''); e.style.cssText = `background:${PAPER};border:6px solid ${INK};border-radius:16px;box-shadow:0 8px 0 rgba(43,33,64,.55);padding:8px 28px 10px;font-size:${o.size || 48}px;font-weight:900;line-height:1.2;color:${INK};text-align:center;white-space:nowrap`; const l = m.label(e, { y: 6.6, ...at }, { far: 300, min: o.min || .85, max: o.max || .95, ref: 26 }), r = { el: e, set(h) { e.innerHTML = h; }, remove() { l.remove(); } }; r.set(html); return r; };
  KB.two = w => { const p = cut(w), k = p.on.length; return `<span style="color:${BLUE}">${w.slice(0, k)}</span><span style="color:${RED}">${w.slice(k)}</span>`; };      // âm đầu xanh, vần đỏ

  // ---------- diễn viên. Mọi diễn viên có: x, z, g, anim, walk(x, z, tốc độ), face(yaw), remove()
  const actor = (m, x, z, o, draw) => {
    const r = m.prop(() => { }, x, o.y || 0, z, { sr: o.sr || 1 }), A = { r, g: r.g, x, z, yaw: o.ry || 0, anim: 'idle', talking: false }; r.g.rotation.y = A.yaw; if (o.s) r.g.scale.setScalar(o.s); const tick = draw(A, r.g), k = t => tick(t); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k));
    A.face = a => { A.yaw = a; r.g.rotation.y = a; }; A.look = q => A.face(Math.atan2(q.x - A.x, q.z - A.z));
    A.walk = async (tx, tz, v = 4) => { const sx = A.x, sz = A.z, d = Math.hypot(tx - sx, tz - sz); if (d < .05) return; A.face(Math.atan2(tx - sx, tz - sz)); A.anim = 'walk'; try { await m.tween(d / v * 1000, u => { A.x = r.x = sx + (tx - sx) * u; A.z = r.z = sz + (tz - sz) * u; r.g.position.x = A.x; r.g.position.z = A.z; }); } finally { A.anim = 'idle'; } };
    A.say = async t => { A.talking = true; try { await m.say(t, o.icon ? undefined : '_'); } finally { A.talking = false; } };
    A.remove = () => { C.W.ticks.delete(k); r.remove(); }; return A;
  };
  // thùng gỗ biết đi: đứng yên thì chỉ là cái thùng; A.peek = true thì nắp hé, có hai con mắt; đi thì thò hai chân cam. A.hic(): nấc một cái
  KB.barrel = (m, x, z, o = {}) => actor(m, x, z, { ...o, sr: 1.1 }, (A, g) => {
    const mk = (f, px, py, pz) => { const p = new C.Paint(); f(p); const q = p.mesh(); q.position.set(px, py, pz); g.add(q); return q; };
    const body = mk(p => { const n = 5, R = [.78, .95, 1, .95, .78]; for (let i = 0; i < n - 1; i++) p.cyl(0, i * .48, 0, R[i], .48, i % 2 ? '#c98a4b' : '#bf7f42', { r2: R[i + 1], seg: 14 }); for (const [y, r] of [[.2, .88], [.92, 1.03], [1.6, .88]]) p.cyl(0, y, 0, r, .15, '#5b6478', { seg: 14 }); p.ball(0, .98, .98, .2, '#5a3a22', { seg: 8, sz: .3 }); p.cyl(0, 1.86, 0, .7, .05, '#33221a', { seg: 14 }); }, 0, 0, 0);
    const lid = mk(p => { p.cyl(0, 0, 0, .84, .16, '#c98a4b', { seg: 14 }); p.cyl(0, .12, 0, .15, .14, '#8a5a34', { seg: 8 }); }, 0, 1.92, 0), eyes = mk(p => { for (const s of [-1, 1]) { p.ball(s * .26, 0, 0, .2, '#ffffff', { seg: 9, flat: 1 }); p.ball(s * .26, .02, .15, .11, INK, { seg: 7 }); } }, 0, 1.98, .42), feet = [-1, 1].map(s => mk(p => { p.cyl(0, 0, 0, .09, .4, '#ff9f43', { seg: 6 }); p.ball(0, .04, .2, .24, '#ff9f43', { seg: 8, sy: .3, sz: 1.5 }); }, s * .32, 0, 0));
    let up = 0, hop = 0; A.peek = !!o.peek; A.hic = () => { hop = 1; G.sfx('pop'); };
    return t => { const w = A.anim === 'walk', a = w || A.peek; up += ((a ? 1 : 0) - up) * .15; hop = Math.max(0, hop - .05); const j = Math.sin(hop * PI) * .5, lift = (w ? .34 : 0) + j; body.position.y = lift; body.rotation.z = w ? Math.sin(t * 11) * .1 : A.wiggle ? Math.sin(t * 24) * .04 : 0; lid.position.y = 1.92 + lift + up * .4 + j * .5 + (A.talking ? Math.abs(Math.sin(t * 9)) * .18 : 0); eyes.position.y = 1.78 + lift + up * .3; eyes.visible = up > .15; eyes.scale.y = t % 3.1 < .13 ? .15 : 1; feet.forEach((f, i) => { f.visible = w; f.position.y = w ? Math.max(0, Math.sin(t * 11 + i * PI)) * .25 : 0; f.position.z = w ? Math.cos(t * 11 + i * PI) * .3 : 0; }); };
  });
  // thuyền trưởng Mòng Biển: chim mòng biển già, mũ xanh bạc màu, râu bạc, kính một mắt. A.say(lời) thì mỏ nhúc nhích. anim: idle walk talk wave cheer
  KB.LOOK = { kind: 'duck', color: '#ffffff', top: '#35528f', bottom: '#e9edf5', sleeve: '#aeb9c9', belly: '#35528f', shoes: '#ff9f43', s: 1.12,
    extraHead(p) { p.cyl(0, .92, -.02, .56, .24, '#27406f', { seg: 16, r2: .6 }); p.ball(0, 1.2, -.05, .82, '#5f7fb8', { seg: 14, sy: .26 }); p.ball(0, .95, .42, .42, INK, { seg: 10, sy: .14, sz: .8 }); p.ball(0, 1.06, .56, .13, GOLD, { seg: 8, sz: .4 }); p.box(.42, 1.1, .3, .26, .22, .05, '#e0a458', { ry: .6, rz: .2 }); for (const s of [-1, 1]) { p.ball(s * .2, .33, .6, .16, '#dfe4ee', { seg: 8, sz: .6, sy: .7, rz: -s * .3 }); p.ball(s * .22, .8, .55, .12, '#dfe4ee', { seg: 6, sy: .4 }); } p.ring(.22, .62, .64, .17, .03, GOLD, { seg: 12 }); p.ball(0, .4, .9, .13, '#ffb84d', { seg: 7, sy: .5, sz: 1.3 }); },
    extraBody(p) { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.ball(s * .15, .82 + i * .19, .48 - i * .05, .05, GOLD, { seg: 6 }); p.soft(s * .42, 1.42, 0, .32, .1, .36, GOLD, { b: .04 }); } p.ring(0, 1.5, 0, .35, .09, RED, { rx: PI / 2, seg: 14 }); for (let i = 0; i < 3; i++) p.ball((i - 1) * .16, .72, -.6, .17, i === 1 ? '#ffffff' : '#aeb9c9', { seg: 7, sz: 2 }); } };
  KB.captain = (m, x, z, o = {}) => actor(m, x, z, o, (A, g) => { const v = C.villager(KB.LOOK); g.add(v.g); return t => v.pose(A.anim !== 'idle' ? A.anim : A.talking ? 'talk' : 'idle', t); });
})();


// ===== Thành phố 3D (G.CITY): cảnh, đường phố, đi lại, lái xe, máy quay =====
// Một cảnh, một vòng vẽ. Khu phố dựng dần trong lúc màn chờ. Xem SPEC_CITY.md.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
  const lerpA = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const KID_R = .7, CAR_R = 1.75, WALK = 8.5, DRIVE = 19;
  let T, R, scene, cam, el, cvs, raf = 0, last = 0, now = 0, on = false, pr = 1, slow = 0, fast = 0;
  const W = (C.W = { solids: [], hash: new Map(), npcs: [], traffic: [], props: new Set(), labels: new Set(), ticks: new Set(), pads: [] });

  // ---------- vật cản
  const HC = 8, key = (x, z) => Math.floor(x / HC) * 1000 + Math.floor(z / HC);
  function addSolid(s) {
    const [x0, x1, z0, z1] = s.r ? [s.x - s.r, s.x + s.r, s.z - s.r, s.z + s.r] : [s.x0, s.x1, s.z0, s.z1];
    for (let a = Math.floor((x0 - 2) / HC); a <= Math.floor((x1 + 2) / HC); a++) for (let b = Math.floor((z0 - 2) / HC); b <= Math.floor((z1 + 2) / HC); b++) { const k = a * 1000 + b; W.hash.has(k) || W.hash.set(k, []); W.hash.get(k).push(s); }
    W.solids.push(s);
  }
  // đẩy một hình tròn ra khỏi vật cản; trả true nếu có chạm
  function push(o, r) {
    let hit = false;
    for (const s of W.hash.get(key(o.x, o.z)) || []) {
      if (s.off) continue;
      if (s.r) { const dx = o.x - s.x, dz = o.z - s.z, d = hyp(dx, dz), m = r + s.r; if (d < m) { hit = true; if (d > .001) { o.x = s.x + dx / d * m; o.z = s.z + dz / d * m; } else o.x += m; } continue; }
      const cx = clamp(o.x, s.x0, s.x1), cz = clamp(o.z, s.z0, s.z1), dx = o.x - cx, dz = o.z - cz, d = hyp(dx, dz);
      if (d >= r) continue; hit = true;
      if (d > .001) { o.x = cx + dx / d * r; o.z = cz + dz / d * r; }
      else { const e = [o.x - s.x0, s.x1 - o.x, o.z - s.z0, s.z1 - o.z], i = e.indexOf(Math.min(...e)); if (i === 0) o.x = s.x0 - r; else if (i === 1) o.x = s.x1 + r; else if (i === 2) o.z = s.z0 - r; else o.z = s.z1 + r; }
    }
    const L = C.HALF - 1.5; if (o.x < 400 && (Math.abs(o.x) > L || Math.abs(o.z) > L)) { o.x = clamp(o.x, -L, L); o.z = clamp(o.z, -L, L); hit = true; }
    return hit;
  }

  // ---------- tìm đường (A*) trên lưới ô 1,5
  const NC = 1.5, NN = Math.ceil(C.HALF * 2 / NC); let walkG = null, carG = null;
  const cell = v => clamp(Math.floor((v + C.HALF) / NC), 0, NN - 1), pos = i => (i + .5) * NC - C.HALF;
  const onRoad = (x, z) => { const f = v => { const a = ((v + 120) % 48 + 48) % 48; return a < C.R / 2 || a > 48 - C.R / 2; }; return f(x) || f(z); };
  C.onRoad = onRoad;
  // vạch qua đường (đúng chỗ ground() sơn). Đi bộ tự tìm đường thì qua đường ở vạch
  const vach1 = (a, b) => { const i = Math.round((a + 120) / 48), j = Math.floor((b + 120) / 48); if (i < 0 || i > 5 || j < 0 || j > 4 || Math.abs(a - C.road(i)) > 7.5) return false; const v = b - C.mid(j); return Math.abs(Math.abs(v) - 16) < 2.2 && ((i + j) % 2 === 0 || v > 0); };
  const vach = C.vach = (x, z) => vach1(x, z) || vach1(z, x), giuaDuong = (x, z) => Math.abs(x) < C.H0 && Math.abs(z) < C.H0 && onRoad(x, z) && !vach(x, z);
  function bake(r, g, moi) {
    g = g || new Uint8Array(NN * NN);
    for (const s of moi || (r === CAR_R ? [...W.solids, ...W.npcs.filter(n => n.home).map(n => ({ x: n.home.x, z: n.home.z, r: (n.r || .7) + .2 }))] : W.solids)) {   // xe tránh cả nhân vật
      if (s.off || s.soft) continue;
      const [x0, x1, z0, z1] = s.r ? [s.x - s.r, s.x + s.r, s.z - s.r, s.z + s.r] : [s.x0, s.x1, s.z0, s.z1];
      for (let i = cell(x0 - r); i <= cell(x1 + r); i++) for (let j = cell(z0 - r); j <= cell(z1 + r); j++) {
        const px = pos(i), pz = pos(j), d = s.r ? hyp(px - s.x, pz - s.z) - s.r : hyp(px - clamp(px, s.x0, s.x1), pz - clamp(pz, s.z0, s.z1));
        if (d < r) g[j * NN + i] = 1;
      }
    }
    // chỗ bị rào kín (trong chuồng thú…) coi như có vật cản, để không dẫn bé vào rồi kẹt
    const q = [cell(24) * NN + cell(0)], seen = new Uint8Array(NN * NN); seen[q[0]] = 1;
    while (q.length) { const v = q.pop(), i = v % NN; for (const n of [i ? v - 1 : -1, i < NN - 1 ? v + 1 : -1, v - NN, v + NN]) if (n >= 0 && n < NN * NN && !g[n] && !seen[n]) { seen[n] = 1; q.push(n); } }
    for (let i = 0; i < g.length; i++) if (!seen[i]) g[i] = 1;
    return g;
  }
  function free(g, i, j) {                                             // ô trống gần nhất
    if (!g[j * NN + i]) return j * NN + i;
    for (let r = 1; r < 24; r++) { let k = -1, m = 1e9; for (let a = -r; a <= r; a++) for (const [x, y] of [[i + a, j - r], [i + a, j + r], [i - r, j + a], [i + r, j + a]]) if (x >= 0 && y >= 0 && x < NN && y < NN && !g[y * NN + x] && a * a < m) { m = a * a; k = y * NN + x; } if (k >= 0) return k; }
    return j * NN + i;
  }
  C.bakeThem = L => { if (walkG) bake(KID_R + .15, walkG, L); if (carG) bake(CAR_R, carG, L); };
  const cost = new Float32Array(NN * NN), from = new Int32Array(NN * NN), mark = new Int32Array(NN * NN); let stamp = 0;
  let rdA = null, hn = 0; const hF = [], hV = [];                        // rdA: ô nào là mặt đường, tính một lần ở lần tìm đường đầu tiên (sau khi các vùng đã nối đường)
  const hUp = (v, f) => { let i = hn++; while (i) { const p = (i - 1) >> 1; if (hF[p] <= f) break; hF[i] = hF[p]; hV[i] = hV[p]; i = p; } hF[i] = f; hV[i] = v; };
  const hPop = () => { const t = hV[0], f = hF[--hn], v = hV[hn]; if (hn) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= hn) break; if (c + 1 < hn && hF[c + 1] < hF[c]) c++; if (hF[c] >= f) break; hF[i] = hF[c]; hV[i] = hV[c]; i = c; } hF[i] = f; hV[i] = v; } return t; };
  // trong nhà: lưới nhỏ 0,5 và đường ngắn nhất
  function roomPath(ax, az, bx, bz) {
    const r = C.in, [w, d] = r.size, s = .5, nx = Math.round(w / s), nz = Math.round(d / s), x0 = r.x - w / 2, z0 = r.z - d / 2, px = i => x0 + (i + .5) * s, pz = j => z0 + (j + .5) * s;
    const g = r.grid = r.grid || Uint8Array.from({ length: nx * nz }, (_, v) => (push({ x: px(v % nx), z: pz((v / nx) | 0) }, KID_R + .05) ? 1 : 0)), at = (x, z) => { const i = clamp(Math.floor((x - x0) / s), 0, nx - 1), j = clamp(Math.floor((z - z0) / s), 0, nz - 1); let b = -1, bd = 1e9; if (!g[j * nx + i]) return j * nx + i; for (let v = 0; v < nx * nz; v++) if (!g[v]) { const e = hyp(v % nx - i, ((v / nx) | 0) - j); if (e < bd) { bd = e; b = v; } } return b; };
    const a = at(ax, az), e = at(bx, bz), fr = new Int32Array(nx * nz).fill(-2), q = [e]; fr[e] = -1; for (let k = 0; k < q.length && fr[a] === -2; k++) { const v = q[k], i = v % nx, j = (v / nx) | 0; for (const [p, o] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = i + p, z = j + o, n = z * nx + x; if (x < 0 || z < 0 || x >= nx || z >= nz || g[n] || fr[n] !== -2 || (p && o && (g[j * nx + x] || g[z * nx + i]))) continue; fr[n] = v; q.push(n); } }
    if (fr[a] === -2) return [{ x: ax, z: az }, { x: bx, z: bz }]; const raw = []; for (let v = a; v !== -1; v = fr[v]) raw.push({ x: px(v % nx), z: pz((v / nx) | 0) });
    const clear = (p, o) => { const n = Math.ceil(hyp(o.x - p.x, o.z - p.z) / .3); for (let i = 1; i < n; i++) if (g[clamp(Math.floor((p.z + (o.z - p.z) * i / n - z0) / s), 0, nz - 1) * nx + clamp(Math.floor((p.x + (o.x - p.x) * i / n - x0) / s), 0, nx - 1)]) return false; return true; };
    const out = [raw[0]]; let k = 0; while (k < raw.length - 1) { let m = raw.length - 1; while (m > k + 1 && !clear(raw[k], raw[m])) m--; out.push(raw[m]); k = m; } if (out.length < 2) out.push(raw[raw.length - 1]); return out;
  }
  const carGrid = () => {                                              // lưới xe: thêm chỗ các nhân vật đang đứng (xe không đi xuyên người được)
    carG = carG || bake(CAR_R); const g = carG.slice(), r = CAR_R + .95;
    for (const n of W.npcs) { if (n.hidden || n.lead) continue; for (let i = cell(n.x - r); i <= cell(n.x + r); i++) for (let j = cell(n.z - r); j <= cell(n.z + r); j++) if (hyp(pos(i) - n.x, pos(j) - n.z) < r) g[j * NN + i] = 1; }
    return g;
  };
  C.path = (ax, az, bx, bz, car) => {
    if (C.in && !car) return roomPath(ax, az, bx, bz);
    const g = car ? carGrid() : (walkG = walkG || bake(KID_R + .15)), s = free(g, cell(ax), cell(az)), e = free(g, cell(bx), cell(bz)), ei = e % NN, ej = (e / NN) | 0; stamp++;
    rdA = rdA || Uint8Array.from({ length: NN * NN }, (_, v) => (C.onRoad(pos(v % NN), pos((v / NN) | 0)) ? 1 : 0));
    hn = 0; cost[s] = 0; mark[s] = stamp; from[s] = -1; hUp(s, 0); let ok = s === e;
    while (hn && !ok) {
      const v = hPop(), i = v % NN, j = (v / NN) | 0; if (v === e) { ok = true; break; }
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue; const x = i + dx, y = j + dy; if (x < 0 || y < 0 || x >= NN || y >= NN) continue;
        const n = y * NN + x; if (g[n] || (dx && dy && (g[j * NN + x] || g[y * NN + i]))) continue;
        const rd = rdA[n], c = cost[v] + (dx && dy ? 1.414 : 1) * (car ? (rd ? 1 : 2.6) : giuaDuong(pos(x), pos(y)) ? 14 : 1);
        if (mark[n] !== stamp || c < cost[n] - 1e-4) { mark[n] = stamp; cost[n] = c; from[n] = v; hUp(n, c + Math.sqrt((x - ei) * (x - ei) + (y - ej) * (y - ej))); }
      }
    }
    if (!ok) return [{ x: bx, z: bz }];
    const raw = []; for (let v = e; v !== -1; v = from[v]) raw.push({ x: pos(v % NN), z: pos((v / NN) | 0) }); raw.reverse();
    const clear = (a, b) => { const n = Math.ceil(hyp(b.x - a.x, b.z - a.z) / .8); for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n; if (g[cell(z) * NN + cell(x)] || (car && C.onRoad(a.x, a.z) && C.onRoad(b.x, b.z) && !C.onRoad(x, z)) || (!car && giuaDuong(x, z) && !(giuaDuong(a.x, a.z) && giuaDuong(b.x, b.z)))) return false; } return true; };
    const out = [raw[0]]; let k = 0; while (k < raw.length - 1) { let m = Math.min(raw.length - 1, k + 40); while (m > k + 1 && !clear(raw[k], raw[m])) m--; out.push(raw[m]); k = m; }
    if (!g[cell(bz) * NN + cell(bx)]) out[out.length - 1] = { x: bx, z: bz };
    return out;
  };

  // ---------- mặt đất, đường, vỉa hè, biển
  function ground() {
    const p = new C.Paint(), H = C.HALF, L = 2 * C.H0; p.box(0, -.5, -7, 2 * H + 40, .3, 2 * H + 26, '#f6e3b0', { flat: 1 }); C.datVung(p);
    p.box(0, -1.5, 0, 1400, 1, 1400, '#6fc8ee', { flat: 1 }); p.box(0, -.5, 0, L + 44, .3, L + 44, '#f6e3b0', { flat: 1 }); p.box(0, -.25, 0, L + 10, .22, L + 10, '#8fd676', { flat: 1 });
    p.box(0, -.06, 0, L, .06, L, '#70798c', { flat: 1 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 7; k++) { const a = C.road(i), b = C.mid(j) - 13.5 + k * 4.5; p.slab(a, b, .3, 2.2, '#fff6cf', .02); p.slab(b, a, 2.2, .3, '#fff6cf', .02); }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const a = C.road(i) - 4.4 + k * 2.2, b = C.mid(j) + s * 16.4; if ((i + j) % 2 === 0 || s > 0) { p.slab(a, b, 1.15, 2.6, '#ffffff', .025); p.slab(b, a, 2.6, 1.15, '#ffffff', .025); } }
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const b = Object.values(C.blocks).find(d => d.at[0] === i && d.at[1] === j), x = C.mid(i), z = C.mid(j); p.slab(x, z, 36, 36, '#e6dccb', .1); p.slab(x, z, 32, 32, (b && b.ground) || '#9be07f', .13); }
    // đồi, cây quanh phố để không thấy mép bản đồ
    for (let i = 0; i < 84; i++) { const a = i / 84 * 2 * PI, sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), r = 9 + (i % 4) * 3, d = (H + r + 1 + (i % 3) * 2) * Math.min(sq, 1.4), x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < H + 2 && Math.abs(z) < H + 2) continue; if (z < H * .9) p.ball(x, -2, z, r, (x > C.H0 && z < -C.H0 ? ['#eaf3ff', '#dcebfb', '#f6faff'] : ['#7fce6b', '#8ad977', '#74c467'])[i % 3], { sy: .8, seg: 10 }); }
    const m = p.mesh(); m.children.forEach(o => { o.matrixAutoUpdate = false; }); scene.add(m);
    const cl = new C.Paint(); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI, x = Math.cos(a) * 290, z = Math.sin(a) * 290; for (const [d, r, y] of [[0, 9, 0], [9, 6, -1], [-9, 7, -1]]) cl.ball(x + d, 52 + (i % 3) * 7 + y, z, r, '#ffffff', { sy: .5, seg: 9, flat: 1 }); }
    const cm = cl.mesh(); cm.children[0].material = new T.MeshBasicMaterial({ color: '#ffffff', fog: false }); scene.add(cm); W.ticks.add(t => { cm.rotation.y = t * .004; });
  }

  // ---------- bóng tròn dưới chân (một lượt vẽ cho mọi bóng)
  let shad = null; const shadowOf = []; C.shadow = (o, r) => { const s = { o, r }; shadowOf.push(s); return s; };
  function shadows() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(30,20,60,.42)'); g.addColorStop(.7, 'rgba(30,20,60,.25)'); g.addColorStop(1, 'rgba(30,20,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    shad = new T.InstancedMesh(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }), 80); shad.frustumCulled = false; scene.add(shad);
  }
  C.unshadow = o => { for (let i = shadowOf.length; i--;) if (shadowOf[i].o === o) shadowOf.splice(i, 1); };
  const _m = () => (C._m4 = C._m4 || new T.Matrix4());
  function drawShadows() { let n = 0; for (const s of shadowOf) { if (n >= 80) break; const o = s.o; if (!o.visible || !o.parent) continue; const m = _m().makeScale(s.r, 1, s.r); m.setPosition(o.position.x, .235, o.position.z); shad.setMatrixAt(n++, m); } shad.count = n; shad.instanceMatrix.needsUpdate = true; }

  // ---------- chấm vàng dẫn đường
  let dots = null, trail = []; const TR = 26;
  C.trailTo = t => { W.goal = t ? { x: t.x, z: t.z } : null; W.goalAt = 0; W.goalP = null; if (!t) trail = []; };
  function guide() {
    if (!dots) { const p = new C.Paint(); p.at(0, 0, 0, 0, q => { q.raw(new T.ConeGeometry(.5, 1, 4).rotateX(PI / 2).scale(1, .3, 1), 0, 0, 0, 1, 1, 1, '#ffd23f', { flat: 1 }); }); const g = p.mesh().children[0].geometry; dots = new T.InstancedMesh(g, new T.MeshBasicMaterial({ color: '#ffffff', vertexColors: true }), TR); dots.frustumCulled = false; scene.add(dots); }
    if (W.goal && now > W.goalAt && (W.goalAt = now + 1.1) && !(W.goalP && W.goalP.c === C.player.car && hyp(W.goalP.x - C.player.x, W.goalP.z - C.player.z) < .6)) { const P = C.player; W.goalP = { x: P.x, z: P.z, c: P.car }; const pts = C.path(P.x, P.z, W.goal.x, W.goal.z, !!P.car); trail = [{ x: P.x, z: P.z }, ...pts.slice(1)]; }
    let n = 0; if (W.goal && trail.length > 1) {
      const step = 2.7; let left = step - (now * 2.4) % step + 1.4;
      for (let i = 1; i < trail.length && n < TR; i++) { const a = trail[i - 1], b = trail[i], L = hyp(b.x - a.x, b.z - a.z), yaw = Math.atan2(b.x - a.x, b.z - a.z); let d = left; while (d < L && n < TR) { const m = _m().makeRotationY(yaw); m.setPosition(a.x + (b.x - a.x) * d / L, .42, a.z + (b.z - a.z) * d / L); dots.setMatrixAt(n++, m); d += step; } left = d - L; }
    }
    dots.count = n; dots.instanceMatrix.needsUpdate = true;
  }

  // ---------- nhãn DOM treo trên một điểm 3D: C.label(html|phần tử, {x,y,z}|()=>điểm, {cls, far})
  C.label = (html, at, o = {}) => { const d = document.createElement('div'); d.className = 'CT-lab ' + (o.cls || ''); if (typeof html === 'string') d.innerHTML = html; else d.appendChild(html); C.ui.labels.appendChild(d); const L = { el: d, at, far: o.far || 60, max: o.max || 1.15, min: o.min || .5, ref: o.ref || 24, top: o.top || null, giu: o.giu, remove() { W.labels.delete(L); d.remove(); } }; d.style.visibility = 'hidden'; W.labels.add(L); return L; };
  let V = null;
  function drawLabels() {
    const w = innerWidth, h = innerHeight; V = V || new T.Vector3();
    for (const L of W.labels) {
      const a = typeof L.at === 'function' ? L.at() : L.at; let show = !!a && !L.hide;
      if (show) { const d = hyp(a.x - cam.position.x, a.z - cam.position.z); V.set(a.x, a.y, a.z).project(cam); show = V.z < 1 && d < L.far && Math.abs(V.x) < 1.25 && Math.abs(V.y) < 1.3; if (show) { const k = clamp(L.ref / d, L.min, L.max) * clamp(h / 800, .7, 1); let y = (1 - V.y) * h / 2; if (L.top) { if (!(now < L.ohT)) { L.oh = L.el.offsetHeight; L.ohT = now + .4; } y = Math.max(y, L.top() + L.oh * k); } let x = (V.x + 1) * w / 2; if (L.giu) { const u = L.el.offsetWidth * k / 2 + 8; x = clamp(x, u, w - u); } L.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) scale(${k.toFixed(3)})`; L.el.style.zIndex = 1000 - Math.round(d * 4); } }
      if (L.vis !== show) { L.vis = show; L.el.style.visibility = show ? '' : 'hidden'; }
    }
  }

  // ---------- người chơi
  const P = (C.player = { x: 0, z: 14, yaw: 0, v: 0, car: null, path: null, frozen: 0, anim: 'idle', held: null });
  C.halt = () => { const q = P.path; P.path = null; if (q && q.res) q.res(false); };             // dừng lại, và báo cho ai đang đợi đi tới nơi
  C.freeze = v => { P.frozen = Math.max(0, P.frozen + (v ? 1 : -1)); if (v) { C.halt(); dropJoy(); ui(); } };
  C.walkTo = (x, z, o = {}) => new Promise(res => {                    // o.force: đi kể cả khi đang khoá (cảnh dựng sẵn)
    if (P.path && P.path.res) P.path.res(false);
    const pts = C.path(P.x, P.z, x, z, !!P.car); pts.shift(); P.path = { pts: pts.length ? pts : [{ x, z }], res, force: !!o.force, near: o.near || .5, t: 0 };
  });
  const joy = { on: false, x: 0, y: 0, id: null }, keys = {}, ptr = new Map();
  const dropJoy = () => { joy.on = false; joy.id = null; joy.x = joy.y = 0; if (C.ui) C.ui.joy.style.display = 'none'; };
  C.dropTouch = () => { ptr.clear(); dropJoy(); for (const k in keys) delete keys[k]; };      // mất tiêu điểm, ra phố: bỏ hết ngón tay đang giữ
  function movePlayer(dt) {
    let dx = 0, dz = 0, want = 0; const car = P.car, top = car ? (car.def.speed || DRIVE) : WALK * (C.auto ? 3 : 1), lock = P.frozen > 0;
    const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), ky = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
    const jx = joy.on ? joy.x : kx, jy = joy.on ? joy.y : ky, jl = Math.min(1, hyp(jx, jy));
    if (!lock && jl > .15) {
      if (P.path) { const r = P.path.res; P.path = null; if (r) r(false); }
      const a = Math.atan2(jx, jy) + view.yaw; dx = Math.sin(a); dz = Math.cos(a); want = jl;
    } else if (P.path && (!lock || P.path.force)) {
      const q = P.path, a = q.pts[0], d = hyp(a.x - P.x, a.z - P.z), lastPt = q.pts.length === 1, r = lastPt ? Math.max(q.near, car ? 1.6 : 0) : car ? 3 : .8; q.t += dt;
      if (d < r) { q.pts.shift(); if (!q.pts.length) { P.path = null; if (q.res) q.res(true); } }
      else { dx = (a.x - P.x) / d; dz = (a.z - P.z) / d; want = lastPt ? clamp(d / (car ? 6 : 1.5), .35, 1) : 1; if (car) for (const o of W.traffic) { const ex = o.x - P.x, ez = o.z - P.z, f = ex * dx + ez * dz, sd = ex * dz - ez * dx; if (f > 0 && f < 10 && Math.abs(sd) < 4.2) { const g = (sd > -.6 ? -1 : 1) * .7, ax = dx + g * dz, az = dz - g * dx, l = hyp(ax, az); dx = ax / l; dz = az / l; break; } }  if (!car && !C.auto && !q.force && C.den && C.den.near && !onRoad(P.x, P.z) && onRoad(P.x + dx * 1.1, P.z + dz * 1.1)) { const l = C.den.near(P.x, P.z); if (l && !(l.ph === 6 && l.t < 4.5) && (q.doi = (q.doi || 0) + dt) < 25) { want = 0; q.t -= dt; q.ck = 0; q.cx = null; } } }      // tới mép đường gặp đèn đỏ thì đứng đợi xanh
      if (P.path) { q.ck = (q.ck || 0) + dt; let kt = false; if (q.ck > .7) { kt = q.cx != null && hyp(P.x - q.cx, P.z - q.cz) < .8; q.ck = 0; q.cx = P.x; q.cz = P.z; } if (kt && !(q.slip > 0)) { q.slip = 1.1; const e = q.pts[q.pts.length - 1], pts = C.path(P.x, P.z, e.x, e.z, !!car); if (pts.length > 1) q.pts = pts; } if (q.slip > 0) q.slip -= dt; }   // xe húc vật cản: trượt ngang ra rồi tìm đường lại
      if (!q.max) { let L = d; q.pts.forEach((b, i) => { if (i) L += hyp(b.x - q.pts[i - 1].x, b.z - q.pts[i - 1].z); }); q.max = 20 + L / top * 1.8; }
      if (P.path && q.t > q.max) { P.x = q.pts[q.pts.length - 1].x; P.z = q.pts[q.pts.length - 1].z; P.path = null; if (q.res) q.res(true); }          // kẹt quá lâu thì đưa thẳng tới nơi và coi như đã tới
    }
    if (want) { const a = Math.atan2(dx, dz); if (car) { const e = Math.abs(Math.atan2(Math.sin(a - P.yaw), Math.cos(a - P.yaw))); want *= e > 1.2 ? .35 : e > .6 ? .65 : 1; } P.yaw = lerpA(P.yaw, a, 1 - Math.exp(-dt * (car ? 4.2 : 11))); }
    P.v += (want * top - P.v) * (1 - Math.exp(-dt * (car ? (want ? 2.4 : 4.5) : 12)));
    if (P.v > .05) {
      const slip = P.path && P.path.slip > 0 && want; if (slip) P.v = Math.max(P.v, 5); const n = Math.max(1, Math.ceil(P.v * dt / .5)), mx = car && !slip ? Math.sin(P.yaw) : want ? dx : Math.sin(P.yaw), mz = car && !slip ? Math.cos(P.yaw) : want ? dz : Math.cos(P.yaw); let hit = false;
      for (let i = 0; i < n; i++) { P.x += mx * P.v * dt / n; P.z += mz * P.v * dt / n; hit = push(P, slip ? (car ? .8 : .35) : car ? CAR_R : KID_R) || hit; }
      for (const o of [...W.npcs, ...W.traffic]) { if (o === car || !o.g.visible) continue; if (car && o.viec && !o.dung) { const ax = o.x - P.x, az = o.z - P.z, ad = hyp(ax, az); if (ad < CAR_R + 1 && ad > .01) { o.x += ax / ad * dt * 7; o.z += az / ad * dt * 7; o.duong = null; } continue; } const r = (slip ? .3 : car ? CAR_R : KID_R) + (o.r || .7), ex = P.x - o.x, ez = P.z - o.z, d = hyp(ex, ez); if (d < r && d > .01) { P.x = o.x + ex / d * r; P.z = o.z + ez / d * r; if (car) hit = true; } }
      if (hit && car && P.v > 7) { P.v *= .35; G.sfx('pop'); }
      if (hit && P.path && !car) P.path.t += dt * 3;
    }
    const spin = P.v; P.lift = (P.lift || 0) + ((!car && W.pads.some(s => !s.off && s.high && hyp(P.x - s.x, P.z - s.z) < s.r) ? .27 : 0) - (P.lift || 0)) * Math.min(1, dt * 14);
    if (car) { car.x = P.x; car.z = P.z; car.yaw = P.yaw; car.g.position.set(P.x, .14, P.z); car.g.rotation.y = P.yaw; car.roll(spin * dt); }
    const act = hero.a, seat = car && (car.def.seat || [0, .75, 0]); act.root.rotation.set(0, P.yaw, 0);
    if (car) act.root.position.set(P.x + Math.sin(P.yaw) * seat[2] + Math.cos(P.yaw) * seat[0], .14 + seat[1], P.z + Math.cos(P.yaw) * seat[2] - Math.sin(P.yaw) * seat[0]); else act.root.position.set(P.x, .14 + P.lift + (P.hop > 0 ? Math.sin((1 - P.hop) * PI) * 1.3 : 0), P.z);
    if (P.hop > 0) P.hop = Math.max(0, P.hop - dt * 2);
    act.pose(car ? 'sit' : P.anim !== 'idle' ? P.anim : P.v > .6 ? (P.held ? 'carry' : P.v > WALK * .75 ? 'run' : 'walk') : P.held ? 'hold' : 'idle', now);
    if (P.held) { P.held.position.set(act.root.position.x, act.root.position.y + 2.5, act.root.position.z); P.held.rotation.y = P.yaw; }
  }
  C.jump = () => { if (!P.hop && !P.car) { P.hop = 1; G.sfx('pop'); } };
  C.play = async (anim, ms = 900) => { P.anim = anim; await new Promise(r => setTimeout(r, C.auto ? 60 : ms)); if (P.anim === anim) P.anim = 'idle'; };
  C.free3 = g => { scene.remove(g); C.unshadow(g); g.traverse(o => o.geometry && o.geometry.dispose()); };   // bỏ hẳn một nhóm vẽ bằng Paint (vật liệu dùng chung nên giữ)
  C.hold = g => { if (P.held) { scene.remove(P.held); if (P.held !== g) P.held.traverse(o => o.geometry && o.geometry.dispose()); } P.held = g || null; if (g) scene.add(g); };

  // anh hoặc em chạy theo sau
  const hero = { a: null }, pal = { a: null, x: 1.5, z: 15, yaw: 0, v: 0 };
  function movePal(dt) {
    const a = pal.a; if (!a) return; const car = P.car, s = car && (car.def.seat2 || [0, .75, -1.35]);
    if (car) { pal.x = P.x; pal.z = P.z; a.root.rotation.set(0, P.yaw, 0); a.root.position.set(P.x + Math.sin(P.yaw) * s[2] + Math.cos(P.yaw) * s[0], .14 + s[1], P.z + Math.cos(P.yaw) * s[2] - Math.sin(P.yaw) * s[0]); a.pose('sit', now + .4); return; }
    const gx = pal.spot ? pal.spot.x : P.x - Math.sin(P.yaw) * 2.1 + Math.cos(P.yaw) * 1.1, gz = pal.spot ? pal.spot.z : P.z - Math.cos(P.yaw) * 2.1 - Math.sin(P.yaw) * 1.1, d = hyp(gx - pal.x, gz - pal.z);
    if (d > 16) { pal.x = gx; pal.z = gz; } const go = d > (pal.spot ? .15 : pal.v > .5 ? .5 : 1.4); pal.v += ((go ? clamp(d * 3, 3, WALK * 1.25) : 0) - pal.v) * (1 - Math.exp(-dt * 9));
    if (pal.v > .2 && d > .1) { pal.x += (gx - pal.x) / d * Math.min(d, pal.v * dt); pal.z += (gz - pal.z) / d * Math.min(d, pal.v * dt); push(pal, .55); pal.yaw = lerpA(pal.yaw, Math.atan2(gx - pal.x, gz - pal.z), 1 - Math.exp(-dt * 9)); }
    a.root.position.set(pal.x, .14, pal.z); a.root.rotation.set(0, pal.yaw, 0); a.pose(pal.anim || (pal.v > 1 ? 'run' : 'idle'), now + .4);
  }
  C.pal = pal;

  // ---------- xe
  function Car(def, x, z, yaw, o = {}) {
    const p = new C.Paint(), wh = []; def.build(p, (wx, wz, r = .5, color) => wh.push([wx, wz, r, color])); const g = p.mesh();
    const c = { def, g, x, z, yaw, r: 2, parts: p.parts, wheels: [], roll(d) { this.wheels.forEach(w => { w.rotation.x += d / w._r; }); } };
    for (const zz of [...new Set(wh.map(w => w[1]))]) { const q = new C.Paint(), row = wh.filter(w => w[1] === zz), r = row[0][2]; row.forEach(([wx, , rr, col]) => { q.cyl(wx + .18, 0, 0, rr, .36, '#39324f', { rz: PI / 2, seg: 14 }); q.cyl(wx + (wx > 0 ? .2 : -.12), 0, 0, rr * .5, .1, col || '#e8edf5', { rz: PI / 2, seg: 8 }); q.box(wx, -.06, 0, .42, .12, rr * 1.2, '#cfd6e2'); }); const m = q.mesh(); m.position.set(0, r, zz); m._r = r; g.add(m); c.wheels.push(m); }
    g.position.set(x, .14, z); g.rotation.y = yaw; scene.add(g); C.shadow(g, def.bike ? 1.7 : 2.4); return Object.assign(c, o);
  }
  C.Car = Car;                                                           // dựng một chiếc xe rời, không vào gara (khu đua xe)
  C.spawnCar = (id, x, z, yaw = 0) => { const c = Car(C.cars[id], x, z, yaw, { id }); W.garage = W.garage || []; W.garage.push(c); return c; };
  C.enter = c => { if (P.car) return; P.car = c; P.x = c.x; P.z = c.z; P.yaw = c.yaw; P.v = 0; P.path = null; C.hornOK = 0; G.sfx('correct'); if (c.solid) c.solid.off = true; ui(); };
  C.leave = () => { const c = P.car; if (!c) return; P.car = null; P.v = 0; const ox = P.x, oz = P.z; let best = null; for (const a of [PI / 2, -PI / 2, PI, 0]) { const t = { x: ox + Math.sin(c.yaw + a) * 3, z: oz + Math.cos(c.yaw + a) * 3 }, k = { ...t }; push(k, KID_R); if (!best || hyp(k.x - t.x, k.z - t.z) < best.e) best = { ...k, e: hyp(k.x - t.x, k.z - t.z) }; } if (C.onRoad(best.x, best.z)) for (const r of [3, 5, 7]) { const o = [PI / 2, -PI / 2, PI, 0].map(a => ({ x: ox + Math.sin(c.yaw + a) * r, z: oz + Math.cos(c.yaw + a) * r })).find(t => !C.onRoad(t.x, t.z) && C.free(t.x, t.z, KID_R + .2)); if (o) { best = o; break; } }      // xuống xe lên vỉa hè, không đứng giữa đường
    P.x = best.x; P.z = best.z; pal.x = P.x; pal.z = P.z; G.sfx('pop'); ui(); };
  // xe chạy trong phố: đi vòng quanh các ô phố bên phải đường, dừng khi có người
  function traffic(dt) {
    for (const c of W.traffic) {
      const L = c.loop, a = L[c.i], d = hyp(a.x - c.x, a.z - c.z); if (d < 1.4) c.i = (c.i + 1) % L.length;
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), ahead = o => { const ex = o.x - c.x, ez = o.z - c.z, f = ex * fx + ez * fz; return f > 0 && f < 8.5 && Math.abs(ex * fz - ez * fx) < 2.6; };
      const same = o => Math.cos(o.yaw - c.yaw) > .5; let hold = ahead(P) || (!P.car && ahead(pal)) || W.traffic.some(o => o !== c && ahead(o) && same(o) && (o.x !== c.x || o.z !== c.z)), stop = hold || W.traffic.some(o => o !== c && ahead(o) && !same(o) && o.id < c.id) || (W.garage || []).some(o => o !== P.car && ahead(o)); if (stop && !c.st) c.st = now; if (!stop) c.st = 0; if (c.st && now - c.st > 9 && !hold) stop = false;
      c.v += ((stop ? 0 : 6.5) - c.v) * (1 - Math.exp(-dt * 3)); c.yaw = lerpA(c.yaw, Math.atan2(a.x - c.x, a.z - c.z), 1 - Math.exp(-dt * 3.2)); c.x += Math.sin(c.yaw) * c.v * dt; c.z += Math.cos(c.yaw) * c.v * dt;
      c.g.visible = hyp(c.x - cam.position.x, c.z - cam.position.z) < 110; if (c.g.visible) { c.g.position.set(c.x, .14, c.z); c.g.rotation.y = c.yaw; c.roll(c.v * dt); }
    }
  }

  // ---------- nhân vật trong phố
  C.addNpc = def => {
    const b = C.noi(def.block), v = C.villager(def.look), n = { id: def.id, def, v, g: v.g, x: (b ? b.x : 0) + def.at[0], z: (b ? b.z : 0) + def.at[1], yaw: def.face || 0, home: null, r: .75, anim: 'idle', seed: W.npcs.length * 1.7 };
    n.home = { x: n.x, z: n.z, yaw: n.yaw }; const holder = new T.Group(); holder.add(v.g); n.g = holder; scene.add(holder); C.shadow(holder, 1); holder.position.set(n.x, .14, n.z); W.npcs.push(n);
    if (def.viec) { n.dan = true; n.wi = Math.floor(Math.random() * def.viec.length); n.viec = def.viec.map(w => ({ ...w, x: b.x + w.at[0], z: b.z + w.at[1] })); }     // người dân: đi quanh khu, mỗi chỗ làm một việc
    if (def.walk) n.walk = def.walk.map(([x, z]) => ({ x: b.x + x, z: b.z + z }));
    return n;
  };
  C.who = id => { const n = W.npcs.find(n => n.id === id); if (n && C.busy && !C.nhip) n.dung = 1; return n; };      // dung: nhiệm vụ đang cần người này, đừng ẩn
  // người dân có `viec`: [{ at, face, anim, s }]. Ở xa thì hiện sẵn ở chỗ mới, ở gần thì đi bộ tới. Đang có việc thì đứng yên cho bé dễ tìm.
  function lamViec(n, dc) {
    const w = n.viec[n.wi % n.viec.length]; if (n.talking || hyp(P.x - n.x, P.z - n.z) < 4.2) return { dung: 1 };
    if (n.duong) { const g = n.duong[0]; if (!g) n.duong = null; else if (hyp(g.x - n.x, g.z - n.z) < .3) { n.duong.shift(); return {}; } else return { go: g }; }
    if (hyp(w.x - n.x, w.z - n.z) < .5) { if (!n.het) n.het = now + (w.s || 9); if (now > n.het && !n.bang && !C.busy) { n.het = 0; n.wi++; } return { w }; }
    if (C.busy && dc < 60) return {}; if (dc > 60) { n.x = w.x; n.z = w.z; return { w }; }
    const q = C.path(n.x, n.z, w.x, w.z); q.shift(); if (q.length) n.duong = q; else { n.x = w.x; n.z = w.z; } return {};
  }
  function moveNpcs(dt) {
    for (const n of W.npcs) {
      const dc = hyp(n.x - cam.position.x, n.z - cam.position.z); n.g.visible = !n.hidden && dc < (n.dan ? 42 : 72) && !(n.viec && C.busy && (C.san || C.san0) && !n.dung && !n.to && !n.lead && !n.talking && (hyp(n.x - (C.san || C.san0).x, n.z - (C.san || C.san0).z) < 14 || dc < 10)); /* người dân tạm tránh khỏi sân chơi */ let go = null, sp = 3.2, viec = null;
      if (n.lead) { const d = hyp(P.x - n.x, P.z - n.z); if (d > 3) { go = P; sp = Math.min(WALK * 1.1, d * 2.2); } }
      else if (n.to) { go = n.to; sp = n.to.v || 4.5; if (hyp(go.x - n.x, go.z - n.z) < .3) { const r = n.to.res; n.to = n.to.next && n.to.next.length ? { ...n.to.next[0], v: sp, res: r, next: n.to.next.slice(1) } : null; if (!n.to && r) r(); go = null; } }
      else if (n.walk && !n.talking && hyp(P.x - n.x, P.z - n.z) > 5) { n.wi = n.wi || 0; go = n.walk[n.wi % n.walk.length]; sp = 2; if (hyp(go.x - n.x, go.z - n.z) < .4) n.wi++; }
      else if (n.viec) { const r = lamViec(n, dc); if (r.go) { go = r.go; sp = 2; } else if (r.w) { viec = r.w; if (hyp(P.x - n.x, P.z - n.z) > 4.2) n.yaw = lerpA(n.yaw, viec.face || 0, 1 - Math.exp(-dt * 5)); } }
      if (go) { const d = hyp(go.x - n.x, go.z - n.z) || 1; n.x += (go.x - n.x) / d * Math.min(d, sp * dt); n.z += (go.z - n.z) / d * Math.min(d, sp * dt); n.yaw = lerpA(n.yaw, Math.atan2(go.x - n.x, go.z - n.z), 1 - Math.exp(-dt * 8)); }
      else if (hyp(P.x - n.x, P.z - n.z) < (viec ? 4.2 : 9)) n.yaw = lerpA(n.yaw, Math.atan2(P.x - n.x, P.z - n.z), 1 - Math.exp(-dt * 5));
      const nghi = viec && viec.bong && dc < 34 && !C.busy && !n.bang && !n.talking;                 // bóng nghĩ: một hình cho biết đang làm gì, không cần giọng
      if (nghi && n.bb !== viec.bong) { if (n.bl) n.bl.remove(); n.bb = viec.bong; n.bl = C.label(`<div class="CT-place" style="font-size:30px;line-height:1.1">${viec.bong}</div>`, () => ({ x: n.x, y: 3.6, z: n.z }), { far: 34, min: .5 }); } else if (!nghi && n.bl) { n.bl.remove(); n.bl = n.bb = null; }
      if (!n.g.visible) continue; n.g.position.set(n.x, .14 + (n.y || 0), n.z); n.g.rotation.y = n.yaw; const dang = go ? 'walk' : n.anim !== 'idle' ? n.anim : n.talking ? 'talk' : n.bang ? 'wave' : (viec && viec.anim) || 'idle'; if (typeof dang === 'function') { n.v.pose('idle', now + n.seed); dang(n.v, now + n.seed, n); } else n.v.pose(dang, now + n.seed);
    }
  }
  C.npcTo = (id, x, z, v = 4.5) => new Promise(res => { const n = C.who(id), pts = C.path(n.x, n.z, x, z); pts.shift(); if (!pts.length) return res(); n.to = { ...pts[0], v, res, next: pts.slice(1) }; });

  // ---------- máy quay: view.yaw là hướng nhìn (0 = nhìn về phía bắc). shot: góc quay dựng sẵn { x, y, z, yaw, dist, pitch }
  const view = (C.view = { yaw: 0, x: 0, y: 2, z: 0, dist: 15, pitch: .5, shot: null, drag: 0 });
  C.shot = s => { view.shot = s; };
  C.openYaw = (x, z, dist, yaw = 0, pitch = .3) => {                     // hướng gần 'yaw' nhất mà từ máy quay tới (x, z) không vướng gì
    for (const a of [0, .45, -.45, .9, -.9, 1.4, -1.4, 2, -2, PI]) {
      const sx = Math.sin(yaw + a), sz = Math.cos(yaw + a); let ok = true;
      for (let d = 2.4; d < dist + 1 && ok; d += .6) { const px = x + sx * d, pz = z + sz * d, h = 1.6 + d * Math.sin(pitch); for (const s of W.hash.get(key(px, pz)) || []) { if (s.off || h > (s.h || 9)) continue; if (s.r ? hyp(px - s.x, pz - s.z) < s.r + 1.1 : px > s.x0 - .8 && px < s.x1 + .8 && pz > s.z0 - .8 && pz < s.z1 + .8) { ok = false; break; } } }
      if (ok) return yaw + a;
    }
    return yaw;
  };
  function camera(dt) {
    const s = view.shot || (C.in && { x: C.in.x + clamp(P.x - C.in.x, -C.in.size[0] / 2 + 7, C.in.size[0] / 2 - 7) * (C.in.size[0] > 15 ? 1 : 0), z: C.in.z + clamp(P.z - C.in.z, -3, 3) * .5, y: 1.6, yaw: 0, dist: C.in.size[1] + 5.5, pitch: .5 }), bean = G.KID === 'bean', car = !!P.car, k = 1 - Math.exp(-dt * (s ? 3.2 : 5));
    const tx = s && s.x != null ? s.x : P.x, tz = s && s.z != null ? s.z : P.z, ty = s && s.y != null ? s.y : car ? 2.4 : 2;
    let dist = s && s.dist ? s.dist : car ? 19 : bean ? 17 : 13.5, pitch = s && s.pitch ? s.pitch : bean ? .72 : car ? .46 : .42;
    if (s && s.yaw != null) view.yaw = lerpA(view.yaw, s.yaw, k); else if (bean) view.yaw = lerpA(view.yaw, 0, k); else if (P.v > 1.5 && now > view.drag && !(P.path && P.path.force)) { const back = Math.abs(Math.atan2(Math.sin(P.yaw - view.yaw), Math.cos(P.yaw - view.yaw))); if (joy.on && back < .9) { /* đi lùi về phía máy quay: đừng xoay vòng vòng */ } else view.yaw = lerpA(view.yaw, P.yaw - PI, 1 - Math.exp(-dt * (car ? 2.4 : joy.on || keys.w ? 1.1 : 1.5))); }
    view.x += (tx - view.x) * k * 1.4; view.z += (tz - view.z) * k * 1.4; view.y += (ty - view.y) * k; if (hyp(tx - view.x, tz - view.z) > 34) { view.x = tx; view.z = tz; }
    // nhà che bé: kéo máy quay lại gần và lên cao
    const sx = Math.sin(view.yaw), sz = Math.cos(view.yaw); if (!s || (car && s.x == null)) {                                                        // chọn góc cao vừa đủ để không khối nào che bé
      const shut = a => { const ca = Math.cos(a), sa = Math.sin(a); let n = 0; for (let d = 1; d < dist + .5; d += .5) { const x = Math.floor((view.x + sx * d * ca + 126) * 2), z = Math.floor((view.z + sz * d * ca + 126) * 2); if (x >= 0 && z >= 0 && x < 504 && z < 504 && view.y - .6 + d * sa < W.tall[z * 504 + x]) n++; } return n; };
      let best = 1e9, b = pitch; for (let a = pitch; a < 1.55; a += .08) { const n = shut(a), v = n + (a - pitch) * .5; if (v < best) { best = v; b = a; } if (!n) break; } pitch = b;
    }
    view.dist += (dist - view.dist) * k; view.pitch += (pitch - view.pitch) * k; const c = Math.cos(view.pitch) * view.dist;
    cam.position.set(view.x + sx * c, view.y + Math.sin(view.pitch) * view.dist, view.z + sz * c); cam.lookAt(view.x, view.y, view.z);
  }

  // ---------- chạm: nửa trái kéo là cần điều khiển, nửa phải kéo là xoay máy quay, chạm nhẹ là đi tới đó
  function input() {
    cvs.addEventListener('pointerdown', e => { cvs.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, at: performance.now(), mode: '' }); C.touched = now; });
    cvs.addEventListener('pointermove', e => {
      const p = ptr.get(e.pointerId); if (!p) return; if (!P.frozen && !joy.on && (p.mode === 'dead' || p.mode === 'joy')) { p.mode = ''; p.sx = e.clientX; p.sy = e.clientY; p.left = p.late = true; } const dx = e.clientX - p.sx, dy = e.clientY - p.sy;
      if (!p.mode && hyp(dx, dy) > 16) { p.mode = (p.left || p.sx < innerWidth * .5) && !joy.on ? 'joy' : 'cam'; if (p.mode === 'joy') { if (P.frozen) { p.mode = 'dead'; C.nudge && C.nudge(); return; } joy.on = true; joy.id = e.pointerId; C.ui.joy.style.cssText = `display:block;left:${p.sx}px;top:${p.sy}px`; } }
      if (p.mode === 'joy' && joy.id === e.pointerId) { const k = Math.min(1, hyp(dx, dy) / 70), a = Math.atan2(dx, dy); joy.x = Math.sin(a) * k; joy.y = Math.cos(a) * k; C.ui.knob.style.transform = `translate(${joy.x * 62}px,${joy.y * 62}px)`; }
      if (p.mode === 'cam' && G.KID === 'bum' && !view.shot) { view.yaw -= (e.clientX - p.x) * .0065; view.drag = now + 2.2; }
      p.x = e.clientX; p.y = e.clientY;
    });
    const up = e => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); const ms = performance.now() - p.at, d = hyp(e.clientX - p.sx, e.clientY - p.sy); if (p.mode === 'joy' && joy.id === e.pointerId) dropJoy(); if (e.type === 'pointerup' && !p.late && p.mode !== 'dead' && (p.mode ? ms < 450 && d < 30 : ms < 3000)) tap(p.sx, p.sy); };
    cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', up); cvs.addEventListener('click', () => { }); cvs.addEventListener('lostpointercapture', up);
    addEventListener('keydown', e => { if (!on || /input|textarea/i.test(e.target.tagName)) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = true; if (k === ' ') { e.preventDefault(); C.jump(); } if (k === 'e' || k === 'Enter') C.ui.act.onclick && !C.ui.act.hidden && C.ui.act.onclick(); });
    addEventListener('keyup', e => { delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; }); addEventListener('blur', C.dropTouch); document.addEventListener('visibilitychange', () => { if (document.hidden) C.dropTouch(); });
  }
  const ndc = (o, y) => { const v = new T.Vector3(o.x, y, o.z).project(cam); return v.z < 1 ? [(v.x + 1) * innerWidth / 2, (1 - v.y) * innerHeight / 2] : [-1e4, 0]; };
  function tap(x, y) { if (now < (W.nghiTap || 0)) return;
    if (P.frozen) { C.nudge && C.nudge(); return; }
    const near = (o, h, r) => { const [a, b] = ndc(o, h); return hyp(a - x, b - y) < r; };
    const nhan = (W.taps || []).map(h => { const e = h.el && h.el.style.visibility !== 'hidden' && h.el.firstElementChild, r = e && e.getBoundingClientRect(); return r && r.width && x > r.left - 8 && x < r.right + 8 && y > r.top - 8 && y < r.bottom + 14 ? [hyp(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2), h] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0])[0]; if (nhan) { nhan[1].fn(); return; }     // ngón nằm trong nhãn nào thì là nhãn đó
    const be = (W.taps || []).filter(h => h.r).map(h => { const [a, b] = ndc(h, .2), [c, e] = ndc({ x: h.x + h.r, z: h.z }, .2), [f, g] = ndc({ x: h.x, z: h.z + h.r }, .2); return [hyp((x - a) / Math.max(20, hyp(c - a, e - b)), (y - b) / Math.max(20, hyp(f - a, g - b))), h]; }).filter(q => q[0] < 1.12).sort((a, b) => a[0] - b[0])[0]; if (be) { be[1].fn(); return; }     // chạm vào mặt bệ cũng như chạm vào nhãn
    const cham = (W.taps || []).filter(h => near(h, h.h || 1, h.px || 90)).map(h => { const [a, b] = ndc(h, h.h || 1); return [hyp(a - x, b - y), h]; }).sort((a, b) => a[0] - b[0])[0]; if (cham) { cham[1].fn(); return; }
    const n = W.npcs.filter(n => n.g.visible && near(n, 1.6, 85)).sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0];
    if (n && !P.car) { ping(n.x, n.z); const d = hyp(P.x - n.x, P.z - n.z) || 1; C.walkTo(n.x + (P.x - n.x) / d * 2, n.z + (P.z - n.z) / d * 2).then(ok => { if (ok && hyp(P.x - n.x, P.z - n.z) < 4.5 && C.onNpc) C.onNpc(n); }); return; }
    const c = !P.car && !C.noCar && (W.garage || []).find(c => near(c, 1.4, 95)); if (c) { ping(c.x, c.z); C.walkTo(c.x, c.z, { near: 2.8 }).then(() => { if (hyp(P.x - c.x, P.z - c.z) < 4.5 && !C.noCar && !P.frozen) C.enter(c); }); return; }
    const v = new T.Vector3((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, .5).unproject(cam).sub(cam.position).normalize(); if (v.y > -.02) return; const k = -cam.position.y / v.y; if (k > 90) return;
    const I = C.in, gx = I ? clamp(cam.position.x + v.x * k, I.x - I.size[0] / 2 + 1, I.x + I.size[0] / 2 - 1) : clamp(cam.position.x + v.x * k, 2 - C.HALF, C.HALF - 2), gz = I ? clamp(cam.position.z + v.z * k, I.z - I.size[1] / 2 + 1, I.z + I.size[1] / 2 - 1) : clamp(cam.position.z + v.z * k, 2 - C.HALF, C.HALF - 2); ping(gx, gz); C.walkTo(gx, gz);
  }
  let pin = null; function ping(x, z) { G.sfx('tap'); if (!pin) { pin = new T.Mesh(new T.RingGeometry(.55, .85, 24).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })); scene.add(pin); } pin.position.set(x, .22, z); pin._t = now; }

  // ---------- giao diện
  const CSS = `
#city{background:#bfe8ff;overflow:hidden;font-family:"Nunito","Baloo 2",Arial,sans-serif;color:#2b2140;user-select:none;-webkit-user-select:none}
#city canvas.CT-cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.CT-labs{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}.CT-lab{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform}
.CT-b{position:absolute;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;z-index:30;padding:0;color:#2b2140}
.CT-fade{position:absolute;inset:0;z-index:80;background:#2b2140;animation:CT-fi .24s}.CT-fade.out{opacity:0;transition:opacity .4s}@keyframes CT-fi{from{opacity:0}}
.CT-b[hidden]{display:none}.CT-b:active{transform:translateY(4px)}
.CT-act{right:36px;bottom:40px;width:136px;height:136px;font-size:70px;background:#ffd23f;animation:CT-p 1.1s ease-in-out infinite}
@keyframes CT-p{50%{transform:scale(1.08)}}
.CT-joy{display:none;position:absolute;width:0;height:0;z-index:25;pointer-events:none}.CT-joy:before{content:"";position:absolute;left:-78px;top:-78px;width:156px;height:156px;border-radius:50%;background:rgba(255,255,255,.35);border:5px solid rgba(255,255,255,.8);box-sizing:border-box}
.CT-joy i{position:absolute;left:-38px;top:-38px;width:76px;height:76px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;box-sizing:border-box}
.CT-map{position:absolute;right:18px;top:16px;width:168px;height:168px;border-radius:50%;border:6px solid #2b2140;background:#8fd676;z-index:28;box-shadow:0 6px 0 rgba(0,0,0,.2)}
.CT-star{position:absolute;right:204px;top:20px;z-index:28;background:#fffaf0;border:5px solid #2b2140;border-radius:40px;padding:4px 18px;font-size:30px;font-weight:900}
.CT-star,.CT-map:not(.BDL-ok){pointer-events:none}@media(max-height:780px){.CT-h1,.CT-h2{top:var(--t)!important;right:146px!important}}@media(max-height:700px){.CT-h1,.CT-h2{right:160px!important}#city .CT-map{width:128px;height:128px;top:12px;right:18px}.CT-star{right:158px;top:12px;font-size:23px;border-width:4px;padding:2px 13px}}
.CT-load{position:absolute;inset:0;z-index:90;background:linear-gradient(#8fdcff,#d9f5ff);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;font-size:44px;font-weight:900}.CT-load b{font-size:120px;animation:CT-p 1s infinite}
.CT-load i{display:block;width:420px;height:30px;border-radius:20px;border:5px solid #2b2140;background:#fffaf0;overflow:hidden}.CT-load i u{display:block;height:100%;width:0;background:#7ed957;transition:width .2s}
.CT-bang{font-size:58px;font-weight:900;width:84px;height:84px;border-radius:50%;background:#ffd23f;border:6px solid #2b2140;display:flex;align-items:center;justify-content:center;animation:CT-j .7s ease-in-out infinite alternate}@keyframes CT-j{to{transform:translateY(-14px)}}
.CT-place{background:rgba(255,250,240,.94);border:4px solid #2b2140;border-radius:22px;padding:2px 16px;font-size:26px;font-weight:900;white-space:nowrap}
`;
  function dom() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement('section'); el.className = 'scr'; el.id = 'city'; document.body.insertBefore(el, document.querySelector('#gate'));
    el.innerHTML = `<canvas class="CT-cv"></canvas><div class="CT-labs"></div><div class="CT-joy"><i></i></div><button class="CT-b CT-home" style="left:16px;top:14px" aria-label="Về nhà">🏠</button><button class="CT-b CT-act" hidden></button><button class="CT-b CT-out" style="right:44px;bottom:200px" hidden aria-label="Xuống xe">🚶</button><button class="CT-b CT-door" style="right:54px;bottom:200px;width:100px;height:100px;font-size:54px" hidden>🚪</button><canvas class="CT-map" width="168" height="168"></canvas><div class="CT-star">⭐ <span></span></div><div class="CT-play"></div><div class="CT-load"><b>🏙️</b><span>Thành phố đang mở cửa…</span><i><u></u></i></div>`;
    const q = s => el.querySelector(s); C.el = el; cvs = q('.CT-cv');
    C.ui = { labels: q('.CT-labs'), joy: q('.CT-joy'), knob: q('.CT-joy i'), home: q('.CT-home'), act: q('.CT-act'), out: q('.CT-out'), door: q('.CT-door'), map: q('.CT-map'), star: q('.CT-star span'), play: q('.CT-play'), load: q('.CT-load'), bar: q('.CT-load u') };
    C.ui.home.onclick = () => { G.sfx('tap'); C.goHome(); }; C.ui.out.onclick = () => { if (!P.frozen) C.leave(); };
  }
  // nút lớn góc phải: nói chuyện hoặc lên xe
  function ui() {
    const a = C.ui.act; C.ui.out.hidden = !P.car || C.noLeave; if (ui.s !== G.state.stars) C.ui.star.textContent = ui.s = G.state.stars;
    let act = null, cua = null; if (!P.frozen && !P.car) {
      const n = W.npcs.filter(n => !n.hidden && hyp(n.x - P.x, n.z - P.z) < 3.8 && C.canTalk && C.canTalk(n)).sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0], c = (W.garage || []).find(c => hyp(c.x - P.x, c.z - P.z) < 4.6);
      const y = !n && !C.busy && Object.values(C.toys).filter(y => (!y.kid || y.kid === 'both' || y.kid === G.KID) && y.x != null && (y.room || null) === (C.in || null) && hyp(y.x - P.x, y.z - P.z) < (y.r || 3.4)).sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0];
      const o = !C.busy && (C.in ? hyp(P.x - C.in.x, P.z - C.in.z - C.in.size[1] / 2 + 1.4) < 2.4 && ['🚪', 'Ra ngoài', () => C.exitRoom()] : (() => { const r = Object.values(C.rooms).find(r => hyp(P.x - r.dx, P.z - r.dz) < 2.6); return r && [r.icon, 'Vào ' + r.name, () => C.enterRoom(r.id)]; })());
      if (o && !y && !n) act = o; else if (o) cua = o; if (act) ; else if (y) act = [y.icon, y.name, () => C.playToy(y)]; else if (n) act = ['💬', 'Nói chuyện', () => C.onNpc(n)]; else if (c && !C.noCar) act = [c.def.icon, 'Lên xe', () => C.enter(c)];
    }
    const d = C.ui.door; d.hidden = !cua; if (cua) { if (d.textContent !== '🚪') d.textContent = '🚪'; d.setAttribute('aria-label', cua[1]); d.onclick = () => { G.sfx('tap'); cua[2](); }; }     // cửa gần trò chơi hoặc bạn: có nút cửa riêng
    a.hidden = !act; if (act) { if (a.textContent !== act[0]) a.textContent = act[0]; a.setAttribute('aria-label', act[1]); a.onclick = () => { G.sfx('tap'); act[2](); }; }
  }
  C.refresh = ui;
  // ---------- nút phụ ở cột phải, dưới bản đồ (tối đa 3): C.hud({ id, icon, label, fn, show? })
  const huds = []; C.hud = o => { const b = G.el('button', 'CT-b CT-hud', o.icon); b.setAttribute('aria-label', o.label); b.classList.add('CT-h' + huds.length); b.style.cssText = `--t:${204 + (huds.length - 1) * 96}px;right:50px;top:${202 + huds.length * 94}px;width:82px;height:82px;font-size:42px`; b.onclick = () => { if (P.frozen) return; G.sfx('tap'); o.fn(b); }; el.appendChild(b); huds.push({ o, b }); return b; };
  const hudVis = () => huds.forEach(h => { h.b.hidden = !!C.busy || (h.o.show ? !h.o.show() : false); });

  // ---------- trong nhà: dựng khi bé vào lần đầu, đặt xa ngoài thành phố, tường trước mở như nhà búp bê
  function buildRoom(r) {
    const [w, d] = r.size, p = new C.Paint(), wall = r.wall || '#ffe9c4', fl = r.floor || '#e2b27a', H = r.high || 6.5; r.x = 1000 + Object.keys(C.rooms).indexOf(r.id) * 90; r.z = 0;
    p.box(0, -1.2, 0, w + 1, 1.2, d + 1, '#8a6a4f'); p.slab(0, 0, w, d, fl, .02); for (let i = 1; i < w / 2; i++) p.slab(-w / 2 + i * 2, 0, .06, d, r.plank || '#c99a63', .03);
    p.box(0, 0, -d / 2 - .25, w + 1, H, .5, wall); for (const s of [-1, 1]) p.box(s * (w / 2 + .25), 0, 0, .5, H, d, wall, { top: '#ffffff' }); p.box(0, 0, -d / 2 + .05, w, .5, .12, '#fffaf0');
    p.slab(0, d / 2 - 1.2, 4, 1.8, '#ff9f80', .05); p.slab(0, d / 2 - 1.2, 3.4, 1.3, '#ffd9a8', .07);
    p.solid(0, -d / 2 - .5, w + 4, 1); p.solid(0, d / 2 + .5, w + 4, 1); p.solid(-w / 2 - .5, 0, 1, d + 4); p.solid(w / 2 + .5, 0, 1, d + 4); const shell = p.all; r.build(p); r.all = p.all - shell; r.parts = p.parts; r.marks = p.marks;
    r.g = p.mesh(); r.g.position.set(r.x, .14, r.z); scene.add(r.g); p.solids.forEach(s => addSolid(s.r ? { x: s.x + r.x, z: s.z + r.z, r: s.r } : { x0: s.x0 + r.x, x1: s.x1 + r.x, z0: s.z0 + r.z, z1: s.z1 + r.z }));
    r.folk = (r.people || []).map((q, i) => { const v = C.villager(q.look); v.g.position.set(r.x + q.at[0], .14, r.z + q.at[1]); v.g.rotation.y = q.face || 0; const san = new T.Group(); san.position.y = .14; san.add(v.g); scene.add(san); C.shadow(v.g, 1); addSolid({ x: r.x + q.at[0], z: r.z + q.at[1], r: .75 }); return { v, q, i }; });
    for (const s of r.spots) { const y = C.toys[r.id + '_' + s.id]; y.x = r.x + s.at[0]; y.z = r.z + s.at[1]; y.lab = C.label(`<div class="CT-place">${y.icon}</div>`, { x: y.x, y: s.h || 3, z: y.z }, { far: 40, min: .7 }); }
  }
  const blink = async f => { const s = G.el('div', 'CT-fade'); el.appendChild(s); await nap(C.auto ? 30 : 260); f(); await nap(C.auto ? 30 : 200); s.classList.add('out'); setTimeout(() => s.remove(), 420); };
  const roomVis = r => { for (const o of Object.values(C.rooms)) if (o.g) { const v = o === r; o.g.visible = v; o.folk.forEach(f => { f.v.g.visible = v; }); o.spots.forEach(s => { const y = C.toys[o.id + '_' + s.id]; y.lab.hide = !v || !!C.busy; }); } };
  C.enterRoom = async id => { const r = C.rooms[id]; if (C.in || C.busy || P.car || !r) return false; C.freeze(true); G.sfx('pop'); await blink(() => { if (!C.on) return; if (!r.g) buildRoom(r); C.in = r; C._goal = W.goal; C.trailTo(null); P.x = r.x; P.z = r.z + r.size[1] / 2 - 2.6; P.yaw = PI; P.v = 0; pal.x = P.x + 1.6; pal.z = P.z + .4; view.x = P.x; view.z = r.z; view.yaw = 0; view.dist = r.size[1] + 9; C.ui.map.style.visibility = 'hidden'; roomVis(r); W.names.forEach(l => { l.hide = true; }); }); P.frozen = 0; if (r.enter) r.enter(); document.dispatchEvent(new CustomEvent('city:room', { detail: { id } })); return !!C.in; };
  const outRoom = () => { const r = C.in; if (!r) return; C.in = null; P.x = r.dx; P.z = r.dz + 1; P.yaw = 0; P.path = null; pal.x = P.x + 1.5; pal.z = P.z + 1; view.x = P.x; view.z = P.z; view.yaw = 0; C.ui.map.style.visibility = ''; roomVis(null); W.names.forEach(l => { l.hide = !!C.busy; }); document.dispatchEvent(new CustomEvent('city:room', { detail: { id: null } })); };
  C.exitRoom = async () => { if (!C.in) return; C.freeze(true); G.sfx('pop'); await blink(outRoom); P.frozen = 0; if (C._goal) C.trailTo(C._goal); };
  // ---------- ánh sáng: C.sky({ bg, fog, near, far, sun, sunI, hemi, hemiI }) đổi màu trời và đèn; trong nhà luôn sáng
  const DAY = { bg: '#bfe8ff', fog: '#bfe8ff', near: 70, far: 165, sun: '#fff1d6', sunI: 1.9, hemi: '#ffffff', hemiI: 2.1 }; let sky = { ...DAY }, skyIn = null;
  C.sky = o => { sky = { ...sky, ...o }; skyIn = null; }; C.DAY = DAY;
  function light() { const k = C.in ? 'in' : 'out'; if (skyIn === k) return; skyIn = k; const s = C.in ? { ...DAY, hemiI: 2.7, bg: C.in.bg || '#ffdcae', fog: C.in.bg || '#ffdcae' } : sky; scene.background.set(s.bg); scene.fog.color.set(s.fog); scene.fog.near = s.near; scene.fog.far = s.far; C.lights.sun.color.set(s.sun); C.lights.sun.intensity = s.sunI; C.lights.hemi.color.set(s.hemi); C.lights.hemi.intensity = s.hemiI; }
  let base = null;
  function minimap() {
    const S = 168, k0 = 1.25, k = P.car ? .8 : 1.05, c = C.ui.map.getContext('2d'), B2 = 350;
    if (!base) { base = document.createElement('canvas'); base.width = base.height = 2 * B2; const b = base.getContext('2d'); b.fillStyle = '#6fc8ee'; b.fillRect(0, 0, 2 * B2, 2 * B2); b.textAlign = 'center'; b.textBaseline = 'middle'; const o = (x0, x1, z0, z1) => b.fillRect(B2 + x0 * k0, B2 + z0 * k0, (x1 - x0) * k0, (z1 - z0) * k0); for (const v of Object.values(C.VUNG)) { b.fillStyle = v.ground; o(v.x - v.w / 2, v.x + v.w / 2, v.z - v.d / 2, v.z + v.d / 2); } b.fillStyle = '#70798c'; for (const r of C.roads) o(...r); o(-C.H0, C.H0, -C.H0, C.H0); b.font = '46px sans-serif'; for (const v of Object.values(C.VUNG)) b.fillText(v.icon, B2 + (v.x + v.hub[0]) * k0, B2 + (v.z + v.hub[1]) * k0); for (const d of Object.values(C.blocks)) { b.fillStyle = d.ground || '#9be07f'; b.fillRect(B2 + (d.x - 18) * k0, B2 + (d.z - 18) * k0, 36 * k0, 36 * k0); b.font = '28px sans-serif'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText(d.icon, B2 + d.x * k0, B2 + 2 + d.z * k0); } }
    c.save(); c.clearRect(0, 0, S, S); c.beginPath(); c.arc(S / 2, S / 2, S / 2, 0, 7); c.clip(); c.fillStyle = '#6fc8ee'; c.fillRect(0, 0, S, S); c.translate(S / 2, S / 2); c.drawImage(base, -B2 * k / k0 - P.x * k, -B2 * k / k0 - P.z * k, 2 * B2 * k / k0, 2 * B2 * k / k0);
    const dot = (x, z, r, col, t) => { let a = (x - P.x) * k, b = (z - P.z) * k; const d = hyp(a, b); if (d > 70) { a *= 70 / d; b *= 70 / d; } c.beginPath(); c.arc(a, b, r, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = '#2b2140'; c.stroke(); if (t) { c.fillStyle = '#2b2140'; c.font = '900 17px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, a, b + 1); } };
    for (const n of W.npcs) if (n.bang && !n.chinh) dot(n.x, n.z, 11, '#ffd23f', '!'); for (const n of W.npcs) if (n.chinh) dot(n.x, n.z, 14, '#c9a6ff', G.KID === 'bean' ? '⭐' : '🧩'); for (const s of W.pads) if (s.far && !s.off) dot(s.x, s.z, 11, s.col); if (W.goal) dot(W.goal.x, W.goal.z, 12, '#ff5d7a');
    c.rotate(-P.yaw + PI); c.beginPath(); c.moveTo(0, -12); c.lineTo(9, 10); c.lineTo(0, 5); c.lineTo(-9, 10); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#2b2140'; c.stroke(); c.restore();
  }

  // ---------- vòng vẽ
  let tUi = 0, redo = 0;   // đổi cỡ khung vẽ xoá trắng ảnh, nên chỉ đổi ngay trước khi vẽ
  function frame(ms) {
    raf = 0; if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = ms; return; }
    const real = ms - last, dt = Math.min(.05, real / 1000); last = ms; now += dt; C.now = now;
    C.nhip = 1; try {
    movePlayer(dt); movePal(dt); moveNpcs(dt); traffic(dt); for (const f of W.ticks) f(now, dt); if (C.in) for (const f of C.in.folk) { const x = P.x - f.v.g.position.x, z = P.z - f.v.g.position.z; if (hyp(x, z) < 6) f.v.g.rotation.y = lerpA(f.v.g.rotation.y, Math.atan2(x, z), 1 - Math.exp(-dt * 5)); f.v.pose(f.anim || f.q.anim || (hyp(x, z) < 4 ? 'wave' : 'idle'), now + f.i * 1.3); } C.sysDo('tick', now, dt); light(); if (C.in) { for (const a of C.in.parts) a.tick && a.tick(a.g, now, dt); if (C.in.spots.length) for (const s of C.in.spots) C.toys[C.in.id + '_' + s.id].lab.hide = !!C.busy; } camera(dt); cam.updateMatrixWorld(); } finally { C.nhip = 0; }                 // nhip: đang trong nhịp vẽ, C.who gọi từ tick không tính là nhiệm vụ cần người
    for (const b of Object.values(C.blocks)) if (b.g) { const d = hyp(b.x - view.x, b.z - view.z); b.g.visible = d < 135; if (d < 60) for (const a of b.parts) a.tick && a.tick(a.g, now, dt); }
    C.vungTick(now, dt);
    for (const y of Object.values(C.toys)) if (y.g) { const d = hyp(y.x - view.x, y.z - view.z); y.g.visible = d < 90; if (d < 50) for (const a of y.parts) a.tick && a.tick(a.g, now, dt); }
    if (!C.in) guide(); else if (dots) dots.count = 0; drawShadows(); if (pin) { const u = (now - pin._t) / .6; pin.visible = u < 1; pin.scale.setScalar(1 + u); pin.material.opacity = 1 - u; }
    for (const l of [W.garage || [], W.traffic]) for (const c of l) if (c.g.visible) for (const a of c.parts) a.tick && a.tick(a.g, now, dt);
    if (redo) { redo = 0; size(); } if (!C.flat) R.render(scene, cam); drawLabels(); if (now > tUi) { tUi = now + .15; ui(); hudVis(); if (!C.in) minimap(); }
    // máy yếu thì vẽ ít điểm ảnh hơn, máy khoẻ thì nét lại
    if (real < 200) { if (real > 25) { if (++slow > 40 && pr > .7) { pr = Math.max(.7, pr - .15); redo = 1; slow = 0; } fast = 0; } else { slow = Math.max(0, slow - .5); if (real < 18 && ++fast > 600 && pr < C.maxPR) { pr = Math.min(C.maxPR, pr + .15); redo = 1; fast = 0; } } }
  }
  function size() { R.setPixelRatio(pr); R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }

  // ---------- mở, đóng
  const nap = ms => new Promise(r => setTimeout(r, ms));
  // bản đồ chiều cao (ô 0,5 m) của mọi khối tĩnh, cho máy quay biết chỗ nào bị che
  const TN = 504; function tallOf(b) {
    const H = W.tall = W.tall || new Float32Array(TN * TN);
    b.g.updateMatrixWorld(true); b.g.traverse(o => { if (!o.geometry || !o.geometry.index) return; const ox = o.matrixWorld.elements[12] + 126, oy = o.matrixWorld.elements[13], oz = o.matrixWorld.elements[14] + 126, A = o.geometry.attributes.position.array, I = o.geometry.index.array;
      for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, c = I[t + 1] * 3, d = I[t + 2] * 3; if (Math.max(A[a + 1], A[c + 1], A[d + 1]) + oy < 2.4) continue;
        const m = Math.min(60, Math.ceil(Math.max(hyp(A[a] - A[c], A[a + 1] - A[c + 1], A[a + 2] - A[c + 2]), hyp(A[a] - A[d], A[a + 1] - A[d + 1], A[a + 2] - A[d + 2]), hyp(A[c] - A[d], A[c + 1] - A[d + 1], A[c + 2] - A[d + 2])) / .45));
        for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const u = i / m, v = j / m, w = 1 - u - v, x = Math.floor((A[a] * w + A[c] * u + A[d] * v + ox) * 2), z = Math.floor((A[a + 2] * w + A[c + 2] * u + A[d + 2] * v + oz) * 2), k = z * TN + x, y = A[a + 1] * w + A[c + 1] * u + A[d + 1] * v + oy; if (x >= 0 && z >= 0 && x < TN && z < TN && y > H[k]) H[k] = y; } } });
  }
  function tallDone() { const H = W.tall, K = H.slice(); for (let z = 2; z < TN - 2; z++) for (let x = 2; x < TN - 2; x++) { const k = z * TN + x; let n = 0; if (K[k]) for (const e of [2, -2, 2 * TN, -2 * TN, 2 * TN + 2, 2 * TN - 2, 2 - 2 * TN, -2 - 2 * TN]) if (K[k + e] > K[k] * .6) n++; if (n < 3) H[k] = 0; } }   // bỏ cột đèn, cọc mảnh
  async function make() {
    T = window.THREE; const bar = u => { C.ui.bar.style.width = u * 100 + '%'; };
    try { await Promise.race([Promise.all([...[700, 800].flatMap(w => ['THÀNH PHỐ ẾỆỞỮ', 'ABC'].map(s => document.fonts.load(w + ' 40px "Baloo 2"', s)))]), nap(2500)]); } catch (e) { }   // biển chữ vẽ một lần, nên đợi phông
    R = new T.WebGLRenderer({ canvas: cvs, antialias: true, powerPreference: 'high-performance' }); R.debug.checkShaderErrors = !!C.debug; C.maxPR = Math.min(1.5, window.devicePixelRatio || 1); pr = C.maxPR; C.R3 = R;
    scene = C.scene = new T.Scene(); scene.background = new T.Color('#bfe8ff'); scene.fog = new T.Fog('#bfe8ff', 70, 165); cam = C.cam = new T.PerspectiveCamera(48, 1.6, .5, 420);
    const hl = new T.HemisphereLight(0xffffff, 0xb9a98f, 2.1); scene.add(hl); const s = new T.DirectionalLight(0xfff1d6, 1.9); s.position.set(-30, 60, 45); scene.add(s); C.lights = { sun: s, hemi: hl }; W.marks = [];
    const mt = (o, f) => { if (o.isInstancedMesh && o.material === C.mat()) o.material = C.mat(o.instanceColor ? 2 : 1); if (o.matrixAutoUpdate) o.updateMatrix(); if (o.matrixWorldNeedsUpdate || f) { o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); o.matrixWorldNeedsUpdate = false; f = true; } const l = o.children; for (let i = 0; i < l.length; i++) if (l[i].visible) mt(l[i], f); };
    scene.updateMatrixWorld = () => { const l = scene.children; for (let i = 0; i < l.length; i++) if (l[i].visible) mt(l[i], false); };
    ground(); shadows(); await nap(0); let i = 0; const B = Object.values(C.blocks);
    for (const b of B) {
      const p = new C.Paint(); try { b.build(p); } catch (e) { console.error('Khu ' + b.id, e); }
      b.tris = p.tris; b.all = p.all; b.parts = p.parts; p.marks.forEach(k => W.marks.push({ ...k, x: k.x + b.x, y: k.y + .13, z: k.z + b.z, block: b.id })); b.g = p.mesh(); b.g.position.set(b.x, .13, b.z); scene.add(b.g); for (const o of [b.g, ...b.g.children.filter(o => !b.parts.some(a => a.g === o))]) { o.updateMatrix(); o.matrixAutoUpdate = false; o.matrixWorldNeedsUpdate = true; } tallOf(b);
      p.solids.forEach(s => addSolid(s.r ? { x: s.x + b.x, z: s.z + b.z, r: s.r } : { x0: s.x0 + b.x, x1: s.x1 + b.x, z0: s.z0 + b.z, z1: s.z1 + b.z }));
      bar(++i / (B.length + 4) * .85); if (i % 2 === 0) await nap(0);
    }
    tallDone();
    for (const r of Object.values(C.rooms)) { const b = C.noi(r.block); if (!b) { delete C.rooms[r.id]; continue; } r.dx = b.x + r.door[0]; r.dz = b.z + r.door[1]; C.label(`<div class="CT-place">${r.icon} 🚪</div>`, () => (C.in || C.busy ? null : { x: r.dx, y: 3.6, z: r.dz }), { far: 34, min: .6 }); }
    for (const y of Object.values(C.toys)) { if (y.room) continue; const b = C.noi(y.block); if (!b) continue; y.x = b.x + y.at[0]; y.z = b.z + y.at[1]; if (y.build) try { const p = new C.Paint(); y.build(p); y.g = p.mesh(); y.g.position.set(y.x, .14, y.z); scene.add(y.g); y.parts = p.parts; y.all = p.all; p.solids.forEach(s => addSolid(s.r ? { x: s.x + y.x, z: s.z + y.z, r: s.r } : { x0: s.x0 + y.x, x1: s.x1 + y.x, z0: s.z0 + y.z, z1: s.z1 + y.z })); } catch (e) { console.error('Trò ' + y.id, e); } }
    Object.values(C.npcs).forEach(C.addNpc);
    for (const r of Object.values(C.rooms)) {                            // cửa bị đồ chơi hay nhân vật chắn: dời tới chỗ trống gần nhất mà bé đi bộ tới được
      const b = C.noi(r.block), ok = (x, z) => { if (!C.free(x, z, .75) || !C.free(x, z + 1, .6)) return false; const e = C.path(b.vung ? b.x + b.hub[0] : b.x, b.z + (b.vung ? b.hub[1] : 17), x, z).pop(); return !!e && hyp(e.x - x, e.z - z) < 1; }; let to = null;
      for (let d = 0; d <= 5 && !to; d += .5) for (let a = 0; a < (d ? 12 : 1) && !to; a++) { const x = r.dx + Math.sin(a * PI / 6) * d, z = r.dz + Math.cos(a * PI / 6) * d; if (ok(x, z)) to = [x, z]; }
      if (to) [r.dx, r.dz] = to; else console.warn('CITY cửa bị chắn', r.id);
    }
    for (const v of Object.values(C.VUNG)) C.label(`<div class="CT-place">${v.icon} ${v.name}</div>`, () => (C.in || C.busy ? null : { x: v.x + v.hub[0] + v.sx * 10, y: 7.5, z: v.z + v.hub[1] + v.sz * 10 }), { far: 90, min: .7 });
    await nap(0);
    const cars = Object.values(C.cars).filter(c => c.traffic); for (let k = 0; k < Math.min(7, cars.length ? 7 : 0); k++) {   // mỗi xe chạy vòng quanh một cụm ô phố
      const a = k % 3, b = (k * 2) % 3, w = 1 + k % 2, x0 = C.road(a) + 3, x1 = C.road(a + 1 + w) - 3, z0 = C.road(b) + 3, z1 = C.road(b + 1 + w) - 3, loop = [{ x: x1, z: z0 }, { x: x1, z: z1 }, { x: x0, z: z1 }, { x: x0, z: z0 }], c = Car(cars[k % cars.length], (x0 + x1) / 2, k > 2 ? z1 : z0, k > 2 ? -PI / 2 : PI / 2, { loop, i: k > 2 ? 2 : 0, v: 0, id: k }); W.traffic.push(c);
    }
    if (cars.length) C.duongVanh().forEach((loop, k) => { for (let q = 0; q < 3; q++) { const a = loop[(q + k) % 4], b = loop[(q + k + 1) % 4], id = 20 + k * 3 + q; W.traffic.push(Car(cars[id % cars.length], (a.x + b.x) / 2, (a.z + b.z) / 2, Math.atan2(b.x - a.x, b.z - a.z), { loop, i: (q + k + 1) % 4, v: 0, id })); } });     // xe chạy đường vành đai
    input(); size(); addEventListener('resize', size); C.sysDo('init'); C.path(0, 14, 10, 14); C.path(0, 24, 24, 24, true); bar(.95); R.compile(scene, cam); await nap(0); C.ready = true;
  }
  async function people() {                                            // đổi bé hoặc đổi áo thì dựng lại hai bé
    const sig = G.KID + JSON.stringify([G.state.look, G.state.sibLook]); if (C._sig === sig) return; C._sig = sig;
    for (const h of [hero, pal]) if (h.a) { scene.remove(h.a.root); C.unshadow(h.a.root); h.a.dispose(); }
    const bum = () => KID3D.actor({ kind: 'hero', look: G.KID === 'bum' ? G.state.look : G.state.sibLook }), bean = () => KID3D.actor({ kind: 'sibling', look: G.KID === 'bean' ? G.state.look : null });
    [hero.a, pal.a] = G.KID === 'bum' ? [bum(), bean()] : [bean(), bum()]; for (const h of [hero, pal]) { scene.add(h.a.root); C.shadow(h.a.root, .95); }
  }
  C.hero = hero; C.people = people;
  C.open = async () => {
    if (!window.THREE || !window.KID3D) return false; if (!el) dom(); window.__shell.show('city'); C.on = true; C.ui.load.style.display = '';
    G.curLesson = null; if (G.learn) G.learn.clear();
    try { if (!C.ready) { await nap(30); await make(); } await people(); } catch (e) { console.error('CITY', e); C.on = false; return false; }
    if (!C.on) return false; const p = G.LS.get('city', {}); if (!P.placed || P.kid !== G.KID) { P.placed = true; P.kid = G.KID; const a = p.at || [0, 12]; C.dungVung(a[0], a[1]); P.x = a[0]; P.z = a[1]; push(P, KID_R); pal.x = P.x + 1.5; pal.z = P.z + 1; view.yaw = 0; P.yaw = PI; view.x = P.x; view.z = P.z; }
    size(); C.sysDo('open'); on = true; last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); await nap(120); C.ui.load.style.display = 'none'; if (C.onOpen) C.onOpen(); return true;
  };
  C.close = () => { if (!on && !C.on) return; outRoom(); C.sysDo('close'); on = C.on = false; cancelAnimationFrame(raf); raf = 0; C.dropTouch(); if (P.path && P.path.res) P.path.res(false); P.path = null; P.frozen = 0; P.anim = 'idle'; if (P.car) C.leave(); C.hold(null); C.shot(null); C.trailTo(null); if (C.onClose) C.onClose(); const s = G.LS.get('city', {}); s.at = [Math.round(P.x), Math.round(P.z)]; G.LS.set('city', s); if (R) { R.setPixelRatio(1); R.setSize(2, 2, false); } };
  C.goHome = () => { G.stop(); C.close(); window.__shell.goMap({ instant: true }); };
  document.addEventListener('bum:screen', e => { if (e.detail.id !== 'city' && C.on) C.close(); if (e.detail.id === 'splash') C.noMain = false; });
  C.stats = () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, pr, blocks: Object.values(C.blocks).map(b => [b.id, b.all, b.parts.length]) });
  C.unbake = () => { walkG = carG = null; }; C.addSolid = addSolid; C.pushOut = push; C.free = (x, z, r = 1) => { const o = { x, z }; return !push(o, r); };
  C.tp = (x, z) => { C.dungVung(x, z); P.x = x; P.z = z; push(P, P.car ? CAR_R : KID_R); pal.x = P.x + 1; pal.z = P.z + 1; if (hyp(P.x - view.x, P.z - view.z) > 20) { view.x = P.x; view.z = P.z; } };
})();


// ===== Thành phố 3D (G.CITY): nhận việc, làm nhiệm vụ, chọn đáp án bằng cách ĐI TỚI đáp án =====
// Mọi cách chơi (m.choose, m.collect, m.count, m.sort, m.order, m.make, m.go, m.rings…) và luật đúng/sai nằm ở đây, nhiệm vụ chỉ khai báo nội dung. Xem SPEC_CITY.md.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, hyp = Math.hypot, L = G.learn;
  const boXe = c => { C.scene.remove(c.g); C.unshadow(c.g); c.g.traverse(o => o.geometry && o.geometry.dispose()); };
  const T = {
    hiEn: C.EN('Welcome to Happy Street!'),
    self: 'Mình làm xong việc này đã!', reask: 'Con nghĩ lại và chọn nhé.', glow: 'Con đi theo chấm vàng tới chỗ đang sáng nhé.', wait: 'Con nghe xong đã nhé.',
    hi: 'Chào mừng con tới Đường Phố Vui Vẻ! Bạn nào có dấu chấm than là đang cần con giúp.', next: 'Mình đi giúp bạn tiếp theo nhé.', follow: 'Con đi theo chấm vàng nhé.',
    carry: 'Con mang tới đúng chỗ nhé.', done: 'Xong rồi thì con đi vào ô dấu tích nhé.', look: 'Con xem cách làm này nhé.', tick: 'Bây giờ con đi vào ô dấu tích nhé.', again: 'Con làm lại nhé.', car: 'Con lên xe nhé.', newCar: 'Con có xe mới rồi! Xe đang đợi ở gara đó.', bye: 'Lần sau con giúp mình nhé.',
  };
  const CSS = `
.CT-lab .CT-c{min-width:150px;min-height:120px;padding:8px 18px;border-radius:30px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 9px 0 #2b2140;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:64px;font-weight:900;line-height:1.05;white-space:nowrap;box-sizing:border-box;color:#2b2140}
.CT-lab .CT-c svg{width:132px;height:132px;display:block;overflow:visible}.CT-lab .CT-c small{font-size:28px}.CT-lab .CT-c.item{min-width:0;min-height:0;padding:4px 10px;border-radius:24px;font-size:56px;border-width:5px;box-shadow:0 6px 0 #2b2140}.CT-lab .CT-c.item svg{width:92px;height:92px}
.CT-lab .CT-c.bare{background:none;border:0;box-shadow:none;padding:0;filter:drop-shadow(0 5px 0 rgba(43,33,64,.35))}
.CT-lab:after{content:"";display:block;height:0}.CT-lab.pt .CT-c:after,.CT-lab.pt .K3-card:before{content:"";position:absolute;left:50%;bottom:-30px;margin-left:-14px;border:14px solid transparent;border-top-color:#2b2140}
.CT-lab.off{filter:saturate(.7) brightness(.93)}.CT-lab.gone{opacity:.25}.CT-lab.bad>*{background:#ffd0da!important;animation:K3-shake2 .45s}.CT-lab.ok>*{background:#d9ffc9!important}.CT-lab.glow>*{animation:CT-g 1s infinite}
@keyframes K3-shake2{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}@keyframes CT-g{50%{box-shadow:0 0 0 14px #ffd23f,0 9px 0 #2b2140}}
.CT-top{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:29;display:flex;align-items:center;gap:9px;background:rgba(255,250,240,.95);border:5px solid #2b2140;border-radius:44px;padding:6px 20px;font-size:40px;max-width:640px}
.CT-top{pointer-events:none}@media(max-height:700px){.CT-top{top:10px;font-size:28px;padding:3px 14px;border-width:4px}.CT-top i{width:20px!important;height:20px!important}}.CT-top[hidden]{display:none}.CT-top i{width:25px;height:25px;border-radius:50%;background:#ddd3c0;border:3px solid #2b2140;box-sizing:border-box}.CT-top i.on{background:#ffd23f;transform:scale(1.25)}.CT-top i.done{background:#7ed957}
.CT-say{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:31;display:flex;align-items:center;gap:16px;max-width:760px;background:rgba(255,250,240,.96);border:5px solid #2b2140;border-radius:34px;padding:8px 24px 8px 14px;font-size:27px;font-weight:800;line-height:1.2;pointer-events:none}.CT-say[hidden]{display:none}.CT-say b{font-size:52px;line-height:1}
.CT-ear{left:16px;top:122px;background:#ffd23f;z-index:41}.CT-ear[hidden]{display:none}
.CT-yes{position:absolute;left:50%;bottom:120px;transform:translateX(-50%);display:flex;gap:40px;z-index:45}.CT-yes button{width:170px;height:150px;border-radius:40px;border:6px solid #2b2140;box-shadow:0 10px 0 #2b2140;font-size:80px;background:#7ed957;animation:CT-p 1.1s infinite}.CT-yes button+button{background:#fffaf0;width:120px;height:120px;font-size:54px;align-self:flex-end;animation:none}
.CT-big{position:absolute;left:50%;top:26%;transform:translateX(-50%);z-index:44;font-size:120px;display:flex;gap:14px;pointer-events:none;filter:drop-shadow(0 6px 0 rgba(43,33,64,.4))}.CT-big span{animation:CT-in .5s backwards}@keyframes CT-in{from{transform:scale(0) rotate(-60deg)}}
.CT-play{position:absolute;inset:0;z-index:40;pointer-events:none}.CT-play.flat{pointer-events:auto}
.CT-play:not(.flat) .K3-bg,.CT-play:not(.flat) .BK-bg,.CT-play:not(.flat) .BK-host,.CT-play:not(.flat) .BK-ear,.CT-play:not(.flat) .K3-ear{display:none!important}
.CT-play:not(.flat) .K3-home,.CT-play:not(.flat) .BK-home{pointer-events:auto}.CT-play .K3-root,.CT-play .BK{background:none}
.CT-play:not(.flat) .K3-main,.CT-play:not(.flat) .BK-main{left:140px;right:140px;top:78px;bottom:auto;height:auto;width:auto;display:block;transform:none}
.CT-play:not(.flat) .CT-panel{position:relative;margin:0 auto;border:6px solid #2b2140;border-radius:30px;background:rgba(255,250,240,.96);box-shadow:0 8px 0 rgba(43,33,64,.5);overflow:hidden}
.CT-panel>div>*{margin:0!important}.CT-panel button{pointer-events:auto}.CT-play:not(.flat) .BK-main .CT-panel{overflow:visible}.CT-play:not(.flat) .BK-big{margin:0 auto;zoom:.6}.CT-play:not(.flat) .BK-word{width:max-content;margin:0 auto}
.CT-k .BK-c{width:240px!important;height:230px!important}.CT-k .BK-c>svg{width:182px!important;height:182px!important}.CT-k .XC-col .K3-card{min-width:0;font-size:34px;padding:0 16px}
.CT-panel>div{position:absolute;left:0;top:0;transform-origin:0 0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px}
.CT-k{position:static!important;inset:auto!important;overflow:visible!important;background:none!important;width:auto!important;height:auto!important}
.CT-k .K3-card,.CT-k .BK-c{position:relative;opacity:1!important;filter:none!important;animation:none;pointer-events:none}
`;
  let ui = null;
  const el = (cls, html, tag = 'div') => { const e = G.el(tag, cls, html); C.el.appendChild(e); return e; };
  function dom() { if (ui) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); ui = { top: el('CT-top'), say: el('CT-say'), ear: el('CT-b CT-ear', '🔊', 'button') }; ui.ear.setAttribute('aria-label', 'Nghe lại'); ui.top.hidden = ui.say.hidden = ui.ear.hidden = true; }
  C.nudge = () => { if (!ui || ui.say.hidden) return; ui.say.animate([{ transform: 'translateX(-50%) scale(1.06)' }, { transform: 'translateX(-50%)' }], 250); };

  // ---------- một lượt làm nhiệm vụ
  let tok = 0, run = null; const alive = my => my === tok && C.on;
  const hero = () => G.state.heroName, sib = () => G.state.sibName;
  const place = w => { if (!w) return null; if (typeof w === 'string') { const b = C.noi(w); if (b && b.vung) return { x: b.x + b.hub[0], z: b.z + b.hub[1] }; if (b) return { x: b.x, z: b.z + 8 }; const n = C.who(w); if (n) return n; throw new Error('Không có khu hay nhân vật: ' + w); } return w; };
  C.place = place;

  function context(d, lv) {
    const my = ++tok, clean = [], bean = G.KID === 'bean';
    const guard = async p => { const r = await p; if (!alive(my)) throw 'quit'; return r; };
    const npc = () => C.who(d.giver), m = { d, level: lv, bean, first: 0, asked: 0, block: d.block || (npc() && npc().def.block), T, C, EN: C.EN, h: hero(), s: sib() };
    m.guard = guard; m.tok = my; m.clean = f => clean.push(f); m.end = () => { clean.splice(0).reverse().forEach(f => { try { f(); } catch (e) { console.warn(e); } }); };
    m.nap = ms => guard(new Promise(r => setTimeout(r, C.auto || (G.MUTE && !C.real) ? Math.min(ms, 40) : ms)));
    // nói: lời hiện ở dưới (cho bố mẹ), nhân vật đang nói thì cử động miệng. who: id nhân vật, mặc định là người giao việc
    m.say = async (t, who) => {
      const mat = who && /^[^\x00-\x7f]/.test(who) ? who : '', n = mat ? null : C.who(who || d.giver); if (n) n.talking = true; const list = [].concat(t), luot = (m._luot = (m._luot || 0) + 1); if (C.log) C.log(list, d);
      try { for (const s of list) { ui.say.hidden = false; ui.say.innerHTML = `<b>${mat || (n && n.def.face2) || (d.icon || '💬')}</b><span></span>`; ui.say.querySelector('span').textContent = s.replace(/^\[en\]/, ''); await guard(G.say(s)); } } finally { if (n) n.talking = false; if (my === tok && luot === m._luot) ui.say.hidden = true; }
    };
    m.plan = n => { m.total = n; ui.top.hidden = false; ui.top.innerHTML = `<span>${d.icon}</span>` + '<i></i>'.repeat(n); dot(0); };
    const dot = k => [...ui.top.querySelectorAll('i')].forEach((e, i) => { e.className = i < k ? 'done' : i === k ? 'on' : ''; });
    m.dot = dot;
    const score = ok => { m.asked++; if (ok) m.first++; if (!m.total && !d.old) m.plan(d.total || 5); dot(m.asked); return ok; };
    m.score = score;
    // sổ học
    const track = q => { if (q.track) return q.track(); if (!q.key || !q.label) throw new Error(`Nhiệm vụ ${d.id}: câu thiếu key hoặc label`); L.q(`c_${d.id}:${q.key}`, { skill: q.skill || d.skill, label: q.label, src: lv === 3 ? 'adv' : 'quest' }); };
    const good = async () => { P.anim = 'cheer'; C.pal.anim = 'cheer'; const n = npc(); if (n) n.anim = 'cheer'; try { if (m.tranh) await guard(m.tranh.trung()); await guard(G.cheer()); } finally { P.anim = 'idle'; C.pal.anim = null; if (n) n.anim = 'idle'; } };
    const oops = async () => { if (bean) { L.answer(false); G.sfx('pop'); } else { if (m.tranh) await guard(m.tranh.truot()); await guard(G.retry()); if (m.tranh) await m.tranh.het(); } };
    m.good = good; m.oops = oops; m.track = track;

    // ---- đồ vật tạm trong phố (tự dọn khi xong việc). build(p) vẽ quanh gốc; trả { g, x, z, move, remove }
    m.prop = (build, x, y, z, o = {}) => {
      const p = new C.Paint(); build(p); const g = p.mesh(); g.position.set(x, y + .14, z); if (o.ry) g.rotation.y = o.ry; if (o.s) g.scale.setScalar(o.s); C.scene.add(g); if (o.shadow !== false) C.shadow(g, o.sr || 1);
      const tick = p.parts.length ? t => p.parts.forEach(a => a.tick && a.tick(a.g, t)) : null; if (tick) W.ticks.add(tick);
      const r = { g, x, z, remove() { C.scene.remove(g); C.unshadow(g); if (tick) W.ticks.delete(tick); g.traverse(k => k.geometry && k.geometry.dispose()); }, move: (tx, ty, tz, ms = 700, arc = 0) => m.tween(ms, u => { g.position.set(r.x + (tx - r.x) * u, r.y0 + (ty + .14 - r.y0) * u + Math.sin(u * PI) * arc, r.z + (tz - r.z) * u); }).then(() => { r.x = tx; r.z = tz; r.y0 = ty + .14; }) }; r.y0 = y + .14;
      clean.push(() => r.remove()); return r;
    };
    m.tween = (ms, f) => guard(new Promise(res => { const t0 = C.now, dur = (C.auto ? 60 : ms) / 1000, k = t => { if (!alive(my)) { W.ticks.delete(k); return res(); } const u = Math.min(1, (t - t0) / dur); f(u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2); if (u >= 1 || !alive(my)) { W.ticks.delete(k); res(); } }; W.ticks.add(k); }));
    m.label = (html, at, o) => { const l = C.label(html, at, o); clean.push(() => l.remove()); return l; };
    m.npc = id => C.who(id); m.npcTo = (id, x, z, v) => guard(C.npcTo(id, x, z, v)); m.shot = s => { C.shot(s); };
    m.freeze = v => C.freeze(v); clean.push(() => { C.san = C.san0 = null; for (const n of W.npcs) n.dung = 0; C.halt(); P.anim = 'idle'; C.pal.anim = null; P.frozen = 0; C.pal.spot = null; C.shot(null); C.hold(null); C.trailTo(null); C.noCar = C.noLeave = false; W.taps = null; for (const n of W.npcs) { n.talking = false; n.lead = false; n.anim = 'idle'; if (n.to) { const r = n.to.res; n.to = null; r && r(); } } });
    m.walk = (x, z) => guard(C.walkTo(x, z, { force: true })); m.play = (a, ms) => guard(C.play(a, ms)); m.jump = C.jump;
    m.follow = (id, v = true) => { C.who(id).lead = v; };

    // ---- đi tới một nơi: m.go('khu' | 'nhân vật' | {x,z}, { say, r, icon, car })
    m.go = async (to, o = {}) => {
      const t = place(to); C.trailTo(t); const mk = m.label(`<div class="CT-bang" style="background:#ff8fab">${o.icon || '📍'}</div>`, () => ({ x: t.x, y: 4.6, z: t.z }), { far: 400, min: .55 }); const cham = W.taps = [{ get x() { return t.x; }, get z() { return t.z; }, h: 5.2, px: 85, fn: () => { G.sfx('tap'); C.walkTo(t.x, t.z, { near: 1.2 }); } }];
      let talk = o.say ? m.say(o.say) : null; if (talk) talk.catch(() => {});
      await guard(new Promise(res => { let t0 = C.now, nag = 0; const r = o.r || (P.car ? 5 : 3.2), k = now => { if (!alive(my)) { W.ticks.delete(k); return res(); } if (C.auto === 'walk' ? !P.path : C.auto) { if (C.auto === 'walk') C.walkTo(t.x, t.z, { near: 1.2 }); else C.tp(t.x, t.z + 1.5); } if (hyp(P.x - t.x, P.z - t.z) < r) { W.ticks.delete(k); res(); } else if (P.v > 1) t0 = now; else if (now - t0 > 14 && nag < 3 && !G.isSpeaking()) { nag++; t0 = now; m.say(T.follow).catch(() => {}); } }; W.ticks.add(k); }));
      if (talk) await talk; mk.remove(); if (W.taps === cham) W.taps = null; C.trailTo(null); G.sfx('pop');
    };
    // ---- lên xe: gọi một chiếc xe tới bên cạnh, đợi bé lên
    m.ride = async (id = 'buggy', o = {}) => {
      C.noCar = m._walk = false; if (P.car) return; let c = null, at = o.at ? place(o.at) : null; if (!at) for (const r of [4.5, 6, 8, 10]) for (let a = 0; a < 8 && !at; a++) { const q = { x: P.x + Math.sin(a * PI / 4) * r, z: P.z + Math.cos(a * PI / 4) * r }; if (C.free(q.x, q.z, 1.9)) at = q; } at = at || { x: P.x + 5, z: P.z };
      c = C.spawnCar(id, at.x, at.z, 0); clean.push(() => { if (P.car === c) C.leave(); W.garage = W.garage.filter(x => x !== c); boXe(c); }); C.noLeave = true; G.sfx('star'); C.trailTo(c); const talk = m.say(o.say || T.car); talk.catch(() => {});
      await guard(new Promise(res => { const k = () => { if (C.auto) C.enter(c); if (P.car || !alive(my)) { W.ticks.delete(k); res(); } }; W.ticks.add(k); })); C.trailTo(null); await talk;
    };
    m.unride = () => { if (P.car) C.leave(); C.noLeave = false; C.noCar = m._walk = true; };          // xuống xe là đi bộ tới khi m.ride lần nữa
    // ---- lái qua các vòng: m.rings([{x,z}...], { say })
    m.rings = async (pts, o = {}) => { if (o.say) m.say(o.say).catch(() => {}); for (const a of pts) { const t = place(a), r = m.prop(p => { p.ring(0, 2.2, 0, 2.4, .28, '#ffd23f'); }, t.x, 0, t.z, { ry: o.ry || 0, shadow: false }); await m.go(t, { r: o.r || 3.6, icon: '⭐' }); r.remove(); G.sfx('star'); } };

    // ---------- trạm đáp án: bệ tròn dưới đất và nhãn treo trên cao
    const COL = ['#ff9fc4', '#8fd3ff', '#ffd97a', '#b7ec9c', '#cdb4ff', '#ffb98a', '#9ff0e0', '#ffc4c4'];
    function station(o, x, z, i, big) {
      const r = big ? 3 : 1.75, s = { o, x, z, r, off: false }; s.col = o.color || COL[i % 8]; s.high = o.pad !== false; s.far = !!big; s.pad = m.prop(p => p.at(0, s.high ? .1 : 0, 0, 0, () => { if (o.build) o.build(p); if (s.high) { p.cyl(0, -.1, 0, r, .24, '#2b2140', { seg: 24 }); p.cyl(0, .02, 0, r * .9, .16, s.col, { seg: 24, flat: 1 }); } }), x, 0, z, { shadow: o.pad === false, sr: .8 });
      const h = o.dom || G.el('div', 'CT-c' + (o.cls ? ' ' + o.cls : ''), o.html || ''); s.card = h; s.lab = m.label(o.wrap ? (o.wrap.appendChild(h), o.wrap) : h, () => ({ x: s.x, y: o.y || (big ? 4.4 : m._old && m._bang ? 2.4 : 3), z: s.z }), { cls: 'pt', top: m._old ? () => m._top : null, far: 300, min: big ? .5 : .62, max: 1.05, ref: o.ref || 21 }); if (!o.html && !o.dom) s.lab.hide = true;
      let fx = null; const calm = () => { if (!fx) return; W.ticks.delete(fx.k); s.pad.g.scale.copy(fx.s); s.pad.g.rotation.z = fx.z; fx = null; }, beat = f => { calm(); const t0 = C.now; fx = { s: s.pad.g.scale.clone(), z: s.pad.g.rotation.z }; const me = fx; me.k = t => { if (fx === me) f(t - t0, me); }; W.ticks.add(me.k); }; clean.push(calm);
      s.cls = (c, v) => { s.lab.el.classList.toggle(c, v); if (c === 'glow') { if (v) beat((t, b) => { s.pad.g.scale.copy(b.s).multiplyScalar(1.06 + Math.sin(t * 7) * .1); }); else calm(); } if (s.lab.hide && c === 'gone') s.pad.g.visible = !v; if (s.lab.hide && c === 'bad' && v) beat((t, b) => { if (t > .5) calm(); else s.pad.g.rotation.z = b.z + Math.sin(t * 45) * .12; }); }; s.shake = () => { s.cls('bad', false); void s.lab.el.offsetWidth; s.cls('bad', true); };
      s.to = (nx, nz) => { s.x = nx; s.z = nz; s.pad.g.position.x = nx; s.pad.g.position.z = nz; s.pad.x = nx; s.pad.z = nz; }; s.kill = () => { if (s.het) return; s.het = 1; calm(); s.pad.remove(); s.lab.remove(); s.off = true; W.pads = W.pads.filter(x => x !== s); }; W.pads.push(s); clean.push(() => { W.pads = W.pads.filter(x => x !== s); }); return s;
    }
    // đợi bé bước vào một trạm (hoặc chạm vào nhãn là nhân vật tự đi tới)
    const step = (S, o = {}) => guard(new Promise(res => {
      let inn = null, t0 = 0, aim = null, idle = C.now, nag = 0, bot = C.now + .15; const live = () => S().filter(s => !s.off);
      W.taps = live().map(s => ({ get x() { return s.x; }, get z() { return s.z; }, h: s.o.y ? s.o.y + .6 : 3.6, px: 95, el: s.lab.hide ? null : s.lab.el, get r() { return s.r; }, fn: () => { G.sfx('tap'); if (s.armed && !P.frozen && hyp(P.x - s.x, P.z - s.z) < s.r) { s.armed = false; inn = null; } C.walkTo(s.x, s.z, { near: .5 }); aim = { s, p: P.path }; } }));
      if (C.debug) for (const s of live()) { const e = C.path(P.x, P.z, s.x, s.z, !!P.car).pop() || P, r = P.car ? Math.max(s.r, 3) : s.r * .82; if (hyp(e.x - s.x, e.z - s.z) > r) console.warn('CITY ô bị chặn', m.d.id, 'x', s.x.toFixed(1), 'z', s.z.toFixed(1)); }     // máy thử: ô nào bé không đi bộ tới được
      const k = now => {
        if (!alive(my)) { W.ticks.delete(k); return res(null); }
        if (C.auto && now > bot && o.bot) { const b = o.bot(live()); bot = now + (C.auto === 'walk' ? 9 : .3); if (b) { if (C.auto === 'walk') { C.walkTo(b.x, b.z, { near: .4 }); aim = { s: b, p: P.path }; } else { P.x = b.x; P.z = b.z; } } }
        const den = o.stop && !P.car && P.path && P.path.pts && P.path.pts[P.path.pts.length - 1], far = s => hyp(P.x - s.x, P.z - s.z), only = aim && P.path && P.path === aim.p ? aim.s : null, s = live().filter(s => far(s) < (P.car ? Math.max(s.r, 3) : s.r * .82) && (!only || s === only) && (!den || hyp(den.x - s.x, den.z - s.z) < s.r)).sort((a, b) => (a.armed ? 1 : 0) - (b.armed ? 1 : 0) || far(a) - far(b))[0]; if (P.v > 1) idle = now;
        if (s !== inn) { inn = s; t0 = now; } if (s && !s.armed && now - t0 > ((typeof o.quick === 'function' ? o.quick(s) : o.quick) ? .05 : P.v > 3 && !P.car && s !== only ? .5 : .3) && !P.frozen) { m._last = s; W.ticks.delete(k); W.taps = null; W.nghiTap = now + .45; return res(s); }
        S().forEach(x => { if (x.armed && hyp(P.x - x.x, P.z - x.z) > x.r + .3) x.armed = false; });
        if (o.nag && now - idle > 13 && nag < 2 && !P.frozen) { nag++; idle = now; o.nag(); }
      }; W.ticks.add(k);
    }));
    const lay = (n, at, o) => { const w = o.gap || (P.car ? 8.2 : n > 4 ? 4.6 : n === 4 ? 5.4 : 6.6); return Array.from({ length: n }, (_, i) => { const u = i - (n - 1) / 2; return { x: at.x + u * w, z: at.z - 3.5 + Math.abs(u) * (n > 3 ? .5 : 0) }; }); };
    const stage = async (q, o = {}) => {                               // về đúng sân chơi, quay máy nhìn thẳng các trạm
      const at = place(q.at || m.at || m.block); if (hyp(P.x - at.x, P.z - at.z) > 16) { while (P.frozen) C.freeze(false); await m.go(at); } C.freeze(true); C.noCar = true; const wide = o.n > 3 || P.car;
      C.shot({ x: at.x, z: at.z - (o.panel ? 1 : -1.4), y: o.panel ? (m._old ? 5.4 : 4.5) : m._old ? 2.8 : 2.2, yaw: 0, dist: P.car ? 26 : wide ? 22 : o.panel ? 21 : 18, pitch: o.panel ? .36 : .5, ...(q.shot || {}) }); const home = { x: at.x, z: at.z + (P.car ? 9 : o.panel && m._old ? 3.6 : 4.4) };
      C.san = m._san = { x: at.x, z: at.z }; C.pal.spot = { x: at.x + 3.2, z: at.z + 5.6 }; clean.push(() => { C.pal.spot = null; });
      return { at, back: () => (C.auto && C.auto !== 'walk' ? (C.tp(home.x, home.z), m.nap(20)) : m.walk(home.x, home.z)) };
    };
    const unstage = () => { C.san = m._san = null; C.shot(null); C.pal.spot = null; C.noCar = !!m._walk; W.taps = null; C.trailTo(null); while (P.frozen) C.freeze(false); };
    m.stage = stage; m.unstage = unstage; m.station = station; m.step = step; m.lay = lay;
    const ear = f => { ui.ear.hidden = !f; ui.ear.onclick = f; }; m.clean(() => { ear(null); });
    // khoá, đọc, rồi mở; bé chạm 🔊 thì đọc lại
    const reading = async (S, f) => { if (!P.frozen) C.freeze(true); S().forEach(s => s.cls('off', true)); await f(); };
    const release = (S, f) => { S().forEach(s => { s.cls('off', false); s.armed = hyp(P.x - s.x, P.z - s.z) < s.r && (s.high || s === m._last); }); while (P.frozen) C.freeze(false); if (f) ear(async () => { if (P.frozen) return; try { await reading(S, f); } catch (e) { if (e !== 'quit') console.warn('CITY đọc lại', e); } if (alive(my)) release(S, f); }); };
    const rightOf = (S, ok, tries) => { const l = S.filter(s => !s.off); return C.auto === 'wrong' && tries < 2 ? l.find(s => !ok(s) && !s.armed) || l.find(ok) : l.find(ok); };
    const speak = (f, ...a) => { const r = typeof f === 'function' ? f(...a) : f; return typeof r === 'string' || Array.isArray(r) ? m.say(r) : guard(r); };
    m.speak = speak;

    // ---- CHỌN: đi vào bệ có đáp án đúng. q: { key, label, options: [{ ok, html, build?, at? }], ask, explain(o), brief(o), after, reask, at, panel }
    // options[i].at: 'khu' hoặc {x,z} thì trạm nằm ở nơi đó trong phố (câu hỏi "đi tới đâu"), không gom về sân.
    m.choose = async q => {
      track(q); if (q.options.filter(o => o.ok).length !== 1) throw new Error(`Nhiệm vụ ${d.id}, câu ${q.key}: phải có đúng một đáp án đúng`);
      const far = q.options.some(o => o.at), st = far ? null : await stage(q, { n: q.options.length, panel: q.panel }); let opts = G.shuffle(q.options), tries = 0, guided = false;
      const spots = far ? opts.map(o => place(o.at)) : lay(opts.length, st.at, q), S = opts.map((o, i) => station(o, spots[i].x, spots[i].z, i, far || !!P.car)); const all = () => S, ok = s => s.o.ok;
      const ask = again => (q.ask ? speak(q.ask, again) : null);
      if (far) { C.freeze(true); if (q.shot) C.shot(q.shot); await ask(false); if (q.shot) C.shot(null); } else await reading(all, async () => { await Promise.all([st.back(), (async () => { await ask(false); })()]); });
      release(all, () => ask(true));
      for (;;) {
        const s = await step(all, { bot: l => rightOf(l, ok, tries), nag: () => ask(true).catch(() => {}) }); ear(null);
        if (ok(s)) { C.freeze(true); C.trailTo(null); s.cls('glow', false); s.cls('ok', true); break; }
        if (guided) { s.shake(); G.sfx('wrong'); s.armed = true; continue; }
        tries++; C.freeze(true); s.shake(); await oops(); await speak((tries === 1 ? q.explain : q.brief || q.explain) || (() => T.again), s.o, s.card); s.cls('bad', false);
        if (!far) await st.back();
        if (bean) { s.cls('gone', true); s.off = true; if (tries > 1 || S.filter(x => !x.off).length === 1) guided = true; }
        else if (tries === 1 && !far) { const was = S.find(ok); let sp = G.shuffle(spots); for (let k = 0; k < 20 && sp[S.indexOf(was)].x === was.x; k++) sp = G.shuffle(spots); S.forEach((x, i) => x.to(sp[i].x, sp[i].z)); G.sfx('pop'); await m.nap(400); } else if (tries > 1) guided = true;
        if (guided) { const r = S.find(ok); r.cls('glow', true); C.trailTo(r); if (!bean) await m.say(T.glow); else await ask(true); } else if (bean) await ask(true); else await m.say(q.reask || T.reask);
        release(all, () => ask(true));
      }
      await good(); const r = S.find(ok); if (q.after) await speak(q.after, r.o, r.card); S.forEach(s => s.kill()); unstage(); return score(tries === 0);
    };

    // ---- NHẶT: chạy quanh nhặt mọi thứ đúng. q: { key, label, items: [{ ok, html | build, name }], ask, explain(item), found(item), at, spots }
    m.collect = async q => {
      track(q); const st = await stage(q, { n: 5, panel: q.panel }), items = G.shuffle(q.items); let tries = 0, here = 0, guided = false; const spots = q.spots || scatter(items.length, st.at); items.forEach((o, i) => { if (o.at) spots[i] = place(o.at); });
      const S = items.map((o, i) => station({ pad: false, cls: 'item', y: o.build ? 2.4 : 1.2, ...o }, spots[i].x, spots[i].z, i)); S.forEach(s => { s.r = 1.5; }); const all = () => S, ok = s => s.o.ok, next = () => S.find(s => !s.off && ok(s)), ask = a => speak(q.ask, a); C.shot(q.shot || { x: st.at.x, z: st.at.z, y: 1.6, yaw: 0, dist: 23, pitch: .66 });
      await reading(all, () => Promise.all([st.back(), ask(false)])); release(all, () => ask(true));
      while (next()) {
        const s = await step(all, { quick: ok, bot: l => rightOf(l, ok, here), nag: () => ask(true).catch(() => {}) });
        if (ok(s)) { G.sfx('star'); s.kill(); here = 0; if (guided) { guided = false; C.trailTo(null); } if (q.found) { ear(null); C.freeze(true); await speak(q.found, s.o); release(all, () => ask(true)); } continue; }
        s.armed = true; if (guided) { s.shake(); G.sfx('wrong'); continue; }
        tries++; here++; ear(null); C.freeze(true); s.shake(); await oops(); await speak((here === 1 ? q.explain : q.brief || q.explain), s.o, s.card); s.cls('bad', false); if (bean || here > 1) { s.kill(); } if (bean && here === 1) await ask(true);
        if (here > 1) { guided = true; const n = next(); n.cls('glow', true); C.trailTo(n); if (!bean) await m.say(T.glow); } release(all, () => ask(true));
      }
      ear(null); C.freeze(true); await good(); if (q.after) await speak(q.after); S.forEach(s => s.off || s.kill()); unstage(); return score(tries === 0);
    };
    const scatter = (n, at) => { const out = []; for (let k = 0; k < 900 && out.length < n; k++) { const a = { x: at.x + (Math.random() * 2 - 1) * 9, z: at.z - 5.5 + Math.random() * 9 }, gap = n > 9 ? 2.7 : 3.5; if (out.every(b => hyp(a.x - b.x, a.z - b.z) > gap - k * .002) && hyp(a.x - at.x, a.z - at.z - 5.2) > 2.8 && hyp(Math.abs(a.x - at.x) - 9.5, a.z - at.z - 5) > 3.6 && C.free(a.x, a.z, 1) && W.npcs.every(n => hyp(n.x - a.x, n.z - a.z) > 2.2)) out.push(a); } while (out.length < n) out.push({ x: at.x - 8 + (out.length % 7) * 2.7, z: at.z - 5 + Math.floor(out.length / 7) * 2.6 }); return out; };
    m.scatter = scatter;

    // ---- LẤY ĐÚNG SỐ LƯỢNG: nhặt đủ n món rồi đi vào ô ✔. q: { key, label, n, item: { html | build }, have?: số có sẵn trong giỏ, spread?, show?: hiện số, ask, explain(số bé lấy, n), after }
    m.count = async q => {
      track(q); const st = await stage(q, { n: 5 }), total = q.spread || Math.min(14, q.n + 3); let tries = 0, got = 0, guided = false, S = [], bag = [];
      const basket = m.label(G.el('div', 'CT-c item', ''), () => ({ x: P.x, y: 5.3, z: P.z }), { far: 300, ref: 20, min: .6, max: .9, giu: true }), draw = () => { const one = q.item.icon || q.item.html || '⭐'; basket.el.firstChild.innerHTML = q.show ? `🧺 ${got}` : got ? `<span style="font-size:34px;letter-spacing:2px;display:grid;grid-template-columns:repeat(5,auto)">${`<span>${one}</span>`.repeat(got)}</span>` : '🧺'; };
      const okPad = station({ html: '✔', color: '#7ed957', cls: 'item' }, st.at.x + 9.5, st.at.z + 4.5, 3), backPad = station({ html: '↩️', color: '#ffb98a', cls: 'item' }, st.at.x - 9.5, st.at.z + 4.5, 5);
      const fill = () => { S.forEach(s => s.off || s.kill()); got = 0; bag = []; const sp = scatter(total, { x: st.at.x, z: st.at.z - .5 }); S = sp.map((a, i) => { const s = station({ pad: false, cls: 'item bare', y: q.item.build ? 2 : .9, ...q.item, html: q.item.build ? '' : q.item.html }, a.x, a.z, i); s.r = 1.35; return s; }); draw(); }; fill();
      const all = () => [...S, okPad, backPad], ask = async a => { basket.hide = true; try { await speak(q.ask, a); } finally { basket.hide = false; } }; C.shot({ x: st.at.x, z: st.at.z, y: 1.6, yaw: 0, dist: 23, pitch: .66 });
      await reading(all, () => Promise.all([st.back(), ask(false)])); if (!C._said) { C._said = true; await m.say(T.done); } release(all, () => ask(true));
      for (;;) {
        const goal = C.auto === 'wrong' && tries < 2 ? q.n + (tries || q.n < 2 ? 1 : -1) : q.n, s = await step(all, { quick: true, bot: l => (got < goal && l.find(x => S.includes(x))) || okPad, nag: () => ask(true).catch(() => {}) }); s.armed = true;
        if (s === backPad) { if (got) { const b = bag.pop(); got--; draw(); G.sfx('pop'); const a = scatter(1, st.at)[0], n = station({ pad: false, cls: 'item bare', y: q.item.build ? 2 : .9, ...q.item, html: q.item.build ? '' : q.item.html }, a.x, a.z, got); n.r = 1.35; S.push(n); void b; } continue; }
        if (s !== okPad) { if (guided && got >= q.n) { s.shake(); continue; } s.kill(); bag.push(s); got++; draw(); G.sfx('pop'); if (q.tick) q.tick(got); if (guided && got === q.n) { C.trailTo(okPad); okPad.cls('glow', true); } continue; }
        if (!got || (guided && got !== q.n)) { okPad.shake(); G.sfx('wrong'); setTimeout(() => okPad.cls('bad', false), 500); continue; }
        ear(null); C.freeze(true); if (got === q.n) break;
        tries++; okPad.shake(); await oops(); await speak(tries === 1 ? q.explain : q.brief || q.explain, got, q.n); okPad.cls('bad', false); fill(); await st.back(); if (tries > 1) { guided = true; if (q.guide) await speak(q.guide, q.n); } await ask(true); release(all, () => ask(true));
      }
      okPad.cls('glow', false); await good(); if (q.after) await speak(q.after, got); basket.remove(); all().forEach(s => s.off || s.kill()); unstage(); return score(tries === 0);
    };

    // ---- mang đồ trên đầu
    m.carry = o => { if (!o) { if (m._held) m._held(); m._held = null; return null; } m.carry(null); let l = null; if (o.build) { const p = new C.Paint(); o.build(p); C.hold(p.mesh()); } else { const g = new window.THREE.Group(); C.hold(g); } if (o.html || o.dom) l = m.label(o.wrap ? (o.wrap.appendChild(o.dom), o.wrap) : o.dom || G.el('div', 'CT-c item' + (o.cls ? ' ' + o.cls : ''), o.html), () => (m._old ? { x: P.x + 2.7, y: .3, z: P.z + .4 } : { x: P.x - (m._aside ? 3.4 : 0), y: o.build && !m._aside ? 4.6 : 2.7, z: P.z }), m._old ? { far: 300, ref: 12, min: .4, max: .6 } : { far: 300, ref: 20, max: 1 }); m._held = () => { C.hold(null); if (l) l.remove(); }; return l; }; m.clean(() => m.carry(null));

    // ---- PHÂN LOẠI: mang từng món tới đúng rổ. q: { key, label, bins: [{ id, html, build?, at? }], items: [{ html | build, bin, name }], ask, show(item), explain(item, bin), after, keep }
    m.sort = async q => {
      track(q); const far = q.bins.some(b => b.at), st = far ? null : await stage(q, { n: q.bins.length, panel: q.panel }), bins = q.bins.slice(); let wrong = 0, first = true; const sp = far ? bins.map(b => place(b.at)) : lay(bins.length, st.at, q);
      const S = bins.map((b, i) => station(b, sp[i].x, sp[i].z, i + 1, far)), all = () => S, api = { bins: S.map(s => s.card), el: null };
      for (const it of q.keep ? q.items : G.shuffle(q.items)) {
        const ok = s => s.o.id === it.bin; let here = 0, guided = false; const l = m.carry(it); api.el = l && (it.dom || l.el.firstChild); const ask = async again => { if (first || again) await speak(q.ask, again); if (q.show) await speak(q.show, it, api); }; const said = () => ask(true);
        await reading(all, () => Promise.all([far ? null : st.back(), ask(false)])); first = false; release(all, said);
        for (;;) {
          const s = await step(all, { bot: l2 => rightOf(l2, ok, guided ? 9 : here), nag: () => said().catch(() => {}) }); ear(null);
          if (ok(s)) { C.freeze(true); C.trailTo(null); s.cls('glow', false); if (!m._old) m.carry(null); G.sfx('star'); s.cls('ok', true); if (q.placed) await speak(q.placed, it, api); else await m.nap(350); m.carry(null); s.cls('ok', false); break; }
          if (guided) { s.shake(); s.armed = true; G.sfx('wrong'); continue; }
          wrong++; here++; C.freeze(true); s.shake(); m._aside = true; try { await oops(); await speak(here === 1 ? q.explain : q.brief || q.explain, it, s.o, api); } finally { m._aside = false; } s.cls('bad', false); if (!far) await st.back();
          if (here === 1 && !far && !bean) { const was = S.find(ok); let p2 = G.shuffle(sp); for (let k = 0; k < 20 && S.length > 1 && p2[S.indexOf(was)].x === was.x; k++) p2 = G.shuffle(sp); S.forEach((x, i) => x.to(p2[i].x, p2[i].z)); G.sfx('pop'); await m.say(q.reask || T.reask); } else if (here > 1 || bean) { guided = true; const r = S.find(ok); r.cls('glow', true); C.trailTo(r); if (!bean) await m.say(T.glow); else await ask(true); }
          release(all, said);
        }
      }
      if (!P.frozen) C.freeze(true); await good(); if (q.after) await speak(q.after, api); S.forEach(s => s.kill()); unstage(); return score(wrong === 0);
    };

    // ---- XẾP THỨ TỰ: đi qua các trạm theo đúng thứ tự. q: { key, label, items: [{ html | build, pos }] (pos 0,1,2…; nhiễu thì không có pos), ask, explain(item, pos), placed(item, pos), after }
    m.order = async q => {
      track(q); const n = q.items.filter(o => o.pos != null).length, st = await stage(q, { n: q.items.length, panel: q.panel }); let items = G.shuffle(q.items); for (let k = 0; k < 20 && items.every((o, i) => o.pos === i); k++) items = G.shuffle(items);
      const sp = lay(items.length, st.at, q), S = items.map((o, i) => station(o, sp[i].x, sp[i].z, i)), all = () => S, ask = a => speak(q.ask, a); let pos = 0, wrong = 0, here = 0, guided = false; const ok = s => s.o.pos === pos;
      await reading(all, () => Promise.all([st.back(), ask(false)])); release(all, () => ask(true));
      while (pos < n) {
        const s = await step(all, { bot: l => rightOf(l, ok, guided ? 9 : here), nag: () => ask(true).catch(() => {}) });
        if (ok(s)) { G.sfx('pop'); C.trailTo(null); s.cls('glow', false); s.cls('ok', true); s.off = true; if (q.lift !== false) s.pad.g.position.y = .5; here = 0; guided = false; const k = pos++; if (q.placed) { ear(null); C.freeze(true); await speak(q.placed, s.o, k, q.api); if (pos < n) release(all, () => ask(true)); } continue; }
        if (guided) { s.shake(); s.armed = true; G.sfx('wrong'); continue; }
        wrong++; here++; ear(null); C.freeze(true); s.shake(); await oops(); await speak(here === 1 ? q.explain : q.brief || q.explain, s.o, pos, q.api); s.cls('bad', false); await st.back();
        if (here > 1 || bean) { guided = true; const r = S.find(ok); r.cls('glow', true); C.trailTo(r); if (!bean) await m.say(T.glow); else await ask(true); } else { const left = S.filter(x => !x.off), p2 = G.shuffle(left.map(x => ({ x: x.x, z: x.z }))); left.forEach((x, i) => x.to(p2[i].x, p2[i].z)); G.sfx('pop'); await m.say(q.reask || T.reask); } release(all, () => ask(true));
      }
      ear(null); if (!P.frozen) C.freeze(true); await good(); if (q.after) await speak(q.after, q.api); S.forEach(s => s.kill()); unstage(); return score(wrong === 0);
    };

    // ---- TỰ LÀM: bé bước vào các ô để xây, tô, chỉnh, rồi vào ô ✔.
    // q: { key, label, build(api), check() -> true | mã lỗi, reset(), solve(fast) (async), wrong(), ask, explain(mã lỗi), after }. api.pad(x, z, html, fn, {color}) toạ độ tính từ giữa sân; api.prop(build, x, y, z)
    m.make = async q => {
      track(q); const st = await stage(q, { n: 5 }), pads = []; let tries = 0, guided = false; const api = { at: st.at, m, pad: (x, z, html, fn, o = {}) => { const s = station({ html, cls: 'item', ...o }, st.at.x + x, st.at.z + z, pads.length); s.fn = fn; if (o.r) s.r = o.r; pads.push(s); return s; }, prop: (b, x, y, z, o) => m.prop(b, st.at.x + x, y, st.at.z + z, o) };
      q.build(api); const okPad = station({ html: '✔', color: '#7ed957', cls: 'item' }, st.at.x + (q.okAt ? q.okAt[0] : 10), st.at.z + (q.okAt ? q.okAt[1] : 4), 3), all = () => [...pads, okPad], ask = a => speak(q.ask, a); C.shot(q.shot ? { yaw: 0, ...q.shot, x: st.at.x + (q.shot.x || 0), z: st.at.z + (q.shot.z || 0) } : { x: st.at.x, z: st.at.z, y: 2, yaw: 0, dist: 23, pitch: .6 });
      await reading(all, () => Promise.all([st.back(), ask(false)])); if (!C._said) { C._said = true; await m.say(T.done); } release(all, () => ask(true)); let set = -1, lam = false;      // lam: bé đã làm gì trong lượt này chưa
      for (;;) {
        if (C.auto && set !== tries && !guided) { set = tries; if (C.auto === 'wrong' && tries < 2) q.wrong(); else await guard(q.solve(true)); }
        const s = await step(all, { quick: true, stop: true, bot: () => okPad, nag: () => ask(true).catch(() => {}) }); s.armed = true;
        if (s !== okPad) { if (!guided) { lam = true; G.sfx('pop'); C.halt(); await guard(s.fn(s)); } continue; }
        if (!lam && !guided && !C.auto && q.check() !== true) { lam = true; okPad.shake(); await ask(true); okPad.cls('bad', false); continue; }      // lỡ vào ✔ khi chưa làm gì: chỉ nhắc lại đề, không tính sai
        ear(null); C.freeze(true); const r = guided ? true : q.check(); if (r === true) break;
        tries++; okPad.shake(); await oops(); await speak(tries === 1 ? q.explain : q.brief || q.explain, r, api); okPad.cls('bad', false); q.reset(); lam = false; await st.back();
        if (tries > 1) { await m.say(T.look); await guard(q.solve(false)); guided = true; okPad.cls('glow', true); C.trailTo(okPad); await m.say(T.tick); } else await m.say(q.reask || T.again); release(all, () => ask(true));
      }
      okPad.cls('glow', false); C.trailTo(null); await good(); if (q.after) await speak(q.after, api); all().forEach(s => s.kill()); unstage(); return score(tries === 0);
    };
    return m;
  }

  // ---------- chạy một nhiệm vụ (đã đứng cạnh người giao việc)
  const book = () => { const b = G.LS.get('city', {}); b.best = b.best || {}; b.last = b.last || {}; b.n = b.n || 0; return b; };
  function stop() { tok++; G.stop(); if (run) { run.m.end(); run = null; } C.busy = false; nameVis(); if (ui) { ui.top.hidden = ui.say.hidden = ui.ear.hidden = true; C.el.querySelectorAll('.CT-yes,.CT-big').forEach(e => e.remove()); } C.ui.play.innerHTML = ''; C.ui.play.className = 'CT-play'; C.flat = false; C.ui.home.style.visibility = ''; if (L) L.clear(); }
  C.stop = () => { stop(); offers(); C.refresh(); };
  C.start = async (d, lv, o = {}) => {
    stop(); C.busy = true; nameVis(); const m = context(d, lv); run = { d, lv, m }; const my = m.tok; C.trailTo(null); W.npcs.forEach(n => { n.bang = false; }); bangs();
    const giong = G.MUTE || d.old ? null : Promise.race([G.cityPack(d.id), new Promise(r => setTimeout(r, 9000))]);          // giọng của nhiệm vụ này
    try {
      const g = C.who(d.giver); C.freeze(true); if (g) g.duong = null; const kb = g && C.blocks[g.def.block]; if (kb) C.san0 = { x: kb.x, z: kb.z + 7.7 };
      if (g) { const cx = (g.x + P.x) / 2, cz = (g.z + P.z) / 2, yaw = C.openYaw(cx, cz, 10, G.KID === 'bean' ? 0 : C.view.yaw, .28), side = Math.sin(yaw) * (g.z - P.z) - Math.cos(yaw) * (g.x - P.x) > 0 ? 1 : -1; C.pal.spot = { x: P.x + Math.cos(yaw) * 1.9 * side, z: P.z - Math.sin(yaw) * 1.9 * side }; C.shot({ x: cx, z: cz, y: 1.9, yaw, dist: 10, pitch: .28 }); P.yaw = Math.atan2(g.x - P.x, g.z - P.z); }
      if (giong) await m.guard(giong);
      await m.say(typeof d.story === 'function' ? d.story(m.h, m.s, lv) : d.story);
      if (!o.now && !C.auto) { const cau = [].concat(typeof d.story === 'function' ? d.story(m.h, m.s, lv) : d.story).slice(-1), yes = await m.guard(ask2(() => m.say(cau).catch(() => {}))); if (!yes) { await m.say(T.bye); C.stop(); return null; } }
      await m.say(T.self); if (C.coQuai(d)) m.tranh = C.tranh(m); C.pal.spot = null; C.shot(null); C.freeze(false); if (d.flat) { C.playFlat(d, lv); return null; } if (d.total) m.plan([].concat(d.total)[lv - 1] || [].concat(d.total)[0]);
      let r = await d.steps(m, lv); if (r === false) { C.stop(); return null; }
      C.freeze(true); if (d.end) await m.say(typeof d.end === 'function' ? d.end(m.h, m.s) : d.end);
      const q = m.asked ? m.first / m.asked : 1, stars = r && r.stars ? r.stars : G.KID === 'bean' ? (q >= .6 ? 3 : 2) : q >= .85 ? 3 : q >= .6 ? 2 : 1;
      const big = el('CT-big', ''); P.anim = 'cheer'; if (g) g.anim = 'cheer'; G.sfx('win'); for (let i = 0; i < stars; i++) { big.insertAdjacentHTML('beforeend', '<span>⭐</span>'); G.sfx('star'); G.burst(innerWidth / 2, innerHeight * .35); await m.nap(420); }
      G.addStars(stars); [].concat(d.thay || []).forEach(t => { if (/^ch_/.test(t)) G.giveKey(t.slice(3)); }); const b = book(); b.n++; b.best[d.id + lv] = Math.max(b.best[d.id + lv] || 0, stars); b.last[d.id] = L.today(); G.LS.set('city', b); P.anim = 'idle'; if (g) g.anim = 'idle';
      const car = Object.values(C.cars).find(c => c.need === b.n); await m.nap(900); if (car) { big.innerHTML = `<span>${car.icon}</span>`; await m.say(T.newCar); garage(); } big.remove(); G.LS.set('chestPending', true);
      stop(); offers(); C.trailTo(best()); G.say(T.next); C.refresh(); document.dispatchEvent(new CustomEvent('city:done', { detail: { id: d.id, stars, first: m.first, asked: m.asked } })); return stars;
    } catch (e) { if (e !== 'quit') { console.error('Nhiệm vụ ' + d.id, e); if (my === tok) C.stop(); if (C.auto) throw e; } return null; }
  };
  // chơi một trò trong phố; không tính điểm, không có đúng sai
  C.playToy = async y => {
    if (C.busy || P.car) return false; const goal = C.in; stop(); C.busy = true; nameVis(); const m = context({ id: 'toy_' + y.id, icon: y.icon, giver: null, block: y.block, skill: '' }, 1); run = { d: y, lv: 1, m }; const my = m.tok; W.npcs.forEach(n => { n.bang = false; }); bangs(); C.trailTo(null);
    try { await y.run(m, y); if (my === tok) { const x = P.x, z = P.z; C.stop(); P.x = x; P.z = z; C.pushOut(P, .7); if (!goal) C.trailTo(best()); document.dispatchEvent(new CustomEvent('city:toy', { detail: { id: y.id } })); } return true; } catch (e) { if (e !== 'quit') { console.error('Trò ' + y.id, e); if (my === tok) C.stop(); if (C.auto) throw e; } return false; }
  };
  const ask2 = lai => new Promise(res => { const b = el('CT-yes', '<button aria-label="Con giúp">👍</button><button aria-label="Để sau">👋</button>'), t = performance.now(); let k = 0; const h = setInterval(() => { if (!b.isConnected || k >= 3) return clearInterval(h); if (!G.isSpeaking()) { k++; lai(); } }, 13000); [...b.children].forEach((e, i) => { e.onclick = () => { if (performance.now() - t < 500) return; G.sfx('tap'); b.remove(); res(i === 0); }; }); });

  // ---------- việc của từng nhân vật: nhiệm vụ viết riêng cho phố, và các trò có sẵn (chọn đáp án thì đi tới đáp án)
  // nhiệm vụ nối chặng: after = id (hoặc danh sách id) phải làm xong trước thì mới được giao
  const opened = d => !d.after || C.auto || [].concat(d.after).every(a => book().last[a]);
  // trò gần như chỉ chạm trên bảng thì để ngoài phố (vẫn có ở bản đồ cũ và mục trò của Bean)
  const BANG = new Set('robot xepcau cuaai dayro vetheo raprobot ngheviet loihay robotve vancuoi noichim tochu vandai viettu be_trace be_song be_full be_roll be_bears be_clothes be_plant be_count be_day be_jobs be_order be_rhyme be_why'.split(' ')), AT = { be_moo: 'nfarm', be_dance: 'nmusic', be_blocks: 'nbuild', be_home: 'nzoo', be_sense: 'npark' };
  C.jobs = () => {
    // thay: id trò cũ mà nhiệm vụ này thay thế ('q_xxx' | id trò của Bean | 'ch_xxx' bài ở 3 chương, mở lần lượt như chương)
    const mine = C.missions.filter(d => (d.kid === G.KID || d.kid === 'both') && opened(d)), givers = Object.values(C.npcs).filter(n => n.areas && G.forKid(n, 'both'));
    const pick = (area, i) => { let l = givers.filter(n => n.areas.includes(area)); if (!l.length) l = givers; return l.length ? l[i % l.length].id : null; }, cnt = {};
    const thay = new Set(mine.flatMap(d => d.thay || [])), chuong = C.chapterJobs ? C.chapterJobs(pick) : [], out = mine.filter(d => C.npcs[d.giver] && (C.auto || ![].concat(d.thay || []).some(t => /^ch_/.test(t) && !chuong.some(c => c.id === t))));
    if (G.KID === 'bum' && G.Q) for (const q of G.Q.mine()) { const g = pick(q.area, (cnt[q.area] = (cnt[q.area] || 0) + 1)); if (g) out.push({ id: 'q_' + q.id, old: true, area: q.area, skill: q.skill, title: q.title, icon: q.icon, giver: g, story: (h, s) => q.story(h, s), steps: (m, lv) => old(m, G.Q.lesson(q.id, lv)), flat: BANG.has(q.id) && (lv => G.Q.lesson(q.id, lv)), end: '' }); }
    if (G.KID === 'bean' && G.BK) for (const b of G.BK.games) { if (b.zone === 'mina') continue; const ar = { en: 'en', math: 'so', world: 'kh', me: 'kn', play: 'kn' }[b.zone] || 'en', g = C.npcs[AT[b.id]] ? AT[b.id] : pick(ar, (cnt[ar] = (cnt[ar] || 0) + 1)); if (g) out.push({ id: b.id, old: true, area: ar, skill: 'en.tu', title: b.title, icon: b.lesson.icon || '⭐', giver: g, story: b.title, steps: m => old(m, b.lesson), flat: BANG.has(b.id) && (() => b.lesson), end: '' }); }
    out.push(...chuong.filter(d => d.giver && C.npcs[d.giver]));
    return out.filter(d => !d.old || !thay.has(d.id));
  };
  const levelOf = d => { let a = null; try { a = G.skill && G.skill.all().find(x => x.id === d.area); } catch (e) { } const b = book().best; if (d.levels === 1) return 1; return a && a.status === 'strong' ? 3 : (a && a.status === 'mid') || (b[d.id + 1] || 0) >= 2 ? 2 : 1; };
  let todo = {};
  function offers() {
    const b = book(), day = L.today(); let st = {}; try { (G.skill ? G.skill.all() : []).forEach(x => { st[x.id] = x.status; }); } catch (e) { }
    const h = s => { let v = 7; for (const c of s) v = (v * 31 + c.charCodeAt(0)) >>> 0; return v % 97 / 97; }, val = d => (b.last[d.id] === day ? 8 : b.last[d.id] || d.xong ? 2 : d.after ? -1.5 : 0) + (d.old ? 1.6 : 0) + (st[d.area] === 'weak' ? -1.2 : st[d.area] === 'mid' ? -.4 : 0) + h(day + d.id);
    const ch = C.chinh && C.chinh(); todo = {}; for (const d of C.jobs().sort((x, y) => (y === ch) - (x === ch) || val(x) - val(y))) (todo[d.giver] = todo[d.giver] || []).push(d);
    const order = Object.entries(todo).sort((x, y) => (y[1][0] === ch) - (x[1][0] === ch) || val(x[1][0]) - val(y[1][0])).slice(0, 6).map(e => e[0]); W.npcs.forEach(n => { const c = !!ch && ch.giver === n.id; if (!!n.chinh !== c && n.mk) { n.mk.remove(); n.mk = null; } n.chinh = c; n.bang = order.includes(n.id); }); bangs();
  }
  C.offers = offers;
  function bangs() { for (const n of W.npcs) { if (n.bang && !n.mk) n.mk = C.label(n.chinh ? '<div class="CT-bang" style="background:#c9a6ff;width:98px;height:98px">' + (G.KID === 'bean' ? '⭐' : '🧩') + '</div>' : '<div class="CT-bang">!</div>', () => ({ x: n.x, y: 4, z: n.z }), { far: 130, min: .5 }); if (!n.bang && n.mk) { n.mk.remove(); n.mk = null; } } }
  const best = () => W.npcs.filter(n => n.bang).sort((a, b) => !!b.chinh - !!a.chinh || hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0] || null;
  C.canTalk = n => !C.busy && !!(todo[n.id] || n.def.hello);
  C.onNpc = async n => {
    if (C.busy) return; const l = todo[n.id]; if (l && l.length) { const d = n.chinh ? l[0] : l.find(x => book().last[x.id] !== L.today()) || l[0]; return C.start(d, levelOf(d)); }
    const loi = (G.KID === 'bean' && n.def.helloEn) || n.def.hello; if (loi) { C.trailTo(null); const t = [].concat(loi), i = n.hi = ((n.hi == null ? -1 : n.hi) + 1) % t.length; n.talking = true; await G.say(t[i]); n.talking = false; }
  };

  // ---------- gara: xe mở dần theo số việc đã làm
  function garage() {
    (W.garage || []).filter(c => c.mine).forEach(c => { if (P.car !== c) { boXe(c); W.garage = W.garage.filter(x => x !== c); } }); (W.locks || []).forEach(l => l.remove()); W.locks = [];
    const n = book().n, spots = C.garageSpots || [], list = Object.values(C.cars).filter(c => c.need != null).sort((a, b) => a.need - b.need);
    list.forEach((c, i) => { const s = spots[i]; if (!s) return; if (c.need <= n) { if (P.car && P.car.id === c.id) return; C.spawnCar(c.id, s.x, s.z, s.yaw || 0).mine = true; } else W.locks.push(C.label(`<div class="CT-place">🔒 ${c.icon} ⭐${c.need - n}</div>`, { x: s.x, y: 1.6, z: s.z }, { far: 45 })); }); nameVis();
    if (!(W.garage || []).some(c => c.home)) { const c = C.spawnCar('buggy', 12, 24, PI / 2); c.home = true; if (C.cars.moto) C.spawnCar('moto', 4.5, 24, PI / 2).home = true; }
  }
  C.garage = garage;

  let yen = 0, nhac = 0; W.ticks.add(now => { if (P.v > .5) nhac = 0; if (!C.on || C.busy || C.in || C.quiet || P.v > .5 || G.isSpeaking() || !W.goal) { yen = now; return; } if (now - Math.max(yen, C.touched || 0) > 13 && nhac < 3) { nhac++; yen = now; G.say(T.follow); } });      // bé đứng yên: nhắc đi theo chấm vàng
  let told = '', names = false; W.names = []; const nameVis = () => [...W.names, ...(W.locks || [])].forEach(l => { l.hide = C.busy || !!C.in; });
  C.onOpen = () => {
    dom(); if (!names) { names = true; for (const b of Object.values(C.blocks)) W.names.push(C.label(`<div class="CT-place">${b.icon} ${b.name}</div>`, { x: b.x, y: b.high || 9, z: b.z }, { far: 58, min: .55, ref: 30 })); }
    garage(); stop(); offers(); C.trailTo(best()); if (told !== G.KID) { told = G.KID; if (!C.quiet) G.say(G.KID === 'bean' ? T.hiEn : T.hi); }
  };
  C.onClose = () => { stop(); W.npcs.forEach(n => { n.bang = false; }); bangs(); };
  const home0 = C.goHome; C.goHome = () => { if (C.busy) { C.stop(); if (!C.in) C.trailTo(best()); return; } if (C.in) { C.exitRoom(); return; } C.menu ? C.menu() : home0(); };

  // ---------- TRÒ CÓ SẴN trong phố: khung cũ (G.K3, G.BK) vẽ cảnh và lo lời đọc; câu chọn, phân loại, xếp thứ tự thì chơi bằng cách đi trong phố
  function old(m, les) {
    return new Promise((res, rej) => {
      const box = C.ui.play; box.innerHTML = ''; C.ui.home.style.visibility = 'hidden'; m.clean(() => { G.CITY_RUN = null; });
      m._old = true; m._top = 84; m.plan = () => {}; ui.top.hidden = true; G.CITY_RUN = adapter(m); L.src = les.src || 'lesson'; const st = G.el('div'); st.style.cssText = 'position:absolute;inset:0'; box.appendChild(st); flat(false);
      Promise.resolve(les.run(st, { done: r => { G.CITY_RUN = null; box.innerHTML = ''; flat(false); C.ui.home.style.visibility = ''; res({ stars: r.stars }); }, quit: () => { G.CITY_RUN = null; box.innerHTML = ''; C.stop(); rej('quit'); } })).catch(rej);
    });
  }
  const flat = v => { C.ui.play.classList.toggle('flat', v); C.flat = v; };
  function adapter(m) {
    const wrap = root => { const w = G.el('div', [...root.classList].join(' ') + ' CT-k'); return w; };
    // cảnh minh hoạ thu nhỏ treo trên cùng
    const panel = (main, scene, extra) => {
      main.innerHTML = ''; m._bang = !!(scene || extra); m._top = 84; if (!m._bang) return false;
      const p = G.el('div', 'CT-panel'), i = G.el('div', 'K3-scene'), e = G.el('button', 'K3-ear'); i.style.cssText = 'width:max-content;height:max-content;flex:none'; if (scene) i.appendChild(scene); if (extra) i.appendChild(extra);
      Object.defineProperty(e, 'disabled', { get: () => !!P.frozen, set() { } }); i.appendChild(e); p.appendChild(i); main.appendChild(p);      // tai nghe ẩn: cảnh nào đợi đọc xong mới cho chạm thì nhìn vào đây
      const fit = () => {                                                    // bảng vừa khít cảnh, thấp hơn các thẻ đáp án
        if (!p.isConnected) return; i.style.transform = 'none'; const a = i.getBoundingClientRect(), z = a.width / (i.offsetWidth || 1) || 1; let [l, t, r, b] = [a.left, a.top, a.right, a.bottom];
        i.querySelectorAll('*').forEach(n => { if (n.ownerSVGElement) return; const q = n.getBoundingClientRect(); if (q.width < 3 || q.height < 3) return; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
        const w = (r - l) / z, h = (b - t) / z, k = Math.min(.8, 700 / w, (extra ? 214 : 190) / h); i.style.transform = `translate(${14 + (a.left - l) / z * k}px,${9 + (a.top - t) / z * k}px) scale(${k})`; p.style.width = w * k + 40 + 'px'; p.style.height = h * k + 30 + 'px'; m._top = p.getBoundingClientRect().bottom + 14;
      }; fit(); requestAnimationFrame(fit); setTimeout(fit, 500); return true;
    };
    // hỏi bằng khung cũ (đọc bằng c.say của bài), nên chỉ mượn bệ và luật của phố; điểm do bài tự tính
    const quiet = async f => { const s = [m.asked, m.first, m.total], tr = m.d; const r = await f(); [m.asked, m.first] = s; void tr; return r; };
    const noTrack = q => ({ ...q, key: q.key || 'x', label: q.label || 'x' });
    return {
      quest(x, c, def) {
        // thẻ, rổ nay treo trong phố chứ không nằm trong bài, nên bài tìm thẻ thì tìm cả ở đó
        let tay = []; const doc = Element.prototype.querySelectorAll, trai = e => e.getBoundingClientRect().left, tim = s => { const t = s.replace(/\.K3-cards\s*>?\s*(?=\S)/g, ''), r = [...doc.call(c.main, s)]; for (const e of tay.filter(e => e.isConnected).sort((a, b) => trai(a) - trai(b))) { if (e.matches(t)) r.push(e); r.push(...doc.call(e, t)); if (e.parentNode) r.push(...[...doc.call(e.parentNode, t)].filter(n => e.contains(n))); } return r.filter((e, i, a) => a.indexOf(e) === i); }; c.main.querySelectorAll = tim; c.main.querySelector = s => tim(s)[0] || null;
        const lock0 = x.lock; x.lock = (els, on) => { if (on && !C.flat && [].concat(els).some(e => e && c.main.contains(e) && !e.closest('.CT-panel'))) { flat(true); if (!P.frozen) C.freeze(true); } return lock0(els, on); };
        const T0 = L.q, big = o => ({ cls: 'K3-card' + (o.cls ? ' ' + o.cls : ''), html: o.html }), domOf = (o, extra = '') => { const e = G.el('div', big(o).cls, o.html + extra); e._o = o; tay.push(e); return e; }, W2 = f => async q => { tay = []; flat(false); try { return await quiet(() => f(q)); } finally { c.main.innerHTML = ''; } };
        void T0; const go = (kind, q, o) => m[kind]({ ...noTrack(q), ...o, key: q.key || 'x', label: q.label || 'x', track: () => L.q(`q_${def.id}:${q.key}`, { skill: q.skill || def.skill, label: q.label, src: L.src }) });
        x.choice = W2(async q => { const has = panel(c.main, q.scene); return go('choose', q, { panel: has, gap: q.options.length > 2 ? 7.4 : 8, options: q.options.map(o => ({ ok: !!o.ok, dom: domOf(o), wrap: wrap(c.root), raw: o, ref: has ? 17 : 19 })), ask: a => q.ask(a), explain: (o, card) => q.explain(o.raw, card), brief: q.brief && ((o, card) => q.brief(o.raw, card)), after: q.after && ((o, card) => q.after(card)) }); });
        x.order = W2(async q => {
          const row = G.el('div', 'K3-slots'), slots = q.slots.map(t => { const s = G.el('div', 'K3-slot', (t ? `<span>${t}</span>` : '') + '<i></i>'), i = s.querySelector('i'); i.style.width = q.slotSize[0] + 'px'; i.style.height = q.slotSize[1] + 'px'; row.appendChild(s); return s; }); panel(c.main, q.scene, row);
          const items = q.items.map(o => ({ pos: o.pos, dom: domOf(o), wrap: wrap(c.root), raw: o, ref: q.items.length > 3 ? 14.5 : 16 })), api = { slots, cards: items.map(i => i.dom), row };
          return go('order', q, { panel: true, api, items, gap: items.length > 4 ? 5 : 6, ask: a => q.ask(a), explain: (o, p) => q.explain(o.raw, p, api), brief: q.brief && ((o, p) => q.brief(o.raw, p, api)), placed: async (o, p) => { slots[p].querySelector('i').innerHTML = o.dom.innerHTML; slots[p].classList.add('full'); if (q.placed) await q.placed(o.raw, p, api); }, after: q.after && (() => q.after(api)) });
        });
        x.sort = W2(async q => {
          const has = panel(c.main, q.scene), bins = q.bins.map(b => ({ id: b.id, dom: Object.assign(domOf({ ...b, cls: 'Q-bin ' + (b.cls || '') }, '<span class="Q-got"></span>'), { _o: b }), wrap: wrap(c.root), raw: b, ref: q.bins.length > 2 ? 15.5 : 17 })), api = { bins: bins.map(b => b.dom), el: null };
          const items = (q.keep ? q.items : G.shuffle(q.items)).map(o => ({ bin: o.bin, dom: G.el('div', 'Q-item ' + (o.cls || ''), o.html), wrap: wrap(c.root), raw: o }));
          return go('sort', q, { panel: has, keep: true, bins, items, gap: q.bins.length > 2 ? 7.6 : 8.6, ask: a => q.ask(a), show: it => { tay = [...bins.map(b => b.dom), it.dom]; api.el = it.dom; return q.show ? q.show(it.raw, api) : null; }, explain: (it, b) => { api.el = it.dom; return q.explain(it.raw, b.raw, api); }, brief: q.brief && ((it, b) => q.brief(it.raw, b.raw, api)), placed: async it => { api.el = it.dom; const p = it.dom.querySelector('.K3-p'), g = bins.find(b => b.id === it.bin).dom.querySelector('.Q-got'); if (p) g.appendChild(p.cloneNode(true)); else g.insertAdjacentHTML('beforeend', '⭐'); if (q.placed) await q.placed(it.raw, api); }, after: q.after && (() => q.after(api)) });
        });
        for (const k of ['tap', 'make']) { const f = x[k]; x[k] = async q => { flat(true); C.freeze(true); try { return await f(q); } finally { flat(false); C.freeze(false); } }; }
        return x;
      },
      // trò của Bean: hàng thẻ hình thành các bệ. Trò tự dựng câu bằng `play` thì chơi trên bảng như cũ
      flat, async bean(k, btns, ask, root, o) { flat(false); root.classList.add('CT-w'); const main = root.querySelector('.BK-main'), sc = main.querySelector('.BK-scene'); const has = !!sc && panel(main, sc); if (!sc) { main.style.visibility = 'hidden'; m._bang = false; m._top = 104; } try { return await quiet(() => m.choose({ key: k, label: 'x', track: () => L.q(o.id), panel: true, gap: 7.4, after: (_, card) => { const r = card.getBoundingClientRect(); card.getBoundingClientRect = () => r; }, options: btns.map(b => { b.disabled = true; return { ok: b._k === k, dom: b, wrap: wrap(root), k: b._k, ref: 19 }; }), ask: () => o.say(ask), explain: x => o.say(o.wrong(x.k, k)) })); } finally { main.style.visibility = ''; root.classList.remove('CT-w'); } },
    };
  }

  // ---------- lối vào từ bản đồ
  G.mapSide({ id: 'city', order: -5, kid: 'both', icon: '🏙️', label: 'Thành phố', show: () => !!window.THREE, call: () => !book().n, tap: () => { C.noMain = false; C.main() || C.open(); } });
  C.lines = kid => [...Object.values(T), ...(kid === 'bean' || !C.quaiLines ? [] : [...C.quaiLines(), ...C.chinhLines()]), ...C.missions.filter(d => !kid || d.kid === kid || d.kid === 'both').flatMap(d => [].concat(typeof d.story === 'function' ? [1, 2, 3].flatMap(l => d.story(hero(), sib(), l)) : d.story, typeof d.end === 'function' ? d.end(hero(), sib()) : d.end || [], d.lines(hero(), sib()))), ...Object.values(C.npcs).flatMap(n => [...(kid === 'bean' && n.helloEn ? [] : n.hello || []), ...(kid !== 'bum' && n.helloEn || [])]), ...Object.values(C.toys).filter(y => !kid || !y.kid || y.kid === 'both' || y.kid === kid).flatMap(y => (y.lines ? y.lines(hero(), sib()) : [])), ...Object.values(C.syss).flatMap(d => (d.lines ? d.lines(hero(), sib(), kid || G.KID) : []))];
  G.addPhrases(() => [...new Set(C.lines(G.KID))]);
  C.T0 = T; C.newRun = context; C.book = book;
})();


// ===== Thành phố 3D là màn chính: chọn bé xong vào thẳng phố, học xong về phố, mọi góc của game cũ mở được từ phố =====
(function () {
  const G = window.G, C = G.CITY, P = C.player, L = G.learn, S = () => window.__shell;
  let hong = false;
  // shell gọi trước khi vẽ bản đồ cũ. Trả false thì shell vẽ bản đồ cũ (máy không chạy được 3D, hoặc ba mẹ mở bản đồ cũ).
  C.main = () => {
    if (hong || C.noMain || !window.THREE || !window.KID3D) return false;
    if (C.on) { C.people().catch(() => {}); C.refresh(); return true; }
    C.open().then(ok => { if (!ok && !C.on && document.getElementById('city') && document.getElementById('city').classList.contains('on')) { hong = true; S().goMap({ instant: true, old: true }); } });
    return true;
  };

  // ---------- việc chơi trên màn riêng (vẽ, lắp ráp, trận đánh quái): nhân vật giao, chơi xong về đúng chỗ đang đứng
  let cho = null;
  C.playFlat = (d, lv) => { const les = d.flat(lv); cho = { id: d.id, lv, les: les && les.id }; C.stop(); if (d.go) d.go(); else S().runLesson(les); };
  document.addEventListener('bum:reward', e => {
    if (!cho || e.detail.id !== cho.les) return; const b = C.book(), n = e.detail.stars; b.n++; b.last[cho.id] = L.today(); b.best[cho.id + cho.lv] = Math.max(b.best[cho.id + cho.lv] || 0, n); G.LS.set('city', b);
    document.dispatchEvent(new CustomEvent('city:done', { detail: { id: cho.id, stars: n, flat: true } })); cho = null;
  });

  // ---------- các bài đánh quái của 3 chương cũ và lâu đài: mỗi chương giao lần lượt, tiến độ lấy từ chìa khoá bé đã có
  const T = { quai: ['Có quái nghịch ngợm phá chỗ này. Con giúp mình nhé!', 'Quái nhỏ trốn quanh đây, cả phố nhờ con đó!', 'Con với em đuổi quái đi giúp mình nhé!'], lau: 'Con đủ năm chìa khoá rồi! Mình lên lâu đài cứu bạn nhé!' };
  const CH = [['cards tv', 'hunt so', 'build tv', 'math toan', 'listen kn'], ['boat tv', 'rhyme tv', 'read tv', 'caps tv', 'memory en', 'bond toan', 'compare so', 'tens so', 'hop so', 'pattern so', 'phonics phonics', 'beans kh', 'sort en', 'story tv', 'simon kn'], ['clock toan', 'sounds phonics', 'earth kh', 'day kn', 'goats en', 'pigs en', 'moves en']];
  C.chapterJobs = pick => {
    if (G.KID !== 'bum') return []; const key = G.state.keys || [], out = []; let n = 0;
    CH.forEach((ch, c) => { let truoc = true; for (const x of ch) { const [id, area] = x.split(' '), les = G.LESSONS.find(l => l.id === id); n++; if (!les) continue; const xong = key.includes(id); if (truoc || xong) out.push({ id: 'ch_' + id, old: true, xong, area, skill: '', title: les.title, icon: les.icon || '👾', giver: pick(area, n * 3 + c), levels: 1, story: [T.quai[n % 3]], flat: () => les }); truoc = xong; } });
    if (C.truyenCu && CH[0].every(x => key.includes(x.split(' ')[0])) && !G.LS.get('rescued', false)) out.push({ id: 'finale', old: true, area: 'kn', skill: '', title: 'Lâu Đài Trên Mây', icon: '🏰', giver: 'nplaza', levels: 1, story: [T.lau], flat: () => null, go: () => S().startStory(S().RESCUE) });
    return out;
  };
  C.chinhLines = () => [...T.quai, T.lau];


  // ---------- nút nhà: mở bảng các góc của bé. C.mo(id) mở một góc từ bất cứ đâu trong phố (đồ vật trong phố cũng dùng)
  const GOC = { duaxe: { icon: '🏁', ten: 'Đua xe', kid: 'both', co: () => !!(C.rooms.dua && C.rooms.dua.dx != null && (!C.in || C.in.id !== 'dua')), mo: async () => { if (P.car) C.leave(); if (C.in) await C.exitRoom(); C.enterRoom('dua'); } }, doibe: { icon: '🔄', ten: 'Đổi bé', kid: 'both', mo: () => S().chooseKid() }, tudo: { icon: '🛍️', ten: 'Tủ đồ', kid: 'both', co: () => !!G.SHOP, mo: () => G.SHOP.open() }, aomu: { icon: '👕', ten: 'Nhân vật', kid: 'both', mo: () => S().openCreator() }, sach: { icon: '📚', ten: 'Tất cả bài', kid: 'bum', mo: () => S().openLib() }, vuon: { icon: '🌳', ten: 'Khu vườn', kid: 'bean', mo: () => S().goMap({ old: true, instant: true }) }, banDo: { icon: '🗺️', ten: 'Bản đồ cũ', kid: 'bum', mo: () => S().goMap({ old: true, instant: true }) }, bame: { icon: '🔒', ten: 'Ba mẹ', kid: 'both', mo: () => S().openGate() } };
  const goc = () => [...G.SIDE.filter(b => b.id !== 'city').map(b => ({ id: b.id, kid: b.kid || 'both', ten: b.label, icon: b.icon, co: b.show, dem: b.count, goi: b.call, mo: () => b.tap() })), ...Object.entries(GOC).map(([id, g]) => ({ id, ...g }))].filter(g => { try { return (g.kid === 'both' || g.kid === G.KID) && (!g.co || g.co()); } catch (e) { return false; } });
  C.goc = goc;
  C.mo = id => { const g = goc().find(x => x.id === id); if (!g) return false; dong(); G.stop(); C.halt(); g.mo(); return true; };
  let bang = null;
  function dong() { if (bang) { bang.remove(); bang = null; C.freeze(false); } }
  C.menu = () => {
    if (bang) return dong(); C.halt(); C.freeze(true); G.stop();
    if (!document.getElementById('CM-css')) { const s = G.el('style', '', '.CM{position:absolute;inset:0;z-index:30;background:rgba(43,33,64,.55);display:flex;align-items:center;justify-content:center}.CM-h{background:#fffaf0;border:8px solid #2b2140;border-radius:44px;padding:30px 34px;display:grid;grid-template-columns:repeat(4,168px);gap:20px;max-height:94vh;box-sizing:border-box;overflow:auto}.CM-h button{position:relative;height:158px;border:6px solid #2b2140;border-radius:32px;background:#fff;box-shadow:0 8px 0 rgba(43,33,64,.45);font-size:66px;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.CM-h button:active{transform:translateY(5px)}.CM-h button b{font-size:23px;color:#2b2140}.CM-h button u{position:absolute;right:-10px;top:-12px;min-width:44px;height:44px;border-radius:22px;background:#ff5d7a;color:#fff;font-size:25px;font-weight:900;text-decoration:none;display:flex;align-items:center;justify-content:center;border:4px solid #2b2140}.CM-h .CM-x{background:#7ed957}@media(max-height:560px){.CM-h{zoom:.62}}'); s.id = 'CM-css'; document.head.appendChild(s); }
    bang = G.el('div', 'CM'); const h = G.el('div', 'CM-h'), t0 = performance.now(); bang.appendChild(h);
    const o = (icon, ten, n, fn, cls) => { const b = G.el('button', cls || '', `<span>${icon}</span><b>${ten}</b>${n ? `<u>${n}</u>` : ''}`); b.setAttribute('aria-label', ten); b.onclick = () => { if (performance.now() - t0 < 400) return; G.sfx('tap'); fn(); }; h.appendChild(b); };
    o('🏙️', 'Chơi tiếp', 0, dong, 'CM-x'); for (const g of goc()) { let n = 0; try { n = g.dem ? g.dem() : 0; } catch (e) { } o(typeof g.icon === 'function' ? g.icon() : g.icon, g.ten, n, () => C.mo(g.id)); }
    bang.onclick = e => { if (e.target === bang && performance.now() - t0 > 400) dong(); }; if (G.trialBar) bang.appendChild(G.trialBar); C.el.appendChild(bang);
  };
  const dong0 = C.close; C.close = () => { if (bang) { bang.remove(); bang = null; } dong0(); };
})();

