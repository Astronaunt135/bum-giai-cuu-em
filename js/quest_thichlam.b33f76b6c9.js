// ===== Nhiệm vụ "Hội Câu Lạc Bộ" (thichlam) — like + V-ing: I like swimming; She doesn't like running; Do you like dancing? =====
(function () {
  const { EN, card } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  G.learn.SKILLS['en.thichlam'] = 'Thích làm gì (tiếng Anh)';
  const A = { swimming: ['🏊', 'bơi'], running: ['🏃', 'chạy'], reading: ['📖', 'đọc sách'], dancing: ['💃', 'nhảy múa'], singing: ['🎤', 'hát'], drawing: ['🎨', 'vẽ'], cooking: ['🍳', 'nấu ăn'], cycling: ['🚲', 'đạp xe'] }, ACT = Object.keys(A);
  const like = (w, a, y = 1) => w === 'I' ? `I ${y ? '' : "don't "}like ${a}.` : `${w} ${y ? 'likes' : "doesn't like"} ${a}.`, doQ = a => `Do you like ${a}?`, whoQ = a => `Who likes ${a}?`, YES = 'Yes, I do.', NO = "No, I don't.", mean = a => `Từ này là ${A[a][1]}.`;
  // cặp dùng cho câu hỏi hai điều (mức 3)
  const PAIR = [[0, 2], [1, 4], [3, 5], [6, 7], [2, 1], [4, 3], [5, 0], [7, 6]].map(p => p.map(i => ACT[i])), both = ([a, b]) => `Who likes ${a} and ${b}?`, but = ([a, b]) => `Who likes ${a}, but doesn't like ${b}?`;
  const P = {
    who: 'Con nghe, rồi tìm đúng bạn nhé.', tent: 'Con nghe, rồi đưa bạn vào đúng lều.', sort: 'Bạn thích, hay không thích? Con nghe nhé.', yn: 'Con nhìn bóng nghĩ, rồi trả lời giúp bạn.', pair: 'Lều này cần hai bạn. Con chọn nhé.', two: 'Bạn phải hợp cả hai điều nhé.', board: 'Con nhìn bảng của từng bạn nhé.',
    he: 'Từ này chỉ một bạn trai.', she: 'Từ này chỉ một bạn gái.', lk: 'Trái tim là thích.', dl: 'Dấu gạch chéo là không thích.', here: 'Bạn này thì', tentIs: 'Lều này là lều', yes: 'Câu này nói là thích.', no: 'Câu này nói là không thích.', bad: 'Có một bạn không thích việc này.', end: 'Bạn nào cũng tìm được việc mình thích rồi!',
  };
  // người vẽ tay, khung 100x140. o: { s: da, h: kiểu tóc, hc, t: áo, b: quần hoặc váy, g: bạn gái, gl: kính }; mood: vui | buon | noi
  const man = (o, mood = 'vui', extra = '') => {
    const cap = { ngan: 'M26 38Q22 9 50 9T74 38Q68 24 54 26L48 20 42 27Q30 26 26 38Z', dinh: 'M26 38L24 18 35 20 38 6 49 15 60 5 63 19 76 18 74 38Q66 26 50 26T26 38Z', mai: 'M25 42Q20 9 50 9T75 42Q72 28 60 25 40 34 25 42Z' }, k = o.h === 'duoi' || o.h === 'dai' || o.h === 'bui' ? 'mai' : o.h;
    const back = o.h === 'duoi' ? `<path d="M26 34Q4 34 8 64 24 62 30 42ZM74 34Q96 34 92 64 76 62 70 42Z" fill="${o.hc}" ${st}/>` : o.h === 'dai' ? `<path d="M25 34Q16 60 24 78H76Q84 60 75 34Z" fill="${o.hc}" ${st}/>` : o.h === 'bui' ? `<circle cx="50" cy="8" r="11" fill="${o.hc}" ${st}/>` : '';
    const hair = o.h === 'hoi' ? `<path d="M26 42Q16 30 28 22L32 34ZM74 42Q84 30 72 22L68 34Z" fill="${o.hc}" ${st}/>` : `<path d="${cap[k]}" fill="${o.hc}" ${st}/>`;
    const mouth = mood === 'buon' ? `<path d="M41 56q9-9 18 0" fill="none" ${st}/>` : mood === 'noi' ? `<ellipse cx="50" cy="53" rx="8" ry="8" fill="#e2485a" ${st} style="stroke-width:2.5"/>` : `<path d="M38 50q12 16 24 0z" fill="#e2485a" ${st} style="stroke-width:2.5"/>`;
    const arm = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.s}" stroke-width="6" stroke-linecap="round"/>`;
    return `${back}<path d="M41 108v20M59 108v20" stroke="${K}" stroke-width="14"/><path d="M41 108v20M59 108v20" stroke="${o.s}" stroke-width="7"/><path d="M29 134q0-9 10-9h7v9zM71 134q0-9-10-9h-7v9z" fill="${o.b}" ${st} stroke-width="3"/>${arm('M36 74L22 94')}${arm('M64 74L78 94')}<path d="${o.g ? 'M37 64H63L74 112H26Z' : 'M34 64H66L68 98H32Z'}" fill="${o.t}" ${st}/>${o.g ? '' : `<path d="M32 96H68V114H54L50 106 46 114H32Z" fill="${o.b}" ${st}/>`}<circle cx="26" cy="42" r="6" fill="${o.s}" ${st}/><circle cx="74" cy="42" r="6" fill="${o.s}" ${st}/><circle cx="50" cy="39" r="25" fill="${o.s}" ${st}/>${hair}<circle cx="41" cy="42" r="3.600" fill="${K}"/><circle cx="59" cy="42" r="3.600" fill="${K}"/><circle cx="34" cy="49" r="4" fill="#ff8f8f" opacity=".6"/><circle cx="66" cy="49" r="4" fill="#ff8f8f" opacity=".6"/>${o.gl ? `<circle cx="41" cy="42" r="8" fill="none" ${st} style="stroke-width:2.5"/><circle cx="59" cy="42" r="8" fill="none" ${st} style="stroke-width:2.5"/>` : ''}${mouth}${extra}`;
  };
  const KID = [
    { p: 'She', g: 1, s: '#ffd9b8', h: 'duoi', hc: '#8a4b22', t: '#ff7aa8', b: '#8a5cff' }, { p: 'He', s: '#f3c08f', h: 'dinh', hc: '#2f2a3d', t: '#3f8fff', b: '#e2403a' }, { p: 'She', g: 1, s: '#c98a5a', h: 'dai', hc: '#2f2a3d', t: '#ffd23f', b: '#ff7a2f' },
    { p: 'He', s: '#ffdcbc', h: 'ngan', hc: '#e08a35', t: '#4fc46a', b: '#2f4f9f' }, { p: 'She', g: 1, s: '#ffe0c4', h: 'bui', hc: '#d8483a', t: '#5cc8ff', b: '#2f4f9f' }, { p: 'He', s: '#a86a42', h: 'ngan', hc: '#2f2a3d', t: '#ff9a3d', b: '#5a4a8a', gl: 1 },
  ];
  const kid = (k, m) => `<svg viewBox="0 0 100 140">${man(k, m)}</svg>`;
  const CSS = `
.TL-row{display:flex;gap:16px;align-items:flex-end;justify-content:center}
.TL-k{border:0;background:none;padding:6px;font-family:inherit;display:flex;flex-direction:column;align-items:center;border-radius:28px;position:relative}.TL-k>svg,.TL-c svg{overflow:visible}.TL-k>svg{width:150px;height:210px}
.TL-k.Q-lit{background:#fff1a8!important}
.TL-b{background:#fffaf0;border:5px solid ${K};border-radius:26px;padding:8px;display:flex;gap:6px;position:relative;box-shadow:0 5px 0 ${K}}.TL-b.th{margin-bottom:26px;border-radius:44px;padding:10px 16px}.TL-b.th::after{content:"";position:absolute;left:44%;bottom:-24px;width:16px;height:16px;border-radius:50%;background:#fffaf0;border:4px solid ${K}}
.TL-x{position:relative;width:56px;height:70px;font-size:44px;line-height:46px;text-align:center}.TL-x::after{content:"❤️";position:absolute;left:0;right:0;bottom:-1px;font-size:22px;line-height:24px}.TL-x.no::after{content:"✖";color:#e2403a;font-weight:900;font-size:28px}.TL-x.no{background:#e9e4f2;border-radius:12px}
.TL-b.th .TL-x{width:110px;height:124px;font-size:84px;line-height:86px}.TL-b.th .TL-x::after{font-size:36px;line-height:38px}
.TL-t{position:relative;width:238px;height:290px;flex:none}.TL-t>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.TL-t>b{position:absolute;left:0;right:0;top:40px;margin:0 auto;width:96px;height:96px;border-radius:50%;background:#fffaf0;border:5px solid ${K};box-sizing:border-box;text-align:center;font-size:58px;line-height:84px;z-index:2}
.TL-d{position:absolute;left:18px;right:18px;bottom:2px;height:150px;display:flex;align-items:flex-end;justify-content:center;gap:0}.TL-t.over>svg,.TL-t.Q-lit>svg{filter:brightness(1.18)}.TL-t.Q-lit{background:none!important}
.TL-w{display:flex;gap:26px;height:150px;align-items:flex-end;min-width:320px;justify-content:center;margin-top:12px}
.TL-c{width:104px;height:146px;position:relative;z-index:20;touch-action:none;cursor:grab;flex:none}.TL-c svg{width:100%;height:100%}.TL-c.sel{filter:drop-shadow(0 0 0 #ffb800) drop-shadow(0 0 8px #ffb800);transform:translateY(-10px)}.TL-d .TL-c{width:92px;height:130px;margin:0 -9px}
.TL-go svg,.TL-k.TL-go{animation:TL-h .3s 6 alternate ease-out}@keyframes TL-h{to{transform:translateY(-22px)}}
.TL-row.b4{gap:4px;margin-bottom:110px}.b4 .TL-b{gap:3px;padding:7px}.b4 .TL-x{width:50px;font-size:40px}.b4 .TL-k{padding:4px}
.TL-st{display:flex;align-items:flex-end;gap:14px}.TL-s{width:128px;height:166px;border:6px dashed #fff;border-radius:26px;background:#ffffff55;display:flex;align-items:flex-end;justify-content:center;box-sizing:border-box}.TL-s svg{width:112px;height:150px;overflow:visible}
.TL-sg{font-size:96px;width:150px;height:150px;border-radius:40px;background:#fffaf0;border:6px solid ${K};display:flex;align-items:center;justify-content:center}
.TL-k.sm>svg{width:104px;height:146px}.TL-k.out>svg{opacity:.25}
.q_thichlam3 .K3-ear{right:-60px}.q_thichlam3 .K3-card.y{width:270px;height:124px;font-size:38px;color:#2f9e3a}.q_thichlam3 .K3-card.y.n{color:#e2403a}.q_thichlam3 .Q-bin{font-size:78px}.q_thichlam3 .K3-panel{padding:4px 30px}.q_thichlam3 .K3-panel svg{width:120px;height:168px}
`;
  const flag = (y, c1) => Array.from({ length: 17 }, (_, i) => `<path d="M${i * 80} ${y + Math.sin(i / 16 * Math.PI) * 60}l58 0-29 46z" fill="${['#ff5c6c', '#ffd23f', '#3f8fff', '#4fc46a'][(i + c1) % 4]}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('');
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffd9ec"/><circle cx="1130" cy="460" r="70" fill="#fff2a8"/><path d="M0 520Q300 420 660 500T1280 470V800H0Z" fill="#b7e58f"/><path d="M0 660Q360 590 740 650T1280 620V800H0Z" fill="#8bd168"/><g opacity=".55">${flag(4, 0)}</g><g ${st}><path d="M60 520L130 380 200 520Z" fill="#c9a8ff"/><path d="M110 520L130 440 150 520Z" fill="#5a4a8a"/><path d="M1120 700L1200 560 1280 700Z" fill="#ffb870"/><path d="M1180 700L1200 620 1220 700Z" fill="#a8541f"/></g></svg>`;
  const TC = [['#ff7a8a', '#fff'], ['#5cb8ff', '#fff'], ['#ffc93f', '#fff']];
  const tent = i => { const [a, b] = TC[i]; return `<svg viewBox="0 0 238 290"><path d="M119 8V30" ${st}/><path d="M119 8l34 10-34 12z" fill="#ffd23f" ${st}/><path d="M22 136H216V286H22Z" fill="${a}" ${st}/><path d="M36 150H202V286H36Z" fill="#4a3a6e" opacity=".55"/><path d="M119 26L234 138H4Z" fill="${b}" ${st}/><path d="M119 26L62 138H4ZM119 26L176 138H234Z" fill="${a}" ${st}/><path d="M4 138q19 22 38 0 19 22 39 0 19 22 38 0 19 22 38 0 19 22 39 0 19 22 38 0" fill="${b}" ${st}/></svg>`; };

  function rounds(c, lv) {
    const cell = (a, y) => `<span class="TL-x${y ? '' : ' no'}">${A[a][0]}</span>`, gloss = a => c.say([EN(a), mean(a)]);
    const mk = (k, likes, th, m) => { const e = G.el('button', 'TL-k', `<div class="TL-b${th ? ' th' : ''}">${likes.map(([a, y]) => cell(a, y)).join('')}</div>${kid(k, m)}`); return e; };
    // nghe rồi tìm bạn, mỗi bạn một bóng nghĩ. his = có cặp trai gái cùng việc
    const findQ = his => () => {
      const ks = his ? G.shuffle([...some(KID.filter(k => k.p === 'She'), 2), ...some(KID.filter(k => k.p === 'He'), 1)]) : some(KID, 3), [a, b] = some(ACT, 2), as = some(ACT, 3), solo = his && ks.find(k => k.p === 'He'), box = G.el('div', 'TL-row'); let T, text, w;
      if (his) { const he = one([0, 1]), gs = ks.filter(k => k !== solo), t = he ? solo : gs[0]; w = t.p; text = like(w, a); T = [[t, a], he ? [gs[0], a] : [solo, a], [gs[1], b]]; }
      else { text = whoQ(as[0]); T = ks.map((k, i) => [k, as[i]]); }
      T = T.map(([k, x], i) => ({ k, a: x, ok: !i, el: mk(k, [[x, 1]], 1) })); const lay = () => { const was = [...box.children].indexOf(T[0].el); let o; do o = G.shuffle([...T]); while (was >= 0 && o.indexOf(T[0]) === was); box.append(...o.map(t => t.el)); }; lay();
      return c.tap({
        key: `tim-${w || 'ai'}-${T[0].a}`, label: text, scene: box, targets: T, reshuffle: lay, ask: () => c.say([P.who, EN(text)]),
        explain: async t => { if (t.a !== T[0].a) { await c.lit(t.el, [P.here, EN(like(t.k.p, t.a))]); await gloss(T[0].a); } else await c.say([EN(w), P[w.toLowerCase()]]); }, brief: () => c.say(EN(like(T[0].k.p, T[0].a))),
        found: async t => { t.el.classList.add('TL-go'); await c.say(EN(like(t.k.p, t.a))); },
      });
    };
    // đưa các bạn vào lều. it: { k, a, no (việc không thích, có lều), I (bạn tự nói) }
    const tentQ = (n, I, neg) => () => {
      const ks = some(KID, n), ts = some(ACT, 3), its = ks.map((k, i) => ({ k, a: neg ? (i % 2 ? ts[2] : ts[i / 2]) : ts[i], w: I ? 'I' : k.p })); if (neg) its.forEach((t, i) => { t.no = one(ts.filter(x => x !== t.a)); });
      const sayK = t => t.no ? G.shuffle([EN(like(t.w, t.a)), EN(like(t.w, t.no, 0))]) : [EN(like(t.w, t.a))]; its.forEach(t => { t.s = sayK(t); }); let at = its.map(() => null), sel = null, E, tray, B;
      const draw = () => its.forEach((t, i) => { const h = at[i] ? B.find(b => b.a === at[i]).lastChild : tray; if (E[i].parentNode !== h) h.append(E[i]); E[i].classList.toggle('sel', sel === i); }), put = (i, s) => { at[i] = s; sel = null; draw(); };
      const speak = async i => { E[i].classList.add('sel'); await c.say(its[i].s); await c.nap(200); E[i].classList.toggle('sel', sel === i); };
      return c.make({
        key: `leu-${its.map(t => t.a + (t.no ? '-khong-' + t.no : '')).join('-')}`, label: `Đưa vào lều: ${its.map(t => t.s.map(x => x.slice(4)).join(' ')).join(' ')}`,
        build(host, api) {
          const row = G.el('div', 'TL-row'); B = G.shuffle([...ts]).map((a, i) => { const b = G.el('div', 'TL-t', `${tent(i)}<b>${A[a][0]}</b><div class="TL-d"></div>`); b.a = a; row.append(b); return api.on(b, () => { if (sel !== null) put(sel, a); }); });
          tray = G.el('div', 'TL-w'); E = its.map((t, i) => api.drag(G.el('div', 'TL-c', kid(t.k)), { targets: () => B, drop: b => { if (b) put(i, b.a); }, tap: () => { if (at[i]) { if (sel !== null) put(sel, at[i]); else put(i, null); } else { sel = sel === i ? null : i; draw(); if (sel === i) G.say(its[i].s); } } }));
          tray.append(...E); host.append(row, tray);
        },
        ready: () => at.every(Boolean), check: () => { const i = its.findIndex((t, j) => at[j] !== t.a); return i < 0 || { i }; }, reset: () => { at = at.map((x, i) => x === its[i].a ? x : null); sel = null; draw(); },
        wrong: () => its.forEach((t, i) => put(i, i ? t.a : t.no || ts.find(x => x !== t.a))), solve: async fast => { for (let i = 0; i < n; i++) { if (!fast) await speak(i); put(i, its[i].a); if (!fast) await c.nap(300); } },
        ask: async () => { await c.say(P.tent); for (let i = 0; i < n; i++) await speak(i); },
        explain: async r => { const t = its[r.i], x = at[r.i]; if (x === t.no) { await c.say([EN(like(t.w, x, 0)), P.no]); await c.say(EN(like(t.w, t.a))); } else { await c.lit(B.find(b => b.a === x), [P.tentIs, EN(x)]); await c.say(EN(like(t.w, t.a))); } await c.say(mean(t.a)); },
        brief: r => c.say(EN(like(its[r.i].w, its[r.i].a))), after: async () => { E.forEach(e => e.classList.add('TL-go')); for (const t of its) await c.say(EN(like(t.w, t.a))); await c.nap(400); },
      });
    };
    const heartQ = I => () => {
      const k = one(KID), w = I ? 'I' : k.p, as = some(ACT, 4), ys = G.shuffle([1, 0, one([0, 1]), 1]), s = G.el('div', 'K3-panel', kid(k));
      return c.sort({
        key: `thich-khong-${w}`, label: `Nghe ${w === 'I' ? "I like, I don't like" : `${w} likes, ${w} doesn't like`}`, scene: s, bins: [{ id: 1, html: '❤️' }, { id: 0, html: '<span style="color:#e2403a">✖</span>' }], items: as.map((a, i) => ({ a, bin: ys[i], html: card(A[a][0]) })),
        ask: () => c.say([P.sort, P.lk, P.dl]), show: t => c.say(EN(like(w, t.a, t.bin))), explain: async t => { await c.say([EN(like(w, t.a, t.bin)), P[t.bin ? 'yes' : 'no']]); }, brief: t => c.say(P[t.bin ? 'yes' : 'no']), placed: t => c.say(EN(like(w, t.a, t.bin))),
      });
    };
    // Do you like dancing? bg = nhìn bảng nhiều việc
    const ynQ = n => () => {
      const k = one(KID), as = some(ACT, n), y = one([0, 1]), L = as.map((a, i) => [a, i ? one([0, 1]) : y]); if (n > 1) L[1][1] = 1 - y; const s = mk(k, G.shuffle([...L]), n === 1, y ? 'vui' : n === 1 ? 'buon' : 'vui'), q = as[0]; s.style.pointerEvents = 'none';
      return c.choice({
        key: `ban-thich-${q}-${y ? 'co' : 'khong'}`, label: `${doQ(q)} ${y ? YES : NO}`, scene: s, options: [1, 0].map(v => ({ v, ok: v === y, cls: 'y' + (v ? '' : ' n'), html: v ? YES : NO })),
        ask: async () => { await c.say([P.yn, EN(doQ(q))]); for (const e of c.main.querySelectorAll('.K3-cards .K3-card')) await c.lit(e, EN(e._o.v ? YES : NO)); },
        explain: async () => { await gloss(q); await c.say(y ? P.lk : P.dl); }, brief: () => c.say([y ? P.lk : P.dl, EN(like('I', q, y))]), after: () => c.say([EN(doQ(q)), EN(y ? YES : NO), EN(like('I', q, y))]),
      });
    };
    // bốn bạn, mỗi bạn một bảng ba việc; tìm bạn hợp cả hai điều
    const boardQ = neg => () => {
      const pr = one(PAIR), [a, b] = pr, z = one(ACT.filter(x => !pr.includes(x))), v = neg ? 0 : 1, ks = some(KID, 4), text = neg ? but(pr) : both(pr), L = [[1, v], [1, 1 - v], [0, v], [0, 1 - v]];
      const T = ks.map((k, i) => ({ k, i, ok: !i, l: L[i], el: mk(k, G.shuffle([[a, L[i][0]], [b, L[i][1]], [z, one([0, 1])]])) })), box = G.el('div', 'TL-row b4'), lay = () => { const was = [...box.children].indexOf(T[0].el); let o; do o = G.shuffle([...T]); while (o.indexOf(T[0]) === was); box.append(...o.map(t => t.el)); }; lay();
      const tell = (t, j) => c.say(EN(like(t.k.p, j ? b : a, t.l[j])));
      return c.tap({
        key: `hai-dieu-${neg ? 'nhung-' : ''}${a}-${b}`, label: text, scene: box, targets: T, reshuffle: lay, ask: () => c.say([P.board, EN(text)]),
        explain: async t => { await c.lit(t.el, P.here); await tell(t, t.l[0] ? 1 : 0); await c.say(P.two); await c.say(EN(text)); }, brief: async () => { await tell(T[0], 0); await tell(T[0], 1); },
        found: async t => { t.el.classList.add('TL-go'); await tell(t, 0); await tell(t, 1); },
      });
    };
    // rủ đủ hai bạn cùng thích
    const pairQ = () => {
      const [a, b, z] = some(ACT, 3), ks = some(KID, 4), L = ks.map((k, i) => G.shuffle([[a, +(i < 2)], [b, one([0, 1])], [z, i < 2 ? one([0, 1]) : 1]])); let on = [], E, S;
      const draw = () => { E.forEach((e, i) => e.classList.toggle('out', on.includes(i))); S.forEach((s, j) => { s.innerHTML = on[j] === undefined ? '' : kid(ks[on[j]]); }); }, set = x => { on = x; draw(); }, tog = i => set(on.includes(i) ? on.filter(x => x !== i) : on.length < 2 ? [...on, i] : on);
      return c.make({
        key: `ru-hai-ban-${a}`, label: `${whoQ(a)} (chọn hai bạn)`,
        build(host, api) { const top = G.el('div', 'TL-st'), row = G.el('div', 'TL-row'); S = [0, 1].map(() => G.el('div', 'TL-s')); top.append(S[0], G.el('div', 'TL-sg', '❓'), S[1]); top.children[1].textContent = '🎪'; row.classList.add('b4'); row.style.marginBottom = 0; E = ks.map((k, i) => { const e = mk(k, L[i]); e.classList.add('sm'); return api.on(e, () => tog(i)); }); row.append(...G.shuffle([...E])); S.forEach((s, j) => api.on(s, () => { if (on[j] !== undefined) tog(on[j]); })); host.append(top, row); draw(); },
        ready: () => on.length === 2, check: () => on.every(i => i < 2) || { i: on.find(i => i > 1) }, reset: () => set(on.filter(i => i < 2)), wrong: () => set([0, 2]), solve: async fast => { if (!fast) { set([0]); await c.say(EN(like(ks[0].p, a))); set([0, 1]); await c.say(EN(like(ks[1].p, a))); } else set([0, 1]); },
        ask: () => c.say([P.pair, EN(whoQ(a))]), explain: async r => { await c.say(P.bad); await c.lit(E[r.i], EN(like(ks[r.i].p, a, 0))); await gloss(a); }, brief: r => c.say(EN(like(ks[r.i].p, a, 0))),
        after: async () => { S.forEach(s => s.classList.add('TL-go')); await c.say([EN(like(ks[0].p, a)), EN(like(ks[1].p, a))]); },
      });
    };
    if (lv === 1) return [findQ(false), heartQ(true), tentQ(1, true), ynQ(1), tentQ(2, true)];
    if (lv === 2) return [findQ(true), tentQ(3, false), ynQ(1), heartQ(false), tentQ(2, false, true), findQ(true)];
    return [boardQ(false), tentQ(3, false, true), pairQ, ynQ(4), boardQ(true), pairQ];
  }

  G.Q.add({
    id: 'thichlam', fresh: true, area: 'en', skill: 'en.thichlam', trains: ['en.tu', 'en.hoidap'],
    title: 'Hội Câu Lạc Bộ', icon: '🎪', who: '🦒',
    story: h => `${h} ơi, hội mở cửa rồi! Con giúp các bạn chọn lều nhé.`,
    goals: ['Mình nghe xem bạn thích làm gì nhé.', 'Mình nghe thêm cả việc bạn không thích nhé.', 'Thử thách khó đây! Mình tìm bạn hợp cả hai điều nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...ACT.map(mean), ...['He', 'She', YES, NO, ...ACT, ...PAIR.flatMap(p => [both(p), but(p)]), ...ACT.flatMap(a => [doQ(a), whoQ(a), ...['I', 'He', 'She'].flatMap(w => [like(w, a), like(w, a, 0)])])].map(EN)],
  });
})();


// ===== Nhiệm vụ "Phòng Thí Nghiệm Tan Chảy" (thinghiem) — tan hay không tan trong nước, chảy ra và đông lại, ghi kết quả vào bảng =====
(function () {
  const X = G.XK, K = X.K, any = (a, n) => G.shuffle(a).slice(0, n), { card, pic } = G.K3, st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  Object.assign(G.learn.SKILLS, { 'kh.tan': 'Tan hay không tan, chảy và đông', 'kh.ghichep': 'Ghi quan sát bằng hình, bảng' });
  const dots = (pts, f) => pts.map(([x, y]) => f(x, y)).join('');
  const LOW = [[36, 82], [44, 85], [52, 82], [60, 85], [66, 81], [40, 78], [49, 77], [58, 78]], UP = [[38, 20], [46, 16], [54, 20], [62, 16], [43, 25], [51, 26], [59, 25]];
  // g: vẽ một hạt ở (x, y); nuoc: màu nước sau khi tan
  const M = {
    muoi: { t: 'muối', tan: 1, nuoc: '#cfeeff', g: (x, y) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="#fff" stroke="#8fa3b8" stroke-width="1.5"/>` },
    duong: { t: 'đường', tan: 1, nuoc: '#cfeeff', g: (x, y) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="#fff6e0" stroke="#b59a6a" stroke-width="2"/>` },
    mau: { t: 'màu nước', tan: 1, nuoc: '#ff9fc8', g: (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#ff4f93"/>` },
    mat: { t: 'mật ong', tan: 1, nuoc: '#f7d58a', g: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="5" fill="#e59a1c"/>` },
    cat: { t: 'cát', g: (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#d9a552" stroke="#a87527" stroke-width="1"/>` },
    soi: { t: 'sỏi', g: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#a3a3b0" stroke="${K}" stroke-width="2"/>` },
    dau: { t: 'hạt đậu', g: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="4" fill="#5fb54a" stroke="${K}" stroke-width="1.6"/>` },
    dauan: { t: 'dầu ăn', noi: 1, g: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#ffd23f" stroke="#c99a10" stroke-width="1.6"/>` },
  };
  const IDS = Object.keys(M);
  // cốc nước: s = 0 chưa khuấy (hạt lơ lửng phía trên), 1 đã khuấy
  const glass = (k, s) => { const m = M[k], w = s && m.tan ? m.nuoc : '#cfeeff'; return `<path d="M27 38H75L71 90H31Z" fill="${w}"/>${s ? (m.tan ? '' : dots(m.noi ? LOW.map(([x, y]) => [x, 42 + (y % 4)]) : LOW, m.g)) : dots(UP, m.g)}<path d="M24 28L30 92H72L78 28" fill="none" ${st}/><path d="M34 46L36 72" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`; };
  const bowl = k => `<g transform="translate(-18 -30) scale(1.36)">${dots([[34, 46], [44, 42], [54, 42], [64, 46], [39, 38], [49, 34], [59, 38]], M[k].g)}<path d="M18 50H82Q80 82 50 84Q20 82 18 50Z" fill="#fff" ${st}/></g>`;
  const SPOON = `<g transform="rotate(24 50 50)"><path d="M50 40V92" ${st} stroke-width="8"/><ellipse cx="50" cy="26" rx="14" ry="19" fill="#dfe6ee" ${st}/></g>`;
  const ICE = `<path d="M22 36L50 22L80 34V70L52 86L22 72Z" fill="#d6f3ff" ${st}/><path d="M22 36L52 48L80 34M52 48V86" fill="none" ${st}/><path d="M32 48V62" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const HALF = `<path d="M10 80Q14 70 32 72H70Q90 70 90 80Q88 90 50 90Q12 90 10 80Z" fill="#8fd8ff" ${st}/><path d="M34 52L50 44L68 51V72L52 80L34 74Z" fill="#d6f3ff" ${st}/>`;
  const PUD = `<path d="M8 72Q14 56 38 60Q56 50 74 60Q94 60 92 74Q88 88 50 88Q10 88 8 72Z" fill="#8fd8ff" ${st}/><path d="M26 70Q34 64 44 68" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  const SUN = '☀️', FRIDGE = `<rect x="24" y="6" width="52" height="88" rx="8" fill="#dff1fb" ${st}/><path d="M24 38H76M34 18v12M34 48v20" ${st}/><text x="58" y="31" font-size="20" text-anchor="middle">❄️</text>`;
  const HEAT = [['ice', ICE, 'Đá lạnh', 1], ['kem', '🍦', 'Kem', 1], ['choco', '🍫', 'Sô-cô-la', 1], ['da', `<ellipse cx="50" cy="60" rx="38" ry="26" fill="#a3a3b0" ${st}/>`, 'Hòn đá', 0], ['thia', '🥄', 'Cái thìa', 0], ['go', '🪵', 'Khúc gỗ', 0]];
  const HS = { ice: 'Đá lạnh gặp nóng thì chảy thành nước.', kem: 'Kem gặp nóng thì chảy ra.', choco: 'Sô cô la gặp nóng thì mềm và chảy ra.', da: 'Hòn đá phơi nắng vẫn cứng.', thia: 'Cái thìa phơi nắng chỉ ấm lên thôi.', go: 'Khúc gỗ phơi nắng vẫn là khúc gỗ.' };
  const P = {
    stir: 'Con chạm cái thìa để khuấy nhé.', log: 'Con nhìn cốc rồi ghi vào bảng.', first: 'Mình khuấy trước rồi mới ghi nhé.', tan: 'Hạt biến mất trong nước. Vậy là tan.', kt: 'Mình vẫn nhìn thấy nó trong cốc. Vậy là không tan.', oil: 'Dầu nổi lên trên. Vậy là không tan.',
    heat: 'Trời nắng nóng. Món nào sẽ chảy ra?', melt: 'Con xếp tranh đá lạnh ngoài nắng nhé.', meltWhy: 'Lúc đầu là cục đá. Rồi đá nhỏ dần thành nước.', isIce: 'Tranh này vẫn còn nguyên cục đá.', isHalf: 'Tranh này đá đã chảy một ít.', isPud: 'Tranh này đá chảy hết rồi.',
    freeze: 'Cho nước vào ngăn đá thì thành gì?', freezeWhy: 'Trong ngăn đá rất lạnh. Nước lạnh quá thì cứng lại.', freezeA: 'Nước đông lại thành đá.', sun: 'Để đá lạnh ngoài nắng thì thành gì?', sunA: 'Đá lạnh chảy ra thành nước.', sunWhy: 'Ngoài nắng rất nóng. Đá lạnh gặp nóng thì mềm ra.',
    table: 'Đây là bảng ghi chép của mình.', askKt: 'Con đọc bảng. Món nào không tan?', askTan: 'Con đọc bảng. Món nào tan?', row: 'Con tìm hình, rồi nhìn sang dấu tích cùng hàng.', bug: 'Có một dòng ghi sai. Con tìm dòng đó nhé.', right: 'Dòng này ghi đúng rồi.', bugA: 'Đúng là dòng này ghi sai. Mình sửa lại nhé.',
    salt: 'Nước muối phơi nắng nhiều ngày, nước bay đi. Còn lại gì?', saltWhy: 'Muối tan ra nhưng vẫn ở trong nước.', saltA: 'Nước bay đi, muối ở lại. Người ta làm muối biển như thế.', fast: 'Muốn đường tan nhanh hơn, con làm gì?', fastWhy: 'Nước xoay tròn thì đường tan nhanh.', fastA: 'Khuấy lên thì đường tan nhanh hơn.',
    end: 'Con ghi chép như nhà khoa học! Khi làm thật, con làm cùng bố mẹ nhé.',
  };
  const day = k => `Đây là ${M[k].t}.`, res = k => `${M[k].t[0].toUpperCase() + M[k].t.slice(1)} ${M[k].tan ? 'tan' : 'không tan'} trong nước.`, look = k => (M[k].tan ? P.tan : M[k].noi ? P.oil : P.kt);
  const CSS = X.CSS + `
.TN-lab{display:flex;align-items:center;gap:34px}
.TN-lab .g{width:330px;height:360px}.TN-lab .g svg{width:100%;height:100%}
.TN-st{animation:TN-st .35s 5 linear}@keyframes TN-st{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
.TN-sp{width:130px;height:150px;border-radius:30px;border:6px solid ${K};background:#ffe9a8;box-shadow:0 8px 0 ${K};padding:6px}.TN-sp svg{width:100%;height:100%}
.TN-rec{display:flex;flex-direction:column;gap:20px}
.TN-rec button{width:250px;height:150px;border-radius:30px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};font-size:33px;font-weight:900;color:${K};display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px}
.TN-rec button svg{width:84px;height:100px}.TN-rec button.on{background:#c9f7b0}
.TN-tb{display:grid;gap:12px;width:610px}
.TN-r{height:92px;border-radius:24px;border:5px solid ${K};background:#fffaf0;display:grid;grid-template-columns:190px 1fr 1fr;align-items:center;font-size:32px;font-weight:900;color:${K};padding:0;text-align:center}
.TN-r .p{width:84px;height:84px;margin:auto}.TN-r .p svg{width:100%;height:100%}
.TN-r.h{height:58px;background:#cdeaff;font-size:30px}.TN-r i{font-style:normal;font-size:48px}
.q_thinghiem3 .Q-item{min-width:210px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d5f1ea"/><path d="M0 0H1280V84H0Z" fill="#8fd3c4"/><path d="M0 84H1280" stroke="${K}" stroke-width="5"/><g opacity=".6"><path d="M40 300H220" stroke="${K}" stroke-width="8"/>${[['#ff9fc8', 70], ['#ffd23f', 128], ['#9a63e0', 186]].map(([f, x]) => `<path d="M${x - 9} 230v22l-16 44h50l-16-44v-22z" fill="${f}" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M1096 520H1250" stroke="${K}" stroke-width="8"/><circle cx="1140" cy="490" r="26" fill="#7fd3ff" stroke="${K}" stroke-width="4"/><path d="M1200 440h26v76h-26z" fill="#a8e6a1" stroke="${K}" stroke-width="4"/></g><path d="M0 660H1280V800H0Z" fill="#e6b27a"/><path d="M0 660H1280" stroke="${K}" stroke-width="5"/></svg>`;
  const YES = pic(glass('muoi', 1)), NO = pic(glass('cat', 1));
  const rowHtml = (k, tan) => `<span class="p">${pic(bowl(k))}</span><i>${tan ? '✔️' : ''}</i><i>${tan ? '' : '✔️'}</i>`, HEAD = '<div class="TN-r h"><span>🔬</span><span>Tan</span><span>Không tan</span></div>';

  function rounds(c, lv) {
    // thả, khuấy, quan sát, ghi vào bảng
    const lab = k => () => {
      const m = M[k]; let done = false, rec = null, g, sp, B;
      const show = () => { g.innerHTML = pic(glass(k, done ? 1 : 0)); B.forEach((b, i) => b.classList.toggle('on', rec === (i === 0))); };
      const stir = async () => { g.classList.remove('TN-st'); void g.offsetWidth; g.classList.add('TN-st'); await c.nap(900); done = true; show(); };
      return c.make({
        key: 'tan-' + k, label: `${m.t}: tan hay không tan`, skill: 'kh.tan',
        build(host, api) {
          const box = G.el('div', 'TN-lab'); g = G.el('div', 'g'); sp = G.el('button', 'TN-sp', pic(SPOON)); sp.setAttribute('aria-label', 'Khuấy');
          const r = G.el('div', 'TN-rec'); B = [G.el('button', '', YES + 'Tan'), G.el('button', '', NO + 'Không<br>tan')]; r.append(...B); box.append(sp, g, r); host.append(box);
          api.on(sp, async () => { if (done) return; await stir(); G.say(P.log); });
          B.forEach((b, i) => api.on(b, () => { if (!done) { c.retrigger(sp, 'bad'); G.say(P.first); return; } rec = i === 0; show(); })); show();
        },
        ready: () => rec !== null, check: () => rec === !!m.tan || 'sai', reset() { rec = null; show(); }, wrong() { done = true; rec = !m.tan; show(); },
        async solve(fast) { if (!done && !fast) await stir(); done = true; rec = !!m.tan; show(); },
        ask: () => c.say([day(k), P.stir]), explain: () => c.lit(g, look(k)), brief: () => c.lit(g, look(k)), after: () => c.say(res(k)),
      });
    };
    const nang = n => () => c.sort({
      key: 'nang', label: 'Món nào chảy ra khi nóng', skill: 'kh.tan',
      bins: [{ id: 1, html: `<span class="K3-p">${pic(PUD)}</span>Chảy ra` }, { id: 0, html: `<span class="K3-p">${pic('🧱')}</span>Vẫn cứng` }],
      items: [...any(HEAT.filter(h => h[3]), n), ...any(HEAT.filter(h => !h[3]), 2)].map(h => ({ id: h[0], bin: h[3], html: card(h[1], h[2]) })),
      ask: () => c.say(P.heat), explain: (it, b, api) => c.lit(api.el, HS[it.id]),
    });
    const tan3 = () => {
      const IT = [[ICE, P.isIce], [HALF, P.isHalf], [PUD, P.isPud]];
      return c.order({ key: 'da-chay', label: 'Xếp tranh đá lạnh chảy ra', skill: 'kh.tan', slots: ['1', '2', '3'], slotSize: [210, 200], items: IT.map(([a, s], pos) => ({ s, pos, cls: 'pic', html: card(a) })), ask: () => c.say(P.melt), explain: o => c.say([o.s, P.meltWhy]), brief: () => c.say(P.meltWhy), after: () => c.say(P.sunA) });
    };
    const mot = (key, label, scene, opts, ask, why, ans) => () => c.choice({ key, label, skill: 'kh.tan', scene: G.el('div', 'K3-panel', scene.map(s => `<span class="K3-p" style="width:210px;height:210px">${pic(s)}</span>`).join('')), options: opts.map((o, i) => ({ ok: !i, cls: 'pic', html: card(...o) })), ask: () => c.say(ask), explain: () => c.say(why), brief: () => c.say(ans), after: () => c.say(ans) });
    const nuocDa = mot('dong', 'Nước trong ngăn đá', [PUD, FRIDGE], [[ICE, 'Cục đá'], [PUD, 'Vẫn là nước'], ['🧱', 'Viên gạch']], P.freeze, P.freezeWhy, P.freezeA);
    const daNang = mot('chay', 'Đá lạnh ngoài nắng', [ICE, SUN], [[PUD, 'Nước'], [ICE, 'Vẫn là đá'], ['🧱', 'Viên gạch']], P.sun, P.sunWhy, P.sunA);
    const muoiBien = mot('muoi-bien', 'Nước muối phơi nắng còn lại gì', [glass('muoi', 1), SUN], [[bowl('muoi'), 'Muối'], [bowl('cat'), 'Cát'], [bowl('dau'), 'Hạt đậu']], P.salt, P.saltWhy, P.saltA);
    const nhanh = mot('nhanh', 'Làm đường tan nhanh hơn', [glass('duong', 0)], [[SPOON, 'Khuấy'], ['🪑', 'Để yên'], [ICE, 'Thêm đá']], P.fast, P.fastWhy, P.fastA);
    // đọc bảng
    const bang = tan => () => {
      const good = any(IDS.filter(k => !!M[k].tan === tan), 1), rest = any(IDS.filter(k => !!M[k].tan !== tan), 2), ks = G.shuffle([...good, ...rest]);
      const box = G.el('div', 'TN-tb', HEAD + ks.map(k => `<div class="TN-r" data-k="${k}">${rowHtml(k, M[k].tan)}</div>`).join(''));
      return c.choice({
        key: 'doc-bang-' + (tan ? 'tan' : 'khong'), label: `Đọc bảng: món nào ${tan ? '' : 'không '}tan`, skill: 'kh.ghichep', scene: box, options: ks.map(k => ({ k, ok: k === good[0], cls: 'pic', html: card(bowl(k), M[k].t) })),
        ask: () => c.say([P.table, tan ? P.askTan : P.askKt]), explain: async o => { await c.say(P.row); await c.lit(box.querySelector(`[data-k="${o.k}"]`), res(o.k)); }, after: () => c.lit(box.querySelector(`[data-k="${good[0]}"]`), res(good[0])),
      });
    };
    const loi = () => {
      const ks = any(IDS, 4), bad = ks[0], box = G.el('div', 'TN-tb', HEAD), T = G.shuffle(ks).map(k => ({ k, ok: k === bad, el: G.el('button', 'TN-r', rowHtml(k, !!M[k].tan !== (k === bad))) })); T.forEach(t => box.append(t.el));
      return c.tap({ key: 'dong-sai', label: 'Tìm dòng ghi sai trong bảng', skill: 'kh.ghichep', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)), ask: () => c.say(P.bug), explain: t => c.lit(t.el, [P.right, res(t.k)]), after: async () => { await c.say(P.bugA); T.find(t => t.ok).el.innerHTML = rowHtml(bad, M[bad].tan); G.sfx('pop'); await c.say(res(bad)); } });
    };
    const t = any(IDS.filter(k => M[k].tan), 2), n = any(IDS.filter(k => !M[k].tan), 2);
    if (lv === 1) return [lab('muoi'), lab(any(['cat', 'soi'], 1)[0]), tan3, daNang, lab('mau')];
    if (lv === 2) return [lab(t[0]), lab(n[0]), nang(2), nuocDa, lab(n[1]), bang(Math.random() < .5)];
    return [bang(false), lab(any(['mat', 'dauan'], 1)[0]), nhanh, loi, nang(3), muoiBien];
  }

  G.Q.add({
    id: 'thinghiem', fresh: true, area: 'kh', skill: 'kh.tan', trains: ['kh.vatlieu', 'kh.ghichep'],
    title: 'Phòng Thí Nghiệm Tan Chảy', icon: '🧪', who: '👩‍🔬',
    story: h => `${h} ơi, cô cần một bạn giỏi quan sát. Giúp cô với!`,
    goals: ['Mình khuấy, nhìn, rồi ghi vào bảng nhé.', 'Mình thử nhiều món hơn và đọc bảng nhé.', 'Thử thách khó đây! Mình tìm chỗ ghi sai trong bảng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(HS), ...IDS.flatMap(k => [day(k), res(k)])],
  });
})();


// ===== Nhiệm vụ "Bưu Tá Đọc Thư" (thu) — bé tự ĐỌC chữ trên thư rồi giao thư, làm theo thư, vá thư rách, tìm chữ viết sai =====
// Đề không đọc hộ chữ trên thư (đọc hộ là lộ đáp án). Sai lần 1: chỉ vào chữ cần nhìn. Sai lần 2: đọc cả thư cho bé nghe.
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const cap = s => s[0].toUpperCase() + s.slice(1), up = s => s.toLocaleUpperCase('vi'), one = a => G.shuffle([...a])[0], pick = (a, n) => G.shuffle([...a]).slice(0, n);

  // ---------- kho chữ
  const AN = {   // tiếng: [hình, âm đầu, cách đọc âm đầu]
    'cá': ['🐟', 'c', 'cờ'], 'gà': ['🐔', 'g', 'gờ'], 'bò': ['🐮', 'b', 'bờ'], 'dê': ['🐐', 'd', 'dờ'], 'hổ': ['🐯', 'h', 'hờ'], 'thỏ': ['🐰', 'th', 'thờ'], 'chó': ['🐶', 'ch', 'chờ'], 'mèo': ['🐱', 'm', 'mờ'],
  };
  const SETS = [['cá', 'bò', 'mèo'], ['gà', 'mèo', 'thỏ'], ['dê', 'chó', 'mèo'], ['hổ', 'cá', 'bò'], ['bò', 'thỏ', 'gà'], ['chó', 'gà', 'bò'], ['cá', 'dê', 'hổ']];   // khác âm đầu, không để b cạnh d, h cạnh th/ch
  // biệt danh của thú, không phải tên người (tránh trùng bạn thật); chữ đầu có dạng hoa và thường khác hẳn nhau
  const PET = { Miu: '🐱', 'Gâu': '🐶', Be: '🐐', 'Nâu': '🐻', 'Hí': '🐴' }, NAMES = Object.keys(PET), THINGS = { 'thư': '💌', 'quà': '🎁', 'hoa': '🌷' };
  const WHERE = ['ở trên bàn', 'ở dưới bàn', 'ở trong hộp'], HAT = { 'đỏ': '#ef3b3b', 'vàng': '#ffd21f', 'tím': '#9a5cf0' }, NOHAT = 'không đội mũ';
  const hatOf = m => m ? 'đội mũ ' + m : NOHAT, no = p => 'không ' + p;
  const FACT = {   // điều viết trong thư về ngôi nhà
    'có cây': h => h.tree, 'không có cây': h => !h.tree, 'có cờ': h => h.flag, 'không có cờ': h => !h.flag,
    'có cửa đỏ': h => h.door === 'đỏ', 'có cửa vàng': h => h.door === 'vàng', 'có cửa tím': h => h.door === 'tím', 'không có cửa đỏ': h => h.door !== 'đỏ',
  };
  const RID = [
    { a: 'cá', t: ['Tôi ở dưới nước.', 'Tôi không có chân.'], x: [['🦆', 'Vịt có hai chân.', 1], ['🐱', 'Mèo không ở dưới nước.', 0]] },
    { a: 'bướm', e: '🦋', t: ['Tôi có cánh.', 'Tôi không có mỏ.'], x: [['🐔', 'Gà có mỏ.', 1], ['🐶', 'Chó không có cánh.', 0]] },
    { a: 'chó', e: '🐕', t: ['Tôi có bốn chân.', 'Tôi không có sừng.'], x: [['🐐', 'Dê có sừng.', 1], ['🐓', 'Gà chỉ có hai chân.', 0]] },
    { a: 'gà', e: '🐓', t: ['Tôi có hai chân.', 'Tôi không biết bơi.'], x: [['🦆', 'Vịt bơi rất giỏi.', 1], ['🐈', 'Mèo có bốn chân.', 0]] },
  ];
  const P = {
    door: 'Phong bì viết tên một con vật. Con đọc, rồi chọn đúng nhà nhé.', slow: 'Con đọc từng tiếng, thật chậm nhé.', chose: 'Con chọn nhà của', but: 'Con nhìn chữ màu hồng trên thư nhé.', is: 'Trên thư viết là',
    sort: 'Con đọc từng lá thư, rồi bỏ vào đúng hòm thư nhé.', box: 'Hòm thư này của', same: 'Chữ hoa hay chữ thường thì đọc vẫn giống nhau.',
    name: 'Tên trên thư viết toàn chữ hoa. Con tìm nhà có tên giống vậy nhé.', sign: 'Bảng tên con chọn là',
    cap: 'Đây là tên riêng của một bạn thú. Con chạm vào chữ cần viết hoa nhé.', first: 'Chữ đầu của tên riêng phải viết hoa.', only: 'Chỉ chữ đầu viết hoa thôi.', nameIs: 'Tên này là',
    pic: 'Con đọc thư, rồi chọn hình đúng với thư nhé.', this: 'Trong hình con chọn,', lit: 'Con đọc lại chỗ đang sáng nhé.',
    put: 'Con đọc thư, rồi đưa bạn thú vào đúng chỗ trong thư nhé.', put2: 'Có hai câu. Con đọc cả hai, rồi đưa hai bạn vào đúng chỗ nhé.', alone: 'Mỗi chỗ chỉ có một bạn thôi.', did: 'Con đã đặt', not: 'Con chưa đặt bạn này vào phòng.',
    str: 'Con đọc thư, rồi chạm vào tất cả các nhà đúng với thư nhé.', str1: 'Thư có hai câu. Con tìm một nhà đúng cả hai câu nhé.', house: 'Nhà con chọn', more: 'Vẫn còn nhà nữa, con tìm tiếp nhé.',
    torn: 'Thư bị rách rồi! Con nhìn hình, rồi xếp các tiếng thành câu nhé.', start: 'Tiếng đầu câu có chữ hoa.', dot: 'Tiếng có dấu chấm đứng cuối câu.', next: 'Con đọc lại từ đầu, xem tiếng nào đi tiếp nhé.', you: 'Con chọn tiếng',
    caps: 'Thư quên viết hoa rồi! Con chạm vào tiếng cần viết hoa nhé. Có hai tiếng.', isName: 'Đây là tên riêng. Tên riêng phải viết hoa.', capStart: 'Tiếng đầu câu phải viết hoa.', low: 'Tiếng này không phải tên riêng, cũng không ở đầu câu.',
    who: 'Bạn nào gửi lá thư này? Con đọc cả hai câu nhé.', from: 'Người gửi thư là',
    bad: 'Trong thư có một tiếng viết sai so với hình. Con tìm và chạm vào nhé.', fine: 'Tiếng này đúng với hình rồi.', fix: 'Mình sửa lại cho đúng nhé.',
    end: 'Thư đã tới tay mọi nhà! Con đọc thư giỏi quá!',
  };
  const onset = w => `Chữ đầu của tiếng này đọc là ${AN[w][2]}.`;

  // ---------- hình vẽ
  const emo = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const hut = (col, inner) => `<rect x="14" y="42" width="72" height="54" rx="4" fill="#fff3d6" ${S}/><path d="M4 46L50 6l46 40z" fill="${col}" ${S}/>${inner}`;
  const homeOf = (w, col) => hut(col, `<circle cx="50" cy="69" r="24" fill="#bfe8ff" ${S}/>${emo(AN[w][0], 50, 83, 38)}`);
  const signOf = (nm, col) => hut(col, `<rect x="19" y="52" width="62" height="36" rx="6" fill="#fff" ${S}/><text x="50" y="80" text-anchor="middle" font-size="31" font-weight="900" fill="${K}">${nm}</text>`);
  const ROOF = ['#ff7a7a', '#5cb8ff', '#8bd34f'];
  const table = `<path d="M14 48v46M86 48v46" ${S} stroke-width="9"/><rect x="4" y="42" width="92" height="11" rx="4" fill="#d98f52" ${S}/>`;
  const place = (w, p) => { const e = AN[w][0]; return p === WHERE[2]
    ? `<path d="M12 46l14-14h48l14 14z" fill="#a86a38" ${S}/>${emo(e, 50, 54, 46)}<rect x="12" y="46" width="76" height="46" rx="4" fill="#e6b06b" ${S}/><path d="M42 46h16v16H42z" fill="#fff1c9"/>`
    : table + (p === WHERE[0] ? emo(e, 50, 39, 40) : emo(e, 50, 92, 40)); };
  const hatAt = (x, y, k, m) => m ? `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-20 0Q-20-28 0-28T20 0z" fill="${HAT[m]}" ${S}/><path d="M-28 1H28" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M-28 1H28" stroke="${HAT[m]}" stroke-width="5" stroke-linecap="round"/><circle cy="-30" r="5" fill="#fff" ${S}/></g>` : '';
  const hatted = (w, m) => emo(AN[w][0], 50, 94, 66) + hatAt(50, 41, 1, m);
  const duo = (a, m, b, n) => `${emo(AN[a][0], 26, 86, 46)}${hatAt(26, 48, .72, m)}${emo(AN[b][0], 76, 86, 46)}${hatAt(76, 48, .72, n)}`;
  const house = h => `<svg viewBox="0 0 120 110"><path d="M0 104h120" stroke="#5aa845" stroke-width="10" stroke-linecap="round"/>${h.flag ? `<path d="M46 26V2" ${S}/><path d="M46 2l25 7-25 8z" fill="#ff5a5a" ${S}/>` : ''}<rect x="14" y="50" width="64" height="52" fill="#fff3d6" ${S}/><path d="M5 53L46 20l41 33z" fill="#6f9fd8" ${S}/><rect x="42" y="62" width="27" height="40" rx="3" fill="${HAT[h.door]}" ${S}/><circle cx="62" cy="83" r="2.5" fill="${K}"/><rect x="21" y="64" width="15" height="15" fill="#bfe8ff" ${S}/>${h.tree ? `<rect x="96" y="74" width="8" height="28" fill="#a9643a" ${S}/><circle cx="100" cy="58" r="18" fill="#58c43a" ${S}/>` : ''}</svg>`;

  // lá thư: lines = [[tiếng, tiếng…], …]; mỗi tiếng là một .THU-w
  const letter = (lines, cls = '') => { const e = G.el('div', 'THU-l ' + cls, `<i class="THU-st">${pic('<path d="M8 8h84v84H8z" fill="#ffd9e6" stroke="#e8457a" stroke-width="6" stroke-dasharray="9 6"/>' + emo('🌻', 50, 70, 54))}</i>` + lines.map(l => `<p>${l.map(w => `<span class="THU-w">${w}</span>`).join(' ')}</p>`).join('')); e._w = [...e.querySelectorAll('.THU-w')]; e._p = [...e.querySelectorAll('p')]; return e; };
  const words = (w, p) => (cap(w) + ' ' + p + '.').split(' ');

  const CSS = `
.q_thu3 .K3-card.pic{width:236px;height:232px}
.q_thu3 .K3-card.pic .K3-p{width:190px;height:190px}
.q_thu3 .K3-card.pic.told .K3-p{width:148px;height:148px}
.q_thu3 .K3-card.pic.told::after{content:attr(data-w);font-size:44px;line-height:48px}
.q_thu3 .K3-cards.wide .K3-card{min-width:150px;height:126px;font-size:52px;background:#fffdf4;border-radius:12px 26px 10px 30px}
.q_thu3 .K3-slot i{font-size:46px;font-weight:900}
.q_thu3 .Q-item{min-width:260px;height:172px;font-size:84px;border-radius:16px;background:linear-gradient(162deg,#fff 49.4%,#e8dcc4 49.6%,#fffaf0 51%)}
.THU-l{position:relative;flex-shrink:0;box-sizing:border-box;background:#fffdf4;border:6px solid ${K};border-radius:18px;padding:16px 108px 16px 34px;box-shadow:0 9px 0 ${K},inset 0 0 0 9px #fffdf4,inset 0 0 0 14px #ff9db8;display:flex;flex-direction:column;justify-content:center;min-height:112px;transition:transform .5s,opacity .5s}
.THU-l p{margin:0;font-size:52px;line-height:70px;font-weight:900;white-space:nowrap;text-align:center;border-radius:14px}
.THU-l.big{min-width:500px;min-height:250px;padding:44px 104px 26px 40px}
.THU-l.big p{font-size:56px;line-height:84px}
.THU-l.word p{font-size:124px;line-height:150px;letter-spacing:4px}
.K3-scene>.THU-l.big,.q_thu3 .K3-slots,.K3-scene>.THU-photo{margin-right:104px}
.q_thu3 .Q-bin .K3-p{width:158px;height:158px}
.THU-l .on{color:#e02f6e}
.THU-st{position:absolute;right:22px;top:20px;width:74px;height:74px}
.THU-st svg{width:100%;height:100%}
.THU-w{display:inline-block;padding:0 7px;border-radius:14px;transition:background .3s}
.K3-root .THU-l .THU-w.Q-lit{transform:none}
.THU-col{display:flex;flex-direction:column;align-items:center;gap:22px;margin-right:84px}
.THU-key{min-width:150px;height:168px;padding:0 18px;font:900 110px "Nunito","Baloo 2",Arial;color:${K};background:#fff;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 ${K}}
.THU-keys{display:flex;gap:16px;align-items:center}
.THU-keys.s .THU-key{font-size:56px;height:116px;min-width:120px}
.THU-key.up{background:#fff1a8;color:#e02f6e}
.THU-room{position:relative;width:560px;height:318px;border:6px solid ${K};border-radius:26px;background:linear-gradient(#cfe9ff 78%,#e9bd86 78%);overflow:visible}
.THU-room>svg{position:absolute;inset:0;width:100%;height:100%}
.THU-z{position:absolute;width:132px;height:112px;border:5px dashed #8d80ab;border-radius:22px;background:rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center}
.THU-z.over{background:#fff1a8}
.THU-tray{width:122px;min-height:300px;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;background:#fffaf0;border:6px solid ${K};border-radius:26px}
.THU-a{width:92px;height:92px;font-size:72px;line-height:92px;padding:0;border:0;background:none}
.THU-map{display:grid;grid-template-columns:repeat(3,206px);gap:14px 18px}
.THU-h{width:206px;height:192px;padding:6px;border:5px solid ${K};border-radius:26px;background:#dff4ff}
.THU-h svg{width:100%;height:100%}
.THU-photo{width:250px;height:250px;padding:12px;box-sizing:border-box;background:#fff;border:6px solid ${K};border-radius:20px;box-shadow:0 8px 0 ${K};transform:rotate(-2deg)}
.THU-photo svg{width:100%;height:100%}
.THU-tap{display:flex;gap:12px;background:#fffdf4;border:6px solid ${K};border-radius:20px;padding:20px 24px;box-shadow:0 9px 0 ${K}}
.THU-tap button{min-width:112px;height:112px;padding:0 14px;font:900 56px "Nunito","Baloo 2",Arial;color:${K};background:#fff;border:4px solid #b9aed0;border-radius:22px}
`;
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><circle r="30"/><circle cx="36" cy="-12" r="36"/><circle cx="76" r="28"/><rect x="-6" y="0" width="88" height="29" rx="14"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="thuSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6ff"/><stop offset="1" stop-color="#fff2cf"/></linearGradient></defs><rect width="1280" height="800" fill="url(#thuSky)"/>${cloud(150, 190, 1)}${cloud(1090, 370, .9)}${cloud(560, 60, .7)}<path d="M0 560q200-120 420-40t430-30 430 20v290H0z" fill="#a8dd7a"/><path d="M0 660q320-80 640-20t640-20v180H0z" fill="#7cc95a"/><path d="M0 760q400-70 1280-20v60H0z" fill="#e9cfa0"/>
<g transform="translate(1120 560)"><rect x="42" y="90" width="16" height="110" fill="#8a5a3b" ${S}/><path d="M0 96V46Q0 8 38 8h50q34 0 34 38v50z" fill="#ff5f6d" ${S}/><path d="M0 96V46Q0 14 32 14t32 32v50z" fill="#d93d50" ${S}/><path d="M16 52h32" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M98 40V-14h26v18H98" fill="#ffd23f" ${S}/></g>${emo('🐧', 1200, 788, 92)}</svg>`;

  function rounds(c, lv) {
    const col = (...k) => { const e = G.el('div', 'THU-col'); e.append(...k); return e; };
    const ask = (l, ...t) => async replay => { await c.say(replay ? [t[0], P.slow] : t); };
    // thư bay vào thẻ đúng
    const fly = async (l, el) => { const a = l.getBoundingClientRect(), b = el.getBoundingClientRect(); l.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.12)`; l.style.opacity = '.2'; G.sfx('pop'); await c.nap(520); };
    const pink = w => `<span class="on">${w.slice(0, AN[w.toLowerCase()][1].length)}</span>${w.slice(AN[w.toLowerCase()][1].length)}`;

    // --- mức 1: đọc một tiếng, chọn nhà
    const doorQ = (set, n) => () => {
      const w = set[0], l = letter([[pink(w)]], 'big word'), roof = G.shuffle(ROOF);
      return c.choice({
        key: 'nha-' + w.normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '-' + n, label: `Đọc "${w}", giao đúng nhà`, scene: l,
        options: set.slice(0, n).map((x, i) => ({ x, ok: x === w, cls: 'pic', html: card(homeOf(x, roof[i])) })),
        ask: ask(l, P.door),
        explain: async (o, el) => { el.dataset.w = o.x; el.classList.add('told'); await c.say([P.chose, o.x, onset(o.x)]); await c.lit(l._w, [P.but, onset(w)]); el.classList.remove('told'); },
        brief: () => c.lit(l._w, [P.is, w]),
        after: async el => { await c.lit(l._w, w); await fly(l, el); },
      });
    };
    const sortQ = set => () => c.sort({
      key: 'hoa-thuong', label: 'Đọc chữ hoa, chữ thường, bỏ đúng hòm thư', skill: 'tv.hoa',
      bins: set.slice(0, 2).map((w, i) => ({ id: w, html: `<span class="K3-p">${pic(homeOf(w, ROOF[i]))}</span>` })),
      items: set.slice(0, 2).flatMap(w => [w, up(w)].map(t => ({ bin: w, html: `<span>${t}</span>` }))),
      ask: () => c.say(P.sort),
      explain: async (it, bin, api) => { await c.say([P.box, bin.id]); await c.lit(api.el, onset(it.bin)); },
      brief: (it, bin, api) => c.lit(api.el, [P.is, it.bin]),
      placed: it => c.say(it.bin), after: () => c.say(P.same),
    });
    const nameQ = () => {
      const [n, a, b] = one([['Miu', 'Be', 'Hí'], ['Be', 'Miu', 'Gâu'], ['Hí', 'Gâu', 'Miu'], ['Gâu', 'Hí', 'Be'], ['Nâu', 'Be', 'Miu']]), l = letter([[up(n)]], 'big word'), roof = G.shuffle(ROOF);
      return c.choice({
        key: 'ten-' + NAMES.indexOf(n), label: `Tên ${up(n)} là ${n}`, skill: 'tv.hoa', scene: l,
        options: [n, a, b].map((x, i) => ({ x, ok: x === n, cls: 'pic', html: card(signOf(x, roof[i])) })),
        ask: ask(l, P.name),
        explain: async o => { await c.say([P.sign, o.x, P.same]); l._w[0].innerHTML = `<span class="on">${up(n)[0]}</span>${up(n).slice(1)}`; await c.lit(l._w, P.but); },
        brief: () => c.lit(l._w, [P.is, n]),
        after: async el => { await c.say([n, P.same]); await fly(l, el); },
      });
    };
    // sửa chữ hoa: toks = các chữ (mức 1) hoặc các tiếng (mức 2); need = vị trí phải viết hoa
    const capQ = ({ key, label, toks, need, small, top, askT, why, read }) => () => {
      let keys, on;
      const show = i => { keys[i].textContent = on[i] ? cap(toks[i]) : toks[i]; keys[i].classList.toggle('up', on[i]); };
      const set = f => { on = toks.map((_, i) => f(i)); toks.forEach((_, i) => show(i)); };
      return c.make({
        key, label, skill: 'tv.hoa',
        build(host, api) {
          const box = G.el('div', 'THU-l big' + (small ? '' : ' word')), row = G.el('div', 'THU-keys' + (small ? ' s' : '')); box.style.paddingRight = small ? '34px' : ''; if (small) box.style.paddingLeft = '34px';
          keys = toks.map((t, i) => { const b = G.el('button', 'THU-key'); row.appendChild(b); return api.on(b, () => { on[i] = !on[i]; show(i); }); });
          box.append(row); host.append(col(top, box)); set(() => false);
        },
        ready: () => on.some(Boolean),
        check: () => { const i = toks.findIndex((_, i) => on[i] !== need.includes(i)); return i < 0 || { i }; },
        reset: () => set(() => false), wrong: () => set(i => i === 1),
        solve: async fast => { set(() => false); for (const i of need) { on[i] = true; show(i); if (!fast) { G.sfx('pop'); await c.nap(600); } } },
        ask: () => c.say(askT), explain: r => c.lit(keys[r.i], why(r.i, on[r.i])), after: () => c.lit(keys, read),
      });
    };
    const capName = () => { const n = one(NAMES); return capQ({ key: 'viethoa-' + NAMES.indexOf(n), label: `Viết hoa tên ${n}`, toks: [...n.toLowerCase()], need: [0], top: G.el('div', 'Q-who', PET[n]), askT: P.cap, why: i => i ? P.only : P.first, read: [P.nameIs, n] })(); };
    const capSent = () => { const n = one(NAMES), t = one(Object.keys(THINGS)); return capQ({ key: 'viethoa-cau', label: `Viết hoa: ${cap(t)} của bạn ${n}`, toks: [t, 'của', 'bạn', n.toLowerCase()], need: [0, 3], small: 1, top: G.el('div', 'Q-who', THINGS[t]), askT: P.caps, why: (i, on) => on ? P.low : i ? P.isName : P.capStart, read: [t + ' của bạn', n] })(); };

    // --- câu và hình
    const sent = kind => { const [w, x] = pick(kind === 'hat' ? ['mèo', 'chó', 'bò'] : ['mèo', 'chó', 'gà'], 2), [p, q] = kind === 'hat' ? pick(Object.keys(HAT), 2) : pick(kind === 'pos2' ? WHERE.slice(0, 2) : WHERE, 2), T = kind === 'hat' ? hatOf : s => s, D = kind === 'hat' ? hatted : place;
      return { w, x, p, q, T, D, txt: words(w, T(p)), voice: [w, T(p)], art: D(w, p) }; };
    const picQ = kind => () => {
      const s = sent(kind), l = letter([s.txt], 'big');
      return c.choice({
        key: 'cau-' + (kind === 'hat' ? 'mu' : 'cho'), label: `Đọc: ${s.txt.join(' ')}`, scene: l,
        options: [[s.w, s.p], [s.w, s.q], [s.x, s.p]].map(([a, b], i) => ({ a, b, i, ok: !i, cls: 'pic', html: card(s.D(a, b)) })),
        ask: ask(l, P.pic),
        explain: async o => { await c.say([P.this, o.a, s.T(o.b)]); await c.lit(o.i === 2 ? l._w[0] : l._w.slice(kind === 'hat' ? 3 : 1), P.lit); },
        brief: () => c.lit(l._w, [P.is, ...s.voice]),
        after: async el => { await c.lit(l._w, s.voice); await fly(l, el); },
      });
    };
    // hai câu, có "không": Mèo đội mũ đỏ. Chó không đội mũ.
    const duoQ = () => {
      const [a, b] = pick(['mèo', 'chó', 'bò'], 2), [m, n] = pick(Object.keys(HAT), 2), l = letter([words(a, hatOf(m)), words(b, NOHAT)], 'big');
      return c.choice({
        key: 'khong-mu', label: `Đọc: ${cap(a)} đội mũ ${m}. ${cap(b)} không đội mũ.`, scene: l,
        options: [{ ok: 1, v: [m, 0] }, { v: [m, n], bad: 1 }, { v: [0, m], bad: 0 }].map(o => ({ ...o, cls: 'pic', html: card(duo(a, o.v[0], b, o.v[1])) })),
        ask: ask(l, P.pic, P.slow),
        explain: async o => { await c.say([P.this, [a, b][o.bad], hatOf(o.v[o.bad])]); await c.lit(l._p[o.bad], P.lit); },
        brief: () => c.lit(l._w, [P.is, a, hatOf(m), b, NOHAT]),
        after: async el => { await c.lit(l._p[0], [a, hatOf(m)]); await c.lit(l._p[1], [b, NOHAT]); await fly(l, el); },
      });
    };
    // làm theo thư: đưa bạn thú vào phòng
    const putQ = two => () => {
      const who = pick(['mèo', 'chó', 'gà'], two ? 2 : 3), [a, b] = who, [p, bad, free] = G.shuffle([...WHERE]);
      const rows = two ? [words(a, p), words(b, no(bad))] : [words(a, p)], l = letter(rows);
      let tray, zones, els; const at = w => { const z = zones.indexOf(els[w].parentNode); return z < 0 ? null : WHERE[z]; }, home = () => who.forEach(w => tray.appendChild(els[w]));
      const go = (w, t) => { const old = t !== tray && t.querySelector('.THU-a'); if (old && old !== els[w]) tray.appendChild(old); t.appendChild(els[w]); };
      const put = (w, z) => go(w, zones[WHERE.indexOf(z)]);
      return c.make({
        key: two ? 'dat-hai-cau' : 'dat-mot-cau', label: `Làm theo thư: ${rows.map(r => r.join(' ')).join(' ')}`,
        build(host, api) {
          tray = G.el('div', 'THU-tray'); const room = G.el('div', 'THU-room', `<svg viewBox="0 0 560 318"><rect x="414" y="26" width="104" height="84" rx="8" fill="#fff" ${S}/><path d="M466 26v84M414 68h104" ${S}/><path d="M50 158v140M330 158v140" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M50 158v140M330 158v140" stroke="#d98f52" stroke-width="12" stroke-linecap="round"/><rect x="20" y="138" width="340" height="24" rx="8" fill="#d98f52" ${S}/><path d="M384 180l20-26h124l20 26z" fill="#a86a38" ${S}/><rect x="384" y="180" width="164" height="120" rx="6" fill="#e6b06b" ${S}/></svg>`);
          zones = [[124, 20], [124, 180], [394, 180]].map(([x, y]) => { const z = G.el('div', 'THU-z'); z.style.left = x + 'px'; z.style.top = y + 'px'; room.appendChild(z); return z; });
          els = {}; who.forEach(w => { const e = G.el('button', 'THU-a', AN[w][0]); els[w] = e; const ring = [tray, ...zones];
            api.drag(e, { targets: () => ring, drop: t => t && go(w, t), tap: () => { let i = ring.indexOf(e.parentNode); do i = (i + 1) % 4; while (i && ring[i].children.length); go(w, ring[i]); } }); });
          const row = G.el('div', 'THU-keys'); row.append(tray, room); host.append(col(l, row)); G.shuffle([...who]).forEach(w => tray.appendChild(els[w]));
        },
        ready: () => who.some(at),
        check: () => { if (at(a) !== p) return { i: 0, w: two || at(a) ? a : who.find(at) }; return !two || (at(b) && at(b) !== bad) || { i: 1, w: b }; },
        reset: home, wrong: () => { home(); if (two) { put(a, p); put(b, bad); } else put(b, p); },
        solve: async fast => { home(); put(a, p); if (!fast) { G.sfx('pop'); await c.lit(l._p[0], [a, p]); } if (two) { put(b, free); if (!fast) { G.sfx('pop'); await c.lit(l._p[1], [b, no(bad)]); } } },
        ask: ask(l, two ? P.put2 : P.put, ...(two ? [P.alone] : [])),
        explain: async r => { await c.lit(els[r.w], at(r.w) ? [P.did, r.w, at(r.w)] : P.not); await c.lit(r.i || r.w === a || two ? l._p[r.i] : l._w[0], P.lit); },
        brief: () => c.lit(l._w, [P.is, a, p, ...(two ? [b, no(bad)] : [])]),
        after: () => c.say(two ? [a, p, b, free] : [a, p]),
      });
    };
    // tìm nhà theo thư
    const mapQ = (facts, n) => () => {
      const all = G.shuffle([0, 1].flatMap(t => [0, 1].flatMap(f => Object.keys(HAT).map(door => ({ tree: !!t, flag: !!f, door }))))), hit = h => facts.filter(f => FACT[f](h)).length, F = facts.length;
      const near = facts.flatMap(f => all.filter(h => hit(h) === F - 1 && (F === 1 || FACT[f](h))).slice(0, F === 1 ? 6 : 2));
      const list = [...all.filter(h => hit(h) === F).slice(0, n), ...near, ...all.filter(h => !hit(h) && F > 1)].slice(0, 6);
      const l = letter(facts.map(f => words('nhà', f))), map = G.el('div', 'THU-map');
      const T = G.shuffle(list).map(h => { const el = G.el('button', 'THU-h', house(h)); map.appendChild(el); return { h, el, ok: hit(h) === F }; }), left = () => T.some(t => t.ok && !t.got);
      const is = (h, f) => /cửa/.test(f) ? 'có cửa ' + h.door : f.startsWith('không ') ? f.slice(6) : no(f);     // điều trái với thư ở nhà này
      return c.tap({
        key: 'pho-' + (F > 1 ? 'hai-cau' : /^không/.test(facts[0]) ? 'khong' : 'co'), label: 'Tìm nhà: ' + facts.map(f => `nhà ${f}`).join(', '), scene: col(l, map), targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => map.appendChild(t.el)),
        ask: ask(l, F > 1 ? P.str1 : P.str),
        explain: async t => { const i = facts.findIndex(f => !FACT[f](t.h)); await c.lit(t.el, [P.house, is(t.h, facts[i])]); await c.lit(l._p[i], P.lit); },
        brief: () => c.lit(l._w, [P.is, ...facts.flatMap(f => ['nhà', f])]),
        found: () => left() ? c.say(P.more) : c.nap(200),
        after: () => c.lit(l._w, facts.flatMap(f => ['nhà', f])),
      });
    };
    const photo = art => G.el('div', 'THU-photo', pic(art));
    // thư rách: xếp tiếng thành câu
    const tornQ = kind => () => {
      const s = sent(kind), ph = photo(s.art);
      return c.order({
        key: 'thu-rach', label: `Xếp câu: ${s.txt.join(' ')}`, scene: ph, slots: ['', '', '', ''], slotSize: [146, 116], items: s.txt.map((t, pos) => ({ t, html: t, pos })),
        ask: () => c.say(P.torn),
        explain: async (it, pos) => { await c.say([P.you, plain(it.t)]); await c.say(!pos ? P.start : it.pos === 3 ? P.dot : P.next); },
        brief: () => c.lit(ph, [P.is, ...s.voice]),
        after: api => c.lit(api.slots.map(e => e.querySelector('i')), s.voice),
      });
    };
    const plain = t => t.toLowerCase().replace('.', '');
    // tìm tiếng viết sai so với hình
    const badQ = kind => () => {
      const s = sent(kind), k = one([0, kind === 'hat' ? 3 : 2]), w = words(k ? s.w : s.x, s.T(k ? s.q : s.p)), box = G.el('div', 'THU-tap');
      const T = w.map((t, i) => { const el = G.el('button', '', t); box.appendChild(el); return { el, t, i, ok: i === k }; });
      return c.tap({
        key: 'tieng-sai-' + (k ? 'sau' : 'dau'), label: `Tìm tiếng sai: ${w.join(' ')}`, scene: col(photo(s.art), box), targets: T,
        ask: () => c.say(P.bad),
        explain: t => c.lit(t.el, [P.you, plain(t.t), P.fine]),
        brief: () => c.lit(T.map(t => t.el), [P.is, k ? s.w : s.x, s.T(k ? s.q : s.p)]),
        after: async () => { await c.say(P.fix); T[k].el.textContent = s.txt[k]; G.sfx('pop'); await c.lit(T.map(t => t.el), s.voice); },
      });
    };
    const ridQ = () => {
      const r = one(RID), l = letter(r.t.map(t => t.split(' ')), 'big');
      return c.choice({
        key: 'ai-gui-' + RID.indexOf(r), label: `${r.t.join(' ')} (${r.a})`, scene: l,
        options: [{ ok: 1, e: r.e || AN[r.a][0] }, ...r.x.map(([e, why, i]) => ({ e, why, i }))].map(o => ({ ...o, cls: 'pic', html: card(o.e) })),
        ask: ask(l, P.who),
        explain: async o => { await c.say(o.why); await c.lit(l._p[o.i], P.lit); },
        brief: () => c.lit(l._w, [P.is, ...r.t]),
        after: async () => { await c.lit(l._p[0], r.t[0]); await c.lit(l._p[1], r.t[1]); await c.say([P.from, r.a]); },
      });
    };
    // xáo để tiếng hỏi mỗi câu một khác
    const sets = G.shuffle([...SETS]), S1 = sets[0], S2 = sets.find(s => s[0] !== S1[0]) || sets[1], kinds = G.shuffle(['hat', 'pos2']);
    if (lv === 1) return [doorQ(S1, 2), sortQ(sets[2]), capName, doorQ(S2, 3), nameQ];
    if (lv === 2) return [picQ('pos'), putQ(false), mapQ([one(['có cây', 'có cờ', 'có cửa đỏ', 'có cửa vàng'])], 2), picQ('hat'), tornQ(one(kinds)), capSent];
    return [mapQ([one(['không có cây', 'không có cờ'])], 3), ridQ, putQ(true), badQ(one(kinds)), duoQ,
      mapQ(one([['có cây', 'không có cờ'], ['có cờ', 'không có cây'], ['có cửa đỏ', 'không có cây'], ['có cửa vàng', 'không có cờ'], ['có cây', 'không có cửa đỏ']]), 1)];
  }

  G.Q.add({
    id: 'thu', area: 'tv', skill: 'tv.cau', trains: ['tv.cau', 'tv.hoa'],
    title: 'Bưu Tá Đọc Thư', icon: '💌', who: '🐧',
    story: (h, s) => `${h} ơi, ${s} ơi! Túi thư đầy quá. Đọc thư và giao giúp mình với!`,
    goals: ['Mình đọc tên trên thư, rồi giao đúng nhà nhé.', 'Mình đọc cả câu trong thư, rồi làm theo nhé.', 'Thư khó đây! Con đọc kỹ chữ không nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...Object.keys(AN), ...Object.keys(AN).map(onset), 'bướm', 'nhà', ...NAMES, ...Object.keys(THINGS).map(t => t + ' của bạn'),
      ...WHERE, ...WHERE.map(no), ...Object.keys(HAT).map(hatOf), NOHAT, ...Object.keys(FACT), ...RID.flatMap(r => [...r.t, ...r.x.map(x => x[1])]), ...'ở trên dưới bàn đội mũ đỏ vàng tím'.split(' ')])],
  });
})();


// ===== Nhiệm vụ "Tiệm Đo Của Kiến" (thuocdo) — chọn dụng cụ đo có số; đặt vạch số không, đọc thước, đọc cân, rót nước tới vạch; thước đặt lệch, tìm lỗi =====
// Mọi vạch, số, đầu vật, kim và mặt nước đều tính từ cùng một độ dài ô (U hoặc H) nên luôn khớp nhau.
(function () {
  const K = '#2b2140', N = G.NUM, one = l => l[Math.floor(Math.random() * l.length)], any = (a, n) => G.shuffle([...a]).slice(0, n), seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const S = (w = 4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['toan.dungcu'] = 'Dụng cụ đo có số: thước, cân, ca, nhiệt kế, đồng hồ';

  // ---------- câu đọc
  const P = {
    tool: 'Mình dùng dụng cụ nào?', sort: 'Con đưa mỗi việc về đúng dụng cụ nhé.',
    place: 'Con kéo thước cho số không sát đầu vật.', edge: 'Đây mới là mép thước. Số không nằm ở vạch đầu tiên.', start: 'Số không chưa nằm sát đầu vật.', placed: 'Số không ở ngay đầu vật. Đặt thước đúng rồi!',
    long: 'Vật này dài mấy xăng-ti-mét?', short: 'Số này chưa tới cuối vật.', past: 'Số này nằm quá cuối vật rồi.', look: 'Con nhìn cuối vật chạm vào số mấy.', whyL: 'Con biết vì vật đi từ số không đến số này.',
    kg: 'Kim cân chỉ mấy ki-lô-gam?', kLow: 'Kim đã chạy qua số này rồi.', kHigh: 'Kim chưa chạy tới số này.', kLook: 'Con nhìn đầu nhọn của kim nhé.', whyK: 'Con biết vì đầu kim chỉ đúng vạch này.', mid: 'Có vạch không ghi số. Con đếm thêm từng vạch nhé.', whyM: 'Con biết vì mỗi vạch thêm một ki-lô-gam.',
    low: 'Mặt nước còn thấp hơn vạch đó.', high: 'Mặt nước cao hơn vạch đó rồi.', wLook: 'Mặt nước phải ngang bằng với vạch.', wOk: 'Mặt nước ngang đúng vạch rồi!',
    shift: 'Đầu vật không nằm ở số không đâu nhé.', endN: 'Đây là số ở cuối vật.', gaps: 'Mình đếm khoảng, không đếm vạch.', hop: 'Con nhìn mình đếm từng khoảng nhé.', whyG: 'Con biết vì mình đếm các khoảng từ đầu đến cuối.',
    bug: 'Ở đâu đặt thước sai?', fine: 'Chỗ này đúng. Số không ở ngay đầu vật.', bugA: 'Đầu vật chưa ở số không. Mình đẩy thước lại nhé.',
    more: 'Dây đỏ dài hơn dây xanh mấy xăng-ti-mét?', red: 'Đó là cả sợi dây đỏ.', blue: 'Đó là cả sợi dây xanh.', extra: 'Con chỉ đếm phần dây đỏ thừa ra.', whyD: 'Con biết vì phần thừa có từng này khoảng.',
    cutW: 'Con đếm khoảng từ đầu dây đến cái kéo.', cutOk: 'Cắt vừa khít! Kiến may được áo rồi!',
    end: 'Tiệm của kiến đo xong hết rồi! Con dùng dụng cụ đo giỏi lắm!',
  };
  const lenIs = n => `Vật dài ${N[n]} xăng-ti-mét.`, kgIs = n => `Nặng ${N[n]} ki-lô-gam.`, pourQ = n => `Con rót nước tới vạch số ${N[n]}.`, startAt = n => `Đầu vật nằm ở số ${N[n]}.`, moreIs = n => `Dài hơn ${N[n]} xăng-ti-mét.`, cutQ = n => `Con cắt dây dài ${N[n]} xăng-ti-mét.`;

  const emo = (e, s = 100) => `<svg viewBox="0 0 120 120"><text x="60" y="${60 + s * .36}" font-size="${s}" text-anchor="middle">${e}</text></svg>`, pc = s => `<span class="K3-p">${s}</span>`;
  const TOOL = {
    thuoc: { n: 'Thước', use: 'Thước đo dài ngắn.', need: 'Mình cần biết dài mấy.', a: `<svg viewBox="0 0 120 120"><rect x="6" y="34" width="108" height="52" rx="8" fill="#ffd23f" ${S(5)}/>${seq(0, 4).map(i => `<path d="M${20 + i * 20} 36v18" ${S()}/><text x="${20 + i * 20}" y="76" font-size="20" font-weight="900" text-anchor="middle" fill="${K}">${i}</text>`).join('')}</svg>` },
    can: { n: 'Cân', use: 'Cân đo nặng nhẹ.', need: 'Mình cần biết nặng mấy.', a: `<svg viewBox="0 0 120 120"><path d="M14 14H106L96 28H24zM52 28h16v12H52z" fill="#c9d3e6" ${S(5)}/><path d="M26 112L34 40H86L94 112z" fill="#ff8fa8" ${S(5)}/><circle cx="60" cy="74" r="26" fill="#fff" ${S(4)}/>${seq(0, 6).map(i => { const r = (-135 + i * 45) * Math.PI / 180; return `<path d="M${60 + 18 * Math.sin(r)} ${74 - 18 * Math.cos(r)}L${60 + 23 * Math.sin(r)} ${74 - 23 * Math.cos(r)}" ${S(3)}/>`; }).join('')}<path d="M60 74L70 60" stroke="#e2403a" stroke-width="5" stroke-linecap="round"/></svg>` },
    ca: { n: 'Ca có vạch', use: 'Ca có vạch đo nước nhiều hay ít.', need: 'Mình cần biết nhiều nước cỡ nào.', a: `<svg viewBox="0 0 120 120"><path d="M88 34q26 0 24 26t-24 24" fill="none" ${S(8)}/><path d="M16 60H88V100q0 12-12 12H28q-12 0-12-12z" fill="#4db8ff"/><path d="M16 12H88V100q0 12-12 12H28q-12 0-12-12z" fill="none" ${S(6)}/>${seq(1, 4).map(i => `<path d="M18 ${108 - i * 22}h16" ${S()}/><text x="48" y="${115 - i * 22}" font-size="20" font-weight="900" text-anchor="middle" fill="${K}">${i}</text>`).join('')}</svg>` },
    nhiet: { n: 'Nhiệt kế', use: 'Nhiệt kế đo nóng lạnh.', need: 'Mình cần biết nóng cỡ nào.', a: `<svg viewBox="0 0 120 120"><path d="M34 74V20a14 14 0 0 1 28 0V74a24 24 0 1 1-28 0z" fill="#fff" ${S(5)}/><circle cx="48" cy="92" r="16" fill="#e2403a"/><path d="M48 90V42" stroke="#e2403a" stroke-width="10" stroke-linecap="round"/>${[0, 10, 20].map((n, i) => `<path d="M64 ${68 - i * 22}h10" ${S()}/><text x="92" y="${75 - i * 22}" font-size="20" font-weight="900" text-anchor="middle" fill="${K}">${n}</text>`).join('')}</svg>` },
    dong: { n: 'Đồng hồ', use: 'Đồng hồ đo thời gian.', need: 'Mình cần biết thời gian.', a: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#fff" ${S(7)}/>${[[12, 60, 32], [3, 97, 67], [6, 60, 104], [9, 23, 67]].map(([n, x, y]) => `<text x="${x}" y="${y}" font-size="20" font-weight="900" text-anchor="middle" fill="${K}">${n}</text>`).join('')}<path d="M60 60V38" stroke="#3f8fff" stroke-width="6" stroke-linecap="round"/><path d="M60 60L76 68" stroke="#e2403a" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="60" r="5" fill="${K}"/></svg>` },
  };
  const TK = Object.keys(TOOL);
  // việc cần đo: [khoá, hình, dụng cụ, câu hỏi]
  const JOB = [['no', '🎀', 'thuoc', 'Cái nơ này dài mấy?'], ['but', '✏️', 'thuoc', 'Cây bút chì dài mấy?'], ['bi', '🎃', 'can', 'Quả bí ngô nặng mấy?'], ['ga', '🐔', 'can', 'Con gà nặng mấy?'], ['sua', '🥛', 'ca', 'Mình đong bao nhiêu sữa?'], ['nuoc', '🚰', 'ca', 'Mình đong bao nhiêu nước?'], ['troi', '☀️', 'nhiet', 'Hôm nay trời nóng cỡ nào?'], ['tam', '🛁', 'nhiet', 'Nước tắm ấm cỡ nào?'], ['xe', '🚌', 'dong', 'Mấy giờ xe buýt tới?'], ['ngu', '🛏️', 'dong', 'Mấy giờ thì đi ngủ?']];
  // cùng một vật mà hỏi điều khác nhau thì dụng cụ khác nhau
  const SAME = [['canh-nong', '🍲', 'nhiet', 'Nồi canh nóng cỡ nào?', ['can', 'dong']], ['canh-nang', '🍲', 'can', 'Nồi canh nặng mấy?', ['nhiet', 'dong']], ['canh-lau', '🍲', 'dong', 'Nấu canh trong bao lâu?', ['nhiet', 'can']], ['vali-nang', '🧳', 'can', 'Cái va li nặng mấy?', ['thuoc', 'ca']], ['vali-cao', '🧳', 'thuoc', 'Cái va li cao mấy?', ['can', 'nhiet']], ['meo-duoi', '🐈', 'thuoc', 'Đuôi con mèo dài mấy?', ['can', 'dong']], ['meo-nang', '🐈', 'can', 'Con mèo nặng mấy?', ['thuoc', 'nhiet']]];
  const LOAD = [['bi', '🎃', 'quả bí ngô', 3, 6], ['meo', '🐈', 'con mèo', 3, 5], ['cho', '🐕', 'con chó', 6, 9], ['vali', '🧳', 'va li', 5, 9], ['cap', '🎒', 'cặp sách', 2, 4]];

  // ---------- vật dài đúng w điểm (viền tính cả trong w), cao 56
  const BAR = {
    ruy: ['dải ruy băng', (w, f = '#ff7aa8') => `<rect x="2" y="8" width="${w - 4}" height="40" fill="${f}" ${S()}/><path d="M14 18H${w - 14}M14 38H${w - 14}" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/>`],
    but: ['bút chì', w => `<path d="M${w - 40} 8L${w - 2} 28L${w - 40} 48z" fill="#ffe0b8" ${S()}/><path d="M${w - 14} 22L${w - 2} 28L${w - 14} 34z" fill="${K}"/><rect x="22" y="8" width="${w - 62}" height="40" fill="#4d9dff" ${S()}/><path d="M26 28H${w - 44}" stroke="#fff" stroke-width="5" opacity=".6"/><rect x="2" y="8" width="20" height="40" rx="5" fill="#ff9fc4" ${S()}/>`],
    kim: ['cây kim', w => `<path d="M2 28Q2 16 24 16L${w - 2} 28L24 40Q2 40 2 28z" fill="#c9d3e6" ${S()}/><ellipse cx="24" cy="28" rx="10" ry="4" fill="#fff" ${S(3)}/>`],
    que: ['que gỗ', w => `<rect x="2" y="12" width="${w - 4}" height="32" rx="16" fill="#f0c083" ${S()}/><path d="M24 24H${w - 50}M40 34H${w - 28}" stroke="#c98f4b" stroke-width="3" stroke-linecap="round"/>`],
  };
  const bar = (k, w, f) => BAR[k][1](w, f);
  // thước: gốc toạ độ là vạch số không, mép thước thò ra nửa ô mỗi bên
  const ruler = (n, U, f = '#ffe27a') => `<rect x="${-U / 2}" y="0" width="${(n + 1) * U}" height="80" rx="9" fill="${f}" ${S()}/>${seq(0, n).map(i => `<path d="M${i * U} 2v26" stroke="${i ? K : '#e2403a'}" stroke-width="${i ? 4 : 6}"/><text x="${i * U}" y="62" font-size="${U > 50 ? 34 : 28}" font-weight="900" text-anchor="middle" fill="${i ? K : '#e2403a'}">${i}</text>`).join('')}`;
  const bub = `<g class="TD-m" style="opacity:0"><circle r="21" fill="#ff7a1a" ${S(3)}/><text y="9" font-size="26" font-weight="900" text-anchor="middle" fill="#fff"></text></g>`;
  const markAt = (el, x, y, t) => { const m = el.querySelector('.TD-m'); m.setAttribute('transform', `translate(${x} ${y})`); m.lastChild.textContent = t; m.style.opacity = 1; }, unmark = el => { el.querySelector('.TD-m').style.opacity = 0; };

  // Bàn đo: các vật xếp trên thước. bars: [{ k, s: ô bắt đầu, len, f }]; off: vạch số không lệch bao nhiêu ô so với gốc
  const X0 = 106;
  function table({ n, U, off = 0, bars, guide }) {
    const Y = bars.length * 62 + 8, H = Y + 134, el = G.el('div', 'TD-t'), e = bars.reduce((a, b) => Math.max(a, b.s + b.len), 0), s = bars[0].s, W = 830;
    const g = x => `<path d="M${X0 + x * U} 6V${Y + 30}" stroke="#e2403a" stroke-width="4" stroke-dasharray="7 7"/>`;
    el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g class="TD-r" style="transform:translateX(${X0 + off * U}px)"><g transform="translate(0 ${Y})">${ruler(n, U)}</g></g>${bars.map((b, i) => `<g transform="translate(${X0 + b.s * U} ${i * 62 + 6})">${bar(b.k, b.len * U, b.f)}</g>`).join('')}<g class="TD-g" style="opacity:${guide ? 1 : 0}">${g(s)}${bars.map(b => g(b.s + b.len)).join('')}</g><g class="TD-h"></g>${bub}</svg>`;
    return Object.assign(el, {
      U, e, s, rul: el.querySelector('.TD-r'), guide() { el.querySelector('.TD-g').style.opacity = 1; }, slide(o) { el.rul.style.transform = `translateX(${X0 + o * U}px)`; }, mark(x) { markAt(el, X0 + x * U, Y + 52, x); },
      // nhảy từng khoảng dưới thước, từ a đến b
      async hop(c, a, b) { const h = el.querySelector('.TD-h'); h.innerHTML = ''; for (let i = a; i < b; i++) { const x = X0 + i * U; h.insertAdjacentHTML('beforeend', `<g class="TD-arc"><path d="M${x} ${Y + 84}q${U / 2} 30 ${U} 0" fill="none" stroke="#e2403a" stroke-width="5"/><text x="${x + U / 2}" y="${Y + 128}" font-size="26" font-weight="900" text-anchor="middle" fill="#c22a24">${i - a + 1}</text></g>`); G.sfx('pop'); await c.nap(300); } },
    });
  }

  // Cân đồng hồ 0 đến 10, mỗi vạch 27 độ; every: cách mấy vạch thì ghi số
  const ang = v => -135 + 27 * v, pt = (r, v) => { const a = ang(v) * Math.PI / 180; return [r * Math.sin(a), -r * Math.cos(a)]; };
  function dial(icon, every) {
    const el = G.el('div', 'TD-t'); el.innerHTML = `<svg width="400" height="456" viewBox="-200 -292 400 456"><path d="M-120 158L-150 -60Q-150 -160 0 -160Q150 -160 150 -60L120 158z" fill="#ff8fa8" ${S(6)}/><path d="M-16 -176h32v20h-32z" fill="#c9d3e6" ${S()}/><path d="M-130 -196H130L112 -174H-112z" fill="#c9d3e6" ${S(5)}/><text y="-202" font-size="92" text-anchor="middle">${icon}</text><circle r="142" fill="#fff" ${S(6)}/>${seq(0, 10).map(v => { const [a, b] = pt(80, v), [x, y] = pt(98, v), [p, q] = pt(119, v); return `<path d="M${a} ${b}L${x} ${y}" ${S(v % every ? 4 : 6)}/>${v % every ? '' : `<text x="${p}" y="${q + 11}" font-size="31" font-weight="900" text-anchor="middle" fill="${K}">${v}</text>`}`; }).join('')}<text y="76" font-size="30" font-weight="900" text-anchor="middle" fill="#8d80ab">kg</text><g class="TD-n" style="transform:rotate(${ang(0)}deg)"><path d="M-8 0L0 -92L8 0z" fill="#e2403a" ${S(3)}/></g><circle r="13" fill="${K}"/>${bub}</svg>`;
    return Object.assign(el, { set(v) { el.querySelector('.TD-n').style.transform = `rotate(${ang(v)}deg)`; }, mark(v) { markAt(el, ...pt(119, v), v); } });
  }

  // Ca nước 0 đến 10: vạch v cao đúng v * H so với đáy
  const H = 36;
  function jug(every, want) {
    const el = G.el('div', 'TD-t'); el.innerHTML = `<svg width="560" height="420" viewBox="-240 -396 560 420"><defs><clipPath id="td-cl"><rect x="-90" y="-392" width="220" height="392" rx="14"/></clipPath></defs><path d="M130 -290q82 0 82 92t-82 92" fill="none" stroke="${K}" stroke-width="26"/><path d="M130 -290q82 0 82 92t-82 92" fill="none" stroke="#e8f6ff" stroke-width="14"/><g class="TD-j"><rect x="-90" y="-392" width="220" height="392" rx="14" fill="#fff"/><g clip-path="url(#td-cl)"><g class="TD-w"><rect x="-90" y="0" width="220" height="400" fill="#7dccff"/><path d="M-90 0H130" stroke="#1f7fd0" stroke-width="5"/></g></g>${seq(0, 10).map(v => `<path d="M-88 ${-v * H}h${v % every ? 34 : 50}" ${S(v % every ? 4 : 6)}/>${v % every ? '' : `<text x="-12" y="${-v * H + (v ? 11 : -6)}" font-size="${v ? 31 : 20}" font-weight="900" text-anchor="middle" fill="${K}">${v}</text>`}`).join('')}<path d="M-90 -392V-14q0 14 14 14H116q14 0 14-14V-392" fill="none" ${S(8)}/></g><g transform="translate(-178 -196)"><rect x="-52" y="-62" width="104" height="124" rx="20" fill="#fff6d8" ${S(5)}/><text y="-14" font-size="40" text-anchor="middle">💧</text><text y="46" font-size="54" font-weight="900" text-anchor="middle" fill="${K}">${want}</text></g></svg>`;
    return Object.assign(el, { j: el.querySelector('.TD-j'), svg: el.firstChild, set(v) { el.querySelector('.TD-w').style.transform = `translateY(${-v * H}px)`; } });
  }

  const CSS = `
.TD-t{line-height:0;touch-action:none}.TD-t svg{touch-action:none;overflow:visible;display:block}.TD-t text{font-family:inherit;user-select:none}
.TD-r,.TD-w,.TD-k,.TD-cutR{transition:transform .25s}.TD-n{transition:transform .9s cubic-bezier(.3,1.4,.6,1)}.TD-m,.TD-g{transition:opacity .25s}.TD-now{transition:none!important}
.TD-grab{cursor:grab;touch-action:none}.TD-arc{animation:TD-in .3s}@keyframes TD-in{from{opacity:0}}
.q_thuocdo3 .K3-card.TD-b{min-width:0;width:140px;height:112px;font-size:60px;padding:0}
.q_thuocdo3 .TD-job{width:270px;height:270px;border-radius:44px;background:#fffaf0;border:6px solid ${K};box-shadow:0 9px 0 ${K};display:flex;align-items:center;justify-content:center}.TD-job svg{width:220px;height:220px}
.q_thuocdo3 .K3-card.TD-c{white-space:nowrap;font-size:30px}
.TD-row{width:600px;height:142px;padding:8px 0 0 0;box-sizing:border-box;background:#fffaf0;border:6px solid ${K};border-radius:28px;display:block;position:relative}.TD-row svg{display:block;overflow:visible}
.q_thuocdo3 .Q-stack{gap:12px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9d2"/>${seq(0, 12).map(i => `<circle cx="${50 + i * 100}" cy="${i % 2 ? 300 : 170}" r="11" fill="#ffd3a8"/><circle cx="${100 + i * 100}" cy="${i % 2 ? 480 : 420}" r="8" fill="#ffd3a8"/>`).join('')}<path d="M0 0H1280V34Q1240 74 1200 34T1120 34T1040 34T960 34T880 34T800 34T720 34T640 34T560 34T480 34T400 34T320 34T240 34T160 34T80 34T0 34z" fill="#ff8f6b" ${S()}/><path d="M0 690H1280V800H0z" fill="#c98f5a"/><path d="M0 690H1280" ${S(5)}/><g ${S()}><path d="M1130 470h110v24h-110zM1130 596h110v24h-110z" fill="#ff7aa8"/><path d="M1144 494h82v102h-82z" fill="#ffb3cd"/><path d="M1144 516h82M1144 538h82M1144 560h82M1144 580h82" stroke-width="3"/></g><g ${S()}><circle cx="70" cy="330" r="34" fill="#7ed0ff"/><circle cx="60" cy="322" r="5" fill="#fff"/><circle cx="80" cy="322" r="5" fill="#fff"/><circle cx="60" cy="340" r="5" fill="#fff"/><circle cx="80" cy="340" r="5" fill="#fff"/></g></svg>`;

  function rounds(c, lv) {
    // kéo ngang (hoặc dọc) một vật trong hình, bám theo ngón tay; bị khoá thì thôi
    const slider = (api, el, { get, put, end }) => {
      let id = null, x0 = 0, v0 = 0; api.ctl.add(el); el.classList.add('Q-ctl', 'TD-grab');
      const scale = () => el.ownerSVGElement.getScreenCTM().a, stop = () => { id = null; el.classList.remove('TD-now'); };
      el.addEventListener('pointerdown', e => { if (id !== null || el.disabled) return; id = e.pointerId; x0 = e.clientX; v0 = get(); try { el.setPointerCapture(id); } catch (x) {} el.classList.add('TD-now'); });
      el.addEventListener('pointermove', e => { if (e.pointerId === id && !el.disabled) put(v0, (e.clientX - x0) / scale()); });
      el.addEventListener('pointerup', e => { if (e.pointerId === id) { stop(); G.sfx('pop'); end(); } });
      el.addEventListener('pointercancel', e => { if (e.pointerId === id) { stop(); end(); } });
    };
    const btns = (api, l) => l.forEach(([h, name, fn]) => { const b = G.el('button', 'K3-card TD-b', h); b.setAttribute('aria-label', name); api.row.append(b); api.on(b, fn); });
    const tcard = k => pc(TOOL[k].a) + `<span>${TOOL[k].n}</span>`;

    // 1. chọn dụng cụ
    const tool = ([key, e, k, q, near]) => () => c.choice({
      key: `dungcu-${key}`, label: `Chọn dụng cụ: ${q}`, scene: G.el('div', 'TD-job', emo(e)), options: [k, ...(near || any(TK.filter(x => x !== k), 2))].map(x => ({ x, ok: x === k, cls: 'pic TD-c', html: tcard(x) })),
      ask: () => c.say([q, P.tool]), explain: async (o, el) => { await c.lit(el, TOOL[o.x].use); await c.say(TOOL[k].need); }, brief: () => c.say(TOOL[k].use), after: () => c.say(TOOL[k].use),
    });
    // 2. đưa việc về dụng cụ
    const sort = () => {
      const ks = any(TK, 3), its = any(ks.flatMap(k => JOB.filter(j => j[2] === k)), 4);
      return c.sort({
        key: 'xep-' + [...ks].sort().join('-'), label: 'Xếp việc vào dụng cụ: ' + ks.map(k => TOOL[k].n).join(', '), bins: ks.map(k => ({ id: k, html: tcard(k) })), items: its.map(j => ({ html: pc(emo(j[1])), bin: j[2], q: j[3] })),
        ask: () => c.say(P.sort), show: it => c.say(it.q), explain: it => c.say(TOOL[it.bin].need), brief: it => c.say(TOOL[it.bin].use), after: () => c.nap(100),
      });
    };
    // 3. đặt thước: vạch số không sát đầu vật
    const place = o => () => {
      let off = one([-2, -1, 1]), t; const first = off, lo = -2, hi = 1.5, clamp = v => Math.max(lo, Math.min(hi, v)), set = v => { off = clamp(v); t.slide(off); };
      return c.make({
        key: `datthuoc-${o.k}-${o.len}`, label: `Đặt thước đo ${BAR[o.k][0]}`,
        build(host, api) {
          t = table({ n: o.n, U: o.U, off, bars: [{ k: o.k, s: 0, len: o.len }] }); host.append(t); let raw = 0;
          slider(api, t.rul, { get: () => off, put: (v, dx) => { raw = clamp(v + dx / o.U); off = Math.round(raw * 2) / 2; t.slide(raw); }, end: () => t.slide(off) });
          btns(api, [['◀', 'Đẩy thước sang trái', () => set(Math.ceil(off) - 1)], ['▶', 'Đẩy thước sang phải', () => set(Math.min(1, Math.floor(off) + 1))]]);
        },
        check: () => off === 0 || (off === .5 ? 'edge' : 'start'), reset() { set(first); }, wrong() { set(.5); },
        async solve(fast) { if (!fast) { t.guide(); await c.nap(500); } set(0); if (!fast) await c.nap(600); },
        ask: () => c.say(P.place), explain: r => { t.guide(); return c.say(r === 'edge' ? P.edge : P.start); }, brief: () => c.say(P.start), after: () => { t.guide(); return c.say(P.placed); },
      });
    };
    // 4. đọc thước (cùng vật vừa đặt)
    const read = o => () => {
      const t = table({ n: o.n, U: o.U, bars: [{ k: o.k, s: 0, len: o.len }], guide: lv === 1 }), bad = lv === 1 ? [one([o.len - 2, o.len + 2])] : [o.len - 1, o.len + 1];
      return c.choice({
        key: `docthuoc-${o.len}`, label: `Đọc thước: ${BAR[o.k][0]} dài ${o.len} cm`, scene: t, options: [o.len, ...bad].map(x => ({ x, ok: x === o.len, cls: 'num', html: x })), ask: () => { unmark(t); return c.say(P.long); },
        explain: async p => { t.guide(); t.mark(p.x); await c.say([p.x < o.len ? P.short : P.past, P.look]); unmark(t); }, brief: () => c.say(P.look), after: async () => { t.guide(); t.mark(o.len); await c.say([lenIs(o.len), P.whyL]); },
      });
    };
    // 5. đọc kim cân
    const weigh = every => () => {
      const [k, e, name, a, b] = one(LOAD), v = one(seq(a, b).filter(x => every === 1 || x % every)), d = dial(e, every), bad = lv === 1 ? [one([v - 2, v + 2].filter(x => x > 0 && x <= 10))] : [v - 1, v + 1];
      return c.choice({
        key: `can${every > 1 ? 'giua' : ''}-${v}`, label: `Đọc cân: ${name} nặng ${v} kg${every > 1 ? ' (vạch không ghi số)' : ''}`, scene: d, options: [v, ...bad].map(x => ({ x, ok: x === v, cls: 'num', html: x })),
        ask: async r => { if (!r) { await c.nap(250); d.set(v); await c.nap(850); } unmark(d); await c.say(P.kg); },
        explain: async p => { if (every > 1) await c.say(P.mid); d.mark(p.x); await c.say(p.x < v ? P.kLow : P.kHigh); unmark(d); }, brief: () => c.say(every > 1 ? P.mid : P.kLook), after: async () => { d.mark(v); await c.say([kgIs(v), every > 1 ? P.whyM : P.whyK]); },
      });
    };
    // 6. rót nước tới vạch
    const pour = (every, want) => () => {
      let v = 0, j; const from = want > 5 ? 2 : 0, set = x => { v = Math.max(0, Math.min(10, x)); j.set(v); };
      return c.make({
        key: `rot${every > 1 ? 'giua' : ''}-${want}`, label: `Rót nước tới vạch ${want}${every > 1 ? ' (vạch không ghi số)' : ''}`,
        build(host, api) {
          j = jug(every, want); host.append(j); set(from); api.ctl.add(j.j); j.j.classList.add('Q-ctl', 'TD-grab'); let id = null;
          const at = e => { const m = j.svg.getScreenCTM(); set(Math.round((m.f - e.clientY) / m.d / H)); };       // m.f: đáy ca trên màn hình
          j.j.addEventListener('pointerdown', e => { if (id !== null || j.j.disabled) return; id = e.pointerId; try { j.j.setPointerCapture(id); } catch (x) {} at(e); });
          j.j.addEventListener('pointermove', e => { if (e.pointerId === id && !j.j.disabled) at(e); });
          for (const n of ['pointerup', 'pointercancel']) j.j.addEventListener(n, e => { if (e.pointerId === id) { id = null; G.sfx('pop'); } });
          btns(api, [['➖', 'Bớt nước', () => set(v - 1)], ['➕', 'Thêm nước', () => set(v + 1)]]);
        },
        check: () => v === want || (v < want ? 'low' : 'high'), ready: () => v !== from, reset() { set(from); }, wrong() { set(want + one([-1, 1])); },
        async solve(fast) { if (fast) return set(want); while (v !== want) { set(v + Math.sign(want - v)); G.sfx('pop'); await c.nap(350); } },
        ask: () => c.say(pourQ(want)), explain: async r => { await c.say(P[r]); await c.say(every > 1 ? P.mid : P.wLook); }, brief: r => c.say(P[r]), after: () => c.say(P.wOk),
      });
    };
    // 7. thước lệch: vật bắt đầu ở s
    const shifted = ([s, len]) => () => {
      const t = table({ n: 12, U: 52, bars: [{ k: one(Object.keys(BAR)), s, len }] }), e = s + len;
      return c.choice({
        key: `lech-${s}-${e}`, label: `Thước lệch: vật từ số ${s} đến số ${e}`, scene: t, options: [len, e, len + 1].map(x => ({ x, ok: x === len, cls: 'num', html: x })), ask: () => c.say(P.long),
        explain: async p => { t.guide(); if (p.x === e) { t.mark(e); await c.say([P.endN, P.shift]); unmark(t); } else await c.say([P.gaps, startAt(s)]); }, brief: async () => { await c.say(P.hop); await t.hop(c, s, e); }, after: async () => { t.guide(); await t.hop(c, s, e); await c.say([lenIs(len), P.whyG]); },
      });
    };
    // 8. ba chỗ đo, một chỗ đặt thước sai
    const bug = () => {
      const U = 50, sc = G.el('div', 'Q-stack'), ks = any(Object.keys(BAR), 3), ls = any([5, 6, 7, 8], 3), off = one([-1, -2, .5]);
      const T = G.shuffle([0, 1, 2]).map(i => { const o = i ? 0 : off, el = G.el('button', 'TD-row', `<svg width="588" height="130" viewBox="0 0 588 130"><g transform="translate(130 0) scale(1 .8)">${bar(ks[i], ls[i] * U)}</g><g class="TD-r" style="transform:translateX(${130 + o * U}px)"><g transform="translate(0 44)">${ruler(8, U, '#ffe27a')}</g></g></svg>`); sc.append(el); return { el, ok: !i }; });
      const re = () => { const a = [...sc.children]; sc.append(a[0]); };
      return c.tap({ key: `loithuoc-${off === .5 ? 'mep' : -off}`, label: 'Tìm chỗ đặt thước sai', scene: sc, targets: T, reshuffle: re, ask: () => c.say(P.bug), explain: t => c.lit(t.el, P.fine), after: async () => { const r = T.find(t => t.ok).el.querySelector('.TD-r'); await c.say(P.bugA); r.style.transform = 'translateX(130px)'; await c.nap(500); await c.say(P.placed); } });
    };
    // 9. dây đỏ dài hơn dây xanh mấy
    const more = ([a, b]) => () => {
      const t = table({ n: 15, U: 42, bars: [{ k: 'ruy', s: 0, len: a, f: '#ff6b6b' }, { k: 'ruy', s: 0, len: b, f: '#4d9dff' }] }), d = a - b;
      return c.choice({
        key: `hon-${a}-${b}`, label: `Dây ${a} cm dài hơn dây ${b} cm mấy`, scene: t, options: [d, a, b].map(x => ({ x, ok: x === d, cls: 'num', html: x })), ask: () => c.say(P.more),
        explain: async p => { t.guide(); t.mark(p.x); await c.say([p.x === a ? P.red : P.blue, P.extra]); unmark(t); }, brief: async () => { await c.say(P.hop); await t.hop(c, b, a); }, after: async () => { t.guide(); await t.hop(c, b, a); await c.say([moreIs(d), P.whyD]); },
      });
    };
    // 10. cắt dây dài đúng len, mà đầu dây nằm ở số s
    const cut = ([s, len]) => () => {
      const n = 12, U = 52, end = 12, from = end - 1; let p = from, el, R, L; const X = x => X0 + x * U, clamp = v => Math.max(s + 1, Math.min(from, v)), set = v => { p = clamp(v); el.style.transform = `translateX(${X(p)}px)`; };
      return c.make({
        key: `cat-${s}-${len}`, label: `Cắt dây ${len} cm, đầu dây ở số ${s}`,
        build(host, api) {
          const t = G.el('div', 'TD-t'); host.append(t); L = X(s);
          t.innerHTML = `<svg width="830" height="330" viewBox="0 0 830 330"><g transform="translate(${X0 + 230} 0)"><rect x="-90" width="180" height="62" rx="18" fill="#fff6d8" ${S(5)}/><text y="45" font-size="42" font-weight="900" text-anchor="middle" fill="${K}">✂️ ${len} cm</text></g><g transform="translate(${X0} 200)">${ruler(n, U)}</g><g class="TD-all" transform="translate(${L} 138)">${bar('ruy', (end - s) * U)}</g><g class="TD-two" style="opacity:0"><g transform="translate(${L} 138)">${bar('ruy', len * U)}</g><g class="TD-cutR"><g transform="translate(${X(s + len)} 138)">${bar('ruy', (end - s - len) * U)}</g></g></g><g class="TD-k"><path d="M0 128V228" stroke="#e2403a" stroke-width="5" stroke-dasharray="8 6"/><rect x="-40" y="62" width="80" height="80" fill="#fff" opacity=".01"/><text transform="translate(0 100) rotate(90)" y="20" font-size="58" text-anchor="middle">✂️</text></g></svg>`;
          el = t.querySelector('.TD-k'); R = t; set(from); let raw = p;
          slider(api, el, { get: () => p, put: (v, dx) => { raw = clamp(v + dx / U); p = Math.round(raw); el.style.transform = `translateX(${X(raw)}px)`; }, end: () => set(p) });
          btns(api, [['◀', 'Đẩy kéo sang trái', () => set(p - 1)], ['▶', 'Đẩy kéo sang phải', () => set(p + 1)]]);
        },
        check: () => p === s + len || (p === len ? 'zero' : 'count'), ready: () => p !== from, reset() { set(from); }, wrong() { set(len > s ? len : s + len + 1); },
        async solve(fast) { if (fast) return set(s + len); set(s + 1); while (p < s + len) { await c.nap(400); set(p + 1); G.sfx('pop'); } },
        ask: () => c.say(cutQ(len)), explain: async r => { if (r === 'zero') await c.say(startAt(s)); await c.say(P.cutW); }, brief: () => c.say(P.cutW),
        after: async () => { R.querySelector('.TD-all').style.opacity = 0; R.querySelector('.TD-two').style.opacity = 1; el.style.opacity = 0; await c.nap(60); R.querySelector('.TD-cutR').style.transform = 'translate(34px,-16px)'; G.sfx('pop'); await c.nap(400); await c.say(P.cutOk); },
      });
    };

    const kind = one(Object.keys(BAR));
    if (lv === 1) { const o = { k: kind, len: one([4, 5, 6, 7, 8]), n: 10, U: 60 }; return [tool(one(JOB)), place(o), read(o), sort, weigh(1)]; }
    if (lv === 2) { const o = { k: kind, len: one(seq(8, 14)), n: 15, U: 42 }, a = one(SAME), b = one(SAME.filter(x => x[1] !== a[1] && x[2] !== a[2])); return [tool(a), place(o), read(o), weigh(1), pour(1, one([4, 5, 6, 7, 8])), tool(b)]; }
    const e = one([2, 5]);
    return [bug, shifted(one(SHIFT)), weigh(e), pour(7 - e, one(seq(3, 9).filter(x => x % (7 - e)))), more(one(MORE)), cut(one(CUT))];
  }
  const SHIFT = [2, 3, 4].flatMap(s => [4, 5, 6, 7].map(l => [s, l])).filter(([s, l]) => s + l !== l + 1), MORE = [[9, 6], [10, 7], [12, 8], [13, 9], [14, 9], [11, 6], [8, 6], [12, 10]], CUT = [2, 3].flatMap(s => [4, 5, 6].map(l => [s, l]));

  G.Q.add({
    id: 'thuocdo', fresh: true, area: 'toan', skill: 'toan.dungcu', trains: ['toan.do'],
    title: 'Tiệm Đo Của Kiến', icon: '📏', who: '🐜',
    story: h => `${h} ơi, kiến mở tiệm may. Con đo giúp kiến nhé!`,
    goals: ['Mình chọn dụng cụ và tập đặt thước nhé.', 'Mình đọc số trên thước, trên cân và trên ca nhé.', 'Thử thách khó đây! Thước bị đặt lệch mất rồi.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...TK.flatMap(k => [TOOL[k].use, TOOL[k].need]), ...JOB.map(j => j[3]), ...SAME.map(j => j[3]), ...seq(4, 14).map(lenIs), ...seq(2, 9).map(kgIs), ...seq(3, 9).map(pourQ), ...[2, 3, 4].map(startAt), ...[2, 3, 4, 5].map(moreIs), ...[4, 5, 6].map(cutQ)],
  });
})();


// ===== Nhiệm vụ "Đoàn Tàu Thú" (thutu) — số thứ tự đến thứ mười: tìm bạn thứ mấy, xếp vào toa, trước, sau, ở giữa, chen vào, rời hàng; "ba bạn" khác "bạn thứ ba" =====
// Đầu hàng luôn là phía đầu tàu, có bảng đỏ ĐẦU; tàu có lúc quay phải để bé không quen tay đếm từ trái.
(function () {
  const K = '#2b2140', N = G.NUM, any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  G.learn.SKILLS['toan.thutu'] = 'Số thứ tự: thứ nhất, thứ hai…';
  const ORD = ['', 'nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'], cap = s => s[0].toUpperCase() + s.slice(1);
  const PET = { meo: ['🐱', 'mèo'], tho: ['🐰', 'thỏ'], gau: ['🐻', 'gấu'], cho: ['🐶', 'chó'], ga: ['🐔', 'gà'], ech: ['🐸', 'ếch'], bo: ['🐮', 'bò'], ho: ['🐯', 'hổ'], khi: ['🐵', 'khỉ'], lon: ['🐷', 'lợn'] };
  const ALL = Object.keys(PET), NAMED = ALL.slice(0, 6), SEAT = ALL.slice(0, 4), CLUE = ALL.slice(0, 3), MOVE = ['bo', 'ho', 'khi'];
  const nm = a => PET[a][1], ord = k => `Thứ ${ORD[k]}.`, find = k => `Con tìm bạn đứng thứ ${ORD[k]} nhé.`, which = a => `Bạn ${nm(a)} đứng thứ mấy?`;
  const here = a => `Đây là bạn ${nm(a)}.`, seat = k => `Bạn ấy ngồi toa thứ ${ORD[k]}.`, before = a => `Ai đứng ngay trước bạn ${nm(a)}?`, behind = a => `Ai đứng ngay sau bạn ${nm(a)}?`;
  const group = k => `Con phát vé cho ${N[k]} bạn.`, kth = k => `Con chỉ phát vé cho bạn thứ ${ORD[k]}.`;
  const after = (b, a) => `Bạn ${nm(b)} ngồi ngay sau bạn ${nm(a)}.`, first = a => `Bạn ${nm(a)} ngồi toa đầu tiên.`, last = a => `Bạn ${nm(a)} ngồi toa cuối cùng.`;
  const enter = a => `Bạn ${nm(a)} sắp chen vào hàng.`, leave = a => `Bạn ${nm(a)} sắp rời hàng.`, hat = k => `Bạn đội mũ đứng thứ ${ORD[k]}.`, front = k => `Con biết vì trước bạn thứ ${ORD[k]} có ${N[k - 1]} bạn.`;
  const P = {
    head: 'Bảng đỏ là đầu hàng. Mình đếm từ đó nhé.', tail: 'Lần này mình đếm từ cuối hàng, chỗ bảng xanh.', why: 'Con biết vì con đếm từ đầu hàng.', whyT: 'Con biết vì con đếm từ cuối hàng.', other: 'Chỗ đó là bạn khác rồi.',
    fr: 'Phía trước là phía đầu tàu.', bk: 'Phía sau là phía cuối tàu.', near: 'Con tìm bạn đứng sát bên nhé.', mid: 'Ai đứng giữa hai bạn đội mũ?', midW: 'Ở giữa thì mỗi bên có một bạn đội mũ.',
    one: 'Bạn thứ mấy thì chỉ là một bạn thôi.', grp: 'Mấy bạn là đếm cả nhóm. Con đếm lại số vé nhé.', grpA: 'Con biết vì con đếm cả nhóm.',
    then: 'Sau đó bạn đội mũ đứng thứ mấy?', old: 'Đó là chỗ của bạn đội mũ lúc này.', side: 'Bạn ấy ở trước hay ở sau bạn đội mũ?',
    inF: 'Con biết vì phía trước thêm một bạn.', inB: 'Con biết vì phía trước không thêm bạn nào.', outF: 'Con biết vì phía trước bớt một bạn.', outB: 'Con biết vì phía trước không bớt bạn nào.',
    tun: 'Mấy bạn đang ở trong hầm?', tunW: 'Bạn đội mũ ở ngoài hầm nên mình không đếm.', xray: 'Mình nhìn xuyên vào hầm nhé.', end: 'Tu tu! Cả đoàn tàu đã ngồi đúng chỗ. Con giỏi lắm!',
  };

  const CSS = `
.TT-t{position:relative;flex:none}
.TT-e,.TT-w,.TT-a,.TT-r,.TT-g,.TT-hill,.TT-pt{position:absolute}
.TT-r{left:-6px;right:-6px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,#8a5a3b 0 20px,#6b4229 20px 28px);border:3px solid ${K};box-sizing:border-box}
.TT-a{padding:0;border:0;background:none;border-radius:24px;display:flex;align-items:center;justify-content:center;line-height:1;transition:left .6s,top .6s,opacity .4s;z-index:4;color:${K}}
.TT-a em{position:absolute;font-style:normal;pointer-events:none}
.TT-a .hat{top:-28%;left:50%;transform:translateX(-50%);width:62%;display:none}.TT-a.hatted .hat{display:block}
.TT-a .tic{right:-4px;bottom:-14px;font-size:44px;display:none}.TT-a.ticket .tic{display:block}.TT-a.ticket{background:#fff1a8}
.TT-w{padding:0;border:0;background:none;z-index:2}
.TT-w svg{position:absolute;left:0;bottom:0;width:100%}
.TT-w b{position:absolute;left:50%;bottom:27px;width:50px;height:42px;margin-left:-25px;border-radius:10px;background:#fffaf0;border:3px solid ${K};box-sizing:border-box;font-size:31px;line-height:36px;font-weight:900;color:${K};text-align:center}
.TT-w.sit{border-radius:22px}.TT-w.sit:before{content:'';position:absolute;left:8px;right:8px;top:4px;bottom:88px;border:5px dashed ${K};border-radius:20px;background:rgba(255,255,255,.6);box-sizing:border-box}
.TT-w.sit.over:before{background:#fff1a8}.TT-w.sit .TT-a{left:0!important;top:0!important;transition:none}
.TT-g{display:flex;flex-direction:column;align-items:center;font-size:25px;font-weight:900;color:#fff;border:4px solid ${K};border-radius:14px;line-height:36px;height:36px;box-sizing:content-box}
.TT-g:before{content:'';border:13px solid transparent;border-bottom-color:${K};border-top:0;position:absolute;top:-16px}
.TT-g.go{animation:TT-hop .5s 6 alternate}@keyframes TT-hop{to{transform:translateY(12px) scale(1.12)}}
.TT-hill{z-index:8;transition:opacity .4s;pointer-events:none}
.TT-pt{font-size:44px;z-index:6;line-height:1;transition:opacity .3s}
.TT-tray{display:flex;gap:26px;min-height:124px;min-width:380px;justify-content:center;align-items:center;background:#fffaf0;border:6px solid ${K};border-radius:32px;padding:8px 26px;box-sizing:border-box}
.TT-tray .TT-a{position:relative;left:0!important;top:0!important;transition:none}.TT-a.sel{outline:7px solid #ffb800;background:#fff1a8}
.q_thutu3 .K3-card.num small{font-size:34px;line-height:1}.q_thutu3 .K3-card.num{line-height:1;gap:2px}
`;
  const COL = ['#ff7a6b', '#ffb23f', '#ffd94a', '#7ed957', '#4fc3e8', '#8f9bff', '#d58bff', '#ff8fc0', '#5fd6b0', '#c9a27a'];
  const HAT = `<svg viewBox="0 0 60 44"><path d="M14 34V8q16-10 32 0v26z" fill="#3b3560" stroke="#fff" stroke-width="3"/><path d="M14 24h32v9H14z" fill="#ff5c6c"/><path d="M4 34q26 10 52 0" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M4 34q26 10 52 0" stroke="#3b3560" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
  const wheel = (x, r = 12) => `<circle cx="${x}" cy="${98 - r}" r="${r}" fill="#6d6787" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${98 - r}" r="3" fill="#fff"/>`;
  const wagon = (w, i) => `<svg viewBox="0 0 ${w} 100" style="height:100px"><path d="M0 68H${w}" stroke="${K}" stroke-width="7"/><rect x="5" y="16" width="${w - 10}" height="62" rx="12" fill="${COL[i]}" stroke="${K}" stroke-width="5"/>${wheel(w * .25)}${wheel(w * .75)}</svg>`;
  const ENG = `<svg viewBox="0 0 112 160" width="112" height="160"><g stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M22 50h20l4 38H18z" fill="#3b3560"/><path d="M14 40h36v12H14z" fill="#ffd23f"/><rect x="8" y="86" width="62" height="50" rx="14" fill="#e2403a"/><rect x="58" y="46" width="48" height="90" rx="8" fill="#e2403a"/><rect x="52" y="36" width="58" height="14" rx="6" fill="#ffd23f"/><rect x="68" y="60" width="28" height="28" rx="6" fill="#cfeeff"/><path d="M8 130L0 150h20z" fill="#ffd23f"/></g><circle cx="16" cy="104" r="7" fill="#fff6b0" stroke="${K}" stroke-width="4"/>${[30, 84].map(x => `<circle cx="${x}" cy="142" r="16" fill="#6d6787" stroke="${K}" stroke-width="5"/><circle cx="${x}" cy="142" r="4" fill="#fff"/>`).join('')}</svg>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9efff"/><g fill="#fff" opacity=".85"><path d="M150 210q10-50 60-34 34-40 72 0 48-8 44 34z"/><path d="M800 180q10-40 52-28 30-34 62 0 42-6 38 28z"/></g><path d="M0 520Q220 360 460 500T920 470T1280 500V800H0Z" fill="#b7e59a"/><path d="M0 620Q320 540 660 610T1280 590V800H0Z" fill="#93d272"/><g fill="#5fae4d" opacity=".7"><circle cx="70" cy="520" r="34"/><circle cx="1210" cy="520" r="40"/><path d="M64 540h12v40H64zM1202 550h16v44h-16z" fill="#8a5a3b"/></g></svg>`;

  // Đoàn tàu: n toa, dir 1 = đầu tàu bên trái, -1 = bên phải. order: con vật từ đầu hàng tới cuối hàng
  function Train(n, dir, order, { top = 34, w = n === 10 ? 78 : Math.min(118, Math.floor(718 / n)), tail = true, sit = false } = {}) {
    const W = 112 + n * w, el = G.el('div', 'TT-t'), base = top + w + 96, X = i => dir > 0 ? 112 + i * w : W - 112 - (i + 1) * w;
    el.style.cssText = `width:${W}px;height:${base + 74}px`;
    const put = (cls, css, html, tag = 'div') => { const e = G.el(tag, cls, html); e.style.cssText = css; el.append(e); return e; };
    put('TT-r', `top:${base}px`);
    put('TT-e', `top:${base - 158}px;height:160px;${dir > 0 ? 'left:0' : `right:0;transform:scaleX(-1)`}`, ENG);
    const tag = (i, t, col) => put('TT-g', `left:${X(i) + w / 2 - 38}px;width:68px;top:${base + 24}px;background:${col}`, t);
    const wag = range(0, n - 1).map(i => put('TT-w' + (sit ? ' sit' : ''), `left:${X(i)}px;top:${top}px;width:${w}px;height:${w + 96}px`, wagon(w, i) + '<b></b>', sit ? 'button' : 'div'));
    const T = {
      el, wag, n, w, top, X, dir, order: [...order], pets: {}, head: tag(0, 'ĐẦU', '#e2403a'), end: tail ? tag(n - 1, 'CUỐI', '#2f7de0') : null, put,
      pet(a, parent) { const e = T.pets[a] = G.el('button', 'TT-a', `<span>${PET[a][0]}</span><em class="hat">${HAT}</em><em class="tic">🎟️</em>`); e.style.cssText = `width:${w}px;height:${w}px;font-size:${Math.floor(w * .72)}px`; (parent || el).append(e); e._a = a; return e; },
      at(a, i, y = top) { const s = T.pets[a].style; s.left = X(i) + 'px'; s.top = y + 'px'; },
      sync() { T.order.forEach((a, i) => T.at(a, i)); },
      clear() { wag.forEach(x => { x.querySelector('b').textContent = ''; }); },
      sign(i, k) { wag[i].querySelector('b').textContent = k; },
      go(e) { e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); },
    };
    T.order.forEach(a => T.pet(a)); T.sync();
    return T;
  }

  function rounds(c, lv) {
    const dirs = lv === 1 ? [1, 1, 1, 1, 1, 1] : any([1, 1, 1, -1, -1, -1], 6); let di = 0; const dir = () => dirs[di++ % 6];
    // đếm thành tiếng tới bạn thứ k, toa nào đếm qua thì hiện số
    const count = async (T, k, back) => { T.clear(); T.go(back ? T.end : T.head); for (let j = 1; j <= k; j++) { const i = back ? T.n - j : j - 1, p = T.order[i] && T.pets[T.order[i]]; T.sign(i, j); G.sfx('pop'); if (p && !T.sit) await c.lit(p, ord(j)); else await c.say(ord(j)); } };
    const show = async (T, k, back) => { T.clear(); for (let j = 1; j <= k; j++) { T.sign(back ? T.n - j : j - 1, j); G.sfx('pop'); await c.nap(130); } await c.say(ord(k)); };
    const line = (n, must = []) => { const o = [...must, ...any(ALL.filter(a => !must.includes(a)), n - must.length)]; return G.shuffle(o); };
    const oCard = (x, ok) => ({ x, ok: x === ok, cls: 'num', html: `<small>thứ</small>${x}` });
    const near3 = (k, lo, hi, must = []) => [k, ...any([...new Set([...must, k - 1, k + 1, k - 2, k + 2])].filter(x => x !== k && x >= lo && x <= hi && !must.includes(x)), 2 - must.length), ...must];

    // chạm trong hàng: good(order) trả vị trí đúng; hỏi lại thì các bạn đổi chỗ
    const tapQ = (T, good, q) => {
      const tg = T.order.map(a => ({ a, el: T.pets[a] })), mark = () => tg.forEach(t => { t.ok = T.order.indexOf(t.a) === good(T.order); if (t.ok) t.el.dataset.ok = '1'; else delete t.el.dataset.ok; });
      mark(); T.el.style.marginBottom = '96px';              // để bảng ĐẦU, CUỐI không chạm hàng tim
      const okA = () => T.order[good(T.order)];
      return c.tap({ ...q, scene: T.el, targets: tg, reshuffle() { const was = okA(); T.clear(); do { T.order = G.shuffle([...T.order]); } while (good(T.order) < 0 || okA() === was); T.sync(); mark(); if (q.moved) q.moved(); } });
    };
    const tim = (n, k, { back = false, help = false } = {}) => () => {
      const T = Train(n, dir(), line(n)); if (help) range(1, n).forEach(j => T.sign(j - 1, j));
      const ask = back ? [P.tail, find(k)] : lv === 1 ? [P.head, find(k)] : find(k);
      return tapQ(T, () => back ? n - k : k - 1, {
        key: `tim-${k}${back ? '-cuoi' : ''}`, label: `Tìm bạn thứ ${k} ${back ? 'từ cuối' : 'từ đầu'} hàng (${n} bạn)`,
        ask: () => { T.go(back ? T.end : T.head); return c.say(ask); }, explain: async t => { const i = T.order.indexOf(t.a); await count(T, back ? n - i : i + 1, back); await c.lit(t.el, P.other); }, reask: back ? [P.tail, find(k)] : find(k),
        brief: async () => { await c.say(back ? P.tail : P.head); await count(T, k, back); }, found: () => show(T, k, back), after: () => c.say(back ? P.whyT : P.why),
      });
    };
    const canh = (n, s) => () => {
      const a = one(SEAT), T = Train(n, dir(), line(n, [a])), bad = () => { const p = T.order.indexOf(a); return p === 0 || p === n - 1; };
      while (bad()) T.order = G.shuffle([...T.order]); T.sync();
      const q = s < 0 ? before(a) : behind(a), side = s < 0 ? P.fr : P.bk;
      return tapQ(T, o => { const p = o.indexOf(a); return p === 0 || p === n - 1 ? -1 : p + s; }, {
        key: `${s < 0 ? 'truoc' : 'sau'}-${a}`, label: `Bạn đứng ngay ${s < 0 ? 'trước' : 'sau'} bạn ${nm(a)}`, ask: () => c.lit(T.pets[a], q), reask: q,
        explain: async t => { const d = (T.order.indexOf(t.a) - T.order.indexOf(a)) * s; if (d < 0) await c.lit(t.el, s < 0 ? P.bk : P.fr); await c.lit(t.el, d > 1 || !d ? P.near : side); }, brief: () => c.say([side, P.near]), after: () => c.say(side),
      });
    };
    const giua = n => () => {
      const T = Train(n, dir(), line(n)), h = [T.order[1], T.order[3]]; h.forEach(a => T.pets[a].classList.add('hatted'));
      const gap = o => { const [x, y] = h.map(a => o.indexOf(a)); return Math.abs(x - y) === 2 ? (x + y) / 2 : -1; };
      return tapQ(T, gap, { key: 'giua', label: 'Bạn đứng ở giữa hai bạn', ask: () => c.say(P.mid), explain: t => c.lit(t.el, P.midW), brief: () => c.lit(h.map(a => T.pets[a]), P.midW), reask: P.mid, after: () => c.lit(h.map(a => T.pets[a]), P.midW) });
    };
    const may = (n, back) => () => {
      const a = one(NAMED), T = Train(n, dir(), line(n, [a])); let i; do { T.order = G.shuffle([...T.order]); i = T.order.indexOf(a); } while (i < 2 || i > n - 2); T.sync();
      const k = back ? n - i : i + 1, op = near3(k, 1, n, back ? [i + 1] : []), q = which(a);
      return c.choice({
        key: `thumay-${k}${back ? '-cuoi' : ''}`, label: `Bạn ở vị trí thứ ${k} ${back ? 'từ cuối' : 'từ đầu'} đứng thứ mấy`, scene: T.el, options: op.map(x => oCard(x, k)),
        ask: async () => { if (back) { T.go(T.end); await c.say(P.tail); } else T.go(T.head); await c.lit(T.pets[a], q); }, reask: back ? [P.tail, q] : q,
        explain: async o => { await count(T, o.x, back); await c.say(P.other); T.clear(); }, brief: () => count(T, k, back), after: async () => { await show(T, k, back); await c.say(back ? P.whyT : P.why); },
      });
    };
    // xếp vào toa: goal = { con vật: số toa }
    const xep = (n, goal, q) => {
      const T = Train(n, dir(), [], { sit: true }), A = Object.keys(goal), tray = G.el('div', 'TT-tray'); let sel = null, t0 = 0; T.sit = true;
      const pick = a => { sel = a; A.forEach(x => T.pets[x].classList.toggle('sel', x === a)); }, sat = i => T.wag[i].querySelector('.TT-a'), where = a => T.wag.indexOf(T.pets[a].parentNode);
      const home = a => { tray.append(T.pets[a]); T.pets[a].classList.remove('sel'); }, put = (a, i) => { const o = sat(i); if (o && o._a !== a) home(o._a); T.wag[i].append(T.pets[a]); pick(null); };
      const reset = () => { pick(null); A.forEach(home); T.clear(); };
      return c.make({
        ...q, build(host, api) {
          host.style.gap = '26px'; host.append(T.el, tray);
          A.forEach(a => { const e = T.pet(a, tray); api.drag(e, { targets: () => [...T.wag, tray], drop: t => { t0 = performance.now(); if (t === tray) home(a); else if (t) put(a, T.wag.indexOf(t)); }, tap: () => { if (where(a) >= 0) { t0 = performance.now(); home(a); } pick(a); } }); });
          T.wag.forEach((e, i) => { e.setAttribute('aria-label', 'Toa ' + (i + 1)); api.on(e, () => { if (performance.now() - t0 < 250 || sat(i)) return; const a = sel || (tray.children.length === 1 && tray.firstChild._a); if (a) put(a, i); }); });
        },
        ready: () => !tray.children.length, reset, check: () => A.every(a => where(a) === goal[a] - 1) || { at: a => where(a) + 1 },
        wrong() { const ks = Object.values(goal); if (A.length === 1) put(A[0], goal[A[0]] % n); else A.forEach((a, i) => put(a, ks[(i + 1) % ks.length] - 1)); },
        async solve(fast) { reset(); for (const a of [...A].sort((x, y) => goal[x] - goal[y])) { put(a, goal[a] - 1); if (!fast) { T.sign(goal[a] - 1, goal[a]); G.sfx('pop'); await c.nap(600); } } },
        ask: () => { T.go(T.head); return q.ask(T); }, explain: r => q.explain(r, T), after: () => q.after(T),
      });
    };
    const ngoi = (n, m) => () => {
      const goal = {}, ks = any(range(2, n - (m > 1 ? 0 : 1)), m); any(SEAT, m).forEach((a, i) => { goal[a] = ks[i]; });
      const A = Object.keys(goal);
      return xep(n, goal, {
        key: 'toa-' + ks.join('-'), label: `Xếp vào toa thứ ${ks.join(', thứ ')}`, ask: async T => { if (lv === 1) await c.say(P.head); for (const a of A) await c.lit(T.pets[a], [here(a), seat(goal[a])]); },
        explain: async (r, T) => { const a = A.find(x => r.at(x) !== goal[x]); await c.lit(T.pets[a], here(a)); await count(T, r.at(a)); await c.say(seat(goal[a])); }, brief: () => c.say(P.head),
        after: async T => { await show(T, Math.max(...ks)); await c.say(P.why); },
      });
    };
    const manh = () => {
      const [x, y, z] = any(CLUE, 3), endFirst = Math.random() < .5, goal = { [x]: 1, [y]: 2, [z]: 3 }, s = endFirst ? [y, x] : [z, y], C = [after(...s), endFirst ? last(z) : first(x)], e = endFirst ? [z, 3] : [x, 1];
      const g = Object.fromEntries(G.shuffle(Object.entries(goal)));
      return xep(3, g, {
        key: 'manhmoi-' + (endFirst ? 'cuoi' : 'dau'), label: `Xếp theo manh mối: ${nm(x)}, ${nm(y)}, ${nm(z)}`, ask: () => c.say(C),
        explain: async (r, T) => { if (r.at(e[0]) !== e[1]) await c.lit(T.pets[e[0]], C[1]); if (r.at(s[0]) !== r.at(s[1]) + 1) { await c.lit(s.map(a => T.pets[a]), C[0]); await c.say(P.bk); } }, brief: () => c.say(C), after: T => show(T, 3),
      });
    };
    // phát vé: "ba bạn" là cả nhóm, "bạn thứ ba" là một bạn
    const ve = (n, k, nhom) => () => {
      const T = Train(n, dir(), line(n)), on = () => range(0, n - 1).filter(i => T.pets[T.order[i]].classList.contains('ticket')), set = l => T.order.forEach((a, i) => T.pets[a].classList.toggle('ticket', l.includes(i))), goal = nhom ? range(0, k - 1) : [k - 1], q = nhom ? group(k) : kth(k);
      return c.make({
        key: (nhom ? 'nhom-' : 'ban-thu-') + k, label: nhom ? `Phát vé cho ${k} bạn` : `Phát vé cho bạn thứ ${k}`, build(host, api) { host.append(T.el); T.order.forEach(a => api.on(T.pets[a], e => e.classList.toggle('ticket'))); },
        ready: () => on().length > 0, reset: () => { set([]); T.clear(); }, check: () => { const l = on(); return (nhom ? l.length === k : l.length === 1 && l[0] === k - 1) || { l }; }, wrong: () => set(nhom ? [k - 1] : range(0, k - 1)),
        async solve(fast) { set([]); for (let i = 0; i < goal.length; i++) { set(goal.slice(0, i + 1)); if (!fast) { G.sfx('pop'); await c.nap(450); } } if (!fast && !nhom) await count(T, k); },
        ask: () => { T.go(T.head); return c.say(q); }, reask: q,
        explain: async r => { const el = r.l.map(i => T.pets[T.order[i]]); if (nhom) await c.lit(el, P.grp); else if (el.length > 1) await c.lit(el, P.one); else { await count(T, r.l[0] + 1); await c.say(P.other); } },
        brief: () => c.say(nhom ? P.grp : P.one), after: async () => { if (nhom) await c.lit(on().map(i => T.pets[T.order[i]]), P.grpA); else { await show(T, k); await c.say(P.one); } },
      });
    };
    // có bạn chen vào hoặc rời hàng: đoán trước, rồi xem hàng đổi chỗ
    const doi = (vao, truoc) => () => {
      const n = 7, m = one(MOVE), len = vao ? n - 1 : n, hatAt = one([2, 3, 4]), pos = truoc ? one(range(0, hatAt - (vao ? 0 : 1))) : one(range(hatAt + 1, len - 1)), o = any(ALL.filter(a => a !== m), vao ? len : len - 1); if (!vao) o.splice(pos, 0, m);
      const T = Train(n, dir(), o, { top: 142, tail: false }), h = o[hatAt], k = hatAt + 1, k2 = truoc ? (vao ? k + 1 : k - 1) : k; T.pets[h].classList.add('hatted'); if (vao) T.pet(m);
      const px = T.X(pos) + (vao ? (T.dir > 0 ? -T.w / 2 : T.w / 2) : 0), pt = T.put('TT-pt', `left:${px + T.w / 2 - 22}px;top:${vao ? 84 : 26}px`, vao ? '⬇️' : '👋');
      T.pets[m].style.left = px + 'px'; T.pets[m].style.top = (vao ? -18 : 76) + 'px';
      const say = vao ? enter(m) : leave(m), why = P[(vao ? 'in' : 'out') + (truoc ? 'F' : 'B')];
      const run = async () => { pt.style.opacity = 0; if (vao) { T.order.splice(pos, 0, m); T.order.forEach((a, i) => { if (a !== m) T.at(a, i); }); await c.nap(650); T.sync(); } else { T.pets[m].style.top = '-30px'; T.pets[m].style.opacity = 0; await c.nap(500); T.order.splice(pos, 1); T.sync(); } G.sfx('pop'); await c.nap(700); };
      return c.choice({
        key: `${vao ? 'chen' : 'roi'}-${truoc ? 'truoc' : 'sau'}`, label: `Có bạn ${vao ? 'chen vào' : 'rời hàng'} phía ${truoc ? 'trước' : 'sau'}: thứ ${k} thành thứ ${k2}`, scene: T.el, options: near3(k2, 1, n, k2 === k ? [] : [k]).map(x => oCard(x, k2)),
        ask: async () => { await c.lit(T.pets[m], say); await c.lit(T.pets[h], P.then); }, reask: P.then,
        explain: async x => { if (x.x === k) await c.lit(T.pets[h], P.old); await c.lit(T.pets[m], P.side); }, brief: () => c.say(why), after: async () => { await run(); await count(T, k2); await c.say(why); },
      });
    };
    const ham = k => () => {
      const n = 7, T = Train(n, dir(), line(n)), h = T.order[k - 1], w = 112 + (k - 1) * T.w; T.pets[h].classList.add('hatted');
      const H = T.top + T.w + 123, hill = T.put('TT-hill', `${T.dir > 0 ? 'left' : 'right'}:-22px;top:-24px;width:${w + 20}px;height:${H}px;${T.dir > 0 ? '' : 'transform:scaleX(-1)'}`, `<svg viewBox="0 0 ${w + 20} ${H}" width="${w + 20}" height="${H}"><path d="M4 ${H - 3}V120Q10 6 120 6H${w - 60}Q${w + 14} 10 ${w + 16} 90V${H - 3}Z" fill="#7fb65f" stroke="${K}" stroke-width="6"/><path d="M${w + 14} ${H - 3}V90Q${w + 8} 34 ${w - 40} 34Q${w - 12} 60 ${w - 12} 100V${H - 3}Z" fill="#b9a99a" stroke="${K}" stroke-width="5"/><g fill="#6aa04c"><circle cx="70" cy="90" r="16"/><circle cx="${w / 2}" cy="60" r="20"/><circle cx="${w * .6}" cy="170" r="16"/></g></svg>`);
      const see = async m => { hill.style.opacity = .22; await c.say(P.xray); await count(T, m); };   // giảng: chỉ đếm bạn trong hầm, không đếm bạn đội mũ
      return c.choice({
        key: 'ham-' + k, label: `Bạn đội mũ đứng thứ ${k}, mấy bạn ở trước (trong hầm)`, scene: T.el, options: [k - 1, k, k - 2].map(x => ({ x, ok: x === k - 1, cls: 'num', html: `${x}<small>bạn</small>` })),
        ask: async () => { await c.lit(T.pets[h], hat(k)); await c.say(P.tun); }, reask: P.tun, explain: async o => { if (o.x === k) await c.lit(T.pets[h], P.tunW); await see(k - 1); T.clear(); hill.style.opacity = 1; }, brief: () => c.say(front(k)), after: async () => { await see(k - 1); await c.say(front(k)); },
      });
    };

    if (lv === 1) { const k = one([3, 4]); return [tim(5, one([2, 3]), { help: true }), ve(5, k, true), ve(5, k, false), tim(5, one([4, 5])), ngoi(5, 1)]; }
    if (lv === 2) { const s = one([1, -1]); return [canh(6, s), tim(10, one([6, 7, 8, 9, 10])), ngoi(6, 2), may(8, false), giua(7), ve(7, one([3, 4, 5]), Math.random() < .3)]; }
    const t = Math.random() < .5;
    return [tim(8, one([3, 4, 5, 6]), { back: true }), doi(true, t), manh, doi(false, !t || Math.random() < .4), ham(one([3, 4, 5])), may(8, true)];
  }

  G.Q.add({
    id: 'thutu', fresh: true, area: 'toan', skill: 'toan.thutu', trains: ['so.tia', 'so.tach'],
    title: 'Đoàn Tàu Thú', icon: '🚂', who: '🧑‍✈️',
    story: h => `${h} ơi, giúp bác lái tàu xếp chỗ nhé!`,
    goals: ['Mình đếm từ đầu hàng để tìm bạn thứ mấy nhé.', 'Mình tìm bạn đứng trước, đứng sau và ở giữa nhé.', 'Thử thách khó đây! Hàng thay đổi thì ai đứng thứ mấy?'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...range(1, 10).flatMap(k => [ord(k), find(k)]), ...NAMED.map(which), ...SEAT.flatMap(a => [here(a), before(a), behind(a)]), ...range(2, 6).map(seat), ...[3, 4, 5].flatMap(k => [group(k), kth(k), hat(k), front(k)]), ...CLUE.flatMap(a => [first(a), last(a), ...CLUE.filter(b => b !== a).map(b => after(b, a))]), ...MOVE.flatMap(a => [enter(a), leave(a)])],
  });
})();

