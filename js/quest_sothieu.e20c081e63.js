// ===== Nhiệm vụ "Bi Trốn Trong Hộp" (sothieu) — tìm số còn thiếu: phép tính làm bằng bi thật, một số trốn trong hộp; họ phép tính; dấu bị che =====
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  G.learn.SKILLS['toan.sothieu'] = 'Số còn thiếu trong phép tính';

  // ---------- kho câu: [phần ở ngoài, phần trong hộp]
  const EASY = [[1, 3], [2, 2], [3, 2], [2, 3], [4, 2], [3, 3]], MID = [[4, 3], [5, 2], [5, 3], [6, 2], [6, 3], [5, 4], [6, 4], [7, 2], [7, 3]], BACK = MID.slice(0, 7), TEEN = [[10, 3], [10, 5], [15, 2]];
  const CAN = [[4, 3, 5, 2], [6, 2, 5, 3], [6, 3, 5, 4], [7, 3, 6, 4]], SIGN = [[5, 2], [6, 3], [7, 2]], TWIN = [3, 4, 5], HO = [[4, 3], [5, 3], [6, 3], [6, 2]];

  // ---------- câu đọc
  const P = {
    hide: 'Vài viên trốn vào hộp rồi!', ask: 'Trong hộp có mấy viên?', add: 'Con thả thêm bi vào hộp cho đủ nhé.', out: 'Con lấy bớt bi ra khỏi hộp nhé.',
    tryIt: 'Mình thử số con chọn nhé.', less: 'Vẫn còn thiếu bi.', more: 'Thừa mất bi rồi.', why: 'Con biết vì hai phần gộp lại là cả nhóm.',
    home: 'Ba số này là một nhà.', find: 'Con tìm hết các phép tính đúng nhé.', plus: 'Cộng hai phần thì được cả nhóm.', minus: 'Trừ thì phải bắt đầu từ cả nhóm.',
    some: 'Trong hộp có sẵn vài viên.', first: 'Lúc đầu trong hộp có mấy viên?', join: 'Gộp phần lấy ra với phần còn lại.', room: 'Hộp này thừa chỗ.', tight: 'Hộp này không đủ chỗ.',
    sign: 'Dấu nào đang trốn?', up: 'Bi nhiều lên là thêm vào.', down: 'Bi ít đi là bớt ra.', even: 'Con thả bi cho hai bên bằng nhau nhé.', evenOk: 'Con biết vì hai bên bằng nhau.',
    twin: 'Hai hộp này luôn có số bi bằng nhau.', left: 'Hộp còn nhiều bi quá.', over: 'Con lấy ra nhiều quá rồi.', end: 'Tìm được hết bi trốn rồi! Con giỏi tìm số còn thiếu lắm!',
  };
  const add = (a, b) => `${cap(N[a])} cộng ${N[b]} bằng ${N[a + b]}.`, sub = (t, b) => `${cap(N[t])} trừ ${N[b]} bằng ${N[t - b]}.`, all = t => `Cả nhóm có ${N[t]} viên.`, outside = n => `Ở ngoài có ${N[n]} viên.`;
  const took = n => `Mình lấy ra ${N[n]} viên.`, remain = n => `Còn lại ${N[n]} viên.`, keep = n => `Trong hộp chỉ để lại ${N[n]} viên thôi.`, put = n => `Mình thả thêm ${N[n]} viên.`, pair = (a, b) => `Bên này có ${N[a]} viên và ${N[b]} viên.`, from = (x, z) => `Có ${N[x]} viên, rồi thành ${N[z]} viên.`;

  const CSS = `
.ST{display:flex;flex-direction:column;align-items:center;gap:14px}
.ST-r{display:flex;align-items:flex-end;gap:12px}
.ST-op{font-size:68px;font-weight:900;line-height:72px;width:46px;text-align:center;color:${K}}
.ST-p{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;border-radius:24px}
.ST-n{min-width:84px;height:72px;box-sizing:border-box;padding:0 10px;border-radius:18px;background:#fffaf0;border:5px solid ${K};font-size:54px;line-height:61px;font-weight:900;text-align:center;color:${K}}
.ST-n.q{background:#ffe680;border-style:dashed}
.ST-m{display:block;flex:none;width:36px;height:36px;border-radius:50%;box-sizing:border-box;border:3px solid ${K};transition:transform .55s ease-in,opacity .3s}
.ST-m.b{background:radial-gradient(circle at 32% 28%,#fff 0 12%,#3f9bff 30%)}.ST-m.o{background:radial-gradient(circle at 32% 28%,#fff 0 12%,#ff9a3d 30%)}.ST-m.x{background:#fff;border:3px dashed #8d83a8}.ST-m.r{background:#ff6b7d;outline:3px dashed #d92e48;outline-offset:1px}
.ST-m.in{animation:ST-in .4s ease-out}.ST-m.off{opacity:.15}
@keyframes ST-in{from{transform:translateY(-90px)}}
.ST-d{width:178px;height:158px;box-sizing:border-box;border:5px solid ${K};border-radius:34px;background:#e8f6ff;display:flex;flex-wrap:wrap;gap:5px;align-content:center;justify-content:center;padding:6px}
.ST-d.wide{width:240px}
.ST.sm .ST-d,.ST.sm .ST-bx{width:144px}.ST.sm .ST-r{gap:6px}.ST.sm .ST-op{width:40px}
.ST-bx{position:relative;width:178px;height:158px}
.ST-bx .bd{position:absolute;left:8px;right:8px;top:36px;bottom:0;border:5px solid ${K};border-radius:10px 10px 24px 24px;background:linear-gradient(90deg,#a06bea 42%,#ffd23f 42% 58%,#a06bea 58%);display:flex;flex-wrap:wrap;gap:4px;align-content:center;justify-content:center;box-sizing:border-box;padding:3px;font-size:78px;font-weight:900;color:#fff;-webkit-text-stroke:3px ${K};transition:background .3s}
.ST-bx .ld{position:absolute;left:0;right:0;top:12px;height:32px;border:5px solid ${K};border-radius:12px;background:linear-gradient(90deg,#bb8cf7 42%,#ffe27a 42% 58%,#bb8cf7 58%);box-sizing:border-box;transition:transform .4s;transform-origin:0 100%}
.ST-bx .ST-m{width:31px;height:31px}
.ST-bx.open .ld{transform:translateY(-10px) rotate(-14deg)}
.ST-bx.open .bd{background:#f2e8ff}
.ST-bx.hop{animation:ST-hop .5s}
.ST-bx.over{filter:drop-shadow(0 0 10px #ff9a3d)}
@keyframes ST-hop{40%{transform:translateY(-16px) rotate(3deg)}}
.ST-sk{width:150px;height:158px}
.ST-bar{display:flex;gap:4px;min-height:58px;align-items:center;padding:0 12px;border-radius:29px;visibility:hidden;background:#fffaf0;border:4px solid ${K};box-sizing:border-box}
.ST-bar.on{visibility:visible}.ST-bar .g{margin-left:12px}
.ST-two{display:grid;gap:6px}
.ST-two .ST-bar{min-height:46px;justify-content:flex-start}
.q_sothieu3 .ST-b{min-width:0;width:150px;height:112px;padding:6px;display:flex;align-items:center;justify-content:center;flex-direction:row;gap:6px;font-size:62px;line-height:1}
.ST-b .ST-m{width:58px;height:58px;border-width:4px}
.q_sothieu3 .ST-b.min{background:#ffd9c2}
.q_sothieu3 .Q-item{height:132px;font-size:66px}
.Q-item .s{display:inline-block;width:68px;text-align:center;border-radius:16px;background:#ffe680;border:4px dashed ${K};line-height:72px}
.q_sothieu3 .Q-bin b{font-size:104px;line-height:100px}
.ST-gr{display:grid;grid-template-columns:repeat(3,246px);gap:16px}
.ST-e{height:98px;border-radius:26px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};font-size:50px;font-weight:900;color:${K};white-space:nowrap}
.ST-ar{font-size:80px;align-self:center;color:${K}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffeecb"/>${rep(11, i => `<path d="M${i * 128} 0V640" stroke="#ffe0a6" stroke-width="44"/>`).join('')}<g opacity=".75" stroke="${K}" stroke-width="4"><path d="M24 330h196v16H24zM1092 480h170v16h-170z" fill="#b9793f"/><rect x="44" y="258" width="70" height="72" rx="8" fill="#7ed3c4"/><rect x="38" y="244" width="82" height="20" rx="6" fill="#a5e8dc"/><circle cx="150" cy="310" r="20" fill="#3f9bff"/><circle cx="190" cy="310" r="20" fill="#ff9a3d"/><rect x="1112" y="398" width="82" height="82" rx="8" fill="#ff8fb0"/><rect x="1106" y="384" width="94" height="20" rx="6" fill="#ffc1d4"/><circle cx="1230" cy="460" r="20" fill="#7ed957"/></g><path d="M0 640h1280v160H0z" fill="#8fc7a3"/><path d="M0 632h1280v18H0z" fill="#5f9c77" stroke="${K}" stroke-width="4"/>${rep(8, i => `<ellipse cx="${90 + i * 160}" cy="724" rx="44" ry="15" fill="#a7d9b8"/>`).join('')}</svg>`;

  // ---------- hình: mỗi số trong phép tính đứng ngay dưới món đồ của nó
  const mb = (k, x = '') => `<i class="ST-m ${k} ${x}"></i>`, marbles = (n, k) => rep(n, () => mb(k)).join('');
  const SACK = `<svg class="ST-sk" viewBox="0 0 150 158"><path d="M46 46Q0 84 12 132Q22 154 75 154T138 132Q150 84 104 46z" fill="#7ed957" stroke="${K}" stroke-width="5"/><path d="M46 46L34 14Q75 30 116 14L104 46z" fill="#a9ec8a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M42 47h66" stroke="#e2403a" stroke-width="9" stroke-linecap="round"/><path d="M32 84Q22 108 30 126" stroke="#d6ffc4" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`;
  const part = (fig, n) => { const el = G.el('div', 'ST-p'), num = G.el('div', 'ST-n'); el.append(fig, num); const o = { el, fig, num, n(v) { num.textContent = v; num.classList.toggle('q', v === '?'); } }; o.n(n); return o; };
  const dish = (n, k = 'b') => { const o = part(G.el('div', 'ST-d' + (n > 9 ? ' wide' : ''), marbles(n, k)), n); o.fill = m => { o.fig.innerHTML = marbles(m, k); }; return o; };
  const sack = n => part(G.el('div', '', SACK), n);
  const box = () => {
    const o = part(G.el('div', 'ST-bx', '<div class="bd">?</div><div class="ld"></div>'), '?'), bd = o.fig.firstChild; let was = 0;
    o.open = (n, k = 'o') => { o.fig.classList.add('open'); bd.innerHTML = rep(n, i => mb(k, i >= was ? 'in' : '')).join(''); was = n; };
    o.close = () => { o.fig.classList.remove('open'); bd.textContent = '?'; was = 0; o.n('?'); };
    o.hop = () => { o.fig.classList.remove('hop'); void o.fig.offsetWidth; o.fig.classList.add('hop'); };
    return o;
  };
  // thanh bi: có `rings` chỗ, a bi xanh rồi x bi cam; bi vượt chỗ thì đỏ
  const bar = () => { const el = G.el('div', 'ST-bar'); return { el, off() { el.classList.remove('on'); }, show(rings, a, x) { el.classList.add('on'); el.innerHTML = rep(Math.max(rings, a + x), i => mb(i >= a + x ? 'x' : i >= rings ? 'r' : i < a ? 'b' : 'o', i === 10 ? 'g' : '')).join(''); } }; };
  const scene = (seq, ...under) => { const el = G.el('div', 'ST'), r = G.el('div', 'ST-r'); seq.forEach(x => r.append(typeof x === 'string' ? G.el('div', 'ST-op', x) : x.el)); el.append(r, ...under); return el; };
  const opts = (ok, bad) => [ok, ...[...new Set(bad)].filter(x => x > 0 && x !== ok).slice(0, 2)].map(x => ({ x, ok: x === ok, cls: 'num', html: x }));

  function rounds(c, lv) {
    const fly = async (els, to) => { const t = to.getBoundingClientRect(), z = t.width / to.offsetWidth || 1; els.forEach(e => { const r = e.getBoundingClientRect(); e.style.transform = `translate(${(t.left + t.width / 2 - r.left - r.width / 2) / z}px,${(t.top + t.height / 2 - r.top - r.height / 2) / z}px) scale(.5)`; }); await c.nap(560); els.forEach(e => e.remove()); };

    // bi trốn: a + ? = t, hoặc t − ? = a (minus)
    const tron = ([a, b], minus) => () => {
      const t = a + b, D = dish(lv < 3 ? t : a), B = box(), S = sack(t), L = bar(), sc = minus ? scene([S, '−', B, '=', D], L.el) : scene([D, '+', B, '=', S], L.el); let hid = false;
      const rest = () => { B.close(); lv === 1 ? L.show(t, a, 0) : L.off(); };
      return c.choice({
        key: `${minus ? 'bot' : 'thieu'}-${t}-${a}`, label: minus ? `${t} − ? = ${a}` : `${a} + ? = ${t}`, scene: sc, options: opts(b, any(a > 9 ? [b + 1, b - 1, b + 2] : [b + 1, b - 1, a, b + 2], 4)),
        ask: async () => {
          await c.lit(S.el, all(t));
          if (!hid) { hid = true; if (lv < 3) { await fly([...D.fig.children].slice(a), B.fig); D.n(a); } B.hop(); G.sfx('pop'); rest(); await c.say(P.hide); }
          await c.lit(D.el, outside(a)); await c.lit(B.el, P.ask);
        },
        explain: async o => { await c.say(P.tryIt); B.open(o.x); B.n(o.x); L.show(t, a, o.x); G.sfx('pop'); await c.nap(600); await c.say(o.x < b ? P.less : P.more); rest(); },
        brief: () => c.say(add(a, b)),
        after: async () => { B.open(b); B.n(b); L.show(t, a, b); G.sfx('pop'); await c.nap(500); await c.say([minus ? sub(t, b) : add(a, b), P.why]); },
      });
    };
    // số đầu bị giấu: ? + b = t
    const dauCong = ([a, b]) => () => {
      const t = a + b, D = dish(b, 'o'), B = box(), S = sack(t), L = bar();
      return c.choice({
        key: `dau-cong-${t}-${b}`, label: `? + ${b} = ${t}`, scene: scene([B, '+', D, '=', S], L.el), options: opts(a, [t, one([a + 1, a - 1])]),
        ask: async () => { await c.lit(B.el, P.some); await c.lit(D.el, put(b)); await c.lit(S.el, all(t)); await c.lit(B.el, P.first); },
        explain: async o => { await c.say(P.tryIt); B.open(o.x, 'b'); B.n(o.x); L.show(t, o.x, b); G.sfx('pop'); await c.nap(600); await c.say(o.x < a ? P.less : P.more); B.close(); L.off(); },
        brief: () => c.say(add(a, b)),
        after: async () => { B.open(a, 'b'); B.n(a); L.show(t, a, b); G.sfx('pop'); await c.nap(500); await c.say([add(a, b), P.why]); },
      });
    };
    // số đầu bị giấu: ? − b = a
    const dauTru = ([a, b]) => () => {
      const t = a + b, T = dish(b, 'o'), R = dish(a), B = box(), L = bar();
      return c.choice({
        key: `dau-tru-${b}-${a}`, label: `? − ${b} = ${a}`, scene: scene([B, '−', T, '=', R], L.el), options: opts(t, [a, one([t + 1, t - 1])]),
        ask: async () => { await c.lit(B.el, P.some); await c.lit(T.el, took(b)); await c.lit(R.el, remain(a)); await c.lit(B.el, P.first); },
        explain: async o => { B.n(o.x); L.show(o.x, a, b); G.sfx('pop'); await c.nap(500); await c.say([P.join, o.x < t ? P.tight : P.room]); B.n('?'); L.off(); },
        brief: () => c.say(add(a, b)),
        after: async () => { L.show(t, a, b); B.n(t); G.sfx('pop'); await c.nap(500); await c.say([add(a, b), sub(t, b), P.why]); },
      });
    };
    const btns = (api, B, more, less, plusHtml, minHtml) => {
      const p = G.el('button', 'K3-card ST-b', plusHtml), m = G.el('button', 'K3-card ST-b min', minHtml);
      p.setAttribute('aria-label', 'Thêm một lần'); m.setAttribute('aria-label', 'Bỏ một viên');
      api.drag(p, { targets: () => [].concat(B).map(b => b.fig), drop: t => t && more(), tap: more }); api.on(m, less); api.row.append(m, p);
    };
    // thả bi vào hộp: q = { key, label, seq(B, S), b, check…}
    const drop = o => {
      let n = 0; const B = o.boxes, set = k => { n = Math.max(0, Math.min(8, k)); B.forEach(x => { x.open(n); x.n(n || '?'); }); if (o.live) o.live(n); };
      set(0);
      return c.make({
        key: o.key, label: o.label, build(host, api) { host.append(o.scene); btns(api, B, () => set(n + 1), () => set(n - 1), mb('o'), '−'); },
        ready: () => n > 0, check: () => n === o.b || (n < o.b ? 'less' : 'more'), reset() { set(0); if (o.clear) o.clear(); }, wrong: () => set(o.b - 1),
        async solve(fast) { for (let i = 1; i <= o.b; i++) { set(i); if (!fast) { G.sfx('pop'); await c.nap(450); } } },
        ask: o.ask, explain: async r => { o.proof(n); G.sfx('pop'); await c.nap(700); await c.say(P[r]); }, brief: () => c.say(o.fact), after: async () => { o.proof(n); await c.nap(400); await c.say([].concat(o.fact, o.why)); },
      });
    };
    const tha = ([a, b]) => () => {
      const t = a + b, D = dish(a), B = box(), S = sack(t), L = bar();
      return drop({
        key: `tha-${a}-${t}`, label: `Thả bi: ${a} + ? = ${t}`, b, boxes: [B], scene: scene([D, '+', B, '=', S], L.el), live: n => lv === 1 && L.show(t, a, n), clear: () => lv > 1 && L.off(), proof: n => L.show(t, a, n),
        ask: async () => { await c.lit(S.el, all(t)); await c.lit(D.el, outside(a)); await c.lit(B.el, P.add); }, fact: add(a, b), why: P.why,
      });
    };
    // hai vế bằng nhau: a + b = p + ?
    const can = ([a, b, p, q]) => () => {
      const A = dish(a), A2 = dish(b, 'o'), D = dish(p), B = box(), L = bar(), M = bar(), two = G.el('div', 'ST-two'); two.append(L.el, M.el); const sc = scene([A, '+', A2, '=', D, '+', B], two); sc.classList.add('sm');
      return drop({
        key: `can-${a}-${b}-${p}`, label: `${a} + ${b} = ${p} + ?`, b: q, boxes: [B], scene: sc, clear() { L.off(); M.off(); }, proof(n) { L.show(a + b, a, b); M.show(a + b, p, n); },
        ask: async () => { await c.lit([A.el, A2.el], pair(a, b)); await c.lit(D.el, outside(p)); await c.lit(B.el, P.even); }, fact: [add(a, b), add(p, q)], why: P.evenOk,
      });
    };
    // hai hộp sinh đôi: ? + ? = t, thả một viên thì cả hai hộp cùng thêm một
    const doi = k => () => {
      const t = 2 * k, B = box(), C = box(), S = sack(t), L = bar();
      return drop({
        key: 'doi-' + t, label: `? + ? = ${t} (hai số bằng nhau)`, b: k, boxes: [B, C], scene: scene([B, '+', C, '=', S], L.el), clear: L.off, proof: n => L.show(t, n, n),
        ask: async () => { await c.lit([B.el, C.el], P.twin); await c.lit(S.el, [all(t), P.add]); }, fact: add(k, k), why: P.evenOk,
      });
    };
    // lấy bớt ra: t − ? = a, hộp kín nên phải nghĩ xem lấy mấy viên
    const rut = ([a, b]) => () => {
      const t = a + b, S = box(), D = dish(0, 'o'), R = part(G.el('div', 'ST-d', marbles(a, 'x')), a), L = bar(); let n = 0;
      const set = k => { n = Math.max(0, Math.min(t - 1, k)); D.fill(n); D.n(n || '?'); }, reset = () => { S.close(); S.n(t); L.off(); set(0); };
      const see = async () => { S.open(t - n, 'b'); G.sfx('pop'); await c.nap(700); };
      reset();
      return c.make({
        key: `rut-${t}-${a}`, label: `Lấy bớt: ${t} − ? = ${a}`,
        build(host, api) { host.append(scene([S, '−', D, '=', R], L.el)); btns(api, D, () => { set(n + 1); S.hop(); }, () => set(n - 1), mb('o') + '↑', mb('o') + '↓'); },
        ready: () => n > 0, check: () => n === b || (n < b ? 'left' : 'over'), reset, wrong: () => set(b - 1),
        async solve(fast) { for (let i = 1; i <= b; i++) { set(i); if (!fast) { G.sfx('pop'); await c.nap(450); } } },
        ask: async () => { await c.lit(S.el, all(t)); await c.lit(R.el, keep(a)); await c.lit(D.el, P.out); },
        explain: async r => { await see(); await c.say(P[r]); }, brief: () => c.say(add(a, b)), after: async () => { await see(); L.show(t, a, b); await c.say([sub(t, b), P.why]); },
      });
    };
    // họ phép tính: ba số, tìm hết phép tính đúng
    const ho = ([a, b]) => () => {
      const t = a + b, A = dish(a), B = dish(b, 'o'), S = sack(t), gr = G.el('div', 'ST-gr');
      const good = any([[a, '+', b, t], [b, '+', a, t]], 1).concat([[t, '−', a, b], [t, '−', b, a]]), bad = any([[a, '−', b, t], [t, '+', b, a], [t, '+', a, b], [b, '−', a, t]], 3);
      const T = G.shuffle([...good.map(e => ({ e, ok: true })), ...bad.map(e => ({ e, ok: false }))]).map(x => { x.el = G.el('button', 'ST-e', `${x.e[0]} ${x.e[1]} ${x.e[2]} = ${x.e[3]}`); gr.append(x.el); return x; });
      return c.tap({
        key: `ho-${a}-${b}-${t}`, label: `Họ phép tính ${a}, ${b}, ${t}`, scene: scene([A, ' ', B, ' ', S], gr), targets: T, reshuffle: () => G.shuffle(T).forEach(x => gr.append(x.el)),
        ask: () => c.say([P.home, P.find]),
        explain: async x => { await c.lit(x.el); await (x.e[1] === '+' ? c.lit([A.el, B.el], P.plus) : c.lit(S.el, P.minus)); },
        found: async x => { const m = x.e[1] === '−' && (x.e[2] === a ? A : B); if (m) m.fig.querySelectorAll('.ST-m').forEach(e => e.classList.add('off')); await c.lit(m ? (m === A ? B : A).el : [A.el, B.el], x.e[1] === '+' ? add(x.e[0], x.e[2]) : sub(x.e[0], x.e[2])); if (m) m.fig.querySelectorAll('.ST-m').forEach(e => e.classList.remove('off')); },
        after: () => c.say(P.why),
      });
    };
    // dấu bị che: nhìn bi trước và sau
    const dau = () => {
      const items = G.shuffle(any(SIGN, 3).map((p, i) => [p, i]).flatMap(([[x, y], i]) => i < 1 ? [[x, y, 1], [x, y, 0]] : [[x, y, i % 2]]).map(([x, y, p]) => ({ x, z: p ? x + y : x - y, bin: p, html: `<span>${x} <b class="s">?</b> ${y} = ${p ? x + y : x - y}</span>` }))), X = dish(items[0].x), Z = dish(items[0].z);
      return c.sort({
        keep: true,
        key: 'dau-tron', label: 'Tìm dấu + hay − bị che', scene: scene([X, '→', Z]), items,
        bins: [{ id: 1, html: '<b>+</b>Thêm vào' }, { id: 0, html: '<b>−</b>Bớt ra' }],
        ask: () => c.say(P.sign), show: async it => { X.fill(it.x); X.n(it.x); Z.fill(it.z); Z.n(it.z); await c.lit([X.el, Z.el], from(it.x, it.z)); },
        explain: it => c.lit([X.el, Z.el], [from(it.x, it.z), it.bin ? P.up : P.down]), brief: it => c.say(it.bin ? P.up : P.down),
        placed: async (it, api) => { api.el.style.visibility = ''; api.el.querySelector('.s').textContent = it.bin ? '+' : '−'; await c.say(it.bin ? P.up : P.down); api.el.style.visibility = 'hidden'; },
      });
    };
    if (lv === 1) { const s = any(EASY, 5); return [tha(s[0]), tron(s[1]), tha(s[2]), tron(s[3], true), tron(s[4])]; }
    if (lv === 2) { const h = one(HO), r = one(BACK.filter(x => x + '' !== h + '')), s = any(MID.filter(x => x !== r && x + '' !== h + ''), 4); return [tha(s[0]), tron(s[1]), ho(h), rut(r), tron(s[2], true), tha(s[3])]; }
    const s = any(BACK, 2);
    return [dauCong(s[0]), dau, can(one(CAN)), dauTru(s[1]), doi(one(TWIN)), tron(one(TEEN))];
  }

  const lines = () => { const L = [...EASY, ...MID]; return [...new Set([
    ...Object.values(P), ...[...L, ...TEEN].flatMap(([a, b]) => [add(a, b), all(a + b), outside(a)]), ...L.map(([a, b]) => sub(a + b, b)), ...HO.flatMap(([a, b]) => [add(b, a), sub(a + b, a)]),
    ...BACK.flatMap(([a, b]) => [took(b), remain(a), keep(a), put(b)]), ...CAN.map(q => pair(q[0], q[1])), ...TWIN.map(k => add(k, k)), ...SIGN.flatMap(([x, y]) => [from(x, x + y), from(x, x - y)]),
  ])]; };
  G.Q.add({
    id: 'sothieu', fresh: true, area: 'toan', skill: 'toan.sothieu', trains: ['toan.cong', 'toan.tru', 'so.tach'],
    title: 'Bi Trốn Trong Hộp', icon: '🎁', who: '🐹',
    story: h => `${h} ơi! Chuột nhỏ giấu bi vào hộp rồi quên mất.`,
    goals: ['Mình thả thêm bi cho đủ nhé.', 'Mình tìm số trốn trong phép tính nhé.', 'Thử thách khó đây! Số nào cũng có thể trốn.'],
    end: P.end, css: CSS, bg: BG, rounds, lines,
  });
})();


// ===== Nhiệm vụ "Trạm Tái Chế Siêu Tốc" (taiche) — chọn cửa theo chất liệu, nghiền ra đồ mới, tháo đồ hai phần, dùng lại cho ít rác =====
(function () {
 const { card, pic, EN } = G.K3, K = '#2b2140', RD = 'stroke-linejoin="round" stroke-linecap="round"', S = `stroke="${K}" stroke-width="4" ${RD}`;
 const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
 G.learn.SKILLS['kh.moitruong'] = 'Giữ sạch Trái Đất, tái chế';
 const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${S} ${x}/>`, ln = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${RD}/>`;
 const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
 const at = (a, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r} 50 50)">${a}</g>`;
 const E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${S}/>`, C = (x, y, r, f) => E(x, y, r, r, f);
 const GL = '#c9f1ff', MT = '#b9c3d1';
 // chất liệu: col màu cửa, sign hình mẫu
 const plate = p('M12 16H88V84H12Z', MT) + ln('M24 66L58 28M44 74L76 38', '#f1f6fb', 9) + ln('M21 25V25.100M79 25V25.100M21 75V75.100M79 75V75.100', '#6d7a90', 9);
 const M = {
  giay: { vi: 'giấy', en: 'paper', col: '#6fb4ff', sign: p('M20 8H64L82 26V92H20Z', '#fff') + p('M64 8V26H82Z', '#cfe3ff') + ln('M32 42H70M32 56H70M32 70H58', '#8fb2dd', 5) },
  nhua: { vi: 'nhựa', en: 'plastic', col: '#ffcf3f', sign: p('M20 26h18v14H20zM62 26h18v14H62z', '#ff7a5c') + p('M8 38H92V82H8Z', '#ff5c6c') + ln('M18 50H52', '#ffc2c8', 7) },
  kl: { vi: 'kim loại', en: 'metal', col: '#a9b4c9', sign: plate },
  tt: { vi: 'thuỷ tinh', en: 'glass', col: '#5fdcc8', sign: p('M12 12H88V88H12Z', GL) + ln('M22 56L56 22M30 74L74 30', '#fff', 8) },
  huuco: { en: 'compost', col: '#8ed45a', sign: p('M10 84Q18 60 50 60T90 84Z', '#7a4a2a') + ln('M50 62V34', '#3f9a2f', 6) + p('M50 38Q24 40 20 16Q46 14 50 38Z', '#7ed957') + p('M50 34Q52 10 80 10Q80 34 50 34Z', '#7ed957') },
 };
 const DRY = ['giay', 'nhua', 'kl', 'tt'];
 // ---- đồ cũ: chất liệu, tên Anh, hình 100x100, tên Việt (có thì dùng ở mức 1) ----
 const spoon = f => `<g transform="rotate(35 50 50)">${p('M46 44H54V94Q50 99 46 94Z', f)}${E(50, 26, 17, 23, f)}${ln('M42 18Q44 11 50 10', '#fff', 5)}</g>`;
 const things = o => { for (const k in o) { const [m, en, a, vi] = o[k]; o[k] = { m, en, a, vi }; } return o; };
 const T = things({
  tui: ['giay', 'a paper bag', ln('M36 30V18Q36 6 50 6T64 18V30', K, 5) + p('M20 28H80V94H20Z', '#d9a868') + p('M66 28H80V94H66Z', '#bd8b4c') + ln('M30 46H54M30 58H54', '#a97a3e', 4), 'Túi giấy.'],
  mbg: ['giay', 'a paper plane', p('M4 44L96 12L62 84L42 60Z', '#fff') + p('M42 60L96 12L34 88Z', '#cfe3ff') + ln('M4 44L42 60', K), 'Máy bay giấy.'],
  hop: ['giay', 'a paper box', p('M10 40L50 54V94L10 78Z', '#d9a868') + p('M90 40L50 54V94L90 78Z', '#bd8b4c') + p('M10 40L50 26L90 40L50 54Z', '#8f6533') + p('M10 40L50 54L38 66L0 52Z', '#e9c088') + p('M90 40L50 54L62 66L100 52Z', '#e9c088'), 'Hộp giấy.'],
  chai: ['nhua', 'a plastic bottle', p('M42 14H58V24Q74 30 74 44V88Q74 94 66 94H34Q26 94 26 88V44Q26 30 42 24Z', '#d6f3ff') + p('M40 4H60V15H40Z', '#ff5c6c') + p('M26 48H74V70H26Z', '#3f9cff') + ln('M30 80H70M34 38Q36 32 42 31', '#8cc4e8', 4), 'Chai nhựa.'],
  vit: ['nhua', 'a plastic duck', p('M8 52Q20 60 34 54H62Q94 54 90 68Q84 90 48 90Q12 90 8 52Z', '#ffd23f') + C(66, 34, 23, '#ffd23f') + p('M86 30Q100 32 98 40Q92 46 84 42Z', '#ff8a3d') + C(72, 29, 3, K) + ln('M30 70Q42 82 56 70', '#d99d16', 5), 'Con vịt nhựa.'],
  thian: ['nhua', 'a plastic spoon', spoon('#ff6fae')],
  lon: ['kl', 'a metal can', p('M24 18V84Q50 98 76 84V18Z', MT) + `<path d="M24 34Q50 46 76 34V68Q50 80 24 68Z" fill="#e2403a" ${S}/>${E(50, 18, 26, 10, '#e6ecf3')}${E(50, 18, 6, 1, MT)}` + ln('M34 48V62', '#ff9f9a', 6), 'Lon kim loại.'],
  khoa: ['kl', 'a metal key', `<g transform="rotate(-35 50 50)">${p('M44 42H96V64H86V56H78V66H68V56H44Z', MT)}${C(28, 50, 22, MT)}${C(24, 50, 8, '#fff')}${ln('M50 47H88', '#f1f6fb', 3)}</g>`, 'Chìa khoá kim loại.'],
  thia: ['kl', 'a metal spoon', spoon(MT), 'Thìa kim loại.'],
  lo: ['tt', 'a glass jar', p('M28 12H72V24Q86 30 86 44V82Q86 94 74 94H26Q14 94 14 82V44Q14 30 28 24Z', GL) + E(50, 12, 22, 6, '#eefbff') + ln('M27 44V78M73 42V56', '#fff', 7), 'Lọ thuỷ tinh.'],
  coc: ['tt', 'a glass cup', p('M22 14H78L70 92H30Z', GL) + p('M27 60H73L70 92H30Z', '#8fdcff') + ln('M34 26L38 78M66 26L64 46', '#fff', 6), 'Cốc thuỷ tinh.'],
  chait: ['tt', 'a glass bottle', p('M42 6H58V32Q74 40 74 54V88Q74 94 68 94H32Q26 94 26 88V54Q26 40 42 32Z', '#7fd6a4') + p('M39 4H61V13H39Z', '#a9ecc9') + ln('M37 54V82M62 56V64', '#e2fbec', 6), 'Chai thuỷ tinh.'],
  chuoi: ['huuco', 'a banana skin', p('M44 8H56L60 36Q92 44 94 78Q76 62 62 60Q66 82 50 94Q36 82 40 60Q22 62 6 78Q10 44 40 36Z', '#ffd93d') + p('M43 6H57V18H43Z', '#8a6a2a') + ln('M50 40V78M58 46Q74 50 84 64M42 46Q26 50 16 64', '#c99a12', 4), 'Vỏ chuối.'],
  tao: ['huuco', 'an apple core', ln('M50 18Q50 8 58 4', '#7a4a2a', 6) + p('M22 24Q36 12 50 20Q64 12 78 24Q76 34 64 40Q56 52 64 66Q80 74 74 86Q62 96 50 90Q38 96 26 86Q20 74 36 66Q44 52 36 40Q24 34 22 24Z', '#fff3c9') + ln('M25 23Q37 15 50 23Q63 15 75 23M27 85Q39 93 50 87Q61 93 73 85', '#e2403a', 9) + E(50, 52, 2, 5, '#7a4a2a'), 'Lõi táo.'],
  la: ['huuco', 'a dry leaf', p('M14 88Q4 40 40 20Q64 8 90 10Q94 40 78 62Q56 92 20 82Z', '#d98a3d') + ln('M8 96L74 26M34 68L32 44M34 68H60M52 50L50 30M52 50H74', '#8a4f1c', 4), 'Lá cây khô.'],
 });
 // ---- đồ mới máy làm ra ----
 const flower = em('🌷', 50, 64, 64);
 const heap = p('M6 90Q16 54 50 50Q84 54 94 90Z', '#7a4a2a') + ln('M28 78l5-3M46 66l6 2M62 80l6-2M72 70l3 4M40 82l4 1', '#c08a5a', 5);
 const NEW = things({
  ghe: ['nhua', 'a plastic chair', p('M22 6H78V52H22Z', '#ff5c6c') + p('M34 16H42V42H34ZM58 16H66V42H58Z', '#fff') + p('M22 60L16 94H28L34 60ZM78 60L84 94H72L66 60Z', '#d93a4c') + p('M14 50H86V64H14Z', '#ff7a88')],
  vo: ['giay', 'a paper notebook', p('M18 8H84V92H18Z', '#7ed957') + p('M30 22H72V44H30Z', '#fff') + ln('M37 30H65M37 37H58', '#8fb2dd', 3.5) + p('M80 12H90V88H80Z', '#fff') + ln('M18 8V92', '#3f9a2f', 8)],
  chao: ['kl', 'a metal pan', `<g transform="rotate(-30 50 50)">${p('M66 44H108V56H66Z', '#6d7a90')}${C(38, 50, 36, MT)}<circle cx="38" cy="50" r="26" fill="#e6ecf3" stroke="#8593a9" stroke-width="4"/>${ln('M22 46Q26 34 38 32', '#fff', 6)}</g>`],
  binhhoa: ['tt', 'a glass vase', at(flower, 10, -12, .8) + p('M36 40H64Q58 52 70 62Q80 76 66 94H34Q20 76 30 62Q42 52 36 40Z', GL, 'fill-opacity=".8"') + ln('M34 70Q33 78 38 86', '#fff', 6)],
  phan: ['huuco', 'compost for plants', at(heap, 0, 4, 1) + at(flower, 4, -10, .92)],
 });
 const old = m => Object.keys(T).filter(k => T[k].m === m), oldVi = m => old(m).filter(k => T[k].vi), made = m => one(Object.keys(NEW).filter(k => NEW[k].m === m));
 // ---- đồ hai phần, khung 260x270: [chất liệu, x, y, w, h, khung hình, hình, lệch khi tháo] ----
 const TWO = {
  hopquai: { vi: 'Hộp giấy có quai nhựa.', a: ['giay', 30, 90, 200, 170, '0 0 100 85', p('M6 14H94V80H6Z', '#d9a868') + p('M6 14H94V28H6Z', '#e9c088') + ln('M38 50H62M38 60H62', '#a97a3e', 4), 0, 12], b: ['nhua', 75, 14, 110, 84, '0 0 100 76', ln('M14 70V44Q14 12 50 12T86 44V70', K, 20) + ln('M14 70V44Q14 12 50 12T86 44V70', '#ff5c6c', 12), 0, -22] },
  lonap: { vi: 'Lọ thuỷ tinh có nắp kim loại.', a: ['tt', 45, 74, 170, 190, '8 18 84 80', T.lo.a.replace(/<ellipse[^>]*>/, ''), 0, 14], b: ['kl', 72, 6, 116, 82, '0 0 100 70', p('M6 14H94V62H6Z', MT) + ln('M20 26V50M35 26V50M50 26V50M65 26V50M80 26V50', '#75829a', 4), 0, -18] },
  chaithe: { vi: 'Chai thuỷ tinh có thẻ giấy.', a: ['tt', 45, 0, 170, 266, '22 0 56 98', T.chait.a, -50, 0], b: ['giay', 120, 60, 130, 100, '0 0 100 76', ln('M4 12Q14 4 26 22', '#e2403a', 5) + p('M18 34L34 14H94V70H34L18 52Z', '#fff') + C(33, 42, 4, '#ffd23f') + ln('M50 34H82M50 48H74', '#8fb2dd', 5), 45, 0] },
 };
 // ---- hai cách làm: re dùng lại, bin dùng một lần ----
 const row3 = (k, s = .62) => at(k, -2, 6, s, -8) + at(k, 40, 6, s, 8) + at(k, 19, 38, s);
 const nilon = p('M26 34V8H38V26H62V8H74V34L84 92H16Z', '#e6d9ff') + ln('M34 48L30 78M62 50L68 80', '#b79be8', 5), cloth = ln('M30 40Q30 6 50 6T70 40', K, 12) + ln('M30 40Q30 6 50 6T70 40', '#3f9a2f', 5) + p('M14 38H86L80 94H20Z', '#8ed45a') + p('M50 82Q28 64 38 54Q46 48 50 58Q54 48 62 54Q72 64 50 82Z', '#fff');
 const WAY = {
  nuoc: { re: ['I refill my bottle.', p('M10 4H60V16H54V30H42V16H10Z', MT) + ln('M48 34V44', '#3f9cff', 7) + at(T.chai.a.replace(/<path d="M40 4[^>]*>/, ''), 14, 32, .68)], bin: ['I buy a new bottle every day.', row3(T.chai.a)] },
  tui: { re: ['I use my cloth bag again and again.', cloth], bin: ['I take a new plastic bag every time.', row3(nilon)] },
 };
 const is = m => m === 'huuco' ? 'Cái này là rác hữu cơ.' : `Cái này bằng ${M[m].vi}.`, door = m => `Cửa này nhận ${m === 'huuco' ? 'rác hữu cơ' : M[m].vi}.`;
 const born = { giay: 'Giấy cũ thành đồ giấy mới.', nhua: 'Nhựa cũ thành đồ nhựa mới.', kl: 'Kim loại cũ thành đồ kim loại mới.', tt: 'Thuỷ tinh cũ thành đồ thuỷ tinh mới.', huuco: 'Rác hữu cơ thành phân bón cho cây.' };
 const P = {
  sort: 'Con đưa từng món vào đúng cửa nhé.', made: 'Máy nghiền món này, rồi làm ra món nào?', from: 'Món mới này làm từ món cũ nào?',
  sea: 'Con nhặt hết rác để cứu bạn rùa nhé.', live: 'Bạn này sống ở biển, không phải rác.', clean: 'Biển sạch rồi! Bạn rùa cảm ơn con.',
  find: 'Con tìm hết các món này nhé.',
  glass: 'Cốc thuỷ tinh vỡ rồi! Con làm gì?', sharp: 'Mảnh vỡ sắc lắm. Con gọi người lớn nhé.', two: 'Con tháo ra, bỏ mỗi phần vào đúng cửa nhé.',
  lost: 'Món nào bỏ nhầm cửa?', why: 'Vì sao món này bỏ nhầm cửa?', less: 'Cách nào ít rác hơn?', once: 'Dùng một lần rồi bỏ thì nhiều rác.', again: 'Dùng lại nhiều lần thì ít rác.',
  end: 'Trạm tái chế sạch bong rồi! Trái Đất cảm ơn con!',
 };
 const findE = m => `Find all the ${M[m].en} things.`;
 const B = `border:6px solid ${K};box-sizing:border-box`;
 const CSS = `
.q_taiche3 .K3-card.pic{width:226px;height:214px}
.q_taiche3 .K3-card.pic .K3-p{width:172px;height:172px}
.q_taiche3 .K3-card.Q-bin .K3-p{width:128px;height:128px}
.q_taiche3 .K3-card.Q-bin .Q-got .K3-p{width:28px;height:28px}
.q_taiche3 .Q-item .K3-p{width:156px;height:156px}
.q_taiche3 .Q-item.in{animation:TC-roll .9s ease-out}
@keyframes TC-roll{from{transform:translateX(-330px) scale(.6);opacity:0}30%{opacity:1}to{transform:none}}
.TC-line{position:absolute;inset:0;pointer-events:none}
.TC-line>svg,.TC-m>svg{width:100%;height:100%;overflow:visible}
.TC-m{width:680px;height:380px;margin-right:60px}
.TC-st{animation:TC-belt .5s linear infinite paused}
.run .TC-st,.go .TC-st{animation-play-state:running}
@keyframes TC-belt{to{transform:translateX(40px)}}
.TC-g{transform-box:fill-box;transform-origin:center}
.go .TC-g{animation:TC-spin 1s linear infinite}
@keyframes TC-spin{to{transform:rotate(360deg)}}
.go .TC-bot{animation:TC-shake .18s linear infinite alternate}
@keyframes TC-shake{from{transform:translate(-3px,2px)}to{transform:translate(3px,-2px)}}
.go .TC-in{animation:TC-fall .9s ease-in forwards}
@keyframes TC-fall{45%{transform:translate(172px,-40px)}to{transform:translate(172px,70px) scale(.5);opacity:0}}
.TC-out{animation:K3-swap .6s}
.TC-new{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-110px 0 0 -100px;animation:TC-new 1.5s ease-out forwards}
@keyframes TC-new{0%{transform:scale(.2)}35%,60%{transform:none;opacity:1}100%{transform:translateX(300px);opacity:0}}
.TC-sea{position:relative;width:830px;height:436px;${B};border-radius:40px;background:linear-gradient(#8fe0ff,#2f8fe6)}
.TC-t{position:absolute;width:112px;height:112px;background:none;border:0;padding:4px;animation:TC-bob 2.4s ease-in-out infinite alternate}
.TC-sea .TC-t.found{outline:none;animation:TC-up .8s ease-in forwards}
@keyframes TC-bob{to{transform:translateY(10px)}}
@keyframes TC-up{to{transform:translateY(-160px) scale(.2) rotate(80deg);opacity:0}}
.TC-rua{position:absolute;left:285px;top:142px;width:240px;height:150px}
.TC-rua.joy{animation:TC-swim 1.6s ease-in-out infinite alternate}
@keyframes TC-swim{from{transform:translate(-120px,30px) rotate(-8deg)}to{transform:translate(120px,-30px) rotate(8deg)}}
.TC-box{display:grid;gap:14px;grid-template-columns:repeat(4,136px);padding:16px}
.TC-box.b5{grid-template-columns:repeat(2,136px)}
.TC-i{width:136px;height:136px;border-radius:24px;border:4px solid ${K};background:#fff;padding:8px;box-sizing:border-box}
.TC-row{font-size:80px;display:flex;align-items:center;gap:26px;margin-right:60px}
.TC-sg{flex-direction:column;font-size:32px;padding:10px 18px;gap:0}
.TC-row>.K3-panel>.K3-p{height:150px;width:150px}
.TC-tk{position:relative;width:260px;height:270px;margin-right:90px}
.TC-pt{position:absolute;touch-action:none;cursor:grab;transition:left .5s,top .5s;z-index:3;border-radius:22px}
.TC-pt svg{width:100%;height:100%;overflow:visible;display:block}
.TC-pt.sel{outline:7px solid #ffb800;outline-offset:3px}
.TC-ds{display:flex;gap:18px;margin-right:110px}
.TC-d{width:206px;height:226px;border-radius:30px 30px 14px 14px;${B};display:flex;flex-direction:column;align-items:center;font-size:26px;font-weight:900;padding-top:4px}
.TC-d>.K3-p{width:62px;height:62px}
.TC-d i{flex:1;width:184px;margin:2px 0 6px;border-radius:16px;background:${K};display:flex;align-items:center;justify-content:center;gap:4px}
.TC-d i .K3-p{width:96px;height:96px;background:#fffaf0;border-radius:18px;animation:K3-swap .5s}
.TC-d.over i{background:#6d5a99}
.TC-d .TC-pt{position:static;width:84px!important;height:84px!important;background:#fffaf0;padding:5px;box-sizing:border-box}
`;
 const gear = (x, y, r, f) => `<g transform="translate(${x} ${y})"><g class="TC-g"><circle r="${r + 3}" fill="${K}"/><circle r="${r}" fill="${f}" stroke="${K}" stroke-width="11" stroke-dasharray="${r * .4} ${r * .385}"/><circle r="${r * .7}" fill="${f}"/><circle r="${r * .3}" fill="${K}"/></g></g>`;
 const belt = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="#5b5470" ${S}/><svg x="${x + 14}" y="${y + 6}" width="${w - 28}" height="22"><g class="TC-st">${R(Math.ceil(w / 40) + 1, i => `<path d="M${i * 40 - 40} 22l14-22h12l-14 22z" fill="#ffd23f"/>`)}</g></svg>`;
 const bot = `<g class="TC-bot">${p('M66 -4H174L148 40H92Z', '#ffb03f')}${p('M30 40H210Q222 40 222 52V256Q222 268 210 268H30Q18 268 18 256V52Q18 40 30 40Z', '#4fcabf')}${[86, 154].map(x => C(x, 78, 19, '#fff') + C(x + 3, 80, 6, K)).join('')}${ln('M100 106Q120 124 140 106', K, 5)}<rect x="46" y="134" width="148" height="112" rx="20" fill="#e6fffb" ${S}/>${gear(94, 190, 26, '#ff8a3d')}${gear(148, 190, 20, '#ffd23f')}</g>`;
 const legs = p('M50 266H86V292H50ZM154 266H190V292H154Z', '#2b6f6a');
 const q = (x, y) => `<rect x="${x}" y="${y}" width="112" height="112" rx="24" fill="#fff" fill-opacity=".85" stroke="#8d80ab" stroke-width="5" stroke-dasharray="11 9"/><text x="${x + 56}" y="${y + 84}" font-size="78" font-weight="900" text-anchor="middle" fill="#8d5ad6">?</text>`;
 // máy nghiền: a hình bỏ vào, b hình ra (null = dấu hỏi)
 const mach = (a, b) => G.el('div', 'TC-m', `<svg viewBox="0 -20 640 350"><g transform="translate(160 20)">${p('M216 214H250V244H216Z', '#2fa39a')}${legs}${bot}</g><g class="TC-in">${a ? at(a, 8, 20, 1.2) : q(8, 20)}</g>${belt(384, 262, 250)}<g class="TC-o">${b ? at(b, 446, 116, 1.45) : q(462, 140)}</g></svg>`);
 const run = async (c, box, b) => { box.classList.add('go'); G.sfx('pop'); await c.nap(1300); const o = box.querySelector('.TC-o'); o.innerHTML = `<g class="TC-out">${at(b, 446, 116, 1.45)}</g>`; G.sfx('pop'); await c.nap(700); box.classList.remove('go'); };
 const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><path d="M0 0H1280V800H0Z" fill="#d5f3dc"/><path d="M0 330Q220 210 460 320T900 300T1280 330V800H0Z" fill="#a8e08c"/><path d="M-20 556H1300V820H-20Z" fill="#c9bfe0" stroke="#8d80ab" stroke-width="16"/></svg>`;
 const rua = `<svg viewBox="0 0 160 100"><path d="M44 66Q20 92 34 98Q56 96 62 74ZM96 70Q104 98 122 96Q128 84 110 62Z" fill="#6fc55a" ${S}/><path d="M118 54Q120 30 140 32Q158 36 154 54Q146 68 122 64Z" fill="#8ed45a" ${S}/><circle cx="142" cy="44" r="4.500" fill="${K}"/><path d="M20 62Q24 18 72 18T124 62Q72 82 20 62Z" fill="#c98a3d" ${S}/><path d="M22 60L6 70L24 70Z" fill="#8ed45a" ${S}/></svg>`;
 function rounds(c, lv) {
  const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')], it = k => T[k] || NEW[k], sg = m => card(M[m].sign, M[m].vi || '');
  const readCards = async f => { for (const e of cards()) await c.lit(e, f(e._o)); };
  // băng chuyền chạy vào, dừng chờ bé, đúng cửa thì ra đồ mới
  const sortQ = (ms, n) => () => {
   const line = G.el('div', 'TC-line', `<svg viewBox="0 0 830 440"><g transform="translate(0 78) scale(.86)">${legs}${bot}</g>${belt(6, 318, 700)}${p('M60 352H84V400H60ZM340 352H364V400H340ZM630 352H654V400H630Z', '#8d80ab')}</svg>`), seen = {};
   let intro = true;
   const pool = ms.flatMap(m => some(lv === 1 ? oldVi(m) : old(m), 2));
   return c.sort({
    key: 'cua-' + ms.join('-'), label: 'Bỏ vào đúng cửa: ' + ms.map(m => M[m].vi || 'hữu cơ').join(', '), scene: line,
    bins: ms.map(id => ({ id, html: `<span class="K3-p">${pic(M[id].sign)}</span>${M[id].vi || 'hữu cơ'}` })),
    items: pool.slice(0, n).map(k => ({ k, bin: T[k].m, html: card(T[k].a) })),
    ask: async () => { intro = true; await c.say(P.sort); },
    show: async (o, api) => {
     if (intro) { intro = false; for (const b of [...api.bins[0].parentNode.children]) await c.lit(b, lv === 1 ? door(b._o.id) : EN(M[b._o.id].en)); }
     line.classList.add('run'); await c.nap(500); line.classList.remove('run'); await c.lit(api.el, lv === 1 ? T[o.k].vi : EN(T[o.k].en));
    },
    explain: async (o, bin, api) => { await c.lit(api.el, is(o.bin)); await c.lit(api.bins.find(b => b._o.id === bin.id), door(bin.id)); },
    placed: async o => { const g = G.el('div', 'TC-new', pic(NEW[made(o.bin)].a)); line.appendChild(g); line.classList.add('run', 'go'); await Promise.all([c.nap(1500), c.say(seen[o.bin] ? EN(M[o.bin].en) : born[o.bin])]); seen[o.bin] = 1; line.classList.remove('run', 'go'); g.remove(); },
   });
  };
  // máy nghiền: đồ cũ -> đồ mới cùng chất liệu; back = hỏi ngược
  const machQ = (m, n, back) => () => {
   const src = back ? made(m) : one(lv === 1 ? oldVi(m) : old(m)), pickOf = x => back ? one(old(x)) : made(x), ans = pickOf(m);
   const opts = [ans, ...some(DRY.filter(x => x !== m), n - 1).map(pickOf)], box = back ? mach(null, NEW[src].a) : mach(T[src].a, null);
   return c.choice({
    key: (back ? 'tu-' : 'ra-') + m, label: back ? `${NEW[src].en} làm từ món cũ nào` : `Nghiền ${T[src].en} thành món nào`, scene: box,
    options: opts.map(k => ({ k, ok: k === ans, cls: 'pic', html: card(it(k).a) })),
    ask: async () => { await c.say(back ? P.from : P.made); await c.lit(box.querySelector(back ? '.TC-o' : '.TC-in'), lv === 1 ? T[src].vi : EN(it(src).en)); if (!back) await readCards(o => EN(it(o.k).en)); },
    explain: async (o, el) => { await c.lit(el, is(it(o.k).m)); await c.lit(box.querySelector(back ? '.TC-o' : '.TC-in'), is(m)); },
    after: async () => { if (back) box.querySelector('.TC-in').innerHTML = at(T[ans].a, 8, 20, 1.2); await run(c, box, back ? NEW[src].a : NEW[ans].a); await c.say(born[m]); },
   });
  };
  const seaQ = () => {
   const box = G.el('div', 'TC-sea', `<svg viewBox="0 0 818 424" style="position:absolute;inset:0;width:100%;height:100%">${p('M4 400Q200 360 420 392T814 380V390Q814 420 784 420H34Q4 420 4 400Z', '#ffe0a0')}${ln('M250 390Q236 360 252 336T246 290M268 390Q282 366 268 346', '#3f9a2f', 9)}</svg><div class="TC-rua">${rua}</div>`);
   const at8 = [[24, 14], [220, 8], [420, 12], [620, 16], [20, 160], [30, 296], [350, 300], [560, 290]];
   const T8 = [...[T.chai.a, nilon, T.lon.a, T.thian.a].map(a => [a, 1]), ...['🐠', '🦀', '🐙', '🐟'].map(a => [a, 0])].map(([a, ok]) => { const el = G.el('button', 'TC-t', pic(a)); box.appendChild(el); return { el, ok: !!ok }; });
   const lay = () => G.shuffle(T8.filter(t => !t.got)).forEach((t, i) => { [t.el.style.left, t.el.style.top] = at8[i].map(v => v + 'px'); }); lay();
   return c.tap({
    key: 'bien', label: 'Nhặt rác khỏi biển, không bắt cá', scene: box, targets: T8, reshuffle: lay,
    ask: () => c.say(P.sea), explain: t => c.lit(t.el, P.live), found: () => c.nap(300),
    after: async () => { box.querySelector('.TC-rua').classList.add('joy'); await c.say(P.clean); await c.nap(900); },
   });
  };
  const findQ = m => () => {
   const ks = [...some(old(m), 3), ...some(DRY.filter(x => x !== m).flatMap(old), 5)], box = G.el('div', 'K3-panel TC-box');
   const L = G.shuffle(ks).map(k => { const el = G.el('button', 'TC-i', pic(T[k].a)); box.appendChild(el); return { k, el, ok: T[k].m === m }; });
   return c.tap({
    key: 'find-' + m, label: `Tìm hết đồ bằng ${M[m].vi} (${M[m].en})`, scene: box, targets: L, reshuffle: () => G.shuffle(L).forEach(t => box.appendChild(t.el)),
    ask: () => c.say([P.find, EN(findE(m))]), explain: async t => { await c.lit(t.el, [EN(T[t.k].en), is(T[t.k].m)]); await c.say(EN(findE(m))); }, found: t => c.say(EN(T[t.k].en)), after: () => c.say(EN(M[m].en)),
   });
  };
  const glassQ = () => {
   const shard = p('M8 70L30 40L42 74ZM52 62L70 34L80 66ZM40 92L62 78L74 94ZM82 88L94 70L98 92Z', GL), bin = p('M66 20L72 14L60 62L54 60Z', '#c98a5a') + p('M42 58L70 66L62 92L30 82Z', '#ffd23f');
   const box = G.el('div', 'TC-m', `<svg viewBox="0 0 640 350">${at(shard, 170, 30, 2.6)}${at(p('M20 88L26 40L40 58L52 30L60 62L76 44L78 88Z', GL) + ln('M34 66V80', '#fff', 6), 90, 100, 1.7)}</svg>`);
   const o = [[1, em('👩', 36, 80, 76) + at(bin, 40, 8, .9)], [0, at(shard, 10, 30, .75) + em('✋', 52, 58, 56)], [0, at(shard, 10, 30, .75) + em('👣', 50, 56, 56)]];
   return c.choice({ key: 'vo-coc', label: 'Cốc thuỷ tinh vỡ: gọi người lớn', scene: box, options: o.map(([ok, a]) => ({ ok: !!ok, cls: 'pic', html: card(a) })), ask: () => c.say(P.glass), explain: (o, el) => c.lit(el, P.sharp), after: () => c.say(P.sharp) });
  };
  // đồ hai phần: kéo (hoặc chạm phần rồi chạm cửa)
  const twoQ = (k, nd) => () => {
   const D = TWO[k]; let parts, ds, tk, sel = null;
   const pickP = x => { sel = x; parts.forEach(e => e.classList.toggle('sel', e === x)); };
   const home = (e, off) => { tk.appendChild(e); const d = e._d; e.style.left = d[1] + (off ? d[7] : 0) + 'px'; e.style.top = d[2] + (off ? d[8] : 0) + 'px'; };
   const put = (e, d) => { d.querySelector('i').appendChild(e); pickP(null); }, inD = e => e.closest('.TC-d'), of = m => ds.find(d => d._m === m);
   return c.make({
    key: 'thao-' + k, label: 'Tháo hai phần: ' + D.vi.replace('.', ''),
    build(host, api) {
     tk = G.el('div', 'TC-tk'); const row = G.el('div', 'TC-ds'), ms = [D.a[0], D.b[0]];
     ds = G.shuffle([...ms, ...some(DRY.filter(m => !ms.includes(m)), nd - 2)]).map(m => { const d = G.el('div', 'TC-d', `<span class="K3-p">${pic(M[m].sign)}</span>${M[m].vi}<i></i>`); d.style.background = M[m].col; d._m = m; row.appendChild(d); return api.on(d, () => { if (sel) put(sel, d); }); });
     host.append(tk, row);
     parts = [D.a, D.b].map(d => {
      const e = G.el('div', 'TC-pt', `<svg viewBox="${d[5]}">${d[6]}</svg>`); e._d = d; e.style.width = d[3] + 'px'; e.style.height = d[4] + 'px';
      e.addEventListener('click', v => v.stopPropagation());
      return api.drag(e, { targets: () => ds, drop: t => t ? put(e, t) : inD(e) && home(e, 1), tap: () => { if (inD(e)) { home(e, 1); pickP(null); } else pickP(sel === e ? null : e); } });
     });
     parts.forEach(e => home(e));
    },
    ready: () => parts.every(inD), check: () => parts.find(e => inD(e)._m !== e._d[0]) || true, reset: () => { pickP(null); parts.forEach(e => home(e, 1)); },
    solve: async fast => { for (const e of parts) { if (!fast) await c.lit(e, is(e._d[0])); put(e, of(e._d[0])); if (!fast) { G.sfx('pop'); await c.nap(350); } } }, wrong: () => parts.forEach((e, i) => put(e, of(parts[1 - i]._d[0]))),
    ask: async again => { await c.say(D.vi); if (!again) { parts.forEach(e => home(e, 1)); G.sfx('pop'); await c.nap(500); } await c.say(P.two); },
    explain: async e => { const d = inD(e); await c.lit(e, is(e._d[0])); await c.lit(d, door(d._m)); },
    after: async () => { for (const e of parts) { const g = G.el('div', 'K3-p', pic(NEW[made(e._d[0])].a)), d = inD(e); d.querySelector('i').replaceChildren(g); G.sfx('pop'); await c.say(born[e._d[0]]); } },
   });
  };
  // cửa có một món bỏ nhầm; câu sau hỏi vì sao
  const LOOK = { nhua: [['nhua', 'thian', 'thia'], ['nhua', 'chai', 'chait']], kl: [['kl', 'thia', 'thian']], tt: [['tt', 'chait', 'chai']] };
  const [bm, twin, bad] = one(LOOK[one(Object.keys(LOOK))]), sign = m => { const e = G.el('div', 'K3-panel TC-sg', sg(m)); e.style.background = M[m].col; return e; };
  const lostQ = () => {
   const ks = [bad, twin, ...some(old(bm).filter(k => k !== twin), 4)], box = G.el('div', 'TC-row'), s = sign(bm), g = G.el('div', 'K3-panel TC-box b5'); box.append(s, g);
   const L = G.shuffle(ks).map(k => { const el = G.el('button', 'TC-i', pic(T[k].a)); g.appendChild(el); return { k, el, ok: k === bad }; });
   return c.tap({
    key: `nham-${bm}-${bad}`, label: `Tìm món bỏ nhầm cửa ${M[bm].vi}: ${T[bad].en}`, scene: box, targets: L, reshuffle: () => G.shuffle(L).forEach(t => g.appendChild(t.el)),
    ask: async () => { await c.lit(s, door(bm)); await c.say(P.lost); }, explain: t => c.lit(t.el, [EN(T[t.k].en), is(bm)]), after: () => c.say(EN(T[bad].en)),
   });
  };
  const whyQ = () => {
   const m = T[bad].m, box = G.el('div', 'TC-row'), s = sign(bm), i = G.el('div', 'K3-panel', `<span class="K3-p">${pic(T[bad].a)}</span>`); box.append(i, '❌', s);
   return c.choice({
    key: `visao-${bm}-${bad}`, label: `Vì sao ${T[bad].en} không vào cửa ${M[bm].vi}`, scene: box, options: [m, bm, one(DRY.filter(x => x !== m && x !== bm))].map(x => ({ x, ok: x === m, cls: 'pic', html: card(M[x].sign) })),
    ask: async () => { await c.say(P.why); await readCards(o => is(o.x)); }, explain: async o => { if (o.x === bm) await c.lit(s, door(bm)); await c.lit(i, EN(T[bad].en)); }, after: async () => { await c.lit(i, is(m)); await c.lit(s, door(bm)); },
   });
  };
  const lessQ = k => () => {
   const W = WAY[k];
   return c.choice({
    key: 'itrac-' + k, label: 'Cách ít rác hơn: ' + W.re[0], options: ['re', 'bin'].map(x => ({ x, ok: x === 're', cls: 'pic', html: card(W[x][1]) })),
    ask: async () => { await c.say(P.less); await readCards(o => EN(W[o.x][0])); }, explain: (o, el) => c.lit(el, P.once), after: el => c.lit(el, P.again),
   });
  };
  const D = G.shuffle([...DRY]);
  if (lv === 1) return [sortQ(D.slice(0, 2), 4), machQ(D[2], 2), seaQ, sortQ(['huuco', D[3]], 4), machQ(D[0], 3)];
  if (lv === 2) return [sortQ(D.slice(0, 3), 5), findQ(D[3]), machQ(D[0], 3), glassQ, findQ(D[1]), twoQ(one(['hopquai', 'lonap']), 2)];
  const [a, b] = some(Object.keys(TWO), 2);
  return [twoQ(a, 3), lostQ, whyQ, machQ(D[0], 3, 1), lessQ(one(Object.keys(WAY))), twoQ(b, 3)];
 }
 G.Q.add({
  id: 'taiche', area: 'kh', skill: 'kh.moitruong', trains: ['en.manhmoi'], fresh: true,
  title: 'Trạm Tái Chế Siêu Tốc', icon: '♻️', who: '🤖',
  story: (h, s) => `${h} ơi, ${s} ơi! Giúp robot biến đồ cũ thành đồ mới nhé!`,
  goals: ['Mình tìm đúng cửa cho từng món nhé.', 'Mình nghe tiếng Anh, rồi cho máy chạy nhé.', 'Thử thách khó đây! Có món gồm hai phần đấy.'],
  end: P.end, css: CSS, bg: BG, rounds,
  lines: () => [...Object.values(P), ...Object.values(born), ...Object.keys(M).flatMap(m => [is(m), door(m)]), ...[T, NEW, M, TWO].flatMap(Object.values).flatMap(t => [/\.$/.test(t.vi) && t.vi, t.en && EN(t.en)]).filter(Boolean), ...DRY.map(m => EN(findE(m))), ...Object.values(WAY).flatMap(w => [EN(w.re[0]), EN(w.bin[0])])],
 });
})();


// ===== Nhiệm vụ "Quái Vui Quái Buồn" (tamtrang) — lắp mặt cho khớp câu tiếng Anh, đoán cảm xúc, giúp bạn =====
(function () {
 G.learn.SKILLS['en.camxuc'] = 'Cảm xúc (tiếng Anh)';
 const { EN, pic, card } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-linejoin="round" stroke-linecap="round"`;
 const div = (k, h) => G.el('div', k, h);
 const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
 const emo = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
 const q = (d, f = 'none') => `<path d="${d}" fill="${f}" ${S}/>`;
 const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-14Q13 3 0 11-13 3 0-14z" fill="#4fb4ff" stroke="${K}" stroke-width="3"/>`;
 const two = (f, y = 88) => f(72, y, 1) + f(128, y, -1);

 // mảnh mặt, khung 200 x 200
 const ball = (r, p, dy = 0) => (x, y) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S}/><circle cx="${x}" cy="${y + dy}" r="${p}" fill="${K}"/><circle cx="${x + p * .35}" cy="${y + dy - p * .35}" r="${p * .32}" fill="#fff"/>`;
 const line = (d, w = 9) => `<path d="${d}" fill="none" ${S} stroke-width="${w}"/>`;
 const brow = d => line(d, 14) + `<path d="${d}" fill="none" stroke="#a8622c" stroke-width="7" stroke-linecap="round"/>`;
 const PART = {
  eyes: {
   arc: two(x => line(`M${x - 17} 96q17-28 34 0`)), round: two(ball(17, 9)), wide: two(ball(23, 6)),
   tear: two(ball(17, 9, 5)) + two((x, y, d) => drop(x - d * 7, y + 28, 1.25)),
   slit: two((x, y, d) => `<path d="M${x - d * 20} 76L${x + d * 20} 95Q${x + d * 6} 114 ${x - d * 12} 103 ${x - d * 22} 94 ${x - d * 20} 76z" fill="#fff" ${S}/><circle cx="${x + d * 1}" cy="96" r="6" fill="${K}"/>`),
   sleepy: two((x, y) => ball(17, 8, 9)(x, y) + `<path d="M${x - 18} 94a18 20 0 0 1 36 0z" fill="#b9a4e6" ${S}/>` + line(`M${x - 13} 112q13 8 26 0`, 4)),
  },
  brows: {
   high: brow('M54 56q18-18 36-4M110 52q18-14 36 4'), worry: brow('M52 68L88 50M148 68L112 50'), vee: brow('M50 56L90 77M150 56L110 77'), flat: brow('M52 66H90M110 66H148'),
  },
  mouth: {
   smile: `${q('M64 118Q100 128 136 118 132 160 100 160T64 118z','#8d2440')}<path d="M80 150q20-16 40 0-18 14-40 0z" fill="#ff8ba0"/>`,
   frown: line('M72 150Q100 116 128 150'), wavy: line('M62 138l12-12 13 14 13-14 13 14 13-14 12 12', 7),
   grit: `<rect x="64" y="120" width="72" height="30" rx="10" fill="#fff" ${S}/><path d="M64 135H136M82 120V150M100 120V150M118 120V150" ${S} stroke-width="4"/>`,
   o: `<ellipse cx="100" cy="139" rx="16" ry="21" fill="#8d2440" ${S}/>`,
   yawn: `<ellipse cx="100" cy="140" rx="30" ry="20" fill="#8d2440" ${S}/><path d="M82 153q18-16 36 0-18 10-36 0z" fill="#ff8ba0"/><path d="M86 123h28v7H86z" fill="#fff"/>`,
   lick: line('M68 124Q100 146 132 124', 7) + `<path d="M112 134Q136 124 134 144 124 158 112 134z" fill="#ff8ba0" ${S} stroke-width="4"/>` + drop(74, 148, .9),
   pant: `${q('M74 118H126Q126 140 100 140T74 118z','#8d2440')}<path d="M86 130H114V154a14 14 0 0 1-28 0z" fill="#ff8ba0" ${S} stroke-width="4"/><path d="M100 134V152" stroke="#d9536e" stroke-width="3"/>`,
   calm: line('M82 136H118', 7),
  },
 };
 const F = {     // [mắt, mày, miệng]
  happy: ['arc', 'high', 'smile'], sad: ['tear', 'worry', 'frown'], angry: ['slit', 'vee', 'grit'], scared: ['wide', 'worry', 'wavy'],
  tired: ['sleepy', 'flat', 'yawn'], surprised: ['wide', 'high', 'o'], hungry: ['round', 'high', 'lick'], thirsty: ['round', 'worry', 'pant'], calm: ['round', '', 'calm'],
 }, ALL = Object.keys(F).slice(0, 8), RK = ['eyes', 'brows', 'mouth'];
 const ALSO = { happy: ['wide'], angry: ['frown'], scared: ['grit'], tired: ['worry'] };     // mảnh khác vẫn hợp lý
 const X = {
  scared: drop(38, 62) + drop(166, 66),
  tired: `<g font-weight="900" fill="#5a4bd0" font-family="Arial"><text x="176" y="66" font-size="34">Z</text><text x="192" y="38" font-size="24">Z</text></g>`,
  surprised: `<path d="M172 10V34M172 48v1" stroke="#e2403a" stroke-width="10" stroke-linecap="round"/>`,
  hungry: `<ellipse cx="100" cy="182" rx="44" ry="13" fill="#fff" ${S}/><ellipse cx="100" cy="181" rx="26" ry="6" fill="#dfe7f0"/>${q('M160 152V194M152 150v12q8 8 16 0V150')}${q('M40 160V194M40 160q-12 12 0 18','#dfe7f0')}`,
  thirsty: `<path d="M132 146H172L166 196H138z" fill="#eefaff" fill-opacity=".9" ${S}/>` + drop(34, 62, 1.1) + drop(168, 62, 1.1) + drop(28, 100, .9),
 };
 const face = p => RK.map((k, i) => p[i] ? PART[k][p[i]] : '').join('');
 const TINT = ['#7fd6a0', '#ff9fb8', '#7fc4ff', '#ffc35c', '#c3a4ff', '#ff9d7a'];
 const BODY = ['M100 28C158 28 178 70 176 120 176 172 160 192 100 192S24 172 24 120C22 70 42 28 100 28z', 'M42 44Q60 24 100 28 140 24 158 44 180 90 174 178q-12 16-25 0-12 16-25 2-12 14-24 12-12 2-24-12-13 14-25-2-13 16-25 0Q20 90 42 44z'];
 // quái con: m = { c: màu, g: 'he' | 'she' }, f = cảm xúc | mảng mảnh mặt | null (dấu hỏi)
 const mon = (m, f, at = '') => `<svg viewBox="0 0 200 200" ${at}>${q('M56 42Q34 34 36 8 58 10 74 32M144 42Q166 34 164 8 142 10 126 32','#fff3d0')}<path d="${BODY[m.c % 2]}" fill="${TINT[m.c]}" ${S}/><path d="M42 126q6 5 12 0M146 126q6 5 12 0" stroke="#ff6f8f" stroke-width="7" stroke-linecap="round" opacity=".6"/>${m.g === 'he' ? `${q('M56 38Q60 4 100 4T144 38z','#3f6fe0')}${q('M50 40Q100 24 176 40 150 50 50 44z','#2c50b0')}` : `${q('M100 24L64 6V44zM100 24L136 6V44z','#ff4f8b')}<circle cx="100" cy="25" r="9" fill="#ffd23f" ${S}/>`}${!f ? `<text x="100" y="142" text-anchor="middle" font-size="92" font-weight="900" fill="${K}" opacity=".75">?</text>` : Array.isArray(f) ? face(f) : face(F[f]) + (X[f] || '')}</svg>`;
 const who = (f, g) => ({ c: G.shuffle([0, 1, 2, 3, 4, 5])[0], g: g || one(['he', 'she']), f });
 const crew = fs => { const c = G.shuffle([0, 1, 2, 3, 4, 5]); return fs.map((f, i) => ({ c: c[i], g: i % 2 ? 'she' : 'he', f })); };
 const mc = m => `<span class="K3-p">${mon(m, m.f)}</span>`;

 const TH = {
  hungry: ['food', emo('🍕', 40, 62, 60) + emo('🍌', 72, 92, 46)], thirsty: ['water', `${q('M22 10H78L70 92H30z','#eefaff')}<path d="M26 32H74L68.5 88H31.5z" fill="#4fb4ff"/><path d="M26 32q12-7 24 0t24 0" fill="none" stroke="#fff" stroke-width="5"/>${q('M22 10H78L70 92H30z')}`],
  tired: ['a bed', `<path d="M8 26V88M92 50V88" ${S} stroke-width="8"/><rect x="8" y="56" width="84" height="22" rx="5" fill="#c98a5a" ${S}/><rect x="12" y="40" width="30" height="20" rx="8" fill="#fff" ${S}/>${q('M36 60Q40 42 60 44H84q8 2 8 16v8H36z','#8a7bf0')}`],
  sad: ['a hug', `${q('M8 92Q4 40 32 40T60 92z','#7fc4ff')}${q('M42 92Q42 36 68 36T94 92z','#ff9fb8')}<path d="M22 58q5-7 10 0M66 56q5-7 10 0M24 66q6 6 12 0M62 65q6 6 12 0" fill="none" ${S} stroke-width="4"/><path d="M16 82Q44 94 70 78" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M16 82Q44 94 70 78" fill="none" stroke="#7fc4ff" stroke-width="7" stroke-linecap="round"/><path d="M50 30C30 16 38 2 50 12 62 2 70 16 50 30z" fill="#f0403c" ${S} stroke-width="4"/>`],
 }, NK = Object.keys(TH), thing = k => pic(TH[k][1]);
 const wrongThings = (t, n) => some(NK.filter(k => k !== t && !(t === 'sad' && k === 'hungry') && !(t === 'tired' && k === 'sad')), n);     // thứ cũng an ủi được thì không làm nhiễu

 // hai cảm xúc dễ lẫn thì không đứng cạnh nhau
 const NOT = { sad: ['tired', 'scared', 'thirsty'], scared: ['surprised', 'sad', 'thirsty'], surprised: ['scared', 'happy', 'tired'], happy: ['surprised'], tired: ['sad', 'surprised'], hungry: ['thirsty'], thirsty: ['hungry', 'sad', 'scared'], angry: [] };
 const clash = (a, b) => a === b || NOT[a].includes(b);
 const apart = (t, n, pool = ALL) => { for (;;) { const r = []; some(pool, 9).forEach(d => { if (r.length < n && ![t, ...r].some(x => clash(x, d))) r.push(d); }); if (r.length === n) return r; } };
 const BK = ['happy', 'sad', 'angry', 'scared', 'tired', 'surprised'], mates = (t, n, must) => { for (;;) { const r = apart(t, n, BK); if (!must || r.includes(must)) return must ? [must, ...r.filter(x => x !== must)] : r; } };

  // tranh tình huống
 const floor = (sky, g) => `<rect width="360" height="230" fill="${sky}"/><path d="M0 176H360V230H0z" fill="${g}" ${S}/>`, night = floor('#3a3a78', '#7a68b8') + q('M300 24a24 24 0 1 0 22 36 27 27 0 0 1-22-36z','#ffe89a');
 const clock = (h, x, y) => `<circle cx="${x}" cy="${y}" r="32" fill="#fff" ${S}/><path d="M${x} ${y}V${y - 22}" ${S}/><path d="M${x} ${y}V${y - 14}" ${S} stroke-width="7" transform="rotate(${h * 30} ${x} ${y})"/>`;
 const SIT = [
  { id: 'kem', f: 'sad', no: ['happy', 'scared'], t: 'Kem của bạn rơi mất rồi.', a: floor('#cdeeff', '#8fd67a') + `${q('M198 214Q206 188 236 190 262 178 284 192 312 194 316 214z','#ff9fc4')}${q('M236 194L280 194 258 128z','#e6a55c')}<path d="M243 172l28 14M250 152l18 10M273 172l-28 14" ${S} stroke-width="3"/>` },
  { id: 'qua', f: 'happy', no: ['sad', 'angry', 'scared', 'tired'], t: 'Bạn được tặng một món quà to.', a: floor('#ffe6f0', '#ffc27a') + emo('🎁', 262, 200, 118) },
  { id: 'nhen', f: 'scared', no: ['happy', 'hungry', 'angry'], t: 'Một con nhện to bò tới gần bạn.', a: floor('#d8d0ea', '#a596c8') + q('M266 0V88') + emo('🕷️', 266, 178, 116) },
  { id: 'tho', f: 'surprised', no: ['sad', 'angry'], t: 'Ồ, có con thỏ chui ra từ cái mũ!', a: floor('#e2d6ff', '#b08ae0') + `${q('M218 116H310L302 204H226z','#33303f')}<path d="M220 134H308L306 152H222z" fill="#f0525c"/><ellipse cx="264" cy="116" rx="64" ry="13" fill="#4a4560" ${S}/>` + emo('🐰', 264, 106, 78) + `<path d="M202 118Q264 140 326 118" fill="none" ${S} stroke-width="8"/>` },
  { id: 'khuya', f: 'tired', no: ['happy', 'angry'], t: 'Khuya lắm rồi mà bạn chưa ngủ.', a: night + clock(11, 214, 56) + `<g transform="translate(204 90) scale(1.4)">${TH.tired[1]}</g>` },
  { id: 'trua', f: 'hungry', no: ['happy', 'scared', 'surprised'], t: 'Trưa rồi mà bạn chưa ăn gì.', a: floor('#d8f3e0', '#e6b98a') + clock(0, 268, 52) + `<ellipse cx="268" cy="172" rx="62" ry="24" fill="#fff" ${S}/><ellipse cx="268" cy="170" rx="38" ry="12" fill="#dfe7f0"/>${q('M186 140V204M178 138v16q8 9 16 0V138')}<path d="M346 138V204" ${S} stroke-width="8"/>` },
  { id: 'nang', f: 'thirsty', no: ['happy', 'surprised'], t: 'Trời nắng to mà bình nước cạn khô.', a: floor('#ffcf7a', '#f3dc9a') + emo('☀️', 222, 84, 78) + `<path d="M262 120h52v70q0 16-16 16h-20q-16 0-16-16z" fill="#fff" fill-opacity=".75" ${S}/><rect x="272" y="100" width="32" height="20" rx="4" fill="#3f8fff" ${S}/>` },
 ];
 const sit = (s, m, f) => `<svg viewBox="0 0 360 230">${s.a}${mon(m, f, 'x="6" y="42" width="176" height="176"')}</svg>`;

 const I = f => EN(`I am ${f}.`), He = (g, f) => EN(`${g === 'he' ? 'He' : 'She'} is ${f}.`), Was = (g, f) => EN(`${g === 'he' ? 'He' : 'She'} was ${f}.`), Now = (g, f) => EN(`Now ${g} is ${f}.`), W = f => EN(f), Who = f => EN(`Who is ${f}?`), HOW = EN('How are you?'), NHAP = EN('Who is not happy?'), TY = EN('Thank you!');
 const VI = { happy: 'Bạn này đang vui.', sad: 'Bạn này đang buồn.', angry: 'Bạn này đang tức giận.', scared: 'Bạn này đang sợ.', tired: 'Bạn này đang mệt.', hungry: 'Bạn này đang đói.', thirsty: 'Bạn này đang khát.', surprised: 'Bạn này đang ngạc nhiên.' };
 const TIP = { happy: 'Vui thì miệng cười thật tươi.', sad: 'Buồn thì miệng mếu, có nước mắt.', angry: 'Tức giận thì lông mày chau lại.', scared: 'Sợ thì mắt mở to, miệng run run.', tired: 'Mệt thì mắt lim dim, miệng ngáp.', hungry: 'Đói thì liếm môi, đĩa trống trơn.', thirsty: 'Khát thì thè lưỡi, cốc cạn khô.', surprised: 'Ngạc nhiên thì miệng tròn xoe.' };
 const HELP = { hungry: 'Đói thì cần ăn.', thirsty: 'Khát thì cần uống nước.', tired: 'Mệt thì cần đi ngủ.', sad: 'Buồn thì cần một cái ôm.' };
 const P = {
  hear: 'Con nghe rồi tìm đúng bạn nhé.', again: 'Con nghe lại nhé.', make: 'Con lắp mặt cho khớp câu này nhé.', eyes: 'Mắt này chưa hợp.', brows: 'Lông mày này chưa hợp.', mouth: 'Miệng này chưa hợp.',
  feel: 'Theo con, bạn thấy thế nào?', help: 'Mình nên đưa gì cho bạn?', sort: 'Con nghe rồi đưa đúng thứ bạn cần nhé.', tap: 'Con tìm hết nhé.', noth: 'Mình tìm bạn không vui cơ.',
  was: 'Con sửa mặt cho đúng với bây giờ nhé.', old: 'Đây là lúc trước. Bây giờ bạn khác rồi.', pf: 'Con gắn đúng mặt cho từng bạn nhé.', ph: 'Con đưa đúng thứ cho từng bạn nhé.', one: 'Con nghe lại câu về bạn này nhé.',
  lie: 'Có một bạn nói nhầm. Đó là bạn nào?', yes: 'Bạn này nói đúng rồi.', end: 'Các bạn quái đều vui rồi! Con hiểu bạn bè giỏi lắm!',
 };

 const CSS = `
.q_tamtrang3 .K3-main svg{stroke-width:5}.q_tamtrang3 .K3-card.pic{width:228px;height:224px}.q_tamtrang3 .K3-card.pic .K3-p{width:190px;height:190px}
.TT-m{width:300px;height:300px;background:none;border:0;padding:0;flex:none;position:relative;border-radius:40px;font-family:inherit}.TT-m svg{width:100%;height:100%;overflow:visible;display:block}
.TT-m.big{width:360px;height:360px}.TT-m.over{background:#fff7}.TT-m.dark svg{filter:brightness(0) opacity(.5)}
.TT-jump>svg{animation:TT-jump .5s ease-in-out 4;transform-origin:50% 100%}
@keyframes TT-jump{0%,100%{transform:scale(1.06,.93)}50%{transform:translateY(-30px) scale(.97,1.05)}}
.TT-row{display:flex;gap:24px;align-items:center;justify-content:center}.TT-lab{padding-right:90px}
.TT-tray{display:grid;gap:14px}.TT-pc,.TT-st{width:112px;height:100px;border-radius:24px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};padding:4px;box-sizing:border-box}.TT-tray.two .TT-pc{width:150px;height:130px}.TT-pc svg,.TT-st svg{width:100%;height:100%;display:block}.TT-pc.sel{background:#ffe680;border-color:#ff9d1c}
.TT-st{width:128px;height:128px}.TT-st.gone{visibility:hidden}
.TT-g{position:absolute;right:-18px;bottom:-4px;width:120px;height:120px;border-radius:28px;background:#fffaf0;border:5px solid ${K};box-sizing:border-box;padding:6px}.TT-g:empty{border-style:dashed;background:#fff9}
.TT-sit{width:600px;height:383px;border:7px solid ${K};border-radius:34px;overflow:hidden;box-shadow:0 9px 0 ${K};margin-right:90px}.TT-sit svg{display:block;width:100%;height:100%}
.TT-gr{display:grid;grid-template-columns:repeat(3,204px);gap:18px;margin-right:60px}.TT-gr .TT-m{width:204px;height:204px;background:#fffaf0cc;border:5px solid ${K};padding:8px;box-sizing:border-box}
.q_tamtrang3 .Q-bin>.K3-p{width:146px;height:146px}.q_tamtrang3 .Q-item{height:232px;width:240px}.q_tamtrang3 .Q-item .K3-p{width:200px;height:200px}
`;
 const house = (x, y, w, f, r) => `<path d="M${x} ${y}V${y - w}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}z" fill="${f}" stroke="${K}" stroke-width="5"/><path d="M${x + w * .3} ${y}V${y - w * .4}a${w * .2} ${w * .2} 0 0 1 ${w * .4} 0V${y}z" fill="${r}" stroke="${K}" stroke-width="5"/>`;
 const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe9f5"/><path d="M160 150a34 30 0 0 1 60-22 40 34 0 0 1 74 0 30 26 0 0 1 40 22zM820 110a34 30 0 0 1 60-22 40 34 0 0 1 74 0 30 26 0 0 1 40 22z" fill="#fff" opacity=".8"/><path d="M0 470Q200 330 460 440T900 420 1280 440V800H0z" fill="#b9a4ee"/>${house(60, 520, 130, '#ff9fb8', '#8a5ad0')}${house(1080, 560, 140, '#ffd23f', '#e2603a')}<path d="M0 560Q300 480 640 550T1280 540V800H0z" fill="#8fd9a0"/>${emo('🍄', 90, 750, 70) + emo('🍄', 1180, 750, 80)}</svg>`;

 function rounds(c, lv) {
  const { say, lit } = c;
  const big = (m, f, cls = '') => { const e = div('TT-m ' + cls, mon(m, f)); e.set = (g, jump) => { e.firstChild.outerHTML = mon(m, g); if (jump) c.retrigger(e, 'TT-jump'); }; return e; };
  const row = (...k) => { const r = div('TT-row'); r.append(...k); return r; }, pics = () => [...c.main.querySelectorAll('.K3-card')];

 const hearQ = t => () => {
   const g = one(['he', 'she']), odd = one([0, 1]), cs = G.shuffle([0, 2, 4]), ms = [t, ...apart(t, lv === 1 ? 1 : 2)].map((f, i) => ({ f, g, c: cs[i] + odd })), m = ms[0], s = big(m, null, 'dark'),     // cùng dáng để bóng không lộ đáp án
    q = lv === 1 ? I(t) : He(m.g, t);
   return c.choice({
    key: 'nghe-' + t, label: `Nghe: ${q.slice(4)}`, scene: row(s, div('K3-panel', '💬')), options: ms.map((x, i) => ({ x, ok: !i, cls: 'pic', html: mc(x) })),
    ask: async r => { if (!r) await say(P.hear); if (lv === 1) await say(HOW); await say(q); },
    explain: async (o, el) => { await lit(el, VI[o.x.f]); await say([P.again, q]); },
    brief: () => say(TIP[t]),
    after: async () => { s.classList.remove('dark'); s.set(t, true); await say([q, VI[t]]); },
   });
  };

  // lắp mặt: chạm hoặc kéo mảnh vào quái. from: mặt lúc trước (mức 3)
  const makeQ = (t, from) => () => {
   const rows = lv === 1 ? [0, 2] : [0, 1, 2], m = who(t), alt = mates(t, lv === 1 ? 1 : 2, from), VB = ['44 58 112 74', '44 34 112 56', '52 108 96 60'];
   let cur, el, btn = [];
   const good = (i, k) => F[t][i] === k || (ALSO[t] || []).includes(k), first = () => from ? [...F[from]] : [null, lv === 1 ? F[t][1] : null, null];
   const draw = () => { el.set(cur); btn.forEach(b => b.e.classList.toggle('sel', cur[b.i] === b.k)); }, put = (i, k) => { cur[i] = k; draw(); };
   const line = from ? [Was(m.g, from), Now(m.g, t)] : [He(m.g, t)];
   return c.make({
    key: (from ? `doi-${from}-` : 'lap-') + t, label: from ? `Sửa mặt: ${from} thành ${t}` : `Lắp mặt: ${t}`,
    build(host, api) {
     cur = first(); el = big(m, cur, 'big');
     const tray = div('TT-tray' + (lv === 1 ? ' two' : '')); tray.style.gridTemplateColumns = `repeat(${lv === 1 ? 2 : 3},auto)`;
     rows.forEach(i => G.shuffle([t, ...alt]).forEach(f => { const k = F[f][i], e = G.el('button', 'TT-pc', `<svg viewBox="${VB[i]}">${PART[RK[i]][k]}</svg>`); tray.append(e); btn.push({ e, i, k }); api.drag(e, { targets: () => [el], drop: g => g && put(i, k), tap: () => put(i, k) }); }));
     const r = row(el, tray); r.classList.add('TT-lab'); host.append(r); draw();
    },
    ready: () => cur.every(Boolean),
    check: () => { if (from && cur.every((k, i) => k === F[from][i])) return 'old'; const i = rows.find(j => !good(j, cur[j])); return i === undefined || RK[i]; },
    reset: () => { cur = first(); draw(); }, wrong: () => { rows.forEach(i => { cur[i] = F[alt[0]][i]; }); draw(); },
    solve: async fast => { for (const i of rows) { put(i, F[t][i]); if (!fast) { G.sfx('pop'); await c.nap(700); } } },
    ask: async r => { if (!r) await say(from ? P.was : P.make); await say(line); },
    explain: async r => { const i = RK.indexOf(r); if (i < 0) await say(P.old); else { await lit(btn.filter(b => b.i === i && b.k === cur[i]).map(b => b.e), P[r]); await say(TIP[t]); } await say(line); },
    brief: () => say(TIP[t]),
    after: async () => { el.set(t, true); await say(from ? line[1] : [I(t), VI[t]]); },
   });
  };

  const sitQ = s => () => {
   const m = who(s.f), box = div('TT-sit', sit(s, m, null)), q = He(m.g, s.f);
   return c.choice({
    key: 'tranh-' + s.id, label: `Tranh: ${s.t} (${s.f})`, scene: box, options: [s.f, ...some(s.no, lv === 1 ? 1 : 2)].map((f, i) => ({ f, ok: !i, cls: 'pic', html: mc({ ...m, f }) })),
    ask: async () => { await say([s.t, P.feel]); for (const e of pics()) await lit(e, W(e._o.f)); },
    explain: async (o, el) => { await lit(el, VI[o.f]); await say([s.t, P.feel]); },
    brief: () => say([s.t, TIP[s.f]]),
    after: async () => { box.innerHTML = sit(s, m, s.f); await say([q, VI[s.f]]); },
   });
  };

  const helpQ = t => () => {
   const m = who(t), s = big(m, t);
   return c.choice({
    key: 'giup-' + t, label: `Giúp bạn: ${t}, cần ${TH[t][0]}`, scene: s, options: [t, ...wrongThings(t, lv === 1 ? 1 : 2)].map((k, i) => ({ k, ok: !i, cls: 'pic', html: card(TH[k][1]) })),
    ask: async () => { await say([HOW, I(t), P.help]); },
    explain: async (o, el) => { await lit(el, HELP[o.k]); await lit(s, VI[t]); }, brief: () => say(HELP[t]),
    after: async () => { await say(EN(TH[t][0])); s.set('happy', true); await say([TY, I('happy')]); },
   });
  };
  // nghe từng bạn nói, đưa về đúng thứ cần; mặt thật chỉ hiện khi cần gợi ý
  const sortQ = () => {
   const ks = some(NK, 3), show = (api, m, f) => { api.el.innerHTML = mc({ ...m, f }); };
   return c.sort({
    key: 'dua-do', label: 'Nghe bạn nói, đưa đúng thứ bạn cần', bins: ks.map(k => ({ id: k, html: `<span class="K3-p">${thing(k)}</span>` })),
    items: crew([...ks, one(ks)]).map(m => ({ m, bin: m.f, html: mc({ ...m, f: 'calm' }) })),
    ask: () => say(P.sort), show: it => say(I(it.bin)),
    explain: async (it, b, api) => { await lit(api.bins.find(e => e._o === b), HELP[b.id]); show(api, it.m, it.bin); await lit(api.el, VI[it.bin]); await say(I(it.bin)); },
    brief: (it, b, api) => { show(api, it.m, it.bin); return say(HELP[it.bin]); },
    placed: () => say(TY),
   });
  };

  // tìm hết các bạn: t = cảm xúc, hoặc null = mọi bạn không vui
  const tapQ = t => () => {
   const fs = t ? [t, t, ...(n => [n[0], n[0], n[1], n[1]])(apart(t, 2))] : ['happy', 'happy', 'happy', ...some(['sad', 'angry', 'scared', 'tired'], 3)], q = t ? Who(t) : NHAP;
   const box = div('TT-gr'), T = G.shuffle(crew(fs)).map(m => { const el = G.el('button', 'TT-m', mon(m, m.f)); box.append(el); return { el, m, ok: t ? m.f === t : m.f !== 'happy' }; });
   return c.tap({
    key: 'tim-' + (t || 'khong-vui'), label: q.slice(4), scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(x => box.append(x.el)),
    ask: () => say([q, P.tap]), found: x => { c.retrigger(x.el, 'TT-jump'); return say(I(x.m.f)); },
    explain: async x => { await lit(x.el, VI[x.m.f]); await say(t ? P.again : P.noth); await say(q); }, brief: () => say(t ? TIP[t] : P.noth),
   });
  };

  // hai bạn, hai câu: gắn mặt (face) hoặc đưa đồ
  const pairQ = isF => () => {
   const fs = isF ? (t => [t, ...apart(t, 2, BK)])(one(BK)) : some(NK, 2), [a, b] = fs, left = isF ? [fs[2]] : NK.filter(k => k !== a && k !== b && !(k === 'hungry' && fs.includes('sad')));
   const items = [a, b, one(left)], G2 = ['he', 'she'], want = { he: a, she: b }, ms = crew([a, b]), ask = [He('he', a), He('she', b)]; let at = { he: null, she: null }, els = {}, st;
   const draw = () => { G2.forEach((g, i) => { if (isF) els[g].set(at[g]); else { const s = els[g].querySelector('.TT-g'); s.innerHTML = at[g] ? thing(at[g]) : ''; } }); items.forEach((k, i) => st[i].classList.toggle('gone', at.he === k || at.she === k)); };
   const put = (g, k) => { G2.forEach(x => { if (at[x] === k) at[x] = null; }); at[g] = k; draw(); }, clear = () => { at = { he: null, she: null }; draw(); };
   return c.make({
    key: `${isF ? 'mat' : 'giup'}-${a}-${b}`, label: `Hai bạn: he ${a}, she ${b}`,
    build(host, api) {
     const top = div('TT-row'); top.style.gap = '90px';
     G2.forEach((g, i) => { const e = els[g] = big(ms[i], isF ? null : 'calm'); if (!isF) e.append(div('TT-g')); api.on(e, () => { at[g] = null; draw(); }); top.append(e); });
     st = items.map(k => api.drag(G.el('button', 'TT-st', isF ? `<svg viewBox="38 32 124 138">${face(F[k])}</svg>` : thing(k)), { targets: () => G2.map(g => els[g]), drop: e => e && put(G2.find(g => els[g] === e), k), tap: () => { const g = G2.find(x => !at[x]); if (g) put(g, k); } }));
     host.append(top, row(...G.shuffle([...st]))); draw();
    },
    ready: () => at.he && at.she, check: () => G2.find(g => at[g] !== want[g]) || true, reset: clear, wrong: () => { put('he', b); put('she', a); },
    solve: async fast => { for (const g of G2) { if (!fast) await lit(els[g], ask[G2.indexOf(g)]); put(g, want[g]); if (!fast) await c.nap(500); } },
    ask: async r => { if (!r) await say(isF ? P.pf : P.ph); await lit(els.he, EN('He')); await lit(els.she, EN('She')); await say(ask); },
    explain: async g => { await lit(els[g], P.one); await lit(els[g], ask[G2.indexOf(g)]); await say(isF ? TIP[want[g]] : HELP[want[g]]); },
    brief: () => say(P.again),
    after: async () => { for (const g of G2) { els[g].set(isF ? want[g] : 'happy', true); await say(isF ? He(g, want[g]) : TY); } },
   });
  };

  // ba bạn cùng nói, một bạn nói không khớp với mặt
  const lieQ = t => () => {
   const no = apart(t, 3), said = no[0], ms = crew([t, no[1], no[2]]), told = m => I(m === ms[0] ? said : m.f);
   return c.choice({
    key: 'nham-' + t, label: `Ai nói nhầm? (mặt ${t}, nói ${said})`, options: ms.map((x, i) => ({ x, ok: !i, cls: 'pic', html: mc(x) })), scene: div('K3-big', '🙊'),
    ask: async () => { await say(P.lie); for (const e of pics()) { await lit(e, told(e._o.x)); await c.nap(250); } },
    explain: async (o, el) => { await lit(el, I(o.x.f)); await lit(el, VI[o.x.f]); await say(P.yes); for (const e of pics()) await lit(e, told(e._o.x)); },
    brief: (o, el) => lit(el, P.yes), after: async el => { await lit(el, VI[t]); await say(I(t)); },
   });
  };
  const h = some(ALL, 2), t = one(BK.filter(k => !h.includes(k)));
  if (lv === 1) return [hearQ(h[0]), makeQ(t), sitQ(one(SIT.filter(s => !h.includes(s.f) && s.f !== t))), hearQ(h[1]), helpQ(one(NK))];
  if (lv === 2) return [hearQ(h[0]), makeQ(t), sitQ(one(SIT.filter(s => !h.includes(s.f) && s.f !== t))), sortQ, tapQ(h[1]), helpQ(one(NK))];
  const old = some(BK, 2), now = f => makeQ(apart(f, 1, BK)[0], f);
  return [now(old[0]), lieQ(one(ALL)), pairQ(true), now(old[1]), tapQ(null), pairQ(false)];
 }

 G.Q.add({
  id: 'tamtrang', area: 'en', skill: 'en.camxuc', trains: ['en.hoidap'], fresh: true,
  title: 'Quái Vui Quái Buồn', icon: '👾', who: '👾',
  story: h => `${h} ơi! Các bạn quái muốn kể con nghe tâm trạng của mình.`,
  goals: ['Mình nghe và lắp mặt cho quái nhé.', 'Mình nghe rồi giúp từng bạn quái nhé.', 'Thử thách khó đây! Tâm trạng thay đổi, con nghe thật kỹ nhé.'],
  end: P.end, css: CSS, bg: BG, rounds,
  lines: () => [...Object.values(P), ...Object.values(VI), ...Object.values(TIP), ...Object.values(HELP), ...SIT.map(s => s.t), HOW, NHAP, TY, EN('He'), EN('She'),
   ...ALL.flatMap(f => [I(f), He('he', f), He('she', f), W(f), Who(f)]), ...['he', 'she'].flatMap(g => [...BK.flatMap(f => [Was(g, f), Now(g, f)])]), ...NK.map(k => EN(TH[k][0]))],
 });
})();


// ===== Nhiệm vụ "Hoạ Sĩ Nghe Lời" (tatranh): nghe câu tả rồi dựng tranh, nhìn tranh rồi ghép Ai, Làm gì, Ở đâu; từ tả; tìm chỗ tả sai =====
// Nói và nghe bằng hình: mỗi mảnh câu là một hình, máy đọc hộ hết, bé không cần đọc chữ.
(function () {
  const K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['tv.tatranh'] = 'Tả tranh: ai, làm gì, ở đâu, như thế nào';
  const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toLocaleUpperCase('vi') + s.slice(1);
  const em = (e, x, y, s, cls = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // ---------- tranh, khung 320x200, chân đất y = 186
  const cloud = (x, y) => `<path d="M${x} ${y}q-12-1-10-11t14-8q6-12 18-6t10 12q10 0 9 7t-11 6z" fill="#fff"/>`;
  const PLACE = {
    'ở bãi biển': `<path d="M0 0H320V200H0z" fill="#aee6ff"/><circle cx="286" cy="30" r="17" fill="#ffd23f" ${S}/>${cloud(120, 36)}<path d="M0 78H320V130H0z" fill="#2f9be0"/><path d="M10 96q12-9 24 0t24 0M96 112q12-9 24 0t24 0M236 104q12-9 24 0t24 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M226 82H276L266 96H236z" fill="#ff6b5a" ${S}/><path d="M250 80V44L274 76z" fill="#fff" ${S}/><path d="M0 128q80-12 160 0t160 0V200H0z" fill="#ffe0a0"/><path d="M50 176V84" ${S} stroke-width="6"/><path d="M8 92Q50 26 92 92Q78 84 64 92Q50 84 36 92Q22 84 8 92z" fill="#ff7a8a" ${S}/><path d="M36 92Q38 60 50 58Q62 60 64 92Q50 84 36 92z" fill="#fff" ${S}/>${em('🐚', 284, 188, 24)}`,
    'ở sân chơi': `<path d="M0 0H320V200H0z" fill="#c9efff"/>${cloud(150, 34)}${cloud(262, 46)}<path d="M0 120H320V200H0z" fill="#f2b98a"/><g fill="#fff" ${S}>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${6 + i * 32} 124V88l9-9 9 9v36z"/>`).join('')}</g><path d="M0 104H320" ${S}/><path d="M22 184V70M52 184V70M22 96H52M22 120H52M22 144H52M22 168H52" ${S} stroke-width="6" fill="none"/><path d="M14 70H60V52H14z" fill="#ffd23f" ${S}/><path d="M56 66Q84 90 88 140T116 176L108 188Q74 178 70 140T48 82z" fill="#ff5a5a" ${S}/><path d="M250 186L262 60M312 186L300 60M258 60H304" ${S} stroke-width="6" fill="none"/><path d="M270 62V146M292 62V146" ${S}/><path d="M264 146H298V155H264z" fill="#3f8fff" ${S}/>`,
    'trong bếp': `<path d="M0 0H320V200H0z" fill="#fff0c9"/><path d="M0 40H320M0 80H320M40 0V130M80 0V130M120 0V130M160 0V130M200 0V130M240 0V130M280 0V130" stroke="#f3d99a" stroke-width="3"/><path d="M0 144H320V200H0z" fill="#d79a6a"/><path d="M0 172H320M60 144V172M150 172V200M240 144V172" stroke="#b97b4c" stroke-width="3"/><path d="M8 96H92V166H8z" fill="#e9eef8" ${S}/><path d="M20 118H80V156H20z" fill="#4b5270" ${S}/><path d="M34 150q8-20 16-6q10-16 16 6z" fill="#ff9a3d"/><path d="M26 62H74V94H26z" fill="#ff6b5a" ${S}/><path d="M16 74H26M74 74H84M22 62H78M50 62V54" ${S} stroke-width="5"/><path class="TT-fl" d="M38 46q-7-8 0-15M60 46q-7-8 0-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M232 10H312V136H232z" fill="#9fe0e6" ${S} transform="translate(0 30)"/><path d="M232 82H312M242 56V72M242 94V114" ${S} stroke-width="5"/><path d="M110 40H214" ${S} stroke-width="7"/>${em('🍳', 132, 36, 28)}${em('🫖', 164, 36, 28)}${em('🥣', 196, 36, 28)}`,
    'trong vườn': `<path d="M0 0H320V200H0z" fill="#c9f0ff"/>${cloud(200, 34)}<path d="M0 118q80-22 160 0t160 0V200H0z" fill="#7fce5b"/><path d="M42 184V108H60V184z" fill="#9a6238" ${S}/><path d="M50 120Q-6 122 10 78Q8 34 52 36Q98 30 94 76Q108 118 50 120z" fill="#3fa34d" ${S}/><g fill="#ff4d5e" ${S} stroke-width="2"><circle cx="32" cy="70" r="8"/><circle cx="66" cy="58" r="8"/><circle cx="58" cy="94" r="8"/></g>${em('🌻', 266, 150, 48)}${em('🌷', 300, 176, 40)}${em('🌷', 236, 140, 28)}${em('🥕', 98, 190, 24)}${em('🦋', 238, 72, 24, 'TT-fl')}`,
  };
  const WHO = { 'Thỏ': ['🐰', '#ff8fb8'], 'Mèo': ['🐱', '#5aa9f5'], 'Gấu': ['🐻', '#ffd23f'], 'Ếch': ['🐸', '#ff9a4d'] };
  const DO = { 'đọc sách': '📖', 'ăn dưa': '🍉', 'thổi kèn': '🎺', 'vẽ tranh': '🎨', 'ngủ': '💤' };
  const arm = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffe0c2" stroke-width="7" stroke-linecap="round"/>`;
  const body = (face, col, front) => `<path d="M154 158V182M174 158V182" ${S} stroke-width="11"/><path d="M148 118H180L190 168H138z" fill="${col}" ${S}/>${em(face, 164, 122, 66)}${front}`;
  const ACT = {
    'đọc sách': `<g class="TT-bob">${arm('M146 134L150 154M182 134L178 154')}<path d="M164 142Q146 132 130 138V166Q146 160 164 170Q182 160 198 166V138Q182 132 164 142z" fill="#7a5cff" ${S}/><path d="M164 142V170" ${S}/></g>`,
    'ăn dưa': `<g class="TT-eat">${arm('M146 136L154 150M182 136L176 150')}${em('🍉', 166, 166, 44)}</g>`,
    'thổi kèn': `${arm('M182 136L202 124')}${em('🎺', 210, 126, 46, 'TT-bob')}${em('🎵', 238, 78, 28, 'TT-fl')}${em('🎶', 210, 60, 26, 'TT-fl2')}`,
    'vẽ tranh': `<path d="M212 186L226 92L240 186" fill="none" ${S} stroke-width="5"/><path d="M200 92H254V146H200z" fill="#fff" ${S}/>${em('🌈', 227, 134, 36)}${em('🎨', 128, 162, 34)}<g class="TT-eat">${arm('M182 138L200 124')}<path d="M198 126L212 114" stroke="#ff4d5e" stroke-width="6" stroke-linecap="round"/></g>`,
  };
  const actor = (w, a) => {
    const [f, col] = w ? WHO[w] : ['', '#ddd']; if (!w) return a ? em(DO[a], 164, 160, 60) : '';
    if (a === 'ngủ') return `<path d="M104 178H236V190H104z" fill="#a9643a" ${S}/><path d="M104 160q0-10 12-10h22v28h-34z" fill="#fff" ${S}/><g class="TT-br"><path d="M134 178V158Q136 140 166 142H214Q232 144 232 162V178z" fill="${col}" ${S}/></g><g transform="rotate(-24 132 150)">${em(f, 132, 170, 58)}</g>${em('💤', 176, 122, 40, 'TT-fl')}`;
    return `<g class="TT-hop">${body(f, col, ACT[a] || arm('M146 134L132 152M182 134L196 152'))}</g>`;
  };
  const svg = (o, cls = '') => `<svg class="${cls}" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">${o}</svg>`;
  const NONE = `<path d="M0 0H320V200H0z" fill="#fff"/><path d="M12 12H308V188H12z" fill="none" stroke="#c9bfe0" stroke-width="4" stroke-dasharray="12 12"/>`;
  const view = (w, a, p) => (p ? PLACE[p] : NONE) + actor(w, a);
  const frame = (o, cls = '') => G.el('div', 'TT-f ' + cls, svg(o));

  // ---------- câu tả: hai mươi câu, mỗi bạn làm mỗi việc ở một nơi
  const W = Object.keys(WHO), A = Object.keys(DO), P = Object.keys(PLACE);
  const POOL = W.flatMap((w, i) => A.map((a, j) => ({ w, a, p: P[(i + j) % 4] })));
  const say = t => `${t.w} đang ${t.a} ${t.p}.`;
  const icon = (k, v) => k === 'w' ? `<span class="TT-e">${WHO[v][0]}</span>` : k === 'a' ? `<span class="TT-e">${DO[v]}</span>` : `<span class="TT-e">${svg(PLACE[v])}</span>`;
  const piece = (k, v) => `${icon(k, v)}<span class="TT-w">${v}</span>`, ALL = { w: W, a: A, p: P };
  const HINT = { 'Thỏ': 'Bạn này có tai dài.', 'Mèo': 'Bạn này hay kêu meo meo.', 'Gấu': 'Bạn này thích ăn mật ong.', 'Ếch': 'Bạn này hay kêu ộp ộp.' };

  // ---------- từ tả
  const e1 = (e, s, cls) => `<span class="${cls}" style="font-size:${s}px">${e}</span>`;
  const WORD = { to: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ff9a4d" stroke="#2b2140" stroke-width="6"/></svg>', 'nhỏ': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="10" fill="#ff9a4d" stroke="#2b2140" stroke-width="5"/></svg>', 'tròn': '⭕', 'mềm': '☁️', nhanh: '⚡', 'chậm': '🐌' };
  const TA = [
    ['Con voi', 'to', ['nhỏ', 'mềm'], e1('🐘', 270, 'TT-br') + e1('🐭', 60, '')], ['Con kiến', 'nhỏ', ['to', 'mềm'], e1('🐜', 54, 'TT-bob') + e1('🍉', 230, '')],
    ['Quả bóng', 'tròn', ['nhanh', 'chậm'], e1('🏀', 210, 'TT-bob')], ['Gấu bông', 'mềm', ['nhanh', 'chậm'], e1('🧸', 230, 'TT-sq')],
    ['Xe đua', 'nhanh', ['chậm', 'mềm'], e1('🏎️', 190, 'TT-fast')], ['Con rùa', 'chậm', ['nhanh', 'mềm'], e1('🐢', 180, 'TT-slow')],
  ];
  const taQ = t => `${t[0]} thế nào?`, taA = t => `${t[0]} rất ${t[1]}.`;
  const VOICE = { 'chậm rì rì': '🐌', 'nhanh vun vút': '⚡', 'líu lo': '🎵', 'thình thịch': '🥁', 'lấp lánh': '✨' };
  const HAY = [
    ['Rùa bò', 'chậm rì rì', ['nhanh vun vút', 'líu lo'], e1('🐢', 180, 'TT-slow')], ['Ngựa chạy', 'nhanh vun vút', ['chậm rì rì', 'lấp lánh'], e1('🐎', 190, 'TT-fast')],
    ['Chim hót', 'líu lo', ['thình thịch', 'lấp lánh'], e1('🐦', 180, 'TT-bob') + e1('🎶', 90, 'TT-fl')], ['Voi bước', 'thình thịch', ['líu lo', 'lấp lánh'], e1('🐘', 250, 'TT-st')],
    ['Sao đêm', 'lấp lánh', ['thình thịch', 'chậm rì rì'], e1('⭐', 120, 'TT-tw') + e1('🌟', 160, 'TT-tw2') + e1('⭐', 90, 'TT-tw')],
  ];
  // ---------- vì sao bạn vui, bạn buồn
  const kid = (f, front) => body(f, '#5aa9f5', front), down = arm('M146 134L132 152M182 134L196 152');
  const WHY = [
    ['vui', 'Vì hôm nay là sinh nhật bạn.', '🎂', PLACE['trong bếp'] + kid('😄', arm('M146 134L128 116M182 134L200 116')) + em('🎁', 228, 186, 54) + em('🎁', 110, 186, 38) + em('🎈', 214, 92, 46, 'TT-fl') + em('🎈', 116, 100, 46, 'TT-fl2')],
    ['vui', 'Vì diều của bạn bay cao.', '🌬️', PLACE['ở bãi biển'] + kid('😄', arm('M146 134L132 152M182 134L200 120')) + `<path d="M200 120Q214 92 202 62" fill="none" ${S}/>` + em('🪁', 198, 62, 54, 'TT-bob')],
    ['buồn', 'Vì bạn làm rơi kem.', '🍦', PLACE['ở sân chơi'] + kid('😢', down) + `<path d="M206 162L228 112L246 164z" fill="#e6a45a" ${S}/><path d="M188 186q2-16 18-14q4-18 22-16q20-2 22 16q18-2 18 14z" fill="#ff8fc4" ${S}/>`],
    ['buồn', 'Vì bạn bị ốm.', '🤒', `<path d="M0 0H320V200H0z" fill="#dfe6ff"/><path d="M0 160H320V200H0z" fill="#b99b7a"/><path d="M60 120H262V180H60z" fill="#c98b56" ${S}/><path d="M66 128q0-16 20-16h34v44H66z" fill="#fff" ${S}/><path d="M112 172V136Q114 116 150 118H238Q258 120 258 142V172z" fill="#5aa9f5" ${S}/>${em('😢', 118, 142, 58)}<path d="M268 128H310V180H268z" fill="#fff" ${S}/>${em('💊', 278, 126, 30)}${em('🌡️', 302, 126, 36)}`],
  ];
  const whyQ = m => `Vì sao bạn ${m}?`;
  // ---------- hai tranh khác nhau
  const SPOT = [[['☀️', 'mặt trời'], ['🌙', 'mặt trăng'], 8, 8], [['🎈', 'bóng bay'], ['🪁', 'cái diều'], 268, 14], [['🌳', 'cây xanh'], ['🌵', 'cây xương rồng'], 8, 150], [['🐰', 'Thỏ'], ['🐻', 'Gấu'], 138, 118], [['⚽', 'quả bóng'], ['🍄', 'cây nấm'], 268, 170]];

  const T = {
    build: 'Con dựng tranh giống câu tả nhé.', again: 'Con nghe lại câu tả nhé.', have: 'Con vừa chọn mảnh này.', miss: 'Mảnh này khác câu tả rồi.', who: 'Con đoán xem bạn ấy là ai.',
    join: 'Con ghép câu tả tranh nhé.', w: 'Trước hết là ai?', a: 'Bạn ấy làm gì?', p: 'Bạn ấy ở đâu?', notIn: 'Mảnh này chưa đúng chỗ này.',
    noWord: 'Từ này chưa hợp với hình.', more: 'Thêm từ nào cho câu hay hơn?', wrongQ: 'Có một mảnh tả sai. Con chạm mảnh sai nhé.', right: 'Mảnh này đúng với tranh rồi.', fixed: 'Mình sửa lại câu nhé.',
    diff: 'Con tìm hai chỗ khác nhau ở tranh khung vàng.', same: 'Chỗ này hai tranh giống nhau.', clue: 'Con nhìn kỹ đồ vật trong tranh nhé.', noClue: 'Trong tranh không thấy điều đó.', end: 'Con tả tranh hay quá! Ai nghe cũng thấy tranh hiện ra!',
  };
  const CSS = `
.TT-f{width:460px;height:288px;border:7px solid ${K};border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 9px 0 ${K};position:relative;flex:none}.TT-f>svg{width:100%;height:100%;display:block}
.TT-f.sm{width:416px;height:260px}.TT-f.over{border-color:#ffb800}.TT-f.gold{border-color:#ffb800}.TT-f.half{width:396px;height:300px}
.TT-row{display:flex;gap:24px;align-items:center;justify-content:center}.TT-up{margin-bottom:56px}.TT-kh{margin-bottom:120px}.TT-pal{display:grid;gap:14px;grid-auto-flow:column}
.TT-b{width:108px;height:108px;border-radius:26px;border:5px solid ${K};background:#fffaf0;box-shadow:0 6px 0 ${K};display:flex;align-items:center;justify-content:center;padding:0;touch-action:none}
.TT-b.on{background:#ffe680;outline:6px solid #ffb800}.TT-b.Q-lit{background:#ffb3c1!important}
.TT-e{font-size:66px;line-height:1.1;display:flex;align-items:center;justify-content:center;height:78px}.TT-e svg{width:92px;height:74px;border-radius:14px;border:3px solid ${K};display:block}
.TT-w{font-size:23px;font-weight:900;white-space:nowrap;line-height:1.2;color:${K}}
.K3-root .K3-card.TT-c{width:152px;min-width:0;height:146px;padding:0}.K3-slot i{flex-direction:column}
.TT-sai{display:flex;gap:22px}.TT-sai button{width:184px;height:172px;border-radius:30px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:0}
.TT-o{width:600px;height:360px;border:7px solid ${K};border-radius:34px;background:linear-gradient(#d6f3ff 72%,#a5de7c 72%);display:flex;align-items:flex-end;justify-content:center;gap:24px;overflow:hidden;padding-bottom:34px;line-height:1.1}.TT-o.ng{background:#33336b;align-items:center}.TT-o span{display:inline-block}
.TT-s{position:absolute;font-size:62px;line-height:80px;width:80px;height:80px;text-align:center;background:none;border:0;padding:0}
.TT-voice{font-size:28px;font-weight:900}
.TT-f g,.TT-f text,.TT-f path{transform-box:fill-box;transform-origin:50% 100%}.TT-f g[transform]{transform-box:view-box;transform-origin:0 0}
.TT-hop{animation:TT-hop 1.6s ease-in-out infinite}.TT-bob{animation:TT-bob 1.2s ease-in-out infinite}.TT-eat{animation:TT-eat 1s ease-in-out infinite}.TT-br{animation:TT-br 2s ease-in-out infinite;transform-origin:50% 100%}
.TT-fl{animation:TT-fl 1.8s ease-in-out infinite}.TT-fl2{animation:TT-fl 1.8s .8s ease-in-out infinite}.TT-sq{animation:TT-sq 1.3s ease-in-out infinite;transform-origin:50% 100%}
.TT-fast{animation:TT-go .9s linear infinite}.TT-slow{animation:TT-go 14s linear infinite;animation-delay:-5s}.TT-st{animation:TT-st .9s ease-in infinite}.TT-tw{animation:TT-tw 1s infinite}.TT-tw2{animation:TT-tw 1s .5s infinite}
@keyframes TT-hop{50%{transform:scale(1.02,.98)}}@keyframes TT-bob{50%{transform:translateY(-6px)}}@keyframes TT-eat{50%{transform:translateY(-12px)}}@keyframes TT-br{50%{transform:scale(1.03,1.07)}}
@keyframes TT-fl{50%{transform:translateY(-10px) rotate(8deg);opacity:.75}}@keyframes TT-sq{50%{transform:scale(1.14,.74)}}
@keyframes TT-go{from{transform:translateX(420px)}to{transform:translateX(-420px)}}@keyframes TT-st{50%{transform:translateY(-34px) rotate(-3deg)}}@keyframes TT-tw{50%{transform:scale(.6);opacity:.5}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><path d="M0 0H1280V800H0z" fill="#ffe9d6"/><g opacity=".55"><path d="M60 230q50-70 110-20t90 0" fill="none" stroke="#ff9a8a" stroke-width="22" stroke-linecap="round"/><circle cx="1180" cy="420" r="46" fill="#8fd0ff"/><circle cx="1220" cy="520" r="26" fill="#ffd23f"/><circle cx="90" cy="400" r="34" fill="#a5de7c"/></g><path d="M0 700H1280V800H0z" fill="#e0a877"/><path d="M0 700H1280" stroke="${K}" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')];
    const readAll = async f => { for (const e of cards()) await c.lit(e, f(e._o)); };
    const sla = t => `${t.w}-${t.a}-${t.p}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().replace(/[^a-z]+/g, '-');
    // nghe câu tả, dựng tranh. n: số lựa chọn mỗi cột; fixed: nơi chốn có sẵn; riddle: đoán bạn qua lời tả
    const dung = (t, n, fixed, riddle) => () => {
      const now = {}, ks = fixed ? ['w', 'a'] : ['w', 'a', 'p'], btn = []; let f;
      const show = () => { f.innerHTML = svg(view(now.w, now.a, now.p)); btn.forEach(b => b.el.classList.toggle('on', now[b.k] === b.v)); };
      const clear = () => { for (const k of ['w', 'a', 'p']) delete now[k]; if (fixed) now.p = t.p; show(); };
      const line = riddle ? [HINT[t.w], t.a, t.p] : say(t);
      return c.make({
        key: `${riddle ? 'doan' : 'dung'}-${sla(t)}`, label: `Nghe rồi dựng tranh: ${say(t)}`,
        build(host, api) {
          const r = G.el('div', 'TT-row TT-up'), pal = G.el('div', 'TT-pal'); f = G.el('div', 'TT-f'); pal.style.gridTemplateRows = `repeat(${n},auto)`; r.append(f, pal); host.append(r);
          for (const k of ks) for (const v of G.shuffle([t[k], ...any(ALL[k].filter(x => x !== t[k]), n - 1)])) {
            const b = G.el('button', 'TT-b', icon(k, v)); b.setAttribute('aria-label', v); pal.append(b); btn.push({ k, v, el: b });
            const put = () => { now[k] = v; show(); }; api.drag(b, { targets: () => [f], drop: x => { if (x) put(); }, tap: put });
          }
          clear();
        },
        ready: () => ks.every(k => now[k]), check: () => ks.every(k => now[k] === t[k]) || ks.find(k => now[k] !== t[k]), reset: clear,
        wrong() { Object.assign(now, t); now.w = btn.find(b => b.k === 'w' && b.v !== t.w).v; show(); },
        async solve(fast) { for (const k of ks) { now[k] = t[k]; show(); if (!fast) await c.lit(btn.find(b => b.k === k && b.v === t[k]).el, t[k]); } },
        ask: () => c.say([T.build].concat(line, riddle ? T.who : [])),
        explain: async k => { await c.say(T.have); await c.lit(btn.find(b => b.k === k && b.v === now[k]).el, now[k]); await c.say([T.miss, T.again].concat(line)); },
        brief: () => c.say(say(t)), after: () => c.say(say(t)),
      });
    };
    // nhìn tranh, ghép ba mảnh thành câu; extra: số mảnh thừa
    const ghep = (t, extra) => () => {
      const ks = ['w', 'a', 'p'], more = any(ks, extra).map(k => ({ k, v: one(ALL[k].filter(x => x !== t[k])) }));
      const f = frame(view(t.w, t.a, t.p), 'sm');
      return c.order({
        key: `ghep-${extra}-${sla(t)}`, label: `Ghép câu tả tranh: ${say(t)}`, scene: f, slots: ['', '', ''], slotSize: [152, 124],
        items: [...ks.map((k, pos) => ({ k, v: t[k], pos })), ...more].map(o => ({ ...o, cls: 'TT-c', html: piece(o.k, o.v) })),
        ask: () => c.say([T.join, T.w]), placed: async (o, k) => { await c.say(o.v); if (k < 2) await c.say(T[ks[k + 1]]); },
        explain: (o, pos) => c.say([o.v, o.k === ks[pos] ? T.noClue : T.notIn, T[ks[pos]]]), brief: (o, pos) => c.say(t[ks[pos]]), after: () => c.say(say(t)),
      });
    };
    const pick = (key, label, scene, right, bads, html, word, q, no, end) => () => c.choice({
      key, label, scene, options: [right, ...bads].map((v, i) => ({ v, ok: !i, cls: 'pic', html: html(v) })),
      ask: async () => { await c.say(q); await readAll(o => word(o.v)); }, explain: o => c.say([word(o.v)].concat(no)), brief: () => c.say(end), after: () => c.say(end),
    });
    const box = (h, night) => G.el('div', 'TT-o' + (night ? ' ng' : ''), h);
    const ta = t => () => pick('ta-' + sla({ w: t[0], a: t[1], p: '' }), taQ(t), box(t[3]), t[1], t[2], v => G.K3.card(WORD[v], v), v => v + '.', taQ(t), T.noWord, taA(t))();
    const hay = t => () => pick('hay-' + sla({ w: t[0], a: t[1], p: '' }), `Thêm từ tả: ${t[0]}`, box(t[3], t[0] === 'Sao đêm'), t[1], t[2], v => `<span class="K3-p">${G.K3.pic(VOICE[v])}</span><span class="TT-voice">${v}</span>`, v => v + '.', [t[0] + '.', T.more], T.noWord, `${t[0]} ${t[1]}.`)();
    const vui = i => () => { const t = WHY[i]; return pick('visao-' + i, `${whyQ(t[0])} ${t[1]}`, frame(t[3]), i, any([0, 1, 2, 3].filter(x => x !== i), 2), v => G.K3.card(WHY[v][2]), v => WHY[v][1], whyQ(t[0]), [T.noClue, T.clue], t[1])(); };
    // câu tả có một mảnh sai so với tranh
    const sai = (t, k) => () => {
      const bad = one(ALL[k].filter(x => x !== t[k])), st = G.el('div', 'Q-stack'), row = G.el('div', 'TT-sai');
      const els = ['w', 'a', 'p'].map(x => { const v = x === k ? bad : t[x], el = G.el('button', '', piece(x, v)); row.append(el); return { el, x, v, ok: x === k }; });
      st.style.gap = '34px'; st.append(frame(view(t.w, t.a, t.p)), row);
      return c.tap({
        key: `sai-${k}-${sla(t)}`, label: `Tìm chỗ tả sai (${bad}): ${say(t)}`, scene: st, targets: els,
        ask: async () => { for (const o of els) await c.lit(o.el, o.v); await c.say(T.wrongQ); }, explain: o => c.lit(o.el, [o.v, T.right]),
        after: async () => { const o = els.find(o => o.ok); o.el.innerHTML = piece(k, t[k]); G.sfx('pop'); await c.say([T.fixed, say(t)]); },
      });
    };
    const khac = () => {
      const base = SPOT.map(() => +(Math.random() < .5)), df = any([0, 1, 2, 3, 4], 2), st = G.el('div', 'TT-row TT-kh'), ground = `<path d="M0 0H320V200H0z" fill="#c9efff"/><path d="M0 96q80-18 160 0t160 0V200H0z" fill="#a5de7c"/>`;
      const mk = other => { const f = frame(ground, 'half' + (other ? ' gold' : '')); const spots = SPOT.map((s, i) => { const v = s[other && df.includes(i) ? 1 - base[i] : base[i]], e = G.el(other ? 'button' : 'div', 'TT-s', v[0]); e.style.left = s[2] + (i === 1 || i === 4 ? 24 : 0) + 'px'; e.style.top = s[3] + (s[3] > 100 ? 26 : 0) + 'px'; e.setAttribute('aria-label', v[1]); f.append(e); return { el: e, name: v[1], ok: df.includes(i), i }; }); st.append(f); return spots; };
      const L = mk(false), R = mk(true); st.style.gap = '20px';
      return c.tap({ key: 'khac-' + [...df].sort().join('-'), label: 'Hai tranh khác nhau ở đâu', scene: st, targets: R, ask: () => c.say(T.diff), explain: t => c.lit([L[t.i].el, t.el], [t.name, T.same]), found: async t => { await c.lit(L[t.i].el, L[t.i].name); await c.lit(t.el, t.name); } });
    };
    // các câu trong một lượt khác bạn hoặc khác việc
    const s = any(POOL, 6), d = any(TA, 3);
    if (lv === 1) return [dung(s[0], 2, true), ta(d[0]), ghep(s[1], 0), dung(s[2], 2, true), ta(d[1])];
    if (lv === 2) return [dung(s[0], 3), ghep(s[1], 1), ta(d[0]), dung(s[2], 3), ghep(s[3], 2), ta(d[1])];
    const h = any(HAY, 2);
    return [sai(s[0], one(['w', 'a', 'p'])), hay(h[0]), dung(s[1], 3, false, true), khac, vui(one([0, 1, 2, 3])), Math.random() < .5 ? hay(h[1]) : sai(s[2], one(['a', 'p']))];
  }

  G.Q.add({
    id: 'tatranh', fresh: true, area: 'tv', skill: 'tv.tatranh', trains: ['kn.nghe', 'tv.cau', 'kn.truyen'],
    title: 'Hoạ Sĩ Nghe Lời', icon: '🖼️', who: '🧑‍🎨',
    story: h => `${h} ơi, hoạ sĩ cần người biết nghe và tả tranh!`,
    goals: ['Mình nghe câu rồi dựng tranh nhé.', 'Mình ghép ai, làm gì, ở đâu nhé.', 'Thử thách khó đây! Mình tìm chỗ tả sai nhé.'],
    end: T.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(T), ...POOL.map(say), ...W, ...A, ...P, ...Object.values(HINT), ...Object.keys(WORD).map(v => v + '.'), ...TA.flatMap(t => [taQ(t), taA(t)]), ...Object.keys(VOICE).map(v => v + '.'), ...HAY.flatMap(t => [t[0] + '.', `${t[0]} ${t[1]}.`]), ...WHY.flatMap(t => [t[1], whyQ(t[0])]), ...SPOT.flatMap(x => [x[0][1], x[1][1]])])],
  });
})();

