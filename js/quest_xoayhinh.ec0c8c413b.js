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


// ===== Màn chọn trò của Bean: G.beanHome(el, { just }) vẽ vào khung trống phủ kín màn =====
// Hai lớp: khu vườn có 5 nơi (mỗi nơi một nhóm trò) và Teddy cầm trò gợi ý; chạm một nơi thì mở ra tối đa 8 trò mỗi trang.
// Nhóm lấy từ `zone` khi khai báo trò, thiếu thì tra OLD, không biết thì vào 'play'. Nhóm chưa có trò nào thì không vẽ.
// Nơi thứ sáu là nhà cây của Bean và Mina (truyện, tranh và màn chọn tập ở G.BK.house trong bean_mina.js).
// Chừa 110px trên cùng cho hàng nút chung và góc trái dưới 130x130 cho nút ôn bài.
(function () {
  const { A, S, K, el, p } = G.BK, N = '';
  const PER = 8, DEAF_MS = 450;                                       // số trò mỗi trang; vừa đổi màn thì lờ các chạm thừa một lúc
  const T = (t, s) => `<g transform="${t}">${s}</g>`;
  const rect = (x, y, w, h, r, f, x2 = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
  const txt = (x, y, s, t, f) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" text-anchor="middle" font-family="'Baloo 2',Arial" fill="${f}" stroke="${K}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const OLD = {};                                                     // nhóm của các trò có từ trước; thứ tự ở đây cũng là thứ tự bày ra
  for (const [z, s] of Object.entries({
    en: 'animals moo food colors hide garden dance', math: 'count shapes size line more blocks', world: 'home sense order',
    me: 'feel need body drum', play: 'turnip pairs puzzle' })) s.split(' ').forEach(i => { OLD['be_' + i] = z; });
  const RANK = Object.keys(OLD);

  // ---------- hình của 5 nơi, khung 300x260, chân ở y = 252
  const shade = (w = 118) => el(150, 246, w, 12, 'rgba(43,33,64,.18)', N);
  const cube = (x, y, c, d, t) => rect(x, y, 88, 88, 14, c) + rect(x + 11, y + 11, 66, 66, 9, d, N) + txt(x + 44, y + 66, 62, t, '#fff');
  const car = (x, c, d, load) => load + rect(x, 176, 62, 46, 8, c) + txt(x + 31, 213, 38, d, '#fff') + [16, 46].map(a => el(x + a, 230, 13, 13, '#5b4a7a') + el(x + a, 230, 4.5, 4.5, '#ffd23f', N)).join('');
  const box = (x, y, c) => rect(x, y, 26, 26, 5, c);
  const win = (x, a) => rect(x, 142, 66, 66, 12, '#fff3c4') + T(`translate(${x + 7} 148) scale(.54)`, A[a]) + p(`M${x - 6} 212h78v11h-78z`, '#ffb3c6');
  const tune = (x, y, c, s = 1) => T(`translate(${x} ${y}) scale(${s})`, p('M0 0V-40L26-48V-8', 'none', S.replace('"3"', '"6"')) + el(-8, 1, 10, 8, c) + el(18, -7, 10, 8, c));
  const curtain = f => T(f, p('M40 66h62q-4 64-44 100l-2 62H40z', '#ff5a5a') + p('M58 70q-1 60-8 92M78 70q-4 46-20 80', 'none', S.replace(K, '#c93447')));
  const H = G.BK.house, HOUSE = 'mina';
  const ZONES = {
    en: { name: 'Tiếng Anh', sky: '#ffe9c2', hill: '#ffd08a', front: '#ffbd66', art: shade() +
      T('translate(8 74) scale(.98)', A.dog) + T('translate(196 82) scale(.92)', A.duck) + cube(60, 160, '#ff7f50', '#ff9a72', 'A') + cube(152, 160, '#3fa7f0', '#6cc0fa', 'B') + cube(106, 70, '#5fbf45', '#83d66a', 'C') +
      T('translate(119 6) scale(.62)', A.bird) },
    math: { name: 'Toán', sky: '#cfe8ff', hill: '#a5cdf7', front: '#86b8ee', art: shade(136) + p('M4 246h292', 'none', S.replace('"3"', '"7"')) +
      el(38, 84, 16, 13, '#fff') + el(66, 58, 21, 17, '#fff') + el(100, 34, 25, 19, '#fff') +
      p('M22 128l-6-22h36l-6 22z', '#ffd23f') + rect(23, 126, 22, 30, 3, '#5b4a7a') + rect(8, 150, 64, 66, 16, '#ff5a5a') + rect(58, 112, 44, 104, 8, '#ff7f8f') + rect(50, 98, 60, 18, 8, '#ffd23f') + rect(68, 126, 26, 30, 6, '#d8f1ff') +
      el(24, 176, 4, 5, K, N) + el(44, 176, 4, 5, K, N) + p('M26 189q8 8 16 0') + p('M4 214h104v10H4z', '#5b4a7a') + el(30, 228, 16, 16, '#5b4a7a') + el(30, 228, 5, 5, '#ffd23f', N) + el(80, 228, 16, 16, '#5b4a7a') + el(80, 228, 5, 5, '#ffd23f', N) +
      p('M106 216h8M174 216h8M240 216h6', 'none', S.replace('"3"', '"6"')) +
      car(113, '#3fa7f0', 1, box(131, 151, '#ffd23f')) + car(178, '#5fbf45', 2, box(181, 151, '#ff7f50') + box(211, 151, '#ff7f50')) + T('translate(1 0)', car(237, '#a06be0', 3, box(240, 151, '#3fa7f0') + box(270, 151, '#3fa7f0') + box(255, 126, '#3fa7f0'))) },
    world: { name: 'Khám Phá', sky: '#d6f5e4', hill: '#9fe0bd', front: '#7fcfa4', art:
      p('M112 168L124 206M188 168L176 206M150 176V206', 'none', S.replace('"3"', '"4"')) + el(150, 94, 88, 88, '#54b6f2') +
      p('M84 40q22-30 58-32q10 14-6 22q8 14-12 20q-6 22-22 14q-20 2-18-24z', '#6cc94f') + p('M170 14q46 10 60 48q-14 16-28 4q-24 2-20-16q-22-8-12-36z', '#6cc94f') + p('M72 104q24-14 44 6q10 18-8 30q-4 18-16 14q-20-22-20-50z', '#6cc94f') + p('M168 92q28-12 54 4q8 34-22 58q-14 4-16-16q-24-16-16-46z', '#6cc94f') +
      el(150, 94, 88, 88, 'none') + el(108, 46, 9, 15, 'rgba(255,255,255,.75)', N + 'transform="rotate(38 108 46)"') +
      T('translate(120 176) scale(.4)', A.frog) + T('translate(144 172) scale(.42)', A.rabbit) + p('M112 206h76l-8 42q-1 6-8 6h-44q-7 0-8-6z', '#d99a52') + p('M108 202h84v13h-84z', '#ffd23f') + p('M120 230h60M136 217l3 35M164 217l-3 35', 'none', S.replace('"3"', '"2.5"')) },
    me: { name: 'Con Và Bạn', sky: '#ffe0ec', hill: '#ffbdd3', front: '#ffa3c1', art: shade() +
      rect(212, 30, 26, 60, 4, '#c98a52') + rect(52, 112, 196, 134, 10, '#fffaf0') + p('M150 14L276 112q4 12-10 12H34q-14 0-10-12z', '#ff6f91') + p('M150 100q-30-18-30-38q2-16 17-16q9 0 13 9q4-9 13-9q15 0 17 16q0 20-30 38z', '#fff') +
      win(62, 'girl') + win(172, 'cat') + p('M134 246v-62q0-18 16-18t16 18v62z', '#5bb8f5') + el(158, 212, 3.5, 3.5, '#ffd23f') },
    play: { name: 'Truyện Và Nhạc', sky: '#eadcff', hill: '#cdb2f5', front: '#b796ec', art: shade(128) +
      rect(36, 60, 228, 172, 8, '#6a4bb0') + el(150, 150, 74, 74, '#ffe9a8', N) + curtain('') + curtain('translate(300 0) scale(-1 1)') +
      p('M24 66V42q0-10 10-10h72q14-26 44-26t44 26h72q10 0 10 10v24q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0q-14 18-28 0z', '#ffd23f') + p('M150 14l6 12l13 2l-9 9l2 13l-12-6l-12 6l2-13l-9-9l13-2z', '#fff') +
      tune(112, 142, '#ff5a5a', .8) + tune(184, 136, '#3fa7f0', .8) + T('translate(128 90) scale(.46)', A.mouse || A.cat) +
      p('M150 168q-24-18-62-8v54q38-10 62 8q24-18 62-8v-54q-38-10-62 8zM150 168v54', '#fff') + p('M100 178q20-3 38 6M100 194q20-3 38 6', 'none', S.replace(K, '#9d86c9')) + T('translate(164 166) scale(.36)', A.apple) + rect(18, 228, 264, 20, 8, '#d99a52') },
  };
  const pic = (z, c = '') => `<svg class="${c}" viewBox="0 0 300 260" style="overflow:visible">${ZONES[z].art}</svg>`;

  // khu vườn: trời, đồi, lối đi dẫn từ Teddy tới từng nơi
  const bloom = ([x, y, f]) => T(`translate(${x} ${y})`, [0, 72, 144, 216, 288].map(a => `<circle cy="-9" r="7" fill="${f}" transform="rotate(${a})"/>`).join('') + '<circle r="5.5" fill="#ff9f2f"/>');
  const tree = (x, y, s) => T(`translate(${x} ${y}) scale(${s})`, p('M-9 0l3-50h12l3 50z', '#a8713f') + p('M-44-52q-18-34 14-48q4-40 36-34q34 0 30 36q26 18 6 46q-20 18-42 6q-26 14-44-6z', '#57b84a') + [[-20, -84], [12, -104], [18, -66]].map(a => el(a[0], a[1], 6, 6, '#ff5a5a')).join(''));
  const road = w => `fill="none" stroke-width="${w}" stroke-linecap="round"`;
  const WAY = 'M640 830Q640 700 640 560M640 640Q470 720 300 716M640 640Q800 720 990 716M640 600C480 590 440 450 210 430M640 600C800 590 840 450 1070 430';
  const GARDEN = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe9ff"/><circle cx="466" cy="172" r="64" fill="#ffe27a" opacity=".4"/><circle cx="466" cy="172" r="46" fill="#ffd95a"/>
<g fill="#fff" opacity=".9"><path d="M394 214q6-34 44-28q16-30 50-10q32-4 32 26q20 2 16 20H392q-10-3 2-8zM796 262q6-34 44-28q16-30 50-10q32-4 32 26q20 2 16 20H794q-10-3 2-8z"/></g>
<path d="M0 380q200-90 460-10t820-40v470H0z" fill="#b4ea98"/><path d="M0 470q330-90 640-10t640-30v370H0z" fill="#97dd7a"/><path d="M0 640q320-60 660-10t620-20v190H0z" fill="#7ccf62"/>
<path d="${WAY}" stroke="#d9b679" ${road(64)}/><path d="${WAY}" stroke="#f6dfae" ${road(52)}/>
${tree(30, 640, 1)}${tree(1256, 620, 1.05)}
${[[400, 560, '#fff'], [60, 690, '#ffb3c6'], [860, 570, '#ffe27a'], [470, 776, '#ffb3c6'], [812, 778, '#fff'], [1222, 740, '#ffe27a'], [930, 520, '#ffb3c6'], [180, 470, '#ffe27a']].map(bloom).join('')}</svg>`;

  const ARROW = (f, d) => `<svg viewBox="0 0 100 100">${T(d < 0 ? 'translate(100 0) scale(-1 1)' : '', p('M14 38h36V16l38 34l-38 34V62H14z', f, S.replace('"3"', '"6"')))}</svg>`;
  const CSS = `
.BH{position:absolute;inset:0;overflow:hidden;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:#2b2140}
.BH button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;color:inherit}
.BH-bg,.BH-bg>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.BH-w{position:absolute;left:0;right:0;top:110px;bottom:0;animation:BH-in .25s ease-out}
.BH-z{position:absolute;padding:0;border:0;background:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:130px;min-height:130px;transition:transform .12s}
.BH-z:active,.BH-z.go{transform:scale(1.07)}
.BH-z svg{flex:1;min-height:0;width:100%}
.BH-z i{flex:none;font-style:normal;font-weight:800;font-size:clamp(19px,3.3vh,27px);line-height:1.15;background:#fffaf0;border:4px solid #2b2140;border-radius:18px;padding:3px 16px 0;margin-top:-2px;white-space:nowrap}
.BH-z.en{left:1.5%;top:5%;width:22%;height:42%}.BH-z.world{left:54.5%;top:0;width:20%;height:41%}.BH-z.me{right:1.5%;top:5%;width:22%;height:42%}
.BH-z.mina{isolation:isolate;left:26%;top:0;width:26%;height:46%}
.BH-z.mina .m{position:absolute;right:-7%;bottom:15%;width:24%;height:34%}.BH-z.mina.on .m svg{animation:BH-n 1s ease-in-out infinite;transform-origin:50% 100%}
.BH-z.mina.on::before{content:"";position:absolute;inset:12% 12% 16%;z-index:-1;border-radius:50%;background:#fff3a8;box-shadow:0 0 40px 40px #fff3a8;animation:BH-glow 1.5s ease-in-out infinite}
.BH-z.mina .w{position:absolute;left:-2%;bottom:17%;display:flex;flex-direction:column;gap:3px;width:58px}
.BH-z.math{left:max(142px,12.5%);top:51%;width:25%;height:47%}.BH-z.play{right:7%;top:51%;width:25%;height:47%}
.BH-z.world svg{animation:BH-fly 5s ease-in-out infinite}
.BH-t{position:relative;border-radius:40px;border:6px solid #2b2140;box-shadow:0 9px 0 rgba(43,33,64,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:4px;min-width:0;min-height:0;transition:transform .1s}
.BH-t:active{transform:translateY(6px)}
.BH-t b{position:absolute;right:-10px;top:-16px;width:58px;height:58px}
.BH-t b svg{width:100%;height:100%;display:block;overflow:visible}
.BH-t.just b{animation:BH-s .9s ease-out .25s backwards}
.BH-now{position:absolute;left:50%;top:47%;bottom:1%;height:auto;aspect-ratio:200/240;transform:translateX(-50%);padding:0;border:0;border-radius:40px;box-shadow:none;background:none;display:block}
.BH-now:active{transform:translateX(-50%) scale(1.05)}
.BH-now>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.BH-now .c{position:absolute;left:18%;top:50%;width:64%;aspect-ratio:1/.9;border-radius:26px;border:5px solid #2b2140;box-shadow:0 0 0 7px #ffd23f;display:flex;align-items:center;justify-content:center}
.BH-now .c svg{width:78%;height:84%;overflow:visible}
.BH-now .g{position:absolute;left:18%;top:50%;width:64%;aspect-ratio:1/.9;border-radius:44px;background:#ffd23f;box-shadow:0 0 0 12px #ffd23f,0 0 34px 34px #fff3a8;animation:BH-glow 1.5s ease-in-out infinite}
.BH-g{position:absolute;left:166px;right:36px;top:14px;bottom:26px;display:grid;grid-template-columns:repeat(var(--c),minmax(0,var(--m)));grid-template-rows:repeat(var(--r),minmax(0,var(--h,1fr)));gap:26px 24px;align-content:center;justify-content:center}
.BH-w.more .BH-g{right:166px}
.BH-g .BH-t{animation:BH-pop .32s ease-out backwards}
.BH-g .BH-t>svg{flex:0 1 var(--a);min-height:0;width:84%;overflow:visible}
.BH-g .BH-t span{font-size:clamp(18px,1.75vw,25px);font-weight:800;line-height:1.1;text-wrap:balance;max-width:calc(100% - 26px);padding-bottom:6px}
.BH-g .BH-t.next>svg{animation:BH-n 1.4s ease-in-out infinite}
.BH-b{position:absolute;padding:0;width:134px;height:134px;border-radius:50%;border:6px solid #2b2140;box-shadow:0 8px 0 rgba(43,33,64,.85);transition:transform .1s}
.BH-b:active{transform:translateY(6px)}
.BH-b svg{width:74%;height:74%;display:block;margin:auto}
.BH-back{left:16px;top:12px;background:#ff9f5a}.BH-more{right:16px;top:50%;margin-top:-75px;background:#ffd23f}
.BH-id{position:absolute;left:8px;top:168px;width:150px;height:min(150px,calc(100% - 168px - 136px));pointer-events:none}
.BH-id svg{width:100%;height:100%}
.BH-d{position:absolute;right:16px;width:134px;top:50%;margin-top:78px;display:flex;justify-content:center;gap:10px;pointer-events:none}
.BH-d u{width:20px;height:20px;border-radius:50%;border:4px solid #2b2140;background:#fffaf0}.BH-d u.on{background:#ffd23f}
@keyframes BH-in{from{opacity:0;transform:scale(.96)}}
@keyframes BH-pop{from{opacity:0;transform:scale(.8)}}
@keyframes BH-fly{50%{transform:translateY(8px)}}
@keyframes BH-n{50%{transform:scale(1.1)}}
@keyframes BH-glow{50%{transform:scale(1.1);opacity:.6}}
@keyframes BH-s{0%{transform:scale(6);opacity:0}70%{transform:scale(.85)}}`;
  const STAR = `<svg viewBox="0 0 100 100">${p('M50 6l14 29l32 4l-24 22l6 32l-28-16l-28 16l6-32L4 39l32-4z', '#ffd23f', S.replace('"3"', '"7"'))}</svg>`;

  // Nhớ trong lúc mở máy: thứ tự bày (để ô không nhảy chỗ) và nơi bé đang đứng (null là khu vườn).
  let order = null, at = null;
  document.addEventListener('bum:kid', () => { order = at = null; });
  const played = i => ((G.state && G.state.keys) || []).includes(i);
  const zoneOf = g => { const z = g.zone || OLD[g.id]; return ZONES[z] ? z : 'play'; };

  function lists() {
    const by = Object.fromEntries(G.BK.games.map(g => [g.id, g])), rank = i => { const n = RANK.indexOf(i); return n < 0 ? RANK.length : n; };
    const ids = Object.keys(by).sort((a, b) => rank(a) - rank(b));
    if (!order) order = [...ids.filter(i => !played(i)), ...ids.filter(played)];   // trò chưa chơi đứng trước
    order = [...order, ...ids.filter(i => !order.includes(i))].filter(i => by[i]);
    const z = {}; for (const k of Object.keys(ZONES)) { const l = order.map(i => by[i]).filter(g => g.zone !== HOUSE && zoneOf(g) === k); if (l.length) z[k] = l; }
    return z;
  }
  // Trò gợi ý: trò chưa chơi của nơi kế tiếp sau nơi vừa chơi; chơi hết rồi thì mỗi ngày một nơi khác
  function today(Z) {
    const zs = Object.keys(Z), all = Object.values(Z).flat(), got = ((G.state && G.state.keys) || []).map(i => all.find(g => g.id === i)).filter(Boolean);
    const from = got.length ? zs.indexOf(zoneOf(got[got.length - 1])) + 1 : 0;
    for (let i = 0; i < zs.length; i++) { const g = Z[zs[(from + i) % zs.length]].find(x => !played(x.id)); if (g) return g; }
    const d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), l = Z[zs[day % zs.length]];
    return l && l.slice().sort((a, b) => (a.id < b.id ? -1 : 1))[Math.floor(day / zs.length) % l.length];
  }

  G.beanHome = (host, o = {}) => {
    const Z = lists(), root = G.el('div', 'BH'), bg = G.el('div', 'BH-bg'); let view = null, gone = false, deaf = 0, just = o.just;
    root.append(G.el('style', null, CSS), bg); host.innerHTML = ''; host.appendChild(root);
    const find = i => { for (const z in Z) { const n = Z[z].findIndex(g => g.id === i); if (n >= 0) return { z, pg: Math.floor(n / PER) }; } return null; };
    const free = () => !gone && performance.now() >= deaf;
    // đang tì tay lên màn thì trình duyệt không báo click cho ngón thứ hai: tự nhận khi ngón đó nhấc lên ngay trên nút
    const tap = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary && b.contains(document.elementFromPoint(e.clientX, e.clientY))) fn(); }; };
    const swap = (cls, back) => { bg.innerHTML = back; if (view) view.remove(); view = G.el('div', 'BH-w' + cls); root.appendChild(view); };
    const play = x => { if (!free()) return; gone = true; at = find(x.id); G.sfx('tap'); window.__shell.runLesson(x.lesson); };
    const go = to => { if (!free()) return; G.sfx('tap'); at = to; just = null; deaf = performance.now() + DEAF_MS; draw(); };
    const button = (cls, html, label, fn) => { const b = G.el('button', cls, html); b.setAttribute('aria-label', label); tap(b, fn); view.appendChild(b); return b; };

    function garden() {
      swap('', GARDEN);
      for (const z in Z) button('BH-z ' + z, pic(z) + `<i>${ZONES[z].name}</i>`, ZONES[z].name, () => go({ z, pg: 0 })).dataset.zone = z;
      if (H) {
        const on = H.ready(), n = H.done(), short = n > 0 && n < H.episodes.length && !on;
        button('BH-z mina' + (on ? ' on' : ''), `${H.icon()}<div class="m">${H.minaSvg()}</div>${short ? `<div class="w">${[1, 0].map(j => H.plank(H.wood() > j)).join('')}</div>` : ''}<i>Nhà Cây</i>`, 'Nhà cây', () => go({ z: HOUSE, pg: 0 })).dataset.zone = HOUSE;
      }
      const x = today(Z); if (!x) return;
      const b = button('BH-t BH-now next', `<div class="g"></div>${G.BK.body('happy')}<div class="c" style="background:${x.color || '#fffaf0'}">${G.BK.svg(x.art)}</div>
<svg viewBox="0 0 200 240">${el(37, 178, 13, 15, '#c98a52')}${el(163, 178, 13, 15, '#c98a52')}</svg>`, x.title, () => play(x));
      b.dataset.id = x.id;
    }
    function zone() {
      const { z, pg } = at, list = Z[z], c = ZONES[z], pages = Math.ceil(list.length / PER), show = list.slice(pg * PER, pg * PER + PER);
      swap(pages > 1 ? ' more' : '', G.BK.meadow(c.sky, c.hill, c.front));
      const g = G.el('div', 'BH-g'), n = pages > 1 ? PER : list.length;     // ít trò thì ô to ra
      g.style.cssText = `--c:${n > 6 ? 4 : n === 4 ? 2 : Math.min(3, n)};--r:${n > 3 ? 2 : 1};--m:${n > 6 ? '1fr' : '340px'};--a:${n > 6 ? 200 : 240}px${n > 3 ? '' : ';--h:380px'}`; view.appendChild(g);
      const next = show.find(x => !played(x.id));                      // chỉ một ô nhún nhảy
      show.forEach((x, i) => {
        const b = G.el('button', 'BH-t' + (x === next ? ' next' : '') + (x.id === just ? ' just' : ''), `${G.BK.svg(x.art)}<span>${x.title}</span>${played(x.id) || x.id === just ? `<b>${STAR}</b>` : ''}`);
        b.style.background = x.color || '#fffaf0'; b.style.animationDelay = i * .03 + 's'; b.dataset.id = x.id; tap(b, () => play(x)); g.appendChild(b);
      });
      button('BH-b BH-back', ARROW('#fffaf0', -1), 'Về khu vườn', () => go(null));
      view.appendChild(G.el('div', 'BH-id', pic(z)));
      if (pages > 1) {
        button('BH-b BH-more', ARROW('#fffaf0', 1), 'Trang khác', () => go({ z, pg: (pg + 1) % pages }));
        view.appendChild(G.el('div', 'BH-d', Array.from({ length: pages }, (_, i) => `<u class="${i === pg ? 'on' : ''}"></u>`).join('')));
      }
    }
    function house() {
      swap(' house', H.back()); view.style.top = '0'; deaf = Math.max(deaf, performance.now() + DEAF_MS);
      H.screen(view, { tap: (b, fn) => tap(b, () => { if (free()) fn(); }), play: i => { const x = G.BK.games.find(g => g.id === i); play(x); at = { z: HOUSE, pg: 0 }; } });
      button('BH-b BH-back', ARROW('#fffaf0', -1), 'Về khu vườn', () => { G.stop(); go(null); }).style.top = '122px';
    }
    function draw() { if (H && at && at.z === HOUSE) house(); else if (at && Z[at.z] && at.pg * PER < Z[at.z].length) zone(); else { at = null; garden(); } }
    if (just && find(just)) at = find(just);
    draw(); if (H && !(at && at.z === HOUSE)) H.call();
  };
})();
