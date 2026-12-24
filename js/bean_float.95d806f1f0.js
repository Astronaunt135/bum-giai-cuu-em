// ===== Trò của Bean: thả đồ vào nước, đoán nổi hay chìm =====
// Đoán khác kết quả không phải là sai: đồ vẫn rơi xuống nước cho bé thấy, rồi đọc điều vừa thấy.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_noichim': 'Nổi và chìm' });
  const N = '', T = (t, a) => `<g transform="${t}">${a}</g>`, W = S.replace(K, '#fff');
  Object.assign(A, {
    BFL_leaf: p('M8 60Q26 34 56 38Q82 42 92 60Q72 76 44 74Q22 72 8 60z', '#5cc04a') + p('M92 60H20M40 60L32 47M56 60L50 44M72 60L66 48M40 60l-6 9M56 60l-4 12M72 60l-6 10', 'none', S.replace('"3"', '"2.5"').replace(K, '#2f7d2a')) + p('M92 60l8-7', 'none', S.replace('"3"', '"5"').replace(K, '#2f7d2a')),
    BFL_wood: p('M14 34L28 22H94V64L82 78H14z', '#c98a4b') + p('M14 34H82V78H14z', '#e3ab68') + p('M82 34L94 22V64L82 78z', '#b87838') + p('M22 48q18-7 32 0t20 0M22 63q14 6 28 0t24 1', 'none', S.replace('"3"', '"2.5"').replace(K, '#a86a30')),
    BFL_boat: p('M50 12L76 56H24z', '#fff') + p('M50 12V56H24z', '#dfeaf7') + p('M4 48L28 58L50 48L72 58L96 48L78 86H22z', '#fff') + p('M50 48L72 58L96 48L78 86H50z', '#dfeaf7'),
    BFL_stone: p('M10 84Q2 62 20 48Q28 28 52 28Q74 26 84 48Q98 62 90 84Q50 94 10 84z', '#a3a8b5') + p('M26 56q6-16 24-18', 'none', W.replace('"3"', '"5"')) + p('M58 58l10 8l-4 9M30 74l10-4', 'none', S.replace(K, '#6d7282')),
    BFL_key: p('M46 54H94V76H86V66H79V74H71V66H46z', '#ffc93a') + `<path fill-rule="evenodd" d="M28 34a26 26 0 1 0 .1 0zM26 49a11 11 0 1 1-.1 0z" fill="#ffc93a" ${S}/>` + p('M11 52q4-9 12-11', 'none', W),
    BFL_spoon: p('M44 58Q70 50 96 56q4 6 0 9Q70 68 44 68z', '#c3cbdb') + el(28, 64, 25, 17, '#dde3ee') + el(29, 62, 17, 10, '#b4bed1', N) + p('M16 61q4-7 11-7', 'none', W),
    BFL_coin: el(50, 56, 34, 34, '#e0a01f') + el(50, 54, 34, 34, '#ffd23f') + el(50, 54, 25, 25, '#ffe27a', S.replace(K, '#c98a1a')) + p('M50 38l5 10l11 2l-8 8l2 11l-10-5l-10 5l2-11l-8-8l11-2z', '#e0a01f', N) + p('M22 44q4-10 14-15', 'none', W),
    BFL_marble: el(50, 70, 21, 21, '#c9f3ff') + p('M36 82Q40 62 62 55Q66 68 52 84Q42 90 36 82z', '#2f7df0', N) + p('M45 85Q54 70 66 61Q70 74 60 83Q52 88 45 85z', '#7ddc5a', N) + el(50, 70, 21, 21, 'none') + el(42, 60, 6, 4.5, '#fff', N) + el(61, 82, 2.5, 2, '#fff', N),
  });
  // khoá: [tiếng Anh, tiếng Việt, mức, nổi?, hình, mép nước (nổi) hoặc đáy (chìm) trên khung 100]
  const D = {
    duck: ['a rubber duck', 'Vịt cao su', 0, 1, 'duck', 68], ball: ['a ball', 'Quả bóng', 0, 1, 'ball', 74], leaf: ['a leaf', 'Chiếc lá', 0, 1, 'BFL_leaf', 68],
    stone: ['a stone', 'Hòn đá', 0, 0, 'BFL_stone', 90], key: ['a key', 'Chìa khoá', 0, 0, 'BFL_key', 87], spoon: ['a spoon', 'Cái thìa', 0, 0, 'BFL_spoon', 82],
    boat: ['a paper boat', 'Thuyền giấy', 1, 1, 'BFL_boat', 74], apple: ['an apple', 'Quả táo', 1, 1, 'apple', 42], coin: ['a coin', 'Đồng xu', 1, 0, 'BFL_coin', 91],
    wood: ['a wooden block', 'Khối gỗ', 2, 1, 'BFL_wood', 48], orange: ['an orange', 'Quả cam', 2, 1, 'orange', 36], marble: ['a marble', 'Viên bi', 2, 0, 'BFL_marble', 91],
  };
  const TIE = { duck: 13, ball: 11, leaf: 40, stone: 29, key: 55, spoon: 56, boat: 13, apple: 28, coin: 21, wood: 32, orange: 20, marble: 50 }, MID = { stone: 62, key: 62, spoon: 65, coin: 58, marble: 72 }; // chỗ buộc dây; mép nước của món chìm trong tranh "nổi"
  const floats = k => !!D[k][3], UP = 'float', DOWN = 'sink';
  const wave = (x0, x1, y, h = 6) => { let d = `M${x0} ${y}`; const n = Math.round((x1 - x0) / 40), w = (x1 - x0) / n; for (let i = 0; i < n; i++) d += `q${w / 2} ${i % 2 ? h : -h} ${w} 0`; return d; };
  // tranh đoán: bể nhỏ, vật ở mặt nước với mũi tên lên, hoặc ở đáy với mũi tên xuống. Chỉ dùng thuộc tính vì thẻ ôn bài cũng lấy hình này.
  const guess = (k, up) => {
    const s = .56, y = up ? 46 - (floats(k) ? D[k][5] : MID[k]) * s : 108 - (floats(k) ? { duck: 88, ball: 90, leaf: 75, boat: 86, apple: 90, wood: 78, orange: 89 }[k] : D[k][5]) * s;
    return p('M8 46H96V108H8z', '#a9e0fc', N) + T(`translate(${52 - 50 * s} ${y}) scale(${s})`, A[D[k][4]]) + p(wave(8, 96, 46, 5) + 'V108H8z', '#3fa9f0', 'opacity=".24"') + p(wave(8, 96, 46, 5), 'none', W)
      + p('M6 24V104q0 6 6 6H92q6 0 6-6V24', 'none', S.replace('"3"', '"4"')) + T(`translate(121 66)${up ? '' : ' rotate(180)'}`, p('M0-34L20-8H9V32H-9V-8H-20z', up ? '#4fc24a' : '#ff9428'));
  };
  const pic = (k, up, px) => `<svg viewBox="0 0 146 116" style="width:${px}px;height:${Math.round(px * 116 / 146)}px;display:block;overflow:visible">${guess(k, up)}</svg>`;

  // bể to: rộng 670, mỗi món một cột nên không món nào đè món nào
  const SZ = 122, TOP = 300, FLOOR = 634, COLX = i => 79 + i * 128, SLOT = [2, 0, 4, 1, 3];
  const back = `<svg viewBox="0 0 670 668">${p(`M14 ${TOP}H656V622q0 14-14 14H28q-14 0-14-14z`, '#a9e0fc', N)}${p('M14 612H656V622q0 14-14 14H28q-14 0-14-14z', '#86cbf0', N)}</svg>`;
  const front = `<svg viewBox="0 0 670 668">${p(wave(14, 656, TOP, 8) + 'V622q0 14-14 14H28q-14 0-14-14z', '#3fa9f0', 'opacity=".2"')}${p(wave(14, 656, TOP, 8), 'none', W.replace('"3"', '"5"'))}${p('M12 244V620q0 20 20 20H638q20 0 20-20V244', 'none', S.replace('"3"', '"8"'))}${p('M2 244H22M648 244H668', 'none', S.replace('"3"', '"12"'))}${p('M36 350V470M36 494v18', 'none', W.replace('"3"', '"9"') + ' opacity=".7"')}</svg>`;
  const restY = k => (floats(k) ? TOP : FLOOR) - D[k][5] * SZ / 100;
  const HANG = 78;

  const plans = new WeakMap();                                        // mỗi lượt chơi: chọn sẵn để có cả món nổi lẫn món chìm
  const plan = (c, lv) => {
    if (!plans.has(c)) {
      const pick = (f, n) => { const ks = G.shuffle(Object.keys(D).filter(k => floats(k) === f && D[k][2] <= lv)), top = ks.filter(k => D[k][2] === lv); return [...new Set([...top.slice(0, 2), ...ks])].slice(0, n); };
      const n = Math.random() < .5 ? 3 : 2; plans.set(c, { list: G.shuffle([...pick(true, n), ...pick(false, 5 - n)]), i: 0 });
    }
    return plans.get(c);
  };
  const its = k => EN(`It's ${D[k][0]}.`), told = k => [EN(floats(k) ? 'It floats!' : 'It sinks!'), `${D[k][1]} ${floats(k) ? 'nổi' : 'chìm'}.`];
  const ASK = EN('Float or sink?'), TIP = 'Con đoán rồi chạm vào hình nhé.';

  game({
    id: 'be_float', zone: 'world', title: 'Nổi Hay Chìm', icon: '🛁', skill: 'kh.be_noichim', color: '#bfeaff',
    tile: p('M4 52H96V94H4z', '#a9e0fc', N) + T('translate(6 -2) scale(.6)', A.duck) + T('translate(54 56) scale(.38)', A.BFL_stone) + p(wave(4, 96, 48, 5) + 'V94H4z', '#3fa9f0', 'opacity=".42"') + p('M4 30V88q0 8 8 8H88q8 0 8-8V30', 'none', S.replace('"3"', '"5"')),
    items: Object.fromEntries(Object.keys(D).map(k => [k, { lv: D[k][2] }])),
    bg: meadow('#c9f0ff', '#a7e58a', '#7ccf62'),
    css: `.BFL{position:absolute;inset:0}.BFL-tub{position:absolute;left:0;top:0;width:670px;height:668px}.BFL-tub>svg{position:absolute;inset:0;width:670px;height:668px;overflow:visible;pointer-events:none}
.BFL-o{position:absolute;left:0;top:0;width:${SZ}px;height:${SZ}px}.BFL-o i{position:absolute;left:50%;width:5px;height:330px;margin-left:-2px;background:${K};border-radius:3px;transition:opacity .15s}.BFL-o.off i{opacity:0}
.BFL-in{position:relative;transform-origin:50% 60%}.BFL-o.hang .BFL-in{transform-origin:50% -160px;animation:BFL-sway 1.6s ease-in-out infinite alternate}.BFL-o.bob .BFL-in{animation:BFL-bob 1.7s ease-in-out infinite alternate}.BFL-o.sinking .BFL-in{animation:BFL-rock .5s ease-in-out infinite alternate}
.BFL-o.show{z-index:3}.BFL-o.show .BFL-in{animation:BFL-show .5s ease-in-out infinite alternate}
.BFL-b{position:absolute;border-radius:50%;background:rgba(255,255,255,.75);border:3px solid #fff;animation:BFL-up 1.1s ease-in forwards;pointer-events:none}
.BFL-d{position:absolute;width:18px;height:22px;border-radius:50% 50% 50% 50%/65% 65% 40% 40%;background:#5bb8f5;border:3px solid ${K};animation:BFL-dx .75s linear forwards;pointer-events:none}.BFL-d::before{content:""}
.BFL-r{position:absolute;height:22px;width:130px;margin-left:-65px;border:5px solid #fff;border-radius:50%;animation:BFL-ring .8s ease-out forwards;pointer-events:none}
.BFL-btns{position:absolute;left:704px;top:4px}.BFL-btns .BK-c{width:288px;height:254px;margin-bottom:28px}.BFL-btns .BK-c>svg{width:auto;height:auto}
.BFL-btns .pick{background:#fff3a8}.BFL-btns .dim{opacity:.35}.BFL-btns .hint{animation:BFL-pulse .5s ease-in-out infinite alternate;background:#fff3a8}
@keyframes BFL-sway{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}@keyframes BFL-bob{from{transform:translateY(-5px) rotate(-4deg)}to{transform:translateY(6px) rotate(4deg)}}
@keyframes BFL-rock{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}@keyframes BFL-show{from{transform:none}to{transform:translateY(-10px) scale(1.12)}}@keyframes BFL-pulse{to{transform:scale(1.06)}}
@keyframes BFL-up{0%{transform:scale(.3)}80%{opacity:1}100%{transform:translateY(var(--u)) scale(1);opacity:0}}
@keyframes BFL-dx{45%{transform:translate(calc(var(--x) * .5),var(--y))}100%{transform:translate(var(--x),20px);opacity:.2}}
@keyframes BFL-ring{from{transform:scale(.3)}to{transform:scale(1.5);opacity:0}}`,
    hello: 'Mình thả đồ vào nước nhé. Con đoán xem nổi hay chìm.', end: [EN('Some things float. Some things sink.'), 'Bean khám phá giỏi quá!'],
    ask: k => [its(k), ASK], label: k => `${D[k][0]} (${floats(k) ? 'nổi' : 'chìm'})`, told,
    card: k => ({ ask: [its(k), ASK], show: svg(D[k][4], 190), opts: [{ html: pic(k, floats(k), 200), ok: true }, { html: pic(k, !floats(k), 200) }], why: told(k), brief: told(k) }),
    lines: [EN('Float!'), 'Nổi.', EN('Sink!'), 'Chìm.', EN('Look!'), EN('These float!'), EN('These sink!'), TIP],
    play: async (c, _, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = pl.list[n], ans = floats(k) ? UP : DOWN;
      const box = G.el('div', 'BFL'), tub = G.el('div', 'BFL-tub', back), side = G.el('div', 'BFL-btns'); box.append(tub, side); c.main.appendChild(box);
      const put = (e, x, y, t = '') => { e.style.transition = t; e.style.transform = `translate(${x - SZ / 2}px,${y}px)`; };
      const thing = (j, i) => { const e = G.el('div', 'BFL-o', `<div class="BFL-in"><i style="bottom:${SZ - TIE[j] * SZ / 100 - 2}px"></i>${svg(D[j][4], SZ)}</div>`); e._k = j; tub.appendChild(e); put(e, COLX(SLOT[i]), restY(j)); return e; };
      const all = pl.list.slice(0, n).map((j, i) => { const e = thing(j, i); e.classList.add('off'); if (floats(j)) { e.classList.add('bob'); e.firstChild.style.animationDelay = -i * .6 + 's'; } return e; });
      const x = COLX(SLOT[n]), it = thing(k, n); all.push(it); it.classList.add('hang'); put(it, x, -230);
      tub.insertAdjacentHTML('beforeend', front);
      const btns = [UP, DOWN].map(j => { const b = G.el('button', 'BK-c', pic(k, j === UP, 246)); b._k = j; side.appendChild(b); return b; });
      const [bu, bd] = btns, both = [...btns, c.ear];
      c.lock(both, true); it.getBoundingClientRect(); put(it, x, HANG, 'transform .7s cubic-bezier(.3,1.3,.6,1)');

      // đoán: chạm hình nào cũng được
      let busy = true, openAt = 0, idle = 0, nags = 0, finish, fail; const picked = new Promise((r, j) => { finish = r; fail = j; });
      const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } };
      const shut = () => { clearTimeout(idle); busy = true; c.lock(both, true); btns.forEach(b => delete b.dataset.ok); };
      const open = () => { clearTimeout(idle); if (nags < 2) idle = setTimeout(nag, 7000); btns.find(b => b._k === ans).dataset.ok = '1'; busy = false; c.lock(both, false); openAt = performance.now(); };
      const nag = safe(async () => { if (busy || !c.alive()) return; nags++; shut(); await c.say([ASK, TIP]); open(); });
      const early = () => busy || performance.now() - openAt < 350;
      c.ear.onclick = safe(async () => { if (early()) return; shut(); await c.say([its(k), ASK]); open(); });
      btns.forEach(b => { b.onclick = () => { if (early()) return; G.sfx('tap'); shut(); finish(b); }; });
      both.forEach(b => { b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; });
      await c.say(its(k));
      if (!n) for (const [b, a, v] of [[bu, 'Float!', 'Nổi.'], [bd, 'Sink!', 'Chìm.']]) { b.classList.add('hint'); await c.say([EN(a), v]); b.classList.remove('hint'); }
      await c.say(ASK); open();
      const b = await c.guard(picked), first = b._k === ans;
      b.classList.add('pick'); btns.find(o => o !== b).classList.add('dim'); c.mood('wow');

      // rơi xuống, bắn nước
      const add = (cls, css) => { const e = G.el('div', cls); e.style.cssText = css; tub.appendChild(e); setTimeout(() => e.remove(), 1200); };
      const bubble = (y) => { const d = 12 + Math.random() * 16; add('BFL-b', `left:${x - 30 + Math.random() * 50}px;top:${y}px;width:${d}px;height:${d}px;--u:${TOP - y}px`); };
      it.classList.remove('hang'); it.classList.add('off'); put(it, x, TOP - 60, 'transform .38s cubic-bezier(.5,0,.9,.6)'); await c.nap(380);
      noise(.45, 900, .35); note(floats(k) ? 420 : 260, .25, 'sine', .2, 120);
      [-130, -85, -40, 40, 85, 130].forEach((dx, i) => add('BFL-d', `left:${x - 9}px;top:${TOP - 14}px;--x:${dx}px;--y:${-70 - (i % 3) * 35}px`)); add('BFL-r', `left:${x}px;top:${TOP - 11}px`);
      const y = restY(k);
      if (floats(k)) {
        put(it, x, y + 70, 'transform .3s ease-out'); await c.nap(300); [0, 1, 2].forEach(() => bubble(TOP + 90));
        put(it, x, y - 16, 'transform .45s ease-in-out'); await c.nap(450); G.sfx('pop'); put(it, x, y, 'transform .35s ease-in-out'); it.classList.add('bob'); await c.nap(400);
      } else {
        it.classList.add('sinking'); put(it, x, y, 'transform 1.5s cubic-bezier(.3,.3,.6,1)');
        for (let i = 1; i <= 6; i++) { await c.nap(250); if (i < 6) { bubble(TOP + i * 45); note(300 + Math.random() * 250, .1, 'sine', .12, 700); } }
        it.classList.remove('sinking'); note(110, .15, 'sine', .35, 70); [0, 1, 2].forEach(() => bubble(FLOOR - 60)); await c.nap(150);
      }
      btns.forEach(o => { o.classList.remove('pick'); o.classList.toggle('dim', o._k !== ans); if (o._k === ans) c.re(o, 'ok'); });

      // thấy gì đọc nấy; đoán khác thì vẫn là một điều mới biết
      if (first) { await c.say(told(k)); await c.good(k, true); }
      else { G.learn.q(`be_float:${k}`); G.learn.answer(false); G.learn.clear(); await c.say([EN('Look!'), ...told(k)]); c.mood('happy'); }
      if (n === pl.list.length - 1) {
        for (const [f, line] of [[true, 'These float!'], [false, 'These sink!']]) { const g = all.filter(e => floats(e._k) === f); g.forEach(e => e.classList.add('show')); btns.forEach(o => { o.classList.remove('ok'); o.classList.toggle('dim', (o._k === UP) !== f); }); await c.say(EN(line)); await c.nap(900); g.forEach(e => e.classList.remove('show')); }
      }
      return first;
    },
  });
})();


// ===== Trò của Bean: rót nước cho đầy, uống cho cạn, rót tới nửa cốc, và đổ hai bình ra hai cốc giống nhau để xem bình nào chứa nhiều hơn =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK, N = '', at = (t, a) => `<g transform="${t}">${a}</g>`;
  Object.assign(G.learn.SKILLS, { 'toan.be_succhua': 'Đầy, cạn, chứa nhiều hơn' });
  // bình chứa: [cao, các mốc [độ cao 0..1, nửa bề ngang] từ đáy lên miệng, hình thêm]. Gốc toạ độ ở giữa đáy, y đi lên là âm.
  const handle = p('M52-128q44 0 44 36t-46 40', 'none', S.replace('"3"', '"16"')) + p('M52-128q44 0 44 36t-46 40', 'none', S.replace('"3"', '"9"').replace(K, '#d8f1ff'));
  const V = {
    glass: [180, [[0, 44], [1, 60]]], mug: [160, [[0, 50], [.05, 54], [1, 54]], handle], jar: [180, [[0, 52], [.05, 60], [.8, 60], [.9, 48], [1, 48]]],
    bottle: [190, [[0, 42], [.05, 48], [.55, 48], [.76, 19], [1, 19]]], bowl: [112, [[0, 38], [.12, 58], [.4, 80], [1, 96]]],
    tall: [250, [[0, 40], [1, 40]]], wide: [165, [[0, 104], [.06, 110], [1, 110]]], big: [240, [[0, 66], [.05, 73], [1, 73]]], small: [140, [[0, 40], [.06, 45], [1, 45]]], tower: [260, [[0, 66], [.04, 71], [1, 71]]], dish: [82, [[0, 94], [.15, 104], [1, 108]]],
    cup: [245, [[0, 80], [1, 80]]],
  };
  const half = (v, y) => { const a = V[v][1]; for (let i = 1; i < a.length; i++) if (y <= a[i][0]) { const [y0, w0] = a[i - 1], [y1, w1] = a[i]; return w0 + (w1 - w0) * (y - y0) / (y1 - y0); } return a[a.length - 1][1]; };
  const shape = (v, f, inset = 0) => { const [H, a] = V[v], q = [...a.filter(x => x[0] < f), [f, half(v, f)]].map(([y, w]) => [w - inset, -y * H - (y ? 0 : inset)]); return 'M' + [...q, ...q.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'z'; };
  // thể tích nước ở mức f, và ngược lại (nước đổ từ bình này sang cốc kia không thêm không bớt)
  const vol = (v, f) => { let s = 0; for (let i = 0; i < 60; i++) s += half(v, f * (i + .5) / 60) * 2 * f / 60 * V[v][0]; return s; };
  const level = (v, u) => { let a = 0, b = 1; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (vol(v, m) < u) a = m; else b = m; } return a; };
  const water = (v, f, col, cls = N) => `<path ${cls && `class="${cls}"`} d="${f > .004 ? shape(v, f, 3) : ''}" fill="${col}"/>`;
  const surf = (v, f) => (f > .004 ? `M${-half(v, f) + 5} ${-f * V[v][0]}H${half(v, f) - 5}` : '');
  const vessel = (v, f, col, live) => { const [H, , more] = V[v]; return (more || N) + `<path d="${shape(v, 1)}" fill="#fff" fill-opacity=".85"/>` + water(v, f, col, live && 'wt') + `<path ${live ? 'class="sf"' : N} d="${surf(v, f)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="${shape(v, 1)}" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` + p(`M${-half(v, .2) + 14} ${-H * .24}V${-H * .48}`, 'none', 'stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"'); };
  const BLUE = '#4fb4f5';
  // hình trên thẻ, không dùng class
  const pic = (v, f, px, col = BLUE) => `<svg viewBox="-110 -205 220 220" style="width:${px}px;height:${px}px;display:block;overflow:visible">${at(v === 'bowl' ? 'translate(0 -30)' : 'translate(0 0)', vessel(v, f, col))}</svg>`;
  const TAPW = p('M-15 0h30v16h-8v18H-7V16h-8z', '#c3cbdb');
  // một cột: bình có vòi ở trên, cốc giống nhau ở dưới; khung 330x650
  const FOOT = 318, BASE = 634;
  const column = (v, a, b, live) => { const w = half(v, .5); return p(`M${165 - w - 16} ${FOOT}H${165 + w + 16}`, 'none', S.replace('"3"', '"12"')) + p(`M${165 - w - 8} ${FOOT}v22M${165 + w + 8} ${FOOT}v22`, 'none', S.replace('"3"', '"10"')) + `<path ${live ? 'class="st"' : N} d="" fill="none" stroke="${BLUE}" stroke-width="15" stroke-linecap="round"/>` + at(`translate(165 ${FOOT + 4})`, TAPW) + `<g ${live ? 'class="src"' : N} transform="translate(165 ${FOOT - 4})">${vessel(v, a, BLUE, live)}</g><g ${live ? 'class="dst"' : N} transform="translate(165 ${BASE})">${vessel('cup', b, BLUE, live)}</g>`; };
  const after = v => level('cup', vol(v, 1));

  // khoá: [mức, việc, bình để rót (hoặc hai bình), bình trên thẻ hỏi, màu, bạn thú uống]
  const I = {
    'full-glass': [0, 'full', 'glass', 'jar', BLUE], 'full-bottle': [0, 'full', 'bottle', 'mug', '#ff9f3f'], 'empty-mug': [0, 'empty', 'mug', 'bottle', '#ff8fb5', 'dog'], 'empty-jar': [0, 'empty', 'jar', 'glass', '#ffb52e', 'cat'],
    'half-jar': [1, 'half', 'jar', 'glass', BLUE], 'half-glass': [1, 'half', 'glass', 'mug', '#8ad14f'], 'half-mug': [1, 'half', 'mug', 'jar', '#ff8fb5'],
    'more-wide': [2, 'more', ['wide', 'tall']], 'more-tower': [2, 'more', ['tower', 'dish']], 'more-big': [2, 'more', ['big', 'small']],
  };
  const DO = { full: 'Fill it up!', empty: 'Drink it up!', half: 'Fill it half way!', more: 'Pour them both!' }, F = { full: 1, half: .5, empty: 0 };
  const SEE = { full: [EN("It's full!"), 'Đầy rồi!'], empty: [EN("It's empty!"), 'Hết sạch rồi!'], half: [EN("It's half full!"), 'Đầy một nửa.'], more: [EN('This one holds more!'), 'Bình này chứa nhiều hơn.'] };
  const Q = { full: 'Which one is full?', empty: 'Which one is empty?', half: 'Which one is half full?', more: 'Which one holds more?' }, WRONG = { full: 'This one is full.', empty: 'This one is empty.', half: 'This one is half full.', more: 'This one holds less.' };
  const NAME = { full: 'Đầy', empty: 'Cạn', half: 'Đầy một nửa', more: 'Bình chứa nhiều hơn' }, VI = { glass: 'cốc', bottle: 'chai', mug: 'ca', jar: 'lọ' };

  // Giữ thì chảy liên tục, chạm một cái thì chảy một ngụm. units: [{ hit, btn, draw(v 0..1), run(đang chảy) }]
  const HOLD = .34, SIP = .16;
  function pump(c, units, cue, tip) {
    return new Promise(done => {
      let was = performance.now(), quiet = was, nags = 0, talking = false, beat = 0, over = false;
      const hand = G.el('div', 'BFU-h', '👆'); hand.hidden = true; units[0].hit.parentNode.appendChild(hand);
      const speak = async t => { if (talking) return; talking = true; try { await c.say(t); } catch (e) { /* đã thoát */ } talking = false; };
      const point = () => { const u = units.find(x => x.v < 1); if (!u) return; const r = u.btn.getBoundingClientRect(), o = hand.parentNode.getBoundingClientRect(), z = o.width / 1000 || 1; hand.style.left = (r.left + r.width / 2 - o.left) / z + 'px'; hand.style.top = (r.top + r.height * .55 - o.top) / z + 'px'; hand.hidden = false; };
      const sip = u => { if (over || u.v >= 1) return; quiet = performance.now(); hand.hidden = true; u.left = Math.min(.34, u.left + SIP); };
      units.forEach(u => {
        u.v = 0; u.left = 0; u.ids = new Set(); u.btn.dataset.count = 1; u.draw(0);
        u.hit.onpointerdown = e => { if (over || u.v >= 1) return; try { u.hit.setPointerCapture(e.pointerId); } catch (x) { /* máy cũ */ } u.ids.add(e.pointerId); sip(u); };
        u.hit.onpointerup = u.hit.onpointercancel = u.hit.onlostpointercapture = e => { u.ids.delete(e.pointerId); };
        u.hit.oncontextmenu = e => e.preventDefault();
        u.btn.onclick = e => { if (!e.detail) sip(u); };                // ngón tay thật đã tính ở pointerdown
      });
      const tick = now => {
        if (!units[0].hit.isConnected || !c.alive()) return;
        if (now - was > 1500) { units.forEach(u => { u.ids.clear(); u.left = 0; }); quiet = now; }     // vừa mở lại màn hình
        const dt = Math.min(.05, Math.max(0, now - was) / 1000); was = now; let any = false;
        for (const u of units) {
          const go = u.v < 1 && (u.ids.size > 0 || u.left > 0);
          if (go) { any = true; quiet = now; const d = HOLD * dt * (u.rate || 1); u.v = Math.min(1, u.v + d); u.left = Math.max(0, u.left - d); u.draw(u.v); if (now - beat > 190) { beat = now; noise(.24, 500 + u.v * 1500, .07); note(260 + u.v * 420, .1, 'sine', .07, 320 + u.v * 460); } }
          if (go !== u.was) { u.was = go; u.run(go); }
          if (u.v >= 1 && !u.end) { u.end = 1; u.run(false); u.was = false; delete u.btn.dataset.count; u.ids.clear(); G.sfx('pop'); if (u.full) u.full(); }
        }
        if (units.every(u => u.end)) { over = true; hand.remove(); c.ear.onclick = null; c.lock([c.ear], true); units.forEach(u => { u.hit.onpointerdown = u.hit.onpointerup = u.hit.onpointercancel = u.hit.onlostpointercapture = null; u.btn.onclick = null; }); done(); return; }
        if (!any && now - quiet > 7000) { quiet = now; point(); if (nags++ < 2) speak([EN(cue), tip]); }
        requestAnimationFrame(tick);
      };
      c.lock([c.ear], false); c.ear.onclick = () => { point(); speak([EN(cue), tip]); }; c.ear.onpointerup = e => { if (!e.isPrimary && !c.ear.disabled && c.ear.onclick) c.ear.onclick(); };
      requestAnimationFrame(tick); speak(EN(cue)); point();
    });
  }
  const splash = (box, x, y, col, n = 8) => { for (let i = 0; i < n; i++) { const e = G.el('div', 'BFU-d'); e.style.cssText = `left:${x - 9}px;top:${y - 10}px;background:${col};--x:${(i - (n - 1) / 2) * 34}px;--y:${-60 - (i % 3) * 34}px`; box.appendChild(e); setTimeout(() => e.remove(), 1000); } };
  const CARE = 'Con chạm và giữ nhé.';

  game({
    id: 'be_full', zone: 'math', title: 'Đầy Và Vơi', icon: '🥛', skill: 'toan.be_succhua', color: '#bfe8ff', rounds: 4,
    items: Object.fromEntries(Object.keys(I).map(k => [k, { lv: I[k][0] }])),
    tile: at('translate(29 92) scale(.44)', vessel('glass', .96, BLUE)) + at('translate(74 92) scale(.36)', vessel('glass', .28, BLUE)) + p('M4 94H96', 'none', S.replace('"3"', '"6"')),
    bg: meadow('#d4f1ff', '#c3e89a', '#94d374'),
    css: `.BFU{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;flex:none;touch-action:none}.BFU>svg{position:absolute;inset:0;width:1000px;height:668px;overflow:visible;pointer-events:none}
.BFU-b{position:absolute;padding:0;background:none;pointer-events:none}.BFU .st{display:none}.BFU .run .st,.BFU .run.st,.BFU-c.run .st{display:block;stroke-dasharray:34 5;animation:BFU-st .16s linear infinite}
.BFU .hd{transition:transform .18s;transform-box:fill-box;transform-origin:50% 100%}.BFU .run .hd{transform:rotate(-38deg)}.BFU .tank{transform-origin:400px 100px}.BFU .run .tank{animation:BFU-shake .16s linear infinite alternate}
.BFU .pal{transform-box:fill-box;transform-origin:50% 80%}.BFU .run .pal{animation:BFU-gulp .26s ease-in-out infinite alternate}.BFU .joy .pal{animation:BK-hop .5s ease-out infinite}
.BFU .tgt{animation:BFU-tg .7s ease-in-out infinite alternate}
.BFU-h{position:absolute;z-index:20;font-size:100px;line-height:1;margin:0 0 0 -44px;pointer-events:none;animation:BK-hand .6s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(43,33,64,.3))}
.BFU-d{position:absolute;width:18px;height:22px;border-radius:50% 50% 50% 50%/65% 65% 40% 40%;border:3px solid ${K};animation:BFU-dx .8s linear forwards;pointer-events:none;z-index:6}
.BFU-c{position:absolute;top:2px;width:340px;height:656px;padding:0;border-radius:44px;background:rgba(255,250,240,.86);border:6px solid ${K};touch-action:none;transition:opacity .35s,background .2s}.BFU-c>svg{width:328px;height:646px;display:block;overflow:visible;pointer-events:none}
.BK.be_full .BFU-c.gone{opacity:.45!important;transform:scale(.94)}.BK.be_full .BFU-c.glow{animation:BFU-gl .9s ease-in-out infinite}.BK.be_full .BFU-c.ok{animation:BFU-ok .8s;background:#d9ffc9}.BFU-c.pt{background:#fff3a8}
.BFU-q .BK-c{width:290px;height:310px}.BFU-q.three .BK-c{width:280px}.BFU-q .BK-c>svg{width:240px;height:240px}
@keyframes BFU-st{to{stroke-dashoffset:-39}}@keyframes BFU-shake{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}@keyframes BFU-gulp{to{transform:scale(1.06,.94)}}@keyframes BFU-tg{to{opacity:.45}}
@keyframes BFU-dx{45%{transform:translate(calc(var(--x) * .5),var(--y))}100%{transform:translate(var(--x),30px);opacity:.1}}
@keyframes BFU-gl{50%{box-shadow:0 0 0 16px #ffd23f}}@keyframes BFU-ok{40%{box-shadow:0 0 0 16px #ffd23f}}`,
    hello: 'Con chạm và giữ tay thì nước chảy nhé.', end: [EN('Full and empty!'), 'Bean rót nước giỏi quá!'],
    ask: k => [EN(Q[I[k][1]])], told: k => SEE[I[k][1]], label: k => (I[k][1] === 'more' ? `Bình nào chứa nhiều hơn (${{ 'more-wide': 'rộng, cao', 'more-tower': 'cao, dẹt', 'more-big': 'to, nhỏ' }[k]})` : `${NAME[I[k][1]]} (${VI[I[k][2]]})`),
    lines: [...Object.values(DO).map(EN), ...Object.values(WRONG).map(EN), CARE],
    card: k => {
      const [, kind, v, qv] = I[k], why = SEE[kind], out = { ask: [EN(Q[kind])], show: svg('teddy_wow', 170), why, brief: why };
      if (kind === 'more') { const mini = j => `<svg viewBox="0 0 330 650" style="width:86px;height:168px;display:block;overflow:visible">${column(j, 0, after(j))}</svg>`; out.opts = [{ html: mini(v[0]), ok: true }, { html: mini(v[1]) }]; return out; }
      out.opts = [{ html: pic(qv, F[kind], 180), ok: true }, { html: pic(qv, kind === 'empty' ? 1 : 0, 180) }]; return out;
    },
    play: async (c, k, lv) => {
      const [, kind, v, qv, col, who] = I[k], box = G.el('div', 'BFU'); c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      const wet = (g, j, f) => { g.querySelector('.wt').setAttribute('d', f > .004 ? shape(j, f, 3) : ''); g.querySelector('.sf').setAttribute('d', surf(j, f)); };

      if (kind === 'more') {
        const cols = G.shuffle(v).map((j, i) => { const b = G.el('button', 'BFU-c', `<svg viewBox="0 0 330 650">${column(j, 1, 0, 1)}</svg>`); b._k = j; b.style.left = 80 + i * 400 + 'px'; b.setAttribute('aria-label', i ? 'Bình bên phải' : 'Bình bên trái'); box.appendChild(b); return b; });
        const top = Math.max(...v.map(j => vol(j, 1)));
        await c.guard(pump(c, cols.map(b => {
          const j = b._k, all = vol(j, 1), src = b.querySelector('.src'), dst = b.querySelector('.dst'), st = b.querySelector('.st');
          return { hit: b, btn: b, rate: 1.1 * top / all > 1.9 ? 1.9 : 1.1 * top / all, draw: x => { const f = level('cup', all * x); wet(src, j, level(j, all * (1 - x))); wet(dst, 'cup', f); st.setAttribute('d', `M165 ${FOOT + 36}V${BASE - 8 - f * V.cup[0]}`); }, run: on => b.classList.toggle('run', on) };
        }), DO.more, CARE));
        await c.nap(350);
        const first = await c.choose(v[0], cols, [EN(Q.more)], { q: k, wrong: () => [EN(WRONG.more)] });
        const b = cols.find(x => x._k === v[0]), i = cols.indexOf(b); splash(box, 80 + i * 400 + 170, 390, BLUE, 10); noise(.3, 1400, .15);
        await c.say(SEE.more); await c.nap(300); return first;
      }

      // rót đầy, rót nửa, hoặc bạn thú uống cạn
      const z = v === 'bottle' ? 1.7 : 1.8, H = V[v][0] * z, X = kind === 'empty' ? 270 : 400, foot = 640, drink = kind === 'empty', aim = F[kind], goalY = foot - H * .5, w = half(v, .5) * z;
      const straw = `M${X - 10} ${foot - 20}L${X + 58} ${foot - H - 60}L734 ${who === 'cat' ? 430 : 446}`;
      box.innerHTML = `<svg viewBox="0 0 1000 668"><g class="rig">${p(`M${X - 210} 646H${X + 210}`, 'none', S.replace('"3"', '"16"'))}${p(`M${X - 210} 646H${X + 210}`, 'none', S.replace('"3"', '"8"').replace(K, '#c98a4b'))}
${drink ? at('translate(570 200) scale(3.4)', `<g class="pal">${A[who]}</g>`) : `<path class="st" d="" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="butt"/>`}
<g class="ves" transform="translate(${X} ${foot}) scale(${z})">${vessel(v, drink ? 1 : 0, col, 1)}</g>
${drink ? p(straw, 'none', S.replace('"3"', '"24"')) + p(straw, 'none', S.replace('"3"', '"15"').replace(K, '#fff')) + `<path class="st" d="${straw}" fill="none" stroke="${col}" stroke-width="13" stroke-linejoin="round"/>`
    : `<g class="tank">${p(`M${X - 170} 22q0-22 22-22h296q22 0 22 22v112q0 34-34 34H${X - 136}q-34 0-34-34z`, '#eafaff', S.replace('"3"', '"6"'))}${p(`M${X - 164} 42H${X + 164}V132q0 30-30 30H${X - 134}q-30 0-30-30z`, col, N)}${p(`M${X - 150} 58V104`, 'none', 'stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"')}${el(X - 44, 88, 9, 11, K, N)}${el(X + 44, 88, 9, 11, K, N)}${el(X - 41, 84, 3, 3, '#fff', N)}${el(X + 47, 84, 3, 3, '#fff', N)}${p(`M${X - 18} 108q18 18 36 0`, 'none', S.replace('"3"', '"6"'))}</g>${p(`M${X - 24} 168h48v26h-12v24h-24v-24h-12z`, '#c3cbdb', S.replace('"3"', '"5"'))}<g class="hd">${p(`M${X - 6} 188h12l0 -4h54q12 0 12 11t-12 11H${X - 6}z`, '#ff5a5a', S.replace('"3"', '"5"'))}</g>`}
${kind === 'half' ? `<g class="tgt">${p(`M${X - w - 34} ${goalY}H${X + w + 34}`, 'none', 'stroke="#ff3f6e" stroke-width="9" stroke-linecap="round" stroke-dasharray="20 15"')}${at(`translate(${X - w - 96} ${goalY - 27}) scale(.54)`, p('M100 50L52 88V64H2V36H52V12z', '#ff3f6e', S.replace('"3"', '"7"')))}</g>` : N}</g></svg>`;
      const rig = box.querySelector('.rig'), ves = rig.querySelector('.ves'), st = rig.querySelector('.st'), btn = G.el('button', 'BFU-b'); btn.setAttribute('aria-label', drink ? 'Uống' : 'Rót');
      btn.style.cssText = drink ? `left:${X - 130}px;top:${foot - H}px;width:260px;height:${H}px` : `left:${X - 180}px;top:0;width:360px;height:230px`; box.appendChild(btn);
      await c.guard(pump(c, [{ hit: box, btn, rate: kind === 'half' ? 1.5 : 1, draw: x => { const f = drink ? 1 - x : aim * x; wet(ves, v, f); if (!drink) st.setAttribute('d', `M${X} 218V${foot - 6 - f * H}`); }, run: on => rig.classList.toggle('run', on), full: () => { if (kind === 'full') splash(box, X, foot - H, col, 10); if (drink) { note(170, .35, 'sawtooth', .1, 90); rig.classList.add('joy'); } } }], DO[kind], CARE));
      c.mood('wow'); await c.say(SEE[kind]); await c.nap(250); c.mood('happy');

      box.remove(); const row = G.el('div', 'BK-row BFU-q' + (lv ? ' three' : '')); c.main.appendChild(row);
      const kinds = lv ? ['full', 'half', 'empty'] : ['full', 'empty'];
      const btns = G.shuffle(kinds).map((j, i) => { const b = G.el('button', 'BK-c', pic(qv, F[j], 240)); b._k = j; b.setAttribute('aria-label', NAME[j]); b.style.animationDelay = i * .1 + 's'; row.appendChild(b); return b; });
      const first = await c.choose(kind, btns, [EN(Q[kind])], { q: k, wrong: j => [EN(WRONG[j])] });
      return first;
    },
  });
})();


// ===== Trò của Bean: con vật con lớn lên thành con gì (be_grow) =====
// Chọn đúng con lớn, rồi bé chạm ông mặt trời: mỗi lần chạm là một ngày qua, con vật lớn thêm một nấc.
(function () {
  const { EN, game, svg, A, S, K, p, el, meadow, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kh.be_lonlen': 'Con vật và người lớn lên' });
  const N = '', T = (t, a) => `<g transform="${t}">${a}</g>`, W = S.replace(K, '#fff'), fat = (w, c = K) => S.replace('"3"', `"${w}"`).replace(K, c), thin = fat(2);
  const eye = (x, y, r = 4) => el(x, y, r, r * 1.2, K, N) + el(x + r * .35, y - r * .45, r * .38, r * .38, '#fff', N);
  const leg = (x, y, h, f, w = 11) => p(`M${x} ${y}v${h}`, 'none', fat(w + 5)) + p(`M${x} ${y}v${h}`, 'none', fat(w, f));
  // con con: ngồi, đầu to, người bé. Con lớn: đứng bốn chân, thân dài, đầu nhỏ hơn so với thân
  const sit = (head, fur, belly, tail) => tail + el(50, 78, 23, 18, fur) + el(50, 80, 13, 13, belly, N) + el(38, 94, 9, 5.5, fur) + el(62, 94, 9, 5.5, fur) + T('translate(14 -2) scale(.72)', head);
  const stand = (head, fur, tail, extra = '', far = fur) => tail + p('M26 40L46 62', 'none', fat(24)) + leg(48, 72, 19, far) + leg(82, 72, 19, far) + p('M30 54Q34 44 56 46Q84 42 92 54Q96 70 88 80Q60 86 36 80Q26 72 30 54z', fur) + p('M27 41L46 62', 'none', fat(18, fur)) + extra + leg(39, 78, 14, fur) + leg(73, 78, 14, fur) + T('translate(-3 2) scale(.56)', head);
  const calfHead = A.cow.slice(A.cow.indexOf('<ellipse'));             // đầu bò không sừng
  const wing = (s, f, g) => p(`M50 50Q${50 + s * 16} 4 ${50 + s * 42} 12Q${50 + s * 52} 40 ${50 + s * 12} 54Q${50 + s * 40} 58 ${50 + s * 32} 82Q${50 + s * 16} 96 50 60z`, f) + el(50 + s * 29, 30, 8, 9, g) + el(50 + s * 21, 70, 6, 6, '#fff', thin);
  const grub = (n, r) => Array.from({ length: n }, (_, i) => { const x = 88 - i * (58 / (n - 1)), y = 76 - (i % 2) * 5; return p(`M${x} ${y + r - 2}v7`, 'none', fat(5)) + el(x, y, r, r, i % 2 ? '#ffd23f' : '#7bcf4f'); }).join('') + el(24, 66, 17, 17, '#7bcf4f') + eye(18, 64) + eye(30, 64) + p('M18 73q6 5 12 0') + p('M18 50q-2-10-9-11M30 50q2-10 9-11') + el(9, 39, 3, 3, '#ff5a7a', thin) + el(39, 39, 3, 3, '#ff5a7a', thin);
  const skin = '#ffd9b0', hair = '#4a3020';
  // người: đầu (tâm 50, y; cỡ s) dùng chung cho ba tuổi, để thấy vẫn là một người
  const face = (y, s, top) => T(`translate(50 ${y}) scale(${s}) translate(-50 -50)`, el(16, 54, 6, 8, skin) + el(84, 54, 6, 8, skin) + el(50, 52, 35, 33, skin) + top + eye(37, 54, 4.6) + eye(63, 54, 4.6) + el(26, 65, 6, 4, '#ff9fb2', N) + el(74, 65, 6, 4, '#ff9fb2', N) + p('M41 68q9 9 18 0', '#ff7f8f'));
  const cut = p('M14 50Q12 14 50 14t36 36q-8-2-12-14q-18 8-40-2q-6 12-20 16z', hair);
  Object.assign(A, {
    GR_puppy: sit(A.dog, '#e0a868', '#fff3df', p('M70 82q18 0 18-16', 'none', fat(12)) + p('M70 82q18 0 18-16', 'none', fat(7, '#e0a868'))),
    GR_dog: stand(A.dog, '#e0a868', p('M88 54q14-6 10-24', 'none', fat(14)) + p('M88 54q14-6 10-24', 'none', fat(8, '#8a5a34')), p('M62 46q22-2 28 8q-2 14-14 12q-14-4-14-20z', '#8a5a34', N)),
    GR_kitten: sit(A.cat, '#ff9f43', '#fff3df', p('M70 86q22 2 20-22', 'none', fat(11)) + p('M70 86q22 2 20-22', 'none', fat(6, '#ff9f43'))),
    GR_cat: stand(A.cat, '#ff9f43', p('M88 56q14-10 6-28q-4-12-14-8', 'none', fat(12)) + p('M88 56q14-10 6-28q-4-12-14-8', 'none', fat(7, '#ff9f43')), p('M62 47v12M72 46v13M82 46v12', 'none', fat(5, '#d9741a'))),
    GR_calf: sit(calfHead, '#fff', '#ffe3ea', p('M70 84q20 0 18-14', 'none', fat(4)) + el(88, 67, 4, 6, K, N)),
    GR_cow: stand(A.cow, '#fff', p('M91 54q10 8 7 24', 'none', fat(4)) + el(98, 82, 4, 7, K, N), p('M60 46q18-2 22 6q0 14-12 14q-12-4-10-20zM85 66q7-2 7 6q-4 5-8 3q-4-6 1-9zM50 68q8-2 9 5q-3 7-10 5q-5-6 1-10z', K, N) + p('M49 82q7 12 15 0z', '#ffb3c1')),
    GR_chick: p('M38 84v9M56 84v9M31 95h11M49 95h11', 'none', fat(4, '#e0792a')) + el(48, 62, 29, 25, '#ffe04f') + p('M48 58q20-8 24 6q-8 14-22 6z', '#ffc21f') + el(36, 40, 21, 20, '#ffe04f') + p('M36 21q-3-8 3-10M38 21q4-6 9-5', 'none', S) + eye(31, 38) + p('M17 38L5 44l13 5z', '#ff8c2f') + el(38, 49, 4, 3, '#ff9fb2', N),
    GR_hen: p('M44 88v7M60 88v7M36 97h13M53 97h13', 'none', fat(4, '#e0792a')) + p('M66 56Q70 24 92 18Q100 22 96 32Q104 38 98 46Q102 56 90 64Q78 76 64 72z', '#7a3b1e') + p('M22 26Q30 10 42 22Q48 44 66 50Q88 56 84 72Q76 92 50 91Q22 88 20 60z', '#c9602a') + p('M42 58q24-8 34 6q-10 20-30 10z', '#e8925a') + p('M20 20q-4-10 4-12q2-6 8-3q6-5 10 2q8 0 5 9q-2 6-8 5q-10-2-19-1z', '#ff3f3f') + p('M20 26L4 33l16 7z', '#ffb02f') + p('M21 40q-6 12 3 13q8-2 3-13z', '#ff3f3f') + eye(31, 29),
    GR_duckling: p('M42 86l-6 9h12zM60 86l-6 9h12z', '#ff8c2f') + p('M14 66Q20 52 34 56H64Q84 54 90 48Q92 84 58 89Q18 90 14 66z', '#ffe77a') + p('M44 64q20-6 28 4q-8 14-24 6z', '#ffd23f') + el(34, 38, 22, 21, '#ffe77a') + p('M34 17q-2-7 4-9M37 18q4-5 8-4') + p('M16 36q-14-2-16 6q6 8 18 4z', '#ff8c2f') + eye(30, 33) + el(36, 46, 4, 3, '#ff9fb2', N),
    GR_duck: p('M46 86l-6 10h14zM62 86l-6 10h14z', '#ff8c2f') + p('M22 28Q24 8 42 10Q58 14 54 34Q50 46 62 48Q82 50 98 40Q100 86 60 88Q20 88 24 58Q28 46 24 38z', '#fff') + p('M46 60q22-10 36 2q-10 20-32 10z', '#dfe8f5') + p('M27 45q12 6 24 0', 'none', fat(6, '#3fae5a')) + p('M23 24q-18-2-21 8q8 8 22 3z', '#ff8c2f') + eye(35, 24),
    GR_tadpole: p('M56 54Q74 34 82 50T100 44Q98 66 84 64T56 66z', '#7fa05a') + el(38, 58, 28, 23, '#5f8248') + el(34, 68, 16, 9, '#8fb56e', N) + el(24, 52, 7, 8, '#fff') + el(44, 52, 7, 8, '#fff') + el(24, 53, 3.6, 4.6, K, N) + el(44, 53, 3.6, 4.6, K, N) + p('M26 68q8 6 16 0'),
    GR_legs: p('M58 58Q74 46 82 56T96 54Q94 68 82 66T58 68z', '#7fb05a') + p('M52 72q14 2 10 12l12 4M28 74q-8 6-4 14l-10 2', 'none', fat(10)) + p('M52 72q14 2 10 12l12 4M28 74q-8 6-4 14l-10 2', 'none', fat(5, '#6cbf52')) + el(38, 56, 29, 25, '#64b04e') + el(36, 68, 17, 9, '#a5d98a', N) + el(24, 40, 9, 10, '#fff') + el(48, 40, 9, 10, '#fff') + el(24, 41, 4.4, 5.6, K, N) + el(48, 41, 4.4, 5.6, K, N) + p('M24 62q12 10 24 0'),
    GR_frog: p('M24 62Q-4 62 6 88l22 4zM76 62q28 0 18 26l-22 4z', '#58b03e') + p('M2 95q8-9 28-5M98 95q-8-9-28-5', 'none', fat(8)) + p('M2 95q8-9 28-5M98 95q-8-9-28-5', 'none', fat(4, '#6cc94f')) + el(50, 72, 28, 22, '#6cc94f') + el(50, 77, 18, 15, '#d6f5b0', N) + leg(36, 76, 14, '#6cc94f', 7) + leg(64, 76, 14, '#6cc94f', 7) + T('translate(12 -4) scale(.76)', A.frog),
    GR_cater: p('M2 90Q40 80 98 88Q60 102 2 90z', '#4fae4a') + grub(5, 13),
    GR_cocoon: p('M8 8q44 10 84-2', 'none', fat(12)) + p('M8 8q44 10 84-2', 'none', fat(7, '#a8713f')) + p('M72 10q16-8 24 6q-12 10-24-6z', '#6cc94f') + p('M50 12v10') + p('M50 20q24 12 20 42q-6 26-20 34q-14-8-20-34q-4-30 20-42z', '#b8d977') + p('M33 38q17 12 34 0M30 56q20 14 40 0M34 74q16 11 32 0', 'none', S.replace(K, '#7fa53f')),
    GR_butterfly: wing(-1, '#7f8cff', '#ffe04f') + wing(1, '#7f8cff', '#ffe04f') + p('M44 34Q50 28 56 34L55 82Q50 92 45 82z', '#5b3a7a') + el(50, 28, 11, 11, '#ffd9a0') + eye(46, 27, 2.6) + eye(54, 27, 2.6) + p('M46 32q4 4 8 0', 'none', thin) + p('M45 18Q42 6 34 5M55 18Q58 6 66 5') + el(34, 5, 3, 3, '#ff5a7a', thin) + el(66, 5, 3, 3, '#ff5a7a', thin),
    GR_fish: A.fish, GR_bee: A.bee,
    GR_baby: p('M32 70l-16 11M68 70l16 11', 'none', fat(14)) + p('M32 70l-16 11M68 70l16 11', 'none', fat(9, skin)) + p('M30 66Q50 56 70 66Q80 92 66 96H34Q20 92 30 66z', '#ffd23f') + el(30, 91, 12, 8, skin) + el(70, 91, 12, 8, skin) + p('M50 78v10', 'none', thin) + face(36, .84, p('M46 20q-6-12 6-12q8 2 2 8', 'none', fat(5, hair))),
    GR_child: leg(42, 80, 13, '#3f7fe0', 9) + leg(58, 80, 13, '#3f7fe0', 9) + p('M34 56q-12 6-12 18M66 56q12 6 12 18', 'none', fat(12)) + p('M34 56q-12 6-12 18M66 56q12 6 12 18', 'none', fat(7, skin)) + p('M34 52h32l4 28H30z', '#ffd23f') + p('M30 78h40v7H30z', '#3f7fe0', thin) + face(30, .66, cut) + el(41, 96, 8, 4, '#ff5a5a', thin) + el(60, 96, 8, 4, '#ff5a5a', thin),
    GR_grown: leg(43, 64, 28, '#3f7fe0', 9) + leg(57, 64, 28, '#3f7fe0', 9) + p('M37 36q-12 8-12 26M63 36q12 8 12 26', 'none', fat(11)) + p('M37 36q-12 8-12 26M63 36q12 8 12 26', 'none', fat(6, skin)) + p('M35 32Q50 26 65 32l3 34H32z', '#ffd23f') + p('M44 30l6 7l6-7', '#fff', thin) + p('M32 60h36v8H32z', '#3f7fe0', thin) + face(17, .42, cut) + el(42, 96, 8, 4, '#7a4a2a', thin) + el(59, 96, 8, 4, '#7a4a2a', thin),
  });
  // khoá: [con con, con lớn, câu tiếng Việt, mức, bốn nấc lớn lên [hình, cỡ]]
  const two = (a, b) => [[a, .5], [a, .64], [a, .8], [b, 1.05]];
  const Q = {
    puppy: ['a puppy', 'dog', 'Chó con lớn lên thành chó lớn.', 0, two('GR_puppy', 'GR_dog')], kitten: ['a kitten', 'cat', 'Mèo con lớn lên thành mèo lớn.', 0, two('GR_kitten', 'GR_cat')], chick: ['a chick', 'hen', 'Gà con lớn lên là gà mái.', 0, [['GR_chick', .42], ['GR_chick', .56], ['GR_chick', .72], ['GR_hen', 1]]],
    calf: ['a calf', 'cow', 'Bê con lớn lên thành bò.', 1, two('GR_calf', 'GR_cow')], duckling: ['a duckling', 'duck', 'Vịt con lớn lên thành vịt lớn.', 1, [['GR_duckling', .42], ['GR_duckling', .56], ['GR_duckling', .72], ['GR_duck', 1]]],
    tadpole: ['a tadpole', 'frog', 'Nòng nọc lớn lên thành ếch.', 2, [['GR_tadpole', .5], ['GR_tadpole', .7], ['GR_legs', .8], ['GR_frog', 1]]], cater: ['a caterpillar', 'butterfly', 'Sâu bướm lớn lên thành bướm.', 2, [['GR_cater', .55], ['GR_cater', .8], ['GR_cocoon', .95], ['GR_butterfly', 1.05]]],
    baby: ['a baby', 'grown', 'Con cũng đang lớn lên từng ngày đấy.', 0, [['GR_baby', .5], ['GR_baby', .6], ['GR_child', .8], ['GR_grown', 1.15]]],
  };
  const BIG = { dog: 'a dog', cat: 'a cat', hen: 'a hen', cow: 'a cow', duck: 'a duck', frog: 'a frog', butterfly: 'a butterfly', grown: 'a grown-up', fish: 'a fish', bee: 'a bee' }, BIGLV = { cow: 1, duck: 1, frog: 2, butterfly: 2, fish: 2, bee: 2, grown: 9 };
  const NEAR = { tadpole: 'fish', cater: 'bee', duckling: 'hen', chick: 'duck', calf: 'dog' };                       // con dễ nhầm, chỉ dùng khi đủ ba thẻ
  const its = k => EN(`It's ${Q[k][0]}.`), ASK = EN('What will it grow into?'), told = k => [EN(`${Q[k][0].replace('a', 'A')} grows into ${BIG[Q[k][1]]}.`), Q[k][2]], wrong = j => [EN(`That's ${BIG[j]}.`)];
  const SUN = EN('Tap the sun!'), TIP = 'Con chạm ông mặt trời, một ngày nữa trôi qua.', GROW = EN('Grow!'), CHILD = EN('A child!');

  const sun = `<svg viewBox="0 0 100 100">${Array.from({ length: 10 }, (_, i) => p('M50 2l7 15H43z', '#ffb400', `${thin} transform="rotate(${i * 36} 50 50)"`)).join('')}${el(50, 50, 31, 31, '#ffd23f')}${eye(40, 46)}${eye(60, 46)}${p('M39 57q11 12 22 0z', '#ff7f8f')}${el(31, 56, 4, 3, '#ff9f5a', N)}${el(69, 56, 4, 3, '#ff9f5a', N)}</svg>`;
  const land = `<svg viewBox="0 0 890 140" preserveAspectRatio="none">${p('M0 34Q220-14 450 20T890 16V140H0z', '#8bd668', N)}${p('M0 74Q240 40 470 66T890 58V140H0z', '#74c455', N)}</svg>`;
  const pond = `<svg viewBox="0 0 520 120" class="GR-pond">${el(260, 60, 250, 52, '#6cc8f7', fat(5, '#3f9fd0'))}${p('M70 56q14-9 28 0t28 0M340 84q14-9 28 0t28 0M390 42q12-8 24 0', 'none', W.replace('"3"', '"5"'))}</svg>`;

  const press = (c, b, ask, tip) => c.guard(new Promise((ok, no) => {                     // chờ bé chạm một nút; ngồi yên thì nhắc tối đa hai lần
    let busy = true, at = 0, t = 0, nags = 0;
    const open = () => { clearTimeout(t); if (nags < 2) t = setTimeout(() => { if (!c.alive() || busy) return; nags++; hear([].concat(ask, tip)); }, 7000); busy = false; b.dataset.count = 1; c.lock([b, c.ear], false); at = performance.now(); };
    const shut = () => { clearTimeout(t); busy = true; delete b.dataset.count; c.lock([b, c.ear], true); };
    const early = () => busy || performance.now() - at < 350;
    const hear = async x => { shut(); try { await c.say(x); open(); } catch (e) { no(e); } };
    b.onclick = () => { if (early()) return; shut(); ok(); };
    c.ear.onclick = () => { if (!early()) hear(ask); };
    [b, c.ear].forEach(x => { x.onpointerup = e => { if (!e.isPrimary && !x.disabled && x.onclick) x.onclick(); }; });
    open();
  }));

  const plans = new WeakMap();                                        // mỗi lượt: hai con vật, câu cuối là em bé
  const plan = (c, lv) => {
    if (!plans.has(c)) { const ks = G.shuffle(Object.keys(Q).filter(k => k !== 'baby' && Q[k][3] <= lv)), top = ks.filter(k => Q[k][3] === lv); plans.set(c, { list: [...G.shuffle([...new Set([...top.slice(0, 2), ...ks])].slice(0, 2)), 'baby'], i: 0 }); }
    return plans.get(c);
  };
  const alts = (k, n, lv) => { const ok = Object.keys(BIG).filter(j => j !== Q[k][1] && (BIGLV[j] || 0) <= lv), near = n > 1 && ok.includes(NEAR[k]) ? [NEAR[k]] : []; return [...near, ...G.shuffle(ok.filter(j => !near.includes(j)))].slice(0, n); };
  const VOICE = { puppy: () => { note(330, .14, 'square', .12, 180); setTimeout(() => note(330, .16, 'square', .12, 170), 240); }, kitten: () => note(620, .5, 'triangle', .22, 420), chick: () => [0, 1, 2].forEach(i => setTimeout(() => note(520, .1, 'square', .1, 400), i * 160)), calf: () => note(150, .8, 'sawtooth', .1, 110), duckling: () => [0, 1].forEach(i => setTimeout(() => note(300, .16, 'sawtooth', .1, 220), i * 220)), tadpole: () => [0, 1].forEach(i => setTimeout(() => note(140, .2, 'square', .1, 240), i * 260)), cater: () => [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => note(f, .25, 'triangle', .16), i * 110)), baby: () => [523, 659, 784].forEach((f, i) => setTimeout(() => note(f, .3, 'triangle', .2), i * 130)) };

  game({
    id: 'be_grow', zone: 'world', title: 'Lớn Lên Từng Ngày', icon: '🐣', skill: 'kh.be_lonlen', color: '#c9ecff', rounds: 3,
    tile: T('translate(0 50) scale(.42)', A.GR_puppy) + T('translate(34 28) scale(.64)', A.GR_dog) + T('translate(4 0) scale(.36)', sun.replace(/<\/?svg[^>]*>/g, '')),
    items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k][3] }])),
    bg: meadow('#ffe9c9', '#b8e58f', '#8bd268'),
    css: `.GR{position:absolute;inset:0}.GR-s{position:absolute;left:0;top:0;width:890px;height:388px;border-radius:40px;border:6px solid ${K};box-sizing:border-box;overflow:hidden;background:#bfeaff;transition:height .6s ease-in-out}.GR.big .GR-s{height:656px}
.GR-l{position:absolute;left:0;bottom:0;width:100%;height:120px;transition:height .6s}.GR-l svg{width:100%;height:100%;display:block}.GR.big .GR-l{height:170px}
.GR-pond{position:absolute;left:0;bottom:-26px;width:520px;height:120px;margin-left:-260px;transform:scale(.62);transition:transform .6s}.GR.big .GR-pond{transform:none;bottom:-34px}
.GR-n{position:absolute;inset:0;background:#26336e;opacity:0;pointer-events:none}.GR-n i{position:absolute;width:12px;height:12px;border-radius:50%;background:#fff6c4}
.GR-a{position:absolute;left:220px;bottom:46px;width:0;height:0;transition:left .6s ease-in-out,bottom .6s}.GR.big .GR-a{left:360px;bottom:66px}
.GR-a>div{position:absolute;left:-210px;bottom:0;width:420px;height:420px;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.3,1.7,.5,1)}.GR-a>div>svg{width:420px;height:420px}.GR-a>div>div{transform-origin:50% 100%}
.GR-a .idle{animation:GR-idle .9s ease-in-out infinite alternate}.GR-a .joy{animation:GR-joy .5s ease-out infinite}.GR-a .fly{animation:GR-fly 1.6s ease-in-out infinite}
.GR-q{position:absolute;left:560px;top:64px;width:220px;height:220px;border-radius:44px;border:8px dashed ${K};background:rgba(255,250,240,.75);box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:130px;font-weight:900;color:${K};transition:opacity .3s}.GR-w{position:absolute;left:400px;top:126px;width:120px;height:90px;transition:opacity .3s}.GR.big .GR-q,.GR.big .GR-w{opacity:0}
.GR-c{position:absolute!important;top:408px;width:236px!important;height:236px!important}.GR-c>svg{width:192px!important;height:192px!important}
.GR-sun{position:absolute;right:26px;top:22px;width:210px;height:210px;background:none;border:0;padding:0;border-radius:50%}.GR-sun svg{width:210px;height:210px;display:block;overflow:visible}.GR-sun:not(:disabled) svg{animation:GR-beat .5s ease-in-out infinite alternate}
.GR-k{position:absolute;width:44px;height:44px;pointer-events:none;animation:GR-k .9s ease-out forwards}
@keyframes GR-idle{to{transform:scale(1.03,.97)}}@keyframes GR-joy{45%{transform:translateY(-34px) scale(.98,1.04)}}@keyframes GR-fly{25%{transform:translate(-40px,-70px) rotate(-8deg)}50%{transform:translateY(-110px)}75%{transform:translate(40px,-60px) rotate(8deg)}}@keyframes GR-beat{to{transform:scale(1.1) rotate(8deg)}}@keyframes GR-k{from{transform:scale(.3)}to{transform:translate(var(--x),var(--y)) scale(1.2);opacity:0}}`,
    hello: 'Con vật nào cũng lớn lên. Con đoán xem lớn lên thành con gì nhé.', end: [EN('We all grow up!'), 'Ăn ngon, ngủ đủ thì Bean mau lớn.'],
    ask: k => [its(k), ASK], told, label: k => `${Q[k][0]} → ${BIG[Q[k][1]]}`,
    card: k => ({ ask: [its(k), ASK], show: svg(Q[k][4][0][0], 190), opts: [{ html: svg('GR_' + Q[k][1], 160), ok: true }, { html: svg('GR_' + alts(k, 1, 0)[0], 160) }], why: told(k), brief: told(k) }),
    lines: [SUN, TIP, GROW, CHILD, ...Object.keys(BIG).filter(j => j !== 'grown').flatMap(wrong)],
    play: async (c, _, lv) => {
      const pl = plan(c, lv), n = pl.i++, k = pl.list[n], big = Q[k][1], st = Q[k][4], wet = k === 'tadpole';
      const box = G.el('div', 'GR'), sc = G.el('div', 'GR-s', `<div class="GR-l">${land}</div>`), an = G.el('div', 'GR-a', (wet ? pond : '') + '<div><div class="idle"></div></div>'), night = G.el('div', 'GR-n', [[60, 40], [190, 90], [330, 36], [480, 100], [640, 50], [800, 110]].map(a => `<i style="left:${a[0]}px;top:${a[1]}px"></i>`).join(''));
      sc.append(night, an, G.el('div', 'GR-w', `<svg viewBox="0 0 120 90" style="width:120px;height:90px">${p('M4 32H64V8L116 45L64 82V58H4z', '#ffd23f', fat(5))}</svg>`), G.el('div', 'GR-q', '?')); box.appendChild(sc); c.main.appendChild(box);
      const size = an.lastElementChild, body = size.firstChild; let zoom = .62 / st[0][1] * .92;
      const show = i => { const [a, s] = st[i]; if (body._a !== a) { body._a = a; body.innerHTML = svg(a, 420); } size.style.transform = `scale(${s * zoom})`; };
      show(0);
      const list = G.shuffle([big, ...alts(k, lv ? 2 : 1, lv)]), x0 = 445 - (list.length * 236 + (list.length - 1) * 48) / 2;
      const btns = list.map((j, i) => { const b = G.el('button', 'BK-c GR-c', svg('GR_' + j)); b._k = j; b.style.left = x0 + i * 284 + 'px'; b.style.animationDelay = i * .12 + 's'; box.appendChild(b); return b; });
      const first = await c.choose(big, btns, [its(k), ASK], { q: k, wrong });

      // sân rộng ra, mặt trời lên: ba lần chạm là ba lần lớn
      btns.forEach(b => b.remove()); box.classList.add('big'); zoom = 1; show(0);
      const sb = G.el('button', 'GR-sun', sun); sb.disabled = true; sb.setAttribute('aria-label', 'Mặt trời'); sc.appendChild(sb);
      sb.animate([{ transform: 'translateY(260px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'ease-out' });
      await c.say(n ? SUN : [SUN, TIP]);
      for (let i = 1; i < 4; i++) {
        await press(c, sb, SUN, TIP);
        note(392 * [1, 1.25, 1.5][i - 1], .5, 'triangle', .22);
        sb.animate([{ transform: 'none' }, { transform: 'translate(140px,330px)', offset: .42 }, { transform: 'translate(-880px,330px)', offset: .43 }, { transform: 'translate(-430px,-20px)', offset: .75 }, { transform: 'none' }], { duration: 1000, easing: 'ease-in-out' });
        night.animate([{ opacity: 0 }, { opacity: .7, offset: .42 }, { opacity: 0, offset: .8 }], { duration: 1000 });
        await c.nap(480); show(i); G.sfx(i < 3 ? 'pop' : 'star');
        for (let j = 0; j < (i < 3 ? 5 : 10); j++) { const e = G.el('div', 'GR-k', '<svg viewBox="0 0 100 100"><path d="M50 4l12 34 34 12-34 12-12 34-12-34L4 50l34-12z" fill="#ffe04f" stroke="#2b2140" stroke-width="5"/></svg>'), a = j * 6.28 / (i < 3 ? 5 : 10); e.style.cssText = `left:${340 + Math.cos(a) * 110}px;top:${410 - st[i][1] * 170 + Math.sin(a) * 110}px;--x:${Math.cos(a) * 110}px;--y:${Math.sin(a) * 90}px`; sc.appendChild(e); setTimeout(() => e.remove(), 950); }
        await c.nap(560); if (st[i][0] === 'GR_child') await c.say(CHILD); else if (i === 1) await c.say(GROW);
      }
      body.className = k === 'cater' ? 'fly' : 'joy'; VOICE[k](); c.host.classList.add('joy');
      await c.say(told(k)); await c.nap(500);
      return first;
    },
  });
})();


// ===== Trò của Bean: cắt đôi cho đều (be_half) =====
// Bé chọn chỗ đặt dao, bánh được cắt thật và hai bạn hai bên mỗi bạn nhận một phần. Cắt lệch thì thấy miếng to miếng nhỏ rồi bánh liền lại.
// Mức 2: cắt tiếp lần nữa thành bốn phần cho bốn bạn.
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'toan.be_catdoi': 'Một nửa, phần bằng nhau' });
  const N = '', S2 = S.replace('"3"', '"1.6"'), four = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const each = f => four.map(([x, y]) => `<g transform="translate(50 50) scale(${x} ${y})">${f}</g>`).join('');
  const ROUND = r => `M${50 - r} 50a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, SQ = (a, r) => `M${a + r} ${a}H${100 - a - r}q${r} 0 ${r} ${r}V${100 - a - r}q0 ${r} ${-r} ${r}H${a + r}q${-r} 0 ${-r} ${-r}V${a + r}q0 ${-r} ${r} ${-r}z`;
  const APPLE = 'M50 22Q32 10 16 24Q2 42 12 66Q24 94 42 93Q50 90 58 93Q76 94 88 66Q98 42 84 24Q68 10 50 22z';
  // món: [tên, đường viền (để tô mép cắt), hình cân hai bên, màu ruột ở mép cắt]
  const THIN = S.replace('"3"', '"2"');               // món vẽ rất to nên nét mảnh hơn
  const FOOD = ((S, p, el) => ({
    pizza: ['bánh pizza', ROUND(47), p(ROUND(47), '#dd9a48') + p(ROUND(38), '#ffd45e', S2) + each(el(17, 17, 8, 8, '#e8473f', S2) + el(14, 15, 2, 2, '#ffa59b', N) + p('M27 5q6-3 7 3q-6 3-7-3z', '#4fae3f', S.replace('"2"', '"1.2"')) + p('M5 27q-3 6 3 7q3-6-3-7z', '#4fae3f', S.replace('"2"', '"1.2"')))],
    toast: ['bánh mì kẹp', SQ(4, 14), p(SQ(4, 14), '#6cc94f') + p(SQ(8, 12), '#ff6b57', S2) + p(SQ(11, 12), '#c9803a') + p(SQ(17, 10), '#ffe6b8', N) + each(p('M12 14v5M22 8v5M24 23v5', 'none', S.replace('"2"', '"2.5"').replace(K, '#dba765')))],
    melon: ['dưa hấu', ROUND(47), p(ROUND(47), '#3f9e3c') + p(ROUND(41), '#eaf7c8', N) + p(ROUND(37), '#ff5367', N) + each(p('M11 14q4 2 3 7q-5-1-3-7zM24 10q4 2 3 7q-5-1-3-7zM10 27q4 2 3 7q-5-1-3-7z', K, N))],
    apple: ['quả táo', APPLE, p(APPLE, '#ff4d4d') + p('M50 24V7', 'none', S.replace('"2"', '"5"').replace(K, '#7a4a24')) + p('M53 12q10-13 24-7q-8 13-24 7zM47 12q-10-13-24-7q8 13 24 7z', '#6cc94f', S2) + el(25, 42, 5, 11, '#ffb0b0', N) + el(75, 42, 5, 11, '#ffb0b0', N)],
    cookie: ['bánh quy', ROUND(46), p(ROUND(46), '#dda055') + p(ROUND(38), '#ecba74', N) + each(el(14, 13, 6.5, 5.5, '#5b3320', N) + el(29, 20, 5, 4.5, '#5b3320', N) + el(12, 31, 5.5, 5, '#5b3320', N))],
    cake: ['bánh kem', ROUND(47), p(ROUND(47), '#ffa9c4') + p(ROUND(37), '#fff3f7', S2) + each([15, 45, 75].map(a => el(42 * Math.cos(a * Math.PI / 180), 42 * Math.sin(a * Math.PI / 180), 6, 6, '#fff', S2)).join('') + p('M18 9q8 0 9 7q0 8-9 14q-9-6-9-14q1-7 9-7z', '#ff4560', S2) + p('M18 13q-5 0-6-4q3-2 6-1q3-1 6 1q-1 4-6 4z', '#5fbf47', N) + el(15, 19, 1.1, 1.6, '#ffe08a', N) + el(21, 19, 1.1, 1.6, '#ffe08a', N))],
    waffle: ['bánh tổ ong', SQ(5, 6), p(SQ(5, 6), '#d98f3a') + each([[2, 2], [23, 2], [2, 23], [23, 23]].map(([x, y]) => p(`M${x} ${y}h18v18h-18z`, '#f6c667', S2) + p(`M${x + 4} ${y + 14}v-10h10`, 'none', S.replace('"2"', '"2"').replace(K, '#c47a2c'))).join(''))],
  }))(THIN, (d, f, x = THIN) => p(d, f, x), (a, b, c, d, f, x = THIN) => el(a, b, c, d, f, x));
  let uid = 0;
  // một miếng: phần trong ô [x0,y0,x1,y1] (trên 100), mép cắt được viền theo dáng món
  const part = (f, [x0, y0, x1, y1]) => {
    const a = 'BHF' + ++uid, line = (d, on) => (on ? p(d, 'none', S.replace('"3"', '"4"')) : '');
    return `<clipPath id="${a}"><path d="M${x0 || -9} ${y0 || -9}H${x1 === 100 ? 109 : x1}V${y1 === 100 ? 109 : y1}H${x0 || -9}z"/></clipPath><clipPath id="${a}s"><path d="${FOOD[f][1]}"/></clipPath><g clip-path="url(#${a})">${FOOD[f][2]}<g clip-path="url(#${a}s)">${line(`M${x0} -9V109`, x0 > 0)}${line(`M${x1} -9V109`, x1 < 100)}${line(`M-9 ${y0}H109`, y0 > 0)}${line(`M-9 ${y1}H109`, y1 < 100)}</g></g>`;
  };
  const grid = (xs, ys) => ys.slice(1).flatMap((y1, j) => xs.slice(1).map((x1, i) => [xs[i], ys[j], x1, y1]));
  const cutPic = (f, xs, ys, px = 180) => `<svg viewBox="-9 -9 118 118" style="width:${px}px;height:${px}px;display:block;overflow:visible">${grid(xs, ys).map(r => `<g transform="translate(${r[0] ? 5 : r[2] < 100 ? -5 : 0} ${r[1] ? 5 : r[3] < 100 ? -5 : 0})">${part(f, r)}</g>`).join('')}</svg>`;

  // dao nhựa đồ chơi: lưỡi màu, đầu tròn, không giống dao thật trong bếp
  const KNIFE = `<svg viewBox="0 0 100 100">${p('M35 50H65V82a15 15 0 0 1-30 0z', '#8be0c4')}${p('M43 56V82', 'none', S.replace('"3"', '"5"').replace(K, '#fff'))}${p('M38 50V16q0-12 12-12t12 12V50z', '#ff8f2e')}${p('M32 44H68V53H32z', '#ffd23f')}${el(50, 17, 4, 4, '#fff')}</svg>`;
  const PAL = ['rabbit', 'cat', 'dog', 'pig'], MOUTH = { rabbit: 77, cat: 69, dog: 72, pig: 79 };
  const PLATE = `<svg viewBox="0 0 240 80">${el(120, 46, 114, 30, '#c9d6e6')}${el(120, 38, 114, 30, '#fff')}${el(120, 37, 80, 18, '#eaf2fb', 'stroke="#c2d2e4" stroke-width="3"')}</svg>`;
  const Q = {}; for (const [lv, n, s] of [[0, 2, 'toast pizza melon'], [1, 2, 'apple cookie cake'], [2, 4, 'pizza toast cake waffle']]) s.split(' ').forEach(f => { Q[f + n] = { f, n, lv }; });
  const CUT = EN('Cut it in half!'), AGAIN = EN('Now cut it again!'), LOP = EN('One big, one small.'), LOP4 = EN('Some big, some small.'), WHICH = EN('Which pieces are the same?'), TIP = 'Con chạm vào đây nào.', YUM = EN('Yum, yum, yum!');
  const told = k => (Q[k].n === 2 ? [EN('Two halves! The same!'), 'Hai nửa bằng nhau.'] : [EN('Four pieces! The same!'), 'Bốn phần bằng nhau.']);

  game({
    id: 'be_half', zone: 'math', title: 'Cắt Đôi Cho Đều', icon: '🍕', skill: 'toan.be_catdoi', color: '#ffe3bd', rounds: 4,
    tile: `<g transform="translate(-3 22) scale(.76)">${part('pizza', [0, 0, 50, 100])}</g><g transform="translate(27 22) scale(.76)">${part('pizza', [50, 0, 100, 100])}</g><g transform="translate(27 -10) scale(.46)">${KNIFE.replace(/<\/?svg[^>]*>/g, '')}</g>`,
    items: Q, bg: meadow('#d8f1ff', '#ffe0a8', '#ffcf86'),
    css: `.BHF{position:absolute;inset:0}.BHF>*{position:absolute}.BHF svg{display:block;overflow:visible;width:100%;height:100%}
.BHF-t{border-radius:50%;background:#8fd6e4;border:7px solid ${K};box-shadow:0 10px 0 #4c9fb3,0 10px 0 7px ${K};box-sizing:border-box}.BHF-t::after{content:"";position:absolute;inset:12px;border-radius:50%;border:5px solid #c9eff6}
.BHF-f{pointer-events:none;z-index:4}.BHF-f>div{position:absolute;inset:0;transition:transform .6s ease-in-out,opacity .3s}
.BHF-k{width:132px;height:132px;padding:12px;box-sizing:border-box;border-radius:50%;background:#fffaf0;border:6px solid ${K};box-shadow:0 7px 0 ${K};z-index:7;transition:opacity .3s,transform .3s;animation:BK-in .4s backwards}
.BHF-k.h svg{transform:rotate(-90deg)}
.BHF-k.pick{opacity:0}.BHF-k.gone{opacity:0!important}
.BHF-l{z-index:5;pointer-events:none;transition:opacity .25s}.BHF-l.off{opacity:0}
.BHF-m{width:150px;height:150px;z-index:9;pointer-events:none}.BHF-m.h svg{transform:rotate(-90deg)}
.BHF-p{pointer-events:none}.BHF-p .hd{position:absolute;left:0;right:0;top:0;aspect-ratio:1;transform-origin:50% 90%;animation:BHF-nod 1.8s ease-in-out infinite alternate}.BHF-p .pl{position:absolute;left:-6%;width:112%;bottom:0}
.BHF-p .mo{opacity:0}.BHF-p.eat .mo{opacity:1;transform-box:fill-box;transform-origin:50% 0;animation:BHF-mo .28s ease-in-out infinite alternate}.BHF-p.eat .hd{animation:BHF-hop .45s ease-out infinite}.BHF-p.tilt .hd{animation:none;transform:rotate(-16deg);transition:transform .3s}
.BHF-s{z-index:8;width:90px;height:90px;pointer-events:none;animation:BHF-st .8s ease-out forwards}
.BHF .BK-hand{z-index:12}
@keyframes BHF-nod{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}@keyframes BHF-mo{from{transform:scaleY(.35)}}@keyframes BHF-hop{45%{transform:translateY(-14px)}}@keyframes BHF-st{0%{transform:scale(0)}50%{transform:scale(1.2) rotate(30deg)}100%{transform:scale(.6) rotate(60deg);opacity:0}}`,
    hello: 'Con chọn chỗ cắt, cho các bạn được phần bằng nhau nhé.', end: [EN('Everyone is happy!'), 'Bean cắt bánh đều quá!'],
    ask: k => (Q[k].n === 2 ? [CUT] : [CUT, AGAIN]), label: k => `Cắt ${FOOD[Q[k].f][0]} làm ${Q[k].n} phần đều nhau`, told, lines: [LOP, LOP4, WHICH, TIP, YUM],
    card: k => { const { f, n } = Q[k], ys = n === 2 ? [0, 100] : [0, 50, 100], bad = n === 2 ? [0, 22, 100] : [0, 24, 100]; return { ask: [WHICH], show: svg(FOOD[f][2], 190), opts: [{ html: cutPic(f, [0, 50, 100], ys), ok: true }, { html: cutPic(f, bad, n === 2 ? ys : [0, 24, 100]) }], why: told(k), brief: told(k) }; },
    play: async (c, k, lv) => {
      const { f, n } = Q[k], O = n === 2 ? 448 : 420, ox = 500 - O / 2, oy = n === 2 ? 172 : 176, off = n === 2 ? 17 : 14, SC = n === 2 ? .4 : .36;
      const box = G.el('div', 'BHF'); c.main.appendChild(box);
      const add = (cls, css, html, tag = 'div') => { const e = G.el(tag, cls, html); e.style.cssText = css; box.appendChild(e); return e; };
      const board = add('BHF-t', `left:${ox - 20}px;top:${oy - 16}px;width:${O + 40}px;height:${O + 32}px`);
      const food = add('BHF-f', `left:${ox}px;top:${oy}px;width:${O}px;height:${O}px`);
      // chỗ các bạn: [trái, trên, rộng], bạn nhận miếng cùng phía với mình
      const seat = n === 2 ? [[14, 170, 204], [782, 146, 204]] : [[-2, 10, 136], [838, 10, 136], [-2, 336, 136], [838, 300, 136]], high = w => w * 1.85;
      const kin = G.shuffle(PAL).slice(0, n), pals = seat.map(([x, y, w], i) => add('BHF-p', `left:${x}px;top:${y}px;width:${w}px;height:${high(w)}px`, `<div class="hd"><svg viewBox="0 0 100 100">${A[kin[i]]}<g class="mo">${el(50, MOUTH[kin[i]], 9, 8, '#b8324a')}</g></svg></div><div class="pl">${PLATE}</div>`));
      let parts = [];                                                 // [{ e, r: ô, home: transform lúc nằm trên thớt }]
      const lay = (xs, ys) => { food.innerHTML = ''; parts = grid(xs, ys).map(r => { const e = G.el('div', '', `<svg viewBox="0 0 100 100">${part(f, r)}</svg>`); food.appendChild(e); return { e, r, mx: (Math.max(r[0], 4) + Math.min(r[2], 96)) / 200 * O, my: (Math.max(r[1], 4) + Math.min(r[3], 96)) / 200 * O }; }); parts.forEach(t => { t.e.style.transformOrigin = `${t.mx}px ${t.my}px`; void t.e.offsetWidth; }); };
      const apart = g => parts.forEach(({ e, r }) => { e.style.transform = g ? `translate(${r[0] ? g : r[2] < 100 ? -g : 0}px,${r[1] ? g : r[3] < 100 ? -g : 0}px)` : ''; });
      // mang miếng lên đĩa; hai nửa thì nằm xuống, mép cắt ở dưới
      const serve = () => parts.forEach((t, i) => {
        const [x, y, w] = seat[i], s = SC, h = (n === 2 ? Math.min(t.r[2], 96) - Math.max(t.r[0], 4) : Math.min(t.r[3], 96) - Math.max(t.r[1], 4)) / 100 * O * s;
        t.e.style.transform = `translate(${x + w / 2 - ox - t.mx}px,${y + high(w) - w * .2 - h / 2 - oy - t.my}px) rotate(${n === 2 ? (i ? -90 : 90) : 0}deg) scale(${s})`;
      });
      const star = (x, y) => { const s = add('BHF-s', `left:${x - 45}px;top:${y - 45}px`, `<svg viewBox="0 0 100 100">${p('M50 4l12 34l34 12l-34 12l-12 34l-12-34l-34-12l34-12z', '#fff7b0', S.replace(K, '#ffb52e'))}</svg>`); setTimeout(() => s.remove(), 900); };
      lay([0, 100], [0, 100]);

      let ok = true;
      // một lần chọn chỗ cắt. h: cắt ngang (lần hai của bốn phần)
      const slice = async (h, ask) => {
        const at = [50, ...G.shuffle([off, 100 - off]).slice(0, lv === 1 ? 2 : 1)].sort((a, b) => a - b), prev = h ? [0, 50, 100] : [0, 100];
        const set = v => (h ? [prev, v == null ? [0, 100] : [0, v, 100]] : [v == null ? prev : [0, v, 100], [0, 100]]);
        const live = new Map(), knives = at.map(v => {
          const q = (h ? oy : ox) + v / 100 * O, b = add('BHF-k' + (h ? ' h' : ''), h ? `left:${ox - 142}px;top:${q - 66}px` : `left:${q - 66}px;top:0`, KNIFE, 'button'); b._k = 'c' + v; b._v = v; b.setAttribute('aria-label', 'cắt ở đây');
          const L = O + 44, seg = `M10 8V${L - 8}`, line = add('BHF-l', h ? `left:${ox - 14}px;top:${q - 10}px;width:${L}px;height:20px` : `left:${q - 10}px;top:${oy - 26}px;width:20px;height:${L}px`, `<svg viewBox="${h ? `0 0 ${L} 20` : `0 0 20 ${L}`}"><g${h ? ' transform="matrix(0 1 1 0 0 0)"' : ''}>${p(seg, 'none', `stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-dasharray="20 24"`)}${p(seg, 'none', 'stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="20 24"')}</g></svg>`);
          live.set(b, line); return b;
        });
        const right = knives.find(b => b._v === 50); let busy = true, openAt = 0, idle = 0, nags = 0, hand = null, wrong = 0, take, fail;
        const all = [...knives, c.ear], shut = () => { clearTimeout(idle); busy = true; delete right.dataset.ok; c.lock(all, true); };
        const open = () => { clearTimeout(idle); if (nags < 2) idle = setTimeout(nag, 7000); busy = false; right.dataset.ok = 1; c.lock([...live.keys(), c.ear], false); openAt = performance.now(); };
        const point = () => { if (hand) return; hand = add('BK-hand', h ? `left:${ox - 96}px;top:${oy + O / 2 + 8}px` : 'left:480px;top:70px', '👆'); };
        const safe = fn => async () => { try { await fn(); } catch (e) { fail(e); } }, early = () => busy || performance.now() - openAt < 350;
        const nag = safe(async () => { if (busy || !c.alive()) return; nags++; shut(); point(); await c.say([ask, TIP]); open(); });
        const both = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary && !b.disabled) fn(e); }; };
        both(c.ear, safe(async () => { if (early()) return; shut(); await c.say(ask); open(); }));
        knives.forEach(b => both(b, () => { if (!early() && live.has(b)) take(b); }));
        // chạm thẳng lên bánh: lấy đường cắt gần ngón tay nhất
        both(board, e => { if (early() || !e || !e.clientX) return; const r = board.getBoundingClientRect(), q = h ? (e.clientY - r.top) / r.height * 100 : (e.clientX - r.left) / r.width * 100, b = [...live.keys()].sort((x, y) => Math.abs(x._v - q) - Math.abs(y._v - q))[0]; if (Math.abs(b._v - q) < 19) take(b); });
        await c.say(ask);
        for (;;) {
          const b = await c.guard(new Promise((r, j) => { take = r; fail = j; open(); }));
          G.sfx('tap'); shut(); if (hand) { hand.remove(); hand = null; } b.classList.remove('glow'); b.classList.add('pick'); live.forEach((l, o) => { if (o !== b) l.classList.add('off'); });
          const good = b._v === 50, q = (h ? oy : ox) + b._v / 100 * O, m = add('BHF-m' + (h ? ' h' : ''), h ? `left:${ox - 150}px;top:${q - 75}px` : `left:${q - 75}px;top:0`, KNIFE);
          await c.nap(60); m.style.transition = 'transform .55s ease-in'; m.style.transform = h ? `translateX(${O + 60}px)` : `translateY(${O + 40}px)`; noise(.45, 1500, .22); await c.nap(560);
          live.get(b).classList.add('off'); lay(...set(b._v)); note(180, .12, 'sine', .3, 90); m.style.transition = 'opacity .3s'; m.style.opacity = 0; setTimeout(() => m.remove(), 400);
          apart(good ? 16 : 24); await c.nap(good ? 350 : 600);
          if (good) { knives.forEach(x => { x.style.opacity = 0; x.style.pointerEvents = 'none'; }); await c.nap(150); knives.forEach(x => x.remove()); live.forEach(l => l.remove()); board.onclick = board.onpointerup = c.ear.onclick = null; return; }
          // lệch: mỗi bạn cầm phần của mình cho thấy to nhỏ, rồi bánh liền lại
          ok = false; wrong++; if (n === 2 || h) serve();
          const tiny = parts.map((t, i) => [(t.r[2] - t.r[0]) * (t.r[3] - t.r[1]), i]).filter(a => a[0] < 2000).map(a => a[1]); if (n === 2 || h) tiny.forEach(i => pals[i].classList.add('tilt'));
          note(300, .35, 'sine', .2, 220); await c.nap(600); await c.say(h ? LOP4 : LOP); await c.nap(500);
          pals.forEach(x => x.classList.remove('tilt')); apart(0); await c.nap(620); lay(...set()); if (h) apart(0);
          b.classList.add('gone'); live.get(b).remove(); live.delete(b); live.forEach(l => l.classList.remove('off')); G.sfx('pop');
          if (live.size === 1 || wrong > 1) { right.classList.add('glow'); point(); }
          await c.say(ask);
        }
      };
      await slice(false, CUT);
      if (n === 4) await slice(true, AGAIN);
      if (n === 2) { const t = parts[1].e; t.style.transform = 'scaleX(-1)'; t.style.transformOrigin = '50% 50%'; parts[0].e.style.transform = ''; await c.nap(650); [[-90, 60], [-150, 220], [-60, 360]].forEach(a => star(500 + a[0], oy + a[1])); G.sfx('star'); await c.nap(450); apart(16); await c.nap(500); t.style.transition = 'none'; t.style.transformOrigin = `${parts[1].mx}px ${parts[1].my}px`; void t.offsetWidth; t.style.transition = ''; }
      else { parts.forEach(t => star(ox + t.mx, oy + t.my)); G.sfx('star'); await c.nap(500); }
      const talk = c.say(told(k)); talk.catch(() => {}); serve(); await c.nap(700); await talk;
      await c.good(k, ok);
      pals.forEach(x => x.classList.add('eat')); const yum = c.say(YUM); yum.catch(() => {});
      for (const s of [.7, .4, 0]) { await c.nap(380); noise(.1, 900, .22); parts.forEach((t, i) => { const [x, y, w] = seat[i]; t.e.style.transition = 'transform .3s'; t.e.style.transform = t.e.style.transform.replace(/scale\([^)]*\)/, `scale(${SC * s})`); }); }
      await yum; await c.nap(300);
      return ok;
    },
  });
})();


// ===== Trò của Bean, khéo tay: dắt bạn thú đi theo đường (nét cơ bản trước khi viết), làm vỡ bong bóng xà phòng =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_toduong': 'Đưa ngón tay theo nét', 'kn.be_tinhmat': 'Tinh mắt, khéo tay' });
  const T = (tr, s) => `<g transform="${tr}">${s}</g>`, white = S.replace(K, '#fff');
  Object.assign(A, {
    bh_carrot: p('M50 30Q36 22 34 6q12 2 16 14q4-14 14-16q2 16-6 24q12-4 20 0q-8 12-24 8z', '#6cc94f') + p('M30 38q20-14 40 0q6 26-20 58q-26-32-20-58z', '#ff9428') + p('M34 50h12M52 62h13M42 74h10'),
    bh_cheese: p('M6 58L70 22q22 6 24 34z', '#ffe88a') + p('M6 58q46 2 88-2v30q-42 4-88 0z', '#ffc93c') + el(28, 73, 7, 7, '#f0a81f') + el(56, 68, 5, 5, '#f0a81f') + el(76, 76, 8, 7, '#f0a81f') + el(62, 42, 7, 4, '#f0c23f'),
    bh_lily: el(50, 62, 46, 28, '#5bb8f5') + p('M50 62L88 48q8 22-20 32q-30 8-50-6q-14-14 4-26q16-10 40-6z', '#6cc94f') + p('M50 62L26 56M50 62l-8 18M50 62l18 14') + p('M40 44q-14-6-14-20q12 2 16 10q0-14 8-20q8 6 8 20q4-8 16-10q0 16-14 20z', '#ffb3d4') + el(50, 42, 6, 5, '#ffd23f'),
    bh_castle: p('M6 92q44-10 88 0v4H6z', '#ffe2ae') + p('M14 90V48h20v42zM66 90V48h20v42z', '#ffb3c6') + p('M34 90V36h32v54z', '#ffc9d3') + p('M10 48L24 22l14 26zM62 48l14-26l14 26z', '#a566e8') + p('M30 36L50 6l20 30z', '#7f9cff') + p('M41 90V72q0-9 9-9t9 9v18z', '#5a4a8a') + el(50, 48, 6, 6, '#d8f1ff') + el(24, 62, 4, 5, '#d8f1ff') + el(76, 62, 4, 5, '#d8f1ff'),
    bh_barn: p('M12 46L30 20h40l18 26v46H12z', '#e8473f') + p('M6 48L28 14h44l22 34', 'none', S.replace('"3"', '"8"')) + p('M6 48L28 14h44l22 34', 'none', white.replace('"3"', '"3"')) + p('M32 92V56h36v36z', '#fff3df') + p('M32 56l36 36M68 56L32 92') + p('M42 30h16v14H42z', '#ffd23f'),
    bh_star: p('M50 6l13 29 31 4-23 21 6 32-27-16-27 16 6-32L6 39l31-4z', '#ffd23f') + el(40, 50, 4, 5, K, '') + el(60, 50, 4, 5, K, '') + p('M43 60q7 6 14 0'),
    bh_heart: p('M50 90Q4 58 10 32q10-26 40-4q30-22 40 4q6 26-40 58z', '#ff5a8a') + el(27, 38, 6, 9, '#ffc2d4', 'transform="rotate(25 27 38)"'),
    bh_flower: [0, 60, 120, 180, 240, 300].map(a => el(50, 22, 15, 19, '#b47cf0', `${S} transform="rotate(${a} 50 50)"`)).join('') + el(50, 50, 15, 15, '#ffe04f'),
  });
  const SEEDS = ['#ff7ab0', '#ff9428', '#fff', '#a566e8', '#3f8cff', '#ff5a5a'];
  const posy = c => [0, 72, 144, 216, 288].map(a => el(50, 27, 14, 17, c, `${S} transform="rotate(${a} 50 50)"`)).join('') + el(50, 50, 13, 13, '#ffd23f');
  const PEBBLE = el(50, 54, 36, 31, '#d9b47c') + el(42, 46, 13, 7, '#f0d6a8', '');

  // ---------- dắt bạn về nhà. Toạ độ đường đi trong khung 1000x668; chừa góc phải dưới (x > 890, y > 550) cho nút 🔊
  const line = (f, n = 90) => 'M' + Array.from({ length: n + 1 }, (_, i) => f(i / n).map(v => v.toFixed(1)).join(' ')).join('L');
  const PI = Math.PI;
  const LOOP = 'M95 465L' + line(u => { const t = -PI + 2 * PI * u; return [470 + 60 * t - 230 * Math.sin(t), 290 - 175 * Math.cos(t)]; }).slice(1) + 'L865 465';
  const CIRCLE = line(u => { const a = -PI / 2 - .44 - (2 * PI - .88) * u; return [470 + 235 * Math.cos(a), 345 + 235 * Math.sin(a)]; });
  const SPIRAL = line(u => { const a = PI * .8 - 2 * PI * 1.4 * u, r = 1 - u; return [500 + 370 * r * Math.cos(a), 325 + 285 * r * Math.sin(a)]; }, 140);
  const lake = (cx, cy, rx, ry) => el(cx, cy, rx, ry, '#6cc8f7') + [[-.4, -.2], [.25, .1], [-.15, .45]].map(([a, b]) => p(`M${cx + a * rx} ${cy + b * ry}q12-10 24 0t24 0`, 'none', white.replace('"3"', '"6"'))).join('');
  // [mức, con vật, đích, đường, câu tiếng Anh, câu khi tới (Anh, Việt), nhãn, lật hình, cảnh]
  const P = {
    across: [0, 'dog', 'kennel', 'M110 340H870', 'Go straight, straight, straight!', 'The dog is home!', 'Cún về đến nhà rồi!', 'nét ngang'],
    up: [0, 'bee', 'hive', 'M500 575V115', 'Go up, up, up!', 'The bee is home!', 'Ong về đến tổ rồi!', 'nét đi lên', 1],
    down: [0, 'duck', 'pond', 'M500 95V560', 'Go down, down, down!', 'The duck is home!', 'Vịt về đến ao rồi!', 'nét đi xuống'],
    curve: [0, 'rabbit', 'bh_carrot', 'M115 455Q490 50 865 455', 'Over the bridge!', 'Yum, a carrot!', 'Thỏ có cà rốt ăn rồi!', 'nét cong', 0, lake(490, 455, 235, 140) + [330, 490, 650].map(x => p(`M${x} 300V${x === 490 ? 440 : 500}`, 'none', S.replace('"3"', '"26"')) + p(`M${x} 300V${x === 490 ? 440 : 500}`, 'none', S.replace('"3"', '"16"').replace(K, '#c98a4b'))).join('')],
    hill: [1, 'cat', 'milk', 'M105 545C330 545 340 125 490 125S650 455 865 455', 'Up the hill and down!', 'Yum, milk!', 'Mèo có sữa uống rồi!', 'nét lên đồi', 0, p('M150 640C360 610 390 250 490 250S620 570 830 640q-340 24-680 0z', '#7ccf62')],
    wave: [1, 'fish', 'bh_castle', 'M100 310C180 100 270 100 355 310S530 520 610 310S780 100 865 310', 'Up and down, up and down!', 'The fish is home!', 'Cá về đến nhà rồi!', 'nét lượn sóng', 1, `<rect x="6" y="24" width="988" height="520" rx="150" fill="#6cc8f7" ${S.replace('"3"', '"5"')}/>` + [[150, 480], [430, 120], [700, 480], [560, 90], [300, 500]].map(([x, y]) => p(`M${x} ${y}q14-12 28 0t28 0`, 'none', white.replace('"3"', '"6"'))).join('')],
    zigzag: [1, 'frog', 'bh_lily', 'M105 525L295 165L480 525L670 165L860 470', 'Zigzag, zigzag!', 'The frog is home!', 'Ếch về đến nhà rồi!', 'nét gấp khúc'],
    loop: [2, 'bird', 'nest', LOOP, 'Round the loop!', 'The bird is home!', 'Chim về đến tổ rồi!', 'nét vòng khuyên', 1],
    circle: [2, 'sheep', 'bh_barn', CIRCLE, 'Go round the pond!', 'The sheep is home!', 'Cừu về đến chuồng rồi!', 'nét tròn', 0, lake(470, 350, 135, 128)],
    spiral: [2, 'mouse', 'bh_cheese', SPIRAL, 'Round and round and round!', 'Yum, cheese!', 'Chuột có phô mai ăn rồi!', 'nét xoắn ốc'],
  };
  const road = (d, w) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff0c9" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mini = (k, px) => `<svg viewBox="20 40 960 600" style="width:${px}px;height:${Math.round(px * .625)}px;display:block">${road(P[k][3], 74)}</svg>`;
  const LOOKALIKE = [['up', 'down'], ['curve', 'hill'], ['circle', 'loop', 'spiral'], ['wave', 'zigzag']];
  const lawn = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#b4e695"/><g fill="#a4dc84"><ellipse cx="180" cy="180" rx="260" ry="120"/><ellipse cx="820" cy="90" rx="330" ry="90"/><ellipse cx="1120" cy="520" rx="260" ry="150"/><ellipse cx="560" cy="700" rx="380" ry="120"/></g>
<g fill="none" stroke="#7fc45f" stroke-width="5" stroke-linecap="round">${[[300, 150], [640, 170], [1210, 210], [330, 420], [1180, 470], [420, 760], [800, 770], [1000, 160], [60, 330], [210, 480]].map(([x, y]) => `<path d="M${x} ${y}l-7-16M${x + 6} ${y}v-20M${x + 12} ${y}l7-16"/>`).join('')}</g>
${[[285, 250], [1235, 330], [330, 700], [980, 745], [80, 420], [1130, 150]].map(([x, y], i) => `<g transform="translate(${x - 17} ${y - 17}) scale(.34)">${posy(SEEDS[i])}</g>`).join('')}</svg>`;
  const STEP = 8, AHEAD = 170, NEAR = 120;                             // px: bước lấy mẫu, chỉ nhận đoạn đường ngay phía trước, ngón tay lệch bao nhiêu vẫn được
  game({
    id: 'be_trace', zone: 'play', title: 'Theo Đường Về Nhà', icon: '🐾', skill: 'kn.be_toduong', color: '#d3f0a8', rounds: 4, items: Object.fromEntries(Object.keys(P).map(k => [k, { lv: P[k][0] }])),
    tile: `<g transform="translate(2 4) scale(.096)">${road('M130 760C330 760 300 330 520 330S700 640 880 250', 190)}</g>` + T('translate(-4 46) scale(.5)', A.dog) + T('translate(54 -4) scale(.48)', A.kennel),
    bg: lawn,
    css: `.BHT{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;touch-action:none;flex:none}
.BHT>svg{position:absolute;inset:0;width:1000px;height:668px;overflow:visible;pointer-events:none}
.BHT button{position:absolute;width:130px;height:130px;margin:-65px 0 0 -65px;padding:0;background:none;display:flex;align-items:center;justify-content:center;touch-action:none}
.BHT button svg{pointer-events:none;transition:transform .25s}.BHT .on svg{animation:BHT-pop .45s}.BHT .next svg{animation:BHT-call .9s ease-in-out infinite}
.BHT .goal{width:160px;height:160px;margin:-80px 0 0 -80px;border-radius:50%;background:#fffaf0;border:6px solid ${K}}.BHT .goal.next{background:#fff3a8}
.BHT .goal.yay{background:#d9ffc9;animation:BK-yes .7s}
.BHT-a{position:absolute;left:0;top:0;width:140px;height:140px;margin:-76px 0 0 -70px;pointer-events:none;z-index:6;filter:drop-shadow(0 7px 0 rgba(43,33,64,.22))}
.BHT-a.go>div{animation:BHT-walk .32s ease-in-out infinite alternate}.BHT-a.yay>div{animation:BK-hop .5s ease-out infinite}
.BHT-h{position:absolute;left:0;top:0;z-index:8;font-size:100px;line-height:1;pointer-events:none;margin:-4px 0 0 -46px;filter:drop-shadow(0 4px 0 rgba(43,33,64,.3))}
@keyframes BHT-walk{from{transform:rotate(-7deg)}to{transform:rotate(7deg) translateY(-7px)}}@keyframes BHT-pop{40%{transform:scale(1.5) rotate(25deg)}}@keyframes BHT-call{50%{transform:scale(1.22)}}`,
    hello: 'Con chạm vào bạn thú, rồi kéo bạn đi theo đường về nhà nhé.', end: [EN('Everyone is home!'), 'Bean dắt các bạn về nhà hết rồi!'],
    ask: k => [EN(P[k][4])], askCard: () => [EN('Find the same path!')], told: k => [EN(P[k][5]), P[k][6]], label: k => `Đi theo ${P[k][7]}`,
    card: k => { const o = G.shuffle(Object.keys(P).filter(j => j !== k && !LOOKALIKE.some(g => g.includes(k) && g.includes(j))))[0]; return { ask: [EN('Find the same path!')], show: mini(k, 330), opts: [{ html: mini(k, 190), ok: true }, { html: mini(o, 190) }], why: [EN(P[k][4])], brief: [EN(P[k][4])] }; },
    play: async (c, k) => {
      const [, who, home, d, cue, , , , flip, decor] = P[k];
      const box = G.el('div', 'BHT', `<svg viewBox="0 0 1000 668">${decor || ''}${road(d, 104)}<path class="done" d="${d}" fill="none" stroke="#ffd23f" stroke-width="78" stroke-linecap="round" stroke-linejoin="round"/><path class="mid" d="${d}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 24"/></svg>`);
      c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      const done = box.querySelector('.done'), len = done.getTotalLength(), n = Math.ceil(len / STEP);
      const pts = Array.from({ length: n + 1 }, (_, i) => { const q = done.getPointAtLength(i / n * len); return [q.x, q.y]; }), at = s => pts[Math.max(0, Math.min(n, Math.round(s / len * n)))];
      const place = (e, s) => { const a = Math.max(0, Math.min(len, s)) / len * n, i = Math.min(n - 1, Math.floor(a)), f = a - i; e.style.transform = `translate(${pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f}px,${pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f}px)`; };
      // các viên sỏi để chạm thay cho kéo; chỗ chạm không đè lên nhau, viên cuối là nhà
      const end = pts[n], stones = [], clear = (q, e, r) => Math.max(Math.abs(q[0] - e[0]), Math.abs(q[1] - e[1])) >= r;
      for (let s = 150; s < len - 100; s += STEP) { const q = at(s); if (clear(q, end, 160) && stones.every(o => clear(q, at(o.s), 146))) stones.push({ s }); }
      stones.push({ s: len, goal: 1 });
      stones.forEach((o, i) => { const q = at(o.s), b = o.b = G.el('button', o.goal ? 'goal' : '', svg(o.goal ? home : PEBBLE, o.goal ? 118 : 60)); b.style.left = q[0] + 'px'; b.style.top = q[1] + 'px'; b.setAttribute('aria-label', o.goal ? 'Nhà' : `Bước ${i + 1}`); b.onclick = () => tap(i); box.appendChild(b); });
      const pal = G.el('div', 'BHT-a', `<div>${svg(who, 140, flip ? 'transform:scaleX(-1);' : '')}</div>`); box.appendChild(pal);
      const hand = G.el('div', 'BHT-h', '👆'); hand.hidden = true; box.appendChild(hand);

      let stop = len; while (Math.hypot(at(stop)[0] - end[0], at(stop)[1] - end[1]) < 92) stop -= STEP;                                          // bạn thú dừng ngay cạnh nhà, không đứng che mất nhà
      let goal = 0, pos = 0, next = 0, over = false, quiet = performance.now(), nags = 0, demo = 0, lost = 0, finish; const all = new Promise(r => { finish = r; });
      const speak = () => { c.say([EN(cue)]).catch(() => {}); };
      const mark = () => stones.forEach((o, i) => { const on = !over && i === next; o.b.classList.toggle('next', on); if (on) o.b.dataset.count = 1; else delete o.b.dataset.count; });
      const calm = () => { quiet = performance.now(); demo = 0; hand.hidden = true; };
      const forward = s => {
        if (over || s <= goal) return;
        goal = s > len - 50 ? len : s; lost = 0; calm();
        let hit = false; while (next < stones.length && stones[next].s <= goal + 12) { const o = stones[next]; if (!o.goal) { o.b.innerHTML = svg(posy(SEEDS[next % SEEDS.length]), 60); o.b.classList.add('on'); } note([523, 587, 659, 784, 880, 1047, 1175, 1319, 1568][Math.min(next, 8)], .3); next++; hit = true; }
        if (goal === len) over = true;
        if (hit) mark();
      };
      const tap = i => { if (!over && i === next) forward(stones[i].s); };
      // ngón tay ở gần đoạn đường ngay phía trước thì bạn thú đi tới đó; ở chỗ khác thì bạn đứng chờ
      const touch = (x, y) => {
        if (over) return; let best = NEAR, s = -1;
        for (let i = Math.max(0, Math.floor((goal - 60) / len * n)); i <= n && i / n * len <= goal + AHEAD; i++) { const e = Math.hypot(pts[i][0] - x, pts[i][1] - y); if (e < best) { best = e; s = i / n * len; } }
        if (s > goal) forward(s);
      };
      const last = new Map(), from = new Map(), xy = e => { const r = box.getBoundingClientRect(), z = r.width / 1000; return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; };
      // chạm mãi mà chưa đi được (ví dụ cứ chạm vào nhà) thì không hoãn lời nhắc và 👆 nữa
      box.onpointerdown = e => { if (++lost < 4) calm(); const q = xy(e), a = at(goal); last.set(e.pointerId, q); from.set(e.pointerId, q); if (Math.hypot(q[0] - a[0], q[1] - a[1]) < 90) G.sfx('tap'); };
      box.onpointermove = e => {
        const o = last.get(e.pointerId); if (!o) return;
        if (e.pointerType === 'mouse' && !e.buttons) { last.delete(e.pointerId); return; }
        const q = xy(e), m = Math.max(1, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 24));   // kéo nhanh: xét cả các điểm ở giữa
        for (let i = 1; i <= m; i++) touch(o[0] + (q[0] - o[0]) * i / m, o[1] + (q[1] - o[1]) * i / m);
        last.set(e.pointerId, q);
      };
      const lift = e => { last.delete(e.pointerId); from.delete(e.pointerId); };
      box.onpointercancel = lift;
      // đang tì tay lên màn thì trình duyệt không báo click cho ngón thứ hai, nên tự nhận cú chạm vào viên sỏi kế tiếp
      box.onpointerup = e => { const a = from.get(e.pointerId), q = xy(e), o = stones[next]; lift(e); if (!over && a && o && Math.hypot(q[0] - a[0], q[1] - a[1]) < 24) { const z = at(o.s); if (Math.max(Math.abs(q[0] - z[0]), Math.abs(q[1] - z[1])) <= (o.goal ? 80 : 65)) tap(next); } };
      box.oncontextmenu = e => e.preventDefault();

      let was = performance.now();
      const tick = now => {
        if (!box.isConnected || !c.alive()) return;
        const dt = Math.min(.05, Math.max(0, now - was) / 1000); was = now;
        const to = Math.min(goal, stop), far = to - pos; if (far > .5) pos = Math.min(to, pos + Math.max(260, Math.min(1500, far * 8)) * dt); else pos = to;
        pal.classList.toggle('go', far > 2); place(pal, pos); done.style.strokeDasharray = `${Math.max(.1, pos)} 9999`;
        if (over && pos >= stop) { done.style.strokeDasharray = `${len} 9999`; finish(); return; }
        if (!over && !demo && now - quiet > 8000) { demo = now; if (nags++ < 2) speak(); }
        if (demo) {                                                   // 👆 trượt hai lần dọc đoạn đường phía trước
          const t = (now - demo) / 2000; if (t >= 2) { demo = 0; quiet = now; hand.hidden = true; } else { hand.hidden = false; const f = Math.min(1, (t % 1) * 1.25); place(hand, pos + Math.min(520, len - pos) * f * f * (3 - 2 * f)); }
        }
        requestAnimationFrame(tick);
      };
      c.ear.style.visibility = ''; c.ear.disabled = false; c.ear.classList.remove('g-locked');
      c.ear.onclick = () => { if (over) return; speak(); demo = performance.now(); };
      place(pal, 0); mark(); tick(was); speak();
      if (!c.shown) { c.shown = 1; demo = performance.now(); }         // câu đầu của lượt: chỉ cách làm ngay
      await c.guard(all);
      c.ear.onclick = null; hand.hidden = true; pal.classList.remove('go'); pal.classList.add('yay'); stones[stones.length - 1].b.classList.add('yay');
      const ok = nags < 3; await c.good(k, ok); await c.say([EN(P[k][5]), P[k][6]]);
      return ok;
    },
  });

  // ---------- bong bóng xà phòng: làm vỡ hết các bong bóng cùng một loại
  // [mức, số nhiều, câu khi chạm nhầm, tên tiếng Việt, hình]
  const B = {
    star: [0, 'stars', 'a star', 'ngôi sao', 'bh_star'], heart: [0, 'hearts', 'a heart', 'trái tim', 'bh_heart'], fish: [0, 'fish', 'a fish', 'con cá', 'fish'], flower: [0, 'flowers', 'a flower', 'bông hoa', 'bh_flower'],
    big: [1, 'big bubbles', 'a big bubble', 'bong bóng to'], small: [1, 'small bubbles', 'a small bubble', 'bong bóng nhỏ'], duck: [1, 'ducks', 'a duck', 'con vịt', 'duck'],
    butterfly: [2, 'butterflies', 'a butterfly', 'con bướm', 'butterfly'], apple: [2, 'apples', 'an apple', 'quả táo', 'apple'],
  };
  const NUM = ['', 'one', 'two', 'three', 'four', 'five'], PICS = Object.keys(B).filter(k => B[k][4]), sized = k => k === 'big' || k === 'small';
  const bub = a => `<circle cx="50" cy="50" r="48" fill="#eafaff" fill-opacity=".72"/><circle cx="50" cy="50" r="45" fill="none" stroke="#ffb3e0" stroke-width="4" stroke-opacity=".75"/><circle cx="50" cy="50" r="41.500" fill="none" stroke="#fff3a0" stroke-width="3" stroke-opacity=".7"/>${a ? T('translate(18 19) scale(.64)', A[a]) : ''}<circle cx="50" cy="50" r="48" fill="none" stroke="#2f86c6" stroke-width="3"/><path d="M15 38Q21 20 38 14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="12.500" cy="48" r="3" fill="#fff"/><path d="M84 66q-5 11-15 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"/>`;
  const splash = (n, a) => `<svg viewBox="0 0 100 100"><g class="d">${[0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => `<circle cx="50" cy="10" r="${i % 2 ? 4 : 6}" fill="${i % 2 ? '#fff' : '#8fd6ff'}" stroke="#2f86c6" stroke-width="2" transform="rotate(${r} 50 50)"/>`).join('')}</g></svg><b>${n}</b>`;
  game({
    id: 'be_bubbles', zone: 'play', title: 'Bong Bóng Bay', icon: '🫧', skill: 'kn.be_tinhmat', color: '#bfeaff', rounds: 4, items: Object.fromEntries(Object.keys(B).map(k => [k, { lv: B[k][0] }])),
    tile: T('translate(-2 26) scale(.72)', bub('bh_star')) + T('translate(54 -2) scale(.46)', bub('bh_heart')) + T('translate(66 62) scale(.3)', bub('')),
    bg: meadow('#a9dcfb', '#a5e08c', '#84d06b'),
    css: `.BHB{position:absolute;left:50%;top:50%;width:1000px;height:668px;margin:-334px 0 0 -500px;touch-action:none;flex:none}
.BHB button{position:absolute;left:0;top:0;padding:0;background:none;border-radius:50%;touch-action:none;will-change:transform}
.BHB button>div{width:100%;height:100%;animation:BHB-in .55s cubic-bezier(.3,1.500,.6,1) backwards}.BHB button svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.BHB .no svg{animation:BHB-no .7s}.BHB .hint svg{animation:BHB-hint .8s ease-in-out infinite}.BHB .bye{transition:opacity 1.200s;opacity:0}
.BHB-s{position:absolute;pointer-events:none;z-index:5;display:flex;align-items:center;justify-content:center}.BHB-s svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.BHB-s .d{transform-origin:50px 50px;animation:BHB-d .5s ease-out forwards}
.BHB-s b{font-size:120px;line-height:1;color:#ffd23f;-webkit-text-stroke:10px ${K};paint-order:stroke fill;animation:BHB-b 1.300s ease-out forwards}
@keyframes BHB-in{from{transform:translateY(90px) scale(.1);opacity:0}}@keyframes BHB-no{20%{transform:scale(1.08,.9)}45%{transform:scale(.92,1.07) rotate(-5deg)}70%{transform:scale(1.05,.95) rotate(4deg)}}
@keyframes BHB-hint{50%{transform:scale(1.07);filter:drop-shadow(0 0 12px #ffd23f) drop-shadow(0 0 5px #ffd23f)}}@keyframes BHB-d{from{transform:scale(.75)}to{transform:scale(1.35);opacity:0}}@keyframes BHB-b{0%{transform:scale(.3)}25%{transform:scale(1.15)}70%{opacity:1}to{transform:translateY(-36px);opacity:0}}`,
    hello: 'Teddy thổi bong bóng đấy! Con nghe Teddy nói, rồi chạm cho bong bóng vỡ nhé.', end: [EN('Pop, pop, pop!'), 'Bean tinh mắt quá!'],
    ask: k => [EN(`Pop the ${B[k][1]}!`)], label: k => `Tìm và chạm ${B[k][3]}`, told: k => [EN(`You popped all the ${B[k][1]}!`)], wrong: j => [EN(`That's ${B[j][2]}.`)],
    lines: [1, 2, 3, 4, 5].map(i => EN(NUM[i] + '!')),
    card: k => { const o = sized(k) ? (k === 'big' ? 'small' : 'big') : G.shuffle(PICS.filter(x => x !== k))[0], pic = j => svg(bub(sized(j) ? 'duck' : B[j][4]), j === 'small' ? 80 : 160); return { ask: [EN(`Pop the ${B[k][1]}!`)], show: svg('teddy_wow', 190), opts: [{ html: pic(k), ok: true }, { html: pic(o) }], why: [EN(`You popped all the ${B[k][1]}!`)], brief: [EN(`You popped all the ${B[k][1]}!`)] }; },
    play: async (c, k, lv) => {
      const size = sized(k), want = size ? 3 + Math.floor(Math.random() * 2) : 3 + lv, extra = lv ? 3 : 2, total = size ? 7 : want + extra;
      const same = G.shuffle(PICS)[0], odd = G.shuffle(PICS.filter(x => x !== k)).slice(0, lv ? 2 : 1);
      const kinds = G.shuffle(Array.from({ length: total }, (_, i) => (i < want ? k : size ? (k === 'big' ? 'small' : 'big') : odd[i % odd.length])));
      const box = G.el('div', 'BHB'); c.main.appendChild(box);
      const fit = Math.min(1, c.main.clientWidth / 1000, c.main.clientHeight / 668); if (fit < 1) box.style.transform = `scale(${fit})`;
      // mỗi bong bóng trôi trong ô riêng của nó, nên không bao giờ đè nhau hay ra ngoài; hàng dưới chừa nút 🔊
      const top = Math.ceil(total / 2), GAP = 9, all = kinds.map((j, i) => {
        const up = i < top, m = up ? top : total - top, w = (up ? 1000 : 890) / m, x0 = (up ? i : i - top) * w, D = j === 'big' ? 196 : j === 'small' ? 132 : total > 6 ? 168 : 200;
        const b = G.el('button', '', `<div style="animation-delay:${i * .09}s">${svg(bub(size ? B[same][4] : B[j][4]))}</div>`); b.style.width = b.style.height = D + 'px'; b.setAttribute('aria-label', B[j][3]); box.appendChild(b);
        const o = { b, j, D, r: D / 2, cx: x0 + w / 2, cy: up ? 167 : 501, ax: (w - D) / 2 - GAP, ay: (334 - D) / 2 - GAP, t: Math.random() * 6.28, u: Math.random() * 6.28, v: .8 + Math.random() * .4, yes: j === k };
        if (o.yes) b.dataset.count = 1; b.onclick = e => { if (!e.detail) hit(o); }; return o;   // ngón tay thật đã tính ở pointerdown
      });
      let n = 0, miss = 0, over = false, quiet = performance.now(), nags = 0, finish, fail; const popped = new Promise((r, j) => { finish = r; fail = j; });
      // lời đọc xếp hàng: bé chạm nhanh thì vẫn nghe đủ một, hai, ba
      let queue = Promise.resolve(), waiting = 0, asking = false;
      const speak = t => { waiting++; queue = queue.then(() => c.say(t)).then(() => { waiting--; }); queue.catch(fail); };
      const ask = () => { asking = true; speak([EN(`Pop the ${B[k][1]}!`)]); queue.then(() => { asking = false; }, () => {}); };
      const hush = () => { if (asking) { asking = false; G.stop(); } };
      const hit = o => {
        const now = performance.now(); if (over || o.gone || now - (o.at || -1e4) < 700) return;
        quiet = now; all.forEach(q => q.b.classList.remove('hint'));
        if (!o.yes) { o.at = now; miss++; c.re(o.b, 'no'); note(240, .25, 'sine', .25, 330); if (!waiting || asking) { hush(); speak([EN(`That's ${B[o.j][2]}.`)]); } if (miss > 2) all.forEach(q => q.b.classList.toggle('hint', q.yes)); return; }
        o.gone = 1; n++; o.b.remove(); noise(.12, 2600, .35); note(420 + n * 90, .18, 'sine', .3, 900 + n * 120);
        const s = G.el('div', 'BHB-s', splash(n)); s.style.cssText = `left:${o.x - o.r}px;top:${o.y - o.r}px;width:${o.D}px;height:${o.D}px`; box.appendChild(s); setTimeout(() => s.remove(), 1400);
        hush(); speak(EN(NUM[n] + '!'));
        if (n === want) { over = true; queue.then(finish, () => {}); }
      };
      // chạm hơi trượt ra ngoài mép vẫn tính cho bong bóng gần nhất
      box.onpointerdown = e => {
        const r = box.getBoundingClientRect(), z = r.width / 1000, x = (e.clientX - r.left) / z, y = (e.clientY - r.top) / z; let o = null, best = 28;
        all.forEach(q => { const g = Math.hypot(q.x - x, q.y - y) - q.r; if (!q.gone && g < best) { best = g; o = q; } }); if (o) hit(o);
      };
      box.oncontextmenu = e => e.preventDefault();
      const t0 = performance.now();
      const tick = now => {
        if (!box.isConnected || !c.alive()) return;
        const t = (now - t0) / 1000;
        for (const o of all) if (!o.gone) { o.x = o.cx + o.ax * Math.sin(o.t + t * .33 * o.v); o.y = o.cy + o.ay * Math.sin(o.u + t * .42 * o.v); o.b.style.transform = `translate(${(o.x - o.r).toFixed(2)}px,${(o.y - o.r).toFixed(2)}px)`; }
        if (!over && now - quiet > 9000) { quiet = now; if (nags++ < 2) ask(); all.forEach(o => o.b.classList.toggle('hint', o.yes)); }
        requestAnimationFrame(tick);
      };
      tick(t0); c.ear.style.visibility = ''; c.ear.disabled = false; c.ear.classList.remove('g-locked');
      c.ear.onclick = () => { if (!over && !waiting) ask(); };
      ask();
      await c.guard(popped);
      c.ear.onclick = null; all.forEach(o => o.b.classList.add('bye'));
      const ok = miss <= 1; await c.good(k, ok); await c.say([EN(`You popped all the ${B[k][1]}!`)]);
      return ok;
    },
  });
})();


// ===== Trò của Bean: truyện Gà Mái Đỏ (chuyện dân gian, kể bằng lời riêng). Năm bước: gieo hạt, tưới, cắt lúa, nướng bánh, chia bánh =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'tv.be_gamai': 'Nghe truyện, biết giúp bạn' });
  const T = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  const line = (d, w, c) => p(d, 'none', S.replace('"3"', `"${w}"`).replace(K, c));
  const thin = S.replace('"3"', '"2"');

  // ---------- hình
  const grain = (x, y, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${el(0, 0, 6, 9, '#ffcf4a', thin)}${p('M0 -5v10', 'none', thin)}</g>`;
  // bông lúa mì cao h, gốc ở (x, y)
  const wheat = (x, y, h, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})">${line(`M0 0V${-h + 20}`, 6, '#b8892a')}${line(`M0 0V${-h + 20}`, 3, '#e5b740')}${[0, 1, 2, 3].map(i => [-1, 1].map(s => `<g transform="translate(${s * 6} ${-h + 26 + i * 11}) rotate(${s * 28})">${el(0, 0, 5, 8.500, '#ffcf4a', thin)}</g>`).join('')).join('')}${el(0, -h + 13, 5, 9, '#ffcf4a', thin)}</g>`;
  const loaf = p('M8 74Q2 44 24 38Q50 26 76 38Q98 44 92 74q-2 8-10 8H18q-8 0-10-8z', '#d98f45') + p('M28 40q-4 10 2 18M48 35q-4 11 2 20M68 38q-4 10 2 18', 'none', S.replace('"3"', '"6"').replace(K, '#ffe2ae'));
  const slice = p('M22 50q0-16 28-16t28 16q0 7-6 8v22H28V58q-6-1-6-8z', '#c9803a', thin) + p('M29 50q0-9 21-9t21 9q0 4-5 5v19H34V55q-5-1-5-5z', '#ffe2ae', '');
  const plate = (cx, cy, rx) => el(cx, cy + 4, rx, rx * .34, '#4f8fe0') + el(cx, cy, rx, rx * .34, '#fff') + el(cx, cy, rx * .66, rx * .2, '#d5e8ff', thin);
  Object.assign(A, {
    BH_seed: p('M22 34Q8 60 16 84q34 14 68 0q8-24-6-50z', '#c99a5c') + p('M18 32q32-12 64 0q4 8-4 12q-28 8-56 0q-8-4-4-12z', '#e0b678') + el(50, 34, 24, 8, '#8a5a34') + [[36, 32, -30], [47, 28, 10], [59, 29, -12], [68, 33, 35], [53, 35, 80], [42, 36, 60]].map(a => grain(...a)).join('') + grain(50, 64, 20, 1.700) + grain(8, 90, 60) + grain(92, 90, -50),
    BH_can: p('M38 40Q36 10 60 12Q88 16 81 54', 'none', S.replace('"3"', '"12"')) + line('M38 40Q36 10 60 12Q88 16 81 54', 6, '#2f7fd6') + p('M36 66L12 42l7-7l22 14z', '#4fa8ee') + p('M4 40L22 24l5 8L11 48z', '#ffd23f') + p('M34 40h46l5 44q0 6-6 6H35q-6 0-6-6z', '#4fa8ee') + p('M34 40q23-8 46 0q-23 8-46 0z', '#2f7fd6') + p('M57 56q12 15 0 22q-12-7 0-22z', '#d8f1ff') + [[4, 60], [13, 72], [3, 82]].map(([x, y]) => p(`M${x} ${y - 7}q7 9 0 13q-7-4 0-13z`, '#6cc8f7', thin)).join(''),
    BH_basket: [[30, -14], [43, -5], [57, 5], [70, 14]].map(([x, a]) => wheat(x, 60, 56, a)).join('') + p('M12 52h76l-9 36q-2 6-8 6H29q-6 0-8-6z', '#c98a4b') + line('M20 64h61M22 76h56M34 58l4 32M50 58v32M66 58l-4 32', 3, '#8a5a34') + p('M8 46h84q3 6 0 12H8q-3-6 0-12z', '#e0a868'),
    BH_oven: p('M8 10h84v78H8z', '#f0654f') + p('M8 10h84v18H8z', '#fff4e0') + [22, 40, 60, 78].map(x => el(x, 19, 5, 5, '#5b4a6e', thin)).join('') + p('M18 38h64v40H18z', '#ffb84a') + line('M24 72q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0q4-8 8 0', 4, '#ff5a2a') + `<g transform="translate(27 31) scale(.46)">${loaf}</g>` + line('M22 34h56', 5, K) + p('M16 88h12v7H16zM72 88h12v7H72z', '#5b4a6e'),
    BH_plates: plate(50, 74, 44) + plate(50, 60, 44) + plate(50, 46, 44),
    // gà mái đỏ đứng nghiêng, quay đầu sang trái
    BH_hen: p('M70 58Q88 52 92 24q10 6 8 20q6 10-6 28z', '#a83a20') + line('M44 88v9M60 88v9M38 98h9M54 98h9', 4, '#e0922a') + p('M20 34q2-20 20-20t20 22q18 6 26 22q0 32-34 32T16 62z', '#e8643c') + p('M27 17q-3-13 6-11q4-8 10 0q8-4 7 9q-12-6-23 2z', '#d3172f') + p('M20 31L4 37l16 7z', '#ffb02f') + p('M22 44q-4 13 4 13q7-3 2-13z', '#d3172f') + el(32, 31, 4.500, 5.500, K, '') + el(33.500, 29, 1.500, 1.500, '#fff', '') + el(42, 40, 4.500, 3, '#ff9f8a', '') + p('M18 58q18 8 40-6l-2 34q-24 8-34-6z', '#fff4e0') + line('M58 53q14 4 24 2', 4, '#fff4e0') + p('M50 58q18-6 28 8q-10 16-26 8q-6-6-2-16z', '#c94a28'),
    BH_loaf: loaf,
  });
  const sit = (k, c, belly, tail) => line(tail, 12, K) + line(tail, 7, c) + p('M22 142Q18 78 50 76Q82 78 78 142z', c) + el(50, 118, 17, 21, belly, '') + el(35, 142, 12, 8, c) + el(65, 142, 12, 8, c) + A[k];
  const PAL = { dog: sit('dog', '#e0a868', '#fff3df', 'M74 134q24 2 22-24'), cat: sit('cat', '#ff9f43', '#ffe0b8', 'M74 136q30 0 20-34'), duck: line('M42 90v14M60 90v14M34 105h12M52 105h12', 4, '#ff8c2f') + A.duck };
  const pal = (k, x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="BH-pal">${PAL[k]}</g></g>`;
  const hen = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="BH-hen">${A.BH_hen}</g></g>`;
  const heart = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="BH-up">${p('M0 8Q-22-8-12-18Q-4-24 0-14Q4-24 12-18Q22-8 0 8z', '#ff5a7a')}</g></g>`;

  // ---------- khung cảnh 960x350: i là bước, done là đã làm xong bước đó
  const XS = [70, 140, 210, 280, 350];
  const outdoor = `<rect width="960" height="350" fill="#cdeeff"/><circle cx="66" cy="54" r="32" fill="#ffd23f" stroke="${K}" stroke-width="3"/><path d="M0 190q240-60 480-14t480-10v190H0z" fill="#a9e08a"/><path d="M0 232q300-22 960 0v120H0z" fill="#86cf69"/>`;
  const soil = c => p('M22 256q190-34 376 0l22 72q-210 26-420 0z', c, S.replace('"3"', '"4"')) + line('M50 286q160-16 320 0M36 312q176-14 348 0', 4, 'rgba(43,33,64,.18)');
  const watch = pal('dog', 584, 160, 1.100) + pal('cat', 712, 160, 1.100) + pal('duck', 950, 200, 1.150, true);
  const kitchen = `<rect width="960" height="350" fill="#ffe9c4"/><rect y="272" width="960" height="78" fill="#d9a368"/>${line('M0 272H960', 4, K)}<g transform="translate(572 20)"><rect width="170" height="106" rx="10" fill="#cdeeff" stroke="${K}" stroke-width="5"/><path d="M3 78q80-24 164 0v25H3z" fill="#a8713f"/>${[24, 54, 84, 114, 144].map(x => line(`M${x} 88v-14`, 5, '#e5b740')).join('')}${line('M85 2v102', 4, K)}</g>`;
  const table = (x, w, y) => p(`M${x + 24} ${y + 14}h18v${336 - y}h-18zM${x + w - 42} ${y + 14}h18v${336 - y}h-18z`, '#a8713f') + p(`M${x} ${y}h${w}q8 10 0 22H${x}q-8-12 0-22z`, '#c98a4b');
  const drops = [300, 262, 224, 186, 148, 110, 80].map((x, i) => `<g class="BH-drop" style="animation-delay:${i * .15}s">${p(`M${x} 150q10 13 0 19q-10-6 0-19z`, '#6cc8f7', thin)}</g>`).join('');
  const sprout = (x, wet) => (wet ? line(`M${x} 292V226`, 7, '#4b8f3a') + p(`M${x} 250q-26 0-30-24q28-2 30 24zM${x} 236q26 0 30-24q-28-2-30 24z`, '#6cc94f')
    : line(`M${x} 292q0-22 8-30`, 6, '#8f9a3a') + p(`M${x + 8} 262q-22-4-28 18q22 2 28-18zM${x + 8} 262q20-2 26 20q-22 0-26-20z`, '#c9c95a'));
  const STAGE = [
    d => outdoor + soil('#a8713f') + XS.map((x, i) => el(x, 288, 20, 9, '#7a4c28') + (d ? `<g class="BH-in" style="animation-delay:${i * .16}s">${grain(x - 6, 284, -25, 1.500)}${grain(x + 8, 285, 30, 1.500)}</g>` : '')).join('') + hen(392, 148, 1.750) + watch,
    d => outdoor + soil(d ? '#7a4c28' : '#c99a66') + (d ? '' : line('M100 300l12 10l-6 10M236 302l-10 10l8 10M310 268l10 8M170 272l8 10', 3, '#8a5a34')) + XS.map(x => `<g class="${d ? 'BH-grow' : ''}">${sprout(x, d)}</g>`).join('') + hen(392, 148, 1.750) + watch + (d ? `<g class="BH-sweep">${T(250, 10, 1.450, A.BH_can)}</g>` + drops : ''),
    d => outdoor + soil('#a8713f') + (d ? XS.map(x => line(`M${x - 8} 292v-16M${x} 292v-20M${x + 8} 292v-15`, 5, '#e5b740')).join('') : XS.map((x, i) => `<g class="BH-sway" style="animation-delay:-${i * .4}s">${wheat(x - 17, 296, 148, -5)}${wheat(x + 17, 296, 142, 5)}${wheat(x, 304, 162)}</g>`).join('')) + hen(392, 148, 1.750) + watch + (d ? `<g class="BH-in">${T(130, 128, 2, A.BH_basket)}</g>` : ''),
    d => kitchen + (d ? `<g class="BH-in">${T(34, 84, 2.200, A.BH_oven)}</g>${line('M110 90q-14-16 0-30t0-30M156 90q-14-16 0-30t0-30', 6, '#fff')}` : table(60, 260, 214) + el(190, 206, 74, 12, '#fff') + p('M130 202q0-44 60-46t60 46q-60 12-120 0z', '#ffeccb') + line('M168 176q10-8 22-6', 4, '#e5c79a')) + hen(392, 148, 1.750) + watch,
    d => kitchen + hen(376, 76, 1.700) + pal('dog', 84, 70, 1.300) + pal('cat', 226, 70, 1.300) + pal('duck', 892, 90, 1.550, true) + table(70, 820, 234) + (d ? [149, 291, 452, 806].map((x, i) => `<g class="BH-in" style="animation-delay:${i * .18}s">${plate(x, 236, 56)}${T(x - 45, 160, .900, slice)}</g>`).join('') + heart(80, 70, 1.300) + heart(222, 60, 1.100) + heart(364, 60, 1.200) + heart(910, 80, 1.300) : '') + p('M554 228h152v12H554z', '#8a5a34') + T(562, 118, 1.360, d ? `<g transform="translate(18 16) scale(.8)">${loaf}</g>` : loaf),
  ];

  // ---------- năm bước: [chữ tiếng Anh, câu kể, câu kết sau khi giúp, thẻ nhiễu lạ, thẻ nhiễu trong truyện]
  const NEED = EN('What does she need?'), THEY = EN('What do they need?');
  const Q = {
    seed: ['These are seeds.', 'Gà muốn gieo hạt lúa xuống đất.', 'Hạt lúa nằm ngoan trong đất rồi.', ['ball', 'bed'], ['oven', 'plates'], 'Gieo hạt lúa'],
    can: ["It's a watering can.", 'Mầm lúa khát nước, gà phải tưới cây.', 'Mầm lúa uống nước, lớn thật nhanh.', ['toothbrush', 'ball'], ['oven', 'plates'], 'Tưới nước cho lúa'],
    basket: ["It's a basket.", 'Lúa chín vàng, gà cắt lúa cho vào giỏ.', 'Giỏ lúa của gà đầy ắp rồi.', ['bed', 'umbrella'], ['oven', 'can'], 'Cắt lúa cho vào giỏ'],
    oven: ["It's an oven.", 'Gà nặn bánh mì, rồi cho vào lò nướng.', 'Bánh mì nóng hổi, thơm quá.', ['umbrella', 'ball'], ['can', 'seed'], 'Nướng bánh mì'],
    plates: ['These are plates.', 'Các bạn xin lỗi gà, rồi giúp gà dọn đĩa ra bàn.', 'Bốn bạn cùng chia nhau bánh mì.', ['toothbrush', 'bed'], ['can', 'seed'], 'Dọn đĩa, chia bánh'],
  };
  const X = { ball: "It's a ball.", bed: "It's a bed.", umbrella: "It's an umbrella.", toothbrush: "It's a toothbrush." };
  const STEP = Object.keys(Q), art = j => (Q[j] ? 'BH_' + j : j), name = j => EN(Q[j] ? Q[j][0] : X[j]);
  const ask = k => [Q[k][1], k === 'plates' ? THEY : NEED];
  const HELP = EN('Who will help me?'), NOT = EN('Not I!'), SORRY = EN('Sorry, Red Hen!'), WILL = EN('We will help you!');
  const mix = (k, lv) => (lv > 1 ? Q[k][4] : lv ? [G.shuffle(Q[k][3])[0], G.shuffle(Q[k][4])[0]] : [G.shuffle(Q[k][3])[0]]);
  game({
    id: 'be_hen', title: 'Gà Mái Đỏ', icon: '🐔', zone: 'play', skill: 'tv.be_gamai', tile: 'BH_hen', color: '#ffe0a8', order: true, rest: 1500, items: Object.fromEntries(STEP.map(k => [k, { lv: 0 }])),
    bg: meadow('#ffeec2', '#c3e38f', '#94cf66'),
    css: `.be_hen .BK-main{gap:22px}.BH-s{width:960px;height:350px;border:6px solid ${K};border-radius:36px;overflow:hidden;flex:none;box-shadow:0 9px 0 ${K};background:#cdeeff}.BH-s svg{display:block;width:100%;height:100%}
.be_hen .BK-row{height:236px;gap:40px}.be_hen .BK-row.has-scene .BK-c{width:230px;height:230px}.be_hen .BK-c>svg{width:174px!important;height:174px!important}
.BH-hen,.BH-pal,.BH-in,.BH-grow,.BH-sway{transform-box:fill-box;transform-origin:50% 100%}
.BH-ask .BH-hen{animation:BH-hop .45s ease-in-out infinite alternate}.BH-no .BH-pal{animation:BH-no .5s ease-in-out infinite}.BH-bow .BH-pal{animation:BH-bow .7s ease-in-out infinite alternate}.BH-joy .BH-hen,.BH-joy .BH-pal{animation:BH-hop .4s ease-in-out infinite alternate}
.BH-in{animation:BH-in .5s cubic-bezier(.3,1.500,.6,1) backwards}.BH-grow{animation:BH-grow 1.400s .5s ease-out backwards}.BH-sway{animation:BH-sway 1.600s ease-in-out infinite alternate}.BH-drop{animation:BH-drop .8s linear 4 both}.BH-sweep{animation:BH-sweep 1.100s ease-in-out 4 alternate}.BH-up{animation:BH-up 1.200s ease-in-out infinite alternate}
@keyframes BH-hop{to{transform:translateY(-9px)}}@keyframes BH-no{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}@keyframes BH-bow{to{transform:translateY(5px) scaleY(.94)}}
@keyframes BH-in{from{transform:scale(0)}}@keyframes BH-grow{from{transform:scaleY(.25)}}@keyframes BH-sway{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}@keyframes BH-drop{from{transform:translateY(-6px);opacity:1}80%{opacity:1}to{transform:translateY(120px);opacity:0}}@keyframes BH-sweep{to{transform:translateX(-170px)}}@keyframes BH-up{to{transform:translateY(-14px)}}`,
    hello: 'Teddy kể chuyện Gà Mái Đỏ nhé. Gà muốn làm bánh mì, con giúp gà với.', end: [EN('Yummy bread!'), 'Cùng làm, cùng ăn, bánh ngon hơn hẳn.'],
    ask, told: k => [name(k), Q[k][2]], wrong: j => [name(j)], label: k => Q[k][5], art, others: k => Q[k][3],
    showCard: () => svg('BH_hen', 180), lines: [HELP, NOT, SORRY, WILL, ...Object.keys(X).map(name)],
    play: async (c, k, lv) => {
      const i = STEP.indexOf(k), box = G.el('div', 'BH-s'), row = G.el('div', 'BK-row has-scene'); c.main.append(box, row);
      const draw = d => { box.innerHTML = `<svg viewBox="0 0 960 350" preserveAspectRatio="none">${STAGE[i](d)}</svg>`; };
      const act = async (cls, t) => { box.classList.add(cls); await c.say(t); box.classList.remove(cls); };
      draw(false); c.ear.style.visibility = 'hidden';
      if (k === 'plates') { await act('BH-bow', SORRY); await act('BH-joy', WILL); } else { await act('BH-ask', HELP); await act('BH-no', NOT); }
      const btns = G.shuffle([k, ...mix(k, lv)]).map((j, n) => { const b = G.el('button', 'BK-c', svg(art(j))); b._k = j; b.style.animationDelay = n * .12 + 's'; row.appendChild(b); return b; });
      c.ear.style.visibility = '';
      const first = await c.choose(k, btns, ask(k));
      draw(true); box.classList.add('BH-joy'); G.sfx('pop'); if (k === 'can') G.BK.noise(1.500, 2600, .12);
      await c.nap(k === 'can' ? 1900 : 1000); await c.say([name(k), Q[k][2]]);
      return first;
    },
  });
})();


// ===== Trò của Bean: ai giúp mình (be_jobs). Có việc cần giúp, bé gọi đúng người, người ấy tới và bé cùng làm cho xong việc. =====
// Mỗi nghề có cả cô lẫn chú, đổi qua lại theo lượt. Lửa chỉ là ngọn nhỏ, không ai bị thương, và bé không chạm vào lửa.
(function () {
  const { EN, game, meadow, body, svg, A, S, K, p, el, note, noise } = G.BK;
  Object.assign(G.learn.SKILLS, { 'en.be_nghe': 'Người giúp mình (tiếng Anh)' });
  const N = '', T = (tr, s) => `<g transform="${tr}">${s}</g>`, W = S.replace(K, '#fff'), thin = S.replace('"3"', '"2.2"'), w = n => S.replace('"3"', `"${n}"`);
  const g = (cls, s, css = '') => `<g class="${cls}"${css ? ` style="${css}"` : ''}>${s}</g>`;
  const line = (d, n, c) => p(d, 'none', w(n + 6)) + p(d, 'none', w(n).replace(K, c));
  const heart = (x, y, s, c = '#ff4d6d') => T(`translate(${x} ${y}) scale(${s})`, p('M0 4C-4-6-20-4-17 8Q-14 18 0 28Q14 18 17 8C20-4 4-6 0 4z', c, thin));

  // ---------- người: khung 200x300, tay phải (bên phải hình) cầm đồ nghề ở quanh (160, 150)
  const SKIN = ['#ffd9b3', '#f2bd8c', '#e0a070'], HAIR = ['#2f2230', '#4a2c18', '#3b2a4a'];
  const J = {
    fire: { en: 'firefighter', vi: 'Lính cứu hoả dập lửa.', suit: '#f0a83a', leg: '#f0a83a', boot: '#3a3550',
      top: p('M50 172H150V184H50z', '#fff27a', thin) + p('M94 122V228', 'none', S) + p('M50 214H150V224H50z', '#fff27a', thin),
      hat: p('M42 58Q42 14 100 14T158 58Q172 62 176 72Q100 50 24 72Q28 62 42 58z', '#e8362f') + p('M100 14V50M70 20Q62 34 62 54M130 20Q138 34 138 54', 'none', thin) + p('M84 28h32v18q-4 10-16 14q-12-4-16-14z', '#ffd23f'),
      tool: line('M196 206Q166 210 160 172', 13, '#e8362f') + p('M150 172V118H170V172z', '#c3cbdb') + p('M146 100H174L170 120H150z', '#ffd23f') },
    doctor: { en: 'doctor', vi: 'Bác sĩ khám bệnh.', suit: '#fff', leg: '#5bb8f5', boot: '#fff', coat: 1,
      top: p('M84 118L100 150L116 118z', '#5bb8f5') + p('M100 150V232', 'none', S) + p('M74 120Q66 160 86 168M126 120Q136 158 118 176', 'none', w(6).replace(K, '#5b4a94')) + el(118, 184, 10, 10, '#c3cbdb'),
      hat: p('M46 46Q100 26 154 46V56Q100 38 46 56z', '#5b4a94') + el(100, 38, 17, 17, '#dde3ee') + el(100, 38, 6, 6, '#8fa3c4'),
      tool: p('M146 148q0-16 18-16t18 16', 'none', w(6)) + p('M132 148H196V198H132z', '#ff5a5a') + heart(164, 160, 1, '#fff') },
    rider: { en: 'delivery rider', vi: 'Người giao hàng đưa đồ tới nhà.', suit: '#39b3a6', leg: '#4a5a8c', boot: '#fff',
      top: p('M100 120V230', 'none', S) + p('M50 150H150V162H50z', '#fff', thin),
      hat: p('M40 66Q36 10 100 10T160 66Q160 72 152 72Q100 48 48 72Q40 72 40 66z', '#7a5bd6') + p('M56 50Q100 32 144 50', 'none', w(6).replace(K, '#ffd23f')) + p('M42 66Q42 108 72 116M158 66Q158 108 128 116', 'none', w(4)),
      tool: p('M128 132H196V196H128z', '#d9a066') + p('M155 132h14v64h-14z', '#ff7ab0', thin) + p('M162 132q-20-20-22-4q2 8 22 4q20-20 22-4q-2 8-22 4z', '#ff7ab0', thin) },
    cook: { en: 'cook', vi: 'Đầu bếp nấu ăn.', suit: '#fff', leg: '#5b4a5e', boot: '#3a3550',
      top: [[84, 140], [116, 140], [84, 166], [116, 166]].map(a => el(a[0], a[1], 4.5, 4.5, '#ff5a5a', thin)).join('') + p('M74 116Q100 140 126 116L120 130Q100 146 80 130z', '#ff5a5a') + p('M58 190H142V232H58z', '#ffd6e6'),
      hat: p('M56 54V26Q30 22 36 0Q46-20 68-10Q82-30 104-20Q128-30 138-10Q164-16 166 6Q166 24 144 28V54Q100 40 56 54z', '#fff') + p('M56 42Q100 28 144 42M80 26v10M100 22v10M120 26v10', 'none', thin),
      tool: line('M164 196V116', 8, '#c98a4b') + p('M144 104Q142 74 164 74T184 104Q178 122 164 122T144 104z', '#dde3ee') },
    farmer: { en: 'farmer', vi: 'Bác nông dân trồng rau.', suit: '#9a6a4a', leg: '#4f7a4a', boot: '#3f6fc4',
      top: p('M66 116L78 170H122L134 116M78 170V232H122V170', '#4f86d9') + el(82, 176, 4.5, 4.5, '#ffd23f', thin) + el(118, 176, 4.5, 4.5, '#ffd23f', thin),
      hat: p('M8 66Q60 12 100-14Q140 12 192 66Q100 92 8 66z', '#ffe2a0') + p('M100-14L64 72M100-14L136 72M40 40Q100 62 160 40', 'none', thin.replace(K, '#c99a4a')),
      tool: [[146, -14], [166, 0], [184, 12]].map(a => T(`translate(${a[0]} 146) rotate(${a[1]})`, p('M-4-24Q-16-42-6-50M0-24V-54M4-24Q18-40 8-50', 'none', w(5).replace(K, '#3f9a3a')) + p('M-10-24Q0-32 10-24L2 20Q0 24-2 20z', '#ff8c2f'))).join('') + p('M128 152H200L190 200H138z', '#d9a066') + p('M132 168H196M135 184H193', 'none', thin) },
    teacher: { en: 'teacher', vi: 'Thầy cô giáo dạy học.', suit: '#d95a8a', leg: '#4a5a8c', boot: '#3a3550', spec: 1,
      top: p('M80 118L100 146L120 118z', '#fff') + p('M100 146V230', 'none', S) + el(108, 172, 3.5, 3.5, '#ffd23f', N) + el(108, 196, 3.5, 3.5, '#ffd23f', N), hat: '',
      tool: line('M166 190L188 92', 5, '#c98a4b') + el(190, 86, 6, 6, '#ff5a5a') + p('M126 158Q146 148 160 160Q174 148 196 158V200Q174 192 160 204Q146 192 126 200z', '#5bb8f5') + p('M160 160V204', 'none', S) },
    builder: { en: 'builder', vi: 'Thợ xây xây nhà.', suit: '#4f86d9', leg: '#4a5a8c', boot: '#8a5a34',
      top: p('M58 118L88 118V232H56zM112 118L142 118L146 232H112z', '#ff9428') + p('M56 172H88V184H56zM112 172H146V184H112z', '#fff27a', thin),
      hat: p('M44 58Q44 12 100 12T156 58z', '#ffd23f') + p('M88 12V46M112 12V46', 'none', S) + p('M28 58Q100 42 172 58Q176 70 164 70Q100 56 36 70Q24 70 28 58z', '#ffd23f'),
      tool: line('M164 200V116', 9, '#c98a4b') + p('M138 92H180Q192 92 194 108L180 116H138z', '#8fa3c4') },
  };
  const JOBS = Object.keys(J);
  const person = (j, f, tool = 1) => {
    const o = J[j], i = JOBS.indexOf(j), sk = SKIN[(i + f) % 3], h = HAIR[(i + f) % 3];
    const legs = g('BJ-lg a', p('M64 220H98V276H68z', o.leg) + p('M52 276H98V292H44Q44 278 52 276z', o.boot)) + g('BJ-lg b', p('M102 220H136L132 276H102z', o.leg) + p('M102 276H148Q156 278 156 292H102z', o.boot));
    const back = f ? p('M54 60Q34 110 46 142Q58 150 70 138V60zM146 60Q166 110 154 142Q142 150 130 138V60z', h) : '';
    const torso = p(o.coat ? 'M56 124Q100 104 144 124L154 246H46z' : 'M54 124Q100 104 146 124L148 232H52z', o.suit);
    const face = el(56, 78, 8, 11, sk) + el(144, 78, 8, 11, sk) + p('M56 72Q56 30 100 30T144 72Q144 120 100 120T56 72z', sk) + p(f ? 'M54 74Q50 24 100 24T146 74Q134 60 128 44Q104 62 78 50Q66 66 54 74z' : 'M55 66Q50 24 100 24T145 66Q138 58 134 46Q100 58 66 46Q62 58 55 66z', h)
      + [-1, 1].map(s => el(100 + s * 18, 80, 5.5, 6.8, K, N) + el(100 + s * 18 + 2, 77, 2, 2.2, '#fff', N) + (f ? p(`M${100 + s * 19 - 7} 69q7-6 14 0`, 'none', thin) : '')).join('') + el(74, 95, 7, 4.5, '#ff9f9f', N) + el(126, 95, 7, 4.5, '#ff9f9f', N) + p('M88 98q12 13 24 0z', '#ff6f7f', thin) + p('M97 88q3 4 6 0', 'none', thin)
      + (o.spec ? [-1, 1].map(s => el(100 + s * 18, 80, 14, 13, 'rgba(255,255,255,.35)', S.replace(K, '#5b4a94'))).join('') + p('M96 80h8', 'none', S.replace(K, '#5b4a94')) + (f ? el(100, 14, 20, 17, h) : '') : '');
    const arm = p('M58 126Q28 150 34 196Q42 204 52 196Q52 164 70 152z', o.suit) + el(42, 202, 10, 10, sk), arm2 = p('M142 126Q172 138 178 160Q174 172 162 172Q150 158 132 154z', o.suit) + el(168, 172, 11, 11, sk);
    return back + legs + torso + o.top + arm + face + T(j === 'farmer' ? 'translate(0 -14)' : 'translate(0 0)', o.hat) + (tool ? o.tool : '') + arm2;
  };
  const card = (j, f) => `<svg viewBox="2 -34 200 244" style="width:100%;height:100%;display:block;overflow:hidden">${person(j, f)}</svg>`;
  const bare = s => s.replace(/ class="[^"]*"/g, '');                // thẻ ôn bài không được dùng class
  const still = (j, f) => bare(card(j, f)).replace('width:100%;height:100%', 'width:140px;height:170px');

  // ---------- cảnh 800x664
  const inner = m => body(m).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const ted = (m0, m1, x, y, s) => T(`translate(${x} ${y}) scale(${s})`, g('BJ-t', g('a0', inner(m0)) + g('a1', inner(m1))));
  const sky = `<rect width="800" height="664" fill="#bfe9ff"/><path d="M0 400Q200 330 430 390T800 360V664H0z" fill="#a7e58a"/><path d="M0 520Q300 480 800 510V664H0z" fill="#7ccf62"/>`;
  const room = (a = '#ffe9c4', b = '#ffdca8') => `<rect width="800" height="664" fill="${a}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 100 + 25}" width="50" height="480" fill="${b}"/>`).join('')}<rect y="480" width="800" height="184" fill="#d9a066"/><rect y="472" width="800" height="16" fill="#fff" ${S}/>`;
  const house = (wall, roof) => p('M70 230H370V540H70z', wall) + p('M30 240L220 70L410 240z', roof) + p('M180 540V430q0-40 40-40t40 40V540z', '#8a5a34') + el(246, 480, 6, 6, '#ffd23f', thin) + [100, 280].map(x => `<rect x="${x}" y="280" width="66" height="70" fill="#fff6c9" ${W.replace('"3"', '"9"')}/><rect x="${x - 6}" y="274" width="78" height="82" rx="4" fill="none" ${S}/><path d="M${x + 33} 280v70M${x} 315h66" ${W.replace('"3"', '"6"')}/>`).join('');
  const flame = p('M50 6Q62 28 78 40Q94 62 78 84Q66 98 50 98T22 84Q6 60 26 40Q30 52 38 50Q34 24 50 6z', '#ff8c2f') + p('M52 44Q70 62 64 80Q58 92 50 92T34 78Q34 66 44 60Q50 56 52 44z', '#ffe05a', N);
  const drop = p('M50 6Q18 46 18 64Q20 94 50 94T82 64Q82 46 50 6z', '#4fb7f5') + p('M32 64q2 14 14 17', 'none', W.replace('"3"', '"6"'));
  const carrot = p('M44 34Q20 6 34-6M50 32V-12M56 34Q80 6 66-6', 'none', w(8).replace(K, '#3f9a3a')) + p('M28 38Q50 22 72 38Q70 70 53 98Q50 102 47 98Q30 70 28 38z', '#ff8c2f') + p('M34 52h14M52 66h12M42 78h8', 'none', thin.replace(K, '#c9601a'));
  const tomato = el(50, 56, 38, 34, '#ff5a4d') + p('M50 26q-16-10-24 0q10 10 24 6q14 4 24-6q-8-10-24 0zM50 26V12', '#4fae4a') + el(34, 48, 5, 8, '#ffc0b8', N), corn = p('M50 6Q74 14 70 60Q66 92 50 94Q34 92 30 60Q26 14 50 6z', '#ffd23f') + p('M40 20V80M50 14V86M60 20V80M33 34H67M31 50H69M33 66H67', 'none', thin.replace(K, '#c99a1a')) + p('M50 96Q14 90 16 46Q38 60 50 96zM50 96Q86 90 84 46Q62 60 50 96z', '#5cc04a');
  const steth = p('M22 12Q18 56 46 60Q74 56 70 12', 'none', w(8).replace(K, '#5b4a94')) + p('M46 60Q46 92 74 82', 'none', w(8).replace(K, '#5b4a94')) + el(80, 74, 14, 14, '#dde3ee') + el(80, 74, 6, 6, '#8fa3c4', N) + el(22, 10, 5, 5, K) + el(70, 10, 5, 5, K);
  const warm = p('M38 18H62V8H38zM26 34Q26 20 40 20H60Q74 20 74 34L82 82Q82 94 70 94H30Q18 94 18 82z', '#ff7a8c') + heart(50, 46, 1.1, '#fff');
  const gift = p('M12 34H88V92H12z', '#d9a066') + p('M43 34h14v58H43z', '#ff7ab0', thin) + p('M50 34Q24 6 18 24Q20 38 50 34Q76 6 82 24Q80 38 50 34z', '#ff7ab0');
  const bell = el(50, 50, 42, 42, '#fff') + p('M50 18Q72 20 72 48V64L80 72H20L28 64V48Q28 20 50 18zM42 74q8 12 16 0z', '#ffd23f'), brick = p('M4 24H96V78H4z', '#e8734a') + p('M16 38h26M58 62h24', 'none', w(5).replace(K, '#ffb59a')), star = p('M50 8l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 40l31-4z', '#ffd23f');
  const wheel = (x, y, r) => el(x, y, r, r, K) + el(x, y, r * .55, r * .55, '#dde3ee');
  const truck = p('M20 60H250V230H20z', '#e8362f') + p('M250 100H330Q352 100 358 130L372 180V230H250z', '#e8362f') + p('M268 116H324L340 168H268z', '#d8f1ff') + p('M20 168H250V184H20z', '#fff27a', thin) + p('M20 44H240M20 26H240M50 26V44M90 26V44M130 26V44M170 26V44M210 26V44', 'none', w(7).replace(K, '#c3cbdb')) + g('BJ-bl', p('M284 100V82H314V100z', '#4fb7f5')) + wheel(84, 232, 36) + wheel(300, 232, 36);
  const moto = p('M60 170Q50 120 110 116H190L220 150H270L250 90', 'none', w(10)) + p('M44 176Q50 118 118 118H190Q206 176 270 160L286 190H130z', '#7a5bd6') + p('M96 116Q96 100 116 100H196V118z', '#3a3550') + p('M236 74h34', 'none', w(11)) + wheel(84, 200, 36) + wheel(276, 200, 36);
  const grandma = `<g transform="translate(170 400) scale(1.02)">${A.fam_grandma}</g>`;

  // khoá: mức, chuyện [en, vi], người không giúp được việc này, nền + hình, chỗ người ấy đứng [x, y, cỡ], việc: [hình, x, y (tâm), cỡ, câu đọc], sau mỗi việc
  const Q = {
    fire: { lv: 0, say: ['Oh no! A little fire!', 'Nhà có lửa nhỏ.'], no: ['teacher', 'farmer', 'rider'], xy: [596, 330, .98],
      art: sky + house('#ffdca8', '#ff7a5c') + g('sm', [[110, 200, 0], [250, 130, 1], [330, 190, 2]].map(a => g('pf', el(a[0], a[1], 30, 26, '#c9cdd8', N) + el(a[0] + 24, a[1] - 26, 22, 20, '#dfe2ea', N), `animation-delay:${-a[2] * .5}s`)).join('')) + ted('wow', 'happy', 372, 420, .7), ride: T('translate(496 300) scale(.85)', T('translate(380 0) scale(-1 1)', truck)),
      do: [[flame, 110, 470], [flame, 330, 470], [flame, 220, 210]], fx: 'water' },
    doctor: { lv: 0, say: ["Teddy's tummy hurts!", 'Teddy bị đau bụng.'], no: ['fire', 'rider', 'builder'], xy: [528, 210, 1.32],
      art: room('#e3f6f0', '#d2efe6') + p('M60 560H440V600H60z', '#7f9cff') + p('M80 600v40M420 600v40', 'none', w(12)) + ted('sad', 'happy', 110, 160, 1.7) + g('ow', p('M236 410l-22 20l24 10l-20 24M296 410l22 20l-24 10l20 24M266 396v-18', 'none', w(8).replace(K, '#ff4d4d'))) + g('got', heart(280, 420, 2.4)),
      do: [[steth, 150, 110], [warm, 400, 110]], fx: 'tummy' },
    rider: { lv: 0, say: ['This gift is for Grandma!', 'Hộp quà này gửi cho bà.'], no: ['doctor', 'cook', 'fire'], xy: [424, 262, .95],
      art: sky + house('#e3d2ff', '#7fae6a') + g('dr', p('M180 540V430q0-40 40-40t40 40V540z', '#5b3a22') + grandma + T('translate(232 470) scale(.62)', gift) + p('M150 540H290V552H150z', '#fff')) + ted('wow', 'happy', 652, 330, .72), ride: T('translate(340 380)', T('translate(330 0) scale(-1 1)', moto)),
      do: [[gift, 712, 572], [bell, 112, 440]], fx: 'ride' },
    cook: { lv: 0, say: ['We want some soup!', 'Mọi người muốn ăn súp.'], no: ['fire', 'doctor', 'builder'], xy: [534, 210, 1.3],
      art: room('#fff0d9', '#ffe6c0') + T('translate(0 292) scale(1.42)', A.teddy_happy) + T('translate(392 280) scale(1.5)', A.rabbit) + p('M0 430H520V664H0z', '#c98a4b') + p('M0 430H520', 'none', w(12)) + g('stm', p('M210 210q-20-26 0-50t0-50M260 200q-20-26 0-50t0-50M310 210q-20-26 0-50t0-50', 'none', w(12).replace(K, '#fff'))) + p('M150 260H370V400Q370 424 340 424H180Q150 424 150 400z', '#8fa3c4') + p('M150 300H116V330H150M370 300H404V330H370', 'none', w(12)) + el(260, 260, 110, 30, '#5b6a8c') + g('got', el(260, 262, 94, 22, '#ff9a3f', N) + el(220, 262, 12, 7, '#4fae4a', N) + el(280, 268, 14, 7, '#ff5a4d', N) + el(310, 256, 10, 6, '#ffd23f', N)) + g('bowl', [[70, 440], [462, 440]].map(a => T(`translate(${a[0]} ${a[1]})`, el(0, 0, 52, 16, '#ff9a3f') + p('M-52 0Q-46 46 0 46T52 0Q0 26-52 0z', '#fff'))).join('')),
      do: [[carrot, 100, 560], [tomato, 270, 560], [corn, 430, 560]], fx: 'pot' },
    farmer: { lv: 1, say: ['The carrots are ready!', 'Cà rốt lớn rồi, nhổ thôi.'], no: ['doctor', 'fire', 'teacher'], xy: [532, 210, 1.3],
      art: sky + p('M0 470Q260 440 560 470V664H0z', '#a8703f') + p('M0 530Q260 500 560 530M0 600Q260 572 560 600', 'none', w(5).replace(K, '#8a5830')) + ted('wow', 'happy', 180, 170, 1.05) + g('got', T('translate(300 300)', p('M0 90Q70 60 140 90L126 170H14z', '#d9a066') + p('M6 116H134M10 142H130', 'none', thin) + T('translate(-4 8) scale(.8)', carrot) + T('translate(36 -4) scale(.8)', carrot) + T('translate(74 8) scale(.8)', carrot) + p('M0 90Q70 116 140 90L126 170H14z', '#d9a066'))),
      do: [[carrot, 100, 540], [carrot, 270, 550], [carrot, 440, 540]], fx: 'pull' },
    teacher: { lv: 1, say: ['Teddy wants to count!', 'Teddy muốn học đếm.'], no: ['fire', 'farmer', 'rider'], xy: [534, 210, 1.3],
      art: room('#e6eeff', '#d8e4ff') + p('M40 40H540V300H40z', '#2f7d5a') + p('M40 40H540V300H40z', 'none', w(14).replace(K, '#c98a4b')) + ted('wow', 'happy', 200, 330, 1.2) + p('M150 560H450V590H150z', '#c98a4b') + p('M170 590v60M430 590v60', 'none', w(10)),
      do: [[star, 130, 170, 'One!'], [star, 290, 170, 'Two!'], [star, 450, 170, 'Three!']], fx: 'count' },
    builder: { lv: 2, say: ['The wall is broken!', 'Bức tường bị thủng rồi.'], no: ['doctor', 'cook', 'teacher'], xy: [534, 210, 1.3],
      art: sky + ted('wow', 'happy', 220, 92, .86) + Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, i) => { const x = 20 + i * 140 - (r % 2 ? 60 : 0), y = 250 + r * 72; return (r === 1 && i % 2) || (r === 3 && i === 2) ? '' : `<rect x="${x}" y="${y}" width="136" height="68" rx="5" fill="#e8734a" ${S}/>`; }).join('')).join(''),
      do: [[brick, 168, 356], [brick, 448, 356], [brick, 308, 500]], fx: 'brick' },
  };
  const WHO = EN('Who can help?'), TIP = 'Con chạm vào đây để giúp một tay nhé.', NUM = ['', 'One!', 'Two!', 'Three!'].map(EN);
  const Iam = j => EN(`I'm the ${J[j].en}!`), ask = k => [EN(Q[k].say[0]), Q[k].say[1], WHO], wrong = j => [Iam(j), J[j].vi], told = k => [EN(`Thank you, ${J[k].en}!`), J[k].vi];
  const phone = `<svg viewBox="0 0 100 100" class="BJ-ph">${el(50, 50, 44, 44, '#3fbf4a')}${p('M30 26q8-6 13 2l5 10q2 6-4 10q4 12 14 16q5-6 10-3l9 6q7 5 0 12q-8 10-22 3Q28 68 24 42q-1-10 6-16z', '#fff', N)}</svg>`;

  game({
    id: 'be_jobs', zone: 'me', title: 'Ai Giúp Mình', icon: '🧑‍🚒', skill: 'en.be_nghe', color: '#ffe0c4', rounds: 3, tile: T('translate(4 14) scale(.44)', `<clipPath id="BJ-tile"><rect x="0" y="-40" width="204" height="238"/></clipPath><g clip-path="url(#BJ-tile)">${person('fire', 1)}</g>`),
    items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k].lv }])), bg: meadow('#ffeccf', '#bfe39a', '#97d274'),
    css: `.be_jobs .BK-main{left:30px}.be_jobs .BK-host{display:none}
.BJ{position:relative;width:1220px;height:668px;flex:none}.BJ-s{position:absolute;left:0;top:0;width:800px;height:664px;border-radius:40px;overflow:hidden;border:7px solid ${K};box-sizing:border-box;box-shadow:0 8px 0 rgba(43,33,64,.25);animation:BK-in .5s backwards}.BJ-s>svg{position:absolute;left:-7px;top:-7px;width:800px;height:664px;display:block}
.BJ-col{position:absolute;left:836px;top:0;width:262px;height:664px;display:flex;flex-direction:column;justify-content:center;gap:20px}.BJ-col .BK-c{position:relative;width:262px;height:204px;border-radius:38px;background:#fff3d6}.BJ-col .BK-c>.cd{width:176px;height:186px;overflow:hidden}.BJ-col.two{gap:40px}.BJ-col.two .BK-c{height:290px}.BJ-col.two .BK-c>.cd{width:230px;height:268px}.BJ-col .BK-c.ok{background:#d9ffc9}
.BJ-ph{position:absolute;right:8px;bottom:8px;width:58px!important;height:58px!important}.BJ-col .ring .BJ-ph{animation:BJ-ring .12s linear infinite alternate}
.BJ .a1,.BJ .got,.BJ .stm,.BJ .bowl,.BJ .dr{display:none}.BJ .end .a1{display:inline}.BJ .end .a0,.BJ .end .ow,.BJ .end .sm{display:none}.BJ .open .BJ-gf{display:none}.BJ .end .got,.BJ .end .stm,.BJ .end .bowl,.BJ .open .dr{display:inline}
.BJ .end .BJ-t{animation:BJ-joy .55s ease-out 3;transform-box:fill-box;transform-origin:50% 100%}.BJ .pf{animation:BJ-pf 1.6s ease-out infinite}.BJ .ow{animation:BJ-ow .5s ease-in-out infinite alternate}.BJ .stm{animation:BJ-ow 1s ease-in-out infinite alternate}
.BJ-m{position:absolute;left:0;top:0;width:800px;height:664px;overflow:visible;transform:translateX(560px);pointer-events:none}.BJ-m.in{transform:none;transition:transform 1.1s cubic-bezier(.2,.8,.4,1)}.BJ-m.go{transition:transform 1.2s ease-in-out;transform:translateX(-70px)}
.BJ-m .BJ-lg{transform-box:fill-box;transform-origin:50% 0}.BJ-m.walk .BJ-lg.a{animation:BJ-lg .2s linear infinite alternate}.BJ-m.walk .BJ-lg.b{animation:BJ-lg .2s linear infinite alternate-reverse}.BJ-m.work .BJ-man{animation:BJ-joy .4s ease-out;transform-box:fill-box;transform-origin:50% 100%}.BJ-bl{animation:BJ-ow .25s linear infinite alternate}
.BJ-b{position:absolute;width:150px;height:150px;padding:0;border:0;background:none;z-index:4;border-radius:40px}.BJ-b>svg{width:120px;height:120px;margin:15px;pointer-events:none}.BJ-b[data-count]>svg{animation:BJ-b .55s ease-in-out infinite alternate}
.BJ-b.card{background:#fffaf0;border:6px solid ${K};border-radius:50%;box-sizing:border-box}.BJ-b.card>svg{width:96px;height:96px;margin:21px}.BJ-b.flame{pointer-events:none}.BJ-b.flame:not(.off)>svg{animation:BJ-fl .3s ease-in-out infinite alternate;transform-origin:50% 100%}.BJ-b.star>svg{opacity:.45}.BJ-b.star.off>svg{opacity:1;transform:scale(1.2);transition:transform .3s}
.BJ-b.brick{width:146px;height:130px;border-radius:10px}.BJ-b.brick>svg{width:148px;height:126px;margin:1px -1px;opacity:.6;overflow:visible}.BJ-b.brick.off>svg{opacity:1;animation:BJ-in .3s}
.BJ-w{position:absolute;left:0;top:0;width:800px;height:664px;z-index:5;pointer-events:none}.BJ-w path{stroke-dasharray:26 14;animation:BJ-w .25s linear infinite}
@keyframes BJ-ring{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}@keyframes BJ-joy{45%{transform:translateY(-20px) scale(.98,1.03)}}@keyframes BJ-pf{from{transform:translateY(20px);opacity:0}30%{opacity:.9}to{transform:translateY(-70px);opacity:0}}@keyframes BJ-ow{from{opacity:.35}to{opacity:1}}@keyframes BJ-lg{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
@keyframes BJ-b{from{transform:scale(.94)}to{transform:scale(1.12)}}@keyframes BJ-fl{from{transform:scale(1,.92) skewX(-3deg)}to{transform:scale(1.06,1.1) skewX(3deg)}}@keyframes BJ-in{from{transform:translateY(-60px) scale(1.2)}}@keyframes BJ-w{to{stroke-dashoffset:-40}}`,
    hello: 'Có việc cần giúp rồi! Con gọi đúng người tới giúp nhé.', end: [EN('So many helpers! Thank you!'), 'Bean biết gọi ai giúp rồi, giỏi quá!'],
    ask, told, label: k => `${J[k].en} (${{ fire: 'lính cứu hoả', doctor: 'bác sĩ', rider: 'người giao hàng', cook: 'đầu bếp', farmer: 'bác nông dân', teacher: 'thầy cô giáo', builder: 'thợ xây' }[k]})`,
    lines: [TIP, ...JOBS.flatMap(wrong), ...NUM.slice(1)],
    card: k => ({ ask: ask(k), show: `<svg viewBox="0 0 800 664" style="width:300px;height:249px;display:block;border-radius:20px">${bare(Q[k].art.replace(/<g class="(a1|got|stm|bowl|dr)"/g, '<g style="display:none"'))}${Q[k].do.map(d => T(`translate(${d[1] - 55} ${d[2] - 55}) scale(1.1)`, k === 'fire' || k === 'farmer' || k === 'teacher' || d[0] === gift ? d[0] : '')).join('')}</svg>`, opts: [{ html: still(k, 0), ok: true }, { html: still(Q[k].no[0], 1) }], why: told(k), brief: told(k) }),
    play: async (c, k, lv) => {
      const q = Q[k], n = c.n = (c.n || 0) + 1; c.sex = c.sex == null ? +(Math.random() < .5) : 1 - c.sex;
      const list = G.shuffle([k, ...G.shuffle(q.no).slice(0, lv ? 2 : 1)]), sex = Object.fromEntries(list.map((j, i) => [j, j === k ? c.sex : (c.sex + i + 1) % 2]));
      const box = G.el('div', 'BJ'), st = G.el('div', 'BJ-s ' + k, `<svg viewBox="0 0 800 664">${q.art}</svg>`), col = G.el('div', 'BJ-col' + (list.length < 3 ? ' two' : '')); box.append(st, col); c.main.appendChild(box);
      const kind = { fire: 'flame', teacher: 'star', builder: 'brick', farmer: 'pull' }[k] || 'card';
      const spot = d => { const b = G.el('button', 'BJ-b ' + kind, svg(d[0])), h = kind === 'brick' ? 65 : 75; b.style.left = d[1] - (kind === 'brick' ? 73 : 75) - 7 + 'px'; b.style.top = d[2] - h - 7 + 'px'; b.disabled = true; b._d = d; st.appendChild(b); return b; };
      let spots = ['fire', 'farmer', 'teacher', 'builder'].includes(k) ? q.do.map(spot) : [];
      if (k === 'rider') spots = [spot(q.do[0])];
      const btns = list.map((j, i) => { const b = G.el('button', 'BK-c', `<div class="cd">${card(j, sex[j])}</div>${phone}`); b._k = j; b.setAttribute('aria-label', J[j].en); b.style.animationDelay = .3 + i * .12 + 's'; col.appendChild(b); return b; });
      const first = await c.choose(k, btns, ask(k), { wrong });

      // chuông reo rồi người ấy tới
      const right = btns.find(b => b._k === k); right.classList.add('ring');
      const hi = c.say(Iam(k)); hi.catch(() => {});
      for (let i = 0; i < 2; i++) { note(880, .1, 'sine', .18); await c.nap(110); note(700, .12, 'sine', .18); await c.nap(150); }
      col.remove();
      const [mx, my, ms] = q.xy, m = G.el('div', 'BJ-m walk', `<svg viewBox="0 0 800 664" style="overflow:visible">${q.ride && k === 'fire' ? q.ride : ''}<g transform="translate(${mx} ${my}) scale(${ms})"><g class="BJ-man">${person(k, sex[k], k !== 'rider')}</g></g>${q.ride && k === 'rider' ? q.ride : ''}</svg>`); m.style.pointerEvents = 'none'; st.appendChild(m); m.getBoundingClientRect(); m.classList.add('in');
      if (k === 'fire') { note(620, .4, 'sine', .16, 880); } else if (k === 'rider') note(110, .8, 'sawtooth', .08, 170);
      await Promise.all([c.nap(1100), hi]); m.classList.remove('walk');

      // bé giúp một tay: chạm lần lượt món nào cũng được
      let turn = null, openAt = 0, done = 0; const hand = { e: null }, line = [TIP];
      const noHand = () => { if (hand.e) hand.e.remove(); hand.e = null; };
      const press = (b, fn) => { b.onclick = fn; b.onpointerup = e => { if (!e.isPrimary && !b.disabled && b.onclick) b.onclick(); }; };
      press(c.ear, () => { c.say(line).catch(() => {}); });
      const wait = bs => new Promise(r => {
        openAt = performance.now(); bs.forEach(b => { b.disabled = false; b.dataset.count = '1'; press(b, () => { if (turn && performance.now() - openAt > 250) turn(b); }); }); c.lock([c.ear], false);
        const nag = setTimeout(() => { if (!c.alive() || !turn) return; const b = bs[0]; noHand(); hand.e = G.el('div', 'BK-hand', '👆'); hand.e.style.cssText = `left:${b.offsetLeft + 50}px;top:${b.offsetTop + 90}px`; st.appendChild(hand.e); c.say(line).catch(() => {}); }, 8000);
        turn = b => { turn = null; clearTimeout(nag); noHand(); bs.forEach(x => { delete x.dataset.count; }); b.disabled = true; r(b); };
      });
      const at = b => [b._d[1] - 7, b._d[2] - 7];
      const fly = (b, x, y, s = .3, ms = 480) => { const [ox, oy] = at(b); b.classList.add('off'); return b.animate([{ transform: 'none' }, { transform: `translate(${(x - ox) / 2}px,${(y - oy) / 2 - 90}px) scale(1.1)`, offset: .5 }, { transform: `translate(${x - ox}px,${y - oy}px) scale(${s})` }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' }); };
      if (k === 'doctor' || k === 'cook') spots = q.do.map(spot);
      if (n === 1) c.say(TIP).catch(() => {});
      let left = spots.slice(), hose = null;                         // lửa: bé bấm nút nước, không bao giờ chạm vào ngọn lửa
      if (k === 'fire') { hose = spot([drop, 650, 205]); hose.className = 'BJ-b card'; hose.setAttribute('aria-label', 'Phun nước'); }
      while (left.length) {
        const t = await c.guard(wait(hose ? [hose] : left)), b = hose ? left[0] : t; left = left.filter(x => x !== b); done++; G.sfx('tap'); c.re(m, 'work');
        if (q.fx === 'water') {
          const [x, y] = at(b), jet = G.el('div', 'BJ-w', `<svg viewBox="0 0 800 664" style="width:100%;height:100%"><path d="M762 430Q${(x + 762) / 2} ${Math.min(y, 430) - 120} ${x} ${y}" fill="none" stroke="#4fb7f5" stroke-width="20" stroke-linecap="round"/></svg>`); st.appendChild(jet); noise(.6, 2400, .2);
          b.classList.add('off'); b.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.2)', opacity: 0 }], { duration: 600, fill: 'forwards' }); await c.nap(620); jet.remove();
        } else if (q.fx === 'tummy') { fly(b, 266, 440, .5); await c.nap(480); note(b._d[0] === steth ? 120 : 520, .16, 'sine', .25, b._d[0] === steth ? 80 : 760); await c.nap(260); b.remove(); }
        else if (q.fx === 'pot') { fly(b, 253, 250, .35); await c.nap(480); noise(.25, 700, .25); note(320, .15, 'sine', .2, 160); b.remove(); await c.nap(120); }
        else if (q.fx === 'pull') { G.sfx('pop'); note(200, .2, 'triangle', .22, 520); fly(b, 370, 370, .55); await c.nap(500); b.remove(); }
        else if (q.fx === 'count') { b.classList.add('off'); note(440 * (1 + done * .25), .2, 'triangle', .25); await c.say(NUM[done]); }
        else if (q.fx === 'brick') { b.classList.add('off'); for (let i = 0; i < 2; i++) { note(240, .07, 'square', .2, 120); await c.nap(170); } }
        else if (done === 1) {                                       // hộp quà lên xe, xe chạy tới nhà bà, rồi bé bấm chuông
          fly(b, 570, 440, .5); await c.nap(480); G.sfx('pop'); b.remove(); m.querySelector('svg').insertAdjacentHTML('beforeend', T('translate(536 408) scale(.72)', `<g class="BJ-gf">${gift}</g>`));
          m.classList.add('go'); note(110, 1.1, 'sawtooth', .08, 190); await c.nap(1200); left = [spot(q.do[1])]; left[0].classList.add('card');
        } else { note(988, .25, 'sine', .22); await c.nap(220); note(784, .35, 'sine', .22); b.remove(); st.classList.add('open'); await c.nap(500); }
      }
      if (hose) hose.remove();
      c.ear.onclick = c.ear.onpointerup = null; c.lock([c.ear], true);
      st.classList.add('end'); G.sfx('star'); c.re(m, 'work');
      await c.say(told(k)); await c.nap(250);
      return first;
    },
  });
})();


// ===== Trò của Bean: làm bạn tốt. Mỗi câu một chuyện nhỏ giữa Teddy và bạn, chọn tranh việc tử tế, rồi chuyện diễn tiếp vui vẻ =====
(function () {
  const { EN, game, meadow, svg, A, S, K, p, el } = G.BK;
  Object.assign(G.learn.SKILLS, { 'kn.be_banbe': 'Biết quan tâm bạn' });

  // ---------- nhân vật cả người, khung 100x146: đầu ở trên, tay là nét to tới điểm L và R
  const sadMouth = 'M42 77q8-8 16 0', drop = p('M24 60q-7 10 0 12q7-2 0-12z', '#6cc8f7'), brow = p('M28 44l11-6M72 44l-11-6');
  const catM = 'M50 65q-5 7-10 2M50 65q5 7 10 2', rabM = p('M50 70q-4 5-8 2M50 70q4 5 8 2') + p('M46 75h8v8h-8zM50 75v8', '#fff', S.replace('"3"', '"2"'));
  const open = y => p(`M40 ${y}q10 14 20 0z`, '#ff7f8f');
  const HEAD = {
    teddy: m => A['teddy_' + m] || A.teddy,
    back: () => el(22, 22, 14, 14, '#b87a45') + el(78, 22, 14, 14, '#b87a45') + el(50, 50, 38, 36, '#c98a52'),
    cat: m => (m === 'sad' ? A.cat.replace(catM, 'M50 65v4' + sadMouth) + brow + drop : A.cat.replace(p(catM), open(66))),
    rabbit: m => (m === 'sad' ? A.rabbit.replace(rabM, p(sadMouth)) + p('M30 49l11-6M70 49l-11-6') + drop : A.rabbit.replace(rabM, open(71))),
  };
  const COL = { teddy: ['#c98a52', '#ffe2bd', '#ff5a5a'], back: ['#c98a52', '#c98a52', '#ff5a5a'], cat: ['#ff9f43', '#fff0d8', '#3f8cff'], rabbit: ['#ffffff', '#ffe3ea', '#8d6be8'] };
  const arm = (a, b, c) => { const d = `M${a}L${b}`; return p(d, 'none', S.replace('"3"', '"17"')) + p(d, 'none', S.replace('"3"', '"11"').replace(K, c)); };
  const at = (x, y, s, h, o = '') => `<g transform="translate(${x} ${y}) scale(${s})${o}">${h}</g>`;
  // o: m nét mặt, L, R điểm tay trái, phải (trên hình), sit: ngồi bệt, c: lớp để cử động
  const fig = (who, x, y, s, o = {}) => {
    const [c, belly, scarf] = COL[who], L = o.L || [18, 120], R = o.R || [82, 120];
    const legs = o.sit ? el(24, 134, 17, 10, c) + el(76, 134, 17, 10, c) + el(17, 134, 6, 6, belly, '') + el(83, 134, 6, 6, belly, '') : el(37, 137, 12, 9, c) + el(63, 137, 12, 9, c);
    const g = legs + el(50, 111, 25, 27, c) + el(50, 114, 15, 18, belly, '') + arm([33, 102], L, c) + arm([67, 102], R, c) + p('M31 90q19 12 38 0l-2 10q-17 9-34 0z', scarf) + HEAD[who](o.m || 'happy');
    return at(x, y, s, `<g class="${o.c || ''}">${g}</g>`);
  };
  // vịt quay mặt sang trái, mắt nhìn Teddy
  const duck = (x, y, s, c = '') => at(x, y, s, `<g class="${c}"><g transform="translate(100 0) scale(-1 1)">${A.duck}${p('M40 90v8h10M56 90v8h10', 'none', S.replace('"3"', '"5"').replace(K, '#ff8c2f'))}</g></g>`);
  const pal = (who, x, y, s, o = {}) => (who === 'duck' ? duck(x + 2 * s, y + 46 * s, s, o.c) : fig(who, x, y, s, o));

  const heart = (x, y, s, c = '') => at(x, y, s, `<g class="${c}">${p('M50 86Q8 56 12 32Q18 10 38 16q9 4 12 14q3-10 12-14q20-6 26 16Q92 56 50 86z', '#ff5a7a')}</g>`);
  const bubble = (x, y, s, h) => at(x, y, s, p('M14 8h72q12 0 12 12v44q0 12-12 12H44L22 96l4-20H14Q2 76 2 64V20Q2 8 14 8z', '#fff') + h);
  const gift = (x, y, s) => at(x, y, s, p('M14 40h72v52H14z', '#5bb8f5') + p('M8 26h84v18H8z', '#8fd0ff') + p('M42 26h16v66H42z', '#ff5a7a') + p('M50 26Q20 24 24 8q14-8 26 18q12-26 26-18q4 16-26 18z', '#ff5a7a'));
  const car = (x, y, s) => at(x, y, s, p('M6 70V50q0-6 8-7l12-1l12-18h30l14 20q12 2 12 10v16z', '#4fc24a') + p('M36 42l8-11h20l8 11z', '#d8f1ff') + el(28, 72, 11, 11, '#4a4456') + el(74, 72, 11, 11, '#4a4456') + el(28, 72, 4, 4, '#fff', '') + el(74, 72, 4, 4, '#fff', ''));
  const block = (x, y, c, r = 0, s = 1) => at(x, y, s, p('M0 0h34v34H0z', c) + el(17, 17, 7, 7, '#fff', 'opacity=".6"'), ` rotate(${r})`);
  const BC = ['#ff5a5a', '#ffd23f', '#5bb8f5', '#6cc94f', '#ff9ecb'];
  const tower = (x, y, s, n = 5) => at(x, y, s, BC.slice(0, n).map((c, i) => block(0, -34 * (i + 1), c)).join(''));
  // cầu trượt khung 200x180, thang bên trái, máng dốc sang phải
  const slide = (x, y, s) => at(x, y, s, p('M22 176L36 42M62 176V42', 'none', S.replace('"3"', '"9"')) + p('M26 146h36M29 116h33M32 86h30', 'none', S.replace('"3"', '"7"').replace(K, '#ffb000')) + p('M28 42h42Q112 58 142 128q12 28 52 30v16q-60 2-76-38Q96 76 66 62H28z', '#ff6b8b') + p('M34 42V14M66 42V14M34 16h32', 'none', S.replace('"3"', '"6"').replace(K, '#5b7fd6')));
  const stone = (x, y) => p(`M${x} ${y}q4-20 22-18q18 2 20 18z`, '#a9b3c4');

  // ---------- tranh việc làm trên thẻ, khung 100x100
  const ground = '<ellipse cx="50" cy="88" rx="50" ry="9" fill="#a9dd86"/>';
  const DO = {
    fall: f => ground + fig('teddy', -2, 10, .53, { R: [102, 116] }) + pal(f, 48, 16, .5, { L: [-2, 110] }),
    sad: f => ground + pal(f, 38, 20, .5, { L: [30, 124], R: [70, 124] }) + fig('teddy', 8, 20, .5, { R: [98, 112], L: [24, 122] }) + heart(35, 0, .27),
    gift: () => ground + fig('teddy', -4, 16, .53, { L: [30, 122], R: [70, 122] }) + gift(8, 60, .3) + bubble(46, 0, .52, heart(20, 12, .6)),
    hello: f => ground + fig('teddy', -2, 14, .52, { R: [104, 62] }) + p('M56 34q5 4 5 10M60 28q8 6 8 16') + pal(f, 52, 28, .44, {}),
    toy: f => ground + fig('teddy', -3, 20, .48, { R: [92, 112], L: [14, 112] }) + pal(f, 53, 20, .48, { L: [8, 112], R: [84, 116] }) + `<g transform="translate(37 57) scale(.27)">${A.ball}</g>` + car(-3, 70, .22),
    tower: f => ground + fig('teddy', -5, 22, .46, { R: [98, 92] }) + pal(f, 56, 22, .46, { L: [4, 98] }) + tower(41.5, 88, .48, 4),
    slide: () => ground + slide(30, 22, .37) + fig('cat', 32, 1, .27, { sit: 1 }) + fig('teddy', -8, 38, .34, { R: [70, 120] }),
  };
  const NO = {
    x_walk: ['Teddy is walking away.', 'Teddy đang đi chỗ khác.', f => p('M34 100Q44 62 62 40h12Q70 66 78 100z', '#ffe3b0', '') + fig('back', 45, 6, .5, { L: [6, 112], R: [92, 100] }) + p('M42 40h-9M42 50h-13M42 60h-9') + (f === 'duck' ? pal(f, -4, 48, .36) : pal(f, -6, 42, .38, { m: 'sad' }))],
    x_sleep: ['Teddy is sleeping.', 'Teddy đang ngủ.', () => `<g transform="translate(0 4)">${A.bed}</g>` + at(4, 14, .44, HEAD.teddy('sleepy')) + p('M38 62q0-18 16-18h26q14 0 14 18v8H38z', '#7f9cff')],
    x_cake: ['Teddy is eating cake.', 'Teddy đang ăn bánh.', () => fig('teddy', 18, 0, .64, { m: 'eat', L: [18, 114], R: [82, 114] }) + p('M4 88h92v8H4z', '#e0a060') + at(27, 47, .46, A.cake)],
  };

  // ---------- chuyện nhỏ, khung 640x240, đất ở y khoảng 215
  const T = (x, o) => fig('teddy', x, 50, 1.12, o);
  const fr = (who, x, o) => pal(who, x, 50, 1.12, o);
  const hearts = x => heart(x, 6, .42, 'KD-h') + heart(x + 46, 24, .3, 'KD-h2') + heart(x - 34, 26, .28, 'KD-h2');
  // khoá: bạn, mức, câu Việt, câu Anh, câu lịch sự, câu kể khi đúng, nhãn, cảnh trước, cảnh sau
  const Q = {
    fall: ['rabbit', 0, 'Bạn Thỏ bị ngã.', 'Rabbit fell down.', 'Are you okay?', 'Teddy đỡ Thỏ dậy và hỏi thăm bạn.', 'Bạn ngã: đỡ bạn dậy',
      () => T(120, { m: 'wow' }) + stone(336, 212) + fig('rabbit', 400, 62, 1.06, { m: 'sad', sit: 1, L: [20, 122], R: [80, 122] }) + p('M404 100l-12-8M402 118h-14M518 100l12-8M520 118h14'),
      () => T(196, { R: [96, 106], c: 'KD-j' }) + fr('rabbit', 314, { L: [4, 106], c: 'KD-j' }) + hearts(290)],
    gift: ['duck', 0, 'Vịt tặng quà cho Teddy.', 'A present for Teddy!', 'Thank you!', 'Teddy nói cảm ơn bạn Vịt.', 'Được tặng quà: nói cảm ơn',
      () => T(130, { m: 'wow' }) + fr('duck', 400) + `<g class="KD-g">${gift(300, 120, .92)}</g>`,
      () => T(160, { L: [32, 124], R: [68, 124], c: 'KD-j' }) + gift(181, 146, .66) + fr('duck', 380, { c: 'KD-j2' }) + hearts(304)],
    hello: ['duck', 0, 'Bạn Vịt đến chơi.', 'Duck is here!', 'Hello!', 'Teddy vẫy tay chào bạn.', 'Bạn đến chơi: chào bạn',
      () => T(110) + p('M500 216V104L556 60L612 104V216z', '#ffe2a8') + p('M490 110L556 54L622 110', 'none', S.replace('"3"', '"10"').replace(K, '#e8473f')) + p('M534 216v-62q0-20 22-20t22 20v62z', '#8a5a34') + `<g class="KD-in">${fr('duck', 370)}</g>`,
      () => T(180, { R: [112, 60], c: 'KD-j' }) + p('M314 100q10 8 10 22M324 90q15 12 15 32') + fr('duck', 356, { c: 'KD-j2' }) + hearts(330)],
    sad: ['rabbit', 0, 'Thỏ buồn, ngồi một mình.', 'Rabbit is sad.', "It's okay, my friend!", 'Teddy ôm bạn Thỏ. Thỏ vui rồi!', 'Bạn buồn: ôm bạn',
      () => T(90, { m: 'wow' }) + p('M362 178h186v16H362zM380 194v24M530 194v24', '#c98a4b') + fig('rabbit', 400, 36, 1.08, { m: 'sad', sit: 1, L: [32, 122], R: [68, 122] }),
      () => fr('rabbit', 306, { L: [34, 124], R: [72, 124] }) + T(238, { L: [22, 124], R: [104, 110], c: 'KD-l' }) + hearts(290)],
    toy: ['cat', 1, 'Mèo không có đồ chơi.', 'Cat has no toys.', 'Here you are!', 'Teddy cho Mèo chơi chung.', 'Bạn không có đồ chơi: chia cho bạn',
      () => T(120, { L: [0, 116], R: [100, 116] }) + `<g transform="translate(222 148) scale(.62)">${A.ball}</g>` + car(58, 154, .74) + fr('cat', 410, { m: 'sad', L: [4, 116], R: [96, 116] }),
      () => T(150, { L: [0, 116], R: [92, 116], c: 'KD-j' }) + car(88, 154, .74) + fr('cat', 350, { L: [30, 120], R: [70, 120], c: 'KD-j2' }) + `<g class="KD-j2"><g transform="translate(377 150) scale(.58)">${A.ball}</g></g>` + hearts(294)],
    tower: ['cat', 1, 'Ối, Teddy làm đổ tháp của Mèo.', 'Oh no, the tower fell!', 'Sorry!', 'Teddy xin lỗi và xếp lại tháp cùng Mèo.', 'Lỡ làm đổ tháp: xin lỗi, xếp lại',
      () => T(120, { m: 'wow', L: [8, 88], R: [92, 88] }) + block(256, 182, BC[0]) + block(292, 182, BC[1]) + block(312, 144, BC[2], 14) + block(346, 188, BC[3], -10) + block(394, 186, BC[4], 8) + fr('cat', 440, { m: 'sad' }),
      () => T(166, { R: [98, 92], c: 'KD-j' }) + tower(299, 217, 1.22) + fr('cat', 358, { L: [2, 92], c: 'KD-j2' })],
    slide: ['cat', 1, 'Hai bạn cùng muốn chơi cầu trượt.', 'Two friends, one slide!', 'Your turn!', 'Teddy đợi cho Mèo trượt trước.', 'Cùng muốn trượt: đợi đến lượt',
      () => slide(330, 14, 1.15) + T(70, { m: 'wow', R: [100, 88] }) + fr('cat', 200, { R: [100, 88] }),
      () => slide(270, 14, 1.15) + `<g class="KD-sl">${fig('cat', 372, 34, .86, { sit: 1, L: [0, 78], R: [100, 78] })}</g>` + T(110, { R: [112, 60], c: 'KD-j' })],
  };
  const land = '<path d="M0 0h640v240H0z" fill="#d3f0ff"/><path d="M0 150q160-46 340-10t300-14v114H0z" fill="#b9e79a"/><path d="M0 204q200-18 640-4v40H0z" fill="#8fd672"/>';
  const scene = (k, after) => land + Q[k][after ? 8 : 7]();
  const plain = s => s.replace(/ class="[^"]*"/g, '');
  const WHAT = EN('What can Teddy do?');
  const wrongs = k => Object.keys(NO).filter(j => !(k === 'slide' && j === 'x_walk'));   // bỏ đi chỗ khác thì cũng là nhường cầu trượt, nên không dùng
  const pic = (j, k) => (NO[j] ? NO[j][2](Q[k][0]) : DO[j](Q[j][0]));
  const ask = k => [Q[k][2], EN(Q[k][3]), WHAT], told = k => [EN(Q[k][4]), Q[k][5]];

  game({
    id: 'be_kind', zone: 'me', title: 'Làm Bạn Tốt', icon: '🤝', skill: 'kn.be_banbe', rounds: 4, color: '#ffd3dc',
    tile: plain(DO.sad('rabbit')), items: Object.fromEntries(Object.keys(Q).map(k => [k, { lv: Q[k][1] }])),
    bg: meadow('#ffe6ee', '#cdeaa6', '#a4d97c'),
    css: `.be_kind .BK-main{gap:22px}.be_kind .KD-s{width:880px;height:330px;flex:none;border:7px solid ${K};border-radius:40px;overflow:hidden;background:#d3f0ff;box-shadow:0 9px 0 rgba(43,33,64,.25);animation:BK-in .5s;transition:width .5s,height .5s}
.be_kind .KD-s>svg{width:100%;height:100%;display:block}.be_kind .KD-s.big{width:980px;height:470px}
.KD-l,.KD-h,.KD-h2{transform-box:fill-box}
.be_kind .BK-c{width:276px;height:264px}.be_kind .BK-c>svg{width:224px;height:224px}
.be_kind .KD-3{gap:22px}.be_kind .KD-3 .BK-c{width:244px}.be_kind .KD-3 .BK-c>svg{width:204px;height:204px}
.be_kind .BK-word{font-size:58px;white-space:nowrap}
.KD-j{animation:KD-j .7s ease-in-out infinite alternate}.KD-j2{animation:KD-j .7s ease-in-out -.350s infinite alternate}@keyframes KD-j{to{transform:translateY(-9px)}}
.KD-l{animation:KD-l 1s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes KD-l{to{transform:rotate(4deg)}}
.KD-h{animation:KD-h 1s ease-in-out infinite alternate;transform-origin:50% 50%}.KD-h2{animation:KD-h 1s ease-in-out -.500s infinite alternate;transform-origin:50% 50%}@keyframes KD-h{from{transform:scale(.8)}to{transform:scale(1.15) translateY(-8px)}}
.KD-in{animation:KD-in 1.200s ease-out backwards}@keyframes KD-in{from{transform:translateX(150px)}}
.KD-g{animation:KD-g .8s ease-out backwards}@keyframes KD-g{from{transform:translateX(90px)}}
.KD-sl{animation:KD-sl 1.500s ease-in .3s both}@keyframes KD-sl{0%{transform:translate(-86px,-72px)}25%{transform:translate(-50px,-58px)}100%{transform:translate(66px,46px)}}`,
    hello: 'Teddy muốn làm bạn tốt. Con chọn giúp Teddy nhé.', end: [EN('You are a good friend!'), 'Bean là bạn tốt!'],
    label: k => Q[k][6], ask, told, lines: Object.values(NO).flatMap(n => [EN(n[0]), n[1]]),
    card: k => ({
      ask: ask(k), show: `<svg viewBox="0 0 640 240" style="width:440px;height:165px;display:block;border-radius:20px;overflow:hidden">${plain(scene(k))}</svg>`,
      opts: [{ html: svg(plain(pic(k, k)), 150), ok: true }, { html: svg(plain(pic(G.shuffle(wrongs(k))[0], k)), 150) }], why: told(k), brief: told(k),
    }),
    play: async (c, k, lv) => {
      const view = after => `<svg viewBox="0 0 640 240" preserveAspectRatio="xMidYMax slice">${scene(k, after)}</svg>`;
      const box = G.el('div', 'KD-s', view()), row = G.el('div', 'BK-row' + (lv > 1 ? ' KD-3' : '')); c.main.append(box, row);
      const btns = G.shuffle([k, ...G.shuffle(wrongs(k)).slice(0, lv > 1 ? 2 : 1)]).map((j, i) => {
        const b = G.el('button', 'BK-c', svg(pic(j, k))); b._k = j; b.style.animationDelay = i * .12 + 's'; row.appendChild(b); return b;
      });
      c.mood('wow');
      const first = await c.choose(k, btns, ask(k), { wrong: j => [EN(NO[j][0]), NO[j][1]] });
      row.remove(); box.innerHTML = view(1); box.classList.add('big');
      c.main.appendChild(G.el('div', 'BK-word', Q[k][4])); G.sfx('pop');
      await c.say(told(k)); await c.nap(1600);
      return first;
    },
  });
})();

