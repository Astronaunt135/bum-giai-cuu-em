// ===== Nhiệm vụ "Hai Bờ Suối" (dayro) — here / there, this / these / that / those: gần hay xa bạn đang nói, một món hay nhiều món =====
(function () {
  const { EN, pic } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0], cap = s => s[0].toUpperCase() + s.slice(1);
  G.learn.SKILLS['en.dayro'] = 'Ở đây, ở kia, cái này, những cái này (tiếng Anh)';
  const O = { ball: ['⚽', 'a ball'], apple: ['🍎', 'an apple'], banana: ['🍌', 'a banana'], book: ['📕', 'a book'], shell: ['🐚', 'a shell'], hat: ['🎩', 'a hat'] }, OB = Object.keys(O);
  // từ chỉ: far = xa, many = nhiều
  const W = { this: [0, 0], these: [0, 1], that: [1, 0], those: [1, 1] }, WS = Object.keys(W), word = (far, many) => WS.find(w => W[w][0] === +far && W[w][1] === +many);
  const is = (w, o) => `${cap(w)} ${W[w][1] ? `are ${o}s` : `is ${O[o][1]}`}.`, at = (o, many, far) => `The ${o}${many ? 's are' : ' is'} ${far ? 'there' : 'here'}.`, putS = (o, far) => `Put the ${o} ${far ? 'there' : 'here'}.`;
  const VI = { here: 'Từ này là ở đây, gần bạn đang nói.', there: 'Từ này là ở đằng kia, xa bạn đang nói.', this: 'Từ này chỉ một món ở gần.', these: 'Từ này chỉ nhiều món ở gần.', that: 'Từ này chỉ một món ở xa.', those: 'Từ này chỉ nhiều món ở xa.' };
  const P = {
    tap: 'Con nghe Khỉ nói, rồi chạm đúng chỗ nhé.', put: 'Con nghe, rồi đặt đồ vào đúng chỗ.', two: 'Con nhìn xem bạn nào đang nói nhé.', say: 'Khỉ đang chỉ. Con chọn câu đúng nhé.', set: 'Con nghe, rồi bày cảnh cho đúng nhé.',
    near: 'Chỗ này ở gần bạn đang nói.', far: 'Chỗ này ở xa bạn đang nói.', o: 'Chỗ này chỉ có một món.', m: 'Chỗ này có nhiều món.', touch: 'Khỉ chạm tay tới được, nên là gần.', point: 'Khỉ phải chỉ tay ra xa.', who: 'Bạn đang nói đứng ở đây.', here: 'Con để món này ở đây.',
    n1: 'Con cần một món thôi.', n2: 'Con cần nhiều món.', d0: 'Món đồ phải ở gần Khỉ.', d1: 'Món đồ phải ở xa Khỉ.', end: 'Hai bờ suối gọn gàng rồi! Con nghe tinh lắm!',
  };
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="4.500" fill="${K}"/>`;
  const monkey = `<path d="M74 150q34 6 32-26 0-16-14-12" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M74 150q34 6 32-26 0-16-14-12" fill="none" stroke="#a5673f" stroke-width="6" stroke-linecap="round"/><path d="M38 150v24M66 150v24" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M38 150v24M66 150v24" stroke="#a5673f" stroke-width="10" stroke-linecap="round"/><rect x="24" y="86" width="56" height="72" rx="27" fill="#a5673f" ${st}/><ellipse cx="52" cy="126" rx="17" ry="23" fill="#ffe0b8"/><circle cx="10" cy="50" r="13" fill="#ffc9a0" ${st}/><circle cx="94" cy="50" r="13" fill="#ffc9a0" ${st}/><circle cx="52" cy="50" r="39" fill="#a5673f" ${st}/><path d="M52 34C62 20 82 30 78 48 90 70 72 84 52 84S14 70 26 48C22 30 42 20 52 34Z" fill="#ffe0b8"/>${eye(40, 47)}${eye(64, 47)}<path d="M36 66q16 18 32 0z" fill="#c22f3a" ${st} stroke-width="3"/><path d="M50 57h4" ${st}/><path d="M44 12q8-14 16-2" fill="none" ${st}/>`;
  const bear = `<path d="M38 150v24M66 150v24" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M38 150v24M66 150v24" stroke="#8fb8e8" stroke-width="14" stroke-linecap="round"/><rect x="18" y="84" width="68" height="76" rx="32" fill="#8fb8e8" ${st}/><path d="M26 92Q52 108 78 92L74 128H30Z" fill="#ffd23f" ${st}/><circle cx="20" cy="20" r="14" fill="#8fb8e8" ${st}/><circle cx="84" cy="20" r="14" fill="#8fb8e8" ${st}/><circle cx="52" cy="50" r="40" fill="#8fb8e8" ${st}/><ellipse cx="52" cy="65" rx="21" ry="16" fill="#fff"/>${eye(38, 44)}${eye(66, 44)}<ellipse cx="52" cy="57" rx="7" ry="5" fill="${K}"/><path d="M43 68q9 9 18 0" fill="none" ${st}/>`;
  const LAND = `<svg class="DR-land" viewBox="0 0 820 400"><path d="M0 0H820V400H0Z" fill="#c9efff"/><path d="M0 150Q200 90 420 140T820 120V400H0Z" fill="#8fd873"/><path d="M432 128Q396 220 416 280T408 404H492Q508 320 496 270T488 132Z" fill="#4fb4f2" ${st}/><path d="M424 190q12-10 24 0t24 0M428 260q12-10 24 0t24 0M424 340q12-10 24 0t24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g fill="#5fb948" ${st}><path d="M640 120q-30-60 20-76 50-18 62 26 34 22 4 50z"/><path d="M40 124q-26-46 20-60 46-8 46 28 22 20 0 34z"/></g></svg>`;
  const CSS = `
.DR-w{position:relative;width:820px;height:400px;border-radius:40px;border:6px solid ${K};overflow:hidden;box-sizing:content-box;flex:none}
.q_dayro3 .K3-scene>.DR-w{margin-bottom:110px}.q_dayro3 .K3-scene:has(+.K3-cards)>.DR-w{margin-bottom:0}
.DR-land{position:absolute;inset:0;width:820px;height:400px}
.DR-a{position:absolute;top:118px;width:114px;height:200px;margin-left:-57px}.DR-a svg{width:100%;height:100%;overflow:visible}.DR-a.hop{animation:DR-h .3s 4 alternate ease-out}@keyframes DR-h{to{transform:translateY(-26px)}}
.DR-b{position:absolute;left:50%;top:-84px;width:92px;height:84px;margin-left:-4px;opacity:0;transform:scale(.4);transform-origin:20% 100%;transition:transform .25s,opacity .25s}.DR-b.on{opacity:1;transform:none}
.DR-i{position:absolute;width:134px;height:134px;margin:-67px 0 0 -67px;border:0;background:none;padding:0;font-family:inherit;transition:left .6s,top .6s}
.DR-i::before,.DR-m::before{content:"";position:absolute;left:0;right:0;bottom:2px;height:64px;border-radius:50%;background:#fff3c4;border:4px solid #b8935a;box-sizing:border-box}
.DR-i span{position:absolute;font-size:58px;line-height:1;width:66px;text-align:center}.DR-i.one span{font-size:78px;width:100%;left:0;top:16px}
.DR-i.Q-lit{background:none!important}.DR-i.Q-lit::before,.DR-m.over::before,.DR-m.Q-lit::before{background:#ffe04d;border-color:#ff9a00}.DR-m.Q-lit{background:none!important}
.DR-arm{position:absolute;inset:0;width:820px;height:400px;pointer-events:none;z-index:4}
.DR-m{position:absolute;width:190px;height:150px;margin:-75px 0 0 -95px;display:flex;align-items:center;justify-content:center;gap:2px;z-index:3}.DR-m::before{height:92px}
.DR-c{width:94px;height:94px;border-radius:24px;border:5px solid ${K};background:#fffaf0;box-shadow:0 5px 0 ${K};font-size:62px;line-height:84px;text-align:center;box-sizing:border-box;position:relative;z-index:20;touch-action:none;cursor:grab;flex:none}
.DR-m .DR-c{background:none;border-color:transparent;box-shadow:none;width:80px;margin:0 -6px;font-size:66px}.DR-c.sel{background:#ffd23f;transform:translateY(-8px)}
.DR-t{display:flex;gap:18px;height:104px;align-items:center;justify-content:center;min-width:300px}
.DR-k{display:flex;gap:16px;align-items:center}.DR-k button{height:98px;min-width:120px;border-radius:26px;border:5px solid ${K};background:#fffaf0;box-shadow:0 6px 0 ${K};font-size:48px;padding:0 12px;color:${K}}.DR-k button.on{background:#ffd23f;transform:translateY(4px);box-shadow:0 2px 0 ${K}}.DR-k i{width:20px}
.DR-k svg{width:116px;height:76px;display:block}
.q_dayro3 .K3-card.w{font-size:52px;min-width:200px;height:128px}.q_dayro3 .K3-ear{right:-60px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe9b8"/><circle cx="1130" cy="420" r="60" fill="#ffc93f"/><path d="M0 470Q260 380 620 450T1280 420V800H0Z" fill="#a8dd86"/><path d="M0 640Q360 560 720 620T1280 600V800H0Z" fill="#7cc75f"/><g ${st}><path d="M96 470Q120 330 90 210" fill="none" stroke-width="22"/><path d="M96 470Q120 330 90 210" fill="none" stroke="#b5793f" stroke-width="14"/><g fill="#4fae52"><path d="M90 212Q30 150 0 220 50 190 90 212ZM90 212Q150 140 200 210 140 190 90 212ZM90 212Q60 120 130 110 90 150 90 212ZM90 212Q40 230 40 290 60 230 90 212ZM90 212Q150 230 160 290 130 230 90 212Z"/></g><path d="M1180 680q-20-60 30-70 60-6 60 40 10 20-6 30z" fill="#4fae52"/></g></svg>`;

  function rounds(c, lv) {
    // cảnh: duo = hai bạn hai bờ; không duo = Khỉ một mình bờ trái
    const world = duo => {
      const w = G.el('div', 'DR-w', LAND), mk = (x, s) => { const e = G.el('div', 'DR-a', `<svg viewBox="-4 0 114 186">${s}</svg><div class="DR-b"><svg viewBox="0 0 92 84"><path d="M12 6H80Q88 6 88 16V48Q88 58 80 58H40L16 78 22 58H12Q4 58 4 48V16Q4 6 12 6Z" fill="#fff" ${st}/><path d="M24 26v12M36 20v24M48 24v16M60 18v28M72 27v10" stroke="#ff5c6c" stroke-width="6" stroke-linecap="round"/></svg></div>`); e.style.left = x + 'px'; e.x = x; w.append(e); return e; };
      const A = duo ? [mk(84, monkey), mk(736, bear)] : [mk(196, monkey)], arm = G.el('div'); w.append(arm);
      const talk = i => A.forEach((e, j) => e.lastChild.classList.toggle('on', j === i));
      // tay chạm tới (gần) hoặc chỉ ra xa (nét đứt)
      const point = (x, y, far, i = 0) => {
        const a = A[i].x, d = x > a ? 1 : -1, sx = a + d * 24, sy = 226, ex = far ? sx + d * 92 : x - d * 46, ey = far ? sy - 24 : y - 6, col = i ? '#8fb8e8' : '#a5673f', p = `M${sx} ${sy}Q${(sx + ex) / 2} ${Math.max(sy, ey) + 14} ${ex} ${ey}`;
        arm.innerHTML = `<svg class="DR-arm" viewBox="0 0 820 400"><path d="${p}" fill="none" stroke="${K}" stroke-width="21" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="12" fill="#ffe0b8" ${st}/>${far ? `<path d="M${ex + d * 8} ${ey}h${d * 20}" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M${ex + d * 8} ${ey}h${d * 20}" stroke="#ffe0b8" stroke-width="6" stroke-linecap="round"/><path d="M${ex + d * 40} ${ey}Q${(ex + x) / 2} ${ey - 40} ${x - d * 34} ${y - 58}" fill="none" stroke="#ff5c6c" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round"/>` : ''}</svg>`;
      };
      return { w, A, talk, point, rest: () => { arm.innerHTML = ''; } };
    };
    const fill = (e, o, many) => { e.classList.toggle('one', !many); e.innerHTML = many ? [[4, 40], [64, 40], [34, 2]].map(([x, y]) => `<span style="left:${x}px;top:${y}px">${O[o][0]}</span>`).join('') : `<span>${O[o][0]}</span>`; };
    const thing = (o, many, x, y = 290) => { const e = G.el('button', 'DR-i'); fill(e, o, many); e.style.left = x + 'px'; e.style.top = y + 'px'; e.x = x; e.y = y; return e; };
    const hop = async S => { S.A.forEach(e => e.classList.add('hop')); await c.nap(700); };
    const gloss = w => c.say([EN(w), VI[w]]);

    // nghe rồi chạm đúng chỗ. pool: [[xa, nhiều]…], phần tử đầu là đáp án; text(w) câu nghe; key từ
    const tapQ = (pool, loc) => () => {
      const S = world(), o = one(OB), [far, many] = pool[0], w = loc ? (far ? 'there' : 'here') : word(far, many), text = loc ? at(o, many, far) : is(w, o);
      const X = { 0: G.shuffle([64, 330]), 1: G.shuffle([606, 746]) }, T = pool.map(([f, m], i) => { const e = thing(o, m, X[f].pop()); S.w.append(e); return { el: e, f, m, ok: !i }; }); S.talk(0);
      const xs = [64, 330, 606, 746];
      return c.tap({
        key: `cham-${w}-${o}${many ? 's' : ''}`, label: `Nghe: ${text}`, scene: S.w, targets: T,
        reshuffle: () => { for (const f of [0, 1]) { const L = T.filter(t => t.f === f), free = xs.slice(f * 2, f * 2 + 2); if (L.length === 1) L[0].el.x = free.find(x => x !== L[0].el.x); else if (L.length === 2) [L[0].el.x, L[1].el.x] = [L[1].el.x, L[0].el.x]; } S.rest(); T.forEach(t => { t.el.style.left = t.el.x + 'px'; }); },
        ask: () => c.say([P.tap, EN(text)]),
        explain: async t => { S.point(t.el.x, t.el.y, t.f); await c.lit(t.el, t.f !== far ? P[t.f ? 'far' : 'near'] : P[t.m ? 'm' : 'o']); await gloss(w); }, brief: () => gloss(w),
        found: async t => { S.point(t.el.x, t.el.y, far); await c.say(EN(text)); await c.say(far ? P.point : P.touch); },
      });
    };
    // Khỉ chỉ, bé chọn từ; thẻ biết nói
    const sayQ = ws => () => {
      const S = world(), w = ws[0], o = one(OB), loc = w === 'here' || w === 'there', far = loc ? w === 'there' : W[w][0], many = loc ? one([0, 1]) : W[w][1], txt = x => loc ? at(o, many, x === 'there') : is(x, o);
      const e = thing(o, many, far ? 640 : 330); S.w.append(e); S.point(e.x, e.y, far); S.talk(0);
      return c.choice({
        key: `noi-${w}-${o}`, label: `Khỉ chỉ: ${txt(w)}`, scene: S.w, options: ws.map((x, i) => ({ x, ok: !i, cls: 'w', html: x })),
        ask: async () => { await c.say(P.say); for (const k of c.main.querySelectorAll('.K3-cards .K3-card')) await c.lit(k, EN(txt(k._o.x))); },
        explain: async x => { await gloss(x.x); await c.lit(e, far !== (loc ? x.x === 'there' : W[x.x][0]) && +far !== +(loc ? x.x === 'there' : W[x.x][0]) ? (far ? P.point : P.touch) : P[many ? 'm' : 'o']); }, brief: () => gloss(w),
        after: async () => { await c.say(EN(txt(w))); await hop(S); },
      });
    };
    // đặt đồ: kéo, hoặc chạm món rồi chạm chỗ. its: [{ o, far, who }] who = bạn đang nói (0 Khỉ, 1 Gấu)
    const putQ = (its, duo) => () => {
      const S = world(duo), M = [duo ? 238 : 312, duo ? 588 : 650].map(x => { const e = G.el('div', 'DR-m'); e.style.left = x + 'px'; e.style.top = '290px'; e.x = x; S.w.append(e); return e; });
      const want = t => +t.far ^ t.who; let where = its.map(() => null), sel = null, E, tray;
      const draw = () => its.forEach((t, i) => { const h = where[i] === null ? tray : M[where[i]]; if (E[i].parentNode !== h) h.append(E[i]); E[i].classList.toggle('sel', sel === i); }), put = (i, s) => { where[i] = s; sel = null; draw(); };
      const speak = async t => { const a = S.A[t.who]; S.talk(t.who); if (duo) a.classList.add('hop'); await c.nap(200); await c.say(EN(putS(t.o, t.far))); await c.nap(300); a.classList.remove('hop'); };
      return c.make({
        key: `dat-${its.map(t => `${t.o}-${t.far ? 'there' : 'here'}${t.who ? '-gau' : ''}`).join('-')}`, label: its.map(t => `${duo ? (t.who ? 'Gấu: ' : 'Khỉ: ') : ''}${putS(t.o, t.far)}`).join(' '),
        build(host, api) {
          tray = G.el('div', 'DR-t'); E = its.map((t, i) => api.drag(G.el('div', 'DR-c', O[t.o][0]), { targets: () => M, drop: e => { if (e) put(i, M.indexOf(e)); }, tap: () => { if (where[i] !== null) { if (sel !== null) put(sel, where[i]); else put(i, null); } else { sel = sel === i ? null : i; draw(); if (sel === i) { S.talk(t.who); G.say(EN(putS(t.o, t.far))); } } } }));
          M.forEach((e, s) => api.on(e, () => { if (sel !== null) put(sel, s); })); G.shuffle([...E]).forEach(e => tray.append(e)); host.append(S.w, tray); if (!duo) S.talk(0);
        },
        ready: () => where.every(x => x !== null), check: () => { const i = its.findIndex((t, j) => where[j] !== want(t)); return i < 0 || { i }; },
        reset: () => { where = where.map((x, i) => x === want(its[i]) ? x : null); sel = null; draw(); }, wrong: () => its.forEach((t, i) => put(i, i ? want(t) : 1 - want(t))),
        solve: async fast => { for (let i = 0; i < its.length; i++) { if (!fast) await speak(its[i]); put(i, want(its[i])); if (!fast) await c.nap(400); } },
        ask: async () => { await c.say(P.put); if (duo) await c.say(P.two); for (const t of its) await speak(t); },
        explain: async r => { const t = its[r.i], m = M[where[r.i]]; S.talk(t.who); if (duo) await c.lit(S.A[t.who], P.who); S.point(m.x, 290, !t.far, t.who); await c.lit(m, [P.here, t.far ? P.near : P.far]); S.rest(); await gloss(t.far ? 'there' : 'here'); await c.say(EN(putS(t.o, t.far))); },
        brief: r => gloss(its[r.i].far ? 'there' : 'here'), after: async () => { for (const t of its) { S.talk(t.who); S.point(M[want(t)].x, 290, t.far, t.who); await c.lit(M[want(t)], EN(at(t.o, 0, t.far))); } S.rest(); await hop(S); },
      });
    };
    // bày cảnh: mấy món, gần hay xa
    const setQ = (w, loc) => () => {
      const S = world(), o = one(OB), [far, many] = W[w], text = loc ? at(o, many, far) : is(w, o); let n = null, f = null, e = null, B;
      const draw = () => { S.rest(); if (!e) { e = thing(o, 0, 330); e.style.pointerEvents = 'none'; S.w.append(e); } e.style.opacity = n === null ? 0 : 1; fill(e, o, n); e.x = f ? 660 : 330; e.style.left = e.x + 'px'; if (f !== null && n !== null) S.point(e.x, e.y, f); B.forEach(b => b.classList.toggle('on', b.k === 'n' ? n === b.v : f === b.v)); };
      const set = (a, b) => { n = a; f = b; draw(); };
      const ic = v => `<svg viewBox="0 0 116 76"><circle cx="18" cy="42" r="15" fill="#a5673f" ${st}/>${v ? `<path d="M58 6q-8 18 0 34t0 30" fill="none" stroke="#3f9fe8" stroke-width="16" stroke-linecap="round"/>` : ''}<path d="M34 44h${v ? 12 : 14}" ${st}/><circle cx="${v ? 96 : 66}" cy="44" r="14" fill="#ffd23f" ${st}/></svg>`;
      return c.make({
        key: `bay-${loc ? 'cho-' : ''}${w}-${o}`, label: `Bày cảnh: ${text}`,
        build(host, api) { const k = G.el('div', 'DR-k'), mk = (kk, v, h, l) => { const b = G.el('button', '', h); b.k = kk; b.v = v; b.setAttribute('aria-label', l); k.append(b); return api.on(b, () => kk === 'n' ? set(v, f) : set(n, v)); }; const g = O[o][0]; B = [mk('n', 0, g, 'một món'), mk('n', 1, g + g + g, 'nhiều món')]; k.append(G.el('i')); B.push(mk('f', 0, ic(0), 'gần'), mk('f', 1, ic(1), 'xa')); host.append(S.w, k); S.talk(0); draw(); },
        ready: () => n !== null && f !== null, check: () => n !== many ? 'n' : f !== far ? 'f' : true, reset: () => set(null, null), wrong: () => Math.random() < .5 ? set(1 - many, far) : set(many, 1 - far),
        solve: async fast => { if (!fast) { set(many, null); await c.nap(700); } set(many, far); if (!fast) await c.nap(900); },
        ask: () => c.say([P.set, EN(text)]), explain: async r => { await c.say(r === 'n' ? P[n ? 'm' : 'o'] : P[f ? 'far' : 'near']); await c.say(r === 'n' ? P['n' + (many + 1)] : P['d' + far]); await (loc ? c.say(EN(text)) : gloss(w)); }, brief: r => c.say(r === 'n' ? P['n' + (many + 1)] : P['d' + far]),
        after: async () => { await c.say(EN(text)); await hop(S); },
      });
    };
    const near = G.shuffle([[0, 0], [0, 1]]), [x, y] = some(['this', 'these'], 2), [h1, h2] = some([0, 1], 2), ob = some(OB, 6), four = G.shuffle([[0, 0], [0, 1], [1, 0], [1, 1]]);
    if (lv === 1) return [tapQ([[h1, 0], [1 - h1, 0]], true), tapQ(near), putQ([{ o: ob[0], far: h2, who: 0 }, { o: ob[1], far: 1 - h2, who: 0 }]), sayQ([x, y]), tapQ([near[1], near[0]])];
    if (lv === 2) { const m = one([0, 1]); return [tapQ([[0, 0], [0, 1], [1, 0]].sort((p, q) => (q[0] === 0 && q[1] === m) - (p[0] === 0 && p[1] === m))), putQ([{ o: ob[0], far: h1, who: 0 }, { o: ob[1], far: 1 - h1, who: 0 }, { o: ob[2], far: h2, who: 0 }]), setQ(x), sayQ(['here', 'there']), setQ(one(['that', 'those', y]), true), sayQ([y, x])]; }
    const w4 = some(WS, 4), who = one([0, 1]), fr = W[w4[0]][0];
    return [tapQ(four), putQ([{ o: ob[0], far: h1, who }, { o: ob[1], far: h1, who: 1 - who }], true), sayQ([w4[0], ...WS.filter(z => z !== w4[0] && (W[z][0] === fr || W[z][1] === W[w4[0]][1]))]), setQ(one(['that', 'those'])), putQ([{ o: ob[2], far: 0, who: 1 }, { o: ob[3], far: 1, who: 1 }, { o: ob[4], far: h2, who: 0 }], true), tapQ([four[1], four[0], four[2], four[3]])];
  }

  G.Q.add({
    id: 'dayro', fresh: true, area: 'en', skill: 'en.dayro', trains: ['en.tu', 'en.vitri'],
    title: 'Hai Bờ Suối', icon: '🏞️', who: '🐵',
    story: h => `${h} ơi, đồ chơi rơi khắp hai bờ suối rồi! Giúp Khỉ nhé.`,
    goals: ['Mình nghe xem món đồ ở gần hay ở xa nhé.', 'Mình nghe xem một món hay nhiều món nhé.', 'Thử thách khó đây! Con nhớ xem ai đang nói nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(VI), ...[...WS, 'here', 'there', ...OB.flatMap(o => [...WS.map(w => is(w, o)), ...[0, 1].flatMap(f => [putS(o, f), at(o, 0, f), at(o, 1, f)])])].map(EN)],
  });
})();


// ===== Nhiệm vụ "Thang Máy Mười Tầng" (demmuoi): thêm mười, bớt mười: thang nhảy đúng mười tầng, chữ số bên phải giữ nguyên =====
// Toà nhà chia hai khu đặt cạnh nhau: 0 đến 9 và 10 đến 19, mái là 20. Hai tầng cách nhau mười luôn nằm ngang hàng.
(function () {
  G.learn.SKILLS['so.demmuoi'] = 'Thêm mười, bớt mười';
  const K = '#2b2140', N = G.NUM, RH = 40, TOP = 11 * RH;               // RH: chiều cao một tầng
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), one = a => G.shuffle(a)[0], some = (a, n) => G.shuffle(a).slice(0, n);
  const cap = s => s[0].toUpperCase() + s.slice(1), sgn = d => d > 0 ? '▲' : '▼', btnText = d => `<i class="DM-${d > 0 ? 'u' : 'd'}">${sgn(d)}</i>${Math.abs(d)}`;

  // ---------- câu đọc (số lấy trong G.NUM, đọc nối)
  const P = {
    at: 'Thỏ đang ở tầng', want: 'Thỏ muốn tới tầng', press: 'Con bấm thang đưa Thỏ đi nhé.',
    up: 'Lên thêm mười tầng thì tới tầng mấy?', down: 'Xuống mười tầng thì tới tầng mấy?',
    now: 'Thang đang dừng ở tầng', low: 'Chỗ này còn thấp quá.', high: 'Chỗ này cao quá rồi.', try10: 'Con thử đi một chuyến mười tầng trước nhé.', back1: 'Đi quá một chút thì mình lùi lại được mà.',
    pins: 'Số lần được bấm là', walk: 'Còn đi bộ thì phải đủ mười bước.', once: 'Thang đi một chuyến là được mười tầng.',
    chose: 'Con chọn số', just1: 'Vậy mới đi có một tầng thôi.', keep: 'Đi mười tầng thì chữ số bên phải giữ nguyên.', know: 'Con biết vì chữ số bên phải giữ nguyên.', add: 'Mình thêm một bó mười.', sub: 'Mình bớt một bó mười.',
    twin: 'Hai số nào cách nhau đúng mười? Con chạm cả hai nhé.', twinTip: 'Con tìm hai số có chữ số bên phải giống nhau.', twinNo: 'Không có số nào cách số này mười tầng.',
    sort: 'Mỗi vé cần bấm nút nào? Con chọn nút nhé.', from: 'Từ tầng', to: 'tới tầng', near: 'Hai tầng này ở ngay cạnh nhau.', same: 'Hai số có chữ số bên phải giống nhau.', goUp: 'Số lớn lên là thang đi lên.', goDown: 'Số nhỏ đi là thang đi xuống.',
    wasUp: 'Thỏ vừa đi lên mười tầng.', wasDown: 'Thỏ vừa đi xuống mười tầng.', nowAt: 'Bây giờ Thỏ ở tầng', first: 'Lúc đầu Thỏ ở tầng mấy?', undoUp: 'Muốn về chỗ cũ, Thỏ phải đi xuống mười tầng.', undoDown: 'Muốn về chỗ cũ, Thỏ phải đi lên mười tầng.',
    c10: 'Thỏ đi lên mười tầng.', cm10: 'Thỏ đi xuống mười tầng.', s1: 'Rồi Thỏ lên thêm một tầng.', s2: 'Rồi Thỏ lên thêm hai tầng.', sm1: 'Rồi Thỏ xuống một tầng.', sm2: 'Rồi Thỏ xuống hai tầng.', end2: 'Thỏ dừng ở tầng mấy?', half: 'Đó mới là chỗ dừng đầu tiên thôi.', miss10: 'Con quên chuyến đi mười tầng rồi.', wrongway: 'Con để ý chiều đi lên hay đi xuống nhé.', then: 'Đi chuyến mười tầng trước, rồi đi từng tầng.',
    bad: 'Vé nào cũng phải đi đúng mười tầng. Con tìm vé in sai nhé.', good: 'Vé này đúng mười tầng rồi.', fixed: 'Đúng là vé này in sai. Mình sửa lại nhé.',
    ans: 'Đáp án là số', end: 'Ai cũng về đúng tầng rồi! Con lái thang máy giỏi quá!',
  };
  const fact = (a, d) => d > 0 ? `${cap(N[a])} thêm mười là ${N[a + 10]}.` : `${cap(N[a])} bớt mười còn ${N[a - 10]}.`;
  const STEP = { 1: P.s1, 2: P.s2, '-1': P.sm1, '-2': P.sm2 };

  // đường bấm ngắn nhất từ a tới b, ưu tiên chuyến mười tầng
  const path = (a, b) => { const seen = { [a]: [] }, q = [a]; while (q.length) { const n = q.shift(); if (n === b) return seen[n]; for (const d of [10, -10, 1, -1]) { const m = n + d; if (m >= 0 && m <= 20 && !seen[m]) { seen[m] = [...seen[n], d]; q.push(m); } } } };

  // ---------- kho câu
  const UP = range(1, 10), DOWN = range(11, 20);                       // tránh số không: "Không thêm mười" nghe như câu phủ định
  const RIDE2 = [[3, 14], [5, 16], [6, 17], [2, 13], [17, 6], [15, 4], [18, 7], [14, 3], [4, 15], [19, 8]];         // hai lần bấm cùng chiều
  const RIDE3 = [[3, 15], [4, 16], [5, 17], [2, 14], [6, 18], [17, 5], [16, 4], [19, 7], [18, 6]];                   // ba lần bấm
  const TRICK = [[4, 13], [7, 16], [9, 18], [6, 15], [13, 4], [16, 7], [18, 9], [8, 16], [5, 13], [14, 6], [12, 4]]; // đi quá rồi lùi lại
  const CHAIN = [3, 4, 5, 6, 7].flatMap(a => [[a, 10, 2], [a, 10, 1], [a, 10, -1], [a, 10, -2]]).concat([13, 14, 15, 16, 17].flatMap(a => [[a, -10, 2], [a, -10, -1], [a, -10, -2], [a, -10, 1]]));
  const guessOpts = (a, d, easy) => { const s = d / 10, far = a + 11 * s; return [a + d, a + s, ...(easy ? [] : [far >= 0 && far <= 20 && Math.random() < .5 ? far : a + 9 * s])]; };
  const twinSet = () => { const a = one(range(1, 9)), s = one([1, -1]), near = a + s >= 1 && a + s <= 9 ? a + s : a - s, o = one(range(1, 9).filter(x => x !== a && x !== near)); return { a, all: [a, a + 10, near + one([0, 10]), o + one([0, 10])] }; };
  const ticketSet = () => { const L = some(range(1, 9), 4).map((k, i) => i % 2 ? [k, k + 10] : [k + 10, k]), T = L.map(([a, b], i) => ({ a, real: b, b, ok: i === 0 })), t = Object.assign(T[0], Math.random() < .5 ? { a: T[0].real, real: T[0].a } : {}), up = t.real > t.a; t.b = one([t.real - 1, t.real + 1, t.a + (up ? 1 : -1)].filter(x => x >= 0 && x <= 20 && (x > t.a) === up)); return T; };
  const sortSet = () => { const u = some(range(1, 9), 5); return [[u[0], u[0] + 10], [u[1], u[1] + 10], [u[2] + 10, u[2]], [u[3] + 9, u[3] + 10], [u[4], u[4] + 1]].map(([a, b]) => ({ a, b, bin: b - a })); };

  const CSS = `
.DM-u,.DM-d{font-style:normal;color:#1d9a4e;font-size:.8em;margin-right:6px}.DM-d{color:#d8433f}
.DM-b{position:relative;width:830px;height:${TOP + 8}px;flex:none}
.DM-b>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.DM-n{position:absolute;width:62px;height:34px;border-radius:10px;background:#fffaf0;border:3px solid ${K};font-size:27px;font-weight:900;line-height:28px;text-align:center;box-sizing:border-box}
.DM-n.on{background:#ffd23f;transform:scale(1.25);z-index:4}.DM-n.q{color:#e2333a}
.DM-n u{text-decoration:none;color:#e2561b}
.DM-row{position:absolute;height:36px;border-radius:10px;background:#ffd23f;opacity:0;transition:opacity .3s}.DM-row.on{opacity:.65}
.DM-car{position:absolute;left:0;top:0;width:78px;height:60px;z-index:6;transition:transform .6s ease-in-out}
.DM-car svg{width:100%;height:100%;overflow:visible}
.DM-car.no svg{animation:K3-shake .4s}
.DM-dot{position:absolute;width:20px;height:20px;margin:-10px;border-radius:50%;background:#e2561b;border:3px solid #fff;box-sizing:border-box;z-index:5;animation:K3-swap .25s}
.DM-s{position:absolute;left:652px;top:0;width:178px;display:flex;flex-direction:column;align-items:center;gap:10px}
.DM-num{width:170px;height:106px;box-sizing:border-box;border-radius:26px;background:#fffaf0;border:6px solid ${K};display:flex;align-items:center;justify-content:center;gap:4px;font-size:78px;font-weight:900;line-height:90px}
.DM-num b{min-width:52px;text-align:center;border-radius:14px;transition:background .3s}.DM-num b:last-child{color:#e2561b}.DM-num b.hot{background:#ffe680}
.DM-st{width:170px;height:88px;box-sizing:border-box;border-radius:20px;background:rgba(255,250,240,.92);border:4px solid ${K};padding:6px}
.DM-st svg{width:100%;height:100%;display:block}
.DM-g{height:66px;min-width:150px;padding:0 14px;box-sizing:border-box;border-radius:24px;background:#cfeaff;border:5px solid ${K};font-size:46px;font-weight:900;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
.DM-g.go{background:#ffe9a8}
.DM-p{display:flex;gap:6px;justify-content:center}.DM-p span{width:36px;height:46px;border-radius:10px;border:4px solid ${K};background:#7ed957;box-sizing:border-box;transition:background .2s}.DM-p span.off{background:#c9c0d6}
.q_demmuoi3 .K3-cards{gap:16px}
.q_demmuoi3 .K3-card.DM-k{min-width:0;width:120px;height:112px;padding:0;font-size:48px;flex-direction:row;background:#dff3ff}
.q_demmuoi3 .K3-card.DM-k.one{background:#fff}
.q_demmuoi3 .K3-card.DM-k.re{width:96px;font-size:54px;background:#ffe3ec}
.q_demmuoi3 .K3-card.Q-ok{width:140px}
.q_demmuoi3 .K3-card.Q-bin{flex-direction:row;font-size:74px;padding-bottom:36px}
.q_demmuoi3 .K3-card.Q-bin i{font-size:58px}
.q_demmuoi3 .Q-item{font-size:84px;height:200px;min-width:380px}
.DM-w{display:flex;flex-direction:column;align-items:center;gap:26px}
.DM-r{display:flex;gap:18px}
.DM-r button{height:112px;min-width:150px;padding:0 12px;box-sizing:border-box;border-radius:26px;background:#fffaf0;border:6px solid ${K};font-family:inherit;font-weight:900;font-size:66px;color:${K};white-space:nowrap}
.DM-r button.tk{width:192px;font-size:46px;background:#fff3c4;border-style:dashed}
.DM-r button.g-locked{filter:none;opacity:1}
.DM-r button.fix{background:#d9ffc9}
.DM-ar{color:#7a6d99;font-size:.7em;margin:0 6px}
`;
  // ---------- hình
  const X = [32, 388], TW = 246;                                          // hai khu
  const rowOf = n => n === 20 ? 10 : n % 10, colOf = n => n > 9 ? 1 : 0, yOf = n => TOP - (rowOf(n) + 1) * RH, carX = n => X[colOf(n)] + 158, carY = n => yOf(n) - 14;
  const RABBIT = `<g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M29 26Q22 0 32 0Q39 2 37 24zM41 24Q40 1 48 1Q57 3 49 27z" fill="#fff"/><ellipse cx="39" cy="38" rx="19" ry="16" fill="#fff"/></g><circle cx="32" cy="36" r="3" fill="${K}"/><circle cx="46" cy="36" r="3" fill="${K}"/><path d="M36 43q3 3 6 0" stroke="${K}" stroke-width="2.5" fill="none"/><circle cx="27" cy="43" r="3" fill="#ffb3c7"/><circle cx="51" cy="43" r="3" fill="#ffb3c7"/>`;
  const CAR = `<svg viewBox="0 0 78 60"><rect x="3" y="3" width="72" height="54" rx="10" fill="#ffd23f" stroke="${K}" stroke-width="5"/><rect x="12" y="9" width="54" height="42" rx="6" fill="#bfe9ff"/>${RABBIT}<path d="M3 48h72" stroke="${K}" stroke-width="4"/></svg>`;
  const tower = (x, rows, wall, dark, roof) => { const h = rows * RH, y = TOP - h; return `<g stroke="${K}" stroke-width="5"><rect x="${x}" y="${y}" width="${TW}" height="${h + 6}" rx="8" fill="${wall}"/>${roof}</g><rect x="${x + 156}" y="${y + 3}" width="82" height="${h}" fill="${dark}"/>${range(1, rows - 1).map(i => `<path d="M${x + 3} ${TOP - i * RH}h${TW - 6}" stroke="${K}" stroke-opacity=".35" stroke-width="3"/>`).join('')}${range(0, rows - 1).map(i => [84, 118].map(d => `<rect x="${x + d}" y="${TOP - i * RH - 31}" width="24" height="22" rx="4" fill="${(i + d) % 3 ? '#fff6c9' : '#d9f1ff'}" stroke="${K}" stroke-width="2.5"/>`).join('')).join('')}`; };
  const HOUSE = `<svg viewBox="0 0 830 ${TOP + 8}">${`<path d="M${X[0] + TW} ${TOP - 9.5 * RH}C366 ${TOP - 9.5 * RH} 300 ${TOP - RH / 2} ${X[1]} ${TOP - RH / 2}" fill="none" stroke="${K}" stroke-width="26"/><path d="M${X[0] + TW} ${TOP - 9.5 * RH}C366 ${TOP - 9.5 * RH} 300 ${TOP - RH / 2} ${X[1]} ${TOP - RH / 2}" fill="none" stroke="#e9e2f7" stroke-width="17"/>`}${tower(X[0], 10, '#8fd0ff', '#5a9fd6', `<path d="M${X[0] - 4} ${TOP - 10 * RH}L${X[0] + 24} ${TOP - 10 * RH - 26}H${X[0] + TW - 24}L${X[0] + TW + 4} ${TOP - 10 * RH}z" fill="#3f7fc0"/>`)}${tower(X[1], 11, '#ffc08a', '#e08d4c', '')}</svg>`;
  // que tính: mỗi bó mười que, rồi que lẻ
  const sticks = n => { const t = n / 10 | 0, k = n % 10, w = 34 * t + 10 * k + 4, x0 = (150 - Math.max(w, 0)) / 2; let o = ''; for (let i = 0; i < t; i++) o += `<g transform="translate(${x0 + i * 34} 0)">${range(0, 9).map(j => `<rect x="${j * 2.7}" y="${6 + j % 2 * 3}" width="4" height="60" fill="#7ac36a" stroke="${K}" stroke-width="1"/>`).join('')}<rect x="-2" y="30" width="33" height="12" rx="4" fill="#e2403a" stroke="${K}" stroke-width="2"/></g>`; for (let i = 0; i < k; i++) o += `<rect x="${x0 + t * 34 + 6 + i * 10}" y="8" width="6" height="58" rx="2" fill="#ff9447" stroke="${K}" stroke-width="1.5"/>`; return `<svg viewBox="0 0 150 72">${o}</svg>`; };
  const digits = n => [...String(n)].map(x => `<b>${x}</b>`).join('');
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="demmuoiS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f5"/><stop offset="1" stop-color="#eafaff"/></linearGradient></defs><rect width="1280" height="800" fill="url(#demmuoiS)"/><circle cx="1010" cy="70" r="46" fill="#ffe27a"/><g fill="#fff" opacity=".9"><path d="M130 190q-50 0-46-34 6-30 40-24 16-40 58-26 30-14 46 20 44 0 40 36-2 28-40 28z"/><path d="M1080 430q-34 0-32-24 4-20 28-16 12-28 40-18 22-10 32 14 30 0 28 24-2 20-28 20z"/></g><g fill="#bcd9ea">${[[0, 420, 90], [100, 500, 80], [190, 380, 70], [1090, 470, 80], [1180, 390, 100], [560, 450, 80], [900, 420, 90]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="300" rx="6"/>`).join('')}</g><path d="M0 660q320-60 640-20 340 40 640-20v180H0z" fill="#a8dc8c"/><path d="M0 730q320-40 640-10 340 30 640-10v90H0z" fill="#86c76c"/>${[[60, 640], [1130, 650], [1220, 660]].map(([x, y]) => `<g stroke="${K}" stroke-width="4"><rect x="${x - 6}" y="${y}" width="14" height="50" fill="#a9643a"/><circle cx="${x}" cy="${y - 20}" r="38" fill="#5fb760"/></g>`).join('')}</svg>`;

  function rounds(c, lv) {
    // toà nhà: show = các số có ghi, hide = số bị che dấu hỏi
    function board({ at, show = range(0, 20), hide = null, sign = '' }) {
      const el = G.el('div', 'DM-b', HOUSE), plate = {};
      range(0, 20).forEach(n => { const e = G.el('div', 'DM-n' + (n === hide ? ' q' : ''), n === hide ? '?' : n); e.style.left = X[colOf(n)] + 10 + 'px'; e.style.top = yOf(n) + 4 + 'px'; if (n !== hide && !show.includes(n)) e.style.visibility = 'hidden'; el.appendChild(e); plate[n] = e; });
      const side = G.el('div', 'DM-s', `<div class="DM-num"></div><div class="DM-st"></div>${sign}`), num = side.children[0], st = side.children[1], car = G.el('div', 'DM-car', CAR); el.append(side, car);
      let dots = [], lit = [];
      const B = {
        el, side, num, car, plate, n: at,
        put(n, fast) { B.n = n; if (fast) car.style.transition = 'none'; car.style.transform = `translate(${carX(n)}px,${carY(n)}px)`; if (fast) { void car.getBoundingClientRect(); car.style.transition = ''; } num.innerHTML = digits(n); st.innerHTML = sticks(n); },
        async go(n) { B.put(n); G.sfx('star'); await c.nap(680); },
        hot: on => num.lastChild.classList.toggle('hot', on),
        mark(n) { const e = plate[n]; e.style.visibility = ''; e.classList.remove('q'); e.textContent = n; e.classList.add('on'); lit.push(e); },
        clear() { dots.forEach(e => e.remove()); dots = []; lit.forEach(e => e.classList.remove('on')); lit = []; },
        // đi bộ từng tầng, mỗi bước để lại một dấu chân
        async walk(a, b) { const s = Math.sign(b - a); for (let n = a; n !== b;) { n += s; const d = G.el('div', 'DM-dot'); d.style.left = X[colOf(n)] + 140 + 'px'; d.style.top = yOf(n) + RH / 2 + 'px'; el.appendChild(d); dots.push(d); G.sfx('pop'); await c.nap(210); } await c.nap(300); },
      };
      B.put(at, true); return B;
    }
    const goal = (n, cls = 'go') => `<div class="DM-g ${cls}">🚩${n}</div>`, trip = d => `<div class="DM-g">${btnText(d)}</div>`;
    const nums = (list, ok) => [...new Set(list)].map(x => ({ x, ok: x === ok, cls: 'num', html: x }));
    const SHOW = lv === 1 ? range(0, 20) : lv === 2 ? range(0, 20).filter(n => n < 10 || n % 5 === 0) : [0, 5, 10, 15, 20];
    // thang bay mười tầng, thấy chữ số bên phải không đổi
    const fly = async (B, a, d) => { if (B.n !== a) { B.put(a); await c.nap(500); } B.hot(true); await B.go(a + d); B.mark(a + d); B.hot(true); await c.say(fact(a, d)); };

    // ---- cách 1: tự bấm thang đưa Thỏ tới đúng tầng. pins: chỉ được bấm chừng ấy lần
    const rideQ = ([a, b], pins) => () => {
      const way = path(a, b), up = b > a, ks = lv === 1 ? (up ? [10, 1, -1] : [-10, -1, 1]) : [10, 1, -1, -10], B = board({ at: a, show: SHOW, sign: goal(b) + (pins ? `<div class="DM-p">${'<span></span>'.repeat(way.length)}</div>` : '') });
      let used = 0; if (lv === 1) B.mark(b);
      const pin = () => B.side.querySelectorAll('.DM-p span').forEach((e, i) => e.classList.toggle('off', i < used));
      const back = () => { used = 0; pin(); B.put(a); };
      const press = d => { const n = B.n + d; if (n < 0 || n > 20 || (pins && used >= way.length)) { G.sfx('wrong'); c.retrigger(B.car, 'no'); return; } used++; pin(); B.put(n); };
      return c.make({
        key: `thang-${a}-${b}`, label: `Đi thang từ ${a} tới ${b}` + (pins ? ` với ${way.length} lần bấm` : ''),
        build(host, api) {
          host.appendChild(B.el);
          ks.forEach(d => { const k = G.el('button', 'K3-card DM-k' + (Math.abs(d) === 1 ? ' one' : ''), btnText(d)); k.setAttribute('aria-label', `${d > 0 ? 'Lên' : 'Xuống'} ${Math.abs(d)} tầng`); api.row.appendChild(k); api.on(k, () => press(d)); });
          if (pins) { const r = G.el('button', 'K3-card DM-k re', '↺'); r.setAttribute('aria-label', 'Làm lại từ đầu'); api.row.appendChild(r); api.on(r, back); }
        },
        ready: () => used > 0, check: () => B.n === b || { n: B.n }, reset: back,
        wrong: () => { back(); press(up ? 1 : -1); },
        solve: async fast => { back(); if (!fast) await c.nap(600); for (const d of way) { press(d); if (!fast) { G.sfx('pop'); await c.nap(900); } } },
        ask: () => c.say([P.at, N[a], P.want, N[b], ...(pins ? [P.pins, N[way.length]] : [P.press])]),
        explain: async r => { await c.say([P.now, N[r.n]]); const over = pins && way.reduce((s, d) => s + Math.abs(d), 0) !== Math.abs(b - a); await c.say(Math.abs(r.n - a) < (over ? 5 : 10) ? P.try10 : over ? P.back1 : r.n < b ? P.low : P.high); },
        brief: r => c.say(r.n < b ? P.low : P.high),
        after: async () => {
          if (pins) { B.mark(b); await c.say([fact(a, way[0]), STEP[b - a - way[0]]]); return; }
          B.clear(); await c.say(P.once); await c.say(P.walk); await B.walk(a, b); B.mark(b); await c.say(fact(a, b - a));
        },
      });
    };
    // ---- cách 2: đoán chỗ thang dừng
    const guessQ = ([a, d]) => () => {
      const e = a + d, B = board({ at: a, show: SHOW, hide: e, sign: trip(d) });
      return c.choice({
        key: `${d > 0 ? 'them' : 'bot'}-muoi-${a}`, label: `${a} ${d > 0 ? '+' : '−'} 10`, scene: B.el, options: nums(guessOpts(a, d, lv === 1), e),
        ask: () => c.say([P.at, N[a], d > 0 ? P.up : P.down]),
        explain: async o => { await c.say([P.chose, N[o.x]]); if (Math.abs(o.x - a) === 1) { await B.go(o.x); await c.say(P.just1); B.put(a); await c.nap(400); } else { B.hot(true); await c.say(P.keep); B.hot(false); } },
        brief: () => c.say(fact(a, d)), after: async () => { await fly(B, a, d); await c.say(lv === 1 ? (d > 0 ? P.add : P.sub) : P.know); },
      });
    };
    // Biết chỗ dừng, tìm chỗ xuất phát
    const startQ = ([e, d]) => () => {
      const a = e - d, B = board({ at: e, show: SHOW, sign: `<div class="DM-g">? ${btnText(d)}</div>` });
      return c.choice({
        key: `luc-dau-${d > 0 ? 'len' : 'xuong'}-${e}`, label: `? ${d > 0 ? '+' : '−'} 10 = ${e}`, scene: B.el, options: nums(guessOpts(e, -d), a),
        ask: () => c.say([d > 0 ? P.wasUp : P.wasDown, P.nowAt, N[e], P.first]),
        explain: async o => { await c.say([P.chose, N[o.x]]); await c.say(d > 0 ? P.undoUp : P.undoDown); if (Math.abs(o.x - e) === 1) await c.say(P.just1); },
        brief: () => c.say(fact(e, -d)), after: async () => { B.put(a); B.mark(a); await c.nap(700); await fly(B, a, d); await c.say(P.know); },
      });
    };
    // Hai bước: mười tầng, rồi một hoặc hai tầng
    const chainQ = ([a, d, s]) => () => {
      const m = a + d, e = m + s, B = board({ at: a, show: SHOW, sign: trip(d) + trip(s) });
      return c.choice({
        key: `hai-buoc-${a}-${d > 0 ? 'len' : 'xuong'}-${s > 0 ? 'them' : 'bot'}-${Math.abs(s)}`, label: `${a} ${d > 0 ? '+' : '−'} 10 ${s > 0 ? '+' : '−'} ${Math.abs(s)}`, scene: B.el, options: nums([e, m, a + s], e),
        ask: () => c.say([P.at, N[a], d > 0 ? P.c10 : P.cm10, STEP[s], P.end2]),
        explain: async o => { await c.say([P.chose, N[o.x]]); await c.say(o.x === m ? P.half : P.miss10); }, brief: () => c.say([fact(a, d), P.then]),
        after: async () => { await fly(B, a, d); for (let n = m; n !== e;) { n += Math.sign(s); await B.go(n); B.mark(n); await c.say(N[n]); } },
      });
    };
    // ---- cách 3: chạm hai số cách nhau mười
    const twinQ = () => {
      const { a, all } = twinSet(), B = board({ at: one([0, 20]), show: SHOW }), w = G.el('div', 'DM-w'), row = G.el('div', 'DM-r'); B.side.style.visibility = 'hidden'; w.append(row, B.el);
      const T = G.shuffle(all).map(n => { const el = G.el('button', '', n); row.appendChild(el); return { n, ok: n % 10 === a, el }; });
      return c.tap({
        key: 'cap-muoi-' + a, label: `Tìm cặp cách nhau mười: ${a} và ${a + 10}`, scene: w, targets: T, reshuffle: () => G.shuffle(T).forEach(t => row.appendChild(t.el)),
        ask: () => c.say(P.twin), explain: async t => { B.mark(t.n); await c.say([P.chose, N[t.n]]); await c.say(P.twinTip); B.clear(); if (!SHOW.includes(t.n)) B.plate[t.n].style.visibility = 'hidden'; }, brief: () => c.say(P.twinNo),
        found: async t => { B.mark(t.n); B.put(t.n); await c.say(N[t.n]); }, after: async () => { B.side.style.visibility = ''; await fly(B, a, 10); await c.say(P.know); },
      });
    };
    // Vé nào in sai: mọi vé phải đi đúng mười tầng
    const ticketQ = () => {
      const T = ticketSet(), B = board({ at: T[1].a, show: SHOW }), w = G.el('div', 'DM-w'), row = G.el('div', 'DM-r'), face = (a, b) => `${a}<span class="DM-ar">➜</span>${b}`; w.append(row, B.el);
      T.forEach(t => { t.el = G.el('button', 'tk', face(t.a, t.b)); }); G.shuffle(T).forEach(t => row.appendChild(t.el));
      return c.tap({
        key: `ve-sai-${T[0].a}-${T[0].b}`, label: `Tìm vé sai: ${T[0].a} đi mười tầng tới ${T[0].b}`, scene: w, targets: T, reshuffle: () => G.shuffle(T).forEach(t => row.appendChild(t.el)),
        ask: () => c.say(P.bad), explain: async t => { await c.say([P.from, N[t.a], P.to, N[t.b]]); await fly(B, t.a, t.b - t.a); B.clear(); await c.say(P.good); }, brief: t => c.say([fact(t.a, t.b - t.a), P.good]),
        found: async t => { await c.say(P.fixed); await fly(B, t.a, t.real - t.a); t.el.innerHTML = face(t.a, t.real); t.el.classList.add('fix'); }, after: () => c.say(P.keep),
      });
    };
    // Vé nào bấm nút nào
    const sortQ = () => c.sort({
      key: 've-nut', label: 'Chọn nút lên một, lên mười, xuống mười',
      bins: [1, 10, -10].map(d => ({ id: d, html: `<span>${btnText(d)}</span>` })), items: some(sortSet(), 4).map(t => ({ ...t, html: `<span>${t.a}<span class="DM-ar">➜</span>${t.b}</span>` })),
      ask: () => c.say(P.sort), show: t => c.say([P.from, N[t.a], P.to, N[t.b]]),
      explain: (t, b) => c.say(t.bin === -b.id ? (t.bin > 0 ? P.goUp : P.goDown) : t.bin === 1 ? P.near : P.same), brief: t => c.say(t.bin === 1 ? P.near : fact(t.a, t.bin)),
      placed: t => t.bin === 1 ? c.say(N[t.b]) : c.say(fact(t.a, t.bin)),
    });

    if (lv === 1) { const [a, b, x] = some(range(1, 9), 3), [d, e] = some(range(11, 19), 2); return [rideQ([a, a + 10]), guessQ([b, 10]), rideQ([d, d - 10]), guessQ([e, -10]), guessQ([x, 10])]; }
    if (lv === 2) { const r = one(RIDE2), g = G.shuffle([[one(UP), 10], [one(DOWN), -10]]); return [guessQ(g[0]), twinQ, rideQ(r, true), sortQ, guessQ(g[1]), rideQ(one(RIDE2.filter(q => (q[1] > q[0]) !== (r[1] > r[0]))), true)]; }
    const st = G.shuffle([[one(range(11, 20)), 10], [one(range(1, 10)), -10]]);      // một câu vừa lên, một câu vừa xuống
    return [startQ(st[0]), rideQ(one(RIDE3), true), ticketQ, chainQ(one(CHAIN)), rideQ(one(TRICK), true), startQ(st[1])];
  }

  G.Q.add({
    id: 'demmuoi', fresh: true, area: 'so', skill: 'so.demmuoi', trains: ['so.chuc', 'so.tia'],
    title: 'Thang Máy Mười Tầng', icon: '🛗', who: '🐰',
    story: h => `${h} ơi! Thang máy thần kỳ đi một chuyến là mười tầng đấy!`,
    goals: ['Mình đưa Thỏ lên, xuống mười tầng nhé.', 'Mình đoán xem thang dừng ở tầng nào nhé.', 'Thử thách khó đây! Mình bấm thật ít lần nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...N, ...UP.map(a => fact(a, 10)), ...DOWN.map(a => fact(a, -10))],
  });
})();


// ===== Nhiệm vụ "Đom Đóm Đêm Hè" (demnhanh) — nhìn nhanh biết mấy con, bắt vào lọ từng nhóm hai, năm, mười để đếm, đoán khoảng mấy rồi kiểm lại =====
(function () {
  const K = '#2b2140', N = G.NUM, cap = s => s[0].toUpperCase() + s.slice(1), any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], seq = n => Array.from({ length: n }, (_, i) => i);
  G.learn.SKILLS['so.nhomdem'] = 'Nhìn nhanh, đếm theo nhóm, ước lượng';

  // một con đom đóm; lớp b = nhóm thứ hai (đuôi xanh) khi giảng
  const FLY = `<svg viewBox="0 0 60 60"><circle class="g" cx="30" cy="36" r="27" opacity=".42"/><g fill="#dff1ff" stroke="${K}" stroke-width="2"><ellipse cx="17" cy="23" rx="11" ry="6.5" transform="rotate(28 17 23)"/><ellipse cx="43" cy="23" rx="11" ry="6.5" transform="rotate(-28 43 23)"/></g><ellipse class="g" cx="30" cy="38" rx="12" ry="14" stroke="${K}" stroke-width="2.5"/><circle cx="30" cy="20" r="9" fill="#4a3a6b" stroke="${K}" stroke-width="2.5"/><circle cx="26.5" cy="19" r="2.2" fill="#fff"/><circle cx="33.5" cy="19" r="2.2" fill="#fff"/></svg>`;
  const fly = (px, cls = '') => { const f = G.el('span', 'DD-f ' + cls, FLY); f.style.width = f.style.height = px + 'px'; return f; };
  const JAR = `<svg viewBox="0 0 112 136" preserveAspectRatio="none"><path d="M22 28H90Q106 38 106 56V114Q106 131 90 131H22Q6 131 6 114V56Q6 38 22 28Z" fill="#cfeaff" fill-opacity=".38" stroke="#e8f6ff" stroke-width="5"/><rect x="18" y="6" width="76" height="24" rx="8" fill="#c98a5a" stroke="${K}" stroke-width="4"/></svg>`;

  // hình xúc xắc trên lưới 3x3: [nhóm một, nhóm hai]
  const DICE = { 3: [[0, 4], [8]], 4: [[0, 6], [2, 8]], 5: [[0, 2, 6, 8], [4]], 6: [[0, 3, 6], [2, 5, 8]] };
  const parts = n => DICE[n] && n < 6 ? DICE[n].map(x => x.length) : n > 10 ? [10, n - 10] : [5, n - 5];

  const P = {
    quick: 'Con nhìn nhanh nhé!', big: 'Đèn sắp tắt, con nhìn nhanh nhé!', howmany: 'Có mấy con đom đóm?', eye: 'Muốn xem lại thì con chạm đôi mắt.',
    more: 'Có nhiều hơn thế.', less: 'Có ít hơn thế.', groups: 'Con nhìn từng nhóm nhỏ rồi gộp lại.', row: 'Hàng đầy có năm con.', frame: 'Khung đầy có mười con.',
    light: 'Con thắp lại cho đủ đom đóm nhé.', lightW: 'Con thắp chưa đúng số đom đóm.',
    catch: 'Con chạm hoặc khoanh đom đóm để bắt.', next: 'Đủ rồi thì con chạm lọ khác.', left: 'Ngoài trời còn đủ đom đóm cho một lọ nữa.', stop: 'Còn lẻ mấy con thì để ở ngoài.',
    jars: 'Con đếm mỗi lọ là một con rồi.', go: 'Con đếm tiếp nhé.', odd: 'Rồi con đếm thêm từng con lẻ.',
    ref: 'Lọ bên cạnh có năm con.', guess: 'Trên trời khoảng mấy con? Con đoán nhé.', far: 'Đoán thế thì nhiều quá.', near: 'Đoán thế thì ít quá.', gather: 'Đom đóm xếp thành từng nhóm năm con.', check: 'Mình đếm lại xem nhé.',
    bad: 'Có một lọ sai. Con tìm lọ đó nhé.', fine: 'Lọ này đúng năm con rồi.', badHas: 'Lọ này không phải năm con.',
    tagQ: 'Lọ nào ghi sai số?', tagOk: 'Số này đúng rồi.', tagW: 'Con đếm cách năm từ lọ đầu nhé.', tagFix: 'Mình sửa lại số cho đúng.',
    end: 'Đếm theo nhóm nhanh thật! Đom đóm cảm ơn con!',
  };
  const say1 = n => cap(N[n]) + '.', total = n => `Có ${N[n]} con đom đóm.`, why = n => { const [a, b] = parts(n); return `Con biết vì ${N[a]} thêm ${N[b]} là ${N[n]}.`; };
  const why6 = 'Con biết vì ba thêm ba là sáu.', each = k => `Mỗi lọ ${N[k]} con nhé.`, has = k => `Mỗi lọ có ${N[k]} con.`, over = k => `Lọ này nhiều hơn ${N[k]} con.`, under = k => `Lọ này chưa đủ ${N[k]} con.`, by = k => `Con đếm cách ${N[k]} nhé.`, about = n => `Vậy là khoảng ${N[n]} con.`;
  // ước lượng: số thật luôn gần đúng một mốc
  const NEAR = { 5: [4, 6], 10: [9, 11], 15: [14, 16], 20: [18, 19] };

  const CSS = `
.DD-col{display:flex;flex-direction:column;align-items:center;gap:14px}.DD-rw{display:flex;align-items:center;justify-content:center;gap:24px}
.DD-f{display:inline-block;position:relative;transition:opacity .35s,transform .4s,filter .3s;flex:none}.DD-f svg{width:100%;height:100%;display:block;overflow:visible}.DD-f .g{fill:#ffe14d}.DD-f.b .g{fill:#6dffb4}
.DD-f.up{transform:scale(1.28)}
.DD-off .DD-f{opacity:0}
.DD-sky{background:#1c2458;border:6px solid ${K};border-radius:32px;box-shadow:0 0 0 5px rgba(255,255,255,.25);position:relative}
.DD-grid{display:grid;padding:14px;gap:6px}.DD-grid i{display:flex;align-items:center;justify-content:center}
.DD-grid.fr{gap:0}.DD-grid.fr i{border:3px solid #7f8ad0}
.DD-look{width:150px;height:80px;border-radius:40px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 ${K};font-size:48px;line-height:1;display:flex;align-items:center;justify-content:center}
.DD-look.on{background:#ffe680}
.DD-c{border-radius:18px;background:#38427f;border:4px solid #8f9be0;display:flex;align-items:center;justify-content:center;padding:0}
.DD-c.on{background:#5b5a2c;border-color:#ffe14d}
.DD-field{width:800px;height:318px;touch-action:none;cursor:crosshair;overflow:visible}
.DD-field>.DD-f{position:absolute;margin:-31px 0 0 -31px;transition:left .45s,top .45s,transform .45s,opacity .2s;pointer-events:none}
.DD-field>.DD-f.in{transform:scale(.35);opacity:0;transition:left .45s,top .45s,transform .45s,opacity .15s .38s}
.DD-field>svg.ln{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.DD-jar{position:relative;width:116px;height:136px;background:none;border:0;padding:0;border-radius:26px;flex:none;font-family:inherit}
.DD-jar.ten{width:214px}
.DD-jar>svg{position:absolute;inset:0;width:100%;height:100%}
.DD-jar.sel{background:rgba(255,225,77,.42);box-shadow:0 0 0 6px #ffe14d}
.DD-in{position:absolute;left:10%;right:10%;top:25%;bottom:6%;display:flex;flex-wrap:wrap;align-content:center;justify-content:center}
.DD-in.g3{display:grid;grid-template-columns:repeat(3,1fr);place-items:center}
.DD-tag{position:absolute;left:50%;top:-10px;transform:translateX(-50%);min-width:64px;padding:0 8px;height:46px;line-height:40px;box-sizing:border-box;border-radius:14px;background:#fffaf0;border:4px solid ${K};font-size:34px;font-weight:900;color:${K};z-index:3;text-align:center}
.DD-big .DD-tag{height:62px;line-height:54px;font-size:46px;min-width:84px;top:-22px}
.DD-pan{padding:34px 26px 22px;display:flex;gap:18px;align-items:center;justify-content:center}
.DD-loose{display:grid;grid-template-columns:repeat(2,62px);gap:8px}
.q_demnhanh3 .Q-hit.found{outline-offset:6px}
.q_demnhanh3 .DD-jar.Q-lit{background:rgba(255,230,128,.75)!important}
.DD-est{width:600px;height:318px}.DD-est>.DD-f{position:absolute;margin:-28px 0 0 -28px;transition:left .7s,top .7s,opacity .35s,transform .3s}
.DD-est .bx{position:absolute;width:276px;height:92px;border-radius:24px;border:4px dashed #8f9be0;box-sizing:border-box;opacity:0;transition:opacity .4s}.DD-est.sort .bx{opacity:1}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#2f3b86"/><rect y="380" width="1280" height="420" fill="#46559f"/>${G.K3.stars(46, 420, 23)}<circle cx="1175" cy="400" r="46" fill="#fff3c0"/><circle cx="1157" cy="390" r="40" fill="#46559f"/><path d="M0 610Q220 520 460 600T900 590T1280 600V800H0Z" fill="#2d6a5a"/><path d="M0 690Q320 630 640 690T1280 680V800H0Z" fill="#235246"/><g stroke="#3f8a70" stroke-width="7" stroke-linecap="round" fill="none">${[40, 250, 1120, 1230].map(x => `<path d="M${x} 790Q${x - 6} 740 ${x - 26} 716M${x} 790Q${x + 2} 730 ${x + 8} 700M${x} 790Q${x + 12} 744 ${x + 34} 726"/>`).join('')}</g></svg>`;

  function rounds(c, lv) {
    // bảng hình: đèn sáng một lúc rồi tắt; nút đôi mắt xem lại bao nhiêu lần cũng được
    const eyes = (box, ms, ready = () => true) => {
      let k = 0, stay = false; const b = G.el('button', 'DD-look', '👀'); b.setAttribute('aria-label', 'Xem lại');
      const on = v => { box.classList.toggle('DD-off', !v); b.classList.toggle('on', v); };
      const flash = () => { const t = ++k; on(true); return G.sleep(ms).then(() => { if (t === k && !stay) on(false); }); };
      b.onclick = () => { if (!stay && ready()) { G.sfx('pop'); flash(); } }; on(false);
      return { b, flash, keep() { stay = true; k++; on(true); } };
    };
    const view = (n, dice, cell) => {
      const el = G.el('div', 'DD-col'), F = [[], []], [a] = dice ? [DICE[n][0].length] : parts(n);
      const grid = (cols, cells, at) => { const g = G.el('div', 'DD-sky DD-grid' + (dice ? '' : ' fr')); g.style.gridTemplateColumns = `repeat(${cols},${cell}px)`; seq(cells).forEach(i => { const s = G.el('i'); s.style.height = cell + 'px'; const p = at(i); if (p >= 0) { const f = fly(cell * .86); F[p].push(f); s.append(f); } g.append(s); }); el.append(g); };
      if (dice) grid(3, 9, i => DICE[n].findIndex(x => x.includes(i)));
      else for (let t = 0; t < (n > 10 ? 2 : 1); t++) grid(5, 10, i => i + t * 10 < n ? +(i + t * 10 >= a) : -1);
      const e = eyes(el, n > 10 ? 3200 : 2400), wrap = G.el('div', 'DD-col'); wrap.append(el, e.b);
      return { ...e, el: wrap, async parts() { e.keep(); F[1].forEach(f => f.classList.add('b')); for (const g of F) { g.forEach(f => f.classList.add('up')); G.sfx('pop'); await c.nap(650); g.forEach(f => f.classList.remove('up')); } } };
    };
    const hint = n => n > 10 ? P.frame : P.row, reason = (n, dice) => dice && n === 6 ? why6 : why(n);
    let told = false;
    const show = async (v, n, q) => { const f = v.flash(); await c.say(n > 10 ? P.big : P.quick); await c.guard(f); await c.say(q); if (!told) { told = true; await c.say(P.eye); } };

    const nhin = (n, dice) => () => {
      const v = view(n, dice, dice ? 92 : n > 10 ? 66 : 92), bad = lv === 1 ? [n - 2, n + 2] : [n - 1, n + 1];
      return c.choice({
        key: `nhin-${n}${dice ? 'x' : 'k'}`, label: `Nhìn nhanh ${n} con`, scene: v.el, options: [n, ...bad].map(x => ({ x, ok: x === n, cls: 'num', html: x })),
        ask: () => show(v, n, P.howmany), explain: async o => { v.keep(); await c.say(o.x < n ? P.more : P.less); await v.parts(); await c.say(dice ? P.groups : hint(n)); }, brief: async () => { await v.parts(); await c.say(reason(n, dice)); }, after: async () => { await v.parts(); await c.say(reason(n, dice)); },
      });
    };
    // thắp lại đúng số vừa thấy, ô nào cũng được
    const thap = (n, dice) => () => {
      const v = view(n, dice, dice ? 74 : 60); let C = [];
      const set = (b, on) => { b.classList.toggle('on', on); b.innerHTML = ''; if (on) b.append(fly(62)); }, num = () => C.filter(b => b.classList.contains('on')).length, order = dice ? DICE[n].flat() : seq(n), clear = () => C.forEach(b => set(b, false));
      return c.make({
        key: `thap-${n}${dice ? 'x' : 'k'}`, label: `Nhớ hình, thắp lại ${n} con`,
        build(host, api) { const w = G.el('div', 'DD-rw'), g = G.el('div', 'DD-sky DD-grid'), s = dice ? 88 : 78; g.style.gridTemplateColumns = `repeat(${dice ? 3 : 5},${s}px)`; C = seq(dice ? 9 : 10).map(() => { const b = G.el('button', 'DD-c'); b.style.height = s + 'px'; b.setAttribute('aria-label', 'Ô đèn'); g.append(b); return api.on(b, () => set(b, !b.classList.contains('on'))); }); w.append(v.el, g); host.append(w); },
        ready: () => num() > 0, check: () => num() === n || (num() < n ? 'more' : 'less'), reset: clear, wrong() { clear(); order.slice(1).forEach(i => set(C[i], true)); },
        async solve(fast) { clear(); for (const i of order) { set(C[i], true); if (!fast) { G.sfx('pop'); await c.nap(320); } } },
        ask: () => show(v, n, P.light), explain: async r => { await c.say([P.lightW, P[r]]); await v.parts(); await c.say(dice ? P.groups : hint(n)); }, brief: async r => { v.keep(); await c.say(P[r]); }, after: async () => { await v.parts(); await c.say(reason(n, dice)); },
      });
    };
    const jarEl = (n, k, tag = 'div') => { const j = G.el(tag, 'DD-jar' + (k > 5 ? ' ten' : ''), JAR + '<div class="DD-in"></div>'); fill(j, n, k); return j; };
    const fill = (j, n, k) => { const b = j.querySelector('.DD-in'), px = k > 5 ? (n > 10 ? 22 : 32) : n > 6 ? 18 : k === 2 && n < 5 ? 40 : 30; b.innerHTML = ''; seq(n).forEach(() => b.append(fly(px))); };
    const mark = (j, t) => { let e = j.querySelector('.DD-tag'); if (!e) { e = G.el('span', 'DD-tag'); j.append(e); } e.textContent = t; return e; };
    const scatter = (n, w, h) => any(seq(21), n).map(i => [(i % 7 + .5) * (w - 20) / 7 + 10 + (Math.random() - .5) * 18, (Math.floor(i / 7) + .5) * (h - 16) / 3 + 8 + (Math.random() - .5) * 18]);

    // bắt đom đóm vào lọ: chạm từng con, hoặc vẽ vòng khoanh cả nhóm. Lọ sáng là lọ đang nhận
    const lo = (k, n, J) => () => {
      const pos = scatter(n, 800, 306), where = pos.map(() => -1), odd = n % k; let field, F, jars, cur = 0, line;
      const cnt = j => where.filter(x => x === j).length, free = () => cnt(-1), pick = j => { cur = j; jars.forEach((e, i) => e.classList.toggle('sel', i === j)); };
      const put = (i, j) => {
        where[i] = j; const f = F[i]; f.classList.toggle('in', j >= 0); let [x, y] = pos[i];
        if (j >= 0) { const a = field.getBoundingClientRect(), b = jars[j].getBoundingClientRect(), z = a.width / field.offsetWidth || 1; x = (b.left + b.width / 2 - a.left) / z; y = (b.top + b.height / 2 - a.top) / z; }
        f.style.left = x + 'px'; f.style.top = y + 'px'; jars.forEach((e, q) => fill(e, cnt(q), k));
      };
      const inside = (p, [x, y]) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };
      const wire = () => {
        let id = null, L = [];
        const at = e => { const r = field.getBoundingClientRect(), z = r.width / field.offsetWidth || 1; return [(e.clientX - r.left) / z - 6, (e.clientY - r.top) / z - 6]; };
        const stop = () => { id = null; line.setAttribute('d', ''); };
        field.addEventListener('pointerdown', e => { if (id !== null || field.disabled) return; id = e.pointerId; L = [at(e)]; try { field.setPointerCapture(id); } catch (x) {} });
        field.addEventListener('pointermove', e => { if (e.pointerId !== id) return; L.push(at(e)); line.setAttribute('d', 'M' + L.map(p => p.map(Math.round).join(' ')).join('L')); });
        field.addEventListener('pointercancel', e => { if (e.pointerId === id) stop(); });
        field.addEventListener('pointerup', e => {
          if (e.pointerId !== id) return; stop(); if (field.disabled) return;
          const far = Math.max(...L.map(p => Math.hypot(p[0] - L[0][0], p[1] - L[0][1]))); let got;
          if (far > 40) got = seq(n).filter(i => where[i] < 0 && inside(L, pos[i]));
          else { const d = i => Math.hypot(pos[i][0] - L[0][0], pos[i][1] - L[0][1]); got = seq(n).filter(i => where[i] < 0 && d(i) < 52).sort((a, b) => d(a) - d(b)).slice(0, 1); }
          if (got.length) { G.sfx('pop'); got.forEach(i => put(i, cur)); }
        });
      };
      return c.make({
        key: `lo-${k}-${n}`, label: `Bắt ${n} con, mỗi lọ ${k}`,
        build(host, api) {
          const col = G.el('div', 'DD-col'), row = G.el('div', 'DD-rw'); col.style.gap = '22px'; field = G.el('div', 'DD-sky DD-field'); field.insertAdjacentHTML('beforeend', '<svg class="ln"><path fill="rgba(255,225,77,.18)" stroke="#ffe14d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 13"/></svg>'); line = field.querySelector('path');
          F = pos.map(() => { const f = fly(62); field.append(f); return f; }); api.ctl.add(field); field.classList.add('Q-ctl'); wire();
          // chạm lọ khác để đổi lọ; chạm lọ đang sáng thì một con bay ra
          jars = seq(J).map(j => { const e = jarEl(0, k, 'button'); e.setAttribute('aria-label', 'Lọ'); row.append(e); return api.on(e, () => { if (cur !== j) pick(j); else { const i = where.lastIndexOf(j); if (i >= 0) put(i, -1); } }); });
          col.append(field, row); host.append(col); pos.forEach((_, i) => put(i, -1)); pick(0);
        },
        ready: () => free() < n,
        check() { for (const j of seq(J)) { const x = cnt(j); if (x && x !== k) return { e: x > k ? 'over' : 'under', j }; } return free() < k || { e: 'left' }; },
        // lọ đúng thì giữ, chỉ thả lại lọ sai
        reset() { seq(J).filter(j => cnt(j) !== k).forEach(j => where.forEach((x, i) => { if (x === j) put(i, -1); })); pick(Math.max(0, seq(J).find(j => !cnt(j)) || 0)); },
        wrong() { where.forEach((_, i) => put(i, i <= k ? 0 : -1)); },
        async solve(fast) { for (const j of seq(Math.floor(n / k))) { pick(j); while (cnt(j) < k) { put(where.indexOf(-1), j); if (!fast) { G.sfx('pop'); await c.nap(k > 5 ? 130 : 220); } } } },
        ask: r => c.say([each(k), P.catch, ...(r ? [] : [P.next]), ...(odd ? [P.stop] : [])]),
        explain: r => r.e === 'left' ? c.lit(field, P.left) : c.lit(jars[r.j], (r.e === 'over' ? over : under)(k)), brief: () => c.say(each(k)),
        async after() { jars.forEach(e => e.classList.remove('sel')); await count(jars.filter((_, j) => cnt(j)), k, F.filter((_, i) => where[i] < 0)); await c.say(total(n)); },
      });
    };
    const count = async (jars, k, loose = []) => { let t = 0; for (const j of jars) { t += k; mark(j, t); G.sfx('pop'); await c.lit(j, say1(t)); } for (const f of loose) { f.classList.add('up', 'b'); G.sfx('pop'); await c.say(say1(++t)); } };

    const dem = (k, j, r = 0) => () => {
      const n = k * j + r, pan = G.el('div', 'DD-sky DD-pan'), jars = seq(j).map(() => { const e = jarEl(k, k); e.style.width = k > 5 ? '214px' : '132px'; e.style.height = '156px'; return e; }), box = G.el('div', 'DD-loose'), loose = seq(r).map(() => { const f = fly(62); box.append(f); return f; });
      pan.append(...jars); if (r) pan.append(box);
      return c.choice({
        key: `dem-${k}x${j}+${r}`, label: `Đếm cách ${k}: ${j} lọ${r ? ', lẻ ' + r : ''}`, scene: pan, options: [n, j + r, r ? n + one([1, -1]) : n - k > j ? n - k : n + k > 20 ? n - 1 : n + k].map((x, i) => ({ x, ok: !i, cls: 'num', html: x })),
        ask: () => c.say([has(k), P.howmany]),
        explain: async o => { await c.say(o.x === j + r ? [P.jars, has(k)] : [o.x < n ? P.more : P.less, by(k)]); await count(r ? jars : jars.slice(0, -1), k); await c.say(r ? P.odd : P.go); },
        brief: () => count(jars, k, loose), after: async () => { await count(jars, k, loose); await c.say(total(n)); },
      });
    };
    const doan = (a, opts) => () => {
      const n = one(a === 20 && opts.includes(15) ? [19] : NEAR[a]), f = G.el('div', 'DD-sky DD-est'), pos = scatter(n, 588, 306), g = seq(Math.ceil(n / 5));
      g.forEach(i => { const b = G.el('div', 'bx'); b.style.left = 12 + i % 2 * 288 + 'px'; b.style.top = 46 + (i >> 1) * 118 + 'px'; f.append(b); });
      const F = pos.map(([x, y]) => { const e = fly(56); e.style.left = x + 'px'; e.style.top = y + 'px'; f.append(e); return e; }), e = eyes(f, 3000), w = G.el('div', 'DD-rw'), s = G.el('div', 'DD-col'), jar = jarEl(5, 5); s.style.gap = '26px'; s.append(jar, e.b); w.append(f, s); let done = false;
      const sort = async () => { e.keep(); if (done) return; done = true; f.classList.add('sort'); F.forEach((x, i) => { const q = Math.floor(i / 5); x.style.left = 12 + q % 2 * 288 + 34 + i % 5 * 52 + 'px'; x.style.top = 46 + (q >> 1) * 118 + 46 + 'px'; }); G.sfx('pop'); await c.nap(800); };
      return c.choice({
        key: `doan-${n}`, label: `Đoán khoảng mấy: ${n} con`, scene: w, options: opts.map(x => ({ x, ok: x === a, cls: 'num', html: x })),
        ask: async () => { const t = e.flash(); await c.lit(jar, P.ref); await c.guard(t); await c.say(P.guess); },
        explain: async o => { await c.say(o.x > a ? P.far : P.near); await sort(); await c.say(P.gather); }, brief: async o => { await sort(); await c.say([total(n), about(a)]); },
        after: async () => { await sort(); await c.say(P.check); for (const q of g) { const m = F.slice(q * 5, q * 5 + 5); if (m.length < 5) break; m.forEach(x => x.classList.add('up')); G.sfx('pop'); await c.say(say1(q * 5 + 5)); m.forEach(x => x.classList.remove('up')); } await c.say([total(n), about(a)]); },
      });
    };
    const big = (n, spots) => { const j = jarEl(0, 5, 'button'), b = j.querySelector('.DD-in'); j.style.width = '162px'; j.style.height = '208px'; if (spots) { b.classList.add('g3'); seq(9).forEach(i => { const s = G.el('span'); s.style.cssText = 'width:42px;height:46px'; if (spots.includes(i)) s.append(fly(44)); b.append(s); }); } return j; };
    const FIVE = [[0, 2, 4, 6, 8], [0, 1, 2, 3, 5], [1, 3, 4, 5, 7], [0, 2, 3, 5, 7], [1, 3, 5, 6, 8]], OFF = { 4: [[0, 2, 6, 8], [1, 3, 5, 7], [0, 2, 4, 7]], 6: [[0, 2, 3, 5, 6, 8], [0, 1, 2, 6, 7, 8], [0, 2, 3, 4, 5, 7]] };
    const khac = m => () => {
      const pan = G.el('div', 'DD-sky DD-pan DD-big'), T = G.shuffle([{ s: one(OFF[m]), ok: true }, ...any(FIVE, 3).map(s => ({ s }))]).map(t => { const el = big(5, t.s); pan.append(el); return { el, ok: !!t.ok }; });
      return c.tap({ key: `khac-${m}`, label: `Tìm lọ có ${m} con thay vì 5`, scene: pan, targets: T, reshuffle: () => G.shuffle(T).forEach(t => pan.append(t.el)), ask: () => c.say([has(5), P.bad]), explain: t => c.lit(t.el, P.fine), after: () => c.lit(T.find(t => t.ok).el, [P.badHas, total(m)]) });
    };
    const nhan = (i, d) => () => {
      const pan = G.el('div', 'DD-sky DD-pan DD-big'), T = seq(4).map(x => { const el = big(5, FIVE[0]); mark(el, 5 * (x + 1) + (x === i ? d : 0)); pan.append(el); return { el, ok: x === i, v: 5 * (x + 1) }; });
      return c.tap({ key: `nhan-${5 * i + 5 + d}`, label: `Đếm cách 5, tìm số sai: ${5 * i + 5 + d}`, scene: pan, targets: T, ask: () => c.say([by(5), P.tagQ]), explain: t => c.lit(t.el, [P.tagOk, P.tagW]), brief: () => c.say(by(5)), after: async () => { await c.say(P.tagFix); await count(T.map(t => t.el), 5); } });
    };

    if (lv === 1) { const [a, b, d] = any([3, 4, 5, 6], 3); return [nhin(a, true), thap(b, true), lo(2, one([6, 8]), 4), nhin(d, true), doan(one([5, 20]), [5, 20])]; }
    if (lv === 2) { const [a, b] = any([6, 7, 8, 9], 2), ten = one([0, 1]); return [nhin(a), lo(ten ? 10 : 5, ten ? 20 : 15, ten ? 2 : 3), dem(...one([[2, 3], [2, 4], [2, 5]])), thap(b), dem(...(ten ? one([[5, 3], [5, 4]]) : one([[10, 2], [5, 4]]))), doan(one([5, 10, 20]), [5, 10, 20])]; }
    return [nhin(one(seq(8)) + 11), lo(5, one([11, 12, 13, 16, 17]), 4), khac(one([4, 6])), dem(5, one([2, 3]), one([2, 3, 4])), nhan(...one([[1, 1], [1, -1], [2, 1], [2, -1], [3, -1]])), doan(one([10, 15, 20]), [10, 15, 20])];
  }

  G.Q.add({
    id: 'demnhanh', fresh: true, area: 'so', skill: 'so.nhomdem', trains: ['so.tia', 'so.tach', 'so.chuc'],
    title: 'Đom Đóm Đêm Hè', icon: '🌌', who: FLY.replace('<svg ', '<svg style="width:1em;height:1em;vertical-align:-.12em" ').replace(/class="g"/g, 'fill="#ffcf1f"'),
    story: h => `${h} ơi, đêm nay đom đóm bay đầy trời!`,
    goals: ['Mình nhìn nhanh xem có mấy con nhé.', 'Mình bắt đom đóm thành từng nhóm rồi đếm nhé.', 'Thử thách khó đây! Mình đếm nhóm và tìm lọ sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), why6, ...seq(16).map(i => i + 3).filter(n => n !== 10).map(why), ...seq(19).map(i => say1(i + 2)), ...seq(17).map(i => i + 4).filter(n => n !== 5 && n !== 7).map(total), ...[2, 5, 10].flatMap(k => [each(k), has(k), over(k), under(k), by(k)]), ...[5, 10, 15, 20].map(about)])],
  });
})();


// ===== Nhiệm vụ "Dây Đèn Quy Luật" (denday) — mắc tiếp dây đèn: nhóm lặp lại, số cách đều, tìm bóng sai, tự nghĩ quy luật =====
(function () {
  const K = '#2b2140', N = G.NUM, L = `stroke="${K}" stroke-width="5" stroke-linejoin="round"`;
  const any = l => l[Math.random() * l.length | 0], range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // ---- bóng đèn: mỗi màu một dáng riêng, khung 100x130
  const COL = {
    do: ['đỏ', '#ff4d57', `<circle cx="50" cy="76" r="37" fill="#ff4d57" ${L}/>`],
    vang: ['vàng', '#ffd23f', `<path d="M50 34l13 26 29 4-21 21 5 30-26-14-26 14 5-30L8 64l29-4z" fill="#ffd23f" ${L}/>`],
    xanh: ['xanh', '#46a6ff', `<path d="M50 26C58 46 86 62 86 86a36 34 0 0 1-72 0C14 62 42 46 50 26z" fill="#46a6ff" ${L}/>`],
    tim: ['tím', '#b07bff', `<path d="M27 36H73L88 75 73 114H27L12 75z" fill="#b07bff" ${L}/><path d="M12 75H88" ${L}/>`],
  };
  const name = x => COL[x][0], CS = Object.keys(COL);
  const cap = `<rect x="38" y="4" width="24" height="30" rx="5" fill="#6b6685" ${L}/>`;
  function bulb(x) {
    if (x == null) return `${cap}<circle cx="50" cy="78" r="36" fill="#ffffff" fill-opacity=".18" stroke="#fff" stroke-width="6" stroke-dasharray="13 9"/>`;
    if (typeof x === 'number') return `<circle cx="50" cy="78" r="50" fill="#ffd98a" opacity=".3"/>${cap}<rect x="9" y="38" width="82" height="80" rx="26" fill="#fff3c9" ${L}/><text x="50" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="${K}">${x}</text>`;
    return `<circle cx="50" cy="76" r="52" fill="${x === 'vang' ? '#ff9d2e' : COL[x][1]}" opacity=".32"/>${cap}${COL[x][2]}<ellipse cx="36" cy="66" rx="7" ry="11" fill="#fff" opacity=".8" transform="rotate(24 36 66)"/>`;
  }
  const svg = x => `<svg viewBox="0 0 100 130">${bulb(x)}</svg>`;

  // ---- dây đèn treo giữa hai cột. seq: màu, số, hoặc null (đui trống)
  function wire(seq, o = {}) {
    const W = o.w || 820, n = seq.length, big = n < 6, step = Math.min((W - 60) / n, big ? 142 : 116), bw = Math.min(step - 4, o.size || (big ? 122 : 94)), sag = o.sag || 46, H = o.h || (big ? 290 : 236), x0 = (W - step * n) / 2;
    const cx = i => x0 + step * (i + .5), cy = i => 12 + sag * (1 - ((cx(i) - W / 2) / (W / 2)) ** 2);
    const el = G.el('div', 'DDY-wire', `<svg class="DDY-line" viewBox="0 0 ${W} ${H}">${[3, W - 19].map(x => `<rect x="${x}" y="3" width="16" height="${H - 6}" rx="7" fill="#a9713f" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M12 14Q${W / 2} ${14 + 2 * sag} ${W - 12} 14" fill="none" stroke="${K}" stroke-width="10"/><path d="M12 14Q${W / 2} ${14 + 2 * sag} ${W - 12} 14" fill="none" stroke="#7fb07a" stroke-width="5"/></svg>`);
    el.style.width = W + 'px'; el.style.height = H + 'px';
    const me = { el, seq: [...seq], b: seq.map((x, i) => { const e = G.el(o.tag || 'div', 'DDY-b', svg(x)); e.style.cssText = `left:${cx(i) - bw / 2}px;top:${cy(i) - 4}px;width:${bw}px;height:${bw * 1.3}px`; el.appendChild(e); return e; }) };
    me.set = (i, x) => { me.seq[i] = x; me.b[i].innerHTML = svg(x); };
    // khoanh nhóm từ bóng i, dài k
    me.group = (i, k, cls = '') => { const a = Math.min(cy(i), cy(i + k - 1)) - 8, z = Math.max(...range(k, j => cy(i + j))) + bw * 1.3 + 4, g = G.el('div', 'DDY-g ' + cls); g.style.cssText = `left:${cx(i) - step / 2 + 1}px;width:${step * k - 2}px;top:${a}px;height:${z - a}px`; el.appendChild(g); return g; };
    me.arc = (i, t) => { const a = G.el('div', 'DDY-arc', t); a.style.cssText = `left:${(cx(i) + cx(i + 1)) / 2}px;top:${(cy(i) + cy(i + 1)) / 2 + bw * 1.3 + 2}px`; el.appendChild(a); return a; };
    me.clear = () => el.querySelectorAll('.DDY-g:not(.keep),.DDY-arc').forEach(e => e.remove());
    return me;
  }
  const mini = (seq, w) => `<svg viewBox="0 0 ${seq.length * 100} 150" style="width:${w}px"><path d="M-10 12H${seq.length * 100 + 10}" stroke="#5f8f5a" stroke-width="9"/>${seq.map((x, i) => `<g class="m" transform="translate(${i * 100} 8)">${bulb(x)}</g>`).join('')}</svg>`;

  const KIND = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2] };
  const unitOf = (kind, cols = G.shuffle([...CS])) => KIND[kind].map(i => cols[i]);
  const rep = (u, n) => range(n, i => u[i % u.length]);

  const P = {
    next: 'Bóng đèn tiếp theo là bóng nào?', lost: 'Đặt vào đây thì nhóm bị lệch rồi.', group: 'Mình đọc từng nhóm nhé.', again: 'Hết một nhóm thì lặp lại từ đầu.', know: 'Con biết vì nhóm này lặp lại.',
    fill: 'Con mắc tiếp đèn cho đúng quy luật nhé.', how: 'Chạm vào bóng để mắc lên dây. Mắc nhầm thì chạm để gỡ ra.', off: 'Bóng này chưa đúng quy luật.', bright: 'Cả dây đèn sáng đều rồi!',
    even: 'Dây đèn nào có nhóm lặp lại đều?', messy: 'Dây này lộn xộn, không có nhóm nào lặp lại.', same: 'Con tìm dây có các nhóm giống hệt nhau nhé.',
    unit: 'Nhóm nào lặp lại để thành dây đèn này?', chosen: 'Con chọn nhóm này.', stop: 'Mình ướm lên dây. Đến đây thì bị lệch rồi.', first: 'Con xem dây đèn bắt đầu bằng những bóng nào nhé.',
    num: 'Đèn tiếp theo là số mấy?', mid: 'Đèn ở giữa bị mất số. Đó là số mấy?', pick: 'Con chọn', small: 'Số này hơi nhỏ.', large: 'Số này hơi lớn.', gap: 'Mình xem các số thay đổi thế nào nhé.', on: 'Con làm giống như vậy cho chỗ trống nhé.', is: 'Đúng rồi, đây là số',
    road2: 'Trên phố, cứ hai đèn thì đèn thứ hai sáng. Con thắp tiếp nhé.', road5: 'Trên phố, cứ năm đèn thì đèn thứ năm sáng. Con thắp tiếp nhé.', lamp: 'Con chạm đèn số', count: 'Đèn này không sáng. Mình đếm giữa hai đèn sáng nhé.', cont: 'Con đếm tiếp như thế nhé.',
    grow: 'Các cột đèn thay đổi đều nhau. Cột cuối có mấy bóng?', bug: 'Có một bóng mắc sai quy luật. Con tìm bóng đó nhé.', fine: 'Bóng này đúng chỗ rồi.', cmp: 'Con so từng nhóm với nhóm đầu nhé.', fixed: 'Mình thay bóng đúng vào. Dây đèn lại đều rồi!',
    bugN: 'Các số cách đều nhau, nhưng có một số sai. Con tìm số đó nhé.', fineN: 'Số này đúng chỗ rồi.', jump: 'Con tìm chỗ nào không như vậy nhé.', fixN: 'Số đúng phải là',
    copy: 'Con làm dây dưới theo quy luật dây trên, bằng màu khác nhé.', diff: 'Bóng này chưa giống quy luật của dây trên.', AB: 'Dây trên cứ một bóng màu này, rồi một bóng màu kia.', AAB: 'Dây trên có hai bóng cùng màu, rồi một bóng màu khác.', ABB: 'Dây trên có một bóng, rồi hai bóng cùng màu khác.', copied: 'Màu khác nhau mà quy luật vẫn giống nhau!',
    own: 'Con tự nghĩ một nhóm ba bóng, rồi lặp lại cho hết dây nhé.', one: 'Dây này chỉ có một màu. Con dùng từ hai màu trở lên nhé.', mine: 'Bóng này chưa giống nhóm đầu. Nhóm đầu của con là', wow: 'Con tự nghĩ ra quy luật rồi! Nhóm của con là',
    end: 'Cả phố sáng rực rồi! Con giỏi tìm quy luật lắm!',
  };
  const chose = x => `Con chọn bóng ${name(x)}.`;
  const by = k => k > 0 ? `Mỗi lần thêm ${N[k]}.` : `Mỗi lần bớt ${N[-k]}.`, why = k => `Con biết vì mỗi lần ${k > 0 ? 'thêm' : 'bớt'} ${N[Math.abs(k)]}.`, sign = k => (k > 0 ? '+' : '−') + Math.abs(k);

  const CSS = `
.DDY-wire{position:relative;flex:none}
.DDY-line{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.DDY-b{position:absolute;z-index:3;background:none;border:0;padding:0;transition:transform .25s}
.DDY-b svg,.DDY-pal svg,.DDY-lamp svg{width:100%;height:100%;overflow:visible;display:block;pointer-events:none}
.DDY-b.hop,.DDY-lamp.hop{transform:translateY(-12px) scale(1.15);z-index:5}
.DDY-b.over{transform:scale(1.2)}
.DDY-b.no{animation:K3-shake .45s 2}
.DDY-b.off:after{content:"";position:absolute;inset:14% -6% -6%;border:7px solid #ff5a5a;border-radius:30px}
.DDY-g{position:absolute;z-index:2;border:6px solid #ffe680;border-radius:28px;background:rgba(255,230,128,.2);box-sizing:border-box;animation:K3-swap .3s}
.DDY-g.keep{border:5px dashed #cfd8ff;background:rgba(255,255,255,.08);animation:none}
.DDY-g.keep.f{border:6px solid #ffe680}
.DDY-arc{position:absolute;z-index:4;margin-left:-37px;width:74px;height:48px;border-radius:24px;background:#7ed957;border:4px solid ${K};font-size:32px;font-weight:900;line-height:40px;text-align:center;box-sizing:border-box;animation:K3-swap .3s}
.q_denday3 .K3-card.pic{height:206px;width:190px}
.q_denday3 .K3-card.pic .K3-p{width:128px;height:166px}
.q_denday3 .K3-card.DDY-w{width:400px;height:166px;padding:0;background:#3a3f7d}
.q_denday3 .K3-card.DDY-u{width:252px;min-width:0;height:166px;padding:0;background:#3a3f7d}
.q_denday3 .K3-card.DDY-w.bad,.q_denday3 .K3-card.DDY-u.bad{background:#a34a6c}
.q_denday3 .K3-card.DDY-w.ok,.q_denday3 .K3-card.DDY-u.ok{background:#3f8a4d}
.q_denday3 .K3-cards{align-items:center}
.q_denday3 .Q-hit.g-locked{opacity:1;filter:none}
.DDY-card svg{overflow:visible;display:block}
.DDY-pal{width:112px;height:128px;border-radius:28px;background:#4a5096;border:5px solid #fff;padding:8px 16px;box-sizing:border-box;position:relative}
.DDY-road{display:grid;gap:26px 2px}
.DDY-lamp{position:relative;background:none;border:0;padding:0;transition:transform .25s}
.DDY-cols{display:flex;align-items:flex-end;gap:26px;padding:0 0 4px}
.DDY-col{width:120px;display:flex;flex-direction:column-reverse;align-items:center;gap:3px}
.DDY-col b{width:92px;height:62px;border-radius:20px;background:#fff3c9;border:5px solid ${K};font-size:42px;line-height:52px;text-align:center;box-sizing:border-box;margin-top:5px}
.DDY-col i{width:30px;height:30px;border-radius:50%;background:#ffd23f;border:3px solid ${K};box-shadow:0 0 9px #ffd23f;box-sizing:border-box}
.DDY-col i.new{background:#7ed957;box-shadow:0 0 12px #7ed957}
.DDY-col i.gone{background:none;border:3px dashed #ff9aa8;box-shadow:none}
`;
  const house = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/><path d="M${x - 14} ${y}L${x + w / 2} ${y - 60}L${x + w + 14} ${y}z" fill="#1d1f4d"/>${[0, 1].map(i => `<rect x="${x + w * (.18 + i * .4)}" y="${y + 26}" width="${w * .22}" height="34" rx="5" fill="#ffd98a"/>`).join('')}`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ddySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23265f"/><stop offset=".7" stop-color="#5a4f9e"/><stop offset="1" stop-color="#a06fae"/></linearGradient></defs><rect width="1280" height="800" fill="url(#ddySky)"/>${G.K3.stars(70, 460, 11)}<path d="M196 138A52 52 0 1 0 240 208A44 44 0 1 1 196 138z" fill="#fff3c9"/><path d="M0 560Q320 470 640 550T1280 520V800H0z" fill="#3b3a7a"/>${house(20, 500, 120, 170, '#34346f')}${house(170, 540, 100, 130, '#403c80')}${house(1010, 520, 110, 150, '#403c80')}${house(1140, 480, 120, 190, '#34346f')}<path d="M0 650Q640 610 1280 650V800H0z" fill="#2c4a5e"/><path d="M0 718Q640 684 1280 718V800H0z" fill="#3a5f6b"/></svg>`;

  function rounds(c, lv) {
    const hop = async (els, t) => { els = [].concat(els); els.forEach(e => e.classList.add('hop')); if (t) await c.say(t); else await c.nap(130); els.forEach(e => e.classList.remove('hop')); };
    const chant = async (w, from, to) => { for (let i = from; i < to; i++) if (w.seq[i] != null) await hop(w.b[i], name(w.seq[i])); };
    const wave = async w => { for (const e of w.b) await hop(e); };
    // khoanh và đọc từng nhóm của dây
    const groups = async (w, len, n) => { for (let i = 0; i < n; i += len) { w.group(i, Math.min(len, w.seq.length - i)); await chant(w, i, Math.min(i + len, n)); } };
    const reason = async (w, len) => { w.clear(); w.group(0, len); await c.say(P.know); await chant(w, 0, len); w.clear(); };
    const box = html => { const d = G.el('div', 'Q-stack'); d.append(...[].concat(html)); return d; };

    // bóng tiếp theo
    const nextQ = (kind, n) => () => {
      const cols = G.shuffle([...CS]), u = unitOf(kind, cols), ans = u[n % u.length], w = wire([...rep(u, n), null]);
      const opts = [ans, ...G.shuffle([...new Set(u)].filter(x => x !== ans)), ...cols.filter(x => !u.includes(x))].slice(0, lv === 1 ? 2 : 3);
      return c.choice({
        key: 'tiep-' + kind.toLowerCase(), label: `Quy luật ${kind}: bóng tiếp theo`, scene: box(w.el),
        options: opts.map(x => ({ x, ok: x === ans, cls: 'pic', html: `<span class="K3-p">${svg(x)}</span>` })),
        ask: async () => { if (lv === 1) await chant(w, 0, n); await c.say(P.next); },
        explain: async o => { await c.say(chose(o.x)); w.set(n, o.x); w.b[n].classList.add('no', 'off'); await c.say(P.lost); w.b[n].classList.remove('no', 'off'); w.set(n, null); await c.say(P.group); await groups(w, u.length, n); await c.say(P.again); w.clear(); },
        brief: async () => { await groups(w, u.length, n); w.clear(); },
        after: async () => { w.set(n, ans); G.sfx('pop'); await reason(w, u.length); },
      });
    };

    // khung chung cho các dây bé tự mắc: hole = các đui trống, bad(w) = vị trí sai đầu tiên hoặc -1
    function hang({ key, label, w, hole, pal, bad, good, wrong, top, ask, explain, after }) {
      const clearFrom = i => hole.forEach(h => { if (h >= i) w.set(h, null); });
      const put = (i, x) => { w.set(i, x); w.b[i].classList.remove('off'); };
      return c.make({
        key, label,
        build(host, api) {
          if (top) host.append(top.el); host.append(w.el); host.style.gap = '6px';
          hole.forEach(i => api.on(w.b[i], () => put(i, null)));
          pal.forEach(x => { const p = G.el('button', 'DDY-pal', svg(x)); api.row.appendChild(p); api.drag(p, { targets: () => hole.map(i => w.b[i]), drop: t => { if (t) put(w.b.indexOf(t), x); }, tap: () => { const i = hole.find(h => w.seq[h] == null); if (i != null) put(i, x); } }); });
        },
        ready: () => hole.every(i => w.seq[i] != null),
        check: () => { const i = bad(w); return i < 0 ? true : { i }; },
        reset: () => { w.clear(); const i = bad(w); if (i >= 0) clearFrom(i); },      // giữ lại phần bé làm đúng
        solve: async fast => { const g = good(w); for (const i of hole) { if (fast) put(i, g[i]); else if (w.seq[i] !== g[i]) { put(i, g[i]); G.sfx('pop'); await hop(w.b[i], name(g[i])); } } },
        wrong: () => { const g = wrong || good(w).map((x, i) => i === hole[1] ? pal.find(p => p !== x) : x); hole.forEach(i => put(i, g[i])); },
        ask, explain: async r => { if (r.i < w.b.length) w.b[r.i].classList.add('no', 'off'); await explain(r.i); w.b.forEach(e => e.classList.remove('no', 'off')); }, brief: async r => { if (r.i < w.b.length) w.b[r.i].classList.add('no', 'off'); await c.nap(900); w.b.forEach(e => e.classList.remove('no', 'off')); },
        after: async () => { w.clear(); await wave(w); await after(); w.clear(); },
      });
    }
    const fillQ = kind => () => {
      const cols = G.shuffle([...CS]), u = unitOf(kind, cols), len = u.length, n = 6, all = rep(u, n + len), w = wire([...rep(u, n), ...u.map(() => null)], { tag: 'button' });
      return hang({
        key: 'mac-' + kind.toLowerCase(), label: `Quy luật ${kind}: tự mắc tiếp`, w, hole: range(len, i => n + i), pal: G.shuffle(cols.slice(0, lv === 1 ? 2 : 3)),
        bad: () => w.seq.findIndex((x, i) => x !== all[i]), good: () => all,
        ask: async () => { if (lv === 1) await chant(w, 0, n); await c.say([P.fill, P.how]); },
        explain: async i => { await c.say([chose(w.seq[i]), P.off]); await c.say(P.group); await groups(w, len, n); await c.say(P.again); },
        after: async () => { await c.say(P.bright); await reason(w, len); },
      });
    };

    // dây nào lặp lại đều (mức 1)
    const evenQ = () => {
      const [a, b] = G.shuffle([...CS]), mk = s => [...s].map(x => x === 'A' ? a : b), good = any(['ABABAB', 'AABAAB']);
      return c.choice({
        key: 'day-deu', label: 'Chọn dây có quy luật',
        options: [good, any(['ABBABA', 'AABABB', 'AAABAB'])].map((s, i) => ({ s, ok: !i, cls: 'DDY-w', html: `<span class="DDY-card">${mini(mk(s), 350)}</span>` })),
        ask: () => c.say(P.even),
        explain: async () => { await c.say(P.messy); await c.say(P.same); },
        after: async card => { await c.say(P.know); for (const x of mk(good).slice(0, good === 'ABABAB' ? 2 : 3)) await c.say(name(x)); },
      });
    };
    // nhóm nào lặp lại (mức 2): ướm nhóm bé chọn lên dây, dừng ở chỗ lệch
    const unitQ = kind => () => {
      const [a, b, d] = G.shuffle([...CS]), u = unitOf(kind, [a, b, d]), w = wire(rep(u, 9));
      const opts = [u, [a, b], kind === 'ABC' ? [a, d, b] : [a, a, b]];
      return c.choice({
        key: 'nhom-' + kind.toLowerCase(), label: `Quy luật ${kind}: tìm nhóm lặp lại`, scene: box(w.el),
        options: opts.map((s, i) => ({ s, ok: !i, cls: 'DDY-u', html: `<span class="DDY-card">${mini(s, s.length * 70)}</span>` })),
        ask: () => c.say(P.unit),
        explain: async o => {
          await c.say(P.chosen); for (const x of o.s) await c.say(name(x));
          const at = rep(o.s, 9).findIndex((x, i) => x !== w.seq[i]);
          w.group(0, at + 1); w.b[at].classList.add('no', 'off'); await c.say(P.stop); w.b[at].classList.remove('no', 'off'); w.clear(); await c.say(P.first);
        },
        brief: async () => { await groups(w, 3, 9); w.clear(); },
        after: () => reason(w, 3),
      });
    };

    // dãy số: hole = chỗ trống (cuối dây hoặc giữa dây)
    const numQ = (s, k, n, hole) => () => {
      const all = range(n, i => s + i * k), ans = all[hole], mid = hole < n - 1, w = wire(all.map((x, i) => i === hole ? null : x));
      const near = mid ? [ans - 1, ans + 1] : k === 5 ? [ans - 4, ans - 2] : [ans - 1, ans + 1];
      const arcs = async talk => { for (let i = 1; i < n; i++) if (i !== hole) { if (i - 1 !== hole) w.arc(i - 1, sign(k)); if (talk) await hop(w.b[i], N[all[i]]); } };
      return c.choice({
        key: `so-${s}-${k > 0 ? 'them' : 'bot'}-${Math.abs(k)}`, skill: 'so.tia', label: `Dãy số ${all.map((x, i) => i === hole ? '?' : x).join(', ')}`, scene: box(w.el),
        options: [ans, ...near].map(x => ({ x, ok: x === ans, cls: 'num', html: x })),
        ask: () => c.say(mid ? P.mid : P.num),
        explain: async o => { await c.say([P.pick, N[o.x], o.x < ans ? P.small : P.large]); await c.say(P.gap); if (hole) await hop(w.b[0], N[s]); await arcs(true); await c.say(by(k)); await c.say(P.on); w.clear(); },
        brief: async () => { await arcs(false); await c.say(by(k)); w.clear(); },
        after: async () => { w.set(hole, ans); for (let i = 1; i < n; i++) w.arc(i - 1, sign(k)); await hop(w.b[hole], [P.is, N[ans]]); await c.say(why(k)); },
      });
    };
    // phố đèn 1..n: thắp tiếp các đèn cách đều
    const roadQ = (k, n, lit) => () => {
      const road = G.el('div', 'DDY-road'), per = n / 2, wd = n > 12 ? 80 : 104; road.style.gridTemplateColumns = `repeat(${per},${wd}px)`;
      const face = (i, on) => `<svg viewBox="0 0 100 150"><path d="M50 100V146M28 146H72" stroke="#c99a63" stroke-width="10" stroke-linecap="round"/>${on ? '<circle cx="50" cy="56" r="60" fill="#ffd23f" opacity=".35"/>' : ''}<path d="M22 22L50 4L78 22z" fill="#6b6685" ${L}/><rect x="8" y="20" width="84" height="80" rx="22" fill="${on ? '#ffd23f' : '#a9aed6'}" ${L}/><text x="50" y="79" text-anchor="middle" font-size="52" font-weight="900" fill="${K}">${i}</text></svg>`;
      const T = range(n, i => { const v = i + 1, on = v % k === 0 && v <= k * lit, el = G.el(on ? 'div' : 'button', 'DDY-lamp', face(v, on)); el.style.height = wd * 1.5 + 'px'; road.appendChild(el); return { el, v, on, ok: v % k === 0 }; });
      const count = async () => { const a = k * (lit - 1); await hop(T[a - 1].el, N[a]); for (let i = 1; i <= k; i++) await hop(T[a + i - 1].el, N[a + i]); };
      return c.tap({
        key: 'pho-' + k, skill: 'so.tia', label: `Thắp đèn cách ${k}, từ 1 đến ${n}`, scene: box(road), targets: T.filter(t => !t.on),
        ask: () => c.say(P['road' + k]),
        found: async t => { t.el.innerHTML = face(t.v, true); await c.say(N[t.v]); },
        explain: async t => { await c.say([P.lamp, N[t.v]]); await c.say(P.count); await count(); await c.say(by(k)); await c.say(P.cont); },
        brief: count,
        after: async () => { for (const t of T) if (t.ok) await hop(t.el, N[t.v]); await c.say(why(k)); },
      });
    };

    // cột đèn tăng, giảm đều (mức 3)
    const growQ = (s, k) => () => {
      const v = range(4, i => s + i * k), ans = v[3], host = G.el('div', 'DDY-cols'), cols = [];
      const draw = (x, e, was) => { e.innerHTML = `<b>${x == null ? '?' : x}</b>` + range(Math.max(x || 0, was || 0), i => `<i class="${was == null ? '' : i >= x ? 'gone' : i >= was ? 'new' : ''}"></i>`).join(''); };
      v.forEach((x, i) => { const e = G.el('div', 'DDY-col'); draw(i < 3 ? x : null, e); host.appendChild(e); cols.push(e); });
      const show = async () => { for (const i of [1, 2]) { draw(v[i], cols[i], v[i - 1]); G.sfx('pop'); await c.nap(500); } await c.say(by(k)); };
      const plain = () => [1, 2].forEach(i => draw(v[i], cols[i]));
      const sc = box(host); sc.style.justifyContent = 'flex-end';
      return c.choice({
        key: `cot-${s}-${k > 0 ? 'them' : 'bot'}-${Math.abs(k)}`, label: `Cột đèn ${v.slice(0, 3).join(', ')}, ?`, scene: sc,
        options: [ans, ans + 1, ans - 1].map(x => ({ x, ok: x === ans, cls: 'num', html: x })),
        ask: () => c.say(P.grow),
        explain: async o => { await c.say([P.pick, N[o.x], o.x < ans ? P.small : P.large]); await c.say(P.gap); await show(); await c.say(P.on); plain(); },
        brief: async () => { await show(); plain(); },
        after: async () => { draw(ans, cols[3], v[2]); G.sfx('pop'); await c.say([P.is, N[ans]]); await c.say(why(k)); },
      });
    };
    // tìm bóng sai, số sai (dây AB chỉ sai ở bóng giữa: sai chỗ khác thì sửa bằng quy luật bốn bóng cũng được)
    const bugQ = kind => () => {
      const [a, b] = G.shuffle([...CS]), u = unitOf(kind, [a, b]), all = rep(u, 9), at = kind === 'AB' ? 4 : any([3, 4, 5]), w = wire(all, { tag: 'button' });
      w.set(at, all[at] === a ? b : a);
      return c.tap({
        key: 'loi-' + kind.toLowerCase(), label: `Quy luật ${kind}: tìm bóng mắc sai`, scene: box(w.el), targets: w.b.map((el, i) => ({ el, i, ok: i === at })),
        ask: () => c.say(P.bug),
        explain: async t => { await c.say([chose(all[t.i]), P.fine]); w.group(0, u.length); await chant(w, 0, u.length); for (let i = u.length; i < all.length; i += u.length) w.group(i, u.length); await c.say(P.cmp); w.clear(); },
        after: async () => { w.set(at, all[at]); G.sfx('pop'); await c.say(P.fixed); await reason(w, u.length); },
      });
    };
    const bugNumQ = (s, k, at, x) => () => {
      const all = range(5, i => s + i * k), w = wire(all, { tag: 'button' }); w.set(at, x);
      return c.tap({
        key: `loiso-${s}-${k}`, skill: 'so.tia', label: `Tìm số sai: ${w.seq.join(', ')}`, scene: box(w.el), targets: w.b.map((el, i) => ({ el, i, ok: i === at })),
        ask: () => c.say(P.bugN),
        explain: async t => { await c.say([P.pick, N[all[t.i]], P.fineN]); for (let i = 1; i < at; i++) w.arc(i - 1, sign(k)); await c.say([by(k), P.jump]); w.clear(); },
        after: async () => { w.set(at, all[at]); for (let i = 1; i < 5; i++) w.arc(i - 1, sign(k)); await hop(w.b[at], [P.fixN, N[all[at]]]); await c.say(why(k)); },
      });
    };
    // cùng quy luật, màu khác: so từng bóng theo vai trò, màu nào đứng trước cũng được
    const copyQ = kind => () => {
      const [a, b, x, y] = G.shuffle([...CS]), u = unitOf(kind, [a, b]), n = 6, top = wire(rep(u, n), { h: 206, sag: 34, size: 88 }), w = wire(range(n, () => null), { tag: 'button', h: 206, sag: 34, size: 88 });
      const bad = () => { const m = {}; for (let i = 0; i < n; i++) { const t = top.seq[i], v = w.seq[i]; if (v == null) return i; if (m[t] ? m[t] !== v : Object.values(m).includes(v)) return i; m[t] = v; } return -1; };
      return hang({
        key: 'mau-' + kind.toLowerCase(), label: `Quy luật ${kind}: làm lại bằng màu khác`, w, top, hole: range(n, i => i), pal: [x, y], bad,
        good: () => { const f = w.seq[0] || x; return rep(unitOf(kind, [f, f === x ? y : x]), n); },
        ask: () => c.say([P.copy, P.how]),
        explain: async i => { await c.say([chose(w.seq[i]), P.diff]); top.group(0, u.length); await chant(top, 0, u.length); await c.say(P[kind]); top.clear(); },
        after: async () => { top.group(0, u.length); w.group(0, u.length); await c.say(P.copied); top.clear(); },
      });
    };
    // tự nghĩ nhóm ba bóng rồi lặp lại
    const ownQ = () => {
      const n = 9, w = wire(range(n, () => null), { tag: 'button' }), [a, b, d] = G.shuffle([...CS]); [0, 3, 6].forEach(i => w.group(i, 3, i ? 'keep' : 'keep f'));
      const mix = () => new Set(w.seq.slice(0, 3)).size > 1 && w.seq.slice(0, 3).every(Boolean);
      const bad = () => { const i = w.seq.findIndex((x, j) => x == null || x !== w.seq[j % 3]); return i >= 0 ? i : mix() ? -1 : 0; };
      return hang({
        key: 'tu-nghi', label: 'Tự nghĩ một quy luật', w, hole: range(n, i => i), pal: [a, b, d], bad, wrong: [a, b, d, a, b, d, a, d, b], good: () => rep(mix() ? w.seq.slice(0, 3) : [a, b, b], n),
        ask: () => c.say([P.own, P.how]),
        explain: async i => { if (!i) { await c.say(P.one); return; } await c.say(P.mine); await chant(w, 0, 3); await c.say(P.again); },
        after: async () => { await c.say(P.wow); await chant(w, 0, 3); },
      });
    };

    const some = (l, f) => f(...any(l));
    if (lv === 1) return [nextQ('AB', any([5, 6])), fillQ('AB'), evenQ, nextQ('AAB', any([5, 6, 7])), fillQ('AAB')];
    if (lv === 2) {
      const two = [[2, 2, 5, 4], [4, 2, 5, 4], [6, 2, 5, 4], [10, 2, 5, 4], [1, 2, 5, 4]], five = [[5, 5, 4, 3], [0, 5, 4, 3]], f = Math.random() < .5, [p, q] = G.shuffle(['ABC', 'ABB']);
      return [nextQ('ABC', any([6, 7, 8])), fillQ(p), f ? roadQ(5, 20, 2) : roadQ(2, 12, 3), unitQ(q), some(f ? two : five, numQ), fillQ(q)];
    }
    const [p, q] = G.shuffle(['AAB', 'ABB']);
    return [bugQ(any(['AB', p])), some([[1, 2], [2, 3], [3, 3], [1, 3], [10, -2], [12, -3]], growQ), copyQ(q), some([[2, 2, 5, 2], [1, 2, 5, 2], [5, 5, 4, 1], [20, -5, 4, 2], [12, -2, 5, 2], [3, 3, 5, 2]], numQ), some([[2, 2, 3, 9], [4, 2, 2, 7], [0, 5, 2, 12], [3, 3, 3, 13], [10, 2, 3, 17]], bugNumQ), ownQ];
  }

  G.Q.add({
    id: 'denday', area: 'toan', skill: 'toan.quyluat', trains: ['toan.quyluat', 'so.tia'],
    title: 'Dây Đèn Quy Luật', icon: '💡', who: '🦉',
    story: (h, s) => `${h} ơi, ${s} ơi! Phố đêm nay mở hội mà dây đèn còn dở. Giúp cú mèo mắc đèn nhé!`,
    goals: ['Mình tìm nhóm đèn lặp lại nhé.', 'Mình mắc đèn ba màu và đèn số cách đều nhé.', 'Thử thách khó đây! Mình tìm chỗ sai và tự nghĩ quy luật nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    finale: () => { const d = G.el('div', 'Q-stack'); d.append(...['AB', 'ABC', 'AAB'].map(k => wire(rep(unitOf(k), 9), { h: 200 }).el)); return d; },
    lines: () => [...Object.values(P), ...CS.flatMap(x => [name(x), chose(x)]), ...[2, 3, 5, -2, -3, -5].flatMap(k => [by(k), why(k)]), ...N],
  });
})();

