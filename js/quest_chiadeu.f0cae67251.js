// ===== Nhiệm vụ "Tiệc Bánh Của Quái" (chiadeu) — đưa lần lượt mỗi bạn một cái cho đến hết, gộp nhóm bằng nhau (đếm cách hai, cách năm), còn thừa, sửa bàn chia chưa đều =====
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1), seq = n => Array.from({ length: n }, (_, i) => i);
  G.learn.SKILLS['toan.chiadeu'] = 'Chia đều, gộp các nhóm bằng nhau';

  // ---------- hình: bánh nướng và năm bạn quái
  const cakeG = `<path d="M9 26h30l-5 18H14z" fill="#e08a3c" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M6 27Q4 15 14 14 16 4 25 5q9-1 10 9 9 2 7 13z" fill="#ff9fc4" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="6" r="4.5" fill="#e2403a" stroke="${K}" stroke-width="2.5"/>`;
  const cake = () => { const e = G.el('span', 'CD-b', `<svg viewBox="0 0 48 48">${cakeG}</svg>`); e.addEventListener('click', x => x.stopPropagation()); return e; };
  const BODY = [['#8fd694', '<path d="M24 26L16 4l20 12zM76 26L84 4 64 16z"/>'], ['#9fb8ff', '<circle cx="50" cy="8" r="7"/><path d="M50 14v8"/>'], ['#ffc46b', '<path d="M20 34L6 20l24 0zM80 34l14-14H70z"/>'], ['#d5a6ff', '<circle cx="24" cy="20" r="11"/><circle cx="76" cy="20" r="11"/>'], ['#ff9d8a', '<path d="M34 18L38 2l9 14zM66 18L62 2l-9 14z"/>']];
  const quai = i => { const [f, h] = BODY[i % 5], eye = i % 2 ? `<circle cx="50" cy="42" r="14" fill="#fff"/><circle cx="50" cy="44" r="6" fill="${K}"/>` : `<circle cx="37" cy="42" r="10" fill="#fff"/><circle cx="63" cy="42" r="10" fill="#fff"/><circle cx="38" cy="44" r="4.5" fill="${K}"/><circle cx="62" cy="44" r="4.5" fill="${K}"/>`; return `<svg viewBox="0 0 100 92" class="CD-q"><g fill="${f}" stroke="${K}" stroke-width="4" stroke-linejoin="round">${h}<path d="M12 92V54Q12 16 50 16t38 38v38z"/>${eye}</g><path d="M34 66q16 16 32 0z" fill="#7a2440" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`; };
  const BOXES = `<svg viewBox="0 0 100 40" class="CD-lid"><path d="M8 38L20 8h60l12 30z" fill="#ffd98a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  // khay có n bánh trên thẻ, mỗi hàng năm cái
  const khay = n => `<svg viewBox="0 0 250 ${Math.ceil(n / 5) * 50}">${seq(n).map(i => `<svg x="${i % 5 * 50}" y="${(i / 5 | 0) * 50}" width="48" height="48" viewBox="0 0 48 48">${cakeG}</svg>`).join('')}</svg>`;

  // ---------- kho câu: [số bánh, số bạn] hoặc [số đĩa, mỗi đĩa]
  const S1 = [[4, 2], [6, 2], [6, 3]], M1 = [[8, 2], [9, 3], [8, 4]], G1 = [[3, 2], [4, 2], [5, 2]];
  const S2 = [[12, 3], [8, 4], [12, 4], [10, 5]], M2 = [[12, 3], [12, 4], [15, 3], [15, 5], [16, 4], [20, 5], [20, 4]], G2 = [[2, 5], [3, 5], [4, 5]], G2b = [[6, 2], [7, 2]], R2 = [[7, 2], [7, 3], [10, 3], [9, 4]], T2 = [[9, 2], [8, 3], [10, 4], [15, 4]];
  const DK = [[2, 8, [7, 9]], [2, 10, [9, 11]], [3, 9, [8, 10]], [3, 12, [10, 11]], [4, 8, [9, 10]], [4, 12, [10, 11]]];     // [số bạn, khay đúng, khay sai]
  const HOP = [[10, 2], [8, 2], [12, 2], [10, 5], [15, 5], [20, 5]], TH = [[8, 3], [11, 3], [7, 3], [7, 4], [10, 4], [9, 5], [8, 5]], CH = [[3, 3], [3, 4], [4, 3], [4, 4]];   // CH: [số bạn, mỗi bạn khi đều]

  // ---------- câu đọc
  const P = {
    give: 'Con chạm vào bạn để đưa một cái bánh.', rest: 'Bánh thừa thì để lại trên khay.', left: 'Trên khay vẫn còn bánh để chia.', uneven: 'Có bạn được ít bánh hơn kìa.', turn: 'Mình đưa lần lượt, mỗi bạn một cái.',
    each: 'Mỗi bạn được mấy cái?', try: 'Mình chia thử như con chọn nhé.', more: 'Vẫn còn bánh, mỗi bạn được thêm nữa.', less: 'Hết bánh rồi, có bạn chưa đủ.', know: 'Con biết vì bạn nào cũng bằng nhau.',
    all: 'Có tất cả mấy cái bánh?', two: 'Mình đếm cách hai nhé.', five: 'Mình đếm cách năm nhé.', miss: 'Con đếm thiếu bánh rồi.', extra: 'Con đếm thừa bánh rồi.',
    leftQ: 'Chia đều xong, còn thừa mấy cái?', leftW: 'Bánh trên khay không đủ cho mỗi bạn một cái.',
    bad: 'Bàn nào chia chưa đều?', fair: 'Bàn này đĩa nào cũng bằng nhau.', badA: 'Bàn này có đĩa ít bánh hơn.',
    move: 'Con chuyển một cái bánh để các bạn bằng nhau.', most: 'Bạn này nhiều bánh nhất.', least: 'Bạn này ít bánh nhất.', fixed: 'Bây giờ bạn nào cũng bằng nhau.',
    box: 'Cần mấy hộp?', boxMore: 'Vẫn còn bánh chưa có hộp.', boxLess: 'Có hộp còn trống.',
    add: 'Cần thêm ít nhất mấy cái để chia đều?', short: 'Con đếm các bạn còn thiếu bánh nhé.', end: 'Tiệc vui quá! Bạn quái nào cũng được phần bằng nhau!',
  };
  const have = n => `Có ${N[n]} cái bánh.`, friends = k => `Mình chia đều cho ${N[k]} bạn.`, got = q => `Mỗi bạn được ${N[q]} cái.`, plates = k => `Có ${N[k]} đĩa.`, per = q => `Mỗi đĩa có ${N[q]} cái.`, total = n => `Tất cả là ${N[n]} cái.`, cnt = n => `${cap(N[n])}.`;
  const rem = r => `Còn thừa ${N[r]} cái.`, whichK = k => `Khay nào chia đều được cho ${N[k]} bạn?`, boxQ = q => `Mỗi hộp đựng ${N[q]} cái.`, boxA = n => `Cần ${N[n]} hộp.`, addA = r => `Cần thêm ${N[r]} cái.`;

  const CSS = `
.q_chiadeu3 .K3-card.pic{width:236px;height:216px;font-size:42px}
.q_chiadeu3 .K3-card.pic .K3-p{width:176px;height:124px}
.CD-w{display:flex;flex-direction:column;align-items:center;gap:14px}
.CD-w.wide{margin-right:110px}
.CD-b{display:inline-block;width:var(--c);height:var(--c);flex:none;position:relative;z-index:3}.CD-b svg{width:100%;height:100%;display:block}
.CD-tray{width:560px;min-height:72px;box-sizing:border-box;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;padding:6px 10px;gap:2px;background:#fffaf0;border:6px solid ${K};border-radius:26px;box-shadow:0 7px 0 ${K};--c:50px}
.CD-tray.big{height:128px}.CD-tray .CD-b{cursor:grab}
.CD-row{display:flex;gap:10px;align-items:flex-end}
.CD-g{display:flex;flex-direction:column;align-items:center;position:relative;border-radius:30px;border:0;background:none;padding:0}
.CD-g.over .CD-pl{background:#fff1a8}
.CD-q{width:104px;height:92px;display:block;margin-bottom:-8px}.CD-lid{width:86%;display:block;margin-bottom:-4px}
.CD-pl{box-sizing:border-box;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;background:#fff;border:5px solid ${K};border-radius:30px;padding:4px;position:relative}
.CD-pl .CD-b{pointer-events:none}
.CD-n{position:absolute;left:50%;bottom:-22px;transform:translateX(-50%);z-index:6;min-width:58px;height:54px;border-radius:27px;background:#ffd23f;border:4px solid ${K};font-size:36px;font-weight:900;line-height:46px;text-align:center}
.CD-g.vui{animation:CD-vui .5s 2}@keyframes CD-vui{50%{transform:translateY(-14px)}}
.K3-card.CD-u{min-width:0;width:130px;height:112px;font-size:60px}
.CD-ts{display:flex;gap:22px}
.CD-t{width:226px;height:330px;border-radius:34px;background:#d99a5e;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:grid;grid-template-columns:92px 92px;gap:14px 10px;place-content:center;padding:0;--c:36px}
.CD-t .CD-pl{width:92px;height:126px;border-radius:26px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d6f1ff"/><path d="M0 40Q320 150 640 40T1280 40" fill="none" stroke="${K}" stroke-width="4"/>${seq(16).map(i => { const x = 20 + i * 80, y = 40 + 54 * Math.sin((x % 640) / 640 * Math.PI) * (x < 640 ? 1 : -.7); return `<path d="M${x} ${y}h44l-22 40z" fill="${['#ff9fb5', '#ffd23f', '#8fd694', '#9fb8ff'][i % 4]}" stroke="${K}" stroke-width="3"/>`; }).join('')}<g opacity=".7" stroke="${K}" stroke-width="3"><ellipse cx="110" cy="290" rx="36" ry="44" fill="#ff9fb5"/><path d="M110 334v110M1180 480v90" fill="none"/><ellipse cx="1180" cy="430" rx="38" ry="48" fill="#ffd23f"/></g><path d="M0 660H1280V800H0Z" fill="#ffb98a"/><path d="M0 660H1280" stroke="${K}" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    // bánh bay từ chỗ cũ sang chỗ mới
    const fly = (b, to) => { const r = b.getBoundingClientRect(); to.appendChild(b); const s = b.getBoundingClientRect(), z = s.width / b.offsetWidth || 1; if (b.animate) b.animate([{ transform: `translate(${(r.left - s.left) / z}px,${(r.top - s.top) / z}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); };
    // bàn tiệc: khay n bánh, k bạn (hoặc hộp, đĩa)
    const table = (n, k, kind = 'quai', tray = true) => {
      const w = k <= 3 ? 212 : k === 4 ? 168 : k === 5 ? 132 : k === 6 ? 108 : 94, size = k <= 3 ? 48 : k === 4 ? 37 : k === 5 ? 38 : 38, T = { n, k };
      T.el = G.el('div', 'CD-w' + (k > 2 && k * w + k * 10 > 600 ? ' wide' : ''));
      T.tray = G.el('div', 'CD-tray' + (n > 10 ? ' big' : '')); if (n <= 8) T.tray.style.setProperty('--c', '60px'); if (tray) T.el.append(T.tray);
      const row = G.el('div', 'CD-row'); T.el.append(row);
      T.g = seq(k).map(i => { const g = G.el('div', 'CD-g', kind === 'quai' ? quai(i) : kind === 'hop' ? BOXES : ''), p = G.el('div', 'CD-pl'); p.style.cssText = `width:${w}px;height:${kind === 'quai' ? (k <= 3 ? 162 : 128) : kind === 'hop' ? 136 : 150}px;--c:${size}px`; if (kind === 'hop') p.style.borderRadius = '10px'; g.append(p); g.pl = p; row.append(g); return g; });
      T.b = []; T.set = m => { T.b.forEach(b => b.remove()); T.b = seq(m).map(cake); T.b.forEach(b => T.tray.appendChild(b)); }; T.set(n);
      T.reset = () => T.b.forEach(b => { if (b.parentNode !== T.tray) T.tray.appendChild(b); });
      T.num = g => g.pl.querySelectorAll('.CD-b').length; T.inTray = () => T.tray.children.length;
      T.give = g => { const b = T.tray.lastElementChild; if (b && T.num(g) < 12) fly(b, g.pl); };
      // đưa lần lượt mỗi bạn một cái, mỗi bạn không quá max
      T.deal = async (max, ms = 170) => { for (let r = 0; r < max; r++) for (const g of T.g) { if (!T.inTray()) return; T.give(g); if (ms) { G.sfx('pop'); await c.nap(ms); } } };
      T.pack = async (q, ms = 190) => { for (const g of T.g) for (let i = 0; i < q; i++) { if (!T.inTray()) return; T.give(g); if (ms) { G.sfx('pop'); await c.nap(ms); } } };
      T.vui = () => T.g.forEach(g => c.retrigger(g, 'vui'));
      return T;
    };
    const nums = (ok, l, n = lv === 1 ? 2 : 3) => [ok, ...any([...new Set(l)].filter(x => x > 0 && x !== ok && x <= 20), n - 1)].map(x => ({ x, ok: x === ok, cls: 'num', html: x }));

    // tự chia từng cái; r > 0 thì để phần thừa lại trên khay
    const chia = ([n, k]) => () => {
      const q = Math.floor(n / k), r = n % k; let T, log = [];
      return c.make({
        key: `chia-${n}-${k}`, label: `Chia ${n} cái cho ${k} bạn` + (r ? ', có thừa' : ''),
        build(host, api) {
          T = table(n, k); host.append(T.el);
          const put = (g, b) => { if (b && T.num(g) < 12) { fly(b, g.pl); log.push(b); } };
          T.g.forEach(g => api.on(g, () => put(g, T.tray.lastElementChild)));
          T.b.forEach(b => api.drag(b, { can: () => b.parentNode === T.tray, targets: () => T.g, drop: g => g && put(g, b), tap: () => T.g.forEach(g => c.retrigger(g, 'vui')) }));
          const u = G.el('button', 'K3-card CD-u', '↩️'); u.setAttribute('aria-label', 'Lấy lại một cái'); api.row.append(api.on(u, () => { const b = log.pop(); if (b) fly(b, T.tray); }));
        },
        ready: () => T.inTray() < n, reset() { log = []; T.reset(); },
        check: () => { const l = T.g.map(T.num); return Math.max(...l) !== Math.min(...l) ? 'uneven' : T.inTray() >= k ? 'left' : true; },
        wrong() { T.reset(); T.give(T.g[0]); }, solve: async fast => { T.reset(); await T.deal(q, fast ? 0 : 260); },
        ask: a => c.say(a ? [have(n), friends(k)] : r ? [have(n), friends(k), P.rest] : [have(n), friends(k), P.give]),
        explain: async e => { if (e === 'left') await c.lit(T.tray, P.left); else { const l = T.g.map(T.num), m = Math.min(...l); await c.lit(T.g.filter((g, i) => l[i] === m).map(g => g.pl), P.uneven); } await c.say(e === 'uneven' && T.inTray() < r ? P.rest : P.turn); },
        brief: () => c.say(P.turn),
        after: async () => { T.vui(); await c.say(got(q)); if (r) await c.lit(T.tray, rem(r)); else await c.say(P.know); },
      });
    };
    // nhìn khay, nghĩ xem mỗi bạn được mấy
    const moi = ([n, k]) => () => {
      const q = n / k, T = table(n, k);
      return c.choice({
        key: `moi-${n}-${k}`, label: `${n} cái chia đều ${k} bạn, mỗi bạn mấy cái`, scene: T.el, options: nums(q, [q - 1, q + 1, q + 2]),
        ask: () => c.say([have(n), friends(k), P.each]),
        explain: async o => { await c.say(P.try); await T.deal(o.x); if (o.x < q) await c.lit(T.tray, P.more); else await c.lit(T.g.filter(g => T.num(g) < o.x).map(g => g.pl), P.less); T.reset(); },
        brief: async () => { await T.deal(q, 110); await c.say(got(q)); T.reset(); },
        after: async () => { await T.deal(q, 110); T.vui(); await c.say([got(q), P.know]); },
      });
    };
    // gộp các đĩa bằng nhau: đếm cách hai, cách năm
    const gop = ([k, q]) => () => {
      const n = k * q, T = table(n, k, 'dia', false); T.pack(q, 0); if (q === 2) T.g.forEach(g => g.pl.style.setProperty('--c', [0, 0, 84, 84, 70, 55, 43, 36][k] + 'px'));
      const dem = async () => { for (let i = 0; i < k; i++) { const b = G.el('b', 'CD-n', (i + 1) * q); T.g[i].append(b); await c.lit(T.g[i].pl, cnt((i + 1) * q)); } };
      const xoa = () => T.el.querySelectorAll('.CD-n').forEach(b => b.remove());
      return c.choice({
        key: `gop-${k}-${q}`, label: `${k} đĩa, mỗi đĩa ${q} cái, tất cả mấy cái`, scene: T.el, options: nums(n, lv === 1 ? [n - 1, n - 2] : [k + q, n - q, n + q]),
        ask: () => c.say([plates(k), per(q), P.all]),
        explain: async o => { await c.say([o.x < n ? P.miss : P.extra, q === 2 ? P.two : P.five]); await dem(); xoa(); },
        brief: () => c.say(total(n)), after: async () => { await dem(); await c.say(total(n)); },
      });
    };
    // còn thừa mấy
    const thua = ([n, k]) => () => {
      const q = Math.floor(n / k), r = n % k, T = table(n, k);
      return c.choice({
        key: `thua-${n}-${k}`, label: `${n} cái chia đều ${k} bạn, thừa mấy`, scene: T.el, options: nums(r, r === 1 ? [2, 3] : [r - 1, r + 1]),
        ask: () => c.say([have(n), friends(k), P.leftQ]),
        explain: async () => { await c.say(P.turn); await T.deal(q); await c.lit(T.tray, P.leftW); T.reset(); },
        brief: async () => { await T.deal(q, 110); await c.lit(T.tray, rem(r)); },
        after: async () => { T.reset(); await T.deal(q, 110); await c.say(got(q)); await c.lit(T.tray, rem(r)); },
      });
    };
    // ba bàn, một bàn chia chưa đều
    const banSai = () => {
      const qs = any([3, 4, 5], 3), box = G.el('div', 'CD-ts'), i0 = one([0, 1, 2]);
      const T = qs.map((q, i) => { const el = G.el('button', 'CD-t'), low = i === i0 ? one([0, 1, 2, 3]) : -1; el.setAttribute('aria-label', 'Bàn'); el.pls = seq(4).map(j => { const p = G.el('span', 'CD-pl'); seq(j === low ? q - 1 : q).forEach(() => p.append(cake2())); el.append(p); return p; }); return { el, ok: i === i0, low }; });
      G.shuffle(T).forEach(t => box.append(t.el)); const bad = T.find(t => t.ok);
      return c.tap({
        key: 'bansai-' + qs[i0], label: 'Tìm bàn chia chưa đều', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: () => c.say(P.bad), explain: t => c.lit(t.el.pls, P.fair), after: () => c.lit(bad.el.pls[bad.low], P.badA),
      });
    };
    const cake2 = () => { const b = G.el('span', 'CD-b', `<svg viewBox="0 0 48 48">${cakeG}</svg>`); return b; };
    // chuyển một cái cho đều: chạm bạn để lấy, chạm bạn khác để đưa
    const chuyen = ([k, q]) => () => {
      const [hi, lo] = any(seq(k), 2), start = seq(k).map(i => i === hi ? q + 1 : i === lo ? q - 1 : q); let T, moved = false;
      const back = () => { T.reset(); start.forEach((m, i) => seq(m).forEach(() => T.g[i].pl.append(T.tray.lastElementChild))); moved = false; };
      const touch = g => { if (T.inTray()) T.give(g); else if (T.num(g)) { moved = true; fly(g.pl.lastElementChild, T.tray); } };
      return c.make({
        key: `chuyen-${k}-${q}`, label: `Chuyển một cái cho ${k} bạn bằng nhau`,
        build(host, api) { T = table(k * q, k); host.append(T.el); T.tray.style.width = '150px'; T.tray.classList.remove('big'); back(); T.g.forEach(g => api.on(g, () => touch(g))); },
        ready: () => moved && !T.inTray(), reset: back, check: () => new Set(T.g.map(T.num)).size === 1 || 'uneven',
        wrong() { back(); const o = seq(k).find(i => i !== hi && i !== lo); touch(T.g[hi]); touch(T.g[o]); },
        async solve(fast) { back(); touch(T.g[hi]); if (!fast) await c.nap(900); touch(T.g[lo]); if (!fast) await c.nap(500); },
        ask: () => c.say(P.move), explain: async () => { back(); await c.lit(T.g[hi].pl, P.most); await c.lit(T.g[lo].pl, P.least); }, brief: () => c.say(P.uneven), after: async () => { T.vui(); await c.say([P.fixed, got(q)]); },
      });
    };
    // khay nào chia đều được
    const deu = ([k, n, bads]) => () => {
      const T = table(n, k); T.set(0); T.tray.classList.remove('big');
      const thu = async m => { T.set(m); T.tray.classList.toggle('big', m > 10); await T.deal(Math.floor(m / k), 130); };
      return c.choice({
        key: `deu-${k}-${n}`, label: `Khay chia đều được cho ${k} bạn: ${n}`, scene: T.el, options: [n, ...bads].map(m => ({ m, ok: m === n, cls: 'pic', html: `<span class="K3-p">${khay(m)}</span>${m}` })),
        ask: () => c.say(whichK(k)), explain: async o => { await c.say(P.try); await thu(o.m); await c.lit(T.tray, rem(o.m % k)); T.set(0); }, brief: async o => { await c.say(rem(o.m % k)); },
        after: async () => { await thu(n); T.vui(); await c.say([got(n / k), P.know]); },
      });
    };
    // cần mấy hộp
    const hop = ([n, q]) => () => {
      const a = n / q, box = G.el('div'); let T;
      const ve = m => { T = table(n, m, 'hop');  box.innerHTML = ''; box.append(T.el); }; ve(0);
      return c.choice({
        key: `hop-${n}-${q}`, label: `${n} cái, mỗi hộp ${q}, cần mấy hộp`, scene: box, options: nums(a, [a - 1, a + 1, ...(q === 2 ? [a + 2] : [])]),
        ask: () => c.say([have(n), boxQ(q), P.box]),
        explain: async o => { ve(o.x); await c.say(P.try); await T.pack(q); if (o.x < a) await c.lit(T.tray, P.boxMore); else await c.lit(T.g.filter(g => !T.num(g)).map(g => g.pl), P.boxLess); ve(0); },
        brief: () => c.say(boxA(a)), after: async () => { ve(a); await T.pack(q, 110); await c.say(boxA(a)); },
      });
    };
    // thêm mấy cái nữa thì chia đều được
    const them = ([n, k]) => () => {
      const r = k - n % k, T = table(n, k), last = async ms => { T.reset(); await T.deal(9, ms); }, thieu = () => { const m = Math.max(...T.g.map(T.num)); return T.g.filter(g => T.num(g) < m).map(g => g.pl); };
      return c.choice({
        key: `them-${n}-${k}`, label: `${n} cái, ${k} bạn, thêm mấy cái thì đều`, scene: T.el, options: nums(r, [1, 2, 3]),
        ask: () => c.say([have(n), friends(k), P.add]),
        explain: async () => { await last(150); await c.lit(thieu(), P.short); T.reset(); }, brief: async () => { await last(90); await c.lit(thieu(), addA(r)); },
        after: async () => { await last(90); seq(r).forEach(() => { const b = cake(); T.b.push(b); T.tray.append(b); }); await c.say(addA(r)); await c.nap(200); for (const p of thieu()) { fly(T.tray.lastElementChild, p); G.sfx('pop'); await c.nap(300); } T.vui(); await c.say(got((n + r) / k)); },
      });
    };

    if (lv === 1) { const s = any(S1, 2), g = any(G1, 2); return [chia(s[0]), gop(g[0]), moi(one(M1)), gop(g[1]), chia(s[1])]; }
    if (lv === 2) { const s = one(S2), m = any(M2.filter(x => x + '' !== s + ''), 2); return [chia(s), gop(one(G2)), moi(m[0]), chia(one(R2)), thua(one(T2)), one([() => gop(one(G2b)), () => moi(m[1])])()]; }
const d = any(DK, 2), h = any(HOP, 2); return [banSai, deu(d[0]), chuyen(one(CH)), hop(h[0]), them(one(TH)), one([hop(h[1]), deu(d[1])])];
  }

  const uniq = a => [...new Set(a)], sh = [...S1, ...M1, ...S2, ...M2, ...R2, ...T2], gr = [...G1, ...G2, ...G2b];
  G.Q.add({
    id: 'chiadeu', fresh: true, area: 'toan', skill: 'toan.chiadeu', trains: ['toan.nua', 'so.chanle'],
    title: 'Tiệc Bánh Của Quái', icon: '🧁', who: '👾',
    story: h => `${h} ơi, các bạn quái muốn chia bánh công bằng!`,
    goals: ['Mình đưa mỗi bạn một cái cho đến hết nhé.', 'Mình chia đều rồi xem còn thừa mấy nhé.', 'Thử thách khó đây! Mình tìm bàn chia chưa đều nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => uniq([...Object.values(P), ...[...sh, ...HOP, ...TH].map(x => have(x[0])), ...[...sh, ...TH].map(x => friends(x[1])), ...sh.map(([n, k]) => got(Math.floor(n / k))), ...DK.map(([k, n]) => got(n / k)), ...TH.map(([n, k]) => got(Math.ceil(n / k))), ...CH.map(x => got(x[1])),
      ...gr.flatMap(([k, q]) => [plates(k), per(q), total(k * q), ...seq(k).map(i => cnt((i + 1) * q))]), ...[...R2, ...T2].map(([n, k]) => rem(n % k)), ...DK.flatMap(([k, , b]) => [whichK(k), ...b.map(m => rem(m % k))]), ...HOP.flatMap(([n, q]) => [boxQ(q), boxA(n / q)]), ...TH.map(([n, k]) => addA(k - n % k))]),
  });
})();


// ===== Nhiệm vụ "Cờ Leo Núi" (coleonui) — bàn cờ hai mươi ô: nhẩm cộng, trừ rồi quân cờ tự đi; đổ xúc xắc, trượt lùi, ô thang, chọn xúc xắc cho vừa =====
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle(a).slice(0, n), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  G.learn.SKILLS['toan.nhamnhanh'] = 'Nhẩm cộng, trừ trong hai mươi';

  // ---------- câu đọc
  const P = {
    tap: 'Con chạm vào ô mình sẽ tới nhé.', where: 'Con sẽ đến ô số mấy?', slip: 'Ôi, ô này trơn quá!', two: 'Con đổ hai xúc xắc cùng lúc.', sum: 'Cộng lại là mấy bước?', join: 'Hai xúc xắc gộp lại là',
    own: 'Ô đang đứng thì không tính là một bước.', near: 'Ô này gần quá, chưa đủ bước.', far: 'Ô này xa quá, thừa bước rồi.', up: 'Leo lên thì số lớn dần.', down: 'Trượt lùi thì số nhỏ dần.', tryIt: 'Mình đi thử nhé.', last: 'Còn một bước nữa thôi.', few: 'Số này ít quá.', many: 'Số này nhiều quá.',
    ladder: 'Con muốn tới đúng ô có thang.', top: 'Con muốn lên đúng đỉnh núi.', need: 'Con cần xúc xắc nào?', climb: 'Có thang rồi! Con leo thẳng lên nào.', half: 'Con mới leo lên thôi. Còn phải trượt lùi nữa.', stop: 'Con dừng ở ô nào?',
    flag: 'Con muốn tới đúng ô cắm cờ.', pair: 'Con cần hai xúc xắc nào?', short: 'Như thế thì chưa tới nơi.', over: 'Như thế thì đi quá mất rồi.',
    race: 'Thỏ và rùa cùng leo.', who: 'Đi xong, ai đứng cao hơn?', rab: 'Thỏ thì', tur: 'Rùa thì', big: 'lớn hơn', same: 'Hai bạn đứng cùng một ô.',
    from: 'Lúc đầu rùa ở ô số mấy?', know: 'Con biết vì', foe: 'Quái leo theo sau con kìa!', peak: 'Con lên tới đỉnh núi rồi!', end: 'Con nhẩm giỏi quá! Chiếc cúp trên đỉnh núi là của con!',
  };
  const at = n => `Con đang ở ô ${N[n]}.`, die = n => `Xúc xắc ra số ${N[n]}.`, slide = n => `Con trượt lùi ${N[n]} ô.`, came = n => `Rùa vừa leo ${N[n]} bước tới đây.`, plus = n => `cộng ${N[n]}`, minus = n => `trừ ${N[n]}`, is = n => `bằng ${N[n]}.`;
  const eq = (a, d) => [N[a], d > 0 ? plus(d) : minus(-d), is(a + d)], why = (a, d) => [P.know, ...eq(a, d)];

  // ---------- hình
  const PIP = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const dice = (n, w = 76) => `<svg class="LN-die" data-n="${n}" viewBox="0 0 100 100" style="width:${w}px;height:${w}px"><rect x="5" y="5" width="90" height="90" rx="22" fill="#fff" stroke="${K}" stroke-width="7"/>${PIP[n].map(i => `<circle cx="${26 + i % 3 * 24}" cy="${26 + Math.floor(i / 3) * 24}" r="${n === 1 ? 14 : 10}" fill="${n === 1 ? '#ff5c6c' : K}"/>`).join('')}</svg>`;
  const s4 = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const base = c => `<path d="M22 112Q50 92 78 112L84 124H16Z" fill="${c}" ${s4}/>`;
  const GOAT = `<svg viewBox="0 0 100 128">${base('#3f8fff')}<path d="M32 34Q14 26 18 4Q34 8 44 28M68 34Q86 26 82 4Q66 8 56 28" fill="#ffd98a" ${s4}/><path d="M24 48L6 54L24 64M76 48L94 54L76 64" fill="#f3e6d8" ${s4}/><path d="M50 24C76 24 80 48 74 72C70 92 60 104 50 104C40 104 30 92 26 72C20 48 24 24 50 24Z" fill="#fff" ${s4}/><circle cx="39" cy="56" r="6" fill="${K}"/><circle cx="61" cy="56" r="6" fill="${K}"/><ellipse cx="50" cy="82" rx="15" ry="11" fill="#ffc4cf"/><path d="M42 84Q50 92 58 84" fill="none" ${s4}/></svg>`;
  const MON = `<svg viewBox="0 0 100 128">${base('#8d80ab')}<path d="M28 36L20 12L44 28ZM72 36L80 12L56 28Z" fill="#ffd23f" ${s4}/><path d="M50 24C80 24 84 54 82 84C80 106 20 106 18 84C16 54 20 24 50 24Z" fill="#9b7bff" ${s4}/><circle cx="37" cy="56" r="11" fill="#fff" ${s4}/><circle cx="63" cy="56" r="11" fill="#fff" ${s4}/><circle cx="39" cy="57" r="4" fill="${K}"/><circle cx="61" cy="57" r="4" fill="${K}"/><path d="M36 80Q50 92 64 80" fill="none" ${s4}/></svg>`;
  const emo = e => `<span class="LN-emo">${e}</span>`;
  const CSS = `
.LN{display:flex;flex-direction:column;align-items:center;gap:6px;margin-right:92px;flex:none}
.LN.l1:has(.K3-tap){margin-bottom:150px}
.LN.l1 .LN-p{transform:scale(1.3);transform-origin:50% 100%}
.LN-q{height:86px;padding:0 26px;border-radius:30px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};display:flex;align-items:center;gap:14px;font-size:56px;font-weight:900;white-space:nowrap}
.LN-q .LN-emo{font-size:50px}.LN-die{display:block;flex:none}.LN-roll{animation:LN-roll .3s linear infinite}
.LN-b{position:relative;flex:none}
.LN-b>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.LN-t{position:absolute;padding:0;border-radius:24px;border:5px solid ${K};box-shadow:0 6px 0 ${K};font-family:inherit;font-weight:900;color:${K};font-size:42px;display:flex;align-items:center;justify-content:center}
.LN-t.big{font-size:60px}
.LN-t.me{background:#ffe680!important}.LN-t.goal{background:#ffb3c7!important}
.LN-t.g-locked{opacity:1;filter:none}
.LN-p{position:absolute;width:64px;height:82px;margin-left:-32px;pointer-events:none;z-index:6;transition:left .24s,top .24s}
.LN-p svg{width:100%;height:100%;overflow:visible;display:block}.LN-p .LN-emo{font-size:58px;line-height:82px;display:block;text-align:center}
.LN-p.gh{opacity:.6}
.LN-n{position:absolute;left:50%;top:-34px;transform:translateX(-50%);min-width:48px;height:48px;border-radius:24px;background:#ffd23f;border:4px solid ${K};font-size:34px;line-height:40px;font-weight:900;text-align:center}
.LN-f{position:absolute;font-size:46px;line-height:50px;width:56px;margin-left:-6px;pointer-events:none;z-index:5}
.LN-lab{font-size:30px}
.q_coleonui3 .K3-card.LN-c{min-width:200px}.LN-2{display:flex;gap:10px}.LN-c .LN-emo{font-size:78px;line-height:1.1}
@keyframes LN-roll{to{transform:rotate(360deg)}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="coleonuiSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient></defs><rect width="1280" height="800" fill="url(#coleonuiSky)"/><g fill="#fff" opacity=".9"><ellipse cx="150" cy="190" rx="86" ry="28"/><ellipse cx="186" cy="168" rx="46" ry="30"/><ellipse cx="1130" cy="420" rx="80" ry="26"/><ellipse cx="1100" cy="400" rx="42" ry="28"/></g><path d="M0 620L170 380L330 560L480 420V800H0ZM1280 560L1140 470L980 640V800H1280Z" fill="#a9c3dd"/><path d="M110 800L400 330L520 210L640 60L770 190L900 320L1190 800Z" fill="#8fae8b" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M520 210L640 60L770 190L724 226L690 196L642 240L600 200L562 236Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0 720Q320 660 640 712T1280 700V800H0Z" fill="#6fb35c" stroke="${K}" stroke-width="5"/>${[[60, 720], [1080, 730], [1220, 716]].map(([x, y]) => `<path d="M${x} ${y}l-34 0 34-84 34 84z" fill="#3f8a4c" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('')}</svg>`;

  // ---------- kho câu: mỗi ván là một hành trình nối tiếp, kết thúc đúng ở đỉnh núi
  function plan(lv) {
    for (;;) {
      if (lv === 1) { const d = [rnd(1, 3), rnd(2, 3), rnd(1, 3), rnd(1, 3)], b = rnd(1, 2); if (1 + d[0] + d[1] + d[2] - b + d[3] === 10) return { p: 1, d, b }; }
      else if (lv === 2) { const p = rnd(2, 4), a = rnd(3, 6), x = [rnd(2, 5), rnd(1, 4)], b = rnd(3, 5), y = [rnd(1, 4), rnd(1, 3)], z = 20 - (p + a + x[0] + x[1] - 3 + b + y[0] + y[1]); if (x[0] + x[1] > 4 && y[0] + y[1] > 3 && z >= 3 && z <= 6 && p + a + x[0] + x[1] <= 15) return { p, a, x, b, y, z }; }
      else { const p = rnd(1, 3), n = rnd(4, 6), q = 15 - n, a = rnd(4, 6), b = rnd(2, 3), g = rnd(14, 17), s = g - (q + a - b); if (n - p > 1 && a > b && s >= 4 && s <= 8) return { p, n, a, b, g, s }; }
    }
  }
  function racing() {                                                  // bạn đứng thấp hơn thì đổ được số lớn hơn
    for (const want = rnd(0, 2); ;) { const a = [rnd(5, 13), rnd(1, 6)], b = [rnd(5, 13), rnd(1, 6)], x = a[0] + a[1], y = b[0] + b[1]; if (a[0] !== b[0] && Math.abs(a[0] - b[0]) < 5 && (a[0] - b[0]) * (a[1] - b[1]) < 0 && Math.abs(x - y) < 4 && (x === y ? 0 : x > y ? 1 : 2) === want) return [a, b]; }
  }
  const split = s => G.shuffle([1, 2, 3, 4, 5, 6].filter(a => s - a >= 1 && s - a <= 6)).map(a => [a, s - a])[0];
  const wrongs = (t, lo, hi) => any([t - 2, t - 1, t + 1, t + 2].filter(x => x >= lo && x <= hi), 2);

  function rounds(c, lv) {
    const L = plan(lv), SIZE = lv === 1 ? 10 : 20, COL = lv === 1 ? 5 : 7, PW = lv === 1 ? 138 : 99, BW = PW * COL + 4, RH = lv === 1 ? 196 : 138, TW = lv === 1 ? 118 : 88, TH = lv === 1 ? 100 : 80, ROWS = Math.ceil(SIZE / COL), H = ROWS * RH;
    let pos = L.p, foe = 0, told = false;
    const xy = n => { const r = Math.floor((n - 1) / COL), k = (n - 1) % COL; return { x: 2 + PW * ((r % 2 ? COL - 1 - k : k) + .5), y: H - r * RH - 10 - TH / 2 }; };

    // bàn cờ. me = false: không vẽ quân của bé (câu thỏ và rùa)
    function board(top, { goal, icon = '🚩', ladder, me = true } = {}) {
      const el = G.el('div', 'LN' + (lv === 1 ? ' l1' : '')), q = G.el('div', 'LN-q', top), b = G.el('div', 'LN-b'); b.style.cssText = `width:${BW}px;height:${H}px`; el.append(q, b);
      const pts = Array.from({ length: SIZE }, (_, i) => xy(i + 1)); let o = `<path d="M${pts.map(p => `${p.x} ${p.y}`).join('L')}" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round"/><path d="M${pts.map(p => `${p.x} ${p.y}`).join('L')}" fill="none" stroke="#f0d6a2" stroke-width="20" stroke-linejoin="round"/>`;
      if (ladder) { const { x, y } = xy(ladder), y2 = y - RH + TH / 2; o += `<g stroke="${K}" stroke-width="18" stroke-linecap="round"><path d="M${x + 14} ${y}V${y2}M${x + 38} ${y}V${y2}"/></g><g stroke="#ffb03d" stroke-width="9" stroke-linecap="round"><path d="M${x + 14} ${y}V${y2}M${x + 38} ${y}V${y2}"/>${[52, 68, 84].map(d => `<path d="M${x + 14} ${y - d}h24"/>`).join('')}</g>`; }
      b.innerHTML = `<svg viewBox="0 0 ${BW} ${H}">${o}</svg>`;
      const T = pts.map((p, i) => { const t = G.el('button', 'LN-t' + (lv === 1 ? ' big' : ''), i + 1); t.setAttribute('aria-label', 'Ô ' + (i + 1)); t.style.cssText = `left:${p.x - TW / 2}px;top:${p.y - TH / 2}px;width:${TW}px;height:${TH}px;background:${['#d9f2c4', '#cfeaff', '#fff'][Math.floor(i / COL)]}`; b.appendChild(t); return t; });
      const flag = (n, e) => { const p = xy(n), f = G.el('div', 'LN-f', e); f.style.left = p.x - 2 + 'px'; f.style.top = p.y - TH / 2 - 44 + 'px'; b.appendChild(f); };
      flag(SIZE, '🏆'); if (goal) { T[goal - 1].classList.add('goal'); if (goal !== SIZE && !ladder) flag(goal, icon); }
      const put = (e, n, dx = 0) => { const p = xy(n); e.style.left = p.x + dx + 'px'; e.style.top = p.y - TH / 2 - 60 + 'px'; };
      const piece = (html, n, dx) => { const e = G.el('div', 'LN-p', html); put(e, n, dx); b.appendChild(e); e._n = n; return e; };
      const B = { el, b, T, q, put, piece };
      B.mark = n => { T.forEach((t, i) => t.classList.toggle('me', i + 1 === n)); };
      B.foe = foe ? piece(MON, foe) : null; B.me = me ? piece(GOAT, pos) : null; if (me) B.mark(pos);
      // đi từng ô. say: đọc số bước; o.dx: đứng lệch khi hai bạn chung ô
      B.walk = async (e, to, { say = false, dx = 0 } = {}) => {
        const s = to > e._n ? 1 : -1; let k = 0; const u = say && G.el('div', 'LN-n', ''); if (u) e.appendChild(u);
        while (e._n !== to) { e._n += s; k++; if (u) u.textContent = k; put(e, e._n, dx); e.firstElementChild.animate([{ transform: 'none' }, { transform: s > 0 ? 'translateY(-26px)' : 'rotate(-24deg)' }, { transform: 'none' }], { duration: 240 }); G.sfx('pop'); if (say) await c.say(N[k]); await c.nap(say ? 140 : 270); }
        if (u) { await c.nap(250); u.remove(); }
      };
      B.back = async (e, n) => { e._n = n; put(e, n); await c.nap(300); };
      // quân bé đi thật, quái leo theo nhưng luôn ở sau
      B.go = async to => {
        await B.walk(B.me, to); pos = to; B.mark(pos);
        const f = Math.max(foe, pos - (lv === 1 ? 3 : 4)); if (f > foe) { if (!B.foe) { B.foe = piece(MON, f); G.sfx('pop'); } else await B.walk(B.foe, f); foe = f; if (!told) { told = true; await c.say(P.foe); } }
        if (pos === SIZE) { G.sfx('star'); await c.say(P.peak); }
      };
      B.climb = async to => { B.me._n = to; put(B.me, to); G.sfx('star'); await c.nap(400); pos = to; B.mark(pos); };
      B.roll = async () => { const D = [...q.querySelectorAll('.LN-die')], w = D.map(d => +d.dataset.n); D.forEach(d => d.classList.add('LN-roll')); for (let k = 0; k < 5; k++) { D.forEach((d, i) => { const m = G.el('div', '', dice(k === 4 ? w[i] : rnd(1, lv === 1 ? 3 : 6))).firstChild; d.innerHTML = m.innerHTML; }); G.sfx('tap'); await c.nap(120); } D.forEach(d => d.classList.remove('LN-roll')); };
      return B;
    }
    const line = (a, x, op = '+') => `<span>${a}</span><span>${op}</span>${x}<span>=</span><span>?</span>`;
    const num = x => ({ html: x, cls: 'num', x });
    // đi mẫu tới sát đích, chừa bước cuối
    const demo = async (B, a, to) => { const s = Math.sign(to - a); if (Math.abs(to - a) > 1) { await c.say(P.tryIt); await B.walk(B.me, to - s, { say: true }); await c.say(P.last); await B.back(B.me, a); } };
    const wrongAt = (x, a, to) => { const s = Math.sign(to - a); return x === a ? P.own : (x - a) * s < 0 ? (s > 0 ? P.up : P.down) : (x - to) * s < 0 ? P.near : P.far; };

    // ---- cách 1: tự di quân, chạm ô đích
    const move = (d, d2) => () => {
      const a = pos, sum = d2 ? d + d2 : d, to = a + sum, back = d < 0, B = board(back ? line(a, `<span>${-d}</span>`, '−') : line(a, dice(d) + (d2 ? `<span>+</span>${dice(d2)}` : '')));
      return c.tap({
        key: `di-${a}-${back ? 'lui' : 'len'}-${Math.abs(sum)}`, label: `Ô ${a} ${back ? '−' : '+'} ${d2 ? `${d} + ${d2}` : Math.abs(d)}`, scene: B.el, targets: B.T.map((el, i) => ({ el, n: i + 1, ok: i + 1 === to })),
        ask: async r => { await c.say(at(a)); if (back) { await c.say([P.slip, slide(-d)]); } else { if (!r) await B.roll(); await c.say(d2 ? [P.two, N[d], plus(d2)] : die(d)); } await c.say(P.tap); },
        explain: async t => { await c.lit(t.el, wrongAt(t.n, a, to)); if (d2) await c.say([P.join, N[sum]]); await demo(B, a, to); }, brief: () => c.say(eq(a, sum)),
        found: () => B.go(to), after: () => c.say(why(a, sum)),
      });
    };
    // ---- cách 2: nhẩm xem đến ô mấy, chọn số rồi quân cờ tự đi
    const reach = d => () => {
      const a = pos, to = a + d, back = d < 0, B = board(back ? line(a, `<span>${-d}</span>`, '−') : line(a, dice(d)));
      return c.choice({
        key: `den-${a}-${back ? 'lui' : 'len'}-${Math.abs(d)}`, label: `${a} ${back ? '−' : '+'} ${Math.abs(d)}`, scene: B.el, options: [to, ...wrongs(to, 1, SIZE)].map((x, i) => ({ ...num(x), ok: !i })),
        ask: async r => { await c.say(at(a)); if (back) await c.say([P.slip, slide(-d)]); else { if (!r) await B.roll(); await c.say(die(d)); } await c.say(P.where); },
        explain: async o => { await c.lit(B.T[o.x - 1], wrongAt(o.x, a, to)); await demo(B, a, to); }, brief: () => c.say(eq(a, d)), after: async () => { await B.go(to); await c.say(why(a, d)); },
      });
    };
    // ---- hai xúc xắc cộng lại
    const both = ([x, y]) => () => {
      const a = pos, s = x + y, B = board(`${dice(x)}<span>+</span>${dice(y)}<span>=</span><span>?</span>`);
      return c.choice({
        key: `hai-${x}-${y}`, label: `Hai xúc xắc: ${x} + ${y}`, scene: B.el, options: [s, ...wrongs(s, 2, 12)].map((v, i) => ({ ...num(v), ok: !i })),
        ask: async r => { await c.say(P.two); if (!r) await B.roll(); await c.say([N[x], plus(y), P.sum]); }, explain: async o => { const D = B.q.querySelectorAll('.LN-die'); await c.say(o.x < s ? P.few : P.many); await c.lit(D[0], N[x]); await c.lit(D[1], plus(y)); }, brief: () => c.say(eq(x, y)),
        after: async () => { await c.say(why(x, y)); await B.go(a + s); await c.say(eq(a, s)); },
      });
    };
    // ---- hỏi ngược: cần xúc xắc nào để tới đúng ô. Chọn nhầm thì quân cờ đi thử cho bé thấy
    const want = (key, label, B, s, opts, ask, after) => { const a = pos; return c.choice({
      key, label, scene: B.el, options: opts, ask: () => c.say(ask),
      explain: async o => { if (a + o.s <= SIZE) { await c.say(P.tryIt); await B.walk(B.me, a + o.s); } await c.say(o.s < s ? P.short : P.over); await B.back(B.me, a); }, brief: () => c.say(eq(a, s)), after,
    }); };
    const need = (goal, top) => () => {
      const a = pos, s = goal - a, B = board(`<span>${a}</span><span>+</span><span>?</span><span>=</span><span>${goal}</span>`, { goal, ladder: top ? 0 : goal });
      return want(`can-${a}-${goal}`, `${a} + mấy = ${goal}`, B, s, [s, ...wrongs(s, 1, 6)].map((x, i) => ({ s: x, ok: !i, cls: 'LN-c', html: dice(x, 104) })), [at(a), top ? P.top : P.ladder, P.need], async () => {
        await B.go(goal); await c.say(why(a, s)); if (!top) { await c.say(P.climb); await B.climb(2 * COL + 1 - goal); }
      });
    };
    const pair = (goal, s) => () => {
      const a = pos, B = board(`<span>${a}</span><span>+</span><span>?</span><span>=</span><span>${goal}</span>`, { goal });
      return want(`cap-${a}-${goal}`, `Hai xúc xắc nào: ${a} tới ${goal}`, B, s, [s, ...wrongs(s, 2, 12)].map((x, i) => ({ s: x, ok: !i, cls: 'LN-c', html: `<div class="LN-2">${split(x).map(v => dice(v, 84)).join('')}</div>` })), [at(a), P.flag, P.pair], async () => { await B.go(goal); await c.say(why(a, s)); });
    };
    // ---- tiến rồi lùi
    const zig = (u, d) => () => {
      const a = pos, to = a + u - d, B = board(line(a, `${dice(u)}<span>−</span><span>${d}</span>`));
      return c.tap({
        key: `zig-${a}-${u}-${d}`, label: `${a} + ${u} − ${d}`, scene: B.el, targets: B.T.map((el, i) => ({ el, n: i + 1, ok: i + 1 === to })),
        ask: async r => { await c.say(at(a)); if (!r) await B.roll(); await c.say([die(u), slide(d), P.stop]); },
        explain: async t => { await c.lit(t.el, t.n === a + u ? P.half : t.n === a ? P.own : t.n < to ? P.near : P.far); await c.say(P.tryIt); await B.walk(B.me, a + u, { say: true }); await c.say(slide(d)); await B.walk(B.me, to + 1, { say: true }); await c.say(P.last); await B.back(B.me, a); }, brief: () => c.say([...eq(a, u), ...eq(a + u, -d)]),
        found: async () => { await B.walk(B.me, a + u); await c.nap(250); await B.go(to); }, after: () => c.say([P.know, ...eq(a, u), ...eq(a + u, -d)]),
      });
    };
    // ---- ai leo cao hơn
    const race = () => {
      const [[a, x], [b, y]] = racing(), r = a + x, t = b + y, B = board(`${emo('🐰')}<span>${a} +</span>${dice(x, 66)}<span style="width:24px"></span>${emo('🐢')}<span>${b} +</span>${dice(y, 66)}`, { me: false }); if (B.foe) { B.foe.remove(); B.foe = null; }
      const R = B.piece(emo('🐰'), a), U = B.piece(emo('🐢'), b), win = r === t ? 0 : r > t ? 1 : 2, show = async () => { await c.say([P.rab, ...eq(a, x)]); await B.walk(R, r, { dx: r === t ? -22 : 0 }); await c.say([P.tur, ...eq(b, y)]); await B.walk(U, t, { dx: r === t ? 22 : 0 }); };
      const verdict = () => c.say(win ? [N[Math.max(r, t)], P.big, N[Math.min(r, t)]] : P.same);
      return c.choice({
        key: `dua-${a}-${x}-${b}-${y}`, label: `So sánh ${a} + ${x} và ${b} + ${y}`, scene: B.el, options: [['🐰', 'thỏ', 1], ['🐢', 'rùa', 2], ['🐰🐢', 'bằng nhau', 0]].map(([e, w, k]) => ({ ok: k === win, cls: 'LN-c', html: emo(e) + `<span class="LN-lab">${w}</span>` })),
        ask: async rp => { await c.say(P.race); if (!rp) await B.roll(); await c.say([P.rab, N[a], plus(x), P.tur, N[b], plus(y), P.who]); }, explain: async () => { await show(); await c.nap(300); await B.back(R, a); await B.back(U, b); }, brief: () => verdict(),
        after: async () => { await show(); await verdict(); },
      });
    };
    // ---- rùa bắt đầu từ đâu
    const origin = () => {
      const d = rnd(3, 6), r = rnd(Math.max(9, d + 4), 18), from = r - d, B = board(`<span>?</span><span>+</span><span>${d}</span><span>=</span><span>${r}</span>`, { me: false }); if (B.foe) { B.foe.remove(); B.foe = null; }
      const U = B.piece(emo('🐢'), r); B.mark(r);
      return c.tap({
        key: `goc-${r}-${d}`, label: `Mấy + ${d} = ${r}`, scene: B.el, targets: B.T.map((el, i) => ({ el, n: i + 1, ok: i + 1 === from })), ask: () => c.say([came(d), P.from]),
        explain: async t => { t.el.classList.add('Q-lit'); if (t.n + d <= SIZE) { const g = B.piece(emo('🐢'), t.n); g.classList.add('gh'); await c.say(P.tryIt); await B.walk(g, t.n + d); await c.say(t.n < from ? P.short : P.over); g.remove(); } else await c.say(P.over); t.el.classList.remove('Q-lit'); }, brief: () => c.say(eq(r, -d)),
        found: () => B.walk(U, from), after: async () => { await B.walk(U, r); await c.say(why(from, d)); },
      });
    };
    if (lv === 1) return [move(L.d[0]), reach(L.d[1]), move(L.d[2]), reach(-L.b), move(L.d[3])];
    if (lv === 2) return [move(L.a), both(L.x), move(-3), reach(L.b), move(...L.y), reach(L.z)];
    return [need(L.n), zig(L.a, L.b), race, pair(L.g, L.s), origin, need(20, true)];
  }

  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  G.Q.add({
    id: 'coleonui', fresh: true, area: 'toan', skill: 'toan.nhamnhanh', trains: ['toan.cong', 'toan.tru', 'so.sosanh'],
    title: 'Cờ Leo Núi', icon: '🎲', who: '🐐',
    story: h => `${h} ơi, dê con muốn leo lên đỉnh núi!`,
    goals: ['Mình đổ xúc xắc rồi leo núi nhé.', 'Mình cộng, trừ để đi đúng ô nhé.', 'Thử thách khó đây! Mình chọn xúc xắc cho thật vừa nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...seq(1, 17).map(at), ...seq(1, 6).map(die), ...seq(1, 3).map(slide), ...seq(3, 6).map(came), ...seq(1, 8).map(plus), ...seq(1, 6).map(minus), ...seq(2, 20).map(is)],
  });
})();


// ===== Nhiệm vụ "Trạm Cứu Hộ Thú" (congthu) — bộ phận, thức ăn, nơi ở, con non, vật sống, suy luận theo manh mối =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0];

  // w cánh, f vây, l bốn chân (1 có, 0 không, bỏ trống = không hỏi); h nơi ở; d răng: p nhai cỏ, m xé thịt
  const A = {
    cho: { n: 'Chó', e: '🐕', w: 0, f: 0, l: 1 }, meo: { n: 'Mèo', e: '🐈', w: 0, f: 0, l: 1 }, tho: { n: 'Thỏ', e: '🐇', w: 0, f: 0, l: 1, d: 'p' }, voi: { n: 'Voi', e: '🐘', w: 0, f: 0, l: 1, d: 'p' },
    bo: { n: 'Bò', e: '🐄', w: 0, f: 0, l: 1, h: 'trai', d: 'p' }, ngua: { n: 'Ngựa', e: '🐎', w: 0, f: 0, l: 1, h: 'trai', d: 'p' }, cuu: { n: 'Cừu', e: '🐑', w: 0, f: 0, l: 1, h: 'trai', d: 'p' }, ga: { n: 'Gà', e: '🐔', w: 1, f: 0, l: 0, h: 'trai' },
    huou: { n: 'Hươu', e: '🦌', w: 0, f: 0, l: 1, h: 'rung', d: 'p' }, ho: { n: 'Hổ', e: '🐅', w: 0, f: 0, l: 1, h: 'rung', d: 'm' }, soi: { n: 'Chó sói', e: '🐺', w: 0, f: 0, l: 1, h: 'rung', d: 'm' }, soc: { n: 'Sóc', e: '🐿️', w: 0, f: 0, l: 1, h: 'rung' }, khi: { n: 'Khỉ', e: '🐒', w: 0, f: 0, h: 'rung' }, cu: { n: 'Cú mèo', e: '🦉', w: 1, f: 0, l: 0, h: 'rung' },
    camap: { n: 'Cá mập', e: '🦈', w: 0, f: 1, l: 0, h: 'bien', d: 'm' }, caheo: { n: 'Cá heo', e: '🐬', w: 0, f: 1, l: 0, h: 'bien' }, cavoi: { n: 'Cá voi', e: '🐳', w: 0, f: 1, l: 0, h: 'bien' }, bachtuoc: { n: 'Bạch tuộc', e: '🐙', w: 0, f: 0, l: 0, h: 'bien' },
    lacda: { n: 'Lạc đà', e: '🐪', w: 0, f: 0, l: 1, h: 'samac', d: 'p' }, canhcut: { n: 'Chim cánh cụt', e: '🐧', w: 1, f: 0, l: 0, h: 'bang' }, sutu: { n: 'Sư tử', e: '🦁', w: 0, f: 0, l: 1, d: 'm' }, casau: { n: 'Cá sấu', e: '🐊', w: 0, f: 0, l: 1, d: 'm' },
    ca: { n: 'Cá', e: '🐟', w: 0, f: 1, l: 0 }, chim: { n: 'Chim', e: '🐦', w: 1, f: 0, l: 0 }, vit: { n: 'Vịt', e: '🦆', w: 1, f: 0, l: 0 }, ong: { n: 'Ong', e: '🐝', w: 1, f: 0, l: 0 }, buom: { n: 'Bướm', e: '🦋', w: 1, f: 0, l: 0 },
    ran: { n: 'Rắn', e: '🐍', w: 0, f: 0, l: 0 }, ech: { n: 'Ếch', e: '🐸', w: 0, f: 0, l: 1 }, rua: { n: 'Rùa', e: '🐢', w: 0, f: 0, l: 1 },
  };
  const nm = k => A[k].n, face = k => card(A[k].e);

  // ---------- hình vẽ
  const tree = (x, y, k, f = '#3f9e4d') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 0h10v26h-10z" fill="#8a5a3b" ${S}/><path d="M0-46L24 2H-24z" fill="${f}" ${S}/></g>`;
  const scene = (id, s) => `<clipPath id="cth${id}"><rect x="3" y="3" width="94" height="94" rx="18"/></clipPath><g clip-path="url(#cth${id})">${s}</g><rect x="3" y="3" width="94" height="94" rx="18" fill="none" ${S}/>`;
  const sea = '<path d="M0 0h100v40H0z" fill="#c9efff"/><circle cx="78" cy="20" r="10" fill="#ffd23f"/><path d="M0 40h100v60H0z" fill="#2f9be8"/><path d="M0 40q8-9 17 0t17 0 17 0 17 0 17 0 17 0" fill="none" stroke="#fff" stroke-width="6"/><path d="M14 62q8-7 16 0t16 0M50 80q8-7 16 0t16 0" fill="none" stroke="#9fdcff" stroke-width="5" stroke-linecap="round"/>';
  const H = {
    bien: { t: 'Biển', a: scene('b', sea) }, nuoc: { t: 'Dưới nước', a: scene('n', sea) },
    rung: { t: 'Rừng', a: scene('r', `<path d="M0 0h100v100H0z" fill="#d6f5c8"/><path d="M0 74h100v26H0z" fill="#6cc05a"/>${tree(24, 62, .95, '#2f8745')}${tree(78, 62, .95, '#2f8745')}${tree(51, 72, 1.15)}`) },
    samac: { t: 'Sa mạc', a: scene('s', `<path d="M0 0h100v100H0z" fill="#ffe9a8"/><circle cx="24" cy="24" r="13" fill="#ff9a3c"/><path d="M0 66Q30 44 60 64T100 58V100H0z" fill="#f0bb62"/><path d="M0 84Q40 66 100 86V100H0z" fill="#e0a044"/><path d="M68 80V36M68 62H54V48M68 56H82V42" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 80V36M68 62H54V48M68 56H82V42" fill="none" stroke="#4fae4a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`) },
    bang: { t: 'Băng tuyết', a: scene('g', `<path d="M0 0h100v100H0z" fill="#a9d8f7"/><path d="M-6 74L26 22 52 74zM38 74L70 34 108 74z" fill="#fff" ${S}/><path d="M26 22L14 42l10-3 8 6 6-4zM70 34L58 50l10-3 8 6 6-5z" fill="#cfe9fb"/><path d="M0 72h100v28H0z" fill="#f3fbff"/><g fill="#fff"><circle cx="12" cy="18" r="4"/><circle cx="50" cy="16" r="4"/><circle cx="86" cy="18" r="4"/><circle cx="94" cy="40" r="3"/></g>`) },
    trai: { t: 'Nông trại', a: scene('t', `<path d="M0 0h100v100H0z" fill="#c9efff"/><path d="M0 66h100v34H0z" fill="#8bd06a"/><path d="M24 74V42L50 20 76 42V74z" fill="#e2503f" ${S}/><path d="M18 46L50 18 82 46" fill="none" stroke="#fff" stroke-width="5"/><path d="M40 74V52H60V74zM40 52L60 74M60 52L40 74" fill="#fff" ${S}/><path d="M4 82H96M4 92H96M12 76V98M36 76V98M62 76V98M88 76V98" stroke="#c98a4e" stroke-width="5"/>`) },
    can: { t: 'Trên cạn', a: scene('c', `<path d="M0 0h100v100H0z" fill="#c9efff"/><circle cx="20" cy="22" r="10" fill="#ffd23f"/><path d="M0 60Q50 36 100 60V100H0z" fill="#8bd06a"/><path d="M40 100Q56 76 46 54" fill="none" stroke="#e8c58a" stroke-width="13"/><path d="M70 66V44" stroke="${K}" stroke-width="9"/><circle cx="70" cy="34" r="17" fill="#3f9e4d" ${S}/>`) },
  };
  const WING = `<path d="M10 24Q46 4 90 30Q96 62 66 88Q62 72 52 80Q48 64 36 68Q34 52 20 54Q22 38 10 24z" fill="#ffb13c" ${S}/><path d="M38 34q20 0 36 16M46 50q12 2 20 12" fill="none" ${S}/>`;
  const GH = `fill="#d9d4e6" stroke="#8d80ab" stroke-width="3"`;
  const T = {      // bộ phận: hình, câu có / không
    w: { a: `<g transform="translate(4 4) scale(.92)">${WING}</g>`, y: 'có cánh.', n: 'không có cánh.' },
    f: { a: `<ellipse cx="56" cy="52" rx="34" ry="22" ${GH}/><circle cx="76" cy="47" r="4" fill="${K}"/><path d="M28 52L4 32V74zM42 32Q50 8 72 12L68 33zM48 72L52 92 66 72z" fill="#ff7a5c" ${S}/>`, y: 'có vây.', n: 'không có vây.' },
    l: { a: `<rect x="16" y="26" width="62" height="32" rx="15" ${GH}/><circle cx="82" cy="26" r="15" ${GH}/><circle cx="86" cy="23" r="3" fill="${K}"/><path d="M19 52h12v38H19zM35 56h12v34H35zM51 56h12v34H51zM67 52h12v38H67z" fill="#ff7a5c" ${S}/>`, y: 'có bốn chân.', n: 'không có bốn chân.' },
  };
  const NO = '<circle cx="50" cy="50" r="60" fill="none" stroke="#e2403a" stroke-width="11"/><path d="M8 92L92 8" stroke="#fff" stroke-width="13"/><path d="M8 92L92 8" stroke="#e2403a" stroke-width="8"/>';
  // ảnh rách: thân (240x200), chỗ thiếu [x, y, tỉ lệ], mảnh (100x100)
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${K}"/><circle cx="${x + 2}" cy="${y - 2}" r="2.5" fill="#fff"/>`;
  const PT = {
    chim: { p: 'Đây là cánh, để bay.', at: [68, 74, .86], a: `<path d="M62 112L12 92 22 122 14 146 66 134z" fill="#ffb13c" ${S}/><path d="M106 160v26M134 160v26M94 188h22M122 188h22" fill="none" ${S}/><ellipse cx="118" cy="118" rx="64" ry="48" fill="#ffd95e" ${S}/><circle cx="174" cy="68" r="34" fill="#ffd95e" ${S}/><path d="M205 60l28 12-28 12z" fill="#ff7a3c" ${S}/>${eye(182, 60)}`, m: WING },
    ca: { p: 'Đây là đuôi cá, để bơi.', at: [4, 50, .98], a: `<path d="M110 60Q130 16 168 26L166 62z" fill="#3f8fe0" ${S}/><ellipse cx="152" cy="100" rx="76" ry="50" fill="#5fb4ff" ${S}/><path d="M176 62q-18 38 0 76" fill="none" ${S}/><path d="M120 82q10 10 0 20M142 82q10 10 0 20M120 110q10 10 0 20M142 110q10 10 0 20" fill="none" stroke="#2f78c8" stroke-width="4" stroke-linecap="round"/><path d="M212 116q-8 8-16 4" fill="none" ${S}/>${eye(198, 88)}`, m: `<path d="M92 34Q60 36 12 6Q30 50 12 94Q60 66 92 68z" fill="#3f8fe0" ${S}/><path d="M34 32L66 46M36 50H70M34 70L66 56" fill="none" ${S}/>` },
    voi: { p: 'Đây là vòi, để lấy nước và thức ăn.', at: [148, 80, .86], a: `<path d="M22 100q-14 14-8 36" fill="none" ${S}/><path d="M34 110v76h32v-30h44v30h32V110z" fill="#9fb0c8" ${S}/><ellipse cx="86" cy="106" rx="66" ry="52" fill="#9fb0c8" ${S}/><circle cx="154" cy="78" r="46" fill="#aebfd6" ${S}/><path d="M132 40Q84 26 82 78Q90 122 134 108Q144 76 132 40z" fill="#c9d6e8" ${S}/>${eye(172, 66)}`, m: `<path d="M20 20Q48 18 48 48Q48 80 70 80Q84 80 84 60" fill="none" stroke="${K}" stroke-width="32" stroke-linecap="round"/><path d="M20 20Q48 18 48 48Q48 80 70 80Q84 80 84 60" fill="none" stroke="#aebfd6" stroke-width="24" stroke-linecap="round"/><path d="M40 34l14-8M42 54h14M52 74l10-10" ${S}/>` },
    tho: { p: 'Đây là đôi tai dài, để nghe.', at: [73, 2, .94], a: `<ellipse cx="120" cy="178" rx="54" ry="34" fill="#fff" ${S}/><ellipse cx="120" cy="122" rx="62" ry="48" fill="#fff" ${S}/><circle cx="84" cy="136" r="10" fill="#ffc3d4"/><circle cx="156" cy="136" r="10" fill="#ffc3d4"/>${eye(98, 114)}${eye(142, 114)}<path d="M112 128h16l-8 9zM120 137v8M120 145q-8 8-14 2M120 145q8 8 14 2" fill="#ff8aa8" ${S}/>`, m: `<path d="M22 96Q4 6 28 6Q48 10 44 96zM78 96Q96 6 72 6Q52 10 56 96z" fill="#fff" ${S}/><path d="M28 84Q20 24 29 20Q38 28 36 84zM72 84Q80 24 71 20Q62 28 64 84z" fill="#ffb3c7"/>` },
  };
  const photo = (k, full) => { const p = PT[k], [x, y, s] = p.at; return `<svg viewBox="-6 -6 252 212"><rect x="-4" y="-4" width="248" height="208" rx="16" fill="#e4f6da"/>${full && k !== 'chim' ? `<g class="CTH-in" transform="translate(${x} ${y}) scale(${s})">${p.m}</g>` : ''}${p.a}${full && (k === 'chim' || k === 'voi') ? `<g class="CTH-in" transform="translate(${x} ${y}) scale(${s})">${p.m}</g>` : ''}${full ? '' : `<circle cx="${x + 50 * s}" cy="${y + 50 * s}" r="36" fill="#fff" stroke="#ff7a5c" stroke-width="5" stroke-dasharray="9 7"/><text x="${x + 50 * s}" y="${y + 50 * s + 17}" text-anchor="middle" font-size="48" font-weight="900" fill="#ff7a5c">?</text>`}</svg>`; };
  const TAD = `<path d="M58 44Q74 30 82 48T98 46Q92 68 80 62T58 64z" fill="#5a7a4a" ${S}/><circle cx="38" cy="54" r="29" fill="#6f955b" ${S}/>${eye(28, 46)}<path d="M18 62q8 8 16 4" fill="none" ${S}/>`;
  const teeth = m => { const n = m ? 7 : 6, w = 240 / n, t = (y, d) => Array.from({ length: n }, (_, i) => { const x = 60 + i * w; return m ? `<path d="M${x + 2} ${y}h${w - 4}L${x + w / 2} ${y + 50 * d}z" fill="#fff" ${S}/>` : `<rect x="${x + 1}" y="${d > 0 ? y : y - 38}" width="${w - 2}" height="38" rx="6" fill="#fff" ${S}/>`; }).join(''); return `<svg viewBox="0 0 360 210"><rect x="12" y="8" width="336" height="194" rx="90" fill="#ff9db3" ${S}/><rect x="42" y="34" width="276" height="142" rx="60" fill="#8c2f45" ${S}/><ellipse cx="180" cy="150" rx="74" ry="20" fill="#ff7a94"/>${t(38, 1)}${t(172, -1)}</svg>`; };
  const VAN = `<svg viewBox="0 0 400 210" width="380" height="200"><path d="M14 40Q14 22 32 22H262V172H14z" fill="#fffaf0" ${S}/><path d="M262 62H326Q336 62 342 72L382 122V172H262z" fill="#ff9f6b" ${S}/><path d="M282 80H322L350 122H282z" fill="#c9efff" ${S}/><path d="M14 138H382V156H14z" fill="#ff7a5c" ${S}/><g fill="#ff7a5c"><ellipse cx="138" cy="94" rx="25" ry="20"/><circle cx="106" cy="76" r="10"/><circle cx="126" cy="58" r="11"/><circle cx="150" cy="58" r="11"/><circle cx="170" cy="76" r="10"/></g><rect x="200" y="6" width="42" height="17" rx="8" fill="#3fa7ff" ${S}/>${[84, 314].map(x => `<circle cx="${x}" cy="174" r="30" fill="#4a3f63" ${S}/><circle cx="${x}" cy="174" r="12" fill="#fff"/>`).join('')}</svg>`;
  const STONE = `<path d="M8 78Q8 46 32 36Q56 18 78 38Q96 52 92 80Q50 92 8 78z" fill="#a7a9b8" ${S}/><path d="M30 50l14-8M62 62l14-6" stroke="#74768a" stroke-width="5" stroke-linecap="round"/>`;

  // ---------- câu đọc
  const HOME = {   // no: chỗ này thế nào (khi bé chọn nhầm); y: vì sao con vật ở đây
    bien: { no: 'Biển toàn là nước mặn.', y: 'bơi lội dưới biển.' }, rung: { no: 'Rừng toàn là cây cối.', y: 'sống trong rừng nhiều cây.' }, trai: { no: 'Nông trại là nơi người ta nuôi thú.', y: 'được nuôi ở nông trại.' },
    samac: { no: 'Sa mạc rất nóng và khô.', y: 'đi giỏi trên cát nóng.' }, bang: { no: 'Chỗ này lạnh lắm, toàn băng tuyết.', y: 'có lớp mỡ dày để chịu lạnh.' },
    nuoc: { no: 'Dưới nước thì phải bơi suốt.', y: 'bơi cả ngày, cần có nước.' }, can: { no: 'Trên cạn thì không bơi được.', y: 'đi lại trên mặt đất.' },
  };
  const TOOTH = { p: 'có răng phẳng để nhai cỏ.', m: 'có răng nhọn để xé thịt.' }, FOODB = { p: '🌿', m: '🥩' };
  const FEED = { co: { e: '🌿', y: 'thích ăn cỏ.', who: ['bo', 'tho', 'ngua', 'cuu'] }, ca: { e: '🐟', y: 'thích ăn cá.', who: ['meo'] }, hat: { e: '🌰', y: 'thích ăn hạt dẻ.', who: ['soc'] }, chuoi: { e: '🍌', y: 'thích ăn chuối.', who: ['khi'] } };
  const LIKE = 'Con non này giống mẹ, chỉ nhỏ hơn thôi.';
  const BABY = {
    ech: { n: 'Nòng nọc', a: TAD, y: 'Nòng nọc sẽ mọc bốn chân và biết nhảy.', no: ['ca', 'ran', 'chim'] }, buom: { n: 'Sâu bướm', a: '🐛', y: 'Sâu bướm sẽ mọc đôi cánh to đẹp.', no: ['ran', 'rua', 'ech'] }, ga: { n: 'Gà con', a: '🐥', y: 'Gà con sẽ có mào đỏ trên đầu.', no: ['cu', 'chim', 'canhcut'] },
    bo: { n: 'Bê con', a: '<text x="50" y="78" text-anchor="middle" font-size="66">🐄</text>', y: LIKE }, meo: { n: 'Mèo con', a: '🐱', y: LIKE }, cho: { n: 'Chó con', a: '🐶', y: LIKE },
  };
  const LV = {     // vật sống và vật không sống
    cay: { n: 'Cái cây', e: '🌳', v: 1, y: 'pl' }, hoa: { n: 'Bông hoa', e: '🌻', v: 1, y: 'pl' }, rua: { n: 'Rùa', e: '🐢', v: 1, y: 'an' }, ca: { n: 'Cá', e: '🐟', v: 1, y: 'an' },
    oto: { n: 'Ô tô', e: '🚗', v: 0, y: 'mc' }, may: { n: 'Người máy', e: '🤖', v: 0, y: 'mc' }, dongho: { n: 'Đồng hồ', e: '⏰', v: 0, y: 'mc' }, gau: { n: 'Gấu bông', e: '🧸', v: 0, y: 'toy' },
  };
  const LVY = { pl: 'đứng yên, nhưng vẫn uống nước và lớn lên.', an: 'biết thở, biết ăn và lớn lên.', mc: 'chạy nhờ máy, không ăn và không lớn lên.', toy: 'giống thú thật, nhưng không ăn, không lớn.' };
  const P = {
    photo: 'Ảnh này rách mất một mảnh. Con tìm mảnh đúng nhé.', part: 'Bạn này cần một mảnh khác cơ.',
    w: 'Con tìm hết các bạn có cánh nhé.', f: 'Con tìm hết các bạn có vây nhé.', l: 'Con tìm hết các bạn có bốn chân nhé.',
    feed: 'Các bạn đói rồi! Con đưa đúng món cho từng bạn nhé.', nofeed: 'không ăn món này.', baby: 'Các bé bị lạc mẹ. Con đưa từng bé về với mẹ nhé.', notof: 'không phải con của', of: 'là con của',
    home: 'Xe cứu hộ đưa các bạn về nhà. Con chọn đúng nơi ở nhé.', where: 'sống ở đâu?', homeOk: 'Các bạn đã về đúng nhà rồi!',
    climb: 'thích leo trèo, nên cần nhiều cây.',
    teeth: 'Con soi răng rồi đoán xem bạn ấy ăn gì nhé.', teeth2: 'Răng phẳng để nhai cỏ. Răng nhọn để xé thịt.', grow: 'lớn lên sẽ thành con gì?', into: 'lớn lên thành', chose: 'Con chọn',
    alive: 'Vật nào sống, vật nào không sống?', alive2: 'Vật sống cần ăn uống và lớn lên được.',
    odd: 'Ba bạn cùng nhóm, một bạn đi lạc. Con chạm vào bạn đi lạc nhé.', odd2: 'Rồi chạm vào thứ mà ba bạn kia đều có.', same: 'Bạn này cùng nhóm với các bạn khác.', all3: 'Thứ này thì cả ba bạn kia phải cùng có.',
    sec: 'Có một bạn bí mật đang trốn. Con nghe manh mối nhé.', is: 'Bạn bí mật', sec2: 'Bạn nào không đúng thì con chạm cho về nhà. Giữ lại một bạn thôi.', lost: 'Con vừa cho về một bạn đúng hết manh mối.', more: 'Vẫn còn bạn chưa đúng manh mối.', found: 'chính là bạn bí mật!',
    rec: 'Cáo ghi nhầm hai ô rồi. Con tìm hai ô sai giúp Cáo nhé.', rec2: 'Ô giữa là nơi ở. Ô cuối là thức ăn.', recOk: 'Ô này ghi đúng rồi.',
    end: 'Các bạn thú khoẻ và về nhà hết rồi! Cảm ơn bác sĩ thú y nhí!',
  };

  const CSS = `
.q_congthu3 .K3-card.pic{width:222px;height:222px}
.q_congthu3 .K3-card.pic .K3-p{width:150px;height:150px}
.q_congthu3 .Q-bin .K3-p{width:128px;height:128px}
.q_congthu3 .Q-bin .Q-got .K3-p{width:30px;height:30px}
.q_congthu3 .Q-item .K3-p{width:148px;height:148px}
.CTH-photo{width:440px;height:374px;background:#fff;border:6px solid ${K};border-radius:20px;padding:12px;box-sizing:border-box;box-shadow:0 9px 0 ${K};transform:rotate(-2deg)}
.CTH-photo svg{width:100%;height:100%}
.CTH-in{animation:CTH-in .6s}
@keyframes CTH-in{from{opacity:0}}
.CTH-yard{display:grid;grid-template-columns:repeat(3,196px);gap:14px;padding:16px;background:rgba(255,250,240,.6);border-radius:44px}
.CTH-yard.two{grid-template-columns:repeat(2,216px)}
.CTH-a{position:relative;width:100%;height:196px;border:0;padding:0 0 10px;border-radius:34px;background:radial-gradient(ellipse 47% 17% at 50% 85%,#ff9f6b 0 86%,${K} 88% 98%,transparent 100%);transition:transform .25s,opacity .3s,background .2s}
.CTH-a svg{width:158px;height:158px}
.CTH-a.on{background:#ffe680;box-shadow:inset 0 0 0 7px #ffb800}
.K3-root .CTH-a.g-locked,.K3-root .CTH-b.g-locked,.K3-root .CTH-rec .g-locked{opacity:1;filter:none}
.K3-root .CTH-a.off{opacity:.55}
.CTH-a.off svg{opacity:.35}
.CTH-a.off:after{content:'🏠';position:absolute;inset:0;font-size:92px;line-height:186px;text-align:center}
.CTH-yard.sec .CTH-a{height:176px}.CTH-yard.sec .CTH-a svg{width:140px;height:140px}.CTH-yard.sec .CTH-a.off:after{line-height:166px}
.CTH-four{display:flex;gap:10px;padding:14px;background:rgba(255,250,240,.6);border-radius:44px}
.CTH-four .CTH-a{width:186px}
.CTH-row{display:flex;gap:18px;justify-content:center;align-items:center}
.CTH-b{width:150px;height:150px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};padding:8px;transition:transform .2s,background .2s}
.CTH-b svg{width:100%;height:100%}
.CTH-b.on{background:#ffe680;transform:translateY(-8px)}
.CTH-chip{width:104px;height:104px;border-radius:50%;background:#fffaf0;border:6px solid ${K};padding:14px;box-sizing:border-box;transition:transform .2s,background .2s}
.CTH-chip svg{width:100%;height:100%;overflow:visible}
.CTH-col{display:flex;flex-direction:column;align-items:center;gap:6px;width:210px}
.CTH-slot{width:140px;height:140px;border-radius:32px;border:6px dashed #8d80ab;background:rgba(255,255,255,.8);display:flex;align-items:center;justify-content:center}
.CTH-slot.over{background:#fff1a8;border-color:#ffb800}
.CTH-tray{min-height:128px;min-width:400px;padding:8px 20px;gap:16px;background:#e8b877;border:6px solid ${K};border-radius:32px}
.CTH-t{width:112px;height:112px;border:0;background:none;padding:0;transition:background .2s;border-radius:24px}
.CTH-t svg{width:100%;height:100%;overflow:visible}
.CTH-rec{display:grid;grid-template-columns:repeat(3,170px);gap:12px 18px;padding:18px 26px;background:#fffaf0;border:6px solid ${K};border-radius:36px;box-shadow:0 9px 0 ${K}}
.CTH-rec>*{height:166px;border:0;background:#f3ead8;border-radius:28px;padding:10px;display:flex;align-items:center;justify-content:center}
.CTH-rec>span{background:none}
.CTH-rec svg{width:142px;height:142px}
`;
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><circle r="30"/><circle cx="36" cy="-14" r="36"/><circle cx="76" r="28"/><rect x="-4" y="4" width="84" height="24" rx="12"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfe9ff"/>${cloud(330, 80, 1)}${cloud(860, 60, 1.2)}<path d="M0 380Q320 260 640 370T1280 330V800H0z" fill="#b5e39a"/><path d="M0 520Q400 430 800 520T1280 490V800H0z" fill="#93d27a"/><g transform="translate(24 240)"><rect x="14" y="80" width="190" height="180" fill="#fffaf0" ${S}/><path d="M0 84L109 8 218 84z" fill="#ff7a5c" ${S}/><path d="M80 260V178h58v82z" fill="#8f63b8" ${S}/><rect x="28" y="118" width="40" height="40" fill="#c9efff" ${S}/><rect x="150" y="118" width="40" height="40" fill="#c9efff" ${S}/><path d="M109 74q-26-18-14-32 9-7 14 4 5-11 14-4 12 14-14 32z" fill="#fff"/></g><g stroke="${K}" stroke-width="4" fill="#fffaf0">${[1100, 1144, 1188, 1232].map(x => `<path d="M${x} 520V420l14-16 14 16V520z"/>`).join('')}<path d="M1090 446H1290V462H1090z"/><path d="M1090 488H1290V504H1090z"/></g><g fill="#fff">${[[1120, 640], [1210, 720], [1150, 760], [1240, 600], [300, 770], [700, 780]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/><circle cx="${x}" cy="${y}" r="4" fill="#ffd23f"/>`).join('')}</g></svg>`;

  function rounds(c, lv) {
    const btn = (k, tag = 'button') => { const e = G.el(tag, 'CTH-a', pic(A[k].e)); e._k = k; return e; };
    const partQ = k => () => {
      const ph = G.el('div', 'CTH-photo', photo(k));
      return c.choice({
        key: 'manh-' + k, label: `Tìm bộ phận còn thiếu của ${nm(k).toLowerCase()}`, scene: ph,
        options: [k, ...pick(Object.keys(PT).filter(x => x !== k), 2)].map(x => ({ x, ok: x === k, cls: 'pic', html: card(PT[x].m) })),
        ask: () => c.say([nm(k), P.photo]), explain: async o => { await c.say(PT[o.x].p); await c.lit(ph, P.part); }, brief: o => c.say(PT[o.x].p),
        after: async () => { ph.innerHTML = photo(k, true); G.sfx('pop'); await c.nap(400); await c.say(PT[k].p); },
      });
    };
    const POOL = {
      w: lv === 1 ? [['chim', 'buom', 'ong', 'vit'], ['cho', 'voi', 'rua', 'ca', 'meo', 'tho']] : [['chim', 'buom', 'ong', 'vit', 'canhcut', 'cu'], ['soc', 'ran', 'ca', 'rua', 'khi', 'bachtuoc', 'ho']],
      f: [['ca', 'camap', 'caheo'], ['vit', 'bachtuoc', 'canhcut', 'ran', 'casau', 'rua']],
      l: [['cho', 'meo', 'bo', 'ngua', 'tho', 'voi', 'huou', 'ho', 'casau', 'rua'], ['chim', 'vit', 'ran', 'ca', 'buom', 'bachtuoc', 'ong']],
    };
    const tapQ = t => () => {
      const n = lv === 1 ? 2 : 3, L = G.shuffle([...pick(POOL[t][0], n), ...pick(POOL[t][1], n)]), box = G.el('div', 'CTH-yard' + (lv === 1 ? ' two' : ''));
      const E = L.map(k => { const el = btn(k); box.appendChild(el); return { k, el, ok: !!A[k][t] }; });
      return c.tap({
        key: 'tim-' + t, label: `Tìm các con vật ${T[t].y.slice(0, -1)}`, scene: box, targets: E, reshuffle: () => G.shuffle(E).forEach(x => box.appendChild(x.el)),
        ask: () => c.say(P[t]), explain: x => c.lit(x.el, [nm(x.k), T[t].n]), found: x => c.say([nm(x.k), T[t].y]),
      });
    };
    // đưa từng món (hoặc từng bé) tới đúng con vật. slots: [con vật], toks: [{ id, a }]
    const matchQ = (food, who, extra) => () => {
      const need = k => food ? Object.keys(FEED).find(f => FEED[f].who.includes(k)) : k, ids = G.shuffle([...who.map(need), ...(extra || [])]);
      let tray, slots = [], toks = [];
      const inS = s => s.firstChild, tok = id => toks.find(t => t._id === id), home = t => tray.appendChild(t);
      const put = (t, s) => { if (inS(s) && inS(s) !== t) home(inS(s)); s.appendChild(t); };
      const go = (t, s) => { if (s === tray || (!s && t.parentNode !== tray)) return home(t); s = s || slots.find(x => !inS(x)); if (s) put(t, s); };
      return c.make({
        key: (food ? 'an-' : 'con-') + [...who].sort().join('-'), label: (food ? 'Đưa thức ăn cho ' : 'Tìm con cho ') + who.map(k => nm(k).toLowerCase()).join(', '),
        build(host, api) {
          const row = G.el('div', 'CTH-row'); tray = G.el('div', 'CTH-row CTH-tray');
          who.forEach(k => { const col = G.el('div', 'CTH-col'), s = G.el('div', 'CTH-slot'); s._k = k; s._a = btn(k, 'div'); col.append(s._a, s); row.appendChild(col); slots.push(s); });
          host.append(row, tray);
          toks = ids.map(id => { const t = G.el('button', 'CTH-t', pic(food ? FEED[id].e : BABY[id].a)); t._id = id; home(t); return api.drag(t, { targets: () => [...slots, tray], drop: s => s && go(t, s), tap: () => go(t) }); });
        },
        ready: () => slots.every(inS), check: () => slots.find(s => inS(s)._id !== need(s._k)) || true,
        reset: () => G.shuffle(toks).forEach(home), wrong: () => slots.forEach((s, i) => put(tok(need(who[(i + 1) % who.length])), s)),
        solve: async fast => { for (const s of slots) { const id = need(s._k); put(tok(id), s); if (!fast) { G.sfx('pop'); await c.lit(s._a, food ? [nm(s._k), FEED[id].y] : [BABY[id].n, P.of, nm(s._k)]); } } },
        ask: () => c.say(food ? P.feed : P.baby),
        explain: async s => {
          const id = inS(s)._id; s.classList.add('over');
          if (food) { await c.lit(s._a, [nm(s._k), P.nofeed]); await c.say([nm(s._k), FEED[need(s._k)].y]); } else { await c.lit(inS(s), [BABY[id].n, P.notof, nm(s._k)]); await c.say(BABY[id].y); }
          s.classList.remove('over');
        },
        after: async () => { for (const s of slots) await c.lit(s._a, food ? [nm(s._k), FEED[need(s._k)].y] : [BABY[s._k].n, P.of, nm(s._k)]); },
      });
    };
    const homeSort = (bins, items) => () => c.sort({
      key: 've-nha-' + lv, label: 'Đưa con vật về đúng nơi ở', skill: 'kh.traidat', scene: G.el('div', '', VAN),
      bins: bins.map(b => ({ id: b, html: card(H[b].a, H[b].t) })), items: items.map(([k, bin]) => ({ k, bin, html: face(k) })),
      ask: () => c.say(P.home), show: it => c.say(nm(it.k)),
      explain: async (it, b, api) => { await c.say(HOME[b.id].no); await c.lit(api.el, [nm(it.k), HOME[it.bin].y]); }, brief: it => c.say([nm(it.k), HOME[it.bin].y]),
      after: () => c.say(P.homeOk),
    });
    const homeQ = k => () => {
      const box = G.el('div', 'CTH-yard'); box.style.cssText = 'grid-template-columns:380px'; const el = btn(k, 'div'); el.style.height = '330px'; el.firstChild.style.cssText = 'width:290px;height:290px'; box.appendChild(el);
      return c.choice({
        key: 'nha-' + k, label: `Nơi ở của ${nm(k).toLowerCase()}`, skill: 'kh.traidat', scene: box,
        options: ['rung', 'samac', 'bang'].map(h => ({ h, ok: h === A[k].h, cls: 'pic', html: card(H[h].a, H[h].t) })),
        ask: () => c.say([nm(k), P.where]), explain: async o => { await c.say(HOME[o.h].no); await c.lit(el, [nm(k), k === 'khi' ? P.climb : HOME[A[k].h].y]); }, brief: o => c.say(HOME[o.h].no),
        after: () => c.say([nm(k), HOME[A[k].h].y]),
      });
    };
    // soi răng để đoán thức ăn
    const teethQ = () => {
      const box = G.el('div'); box.style.cssText = 'width:360px;height:210px';
      const L = [...pick(['bo', 'ngua', 'cuu', 'tho', 'voi', 'huou', 'lacda'], 2), ...pick(['ho', 'sutu', 'soi', 'casau', 'camap'], 2), one(['bo', 'ngua', 'sutu', 'soi'])].filter((k, i, a) => a.indexOf(k) === i);
      return c.sort({
        key: 'soi-rang', label: 'Nhìn răng đoán thức ăn', scene: box, bins: [{ id: 'p', html: card('🌿', 'Ăn cỏ') }, { id: 'm', html: card('🥩', 'Ăn thịt') }], items: L.map(k => ({ k, bin: A[k].d, html: face(k) })),
        ask: () => c.say([P.teeth, P.teeth2]), show: (it) => { box.innerHTML = teeth(it.bin === 'm'); return c.say(nm(it.k)); },
        explain: async it => { await c.lit(box, [nm(it.k), TOOTH[it.bin]]); }, after: () => c.say(P.teeth2),
      });
    };
    const growQ = k => () => {
      const B = BABY[k], box = G.el('div', 'CTH-yard'); box.style.cssText = 'grid-template-columns:340px'; const el = G.el('div', 'CTH-a', pic(B.a)); el.style.height = '320px'; el.firstChild.style.cssText = 'width:240px;height:240px;margin-top:20px'; box.appendChild(el);
      return c.choice({
        key: 'lon-' + k, label: `${B.n} lớn lên thành ${nm(k).toLowerCase()}`, scene: box, options: [k, ...pick(B.no, 2)].map(x => ({ x, ok: x === k, cls: 'pic', html: card(A[x].e) })),
        ask: () => c.say([B.n, P.grow]), explain: async o => { await c.say([P.chose, nm(o.x)]); await c.lit(el, B.y); }, brief: () => c.say(B.y),
        after: async card => { el.innerHTML = card.querySelector('.K3-p').innerHTML; el.firstChild.style.cssText = 'width:290px;height:290px'; G.sfx('pop'); await c.say([B.n, P.into, nm(k)]); },
      });
    };
    const aliveQ = () => {
      const L = [one(['cay', 'hoa']), one(['rua', 'ca']), 'gau', ...pick(['oto', 'may', 'dongho'], 2)];
      return c.sort({
        key: 'vat-song', label: 'Vật sống và vật không sống', scene: G.el('div', 'Q-who', '🦊'), bins: [{ id: 1, html: card('🌱', 'Sống') }, { id: 0, html: card(STONE, 'Không sống') }], items: L.map(k => ({ k, bin: LV[k].v, html: card(LV[k].e) })),
        ask: () => c.say([P.alive, P.alive2]), show: it => c.say(LV[it.k].n), explain: (it, b, api) => c.lit(api.el, [LV[it.k].n, LVY[LV[it.k].y]]), after: () => c.say(P.alive2),
      });
    };
    // tìm bạn lạc nhóm và chỉ ra điều ba bạn kia cùng có
    const oddQ = t => () => {
      const [grp, out] = { w: [['chim', 'buom', 'ong', 'vit', 'canhcut', 'cu', 'ga'], ['soc', 'meo', 'ran', 'ca', 'rua']], f: [['ca', 'camap', 'caheo'], ['vit', 'canhcut', 'casau', 'rua', 'bachtuoc']], l: [['voi', 'rua', 'ho', 'casau', 'tho', 'ngua', 'lacda'], ['chim', 'vit', 'ran', 'canhcut', 'ca']] }[t];
      const odd = one(out), L = G.shuffle([...pick(grp, 3), odd]); let E = [], B = [], p = null, b = null;
      const set = (x, y) => { p = x; b = y; E.forEach(e => e.classList.toggle('on', e._k === p)); B.forEach(e => e.classList.toggle('on', e._t === b)); };
      const others = () => L.filter(k => k !== p), el = k => E.find(e => e._k === k);
      return c.make({
        key: 'lac-' + t, label: `Bạn lạc nhóm: ba bạn kia ${T[t].y.slice(0, -1)}`,
        build(host, api) {
          const r = G.el('div', 'CTH-four'), q = G.el('div', 'CTH-row'); host.append(r, q);
          E = L.map(k => { const e = btn(k); r.appendChild(e); return api.on(e, () => set(k, b)); });
          B = G.shuffle(['w', 'f', 'l']).map(x => { const e = G.el('button', 'CTH-b', pic(T[x].a)); e._t = x; q.appendChild(e); return api.on(e, () => set(p, x)); });
        },
        ready: () => p && b, check: () => A[p][b] ? 'same' : others().every(k => A[k][b]) || 'all3',
        reset: () => set(null, null), wrong: () => set(L.find(k => k !== odd), t),
        solve: async fast => { set(odd, null); if (!fast) { G.sfx('pop'); await c.say([nm(odd), T[t].n]); } set(odd, t); if (!fast) { G.sfx('pop'); for (const k of others()) await c.lit(el(k), [nm(k), T[t].y]); } },
        ask: () => c.say([P.odd, P.odd2]),
        explain: async r => { if (r === 'same') { await c.lit(el(p), [nm(p), T[b].y]); if (b === t) await c.say(P.same); else await c.say(P.all3); } else { const k = others().find(x => !A[x][b]); await c.lit(el(k), [nm(k), T[b].n]); await c.say(P.all3); } },
        after: async () => { await c.lit(el(odd), [nm(odd), T[t].n]); for (const k of others()) await c.lit(el(k), [nm(k), T[t].y]); },
      });
    };
    // bạn bí mật: loại dần theo manh mối. Manh mối: 'w' | '-w' | 'h:rung' | 'd:p' ...
    const fit = (k, q) => { const a = A[k]; if (k === 'canhcut' && q === 'h:bien') return null; /* cánh cụt cũng bơi dưới biển */ if (q[1] === ':') return a[q[0]] == null ? null : a[q[0]] === q.slice(2); const v = a[q.slice(-1)]; return v == null ? null : !!v === (q[0] !== '-'); };
    const fact = (k, q) => q[1] !== ':' ? T[q.slice(-1)][A[k][q.slice(-1)] ? 'y' : 'n'] : q[0] === 'h' ? HOME[A[k].h].y : TOOTH[A[k].d];
    const chip = q => q[1] === ':' ? (q[0] === 'h' ? H[q.slice(2)].a : FOODB[q.slice(2)]) : T[q.slice(-1)].a + (q[0] === '-' ? NO : '');
    const usedS = [];
    const secret = n => {
      const CL = ['w', '-w', 'f', '-f', 'l', '-l', 'h:rung', 'h:bien', 'h:trai', 'd:p', 'd:m'], all = Object.keys(A).filter(k => !['sutu', 'ech', 'soi'].includes(k));
      for (let i = 0; i < 4000; i++) {
        const s = one(all), Q = pick(CL.filter(q => fit(s, q)), n), bad = k => Q.some(q => fit(k, q) === false);
        if (usedS.includes(s) || Q.length < n || Q.filter(q => q[0] === '-').length >= n) continue;
        const rest = pick(all.filter(k => k !== s && bad(k)), 5);
        // 2 manh mối: thiếu cái nào cũng chưa đoán ra. 3 manh mối: mỗi cái nghe thêm lại loại được ít nhất một bạn
        if (Q.every((q, j) => rest.some(k => fit(k, q) === false && (n === 2 ? Q : Q.slice(0, j)).every(z => z === q || fit(k, z))))) { usedS.push(s); return { s, Q, L: G.shuffle([s, ...rest]) }; }
      }
      return { s: 'ga', Q: ['w', 'h:trai'], L: G.shuffle(['ga', 'cu', 'bo', 'ho', 'canhcut', 'cuu']) };
    };
    const secretQ = n => () => {
      const { s, Q, L } = secret(n); let E = [], C = [];
      const off = e => e.classList.contains('off'), hide = (e, v) => e.classList.toggle('off', v), clue = k => Q.find(q => fit(k, q) === false), clues = async () => { for (let i = 0; i < Q.length; i++) await c.lit(C[i], [P.is, fact(s, Q[i])]); };
      const tell = async e => { const q = clue(e._k), x = C[Q.indexOf(q)]; x.classList.add('Q-lit'); await c.lit(e, [nm(e._k), fact(e._k, q)]); x.classList.remove('Q-lit'); };
      return c.make({
        key: 'bi-mat-' + s, label: `Đoán ${nm(s).toLowerCase()} theo ${Q.length} manh mối`,
        build(host, api) {
          const r = G.el('div', 'CTH-row'), g = G.el('div', 'CTH-yard sec'); host.style.gap = '10px'; host.append(r, g);
          C = Q.map(q => { const e = G.el('div', 'CTH-chip', pic(chip(q))); r.appendChild(e); return e; });
          E = L.map(k => { const e = btn(k); g.appendChild(e); return api.on(e, () => hide(e, !off(e))); });
        },
        ready: () => E.some(off), check: () => off(E.find(e => e._k === s)) ? 'lost' : E.filter(e => !off(e)).length > 1 ? 'more' : true,
        reset: () => E.forEach(e => hide(e, false)), wrong: () => E.forEach((e, i) => hide(e, n === 2 ? e._k === s : e._k !== s && e !== E.find(x => x._k !== s))),
        solve: async fast => { for (const e of E) if (e._k !== s) { if (!fast) { await tell(e); G.sfx('pop'); } hide(e, true); } },
        ask: async () => { await c.say(P.sec); await clues(); await c.say(P.sec2); },
        explain: async r => { await c.say(P[r]); if (r === 'more') await tell(E.find(e => !off(e) && e._k !== s)); else await clues(); }, brief: r => c.say(P[r]),
        after: () => c.lit(E.find(e => e._k === s), [nm(s), P.found]),
      });
    };
    // hồ sơ Cáo ghi: con vật · nơi ở · thức ăn, có hai ô sai
    const recordQ = () => {
      const L = G.shuffle([one(['bo', 'ngua', 'cuu']), one(['ho', 'camap', 'soi']), one(['huou', 'lacda'])]), box = G.el('div', 'CTH-rec'), badH = one(L), badD = one(L.filter(k => k !== badH)), X = [];
      const put = (x, v) => { x.el.innerHTML = pic(x.t === 'h' ? H[v].a : FOODB[v]); };
      L.forEach(k => { box.appendChild(G.el('span', '', pic(A[k].e))); ['h', 'd'].forEach(t => { const x = { k, t, ok: k === (t === 'h' ? badH : badD), el: G.el('button', '') }; put(x, !x.ok ? A[k][t] : t === 'd' ? (A[k].d === 'p' ? 'm' : 'p') : one({ trai: ['samac', 'bang', 'bien'], samac: ['bang', 'bien'], rung: ['bien'], bien: ['samac', 'rung'] }[A[k].h])); box.appendChild(x.el); X.push(x); }); });
      const say = x => [nm(x.k), x.t === 'h' ? HOME[A[x.k].h].y : TOOTH[A[x.k].d]];
      return c.tap({
        key: 'ho-so', label: 'Tìm ô sai trong hồ sơ con vật', scene: box, targets: X, ask: () => c.say([P.rec, P.rec2]),
        reshuffle: () => { const rows = L.map((_, i) => [...box.children].slice(i * 3, i * 3 + 3)); [rows[1], rows[2], rows[0]].flat().forEach(e => box.appendChild(e)); },
        explain: x => c.lit(x.el, [...say(x), P.recOk]), found: async x => { await c.nap(300); put(x, A[x.k][x.t]); await c.say(say(x)); },
      });
    };
    if (lv === 1) {
      const [a, b] = pick(Object.keys(PT), 2), cow = one(['bo', 'tho', 'ngua']), [w, ex] = one([[['meo', cow], 'hat'], [['soc', cow], 'ca'], [['meo', 'khi'], 'co']]);
      return [partQ(a), tapQ('w'), matchQ(true, G.shuffle(w), [ex]), partQ(b), homeSort(['nuoc', 'can'], [...pick(['ca', 'cavoi', 'caheo', 'bachtuoc'], 2).map(k => [k, 'nuoc']), ...pick(['cho', 'meo', 'ngua', 'voi', 'khi'], 2).map(k => [k, 'can'])])];
    }
    if (lv === 2) {
      const g = one(['ech', 'buom', 'ga']), kids = [...pick(['ech', 'buom', 'ga'].filter(k => k !== g), 2), one(['bo', 'meo', 'cho'])];
      return [tapQ(one(['w', 'f', 'l'])), matchQ(false, G.shuffle(kids)), teethQ, growQ(g), homeSort(['bien', 'rung', 'trai'], [...pick(['camap', 'caheo', 'cavoi', 'bachtuoc'], 2).map(k => [k, 'bien']), ...pick(['ho', 'khi', 'huou', 'soc'], 2).map(k => [k, 'rung']), [one(['bo', 'ngua', 'cuu', 'ga']), 'trai']]), homeQ(one(['lacda', 'canhcut', 'khi']))];
    }
    const [o1, o2] = pick(['w', 'f', 'l'], 2);
    return [oddQ(o1), secretQ(2), aliveQ, recordQ, oddQ(o2), secretQ(3)];
  }

  G.Q.add({
    id: 'congthu', area: 'kh', skill: 'kh.dongvat', trains: ['kh.giacquan', 'kh.traidat'],
    title: 'Trạm Cứu Hộ Thú', icon: '🏥', who: '🦊',
    story: (h, s) => `${h} ơi, ${s} ơi! Nhiều bạn thú bị lạc đường. Giúp Cáo đưa các bạn về nhà với!`,
    goals: ['Mình xem các bạn thú có gì, ăn gì, sống ở đâu nhé.', 'Mình tìm thức ăn, tìm mẹ và tìm nhà cho các bạn nhé.', 'Thử thách khó đây! Mình làm thám tử thú rừng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.values(A).map(a => a.n), ...Object.values(T).flatMap(t => [t.y, t.n]), ...Object.values(HOME).flatMap(x => [x.no, x.y]), ...Object.values(TOOTH), ...Object.values(FEED).map(x => x.y), ...Object.values(PT).map(x => x.p), ...Object.values(BABY).flatMap(x => [x.n, x.y]), ...Object.values(LV).map(x => x.n), ...Object.values(LVY)])],
  });
})();


// ===== Nhiệm vụ "Ống Nhòm Bí Mật" (danglam) — nghe câu "He is running." rồi tìm đúng bạn đang làm việc đó =====
(function () {
const { EN, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
G.learn.SKILLS['en.dangla'] = 'Ai đang làm gì (tiếng Anh)';

// ---- hình các bạn, khung 100x100 ----
const W = {
  boy: { p: 'He', skin: '#ffd2a8', top: '#3f8fff', leg: '#ffd2a8', shoe: '#e2403a' }, girl: { p: 'She', skin: '#ffd9b8', top: '#ff6fa5', leg: '#ffd9b8', shoe: '#8a5cff' },
  cat: { p: 'It', skin: '#ffab4a', top: '#ffab4a', leg: '#ffab4a' }, mon: { p: 'It', skin: '#8fdc6a', top: '#8fdc6a', leg: '#8fdc6a' }, both: { p: 'They' },
};
const line = pts => 'M' + pts.map(p => p.join(' ')).join('L');
const el = s => { const [x, y, a, b, f] = s.split(' '); return `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${S}/>`; }, sh = (d, f) => `<path d="${d}" fill="${f}" ${S}/>`;
const tube = (d, w, col) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// mảnh cử động: xoay quanh (x, y), hoặc trôi (dx, dy); chỉ chạy khi có class go
const sw = (x, y, a, t, s) => `<g class="DL-sw" style="transform-origin:${x}px ${y}px;--a:${a}deg;--t:${t}s">${s}</g>`;
const mv = (x, y, t, s) => `<g class="DL-mv" style="--x:${x}px;--y:${y}px;--t:${t}s">${s}</g>`;
const txt = (s, x, y, z, c) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="900" fill="${c}" stroke="${K}" stroke-width="1.2" text-anchor="middle">${s}</text>`;

function head(w, x, y, o = {}) {
  const c = W[w].skin, hair = w === 'boy' ? '#5a3a22' : '#7a3b1e';
  const eyes = o.shut ? `<path d="M-9 0q3 4 6 0M3 0q3 4 6 0" fill="none" ${S} stroke-width="2.4"/>` : w === 'mon' ? `<circle cy="-3" r="7" fill="#fff" ${S} stroke-width="2.4"/><circle cy="${o.down ? 0 : -3}" r="3.2" fill="${K}"/>` : `<circle cx="-5" cy="${o.down ? 2 : 0}" r="2.3" fill="${K}"/><circle cx="5" cy="${o.down ? 2 : 0}" r="2.3" fill="${K}"/>`;
  const mouth = o.open ? `<ellipse cy="8.5" rx="4" ry="4.4" fill="#c22f3a" ${S} stroke-width="2"/>` : `<path d="M-4 7q4 4 8 0" fill="none" ${S} stroke-width="2.4"/>`;
  const back = { boy: `<circle cx="-14" cy="1" r="3.4" fill="${c}" ${S}/><circle cx="14" cy="1" r="3.4" fill="${c}" ${S}/>`, girl: `<ellipse cx="-18" cy="6" rx="5.5" ry="10" transform="rotate(14 -18 6)" fill="${hair}" ${S}/><ellipse cx="18" cy="6" rx="5.5" ry="10" transform="rotate(-14 18 6)" fill="${hair}" ${S}/>`, cat: `<path d="M-13-5L-13-20L-3-13ZM13-5L13-20L3-13Z" fill="${c}" ${S}/>`, mon: sh('M-10-8L-14-21L-3-13ZM10-8L14-21L3-13Z', '#ffd23f') }[w];
  const top = { boy: `<path d="M-14-1Q-16-17 0-17T14-1Q9-9 4-7L1-10L-3-6L-6-9Q-11-7-14-1Z" fill="${hair}" ${S}/>`, girl: `<path d="M-14 0Q-15-17 0-17T14 0Q10-9 0-10T-14 0Z" fill="${hair}" ${S}/><path d="M-15-4l-8-5v9zM-15-4l6-6 1 7zM15-4l8-5v9zM15-4l-6-6-1 7z" fill="#ffd23f" ${S} stroke-width="2"/>`, cat: `<path d="M-3-13v5M3-13v5" ${S} stroke-width="2.4"/><path d="M-2 3.500h4l-2 2z" fill="#ff6f8f" ${S} stroke-width="1.6"/><path d="M-10 4l-9-1M-10 7l-8 2M10 4l9-1M10 7l8 2" ${S} stroke-width="1.8"/>`, mon: '' }[w];
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0})">${back}<circle r="14" fill="${c}" ${S}/>${eyes}${mouth}${top}</g>`;
}
const ball = `${el('84 70 10 10 #fff')}<path d="M84 65l5 4-2 5h-6l-2-5z" fill="${K}"/>`;
const wheel = x => sw(x, 77, 360, .9, `<circle cx="${x}" cy="77" r="15" fill="#fff" fill-opacity=".6" stroke="${K}" stroke-width="4.5"/><path d="M${x - 13} 77h26M${x} 64v26" stroke="#8d80ab" stroke-width="2"/>`).replace('DL-sw', 'DL-spin');
const kite = `${sh('M82 4L95 18L82 36L69 18Z', '#ff5c6c')}<path d="M82 4V36M69 18H95" ${S} stroke-width="2"/><path d="M82 36q8 6 0 12t2 12" fill="none" stroke="#ffb800" stroke-width="3.5"/>`;
const wave = (y, c) => `<path d="M2 ${y}q6-7 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0V92q0 5-5 5H7q-5 0-5-5Z" fill="${c}" ${S}/>`;
// h đầu, n cổ, b hông; aB aF tay sau, tay trước; lB lF chân; s* = [góc, giây]; back, mid (che thân), held (cầm ở tay trước), over
const POSE = {
  stand: { h: [50, 30], n: [50, 46], b: [50, 66], aB: [[44, 50], [36, 60], [34, 70]], aF: [[56, 50], [64, 60], [66, 70]], lB: [[46, 68], [45, 90]], lF: [[54, 68], [55, 90]] },
  running: { h: [60, 24], n: [56, 41], b: [46, 60], aB: [[54, 45], [41, 50], [34, 40]], aF: [[55, 45], [64, 55], [76, 48]], lB: [[45, 62], [36, 75], [19, 74]], lF: [[47, 62], [63, 68], [60, 87]], sA: [34, .3], sL: [38, .3], back: `<path d="M3 30h18M0 44h16M4 58h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="90" r="5" fill="#fff" ${S} stroke-width="2"/><circle cx="24" cy="92" r="4" fill="#fff" ${S} stroke-width="2"/>`, bob: [4, -5, .3] },
  eating: { h: [50, 28], n: [50, 44], b: [50, 66], o: { open: 1 }, aB: [[44, 49], [30, 56], [28, 64]], aF: [[56, 49], [76, 54], [68, 40]], sF: [16, .4], held: `${el('65 37 7.5 7.5 #ff3f4f')}<path d="M65 30q1-5 5-6" fill="none" ${S}/>`, back: `<path d="M34 40V92M66 40V92" ${S} stroke-width="5"/>`, over: `<path d="M16 72V94M84 72V94" ${S} stroke-width="6"/><rect x="5" y="66" width="90" height="9" rx="4" fill="#e6a35c" ${S}/>${el('32 64 18 4 #fff')}${sh('M18 60a14 14 0 0 1 28 0z', '#ff5c6c')}<path d="M18 60h28" stroke="#4fc46a" stroke-width="4"/>` },
  reading: { h: [50, 25], n: [50, 42], b: [50, 72], o: { down: 1 }, lB: [[46, 76], [24, 82], [46, 91]], lF: [[54, 76], [76, 82], [54, 91]], both: 1, sA: [4, .9], mid: `${sh('M50 53Q36 44 20 49L18 45V72Q36 68 50 77Q64 68 82 72V45L80 49Q64 44 50 53Z', '#fff')}${sh('M50 56Q34 48 17 52V77Q34 72 50 81Q66 72 83 77V52Q66 48 50 56Z', '#e2403a')}<path d="M50 56V81" ${S}/>${txt('A', 33, 71, 15, '#ffd23f')}${txt('B', 67, 71, 15, '#ffd23f')}`, aB: [[43, 47], [22, 54], [18, 66]], aF: [[57, 47], [78, 54], [82, 66]], bob: [0, -3, .9] },
  swimming: { h: [58, 44], n: [52, 60], b: [28, 66], back: wave(52, '#8fdcff'), aB: [[48, 62], [40, 76], [26, 80]], aF: [[60, 58], [74, 36], [90, 50]], sF: [40, .5], lB: [[26, 66], [10, 60]], lF: [[26, 68], [12, 74]], sL: [14, .3], cap: 1, over: wave(64, '#3fb0f5').replace('fill=', 'fill-opacity=".82" fill=') + `<path d="M14 84q6-6 12 0t12 0M56 84q6-6 12 0t12 0" fill="none" stroke="#dff6ff" stroke-width="3" stroke-linecap="round"/>` + mv(0, -7, .3, `<path d="M8 50l-4-10M15 48v-12M22 50l5-9" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`), bob: [3, 2, .5] },
  drawing: { h: [30, 30], n: [31, 46], b: [31, 67], lB: [[28, 69], [27, 90]], lF: [[35, 69], [37, 90]], aB: [[26, 50], [14, 58], [16, 68]], aF: [[37, 50], [48, 57], [60, 48]], sF: [13, .25], held: tube('M59 49L70 37', 5, '#8a5cff'), back: `${tube('M62 62L54 95M88 62L96 95M75 60V90', 3, '#d9a066')}<rect x="52" y="14" width="46" height="50" rx="3" fill="#fff" ${S}/><circle cx="89" cy="24" r="5" fill="#ffd23f"/><path d="M74 44L84 34L94 44V57H74Z" fill="#ff8a5c" ${S} stroke-width="2"/><path d="M56 36q5-8 10 0" fill="none" stroke="#8a5cff" stroke-width="3"/>` },
  singing: { h: [48, 30], n: [48, 47], b: [48, 68], o: { open: 1 }, lB: [[44, 70], [42, 88]], lF: [[52, 70], [55, 88]], aB: [[42, 51], [26, 48], [16, 34]], aF: [[54, 51], [70, 58], [62, 47]], sB: [18, .5], held: `<path d="M63 52L56 42" stroke="${K}" stroke-width="7" stroke-linecap="round"/>${el('55 41 5.5 5.5 #8d96a9')}`, back: el('48 92 38 6 #b58cff'), over: mv(4, -9, .5, txt('♪', 80, 34, 26, '#ff5c6c')) + mv(-4, -8, .6, txt('♫', 88, 62, 24, '#8a5cff') + txt('♪', 14, 22, 22, '#ffb800')), bob: [0, -2, .5] },
  ball: { h: [40, 24], n: [42, 40], b: [40, 60], lB: [[38, 62], [35, 76], [32, 90]], lF: [[42, 62], [56, 69], [69, 74]], aB: [[38, 44], [24, 48], [14, 40]], aF: [[46, 44], [58, 49], [66, 40]], sF: [18, .4], sK: [-34, .4], over: mv(9, -26, .4, ball) + `<path d="M76 52q8-6 14-4M96 56l3 6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>` },
  bike: { h: [56, 21], n: [51, 38], b: [38, 53], back: wheel(22) + wheel(78) + tube('M22 77L38 60L66 58L48 78H22M38 60L48 78M78 77L68 48', 4, '#e2403a') + `<path d="M29 60h16M64 46h11" ${S} stroke-width="6"/>`, lB: [[39, 55], [54, 64], [45, 82]], lF: [[40, 55], [57, 62], [51, 76]], sL: [10, .3], aB: [[52, 42], [60, 52], [72, 47]], aF: [[51, 42], [58, 53], [70, 47]], bob: [0, -2, .3] },
  kite: { h: [30, 40], n: [30, 55], b: [30, 71], lB: [[27, 73], [26, 91]], lF: [[33, 73], [35, 91]], aB: [[25, 58], [15, 66], [17, 75]], aF: [[35, 58], [48, 54], [54, 42]], sF: [10, .7], over: mv(-6, 5, .7, `<path d="M54 42Q72 44 82 20" fill="none" stroke="${K}" stroke-width="2"/>${kite}`) },
};
const BED = w => `${tube('M6 38V94M94 60V94', 4, '#d9a066')}<rect x="6" y="70" width="88" height="15" rx="4" fill="#fff" ${S}/><rect x="10" y="54" width="36" height="17" rx="8" fill="#dff3ff" ${S}/>${head(w, 29, 52, { shut: 1, rot: -18 })}${mv(0, -3, 1.1, `<path d="M40 82V68Q44 52 62 54Q92 54 94 72V82Z" fill="${W[w].top === W[w].skin ? '#8a7bff' : W[w].top}" ${S}/><path d="M56 56V81M74 57V81" stroke="#fff" stroke-width="5" opacity=".6"/>`)}${mv(3, -6, 1.1, txt('z', 52, 40, 18, '#fff') + txt('Z', 66, 28, 24, '#fff') + txt('Z', 84, 18, 30, '#fff'))}`;
function fig(w, a) {
  if (a === 'sleeping') return BED(w);
  const p = POSE[a], c = W[w], kid = w === 'boy' || w === 'girl';
  const end = l => l[l.length - 1];
  const arm = (l, s, held = '') => sw(...l[0], s ? s[0] : 0, s ? s[1] : 1, tube(line(l), 6, c.skin) + held + `<circle cx="${end(l)[0]}" cy="${end(l)[1]}" r="4.5" fill="${c.skin}" ${S} stroke-width="2.4"/>`);
  const leg = (l, s) => l ? sw(...l[0], s ? s[0] : 0, s ? s[1] : 1, tube(line(l), 7, c.leg) + `<ellipse cx="${end(l)[0] + 2}" cy="${end(l)[1] + 1}" rx="6.5" ry="4.5" fill="${c.shoe || c.skin}" ${S} stroke-width="2.4"/>`) : '';
  const neg = s => s && [-s[0], s[1]], [bx, by] = p.b;
  const tail = w === 'cat' ? tube(`M${bx - 6} ${by}Q${bx - 24} ${by + 6} ${bx - 26} ${by - 14}`, 4, c.skin) : '';
  const skirt = w === 'girl' && p.lF ? `<path d="M${bx - 9} ${by - 7}H${bx + 9}L${bx + 15} ${by + 9}Q${bx} ${by + 14} ${bx - 15} ${by + 9}Z" fill="${c.top}" ${S}/>` : w === 'boy' && p.lF ? `<path d="M${bx - 9} ${by - 2}H${bx + 9}L${bx + 10} ${by + 9}H${bx - 10}Z" fill="#2f4f9f" ${S}/>` : '';
  const aB = arm(p.aB, p.sB || p.sA), aF = arm(p.aF, p.sF || neg(p.sA), p.held);
  const body = `${p.both ? '' : aB}${tail}${leg(p.lB, p.sL)}${a === 'bike' ? '' : leg(p.lF, p.sK || neg(p.sL))}${tube(line([p.n, p.b]), 15, c.top)}${skirt}${a === 'bike' ? leg(p.lF, neg(p.sL)) : ''}${kid ? '' : `<ellipse cx="${(p.n[0] + bx) / 2}" cy="${(p.n[1] + by) / 2 + 3}" rx="5" ry="8" fill="#fff" opacity=".6"/>`}${head(w, ...p.h, p.o)}${p.mid || ''}${p.both ? aB : ''}${aF}`;
  return (p.back || '') + (p.bob ? mv(...p.bob, body) : body) + (p.over || '');
}
const svg = (w, a) => w === 'both' ? `<svg viewBox="0 0 196 100"><g>${fig('boy', a)}</g><g transform="translate(96 0)">${fig('girl', a)}</g></svg>` : pic(fig(w, a));
const face = w => w === 'both' ? `<g transform="translate(26 58) scale(1.36)">${head('boy', 0, 0)}${head('girl', 29, 0)}</g>` : `<g transform="translate(50 56) scale(2.2)">${head(w, 0, 0)}</g>`;
const em = e => `<text x="50" y="82" text-anchor="middle" font-size="84">${e}</text>`;
const PROP = { running: em('👟'), sleeping: `<path d="M8 26V90M92 56V90" ${S} stroke-width="8"/><rect x="8" y="58" width="84" height="22" rx="6" fill="#8a7bff" ${S}/><rect x="13" y="42" width="30" height="18" rx="8" fill="#fff" ${S}/>${txt('Z', 72, 40, 34, '#ffd23f')}`, eating: em('🍎'), reading: em('📖'), swimming: wave(34, '#8fdcff') + wave(58, '#3fb0f5'), drawing: em('🖍️'), singing: em('🎤'), ball: em('⚽'), bike: em('🚲'), kite: `<g transform="translate(-82 -4) scale(1.6)">${kite}</g>` };

// ---- câu ----
const ING = { ...Object.fromEntries('running sleeping eating reading swimming drawing singing'.split(' ').map(x => [x, x])), ball: 'kicking a ball', bike: 'riding a bike', kite: 'flying a kite' };
const VI = { running: 'chạy', sleeping: 'ngủ', eating: 'ăn', reading: 'đọc sách', swimming: 'bơi', drawing: 'vẽ', singing: 'hát', ball: 'đá bóng', bike: 'đạp xe', kite: 'thả diều' };
const ACT = Object.keys(ING), DUO = ACT.slice(0, 7);  // hai bạn: bỏ việc cần số nhiều
const be = p => p === 'They' ? 'are' : 'is', is = (p, a) => `${p} ${be(p)} ${ING[a]}.`, isnt = (p, a) => `${p} ${be(p)}n't ${ING[a]}.`;
const ei = (p, a) => EN(is(p, a));
const what = p => `What ${be(p)} ${p.toLowerCase()} doing?`, ask1 = (p, a) => `Is ${p.toLowerCase()} ${ING[a]}?`, yes = p => `Yes, ${p.toLowerCase()} is.`, no = p => `No, ${p.toLowerCase()} isn't.`;
const NO = { He: "isn't", She: "isn't", It: "isn't", They: "aren't" };
const mean = a => `Từ này nghĩa là đang ${VI[a]}.`;
const WHO = { He: 'Từ này chỉ một bạn trai.', She: 'Từ này chỉ một bạn gái.', It: 'Từ này chỉ con vật hoặc quái.', They: 'Từ này chỉ nhiều bạn.' };
const P = {
  drag: 'Con kéo ống nhòm để tìm nhé.', touch: 'Thấy đúng bạn thì con chạm vào.', find: 'Con nghe rồi tìm nhé.', here: 'Bạn này thì', no: 'Từ này nghĩa là không.', other: 'Con tìm bạn đang làm việc khác nhé.',
  pic: 'Con nghe rồi chọn tranh nhé.', yn: 'Con nhìn tranh rồi trả lời nhé.', dir: 'Con làm đạo diễn. Con chọn bạn và việc nhé.', who: 'Con nghe xem câu nói về ai nhé.', act: 'Con nghe xem bạn ấy làm gì nhé.',
  gift: 'Món này gửi cho ai? Con nghe nhé.', tf: 'Câu này đúng hay sai với tranh?', look: 'Con nhìn lại tranh nhé.', end: 'Con tìm ra hết rồi! Thám tử giỏi quá!',
};
const acts = (n, from = ACT) => { let a; do a = any(from, n); while (a.includes('ball') && a.includes('running')); return a; };

const CSS = `
.DL-sw,.DL-mv,.DL-spin{transform-box:view-box}
.go .DL-sw,.go .DL-mv{animation:DL-sw var(--t) ease-in-out infinite alternate}.go .DL-mv{animation-name:DL-mv}.go .DL-spin{animation:DL-spin var(--t) linear infinite}
@keyframes DL-sw{to{transform:rotate(var(--a))}}@keyframes DL-mv{to{transform:translate(var(--x),var(--y))}}@keyframes DL-spin{to{transform:rotate(360deg)}}
.DL-park{position:relative;width:820px;height:640px;border-radius:40px;border:7px solid ${K};box-sizing:border-box;overflow:hidden;touch-action:none;cursor:grab}
.DL-park>svg{position:absolute;left:0;top:0;width:100%;height:100%}
.DL-t{position:absolute;width:176px;height:176px;left:0;top:0;transition:transform .4s}.DL-t.two{width:270px;height:140px}
.DL-t svg,.DL-fig svg,.DL-b svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.q_danglam3 .DL-t.g-locked{opacity:1;filter:none}.q_danglam3 .DL-t.found{outline:0;background:radial-gradient(#fff9b8 40%,#fff9b800 72%)}
.DL-park>.DL-lens{width:1700px;height:1340px;pointer-events:none;z-index:5;will-change:transform}
.DL-lens.sl{transition:transform .5s ease-out}
.DL-fig{width:250px;height:250px}.DL-fig.two{width:400px;height:206px}
.DL-pan{background:linear-gradient(#bfeaff 62%,#9be07a 62%);padding:14px 30px;gap:18px}
.DL-pan .DL-fig.s,.q_danglam3 .K3-card.pic .K3-p{width:176px;height:176px}
.q_danglam3 .K3-card.yn{width:290px;font-size:34px}.DL-m{font-size:62px;line-height:1;color:#2f9e3a}.DL-m.x{color:#e2403a}
.DL-dir{display:flex;gap:18px;align-items:center;margin-bottom:60px}
.DL-g{display:grid;grid-template-columns:104px;gap:14px}.DL-g.c2{grid-template-columns:104px 104px}
.DL-b{width:104px;height:104px;border-radius:26px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};padding:6px;box-sizing:border-box}
.DL-b.on{background:#ffe680;transform:translateY(4px);box-shadow:0 2px 0 ${K}}
.DL-st{width:320px;height:330px;box-sizing:border-box;border:7px solid ${K};border-radius:30px;background:repeating-linear-gradient(90deg,#d8344a 0 22px,#b92539 22px 44px) top/100% 54px no-repeat,linear-gradient(#bfeaff 74%,#e6a35c 74%);display:flex;align-items:flex-end;justify-content:center;padding:0 6px 22px;font-size:120px}
.DL-st .DL-fig.two{width:300px;height:154px}
`;
const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-9" y="0" width="18" height="50" fill="#a9643a" ${S}/>${sh('M-46-4q-14-34 18-44 6-34 40-24 34 0 32 34 18 30-16 38h-60q-16 2-14-4z', '#3fa653')}</g>`;
const PARK = `<svg viewBox="0 0 820 640" preserveAspectRatio="none"><path fill="#a9e4ff" d="M0 0h820v170H0z"/><circle cx="410" cy="50" r="32" fill="#ffd23f"/><path d="M0 130Q200 60 420 120T820 100V640H0Z" fill="#8fd86c"/><path d="M0 330Q260 250 480 320T820 300V640H0Z" fill="#7cca5a"/><path d="M-10 350Q280 280 460 345T830 330" fill="none" stroke="#f3dca2" stroke-width="38"/>${tree(270, 90, .9)}${tree(545, 84, .8)}${tree(780, 420, 1)}${[[60, 300], [330, 250], [620, 270], [250, 590], [500, 600], [40, 610]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff7a9c" stroke="#fff" stroke-width="5"/>`).join('')}</svg>`;
const EYES = 'M0-96A124 124 0 1 1 0 96A124 124 0 1 1 0-96Z';
const lensSvg = op => `<svg class="DL-lens" viewBox="-850 -670 1700 1340"><path fill-rule="evenodd" d="M-850-670H850V670H-850Z${EYES}" fill="#1b1440" fill-opacity="${op}"/><path d="${EYES}" fill="none" stroke="${K}" stroke-width="20"/><path d="${EYES}" fill="none" stroke="#ffb800" stroke-width="7"/><path d="M-160-72q-26 22-30 52" fill="none" stroke="#fff" stroke-width="9"/></svg>`;
const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><path fill="#3d3a78" d="M0 0h1280v800H0z"/><path d="M0 560Q300 470 640 560T1280 540V800H0Z" fill="#2f6b5c"/><circle cx="1130" cy="420" r="52" fill="#ffe9a8"/>${G.K3.stars(40, 500, 11)}<g opacity=".9">${tree(120, 480, 1.6)}${tree(1190, 620, 1.7)}</g></svg>`;
const TOP = [[140, 180], [410, 180], [680, 180]], LOW = [[130, 485], [370, 485], [590, 485]];

function rounds(c, lv) {
  const { say, nap } = c; let told = false;
  const F = (w, a, cls = '') => G.el('div', `DL-fig ${w === 'both' ? 'two' : ''} ${cls}`, svg(w, a));
  const gloss = a => say([EN(ING[a]), mean(a)]);

  // Soi ống nhòm: kéo để tìm, chạm bạn đang nằm trong ống nhòm. cast: [[ai, việc]], bạn đầu là đáp án; text là câu nghe
  const look = (key, text, p, a, cast, neg) => () => {
    const park = G.el('div', 'DL-park', PARK), box = G.el('div', '', lensSvg([0, .6, .8, .86][lv])), lens = box.firstChild; let at = [410, 320], down = null, moved = false;
    const T = cast.map(([w, act], i) => { const el = G.el('div', 'DL-t' + (w === 'both' ? ' two' : ''), svg(w, act)); park.appendChild(el); return { el, w, act, ok: !i }; });
    const inside = t => Math.abs(t.at[0] - at[0]) < 140 && Math.abs(t.at[1] - at[1]) < 115;
    const move = (x, y, slow) => { at = [Math.max(90, Math.min(730, x)), Math.max(90, Math.min(560, y))]; lens.classList.toggle('sl', !!slow); lens.style.transform = `translate(${at[0] - 850}px,${at[1] - 670}px)`; T.forEach(t => t.el.classList.toggle('go', inside(t))); };
    const place = () => {
      const two = T.filter(t => t.w === 'both'), top = G.shuffle([...TOP]), was = T[0].at;
      two.forEach(t => { t.at = top.pop(); }); const rest = G.shuffle([...top, ...LOW]);
      T.filter(t => t.w !== 'both').forEach(t => { t.at = rest.pop(); });
      if (was && T[0].at === was) return place();
      T.forEach(t => { const [w, h] = t.w === 'both' ? [270, 140] : [176, 176]; t.el.style.transform = `translate(${t.at[0] - w / 2}px,${t.at[1] - h / 2}px)`; }); move(410, 330, true);
    };
    park.appendChild(lens); place();
    const xy = e => { const r = park.getBoundingClientRect(), k = 820 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
    park.addEventListener('pointerdown', e => { if (down) return; const [x, y] = xy(e); down = { id: e.pointerId, x, y, at }; moved = false; });
    park.addEventListener('pointermove', e => { if (!down || e.pointerId !== down.id) return; const [x, y] = xy(e); if (!moved && Math.hypot(x - down.x, y - down.y) < 14) return; moved = true; move(down.at[0] + x - down.x, down.at[1] + y - down.y); });
    const up = () => { down = null; }; park.addEventListener('pointerup', up); park.addEventListener('pointercancel', up); park.addEventListener('pointerleave', up);
    // vừa kéo xong, hoặc bạn còn nằm ngoài ống nhòm: chỉ soi tới, chưa tính là trả lời
    park.addEventListener('click', e => {
      const t = T.find(q => q.el.contains(e.target)); if (!e.isTrusted) return;
      if (moved) { moved = false; e.stopPropagation(); return; }
      if (!t || !inside(t)) { e.stopPropagation(); move(...(t ? t.at : xy(e)), true); }
    }, true);
    const see = t => move(...t.at, true);
    return c.tap({
      key, label: `Tìm: ${text}`, scene: park, targets: T, reshuffle: place,
      ask: async re => { if (!told || re) { told = true; await say([P.drag, P.touch]); } else await say(P.find); await say(EN(text)); },
      explain: async t => {
        see(t); await nap(400);
        if (W[t.w].p !== p) return say([EN(p), WHO[p]]);
        await say([P.here, ei(p, t.act)]);
        if (neg) { await say([EN(NO[p]), P.no]); await say(P.other); } else await gloss(a);
      },
      brief: async () => { see(T[0]); await say(EN(text)); },
      found: async t => { see(t); await nap(500); },
      after: async () => { await say(EN(text)); if (neg) await say(ei(p, T[0].act)); await nap(700); },
    });
  };
  const lookQ = (n, w) => {
    const p = W[w].p, [a, b, d] = p === 'They' ? acts(3, DUO) : acts(3), foe = { boy: 'girl', girl: 'boy', cat: 'boy', mon: 'girl' }[w];
    const cast = n === 3 ? [[w, a], [w, b], [foe, d]] : lv === 2 ? [[w, a], [w, b], [foe, a], [foe === 'boy' ? 'girl' : 'boy', w === 'cat' || w === 'mon' ? b : d], [w === 'cat' ? 'mon' : 'cat', d]]
      : w === 'both' ? [[w, a], [w, b], ['boy', a], ['girl', d], ['cat', d]] : null;
    return look(`tim-${p}-${a}`, is(p, a), p, a, cast);
  };
  const notQ = w => {
    const p = W[w].p, [a, b, d] = p === 'They' ? acts(3, DUO) : acts(3), o = w === 'boy' ? 'girl' : 'boy';
    return look(`khong-${p}-${a}`, isnt(p, a), p, a, [[w, b], [w, a], [o, d], ['cat', a], ['mon', b]], true);
  };
  // nghe câu, chọn tranh
  const picQ = w => () => {
    const p = W[w].p, A = acts(3), a = A[0];
    return c.choice({
      key: `tranh-${p}-${a}`, label: `Chọn tranh: ${is(p, a)}`, options: A.map((x, i) => ({ x, ok: !i, cls: 'pic', html: `<span class="K3-p">${svg(w, x)}</span>` })),
      ask: () => say([P.pic, EN(what(p)), ei(p, a)]), explain: async (o, el) => { await c.lit(el, [P.here, ei(p, o.x)]); await gloss(a); }, brief: () => say(ei(p, a)),
      after: async el => { el.classList.add('go'); await say(ei(p, a)); await nap(900); },
    });
  };
  // có hay không
  const ynQ = (w, y) => () => {
    const p = W[w].p, [a, b] = acts(2), q = y ? a : b, s = G.el('div', 'K3-panel DL-pan'); s.appendChild(F(w, a, lv === 1 ? 'go' : ''));
    return c.choice({
      key: `cokhong-${p}-${a}-${q}`, label: `${ask1(p, q)} (tranh: ${ING[a]})`, scene: s, reask: P.look,
      options: [1, 0].map(v => ({ ok: v === +y, cls: 'yn', html: `<span class="DL-m ${v ? '' : 'x'}">${v ? '✔' : '✖'}</span><span>${v ? yes(p) : no(p)}</span>` })),
      ask: () => say([P.yn, EN(ask1(p, q))]), explain: async () => { await gloss(q); await c.lit(s, [P.here, ei(p, a)]); }, brief: () => say(EN(y ? yes(p) : no(p))),
      after: async () => { s.classList.add('go'); await say([EN(y ? yes(p) : no(p)), ei(p, a)]); await nap(700); },
    });
  };
  // đạo diễn: chọn bạn + việc để dựng cảnh
  const dirQ = (ws, n) => () => {
    const w = one(ws), p = W[w].p, A = w === 'both' ? acts(n, DUO) : acts(n, ws.includes('both') ? DUO : ACT), a = A[0], neg = lv === 3, text = () => (neg ? G.shuffle([isnt(p, A[1]), is(p, a)]) : [is(p, a)]).map(EN); let cw = null, ca = null, st, WB, AB;
    const draw = () => { st.innerHTML = ''; if (cw) st.appendChild(F(cw, ca || 'stand', 'go')); else st.innerHTML = ca ? `<div class="DL-fig">${pic(`<g transform="translate(20 34) scale(.6)">${PROP[ca]}</g>`)}</div>` : '🎬'; WB.forEach(e => e.classList.toggle('on', e._v === cw)); AB.forEach(e => e.classList.toggle('on', e._v === ca)); };
    const set = (x, y) => { cw = x; ca = y; draw(); };
    return c.make({
      key: `dung-${p}-${a}`, label: `Dựng cảnh: ${neg ? isnt(p, A[1]) + ' ' : ''}${is(p, a)}`,
      build(host, api) {
        const d = G.el('div', 'DL-dir'), g1 = G.el('div', 'DL-g' + (ws.length > 3 ? ' c2' : '')), g2 = G.el('div', 'DL-g' + (n > 3 ? ' c2' : '')); st = G.el('div', 'DL-st');
        const mk = (g, v, s, fn) => { const e = G.el('button', 'DL-b', pic(s)); e._v = v; g.appendChild(e); return api.on(e, fn); };
        WB = ws.map(v => mk(g1, v, face(v), () => set(v, ca))); AB = G.shuffle([...A]).map(v => mk(g2, v, PROP[v], () => set(cw, v)));
        d.append(g1, st, g2); host.append(d); draw();
      },
      ready: () => !!(cw && ca), check: () => cw !== w ? 'who' : ca !== a ? 'act' : true, reset: () => set(null, null), wrong: () => Math.random() < .5 ? set(ws.find(x => x !== w), a) : set(w, A[1]),
      solve: async fast => { if (!fast) { set(w, null); await say(EN(p)); set(w, a); await say(EN(ING[a])); } else set(w, a); },
      ask: () => say([P.dir, ...text()]),
      explain: async r => { if (r === 'who') await say([P.who, EN(p), WHO[p]]); else { await say(P.act); if (neg && ca === A[1]) await say([EN(NO[p]), P.no]); await gloss(a); } }, brief: () => say(ei(p, a)),
      after: async () => { await say([EN(what(p)), ei(p, a)]); await nap(900); },
    });
  };
  // gửi đồ cho He, She, They
  const giftQ = () => {
    const A = acts(4, DUO), ws = G.shuffle(['boy', 'girl', 'both', one(['boy', 'girl', 'both'])]);
    return c.sort({
      key: 'gui-do', label: 'Nghe He, She, They rồi gửi đồ', bins: ['boy', 'girl', 'both'].map(w => ({ id: w, html: `<span class="K3-p">${pic(face(w))}</span>${W[w].p}` })),
      items: A.map((a, i) => ({ bin: ws[i], a, html: `<span class="K3-p">${pic(PROP[a])}</span>` })),
      ask: () => say(P.gift), show: it => say(ei(W[it.bin].p, it.a)),
      explain: async it => { const p = W[it.bin].p; await say([EN(p), WHO[p]]); await say(ei(p, it.a)); }, brief: it => say(WHO[W[it.bin].p]), placed: it => say(ei(W[it.bin].p, it.a)),
    });
  };
  // câu đúng, câu sai với tranh
  const tfQ = () => {
    const ws = G.shuffle(['boy', 'girl', one(['cat', 'mon'])]), A = acts(3), s = G.el('div', 'K3-panel DL-pan'), f = ws.map((w, i) => { const e = F(w, A[i], 's'); s.appendChild(e); return e; });
    const truth = i => c.lit(f[i], [P.here, ei(W[ws[i]].p, A[i])]), it = (i, j) => { const x = is(W[ws[i]].p, A[j]); return { i, x, bin: +(i === j), html: `<span style="font-size:36px">🔊</span><span>${x}</span>` }; };
    return c.sort({
      key: 'dung-sai', label: 'Câu tiếng Anh đúng hay sai với tranh', scene: s, bins: [{ id: 1, html: '<span class="DL-m">✔</span>Đúng' }, { id: 0, html: '<span class="DL-m x">✖</span>Sai' }], items: [it(0, 0), it(1, 2), it(2, 2), it(0, 1)],
      ask: () => say(P.tf), show: x => say(EN(x.x)), explain: x => truth(x.i), reask: P.look, placed: x => { f[x.i].classList.add('go'); return x.bin ? nap(600) : truth(x.i); },
    });
  };
  const [x, y] = any(['boy', 'girl'], 2), pet = one(['cat', 'mon']);
  if (lv === 1) return [lookQ(3, x), picQ(y), ynQ(x, Math.random() < .5), dirQ(['boy', 'girl'], 3), lookQ(3, pet)];
  if (lv === 2) return [lookQ(5, x), dirQ(['boy', 'girl', 'cat'], 4), giftQ, ynQ(y, Math.random() < .5), lookQ(5, one([y, pet])), dirQ(['boy', 'girl', 'cat', 'both'], 4)];
  return [lookQ(5, 'both'), notQ(x), dirQ(['boy', 'girl', 'both'], 4), tfQ, notQ(one([y, 'both'])), dirQ(['boy', 'girl', 'both'], 6)];
}

G.Q.add({
  id: 'danglam', fresh: true, area: 'en', skill: 'en.dangla', trains: ['en.tu', 'en.hoidap'],
  title: 'Ống Nhòm Bí Mật', icon: '🔭', who: '🕵️',
  story: h => `Thám tử ${h} ơi! Trong công viên, ai đang làm gì thế?`,
  goals: ['Mình nghe rồi soi ống nhòm tìm bạn nhé.', 'Công viên đông hơn rồi. Mình nghe thật kĩ nhé.', 'Thử thách khó đây! Con nghe thật tinh nhé.'],
  end: P.end, css: CSS, bg: BG, rounds,
  lines: () => [...Object.values(P), ...Object.values(WHO), ...ACT.map(mean), ...[...ACT.map(a => ING[a]), ...Object.keys(WHO), ...Object.keys(WHO).map(what), NO.It, NO.They,
    ...['He', 'She'].flatMap(p => [yes(p), no(p), ...ACT.flatMap(a => [is(p, a), isnt(p, a), ask1(p, a)])]), ...ACT.map(a => is('It', a)), ...DUO.flatMap(a => [is('They', a), isnt('They', a)])].map(EN)],
});
})();

