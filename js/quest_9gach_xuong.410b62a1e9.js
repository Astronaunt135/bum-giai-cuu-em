// ===== Gạch của Bum, phần 2: lắp theo sổ hướng dẫn và lắp tự do, mở từ 🛠️ Xưởng =====
// Lắp theo sổ: trái là trang sổ, phải là bàn lắp, dưới là khay gạch. Kéo gạch vào bàn, gạch tự hít vào nút gần nhất; chạm gạch để xoay. Không có tim, không đếm giờ.
// Lưu sau từng viên ở G.LS 'gach' = { m: { id: { n: số viên đã lắp, w: số trang từng đặt nhầm, done } }, td: [gạch của bàn tự do] }, nên thoát ra vào lại vẫn lắp tiếp.
// Sổ học: mỗi mẫu ghi 4 dòng (kỹ năng rb.gach), mỗi phần tư một dòng; đúng khi nhiều nhất một phần ba số trang bị đặt nhầm.
(function () {
  const A = G.GACH, X = G.XK, K = X.K, LVT = ['', '🌱 Dễ', '🌟 Vừa', '🚀 Thử thách'], COLS = ['do', 'cam', 'vang', 'la', 'duong', 'nhat', 'tim', 'hong', 'trang', 'xam', 'den', 'nau'], FREE = { W: 12, D: 12, H: 9, MAX: 300 };
  const T = {
    list: 'Con chọn một mẫu để lắp nhé.', go: 'Con nhìn sổ, rồi kéo gạch vào bàn nhé.', turn: 'Chạm vào gạch để xoay nhé.', cont: 'Mình lắp tiếp nhé!',
    mau: 'Màu chưa đúng. Con nhìn lại sổ nhé.', co: 'Con đếm số nút trên gạch nhé.', xoay: 'Đúng gạch rồi. Con chạm vào gạch để xoay nhé.', cho: 'Chưa đúng chỗ. Con nhìn lại sổ nhé.', gan: 'Gần đúng rồi! Con nhích sang một chút nhé.', sang: 'Con đặt vào chỗ đang sáng nhé.',
    q1: 'Con lắp giỏi quá!', q2: 'Xong một nửa rồi!', q3: 'Sắp xong rồi!', end: 'Con lắp xong rồi! Đẹp quá!', free: 'Con lắp gì cũng được nhé!', sure: 'Con chạm lần nữa để dọn hết gạch.', photo: 'Mình treo ảnh lên phòng tranh rồi.', full: 'Phòng tranh đầy rồi. Con bỏ bớt một bức nhé.', much: 'Hết gạch rồi. Con gỡ bớt ra nhé.',
  };
  const CSS = `
#xuong .g-l{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:14px}
#xuong .g-l button{border-radius:26px;background:#fffaf0;border:5px solid ${K};box-shadow:0 7px 0 rgba(43,33,64,.35);padding:4px 12px 8px;display:flex;align-items:center;gap:8px;font-size:23px;font-weight:900;line-height:1.15;text-align:left;min-width:0}
#xuong .g-l canvas,#xuong .g-t canvas,#xuong .g-n canvas{background:none;border:0;border-radius:0;box-shadow:none;touch-action:none}
#xuong .g-l small{display:block;font-size:19px;margin-top:4px}#xuong .g-l i{display:block;height:12px;border-radius:6px;border:3px solid ${K};margin-top:6px;overflow:hidden;background:#fff}#xuong .g-l i b{display:block;height:100%;background:#58c43a}
#xuong .g-l .l1{background:#e4f6d6}#xuong .g-l .l2{background:#fff0b8}#xuong .g-l .l3{background:#e6dcff}
#xuong .g-w{flex:1;min-height:0;display:flex;gap:16px}
#xuong .g-s{width:430px;flex:none;background:#fff;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 rgba(43,33,64,.35);display:flex;flex-direction:column;overflow:hidden;position:relative}
#xuong .g-s canvas,#xuong .g-b canvas{border:0;border-radius:0;box-shadow:none;background:none}
#xuong .g-n{height:104px;flex:none;background:#d7ecfb;border-bottom:5px solid ${K};display:flex;align-items:center;justify-content:center;gap:12px;font-size:30px;font-weight:900}#xuong .g-n span{display:flex;align-items:center;gap:2px}
#xuong .g-s.flip{animation:g-flip .3s ease-out}@keyframes g-flip{0%{transform:translateX(-60px) scaleX(.6);opacity:.3}100%{transform:none;opacity:1}}
#xuong .g-r{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}
#xuong .g-b{flex:1;min-height:0;position:relative}#xuong .g-b canvas{position:absolute;left:0;top:0}
#xuong .g-t{height:138px;flex:none;background:#fffaf0;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 rgba(43,33,64,.35);display:flex;align-items:center;justify-content:space-evenly;padding:0 8px}
#xuong .g-p{position:relative;min-width:96px;height:122px;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab}#xuong .g-p.off{opacity:.25}#xuong .g-p.hot{background:#ffe680;border-radius:20px;animation:spotb .9s ease-in-out infinite}#xuong .g-p.bad{animation:K3-shake .45s}
#xuong .g-p em{position:absolute;right:0;top:4px;font-size:24px;font-style:normal;opacity:.6}
#xuong .g-c{display:grid;grid-template-columns:repeat(2,68px);gap:8px;align-content:center}#xuong .g-c button{width:68px;height:68px;border-radius:18px;border:5px solid ${K};padding:0}
.g-fly{position:fixed;z-index:90;pointer-events:none}
`;
  const X_ = () => G.xuong, nap = ms => new Promise(r => setTimeout(r, ms)), load = () => { const s = G.LS.get('gach', {}) || {}; return { m: s.m || {}, td: Array.isArray(s.td) ? s.td : [] }; }, store = fn => { const s = load(); fn(s); G.LS.set('gach', s); };
  const frame = (t, back, ...more) => { if (!document.getElementById('g-css')) { const s = G.el('style', '', CSS); s.id = 'g-css'; document.head.appendChild(s); } return X_().frame(t, back, ...more); };
  const btn = (...a) => X_().btn(...a);
  const tiles = btn => [btn('x-c', '<span class="i">🦾</span>Đội Robot', 'Đội Robot', () => G.GACH.team()), btn('x-c', '<span class="i">📘</span>Lắp theo sổ', 'Lắp theo sổ', list), btn('x-c', '<span class="i">🧱</span>Lắp tự do', 'Lắp tự do', free)];

  // ---------- chọn mẫu
  function list() {
    const f = frame('📘 Lắp gạch theo sổ', X_().open), g = G.el('div', 'g-l'), s = load(); f.append(g); const jobs = [];
    for (const m of A.MODELS) {
      const b = btn('l' + m.lv, `<div style="width:150px;height:158px;flex:none"></div><span style="flex:1;min-width:0">${m.t}</span>`, m.t, () => build(m)); g.append(b);
      jobs.push(() => { A.tile(m); const r = s.m[m.id] || {}; b.firstChild.append(A.photo(m, 150, 158)); b.lastChild.insertAdjacentHTML('beforeend', `<small>🧱 ${m.bricks.length}${r.done ? ' ⭐' : ''}</small>` + (r.n ? `<i><b style="width:${100 * r.n / m.bricks.length}%"></b></i>` : '')); });
    }
    const step = () => { if (!g.isConnected || !jobs.length) return; jobs.shift()(); setTimeout(step, 0); }; step(); G.say(T.list);
  }

  // ---------- bàn lắp dùng chung. o: { W, D, H, bricks: () => gạch đang có, drop(b), pick?: true thì nhấc được gạch trên bàn, lift(b), gone(b) }
  function table(host, o) {
    const r = host.getBoundingClientRect(), w = Math.floor(r.width), h = Math.floor(r.height), back = A.canvas(w, h), top = A.canvas(w, h); host.append(back, top);
    let v = 0, cam, ghost = null, hint = null, held = null, raf = 0;
    const clr = c => c._g.clearRect(0, 0, w, h), mid = b => A.P(cam, b.x + b.w / 2, b.y + b.d / 2, b.z);
    const paint = () => { cam = o.cam ? o.cam(w, h, v, 6) : A.fit(w, h, o.W, o.D, o.H, v, 6); clr(back); A.draw(back._g, o.bricks(), cam, { base: true }); over(); };
    const over = () => { clr(top); if (hint) A.draw(top._g, [hint], cam, { alpha: .45 + .3 * Math.sin(Date.now() / 200), hot: () => true }); if (ghost) A.draw(top._g, [ghost], cam, { alpha: .88, hot: () => true }); };
    const tick = () => { raf = 0; if (!host.isConnected) return; over(); if (hint) raf = setTimeout(() => requestAnimationFrame(tick), 60); };
    // mặt cao nhất dưới chân viên gạch, tính cho mọi chỗ trên đế; chọn chỗ gần ngón tay nhất, chỗ o.like() được ưu tiên khi ngang nhau
    const snap = (b, px, py) => {
      const hm = new Int16Array(o.W * o.D); for (const q of o.bricks()) for (let i = 0; i < q.w; i++) for (let j = 0; j < q.d; j++) { const k = (q.x + i) * o.D + q.y + j; hm[k] = Math.max(hm[k], q.z + 1); }
      let best = null; for (let x = 0; x + b.w <= o.W; x++) for (let y = 0; y + b.d <= o.D; y++) { let z = 0; for (let i = 0; i < b.w; i++) for (let j = 0; j < b.d; j++) z = Math.max(z, hm[(x + i) * o.D + y + j]); if (z >= o.H) continue; const q = { ...b, x, y, z }, m = mid(q), s = Math.hypot(m[0] - px, m[1] - py) - (o.like && o.like(q) ? cam.a * .45 : 0) - z * .01; if (!best || s < best.s) best = { s, q }; }
      return best && best.s < cam.a * 1.7 ? best.q : null;
    };
    // kéo một viên. b: gạch; el: ô trong khay (nếu có); ev: pointerdown
    const start = (ev, b, el) => {
      if (held) return; const a = Math.min(cam.a, 30), sh = A.turn({ ...b, x: 0, y: 0 }, v, b.w, b.d), fly = A.piece(sh, a), fw = parseFloat(fly.style.width), fh = parseFloat(fly.style.height), LIFT = ev.pointerType === 'mouse' ? 0 : 46; fly.className = 'g-fly'; document.body.append(fly); held = { b, id: ev.pointerId }; let moved = !el, x0 = ev.clientX, y0 = ev.clientY; if (el) el.classList.add('off');
      const move = e => { if (e.pointerId !== held.id) return; if (Math.hypot(e.clientX - x0, e.clientY - y0) > 12) moved = true; const R = back.getBoundingClientRect(), px = e.clientX - R.left, py = e.clientY - R.top - LIFT; ghost = moved ? snap(b, px, py) : null; fly.style.display = ghost ? 'none' : ''; fly.style.left = e.clientX - fw / 2 + 'px'; fly.style.top = e.clientY - LIFT - fh / 2 + 'px'; over(); };
      const end = e => { if (e.pointerId !== held.id) return; if (e.type === 'pointerup') move(e); removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); fly.remove(); held = null; const g = ghost; ghost = null; over(); if (el) el.classList.remove('off'); if (!host.isConnected) return; if (e.type === 'pointercancel') { if (!el) o.drop(b); return; } if (!moved) { if (el && el._tap) el._tap(); return; } if (g) o.drop(g, el); else if (!el) o.gone(b); };
      addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end); move(ev);
    };
    const hit = (px, py) => {               // viên nằm trước nhất dưới ngón tay
      const top = o.bricks().map(b => { const t = A.turn(b, v, o.W, o.D); return [b, t]; }); let best = null;
      for (const [b, t] of top) for (let i = 0; i < t.w; i++) for (let j = 0; j < t.d; j++) { const cx = cam.ox + (t.x + i - t.y - j) * cam.a, cy = cam.oy + (t.x + i + t.y + j) * cam.a / 2 - (t.z + 1) * cam.a * A.RISE, dx = Math.abs(px - cx) / cam.a, dy = py - cy; if (dx <= 1 && dy >= dx * cam.a / 2 && dy <= cam.a * (1 - dx / 2 + A.RISE)) { const s = (t.x + i + t.y + j) * 100 + t.z; if (!best || s > best.s) best = { s, b }; } }
      return best && best.b;
    };
    if (o.pick) host.addEventListener('pointerdown', e => { if (held) return; const R = back.getBoundingClientRect(), b = hit(e.clientX - R.left, e.clientY - R.top); if (!b) return; if (o.bricks().some(q => q.z > b.z && q.x < b.x + b.w && b.x < q.x + q.w && q.y < b.y + b.d && b.y < q.y + q.d)) { G.sfx('wrong'); return; } o.lift(b); G.sfx('tap'); start(e, b, null); });
    host.style.touchAction = 'none'; paint();
    return { paint, start, spin: () => { v = (v + 1) % 4; paint(); }, get v() { return v; }, get cam() { return cam; }, hint: b => { hint = b; if (raf) return; if (b) tick(); else over(); }, back, get busy() { return !!held; } };
  }
  // ô gạch trong khay: vẽ theo góc nhìn hiện tại; chạm thì xoay
  function chip(b, tb, max, can) {
    const e = G.el('div', 'g-p'); e._b = b;
    e._draw = () => { e.innerHTML = b.w === b.d || b.eye != null ? '' : '<em>🔄</em>'; e.append(A.piece(A.turn({ ...b, x: 0, y: 0 }, tb().v, b.w, b.d), max)); };
    e._tap = () => { if (b.w === b.d || b.eye != null) return; [b.w, b.d] = [b.d, b.w]; G.sfx('pop'); e._draw(); };
    e.addEventListener('pointerdown', ev => { if (tb().busy || (can && !can())) return; ev.preventDefault(); tb().start(ev, b, e); }); e._draw(); return e;
  }

  // ---------- lắp theo sổ. o.back: nút quay lại; mẫu có m.cuts (robot ba túi) thì xong mỗi túi gọi o.bag(số túi đã xong), xong hết gọi o.bag(3)
  function build(m, o = {}) {
    const back = o.back || list;
    A.tile(m); const B = m.bricks, saved = load().m[m.id] || {}; let n = saved.n && saved.n < B.length ? saved.n : 0, warned = n ? saved.w || [] : [], pg = 0, got = [], wrong = 0, busy = false, helped = null;
    while (pg < m.pages.length - 1 && m.pages[pg][1] <= n) pg++; n = m.pages[pg][0];
    const f = frame('', back, btn('', '🔄', 'Xoay bàn', () => { if (busy || tb.busy) return; tb.spin(); book(); [...tray.children].forEach(e => e._draw()); }), btn('', '🔊', 'Nghe lại', () => G.say(T.go))), title = f.querySelector('.x-h b');
    const w = G.el('div', 'g-w'), s = G.el('div', 'g-s'), r = G.el('div', 'g-r'), host = G.el('div', 'g-b'), tray = G.el('div', 'g-t'), need = G.el('div', 'g-n'), pic = G.el('div'); pic.style.cssText = 'flex:1;min-height:0'; s.append(need, pic); r.append(host, tray); w.append(s, r); f.append(w);
    const page = () => B.slice(...m.pages[pg]), left = () => page().filter(b => !got.includes(b)), same = (a, b) => a.c === b.c && a.eye === b.eye && a.k === b.k, dims = (a, b) => Math.max(a.w, a.d) === Math.max(b.w, b.d) && Math.min(a.w, a.d) === Math.min(b.w, b.d), is = (a, b) => same(a, b) && a.w === b.w && a.d === b.d && a.x === b.x && a.y === b.y && a.z === b.z;
    // mẫu cao: máy nhìn chỉ lấy chừng tám tầng quanh chỗ đang lắp, để ô gạch đủ to cho ngón tay
    const see = (w, h, v, pad, H) => { if (m.lv < 4) return A.fit(w, h, m.W, m.D, H, v, pad); const c = A.fit(w, h, m.W, m.D, 8, v, pad); return { ...c, oy: c.oy + Math.max(0, B[m.pages[pg][0]].z - 5) * c.a * A.RISE }; };
    const tb = table(host, { W: m.W, D: m.D, H: m.H + 1, cam: (w, h, v, pad) => see(w, h, v, pad, m.H + 1), bricks: () => [...B.slice(0, m.pages[pg][0]), ...got], like: q => left().some(b => is(q, b)), drop });
    const key = b => [b.c, Math.max(b.w, b.d), Math.min(b.w, b.d), b.eye == null ? '' : b.k || 'm'].join();
    function book() {
      title.textContent = `${m.t} · ${pg + 1}/${m.pages.length}`; need.innerHTML = ''; const c = new Map(); page().forEach(b => c.set(key(b), [...(c.get(key(b)) || []), b]));
      const a = Math.min(19, 380 / [...c.values()].reduce((t, [b]) => t + b.w + b.d + 3, 0)); for (const bs of c.values()) { const e = G.el('span', '', bs.length > 1 ? bs.length + '×' : ''); e.append(A.piece(A.turn({ ...bs[0], x: 0, y: 0 }, tb.v, bs[0].w, bs[0].d), a)); need.append(e); }
      const [i, j] = m.pages[pg], R = [418, s.clientHeight - 109]; pic.innerHTML = '';
      let cam = see(...R, tb.v, 10, m.H); if (cam.a < 18) {              // mẫu to: phóng gần vào chỗ đang lắp
        const k = 18 / cam.a, P = page().map(b => A.P(cam, b.x + b.w / 2, b.y + b.d / 2, b.z + .5)), ax = (Math.min(...P.map(q => q[0])) + Math.max(...P.map(q => q[0]))) / 2, ay = (Math.min(...P.map(q => q[1])) + Math.max(...P.map(q => q[1]))) / 2, lim = (o, c, L) => { const lo = L - 6 - (L - 6) * k, hi = 6 - 6 * k; return Math.max(lo, Math.min(hi, L / 2 - c * k)) + o * k; };
        cam = { ...cam, a: 18, ox: lim(cam.ox, ax, R[0]), oy: lim(cam.oy, ay, R[1]) };
      }
      pic.append(A.canvas(...R, g => A.draw(g, B.slice(0, j), cam, { base: true, dim: b => B.indexOf(b) < i, hot: b => B.indexOf(b) >= i })));
    }
    // khay: gạch của trang này lẫn vài viên không cần
    function fill() {
      const P = page(), pool = P.map(b => ({ w: b.w, d: b.d, c: b.c, ...(b.eye == null ? {} : { eye: b.eye, k: b.k }) })), used = new Set(P.map(key)), more = [], all = [...new Set(B.map(b => b.c))];
      for (let t = 0; t < 80 && more.length < Math.min(m.lv, 5 - pool.length + (m.lv < 3 ? 0 : 1)); t++) { const b = G.shuffle(P)[0], [p, q] = t % 2 ? [b.w, b.d] : G.shuffle(A.SIZES)[0], d = { w: p, d: q, c: t % 2 ? G.shuffle(all)[0] : b.c }; if (!used.has(key(d))) { used.add(key(d)); more.push(d); } }
      const xs = G.shuffle([...pool, ...more]); if (m.lv > 1) xs.forEach(b => { if (b.eye == null && Math.random() < .5) [b.w, b.d] = [b.d, b.w]; }); const a = Math.min(24, 700 / xs.reduce((t, b) => t + b.w + b.d + 1.2, 0));
      tray.innerHTML = ''; xs.forEach(b => tray.append(chip(b, () => tb, a, () => !busy)));
    }
    const help = () => { const b = left()[0]; helped = b; tb.hint(b); [...tray.children].forEach(e => { const ok = same(e._b, b) && dims(e._b, b); e.classList.toggle('hot', ok && ![...tray.children].some(o => o !== e && o.classList.contains('hot'))); if (e.classList.contains('hot') && e._b.w !== b.w) { [e._b.w, e._b.d] = [b.w, b.d]; e._draw(); } }); };
    const unhelp = () => { helped = null; tb.hint(null); [...tray.children].forEach(e => e.classList.remove('hot')); };
    const keep = done => store(st => { st.m[m.id] = { n: done ? 0 : m.pages[pg][0], w: done ? [] : warned, done: done || saved.done || 0 }; });
    function turnPage() { got = []; wrong = 0; unhelp(); book(); tb.paint(); fill(); s.classList.remove('flip'); void s.offsetWidth; s.classList.add('flip'); if (m.lv === 1 && pg < 3) help(); }
    async function drop(q, el) {
      if (busy) return; const L = left(), hit = L.find(b => is(q, b));
      if (hit) {
        got.push(hit); el.remove(); tb.paint(); G.sfx('pop'); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
        if (left().length) { if (helped) help(); return; }
        busy = true; if (wrong) warned.push(pg); const before = Math.floor(4 * pg / m.pages.length), now = Math.floor(4 * (pg + 1) / m.pages.length); if (now > before) mark(before, now); await nap(420); if (!f.isConnected) return;
        if (pg === m.pages.length - 1) return finish();
        pg++; keep();
        const cut = (m.cuts || []).indexOf(B[m.pages[pg][0]].z); if (cut >= 0 && B[m.pages[pg][0] - 1].z < m.cuts[cut]) return o.bag(cut + 1);
        turnPage(); busy = false; if (now > before && now < 4) G.say(T['q' + now]); else G.sfx('tap'); return;
      }
      const C = L.filter(b => same(b, q)), S = C.filter(b => dims(b, q)), O = S.filter(b => b.w === q.w), near = O.some(b => b.z === q.z && Math.abs(b.x - q.x) + Math.abs(b.y - q.y) === 1);
      G.sfx('wrong'); el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad');
      if (near && !helped) { G.say(T.gan); return; }                      // lệch một ô: chỉ nhắc, không tính là nhầm
      wrong++; if (wrong > 1) { help(); G.say(T.sang); return; }
      G.say(!C.length ? T.mau : !S.length ? T.co : !O.length ? T.xoay : T.cho);
    }
    function mark(from, to) { for (let i = from; i < to; i++) { const a = Math.floor(i * m.pages.length / 4), b = Math.max(a + 1, Math.floor((i + 1) * m.pages.length / 4)), bad = warned.filter(p => p >= a && p < b).length, ok = bad <= (b - a) / 3; G.learn.q(`q_gach:${m.id}-${i + 1}`, { skill: 'rb.gach', label: `Lắp ${m.t}, phần ${i + 1} trên 4`, src: m.lv > 2 ? 'adv' : 'quest' }); if (!ok) G.learn.answer(false); G.learn.answer(true); } }
    async function finish() {
      const first = !saved.done; keep(1); if (o.bag) { G.addStars(first ? 5 : 1); return o.bag(3); } s.remove(); tray.remove(); title.textContent = m.t; await nap(30); if (!f.isConnected) return; host.innerHTML = ''; const R = host.getBoundingClientRect(), c = A.canvas(Math.floor(R.width), Math.floor(R.height)); host.append(c); let v = 0;
      const show = () => { c._g.clearRect(0, 0, R.width, R.height); A.draw(c._g, B, A.fit(R.width, R.height, m.W, m.D, m.H, v, 20), { base: true }); }; show(); G.sfx('win'); G.burst(); G.addStars(first ? m.lv : 1); G.say([T.end, m.t]);
      const next = btn('x-tl', '✔', 'Xong', list); next.style.cssText = 'position:absolute;right:20px;bottom:20px;width:130px;height:110px;background:#7ed957;font-size:64px;color:#fff'; host.append(next);
      for (let i = 0; i < 8; i++) { await nap(1300); if (!c.isConnected) return; v = (v + 1) % 4; show(); if (i === 3) G.burst(); }
    }
    G.GACH._run = { m, tb, tray, left, get busy() { return busy; } };               // cho máy thử
    turnPage(); G.say(n ? [m.t, T.cont] : m.lv > 1 ? [m.t, T.go, T.turn] : [m.t, T.go]);
  }

  // ---------- lắp tự do: kéo gạch từ khay, nhấc gạch trên bàn để dời, kéo ra ngoài là gỡ
  function free() {
    let all = load().td.filter(b => b && X.COL[b.c] && b.w > 0 && b.d > 0), col = 'do', undo = []; const save = () => store(s => { s.td = all; }), snap = () => { undo.push(all.slice()); if (undo.length > 30) undo.shift(); };
    let sure = 0; const f = frame('🧱 Lắp tự do', X_().open, btn('', '🔄', 'Xoay bàn', () => { if (tb.busy) return; tb.spin(); chips(); }), btn('', '↩️', 'Bỏ bước cuối', () => { if (tb.busy || !undo.length) return; all = undo.pop(); save(); tb.paint(); }), btn('', '🧹', 'Dọn hết', b => { if (!all.length) return; if (!sure) { sure = 1; b.classList.add('sel'); G.say(T.sure); setTimeout(() => { sure = 0; b.classList.remove('sel'); }, 5000); return; } sure = 0; b.classList.remove('sel'); snap(); all = []; save(); tb.paint(); }), btn('', '📷', 'Treo ảnh', photo));
    const w = G.el('div', 'g-w'), r = G.el('div', 'g-r'), host = G.el('div', 'g-b'), tray = G.el('div', 'g-t'), cs = G.el('div', 'g-c'); r.append(host, tray); w.append(cs, r); f.append(w);
    const shapes = A.SIZES.map(([a, b]) => ({ w: a, d: b })); shapes.push({ w: 1, d: 1, eye: 1 });
    const chips = () => { tray.innerHTML = ''; shapes.forEach(b => { b.c = b.eye == null ? col : 'trang'; if (b.eye != null) b.eye = [1, 2, 3, 0][tb.v]; tray.append(chip(b, () => tb, 19, () => all.length < FREE.MAX || (G.say(T.much), false))); }); };
    COLS.forEach(c => { const b = btn(c === col ? 'sel' : '', '', X.COL[c].t, () => { col = c; [...cs.children].forEach(e => e.classList.toggle('sel', e === b)); chips(); }); b.style.background = X.COL[c].h; cs.append(b); });
    const tb = table(host, { ...FREE, bricks: () => all, pick: true, drop: b => { if (!b.lifted) snap(); const q = { ...b }; delete q.lifted; all = [...all, q]; G.sfx('pop'); save(); tb.paint(); }, lift: b => { snap(); all = all.filter(q => q !== b); b.lifted = 1; tb.paint(); }, gone: () => { G.sfx('tap'); save(); tb.paint(); } });
    function photo() { if (!all.length) { G.say(T.free); return; } const art = G.LS.get('art', []); if (art.length >= 20) { G.say(T.full); return; } const c = document.createElement('canvas'); c.width = 498; c.height = 360; const g = c.getContext('2d'); g.fillStyle = '#d9eefb'; g.fillRect(0, 0, 498, 360); A.draw(g, all, A.fit(498, 360, FREE.W, FREE.D, Math.max(3, ...all.map(b => b.z + 1)), tb.v, 14), { base: true }); G.LS.set('art', [{ d: c.toDataURL('image/jpeg', .8), t: G.learn.today() }, ...art]); G.sfx('win'); G.burst(); G.say(T.photo); }
    chips(); G.say(T.free);
  }
  Object.assign(G.GACH, { tiles, list, build, free, frame, load });
  G.addPhrases(() => [...Object.values(T), ...[...A.MODELS, ...A.ROBOTS].map(m => m.t)], 'bum');
})();

