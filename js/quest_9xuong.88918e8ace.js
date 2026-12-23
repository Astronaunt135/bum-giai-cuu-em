// ===== Xưởng của Bum (G.xuong) — nút 🛠️ trên bản đồ: các trò Robot và Vẽ, bảng vẽ tự do, phòng tranh, robot tự lắp =====
// Vẽ tự do không có đúng sai nên không ghi sổ học. Tranh lưu ở 'art' (JPEG nhỏ), robot ở 'robot'; đều qua G.LS nên riêng từng bé.
(function () {
  const X = G.XK, K = X.K, MAX = 20, GAMES = { rb: ['raprobot', 'robotve', 'mach', 'neuthi', 'robot'], ve: ['tochu', 'vetheo', 'noiso', 'phamau'] };
  const T = {
    open: 'Chào con đến xưởng! Con muốn làm gì?', lv: 'Con chọn mức chơi nhé.', draw: 'Con vẽ gì cũng được nhé!', bot: 'Con tự lắp robot của mình nhé.', art: 'Đây là phòng tranh của con.', none: 'Phòng tranh còn trống. Con vẽ một bức nhé!', saved: 'Đẹp quá! Mình treo tranh lên tường rồi.', sure: 'Con chạm lần nữa để bỏ tranh này.', fresh: 'Con chạm lần nữa để lấy giấy mới.', botok: 'Robot của con sẽ vào chơi cùng con đấy!', full: 'Phòng tranh đầy rồi. Con bỏ bớt một bức nhé.',
  };
  const IDEAS = ['Con thử vẽ robot đang ăn kem nhé.', 'Con thử vẽ robot bay lên mặt trăng nhé.', 'Con thử vẽ ngôi nhà của robot nhé.', 'Con thử vẽ khủng long có bánh xe nhé.', 'Con thử vẽ gia đình mình nhé.', 'Con thử vẽ một con cá khổng lồ nhé.', 'Con thử vẽ chiếc xe có cánh nhé.', 'Con thử vẽ khu vườn đầy hoa nhé.'];
  // góc phải dưới; Chương 2 có tên lửa ở đó (#chNav3 hiện) thì sang cạnh nút Quái cũ
  const MAPCSS = '#mapSide .mside[data-id=xuong]{position:fixed;right:26px;bottom:34px}#map:has(#chNav3:not([style*=none])) .mside[data-id=xuong]{right:auto;left:160px;bottom:22px}';
  const CSS = `
#xuong{position:fixed;inset:0;z-index:60;background:#cfe6f7;color:${K};display:flex;flex-direction:column;padding:16px 26px 20px;gap:12px;touch-action:none}
#xuong .x-h{display:flex;align-items:center;gap:18px;font-size:40px;font-weight:900;flex:none}#xuong .x-h b{flex:1}
#xuong .x-h button,#xuong .x-tl{width:84px;height:84px;border-radius:26px;background:#fffaf0;border:5px solid ${K};box-shadow:0 6px 0 rgba(43,33,64,.35);font-size:42px;padding:0;line-height:1;flex:none;display:flex;align-items:center;justify-content:center}
#xuong button:active{transform:translateY(4px)}
#xuong .x-r{flex:1;min-height:0;border-radius:32px;padding:10px 20px 18px;display:flex;flex-direction:column;gap:8px}
#xuong .x-r h3{margin:0;font-size:28px}#xuong .x-r>div{flex:1;display:flex;gap:16px}
#xuong .x-c{flex:1;min-width:0;border-radius:26px;background:#fffaf0;border:5px solid ${K};box-shadow:0 7px 0 rgba(43,33,64,.35);font-size:23px;font-weight:900;line-height:1.12;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px}
#xuong .x-c .i{font-size:74px;line-height:1.1}#xuong .x-c .i svg{height:92px;display:block}#xuong .x-c small{font-size:20px;min-height:24px}
#xuong .x-big .x-c{font-size:44px;gap:20px;border-radius:44px;border-width:7px}#xuong .x-big .i{font-size:150px}#xuong .x-big small{font-size:46px;min-height:56px}#xuong .x-big .hot{background:#ffe680;animation:spotb .9s ease-in-out infinite}
#xuong .x-w{flex:1;min-height:0;display:flex;gap:16px}
#xuong canvas{background:#fff;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 rgba(43,33,64,.35);touch-action:none;flex:none}
#xuong .x-t{display:grid;grid-template-columns:repeat(2,84px);gap:11px;align-content:center;justify-content:center;flex:1}
#xuong .x-k{width:84px;height:84px;border-radius:50%;border:5px solid ${K};padding:0}
#xuong .sel{box-shadow:0 0 0 7px #ffb800!important}
#xuong .x-g{flex:1;min-height:0;overflow:auto;touch-action:pan-y;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-content:start;padding:8px}
#xuong .x-g button{padding:0;border:9px solid #a9643a;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 7px 0 rgba(43,33,64,.35)}#xuong .x-g img{width:100%;display:block}
#xuong .x-one{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:26px}#xuong .x-one img{height:100%;max-width:1000px;border:14px solid #a9643a;border-radius:18px;background:#fff;box-sizing:border-box}
#xuong .x-bot{width:430px;background:#fff;border:6px solid ${K};border-radius:34px;padding:20px;display:flex;align-items:center;justify-content:center}#xuong .x-bot svg{height:560px}
#xuong .x-p{flex:1;display:flex;flex-direction:column;justify-content:space-between}#xuong .x-p>div{display:flex;gap:12px;align-items:center;font-size:24px;font-weight:900}#xuong .x-p span{width:120px}
#xuong .x-p button{width:88px;height:82px;border-radius:20px;border:5px solid ${K};background:#fffaf0;padding:4px;font-size:32px;font-weight:900}#xuong .x-p button svg{width:100%;height:100%;display:block}
`;
  let box = null, since = 0, tok = 0;
  const btn = (cls, html, label, fn) => { const b = G.el('button', cls, html); b.setAttribute('aria-label', label); b.onclick = () => { if (Date.now() - since < 450) return; G.sfx('tap'); fn(b); }; return b; };
  const kill = () => { tok++; if (box) { box.remove(); box = null; } }, leave = () => { G.stop(); kill(); window.__shell.goMap({ instant: true }); };
  function frame(title, back, ...more) {
    kill(); since = Date.now(); if (!document.getElementById('x-css')) { const s = G.el('style', '', CSS); s.id = 'x-css'; document.head.appendChild(s); }
    box = G.el('div'); box.id = 'xuong'; const h = G.el('div', 'x-h'); if (back) h.append(btn('', '⬅️', 'Quay lại', () => { G.stop(); back(); })); h.append(G.el('b', '', title), ...more, btn('', '✖', 'Đóng', leave)); box.append(h); document.body.appendChild(box); return box;
  }
  const best = (id, lv) => (G.quests.state.best || {})[id + lv] || 0;

  function open() {
    const f = frame('🛠️ Xưởng của ' + G.state.heroName); 
    for (const [s, name, col] of [['rb', '🤖 Robot', '#a9cdee'], ['ve', '🎨 Vẽ', '#ffd9a8']]) {
      const r = G.el('div', 'x-r', `<h3>${name}</h3><div></div>`); r.style.background = col;
      GAMES[s].map(id => G.Q.get(id)).filter(Boolean).forEach(q => r.lastChild.append(btn('x-c', `<span class="i">${q.icon}</span>${q.title}<small>${'⭐'.repeat(Math.max(best(q.id, 1), best(q.id, 2), best(q.id, 3)))}</small>`, q.title, () => level(q))));
      f.append(r);
    }
    const r = G.el('div', 'x-r', '<h3>✨ Tự làm</h3><div></div>'); r.style.background = '#d8f0c4';
    r.lastChild.append(...G.GACH.tiles(btn), btn('x-c', '<span class="i">🖌️</span>Bảng vẽ của con', 'Bảng vẽ của con', draw), btn('x-c', `<span class="i">${X.robot(X.mine())}</span>Robot của con`, 'Robot của con', bot), btn('x-c', '<span class="i">🖼️</span>Phòng tranh', 'Phòng tranh', gallery));
    f.append(r); G.say(T.open);
  }
  function level(q) {
    const f = frame(`${q.icon} ${q.title}`, open), w = G.el('div', 'x-w x-big'), hot = best(q.id, 1) < 2 ? 1 : best(q.id, 2) < 2 ? 2 : 3; w.style.padding = '60px 60px 90px'; w.style.gap = '40px';
    [1, 2, 3].forEach(l => { const b = btn('x-c' + (l === hot ? ' hot' : ''), `<span class="i">${['', '🌱', '🌟', '🚀'][l]}</span>${G.Q.LEVELS[l]}<small>${'⭐'.repeat(best(q.id, l))}</small>`, G.Q.LEVELS[l], () => { G.stop(); kill(); G.quests.play(q.id, l); }); w.append(b); });
    f.append(w); G.say([q.title, T.lv]);
  }

  // ---------- bảng vẽ tự do
  const COLS = ['#33303f', '#ff3b4e', '#ff9a3d', '#ffd23f', '#3fbf5c', '#3f8fff', '#9a63e0', '#ff8fc0', '#9a6238', '#7fd3ff'];
  function draw() {
    let col = COLS[5], size = 14, tool = 'but', mir = false, undo = [], hue = 0, used = false; const S = 1.5, W = 830, H = 600;
    const cv = G.el('canvas'); cv.width = W * S; cv.height = H * S; cv.style.width = W + 'px'; cv.style.height = H + 'px'; const g = cv.getContext('2d', { willReadFrequently: true }); g.scale(S, S); g.lineCap = g.lineJoin = 'round';
    const white = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }; white();
    const arm = (b, say, fn) => { if (b._sure) { b._sure = 0; b.classList.remove('sel'); fn(); } else { b._sure = 1; b.classList.add('sel'); G.say(say); setTimeout(() => { b._sure = 0; b.classList.remove('sel'); }, 5000); } };
    const f = frame('🖌️ Bảng vẽ', open, btn('', '💡', 'Gợi ý', () => G.say(IDEAS[Math.floor(Math.random() * IDEAS.length)])), btn('', '📄', 'Giấy mới', b => arm(b, T.fresh, () => { snap(); white(); })), btn('', '💾', 'Treo tranh', save));
    const w = G.el('div', 'x-w'), L = G.el('div', 'x-t'), R = G.el('div', 'x-t'), ks = [], ts = []; w.append(L, cv, R); f.append(w);
    const paint = () => { ks.forEach(b => b.classList.toggle('sel', tool !== 'tay' && tool !== 'cau' && b._c === col)); ts.forEach(([b, on]) => b.classList.toggle('sel', on())); };
    COLS.forEach(c => { const b = btn('x-k', '', 'Màu', () => { col = c; if (tool !== 'but' && tool !== 'dau') tool = 'but'; paint(); }); b._c = c; b.style.background = c; ks.push(b); L.append(b); });
    const add = (h, label, on, fn) => { const b = btn('x-tl', h, label, () => { fn(); paint(); }); ts.push([b, on]); R.append(b); };
    [6, 14, 30].forEach(z => add(`<span style="width:${z + 8}px;height:${z + 8}px;border-radius:50%;background:${K}"></span>`, 'Cỡ bút', () => size === z, () => { size = z; }));
    add('🌈', 'Bút cầu vồng', () => tool === 'cau', () => { tool = tool === 'cau' ? 'but' : 'cau'; }); add('🧽', 'Tẩy', () => tool === 'tay', () => { tool = tool === 'tay' ? 'but' : 'tay'; });
    add('🦋', 'Vẽ đối xứng', () => mir, () => { mir = !mir; }); add(X.robot(X.mine()).replace('<svg ', '<svg style="height:66px" '), 'Đóng dấu robot', () => tool === 'dau', () => { tool = tool === 'dau' ? 'but' : 'dau'; });
    add('↩️', 'Bỏ nét cuối', () => false, () => { const u = undo.pop(); if (u) g.putImageData(u, 0, 0); });
    const st = new Image(); st.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(Object.assign(G.el('div', '', X.robot(X.mine()).replace('<svg ', '<svg width="200" height="260" ')).firstChild)));
    function snap() { undo.push(g.getImageData(0, 0, cv.width, cv.height)); if (undo.length > 8) undo.shift(); used = true; }
    const P = new Map(), at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - 6) * W / (r.width - 12), (e.clientY - r.top - 6) * H / (r.height - 12)]; };
    const line = (a, b) => { g.strokeStyle = tool === 'tay' ? '#fff' : tool === 'cau' ? `hsl(${hue = (hue + 4) % 360} 90% 58%)` : col; g.lineWidth = tool === 'tay' ? size + 22 : size; const seg = m => { g.beginPath(); g.moveTo(m ? W - a[0] : a[0], a[1]); g.lineTo(m ? W - b[0] : b[0], b[1] + .01); g.stroke(); }; seg(0); if (mir) seg(1); };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); if (!P.size) snap(); const p = at(e); if (tool === 'dau') { const h = 60 + size * 5, k = h * 200 / 260; if (st.complete) for (const x of mir ? [p[0], W - p[0]] : [p[0]]) g.drawImage(st, x - k / 2, p[1] - h / 2, k, h); G.sfx('pop'); return; } try { cv.setPointerCapture(e.pointerId); } catch (x) {} P.set(e.pointerId, p); line(p, p); });
    cv.addEventListener('pointermove', e => { let a = P.get(e.pointerId); if (!a) return; for (const v of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const b = at(v); line(a, b); a = b; } P.set(e.pointerId, a); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => P.delete(e.pointerId));
    async function save() {
      if (!used) { G.say(T.draw); return; }
      const all = G.LS.get('art', []); if (all.length >= MAX) { G.say(T.full); return; }
      const s = document.createElement('canvas'); s.width = 498; s.height = 360; s.getContext('2d').drawImage(cv, 0, 0, 498, 360);
      G.LS.set('art', [{ d: s.toDataURL('image/jpeg', .72), t: G.learn.today() }, ...all]); used = false; G.sfx('win'); G.burst(); const my = tok; await G.say(T.saved); if (my === tok) gallery(true);
    }
    paint(); G.say(T.draw);
  }
  function gallery(quiet) {
    const all = G.LS.get('art', []), f = frame('🖼️ Phòng tranh', open), g = G.el('div', 'x-g'); f.append(g);
    all.forEach((a, i) => { const m = G.el('img'); m.src = a.d; m.alt = 'Tranh ' + (i + 1); const b = btn('', '', 'Xem tranh', () => one(i)); b.append(m); g.append(b); });
    if (!all.length) g.append(btn('x-c', '<span class="i">🖌️</span>Vẽ tranh', 'Vẽ tranh', draw)); if (quiet !== true) G.say(all.length ? T.art : T.none);
  }
  function one(i) {
    const all = G.LS.get('art', []), f = frame('🖼️ Tranh của ' + G.state.heroName, () => gallery(true)), w = G.el('div', 'x-one'), m = G.el('img'); m.src = all[i].d; let sure = false;
    w.append(m, btn('x-tl', '🗑️', 'Bỏ tranh', b => { if (!sure) { sure = true; b.classList.add('sel'); G.say(T.sure); return; } all.splice(i, 1); G.LS.set('art', all); gallery(true); })); f.append(w);
  }

  // ---------- robot của con: đổi từng món, lưu ngay
  function bot() {
    const r = X.mine(), f = frame('🤖 Robot của con', open), w = G.el('div', 'x-w'), v = G.el('div', 'x-bot'), p = G.el('div', 'x-p'), all = []; w.append(v, p); f.append(w);
    const show = () => { v.innerHTML = X.robot(r); all.forEach(([b, k, x]) => b.classList.toggle('sel', r[k] === x)); };
    const row = (name, k, xs, html) => { const d = G.el('div', '', `<span>${name}</span>`); xs.forEach(x => { const b = btn('', html(x), name, () => { r[k] = x; G.LS.set('robot', r); show(); }); all.push([b, k, x]); d.append(b); }); p.append(d); };
    const crop = (o, vb) => X.robot(Object.assign({ hc: 'nhat', body: 'xam' }, o)).replace('0 0 200 260', vb), sw = k => `<i style="display:block;width:100%;height:100%;border-radius:12px;background:${X.COL[k].h}"></i>`, C = ['do', 'cam', 'vang', 'la', 'duong', 'tim'];
    row('Đầu', 'head', ['tron', 'vuong', 'tam'], x => crop({ head: x }, '40 18 120 104')); row('Màu đầu', 'hc', C, sw); row('Mắt', 'eyes', [1, 2, 3], x => crop({ head: 'vuong', eyes: x }, '40 22 120 100')); row('Màu thân', 'body', C, sw);
    row('Tay', 'arm', ['kep', 'tay'], x => crop({ arm: x }, '0 96 200 90')); row('Chân', 'base', ['banh', 'chan', 'xich'], x => crop({ base: x }, '36 186 128 68')); row('Ăng-ten', 'ant', [0, 1, 2], x => x);
    show(); G.say([T.bot, T.botok]);
  }

  document.head.appendChild(G.el('style', '', MAPCSS));
  document.addEventListener('bum:kid', kill);
  G.mapSide({ id: 'xuong', kid: 'bum', order: 3, icon: '🛠️', label: 'Xưởng', show: () => true, count: () => 0, call: () => false, tap: open });
  G.addPhrases(() => [...Object.values(T), ...IDEAS], 'bum');
  G.xuong = { open, draw, bot, gallery, frame, btn };
})();


// ===== Nhiệm vụ "Đường Đua ABC" (abc) — tên chữ cái tiếng Anh, thứ tự bảng chữ cái, hoa và thường, tên chữ khác âm của chữ =====
(function () {
  const K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], { pic, card, EN } = G.K3;
  const st = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['ph.tenchu'] = 'Tên chữ cái tiếng Anh, thứ tự ABC';
  const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], L = x => EN('letter ' + x.toUpperCase()), at = x => AZ.indexOf(x), low = x => x.toLowerCase();
  const SETS = [['A', 'E', 'I'], ['G', 'J'], ['B', 'P'], ['C', 'S'], ['U', 'W', 'Y']];          // tên dễ nghe nhầm
  const FAR = [['A', 'M', 'S'], ['B', 'O', 'X'], ['C', 'R', 'Z'], ['D', 'L', 'W'], ['F', 'O', 'Q'], ['H', 'T', 'O'], ['K', 'M', 'Y'], ['N', 'I', 'P'], ['V', 'O', 'R'], ['J', 'M', 'L']];
  const NEAR = [['A', 'E', 'I'], ['G', 'J', 'H'], ['B', 'P', 'D'], ['C', 'S', 'Z'], ['U', 'W', 'Y'], ['M', 'N', 'F'], ['E', 'A', 'P'], ['K', 'Q', 'J']];
  const SAME = ['C', 'K', 'O', 'P', 'S', 'U', 'V', 'W', 'X', 'Z'];                               // hoa và thường giống nhau
  const DIFF = [['B', 'd', 'p'], ['D', 'b', 'q'], ['G', 'q', 'j'], ['Q', 'p', 'g'], ['A', 'e', 'o'], ['E', 'a', 'c'], ['R', 'n', 'p'], ['H', 'n', 'm'], ['N', 'm', 'h'], ['F', 't', 'j'], ['T', 'f', 'j'], ['M', 'n', 'w']];
  const LEFT = 'adgq', RIGHT = 'bp', flip = (a, b) => (LEFT.includes(a) && RIGHT.includes(b)) || (RIGHT.includes(a) && LEFT.includes(b));   // bụng chữ thường quay ngược bên
  const SND = { B: 'buh', C: 'kuh', D: 'duh', F: 'ffff', G: 'guh', H: 'huh', J: 'juh', L: 'lll', M: 'mmm', N: 'nnn', P: 'puh', S: 'ssss', T: 'tuh', W: 'wuh' };
  const PEN = `<g transform="rotate(40 50 50)"><path d="M40 8H60V70L50 94 40 70Z" fill="#3f8fff" ${st}/><path d="M40 70H60L50 94Z" fill="#ffe2b8" ${st}/><path d="M40 24H60" ${st}/><path d="M60 14H69V42" fill="none" ${st}/></g>`;
  const BOX = `<path d="M12 40L50 26 88 40V80L50 95 12 80Z" fill="#d9a066" ${st}/><path d="M12 40L50 54 88 40M50 54V95" fill="none" ${st}/><path d="M12 40L2 26 40 12 50 26ZM88 40L98 26 60 12 50 26Z" fill="#f0c48c" ${st}/>`;
  const W = { cat: '🐱', cap: '🧢', car: '🚗', pig: '🐷', pen: PEN, pan: '🍳', bed: '🛏️', bat: '🦇', bag: '🎒', bus: '🚌', bug: '🐞', box: BOX };
  const TRI = [['cat', 'cap', 'car'], ['pig', 'pen', 'pan'], ['bed', 'bat', 'bag'], ['bus', 'bug', 'box']];
  const FALSE = { cat: 'E', cap: 'B', car: 'I', pig: 'J', pen: 'A', pan: 'E', bed: 'I', bat: 'P', bag: 'E', bus: 'C', bug: 'J', box: 'P' };   // chữ nhiễu trên biển số
  const spell = w => [...w].map(L);

  const P = {
    gas: 'Con nghe tên chữ, rồi nhấn ga nhé.', chose: 'Con chọn chữ này:', need: 'Mình cần chữ này:', diff: 'Tiếng Anh đọc khác tiếng Việt. Con nghe kỹ nhé.',
    fix: 'Đường đua thiếu biển. Con đặt biển vào chỗ trống nhé.', stop: 'Xe phải dừng ở biển này.', pass: 'Xe vừa đi qua:', sing: 'Con đọc bảng chữ cái, tìm chữ tiếp theo nhé.', then: 'Tiếp theo là:',
    join: 'Con chạm các chữ theo thứ tự nhé.', start: 'Bắt đầu từ chữ:', isThis: 'Biển này là:', done: 'Đúng thứ tự rồi!',
    tow: 'Xe chữ hoa tìm toa chữ thường của mình.', carIs: 'Xe này là chữ:', belly: 'Con nhìn xem bụng chữ quay về bên nào.', shape: 'Chữ hoa và chữ thường phải cùng một tên.', same: 'Hoa và thường, cùng một tên!',
    gara: 'Mỗi xe đọc tên một chữ.', home: 'Con đưa xe về đúng gara nhé.', says: 'Xe này đọc:', garaIs: 'Gara này là chữ:',
    plate: 'Con nghe tên chữ rồi ghép biển số nhé.', again: 'Biển số đọc là:', word: 'Ghép lại thành từ:',
    before: 'Chữ nào đứng ngay trước chữ này?', next: 'Chữ nào đứng ngay sau chữ này?', isB: 'Chữ này đứng ngay trước.', isA: 'Chữ này đứng ngay sau.', two: 'Chữ này cách xa hai bước.',
    bug: 'Có một biển đặt sai thứ tự. Con tìm nhé.', fine: 'Biển này đúng chỗ rồi.', read: 'Mình đọc lần lượt từ đầu nhé.', must: 'Chỗ này phải là:',
    ns: 'Con nghe xem đó là tên hay âm.', name: 'Đây là tên chữ.', snd: 'Đây là âm của chữ.', nIs: 'Tên chữ là:', sIs: 'Âm của chữ là:', nsEnd: 'Mỗi chữ có một tên và một âm.',
    spell: 'Xe đánh vần tên từng chữ. Đó là từ nào?', cw: 'Con chọn từ này:',
    end: 'Về đích rồi! Con thuộc tên chữ tiếng Anh giỏi lắm!',
  };

  // xe đua nhìn ngang, khung 200x110
  const COLS = ['#ff5c6c', '#3f8fff', '#ff9a3d', '#9a63e0', '#2fb8a6'];
  const wheel = x => `<g class="ABC-w"><circle cx="${x}" cy="88" r="19" fill="#4a4560" ${st}/><circle cx="${x}" cy="88" r="8" fill="#fff"/><path d="M${x - 8} 88H${x + 8}M${x} 80V96" stroke="${K}" stroke-width="3"/></g>`;
  const car = (f, txt = '') => `<svg viewBox="0 0 200 110"><path d="M8 34L10 60" ${st}/><path d="M2 28H34V38H2Z" fill="${f}" ${st}/><circle cx="104" cy="28" r="17" fill="#ffd9b0" ${st}/><path d="M86 28A18 18 0 0 1 122 26L104 27Z" fill="#ffd23f" ${st}/><circle cx="112" cy="32" r="2.6" fill="${K}"/><path d="M8 58Q30 50 74 50L84 40H122L140 54Q188 58 194 80Q195 90 186 90H12Q4 88 8 58Z" fill="${f}" ${st}/><path d="M122 40L140 54H118Z" fill="#dff3ff" ${st}/><path d="M178 68h12" stroke="#ffe27a" stroke-width="8" stroke-linecap="round"/>${txt ? `<circle cx="96" cy="70" r="19" fill="#fff" stroke="${K}" stroke-width="4"/><text x="96" y="80" text-anchor="middle" font-size="28" font-weight="900" fill="${K}">${txt}</text>` : `<path d="M66 72H132" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}${wheel(46)}${wheel(152)}</svg>`;
  const sign = (t, cls = '') => G.el('div', 'ABC-s ' + cls, `<b>${t}</b>`);
  const garage = x => `<span class="ABC-g">${`<svg viewBox="0 0 170 150"><path d="M10 58L85 10 160 58V144H10Z" fill="#ffb347" ${st}/><rect x="32" y="66" width="106" height="78" fill="#fff" ${st}/></svg>`}<b>${x}</b></span>`;

  const CSS = `
.ABC-t{position:relative;width:810px;height:330px;margin-bottom:104px;border:6px solid ${K};border-radius:34px;overflow:hidden;background:linear-gradient(#c5ecff 0 46%,#8edb6b 46%);flex:none;box-shadow:0 8px 0 ${K}}
.ABC-t:has(.Q-drag){overflow:visible}
.ABC-t.o{width:640px;height:270px;margin-bottom:0}.ABC-t.c{width:640px;margin-bottom:0}
.ABC-r{position:absolute;left:0;right:0;bottom:18px;height:112px;background:#6d6880;border-top:10px dashed #fff;border-bottom:10px dashed #fff;outline:10px solid #ff5c6c;outline-offset:-10px;box-sizing:border-box}
.ABC-r:after{content:"";position:absolute;left:0;right:0;top:42px;border-top:7px dashed #ffe27a}
.ABC-c{position:absolute;bottom:44px;width:140px;transition:left .5s ease-in-out,top .5s ease-in-out;z-index:6}.ABC-c svg{width:100%;display:block;overflow:visible}
.ABC-c.big{width:270px;bottom:38px;left:60px}.ABC-c.far{transition:left 1s ease-in}
.ABC-c.run .ABC-w{animation:ABC-w .4s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes ABC-w{to{transform:rotate(360deg)}}
.ABC-p{position:absolute;top:24px;width:92px;height:92px}.ABC-p:before{content:"";position:absolute;left:39px;top:88px;height:90px;width:14px;background:#b9b4cc;border:4px solid ${K};box-sizing:border-box}
.ABC-s{position:relative;width:92px;height:92px;box-sizing:border-box;border-radius:24px;border:6px solid ${K};background:#fff;box-shadow:inset 0 0 0 5px #3f8fff;font-size:58px;font-weight:900;line-height:78px;text-align:center;color:${K};transition:transform .2s,background .2s}
.ABC-s.y{box-shadow:inset 0 0 0 5px #ff9a3d;background:#fff3cf;cursor:grab;z-index:7}.ABC-s.no{background:#ffd0da}.ABC-s.yes{background:#d9ffc9}
.ABC-h{position:relative;width:92px;height:92px;box-sizing:border-box;border-radius:24px;border:6px dashed #6d6880;background:#fffc;font-size:50px;font-weight:900;line-height:78px;text-align:center;color:#8d80ab}.ABC-h.over{background:#fff1a8}
.ABC-h .ABC-s{position:absolute;left:-6px;top:-6px}
.ABC-tray{display:flex;gap:16px;align-items:center;min-height:112px}
.ABC-m{position:relative;width:770px;height:636px;border:6px solid ${K};border-radius:38px;background:#8edb6b;flex:none;box-sizing:border-box;overflow:hidden}.ABC-m>svg{position:absolute;inset:0;width:100%;height:100%}.ABC-m .ABC-s{position:absolute}.ABC-m .ABC-c{bottom:auto;width:112px;pointer-events:none}
.ABC-tr{position:absolute;left:-190px;top:22px;width:150px;height:100px}
.ABC-tl{position:absolute;left:326px;bottom:52px;width:150px;height:112px;box-sizing:border-box;border:6px dashed #fff;border-radius:22px;background:#fff5;font-size:72px;font-weight:900;line-height:96px;text-align:center;color:#fff;z-index:5}.ABC-tl.in{border:6px solid ${K};background:#fffaf0;color:${K}}
.ABC-fl{position:absolute;right:16px;top:20px;width:96px;height:150px}
.ABC-sp{position:absolute;left:0;right:0;top:20px;display:flex;justify-content:center;gap:14px}.ABC-sp .ABC-s{font-size:46px}
.ABC-gift{position:absolute;right:52px;top:14px;width:132px;height:132px}.ABC-gift svg{width:100%;height:100%;overflow:visible}
.q_abc3 .K3-card.ABC-ga{min-width:186px;height:172px;font-size:92px;border-radius:30px 30px 46px 46px;background:repeating-linear-gradient(#fffaf0 0 104px,#ff9a3d 104px 114px,#ffe27a 114px 122px);line-height:1;justify-content:flex-start;padding-top:4px}
.q_abc3 .K3-card.ABC-ga.ok{background:#d9ffc9}.q_abc3 .K3-card.ABC-ga.bad{background:#ffd0da}
.q_abc3 .K3-card.ABC-l{min-width:120px;width:120px;height:120px;padding:0;font-size:66px}.q_abc3 .K3-slot i{background:#fff;font-size:70px;font-weight:900}
.ABC-g{position:relative;width:176px;height:156px;display:block}.ABC-g svg{width:100%;height:100%}.ABC-g b{position:absolute;left:0;right:0;top:64px;font-size:74px;line-height:84px}
.q_abc3 .ABC-it .K3-p{width:210px;height:124px}.ABC-ic{font-size:76px;line-height:1.15}
.q_abc3 .Q-bin .Q-got .K3-p{width:44px;height:28px}
`;
  const flag = `<svg viewBox="0 0 96 150"><path d="M12 6V146" stroke-width="9" ${st}/><path d="M14 8H90V60H14Z" fill="#fff" ${st}/>${[0, 1, 2, 3].flatMap(i => [0, 1, 2].filter(j => (i + j) % 2).map(j => `<rect x="${14 + i * 19}" y="${8 + j * 17.3}" width="19" height="17.3" fill="${K}"/>`)).join('')}</svg>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#aee3ff"/><circle cx="1130" cy="90" r="54" fill="#ffe27a"/><g fill="#fff"><ellipse cx="190" cy="130" rx="80" ry="26"/><ellipse cx="240" cy="108" rx="48" ry="30"/><ellipse cx="900" cy="60" rx="70" ry="20"/></g><path d="M0 420Q160 300 340 400T700 380T1060 400T1280 350V800H0Z" fill="#7ccf6a"/><path d="M0 520Q300 440 640 510T1280 480V800H0Z" fill="#5fbb58"/><path d="M-20 800Q120 620 420 640T980 660T1300 560V700Q1120 760 820 740T330 730T170 800Z" fill="#7a748e" stroke="${K}" stroke-width="6"/><path d="M70 800Q180 676 400 684T960 704T1300 632" fill="none" stroke="#ffe27a" stroke-width="7" stroke-dasharray="34 26"/>${[[60, 420, '#ff5c6c'], [150, 390, '#ffd23f'], [1150, 380, '#3f8fff'], [1230, 360, '#ff9a3d']].map(([x, y, f]) => `<path d="M${x} ${y}V${y + 90}" stroke="${K}" stroke-width="6"/><path d="M${x} ${y}l46 16-46 18z" fill="${f}" stroke="${K}" stroke-width="4"/>`).join('')}</svg>`;

  function rounds(c, lv) {
    const col = () => one(COLS);
    const drive = async (e, x, ms = 520) => { e.classList.add('run'); e.style.left = x + 'px'; await c.nap(ms); e.classList.remove('run'); };
    const away = async e => { G.sfx('pop'); e.classList.add('far'); await drive(e, 860, 1000); };
    // đường đua có n cột biển
    const track = n => {
      const el = G.el('div', 'ABC-t', '<div class="ABC-r"></div>'), step = 660 / n, cx = i => 136 + step * (i + .5), cr = G.el('div', 'ABC-c', car(col())); cr.style.left = '4px'; el.append(cr);
      const posts = Array.from({ length: n }, (_, i) => { const p = G.el('div', 'ABC-p'); p.style.left = cx(i) - 46 + 'px'; el.append(p); return p; });
      return { el, cr, posts, home: () => { cr.style.left = '4px'; }, to: i => drive(cr, cx(i) - 70), out: () => away(cr) };
    };
    const small = (inner = '', cls = 'c') => { const el = G.el('div', 'ABC-t ' + cls, `<div class="ABC-r"></div>${inner}`), cr = G.el('div', 'ABC-c big'); el.append(cr); return { el, cr, put: t => { cr.innerHTML = car(fc, t); } , out: () => away(cr) }; };
    const fc = col();

    // nghe tên chữ rồi nhấn ga
    const nghe = (x, all) => () => {
      const s = small(`<div class="ABC-fl">${flag}</div>`); s.put('?');
      return c.choice({
        key: 'nghe-' + low(x), label: `Nghe tên chữ ${x} (với ${all.filter(y => y !== x).join(', ')})`, scene: s.el, options: all.map(y => ({ y, ok: y === x, cls: 'num ABC-ga', html: y })),
        ask: () => c.say([P.gas, L(x)]), explain: async (o, e) => { await c.lit(e, [P.chose, L(o.y)]); if ('AEIGJ'.includes(x)) await c.say(P.diff); await c.say([P.need, L(x)]); }, brief: () => c.say([P.need, L(x)]),
        after: async () => { s.put(x); await c.say(L(x)); await s.out(); },
      });
    };
    // đặt biển còn thiếu: from = chữ đầu, holes = các chỗ trống, extra = biển thừa
    const bien = (from, n, holes, extra, lower) => () => {
      const seq = AZ.slice(from, from + n), show = x => lower ? low(x) : x; let t, tray, slots, signs;
      const at0 = s => slots.find(h => h._s === s), back = s => { const h = at0(s); if (h) h._s = null; tray.appendChild(s); };
      const put = (s, h) => { if (h._s && h._s !== s) back(h._s); back(s); h._s = s; h.appendChild(s); };
      const signAt = i => { const h = slots.find(z => z._i === i); return h ? h._s : t.posts[i].firstChild; };
      return c.make({
        key: `bien-${low(seq[0])}-${holes.map(i => low(seq[i])).join('')}`, label: `Đặt biển còn thiếu ${seq[0]} đến ${seq[n - 1]}: ${holes.map(i => seq[i]).join(', ')}`,
        build(host, api) {
          t = track(n); host.append(t.el); tray = G.el('div', 'ABC-tray'); api.row.append(tray); slots = [];
          seq.forEach((x, i) => { if (!holes.includes(i)) { t.posts[i].append(sign(show(x))); return; } const h = G.el('div', 'ABC-h', '?'); h._i = i; h._x = x; slots.push(h); t.posts[i].append(h); });
          signs = G.shuffle([...holes.map(i => seq[i]), ...extra]).map(x => {
            const s = sign(show(x), 'y'); s._x = x;
            return api.drag(s, { targets: () => [...slots, tray], drop: h => { if (!h) return; if (h === tray) back(s); else put(s, h); }, tap: () => { if (at0(s)) back(s); else { const h = slots.find(z => !z._s); if (h) put(s, h); } } });
          });
          signs.forEach(s => tray.append(s));
        },
        ready: () => slots.every(h => h._s),
        check: () => { const h = slots.find(z => !z._s || z._s._x !== z._x); return h ? { i: h._i, x: h._s ? h._s._x : null } : true; },
        reset: () => { slots.forEach(h => { if (h._s && h._s._x !== h._x) back(h._s); }); t.home(); },
        solve: async fast => { for (const h of slots) { const s = signs.find(z => z._x === h._x); if (h._s !== s) { put(s, h); if (!fast) { G.sfx('pop'); await c.lit(s, L(h._x)); } } } },
        wrong: () => { const r = [...signs].filter(s => extra.includes(s._x)).concat(signs.filter(s => !extra.includes(s._x))); slots.forEach((h, i) => put(r[i], h)); },
        ask: () => c.say(P.fix),
        explain: async r => { for (let i = 0; i <= r.i; i++) await t.to(i); const s = signAt(r.i); s.classList.add('no'); G.sfx('wrong'); await c.lit(s, P.stop); await c.say(L(r.x)); s.classList.remove('no'); if (r.i) await c.lit(signAt(r.i - 1), [P.pass, L(seq[r.i - 1])]); await c.say(P.sing); },
        brief: r => c.say(r.i ? [P.pass, L(seq[r.i - 1]), P.then, L(seq[r.i])] : [P.need, L(seq[0])]),
        after: async () => { t.home(); for (let i = 0; i < n; i++) { await t.to(i); signAt(i).classList.add('yes'); await c.say(L(seq[i])); } await t.out(); },
      });
    };
    // chạm chữ theo thứ tự, xe chạy theo và đường hiện ra
    const noi = (from, n, lower) => () => {
      const seq = AZ.slice(from, from + n), box = G.el('div', 'ABC-m', `<svg viewBox="0 0 758 624">${[[190, 150], [560, 40], [385, 175], [20, 380], [590, 395], [200, 560], [400, 590], [735, 200]].map(([x, y], i) => i % 2 ? `<path d="M${x - 24} ${y}q-6-18 12-20q12-18 26 0q18 2 12 20z" fill="#4fa94a" stroke="${K}" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="#fff"/><circle cx="${x + 12}" cy="${y + 8}" r="9" fill="#fff"/><circle cx="${x - 8}" cy="${y + 11}" r="9" fill="#fff"/><circle cx="${x + 1}" cy="${y + 7}" r="6" fill="#ffd23f"/>`).join('')}<g class="r"></g></svg>`), g = box.querySelector('.r');
      const cells = any([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n), xy = cells.map(k => [30 + (k % 4) * 186 + Math.random() * 44, 16 + (k >> 2) * 204 + Math.random() * 22]);
      const cr = G.el('div', 'ABC-c', car(col())); cr.style.display = 'none'; box.append(cr); let k = 0, lines = '';
      const T = seq.map((x, i) => { const e = sign(lower ? low(x) : x); e.style.left = xy[i][0] + 'px'; e.style.top = xy[i][1] + 'px'; box.append(e); return { el: e, x, i, ok: i === 0 }; });
      const pt = i => [xy[i][0] + 46, xy[i][1] + 118];
      return c.tap({
        key: `noi-${low(seq[0])}-${low(seq[n - 1])}`, label: `Nối chữ theo thứ tự ${seq[0]} đến ${seq[n - 1]}`, scene: box, targets: T, quick: true,
        ask: () => c.say([P.join, P.start, L(seq[0])]),
        explain: async t => { await c.lit(t.el, [P.isThis, L(t.x)]); if (k) await c.lit(T[k - 1].el, [P.pass, L(seq[k - 1])]); await c.say(k ? P.sing : [P.start, L(seq[0])]); },
        brief: () => c.say(k ? [P.then, L(seq[k])] : [P.start, L(seq[0])]),
        found: async t => {
          const [x, y] = pt(t.i); cr.style.display = '';
          if (t.i) { const [a, b] = pt(t.i - 1); lines += `M${a} ${b}L${x} ${y}`; g.innerHTML = `<path d="${lines}" fill="none" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="${lines}" fill="none" stroke="#6d6880" stroke-width="36" stroke-linecap="round"/><path d="${lines}" fill="none" stroke="#ffe27a" stroke-width="5" stroke-dasharray="14 12"/>`; cr.firstChild.style.transform = x < a ? 'scaleX(-1)' : ''; }
          cr.style.left = x - 56 + 'px'; cr.style.top = y - 32 + 'px'; cr.classList.add('run');
          k = t.i + 1; if (T[k]) { T[k].ok = true; T[k].el.dataset.ok = '1'; }
          await c.say(L(t.x)); cr.classList.remove('run');
        },
        after: async () => { for (const t of T) { t.el.classList.add('yes'); await c.nap(90); } await c.say(P.done); },
      });
    };
    // xe chữ hoa kéo toa chữ thường
    const hoathuong = (x, all) => () => {
      const s = small('<div class="ABC-tl">?</div>'), tl = s.el.querySelector('.ABC-tl'); s.put(x); s.cr.style.left = '340px'; tl.style.left = '150px';
      return c.choice({
        key: 'hoa-' + low(x), label: `Chữ hoa ${x}, tìm chữ thường ${low(x)}`, scene: s.el, options: all.map(y => ({ y, ok: y === low(x), cls: 'num', html: y })),
        ask: () => c.say([P.tow, L(x)]), explain: async (o, e) => { await c.lit(e, [P.chose, L(o.y)]); await c.say([P.carIs, L(x)]); await c.say(flip(low(x), o.y) ? P.belly : P.shape); }, brief: () => c.say([P.carIs, L(x), P.shape]),
        after: async () => { tl.textContent = low(x); tl.classList.add('in'); G.sfx('pop'); await c.say([L(x), P.same]); tl.style.transition = 'left 1s ease-in'; tl.style.left = '670px'; await s.out(); },
      });
    };
    // xe đọc tên chữ, bé đưa về gara: phân biệt các tên dễ nhầm
    const gara = set => () => {
      const items = [...set, ...set, ...set].slice(0, set.length === 2 ? 4 : 5);
      return c.sort({
        key: 'gara-' + set.join('').toLowerCase(), label: `Nghe và phân biệt tên chữ ${set.join(', ')}`, bins: set.map(x => ({ id: x, html: garage(x) })), items: items.map((x, i) => ({ bin: x, cls: 'ABC-it', html: `<span class="K3-p">${car(COLS[i % 5])}</span>` })),
        ask: () => c.say([P.gara, P.home]), show: it => c.say(L(it.bin)),
        explain: async (it, b, api) => { await c.lit(api.bins.find(e => e._o === b), [P.garaIs, L(b.id)]); await c.lit(api.el, [P.says, L(it.bin)]); }, brief: (it, b, api) => c.lit(api.el, [P.says, L(it.bin)]),
        placed: async it => { await c.say(L(it.bin)); },
      });
    };
    // nghe đánh vần, ghép biển số
    const bienso = w => () => {
      const s = small(`<div class="ABC-gift">${pic('🎁')}</div>`, 'o'), gift = s.el.querySelector('.ABC-gift'); s.put('?');
      return c.order({
        key: 'bienso-' + w, label: `Nghe tên chữ, ghép biển số ${w.toUpperCase()}`, scene: s.el, slots: ['', '', ''], slotSize: [116, 108],
        items: [...[...w].map((x, pos) => ({ x: x.toUpperCase(), pos })), { x: FALSE[w] }].map(o => ({ ...o, cls: 'ABC-l', html: o.x })),
        ask: () => c.say([P.plate, ...spell(w)]), explain: async o => { await c.say([P.chose, L(o.x)]); await c.say([P.again, ...spell(w)]); }, brief: (o, pos) => c.say([P.need, L(w[pos])]), placed: o => c.say(L(o.x)),
        after: async () => { gift.innerHTML = pic(W[w]); c.retrigger(gift, 'swap'); await c.say([P.word, EN(w)]); await s.out(); },
      });
    };
    // chữ đứng ngay trước, ngay sau
    const canh = (i, d) => () => {
      const t = track(3), x = AZ[i], h = G.el('div', 'ABC-h', '?'); t.posts[1].append(sign(x)); t.posts[1 + d].append(h);
      return c.choice({
        key: `${d < 0 ? 'truoc' : 'sau'}-${low(x)}`, label: `Chữ đứng ngay ${d < 0 ? 'trước' : 'sau'} ${x}`, scene: t.el, options: [d, -d, 2 * d].map(z => ({ z, ok: z === d, cls: 'num', html: AZ[i + z] })),
        ask: () => c.say([d < 0 ? P.before : P.next, L(x)]), explain: async (o, e) => { await c.lit(e, [P.chose, L(AZ[i + o.z])]); await c.say(Math.abs(o.z) === 2 ? P.two : o.z < 0 ? P.isB : P.isA); },
        brief: () => c.say(d < 0 ? [L(AZ[i - 1]), P.then, L(x)] : [L(x), P.then, L(AZ[i + 1])]),
        after: async () => { h.replaceWith(sign(AZ[i + d], 'yes')); t.posts[1 - d].append(sign(AZ[i - d])); for (let j = 0; j < 3; j++) { await t.to(j); await c.say(L(AZ[i - 1 + j])); } await t.out(); },
      });
    };
    // tìm biển đặt sai
    const loi = (from, bad) => () => {
      const n = 6, seq = AZ.slice(from, from + n), other = one([from - 2, from + n + 1]), t = track(n);
      const T = seq.map((x, i) => { const y = i === bad ? AZ[other] : x, e = sign(y); t.posts[i].append(e); return { el: e, x, y, i, ok: i === bad }; });
      return c.tap({
        key: `loi-${low(seq[0])}-${bad}`, label: `Tìm biển sai: ${T.map(z => z.y).join(' ')}`, scene: t.el, targets: T,
        ask: () => c.say(P.bug), explain: async z => { await c.lit(z.i ? [T[z.i - 1].el, z.el] : z.el, [...(z.i && !T[z.i - 1].ok ? [L(T[z.i - 1].y)] : []), L(z.y)]); await c.say([P.fine, P.read]); },
        brief: async () => { await c.say(P.read); for (const z of T.slice(0, bad + 1)) await c.lit(z.el, L(z.y)); },
        after: async () => { await c.say([P.must, L(seq[bad])]); T[bad].el.firstChild.textContent = seq[bad]; G.sfx('pop'); for (let i = 0; i < n; i++) { await t.to(i); T[i].el.classList.add('yes'); } await t.out(); },
      });
    };
    // tên chữ hay âm của chữ
    const tenam = () => {
      const xs = any(Object.keys(SND), 4);
      return c.sort({
        key: 'ten-am', label: `Tên chữ hay âm của chữ: ${xs.join(', ')}`, bins: [{ id: 'n', html: `<span class="ABC-ic">🏷️</span>Tên chữ` }, { id: 's', html: '<span class="ABC-ic">👄</span>Âm' }],
        items: xs.map((x, i) => ({ x, bin: i % 2 ? 's' : 'n', cls: 'ABC-ns', html: `<span style="font-size:104px;line-height:1.1">${x}</span>` })),
        ask: () => c.say(P.ns), show: it => c.say(it.bin === 'n' ? L(it.x) : EN(SND[it.x])),
        explain: async (it, b, api) => { await c.lit(api.el, [P.nIs, L(it.x)]); await c.say([P.sIs, EN(SND[it.x])]); }, brief: it => c.say(it.bin === 'n' ? [L(it.x), P.name] : [EN(SND[it.x]), P.snd]),
        placed: it => c.say(it.bin === 'n' ? P.name : P.snd), after: () => c.say(P.nsEnd),
      });
    };
    // nghe đánh vần bằng tên chữ, chọn hình
    const danhvan = (w, all) => () => {
      const s = small('<div class="ABC-sp"></div>'), sp = s.el.querySelector('.ABC-sp'), q = [...w].map(() => { const e = sign('?'); sp.append(e); return e; }); s.put('');
      s.cr.style.left = '180px';
      const say = async () => { for (let i = 0; i < 3; i++) await c.lit(q[i], L(w[i])); };
      return c.choice({
        key: 'danhvan-' + w, label: `Nghe đánh vần ${w.toUpperCase().split('').join('-')}, chọn hình`, scene: s.el, options: all.map(y => ({ y, ok: y === w, cls: 'pic', html: card(W[y]) })),
        ask: async () => { await c.say(P.spell); await say(); }, explain: async (o, e) => { await c.lit(e, [P.cw, EN(o.y), ...spell(o.y)]); await c.say(P.again); await say(); },
        brief: async () => { q.forEach((e, i) => { e.firstChild.textContent = w[i]; }); await say(); await c.say(EN(w)); },
        after: async () => { q.forEach((e, i) => { e.firstChild.textContent = w[i]; e.classList.add('yes'); }); await say(); await c.say([P.word, EN(w)]); await s.out(); },
      });
    };

    const listen = (sets, n) => any(sets, n).map(s => nghe(one(s), s));
    if (lv === 1) {
      const [a, b] = listen(FAR, 2), x = one(SAME), f = one([0, 1, 2, 3]);
      return [a, noi(0, 6), hoathuong(x, [low(x), ...any(SAME.filter(y => y !== x && !(x + y).match(/UV|VU|VW|WV|UW|WU|CO|OC/)), 2).map(low)]), bien(f, 5, any([1, 2, 3, 4], 2).sort(), [AZ[f + 9]]), b];
    }
    if (lv === 2) {
      const d = one(DIFF), f = 4 + Math.floor(Math.random() * 15), g = 6 + Math.floor(Math.random() * 11);
      return [listen(NEAR, 1)[0], noi(g, 8), hoathuong(d[0], [low(d[0]), d[1], d[2]]), gara(one(SETS)), bien(f, 6, any([1, 2, 3, 4, 5], 3).sort(), [AZ[one([f - 1, f + 6])]]), bienso(one(Object.keys(W)))];
    }
    const [i, j] = any(Array.from({ length: 20 }, (_, k) => k + 3), 2), f = 3 + Math.floor(Math.random() * 16), tri = one(TRI);
    return [canh(i, -1), loi(3 + Math.floor(Math.random() * 15), one([1, 2, 3, 4])), tenam, danhvan(one(tri), tri), canh(j, one([1, -1])), bien(f, 6, [1, 2, 3, 4], [AZ[f + 6]], true)];
  }

  G.Q.add({
    id: 'abc', fresh: true, area: 'phonics', skill: 'ph.tenchu', trains: ['ph.xep', 'ph.ghep'],
    title: 'Đường Đua ABC', icon: '🏎️', who: '🏁',
    story: h => `${h} ơi, đường đua chữ cái cần tay lái giỏi!`,
    goals: ['Mình nghe tên chữ tiếng Anh rồi lái xe nhé.', 'Mình phân biệt các tên chữ nghe gần giống nhé.', 'Thử thách khó đây! Chữ nào trước, chữ nào sau?'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...AZ.map(L), ...[...Object.keys(W), ...Object.values(SND)].map(EN)],
  });
})();


// ===== Nhiệm vụ "Quái Ăn Âm" (amdau) — quái đầu bếp chỉ ăn món có đúng âm: âm đầu, âm cuối, âm giữa =====
(function () {
  const { EN, card, pic } = G.K3, K = '#2b2140', S5 = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const mix = (l, n = l.length) => G.shuffle([...l]).slice(0, n), one = l => mix(l, 1)[0];
  // âm rời: cùng cách viết với bài Xưởng Âm, đều đã có giọng
  const SND = { a: 'aa', e: 'eh', i: 'ih', o: 'aw', u: 'uh', b: 'buh', d: 'duh', f: 'ffff', g: 'guh', h: 'huh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh' };
  const S = x => EN(SND[x]), show = x => (x === 'k' ? 'c k' : x);
  const LOG = `<path d="M26 34h54a16 22 0 0 1 0 44H26z" fill="#a9764a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="16" ry="22" fill="#e6bd8a" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="56" rx="8" ry="11" fill="none" stroke="#a9764a" stroke-width="3"/><path d="M52 44h16M56 58h26M50 68h18" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>`;
  const NET = `<path d="M58 36L92 94" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M58 36L92 94" stroke="#e0a45c" stroke-width="6" stroke-linecap="round"/><path d="M6 26Q10 82 30 92Q52 80 62 26z" fill="#e2f5ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M20 34Q22 70 30 90M34 36V90M48 34Q44 66 32 90M9 48Q34 60 58 48M14 66Q32 76 52 66" fill="none" stroke="#5a9cc8" stroke-width="3"/><ellipse cx="34" cy="26" rx="29" ry="12" fill="#c4e6f7" stroke="${K}" stroke-width="6"/>`;
  const PAN = `<path d="M62 50H96" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M64 50H95" stroke="#a9643a" stroke-width="7" stroke-linecap="round"/><circle cx="38" cy="50" r="33" fill="#5b6472" stroke="${K}" stroke-width="5"/><circle cx="38" cy="50" r="23" fill="#7c8796"/><path d="M24 44q6-10 16-10" stroke="#c3ccd8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  // từ: âm đầu, âm giữa (chỉ nguyên âm ngắn), âm cuối. Âm cuối không dạy: v = nguyên âm hoặc r, z = âm xì khác, q = âm mũi khác, c = âm bật khác
  const W = {};
  `sun su n ☀️|sock so k 🧦|soap s- p 🧼|sandwich s- c 🥪|map ma p 🗺️|moon m- n 🌙|milk m- k 🥛|monkey m- v 🐒|mouse m- s 🐭|mango m- v 🥭|bus bu s 🚌|bed be d 🛏️|bell be l 🔔|bee b- v 🐝|ball b- l ⚽|banana b- v 🍌|book b- k 📖|bag ba g 👜|pig pi g 🐷|pen pe n 🖊️|pan pa n @PAN|pizza p- v 🍕|dog do g 🐶|duck du k 🦆|door d- v 🚪|tent t- t ⛺|tiger t- v 🐯|tomato t- v 🍅|cat ka t 🐱|cup ku p ☕|car k- v 🚗|key k- v 🔑|cow k- v 🐮|fox fo z 🦊|fish fi z 🐟|foot f- t 🦶|hat ha t 🎩|hen he n 🐔|house h- s 🏠|horse h- s 🐴|lemon l- n 🍋|lion l- n 🦁|leg le g 🦵|log lo g @LOG|nut nu t 🥜|nose n- z 👃|net ne t @NET|goat g- t 🐐|guitar g- v 🎸|kiss ki s 😘`
    .split('|').forEach(r => { const [w, a, z, e] = r.split(' '); W[w] = { w, p: [a[0], a[1], z], art: { '@LOG': LOG, '@NET': NET, '@PAN': PAN }[e] || e }; });
  const ALL = Object.values(W), of = (pos, t) => ALL.filter(x => x.p[pos] === t);
  // hai âm dễ lẫn thì không để chung một câu; âm cuối gộp cả nhóm bật hơi
  const NEAR = [['bp', 'td', 'kg', 'mn', 'sfz', 'lr', 'nl'], ['ae', 'ei', 'ao', 'au', 'ou'], ['ptkgdbc', 'mnq', 'szf']];
  const far = (pos, a, b) => a !== b && a !== '-' && !NEAR[pos].some(g => g.includes(a) && g.includes(b));
  const others = (pos, t) => ALL.filter(x => far(pos, x.p[pos], t));

  const P = {
    s0: 'Quái này chỉ ăn món bắt đầu bằng âm', s2: 'Quái này chỉ ăn món kết thúc bằng âm', which: 'Con cho Quái ăn món nào?', all: 'Con đút hết các món đúng âm vào miệng Quái nhé.',
    b0: 'Mỗi Quái thích một âm ở đầu từ.', b1: 'Mỗi Quái thích một âm ở giữa từ.', b2: 'Mỗi Quái thích một âm ở cuối từ.', give: 'Con nghe tên món, rồi đưa cho đúng Quái nhé.', likes: 'Quái này thích âm',
    you: 'Con chọn', p0: 'Từ này bắt đầu bằng âm', p1: 'Ở giữa từ này là âm', p2: 'Từ này kết thúc bằng âm', no2: 'Từ này không kết thúc bằng âm',
    swap0: 'Âm đó ở cuối từ. Mình cần âm ở đầu từ.', swap2: 'Âm đó ở đầu từ. Mình cần âm ở cuối từ.', left: 'Trên bàn vẫn còn một món đúng âm.',
    sick0: 'Quái đau bụng rồi! Có một món khác âm đầu với các món kia.', sick1: 'Quái đau bụng rồi! Có một món khác âm giữa với các món kia.', out: 'Con tìm và lấy món đó ra nhé.', same: 'Món này cũng có âm đó:', odd: 'Con tìm món có âm khác nhé.', well: 'Quái hết đau bụng rồi!',
    where: 'Sâu Quái có đầu, bụng, đuôi, giống đầu, giữa và cuối từ.', inw: 'Trong từ này:', find: 'âm này nằm ở đâu?', part: 'Chỗ con chọn là âm', seek: 'Mình đang tìm âm',
    chain: 'Con nối các món thành một hàng nhé.', rule: 'Món trước kết thúc bằng âm nào, món sau bắt đầu bằng âm đó.', prev: 'Món trước kết thúc bằng âm', yum: 'Măm măm! Ngon quá!', end: 'Quái no bụng rồi! Tai con nghe âm giỏi lắm!',
  };
  const TIP = {
    s: 'Âm này xì dài như con rắn.', m: 'Âm này mình ngậm hai môi lại.', b: 'Hai môi chạm nhau rồi bật ra, cổ rung lên.', p: 'Hai môi chạm nhau rồi bật hơi ra.', f: 'Răng trên chạm môi dưới rồi thổi nhẹ.',
    h: 'Âm này giống như mình hà hơi.', k: 'Âm này bật hơi ra từ phía trong họng.', g: 'Âm này ở phía trong họng, cổ rung lên.', d: 'Đầu lưỡi chạm phía trên rồi bật, cổ rung lên.', t: 'Đầu lưỡi chạm phía trên rồi bật hơi ra.',
    l: 'Đầu lưỡi chạm phía trên và giữ ở đó.', n: 'Đầu lưỡi chạm phía trên, tiếng đi ra đằng mũi.', a: 'Âm này miệng mở rộng.', i: 'Âm này miệng mở nhỏ, hơi cười.', u: 'Âm này miệng mở vừa, thả lỏng.', e: 'Âm này miệng mở vừa, hơi kéo sang hai bên.', o: 'Âm này miệng mở tròn.',
  };

  // ----- hình Quái: mỗi âm một màu, một kiểu tai và số mắt -----
  const COL = ['#7ed957', '#ff8fb8', '#5cc8f2', '#ffb347', '#b58cf5', '#ff7f6b', '#3fcfae', '#f2cf3a'], idx = t => Math.max(0, 'smbkhfldtpngraeiou'.indexOf(t));
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S5}/><circle cx="${x + 2}" cy="${y + 2}" r="${r * .48}" fill="${K}"/><circle cx="${x + 4}" cy="${y - 1}" r="${r * .17}" fill="#fff"/>`;
  function mon(t, o = {}) {
    const n = o.sick ? 4 : idx(t), c = o.sick ? '#a9cf6a' : COL[n % 8], by = o.sick ? 218 : 226;
    const ears = [`<path d="M34 112L20 70L62 92zM166 112L180 70L138 92z" fill="#fff3d0" ${S5}/>`, `<circle cx="32" cy="98" r="20" fill="${c}" ${S5}/><circle cx="168" cy="98" r="20" fill="${c}" ${S5}/>`, `<path d="M40 104Q18 88 24 66M160 104Q182 88 176 66" fill="none" ${S5}/><circle cx="24" cy="64" r="10" fill="#ffd23f" ${S5}/><circle cx="176" cy="64" r="10" fill="#ffd23f" ${S5}/>`][n % 3];
    const eyes = o.well ? eye(70, 108, 17) + eye(130, 108, 17) : o.sick ? `<path d="M58 104l22 10l-22 10M142 104l-22 10l22 10" fill="none" ${S5}/>` : [eye(72, 108, 18) + eye(128, 108, 18), eye(100, 104, 25), eye(60, 112, 14) + eye(100, 100, 16) + eye(140, 112, 14)][(n >> 1) % 3];
    const mouth = o.well ? `<path d="M58 134H142Q136 166 100 166T58 134z" fill="#7a1f3d" ${S5}/>` : o.sick ? `<path d="M66 144q11-12 22 0t24 0t22 0" fill="none" ${S5}/>` : `<g class="AMD-mouth"><path d="M42 138H158Q152 180 100 180T42 138z" fill="#7a1f3d" ${S5}/><path d="M74 172Q100 154 126 172Q100 184 74 172z" fill="#ff7f9f"/><path d="M52 139l9 14l9-14zM76 139l9 14l9-14zM106 139l9 14l9-14zM130 139l9 14l9-14z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`;
    const hat = o.hat ? `<path d="M52 82V58Q26 48 40 26Q54 8 72 18Q100-8 128 18Q146 8 160 26Q174 48 148 58V82z" fill="#fff" ${S5}/><text x="100" y="${/[gp]/.test(o.hat) ? 58 : 69}" text-anchor="middle" font-size="${o.hat.length > 1 ? 48 : 66}" font-weight="900" fill="#d6336c">${o.hat}</text>` : '';
    const dots = o.pos == null ? '' : [0, 1, 2].map(i => `<circle cx="${62 + i * 38}" cy="${by}" r="${i === o.pos ? 17 : 11}" fill="${i === o.pos ? '#ff4f7b' : '#fff'}" ${S5}/>`).join('');
    return `<svg viewBox="0 ${o.hat ? 0 : 48} 200 ${o.hat ? 296 : 248}"><path d="M46 274h38v14H36q0-14 10-14zM116 274h38q10 0 10 14h-48z" fill="${c}" ${S5}/>${ears}<path d="M100 76C168 76 176 128 182 178C198 262 164 282 100 282S2 262 18 178C24 128 32 76 100 76z" fill="${c}" ${S5}/><ellipse cx="100" cy="${by}" rx="${o.sick ? 82 : 72}" ry="${o.sick ? 57 : 44}" fill="#fffaf0" ${S5}/>${eyes}${mouth}${hat}${dots}</svg>`;
  }

  const CSS = `
.AMD-m{position:relative;height:100%;animation:AMD-bob 2.6s ease-in-out infinite;transform-origin:50% 100%}.AMD-m>svg{height:100%;display:block;overflow:visible}
@keyframes AMD-bob{50%{transform:scale(1.02,.975)}}
.AMD-mouth{transform-box:fill-box;transform-origin:50% 0}.AMD-m.chew .AMD-mouth{animation:AMD-chew .26s 5}@keyframes AMD-chew{50%{transform:scaleY(.2)}}
.AMD-one{height:430px;margin-right:60px}
.q_amdau3 .K3-card.pic{width:220px;height:204px}.q_amdau3 .K3-card.pic .K3-p{width:160px;height:160px}
.AMD-feed{display:flex;align-items:center;gap:26px;margin-right:100px}.AMD-feed .AMD-m{height:500px;border-radius:60px}.AMD-m.over{filter:drop-shadow(0 0 16px #ffe680)}
.AMD-in{position:absolute;left:14%;right:14%;top:61.5%;height:29.5%;display:flex;align-items:center;justify-content:center;gap:0}
.AMD-pos{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;height:52px;padding:0 18px;background:#fffaf0;border:5px solid ${K};border-radius:30px}.AMD-pos i{width:18px;height:18px;border-radius:50%;background:#fff;border:4px solid ${K}}.AMD-pos i.on{width:30px;height:30px;background:#ff4f7b}
.AMD-f.g-locked,.AMD-s.g-locked{opacity:.88;filter:none}.AMD-f.Q-lit,.AMD-s.Q-lit{opacity:1}
.AMD-tray{display:grid;grid-template-columns:repeat(2,142px);gap:12px;padding:16px;background:#c98a5a;border:6px solid ${K};border-radius:34px;box-shadow:0 9px 0 ${K}}
.AMD-cell{width:142px;height:132px;border-radius:26px;background:rgba(255,255,255,.35)}
.AMD-f{width:142px;height:132px;border-radius:26px;background:#fffaf0;border:5px solid ${K};padding:8px;display:flex;align-items:center;justify-content:center}.AMD-f svg{width:106px;height:106px}
.AMD-in .AMD-f{width:80px;height:100px;background:none;border:0;padding:0}.AMD-in .AMD-f svg{width:70px;height:70px}
.AMD-f.bad{background:#ffd0da;border-radius:26px}
.AMD-sick{height:660px}.AMD-sick .AMD-g{position:absolute;left:50%;top:69.2%;transform:translate(-50%,-50%);display:grid;grid-template-columns:repeat(2,132px);gap:8px 14px}
.AMD-sick .AMD-f{width:132px;height:124px;background:#fff;border-color:#bdb2d6}.AMD-sick .AMD-f svg{width:96px;height:96px}.AMD-sick .AMD-f.found{animation:AMD-out .8s both}@keyframes AMD-out{to{transform:translate(0,-190px) scale(1.15)}}
.q_amdau3 .K3-card.Q-bin .K3-p{width:128px;height:128px}.q_amdau3 .K3-card.Q-bin{font-size:50px;line-height:.9;gap:0}.q_amdau3 .Q-bin .Q-got .K3-p{width:30px;height:30px}
.q_amdau3 .Q-item{width:250px;height:230px}.q_amdau3 .Q-item .K3-p{width:180px;height:180px}
.AMD-w{width:210px;height:200px;padding:10px;box-sizing:border-box}.AMD-w svg{width:160px;height:160px}
.AMD-worm{display:flex;align-items:center}.AMD-s{width:226px;height:226px;border-radius:50%;background:var(--c);border:7px solid ${K};margin:0 -7px;padding:0;position:relative}.AMD-s svg{position:absolute;inset:-7px;width:226px;height:226px;overflow:visible;pointer-events:none}
.AMD-s:first-child{z-index:3}.AMD-s:nth-child(2){z-index:2}.q_amdau3 .AMD-s.glow,.q_amdau3 .AMD-s.found{border-radius:50%}
.q_amdau3 .K3-cards.wide .K3-card.pic{width:168px;height:172px}.q_amdau3 .K3-cards.wide .K3-p{width:130px;height:130px}
.q_amdau3 .K3-slots{gap:36px;margin-right:110px}.q_amdau3 .K3-slot.Q-lit{border-radius:34px}.q_amdau3 .K3-slot{position:relative}.q_amdau3 .K3-slot .K3-p{width:104px;height:104px}.q_amdau3 .K3-slot+.K3-slot::before{content:"";position:absolute;left:-36px;top:50%;width:24px;height:16px;margin-top:-14px;border:6px solid ${K};border-radius:14px;background:#ffd23f}
.AMD-cook{height:270px}
`;
  const shroom = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 0q4-30 0-46h24q-4 20 0 46z" fill="#fff0d8" ${S5}/><path d="M-46-42Q-40-92 0-92T46-42Q0-28-46-42z" fill="${c}" ${S5}/><circle cx="-16" cy="-62" r="8" fill="#fff"/><circle cx="14" cy="-70" r="7" fill="#fff"/></g>`;
  const pot = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-54-60h108l-10 60h-88z" fill="${c}" ${S5}/><rect x="-62" y="-72" width="124" height="16" rx="8" fill="${c}" ${S5}/><g fill="#fff" opacity=".45"><circle cx="-14" cy="-98" r="13"/><circle cx="10" cy="-122" r="17"/><circle cx="-8" cy="-152" r="11"/></g></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="amdG" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#a889e8"/><stop offset="1" stop-color="#4b3590"/></radialGradient></defs><rect width="1280" height="800" fill="url(#amdG)"/><path d="M0 0h1280v70Q1230 150 1190 76Q1130 120 1080 66Q1010 160 950 70Q880 104 800 62Q700 112 620 62Q540 126 460 66Q390 110 330 68Q260 170 190 72Q110 130 70 78Q30 150 0 90z" fill="#35246e"/><path d="M0 670Q320 634 640 660T1280 650V800H0z" fill="#6b4a9e" ${S5}/><g fill="#7f5cb5"><ellipse cx="420" cy="730" rx="70" ry="13"/><ellipse cx="860" cy="750" rx="90" ry="14"/><ellipse cx="620" cy="700" rx="46" ry="9"/></g><path d="M20 300h180v16H20z" fill="#a9643a" ${S5}/>${pot(76, 298, '#ff8a5c')}<path d="M136 298v-46q18-18 36 0v46z" fill="#7ed9ff" ${S5}/>${shroom(1190, 690, 1.35, '#ff6b8f')}${shroom(1118, 716, .8, '#ffd23f')}${shroom(70, 540, .9, '#5cc8f2')}<path d="M1120 440h150v16h-150z" fill="#a9643a" ${S5}/>${pot(1200, 438, '#6fd6b0')}<g fill="#ffe680">${[[300, 200], [980, 230], [250, 430], [1050, 540], [1090, 350]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="14" opacity=".25"/>`).join('')}</g></svg>`;

  function rounds(c, lv) {
    const monEl = (t, o, cls = '') => G.el('div', 'AMD-m ' + cls, mon(t, o)), has = (x, pos) => !!SND[x.p[pos]];
    const names = async els => { for (const [e, x] of els) await c.lit(e, EN(x.w)); };
    const chew = async m => { m.classList.add('chew'); G.sfx('pop'); await c.nap(1300); m.classList.remove('chew'); };
    // vì sao món này chưa đúng: đọc từ, âm ở chỗ đang hỏi, rồi âm Quái cần
    const why = async (el, x, pos, t) => {
      await c.lit(el, [P.you, EN(x.w)]);
      await c.say(has(x, pos) ? [P['p' + pos], S(x.p[pos])] : [P.no2, S(t)]);
      await c.say([P.likes, S(t)]); if (x.p[2 - pos] === t) await c.say(P['swap' + pos]);
      await c.say(TIP[t]);
    };
    const tell = (x, pos) => c.say([EN(x.w), P['p' + pos], S(x.p[pos])]);

    // chọn một món cho Quái; mức 2 có món mang đúng âm nhưng sai chỗ
    const pick = (pos, T, n) => () => {
      const t = one(T), x = one(of(pos, t)), pool = others(pos, t).filter(y => pos === 2 || has(y, pos)), trap = lv > 1 ? mix(pool.filter(y => y.p[2 - pos] === t), 1) : [];
      const list = [x, ...trap, ...mix(pool.filter(y => !trap.includes(y) && y.p[2 - pos] !== t), n - 1 - trap.length)], m = monEl(t, { hat: show(t), pos: lv > 1 ? pos : null }, 'AMD-one');
      return c.choice({
        key: `chon${pos}-${t}-${x.w}`, label: `Âm ${pos ? 'cuối' : 'đầu'} /${t}/: ${x.w}`, scene: m,
        options: list.map(y => ({ x: y, ok: y === x, cls: 'pic', html: card(y.art) })),
        ask: async () => { await c.say([P['s' + pos], S(t)]); await names([...c.main.querySelectorAll('.K3-card')].map(e => [e, e._o.x])); await c.say([P.which, S(t)]); },
        explain: (o, el) => why(el, o.x, pos, t), brief: () => tell(x, pos),
        after: async el => {
          const a = el.querySelector('svg').getBoundingClientRect(), b = m.querySelector('.AMD-mouth').getBoundingClientRect(), f = el.querySelector('.K3-p');
          f.style.cssText = `position:relative;z-index:40;transition:transform .7s;transform:translate(${b.x + b.width / 2 - a.x - a.width / 2}px,${b.y + b.height / 2 - a.y - a.height / 2}px) scale(.3)`;
          await c.nap(700); f.style.visibility = 'hidden'; await chew(m); await tell(x, pos);
        },
      });
    };

    // chia món cho hai, ba Quái
    const sort = (pos, bins, n) => () => c.sort({
      key: `chia${pos}-${bins.join('')}`, label: `Chia theo âm ${['đầu', 'giữa', 'cuối'][pos]}: ${bins.map(b => `/${b}/`).join(' ')}`,
      bins: bins.map(t => ({ id: t, html: `<span class="K3-p">${mon(t)}</span>${show(t)}` })),
      items: mix(bins).flatMap((t, i) => mix(of(pos, t), Math.ceil((n - i) / bins.length))).map(x => ({ x, bin: x.p[pos], html: card(x.art) })),
      ask: async replay => {
        if (!replay) await c.say(P['b' + pos]);
        for (const e of c.main.querySelectorAll('.Q-bin')) await c.lit(e, [P.likes, S(e._o.id)]);
        if (!replay) await c.say(P.give);
      },
      show: async it => { await c.say(EN(it.x.w)); await c.nap(250); await c.say(EN(it.x.w)); },
      explain: async (it, bin, api) => { await c.lit(api.bins.find(e => e._o.id === bin.id), [P.likes, S(bin.id)]); await c.lit(api.el, [EN(it.x.w), P['p' + pos], S(it.bin)]); await c.say(TIP[it.bin]); },
      brief: it => tell(it.x, pos),
      placed: it => c.say([S(it.bin), EN(it.x.w)]),
      after: () => c.say(P.yum),
    });

    // tự đút: kéo hoặc chạm món vào miệng, chạm món trong bụng để lấy ra
    const feed = (pos, T, good, bad) => () => {
      const t = one(T), ok = mix(of(pos, t), good), trap = lv > 1 ? mix(others(pos, t).filter(y => y.p[2 - pos] === t), 1) : [];
      const list = mix([...ok, ...trap, ...mix(others(pos, t).filter(y => !trap.includes(y) && (pos === 2 || has(y, pos)) && (lv > 1 || y.p[2 - pos] !== t)), bad - trap.length)]);
      let F, m, belly; const inn = f => f.b.parentNode === belly, put = (f, on) => { (on ? belly : f.cell).appendChild(f.b); };
      return c.make({
        key: `dut${pos}-${t}`, label: `Đút món có âm ${pos ? 'cuối' : 'đầu'} /${t}/`,
        build(host, api) {
          const box = G.el('div', 'AMD-feed'), tray = G.el('div', 'AMD-tray'); m = monEl(t, { hat: show(t) }); belly = G.el('div', 'AMD-in'); m.appendChild(belly); if (lv > 1) m.appendChild(G.el('div', 'AMD-pos', [0, 1, 2].map(i => `<i class="${i === pos ? 'on' : ''}"></i>`).join(''))); box.append(m, tray); host.appendChild(box);
          const move = async (f, on) => {      // đọc tên món vừa đút, khoá nút trong lúc đọc
            if (on === inn(f)) return; if (on && belly.children.length > 3) { G.sfx('wrong'); return; }
            put(f, on); const all = [...api.ctl, api.row.querySelector('.Q-ok'), host.parentNode.querySelector('.K3-ear')]; c.lock(all, true); if (on) { m.classList.remove('chew'); void m.offsetWidth; m.classList.add('chew'); }
            await c.say(EN(f.x.w)); c.open(all);
          };
          F = list.map(x => {
            const cell = G.el('div', 'AMD-cell'), b = G.el('button', 'AMD-f', pic(x.art)), f = { x, b, cell }; cell.appendChild(b); tray.appendChild(cell);
            const go = on => move(f, on).catch(() => {});       // rời bài giữa chừng thì thôi
            api.drag(b, { targets: () => [m], drop: g => go(!!g), tap: () => go(!inn(f)) }); return f;
          });
        },
        ready: () => belly.children.length > 0,
        check: () => { const b = F.find(f => inn(f) && !ok.includes(f.x)), l = F.find(f => !inn(f) && ok.includes(f.x)); return b ? { b } : l ? { l } : true; },
        reset: () => F.forEach(f => { if (!ok.includes(f.x)) put(f, false); }),
        wrong: () => F.forEach(f => put(f, f === F.find(g => !ok.includes(g.x)))),
        solve: async fast => { for (const f of F) { const on = ok.includes(f.x); if (on && !fast && !inn(f)) { put(f, true); await c.say([EN(f.x.w), S(t)]); } else put(f, on); } },
        ask: async replay => { await c.say([P['s' + pos], S(t)]); await names(F.map(f => [f.b, f.x])); if (!replay) await c.say(P.all); },
        explain: async r => { if (r.b) { r.b.b.classList.add('bad'); await why(r.b.b, r.b.x, pos, t); r.b.b.classList.remove('bad'); } else { await c.say(P.left); await c.lit(r.l.b, EN(r.l.x.w)); await tell(r.l.x, pos); } },
        brief: () => c.say([P.likes, S(t)]),
        after: async () => { await chew(m); for (const f of F) if (inn(f)) await c.lit(f.b, [EN(f.x.w), S(t)]); await c.say(P.yum); },
      });
    };

    // Quái đau bụng: tìm món khác âm, không nói trước âm nào
    const sick = (pos, T) => () => {
      const t = one(T), same = mix(of(pos, t), 3), bad = one(others(pos, t).filter(y => has(y, pos))), m = monEl(t, { sick: 1 }, 'AMD-sick'), g = G.el('div', 'AMD-g'); m.appendChild(g);
      const Q = mix([...same, bad]).map(x => { const el = G.el('button', 'AMD-f', pic(x.art)); g.appendChild(el); return { x, el, ok: x === bad }; });
      return c.tap({
        key: `dau${pos}-${t}-${bad.w}`, label: `Món khác âm ${pos ? 'giữa' : 'đầu'}: ${same.map(x => x.w).join(', ')} / ${bad.w}`, scene: m, targets: Q, reshuffle: () => mix(Q).forEach(q => g.appendChild(q.el)),
        ask: async () => { await c.say(P['sick' + pos]); await names(Q.map(q => [q.el, q.x])); await c.say(P.out); },
        explain: async q => { const f = Q.find(z => !z.ok && z !== q); await c.lit(q.el, [P.you, EN(q.x.w), P['p' + pos], S(t)]); await c.lit(f.el, [P.same, EN(f.x.w), S(t)]); await c.say(P.odd); },
        brief: async () => { for (const q of Q) await c.lit(q.el, [EN(q.x.w), S(q.x.p[pos])]); },
        found: () => c.nap(850),
        after: async () => { m.querySelector('svg').outerHTML = mon(t, { sick: 1, well: 1 }); await tell(bad, pos); for (const q of Q) if (!q.ok) await c.lit(q.el, [EN(q.x.w), S(t)]); await c.say(P.well); },
      });
    };

    // Sâu Quái ba khúc: âm nằm ở đầu, giữa hay cuối từ
    const worm = (x, pos, first) => () => {
      const FACE = ['<path d="M70 14Q50-14 26-6M120 8Q124-24 150-26" fill="none" stroke="#2b2140" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="-6" r="10" fill="#ffd23f"/><circle cx="152" cy="-26" r="10" fill="#ffd23f"/>' + eye(76, 92, 23) + eye(136, 92, 23) + `<path d="M70 140q36 34 72 0z" fill="#7a1f3d" ${S5}/>`, `<path d="M82 40q-18 74 0 148M144 40q18 74 0 148" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".7"/>`, `<path d="M218 92Q262 84 268 44Q288 108 218 136z" fill="#ffd23f" ${S5}/><circle cx="84" cy="84" r="13" fill="#fff" opacity=".7"/><circle cx="136" cy="118" r="17" fill="#fff" opacity=".7"/><circle cx="84" cy="150" r="10" fill="#fff" opacity=".7"/>`];
      const box = G.el('div', 'Q-stack', `<div class="K3-panel AMD-w">${pic(x.art)}</div>`), row = G.el('div', 'AMD-worm'); box.appendChild(row);
      const Q = [0, 1, 2].map(i => { const el = G.el('button', 'AMD-s', `<svg viewBox="0 0 226 226">${FACE[i]}</svg>`); el.style.setProperty('--c', ['#7ed957', '#5cc8f2', '#ff9fc4'][i]); row.appendChild(el); return { i, el, ok: i === pos }; });
      const walk = async () => { for (const q of Q) { await c.lit(q.el, S(x.p[q.i])); await c.nap(250); } await c.lit(Q.map(q => q.el), EN(x.w)); };
      return c.tap({
        key: `cho-${x.w}-${x.p[pos]}`, label: `Âm /${x.p[pos]}/ ở đâu trong ${x.w}`, scene: box, targets: Q,
        ask: async replay => { if (first && !replay) await c.say(P.where); await c.lit(box.firstChild, [P.inw, EN(x.w)]); await c.say([P.find, S(x.p[pos])]); },
        explain: async q => { await c.lit(q.el, [P.part, S(x.p[q.i])]); await c.say([P.seek, S(x.p[pos])]); await c.lit(Q.map(z => z.el), EN(x.w)); }, brief: walk, after: walk,
      });
    };

    // nối đuôi: âm cuối món trước là âm đầu món sau
    const chain = str => () => {
      const L = str.split(' ').map(w => W[w]), [st, ...go] = L, link = go.slice(0, 3), extra = go[3], cook = monEl('h', {}, 'AMD-cook'); let head;
      const slotOf = (k, api) => (k ? api.slots[k - 1] : head);
      return c.order({
        key: 'noi-' + L.slice(0, 4).map(x => x.w).join('-'), label: 'Nối âm cuối với âm đầu: ' + L.slice(0, 4).map(x => x.w).join(', '), scene: cook, slots: ['', '', ''], slotSize: [134, 134],
        items: [...link.map((x, pos) => ({ x, pos })), { x: extra }].map(o => ({ ...o, cls: 'pic', html: card(o.x.art) })),
        ask: async replay => {
          if (!head) { head = G.el('div', 'K3-slot full', `<i style="width:134px;height:134px">${card(st.art)}</i>`); cook.nextSibling.prepend(head); }
          if (!replay) await c.say(P.chain); await c.say(P.rule); await c.lit(head, EN(st.w));
          await names([...c.main.querySelectorAll('.K3-card')].map(e => [e, e._o.x]));
        },
        placed: async (o, k) => { await c.say([S(o.x.p[0]), EN(o.x.w)]); },
        explain: async (o, k, api) => { await c.say([P.you, EN(o.x.w), P.p0, S(o.x.p[0])]); const s = slotOf(k, api), pr = L[k]; s.classList.add('lit'); await c.say([EN(pr.w), P.prev, S(pr.p[2])]); s.classList.remove('lit'); },
        brief: async (o, k, api) => { const s = slotOf(k, api); s.classList.add('lit'); await c.say([P.prev, S(L[k].p[2]), EN(link[k].w)]); s.classList.remove('lit'); },
        after: async () => { for (const x of L.slice(0, 4)) await c.say(EN(x.w)); await chew(cook); await c.say(P.yum); },
      });
    };

    if (lv === 1) {
      const [a, b] = mix(['s', 'm']);
      return [sort(0, ['s', 'm'], 4), pick(0, [a], 2), feed(0, [b], 2, 2), pick(0, ['b', 'k', 'h', 'f', 'l'], 3), sort(0, one([['b', 's'], ['m', 'k'], ['h', 'm'], ['b', 'l']]), 4)];
    }
    if (lv === 2) return [
      pick(0, ['s', 'p', 'd', 'l', 'n', 't'], 3), sort(0, one([['p', 'd', 's'], ['b', 'f', 'k'], ['t', 'm', 'h'], ['l', 'd', 'm'], ['k', 'n', 'p']]), 5), feed(0, ['p', 'k', 's', 'b', 'm', 't'], 3, 3),
      pick(2, ['t', 'n', 's', 'k', 'g', 'p'], 3), sort(2, one([['t', 'n'], ['g', 's'], ['k', 'n'], ['p', 's']]), 4), feed(2, ['t', 'n', 's', 'g', 'k', 'p'], 3, 3)];
    const [w1, w2] = mix('sun cup pig bed dog map hen duck bus cat sock net'.split(' ')).map(w => W[w]), p1 = one([0, 2]);
    return [
      worm(w1, p1, true), sick(0, ['s', 'm', 'b', 'k', 'p', 'h', 'l', 't']), sort(1, one([['a', 'i'], ['i', 'u'], ['e', 'o'], ['i', 'o'], ['e', 'u']]), 4),
      chain(one(['cup pig goat tent hen', 'bus sun nut tiger hat', 'duck cup pen nut lion', 'bed dog goat tomato house', 'soap pan nut tent key', 'mouse sock cat tiger ball'])), worm(w2, one([1, 2 - p1]), false), sick(1, ['a', 'u', 'e', 'o', 'i'])];
  }

  G.Q.add({
    id: 'amdau', area: 'phonics', skill: 'ph.dau', trains: ['ph.ghep', 'ph.xep'],
    title: 'Quái Ăn Âm', icon: '👾', who: '👾',
    story: (h, s) => `${h} ơi, ${s} ơi! Bầy Quái đói lắm rồi, mà Quái nào cũng chỉ ăn đúng một âm.`,
    goals: ['Mình nghe âm ở đầu từ rồi cho Quái ăn nhé.', 'Mình nghe âm ở đầu từ và ở cuối từ nhé.', 'Thử thách khó đây! Mình tìm cả âm nằm ở giữa từ nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(TIP), ...Object.keys(SND).map(S), ...Object.keys(W).map(EN)],
  });
})();


// ===== Nhiệm vụ "Dàn Nhạc Rung Rung" (amthanh) — vật rung thì kêu, to và nhỏ, gần và xa, cao và trầm =====
(function () {
const one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);
const { pic, card, EN } = G.K3, K = '#2b2140', sw = `stroke="${K}" stroke-width="4"`, og = 'stroke="#ff7a2f"', st = n => `stroke="${K}" stroke-width="${n}"`;
let ac = null;
const VOL = [0, .07, .2, .5];
function play(fn) {
  if (G.MUTE || G.hush || G.isSpeaking()) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); fn(ac.currentTime + .01); } catch (e) {}
}
function osc(t, f, f2, dur, vol, type) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine';
  o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur * .6);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02);
}
const SND = {
  drum: v => play(t => { osc(t, 190, 70, .45, v); osc(t, 420, 160, .09, v * .5, 'triangle'); }),
  tom: v => play(t => { osc(t, 480, 300, .2, v); }),
  bar: (f, v = .3) => play(t => { osc(t, f, f, .7, v); osc(t, f * 4, f * 4, .14, v * .3); }),
  day: (f, v = .22) => play(t => { osc(t, f, f, .9, v, 'triangle'); osc(t, f * 2, f * 2, .5, v * .4); osc(t, f * 3, f * 3, .3, v * .2); }),
  chuong: (v = .16) => play(t => [1, 2.76, 5.4].forEach((k, i) => osc(t, 620 * k, 620 * k, .9 / (i + 1), v / (i + 1)))),
  coi: v => play(t => { osc(t, 700, 700, .26, v * .5, 'triangle'); osc(t + .26, 520, 520, .26, v * .5, 'triangle'); }),
};
const TONE = [784, 587, 440, 330, 247];
const waves = (x, y, n, dir = 1, r0 = 12, step = 11, col = '#ff7a2f') => Array.from({ length: n }, (_, i) => { const r = r0 + i * step, d = r * .72; return `<path d="M${x + dir * d} ${y - d}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * d} ${y + d}" fill="none" stroke="${col}" stroke-width="5"/>`; }).join('');
const OBJ = {
  trong: { snd: () => SND.drum(.35), a: `<path d="M20 42v32q30 16 60 0V42" fill="#ff5d5d" ${sw}/><path d="M22 50l14 22 14-20 14 20 14-22" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="50" cy="42" rx="30" ry="11" fill="#fffaf0" ${sw}/>` },
  chuong: { snd: () => SND.chuong(), a: `<path d="M50 20q22 0 22 30v14l9 11H19l9-11V50q0-30 22-30Z" fill="#ffd23f" ${sw}/><circle cx="50" cy="82" r="7" fill="#ff9f43" ${sw}/><circle cx="50" cy="16" r="5" fill="#ff9f43" ${sw}/>` },
  dan: { snd: () => SND.day(330), a: `<path d="M45 8h10v36q20-2 20 14 0 8-6 10 9 6 5 16-6 12-24 12t-24-12q-4-10 5-16-6-2-6-10 0-16 20-14Z" fill="#e8a15a" ${sw}/><circle cx="50" cy="64" r="8" fill="#6b4226" ${sw}/><path d="M47 12v74M53 12v74" stroke="#fffaf0" stroke-width="2.5"/><path d="M40 86h20" ${sw}/>` },
  phach: { snd: () => SND.bar(660), a: `<path d="M50 92V60M50 62q-16-2-16-18V12M50 62q16-2 16-18V12" fill="none" ${st(15)}/><path d="M50 92V60M50 62q-16-2-16-18V12M50 62q16-2 16-18V12" fill="none" stroke="#9fc3dc" stroke-width="7"/>` },
  chieng: { snd: () => SND.chuong(.2), a: `<path d="M16 92V12h68v80M8 92h18M74 92h18" fill="none" ${sw}/><path d="M34 12v18M66 12v18" ${sw}/><circle cx="50" cy="52" r="26" fill="#e8b339" ${sw}/><circle cx="50" cy="52" r="9" fill="#ffe38a" ${sw}/>` },
};
// vật đang rung: có hai bóng mờ hai bên và lắc nhẹ; arc = vẽ thêm vòng âm
const vib = (id, arc) => { const a = OBJ[id].a; return `<g transform="translate(-7 0)" opacity=".3">${a}</g><g transform="translate(7 0)" opacity=".3">${a}</g><g class="ATH-vib">${a}</g>${arc ? waves(82, 50, 2) + waves(18, 50, 2, -1) : `<path d="M4 34q-6 6 0 12t0 12M96 34q6 6 0 12t0 12" fill="none" ${og} stroke-width="4"/>`}`; };
const EAR = '<path d="M34 60Q24 46 28 30 36 10 56 12q22 4 22 28 0 14-12 24-6 6-7 14-3 12-15 10-10-2-9-14" fill="#ffd0a6" ' + sw + '/><path d="M42 42q0-16 13-16t12 14q-2 8-10 10-6 4-3 12" fill="none" ' + sw + '/>';
const barsOf = (n, of = 3) => `<span class="ATH-bars">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}" style="height:${22 + i * 14}px"></i>`).join('')}</span>`;
const heard = (n, of) => `<span class="ATH-ear">${pic(EAR)}</span>${barsOf(n, of)}`;
const duo = (strong, near) => `<svg viewBox="0 0 150 100"><path d="M4 92h142" ${sw}/><g transform="translate(-10 14) scale(.86)">${OBJ.trong.a}</g><g transform="rotate(${strong ? -62 : -10} 8 34)"><path d="M8 34h36" ${st(6)}/><circle cx="46" cy="34" r="${strong ? 9 : 6}" fill="#ffd23f" ${sw}/></g>${strong ? `<path d="M46 34l10-14M54 40l14-8M36 30l2-12" stroke="#e2403a" stroke-width="5"/>` : ''}<text x="${near ? 84 : 128}" y="88" font-size="36">🧒</text></svg>`;
const mallet = l => `<path d="M12 90h76" stroke="#ff5d5d" stroke-width="12"/><g transform="rotate(${[0, -8, -30, -58][l]} 14 76)"><path d="M14 76h52" ${st(8)}/><circle cx="70" cy="76" r="12" fill="#ffd23f" ${sw}/></g>${l > 1 ? `<path d="M${l > 2 ? 78 : 84} ${l > 2 ? 34 : 50}q12 10 10 ${l > 2 ? 34 : 20}" fill="none" ${og} stroke-width="5" stroke-dasharray="1 9"/>` : ''}`;
const COL = ['#ff5d5d', '#ff9f43', '#ffd23f', '#58c43a', '#3aa0e0'];
const LEN = {
  thanh: k => { const h = 60 + k * 32; return `<rect x="24" y="${200 - h}" width="52" height="${h}" rx="12" fill="${COL[k]}" ${sw}/><circle cx="50" cy="${214 - h}" r="5" fill="#fff" ${sw}/><circle cx="50" cy="186" r="5" fill="#fff" ${sw}/>`; },
  ong: k => { const h = 60 + k * 32, y = 200 - h; return `<path d="M30 ${y}V194q20 10 40 0V${y}Z" fill="#7cc47a" ${sw}/><ellipse cx="50" cy="${y}" rx="20" ry="7" fill="#2f6b3a" ${sw}/><path d="M30 ${y + h / 2}q20 9 40 0" fill="none" ${sw}/>`; },
};
const long = (kind, k) => `<svg class="ATH-len" viewBox="0 0 100 210">${LEN[kind](k)}</svg>`;
const drill = `<path d="M34 12h32v14H34z" fill="#ffd23f" ${sw}/><path d="M22 14h12M66 14h12" ${st(9)}/><rect x="38" y="26" width="24" height="34" rx="5" fill="#ff9f43" ${sw}/><path d="M46 60h8v22l-4 10-4-10z" fill="#c4ccd6" ${sw}/><path d="M14 92h26M60 92h26M30 80l-8-8M70 80l8-8" ${sw}/>`;
const NOISE = [
  { id: 'khoan', a: drill, t: 'Máy khoan đường.', to: 1 }, { id: 'maybay', a: '✈️', t: 'Máy bay cất cánh ngay gần.', to: 1 }, { id: 'cuuhoa', a: '🚒', t: 'Xe cứu hỏa hú còi.', to: 1 }, { id: 'sam', a: '⛈️', t: 'Sấm nổ đùng đoàng.', to: 1 },
  { id: 'la', a: '🍂', t: 'Lá rơi xuống đất.' }, { id: 'dongho', a: '🕒', t: 'Đồng hồ tích tắc.' }, { id: 'thi', a: '🤫', t: 'Bạn nói thầm.' }, { id: 'buom', a: '🦋', t: 'Bướm vỗ cánh.' },
];
const face = '<text x="50" y="84" font-size="70">🙂</text>', muffs = `${face}<path d="M13 56Q13 14 50 14T87 56" fill="none" ${st(9)}/><rect x="3" y="44" width="20" height="32" rx="8" fill="#e2403a" ${sw}/><rect x="77" y="44" width="20" height="32" rx="8" fill="#e2403a" ${sw}/>`;
const P = {
  drum3: 'Con gõ trống thật to nhé.', drum2: 'Con cho gạo nhảy tới đúng ngôi sao nhé.', drum1: 'Em bé đang ngủ. Con gõ thật nhỏ nhé.', weak: 'Con gõ còn nhẹ, nên gạo nhảy thấp.', strong: 'Con gõ mạnh quá, nên gạo nhảy cao.', hard: 'Gõ mạnh thì trống rung nhiều, tiếng to.', soft: 'Gõ nhẹ thì trống rung ít, tiếng nhỏ.',
  which: 'Vật nào đang rung và kêu?', still: 'Vật này đứng yên, nên không có tiếng.', shake: 'Vật rung thì phát ra âm thanh.', findV: 'Con tìm hết các vật đang rung nhé.',
  near: 'Con tìm chỗ nghe loa to nhất nhé.', far: 'Con tìm chỗ nghe loa nhỏ nhất nhé.', nearT: 'Đến gần thì nghe to.', farT: 'Đi ra xa thì nghe nhỏ.', here0: 'Chỗ này còn xa loa.', here1: 'Chỗ này còn gần loa.', ear: 'Âm thanh bay tới tai mình.',
  copy: 'Con nhìn và nghe nhịp này nhé.', turn: 'Bây giờ con gõ lại giống như vậy.', beatT: 'Chỗ này phải gõ trống to.', beatN: 'Chỗ này phải gõ trống nhỏ.',
  coverQ: 'Tiếng nào quá to, mình phải bịt tai?', cover: 'Tiếng quá to làm đau tai. Mình bịt tai lại.', noCover: 'Tiếng này nhỏ, tai mình không sao.',
  stopQ: 'Vật này đang kêu. Làm sao cho hết kêu?', again: 'Gõ nữa thì nó lại rung thêm.', away: 'Đi xa thì nó vẫn rung, vẫn kêu.', hold: 'Giữ tay vào thì hết rung.', quiet: 'Hết rung thì hết tiếng.',
  duoN: 'Hình nào nghe tiếng trống to nhất?', duoF: 'Hình nào nghe tiếng trống nhỏ nhất?', dWeak: 'Hình này gõ nhẹ.', dStrong: 'Hình này gõ mạnh.', dFar: 'Hình này đứng xa.', dNear: 'Hình này đứng gần.', needN: 'Mình cần vừa đứng gần, vừa gõ mạnh.', needF: 'Mình cần vừa đứng xa, vừa gõ nhẹ.',
  car: 'Con nghe còi xe nhé.', carQ: 'Xe đang làm gì?', car1: 'Tiếng to dần là xe lại gần.', car2: 'Tiếng nhỏ dần là xe đi xa.', car0: 'Tiếng không đổi là xe đứng yên.', carL: 'Con nhìn các vạch xem to dần hay nhỏ dần.',
  mean: 'Tiếng trầm như gấu. Tiếng cao như chim.', up: 'Con xếp từ tiếng trầm đến tiếng cao nhé.', down: 'Con xếp từ tiếng cao đến tiếng trầm nhé.', shorter: 'Cái này ngắn hơn, nên nghe cao hơn.', longer: 'Cái này dài hơn, nên nghe trầm hơn.', sh: 'Càng ngắn thì tiếng càng cao.', lo: 'Càng dài thì tiếng càng trầm.',
  end: 'Dàn nhạc chơi hay quá! Cảm ơn các con!',
};
const E = { loud: EN('It is loud.'), quiet: EN('It is quiet.'), near: EN('near'), far: EN('far'), drum: EN('Bang the drum!'), ears: EN('Cover your ears!') };
const CSS = `
.q_amthanh3 svg{stroke-linecap:round;stroke-linejoin:round}
.q_amthanh3 text{text-anchor:middle}
.q_amthanh3 .K3-slot span{font-size:64px;line-height:1.1}
.q_amthanh3 .K3-card.pic{width:226px;height:232px}
.q_amthanh3 .K3-card.pic .K3-p{width:166px;height:166px}
.q_amthanh3 .K3-card.duo{width:240px;min-width:0;height:206px;padding:8px}
.q_amthanh3 .K3-card.duo svg{width:220px;height:172px}
.q_amthanh3 .K3-card.len{width:140px;min-width:0;height:236px;padding:6px}
.q_amthanh3 .K3-card.len.big{width:200px}
.ATH-len{height:210px;width:100px}
.q_amthanh3 .K3-card.hit{width:158px;min-width:0;height:146px;padding:4px}
.q_amthanh3 .K3-card.hit svg{width:126px;height:126px}
.ATH-box svg,.ATH-big svg{width:100%;height:100%;overflow:visible}
.ATH-vib{animation:ATH-v .14s linear infinite alternate}
@keyframes ATH-v{from{transform:translateX(-3px)}to{transform:translateX(3px)}}
.ATH-sc{position:relative;width:700px;height:440px}
.ATH-sc>svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.ATH-tapd{position:absolute;left:210px;top:260px;width:320px;height:160px;background:none;border:0}
.ATH-spot{position:absolute;width:104px;height:84px;border-radius:50%;background:#fff1a8;border:6px solid ${K};font-size:40px;padding:0}
.ATH-spot.on{background:#7ed957}
.ATH-kid{position:absolute;width:150px;text-align:center;font-size:104px;line-height:1.1;transition:left .5s;pointer-events:none}
.ATH-hear{display:flex;align-items:flex-end;justify-content:center;gap:4px;background:#fffaf0;border:5px solid ${K};border-radius:20px;padding:4px 6px;height:76px;box-sizing:border-box}
.ATH-ear svg{width:50px;height:54px;display:block}
.ATH-bars{display:inline-flex;align-items:flex-end;gap:4px}
.ATH-bars i{width:13px;border-radius:5px;background:#e4dccd;border:3px solid ${K};box-sizing:border-box}
.ATH-bars i.on{background:#ff7a2f}
.ATH-row{display:flex;gap:12px;align-items:center;padding:10px 20px}
.ATH-c{width:112px;height:112px;border-radius:24px;border:5px dashed #b9accf;display:flex;align-items:center;justify-content:center;font-size:56px;box-sizing:border-box;transition:background .2s}
.ATH-c.lit{background:#ffe680;border:5px solid #ffb800}
.ATH-c b{border-radius:50%;border:6px solid ${K};display:block}
.ATH-c .T{width:88px;height:88px;background:#ff5d5d}.ATH-c .N{width:42px;height:42px;background:#5db8ff}
.ATH-gr{display:flex;flex-wrap:wrap;justify-content:center;width:620px;gap:22px}
.ATH-box{width:190px;height:190px;border-radius:30px;background:#fffaf0;border:6px solid ${K};padding:14px;box-sizing:border-box}
.ATH-big{width:300px;height:300px}
.ATH-dir{display:flex;gap:26px;padding:18px 28px}
.ATH-dir .ATH-hear{height:120px;width:160px;align-items:center}
`;
const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#5b4a9e"/><path d="M640 60L180 700h920z" fill="#7c69c4"/><path d="M640 60L380 700h520z" fill="#9886da"/><path d="M0 640h1280v160H0z" fill="#d9925a"/>${[0, 1].map(s => `<g transform="${s ? 'translate(1280 0) scale(-1 1)' : ''}"><path d="M0 0h220q-10 300-90 420 30 120 20 260H0z" fill="#e2405e" ${st(5)}/></g>`).join('')}<path d="M0 0h1280v56H0z" fill="#e2405e"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 80} 50h80v12a40 32 0 0 1-80 0z" fill="${i % 2 ? '#ffd23f' : '#ff6b86'}" ${st(4)}/>`).join('')}</svg>`;
function rounds(c, lv) {
  const drumQ = goal => () => {
    let cur = 0, box, rice, stick, arcs, target;
    const TOP = 290, H = [0, 55, 135, 220];
    const hit = l => {
      cur = l; SND.drum(VOL[l]);
      stick.animate([{ transform: `rotate(${[0, -22, -48, -80][l]}deg)` }, { transform: 'rotate(4deg)', offset: .35 }, { transform: 'rotate(-14deg)' }], { duration: 420 });
      rice.forEach((r, i) => { const h = H[l] * (.72 + .28 * ((i * 7) % 5) / 4), dx = (i % 5 - 2) * 5; r.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${dx}px,${-h}px) rotate(120deg)`, easing: 'ease-in' }, { transform: 'none' }], { duration: 480 + l * 170, delay: 90 + i * 9 }); });
      arcs.forEach(a => { a.style.opacity = +a.dataset.k < l ? 1 : .12; });
      if (l === goal) target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 600, delay: 250 });
    };
    return c.make({
      key: 'trong-' + goal, label: ['', 'Gõ trống nhỏ (gõ nhẹ)', 'Gõ trống vừa, gạo nhảy tới sao', 'Gõ trống to (gõ mạnh)'][goal],
      build(host, api) {
        const y = TOP - H[goal], arc = d => [0, 1, 2].map(k => `<g data-k="${k}" style="opacity:.12;transition:opacity .2s">${waves(370 + d * 150, 345, 1, d, 30 + k * 26, 0)}</g>`).join('');
        box = G.el('div', 'ATH-sc', `<svg viewBox="0 0 700 440"><path d="M210 ${y}H530" stroke="#ffe680" stroke-width="6" stroke-dasharray="4 14"/><g class="tg" style="transform-origin:580px ${y}px"><text x="580" y="${y + 24}" font-size="${goal === 1 ? 84 : 66}">${goal === 1 ? '😴' : '⭐'}</text></g><path d="M220 ${TOP}v110q150 60 300 0V${TOP}" fill="#ff5d5d" ${st(7)}/><path d="M224 312l48 98 48-86 50 92 50-92 48 86 48-98" fill="none" stroke="#fff" stroke-width="8"/><ellipse cx="370" cy="${TOP}" rx="150" ry="40" fill="#fffaf0" ${st(7)}/>${Array.from({ length: 16 }, (_, i) => `<ellipse class="rc" cx="${262 + i * 14.4}" cy="${TOP + ((i * 5) % 7 - 3) * 6}" rx="8" ry="4.5" fill="#fff" ${st(2.5)} style="transform-box:fill-box;transform-origin:center"/>`).join('')}${arc(1)}${arc(-1)}<g class="st" style="transform-origin:60px 280px;transform:rotate(-14deg)"><path d="M60 280H262" ${st(17)}/><path d="M60 280H262" stroke="#e8a15a" stroke-width="8"/><circle cx="272" cy="280" r="23" fill="#ffd23f" ${st(6)}/></g></svg>`);
        rice = [...box.querySelectorAll('.rc')]; stick = box.querySelector('.st'); arcs = [...box.querySelectorAll('[data-k]')]; target = box.querySelector('.tg');
        const d = G.el('button', 'ATH-tapd'); d.setAttribute('aria-label', 'Trống'); box.appendChild(d); host.appendChild(box); api.on(d, () => hit(cur || 1));
        [1, 2, 3].forEach(l => api.row.appendChild(api.on(G.el('button', 'K3-card hit', pic(mallet(l))), () => hit(l))));
      },
      ready: () => cur > 0, check: () => cur === goal || (cur < goal ? 'weak' : 'strong'),
      reset: () => { cur = 0; arcs.forEach(a => { a.style.opacity = .12; }); },
      solve: async fast => { hit(goal); if (!fast) await c.nap(1000); }, wrong: () => hit(goal === 1 ? 3 : 1),
      ask: () => c.say(P['drum' + goal]), explain: async r => { await c.say(P[r]); }, brief: r => c.say(r === 'strong' ? P.soft : P.hard),
      after: async () => { hit(goal); await c.nap(900); await c.say([...(goal < 3 ? [P.soft] : []), ...(goal > 1 ? [P.hard] : []), goal === 1 ? E.quiet : E.drum]); },
    });
  };
  const vibQ = () => {
    const [ok, ...no] = some(Object.keys(OBJ), 3);
    return c.choice({
      key: 'rung-' + ok, label: 'Chọn vật đang rung và kêu', options: [ok, ...no].map(id => ({ id, ok: id === ok, cls: 'pic', html: card(id === ok ? vib(id, true) : OBJ[id].a) })),
      ask: async () => { await c.say(P.which); OBJ[ok].snd(); await c.nap(500); }, explain: (o, el) => c.lit(el, P.still), after: async () => { OBJ[ok].snd(); await c.nap(800); await c.say(P.shake); },
    });
  };
  const findQ = () => {
    const ids = G.shuffle(Object.keys(OBJ)), box = G.el('div', 'ATH-gr');
    const T = G.shuffle(ids.map((id, i) => ({ id, ok: i < 3, el: G.el('button', 'ATH-box', pic(i < 3 ? vib(id) : OBJ[id].a)) }))); T.forEach(t => box.appendChild(t.el));
    return c.tap({ key: 'tim-rung', label: 'Tìm hết các vật đang rung', scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.appendChild(t.el)), ask: () => c.say(P.findV), explain: t => c.lit(t.el, P.still), found: async t => { OBJ[t.id].snd(); await c.nap(650); }, after: () => c.say(P.shake) });
  };
  // đi lại trước loa: càng gần nghe càng to
  const walkQ = goal => () => {
    const X = [170, 304, 438, 572], end = goal === 'near' ? 0 : 3; let at, kid, spots, moved = false;
    const go = (k, quiet) => { at = k; moved = !quiet; kid.style.left = X[k] - 23 + 'px'; kid.innerHTML = `<div class="ATH-hear">${heard(4 - k, 4)}</div>🧒`; spots.forEach((s, i) => s.classList.toggle('on', i === k)); if (!quiet) SND.day(392, [.5, .22, .09, .03][k]); };
    const home = () => go(one([1, 2]), true);
    return c.make({
      key: 'loa-' + goal, label: goal === 'near' ? 'Đi tới chỗ nghe loa to nhất' : 'Đi tới chỗ nghe loa nhỏ nhất',
      build(host, api) {
        const box = G.el('div', 'ATH-sc', `<svg viewBox="0 0 700 440"><path d="M130 372H690" stroke="#fff1a8" stroke-width="26" opacity=".55"/>${[0, 1, 2, 3].map(k => `<g opacity="${1 - k * .22}"><path d="M${160 + k * 134} ${190 - k * 6}q${26 + k * 6} ${50 + k * 6} 0 ${100 + k * 12}" fill="none" stroke="#ffd23f" stroke-width="${15 - k * 4}" class="ATH-vib"/></g>`).join('')}<rect x="6" y="150" width="124" height="236" rx="18" fill="#3b3a5a" ${st(7)}/><circle cx="68" cy="204" r="26" fill="#9fc3dc" ${st(6)}/><circle cx="68" cy="306" r="46" fill="#9fc3dc" ${st(6)}/><circle cx="68" cy="306" r="18" fill="#ff7a2f" ${st(6)} class="ATH-vib"/></svg>`);
        kid = G.el('div', 'ATH-kid'); kid.style.top = '126px';
        spots = X.map((x, k) => { const b = G.el('button', 'ATH-spot', '👣'); b.style.cssText = `left:${x}px;top:334px`; box.appendChild(b); return api.on(b, () => go(k)); });
        box.appendChild(kid); host.appendChild(box); home();
      },
      ready: () => moved, check: () => at === end || goal, reset: home,
      solve: async fast => { const step = end ? 1 : -1; if (fast) return go(end); while (at !== end) { go(at + step); await c.nap(750); } }, wrong: () => go(end ? 1 : 2),
      ask: () => c.say(P[goal]), explain: async () => { await c.say(goal === 'near' ? [P.here0, P.nearT] : [P.here1, P.farT]); },
      after: async () => { go(end); await c.nap(900); await c.say([goal === 'near' ? P.nearT : P.farT, P.ear, E[goal]]); },
    });
  };
  // bắt chước nhịp to, nhỏ; mức 3 nhịp ẩn đi sau khi gõ mẫu
  const beatQ = (n, hide) => () => {
    let pat; do pat = Array.from({ length: n }, () => one('TN')); while (new Set(pat).size < 2);
    let mine = [], top, own;
    const dot = x => `<b class="${x}"></b>`, beat = x => x === 'T' ? SND.drum(.45) : SND.tom(.12), row = icon => G.el('div', 'K3-panel ATH-row', `<span>${icon}</span>` + '<span class="ATH-c"></span>'.repeat(n));
    const cells = r => [...r.querySelectorAll('.ATH-c')], draw = () => cells(own).forEach((e, i) => { e.innerHTML = mine[i] ? dot(mine[i]) : ''; });
    const put = x => { if (mine.length === n) return; mine.push(x); beat(x); draw(); };
    const demo = async () => { const C = cells(top); C.forEach(e => { e.innerHTML = ''; }); await c.nap(250); for (let i = 0; i < n; i++) { C[i].innerHTML = dot(pat[i]); C[i].classList.add('lit'); beat(pat[i]); await c.nap(620); C[i].classList.remove('lit'); } if (hide) { await c.nap(700); C.forEach(e => { e.textContent = '❓'; }); } };
    return c.make({
      key: 'nhip-' + pat.join('').toLowerCase() + (hide ? '-nho' : ''), label: (hide ? 'Nhớ và gõ lại nhịp: ' : 'Gõ lại nhịp: ') + pat.map(x => x === 'T' ? 'to' : 'nhỏ').join(', '),
      build(host, api) {
        top = row('🐻'); own = row('🧒'); host.append(top, own);
        const B = (x, s) => api.on(G.el('button', 'K3-card hit', pic(`<g transform="translate(${50 - 50 * s} ${54 - 58 * s}) scale(${s})">${x === 'T' ? OBJ.trong.a : OBJ.trong.a.replace('#ff5d5d', '#5db8ff')}</g>`)), () => put(x));
        api.row.append(B('T', 1.35), B('N', .7), api.on(G.el('button', 'K3-card hit', pic(`<path d="M80 74q8-40-44-38" fill="none" ${st(12)}/><path d="M42 14L14 36l28 22z" fill="${K}" ${sw}/>`)), () => { mine.pop(); draw(); }));
      },
      ready: () => mine.length === n, check: () => { const i = mine.findIndex((x, k) => x !== pat[k]); return i < 0 || { i }; }, reset: () => { mine = []; draw(); },
      solve: async fast => { mine = []; draw(); for (const x of pat) { put(x); if (!fast) await c.nap(550); } }, wrong: () => { mine = pat.map((x, i) => i === n - 1 ? (x === 'T' ? 'N' : 'T') : x); draw(); },
      ask: async () => { await c.say(P.copy); await demo(); await c.say(P.turn); },
      explain: async ({ i }) => { const a = cells(top)[i], b = cells(own)[i]; a.innerHTML = dot(pat[i]); a.classList.add('lit'); b.classList.add('lit'); await c.say(pat[i] === 'T' ? P.beatT : P.beatN); a.classList.remove('lit'); b.classList.remove('lit'); await demo(); },
      brief: ({ i }) => c.lit(cells(own)[i], pat[i] === 'T' ? P.beatT : P.beatN),
      after: async () => { for (let i = 0; i < n; i++) { const e = cells(own)[i]; e.classList.add('lit'); beat(pat[i]); await c.nap(380); e.classList.remove('lit'); } await c.nap(300); },
    });
  };
  const sortQ = n => () => c.sort({
    key: 'bit-tai', label: 'Tiếng quá to thì bịt tai', bins: [{ id: 1, html: card(muffs, 'Bịt tai') }, { id: 0, html: card(face, 'Không cần') }],
    items: [...some(NOISE.filter(x => x.to), n), ...some(NOISE.filter(x => !x.to), 2)].map(x => ({ bin: x.to ? 1 : 0, x, html: card(x.a) })),
    ask: () => c.say(P.coverQ), show: it => c.say(it.x.t), explain: (it, b, api) => c.lit(api.el, it.bin ? P.cover : P.noCover), after: () => c.say([P.cover, E.ears]),
  });
  const stopQ = () => {
    const id = one(['chuong', 'chieng', 'trong', 'phach']), a = OBJ[id].a, box = G.el('div', 'K3-panel ATH-big', pic(vib(id, true)));
    const mini = `<g transform="translate(0 16) scale(.8)">${a}</g>`;
    const O = [
      { k: 'hold', ok: 1, t: 'Giữ tay', h: `${mini}<text x="68" y="76" font-size="54">✋</text>` },
      { k: 'again', t: 'Gõ nữa', h: `${mini}<path d="M98 8L66 36" ${st(8)}/><circle cx="64" cy="38" r="10" fill="#ffd23f" ${sw}/><path d="M48 26l-6-10M72 54l12 4" stroke="#e2403a" stroke-width="5"/>` },
      { k: 'away', t: 'Đi xa', h: `<g transform="translate(-4 38) scale(.5)">${a}</g><path d="M42 86h26" ${st(5)} stroke-dasharray="6 7"/><text x="80" y="90" font-size="40">🚶</text>` },
    ];
    return c.choice({
      key: 'het-keu-' + id, label: 'Làm sao cho vật hết kêu (giữ cho hết rung)', scene: box, options: O.map(o => ({ ...o, cls: 'pic', html: card(o.h, o.t) })),
      ask: async () => { OBJ[id].snd(); await c.nap(700); await c.say(P.stopQ); }, explain: (o, el) => c.lit(el, P[o.k]), brief: () => c.say(P.quiet),
      after: async () => { box.innerHTML = pic(a + '<text x="74" y="78" font-size="50">✋</text>'); await c.say([P.hold, P.quiet]); },
    });
  };
  // hai điều cùng lúc: gõ mạnh hay nhẹ, đứng gần hay xa
  const duoQ = ask => () => {
    const N = ask === 'N';
    return c.choice({
      key: 'hai-buoc-' + (N ? 'to' : 'nho'), label: N ? 'To nhất: gần và gõ mạnh' : 'Nhỏ nhất: xa và gõ nhẹ',
      options: [[N, N], [!N, N], [N, !N]].map(([s, n], i) => ({ s, n, ok: !i, cls: 'duo', html: duo(s, n) })), ask: () => c.say(N ? P.duoN : P.duoF),
      explain: async (o, el) => { await c.lit(el, o.s !== N ? (o.s ? P.dStrong : P.dWeak) : (o.n ? P.dNear : P.dFar)); await c.say(N ? P.needN : P.needF); }, brief: () => c.say(N ? P.needN : P.needF),
      after: () => c.say([N ? P.needN : P.needF, N ? E.loud : E.quiet]),
    });
  };
  const carQ = kind => () => {
    const L = [[2, 2, 2], [1, 2, 3], [3, 2, 1]][kind], box = G.el('div', 'K3-panel ATH-dir', L.map(n => `<div class="ATH-hear">${heard(n)}</div>`).join('')), H = [...box.children];
    const run = async () => { await c.nap(200); for (let i = 0; i < 3; i++) { H[i].style.background = '#ffe680'; SND.coi([0, .06, .2, .5][L[i]]); await c.nap(750); H[i].style.background = ''; } };
    const road = `<path d="M2 88h96" ${sw}/>`, ear = `<g transform="translate(68 38) scale(.36)">${EAR}</g>`, car = r => `<text transform="translate(32 86)${r ? ' scale(-1 1)' : ''}" font-size="44">🚒</text>`, arr = r => `<path d="${r ? 'M14 28h40M42 16l14 12-14 12' : 'M56 28H16M28 16L14 28l14 12'}" fill="none" stroke="#e2403a" stroke-width="8"/>`;
    const O = [['Đứng yên', road + ear + car() + '<rect x="22" y="14" width="9" height="28" rx="3" fill="#e2403a"/><rect x="38" y="14" width="9" height="28" rx="3" fill="#e2403a"/>'], ['Lại gần', road + ear + car(1) + arr(true)], ['Đi xa', road + ear + car() + arr(false)]];
    return c.choice({
      key: 'coi-xe-' + ['yen', 'gan', 'xa'][kind], label: 'Nghe còi xe: ' + ['không đổi, xe đứng yên', 'to dần, xe lại gần', 'nhỏ dần, xe đi xa'][kind], scene: box, options: O.map(([t, h], k) => ({ k, ok: k === kind, cls: 'pic', html: card(h, t) })),
      ask: async () => { await c.say(P.car); await run(); await c.say(P.carQ); }, explain: async (o, el) => { await c.lit(el, P['car' + o.k]); await c.say(P.carL); await run(); }, brief: () => c.say(P.carL), after: () => c.say(P['car' + kind]),
    });
  };
  const pitchQ = (kind, up) => () => {
    const L = some([0, 1, 2, 3, 4], 4).sort((a, b) => up ? b - a : a - b), ends = up ? ['🐻', '🐦'] : ['🐦', '🐻'];
    return c.order({
      key: `xep-${kind}-${up ? 'len' : 'xuong'}`, label: up ? 'Xếp từ trầm (dài) đến cao (ngắn)' : 'Xếp từ cao (ngắn) đến trầm (dài)', slots: [ends[0], '&nbsp;', '&nbsp;', ends[1]], slotSize: [126, 226],
      items: L.map((k, pos) => ({ k, pos, cls: 'len', html: long(kind, k) })), ask: replay => c.say(replay ? (up ? P.up : P.down) : [P.mean, up ? P.up : P.down]),
      explain: async () => { await c.say([up ? P.shorter : P.longer, up ? P.lo : P.sh]); }, brief: () => c.say(up ? P.lo : P.sh), placed: async o => { SND.bar(TONE[o.k]); await c.nap(500); },
      after: async api => { for (let i = 0; i < 4; i++) { const e = api.slots[i].querySelector('i'); e.style.background = '#ffe680'; SND.bar(TONE[L[i]]); await c.nap(420); e.style.background = ''; } await c.say([P.sh, P.lo]); },
    });
  };
  const pick = one(['near', 'far']), nf = one('NF'), hi = one([true, false]);
  if (lv === 1) return [drumQ(3), vibQ, walkQ(pick), beatQ(3), sortQ(2)];
  if (lv === 2) return [findQ, drumQ(one([1, 2])), walkQ(pick), stopQ, beatQ(4), sortQ(3)];
  const [a, b] = some(['thanh', 'ong'], 2);
  return [duoQ(nf), pitchQ(a, hi), beatQ(4, true), carQ(one([0, 1, 2])), duoQ(nf === 'N' ? 'F' : 'N'), pitchQ(b, !hi)];
}
G.Q.add({
  id: 'amthanh', area: 'kh', skill: 'kh.amthanh', trains: ['kh.amthanh', 'kh.giacquan'], fresh: true,
  title: 'Dàn Nhạc Rung Rung', icon: '🥁', who: '🐻',
  story: (h, s) => `${h} ơi, ${s} ơi! Dàn nhạc của gấu cần người gõ trống!`,
  goals: ['Mình xem vật rung và nghe tiếng to, nhỏ nhé.', 'Mình tìm vật rung và giữ cho tai khỏe nhé.', 'Thử thách khó đây! Mình tìm tiếng cao, tiếng trầm nhé.'],
  end: P.end, css: CSS, bg: BG, rounds,
  lines: () => [...Object.values(P), ...Object.values(E), ...NOISE.map(x => x.t)],
});
})();

